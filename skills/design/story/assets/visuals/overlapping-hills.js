// Overlapping hills. One hill is one month. A tall peak means a busy hour.
import {
  visual,
  min,
  max,
  floor,
  round,
  exp,
  clamp,
  lerp,
  span,
  inout,
  over,
  each,
  mix,
  text,
  path,
  ink,
  grey,
  bg,
  blue,
  sky,
} from '../kit.js';

export default visual(
  {
    name: 'Overlapping hills',
    one: 'One hill is one month. A tall peak means a busy hour.',
    still: 4,
    data: { rows: null, at: k => `${round(k * 24)}:00` },
  },
  (W, H, o) => {
    const U = min(W, H),
      rows = o.rows || ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'].map(l => [l]),
      n = rows.length,
      mo = rows.map(r => r[0]),
      top = max(1, ...rows.flatMap(r => r[1] || []));
    const f = (i, x) => {
      const v = rows[i][1];
      if (v) {
        const q = x * (v.length - 1),
          j = min(v.length - 2, floor(q));
        return lerp(v[j], v[j + 1], inout(q - j)) / top;
      }
      const g = (a, b, s) => a * exp(-(((x - b) / s) ** 2));
      return (
        g(0.5 + i * 0.08, 0.3 + i * 0.012, 0.09) + g(0.95 - i * 0.06, 0.62 + i * 0.02, 0.11) + g(0.3, 0.82, 0.05) + 0.03
      );
    };
    return (c, t, m) => {
      const X = W * 0.14,
        F = W * 0.8,
        p = t % 9;
      each(n, i => {
        const k = over(span(p, i * 0.12, i * 0.12 + 1.1)) * (1 - inout(span(p, 8, 8.8))),
          y = H * (0.3 + (i * 0.57) / max(1, n - 1)),
          P = each(61, j => {
            const x = j / 60;
            return [X + F * x, y - f(i, x) * H * 0.24 * k];
          });
        path(c, [[X, y], ...P, [X + F, y]], null, 1, mix(sky, blue, i / max(1, n - 1)), 1);
        path(c, P, bg, 2);
        text(c, mo[i], X - U * 0.03, y - U * 0.02, max(12, U * 0.042), grey, 'sans', 'right', 500);
      });
      const x = clamp(m.x, X, X + F);
      path(
        c,
        [
          [x, H * 0.1],
          [x, H * 0.87],
        ],
        ink,
        1.4,
      );
      text(c, o.at((x - X) / F), clamp(x, X + 20, X + F - 20), H * 0.93, U * 0.05, ink, 'sans', 'center', 600);
    };
  },
);
