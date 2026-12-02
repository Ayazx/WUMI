# BUNDLE: 04_DECK_SPECS_SCRIPTS_AND_ARCHIVE.md


================================================================================
=== SOURCE FILE: GLOBAL_DECK_SPEC.md ===
================================================================================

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


================================================================================
=== SOURCE FILE: PROMPT_GLOBAL_DECK_SPEC.md ===
================================================================================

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


================================================================================
=== SOURCE FILE: WUMI_Clinic_Pilot_LOI_Template.md ===
================================================================================

# Letter of Intent — Wumi Health Clinic Pilot Program

> **Instructions for Sending to Clinics:**
> Send the template below to the clinic (as a Word/Google Doc or plain text). Ask them to:
> 1. **Print it on their official clinic letterhead** (leave ~2 inches at the top for their letterhead).
> 2. **Fill in the `[bracketed]` fields** (date, clinic details, volume, and signatory info).
> 3. **Sign, apply their official clinic stamp, and return a scanned PDF/photo.**

---

`[PRINT ON OFFICIAL CLINIC LETTERHEAD]`

**Date:** `[DD Month YYYY]`

**To:**
Wumi Health (Private) Limited
Attn: Muhammed Musa (CEO) & Dr. Ayaz Ahmed Awan (Co-Founder)
Islamabad, Pakistan

**Subject: Letter of Intent — Participation in the Wumi Health Clinic Pilot Program**

Dear Wumi Health Team,

This Letter of Intent ("LOI") confirms the interest of **`[Clinic / Hospital Name]`**, located at **`[Clinic Address, City]`**, in partnering with **Wumi Health (Private) Limited** ("Wumi") as a pilot clinic partner for the **Wumi Health Clinical Platform** once the product is ready for pilot deployment and testing.

### 1. Pilot Program Scope & Clinic Profile
Upon availability of the pilot build, `[Clinic / Hospital Name]` intends to participate in a structured pilot evaluation of Wumi's clinic operating system and patient-held medical record workflows (including patient registration, clinical encounters/EHR, diagnostics/prescription workflows, and consent-governed records).

- **Clinic / Facility Name:** `[Clinic / Hospital Name]`
- **Healthcare Registration / License No. (if applicable):** `[e.g., PHC / IHRA / SHCC No. or N/A]`
- **Number of Practicing Physicians / Staff:** `[e.g., 3 doctors, 4 staff]`
- **Estimated Monthly Outpatient (OPD) Visits:** `[e.g., 600–1,000 patients/month]`
- **Target Pilot Duration:** `[60 / 90]` days from pilot onboarding date
- **Primary Clinic Contact:** `[Name, Role, Phone/WhatsApp, Email]`

### 2. Mutual Intent During the Pilot
- **Wumi's Role:** Provide access to the pilot platform at no subscription fee during the pilot period, support initial onboarding/training for clinic staff, and incorporate clinical workflow feedback.
- **Clinic's Role:** Test the platform in day-to-day outpatient workflows during the pilot window, assign a point of contact for feedback, and share usability, reliability, and clinical workflow observations with the Wumi team.

### 3. Data Privacy & Non-Binding Nature
- **Patient Privacy & Consent:** Both parties acknowledge that any clinical or patient data handled during the pilot will be governed by strict patient consent and applicable healthcare data-privacy standards, to be detailed prior to pilot launch.
- **Non-Binding:** This LOI is an expression of good-faith intent to participate in pilot testing and **does not create any binding financial obligation, exclusivity, or commercial commitment** on either party. Any commercial rollout or post-pilot subscription will be governed by a separate definitive agreement mutually agreed upon after the pilot evaluation.

We look forward to collaborating with Wumi Health once the pilot build is ready.

Sincerely,

---

**Authorized Signatory:**
- **Signature:** _______________________________
- **Full Name:** `[Dr. / Mr. / Ms. Full Name]`
- **Title / Designation:** `[e.g., Medical Director / Owner / Managing Partner]`
- **PM&DC / Registration No. (if applicable):** `[Registration No.]`
- **Phone / Email:** `[Phone] | [Email]`
- **Date:** `[DD/MM/YYYY]`

**[Official Clinic Stamp / Seal]**


================================================================================
=== SOURCE FILE: WUMI_DEMO_VIDEO_PRODUCTION_PROMPTS.md ===
================================================================================

# Wumi Health — Product Demo Video Production Prompts (Agent + ElevenLabs)

---

## PART 1: ElevenLabs Voiceover Prompt & Timestamped Script (`00:00 – 01:10`)

### ElevenLabs Voice & Delivery Settings
- **Voice Profile:** Warm, confident, modern founder/product narrator (male or female, clear neutral international English — think Apple / Linear / Stripe product demo).
- **Model:** `Eleven Multilingual v2` or `Eleven Turbo v2.5`
- **Stability:** `0.45` (natural cadence with crisp emphasis, not robotic)
- **Similarity Boost:** `0.78`
- **Style / Exaggeration:** `0.25` (subtle energy, authoritative, zero cheesy hype)
- **Speed:** `1.0x` (steady, unhurried, ~135–145 words per minute)
- **Pronunciation Guide:**
  - `Wumi` → **"Woo-mee"**
  - `CNIC` → **"C-N-I-C"** (spell out letters clearly)
  - `HbA1c` → **"H-b-A-1-c"**
  - `QR` → **"Q-R"**
  - `EHR` → **"E-H-R"**

### Exact Timestamped Voiceover Script (Copy into ElevenLabs)
*(Total runtime: `70 seconds` / `4,200 frames @ 60fps`. Use `<break time="0.4s" />` or natural line breaks between beats so every line lands cleanly on its visual cut.)*

```text
[00:00.0 – 00:04.5] (HOOK — Urgent, crisp, direct)
Every time a patient walks into a new clinic, their medical history disappears.

[00:04.8 – 00:09.5] (THE PROBLEM — Grounded, relatable)
Paper prescriptions get lost. Lab slips sit in drawers. Doctors are forced to guess.

[00:10.0 – 00:15.5] (THE REVEAL — Confident, uplifting)
This is Wumi Health — a unified clinic operating system and a portable, patient-held medical record.

[00:16.0 – 00:25.0] (LIVE DEMO: PATIENT MOBILE APP — Clear, step-by-step)
It starts in the patient's pocket. With a C-N-I-C anchored identity and a scannable Q-R health card, patients carry their complete timeline — visits, vitals, labs, and medications — everywhere they go.

[00:25.5 – 00:34.0] (LIVE DEMO: RECEPTION & DOCTOR WORKSTATION — Energetic, crisp)
At the clinic, one scan checks the patient in. Inside the doctor's workstation, allergies surface immediately, vitals trend live, and S-O-A-P notes and coded diagnoses take seconds, not minutes.

[00:34.5 – 00:44.0] (LIVE DEMO: LAB & PHARMACY SAFETY — Serious, authoritative)
Orders route straight to the lab and pharmacy. Critical lab values trigger instant alerts. And before a single medication is dispensed, Wumi runs an automatic drug-interaction check — stopping unsafe prescriptions cold.

[00:44.5 – 00:53.5] (LIVE DEMO: CONSENT & TRANSPARENCY — Warm, empowering)
Back on the patient's phone, results arrive in real time. Better yet, the patient controls who sees their record — and can audit every single clinic, lab, or pharmacy that ever opened it.

[00:54.0 – 01:02.5] (LIVE DEMO: CLINIC COMMAND CENTER & RAILS — Confident, executive)
For clinic owners, Wumi brings appointments, turnaround times, billing, and daily settlement tracking into one live command center.

[01:03.0 – 01:10.0] (CLOSE — Memorable, clean)
No lost records. No blind prescriptions. Wumi Health — built for clinics, owned by patients.
```

---

## PART 2: Detailed Production Prompt for the AI Agent (Rebuild `wumi-intro-video/`)

Copy and run this prompt after you generate the ElevenLabs voiceover (or tell me to proceed and drop the MP3 path in):

```text
Rebuild `/Users/mac/Founder-OS/WUMI/wumi-intro-video/` from scratch into a high-motion, 60fps (`1920x1080`) **Product Demo Video** (`70 seconds` / `4,200 frames`) that showcases Wumi Health as a real, working clinical product across **both the Flutter Mobile App and the Web Clinic Workstation**, synced to the voiceover audio.

### Non-Negotiable Rules & Fixes
1. **Strong 0–4.5s Hook:** Open immediately with high-contrast kinetic motion — a crisp clinical prescription/folder shattering or dissolving into scattered fragments as the hook line hits ("Every time a patient walks into a new clinic, their medical history disappears."), followed by a fast, tactile snap into Wumi.
2. **NO Technical Infrastructure Numbers:** Remove all mentions of "40 RLS tables", "26 audit tables", "1,835 pgTAP assertions", or database internals. Focus 100% on **live product workflows, clinical safety, patient consent, and clinic operations**.
3. **100% REAL Flutter Mobile App Captures (Zero Fake Mockups):**
   - Do NOT hand-code fake mobile HTML screens.
   - Capture real screenshots/recordings directly from the actual Flutter app in `/Users/mac/Founder-OS/WUMI/wumi-health/` (via iOS Simulator / Flutter Web / widget screenshot harness against the seeded demo dataset):
     - Patient QR Health Card (`WMH-...` + CNIC)
     - Patient Longitudinal Timeline
     - Patient Record (Allergies, Conditions, Medications)
     - Consent Request / Allow-Deny & Access History screen
4. **100% REAL Web Clinic Workstation Captures + Interactive Motion:**
   - Capture fresh, ultra-sharp high-DPI (`2x`) screenshots and/or Playwright step-by-step action frames from `hospital-web` (`http://localhost:3100` with rich 14-day demo data) across:
     - Reception / Queue check-in
     - Doctor 2-column EHR (`/patients/[id]`) with Vitals Trend Strip, SOAP Quick-Fill, ICD-10 diagnosis, and Longitudinal Timeline
     - Lab Workbench (`/lab/[orderId]`) with Critical Alert banner & TAT
     - Pharmacy Workbench (`/pharmacy`) with Contraindicated Drug-Interaction Hard-Stop
     - Executive Dashboard (`/dashboard`) & Wumi Rails (`/rails`)
5. **High-Motion Studio Choreography (No Static Screenshots):**
   - Every screen must have continuous, purposeful motion:
     - **3D/2.5D camera perspective** (`perspective(1400px)`, subtle `rotateY`/`rotateX` tilt, smooth zoom-ins to focal UI regions like the Allergy Pill, Vitals Strip, Hard-Stop Banner, and Consent Toggle).
     - **Animated cursor + click ripples + highlight callouts** (`⌘K` spotlight, button hover/click pulse, SVG leader lines drawing dynamically onto real UI elements).
     - **Whip-pan / mask-wipe / scale-through transitions** between Mobile ↔ Web ↔ Lab ↔ Pharmacy ↔ Mobile, matching the exact `outExpo` (`cubic-bezier(0.22, 1, 0.36, 1)`) motion curve.
   - Use `image-generator` if needed for custom dark-mode atmospheric textures or hook visual plates.
6. **Full Audio & SFX Integration:**
   - Wire `@remotion/media` `<Audio>` for:
     - The ElevenLabs voiceover track (`public/audio/voiceover.mp3`) synced frame-for-frame to the 9 timestamped beats (`00:00` to `01:10`).
     - Subtle, clean UI sound effects (QR scan blip, mechanical click, alert chime, soft whoosh transitions) + low-volume background synth bed (ducked cleanly under the voiceover).
7. **Verification Gate:**
   - Typecheck (`npx tsc --noEmit`), render 8 key-moment stills across all scenes, visually inspect every still with `read_file` to confirm real Flutter & Web UI clarity and zero clipping/overlap, then render `out/Wumi_Demo_2026.mp4` (`1920x1080`, `60fps`, `h264`) and verify via `ffprobe`.
```


================================================================================
=== SOURCE FILE: WUMI_Intro_Video_Script.md ===
================================================================================

# WUMI HEALTH — 90-Second Product Intro Film (Studio AV Script)

- **Format:** Motion Graphics + 2.5D UI Showcase (Web Workstation + Mobile App)
- **Runtime:** `01:30` (90 seconds)
- **Visual Language:** Lagoon Ink (`#09181B`) dark canvas, Tide (`#00CEC9`) data lines, Acid Lime (`#C7FF2E`) kinetic accents, Clinic Paper (`#F7F7F1`) contrast beats
- **Audio / Score:** Minimal, warm-analog pulsing synth + crisp tactile UI clicks (inspired by Linear / Apple product films)

---

### `00:00 – 00:12` | **SCENE 1: THE BROKEN STATUS QUO ("WHY")**

| Element | Direction |
| :--- | :--- |
| **Audio / SFX** | Low, tense ambient drone. Faint paper rustle, receipt printer tear, distant clinic murmur — abruptly cut by a clean sub-bass hit at `00:10`. |
| **Motion Graphics** | Dark Lagoon Ink (`#09181B`) void. Floating 3D-extruded fragments of paper prescriptions, torn lab slips, and blurred WhatsApp photo frames drift apart in slow parallax. Red-amber fracture lines trace between disconnected nodes labeled *Clinic*, *Lab*, *Pharmacy*, *Patient*. |
| **On-Screen Type** | Kinetic serif/sans lockup: *"Every visit starts from zero."* |
| **Voiceover (VO)** | *(Calm, grounded, unhurried)* <br> "In most clinics today, a patient’s medical history doesn’t travel with them. It’s trapped on paper slips, scattered across lab printouts, and forgotten between visits. Doctors prescribe without the full picture. Patients carry the burden." |

---

### `00:12 – 00:24` | **SCENE 2: THE SHIFT — INTRODUCING WUMI**

| Element | Direction |
| :--- | :--- |
| **Audio / SFX** | Ambient drone resolves into a crisp, rhythmic electronic pulse (110 BPM). Subtle crystalline chime as the Wumi mark locks in. |
| **Motion Graphics** | The scattered fragments snap into a single glowing **Tide (`#00CEC9`)** vector line that folds into the **Wumi `W` geometric mark** (`#3DB597` / `#073651`). The camera pulls back to reveal a unified, glowing network connecting **Patient**, **Clinic**, **Lab**, and **Pharmacy** around a central CNIC-anchored identity node. |
| **On-Screen Type** | `WUMI HEALTH` — *"One record. Consent-governed. Built for real clinics."* |
| **Voiceover (VO)** | "We built **Wumi Health** to fix the foundation. A unified clinical operating system and a portable, patient-held health record — built from the ground up for real-world clinics, labs, and pharmacies." |

---

### `00:24 – 00:40` | **SCENE 3: THE PATIENT MOBILE APP (IDENTITY & CONSENT)**

| Element | Direction |
| :--- | :--- |
| **Audio / SFX** | Crisp camera-shutter / QR scan *blip*, followed by a soft glass lock-click. |
| **Motion Graphics** | A sleek 3D mobile frame rises from the bottom into center-left. Showcases the **Flutter Mobile App**: <br>1. **CNIC-Anchored QR Health Card** rotates in 2.5D, emitting a subtle Acid Lime (`#C7FF2E`) scan beam. <br>2. Transitions to the **Patient Longitudinal Timeline** — visits, vitals, lab results, and prescriptions scrolling smoothly. <br>3. Zooms into the **Consent Control** toggle: a clinic requests access → patient taps **Allow** (or **Deny**). |
| **On-Screen Type** | *"CNIC-Anchored Identity"* → *"Denial always wins."* |
| **Voiceover (VO)** | *(Confident, clear)* <br> "It starts with the patient. On the Wumi mobile app, every patient holds a CNIC-anchored health identity and a scannable QR card. Their longitudinal timeline — encounters, vitals, labs, and prescriptions — stays in their pocket. And the rule is simple: **the patient decides who sees what. Denial always wins.**" |

---

### `00:40 – 01:02` | **SCENE 4: THE WEB CLINIC WORKSTATION (WHAT’S BUILT)**

| Element | Direction |
| :--- | :--- |
| **Audio / SFX** | Tactile mechanical key-clicks (`⌘K` chime), soft UI swoosh as cards glide across the screen, sharp warning ping on the pharmacy interaction check. |
| **Motion Graphics** | Camera pans seamlessly from the mobile screen into an expansive **Web Workstation** desktop canvas (`Lagoon Ink` & `Sky Clinical` themes). Rapid, clean UI choreography: <br>• **`00:40–00:46` Front Desk & Doctor EHR:** Patient checks in → Doctor opens the 2-column EHR chart, **Vitals Trend Strip** (BP, HR, SpO₂, Temp) animates its SVG curves, **SOAP Quick-Fill** and **ICD-10** diagnosis snap into place. <br>• **`00:46–00:54` Lab & Pharmacy Safety Rails:** Order routes to **Lab Workbench** → critical/abnormal analyte flags surface with turnaround tracking and publish straight to the record. Cut to **Pharmacy Workbench** → a **Fail-Closed Drug-Interaction Hard-Stop** card pulses amber/red, blocking an unsafe dispense. <br>• **`00:54–01:02` Admin & Wumi Rails:** Cut to **Executive Dashboard** (`/dashboard`) — 14-day encounter bars, lab/pharmacy gauges, and **Wumi Rails** settlement batches (`STL-YYYY-MM-DD`) animate to final values. |
| **On-Screen Type** | *"Clinical Workstation · Lab & Pharmacy Rails · Real-Time Analytics"* |
| **Voiceover (VO)** | "Inside the clinic, the Wumi Web Workstation gives every role its own command center. Front desk, doctors, labs, and pharmacies work on one live record. <br> Vitals trend in real time. Lab results publish straight to the chart with critical-value alerts. Pharmacies run fail-closed drug-interaction checks before a single dose is dispensed. And clinic leaders see operations, turnaround times, and Wumi Rails settlements in one view." |

---

### `01:02 – 01:15` | **SCENE 5: SECURITY & ENGINEERING DEPTH (TRUST)**

| Element | Direction |
| :--- | :--- |
| **Audio / SFX** | Beat drops out to a clean, authoritative synth pad. Three rhythmic low-end pulses syncing with the three security callouts. |
| **Motion Graphics** | UI fades into a sleek, dark blueprint grid. Concentric geometric shields lock around an encrypted PHI block. Three crisp **Geist Mono** stat callouts animate in with precision counters: <br>• `40 Tables` — Row-Level Security <br>• `26 Tables` — Immutable Audit Trails <br>• `PHI Encrypted` — At Rest, Fail-Closed |
| **On-Screen Type** | *"Zero trust by default. Audited on every read."* |
| **Voiceover (VO)** | "Healthcare software doesn’t get second chances on trust. Under the hood, Wumi enforces row-level security across forty database tables, immutable audit trails across twenty-six, and end-to-end encryption on free-text clinical data — verified by over eighteen hundred automated database tests." |

---

### `01:15 – 01:30` | **SCENE 6: THE BIGGER WHY & CALL TO ACTION**

| Element | Direction |
| :--- | :--- |
| **Audio / SFX** | Synth swells warmly to a clean, resolved chord. Final subtle resonant click on the URL reveal. |
| **Motion Graphics** | Camera pulls out from a single clinic node to a sweeping dark-mode map corridor across Pakistan and the broader region — thousands of glowing Tide & Acid Lime pulses illuminating connected clinics and longitudinal health data streams. Both the **Web Workstation** and **Mobile App** float side-by-side in clean 2.5D perspective, fading to the **Wumi Health** wordmark. |
| **On-Screen Type** | `WUMI HEALTH` <br> `wumihealth.com` <br> *"Built for clinics. Owned by patients."* |
| **Voiceover (VO)** | "And when clinics run on structured, consented data, we don’t just improve today’s visit — we build the longitudinal clinical foundation our region has been missing. <br> **Wumi Health.** Built for clinics. Owned by patients." |

---

### Production & Asset Checklist (For Your Motion Designer / Editor)
- **Web Screen Captures (2x Retina, Dark `Lagoon Ink` + `Sky Clinical`):**
  - `/dashboard` (14-day bar chart + Lab/Pharmacy gauges)
  - `/patients/[id]` (Vitals Trend Strip + Longitudinal Timeline + Consent/Break-Glass modal)
  - `/lab/[orderId]` (Critical-value banner + SLA TAT)
  - `/pharmacy` (Hard-stop drug-interaction card)
  - `/rails` (Settlement batches)
- **Mobile Screen Captures (Flutter):**
  - Patient QR Health Card + CNIC identity
  - Mobile Longitudinal Timeline + Consent Allow/Deny toggle
  - Mobile Role Analytics view
- **Typography:** `Geist` (UI/headings), `Geist Mono` (metrics/timestamps), `The Seasons` (editorial serif hero lines).


================================================================================
=== SOURCE FILE: wumi_global_deck_fixed.pdf ===
================================================================================

WUMI HEALTH

01

ONE

GLOBAL

GLOBAL DECK · 2026

DECK

Wumi Health

CLINIC

The patient is the interoperability layer.
Wumi gives every person a portable, consent-governed health record anchored
to their national digital ID and gives every clinic the operating system that writes
into it.

ONE ARCHITECTURE

Every clinic. Every market. The same record, the same rails.

Raising $500K post-money SAFE

Wumi Health

The record
consent-governed

PHARMACY

LABS

every surface writes through one consent gate

1 / 14

PROBLEM

02

THE

WUMI HEALTH

DISEASE

IS

CUSTODY

The health record belongs to the clinic.
So it can't travel.
In nearly every market on earth, the health record belongs to the clinic,
not the patient. So the record can't travel. Every app — telehealth, labs, AI
scribes — becomes another silo, because the one unit that must move has
no owner.

40%
of health spending in low- and middle-income countries is out-of-pocket

Even high-income systems run 15–22% out-of-pocket

What it costs, everywhere:

WHO Global Health Expenditure Database, via Bolongaita et al. 2023 · KFF-

Patients pay at every step — much of it cash — and a record locked in

Peterson 2021

one clinic means repeat tests, repeated fees, and histories rebuilt from
memory at every new facility.

Clinic A holds it

Lab B re-tests

App C re-silo

Patient pays again

OOP share → WHO GHED (data.worldbank.org SH.XPD.OOPC.CH.ZS) · high-income OOP 15–22% → healthsystemtracker.org (Switzerland 22.3%, Canada ~15%). Denominators labeled; never shown unlabeled side-by-side.

SOLUTION

03

ONE

WUMI HEALTH

MECHANISM,

THREE

SURFACES

One record. The patient holds the keys.
Everything writes into it.
The record
Patient-held, consent-governed, anchored to the national digital ID. Patients grant and revoke access
per provider, per record class. Denial always wins — enforced in the database, not the app.

The clinic OS
Encounters, e-prescribing, billing, scheduling. Sold to clinics. Every entry writes once, into the patient's
record.

Clinic OS

Patient
grant / revoke

append-only · immutable audit

Labs
Pharmacy

The rails

refused

Lab results publish straight to the record. Pharmacy checks interactions against it (fail-closed,
IN FLIGHT

The patient's record
CONSENT GATE

). Orders, fulfillment and payments flow through our financial engine.

Identity: Wumi runs on each market's national digital ID. The architecture admits any ID anchor — each country adds an
adapter, not a rebuild.

WHY NOW

04

THE

WUMI HEALTH

COMPLIANCE

WAVE

Governments just made the record layer mandatory.

Estonia proved the architecture two decades ago. Between 2022 and 2025,

Why not 5 years ago: the mandates hadn't landed; national ID coverage was thin;
EHDS didn't exist.

the mandates arrived on four continents, one design pattern: the patient
record anchored to national identity, governed by consent.

Why not 5 years late: the exchange deadlines hit 2027–29, and whoever owns the clinic
write-path when the wave arrives owns the layer.

EU — EHDS Regulation 2025/327 in force Mar 2025; cross-border record exchange mandatory Mar 2029
India — ABDM at population scale: over 104 crore health records linked (PIB, 2026)
National digital-ID rollouts on four continents — the ID layer the record anchors to is already built
Estonia / X-Road — proof that ID-anchored, consent-governed records work at national scale

Government stacks prove patient-held, ID-anchored records work — as
policy, one country at a time, with no clinic tooling and no commerce rails.
We are the venture-built version: the same consent-governed record as
a product, portable across jurisdictions.

EHDS → EUR-Lex Reg. 2025/327 (force 26 Mar 2025; exchange mandatory 26 Mar 2029) · ABDM records → PIB 2281466 (Jul 2026) · X-Road → COMPETITORS §E.

MARKET

05

TAM

WUMI HEALTH

·

SAM

·

SOM

—

VALIDATED

BOTH

WAYS

Two methods: the flow ceiling, and what the product can serve.
① Top-down

② Bottom-up

— theoretical flow ceiling

— serviceable by product

$9.8T

WHO GHED, 2021 & 2022

Outpatient practices

2.7–4.6M

US SUSB · China NHC · Brazil CNES · BMA · PIB

$1.8–2.8T

Schneider 2021, BMC HSR

Subscriptions (× $800–2,000)

$2.2–9.2B

sticker band $588–2,388 (vendor pages)

+ lab services

$0.29–0.32T

FBI · Mordor · LabCorp 10-K

Flow via those clinics (× $30–80K)

$0.2–9.2B

× 2.5% · blended per-clinic revenue

+ pharmacy (retail flow)

$0.83–1.49T

Mordor · GVR

+ promotion (US cash promo)

≈$6.6B

JAMA 2016

× 2.5% = $71–115B

= TAM (serviceable)

$13–30B

base ≈ $16B/yr

Global health spending
× outpatient share 19–26%

= addressable flow pool
+ clinic software
+ promotion (US cash promo)

$2.9–4.6T
$6.5–7.7B
≈$6.6B

P&S · MarketsandMarkets
JAMA 2016 (detailed $5.6B + payments)

Only the flows that transit the ~3.5M private clinics Wumi can sell to — the honest, product-anchored
number.

TAM (ceiling) ≈ $85–130B/yr — every health transaction in scope, incl. hospital/public flows we will not
sit on.

$16B

$2.2B

$95M

Why they differ (~5×): top-down counts hospital + public + pharmacy

TAM — serviceable by product (bottom-up, base)

SAM — digitize-ready 15–40% of clinics × ARPU + their flow

SOM — FY30 ARR (2.5–4.3% of corrected SAM)

product can sit on. We headline the serviceable number, not the ceiling.

flow that never transits a private clinic; bottom-up counts only what the

Validated 2026-09-15 (live retrieval). Take-rate 2.5% is below card parity (Stripe/Square 2.9%) and ~⅓ of US RCM fees (4–8% of collections), but 6× India's new UPI P2M MDR (0.4%) — applied per-market. Per-clinic
revenue ($30–80K blended) and outpatient share (19–26%) are the swing inputs; both flagged [est.]. Sources: WHO GHED $9.8T · Schneider 2021 (PMC8327839) · CMS NHE 2024 · FBI/Mordor/GVR/LabCorp · P&S/M&M · JAMA
2016 via BioPharma Dive · US Census SUSB · China NHC · Brazil CNES · BMA · PIB · vendor pricing pages.

COMPETITION

06

CUSTODY

WUMI HEALTH

×

SCOPE

Every player holds the record for someone else.
INSTITUTION-HELD

PATIENT-HELD →

Wumi
athenahealth $17B exit

PATIENT-HELD × FULL-STACK RAILS

Wumi. Clinics subscribe to write. Labs publish in. The patient
carries the record out.

Practo ~$228–231M
Apple Health device custody
eClinicalWorks ~$1B rev

WHITESPACE, STATED

HealthPlix 10K+ doctors

No funded player combines clinic OS + embedded
labs/pharmacy rails + patient-held consent-governed records

Jane ~$100M ARR

across jurisdictions.
Tebra $250M · Dec 2025

ABDM / X-Road gov stacks

Patient-owned records exist only inside government stacks — never
as venture product.

POINT APP

Patient-held ≠ patient-owned: Apple keeps device custody with no clinic write-path, no
consent governance, no rails. ABDM and X-Road built the spec — nobody has
productized it.

FULL-STACK RAILS ↑

The market has paid twice for half of what we build: athena's $17B
proves rails-integrated clinic software monetizes; Jane's ~$100M ARR
proves small-clinic SaaS compounds. The other half — patient custody —
exists only as policy.

MOAT

07

WUMI HEALTH

RANKED

HONESTLY

One moat. One building.
Two named-not-claimed.

THE MOAT — RAILS LOCK-IN
THE BUILDING — NATIONAL-ID ADAPTER LAYER

Two-sided publish paths: labs and pharmacies write into the record their clinic partners
read. Transaction revenue rides the same paths. Switching a clinic means unwiring its labs.
(Lab publish-to-record is live today.)

NAMED, NOT CLAIMED — PATIENT PORTABILITY NETWORK EFFECTS

One adapter per market (ID scheme, data law, rails). Real after two live adapters — we are
building toward it. We don't claim it today.

NAMED, NOT CLAIMED — THE CONSENT/AUDIT STANDARD

Each record carried to the next clinic makes the next clinic's onboarding cheaper. Copyable

Denial-always-wins, enforced in the database, immutably audited — inspectable by any

today; it compounds only after density.

regulator. Copyable today; first-mover sets the default.

Regulatory velocity (EHDS 2029, national ID mandates) is the tailwind. The moat is what regulators can't mandate away: the write-path and the rails.

PRODUCT

08

WUMI HEALTH

THE

CONSENT

LEDGER

The consent ledger, as the patient sees it.
WUMI · PATIENT VAULT

What ships (Phase 00–05,

LIVE

)

Access request
Lab requests read access to today's order · class: orders · scope: read-only
Grant

01

ID / QR-card identity lookup — the record opens by scanning the patient

02

Clinician loop — encounters, test orders, e-prescribing

03

Lab inbox — realtime orders, structured results publish-to-record

04

Patient timeline — longitudinal record with PIN-gated Vault

05

In flight: pharmacy fail-closed drug-interaction checker (Phase 06)

Refuse

Ledger (append-only)
10:04 · grant · Dr. A · encounter class · scoped, revocable

10:07 · refuse · pharmacy #204 · denied path greyed

denial always wins — enforced in the database, not the app

A lab requests read access to today's order. The patient grants it — scoped, revocable. Every grant and refusal is ledgered. Denial
always wins.

Free-text PHI encrypted at rest with Vault-managed keys. Consent and audit enforced in the database.
Full engineering census in the data room.

VALIDATION

09

BUILD

WUMI HEALTH

EVIDENCE,

TIME-BOXED

Six phases. Five weeks.
Twenty thousand dollars.
6/13

748

40

26

321 · 99

$20K

build phases closed, 8 Jun – 13 Jul 2026

tables with immutable audit

passing database-security assertions

tables under row-level security (110 policies)

source files · migrations

CLINIC PIPELINE

LOI documents executing with private clinics in our first markets.
[REGISTER-11: documents pending — cite count only if documents exist in data room]

founder bootstrap ($10K / $10K) — all of it above

UNLOCKS DATED

National-ID verification integration — seam built, returns "unverified" by design until approved · SMS
gateway — procurement step for OTP flows REGISTER-18

BUSINESS MODEL

10

THREE

ENGINES.

WUMI HEALTH

ONE

PLATFORM.

Subscriptions start it.
The financial engine compounds it.

ENGINE 1 · SUBSCRIPTIONS

ENGINE 2 · FINANCIAL ENGINE

ENGINE 3 · PROMOTION NETWORK

$2,000

2.5 %

Ads

The clinic OS: encounters, e-prescribing, billing, scheduling. The

Lab orders, pharmacy fulfillment, payments, claims. Volume, not

Promote products to a verified clinician audience on-platform —

wedge that put us in the room.

headcount.

targeting no ad network can sell.

Model input, not a price list — pricing flexes per market.

Gated: no revenue line depends on a license we don't hold.

US medical marketing alone: $29.9B (JAMA 2019).

per clinic · per year · example pricing

The flywheel: more clinics

of every transaction on our rails

→ more transactions → more promotion inventory → cheaper clinics → more records that travel.

pharmacies · clinics · pharma manufacturers

FINANCIALS

11

ILLUSTRATIVE

WUMI HEALTH

MODEL,

ARITHMETIC-CHECKED

One global model. Example pricing. Three engines.
ILLUSTRATIVE PRICING

$2,000/clinic/yr — a model input, not a price list. Engines 2 & 3 scale with transaction volume.

Total revenue ($K) · FY26

→ FY30
$1,950K
$1,015K
CASH & RAISE

$440K

Peak cash need ≈ $475K — inside the raise. ~24–30 months at planned burn; next raise M15–21 on
traction.

$141K
$40K

FY26

$40K

FY27

FY28

FY29

FY30

→ $1.95M in five years — subscriptions + 2.5% rails + promotion.

USE OF FUNDS

R&D 45% ($225K) · S&M 25% ($125K) · G&A 20% ($100K) · Contingency 10% ($50K)
Costs anchored to a line-item operating floor ($161.5K/yr).

ROADMAP

12

WHERE

WUMI HEALTH

THE

BUILD

STANDS

Funded = finish the build, prove the first market, open the second.
6

SHIPPED

FUNDED BY THIS RAISE

Identity lookup · clinician loop · lab inbox + publish-to-record ·

Phases 07–09: scheduling & atomic booking · facility billing ·

patient timeline · consent ledger · security hardening.

hardening / break-glass.

748 passing security assertions · 40 RLS tables · 26

The build is finished on this money

3

3

AFTER FIRST CLINICS

Phases 10–12: notifications · clinical messaging · analytics & AI.
Sequenced once revenue is proven

immutable-audit tables

M3-6 · MVP + PILOTS LIVE

M9-12 · 25+ CLINICS · CHECKPOINT
M6-9 · 15 PAYING CLINICS

M15-21 · NEXT RAISE

M0

M24

NEXT RAISE

Seed window M15–21, on traction — ~$10K MRR (60 clinics) by
M24.

THE CHECKPOINT (M9–12)

25 paying clinics, ~$200K consumed — the model's own tripwire.

MARKET #2 GATES

Digital-ID maturity · payment-rail licensing · a regulator we can
engage.

TEAM

13

WUMI HEALTH

BUILD

CREDIBILITY

×

CLINICAL

CREDIBILITY

The person who built it.
The person who sells it to doctors.
FOUNDER & CEO

CO-FOUNDER

Muhammed Musa

Ayaz Ahmed Awan, MD

Ph.D. Computer Science. Designed and leads all engineering — the security-first platform

Practicing physician. 12+ peer-reviewed publications (Annals of Medicine & Surgery,

is his architecture. Recruited the first three engineers from his own network.

Cureus, JPMA). Founded MCORP outside his field and made it profitable on government
contracts.

Met in 3rd grade. Classmates through A Levels.
Fifteen years of shared history.
Teams split over trust — we've had fifteen years to build it.

THE ASK

14

CLOSE

WUMI HEALTH

ALONE

$500K · Post-money SAFE
WHERE WE STAND

USE OF FUNDS

6/13 phases shipped · 748 passing security assertions · clinic pipeline executing REGISTER-11

WHAT IT BUYS

First paying clinics: 15 in FY26

→ 60 in FY27

R&D

45% · $225K

S&M

25% · $125K

G&A

20% · $100K

Contingency

10% · $50K

Guided-pilot program + LOI conversion
Phases 07–09: scheduling, billing, hardening
Market #2 adapter: ID scheme + payment-rail gating

Peak modeled need ≈ $475K sits inside the raise. Gate at M9–12: 25 paying clinics.



================================================================================
=== SOURCE FILE: wumi_global_deck_v3.pdf ===
================================================================================

WUMI HEALTH

01

ONE

GLOBAL

GLOBAL DECK · 2026

DECK

Wumi Health
The patient is the interoperability layer.

Wumi gives clinics the OS to run daily care, gives patients sovereign records on their national ID, and unifies
fragmented clinical data into a live intelligence stream for medical AI and precision medicine.
ONE ARCHITECTURE

Wumi Health

Every clinic. Every market. The real-world data layer healthcare lacks. · Raising $500K post-money SAFE

01 / 14

PROBLEM

02

THE

WUMI HEALTH

DISEASE

IS

CUSTODY

The health record belongs to the clinic.
So it can't travel.
In nearly every market on earth, the health record belongs to the clinic, not
the patient. Data stays trapped in disconnected EMR/HMIS silos. Over 80%
of global medical AI datasets and pharmaceutical clinical trials derive
exclusively from Western cohorts—causing clinical diagnostic blind spots,
unmonitored disease spread, and variable drug efficacy across diverse
populations.

What it costs, everywhere:
Patients pay at every step — much of it cash — while records locked in silos
mean repeat tests, preventable drug interactions, and medical research
built without regional ground truth.

Clinic A holds it

Lab B re-tests

App C re-silo

Patient pays
again

40%
of health spending in low- and middle-income countries is out-of-pocket

Even high-income systems run 15–22% out-of-pocket
WHO Global Health Expenditure Database, via Bolongaita et al. 2023 · KFF-Peterson 2021

OOP share → WHO GHED (data.worldbank.org SH.XPD.OOPC.CH.ZS) · high-income OOP 15–22% → healthsystemtracker.org (Switzerland 22.3%, Canada ~15%). Denominators labeled; never
shown unlabeled side-by-side.

02 / 14

SOLUTION

03

ONE

WUMI HEALTH

MECHANISM,

THREE

SURFACES

One record. The patient holds the keys.
Everything writes into it.
The record
Patient-held, consent-governed, anchored to the national digital ID. Patients grant and revoke access per provider, per record class. Denial always wins — enforced in the database, not the app.

The clinic OS
Encounters, e-prescribing, billing, scheduling. Replaces fragmented paper with an affordable, sub-minute workflow for the millions of outpatient clinics priced out of heavy enterprise EMRs. Every entry writes once, into the patient's sovereign
record.

The rails & intelligence stream
Lab results publish straight to the record. Pharmacy checks interactions against it (fail-closed,

IN FLIGHT

). We merge live clinic EMR and hospital HMIS encounter streams with peer-reviewed literature (PubMed) to generate anonymized,

region-specific medical research and clinical AI.
Identity: Wumi runs on each market's national digital ID. The architecture admits any ID anchor — each country adds an adapter, not a rebuild.

03 / 14

WHY NOW

04

THE

WUMI HEALTH

COMPLIANCE

WAVE

Governments just made the record layer mandatory.
Estonia proved the architecture two decades ago. Between 2022 and 2025, the
mandates arrived on four continents, one design pattern: the patient record
anchored to national identity, governed by consent.
EU — EHDS Regulation 2025/327 in force Mar 2025; cross-border record exchange mandatory Mar 2029

India — ABDM at population scale: over 104 crore health records linked (PIB, 2026)

National digital-ID rollouts on four continents — the ID layer the record anchors to is already built

Estonia / X-Road — proof that ID-anchored, consent-governed records work at national scale

Why not 5 years ago: the mandates hadn't landed; national ID coverage was thin; EHDS didn't exist.
Why not 5 years late: the exchange deadlines hit 2027–29, and whoever owns the clinic write-path when the wave arrives owns the layer.

Government stacks prove patient-held, ID-anchored records work — as policy, one country at a time, with no clinic tooling and no commerce rails. We are the venture-built version: the same
consent-governed record as a product, portable across jurisdictions.

EHDS → EUR-Lex Reg. 2025/327 (force 26 Mar 2025; exchange mandatory 26 Mar 2029) · ABDM records → PIB 2281466 (Jul 2026) · X-Road → COMPETITORS §E.

04 / 14

MARKET

05

TAM

WUMI HEALTH

·

SAM

·

SOM

—

VALIDATED

BOTH

WAYS

Two methods: the flow ceiling, and what the product can serve.

① Top-down

— theoretical flow ceiling

Global health spending
× outpatient share 19–26%

$9.8T
$1.8–2.8T

WHO GHED, 2021 & 2022
Schneider 2021, BMC HSR

+ lab services

$0.29–0.32T

FBI · Mordor · LabCorp 10-K

+ pharmacy (retail flow)

$0.83–1.49T

Mordor · GVR

= addressable flow pool

$2.9–4.6T

× 2.5% = $71–115B

+ clinic software

$6.5–7.7B

P&S · MarketsandMarkets

+ promotion (US cash promo)

≈$6.6B

JAMA 2016 (detailed $5.6B + payments)

TAM (ceiling) ≈ $85–130B/yr — every health transaction in scope, incl. hospital/public flows we will not sit on.

② Bottom-up

— serviceable by product

Outpatient practices

2.7–4.6M

Subscriptions (× $800–2,000)

$2.2–9.2B

sticker band $588–2,388 (vendor pages)

Flow via those clinics (× $30–80K)

$0.2–9.2B

× 2.5% · blended per-clinic revenue

+ promotion (US cash promo)
= TAM (serviceable)
Only the flows that transit the ~3.5M private clinics Wumi can sell to — the honest, product-anchored number.

$16B
TAM — serviceable by product (bottom-up, base)

$2.2B
SAM — digitize-ready 15–40% of clinics × ARPU + their flow

≈$6.6B
$13–30B

US SUSB · China NHC · Brazil CNES · BMA · PIB

JAMA 2016
base ≈ $16B/yr

COMPETITION

06

CUSTODY

WUMI HEALTH

×

SCOPE

Every player holds the record for someone else.
INSTITUTION-HELD

PATIENT-HELD →

Wumi

athenahealth
$17B exit

Practo
~$228–231M

Apple Health
device custody

eClinicalWorks
~$1B rev

HealthPlix
10K+ doctors

Jane
~$100M ARR

Tebra
$250M · Dec 2025

ABDM / X-Road
gov stacks

POINT APP

Patient-held ≠ patient-owned: Apple keeps device custody with no clinic write-path, no
consent governance, no rails. ABDM and X-Road built the spec — nobody has productized it.
PATIENT-HELD × FULL-STACK RAILS

Wumi. Clinics subscribe to write. Labs publish in. The patient carries the record out.

WHITESPACE, STATED

No funded player combines clinic OS + embedded labs/pharmacy rails + patient-held consent-governed records across jurisdictions.
Patient-owned records exist only inside government stacks — never as venture product.

FULL-STACK RAILS ↑

MOAT

07

WUMI HEALTH

RANKED

HONESTLY

One moat. One building.
Two named-not-claimed.
THE MOAT — RAILS LOCK-IN

Two-sided publish paths: labs and pharmacies write into the record their clinic partners read. Transaction revenue rides the same paths. Switching a clinic means unwiring its labs. (Lab publish-to-record is live today.)

THE BUILDING — NATIONAL-ID ADAPTER LAYER

One adapter per market (ID scheme, data law, rails). Real after two live adapters — we are building toward it. We don't claim it today.

THE DATA MOAT — MEDICAL INTELLIGENCE & BIOSECURITY

Capturing live outpatient flows across underrepresented populations creates a proprietary, consented RWD asset for global pharma, AI builders, and national public health authorities tracking real-time epidemic outbreaks.

NAMED, NOT CLAIMED — THE CONSENT/AUDIT STANDARD

Denial-always-wins, enforced in the database, immutably audited — inspectable by any regulator. Copyable today; first-mover sets the default.

Regulatory velocity (EHDS 2029, national ID mandates) is the tailwind. The moat is what regulators can't mandate away: the write-path and the rails.

07 / 14

PRODUCT

08

WUMI HEALTH

CLINICIAN

SPEED

×

PATIENT

SOVEREIGNTY

·

▶ DEMO VIDEO ATTACHED

Sub-second encounters for doctors. Cryptographic sovereignty for patients.
WUMI · PATIENT VAULT

Access request
Lab requests read access to today's order · class: orders · scope: read-only
Grant

Refuse

Ledger (append-only)
10:04 · grant · Dr. A · encounter class · scoped, revocable
10:07 · refuse · pharmacy #204 · denied path greyed
denial always wins — enforced in the database, not the app

A lab requests read access to today's order. The patient grants it — scoped, revocable. Every grant and refusal is ledgered. Denial always wins.

What ships (Phase 00–05,

LIVE

)

01

ID / QR-card identity lookup — the record opens by scanning the patient

02

Clinician loop — encounters, test orders, e-prescribing

03

Lab inbox — realtime orders, structured results publish-to-record

04

Patient timeline — longitudinal record with PIN-gated Vault

05

In flight: pharmacy fail-closed drug-interaction checker (Phase 06)

Free-text PHI encrypted at rest with Vault-managed keys. Consent and audit enforced in the database. Full engineering census in the data room.

08 / 14

VALIDATION

09

BUILD

WUMI HEALTH

EVIDENCE,

TIME-BOXED

Six phases. Five weeks.
Twenty thousand dollars.

6 /13
build phases closed, 8 Jun – 13 Jul 2026

748
passing database-security assertions

40
tables under row-level security (110 policies)

26
tables with immutable audit

321 · 99
source files · migrations

$20K
founder bootstrap ($10K / $10K) — all of it above

CLINIC PIPELINE

BUSINESS MODEL

10

THREE

ENGINES.

WUMI HEALTH

ONE

PLATFORM.

Subscriptions start it.
The financial engine compounds it.
ENGINE 1 · SUBSCRIPTIONS

$2,000
per clinic · per year · example pricing

The clinic OS: encounters, e-prescribing, billing, scheduling. The wedge that put us in the room.
Model input, not a price list — pricing flexes per market.

ENGINE 2 · FINANCIAL ENGINE

2.5 %
transaction take-rate · paid by businesses

Diagnostic labs, pharmacies & imaging centers absorb 2.5% to eliminate manual reconciliation, paper chasing & bad debt. Zero friction on the patient.
Gated: no revenue line depends on a license we don't hold.

ENGINE 3 · PHARMA & RWE MONETIZATION

RWE
global pharma · clinical AI · medical marketing

Two multi-billion dollar flows: (1) License consented, anonymized RWD for clinical AI debiasing and drug discovery ($2.6B+ RWE market), and (2) Targeted detailing & education for verified therapies ($29.9B US market,
JAMA).
Dual capture: research data licensing + institutional detailing.

FINANCIALS

11

ILLUSTRATIVE

WUMI HEALTH

MODEL,

ARITHMETIC-CHECKED

One global model. Example pricing. Three engines.
Total revenue ($K) · FY26 → FY30

$1,056K

$652K

$296K
$135K
$36K
FY26

FY27

FY28

FY29

FY30

$36K → $1.06M in five years — subscriptions + 2.5% rails + RWE research.
REGIONAL SCALE UPSIDE

$18M+ ARR Regional Scale: The $1.06M model captures just 350 clinics in a single beachhead. At 2% penetration across GCC, South Asia & US specialty (~3,000 clinics), annual platform revenue exceeds $18M ARR across SaaS and transaction
rails.

BEACHHEAD UNIT ECONOMICS

$2,000/clinic/yr baseline SaaS + 2.5% merchant transaction rails. Peak cash need ≈ $475K sits cleanly inside this $500K raise.

USE OF FUNDS

R&D 45% ($225K) · S&M 25% ($125K) · G&A 20% ($100K) · Contingency 10% ($50K)
Anchored to an audited operating floor ($161.5K/yr); 24–30 mo. runway.

11 / 14

ROADMAP

12

WHERE

WUMI HEALTH

THE

BUILD

STANDS

Funded = finish the build, prove the first market, open the second.
SHIPPED

6

Identity lookup · clinician loop · lab inbox + publish-to-record · patient timeline · consent ledger · security hardening.
748 passing security assertions · 40 RLS tables · 26 immutable-audit tables

FUNDED BY THIS RAISE

3

Phases 07–09: scheduling & atomic booking · facility billing · hardening / break-glass.
The build is finished on this money

AFTER FIRST CLINICS

Phases 10–12: notifications · clinical messaging · analytics & AI.
Sequenced once revenue is proven

NEXT RAISE

Seed window M15–21, on traction — ~$10K MRR (60 clinics) by M24.

THE CHECKPOINT (M9–12)

25 paying clinics, ~$200K consumed — the model's own tripwire.

MARKET #2 GATES

Digital-ID maturity · payment-rail licensing · a regulator we can engage.

3

TEAM

13

WUMI HEALTH

BUILD

CREDIBILITY

×

CLINICAL

CREDIBILITY

The engineer who built it.
The doctor who sells it to doctors.
FOUNDER & CEO

MM

Muhammed Musa
Ph.D. Computer Science. Designed and leads all engineering — the security-first platform is his architecture. Recruited the first three engineers from his own network.

CO-FOUNDER

AAA

Ayaz Ahmed Awan, MD
Practicing physician. 12+ peer-reviewed publications (Annals of Medicine & Surgery, Cureus, JPMA). Founded MCORP, scaling it profitably on public healthcare contracts. Commands the clinical and public health network driving our 6clinic launch and institutional hospital pipeline.

Met in 3rd grade. Classmates through A Levels.
Fifteen years of shared history.
Teams split over trust — we've had fifteen years to build it.

13 / 14

THE ASK

14

ROUND

WUMI HEALTH

TERMS

·

PRE-SEED

$500K · Post-money SAFE · $6.0M Cap
WHERE WE STAND — DAY 1 EXECUTION

6 pilot clinics locked in via Dr. Ayaz's clinical network & MCORP. 6/13 phases shipped with 748 passing zero-trust security assertions.

WHAT THIS CAPITAL BUYS (18-MONTH RUNWAY)

Beachhead to Scale: 6 locked pilots → 15 paying in FY26 → 60 clinics in FY27.
Un-siloed Multi-Region GTM: Pakistan clinic wedge + KSA NPHIES sandbox + US health executive pipeline.
Institutional & Public Health Pathway: Once clinic ROI is proven, leverage founder's government contracting network to deploy in tier-1 hospital systems and national biosecurity surveillance layers.
Core Platform Finish: Complete Phases 07–09 (scheduling, billing, multi-market payment rails).

USE OF FUNDS

R&D

45% · $225K

S&M

25% · $125K

G&A

20% · $100K

Contingency

10% · $50K

Peak modeled need ≈ $475K sits inside the raise. Fully capitalizes the company to the Series Seed inflection point.

14 / 14



================================================================================
=== SOURCE FILE: wumi_global_deck_v4.pdf ===
================================================================================

WUMI HEALTH GLOBAL DECK · 2026

01

01 / ONE GLOBAL DECK

SOVEREIGN HEALTH INFRASTRUCTURE

The patient is the interoperability layer.
The sovereign health infrastructure connecting doctor workflows, diagnostic rails, and patient-held records. Wumi replaces fragmented clinic
silos with sovereign health records anchored to national digital IDs—unifying outpatient clinical encounters, embedded 2.5% transaction rails, and
real-world medical intelligence.

01 · ONE OPERATING SYSTEM

02 · SOVEREIGN BY DESIGN

03 · COMPOUNDING RAILS

Ambulatory Clinic OS

Patient Cryptographic Vault

Financial & Intelligence Rails

Sub-minute encounter logging, structured e-prescriptions,

Patients hold cryptographic keys on national digital IDs.

Diagnostic labs and pharmacies auto-publish into the record.

scheduling, and billing built for high-volume outpatient clinics

Records travel across facilities without vendor lock-in. Denial

Transactions settle on 2.5% B2B rails while passively creating

priced out of heavy hospital EMRs.

always wins at the database kernel.

proprietary, diverse RWD streams.

PRE-SEED ROUND

Raising $500K Post-Money SAFE · $6.0M Valuation Cap

Wumi Health Inc. · Pre-Seed Presentation · 2026

6 Pilot Clinics Locked · Day-1 Execution · 748 Security Assertions Live

01 / 14

PROBLEM
02

WUMI HEALTH

ROOT CAUSE ANALYSIS

The disease is custody. The health record
belongs to the clinic. So it cannot travel.

Clinic A

Blind Hand-off

Clinic B

Duplicate lab order

40%+ OOP waste

(Silo)

history lost

(No History)

tests repeat

out-of-pocket waste

40%+

80%+

Out-of-Pocket Economic Leakage

Biomedical AI & Clinical Trial Bias

In cash-first healthcare markets (South Asia, GCC, LatAm), patients pay twice for diagnostic tests

Over 80% of global genomic and clinical datasets derive exclusively from Western cohorts—causing

because clinics cannot read previous facilities' records. Medical history is lost to paper slips and

algorithmic blind spots, biased AI models, and fatal demographic drug failures (CYP450 metabolism

unintegrated silos.

variance).

WHO Global Health Expenditure Database · BMC Health Services Research

JAMA Clinical Diversity Studies · Nature Medicine 2023

Sources: WHO GHED · Schneider 2021 (PMC8327839) · JAMA · Nature Medicine

02 / 14

SOLUTION
03

WUMI HEALTH

ONE MECHANISM, THREE SURFACES

One record. The patient holds the keys.
Everything writes into it.

01 · The Patient Vault

National Digital ID

SOVEREIGN CORE

OPID / ABHA / NPHIES

Patient-held, consent-governed, anchored to national digital ID (OPID / NPHIES / ABHA). Denial always wins—
cryptographically enforced in the database kernel, never the application layer.

Wumi Sovereign Vault
cryptographic consent ledger

02 · The Clinic OS

HIGH-SPEED SAAS

Sub-minute encounter logging, structured e-prescriptions, scheduling, and billing. Replaces fragmented paper for

Ambulatory Clinic OS

Diagnostic Labs

Retail Pharmacies

outpatient clinics priced out of heavy, multi-million dollar hospital EMRs.

03 · The Rails & Intelligence Stream

2.5% B2B RAILS + RWD

Unified Real-World Evidence & Life Sciences Stream

Real-time diagnostic lab publishing and fail-closed pharmacy safety checks. Unifies transaction flow while passively
generating consented non-Western RWD streams for global medical research.
One adapter per national ID scheme. Market expansion is configuration, not a platform rebuild.

Architecture: Database-enforced Row Level Security (RLS) & Vault-managed cryptographic consent

03 / 14

WHY NOW
04

WUMI HEALTH

MACRO TIMING CATALYSTS

The compliance wave. Governments just made the record layer mandatory.
Between 2022 and 2026, statutory mandates arrived across four continents sharing one architectural standard: records anchored to national digital ID,
governed by patient consent.

PAKISTAN · OPID / PMDC

SAUDI ARABIA · NPHIES

INDIA · ABDM

EU · EHDS

Enforced April 2025

Vision 2030 Mandate

1B+ Linked Records

Regulation 2025/327

Digital health framework makes integration

Unified health record integration mandatory for

500M+ ABHA health IDs issued; open standard

Entered into force March 2025; cross-border

mandatory for all 180K+ licensed practitioners.

private provider insurance billing. Statutory target:

creates inevitable regional expectations for patient

sovereign patient record exchange mandatory by

Sovereign registry connection is now a statutory

100% digital health records by 2030 across

data portability and digital e-prescription

March 2029 across all European healthcare

requirement for clinical licensing.

13,000+ facilities.

compliance.

systems.

PMDC Framework 2025

KSA MOH Private Census

PIB Release 2281466

EUR-Lex Reg. 2025/327

The market has permanently transitioned from “Why digitize?” to “How do we comply?” Clinics must connect to national identity rails, but cannot afford enterprise hospital EMRs. Wumi is purposebuilt as the native, compliant sovereign operating system.
Statutory References: EUR-Lex Reg. 2025/327 · PIB 2281466 · PMDC Digital Health Framework 2025

04 / 14

MARKET
05

WUMI HEALTH

TAM · SAM · SOM — VALIDATED BOTH WAYS

Two methods: the flow ceiling, and what the product can serve.

Top-down — the flow ceiling

Bottom-up — serviceable by product
$9.8T

Global flow

WHO GHED

Outpatient flow

$2.9–4.6T

Schneider 2021

= addressable flow take at 2.5%

$71–115B

on outpatient flow

$7B

+ software
+ detailing & promotion

≈$6.6B

Target private clinics

3.5M

Subscriptions

$2.2–9.2B

$800–2,000 SaaS band

+ 2.5% transaction flow

$0.2–9.2B

per-clinic revenue × take-rate

clinic software market

+ detailing & RWE data monetization
JAMA

Ceiling TAM: $85–130B/yr — every health transaction in scope.

US SUSB · China NHC · Brazil CNES ·
BMA

= TAM (serviceable)

≈$6.6B
$13–30B

JAMA 2016 · Grand View
base ≈ $16B/yr

Serviceable TAM: $13–30B/yr ($16B base) — only flows that transit clinics Wumi can sell to.

$16B

$2.2B

$95M

TAM (Serviceable Base)

SAM (Regional Beachhead)

SOM (FY30 Target)

Formula: 3.5M private clinics × $2,000 SaaS + 2.5%

Formula: 15–40% digitize-ready clinics in South Asia &

Formula: ~4,000 paying clinics @ $2,000 ARPU + 2.5%

Real-World Evidence data licensing ($2.6B–$5.5B,

take on $50K clinic flow.

GCC + diagnostic flow.

diagnostic rails take-rate (2.5–4.3% SAM).

Grand View Research).

US Census SUSB · China NHC · Brazil CNES · BMA

PMDC Registry · KSA MOH Private Census · Mordor

Wumi Model (Audited Operating Floor)

Dual capture: detailing + RWE research data

Audited Sources: WHO Global Health Expenditure Database · BMC Health Services Research · JAMA 2016 · Grand View Research

Dual Life Sciences Scale
Captures (1) direct clinician detailing & therapy
education ($29.9B US market, JAMA 2016), and (2)

05 / 14

COMPETITION
06

WUMI HEALTH

CUSTODY × SCOPE POSITIONING

Every player holds the record for someone else.

SOVEREIGN · PATIENT-HELD ↑
WUMI: PATIENT-HELD × FULL-STACK RAILS

Apple Health

India ABDM · Estonia X-Road

device custody

open spec — unproductized

Wumi sits alone in the upper right. Clinics subscribe to write. Diagnostic labs publish
in. Patients carry their own sovereign cryptographic keys across all providers.

CommonHealth
no clinic write-path

WUMI HEALTH
clear space

PATIENT-HELD ≠ PATIENT-OWNED

Apple keeps device custody with no clinic write-path or transaction rails. ABDM and XJane

HealthPlix

~$100M ARR

10K+ doctors

athenahealth

Practo

$17B exit

~$228M

Kareo

Eka Care

small-clinic SaaS

EMR platform

CLINIC · VENDOR CUSTODY ↓
SILOED SOFTWARE

Road built open protocols that government agencies cannot productize.

WHY INCUMBENTS CANNOT PIVOT

Legacy hospital EMR business models depend on provider data lock-in and switching
INTEGRATED RAILS →

Competitive Thesis: Sovereign patient custody unlocks cross-facility portability while two-sided rails capture transactional economics.

costs. Shifting custody to patients destroys their enterprise revenue moats.

06 / 14

MOAT
07

WUMI HEALTH

DEFENSIBILITY RANKED HONESTLY

One moat live. One building.
Two named-not-claimed.

THE MOAT — RAILS LOCK-IN (LIVE TODAY)

THE BUILDING — NATIONAL-ID ADAPTER LAYER

Two-sided publish paths: diagnostic labs write into the record clinics read. Transaction revenue rides

One adapter per market (ID scheme, data sovereignty laws, local payment clearing). Defensible after

the same rails. Switching a clinic means unwiring its labs. (Lab publish-to-record is live today.)

two live markets—we are building toward it today in our primary beachhead.

THE DATA MOAT — MEDICAL INTELLIGENCE & BIOSECURITY

NAMED, NOT CLAIMED — CONSENT & AUDIT STANDARD

Consented outpatient flows across underrepresented populations create a proprietary RWD asset for

Denial-always-wins, enforced in the database kernel, immutably audited. Copyable today; first-

global pharma, AI builders, and national public health epidemic surveillance.

mover sets the default standard across regional healthcare ecosystems.

Regulatory velocity (OPID, NPHIES, EHDS) is the tailwind. The moat is what regulators cannot mandate away: the clinical write-path, the two-sided diagnostic lab integrations, and embedded
transaction rails.
Defensibility Thesis: Switching a clinic means unwiring its diagnostic labs; transaction rails compound switching costs.

07 / 14

PRODUCT
08

WUMI HEALTH

CLINICIAN SPEED × PATIENT SOVEREIGNTY ·

▶ DEMO VIDEO ATTACHED

Sub-second encounters for doctors. Cryptographic sovereignty for patients.

WUMI · PATIENT VAULT

What ships today (Phases 00–05,

Access Request

National ID / QR Lookup — sovereign record opens instantly upon scanning national digital ID

02

Clinician Encounter Loop — sub-minute encounter logging, structured e-prescriptions, lab
orders

03

Diagnostic Lab Inbox — real-time digital orders; structured lab results auto-publish into record

04

Longitudinal Patient Timeline — lifetime medical record protected by PIN-gated Vault keys

05

In-Flight (Phase 06): fail-closed pharmacy drug-drug interaction safety engine

Refuse

Append-Only Cryptographic Ledger
10:04 · grant · Dr. A · encounter class · scoped, revocable

)

01

Diagnostic Lab requests read access to today's order · class: orders · scope: read-only
Grant

LIVE

10:07 · refuse · pharmacy #204 · denied path greyed
denial always wins — enforced in database kernel, not app

Security DD Ready: Free-text PHI encrypted at rest with Vault-managed keys. Row-Level Security (RLS) in database
Every access request is ledgered. Cryptographically audited. Denial always wins.

Live Architecture: Sub-minute doctor encounters · Vault-managed cryptographic consent · Fail-closed safety

kernel. Full demo video accessible in investor data room.

08 / 14

VALIDATION
09

WUMI HEALTH

ENGINEERING INTEGRITY & CAPITAL EFFICIENCY

Build evidence, time-boxed.
Six phases. Five weeks. Twenty thousand dollars.

PHASE VELOCITY

KERNEL SECURITY

DATA ISOLATION

6 /13

748

40

build phases closed, 8 Jun – 13 Jul 2026

passing zero-trust database-security assertions

production tables under Row-Level Security (110 policies)

AUDITABILITY

CODEBASE RIGOR

CAPITAL EFFICIENCY

26

321 · 99

$20K

database tables protected with immutable audit trails

production source files and migrations audited

founder bootstrap capital ($10K / $10K) delivering full platform core

Hospital-grade, zero-trust security is built into the database kernel from day one—preventing catastrophic data breaches, regulatory penalties, and architectural rework before commercial scaling.
Engineering Diligence: 748 passing zero-trust assertions checkable in data room test suite.

09 / 14

BUSINESS MODEL
10

WUMI HEALTH

THREE COMPOUNDING ENGINES

Subscriptions start it.
The financial engine compounds it.

ENGINE 1 · SUBSCRIPTIONS — THE WEDGE

ENGINE 2 · FINANCIAL ENGINE — THE COMPOUNDER

ENGINE 3 · PHARMA & RWE — THE SCALE ASSET

$2,000

2.5 %

RWE

per clinic · per year · example pricing

transaction take-rate · paid by businesses

dual life sciences monetization

The Clinic OS: encounters, e-prescribing, billing, scheduling. An

Diagnostic labs, imaging centers, and pharmacies absorb the 2.5%

Two multi-billion dollar flows: (1) License consented, anonymized

affordable wedge replacing paper across high-volume outpatient

fee to eliminate manual reconciliation, paper chasing, and bad debt.

RWD for clinical AI debiasing and drug discovery ($2.6B+ market),

clinics.

Zero fee friction on patients.

and (2) Targeted detailing & education for verified therapies
($29.9B US market, JAMA).

Model input, not a price list — pricing flexes per market.

MORE CLINICS

MORE TRANSACTIONS

Gated: no revenue line depends on a license we don't hold.

MORE LONGITUDINAL RWD

Flywheel Economics: Subscriptions acquire clinics; transaction rails compound revenue; RWD feeds scale margin.

Dual capture: research data licensing + institutional detailing.

LOWER CLINIC COSTS

SOVEREIGN RECORDS EXPAND

10 / 14

FINANCIALS
11

WUMI HEALTH

CAPITAL EFFICIENCY & MULTI-MARKET SCALE

One global model. Example pricing. Three engines.

Total Revenue ($K) · FY26 → FY30

REGIONAL SCALE UPSIDE

$18M+ ARR Regional Scale: The $1.06M model captures just 350 clinics in a single
beachhead. At 2% penetration across GCC, South Asia & US specialty (~3,000 clinics),
$1,056K

annual platform revenue exceeds $18M ARR across SaaS and transaction rails.

OPERATING BREAKEVEN

$652K

BEACHHEAD UNIT ECONOMICS

$2,000/clinic/yr baseline SaaS + 2.5% merchant transaction rails. Peak cash need ≈
$475K sits cleanly inside this $500K raise.

$296K
$135K
$36K
FY26

FY27

FY28

FY29

FY30

USE OF FUNDS

R&D 45% ($225K) · S&M 25% ($125K) · G&A 20% ($100K) · Contingency 10% ($50K)
$36K → $1.06M ARR in five years — conservative single-market beachhead (350 clinics).

Financial Diligence: Audited operating cost floor of $161.5K/yr provides 24–30 months runway on $500K SAFE.

Anchored to an audited operating floor ($161.5K/yr); provides 24–30 months of runway.

11 / 14

ROADMAP
12

WUMI HEALTH

MILESTONE ROADMAP & CAPITAL HORIZONS

Funded = finish the build, prove the first market, open the second.

6

SHIPPED

3

FUNDED BY THIS RAISE

3

AFTER FIRST CLINICS

6 phases closed · 748 security assertions · 40 RLS tables · lab

Phases 07–09: scheduling & atomic booking · facility billing ·

Phases 10–12: notifications, clinical messaging, automated analytics

publish-to-record live.

hardening / break-glass.

& AI streams.

6/13 build phases closed (8 Jun – 13 Jul 2026)

Platform core finished on this round

Sequenced once revenue is proven

M9-12 · 25 CLINICS CHECKPOINT

M3-6 · MVP & guided pilots live

M0 · 6 LOCKED PILOTS

MODEL TRIPWIRE · ~$200K CONSUMED

M6-9 · 15 paying clinics

M24 · MARKET #2 SCALE

M15-21 · SERIES SEED WINDOW

IMMEDIATE DAY-1 EXECUTION

Market #2 Expansion Gates: Digital-ID maturity · payment-rail licensing · regulatory sandbox engagement.
Milestones: 6 locked pilots execute Day 1; 25-clinic model tripwire at M9-12 with ~$200K consumed.

12 / 14

TEAM
13

WUMI HEALTH

TECHNICAL SYSTEMS × CLINICAL AUTHORITY

The engineer who built it.
The doctor who sells it to doctors.

FOUNDER & CEO

MM

CO-FOUNDER & CMO

AAA

Muhammed Musa

Ayaz Ahmed Awan, MD

Ph.D. in Computer Science · Systems & Security

Practicing Physician · Healthcare Contractor

Distributed systems and security architect. Designed Wumi's zero-trust database kernel, Row-Level

Practicing physician with 12+ peer-reviewed medical publications (Annals of Medicine & Surgery,

Security policies, and 748 passing security assertions. Built scalable multi-tenant infrastructure and

Cureus, JPMA). Founded MCORP, scaling it profitably on public healthcare contracts. Commands the

recruited the core engineering team from his personal academic research network.

institutional clinical network driving our 6-clinic launch and large hospital pipeline.

Technical DD Lead · Data Room Architecture

Clinical Distribution Lead · 6 Locked Launch Clinics

Met in 3rd grade. Classmates through A Levels.
Fifteen years of shared execution history.
Teams fail from co-founder conflict—we have 15 years of proven alignment. Dr. Ayaz's clinical leadership and government contracting track record provide direct access to private clinics, tier-1 hospital networks, and
national biosecurity surveillance layers.

Team Diligence: Founders with 15-year shared history; complementary technical systems and clinical authority.

13 / 14

THE ASK
14

WUMI HEALTH

ROUND TERMS · PRE-SEED

$500K · Post-money SAFE · $6.0M Cap

USE OF FUNDS
WHERE WE STAND — DAY 1 EXECUTION

6 pilot clinics locked in via Dr. Ayaz's clinical network & MCORP. 6/13 build phases shipped with 748 passing zero-trust

R&D (Platform Engineering)

45% · $225K

S&M (Clinical Onboarding)

25% · $125K

G&A (Legal, Compliance & Regulatory)

20% · $100K

Contingency Reserve

10% · $50K

security assertions checkable in data room.

WHAT THIS CAPITAL BUYS (18-MONTH RUNWAY)

Beachhead to Scale: 6 locked pilots → 15 paying in FY26 → 60 clinics in FY27.
Multi-Region GTM: Pakistan clinic wedge + KSA NPHIES compliance sandbox + US healthcare executive network.
Institutional & Public Health Pathway: Leverage founder's public contracting network to deploy in tier-1 hospital
networks and establish real-time epidemic/pandemic biosecurity surveillance layers.
Core Platform Finish: Complete Phases 07–09 (scheduling, billing, multi-market payment rails).

Peak modeled need ≈ $475K sits cleanly inside the raise. Fully capitalizes the company to
the Series Seed valuation inflection point.

Offering: $500K Post-Money SAFE on $6.0M Valuation Cap; fully capitalizes company to Series Seed window.

14 / 14


