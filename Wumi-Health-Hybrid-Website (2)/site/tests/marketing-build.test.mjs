import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const repo = fileURLToPath(new URL('../', import.meta.url));
const dist = path.join(repo, 'dist');
const base = 'https://wumihealth.com';
const pages = new Map([
  ['/', 'index.html'], ['/security', 'security.html'], ['/about', 'about.html'],
  ['/contact', 'contact.html'], ['/request-demo', 'request-demo.html'], ['/404', '404.html'],
]);
const read = (name) => fs.readFileSync(path.join(dist, name), 'utf8');

for (const [route, file] of pages) {
  test(route + ' ships the marketing shell, valid destinations and a static-host equivalent', () => {
    const html = read(file);
    assert.match(html, /class="wumi-wordmark"/);
    assert.match(html, /id="main-content"/);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
    const fallbackFile = route === '/' ? 'home.html' : route.slice(1) + '/index.html';
    // The error file itself is the static-host fallback.
    if (route !== '/404') assert.equal(read(fallbackFile), html);

    for (const [, raw] of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) {
      const link = new URL(raw, base + route);
      if (link.origin !== base || !['https:', 'http:'].includes(link.protocol)) continue;
      const clean = link.pathname.replace(/\/$/, '') || '/';
      const target = pages.get(clean) ?? clean.slice(1);
      assert.ok(fs.existsSync(path.join(dist, target)), 'Missing local destination ' + raw);
      if (/^\/assets\/.+\.(css|js)$/.test(clean)) {
        const content = fs.readFileSync(path.join(dist, target));
        const revision = createHash('sha256').update(content).digest('hex').slice(0, 12);
        assert.equal(link.searchParams.get('v'), revision, 'Stale asset revision in ' + raw);
      }
      if (link.hash && pages.has(clean)) {
        assert.ok(read(target).includes('id="' + decodeURIComponent(link.hash.slice(1)) + '"'),
          'Missing anchor ' + raw);
      }
    }
  });
}

test('legacy advertised entry points keep their intended destinations', () => {
  const { redirects } = JSON.parse(fs.readFileSync(path.join(repo, 'vercel.json'), 'utf8'));
  for (const [source, destination] of [
    ['/product', '/#product'],
    ['/signin', 'https://app.wumihealth.com/login'],
    ['/signup', 'https://app.wumihealth.com/register'],
  ]) {
    assert.ok(redirects.some(rule => rule.source === source && rule.destination === destination));
    assert.ok(read(source.slice(1) + '/index.html').includes('href="' + destination + '"'));
  }
});

test('every redirect in vercel.json has a matching static redirect page, and both rewrites reach the app', () => {
  const { redirects, rewrites } = JSON.parse(fs.readFileSync(path.join(repo, 'vercel.json'), 'utf8'));
  for (const { source, destination } of redirects.filter(rule => !rule.source.includes(':'))) {
    assert.ok(read(source.slice(1) + '/index.html').includes('href="' + destination + '"'), source + ' disagrees with vercel.json');
  }
  assert.ok(redirects.some(rule => rule.source === '/demo' && rule.destination === '/request-demo'));
  for (const { destination } of rewrites) assert.equal(destination, '/app.html');
  const app = read('app.html');
  assert.match(app, /name="robots" content="noindex"/);
  // The app serves sign-in and the admin screen only; the public pages are the static files.
  const bundle = app.match(/src="\/(assets\/index-[^"]+\.js)"/);
  assert.ok(bundle, 'app.html does not load the app bundle');
  assert.doesNotMatch(read(bundle[1]), /no override path|748 passing/);
});

test('every page ships the text motion and the footer, and the retired scripts are gone', () => {
  for (const file of pages.values()) {
    const html = read(file);
    assert.match(html, /\/assets\/type-motion\.css\?v=/, file);
    assert.match(html, /\/assets\/type-motion\.js\?v=/, file);
    assert.match(html, /class="wumi-foot-wrap"/, file);
    const image = html.match(/property="og:image" content="https:\/\/wumihealth\.com\/([^"]+)"/);
    assert.ok(image && fs.existsSync(path.join(dist, image[1])), 'Missing social image for ' + file);
  }
  assert.ok(!fs.existsSync(path.join(dist, 'vendor')), 'dist/vendor should not exist');
  assert.ok(!fs.existsSync(path.join(dist, 'assets/wumi.js')), 'dist/assets/wumi.js should not exist');
});

test('hand-written scripts parse, stylesheet files exist, and the sitemap lists real pages', () => {
  // Vite copies public/ untouched, so nothing else checks these scripts for syntax.
  for (const name of fs.readdirSync(path.join(repo, 'public/assets')).filter(file => file.endsWith('.js'))) {
    execFileSync(process.execPath, ['--check', path.join(dist, 'assets', name)], { stdio: 'pipe' });
  }
  for (const sheet of ['fonts/fonts.css', ...fs.readdirSync(path.join(repo, 'public/assets')).filter(file => file.endsWith('.css')).map(file => 'assets/' + file)]) {
    for (const [, url] of read(sheet).matchAll(/url\(\s*["']?([^"')]+)/g)) {
      if (/^(data:|#)/.test(url)) continue;
      const target = url.startsWith('/') ? url.slice(1) : path.join(path.dirname(sheet), url);
      assert.ok(fs.existsSync(path.join(dist, target.split(/[?#]/)[0])), sheet + ' points at a missing file: ' + url);
    }
  }
  for (const [, loc] of read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const route = new URL(loc).pathname.replace(/\/$/, '') || '/';
    assert.ok(pages.has(route) && route !== '/404', 'Sitemap lists an unknown page ' + loc);
  }
});
