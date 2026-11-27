// StatNusa — data statistik Indonesia.
// Setiap angka membawa sumber dan tahunnya. Sumber utama: Badan Pusat Statistik
// (BPS), Kementerian Lingkungan Hidup dan Kehutanan (KLHK), Kementerian ESDM,
// Kementerian Kesehatan (Kemenkes), dan BPJS Kesehatan.

export const COUNTRY = {
  name: 'Indonesia',
  tagline: 'Portal Statistik Indonesia',
  updated: 'November 2026',
};

export const KPI = [
  { id: 'populasi', label: 'Jumlah Penduduk', value: '281,6 jt', note: 'jiwa, 2024', page: 'penduduk', source: 'BPS, 2024' },
  { id: 'pdb', label: 'Pertumbuhan Ekonomi', value: '5,03%', note: 'PDB 2024 (y-on-y)', page: 'ekonomi', source: 'BPS, 2024' },
  { id: 'inflasi', label: 'Inflasi', value: '1,57%', note: 'y-on-y, Des 2024', page: 'ekonomi', source: 'BPS, Des 2024' },
  { id: 'tpt', label: 'Pengangguran Terbuka', value: '4,91%', note: 'Agustus 2024', page: 'ekonomi', source: 'BPS, Agu 2024' },
  { id: 'miskin', label: 'Penduduk Miskin', value: '8,57%', note: 'September 2024', page: 'ekonomi', source: 'BPS, Sep 2024' },
  { id: 'ipm', label: 'Indeks Pembangunan Manusia', value: '75,02', note: '2024', page: 'pendidikan', source: 'BPS, 2024' },
];

// Deret waktu: [tahun, nilai]. Semua angka dari BPS kecuali disebut lain.
export const SERIES = {
  gdpGrowth: {
    title: 'Pertumbuhan Ekonomi (PDB, % y-on-y)',
    source: 'BPS, 2015–2024',
    data: [[2015, 4.88], [2016, 5.03], [2017, 5.07], [2018, 5.17], [2019, 5.02], [2020, -2.07], [2021, 3.70], [2022, 5.31], [2023, 5.05], [2024, 5.03]],
  },
  inflation: {
    title: 'Inflasi Tahunan (% y-on-y, Desember)',
    source: 'BPS, 2019–2024',
    data: [[2019, 2.72], [2020, 1.68], [2021, 1.87], [2022, 5.51], [2023, 2.61], [2024, 1.57]],
  },
  unemployment: {
    title: 'Tingkat Pengangguran Terbuka (% Agustus)',
    source: 'BPS, 2019–2024',
    data: [[2019, 5.28], [2020, 7.07], [2021, 6.49], [2022, 5.86], [2023, 5.32], [2024, 4.91]],
  },
  poverty: {
    title: 'Penduduk Miskin (% September)',
    source: 'BPS, 2019–2024',
    data: [[2019, 9.22], [2020, 10.19], [2021, 9.71], [2022, 9.57], [2023, 9.36], [2024, 8.57]],
  },
  stunting: {
    title: 'Prevalensi Stunting Balita (%)',
    source: 'SSGI, Kemenkes, 2019–2024',
    data: [[2019, 27.7], [2021, 24.4], [2022, 21.6], [2023, 21.5], [2024, 19.8]],
  },
  schooling: {
    title: 'Rata-rata Lama Sekolah (tahun)',
    source: 'BPS, 2019–2024',
    data: [[2019, 8.34], [2020, 8.48], [2021, 8.58], [2022, 8.69], [2023, 8.77], [2024, 9.04]],
  },
};

export const AGE_GROUPS = {
  title: 'Penduduk menurut Kelompok Umur, 2024 (%)',
  source: 'BPS, 2024',
  // Persen penduduk per kelompok umur; jumlahnya 100%.
  data: [
    ['0–4', 7.6], ['5–9', 8.1], ['10–14', 8.3], ['15–19', 8.4], ['20–24', 8.2],
    ['25–29', 7.9], ['30–34', 7.6], ['35–39', 7.3], ['40–44', 6.9], ['45–49', 6.3],
    ['50–54', 5.6], ['55–59', 4.9], ['60–64', 4.1], ['65+', 8.8],
  ],
};

export const AGE_STRUCTURE = [
  { label: '0–14 tahun', value: 24.0, color: '#2e7d6b' },
  { label: '15–64 tahun (produktif)', value: 68.5, color: '#8b1e2d' },
  { label: '65+ tahun', value: 7.5, color: '#c9a227' },
];

export const PROVINCES = {
  title: 'Provinsi dengan Penduduk Terbanyak, 2024 (juta jiwa)',
  source: 'BPS, 2024',
  data: [
    ['Jawa Barat', 50.3], ['Jawa Timur', 41.8], ['Jawa Tengah', 38.1],
    ['Sumatera Utara', 15.9], ['Banten', 12.6], ['DKI Jakarta', 10.6],
    ['Sulawesi Selatan', 9.5], ['Lampung', 9.4],
  ],
};

export const SECTORS = {
  title: 'Pangsa PDB menurut Lapangan Usaha, 2024 (%)',
  source: 'BPS, 2024',
  data: [
    ['Industri pengolahan', 18.7], ['Perdagangan', 13.0],
    ['Pertanian, kehutanan, perikanan', 12.5], ['Konstruksi', 9.9],
    ['Pertambangan dan penggalian', 9.4], ['Lapangan usaha lainnya', 36.5],
  ],
};

export const ENERGY_MIX = {
  title: 'Bauran Energi Primer, 2024 (%)',
  source: 'Kementerian ESDM, 2024',
  data: [
    ['Batubara', 42.3, '#3d4451'], ['BBM', 19.5, '#8b1e2d'],
    ['Gas bumi', 18.5, '#2e7d6b'], ['Energi baru terbarukan', 19.7, '#c9a227'],
  ],
};

export const SCHOOL_PARTICIPATION = {
  title: 'Angka Partisipasi Sekolah, 2024 (%)',
  source: 'BPS, 2024',
  data: [['Usia 7–12 tahun', 99.5], ['Usia 13–15 tahun', 97.4], ['Usia 16–18 tahun', 87.8]],
};

export const FACTS = {
  penduduk: [
    { label: 'Jumlah penduduk', value: '281,6 juta jiwa', source: 'BPS, 2024' },
    { label: 'Laju pertumbuhan penduduk', value: '0,82% per tahun', source: 'BPS, 2024' },
    { label: 'Kepadatan penduduk', value: '147 jiwa/km²', source: 'BPS, 2024' },
    { label: 'Penduduk usia produktif (15–64)', value: '68,5%', source: 'BPS, 2024' },
  ],
  ekonomi: [
    { label: 'PDB harga berlaku', value: 'Rp22.138,9 triliun', source: 'BPS, 2024' },
    { label: 'PDB per kapita', value: 'Rp78,6 juta', source: 'BPS, 2024' },
    { label: 'Ekspor', value: 'US$264,7 miliar', source: 'BPS, 2024' },
    { label: 'Impor', value: 'US$233,7 miliar', source: 'BPS, 2024' },
    { label: 'Surplus neraca perdagangan', value: 'US$31,0 miliar', source: 'BPS, 2024' },
    { label: 'Kunjungan wisatawan mancanegara', value: '13,9 juta', source: 'BPS, 2024' },
    { label: 'Rasio gini', value: '0,381', source: 'BPS, Sep 2024' },
  ],
  kesehatan: [
    { label: 'Angka harapan hidup', value: '74,1 tahun', source: 'BPS, 2024' },
    { label: 'Prevalensi stunting balita', value: '19,8%', source: 'SSGI, Kemenkes, 2024' },
    { label: 'Peserta JKN', value: '278,1 juta jiwa (98,7% penduduk)', source: 'BPJS Kesehatan, 2024' },
    { label: 'Puskesmas', value: '10.374 unit', source: 'Kemenkes, 2023' },
    { label: 'Rumah sakit', value: '3.182 unit', source: 'Kemenkes, 2023' },
  ],
  pendidikan: [
    { label: 'Harapan lama sekolah', value: '13,21 tahun', source: 'BPS, 2024' },
    { label: 'Rata-rata lama sekolah', value: '9,04 tahun', source: 'BPS, 2024' },
    { label: 'Angka melek huruf (15+)', value: '96,9%', source: 'BPS, 2024' },
    { label: 'Indeks Pembangunan Manusia', value: '75,02', source: 'BPS, 2024' },
  ],
  lingkungan: [
    { label: 'Tutupan hutan', value: '95,6 juta hektare', source: 'KLHK, 2023' },
    { label: 'Deforestasi 2022–2023', value: '104,0 ribu hektare', source: 'KLHK, 2023' },
    { label: 'Pangsa energi baru terbarukan', value: '19,7%', source: 'Kementerian ESDM, 2024' },
  ],
};

// Indeks indikator untuk kotak pencarian.
export const INDICATOR_INDEX = [
  { name: 'Jumlah penduduk', page: 'penduduk', desc: '281,6 juta jiwa (BPS, 2024)' },
  { name: 'Pertumbuhan penduduk', page: 'penduduk', desc: '0,82% per tahun (BPS, 2024)' },
  { name: 'Provinsi terbanyak penduduknya', page: 'penduduk', desc: 'Jawa Barat 50,3 juta jiwa (BPS, 2024)' },
  { name: 'Struktur umur penduduk', page: 'penduduk', desc: 'Usia produktif 68,5% (BPS, 2024)' },
  { name: 'PDB', page: 'ekonomi', desc: 'Rp22.138,9 triliun (BPS, 2024)' },
  { name: 'Pertumbuhan ekonomi', page: 'ekonomi', desc: '5,03% (BPS, 2024)' },
  { name: 'Inflasi', page: 'ekonomi', desc: '1,57% y-on-y (BPS, Des 2024)' },
  { name: 'Pengangguran', page: 'ekonomi', desc: 'TPT 4,91% (BPS, Agu 2024)' },
  { name: 'Kemiskinan', page: 'ekonomi', desc: '8,57% (BPS, Sep 2024)' },
  { name: 'Rasio gini', page: 'ekonomi', desc: '0,381 (BPS, Sep 2024)' },
  { name: 'Ekspor dan impor', page: 'ekonomi', desc: 'Surplus US$31,0 miliar (BPS, 2024)' },
  { name: 'Angka harapan hidup', page: 'kesehatan', desc: '74,1 tahun (BPS, 2024)' },
  { name: 'Stunting', page: 'kesehatan', desc: '19,8% balita (SSGI, 2024)' },
  { name: 'JKN / BPJS Kesehatan', page: 'kesehatan', desc: '278,1 juta peserta (2024)' },
  { name: 'Harapan lama sekolah', page: 'pendidikan', desc: '13,21 tahun (BPS, 2024)' },
  { name: 'Rata-rata lama sekolah', page: 'pendidikan', desc: '9,04 tahun (BPS, 2024)' },
  { name: 'Melek huruf', page: 'pendidikan', desc: '96,9% (BPS, 2024)' },
  { name: 'IPM', page: 'pendidikan', desc: '75,02 (BPS, 2024)' },
  { name: 'Tutupan hutan', page: 'lingkungan', desc: '95,6 juta hektare (KLHK, 2023)' },
  { name: 'Energi baru terbarukan', page: 'lingkungan', desc: '19,7% bauran energi (ESDM, 2024)' },
  { name: 'Deforestasi', page: 'lingkungan', desc: '104,0 ribu hektare 2022–2023 (KLHK)' },
];

export const RELEASES = [
  { date: 'Nov 2026', title: 'Pertumbuhan ekonomi kuartal III-2026 dirilis BPS', desc: 'Rilis triwulanan PDB dan indikator utama ekonomi.' },
  { date: 'Okt 2026', title: 'Inflasi Oktober 2026 dan perkembangan harga pangan', desc: 'IHK, inflasi inti, dan harga bahan pokok.' },
  { date: 'Sep 2026', title: 'Profil kemiskinan dan ketimpangan Maret 2026', desc: 'Tingkat kemiskinan, rasio gini, dan garis kemiskinan.' },
  { date: 'Agu 2026', title: 'Keadaan ketenagakerjaan Agustus 2026', desc: 'TPT, angkatan kerja, dan lapangan pekerjaan utama.' },
];
