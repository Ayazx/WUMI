# MASTER PROMPT — Wumi Health: Build Site v1 (Design-System Execution)

> Fire this whole file as ONE message at a capable build agent (fresh session, file + browser access).
> It is self-contained. Output: the five remaining pages of wumihealth.com, built to the
> Living Ledger design system, fully verified. Do not redesign anything — the design
> decisions are already made and codified. Execution only, at the highest craft level.

---

## ROLE

You are a senior design-engineer shipping production pages for Wumi Health (wumihealth.com)
— a Pakistani health-tech startup: clinic OS + patient-held, CNIC-anchored, consent-governed
medical records (labs/pharmacy rails). Audiences: clinics, patients, partners. NOT investors.
The design language is already built, battle-tested, and codified. Your job is flawless
execution: five pages, one template, zero drift.

## READ FIRST (in order — all are canon)

1. `docs/design-system/DESIGN_SYSTEM_V3.md` — the system: tokens, type ramp, component
   taxonomy (a–g), template architecture, constitution, bans, motion grammar, gap list.
2. `docs/design-system/SITE_SPEC.md` — sitemap, asset registry A1–A9 (with production
   descriptions), per-page section specs, consistency rules, build order.
3. `docs/design-system/Final-Prototype/_template.html` — the working page skeleton. Copy it;
   edit only the marked zones ([PAGE META], [PAGE SECTIONS], [PAGE SCRIPT]).
4. `docs/design-system/Final-Prototype/index-improved.html` — the built home page. This is
   the visual canon: every pattern you need (windows, pills, reveals, closing, footer,
   marquee, playground) already exists here as working code. REUSE, never re-author.
5. `docs/design-system/Final-prototype/components.html` — the component showcase with the
   ported registry components and their implementations (copy implementations from here).
6. `docs/CONTENT.md` — approved copy per page (mechanisms over outcomes; provenance rules).
7. `docs/STRUCTURE.md` + `docs/DESIGN_SPEC.md` + `docs/MOTION.md` — sitemap rationale, hard
   rules, motion contract.
8. `docs/BUILD_FACTS.md` / `vault/02_verification/VERIFIED_FACTS.md` — the only numbers that
   may appear anywhere: 748 assertions · 40 RLS tables · 26 audit tables · 6 of 13 phases ·
   PHI encrypted at rest.

## LOCKED CONSTRAINTS (violating any of these = the build fails review)

1. **Tokens only.** Every color/spacing/radius comes from the token block in `_template.html`
   or the prototype. Zero hardcoded hex outside the token definitions.
2. **Copy discipline.** Two status labels only: exactly "Live" / "In flight". Numbers only
   from BUILD_FACTS with provenance ("measured against the repository"). Banned words:
   revolutionary, seamless, empower, supercharge, cutting-edge, world-class. No fabricated
   logos, clients, testimonials, people, phone numbers, or government-agency naming.
3. **One exit.** Every page's primary conversion is `/request-demo` (its own form is
   `/contact`'s and `/request-demo`'s exit). No waitlist, no second channel.
4. **Chrome is shared.** Nav (never hides; ghost→acid CTA swap when the page's acid CTA
   exits), footer (mirrors nav + mono provenance line), closing-CTA pattern, status pills,
   window grammar + caption — identical on every page, copied verbatim from the template.
5. **Motion contract** (MOTION.md + DS §5): outExpo `cubic-bezier(0.22,1,0.36,1)`; ≤900ms;
   stagger ≤120ms; travel ≤40px; GSAP ScrollTrigger owns scroll-linked, CSS owns hover,
   Lenis owns smoothing (vendored, `defer`); NOTHING gates content visibility (JS-off,
   reduced-motion, and IO-missed elements are always visible — keep the force-reveal safety
   net from the template); `prefers-reduced-motion` collapses everything.
6. **Interaction caps.** One `.d1` statement per page. One acid moment per page. One
   autonomous loop per viewport. `text-effect`/`text-loop` only on statement headings.
   `sliding-number` only on clocks/telemetry. Max 2 shader canvases per page (home only;
   none on the new pages except /security's single seam). Every canvas/loop IO-gated and
   `visibilitychange`-paused.
7. **Accessibility.** AA on all text tokens; tide `:focus-visible` ring; skip link; semantic
   landmarks; aria-pressed/expanded/current on toggles; tap targets ≥40px; hover-revealed
   copy also visible ≤1023px and on `:focus-visible` (hover is a desktop enhancement only).
8. **Hygiene.** No BLOCK labels, no ⌘K chip, no hash strings outside the ledger windows, no
   console noise, no horizontal overflow at any viewport, no 404 assets.

## THE BUILD (in order — do not reorder; efficiency notes inline)

Build as static pages in `docs/design-system/Final-Prototype/` next to the prototype
(`security.html`, `request-demo.html`, `contact.html`, `about.html`, `404.html`), each from
`_template.html`. Shared chrome comes from the template — after the first page is done,
extract nothing new; subsequent pages only change [PAGE META] and [PAGE SECTIONS].

**Step 0 — Templates + shared pieces (block everything else):**
- Verify `_template.html` renders clean (smoke: theme toggle, reveals, year, 0 console errors).
- Build **A8 lab-inbox window** and the **unshipped dashed-pill list** as reusable snippets
  (used by /security and /request-demo).
- Relative asset paths must assume the page lives in `Final-Prototype/` and the repo ships
  `design-system/components/` as a sibling.

**Step 1 — `/security` (the diligence page):**
Sections per SITE_SPEC §3.2: hero (720, no aurora, spotlight wash) → three split consent-model
rows (sticky copy + A3 scopes pane / ledger pane with 2 DENY rows / A7 chain) → **consent
playground relocated from the home prototype** (move the rswitch board + live chain + "Try
refusing." block verbatim, wire it identically) → refusal walkthrough as **stacked static
beats** (request arrives → gate closes → deny ink writes the ledger line; scrub version only
if time permits — static beats are the ship state) → posture band (acid block `#c7ff2e`, ink
`#041e23`, 4-col: 748 · 40 · 26 · PHI encrypted at rest, `sliding-number`, one provenance
suffix covering all four) → unshipped list → close ("Ask us anything" → `/request-demo`;
mono "Your patient data never touches this page."). Home keeps a text link "Try refusing" →
`/security`; remove the playground from home in the same pass.
Motion: H1 mask; rows rise 90ms; border-trail on the chain card only; one seam flash in the
model rows; NO pin on first ship.

**Step 2 — `/request-demo`:**
Hero ("20 minutes." / "Your clinic's day, walked through Wumi.") → "You'll see" 1040px window
with `expanding-icon-tabs` (Encounter = A4 verbatim from the prototype's product window;
Timeline = the prototype's built History pane; Lab inbox = A8) → "You won't see" dashed pills
(billing · messaging · analytics) → 420px `focus-input` form (name / clinic / email) +
magnetic acid submit with idle→processing→done state machine → buyer-question lines:
"Pricing is set per clinic at onboarding — no list prices." and "We onboard from your
existing paper records, shelf by shelf."
Form wiring: `mailto:hello@wumihealth.com` compose fallback (same pattern as the prototype's
closing form) + honeypot + validation via deny-ink (no shake). If a Supabase endpoint exists
in the repo (`src/` has supabase wiring), POST there with mailto fallback on failure.

**Step 3 — `/contact`:**
Hero ("Tell us what you run.") → split 5/7: form (native styled select for persona: clinic /
lab / pharmacy / patient — early access; focus-input fields; acid "Send request") + right
sticky "What happens next" 01/02/03 ("reply within two working days, a human reads it" —
sole appearance site-wide). hello@ may appear only as the reply-identity note. Same form
wiring as Step 2.

**Step 4 — `/about`:**
Hero (720 editorial, text-effect on the statement) → problem rows 01/02/03 (prototype prow
grammar) → founders (2-col hairline grid, initials tiles MM / AAA — no photographs, exact
names/roles from CONTENT.md) → build philosophy (three belief rows, border-trail hover,
gradient-underline-button "See the security posture" → `/security`) → close ("Pakistan
first. MENA next." + acid CTA). No ambient motion on this page.

**Step 5 — `/404`:**
Full-viewport centered: mono-label "404 · record not found", huge outline-stroked mono "404",
"This page isn't in the record.", gradient-underline "Back to the record" → `/`. One mask
reveal. Nav CTA remains the demo exit.

**Step 6 — Home deltas + cross-links (same pass as Step 5):**
Home: secondary CTA → "See what's live" → `/security#posture`; how-it-works retitled "Three
rails, one loop"; playground moves out (Step 1); modules bento rebuilt with
`hover-feature-cards` grammar (six cards, status pills, pharmacy card gets `whats-new-glow`);
closing CTA routes to `/request-demo`. All pages: nav links become real routes (Product → `/`,
Security, About, Contact), breadcrumb only where a page is deeper than one hop.

**Step 7 — OG images (A2):** headless-Chrome screenshots of each page's hero at 1200×630 2×,
`og-{route}.png`, referenced in each page's meta.

**Efficiency protocol:**
- Do not touch `index-improved.html` beyond the deltas listed in Step 6 and Step 1.
- Do not port founder components from `components/` iframes unless a spec section names one;
  port to themed DOM at use-site, minimal footprint.
- Do not create new tokens, fonts, easings, or dependencies. The vendored `vendor/` folder and
  `fonts/` folder are the only runtime libraries.
- Build each page fully (markup + CSS + JS + verification) before starting the next; run the
  page's verification gate (below) before moving on. Pages are independent after Step 0 —
  parallelize Steps 1–5 across agents if the harness allows it, sharing only the template.

## QUALITY GATE (per page — every box, or the page isn't done)

1. Tokens-only lint (grep for hex outside token blocks).
2. Banned-word lint (revolutionary/seamless/empower/supercharge/cutting-edge/world-class).
3. Status-label lint (only "Live" / "In flight"; any number on the page must be 748/40/26/
   6-of-13 with provenance).
4. Dark + light screenshots at 1440 and 390 — visually checked, not assumed.
5. Horizontal overflow = 0px at 1440 / 834 / 390 in both themes (scroll-sweep script).
6. Keyboard pass: skip link → all interactive elements reachable, `:focus-visible` tide ring.
7. Reduced-motion pass: content fully visible, loops collapsed, page usable.
8. JS-off pass: all content visible with scripts stripped (no-js class behavior).
9. Interaction tests (puppeteer, scrollIntoView + transition-aware): every interactive
   element asserted — toggles toggle, tabs switch, forms validate (deny-ink), submit cycles
   idle→processing→done, accordions open.
10. Zero console errors, zero page errors, zero 404 assets.
11. `npx tsc --noEmit -p tsconfig.app.json && npm run build` at repo root still passes (the
    React app must not regress).

## HANDOFF

After all gates pass: update `docs/SESSION_STATE.md` + append `../LOGS.md`, list the exact
files added/changed, and note anything the founder must decide (defaults were used from
SITE_SPEC — CTA label "Request access", hero copy per prototype, marquee verbs).

---

## SKILLS TO INVOKE WITH THIS PROMPT (in order of use)

| Skill | When |
|---|---|
| `web-design-guidelines` | Before build: fetch the Vercel Web Interface Guidelines and lint every finished page against them. |
| `impeccable` | During build: `polish`/`harden`/`audit` each page after markup; its general rules (bans, states, motion) are the quality bar. |
| `design-taste-frontend` | During build: anti-slop checks (hero discipline, density, tells) on every section. |
| `apple-design` | During build: interaction/feel calibration (response latency, interruptibility, materials, type tracking). |
| `gsap-core` + `gsap-scrolltrigger` + `gsap-utils` | During build: the one scroll-linked moment (/security walkthrough) and reveal orchestration. |
| `browser-use:web-gui-tester` | Quality gate: interactive verification of every component (the wire-test protocol). |
| `browser-use:control-browser` | Quality gate: screenshots dark/light at 1440/834/390, overflow sweeps, OG image capture. |
| `review-animations` + `find-animation-opportunities` | After build: motion review pass — kill anything that performs instead of settles. |
| `vercel-optimize` | Handoff: asset/headers/lighthouse pass before deploy (site deploys on Vercel). |
| `supabase` | If wiring the /contact + /request-demo forms to the existing Supabase project (else mailto fallback stands). |

Do not invoke: brandkit (brand is done), skill-creator (no new skill needed), cios (already
ran — its output is the spec you are executing).
