// Snail race. One snail is one team. Its place on the track is its real score.
import {
  visual,
  sin,
  cos,
  min,
  max,
  abs,
  floor,
  round,
  clamp,
  each,
  text,
  dot,
  path,
  ink,
  orange,
  sun,
  sage,
  tan,
  paper,
  plum,
  lake,
  say,
  eye,
} from '../kit.js';

export default visual(
  {
    name: 'Snail race',
    one: 'One snail is one team. Its place on the track is its real score.',
    still: 4.8,
    data: {
      names: ['Ana', 'Bo', 'Cy', 'Dee'],
      rounds: [
        [62, 40, 81, 55],
        [70, 88, 64, 45],
        [92, 61, 50, 78],
      ],
    },
  },
  (W, H, o) => {
    const names = o.names,
      S = o.rounds,
      n = names.length,
      x = names.map(() => 0),
      col = each(n, i => [orange, lake, sun, plum, sage, tan][i % 6]),
      h = (H * 0.92) / n,
      U = min(W, H, h * 4.4);
    return (c, t, m, dt) => {
      const s = S[floor(t / 5) % S.length],
        best = s.indexOf(max(...s)),
        X0 = W * 0.17,
        F = W * 0.66;
      each(9, i => {
        c.fillStyle = i % 2 ? '#fffdf6' : ink;
        each(2, k => {
          c.fillStyle = (i + k) % 2 ? paper : ink;
          c.fillRect(W * 0.93 + k * U * 0.025, H * 0.04 + (i * H * 0.92) / 9, U * 0.025, (H * 0.92) / 9);
        });
      });
      each(n, i => {
        const y = H * 0.04 + h * (i + 0.78);
        x[i] += clamp(s[i] - x[i], -26 * dt, 26 * dt);
        const X = X0 + (F * x[i]) / 100,
          z = U * 0.06,
          go = abs(s[i] - x[i]) > 0.5,
          st = go ? 1 + 0.13 * sin(t * 9 + i) : 1;
        path(
          c,
          [
            [X0, y],
            [X, y],
          ],
          '#ffffffb0',
          U * 0.022,
        );
        c.save();
        c.setLineDash([2, 9]);
        path(
          c,
          [
            [W * 0.05, y + U * 0.018],
            [W * 0.91, y + U * 0.018],
          ],
          '#06323a70',
          2,
        );
        c.restore();
        say(c, names[i], W * 0.035, y - z * 0.3, U * 0.06, ink);
        c.beginPath();
        c.roundRect(X - z * 1.5 * st, y - z * 0.38, z * 2.9 * st, z * 0.46, z * 0.25);
        c.fillStyle = tan;
        c.fill();
        const hx = X + z * 1.15 * st;
        path(
          c,
          [
            [hx, y - z * 0.2],
            [hx + z * 0.1, y - z * 0.85],
          ],
          tan,
          z * 0.42,
        );
        [-0.14, 0.24].forEach(q => {
          path(
            c,
            [
              [hx + z * 0.1, y - z * 0.85],
              [hx + z * (0.1 + q * 1.3), y - z * 1.45],
            ],
            tan,
            z * 0.1,
          );
          eye(c, hx + z * (0.1 + q * 1.3), y - z * 1.5, z * 0.17, m);
        });
        dot(c, X - z * 0.2, y - z * 0.95, z * 0.85, col[i]);
        c.beginPath();
        each(40, k => {
          const a = k * 0.33 + 1,
            r = z * 0.72 * (1 - k / 42);
          c.lineTo(X - z * 0.2 + cos(a) * r, y - z * 0.95 + sin(a) * r);
        });
        c.strokeStyle = '#ffffff85';
        c.lineWidth = z * 0.12;
        c.stroke();
        if (x[i] > 12) text(c, round(x[i]), X - z * 1.75, y - z * 0.75, U * 0.052, ink, 'onest', 'right', 700);
        if (i === best && !go)
          path(
            c,
            [
              [X - z * 0.7, y - z * 1.75],
              [X - z * 0.8, y - z * 2.35],
              [X - z * 0.45, y - z * 2.05],
              [X - z * 0.2, y - z * 2.5],
              [X + z * 0.05, y - z * 2.05],
              [X + z * 0.4, y - z * 2.35],
              [X + z * 0.3, y - z * 1.75],
            ],
            ink,
            2,
            sun,
            1,
          );
      });
    };
  },
);
