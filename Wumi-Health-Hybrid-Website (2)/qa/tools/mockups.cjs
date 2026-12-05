// Mockup stills of the hybrid: viewport views, full pages and the three mandatory assets in place.
// Usage: node mockups.cjs <outDir> [base]      (ONLY=assets recaptures just the mandatory assets)
// Product close-ups in their interactive states come from states.cjs.
const { chromium } = require('playwright');
const fs = require('fs');
const [out, baseArg] = process.argv.slice(2);
const base = baseArg || 'http://127.0.0.1:4103';
const routes = { home: '/', security: '/security', about: '/about', contact: '/contact', 'request-demo': '/request-demo', 'not-found': '/no-such-page' };
const homeSections = { 'home-2-visit-on-one-surface': '#product', 'home-3-three-rails-one-loop': '#platform', 'home-4-patient-ownership': '#thesis', 'home-5-questions': '#faq', 'home-6-closing-and-footer': 'end' };
const assets = {
  'rails-diagram': ['/', '[data-rails-demo]'],
  'access-history-phone': ['/', '[data-patient-phone]'],
  'patient-record-folder': ['/about', '[data-folder-scroll], .sec-folder-details'],
};
const profiles = [
  { dir: 'desktop', w: 1440, h: 900, dpr: 2, fullDpr: 1 },
  { dir: 'phone', w: 390, h: 844, dpr: 2, fullDpr: 2 },
];
const jpg = (path) => ({ path, type: 'jpeg', quality: 84 });

(async () => {
  for (const d of ['desktop', 'phone', 'full-page', 'mandatory-assets']) fs.mkdirSync(`${out}/${d}`, { recursive: true });
  const browser = await chromium.launch();
  const open = async (p, theme, dpr) => {
    const ctx = await browser.newContext({ viewport: { width: p.w, height: p.h }, deviceScaleFactor: dpr, reducedMotion: 'reduce', colorScheme: theme, isMobile: p.w <= 480, hasTouch: p.w <= 480 });
    await ctx.addInitScript((t) => { try { localStorage.setItem('wumi-theme', t); } catch {} }, theme);
    return [ctx, await ctx.newPage()];
  };
  // Stills are taken with motion at rest so every phrase is in place. At rest the verb band wraps into
  // rows, which most visitors never see, so it is set back to its first moving frame: one row, a
  // second copy behind it, and the pause button.
  const BAND = '.mq{height:56px!important;padding-block:0!important}.mq-run{flex-wrap:nowrap!important;white-space:nowrap!important;display:inline-flex!important}' +
    '.hp-verbs{mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)!important}' +
    '.hp-verbs .mq-glide{width:max-content!important;margin:0!important}.tm-pause{display:grid!important}';
  const go = async (page, path) => {
    await page.goto(base + path, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.addStyleTag({ content: BAND });
    await page.evaluate(() => {
      const run = document.querySelector('.mq-run');
      if (!run) return;
      run.after(run.cloneNode(true));
      document.querySelector('[data-tm-pause]').hidden = false;
    });
    await page.waitForTimeout(500);
  };
  for (const p of profiles) for (const theme of ['light', 'dark']) {
    let [ctx, page] = await open(p, theme, p.dpr);
    for (const [name, path] of Object.entries(process.env.ONLY === 'assets' ? {} : routes)) {
      await go(page, path);
      await page.screenshot(jpg(`${out}/${p.dir}/${name === 'home' ? 'home-1-hero' : name}-${theme}.jpg`));
      if (name !== 'home') continue;
      for (const [label, target] of Object.entries(homeSections)) {
        await page.evaluate((t) => { const el = t === 'end' ? null : document.querySelector(t); scrollTo(0, el ? el.getBoundingClientRect().top + scrollY - 64 : document.documentElement.scrollHeight); }, target);
        await page.waitForTimeout(450);
        await page.screenshot(jpg(`${out}/${p.dir}/${label}-${theme}.jpg`));
      }
    }
    for (const [name, [path, selector]] of Object.entries(assets)) {
      await go(page, path);
      const el = page.locator(selector).first();
      // Show the asset with its section heading when both fit; otherwise centre the asset.
      await el.evaluate((node) => {
        const box = node.getBoundingClientRect(), section = node.closest('section') || document.body;
        const sectionTop = Math.max(0, section.getBoundingClientRect().top + scrollY - 64);
        const fits = box.bottom + scrollY - sectionTop <= innerHeight - 16;
        scrollTo(0, fits ? sectionTop : box.top + scrollY - (innerHeight - Math.min(box.height, innerHeight - 96)) / 2 - 24);
      });
      await page.waitForTimeout(450);
      await page.screenshot(jpg(`${out}/mandatory-assets/${name}-in-page-${p.dir}-${theme}.jpg`));
      await page.addStyleTag({ content: '[data-wumi-header]{visibility:hidden!important}' });
      await el.screenshot(jpg(`${out}/mandatory-assets/${name}-${p.dir}-${theme}.jpg`));
    }
    await ctx.close();
    [ctx, page] = await open(p, theme, p.fullDpr);
    for (const [name, path] of Object.entries(process.env.ONLY === 'assets' ? {} : routes)) {
      await go(page, path);
      await page.screenshot({ ...jpg(`${out}/full-page/${name}-${p.w}-${theme}.jpg`), fullPage: true });
    }
    await ctx.close();
    console.log('captured', p.dir, theme);
  }
  await browser.close();
})().catch((e) => { console.error(e.message.slice(0, 800)); process.exit(1); });
