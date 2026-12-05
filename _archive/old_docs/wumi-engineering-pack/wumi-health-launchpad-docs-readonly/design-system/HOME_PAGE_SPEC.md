# WUMI HEALTH — HOME PAGE MASTER SPEC
### Version 2 · 2026-09-12 · "The Living Ledger"

**This document is a complete build spec.** An AI agent receiving it must be able to
build the entire landing page — structure, copy, design, motion, shaders, interactions —
without asking a single clarifying question. Everything is decided below. Where a
value is given, use it verbatim. Where judgment is needed, the rules below are the
judgment.

**Supersedes** `prompts/MASTER_PROMPT_HOME_PAGE.md` (2026-09-11 restraint doctrine).
What survives from that doctrine: acid ≤ once per viewport, no fabricated anything,
editorial asymmetry, exactly two status labels, cold-declarative voice, one conversion
path, product-UI-first, "static frame credible with JS off." What changes: the client
(now the user) wants the page **alive** — a real GPU atmosphere program, scroll
choreography, dense micro-interactions. This spec budgets that ambition so it reads
as craft, not circus.

---

## 0 · PRODUCT TRUTH (the only allowed claims)

This is a **client-facing landing page** — for clinics, physicians, patients, partners.
It is NOT a pitch deck. **No company stats, no build progress, no investor framing.**
Banished from this page: 748 assertions, 40 tables, 26 tables, 6/13 phases, revenue,
market sizes, funding, "Pakistan first MENA next" expansion talk, any number that
traces to the vault. Those live in decks, not here.

Allowed and required (all verified):
- Wumi = clinic operating system + patient-held, CNIC-anchored medical record.
- Every read is a consent event; every event is written to an append-only ledger.
- **"The patient decides who sees what. Denial always wins."**
- Consent gate is fail-closed: if a check cannot complete, access is denied.
- Free-text PHI is encrypted at rest.
- Labs: results publish straight to the record. Pharmacy: fail-closed
  drug-interaction checker. Status labels on the page are exactly two:
  **"Live"** / **"In flight"** — never anything else ("coming soon", "beta", "v2.1" are defects).
- Identity: CNIC-anchored + scannable QR health card. Display form: `42201-******7-1`.
- Founders: Muhammed Musa (Founder & CEO, Ph.D. CS, leads all engineering) and
  Ayaz Ahmed Awan, MD (Co-founder, practicing physician, 12+ publications).
  Basic info only — no equity, no bootstrap dollars.
- Contact: hello@wumihealth.com.

Every piece of copy on the page must trace to this list. If it isn't here, it doesn't ship.

---

## 1 · CREATIVE CONCEPT — "The Living Ledger"

**One idea carries the page: the page itself is an append-only ledger, and the visitor
is the newest entry.**

- A patient's medical story is a chain of events — encounters, reads, grants, refusals.
  The page is built as that chain: sections arrive like ledger entries (stamped,
  hash-marked, mask-wiped), and a **block counter in the nav ticks up as you scroll**
  (`block 0003 / 0012`). At the footer, the chain **seals** (`sealed · 0x9f3c…a71d`).
- The page feels alive because the ledger never stops writing: the hero ledger appends
  real rows while you watch, the consent gate fires energy seams when you toggle, the
  atmosphere breathes like ink under water.
- Everything dark, quiet, machined — near-black Linear-grade chrome — with **one acid
  seal**: the single primary action. The rest is ink, hairline, mono, and tide.

**Look in one sentence:** Linear's structural precision × banknote security-print
atmosphere × a real medical product running in every frame.

The bar the page cannot fail: **any single static frame must look like a photograph of
real software.** Motion reveals craft; it never carries meaning that the static frame
lacks.

---

## 2 · NON-NEGOTIABLES (defects if violated)

1. **Acid `#c7ff2e` appears in exactly one element per viewport** — the primary CTA
   ("Request access" / closing "Run one clinic on Wumi" — same component). A second
   acid element anywhere is a defect. Status dots use tide/white/red, never acid.
2. **No stats, no progress, no investor language** (see §0).
3. **Two status labels only**: "Live" / "In flight".
4. **No eyebrow chips** on every section. Section labels exist as mono ledger stamps
   (`BLOCK 04 · PROBLEM`) — this is the *one* labeling device, used consistently.
5. **No icon-in-box cards. No card farms.** Editorial rows, hairlines, asymmetric
   splits. No two adjacent sections share the same skeleton.
6. **No gradient text, no gradient buttons, no conic washes.** Gradients live only
   inside canvas atmosphere (shader), never on DOM type or controls.
7. **Cold declarative copy.** Binary verbs: grant / revoke / publish / refuse / write /
   seal. At most ONE question on the entire page (the closing headline is a statement;
   FAQ questions are questions by nature — those don't count against the register).
8. **No fabricated anything** — no logos, metrics, testimonials, partner names that
   don't exist. Demo data uses the canonical fictional patient: Ayesha Siddiqui,
   CNIC `42201-******7-1`, MRN `WU-88214`, ENC-4471, City General (labs), Wumi
   Pharmacy, Off-network clinic.
9. **Product-UI-first.** Every showcase is a real product fragment (window, ledger,
   card), never an abstract illustration.
10. **One conversion path** → request access (mailto + mini form). No second door.
11. Dark theme only. No theme toggle on this page.
12. **JS off = page complete.** Every section renders fully with JavaScript disabled
    (reveals default-visible under `html:not(.js)`, canvases replaced by CSS
    atmosphere fallback). This is the unfailable bar.

---

## 3 · STACK, LOCATION, INSTALLS

Build target: **`wumi-health-launchpad/docs/design-system/site/home/`** — a fresh
Vite + React + TS + Tailwind app (sibling of verified `site/v2/`). The existing
deployed wumihealth.com app is NOT touched.

```bash
mkdir -p docs/design-system/site/home && cd docs/design-system/site/home
npm create vite@latest . -- --template react-ts
npm i vgpu@0.4.1 motion lenis react-lenis --legacy-peer-deps   # --legacy-peer-deps REQUIRED here
npx motion-primitives@latest add text-effect in-view transition-panel text-loop sliding-number animated-background border-trail spotlight tilt magnetic glow-effect
npx shadcn@latest add https://microkit.co/r/cursor-edge-glow-button.json
npx shadcn@latest add https://microkit.co/r/blur-glide-menu.json
npx shadcn@latest add https://microkit.co/r/expanding-icon-tabs.json
npx shadcn@latest add https://microkit.co/r/read-more-swap.json
npx shadcn@latest add https://microkit.co/r/spotlight-indicator.json
npx shadcn@latest add https://microkit.co/r/contact-details-reveal.json
npx shadcn@latest add https://microkit.co/r/focus-input.json
npx shadcn@latest add @unlumen-ui/motion-faqs-accordion
```

**vgpu 0.4.1 API (verified pattern, same as `site/v2/src/ink.ts` — READ THAT FILE
FIRST, it is a working implementation in this repo):**
`init()` → `surface()` → `effect(gpu, wgsl, { set: { params: { … } } })` → `clock()` →
`frameLoop()`. Fullscreen fragment shaders declare `@fragment fn fs(@location(0) uv:
vec2f)`; uniforms go in a struct bound as `var<uniform> params: Params`, and JS sets
them keyed by binding name via `effect.set.params.<name>`. WGSL is imported via
Vite `?raw`. Reference gallery: `npx vgpu examples search|show|cat|pull`; docs:
https://vgpu.sh/llms.txt. Exact signatures may drift by minor version — reconcile
against `site/v2/src/ink.ts` and the docs, and keep one thin `useGpuSurface()` hook
so drift is contained.

**Dev server gotcha (from v2):** run `node ./node_modules/vite/bin/vite.js --port 8093
--strictPort` — `npm run dev` via npx can hang on this machine.

**Motion lib:** `motion` (Motion for React, `motion/react`) for springs,
`useScroll`/`useTransform` scrub, layout animations. **Lenis** (`react-lenis`) for
smooth scroll. No GSAP, no three.js (3D = CSS perspective + layered parallax +
shader depth illusion; deliberately lean).

**Fonts (Google Fonts, subset to used weights):** Space Grotesk 500/600 (display),
Inter 400/500/600 (UI), JetBrains Mono 400/500 (mono). `font-display: swap`,
preconnect. These are locked from the Linear variant the client chose.

---

## 4 · DESIGN TOKENS (copy verbatim into `src/styles/tokens.css`)

```css
:root {
  /* Ink scale — locked from the approved Linear variant */
  --s0:#08090a; --s1:#0d0e10; --s2:#131417; --s3:#191a1e; --s4:#22242a;
  --line:        rgba(255,255,255,.07);
  --line-strong: rgba(255,255,255,.12);
  --line-soft:   rgba(255,255,255,.05);
  --fg:#f7f8f8; --fg-2:#d0d6e0; --muted:#8a8f98; --meta:#62666d;

  /* The Seal + instruments (see rule §2.1) */
  --acid:#c7ff2e; --acid-on:#0a0c05; --acid-hover:#d6ff5c; --acid-active:#a8e01f;
  --acid-soft: rgba(199,255,46,.12);
  --tide:#00cec9; --tide-soft: rgba(0,206,201,.12);
  --deny:#e5484d; --deny-soft: rgba(229,72,77,.12);

  /* Type */
  --font-display:"Space Grotesk","Inter",system-ui,sans-serif;
  --font-ui:"Inter","SF Pro Display",system-ui,sans-serif;
  --font-mono:"JetBrains Mono",ui-monospace,"SF Mono",Menlo,monospace;
  --d1: clamp(40px, 7.4vw, 80px) / .97 / -0.035em;   /* grotesk 500 */
  --d2: clamp(28px, 4.6vw, 52px) / 1.01 / -0.03em;
  --d3: clamp(22px, 2.6vw, 30px) / 1.08 / -0.022em;
  --lead: clamp(16px, 1.35vw, 18px) / 1.62 / -0.01em;  /* fg-2, max 62ch */
  --body: 15px / 1.62 / -0.008em;                       /* muted, max 52ch */
  --mono-label: 11px / .16em uppercase;                 /* ledger stamps */

  /* Space + shape */
  --container: 1200px; --gutter: 24px;
  --section-y: 120px / 80px / 56px;   /* desktop / tablet / phone */
  --r-sm:6px; --r-md:8px; --r-lg:12px; --r-xl:14px; --r-pill:9999px;

  /* Motion */
  --ease-out-expo: cubic-bezier(0.22, 1, 0.36, 1);   /* THE easing — use everywhere */
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);       /* UI chrome only */
  --t-press: 120ms; --t-ui: 180ms; --t-reveal: 320ms; --t-scene: 600ms; --t-section: 700ms;
  --press: scale(.98);
}
```

Atmosphere colors (canvas-only, never DOM text/buttons): aurora ink base `#08090a`
(matching `--s0` so the DOM/canvas seam is invisible), lagoon mid `rgb(9,24,27)`,
tide wash `#00cec9` at low alpha, deny wash only inside the gate seam.

---

## 5 · GLOBAL CHROME

### 5.1 The ledger spine (site-wide connective device)
- A 1px vertical hairline (`--line`) fixed to the left edge of the content column,
  visible desktop ≥1200px only, `scaleY` = scroll progress (outExpo, scrub-linked).
  Section stamps hang off it. This is the "chain growing" made visible.
- **Nav block counter** (right side of nav): mono `block 0007 / 0012` using
  SlidingNumber digits; number = current section index + scroll fraction; at the
  footer it animates once to `sealed · 0x9f3c…a71d` and the dot next to it turns tide.
  Skipped entirely under reduced-motion (shows static `sealed` state).

### 5.2 Nav (grammar: 52-lib **10 pill-navbar**, adapted dark)
- Left: brandmark + "Wumi Health" (Space Grotesk 600). Brandmark = existing W
  mark (SVG from the variant, acid stroke).
- Center: `Platform · Product · Consent · Company` — Inter 13.5/500, muted→fg hover,
  underline draw L→R 180ms. **Active section indicator: microkit spotlight-indicator**
  (tide dot that glides between links).
- Right: `⌘K` mono chip (opens palette, magnetic ±4px) + primary acid CTA
  "Request access" (btn-primary, 34px height, press .98).
- Behavior: hide on scroll-down / show on scroll-up (translateY, 180ms standard),
  add `backdrop-filter: blur(12px)` + `--line` bottom border when scrolled >8px.
- Mobile <768: links collapse into **microkit blur-glide-menu** (hamburger → blurred
  overlay, links stagger in 60ms apart, outExpo).

### 5.3 Command palette (52-lib **20 command-palette**)
- `⌘K` / `Ctrl-K` / clicking the chip. Items: jump to all sections, "Request access"
  (mailto), "Copy hello@wumihealth.com" (toast `copied · hello@`), "Deny everything"
  (easter egg: fires deny-all in the playground + toast `all denied — denial always
  wins`), theme: none (dark only). Esc closes, arrows navigate, Enter selects,
  focus trap, scrim 60% ink.

### 5.4 Footer
- Hairline top. Left: brand. Center: 52-lib **39 link-set** (Platform, Product,
  Consent, Company, hello@wumihealth.com — underline-draw links). Right: mono
  `© 2026 Wumi Health` + status line `Clinic OS · Live — Pharmacy checker · In flight`
  (two pills, grammar from 25 badge-set). Below, centered mono stamp:
  `sealed · 0x9f3c…a71d · 0012 entries · denial always wins`.

### 5.5 Cursor, selection, focus
- Native cursor (no custom cursor — slop risk). `::selection` acid-soft.
- `:focus-visible`: `0 0 0 2px var(--tide-soft), 0 0 0 4px transparent` + 4px radius.
- Global press `.98` on every button/toggle (120ms).

---

## 6 · MOTION SYSTEM

### 6.1 Easings & springs
- **outExpo** is the house easing (all reveals, wipes, seams). Standard cubic for
  nav/hover chrome. Motion springs: toggles `stiffness 300 / damping 30`;
  accordion `280/28`; tab pill `bounce .2 / duration .3` (microkit default);
  card lift `200/15`. No other spring settings.

### 6.2 Reveal grammar — mask-wipes, NOT fade-up cascades
Fade-up-everything is the #1 AI-slop tell. House grammar:
- **Headlines**: per-line mask reveal — lines wrapped in `overflow:hidden` spans,
  inner `translateY(105%) → 0`, 600ms outExpo, 90ms line stagger. (Hero uses
  microkit **text-effect** per-word variant: 8ms/word extra, blur 4px→0.)
- **Rows/sections**: `clip-path: inset(0 0 100% 0)` → `inset(0 0 0% 0)`, 600ms
  outExpo — a wipe, like a ledger row printing.
- **Body copy**: opacity 0→1 + 2px rise, 320ms. Maximum reveal cascade: 5 items,
  90ms stagger — then stop.
- All reveals via microkit **in-view** (`once:true, margin 0 0 -12% 0`).
- `html:not(.js)` and `prefers-reduced-motion: reduce` → everything pre-revealed.

### 6.3 Smooth scroll
- Lenis via `react-lenis`: `lerp 0.1`, `wheelMultiplier 1`, `smoothTouch: false`
  (native on touch). Sync Motion: `lenis.on('scroll', ({velocity}) => …)` feeds
  marquee velocity boost and nav counter easing. Anchor links → `lenis.scrollTo`
  with 120ms outExpo, `offset -76px` (nav height).
- Scroll listeners passive; all scroll-scrubbed animations via `useScroll` +
  `useTransform` on transform/opacity/clip-path only — **never** layout props.

### 6.4 Pinned scenes
One pinned scene (Platform, §9.6): 300vh section, `position:sticky top:0` inner
`100vh` stage; `useScroll` target maps progress to beats (ranges in §9.6). Disabled
<1024px → static 3-beat stacked layout (same copy, no pin).

### 6.5 Motion budget (anti-circus)
- ≤ **2 GPU surfaces animating simultaneously** per viewport (aurora counts only
  while animating; guilloché is rendered once and cached as an image).
- Idle animation allowed in exactly two places: hero aurora drift + hero ledger
  self-writing loop. Everything else animates on scroll/pointer/state-change only.
- One signature interaction per section (the bolded MICRO item in each spec below).
- Marquee/creeping elements pause fully when offscreen (IO) and when `document.hidden`.

---

## 7 · GPU PROGRAM (vgpu / WebGPU)

Three shader surfaces. All WGSL below compiles against the vgpu 0.4.1 pattern
(struct `Params`, `var<uniform> params: Params`, `@fragment fn fs(@location(0) uv:
vec2f) -> @location(0) vec4f`). Reconcile exact mount code with
`site/v2/src/ink.ts` (verified working in this repo) and https://vgpu.sh/llms.txt.

### 7.1 Aurora — hero + closing atmosphere (the "gradients")
Fullscreen canvas behind hero content (and re-mounted at closing, same shader,
`uSwell` driven by scroll proximity). Slow domain-warped fbm ink: near-black base
identical to `--s0`, breathing lagoon-teal mid-tones, one low-alpha tide wash that
blooms on the swell. Pointer = subtle warp, not a spotlight.

```wgsl
struct Params {
  res:    vec2f,   // canvas px
  time:   f32,     // seconds
  swell:  f32,     // 0..1 (scroll proximity / entrance bloom)
  pointer:vec2f,   // uv, lerped
}
var<uniform> params: Params;

fn hash21(p: vec2f) -> f32 {
  return fract(sin(dot(p, vec2f(127.1, 311.7))) * 43758.5453123);
}
fn vnoise(p: vec2f) -> f32 {
  let i = floor(p); let f = fract(p);
  let u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2f(1.0, 0.0)), u.x),
             mix(hash21(i + vec2f(0.0, 1.0)), hash21(i + vec2f(1.0, 1.0)), u.x), u.y);
}
fn fbm(p_in: vec2f) -> f32 {
  var v = 0.0; var a = 0.5; var p = p_in;
  for (var i = 0; i < 5; i++) {
    v += a * vnoise(p);
    p = p * 2.03 + vec2f(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

@fragment
fn fs(@location(0) uv: vec2f) -> @location(0) vec4f {
  let asp = params.res.x / max(params.res.y, 1.0);
  var p = uv; p.x *= asp;
  let t = params.time * 0.035;                       // ~30s breath. NEVER faster.
  let w = vec2f(fbm(p * 1.35 + t), fbm(p * 1.35 + vec2f(5.2, 1.3) - t));
  let f = fbm(p * 2.1 + w * 1.5 + t * 0.4);
  let d = distance(p, params.pointer * vec2f(asp, 1.0));
  let breathe = exp(-d * 1.8) * 0.10;               // pointer = gentle warp only
  let base  = vec3f(0.031, 0.035, 0.039);           // == #08090a, seam-invisible
  let lagoon= vec3f(0.035, 0.094, 0.106);           // teal-ink mid  (≈ #09181b fam)
  let tide  = vec3f(0.0, 0.808, 0.788);             // #00cec9
  var col = mix(base, lagoon, smoothstep(0.22, 0.85, f));
  let washAmt = smoothstep(0.60, 0.98, f) * (0.30 + params.swell * 0.55 + breathe);
  col = mix(col, tide * 0.22 + lagoon, clamp(washAmt, 0.0, 0.85));
  let vig = smoothstep(1.25, 0.35, length(uv - vec2f(0.5, 0.45)));
  col *= mix(0.6, 1.0, vig);
  return vec4f(col, 1.0);
}
```
JS drives: `time` from `clock()`, `pointer` lerped 0.06/frame, `swell` 0→1 on hero
entrance (700ms outExpo) and scroll-mapped 0→1 across the closing section. Hero
entrance: canvas fades in from the DOM base color (not opacity-black) 700ms.

### 7.2 Gate seam — the signature effect (consent energy)
A transparent-overlay canvas sized to the consent gate panel (hero window + platform
gate). Idle: fully transparent (zero cost). **On any toggle/revoke:** a radial
energy seam erupts from the toggle's position — expanding ring front + radial
interference rays — tide for grants, deny-red for revocations, ~600ms outExpo
envelope, then transparent. No idle animation; state-change only.

```wgsl
struct Params {
  res:   vec2f,
  time:  f32,
  fire:  f32,    // envelope 1→0, JS-driven each frame
  origin:vec2f,  // uv where the toggle fired
  hue:   f32,    // 0 = tide (grant), 1 = deny (revoke)
}
var<uniform> params: Params;

@fragment
fn fs(@location(0) uv: vec2f) -> @location(0) vec4f {
  let asp = params.res.x / max(params.res.y, 1.0);
  let p = vec2f(uv.x * asp, uv.y);
  let o = vec2f(params.origin.x * asp, params.origin.y);
  let r = distance(p, o);
  let ang = atan2(p.y - o.y, p.x - o.x);
  let frontPos = (1.0 - params.fire) * 1.25;                 // ring expands as fire decays
  let front = exp(-abs(r - frontPos) * 22.0);
  let rays = pow(max(0.0, sin(ang * 24.0 + params.time * 3.0)), 3.0);
  let e = params.fire * clamp(front * (0.55 + rays * 0.55), 0.0, 1.0);
  let tide = vec3f(0.0, 0.808, 0.788);
  let deny = vec3f(0.898, 0.282, 0.302);
  let col = mix(tide, deny, clamp(params.hue, 0.0, 1.0));
  return vec4f(col * e, e);                                  // premultiplied energy
}
```
JS: on toggle set `origin` from the button's center, `hue` 0/1, then animate `fire`
1.0→0.0 over 600ms outExpo inside frameLoop. Multiple rapid toggles: restart envelope
(newest wins). **Fallback (no WebGPU):** the gate panel's border transitions to
`tide-soft` (grant) / `deny-soft` (deny) for 240ms and back — same meaning, zero GPU.

### 7.3 Guilloché — security-print plate (rendered ONCE)
Banknote interference line-families, rendered once at 1200×1200 to an offscreen
canvas, exported `canvas.toDataURL('image/png')`, stored in a module singleton and
reused as a CSS background at **≤8% opacity** on: identity card surface, product
window headers (60px strip), closing section, thesis marginalia. Never animated
(one optional 180s drift behind hero headline ONLY if perf headroom — default static).

```wgsl
struct Params { res: vec2f, density: f32 }
var<uniform> params: Params;

@fragment
fn fs(@location(0) uv: vec2f) -> @location(0) vec4f {
  let asp = params.res.x / max(params.res.y, 1.0);
  let p = vec2f(uv.x * asp, uv.y) * (params.density * 8.0);
  var v = 0.0;
  v += sin(p.x * 1.2 + sin(p.y * 0.9) * 2.0);
  v += sin((p.x + p.y) * 1.05 + 1.7);
  v += sin(p.y * 1.4 - sin(p.x * 0.8) * 1.5 + 0.6);
  v = v / 3.0;
  let line = smoothstep(0.03, 0.0, abs(v));
  return vec4f(vec3f(0.78, 0.92, 0.90), line * 0.08);        // ≤8% ceiling, hard
}
```
**Fallback:** `repeating-linear-gradient` hatch (135°, 1px lines `rgba(255,255,255,.06)`
every 7px) at same opacity — visually equivalent at 8%.

### 7.4 GPU discipline
- Feature-detect `navigator.gpu`; failure → `document.documentElement.classList.add('no-gpu')`
  and every canvas stays `display:none` with its CSS fallback active.
- DPR = `min(devicePixelRatio, 1.5)`. Resize debounced 150ms.
- Every surface pauses (cancel its frameLoop) when: offscreen (IO), `document.hidden`,
  or reduced-motion (never starts). Aurora `time` freezes — never jumps — on resume.
- Total: aurora (hero) + aurora (closing, same module instance re-mounted) + seam
  (event-driven) + guilloché (one-shot) = at most **2 continuously animating** in any
  viewport. Verified in QA with a frame trace.

---

## 8 · PAGE MAP (12 blocks — no two adjacent share a skeleton)

| # | Block | Skeleton (varies deliberately) |
|---|-------|-------------------------------|
| 01 | Boot moment | fullscreen, 1.1s max |
| 02 | Nav + palette + ledger spine | fixed chrome |
| 03 | Hero — headline + consent-ledger window | centered copy → full-width product |
| 04 | Verb marquee band | full-bleed 1-row ticker |
| 05 | Problem — 3 editorial rows | asymmetric 64px-index row list |
| 06 | Platform — pinned scrub scene | 300vh sticky stage |
| 07 | Product window — one frame, 3 surfaces | 7/5 split: copy rail + big interactive window |
| 08 | Consent playground | full-bleed interactive slab |
| 09 | Thesis — quiet pause | single narrow column, giant line |
| 10 | Founders | 2-up asymmetric cards |
| 11 | FAQ | narrow accordion column |
| 12 | Closing + footer | centered crescendo + seal |

Section stamps (mono, `--mono-label`, `--meta`): `BLOCK 01 · ENTRY` … `BLOCK 12 · SEAL`.
Each hangs on the ledger spine, ticking in with the mask-wipe.

---

## 9 · SECTION SPECS

### 9.01 · BOOT MOMENT (≤1.1s, once per session)
- Black `--s0` fullscreen. Wumi wordmark (Space Grotesk 600, 28px) mask-reveals;
  under it a mono ledger line types itself: `> init record … 0x9f3c…a71d ok` with a
  blinking block cursor (52-lib **05 loading-set** grammar); a 1px tide hairline draws
  L→R under the mark (the "sealing"); tick sound: none (silent).
- Total ≤1100ms, then wipes up (`clip-path` inset, 400ms outExpo) revealing the hero
  mid-bloom. `sessionStorage['wumi-booted']` → skip entirely on revisit.
  Reduced-motion → skip entirely. JS off → never renders (hero is the first frame).

### 9.02 · NAV + PALETTE + SPINE
Specified in §5. Entrance: nav slides down from -100% as boot wipes (400ms, 40ms delay).

### 9.03 · HERO — "the ledger writes itself"
**Layout.** Centered copy block (max 62ch), 96px top pad; below, full-container
product window (max 1040px); aurora canvas behind everything; guilloché strip on the
window header.

**Copy (verbatim).**
- H1 (d1): `The patient decides who sees what.`
- Sub-line inside H1's mask group, same reveal, `--fg-2`, d3-size: `Denial always wins.`
- Lead: `Wumi is a clinic operating system built on a patient-held, CNIC-anchored
  record. Every read is a consent event. Every event is written to a ledger no one
  can edit.`
- CTAs: primary acid **"Request access"** (mailto `hello@wumihealth.com?subject=Request
  access — Wumi Health`, magnetic ±6px, glow-effect halo on hover — the acid element)
  + ghost **"See the platform"** (scrolls to BLOCK 06, microkit cursor-edge-glow-button).
- Meta line (mono, 12px, `--meta`): `Clinic OS · Live — Pharmacy checker · In flight`.

**Product window = the hero visual (52-lib grammar: 01 ledger-timeline + 13
consent-toggle + 19 audit-chain-viewer, ported dark).** Two-pane window (`--s1`,
`--line` border, r-xl, window bar: `Consent Ledger / PT-42201-******7-1` + Live pill
+ `ledger v1.4` mono):
- Left pane — **Access scopes** (6 scopes: Diagnostics & labs, Pharmacy &
  prescriptions, Specialist referrals, Emergency override [grant, sub "Break-glass,
  logged and reviewed"], Mental health [deny], Reproductive health [deny]). Each row:
  name + sub, segmented Allow/Deny control (13 consent-toggle detent — 240ms outExpo,
  `aria-pressed`, press .98). Header row: `Access scopes` + `Deny all` button (deny-red
  hover wash).
- Right pane — **Audit ledger** (mono rows: time, `scope read by Actor`, grant/deny
  badge from 25 badge-set; 5 rows visible, `max-height` cropped with a 24px fade mask).
- Footer strip: status line `4 scopes granted · ledger appended` (updates live,
  `aria-live=polite`) + `head 0x9f3c…a71d` + copy-field icon button (26 copy-field →
  toast `copied · block 9f3c`, 1.8s).

**Alive behaviors.**
1. **Idle self-writing loop:** every 7–11s (deterministic script from
   `src/data/ledger-script.ts`: 10 pre-written events cycling) a new row mask-wipes in
   at top (300ms, outExpo), oldest row fades out. Pauses when hero offscreen/hidden.
2. **Toggle causality:** flipping any scope (a) fires the **gate seam** (§7.2) from
   that button's position — tide on allow, deny-red on deny; (b) appends a ledger row
   immediately (`scope granted/denied by patient`); (c) updates the status line; deny-all
   fires one wide seam + a single `patient revoked all scopes · denied` row and the
   status line goes deny-red: `all denied — denial always wins`.
3. **Window life:** pointer-tracked **microkit spotlight** border glow (tide, ≤200px
   radius, soft) + ≤3° tilt (microkit tilt, `rotationFactor 2.5`, no spring, lerp .08;
   disabled on touch).

**Motion on entrance.** After boot wipe: aurora blooms (`swell` 0→1, 700ms), H1 words
reveal via text-effect (per-word, 60ms stagger, blur 4→0), then the window assembles —
panels scale from .97 + clip-wipe 700ms outExpo, scope rows stagger in 90ms, first
idle ledger write fires at +2.5s.

**Mobile.** Two panes stack (scopes above ledger, ledger un-cropped at 4 rows); tilt
off; CTAs full-width 480px.

**A11y.** All toggles real buttons w/ `aria-pressed`; ledger region `aria-live=polite`;
canvas `aria-hidden`; window is a `<figure>` with offscreen summary.

### 9.04 · VERB MARQUEE BAND
Full-bleed strip between hairlines, `--s1` bg, 56px tall. 52-lib **14 marquee**
(drag/fling, velocity from Lenis scroll adds boost, pauses offscreen). Content, mono
15px `--fg-2`, separated by tide dots `·`:
`GRANT · REVOKE · PUBLISH · REFUSE · WRITE · SEAL · AUDIT · ENCRYPT · ROUTE · SCAN ·
DENY · APPEND ·`
Wipe-reveals L→R. No icons. Reduced-motion → static single row.

### 9.05 · PROBLEM — "The record was never yours."
**Layout.** Headline block (d2, max 720px) then 3 editorial rows: grid
`64px index | 1fr title | 1.05fr body`, 34px row padding, hairline separators
(variant grammar exactly).

**Copy (verbatim).**
- Stamp: `BLOCK 03 · PROBLEM`. H2: `The record was never yours.`
- 01 `Paper dies in folders.` — `Records live in physical files. When the patient
  moves clinic, the history stays behind — or disappears in transit. There is no
  version of the truth to reconcile against.`
- 02 `Consent is a checkbox.` — `One signature at registration, treated as blanket,
  permanent permission. Nothing ties a specific read to a specific agreement at a
  specific time.`
- 03 `Denial doesn't exist.` — `Legacy systems grant access at onboarding and never
  revisit it. There is no way for a patient to refuse one scope — and no record that
  they did.`

**Interactions.** Row hover: index number swaps 01→mono `ERR` (deny-soft), title
gains a tide underline-draw, and a **read-more-swap** (microkit) reveals one extra
sentence per row (in `--meta`, mono 12px):
- 01 → `fail mode: file not found`
- 02 → `fail mode: consent ≠ blanket`
- 03 → `fail mode: refusal unlogged`
Rows mask-wipe in on scroll (90ms stagger). **Signature interaction** = the index→`ERR`
swap (240ms outExpo both ways).

### 9.06 · PLATFORM — pinned scene: "Three rails. One gate."
**The motion-graphics centerpiece.** 300vh sticky stage (desktop ≥1024 only; below →
3 stacked static beats). Stage layout: left rail column (3 rails), center gate panel,
right record panel — grammar adapted from 52-lib **17 rails-diagram** (SVG rails
drawing) + gate seam canvas over the gate panel + record lines from the variant.

**Copy (verbatim).** Stamp `BLOCK 04 · PLATFORM`. Beat headlines crossfade per beat
(d2, left-aligned, max 20ch):
- Beat 1: `Three rails. One gate.` body: `Clinic OS writes the encounter. Labs and
  pharmacy publish to the record.`
- Beat 2: `No grant, no read.` body: `Everything that crosses a boundary passes
  through the consent gate. The gate defaults to closed.`
- Beat 3: `The record assembles.` body: `Patient-held. CNIC-anchored. Every event
  written to an append-only ledger.`

**Scrub mapping (progress p of the 300vh):**
- `p 0→0.30` — rails draw: three SVG paths stroke-dashoffset 100%→0 (outExpo
  scrub), each rail's label + status pill fades in as its path completes
  (Clinic OS · Live / Labs · Live / Pharmacy · In flight).
- `p 0.30→0.55` — data pulses: 3 tide circles travel the paths (offset scrub) and
  converge into the gate.
- `p 0.50` (one-shot) — **gate seam fires** center-origin, tide, 600ms; gate panel
  hairline border flashes `--tide-soft`.
- `p 0.55→0.85` — record lines type in one by one (clip-wipe, 120ms apart):
  `Holder — patient` / `Identity — CNIC-anchored` / `Scopes — declared by the
  patient` / `Audit — append-only` / `PHI — encrypted at rest`.
- `p 0.85→1` — beat-3 copy settles; scene holds.
Scroll direction reverses everything (scrub-linked, no snap). Gate seam does NOT
refire on reverse scroll (one-shot latch until p < 0.4 resets it).

**Mobile.** Three stacked beats, rail SVG static + drawn on in-view, pulses replaced
by a 1.2s one-time path draw per beat, seam fires once per beat entry.

### 9.07 · PRODUCT WINDOW — one frame, three surfaces
**Layout.** 7/5 grid: left copy rail (sticky on desktop), right the big interactive
window (min 640px). The window is THE product: chrome like the hero, guilloché
header strip, spotlight border, ≤3° tilt. Surface switching via **microkit
expanding-icon-tabs** (three icons + labels in the window bar: Encounter / Chain /
Card) + **transition-panel** crossfade (x-slide 24px + blur 4→0, 260ms outExpo).

**Copy rail (verbatim, one block per surface, swaps with tabs).**
- Stamp: `BLOCK 05 · PRODUCT`. H2: `Real software, not promises.`
- Encounter: `The visit, on one surface.` + `Patient header, vitals, visit notes and
  orders in one working screen. Free-text PHI is encrypted at rest.` Spec list:
  `Identity — CNIC-anchored patient record` / `At rest — free-text PHI encrypted` /
  `Orders — lab and pharmacy rails attached`.
- Chain: `Every read leaves a mark.` + `The ledger is append-only and hash-linked:
  each entry commits to the one before it. A removed or altered record breaks the
  chain on inspection.` Spec: `Structure — append-only, hash-linked` / `Coverage —
  every read, every write` / `Break-glass — logged and reviewed`.
- Card: `One card. Whole history.` + `The record is keyed to the national identity
  number, not to a clinic's local ID. The health card carries a scannable QR and a
  masked CNIC — enough to route a record, not enough to expose it.` Spec:
  `Anchor — CNIC` / `Card — scannable QR` / `Display — 42201-******7-1`.

**Surface A — Encounter** (grammar: 11 queue-table + 22 tabs, ported):
window bar `Encounter / ENC-4471` + Live pill. Patient header `Ayesha S. · CNIC
42201-******7-1 · 41 · F · MRN WU-88214`. Inner tab strip (Encounter / Orders /
Notes / History) with **animated-background** pill (motion-primitives, spring
bounce .2). Body: vitals quad (BP 118/76 · HR 82 bpm · Temp 37.1°C · SpO₂ 98% — mono,
SlidingNumber count-up on surface entry), visit note block (`Subjective: intermittent
chest discomfort on exertion, 3 days. Objective: vitals stable, no acute distress.
Plan: baseline labs, review in 48h.`), 3 order rows (Complete blood count · Lab ·
City General · Live / Lipid profile · Lab · City General · Live / Amoxicillin 500 mg ·
Pharmacy · interaction check · In flight). Inner tabs actually switch content
(Orders → full order list incl. 2 pending rows; Notes → note history 2 entries;
History → timeline from 01 ledger-timeline, 4 entries). Footer: `saved · 14:02:19 ·
phi encrypted at rest`.

**Surface B — Chain** (grammar: 19 audit-chain-viewer):
5 chained rows, each: `#00412 · 14:02:19 · diagnostics read · City General Labs ·
granted` + hash pair `hash 0x9f3c…a71d / prev 0x71e0…4b92` (mono, `--meta`; each
hash has 21 tooltip on hover: `sha-256 · first 8 · immutable`). One row is
`mental-health requested · Off-network clinic · denied` (deny badge). On surface
entry, rows mask-wipe sequentially 120ms apart and hashes **count in via
SlidingNumber** (4 hex chars spin up). **"Verify chain"** ghost button: runs a 900ms
deterministic pass — a tide scan-line sweeps the rows top→bottom once, then footer
stamp `chain intact · 5 entries · 0 mutations` with a copy-field → toast `copied ·
block 4f2a`. **Signature interaction** = verify pass.

**Surface C — Card** (grammar: 03 qr-card + 02 cnic-mask):
The identity card — **the 3D moment**: CSS `perspective(1200px)`, pointer tilt
rotateX/Y ≤10° with **depth layers** (card 0 / monogram +16px / text +8px / QR +24px /
guilloché plate −12px — translateZ parallax), no spring, lerp .08. Card face: Wumi
brandmark + `Health Card` mono label, monogram `AS`, `Ayesha Siddiqui`, `MRN WU-88214 ·
holder: patient`, CNIC field **acid-highlighted? NO — tide-highlighted** (`42201-******7-1`,
mono, tide color) + DOB `1985-03-14`, deterministic QR (the variant's seeded SVG QR
generator — port the exact code, 25×25, finder patterns), foot `scan to route ·
NADRA-anchored`. Card back (tap/click flip, 600ms outExpo, `rotateY 180`): full-bleed
guilloché + centered QR at 160px + `verify at any clinic` mono. Click QR (front or
back) → **52-lib 50 lightbox**: fullscreen scan view, QR large, one tide scan-line
pass, `route: wumi.health/r/4f2a…` caption, focus trap, Esc close. **Signature
interaction** = the 3D tilt with layered depth. Flat on touch (static front, tap
flips, no tilt).

### 9.08 · CONSENT PLAYGROUND — "Try refusing."
**Layout.** Full-bleed slab `--s1`, hairline top/bottom, generous 120px padding.
Left: headline block (d2) + one mono instruction line. Right: the full interactive
consent board (hero window's big sibling, 840px): 52-lib **18 consent-scope-picker**
editorial switches (the rebuilt rail-switch version) + 13 consent-toggle detents +
19 chain viewer + 25 badges + 12 toast.

**Copy (verbatim).** Stamp `BLOCK 06 · CONSENT`. H2: `Try refusing.` Lead: `This is
the whole product in one gesture. Flip a switch. Watch the ledger. Deny everything —
nothing breaks, because denial is a first-class state, not an error.` Instruction
(mono, `--meta`): `interactive · no data leaves this page`.

**Behavior.** Same engine as hero (shared `useConsentLedger` hook, shared seam
canvas). 6 scopes as in hero. Extra vs hero: each toggle's seam origin maps to that
switch; status footer shows live grammar `N scopes granted · M denied · ledger
appended`; deny-all button gets the deny wash hover; every state change appends the
chain viewer (right column inside the board, rows never auto-expire — capped 9 with
`+N older · append-only` mono note). Copy-field on the head hash → toast
`copied · block 9f3c`. **Signature interaction** = deny-all: all six rows detent
sequentially (80ms apart), one wide deny-red seam sweeps the board, chain appends
`patient revoked all scopes · denied`, and the headline's period flips to deny-red
for 900ms.

### 9.09 · THESIS — the quiet pause
**Layout.** Single narrow column (max 840px), 150px padding — the page's exhale.
No window, no canvas (aurora is hero+close only). Giant grotesk line + tenets grid
(2×2, 48px gap) + one pull-quote frame (52-lib 52 content-frames).

**Copy (verbatim).** Stamp `BLOCK 07 · THESIS`.
H2 (d2, max 24ch): `A medical record should belong to` + **text-loop** (motion
primitives, spring 900/80/mass 10 — the heavy-stable preset): `the person it
describes` / `the patient` / `no clinic` / `no database` — loops every 2.6s.
Tenets (mono index tide + grotesk h3 19px + body 14px):
- `01 · Patient-held` — `The record travels with the patient, not the clinic.
  Leaving a provider does not mean leaving your history behind.`
- `02 · Consent-governed` — `Access is granted scope by scope and revocable at any
  time. Denial is a first-class state, not an exception path.`
- `03 · Rails, not features` — `Identity, consent, audit, labs, pharmacy — the
  infrastructure. Clinics build their practice on top.`
- `04 · Anchored to the CNIC` — `Keyed to the one identity every patient already
  holds. One record, every clinic, no re-registration.`
Pull-quote (content-frames grammar, hairline left rule): `Denial always wins.` —
attributed mono: `— the one rule the whole system is built to keep.`
Tenet cards: **border-trail** on hover (tide trail, 60% speed) — the only hover
effect here. H2 lines mask-reveal. **Signature interaction** = the text-loop.

### 9.10 · FOUNDERS — "An engineer and a physician."
**Layout.** Head row (d3 left, mono stamp right), then 2-up grid, 24px gap. Cards:
`--s1`, hairline, r-lg, 26px pad, border-trail hover (tide). Monogram squares
(52-lib 07 avatar grammar, grotesk `MM` / `AA`).

**Copy (verbatim — basic info only).** Stamp `BLOCK 08 · COMPANY`.
H2: `An engineer and a physician.`
- `Muhammed Musa — Founder & CEO` — `Ph.D. in Computer Science. Leads all
  engineering — identity, the consent ledger, and the security model behind it.`
- `Ayaz Ahmed Awan, MD — Co-founder` — `Practicing physician with 12+ publications.
  Shapes the clinical workflows and the rails clinicians actually use.`
No equity, no bootstrap, no years. Done.

### 9.11 · FAQ — real client questions
**Layout.** Narrow column (max 760px). Microkit **motion-faqs-accordion** (spring
280/28, height spring 340/34, the plus→minus morph — keep its defaults, restyle
tokens: surface `--s1`, r-xl, hairline, question grotesk 19px, answer fg-2 16px).
One-open-at-a-time.

**Copy (verbatim).** Stamp `BLOCK 09 · QUESTIONS`. H2: `What clinics ask.`
1. **What do we need to run Wumi?** — `A modern browser and an onboarding session.
  The Clinic OS runs in it; labs and pharmacy rails connect as you adopt them.`
2. **Who owns the record?** — `The patient holds it. Your clinic writes encounters
  to it under scopes the patient has granted. The record outlives any single
  clinic's relationship with the patient.`
3. **What happens when a patient denies a scope?** — `The read fails closed. No
  fallback, no override, no silent default-open. The refusal is written to the
  ledger like every other event. Break-glass exists for emergencies — logged and
  reviewed.`
4. **What about the files we already have?** — `Onboarding works through your
  existing paper and records with you directly — clinic by clinic, shelf by shelf.
  Ask us about yours.`
5. **How do labs and pharmacy connect?** — `Labs publish results straight to the
  record — that's live. The pharmacy drug-interaction checker is in flight. Both
  run on the same consent gate.`
6. **What does it cost?** — `Pricing is set with each clinic as it comes on. Talk
  to us — hello@wumihealth.com.`
Answers trace to §0. None fabricates.

### 9.12 · CLOSING + FOOTER — the seal
**Layout.** Full-bleed closing 140px pad: aurora re-mounts here (same shader
instance, `swell` scrubbed 0→1 as the section enters — the page's final breath, tide
wash blooming behind the type). Centered narrow column.

**Copy (verbatim).** Stamp `BLOCK 12 · SEAL`.
H2 (d2, max 20ch): `Run one clinic on Wumi.`
Lead: `If a consent check cannot complete, access is denied. That is the whole
product. Denial always wins.`
**The acid moment:** primary acid CTA `Request access` — 52px height, magnetic
±6px, glow-effect halo, press .98. Beneath: **contact-details-reveal** (microkit) —
a ghost row `hello@` that expands to `hello@wumihealth.com` with a copy-field toast
on click (`copied · hello@`).
Then a compact request form (52-lib **29 input-set** dark + microkit **focus-input**
focus treatment): three fields — `Clinic name`, `Your name`, `Email` (validation:
email pattern, `aria-invalid` deny ring) — and a ghost submit `Send request`
(microkit cursor-edge-glow). Submit = `mailto:` compose fallback (subject `Request
access — Wumi Health`, body carries the three fields) + toast `request drafted ·
seal it in your mail app` — honest, no backend on this site, no fake success state.
Form never pretends to send server-side.

**Footer** per §5.4, and the **ledger spine seals**: nav counter animates to
`sealed · 0x9f3c…a71d`, the spine hairline completes to full height, the stamp row
`0012 entries · denial always wins` wipes in. The page ends as a sealed chain.

---

## 10 · MICROINTERACTION CATALOG (exact values)

| # | Trigger | Behavior | Timing |
|---|---------|----------|--------|
| 01 | any button/toggle press | `scale(.98)` | 120ms standard |
| 02 | primary CTA hover | acid-hover bg + glow halo (acid, same element) | 180ms |
| 03 | primary CTA pointer near | magnetic translate ±6px | spring 200/15 |
| 04 | ghost button hover | cursor-edge-glow (tide edge) | 240ms |
| 05 | nav link hover | underline draw L→R | 180ms outExpo |
| 06 | nav link active | spotlight-indicator tide dot glides | spring .2/.3 |
| 07 | scope toggle | detent slide + `aria-pressed` + gate seam + ledger append | 240ms outExpo |
| 08 | deny-all | 6 detents stagger 80ms + wide deny seam + headline period flips deny-red 900ms | 240ms + 600ms decay |
| 09 | hash hover | 21 tooltip `sha-256 · first 8 · immutable` | 120ms fade + 4px slide |
| 10 | copy-field click | toast `copied · block XXXX` bottom-right slide 8px | in 180 / out 240, hold 1.8s |
| 11 | product window pointer | spotlight border tide + tilt ≤3° | lerp .08 continuous |
| 12 | identity card pointer | 3D tilt ≤10°, 4 depth layers | lerp .08 |
| 13 | QR click | lightbox, focus trap, one scan-line pass | fade 240 / scale .97 |
| 14 | verify chain | scan-line sweep + SlidingNumber hashes + `chain intact` stamp | 900ms one-shot |
| 15 | expanding-icon-tabs | icon expands + label fades + transition-panel x24/blur slide | 260ms outExpo |
| 16 | inner tabs | animated-background pill glides | spring bounce .2 / .3 |
| 17 | accordion | motion-faqs defaults (280/28) + plus→minus morph | its defaults |
| 18 | read-more-swap (problem rows) | extra mono sentence swaps in, index 01→ERR | 240ms outExpo |
| 19 | marquee | drag/fling, friction .94, Lenis velocity boost | continuous, offscreen-paused |
| 20 | ⌘K palette | scrim + scale .96→1, staggered items 40ms | 200ms standard |
| 21 | form focus | focus-input treatment + label raise | 180ms outExpo |
| 22 | form invalid | `aria-invalid` deny ring + deny-soft shake ±2px once | 240ms |
| 23 | tenet/founder card hover | border-trail tide | 60% speed |
| 24 | scroll velocity high | marquee speed boost + nav counter digits ease faster | scrub-linked |
| 25 | section enters | stamp ticks + mask-wipe rows, stagger ≤90ms, max 5 | 600ms outExpo |

No other micro-interactions. Anything not in this table doesn't ship.

---

## 11 · COMPONENT MAPPING (source of truth)

**From the 52-component library** (`docs/design-system/components/` — port to React,
keep classes/tokens verbatim where possible; these are the grammar authority):
01 ledger-timeline (history tab), 02 cnic-mask (card), 03 qr-card (card + QR
generator code), 05 loading-set (boot), 07 avatar (monograms), 10 pill-navbar (nav),
11 queue-table (orders), 12 modal+toast (toasts), 13 consent-toggle (hero + playground),
14 marquee (verb band), 17 rails-diagram (platform scene), 18 consent-scope-picker
(playground), 19 audit-chain-viewer (chain surface), 20 command-palette (⌘K), 21
tooltip (hashes), 22 tabs (encounter), 25 badge-set (grant/deny/Live/In-flight), 26
copy-field (hashes + email), 29 input-set (closing form), 39 link-set (footer), 50
lightbox (QR), 52 content-frames (pull-quote).
**Deliberately NOT used on this page:** 09 stat+acid, 15 security-proof-strip, 16
phase-roadmap (all stats/progress — banned by §0), 27 stepper, 28 breadcrumbs, 30
otp, 31 file-upload, 32 drawer, 33 popover, 34 alert-banners, 35 notification-center,
36-38, 43-49, 51 (product-internal, not landing-page).

**From microkit / motion-primitives** (install commands in §3):
text-effect (hero H1), in-view (reveal system), transition-panel (product surfaces),
text-loop (thesis), sliding-number (nav counter, hashes, vitals), animated-background
(inner tabs), border-trail (tenets, founders), spotlight (window glow), tilt (windows,
card), magnetic (CTAs, ⌘K), glow-effect (acid CTA), cursor-edge-glow-button (ghost
CTAs + form submit), blur-glide-menu (mobile nav), expanding-icon-tabs (surface
switcher), read-more-swap (problem rows), spotlight-indicator (nav active dot),
contact-details-reveal (closing email), focus-input (form), motion-faqs-accordion (FAQ).
**Skipped as not applicable / card-farm risk:** hover-feature-cards, subscribe-shine,
secure-purchase, download-ios, social-icons (no verified social presence — nothing
fabricated), pricing-slide-link, next-dot-fill, cursor-follow-share.

---

## 12 · RESPONSIVE

- **≥1200** (desktop): full spec — ledger spine visible, pinned platform scene, 7/5
  product split, 3D card.
- **1024–1199**: as desktop, spine hidden.
- **768–1023**: platform scene un-pins to stacked beats; product window full-width
  (copy rail above); playground board stacks (switches above chain); tilt disabled;
  hero window panes stack.
- **<768**: nav links → blur-glide-menu; hero d1 clamps to 40px; marquee stays;
  problem rows → `40px index | 1fr` with body under; tenets 1-col; founders 1-col;
  FAQ unchanged; closing form full-width; all CTAs ≥44px hit area; card flat (tap to
  flip), lightbox unchanged.
- **<480**: hero CTAs full-width column; scope seg controls shrink per variant's
  480px rules; ledger rows wrap body text (`.lr-body{white-space:normal}`).
- Overflow check at 390px mandatory in QA (the variant's responsive rules are
  ported wholesale — they were verified).

---

## 13 · ACCESSIBILITY + REDUCED MOTION

- WCAG 2.2 AA. Skip-link first tab stop. Semantic landmarks (`header/nav/main/section
  aria-labelledby/footer`). All interactive = real buttons/inputs. Toggles carry
  `aria-pressed`; accordion `aria-expanded/controls`; tabs full arrow-key pattern
  (from lib 22); palette, lightbox: focus trap + restore (from lib 20/50).
- Ledger status line + playground board: `aria-live=polite`.
- Color never sole signal: grant/deny always paired with text badges; Live/In-flight
  dots paired with labels.
- Contrast: `--fg`/`--s0` 17.9:1, `--muted`/`--s0` 7.4:1, `--meta`/`--s1` 4.7:1 —
  `--meta` for decorative mono only, never body-critical text. Tide `#00cec9` on
  `--s0` 9.9:1 (safe for CNIC highlight); acid on ink 11.9:1.
- `prefers-reduced-motion: reduce`: boot skipped; Lenis off (native scroll); aurora →
  static CSS gradient fallback; seam → border-flash only; reveals/loops/pinned-scrub
  → all content static and complete; marquee static row; text-loop → static first
  phrase; card flat; SlidingNumber → instant. **Content completeness is absolute —
  nothing hides behind motion.**
- JS off (`html:not(.js)`): every section pre-revealed, all content present, canvases
  replaced by CSS atmosphere (radial lagoon gradient), interactive demos render their
  initial state visibly. The unfailable bar: **a screenshot with JS off must still
  look like real software.**

---

## 14 · PERFORMANCE BUDGETS (gate the build)

- LCP (H1) < 2.2s local dev parity; fonts `display:swap` + preconnect; hero content
  is DOM, not canvas-dependent.
- Scroll: 60fps on M1-class hardware at 1440×900; zero layout-triggering animations
  (transform/opacity/clip-path only — enforced in review).
- GPU: ≤2 continuously-animating surfaces per viewport; DPR ≤1.5; offscreen +
  hidden-tab pausing verified (log surface start/stop in dev).
- JS initial ≤ ~180KB gz (excl. fonts); vgpu module + WGSL lazy-loaded after first
  paint via dynamic `import()`; below-fold sections `content-visibility:auto`.
- `site/v2` build sizes for calibration: CSS ~10KB, JS ~150KB — stay in that league.

---

## 15 · BUILD ORDER + ACCEPTANCE QA

**Build order** (each phase independently verifiable):
1. Scaffold + tokens.css + base.css + fonts + global chrome (nav, spine, footer, palette).
2. Motion system: in-view mask-wipe grammar, Lenis wiring, block counter.
3. GPU program: useGpuSurface hook + aurora (with `no-gpu` fallback) — verify against
   `site/v2/src/ink.ts`.
4. Boot + hero (window, toggles, idle loop, seam).
5. Blocks 04–05 (marquee, problem).
6. Platform pinned scene.
7. Product window (3 surfaces + card 3D + lightbox).
8. Playground (shared consent engine).
9. Thesis → founders → FAQ → closing/form.
10. Responsive sweep → a11y/reduced-motion pass → perf pass → full QA below.

**Acceptance QA (all must pass; print results per item):**
1. JS-off render: full content visible, credible frames, CSS atmosphere only.
2. Console: zero errors/warnings on load, scroll, and every interaction in this doc.
3. WebGPU active in Chrome; force `no-gpu` (stub `navigator.gpu` undefined) →
   fallbacks fire identically in meaning.
4. 390px: no horizontal overflow; CTAs ≥44px; hero window stacks legibly.
5. Reduced-motion: no transforms beyond instant opacity; content 100% complete.
6. Keyboard: palette, tabs, toggles, accordion, lightbox, form all operable; focus
   visible everywhere.
7. Copy audit: every string traces to §0/§9; grep for banned words
   (assertions/tables/phases/revenue/market/funding/%).
8. Acid audit: exactly one acid element per viewport at any scroll position.
9. Status audit: only "Live"/"In flight" appear.
10. Frame trace through hero + pinned scene: no dropped-frame streaks >3; surfaces
    pause offscreen (log check).
11. Block counter seals at footer; spine reaches full height.
12. Boot shows once per session; revisit skips.

---

*End of spec. Build it exactly. Where this doc and reality conflict, the unfailable
bar wins: a static frame of real software, a chain that only grows, and one acid
seal.*
