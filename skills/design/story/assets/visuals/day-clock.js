// Day clock. One ray is one hour. A long ray means a busy hour.
import {
  visual,
  sin,
  cos,
  min,
  max,
  floor,
  PI,
  round,
  atan2,
  exp,
  TAU,
  each,
  mix,
  text,
  dot,
  path,
  ink,
  blue,
  mid,
  orange,
  white,
  cap,
  big,
} from '../kit.js';

export default visual(
  {
    name: 'Day clock',
    one: 'One ray is one hour. A long ray means a busy hour.',
    still: 4,
    data: { hours: null, label: 'orders this hour' },
  },
  (W, H, o) => {
    const U = min(W, H),
      raw =
        o.hours ||
        each(24, i => round(102 + 352 * exp(-(((i - 10) / 2.6) ** 2)) + 512 * exp(-(((i - 19.5) / 2.2) ** 2)))),
      top = max(1, ...raw),
      v = raw.map(q => q / top),
      l = v.map(() => 0),
      g = v.map(() => 0);
    return (c, t, m) => {
      const X = W * 0.65,
        Y = H / 2,
        R = U * 0.15;
      let a = (t * 0.9) % TAU;
      if (m.on) a = (atan2(m.y - Y, m.x - X) + PI / 2 + TAU) % TAU;
      const h = floor((a / TAU) * 24);
      v.forEach((q, i) => {
        l[i] += (q - l[i]) * 0.08;
        g[i] += i === h ? 1 - g[i] : -g[i] * 0.03;
        const b = (i / 24) * TAU - PI / 2 + TAU / 48,
          r0 = R * 1.15,
          r1 = r0 + U * 0.3 * l[i] * (1 + 0.12 * g[i]);
        path(
          c,
          [
            [X + cos(b) * r0, Y + sin(b) * r0],
            [X + cos(b) * r1, Y + sin(b) * r1],
          ],
          g[i] > 0.4 ? orange : mix(mid, blue, i / 24),
          U * 0.034,
        );
      });
      dot(c, X, Y, R, ink);
      text(c, `${String(h).padStart(2, '0')}:00`, X, Y + 1, U * 0.085, white, 'sans', 'center', 600);
      const say = raw[h].toLocaleString();
      big(c, say, W * 0.05, H * 0.42, min(U * 0.19, (W * 0.25) / (say.length * 0.43)));
      cap(c, o.label, W * 0.055, H * 0.55, U);
    };
  },
);
