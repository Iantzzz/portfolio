export const heroLines = ['Saya membangun', 'aplikasi web untuk', 'kerja sehari-hari.'] as const;

export const site = {
  name: 'Muhammad Fianto',
  short: 'Fianto',
  initials: 'MF',
  role: 'Full-stack Developer',
  roleLong: 'Full-stack developer & UI designer — Laravel, Filament, Django, Python, Astro',
  motto: 'Student. Developer. Visionary.',
  email: 'muhammadfiantoo13@gmail.com',
  phone: '+62 822-3169-3507',
  // Nomor sama dengan format internasional tanpa tanda plus; teks pembuka sudah di-encode.
  whatsapp:
    'https://wa.me/6282231693507?text=Halo%20Fianto%2C%20saya%20melihat%20portfolio%20Anda%20dan%20ingin%20berdiskusi.',
  github: 'https://github.com/Iantzzz',
  githubHandle: '@Iantzzz',
  instagram: 'https://www.instagram.com/fiantz_/',
  instagramHandle: '@fiantz_',
  url: 'https://muhammadfianto.vercel.app',
  // Sumber latar belakang: situs lama milik sendiri.
  oldSite: 'https://iantzzz.github.io',
  timezone: 'Asia/Jakarta',
  timezoneLabel: 'WIB',
  location: 'Sidoarjo, Jawa Timur',
  locationCity: 'Sidoarjo',
  locationRegion: 'Jawa Timur',
  school: "SMK Telekomunikasi Darul 'Ulum",
  org: 'OSIS — bidang keagamaan',
  availability: 'Terbuka untuk proyek 2027',
  year: 2027,
  quote: 'Code is not just syntax and logic. It is a bridge between imagination and reality.',
  age: 18,
  headline: heroLines.join(' '),
  description:
    'Muhammad Fianto, full-stack developer asal Sidoarjo. Lihat aplikasi web untuk teknisi, situs yang dikelola pengurus asrama, dan pengukuran YOLO11 di CPU.',
  contactPrompt: 'Ceritakan pekerjaan yang ingin kamu permudah, siapa yang akan menggunakannya, dan kapan dibutuhkan.',
} as const;

export const navItems = [
  { href: '/#proyek', label: 'Proyek', index: '01' },
  { href: '/#tentang', label: 'Tentang', index: '02' },
  { href: '/#keahlian', label: 'Keahlian', index: '03' },
  { href: '/#catatan-teaser', label: 'Catatan', index: '04' },
  { href: '/#kontak', label: 'Kontak', index: '05' },
] as const;

export const socials = [
  { label: 'GitHub', href: 'https://github.com/Iantzzz', handle: '@Iantzzz' },
  { label: 'Instagram', href: 'https://www.instagram.com/fiantz_/', handle: '@fiantz_' },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/6282231693507?text=Halo%20Fianto%2C%20saya%20melihat%20portfolio%20Anda%20dan%20ingin%20berdiskusi.',
    handle: '+62 822-3169-3507',
  },
  { label: 'Email', href: 'mailto:muhammadfiantoo13@gmail.com', handle: 'muhammadfiantoo13@gmail.com' },
  { label: 'CV', href: '/cv/', handle: 'Cetak / simpan PDF' },
] as const;
