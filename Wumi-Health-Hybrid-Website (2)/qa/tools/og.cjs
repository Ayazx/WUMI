// Refreshes the product panel inside three social cards (public/og-*.png) from the built pages.
// The card artwork (logo, headline, rules, footer) is kept; only the framed product capture is replaced.
// Usage: node og.cjs <publicDir> <outDir> [base]     publicDir holds the current cards, outDir receives the new ones
const { chromium } = require('playwright');
const fs = require('fs');
const [pub, out, baseArg] = process.argv.slice(2);
const base = baseArg || 'http://127.0.0.1:4103';
// rect: the old panel's box inside the 1200 x 630 card (left, top, width, height). The new panel is centred on it.
// pad: capture this many CSS px around the element (keeps the spiral behind the hero specimen).
// crop: cut the capture at the old panel height instead of showing all of it.
const cards = {
  'og-home': { path: '/', theme: 'dark', selector: '.hp-stage [data-consent-demo]', rect: [620, 128, 525, 405], radius: 14, pad: 84, crop: true },
  'og-security': { path: '/security', theme: 'light', selector: 'figure.sp-evidence', rect: [628, 132, 509, 397], radius: 13 },
  'og-request-demo': { path: '/request-demo', theme: 'light', selector: '[data-product-demo]', rect: [620, 157, 525, 347], radius: 10, crop: true, width: 1040 },
};
// The area the old panel and its shadow can occupy, between the two rules and clear of the headline.
const CLEAR = [585, 96, 1186, 562];
const uri = (buf) => 'data:image/png;base64,' + buf.toString('base64');

(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  for (const [name, c] of Object.entries(cards)) {
    const ctx = await browser.newContext({ viewport: { width: c.width || 1600, height: 1000 }, deviceScaleFactor: 2, reducedMotion: 'reduce', colorScheme: c.theme });
    await ctx.addInitScript((t) => { try { localStorage.setItem('wumi-theme', t); } catch {} }, c.theme);
    const page = await ctx.newPage();
    await page.goto(base + c.path, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.addStyleTag({ content: '[data-wumi-header]{visibility:hidden!important}' });
    const el = page.locator(c.selector).first();
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const [, , w, h] = c.rect;
    let shot;
    if (c.pad) {
      const box = await el.boundingBox();
      const cw = box.width + c.pad * 2, ch = cw * h / w;
      shot = await page.screenshot({ type: 'png', clip: { x: box.x - c.pad, y: box.y + box.height / 2 - ch / 2, width: cw, height: ch } });
    } else shot = await el.screenshot({ type: 'png' });
    await ctx.close();

    const card = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
    await card.setContent(`<body style="margin:0"><canvas width="1200" height="630" style="display:block"></canvas>
      <div style="position:absolute;left:${c.rect[0]}px;top:${c.rect[1] + h / 2}px;transform:translateY(-50%);width:${w}px;${c.crop ? `max-height:${h}px;` : ''}overflow:hidden;
        border-radius:${c.radius}px;box-shadow:0 0 0 1px rgba(160,200,205,.3),0 22px 48px rgba(0,0,0,.3)"><img src="${uri(shot)}" style="display:block;width:100%"></div></body>`);
    // Paint the old panel out: each row is blended between the clean background on its left and right.
    await card.evaluate(async ([src, [x0, y0, x1, y1]]) => {
      const img = new Image(); img.src = src; await img.decode();
      const g = document.querySelector('canvas').getContext('2d'); g.drawImage(img, 0, 0);
      const d = g.getImageData(0, 0, 1200, 630), px = d.data;
      for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
        const t = (x - x0 + 1) / (x1 - x0 + 1), L = (y * 1200 + x0 - 1) * 4, R = (y * 1200 + x1) * 4, i = (y * 1200 + x) * 4;
        for (let k = 0; k < 3; k++) px[i + k] = px[L + k] + (px[R + k] - px[L + k]) * t;
      }
      g.putImageData(d, 0, 0);
      await Promise.all([...document.images].map((im) => im.decode()));
    }, [uri(fs.readFileSync(`${pub}/${name}.png`)), CLEAR]);
    await card.screenshot({ path: `${out}/${name}.png`, type: 'png' });
    await card.close();
    console.log('wrote', name);
  }
  await browser.close();
})().catch((e) => { console.error(e.message.slice(0, 800)); process.exit(1); });
