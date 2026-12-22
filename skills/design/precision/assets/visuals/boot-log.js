// Boot log. One line is one real step. One block is one part of the build.
import {
  visual,
  sin,
  min,
  max,
  floor,
  round,
  clamp,
  each,
  text,
  box,
  ink,
  grey,
  faint,
  ice,
  lime,
  num,
} from '../kit.js';

export default visual(
  {
    name: 'Boot log',
    one: 'One line is one real step. One block is one part of the build.',
    still: o => (o.lines.length - 1) * 1.35 + 2,
    data: {
      lines: [
        'read the project',
        'install 214 packages',
        'build 48 pages',
        'run 312 checks',
        'upload to 6 regions',
        'ready',
      ],
      progress: null,
    },
  },
  (W, H, o) => {
    const U = min(W, H),
      L = o.lines,
      end = L.length - 1,
      dur = end * 1.35,
      fs = max(12, U * 0.043),
      g = U / 9;
    return (c, t) => {
      const p = o.progress === null ? t % (dur + 3.2) : o.progress * dur;
      for (let x = W * 0.66; x < W; x += g)
        for (let y = 0; y < H; y += g) {
          const v = sin(x * 0.9 + y * 1.7 + floor(t * 1.6) * 2.1);
          c.strokeStyle = '#f1efe814';
          c.lineWidth = 1;
          c.strokeRect(x, y, g, g);
          if (v > 0.9 && p < dur) {
            c.fillStyle = ice + '22';
            c.fillRect(x + 1, y + 1, g - 2, g - 2);
          }
        }
      L.forEach((s, i) => {
        const k = p - i * 1.35;
        if (k < 0) return;
        const y = H * 0.16 + i * fs * 1.9,
          done = k > 1.25 || i === end,
          str = s.slice(0, floor(k * 34)),
          col = i === end ? lime : done ? grey : ink;
        text(c, `00:0${i}`, W * 0.06, y, fs, '#8f8d86', 'mono');
        text(c, str, W * 0.06 + fs * 4.2, y, fs, col, 'mono');
        if (!done && floor(t * 5) % 2) {
          c.fillStyle = ice;
          c.fillRect(W * 0.06 + fs * (4.5 + str.length * 0.6), y - fs * 0.5, fs * 0.55, fs);
        }
      });
      const n = 28,
        bw = (W * 0.88) / n,
        f = clamp(p / dur);
      each(n, i =>
        box(
          c,
          W * 0.06 + i * bw,
          H * 0.8,
          bw - 3,
          U * 0.06,
          0,
          i / n < f ? (f >= 1 ? lime : ice) : null,
          i / n < f ? null : faint,
        ),
      );
      num(c, `${round(f * 100)}%`, W * 0.94, H * 0.7, U * 0.11, f >= 1 ? lime : ink, 'right');
    };
  },
);
