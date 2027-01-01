// Uji hasil `npm run preview -- --host 127.0.0.1 --port 4321` di tab Chrome khusus.
// npx -y playwriter@latest -s <id> -f scripts/audit.mjs --timeout 300000
const base = 'http://127.0.0.1:4321';
const res = await fetch(`${base}/sitemap-0.xml`);
if (!res.ok) throw new Error(`Sitemap: HTTP ${res.status}`);
const routes = [...(await res.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const missing = '/halaman-uji-tidak-ada/';
routes.push('/cv/', missing);
const pg = await context.newPage();
const errors = [];
pg.on('pageerror', (error) => errors.push(error.message));
pg.on('console', (msg) => {
  if (msg.type() === 'error' && !(msg.location().url === base + missing && msg.text().includes('404'))) {
    errors.push(msg.text());
  }
});
let checked = 0;
let bad = 0;
try {
  await pg.bringToFront();
  await pg.emulateMedia({ reducedMotion: 'reduce' });
  // Chrome menerapkan zoom khusus origin setelah navigasi pertama, bukan di about:blank.
  await pg.goto(base + '/', { waitUntil: 'load' });
  for (const [w, h] of [[320, 640], [390, 844], [1440, 900]]) {
    await pg.setViewportSize({ width: w, height: h });
    const scale = await pg.evaluate(() => [innerWidth, innerHeight]);
    await pg.setViewportSize({ width: Math.round(w * w / scale[0]), height: Math.round(h * h / scale[1]) });
    for (const route of routes) {
      errors.length = 0;
      const response = await pg.goto(base + route, { waitUntil: 'load' });
      const result = await pg.evaluate(async () => {
        await document.fonts.ready;
        const images = Array.from(document.querySelectorAll('img[src]'));
        await Promise.all(images.map(async (img) => {
          img.loading = 'eager';
          await img.decode().catch(() => {});
        }));
        await new Promise(requestAnimationFrame);
        const root = document.documentElement;
        return {
          width: innerWidth,
          overflow: root.scrollWidth - root.clientWidth,
          broken: images.filter((img) => !img.naturalWidth).map((img) => img.currentSrc || img.src),
          heading: document.querySelector('h1')?.innerText,
        };
      });
      const ok = response.status() === (route === missing ? 404 : 200) &&
        (route !== missing || result.heading?.includes('Halaman ini')) &&
        Math.abs(result.width - w) <= 1 && result.overflow <= 1 && !result.broken.length && !errors.length;
      checked++;
      if (!ok) bad++;
      console.log('AUDIT', ok ? 'ok' : 'FAIL', w, route, response.status(), ok ? '' : JSON.stringify({ result, errors }));
    }
  }
} finally {
  await pg.close();
}
console.log(`AUDIT DONE bad=${bad} of ${checked}`);
if (!checked || bad) throw new Error(`Audit gagal: ${bad} dari ${checked}`);
