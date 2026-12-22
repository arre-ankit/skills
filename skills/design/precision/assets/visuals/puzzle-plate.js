// Puzzle plate. One piece is one connected source. A gap is one still missing.
import {
  visual,
  sin,
  cos,
  min,
  max,
  floor,
  PI,
  lerp,
  span,
  inout,
  each,
  mix,
  path,
  bg,
  roof,
  grey,
  ice,
  lab,
  iso,
} from '../kit.js';

export default visual(
  {
    name: 'Puzzle plate',
    one: 'One piece is one connected source. A gap is one still missing.',
    still: 4.9,
    data: { cols: 3, rows: 3, label: 'connected' },
  },
  (W, H, o) => {
    const nx = o.cols,
      ny = o.rows,
      s = min(W / ((nx + ny) * 1.1), H / ((nx + ny) * 0.73)),
      q = iso(W / 2 + (ny - nx) * s * 0.43, H / 2 - (nx + ny) * s * 0.21, s);
    const side = (a, b, k) => {
      if (!k) return [a, b];
      const dx = b[0] - a[0],
        dy = b[1] - a[1],
        nX = dy * k,
        nY = -dx * k,
        at_ = (u, v) => [a[0] + dx * u + nX * v, a[1] + dy * u + nY * v];
      return [
        a,
        at_(0.4, 0),
        at_(0.4, 0.05),
        ...each(11, i => {
          const g = lerp(PI * 1.28, -PI * 0.28, i / 10);
          return at_(0.5 + cos(g) * 0.13, 0.15 + sin(g) * 0.13);
        }),
        at_(0.6, 0.05),
        at_(0.6, 0),
        b,
      ];
    };
    const e = (x, y, h) => ((x * 7 + y * 5 + h * 3) % 2 ? 1 : -1),
      shape = (x, y) => [
        ...side([x, y], [x + 1, y], y ? -e(x, y - 1, 1) : 0),
        ...side([x + 1, y], [x + 1, y + 1], x < nx - 1 ? e(x, y, 0) : 0),
        ...side([x + 1, y + 1], [x, y + 1], y < ny - 1 ? e(x, y, 1) : 0),
        ...side([x, y + 1], [x, y], x ? -e(x - 1, y, 0) : 0),
      ];
    const list = [];
    for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) list.push([x, y, shape(x, y)]);
    const all = nx * ny,
      order = [all - 1, all - 1 - nx, all - 2, nx - 1].filter(i => i >= 0);
    return (c, t, m) => {
      const turn = floor(t / 5),
        p = t % 5,
        go = order[turn % order.length],
        k = inout(span(p, 0.3, 1.7)) * (1 - inout(span(p, 2.7, 3.8))),
        glow = span(p, 3.7, 3.85) * (1 - span(p, 3.9, 4.9));
      list.forEach((b, i) => {
        const mv = i === go,
          lift = mv ? k * 1.5 + sin(t * 2) * 0.05 * k : 0,
          sh = mv ? k * 0.7 : 0,
          col = mv ? mix('#8a8880', ice, max(k, glow)) : mix('#77756e', ice, glow * 0.7),
          pr = z => b[2].map(([x, y]) => q(x + sh, y + sh * 0.3, z + lift));
        for (let z = 0; z <= 6; z++) path(c, pr((z / 6) * 0.2 - 0.2), z % 6 ? '#262624' : col, 1, bg, 1);
        path(c, pr(0), col, 1.2, mv && k > 0.02 ? '#16282c' : roof, 1);
      });
      lab(c, `${all - (k > 0.1)} of ${all} ${o.label}`, W * 0.06, H * 0.92, min(W, H), k > 0.1 ? grey : ice);
    };
  },
);
