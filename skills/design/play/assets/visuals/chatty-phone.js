// Chatty phone. One bubble is one real message.
import {
  visual,
  sin,
  min,
  max,
  span,
  over,
  each,
  setFont,
  text,
  dot,
  box,
  at,
  loopLine,
  ink,
  teal,
  orange,
  sage,
  eye,
  star,
} from '../kit.js';

export default visual(
  {
    name: 'Chatty phone',
    one: 'One bubble is one real message.',
    still: o => min(5, o.chat.length) * 1.6 + 1.8,
    data: {
      name: 'Pip',
      chat: [
        ['me', 'Cake for Friday?'],
        ['them', 'On it. Chocolate?'],
        ['me', 'Yes please!'],
        ['them', 'Ordered. 6 pm.'],
        ['me', 'You are a star'],
      ],
    },
  },
  (W, H, o) => {
    const U = min(W, H),
      h = H * 0.92,
      w = min(h * 0.56, W * 0.56),
      X = W / 2 - w / 2,
      Y = H * 0.06,
      M = o.chat.slice(0, 5).map(([w, s]) => [w === 'me', s]),
      end = M.length * 1.6 + 2,
      f = w * 0.072;
    return (c, t) => {
      const p = t % (end + 0.5);
      c.beginPath();
      each(161, i => {
        const u = i / 160,
          [x, y] = loopLine(u, [-W * 0.05, H * 0.9], [W * 0.82, H * 0.58], [W * 1.06, H * 0.3], U * 0.11, W * 0.02).map(
            (v, j) => v + (j ? sin(u * 6 + t) * H * 0.012 : 0),
          );
        i ? c.lineTo(x, y) : c.moveTo(x, y);
      });
      c.strokeStyle = teal;
      c.lineWidth = U * 0.032;
      c.stroke();
      box(c, X, Y, w, h, w * 0.14, ink);
      box(c, X + w * 0.035, Y + w * 0.035, w * 0.93, h - w * 0.07, w * 0.11, '#fbf3e6');
      box(c, X + w * 0.34, Y + w * 0.07, w * 0.32, w * 0.07, w, ink);
      dot(c, X + w * 0.16, Y + w * 0.27, w * 0.065, orange);
      eye(c, X + w * 0.14, Y + w * 0.265, w * 0.02, { x: W, y: H });
      eye(c, X + w * 0.185, Y + w * 0.265, w * 0.02, { x: W, y: H });
      text(c, o.name, X + w * 0.26, Y + w * 0.27, f * 1.1, ink, 'onest', 'left', 700);
      M.forEach(([me, s], i) => {
        const k = p - 0.5 - i * 1.6,
          y = Y + w * 0.48 + i * f * 2.75;
        if (!me && k > -1 && k < 0) {
          box(c, X + w * 0.08, y - f, f * 3.6, f * 2, f, sage);
          each(3, j =>
            dot(c, X + w * 0.08 + f * (1 + j * 0.8), y - max(0, sin(t * 9 - j * 0.8)) * f * 0.4, f * 0.22, ink),
          );
        }
        if (k < 0) return;
        const z = over(span(k, 0, 0.35)) * (1 - span(p, end, end + 0.4));
        setFont(c, 'onest', f, 600);
        const bw = c.measureText(s).width + f * 1.5,
          bx = me ? X + w * 0.92 : X + w * 0.08;
        at(c, bx, y + f, 0, max(0, z), () => {
          box(c, me ? -bw : 0, -f * 2.05, bw, f * 2.1, me ? [f, f, 3, f] : [f, f, f, 3], me ? orange : sage);
          text(c, s, me ? -bw + f * 0.75 : f * 0.75, -f, f, me ? '#1d0a04' : ink, 'onest', 'left', 600);
        });
      });
    };
  },
);
