// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Ganti dengan domain final setelah deploy (juga dipakai untuk canonical, OG, sitemap, RSS).
export default defineConfig({
  site: 'https://muhammadfianto.vercel.app',
  output: 'static',
  // Output is directory-style (/proyek/slug/index.html); keep canonical, sitemap,
  // RSS and internal links on the same trailing-slash URL so nothing is duplicated.
  trailingSlash: 'always',
  // Astro 7 defaults to JSX whitespace handling which drops spaces between inline
  // elements. `true` keeps the HTML-aware behavior so text never glues together.
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/cv'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Vite 8 (Lightning CSS) drops vendor prefixes unless we declare targets.
      cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'],
    },
  },
});
