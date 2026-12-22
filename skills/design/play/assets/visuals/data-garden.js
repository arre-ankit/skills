// Data garden. One flower is one habit. A taller stem means a longer streak.
import {
  visual,
  sin,
  cos,
  min,
  max,
  exp,
  TAU,
  clamp,
  span,
  out,
  inout,
  over,
  each,
  text,
  dot,
  oval,
  at,
  ink,
  orange,
  sun,
  sky,
  cream,
  plum,
  white,
  say,
} from '../kit.js';

export default visual(
  {
    name: 'Data garden',
    one: 'One flower is one habit. A taller stem means a longer streak.',
    still: 6,
    data: {
      flowers: [
        ['walk', 18],
        ['read', 31],
        ['sleep', 24],
        ['cook', 12],
        ['write', 27],
        ['stretch', 21],
      ],
    },
  },
  (W, H, o) => {
    const U = min(W, H),
      d = o.flowers.map(([l, v], i) => [l, v, [orange, sun, plum, sky, '#f58ea6', white][i % 6]]),
      n = d.length,
      top = max(1, ...d.map(e => e[1])) * 1.1,
      w = (W * 0.92) / n,
      B = { x: W / 2, y: H / 3 };
    return (c, t, m) => {
      const p = t % 13,
        back = 1 - inout(span(p, 12, 12.9));
      B.x += (m.x + sin(t * 5) * U * 0.05 - B.x) * 0.05;
      B.y += (m.y + cos(t * 7) * U * 0.04 - B.y) * 0.05;
      d.forEach(([l, v, col], i) => {
        const k = out(span(p, i * 0.25, i * 0.25 + 2.2)) * back,
          own = over(span(p, i * 0.25 + 1.7, i * 0.25 + 2.5)) * back,
          x = W * 0.04 + w * (i + 0.5),
          h = ((H * 0.66 * v) / top) * k,
          lean =
            sin(t * 1.1 + i * 0.7) * U * 0.025 * k +
            clamp((x - B.x) / (U * 0.3), -1, 1) * exp(-(((x - B.x) / (U * 0.2)) ** 2)) * U * 0.03,
          X = x + lean,
          Y = H * 0.82 - h;
        c.beginPath();
        c.moveTo(x, H * 0.84);
        c.quadraticCurveTo(x, H * 0.82 - h * 0.5, X, Y);
        c.strokeStyle = '#2f7a55';
        c.lineWidth = U * 0.017;
        c.stroke();
        [0.35, 0.6].forEach((q, j) => {
          const s = span(k, q, q + 0.3) * U * 0.055,
            D = j ? 1 : -1;
          oval(c, x + lean * q * q + D * s * 0.8, H * 0.82 - h * q, s, s * 0.42, D * -0.5, '#3f9468');
        });
        const r = min(w * 0.27, U * 0.068) * own;
        if (own > 0) {
          const N = [8, 5, 10, 6, 7, 12][i % 6];
          each(N, j => {
            const a = (j / N) * TAU + sin(t * 0.5 + i) * 0.15;
            oval(c, X + cos(a) * r, Y + sin(a) * r, r * 0.72, r * (N > 8 ? 0.28 : 0.44), a, col);
          });
          dot(c, X, Y, r * 0.52, col === sun ? '#7a4a1e' : sun);
          text(c, v, X, Y + 1, r * 0.6, col === sun ? white : ink, 'onest', 'center', 700);
        }
      });
      c.beginPath();
      c.moveTo(0, H);
      each(41, i => c.lineTo((i / 40) * W, H * 0.83 + sin(i * 1.1) * 3));
      c.lineTo(W, H);
      c.fillStyle = '#7a4a2e';
      c.fill();
      d.forEach(([l], i) => say(c, l, W * 0.04 + w * (i + 0.5), H * 0.92, U * 0.052, cream, 'center'));
      at(c, B.x, B.y, sin(t * 3) * 0.2, U * 0.0035, () => {
        oval(c, -2, -9 - sin(t * 50) * 2, 5, 8, -0.4, '#ffffffc0');
        oval(c, 5, -9 + sin(t * 50) * 2, 5, 8, 0.4, '#ffffffc0');
        oval(c, 0, 0, 11, 7.5, 0, sun);
        c.fillStyle = ink;
        c.fillRect(-4, -7, 3, 14);
        c.fillRect(2, -7, 3, 14);
        dot(c, 9, -1, 1.6, ink);
      });
    };
  },
);
