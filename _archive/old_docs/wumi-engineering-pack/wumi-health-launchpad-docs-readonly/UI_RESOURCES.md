# UI Resource Catalog — v2 full sweep

Every resource the owner has cited. Verdicts: **DEP** installed, **PORT** pattern hand-ported into `src/` (zero dep), **REF** used for inspiration/spec-checks, **SKIP** deliberately not used (reason given). Nothing silently dropped.

## Motion / interaction engines
| Resource | Verdict | Where |
|---|---|---|
| GSAP (+ScrollTrigger) | DEP | upcoming motion pass — scroll choreography (see docs/MOTION.md) |
| Lenis (smooth scroll) | DEP | butter scroll — Linear/Aceternity scroll feel |
| motion-primitives.com | PORT (done) | word-blur reveals → BlurText |
| reactbits.dev | PORT (done) | BlurText, counters, text reveals |
| magicui.design (Magic UI) | PORT (done) | BlurFade, BorderBeam, ticker lineage |
| motion.dev / anime.js | SKIP | Motion lib + GSAP + Lenis = three runtimes; two run (GSAP owns scroll, CSS owns hover) |
| kinetics.colorion.co | PORT | spring-style easing values cross-checked (we stay outExpo) |
| animatedbuttons.colorion.co | PORT (done) | btn-shine specular sweep, press state |
| transitions.dev | PORT (done) | hover transition inventory (nudge/tumble/shine) |
| fancycomponents.dev | REF | deliberately unused for now (weird = wrong for clinical trust) |
| FeralUI (physics React) | SKIP | spring physics conflicts with ease-out contract |
| orbs/gooey/beam/metal (jakubantalik) | REF | orb = ambient "AI thinking" motif — reserved for a future AI-scribe page; beam pattern already ported as BorderBeam; gooey/metal rejected for register |

## Component libraries / blocks
| Resource | Verdict | Where |
|---|---|---|
| ui.shadcn.com (shadcn/ui) | IN USE | base primitives |
| 21st.dev | REF | block anatomy |
| shadcnstudio.com (800+ blocks) | REF | block anatomy |
| reui.io/components | REF | table/grid patterns for DashboardPreview |
| coss.com/ui (Cal.com) | REF | production design-system discipline; verified our state/rules coverage |
| watermark: watermelon.sh | REF | minimal fast ethos |
| Kibo UI / Skiper UI / Rare UI / Canvas UI / BEUI / beautifului.dev | REF | exotic component taxonomies (kanban, kanban-canvas); not installed (foreign aesthetics) |
| collectui.com / cuedesign.space | REF | pattern recognititon reference |
| component.gallery (95 systems) | REF | state-check vs 95 systems |
| ui.aceternity.com | PORT (done) + REF | border beam, grid bg, spotlights, pointer-glow card |
| pro.ui-layouts.com | REF | full-layout anatomy |

## Motion script / copy
| Resource | Verdict | Notes |
|---|---|---|
| (creative-director agent) | OUTPUT | docs/MOTION.md — choreography + motion copy |

## Tokens / type / measure
| Resource | Verdict | Notes |
|---|---|---|
| utopia.fyi | PORT (done) | fluid clamps live in tokens |
| open-props.style | REF | easing/shadow cross-check |
| designsystemchecklist.com | REF | spec completeness gate (drove DESIGN_SYSTEM.md sections) |
| designsystems.one | REF | downloadable design.md convention |
| interfaces.rauno.me | PORT (done) | interaction checklist (press, nudge, focus ring states) |
| bg.ibelick.com | PORT (done) | noise grain overlay |
| component.gallery | REF | see above |
| number-flow.barvian.me | DEP (done) | @number-flow/react on stats |
| bestfreefonts.com | REF | catalog reference when display font is revisited |

## System-playbooks / skills (skills.sh + ui-skills)
| Resource | Verdict | Notes |
|---|---|---|
| ui-skills.com (playbooks) | REF | audit playbook conventions folded into this catalog + spec |
| impeccable | RUNNING | loaded skill; ban list enforced (gradient text, eyebrows, icon-boxes) |
| stop-slop | PORT | its ban list == our design-system anti-patterns section |
| taste / ui-ux-pro-max | REF | token/psych vocabulary (we keep our own) |
| design.md (google-labs-code) | REF | our DESIGN_SYSTEM.md follows its structure |
| awesome-design-md | REF | same |
| voiceprint / humanizer / answer-first | REF | copy QA references for later content passes |
| frontend-slides | SKIP | slides tooling, not site |
| diagram-design / understand-anything / archify / i-have-adhd / hallmark | SKIP | unrelated domains |

## Not in scope (explicit skips)
| Resource | Reason |
|---|---|
| Mantine, Preline, DaisyUI, chakra/mui-family | Foreign design systems — would dismantle the token layer |
| ThreeUI, particles/casberry, canvas-heavy 3D | Costume registers for a clinical infra product |
| invoicegenerator.io, iconcreator.dev, findergit.app, lottiefiles, iconsax, fontawesome, React Icons | Offline tools or wrong icon system (Lucide is ours) |
| vibeprompts.dev | Prompt templates; we have DESIGN_SPEC.md |
| x-api, social-publisher | distribution tooling, not design |

## Rules this catalog enforces
1. Patterns port; dependencies don't (except GSAP + Lenis + number-flow, argued-for).
2. Every PORT lands in `src/components/magic/` or `src/index.css` with a comment naming its origin.
3. No foreign design system enters the codebase.
