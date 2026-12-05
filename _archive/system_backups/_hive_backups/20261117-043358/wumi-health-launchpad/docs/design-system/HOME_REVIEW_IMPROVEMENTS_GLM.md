# HOME REVIEW + IMPROVEMENTS — GLM review of `Final-Prototype/index.html`

Scope: visual + production-mechanical only. Locked (not touched): motion choreography, timings, interaction wiring, copy, "Living Ledger" concept. Evidence: full source read + 12 sequential desktop screenshots (`shot-01…12.png` copies in same folder).

---

## §0 Review map

| Block | Treatment | Works | Weak |
|---|---|---|---|
| Boot | Full-bleed `--s0`, mono type-out, tide rule | Short (1.05s), session-gated, reduced-motion kills it | None material |
| Nav | 64px bar, blur on scroll, mono block counter, ⌘K chip, acid CTA | Clear hierarchy; counter is a good signature | Acid CTA + hero acid CTA both visible in first viewport (2 acid elements); counter numbering disagrees with section stamps |
| Hero | Centered d1 two-liner over WebGL aurora, lead, 2 CTAs, product window | Strongest block; window is real software, not a mockup | Audit ledger pane ~60% empty vs full scopes pane; `DENIED` badge clips at pane edge; vitals counters can be caught at `0` |
| Verb marquee | 56px mono strip, drag + scroll-linked | Cheap, on-concept | Slightly tall relative to content at 15px type |
| Problem | 3 editorial rows, idx→ERR hover swap, mono fail-modes | Best typographic block; hover ERR device earns its place | Right column max-width makes row 3 feel sparse; nothing else |
| Platform | Pinned 3-beat scene: rails SVG → gate → record panel | Rail diagram reads; fail-closed panel is the idea in one card | Record panel bottom whitespace at beat 3; pinned section is the longest dwell with least new info per beat |
| Product | Sticky copy left + tabbed window right (Encounter/Chain/Card) | Sticky+tabs pattern correct; chain + card surfaces are excellent | Encounter body leaves large void below note-box (window `min-height:640px`, content ~420px); vitals render `0/0 · 0 · 0 · 0` if count-up observer misses |
| Consent playground | s1 band, rswitch toggles + live chain | The demo-of-the-product block; switch design is best-in-page | Switch 46×26px hit area < 44px touch minimum; chain rows ellipsize aggressively at 840px |
| Thesis | 840px container, roller H2, 2×2 tenet grid, pull-quote | Tenet grid hairline construction is clean | **H2 invisible in screenshot 8** — roller `.r-out` is `visibility:hidden` + rv-line mask until JS reveal fires; blank band above tenet grid |
| Founders | 2 cards, mono initials tile, tide role labels | Consistent with tenet cards | Initials tiles + text "W" brand mark both placeholder-grade while real mark exists in `LOGOS/` |
| FAQ | 760px accordion, plus/minus, grid-rows animation | Correct semantics (`aria-expanded`/`aria-controls`), quiet styling | Sixth item ("cost") gets a mailto inside an answer — fine, but no emphasis; container 760 vs thesis 840 vs default 1200 (three widths, no visible rationale) |
| Closing | Aurora reprise, centered d2, acid CTA, hello row, 3-field form | Conversion path is unambiguous | `hello@` renders with `.ext` collapsed to `max-width:0` — reads as truncated/broken in static view (screenshots 11–12); form has no visible privacy note and no `action` |
| Footer | Single row + seal line | Seal line ("sealed · 0x9f3c…a71d · 0012 entries") is a good closer | Status pills repeat hero-meta verbatim; three link groups compete at 13px |
| Overlays | Palette, QR lightbox, toasts | Consistent radii/shadows; toast thread animation ties to ledger | Palette items animate `opacity 0 → 1` gated on `#palette.open` — dead if palette never opened |

No banned content found: no investor stats (748/40/26/6-of-13), no revenue, no TAM. Status labels are exactly "Live" / "In flight" everywhere checked (hero meta, rail tags, order rows, footer pills). ✅

---

## §1 Improvements

Format: `[P0|P1|P2] · area · problem → fix`.

### Color & contrast
- `[P1]` · color · `--meta:#62666d` measures **3.4:1** on `--s0` and 3.3:1 on `--s1` — fails WCAG AA 4.5:1, and it carries all 11px mono labels → lift `--meta` to `#7c8188` (5.1:1 on s0). Keep `#62666d` only for the boot line and decorative seal.
- `[P1]` · color · `--deny:#e5484d` on `--deny-soft` chip backgrounds (`.lrow .lb.d`, `.pidx .e`) measures **≈4.2:1** at 9.5–10px → set small deny text to `#ff6b70` (≈5.6:1 on deny-soft), keep `#e5484d` for borders/fills.
- `[P1]` · color · Dark ramp lifts (prior audit's "too dark", token-level): `--s0:#0b0c0e`, `--s1:#121316`, `--s2:#181a1e`, `--s3:#1f2227`; hairlines `--line:rgba(255,255,255,.09)`, `--line-soft:rgba(255,255,255,.06)`, `--line-strong:rgba(255,255,255,.14)`. Update `#nav.scrolled` background to `rgba(11,12,14,.72)` and both aurora shader bases (`vec3 base` 0.031→0.041, `no-webgl` gradient stop `#0c1a1e`→`#0e1d21`) to match.
- `[P2]` · color · `.window` shadow `0 24px 60px -30px rgba(0,0,0,.9)` is invisible on s0 — replace with a 1px top highlight: `box-shadow: inset 0 1px 0 rgba(255,255,255,.04), 0 32px 80px -40px rgba(0,0,0,.8)`.

### Typography
- `[P1]` · type · Mono overload: 11px/`.16em` uppercase is used for stamps, pane labels, spec keys, pills, footers — 20+ distinct uses. Rule to enforce: mono ≤ 2 sizes live (11px labels, 12–13px data). Bump `.mono-label`/`.stamp` from 11→**11.5px** and `--meta` color per above; leave everything else.
- `[P1]` · type · No tabular figures on dynamic numbers: block counter digits, `.vital .vv`, `.lt` timestamps reflow while animating → add `font-variant-numeric: tabular-nums;` to `#blockCounter .digits`, `.vital .vv`, `.lrow .lt`, `.crow2 .ct`.
- `[P2]` · type · `.d1` line-height `.97` makes the two hero lines nearly touch ("what." descender / "Denial" cap) at 80px → `line-height: 1.02`.
- `[P0]` · type/loading · Fonts via Google Fonts CDN — blocked under `script-src 'self'`/strict CSP and a third-party leak on a health product → self-host 5 woff2 files (Space Grotesk 500/600, Inter 400/500/600, JetBrains Mono 400/500 — subset latin), `<link rel="preload" as="font" type="font/woff2" crossorigin>` for the three above-the-fold (SG 500, Inter 400, JBM 400), keep `font-display: swap`.

### Layout & spacing
- `[P1]` · layout · Hero window pane imbalance: scopes pane 6 rows vs audit pane 4 rows + ~200px void → seed the audit ledger with 6 rows (add `vitals written by Clinic OS`, `note appended by Dr. Awan`) and drop `.window-body` `min-height` 380→`auto` with both panes `min-height:380px` so they stay equal.
- `[P1]` · layout · Product window void: `#productWindow` `min-height:640px` vs ~420px of Encounter content → reduce to `min-height:560px` and give `.enc-body` `min-height:340px`; the Chain/Card surfaces already fill it.
- `[P2]` · layout · Container widths: 1200 / 840 / 760 with no rule. Standardize: narrow content (thesis, FAQ, closing) = **720px**, everything else 1200px. Change `#thesis .container` 840→720 and `#faq .container` 760→720.
- `[P2]` · layout · Closing block: section `padding-bottom:0` + inner `padding-bottom:100px` + footer is fine, but the gap between "Send request" and footer (~120px of bare aurora) reads empty → set `.closing-inner` `padding-bottom:72px`.
- `[P2]` · layout · 390px audit (from CSS): `.enc-patient` has no wrap — the CNIC/MRN line overflows 390px → add `flex-wrap:wrap; line-height:1.5` to `.enc-head`. `.order-row` 4-column grid is ~360px minimum → at ≤479px switch to `grid-template-columns:1fr auto;` and stack `.om` spans under the name. `.pg-cols`/`.window-body` already collapse ✅. `.d1` 40px floor fits 390px ✅.

### Hierarchy & narrative
- `[P0]` · hierarchy · **Thesis H2 can render blank**: `.roller .r-out` is `visibility:hidden` and `.rv-line > span` is `translateY(105%)` until a JS reveal fires — screenshot 8 shows the whole heading band empty mid-scroll. Fix in CSS, not JS: initial `.r-out { visibility: visible; }` and let JS hide it only at reveal time; plus a safety in the reveal observer — any `[data-masklines], .rv-line, .roller` still unrevealed after DOMContentLoaded + 1200ms gets `.in` forced.
- `[P1]` · hierarchy · Acid-cadence violation: nav "Request access" + hero "Request access" are both acid in viewport 1 (rule: one per viewport) → nav CTA starts `.btn-ghost` and swaps to `.btn-acid` when the hero CTA scrolls out (one class toggle in the existing scroll handler; no choreography change).
- `[P1]` · hierarchy · `hello@` truncation: `.hello-row .ext { max-width:0 }` shows a bare "hello@" until hover (screenshots 11–12) — on a client-facing page this reads broken → default `max-width:200px` (always show full email); keep the hover underline as the only effect. On touch there is no hover at all, so this is also a mobile bug.
- `[P2]` · hierarchy · Block numbering is incoherent: nav counter says `0002` while stamps read `BLOCK 03…09` and closing says `BLOCK 12`; blocks 10–11 don't exist. Renumber stamps sequentially from the hero (`BLOCK 01 · HERO` … `BLOCK 10 · SEAL`) and set the counter total to match (`/ 0010`), or drop the counter's total.

### Component polish
- `[P1]` · components · Consent switch hit area 46×26 < 44px minimum → keep visual 46×26, expand the `input` to `inset: -9px` (44px tall) — hit target only, no visual change.
- `[P1]` · components · Tablists are incomplete: `#surfaceTabs`/`#innerTabs` buttons have `role="tab"` but no `aria-controls`, and panels lack `role="tabpanel"` + `tabindex="0"` → add `aria-controls`/`id` pairs and `role="tabpanel"` to each `.surface-view`/`.itab-pane`.
- `[P1]` · components · `DENIED` badge clips at the hero ledger's right edge (screenshots 2–3): `.lrow` grid `52px minmax(0,1fr) auto` lets the badge get squeezed → add `flex: 0 0 auto` behavior via `min-width:max-content` on `.lrow .lb` and reduce `.lx` ellipsis budget (`max-width: 24ch` at ≤1199px).
- `[P2]` · components · Radii drift: cards use `--r-xl:14px`, windows `--r-xl`, switches `--r-pill`, but `.btn-acid.big` hardcodes `10px` and `.hc-mono-lg` `10px` → tokenize `--r-btn:10px` and reference it.
- `[P2]` · components · Form: no honeypot, no success state beyond toast, no privacy line. Under the submit button add `<p class="mono" style="color:var(--meta);font-size:11px;">replies from hello@wumihealth.com · no marketing list</p>`; wire submit to the same mailto fallback used elsewhere if no backend at launch.
- `[P2]` · components · `.pal-item` `opacity:0` default is gated on `#palette.open` — if the palette is opened via a future path without the class the palette is invisible; set default `opacity:1` and only animate via the `.open` transition.

### Dual theme (feasibility)
- `[P1]` · theme · Light theme is feasible but three things break; plan accordingly:
  1. Aurora/seam shaders are additive glow on near-black → on paper they must flip to *subtractive* tint: swap shader base to `vec3(0.97)` and mix toward `lagoon*0.06`, or simpler: on `[data-theme="light"]` set `#auroraHero, #auroraClose { opacity:.12; filter:invert(0) saturate(.6); }` — acceptable, slightly muted.
  2. `--acid:#c7ff2e` on white ≈ **1.1:1** → light-theme acid becomes text/border `#3d5c00`-family for text and keeps `#c7ff2e` **only as fill** with `--acid-on` dark text (fill contrast is fine).
  3. QR (`#hcQr`) must stay black-on-white in both themes — hardcode its tile `background:#fff`, module color `#000`, ignore theme vars.
  Token mapping: `[data-theme="light"] { --s0:#f6f7f5; --s1:#fff; --s2:#eef0ee; --s3:#e4e7e3; --line:rgba(10,12,10,.10); --line-strong:rgba(10,12,10,.18); --fg:#101312; --fg-2:#2c332f; --muted:#4d554f; --meta:#5b635d; --tide:#007a75; --deny:#c2181e; --tide-soft:rgba(0,150,145,.10); --deny-soft:rgba(194,24,30,.08); }`.
  No-FOUC under `script-src 'self'` (inline theme-setter stripped): put the default (dark) on `<html>` and load theme **pre-CSS** via a tiny external `theme.js` (not inline) reading `localStorage('wumi-theme')` + `prefers-color-scheme`, or accept dark-first and make the toggle a P2. Persist choice; `color-scheme: dark light` on `:root`.
- `[P2]` · theme · No toggle exists in nav; when built, place it left of ⌘K as `aria-pressed` button, 28px icon-btn.

### Logo & favicon
- `[P0]` · brand · `favicon.png` is 4688×4688 and there is **no `<link rel="icon">` in the document at all** → export from `LOGOS/` mark: `favicon.svg` (single mark), `favicon-32.png`, `apple-touch-icon` 180×180, `icon-512.png`; head: `<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon-32.png" sizes="32x32"><link rel="apple-touch-icon" href="/apple-touch-icon.png">`. Delete the 4688px source from the deploy.
- `[P1]` · brand · `.brand-mark` is a text "W" in a box in nav, health card, and footer while the real mark sits unused in `docs/design-system/LOGOS/` → inline the SVG (currentColor stroke so it inherits), 18px inside the 26px tile; keep the tile only if the raw mark is too fine at 26px. Also `<span class="hc-mono-lg">AS</span>` initials tile: fine to keep, it's a patient monogram, not brand.

### Accessibility
- `[P1]` · a11y · Mobile menu has no focus handling: opening leaves focus on the burger, Tab can escape behind the overlay → on open, focus the first link; trap Tab within `#mobileMenu` while open; restore focus to `#menuBtn` on close.
- `[P1]` · a11y · Dialogs `#palette`/`#qrLightbox` set `aria-hidden` but no focus trap/restore → store `document.activeElement` on open, focus the input/close button, Esc closes (palette has it; verify lightbox), restore focus on close.
- `[P2]` · a11y · `.health-card` `role="button"` `tabindex="0"` — confirm Enter/Space handlers exist (JS has keydown for tabs; add for card if missing), and `aria-hidden` on `.hc-back` is good.
- `[P2]` · a11y · Heading order: FAQ questions are `h3` inside `.acc-q` under an `h2` ✅; but hero `h1` contains two `.rv-line` spans and the product `.d3` sub-heads are `h3` under `h2` ✅ — only issue: the marquee `<div aria-label>` on a non-interactive element does nothing; switch to `role="marquee"`-free pattern: `<section aria-label="Ledger verbs">` or drop the label.
- `[P2]` · a11y · `:focus-visible` ring is tide-on-dark; on a light theme it needs `--tide` swap (covered by token). Ring is 2px offset — good.
- Reduced motion: `@media (prefers-reduced-motion)` nukes everything and boot is skipped ✅; verify the marquee verbs still appear (static first run) — `.mq-glide { transform:none }` shows only run 1 ✅.

### Responsive
- `[P1]` · mobile · Marquee + pinned platform on ≤1023px: pin is correctly disabled (`min-height:0`, beats static) ✅. Remaining risk: `.mq-run` at 15px with `touch-action:pan-y` is fine, but on iOS the drag `pointermove` without `setPointerCapture` can stick — add `mq.setPointerCapture(e.pointerId)` on pointerdown.
- `[P2]` · mobile · 479px: `.hero-ctas` stacks full-width ✅; `.hc-row` single column ✅; add `.hc-qr` `margin-inline:auto` for centered card (currently left-aligned in centered card at `.hc-body` single-column with `justify-items:center` — OK, verify only).

### Production mechanics
- `[P0]` · build · GSAP + ScrollTrigger + ScrollToPlugin + Lenis from cdnjs/unpkg → vendor to `/vendor/` and reference relatively. Target CMS strips inline `<script>`: the entire ~1,300-line runtime is inline — it must be extracted to `/assets/wumi.js` (modules or one IIFE) or the page ships as static markup with `.no-js` fallbacks only.
- `[P0]` · meta · Missing: `canonical`, OG/Twitter set, `theme-color` → add:
  `<link rel="canonical" href="https://wumihealth.com/">`
  `<meta property="og:title" content="Wumi Health — The patient decides who sees what">`
  `<meta property="og:description" content="Clinic OS on a patient-held, CNIC-anchored record. Every read is a consent event. Denial always wins.">`
  `<meta property="og:type" content="website">` · `og:url` · `og:image` (create 1200×630 from hero window on s0) · `og:image:alt`
  `<meta name="twitter:card" content="summary_large_image">`
  `<meta name="theme-color" content="#0b0c0e">`
- `[P1]` · build · `html.js` resilience: body flips `no-js`→(removed) in the first inline script. If scripts are stripped/failed, `.no-js` keeps content visible ✅ — but the *boot overlay* `#boot` is plain DOM with no `.no-js` guard: with JS dead it never gets `.done/.gone` and covers the page forever → add CSS `html.no-js #boot, body.no-js #boot { display:none; }` and the same for `#spine` progress (already inert) — belt-and-braces: `body.no-js #boot { display:none; }`.
- `[P2]` · build · `console.info('[gpu] …')` debug logs ship in production → remove or gate behind `location.hostname === 'localhost'`.
- `[P2]` · build · Guilloché renders a 1200×1200 offscreen WebGL canvas and `toDataURL` on every load (~50–150ms main-thread) → cache the data URL in `sessionStorage` or pre-render to a static PNG asset at build time; the CSS fallback gradient already exists.

### Other findings
- `[P2]` · bug · Copied hash differs from display: UI shows `0x9f3c…a71d`, copy writes `0x9f3ca71d` — fine, but the toast says "copied · block 9f3c" while the footer seal says `0012 entries`; keep one hash constant in a JS const so future edits stay in sync.
- `[P2]` · consistency · Two pill styles for "In flight": hero `.pill.flight` (dashed) vs footer identical ✅ consistent — but `rail-pill` "◌ In flight" uses a third glyph set; unify on the dashed-border pill or the ◌ glyph, not both.
- `[P2]` · SEO · `<title>` is strong; add `<meta name="robots" content="index,follow">` explicitly only if the CMS defaults differ; add JSON-LD `Organization` (name, email) — no fake addresses/logos.

---

## TOP 10 by impact (ranked)

1. **Thesis H2 blank-render guard** — the one place the page visibly fails on a normal scroll (P0, CSS one-liner + timeout fallback).
2. **Self-host fonts + vendor GSAP/Lenis + extract inline JS** — everything else is blocked on this for the target CMS/CSP (P0).
3. **Favicon set + OG/canonical/theme-color** — currently the page has no icon and shares no preview card (P0).
4. **`--meta` → `#7c8188` + small-deny `#ff6b70`** — every mono label on the page stops failing WCAG (P1, two token values).
5. **Full email in closing `hello@`** — conversion block currently looks truncated in the last thing every visitor sees (P1).
6. **Real logo mark in nav/card/footer + favicon reuse** — replaces the last placeholder signal (P1).
7. **Dark ramp lift (s0–s3 + hairlines + shader base)** — fixes "too dark" with five token values (P1).
8. **Hero window balance: 6 ledger seed rows + equal pane min-heights** — the hero product shot stops looking half-empty (P1).
9. **Vitals zero-guard** — `data-count` spans render final values in markup; animate only when observed (screenshot 6 shows `0/0 · 0 · 0 · 0` as a real risk) (P1).
10. **Nav acid→ghost swap below the fold** — restores the one-acid-per-viewport rule without touching choreography (P1).

---

## Assumptions & unverified
- Contrast ratios computed from hex values per WCAG relative luminance; not measured in-browser. Ratios quoted to ±0.1.
- Screenshots are desktop-width only; the 390px findings are derived from CSS analysis, not a rendered mobile pass.
- Did not execute the page; JS behavior (focus traps, Enter/Space on the health card, lightbox Esc) verified by reading source only.
- Assumed the target CMS strips inline scripts and enforces `script-src 'self'` per the brief; if it allows inline, the JS-extraction item drops to P1.
- Assumed `LOGOS/- .svg` / `Artboard - 2.svg` contain the production mark (file names are messy; did not open them — odd names like `- - 1.svg` suggest an export glitch worth re-exporting cleanly).
- Light-theme shader behavior (opacity-dim approach) is proposed, not tested; a true light shader variant may be needed if the dim pass looks muddy.
