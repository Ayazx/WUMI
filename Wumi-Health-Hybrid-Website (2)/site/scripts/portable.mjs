// Portable copy of the public site: the same six pages with relative links.
// It opens from a folder (double-click index.html), under any sub-path and as a
// multi-file preview. The hosted build in dist/ keeps its root-absolute URLs.
//   npm run portable      (builds first, then writes dist-portable/)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const source = path.join(root, 'public');
const out = path.join(root, 'dist-portable');
const pages = { '': 'index.html', security: 'security.html', about: 'about.html', contact: 'contact.html', 'request-demo': 'request-demo.html', product: 'index.html#product', demo: 'request-demo.html' };

if (!fs.existsSync(path.join(dist, 'index.html'))) throw new Error('Run `npm run build` first: dist/index.html is missing.');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

// "/security#playground" -> "security.html#playground"; "/assets/x.css?v=1" -> "assets/x.css"
function relative(url) {
  const [pathname, hash = ''] = url.split('#');
  const key = pathname.replace(/^\/|\/$/g, '');
  if (key in pages) return hash && !pages[key].includes('#') ? pages[key] + '#' + hash : pages[key];
  return pathname.slice(1).replace(/\?v=[0-9a-f]+$/, '') + (hash ? '#' + hash : '');
}

for (const file of ['index.html', 'security.html', 'about.html', 'contact.html', 'request-demo.html', '404.html']) {
  const html = fs.readFileSync(path.join(dist, file), 'utf8')
    // A cross-origin font preload cannot be satisfied from file://; the stylesheet still loads the font.
    .replace(/<link rel="preload"[^>]*>\s*/g, '')
    .replace(/\b(href|src)="(\/(?!\/)[^"]*)"/g, (_, attribute, url) => attribute + '="' + relative(url) + '"');
  fs.writeFileSync(path.join(out, file), html);
}

for (const dir of ['assets', 'fonts']) {
  fs.cpSync(path.join(source, dir), path.join(out, dir), {
    recursive: true,
    filter: (from) => !/shell-(header|footer)\.html$/.test(from),
  });
}
for (const name of fs.readdirSync(path.join(out, 'assets'))) {
  const file = path.join(out, 'assets', name);
  if (name.endsWith('.css')) fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace(/url\((['"]?)\/(fonts|assets)\//g, 'url($1../$2/'));
  if (name.endsWith('.js')) fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace(/(["'])\/assets\//g, '$1assets/'));
}
for (const icon of ['favicon.ico', 'apple-touch-icon.png']) {
  fs.copyFileSync(path.join(source, icon), path.join(out, icon));
}

// Self-check: every local reference in the portable pages must resolve to a file.
const missing = [];
for (const file of fs.readdirSync(out).filter((name) => name.endsWith('.html'))) {
  for (const [, , url] of fs.readFileSync(path.join(out, file), 'utf8').matchAll(/\b(href|src)="([^"#:]+)(#[^"]*)?"/g)) {
    if (!fs.existsSync(path.join(out, url))) missing.push(file + ' -> ' + url);
  }
}
if (missing.length) throw new Error('Portable build has unresolved links:\n' + missing.join('\n'));
console.log('Portable site written to ' + path.relative(process.cwd(), out) + ' (' + fs.readdirSync(out).length + ' entries, all local links resolve).');
