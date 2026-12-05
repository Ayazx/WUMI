// Writes Motion-evidence/index.html from recordings.json: an offline page that plays every clip.
//   node index.cjs <Motion-evidence dir>
const fs = require('fs'), path = require('path');
const out = path.resolve(process.argv[2]);
const clips = JSON.parse(fs.readFileSync(path.join(out, 'recordings.json'), 'utf8'));
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const card = (c) => `<figure><video controls preload="metadata" playsinline src="${c.file}"></video><figcaption><b>${esc(c.scene)}</b><span>${c.view.replace('x', ' × ')} emulated · ${c.seconds} s · <a href="${c.file}">${path.basename(c.file)}</a></span></figcaption></figure>`;
const group = (dir) => clips.filter(c => c.file.startsWith(dir)).map(card).join('\n');
fs.writeFileSync(path.join(out, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Wumi Health hybrid: motion evidence</title><style>
:root{color-scheme:dark}body{margin:0;background:#071a1f;color:#e8f4f3;font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}main{max-width:1320px;margin:auto;padding:40px 24px 80px}
h1{font-size:34px;letter-spacing:-.03em;margin:0 0 8px}h2{font-size:22px;letter-spacing:-.02em;margin:56px 0 4px}p{color:#93b0b3;max-width:76ch;margin:0 0 18px}a{color:inherit}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(420px,1fr));gap:22px}figure{margin:0}video{display:block;width:100%;background:#000;border:1px solid #1f3d44;border-radius:8px}
figcaption{padding-top:8px;display:grid;gap:2px}figcaption span{color:#93b0b3;font-size:13px}
</style></head><body><main>
<h1>Wumi Health hybrid: motion evidence</h1>
<p>Recordings of real browser frames from scripted scenes. Each comparison runs the same script on the untouched Wumi Preview Offline site (left) and on the hybrid (right). The written audit is in <a href="TEXT-EFFECT-INVENTORY.md">TEXT-EFFECT-INVENTORY.md</a>.</p>
<p>These were captured in headless Chromium with emulated viewports, not on physical devices. The recorder saves a frame only when the page changes, so still passages hold one frame; capture rates for each clip are in <a href="recordings.json">recordings.json</a>. Offline's WebGL background renders slowly in a headless browser, which lowers its capture rate.</p>
<h2>Text effects: Offline beside the hybrid</h2>
<p>Seven effects, each at 1440 × 900 and 390 × 844.</p>
<div class="grid">${group('text-effects')}</div>
<h2>Hybrid interactions</h2>
<p>The pointer-following spiral, the Security sequence, the rails diagram and the Patient record folder.</p>
<div class="grid">${group('interactions')}</div>
</main></body></html>\n`);
console.log('index written for', clips.length, 'clips');
