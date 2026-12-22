// Colour flood. One screen is one fact. The dot carries you to the next.
import { visual, sin, min, max, hypot, TAU, lerp, span, out, text, ink, bg, blue, sky, white, big } from '../kit.js';

export default visual(
  {
    name: 'Colour flood',
    one: 'One screen is one fact. The dot carries you to the next.',
    still: 1.5,
    data: {
      facts: [
        ['1', 'idea to start with'],
        ['24h', 'to see it on screen'],
        ['1,200', 'people on the first day'],
        ['80%', 'still here a month later'],
      ],
    },
  },
  (W, H, o) => {
    const U = min(W, H),
      d = o.facts.map((f, i) => [
        ...f,
        ...[
          [white, ink],
          [blue, white],
          [ink, bg],
          [sky, ink],
        ][i % 4],
      ]);
    let i = 0,
      clock = 0,
      hits = 0,
      ox = W * 0.86,
      oy = H * 0.8;
    const show = (c, k, y) => {
      big(c, d[k][0], W * 0.06, H * 0.42 + y, U * 0.5, d[k][3]);
      text(c, d[k][1], W * 0.07, H * 0.74 + y, U * 0.055, d[k][3], 'sans', 'left', 500);
    };
    return (c, t, m, dt) => {
      clock += dt;
      if (m.clicks !== hits) {
        hits = m.clicks;
        ox = m.x;
        oy = m.y;
        clock = max(clock, 1.9);
      }
      const n = (i + 1) % d.length,
        k = span(clock, 1.9, 3),
        far = hypot(W, H);
      c.fillStyle = d[i][2];
      c.fillRect(0, 0, W, H);
      show(c, i, 0);
      const R = lerp(U * 0.045 * (1 + 0.12 * sin(t * 4)), far, k ** 2.4);
      c.save();
      c.beginPath();
      c.arc(ox, oy, R, 0, TAU);
      c.fillStyle = d[n][2];
      c.fill();
      c.clip();
      if (k > 0) show(c, n, (1 - out(k)) * U * 0.2);
      c.restore();
      if (k >= 1) {
        i = n;
        clock = 0;
        ox = W * 0.86;
        oy = H * 0.8;
      }
    };
  },
);
