# VC Review — Master Deck (v2)

Reviewed 2026-08-25 against `DECK_STANDARDS.md`, `REJECTION_PATTERNS.md`, `VERIFIED_FACTS.md`, `FINANCIALS_VERIFIED.md`, `WHY_NOW_DOCTRINE.md`, `COMPETITOR_PRICING.md`. Every criticism quotes the deck; every fix uses only gate-document content.

---

## Verdict

**ADVANCE-WITH-EDITS.** This deck survives the skim and would generate partner-meeting interest at regional/pre-seed funds — the bottom-up market honesty, the arithmetic-checked conservative financials, and the lowest-defensible traction discipline are above the bar for a $500K raise, and several slides (7, 9, 11, 13) read like they were written by someone who has been diligenced before. It does not survive *diligence* in current form, and the worst wounds are self-inflicted in plain sight: the co-founder is rendered as `[Co-founder], MD` — an unnamed founder on the team slide is an automatic pass at any fund where an associate reads carefully — and multiple `.src` footnotes leak internal process language ("Prior AI-drafted scenarios deprecated", "Traction standardized to lowest defensible facts per audit guidance", `vault/02_verification/...` repo paths) that tells investors exactly which scars to probe. Structurally, the deck is missing the two slides a healthtech pre-seed cannot miss: a regulatory/data-privacy posture slide (the pitch IS consent governance, yet PECA/PDPB/residency appear nowhere) and a go-to-market slide (how 215 clinics get acquired has no answer in 14 slides). None of this requires new facts. It requires one day of surgical editing. With those edits this is a credible meeting-getter; without them it's a DD-timeout waiting to happen.

---

## Persona Reviews

### 1. YC Partner — 2-minute filter · **Score: 5/10**

**Would it get an interview?** Borderline yes for the Pakistan/GCC corridor angle, no in current state. The 120-second play-by-play:

- **Slide 1:** "The operating system for clinical care in emerging markets — every visit, test and prescription captured once in a patient-owned, consent-governed record, reusable by every authorized provider." That's 33 words carrying three concepts (clinic OS / patient-owned records / reuse). Seibel's bar is a 2-sentence explanation *with one specific example*. Worse: "Pakistan first" sits in 15px footer text — your most concrete fact is typeset like a legal disclaimer.
- **Slide 2:** Attention dies here, on the stat collision. Bullet says "**89% of private health spending is out-of-pocket**"; adjacent card says "**51.9%** of total health spend is out-of-pocket". Both may be true (different denominators) but nothing labels them — on a 20-second skim the deck contradicts itself on its opening slide. This is exactly the slides-2–3 drop-off signal DocSend flags. Neither number traces to `VERIFIED_FACTS.md` (hygiene rule #5).
- **Slide 3:** Four feature cards, zero pixels of product. You have 748 passing security assertions and you're describing the thing in prose. "Screenshot-level concrete" is the standard; there is not one screenshot in 14 slides.
- **Traction timing:** best facts (Phase-5 platform, 6 LOIs + 15 verbals) land at second ~40 (slide 4) and second ~95 (slide 10). Seibel: order most-to-least impressive. Build-proof earns its early slot; LOIs should be visible by slide 5.
- **No time-box on traction.** "6 signed LOIs + 15 verbal commitments from Pakistani clinics" — over how many weeks? Pattern 2, present verbatim.

### 2. a16z Healthtech Partner · **Score: 5/10**

**Mandate why-now thesis:** raw material genuinely strong — dated regulation (EHDS force Mar 2025, mandatory exchange Mar 2029; OPID launched Apr 2025) beats every generic why-now I see weekly. Execution breaks doctrine:

- **Four-country table** = laundry-list dilution. `WHY_NOW_DOCTRINE.md` rejects per-country lists outright ("multi-country content belongs on Market/GTM slides"); the reader must assemble your convergence argument themselves — Hick's Law violation.
- **Teardown magnet sentence:** "**Every one of these mandates requires exactly what Wumi already built: a CNIC-anchored… record.**" False on its face. EHDS requires interoperability/portability, not CNIC anchoring; India anchors on ABHA, not CNIC. One motivated associate quotes this back and the slide loses authority. The true claim — identity-anchored + consent-governed + FHIR-aligned, which all four mandates do require, already shipping in Pakistan — is equally strong and survivable.
- **Record-layer moat: real but under-argued.** "Consent enforced in database RLS" and the Practice Fusion cautionary tale ("the durable asset is the record, not the seat license") show real strategy. But the flywheel — every clinic/lab/prescription added makes the record more valuable to the next — appears only as closing-slide poetry. That's the moat mechanism; it belongs on competition or business-model as an argument, not an epilogue.
- **Data-privacy posture: absent. This is the disqualifier.** Your differentiation is consent governance, and the deck contains zero statements about Pakistan's data-protection regime, residency, retention/deletion, or breach posture. Per `DECK_STANDARDS.md`'s practitioner framework, security & privacy paperwork is one of four documented pre-diligence buyer questions, and healthtech is "the vertical where its absence is noticed." A consent-governed-records company with no privacy-posture slide reads as unaware of its own category.
- **Evidence tiering missing:** no line connecting pilot engagement data now → outcome studies later. One sentence would answer a standing buyer question.

### 3. Sequoia Structuralist · **Score: 6/10**

- **Canonical coverage:** Purpose ✓ Problem ✓ Solution ✓ Why Now ✓ Market ✓✓ Competition ✓ Business Model ✓ Team ✓ Financials ✓ Deal ✓. Two market slides for a section with ~27 seconds dwell is one too many — the top-down ranges table (slide 6) invites scope quibbles while bottom-up (7) is the actual credibility asset. Demote 6 to appendix.
- **Missing entirely: Go-to-Market.** Sequoia's business-model section explicitly asks for sales & distribution. Nothing explains how a Lahore clinic hears about Wumi, who sells, what LOI→paid conversion looks like. Use-of-funds puts 25% into "Sales & onboarding (25+ paying clinics)" with no mechanism behind the number.
- **Team at slide 12 is too late** — highest-dwell section (~1:02), and your founder story (PhD-CS engineer + publishing MD, 15-year friendship answering the #23% failure driver) is good enough to lead.
- **Density:** slide 4 carries six parallel stats (321 Dart files, 99 migrations, 86 server functions, 9 roles). Three maximum; the LOC census goes to appendix.
- **The EBITDA chart is broken:** losses (−$175K, −$163K, −$121K) render as *upward* grey bars; FY26's loss bar (34px) stands taller than FY29's profit bar (13px). Decorative, misleading, contradicts the table above it. Delete.
- **Internal-process leakage (disqualifying-grade if an associate reads footnotes):**
  - Slide 11 `.src`: "**Prior AI-drafted scenarios deprecated**" — volunteering that earlier decks contained AI-fabricated financials. Never tell investors this.
  - Slide 10 `.src`: "Traction standardized to lowest defensible facts **per audit guidance**" — implies an internal audit caught inflated traction across versions.
  - Slides 5, 7, 10, 11 `.src`: literal repo paths (`vault/02_verification/VERIFIED_FACTS.md`) and internal doc names ("engineering briefing v1.0").
  - Slide 10 headline "**Honest** milestones, dated gates" + title footer "All figures verified against cited public sources" — self-declared honesty reads as awareness of an honesty problem. Show it; don't caption it.

### 4. Antler Pre-Seed Operator · **Score: 6/10**

**Ask coherence — mostly yes, deck's strongest section:** $500K SAFE, 24–30-month runway matching the audited budget floor ($161.5K/yr), use-of-funds 45/25/20/10, milestones tied to the canonical model (45 PK + 2 KSA clients, ~$11K MRR at M18–24 → seed window). Coherent machine. Three cracks:

- "**Valuation cap under discussion**" — a SAFE with no cap isn't an ask, it's an opening position. Documented internals were $3.5M/$5.0M post; `DECK_STANDARDS.md` derives a $4–6M band between Pakistan reality and MENA seed norms. State a number; "under discussion" negotiates against you.
- "**Peak capital need modeled at $475K**" directly beneath 56px "$500,000" — invites "I'm funding $25K of slack?" The defense (contingency reserve + certification-timing variance) exists but isn't written.
- Comps line works (MedIQ $1.8M '22 → $6M Series A '25 proves the corridor arc) — keep.

**Team slide failing its job, containing the deck's worst defect:**

- "**[Co-founder], MD**" — bracketed placeholder where a name belongs. Associates read this as either unfinished deck or uncommitted founder. Either reading is fatal; this alone drops the deck a grade band.
- "**Cross-border trade arbitrage (~PKR 24M profit on a regulatory loophole)**" — describing profiting from a *regulatory loophole*, in writing, to investors who will diligence a regulatory-gated business (SBP, NPHIES, PDPB). The underlying point — founder pattern-matches regulatory shifts profitably — is excellent; the wording torches it. PKR 24M also appears nowhere in `VERIFIED_FACTS.md`.
- "**Audit restatement scheduled before data-room release**" in the footer — advertising unfixed books *in the deck*. Data-room-prep item per `FINANCIALS_VERIFIED.md` §5, handled in conversation, never on slide 12.
- "**All founders have met in person**" — unintentionally comic; presumably meant continuous in-person history. Copy doing damage.
- **Founder-market fit asymmetric:** CEO card generic ("Built scalable systems and AI infrastructure" — which, where?), MD card vivid. Cross-border teams draw +140% business-model dwell scrutiny; the Pattern-3 countermeasure line — who executes on the ground in Pakistan — is missing entirely.

**Associate-visible DD tripwires from the deck alone:** unnamed co-founder · admitted audit restatement · loophole-profiting framing · NADRA Nishan pending + SMS gateway unopened (honest disclosure, but framed as static state rather than dated near-term unlocks).

---

## Ranked Fix List

| # | Severity | Slide | Problem | Exact fix |
|---|----------|-------|---------|-----------|
| 1 | **CRITICAL** | 12 | `[Co-founder], MD` placeholder — unnamed founder kills highest-dwell slide | Insert actual name + one line: degrees/institutions, clinical affiliation, publication count (12+; venues already listed: Annals of Medicine & Surgery, Cureus, JPMA). Non-negotiable before any send. |
| 2 | **CRITICAL** | new | No Regulatory & Data-Privacy Posture slide; pitch is consent governance, privacy stance absent (Pattern 5; PECA/PDPB/residency nowhere) | Insert after Business Model — copy in Rewrite #4. Uses only existing verified build facts (110 RLS policies, immutable audit on 26 tables, key-management posture per BUILD_FACTS constraints) plus regulatory gating already in the model. |
| 3 | **CRITICAL** | 2 | Stat collision: "89% of private health spending" vs "51.9% of total health spend", unlabeled; neither traces to `VERIFIED_FACTS.md` (rule #5) | Verify against `market_pk_mena.md`. If traced: one number, denominator labeled explicitly ("51.9% of *total* / 89% of *private* health spend is out-of-pocket"). If untraceable: cut to single traced figure. |
| 4 | **CRITICAL** | new | No GTM slide; 25% of funds allocated to S&M with zero stated acquisition mechanism | Add after Business Model — copy in Rewrite #5. Funnel math from canonical model: 15 paying FY26 clinics from 6 LOIs + 15 verbal pipeline. |
| 5 | **CRITICAL** | 5 | "Every one of these mandates requires exactly what Wumi already built: a CNIC-anchored… record" — factually false for EHDS (no CNIC requirement) and India (ABHA ≠ CNIC); teardown bait | Replace closing paragraph with Rewrite #3: claims only identity-anchored + consent-governed + FHIR-aligned, which all four genuinely require. |
| 6 | **HIGH** | 1,5,7,10,11 | Internal-process leakage: "Prior AI-drafted scenarios deprecated" · "standardized to lowest defensible facts per audit guidance" · repo paths (`vault/02_verification/...`) · "engineering briefing v1.0" · headline "Honest milestones" · footer "All figures verified against cited public sources" | Purge all six; replace `.src` lines with named external citations only ("Model: bottom-up from line-item budget floor, arithmetic-checked" · "LOI documents available in data room" · "EHDS: EUR-Lex Reg. 2025/327 · OPID: Dawn, Apr 2025"). Never narrate your own honesty or editorial history to investors. |
| 7 | **HIGH** | 12 | "~PKR 24M profit on a regulatory loophole" — loophole brag; number untraceable | Replace card copy: "Operator pattern-recognition: structured a cross-border trade position ahead of a regulatory change — generated ~PKR 24M profit. The same skill this product depends on: reading where regulation lands before it does." Only if PKR 24M traces to verification files; otherwise drop the figure entirely. |
| 8 | **HIGH** | 12 | "Audit restatement scheduled before data-room release" advertised on slide | Delete from slide. Handle per `FINANCIALS_VERIFIED.md` §5.1 — books fixed BEFORE any data room opens; explain in one line if asked. |
| 9 | **HIGH** | 10 | Traction not time-boxed (Pattern 2): no elapsed-time framing on LOIs, build progress, dependencies | Reformat: "Phases 1–6 of 13 closed in [n] months, $13K spent" · "6 signed LOIs + 15 verbals accumulated since [month]" · convert "awaiting NADRA Nishan approval / SMS gateway account" into dated unlock bullets ("approval filed [date]; gateway contracted by [date]"). |
| 10 | **HIGH** | 13 | Cap "under discussion" — mushy ask (Pattern 7) | State structure: "$500K post-money SAFE at $5.0M cap" (documented internal option; inside the $4–6M band `DECK_STANDARDS.md` derives). Ratify cap choice before send. |
| 11 | **HIGH** | 11 | Decorative EBITDA bars render losses upward; FY26 loss bar taller than FY29 profit bar — contradicts own table | Delete div-bar chart. Replace with single annotated cumulative-cash line: trough ≈ −$475K end-2028, recovery to +$304K FY30. |
| 12 | **HIGH** | order | Team at 12 despite longest-dwell section; traction split across slides 4/10 | New order: Title → Problem → Solution(+screenshot) → Build proof (compressed) → Traction (time-boxed) → Why Now → Market bottom-up → Competition → Business Model → GTM → Regulatory & Privacy → Financials → Team → Ask → Close. |
| 13 | **HIGH** | 6 | Top-down ranges table invites scope attacks on 27-second section | Demote to appendix; move one context line onto slide 7: "Category context: global EMR software $32–36B @ 5–6% (GVR/Fortune BI); PK digital health $779M→~$1.4B (Accelerate Prosperity)." |
| 14 | **MED** | 4 | Six-stat engineering wall — density | Compress to three: "6/13 phases closed · 748 passing DB-security assertions · 110 RLS policies / 40 tables, immutable audit on 26". File counts to appendix. Add screenshot. |
| 15 | **MED** | 13 | "$475K peak need" beside "$500,000" invites slack question | Reword: "$500K = modeled peak need ($475K) + contingency reserve ($50K) — fully funded path to EBITDA-positive." |
| 16 | **MED** | 12 | "All founders have met in person"; "#3 startup-killer" process-speak | Rewrite card: "Met in 3rd grade; classmates through A Levels; 15 years of shared history. Cofounder conflict contributes to ~65% of failed startup teams — ours is answered by track record, not promises." |
| 17 | **MED** | 3 | Zero product imagery in 14 slides | One visual per pillar (encounter screen, patient QR card, lab-result flow). UI not presentable yet → architecture/schema diagram instead. Anything concrete beats four prose cards. |
| 18 | **MED** | 1 | 33-word subtitle; beachhead buried | Apply Rewrite #1. Lead with Pakistan. |

**Count: 5 CRITICAL · 9 HIGH · 4 MED**

---

## Copy Rewrites

*(Top 5 fixes, paste-ready. Bracketed items = facts to fill from verification files before shipping; nothing invented.)*

### Rewrite 1 — Title slide (fix #18)

> **Wumi Health**
>
> Pakistan's clinics run on paper. We give every clinic, lab and pharmacy one shared operating system — and give the patient the record.
>
> **Live in Pakistan · Built for every market mandating patient-held records next**
> Raising $500K pre-seed SAFE

*(Two sentences, concrete example embedded, beachhead in the headline zone. Current 33-word paragraph deleted.)*

### Rewrite 2 — Problem slide body (fix #3)

> ### Healthcare's memory lives in paper and silos
> In Pakistan, your medical history belongs to whichever clinic created it — not to you.
>
> - **Patients pay cash at every step** — [verified %, denominator labeled] of health spending is out-of-pocket (source per `market_pk_mena.md` verification)
> - **No portable record:** prescriptions, lab results and diagnoses restart from zero at each facility — and patients pay for repeat tests
> - **Clinics run on paper or disconnected tools** — no billing, no scheduling, no analytics for the providers holding the system together
>
> *(Single stat card, right column:)*
> **[verified %]** of health spending is out-of-pocket — vs ~15% globally. Scarcity forces efficiency; waste is unaffordable.

### Rewrite 3 — Why Now closing paragraph (fix #5)

> Four governments, four continents, one design pattern: the patient record anchored to national identity, governed by consent, interoperable by law. The mandates landed 2022–2025 — which is why nobody has commercialized this layer yet, and why the window is open now.
> **Pakistan moved first (Apr 2025). Wumi already runs on those rails.**

*(Keep the evidence table but compress Status column to dates: "Mar 2029" · "2030 target" · "live" · "Apr 2025". The convergence sentence carries the argument; the table proves it.)*

### Rewrite 4 — NEW SLIDE: Regulatory & Data-Privacy Posture (fix #2)

> **Kicker:** Regulatory & Privacy Posture
> ## Consent is our product — so compliance is our architecture, not our paperwork
>
> - **Lane:** Clinical-workflow software with consent-governed records. We sell workflow value to clinics; patient record-rights ride national frameworks (OPID) — we build on them, we don't wait on them
> - **Enforced in the database, not the app:** every read/write passes row-level security (110 policies; denial wins by default); immutable append-only audit on all sensitive tables; records encrypted at rest with keys managed outside the database
> - **Expansion gates priced into the model:** KSA revenue starts only after NPHIES certification (FY27); payments layer activates only post-SBP licensing — no revenue line depends on a license we don't hold
> - **Evidence roadmap:** pilot engagement + security telemetry now → outcome studies as cohorts mature
>
> *Source: build facts measured against repository source, Jul 2026; regulatory gating per canonical financial model*

### Rewrite 5 — NEW SLIDE: Go-To-Market (fix #4)

> **Kicker:** Go-To-Market
> ## Sell where the pain is billable: the clinic already losing revenue to paperwork
>
> - **Channel:** direct, clinic-by-clinic onboarding. The pipeline exists: [n] clinic visits → LOI → 3-month guided pilot → paid tier (6 signed + 15 verbal today)
> - **Motion:** MD co-founder leads clinical credibility; locally recruited team handles Urdu-first onboarding (3 engineers already recruited from the founder network — same playbook). Android-first, offline-tolerant product removes the bandwidth objection
> - **Why clinics pay:** scheduling + billing + labs-in-one-flow replaces paper-era revenue leakage — the OS pays for itself against a [$1.5K–$2.8K]/yr subscription
> - **Gate due M9–12:** 25 paying PK clinics (~$200K consumed) — the model's own checkpoint
>
> *Funnel math per canonical model: 15 paying clinics FY26 from existing LOI + verbal pipeline*

---

## What NOT To Change

A naive edit breaks these. They are the deck's actual assets:

1. **Bottom-up market honesty** — "Our 5-year plan captures ~$1.06M ARR = under 2% of Pakistani SAM. We sized honestly so the plan fits inside the market." The most trust-building sentence in the deck. TAM inflation is Pattern 1; this is its countermeasure. Do not round numbers up.
2. **Range-not-blend market quoting** — "$162B – $427B (scope-dependent)", "M&M vs IMARC — shown as range." Sophisticated investors notice firms blended into soup; this discipline signals the financials got the same treatment. Keep even after slide 6 demotes to appendix.
3. **The canonical financials table verbatim** — 15/45/90/150/215 PK clinics; KSA starting FY27 with 2 clients because "certification unbegun; 6–18-month enterprise cycles"; EBITDA-positive FY29; peak need $475K inside $500K. This is the model that survived audit. Do not accelerate KSA to make the story prettier; do not let any legacy variant ($222M/$128M, LTV:CAC 14.6x/43.5x, "<3%/mo churn") re-enter any material.
4. **Lowest-defensible traction set** — "6 signed LOIs + 15 verbal commitments… documents in data room." The hardening-over-time pattern across earlier deck versions is visible in your corpus; standardizing down was correct. Freeze here permanently.
5. **Layered-model gating discipline** — Layer 2 tagged "FY27+" with licensing dependency stated; Layer 3 "Excluded from our model entirely — pure upside." This answers Red Flag #9/#12 before they're asked. Keep exactly as gated.
6. **"Security enforced in the database, not the app"** — rare, specific, checkable differentiation. It survives technical diligence (748 assertions, 110 RLS policies are real repo facts). Don't soften it into marketing language.
7. **Practice Fusion cautionary tale** — "reached a $1.5B valuation on free-EHR alone and exited for $100M. The durable asset is the record, not the seat license." Signals you've studied category failure modes. Investors rarely see founders volunteer their cautionary tale; it reads as strategic maturity.
8. **Churn curve stated openly** — "Conservative churn (15%→10%→8%)" on the business-model slide. Stating your worst defensible curve preempts the churn-contradiction attack (Red Flag #8). Keep the exact same curve in every material.

---

## Summary

| Persona | Score |
|---|---|
| YC 2-min filter | 5/10 |
| a16z healthtech | 5/10 |
| Sequoia structuralist | 6/10 |
| Antler operator | 6/10 |

**Verdict: ADVANCE-WITH-EDITS · 5 CRITICAL · 9 HIGH · 4 MED.** The business chassis is fundable; the document is not yet. Fix order: #1 (name the co-founder), #6 (purge internal-process language), then the two missing slides (#2, #4), then the why-now overclaim (#5). Everything else is polish around an honest core.
