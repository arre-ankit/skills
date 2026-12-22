// Split-flap board. One row is one job. The letters flip when its state changes.
import { visual, sin, min, max, abs, floor, each, text, box, path, bg, ink, lime } from '../kit.js';

export default visual(
  {
    name: 'Split-flap board',
    one: 'One row is one job. The letters flip when its state changes.',
    still: 3.6,
    data: {
      rows: [
        ['DEPLOY', ['LIVE', 'WAIT', 'TEST']],
        ['BACKUP', ['DONE', '1 HR', 'RUNS']],
        ['EMAILS', ['4120', '4186', '4203']],
        ['ERRORS', ['NONE', '2', 'NONE']],
      ],
      good: ['LIVE', 'DONE', 'NONE'],
    },
  },
  (W, H, o) => {
    const label = max(...o.rows.map(r => r[0].length)) + 1,
      state = max(...o.rows.flatMap(r => r[1].map(s => s.length))),
      n = label + state,
      words = o.rows.map(([l, s]) => s.map(q => l.padEnd(label) + q.padStart(state))),
      w = (W * 0.9) / n,
      h = min(w * 1.45, (H * 0.82) / words.length),
      X = W * 0.05,
      Y = (H - h * (words.length * 1.13 - 0.13)) / 2,
      A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    return (c, t) => {
      const s = floor(t / 4),
        p = t % 4;
      words.forEach((set, r) => {
        const now = set[s % set.length],
          was = set[(s + set.length - 1) % set.length];
        each(n, i => {
          const x = X + i * w,
            y = Y + r * h * 1.13,
            end = 0.3 + r * 0.22 + i * 0.05,
            ch = now[i] !== was[i],
            flip = ch && p > r * 0.22 && p < end + 0.6,
            s_ = flip ? A[floor(t * 22 + i * 7 + r * 3) % A.length] : p < r * 0.22 ? was[i] : now[i];
          box(c, x + 1.5, y, w - 3, h, 3, '#1f1e1c');
          const good = i >= label && o.good.includes(now.slice(label).trim()) && !flip;
          const k = flip ? abs(sin(t * 30 + i)) : 1;
          c.save();
          c.translate(x + w / 2, y + h / 2);
          c.scale(1, max(0.25, k));
          text(c, s_, 0, h * 0.03, h * 0.62, good ? lime : ink, 'mono', 'center', 500);
          c.restore();
          path(
            c,
            [
              [x + 1.5, y + h / 2],
              [x + w - 1.5, y + h / 2],
            ],
            bg,
            1.6,
          );
        });
      });
    };
  },
);
