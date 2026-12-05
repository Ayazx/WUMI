// Motion evidence recorder. Captures real browser frames (CDP screencast) of scripted
// scenes on the original Offline site and on the hybrid, then lays them side by side
// with labels. Chromium is emulated; nothing here is a physical-device recording.
//   node record.cjs <outDir> [sceneFilter]
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const OUT = path.resolve(process.argv[2] || 'out');
const FILTER = process.argv[3] || '';
const OFFLINE = 'http://127.0.0.1:4101';
const HYBRID = 'http://127.0.0.1:4103';
const FONT = '/usr/share/fonts/opentype/inter/Inter-Medium.otf';
const TMP = path.join(OUT, '.frames');
const VIEWS = { desktop: { width: 1440, height: 900, touch: false }, phone: { width: 390, height: 844, touch: true } };
const sleep = (page, ms) => page.waitForTimeout(ms);
const now = () => Date.now() / 1000;

// A visible pointer for the recording. It never receives events.
const POINTER = `addEventListener('DOMContentLoaded', () => {
  const dot = document.createElement('div');
  dot.style.cssText = 'position:fixed;z-index:2147483647;left:-40px;top:-40px;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;border:2px solid #fff;background:rgba(0,206,201,.55);box-shadow:0 0 0 1px rgba(0,0,0,.45);pointer-events:none';
  document.documentElement.append(dot);
  addEventListener('mousemove', e => { dot.style.left = e.clientX + 'px'; dot.style.top = e.clientY + 'px'; }, { passive: true, capture: true });
});`;

async function open(browser, view, theme = 'dark') {
  const v = VIEWS[view];
  const ctx = await browser.newContext({ viewport: { width: v.width, height: v.height }, deviceScaleFactor: 1, colorScheme: theme, isMobile: v.touch, hasTouch: v.touch });
  await ctx.addInitScript(t => { try { localStorage.setItem('wumi-theme', t); } catch {} }, theme);
  if (!v.touch) await ctx.addInitScript(POINTER);
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  const frames = [];
  cdp.on('Page.screencastFrame', (f) => { frames.push({ t: f.metadata.timestamp, data: f.data }); cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 86, everyNthFrame: 1 });
  return { ctx, page, cdp, frames, view: v };
}

// Brings a target to a fraction of the viewport height the way a visitor would:
// wheel input on desktop, a frame-driven scroll on touch.
async function scrollToward(s, selector, fraction = 0.3) {
  const { page, view } = s;
  // Zero once the target is in place or the page cannot scroll any further.
  const distance = () => page.evaluate(([sel, f]) => { const el = document.querySelector(sel); const end = Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight - 1; return el && !end ? el.getBoundingClientRect().top - innerHeight * f : 0; }, [selector, fraction]);
  if (view.touch) {
    await page.evaluate(([sel, f]) => new Promise((done) => {
      const el = document.querySelector(sel); const from = scrollY; const to = from + el.getBoundingClientRect().top - innerHeight * f; const t0 = performance.now();
      const step = (t) => { const p = Math.min(1, (t - t0) / 900); const e = 1 - Math.pow(1 - p, 3); scrollTo(0, from + (to - from) * e); p < 1 ? requestAnimationFrame(step) : done(); };
      requestAnimationFrame(step);
    }), [selector, fraction]);
    return;
  }
  for (let i = 0; i < 260; i++) {
    const d = await distance();
    if (d < 6) break;
    await page.mouse.wheel(0, Math.max(10, Math.min(70, d * 0.16)));
    await sleep(page, 16);
  }
}
async function jumpAbove(s, selector, gap = 620) {
  await s.page.evaluate(([sel, g]) => { const el = document.querySelector(sel); const y = Math.max(0, scrollY + el.getBoundingClientRect().top - innerHeight - g + innerHeight * 0.9); window.lenis?.scrollTo?.(y, { immediate: true }); scrollTo(0, y); }, [selector, gap]);
  await sleep(s.page, 700);
}
async function centre(s, selector) {
  await s.page.evaluate((sel) => { const el = document.querySelector(sel); const r = el.getBoundingClientRect(); const y = Math.max(0, scrollY + r.top - (innerHeight - r.height) / 2); window.lenis?.scrollTo?.(y, { immediate: true }); scrollTo(0, y); }, selector);
}
const press = async (s, locator) => { const el = typeof locator === 'string' ? s.page.locator(locator).first() : locator; if (s.view.touch) await el.tap(); else { const b = await el.boundingBox(); await s.page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 14 }); await sleep(s.page, 180); await el.click(); } };

/* ---------- scenes: original and hybrid run the same script ---------- */
const PAIRS = [
  { id: '01-page-entry-headline-security', title: 'Page entry: headline rises word by word (45 ms a word, 0.55 s, 4 px blur)',
    left: 'security.html', right: '/security',
    run: async (s, url) => { const t = now(); await s.page.goto(url, { waitUntil: 'load' }); await sleep(s.page, 3200); return t; } },
  { id: '02-page-entry-headline-home', title: 'Home entry: the Offline build leaves its authored word rise at rest; the hybrid plays it (35 ms a word, 0.6 s)',
    left: 'index.html', right: '/',
    run: async (s, url) => { const t = now(); await s.page.goto(url, { waitUntil: 'load' }); await sleep(s.page, 4300); return t; } },
  { id: '03-section-title-line-mask', title: 'Section title: line mask rise on scroll (0.6 s, expo-out)',
    left: 'index.html', right: '/', target: ['#faq h2', '#faq-title'],
    run: async (s, url, target) => { await s.page.goto(url, { waitUntil: 'load' }); await sleep(s.page, 2600); await jumpAbove(s, target); const t = now(); await scrollToward(s, target, 0.34); await sleep(s.page, 2300); return t; } },
  { id: '04-rolling-phrase', title: 'Thesis: rolling phrase (every 2.6 s). The hybrid keeps the box size and animates the outgoing phrase',
    left: 'index.html', right: '/', target: ['#thesisH2', '#thesis-title'],
    run: async (s, url, target) => { await s.page.goto(url, { waitUntil: 'load' }); await sleep(s.page, 2600); await centre(s, target); await sleep(s.page, 900); const t = now();
      for (let i = 0; i < 44; i++) { if (!s.view.touch) await s.page.mouse.move(300 + (i % 2) * 6, 200 + (i % 3) * 4); await sleep(s.page, 200); } return t; } },
  { id: '05-verb-marquee', title: 'Verb marquee: steady glide, faster while the page scrolls',
    left: 'index.html', right: '/', target: ['#marquee', '[data-marquee]'],
    run: async (s, url, target) => { await s.page.goto(url, { waitUntil: 'load' }); await sleep(s.page, 2600); await centre(s, target); await sleep(s.page, 800); const t = now(); await sleep(s.page, 2400);
      if (s.view.touch) { await s.page.evaluate(() => new Promise(done => { const from = scrollY, t0 = performance.now(); const step = (t) => { const p = Math.min(1, (t - t0) / 1200); scrollTo(0, from + Math.sin(p * Math.PI) * 150); p < 1 ? requestAnimationFrame(step) : done(); }; requestAnimationFrame(step); })); }
      else { for (const dy of [...Array(8).fill(18), ...Array(8).fill(-18)]) { await s.page.mouse.wheel(0, dy); await sleep(s.page, 50); } }
      await sleep(s.page, 2000); return t; } },
  { id: '06-row-wipe', title: 'Rows wipe in from the left (0.6 s). Offline: problem rows on Home. Hybrid: the rules on Security',
    left: 'index.html', right: '/security', target: ['#problem .prow', '.sp-definitions'],
    run: async (s, url, target) => { await s.page.goto(url, { waitUntil: 'load' }); await sleep(s.page, 2600); await jumpAbove(s, target); const t = now(); await scrollToward(s, target, 0.42); await sleep(s.page, 2400); return t; } },
  { id: '07-closing-title', title: 'Closing: "Run one clinic on Wumi." line mask and 2 px rise of the lead and action',
    left: 'index.html', right: '/', target: ['#closing h2', '#closing-title'],
    run: async (s, url, target) => { await s.page.goto(url, { waitUntil: 'load' }); await sleep(s.page, 2600); await jumpAbove(s, target, 500); const t = now(); await scrollToward(s, target, 0.4); await sleep(s.page, 2400); return t; } },
];

/* ---------- hybrid interaction recordings ---------- */
const SOLO = [
  { id: 'spiral-follows-pointer', title: 'Hero: the engraved spiral follows the pointer; the consent buttons stay still', views: ['desktop'],
    run: async (s) => { const p = s.page; await p.goto(HYBRID + '/', { waitUntil: 'load' }); await p.mouse.move(700, 130); await sleep(p, 3900); const t = now();
      const stage = await p.locator('.hp-stage').boundingBox(); const cx = stage.x + stage.width / 2, cy = stage.y + stage.height / 2;
      await p.mouse.move(cx - 260, cy - 120, { steps: 22 });
      for (let i = 0; i <= 150; i++) { const a = i / 150 * Math.PI * 4; await p.mouse.move(cx + Math.cos(a) * 300, cy + Math.sin(a) * 190); await sleep(p, 16); }
      for (let i = 0; i < 6; i++) { await p.mouse.move(cx + (i % 2 ? -310 : 310), cy + 40, { steps: 9 }); await sleep(p, 60); }
      const allow = await p.locator('#hero [data-wc-allow]').boundingBox();
      await p.mouse.move(allow.x + 12, allow.y + allow.height / 2, { steps: 16 }); await sleep(p, 350);
      await p.mouse.move(allow.x + allow.width - 12, allow.y + allow.height / 2, { steps: 26 }); await sleep(p, 350);
      await p.mouse.down(); await p.mouse.up(); await sleep(p, 900);
      await p.mouse.move(cx, stage.y - 90, { steps: 16 }); await sleep(p, 500);
      await p.mouse.move(cx + 120, cy + 60, { steps: 16 }); await sleep(p, 1100); return t; } },
  { id: 'security-sequence', title: 'Security: the playground frame aligns on entry; decisions, reads and verification only on deliberate input', views: ['desktop', 'phone'],
    run: async (s) => { const p = s.page; await p.goto(HYBRID + '/security', { waitUntil: 'load' }); await sleep(p, 2600); const t = now();
      await scrollToward(s, '#playground .sp-playground-frame', 0.2); await sleep(p, 900);
      await press(s, '#playground [data-wc-read]'); await sleep(p, 1100);
      await press(s, '#playground [data-wc-allow]'); await sleep(p, 900);
      await press(s, '#playground [data-wc-read]'); await sleep(p, 1200);
      await scrollToward(s, '[data-chain]', 0.16); await sleep(p, 1000);
      await press(s, '[data-chain-verify]'); await sleep(p, 1500);
      await press(s, s.page.locator('[data-chain] label', { hasText: 'Altered' }).first()); await sleep(p, 500);
      await press(s, '[data-chain-verify]'); await sleep(p, 1900); return t; } },
  { id: 'rails-denied-and-granted', title: 'Three rails, one loop: a denied request stops at the gate; a granted one records the read', views: ['desktop', 'phone'],
    run: async (s) => { const p = s.page; await p.goto(HYBRID + '/', { waitUntil: 'load' }); await sleep(p, 2600); await jumpAbove(s, '[data-rails-demo]', 300); const t = now();
      await scrollToward(s, '[data-rails-demo]', s.view.touch ? 0.08 : 0.14); await sleep(p, 900);
      await press(s, '[data-wrd-run="denied"]'); await p.waitForFunction(() => document.querySelector('[data-rails-demo]').dataset.wrdStage === 'denied', null, { timeout: 9000 }); await sleep(p, 1300);
      if (s.view.touch) await scrollToward(s, '[data-wrd-run="granted"]', 0.7);
      await press(s, '[data-wrd-run="granted"]'); await p.waitForFunction(() => document.querySelector('[data-rails-demo]').dataset.wrdStage === 'granted', null, { timeout: 9000 }); await sleep(p, 1700); return t; } },
  { id: 'about-folder', title: 'About: the folder cover lifts on entry; a click opens it and the choice survives scrolling', views: ['desktop', 'phone'],
    run: async (s) => { const p = s.page; await p.goto(HYBRID + '/about', { waitUntil: 'load' }); await sleep(p, 2600); const t = now();
      const scrollBy = async (dy, n = 16) => { if (s.view.touch) { await p.evaluate(([d]) => new Promise(done => { const from = scrollY, t0 = performance.now(); const step = (t) => { const q = Math.min(1, (t - t0) / 700); scrollTo(0, from + d * (1 - Math.pow(1 - q, 3))); q < 1 ? requestAnimationFrame(step) : done(); }; requestAnimationFrame(step); }), [dy]); } else { for (let i = 0; i < n; i++) { await p.mouse.wheel(0, dy / n); await sleep(p, 26); } } };
      if (s.view.touch) await scrollToward(s, '.sec-folder-details', 0.45);
      await scrollBy(150); await sleep(p, 500); await scrollBy(-150); await sleep(p, 600);
      await press(s, '.sec-folder-details summary'); await sleep(p, 1500);
      await scrollBy(260); await sleep(p, 500); await scrollBy(-260); await sleep(p, 800);
      await press(s, '.sec-folder-details summary'); await sleep(p, 1500); return t; } },
];

function writeClip(frames, start, file, size, end) {
  const dir = path.join(TMP, path.basename(file, '.mp4'));
  fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  // Start half a second before the scene mark when frames exist; hold the last frame.
  const kept = frames.filter(f => f.t >= start - 0.05);
  const first = frames.filter(f => f.t < start - 0.05).pop();
  const list = first ? [{ ...first, t: start - 0.05 }, ...kept] : kept;
  let text = '';
  list.forEach((f, i) => {
    const name = 'f' + String(i).padStart(5, '0') + '.jpg';
    fs.writeFileSync(path.join(dir, name), Buffer.from(f.data, 'base64'));
    const next = list[i + 1];
    text += "file '" + name + "'\nduration " + Math.max(0.008, next ? next.t - f.t : Math.max(0.6, end - f.t)).toFixed(4) + '\n';
  });
  text += "file 'f" + String(list.length - 1).padStart(5, '0') + ".jpg'\n";
  fs.writeFileSync(path.join(dir, 'list.txt'), text);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(dir, 'list.txt'), '-vf', 'fps=30,scale=' + size + ':flags=lanczos', '-pix_fmt', 'yuv420p', '-c:v', 'libx264', '-crf', '18', file]);
  const duration = Math.max(end, list[list.length - 1].t + 0.6) - list[0].t;
  fs.rmSync(dir, { recursive: true, force: true });
  return { frames: list.length, seconds: +duration.toFixed(2), fps: +(list.length / duration).toFixed(1) };
}
const esc = (t) => t.replace(/\\/g, '\\\\').replace(/:/g, '\\:').replace(/'/g, '\u2019').replace(/%/g, '\\%').replace(/,/g, '\\,');

(async () => {
  fs.mkdirSync(TMP, { recursive: true });
  for (const d of ['text-effects', 'interactions']) fs.mkdirSync(path.join(OUT, d), { recursive: true });
  const browser = await chromium.launch();
  const log = [];
  for (const scene of PAIRS.filter(x => x.id.includes(FILTER))) {
    for (const view of ['desktop', 'phone']) {
      const v = VIEWS[view];
      const [w, h] = view === 'desktop' ? [960, 600] : [390, 844];
      const sides = [];
      for (const [i, base] of [[0, OFFLINE + '/' + scene.left], [1, HYBRID + scene.right]]) {
        const s = await open(browser, view);
        const start = await scene.run(s, base, scene.target?.[i]);
        const end = now();
        await s.cdp.send('Page.stopScreencast');
        const file = path.join(TMP, scene.id + '-' + view + '-' + i + '.mp4');
        sides.push({ file, ...writeClip(s.frames, start, file, w + ':' + h, end) });
        await s.ctx.close();
      }
      const out = path.join(OUT, 'text-effects', scene.id + '-' + view + '.mp4');
      const band = 86, gap = 12, W = w * 2 + gap, small = view === 'desktop' ? 19 : 13, big = view === 'desktop' ? 21 : 13;
      const words = scene.title.split(' '); const lines = [];
      const limit = view === 'desktop' ? 150 : 62;
      for (const word of words) { if (lines.length && (lines[lines.length - 1] + ' ' + word).length <= limit) lines[lines.length - 1] += ' ' + word; else lines.push(word); }
      const titleFilters = lines.slice(0, 2).map((line, n) => `drawtext=fontfile=${FONT}:text='${esc(line)}':x=14:y=${10 + n * (big + 5)}:fontsize=${big}:fontcolor=0xf4f8f5`).join(',');
      const filter = `[0:v]tpad=stop_mode=clone:stop_duration=30[a];[1:v]tpad=stop_mode=clone:stop_duration=30[b];[a][b]hstack=inputs=2[s];` +
        `[s]pad=${W}:${h + band}:0:${band}:color=0x0b0d0e,` + titleFilters + ',' +
        `drawtext=fontfile=${FONT}:text='${esc('ORIGINAL  Wumi Preview Offline  ' + scene.left)}':x=14:y=${band - small - 9}:fontsize=${small}:fontcolor=0x93a8a0,` +
        `drawtext=fontfile=${FONT}:text='${esc('HYBRID  ' + scene.right + '   ' + v.width + ' x ' + v.height + ' emulated')}':x=${w + gap + 14}:y=${band - small - 9}:fontsize=${small}:fontcolor=0xc7ff2e[o]`;
      const seconds = Math.max(sides[0].seconds, sides[1].seconds);
      // The gap between panes comes from padding the left clip.
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', sides[0].file, '-i', sides[1].file, '-filter_complex', filter.replace('[0:v]tpad', `[0:v]pad=${w + gap}:${h}:0:0:color=0x0b0d0e,tpad`), '-map', '[o]', '-t', String(seconds), '-r', '30', '-pix_fmt', 'yuv420p', '-c:v', 'libx264', '-crf', '20', '-movflags', '+faststart', out]);
      log.push({ file: path.relative(OUT, out), scene: scene.title, view: v.width + 'x' + v.height, seconds, original: sides[0], hybrid: sides[1] });
      console.log('pair', scene.id, view, seconds + 's', 'captured fps', sides[0].fps, sides[1].fps);
    }
  }
  for (const scene of SOLO.filter(x => x.id.includes(FILTER))) {
    for (const view of scene.views) {
      const v = VIEWS[view];
      const [w, h] = view === 'desktop' ? [1280, 800] : [390, 844];
      const s = await open(browser, view);
      const start = await scene.run(s);
      const end = now();
      await s.cdp.send('Page.stopScreencast');
      const raw = path.join(TMP, scene.id + '-' + view + '.mp4');
      const info = writeClip(s.frames, start, raw, w + ':' + h, end);
      await s.ctx.close();
      const out = path.join(OUT, 'interactions', scene.id + '-' + view + '.mp4');
      const band = view === 'desktop' ? 46 : 64, size = view === 'desktop' ? 19 : 12;
      const words = scene.title.split(' '); const lines = [];
      const limit = view === 'desktop' ? 130 : 60;
      for (const word of words) { if (lines.length && (lines[lines.length - 1] + ' ' + word).length <= limit) lines[lines.length - 1] += ' ' + word; else lines.push(word); }
      const text = lines.slice(0, 3).map((line, n) => `drawtext=fontfile=${FONT}:text='${esc((n ? '' : 'HYBRID  ') + line)}':x=12:y=${9 + n * (size + 5)}:fontsize=${size}:fontcolor=0xf4f8f5`).join(',');
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', raw, '-vf', `pad=${w}:${h + band}:0:${band}:color=0x0b0d0e,${text}`, '-r', '30', '-pix_fmt', 'yuv420p', '-c:v', 'libx264', '-crf', '20', '-movflags', '+faststart', out]);
      log.push({ file: path.relative(OUT, out), scene: scene.title, view: v.width + 'x' + v.height, seconds: info.seconds, hybrid: info });
      console.log('solo', scene.id, view, info.seconds + 's', 'captured fps', info.fps);
    }
  }
  await browser.close();
  fs.rmSync(TMP, { recursive: true, force: true });
  const index = path.join(OUT, 'recordings.json');
  const previous = fs.existsSync(index) ? JSON.parse(fs.readFileSync(index, 'utf8')).filter(x => !log.some(y => y.file === x.file)) : [];
  fs.writeFileSync(index, JSON.stringify([...previous, ...log].sort((a, b) => a.file.localeCompare(b.file)), null, 2) + '\n');
})().catch(e => { console.error(String(e.stack || e).slice(0, 1500)); process.exit(1); });
