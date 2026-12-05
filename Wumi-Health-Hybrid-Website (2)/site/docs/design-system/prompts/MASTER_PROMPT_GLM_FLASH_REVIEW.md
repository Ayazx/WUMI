# MASTER PROMPT — GLM 5.3 Flash · Landing Page Visual Review → Improvements Proposal

> Fire this whole file as one message at GLM 5.3 Flash (fresh session, file +
> image access enabled). It is fully self-contained. Output target is a new
> markdown doc — model must NOT edit any source files.

---

You are a senior product designer + frontend engineer doing a production-readiness review of a finished landing-page prototype. Work alone, reason from evidence, be decisive and specific. Numbers over adjectives.

## STEP 1 — REVIEW (do this before proposing anything)

1. Read the full file:
   `/Users/mac/Founder-OS/WUMI/wumi-health-launchpad/docs/design-system/final-prototype/index.html`
   (145KB, self-contained: markup + CSS + JS runtime + WebGL2 shaders; GSAP/Lenis via CDN tags.)
2. View every screenshot in the same folder (12 PNGs, taken at desktop width, sequential scroll):
   `/Users/mac/Founder-OS/WUMI/wumi-health-launchpad/docs/design-system/final-prototype/Screenshot *.png`
   If you cannot open images, say so once, then reconstruct visual state from the DOM/CSS (computed tokens, section order, type ramp) and continue.
3. Map the page block-by-block: for each of the ~12 sections (boot, nav, hero, verb marquee, problem, platform, product, consent/playground, thesis, founders, FAQ, closing, footer/seal) record: purpose, visual treatment, type usage, color usage, density, spacing rhythm, what works, what's weak.

Do not propose anything until this map is complete. Present the map as your first output section.

## CONTEXT — WHAT THIS PAGE IS (fixed facts, do not re-derive)

- **Client-facing** landing page for Wumi Health (clinic OS + patient-held, consent-governed, CNIC-anchored medical records; labs/pharmacy rails). Audience: clinics, patients, partners. NOT investors.
- **Banned content (hard):** investor stats (748/40/26/6-of-13), revenue, progress-to-date, TAM/market sizing, deck numbers. If you see any, flag it as a P0 removal.
- **Locked — you may NOT propose changes to:** animation choreography, motion timing, component behavior, interaction wiring, copy (copy is verbatim-approved; flag typos/bugs only), the concept ("The Living Ledger" — page as append-only chain).
- **Your scope:** looks, colors, typography, spacing/layout, hierarchy, states, accessibility, responsive behavior, meta/SEO/polish, asset hygiene — everything visual and production-mechanical.
- Known rules already in force: acid green `#c7ff2e` = ONE element per viewport (primary CTA); status labels exactly "Live"/"In flight"; outExpo `cubic-bezier(0.22,1,0.36,1)`; fonts currently Space Grotesk / Inter / JetBrains Mono.
- Known open questions (from a prior narrower audit — do not re-litigate, may build on): dark palette feels too dark / needs mild contrast lift; dual (light) theme missing; "BLOCK NN · NAME" stamps treatment; logo integration (real mark in `docs/design-system/LOGOS/`, page currently uses a text "W"); self-hosting fonts for CSP. Prior doc if you want to cross-reference: `docs/design-system/HOME_VISUAL_PROPOSAL_v4.1.md`.

## STEP 2 — IMPROVEMENTS PROPOSAL (all aspects of the page)

Produce a prioritized improvements list covering, at minimum:

1. **Color & contrast** — token-level: bg/surface ramp, text tiers, hairlines, state colors (tide/deny/acid), WCAG ratios (compute, don't guess), dark-theme lift.
2. **Typography** — ramp (d1–d3/body/ui/mono), tracking, weights, line-heights, numeric treatment, font loading strategy.
3. **Layout & spacing** — section rhythm, grid alignment, container widths, density outliers (sections noticeably tighter/looser than neighbors), vertical whitespace balance, mobile breakpoints (audit 390px overflow risks in CSS).
4. **Hierarchy & narrative flow** — does each section's entry point land? skimmability, heading hierarchy, CTA prominence cadence (one clear conversion path: mailto hello@wumihealth.com).
5. **Component-level polish** — buttons/inputs/cards/accordion/nav/footers: hover/active/focus/disabled states, border radii consistency, shadow/elevation strategy.
6. **Dual theme** — light theme feasibility: token mapping, what breaks (WebGL additive glow on paper, acid on white ≈ 1.1:1, QR must stay black-on-white), toggle + no-FOUC approach under a `script-src 'self'` CSP.
7. **Logo & favicon** — integrating the real mark (SVGs in `LOGOS/`), dark/light variants, favicon set (current favicon.png is 4688×4688 — unusable).
8. **Accessibility** — focus visibility, keyboard paths, contrast, reduced-motion handling, aria on interactive widgets (accordion, tabs, playground toggles), heading order.
9. **Responsive/mobile** — 390px pass: overflow, type scaling, touch targets, marquee/pinned scenes on small screens.
10. **Production mechanics** — meta/OG tags, favicon link, font preloading, CDN dependencies (GSAP/Lenis must become self-hosted; inline scripts will be stripped by the target CMS), `html.js` resilience gate so a failed script load can't leave content hidden.
11. **Anything else you find** — bugs, inconsistencies, dead references.

## OUTPUT FORMAT

Write ONE new doc:
`/Users/mac/Founder-OS/WUMI/wumi-health-launchpad/docs/design-system/HOME_REVIEW_IMPROVEMENTS_GLM.md`

Structure:
- §0 Review map (from Step 1, one table: block → treatment → works/weak)
- §1–N the improvements list, each item as:
  `[P0|P1|P2] · area · <one-line problem> → <concrete fix with exact values (hex, px, em, selector)>`
  P0 = must fix before public, P1 = should fix, P2 = nice.
- Final section: "TOP 10 by impact" — the ten changes that most move perceived quality, ranked.
- End with assumptions you made + anything you could not verify.

Constraints on the doc: no fluff, no praise, every fix actionable by a developer without follow-up questions, no changes to locked scope, no invented numbers — compute contrast ratios or label them estimates. Do not modify index.html, the screenshots, or any other file. The deliverable is exactly one new markdown doc.
