// App Store screenshots from the real app (general board, day theme).
// Run: npm run build && npx vite preview --port 4173 & node scripts/app-store-screenshots.cjs
const { chromium } = require('playwright');
const OUT = 'docs/app-store/screenshots/';
const devices = {
  'iphone-6.9': { viewport: { width: 440, height: 956 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
  'ipad-13-portrait': { viewport: { width: 1024, height: 1366 }, deviceScaleFactor: 2, hasTouch: true },
  'ipad-13-landscape': { viewport: { width: 1366, height: 1024 }, deviceScaleFactor: 2, hasTouch: true },
};
const tapWord = async (p, re) => { await p.getByRole('button', { name: re }).first().click(); await p.waitForTimeout(1000); };

(async () => {
  const b = await chromium.launch();
  for (const [name, d] of Object.entries(devices)) {
    const c = await b.newContext({ ...d, reducedMotion: 'reduce' });
    const p = await c.newPage();
    await p.goto('http://localhost:4173/');
    await p.waitForTimeout(500);
    await p.evaluate(() => {
      const s = JSON.parse(localStorage.getItem('sesimvar:v1'));
      s.settings.theme = 'day';
      s.settings.motion = false;
      localStorage.setItem('sesimvar:v1', JSON.stringify(s));
    });
    await p.reload();
    await p.waitForTimeout(900);
    // 1. A sentence with suggestions: "Su istiyorum" in Günlük.
    await p.getByRole('button', { name: 'Günlük', exact: true }).click();
    await tapWord(p, /^Su$/);
    await p.screenshot({ path: `${OUT}${name}-1-oneriler.jpg`, type: 'jpeg', quality: 90 });
    await tapWord(p, /^Öneri: İstiyorum/);
    await p.screenshot({ path: `${OUT}${name}-2-cumle.jpg`, type: 'jpeg', quality: 90 });
    // 3. "Kolum acıyor" in Vücut.
    await p.getByRole('button', { name: 'Hepsini temizle' }).click();
    await p.getByRole('button', { name: 'Vücut', exact: true }).click();
    await tapWord(p, /^Kol( |$)/);
    await tapWord(p, /^Öneri: Acıyor/);
    await p.screenshot({ path: `${OUT}${name}-3-kolum-aciyor.jpg`, type: 'jpeg', quality: 90 });
    // 4. Ayarlar: adding a ready-made picture.
    await p.goto('http://localhost:4173/#ayarlar');
    await p.reload();
    await p.waitForTimeout(900);
    await p.getByRole('button', { name: /^Duygu$/ }).first().click();
    await p.waitForTimeout(400);
    await p.screenshot({ path: `${OUT}${name}-4-ayarlar.jpg`, type: 'jpeg', quality: 90 });
    await c.close();
    console.log('done', name);
  }
  await b.close();
})();
