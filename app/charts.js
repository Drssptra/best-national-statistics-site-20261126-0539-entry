// Small SVG chart helpers for the site. No libraries, no network: every chart
// is drawn from the numbers in data.js and inlined into the page.

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const fmt = (n, d = 1) => Number(n).toFixed(d);

function axisLabels(min, max, steps = 4) {
  const out = [];
  for (let i = 0; i <= steps; i++) out.push(min + ((max - min) * i) / steps);
  return out;
}

// Line chart with dots, value labels on hover via <title>, and a filled area.
export function lineChart({ labels, values, unit = '', color = '#0e7c7b', height = 260, decimals = 1, area = true }) {
  const W = 640, H = height, PL = 52, PR = 14, PT = 16, PB = 30;
  const iw = W - PL - PR, ih = H - PT - PB;
  let min = Math.min(...values), max = Math.max(...values);
  const pad = (max - min) * 0.15 || 1;
  min -= pad; max += pad;
  const x = (i) => PL + (iw * i) / (values.length - 1);
  const y = (v) => PT + ih - ((v - min) / (max - min)) * ih;
  const pts = values.map((v, i) => `${fmt(x(i), 1)},${fmt(y(v), 1)}`).join(' ');
  const areaPath = `M ${fmt(x(0), 1)},${fmt(y(values[0]), 1)} ` +
    values.map((v, i) => `L ${fmt(x(i), 1)},${fmt(y(v), 1)}`).join(' ') +
    ` L ${fmt(x(values.length - 1), 1)},${fmt(PT + ih, 1)} L ${fmt(x(0), 1)},${fmt(PT + ih, 1)} Z`;
  const grid = axisLabels(min, max).map((v) => {
    const gy = y(v);
    return `<line x1="${PL}" y1="${fmt(gy, 1)}" x2="${W - PR}" y2="${fmt(gy, 1)}" stroke="#e3e0d8" stroke-width="1"/>` +
      `<text x="${PL - 8}" y="${fmt(gy + 4, 1)}" text-anchor="end" font-size="11" fill="#6b7280">${fmt(v, decimals)}</text>`;
  }).join('');
  const xlabels = labels.map((l, i) => {
    if (labels.length > 8 && i % 2 === 1) return '';
    return `<text x="${fmt(x(i), 1)}" y="${H - 8}" text-anchor="middle" font-size="11" fill="#6b7280">${esc(l)}</text>`;
  }).join('');
  const dots = values.map((v, i) =>
    `<circle cx="${fmt(x(i), 1)}" cy="${fmt(y(v), 1)}" r="3.5" fill="${color}"><title>${esc(labels[i])}: ${fmt(v, decimals)} ${esc(unit)}</title></circle>`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart" class="chart">${grid}` +
    (area ? `<path d="${areaPath}" fill="${color}" opacity="0.10"/>` : '') +
    `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>` +
    `${dots}${xlabels}</svg>`;
}

// Vertical bar chart. values: numbers; labels: strings; optional highlight index.
export function barChart({ labels, values, unit = '', color = '#0f2a43', highlight = -1, height = 260, decimals = 1, horizontal = false }) {
  const W = 640, H = height, PL = 52, PR = 14, PT = 16, PB = 30;
  const iw = W - PL - PR, ih = H - PT - PB;
  const max = Math.max(...values, 0) * 1.1;
  const min = Math.min(0, ...values) * 1.1;
  const y = (v) => PT + ih - ((v - min) / (max - min)) * ih;
  const bw = iw / values.length;
  const grid = axisLabels(min, max).map((v) => {
    const gy = y(v);
    return `<line x1="${PL}" y1="${fmt(gy, 1)}" x2="${W - PR}" y2="${fmt(gy, 1)}" stroke="#e3e0d8" stroke-width="1"/>` +
      `<text x="${PL - 8}" y="${fmt(gy + 4, 1)}" text-anchor="end" font-size="11" fill="#6b7280">${fmt(v, decimals)}</text>`;
  }).join('');
  const bars = values.map((v, i) => {
    const bx = PL + bw * i + bw * 0.18;
    const bw2 = bw * 0.64;
    const by = y(Math.max(v, 0));
    const bh = Math.abs(y(v) - y(0));
    const c = i === highlight ? '#0e7c7b' : color;
    return `<rect x="${fmt(bx, 1)}" y="${fmt(by, 1)}" width="${fmt(bw2, 1)}" height="${fmt(Math.max(bh, 1), 1)}" rx="3" fill="${c}"><title>${esc(labels[i])}: ${fmt(v, decimals)} ${esc(unit)}</title></rect>` +
      `<text x="${fmt(bx + bw2 / 2, 1)}" y="${H - 8}" text-anchor="middle" font-size="11" fill="#6b7280">${esc(labels[i])}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart" class="chart">${grid}${bars}</svg>`;
}

// Horizontal bars with labels on the left — good for regions and categories.
export function hbarChart({ rows, unit = '', color = '#0f2a43', decimals = 1, height = 300 }) {
  const W = 640, H = height, PL = 170, PR = 64, PT = 8, PB = 8;
  const iw = W - PL - PR;
  const max = Math.max(...rows.map((r) => r.value)) * 1.08;
  const rh = (H - PT - PB) / rows.length;
  const bars = rows.map((r, i) => {
    const y = PT + rh * i + rh * 0.18;
    const h = rh * 0.6;
    const w = (r.value / max) * iw;
    return `<text x="${PL - 10}" y="${fmt(y + h / 2 + 4, 1)}" text-anchor="end" font-size="12" fill="#1f2937">${esc(r.label)}</text>` +
      `<rect x="${PL}" y="${fmt(y, 1)}" width="${fmt(Math.max(w, 2), 1)}" height="${fmt(h, 1)}" rx="3" fill="${r.color || color}"><title>${esc(r.label)}: ${fmt(r.value, decimals)} ${esc(unit)}</title></rect>` +
      `<text x="${fmt(PL + w + 8, 1)}" y="${fmt(y + h / 2 + 4, 1)}" font-size="12" font-weight="600" fill="#0f2a43">${fmt(r.value, decimals)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Horizontal bar chart" class="chart">${bars}</svg>`;
}

// Donut chart with a centre label and a legend list beside it (built by caller).
export function donut({ slices, size = 260, centerTop = '', centerBottom = '' }) {
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, ir = r * 0.62;
  const total = slices.reduce((a, s) => a + s.value, 0);
  let a0 = -Math.PI / 2;
  const paths = slices.map((s) => {
    const a1 = a0 + (s.value / total) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + ir * Math.cos(a1), yi1 = cy + ir * Math.sin(a1);
    const xi0 = cx + ir * Math.cos(a0), yi0 = cy + ir * Math.sin(a0);
    const d = `M ${fmt(x0, 1)} ${fmt(y0, 1)} A ${r} ${r} 0 ${large} 1 ${fmt(x1, 1)} ${fmt(y1, 1)} L ${fmt(xi1, 1)} ${fmt(yi1, 1)} A ${ir} ${ir} 0 ${large} 0 ${fmt(xi0, 1)} ${fmt(yi0, 1)} Z`;
    a0 = a1;
    return `<path d="${d}" fill="${s.color}"><title>${esc(s.label)}: ${fmt(s.value, 1)}%</title></path>`;
  }).join('');
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Donut chart" class="donut">${paths}` +
    `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="20" font-weight="700" fill="#0f2a43">${esc(centerTop)}</text>` +
    `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="12" fill="#6b7280">${esc(centerBottom)}</text></svg>`;
}

// Population pyramid: male bars left, female bars right, age bands in the middle.
export function pyramid({ rows, height = 460 }) {
  const W = 640, H = height;
  const max = Math.max(...rows.flatMap((r) => [r.male, r.female]));
  const rh = (H - 34) / rows.length;
  const mid = W / 2;
  const bars = rows.map((r, i) => {
    const y = 8 + rh * i + 1;
    const h = rh - 2;
    const mw = (r.male / max) * (mid - 46);
    const fw = (r.female / max) * (mid - 46);
    return `<rect x="${fmt(mid - 40 - mw, 1)}" y="${fmt(y, 1)}" width="${fmt(mw, 1)}" height="${fmt(h, 1)}" fill="#0f2a43"><title>${esc(r.band)} men: ${r.male} thousand</title></rect>` +
      `<rect x="${fmt(mid + 40, 1)}" y="${fmt(y, 1)}" width="${fmt(fw, 1)}" height="${fmt(h, 1)}" fill="#0e7c7b"><title>${esc(r.band)} women: ${r.female} thousand</title></rect>` +
      `<text x="${mid}" y="${fmt(y + h / 2 + 4, 1)}" text-anchor="middle" font-size="10.5" fill="#374151">${esc(r.band)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Population pyramid" class="chart">` +
    `<text x="${fmt(mid - 40, 1)}" y="${H - 8}" text-anchor="end" font-size="12" font-weight="600" fill="#0f2a43">Men</text>` +
    `<text x="${fmt(mid + 40, 1)}" y="${H - 8}" font-size="12" font-weight="600" fill="#0e7c7b">Women</text>` +
    `<text x="${fmt(mid - 40 - (max / max) * (mid - 46), 1)}" y="${H - 8}" text-anchor="start" font-size="11" fill="#6b7280"></text>${bars}</svg>`;
}

// Tiny inline sparkline for table rows.
export function sparkline(values, color = '#0e7c7b') {
  const W = 90, H = 26;
  const min = Math.min(...values), max = Math.max(...values);
  const span = max - min || 1;
  const pts = values.map((v, i) => `${fmt((W * i) / (values.length - 1), 1)},${fmt(H - 3 - ((v - min) / span) * (H - 6), 1)}`).join(' ');
  return `<svg viewBox="0 0 ${W} ${H}" width="90" height="26" class="spark" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="${color}" stroke-width="1.8"/></svg>`;
}
