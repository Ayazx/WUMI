# WUMI HEALTH — DESIGN SYSTEM v2 "LAGOON INK"
CIOS synthesis: Color-Scientist + Messaging-Architect + Information-Architect.
Canonical token + rule reference. `src/index.css` is the implementation.

---

## 1. Design principles (the constitution)

1. **Ink carries, acid strikes.** The dominant surface is near-black lagoon ink (dark) / clinic paper (light). The acid lime is an event — ≤5% of any viewport, never wallpaper.
2. **One accent discipline.** One signal hue per job. Tide = data only. Acid = energy only. Info/alert = system states only. Four competing accents is zero accents.
3. **Mechanisms over outcomes.** Copy states what the system does ("enforced in row-level security"), never unmeasured outcomes ("reduces errors by 40%").
4. **Honesty is the flex.** Two status labels exist: "Live" and "In flight." Unshipped work is named as unshipped. This is the brand's strongest move.
5. **Serif states, sans acts.** The Seasons serif (400) states; Satoshi (400–900) acts. Mono (JetBrains) is data.
6. **Motion earns its place.** Ease-out only (outExpo family). Every animation has a reduced-motion collapse. Nothing gates content visibility.
7. **Accessibility is non-negotiable.** AA contrast on all text tokens; focus-visible always; keyboard-first; semantic headings.

---

## 2. Color — Dark theme "Lagoon Ink" (default)

| Token | Value | Role | Contrast vs surface |
|---|---|---|---|
| `--canvas` | `#09181b` | dominant near-black lagoon ink | — |
| `--band` | `#0c2124` | section band | muted 7.5:1 |
| `--deep` | `#061114` | footer / deepest inset | — |
| `--surface` | `#0f2429` | cards | text 15.9:1, muted 6.4:1 |
| `--surface2` | `#132c31` | raised / hover | muted 5.9:1 |
| `--hairline` | `rgba(245,246,250,.10)` | borders (white-alpha, never teal-tinted) | — |
| `--text` | `#f5f6fa` | body / headings | 17.5:1 |
| `--text-muted` | `#93a9ac` | secondary text — clean neutral-gray, not green-tinted | 6.2:1 ✓ |
| `--color-brand-700` | `#447868` | chart faint / disabled (large only) | 3.7:1 |
| `--color-brand-500` | `#25c77a` | success / chart | 8.6:1 |
| `--color-brand-300` | `#a7e302` | gradient tail only | 12.3:1 |
| `--color-brand-core` | `#c7ff2e` | THE accent — CTA fill, focus ring, hot-word, acid block. ≤5% | 16.0:1 |
| `--signal-tide` | `#00cec9` | data / charts ONLY, never decoration | 9.6:1 |
| `--signal-info` | `#0984e3` | info states | 4.9:1 ✓ |
| `--signal-alert` | `#e1272e` | alerts | 4.1:1 (large/UI) |
| `--grad` | `#c7ff2e → #a7e302` | CTA fill — single-family energy ramp (no cyan mixing) | ink ≥11.2:1 |
| `--grad-ink` | `#041e23` | text on acid CTA | 14.6:1 ✓ |

## 3. Color — Light theme "Clinic Paper" (Cal.com-grade ink-on-paper)

| Token | Value | Role | Contrast vs surface |
|---|---|---|---|
| `--canvas` | `#f7f7f1` | warm paper | — |
| `--band` | `#F1f8dd` | editorial band (one signature section, not wallpaper) | ink 18.1:1 |
| `--deep` | `#e9f0d8` | band inset | — |
| `--surface` | `#ffffff` | cards — hard white | text 19.8:1 |
| `--surface2` | `#f5f6fa` | chips / hover | muted 7.8:1 |
| `--hairline` | `rgba(10,10,10,.12)` | ink borders | — |
| `--text` | `#0a0a0a` | true ink | 18.4:1 |
| `--text-muted` | `#525a54` | honest ink-gray | 6.6:1 ✓ |
| `--color-brand-700` | `#1a7b4d` | derived deep emerald — accent TEXT on light | 4.9:1 ✓ |
| `--color-brand-500` | `#25c77a` | fills / progress only — never text on light | fill only |
| `--color-brand-300` | `#a7e302` | chip fill only | — |
| `--color-brand-core` | text `#1a7b4d` / block `#c7ff2e` | acid = BLOCK on light, never acid text on paper | ink-on-acid 16.8:1 |
| `--signal-tide` | `#0e8f8c` | charts | — |
| `--signal-info` | `#0984e3` | info | large |
| `--signal-alert` | `#c92028` | alerts | 5.3:1 ✓ |
| CTA | solid `#0a0a0a` ink, text `#f7f7f1` | no gradient on light — ink IS the statement | 18.4:1 ✓ |
| acid moment | `.acid-block` bg `#c7ff2e`, ink `#0a0a0a` | ONE per page (stats) | 16.8:1 |

**Theme character argument:** Dark = acid does the talking on ink. Light = ink
does the talking, acid appears once as a drenched block. Same brand, two
confident grammars — not a washed mirror.

## 4. The acid verdict

**Keep — demote.** `#c7ff2e` is the brand's identity; rationing makes it
expensive. Dark: CTA fill, focus ring, one hot-word per headline, acid block.
Light: acid block + chip fills ONLY — zero acid text on paper (fails contrast).
≤5% of viewport in dark, ≤0.3% as text in light (block moment only).

## 5. Usage ratios

| Class | Dark | Light |
|---|---|---|
| Canvas/band (dominant ink) | 78% | 82% |
| Surface/elevation | 12% | 10% |
| Text/muted | 6% | 5% |
| Brand (acid + ramp) | 2.5% | 2% |
| Signals (data only) | 1% | 0.5% |
| Acid alone | ≤0.5% | block moment |

---

## 6. Typography

| Role | Font | Weight | Size | Notes |
|---|---|---|---|---|
| Display h1 (hero) | The Seasons | 400 | `var(--h1-size-hero)` clamp(48px, 6.8vw, 92px) | lh 1.04, one `.hot-word` max |
| h2 (section) | The Seasons | 400 | `var(--h2-size)` clamp(30px, 4vw, 48px) | lh 1.12, BlurText effect |
| h3 | Satoshi | 600 | 22px | UI scale |
| `.hot-word` | Satoshi | 800 italic | inherits | mixed-type emphasis inside serif headlines — lands on the differentiator word |
| `.accent-word` | The Seasons | 400 italic | inherits | signal color, hover skew+glow |
| Lead | Satoshi | 400 | 18px | lh 1.6, max 65ch |
| Body | Satoshi | 400/500 | 16px | lh 1.6 |
| Mono / labels | JetBrains Mono | 400–600 | 11–14px | tabular numerals, uppercase labels tracked +0.02em |
| Bold discipline | — | — | — | body bold = 700 Satoshi; serif never fakes weight |

Type rules: `text-wrap: balance` on h1–h3; letter-spacing ≥ −0.03em; body
measure ≤ 65ch; dark-theme line-height +0.04 on light text blocks.

## 7. Spacing & layout

- Scale: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 px; sections `--space-section: 104px`.
- Rhythm: vary section grammar — never two consecutive sections with the same header device (12-col split, hairline-topped, left-rail statement, drenched block, full-bleed).
- Container: max-w-7xl (1280px) gutters 16/24/32.
- Grids: `repeat(auto-fit, minmax(280px, 1fr))` when uniform is honest; asymmetric 12-col splits when hierarchy matters. Cards are an affordance, not a default; nested cards are banned.

## 8. Radius, elevation, texture

- Radius: `--radius-1` 10 / `--radius-2` 14 / `--radius-card` 18 / pill 9999.
- Dark elevation = hairline rim + lift shadow (never shadow alone); light elevation = shadow alone.
- `.grain` SVG turbulence overlay on band sections only, 3.5% opacity.
- `.bg-grid` blueprint hairlines, masked radial, decorative sections only.
- Glows: `color-mix(in srgb, var(--signal-tide) 13%, transparent)` blurred 90–110px — pointer-tracked on hero, static on closing. Token-derived, zero hardcoded rgba.

## 9. Motion contract

- Easing: `var(--easing)` cubic-bezier(0.22, 1, 0.36, 1) — outExpo. Durations 120 / 180 / 320 / 700ms. No bounce, no elastic, no spring libraries.
- Inventory: `.reveal-line` (hero line mask, descender headroom 0.16em), `BlurText` (word blur+rise on scroll-in, real space nodes — SR safe), `BlurFade` (26px/14px blur/700ms), `Magnetic` (≤9px cursor lean, pointer-fine only), `Tilt` (≤2.5°, dashboard only), `Marquee` (pause on hover), `NumberFlow` (stats), ScrollProgress rail, `.icon-nudge`, `.icon-tumble`, `.press` (scale 0.98), `.btn-shine` / `.card-shine`, pulse-dot telemetry.
- Global `prefers-reduced-motion` block collapses everything to instant. Content never gated on animation-only paths.

## 10. Component inventory & state rules

Components in `src/components/magic/`: BlurFade, BlurText, BorderBeam, Magnetic, Marquee, NumberTicker (legacy), ScrollProgress, Tilt. Plus ui/ (shadcn), Header, Footer, Hero, DashboardPreview, ThemeToggle.

**Every interactive element defines: default · hover · focus-visible (global acid ring) · active (`.press` scale .98) · disabled (opacity 50 + pointer-events none) · loading · error.** Buttons: hero variant = CTA gradient + btn-shine + Magnetic; ghost/outline per shadcn tokens. Forms: labels tied htmlFor/id, aria-invalid, autocomplete, ≥16px input text, toast feedback.

## 11. Iconography

Lucide only, 16–20px inline (`.inline-icon-row`), never inside rounded container boxes (banned template grammar). Status = `.status-dot` (6px) + mono label, never chip-first.

## 12. Accessibility

AA verified per token table above. Global `:focus-visible` ring (tide on dark, ink-green on light). Skip-link. Semantic landmarks (`main#main`). aria-labels on icon buttons. BlurText keeps real text nodes + aria-label summary. Contrast exceptions: brand-700 dark (3.7:1) large-only; alert-on-white 4.1:1 UI-only with white text badges.

## 13. Voice (messaging system)

Positioning: **"Records infrastructure for Pakistan — patient-owned, consent-governed, clinic-built."**

Hero: "Every clinic, lab, and pharmacy / writes to one record the patient **owns**." Sub: "Wumi is health records infrastructure for Pakistan — consent-governed, CNIC-anchored, enforced in the database itself." CTA: **Request a demo** / **See what's live**.

8 voice rules: mechanisms over outcomes · concrete nouns over category fog · two status labels only · three-clause declaratives · numbers with units and provenance · patient-first grammar · one emphasis device per headline · write for the skeptic who checks claims.

## 14. Anti-patterns (banned)

Gradient text · side-stripe borders · glassmorphism-by-default · hero-metric template · identical card grids · eyebrow chip on every section · numbered markers where sequence isn't real · icon-in-rounded-box above headings · letter-spacing hover jitter · fake anything (logos, testimonials, metrics, photos, emails) · acid on paper text · teal-on-teal elevation · spring libraries.

## 15. QA checklist

- [ ] Every text token passes its contrast column (both themes)
- [ ] Zero hardcoded hex in components (ink-on-acid via `.acid-block` only)
- [ ] One acid moment per page; ≤5% viewport
- [ ] All headings have an effect; no two adjacent sections share a header device
- [ ] Keyboard: tab order logical, focus ring visible everywhere, skip-link works
- [ ] Reduced-motion: content fully readable with animations collapsed
- [ ] 390px: zero horizontal overflow; 1440px: hero ≤92px, no orphan words
- [ ] Status vocabulary: only "Live" / "In flight"
- [ ] Facts match VERIFIED_FACTS.md / single-source list
- [ ] Console: zero errors
