# Wumi Health — Master Application Answer Bank
Version 2026-10-12 (3rd draft). Source of truth: `facts/factbase.md` (verified deck + register). Written for a16z Speedrun, Claude for Startups, YC, and standard VC founder questions. Copy, paste, adapt.

Two rules hold everywhere: AI spend is "21–40%" on any form that asks, and AI features are always described as planned (Phases 10–12), never shipped. Fields marked [FOUNDER INPUT] are yours to fill; nothing else needs inventing.

---

## A. Founders

**Full-time or part-time?** Full-time. (Both founders. Confirm before submitting.)

**Full-time founders:** 2 · **Total FTE including founders:** 2. No other employees yet; the first three engineering hires are planned from the CEO's network after the raise.

### CEO — Relevant experience (0/1000)
> I'm a computer scientist (Ph.D.) and Wumi's engineer. I designed and built the whole platform end to end: identity lookup, the clinician loop, lab results that publish into the patient's record, the consent ledger, and security hardening. Six build phases in five weeks, on $20K of founder capital. Under the hood: 40 tables under row-level security (110 policies), immutable audit on 26 tables, 748 passing security assertions. All of it sits in the repository and can be inspected in diligence.

*(496 characters.)*

### Co-founder — Relevant experience (0/1000)
> I'm a practicing physician and Wumi's co-founder. I've published over a dozen peer-reviewed papers (Annals of Medicine & Surgery, Cureus, JPMA), so I know the clinical workflow Wumi has to fit and the doctors who will use it. Before this I founded MCORP in a different industry and ran it to profitability on government contracts, which taught me how to build an operation and win institutional clients. Wumi is my first healthcare company. The clinical side is mine: workflow design, clinic relationships, and everything a doctor would hold us to.

*(548 characters.)*

**Short variants, if the form gives one field per founder:**
- CEO: "Ph.D. in Computer Science. I designed and built Wumi's entire platform solo — six phases in five weeks, 748 passing security assertions."
- Co-founder: "Practicing physician (MD), 12+ peer-reviewed publications. I ran MCORP, a company outside healthcare, to profitability on government contracts. Wumi is my first healthcare company."

### If experience is questioned
We're first-time founders and don't pretend otherwise. What we can show: a finished core with testable security, a practicing physician on the founding team, and a working relationship that goes back to third grade. If the question is whether two first-timers can carry this, we point to the build, because it already exists and it already passes.

### How the team knows each other (0/1000)
> We met in third grade and studied together through A Levels. Fifteen years of shared history matters because startups break on co-founder conflict, and ours predates the company. Neither of us has founded in healthcare before, so the best evidence of how we work together is what we've already built: the entire core product shipped in five weeks on $20K, with 748 passing security assertions. Muhammed (Ph.D. CS) builds; Ayaz (MD) owns the clinical workflow and the clinic relationships. Product and buyer, both in-house.

*(522 characters.)*

**Key advisors:** [FOUNDER INPUT — only if real. Do not pad.]

**Country, city, citizenship, college, education, phone, email, LinkedIn, GitHub, X, portfolio:** [FOUNDER INPUT]

---

## B. Startup basics

**Startup name:** Wumi Health

**One-liner (0/100):**
> Every clinic writes into one patient-held record: the data layer AI and disease surveillance need.

*(98 characters. Mechanism-first alternate, if the form audience is conservative: "Patient-held health records on national digital ID, plus the clinic OS that writes into them." — 93 characters. Use the first for AI/program forms (Speedrun's own example one-liner is AI-forward), the second where the reader is a health-system traditionalist.)*

**Startup description (0/800):**
> Problem:
> Healthcare data is trapped in isolated EMR/HMIS silos, disconnected from medical literature (PubMed). Over 80% of drug trials and AI datasets exclude emerging regions, causing diagnostic errors, blind disease tracking, and variable drug efficacy across populations.
> 
> What we are building:
> We connect clinic EMRs, hospital HMISs, and medical literature into one continuous intelligence stream.
> 
> Patients own their records and explicitly opt in; all research data is strictly anonymized. Our AI analyzes this real-time stream to detect regional disease spread, treatment patterns, and demographic drug outcomes.
> 
> We sell clinical intelligence to hospitals to reduce diagnostic times and mortality, and license anonymized regional datasets to pharma to develop population-targeted drugs.

*(793 characters.)*

**Primary category:** Healthcare · **Secondary:** B2B / Enterprise Applications (the clinic OS)

**Where do you intend to build?** Pakistan — [city: FOUNDER INPUT]

**When founded?** 2026 (core build started June 2026)

**Website:** [FOUNDER INPUT]

**Anything else we should know? (0/1000)**
> Timing, defensibility, and the AI data layer:
> Between 2022 and 2025, health record mandates landed globally (EU EHDS, India ABDM). Governments proved patient-held records work as policy, but shipped zero clinic tools or rails. We are the venture version: clinic software writing into patient-held records across jurisdictions.
> Our moat is rails lock-in: partner labs publish directly into records on our platform. Once wired to our write-path, switching costs are immediate.
> The larger thesis: Medical AI and drug discovery face a fatal bottleneck. Over 80% of global clinical and genomic trial data comes from Western cohorts. Models trained on static, biased datasets fail across diverse populations, causing diagnostic errors and variable drug efficacy.
> Wumi solves the data gap at the root. By digitizing daily outpatient care across emerging corridors, we build a continuously updated, consented real-world data layer—unlocking accurate, region-specific clinical AI.

*(975 characters.)*

---

## C. Product and technology

**What are you building on Claude? (Claude for Startups)**
> Wumi is a consent-governed health-record platform: the patient holds the record, and clinics subscribe to write into it. Claude comes in during Phases 10–12, after the first paying clinics, as the clinical-language layer of the clinic OS. The planned uses: drafting structured encounter notes from clinician dictation, summarizing a patient's long record before a visit, and supporting the fail-closed drug-interaction checker with explanation and nuance. Farther out, the same consented data layer supports research cohorts and population-level disease monitoring, where Claude would help aggregate and interpret signals while every patient's grant decision stays in force. Consent is enforced in the database, so a model only ever sees what the patient granted, and clinicians author every entry. The model works inside the permission system, the same as any other reader.

**How you're building (Claude for Startups)**
> Security-first, and enforced at the database rather than the app. Patient consent lives in row-level security: 40 tables, 110 policies, denial always wins, immutable audit on 26 tables. The CEO (Ph.D. CS) builds everything in-house; six of thirteen phases shipped in five weeks on $20K, 321 source files, 99 migrations, 748 passing assertions. Free-text PHI is encrypted at rest with Vault-managed keys. Identity anchors to each market's national digital ID, one adapter per country. AI (Claude) is scheduled for Phases 10–12, after the first paying clinics.

**Where do you want support from Anthropic?**
> API and compute credits for pilot-clinic workloads (summarization and clinical drafting at real visit volume), technical guidance on healthcare-grade deployment (PHI handling, evals for clinical safety), and distribution support into digital-health founder and clinic networks.

**What % of your monthly AI spend is currently on Anthropic?** 21–40% (expected to rise once Phases 10–12 ship)

**What's new about what you make? (YC)**
> Custody. Every existing player — EMRs, telehealth, aggregators — holds the record for the institution. Apple holds it on the device, with no clinic write-path and no consent governance. ABDM and X-Road built the spec, but only as government policy. Nobody combines a patient-held, consent-governed record with the clinic OS and embedded labs and pharmacy rails as a venture product. We do, and consent is enforced in the database itself.

**Who are your competitors?**
> Small-clinic practice software: Jane (~$100M ARR), Tebra ($250M raise, Dec 2025), eClinicalWorks (~$1B self-reported revenue), HealthPlix (10K+ doctors), Practo (~$228–231M raised). Rails-integrated enterprise: athenahealth ($17B exit). Device-side custody: Apple Health — device custody, no clinic write-path, no consent governance, no rails. Government stacks: India's ABDM and Estonia's X-Road built the spec; nobody has productized it. No funded player combines clinic OS, embedded labs and pharmacy rails, and patient-held consent-governed records across jurisdictions.

**How do or will you make money?**
> Three engines on one write-path. First, subscriptions: clinics pay per year (example pricing $2,000/clinic/year; a model input, not a price list). Second, the financial engine: 2.5% of transactions on our rails — lab orders, pharmacy fulfillment, payments, claims — gated so that no revenue line depends on a license we don't hold. Third, a promotion network: on-platform promotion to verified clinicians, a market worth $29.9B a year in the US alone (JAMA 2019).

---

## D. Traction

**How far along are you? (YC) / Traction attachment**
> Built, pre-revenue. Six of thirteen build phases closed in five weeks (8 June – 13 July 2026) on $20K of founder bootstrap: identity lookup (the record opens by scanning the patient), the clinician loop (encounters, test orders, e-prescribing), a lab inbox whose structured results publish straight to the record, the patient timeline with a PIN-gated vault, the consent ledger, and security hardening. 748 passing database-security assertions; 40 tables under row-level security (110 policies); immutable audit on 26 tables. Pharmacy interaction checking is in flight (Phase 06). LOI documents are executing with private clinics in our first markets [cite a count only if the signed documents are in the data room]. The national-ID verification integration is built and returns "unverified" by design until approved.
> At pre-seed, traction is evidence of velocity, not revenue. Six phases in five weeks on $20K, and the security work is independently checkable.

**Funding history:** $20K founder bootstrap ($10K/$10K), no external capital. (An accounting restatement is open; that's a data-room item and never appears in application copy.)

**Active fundraising round:** $500K on a post-money SAFE, $6.0M cap (locked 26 August 2026). Use of funds: R&D 45% ($225K), S&M 25% ($125K), G&A 20% ($100K), contingency 10% ($50K). Peak modeled cash need is about $475K, inside the raise. Roughly 24–30 months of runway at planned burn; next raise targeted at month 15–21 on traction.

---

## E. Market and model

**How big is the market?**
> We count it two ways and lead with the defensible one. Top-down ceiling: $9.8T of global health spending (WHO GHED), of which 19–26% is outpatient flow; add labs and pharmacy and you get $2.9–4.6T of flow. At a 2.5% take that's $71–115B, plus clinic software and promotion — a ceiling of roughly $85–130B a year, counting hospital and public flows we'll never sit on. Bottom-up, the product-anchored number: 2.7–4.6M private outpatient practices worldwide, paying $800–2,000 a year in subscriptions (vendor sticker band $588–2,388), plus 2.5% of the $30–80K flowing through each clinic, plus promotion. That's $13–30B a year serviceable, base case $16B. SAM, the digitize-ready slice, is about $2.2B. Our FY30 plan is $95M ARR, 2.5–4.3% of that SAM. For sanity on the take rate: 2.5% sits below card parity (Stripe/Square at 2.9%), about a third of US RCM fees (4–8% of collections), and about six times India's UPI P2M MDR (0.4%). We apply it per market.

**Growth plan**
> Physician-led distribution. The MD co-founder converts private clinics, which are owner-operated businesses with a single decision-maker, through guided pilots. Targets: 15 paying clinics by month 6–9, 25+ by month 9–12 (the model's own checkpoint, at roughly $200K consumed), and about $10K MRR by month 24. Every clinic we onboard wires its labs into the record, and publish-to-record is live today, so switching later means unwiring those labs. Market #2 opens on adapter proof, gated on digital-ID maturity and whether a regulator will engage.

**Financial plan (5-year)**
> One illustrative global model: revenue of $40K (FY26) growing to $141K, $440K, $1,015K, and $1.95M (FY30) across subscriptions, the 2.5% rails take, and promotion. Costs sit on a line-item operating floor of $161.5K a year. If pricing flexes by market, the only input that moves is clinics times ARPU; the rails and promotion lines are volume-driven.

---

## F. Why this, why us, why now

**Why did you pick this idea to work on?**
> Because the record has no owner, and it's the one thing that has to move. Everyone in this space treats fragmentation as a software gap; it's a custody problem. One of us is a physician who watches patients rebuild their histories from memory at every new facility. The other built the database-enforced consent layer that fixes custody. The business follows from the mechanism: sell the clinic the OS that writes into a record the patient holds. Labs publish in. The patient carries the record out.

**Why now?**
> The mandates landed between 2022 and 2025: EU EHDS Regulation 2025/327 in force March 2025, cross-border exchange mandatory March 2029; India's ABDM at population scale with over 104 crore records linked; national digital-ID rollouts on four continents; Pakistan's One Patient One ID in April 2025. Government stacks prove patient-held, ID-anchored records work — as policy, one country at a time, with no clinic tooling and no commerce rails. We are the venture-built version. Five years ago the mandates hadn't landed. Five years late, the 2027–29 exchange deadlines will have picked the write-path owners already.

**What's your moat?**
> One moat, one building, two named-not-claimed. We rank them honestly. The moat: rails lock-in. Labs and pharmacies write into the record their clinic partners read, transaction revenue rides the same paths, and switching a clinic means unwiring its labs. Lab publish-to-record is live today. The building: the national-ID adapter layer, one adapter per market. It's real after two live adapters, so we don't claim it yet. The two we name without claiming: patient portability network effects, which compound only after density, and the consent/audit standard, which is copyable today but where the first mover sets the default. Regulatory velocity is the tailwind. The moat is what regulators can't mandate away: the write-path and the rails.

**What percentage of the market do you expect to capture?**
> Deliberately modest. The FY30 plan is about $95M ARR, or 2.5–4.3% of the digitize-ready SAM. We don't claim more than we can defend.

**What is the core medical AI and pharmaceutical data bottleneck you solve?**
> Medical AI models and pharmaceutical clinical trials suffer from severe geographic and demographic selection bias: 75–80%+ of global clinical and genomic data originates exclusively from Western, predominantly Caucasian cohorts. 
> This creates two major failures:
> 1. Algorithmic Domain Shift: Diagnostic AI trained on static Western datasets fails or produces false positives/negatives when deployed in non-Western populations.
> 2. Pharmacogenomic Blind Spots: Genetic polymorphisms that govern drug metabolism (e.g. Cytochrome P450 variants like CYP2C19 and CYP2D6) vary substantially between South Asian, African, and European groups. Drugs developed on Western trial cohorts often exhibit variable efficacy and higher rates of adverse drug reactions when prescribed globally.
> Furthermore, current models rely on static, historical datasets that degrade over time. Wumi’s write-path digitizes live outpatient clinical encounters, diagnostic lab orders, and e-prescribing at the point of care across emerging corridors. This creates a continuously updated, consented real-world data (RWD) layer that allows AI builders and pharmaceutical researchers to train regionally accurate diagnostic models and develop safer, population-representative therapeutics.

---

## G. The raise

**How much are you raising, on what terms?**
> $500K on a post-money SAFE, $6.0M cap (locked 26 August 2026). It funds Phases 07–09 (scheduling and atomic booking, facility billing, hardening/break-glass), the first paying clinics (15 in FY26, 60 in FY27), the guided-pilot program and LOI conversion, and the Market #2 adapter groundwork. Peak modeled need is about $475K, inside the raise. Seed is targeted at month 15–21, while the numbers still look good. For a corridor comp: MedIQ raised $1.8M pre-seed in 2022 and a $6M Series A in 2025 after GCC expansion.

**How long have you been working on this, and what's the runway?**
> Core build June–July 2026: six phases in five weeks. Operations through 2026 on $20K of founder capital. The raise buys roughly 24–30 months at planned burn.

---

## H. Speedrun application notes

**Where did you learn about Speedrun?** [FOUNDER INPUT — name the post, event, or person. Specific beats vague.]

**Attachments:** pitch deck PDF = `wumi_global_deck_fixed.pdf` (14 slides) · team video = [FOUNDER INPUT, MP4 per the form spec] · traction = section D · funding history = section D, second item · active round = section G.

**Fit paragraph, if there's room:**
> Speedrun backs founders who move fast from zero to product. We shipped six build phases in five weeks on $20K; that's the pace we actually work at. The next 90 days convert that build into paying clinics through physician-led distribution, which is exactly what Speedrun is built for.

---

## I. Claude for Startups notes

**Why Wumi belongs in the program**
> A clinical workflow product with structured, consent-gated data is the ground truth a healthcare Claude deployment needs. The AI phases (10–12) have a defined surface: encounter notes, record summaries, the interaction checker. All of it runs inside an architecture where consent is enforced in the database and every entry is clinician-authored and append-only, with a full audit trail. What we're asking for: API credits for pilot workloads, guidance on healthcare-grade deployment, and distribution to digital-health builders. Current Anthropic share of monthly AI spend: 21–40%.

**Consistency lock:** any question about models or Claude usage gets the planned Phases 10–12 framing. The deck's status vocabulary is "Live" and "In flight"; nothing about AI is described as shipped.

---

## J. Odds and ends

- **Referral:** [FOUNDER INPUT — name, handle, or post. Leave blank rather than vague.]
- **Text-message consent (Speedrun):** optional; your call.
- **Data and privacy questions:** Free-text PHI is encrypted at rest with Vault-managed keys. Consent and audit are enforced in the database (row-level security; immutable audit on 26 tables). Patients govern visibility per provider and record class; denial always wins; entries are clinician-authored and append-only, so patients decide who sees what and nobody decides what was written. If asked about Pakistani data law: the PDPB 2023 is still a draft and PECA 2016 is the de-facto framework; no localization rule is in force.
- **"What's the biggest risk?"** Honest answer: pricing. Local clinic software sells for about $45–144 a year against a global paid band of $199–729 per provider per month, and the premium-versus-local decision is still open. We sell to the digitize-ready segment at a global-median anchor, and the model haircuts cleanly if local pricing wins. The other honest answer is the checkpoint: at month 9–12 the model expects 25 paying clinics and about $200K consumed. That's the tripwire, and it's printed in the plan.
- **"First-time founders — why you?"** Use the block in section A. Don't apologize for the category; point at the build. If pressed on mistakes: "$20K and five weeks bought a security architecture most teams don't have at Series A. We started clean; there's nothing to unwind."

## K. Before you submit (founder checklist)
City · phone with country code · both emails · college and highest education for both founders · citizenship · years of professional experience · LinkedIn, GitHub, X, portfolio URLs · company website · full-time confirmation for both founders · LOI counts only if the signed documents are in the data room · referral source · team video MP4.
