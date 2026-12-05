// Closing plus footer height on the home page, measured the way the Launchpad's continuity
// script does: getBoundingClientRect().height of #closing and [data-wumi-footer], dark
// theme, reduced motion, standard zoom.   node closing-footer.cjs <label=base> ...
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch(); const out = {};
  for (const arg of process.argv.slice(2)) {
    const [label, base] = arg.split('=');
    for (const [w, h] of [[1440, 900], [390, 844]]) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce', colorScheme: 'dark' });
      await ctx.addInitScript(() => { try { localStorage.setItem('wumi-theme', 'dark'); } catch {} });
      const page = await ctx.newPage();
      await page.goto(base + '/', { waitUntil: 'load' }); await page.evaluate(() => document.fonts.ready); await page.waitForSelector('[data-shell-ready]');
      const m = await page.evaluate(() => { const g = (s) => +document.querySelector(s).getBoundingClientRect().height.toFixed(1); return { closing: g('#closing'), footer: g('[data-wumi-footer]') }; });
      out[label + ' ' + w + 'x' + h] = { ...m, sum: +(m.closing + m.footer).toFixed(1) };
      await ctx.close();
    }
  }
  await browser.close(); console.log(JSON.stringify(out, null, 2));
})();
