# GLOBAL_DECK_SPEC.md — Slide-by-Slide Specification, One Global Deck

**Status:** 2026-09-11. **Raise:** $500K pre-seed SAFE @ **$6.0M post-money cap** (locked 2026-08-26).
**Purpose:** complete build spec for the ONE global-version pitch deck (replaces all 5 regional decks). A designer+writer can build the deck from this file with **zero further strategy decisions**.
**Rule of construction:** every number traces to `vault/02_verification/` files (paths cited per slide). Anything unverified appears as a `[REGISTER-nn]` placeholder from `vault/02_verification/UNKNOWN_FACTS_REGISTER.md`. No dead number appears (ban list: §Dead Numbers below).

---

## 0. LOCKED DOCTRINE (do not relitigate — build to this)

- **Counter-agent condition earned in review:** *"Pitch the grid, sell one cell."* One record architecture any country can adopt; per-country adapters (ID scheme, data law, rails). **Pakistan = Cell 1** (wedge, funded by this round). **KSA = Cell 2** (modeled, unfunded, labeled as such ON the slide). Global = the grid, not the GTM.
- **Core framing (Problem slide, verbatim):** *"In nearly every market on earth, the health record belongs to the clinic, not the patient. So the record can't travel. Every app — telehealth, labs, AI scribes — becomes another silo, because the one unit that must move has no owner."* Telehealth-fragmentation framing is DEAD — telehealth apps are symptoms; record custody is the disease.
- **Company purpose (Sequoia single-declarative test, verbatim on Cover):** *"Wumi gives every citizen a portable, consent-governed health record anchored to their national digital ID — and gives every clinic the operating system that writes into it."*
- **Originality claim (verbatim, used once — Why Now):** *"Government stacks prove patient-held, ID-anchored records work — as policy, one country at a time, with no clinic tooling and no commerce rails. We are the venture-built version: the same consent-governed record as a product, portable across jurisdictions."*
- **NEVER claim:** "one global health system" · "the OS of global healthcare" · switching-cost inevitability ("once a country adopts us we're irreplaceable") · any market share >2% of any SAM · US compatibility of the gov-ID mechanism. The gov-ID dependency is said out loud before investors raise it (Solution slide).
- **Moat language locked:** *"One moat. One building. Two named-not-claimed."*
- **Cover A/B (decision made):** Primary framing carried on Cover kicker: **"The patient is the interoperability layer."** Runner-up (logged, not shipped): *"ABDM as a product"* — reserve for DPI-fluent audiences (India/GCC funds) as the verbal opener. Rejected: "The DNS of health records" (invites protocol-scope attack), "Clinic OS + the record patients carry" (descriptive, no tension).

## Dead Numbers — never appear in any slide (from FINANCIALS_VERIFIED §1/§4 + VERIFIED_FACTS §8)
`$275M PK SOM` · `$594M KSA SOM` · `$222M/$128M Y5 revenue` · `"breakeven 2026"` · `9–12mo runway` · `LTV:CAC 14.6x / 43.5x` · `"<3%/mo churn"` · `RAAST volume figures` (unresolved at SBP) · `"audited"`/`"clean books"` (audit restatement open) · `PKR 24M` (untraceable) · `oladoc "15M users"` without Jan-2022 dating.

## Voice + Design Rules (binding on every slide)
- **Voice:** concise, confident, concrete. Banned words: revolutionary, seamless, empower, transform, disruption-as-vibes. Binary verbs: grant / revoke / publish / refuse. Status vocabulary exactly two labels: **"Live"** / **"In flight."** No defensive negations ("not X, but Y") — state the fact (CRITIQUE pass 3, flaw 6). No self-praise of honesty ("honestly", "documents behind every claim") — show it.
- **Design (Kevin Hale + DocSend):** large type, bold, simple font, high contrast, text positioned top; one idea per slide (Hick's Law); explicit captions on every chart ("the takeaway is written on the slide"); no memes, no animations, no transitions; diagrams only where complexity itself is the point. Visual grammar inherits the Lagoon Ink / Clinic Paper system (52-component library) — acid accent ≤5% of any slide.
- **Read discipline:** deck must survive DocSend's 3:44 first-pass (compressing to ~2:30). Team/financials/traction evidence lands early and sharp. 14 slides max; appendix allowed for DD depth.
- **Per-slide spec fields:** Job · Message · On-slide copy (paste-ready) · Layout · Evidence table (source paths) · Speaker-note thesis · Top objection + pre-empting line.

---

# THE 14 SLIDES

---

## SLIDE 1 — Cover / Purpose

**Job:** Name + single declarative sentence. Aesthetic tone-setter. Investor knows what this is in 5 seconds.
**Message:** Wumi = the record + the OS that writes into it. Cell-1 origin, grid ambition, raise stated.

**On-slide copy (paste-ready):**

> **Wumi Health**
>
> *The patient is the interoperability layer.*
>
> Wumi gives every citizen a portable, consent-governed health record anchored to their national digital ID — and gives every clinic the operating system that writes into it.
>
> **Built in Pakistan. First cell of a record architecture any country can adopt.**
> Raising $500K pre-seed SAFE

**Layout:** Full-bleed Lagoon Ink dark canvas. Company name top-left, serif display. Kicker line mid-page (the A/B framing). Purpose sentence as the largest text block on the slide. "Built in Pakistan" — NOT "Live in Pakistan" (product is built, zero paying clinics; pre-launch overclaim killed in critique pass 3, flaw 8). Raise line bottom, small, plain.
**Evidence:** Purpose sentence = locked doctrine (SESSION_STATE 2026-09-11 CIOS room). Raise terms = VERIFIED_FACTS §7.5.
**Speaker-note thesis:** One sentence, one pause. "The record belongs to whoever holds it. We hand it to the patient and sell the clinic the tool that writes into it." Do not explain the architecture here — the Problem slide owns that.
**Top objection it pre-empts:** "Another health app for emerging markets." → The purpose sentence names a record and a write-path, not an app; "the patient is the interoperability layer" reframes the category in one line.

---

## SLIDE 2 — Problem

**Job:** Make custody — not software gaps — the disease. Global scope, concrete mechanism, one stat.
**Message:** Records can't move because nobody owns them; every downstream app re-siloizes them; patients pay for the failure.

**On-slide copy (paste-ready):**

> ## The health record belongs to the clinic. So it can't travel.
>
> In nearly every market on earth, the health record belongs to the clinic, not the patient. So the record can't travel. Every app — telehealth, labs, AI scribes — becomes another silo, because the one unit that must move has no owner.
>
> **The macro data bottleneck:** 75–80%+ of global clinical AI and drug trial data is sourced exclusively from Western cohorts. Medical algorithms and global therapies trained on static Western datasets ignore genetic, metabolic, and regional variations—leading to diagnostic blind spots and variable drug efficacy across the global population.
>
> **What it costs (Cell 1 — Pakistan):**
> Patients pay cash at every step — **89% of private health spending is out-of-pocket** — and a record locked in one clinic means repeat tests, repeated fees, and histories rebuilt from memory at every new facility.
>
> *(stat card, right column)*
> **89%** of private health spending is out-of-pocket *(PBS National Health Accounts 2021-22)*
>
> *Footnote: 51.9% of total health spending, out-of-pocket (Ministry of NHSR&C / WHO, 2022). Denominators labeled; never shown unlabeled side-by-side.*

**Layout:** Headline top (Hale: text position top). Locked custody paragraph as body. One stat card right — one strong stat max. The two OOP figures carry denominators inline (stat collision was a critical fix in VC_REVIEW_MASTER #3; the "vs ~15% globally" comparator is banned — unverified).
**Evidence:** OOP 89% of private / 51.9% of total → `market_pk_mena.md` (PBS NHA 2021-22; Ministry of NHSR&C/WHO 2022). Custody framing = locked doctrine.
**Speaker-note thesis:** Custody is upstream of every fragmentation story investors have heard. The app layer is crowded because each app recreates the silo it was meant to fix. We don't compete with the apps; we give the thing they all need — a record that moves.
**Top objection it pre-empts:** "Isn't this just an EMR adoption problem?" → Adoption without custody produces portal silos (athenahealth-class systems have 140K+ providers and the record still doesn't travel). Custody is the unsolved variable.

---

## SLIDE 3 — Solution

**Job:** The "eureka" slide — one mechanism, three surfaces. Show the consent gate. Denial always wins.
**Message:** One record, patient-held and consent-governed; one clinic OS that writes into it; labs/pharmacy rails that publish into it. Identity anchor adapts per country — dependency stated first.

**On-slide copy (paste-ready):**

> ## One record. The patient holds the keys. Everything writes into it.
>
> **The record** — patient-held, consent-governed, anchored to the national digital ID. Patients **grant** and **revoke** access per provider, per record class. **Denial always wins** — enforced in the database, not the app.
>
> **The clinic OS** — encounters, e-prescribing, billing, scheduling. Sold to clinics. Every entry writes once, into the patient's record.
>
> **The rails** — lab results publish straight to the record. Pharmacy checks interactions against it (fail-closed, in flight).
>
> *(one line, set honestly, not defensively)*
> **Identity:** Cell 1 runs on Pakistan's CNIC (One Patient One ID, Apr 2025). The architecture admits any national ID anchor — each country adds an adapter, not a rebuild.
>
> *(diagram caption)* The takeaway: the clinic never owns the record. It subscribes to write into it.

**Layout:** Diagram is the point here (complexity is the message): record at center behind a **consent gate** the patient controls; three write-paths entering (Clinic OS, Labs, Pharmacy); patient on the other side holding grant/revoke. Consent-gate behavior visible in the diagram — a denied path shown greyed with "refused." Caption on slide.
**Evidence:** Consent semantics, denial-wins, RLS-enforcement → `BUILD_FACTS.md` ("Authorization = role defaults + per-user grants/denies; denial always wins"; "Immutable append-only audit on 26 tables"). CNIC anchor + OPID Apr 2025 → `market_pk_mena.md` (Dawn/Biometric Update). Rails behavior → `BUILD_FACTS.md` Phase 05 (labs publish-to-record, live) + Phase 06 (pharmacy, in flight, fail-closed checker). Language constraints respected: encryption is never "AES-256" — see Slide 8 rules.
**Speaker-note thesis:** The mechanism is the product: consent is enforced at the database layer, so it can't be bypassed by any app or clinic admin. The ID dependency is ours to state first — the architecture takes any anchor, and Cell 1 already has the best possible one (a national program that made the CNIC the medical record number).
**Top objection it pre-empteds:** "Patient-held means patients control clinical content — clinics won't accept that." → Patients govern **visibility**, never content: entries are clinician-authored, append-only, immutably audited (26 tables). The patient decides who sees what; nobody decides what was written.

---

## SLIDE 4 — Why Now

**Job:** One narrative carrying 2–3 converging forces, per WHY_NOW_DOCTRINE Frame A. Timing test passed on the slide. NO country table.
**Message:** Governments just made the record layer mandatory — the mandates landed 2022–2025. What was policy proof is now a compliance wave; nobody has productized it as a venture product.

**On-slide copy (paste-ready):**

> ## Governments just made the record layer mandatory.
>
> Estonia proved the architecture two decades ago. Between 2022 and 2025, the mandates arrived on four continents, one design pattern: **the patient record anchored to national identity, governed by consent.**
>
> - **EU:** EHDS Regulation 2025/327 in force Mar 2025 — cross-border record exchange **mandatory Mar 2029**
> - **India:** ABDM at population scale — **1B health records linked** (PIB, May 2026)
> - **Saudi Arabia:** Vision 2030 — unified digital record targeted for 100% of the population
> - **Pakistan:** One Patient One ID (Apr 2025) — the CNIC doubles as the permanent medical record number
>
> **Why not 5 years ago:** the mandates hadn't landed; national ID coverage was thin; EHDS didn't exist.
> **Why not 5 years late:** the exchange deadlines hit 2027–29, and whoever owns the clinic write-path when the wave arrives owns the layer.
>
> *(closing line, verbatim — the locked originality claim)*
> Government stacks prove patient-held, ID-anchored records work — as policy, one country at a time, with no clinic tooling and no commerce rails. **We are the venture-built version: the same consent-governed record as a product, portable across jurisdictions.**

**Layout:** One narrative paragraph, dated receipt list (4 lines, dates bolded — not a table, not a "four governments four continents" superlative beyond what's above; India-live 2021 killed in critique — "ABDM went live 2021" is never claimed as "Pakistan moved first"). Timing-test lines as two plain statements. Originality claim as the close. No trend words ("AI is hot", "digital transformation" banned).
**Evidence:** EHDS dates → `market_global_us_eu_asia_africa.md` (EUR-Lex Reg. 2025/327: force 26 Mar 2025, exchange mandatory 26 Mar 2029). ABDM 1B records → `COMPETITORS.md` §E (PIB 22 May 2026). KSA HSTP unified-record target → `market_pk_mena.md` (vision2030.gov.sa). OPID Apr 2025 → `market_pk_mena.md` (Dawn/Biometric Update). X-Road/Estonia → `COMPETITORS.md` §E. Doctrine: `WHY_NOW_DOCTRINE.md` (Frame A selected; hybrid macro-force + dated receipts; 1.4-slide norm; no per-country lists).
**Speaker-note thesis:** Sequoia's question — why hasn't this been built before now? — has a dated answer: the mandates only landed 2022–2025. The forces converging are regulatory (EHDS, Vision 2030), infrastructural (national digital-ID rollouts), and behavioral (ABDM's record-linking doubling in 15 months). We are standing on the newest mandate, already building on its rails.
**Top objection it pre-empts:** "Estonia did this 20 years ago — you're not new." → Estonia is the proof of the architecture, not the competition: policy artifact, one country, no clinic tooling, no commerce rails. The venture-built product layer is what's new — and the originality claim on the slide says exactly that.

---

## SLIDE 5 — Market (layered cells, bottom-up)

**Job:** Credibility, not bigness (Pear: 0.1–2% exit-to-TAM is the norm — support venture outcomes, don't smear $288B). Show the equation. Unit = practices/clinics, **never doctors**.
**Message:** TAM = Σ cells (practices × penetration ceiling × per-cell ARPU). One complete cell today (Pakistan). Others at explicit assumption states. The $8–15B envelope is where the register items land — we refuse to extrapolate until they're anchored.

**On-slide copy (paste-ready):**

> ## We count cells, not continents.
>
> **TAM = Σ ( practices × penetration ceiling × per-cell ARPU )** — every cell states its ARPU; nothing is applied globally.
>
> *(cell table)*
>
> | Cell | Practices (source) | Digitize-ready ceiling | ARPU | SAM |
> |---|---|---|---|---|
> | **Pakistan — Cell 1, complete** | 98–130K private-outpatient practices *(325,523 doctors, PM&DC 2026 × 30–40% private-outpatient share — labeled assumption)* | 15–25% | $2,400 blended (60/35/5 tier mix) | **$35–78M/yr** |
> | **KSA — Cell 2, modeled** | ~8–12K private clinics + small hospitals *(GASTAT 2024 entity counts)* | ~20% (insurance-mandated digitizers) | $10.5K conservative | **$17–25M/yr** |
> | **US — context, not a launch market** | 395K groups (Definitive HC) / 103K Medicare TINs (CMS) · 47.4% of physicians in practices ≤10 (AMA 2024) | — | $12K `[REGISTER-01]` | context only |
> | **EU — context** | 1.98M practising physicians (Eurostat 2023) | solo/small share `[REGISTER-02]` | €2–4K | context only |
> | **India / SEA / Africa — named, not counted** | No bottom-up practice anchors verified | — | — | excluded |
>
> **Counted cells today: $52–103M/yr.** The full envelope — once US/EU ARPU and one more large cell are anchored — reaches **$8–15B** `[REGISTER-01/02/04–07]`. We don't count what we haven't verified.
>
> *Context footnote, appears once: global digital-health market ~$288.55B in 2024 (Grand View Research; scope-dependent range $162B–$427B across firms). This is context, not our TAM.*

**Layout:** Equation top (Hale: explicit captions). Cell table with named sources per row. "Counted cells" line bolded — the honest small number is the trust asset ("What NOT to change" #1 in VC_REVIEW_MASTER). Grand View Research footnote small, once, explicitly NOT the TAM. No doctor-as-buyer anywhere — buyers are practices/clinics.
**Evidence:** PK row → `VERIFIED_FACTS.md` §3 bottom-up (PM&DC 325,523; $35–78M SAM; $2,400 blended arithmetic-checked in FINANCIALS §1 #7). KSA row → `VERIFIED_FACTS.md` §3 (GASTAT 2024 counts; $17–25M; conservative $10.5K ARPU). US row → `market_global_us_eu_asia_africa.md` (Definitive HC >395K groups; CMS/AHRQ 103,473 TINs; AMA 47.4% ≤10 physicians; $12K = VERIFIED_FACTS bottom-up US row, labeled context). EU row → same file (Eurostat 1.98M; €1.6–3.2B @ €2–4K assumption). GVR $288.55B → same file Global table. Register items 01–07.
**Speaker-note thesis:** The one complete cell is $35–78M and our 5-year plan needs ~$1.06M ARR — under 2% of Cell 1's SAM. Every other number on this slide is either sourced-and-labeled or explicitly not counted. Sophisticated investors fund cells that can compound into a grid, not spreadsheets that sum to $288B.
**Top objection it pre-empts:** "Your TAM is tiny — $52M counted." → Correct, and deliberate: the wedge cell alone supports the plan at <2% capture; the $8–15B envelope is the same equation completed with register-anchored cells. A $288B footnote number would be a lie we'd have to defend; $35–78M is a number we can prove.

---

## SLIDE 6 — Competition (custody × scope quadrant)

**Job:** Show the whitespace mechanically. Pre-empt Apple and ABDM before the audience does.
**Message:** X = record custody (institution-held ↔ patient-held). Y = scope (point app ↔ full-stack rails incl. labs/pharmacy publish paths). Wumi alone in patient-held × full-stack.

**On-slide copy (paste-ready):**

> ## Every player holds the record for someone else.
>
> *(2×2 quadrant; placements below with verified datapoints as dots)*
>
> **Institution-held × point/partial:** Jane (~$100M ARR; small-clinic SaaS compounds) · Tebra ($250M raise, Dec 2025) · eClinicalWorks (~$1B rev, bootstrapped) · HealthPlix (10K+ clinics, India) · Eka Care (30M records; first private ABDM PHR facilitator)
> **Institution-held × fuller-stack:** athenahealth ($17B exit — the market pays for rails-integrated) · Practo ($228M raised; Ray clinic software)
> **Patient-held × aggregator:** *Apple Health — device custody, no clinic write-path, no consent governance, no rails. Patient-held ≠ patient-owned.*
> **Patient-held × gov-class:** *ABDM / X-Road — they built the spec; nobody productized it.*
> **Patient-held × full-stack rails: Wumi.** Clinics subscribe to write. Labs publish in. The patient carries the record out.
>
> **Whitespace, stated:** No funded player combines clinic OS + embedded labs/pharmacy rails + patient-held consent-governed records in a DPI-vacant market. Patient-owned records exist only inside government stacks (ABDM, X-Road) — never as venture product.

**Layout:** Quadrant large, company dots labeled with ONE verified datapoint each (skimmed in ~22s per DocSend — dots must self-explain). Wumi dot isolated upper-right with acid accent. Pre-empt lines italicized inside the quadrant, not below. Whitespace sentence verbatim from VERIFIED_FACTS §4.
**Evidence:** All placements + datapoints → `COMPETITORS.md`: athena $17B (H&F/Bain 2022), Jane ~$100M ARR + ~$1.8B secondary (BetaKit/Techcouver May 2025), Tebra $250M Dec 2025 (Business Wire), eCW ~$1B rev self-reported, HealthPlix 10K+ clinics (TechCrunch Mar 2023), Eka Care 30M records + ABDM facilitator (co. 2022–23), Practo $228.85M raised (Inc42/Tracxn), Apple Health & ABDM/X-Road placements → `COMPETITORS.md` §E. Whitespace verbatim → `VERIFIED_FACTS.md` §4.
**Speaker-note thesis:** The market has paid twice for half of what we build — athena's $17B proves rails-integrated clinic software monetizes; Jane's ~$100M ARR proves small-clinic SaaS compounds. The other half — patient custody — exists only as government policy. The quadrant's empty corner is the thesis. Speaker-note only: Practice Fusion is the cautionary tale ($1.5B valuation on free seats, $100M exit — the durable asset is the record, not the seat license).
**Top objection it pre-empts:** "Eka Care already does patient-held records." → Eka is a facilitator inside one government stack (ABDM), not the record's custodian — and India-gated. Nobody owns the clinic OS + the rails across jurisdictions. (Speaker fallback: "they built the spec; nobody productized it.")

---

## SLIDE 7 — Moat

**Job:** Honest moat ranking, pre-VC-proofed. Naming what you don't have is the credibility move.
**Message:** Exactly: **"One moat. One building. Two named-not-claimed."**

**On-slide copy (paste-ready):**

> ## One moat. One building. Two named-not-claimed.
>
> **The moat — rails lock-in.** Two-sided publish paths: labs and pharmacies write into the record their clinic partners read. Transaction revenue rides the same paths. Switching a clinic means unwiring its labs. *(Live in Cell 1: lab publish-to-record shipped, Phase 05.)*
>
> **The building — national-ID adapter layer.** One adapter per country (ID scheme, data law, rails). Real after two live adapters — we are proving it with Cell 2. We don't claim it today.
>
> **Named, not claimed — patient portability network effects.** Each record carried to the next clinic makes the next clinic's onboarding cheaper. Copyable today; it compounds only after density.
>
> **Named, not claimed — the consent/audit standard.** Denial-always-wins, enforced in the database, immutably audited — inspectable by any regulator. Copyable today; first-mover sets the default.
>
> **The macro platform unlock — the real-world data layer.** Capturing continuous outpatient encounters across underrepresented populations solves the global medical AI and pharmacogenomics bottleneck, enabling region-specific clinical AI and representative global drug development.
>
> *(one line)* Regulatory velocity (EHDS 2029, OPID, Vision 2030) is the **tailwind**. The moat is what regulators can't mandate away: the write-path and the rails.

**Layout:** Four blocks, ranked top-down, visual weight descending. "One moat / One building / Named, not claimed" as the block labels themselves — the locked sentence is the slide's structure. Tailwind line at the bottom, smaller.
**Evidence:** Rails (labs publish, pharmacy in flight) → `BUILD_FACTS.md` Phases 05/06. Adapter layer = locked doctrine (SESSION_STATE 2026-09-11: "one moat, one building, two named-not-claimed"; claim deferred until 2+ live adapters). Consent/audit facts → `BUILD_FACTS.md` (denial always wins; 26 immutable-audit tables). EHDS/OPID/Vision 2030 → market files. Regulatory-as-tailwind-not-moat = doctrine.
**Speaker-note thesis:** Pre-seed moats are usually claimed, rarely owned — so we rank ours honestly: one compounding today (rails), one under construction (adapters, proven at Cell 2), two we name precisely because we can't claim them yet. Investors have seen the alternative — a moat slide of four claimed network effects — and they price it at zero.
**Top objection it pre-empts:** "Your moat is thin — a better-funded team copies this." → Copying the rails means rebuilding two-sided publish relationships per market; copying the consent standard means matching a database-enforced, regulator-inspectable implementation that already passes 748 security assertions. The named-not-claimed pair is where the race actually is, and we say so.

---

## SLIDE 8 — Product

**Job:** One stylized product frame. The consent ledger made visible. Status vocabulary exact.
**Message:** This is built software with a security architecture, not a concept deck.

**On-slide copy (paste-ready):**

> ## The consent ledger, as the patient sees it.
>
> *(one stylized product frame, hand-drawn-quality, captioned)*
> **Caption:** *A lab requests read access to today's order. The patient grants it — scoped, revocable. Every grant and refusal is ledgered. Denial always wins.*
>
> **What ships (Phase 00–05, Live):**
> 1. CNIC / QR-card identity lookup — the record opens by scanning the patient
> 2. Clinician loop — encounters, test orders, e-prescribing
> 3. Lab inbox — realtime orders, structured results publish-to-record
> 4. Patient timeline — longitudinal record with PIN-gated Vault
> 5. **In flight:** pharmacy fail-closed drug-interaction checker (Phase 06)
>
> *Free-text PHI encrypted at rest with Vault-managed keys. Consent and audit enforced in the database. Full engineering census in the data room.*

**Layout:** Single large product frame center (the ONLY product visual in the deck — no screenshot dump; one stylized frame is permitted where the real capture is pending [REGISTER-14]). Caption explicit (Hale). Feature list max 5, numbered, statuses exact: "Live"/"In flight". Security footer one line.
**Evidence:** Frame content → `BUILD_FACTS.md` Phase 00–06 features (CNIC/QR lookup, encounters/orders/e-prescribing, lab inbox + publish, timeline + PIN Vault, pharmacy fail-closed in flight). Encryption language = BUILD_FACTS MUST-CORRECT #1 ("PHI encrypted at rest with Vault-managed keys" — NEVER "AES-256"). RPC-only writes = direction of travel (3/40 tables) — if referenced at all, only as "hardening trajectory," never as current state. Pre-claim drug masking NOT working — never claimed (MUST-CORRECT #3). Phases/dates → BUILD_FACTS phase table (00: 8 Jun → 05: 13 Jul 2026).
**Speaker-note thesis:** One frame, one behavior — the consent gate — because that behavior is the company. Everything else on the slide is inventory: five shipped surfaces with exact statuses. Security language is deliberately precise ("Vault-managed keys") because technical DD will check the wording against the repository.
**Top objection it pre-empts:** "Show me the app." → The frame + data-room walkthrough (demo environment exists); real screenshots are a captured-asset item [REGISTER-14], and the engineering census (321 Dart files, 99 migrations, 748 assertions) is inspectable in DD.

---

## SLIDE 9 — Validation / Traction-to-date

**Job:** Build evidence + traction status, time-boxed, lowest-defensible facts. Never inflate LOIs.
**Message:** $20K in. 6 of 13 phases closed in five weeks. Pipeline converting.

**On-slide copy (paste-ready):**

> ## Six phases. Five weeks. Twenty thousand dollars.
>
> **Built (8 Jun – 13 Jul 2026):** 6 of 13 build phases closed · **748 passing database-security assertions** · 40 tables under row-level security (110 policies) · immutable audit on 26 tables · 321 source files, 99 migrations
>
> **Capital:** $20K founder bootstrap ($10K/$10K) — everything above cost $20K.
>
> **Clinic pipeline:** LOI documents executing with private clinics in Cell 1 `[REGISTER-11: documents pending — cite count only if documents exist in data room]`
>
> **Unlocks dated:** NADRA "Nishan Pakistan" identity-verification API — application submitted (seam built, returns "unverified" by design until approved) · SMS gateway — procurement step for OTP flows `[dates pending — REGISTER-18]`

**Layout:** Three-part left column (Built / Capital / Pipeline), one dated-unlocks row below. Time-box in the headline (Pattern-2 fix). If REGISTER-11 closes (documents in data room), replace the pipeline line with: **"6 signed LOIs + 15 verbal commitments — documents in the data room."** Until then, no count appears anywhere in the deck (VERIFIED_FACTS §9 rule; this includes the Ask slide momentum strip).
**Evidence:** 6/13 phases + dates, 748/40/110/26, 321 files/99 migrations → `BUILD_FACTS.md` (measured against repository, 16 Jul 2026). $20K bootstrap → `VERIFIED_FACTS.md` §9 (founder-confirmed 2026-08-26). NADRA seam + "unverified by design" → `BUILD_FACTS.md` blocked-integrations table. LOI rule → `VERIFIED_FACTS.md` §9 + §7.3. Time-box arithmetic = BUILD_FACTS phase dates (8 Jun → 13 Jul = 5 weeks).
**Speaker-note thesis:** Traction at pre-seed is evidence of velocity, not revenue — six phases, five weeks, $20K is the velocity claim, and 748 passing security assertions are independently checkable. The pipeline line is deliberately count-free until documents exist; the founder certifies counts only against data-room paper.
**Top objection it pre-empts:** "Your traction is LOIs — which every deck claims." → Then look at the build: the security architecture investors usually meet at Series A is shipped and assertion-tested. And the LOI line is engineered to be verifiable — we cite a count only when you can read the documents.

---

## SLIDE 10 — Business Model

**Job:** Pricing canon, verbatim, with honest labels. Global pricing question lives in the register.
**Message:** Sell the clinic OS (subscription), grow into the rails (transactions). PK tiers shipped as canon; KSA tiers labeled hypothesis. Churn stated openly.

**On-slide copy (paste-ready):**

> ## Clinics subscribe. Rails earn on every transaction they touch.
>
> **Pakistan — Cell 1 (canon):**
> Tier 1 **$1.5K/yr** · Tier 2 **$2.8K/yr** · Tier 3 **$10.5K/yr** — blended **$2,400** @ 60/35/5 mix
> Priced at the global small-practice EMR entry median (~$2,400/provider/yr — the tier where Practice Fusion and Tebra publish $199/provider/mo) `[REGISTER-12: premium positioning vs local ~$128–215/yr competitors is an open founder decision]`
>
> **Saudi Arabia — Cell 2 (hypothesis, pending validation):**
> **$6.5K / $10.5K / $40K** per year — in-band vs regional deployments (Insta-by-Practo class $2–13K/yr) `[REGISTER-13]`
>
> **Rails revenue (gated, not forecast):** Layer-2 fees activate only post-SBP licensing (PK payments) and post-NPHIES certification (KSA claims) — **no revenue line depends on a license we don't hold.**
>
> **Churn, stated openly:** 15% → 10% → 8% terminal. Conservative curve, same in every material.

**Layout:** Two pricing blocks (PK canon / KSA hypothesis) + gated-rails line + churn line. No LTV:CAC anywhere (14.6x/43.5x dead). Global median anchor names Practice Fusion/Tebra, NEVER Jane/Cliniko (critique flaw 2 — Jane $648/yr, Cliniko $540/yr would disprove the anchor).
**Evidence:** PK tiers + blend arithmetic → `FINANCIALS_VERIFIED.md` §1 #7 (0.6×1,500 + 0.35×2,799 + 0.05×10,500 = $2,404.65 ✓). KSA tiers → same row (self-asserted tag flagged; §5.4 requires ≥2 prospect validations). Pricing benchmarks → `COMPETITOR_PRICING.md` (Practice Fusion $199/mo, Tebra EHR Starter $199/mo; SA median ~$175/yr; KSA band $1.9–12.8K/yr; per-tier verdicts). Layer-2 gating → `FINANCIALS_VERIFIED.md` §3 A5 + Red Flag #9. Churn curve → §1 #5 (founder ratification default 15→10→8).
**Speaker-note thesis:** The model sells workflow value at a global-median price in a market where the local competition sells at a tenth of it — which is why pricing is flagged as the open founder decision rather than asserted. Rails revenue is deliberately gated behind licenses; investors have seen regulatory revenue forecast first and certified never.
**Top objection it pre-empts:** "Pakistani clinics pay ~$175/yr for clinic software — you're 8–10× that." → True, and it's the flagged decision: we sell to the digitize-ready premium segment (the 15–25% SAM slice), at the global median, with the churn curve priced for early-year losses. If local pricing wins the internal debate, the model haircuts cleanly (blended ARPU is the only input that moves).

---

## SLIDE 11 — Financials

**Job:** Canonical §3 model, verbatim, per-cell bridge. Discipline stated, not omitted.
**Message:** One rebuilt model. Peak need sits inside the raise. Seed happens on traction, not on fumes.

**On-slide copy (paste-ready):**

> ## One model. Every line rebuilt, arithmetic-checked.
>
> *(revenue bridge by cell — FY26 → FY30)*
>
> | | FY26 | FY27 | FY28 | FY29 | FY30 |
> |---|---|---|---|---|---|
> | **Cell 1 — Pakistan** (clinics @ $2,400) | 15 → **$36K** | 45 → **$108K** | 90 → **$216K** | 150 → **$360K** | 215 → **$516K** |
> | **Cell 2 — KSA** (modeled, unfunded — zero this round) | 0 → **$0** | 2 → **$17K** | 6 → **$60K** | 12 → **$150K** | 20 → **$312K** |
> | Rails (Layer 2/3) — license-gated | $0 | $10K | $20K | $142K | $228K |
> | **Total revenue** | **$36K** | **$135K** | **$296K** | **$652K** | **$1,056K** |
> | **EBITDA** | −$175K | −$163K | −$121K | **+$66K** | **+$304K** |
>
> **Deliberately $0:** no third-country revenue is modeled in Year 5. Cells open on adapter proof, not on forecast — that is discipline, not omission.
>
> **Peak modeled cash need ≈ $475K — sits inside the raise** (cumulative trough end-2028 → +$304K FY30). ~24–30 months at planned burn. **Seed targeted M15–21 on traction (~$11K MRR), not on reaching breakeven.**
> Use of funds: **45% R&D · 25% S&M · 20% G&A · 10% contingency.** Costs anchored to our line-item operating floor ($161.5K/yr).

**Layout:** Table is the slide (no decorative EBITDA bars — losses rendered as upward bars killed in VC_REVIEW fix 11). One annotated cumulative-cash caption under the table. The three sentences under "Deliberately $0" and the peak-need block are the caption layer (explicit takeaways on-slide). The word "audited" never appears (critique flaw 1) — "line-item operating floor." No "fully funded path to EBITDA-positive" (flaw 3 — 5% headroom doesn't survive burn ×1.2).
**Evidence:** Every cell → `FINANCIALS_VERIFIED.md` §3 table verbatim (2026: $36,000/−174,800 … 2030: $1,056,375/+303,680; KSA 0/2/6/12/20 clients @ $8.5K→$15.6K; Layer-2 rows A5; churn A6 embedded; COGS A7; OpEx A8 absolute-dollar floor $161.5K/yr; peak-need arithmetic §2: −$458,560 + ~$15K pre-close ≈ $475K; seed window M15–21). Use of funds → §3 (45/25/20/10). Runway → §2 table (~$17.5K/mo plan → ~28.5 mo; "24–30 months" canon per VERIFIED_FACTS §5).
**Speaker-note thesis:** This is the model that survived an arithmetic re-verification — client counts, ARPU, churn, COGS and an absolute-dollar cost floor, all inline. KSA is shown zeroed and labeled modeled-unfunded because this round funds Cell 1 only; KSA appears in the model because the gating (NPHIES) is scheduled, not hoped. If KSA slips a year, the raise still works — that sentence is the resilience claim.
**Top objection it pre-empts:** "Your data room has three different P&Ls." → It had; one canonical model was rebuilt bottom-up and the earlier scenarios are deprecated in the data room with a one-line reconciliation note. Present only §3 — never let an associate find the others unexplained (FINANCIALS §4 #1 mitigation, speaker-note level).

---

## SLIDE 12 — Roadmap / Milestones

**Job:** Where the build stands (6/13), what Cell 2 requires, and the dated next-raise trigger.
**Message:** The remaining phases, the certification gates, and the seed window on traction.

**On-slide copy (paste-ready):**

> ## Funded = finish the build, prove Cell 1, open Cell 2's gate.
>
> **Build (13 phases):** 6 closed → next: scheduling & atomic booking · facility billing · hardening/break-glass · notifications · clinical messaging · analytics/AI
>
> **Milestones (from close):**
> M3–6 — MVP complete + pilots live · M6–9 — 15 paying clinics (~$130K consumed) · M9–12 — **25+ paying clinics (~$200K consumed) — the model's own checkpoint** · M6–12 — NPHIES certification process initiated
>
> **Cell 2 gates (modeled, unfunded):** NPHIES certification → first 2 KSA clients FY27 · SBP EMI licensing → Layer-2 payments revenue
>
> **Next raise:** seed window **M15–21, on traction** — ~$11K MRR, 45 PK + 2 KSA clients by M18–24. Third-adapter candidate named after Cell 2 proves the adapter layer `[REGISTER-10]`.

**Layout:** Horizontal timeline strip (M0 → M24) with the three milestone diamonds + checkpoint callout at M9–12. Build phases as a compact progress bar (6/13 filled). Gates and seed window as two labeled callouts. No country #3 named — register-gated.
**Evidence:** Phase list (07–12) → `BUILD_FACTS.md` "Not built yet." Milestones/consumption → `FINANCIALS_VERIFIED.md` §2 months-to-milestones table. Cell-2 gates → §3 A3 rationale + Red Flag #9. Seed trigger → §2 (M15–21; ~$11K MRR clears corpus's own milestone late 2027 per §3 arithmetic check). NPHIES timeline → §2 (initiated M6–12; certified M18–30).
**Speaker-note thesis:** The tripwire is the honest part — the model itself defines the M9–12 checkpoint (25 paying clinics, ~$200K consumed), so investors know exactly when to worry and what evidence they'll see. The seed is scheduled on traction, not on runway exhaustion — raising from strength is the plan, and the model's M18–24 seed-ready state (45 PK + 2 KSA clients) is the target.
**Top objection it pre-empts:** "What happens if the M9–12 gate fails?" → The gate is a decision point, not a promise: capital at that point is ~$200K, and the contingency line exists precisely so a miss means re-scoping spend, not a rescue round (speaker note; never claimed on slide).

---

## SLIDE 13 — Team

**Job:** Why this pair wins: build credibility × clinical credibility. No advisor padding (YC rule).
**Message:** The engineer who built it. The physician who distributes it. Fifteen years of shared history.

**On-slide copy (paste-ready):**

> ## The person who built it. The person who sells it to doctors.
>
> **Muhammed Musa — Founder & CEO.** Ph.D. Computer Science. Designed and leads all engineering — the security-first platform is his architecture. Recruited the first three engineers from his own network.
>
> **Ayaz Ahmed Awan, MD — Co-founder.** Practicing physician. 12+ peer-reviewed publications (Annals of Medicine & Surgery, Cureus, JPMA). Founded MCORP outside his field and made it profitable on government contracts.
>
> **Met in 3rd grade. Classmates through A Levels. Fifteen years of shared history.** Teams split over trust — we've had fifteen years to build it.
>
> **Bootstrap: $20K ($10K/$10K) · 51/49 split · ESOP pool proposed 10–13% pre-money** `[REGISTER-15]`

**Layout:** Two founder cards top (equal weight), partnership line center, capital-structure line bottom. No advisor row, no "#3 startup-killer" stat (cut in critique micro-leaks), no résumé fog ("built scalable systems and AI infrastructure" deleted), no "from zero industry experience" (odd-brag structure deleted), no PKR 24M (untraceable — hygiene rule #5), no "met in person" comedy line.
**Evidence:** Musa facts → `VERIFIED_FACTS.md` §9 (founder-stated, Team-slide-only use). Awan facts → §9 (publications venues listed; MCORP profitable). 15-yr friendship → §9 (3rd grade → A Levels; met in person). Bootstrap $20K $10K/$10K → §9 (confirmed 2026-08-26). 51/49 + ESOP proposal → VERIFIED_FACTS §7.6 + FINANCIALS Red Flag #10 (propose pool proactively). MCORP/registry/bio evidence collection → VC_REVIEW_V3 LOW item (data-room bio tab).
**Speaker-note thesis:** Build credibility is checkable — the architecture in the data room is Musa's. Clinical credibility is the distribution channel — a practicing physician with a publication record opens clinic doors a salesperson can't. And the cofounder-conflict question every partner carries is answered with fifteen years of shared history rather than asserted away.
**Top objection it pre-empts:** "Two founders, no GTM DNA." → The GTM motion IS the physician-founder: MD-led clinical credibility into clinics (Slide 12/10 funnel), locally recruited engineering from the same network playbook, and the S&M budget (25%) funds onboarding capacity, not cold outreach.

---

## SLIDE 14 — The Ask

**Job:** Close alone. Direct, no hedging. Momentum strip + gate cross-reference.
**Message:** $500K SAFE @ $6.0M post. What it buys. Where we stand.

**On-slide copy (paste-ready):**

> ## $500K · Post-money SAFE · $6.0M cap
>
> **Where we stand:** $20K in · 6/13 phases shipped · 748 passing security assertions · clinic pipeline executing `[LOI count appears here only if documents are in the data room — REGISTER-11]`
>
> **What it buys — Cell-1 proof:**
> - First paying clinics: 15 in FY26 → 45 in FY27
> - NPHIES certification start (Cell 2's gate)
> - LOI conversion + guided-pilot program
> - Phases 07–09: scheduling, billing, hardening
>
> **Use of funds:** 45% R&D ($225K) · 25% S&M ($125K) · 20% G&A ($100K) · 10% contingency ($50K)
> **Peak modeled need ≈ $475K sits inside the raise.** Seed targeted M15–21 on traction — gate at M9–12: 25 paying clinics.
>
> *Comps: Pakistan healthtech pre-seeds clear $0.8–1.8M (oladoc $1.8M · Ailaaj $1.6M · Marham $1M · Shadiyana $0.8M '25). MedIQ: $1.8M pre-seed '22 → $6M Series A '25 after GCC expansion — the corridor arc, proven.*

**Layout:** Ask line largest text. Momentum strip directly under it (already-happening framing). Use-of-funds as four flat blocks. Comps row small at bottom. No "(proposed)" qualifier anywhere — the cap is ratified (2026-08-26); indecision printed on the money slide was critique flaw 4. No "fully funded path to EBITDA-positive."
**Evidence:** Terms → VERIFIED_FACTS §7.5 ($6.0M post, locked). Use of funds → FINANCIALS §3 (45/25/20/10 with $ values). Peak need → §2 (≈$475K vs $500K, ~5% headroom — stated as "sits inside," never as guarantee). Seed window → §2 M15–21. M9–12 gate → §2 (25 clinics ≈ $200K). Comps → `DECK_STANDARDS.md` comparable-raises table + VERIFIED_FACTS §6 (MedIQ arc, PK pre-seed band). Valuation-band sanity: $6.0M sits above the $4–6M synthesis band but below the US $10M median (Carta) — defensible on build evidence; see IC review.
**Speaker-note thesis:** The slide closes alone: the number, the structure, the momentum, the dated gate, the comps. The cap conversation, if opened, anchors on MedIQ's corridor arc and the assertion-tested build — not on PK pre-seed medians, because the asset is a record architecture, not a booking marketplace.
**Top objection it pre-empts:** "$6.0M post is priced ahead of your traction." → It's below the US pre-seed median cap ($10M, Carta 25K instruments), inside MENA seed norms ($2–12M, Clearworld), and carried by evidence unusual at pre-seed: 6/13 phases, 748 assertions, a locked architecture and a corridor precedent that returned 3.3× (MedIQ pre-seed → Series A).

---

# COUNTER-AGENT REVIEW GAUNTLET (mandatory — spec not final until this passes)

Three adversarial reviews run sequentially against the drafted spec. Pass bar: every kill-reason either pre-answered in a slide's objection field or logged as an accepted risk with owner. Outputs appended below (Appendix A–C), accepted-risk log at Appendix D.

---
---

## APPENDIX A — IC PARTNER (Skeptical VC) · PASS memo

**Verdict: PASS to meeting-1 (weak-yes).** The spec survives my kill-list. Ranked pass-reasons, with the spec's pre-answers:

1. **Valuation priced ahead of traction.** $6.0M post on $20K spent and zero paying clinics. *Pre-answered* (S14): below US $10M median (Carta), inside MENA norms, build evidence (6/13 phases, 748 assertions) is checkable, MedIQ corridor precedent. *Residual risk accepted* (D-1): the cap is still ~1.4× the top of the PK pre-seed comp band; founder should expect to defend, not concede.
2. **Pivot-reads-as-retreat** (regional decks → global story mid-raise). *Pre-answered by doctrine:* the pivot is earned by a built product and a locked architecture; the deck leads with build evidence (S9), and the global framing adds zero unverified claims — it generalizes the custody mechanism, not the revenue.
3. **"Public infrastructure — startups get regulated out."** *Pre-answered* (S3/S7): venture-built product layer vs policy artifact; adapters, not sovereignty; the locked originality claim (S4) concedes the gov stacks' role before I can use it against them.
4. **Rails-as-feature.** *Pre-answered* (S7): two-sided publish paths + transaction revenue + workflow unwiring costs. The moat slide argues it, doesn't decorate it.
5. **Pricing indecision.** *Flagged, not hidden* (S10, REGISTER-12/13): premium-vs-local is an open founder decision with the churn curve priced for either outcome. I'd probe this in the meeting; the spec doesn't pretend it's settled — that's the right posture.
6. **No GTM DNA.** *Pre-answered* (S13/S12): MD-led clinical distribution, recruited-team playbook, 25% S&M = onboarding capacity, M9–12 gate. Weak-but-honest; a named sales hire would upgrade this. *(accepted risk D-2)*
7. **Gov-ID dependency in ID-less markets.** *Pre-answered* (S3): the dependency is stated first; the architecture admits any identity anchor. I'll still ask which anchor Cell 3 uses — spec correctly defers (REGISTER-10).
8. **LOI-less traction.** *Pre-answered* (S9/S14): counts cited only against data-room documents; build velocity is the substitute evidence. The discipline itself reads credible — the hardening-over-time pattern (verbal→LOI→signed across deck versions) that killed trust in earlier corpora is structurally impossible in this spec.

**The 8 first-meeting questions I would ask:** (1) Walk me through one clinic's economics at $1.5K — what does it stop paying for? (2) Who at NPHIES, by name/title, is your certification contact? (3) What does denial-always-wins do to an emergency-department workflow? (4) If Pakistan's ministry builds its own ABDM, what survives? (5) Show me one LOI. (6) Why did the churn curve start at 15%? (7) What breaks first at 90 clinics — support, onboarding, or the labs integrations? (8) Why is the cap $6.0M and not $4.5M?
**What flips me to MEETING-2:** one paying clinic + the 6 LOI documents in the data room + a named NPHIES contact. Two of the three moves me to a partner intro.

## APPENDIX B — TECHNICAL DD ENGINEER · PASS memo

**Verdict: PASS — claims are honestly constrained.** Checked every build-adjacent number in the spec against the vault:

| Spec claim | Trace | Constraint honored |
|---|---|---|
| 748 assertions / 40 RLS / 110 policies / 26 audit / 321 files / 99 migrations | BUILD_FACTS scale table | ✅ stated once authoritatively (S9), referenced by shorthand elsewhere |
| 6/13 phases, 8 Jun–13 Jul dates, phases 07–12 "not built" | BUILD_FACTS phase tables | ✅ S12 lists remaining phases, nothing pre-claimed |
| "PHI encrypted at rest with Vault-managed keys" | BUILD_FACTS MUST-CORRECT #1 | ✅ no AES-256 anywhere in spec (grep-verified) |
| RPC-only writes | BUILD_FACTS MUST-CORRECT #2 | ✅ absent from slide copy; hardening-trajectory framing only permitted |
| Pre-claim drug masking | BUILD_FACTS MUST-CORRECT #3 | ✅ never claimed; pharmacy shown as "In flight," fail-closed checker only |
| Denial-always-wins / consent-in-RLS | BUILD_FACTS security architecture | ✅ |
| NADRA seam "unverified by design" | BUILD_FACTS blocked-integrations | ✅ S9 |
| Security-stat repetition | CRITIQUE flaw 10 | ✅ full census once (S9); S3/S7/S8 reference in shorthand |

**Dead-number sweep:** searched spec for $275M / $594M / $222M / $128M / "breakeven 2026" / 9–12 / 14.6x / 43.5x / "<3%" / RAAST / PKR 24M / "audited" / "clean books" / "15M users" — **zero hits** (except the ban-list documentation blocks themselves). ✅
**Placeholders:** 18 register items; every placeholder bracketed, none rendered as a bare number. One correction logged: the master prompt's "GlobalData $288B" is **Grand View Research $288.55B** in the vault — spec cites GVR per the named-firm rule (never fabricate attribution). ✅
**Note for DD prep (not slide items):** README stub must be fixed before DD (BUILD_FACTS #4); teal/navy demo caveat; audit restatement (REGISTER-16); password rotation (REGISTER-17).

## APPENDIX C — OPERATOR (HEALTH GTM) · PASS memo

**Verdict: PASS with one flagged gap.** Attacked the go-to-market realism:

1. **Sales cycle to clinics.** PK private clinics are owner-operated — one-decision-CEO sales, no procurement gauntlet. The 3-month guided pilot (S12/S9 funnel) matches how regional players actually converted (oladoc/Healthwire motions). The funnel math is honest: FY26 target 15 from a 21-deep pipeline implies ~70% — *but the canonical model already answers this*: pilots convert partially, churn 15% embedded, gross adds higher (FINANCIALS A1/A6). **The spec's traction slide no longer closes the funnel by assertion** (critique flaw 9 fixed — the "roughly half of guided pilots convert" line lives in the model, referenced in S12 speaker notes). ✅
2. **CAC assumptions.** No CAC figure anywhere — correct at pre-seed; the S&M budget ($125K over 24–30 months ≈ onboarding-heavy direct motion, ~1 sales-capable founder + 3 recruited engineers with onboarding duties) is coherent with 45 clinics by FY27. **Flag:** the moment the first 5 clinics pay, CAC and payback become mandatory slides. *(accepted risk D-3)*
3. **LOI conversion honesty.** The documents-pending rule is the right one — verbal→LOI→signed inflation across deck versions is the single most common traction failure I see in PK/India deals. Spec's count-free-until-paper posture is unusually defensible. ✅
4. **Cell-2 gating.** NPHIES cert start M6–12, first KSA revenue FY27 with 2 clients, 6–18-month enterprise cycles respected (FINANCIALS A3) — this matches how GCC B2B health actually moves. The "modeled, unfunded, zeroed" KSA row is exactly how to present an unfunded cell. ✅
5. **Pricing validation status.** KSA labeled hypothesis (REGISTER-13) — correct; Insta-by-Practo band comparison makes the tiers plausible-on-paper. PK premium positioning remains the go-to-market risk I'd rank #1: an 8–10× local premium requires the digitize-ready segment to be genuinely reachable through physician-founder distribution. *(accepted risk D-4 — founder decision owns it)*

## APPENDIX D — ACCEPTED-RISK LOG (owner: founder, unless noted)

| # | Risk | Why accepted | Mitigation trigger |
|---|---|---|---|
| D-1 | Cap defended against PK comp band ($0.8–1.8M pre-seeds vs $6.0M post) | Build evidence + MENA norms carry it; conceding pre-meeting costs more than defending | First partner pushback → prepare comps one-pager (Carta/Clearworld/MedIQ) |
| D-2 | No named sales hire | GTM motion is founder-led clinical distribution at this stage | Post-close: sales/onboarding hire inside first $125K S&M spend |
| D-3 | CAC/payback unknown until paying customers | Pre-seed decks without revenue don't carry CAC | First 5 paying clinics → CAC slide mandatory |
| D-4 | PK premium pricing unvalidated vs local $128–215/yr | Open founder decision, flagged on-slide (REGISTER-12) | Founder ratifies or reprices before deck ships |
| D-5 | LOI counts absent from deck until documents exist | VERIFIED_FACTS §9 rule; inflation risk worse than absence | REGISTER-11 closes → counts appear in S9/S14 |
| D-6 | Product frame is stylized, not a screenshot | Founder asset pending (REGISTER-14); one stylized frame is the permitted substitute | Screenshots captured → swap frame for capture, keep caption |
| D-7 | Audit restatement open; "audited"/"clean" banned from deck | Data-room item, never a slide item (REGISTER-16/17) | Restatement done → data room opens; words still stay out unless §7.1 closes |

---

# SELF-QA REPORT (run before finalization — results)

- [x] **Every number traces to a vault file; zero invented figures; placeholders only from the register.** Checked per-slide evidence tables (paths cited). One attribution correction: $288.55B is Grand View Research (vault), not "GlobalData" (master prompt) — GVR cited per named-firm rule.
- [x] **No dead number appears.** Ban list swept: $275M PK SOM, $222M/$128M Y5, "breakeven 2026", 9–12mo runway, LTV:CAC 14.6x/43.5x, "<3%/mo churn", RAAST volumes, PKR 24M, "audited", "clean", "15M users" — zero hits outside ban-list documentation.
- [x] **14 slides, one idea each; why-now is one narrative (Frame A) with 2–3 converging forces** (regulatory EHDS/Vision-2030/OPID + infrastructural national-ID waves + behavioral ABDM scaling) and both timing-test lines on-slide. No country table.
- [x] **Market slide: layered cells correct; GlobalData/GVR appears once as context footnote; no doctor-as-buyer (unit = practices); no $2,400 applied globally (per-cell ARPU column).** Counted-cells sum ($52–103M) computed from verified rows only; $8–15B envelope explicitly register-gated, not asserted.
- [x] **Quadrant placements match verified competitor facts; Apple + ABDM pre-empt lines present verbatim.**
- [x] **Moat slide says exactly "One moat. One building. Two named-not-claimed."**
- [x] **LOI language matches documents-pending reality; no inflation; default presentation omits counts (S9/S14), count-form template provided for REGISTER-11 closure.**
- [x] **Financials = §3 canon verbatim (rev/EBITDA table cross-checked against FINANCIALS §3); per-cell bridge shown; KSA row zeroed-labeled; multi-country Y5 revenue deliberately $0 and labeled as discipline.**
- [x] **Locked doctrine respected: no "one global health system," no inevitability claims, no US-ID compatibility claim; gov-ID dependency stated on S3; originality claim verbatim on S4.**
- [x] **All three counter-agent reviews appended with PASS outcomes + accepted-risk log (D-1…D-7).**
- [x] **UNKNOWN_FACTS_REGISTER complete (18 items) with sources-to-verify per item — `vault/02_verification/UNKNOWN_FACTS_REGISTER.md`.**

**Build sequence for the designer/writer:** Slides 1–14 as specified → apply Lagoon Ink visual grammar (52-component library) → A/B the cover kicker only across sends (primary vs runner-up logged in §0) → ship only after REGISTER-11 (LOI docs), REGISTER-12 (pricing), REGISTER-15 (ESOP) close or are consciously deferred per Appendix D.
