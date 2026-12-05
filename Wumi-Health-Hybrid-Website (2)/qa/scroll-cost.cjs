// Attribution for missed frames while wheel-scrolling the top of the homepage with
// the pointer still. Runs the same 10-down / 10-up 24 px wheel gesture as the
// reference harness and reports rAF intervals per variant.
//   node scroll-cost.cjs <base> [rounds=6]
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://127.0.0.1:4103';
const rounds = +(process.argv[3] || 6);
const variants = {
  'as built': (html) => html,
  'no marquee': (html) => html.replace(' data-marquee', ''),
  'no text reveals': (html) => html.replace(/ data-(masklines|rise|words|entry(="hero")?)/g, ''),
  'no marquee, no reveals': (html) => html.replace(' data-marquee', '').replace(/ data-(masklines|rise|words|entry(="hero")?)/g, ''),
};
(async () => {
  const browser = await chromium.launch();
  for (const [name, edit] of Object.entries(variants)) {
    let frames = 0, missed = 0, worst = 0;
    for (let round = 0; round < rounds; round++) {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: 'dark' });
      const page = await ctx.newPage();
      await page.route(base + '/', async (route) => { const r = await route.fetch(); route.fulfill({ response: r, body: edit(await r.text()) }); });
      await page.goto(base + '/', { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      await page.mouse.move(980, 420);
      await page.waitForTimeout(3650);
      await page.evaluate(() => { window.__t = []; const tick = (t) => { window.__t.push(t); window.__raf = requestAnimationFrame(tick); }; window.__raf = requestAnimationFrame(tick); });
      for (const dy of [...Array(10).fill(24), ...Array(10).fill(-24)]) { await page.mouse.wheel(0, dy); await page.waitForTimeout(60); }
      await page.waitForTimeout(250);
      const t = await page.evaluate(() => { cancelAnimationFrame(window.__raf); return window.__t; });
      for (let i = 1; i < t.length; i++) { const d = t[i] - t[i - 1]; frames++; missed += Math.max(0, Math.round(d / 16.667) - 1); worst = Math.max(worst, d); }
      await ctx.close();
    }
    console.log(name.padEnd(24), 'intervals', frames, 'missed 60 Hz slots', missed, '(' + (100 * missed / frames).toFixed(2) + '%)', 'worst', worst.toFixed(1) + ' ms');
  }
  await browser.close();
})();
