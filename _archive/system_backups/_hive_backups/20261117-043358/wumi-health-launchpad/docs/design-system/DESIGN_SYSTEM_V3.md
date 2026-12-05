# WUMI HEALTH — DESIGN SYSTEM v3 "LIVING LEDGER"

CIOS synthesis (mission `2026-09-14`, room: Information-Architect · Design-System-Architect · Page/Asset-Designer · Motion-Designer · adversarial pass).
Canon: `Final-Prototype/index-improved.html` + `Final-prototype/components.html`. Supersedes DESIGN_SYSTEM.md v2 "Lagoon Ink" (The Seasons/Satoshi retired from web — founder chose Geist). Principles carried over: *ink carries, acid strikes · one accent discipline · honesty is the flex · mechanisms over outcomes*.

Implementation truth lives in the prototype `<style>`; this document is the contract. When code and doc disagree, the prototype wins and the doc gets updated.

---

## 1 · Constitution (unchanged, enforced)

1. **Ink carries, acid strikes.** Dominant surface is sea-glass ink (dark) / clinic paper (light). Acid is an event — ≤5% of any viewport, one loud moment per page.
2. **One accent discipline.** Tide = data/flow/focus only. Acid = energy/CTA only. Deny = refusal only. Info/alert = system states only.
3. **Mechanisms over outcomes.** "Enforced in row-level security," never "keeps your data safe."
4. **Honesty is the flex.** Exactly two status labels: **Live** / **In flight**. Unshipped work is named as unshipped. The only metrics allowed anywhere are the four verified counts (748 assertions · 40 RLS tables · 26 audit tables · 6 of 13 phases), always with provenance ("measured against the repository"). Nothing else numeric ships.
5. **Geist states and acts.** Geist (400–600) for display + UI; Geist Mono for data/labels. No serif on the web. Tabular-nums on every data column.
6. **Motion earns its place.** outExpo `cubic-bezier(0.22,1,0.36,1)` everywhere; ≤900ms, stagger ≤120ms, travel ≤40px; nothing gates content visibility; everything collapses under `prefers-reduced-motion`.
7. **Accessibility non-negotiable.** AA on all text tokens, tide `:focus-visible` ring, skip link, semantic landmarks, aria-pressed/expanded/current on all toggles, tap targets ≥40px (`.btn` 40px, `.icon-btn` 40px, nav-link hit 40px — prototype migration item). Hover-revealed copy (card descriptions, fail-mode lines) must also be visible ≤1023px and on `:focus-visible` — hover reveal is a desktop enhancement only.
8. **Honesty bans.** No fabricated logos, clients, testimonials, emails, phone numbers, people, or numbers; no government-agency naming (e.g. NADRA) until verified. Banned words: revolutionary, seamless, empower, supercharge, cutting-edge, world-class. Doc-lint these on every spec pass.

---

## 2 · Tokens (verbatim from prototype)

### Surfaces + ink

| Token | Dark | Light | Role |
|---|---|---|---|
| `--s0` | `#0b0d0e` | `#f1f4ef` | page canvas |
| `--s1` | `#121517` | `#ffffff` | windows, cards, sheets |
| `--s2` | `#181c1f` | `#e7eee7` | window bars, insets, tiles |
| `--s3` | `#1f2429` | `#d9e2d8` | thumbs, gliders, raised chips |
| `--s4` | `#292f35` | `#c9d4c8` | deepest hover surface |
| `--line` / `--line-strong` / `--line-soft` | white `.10` / `.16` / `.07` | ink `rgba(13,20,16,.12/.22/.08)` | hairlines only |
| `--fg` / `--fg-2` | `#f4f8f5` / `#d2e0d9` | `#0d120f` / `#222b25` | primary / secondary text |
| `--muted` / `--meta` | `#93a8a0` / `#84988f` | `#3f4a42` / `#4e5a51` | muted body / mono labels |

### Instruments

| Token | Dark | Light | Job |
|---|---|---|---|
| `--acid` (+ hover `#d6ff5c`, active `#a8e01f`, on `#0a0c05`) | `#c7ff2e` | `#c7ff2e` (fill only, dark text) | CTA fill, energy event. Never acid text on paper |
| `--tide` | `#00cec9` | `#006b66` | data, focus ring, flow, links-on-hover |
| `--deny` (+ `--deny-ink` for small text) | `#e5484d` / `#ff6b70` | `#b8121a` | refusal only |
| `--scrim-nav / menu / lb / pal` | s0 @ .72/.9/.95/.6 | s0 @ .8/.92/.95/.6 | overlays |

Texture: `--guilloche` 135° security threads (white .075 dark / ink .07 light) on window bars and card backs only. Atmosphere: WebGL aurora fragment shader (hero + closing canvases; `uLight` uniform; permanent wash floor; pointer-tracked), `body.no-webgl` radial fallback. Consent events fire 600ms seam flashes (tide grant / deny hue).

### Type ramp (Geist + Geist Mono, self-hosted woff2, preloaded)

| Class | Spec | Use |
|---|---|---|
| `.d1` | clamp(40px,7.4vw,80px) · w550 · lh 1.02 · ls −.031em | page statement (one per page) |
| `.d2` | clamp(28,4.6vw,52) · w550 · lh 1.01 · ls −.027em | section headings |
| `.d3` | clamp(22,2.6vw,30) · w500 · lh 1.08 · ls −.022em | card/sub headings |
| `.lead` | clamp(16,1.35vw,18)/1.62 · fg-2 · ≤62ch | page/section lead |
| `.body-copy` | 15/1.62 · muted · ≤52ch | prose |
| `.mono` / `.mono-label` | 12 · / 11.5 ls .16em uppercase meta | data / labels (≤2 live sizes) |

### Space · shape · motion

Container 1200 (narrow 720 statement/editorial) · gutter 24 · `--section-y` 120 → 80 (≤1023) → 56 (≤767) · radii 6/8/12/14, `--r-btn` 10, pill ∞ · easings: outExpo `(.22,1,.36,1)`, standard `(.2,0,0,1)`, spring `(.32,.72,0,1)` (founder ports only) · durations 120/180/320/600/700, max 900 · stagger ≤120 · travel ≤40px.

---

## 3 · Component taxonomy (the library)

Sources: **N** = native (prototype HTML/CSS/JS) · **R** = registry port in `components.html` · **F** = founder set (`components/NN-*` iframes).

### (a) Page chrome
- Fixed nav — **N** — every page. Scrims on scroll, never hides; CTA swaps ghost→acid when the page's primary CTA exits; tide navDot glides.
- Mobile menu overlay — **N** — full-screen scrim, stacked display links, focus-trapped.
- Pill navbar #10 — **F** — optional compact alt for future sub-apps. Not in v1 pages.
- Breadcrumb `c-breadcrumb-14` — **R** — any page deeper than one hop.
- Footer — **N** — mirrors nav + mono provenance line; no socials until accounts exist.
- Command palette ⌘K — **N** — content-heavy pages only (security, docs).

### (b) Statement / hero
- Aurora canvas + `.d1` mask reveal — **N** — home hero + closing only.
- `text-effect` — **R** — word-stagger for statement headings on light pages (about/security).
- `text-loop` — **R** — one rotating word per page max (about: "follows").
- Boot screen — **N** — home only, session-gated.
- Verb marquee (continuous, borderless, draggable, scroll-velocity) — **N** — rhythm reset, home only.

### (c) Product surfaces
- `.window` chrome (guilloché bar, mono title, foot) — **N** — THE product frame for any UI proof.
- Consent-ledger window (scopes + audit) — **N** — hero proof + interactive playground.
- Consent playground (rswitch + live chain) — **N** — `/security` (relocated from home).
- Health card 3D flip + QR lightbox — **N** — patient story. QR tiles hard black-on-white in both themes, W mark centered.
- Rail diagram SVG — **N** — how-it-works (labels stacked above nodes, never on lines).
- `hover-feature-cards` — **R** — capability pairs / modules bento (description-reveal grammar, no icons-in-boxes).
- `blur-glide-menu` — **R** — record/command pickers. `dropdown-menu` #06 — **F** — form persona select.
- `transition-panel` (tabs + carousel) — **R** — surface switchers. `expanding-icon-tabs` — **R** — segmented switchers in window bars.
- `in-view` image grid — **R** — process/about galleries. `tilt` / `spotlight` / `border-trail` — **R** — one per page, hero-adjacent cards only.
- `animated-background` card grid — **R** — feature menus on product pages.

### (d) Data / proof
- Status pills (Live pulsing dot / In flight dashed) — **N** — the only status vocabulary.
- `sliding-number` — **R** — verified counts only (clock/telemetry). Never decorative.
- Tenet grid + pull-quote — **N** — thesis moments. Spec-list, chain rows, scope rows, segmented Allow/Deny — **N** — in-window data.
- Founder set evidence pieces: #09 stat band, #15 proof strip, #19 audit-chain viewer, #16 phase roadmap, #11 queue table, #25 badge set, #36 description list, #38 table sort — **F** — port on adoption.

### (e) Motion primitives
- Reveal primitives `.rv-line/.rv-w/.wipe/.rise` — **N** — all entrances (IO batch, once).
- `magnetic` — **R** — primary CTA only, ≤9px. `glow-effect` — **R** — one hero moment max. `whats-new-glow` — **R** — "new/next" chips. `spotlight-indicator` — **R** — sidebar lists/TOC.

### (f) Forms / inputs
- `.ffield` floating-label inputs — **N** — lead capture (request-demo, contact).
- `focus-input`, input set #29, OTP #30, CNIC mask #02, copy field #26, file upload #31, combobox #45, slider #46, password #44 — **F/R** — as pages demand (OTP only for future patient app).
- Consent scope picker `.rswitch` — **N** — consent UIs. Deny state = `--deny-ink` + `--deny-soft` border, never shake.

### (g) Conversion CTAs
- `.btn-acid` / `.btn-ghost` (± magnetic) — **N** — the default pair. One acid per viewport (nav swaps in when the page's acid exits).
- Contextual: `gradient-underline-button` (text links), `read-more-swap` (card/bio links), `pricing-slide-link` (list→detail), `next-dot-fill` (step begins), `expanding-contact` / `contact-reveal-button` / `contact-details-reveal` (contact moments), `secure-purchase-button` (stateful submit: idle→processing→done), `subscribe-shine` (single-event hero CTA), `whats-new-glow` (release/next chips), `cursor-edge-glow` (featured CTA), `download-ios` (future app), `social-icon-buttons` (footer when accounts exist).

---

## 4 · Page template architecture

`Final-Prototype/_template.html` is the working skeleton. Fixed parts (never re-authored per page):

1. **Head:** `<script src="assets/theme.js"></script>` (pre-paint theme, CSP-safe) → meta (title, description, canonical, theme-color `#0b0d0e`, OG set with page OG image) → favicon links → Geist/GeistMono preloads → `fonts/fonts.css` → token `<style>` (verbatim from prototype).
2. **Chrome:** skip link → fixed nav (logo img single-color, 3–4 links, theme toggle, CTA) → `<main id="main">` → closing-CTA block → footer.
3. **Scaffolding:** `.section` blocks at the 120/80/56 rhythm; `.container` / `.container--narrow`; stamp-free (no BLOCK labels); reveal attrs (`data-masklines`, `data-rise`) on entrances only.
4. **Scripts (tail, all defer):** `vendor/gsap.min.js` → `ScrollTrigger` → `ScrollToPlugin` → `lenis.min.js` → page JS (`assets/wumi.js` pattern: one IIFE file per page extending shared helpers).
5. **Varies per page:** sections, OG image, aurora on/off (max 2 canvases), palette target ids, title/canonical.

Per-page rules: one `.d1` statement; one acid moment; one autonomous loop per viewport; ≤2 shader canvases; every canvas IO-gated + `visibilitychange`-paused.

---

## 5 · Motion grammar (contract)

See §6 of SITE_SPEC for the per-page map. Global rules: entrances are mask wipes + 2px rises (IO batch 90ms, cap 5, fire once); hover is tint/underline/scale ≤1.14; press = scale .98 @120ms; consent events = seam flash + toast (tide grant / deny ink deny); validation deny = ink + soft border, no shake; reduced-motion = 1ms durations, loops once, shader renders one frozen frame, pinned scenes stack, magnetic/tilt/spotlight/text-loop off, sliding-number instant.

---

## 6 · To be built (gap list — components the spec needs that don't exist)

| Priority | Component | Spec |
|---|---|---|
| P1 | **Refusal walkthrough scene** (`/security`) | ~250vh scrub, reversible: request arrives → gate closes → deny ink writes the ledger line. Stacks to static beats under reduced motion. Reuses seam + ledger grammar. |
| P1 | **Acid stats band** (`/security`) | Full-bleed `#c7ff2e` block, ink `#041e23`, 4-col → 2×2: 748 · 40 · 26 · PHI encrypted at rest; sliding-number count-up; provenance suffix on first cell. |
| P1 | **Lab-inbox window** (M8) | New `.window` variant: rows "CBC — Ayesha S. · received 13:58 · [Publish to record]", one "Published · patient notified" tide row. |
| P1 | **Unshipped list** | Mono-label + dashed In-flight pill list (scheduling · billing · messaging · analytics · patient app). |
| P2 | **Record timeline window** (M5) | Dot-and-spine rows for the request-demo "You'll see" tabs. |
| P3 | **Full-page 404** | Mono 404, outline-stroked, "This page isn't in the record." |
| P3 | **Doc/changelog layout** | Blog stays cut until post #1 exists. |
| Deferred | Demo-booking calendar, pricing compare table, dashboard frame variants, sticky TOC rail | Only when the founder adds scheduling/pricing/docs (pricing is banned content today; /security is one scroll; TOC is over-build). |

---

## 7 · Open decisions (founder owns)

1. **Home hero copy** — prototype "The patient decides who sees what. / Denial always wins." vs CONTENT.md "Every clinic, lab, and pharmacy writes to one record the patient *owns*."
2. **CTA label + exit** — prototype "Request access" (mailto) vs CONTENT.md "Request a demo" (→ /request-demo). Spec defaults: routes exist; label stays "Request access" until founder renames.
3. **Stats placement — SETTLED (default):** the verified quartet ships on **/security only**; Home stays clean (prototype ban holds). Founder may later approve a home acid block by amending CONTENT.md. Provenance: one suffix per band — "measured against the repository" covers all four counts.
4. **How-it-works** — keep the built pinned scene (retitle "Three rails, one loop") vs rebuild to the M9 split layout. Default: keep built scene, retitle.
5. **Marquee content** — ledger verbs (built) vs CONTENT.md's eight phrases. Default: verbs.
