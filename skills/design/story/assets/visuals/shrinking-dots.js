// Shrinking dots. One dot is one person. Fewer dots means fewer people left, and the ones who stay grow.
import { visual, min, floor, ceil, round, sqrt, rand, each, dot, blue, cap, big } from '../kit.js';

export default visual(
  {
    name: 'Shrinking dots',
    one: 'One dot is one person. Fewer dots means fewer people left, and the ones who stay grow.',
    still: o => (o.steps.length - 1) * 2.4 + 1.4,
    data: {
      steps: [
        [100, 'people apply'],
        [41, 'pass the first screen'],
        [17, 'pass the skills test'],
        [6, 'meet the team'],
        [1, 'gets the offer'],
      ],
    },
  },
  (W, H, o) => {
    const U = min(W, H),
      r = rand(7),
      steps = o.steps,
      N = steps[0][0],
      end = steps.length - 1,
      box_ = U * 0.74,
      X = W - box_ - W * 0.06,
      Y = (H - box_) / 2;
    const rank = each(N, i => [r(), i])
      .sort((a, b) => a[0] - b[0])
      .map((p, k) => [p[1], k])
      .sort((a, b) => a[0] - b[0])
      .map(p => p[1]);
    const spot = steps.map(([n]) => {
      const cols = ceil(sqrt(n)),
        cell = box_ / cols,
        rows = ceil(n / cols);
      let k = 0;
      return rank.map(v => {
        if (v >= n) return null;
        const i = k++;
        return [X + ((i % cols) + 0.5) * cell, Y + (floor(i / cols) + 0.5 + (cols - rows) / 2) * cell, cell * 0.36];
      });
    });
    const d = each(N, i => ({ x: spot[0][i][0], y: spot[0][i][1], r: 0, o: 0 }));
    let shown = N;
    return (c, t) => {
      const p = t % (steps.length * 2.4 + 1),
        s = min(end, floor(p / 2.4)),
        q = p - s * 2.4,
        next = min(end, s + 1);
      d.forEach((b, i) => {
        const here = spot[s][i],
          stay = s === end || spot[next][i],
          goal = here || [b.x, b.y, 0],
          fade = q > 1.5 && !stay;
        b.x += (goal[0] - b.x) * 0.11;
        b.y += (goal[1] - b.y) * 0.11;
        b.r += (goal[2] - b.r) * 0.12;
        b.o += ((here ? (fade ? 0.22 : 1) : 0) - b.o) * 0.12;
        if (b.o > 0.02) {
          c.globalAlpha = b.o;
          dot(c, b.x, b.y, b.r, blue);
        }
      });
      c.globalAlpha = 1;
      shown += (steps[s][0] - shown) * 0.12;
      big(c, round(shown), W * 0.06, H * 0.44, min(U * 0.34, (U * 0.84) / String(N).length));
      cap(c, steps[s][1], W * 0.065, H * 0.65, U);
    };
  },
);
