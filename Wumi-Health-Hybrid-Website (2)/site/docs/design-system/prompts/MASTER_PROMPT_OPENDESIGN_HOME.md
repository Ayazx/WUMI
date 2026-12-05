# MASTER PROMPT — WUMI HEALTH HOME PAGE (OpenDesign track)
### Self-contained one-shot prompt · paste the ENTIRE file into the OpenDesign agent · 2026-09-12

> **Why this prompt is self-contained:** the OpenDesign agent runs in its own
> sandboxed project and CANNOT read the WUMI repository (verified failure mode:
> Run 1 wasted 14 minutes hunting for local docs that don't exist in its cwd).
> Everything it needs is bundled below: design direction, tokens, all copy
> verbatim, shader source, interaction specs, QA gates. Do not reference any
> external file paths. Do not go looking for docs. Everything is here.

---

## 0 · ROLE

You are a principal design engineer+creative director at the level of the teams
behind **Apple, Vercel, Linear, Stripe, and Mercury**. Your output is judged
against those sites specifically. The bar:

- **Apple**: restraint, typography confidence, motion that feels physical.
- **Vercel**: black-precision chrome, mono details, hairline discipline.
- **Linear**: the reference system — near-black surfaces, `#08090a` canvas,
  one accent, machined UI, zero visual noise.

Your single deliverable: **one self-contained `index.html`** — the Wumi Health
landing page, fully working, no build step, no npm. Allowed external resources
(CDN only): Google Fonts, GSAP 3.12 (+ ScrollTrigger + ScrollToPlugin), Lenis.
Everything else — WebGL2 shaders, every component, every micro-interaction —
hand-implemented in this one file.

**The one quality bar (memorize):** a skeptical security engineer looking at a
static screenshot of the hero must believe it is a photograph of real running
software. If any single frame looks like an AI-generated landing page, you have
failed. This page must feel like a banknote and a medical-grade instrument had
a child: precise, quiet, alive, expensive.

---

## 1 · OPENDESIGN SKILLS TO USE (and how)

Use these skills from your catalog, in this order. Do NOT let any skill override
the locked tokens/copy below — this prompt is the source of truth.

| Phase | Skill | Why |
|---|---|---|
| Build (core) | `frontend-design` | Primary build skill — production-grade interface with real visual direction |
| Build (core) | `high-end-visual-design` | Enforces agency-grade fonts/spacing/shadows, blocks cheap AI defaults |
| Build (core) | `design-taste-frontend` | Anti-slop rules: no templated feel, audit-first discipline |
| Motion | `gsap-core` + `gsap-scrolltrigger` + `gsap-timeline` | Pinned platform scene, scroll scrub, reveal choreography |
| Motion | `gsap-performance` | Transforms only, no layout thrash, 60fps |
| Motion QA | `emilkowalski-motion` + `emil-design-eng` | Polish pass: detents, interruption, easing taste |
| Motion QA | `review-animations` | Flag anything that wouldn't survive Emil's bar |
| GPU | `WebGL Experience` + `shader-dev` | Raw WebGL2 fragment shaders (source provided below — port, don't invent) |
| GPU ref | `Aurora Veil` | Reference only for layered-atmosphere craft; our shader source is authoritative |
| Self-QA | `agent-browser` | Screenshot at 1440×900 + 390×844, read console errors, click through every interaction |
| Gate | `Critique theater` (5-dimension critique) | Must run before finishing: target **≥8 average, no dimension <7**, iterate until met |
| Gate | `plan-design-review` | Final visual review; AI-slop signals = auto-fail |
| Gate | `web-design-guidelines` | Vercel interface-guideline compliance pass |
| Discipline | `full-output-enforcement` | Complete code, no placeholders, no "…" elisions, no TODO |
| Polish | `impeccable-design-polish` | Final tightening pass before ship |

**Explicitly forbidden on this run:** `direction picker` (direction is LOCKED
below — skip it), any OD design-system theme connector (Linear/Arc/etc. — tokens
below override), `theme-factory`, `copywriting` (all copy is verbatim below —
rewriting copy is a defect), any image-generation skill (this page is 100% code,
no raster assets), any Figma skill.

---

## 2 · MATERIAL BUNDLED INTO THIS PROMPT (your only context)

1. **Design direction + concept** — "The Living Ledger" (§3).
2. **Token contract** — complete CSS custom-property block, verbatim (§4).
3. **All page copy, verbatim** — every headline, lead, row, toast, mono stamp (§7).
4. **WebGL2 shader source** — three GLSL fragment shaders, ready to mount (§6).
5. **Section-by-section structure spec** — 12 blocks with layout, motion, interactions (§7).
6. **Micro-interaction table** — exact triggers, behaviors, timings (§8).
7. **Bans** — the slop list, hard (§5).
8. **QA acceptance gates** — must all pass before you finish (§9).

Product context in one paragraph (for your judgment only — do NOT put company
facts on the page): Wumi Health is a clinic operating system built on a
patient-held, CNIC-anchored medical record. Every read is a consent event,
written to an append-only ledger. Consent is fail-closed; denial is a first-class
state. This is a **client-facing landing page** (clinics, physicians, patients) —
NOT a pitch deck. No company stats, traction, funding, market sizes, or progress
numbers appear anywhere.

---

## 3 · CONCEPT — "The Living Ledger"

The page itself is an append-only ledger; the visitor is the newest entry.

- Sections arrive like ledger entries: mono-stamped (`BLOCK 04 · PLATFORM`),
  mask-wiped, hash-marked.
- The nav carries a **block counter** that ticks up as you scroll
  (`block 0007 / 0012`), and at the footer the chain **seals**:
  `sealed · 0x9f3c…a71d`.
- The page feels alive because the ledger never stops: the hero appends real
  rows while you watch, the consent gate fires energy seams when you toggle, the
  atmosphere breathes like ink under water.
- Everything near-black and machined, with **one acid seal** (`#c7ff2e`) — the
  single primary CTA. Everything else is ink, hairline, mono, and tide.

Look in one sentence: **Linear's structural precision × banknote security
print × a real medical product running in every frame.**

---

## 4 · TOKENS (verbatim — this is the design system; nothing may override it)

```css
:root {
  /* Ink scale */
  --s0:#08090a; --s1:#0d0e10; --s2:#131417; --s3:#191a1e; --s4:#22242a;
  --line:        rgba(255,255,255,.07);
  --line-strong: rgba(255,255,255,.12);
  --line-soft:   rgba(255,255,255,.05);
  --fg:#f7f8f8; --fg-2:#d0d6e0; --muted:#8a8f98; --meta:#62666d;

  /* Instruments */
  --acid:#c7ff2e; --acid-on:#0a0c05; --acid-hover:#d6ff5c; --acid-active:#a8e01f;
  --acid-soft: rgba(199,255,46,.12);
  --tide:#00cec9; --tide-soft: rgba(0,206,201,.12);
  --deny:#e5484d; --deny-soft: rgba(229,72,77,.12);

  /* Type */
  --font-display:"Space Grotesk","Inter",system-ui,sans-serif;
  --font-ui:"Inter","SF Pro Display",system-ui,sans-serif;
  --font-mono:"JetBrains Mono",ui-monospace,"SF Mono",Menlo,monospace;
  /* d1: grotesk 500, clamp(40px,7.4vw,80px), line-height .97, tracking -0.035em
     d2: grotesk 500, clamp(28px,4.6vw,52px), 1.01, -0.03em
     d3: grotesk 500, clamp(22px,2.6vw,30px), 1.08, -0.022em
     lead: Inter, clamp(16px,1.35vw,18px), 1.62, color --fg-2, max 62ch
     body: 15px, 1.62, --muted, max 52ch
     mono-label: 11px, .16em uppercase tracking (ledger stamps) */

  /* Space + shape */
  --container:1200px; --gutter:24px;
  --section-y:120px; /* desktop; 80 tablet; 56 phone */
  --r-sm:6px; --r-md:8px; --r-lg:12px; --r-xl:14px; --r-pill:9999px;

  /* Motion */
  --ease-out-expo:cubic-bezier(0.22,1,0.36,1);  /* THE house easing */
  --ease-standard:cubic-bezier(0.2,0,0,1);      /* UI chrome only */
  --t-press:120ms; --t-ui:180ms; --t-reveal:320ms; --t-scene:600ms; --t-section:700ms;
}
```

Fonts via Google Fonts CDN, subset to used weights: Space Grotesk 500/600,
Inter 400/500/600, JetBrains Mono 400/500. Preconnect + `display:swap`.
Dark theme only — no toggle.

Atmosphere colors (canvas-only, never on DOM text/buttons): aurora base `#08090a`
(identical to `--s0`, so canvas/DOM seam is invisible), lagoon mid
`rgb(9,24,27)`, tide wash `#00cec9` low-alpha.

---

## 5 · BANS (each violation = automatic fail of the critique gate)

1. **Acid `#c7ff2e` in exactly ONE element per viewport** — the primary CTA. A
   second acid element anywhere is a defect. Status dots = tide/white/red only.
2. **No stats/progress/investor language** on the page (no assertions, table
   counts, phases, revenue, market, funding).
3. **Status labels are exactly two**: "Live" / "In flight". Nothing else.
4. **No eyebrow chips** per section. The ONE labeling device is the mono ledger
   stamp (`BLOCK 04 · PLATFORM`).
5. **No icon-in-box cards. No card farms.** Editorial rows, hairlines, asymmetric
   splits. No two adjacent sections share a skeleton.
6. **No gradient text, no gradient buttons, no conic washes** on DOM. Gradients
   live only inside canvas atmosphere.
7. **No fade-up-everything.** Headlines reveal by per-line masks; rows by
   clip-path wipes. (Fade-up cascades are the #1 AI-slop tell.)
8. **No fabricated anything** — no logos, testimonials, partner names, metrics,
   social icons (no verified social presence exists).
9. **One conversion path** — Request access (mailto). No second door.
10. **No custom cursor. No particles. No floating blobs. No glassmorphism.**
    No spring-physics on toggle detents (outExpo, not bounce).
11. **No lorem, no placeholder images, no "coming soon".**
12. Copy is verbatim from §7 — rewriting, adding, or omitting copy is a defect.

---

## 6 · GPU PROGRAM — raw WebGL2 (source provided; port exactly)

Three fragment shaders, GLSL ES 3.00. Mount each as a fullscreen quad. Shared
JS harness per canvas: compile, `requestAnimationFrame` loop, uniforms updated
per frame, `ResizeObserver` + debounce, DPR = `min(devicePixelRatio, 1.5)`,
**pause the loop when canvas offscreen (IntersectionObserver) or
`document.hidden`**. If WebGL2 is unavailable → canvas `display:none`, CSS
fallbacks active (defined per shader). Reduced-motion → never start, fallbacks only.

### 6.1 Aurora — hero + closing atmosphere
```glsl
#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform float uSwell; uniform vec2 uPointer;
out vec4 fragColor;
float hash21(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453123); }
float vnoise(vec2 p){
  vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(hash21(i),hash21(i+vec2(1.0,0.0)),u.x),
             mix(hash21(i+vec2(0.0,1.0)),hash21(i+vec2(1.0,1.0)),u.x),u.y);
}
float fbm(vec2 p){ float v=0.0,a=0.5; for(int k=0;k<5;k++){ v+=a*vnoise(p); p=p*2.03+vec2(1.7,9.2); a*=0.5; } return v; }
void main(){
  float asp = uRes.x/max(uRes.y,1.0);
  vec2 p = vec2(gl_FragCoord.x/uRes.x, 1.0-gl_FragCoord.y/uRes.y);
  p.x *= asp;
  float t = uTime*0.035;                 // ~30s breath. NEVER faster.
  vec2 w = vec2(fbm(p*1.35+t), fbm(p*1.35+vec2(5.2,1.3)-t));
  float f = fbm(p*2.1 + w*1.5 + t*0.4);
  float d = distance(p, vec2(uPointer.x*asp, 1.0-uPointer.y));
  float breathe = exp(-d*1.8)*0.10;      // pointer = gentle warp, not spotlight
  vec3 base = vec3(0.031,0.035,0.039);   // == #08090a
  vec3 lagoon = vec3(0.035,0.094,0.106);
  vec3 tide = vec3(0.0,0.808,0.788);     // #00cec9
  vec3 col = mix(base, lagoon, smoothstep(0.22,0.85,f));
  float washAmt = smoothstep(0.60,0.98,f)*(0.30+uSwell*0.55+breathe);
  col = mix(col, tide*0.22+lagoon, clamp(washAmt,0.0,0.85));
  float vig = smoothstep(1.25,0.35,length(vec2(gl_FragCoord.x/uRes.x, gl_FragCoord.y/uRes.y)-vec2(0.5,0.55)));
  col *= mix(0.6,1.0,vig);
  fragColor = vec4(col,1.0);
}
```
JS: `uTime` from a clock; `uPointer` lerped 0.06/frame; `uSwell` 0→1 (700ms
outExpo) on hero entrance, scroll-mapped 0→1 across the closing section.
**Fallback:** body carries a static CSS radial-gradient
(`radial-gradient(120% 90% at 50% 10%, #0c1a1e 0%, #08090a 60%)`).

### 6.2 Gate seam — signature effect (event-driven, zero idle)
Overlay canvas sized to the consent panel. Idle: fully transparent.
On any toggle/revoke: radial energy seam erupts from the toggle position —
expanding ring + interference rays — **tide for grants, deny-red for
revocations**, ~600ms outExpo envelope, then transparent.
```glsl
#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform float uFire; uniform vec2 uOrigin; uniform float uHue;
out vec4 fragColor;
void main(){
  float asp = uRes.x/max(uRes.y,1.0);
  vec2 p = vec2(gl_FragCoord.x/uRes.x*asp, 1.0-gl_FragCoord.y/uRes.y);
  vec2 o = vec2(uOrigin.x*asp, 1.0-uOrigin.y);
  float r = distance(p,o);
  float ang = atan(p.y-o.y, p.x-o.x);
  float frontPos = (1.0-uFire)*1.25;
  float front = exp(-abs(r-frontPos)*22.0);
  float rays = pow(max(0.0, sin(ang*24.0 + uTime*3.0)), 3.0);
  float e = uFire * clamp(front*(0.55+rays*0.55), 0.0, 1.0);
  vec3 tide = vec3(0.0,0.808,0.788);
  vec3 deny = vec3(0.898,0.282,0.302);
  vec3 col = mix(tide, deny, clamp(uHue,0.0,1.0));
  fragColor = vec4(col*e, e);            // premultiplied energy
}
```
JS: on toggle set `uOrigin` (button center → uv), `uHue` 0 (allow) / 1 (deny),
animate `uFire` 1→0 over 600ms outExpo; blend mode normal, canvas over panel.
Rapid retoggles: restart envelope, newest wins.
**Fallback:** panel border transitions `tide-soft`/`deny-soft` for 240ms and back.

### 6.3 Guilloché — security-print plate (render ONCE, cache as image)
```glsl
#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uDensity;
out vec4 fragColor;
void main(){
  float asp = uRes.x/max(uRes.y,1.0);
  vec2 p = vec2(gl_FragCoord.x/uRes.x*asp, 1.0-gl_FragCoord.y/uRes.y) * (uDensity*8.0);
  float v = sin(p.x*1.2 + sin(p.y*0.9)*2.0)
          + sin((p.x+p.y)*1.05 + 1.7)
          + sin(p.y*1.4 - sin(p.x*0.8)*1.5 + 0.6);
  v /= 3.0;
  float line = smoothstep(0.03, 0.0, abs(v));
  fragColor = vec4(vec3(0.78,0.92,0.90), line*0.08);   // ≤8% opacity, hard ceiling
}
```
Render once at 1200×1200 offscreen → `toDataURL('image/png')` → module-level
singleton string → reused as CSS `background-image` at ≤8% opacity on: identity
card surface, window header strips (60px), closing section, thesis marginalia.
Never animated. **Fallback:** `repeating-linear-gradient(135deg,
transparent 0 6px, rgba(255,255,255,.06) 6px 7px)` at same opacity.

**GPU discipline:** at most 2 continuously-animating canvases in any viewport;
all others paused. Log surface start/stop to console during dev.

---

## 7 · PAGE STRUCTURE — 12 blocks, copy verbatim

CDNs: GSAP 3.12 + ScrollTrigger + ScrollToPlugin (cdnjs), Lenis
(`https://unpkg.com/lenis@1.1.14/dist/lenis.min.js`), Google Fonts. Everything
else hand-rolled. General: `body{background:var(--s0);color:var(--fg)}`,
container 1200px, sections `--section-y` padding, `::selection` acid-soft,
`:focus-visible` tide ring, every button press `scale(.98)` @120ms.

Smooth scroll: Lenis `lerp .1`, native on touch; GSAP ticker synced to Lenis
(`lenis.on('scroll', ScrollTrigger.update)`); anchors via `lenis.scrollTo(target,
{offset:-76, duration:.7, easing:outExpo})`. Reduced-motion → Lenis off.

Global chrome:
- **Ledger spine** (≥1200px): fixed 1px hairline at the left edge of the content
  column; `scaleY` = scroll progress (scrub). Section stamps hang off it.
- **Nav** (fixed, hide on scroll-down/show on scroll-up 180ms; scrolled >8px →
  `backdrop-filter:blur(12px)` + bottom hairline): brandmark + "Wumi Health"
  (Space Grotesk 600) · center links `Platform · Product · Consent · Company`
  (Inter 13.5/500, muted→fg, underline-draw L→R 180ms) with a **tide dot that
  glides between active links** (position measured, animated 300ms outExpo) ·
  right: `⌘K` mono chip + primary acid CTA "Request access" (h 34px, press .98).
  Mobile <768: links → overlay menu (blur scrim, links stagger 60ms, outExpo).
- **Block counter** (right side of nav): mono `block 0007 / 0012`, digits roll
  (0→9 digit-column translateY) as sections enter; at footer animates once to
  `sealed · 0x9f3c…a71d` + dot turns tide. Reduced-motion → static `sealed`.
- **Command palette** (⌘K/Ctrl-K): scrim 60% ink, scale .96→1, items: jump to
  all sections, "Request access" (mailto), "Copy hello@wumihealth.com" (toast
  `copied · hello@`), "Deny everything" (easter egg: fires deny-all in the
  playground + toast `all denied — denial always wins`). Esc/arrows/Enter,
  focus trap.
- **Toasts**: bottom-right, mono 12px, hairline border, `--s2` bg, slide-in 8px
  180ms, out 240ms, hold 1.8s.

### BLOCK 01 · BOOT MOMENT (≤1.1s, once per session)
Black `--s0` fullscreen. Wordmark (Space Grotesk 600, 28px) mask-reveals; under
it a mono line types itself: `> init record … 0x9f3c…a71d ok` with blinking block
cursor; a 1px tide hairline draws L→R under the mark. Total ≤1100ms then wipes
up (clip-path, 400ms outExpo) revealing hero mid-bloom. `sessionStorage` flag →
skip on revisit. Reduced-motion + JS-off → never renders.

### BLOCK 02 · NAV (chrome, above)

### BLOCK 03 · HERO — "the ledger writes itself"
Aurora canvas behind. Centered copy (max 62ch, 96px top):
- H1 (d1, per-word mask reveal, 60ms stagger, blur 4→0):
  **`The patient decides who sees what.`**
  Sub-line same treatment, `--fg-2`: **`Denial always wins.`**
- Lead: `Wumi is a clinic operating system built on a patient-held, CNIC-anchored record. Every read is a consent event. Every event is written to a ledger no one can edit.`
- CTAs: primary acid **"Request access"**
  (`mailto:hello@wumihealth.com?subject=Request%20access%20—%20Wumi%20Health`,
  magnetic ±6px, soft acid halo on hover) + ghost **"See the platform"**
  (scrolls to Platform; tide edge-glow on hover).
- Meta (mono 12px, `--meta`): `Clinic OS · Live — Pharmacy checker · In flight`

**Product window** (max 1040px, `--s1`, hairline, r-xl, deep shadow
`0 24px 60px -30px rgba(0,0,0,.9)`), window-bar: `Consent Ledger / PT-42201-******7-1`
+ Live pill + `ledger v1.4`; guilloché strip on the bar. Two panes:
- **Left — Access scopes** (6 rows): name + sub + segmented Allow/Deny control
  (detent 240ms outExpo, `aria-pressed`):
  1. Diagnostics & labs — Lab results, imaging, vitals — grant
  2. Pharmacy & prescriptions — Dispensing, interaction checks — grant
  3. Specialist referrals — Outbound referral summaries — grant
  4. Emergency override — Break-glass, logged and reviewed — grant
  5. Mental health — Encounter notes, prescriptions — deny
  6. Reproductive health — Encounters, procedures — deny
  Header: `Access scopes` + `Deny all` (deny-red hover wash).
- **Right — Audit ledger** (mono rows: time, `scope read by Actor`, grant/deny
  badge; 5 visible, fade-masked bottom):
  `09:41:07 diagnostics read by City General Labs granted`
  `09:38:52 mental-health requested by Off-network clinic denied`
  `09:22:14 pharmacy read by Wumi Pharmacy granted`
  `08:57:33 reproductive-health requested by Off-network clinic denied`
  `08:44:01 referrals written by Referral desk granted`
- Footer: `4 scopes granted · ledger appended` (live, `aria-live=polite`) +
  `head 0x9f3c…a71d` + copy icon → toast `copied · block 9f3c`.

**Alive behaviors:**
1. Idle loop: every 7–11s a new ledger row mask-wipes in at top (300ms outExpo),
   oldest fades out. Script of 10 pre-written events cycles. Pauses offscreen.
2. Toggle causality: flip → gate seam fires from that button (tide/deny), ledger
   row appends immediately (`scope granted/denied by patient`), status updates.
   Deny-all: one wide deny seam, one row `patient revoked all scopes · denied`,
   status goes deny-red: `all denied — denial always wins`.
3. Window life: pointer-tracked tide border glow (≤200px radius) + ≤3° tilt
   (lerp .08; off on touch).

Entrance: aurora blooms (uSwell 0→1, 700ms), H1 words, window assembles
(scale .97 + clip-wipe 700ms outExpo, rows stagger 90ms), first idle write at +2.5s.
Mobile: panes stack, ledger 4 rows, tilt off, CTAs full-width <480.

### BLOCK 04 · VERB MARQUEE
Full-bleed strip, `--s1`, hairlines, 56px. Drag/fling marquee (velocity from
Lenis scroll boosts it; pauses offscreen). Mono 15px `--fg-2`, tide dots between:
`GRANT · REVOKE · PUBLISH · REFUSE · WRITE · SEAL · AUDIT · ENCRYPT · ROUTE · SCAN · DENY · APPEND ·`
Reduced-motion → static row.

### BLOCK 05 · PROBLEM — editorial rows
Stamp `BLOCK 03 · PROBLEM`. H2 (d2, max 720px): **`The record was never yours.`**
3 rows, grid `64px index | 1fr title | 1.05fr body`, hairline separators:
- 01 **Paper dies in folders.** — `Records live in physical files. When the patient moves clinic, the history stays behind — or disappears in transit. There is no version of the truth to reconcile against.`
- 02 **Consent is a checkbox.** — `One signature at registration, treated as blanket, permanent permission. Nothing ties a specific read to a specific agreement at a specific time.`
- 03 **Denial doesn't exist.** — `Legacy systems grant access at onboarding and never revisit it. There is no way for a patient to refuse one scope — and no record that they did.`
Hover: index 01→mono `ERR` (deny-soft, 240ms outExpo), title tide underline-draw,
one extra mono line swaps in: 01 `fail mode: file not found` · 02 `fail mode:
consent ≠ blanket` · 03 `fail mode: refusal unlogged`. Rows clip-wipe on scroll.

### BLOCK 06 · PLATFORM — pinned scene (the motion centerpiece)
300vh sticky stage (≥1024px; below → 3 stacked static beats, same copy).
Layout: rails column (left) · gate panel (center) · record panel (right).
Beat headlines crossfade per third:
- `Three rails. One gate.` — `Clinic OS writes the encounter. Labs and pharmacy publish to the record.`
- `No grant, no read.` — `Everything that crosses a boundary passes through the consent gate. The gate defaults to closed.`
- `The record assembles.` — `Patient-held. CNIC-anchored. Every event written to an append-only ledger.`
Scrub (ScrollTrigger, reversible, no snap):
- p 0→.30: three SVG rail paths draw (dashoffset 100%→0), each rail label +
  pill fades in on completion: Clinic OS · Live / Labs · Live / Pharmacy · In flight.
- p .30→.55: 3 tide pulses travel the paths, converge into the gate.
- p .50 one-shot: gate seam fires center-origin (tide), gate border flashes tide-soft.
- p .55→.85: record lines wipe in 120ms apart: `Holder — patient` ·
  `Identity — CNIC-anchored` · `Scopes — declared by the patient` ·
  `Audit — append-only` · `PHI — encrypted at rest`.
- p .85→1: beat-3 settles.
Seam does not refire on reverse scroll (latch until p<.4). Mobile: paths draw
once per beat on in-view; seam fires once per beat.

### BLOCK 07 · PRODUCT WINDOW — one frame, three surfaces
7/5 grid: left copy rail (sticky), right big window (min 640px, guilloché bar,
tide spotlight border, ≤3° tilt). Surface switcher = three window-bar tabs
(Encounter / Chain / Card), x-slide 24px + blur 4→0 crossfade 260ms outExpo.
Copy rail per surface:
- Stamp `BLOCK 05 · PRODUCT`. H2: **`Real software, not promises.`**
- Encounter: `The visit, on one surface.` + `Patient header, vitals, visit notes and orders in one working screen. Free-text PHI is encrypted at rest.` Specs: `Identity — CNIC-anchored patient record` / `At rest — free-text PHI encrypted` / `Orders — lab and pharmacy rails attached`
- Chain: `Every read leaves a mark.` + `The ledger is append-only and hash-linked: each entry commits to the one before it. A removed or altered record breaks the chain on inspection.` Specs: `Structure — append-only, hash-linked` / `Coverage — every read, every write` / `Break-glass — logged and reviewed`
- Card: `One card. Whole history.` + `The record is keyed to the national identity number, not to a clinic's local ID. The health card carries a scannable QR and a masked CNIC — enough to route a record, not enough to expose it.` Specs: `Anchor — CNIC` / `Card — scannable QR` / `Display — 42201-******7-1`

**A — Encounter:** bar `Encounter / ENC-4471` + Live pill. Patient header
`Ayesha S. · CNIC 42201-******7-1 · 41 · F · MRN WU-88214`. Inner tabs
(Encounter/Orders/Notes/History) with sliding pill indicator. Vitals quad count
up on entry: BP 118/76 · HR 82 bpm · Temp 37.1°C · SpO₂ 98%. Visit note:
`Subjective: intermittent chest discomfort on exertion, 3 days. Objective:
vitals stable, no acute distress. Plan: baseline labs, review in 48h.`
Orders: Complete blood count · Lab · City General · Live / Lipid profile ·
Lab · City General · Live / Amoxicillin 500 mg · Pharmacy · interaction check ·
In flight. Inner tabs switch real content (Orders = 5 rows, Notes = 2 entries,
History = 4-row timeline). Footer `saved · 14:02:19 · phi encrypted at rest`.

**B — Chain:** 5 chained rows with left spine dots, each:
`#00412 · 14:02:19 · diagnostics read · City General Labs · granted` +
hash pair `hash 0x9f3c…a71d / prev 0x71e0…4b92`; row 2 is
`mental-health requested · Off-network clinic · denied`. Hashes count-in on
entry (digit roll). Hash hover → tooltip `sha-256 · first 8 · immutable`.
Ghost button **"Verify chain"**: tide scan-line sweeps rows top→bottom (900ms),
footer stamps `chain intact · 5 entries · 0 mutations`, copy icon → toast
`copied · block 4f2a`.

**C — Card:** the 3D moment. CSS `perspective(1200px)`, pointer tilt ≤10° with
4 translateZ depth layers (card 0 / monogram +16px / text +8px / QR +24px /
guilloché plate −12px), lerp .08, no spring. Face: brandmark + `Health Card`
label, monogram `AS`, `Ayesha Siddiqui`, `MRN WU-88214 · holder: patient`,
tide-highlighted CNIC `42201-******7-1`, DOB `1985-03-14`, deterministic QR
(25×25 seeded SVG with finder patterns — generate in JS, deterministic LCG
`seed 0x2f6b; next = (seed*1664525+1013904223)>>>0`), foot `scan to route ·
NADRA-anchored`. Click card → flip `rotateY 180` 600ms outExpo: back = full
guilloché + 160px QR + `verify at any clinic`. Click QR → lightbox: fullscreen
`--s0/95%` scrim, QR large, one tide scan pass, caption
`route: wumi.health/r/4f2a…`, focus trap, Esc.

### BLOCK 08 · CONSENT PLAYGROUND — "Try refusing."
Full-bleed `--s1` slab, hairlines, 120px pad. Left: H2 (d2) **`Try refusing.`**
Lead: `This is the whole product in one gesture. Flip a switch. Watch the ledger. Deny everything — nothing breaks, because denial is a first-class state, not an error.`
Mono instruction (`--meta`): `interactive · no data leaves this page`.
Stamp `BLOCK 06 · CONSENT`.
Right: the board (840px) — same engine as hero (shared JS state), 6 scopes as
editorial rail switches (row hairlines, tide switch, detent 240ms), right column
chain viewer capped 9 rows + `+N older · append-only` note, footer
`N scopes granted · M denied · ledger appended`, copy-field head hash →
`copied · block 9f3c`. Deny-all = signature: 6 detents stagger 80ms, one wide
deny seam sweeps the board, chain appends `patient revoked all scopes · denied`,
H2's period flips deny-red 900ms.

### BLOCK 09 · THESIS — quiet pause
Narrow (840px), 150px, no canvas. H2 mask-reveals:
`A medical record should belong to ` + rolling phrase (heavy spring —
slide/rotateX/blur, 2.6s interval): `the person it describes` / `the patient` /
`no clinic` / `no database`.
Tenets 2×2 (mono tide index + grotesk h3 19px + body):
- 01 Patient-held — `The record travels with the patient, not the clinic. Leaving a provider does not mean leaving your history behind.`
- 02 Consent-governed — `Access is granted scope by scope and revocable at any time. Denial is a first-class state, not an exception path.`
- 03 Rails, not features — `Identity, consent, audit, labs, pharmacy — the infrastructure. Clinics build their practice on top.`
- 04 Anchored to the CNIC — `Keyed to the one identity every patient already holds. One record, every clinic, no re-registration.`
Pull-quote (hairline left rule): `Denial always wins.` attributed mono
`— the one rule the whole system is built to keep.`
Tenets hover: tide border trail (light follows border perimeter).

### BLOCK 10 · FOUNDERS
Stamp `BLOCK 08 · COMPANY`. H2: **`An engineer and a physician.`** 2-up cards
(`--s1`, hairline, r-lg, border-trail hover), monogram squares:
- `Muhammed Musa — Founder & CEO` — `Ph.D. in Computer Science. Leads all engineering — identity, the consent ledger, and the security model behind it.`
- `Ayaz Ahmed Awan, MD — Co-founder` — `Practicing physician with 12+ publications. Shapes the clinical workflows and the rails clinicians actually use.`

### BLOCK 11 · FAQ
Narrow (760px). Stamp `BLOCK 09 · QUESTIONS`. H2: **`What clinics ask.`**
Accordion (one-open, height spring 340/34 + opacity 240ms, plus→minus icon
morph 480/28, question Space Grotesk 19px, answer `--fg-2` 16px, rows r-xl,
`--s1`, hairline, 10px gap):
1. **What do we need to run Wumi?** — `A modern browser and an onboarding session. The Clinic OS runs in it; labs and pharmacy rails connect as you adopt them.`
2. **Who owns the record?** — `The patient holds it. Your clinic writes encounters to it under scopes the patient has granted. The record outlives any single clinic's relationship with the patient.`
3. **What happens when a patient denies a scope?** — `The read fails closed. No fallback, no override, no silent default-open. The refusal is written to the ledger like every other event. Break-glass exists for emergencies — logged and reviewed.`
4. **What about the files we already have?** — `Onboarding works through your existing paper and records with you directly — clinic by clinic, shelf by shelf. Ask us about yours.`
5. **How do labs and pharmacy connect?** — `Labs publish results straight to the record — that's live. The pharmacy drug-interaction checker is in flight. Both run on the same consent gate.`
6. **What does it cost?** — `Pricing is set with each clinic as it comes on. Talk to us — hello@wumihealth.com.`

### BLOCK 12 · CLOSING + FOOTER — the seal
Aurora re-mounts (same canvas module second mount, uSwell scrubbed 0→1 as the
section enters — final breath). Centered narrow:
- Stamp `BLOCK 12 · SEAL`. H2: **`Run one clinic on Wumi.`**
- Lead: `If a consent check cannot complete, access is denied. That is the whole product. Denial always wins.`
- Primary acid CTA **"Request access"** (52px height, magnetic ±6px, halo).
- Beneath: ghost row `hello@` that expands on hover to `hello@wumihealth.com`,
  click → copy → toast `copied · hello@`.
- Compact form (hairline fields, floating labels): `Clinic name`, `Your name`,
  `Email` (email validation, deny ring + ±2px shake once on invalid). Submit
  "Send request" (ghost, tide edge-glow): opens mailto compose
  (`subject=Request access — Wumi Health`, body carries the three fields) +
  toast `request drafted · seal it in your mail app`. No fake server success.
- Footer: hairline; brand left; links `Platform · Product · Consent · Company ·
  hello@wumihealth.com` (underline-draw); right `© 2026 Wumi Health` + pills
  `Clinic OS · Live — Pharmacy checker · In flight`; centered mono
  `sealed · 0x9f3c…a71d · 0012 entries · denial always wins`. Spine completes
  to full height; nav counter seals.

---

## 8 · MICRO-INTERACTION TABLE (exact; nothing outside this ships)

| # | Trigger | Behavior | Timing |
|---|---------|----------|--------|
| 01 | any press | scale(.98) | 120ms |
| 02 | acid CTA hover | acid-hover bg + halo | 180ms |
| 03 | acid CTA pointer near | magnetic ±6px | lerp spring-ish, no overshoot |
| 04 | ghost CTA hover | tide edge-glow | 240ms |
| 05 | nav link hover | underline draw L→R | 180ms outExpo |
| 06 | section change | tide dot glides between nav links | 300ms outExpo |
| 07 | scope toggle | detent + aria-pressed + seam + row append | 240ms outExpo + 600ms seam |
| 08 | deny-all | stagger 80ms + wide deny seam + H2 period flips | as specced |
| 09 | hash hover | tooltip `sha-256 · first 8 · immutable` | 120ms fade + 4px slide |
| 10 | copy click | toast | in 180 / hold 1.8s / out 240 |
| 11 | window pointer | tide spotlight border + ≤3° tilt | lerp .08 |
| 12 | card pointer | 3D tilt ≤10°, 4 depth layers | lerp .08 |
| 13 | QR click | lightbox + scan pass | fade 240, scale .97 |
| 14 | verify chain | scan sweep + hash count + stamp | 900ms one-shot |
| 15 | surface tabs | x24/blur crossfade | 260ms outExpo |
| 16 | inner tabs | pill glides | 300ms outExpo |
| 17 | accordion | spring 340/34 height + icon morph 480/28 | per spec |
| 18 | problem row hover | ERR swap + underline + mono fail-mode line | 240ms outExpo |
| 19 | marquee | drag/fling, velocity boost, pause offscreen | friction .94 |
| 20 | ⌘K | scrim + scale .96→1 + item stagger 40ms | 200ms |
| 21 | form focus | label raises | 180ms outExpo |
| 22 | form invalid | deny ring + shake ±2px once | 240ms |
| 23 | tenet/founder hover | tide border trail | 500ms loop |
| 24 | scroll velocity | marquee boost + counter ease | scrub-linked |
| 25 | section enter | clip-wipe rows, stagger 90ms, max 5 | 600ms outExpo |

Headlines: per-line/per-word mask reveal (translateY 105%→0 inside
overflow:hidden), 600ms outExpo, 90ms stagger. Body copy: opacity + 2px rise
320ms. Everything once, `once:true` on enter.

---

## 9 · RESPONSIVE + A11Y + PERF + ACCEPTANCE

**Responsive:** ≥1200 full (spine, pinned scene, 7/5 split, 3D card) ·
1024–1199 same minus spine · 768–1023 platform un-pins to stacked beats, window
full-width, playground stacks, tilt off · <768 overlay nav, panes stack,
problem rows `40px index | 1fr`, tenets/founders 1-col, CTAs ≥44px, card flat
(tap flips, no tilt) · <480 hero CTAs full-width column, ledger rows wrap text.
No horizontal overflow at 390px — hard gate.

**A11y:** skip-link first tab stop; landmarks; real buttons/inputs everywhere;
toggles `aria-pressed`; accordion `aria-expanded/controls`; tabs full arrow-key
pattern; palette + lightbox focus trap + restore; ledger status
`aria-live=polite`; grant/deny always paired text+color; contrast (fg/s0 17.9,
muted/s0 7.4, tide/s0 9.9, acid/ink 11.9). `prefers-reduced-motion: reduce` →
boot skipped, Lenis off, canvases static (CSS gradient fallback), wipes/loops →
instant, marquee static, rolling phrase → static first phrase, card flat,
counters instant. **JS off → every section fully rendered and credible**
(reveals default-visible, canvases replaced, demos show initial state) — this
is the unfailable bar.

**Perf:** scroll 60fps at 1440×900 (transform/opacity/clip-path ONLY — never
animate layout props); ≤2 animating canvases per viewport; DPR ≤1.5; IO-pause
everything offscreen; `content-visibility:auto` below fold; total file
target <150KB (excl. CDN).

**ACCEPTANCE — all must pass before you finish; verify each with
`agent-browser` and list results:**
1. JS off: full content visible, credible, CSS atmosphere only.
2. Console zero errors on load + every interaction in this doc.
3. WebGL2 active; stub failure → fallbacks fire with identical meaning.
4. 390px: no horizontal overflow; CTAs ≥44px; hero stacks legibly.
5. Reduced-motion: content 100% complete, no residual transforms.
6. Keyboard: palette, tabs, toggles, accordion, lightbox, form all operable.
7. Copy audit: every string matches §7 verbatim; grep for banned terms
   (assertions, tables under, phases, revenue, market, funding, %) → zero hits.
8. Acid audit: exactly one acid element per viewport at any scroll position.
9. Status audit: only "Live" / "In flight" appear.
10. Critique theater ≥8 average, no dimension <7 (iterate until met).
11. Block counter seals at footer; spine reaches full height.
12. Boot once per session; revisit skips.

---

## 10 · PROCESS

1. Read this entire prompt once more end-to-end before writing any code.
2. Build in one continuous `index.html`: tokens → chrome → hero → blocks in
   order → shaders → interactions. No placeholders at any intermediate state.
3. Self-QA loop with `agent-browser` (screenshots 1440 + 390, console read,
   click every interactive) until all 12 acceptance items pass.
4. Run `Critique theater` — iterate until ≥8/no-dimension<7.
5. Final passes: `web-design-guidelines` → `review-animations` →
   `impeccable-design-polish`.
6. Deliver: the finished `index.html` in the project, plus a short QA table
   (each acceptance item + pass/fail evidence).

Where this prompt and your instincts conflict, the prompt wins. Where the
prompt is silent, choose the quieter option.
