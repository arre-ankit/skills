// Dotted globe. One arc is one live connection between two cities.
import {
  visual,
  sin,
  cos,
  min,
  floor,
  hypot,
  PI,
  sqrt,
  atan2,
  lerp,
  each,
  dot,
  path,
  faint,
  ice,
  lab,
  num,
  spin,
} from '../kit.js';

export default visual(
  {
    name: 'Dotted globe',
    one: 'One arc is one live connection between two cities.',
    still: 4,
    data: { places: null, label: 'cities live', land: null },
  },
  (W, H, o) => {
    const U = min(W, H),
      R = U * 0.41,
      X = W * 0.63,
      Y = H / 2,
      pts = each(1100, i => {
        const y = 1 - ((i + 0.5) / 1100) * 2,
          r = sqrt(1 - y * y),
          a = i * 2.39996;
        return [cos(a) * r, y, sin(a) * r];
      }),
      land = pts
        .map(([x, y, z]) => sin(x * 3.1 + 1) + sin(y * 4.3 + z * 2) + cos(z * 3.7 - x * 2) > 0.05)
        .map((v, i) => {
          if (!o.land) return v;
          const [x, y, z] = pts[i];
          return o.land((-Math.asin(y) * 180) / PI, (atan2(x, z) * 180) / PI);
        }),
      city = o.places
        ? o.places.map(([lat, lon]) => {
            const a = (lat * PI) / 180,
              b = (lon * PI) / 180;
            return [cos(a) * sin(b), -sin(a), cos(a) * cos(b)];
          })
        : [260, 330, 410, 480, 545, 610, 680, 750, 820, 380].map(i => pts[i]);
    let turn = 0;
    return (c, t, m, dt) => {
      turn += dt * 0.28;
      const a = turn + (m.x / W) * 1.6,
        b = -0.35 + (m.y / H - 0.5) * 0.7,
        pr = p => {
          const q = spin(p, a, b);
          return [X + q[0] * R, Y + q[1] * R, q[2]];
        };
      dot(c, X, Y, R * 1.02, null, faint);
      pts.forEach((p, i) => {
        const q = pr(p);
        if (q[2] < 0) return;
        dot(
          c,
          q[0],
          q[1],
          land[i] ? U * 0.0068 : U * 0.0026,
          land[i] ? `rgba(241,239,232,${0.25 + q[2] * 0.7})` : '#f1efe850',
        );
      });
      each(6, i => {
        const k = (t * 0.45 + i / 6) % 1,
          s = floor(t * 0.45 + i / 6),
          A = city[(s * 3 + i) % city.length],
          B = city[(s * 3 + i * 2 + 5) % city.length];
        if (A === B) return;
        const lift = u => {
          const v = [0, 1, 2].map(j => lerp(A[j], B[j], u)),
            l = hypot(...v) || 1,
            h = 1 + sin(u * PI) * 0.3;
          return pr(v.map(e => (e / l) * h));
        };
        for (let j = 0; j < 26; j++) {
          const u = k * 1.4 - 0.4 + (j / 26) * 0.4;
          if (u < 0 || u > 1) continue;
          const p = lift(u),
            q = lift(min(1, u + 0.02));
          if (p[2] > -0.15) path(c, [p, q], ice + ['30', '60', 'a0', 'ff'][floor(j / 6.6)], 2.2);
        }
        [A, B].forEach(e => {
          const p = pr(e);
          if (p[2] > 0) dot(c, p[0], p[1], U * 0.015, ice);
        });
      });
      num(c, city.length, W * 0.05, H * 0.14, U * 0.18);
      lab(c, o.label, W * 0.055, H * 0.27, U);
    };
  },
);
