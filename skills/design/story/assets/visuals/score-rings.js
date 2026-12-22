// Score rings. One ring is one measure. A full circle is 100.
import {
  visual,
  min,
  max,
  floor,
  hypot,
  PI,
  round,
  TAU,
  clamp,
  text,
  dot,
  ink,
  blue,
  sky,
  orange,
  white,
} from '../kit.js';

export default visual(
  {
    name: 'Score rings',
    one: 'One ring is one measure. A full circle is 100.',
    still: 4,
    data: {
      rings: [
        ['Reach', 82],
        ['Fit', 64],
        ['Timing', 91],
        ['Trust', 48],
      ],
      total: null,
    },
  },
  (W, H, o) => {
    const U = min(W, H),
      d = o.rings.slice(0, 4).map(([n, x], i) => [n, x / 100, [blue, '#5fc7a8', orange, ink][i]]),
      v = d.map(() => 0);
    let hot = -1;
    return (c, t, m) => {
      const X = W * 0.34,
        Y = H / 2,
        R = U * 0.4,
        p = t % 7;
      dot(c, X, Y, R * 1.06, sky);
      hot = -1;
      if (m.on) {
        const q = hypot(m.x - X, m.y - Y) / R;
        if (q > 0.32 && q < 1.05) hot = clamp(floor((1.0 - q) / 0.165), 0, d.length - 1);
      }
      d.forEach(([n, x, col], i) => {
        v[i] += ((p < 6.2 ? x : 0) * +(p > i * 0.25) - v[i]) * 0.055;
        const r = R * (0.95 - i * 0.165),
          w = R * 0.1;
        c.globalAlpha = hot < 0 || hot === i ? 1 : 0.25;
        c.lineWidth = w;
        c.beginPath();
        c.arc(X, Y, r, 0, TAU);
        c.strokeStyle = '#ffffff70';
        c.stroke();
        c.beginPath();
        c.arc(X, Y, r, -PI / 2, -PI / 2 + TAU * max(0.001, v[i]));
        c.strokeStyle = col;
        c.stroke();
        const y = H * 0.28 + i * H * 0.15;
        dot(c, W * 0.68, y, 6, col);
        text(c, n, W * 0.72, y, U * 0.055, ink, 'sans', 'left', 500);
        text(c, round(v[i] * 100), W * 0.94, y, U * 0.06, ink, 'sans', 'right', 600);
      });
      c.globalAlpha = 1;
      dot(c, X, Y, R * 0.3, ink);
      text(
        c,
        round(hot < 0 ? (o.total ?? (v.reduce((a, b) => a + b) / v.length) * 100) : v[hot] * 100),
        X,
        Y + 1,
        R * 0.26,
        white,
        'sans',
        'center',
        600,
      );
    };
  },
);
