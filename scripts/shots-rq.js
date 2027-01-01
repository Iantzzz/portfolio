// Captures live Roudlotul Qur'an pages for the portfolio gallery.
const pages = [
  ['https://www.roudlotul-quran.web.id/', 'beranda'],
  ['https://www.roudlotul-quran.web.id/profil', 'profil'],
  ['https://www.roudlotul-quran.web.id/berita', 'berita'],
  ['https://www.roudlotul-quran.web.id/galeri', 'galeri'],
  ['https://www.roudlotul-quran.web.id/kegiatan', 'kegiatan'],
];
const dir = 'C:/laragon/www/portfolio/raw-shots/';
const pg = await context.newPage();
state.page = pg;
await pg.bringToFront();
await pg.setViewportSize({ width: 1440, height: 900 });
for (const [url, name] of pages) {
  try {
    await pg.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await pg.waitForTimeout(2500);
    await pg.screenshot({ path: dir + name + '.png' });
    console.log('SHOT ' + name + ' — ' + (await pg.title()));
  } catch (err) {
    console.log('FAIL ' + name + ': ' + err.message);
  }
}
