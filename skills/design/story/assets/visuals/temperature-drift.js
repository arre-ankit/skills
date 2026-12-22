// Temperature drift. One cluster is one molecule, user or task. Its speed is the value.
import {
  visual,
  sin,
  cos,
  min,
  floor,
  round,
  TAU,
  clamp,
  lerp,
  rand,
  each,
  mix,
  text,
  dot,
  box,
  at,
  white,
  big,
} from '../kit.js';

export default visual(
  {
    name: 'Temperature drift',
    one: 'One cluster is one molecule, user or task. Its speed is the value.',
    still: 3,
    data: {
      from: 37,
      to: -13,
      unit: '°',
      lines: ['Warm. Everything rushes.', 'Cooler. It starts to slow.', 'Cold. Almost still.'],
      count: 26,
    },
  },
  (W, H, o) => {
    const U = min(W, H),
      r = rand(11),
      B = each(o.count, () => ({
        x: r() * W,
        y: r() * H,
        a: r() * TAU,
        s: U * (0.035 + r() * 0.035),
        n: 2 + floor(r() * 2),
        rot: r() * 6,
        w: r() - 0.5,
      }));
    let k = 0.2;
    const ball = document.createElement('canvas');
    ball.width = ball.height = 96;
    const q = ball.getContext('2d'),
      g = q.createRadialGradient(34, 28, 4, 48, 48, 48);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.6, '#ffffffc0');
    g.addColorStop(1, '#ffffff52');
    dot(q, 48, 48, 47, g);
    return (c, t, m, dt) => {
      k += ((m.on ? clamp(m.y / H) : 0.5 - 0.5 * cos(t * 0.5)) - k) * 0.05;
      const f = c.createLinearGradient(0, 0, 0, H),
        top = k < 0.5 ? mix('#b3221a', '#7b4a86', k * 2) : mix('#7b4a86', '#2c55b0', k * 2 - 1),
        low = k < 0.5 ? mix('#d0402f', '#a4739f', k * 2) : mix('#a4739f', '#7ba4e2', k * 2 - 1);
      f.addColorStop(0, top);
      f.addColorStop(1, low);
      c.fillStyle = f;
      c.fillRect(0, 0, W, H);
      const v = lerp(1.35, 0.05, k);
      for (const b of B) {
        b.a += sin(t * 1.4 + b.s) * 0.03 * v;
        b.x = (b.x + cos(b.a) * U * 0.4 * v * dt + W * 1.2) % (W * 1.2);
        b.y = (b.y + sin(b.a) * U * 0.4 * v * dt + H * 1.2) % (H * 1.2);
        b.rot += b.w * v * dt * 4;
        at(c, b.x - W * 0.1, b.y - H * 0.1, b.rot, 1, () =>
          each(b.n, i => {
            const z = b.s * (i ? 0.75 : 1),
              a = i * 2.2;
            c.drawImage(ball, cos(a) * b.s * (i ? 0.95 : 0) - z, sin(a) * b.s * (i ? 0.95 : 0) - z, z * 2, z * 2);
          }),
        );
      }
      const X = W * 0.07,
        Y = H * 0.16,
        L = H * 0.52;
      box(c, X - 2, Y, 4, L, 2, '#ffffff60');
      dot(c, X, Y + L * k, 8, white);
      const shade = c.createLinearGradient(0, H * 0.68, 0, H);
      shade.addColorStop(0, '#0d0c1a00');
      shade.addColorStop(0.55, '#0d0c1a8c');
      shade.addColorStop(1, '#0d0c1aa6');
      c.fillStyle = shade;
      c.fillRect(0, H * 0.68, W, H * 0.32);
      box(c, X + 12, Y + L * k - U * 0.045, U * 0.15, U * 0.09, U * 0.045, '#0d0c1a99');
      text(c, `${round(lerp(o.from, o.to, k))}${o.unit}`, X + 20, Y + L * k, U * 0.06, white, 'sans', 'left', 600);
      big(c, o.lines[k < 0.35 ? 0 : k < 0.7 ? 1 : 2], W * 0.06, H * 0.86, U * 0.11, white);
    };
  },
);
