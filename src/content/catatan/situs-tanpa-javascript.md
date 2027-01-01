---
title: 'Situs pesantren yang tetap berfungsi tanpa JavaScript'
summary: "Situs Roudlotul Qur'an dibangun dengan Blade, CSS, dan JavaScript statis. Tujuannya bukan nostalgia — pengunjung datang dari ponsel dengan koneksi tidak stabil dan sebagian memakai pembaca layar."
date: 2026-12-13
topic: 'Aksesibilitas'
tags: ['Laravel', 'Filament', 'Aksesibilitas', 'CSP']
reading: 5
---

Situs resmi Roudlotul Qur'an dikelola pengurus pondok. Mereka menulis berita, mengunggah foto galeri, dan memperbarui jadwal kegiatan lewat panel admin. Tidak ada tim teknis yang mengawal setiap perubahan.

Dua hal mendorong pilihan teknis: konten harus bisa diubah tanpa menyentuh kode, dan halaman harus tetap terbaca di ponsel dengan koneksi naik-turun.

## Blade, CSS, dan JavaScript statis

Halaman publik tidak memakai framework front-end. Tidak ada build JavaScript untuk pengunjung, tidak ada hidrasi. Yang dikirim server adalah HTML yang sudah lengkap, satu berkas CSS, dan sedikit JavaScript untuk hal-hal yang memang membutuhkannya: menu di layar kecil, lightbox galeri, dan tahun di footer.

Konsekuensinya, saat jaringan putus di tengah halaman, yang sudah tampil tetap tampil. Saat JavaScript gagal dimuat, navigasi, teks, dan galeri masih bisa dicapai.

## Lightbox dengan `<dialog>`

Galeri foto memakai lightbox yang dibangun di atas elemen `<dialog>` bawaan, lengkap dengan tombol tutup, navigasi sebelumnya–berikutnya, dan tombol Esc.

```html
<dialog id="galeri" aria-label="Galeri foto">
  <figure>
    <img src="..." alt="..." />
    <figcaption>Kegiatan …</figcaption>
  </figure>
  <button type="button" data-close aria-label="Tutup">×</button>
</dialog>
```

`showModal()` memberi perilaku yang biasanya harus ditulis sendiri: fokus terkunci di dalam dialog, tombol Esc menutup, dan backdrop. Lebih sedikit kode, lebih sedikit yang rusak.

Supaya tetap ada arti saat JavaScript mati, setiap thumbnail adalah tautan biasa ke berkas gambar. Dengan JavaScript, klik ditangkap dan dibuka di dialog; tanpa JavaScript, gambar terbuka apa adanya.

## Detail aksesibilitas yang diuji

Beberapa hal yang sering dianggap sepele ternyata menentukan:

- **Skip link** di awal halaman menuju konten utama, terlihat saat difokuskan.
- **`aria-current`** pada tautan navigasi yang sedang aktif, dan pada halaman berita saat filter kategori dipilih.
- **`prefers-reduced-motion`** mematikan animasi latar dan transisi untuk pengguna yang memintanya.
- **Urutan heading** biasa. Halaman berita memakai satu `<h1>`; bagian lain `<h2>`.
- **Ikon dekoratif** diberi `aria-hidden="true"`, dan tombol ikon selalu punya `aria-label`.

Yang membuat ini terpelihara adalah tes. Salah satu tes fitur memeriksa bahwa halaman publik mengembalikan header keamanan dan struktur dasar yang diharapkan, jadi regresi terdeteksi saat pull request, bukan saat pengurus mengeluh.

## Header keamanan

Halaman publik dikirim dengan Content Security Policy dalam mode `Report-Only` lebih dulu, bersama `Permissions-Policy` dan header keamanan lainnya. Mode Report-Only dipakai supaya kebijakan bisa diuji pada lalu lintas nyata sebelum dijadikan penegakan — polanya sama untuk situs yang masih menerima perubahan konten.

## Panel admin

Admin memakai Filament 5 di Laravel 13. Pengurus masuk ke `/admin`, menulis berita dengan editor, mengunggah foto galeri, dan mengatur kategori tanpa melihat satu baris kode. Semua konten — berita, galeri, kegiatan, sambutan — tersimpan di database dan dirender oleh Blade.

Dengan 16 migrasi, 11 model, dan 24 tampilan Blade, ukurannya sengaja dijaga kecil. Situs ini akan dirawat oleh orang yang berbeda-beda, jadi bagian yang tidak perlu tidak dibuat.

## Hasilnya

Situs ini live di [www.roudlotul-quran.web.id](https://www.roudlotul-quran.web.id). Angka yang bisa dipegang: 25 berkas tes, halaman publik tanpa hidrasi, dan panel yang dipakai pengurus untuk memperbarui berita.
