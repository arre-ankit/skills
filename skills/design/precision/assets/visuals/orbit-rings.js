// Orbit rings. One ring is one agent. Its small marker shows where it is in its loop.
import { visual, sin, cos, min, PI, TAU, each, box, path, bg, ink, thin, ice, amber, spin } from '../kit.js';

export default visual(
  {
    name: 'Orbit rings',
    one: 'One ring is one agent. Its small marker shows where it is in its loop.',
    still: 3,
    data: { rings: 3 },
  },
  (W, H, o) => {
    const U = min(W, H),
      R = U * 0.4,
      cols = [ice, ink, amber];
    return (c, t, m) => {
      const X = W / 2,
        Y = H / 2,
        tx = (m.x / W - 0.5) * 1.4,
        ty = (m.y / H - 0.5) * 1.2,
        V = [
          [0, -1, 0],
          [0, 1, 0],
          [1, 0, 0],
          [-1, 0, 0],
          [0, 0, 1],
          [0, 0, -1],
        ].map(p => {
          const q = spin(p, t * 0.5 + tx, 0.4 + ty);
          return [X + q[0] * R * 0.32, Y + q[1] * R * 0.42];
        });
      [
        [0, 2],
        [0, 3],
        [0, 4],
        [0, 5],
        [1, 2],
        [1, 3],
        [1, 4],
        [1, 5],
        [2, 4],
        [4, 3],
        [3, 5],
        [5, 2],
      ].forEach(([a, b]) => path(c, [V[a], V[b]], thin));
      each(o.rings, i => {
        const at_ = a => {
          const q = spin(
            [cos(a), sin(a) * (1 - i * 0.08), 0],
            t * (0.35 + i * 0.13) + i * 1.1 + tx,
            0.5 + i * 1.05 + ty + t * 0.1,
            i * 1.05,
          );
          return [X + q[0] * R, Y + q[1] * R, q[2]];
        };
        const pts = each(81, k => at_((k / 80) * TAU));
        for (let k = 0; k < 80; k++)
          path(c, [pts[k], pts[k + 1]], `rgba(241,239,232,${0.3 + (pts[k][2] + 1) * 0.3})`, 1.1);
        each(2, j => {
          const p = at_(t * (0.9 + i * 0.2) + j * PI);
          box(c, p[0] - 5, p[1] - 5, 10, 10, 0, j ? bg : cols[i % 3], cols[i % 3], 1.4);
        });
      });
    };
  },
);
