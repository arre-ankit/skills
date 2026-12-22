// Cube skyline. One building is one real thing: a server, a customer, a file. Lit ones need attention.
import { visual, sin, min, max, hypot, bg, roof, ice, lime, amber, iso, block } from '../kit.js';

export default visual(
  {
    name: 'Cube skyline',
    one: 'One building is one real thing: a server, a customer, a file. Lit ones need attention.',
    still: 3,
    data: { size: 9, lit: [22, 41, 66], tones: [ice, lime, amber] },
  },
  (W, H, o) => {
    const n = o.size,
      s = min(W / (n * 1.8), H / (n * 1.32)),
      q = iso(W / 2, H / 2 - n * s * 0.5 + s * 0.7, s),
      h = new Float32Array(n * n),
      lit = new Set(o.lit),
      tone = o.tones;
    return (c, t, m) => {
      const a = tone[m.clicks % tone.length];
      for (let y = 0; y < n; y++)
        for (let x = 0; x < n; x++) {
          const i = y * n + x,
            on = lit.has(i),
            [px, py] = q(x + 0.5, y + 0.5, 0.5),
            d = hypot(px - m.x, (py - m.y) * 1.5) / s,
            near = max(0, 1 - d / 3.4),
            goal = (on ? 2 : 0) + 0.4 * (sin(t / 1.3 + x * 0.6 + y * 0.45) + 1) + max(0, 1.9 - d * 0.5);
          h[i] += (goal - h[i]) * 0.12;
          block(
            c,
            q,
            x + 0.09,
            y + 0.09,
            0,
            0.82,
            0.82,
            h[i] + 0.3,
            on ? a : `rgba(241,239,232,${0.3 + near * 0.6})`,
            on ? a : near > 0.5 ? a + '40' : roof,
            on ? a + '66' : bg,
            on ? a + '33' : bg,
          );
        }
    };
  },
);
