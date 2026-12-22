// Regrouping crowd. One dot is one person. The same dots answer every question.
import { visual, sin, cos, min, sqrt, rand, each, dot, ink, blue, orange, teal, cap, big } from '../kit.js';

export default visual(
  {
    name: 'Regrouping crowd',
    one: 'One dot is one person. The same dots answer every question.',
    still: 2.8,
    data: {
      views: [
        ['Everyone', ['108 people']],
        ['By team', ['Build', 'Sell', 'Help']],
        ['By city', ['Delhi', 'Lagos', 'Lima', 'Oslo']],
      ],
      people: null,
      colorBy: 1,
    },
  },
  (W, H, o) => {
    const U = min(W, H),
      r = rand(4),
      who =
        o.people ||
        each(108, () => {
          const a = r(),
            b = r();
          return [0, a < 0.45 ? 0 : a < 0.78 ? 1 : 2, b < 0.3 ? 0 : b < 0.55 ? 1 : b < 0.8 ? 2 : 3];
        }),
      n = who.length,
      col = [blue, orange, teal, '#77748f'],
      V = o.views,
      sz = min(U * 0.028, (U * 0.3) / sqrt(n));
    const goal = V.map(([, g], v) => {
        const cnt = g.map(() => 0);
        return who.map(w => {
          const k = w[v],
            j = cnt[k]++,
            R = sz * 1.02 * sqrt(j + 0.4),
            a = j * 2.39996;
          return [((W * (k + 0.5)) / g.length) * 0.94 + W * 0.03 + cos(a) * R, H * 0.55 + sin(a) * R];
        });
      }),
      D = goal[0].map(p => ({ x: p[0], y: p[1], w: r() }));
    let v = 0,
      clock = 0,
      hits = 0;
    return (c, t, m, dt) => {
      clock += dt;
      if (clock > 3.2 || m.clicks !== hits) {
        clock = 0;
        hits = m.clicks;
        v = (v + 1) % V.length;
      }
      D.forEach((d, i) => {
        const g = goal[v][i],
          s = 0.05 + d.w * 0.06;
        d.x += (g[0] - d.x) * s;
        d.y += (g[1] - d.y) * s;
        dot(c, d.x, d.y + sin(t * 1.5 + i) * 1.2, sz * 0.8, col[who[i][min(o.colorBy, V.length - 1)] % 4]);
      });
      big(c, V[v][0], W * 0.05, H * 0.1, U * 0.11);
      V[v][1].forEach((s, k) =>
        cap(c, s, ((W * (k + 0.5)) / V[v][1].length) * 0.94 + W * 0.03, H * 0.93, U, ink, 'center'),
      );
    };
  },
);
