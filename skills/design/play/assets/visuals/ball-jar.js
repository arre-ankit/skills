// Ball jar. One ball is one order today.
import { visual, min, max, floor, sqrt, rand, text, dot, box, at, bump, ink, tan, paper, six } from '../kit.js';

export default visual(
  {
    name: 'Ball jar',
    one: 'One ball is one order today.',
    still: 11,
    data: { count: 74, label: 'orders today' },
  },
  (W, H, o) => {
    const U = min(W, H),
      w = min(W * 0.56, U * 0.82),
      X = W / 2,
      r = rand(14),
      R = min(U * 0.046, sqrt((w * H * 0.6) / (o.count * 3.9))),
      list = [];
    let clock = 0,
      hits = 0;
    const N = o.count,
      gap = min(0.09, 6 / N);
    return (c, t, m, dt) => {
      clock += dt;
      if (list.length < N && clock > gap) {
        clock = 0;
        list.push({
          x: X + (r() - 0.5) * w * 0.3,
          y: -R,
          vx: (r() - 0.5) * 60,
          vy: 100,
          r: R * (0.82 + r() * 0.3),
          c: six[floor(r() * 6)],
          a: 0,
        });
      }
      if (m.clicks !== hits) {
        hits = m.clicks;
        list.forEach(b => {
          b.vy -= 300 + r() * 300;
          b.vx += (r() - 0.5) * 500;
        });
      }
      bump(list, W, H * 0.93, m, dt, { left: X - w / 2 + 6, right: X + w / 2 - 6, push: m.on ? U * 0.13 : 0 });
      box(c, X - w / 2, H * 0.17, w, H * 0.77, [U * 0.07, U * 0.07, U * 0.1, U * 0.1], '#ffffff90');
      list.forEach(b => {
        dot(c, b.x, b.y, b.r, b.c);
        dot(c, b.x - b.r * 0.32, b.y - b.r * 0.35, b.r * 0.2, '#ffffffb0');
      });
      box(c, X - w / 2, H * 0.17, w, H * 0.77, [U * 0.07, U * 0.07, U * 0.1, U * 0.1], null, ink, U * 0.016);
      box(c, X - w * 0.46, H * 0.1, w * 0.92, H * 0.075, 8, tan, ink, U * 0.013);
      at(c, X, H * 0.62, -0.05, 1, () => {
        box(c, -w * 0.25, -U * 0.11, w * 0.5, U * 0.22, 4, paper);
        text(c, list.length, 0, -U * 0.02, U * 0.12, ink, 'wide', 'center', 600);
        text(c, o.label, 0, U * 0.065, max(13, U * 0.045), ink, 'hand', 'center');
      });
    };
  },
);
