// Paper planes. One plane is one message on its way.
import {
  visual,
  sin,
  cos,
  min,
  max,
  PI,
  atan2,
  exp,
  TAU,
  lerp,
  span,
  inout,
  each,
  text,
  box,
  path,
  at,
  ink,
  teal,
  orange,
  sun,
  sage,
  tan,
  sky,
  cream,
  paper,
  loud,
} from '../kit.js';

export default visual(
  {
    name: 'Paper planes',
    one: 'One plane is one message on its way.',
    still: 3,
    data: { title: 'on its way', count: 17 },
  },
  (W, H, o) => {
    const U = min(W, H),
      Bx = W * 0.84,
      By = H * 0.7,
      A = each(5, i => ({
        y: [0.24, 0.55, 0.84, 0.4, 0.7][i],
        f: [1, -1, 1, -1, 1][i],
        o: i * 0.2,
        c: [orange, sun, paper, sage, sky][i],
      }));
    let n = 0,
      flag = 0;
    const pos = (a, u) => {
      const g = exp(-(((u - 0.45) / 0.1) ** 2)),
        q = ((u - 0.45) / 0.2) * TAU;
      return [
        lerp(-U * 0.1, Bx, u) + g * U * 0.16 * sin(q),
        lerp(H * a.y, By - U * 0.06, inout(u)) -
          sin(u * PI) * H * 0.1 * a.f -
          g * U * 0.13 * (1 + cos(q)) * a.f +
          g * U * 0.13 * a.f,
      ];
    };
    return (c, t, m, dt) => {
      flag = max(0, flag - dt);
      loud(c, o.title, W * 0.06, H * 0.13, U * 0.085, ink, 'left');
      A.forEach(a => {
        const was = a.u || 0;
        a.u = (t * 0.17 + a.o) % 1;
        if (a.u < was) {
          n++;
          flag = 0.9;
        }
        const u = min(1, a.u * 1.04),
          [x, y] = pos(a, u),
          [X, Y] = pos(a, u + 0.008);
        c.save();
        c.setLineDash([U * 0.018, U * 0.03]);
        path(
          c,
          each(33, i => pos(a, max(0, u - 0.34) + (min(u, 0.34) * i) / 32)),
          '#06323a80',
          2.2,
        );
        c.restore();
        const s = U * 0.062 * (1 - span(u, 0.92, 1) * 0.7);
        at(c, x, y, atan2(Y - y, X - x), 1, () => {
          path(
            c,
            [
              [s * 1.2, 0],
              [-s, -s * 0.75],
              [-s * 0.5, 0],
            ],
            ink,
            2,
            a.c,
            1,
          );
          path(
            c,
            [
              [s * 1.2, 0],
              [-s * 0.5, 0],
              [-s, s * 0.55],
            ],
            ink,
            2,
            a.c,
            1,
          );
          path(
            c,
            [
              [s * 1.2, 0],
              [-s * 0.5, 0],
              [-s * 0.55, s * 0.3],
            ],
            ink,
            2,
            '#06323a40',
            1,
          );
        });
      });
      const w = U * 0.26,
        h = U * 0.19,
        k = 1 + 0.08 * sin(flag * 18) * flag;
      box(c, Bx + w * 0.02, By + h * 0.5, w * 0.12, H, 0, tan, ink, 2.6);
      at(c, Bx + w * 0.08, By + h * 0.5, 0, k, () => {
        path(
          c,
          [
            [w * 0.3, -h * 0.6],
            [w * 0.3, -h * (0.6 + 0.7 * min(1, flag * 3))],
            [w * 0.3 + U * 0.06, -h * (0.6 + 0.55 * min(1, flag * 3))],
          ],
          orange,
          6,
        );
        box(c, -w / 2, -h, w, h, [h * 0.5, h * 0.5, 6, 6], teal, ink, 2.6);
        box(c, -w * 0.5, -h, w * 0.42, h, [h * 0.5, h * 0.5, 6, 6], ink);
        text(c, o.count - max(0, 5 - n), w * 0.22, -h * 0.42, U * 0.075, cream, 'onest', 'center', 700);
      });
    };
  },
);
