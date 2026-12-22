// Falling pile. One tile is one app, skill or customer. The pile is as big as the real number.
import { visual, min, floor, sqrt, rand, each, dot, box, path, at, bump, ink, blue, sky, white, big } from '../kit.js';

export default visual(
  {
    name: 'Falling pile',
    one: 'One tile is one app, skill or customer. The pile is as big as the real number.',
    still: 7,
    data: { lines: ['Works with', 'all {n} of your apps'], count: 41, images: [] },
  },
  (W, H, o) => {
    const U = min(W, H),
      r = rand(5),
      cols = [white, ink, sky, '#ff7a45', white, '#8d90f2'],
      s = min(U * 0.105, sqrt((W * H * 0.34) / o.count));
    const list = each(o.count, i => ({
      x: r() * W,
      y: -s - r() * H * 0.4,
      vx: (r() - 0.5) * 90,
      vy: 0,
      r: s * 0.54,
      a: r() * 6,
      va: (r() - 0.5) * 5,
      wait: i * 0.05,
      k: i % 6,
      g: floor(r() * 5),
    }));
    let hits = 0;
    return (c, t, m, dt) => {
      c.fillStyle = blue;
      c.fillRect(0, 0, W, H);
      o.lines.forEach((l, i) => big(c, l.replace('{n}', o.count), W * 0.07, H * (0.2 + i * 0.16), U * 0.15, white));
      if (m.clicks !== hits) {
        hits = m.clicks;
        list.forEach(b => {
          b.vy -= 380 + r() * 260;
          b.vx += (b.x - m.x) * 1.5;
        });
      }
      bump(list, W, H, m, dt, { push: m.on ? U * 0.24 : U * 0.13 });
      for (const b of list)
        at(c, b.x, b.y, b.a, 1, () => {
          const pic = o.images[list.indexOf(b) % (o.images.length || 1)];
          if (pic) {
            c.drawImage(pic, -s / 2, -s / 2, s, s);
            return;
          }
          const f = cols[b.k],
            n = b.k % 5 === 1 ? white : b.k ? ink : blue,
            h = s * 0.2;
          box(c, -s / 2, -s / 2, s, s, s * 0.24, f);
          c.fillStyle = n;
          if (b.g === 0) dot(c, 0, 0, h, n);
          if (b.g === 1) {
            c.fillRect(-h, -h * 0.1, h * 0.5, h * 1.1);
            c.fillRect(-h * 0.25, -h, h * 0.5, h * 2);
            c.fillRect(h * 0.5, -h * 0.5, h * 0.5, h * 1.5);
          }
          if (b.g === 2)
            path(
              c,
              [
                [-h, h],
                [0, -h],
                [h, h],
              ],
              null,
              1,
              n,
              1,
            );
          if (b.g === 3) dot(c, 0, 0, h * 0.85, null, n, h * 0.5);
          if (b.g === 4) {
            c.fillRect(-h * 0.25, -h, h * 0.5, h * 2);
            c.fillRect(-h, -h * 0.25, h * 2, h * 0.5);
          }
        });
    };
  },
);
