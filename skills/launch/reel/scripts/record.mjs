#!/usr/bin/env node
// Play a film made of code, look at moments of it, or record it.
//
//   node record.mjs play film.html                 watch it live, with soundtrack.wav if there is one
//   node record.mjs look film.html 0.5,2,4.25      those moments on one sheet, look.jpg
//   node record.mjs shoot film.html [-o film.mp4]  record every frame, then report where the picture sits still
//
// Options: --workers 4, --from 3 --to 6 (only that stretch), --replace (write over an existing file)
// Needs Node 22 or later, ffmpeg, and Chrome. Set CHROME to its path if it isn't found.
import { spawn, spawnSync } from "node:child_process";
import { createServer } from "node:http";
import { createReadStream, existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, extname, join, resolve, sep } from "node:path";

const [, , mode, page, ...more] = process.argv;
const opt = (name, other) => { const i = more.indexOf(name); return i < 0 ? other : more[i + 1]; };
const fail = (why) => { console.error(why); process.exit(1); };
if (!["play", "look", "shoot"].includes(mode) || !page) fail(readFileSync(new URL(import.meta.url), "utf8").split("\n").slice(1, 10).map((l) => l.slice(3)).join("\n"));
if (!existsSync(page)) fail(`Can't find ${page}`);
const root = dirname(resolve(page)), FPS = 60, wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* the page is served from its own folder, to this computer only */
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".wav": "audio/wav", ".mp3": "audio/mpeg", ".woff2": "font/woff2" };
/* for watching: a true 1920 by 1080 page, made smaller to fit the window, so it looks exactly like the recording */
const LIVE = `<!doctype html><title>${basename(page)}</title><style>body{margin:0;height:100vh;overflow:hidden;background:#000}iframe{position:absolute;left:50%;top:50%;width:1920px;height:1080px;border:0}</style><iframe src="/${encodeURIComponent(basename(page))}"></iframe><script>const f=document.querySelector("iframe"),fit=()=>f.style.transform="translate(-50%,-50%) scale("+Math.min(innerWidth/1920,innerHeight/1080)+")";onresize=fit;fit();f.onload=()=>f.focus();onfocus=()=>f.focus()</script>`;
const server = createServer((q, a) => {
	if (q.url === "/") { a.writeHead(200, { "content-type": "text/html" }).end(LIVE); return; }
	let file; try { file = resolve(root, "." + decodeURIComponent(new URL(q.url, "http://x").pathname)); } catch { a.writeHead(400).end(); return; }
	if (!file.startsWith(root + sep) || !existsSync(file) || !statSync(file).isFile()) { a.writeHead(404).end(); return; }
	const size = statSync(file).size, part = /^bytes=(\d+)-(\d*)$/.exec(q.headers.range ?? ""), from = part ? +part[1] : 0, to = part?.[2] ? Math.min(+part[2], size - 1) : size - 1;
	if (from > to) { a.writeHead(416).end(); return; }
	a.writeHead(part ? 206 : 200, { "content-type": TYPES[extname(file).toLowerCase()] ?? "application/octet-stream", "content-length": to - from + 1, "accept-ranges": "bytes", "cache-control": "no-store", ...(part && { "content-range": `bytes ${from}-${to}/${size}` }) }); // parts, so the sound can jump
	createReadStream(file, { start: from, end: to }).pipe(a);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const url = `http://127.0.0.1:${server.address().port}/${encodeURIComponent(basename(page))}`;
if (mode === "play") { console.log(`${new URL("/", url)}\nSpace stops and starts, the arrow keys step one beat. Ctrl+C to finish.`); await new Promise(() => {}); }

const chrome = [process.env.CHROME, "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser", "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"].find((p) => p && existsSync(p));
if (!chrome) fail("Can't find Chrome. Set CHROME to its path.");
/* the clock and the dice belong to the recorder, so every frame comes out the same on every run */
const CLOCK = `(()=>{window.STEP=1;let V=0,q=[],id=0,s=7;Math.random=()=>(s=s*16807%2147483647)/2147483647;performance.now=()=>V;Date.now=()=>V;
window.requestAnimationFrame=f=>(q.push([++id,f]),id);window.cancelAnimationFrame=i=>{q=q.filter(x=>x[0]!==i)};
window.__step=async t=>{V=t*1000;await frame(t);const r=q;q=[];for(const[,f]of r)f(V)}})()`;
const temp = mkdtempSync(join(tmpdir(), "reel-")), browsers = [];
const tidy = () => { for (const b of browsers) b.kill(); try { rmSync(temp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {} };
process.on("exit", tidy); for (const s of ["SIGINT", "SIGTERM"]) process.on(s, () => process.exit(1));

async function open(n) {
	const dir = join(temp, `chrome-${n}`), ch = spawn(chrome, ["--headless=new", `--user-data-dir=${dir}`, "--remote-debugging-port=0", "--no-first-run", "--disable-sync", "--hide-scrollbars", "about:blank"], { stdio: "ignore" });
	browsers.push(ch);
	const info = join(dir, "DevToolsActivePort");
	for (let i = 0; !existsSync(info); i++) { if (i > 200) fail("Chrome didn't start."); await wait(100); }
	await wait(300);
	const port = readFileSync(info, "utf8").split("\n")[0], tab = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" })).json();
	const ws = new WebSocket(tab.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
	let k = 0; const waiting = {};
	ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.method === "Runtime.exceptionThrown") console.error("The page says:", m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text); if (waiting[m.id]) { waiting[m.id](m.result ?? m); delete waiting[m.id]; } };
	const cdp = (method, params = {}) => new Promise((r) => { waiting[++k] = r; ws.send(JSON.stringify({ id: k, method, params })); });
	const run = async (expression) => { const r = await cdp("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) fail(`The film stopped: ${r.exceptionDetails.exception?.description ?? r.exceptionDetails.text}`); return r.result?.value; };
	await cdp("Runtime.enable"); await cdp("Page.enable");
	await cdp("Emulation.setDeviceMetricsOverride", { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
	await cdp("Page.addScriptToEvaluateOnNewDocument", { source: CLOCK });
	await cdp("Page.navigate", { url });
	for (let i = 0; !(await run("document.readyState === 'complete' && typeof frame === 'function'")); i++) { if (i > 150) fail("The page never defined frame(seconds)."); await wait(100); }
	await run("Promise.resolve(window.ready).then(() => 1)");
	const length = await run("window.LENGTH");
	if (!(length > 0)) fail("Set window.LENGTH to the length of the film in seconds.");
	const keep = (await run("window.KEEP")) ?? Infinity; // from this second on, drawings remember earlier frames
	return {
		length,
		async shoot(frames, quality, name) {
			let at = null;
			for (const f of frames) {
				const from = f / FPS >= keep ? Math.max(at === null ? 0 : at + 1, Math.floor(keep * FPS)) : f;
				for (let g = from; g < f; g++) await run(`__step(${g / FPS})`);
				await run(`__step(${f / FPS})`); at = f;
				const s = await cdp("Page.captureScreenshot", { format: "jpeg", quality, optimizeForSpeed: true });
				writeFileSync(join(temp, `${name(f)}.jpg`), Buffer.from(s.data, "base64"));
			}
		},
	};
}
const ff = (args) => { const r = spawnSync("ffmpeg", ["-hide_banner", ...args], { encoding: "utf8", maxBuffer: 1 << 28 }); if (r.error) fail("ffmpeg isn't installed."); return r; };
const first = await open(0);

if (mode === "look") {
	const times = (more[0] ?? "").split(",").map(Number).filter((n) => n >= 0 && n <= first.length).sort((a, b) => a - b);
	if (!times.length) fail("Say which seconds to look at, like 0.5,2,4.25");
	const frames = times.map((t) => Math.min(Math.round(t * FPS), Math.round(first.length * FPS) - 1)), out = join(root, "look.jpg");
	await first.shoot(frames, 85, (f) => "s" + String(f).padStart(6, "0"));
	const across = Math.min(3, frames.length);
	const r = ff(["-v", "error", "-y", "-pattern_type", "glob", "-i", join(temp, "s*.jpg"), "-vf", `scale=800:-1,tile=${across}x${Math.ceil(frames.length / across)}:padding=8`, "-frames:v", "1", out]);
	if (r.status) fail(r.stderr);
	console.log(`${out}\nLeft to right, top to bottom: ${times.join(", ")}`); process.exit(0);
}

const out = resolve(opt("-o", join(root, "film.mp4")));
if (existsSync(out) && !more.includes("--replace")) fail(`${out} already exists. Pick another name with -o, or add --replace.`);
const a = Math.round((+opt("--from", 0)) * FPS), b = Math.min(Math.round(first.length * FPS), Math.round((+opt("--to", first.length)) * FPS)), many = Math.max(1, Math.min(8, +opt("--workers", 4)));
if (!(b > a)) fail("Nothing to record between those two times.");
const crew = [first, ...(await Promise.all(Array.from({ length: many - 1 }, (_, i) => open(i + 1))))];
await Promise.all(crew.map((c, i) => c.shoot(Array.from({ length: b - a }, (_, f) => a + f).slice(Math.round(((b - a) * i) / many), Math.round(((b - a) * (i + 1)) / many)), 96, (f) => "f" + String(f - a).padStart(6, "0"))));
const made = ff(["-v", "error", "-y", "-framerate", String(FPS), "-i", join(temp, "f%06d.jpg"), "-c:v", "libx264", "-preset", "fast", "-crf", "20", "-movflags", "+faststart",
	"-vf", "scale=in_range=pc:in_color_matrix=bt601:out_range=tv:out_color_matrix=bt709,format=yuv420p,setparams=range=tv:color_primaries=bt709:color_trc=bt709:colorspace=bt709", out]);
if (made.status) fail(made.stderr);
console.log(`saved ${out}, ${((b - a) / FPS).toFixed(1)} s, ${b - a} frames`);

/* where does nothing move? */
const seen = ff(["-i", out, "-vf", "scale=480:-1,tblend=all_mode=difference,signalstats,metadata=print:key=lavfi.signalstats.YMAX:file=-", "-an", "-f", "null", "-"]).stdout;
const moves = [...seen.matchAll(/pts_time:([\d.]+)\s+\S*YMAX=([\d.e+-]+)/g)].map((m) => [a / FPS + +m[1], +m[2] > 14]);
let since = a / FPS; const still = [];
for (const [t, moving] of [...moves, [b / FPS, true]]) if (moving) { if (t - since > 1.2) still.push([since, t]); since = t; }
console.log(still.length ? "Sits still:\n" + still.map(([x, y]) => `  ${x.toFixed(1)} to ${y.toFixed(1)}  (${(y - x).toFixed(1)} s)`).join("\n") + "\nOne of these can be your stop. Give the others something to do." : "Something is always moving. Check that your stop still feels like one.");
process.exit(0);
