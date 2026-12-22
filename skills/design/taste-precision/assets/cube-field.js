// A skyline of outlined cubes that breathes, lifts near the cursor and has a few lit ones.
// const field = cubeField(canvas, { cols: 10, rows: 10, lit: [64] });
// One cube is one real item. `lit` lists the items that matter.
// Clicking steps through `accents` and sets --accent on the page. Pass one accent to turn that off.
export function cubeField(canvas, options = {}) {
  const { cols = 10, rows = 10, lit = [], accents = ['#9be7f5', '#c9f26b', '#ffab6b'], ground = '#121212', roof = '#171717', line = '241,239,232', wave = 0.42, lift = 1.9 } = options;
  const ctx = canvas.getContext('2d');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const live = new Set(lit), heights = new Float32Array(cols * rows);
  let W = 0, H = 0, S = 1, mx = -1e4, my = -1e4, visible = true, frame = 0, tone = 0;

  const iso = (x, y, z) => [W / 2 + (x - y - (cols - rows) / 2) * S * 0.866, H / 2 + (x + y - (cols + rows) / 2) * S * 0.5 - z * S];
  const face = (points, fill, stroke) => {
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.fillStyle = fill; ctx.fill();
    ctx.strokeStyle = stroke; ctx.stroke();
  };

  function draw(time = 0) {
    frame = 0;
    const accent = accents[tone], k = 0.09, still = calm.matches;
    ctx.clearRect(0, 0, W, H);
    ctx.lineWidth = 1;
    // Back to front, so filled faces hide the lines behind them.
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const i = y * cols + x, on = live.has(i), [px, py] = iso(x + 0.5, y + 0.5, 0.4);
      const far = Math.hypot(px - mx, (py - my) * 1.5) / S, near = Math.max(0, 1 - far / 3.6);
      const idle = still ? 0 : wave * (Math.sin(time / 1300 + x * 0.6 + y * 0.45) + 1);
      const goal = (on ? 2.1 : 0) + idle + Math.max(0, lift - far * 0.5);
      heights[i] += (goal - heights[i]) * (still ? 1 : 0.13);
      const top = heights[i] + 0.35, p = (a, b, c) => iso(x + a, y + b, c);
      const stroke = on ? accent : `rgba(${line},${0.3 + near * 0.6})`;
      face([p(k, 1 - k, top), p(1 - k, 1 - k, top), p(1 - k, 1 - k, 0), p(k, 1 - k, 0)], on ? accent + '66' : ground, stroke);
      face([p(1 - k, k, top), p(1 - k, 1 - k, top), p(1 - k, 1 - k, 0), p(1 - k, k, 0)], on ? accent + '33' : ground, stroke);
      face([p(k, k, top), p(1 - k, k, top), p(1 - k, 1 - k, top), p(k, 1 - k, top)], on ? accent : near > 0.55 ? accent + '40' : roof, stroke);
    }
    if (visible && !still) frame = requestAnimationFrame(draw);
  }
  const wake = () => { if (!frame && W) draw(performance.now()); };

  const size = new ResizeObserver(() => {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = W * ratio; canvas.height = H * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    S = Math.min(W / ((cols + rows) * 0.91), H / ((cols + rows) * 0.5 + 2.6));
    wake();
  });
  const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) wake(); });
  const move = (e) => { const r = canvas.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; wake(); };
  const leave = () => { mx = my = -1e4; wake(); };
  const click = () => { tone = (tone + 1) % accents.length; document.documentElement.style.setProperty('--accent', accents[tone]); wake(); };
  size.observe(canvas);
  seen.observe(canvas);
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerleave', leave);
  if (accents.length > 1) canvas.addEventListener('click', click);
  return {
    light(items) { live.clear(); items.forEach((i) => live.add(i)); wake(); },
    destroy() {
      cancelAnimationFrame(frame); frame = 0; W = 0;
      size.disconnect(); seen.disconnect();
      canvas.removeEventListener('pointermove', move); canvas.removeEventListener('pointerleave', leave); canvas.removeEventListener('click', click);
    },
  };
}
