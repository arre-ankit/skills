#!/usr/bin/env node
// Takes a picture of a page or a local HTML file with the Chrome already on this computer. No packages needed (Node 22+).
//   node shoot.mjs poster.html poster.png --size 2560x1280 --max 1000
//   node shoot.mjs https://example.com capture.png --size 1440x900 --scale 2 --hide ".cookie,.chat"
// --scale sharpness, --wait extra ms, --dark dark mode, --hide selectors to remove, --max KB limit, --no-small skip the small copy
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, extname, join, normalize, resolve, sep } from 'node:path';

const args = process.argv.slice(2), opt = {}, rest = [], flags = ['dark', 'no-small'];
for (let i = 0; i < args.length; i++) { const a = args[i]; if (!a.startsWith('--')) rest.push(a); else if (flags.includes(a.slice(2))) opt[a.slice(2)] = true; else opt[a.slice(2)] = args[++i]; }
const [page, out] = rest, [w, h] = (opt.size || '1920x1080').split('x').map(Number), scale = Number(opt.scale || 1);
if (!page || !out || !(w > 0 && h > 0 && scale > 0)) { console.error('Use: node shoot.mjs <page.html or address> <picture.png> --size 1920x1080'); process.exit(1); }
const chromePath = [process.env.CHROME, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge', '/Applications/Chromium.app/Contents/MacOS/Chromium', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(p => p && existsSync(p));
if (!chromePath) { console.error('No Chrome, Brave or Edge found. Set CHROME to its path.'); process.exit(1); }

const wait = ms => new Promise(r => setTimeout(r, ms)), web = /^https?:/.test(page);
let url = page, server;
if (!web) { // scripts in local files only load over http, so serve that one folder to this computer only
  const root = dirname(resolve(page)); if (!existsSync(page)) { console.error('No such file: ' + page); process.exit(1); }
  const type = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2' };
  server = createServer((q, r) => { const f = normalize(join(root, decodeURIComponent(q.url.split('?')[0]))); if (!f.startsWith(root + sep) || !existsSync(f) || !statSync(f).isFile()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': type[extname(f).toLowerCase()] || 'application/octet-stream' }); r.end(readFileSync(f)); });
  await new Promise(r => server.listen(0, '127.0.0.1', r)); url = `http://127.0.0.1:${server.address().port}/${encodeURIComponent(basename(page))}`;
}
const dir = mkdtempSync(join(tmpdir(), 'poster-')), chrome = spawn(chromePath, ['--headless=new', '--user-data-dir=' + dir, '--remote-debugging-port=0', '--no-first-run', '--disable-sync', '--hide-scrollbars', '--force-prefers-reduced-motion', 'about:blank'], { stdio: 'ignore' });
const gone = new Promise(r => chrome.once('exit', r));
const end = async code => { clearTimeout(late); server?.close(); chrome.kill(); await Promise.race([gone, wait(3000)]); try { rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {} process.exit(code); };
const late = setTimeout(() => { console.error('Gave up after 50 seconds.'); end(1); }, 50000);
try {
  while (!existsSync(join(dir, 'DevToolsActivePort'))) await wait(80);
  await wait(150);
  const port = readFileSync(join(dir, 'DevToolsActivePort'), 'utf8').split('\n')[0], tab = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json(), ws = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise(r => (ws.onopen = r));
  let n = 0, loaded; const open = {}, load = new Promise(r => (loaded = r)), missing = [];
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) open[m.id](m.result ?? {}); if (m.method === 'Page.loadEventFired') loaded(); if (m.method === 'Network.responseReceived' && m.params.response.status >= 400 && !/favicon/.test(m.params.response.url)) missing.push(m.params.response.url.replace(/^http:\/\/127[^/]*\//, '')); };
  const cdp = (method, params = {}) => new Promise(r => { open[++n] = r; ws.send(JSON.stringify({ id: n, method, params })); });
  const run = async expression => (await cdp('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result?.value;
  await Promise.all([cdp('Page.enable'), cdp('Network.enable')]);
  await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: scale, mobile: false });
  if (opt.dark) await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'dark' }, { name: 'prefers-reduced-motion', value: 'reduce' }] });
  const nav = await cdp('Page.navigate', { url }); if (nav.errorText) throw Error(`Could not open ${page}: ${nav.errorText}`);
  await Promise.race([load, wait(20000)]);
  await run('Promise.all([document,...[...document.querySelectorAll("iframe")].map(f=>f.contentDocument).filter(Boolean)].map(d=>d.fonts.ready)).then(()=>1)'); await wait(Number(opt.wait || (web ? 2500 : 900)));
  if (opt.hide) await run(`document.querySelectorAll(${JSON.stringify(opt.hide)}).forEach(e=>e.remove())`);
  // Words that are cut off by the picture or by their own box, and words too small to read once shared.
  const notes = web ? [] : await run(`(()=>{const out=[],W=innerWidth,H=innerHeight,walk=document.createTreeWalker(document.body,4);for(let t;t=walk.nextNode();){const s=t.textContent.trim(),p=t.parentElement;if(!s||/SCRIPT|STYLE/.test(p.tagName)||p.closest('svg,.big,.device'))continue;const r=document.createRange();r.selectNodeContents(t);const b=r.getBoundingClientRect(),z=parseFloat(getComputedStyle(p).fontSize)/W*600;let box={left:0,top:0,right:W,bottom:H};for(let q=p;q&&q!==document.body;q=q.parentElement)if(getComputedStyle(q).overflow==='hidden'){const c=q.getBoundingClientRect();box={left:Math.max(box.left,c.left),top:Math.max(box.top,c.top),right:Math.min(box.right,c.right),bottom:Math.min(box.bottom,c.bottom)}}if(b.left<box.left-1||b.right>box.right+1||b.top<box.top-W*.01||b.bottom>box.bottom+W*.01)out.push('Cut off: "'+s.slice(0,40)+'"');if(z<6.5)out.push('Too small to read when shared: "'+s.slice(0,40)+'"')}return out})()`) || [];
  const save = async (file, clip) => { const shot = await cdp('Page.captureScreenshot', { format: 'png', ...(clip && { clip }) }); if (!shot.data) throw Error('Chrome returned no picture.'); writeFileSync(file, Buffer.from(shot.data, 'base64')); };
  await save(out); const kb = Math.round(statSync(out).size / 1024);
  if (!web && !opt['no-small']) { const small = out.replace(/(\.png)?$/i, '-small.png'); await save(small, { x: 0, y: 0, width: w, height: Math.floor(h * 600 / w) * w / 600, scale: 600 / w / scale }); console.log('Small copy, as people will see it: ' + small); }
  if (opt.max && kb > Number(opt.max)) notes.push(`${kb} KB is over the ${opt.max} KB limit. Use a smaller size or fewer photos.`);
  missing.forEach(m => notes.push('Did not load: ' + m.slice(0, 120)));
  console.log(`${out}: ${w * scale} by ${h * scale}, ${kb} KB`); console.log(notes.length ? notes.map(x => '- ' + x).join('\n') : 'Nothing to flag. Now look at it.');
  await end(0);
} catch (e) { console.error(e.message); await end(1); }
