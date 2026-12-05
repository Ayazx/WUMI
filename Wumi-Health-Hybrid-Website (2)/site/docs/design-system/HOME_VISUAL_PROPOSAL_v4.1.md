# HOME PAGE — VISUAL PRODUCTION PROPOSAL v4.1

**Source:** `/Users/mac/.unstoppable-code/workspaces/cowork-default/home/index.html` (145KB, 9 sections, ~9.6k px)
**Scope: LOOKS ONLY.** Animations, components, motion choreography are locked — this doc proposes zero behavioral changes.
**Method:** live DOM audit (Chrome DevTools, computed styles, WCAG math) + design-director pass + red-team/skeptic pass. All contrast ratios below are computed, not eyeballed.

---

## 0 · MEASURED BASELINE (what exists today)

| Pair | Ratio | Verdict |
|---|---|---|
| ink #f7f8f8 on bg #08090a | 18.73 | ✓ |
| fg2 #d0d6e0 on bg | 13.64 | ✓ |
| muted #8a8f98 on bg / s2 #131417 | 6.13 / 5.67 | ✓ |
| **meta #62666d on bg / s2 / s3** | **3.45 / 3.19 / 3.01** | ✗ fails 4.5 everywhere it appears |
| acid #c7ff2e on bg | 16.86 | ✓ |
| tide on s1 | 9.81 | ✓ |
| deny #e5484d on s2 | 4.71 | ✓ cliff-edge |

Structure facts:
- Surfaces: s1 ×14, s2 ×8, s3 ×9, **s4 ×0** — the page never rises above #191a1e. This is *the* "too dark" feeling: three surfaces within ΔL≈0.006 of each other, hairlines at .05/.07/.12 white-alpha.
- 8 stamps `BLOCK NN · NAME` (JetBrains Mono 11px, meta color, uppercase). Stamps ARE wired to the reveal engine (`[data-stamp]` is in the IO reveal selector) — **content change is safe, node deletion breaks reveals.**
- No light theme: no `prefers-color-scheme`, no `data-theme`, no toggle.
- Fonts via Google CDN (Space Grotesk 500/600 + Inter 400/500/600 + JetBrains Mono 400/500). GSAP+Lenis also CDN. Both must become self-hosted before production (CSP `script-src 'self'`).
- Logo: text "W" glyph in nav/footer. Real mark exists in `LOGOS/` (SVG, 8972 viewBox, hardcoded fills; favicon.png 4688×4688).
- Boot screen, QR (deterministic), WebGL aurora/guilloché/gate — all tuned for dark only.

---

## 1 · PROPOSAL A — DARK PALETTE LIFT ("a bit of contrast, not too much")

**Strategy: widen the range, don't shift everything.** bg holds (keeps terminal identity), every surface steps up one rung, s4 finally gets a job. Cards separate from page; page reads one step brighter without becoming "gray mode."

| Token | Current | Proposed | Why |
|---|---|---|---|
| s0 bg | #08090a | **#08090a** (hold) | anchor stays black — this is the ledger |
| s1 | #0d0e10 | **#131417** | workhorse ×14 brightens most = felt fix |
| s2 | #131417 | **#191a1e** | preserves card-on-card step |
| s3 | #191a1e | **#22242a** | wells lift, keep hierarchy |
| s4 | #22242a (unused) | **#282a31** + activate | elevation destination: modals, palette, hover-raise |
| line / soft / strong | .05 / .07 / .12 | **.065 / .09 / .16** | +~30% — lifted surfaces would wash hairlines out |
| meta | #62666d | **#6e747e + DEMOTED to decorative** | see rule below |
| deny | #e5484d | **#f0575c** | surface lift drops old deny to 4.44 on new s2 — error text must pass |
| ink/fg2/muted/acid/tide | — | **unchanged** | acid is never touched |

**Resulting ratios:** muted 5.35:1 on new s2, 4.77:1 on s3 (✓). meta 3.69/3.30/3.04 — decorative tier only. deny 5.15:1 s2 / 4.60:1 s3 (✓).

**New hard rule — meta demotion:** meta color now means *decoration*: ghost stamps, watermarks, dividers, gridlines. **Any label a human must read drops to muted.** (Math: holding meta ≥4.5 on new s3 requires ≈#8b919b = muted — tiers would collapse. So the tier boundary moves, not the value chase.)

**Shader clear-color:** WebGL clear colors must read the new bg token — otherwise a visible canvas-edge rectangle appears where palette and canvas disagree.

---

## 2 · PROPOSAL B — TYPOGRAPHY (keep the stack, tune it)

Red-team verdict on the candidate list: **Graphik, Suisse Int'l, Tiempos are commercial webfonts** (desktop license ≠ web embedding; foundries invoice retroactively — bad diligence optics mid-raise). Geist Sans is open but is the default font of every AI-startup site by 2026. **Space Grotesk IS the brand, is OFL, self-hosts freely.** Recommendation: keep the trio, tune it, kill the CDN.

### 2a. Type ramp

| Role | Font | Size | LH | Tracking | Weight |
|---|---|---|---|---|---|
| d1 | Space Grotesk | clamp(2.5rem, 1.3rem+4.7vw, 4.5rem) | 1.04 | **-0.02em** | **500** |
| d2 | Space Grotesk | clamp(2rem, 1.15rem+2.9vw, 3rem) | 1.08 | **-0.015em** | 600 |
| d3 | Space Grotesk | clamp(1.5rem, 1.05rem+1.5vw, 2rem) | 1.15 | **-0.01em** | 600 |
| body | Inter | 17px (16px ≤480px) | 1.6 | -0.005em | 400 |
| ui | Inter | 14px | 1.45 | 0 | 500 |
| stamp | JBM | 11px | 1.2 | +0.08em | 500 |
| data | JBM | 13px | 1.5 | 0 | 400 |

Rules: tracking inverse to size; **weight down as size up** (SG 600 at 72px blobs — 500 keeps ink-trap character); body 1.6 LH; numerals that compare/update → JBM; static Inter numerals get `tabular-nums`.

### 2b. Self-hosting (production CSP)

- Woff2 files: SpaceGrotesk 500/600, Inter 400/500/600 (or Inter variable), JBM 400/500 — latin + latin-ext subsets, `unicode-range` split.
- Preload SG-500 + Inter-400 + JBM-400; `font-display: swap` all; `crossorigin` on preloads (fonts fetch CORS-mode even same-origin).
- Keep Google Fonts `<link>` in the prototype until Instatic port (reference file works standalone); swap to self-hosted woff2 at port time. **Urdu scope: OUT for v1 (documented) — Nastaliq is its own workstream if ever needed.**

---

## 3 · PROPOSAL C — STAMPS (`BLOCK NN · NAME`)

Verdict: **keep, refine — do not delete.** They do three jobs: scroll wayfinding in a 9.6k-px narrative, skimmer scannability, and the security-document metaphor (guilloché + stamps + boot seal). Removal = generic dark SaaS.

Changes:
1. **Rename format:** `BLOCK 08 · COMPANY` → **`08 · Company`** — drop the word BLOCK (reads less like a template placeholder), Title Case instead of ALL CAPS in the name part. Stamp stays uppercase mono overall; number keeps leading zero.
2. **Color:** meta → keep (now decorative tier by design, ghost look intended).
3. **Size/tracking:** 11px JBM, tracking +0.08em (current .16em is loose — tighten).
4. **Numbering via CSS counter** (`counter-reset: block` on main + `content` on ::before) — hard-coded numbers drift when sections insert; counter self-heals. (Reveal engine reads `[data-stamp]` attr — content swap is safe.)

---

## 4 · PROPOSAL D — DUAL THEME (dark default, light opt-in)

### 4a. Token sets

**Dark** = Proposal A. **Light** (warm paper, not blue-gray — cool paper fights acid):

| Token | Light value | Check |
|---|---|---|
| bg (paper) | **#f7f7f5** | — |
| s1 cards | **#fcfcfa** | muted 4.9 ✓ |
| s2 raised | **#ffffff** | muted 5.8 ✓ |
| s3 wells | **#ebe9e3** | muted 4.8 ✓ |
| s4 overlays | **#fff + shadow-3** | elevation by shadow, not tone |
| ink / ink2 | **#0f1113 / #3c4147** | 17.6 / 9.6 ✓ |
| muted | **#61666c** | 5.4 paper / 4.8 s3 ✓ |
| meta | **#82868c** | 3.4 — decorative, same demotion |
| line / soft / strong | **rgba(15,17,19,.07 / .10 / .18)** | ink-based alphas |
| acid fill | **#c7ff2e + ink #0a0c05** | 16.6 ✓ — fill keeps hue BOTH themes |
| acid text | **#3d6b00** (new token) | 5.9 paper ✓ — acid-on-paper raw = 1.1:1, invisible |
| tide | **#086f6c** | 5.6 / 4.9 ✓ |
| deny | **#c22f34** | 5.2 / 4.6 ✓ |

**Light-mode shadows (dark uses hairlines; light needs real elevation):**
- shadow-1 `0 1px 2px rgba(15,17,19,.06), 0 4px 12px rgba(15,17,19,.05)` — cards
- shadow-2 `0 2px 4px …07, 0 8px 24px …07` — raised + **mandatory on acid chips** (acid-on-paper is nearly invisible flat)
- shadow-3 `0 4px 8px …08, 0 16px 48px …14` — modals/popovers

### 4b. Acid policy (both themes, mechanically checkable)

- **Fill rule:** acid = fill + near-black ink (#0a0c05) → 16.6:1 in light, 18:1 in dark. Works unchanged both themes.
- **Text rule:** acid-as-text only in dark (16.9:1). Light mode uses `--acid-text #3d6b00`.
- One-acid-per-viewport audit runs per-theme (the aurora glow counts if tinted acid).

### 4c. Theme switching (CSP-safe, no-FOUC)

Three layers, each degrades gracefully:
1. **CSS base:** `@media (prefers-color-scheme: light) { :root:not([data-theme]) { …light tokens… } }` — OS-followers get correct theme pre-paint, zero JS.
2. **theme-init.js** — 3-line same-origin classic script in `<head>` (parser-blocking, CSP-OK, try/catch localStorage — Safari private mode throws) sets `data-theme` from stored preference.
3. **Toggle** in nav (sun/moon glyph, mono-stamped): flips `data-theme`, persists, re-pushes WebGL uniforms + clear color.
- `<meta name="color-scheme" content="dark light">` + `color-scheme` per token set (or light ships dark scrollbars). `theme-color` meta both media variants.
- Default: system → localStorage override → toggle.

### 4d. Light-mode subsystem handling

| Subsystem | Treatment |
|---|---|
| WebGL (aurora/guilloché/gate) | ONE `uTheme` uniform (0/1): additive blending (dark) → alpha-composite (light), glow ×0.5, particle tints white-alpha → ink-alpha, clear color = bg token. **No second shader set.** |
| Boot screen | Stays dark in BOTH themes (terminal heritage, 1.5s moment, resolves into theme). |
| Product mockups (encounter/chain/card) | Stay dark-chrome always — that's the real product look; frame/borders go token-based so they don't vanish on paper. |
| QR | **Locked black-on-white chip both themes** — themed QR = scan failure at demos. |
| Stamps in light | Same geometry; ghost = meta #82868c; acid stamps → --acid-text. |

---

## 5 · PROPOSAL E — LOGO + FAVICON

1. **Mark:** SVGO multipass the `LOGOS/` SVG → normalize viewBox to `0 0 256`, strip editor junk, fills → `currentColor` (monochrome one-color) or `var(--logo-a)` token for two-tone. Inline SVG in nav + footer (inline SVG survives CSP; inline *script* is what's stripped).
2. **Sizes:** test at 16/24/32/48px. Mark sits over animated aurora — if it flickers, backdrop-blur chip.
3. **Favicon:** generate 32px ICO + 180px apple-touch + 512px PNG. Current favicon.png is 4688×4688 (~88MB decoded bitmap on load). If the seal turns to mud at 32px → simplified "W" cut for favicon only.
4. Footer lockup: mark + wordmark ("Wumi Health") as inline SVG pair.

---

## 6 · PROPOSAL F — RESIDUAL PRODUCTION GAPS (small, one-line fixes)

1. **Focus states:** acid 2px outline offset 2px, `:focus-visible` only — currently invisible on keyboard nav.
2. **Selection color:** acid-soft bg + fg ink; light mode paper-invert.
3. **Scrollbar:** thin, thumb = line-strong (dark) / ink-alpha (light), track transparent.
4. **Reduced-motion:** already handled per spec — verify static shader frame in light mode too.
5. **JS-fail resilience:** reveal-hiding gated behind `html.js` (runtime adds class first line) — asset 404 currently = blank page.
6. **Meta viewport** / mobile: audit 390px overflow after font changes (tightened tracking shifts wraps).
7. **Contrast CI:** script checking every text/surface pair ≥4.5:1 (body) / ≥3:1 (decorative+UI) in BOTH themes — numbers above are hand-computed, re-verified mechanically before publish.

---

## 7 · WHAT THIS PROPOSAL DELIBERATELY DOES NOT DO

- No motion/behavior/component changes (locked by you).
- No Geist/Graphik/Suisse/Tiempos (licensing + genericness — see §2).
- No light product screenshots, no second shader set, no stamp deletion, no Urdu (v1).
- No commercial fonts until a paid webfont license exists.

---

## 8 · DECISION REQUESTED (review & mark each)

| # | Change | Accept / Reject / Modify |
|---|---|---|
| A1 | Surface lift s1→#131417, s2→#191a1e, s3→#22242a, s4 #282a31 activated | ☐ |
| A2 | Hairlines .065/.09/.16 (+30%) | ☐ |
| A3 | meta → #6e747e, demoted to decorative (readable labels → muted) | ☐ |
| A4 | deny → #f0575c | ☐ |
| B1 | Keep SG/Inter/JBM, tuned ramp (d1 -0.02em SG500, body 17px…) | ☐ |
| B2 | Self-host woff2 at Instatic port time (CDN stays in prototype) | ☐ |
| C1 | Stamps: `08 · Company` format, CSS-counter numbering, +0.08em tracking | ☐ |
| D1 | Light token set (#f7f7f5 paper family, acid-text #3d6b00, tide #086f6c, deny #c22f34) | ☐ |
| D2 | Theme layers: CSS MQ + theme-init.js + nav toggle; boot stays dark | ☐ |
| D3 | WebGL: single uTheme uniform, glow ×0.5 light, alpha-composite | ☐ |
| D4 | QR locked black-on-white; product mockups stay dark-chrome | ☐ |
| E1 | Logo: SVGO currentColor, inline SVG nav/footer, favicon 32/180/512 | ☐ |
| F1 | Focus/selection/scrollbar + html.js resilience gate | ☐ |

**On your marks:** I apply accepted items directly to the prototype file, re-audit contrast mechanically (both themes), screenshot both themes for review, then hand off to Instatic port.
