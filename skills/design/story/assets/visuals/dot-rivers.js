// Dot rivers. One dot is one visitor. The width of a river is how many went that way.
import {
  visual,
  min,
  round,
  lerp,
  span,
  inout,
  rand,
  each,
  mix,
  dot,
  path,
  ink,
  blue,
  orange,
  teal,
  cap,
  big,
} from '../kit.js';

export default visual(
  {
    name: 'Dot rivers',
    one: 'One dot is one visitor. The width of a river is how many went that way.',
    still: 3,
    data: {
      rivers: [
        ['bought', 18],
        ['will come back', 33],
        ['left', 45],
      ],
      worth: 1,
    },
  },
  (W, H, o) => {
    const U = min(W, H),
      r = rand(9),
      e = o.rivers
        .slice(0, 4)
        .map(([l, v], i, a) => [l, v, [blue, teal, orange, '#77748f'][i], ((i + 0.5) / a.length) * 0.94 + 0.03]),
      n = e.reduce((a, g) => a + g[1], 0),
      X0 = W * 0.05,
      X1 = W * 0.68;
    let off = 0;
    e.forEach(g => {
      g.w = (g[1] / n) * H * 0.5;
      g.s = H * 0.25 + off;
      off += g.w;
    });
    const D = [];
    e.forEach((g, k) => each(round(g[1] / o.worth), () => D.push({ k, u: r(), l: r() - 0.5, v: 0.1 + r() * 0.05 })));
    const y = (g, u, l) => lerp(g.s + g.w / 2, H * g[3], inout(span(u, 0.22, 0.8))) + l * g.w * 0.84;
    return (c, t, m, dt) => {
      e.forEach(g => {
        path(
          c,
          [
            ...each(31, i => [lerp(X0, X1, i / 30), y(g, i / 30, -0.6)]),
            ...each(31, i => [lerp(X1, X0, i / 30), y(g, 1 - i / 30, 0.6)]),
          ],
          null,
          1,
          g[2] + '1f',
          1,
        );
        big(c, g[1], X1 + U * 0.05, H * g[3] - U * 0.03, U * 0.14, ink);
        cap(c, g[0], X1 + U * 0.055, H * g[3] + U * 0.065, U);
      });
      for (const b of D) {
        b.u = (b.u + b.v * dt) % 1;
        const x = lerp(X0, X1, b.u),
          Y = y(e[b.k], b.u, b.l);
        dot(c, x, Y, U * 0.0135, mix(blue, e[b.k][2], span(b.u, 0.2, 0.55)));
      }
    };
  },
);
