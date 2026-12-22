// Exploded layers. One plate is one layer of the system.
import {
  visual,
  sin,
  cos,
  min,
  max,
  floor,
  PI,
  round,
  clamp,
  lerp,
  span,
  inout,
  each,
  path,
  roof,
  ink,
  ice,
  lab,
  iso,
  block,
} from '../kit.js';

export default visual(
  {
    name: 'Exploded layers',
    one: 'One plate is one layer of the system.',
    still: 1.6,
    data: { layers: ['Screen', 'Rules', 'Memory', 'Data'] },
  },
  (W, H, o) => {
    const U = min(W, H),
      s = U * 0.29,
      names = o.layers,
      K = names.length - 1,
      X = W * 0.36;
    return (c, t, m) => {
      const open = m.on ? 1 : inout(clamp(0.5 + 0.9 * sin(t * 0.8))),
        gap = lerp(0.09, 1.5 / max(1, K), open);
      const hot = m.on ? clamp(round(K - (H * 0.82 - m.y) / (gap * s) + 0.4), 0, K) : floor(t / 1.9) % (K + 1);
      each(K + 1, i => K - i).forEach(i => {
        const q = iso(X, H * 0.7, s),
          z = (K - i) * gap - gap * 0.3,
          on = i === hot && open > 0.5,
          col = on ? ice : '#8f8d86';
        block(c, q, -0.5, -0.5, z, 1, 1, 0.055, col, on ? '#17303a' : roof);
        const g = (a, b) => q(a, b, z + 0.055);
        const kind = i % 4;
        if (kind === 0) {
          path(c, [g(-0.4, -0.4), g(0.4, -0.4), g(0.4, 0.4), g(-0.4, 0.4)], col, 1, null, 1);
          path(c, [g(-0.4, -0.22), g(0.4, -0.22)], col);
          path(c, [g(-0.1, -0.22), g(-0.1, 0.4)], col);
        }
        if (kind === 1)
          each(3, k => {
            path(
              c,
              [g(-0.35, -0.3 + k * 0.3), g(0.1, -0.3 + k * 0.3), g(0.1, -0.15 + k * 0.3), g(0.38, -0.15 + k * 0.3)],
              col,
            );
          });
        if (kind === 2)
          each(25, k => {
            const a = (k % 5) * 0.18 - 0.43,
              b = floor(k / 5) * 0.18 - 0.43;
            path(
              c,
              [g(a, b), g(a + 0.12, b), g(a + 0.12, b + 0.12), g(a, b + 0.12)],
              col,
              1,
              (k * 7) % 5 < 2 ? col : null,
              1,
            );
          });
        if (kind === 3)
          [0.12, 0.24, 0.38].forEach(r =>
            path(
              c,
              each(33, k => g(cos((k / 16) * PI) * r, sin((k / 16) * PI) * r)),
              col,
            ),
          );
        const e = q(0.5, -0.5, z + 0.03),
          lx = W * 0.72;
        c.globalAlpha = span(open, 0.5, 0.9);
        path(c, [e, [lx - 8, e[1]]], col);
        lab(c, names[i], lx, e[1], U, on ? ice : ink);
        c.globalAlpha = 1;
      });
    };
  },
);
