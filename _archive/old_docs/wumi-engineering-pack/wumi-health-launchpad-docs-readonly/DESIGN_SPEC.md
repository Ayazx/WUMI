# Wumi Health — Design Spec (agents: read this fully before editing)

## Mission
Killer premium site for a Pakistani health-tech startup (clinic OS + patient-owned
CNIC-anchored records). Current state rated 4/10: flat, timid, amateur navbar.
Target: 10/10 — confident, bold, alive. NOT AI slop.

## The system (already built — USE IT, don't reinvent)
Token layer in `src/index.css`. Never hardcode hex — use vars.

### Color tokens
- Dark (default): canvas `--canvas` (#082d34), band `--band`, deep `--deep`,
  surface `--surface`/`--surface2`, text `--text` (#e7fff2), muted `--text-muted`
- Light theme via `[data-theme="light"]` (paper #f7f7f1, cream band)
- Signal: `--color-brand-core` (#c7ff2e acid), `--color-brand-300` (#a7e302),
  `--color-brand-500` (#25c77a), `--color-brand-700` (#447868)
- `--signal-tide` (#00cec9), `--signal-info` (#0984e3), `--signal-alert` (#e1272e)
- CTA gradient `--grad` (acid→tide) with ink `--grad-ink`; accent text `--grad-text`
- `.acid-block` = drenched acid surface (bg acid gradient, ink #041e23 text) —
  THE high-contrast moment. Use for the stats section.

### Fonts
- Display serif: 'The Seasons' (400 + italic only — never fake-bold it)
- Body/UI sans: 'Satoshi' (400/500/700/900 available)
- Data mono: 'JetBrains Mono'
- Mixed-type move: `.hot-word` class = Satoshi 800 italic inside serif headlines
  (editorial contrast: serif sentence + bold italic sans emphasis word)
- Weight discipline: body 400/500, h3 600, kickers/labels mono 500-600,
  UI bold 700. Serif display stays 400 — size and the hot-word carry contrast.

### Motion components (in `src/components/magic/`, zero-dep — USE THESE)
- `<BlurText as="h2" accentWord="patient">` — per-word blur+rise on scroll-in
- `<BlurFade delay={n}>` — blur reveal wrapper (bumped intensity)
- `<Magnetic strength={9}>` — cursor-leaning wrapper for primary CTAs
- `<Tilt max={2.5}>` — 3D pointer tilt wrapper
- `<Marquee items={[...]}>` — infinite ticker, pauses on hover
- `<ScrollProgress/>` — top rail; `<NumberFlow/>` (@number-flow/react) for stats
- CSS: `.reveal-line` (line mask — FIXED for descenders, has headroom padding),
  `.accent-word` (hover skew+glow), `.hot-word`, `.acid-block`, `.grain`,
  `.spotlight`, `.bg-grid`, `.ember-card`, `.link-slide`, `.icon-nudge`,
  `.press`, `.btn-shine`, `.nav-shell`/`.nav-pill`/`.nav-pill--scrolled`/
  `.nav-link`/`.nav-link--active` (floating pill navbar classes)
- Easing: `var(--easing)` (outExpo). Durations 120-700ms. NO bounce/elastic.

### Hard rules
1. No new dependencies. No libraries not already in package.json.
2. Tokens only — zero hardcoded hex in components (ink-on-acid uses #041e23
   via the .acid-block class, acceptable).
3. Reduced-motion: global block handles it — never gate content visibility on
   animation-only paths; content must be readable with animations collapsed.
4. Accessibility: aria-labels on icon buttons, contrast AA (muted text ≥4.5:1),
   focus-visible via global ring, semantic headings.
5. Honest copy only. Real facts: 6/13 build phases, 40 tables RLS, 748 security
   assertions, 26 audit tables, CNIC-anchored records, consent-governed (patient
   decides), labs publish to record, pharmacy fail-closed interaction checker,
   Pakistan-first MENA-next, pre-seed, founded by physician + Ph.D. CS.
   No fabricated logos/metrics/testimonials.
6. Tone: concise, confident, concrete. No "revolutionary", no "seamless",
   no "empower". Short sentences. Specific over grand.
7. Mobile: no horizontal overflow, tap targets ≥40px, nav usable.
8. Every heading gets an effect (BlurText or reveal-line). Every section has a
   distinct grammar. One kicker maximum per page.
