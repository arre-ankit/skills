// Company ring. One disc is one company, client or partner.
import { visual, sin, cos, min, max, hypot, TAU, lerp, each, text, dot, path, ink, blue, white } from '../kit.js';

export default visual(
  {
    name: 'Company ring',
    one: 'One disc is one company, client or partner.',
    still: 2,
    data: { lines: ['We back {n} small', 'companies.'], names: Array(18).fill('') },
  },
  (W, H, o) => {
    const U = min(W, H),
      n = o.names.length,
      cols = [ink, '#1e2170', '#e9506e', '#0f5a4c', '#c79a5b', '#5a2a7a', ink, '#34385c', '#ff7a45'],
      grow = each(n, () => 0);
    let turn = 0;
    return (c, t, m, dt) => {
      c.fillStyle = blue;
      c.fillRect(0, 0, W, H);
      turn += dt * (m.on ? 0.1 : 0.24);
      o.lines.forEach((l, i) =>
        text(
          c,
          l.replace('{n}', n),
          W / 2,
          H * (0.485 + (i - (o.lines.length - 1) / 2) * 0.11),
          U * 0.085,
          white,
          'sans',
          'center',
          700,
        ),
      );
      each(n, i => {
        const a = turn + (i / n) * TAU,
          z = sin(a);
        return [W / 2 + cos(a) * W * 0.41, H * 0.48 + z * H * 0.33, U * lerp(0.04, 0.098, (z + 1) / 2), i, z];
      })
        .sort((a, b) => a[4] - b[4])
        .forEach(([x, y, r, i]) => {
          const hit = m.on && hypot(m.x - x, m.y - y) < r * 1.3;
          grow[i] += (hit - grow[i]) * 0.15;
          const R = r * (1 + grow[i] * 0.45);
          dot(c, x, y, R, cols[i % 9], blue, 3);
          const k = R * 0.42,
            w = max(1.5, R * 0.13);
          if (o.names[i]) {
            text(c, o.names[i].slice(0, 2), x, y + 1, R * 0.8, white, 'sans', 'center', 700);
            return;
          }
          c.strokeStyle = c.fillStyle = white;
          c.lineWidth = w;
          if (i % 5 === 0) dot(c, x, y, k * 0.8, null, white, w);
          if (i % 5 === 1)
            path(
              c,
              [
                [x - k, y + k * 0.6],
                [x, y - k * 0.8],
                [x + k, y + k * 0.6],
              ],
              white,
              w,
            );
          if (i % 5 === 2) {
            dot(c, x - k * 0.5, y, k * 0.5, white);
            dot(c, x + k * 0.5, y, k * 0.5, null, white, w);
          }
          if (i % 5 === 3) {
            path(
              c,
              [
                [x - k, y - k * 0.5],
                [x + k, y - k * 0.5],
              ],
              white,
              w,
            );
            path(
              c,
              [
                [x - k, y + k * 0.5],
                [x + k * 0.3, y + k * 0.5],
              ],
              white,
              w,
            );
          }
          if (i % 5 === 4) {
            path(
              c,
              [
                [x, y - k],
                [x, y + k],
              ],
              white,
              w,
            );
            path(
              c,
              [
                [x - k, y],
                [x + k, y],
              ],
              white,
              w,
            );
          }
        });
    };
  },
);
