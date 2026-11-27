// StatNusa — pembuat grafik SVG (tanpa pustaka, tanpa jaringan).
// Semua grafik digambar dari data di data.js.

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function fmtNum(v) {
  return String(v).replace('.', ',');
}

// Grafik batang horizontal: data = [[label, nilai], ...]
export function barChart(data, opts = {}) {
  const { width = 640, barH = 26, gap = 8, color = '#8b1e2d', unit = '' } = opts;
  const max = Math.max(...data.map((d) => d[1]));
  const labelW = 150;
  const valueW = 64;
  const plotW = width - labelW - valueW;
  const height = data.length * (barH + gap) + 8;
  let rows = '';
  data.forEach(([label, value], i) => {
    const y = 8 + i * (barH + gap);
    const w = Math.max(2, (value / max) * plotW);
    rows += `<text x="0" y="${y + barH / 2 + 4}" class="chart-label">${esc(label)}</text>`
      + `<rect x="${labelW}" y="${y}" width="${w}" height="${barH}" rx="3" fill="${color}"/>`
      + `<text x="${labelW + w + 8}" y="${y + barH / 2 + 4}" class="chart-value">${fmtNum(value)}${unit}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik batang">${rows}</svg>`;
}

// Grafik garis dengan titik: data = [[tahun, nilai], ...]
export function lineChart(data, opts = {}) {
  const { width = 640, height = 260, color = '#8b1e2d', unit = '%' } = opts;
  const padL = 44, padR = 16, padT = 18, padB = 28;
  const xs = data.map((d) => d[0]);
  const ys = data.map((d) => d[1]);
  let min = Math.min(...ys), max = Math.max(...ys);
  if (min > 0) min = 0;
  // Beri ruang di atas dan di bawah data agar titik terendah (mis. -2,07%
  // pada 2020) dan titik tertinggi beserta label nilainya muat di dalam
  // plot, bukan di tepi atau di luarnya.
  const pad = ((max - min) || 1) * 0.12;
  min -= pad;
  max += pad;
  const span = max - min;
  const x = (i) => padL + (i * (width - padL - padR)) / (data.length - 1);
  const y = (v) => padT + ((max - v) / span) * (height - padT - padB);
  const zeroY = y(0);
  let grid = '';
  for (let g = 0; g <= 4; g++) {
    const gv = min + (span * g) / 4;
    const gy = y(gv);
    grid += `<line x1="${padL}" y1="${gy}" x2="${width - padR}" y2="${gy}" class="chart-grid"/>`
      + `<text x="${padL - 6}" y="${gy + 4}" class="chart-axis" text-anchor="end">${fmtNum(Math.round(gv * 100) / 100)}</text>`;
  }
  const pts = data.map((d, i) => `${x(i).toFixed(1)},${y(d[1]).toFixed(1)}`).join(' ');
  let dots = '';
  data.forEach((d, i) => {
    // Label nilai: titik pertama diratakan ke kanan dari titiknya (agar tidak
    // menabrak label sumbu di kiri), titik terakhir diratakan ke kiri
    // (agar tidak terpotong tepi kanan), sisanya di tengah.
    const anchor = i === 0 ? 'start' : (i === data.length - 1 ? 'end' : 'middle');
    const lx = i === 0 ? x(i) + 8 : (i === data.length - 1 ? x(i) - 8 : x(i));
    dots += `<circle cx="${x(i)}" cy="${y(d[1])}" r="4" fill="${color}"/>`
      + `<text x="${lx}" y="${y(d[1]) - 9}" class="chart-value" text-anchor="${anchor}">${fmtNum(d[1])}</text>`
      + `<text x="${x(i)}" y="${height - 8}" class="chart-axis" text-anchor="middle">${d[0]}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik garis">`
    + grid
    + `<line x1="${padL}" y1="${zeroY}" x2="${width - padR}" y2="${zeroY}" class="chart-zero"/>`
    + `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>`
    + dots + `</svg>`;
}

// Donat: data = [{label, value, color}]
export function donutChart(parts, opts = {}) {
  const { size = 220, hole = 0.62 } = opts;
  const total = parts.reduce((s, p) => s + p.value, 0);
  const cx = size / 2, cy = size / 2, r = size / 2 - 6;
  let a0 = -Math.PI / 2;
  let slices = '';
  parts.forEach((p) => {
    const frac = p.value / total;
    const a1 = a0 + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    slices += `<path d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${p.color}"/>`;
    a0 = a1;
  });
  const hr = r * hole;
  slices += `<circle cx="${cx}" cy="${cy}" r="${hr}" fill="#ffffff"/>`;
  let legend = '';
  parts.forEach((p) => {
    legend += `<li><span class="swatch" style="background:${p.color}"></span>${esc(p.label)} — <strong>${fmtNum(p.value)}%</strong></li>`;
  });
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Grafik donat">${slices}</svg>`
    + `<ul class="donut-legend">${legend}</ul></div>`;
}
