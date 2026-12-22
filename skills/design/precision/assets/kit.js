// The drawing kit shared by every visual in this skill.
export const { sin, cos, min, max, abs, floor, ceil, hypot, PI, round, sqrt, atan2, exp } = Math;
export const TAU = PI * 2;
export const clamp = (v, a = 0, b = 1) => min(b, max(a, v));
export const lerp = (a, b, k) => a + (b - a) * k;
export const span = (v, a, b) => clamp((v - a) / (b - a));
export const out = x => 1 - (1 - x) ** 3;
export const inout = x => x * x * (3 - 2 * x);
export const over = x => 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2; // lands with a little bounce
export const rand = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
export const each = (n, f) => Array.from({ length: n }, (_, i) => f(i));
export const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export const mix = (a, b, k) => {
  const p = hex(a),
    q = hex(b);
  return `rgb(${p.map((v, i) => round(lerp(v, q[i], k))).join()})`;
};

export const FONT = {
  serif: '"Roboto Serif",Georgia,serif',
  sans: '"Instrument Sans",system-ui,sans-serif',
  geist: '"Geist",system-ui,sans-serif',
  mono: '"Geist Mono",ui-monospace,monospace',
  dots: '"Doto","Geist Mono",monospace',
  wide: '"Unbounded",sans-serif',
  onest: '"Onest",system-ui,sans-serif',
  hand: '"Architects Daughter",cursive',
};
export const setFont = (c, f, size, w = 400) => {
  c.font = `${w} ${f === 'serif' ? 'ultra-condensed ' : ''}${size}px ${FONT[f]}`;
  c.letterSpacing = f === 'serif' || f === 'wide' ? `${-size * 0.035}px` : '0px';
};
export const text = (c, s, x, y, size, fill, f = 'sans', align = 'left', w = 400) => {
  setFont(c, f, size, w);
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillStyle = fill;
  c.fillText(s, x, y);
};
export const dot = (c, x, y, r, fill, stroke, w = 1) => {
  c.beginPath();
  c.arc(x, y, max(0, r), 0, TAU);
  if (fill) {
    c.fillStyle = fill;
    c.fill();
  }
  if (stroke) {
    c.strokeStyle = stroke;
    c.lineWidth = w;
    c.stroke();
  }
};
export const oval = (c, x, y, a, b, r, fill) => {
  c.beginPath();
  c.ellipse(x, y, max(0, a), max(0, b), r, 0, TAU);
  c.fillStyle = fill;
  c.fill();
};
export const box = (c, x, y, w, h, r, fill, stroke, lw = 1) => {
  c.beginPath();
  c.roundRect(x, y, max(0, w), max(0, h), r);
  if (fill) {
    c.fillStyle = fill;
    c.fill();
  }
  if (stroke) {
    c.strokeStyle = stroke;
    c.lineWidth = lw;
    c.stroke();
  }
};
export const path = (c, p, stroke, lw = 1, fill, close) => {
  c.beginPath();
  p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  if (close) c.closePath();
  if (fill) {
    c.fillStyle = fill;
    c.fill();
  }
  if (stroke) {
    c.strokeStyle = stroke;
    c.lineWidth = lw;
    c.stroke();
  }
};
export const at = (c, x, y, rot, scale, f) => {
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  c.scale(scale, scale);
  f();
  c.restore();
};

// A line from a to b with one clean loop that starts and ends at c. u runs from 0 to 1.
export const loopLine = (u, a, c, b, r, drift) => {
  const curve = (p, q, k) => {
    const i = 1 - k,
      x1 = lerp(p[0], q[0], 0.5),
      w = [i ** 3, 3 * i * i * k, 3 * i * k * k, k ** 3];
    return [w[0] * p[0] + (w[1] + w[2]) * x1 + w[3] * q[0], w[0] * p[1] + w[1] * p[1] + w[2] * q[1] + w[3] * q[1]];
  };
  if (u < 0.32) return curve(a, c, u / 0.32);
  if (u > 0.7) return curve([c[0] + drift, c[1]], b, (u - 0.7) / 0.3);
  const k = ((u - 0.32) / 0.38) * TAU;
  return [c[0] + sin(k) * r + (drift * k) / TAU, c[1] - r * (1 - cos(k))];
};

// Round bodies that fall, bump into each other and get pushed by the pointer.
export function bump(list, W, H, m, dt, o = {}) {
  const g = o.g ?? 900,
    L = o.left ?? 0,
    R = o.right ?? W,
    push = o.push ?? 0;
  for (const b of list) {
    if (b.wait > 0) {
      b.wait -= dt;
      continue;
    }
    b.vy += g * dt;
    b.vx *= 0.995;
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.a = (b.a || 0) + (b.va || 0) * dt;
    b.va = (b.va || 0) * 0.985;
    const dx = b.x - m.x,
      dy = b.y - m.y,
      d = hypot(dx, dy) || 1;
    if (push && d < push) {
      const f = (1 - d / push) * 2600 * dt;
      b.vx += (dx / d) * f;
      b.vy += (dy / d) * f - 14;
      b.va += (dx / d) * 0.4;
    }
  }
  for (let k = 0; k < 4; k++) {
    for (let i = 0; i < list.length; i++)
      for (let j = i + 1; j < list.length; j++) {
        const p = list[i],
          q = list[j];
        if (p.wait > 0 || q.wait > 0) continue;
        const dx = q.x - p.x,
          dy = q.y - p.y,
          d = hypot(dx, dy) || 0.01,
          r = p.r + q.r;
        if (d < r) {
          const s = (r - d) / d / 2,
            v = ((q.vx - p.vx) * dx + (q.vy - p.vy) * dy) / d;
          p.x -= dx * s;
          p.y -= dy * s;
          q.x += dx * s;
          q.y += dy * s;
          if (v < 0) {
            const e = (v / d) * 0.55;
            p.vx += dx * e;
            p.vy += dy * e;
            q.vx -= dx * e;
            q.vy -= dy * e;
          }
        }
      }
    for (const b of list) {
      if (b.x < L + b.r) {
        b.x = L + b.r;
        b.vx = abs(b.vx) * 0.4;
      }
      if (b.x > R - b.r) {
        b.x = R - b.r;
        b.vx = -abs(b.vx) * 0.4;
      }
      if (b.y > H - b.r) {
        b.y = H - b.r;
        b.vy *= -0.25;
        b.vx *= 0.96;
        b.va = (b.vx / b.r) * 0.8;
      }
    }
  }
}

// Colours and lettering for this style. Change a colour here and every visual follows.
export const bg = '#121212',
  roof = '#1a1a1a',
  ink = '#f1efe8',
  grey = '#a3a199',
  faint = '#f1efe82e',
  thin = '#f1efe866',
  ice = '#9be7f5',
  lime = '#c9f26b',
  amber = '#ffab6b',
  deep = '#3f7f8e';
export const lab = (c, s, x, y, U, col = grey, al = 'left') =>
  text(c, s, x, y, max(12, U * 0.042), col, 'mono', al, 500);
export const num = (c, s, x, y, size, col = ink, al = 'left') => text(c, s, x, y, size, col, 'dots', al, 700);
export const iso =
  (ox, oy, s) =>
  (x, y, z = 0) => [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z * s];
export const block = (c, q, x, y, z, w, d, h, line, top = roof, left = bg, right = bg) => {
  path(c, [q(x, y + d, z + h), q(x + w, y + d, z + h), q(x + w, y + d, z), q(x, y + d, z)], line, 1, left, 1);
  path(c, [q(x + w, y, z + h), q(x + w, y + d, z + h), q(x + w, y + d, z), q(x + w, y, z)], line, 1, right, 1);
  path(c, [q(x, y, z + h), q(x + w, y, z + h), q(x + w, y + d, z + h), q(x, y + d, z + h)], line, 1, top, 1);
};
export const spin = ([x, y, z], a, b, g = 0) => {
  let u = x * cos(a) + z * sin(a),
    w = -x * sin(a) + z * cos(a),
    v = y * cos(b) - w * sin(b);
  w = y * sin(b) + w * cos(b);
  return [u * cos(g) - v * sin(g), u * sin(g) + v * cos(g), w];
};
export const F = [
  [
    [-1, -1, 1],
    [1, -1, 1],
    [1, 1, 1],
    [-1, 1, 1],
  ],
  [
    [1, -1, -1],
    [-1, -1, -1],
    [-1, 1, -1],
    [1, 1, -1],
  ],
  [
    [-1, -1, -1],
    [1, -1, -1],
    [1, -1, 1],
    [-1, -1, 1],
  ],
  [
    [-1, 1, 1],
    [1, 1, 1],
    [1, 1, -1],
    [-1, 1, -1],
  ],
  [
    [1, -1, 1],
    [1, -1, -1],
    [1, 1, -1],
    [1, 1, 1],
  ],
  [
    [-1, -1, -1],
    [-1, -1, 1],
    [-1, 1, 1],
    [-1, 1, -1],
  ],
];
export const cube = (c, x, y, s, a, b, cols) =>
  F.forEach((f, i) => {
    const p = f.map(q => spin(q, a, b)),
      n = p.reduce((e, q) => e + q[2], 0) / 4;
    if (n > 0.02)
      path(
        c,
        p.map(q => [x + q[0] * s, y + q[1] * s]),
        cols[3] || null,
        1,
        cols[floor(i / 2)],
        1,
      );
  });

// visual(about, make) returns a function you call as: const v = name(host, data, { label });
// host needs a size (for example aspect-ratio: 4 / 3). data replaces the sample values.
// Pass once: true for a chart of real data: it plays its entrance, then stays and still answers the pointer.
// v.set(data) shows new values, v.pause(true) stops the motion, v.stop() removes it.
export const visual =
  (about, make) =>
  (host, data = {}, { label = `${about.name}. ${about.one}`, once = false } = {}) => {
    const cv = document.createElement('canvas'),
      c = cv.getContext('2d'),
      m = { x: 0, y: 0, on: false, down: false, clicks: 0 };
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    let o = { ...about.data, ...data },
      W = 0,
      H = 0,
      draw = null,
      t = 0,
      last = 0,
      raf = 0,
      seen = false,
      held = false,
      posed = false;
    const end = () => (typeof about.still === 'function' ? about.still(o) : about.still); // the second when everything has arrived
    cv.setAttribute('role', 'img');
    cv.setAttribute('aria-label', label);
    cv.style.cssText = 'display:block;width:100%;height:100%;touch-action:pan-y';
    host.append(cv);
    const step = dt => {
      t = once ? min(t + dt, end()) : t + dt;
      if (!m.on) {
        m.x = W * (0.5 + 0.33 * sin(t * 0.7));
        m.y = H * (0.52 + 0.26 * sin(t * 1.1 + 1));
      }
      c.save();
      c.clearRect(0, 0, W, H);
      c.lineCap = c.lineJoin = 'round';
      draw(c, t, m, dt);
      c.restore();
    };
    // Reduced motion: run quietly to a complete moment and hold it there.
    const pose = () => {
      if (posed) return step(0);
      posed = true;
      t = 0;
      for (let i = 0; i < end() * 60; i++) step(1 / 60);
    };
    const loop = now => {
      raf = 0;
      if (!seen || held || calm.matches) return;
      step(clamp((now - last) / 1000, 0, 0.04));
      last = now;
      raf = requestAnimationFrame(loop);
    };
    const wake = () => {
      if (!draw || !seen) return;
      if (calm.matches) pose();
      else if (held) step(0);
      else if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };
    const build = () => {
      if (!W) return;
      draw = make(W, H, o);
      posed = false;
      wake();
    };
    const size = () => {
      const w = host.clientWidth,
        h = host.clientHeight;
      if (!w || !h || (w === W && h === H)) return;
      W = w;
      H = h;
      const d = min(2, devicePixelRatio || 1);
      cv.width = W * d;
      cv.height = H * d;
      c.setTransform(d, 0, 0, d, 0, 0);
      build();
    };
    const still = () => {
      if (draw && (held || calm.matches)) step(0);
    };
    const spot = e => {
      const r = cv.getBoundingClientRect();
      m.x = ((e.clientX - r.left) * W) / r.width;
      m.y = ((e.clientY - r.top) * H) / r.height;
      m.on = true;
    };
    const away = () => {
      m.on = m.down = false;
    };
    cv.addEventListener('pointermove', e => {
      spot(e);
      still();
    });
    cv.addEventListener('pointerdown', e => {
      spot(e);
      m.down = true;
      m.clicks++;
      still();
    });
    cv.addEventListener('pointerup', () => {
      m.down = false;
    });
    cv.addEventListener('pointerleave', away);
    cv.addEventListener('pointercancel', away);
    const ro = new ResizeObserver(size),
      io = new IntersectionObserver(
        e => {
          seen = e.at(-1).isIntersecting;
          wake();
        },
        { rootMargin: '60px' },
      );
    ro.observe(host);
    io.observe(host);
    calm.addEventListener('change', wake);
    document.fonts?.ready.then(still);
    return {
      set(next, name) {
        o = { ...o, ...next };
        t = 0;
        if (name) cv.setAttribute('aria-label', name);
        build();
      },
      pause(on = true) {
        held = on;
        wake();
      },
      stop() {
        ro.disconnect();
        io.disconnect();
        calm.removeEventListener('change', wake);
        cancelAnimationFrame(raf);
        seen = false;
        cv.remove();
      },
    };
  };
