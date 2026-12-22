// Nosy crowd. One creature is one teammate or one user who is online.
import {
  visual,
  sin,
  min,
  abs,
  floor,
  each,
  dot,
  oval,
  path,
  ink,
  orange,
  sun,
  sage,
  tan,
  sky,
  plum,
  lake,
  say,
  eye,
  smile,
} from '../kit.js';

export default visual(
  {
    name: 'Nosy crowd',
    one: 'One creature is one teammate or one user who is online.',
    still: 3,
    data: { line: 'psst… who are you?', count: 7 },
  },
  (W, H, o) => {
    const U = min(W, H),
      n = o.count,
      w = W / n,
      hop = each(n, () => 0),
      hh = each(n, i => [0.42, 0.6, 0.36, 0.7, 0.48, 0.62, 0.4][i % 7]),
      col = each(n, i => [orange, sage, sun, lake, tan, plum, sky][i % 7]);
    return (c, t, m) => {
      say(c, o.line, W * 0.5, H * 0.13, U * 0.085, ink, 'center', -0.03);
      each(n, i => {
        const x = w * (i + 0.5),
          hot = (abs(m.x - x) < w / 2 && m.on) || (!m.on && floor(t / 1.1) % n === i),
          h = H * hh[i];
        hop[i] += ((hot ? 1 : 0) - hop[i]) * 0.13;
        const y = H - h - hop[i] * U * 0.07 + sin(t * 1.6 + i) * 3,
          bw = w * 1.02 * (1 - hop[i] * 0.05);
        c.beginPath();
        c.roundRect(x - bw / 2, y, bw, h + 60, [bw * 0.5, bw * 0.5, 0, 0]);
        c.fillStyle = col[i];
        c.fill();
        if (i % 3 === 0)
          each(3, k =>
            path(
              c,
              [
                [x + (k - 1) * w * 0.12, y + 4],
                [x + (k - 1) * w * 0.22, y - U * 0.06],
              ],
              ink,
              3,
            ),
          );
        if (i % 3 === 1) {
          dot(c, x - bw * 0.3, y + bw * 0.12, bw * 0.13, col[i]);
          dot(c, x + bw * 0.3, y + bw * 0.12, bw * 0.13, col[i]);
        }
        const open = (t * 0.7 + i * 0.37) % 1 > 0.95 ? 0.1 : 1,
          e = w * 0.19;
        if (i === 3) eye(c, x, y + w * 0.45, e * 1.5, m, open);
        else {
          eye(c, x - w * 0.2, y + w * 0.42, e, m, open);
          eye(c, x + w * 0.2, y + w * 0.42, e, m, open);
        }
        if (hop[i] > 0.4) oval(c, x, y + w * 0.8, w * 0.1, w * 0.13 * hop[i], 0, ink);
        else smile(c, x, y + w * 0.7, w * 0.13, 3);
      });
    };
  },
);
