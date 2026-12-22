// Doodle town. One building is one shop, customer or place you serve.
import {
  visual,
  sin,
  cos,
  min,
  max,
  floor,
  PI,
  round,
  TAU,
  span,
  rand,
  each,
  dot,
  box,
  path,
  ink,
  orange,
  sun,
  paper,
  six,
} from '../kit.js';

export default visual(
  {
    name: 'Doodle town',
    one: 'One building is one shop, customer or place you serve.',
    still: 6,
    data: { count: 9 },
  },
  (W, H, o) => {
    const U = min(W, H),
      G = H * 0.84,
      r = rand(33),
      B = [];
    let x = W * 0.02;
    const kinds = each(o.count, i => [0, 1, 2, 3, 0, 4, 1, 2, 5][i % 9]),
      wide = [0.085, 0.062, 0.095, 0.072, 0.05, 0.07],
      fit = 0.71 / kinds.reduce((a, k) => a + wide[k] + 0.006, 0);
    kinds.forEach((k, i) => {
      const w = W * wide[k] * fit,
        h = U * [0.36, 0.58, 0.26, 0.42, 0.7, 0.34][k];
      B.push({ x, w, h, k, i, f: 0, c: six[i % 6] });
      x += w + W * 0.006 * fit;
    });
    const all = x,
      wr = min(U * 0.24, (W - all) * 0.46),
      wx = all + (W - all) / 2,
      j = each(60, () => (r() - 0.5) * 2.2);
    return (c, t, m) => {
      const p = t % 14,
        k = span(p, 0.2, 4) * W * 1.05;
      dot(c, W * 0.86, H * 0.17, U * 0.065, null, ink, 2);
      each(8, i => {
        const a = (i * PI) / 4 + t * 0.3;
        path(
          c,
          [
            [W * 0.86 + cos(a) * U * 0.085, H * 0.17 + sin(a) * U * 0.085],
            [W * 0.86 + cos(a) * U * 0.11, H * 0.17 + sin(a) * U * 0.11],
          ],
          ink,
          2,
        );
      });
      [
        [0.1, 0.16, 1],
        [0.5, 0.1, 0.7],
      ].forEach(([u, y, s], i) => {
        const X = ((W * u + t * 9 * s) % (W * 1.2)) - W * 0.1;
        c.beginPath();
        c.arc(X, H * y, U * 0.035 * s, PI * 0.8, PI * 1.7);
        c.arc(X + U * 0.05 * s, H * y - U * 0.018, U * 0.045 * s, PI * 1.1, PI * 1.95);
        c.arc(X + U * 0.1 * s, H * y, U * 0.035 * s, PI * 1.4, PI * 0.25);
        c.closePath();
        c.strokeStyle = ink;
        c.lineWidth = 2;
        c.stroke();
      });
      c.save();
      c.beginPath();
      c.rect(0, 0, k, H);
      c.clip();
      B.forEach((b, n) => {
        const y = G - b.h,
          hot = m.x > b.x && m.x < b.x + b.w && m.y > y && (m.on || p > 4);
        b.f += ((hot ? 1 : 0) - b.f) * 0.1;
        const J = q => j[(n * 7 + q) % 60],
          base = [
            [b.x + J(0), G],
            [b.x + J(1), y + J(2)],
            [b.x + b.w + J(3), y + J(4)],
            [b.x + b.w + J(5), G],
          ];
        let roof = base;
        if (b.k === 0) roof = [base[0], base[1], [b.x + b.w / 2, y - b.w * 0.5], base[2], base[3]];
        if (b.k === 1)
          roof = [
            base[0],
            base[1],
            [b.x + b.w * 0.35, y - b.w * 0.4],
            [b.x + b.w * 0.5, y - b.w * 1.1],
            [b.x + b.w * 0.65, y - b.w * 0.4],
            base[2],
            base[3],
          ];
        if (b.k === 4)
          roof = [
            base[0],
            ...each(13, i => {
              const a = PI + (i / 12) * PI;
              return [b.x + b.w / 2 + (cos(a) * b.w) / 2, y + sin(a) * b.w * 0.9];
            }),
            base[3],
          ];
        c.globalAlpha = b.f;
        path(c, roof, null, 1, b.c, 1);
        c.globalAlpha = 1;
        path(c, roof, ink, 2.2);
        const nx = max(2, round(b.w / (U * 0.06))),
          ny = max(2, floor(b.h / (U * 0.09)));
        each(nx * ny, i => {
          const X = b.x + (b.w * ((i % nx) + 0.28)) / nx,
            Y = y + U * 0.03 + (floor(i / nx) * (b.h - U * 0.06)) / ny,
            on = sin(i * 9 + n * 5 + floor(t * 0.7)) > 0.55;
          box(c, X, Y, (b.w / nx) * 0.45, U * 0.035, 1, on ? sun : null, ink, 1.4);
        });
      });
      path(
        c,
        [
          [wx - wr * 0.5, G],
          [wx, G - wr * 1.25],
          [wx + wr * 0.5, G],
        ],
        ink,
        2.4,
      );
      each(10, i => {
        const a = (i * TAU) / 10 + t * 0.4,
          X = wx + cos(a) * wr,
          Y = G - wr * 1.25 + sin(a) * wr;
        path(
          c,
          [
            [wx, G - wr * 1.25],
            [X, Y],
          ],
          ink,
          1.2,
        );
        box(c, X - 5, Y, 10, 9, 3, six[i % 6], ink, 1.4);
      });
      dot(c, wx, G - wr * 1.25, wr, null, ink, 2.4);
      c.restore();
      path(
        c,
        [
          [0, G],
          [k, G],
        ],
        ink,
        2.6,
      );
      if (p > 3) {
        const X = ((t * U * 0.16) % (W * 1.3)) - W * 0.15,
          Y = G + U * 0.055;
        box(c, X, Y - U * 0.045, U * 0.14, U * 0.045, 5, orange, ink, 2);
        box(c, X + U * 0.03, Y - U * 0.08, U * 0.075, U * 0.04, [7, 7, 0, 0], paper, ink, 2);
        dot(c, X + U * 0.03, Y + 1, U * 0.018, paper, ink, 2.4);
        dot(c, X + U * 0.11, Y + 1, U * 0.018, paper, ink, 2.4);
      }
    };
  },
);
