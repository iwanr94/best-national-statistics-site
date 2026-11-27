// StatNusa — router dan perender halaman (tanpa pustaka, tanpa jaringan).
import {
  KPI, SERIES, AGE_GROUPS, AGE_STRUCTURE, PROVINCES, SECTORS,
  ENERGY_MIX, SCHOOL_PARTICIPATION, FACTS, INDICATOR_INDEX, RELEASES,
} from './data.js';
import { barChart, lineChart, donutChart } from './charts.js';

const app = document.getElementById('app');
const SECTOR_COLORS = ['#8b1e2d', '#2e7d6b', '#c9a227', '#5b6472', '#a34d5e', '#d8d3c3'];

function factRows(facts) {
  return facts.map((f) => `<tr><td>${f.label}</td><td class="value">${f.value}</td><td class="source">${f.source}</td></tr>`).join('');
}

function factTable(title, facts) {
  return `<section class="card"><h3>${title}</h3><p class="source">Setiap angka mencantumkan sumber dan tahunnya.</p>`
    + `<table class="fact-table"><thead><tr><th>Indikator</th><th>Nilai</th><th>Sumber</th></tr></thead>`
    + `<tbody>${factRows(facts)}</tbody></table></section>`;
}

function chartCard(title, source, svg) {
  return `<section class="card"><h3>${title}</h3><p class="source">Sumber: ${source}</p>${svg}</section>`;
}

function kpiGrid() {
  return `<div class="kpi-grid">` + KPI.map((k) => `
    <article class="kpi">
      <div class="kpi-label">${k.label}</div>
      <div class="kpi-value">${k.value}</div>
      <div class="kpi-note">${k.note}</div>
      <div class="kpi-source">Sumber: ${k.source} · <a href="#/${k.page}">Lihat detail</a></div>
    </article>`).join('') + `</div>`;
}

function searchBox() {
  return `<section class="card"><h3>Cari indikator</h3>
    <div class="search-box"><input id="search" type="search" placeholder="Misalnya: inflasi, stunting, penduduk…" aria-label="Cari indikator"></div>
    <ul class="search-results" id="search-results"></ul></section>`;
}

function bindSearch() {
  const input = document.getElementById('search');
  const results = document.getElementById('search-results');
  if (!input) return;
  const render = () => {
    const q = input.value.trim().toLowerCase();
    const hits = q ? INDICATOR_INDEX.filter((i) => (i.name + ' ' + i.desc).toLowerCase().includes(q)) : [];
    results.innerHTML = hits.length
      ? hits.map((h) => `<li><a href="#/${h.page}">${h.name}</a><p>${h.desc}</p></li>`).join('')
      : (q ? '<li><p>Tidak ada indikator yang cocok. Coba kata lain.</p></li>' : '');
  };
  input.addEventListener('input', render);
}

let gdpRange = 'all';
function gdpChartHtml() {
  const data = gdpRange === 'recent'
    ? SERIES.gdpGrowth.data.filter((d) => d[0] >= 2019)
    : SERIES.gdpGrowth.data;
  return lineChart(data, { color: '#8b1e2d' });
}

function renderBeranda() {
  app.innerHTML = `
    <h2>Indonesia dalam Angka</h2>
    <p class="lede">Enam angka utama, grafik, dan rilis terbaru — semua dari sumber resmi yang tercantum di setiap angka.</p>
    ${kpiGrid()}
    ${searchBox()}
    <section class="card"><h3>${SERIES.gdpGrowth.title}</h3><p class="source">Sumber: ${SERIES.gdpGrowth.source}</p>
      <div class="toggle-row" role="group" aria-label="Rentang tahun">
        <button data-range="all" class="${gdpRange === 'all' ? 'active' : ''}">2015–2024</button>
        <button data-range="recent" class="${gdpRange === 'recent' ? 'active' : ''}">2019–2024</button>
      </div>
      <div id="gdp-chart">${gdpChartHtml()}</div>
    </section>
    <div class="two-col">
      ${chartCard(PROVINCES.title, PROVINCES.source, barChart(PROVINCES.data.slice(0, 5), { unit: ' jt' }))}
      <section class="card"><h3>Rilis Terbaru</h3><p class="source">Jadwal rilis BPS dan kementerian terkait.</p>
        <ul class="release-list">${RELEASES.map((r) => `<li><span class="rel-date">${r.date}</span><h4>${r.title}</h4><p>${r.desc}</p></li>`).join('')}</ul>
      </section>
    </div>`;
  bindSearch();
  app.querySelectorAll('[data-range]').forEach((btn) => {
    btn.addEventListener('click', () => {
      gdpRange = btn.dataset.range;
      document.getElementById('gdp-chart').innerHTML = gdpChartHtml();
      app.querySelectorAll('[data-range]').forEach((b) => b.classList.toggle('active', b === btn));
    });
  });
}

let provinceSort = { key: 'value', dir: -1 };
function provinceTableHtml() {
  const rows = [...PROVINCES.data].sort((a, b) => {
    const cmp = provinceSort.key === 'name'
      ? a[0].localeCompare(b[0], 'id')
      : a[1] - b[1];
    return cmp * provinceSort.dir;
  });
  return `<table class="fact-table"><thead><tr>
      <th data-sort="name">Provinsi ${provinceSort.key === 'name' ? (provinceSort.dir === 1 ? '▲' : '▼') : ''}</th>
      <th data-sort="value">Penduduk (juta) ${provinceSort.key === 'value' ? (provinceSort.dir === 1 ? '▲' : '▼') : ''}</th>
      <th>Sumber</th></tr></thead>
    <tbody>${rows.map(([n, v]) => `<tr><td>${n}</td><td class="value">${String(v).replace('.', ',')}</td><td class="source">BPS, 2024</td></tr>`).join('')}</tbody></table>`;
}

function bindProvinceSort() {
  app.querySelectorAll('[data-sort]').forEach((th) => {
    th.addEventListener('click', () => {
      const key = th.dataset.sort;
      if (provinceSort.key === key) provinceSort.dir *= -1;
      else provinceSort = { key, dir: key === 'name' ? 1 : -1 };
      document.getElementById('province-table').innerHTML = provinceTableHtml();
      bindProvinceSort();
    });
  });
}

function renderPenduduk() {
  app.innerHTML = `
    <h2>Penduduk</h2>
    <p class="lede">Indonesia adalah negara berpenduduk terbesar keempat di dunia. Sebagian besar penduduk tinggal di Pulau Jawa.</p>
    ${factTable('Angka Pokok Kependudukan', FACTS.penduduk)}
    ${chartCard(AGE_GROUPS.title, AGE_GROUPS.source, barChart(AGE_GROUPS.data, { unit: '%' }))}
    <div class="two-col">
      <section class="card"><h3>Struktur Umur</h3><p class="source">Sumber: BPS, 2024</p>
        ${donutChart(AGE_STRUCTURE)}
        <p>Bonus demografi: 68,5% penduduk berada pada usia produktif (15–64 tahun).</p></section>
      <section class="card"><h3>${PROVINCES.title}</h3><p class="source">Sumber: ${PROVINCES.source}. Klik judul kolom untuk mengurutkan.</p>
        <div id="province-table">${provinceTableHtml()}</div></section>
    </div>`;
  bindProvinceSort();
}

function renderEkonomi() {
  const sectors = SECTORS.data.map(([label, value], i) => ({ label, value, color: SECTOR_COLORS[i % SECTOR_COLORS.length] }));
  app.innerHTML = `
    <h2>Ekonomi</h2>
    <p class="lede">Perekonomian Indonesia tumbuh 5,03% pada 2024, dengan inflasi yang terjaga di 1,57% dan pengangguran di bawah 5%.</p>
    ${factTable('Angka Pokok Ekonomi', FACTS.ekonomi)}
    ${chartCard(SERIES.gdpGrowth.title, SERIES.gdpGrowth.source, lineChart(SERIES.gdpGrowth.data))}
    <div class="two-col">
      ${chartCard(SERIES.inflation.title, SERIES.inflation.source, lineChart(SERIES.inflation.data, { color: '#2e7d6b' }))}
      ${chartCard(SERIES.unemployment.title, SERIES.unemployment.source, lineChart(SERIES.unemployment.data, { color: '#c9a227' }))}
    </div>
    <div class="two-col">
      ${chartCard(SERIES.poverty.title, SERIES.poverty.source, lineChart(SERIES.poverty.data, { color: '#5b6472' }))}
      <section class="card"><h3>${SECTORS.title}</h3><p class="source">Sumber: ${SECTORS.source}</p>${donutChart(sectors)}</section>
    </div>`;
}

function renderKesehatan() {
  app.innerHTML = `
    <h2>Kesehatan</h2>
    <p class="lede">Harapan hidup terus naik dan stunting terus turun — dari 27,7% pada 2019 menjadi 19,8% pada 2024.</p>
    ${factTable('Angka Pokok Kesehatan', FACTS.kesehatan)}
    ${chartCard(SERIES.stunting.title, SERIES.stunting.source, lineChart(SERIES.stunting.data, { color: '#2e7d6b' }))}
    <section class="card"><h3>Apa artinya?</h3>
      <p>Penurunan stunting sejalan dengan meluasnya cakupan Jaminan Kesehatan Nasional: 278,1 juta jiwa — 98,7% penduduk — sudah menjadi peserta JKN pada 2024 (BPJS Kesehatan). Puskesmas dan rumah sakit adalah ujung tombak layanan: 10.374 puskesmas dan 3.182 rumah sakit tercatat pada 2023 (Kemenkes).</p>
    </section>`;
}

function renderPendidikan() {
  app.innerHTML = `
    <h2>Pendidikan</h2>
    <p class="lede">Rata-rata lama sekolah naik menjadi 9,04 tahun pada 2024, dan Indeks Pembangunan Manusia mencapai 75,02.</p>
    ${factTable('Angka Pokok Pendidikan', FACTS.pendidikan)}
    <div class="two-col">
      ${chartCard(SERIES.schooling.title, SERIES.schooling.source, lineChart(SERIES.schooling.data, { color: '#8b1e2d' }))}
      ${chartCard(SCHOOL_PARTICIPATION.title, SCHOOL_PARTICIPATION.source, barChart(SCHOOL_PARTICIPATION.data, { unit: '%', color: '#2e7d6b' }))}
    </div>
    <section class="card"><h3>Membaca angka ini</h3>
      <p>Harapan lama sekolah 13,21 tahun berarti seorang anak usia 7 tahun pada 2024 diperkirakan dapat menjalani pendidikan selama 13,21 tahun. Angka partisipasi sekolah hampir merata di usia 7–12 tahun (99,5%), lalu menurun di jenjang menengah atas (87,8% pada usia 16–18 tahun) — di sinilah pekerjaan rumah pendidikan Indonesia berada.</p>
    </section>`;
}

function renderLingkungan() {
  const energy = ENERGY_MIX.data.map(([label, value, color]) => ({ label, value, color }));
  app.innerHTML = `
    <h2>Lingkungan</h2>
    <p class="lede">Indonesia menyimpan salah satu hutan tropis terluas di dunia — 95,6 juta hektare pada 2023 — sementara bauran energi baru terbarukan mencapai 19,7% pada 2024.</p>
    ${factTable('Angka Pokok Lingkungan', FACTS.lingkungan)}
    <section class="card"><h3>${ENERGY_MIX.title}</h3><p class="source">Sumber: ${ENERGY_MIX.source}</p>${donutChart(energy)}</section>
    <section class="card"><h3>Membaca angka ini</h3>
      <p>Deforestasi 2022–2023 tercatat 104,0 ribu hektare (KLHK) — masih perlu ditekan agar tutupan hutan 95,6 juta hektare tetap terjaga. Di sisi energi, batubara masih mendominasi bauran primer (42,3%), tetapi porsi energi baru terbarukan (19,7%) terus didorong naik oleh pemerintah.</p>
    </section>`;
}

function renderMetode() {
  app.innerHTML = `
    <h2>Metode &amp; Sumber</h2>
    <p class="lede">Setiap angka di StatNusa diambil dari publikasi resmi dan dicantumkan sumber beserta tahunnya di tempat angka itu tampil.</p>
    <section class="card"><h3>Sumber Data</h3>
      <table class="fact-table"><thead><tr><th>Lembaga</th><th>Data yang dipakai</th><th>Tahun</th></tr></thead><tbody>
        <tr><td>Badan Pusat Statistik (BPS)</td><td>Penduduk, PDB, inflasi, pengangguran, kemiskinan, gini, ekspor-impor, pariwisata, harapan hidup, pendidikan, IPM</td><td>2015–2024</td></tr>
        <tr><td>Survei Status Gizi Indonesia (SSGI), Kemenkes</td><td>Prevalensi stunting balita</td><td>2019–2024</td></tr>
        <tr><td>BPJS Kesehatan</td><td>Kepesertaan Jaminan Kesehatan Nasional</td><td>2024</td></tr>
        <tr><td>Kementerian Kesehatan</td><td>Jumlah puskesmas dan rumah sakit</td><td>2023</td></tr>
        <tr><td>KLHK</td><td>Tutupan hutan dan deforestasi</td><td>2023</td></tr>
        <tr><td>Kementerian ESDM</td><td>Bauran energi primer dan EBT</td><td>2024</td></tr>
      </tbody></table></section>
    <section class="card"><h3>Catatan Metode</h3>
      <p>Angka persen memakai koma desimal sesuai kaidah bahasa Indonesia. Deret waktu memakai angka yang dipublikasikan lembaga sumber; tahun yang tidak disurvei (misalnya stunting 2020) tidak ditampilkan. Grafik digambar dari data yang sama dengan angka di tabel — tidak ada angka yang hanya muncul di gambar.</p>
      <p>StatNusa bukan situs resmi pemerintah dan tidak berafiliasi dengan BPS atau kementerian mana pun.</p>
    </section>`;
}

const PAGES = {
  beranda: renderBeranda,
  penduduk: renderPenduduk,
  ekonomi: renderEkonomi,
  kesehatan: renderKesehatan,
  pendidikan: renderPendidikan,
  lingkungan: renderLingkungan,
  metode: renderMetode,
};

function route() {
  const page = (window.location.hash.replace(/^#\/?/, '') || 'beranda').split('/')[0];
  (PAGES[page] || PAGES.beranda)();
  document.querySelectorAll('.main-nav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.page === page || (page === 'beranda' && a.dataset.page === 'beranda'));
  });
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
