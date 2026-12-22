// Stacked wordmark. One layer is one release. The stack is everything shipped so far.
import { visual, min, floor, span, mix, setFont } from '../kit.js';

export default visual(
  {
    name: 'Stacked wordmark',
    one: 'One layer is one release. The stack is everything shipped so far.',
    still: 2,
    data: { word: 'build', layers: 30 },
  },
  (W, H, o) => {
    const size = min(H * 0.62, (W * 1.65) / o.word.length),
      ramps = [
        ['#0a6d3a', '#25d3c8'],
        ['#5b2a8f', '#e23b30'],
        ['#d05a10', '#ffd83d'],
        ['#1b4bd6', '#42c4ff'],
      ];
    let dx = 0.5,
      dy = -1,
      a = 0;
    return (c, t, m) => {
      dx += ((m.x / W - 0.5) * 1.5 - dx) * 0.06;
      dy += (-(1.15 - m.y / H) - dy) * 0.06;
      a = floor(t / 4) % 4;
      const k = span(t % 4, 3.2, 4),
        [p, q] = ramps[a],
        [e, f] = ramps[(a + 1) % 4],
        N = o.layers;
      for (let i = 0; i < N; i++) {
        const u = i / (N - 1),
          x = W / 2 + (i - N * 0.4) * dx * size * 0.022,
          y = H * 0.72 + i * dy * size * 0.021;
        setFont(c, 'geist', size, 900);
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillStyle = k < u ? mix(p, q, u) : mix(e, f, u);
        c.lineWidth = i === N - 1 ? 3 : 2;
        c.strokeStyle = '#0c0c0c';
        c.strokeText(o.word, x, y);
        c.fillText(o.word, x, y);
      }
    };
  },
);
