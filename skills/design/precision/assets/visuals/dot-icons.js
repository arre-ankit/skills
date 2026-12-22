// Dot icons. One panel is one feature. The dots act out what it does.
import { visual, sin, min, abs, hypot, exp, clamp, lerp, mix, dot, path, ink, grey, faint, ice, lab } from '../kit.js';

export default visual(
  {
    name: 'Dot icons',
    one: 'One panel is one feature. The dots act out what it does.',
    still: 2,
    data: { labels: ['Move', 'Watch', 'Fill', 'Scan'] },
  },
  (W, H, o) => {
    const n = 9,
      gap = min(W / 30, H / 26),
      names = o.labels,
      f = [
        (x, y, t) => {
          const d = (x + (n - 1 - y)) / 2,
            k = (t * 5) % 13;
          return abs(x - (n - 1 - y)) < 1.2 ? exp(-(((d - k) / 1.5) ** 2)) + 0.25 : 0;
        },
        (x, y, t) => {
          const d = hypot(x - 4, y - 4),
            k = (t * 3.2) % 8;
          return exp(-(((d - k) / 0.75) ** 2)) + (d < 0.5);
        },
        (x, y, t) => +(n - y <= 4.5 + 3 * sin(t * 1.3 + x * 0.55)),
        (x, y, t) => {
          const k = (sin(t * 1.4) + 1) * 4.5 - 0.5;
          return exp(-(((x - k) / 0.9) ** 2)) + ((x * 5 + y * 7) % 6 === 0 && x < k ? 0.5 : 0);
        },
      ];
    return (c, t, m) => {
      f.forEach((g, i) => {
        const px = W * (i % 2 ? 0.75 : 0.25),
          py = H * (i > 1 ? 0.72 : 0.24),
          on = abs(m.x - px) < W / 4 && abs(m.y - py) < H / 4;
        for (let y = 0; y < n; y++)
          for (let x = 0; x < n; x++) {
            const v = clamp(g(x, y, t));
            dot(
              c,
              px - W * 0.045 + x * gap,
              py + (y - 4) * gap,
              gap * lerp(0.15, 0.36, v),
              mix('#4a4944', on ? ice : ink, v),
            );
          }
        lab(c, names[i], px - W * 0.21, py, min(W, H), on ? ice : grey);
        if (i < 2)
          path(
            c,
            [
              [W * (0.5 * i) + 14, H / 2],
              [W * (0.5 * i + 0.5) - 14, H / 2],
            ],
            faint,
          );
      });
    };
  },
);
