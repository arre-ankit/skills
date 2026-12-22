// Line terrain. One line is one day. The land rises where the value is high.
import {
  visual,
  sin,
  min,
  max,
  abs,
  floor,
  round,
  exp,
  clamp,
  lerp,
  inout,
  each,
  box,
  path,
  bg,
  ice,
  lab,
} from '../kit.js';

export default visual(
  {
    name: 'Line terrain',
    one: 'One line is one day. The land rises where the value is high.',
    still: 2,
    data: { rows: null, top: 840, unit: 'ms' },
  },
  (W, H, o) => {
    const n = 26,
      k = 64,
      U = min(W, H),
      high = o.rows ? max(...o.rows.flat()) : o.top,
      f = (x, z) => {
        if (o.rows) {
          const R = o.rows[((floor(z) % o.rows.length) + o.rows.length) % o.rows.length],
            q = clamp(x) * (R.length - 1),
            j = min(R.length - 2, floor(q));
          return max(0, lerp(R[j], R[j + 1], inout(q - j))) / high;
        }
        const a = sin(x * 5 + z * 0.55) * 0.5 + sin(x * 11 - z * 0.9) * 0.25 + sin(x * 2.2 + z * 0.3) * 0.6;
        return max(0, a) * (1 - abs(x - 0.5) * 1.5);
      };
    return (c, t, m) => {
      const off = t * 0.8;
      let peak = [0, 0, -1];
      each(n, r => {
        const d = (r + 1 - (off % 1)) / n,
          z = r + floor(off),
          y = lerp(H * 0.3, H * 1.04, d ** 1.35),
          w = lerp(0.62, 1.35, d),
          pts = each(k + 1, i => {
            const u = i / k,
              x = W / 2 + (u - 0.5) * W * w,
              near = exp(-(((x - m.x) / (U * 0.17)) ** 2) - ((y - m.y) / (U * 0.16)) ** 2),
              h = (f(u, z) * 0.2 + near * 0.16) * H * lerp(0.6, 1.2, d);
            if (f(u, z) > peak[2] && r > 5 && r < 20 && x > W * 0.1 && x < W * 0.9) peak = [x, y - h, f(u, z)];
            return [x, y - h];
          });
        path(c, [[pts[0][0], H + 20], ...pts, [pts[k][0], H + 20]], null, 1, bg, 1);
        path(c, pts, `rgba(241,239,232,${0.14 + d * 0.6})`, 1.1);
      });
      path(
        c,
        [
          [peak[0], peak[1] - 4],
          [peak[0], H * 0.15],
        ],
        ice,
      );
      box(c, peak[0] - 4, peak[1] - 4, 8, 8, 0, ice);
      lab(
        c,
        `${round(peak[2] * high).toLocaleString()} ${o.unit}`,
        peak[0] > W * 0.7 ? peak[0] - 8 : peak[0] + 8,
        H * 0.16,
        U,
        ice,
        peak[0] > W * 0.7 ? 'right' : 'left',
      );
    };
  },
);
