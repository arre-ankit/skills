// Framed letters. One frame is one letter. The frame crops it like a camera.
import { visual, min, text, ink, thin } from '../kit.js';

export default visual(
  {
    name: 'Framed letters',
    one: 'One frame is one letter. The frame crops it like a camera.',
    still: 2,
    data: { word: 'ROLES' },
  },
  (W, H, o) => {
    const L = [...o.word],
      n = L.length,
      w = (W * 0.88) / n,
      h = L.map((_, i) => [0.62, 0.46, 0.7, 0.5, 0.58][i % 5]),
      yy = L.map((_, i) => [0.12, 0.4, 0.16, 0.36, 0.2][i % 5]),
      own = L.map(() => [0, 0]);
    return (c, t, m) =>
      L.forEach((s, i) => {
        const x = W * 0.06 + i * w + 3,
          y = H * yy[i],
          k = 1 + (i % 2) * 0.7,
          dx = (m.x / W - 0.5) * k,
          dy = (m.y / H - 0.5) * k;
        own[i][0] += (dx - own[i][0]) * 0.07;
        own[i][1] += (dy - own[i][1]) * 0.07;
        const X = x + own[i][0] * w * 0.16,
          Y = y + own[i][1] * H * 0.12,
          bw = w - 8,
          bh = H * h[i];
        c.save();
        c.beginPath();
        c.rect(X, Y, bw, bh);
        c.clip();
        text(
          c,
          s,
          X + bw / 2 - own[i][0] * w * 0.7,
          Y + bh * 0.5 - own[i][1] * H * 0.4,
          min(H * 0.62, w * 1.55),
          ink,
          'geist',
          'center',
          500,
        );
        c.restore();
        c.strokeStyle = thin;
        c.lineWidth = 1;
        c.strokeRect(X, Y, bw, bh);
      });
  },
);
