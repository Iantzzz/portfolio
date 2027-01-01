---
title: 'Astro 7 + Tailwind CSS 4: portfolio statis tanpa JavaScript berlebih'
summary: 'Situs ini dibangun dengan Astro 7 dan Tailwind CSS 4. Catatan ini menjelaskan keputusan yang diambil, dua jebakan yang muncul di jalan, dan bagaimana interaksi tetap jalan dengan JavaScript seminimal mungkin.'
date: 2027-01-01
updated: 2027-01-01
topic: 'Frontend'
tags: ['Astro', 'Tailwind CSS', 'Vite 8', 'Performa']
reading: 6
---

Portfolio ini statis. Tidak ada server yang merender halaman saat pengunjung datang; semuanya dibangun sekali menjadi HTML, CSS, dan beberapa kilobyte JavaScript. Pilihan itu bukan karena tren, melainkan karena isi situs ini — halaman profil, studi kasus proyek, dan catatan — tidak berubah per request.

## Kenapa Astro 7

Astro cocok untuk konten: komponen `.astro` dirender menjadi HTML di build, dan JavaScript hanya dikirim untuk bagian yang memang interaktif. Di sini bagian itu tinggal sedikit: menu seluler, pencarian cepat, tema, dan lightbox.

Versi yang dipakai, Astro 7.5.8, membawa beberapa perubahan besar dari sisi toolchain:

- compiler Rust menjadi satu-satunya jalur — flag `experimental.rustCompiler` sudah dihapus;
- Vite 8 dengan Rolldown menggantikan pipeline build sebelumnya, dan build menjadi jauh lebih cepat;
- pipeline Markdown baru, dengan tag yang tidak tertutup kini dianggap error;
- beberapa flag eksperimental (logger, route rules, cache) dilebur menjadi API stabil.

Untuk situs sekecil ini, keuntungan nyatanya sederhana: build cepat berarti iterasi desain cepat.

## Tailwind CSS 4 tanpa berkas konfigurasi

Tailwind CSS 4.3 dipasang lewat plugin Vite `@tailwindcss/vite`, dan konfigurasinya ada di dalam CSS dengan blok `@theme inline`. Tidak ada `tailwind.config.js`.

```css
@import "tailwindcss";

@theme inline {
  --font-sans: var(--font-inter), ui-sans-serif, system-ui, sans-serif;
  --font-display: var(--font-bricolage), ui-sans-serif, system-ui, sans-serif;
  --font-mono: var(--font-jetbrains), ui-monospace, monospace;

  --color-base: var(--bg);
  --color-surface: var(--surface);
  --color-line: var(--line);
  --color-ink: var(--text);
  --color-accent: var(--accent);
}
```

Pola `@theme inline` penting untuk tema terang/gelap: token Tailwind menunjuk ke variabel CSS biasa (`--bg`, `--surface`, `--text`) yang nilainya ditukar oleh `:root[data-theme="light"]`. Kelas seperti `bg-surface` atau `text-ink` otomatis mengikuti tema tanpa varian `dark:` di setiap elemen.

## Dua jebakan di jalan

**TypeScript 7 belum bisa dipakai bersama `@astrojs/check`.** Versi terbaru TypeScript saat proyek ini dimulai adalah 7.1.2, tetapi peer range `@astrojs/check@0.9.12` masih `^5 || ^6`. `npm install` gagal dengan ERESOLVE. Solusinya: pin TypeScript ke `^6.0.3`. Tidak perlu memaksa dengan `--legacy-peer-deps`; lebih baik memakai versi yang didukung.

**Lightning CSS di Vite 8 membuang vendor prefix.** Tanpa target browser eksplisit, minifier CSS menganggap prefix seperti `-webkit-backdrop-filter` tidak lagi dibutuhkan. Untuk berjaga-jaga, `astro.config.mjs` menetapkan target:

```js
build: {
  cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'],
}
```

Dua-duanya adalah masalah kecil yang memakan waktu kalau ditemukan setelah deploy. Lebih murah diselesaikan di awal.

## JavaScript seminimal mungkin

Semua interaksi memakai elemen bawaan. Menu dan lightbox memakai `<dialog>`; `showModal()` sudah memberi fokus terkunci, tombol Esc, dan backdrop. Pencarian cepat (Ctrl/⌘ + K) juga `<dialog>`, dengan daftar opsi yang dirender dari satu blok JSON.

Tema disimpan di `localStorage`, tetapi tidak ada kedipan tema saat halaman dimuat karena satu skrip inline kecil di `<head>` membaca preferensi sebelum halaman dibangun.

```html
<script is:inline>
  (function () {
    var t = localStorage.getItem('theme');
    if (t !== 'light' && t !== 'dark') {
      t = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    }
    document.documentElement.dataset.theme = t;
  })();
</script>
```

Animasi masuk memakai `IntersectionObserver` yang hanya menambahkan satu kelas. Untuk pengguna dengan `prefers-reduced-motion: reduce`, semua elemen langsung terlihat — tidak ada animasi yang dipaksakan.

## Gambar

Semua tangkapan layar proyek diproses saat build oleh `astro:assets` dengan `sharp`: ukuran responsif dari 640 sampai 1600 piksel, format WebP, dan atribut `sizes` yang sesuai lebar kolom kartu. Gambar pertama di halaman dimuat dengan `loading="eager"`, sisanya `lazy`.

Untuk proyek yang belum punya tangkapan layar, saya menulis komponen `ProjectArt.astro` yang menggambar motif SVG untuk domain proyek — struk kasir untuk Kasir SaaS, grafik batang untuk koperasi, kotak pembatas untuk pipeline YOLO, dan seterusnya. Gambar itu bukan tangkapan layar palsu; itu ilustrasi. Setiap kartu yang memakai gambar asli diberi label jenis proyek di atas gambar supaya jelas mana yang tampilan nyata.

## Yang diukur

Hasil build: halaman beranda dan sembilan halaman studi kasus, seluruhnya HTML statis. Yang perlu dikirim ke browser adalah font variabel (dua berkas utama), satu berkas CSS, dan beberapa kilobyte JavaScript untuk palet, tema, dan lightbox.

Itu ukuran yang tepat untuk isi ini: cukup kecil untuk cepat di koneksi ponsel, cukup interaktif untuk terasa modern.
