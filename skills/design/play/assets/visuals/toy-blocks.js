// Toy blocks. One brick is ten sign-ups.
import {
  visual,
  sin,
  cos,
  min,
  max,
  abs,
  round,
  exp,
  lerp,
  span,
  inout,
  over,
  each,
  dot,
  box,
  path,
  at,
  ink,
  orange,
  sun,
  sage,
  sky,
  plum,
  lake,
  say,
} from '../kit.js';

export default visual(
  {
    name: 'Toy blocks',
    one: 'One brick is ten sign-ups.',
    still: o => o.stacks.reduce((a, s) => a + round(s[1] / o.worth), 0) * 0.2 + 3,
    data: {
      stacks: [
        ['Jan', 30],
        ['Feb', 50],
        ['Mar', 40],
        ['Apr', 70],
        ['May', 60],
      ],
      worth: 10,
      unit: 'sign-ups',
    },
  },
  (W, H, o) => {
    const U = min(W, H),
      v = o.stacks.map(s => round(s[1] / o.worth)),
      n = v.length,
      best = v.indexOf(max(...v)),
      w = (W * 0.84) / n,
      h = min((H * 0.66) / max(...v), w * 0.5),
      y0 = H * 0.87,
      col = each(n, i => [sage, sun, orange, lake, plum, sky][i % 6]),
      names = o.stacks.map(s => s[0]),
      build = v.reduce((a, b) => a + b, 0) * 0.2 + 1.4,
      Q = [];
    v.forEach((k, i) => each(k, j => Q.push([i, j])));
    Q.sort((a, b) => a[1] - b[1] || a[0] - b[0]);
    const brick = (c, x, y, w, h, col, s = 1) => {
      const H1 = h * s,
        k = w * (1 + (1 - s) * 0.5);
      [-0.3, 0, 0.3].forEach(q => {
        box(c, x + q * k - w * 0.09, y - H1 - h * 0.17, w * 0.18, h * 0.3, 3, col);
        box(c, x + q * k - w * 0.09, y - H1 - h * 0.17, w * 0.18, h * 0.07, 2, '#ffffff66');
      });
      box(c, x - k / 2, y - H1, k, H1 - 2, 4, col);
      box(c, x - k / 2, y - h * 0.2, k, h * 0.2 - 2, [0, 0, 4, 4], '#06323a2b');
    };
    return (c, t) => {
      const p = t % (build + 4.6),
        gone = inout(span(p, build + 3.2, build + 4.3));
      let tall = 0;
      v.forEach((_, i) => {
        const x = W * 0.08 + w * (i + 0.5);
        say(c, names[i], x, H * 0.93, U * 0.055, ink, 'center');
      });
      Q.forEach(([i, j], q) => {
        const k = p - 0.2 - q * 0.2;
        if (k < 0) return;
        const fall = min(1, k / 0.38),
          y = lerp(-h, y0 - j * h * 0.98, fall * fall),
          s = k > 0.38 ? 1 - 0.3 * exp(-(k - 0.38) * 11) * cos((k - 0.38) * 26) : 1;
        if (i === best && k > 0.4) tall = j + 1;
        at(
          c,
          W * 0.08 + w * (i + 0.5) + gone * (j - 2) * U * 0.16 * (i % 2 ? 1 : -1),
          y + gone * gone * H * 1.1,
          gone * (j - 3) * 0.5,
          1,
          () => brick(c, 0, 0, w * 0.82, h, col[i], s),
        );
      });
      if (p > build && gone < 0.02) {
        const x = W * 0.08 + w * (best + 0.5),
          y = y0 - tall * h * 0.98 - h * 0.1 - abs(sin(t * 5)) * U * 0.03,
          s = U * 0.1 * over(span(p, build, build + 0.5));
        box(c, x - s * 0.25, y - s * 0.7, s * 0.5, s * 0.7, s * 0.15, orange);
        dot(c, x, y - s * 0.95, s * 0.27, sun);
        dot(c, x - s * 0.09, y - s * 0.98, s * 0.035, ink);
        dot(c, x + s * 0.09, y - s * 0.98, s * 0.035, ink);
        const a = sin(t * 8) * 0.3;
        path(
          c,
          [
            [x + s * 0.2, y - s * 0.55],
            [x + s * 0.5, y - s * (0.9 + a)],
          ],
          orange,
          s * 0.13,
        );
        path(
          c,
          [
            [x - s * 0.2, y - s * 0.55],
            [x - s * 0.5, y - s * (0.9 - a)],
          ],
          orange,
          s * 0.13,
        );
      }
      path(
        c,
        [
          [W * 0.05, y0 + 1],
          [W * 0.95, y0 + 1],
        ],
        ink,
        3,
      );
      say(c, `1 brick = ${o.worth} ${o.unit}`, W * 0.05, H * 0.07, U * 0.05);
    };
  },
);
