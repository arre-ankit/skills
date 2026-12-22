// Step wheel. One spoke is one step in the process.
import {
  visual,
  sin,
  cos,
  min,
  max,
  floor,
  PI,
  TAU,
  span,
  each,
  text,
  dot,
  path,
  at,
  ink,
  grey,
  bg,
  blue,
  mid,
  white,
  cap,
} from '../kit.js';

export default visual(
  {
    name: 'Step wheel',
    one: 'One spoke is one step in the process.',
    still: 1.6,
    data: {
      steps: [
        ['Listen', 'Read every message.'],
        ['Score', 'Rank what matters.'],
        ['Plan', 'Pick the next move.'],
        ['Send', 'Reach the right person.'],
        ['Learn', 'Feed the result back.'],
      ],
    },
  },
  (W, H, o) => {
    const U = min(W, H),
      names = o.steps,
      n = names.length;
    let rot = 0,
      fade = 0;
    return (c, t, m) => {
      const s = floor(t / 2.4),
        i = s % n;
      rot += ((-s * TAU) / n - rot) * 0.09;
      fade = span(t % 2.4, 0.15, 0.7);
      const X = W * 0.29,
        Y = H / 2,
        R = min(U * 0.34, W * 0.22);
      dot(c, X, Y, R, null, ink, 1.4);
      each(40, k => {
        const a = rot + (k / 40) * TAU;
        dot(c, X + cos(a) * R * 0.72, Y + sin(a) * R * 0.72, 1.1, mid);
      });
      names.forEach((_, k) => {
        const a = rot + (k * TAU) / n,
          on = k === i;
        path(
          c,
          [
            [X, Y],
            [X + cos(a) * R, Y + sin(a) * R],
          ],
          on ? blue : ink,
          on ? 2.4 : 1.2,
        );
        dot(c, X + cos(a) * R, Y + sin(a) * R, on ? 7 : 4.5, on ? blue : bg, on ? blue : ink, 1.4);
        if (!on)
          at(c, X + cos(a) * R * 1.17, Y + sin(a) * R * 1.17, a + (cos(a) < 0 ? PI : 0), 1, () =>
            text(c, `${k + 1}`, 0, 0, max(12, U * 0.042), grey, 'sans', 'center', 600),
          );
      });
      path(
        c,
        each(n, k => {
          const a = rot + (k * TAU) / n;
          return [X + cos(a) * R * 0.3, Y + sin(a) * R * 0.3];
        }),
        null,
        1,
        ink,
        1,
      );
      dot(c, X, Y, R * 0.08, white);
      path(
        c,
        [
          [X + R + 12, Y],
          [W * 0.57, Y],
        ],
        blue,
        2.4,
      );
      text(c, names[i][0], W * 0.6, Y, U * 0.11, ink, 'sans', 'left', 600);
      [1, 2, 3].slice(0, n - 1).forEach(k => {
        c.globalAlpha = [0.42, 0.24, 0.12][k - 1];
        text(c, names[(i + k) % n][0], W * 0.6, Y + U * 0.12 * k, U * 0.085, ink, 'sans', 'left', 600);
      });
      c.globalAlpha = fade;
      cap(c, names[i][1], W * 0.6, Y - U * 0.12, U);
      c.globalAlpha = 1;
    };
  },
);
