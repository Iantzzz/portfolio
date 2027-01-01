// Copies + converts project screenshots into optimised WebP files under
// src/assets/projects/<slug>/. Run with: node scripts/prepare-images.mjs
import sharp from 'sharp';
import { mkdir, readdir, stat } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const www = path.resolve(root, '..');

const jobs = [
  {
    from: path.join(www, 'assetcare/docs/screenshots'),
    to: path.join(root, 'src/assets/projects/assetcare'),
    files: {
      'admin-dashboard.png': 'admin-dashboard.webp',
      'admin-work-orders.png': 'admin-work-orders.webp',
      'admin-work-order-view.png': 'admin-work-order-view.webp',
      'asset-scan-page.png': 'asset-scan-page.webp',
      'field-work-order-desktop.png': 'field-work-order-desktop.webp',
      'field-dashboard-mobile.png': 'field-dashboard-mobile.webp',
      'field-work-order-mobile.png': 'field-work-order-mobile.webp',
      'service-report-page1.png': 'service-report-page1.webp',
      'service-report-page2.png': 'service-report-page2.webp',
    },
  },
  {
    from: path.join(root, 'raw-shots'),
    to: path.join(root, 'src/assets/projects/roudlotul-quran'),
    files: {
      'beranda.png': 'beranda.webp',
      'profil.png': 'profil.webp',
      'berita.png': 'berita.webp',
      'galeri.png': 'galeri.webp',
      'kegiatan.png': 'kegiatan.webp',
    },
  },
];

for (const job of jobs) {
  await mkdir(job.to, { recursive: true });
  for (const [src, dest] of Object.entries(job.files)) {
    const from = path.join(job.from, src);
    try {
      await stat(from);
    } catch {
      console.warn(`skip (missing): ${from}`);
      continue;
    }
    const out = path.join(job.to, dest);
    await sharp(from)
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 82, effort: 5 })
      .toFile(out);
    const info = await stat(out);
    console.log(`${dest} — ${(info.size / 1024).toFixed(0)} KB`);
  }
}
