// Long line. The line is the journey. One stop is one milestone.
import {
  visual,
  min,
  floor,
  clamp,
  span,
  inout,
  over,
  mix,
  text,
  dot,
  path,
  loopLine,
  ink,
  grey,
  blue,
  pale,
  white,
  cap,
} from '../kit.js';

export default visual(
  {
    name: 'Long line',
    one: 'The line is the journey. One stop is one milestone.',
    still: 5.8,
    data: {
      stops: [
        ['Day 1', 'Say hello'],
        ['Week 2', 'First launch'],
        ['Month 6', 'A full team'],
      ],
    },
  },
  (W, H, o) => {
    const U = min(W, H),
      P = u => loopLine(u, [-W * 0.05, H * 0.86], [W * 0.46, H * 0.66], [W * 1.05, H * 0.3], U * 0.21, W * 0.06),
      stops = o.stops.slice(0, 3).map((s, i) => [[0.14, 0.51, 0.87][i], ...s]);
    return (c, t) => {
      const p = t % 8.5,
        a = inout(span(p, 0, 4.6)),
        z = inout(span(p, 6.9, 8.4)),
        n = 150;
      let last = null;
      for (let i = floor(z * n); i < a * n; i++) {
        const A = P(i / n),
          B = P((i + 1) / n);
        path(c, [A, B], mix(pale, blue, i / n), U * 0.034);
        last = B;
      }
      if (last && a < 1) dot(c, ...last, U * 0.034, ink);
      stops.forEach(([u, x, y], i) => {
        const k = over(span(a, u, u + 0.07)) * (1 - span(z, u, u + 0.05)),
          [px, py] = P(u);
        if (k <= 0) return;
        dot(c, px, py, U * 0.032 * k, white, ink, 2.5);
        c.globalAlpha = clamp(k);
        const dy = i === 1 ? U * 0.13 : i ? U * 0.17 : -U * 0.17;
        const lx = px + (i === 2 ? U * 0.07 : 0);
        text(c, x, lx, py + dy, U * 0.06, ink, 'sans', 'center', 600);
        cap(c, y, lx, py + dy + U * 0.065, U, grey, 'center');
        c.globalAlpha = 1;
      });
    };
  },
);
