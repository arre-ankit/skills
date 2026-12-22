// Dash graph. One dash is ten requests. A tall stack is a busy hour.
import {
  visual,
  sin,
  min,
  max,
  abs,
  floor,
  ceil,
  round,
  clamp,
  rand,
  each,
  setFont,
  box,
  path,
  bg,
  ink,
  faint,
  thin,
  ice,
  amber,
  lab,
  num,
} from '../kit.js';

export default visual(
  {
    name: 'Dash graph',
    one: 'One dash is ten requests. A tall stack is a busy hour.',
    still: 4,
    data: { title: 'Traffic', values: null, labels: null, unit: 'requests', worth: 10 },
  },
  (W, H, o) => {
    const U = min(W, H),
      r = rand(6),
      raw = o.values || each(34, i => round(48 + 110 * abs(sin(i * 0.23)) + r() * 53)),
      n = raw.length,
      rows = max(8, ceil(max(...raw) / o.worth)),
      v = raw.map(q => q / o.worth / rows),
      k = v.map(() => 0),
      X = W * 0.06,
      w = (W * 0.88) / n,
      h = (H * 0.6) / rows,
      B = H * 0.88;
    return (c, t, m) => {
      const p = t % 8,
        hot = clamp(floor((m.x - X) / w), 0, n - 1);
      v.forEach((q, i) => {
        k[i] += ((p > i * 0.03 && p < 7.4 ? q : 0.03) - k[i]) * 0.1;
        const z = round(k[i] * rows);
        for (let j = 0; j < z; j++) {
          c.fillStyle = i === hot ? ice : j > rows * 0.75 ? amber : `rgba(241,239,232,${0.35 + (j / rows) * 0.6})`;
          c.fillRect(X + i * w + w * 0.14, B - j * h, w * 0.72, max(1.5, h * 0.28));
        }
      });
      path(
        c,
        [
          [X, B + h],
          [X + W * 0.88, B + h],
        ],
        faint,
      );
      const say = `${o.labels ? o.labels[hot] + ': ' : ''}${raw[hot].toLocaleString()}`;
      setFont(c, 'mono', max(12, U * 0.042), 500);
      const bw = c.measureText(say).width + U * 0.06,
        tx = clamp(X + hot * w - bw / 2, X, W * 0.94 - bw),
        ty = B - round(k[hot] * rows) * h - U * 0.15;
      box(c, tx, max(H * 0.03, ty), bw, U * 0.11, 0, bg, thin);
      lab(c, say, tx + U * 0.03, max(H * 0.03, ty) + U * 0.058, U, ink);
      num(c, o.title, X, H * 0.08, U * 0.09);
      lab(c, `1 dash = ${o.worth} ${o.unit}`, X, H * 0.95, U);
    };
  },
);
