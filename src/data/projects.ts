export type CategoryId = 'saas' | 'web' | 'ai' | 'desktop';

export const categories: { id: 'all' | CategoryId; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'saas', label: 'SaaS & multi-tenant' },
  { id: 'web', label: 'Aplikasi web' },
  { id: 'ai', label: 'AI & vision' },
  { id: 'desktop', label: 'Desktop & embedded' },
];

export interface Highlight {
  title: string;
  body: string;
}

export interface Shot {
  src: string;
  alt: string;
  caption: string;
  ratio?: 'wide' | 'portrait' | 'tall';
}

export type ProjectSlug =
  | 'assetcare'
  | 'kasir-saas'
  | 'koperasi-merah-putih'
  | 'roudlotul-quran'
  | 'yolo11-vision'
  | 'peminjaman-alat'
  | 'lapara-wifi-master'
  | 'toko-elektronik'
  | 'siperpus';

export interface Project {
  slug: ProjectSlug;
  problem: string;
  contribution: string;
  decision: string;
  outcome: string;
  title: string;
  tagline: string;
  kind: string;
  category: CategoryId;
  year: string;
  role: string;
  liveUrl?: string;
  newsUrl?: string;
  repoUrl?: string;
  featured?: boolean;
  order: number;
  /** Image path relative to src/assets/projects, e.g. "assetcare/admin-dashboard.webp". */
  cover?: string;
  coverAlt?: string;
  /** Generated cover motif when no screenshot exists. */
  motif?: 'pos' | 'ledger' | 'flow' | 'bbox' | 'waves' | 'chart' | 'shelf';
  accent: string;
  stack: string[];
  metrics: { value: string; label: string }[];
  summary: string[];
  challenge: string[];
  highlights: Highlight[];
  facts: { k: string; v: string }[];
  shots?: Shot[];
}

export const projects: Project[] = [
  {
    slug: 'assetcare',
    problem: 'Teknisi perlu mengenali aset di lokasi, sementara kantor perlu mengikuti pekerjaan sampai laporan selesai.',
    contribution: 'Saya menghubungkan panel admin dengan halaman web teknisi, mulai dari pemindaian QR hingga laporan PDF.',
    decision: 'Saya memeriksa perubahan status di server agar panel kantor dan halaman teknisi mengikuti aturan yang sama.',
    outcome: 'Setelah memindai QR, teknisi bisa membuka aset, mengisi daftar tugas di HP, lalu membuat laporan servis PDF.',
    title: 'AssetCare',
    tagline:
      'Teknisi dapat membuka riwayat aset lewat QR dan mencatat pekerjaan dari browser HP.',
    kind: 'SaaS multi-tenant',
    category: 'saas',
    year: '2026',
    role: 'Full-stack developer',
    featured: true,
    order: 1,
    cover: 'assetcare/admin-dashboard.webp',
    coverAlt: 'Dashboard admin AssetCare: ringkasan work order, aset, dan performa teknisi.',
    accent: '#c9f45c',
    stack: ['Laravel 13', 'Filament 5', 'PostgreSQL', 'Blade', 'Tailwind CSS', 'dompdf', 'QR Code'],
    metrics: [
      { value: '7', label: 'peran dengan matriks izin di backend' },
      { value: '24', label: 'model Eloquent · 26 controller' },
      { value: '22', label: 'berkas tes PHPUnit 12' },
      { value: '12', label: 'migrasi database PostgreSQL' },
    ],
    summary: [
      'AssetCare adalah sistem manajemen layanan lapangan untuk perusahaan yang mengurus AC, gedung, CCTV, dan jaringan. Satu instalasi melayani banyak organisasi sekaligus — setiap tenant punya data, pengguna, dan nomor dokumennya sendiri.',
      'Alurnya lengkap: pelanggan dan lokasi, aset ber-QR, paket pemeliharaan preventif, work order dengan aturan perubahan status di server, penugasan multi-teknisi, checklist, foto sebelum–sesudah, suku cadang dengan buku besar stok, timer kerja, laporan servis PDF, dan audit trail.',
    ],
    challenge: [
      'Teknisi di lapangan butuh halaman yang mudah dipakai dari browser HP; kantor butuh panel admin yang lengkap. Keduanya harus membaca satu sumber data yang sama tanpa saling membocorkan antar-organisasi.',
      'Work order punya banyak transisi status. Kalau aturan hanya dijaga di antarmuka, data cepat rusak.',
      'Nomor dokumen seperti CUS-0001, AST-0001, dan WO-YYYYMM-0001 harus unik per organisasi, bukan global.',
    ],
    highlights: [
      {
        title: 'Isolasi tenant di lapisan model',
        body: 'Global scope BelongsToOrganization memfilter setiap query berdasarkan organisasi pengguna. Tenant yang salah tidak bisa membaca data — bukan sekadar disembunyikan di antarmuka.',
      },
      {
        title: 'Alur status dua lapis',
        body: 'Policy memeriksa izin, service layer menolak transisi tidak sah lewat InvalidWorkOrderTransitionException. Setiap perubahan tercatat di riwayat status dan audit log.',
      },
      {
        title: 'QR di setiap aset',
        body: 'Token UUID pada aset membuka halaman /a/{token}: detail, paket maintenance, riwayat work order, dan perpindahan aset sesuai hak akses.',
      },
      {
        title: 'Halaman web teknisi',
        body: 'Teknisi membuka /tech, melihat WO yang ditugaskan, mencentang checklist, mengunggah foto, memakai suku cadang — stok berkurang lewat inventory_transactions — dan mencatat waktu kerja.',
      },
      {
        title: 'Laporan servis PDF',
        body: 'WO yang selesai menghasilkan draft service report berisi ringkasan, rekomendasi, dan konfirmasi pelanggan, siap dicetak dengan dompdf.',
      },
      {
        title: 'Audit trail menyeluruh',
        body: 'Login, perubahan model, transisi status, mutasi stok, dan laporan tercatat dengan pelaku, IP, dan user agent.',
      },
    ],
    facts: [
      { k: 'Stack', v: 'Laravel 13 · PHP 8.3 · Filament 5 · PostgreSQL · Blade · Tailwind CSS' },
      { k: 'Permukaan', v: '/admin untuk kantor · /tech untuk teknisi · /a/{token} untuk scan aset' },
      { k: 'Skala', v: '24 model · 26 controller · 12 migrasi · 17 tampilan Blade' },
      {
        k: 'Kualitas',
        v: 'PHPUnit 12 — 22 berkas tes: isolasi tenant, izin per peran, alur WO, inventaris, laporan servis',
      },
    ],
    shots: [
      {
        src: 'assetcare/admin-work-orders.webp',
        alt: 'Daftar work order di panel admin AssetCare dengan filter status dan prioritas.',
        caption: 'Daftar work order — filter status, prioritas, dan teknisi',
      },
      {
        src: 'assetcare/admin-work-order-view.webp',
        alt: 'Halaman detail work order dengan status, penugasan, dan checklist.',
        caption: 'Detail work order — status, penugasan, checklist',
      },
      {
        src: 'assetcare/asset-scan-page.webp',
        alt: 'Halaman scan aset publik yang menampilkan detail aset dari token QR.',
        caption: 'Halaman scan aset /a/{token}',
      },
      {
        src: 'assetcare/field-work-order-desktop.webp',
        alt: 'Halaman web teknisi AssetCare di layar lebar.',
        caption: 'Web teknisi di layar lebar',
      },
      {
        src: 'assetcare/field-dashboard-mobile.webp',
        alt: 'Dashboard teknisi AssetCare di layar ponsel.',
        caption: 'Dasbor web teknisi di HP',
        ratio: 'tall',
      },
      {
        src: 'assetcare/field-work-order-mobile.webp',
        alt: 'Tugas di halaman web teknisi pada layar ponsel.',
        caption: 'Daftar tugas teknisi di browser HP',
        ratio: 'tall',
      },
      {
        src: 'assetcare/service-report-page1.webp',
        alt: 'Halaman pertama laporan servis PDF AssetCare.',
        caption: 'Laporan servis PDF — halaman 1',
        ratio: 'portrait',
      },
      {
        src: 'assetcare/service-report-page2.webp',
        alt: 'Halaman kedua laporan servis PDF AssetCare.',
        caption: 'Laporan servis PDF — halaman 2',
        ratio: 'portrait',
      },
    ],
  },

  {
    slug: 'kasir-saas',
    problem: 'Kasir perlu mencatat penjualan dan retur tanpa mencampur persediaan antartoko.',
    contribution: 'Saya membuat alur kasir, pencatatan stok per toko, dan penagihan langganan.',
    decision: 'Saya mencatat sumber setiap perubahan stok agar pemilik toko bisa menelusuri selisih setelah retur.',
    outcome: 'Pemilik toko dapat menelusuri pergerakan stok dari penerimaan barang hingga transaksi kasir.',
    title: 'Kasir SaaS',
    tagline:
      'Platform kasir multi-tenant dengan langganan, pembayaran, plugin, afiliasi, dan asisten AI — dari POS sampai halaman marketing.',
    kind: 'SaaS POS',
    category: 'saas',
    year: '2026',
    role: 'Full-stack developer',
    featured: true,
    order: 2,
    motif: 'pos',
    accent: '#ff8a4c',
    stack: ['Laravel 13', 'Filament 5', 'Alpine.js', 'Spatie Permission', 'Midtrans · Xendit · Duitku', 'PWA'],
    metrics: [
      { value: '47', label: 'migrasi database' },
      { value: '33', label: 'model · 59 controller' },
      { value: '119', label: 'tampilan Blade' },
      { value: '3', label: 'payment gateway terintegrasi' },
    ],
    summary: [
      'Kasir SaaS adalah aplikasi kasir berbasis langganan. Setiap tenant punya produk, stok, pelanggan, dan transaksi sendiri; pemilik platform mengelola paket, tagihan, dan pertumbuhan dari satu panel.',
      'Di luar POS inti ada paket langganan dan kupon, faktur, webhook tiga payment gateway, program afiliasi dan referral, sistem plugin dengan webhook per tenant, serta blog, basis pengetahuan, tutorial, changelog, dan halaman harga untuk akuisisi.',
    ],
    challenge: [
      'Satu aplikasi melayani dua audiens sekaligus: pemilik toko yang butuh kasir cepat, dan pemilik platform yang butuh billing, retensi, serta alat pertumbuhan.',
      'Uang dan stok tidak boleh salah. Pembayaran datang dari webhook asinkron, sementara stok bergerak dari POS, purchase order, dan retur.',
    ],
    highlights: [
      {
        title: 'POS yang tahan dipakai',
        body: 'Keranjang, hold order, diskon, retur penjualan, dan beberapa metode pembayaran. Struk dicetak dari komponen cetak sendiri, bukan halaman terpisah.',
      },
      {
        title: 'Stok dengan jejak',
        body: 'Purchase order, penerimaan barang, stock movement, dan penyesuaian stok. Setiap perubahan punya catatan siapa dan dari mana.',
      },
      {
        title: 'Billing dan tiga gateway',
        body: 'Paket langganan, kupon, faktur, dan transaksi yang disinkronkan lewat webhook Midtrans, Xendit, dan Duitku; setiap payload tercatat untuk rekonsiliasi.',
      },
      {
        title: 'Plugin dan afiliasi',
        body: 'Tenant bisa memasang plugin dengan webhook sendiri; platform punya kode referral, komisi, dan pencatatan afiliasi.',
      },
      {
        title: 'AI insight',
        body: 'Ringkasan penjualan dan tanya-jawab atas data tenant; setiap prompt dan jawaban dicatat di ai_prompt_logs.',
      },
      {
        title: 'Akuisisi bawaan',
        body: 'Blog, RSS, knowledge base, docs, tutorial, changelog, dan sitemap ada dalam satu aplikasi — tanpa CMS terpisah.',
      },
    ],
    facts: [
      { k: 'Stack', v: 'Laravel 13 · PHP 8.3 · Filament 5 · Alpine.js · Spatie Permission & Activitylog' },
      { k: 'Skala', v: '47 migrasi · 33 model · 59 controller · 119 tampilan Blade' },
      { k: 'Pembayaran', v: 'Midtrans · Xendit · Duitku — webhook + log transaksi' },
      { k: 'Kualitas', v: '24 berkas tes · PWA · sitemap · RSS' },
    ],
  },

  {
    slug: 'koperasi-merah-putih',
    problem: 'Pengurus perlu menelusuri keputusan pinjaman dan menjelaskan perhitungan SHU saat rapat anggota.',
    contribution: 'Saya membangun pencatatan simpanan, persetujuan pinjaman, dan laporan keuangan.',
    decision: 'Saya menyimpan waktu dan catatan di setiap tingkat persetujuan agar pengurus tahu siapa yang memutuskan.',
    outcome: 'Pengurus dapat meninjau riwayat persetujuan dan mengekspor neraca, arus kas, dan SHU ke PDF.',
    title: 'Koperasi Merah Putih',
    tagline:
      'Simpan pinjam koperasi: anggota, simpanan, pinjaman bertingkat, laporan keuangan, dan SHU lima komponen.',
    kind: 'Sistem koperasi',
    category: 'web',
    year: '2026',
    role: 'Full-stack developer',
    featured: true,
    order: 3,
    motif: 'ledger',
    accent: '#ff6b6b',
    stack: ['Laravel 13', 'Bootstrap', 'Chart.js', 'Alpine.js', 'dompdf', 'Spatie Permission'],
    metrics: [
      { value: '37', label: 'migrasi database' },
      { value: '16', label: 'model · 36 controller' },
      { value: '139', label: 'tampilan Blade' },
      { value: '5', label: 'komponen perhitungan SHU' },
    ],
    summary: [
      'Koperasi Merah Putih mengikuti praktik koperasi simpan pinjam di Indonesia: anggota dengan dokumen KTP/KK/NPWP, simpanan wajib–pokok–sukarela, pinjaman dengan bunga flat atau menurun, angsuran, dan penutupan buku.',
      'Pengurus mendapat laporan yang dipakai rapat anggota: neraca, arus kas, dan SHU yang dihitung dari lima komponen, lengkap dengan penutupan harian dan bulanan.',
    ],
    challenge: [
      'Perhitungan bunga, denda, dan SHU harus konsisten dengan aturan koperasi — bukan perkiraan.',
      'Keputusan pinjaman melibatkan beberapa orang; jejak persetujuan harus jelas dan tidak bisa diubah diam-diam.',
    ],
    highlights: [
      {
        title: 'Simpanan dan pinjaman lengkap',
        body: 'Setor, tarik, pindah antarsimpanan, kode transaksi otomatis, tanda terima, angsuran, pelunasan dipercepat, dan pengaturan bunga per produk.',
      },
      {
        title: 'Persetujuan bertingkat',
        body: 'Pinjaman melewati Kasir → Admin → Super Admin; setiap keputusan tercatat dengan waktu dan catatan.',
      },
      {
        title: 'Laporan yang bisa dipertanggungjawabkan',
        body: 'Neraca, arus kas, dan SHU; ekspor PDF untuk rapat anggota.',
      },
      {
        title: 'Penutupan buku',
        body: 'Penutupan harian merekonsiliasi kas; penutupan bulanan mengunci periode.',
      },
      {
        title: 'Audit dan pemulihan',
        body: 'Audit trail, backup/restore, RBAC, notifikasi, PWA, dan mode gelap.',
      },
    ],
    facts: [
      { k: 'Stack', v: 'Laravel 13 · PHP 8.3 · Bootstrap · Chart.js · Alpine.js · dompdf · QR Code' },
      { k: 'Skala', v: '37 migrasi · 16 model · 36 controller · 139 tampilan Blade' },
      { k: 'Keamanan', v: 'Spatie Permission · Activitylog · backup & restore' },
      { k: 'Fitur', v: 'PWA · mode gelap · penutupan harian & bulanan' },
    ],
  },

  {
    slug: 'roudlotul-quran',
    problem: 'Pengurus asrama perlu menerbitkan berita dan foto kegiatan tanpa meminta perubahan kode.',
    contribution: 'Saya membuat panel editor berita dan galeri serta halaman publik yang menampilkan isinya.',
    decision: 'Saya merender berita di server dengan Blade agar pengunjung tetap bisa membaca saat JavaScript tidak berjalan.',
    outcome: 'Pengurus dapat memperbarui berita dari panel Filament. Daftar berita dan kategorinya bisa dilihat di situs publik.',
    title: "Roudlotul Qur'an",
    tagline:
      'Pengurus asrama bisa memperbarui berita dan galeri sendiri tanpa mengubah kode.',
    kind: 'Situs & CMS',
    category: 'web',
    year: '2026',
    role: 'Full-stack developer',
    liveUrl: 'https://www.roudlotul-quran.web.id',
    newsUrl: 'https://www.roudlotul-quran.web.id/berita',
    featured: true,
    order: 4,
    cover: 'roudlotul-quran/beranda.webp',
    coverAlt: 'Beranda situs Roudlotul Qur\'an dengan foto halaman asrama.',
    accent: '#7ecb8a',
    stack: ['Laravel 13', 'Filament 5', 'Blade', 'CSS & JS statis', 'PostgreSQL'],
    metrics: [
      { value: '25', label: 'berkas tes — publik, keamanan, admin' },
      { value: '16', label: 'migrasi · 11 model' },
      { value: '24', label: 'tampilan Blade' },
      { value: 'Filament 5', label: 'panel pengelolaan berita dan galeri' },
    ],
    summary: [
      "Situs resmi Pondok Pesantren Roudlotul Qur'an: profil, kegiatan, galeri, berita, dan pendaftaran. Pengurus mengelola berita, kegiatan, dan galeri lewat panel Filament 5.",
      'Halaman publiknya sengaja tidak memakai framework front-end: Blade dengan CSS dan JavaScript statis, jadi tetap cepat, tetap utuh tanpa JavaScript, dan ramah pembaca layar.',
    ],
    challenge: [
      'Pengurus tidak mau direpotkan urusan teknis; mereka butuh panel yang jelas untuk menulis berita dan mengunggah galeri.',
      'Banyak pengunjung datang dari ponsel dengan koneksi tidak stabil, sebagian dengan pembaca layar.',
    ],
    highlights: [
      {
        title: 'Konten dari database',
        body: 'Berita dengan kategori dan slug, galeri, kegiatan per kelompok, dan sambutan — semuanya bisa diubah tanpa menyentuh kode.',
      },
      {
        title: 'Aksesibel dan tetap jalan tanpa JS',
        body: 'Skip link, aria-current, lightbox <dialog>, dukungan prefers-reduced-motion; navigasi tetap berfungsi saat JavaScript mati.',
      },
      {
        title: 'Cepat dan aman',
        body: 'CSP, security headers, dan caching respons; halaman publik hampir tanpa JavaScript.',
      },
      {
        title: 'Panel Filament 5',
        body: 'Editor berita, unggahan galeri, dan pengaturan situs dalam satu panel admin.',
      },
      {
        title: 'SEO dasar yang rapi',
        body: 'Meta per halaman, sitemap, URL bersih, dan halaman 404 kustom.',
      },
    ],
    facts: [
      { k: 'Stack', v: 'Laravel 13 · Filament 5 · Blade · CSS & JS statis · PostgreSQL' },
      { k: 'Skala', v: '16 migrasi · 11 model · 24 tampilan Blade' },
      { k: 'Kualitas', v: '25 berkas tes — halaman publik, header keamanan, akses admin, caching' },
      { k: 'Status', v: 'Live di www.roudlotul-quran.web.id' },
    ],
    shots: [
      {
        src: 'roudlotul-quran/galeri.webp',
        alt: 'Halaman galeri situs Roudlotul Qur\'an.',
        caption: 'Galeri — lightbox <dialog> tanpa pustaka',
      },
      {
        src: 'roudlotul-quran/berita.webp',
        alt: 'Halaman daftar berita situs Roudlotul Qur\'an.',
        caption: 'Berita dengan filter kategori',
      },
      {
        src: 'roudlotul-quran/profil.webp',
        alt: 'Halaman profil situs Roudlotul Qur\'an.',
        caption: 'Profil — konten dari database',
      },
      {
        src: 'roudlotul-quran/kegiatan.webp',
        alt: 'Halaman kegiatan situs Roudlotul Qur\'an.',
        caption: 'Kegiatan per kelompok',
      },
    ],
  },

  {
    slug: 'yolo11-vision',
    problem: 'Setelah pembaruan OpenCV, model lama tidak bisa dimuat. Memproses seluruh gambar juga memperlambat deteksi wajah di CPU.',
    contribution: 'Saya memindahkan deteksi ke YOLO11 ONNX dan mengukur waktu pemrosesan di CPU.',
    decision: 'Saya membatasi pencarian wajah ke area orang yang terdeteksi agar CPU tidak memproses seluruh gambar lagi.',
    outcome: 'Pada CPU dengan 10 orang per frame, waktu turun dari 2.186,5 ms menjadi 1.009,7 ms per frame, atau sekitar 2,2× pada skenario ini.',
    title: 'YOLO11 Vision Pipeline',
    tagline:
      'Deteksi wajah di CPU lebih cepat saat pencarian dibatasi ke area orang dalam gambar.',
    kind: 'Computer vision',
    category: 'ai',
    year: '2026',
    role: 'Computer vision engineer',
    featured: true,
    order: 5,
    motif: 'bbox',
    accent: '#7aa2ff',
    stack: ['Python 3.11', 'YOLO11n ONNX', 'ONNX Runtime', 'OpenCV 5', 'YuNet', 'ViT'],
    metrics: [
      { value: '92/100', label: 'audit internal dengan catatan terbuka' },
      { value: '≈ 2,2×', label: 'percepatan di CPU, 10 orang per frame' },
      { value: '80', label: 'kelas COCO pada model 10,9 MB' },
      { value: '4', label: 'model dalam satu pipeline' },
    ],
    summary: [
      'Proyek ini sebelumnya memakai MobileNetSSD lewat cv2.dnn.readNetFromCaffe(). OpenCV 5 menghapus importer Caffe, jadi model lama tidak bisa dimuat lagi. Penggantinya: YOLO11n ONNX di atas ONNX Runtime dengan preprocessing letterbox dan NMS yang ditulis sendiri.',
      'Di atas deteksi orang ada pipeline kedua: YuNet untuk wajah, dua model ViT untuk perkiraan usia dan gender, tracker IoU, penghalusan temporal, dan penjadwal inferensi berbasis event.',
    ],
    challenge: [
      'Migrasi tidak boleh sekadar "jalan" — harus ada bukti bahwa model termuat, mendeteksi, dan tidak bergantung pada Caffe atau TensorFlow.',
      'Perkiraan usia bergoyang puluhan tahun saat wajah berpindah antar-frame; akurasinya bergantung pada asosiasi wajah ke orang yang benar.',
    ],
    highlights: [
      {
        title: 'Gerbang verifikasi, bukan klaim',
        body: 'verify_detection.py memuat model, mendeteksi gambar nyata, menjalankan video tanpa jendela, dan gagal bila masih ada importer Caffe/TensorFlow.',
      },
      {
        title: 'Preprocessing dan NMS sendiri',
        body: 'Letterbox 640×640, transpose, dan NMS IoU 0,45 ditulis eksplisit, dengan CLI --image/--conf/--output/--headless.',
      },
      {
        title: 'Optimasi yang diukur',
        body: 'Pada CPU dengan satu orang, waktu turun dari 464,8 ms menjadi 257,4 ms per frame. Hasilnya bergantung pada skenario.',
      },
      {
        title: 'Batas estimasi usia',
        body: 'Laporan menemukan ayunan ±20 tahun dari align_scale, sasaran scheduler max_age_frames 30 → 15, dan kontaminasi lintas-track dari IoU — lalu mengukur perbaikannya.',
      },
      {
        title: 'Tracking dan smoothing',
        body: 'Tracker IoU greedy, median window, dan histeresis supaya label usia/gender tidak berkedip.',
      },
      {
        title: 'Satu laporan per tahap',
        body: 'Tahap yang gagal gate ditandai gagal, bukan diloloskan diam-diam. Rekomendasi diberikan sebelum default diubah.',
      },
    ],
    facts: [
      { k: 'Runtime', v: 'Python 3.11 · OpenCV 5.0 · ONNX Runtime 1.23 · NumPy 2.4' },
      { k: 'Model', v: 'yolo11n.onnx (10,9 MB) · YuNet · ViT usia · ViT gender' },
      { k: 'Kinerja', v: '257,4 ms/frame (1 orang) · 1.009,7 ms/frame (10 orang), CPU' },
      { k: 'Batas pengujian', v: 'Deteksi wajah pada seluruh gambar mencapai cakupan 71,4%, di bawah ambang 78,6%.' },
    ],
  },

  {
    slug: 'peminjaman-alat',
    problem: 'Petugas sekolah perlu tahu alat mana yang masih tersedia dan siapa yang terlambat mengembalikan.',
    contribution: 'Saya membuat alur pengajuan, persetujuan, dan verifikasi pengembalian alat.',
    decision: 'Saya mengurangi stok saat permintaan disetujui agar pengajuan yang ditolak tidak mengubah ketersediaan.',
    outcome: 'Setelah pengembalian diverifikasi, stok kembali dan petugas dapat memeriksa kondisi alat serta denda.',
    title: 'Peminjaman Alat',
    tagline:
      'Peminjaman inventaris dengan tiga peran, persetujuan, denda keterlambatan, dan laporan yang bisa diekspor.',
    kind: 'Aplikasi web',
    category: 'web',
    year: '2026',
    role: 'Full-stack developer',
    order: 6,
    motif: 'flow',
    accent: '#8fd3c7',
    stack: ['Django 5.2 LTS', 'Python 3.11', 'MySQL 8', 'Bootstrap 5.3', 'Chart.js 4'],
    metrics: [
      { value: '3', label: 'peran: admin, petugas, peminjam' },
      { value: '6', label: 'aplikasi Django' },
      { value: '70', label: 'berkas Python · 33 template' },
      { value: '5', label: 'jenis alat maksimum per transaksi' },
    ],
    summary: [
      'Aplikasi peminjaman alat untuk sekolah: petugas mengelola data alat, peminjam mengajukan, dan admin memutuskan. Stok bergerak sendiri ketika pengajuan disetujui dan ketika pengembalian diverifikasi.',
      'Dibangun dengan Django 5.2 LTS di atas MySQL 8, dengan Bootstrap 5.3 dan Chart.js 4 untuk grafik dashboard.',
    ],
    challenge: [
      'Tiga peran dengan hak berbeda harus dijaga di server, bukan hanya dengan menyembunyikan tombol.',
      'Denda dan kondisi alat saat dikembalikan harus dihitung dan dicatat, bukan diketik manual.',
    ],
    highlights: [
      {
        title: 'Alur pengajuan',
        body: 'Peminjam mengajukan hingga lima jenis alat per transaksi; petugas menyetujui atau menolak dengan alasan.',
      },
      {
        title: 'Stok konsisten',
        body: 'Stok berkurang saat disetujui dan kembali saat pengembalian diverifikasi; tidak ada stok minus.',
      },
      {
        title: 'Denda otomatis',
        body: 'Keterlambatan dihitung dari tanggal rencana kembali; kondisi alat dicatat saat pengembalian.',
      },
      {
        title: 'Laporan dan ekspor',
        body: 'Filter rentang tanggal, ekspor CSV, halaman cetak, dan log aktivitas.',
      },
      {
        title: 'Keamanan di backend',
        body: 'Decorator role_required, pemeriksaan kepemilikan objek, CSRF token, dan hashing password bawaan Django.',
      },
    ],
    facts: [
      { k: 'Stack', v: 'Django 5.2 LTS · Python 3.11 · MySQL 8 · Bootstrap 5.3 · Chart.js 4' },
      { k: 'Struktur', v: '6 aplikasi · 70 berkas Python · 33 template' },
      { k: 'Peran', v: 'Admin · Petugas · Peminjam' },
      { k: 'Fitur', v: 'Persetujuan · denda · ekspor CSV · log aktivitas' },
    ],
  },

  {
    slug: 'lapara-wifi-master',
    problem: 'Pengelola perangkat perlu membaca log dan mengelola berkas tanpa server tambahan.',
    contribution: 'Saya mengerjakan antarmuka web tertanam, validasi templat, dan catatan rilis.',
    decision: 'Saya memisahkan pembuatan dan pemeriksaan templat agar masalah tampilan bisa ditemukan sebelum rilis.',
    outcome: 'Antarmuka pada perangkat menyatukan pengelolaan berkas dan log. Perubahannya dicatat per versi.',
    title: 'Lapara WiFi Master',
    tagline:
      'Perangkat audit keamanan Wi-Fi portabel: antarmuka web tertanam, pipeline template portal, dan rilis berversi.',
    kind: 'Desktop & embedded',
    category: 'desktop',
    year: '2024–2026',
    role: 'Firmware & tools developer',
    order: 7,
    motif: 'waves',
    accent: '#f2c14e',
    stack: ['ESP32', 'C/C++', 'Web UI tertanam', 'Python tools'],
    metrics: [
      { value: '21', label: 'entri catatan versi' },
      { value: '3.2.2', label: 'versi rilis terakhir' },
      { value: '2', label: 'skrip pipeline template portal' },
      { value: '1', label: 'antarmuka web untuk semua mode' },
    ],
    summary: [
      'Lapara WiFi Master adalah perangkat audit keamanan jaringan nirkabel berbasis ESP32 dengan antarmuka web. Saya mengerjakan sisi perangkat lunak: template portal web, skrip validasi, dan siklus rilis yang terdokumentasi dari V 1.1 sampai V 3.2.2.',
      'Perangkat ini untuk pendidikan dan jaringan milik sendiri — manualnya mencantumkan peringatan penggunaan etis secara eksplisit.',
    ],
    challenge: [
      'Perangkat dengan memori terbatas harus menyajikan UI yang lengkap — scan, manajemen berkas, dan log — tanpa server eksternal.',
      'Setiap fitur baru berisiko merusak template portal; perlu gerbang validasi sebelum rilis.',
    ],
    highlights: [
      {
        title: 'Antarmuka web tertanam',
        body: 'Scan AP dan station, pemindaian SSID tersembunyi, manajemen berkas, log, dan mode detektor — dari satu halaman yang dilayani perangkat.',
      },
      {
        title: 'Pipeline template',
        body: 'build_portal_templates.py membangun template portal dari sumber; validate_templates.py memeriksa hasilnya sebelum dirilis.',
      },
      {
        title: 'Rilis yang bisa ditelusuri',
        body: 'catatan versi mencatat setiap fitur, perbaikan, dan perubahan — termasuk perbaikan Rogue WiFi di V 3.2.2.',
      },
      {
        title: 'Etika sebagai bagian dari produk',
        body: 'Peringatan "hanya untuk pendidikan" ada di manual dan tidak bisa terlewat.',
      },
    ],
    facts: [
      { k: 'Platform', v: 'ESP32 · C/C++ · web UI tertanam' },
      { k: 'Rilis', v: 'V 1.1 → V 3.2.2 · 21 entri catatan versi' },
      { k: 'Tools', v: 'build_portal_templates.py · validate_templates.py' },
      { k: 'Penggunaan', v: 'Pendidikan dan jaringan milik sendiri' },
    ],
  },

  {
    slug: 'toko-elektronik',
    problem: 'Pengelola toko perlu membaca tren penjualan dari dasbor tanpa memasang pustaka grafik.',
    contribution: 'Saya membangun dasbor PHP dan menggambar grafik penjualan dengan Canvas.',
    decision: 'Saya memakai Canvas 2D bawaan browser agar grafik tidak bergantung pada layanan eksternal.',
    outcome: 'Dasbor menyajikan data penjualan dalam grafik tanpa pustaka grafik tambahan.',
    title: 'Toko Elektronik UKK',
    tagline:
      'Admin toko elektronik tanpa framework: PDO, CSRF, grafik Canvas, dan animasi requestAnimationFrame.',
    kind: 'PHP native',
    category: 'web',
    year: '2026',
    role: 'Full-stack developer',
    order: 8,
    motif: 'chart',
    accent: '#c58bff',
    stack: ['PHP 8', 'MySQL', 'PDO', 'Canvas API', 'requestAnimationFrame'],
    metrics: [
      { value: '0', label: 'framework — PHP native' },
      { value: '0', label: 'pustaka CSS / grafik eksternal' },
      { value: 'PDO', label: 'kueri dengan parameter terikat' },
      { value: '2', label: 'font disimpan sendiri (DM Sans, Inter)' },
    ],
    summary: [
      'Proyek Ujian Kompetensi Keahlian: aplikasi admin toko elektronik yang dibangun dengan PHP native dan MySQL — tanpa framework, tanpa pustaka CSS, tanpa pustaka grafik.',
      'Semua ditulis tangan: koneksi PDO dengan prepared statement, token CSRF di setiap formulir, validasi unggahan, grafik di Canvas API, dan animasi antarmuka dengan requestAnimationFrame.',
    ],
    challenge: [
      'Tanpa pustaka, setiap grafik dan animasi harus ditulis manual — tetapi hasilnya harus tetap rapi dan cepat.',
      'Formulir admin harus aman walau tanpa framework yang menyediakan proteksi bawaan.',
    ],
    highlights: [
      {
        title: 'Grafik tanpa pustaka',
        body: 'Dashboard menggambar grafik penjualan langsung di <canvas> dengan Canvas 2D API.',
      },
      {
        title: 'Animasi yang halus',
        body: 'Transisi antarmuka memakai requestAnimationFrame, bukan hanya CSS.',
      },
      {
        title: 'Aman dari dasar',
        body: 'PDO prepared statements, token CSRF, validasi tipe berkas, dan escaping output.',
      },
      {
        title: 'Tampilan mandiri',
        body: 'Font DM Sans dan Inter disimpan sendiri; tidak bergantung CDN.',
      },
    ],
    facts: [
      { k: 'Stack', v: 'PHP 8 · MySQL · PDO · Canvas API' },
      { k: 'Tampilan', v: 'CSS & JS ditulis sendiri · font lokal' },
      { k: 'Keamanan', v: 'Prepared statements · CSRF token · validasi unggahan' },
      { k: 'Isi', v: 'Dashboard, CRUD produk, grafik penjualan, pengaturan, tentang' },
    ],
  },

  {
    slug: 'siperpus',
    problem: 'Petugas perpustakaan perlu mengetahui siapa yang meminjam buku dan berapa eksemplar yang tersedia.',
    contribution: 'Saya menghubungkan data anggota, buku, dan transaksi peminjaman.',
    decision: 'Saya memisahkan logika stok dari tampilan agar peminjaman dan pengembalian memperbarui data buku yang sama.',
    outcome: 'Stok berkurang saat buku dipinjam dan kembali saat buku dikembalikan. Dasbor menampilkan peminjaman aktif.',
    title: 'SiPerpus',
    tagline:
      'Aplikasi perpustakaan: anggota, buku, dan peminjaman — PHP native dengan struktur MVC kecil.',
    kind: 'PHP native',
    category: 'web',
    year: '2026',
    role: 'Full-stack developer',
    order: 9,
    motif: 'shelf',
    accent: '#5ad1a0',
    stack: ['PHP 8', 'MySQL', 'PDO', 'MVC manual'],
    metrics: [
      { value: '3', label: 'model: Anggota, Buku, Peminjaman' },
      { value: '1', label: 'front controller: index.php' },
      { value: '0', label: 'framework · 0 dependensi' },
      { value: '3', label: 'entitas inti perpustakaan' },
    ],
    summary: [
      'Aplikasi perpustakaan sekolah untuk mengelola anggota, buku, dan transaksi peminjaman. Strukturnya sengaja dibuat mirip MVC: index.php sebagai front controller, folder models untuk data, dan views untuk tampilan.',
      'Cocok untuk belajar bagaimana request, model, dan tampilan bisa dipisahkan tanpa framework.',
    ],
    challenge: [
      'Menjaga kode tetap terstruktur tanpa framework — pemisahan data dan tampilan harus disiplin.',
    ],
    highlights: [
      {
        title: 'Model terpisah',
        body: 'Anggota, Buku, dan Peminjaman masing-masing punya kelas sendiri dengan PDO yang diinjeksi.',
      },
      {
        title: 'Transaksi peminjaman',
        body: 'Stok tersedia berkurang saat dipinjam dan kembali saat dikembalikan; peminjaman aktif dihitung di dashboard.',
      },
      {
        title: 'Tanpa dependensi',
        body: 'Front controller sederhana; skema MySQL lengkap ada di database.sql.',
      },
    ],
    facts: [
      { k: 'Stack', v: 'PHP 8 · MySQL · PDO' },
      { k: 'Struktur', v: 'index.php · models/ · views/ · config/' },
      { k: 'Model', v: 'Anggota · Buku · Peminjaman' },
    ],
  },
];

export const sortedProjects = [...projects].sort((a, b) => a.order - b.order);
export const featuredProjects = sortedProjects.filter((p) => p.featured);

export function nextProject(slug: string): Project {
  const list = sortedProjects;
  const i = list.findIndex((p) => p.slug === slug);
  return list[(i + 1) % list.length];
}

export function countByCategory(id: 'all' | CategoryId): number {
  return id === 'all' ? projects.length : projects.filter((p) => p.category === id).length;
}

export function getProject(slug: ProjectSlug): Project {
  const project = projects.find((item) => item.slug === slug);
  if (!project) throw new Error(`Slug proyek tidak ditemukan: ${slug}`);
  return project;
}

// Kurasi beranda terpisah dari lima entri featured pada CV.
const homeSlugs: ProjectSlug[] = ['assetcare', 'roudlotul-quran', 'yolo11-vision'];
export const homeProjects = homeSlugs.map(getProject);
