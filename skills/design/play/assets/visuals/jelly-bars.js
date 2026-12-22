// Jelly bars. One bar is one day. Its height is the number on its belly.
import {
  visual,
  sin,
  min,
  max,
  abs,
  floor,
  clamp,
  each,
  text,
  path,
  ink,
  orange,
  sun,
  sage,
  tan,
  sky,
  plum,
  white,
  say,
  eye,
  smile,
} from '../kit.js';

export default visual(
  {
    name: 'Jelly bars',
    one: 'One bar is one day. Its height is the number on its belly.',
    still: 4,
    data: {
      bars: [
        ['Mon', 24],
        ['Tue', 41],
        ['Wed', 33],
        ['Thu', 58],
        ['Fri', 72],
        ['Sat', 49],
      ],
    },
  },
  (W, H, o) => {
    const U = min(W, H),
      d = o.bars,
      n = d.length,
      top = max(1, ...d.map(e => e[1])),
      w = (W * 0.88) / n,
      b = d.map(() => ({ h: 0, v: 0, s: 0, sv: 0 })),
      col = each(n, i => [sage, sun, sky, tan, orange, plum][i % 6]);
    let hits = 0,
      round_ = -1;
    return (c, t, m, dt) => {
      const q = floor(t / 6);
      if (q !== round_) {
        round_ = q;
        b.forEach(e => {
          e.h *= 0.25;
        });
      }
      d.forEach(([l, v], i) => {
        const e = b[i],
          x = W * 0.06 + w * (i + 0.5),
          hot = abs(m.x - x) < w / 2 && m.on;
        if (m.clicks !== hits && hot) {
          e.v -= 5;
          e.sv += 3;
          b.forEach((own, j) => {
            if (abs(j - i) === 1) own.sv += (j - i) * 2;
          });
        }
        const go = t % 6 > i * 0.1 ? (v / top) * 0.9 : 0;
        e.v += ((go + (hot ? -0.03 : 0) - e.h) * 170 - e.v * 8) * dt;
        e.h += e.v * dt;
        e.sv += (-e.s * 140 - e.sv * 5) * dt;
        e.s += e.sv * dt;
        const H1 = H * 0.7,
          h = max(U * 0.06, e.h * H1),
          y0 = H * 0.86,
          bw = w * 0.8 * (1 + clamp((go - e.h) * 0.7, -0.15, 0.3)),
          k = e.s * w * 0.6 + sin(t * 2 + i) * 1.5,
          cap = min(bw * 0.42, h * 0.6);
        c.beginPath();
        c.moveTo(x - bw / 2, y0);
        c.bezierCurveTo(x - bw / 2 - 3, y0 - h * 0.5, x - bw / 2 + k, y0 - h * 0.7, x - bw / 2 + k, y0 - h + cap);
        c.bezierCurveTo(
          x - bw / 2 + k,
          y0 - h - bw * 0.1,
          x + bw / 2 + k,
          y0 - h - bw * 0.1,
          x + bw / 2 + k,
          y0 - h + cap,
        );
        c.bezierCurveTo(x + bw / 2 + k, y0 - h * 0.7, x + bw / 2 + 3, y0 - h * 0.5, x + bw / 2, y0);
        c.closePath();
        c.fillStyle = col[i];
        c.fill();
        const fy = y0 - h + bw * 0.42;
        if (h > bw * 0.7) {
          eye(c, x + k - bw * 0.17, fy, bw * 0.1, m, (t * 0.6 + i * 0.31) % 1 > 0.95 ? 0.1 : 1);
          eye(c, x + k + bw * 0.17, fy, bw * 0.1, m, (t * 0.6 + i * 0.31) % 1 > 0.95 ? 0.1 : 1);
          smile(c, x + k, fy + bw * 0.13, bw * 0.05 + (bw * 0.12 * v) / top, 2.4);
          text(c, v, x + k * 0.5, y0 - U * 0.06, U * 0.06, col[i] === plum ? white : ink, 'onest', 'center', 700);
        } else text(c, v, x, y0 - h - U * 0.045, U * 0.06, ink, 'onest', 'center', 700);
        say(c, l, x, H * 0.93, U * 0.055, ink, 'center');
      });
      hits = m.clicks;
      path(
        c,
        [
          [W * 0.05, H * 0.862],
          [W * 0.95, H * 0.862],
        ],
        ink,
        3,
      );
    };
  },
);
