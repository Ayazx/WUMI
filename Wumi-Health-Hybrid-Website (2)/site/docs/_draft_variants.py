# 12 full design-system variants for Wumi Health, all distinct, all honest.
# Each dict: rendering params + full in-depth content.
M = dict(f_mono="'JetBrains Mono', ui-monospace, monospace")

V01 = dict(n="01", slug2="01", name="Midnight Precision", name_lower="midnight precision", family="dark · restrained",
 h1="Darkness is the substrate.<br>Signal moves.",
 tagline="Near-black ink surfaces. One acid signal per view. Hairline borders instead of drop shadows. The product UI carries every fold of visual interest.",
 bg="#080a0b", fg="#f5f7f8", muted="#8a9298", hair="rgba(255,255,255,.08)", card="#0d1012", card2="#111518",
 ctaBg="#c7ff2e", ctaFg="#080a0b", statc="#c7ff2e",
 okbg="rgba(39,166,68,.12)", okfg="#4ade80", infbg="rgba(0,206,201,.1)", inffg="#00cec9", errbg="rgba(235,87,87,.1)", errfg="#eb5757",
 serif="'Inter',sans-serif", alt="'Inter',sans-serif", f_ui="'Inter',system-ui,sans-serif", f_disp="'Inter',system-ui,sans-serif", f_mono=M['f_mono'], fname="Inter (≤600)",
 hw="600", bw="500", ls="-0.022em",
 rbtn="6px", rcard="12px", rbadge="4px",
 radii="6 / 12 / pill", elev="hairline, no shadow", space="4px grid, 96px sections",
 meta="6/13 phases closed · RLS on every table · immutable audit · 26 tables",
 pal=[("bg","Void — canvas"),("bg2","Carbon — card"),("card2","Obsidian — raised"),("hair","Graphite — border"),("fog","Fog — tertiary"),("muted","Ash — muted"),("fg","Paper — heading"),("ctaBg","Acid — sole action"),("okfg","Pulse — success"),("errfg","Coral — alert"),("inffg","Tide — data")],
 palnote="Acid rationed to ≤5% of any viewport. Tide is data, never decor. Body stays in the ash–paper grey scale.",
 principles=[
  "Darkness is substrate. Color appears as events, never as background noise.",
  "One chromatic action per view. The acid CTA is the only filled signal on a page.",
  "Hairline borders replace shadows — elevation comes from surface steps, not blur.",
 ],
 do="Inter, tight tracking, weight cap 600<br>one acid action per view<br>hairlines &gt; shadows<br>product UI as imagery<br>mono for metadata",
 dont="bold stacks, gradients on UI<br>accent color as text/decoration<br>radii above 12px<br>sparse card grids<br>color variety competing with the action",
 signature=f"""<div style="border:1px solid rgba(255,255,255,.08);border-radius:12px;overflow:hidden;background:#0d1012">
<div style="display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid rgba(255,255,255,.08)"><span style="width:10px;height:10px;border-radius:50%;background:#1b1f22"></span><span style="width:10px;background:#1b1f22;height:10px;border-radius:50%"></span><span style="width:10px;background:#1b1f22;height:10px;border-radius:50%"></span><span style="font-family:{M['f_mono']};font-size:12px;color:#8a9298;margin-left:8px">wumi.health / clinic</span><span style="margin-left:auto;font-family:{M['f_mono']};font-size:11px;color:#00cec9">consent enforced</span></div>
<div style="display:grid;grid-template-columns:180px 1fr"><div style="padding:16px;border-right:1px solid rgba(255,255,255,.08)">
<div style="padding:8px 10px;font-size:13px;color:#c7ff2e;background:rgba(199,255,46,.06);border-radius:6px;font-family:Inter,sans-serif">Patient queue</div>
<div style="padding:8px 10px;font-size:13px;color:#8a9298;font-family:Inter,sans-serif">Encounters</div>
<div style="padding:8px 10px;font-size:13px;color:#8a9298;font-family:Inter,sans-serif">Lab inbox</div>
<div style="padding:8px 10px;font-size:13px;color:#8a9298;font-family:Inter,sans-serif">Pharmacy</div>
<div style="padding:8px 10px;font-size:13px;color:#8a9298;font-family:Inter,sans-serif">Consent ledger</div></div>
<div style="padding:20px">
<div style="font-family:{M['f_mono']};font-size:11px;color:#8a9298;margin-bottom:12px">Today · 4 waiting</div>
<div style="display:flex;flex-direction:column;gap:8px">
<div style="display:flex;align-items:center;gap:12px;padding:10px 12px;border:1px solid rgba(255,255,255,.08);border-radius:10px"><span style="width:32px;height:32px;border-radius:50%;background:rgba(199,255,46,.08);display:flex;align-items:center;justify-content:center;font-size:13px;color:#c7ff2e">A</span><div style="flex:1"><div style="font-size:13px;color:#f5f7f8;font-weight:500">A. Raza</div><div style="font-family:{M['f_mono']};font-size:11px;color:#8a9298">42201-•••••-1 · Follow-up · hypertension</div></div><span style="font-size:11px;background:rgba(39,166,68,.12);color:#4ade80;border-radius:4px;padding:3px 8px">Checked in</span></div>
<div style="display:flex;align-items:center;gap:12px;padding:10px 12px;border:1px solid rgba(255,255,255,.08);border-radius:10px"><span style="width:32px;height:32px;border-radius:50%;background:rgba(0,206,201,.08);display:flex;align-items:center;justify-content:center;font-size:13px;color:#00cec9">S</span><div style="flex:1"><div style="font-size:13px;color:#f5f7f8;font-weight:500">S. Malik</div><div style="font-family:{M['f_mono']};font-size:11px;color:#8a9298">35202-•••••-4 · Lab results review</div></div><span style="font-size:11px;background:rgba(0,206,201,.1);color:#00cec9;border-radius:4px;padding:3px 8px">Results ready</span></div>
</div></div></div></div>""")
