// Filling number. The level inside the number is the number itself.
import { visual, sin, min, round, exp, over, each, text, path, grey, blue, sky, pale, cap } from '../kit.js';

export default visual(
  {
    name: 'Filling number',
    one: 'The level inside the number is the number itself.',
    still: 4,
    data: { value: 73, unit: '%', label: 'of new users come back the next day' },
  },
  (W, H, o) => {
    const U = min(W, H),
      own = document.createElement('canvas'),
      d = min(2, devicePixelRatio || 1);
    own.width = W * d;
    own.height = H * d;
    const k = own.getContext('2d');
    k.scale(d, d);
    let v = 0;
    return (c, t, m) => {
      const goal = t % 7 < 5.6 ? o.value : 8;
      v += (goal - v) * 0.035;
      const s = U * 0.78,
        Y = H * 0.47,
        base = Y + s * 0.33,
        h = s * 0.68,
        lvl = base - (h * v) / 100,
        str = `${round(v)}${o.unit}`;
      k.clearRect(0, 0, W, H);
      k.globalCompositeOperation = 'source-over';
      text(k, str, W / 2, Y, s, pale, 'serif', 'center', 400);
      k.globalCompositeOperation = 'source-atop';
      [
        [sky, 0.9, 6],
        [blue, 0, 0],
      ].forEach(([col, ph, dy]) => {
        path(
          k,
          [
            [0, H],
            ...each(41, i => [
              (i / 40) * W,
              lvl -
                dy +
                sin(i * 0.32 + t * 2.2 + ph) * U * 0.016 +
                (m.on ? exp(-((((i / 40) * W - m.x) / (U * 0.12)) ** 2)) * U * -0.05 : 0),
            ]),
            [W, H],
          ],
          null,
          1,
          col,
          1,
        );
      });
      c.drawImage(own, 0, 0, W, H);
      cap(c, o.label, W / 2, H * 0.9, U, grey, 'center');
    };
  },
);
