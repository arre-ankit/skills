// Tumbling cells. One cell is one job. A lit cell is running now.
import { visual, sin, min, max, floor, hypot, PI, inout, rand, each, mix, bg, ice, cube } from '../kit.js';

export default visual(
  {
    name: 'Tumbling cells',
    one: 'One cell is one job. A lit cell is running now.',
    still: 4,
    data: { running: 6 },
  },
  (W, H, o) => {
    const s = max(18, min(W, H) / 13),
      nx = floor(W / s),
      ny = floor(H / s),
      ox = (W - nx * s) / 2,
      oy = (H - ny * s) / 2,
      r = rand(12),
      grid = each(nx * ny, () => +(r() < 0.3)),
      heat = new Float32Array(nx * ny),
      R = each(o.running, () => ({ x: floor(r() * nx), y: floor(r() * ny), d: floor(r() * 4), k: r() }));
    const D = [
      [1, 0],
      [0, 1],
      [-1, 0],
      [0, -1],
    ];
    return (c, t, m, dt) => {
      for (let y = 0; y < ny; y++)
        for (let x = 0; x < nx; x++) {
          const i = y * nx + x,
            X = ox + x * s,
            Y = oy + y * s,
            d = hypot(X + s / 2 - m.x, Y + s / 2 - m.y) / s,
            on = d < 1.6 + sin(x * 7 + y * 13);
          heat[i] = max(on ? 1 : 0, heat[i] - dt * (0.4 + (i % 5) * 0.08));
          if (heat[i] > 0.02) {
            c.fillStyle = mix(bg, (x + y) % 3 ? '#5cb3c4' : ice, heat[i]);
            c.fillRect(X + 1, Y + 1, s - 2, s - 2);
          } else if (grid[i]) {
            c.strokeStyle = '#f1efe81f';
            c.lineWidth = 1;
            c.strokeRect(X + 0.5, Y + 0.5, s - 1, s - 1);
          }
        }
      R.forEach(b => {
        b.k += dt * 1.5;
        if (b.k >= 1) {
          b.x += D[b.d][0];
          b.y += D[b.d][1];
          b.k = 0;
          if (r() < 0.4) b.d = floor(r() * 4);
          for (
            let g = 0;
            g < 4 && (b.x + D[b.d][0] < 0 || b.x + D[b.d][0] >= nx || b.y + D[b.d][1] < 0 || b.y + D[b.d][1] >= ny);
            g++
          )
            b.d = (b.d + 1) % 4;
        }
        const [dx, dy] = D[b.d],
          k = inout(b.k),
          a = (k * PI) / 2;
        cube(
          c,
          ox + (b.x + 0.5 + dx * k) * s,
          oy + (b.y + 0.5 + dy * k) * s - sin(a * 2) * s * 0.15,
          s * 0.46,
          dx * a,
          -dy * a,
          ['#7fd0df', '#2b6cf0', '#c9f4fb'],
        );
      });
    };
  },
);
