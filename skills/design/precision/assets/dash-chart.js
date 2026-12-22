// A column chart you can count: one dash is one real item.
// dashChart(svg, [{ label: 'Mon', value: 3 }, { label: 'now', value: 23 }], { unit: 'mentions' });
// The last column is lit unless you pass `highlight` (an index).
// Past about 40 in a column, one dash stands for several. The chart then prints what a dash is worth.
export function dashChart(svg, data, options = {}) {
  const { highlight = data.length - 1, unit = 'items', most = 40, dim = '#7f7d76', ink = '#f1efe8', soft = '#a3a199' } = options;
  const NS = 'http://www.w3.org/2000/svg';
  const add = (name, attrs, text, parent = svg) => {
    const el = document.createElementNS(NS, name);
    for (const key in attrs) el.setAttribute(key, attrs[key]);
    if (text !== undefined) el.textContent = text;
    parent.append(el);
    return el;
  };
  const max = Math.max(1, ...data.map((d) => d.value));
  const worth = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 50000, 100000, 1000000].find((w) => max / w <= most) ?? Math.ceil(max / most);

  function draw() {
    const W = svg.clientWidth, H = svg.clientHeight;
    if (!W || !H) return;
    svg.replaceChildren();
    const floor = H - 26, head = worth > 1 ? 44 : 24, col = W / data.length;
    const pitch = Math.min(6.2, (floor - 6 - head) / Math.ceil(max / worth)), bar = Math.min(col * 0.64, 26);
    const font = { 'text-anchor': 'middle', 'font-family': 'var(--mono, monospace)', 'font-size': 13 };
    if (worth > 1) add('text', { ...font, 'text-anchor': 'start', x: 0, y: 14, fill: soft }, `1 dash = ${worth.toLocaleString()} ${unit}`);
    add('path', { d: `M0 ${floor + 0.5}H${W}`, stroke: '#ffffff4d' });
    data.forEach((d, i) => {
      const x = col * (i + 0.5), on = i === highlight, count = d.value > 0 ? Math.max(1, Math.round(d.value / worth)) : 0;
      const group = add('g', {});
      add('title', {}, `${d.label}: ${d.value.toLocaleString()} ${unit}`, group);
      add('rect', { x: col * i, y: 0, width: col, height: floor, fill: 'transparent' }, undefined, group);
      for (let k = 0; k < count; k++) add('rect', { x: x - bar / 2, y: floor - 6 - k * pitch, width: bar, height: pitch * 0.65, style: `fill:${on ? 'var(--accent, #9be7f5)' : dim}` }, undefined, group);
      const value = add('text', { ...font, x, y: floor - 12 - count * pitch, fill: ink }, d.value.toLocaleString(), group);
      if (!on) {
        value.style.opacity = 0;
        group.addEventListener('pointerenter', () => (value.style.opacity = 1));
        group.addEventListener('pointerleave', () => (value.style.opacity = 0));
      }
      add('text', { ...font, x, y: H - 6, fill: on ? ink : soft }, d.label);
    });
  }
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', `${unit}: ` + data.map((d) => `${d.label} ${d.value}`).join(', '));
  const watch = new ResizeObserver(draw);
  watch.observe(svg);
  draw();
  return { resize: draw, destroy() { watch.disconnect(); svg.replaceChildren(); } };
}
