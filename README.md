# StatNusa — Portal Statistik Indonesia

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/iwanr94/best-national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/iwanr94/best-national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

StatNusa adalah portal statistik Indonesia yang dibuat mandiri: angka resmi
dengan sumber dan tahun yang tercantum di setiap angka — penduduk, ekonomi,
kesehatan, pendidikan, dan lingkungan. Semua halaman bekerja dari file statis
tanpa jaringan: dasbor, pencarian indikator, pengurutan tabel provinsi, dan
pengalih rentang tahun pada grafik pertumbuhan ekonomi.

## Halaman

- **Beranda** — enam angka utama, pencarian indikator, grafik pertumbuhan ekonomi 2015–2024, provinsi terbanyak, dan rilis terbaru.
- **Penduduk** — 281,6 juta jiwa (BPS, 2024), piramida kelompok umur, struktur umur, dan tabel provinsi yang bisa diurutkan.
- **Ekonomi** — PDB Rp22.138,9 triliun, pertumbuhan 5,03%, inflasi 1,57%, pengangguran 4,91%, kemiskinan 8,57% (BPS, 2024).
- **Kesehatan** — harapan hidup 74,1 tahun, stunting 19,8% (SSGI, 2024), JKN 98,7% penduduk.
- **Pendidikan** — harapan lama sekolah 13,21 tahun, rata-rata lama sekolah 9,04 tahun, IPM 75,02 (BPS, 2024).
- **Lingkungan** — tutupan hutan 95,6 juta hektare (KLHK, 2023), bauran EBT 19,7% (ESDM, 2024).
- **Metode &amp; Sumber** — asal setiap angka dan catatan metodenya.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`app/` adalah file statis (HTML + CSS + modul ES, tanpa pustaka, tanpa jaringan)
yang dibuka di desktop Chrome maupun di ponsel. `main.ts` menyalin `app/` dan
`screenshots/` ke direktori output dan menulis `dossier.json` dengan pustaka
make.fun yang di-vendor.

---

Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards
