# Portfolio 2027 — Muhammad Fianto

[Portofolio Muhammad Fianto](https://portfolio.indo.dev/) (`Iantzzz`) — full-stack developer dan pelajar SMK Telekomunikasi Darul 'Ulum di Sidoarjo, Jawa Timur. [English profile](https://iantzzz.github.io/).
Sembilan proyek nyata (SaaS multi-tenant, koperasi, situs pesantren, computer vision, aplikasi desktop) berikut studi kasus, catatan teknis, dan CV siap cetak.

Dibangun dengan **Astro 7 + Tailwind CSS 4** — HTML dirender saat build, JavaScript hanya dikirim untuk bagian yang memang interaktif.

![Beranda](preview/01-home.png)

| Studi kasus | Catatan |
| --- | --- |
| ![Studi kasus](preview/03-studi-kasus.png) | ![Artikel](preview/05-artikel.png) |

Tampilan lain: [`preview/02-proyek.png`](preview/02-proyek.png) (arsip proyek), [`preview/04-catatan.png`](preview/04-catatan.png) (indeks catatan), [`preview/06-cv.png`](preview/06-cv.png) (CV), [`preview/07-mobile.png`](preview/07-mobile.png) (seluler).

---

## Stack (versi terbaru saat dibuat, Januari 2027)

| Lapisan | Pilihan | Versi |
| --- | --- | --- |
| Framework | Astro — static-first, zero-JS by default, content collections | 7.5.8 |
| CSS | Tailwind CSS 4 lewat `@tailwindcss/vite`, CSS-first `@theme` (tanpa `tailwind.config.js`) | 4.3.5 |
| Bahasa | TypeScript strict (`astro/tsconfigs/strict`) | 6.0.3 |
| Font | Fontsource variable, self-host: Bricolage Grotesque, Inter, JetBrains Mono, Instrument Serif | — |
| Gambar | `sharp` (WebP, resize, crop) untuk screenshot proyek & kartu OG | 0.35.6 |
| SEO | `@astrojs/sitemap`, RSS bawaan, JSON-LD, OG image 1200×630 | 3.7.8 |
| Pemeriksaan | `@astrojs/check` + `astro check` | 0.9.12 |

Alasan singkat memilih Astro: isi situs ini — profil, studi kasus, catatan — tidak berubah per request, jadi build statis memberi hasil tercepat, aman tanpa server, dan tetap bisa punya bagian interaktif tanpa framework UI berat.

## Fitur

- **Dua tema** gelap/terang, tersimpan di `localStorage`, menghormati `prefers-color-scheme`, tanpa kedip saat muat.
- **Command palette** (`Ctrl`/`Cmd` + `K`): lompat ke proyek, catatan, bagian halaman, ganti tema, salin email.
- **Beranda:** dari pembuka langsung ke AssetCare, Roudlotul Qur’an, dan YOLO11. Terminal berisi tiga pintasan. Header menandai bagian yang sedang dibaca.
- **Studi kasus:** masalah, kontribusi, keputusan, hasil, lalu detail teknis. Galeri bisa diperbesar dengan keyboard atau dibuka sebagai tautan gambar tanpa JavaScript.
- **Catatan** berbasis Markdown di `src/content/catatan/` dengan collection `glob`, daftar isi yang bisa dilipat, waktu baca, dan navigasi sebelumnya/berikutnya.
- **Arsip proyek** di `/proyek/`: filter memakai URL seperti `/proyek/?kategori=ai`. Back, Forward, muat ulang, dan tautan lama `/?kategori=ai#proyek` tetap bekerja. Tanpa JS, kategori menjadi tautan ke bagian arsip lengkap.
- **Latar belakang** dari `iantzzz.github.io`: foto, kutipan, pendidikan, dan OSIS bidang keagamaan. WhatsApp dan email ada di bagian Kontak, footer, dan CV.
- **CV** `/cv/`: lima proyek dengan `featured`, cetak A4 dari kedua tema, `noindex`, tidak masuk sitemap.
- **SEO**: sitemap, RSS (`/rss.xml`), URL kanonis, kartu OG 1200 × 630, JSON-LD `WebSite` dan `ProfilePage` dengan `Person` di beranda, `Article` atau `BlogPosting` dengan `BreadcrumbList` di halaman detail. `/llms.txt` dibuat dari daftar proyek dan catatan terbit.
- **Aksesibilitas**: tautan lewati navigasi, fokus keyboard, `aria-current`, tombol header dan CTA minimal 44 px, `prefers-reduced-motion`, serta menu tanpa JavaScript.
- **404** khusus, `robots.txt`, `site.webmanifest`, favicon SVG, dan `apple-touch-icon`.

## Latar belakang yang dipakai

Semua fakta identitas diambil dari situs lama sendiri, `https://iantzzz.github.io`, tanpa menambah klaim baru:

| Fakta | Isi |
| --- | --- |
| Nama & peran | Muhammad Fianto — full-stack developer & UI designer |
| Usia | 18 tahun |
| Pendidikan | SMK Telekomunikasi Darul 'Ulum, Sidoarjo, Jawa Timur |
| Organisasi | OSIS — bidang keagamaan |
| Cara belajar | Otodidak, lewat proyek nyata dan laporan evaluasi |
| Visi | Kode sebagai jembatan logika, kreativitas, dan inovasi — solusi digital yang berdampak nyata bagi orang dan bisnis |
| Lokasi & zona waktu | Sidoarjo, Jawa Timur — WIB (UTC+7) |
| Kontak | muhammadfiantoo13@gmail.com · +62 822-3169-3507 (WhatsApp) · GitHub `@Iantzzz` · Instagram `@fiantz_` |
| Kutipan | *"Code is not just syntax and logic. It is a bridge between imagination and reality."* |

Semua nilai ini tersimpan di satu tempat, `src/data/site.ts`, dan dipakai bersama oleh hero, bagian Tentang, kontak, footer, CV, JSON-LD, dan kartu OG.

## Kinerja (hasil build terakhir)

- 19 halaman statis tanpa berkas JavaScript eksternal. Skrip interaksi beranda: 9,2 KB (3,4 KB gzip), tidak termasuk data JSON.
- CSS: 77,5 KB (22,8 KB gzip). HTML beranda: 54,0 KB (13,9 KB gzip).
- 68 gambar WebP (2,52 MB untuk semua varian). Total `dist/` sekitar 5,34 MB. Ukuran menggunakan satuan desimal.

## Struktur

```
src/
  components/    Header, Footer, EmailLink, CommandPalette, Lightbox, Icon, ProjectArt, ProjectCard
  content/
    catatan/     5 catatan Markdown
  content.config.ts
  assets/        avatar.webp (foto profil, crop 4:5) + projects/*.webp
  data/
    projects.ts  proyek, bukti, urutan beranda dan pilihan CV
    related.ts   pemetaan dua arah proyek dan catatan terbit
    site.ts      identitas, latar belakang, navigasi, sosial
  layouts/Base.astro
  lib/images.ts
  pages/
    index.astro            beranda
    proyek/index.astro     arsip + filter
    proyek/[slug].astro    studi kasus
    catatan/index.astro
    catatan/[slug].astro   artikel + TOC
    cv.astro, 404.astro, rss.xml.ts, robots.txt.ts, llms.txt.ts
  styles/global.css        token tema, komponen, print, reduced-motion
public/          favicon, OG images (/og), manifest
scripts/
  prepare-images.mjs   screenshot mentah → WebP di src/assets/
  og.mjs               generator kartu OG (sharp + SVG)
  audit.mjs            audit lokal melalui Playwriter
  shots-rq.js          skrip Playwriter untuk menangkap situs live
raw-shots/       tangkapan mentah (sumber prepare-images)
preview/         tangkapan layar hasil akhir untuk dokumentasi
```

## Menjalankan

```bash
npm ci             # pada salinan bersih, mengikuti package-lock.json
npm run dev        # http://localhost:4321
npm run check      # TypeScript + template Astro
npm run og         # setelah judul atau isi kartu berubah
npm run build      # hasil di dist/
npm run preview -- --host 127.0.0.1 --port 4321
```

Untuk pemeriksaan rute, biarkan preview aktif dan jalankan `npx -y playwriter@latest -s <id> -f scripts/audit.mjs --timeout 300000` dari terminal kedua, dengan ID sesi Chrome yang aktif. Skrip membaca sitemap, menambahkan CV dan satu URL tidak valid, lalu memeriksa status, lebar, gambar, dan galat browser di 320, 390, dan 1440 px. Lihat [laporan verifikasi dan gambar pembanding](preview/qa/report.md).

## Menambah konten

**Catatan baru** — buat `src/content/catatan/<slug>.md`:

```md
---
title: "Judul catatan"
summary: "Ringkasan satu kalimat."
date: 2027-02-10
updated: 2027-02-12
topic: "Frontend"
tags: ["Astro", "CSS"]
reading: 5        # menit baca (opsional, bawaan 4)
draft: false      # true = tidak ikut terbit
---
```

**Proyek baru** — tambahkan slug di `ProjectSlug` dan objek di `projects` dalam `src/data/projects.ts`. Isi `problem`, `contribution`, `decision`, dan `outcome` dengan fakta yang bisa ditelusuri. Daftar `homeSlugs` mengatur beranda tanpa mengubah flag `featured` CV. Isi URL hanya setelah memeriksa tujuan publiknya.

**Catatan terkait** — tambahkan pasangan slug di `src/data/related.ts`. Build berhenti jika slug salah. Catatan bertanda `draft: true` tidak muncul di tautan terkait, pencarian, daftar, atau RSS.

**Gambar proyek** — taruh tangkapan mentah di `raw-shots/`, sesuaikan daftarnya di `scripts/prepare-images.mjs`, lalu:

```bash
node scripts/prepare-images.mjs   # → src/assets/projects/*.webp
node scripts/og.mjs               # → public/og/*.png (ulangi setelah judul berubah)
```

## Deploy

Situs produksi: [portfolio.indo.dev](https://portfolio.indo.dev/). Setiap push ke `main` menjalankan [workflow GitHub Pages](.github/workflows/pages.yml) untuk memeriksa proyek, membangun Astro, dan menerbitkan isi `dist/`.

- **GitHub → Settings → Pages:** pilih sumber **GitHub Actions** dan isi **Custom domain** dengan `portfolio.indo.dev`.
- **OpenIndo:** gunakan preset DNS **GitHub Pages**. Proksi Cloudflare milik OpenIndo melayani HTTPS publik dan mengalihkan HTTP ke HTTPS. Kelola record DNS di OpenIndo.
- **Kontak dan artikel:** `EmailLink` memakai alamat dari `site.ts`. Penanda `email_off` di `Base.astro` mencegah Cloudflare mengubah tautan `mailto:` dan contoh seperti `@astrojs/check@0.9.12` menjadi tautan yang bergantung pada JavaScript.
- **Pencarian:** pertahankan tag verifikasi Google pada beranda di `Base.astro`. Kirim [sitemap situs Indonesia](https://portfolio.indo.dev/sitemap-index.xml) untuk properti URL `https://portfolio.indo.dev/`. [Profil bahasa Inggris](https://github.com/Iantzzz/iantzzz.github.io) memakai URL kanonis, verifikasi dan [sitemap](https://iantzzz.github.io/sitemap.xml) sendiri.

Untuk menerbitkan ulang tanpa push, buka **Actions → Deploy portfolio to GitHub Pages → Run workflow** pada branch `main`.

Saat berganti domain, ubah `site.url` di `src/data/site.ts` dan jalankan `npm run og` untuk memperbarui gambar pratinjau. URL kanonis, sitemap, `robots.txt`, RSS, dan metadata memakai nilai yang sama saat build.

## Catatan

- Jumlah berkas tes berbeda dari jumlah tes yang lulus. Skor 92/100 di YOLO11 berasal dari audit internal dengan catatan terbuka. Untuk perbandingan waktu CPU, gunakan tabel pengukuran pada `opencv-5-yolo11.md`.
- Tangkapan layar proyek berasal dari aplikasi yang berjalan (`roudlotul-quran` dari situs produksi); sisanya memakai sampul ilustrasi SVG bertema yang dihasilkan komponen `ProjectArt`.
