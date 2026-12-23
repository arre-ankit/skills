// Seven flat drawings, no libraries. Each returns SVG text and fills the box you give it.
// Usage: draw('#hero .art', ring({ words: 'Tiny' })) or put data-art="ring" on an element.
const rnd = seed => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const svg = (w, h, body, fit = 'xMidYMax meet') => `<svg viewBox="0 0 ${w} ${h}" width="100%" height="100%" preserveAspectRatio="${fit}" fill="none">${body}</svg>`;
const SET = ['#fff', '#0d0c1a', '#b9dcf8', '#ff7a45', '#8f8df2'];

const sign = (k, c) => [`<circle r="11" fill="${c}"/>`, `<circle r="9" stroke="${c}" stroke-width="6"/>`, `<path d="M-13 0H13M0-13V13" stroke="${c}" stroke-width="6"/>`, `<path d="M-10-12 13 0-10 12z" fill="${c}"/>`, `<path d="M-10 11V-3M0 11V-11M10 11V3" stroke="${c}" stroke-width="6"/>`][k % 5];

// Many small things in a heap. Pass icons (SVG text drawn around 0,0) to use real logos.
export const pile = ({ count = 74, icons, colors = SET, seed = 7 } = {}) => {
  const r = rnd(seed), cols = 11, s = 84; let b = '';
  for (let i = 0; i < count; i++) {
    const row = Math.floor(i / cols), top = count - i <= cols, x = 40 + (i % cols) * 92 + (row % 2) * 40 + (r() - .5) * 26, y = 960 - row * 76 + (r() - .5) * 22 - (top ? r() * 60 : 0), c = colors[Math.floor(r() * colors.length)];
    b += `<g transform="translate(${x.toFixed()} ${y.toFixed()}) rotate(${((r() - .5) * 80).toFixed()})"><rect x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" rx="20" fill="${c}"/>${icons ? icons[i % icons.length] : sign(Math.floor(r() * 5), c === '#0d0c1a' ? '#fff' : '#0d0c1a')}</g>`;
  }
  return svg(1000, 1000, b, 'xMidYMax slice');
};

// People, companies or tools around one idea.
export const ring = ({ count = 20, colors = ['#0d0c1a', '#0f5b43', '#c79a54', '#ec4d78', '#5a2a75', '#30336b', '#ff7a45'], center = '' } = {}) => {
  let b = '';
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 - Math.PI / 2, near = (1 + Math.sin(a)) / 2, R = 28 + near * 42;
    b += `<g transform="translate(${(500 + Math.cos(a) * 400).toFixed(1)} ${(500 + Math.sin(a) * 360).toFixed(1)})"><circle r="${R.toFixed(1)}" fill="${colors[i % colors.length]}"/><g transform="scale(${(R / 34).toFixed(2)})">${sign(i, '#fff')}</g></g>`;
  }
  return svg(1000, 1000, b + center, 'xMidYMid meet');
};

// Something technical: a field of cubes, some of them lit to a height.
export const cubes = ({ size = 11, lit = { 27: 2, 38: 3, 60: 2, 72: 4, 95: 3 }, line = '#5b5953', glow = '#9be7f5' } = {}) => {
  const w = 60, h = 35; let b = '';
  for (let i = 0; i < size * size; i++) {
    const x = i % size, y = Math.floor(i / size), n = lit[i] || 0, k = 30 + n * 62, cx = 500 + (x - y) * w, cy = 260 + (x + y) * h - (n ? k - 30 : 0), on = n > 0;
    b += `<g transform="translate(${cx} ${cy})" stroke="${on ? glow : line}" stroke-width="2" stroke-linejoin="round"><path d="M${-w + 5} 0V${k}L0 ${h - 3 + k}V${h - 3}z" fill="${on ? glow : '#171717'}" fill-opacity="${on ? .45 : 1}"/><path d="M${w - 5} 0V${k}L0 ${h - 3 + k}V${h - 3}z" fill="${on ? glow : '#171717'}" fill-opacity="${on ? .25 : 1}"/><path d="M0 ${-h + 3} ${w - 5} 0 0 ${h - 3} ${-w + 5} 0z" fill="${on ? glow : '#1c1c1c'}"/></g>`;
  }
  return svg(1000, 1000, b, 'xMidYMid slice');
};

// A friendly crowd, standing along the bottom edge. look: where every eye points, in degrees (0 is right, 90 is down).
export const crowd = ({ count = 5, look = 0, ink = '#06323a', colors = ['#ee5030', '#a6c6b6', '#f1ae2b', '#0089a6', '#cf9c6e', '#7a50d0', '#b5dfee'], heights = [.42, .6, .38, .74, .48, .64, .4] } = {}) => {
  const w = 1000 / count, dx = Math.cos(look * Math.PI / 180), dy = Math.sin(look * Math.PI / 180); let b = '';
  const eye = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x + dx * r * .42}" cy="${y + dy * r * .42}" r="${r * .48}" fill="${ink}"/><circle cx="${x + dx * r * .42 + r * .14}" cy="${y + dy * r * .42 - r * .16}" r="${r * .13}" fill="#fff"/>`;
  for (let i = 0; i < count; i++) {
    const x = w * (i + .5), y = 1000 - 760 * heights[i % 7], c = colors[i % 7], e = w * .19;
    if (i % 3 === 0) b += `<path d="M${x - w * .12} ${y + 6}l${-w * .1} ${-w * .3}M${x} ${y + 6}v${-w * .32}M${x + w * .12} ${y + 6}l${w * .1} ${-w * .3}" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>`;
    if (i % 3 === 1) b += `<circle cx="${x - w * .32}" cy="${y + w * .12}" r="${w * .13}" fill="${c}"/><circle cx="${x + w * .32}" cy="${y + w * .12}" r="${w * .13}" fill="${c}"/>`;
    b += `<path d="M${x - w * .505} 1001V${y + w * .5}a${w * .505} ${w * .505} 0 0 1 ${w * 1.01} 0V1001z" fill="${c}"/>` + (i === 3 ? eye(x, y + w * .45, e * 1.45) : eye(x - w * .2, y + w * .44, e) + eye(x + w * .2, y + w * .44, e));
    b += i === 2 ? `<ellipse cx="${x}" cy="${y + w * .82}" rx="${w * .09}" ry="${w * .11}" fill="${ink}"/>` : `<path d="M${x - w * .13} ${y + w * .76}q${w * .13} ${w * .17} ${w * .26} 0" stroke="${ink}" stroke-width="6" stroke-linecap="round"/>`;
  }
  return svg(1000, 1000, b, 'xMidYMax slice');
};

// A film countdown. n: the number, turn: how far the sweep has gone, in degrees.
export const countdown = ({ n = 3, turn = 142, ink = '#121212', bg = '#dcf64a' } = {}) => {
  const p = (a, r) => `${(500 + r * Math.sin(a * Math.PI / 180)).toFixed(1)} ${(500 - r * Math.cos(a * Math.PI / 180)).toFixed(1)}`, d = `M500 500L${p(0, 360)}A360 360 0 ${turn > 180 ? 1 : 0} 1 ${p(turn, 360)}z`, t = c => `<text x="500" y="696" text-anchor="middle" font-family="Anton" font-size="490" fill="${c}">${n}</text>`;
  return svg(1000, 1000, `<path d="M-900 500H1900M500 60V1900" stroke="${ink}" stroke-width="5"/><circle cx="500" cy="500" r="360" fill="${bg}"/>${t(ink)}<clipPath id="sweep"><path d="${d}"/></clipPath><path d="${d}" fill="${ink}"/><g clip-path="url(#sweep)">${t(bg)}</g><circle cx="500" cy="500" r="360" stroke="${ink}" stroke-width="12"/><circle cx="500" cy="500" r="402" stroke="${ink}" stroke-width="5"/>`, 'xMidYMid meet');
};

// Pages, cards or layers stacked in space. labels: short words, bottom to top.
export const layers = ({ labels = ['', '', '', ''], ink = 'currentColor', fills = ['#fff', '#b9dcf8', '#ffd0c2', '#dcf64a'] } = {}) => {
  let b = ''; const gap = 520 / Math.max(1, labels.length - 1);
  labels.forEach((l, i) => { const y = 760 - i * gap; b += `<g transform="translate(500 ${y})"><path d="M0-190 400 0 0 190-400 0z" fill="${fills[i % fills.length]}" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/><path d="M-400 0V24L0 214 400 24V0L0 190z" fill="${ink}"/><g transform="matrix(.89 .425 -.89 .425 0 0)"><text x="-190" y="205" font-family="Instrument Sans" font-weight="600" font-size="62" letter-spacing="-2" fill="#121212">${l}</text></g></g>`; });
  return svg(1000, 1000, b, 'xMidYMid meet');
};

// Painted scenery. view: 'sea' (a boat), 'bridge' (a train) or 'path' (someone walking). time: 'day', 'dusk' or 'night'.
// Leaves the top 40% calm for words. mono: true makes it quiet enough to sit behind a logo.
export const scene = ({ view = 'sea', time = 'day', seed = 5, mono = false } = {}) => {
  const P = mono ? ['#1d4a43', '#1a433d', '#163b36', '#113029', '#1b4a44', '#2a5f56', '#2f665c', '#dfe9d8'] : { day: ['#1f6b78', '#4d93a0', '#2d7480', '#124a4c', '#2b8f92', '#d8efe6', '#f3e6bd', '#e4553a'], dusk: ['#ff9460', '#e0775a', '#a9584f', '#2f4a45', '#3f9a8a', '#ffe3bd', '#ffe9b8', '#0d2f33'], night: ['#142d78', '#2c4d9c', '#1c3a80', '#0b1d47', '#1d4f9a', '#cfe0ff', '#f4f0dc', '#ff6a45'] }[time];
  const [sky, far, mid, near, water, light, sun, hot] = P, r = rnd(seed), W = 1600; let b = `<rect width="${W}" height="1000" fill="${sky}"/>`;
  b += `<circle cx="1010" cy="380" r="58" fill="${sun}" ${mono ? 'opacity=".12"' : ''}/>`;
  for (let i = 0; i < 11; i++) { const x = r() * W, y = 330 + r() * 110, w = 70 + r() * 190; b += `<path d="M${x} ${y}h${w}m${-w * .7} 13h${w * .5}" stroke="${light}" stroke-width="5" stroke-linecap="round" opacity="${mono ? .1 : .5}"/>`; }
  // a range of hills with short brush strokes down the lit side
  const range = (base, tall, step, fill, ink, marks) => {
    let d = `M0 1000V${base}`, y = base, up = 1, strokes = '';
    for (let x = 0; x <= W + step; x += step) { const px = x - step, py = y; y = base - tall * (.25 + .75 * Math.abs(Math.sin(x / 210 + seed + base))) - r() * tall * .3; d += `L${x.toFixed()} ${y.toFixed()}`; if (marks) for (let k = 0; k < marks; k++) { const t = r(), sx = px + (x - px) * t, sy = py + (y - py) * t + 6 + r() * tall * .7; strokes += `M${sx.toFixed()} ${sy.toFixed()}l${(6 + r() * 16).toFixed()} ${(12 + r() * 26).toFixed()}`; } }
    return `<path d="${d}V1000z" fill="${fill}"/><path d="${strokes}" stroke="${ink}" stroke-width="3.5" stroke-linecap="round" opacity="${mono ? .5 : .55}"/>`;
  };
  b += range(610, 170, 42, far, light, 1) + range(630, 95, 34, mid, far, 2) + `<rect y="622" width="${W}" height="400" fill="${water}"/>`;
  let w1 = '', w2 = '';
  for (let i = 0; i < 230; i++) { const t = r() ** .7, y = 634 + t * 360, x = r() * W, w = 14 + t * 60, m = `M${x.toFixed()} ${y.toFixed()}q${(w / 4).toFixed()} ${(-3 - t * 7).toFixed()} ${(w / 2).toFixed()} 0t${(w / 2).toFixed()} 0`; i % 3 ? (w1 += m) : (w2 += m); }
  b += `<path d="${w1}" stroke="${mid}" stroke-width="5" stroke-linecap="round" opacity=".6"/><path d="${w2}" stroke="${light}" stroke-width="4" stroke-linecap="round" opacity="${mono ? .15 : .75}"/>`;
  if (view === 'sea') {
    for (let i = 0; i < 9; i++) { const t = i / 9, y = 735 + t * 265, s = 26 + t * 250; b += `<path d="M${800 - s} ${y + 26}Q${800 - s * .5} ${y - 4} ${800 - s * .32} ${y + 14}M${800 + s} ${y + 26}Q${800 + s * .5} ${y - 4} ${800 + s * .32} ${y + 14}" stroke="${light}" stroke-width="${5 + t * 9}" stroke-linecap="round" opacity="${mono ? .3 : .95}"/>`; }
    b += `<path d="M764 706h72l-13 38h-46z" fill="${near}"/><path d="M780 676h40v30h-40z" fill="${light}"/><path d="M792 650h15v26h-15z" fill="${hot}"/><path d="M764 706h72" stroke="${hot}" stroke-width="8"/>`;
  }
  if (view === 'bridge') {
    let legs = ''; for (let x = 20; x < W; x += 195) legs += `M${x} 1000V612M${x + 28} 1000V612M${x + 28} 760Q${x + 111} 590 ${x + 195} 760`;
    b += `<path d="${legs}" stroke="${near}" stroke-width="17"/><path d="M0 604H${W}" stroke="${light}" stroke-width="22"/><path d="M0 617H${W}" stroke="${near}" stroke-width="9"/>`;
    for (let i = 0; i < 5; i++) b += `<rect x="${560 + i * 98}" y="556" width="92" height="38" rx="${i === 4 ? 12 : 5}" fill="${hot}"/><path d="M${572 + i * 98} 571h68" stroke="${light}" stroke-width="10" stroke-dasharray="14 7"/>`;
  }
  if (view === 'path') {
    b += `<path d="M784 640h32L1090 1000H510z" fill="${sun}"/>`; let planks = '';
    for (let i = 1; i < 17; i++) { const t = (i / 17) ** 1.9, y = 640 + 360 * t; planks += `M${784 - 274 * t} ${y}H${816 + 274 * t}`; }
    b += `<path d="${planks}" stroke="${mid}" stroke-width="4" opacity=".6"/>`;
    for (const q of [-1, 1]) { let p = `M${800 + q * 16} 626L${800 + q * 300} 880`; for (let i = 1; i < 9; i++) { const t = (i / 9) ** 1.6; p += `M${800 + q * (16 + 274 * t)} ${640 + 360 * t}V${626 + 250 * t}`; } b += `<path d="${p}" stroke="${near}" stroke-width="7" stroke-linecap="round"/>`; }
    b += `<path d="M786 806l4-66q10-16 22 0l4 66M794 800v44M807 800v44" fill="${near}" stroke="${near}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><circle cx="801" cy="718" r="13" fill="${near}"/>`;
  }
  // pines leaning in from both edges of the picture
  const pine = (x, y, h) => { let p = ''; for (let k = 0; k < 6; k++) { const t = k / 6, w = h * (.1 + t * .24), yy = y - h + h * t * .92; p += `M${x} ${yy - h * .1}L${x + w} ${yy + h * .13}L${x + w * .3} ${yy + h * .1}L${x} ${yy + h * .16}L${x - w * .3} ${yy + h * .1}L${x - w} ${yy + h * .13}z`; } return p; };
  let trees = ''; for (let i = 0; i < 15; i++) for (const q of [0, 1]) { const t = i / 15, x = 470 * t; trees += pine(q ? W - x : x, 690 + t * 40 - (1 - t) * 60 + r() * 20, (1 - t) * 190 + 50); }
  b += `<path d="M0 590Q300 640 520 ${view === 'path' ? 690 : 720}L0 830zM${W} 590Q${W - 300} 640 ${W - 520} ${view === 'path' ? 690 : 720}L${W} 830z" fill="${near}"/><path d="${trees}" fill="${near}"/>`;
  return svg(W, 1000, b, 'xMidYMid slice');
};

const ALL = { scene, pile, ring, cubes, crowd, countdown, layers };
export const draw = (where, art) => { document.querySelector(where).innerHTML = art; };
document.querySelectorAll('[data-art]').forEach(e => { e.innerHTML = ALL[e.dataset.art](JSON.parse(e.dataset.opt || '{}')); });
// The logo, in one place. Set window.MARK in the page to the inside of a 64 by 64 SVG that uses currentColor.
const MARK = window.MARK || '<path d="M8 4h48v56H8z" fill="none" stroke="currentColor" stroke-width="7"/><circle cx="25" cy="22" r="6" fill="currentColor"/><path d="M12 56 28 36l9 9 8-10 8 9v12z" fill="currentColor"/>';
document.querySelectorAll('[data-mark]').forEach(e => { e.innerHTML = `<svg viewBox="0 0 64 64" width="100%" height="100%" style="display:block">${MARK}</svg>`; });
