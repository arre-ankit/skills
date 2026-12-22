// One hundred marks become one. Every circle is a real item, and it stays the same circle throughout.
// const dots = shrinkingDots(svg, [
//   { n: 100 },                 first step: everything, in an even grid
//   { n: 41, how: 'leave' },    the rest shrink to gray dots where they stand
//   { n: 17, how: 'merge' },    duplicates slide onto their twin; more copies = bigger
//   { n: 6,  how: 'drop' },     the rest disappear
//   { n: 1,  how: 'fill' },     the last one grows until it covers the stage
// ]);
// dots.go(2);  dots.resize();  dots.destroy();
// Options: color, muted, x and y (centre of the group, 0 to 1), size (share of the stage it may use).
export function shrinkingDots(svg, steps, options = {}) {
  const { color = '#2a2ee8', muted = '#a9a6c8', x = 0.5, y = 0.5, size = 0.82 } = options;
  const NS = 'http://www.w3.org/2000/svg';
  const total = steps[0].n;
  const side = Math.ceil(Math.sqrt(total));
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;

  // Scatter who survives, so the filter does not simply eat the grid from one corner.
  const noise = (i) => { const v = Math.sin((i + 1) * 127.1) * 43758.5453; return v - Math.floor(v); };
  const seats = Array.from({ length: total }, (_, i) => i).sort((a, b) => noise(a) - noise(b));
  const circles = seats.map(() => document.createElementNS(NS, 'circle'));
  svg.replaceChildren(...circles.slice().reverse()); // the last survivor is drawn on top

  const grid = (i, n, cols, gap, cx, cy) => {
    const rows = Math.ceil(n / cols), row = Math.floor(i / cols);
    const inRow = row === rows - 1 ? n - row * cols : cols;
    return [cx + (i % cols - (inRow - 1) / 2) * gap, cy + (row - (rows - 1) / 2) * gap];
  };

  function layout(k) {
    const W = svg.clientWidth, H = svg.clientHeight, cx = W * x, cy = H * y;
    const box = Math.min(2 * Math.min(cx, W - cx), 2 * Math.min(cy, H - cy)) * size;
    const base = box / side;
    let state = seats.map((seat) => {
      const [px, py] = grid(seat, total, side, base, cx, cy);
      return { x: px, y: py, r: base * 0.34, fill: color, opacity: 1, copies: 1 };
    });
    for (let s = 1; s <= k; s++) {
      const { n, how = 'drop' } = steps[s], before = steps[s - 1].n;
      if (how === 'leave') {
        for (let i = n; i < before; i++) Object.assign(state[i], { r: base * 0.12, fill: muted });
        continue;
      }
      if (how === 'fill') {
        state.forEach((c, i) => Object.assign(c, { x: cx, y: cy, r: i ? 0 : Math.hypot(W, H) * 1.05, opacity: i ? 0 : 1 }));
        continue;
      }
      if (how === 'merge') for (let i = n; i < before; i++) state[i % n].copies += state[i].copies;
      const cols = Math.ceil(Math.sqrt(n * 1.25)), gap = Math.min(box / cols, box / Math.ceil(n / cols), box * 0.4);
      const most = Math.max(...state.slice(0, n).map((c) => c.copies));
      state = state.map((c, i) => {
        const [px, py] = grid(i < n ? i : i % n, n, cols, gap, cx, cy);
        if (i >= n) return { ...c, x: px, y: py, r: 0, opacity: 0 };
        const weight = most > 1 && how === 'merge' ? 0.62 + 0.38 * (c.copies / most) : 1;
        return { ...c, x: px, y: py, r: gap * 0.36 * weight, fill: color, opacity: 1 };
      });
    }
    return state;
  }

  function paint() {
    const ease = calm.matches ? 'none' : ['cx', 'cy', 'r'].map((p) => `${p} .9s cubic-bezier(.22,1,.36,1)`).join() + ',fill .5s,opacity .6s';
    layout(current).forEach((c, i) => {
      circles[i].style.cssText = `cx:${c.x}px;cy:${c.y}px;r:${c.r}px;fill:${c.fill};opacity:${c.opacity};transition:${ease}`;
    });
  }

  const watch = new ResizeObserver(paint);
  watch.observe(svg);
  paint();
  return {
    go(k) { current = Math.max(0, Math.min(steps.length - 1, k)); paint(); },
    get step() { return current; },
    resize: paint,
    destroy() { watch.disconnect(); svg.replaceChildren(); },
  };
}

// Ties the steps to scrolling. `section` is tall (about 100vh per step); the svg sits in a sticky child.
export function stepOnScroll(section, count, onStep) {
  let last = -1;
  const read = () => {
    const room = section.offsetHeight - innerHeight;
    if (room <= 0) return;
    const k = Math.max(0, Math.min(count - 1, Math.floor((-section.getBoundingClientRect().top / room) * count)));
    if (k !== last) onStep((last = k));
  };
  addEventListener('scroll', read, { passive: true });
  addEventListener('resize', read);
  read();
  return () => { removeEventListener('scroll', read); removeEventListener('resize', read); };
}
