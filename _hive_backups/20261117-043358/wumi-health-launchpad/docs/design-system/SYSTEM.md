# WUMI HEALTH — DESIGN SYSTEM SPEC
Authority for all Wumi Health UI. Companion files: `tokens.css` (source of truth for values), `tokens.json` (DTCG export), `tailwind.theme.css` (Tailwind mapping), `components.html` (catalog of all 52 components). `src/index.css` is the live implementation; when it and this spec disagree, this spec wins and index.css gets patched.

Positioning: **Records infrastructure for Pakistan — patient-owned, consent-governed, clinic-built.**

---

## 1. Foundations

### 1.1 Design principles (the constitution)
1. **Ink carries, acid strikes.** Dominant surface is near-black lagoon ink (dark) / clinic paper (light). Acid lime is an event — ≤5% of any viewport, never wallpaper.
2. **One accent discipline.** One signal hue per job. Tide = data only. Acid = energy only. Info/alert = system states only.
3. **Mechanisms over outcomes.** Copy states what the system does ("enforced in row-level security"), never unmeasured outcomes ("reduces errors by 40%").
4. **Honesty is the flex.** Exactly two status labels: "Live" and "In flight." Unshipped work is named as unshipped.
5. **Serif states, sans acts.** The Seasons (400) states; Satoshi (400–900) acts. JetBrains Mono is data.
6. **Motion earns its place.** outExpo only. Every animation has a reduced-motion collapse. Nothing gates content visibility.
7. **Accessibility is non-negotiable.** AA contrast on all text tokens; focus-visible always; keyboard-first; semantic headings.

### 1.2 Typography
| Role | Font | Weight | Size | Notes |
|---|---|---|---|---|
| Display h1 (hero) | The Seasons | 400 | `--h1-size-hero` clamp(48px, 6.8vw, 92px) | lh 1.04; one `.hot-word` max |
| h2 (section) | The Seasons | 400 | `--h2-size` clamp(30px, 4vw, 48px) | lh 1.12 |
| h3 | Satoshi | 700 | 22px | UI scale |
| `.hot-word` | Satoshi | 800 italic | inherits | mixed-type emphasis inside serif headlines; lands on the differentiator word |
| `.accent-word` | The Seasons | 400 italic | inherits | signal color; hover skew + glow |
| Lead | Satoshi | 400 | 18px | lh 1.6, max 65ch |
| Body | Satoshi | 400/500 | 16px | lh 1.6 |
| Mono / labels | JetBrains Mono | 400–600 | 11–14px | tabular numerals; uppercase labels tracked +0.02em |

Rules: The Seasons carries 400 + italic only — **never synthesize bold** (fallback: Fraunces). Satoshi carries 400/500/700/900 (fallback: Geist). JetBrains Mono (fallback: Geist Mono). `text-wrap: balance` on h1–h3. Letter-spacing ≥ −0.03em. Body measure ≤ 65ch. Dark-theme line-height +0.04 on light text blocks. Body bold = 700 Satoshi; serif never fakes weight.

Hot-word grammar: **bold-italic sans inside a serif headline** — the differentiator word only, one per headline.

### 1.3 Spacing, layout, radius, elevation, texture
- Spacing scale: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 px; sections `--space-section: 104px`.
- Container: max-w-7xl (1280px); gutters 16/24/32.
- Grids: `repeat(auto-fit, minmax(280px, 1fr))` when uniform is honest; asymmetric 12-col splits when hierarchy matters. Cards are an affordance, not a default. **Nested cards are banned.**
- Rhythm: never two consecutive sections with the same header device (12-col split, hairline-topped, left-rail statement, drenched block, full-bleed).
- Radius: 10 / 14 / 18 / pill 9999. No other values.
- Elevation: dark = hairline rim + lift shadow (never shadow alone); light = shadow alone.
- Texture: `.grain` SVG turbulence on band sections only, 3.5% opacity. `.bg-grid` blueprint hairlines, masked radial, decorative sections only. Glows: `color-mix(in srgb, var(--signal-tide) 13%, transparent)` blurred 90–110px, token-derived, zero hardcoded rgba.

### 1.4 Iconography
Lucide only, 16–20px inline. Never inside rounded container boxes (banned template grammar). Status = 6px `.status-dot` + mono label, never chip-first.

---

## 2. Tokens

Full definitions live in **`tokens.css`** (authoritative), exported as **`tokens.json`** (DTCG) and mapped in **`tailwind.theme.css`**. Summary:

### 2.1 Dark — "Lagoon Ink" (default)
| Token | Value | Role | Contrast vs surface |
|---|---|---|---|
| `--canvas` | `#09181b` | dominant near-black lagoon ink | — |
| `--band` | `#0c2124` | section band | muted 7.5:1 |
| `--deep` | `#061114` | footer / deepest inset | — |
| `--surface` | `#0f2429` | cards | text 15.9:1, muted 6.4:1 |
| `--surface2` | `#132c31` | raised / hover | muted 5.9:1 |
| `--hairline` | `rgba(245,246,250,.10)` | borders (white-alpha, never teal-tinted) | — |
| `--text` | `#f5f6fa` | body / headings | 17.5:1 |
| `--text-muted` | `#93a9ac` | secondary text | 6.2:1 |
| `--color-brand-700` | `#447868` | chart faint / disabled (large only) | 3.7:1 |
| `--color-brand-500` | `#25c77a` | success / chart fills | 8.6:1 |
| `--color-brand-300` | `#a7e302` | gradient tail only | 12.3:1 |
| `--color-brand-core` | `#c7ff2e` | THE accent — CTA fill, focus ring, hot-word, acid block | 16.0:1 |
| `--signal-tide` | `#00cec9` | data / charts ONLY, never decoration | 9.6:1 |
| `--signal-info` | `#0984e3` | info states | 4.9:1 |
| `--signal-alert` | `#e1272e` | alerts | 4.1:1 (large/UI) |
| `--grad` | `#c7ff2e → #a7e302` | CTA fill — single-family acid ramp (no cyan mixing) | ink ≥11.2:1 |
| `--grad-ink` | `#041e23` | text on acid CTA | 14.6:1 |

### 2.2 Light — "Clinic Paper"
| Token | Value | Role | Contrast vs surface |
|---|---|---|---|
| `--canvas` | `#f7f7f1` | warm paper | — |
| `--band` | `#f1f8dd` | editorial band — one signature section, not wallpaper | ink 18.1:1 |
| `--deep` | `#e9f0d8` | band inset | — |
| `--surface` | `#ffffff` | cards — hard white | text 19.8:1 |
| `--surface2` | `#f5f6fa` | chips / hover | muted 7.8:1 |
| `--hairline` | `rgba(10,10,10,.12)` | ink borders | — |
| `--text` | `#0a0a0a` | true ink | 18.4:1 |
| `--text-muted` | `#525a54` | honest ink-gray | 6.6:1 |
| `--color-brand-700` | `#1a7b4d` | accent TEXT on light | 4.9:1 |
| `--color-brand-500` | `#25c77a` | fills / progress only — never text on light | fill only |
| `--color-brand-300` | `#a7e302` | chip fill only | — |
| `--signal-tide` | `#0e8f8c` | charts | — |
| `--signal-info` | `#0984e3` | info | large |
| `--signal-alert` | `#c92028` | alerts | 5.3:1 |
| CTA | solid `#0a0a0a` ink, text `#f7f7f1` | no gradient on light — ink IS the statement | 18.4:1 |
| acid moment | `.acid-block` bg `#c7ff2e`, ink `#0a0a0a` | ONE per page | 16.8:1 |

Theme character: dark = acid does the talking on ink. Light = ink does the talking, acid appears once as a drenched block. Same brand, two confident grammars — not a washed mirror.

### 2.3 Usage ratios
| Class | Dark | Light |
|---|---|---|
| Canvas/band (dominant ink) | 78% | 82% |
| Surface/elevation | 12% | 10% |
| Text/muted | 6% | 5% |
| Brand (acid + ramp) | 2.5% | 2% |
| Signals (data only) | 1% | 0.5% |
| Acid alone | ≤0.5% | block moment |

### 2.4 The acid verdict
`#c7ff2e` is the brand identity; rationing makes it expensive. Dark: CTA fill, focus ring, one hot-word per headline, acid block. Light: acid block + chip fills ONLY — zero acid text on paper (fails contrast). ≤5% of viewport dark; light = the one block moment.

---

## 3. The seal rule (acid discipline — lintable)

**Acid fires exactly once per page.** A single true-state / witness mark. The second acid is a defect.

Enforcement (lint rule spec, `seal-rule`):
- Scan rendered page or component HTML for surfaces using `--color-brand-core` / `--color-acid` / `#c7ff2e`.
- Allowed occurrences per page: **exactly one** acid *block* (`.acid-block`) — the stats witness.
- Additionally allowed (not counted as the block): focus rings (`:focus-visible` only), one `.hot-word` per headline, CTA fill, chip fills on light.
- Fail: ≥2 `.acid-block` on one page. Fail: acid used as text color on any light surface. Fail: acid decoration (glows, borders, backgrounds) outside the CTA/block/ring/hot-word inventory.
- CI hook: run per page/route; message cites the seal rule.

---

## 4. Motion contract

- Easing: `var(--ease)` = `cubic-bezier(0.22, 1, 0.36, 1)` — outExpo, the only easing. **No bounce, no elastic, no spring libraries.**
- Durations: 120 / 180 / 320 / 700 ms (hero reveals to 900ms max). Stagger ≤120ms. Travel ≤40px. GSAP animates transform/opacity/filter only.
- Engine split: GSAP ScrollTrigger owns scroll-linked moments; CSS owns hover/focus/ambient; Lenis owns scroll smoothing; `prefers-reduced-motion` collapses everything to instant.
- Press: scale 0.98 (`.press`), uniform everywhere.
- Global `prefers-reduced-motion` block collapses everything. Content never gated on animation-only paths.
- Never-moves: hairline borders, elevation shadows, radii, color tokens (except accent-word hover), body copy, editorial rows, footer — all static at rest.

Full choreography: `docs/MOTION.md`.

---

## 5. Components

Complete catalog with all states rendered: **`components.html`**. Source files: `docs/design-system/components/01–52` + `index.html`.

### 5.1 State matrix (mandatory on every interactive component)
`default · hover · focus-visible (global acid ring) · active (.press 0.98) · disabled (opacity 50 + pointer-events none) · loading · empty · error · success`
Non-applicable states are marked N/A in the catalog — omission is a defect.

### 5.2 The 52
1. Consent ledger timeline · 2. CNIC input mask · 3. QR patient card · 4. Buttons + segmented · 5. Loading set · 6. Dropdown · 7. Avatars + consent ring · 8. Carousel · 9. Stat + acid block · 10. Pill navbar · 11. Queue table (subgrid) · 12. Modal + toast · 13. Consent toggle · 14. Marquee · 15. Proof strip · 16. Roadmap · 17. Rails diagram · 18. Consent-scope picker · 19. Audit chain viewer · 20. Command palette · 21. Tooltip · 22. Tabs · 23. Accordion · 24. Empty states · 25. Badge set · 26. Copy field · 27. Stepper · 28. Breadcrumbs · 29. Textarea · 30. Select · 31. Search · 32. Checkbox / radio rows · 33. Number input · 34. OTP input · 35. File upload (lab reports) · 36. Form field wrapper · 37. Drawer / sheet · 38. Popover · 39. Alert / banner · 40. Notification center · 41. Foundations reference · 42. Layout primitives · 43. Split button · 44. Password input · 45. Combobox · 46. Slider · 47. Date picker · 48. Sidebar · 49. Context menu · 50. Lightbox · 51. Filter chips · 52. Content frames

### 5.3 Domain components are first-class (real field names)
These are not generic UI — they encode the product's legal model:
- **Consent toggle** — grants/revokes clinician access; binary verbs only (grant / revoke / publish / refuse).
- **Consent-scope picker** — full record / labs only / medications only / time-boxed.
- **Ledger timeline** — events with mono hash lines: `0x… · immutable · block N`.
- **Audit-chain viewer** — hash-linked entries; tamper evidence visible.
- **CNIC mask/card** — `42201-******7-1` masked identity grammar.
- **Rails diagram** — clinic / lab / pharmacy → one patient-owned record.
- **Description list** — key-value rows, hairline grammar (spec §1.3).
- **Queue table** — subgrid rows, status via Live / In flight.
- **Stat + acid block** — the one seal-rule moment per page.

### 5.4 Component contract
Every component ships: purpose · anatomy · sizes (sm/md/lg where meaningful) · props/API sketch · responsive behavior · a11y notes · states (per matrix) · one "do not" line. The 52 existing components are grammar — do not restyle them; log defects in governance (§7).

---

## 6. Patterns & content

### 6.1 Page grammar
Sections vary their header device; never two consecutive sections the same. Order pattern: statement → artifact (product arrives before the pitch) → rail (process) → editorial rows (annual-report gravity) → acid stats (the loud moment) → bento (breadth) → marquee (rhythm reset) → closing CTA (one exit).

### 6.2 Content & voice
8 rules: mechanisms over outcomes · concrete nouns over category fog · two status labels only · three-clause declaratives · numbers with units and provenance · patient-first grammar · one emphasis device per headline · write for the skeptic who checks claims.

- **Banned words:** revolutionary, seamless, empower, transform, manage, control.
- **Binary verbs (consent grammar):** grant, revoke, publish, refuse.
- **Status vocabulary:** exactly "Live" / "In flight." No third label, ever.
- **Hash format:** `0x… · immutable · block N`.
- **Facts:** only VERIFIED_FACTS.md numbers (748 / 40 / 26 / 6-of-13). No invented metrics.
- Hero: "Every clinic, lab, and pharmacy / writes to one record the patient **owns**." CTA: **Request a demo** / **See what's live**.

### 6.3 The signature moment
Consent entry in the dashboard preview: the "Consent granted" event card enters last — scales 0.96 → 1, shield icon draws (stroke-dashoffset 28→0), hairline emits into the rail, delayed 900ms. The ledger **lands**: the reader sees an event being written. Reduced-motion: card present, never animates.

---

## 7. Accessibility & governance

### 7.1 Accessibility
- AA verified per token tables (§2): body text ≥4.5:1, large text/UI ≥3:1.
- Global `:focus-visible` ring: acid (dark) / ink-green (light), double-ring grammar (paper gap + signal ring).
- Skip-link, semantic landmarks (`main#main`), aria-labels on icon buttons, labels tied htmlFor/id, aria-invalid on form errors, autocomplete attributes, ≥16px input text, toast feedback on actions.
- Keyboard: tab order logical; dropdown/palette/tabs/segmented/stepper arrow-key support; Esc closes overlays; focus traps in modal/palette/lightbox.
- Masked-identity grammar consistent (CNIC dots, QR patient-held).
- BlurText keeps real text nodes + aria-label summary (SR safe).

### 7.2 Governance
- **Tokens are law.** Zero hardcoded hex anywhere outside `tokens.css`. `--grad-text`/`--grad` drift = defect. New colors require a spec amendment, not a one-off value.
- **The 52 components are grammar.** Do not restyle them in product code. Found defects → log here:

| Date | Component | Defect | Status |
|---|---|---|---|
| 2026-09-08 | all 28 | 7 spring bezier variants → outExpo; ad-hoc radii → tokens; press .88–.965 → .98 | fixed |
| 2026-09-09 | 07 avatars | raw hexes | tokenized |
| 2026-09-09 | 16 legend | third status label "Planned" | removed |
| 2026-09-08 | DESIGN_SPEC.md | stale tokens (canvas #082d34, text #e7fff2, CTA gradient acid→tide) | superseded by this spec |

- **Do / don't catalog (the banned list):** gradient text · side-stripe borders · glassmorphism-by-default · hero-metric template · identical card grids · eyebrow chip on every section · numbered markers where sequence isn't real · icon-in-rounded-box above headings · letter-spacing hover jitter · fake anything (logos, testimonials, metrics, photos, emails) · acid text on paper · teal-on-teal elevation · spring libraries · nested cards · third status label · acid as decoration.

### 7.3 QA gate (every page + every token file)
- [ ] Zero hex outside `tokens.css`
- [ ] Exactly one `.acid-block` per page (seal rule)
- [ ] All AA ratios hold: body ≥4.5:1, large ≥3:1 (both themes)
- [ ] Every interactive element lists all nine states (N/A marked)
- [ ] All 52 components renderable by name from `components.html`
- [ ] JS-off: page readable, content never gated
- [ ] `tokens.json` valid DTCG; `tailwind.theme.css` computed values identical to `tokens.css`
- [ ] Status vocabulary: only "Live" / "In flight"
- [ ] Facts match VERIFIED_FACTS.md
- [ ] Reduced-motion: content fully readable
- [ ] 390px: zero horizontal overflow; 1440px: hero ≤92px, no orphan words
- [ ] Console: zero errors
