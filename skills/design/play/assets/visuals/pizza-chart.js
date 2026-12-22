// Pizza chart. One slice is one kind of spending. A wide slice costs more.
import {
  visual,
  sin,
  cos,
  min,
  max,
  floor,
  hypot,
  PI,
  round,
  atan2,
  TAU,
  lerp,
  rand,
  each,
  text,
  dot,
  oval,
  box,
  path,
  at,
  ink,
  deep,
  tan,
  grey,
  say,
} from '../kit.js';

export default visual(
  {
    name: 'Pizza chart',
    one: 'One slice is one kind of spending. A wide slice costs more.',
    still: 1.5,
    data: {
      slices: [
        ['Rent', 42],
        ['Food', 25],
        ['Fun', 19],
        ['Saved', 14],
      ],
    },
  },
  (W, H, o) => {
    const U = min(W, H),
      sum = o.slices.reduce((a, s) => a + s[1], 0),
      d = o.slices.slice(0, 5).map(([l, v], i) => [l, v / sum, i % 4]),
      own = d.map(() => 0),
      R = U * 0.38,
      X = W * 0.37,
      Y = H * 0.52,
      r = rand(19),
      top = d.map(([, v]) => each(round(v * 28), () => [r(), 0.3 + r() * 0.5, r() * 6]));
    return (c, t, m) => {
      let hot = floor(t / 1.8) % d.length;
      if (m.on) {
        const a = ((atan2(m.y - Y, m.x - X) + PI / 2 + TAU) % TAU) / TAU;
        let s = 0;
        hot = -1;
        d.forEach(([, v], i) => {
          if (a >= s && a < s + v && hypot(m.x - X, m.y - Y) < R * 1.35) hot = i;
          s += v;
        });
      }
      oval(c, X, Y + U * 0.02, R * 1.17, R * 1.17, 0, '#d9cdb0');
      dot(c, X, Y, R * 1.15, tan);
      dot(c, X, Y, R * 1.07, '#dcb086');
      let s = 0;
      d.forEach(([n, v, k], i) => {
        own[i] += ((i === hot ? 1 : 0) - own[i]) * 0.1;
        const a = s * TAU - PI / 2 + 0.015,
          b = (s + v) * TAU - PI / 2 - 0.015,
          q = (a + b) / 2,
          z = own[i] * U * 0.085;
        s += v;
        if (own[i] > 0.1)
          each(4, j => {
            [a, b].forEach((e, side) => {
              const u = R * (0.3 + j * 0.17),
                p0 = [X + cos(e) * u, Y + sin(e) * u],
                p1 = [p0[0] + cos(q) * z, p0[1] + sin(q) * z];
              c.beginPath();
              c.moveTo(...p0);
              c.quadraticCurveTo((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2 + z * 0.22, ...p1);
              c.strokeStyle = '#f7cf6b';
              c.lineWidth = 3.5 - own[i] * 1.6;
              c.stroke();
            });
          });
        c.save();
        c.translate(X + cos(q) * z, Y + sin(q) * z);
        const pie = (R, col) => {
          c.beginPath();
          c.moveTo(0, 0);
          c.arc(0, 0, R, a, b);
          c.closePath();
          c.fillStyle = col;
          c.fill();
        };
        pie(R, '#c9813f');
        pie(R * 0.9, '#d6452a');
        pie(R * 0.86, '#f7cf6b');
        top[i].forEach(([u, w, g]) => {
          const e = lerp(a + 0.13, b - 0.13, u),
            x = cos(e) * R * w,
            y = sin(e) * R * w;
          if (k === 0) {
            dot(c, x, y, R * 0.085, '#b9301b');
            dot(c, x - 2, y - 2, R * 0.02, '#e88a72');
          }
          if (k === 1)
            at(c, x, y, g, 1, () => {
              oval(c, 0, 0, R * 0.1, R * 0.045, 0, '#2f7a4d');
              path(
                c,
                [
                  [-R * 0.08, 0],
                  [R * 0.08, 0],
                ],
                '#79b88e',
                1.4,
              );
            });
          if (k === 2) {
            dot(c, x, y, R * 0.06, null, '#33283d', R * 0.045);
          }
          if (k === 3)
            at(c, x, y, g, 1, () => {
              oval(c, 0, -R * 0.03, R * 0.08, R * 0.055, 0, '#fff4e0');
              box(c, -R * 0.025, -R * 0.02, R * 0.05, R * 0.08, 3, '#e8d5b5');
            });
        });
        c.restore();
      });
      d.forEach(([n, v], i) => {
        const y = H * (0.5 + ((i - (d.length - 1) / 2) * 0.8) / max(4, d.length)),
          k = own[i];
        at(c, W * 0.72 + k * 6, y, 0, 1, () => {
          text(c, `${round(v * 100)}%`, 0, 0, U * (0.085 + k * 0.025), i === hot ? deep : ink, 'wide', 'left', 600);
          say(c, n, 2, U * 0.08, U * 0.06, grey);
        });
      });
    };
  },
);
