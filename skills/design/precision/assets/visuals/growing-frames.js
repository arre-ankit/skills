// Growing frames. One frame is one version. The curve is how it grew.
import {
  visual,
  sin,
  min,
  floor,
  round,
  span,
  out,
  inout,
  rand,
  each,
  box,
  path,
  bg,
  ink,
  thin,
  ice,
  num,
} from '../kit.js';

export default visual(
  {
    name: 'Growing frames',
    one: 'One frame is one version. The curve is how it grew.',
    still: 6,
    data: { count: 15, prefix: 'v' },
  },
  (W, H, o) => {
    const U = min(W, H);
    let seed = -1,
      C,
      B;
    return (c, t) => {
      const n = floor(t / 7.5),
        p = t % 7.5;
      if (n !== seed) {
        seed = n;
        const r = rand(31 + n * 17);
        r();
        const a = r() * 0.2 + 0.1,
          f = 4 + r() * 3,
          h = r() * 6;
        C = u => [W * (0.5 + sin(u * f + h) * a * (0.4 + u) + (u - 0.5) * 0.35), H * (1.02 - u * 0.98)];
        B = each(o.count, i => {
          const u = 0.06 + (i / o.count) * 0.88,
            w = U * (0.08 + r() * 0.24),
            q = U * (0.06 + r() * 0.2);
          return [u, w, q, r(), r(), r() < 0.2];
        });
      }
      const k = inout(span(p, 0.1, 5)),
        fade = 1 - span(p, 6.7, 7.4);
      c.globalAlpha = fade;
      B.forEach(([u, w, h, a, b, hot]) => {
        const g = out(span(k, u, u + 0.1));
        if (!g) return;
        const [x, y] = C(u);
        c.save();
        c.translate(x - w * a, y - h * b);
        if (hot) {
          c.fillStyle = ice + '1f';
          c.fillRect(w * a * (1 - g), h * b * (1 - g), w * g, h * g);
        }
        c.strokeStyle = hot ? ice : thin;
        c.lineWidth = 1;
        c.strokeRect(w * a * (1 - g), h * b * (1 - g), w * g, h * g);
        c.restore();
      });
      const q = each(70, i => C((i / 69) * k));
      path(c, q, ink, 1.8);
      const e = C(k);
      box(c, e[0] - 5, e[1] - 5, 10, 10, 0, bg, ice, 1.6);
      num(c, `${o.prefix}${round(k * o.count)}`, W * 0.06, H * 0.13, U * 0.1);
      c.globalAlpha = 1;
    };
  },
);
