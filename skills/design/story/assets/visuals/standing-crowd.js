// Standing crowd. One figure is one person in ten.
import { visual, sin, min, abs, floor, lerp, each, mix, dot, blue, pale, cap, big } from '../kit.js';

export default visual(
  {
    name: 'Standing crowd',
    one: 'One figure is one person in ten.',
    still: 2.5,
    data: {
      facts: [
        [3, 'read it on a phone'],
        [7, 'share it with a friend'],
        [4, 'come back tomorrow'],
      ],
    },
  },
  (W, H, o) => {
    const U = min(W, H),
      k = each(10, () => 0),
      d = o.facts;
    const man = (c, x, y, s, col) => {
      dot(c, x, y - s * 0.78, s * 0.17, col);
      c.beginPath();
      c.roundRect(x - s * 0.21, y - s * 0.57, s * 0.42, s * 0.57, [s * 0.2, s * 0.2, s * 0.05, s * 0.05]);
      c.fillStyle = col;
      c.fill();
    };
    return (c, t) => {
      const s = floor(t / 3.2) % d.length,
        [n, l] = d[s];
      big(c, `${n} in 10`, W * 0.06, H * 0.2, U * 0.24);
      cap(c, l, W * 0.065, H * 0.36, U);
      each(10, i => 9 - i).forEach(i => {
        const on = i < n;
        k[i] += (on - k[i]) * (0.05 + 0.015 * (i % 4));
      });
      [0, 1].forEach(pass =>
        each(10, i => {
          const front = k[i] > 0.5;
          if (+front !== pass) return;
          const x = W * (0.1 + i * 0.089),
            hop = abs(sin(t * 3 + i * 0.9)) * k[i] * U * 0.014;
          man(c, x, H * 0.86 + k[i] * H * 0.06 - hop, U * lerp(0.24, 0.31, k[i]), mix(pale, blue, k[i]));
        }),
      );
    };
  },
);
