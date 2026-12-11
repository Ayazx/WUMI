# Wumi Health: Independent Global TAM / SAM / SOM Re-evaluation

Prepared 11 December 2026; SAM and SOM updated 12 December 2026. All values are annual, nominal USD, base year 2026, unless stated otherwise. Every figure here comes from the workbook `Wumi-Market-Sizing-Reevaluation.xlsx`. Its formulas trace each figure back to the `Sources` sheet. Confidence labels used throughout: High, Medium, Low, Unverified.

> **Pricing rule followed.** Wumi has no validated price. TAM and SAM measure **industry spend only**, using published market sizes and competitor list prices (Layers 1 and 2). Wumi prices appear in one place only: the SOM sheet. They are labelled **ILLUSTRATIVE ASSUMPTION** and are never added to TAM.

> **[PENDING LEGAL]** The Initial SAM assumes that hosting Pakistani patient data in Mumbai (AWS ap-south-1) passes the legal review flagged in the regulatory matrix. GCC Expansion SAM assumes in-country hosting, which is not yet built.

---

## Update, 12 December 2026: agreed changes to SAM and SOM

> **These numbers replace the SAM and SOM figures from 11 December.** The TAM is unchanged. In the workbook, the new sheets `SAM_v2`, `SOM_v2`, `UPD_Sources` and `UPD_Inputs` hold the new numbers. The old `SAM` and `SOM` sheets are kept for audit and marked SUPERSEDED. Recalculated in LibreOffice: 0 error cells, and all 22 `QC_Tests` pass.

### What changed, and why

1. **Public and private facilities are both counted** in TAM, SAM and SOM. The old SAM multiplied by the private share of health spending (60.3% in Pakistan). That step is gone. Public facilities buy through tenders, so in SOM the public hospital line has a long sales cycle (1–15 new hospitals a year in the base case).
2. **SAM now has two versions.** The **full-vision SAM** counts every product in the Wumi vision, built or not. The **current-product SAM** counts only what is built today: clinic EHR and practice management (N02), dental (N03), lab (N04), pharmacy (N05), patient engagement (N09) and the hospital pilot (N01).
3. **The United States is in SAM and SOM.** US lines start in year 2 (base), the first full year after funding. The conservative case starts in year 3 and the upside case in year 2 at higher volume. **[PENDING LEGAL]** US entry needs HIPAA-compliant US hosting and a US entity, neither of which exists yet. **[DESIGN ONLY]** No US go-to-market has been built.
4. **SOM counts unbuilt products only from the year they ship.** No unbuilt product is in the base SOM lines yet. Each one gets a line when it has a ship date on the roadmap.
5. **Churn now has a first-year step.** New customers churn at 30% in their first year (base) and then at the line's normal rate (12–18%). The conservative case uses the 39% SMB benchmark for the first year. The upside case has no step. Hospitals keep 8% with no step, because switching hospital systems is costly. Benchmark: CRV (June 2026), about 4.1% a month, roughly 39% a year, for SaaS priced at $500–5,000 a year (`CRV-CHURN`).
6. **The Pakistan card share is now 5% / 7.5% / 10%, not 50% / 75% / 100%.** The State Bank of Pakistan shows that all point-of-sale card payments in FY26 came to only PKR 3.1 trillion across the whole economy. At the old 75% share, health alone would have been about 34% of that. The new base share is about 3.4% (`GAP_Payments` rows 17–18). IPA found that only 4.3% of people in Pakistan paid a merchant digitally in 2024. The pool is a **card-fee pool, not a Wumi SAM**.
7. **The procurement figure is now labelled an illustrative revenue opportunity, not a SAM.** It uses Wumi's assumed share and fee, so under the pricing rule it can't be a SAM. Pakistan pharmacy purchases are now valued at what pharmacies pay: retail value × (1 − 15% DRAP retailer discount). DRAP sets that 15% retailer discount. It sets no distributor margin, and it has no rule on online B2B marketplaces. The Drugs Act 1976 s.23 requires a licence to sell drugs, and "sell" includes distribution. **[DESIGN ONLY] [PENDING LEGAL]**

### New headline numbers (base, 2026 USD)

| Measure | Conservative | Base | Upside | Was (11 Dec) |
|---|---|---|---|---|
| Global TAM: core provider software (N01–N11) | $52.2B | **$79.4B** | $119.8B | unchanged |
| **Full-vision SAM: Pakistan + GCC + US**, public + private, all products | | **$36.72B** | | $21.7B "long-term" (no GCC/PK, small-practice only) |
| of which Pakistan | | $64.9M | | |
| of which GCC (6) | | $814.9M | | |
| of which United States | | $35.84B | | |
| **Current-product SAM: Pakistan**, public + private | | **$46.9M** | | $28.3M (private only) |
| Current-product SAM: Pakistan, excluding the hospital pilot | | $25.6M | | |
| Current-product SAM: United States, excluding hospitals | | $14.16B | | |
| Year-1 SOM (ARR) | $0.01M | $0.03M | $0.10M | $0.03M |
| Year-3 SOM (ARR) | $0.10M | $0.75M | $2.95M | $0.41M |
| **Year-5 SOM (ARR)** | **$0.62M** | **$3.86M** | **$16.14M** | $1.78M |
| of which United States, year 5 | $0.30M | $2.20M | $9.69M | not modelled |
| of which Pakistan, year 5 | $0.24M | $1.15M | $4.47M | $1.24M |
| Pakistan patient card-fee pool (not a SAM) | $7.3M | $11.0M | $14.6M | $109.5M |
| Procurement, Pakistan + GCC: illustrative revenue opportunity (not SAM) | | $74.8M | | "$77M SAM" |

Full-vision SAM equals the core TAM of the three countries, because every product is counted and public and private buyers are both included. Base year-5 SOM is 0.01% of full-vision SAM, 2.4% of current-product SAM in Pakistan, and 0.02% of current-product SAM in the US.

### How SOM is calculated

For each line (one market × one customer type), each year:

- **active(t) = [active(t−1) − new(t−1)] × (1 − churn) + new(t−1) × (1 − first-year churn) + new(t)**
- **ARR(t) = active(t) × ACV**

Year 1 is calendar 2027. ACVs are **ILLUSTRATIVE ASSUMPTIONS** set at or below published competitor prices, as the pricing rule requires.

| Line (base) | ACV | Churn | First-year churn | New customers Y1–Y5 | Year-5 active | Year-5 ARR | Price evidence |
|---|---|---|---|---|---|---|---|
| Pakistan clinics | $250 | 15% | 30% | 60 / 200 / 450 / 800 / 1,200 | 2,155 | $0.54M | xMed Basic+ Rs 7,500/mo |
| Pakistan dental | $250 | 15% | 30% | 10 / 40 / 90 / 150 / 220 | 403 | $0.10M | Open Dental outside-US $89/location/mo |
| Pakistan labs | $900 | 15% | 30% | 5 / 20 / 45 / 80 / 120 | 215 | $0.19M | CrelioHealth LIS $600/mo |
| Pakistan pharmacies | $100 | 18% | 30% | 20 / 100 / 250 / 450 / 700 | 1,213 | $0.12M | xMed pharmacy add-on Rs 1,000/mo |
| Pakistan hospitals (public + private) | $6,000 | 8% | 8% | 1 / 3 / 6 / 10 / 15 | 32 | $0.19M | Healthray INR 54,000/yr; public = tender |
| GCC clinics | $1,500 | 12% | 30% | 0 / 0 / 20 / 60 / 120 | 174 | $0.26M | Clinicea $59–89/practitioner/mo |
| GCC labs | $10,800 | 12% | 30% | 0 / 0 / 3 / 8 / 15 | 22 | $0.24M | CrelioHealth UAE $900–1,800/mo |
| **US clinics** | $3,000 | 15% | 30% | 0 / 20 / 80 / 200 / 400 | 598 | **$1.79M** | Tebra $349–799/provider/mo; Cliniko $95/practice/mo |
| **US dental** | $1,500 | 15% | 30% | 0 / 5 / 20 / 50 / 100 | 149 | **$0.22M** | Open Dental $149–199/location/mo |
| **US labs** | $6,000 | 15% | 30% | 0 / 2 / 5 / 10 / 20 | 31 | **$0.19M** | CrelioHealth US $600–1,400/mo |
| **Total** | | | | | | **$3.86M** | |

The new-customer counts for the Pakistan and GCC lines are unchanged from 11 December. Every input for all three cases, and its benchmark link, is in sheet `SOM_v2`. **Capacity check:** base year 5 needs about 2,910 go-lives. At 250 go-lives per implementer a year (ASSUMPTION), that is about 12 implementation staff.

### What still needs proof

- **Churn is unproven.** Measure real cancellations from pilot customers. Annual prepaid contracts would lower it.
- **US volumes are assumptions.** The volumes start in year 2 and assume funding, a US entity and HIPAA hosting.
- **Unverified capability flags.** The current-product flags for patient engagement (N09) and the hospital pilot (N01) are **[UNVERIFIED]** against the code.
- **[PENDING LEGAL]** Hosting Pakistani patient data in Mumbai still needs legal review.
- The procurement revenue opportunity also needs a drug sale or distribution licence (Drugs Act s.23) and a legal review.

### New sources (all opened on 12 December 2026)

| ID | Publisher | What was taken | Link |
|---|---|---|---|
| SBP-APSR-FY26 | State Bank of Pakistan | Digital share 92% of volume and 38% of value, including ATM; POS card payments PKR 3.1T | https://www.sbp.org.pk/assets/document/publications/Annual-Payment-Systems-Review-FY26.pdf |
| SBP-PR-FY26 | State Bank of Pakistan | 13.2bn digital of 14.3bn retail transactions | https://www.sbp.org.pk/assets/documents/press-release/PR-06-October-2026.pdf |
| IPA-CASH | Innovations for Poverty Action | Only 4.3% of individuals paid a merchant digitally in 2024 | https://poverty-action.org/why-pakistans-shopkeepers-and-customers-keep-choosing-cash-over-digital-payments |
| DAWN-SBP-Q2FY26 | Dawn | POS and e-commerce card payments about 1.7m a day | https://www.dawn.com/news/1983912 |
| TRIB-SBP-Q2FY26 | Express Tribune | 66.7m cards, 3.1m credit cards; ATM withdrawals dominate value | https://tribune.com.pk/story/2598527/cash-grip-persists-despite-digital-surge-sbp |
| PBS-NHA-2122 | Pakistan Bureau of Statistics | Total health spending Rs 1,962bn; Rs 8,526 per capita; out-of-pocket about 47% | https://www.pbs.gov.pk/wp-content/uploads/2020/07/NHA-Pakistan-2021-22.pdf |
| DAWN-OOP-2024 | Dawn | Out-of-pocket Rs 983bn; medicines 50.6%, doctor fees 12.9%, lab tests 8.2% | https://www.dawn.com/news/1872505 |
| APP-PES-2026 | Associated Press of Pakistan | Public health spending Rs 942.2bn in FY2025 | https://www.app.com.pk/national/health-sector-spending-rises-1-9-to-rs-942-2-billion-economic-survey/ |
| CMS-NHE | US CMS | $5.3T NHE; $556.6B out-of-pocket; $15,474 per person | https://www.cms.gov/data-research/statistics-trends-and-reports/national-health-expenditure-data/nhe-fact-sheet |
| ONS-UKHA | UK ONS | About £345bn; out-of-pocket 14.1%; 81% government-funded | https://www.ons.gov.uk/peoplepopulationandcommunity/healthandsocialcare/healthcaresystem/bulletins/ukhealthaccounts/2024and2025 |
| EUROSTAT-HCE | Eurostat | €1,720bn in 2023; household out-of-pocket 14.9% | https://ec.europa.eu/eurostat/statistics-explained/SEPDF/cache/123242.pdf |
| ALPEN-GCC | Alpen Capital | GCC health spending $109.1bn (2024E) to $159bn (2029F) | https://alpencapital.com/report/gcc-healthcare-industry-report-2025/ |
| DRAP-DPP-2018 | DRAP | 15% retailer discount on MRP; no distributor margin; no online or marketplace rule | https://dra.gov.pk/wp-content/uploads/2025/04/Drug-Pricing-Policy-2018.pdf |
| DRUGS-ACT-1976 | Government of Pakistan | s.23: licence needed to sell; "sell" includes distribution | https://www.dra.gov.pk/wp-content/uploads/2022/10/Drugs-Act-1976.pdf |
| DRAP-GDP-DRAFT | DRAP | Draft distribution guidance; no operative e-commerce rules | https://www.dra.gov.pk/wp-content/uploads/2022/05/Guidelines-on-Good-Distribution-Practices-for-Pharamceutical-Products-DRAP-GDP-28-May2020.pdf |
| TRIB-MARGINS | Express Tribune | Minister cited dealer margins "up to 40%"; not a DRAP figure | https://tribune.com.pk/story/2626336/drug-margins-put-under-scrutiny |
| BOL-DRAP-ONLINE | BOL News | DRAP action against unauthorised online drug sale and advertising | https://www.bolnews.com/health/drap-warns-of-strict-action-over-unauthorized-online-drug-promotion/ |
| CRV-CHURN | CRV | SMB SaaS churn about 4.1% a month (about 39% a year) at $500–5,000 ACV | https://crv.com/content/saas-churn-rate |
| FOUNDAMENTAL-B2B | Foundamental | Context only: B2B marketplace margins of about 3–6% | https://www.foundamental.com/perspectives/foundamentals-b2b-commerce-benchmarks |
| US price benchmarks | Tebra, Cliniko, Open Dental, CrelioHealth | US ACV evidence | https://www.tebra.com/pricing/overview · https://cliniko.com/pricing/ · https://opendental.com/site/fees.html · https://creliohealth.com/pricing/ |

**Figures we could not confirm on the cited pages, so they are not used:** Oladoc consultation fees, Chughtai package prices, the PACRA figures ($12.5B provider market and the $300–400M diagnostics market), 2.03 million digital merchants, WHO's $10.2T and 17.3% global figures, the 73% outpatient share, £345.1B and £48.5B. The World Bank out-of-pocket page and the Economic Survey 2025–26 PDF would not load.

---

## 1. Executive summary

| Measure | Conservative | Base | High / Upside | Previous model |
|---|---|---|---|---|
| **Global TAM, core provider software (N01–N11)** | $52.2B | **$79.4B** | $119.8B | $250.6B TD (ex-Pakistan) / $252.1B incl. Pakistan |
| Services layer (N12), not in headline | $29.7B | $41.0B | $114.6B | Was inside TAM (S09) |
| Ecosystem sized (US ads + global RWE), not in headline | $1.3B | $5.5B | $29.3B | Was inside TAM |
| **Full-vision SAM: Pakistan + GCC + US, public + private (12 Dec)** | – | **$36.72B** | – | Global SAM $39.1B TD |
| **Current-product SAM: Pakistan, public + private (12 Dec)** | – | **$46.9M** | – | Pakistan excluded |
| Current-product SAM: US excl. hospitals (12 Dec) | – | $14.16B | – | not modelled |
| Year-1 SOM (ARR) | $0.01M | $0.03M | $0.10M | – |
| Year-3 SOM (ARR) | $0.08M | $0.41M | $1.50M | $13.0M |
| **Year-5 SOM (ARR), incl. US (12 Dec)** | $0.62M | **$3.86M** | $16.14M | $18.69M served (or $35.20M all streams) |

**What changed and why:**

1. **TAM is about 69% lower.** The base falls from $252B to $79B for four reasons:
   - One input failed a plausibility check: a $116B "pharmacy management system" figure, 1.8× its own publisher's hospital-IT market. That single input made up 42% of the old total.
   - Services and implementation were counted inside the software TAM.
   - The same publisher totals were reused across several streams. For example, the HIS total fed S01, S02, S08 and S09.
   - Payments, procurement and advertising streams were built from unsourced multipliers.
   
   Together the old pharmacy stream (S07) and services stream (S09) made up 54% of the old top-down TAM.
2. **The 43 streams collapse to 16 independent revenue pools.**
   - Eleven are core software; together they are the headline TAM.
   - One is services, reported separately.
   - Four are ecosystem pools, reported separately and only partly sized.
   - Stream treatments: 17 merged, 6 excluded, 7 moved to the ecosystem layer, 1 moved to services, 1 carved down to software only, and 11 retained (one of them software only).
3. **SAM is now built country by country.** Pakistan, the initial market, is included: its core-software TAM is about $65M, and its private, Wumi-serviceable portion is about $28M a year. The six GCC countries add about $0.2B. The old "MENA" row was really Saudi Arabia, Dubai, Kuwait, Qatar and Israel combined, and it no longer exists.
4. **SOM is about 90% lower.** It is now a customer-cohort model with explicit churn and implementation capacity. Base year 5 is about 2,400 active Pakistani clinics and pharmacies plus a small GCC entry. The old model applied hypothetical Wumi prices (for example $95,000 per hospital) to unit counts. Those prices were never labelled as assumptions.

**Investment conclusion.** Wumi addresses a real global software market of roughly $50–120B. That figure is defensible to a skeptical investor because each segment uses one published pool, carve-outs come from publisher splits, and the result cross-checks against vendor revenue. But Wumi's market **today** is a $25–30M-a-year Pakistani private-sector pool. That pool grows to about $250M with GCC entry, which requires licensing and in-country hosting. The five-year revenue story is therefore about winning share in a small, under-digitised home market and then entering the Gulf, not about capturing a slice of $250B.

---

## 2. Wumi market definition

The TAM is the **annual industry spend on independent, non-duplicated software markets that Wumi's product vision could serve**. It is measured from published market sizes (Layer 1) and checked bottom-up with facility counts × competitor list prices (Layer 2).

| Layer | Segments | In headline TAM? | Why |
|---|---|---|---|
| Core provider software | N01 hospital HIS/EHR · N02 ambulatory EHR+PM · N03 dental · N04 LIS · N05 pharmacy software · N06 interoperability · N07 RCM/billing/claims software · N08 AI documentation · N09 patient engagement · N10 CDS · N11 ERP/inventory | **Yes** | Software that providers buy; this is Wumi's product category |
| Services | N12 implementation, integration, support | No, reported separately | Mostly one-time or labour revenue, not software. The old model annualised it. |
| Ecosystem | N13 payments/wallet · N14 procurement marketplace · N15 advertising · N16 RWE/research | No, reported separately | Requires licences, a marketplace or audience scale Wumi does not have. N13 and N14 have no independent revenue estimate, so they are **not sized**. |

Wumi's current product scope (clinic OS, dental, lab, pharmacy, patient app; hospital pilot 12 Dec 2026) is mapped through capability flags on the `SAM` sheet. AI scribe, WhatsApp/voice automation and interoperability are marked **[UNVERIFIED]**: they were not confirmed in code during this job.

---

## 3. Original model audit

All 11 source files named in the brief were found and inspected. **No files are missing.** They include the mature-vision workbook (7 sheets), the 43-stream CSV, the geographic bridge, the report, the competitor-price workbooks, `reprice.py`/`reprice_full.py`, and the price-research notes and prompt. Original values are preserved on the `Original_Model` sheet.

**Reconstruction.** I reproduced the following original figures:

| Measure | Value |
|---|---|
| Top-down base | $252.10B |
| Bottom-up base | $183.96B |
| TD/BU midpoint | $218.03B |
| SAM midpoint | $34.06B |
| SOM Y5 base (full workbook) | $50.69M |
| SOM Y3 base | $13.01M |
| Appendix ex-Pakistan TD | $250.64B |
| Appendix BU low | $177.07B |
| Appendix SAM TD | $39.11B |
| Appendix SAM BU low | $25.06B |
| Appendix SOM, served streams | $18.69M |
| Appendix SOM, all streams | $35.20M |

**Formula audit.** There are 26 findings in total; see `Formula_Audit`. All 21 issues the brief listed were tested, and the appendix's diagnosis was correct on all of them. The most important findings:

| # | Finding | Effect |
|---|---|---|
| 1 (S07) | The unpriced part of the pharmacy stream is robots ($23.7B) and outsourced fulfilment ($33.3B), not software. The TD input itself ($116B) is implausible. | Largest single error |
| 2, 21 (S09) | Services were derived as shares of HIS and PMS totals. One-time projects were annualised with an unsupported 15% vendor-change rate. | Double count + one-time-as-recurring |
| 3 (S01/S02) | One HIS technology pool was split 77/23 into two streams; S02 is not a separate market | Structural duplication |
| 5, 12 (E01/E02) | Both streams drew on the same $6.6B ERP pool | Duplication |
| 7, 10 (W02/W04) | Built from world population × unsourced rates, or an HSA business × 4.8 "network equivalents" | Unsupported |
| 8 (A01–A08) | US pharma ad spend × 1.65 "world multiplier" × further unsourced shares, sliced into eight streams | Unsupported + duplication |
| 22 (new) | The headline averaged contradictory TD and BU figures (midpoint) | Hides errors |
| 23 (new) | SAM = TAM × three unsourced shares, applied the same way to every stream | Not country-level |
| 24 (new) | SOM used Wumi prices (e.g. $95k/hospital) without labelling them assumptions | Violates the pricing rule |
| 25 (new) | 40% of hospital counts and 51% of medical sites in the BU base were modelled gap-fill, presented as a census | False precision |
| 26 (new) | The HIS total was used four times (S01, S02, S08, S09), with shares that sum to more than 100% | Duplication |

Brief issue 20 (the $18.69M headline vs the $18.68M stream sum) is rounding and is immaterial.

---

## 4. Revised market segmentation

Each original stream maps to one revised segment. The full row-level assessment answers all 16 questions in brief §6 (`Stream_Audit_43` / `Deliverable-3-Stream-Audit-43.csv`).

| Revised | Original streams | Treatment |
|---|---|---|
| N01 Hospital HIS incl. inpatient EHR | S01, S02 | Merged |
| N02 Ambulatory EHR + practice management | S03, S04 | Merged (PM is a feature of most ambulatory EHRs) |
| N03 Dental | S05 | Retained |
| N04 LIS | S06 | Retained, software only |
| N05 Pharmacy software | S07 | Carved down to software; automation and fulfilment excluded |
| N06 Interoperability | S08 | Retained; zero in conservative case (embedded) |
| N07 RCM, billing, claims software | F05, F06, W03 | Merged |
| N08 AI documentation | C03, C04, C05 | Merged; C05 had no separate pool |
| N09 Patient engagement and navigation | C01, C06 | Merged |
| N10 Clinical decision support | C02 | Retained; zero in conservative case (embedded in EHR) |
| N11 ERP, inventory, supply chain | E01, E02 | Merged |
| N12 Services | S09 | Moved out of headline |
| N13 Payments, wallet | F01–F04, W01, W02, W04 | Not sized; W02, W04, F03, F04 excluded |
| N14 Procurement marketplace | E03–E07 | Not sized (GMV is not revenue) |
| N15 Advertising | A01–A09 | US-only estimate; no defensible global figure |
| N16 RWE and research | R01, R02 | Published RWE market |

---

## 5. Overlap and double-counting findings

I built a full 43 × 43 matrix (`Overlap_Matrix` / `Deliverable-4-Overlap-Matrix.csv`) and checked 903 unique pairs:

| Classification | Pairs |
|---|---|
| Direct revenue overlap (D) | 83 |
| Adjacent, distinct revenue pools (A) | 60 |
| Partial functional overlap (P) | 14 |
| Embedded functionality (E) | 3 |
| No meaningful overlap | Remainder |

Explanations for the 45 material pairs are in `Overlap_Notes`.

**How duplicates were removed (single method).** Each publisher pool is used once, in one segment. Where a segment needs only part of a pool, the carve-out uses the **publisher's own disclosed split**, never an invented percentage. Splits used:

| Split | Source |
|---|---|
| Software vs services | Mordor |
| End-user split | e.g. dental clinics 85.13% |
| Acute share | GVR EHR 45.2% |

Where no disclosed split exists, the overlap is **UNRESOLVED**, and the scenarios bracket it instead. For example, interoperability and CDS are zero in the conservative case (treated as embedded in EHR/HIS) and full value in the high case.

Unresolved overlaps that remain:

- N09 patient engagement vs N02 booking/portal features.
- N07 hospital RCM vs N01 HIS billing modules. The base case keeps only the standalone hospital RCM share.
- N08 AI scribe vs EHR-embedded AI.

The evidence that would resolve them is publisher data split by buyer type and by standalone vs embedded purchase.

---

## 6. Top-down TAM

| Segment | Conservative | Base | High | Main source (tier) | Confidence |
|---|---|---|---|---|---|
| N01 Hospital HIS/EHR | $16.95B | $26.01B | $35.81B | GVR HIS; GVR EHR; Mordor HIS (T2–3) | Medium |
| N02 Ambulatory EHR + PM | $13.79B | $15.97B | $19.50B | GVR EHR; Mordor PMS | Medium-Low |
| N03 Dental | $2.23B | $2.23B | $2.62B | Mordor dental PMS | Medium |
| N04 LIS | $0.48B | $1.06B | $2.65B | Mordor LIS | Medium |
| N05 Pharmacy software | $1.78B | $5.14B | $7.70B | Base: Growth Market Reports pharmacy software × 63.5% software share (2025, Tier 3; revised 11 Dec). Cons/high: GVR pharmacy inventory software excl./incl. cabinets | Low |
| N06 Interoperability | $0 | $2.58B | $5.61B | Mordor interoperability | Low |
| N07 RCM software | $7.48B | $11.54B | $21.61B | Mordor RCM; GVR RCM | Medium-Low |
| N08 AI documentation | $0.64B | $1.15B | $1.15B | Mordor; GVR AI clinical conversation | Medium |
| N09 Patient engagement | $4.84B | $6.96B | $9.68B | Mordor; GVR patient engagement | Low |
| N10 CDS | $0 | $2.71B | $4.45B | Fortune Business Insights CDSS | Low |
| N11 ERP | $4.03B | $4.03B | $9.00B | Mordor; GVR healthcare ERP | Medium |
| **Core TAM** | **$52.22B** | **$79.37B** | **$119.79B** | | |

**Rejected sources.** Mordor "pharmacy management system" ($116.45B in 2026) was rejected because:
- it is 1.78× Mordor's own HIS market;
- other publishers put the same category at $27–90B;
- its scope appears to include dispensing hardware and services.

Full Mordor HIS, including services and hardware, was rejected for N01. It would add $39.5B, and that amount is either services (already in N12) or hardware (out of scope).

**Floor check (Tier 1 filings).** Three vendors alone together earn $7.39B, which is 9.3% of base core TAM:
- Epic, 2024 revenue: $5.7B
- Waystar, FY2025: $1.10B
- Veradigm, FY2025: $0.59B

That share is plausible for a fragmented global market.

---

## 7. Bottom-up TAM and reconciliation

Bottom-up = **facilities × competitor list price**. It is calculated only where an official count and a public price both exist (`TAM_BottomUp`).

| Country / segment | Facilities | BU base | TD allocated | TD ÷ BU | Reading |
|---|---|---|---|---|---|
| US clinics (N02) | 218,066 offices | $1.57B | $7.21B | 4.6 | BU prices one physician per office; real practices are larger. TD is plausible. |
| US dental (N03) | 135,665 | $0.32B | $1.01B | 3.1 | Same per-office effect plus imaging and add-ons |
| US labs (N04) | 16,635 | $0.28B | $0.48B | 1.7 | Close |
| US pharmacy (N05) | 41,792 | $0.27B | $2.32B | 8.6 | UK price used as a proxy. The gap suggests either US prices are well above UK list or the revised base is high for the US. |
| England pharmacy (N05) | 10,388 | $0.07B | $0.19B | 2.8 | TD above list-price potential |
| Pakistan clinics (N02) | 73,650 | $24.0M | $13.6M | 0.54 | Pakistan TD is **not overstated**; about half of list-price potential |
| Pakistan pharmacy (N05) | 40,000 | $4.3M | $4.2M | 0.97 | Close |
| Pakistan labs (N04) | 2,400 | $8.6M | $0.9M | 0.10 | US price proxy, so BU is overstated. Low confidence. |
| Oman clinics (N02) | 1,552 | $2.6M | $4.3M | 1.7 | Close |
| Oman pharmacy (N05) | 975 | $6.3M | $1.4M | 0.22 | UK proxy price; unreliable |

The two methods were **not averaged**. TD drives the headline. BU is a plausibility test.

Differences are explained by:
- **Per-office vs per-practitioner pricing**, which makes BU low in the US.
- **Paid adoption below 100%**, which makes BU high in Pakistan.
- **Proxy prices**, which make BU unreliable in Oman pharmacy and Pakistan labs.

Bottom-up for hospitals, RCM, interoperability and ERP is **UNRESOLVED**. No public hospital-grade price exists: they are enterprise quotes. The brief's issues 2–5 and 13–14 cannot be priced from public evidence; procurement tenders would be needed.

---

## 8. SAM (11 December version: SUPERSEDED by the 12 December update above)

| SAM tier | Definition | Base |
|---|---|---|
| **Initial** | Pakistan core TAM × capability flag × private share of health spending (WHO GHED 60.3%) | **$28.3M** |
| **Expansion** | GCC six-country TAM weighted by each country's private share, plus Pakistan public-sector demand. Requires Arabic, NPHIES (Saudi), DHA/DoH/MOHAP licensing, and in-country hosting. | **$237.8M** |
| **Long-term** | US + UK + EU-27, SMB-type segments only (clinics, dental, labs, pharmacy, AI scribe, engagement). Hospital, RCM and ERP excluded. | **$21.7B** |

Segments in the Initial SAM: N01 (pilot), N02, N03, N04, N05 and N09. Initial SAM is 44% of Pakistan's core TAM. Expansion SAM is 27% of GCC + Pakistan core TAM.

**[PENDING LEGAL]** Initial SAM is conditional on the Mumbai hosting review. Flags are editable (orange cells). Capability statuses marked **[UNVERIFIED]** should be confirmed by the team.

---

## 9. SOM (11 December version: SUPERSEDED by the 12 December update above)

The SOM uses customer cohorts: active customers in a year = last year's active × (1 − churn) + new customers. ARR = year-end active customers × ACV.

- **The ACVs are illustrative Wumi prices (ASSUMPTION).** Each is benchmarked against a local competitor on the same row. For example, base Pakistan clinic ACV is $250/yr, which is 0.77× xMed Basic+.
- Year 1 is calendar 2027. GCC starts in year 3 (base), after licensing.

| Line (base) | Y5 active | ACV (assumption) | Y5 ARR |
|---|---|---|---|
| Pakistan clinics | 2,359 | $250 | $0.59M |
| Pakistan dental | 442 | $250 | $0.11M |
| Pakistan labs | 235 | $900 | $0.21M |
| Pakistan pharmacies | 1,301 | $100 | $0.13M |
| Pakistan hospitals | 32 | $6,000 | $0.19M |
| GCC clinics | 188 | $1,500 | $0.28M |
| GCC labs | 24 | $10,800 | $0.26M |
| **Total** | | | **$1.78M** |

**Capacity check.** Year 5 needs 2,390 new customers. At 250 go-lives per implementer per year, that is about 10 implementation staff. This is feasible with seed funding; it is not feasible bootstrapped.

**Share of SAM.** Base SOM is about 4.4% of Initial SAM in Pakistan and 0.7% of Initial + Expansion SAM.

No generic 1% or 5% penetration rate was used.

---

## 10. Geographic analysis

Each country's share is its share of world current health expenditure (WHO GHED 2024; 237 countries and areas, each assigned once). This allocation is checked against publisher North America shares:
- US + Canada CHE share: 47.5%
- Publisher North America shares: 41.6–47.2%

The comparison shows a slight over-allocation to North America. **Low confidence** for small countries.

| Region | Core TAM base |
|---|---|
| Pakistan | $64.9M |
| Saudi Arabia | $455.5M |
| UAE | $227.6M |
| Kuwait | $56.5M |
| Qatar | $40.2M |
| Oman | $21.4M |
| Bahrain | $13.6M |
| **GCC total** | **$814.8M** |
| United States | $35.84B |
| United Kingdom | $2.91B |
| EU-27 | $14.11B |
| India | $0.80B |
| China | $7.18B |
| Other Asia-Pacific | $7.82B |
| Other MENA (incl. Israel) | $0.92B |
| Africa | $0.68B |
| Latin America | $3.97B |
| Other markets | $4.27B |
| **World** | **$79.37B** |

FX rates used:
- PKR: SBP closing rate, 3 Dec 2026.
- EUR, GBP and INR: ECB reference rates via Banca d'Italia, 10 Nov 2026.
- SAR and AED: official pegs.

---

## 11. Market growth

Current (2026) sizes drive the TAM. Forecasts are shown separately (`Growth`) and are never used to inflate current TAM.

| Segment | Publisher CAGR |
|---|---|
| N08 AI documentation | 21–26% (fastest) |
| N11 ERP | 14% |
| N09 Patient engagement | 14% |
| N04 LIS | 13% |
| N06 Interoperability | 11% |
| N03 Dental | 11% |
| N07 RCM | 10% |
| N01 HIS | 6.5% (mature) |
| N02 EHR | 5.7% (mature) |

Forecast horizons differ (2031–2035) and are flagged.

---

## 12. Competitive pricing

There are 31 verified price lines in `Prices` / `Deliverable-6-Competitor-Pricing.csv`. Every line has its unit, basis and access date.

| Category | Vendor price lines |
|---|---|
| Clinic and practice software | Cliniko, Tebra, AdvancedMD (4–8% of collections, which is a percentage, not a subscription), CharmHealth, Clinicea (GCC), xMed (Pakistan), Healthray (India) |
| Dental | Open Dental, Dentally |
| Labs | CrelioHealth (US and UAE) |
| Pharmacy | Cegedim (UK) |
| Claims | Claim.MD |
| Payments | Stripe (UAE) |
| Clinical reference | UpToDate |
| AI scribe | Freed (tier unclear) |

No public price exists for Heidi or Zocdoc. Units are never mixed.

The old workbook's 188 "price lines" included many lines marked "not re-read", plus model prices. They are **not** 188 independent observations.

---

## 13. Key risks

1. **The pharmacy software size is the weakest number.** Sources range from $1.4B to $8.1B (excluding rejected outliers). Revised 11 Dec: base raised to $5.1B using Growth Market Reports' pharmacy software figure ($8.1B in 2025, 63.5% software). Range $1.8B to $7.7B. Mordor ($116B) and Introspective ($64B) remain rejected.
2. **Publisher reports are Tier 2–3.** Their methodologies are paywalled and not fully disclosed. Each was scope-checked, and the floor check against vendor revenue passes.
3. **CHE allocation** assumes software spend tracks health spend. This likely overstates low-income markets and understates the US.
4. **Legal and regulatory.** The Initial SAM depends on Mumbai PHI hosting **[PENDING LEGAL]**. GCC depends on in-country hosting and licensing that are not yet in place.
5. **Pricing.** Wumi pricing is unvalidated. SOM moves roughly in line with ACV.

---

## 14. Research limitations

- **Counts not re-read.** The US County Business Patterns counts and the NHSBSA England pharmacy count could not be re-read; the proxy blocked the Census site and NHSBSA errored. They are carried from the original workbook and marked **Unverified**.
- **Data gaps:**
  - Bahrain has no usable facility count.
  - UAE federal (MOHAP) data could not be retrieved.
  - Pakistan counts come from WHO EMRO and provincial commissions; registrations are not the same as operating facilities.
- **No public prices** were found for hospital HIS, RCM, ERP, Pakistani pharmacy software or Pakistani LIS.
- **Not sized.** N13 payments and N14 procurement have no independent estimate. Advertising (N15) is US-only.
- **Snippet-only evidence.** One price (UpToDate $579) was taken from a search summary rather than an opened page.

---

## 15. Investment-ready conclusion

> Wumi is building for a **~$79B a year global provider-software market** (range $52–120B; 2026; scope-checked, with overlapping reports removed). Its **serviceable market today is ~$28M a year** in Pakistan's private sector. It expands to **~$238M** with GCC entry. A realistic base case reaches **~$1.8M ARR by year 5** (range $0.4–6.5M) at illustrative prices. The opportunity is real but staged: the investment case rests on winning Pakistan's under-digitised private clinics, labs and pharmacies, and on proving the GCC entry, not on the size of the global number.

### Decisions for Wumi

1. Adopt "core provider software" as the headline TAM definition, with services and ecosystem pools shown separately.
2. Validate pricing with 10–20 pilot customers before any SOM figure goes to investors as more than illustrative.
3. Confirm the capability flags marked [UNVERIFIED]: AI scribe, WhatsApp/voice and interoperability.
4. Complete the legal review of Mumbai hosting, and plan GCC data residency.
5. Decide whether deck slide 6 should be replaced with the revised slide supplied. The deck has **not** been changed.

---

### Annex: deliverable map

| # | Deliverable | File |
|---|---|---|
| 1 | Executive report | this file (.md and .docx) |
| 2 | Master workbook (formulas) | `Wumi-Market-Sizing-Reevaluation.xlsx` |
| 3 | 43-stream audit | `Deliverable-3-Stream-Audit-43.csv` (+ sheet) |
| 4 | Overlap matrix | `Deliverable-4-Overlap-Matrix.csv`, `Deliverable-4-Overlap-Notes.csv` |
| 5 | Facility census | `Deliverable-5-Facility-Census.csv`, `Deliverable-5-Countries-CHE.csv` |
| 6 | Competitor pricing | `Deliverable-6-Competitor-Pricing.csv` |
| 7 | Source register | `Deliverable-7-Source-Register.csv` |
| 8 | Investor slide | `Wumi-Market-Opportunity-Slide-Revised.pptx` (+ .png) |
| – | Audit trail | `Audit-Trail.csv` |
| – | Reproduce | `reproduce/` (data.py, build.py, evidence-log.md) |

---

## Addendum (11 Dec 2026, evening): gap check, pharmacy revision and newly sized streams

The full checklist of every capability in the brief is on sheet `GAP_Check`.

### Changes to the headline

**Pharmacy software was revised up, so the core TAM rises from $76.0B to $79.4B.** Pharmacy software base goes from $1.78B to $5.14B.

How the reports were checked:

| Report | Figure | How it was used |
|---|---|---|
| Growth Market Reports | $8.1B in 2025, with software at 63.5% | Software portion ($5.14B) is now the base |
| TrendX | $6.85B in 2025, including services | Cross-check |
| MarketResearchGuru | $1.40B in 2026 | Cross-check |
| Introspective | $64B | Rejected, for the same reason as Mordor's $116B: far bigger than the whole hospital-IT market |
| LinkedIn articles | Restate the above | Not used as sources |

All of these are Tier 3, so confidence stays Low. The range is $1.78B to $7.7B.

**The core TAM was cross-checked against the overall healthcare software market** (sheet `GAP_Crosscheck`):

| Source | Figure | Comparison with $79.4B |
|---|---|---|
| The Business Research Company, "medical software" | $77.35B in 2026 | Within 3% |
| Apps Run The World, named-vendor provider applications | $40.9B in 2025 | Expected to be lower: it tracks named vendors and leaves out much of dental, pharmacy, lab and AI |
| Mordor, healthcare SaaS | $37.68B in 2026 | Cloud subset only |

These two checks support the $79B headline.

### What was missing, and where it stands now

| Capability | Status |
|---|---|
| Automated medical coding, billing, claims and denials | Sized in full (sheets `RC_*`) |
| Patient payments, collections, wallet | Sized, top-down and bottom-up (`GAP_Payments`) |
| Procurement marketplace | Value of goods bought sized by region, plus Wumi's revenue opportunity from transaction fees and supplier promotion (`GAP_Procurement`) |
| Health-platform advertising (clinicians, point-of-care, patients) | Rebuilt by audience and region (`GAP_Advertising`) |
| Pharmacy software | Revised up (see above) |
| Bottom-up checks for UK and EU | Still mostly missing. No public price exists per coded episode or per hospital system. |
| Patient financing, insurance, float | Excluded: these need banking or insurance licences |

None of the new streams below is added to the $79.4B TAM. They are labour, money flowing through, or advertising spend, not software.

### 1. Automated coding, billing, claims and denials

All figures are base case, 2026.

| | Global | US | EU-27 | UK | GCC (6) |
|---|---|---|---|---|---|
| Software (already inside the core TAM) | $13.6B (range $3.4–27.4B) | $7.7B | $2.2B | $0.39B | $0.18B |
| Outsourced coding and claims work that automation can replace | $41.0B | $23.1B | $6.5B | $1.2B | $0.55B |
| **Stream total, top-down** | **$54.5B** (range $21.7–68.4B) | **$30.8B** | **$8.7B** | **$1.6B** | **$0.73B** |
| Bottom-up | – | $30.0B: denial rework plus coder wages | Not computed | Not computed | $0.50B: 209M claims |
| SAM (once built) | – | $10.7B | $2.2B | $0.28B | $0.20B |

SOM, GCC only: base year-5 ARR of $0.64M (range $0.06–3.26M) at illustrative per-claim prices. **[DESIGN ONLY]**

### 2. Patient payments and wallet

The card-fee pool = patients' out-of-pocket spend × share paid by card × 2.9% card fee.

| | Global | US | EU-27 | UK | GCC (6) | Pakistan |
|---|---|---|---|---|---|---|
| Card-fee pool, base (75% paid by card; Pakistan 7.5% from 12 Dec) | $41.5B | $12.1B | $6.5B | $1.3B | $0.25B | $0.011B |

- **Published vendor revenue** is between $7.2B (Mordor) and $24.5B (Grand View).
- **Wumi's SAM** would be a share of the $0.36B Pakistan + GCC pool, earned through a licensed payments partner.
- **SOM:** not modelled.

### 3. Procurement marketplace: transaction fee plus supplier promotion

**Layer 1: what facilities already buy (value of goods, not revenue)**

| Goods bought, 2026 | US | EU-27 | UK | GCC (6) | Pakistan |
|---|---|---|---|---|---|
| Pharmacy purchasing (retail medicines) | $467B | $257B | $37B | $12.3B | $4.45B |
| Medical devices, equipment, instruments, lab (IVD) and dental, including consumables | $210B | $135B | $20B | $8.3B | $0.5B |
| **Total** | **$677B** | **$392B** | **$57B** | **$20.7B** | **$4.9B** |

Sources and caveats for the pharmacy row:
- **US, EU, UK:** WHO data on spending at pharmacies (Tier 1).
- **Pakistan:** DRAP/industry retail sales for FY26 (Rs 1.251T).
- **GCC:** Saudi market of $14–16B (Oliver Wyman) × retail share, scaled to the GCC. This is a proxy.
- These are retail values, so they include the pharmacy's margin. What pharmacies actually pay wholesalers is lower.

Sources and caveats for the devices row:
- **Source:** Fortune Business Insights' medical devices market, $605B in 2026. It covers equipment, instruments, consumables, lab diagnostics (13.5%), dental, imaging, surgical, wound care and more.
- **US, UK and GCC:** Fortune's own country and region values. The GCC figure is for 2025.
- **EU:** Fortune's Europe figure minus the UK. It still includes non-EU Europe, so it is an upper bound.
- **Pakistan:** a proxy based on its share of world health spending.
- **Overlap:** hospital supplies ($97B, Grand View) sit inside the devices total, so they are not added on top.
- **Cross-checks:** lab diagnostics $113B (Mordor); dental equipment $12.6B (Mordor).
- **Limits on what can go through a marketplace:** large capital equipment (MRI, CT) and implants are usually bought through tenders or directly from the manufacturer, so less of that spend will move to a marketplace.

**Layer 3: what Wumi could earn.** Every input here is an illustrative assumption: 10% of purchasing on the platform, a 2% transaction fee and 1% of goods value in supplier promotion.

| Revenue opportunity, base | US | EU-27 | UK | GCC (6) | Pakistan |
|---|---|---|---|---|---|
| Fee + supplier ads | $2.0B | $1.18B | $0.17B | $0.06B | $0.015B |

**Illustrative revenue opportunity (not a SAM), Pakistan + GCC: about $75M a year** in the base case (12 Dec: Pakistan pharmacy at purchase value). Sensitivity range: about $25M to $250M, for 5–20% of purchasing on the platform at 2–5% total take. **[DESIGN ONLY] [PENDING LEGAL]**

No public benchmark exists for take rates on B2B health marketplaces. To raise confidence:
- test fees with suppliers;
- check DRAP and SFDA distribution rules.

### 4. Health-platform advertising (pharma, device and health brands paying platforms)

| 2026 | US | EU-27 | UK | GCC (6) | Global |
|---|---|---|---|---|---|
| Clinician-facing digital | $2.63B | $1.45B | $0.30B | $0.06B | $5.8B |
| Point of care (waiting rooms, pharmacies, telehealth) | $1.2B | $0.66B | $0.14B | $0.03B | $2.7B |
| **Platform ad pool, base** | **$3.8B** | **$2.1B** | **$0.44B** | **$0.09B** | **$8.5B** |
| Patient-facing digital, all health and pharma (US only) | $26.2B | – | – | – | – |
| **Platform ad pool, high** | **$30.0B** | **$2.1B** | **$0.44B** | **$0.09B** | **$34.7B** |

Sources and caveats:
- **US:** eMarketer for clinician-facing digital. The point-of-care figure comes from the industry association's members only, so it is a floor.
- **Outside the US:** proxies scaled from US spend. Advertising prescription medicines to the public is banned in the EU, UK and GCC. Point-of-care ads there are limited to over-the-counter products, devices and disease awareness.
- **Not sized:** pharmacy-facing trade promotion and non-US patient digital.
- **No double counting:** supplier promotion on the marketplace is counted in section 3, not here.

**For Wumi:** SAM and SOM are not modelled. They need audience scale and a compliance review of DRAP, SFDA and MOHAP rules on pharma promotion.

### What this means for the investor story

- **Headline:** core software TAM is **$79.4B**, range $52–120B.
- **Largest adjacent pools:**
  - Outsourced coding and claims work: $41B.
  - Patient card fees: about $42B gross.
  - Health-platform advertising: $8.5–35B.
  - Procurement: about $1.15T of goods bought (medicines plus devices and equipment) across the US, EU, UK, GCC and Pakistan.
- **Most realistic near-term add-ons for Pakistan and the GCC:**
  - Procurement marketplace: about $75M illustrative revenue opportunity (not a SAM).
  - GCC claims automation: about $0.20B SAM.
  
  Both are **[DESIGN ONLY]** today.
