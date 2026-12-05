# Wumi 12-variant in-depth design system generator → Instatic via MCP
# All pages self-contained (hardcoded hex) so each renders its theme regardless of site tokens.

def palette_row(s, key, name):
    h = s[key]
    return f'''<div style="border:1px solid {s['hair']};border-radius:{s['rcard']};overflow:hidden;background:{s['card']}"><div style="height:60px;background:{h};border-bottom:1px solid {s['hair']}"></div><div style="padding:8px 11px;font-size:11px;color:{s['muted']};font-family:{s['f_mono']};line-height:1.5">{name}<br>{h}</div></div>'''

def page_sections(s):
    hairline_demo = f'<div style="width:60px;height:1px;background:{s["hair"]}"></div>'
    hero = f"""<section style="padding:88px 32px 56px;background:{s['bg']};color:{s['fg']}">
<div style="max-width:1120px;margin:0 auto">
<p style="font-family:{s['f_mono']};font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:{s['muted']}">wumi · design system · variant {s['n']} · {s['family']}</p>
<h1 style="font-family:{s['f_disp']};font-weight:{s['hw']};font-size:56px;line-height:1.04;letter-spacing:{s['ls']};color:{s['fg']};margin:18px 0 20px;max-width:820px">{s['h1']}</h1>
<p style="font-size:18px;color:{s['muted']};max-width:640px;line-height:1.62;font-family:{s['f_ui']}">{s['tagline']}</p>
<div style="display:flex;gap:12px;margin-top:32px;flex-wrap:wrap">
<a href="#" style="background:{s['ctaBg']};color:{s['ctaFg']};border-radius:{s['rbtn']};padding:12px 20px;font-size:14px;font-weight:{s['bw']};text-decoration:none;font-family:{s['f_ui']}">Request a demo →</a>
<a href="#" style="border:1px solid {s['hair']};color:{s['fg']};border-radius:{s['rbtn']};padding:12px 20px;font-size:14px;text-decoration:none;font-family:{s['f_ui']}">See what's live</a>
</div></div></section>"""

    principles = f"""<section style="padding:44px 32px;background:{s['bg']}">
<div style="max-width:1120px;margin:0 auto">
<h2 style="font-family:{s['f_disp']};font-weight:{s['hw']};font-size:30px;color:{s['fg']};margin-bottom:20px">Principles</h2>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px">
{''.join(f'<div style="background:{s["card"]};border:1px solid {s["hair"]};border-radius:{s["rcard"]};padding:20px"><div style="font-family:{s["f_mono"]};font-size:11px;color:{s["muted"]};margin-bottom:8px">0{i+1}</div><div style="font-family:{s["f_ui"]};font-size:14px;color:{s["fg"]};line-height:1.55">{x}</div></div>' for i,x in enumerate(s['principles']))}
</div></div></section>"""

    pal = f"""<section style="padding:44px 32px;background:{s['bg']}">
<div style="max-width:1120px;margin:0 auto">
<h2 style="font-family:{s['f_disp']};font-weight:{s['hw']};font-size:30px;color:{s['fg']};margin-bottom:20px">Palette</h2>
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px">
{''.join(palette_row(s, k, n) for k,n in s['pal'])}
</div>
<p style="margin-top:14px;font-family:{s['f_mono']};font-size:11px;color:{s['muted']}">{s['palnote']}</p>
</div></section>"""

    typ = f"""<section style="padding:44px 32px;background:{s['bg']}">
<div style="max-width:1120px;margin:0 auto">
<h2 style="font-family:{s['f_disp']};font-weight:{s['hw']};font-size:30px;color:{s['fg']};margin-bottom:8px">Type — {s['fname']}</h2>
<div style="border-top:1px solid {s['hair']}">
<p style="padding:20px 0;border-bottom:1px solid {s['hair']};font-family:{s['f_disp']};font-weight:{s['hw']};font-size:50px;line-height:1.05;letter-spacing:{s['ls']};color:{s['fg']}">Records follow the patient</p>
<p style="padding:20px 0;border-bottom:1px solid {s['hair']};font-family:{s['f_ui']};font-weight:{s['bw']};font-size:26px;line-height:1.1;color:{s['fg']}">Three rails, one loop</p>
<p style="padding:20px 0;border-bottom:1px solid {s['hair']};font-size:17px;line-height:1.6;color:{s['muted']};max-width:560px;font-family:{s['f_ui']}">Wumi is health records infrastructure for Pakistan — consent-governed, CNIC-anchored, enforced in the database itself.</p>
<p style="padding:20px 0;font-family:{s['f_mono']};font-size:12px;color:{s['muted']}">{s['meta']}</p>
</div></div></section>"""

    comp = f"""<section style="padding:44px 32px;background:{s['bg']}">
<div style="max-width:1120px;margin:0 auto">
<h2 style="font-family:{s['f_disp']};font-weight:{s['hw']};font-size:30px;color:{s['fg']};margin-bottom:20px">Components + surfaces</h2>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
<div style="background:{s['card']};border:1px solid {s['hair']};border-radius:{s['rcard']};padding:22px">
<h3 style="font-family:{s['f_ui']};font-size:15px;font-weight:600;color:{s['fg']};margin-bottom:14px">Buttons</h3>
<div style="display:flex;gap:10px;flex-wrap:wrap">
<a href="#" style="background:{s['ctaBg']};color:{s['ctaFg']};border-radius:{s['rbtn']};padding:10px 16px;font-size:13px;font-weight:{s['bw']};text-decoration:none;font-family:{s['f_ui']}">Primary</a>
<a href="#" style="border:1px solid {s['hair']};color:{s['fg']};border-radius:{s['rbtn']};padding:10px 16px;font-size:13px;text-decoration:none;font-family:{s['f_ui']}">Secondary</a>
<a href="#" style="background:{s['card2']};color:{s['fg']};border-radius:9999px;padding:8px 14px;font-size:12px;text-decoration:none;font-family:{s['f_ui']}">Pill</a>
</div></div>
<div style="background:{s['card']};border:1px solid {s['hair']};border-radius:{s['rcard']};padding:22px">
<h3 style="font-family:{s['f_ui']};font-size:15px;font-weight:600;color:{s['fg']};margin-bottom:14px">Status badges</h3>
<div style="display:flex;gap:8px;flex-wrap:wrap">
<span style="display:inline-flex;align-items:center;gap:6px;background:{s['okbg']};color:{s['okfg']};border-radius:{s['rbadge']};padding:3px 9px;font-size:12px;font-family:{s['f_ui']}">● Live</span>
<span style="display:inline-flex;align-items:center;gap:6px;background:{s['infbg']};color:{s['inffg']};border-radius:{s['rbadge']};padding:3px 9px;font-size:12px;font-family:{s['f_ui']}">● In flight</span>
<span style="display:inline-flex;align-items:center;gap:6px;background:{s['errbg']};color:{s['errfg']};border-radius:{s['rbadge']};padding:3px 9px;font-size:12px;font-family:{s['f_ui']}">● Alert</span>
</div></div>
<div style="background:{s['card']};border:1px solid {s['hair']};border-radius:{s['rcard']};padding:22px">
<h3 style="font-family:{s['f_ui']};font-size:15px;font-weight:600;color:{s['fg']};margin-bottom:12px">Input</h3>
<label style="display:block;font-size:12px;color:{s['muted']};margin-bottom:6px;font-family:{s['f_ui']}">Clinic name</label>
<div style="background:{s['card2']};border:1px solid {s['hair']};border-radius:{s['rbtn']};padding:12px 14px;color:{s['muted']};font-size:14px;font-family:{s['f_ui']}">Aisha Family Practice</div>
</div>
<div style="background:{s['card']};border:1px solid {s['hair']};border-radius:{s['rcard']};padding:22px">
<h3 style="font-family:{s['f_ui']};font-size:15px;font-weight:600;color:{s['fg']};margin-bottom:12px">Stat</h3>
<div style="font-family:{s['f_mono']};font-size:40px;color:{s['statc']};line-height:1">748</div>
<div style="font-size:13px;color:{s['muted']};margin-top:8px">security assertions passing</div>
</div>
</div>
<p style="margin-top:14px;font-family:{s['f_mono']};font-size:11px;color:{s['muted']}">Radii: {s['radii']} · Elev: {s['elev']} · Spacing: {s['space']}</p>
</div></section>"""

    sig = f"""<section style="padding:44px 32px;background:{s['bg']}">
<div style="max-width:1120px;margin:0 auto">{s['signature']}</div></section>"""

    rules = f"""<section style="padding:44px 32px 88px;background:{s['bg']}">
<div style="max-width:1120px;margin:0 auto">
<h2 style="font-family:{s['f_disp']};font-weight:{s['hw']};font-size:30px;color:{s['fg']};margin-bottom:20px">Rules</h2>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
<div style="background:{s['okbg']};border:1px solid {s['hair']};border-radius:{s['rcard']};padding:22px">
<h3 style="font-size:15px;font-weight:600;color:{s['okfg']};margin-bottom:12px;font-family:{s['f_ui']}">Do</h3>
<p style="color:{s['fg']};font-size:14px;line-height:1.85;font-family:{s['f_ui']}">{s['do']}</p></div>
<div style="background:{s['errbg']};border:1px solid {s['hair']};border-radius:{s['rcard']};padding:22px">
<h3 style="font-size:15px;font-weight:600;color:{s['errfg']};margin-bottom:12px;font-family:{s['f_ui']}">Don't</h3>
<p style="color:{s['fg']};font-size:14px;line-height:1.85;font-family:{s['f_ui']}">{s['dont']}</p></div>
</div>
<p style="margin-top:18px;font-family:{s['f_mono']};font-size:11px;color:{s['muted']}">variant-{s['slug2']} · {s['name_lower']} · Instatic via MCP</p>
</div></section>"""

    return [hero, principles, pal, typ, comp, sig, rules]
