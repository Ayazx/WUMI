# 2026-09-11 — Wumi site: "sexiest site ever" design direction (CIOS brainstorm)

Source: CIOS room (visual/motion specialist, brand/voice specialist, vgpu/WebGPU
specialist, adversarial critic), run 2026-09-11. Inputs: `DESIGN_SPEC.md`,
52-component library, user taste profile, approved Linear-grammar mock structure
(liked but "vvvv basic"), user directive to use vgpu for shaders/gradients/3D.

## Single idea
**Quiet ownership.** The reader finishes believing their medical story has a lock
only they hold, and that Wumi makes access boring, logged, and refusable.

## The unfailable bar (critic)
Render the consent-ledger hero so a skeptical security engineer believes it is a
screenshot of real software, and an investor believes it is the whole company.
**If one static frame is credible with JS off, the site cannot fail.**

## Decided — signature moves
1. **The ledger writes itself (hero).** Real Clinic-OS + consent-ledger UI.
   Toggling a scope precipitates a hashed ledger block; revoking severs
   downstream access nodes. Causality, not decoration. DOM/CSS — no shader hero.
2. **The Seal.** Acid `#c7ff2e` fires exactly once per page — the single live
   witness mark. A second acid element is a defect.
3. **Security print, not fluid.** Ambient texture = deterministic guilloché /
   interference line-families at ≤8% opacity, **static** (no parallax, no
   realtime shader; prefer pre-rendered image). Fluid/fbm = rejected.
4. **One WebGPU effect total.** A consent-gate energy seam inside the product
   frame, emanating only on toggle/revoke (~600ms, decaying). Zero idle motion.
   No-WebGPU → CSS border transition, never blank. One `.wgsl` source, two
   consumptions (Vite `?raw` import + single-file inline).
5. **Scroll = reading the chain.** Pinned ledger section scrubbed by scroll;
   rows enter by mask-wipe (clip-path, outExpo), not fade-up cascades.
6. **Editorial asymmetry** replaces section stacks: 7/5 splits, hairline
   index-rail nav, full-bleed mono specimen tables, marginalia, one giant serif
   line vs dense mono. No two adjacent sections share a skeleton.
7. **Expensive micro-interactions:** consent detent 240ms outExpo + re-seal
   flash; inline mono copy toasts (`copied · block 4f2a`), never modals; <3°
   CNIC tilt (no spring); one scan-line on reveal; underline draw L→R.

## Decided — motion budget (anti-"more")
Max 1 shader · max 2 animated regions per viewport · zero idle animation ·
delete one gesture per section · reduced-motion collapses everything with
content still readable.

## Decided — copy/voice
- Section-opening grammar rotates per section (declarative / bare counts /
  mechanism / verb-pair / spec-label / belief / credential / instruction).
- Hero: **"The patient decides who sees what. Denial always wins."**
- Closing: ONE primary path — `Run one clinic on Wumi.` Investor proof is a
  quiet footer link, not a forked CTA (critic won this over a two-door close).
- Problem register: cold declarative by default; agent may use at most one
  restrained question, judged by the three voice tests.
- Binary verbs (grant/revoke/publish/refuse); vocab locked for
  consent/ledger/gate; product chrome emits real facts (real PKT timestamps,
  `0x…·immutable·block N`).
- Status vocabulary exactly **"Live" / "In flight."** No fabricated anything.

## Critic's five slop risks (preventions baked into the prompt)
self-tracing SVG diagram → static engraved + one live node; parallax-on-texture
→ static; idle-pulsing shader → state-change only; accusatory copy → cold
declarative; split CTA → single primary path.

## Deliverables produced
- `prompts/MASTER_PROMPT_DESIGN_SYSTEM.md` — one-shot prompt for the full elite
  design system (spec + tokens + 52-component catalog + governance).
- `prompts/MASTER_PROMPT_HOME_PAGE.md` — one-shot prompt for the home page
  carrying every decision above.
