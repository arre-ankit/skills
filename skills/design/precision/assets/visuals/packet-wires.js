// Packet wires. One square on the wire is one request.
import {
  visual,
  min,
  floor,
  hypot,
  lerp,
  rand,
  mix,
  box,
  path,
  bg,
  ink,
  grey,
  thin,
  ice,
  lime,
  amber,
  lab,
} from '../kit.js';

export default visual(
  {
    name: 'Packet wires',
    one: 'One square on the wire is one request.',
    still: 5,
    data: {
      nodes: [
        ['You', 0.1, 0.5],
        ['Gate', 0.34, 0.5],
        ['Think', 0.6, 0.2],
        ['Store', 0.6, 0.5],
        ['Tools', 0.6, 0.8],
        ['Reply', 0.88, 0.5],
      ],
      wires: [
        [0, 1],
        [1, 2],
        [1, 3],
        [1, 4],
        [2, 5],
        [3, 5],
        [4, 5],
      ],
    },
  },
  (W, H, o) => {
    const U = min(W, H),
      N = o.nodes.map(([n, x, y]) => [n, W * x, H * y]),
      E = o.wires,
      exits = N.map((_, i) =>
        E.map((e, k) => [e, k])
          .filter(([e]) => e[0] === i)
          .map(([, k]) => k),
      ),
      bw = U * 0.2,
      bh = U * 0.125,
      count = N.map(() => 0),
      hot = N.map(() => 0),
      K = [],
      r = rand(2);
    let next = 0;
    const wire = ([a, b]) => {
        const p = N[a],
          q = N[b],
          x0 = p[1] + bw / 2,
          x1 = q[1] - bw / 2,
          mx = (x0 + x1) / 2;
        return [
          [x0, p[2]],
          [mx, p[2]],
          [mx, q[2]],
          [x1, q[2]],
        ];
      },
      pos = (w, u) => {
        const l = [0, 1, 2].map(i => hypot(w[i + 1][0] - w[i][0], w[i + 1][1] - w[i][1]));
        let d = u * (l[0] + l[1] + l[2]);
        for (let i = 0; i < 3; i++) {
          if (d <= l[i] || i === 2) {
            const k = l[i] ? min(1, d / l[i]) : 0;
            return [lerp(w[i][0], w[i + 1][0], k), lerp(w[i][1], w[i + 1][1], k)];
          }
          d -= l[i];
        }
      };
    return (c, t, m, dt) => {
      next -= dt;
      if (next < 0) {
        next = m.down ? 0.06 : 0.22 + r() * 0.25;
        K.push({ e: exits[0][floor(r() * exits[0].length)], u: 0, col: [ice, ice, amber, lime][floor(r() * 4)] });
      }
      E.forEach(e => path(c, wire(e), thin));
      for (let i = K.length - 1; i >= 0; i--) {
        const k = K[i];
        k.u += dt * 0.85;
        if (k.u >= 1) {
          const to = E[k.e][1];
          count[to]++;
          hot[to] = 1;
          if (!exits[to].length) {
            K.splice(i, 1);
            continue;
          }
          k.e = exits[to][floor(r() * exits[to].length)];
          k.u = 0;
        }
        const [x, y] = pos(wire(E[k.e]), k.u);
        c.fillStyle = k.col;
        c.fillRect(x - U * 0.014, y - U * 0.014, U * 0.028, U * 0.028);
      }
      N.forEach(([n, x, y], i) => {
        hot[i] *= 0.92;
        box(c, x - bw / 2, y - bh / 2, bw, bh, 0, bg, mix('#77756e', ice, hot[i]), 1.2);
        lab(c, n, x, y + 1, U, ink, 'center');
        if (i) lab(c, count[i], x, y + bh * 0.95, U, grey, 'center');
      });
    };
  },
);
