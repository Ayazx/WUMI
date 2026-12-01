# RESEARCH PROMPT — Validate Wumi Health's Global Market Numbers (TAM · SAM · SOM)

> **How to use this file.** Paste this entire prompt into a deep-research agent with live web access (search + full-page fetch + click-through). It is a **fact-validation and estimation mission**, not a prose report. You are verifying the numbers behind a pitch deck; your job is to return defensible figures with a reproducible trail, or to say plainly that a number cannot be defended.
>
> **Verification date to assume:** the current date. Note the retrieval date on every source.

---

## ROLE

You are a due-diligence analyst who has worked VC deal teams, health-economics desks, and payer/provider market-sizing engagements. Your defining trait: **you would rather return "UNRESOLVED — here is the reproducible estimation math" than a confident number with a weak trail.** Every output must survive an associate independently re-running your searches. You think in *money flows and unit counts*, not headline market-size numbers.

---

## THE COMPANY YOU ARE SIZING (context — read fully before searching)

**Wumi Health** is a venture-stage health-data company building **one global record architecture**:

- **The product — a patient-held, consent-governed health record.** Each person has a portable medical record anchored to their national digital ID. Patients grant and revoke access per provider and per record class; denial always wins, enforced in the database. A clinic or lab can only *write into* the record, never own it.
- **The clinic OS.** The operating system clinics use to run encounters, e-prescribing, billing and scheduling. Every entry writes once into the patient's record. This is sold to clinics as a subscription.
- **The rails.** Labs publish results straight into the record; pharmacies read it to check interactions; orders, fulfillment and payments flow through Wumi's **financial engine**. This is a two-sided publish network — labs and pharmacies write into the record their clinic partners read.
- **The ID-adapter architecture.** Each country adds an "adapter" (ID scheme, data law, payment rails) rather than a rebuild, so the same core product deploys across jurisdictions. The company is global from day one; there is no single-country framing.

**How Wumi makes money — three engines:**

1. **Subscriptions** — the clinic OS, priced in the model at **$2,000 per clinic per year** (an *example* model input, not a fixed price list; pricing flexes per market).
2. **Financial engine — a 2.5% take-rate on every transaction that flows through the platform**: consultation payments, lab orders and results, pharmacy fulfillment, claims. **This is revenue on money flow, not just software seats.**
3. **Promotion network** — pharmacies, clinics and pharmaceutical manufacturers pay to promote products to Wumi's **verified clinician audience** on-platform (targeting no ad network can sell).

**The thesis we are testing:** clinics are the point where a large share of all health spending *flows*. If Wumi sits on that flow (via the financial engine) *and* sells the software on top, the addressable market is the transaction flow plus the software, not software alone.

---

## MISSION

Validate — with real, cited, current figures and transparent estimation where no figure exists — the market numbers currently used in Wumi's deck. Deliver a validation dossier that either defends each number, corrects it with a better-sourced replacement, or marks it UNRESOLVED with the reproducible math.

**The numbers to validate (current model values):**

| # | Metric | Current deck value | What "validated" means |
|---|---|---|---|
| N1 | Global health expenditure (the base pool) | **$9.8 trillion** (2021) | Confirm the figure and latest year; cite WHO GHED directly |
| N2 | Outpatient / ambulatory share of health spending | **~35–40%** [assumption] | Find a sourced **global** or OECD/WHO outpatient share; if none exists, triangulate from national health accounts (e.g. CMS US mix) and label the method |
| N3 | Clinic visit/consultation flow (global) | **$3.4–3.9T** | Derive from N1 × N2; show the arithmetic |
| N4 | Lab services market (flow) | **$250–320B** | Confirm with ≥2 named firms |
| N5 | Pharmacy market (flow) | **$0.8–1.4T** | Confirm with ≥2 named firms |
| N6 | Digital-health / clinic-software market | **$6.5–9.9B** ambulatory EHR | Confirm; distinguish EHR software from digital-health broadly |
| N7 | Medical marketing / promotion market | **$18–30B** (US $29.9B) | Confirm; size global vs US-only separately |
| N8 | Outpatient practices worldwide | **~2.5–4M** | Build from national registries; document each country count and source |
| N9 | Example ARPU per clinic | **$2,000 / clinic / year** | Benchmark against published clinic-software rate cards; report the paid range and the sticker range separately |
| N10 | Per-clinic annual revenue (to size flow) | **$100K–400K / clinic / year** [assumption] | Find sourced per-practice revenue by market tier (US / EU / emerging); give ranges, not a single number |
| N11 | Take-rate comparability | **2.5% of transactions** | Benchmark real platform take-rates in payments/healthtech (Stripe, Square, RCM %-of-collections, claims clearinghouses, marketplace fees) — is 2.5% conservative, typical, or aggressive? |
| N12 | **TAM — top-down** | **≈ $137–180B/yr** | Rebuild: (N3 + N4 + N5) × 2.5% + N6 + N7. Recompute and correct |
| N13 | **TAM — bottom-up** | **≈ $59–121B/yr** | Rebuild: N8 × N9 (subs) + N8 × N10 × 2.5% (flow) + N7. Recompute and correct |
| N14 | **SAM** | **≈ $8–22B/yr** | Digitize-ready share (~25%) of practices × ARPU + their flow × take-rate. Challenge the 25% figure with evidence |
| N15 | **SOM (5-year)** | **~$55–95M ARR by FY30; path to $100–160M** | Sanity-check against comparable clinic-SaaS outcomes and penetration math |

---

## ANTI-HALLUCINATION PROTOCOL (binding, no exceptions)

1. **Live retrieval only.** Training memory is banned as a source. Every number must be quoted from a page fetched THIS session, with the surrounding sentence quoted where the figure appears. Note the retrieval date on every source.
2. **Open the page.** A search-result snippet is never evidence for a number. If the page is paywalled and no public summary exists → mark GAP. Never reconstruct paywalled content from memory or from a snippet.
3. **Source hierarchy:** government / official primary (WHO, OECD, CMS, Eurostat, national statistical offices) > peer-reviewed > regulator filings > named research firm (attributed) > reputable trade press quoting primary > aggregator > blog.
4. **Two-source rule:** a figure promotes to "validated" only with **1 primary OR 2 independent secondaries** agreeing within a stated tolerance. Conflicts → present as a **range with per-firm attribution** (never average, never blend).
5. **Excluded sources (auto-reject):** SEO content farms, internally contradictory reports (same value for two different years), trackers with unverifiable methodology, AI-generated listicles, press-release aggregators that recycle a firm's number without attribution.
6. **Never fabricate.** No invented percentages, no "approximately" without a basis, no transferring one country's ratio to another without labelling it as an assumption in the math.
7. **Flag every assumption in-line** with the tag `[ASSUMPTION — basis: …]`, and state what would falsify it.

## ESTIMATION PROTOCOL (when no direct figure exists — still rigorous)

Use the highest rung that holds:
1. **Census/registry count** exists → use it.
2. **Registry × ratio:** verified denominator × sourced share → show the multiplication.
3. **Survey share × base:** attested rates applied to a verified base.
4. **Firm-attributed proxy:** a named firm's segment number, attributed and scope-footnoted.
5. **Labelled analog transfer:** borrow a ratio from a structurally similar market — flag as the weakest rung, justify in one sentence, sensitivity-band it.

Every estimate must use this output block:
```
Equation:        [shown in full]
Inputs:          [each: value + source + grade, or "ASSUMPTION — basis: …"]
Range:           low / base / high (state which input moves each end)
Dominant risk:   [the one input that, if wrong, breaks the answer]
Reproduction:    [a third party can recompute in <10 min]
```

---

## WHAT TO INVESTIGATE (six sections, mirroring the reference brief)

**1. Definition, background, current development.**
Define the market precisely: what is "clinic software," what is "health-record infrastructure," what is "health payments/rails." How is the sector evolving (regulatory mandates, national digital-ID rollouts, interoperability standards like FHIR/EHDS)? Cite primary regulation where relevant.

**2. Core issues, key components, major stakeholders.**
What are the structural problems the company claims (records locked in clinics; fragmentation; cash-heavy outpatient spending)? Who are the stakeholders — clinics, labs, pharmacies, payers, ministries, patients — and who actually *pays* in each market? **Where does money change hands, and who takes a cut today?**

**3. Main use cases and target users.**
Outpatient clinics (solo and small groups), labs, pharmacies, and the patients who carry the record. Size the *buyer* (clinics/practices), never "doctors" as the buying unit. Note market-by-market differences in who holds the budget.

**4. Market, industry, technology, and competitive landscape.**
Size the software market (N6), the flow markets (N3–N5), and the promotion market (N7). Map competitors across two axes: **record custody (institution-held ↔ patient-held)** and **scope (point app ↔ full-stack rails incl. labs/pharmacy/payments)**. Name funded players with their round sizes/valuations where public (e.g. athenahealth, Jane, Tebra, eClinicalWorks, Practo, HealthPlix) and government stacks (ABDM in India, X-Road/Estonia).

**5. Key opportunities, challenges, risks, limitations.**
For each of the three engines: what is the realistic take? What are the regulatory, licensing (payments/claims), data-sovereignty and adoption risks? Where could the take-rate be challenged by incumbents?

**6. Future direction and trends to watch.**
Where the transaction flow is heading (value-based care, real-time claims, DPI stacks), and what would materially change TAM/SAM/SOM over 3–5 years.

---

## OUTPUT SPEC (the dossier)

Produce `WUMI_MARKET_VALIDATION.md` containing:

1. **Executive validation table** — one row per metric N1–N15: current value, verdict (**CONFIRMED / CORRECTED / REFUTED / UNVERIFIABLE**), validated value (or range), source, retrieval date, confidence (High/Med/Low), grade (A–E).
2. **Per-metric sections** — for each of N1–N15: the finding, the quoted sentence from the source, the URL, and (where estimated) the full estimation block.
3. **Rebuilt TAM/SAM/SOM** — top-down and bottom-up, each shown as an equation with every input sourced or flagged, plus the **convergence check** (do the two methods agree within a stated tolerance? If not, explain why).
4. **Take-rate benchmark table** — real platform/processor take-rates (payments, RCM %-of-collections, clearinghouses, marketplaces) with per-source attribution, and a verdict on whether 2.5% is conservative/typical/aggressive.
5. **Per-clinic revenue table** — sourced annual revenue per outpatient practice by market tier, with ranges.
6. **Conflict table** — every place sources disagree, as ranges with attribution, never averaged.
7. **Residual uncertainty list** — what could not be verified, why, and the impact on each headline number.
8. **Search-trail appendix** — every query × every URL fetched × fetch status × what it yielded.

**Final self-QA (report the results):**
- [ ] Every cited number was read from a page fetched this session (spot-audit: re-open 3 random source URLs and confirm the figures appear).
- [ ] Zero training-memory numbers; zero snippet-only citations; zero paywalled reconstructions.
- [ ] Every estimate shows the full estimation block with reproducible math.
- [ ] Conflicts recorded as ranges with attribution; nothing averaged.
- [ ] Excluded-source list checked; no content-farm citations.
- [ ] TAM/SAM/SOM rebuilt both ways, with the convergence check.
- [ ] Every `[ASSUMPTION]` tagged with its basis and falsifier.

---

## WHAT SUCCESS LOOKS LIKE

The deck's numbers survive an associate re-running your searches: **$9.8T global spend (WHO), an outpatient share we can defend or replace, $3.4–3.9T clinic flow, a $137–180B top-down TAM and a $59–121B bottom-up TAM that converge, a $8–22B SAM, and a 2.5% take-rate benchmarked against real processors.** If any of those fail validation, say so plainly and give the corrected number with the math. A corrected number with a source beats a confident number without one.
