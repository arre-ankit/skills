// Pill words. One pill is one word you can picture.
import {
  visual,
  sin,
  min,
  max,
  abs,
  floor,
  PI,
  span,
  over,
  setFont,
  dot,
  box,
  path,
  at,
  ink,
  orange,
  sun,
  plum,
  lake,
  white,
  loud,
  smile,
  star,
} from '../kit.js';

export default visual(
  {
    name: 'Pill words',
    one: 'One pill is one word you can picture.',
    still: 1,
    data: {
      rows: [
        ['find your', { color: orange, icons: ['case', 'star', 'face'] }],
        [{ color: lake, icons: ['house', 'pin', 'star'] }, 'home,'],
        ['meet your', { color: sun, icons: ['face', 'chat', 'pin'] }],
        ['neighbours', { color: plum, icons: ['chat', 'face', 'case'] }],
      ],
    },
  },
  (W, H, o) => {
    const U = min(W, H),
      z = min(
        (U * 0.46) / o.rows.length,
        (W * 0.85) / max(...o.rows.map(r => r.reduce((a, e) => a + (typeof e === 'string' ? e.length * 0.8 : 2.6), 0))),
      ),
      I = {
        case: (c, s) => {
          box(c, -s, -s * 0.6, s * 2, s * 1.4, s * 0.25, white);
          box(c, -s * 0.4, -s, s * 0.8, s * 0.5, s * 0.15, null, white, s * 0.2);
        },
        house: (c, s) => {
          path(
            c,
            [
              [-s, 0],
              [0, -s],
              [s, 0],
            ],
            null,
            1,
            white,
            1,
          );
          box(c, -s * 0.7, -s * 0.1, s * 1.4, s, 2, white);
        },
        star: (c, s) => star(c, 0, 0, s * 1.1, 5, 0.5, white, -PI / 2),
        pin: (c, s) => {
          dot(c, 0, -s * 0.2, s * 0.8, white);
          path(
            c,
            [
              [-s * 0.55, s * 0.2],
              [0, s * 1.1],
              [s * 0.55, s * 0.2],
            ],
            null,
            1,
            white,
            1,
          );
          dot(c, 0, -s * 0.2, s * 0.32, ink);
        },
        chat: (c, s) => {
          box(c, -s, -s * 0.8, s * 2, s * 1.4, s * 0.4, white);
          path(
            c,
            [
              [-s * 0.5, s * 0.4],
              [-s * 0.7, s * 1.1],
              [s * 0.1, s * 0.5],
            ],
            null,
            1,
            white,
            1,
          );
        },
        face: (c, s) => {
          dot(c, 0, 0, s, white);
          dot(c, -s * 0.35, -s * 0.2, s * 0.13, ink);
          dot(c, s * 0.35, -s * 0.2, s * 0.13, ink);
          smile(c, 0, s * 0.1, s * 0.45, s * 0.15);
        },
      };
    const rows = o.rows;
    return (c, t, m) =>
      rows.forEach((r, j) => {
        setFont(c, 'wide', z, 600);
        const pw = z * 1.9,
          g = z * 0.35,
          w = r.map(e => (typeof e !== 'string' ? pw : c.measureText(e).width)),
          all = w[0] + w[1] + g;
        let x = (W - all) / 2;
        const y = ((H * (j + 0.5)) / rows.length) * 0.84 + H * 0.08;
        r.forEach((e, i) => {
          if (!(typeof e !== 'string')) loud(c, e, x, y, z, ink, 'left');
          else {
            const { color: col, icons: set } = e,
              u = t / 2.2 + j * 0.3,
              n = floor(u),
              k = over(span(u % 1, 0.72, 1)),
              hot = m.on && abs(m.x - x - pw / 2) < pw / 2 && abs(m.y - y) < z * 0.6;
            at(c, x + pw / 2, y, hot ? sin(t * 14) * 0.1 : sin(t * 1.5 + j) * 0.03, hot ? 1.14 : 1, () => {
              box(c, -pw / 2, -z * 0.56, pw, z * 1.12, z, col);
              c.save();
              c.beginPath();
              c.roundRect(-pw / 2, -z * 0.56, pw, z * 1.12, z);
              c.clip();
              at(c, 0, -k * z * 1.2, 0, 1, () => I[set[n % set.length]](c, z * 0.32));
              at(c, 0, z * 1.2 - k * z * 1.2, 0, 1, () => I[set[(n + 1) % set.length]](c, z * 0.32));
              c.restore();
            });
          }
          x += w[i] + g;
        });
      });
  },
);
