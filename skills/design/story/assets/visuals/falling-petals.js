// Falling petals. One petal is one invoice. When it is paid, it lets go.
import { visual, sin, cos, min, max, lerp, span, over, rand, each, dot, oval, path, at, cap, big } from '../kit.js';

export default visual(
  {
    name: 'Falling petals',
    one: 'One petal is one invoice. When it is paid, it lets go.',
    still: 1.5,
    data: { count: 26, label: 'invoices left to pay' },
  },
  (W, H, o) => {
    const U = min(W, H),
      n = o.count,
      r = rand(8),
      X = W * 0.7,
      Y = H * 0.34,
      P = each(n, i => {
        const ring = i < n * 0.46 ? 0 : i < n * 0.8 ? 1 : 2,
          a = i * 2.39996 + ring;
        return {
          a,
          d: U * [0.15, 0.095, 0.04][ring],
          s: U * [0.115, 0.095, 0.075][ring],
          g: Y + H * (0.5 + r() * 0.1),
          dx: -(r() * W * 0.62) + W * 0.1,
          ph: r() * 6,
          col: ['#c22a1c', '#e2452d', '#ff7a5c'][ring],
          sp: r(),
        };
      });
    const petal = (c, x, y, a, s, col) =>
      at(c, x, y, a, 1, () => {
        c.beginPath();
        c.moveTo(-s * 0.6, 0);
        c.bezierCurveTo(-s * 0.4, -s * 0.55, s * 0.5, -s * 0.7, s * 0.62, -s * 0.16);
        c.lineTo(s * 0.5, 0);
        c.lineTo(s * 0.62, s * 0.16);
        c.bezierCurveTo(s * 0.5, s * 0.7, -s * 0.4, s * 0.55, -s * 0.6, 0);
        c.fillStyle = col;
        c.fill();
        path(
          c,
          [
            [-s * 0.4, 0],
            [s * 0.3, 0],
          ],
          '#ffffff40',
          1,
        );
      });
    return (c, t) => {
      const p = t % (n * 0.42 + 6);
      c.strokeStyle = '#2f6b4a';
      c.lineWidth = U * 0.02;
      c.beginPath();
      c.moveTo(X, Y);
      c.quadraticCurveTo(X + U * 0.05, H * 0.7, X - U * 0.02, H);
      c.stroke();
      oval(c, X + U * 0.09, H * 0.76, U * 0.1, U * 0.03, -0.6, '#2f6b4a');
      oval(c, X - U * 0.06, H * 0.84, U * 0.09, U * 0.026, 0.6, '#3d8059');
      let left = 0;
      P.forEach((q, i) => {
        const go = p - 1.6 - i * 0.42,
          grow = over(span(p, i * 0.025, i * 0.025 + 0.7)),
          sway = sin(t * 0.8) * 0.03;
        if (go < 0) {
          left++;
          petal(c, X + cos(q.a + sway) * q.d, Y + sin(q.a + sway) * q.d, q.a + sway, q.s * max(0, grow), q.col);
        } else {
          const k = min(1, go / 2.6),
            e = k * k * 0.4 + k * 0.6;
          c.globalAlpha = 1 - span(p, n * 0.42 + 4.7, n * 0.42 + 5.9);
          petal(
            c,
            X + cos(q.a) * q.d + q.dx * k + sin(go * 2.4 + q.ph) * U * 0.05 * (1 - k * 0.8),
            lerp(Y + sin(q.a) * q.d, q.g, e),
            q.a + (k < 1 ? go * 1.8 : 4.7) * (q.sp > 0.5 ? 1 : -1),
            q.s * 0.8,
            q.col,
          );
          c.globalAlpha = 1;
        }
      });
      dot(c, X, Y, U * 0.028, '#ffd08a');
      big(c, left, W * 0.06, H * 0.3, U * 0.32);
      cap(c, o.label, W * 0.065, H * 0.51, U);
    };
  },
);
