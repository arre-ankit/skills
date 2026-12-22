// Radar sweep. One blip is one thing found. Near the centre means urgent.
import { visual, sin, cos, min, PI, TAU, rand, each, mix, dot, path, ink, amber, lab, num } from '../kit.js';

export default visual(
  {
    name: 'Radar sweep',
    one: 'One blip is one thing found. Near the centre means urgent.',
    still: 4,
    data: {
      signals: [
        'Price jump',
        'New login',
        'Slow page',
        'Refund',
        'Big order',
        'Bad review',
        'Late parcel',
        'Low stock',
        'New rival',
        'Traffic spike',
        'Card failed',
        'Churn risk',
      ],
      label: 'signals',
    },
  },
  (W, H, o) => {
    const U = min(W, H),
      R = U * 0.43,
      X = W * 0.4,
      Y = H / 2,
      r = rand(21),
      names = o.signals,
      B = names.map((n, i) => ({ n, a: ((i + r() * 0.6) / names.length) * TAU, d: 0.25 + r() * 0.68 }));
    return (c, t, m) => {
      const a = (t * 0.95) % TAU,
        g = c.createConicGradient(a, X, Y);
      g.addColorStop(0, '#ffab6b00');
      g.addColorStop(0.8, '#ffab6b00');
      g.addColorStop(0.999, '#ffab6bb0');
      g.addColorStop(1, '#ffab6b00');
      dot(c, X, Y, R, '#1b1613');
      dot(c, X, Y, R, g);
      [1, 0.75, 0.5, 0.25].forEach(k => dot(c, X, Y, R * k, null, '#ffab6b4a'));
      each(6, i =>
        path(
          c,
          [
            [X + cos((i * PI) / 3) * R * 0.25, Y + sin((i * PI) / 3) * R * 0.25],
            [X + cos((i * PI) / 3) * R, Y + sin((i * PI) / 3) * R],
          ],
          '#ffab6b2b',
        ),
      );
      let top = B[0],
        best = 9;
      B.forEach(b => {
        const age = ((a - b.a + TAU) % TAU) / TAU,
          x = X + cos(b.a) * b.d * R,
          y = Y + sin(b.a) * b.d * R;
        if (age < best) {
          best = age;
          top = b;
        }
        dot(c, x, y, U * 0.012, mix('#6b4a35', '#ffe2c4', (1 - age) ** 3));
        if (age < 0.3) dot(c, x, y, U * (0.02 + age * 0.2), null, `rgba(255,171,107,${0.8 - age * 2.6})`, 1.4);
      });
      dot(c, X, Y, U * 0.03, amber);
      const lx = min(W * 0.74, X + R + U * 0.08);
      num(c, `${B.length}`, lx, H * 0.4, U * 0.16, ink);
      lab(c, o.label, lx, H * 0.52, U);
      lab(c, top.n, lx, H * 0.6, U, amber);
    };
  },
);
