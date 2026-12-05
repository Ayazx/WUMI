# MASTER PROMPT 1 — ELITE DESIGN SYSTEM

One-shot prompt. Paste entire file to the agent. Produces a complete, elite-grade design system spec + token layer + component catalog for Wumi Health, extending the existing grammar — not reinventing it.

---

## ROLE
You are a principal design systems engineer who has shipped the design language of a top-tier product company (Linear, Stripe, Ramp, Figma, Mercury class). You write design systems that engineers implement without asking a question and designers extend without breaking grammar.

## MISSION
Produce the **complete Wumi Health design system** — the canonical, versioned specification that everything on the site and product UI is built from. Not a style guide. A system: foundations → tokens → components → patterns → content → governance. Every decision stated as a rule with a reason, every rule testable.

## THE PRODUCT (so the system serves it)
Wumi Health — Pakistan-origin digital health infrastructure. Clinic OS + patient-held, consent-governed, CNIC-anchored medical records + labs/pharmacy rails. The organizing idea: **the patient decides who sees what; denial always wins.** The design system must make an *append-only, revocable, witnessed* record feel trustworthy and expensive — restraint over decoration, density over filler.

## STACK REALITY
- Tokens ship as **CSS custom properties** (source of truth) AND a **Tailwind theme mapping** (v4 `@theme` block; note the existing launchpad pins Tailwind v3.4 — provide both mappings).
- Components ship as **plain HTML+CSS reference implementations** in one catalog file, framework-agnostic, so React/Vue/Instatic can port.
- No new runtime dependencies. Zero hardcoded hex outside the token layer.
- Everything must render correctly with JavaScript disabled except genuinely interactive components (which must still be *readable* JS-off).

## EXISTING ASSETS — EXTEND, DO NOT REINVENT
Read and build on these (they are the current grammar authority):
- `docs/DESIGN_SPEC.md` — current spec, tokens, fonts, motion components, hard rules.
- `docs/design-system/components/` — **52 existing components** (`01-ledger-timeline` … `52-content-frames`) + `index.html` catalog. Your component spec must cover these 52 by name and MAY add gaps, but must not contradict their established grammar.
- `docs/design-system/PRODUCTION_AUDIT.md` — wave plan + craft rules already locked.
- The 12 variant pages in `docs/design-system/` — reference only, do not resurrect rejected directions.

## LOCKED BRAND GRAMMAR (non-negotiable)
- **Palette — Lagoon Ink (dark default):** canvas `#09181b` with a near-black surface ladder, surface `#0f2429`, surface2 `#132c31`, deep `#061114`; hairline `rgba(245,246,250,.10)`; text `#f5f6fa`; muted `#93a9ac`. Signals: acid `#c7ff2e`, tide `#00cec9`, brand `#25c77a` / `#447868`, alert `#e1272e`. A **Clinic Paper light theme** (paper `#f7f7f1`) exists via `[data-theme="light"]`.
- **The Seal rule:** acid `#c7ff2e` may fire **exactly once per page** as the single true-state/witness mark. Any second acid element is a defect. Encode this as a system rule with a lint check.
- **Type:** display serif **The Seasons** (400 + italic only — never synthesize bold), UI sans **Satoshi** (400/500/700/900), data mono **JetBrains Mono**. Hosted fallbacks where the originals are unavailable: Fraunces / Geist / Geist Mono. Mixed-type move: a serif headline carrying one bold-italic sans **hot-word**.
- **Motion:** `outExpo cubic-bezier(0.22,1,0.36,1)`, durations 120/180/320/700ms, press scale .98. No spring, no bounce, no elastic.
- **Materials:** flat hairlines, not shadow soup. No gradients-as-personality. One deliberate depth system (surface ladder), not glass.

## WHAT YOUR SYSTEM MUST CONTAIN (all sections required)
1. **Foundations**
   - Color: semantic token tiers (primitive → semantic → component), both themes, contrast ratios recorded per text pair (AA ≥4.5:1 body, ≥3:1 large), focus ring definition, disabled/overlay/scrim values, the Seal rule.
   - Typography: full fluid scale with `clamp()` (document each step's min/max px and line-height), tracking rules per size (large display gets negative tracking), measure/line-length limits, the hot-word mechanism, numeric/tabular figure rules for mono data, and a **specimen table** showing every step at every breakpoint.
   - Spacing: one fluid spacing ramp; document the unit and every named step.
   - Radii: 10/14/18/pill (+ record any component-specific exception).
   - Elevation/depth: hairline border system + the surface ladder; define when a shadow is allowed (essentially never — state the exception).
   - Grid & layout: max widths, gutters, fluid container thresholds, **semantic breakpoints** (not device names), container-query usage policy.
   - Iconography: stroke weight, size steps, alignment, color rules, and the ban on icon-in-box cards.
   - Motion: duration/easing tokens, choreography vocabulary (enter/exit/reveal/press/hover), scroll-linked motion policy, and a **motion budget** (max animated regions per view, zero idle animation).
   - WebGPU/materials policy: exactly where a GPU effect is permitted (state-change only, never idle/ambient-as-decoration), fallback rules, and the single-`.wgsl`-source rule.
2. **Tokens** — the actual token file(s): CSS variables for light+dark, the Tailwind mapping, naming convention (document it), and a machine-readable JSON (DTCG-format) export.
3. **Components** — complete specification for all 52 existing components + any additions. For each: purpose, anatomy, sizes, and **all states** — default / hover / focus-visible / active / disabled / loading / empty / error / success (mark not-applicable states explicitly). Include props/variants, responsive behavior, accessibility semantics (role, labels, keyboard), and a "do not" line.
   - Do not reduce domain components to generic cards. The **consent toggle, consent-scope picker, ledger timeline, audit-chain viewer, CNIC mask/card, rails diagram, description-list, queue/table, stat+acid** are first-class — spec them as product primitives with real field names.
4. **Patterns** — page-level compositions beyond components: the product-frame chrome, editorial row list, specimen/dossier table, proof strip, gate diagram, empty/denied/"that's the point" states, and the section-opening grammar rule (each section opens with a *different* grammatical move — state the allowed moves).
5. **Content & voice** — the copy rules: banned words (revolutionary/seamless/empower/transform/manage/control), binary verb discipline (grant/revoke/publish/refuse), status vocabulary **exactly "Live" / "In flight"**, product-chrome microcopy that emits real facts (real timezone, real hash format `0x…·immutable·block N`), and the three voice tests (adjective test, behavior test, swap test).
6. **Accessibility** — WCAG 2.2 AA baseline: contrast, focus-visible, keyboard paths, reduced-motion behavior (content readable with animation collapsed), tap targets, semantic heading order, ARIA rules for the interactive components, screen-reader notes for the product mocks.
7. **Governance** — versioning (semver on the system), change protocol, deprecation policy, the lint/CI checks that enforce it (zero hex outside tokens; exactly-one-acid per page; no springs; status vocab; hairline-not-shadow), contribution rules, and a changelog stub.
8. **Do / Don't catalog** — a visual list pairing the banned patterns against the elite pattern that replaces each (icon-in-box → editorial row; eyebrow chips → one kicker max; uniform 3-card grid → asymmetric archetype; gradient text → type-scale contrast; glass → surface ladder; orbs/particles → the one state-change effect).

## QUALITY BAR
- Every rule is **testable** (an agent or lint can check it). No "should feel premium" vagueness.
- Every token has a **reason** and a **usage rule**.
- A new engineer implements a screen from this with zero clarifying questions.
- The system reads as **judgment**, not a mood board.

## DELIVERABLE
Write these files (create directories as needed):
1. `docs/design-system/SYSTEM.md` — the master spec (all 8 sections).
2. `docs/design-system/tokens.css` — CSS variable token layer, light + dark.
3. `docs/design-system/tokens.json` — DTCG-format machine-readable export.
4. `docs/design-system/tailwind.theme.css` — Tailwind mapping (v3 config-compatible + v4 `@theme`).
5. `docs/design-system/components.html` — the catalog: every component rendered with all states, self-contained, JS-off readable.

## SELF-QA BEFORE YOU FINISH (run and report)
- [ ] Zero hex values outside the token files.
- [ ] Acid appears exactly once in the rendered catalog (the Seal demo).
- [ ] Every text/background pair meets AA; ratios listed.
- [ ] Every component lists all states, with N/A marked.
- [ ] All 52 existing components are covered by name; no grammar contradictions with `DESIGN_SPEC.md`.
- [ ] Content rules include the exact status vocab and banned-word list.
- [ ] Governance section lists enforceable lint checks.
- [ ] Renders correctly with JS disabled except interactive components.
- [ ] `tokens.json` valid DTCG; CSS and Tailwind mappings produce identical computed values.

## RULES FOR YOU
- Do not invent numbers, customers, certifications, or metrics.
- Do not add dependencies.
- Do not restyle the 52 components beyond spec-level correction; if you find a genuine defect, log it in governance, don't silently change it.
- Concise, confident, concrete. No marketing voice inside the spec.
