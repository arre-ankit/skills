// Kind words. One bubble is one real quote from one real person.
import {
  visual,
  sin,
  min,
  max,
  hypot,
  clamp,
  span,
  out,
  over,
  setFont,
  text,
  box,
  path,
  at,
  ink,
  teal,
  orange,
  sun,
  sage,
  sky,
  paper,
  loud,
} from '../kit.js';

export default visual(
  {
    name: 'Kind words',
    one: 'One bubble is one real quote from one real person.',
    still: 5,
    data: {
      lines: ['we like', 'you too'],
      quotes: [
        ['Best part of', 'my Monday.'],
        ['Saved me two', 'hours. Again.'],
        ['My dad uses', 'it too!'],
        ['So quick!'],
        ['It just knew.'],
        ['10 out of 10'],
      ],
    },
  },
  (W, H, o) => {
    const U = min(W, H),
      Q = o.quotes.slice(0, 6),
      pos = [
        [0.21, 0.2],
        [0.77, 0.17],
        [0.18, 0.78],
        [0.8, 0.8],
        [0.86, 0.49],
        [0.5, 0.9],
      ],
      f = max(13, min(U * 0.053, W * 0.034)),
      own = Q.map(() => [0, 0]);
    return (c, t, m) => {
      const p = t % 12;
      o.lines.forEach((l, i) => loud(c, l, W * 0.46, H * (0.44 + i * 0.13), U * 0.1, i % 2 ? orange : teal));
      Q.forEach((q, i) => {
        const k = over(span(p, i * 0.4 + 0.2, i * 0.4 + 0.7)) * (1 - span(p, 11.4, 11.9));
        if (k <= 0) return;
        setFont(c, 'onest', f, 600);
        const w = max(...q.map(s => c.measureText(s).width)) + f * 2,
          h = f * (q.length * 1.35 + 1.3),
          X = W * pos[i][0],
          Y = H * pos[i][1] + sin(t * 1.2 + i * 1.7) * 5,
          dx = X + own[i][0] - m.x,
          dy = Y + own[i][1] - m.y,
          d = hypot(dx, dy) || 1,
          g = m.on ? max(0, 1 - d / (U * 0.32)) * U * 0.13 : 0;
        own[i][0] += ((dx / d) * g - own[i][0]) * 0.08;
        own[i][1] += ((dy / d) * g - own[i][1]) * 0.08;
        const x = clamp(X + own[i][0], w / 2 + 6, W - w / 2 - 6),
          y = clamp(Y + own[i][1], h / 2 + 6, H - h / 2 - 16),
          col = [paper, sun, sage, orange, sky, paper][i],
          left = i % 2;
        at(c, x, y, sin(t * 0.8 + i) * 0.02, k, () => {
          path(
            c,
            [
              [left ? w * 0.3 : -w * 0.3, h * 0.4],
              [left ? w * 0.42 : -w * 0.42, h * 0.5 + f * 0.7],
              [left ? w * 0.12 : -w * 0.12, h * 0.4],
            ],
            null,
            1,
            col,
            1,
          );
          box(c, -w / 2, -h / 2, w, h, f * 1.2, col);
          q.forEach((s, j) =>
            text(
              c,
              s,
              -w / 2 + f,
              (j - (q.length - 1) / 2) * f * 1.35,
              f,
              i === 3 ? '#1d0a04' : ink,
              'onest',
              'left',
              600,
            ),
          );
        });
      });
    };
  },
);
