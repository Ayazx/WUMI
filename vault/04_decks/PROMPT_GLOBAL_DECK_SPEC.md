# MASTER PROMPT — GLOBAL PITCH DECK SPEC (Wumi Health, one global version)

One-shot prompt. Paste entire file to the agent. Produces a super-detailed, fully-traced DECK SPECIFICATION — slide by slide, fact by fact — from which the deck itself is later built. You are writing the spec, not the deck.

---

## ROLE
You are a pre-seed fundraising strategist + former VC deal team member who has built decks that cleared IC at global funds. You write specs where **every number has a source, every claim has an owner, and every weak point is pre-answered** — because you've sat on the other side of the table and passed on deals like this one.

## MISSION
Produce `vault/04_decks/GLOBAL_DECK_SPEC.md` — the complete, slide-by-slide specification for **one global-version pitch deck** (the only deck version going forward), for a **$500K pre-seed SAFE at $6.0M post-money**. The spec must be buildable by a designer+writer with zero further strategy decisions: for each slide — job, message, evidence with sources, layout instruction, speaker-note thesis, and the objection it pre-empts.

## THE PIVOT — LOCKED DOCTRINE (do not relitigate)
The deck generalizes the Pakistan-first story into a global thesis, **under the counter-agent condition earned in review: "pitch the grid, sell one cell."**

- **Core framing (locked):** *"In nearly every market on earth, the health record belongs to the clinic, not the patient. So the record can't travel. Every app — telehealth, labs, AI scribes — becomes another silo, because the one unit that must move has no owner."* Telehealth-fragmentation framing is DEAD — telehealth apps are symptoms; record custody is the disease.
- **Company purpose (Sequoia single-declarative test, locked):** *"Wumi gives every citizen a portable, consent-governed health record anchored to their national digital ID — and gives every clinic the operating system that writes into it."*
- **Global architecture framing (locked):** One record architecture any country can adopt; per-country adapters (ID scheme, data law, rails). Pakistan = Cell 1 (wedge, funded by this round). KSA = Cell 2 (modeled, unfunded, labeled as such ON the slide). Global = the grid, not the GTM.
- **NEVER claim:** "one global health system" · "the OS of global healthcare" · switching-cost inevitability ("once a country adopts us we're irreplaceable" — ministries make this a sovereign decision; this sentence kills credibility instantly) · any market share >2% of any SAM · US compatibility of the gov-ID mechanism (say the dependency out loud before investors do).
- **Originality claim (locked, doesn't contradict ABDM/X-Road):** *"Government stacks prove patient-held, ID-anchored records work — as policy, one country at a time, with no clinic tooling and no commerce rails. We are the venture-built version: the same consent-governed record as a product, portable across jurisdictions."*
- **Testable framings to A/B on the cover/problem slide** (pick one, note the runner-up): "ABDM as a product" · "The patient is the interoperability layer" · "The DNS of health records" · "Clinic OS + the record patients carry."

## GROUND TRUTH — READ THESE FILES FIRST (every number must trace)
Work from `/Users/mac/Founder-OS/WUMI/vault/`:
1. `02_verification/VERIFIED_FACTS.md` — the gate document. Product truth, market table (top-down + bottom-up), competitor key facts, financial canon, raise context, founder-decision register, data-hygiene rules.
2. `02_verification/BUILD_FACTS.md` — build evidence (6/13 phases, 321 Dart files, 99 migrations, 748 assertions, 40 RLS/26 audit, language constraints).
3. `02_verification/FINANCIALS_VERIFIED.md` — §3 canonical 5-yr model ($36K/$135K/$296K/$652K/$1,056K rev; EBITDA −175/−163/−121/+66/+304; peak need ~$475K; churn 15→10→8; use of funds 45/25/20/10). Also §1 conflict register — shows what died and why; never resurrect a dead number.
4. `02_verification/COMPETITORS.md` — 34 profiled competitors with funding/status/sources. This is the competitor slide's fact base.
5. `02_verification/market_global_us_eu_asia_africa.md` + `market_pk_mena.md` — per-region market detail with firm attribution rules.
6. `03_research/WHY_NOW_DOCTRINE.md` — researched why-now slide doctrine: single narrative, 2–3 converging forces, ~1.4 slides in successful decks, placement slides 3–5, timing test.
7. `03_research/DECK_STANDARDS.md` + `REJECTION_PATTERNS.md` + `GAP_ANALYSIS_ANTLER_50DECKS.md` + `VC_REVIEW_V3.md` + `VC_REVIEW_MASTER.md` + `CRITIQUE_V3_1.md` — prior review passes; their findings are binding (don't reintroduce a killed claim).
8. `03_research/COMPETITOR_PRICING.md` — pricing evidence for the business-model slide.

**Data-hygiene rules (binding, from VERIFIED_FACTS §8):** market sizes carry named firm + year + scope footnote, never blend firms; RAAST volume never quoted; smartphone penetration states its denominator; India = one attributed firm (GVR $14.5B '24); no number appears without a trace to this vault. Dead numbers that must never appear: $275M PK SOM, $222M/$128M Y5 revenue, "breakeven 2026," 9–12mo runway, LTV:CAC 14.6x/43.5x, "<3%/mo churn."

## THE UNKNOWN-FACTS REGISTER (mandatory protocol)
Anything the deck needs but the vault doesn't verify goes into `vault/02_verification/UNKNOWN_FACTS_REGISTER.md` (create it) as a table: `# · fact needed · why the slide needs it · candidate sources to verify · placeholder used in spec · blocks-which-slide`. In the spec, unknowns appear as bracketed placeholders: `[REGISTER-01: US small-practice ARPU — placeholder $12K — blocks: Market, Financials]`. NEVER let a placeholder silently become a number. Known register seeds (from review): US small-practice ARPU; EU % solo/private practice; WHO global physician count (verify before any use); India/SEA/Africa/LatAm private-clinic percentages; KSA SAM rebuild under global framing; current ABHA registration count; PK health-data regulation specifics; third-adapter candidate country.

## SLIDE ARCHITECTURE — BUILD THE SPEC TO THIS CANON
Synthesized from Sequoia + YC (Harris template, Hale design) + Antler pre-seed + JPMorgan + Pear market-sizing + Speedrun-memo doctrine. 14 slides max. One idea per slide (Hale/Hick's Law); legible-simple-obvious; no screenshots of the product except one stylized, captioned product frame; deck must survive DocSend's 3:44 first-pass read — team/financials/traction evidence lands early and sharp.

1. **Cover / Purpose** — company name + the single declarative sentence. Aesthetic tone-setter for the deck.
2. **Problem** — the custody framing (locked above). One strong stat max + the human mechanism. Global scope, concrete.
3. **Solution** — patient-held consent-governed record + clinic OS + rails, as one mechanism ("eureka" slide). Show the consent-gate behavior; denial always wins.
4. **Why now** — per WHY_NOW_DOCTRINE: ONE narrative carrying 2–3 converging forces (candidates to verify and cite: national digital-ID rollout waves; EHDS Reg 2025/327 forcing record exchange by 2029; ABDM-class DPI momentum; cross-border care demand). Timing test applied: why not 5 years ago, why not 5 years late.
5. **Market — layered cells** (architecture below).
6. **Competition — custody×scope quadrant** (architecture below).
7. **Moat** (architecture below).
8. **Product** — one stylized product frame (consent ledger / clinic OS), hand-drawn-quality, captioned; feature list max 5; no screenshot dump.
9. **Validation / traction-to-date** — build evidence (6/13, 748 assertions, 40/26) + traction status. CRITICAL: LOIs are verbal-only with documents pending — the spec must present them EXACTLY as "6 signed LOIs + 15 verbal commitments [REGISTER-xx: documents pending — cite count only if documents exist in data room]" or omit per founder instruction. Never inflate.
10. **Business model** — pricing canon from vault (PK tiers $1.5K/$2.8K/$10.5K, blended $2,400; KSA $6.5K/$10.5K/$40K labeled as hypothesis pending validation). Global pricing question goes in the register.
11. **Financials** — canonical §3 model only, per-cell revenue bridge (Cell 1 Pakistan row explicit; Cell 2 KSA row shown zeroed "modeled, unfunded"; multi-country revenue deliberately $0 in Y5 — state it as discipline, not omission).
12. **Roadmap / milestones** — 13-phase build plan position (6/13), cell-2 gating conditions, next-raise trigger (M15–21 seed on traction).
13. **Team** — Ph.D. CS engineer (all engineering, recruited 3 devs) + practicing physician (12+ publications, built profitable MCORP); 15-year partnership; $20K bootstrap. Why this pair wins: build credibility × clinical credibility. No advisor padding (YC rule).
14. **The ask** — $500K SAFE @ $6.0M post; use of funds 45/25/20/10; peak need ~$475K (headroom stated); what it buys (cell-1 proof: first paying clinics, NPHIES cert start, LOI conversion). Direct, no hedging.

### Slide 5 architecture — Market (Pear-compliant bottom-up, layered cells)
- Equation on the slide: `TAM = Σ cells (practices × penetration ceiling × per-cell ARPU)`. Unit = practices/clinics, never doctors.
- Band A — verified cells, point estimates: Pakistan (325,523 doctors → 98–130K practices → SAM $35–78M @ $2.4K — the one complete cell), US context (395K groups / 103K TINs / 47.4% independent ≤10 physicians), EU (1.98M physicians, EHDS wave 2027–29).
- Band B — ranged cells: only where vault has firm-attributed ranges. Every driver in the register.
- Band C — excluded cells: named, not counted ("India/SEA excluded until bottom-up anchors exist; top-down slices shown for context only").
- GlobalData $288B appears once, as a context footnote, explicitly NOT the TAM.
- A defensible $8–15B bottom-up range is a FEATURE (Pear: 0.1–2% exit-to-TAM is the norm; support venture outcomes, don't smear a $288B number).
- Every cell's ARPU assumption explicit; never apply $2,400 globally.

### Slide 6 architecture — Competition (custody × scope quadrant)
- X-axis: record custody (institution-held ↔ patient-held). Y-axis: scope (point app ↔ full-stack rails incl. labs/pharmacy publish paths).
- Placement per verified facts: Jane/Tebra/eCW/HealthPlix/Eka Care = institution × point-app-to-partial; athena/Practo = institution × fuller-stack; Apple Health = patient-held × aggregator (pre-empt line: "device custody, no clinic write-path, no consent governance, no rails — patient-held ≠ patient-owned"); ABDM/X-Road = patient-held × gov-class (pre-empt line: "they built the spec; nobody productized it"); **Wumi alone in patient-held × full-stack rails.**
- Strongest verified facts on the slide: athena $17B exit (market pays for rails-integrated), Jane ~$100M ARR (small-clinic SaaS compounds), HealthPlix 10K+ clinics (emerging-market wedge scale), whitespace statement verbatim from VERIFIED_FACTS §4.

### Slide 7 architecture — Moat (honest ranking, pre-VC-proofed)
Rank the moats exactly as the review converged: **One moat — rails lock-in** (two-sided labs/pharmacy publish paths; transaction revenue; switching costs). **One building — national-ID adapter layer** (real after 2+ live adapters; frame as "proving with Cell 2"; do NOT claim today). **Two named-not-claimed — patient portability network effects; consent/audit standard** (copyable today; naming them is credibility). Regulatory velocity (EHDS etc.) = tailwind, not moat. Slide language locked: "One moat. One building. Two named-not-claimed."

## VOICE + DESIGN RULES
- Wumi voice: concise, confident, concrete. Banned words: revolutionary, seamless, empower, transform, disruption-as-vibes. Binary verbs (grant/revoke/publish/refuse). Status vocabulary exactly "Live"/"In flight."
- Kevin Hale rules: large type, bold, simple font, high contrast, text position top; one idea per slide; explicit captions on every chart ("the takeaway is written on the slide"); no memes/animations/transitions/subtle humor; diagrams only when complexity itself is the point.
- Antler/DocSend: 3-minute read discipline; team/financials/traction get the most dwell — sharp and early.
- JPMorgan: clear ask; supported claims only ("no one has solved this" is forbidden unless proven).
- Each slide's spec includes: layout sketch (described), evidence table w/ source paths, speaker-note thesis (2–3 sentences), top objection it must pre-empt + the pre-empting line.

## COUNTER-AGENT REVIEW GAUNTLET (mandatory stage before the spec is final)
After drafting all 14 slides, the spec itself must pass a three-agent adversarial review, run sequentially, iterating until pass or logging accepted risks:
1. **IC partner (skeptical VC)** — writes the PASS memo: strongest reasons to pass, ranked; the 8 first-meeting questions; what would flip to MEETING-2. Known attack surface to pre-answer (from the run that shaped this doctrine): valuation priced ahead of traction · pivot-reads-as-retreat (answer: pivot earned via built product + locked architecture; deck leads with build evidence) · "public infrastructure, startups get regulated" (answer: venture-built product layer vs policy artifact; adapters, not sovereignty) · rails-as-feature (answer: two-sided publish paths + transaction revenue + workflow lock-in) · pricing indecision (flag as open founder decision — REGISTER) · no GTM DNA (answer: wedge GTM plan named, LOI pipeline, physician-founder clinical distribution) · gov-ID dependency in ID-less markets (answer: say it first; architecture admits any identity anchor).
2. **Technical DD engineer** — attacks build claims (are 748 assertions/40 RLS/26 audit presented honestly, with language constraints respected: "PHI encrypted at rest with Vault-managed keys," RPC-only writes as direction of travel 3/40, pre-claim drug masking NOT working); checks every slide number traces to the vault; verifies no dead number resurrected.
3. **Operator (health GTM)** — attacks the go-to-market realism: sales cycle to clinics, CAC assumptions, LOI conversion honesty, cell-2 gating conditions, pricing validation status.
Pass bar per agent: every kill-reason either pre-answered in the spec's objection fields or explicitly logged as an accepted risk with owner (founder). The spec ships with the three review outputs appended as an appendix + the final UNKNOWN_FACTS_REGISTER.

## SELF-QA BEFORE YOU FINISH (report results)
- [ ] Every number traces to a vault file; zero invented figures; placeholders only from the register.
- [ ] No dead number appears (check the §8 ban list one by one).
- [ ] 14 slides, one idea each, why-now is one narrative with 2–3 verified converging forces.
- [ ] Market slide: layered cells correct; GlobalData appears once as context; no doctor-as-buyer error; no $2,400 applied globally.
- [ ] Quadrant placements match verified competitor facts; Apple + ABDM pre-empt lines present.
- [ ] Moat slide says exactly "One moat. One building. Two named-not-claimed."
- [ ] LOI language matches documents-pending reality; no inflation.
- [ ] Financials = §3 canon verbatim; per-cell bridge shown; multi-country Y5 revenue deliberately zero and labeled.
- [ ] Locked doctrine respected: no "one global health system," no inevitability claims, no US-ID compatibility claim.
- [ ] All three counter-agent reviews appended with PASS/accepted-risk outcomes.
- [ ] UNKNOWN_FACTS_REGISTER complete with sources-to-verify per item.

## DELIVERABLES
1. `vault/04_decks/GLOBAL_DECK_SPEC.md` — the full spec (this is the core artifact).
2. `vault/02_verification/UNKNOWN_FACTS_REGISTER.md` — created/updated with every placeholder.
3. Appendix in the spec: three counter-agent review outputs + accepted-risk log.
Start by reading the vault files. Then write. No deck slides, no design files — spec only.
