/**
 * Generates Open Graph cards (1200x630 PNG) into public/og/.
 * Run: node scripts/og.mjs
 */
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { site } from '../src/data/site.ts';
import { projects } from '../src/data/projects.ts';

const OUT = 'public/og';
await mkdir(OUT, { recursive: true });

const W = 1200;
const H = 630;

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const approx = (text, size, factor = 0.52) => text.length * size * factor;

const wrap = (text, size, maxWidth, factor = 0.52, maxLines = 3) => {
  const words = String(text).split(/\s+/);
  const lines = [];
  let line = '';
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (approx(next, size, factor) > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    kept[maxLines - 1] = kept[maxLines - 1].replace(/[.,;:]?$/, '…');
    return kept;
  }
  return lines;
};

const card = ({ accent = '#c9f45c', kicker, title, subtitle = '', chips = [], watermark = '' }) => {
  const titleSize = title.length > 42 ? 76 : title.length > 24 ? 92 : 112;
  const titleLines = wrap(title, titleSize, 1000, 0.5, 3);
  const subLines = subtitle ? wrap(subtitle, 27, 960, 0.5, 2) : [];

  const titleTop = 250 - (titleLines.length - 1) * (titleSize * 0.5);
  const titleSvg = titleLines
    .map(
      (line, i) =>
        `<text x="72" y="${titleTop + i * titleSize * 0.98}" font-family="Bricolage Grotesque, Segoe UI, Arial" font-size="${titleSize}" font-weight="700" letter-spacing="-3" fill="#f4f4f0">${esc(line)}</text>`,
    )
    .join('');

  const subTop = titleTop + (titleLines.length - 1) * titleSize * 0.98 + 74;
  const subSvg = subLines
    .map(
      (line, i) =>
        `<text x="74" y="${subTop + i * 36}" font-family="Inter, Segoe UI, Arial" font-size="27" fill="#a5a8b0">${esc(line)}</text>`,
    )
    .join('');

  const chipSvg = chips
    .slice(0, 4)
    .reduce(
      (acc, chip) => {
        const label = esc(chip.length > 22 ? chip.slice(0, 21) + '…' : chip);
        const width = Math.round(approx(label, 18, 0.56) + 34);
        const x = acc.x;
        if (x + width > 1128) return acc;
        acc.parts.push(
          `<rect x="${x}" y="520" width="${width}" height="40" rx="20" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.14)"/>` +
            `<text x="${x + 17}" y="546" font-family="JetBrains Mono, Consolas, monospace" font-size="18" fill="#c9d1d9">${label}</text>`,
        );
        return { x: x + width + 10, parts: acc.parts };
      },
      { x: 72, parts: [] },
    ).parts.join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="glow" cx="12%" cy="-8%" r="80%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.34"/>
      <stop offset="55%" stop-color="${accent}" stop-opacity="0.04"/>
      <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="fade" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0b0d10"/>
      <stop offset="100%" stop-color="#08090b"/>
    </linearGradient>
    <pattern id="grid" width="64" height="64" patternUnits="userSpaceOnUse">
      <path d="M64 0H0V64" fill="none" stroke="rgba(255,255,255,0.045)" stroke-width="1"/>
    </pattern>
    <radialGradient id="gridmask" cx="50%" cy="0%" r="90%">
      <stop offset="0%" stop-color="#fff" stop-opacity="0.9"/>
      <stop offset="70%" stop-color="#fff" stop-opacity="0"/>
    </radialGradient>
    <mask id="m"><rect width="${W}" height="${H}" fill="url(#gridmask)"/></mask>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#fade)"/>
  <rect width="${W}" height="${H}" fill="url(#grid)" mask="url(#m)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <circle cx="1080" cy="120" r="240" fill="${accent}" opacity="0.06"/>
  <circle cx="1120" cy="470" r="180" fill="#8b7cf6" opacity="0.05"/>

  <!-- header -->
  <rect x="72" y="58" width="52" height="52" rx="13" fill="#0e1013" stroke="rgba(255,255,255,0.16)"/>
  <text x="98" y="93" text-anchor="middle" font-family="Segoe UI, Arial" font-size="22" font-weight="700" fill="#f4f4f0">MF</text>
  <circle cx="124" cy="60" r="5" fill="${accent}"/>
  <text x="142" y="82" font-family="Bricolage Grotesque, Segoe UI, Arial" font-size="26" font-weight="600" fill="#f4f4f0">Muhammad Fianto</text>
  <text x="142" y="104" font-family="JetBrains Mono, Consolas, monospace" font-size="17" fill="#8b8f98">${esc(new URL(site.url).hostname)}</text>

  <text x="1128" y="84" text-anchor="end" font-family="JetBrains Mono, Consolas, monospace" font-size="17" letter-spacing="2" fill="${accent}">${esc(kicker)}</text>

  <!-- title -->
  ${titleSvg}
  ${subSvg}

  <!-- footer -->
  <line x1="72" y1="480" x2="1128" y2="480" stroke="rgba(255,255,255,0.1)"/>
  ${chipSvg}
  <text x="1128" y="592" text-anchor="end" font-family="JetBrains Mono, Consolas, monospace" font-size="17" fill="#a5a8b0">${esc(watermark)}</text>
</svg>`;
};

const write = async (name, svg) => {
  const file = `${OUT}/${name}.png`;
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(file);
  console.log('og →', file);
};

await write(
  'home',
  card({
    kicker: 'PORTFOLIO · 2027',
    title: site.headline,
    subtitle: 'Full-stack developer · Sidoarjo, Jawa Timur',
    chips: ['SaaS multi-tenant', 'Visi komputer', 'Aplikasi desktop', 'Situs statis'],
    watermark: `${projects.length} proyek · studi kasus`,
  }),
);

await write(
  'catatan',
  card({
    kicker: 'CATATAN TEKNIS',
    accent: '#8b7cf6',
    title: 'Yang saya pelajari, ditulis.',
    subtitle: 'Keputusan arsitektur, jebakan toolchain, dan angka dari proyek nyata.',
    chips: ['Laravel', 'Multi-tenant', 'Computer vision', 'Astro 7'],
    watermark: new URL(site.url).hostname,
  }),
);

for (const project of projects) {
  await write(
    project.slug,
    card({
      accent: project.accent,
      kicker: project.kind.toUpperCase(),
      title: project.title,
      subtitle: project.tagline,
      chips: project.stack.slice(0, 4),
      watermark: `${project.year} · studi kasus`,
    }),
  );
}

console.log('done.');
