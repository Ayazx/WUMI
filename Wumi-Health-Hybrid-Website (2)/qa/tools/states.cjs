// Product close-ups in their real interactive states.
// Usage: node states.cjs <outDir> <width> <theme> [dpr] [base]
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const [out, wArg, theme, dprArg, baseArg] = process.argv.slice(2);
  const w = +wArg, h = w <= 480 ? 844 : 900, base = baseArg || 'http://127.0.0.1:4103';
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: +(dprArg || 1), reducedMotion: 'reduce', isMobile: w <= 480, hasTouch: w <= 480 });
  await ctx.addInitScript(t => { try { localStorage.setItem('wumi-theme', t); } catch {} }, theme);
  const page = await ctx.newPage();
  // Close-ups are of the specimen alone: the sticky site header is kept out of the frame.
  await page.addInitScript(() => addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = '[data-wumi-header]{visibility:hidden!important}'; document.head.append(s); }));
  const tag = w + '-' + theme;
  const shot = async (locator, name) => { await locator.scrollIntoViewIfNeeded(); await page.waitForTimeout(250); await locator.screenshot({ path: `${out}/${name}-${tag}.jpg`, type: 'jpeg', quality: 88 }); };
  const press = async (locator) => { await locator.scrollIntoViewIfNeeded(); await locator.click(); await page.waitForTimeout(200); };

  await page.goto(base + '/', { waitUntil: 'networkidle' });
  const hero = page.locator('#hero [data-consent-demo]').first();
  await shot(hero, 'consent-1-pending');
  await press(hero.locator('[data-wc-read]'));
  await shot(hero, 'consent-2-read-refused');
  await press(hero.locator('[data-wc-allow]'));
  await press(hero.locator('[data-wc-read]'));
  await hero.locator('.wc-history summary').click();
  await shot(hero, 'consent-3-approved-read-receipt');
  await hero.locator('.wc-history summary').click();
  await press(hero.locator('[data-wc-deny]'));
  await press(hero.locator('[data-wc-read]'));
  await shot(hero, 'consent-4-revoked-read-refused');

  const demo = page.locator('[data-product-demo]').first();
  const tab = (name) => press(demo.locator('[data-wd-view="' + name + '"]'));
  await tab('encounter');
  await shot(demo, 'workspace-1-clinician-encounter');
  await press(demo.locator('[data-wd-action="review"]'));
  await press(demo.locator('[data-wd-action="sign"]'));
  await shot(demo, 'workspace-2-encounter-signed');
  await tab('consent');
  await shot(demo, 'workspace-3-consents-vault-pending');
  await press(demo.locator('[data-wd-action="allow"]'));
  await tab('encounter');
  await press(demo.locator('[data-wd-action="read"]'));
  await tab('consent');
  await shot(demo, 'workspace-4-consents-vault-approved-and-read');
  await tab('pharmacy');
  await shot(demo, 'workspace-5-pharmacy-masked');
  await press(demo.locator('[data-wd-action="claim"]'));
  await shot(demo, 'workspace-6-pharmacy-claimed-blocked');
  await press(demo.locator('[data-wd-action="hold"]'));
  await shot(demo, 'workspace-7-pharmacy-hold');

  const rails = page.locator('[data-rails-demo]');
  await shot(rails, 'rails-1-ready');
  await press(rails.locator('[data-wrd-run="denied"]'));
  await page.waitForFunction(() => document.querySelector('[data-rails-demo]').dataset.wrdStage === 'denied', null, { timeout: 8000 });
  await shot(rails, 'rails-2-denied');
  await press(rails.locator('[data-wrd-run="granted"]'));
  await page.waitForFunction(() => document.querySelector('[data-rails-demo]').dataset.wrdStage === 'granted', null, { timeout: 8000 });
  await shot(rails, 'rails-3-granted-read-recorded');

  const phone = page.locator('[data-patient-phone]').first();
  for (const f of ['All', 'Views', 'Changes', 'Emergency']) {
    await press(phone.locator('[data-pp-filter="' + f + '"]'));
    await shot(phone, 'access-history-' + f.toLowerCase());
  }

  await page.goto(base + '/about', { waitUntil: 'networkidle' });
  const folder = page.locator('.sec-folder-details');
  const frame = page.locator('[data-folder-scroll]').first();
  await shot((await frame.count()) ? frame : folder, 'folder-1-closed');
  await press(folder.locator('summary'));
  await page.waitForTimeout(500);
  await shot((await frame.count()) ? frame : folder, 'folder-2-open');

  await page.goto(base + '/security', { waitUntil: 'networkidle' });
  const chain = page.locator('[data-chain]');
  await shot(chain, 'audit-1-ready');
  await press(chain.locator('[data-chain-verify]'));
  await page.waitForFunction(() => document.querySelector('[data-chain-status]').dataset.result === 'ok');
  await shot(chain, 'audit-2-verified');
  await chain.locator('[value="altered"]').check();
  await press(chain.locator('[data-chain-verify]'));
  await page.waitForFunction(() => document.querySelector('[data-chain-status]').dataset.result === 'failed');
  await shot(chain, 'audit-3-edited-entry-detected');
  await browser.close();
  console.log('captured', fs.readdirSync(out).filter(f => f.includes(tag)).length, 'states for', tag);
})().catch(e => { console.error(e.message.slice(0, 600)); process.exit(1); });
