# Laporan verifikasi lokal — Portfolio Muhammad Fianto

Tanggal: 1 Januari 2027. Lingkup: build statis di Chrome milik pengguna. Tidak ada perubahan di produksi.

## Ringkasan

Semua pemeriksaan di bawah dijalankan pada build akhir. Masalah yang ditemukan saat reproduksi sudah diperbaiki. Sumber tidak berada dalam repositori Git; tidak ada `git diff` yang dapat diperiksa.

## Masalah sebelum perbaikan

- Pada 390 px, terminal membutuhkan 405 px untuk ruang 349 px; `.terminal__body` melewati tepi kanan. Dua ikon tema tampil. Kerangka lama masih memakai `overflow-x: clip`, dan tombol menu 40 × 38 px.
- Menu setinggi 580 px hanya mendapat 326 px layar pendek (viewport 325 px) dan tidak bisa digulir. Tidak ada jalur navigasi tanpa JavaScript.
- Proyek berada jauh di bawah hero: `#proyek` pada y = 4.974 (390 px) dan y = 5.500 (320 px).
- Saat pengujian arsip, parameter kategori tidak valid masih menampilkan sembilan proyek tanpa penanda aktif. Tabel empat kolom YOLO11 berakhir di x = 370 pada lebar 320 px. Tombol naik ke atas berposisi tetap di atas teks artikel pada layar sempit. PDF CV yang dicetak dari tema gelap mempertahankan latar gelap di pinggir.

## Verifikasi lulus — build akhir

| Pemeriksaan | Bukti |
| --- | --- |
| Instalasi dan build | `npm ci` di salinan bersih: 293 paket. `npm run check`: 0 errors, 0 warnings, 3 hints. `npm run og`: 11 PNG. `npm run build`: 19 halaman, 3,25 dtk. |
| Kesetaraan build | 19 dari 19 HTML identik; 11 dari 11 PNG OG identik dengan build proyek. CSS berbeda hanya nama hash berkas. |
| Audit 57 kunjungan | 19 rute (17 sitemap, CV, rute hilang yang sengaja 404) × 320, 390, dan 1440 px: `AUDIT DONE bad=0 of 57`. Tidak ada gambar rusak, galat halaman, atau galat konsol tak terduga; lebar sesuai dan tanpa overflow. Galat transisi yang sebelumnya muncul sudah tidak ada. |
| Beranda | `home-test.js`: urutan bagian dan nav sama; tiga kartu AssetCare (lebar), Roudlotul Qur’an dan YOLO11; dua gambar asli, satu ilustrasi berketerangan; tidak ada filter di beranda; jumlah dan tautan arsip benar. |
| Ringkasan studi kasus dan metadata | `case-test.js`: 9 studi kasus memakai `Article` tanpa tanggal terbit/ubah buatan; 5 catatan `BlogPosting`; tautan dua arah untuk 3 proyek (4 relasi) kembali ke tujuan yang benar; bagian ringkasan ada; klaim status yang tidak berdasar tidak muncul; OG per proyek sesuai slug; ukuran 1200 × 630. |
| Filter arsip | Langsung ke `/?kategori=ai`; langsung ke `/proyek/?kategori=ai` (1), ganti ke web lewat keyboard (5), reload, Back ke AI, Forward, desktop (1), SaaS (2), Semua (9), nilai tidak valid dan duplikat kembali ke 9/Semua. Tautan lama `/?kategori=ai#proyek` diarahkan ke arsip. |
| Tanpa JS | JS dimatikan di Chrome, tiga rute di 320 dan 1440 px: beranda memuat tiga kartu tanpa tombol yang tak berfungsi; arsip tetap sembilan kartu dengan kategori sebagai anchor `#saas`, `#web`, `#ai`, `#desktop`; galeri AssetCare tampil sebagai delapan tautan gambar. |
| Keyboard dan fokus | Tab pertama menuju tautan lewati navigasi, Enter memindahkan fokus ke `#konten`; scroll spy menandai kelima bagian; Ctrl+K dan Cmd+K membuka pencarian dengan fokus, panah/Escape mengembalikan fokus, Enter membuka AssetCare; Escape pada menu dan galeri mengembalikan fokus ke pemicu. |
| Menu HP | Di layar pendek, menu bisa digulir (scrollTop 227; ikon CV mencapai bagian bawah viewport); tautan menutup menu setelah menuju anchor; atribut `aria-expanded`, `hidden`, dan label berubah. |
| Tema | Satu ikon `.sun`/`.moon` yang terpusat; tombol 44 × 44 CSS px; label aksesibel sesuai aksi; `localStorage` dan `data-theme` bertahan setelah reload; tema terang dan gelap ditinjau lewat gambar. |
| Kontak | Header menuju `/#kontak`; tautan email dan WhatsApp tidak dibuka untuk pengiriman. Tautan WhatsApp hanya ke nomor yang sudah ada. Tombol salin email menampilkan toast; klip berisi alamat yang benar. |
| Galeri | Dua studi kasus dengan foto: buka, panah kanan, panah kiri, Escape; gambar berganti, hitungan 1 / 8 menjadi 2 / 8 dan 1 / 4 menjadi 2 / 4; fokus kembali. |
| Gerakan | Preferensi normal: kartu beranda mencapai opasitas 1. Preferensi reduce: guliran otomatis `auto`, animasi reveal tidak menyembunyikan konten. |
| Rute dan kontak terukur | Di 320, 360, 390, 768, 900, 1366, dan 1440 px tidak ada elemen hero keluar layar atau overflow. `#proyek` turun ke y = 817 (320), 813 (390), 903 (768), 709 (1366), 720 (1440). Pada 390, terminal 349/349 px. |
| Lebar di antara breakpoint | Diuji 320, 360, 390, 500, 501, 760, 960, 1000, 1060, 1100, 1366, dan 1440 px: tanpa overflow, tiap baris H1 muat, kedua CTA sejajar, target header/CTA/tautan terminal minimal 44 px. |
| Tabel artikel | Pada 320 px, tabel 280 px; lebar halaman 320, tanpa overflow. Angka 2.186,5 → 1.009,7 ms dan 2,2× terbaca dalam cuplikan 320. |
| Tautan internal, metadata dan aset | 19 halaman; 656 tautan internal (169 fragmen) mengarah ke tujuan dan anchor yang ada; 11 OG 1200 × 630; RSS 5 item sesuai catatan terbit; sitemap 17 URL tanpa CV dan 404; kanonis, `og:url`, `og:image`, dan tipe JSON-LD konsisten; `noindex` pada CV dan 404; robots melarang `/cv/`. |
| CV A4 | Mode cetak dua tema: latar putih dan teks gelap; PDF dari kedua tema masing-masing dua halaman berukuran 595 × 842 pt (232.281 byte), tanpa tombol; label “Cetak / simpan PDF”; lima proyek `featured` tetap. Gambar hasil cetak `qa/cv-print.jpg` ditinjau. |
| 404 dan aset | `/halaman-uji-tidak-ada/` mengembalikan HTTP 404 dengan halaman kustom; `/rss.xml`, `/sitemap-0.xml`, `/cv/` 200. |
| Skrip proyek | `scripts/audit.mjs` yang disertakan berjalan dan melaporkan `AUDIT DONE bad=0 of 57`. |
| Tinjauan visual | Cuplikan 320, 360, 390 (gelap/terang), 768, 1366, 1440, sebelum/sesudah, kartu pilihan, ringkasan studi kasus, filter, tabel, kontak, CV dan OG. Teks final tidak terpotong; satu ikon tema; CTA 320 sejajar. |
| Ukuran akhir | HTML beranda 54.021 B (13.926 B gzip), CSS 77.471 B (22.774 B gzip), skrip interaksi inline 9.159 B (3.447 B gzip, tanpa JSON data), 68 WebP, total `dist/` 5.338.869 B. Tidak ada berkas JS eksternal. |

## Screenshot

Semua path relatif terhadap `preview/`.

- **Sebelum:** `qa/before-390.png` dan `qa/before-1440.png` (build bersih sebelum perbaikan); `qa/old-07-mobile.png` (salinan `07-mobile.png` lama yang disebut pengguna). `07-mobile.png` kini 390 × 844 versi baru; `01-home.png` kini 1440 × 900 versi baru.
- **Sesudah, HP:** `qa/after-320.png`, `qa/after-360.png`, `qa/after-390.png`, `qa/after-768.png`, `qa/table-320.png`, `qa/table-390.png`, `qa/pilihan-390.png`, `qa/case-390.png`, `qa/ai-390.png`, `qa/kontak-390.png`, `qa/light-390.png`, `qa/light-about-390.png`, `qa/cv-390.png`, `qa/menu-short.png`, `qa/nojs-archive-320.png`.
- **Sesudah, desktop:** `qa/after-900.png`, `qa/after-1366.png`, `qa/after-1440.png`, `qa/pilihan-1440.png`, `qa/cards-1440.png`, `qa/kontak-1440.png`, `qa/light-1440.png`, `qa/light-about-1440.png`.
- **Dokumentasi dan bukti terkonsolidasi:** `01-home.png` hingga `07-mobile.png`; `qa/mobile.jpg`, `qa/desktop.jpg`, `qa/flows.jpg`, `qa/mobile-proof.jpg`, `qa/tablet.jpg`, `qa/og.jpg`, `qa/cv-print.jpg`, `qa/cv-dark.pdf`, `qa/cv-light.pdf`; `qa/02-proyek.png` hingga `qa/06-cv.png` dan `qa/404.png` adalah gambar per halaman pada 1440 px.

## Yang belum dapat dibuktikan atau masih perlu keputusan

- **Keaslian klaim proyek.** Konten berasal dari data/Markdown lokal. Laporan proyek sumber (misalnya 22/24/25 berkas tes, delapan status work order, skor 92/100) belum dicocokkan ke kode atau laporan proyek lain. Situs ini menyebut jumlah berkas tes, bukan jumlah tes yang lulus, dan menyebut 92/100 sebagai audit internal dengan catatan terbuka.
- **Repositori.** Permintaan GitHub publik hanya mengembalikan `iantzzz.github.io` dan `portfolio`; tidak ada repo proyek yang terdaftar publik, jadi tidak ada tautan repo proyek yang ditambahkan. Tautan live Roudlotul dan `/berita` merespons 200 dengan judul yang cocok; pembaruan berita lewat panel belum diuji dengan login.
- **Usia dan ketersediaan.** “18 tahun”, tahun portofolio 2027, dan “Terbuka untuk proyek 2027” berasal dari situs lama/data sebelumnya. Perlu konfirmasi pemilik sebelum publikasi. Domain kanonis tetap `https://muhammadfianto.vercel.app` sesuai konfigurasi dan tidak diubah.
- **Perilaku di luar Chrome desktop Windows** (Safari, Firefox, TalkBack/VoiceOver), validasi dengan pembaca layar nyata, dan kecepatan jaringan nyata belum diuji. Waktu build dapat bervariasi (3,25–5,40 dtk pada dua kali build).
- **Batas lingkungan.** Tangkapan besar kadang ditolak `vision_analyze`; pemeriksaan visual memakai montase JPEG yang diperkecil. Label/cuplikan atas yang terpotong di montase bukan clipping halaman. `desktop_preview` tidak dapat dipakai; Chrome dikendalikan lewat Playwriter. `preview/_ruler.png` milik proses lama masih dapat terkunci dan bukan bagian situs.
- **Belum ada deploy atau push.** Itu di luar instruksi. Sebelum rilis, pemilik perlu meninjau kalimat profil, tautan proyek yang tersedia publik, serta domain final.
