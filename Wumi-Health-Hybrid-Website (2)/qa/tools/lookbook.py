# Builds the offline image index (Mockups/index.html) and the PDF lookbook from the
# captured mockups.
#   python3 lookbook.py <MockupsDir> <scratchDir>
import html
import os
import sys
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

M = Path(sys.argv[1]).resolve()
TMP = Path(sys.argv[2]).resolve()
TMP.mkdir(parents=True, exist_ok=True)
FONTS = Path(sys.argv[3]).resolve() if len(sys.argv) > 3 else Path(__file__).resolve().parents[2] / 'site/public/fonts'

GROUPS = [
    ('mandatory-assets', 'Mandatory assets', 'The three pictured assets, alone and in their page, beside the reference images supplied with the brief.'),
    ('desktop', 'Desktop views', 'Viewport captures at 1440 × 900, light (Sky Clinical) and dark (Lagoon Ink).'),
    ('phone', 'Phone views', 'Viewport captures at 390 × 844 with touch emulation, both themes.'),
    ('close-ups', 'Product close-ups', 'Each demo in its real interactive states, reached by clicking the controls.'),
    ('full-page', 'Full pages', 'Every route from top to bottom at 1440 px and 390 px, both themes.'),
]
WORDS = {'1440': '1440 px', '390': '390 px', 'not-found': '404'}


def label(path):
    parts = [WORDS.get(p, p) for p in path.stem.replace('home-', 'home ').split('-')]
    text = ' '.join(parts)
    return text[0].upper() + text[1:]


def images(folder):
    return sorted(p for p in (M / folder).iterdir() if p.suffix in ('.jpg', '.png'))


# ---------- offline index ----------
def write_index():
    out = ['<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
           '<title>Wumi Health hybrid: mockups</title><style>',
           ':root{color-scheme:light dark;--g:#f2fafc;--i:#0b2a30;--m:#4c6a70;--l:#cfe1e4}@media(prefers-color-scheme:dark){:root{--g:#071a1f;--i:#e8f4f3;--m:#93b0b3;--l:#1f3d44}}',
           'body{margin:0;background:var(--g);color:var(--i);font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}main{max-width:1280px;margin:auto;padding:40px 24px 80px}',
           'h1{font-size:34px;letter-spacing:-.03em;margin:0 0 8px}h2{font-size:22px;letter-spacing:-.02em;margin:56px 0 4px}p{color:var(--m);margin:0 0 16px;max-width:70ch}',
           'nav a{margin-right:16px}a{color:inherit}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:16px}',
           'figure{margin:0}figure a{display:block;border:1px solid var(--l);border-radius:8px;overflow:hidden;background:#0001}',
           'figure img{display:block;width:100%;height:190px;object-fit:cover;object-position:top}figcaption{font-size:13px;color:var(--m);padding-top:6px}',
           '</style></head><body><main><h1>Wumi Health hybrid: mockups</h1>',
           '<p>Every image in this folder, grouped by kind. Select a thumbnail to open the full capture. This page works offline. The same set is laid out for print in <a href="Wumi-hybrid-lookbook.pdf">Wumi-hybrid-lookbook.pdf</a>, and <a href="SOURCE-MAP.md">SOURCE-MAP.md</a> says which source files draw each one.</p>',
           '<nav>' + ''.join('<a href="#%s">%s</a>' % (g[0], g[1]) for g in GROUPS) + '</nav>']
    total = 0
    for folder, title, note in GROUPS:
        files = images(folder)
        total += len(files)
        out.append('<h2 id="%s">%s <small style="font-weight:400;color:var(--m)">%d</small></h2><p>%s</p><div class="grid">' % (folder, title, len(files), note))
        for f in files:
            rel = '%s/%s' % (folder, f.name)
            out.append('<figure><a href="%s"><img src="%s" loading="lazy" alt="%s"></a><figcaption>%s</figcaption></figure>' % (rel, rel, html.escape(label(f)), html.escape(label(f))))
        out.append('</div>')
    out.append('</main></body></html>')
    (M / 'index.html').write_text('\n'.join(out))
    return total


# ---------- lookbook ----------
def small(path, max_w, max_h=1500):
    target = TMP / ('%s--%s--%d.jpg' % (path.parent.name, path.stem, max_w))
    im = Image.open(path).convert('RGB')
    im.thumbnail((max_w, max_h), Image.LANCZOS)
    im.save(target, quality=82, optimize=True)
    return target.as_uri()


def fig(folder, name, caption=None, tall=False):
    path = M / folder / name
    if not path.exists():
        raise SystemExit('missing mockup: %s' % path)
    return (path, caption or label(path))


def page(title, note, figures):
    # Each image is fitted to its cell here, so captions sit directly under the pictures.
    n = len(figures)
    cell_w, cell_h = (1488 - 22 * (n - 1)) / n, 720
    cells = ''
    for path, caption in figures:
        w, h = Image.open(path).size
        scale = min(cell_w / w, cell_h / h)
        # About 1.5 image pixels per page pixel: sharp when zoomed, without bloating the file.
        cells += '<figure><img src="%s" width="%d" height="%d"><figcaption>%s</figcaption></figure>' % (
            small(path, int(w * scale * 1.5) + 1, int(h * scale * 1.5) + 1), round(w * scale), round(h * scale), html.escape(caption))
    return '<section class="pg"><header><h2>%s</h2><p>%s</p></header><div class="row">%s</div></section>' % (html.escape(title), html.escape(note), cells)


def pair(folder, stem, title, note):
    return page(title, note, [fig(folder, stem + '-light.jpg', 'Light: Sky Clinical'), fig(folder, stem + '-dark.jpg', 'Dark: Lagoon Ink')])


def write_lookbook():
    pages = ['<section class="pg cover"><div><p class="k">Wumi Health</p><h1>Hybrid website lookbook</h1>'
             '<p>The restraint and text motion of Wumi Preview Offline, with the illustrations and product demos of the refined Wumi Launchpad. '
             'Captured from the production build in Chromium at 1440 × 900 and 390 × 844 (emulated), in both themes. All patient data shown is fictional.</p></div></section>']
    home = [('home-1-hero', 'Home: hero', 'Offline’s two-sentence headline and word rise, with the refined spiral and live consent specimen.'),
            ('home-2-visit-on-one-surface', 'Home: the visit, on one surface', 'Three workspaces in one demo, with release status stated beneath.'),
            ('home-3-three-rails-one-loop', 'Home: three rails, one loop', 'Mandatory asset: the rails diagram.'),
            ('home-4-patient-ownership', 'Home: patient ownership', 'Mandatory asset: the Access history phone, beside Offline’s rolling phrase.'),
            ('home-5-questions', 'Home: what clinics ask', 'Native disclosure rows.'),
            ('home-6-closing-and-footer', 'Home: closing and footer', 'One action, then the shared footer.')]
    for stem, title, note in home:
        pages.append(pair('desktop', stem, title, note))
    for stem, title, note in [('security', 'Security', 'Sample receipt, consent playground, audit sample and access rules.'),
                              ('about', 'About', 'Mandatory asset: the Patient record folder.'),
                              ('contact', 'Contact', 'A form that prepares an email draft.'),
                              ('request-demo', 'Request demo', 'Agenda, interactive sample and request form.'),
                              ('not-found', '404', 'One heading, one action.')]:
        pages.append(pair('desktop', stem, title, note))
    for theme, name in [('light', 'Sky Clinical'), ('dark', 'Lagoon Ink')]:
        pages.append(page('Phone: Home, ' + name, '390 × 844, touch emulation.', [fig('phone', s + '-' + theme + '.jpg', t.replace('Home: ', '').capitalize()) for s, t, _ in home]))
        pages.append(page('Phone: other routes, ' + name, '390 × 844, touch emulation.', [fig('phone', s + '-' + theme + '.jpg', s.replace('-', ' ').capitalize()) for s in ['security', 'about', 'contact', 'request-demo', 'not-found']]))
    for stem, ref, title, where in [('rails-diagram', 'reference-1-rails-diagram.png', 'Mandatory asset: rails diagram', 'Home, “Three rails, one loop”.'),
                                    ('access-history-phone', 'reference-2-access-history-phone.png', 'Mandatory asset: Access history phone', 'Home, patient ownership.'),
                                    ('patient-record-folder', 'reference-3-patient-record-folder.png', 'Mandatory asset: Patient record folder', 'About, top of page.')]:
        pages.append(page(title, where + ' Reference image from the brief, then the hybrid in both themes.',
                          [fig('mandatory-assets', ref, 'Reference from the brief'), fig('mandatory-assets', stem + '-desktop-light.jpg', 'Hybrid, light'), fig('mandatory-assets', stem + '-desktop-dark.jpg', 'Hybrid, dark')]))
        pages.append(page(title + ', in page', where, [fig('mandatory-assets', stem + '-in-page-desktop-light.jpg', 'Desktop, light'), fig('mandatory-assets', stem + '-in-page-desktop-dark.jpg', 'Desktop, dark'),
                                                       fig('mandatory-assets', stem + '-in-page-phone-light.jpg', 'Phone, light'), fig('mandatory-assets', stem + '-in-page-phone-dark.jpg', 'Phone, dark')]))
    close = [('Consent specimen: four states', 'Pending, read refused, approved with a read receipt, revoked.', ['consent-1-pending', 'consent-2-read-refused', 'consent-3-approved-read-receipt', 'consent-4-revoked-read-refused'], '1440-light'),
             ('Workspace: clinician encounter', 'Open, then signed and closed.', ['workspace-1-clinician-encounter', 'workspace-2-encounter-signed'], '1440-dark'),
             ('Workspace: Consents & Vault', 'Pending request, then approved and read.', ['workspace-3-consents-vault-pending', 'workspace-4-consents-vault-approved-and-read'], '1440-light'),
             ('Workspace: pharmacy inbox', 'Masked, accepted and blocked, on hold.', ['workspace-5-pharmacy-masked', 'workspace-6-pharmacy-claimed-blocked', 'workspace-7-pharmacy-hold'], '1440-dark'),
             ('Rails diagram: three states', 'Ready, denied at the gate, granted with the read recorded.', ['rails-1-ready', 'rails-2-denied', 'rails-3-granted-read-recorded'], '1440-light'),
             ('Access history: four filters', 'All, Views, Changes, Emergency.', ['access-history-all', 'access-history-views', 'access-history-changes', 'access-history-emergency'], '1440-dark'),
             ('Patient record folder', 'Closed and open.', ['folder-1-closed', 'folder-2-open'], '1440-light'),
             ('Audit sample', 'Ready, verified, edited entry detected.', ['audit-1-ready', 'audit-2-verified', 'audit-3-edited-entry-detected'], '1440-dark'),
             ('Phone close-ups', 'The same demos at 390 px.', ['consent-3-approved-read-receipt', 'workspace-4-consents-vault-approved-and-read', 'rails-3-granted-read-recorded', 'folder-2-open', 'audit-3-edited-entry-detected'], '390-light')]
    for title, note, stems, tag in close:
        pages.append(page(title, note, [fig('close-ups', s + '-' + tag + '.jpg', ' '.join(s.split('-')[2:] if s.split('-')[1].isdigit() else s.split('-')[1:]).capitalize()) for s in stems]))
    routes = ['home', 'security', 'about', 'contact', 'request-demo', 'not-found']
    for width, theme in [('1440', 'light'), ('1440', 'dark'), ('390', 'light'), ('390', 'dark')]:
        pages.append(page('Full pages: %s px, %s' % (width, theme), 'Every route from top to bottom.', [fig('full-page', '%s-%s-%s.jpg' % (r, width, theme), r.replace('-', ' ').capitalize(), tall=True) for r in routes]))
    css = '''@font-face{font-family:Geist;src:url("%s") format("woff2");font-weight:100 900}
@page{size:1600px 900px;margin:0}*{box-sizing:border-box}body{margin:0;font-family:Geist,system-ui,sans-serif;color:#0b2a30}
.pg{width:1600px;height:900px;padding:44px 56px 40px;display:flex;flex-direction:column;gap:22px;break-after:page;background:#f2fafc;overflow:hidden}
.pg header{display:flex;align-items:baseline;gap:24px;justify-content:space-between}.pg h2{font-size:30px;font-weight:550;letter-spacing:-.03em;margin:0}.pg header p{margin:0;font-size:15px;color:#4c6a70;text-align:right;max-width:70ch}
.row{flex:1;min-height:0;display:flex;gap:22px;justify-content:center;align-items:center}
figure{margin:0;display:flex;flex-direction:column;gap:8px;align-items:center}
figure img{display:block;outline:1px solid #0b2a3022}
figcaption{font-size:13px;color:#4c6a70}
.cover{background:#06363d;color:#e8f4f3;justify-content:flex-end}.cover h1{font-size:92px;font-weight:550;letter-spacing:-.04em;line-height:1;margin:0 0 28px}.cover p{font-size:20px;line-height:1.45;max-width:62ch;color:#b9d8d5;margin:0}.cover .k{color:#c7ff2e;font-size:16px;margin-bottom:18px}''' % (FONTS / 'Geist.woff2').as_uri()
    doc = TMP / 'lookbook.html'
    doc.write_text('<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Wumi Health hybrid website lookbook</title><style>%s</style></head><body>%s</body></html>' % (css, ''.join(pages)))
    with sync_playwright() as p:
        # CHROMIUM names a browser binary when Playwright's bundled one is not installed.
        browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM') or None)
        tab = browser.new_page()
        tab.goto(doc.as_uri(), wait_until='load')
        tab.evaluate('document.fonts.ready')
        tab.pdf(path=str(M / 'Wumi-hybrid-lookbook.pdf'), width='1600px', height='900px', print_background=True)
        browser.close()
    return len(pages)


if __name__ == '__main__':
    print('index images', write_index())
    print('lookbook pages', write_lookbook())
