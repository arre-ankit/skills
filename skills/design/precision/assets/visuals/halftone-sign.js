// Halftone sign. One dot is one user online. Bigger dots are busier users.
import {
  visual,
  sin,
  min,
  max,
  abs,
  floor,
  hypot,
  sqrt,
  exp,
  clamp,
  lerp,
  span,
  mix,
  dot,
  ink,
  grey,
  ice,
} from '../kit.js';

export default visual(
  {
    name: 'Halftone sign',
    one: 'One dot is one user online. Bigger dots are busier users.',
    still: 2,
    data: { signs: ['play', 'pause', 'check'] },
  },
  (W, H, o) => {
    const U = min(W, H),
      g = U / 27,
      R = U * 0.43,
      X = W / 2,
      Y = H / 2,
      seg = (x, y, a, b, w) => {
        const dx = b[0] - a[0],
          dy = b[1] - a[1],
          k = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy));
        return hypot(x - a[0] - dx * k, y - a[1] - dy * k) - w;
      },
      all = {
        play: (x, y) => max(-x - 0.28, x * 0.5 + abs(y) * 0.87 - 0.24),
        pause: (x, y) => max(abs(abs(x) - 0.2) - 0.1, abs(y) - 0.38),
        check: (x, y) =>
          min(seg(x, y, [-0.34, 0.02], [-0.08, 0.28], 0.1), seg(x, y, [-0.08, 0.28], [0.38, -0.26], 0.1)),
      },
      sg = o.signs.map(s => all[s]),
      n = sg.length;
    return (c, t, m) => {
      const p = t % (n * 3),
        i = floor(p / 3),
        k = span(p % 3, 2.5, 3);
      for (let y = -R; y <= R; y += g)
        for (let x = -R; x <= R; x += g) {
          const d = hypot(x, y) / R;
          if (d > 1) continue;
          const a = sg[i](x / R, y / R),
            b = sg[(i + 1) % n](x / R, y / R),
            v = lerp(a, b, k),
            inside = clamp(0.5 - v * 9),
            dent = exp(-((hypot(X + x - m.x, Y + y - m.y) / R / 0.26) ** 2)),
            rip = 0.5 + 0.5 * sin(d * 12 - t * 3.2);
          const sz = g * 0.47 * lerp(0.5 + rip * 0.4, 0.1, inside) * sqrt(1 - d * d * 0.55) * (1 - dent * 0.75);
          dot(c, X + x, Y + y, sz, inside > 0.5 ? grey : mix(ice, ink, rip));
        }
    };
  },
);
