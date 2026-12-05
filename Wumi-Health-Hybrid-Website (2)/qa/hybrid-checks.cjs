// Hybrid-specific checks that the reference harness does not cover: Offline text
// effects (carry-over safety), forms with fixtures, FAQ, aliases, header clearance.
//   node hybrid-checks.cjs [baseUrl] [distDir]
// Emulated Chromium only. No request leaves the machine: every non-local request is
// aborted and counted, and the intake endpoint is answered by a fixture.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE = process.argv[2] || 'http://127.0.0.1:4103';
const DIST = process.argv[3] || require('path').resolve(__dirname, '../site/dist');
const ROUTES = ['/', '/security', '/about', '/contact', '/request-demo'];
const results = [];
const outbound = [];
let failures = 0;

function record(name, ok, detail = '') {
  results.push({ name, ok, detail: String(detail).slice(0, 400) });
  if (!ok) failures++;
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail && !ok ? '  ' + String(detail).slice(0, 400) : ''));
}
async function check(name, fn) {
  try { const detail = await fn(); record(name, true, detail || ''); }
  catch (error) { record(name, false, error.message); }
}
function expect(condition, message) { if (!condition) throw new Error(typeof message === 'string' ? message : JSON.stringify(message)); }

// Runs in the page. Lists reveal targets that are on screen but not readable.
const DETECTOR = `window.__hiddenReveals = () => {
  const out = [];
  const settled = (s) => { const t = getComputedStyle(s); return (t.transform === 'none' || t.transform === 'matrix(1, 0, 0, 1, 0, 0)') && (t.filter === 'none' || t.filter === 'blur(0px)'); };
  for (const el of document.querySelectorAll('[data-words], [data-masklines], [data-wipe], [data-rise]')) {
    const r = el.getBoundingClientRect();
    if (!r.width || r.bottom <= 0 || r.top >= innerHeight - 24) continue;
    const cs = getComputedStyle(el);
    const clipped = cs.clipPath !== 'none' && !/^inset\\((0(px|%)?\\s*)+\\)$/.test(cs.clipPath);
    const bad = cs.visibility === 'hidden' || +cs.opacity < 0.99 || clipped || [...el.querySelectorAll('.rv-line > span, .rv-w > span')].some(s => !settled(s));
    if (bad) out.push((el.id || el.tagName) + ':' + el.textContent.trim().slice(0, 28));
  }
  return out;
};
document.addEventListener('DOMContentLoaded', () => { window.__early = window.__hiddenReveals().length; });`;

async function context(browser, { width = 1440, height = 900, motion = 'no-preference', theme = 'dark', js = true, touch = false } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height }, reducedMotion: motion, colorScheme: theme, javaScriptEnabled: js, hasTouch: touch, isMobile: touch });
  await ctx.addInitScript(DETECTOR);
  await ctx.addInitScript("try { localStorage.setItem('wumi-theme', '" + theme + "'); } catch {}");
  await ctx.route('**/*', (route) => {
    const host = new URL(route.request().url()).hostname;
    if (host === '127.0.0.1' || host === 'localhost') return route.fallback();
    outbound.push(route.request().method() + ' ' + route.request().url());
    return route.abort();
  });
  return ctx;
}
const settle = (page, ms = 1700) => page.waitForTimeout(ms);
const hidden = (page) => page.evaluate(() => window.__hiddenReveals());

(async () => {
  const browser = await chromium.launch();

  /* ---------- text effects ---------- */
  for (const [width, height] of [[1440, 900], [390, 844]]) {
    const ctx = await context(browser, { width, height, touch: width < 700 });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    for (const route of [...ROUTES, '/missing-page']) {
      await check(`type ${width} ${route}: hidden start is detected, then every phrase settles`, async () => {
        await page.goto(BASE + route, { waitUntil: 'load' });
        const early = await page.evaluate(() => window.__early);
        expect(early > 0, 'detector saw nothing hidden at DOMContentLoaded, so this check would be vacuous');
        await settle(page);
        expect((await hidden(page)).length === 0, await hidden(page));
        const heading = await page.evaluate(() => {
          const h = document.querySelector('h1[data-words]');
          const masks = [...h.querySelectorAll('.rv-w')];
          const group = h.closest('[data-entry]');
          return { label: h.getAttribute('aria-label'), words: masks.length, allHidden: masks.every(m => m.getAttribute('aria-hidden') === 'true'),
            done: group.classList.contains('rv-done'), h1s: document.querySelectorAll('h1').length,
            overflow: masks.every(m => getComputedStyle(m).overflow === 'visible') };
        });
        expect(heading.h1s === 1 && heading.label && heading.words >= 2 && heading.allHidden && heading.done && heading.overflow, heading);
        return heading.label + ' (' + heading.words + ' words)';
      });
    }
    await check(`type ${width}: instant jump to the end and back never leaves hidden text`, async () => {
      for (const route of ROUTES) {
        await page.goto(BASE + route, { waitUntil: 'load' });
        await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
        // The batch stagger (up to 360 ms) plus a two-line mask rise ends about 1.1 s after the jump.
        await page.waitForFunction(() => window.__hiddenReveals().length === 0, null, { timeout: 2500 }).catch(() => {});
        expect((await hidden(page)).length === 0, route + ' end ' + JSON.stringify(await hidden(page)));
        const steps = await page.evaluate(() => Math.ceil(document.documentElement.scrollHeight / innerHeight));
        for (let i = steps; i >= 0; i--) {
          await page.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), i * height);
          await page.waitForTimeout(220);   // a pause long enough for the scroll fallback (120 ms)
        }
        await settle(page, 1100);
        for (let i = 0; i <= steps; i++) {
          await page.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), i * height);
          await page.waitForTimeout(40);
          expect((await hidden(page)).length === 0, route + ' replay at ' + i * height + ' ' + JSON.stringify(await hidden(page)));
        }
      }
    });
    await check(`type ${width}: deep links land on readable text`, async () => {
      for (const target of ['/#faq', '/#platform', '/security#audit-chain', '/request-demo#walkthrough-request']) {
        await page.goto(BASE + target, { waitUntil: 'load' });
        await settle(page, 1900);
        expect((await hidden(page)).length === 0, target + ' ' + JSON.stringify(await hidden(page)));
        const onScreen = await page.evaluate((id) => { const r = document.getElementById(id).getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }, target.split('#')[1]);
        expect(onScreen, target + ' target not on screen');
      }
    });
    await check(`type ${width}: Back restores a readable page`, async () => {
      await page.goto(BASE + '/', { waitUntil: 'load' });
      await page.evaluate(() => document.getElementById('thesis').scrollIntoView({ behavior: 'instant' }));
      await settle(page, 900);
      await page.goto(BASE + '/about', { waitUntil: 'load' });
      await page.goBack({ waitUntil: 'load' });
      await settle(page, 1900);
      expect((await hidden(page)).length === 0, await hidden(page));
    });
    await check(`type ${width}: resize after fonts load keeps every word inside the page`, async () => {
      await page.goto(BASE + '/', { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      await settle(page);
      for (const w of [width === 1440 ? 700 : 320, width]) {
        await page.setViewportSize({ width: w, height });
        await page.waitForTimeout(350);
        const out = await page.evaluate(() => {
          const vw = document.documentElement.clientWidth;
          return { scroll: document.documentElement.scrollWidth, vw,
            words: [...document.querySelectorAll('.rv-w, .rv-line, .roller .r-in')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.right > vw + 1 || r.left < -1); }).map(e => e.textContent.slice(0, 20)) };
        });
        expect(out.scroll === out.vw && !out.words.length, out);
      }
    });
    await check(`type ${width}: masks leave room for ascenders and descenders`, async () => {
      // Sampled while the masks still clip. Glyph ink comes from canvas text metrics,
      // placed on the baseline of the rendered word.
      await page.goto(BASE + '/', { waitUntil: 'load' });
      await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
      await settle(page, 1900);
      const report = await page.evaluate(async () => {
        await document.fonts.ready;
        // Every reveal has finished; put the clipping back so the settled geometry is what a mid-reveal frame shows.
        document.querySelectorAll('.rv-done').forEach(e => e.classList.remove('rv-done'));
        const g = document.createElement('canvas').getContext('2d');
        const bad = []; let clipping = 0, room = 99;
        for (const mask of document.querySelectorAll('.rv-w, .rv-line')) {
          const word = mask.firstElementChild, cs = getComputedStyle(word);
          if (cs.transform !== 'none' && cs.transform !== 'matrix(1, 0, 0, 1, 0, 0)') continue;   // not revealed yet
          if (getComputedStyle(mask).overflow !== 'visible') clipping++;
          g.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
          g.letterSpacing = cs.letterSpacing;
          const m = g.measureText(word.textContent);
          const box = mask.getBoundingClientRect();
          const range = document.createRange(); range.selectNodeContents(word);
          // A wrapped line has one rectangle per row: ascenders are checked on the first, descenders on the last.
          const rows = [...range.getClientRects()].filter(r => r.width);
          const top = rows[0].top + m.fontBoundingBoxAscent - m.actualBoundingBoxAscent - box.top;
          const bottom = box.bottom - (rows[rows.length - 1].top + m.fontBoundingBoxAscent + m.actualBoundingBoxDescent);
          room = Math.min(room, top, bottom);
          if (top < 0 || bottom < 0) bad.push(word.textContent.slice(0, 16) + ' ' + top.toFixed(1) + '/' + bottom.toFixed(1));
        }
        const last = [...document.querySelectorAll('h1 .rv-w')].pop();
        return { bad, clipping, room: +room.toFixed(1), last: last.textContent, lastRight: last.getBoundingClientRect().right, vw: innerWidth };
      });
      expect(report.clipping > 0, 'no mask was clipping when sampled, so this check would be vacuous');
      expect(!report.bad.length && report.lastRight <= report.vw, report);
      return 'tightest ink clearance ' + report.room + ' px; last word "' + report.last + '" inside the page';
    });
    await check(`type ${width}: rolling phrase changes on screen, pauses off screen, one spoken phrase`, async () => {
      await page.goto(BASE + '/', { waitUntil: 'load' });
      await page.evaluate(() => document.querySelector('[data-roller]').scrollIntoView({ block: 'center', behavior: 'instant' }));
      const first = await page.locator('[data-roller] .r-in').textContent();
      await page.waitForFunction((t) => document.querySelector('[data-roller] .r-in').textContent !== t, first, { timeout: 6000 });
      const state = await page.evaluate(() => { const h = document.getElementById('thesis-title'); const r = h.querySelector('.roller');
        return { label: h.getAttribute('aria-label'), rollerHidden: r.getAttribute('aria-hidden'), box: r.getBoundingClientRect().height, scroll: document.documentElement.scrollWidth === document.documentElement.clientWidth }; });
      expect(state.label === 'A medical record should belong to the person it describes.' && state.rollerHidden === 'true' && state.scroll, state);
      const h0 = await page.evaluate(() => document.getElementById('thesis').getBoundingClientRect().height);
      await page.waitForTimeout(2800);
      const h1 = await page.evaluate(() => document.getElementById('thesis').getBoundingClientRect().height);
      expect(Math.abs(h0 - h1) < 0.5, 'section height changes with the phrase: ' + h0 + ' vs ' + h1);
      await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
      await page.waitForTimeout(900);
      const parked = await page.locator('[data-roller] .r-in').textContent();
      await page.waitForTimeout(3200);
      expect(parked === await page.locator('[data-roller] .r-in').textContent(), 'roller kept rolling off screen');
    });
    await check(`type ${width}: verb marquee moves on screen, stops off screen, copies are silent`, async () => {
      await page.goto(BASE + '/', { waitUntil: 'load' });
      await page.evaluate(() => document.querySelector('[data-marquee]').scrollIntoView({ block: 'center', behavior: 'instant' }));
      await settle(page, 600);
      const x = () => page.evaluate(() => document.querySelector('.mq-glide').style.transform);
      const a = await x(); await page.waitForTimeout(500); const b = await x();
      expect(a !== b, 'marquee is not moving');
      const copies = await page.evaluate(() => [...document.querySelectorAll('.mq-glide > ul')].map(u => u.getAttribute('aria-hidden')));
      expect(copies.length >= 2 && copies[0] === null && copies.slice(1).every(v => v === 'true'), copies);
      await page.evaluate(() => document.getElementById('faq').scrollIntoView({ behavior: 'instant' }));
      await page.waitForTimeout(500);
      const c = await x(); await page.waitForTimeout(500); const d = await x();
      expect(c === d, 'marquee keeps animating off screen');
    });
    expect(!errors.length, errors);
    await ctx.close();
  }

  await check('type: reduced motion shows the complete composition at once and nothing moves', async () => {
    const ctx = await context(browser, { motion: 'reduce' });
    const page = await ctx.newPage();
    for (const route of ROUTES) {
      await page.goto(BASE + route, { waitUntil: 'domcontentloaded' });
      const state = await page.evaluate(() => ({ tm: document.documentElement.hasAttribute('data-tm'), early: window.__early, hidden: window.__hiddenReveals() }));
      expect(!state.tm && state.early === 0 && !state.hidden.length, route + ' ' + JSON.stringify(state));
    }
    await page.goto(BASE + '/', { waitUntil: 'load' });
    await page.evaluate(() => document.querySelector('[data-roller]').scrollIntoView({ block: 'center' }));
    const phrase = await page.locator('[data-roller] .r-in').textContent();
    await page.waitForTimeout(3200);
    expect(phrase === await page.locator('[data-roller] .r-in').textContent(), 'roller moved under reduced motion');
    const glide = await page.evaluate(() => getComputedStyle(document.querySelector('.mq-glide')).transform);
    expect(glide === 'none', 'marquee transform ' + glide);
    await ctx.close();
    // With the band still, all twelve verbs must be readable on a phone, with and without JavaScript.
    for (const options of [{ motion: 'reduce' }, { js: false }]) {
      const phone = await context(browser, { width: 390, height: 844, ...options });
      const view = await phone.newPage();
      await view.goto(BASE + '/', { waitUntil: 'load' });
      const cut = await view.evaluate(() => {
        const band = document.querySelector('[data-marquee]').getBoundingClientRect();
        return [...document.querySelectorAll('[data-marquee] li')].filter((li) => { const r = li.getBoundingClientRect(); return r.left < band.left - 1 || r.right > band.right + 1 || r.top < band.top - 1 || r.bottom > band.bottom + 1; }).map((li) => li.textContent);
      });
      expect(!cut.length, JSON.stringify(options) + ' cuts off ' + cut.join(', '));
      await phone.close();
    }
  });
  await check('type: without JavaScript every phrase is complete', async () => {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
    const page = await ctx.newPage();
    for (const route of ROUTES) {
      await page.goto(BASE + route, { waitUntil: 'load' });
      const h1 = page.locator('h1');
      expect(await h1.isVisible(), route + ' h1 hidden');
      expect(await h1.evaluate(e => getComputedStyle(e).opacity === '1' && !e.querySelector('.rv-w')), route);
    }
    await ctx.close();
  });
  await check('type: if the motion script fails to load, text appears by itself', async () => {
    const ctx = await context(browser);
    const page = await ctx.newPage();
    await page.route('**/type-motion.js*', (route) => route.abort());
    await page.goto(BASE + '/', { waitUntil: 'load' });
    await page.waitForTimeout(400);
    expect((await hidden(page)).length === 0, await hidden(page));
    await ctx.close();
  });

  /* ---------- interaction details ---------- */
  for (const [width, height] of [[1440, 900], [390, 844]]) {
    const ctx = await context(browser, { width, height, touch: width < 700 });
    const page = await ctx.newPage();
    await check(`nav ${width}: Product link lands with the demo tabs below the sticky header`, async () => {
      for (const start of ['/security', '/request-demo']) {
        await page.goto(BASE + start, { waitUntil: 'load' });
        if (start === '/security') {
          if (width < 700) await page.locator('.wumi-menu-toggle').click();
          await page.locator('[data-wumi-header] a[href="/#product"]').click();
          await page.waitForURL('**/#product');
        } else {
          await page.locator('a[href="#sample"]').first().click();
        }
        await settle(page, 1200);
        const m = await page.evaluate(() => {
          const header = document.querySelector('[data-wumi-header]').getBoundingClientRect();
          const tabs = [...document.querySelectorAll('.wd-tablist')].find(e => e.getBoundingClientRect().height).getBoundingClientRect();
          const title = document.querySelector('#product-title, #sample h2').getBoundingClientRect();
          return { headerBottom: header.bottom, tabsTop: tabs.top, titleTop: title.top, vh: innerHeight };
        });
        expect(m.titleTop >= m.headerBottom - 1 && m.tabsTop >= m.headerBottom && m.tabsTop < m.vh, start + ' ' + JSON.stringify(m));
      }
      for (const tab of ['consent', 'pharmacy', 'encounter']) {
        await page.locator('[data-product-demo] [data-wd-view="' + tab + '"]').first().click();
        await page.waitForTimeout(250);
        const m = await page.evaluate(() => ({ header: document.querySelector('[data-wumi-header]').getBoundingClientRect().bottom, tabs: [...document.querySelectorAll('.wd-tablist')].find(e => e.getBoundingClientRect().height).getBoundingClientRect().top }));
        expect(m.tabs >= m.header, tab + ' ' + JSON.stringify(m));
      }
    });
    await check(`cta ${width}: one filled request button per viewport`, async () => {
      await page.goto(BASE + '/', { waitUntil: 'load' });
      await settle(page, 900);
      const top = await page.evaluate(() => document.querySelector('.wumi-request').hasAttribute('data-quiet'));
      await page.evaluate(() => document.getElementById('platform').scrollIntoView({ behavior: 'instant' }));
      await page.waitForTimeout(500);
      const mid = await page.evaluate(() => document.querySelector('.wumi-request').hasAttribute('data-quiet'));
      expect(top === true && mid === false, { top, mid });
      // Every route, a quarter viewport at a time: never two lime actions at least half in view.
      for (const route of [...ROUTES, '/404']) {
        await page.goto(BASE + route, { waitUntil: 'load' });
        await settle(page, 600);
        const total = await page.evaluate(() => document.documentElement.scrollHeight);
        for (let y = 0; y < total; y += Math.round(height / 4)) {
          await page.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), y);
          await page.waitForTimeout(350);
          const lime = await page.evaluate(() => {
            const probe = document.body.appendChild(document.createElement('i'));
            probe.style.background = 'var(--wumi-action)';
            const action = getComputedStyle(probe).backgroundColor;
            probe.remove();
            return [...document.querySelectorAll('a, button')].filter((e) => {
              const r = e.getBoundingClientRect(), half = r.height / 2;
              return r.width && getComputedStyle(e).backgroundColor === action && r.top + half >= 0 && r.bottom - half <= innerHeight;
            }).map((e) => e.textContent.trim().slice(0, 24));
          });
          expect(lime.length <= 1, route + ' at ' + y + 'px: ' + lime.join(' + '));
        }
      }
    });
    await check(`faq ${width}: questions open by pointer and keyboard, answers stay inside the page`, async () => {
      await page.goto(BASE + '/#faq', { waitUntil: 'load' });
      await settle(page, 1200);
      const items = page.locator('.hp-faq details');
      const n = await items.count();
      expect(n === 6, 'expected 6 questions, found ' + n);
      await items.nth(0).locator('summary').click();
      expect(await items.nth(0).evaluate(e => e.open), 'click did not open');
      await items.nth(1).locator('summary').focus();
      await page.keyboard.press('Enter');
      expect(await items.nth(1).evaluate(e => e.open), 'Enter did not open');
      await page.keyboard.press('Space');
      expect(!(await items.nth(1).evaluate(e => e.open)), 'Space did not close');
      expect(await page.evaluate(() => document.documentElement.scrollWidth === document.documentElement.clientWidth), 'overflow');
    });
    await check(`theme ${width}: toggle switches and is remembered`, async () => {
      await page.goto(BASE + '/about', { waitUntil: 'load' });
      if (width < 700 && !(await page.locator('.wumi-theme').isVisible())) await page.locator('.wumi-menu-toggle').click();
      const before = await page.evaluate(() => document.documentElement.dataset.theme);
      await page.locator('.wumi-theme').click();
      const after = await page.evaluate(() => document.documentElement.dataset.theme);
      expect(before !== after, 'theme did not change');
      const stored = await page.evaluate(() => localStorage.getItem('wumi-theme'));
      expect(stored === after, { stored, after });
    });
    await ctx.close();
  }

  await check('keyboard 1440: the first sixteen tab stops on every page show a focus indicator', async () => {
    const ctx = await context(browser, { motion: 'reduce' });
    const page = await ctx.newPage();
    for (const route of ROUTES) {
      await page.goto(BASE + route, { waitUntil: 'load' });
      const seen = [];
      for (let i = 0; i < 16; i++) {
        await page.keyboard.press('Tab');
        const f = await page.evaluate(() => { const e = document.activeElement; if (!e || e === document.body) return null; const c = getComputedStyle(e); const r = e.getBoundingClientRect();
          return { name: (e.getAttribute('aria-label') || e.textContent || e.tagName).trim().slice(0, 24), ring: (c.outlineStyle !== 'none' && parseFloat(c.outlineWidth) > 0) || c.boxShadow !== 'none', onScreen: r.bottom > 0 && r.top < innerHeight && r.width > 0 }; });
        if (!f) continue;
        seen.push(f.name);
        expect(f.ring && f.onScreen, route + ' tab ' + (i + 1) + ' ' + JSON.stringify(f));
      }
      expect(seen[0] === 'Skip to content', route + ' first stop is ' + seen[0]);
    }
    await ctx.close();
  });

  /* ---------- forms, with fixtures ---------- */
  await check('forms: contact validates, then prepares an email draft and sends nothing', async () => {
    const ctx = await context(browser);
    const page = await ctx.newPage();
    const posts = [];
    page.on('request', (r) => { if (r.method() !== 'GET') posts.push(r.url()); });
    await page.goto(BASE + '/contact', { waitUntil: 'load' });
    await page.locator('[data-submit]').click();
    expect(await page.locator('#field-name').evaluate(e => !e.validity.valid) && await page.locator('[data-draft]').isHidden(), 'empty form was accepted');
    await page.fill('#field-name', 'Test Fixture');
    await page.fill('#field-email', 'not-an-email');
    await page.fill('#field-notes', 'Fixture question. No real inquiry.');
    await page.locator('[data-submit]').click();
    expect(await page.locator('[data-draft]').isHidden(), 'invalid email was accepted');
    await page.fill('#field-email', 'fixture@example.test');
    await page.locator('[data-submit]').click();
    const draft = await page.locator('#prepared-draft').inputValue();
    const feedback = await page.locator('[data-feedback]').textContent();
    const mailto = await page.locator('[data-open-email]').getAttribute('href');
    expect(/^To: hello@wumihealth\.com\nSubject: Question for Wumi Health/.test(draft) && draft.includes('Fixture question') && /draft is ready/.test(feedback) && mailto.startsWith('mailto:hello@wumihealth.com?subject='), { draft, feedback });
    expect(await page.locator('[data-feedback]').evaluate(e => e === document.activeElement), 'status message did not receive focus');
    await page.fill('#field-notes', 'Edited');
    expect(await page.locator('[data-draft]').isHidden(), 'stale draft stayed visible after an edit');
    expect(!posts.length, posts);
    await ctx.close();
    return feedback;
  });
  await check('forms: request-demo on a preview host prepares a draft and says so', async () => {
    const ctx = await context(browser);
    const page = await ctx.newPage();
    const posts = [];
    page.on('request', (r) => { if (r.method() !== 'GET') posts.push(r.url()); });
    await page.goto(BASE + '/request-demo#walkthrough-request', { waitUntil: 'load' });
    const label = (await page.locator('form [data-submit]').textContent()).trim();
    expect(/^Prepare walkthrough email/.test(label), 'button says "' + label + '"');
    await page.fill('#field-name', 'Test Fixture'); await page.fill('#field-email', 'fixture@example.test'); await page.fill('#field-org', 'Fixture Clinic');
    await page.locator('form [data-submit]').click();
    const feedback = await page.locator('[data-feedback]').textContent();
    expect(/This preview prepares an email draft/.test(feedback) && await page.locator('[data-draft]').isVisible() && !posts.length, { feedback, posts });
    await ctx.close();
    return label + ' / ' + feedback;
  });
  for (const [name, status, body, expectText, expectButton] of [
    ['success', 200, { ok: true, request_id: 'fixture-0001' }, /Wumi received your request/, /^Request received/],
    ['server failure', 500, { ok: false }, /couldn’t confirm receipt/, /^Request a walkthrough/],
  ]) {
    await check('forms: request-demo production path, ' + name + ' fixture', async () => {
      // The compiled site is served under the production hostname inside the browser only.
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await ctx.newPage();
      const sent = [];
      await ctx.route('**/*', async (route) => {
        const url = new URL(route.request().url());
        if (url.hostname === 'wumihealth.com' && route.request().method() === 'GET') {
          let file = path.join(DIST, decodeURIComponent(url.pathname));
          if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
          if (!fs.existsSync(file)) return route.fulfill({ status: 404, body: 'missing' });
          const type = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.woff2': 'font/woff2', '.ico': 'image/x-icon' }[path.extname(file)] || 'application/octet-stream';
          return route.fulfill({ status: 200, contentType: type, body: fs.readFileSync(file) });
        }
        if (/submit-demo-request$/.test(url.pathname)) {
          sent.push(JSON.parse(route.request().postData() || '{}'));
          return route.fulfill({ status, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) });
        }
        if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' } });
        outbound.push(route.request().method() + ' ' + route.request().url());
        return route.abort();
      });
      await page.goto('https://wumihealth.com/request-demo/', { waitUntil: 'load' });
      expect(/^Request a walkthrough/.test((await page.locator('form [data-submit]').textContent()).trim()), 'production label');
      await page.fill('#field-name', 'Test Fixture'); await page.fill('#field-email', 'fixture@example.test'); await page.fill('#field-org', 'Fixture Clinic'); await page.fill('#field-notes', 'Fixture only.');
      await page.locator('form [data-submit]').click();
      await page.waitForFunction(() => document.querySelector('[data-feedback]').textContent.length > 40 && !/Sending/.test(document.querySelector('[data-feedback]').textContent));
      const feedback = await page.locator('[data-feedback]').textContent();
      const button = (await page.locator('form [data-submit]').textContent()).trim();
      expect(sent.length === 1 && sent[0].email === 'fixture@example.test' && sent[0].org === 'Fixture Clinic' && expectText.test(feedback) && expectButton.test(button), { sent, feedback, button });
      await ctx.close();
      return feedback;
    });
  }

  /* ---------- routes, aliases, 404 ---------- */
  await check('routes: aliases redirect, unknown paths get the custom 404 with a 404 status', async () => {
    const get = (p) => fetch(BASE + p, { redirect: 'manual' });
    const expectLocation = { '/product': '/#product', '/demo': '/request-demo', '/signin': 'https://app.wumihealth.com/login', '/login': 'https://app.wumihealth.com/login', '/signup': 'https://app.wumihealth.com/register', '/app': 'https://app.wumihealth.com/', '/portal': 'https://app.wumihealth.com/', '/app/patients/1': 'https://app.wumihealth.com/patients/1' };
    for (const [from, to] of Object.entries(expectLocation)) {
      const r = await get(from);
      expect(r.status === 302 && r.headers.get('location') === to, from + ' -> ' + r.status + ' ' + r.headers.get('location'));
      if (from !== '/app/patients/1') expect(fs.readFileSync(path.join(DIST, from, 'index.html'), 'utf8').includes('url=' + to), 'static fallback for ' + from);
    }
    for (const missing of ['/missing-page', '/security/extra', '/404']) {
      const r = await get(missing); const html = await r.text();
      expect(r.status === 404 && html.includes('Page not found.') && html.includes('wumi-wordmark'), missing + ' ' + r.status);
    }
    for (const ok of ['/', '/home', '/security', '/security/', '/about.html', '/contact', '/request-demo']) expect((await get(ok)).status === 200, ok);
    const vercel = JSON.parse(fs.readFileSync(path.join(DIST, '..', 'vercel.json'), 'utf8'));
    expect(vercel.redirects.some(r => r.source === '/demo') && vercel.cleanUrls === true, 'vercel.json');
  });
  await check('routes: sign-in links point at the clinic app and the 404 offers a way home', async () => {
    const ctx = await context(browser);
    const page = await ctx.newPage();
    await page.goto(BASE + '/', { waitUntil: 'load' });
    const hrefs = await page.evaluate(() => [...document.querySelectorAll('.wumi-signin, .wumi-mobile-signin')].map(a => a.href));
    expect(hrefs.length === 2 && hrefs.every(h => h === 'https://app.wumihealth.com/login'), hrefs);
    await page.goto(BASE + '/nowhere', { waitUntil: 'load' });
    await page.locator('main a[href="/"]').first().click();
    await page.waitForURL(BASE + '/');
    await ctx.close();
  });

  await browser.close();
  const report = { base: BASE, when: new Date().toISOString(), passed: results.filter(r => r.ok).length, failed: failures, outboundRequestsAborted: outbound, results };
  fs.writeFileSync(path.join(__dirname, 'hybrid-checks.json'), JSON.stringify(report, null, 2) + '\n');
  console.log('\n' + report.passed + ' passed, ' + failures + ' failed. Non-local requests attempted and blocked: ' + outbound.length + (outbound.length ? '\n' + [...new Set(outbound)].join('\n') : ''));
  process.exit(failures ? 1 : 0);
})();
