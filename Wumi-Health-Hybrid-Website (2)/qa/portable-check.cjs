// Opens the portable build from file:// and reports failed requests, page errors and navigation.
const { chromium } = require('playwright');
const base = 'file://' + (process.argv[2] || require('path').resolve(__dirname, '../site/dist-portable')) + '/';
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const bad = [];
  p.on('requestfailed', r => bad.push('FAILED ' + r.url()));
  p.on('pageerror', e => bad.push('ERROR ' + e.message));
  p.on('response', r => { if (r.status() >= 400) bad.push(r.status() + ' ' + r.url()); });
  for (const file of ['index.html', 'security.html', 'about.html', 'contact.html', 'request-demo.html', '404.html']) {
    await p.goto(base + file, { waitUntil: 'load' });
    await p.waitForTimeout(900);
    const info = await p.evaluate(() => ({
      h1: document.querySelector('h1')?.getAttribute('aria-label') || document.querySelector('h1')?.innerText,
      fonts: [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family).join(','),
      current: [...document.querySelectorAll('[data-wumi-header] [aria-current]')].map(a => a.textContent.trim()).join('|'),
      tm: document.documentElement.getAttribute('data-tm'),
      logo: document.querySelector('.wumi-wordmark img')?.naturalWidth,
    }));
    console.log(file, JSON.stringify(info));
  }
  await p.goto(base + 'index.html');
  await p.click('[data-wumi-header] a[href="security.html"]');
  await p.waitForURL('**/security.html');
  await p.click('[data-wumi-footer] a[href="index.html#product"]');
  await p.waitForURL('**/index.html#product');
  console.log('nav ok', p.url().split('/').pop());
  console.log(bad.length ? bad.join('\n') : 'no failed requests or errors');
  await b.close();
})();
