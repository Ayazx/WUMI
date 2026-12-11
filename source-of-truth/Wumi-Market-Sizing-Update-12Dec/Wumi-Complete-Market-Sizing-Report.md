# Wumi Health: Complete Market Sizing Report

**TAM, SAM and SOM for the full Wumi product vision: global, United States, United Kingdom, EU-27, GCC and Pakistan**

*Prepared 11 December 2026; SAM and SOM updated 12 December 2026 (see the update section before section 0). All values are annual, nominal US dollars, base year 2026, unless stated otherwise.*

This is the single complete reference for Wumi's market sizing. It brings together the independent re-evaluation and every follow-up: coding and claims, the gap check, the pharmacy revision, payments, the procurement marketplace (including equipment and instruments), and health-platform advertising. It replaces the separate addenda.

> **Pricing rule.** Wumi has no validated price. TAM and SAM measure **what the market already spends**, using published market sizes and competitor list prices. Wumi prices appear only in the SOM and in the "revenue opportunity" lines for the marketplace. They are always labelled **ILLUSTRATIVE ASSUMPTION** and are never added to TAM or SAM.

> **[PENDING LEGAL]** The Initial SAM assumes that hosting Pakistani patient data in Mumbai (AWS ap-south-1) passes legal review. The GCC Expansion SAM, and every GCC SAM or SOM figure for claims, payments and procurement, assumes in-country hosting that does not exist yet.

Tags used: **[UNVERIFIED]** not confirmed against a primary source or in code; **[DESIGN ONLY]** a product Wumi has not built; **[BLOCKED]** could not be retrieved; **[PENDING LEGAL]** depends on legal review.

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

## 0. How to trace any number in this report

Every number can be followed back to a web page in four steps:

1. **Report section.** Each figure names the workbook sheet it comes from.
2. **Workbook cell.** `Wumi-Market-Sizing-Reevaluation.xlsx` holds every calculation as a live Excel formula. **Appendix C** prints every formula, with input cells replaced by their input names, and the value it returns.
3. **Input.** Each input name (for example `HIS_GVR_2026`) is listed in **Appendix B** with its value and its source ID.
4. **Source.** Each source ID (for example `HIS-GVR`) is listed in **Appendix A** with publisher, title, **web link**, reference year, the exact figures taken from it, its limitations and the date it was read.

Competitor prices (with links) are in **Appendix D**, facility counts in **Appendix E**, and the original Wumi files that were reviewed, with every web link found inside them, in **Appendix F**.

---

## 1. Executive summary

### 1.1 Headline numbers

| Measure | Conservative | Base | High | Previous model |
|---|---|---|---|---|
| **Global TAM: core provider software (N01–N11)** | $52.2B | **$79.4B** | $119.8B | $252.1B (incl. Pakistan) |
| Services layer (N12), shown separately | $29.7B | $41.0B | $114.6B | Was inside TAM |
| **Full-vision SAM: Pakistan + GCC + US, public + private, all products** | | **$36.72B** | | Global SAM $39.1B |
| **Current-product SAM: Pakistan, public + private** | | **$46.9M** | | Pakistan excluded |
| Current-product SAM: United States (excl. hospitals) | | $14.16B | | not modelled |
| Year-5 SOM (ARR), incl. US from year 2 | $0.62M | **$3.86M** | $16.14M | $18.69M |

### 1.2 Core TAM by region (base)

| Pakistan | GCC (6) | United States | United Kingdom | EU-27 | World |
|---|---|---|---|---|---|
| $64.9M | $814.8M | $35.84B | $2.91B | $14.11B | $79.37B |

### 1.3 Adjacent revenue streams (not added to the core TAM)

| Stream (base, 2026) | Global | US | EU-27 | UK | GCC (6) | Pakistan |
|---|---|---|---|---|---|---|
| Coding, claims & denials: software + automatable outsourced work | $54.5B | $30.8B | $8.7B | $1.6B | $0.73B | – |
| Patient payments: card-fee pool | $41.5B | $12.1B | $6.5B | $1.3B | $0.25B | $0.011B |
| Procurement: value of goods bought (medicines + devices, equipment, instruments, lab, dental) | – | $677B | $392B | $57B | $20.7B | $4.3B |
| Procurement: Wumi revenue opportunity (illustrative fee + supplier ads; not a SAM) | – | $2.0B | $1.18B | $0.17B | $0.06B | $0.013B |
| Health-platform advertising (clinician + point-of-care) | $8.5B | $3.8B | $2.1B | $0.44B | $0.09B | – |
| Real-world evidence and research | $2.8B | – | – | – | – | – |

Coding/claims software ($13.6B of the $54.5B) is already inside the core TAM (segment N07) and must not be added twice.

### 1.4 What the numbers mean

1. **The real global software market is about $79B, not $252B.** About $100B of the old figure was one implausible pharmacy input. Another $72B was services, payments, procurement, advertising and research that are not software. The core software segments themselves came out about the same as before ($75.4B old vs $74.2B new, pharmacy aside).
2. **The figure is cross-checked.** The Business Research Company puts the whole medical software market at $77.35B in 2026, within 3% of our $79.4B.
3. **Wumi's market today is small; the full vision is large.** With the products built today, Pakistan (public + private) is a $47M-a-year software pool. With every product in the vision and Pakistan, the GCC and the US, the SAM is about $36.7B, almost all of it the US.
4. **The biggest adjacent opportunities** are outsourced coding and claims work ($41B globally), patient card fees ($42B gross), the procurement marketplace (about $1.15T of goods bought across the US, EU, UK, GCC and Pakistan), and health-platform advertising ($8.5B base, up to $35B with US patient-facing digital).
5. **For Pakistan and the GCC, the most realistic near-term add-ons** are the procurement marketplace (about $75M illustrative revenue opportunity, not a SAM) and GCC claims automation (about $0.20B SAM). Both are **[DESIGN ONLY]**.

---

## 2. Scope and definitions

| Term | Definition used here |
|---|---|
| **TAM** | Annual spend today, worldwide or in a region, on the independent, non-overlapping software markets that Wumi's product vision serves. Measured from published market sizes (top-down) and checked with facilities × competitor list prices (bottom-up). |
| **SAM** | The part of TAM that Wumi can sell into with its current or planned product, in countries it can legally serve, counting only buyers it can reach (private sector first). |
| **SOM** | Revenue Wumi could realistically earn in years 1–5, built from customer counts, churn and illustrative prices. |
| **Revenue opportunity** | For the marketplace only: goods value × illustrative share on platform × illustrative fee. It is Wumi's possible revenue, not market spend. |

**Three layers:**

| Layer | Segments | In headline TAM? | Why |
|---|---|---|---|
| Core provider software | N01 hospital HIS/EHR · N02 clinic EHR + practice management · N03 dental · N04 lab (LIS) · N05 pharmacy · N06 interoperability · N07 billing, RCM, coding, claims · N08 AI documentation · N09 patient engagement, WhatsApp/voice, triage · N10 decision support · N11 ERP and inventory | **Yes** | Software that providers buy. This is Wumi's product. |
| Services | N12 implementation, integration, support | No | Mostly one-off or labour revenue |
| Ecosystem | N13 payments · N14 procurement marketplace · N15 advertising · N16 research and RWE · outsourced coding/claims work | No | Money flowing through, labour, or advertising spend. They need licences, a marketplace or audience scale. |

**Data layers (the pricing rule):**

- **Layer 1:** published market sizes (what the industry spends).
- **Layer 2:** competitor list prices × facility counts (bottom-up check).
- **Layer 3:** Wumi's illustrative prices and fees (SOM and revenue opportunity only).

---

## 3. Research methodology

### 3.1 Step by step

1. **Find and open every original file.** All 11 files named in the brief were found in the project files and opened (Appendix F). Original values were copied to the `Original_Model` sheet.
2. **Rebuild the old model.** The old top-down ($252.10B), bottom-up ($183.96B), SAM and SOM were reproduced from the old workbook's own formulas, so every later change can be shown as a bridge.
3. **Audit the old formulas.** Each of the 43 streams was checked against 16 questions: what it measures, its source, whether that source supports the number, whether it overlaps another stream, whether it is software, and so on (`Stream_Audit_43`, `Formula_Audit`).
4. **Build a 43 × 43 overlap matrix.** All 903 pairs of streams were classified as direct overlap, adjacent, partial or embedded (`Overlap_Matrix`, `Overlap_Notes`).
5. **Redefine the market as 16 independent pools** (N01–N16). Each old stream maps to exactly one new pool.
6. **Search for published market sizes.** For each pool, web searches looked for current reports from Mordor Intelligence, Grand View Research, Fortune Business Insights, MarketsandMarkets, Growth Market Reports, Global Market Insights and others, plus government and company sources. Each report's own web page was opened, and the 2025 and 2026 values, regional shares and segment splits were copied word for word into the evidence log, with the access date.
7. **Check each report's scope.** Reports that include hardware, services or non-healthcare buyers were noted. Implausible reports were rejected with a written reason (section 4.3).
8. **Carve each market down using the publisher's own split.** For example, hospital IT $57.8B × 45.0% software (Grand View's own split) = $26.0B. No overlap percentage was invented. Where no split was published, the overlap is marked UNRESOLVED and the conservative and high cases bracket it.
9. **One report total, one segment.** No report total is used in two segments. This is the rule that removes double counting.
10. **Three cases from definitions, not margins.** Conservative and high cases use different reasonable definitions (for example, interoperability counted as embedded in EHRs) or a different publisher, not a ± percentage.
11. **Split by country using WHO health spending.** WHO Global Health Expenditure Database (2024 data, 237 countries) gives each country's share of world current health spending. That share is applied to each segment. Checked against publisher North America shares.
12. **Bottom-up check.** Official facility counts × public competitor list prices, only where both exist. Never averaged with top-down.
13. **SAM country by country,** using Wumi capability flags × each country's private share of health spending (WHO).
14. **SOM as customer cohorts** with explicit churn, new customers each year, an implementation capacity check and illustrative prices.
15. **Gap check against the full product vision.** Every capability in the brief was listed and checked (`GAP_Check`). Missing streams were sized separately: coding and claims (`RC_*`), payments, procurement and advertising (`GAP_*`).
16. **Quality checks.** 15 automatic tests (`QC_Tests`) and 10 investor-style challenges (`QA_Challenges`). After every change the workbook was recalculated in LibreOffice and scanned for errors. All tests pass and no cell has an error.

### 3.2 Tools

- **Web research:** web search plus page fetches of each publisher page. Every figure was copied from the page with the date read.
- **Model:** Python (openpyxl) writes the workbook with live Excel formulas. LibreOffice recalculates it. The scripts are in the `reproduce/` folder of the zip (Appendix H).
- **Exchange rates:** PKR from the State Bank of Pakistan (3 Dec 2026); EUR, GBP and INR from ECB reference rates via Banca d'Italia (10 Nov 2026); SAR and AED official pegs.

### 3.3 What blocked the research

Some pages could not be opened through the network: the US Census site, NHSBSA, Becker's (opened via a secondary source), IBISWorld, a Nuance PDF, OECD and Eurostat hospital discharge tables, and the SBP 8 Dec FX PDF. Where that happened the item is marked **[BLOCKED]** or **[UNVERIFIED]** and no number was invented.

---

## 4. Sources

### 4.1 Source tiers

| Tier | Type | Examples | How used |
|---|---|---|---|
| 1 | Official statistics and audited filings | WHO GHED, national statistics, AHA, company annual results | Facility counts, health spending, vendor-revenue floor check |
| 2 | Large research publishers with scope pages | Mordor Intelligence, Grand View Research, Fortune Business Insights | Market sizes |
| 3 | Smaller publishers, trade press, single studies | Growth Market Reports, MarketsandMarkets, Ken Research, eMarketer via trade press | Used only where no Tier 2 exists, confidence Low |

Full register with links: Appendix A (105 sources across three sheets).

### 4.2 Confidence labels

High (Tier 1, read directly) · Medium (Tier 2, scope checked) · Low (Tier 3, proxy, or shares multiplied together) · Unverified (not read directly).

### 4.3 Sources rejected, and why

| Source | Figure | Why rejected |
|---|---|---|
| Mordor "pharmacy management system" | $116.45B (2026) | 1.78× Mordor's own hospital-IT market. Includes dispensing hardware and services. Other publishers put it at $1.4–8B for software. |
| Introspective pharmacy software | $64B | Same problem |
| Grand View RCM | $429.4B | Includes outsourced services; implausible as software spend |
| Mordor HIS full total for N01 | $65.47B | Would add $39.5B of services and hardware |
| MarketsandMarkets HIS | $58–64B | The page gives conflicting base values |
| LinkedIn articles on pharmacy software | – | Restate other reports; not primary |

---

## 5. Core TAM: top-down

| Segment | Conservative | Base | High | Main source | Confidence |
|---|---|---|---|---|---|
| N01 Hospital HIS/EHR | $16.95B | $26.01B | $35.81B | GVR HIS; GVR EHR; Mordor HIS | Medium |
| N02 Clinic EHR + practice management | $13.79B | $15.97B | $19.50B | GVR EHR; Mordor PMS | Medium-Low |
| N03 Dental | $2.23B | $2.23B | $2.62B | Mordor dental PMS | Medium |
| N04 Lab (LIS) | $0.48B | $1.06B | $2.65B | Mordor LIS | Medium |
| N05 Pharmacy software | $1.78B | $5.14B | $7.70B | Growth Market Reports; GVR pharmacy inventory | Low |
| N06 Interoperability | $0 | $2.58B | $5.61B | Mordor interoperability | Low |
| N07 Billing, RCM, coding, claims software | $7.48B | $11.54B | $21.61B | Mordor RCM; GVR RCM | Medium-Low |
| N08 AI documentation | $0.64B | $1.15B | $1.15B | Mordor; GVR AI clinical conversation | Medium |
| N09 Patient engagement | $4.84B | $6.96B | $9.68B | Mordor; GVR patient engagement | Low |
| N10 Decision support | $0 | $2.71B | $4.45B | Fortune CDSS | Low |
| N11 ERP and inventory | $4.03B | $4.03B | $9.00B | Mordor; GVR healthcare ERP | Medium |
| **Core TAM** | **$52.22B** | **$79.37B** | **$119.79B** | | |

**Section 5.1 (below) shows each segment's exact formula, inputs and sources.**

**Floor check.** Three vendors alone earn $7.39B a year: Epic $5.7B (2024), Waystar $1.10B (FY2025) and Veradigm $0.59B (FY2025). That is 9.3% of the base core TAM, which is plausible for a fragmented global market.

**Market cross-check** (`GAP_Crosscheck`):

| Source | Figure | Comparison with $79.4B |
|---|---|---|
| The Business Research Company, medical software | $77.35B (2026) | Within 3% |
| Apps Run The World, named-vendor provider applications | $40.9B (2025) | Lower, as expected: tracks named vendors only and leaves out much of dental, pharmacy, lab and AI |
| Mordor, healthcare SaaS | $37.68B (2026) | Cloud subset only |

**Pharmacy software check** (from the reports you sent):

| Report | Figure | Use |
|---|---|---|
| Growth Market Reports | $8.1B (2025), software 63.5% | Base: $5.14B |
| TrendX | $6.85B (2025), incl. services | Cross-check |
| MarketResearchGuru | $1.40B (2026) | Cross-check |
| Introspective | $64B | Rejected |

### 5.1 Segment-by-segment calculation

Each formula below is the live Excel formula, with input cells replaced by their input names (values in Appendix B, sources in Appendix A).

#### N01 Hospital clinical & administrative software (HIS incl. inpatient EHR)

- **Layer:** Core. **Old streams replaced:** S01,S02. **Confidence:** Medium.
- **Method:** Cons: acute EHR software+services (GVR EHR x acute 45.2%). Base: GVR HIS x software share 45%. High: Mordor HIS minus services (includes hardware, not separable).
- **Sources:** HIS-GVR, EHR-GVR, HIS-MOR
- **Conservative = $16.95B**: `EHR_GVR_2026*EHR_GVR_ACUTE`
- **Base = $26.01B**: `HIS_GVR_2026*HIS_GVR_SW`
- **High = $35.81B**: `HIS_MOR_2026*(1-HIS_MOR_SERV)`
- **Inputs:** `HIS_MOR_2026` = 65,470,000,000 (HIS-MOR: HIS market 2026 (USD)); `HIS_MOR_SERV` = 0.453 (HIS-MOR: Services share of HIS (2025)); `HIS_GVR_2026` = 57,800,000,000 (HIS-GVR: HIS market 2026); `HIS_GVR_SW` = 0.45 (HIS-GVR: Software share of HIS (2025, applied to 2026)); `EHR_GVR_2026` = 37,500,000,000 (EHR-GVR: EHR market 2026); `EHR_GVR_ACUTE` = 0.452 (EHR-GVR: Acute share of EHR (2026))

#### N02 Ambulatory EHR + practice management (incl. booking)

- **Layer:** Core. **Old streams replaced:** S03,S04. **Confidence:** Medium-Low.
- **Method:** Non-acute EHR software (includes post-acute care; outpatient-only split not published) + non-hospital PM software. Base adds only standalone PM (1 - integrated 61.88%); cons assumes all PM embedded; high assumes none embedded.
- **Sources:** EHR-GVR, PMS-MOR
- **Conservative = $13.79B**: `EHR_GVR_2026*(1-EHR_GVR_ACUTE)*(1-EHR_GVR_PROFSERV)`
- **Base = $15.97B**: `EHR_GVR_2026*(1-EHR_GVR_ACUTE)*(1-EHR_GVR_PROFSERV)+PMS_MOR_2026*PMS_MOR_SW*(1-PMS_MOR_HOSP)*(1-PMS_MOR_INTEG)`
- **High = $19.50B**: `EHR_GVR_2026*(1-EHR_GVR_ACUTE)*(1-EHR_GVR_PROFSERV)+PMS_MOR_2026*PMS_MOR_SW*(1-PMS_MOR_HOSP)`
- **Inputs:** `EHR_GVR_2026` = 37,500,000,000 (EHR-GVR: EHR market 2026); `EHR_GVR_ACUTE` = 0.452 (EHR-GVR: Acute share of EHR (2026)); `EHR_GVR_PROFSERV` = 0.329 (EHR-GVR: Professional-services share of EHR business model (from page summary)); `PMS_MOR_2026` = 13,810,000,000 (PMS-MOR: Practice management market 2026); `PMS_MOR_SW` = 0.6985 (PMS-MOR: Software share (2025)); `PMS_MOR_HOSP` = 0.4078 (PMS-MOR: Hospital end-user share (2025)); `PMS_MOR_INTEG` = 0.6188 (PMS-MOR: Integrated suites share (2025))

#### N03 Dental practice software

- **Layer:** Core. **Old streams replaced:** S05. **Confidence:** Medium.
- **Method:** Mordor dental PMS; base keeps dental-clinic end users (85.13%), high all end users.
- **Sources:** DENT-MOR
- **Conservative = $2.23B**: `DENT_MOR_2026*DENT_MOR_CLINIC`
- **Base = $2.23B**: `DENT_MOR_2026*DENT_MOR_CLINIC`
- **High = $2.62B**: `DENT_MOR_2026`
- **Inputs:** `DENT_MOR_2026` = 2,620,000,000 (DENT-MOR: Dental PMS market 2026); `DENT_MOR_CLINIC` = 0.8513 (DENT-MOR: Dental clinics end-user share (2025))

#### N04 Clinical laboratory information systems (software)

- **Layer:** Core. **Old streams replaced:** S06. **Confidence:** Medium.
- **Method:** Mordor LIS software (1 - services 60.05%). Cons drops hospital/clinic labs (possible HIS overlap). High includes LIS services.
- **Sources:** LIS-MOR
- **Conservative = $477.78M**: `LIS_MOR_2026*(1-LIS_MOR_SERV)*(1-LIS_MOR_HOSP)`
- **Base = $1.06B**: `LIS_MOR_2026*(1-LIS_MOR_SERV)`
- **High = $2.65B**: `LIS_MOR_2026`
- **Inputs:** `LIS_MOR_2026` = 2,650,000,000 (LIS-MOR: LIS market 2026); `LIS_MOR_SERV` = 0.6005 (LIS-MOR: Services share (2025)); `LIS_MOR_HOSP` = 0.5487 (LIS-MOR: Hospitals & clinics end-user share (2025))

#### N05 Pharmacy management software

- **Layer:** Core. **Old streams replaced:** S07. **Confidence:** Low.
- **Method:** Mordor/Introspective 'pharmacy management system' estimates ($58-116B) REJECTED (fail plausibility). Cons: GVR pharmacy inventory software (1 - cabinets 76.92%). Base (revised 11 Dec): Growth Market Reports pharmacy software x software share 63.5% (2025 value). High: GVR incl. cabinets.
- **Sources:** PHINV-GVR, PHSW-GMR (PHARM-* rejected)
- **Conservative = $1.78B**: `PHINV_GVR_2026*(1-PHINV_GVR_CAB)`
- **Base = $5.14B**: `PHSW_GMR_2025*PHSW_GMR_SW`
- **High = $7.70B**: `PHINV_GVR_2026`
- **Inputs:** `PHINV_GVR_2026` = 7,700,000,000 (PHINV-GVR: Pharmacy inventory software + cabinets 2026); `PHINV_GVR_CAB` = 0.7692 (PHINV-GVR: Cabinets share (2024, applied to 2026)); `PHSW_GMR_2025` = 8,100,000,000 (PHSW-GMR: Pharmacy software market 2025 (software + services)); `PHSW_GMR_SW` = 0.635 (PHSW-GMR: Software share 2025)

#### N06 Interoperability / data-exchange software

- **Layer:** Core. **Old streams replaced:** S08. **Confidence:** Low.
- **Method:** Cons treats exchange as embedded in EHR/HIS. Base: Mordor interoperability software (46.02%). High incl. services.
- **Sources:** INTEROP-MOR
- **Conservative = 0**: `0`
- **Base = $2.58B**: `INTEROP_MOR_2026*INTEROP_MOR_SW`
- **High = $5.61B**: `INTEROP_MOR_2026`
- **Inputs:** `INTEROP_MOR_2026` = 5,610,000,000 (INTEROP-MOR: Interoperability solutions 2026); `INTEROP_MOR_SW` = 0.4602 (INTEROP-MOR: Software share (2025))

#### N07 Revenue-cycle, billing & claims software

- **Layer:** Core. **Old streams replaced:** F05,F06,W03. **Confidence:** Medium-Low.
- **Method:** Mordor RCM software (1 - services 77.3%). Cons: non-hospital only. Base: + standalone share of hospital RCM (1 - integrated 71.3%, GVR). High: all RCM software. Outsourced billing services excluded. Claims-management reports not added (overlap).
- **Sources:** RCM-MOR, RCM-GVR
- **Conservative = $7.48B**: `RCM_MOR_2026*(1-RCM_MOR_SERV)*(1-RCM_MOR_HOSP)`
- **Base = $11.54B**: `RCM_MOR_2026*(1-RCM_MOR_SERV)*((1-RCM_MOR_HOSP)+RCM_MOR_HOSP*(1-RCM_GVR_INTEG))`
- **High = $21.61B**: `RCM_MOR_2026*(1-RCM_MOR_SERV)`
- **Inputs:** `RCM_MOR_2026` = 95,220,000,000 (RCM-MOR: RCM market 2026 (software + services)); `RCM_MOR_SERV` = 0.773 (RCM-MOR: Services share (2025)); `RCM_MOR_HOSP` = 0.654 (RCM-MOR: Hospital share (2025)); `RCM_GVR_INTEG` = 0.713 (RCM-GVR: Integrated (with EHR/PM) type share (2026))

#### N08 Clinical AI documentation (medical + dental scribe)

- **Layer:** Core. **Old streams replaced:** C03,C04,C05. **Confidence:** Medium.
- **Method:** Cons: GVR AI clinical-conversation software. Base/high: Mordor AI clinical documentation (incl. services/devices).
- **Sources:** AIDOC-MOR, AICONV-GVR
- **Conservative = $644.97M**: `AICONV_GVR_2026*AICONV_GVR_SW`
- **Base = $1.15B**: `AIDOC_MOR_2026`
- **High = $1.15B**: `AIDOC_MOR_2026`
- **Inputs:** `AIDOC_MOR_2026` = 1,150,000,000 (AIDOC-MOR: AI clinical documentation 2026); `AICONV_GVR_2026` = 839,800,000 (AICONV-GVR: AI clinical conversations 2026); `AICONV_GVR_SW` = 0.768 (AICONV-GVR: Software share (2025))

#### N09 Patient engagement, communication & navigation software

- **Layer:** Core. **Old streams replaced:** C01,C06. **Confidence:** Low.
- **Method:** Base: Mordor patient engagement x software x providers x (1 - population health). Shares multiplied assume independence (not published as cross-tabs). Cons: GVR AI-driven engagement x provider share (mixed publishers).
- **Sources:** PE-MOR, PE-GVR
- **Conservative = $4.84B**: `PE_GVR_2026*PE_GVR_AI*PE_MOR_PROV`
- **Base = $6.96B**: `PE_MOR_2026*PE_MOR_SW*PE_MOR_PROV*(1-PE_MOR_POPH)`
- **High = $9.68B**: `PE_MOR_2026*PE_MOR_SW*PE_MOR_PROV`
- **Inputs:** `PE_MOR_2026` = 32,590,000,000 (PE-MOR: Patient engagement 2026); `PE_MOR_SW` = 0.5574 (PE-MOR: Software share (2025)); `PE_MOR_PROV` = 0.5328 (PE-MOR: Provider end-user share (2025)); `PE_MOR_POPH` = 0.2812 (PE-MOR: Population-health application share (2025)); `PE_GVR_2026` = 33,800,000,000 (PE-GVR: Patient engagement 2026 (GVR)); `PE_GVR_AI` = 0.269 (PE-GVR: AI-driven engagement type share (2025))

#### N10 Clinical decision support & evidence

- **Layer:** Core. **Old streams replaced:** C02. **Confidence:** Low.
- **Method:** Cons treats CDS as embedded in HIS/EHR (CDSS is an HIS type in GVR). Base: Fortune CDSS software.
- **Sources:** CDSS-FBI
- **Conservative = 0**: `0`
- **Base = $2.71B**: `CDSS_FBI_2026*CDSS_FBI_SW`
- **High = $4.45B**: `CDSS_FBI_2026`
- **Inputs:** `CDSS_FBI_2026` = 4,450,000,000 (CDSS-FBI: CDSS market 2026); `CDSS_FBI_SW` = 0.608 (CDSS-FBI: Software share)

#### N11 Healthcare ERP, inventory & supply-chain software

- **Layer:** Core. **Old streams replaced:** E01,E02. **Confidence:** Medium.
- **Method:** Mordor healthcare ERP software licences (61%). High: GVR total.
- **Sources:** ERP-MOR, ERP-GVR
- **Conservative = $4.03B**: `ERP_MOR_2026*ERP_MOR_SW`
- **Base = $4.03B**: `ERP_MOR_2026*ERP_MOR_SW`
- **High = $9.00B**: `ERP_GVR_2026`
- **Inputs:** `ERP_MOR_2026` = 6,600,000,000 (ERP-MOR: Healthcare ERP 2026); `ERP_MOR_SW` = 0.61 (ERP-MOR: Software licence share (2025)); `ERP_GVR_2026` = 9,000,000,000 (ERP-GVR: Healthcare ERP 2026 (GVR))

#### N12 Implementation, integration & support services

- **Layer:** Services. **Old streams replaced:** S09. **Confidence:** Low.
- **Method:** Services shares of the same publisher reports (never added on top of a total that already contains them). Mixes one-time implementation and recurring support - publishers do not split. High adds outsourced RCM/billing services (BPO).
- **Sources:** HIS-MOR, LIS-MOR, PMS-MOR, ERP-MOR, INTEROP-MOR, RCM-MOR
- **Conservative = $29.66B**: `HIS_MOR_2026*HIS_MOR_SERV`
- **Base = $41.02B**: `HIS_MOR_2026*HIS_MOR_SERV+LIS_MOR_2026*LIS_MOR_SERV+PMS_MOR_2026*(1-PMS_MOR_SW)+ERP_MOR_2026*(1-ERP_MOR_SW)+INTEROP_MOR_2026*(1-INTEROP_MOR_SW)`
- **High = $114.62B**: `HIS_MOR_2026*HIS_MOR_SERV+LIS_MOR_2026*LIS_MOR_SERV+PMS_MOR_2026*(1-PMS_MOR_SW)+ERP_MOR_2026*(1-ERP_MOR_SW)+INTEROP_MOR_2026*(1-INTEROP_MOR_SW)+RCM_MOR_2026*RCM_MOR_SERV`
- **Inputs:** `HIS_MOR_2026` = 65,470,000,000 (HIS-MOR: HIS market 2026 (USD)); `HIS_MOR_SERV` = 0.453 (HIS-MOR: Services share of HIS (2025)); `PMS_MOR_2026` = 13,810,000,000 (PMS-MOR: Practice management market 2026); `PMS_MOR_SW` = 0.6985 (PMS-MOR: Software share (2025)); `LIS_MOR_2026` = 2,650,000,000 (LIS-MOR: LIS market 2026); `LIS_MOR_SERV` = 0.6005 (LIS-MOR: Services share (2025)); `RCM_MOR_2026` = 95,220,000,000 (RCM-MOR: RCM market 2026 (software + services)); `RCM_MOR_SERV` = 0.773 (RCM-MOR: Services share (2025)); `INTEROP_MOR_2026` = 5,610,000,000 (INTEROP-MOR: Interoperability solutions 2026); `INTEROP_MOR_SW` = 0.4602 (INTEROP-MOR: Software share (2025)); `ERP_MOR_2026` = 6,600,000,000 (ERP-MOR: Healthcare ERP 2026); `ERP_MOR_SW` = 0.61 (ERP-MOR: Software licence share (2025))

#### N13 Patient payments, collections & wallet

- **Layer:** Ecosystem. **Old streams replaced:** F01,F02,F03,F04,W01,W02,W04. **Confidence:** n/a.
- **Method:** NOT SIZED. No independent estimate of healthcare payment-processing revenue by geography. Context only: gross OOP spend (transaction value, not revenue) on Countries sheet.
- **Sources:** -
- **Conservative = NOT SIZED**
- **Base = NOT SIZED**
- **High = NOT SIZED**

#### N14 Procurement marketplace (pharmacy, hospital, lab, dental, clinic)

- **Layer:** Ecosystem. **Old streams replaced:** E03,E04,E05,E06,E07. **Confidence:** n/a.
- **Method:** NOT SIZED. Commission pool on supplier GMV; no independent market estimate; GMV is not revenue.
- **Sources:** -
- **Conservative = NOT SIZED**
- **Base = NOT SIZED**
- **High = NOT SIZED**

#### N15 Healthcare & pharma advertising and sponsored discovery

- **Layer:** Ecosystem. **Old streams replaced:** A01,A02,A03,A04,A05,A06,A07,A08,A09. **Confidence:** Low (US only).
- **Method:** US ONLY, not global. Base: US pharma B2B (clinician) digital ads. High: all US healthcare & pharma digital ads. Cons 0 = not addressable before regulatory review [PENDING LEGAL].
- **Sources:** ADS-EMKT, ADSB2B-EMKT
- **Conservative = 0**: `0`
- **Base = $2.63B**: `ADSB2B_US_2026`
- **High = $26.20B**: `ADS_US_2026`
- **Inputs:** `ADS_US_2026` = 26,200,000,000 (ADS-EMKT: US healthcare & pharma digital ad spend 2026 (forecast)); `ADSB2B_US_2026` = 2,630,000,000 (ADSB2B-EMKT: US pharma B2B digital ad spend 2026)

#### N16 Real-world evidence & research

- **Layer:** Ecosystem. **Old streams replaced:** R01,R02. **Confidence:** Medium.
- **Method:** Mordor RWE solutions; cons = non-services portion; high = GMI.
- **Sources:** RWE-MOR, RWE-GMI
- **Conservative = $1.30B**: `RWE_MOR_2026*(1-RWE_MOR_SERV)`
- **Base = $2.84B**: `RWE_MOR_2026`
- **High = $3.10B**: `RWE_GMI_2026`
- **Inputs:** `RWE_MOR_2026` = 2,840,000,000 (RWE-MOR: RWE solutions 2026); `RWE_MOR_SERV` = 0.543 (RWE-MOR: Services share (2025)); `RWE_GMI_2026` = 3,100,000,000 (RWE-GMI: RWE solutions 2026 (GMI))


---

## 6. Services and ecosystem layers in the main model

| Layer | Conservative | Base | High | How built |
|---|---|---|---|---|
| N12 Implementation, integration, support | $29.7B | $41.0B | $114.6B | Services shares of the same publisher reports used for N01–N11 (never added on top of a total that already contains them) |
| N16 Research and real-world evidence | $1.3B | $2.84B | $3.1B | Mordor RWE; conservative = non-services portion; high = Global Market Insights |
| N15 Advertising (main model, US only) | $0 | $2.63B | $26.2B | Superseded by the rebuilt advertising pool in section 11.4 |
| N13 Payments, N14 Procurement | – | – | – | Shown as NOT SIZED on the `TAM_TopDown` sheet; now sized in sections 11.2 and 11.3 |

---

## 7. Geographic split

Each country's share of every segment = its share of world current health expenditure (WHO GHED, 2024, 237 countries and areas, each assigned to one region). Formula: `region TAM = (region CHE ÷ world CHE) × segment TAM`.

| Region | Core TAM (base) |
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

**Check:** US + Canada get 47.5% of world health spending; publishers give North America 41.6–47.2% of these software markets. The US may be slightly overstated. Confidence is Low for small countries. Full per-segment, per-region values: Appendix C, sheet `Geo_Bridge`; per-country values: `Countries` sheet.

---

## 8. Bottom-up check

Bottom-up = facilities × competitor list price, only where an official count and a public price both exist (`TAM_BottomUp`). It is a plausibility test. It was **not** averaged with top-down.

| Country / segment | Facilities | Bottom-up (base) | Top-down allocated | TD ÷ BU | Reading |
|---|---|---|---|---|---|
| US clinics (N02) | 218,066 offices | $1.57B | $7.21B | 4.6 | Bottom-up prices one doctor per office; real practices are larger |
| US dental (N03) | 135,665 | $0.32B | $1.01B | 3.1 | Same per-office effect, plus imaging and add-ons |
| US labs (N04) | 16,635 | $0.28B | $0.48B | 1.7 | Close |
| US pharmacy (N05) | 41,792 | $0.27B | $2.32B | 8.6 | UK price used as proxy; US prices likely higher |
| England pharmacy (N05) | 10,388 | $0.07B | $0.19B | 2.8 | Top-down above list-price potential |
| Pakistan clinics (N02) | 73,650 | $24.0M | $13.6M | 0.54 | Pakistan is not overstated |
| Pakistan pharmacy (N05) | 40,000 | $4.3M | $4.2M | 0.97 | Close |
| Pakistan labs (N04) | 2,400 | $8.6M | $0.9M | 0.10 | US price proxy, so bottom-up is overstated |
| Oman clinics (N02) | 1,552 | $2.6M | $4.3M | 1.7 | Close |
| Oman pharmacy (N05) | 975 | $6.3M | $1.4M | 0.22 | UK proxy price; unreliable |

No bottom-up exists for hospitals, RCM, interoperability or ERP: they are sold by private quote.

---

## 9. SAM (11 December version: SUPERSEDED)

> Replaced by the 12 December update before section 0: public and private buyers, full-vision and current-product SAM, US included. Kept for audit (sheet `SAM`).

| Tier | Base | Formula | What has to happen first |
|---|---|---|---|
| **Initial** | **$28.3M** | Σ over segments Wumi has built (N01 pilot, N02, N03, N04, N05, N09): Pakistan segment TAM × capability flag × Pakistan private share of health spending (60.3%, WHO) | Nothing new built. **[PENDING LEGAL]** Mumbai hosting review. |
| **Expansion** | **$237.8M** | Six GCC countries: segment TAM × flag × each country's private share; plus Pakistan public-sector demand | Arabic, Saudi NPHIES, DHA/DoH/MOHAP licences, in-country hosting |
| **Long-term** | $21.7B | US + UK + EU-27, small-practice segments only (clinics, dental, labs, pharmacy, AI scribe, engagement) | Not in the 5-year plan |

Initial SAM is 44% of Pakistan's core TAM; Expansion SAM is 27% of GCC + Pakistan core TAM. AI scribe, WhatsApp/voice automation and interoperability capability flags are **[UNVERIFIED]**.

---

## 10. SOM (11 December version: SUPERSEDED)

> Replaced by the 12 December update before section 0: first-year churn step and US lines. Kept for audit (sheet `SOM`).

**Model:** active customers at year end = last year's active × (1 − churn) + new customers. ARR = active customers × ACV. Year 1 = 2027. GCC starts in year 3 (base), year 2 (upside), year 4 (conservative).

| Line (base) | Year-5 active | ACV (ILLUSTRATIVE ASSUMPTION) | Benchmark | Year-5 ARR |
|---|---|---|---|---|
| Pakistan clinics | 2,359 | $250 | 0.77× xMed Basic+ | $0.59M |
| Pakistan dental | 442 | $250 | | $0.11M |
| Pakistan labs | 235 | $900 | | $0.21M |
| Pakistan pharmacies | 1,301 | $100 | | $0.13M |
| Pakistan hospitals | 32 | $6,000 | | $0.19M |
| GCC clinics | 188 | $1,500 | Clinicea (GCC) | $0.28M |
| GCC labs | 24 | $10,800 | CrelioHealth UAE | $0.26M |
| **Total** | | | | **$1.78M** |

| | Conservative | Base | Upside |
|---|---|---|---|
| Year-1 ARR | $0.01M | $0.03M | $0.10M |
| Year-3 ARR | $0.08M | $0.41M | $1.50M |
| Year-5 ARR | $0.36M | $1.78M | $6.45M |

**Capacity check:** year 5 needs about 2,390 new customers; at 250 go-lives per implementer a year that is about 10 implementation staff. Base SOM is about 4.4% of Initial SAM. No generic 1% or 5% share was used. Full churn and new-customer assumptions by line and case: Appendix C, sheet `SOM`.

---

## 11. Adjacent revenue streams

None of these is added to the $79.4B core TAM.

### 11.1 Automated medical coding, billing, claims and denials

**Two pools:**

- **Pool A, software:** claims and denial software + coding software. Already inside N07; not added again.
- **Pool B, automatable labour:** outsourced coding services + outsourced claims and denial services that automation can replace.

**Top-down, global (`RC_TD_Global`):**

| Line | Conservative | Base | High | Formula (base) | Sources |
|---|---|---|---|---|---|
| Claims & denial software (provider RCM software x claims/denial share) | $2.50B | $7.22B | $20.15B | `RCM_2026*(1-RCM_SERV)*RCM_CDM` | RCM-MOR, CLAIM-MOR |
| Coding software (CAC / AI coding tools) | $926.12M | $6.36B | $7.29B | `CAC_2025` | AICODE-MOR, CAC-MOR |
| Outsourced medical coding services | $9.81B | $16.38B | $16.38B | `CODE_2026*CODE_OUT` | CODE-MOR |
| Outsourced claims & denial services | $8.51B | $24.58B | $24.58B | `RCM_2026*RCM_SERV*RCM_CDM` | RCM-MOR |
| TOTAL SOFTWARE (pool A) | $3.42B | $13.58B | $27.44B | `SUM(D2:D3)` |  |
| TOTAL AUTOMATABLE OUTSOURCED LABOUR (pool B) | $18.31B | $40.96B | $40.96B | `SUM(D4:D5)` |  |
| STREAM TOTAL (software + automatable outsourced spend) | $21.74B | $54.54B | $68.40B | `D6[$13.58B]+D7[$40.96B]` |  |
| Denials software (Fortune) as share of base claims & denial software | 0.2064 |  |  | `` |  |
| MarketsandMarkets medical coding 2025 (narrow definition), context only | $8.91B |  |  | `` |  |
| Arizton US denial management 2024 (incl. services), context only | $5.13B |  |  | `` |  |

**Regions (top-down, base share):** US $30.8B · EU-27 $8.7B · UK $1.56B · GCC $0.73B. Regional shares come from Fortune's denials-management regional split and WHO health spending (`RC_TD_Regions`).

**Bottom-up:**

- **US $30.0B:** 3B claims × 15% denial rate × $43.84–57 rework cost per denial, plus 200,700 coders × $51,140 median pay (BLS).
- **GCC $0.50B:** 209M claims a year (Saudi 102M, UAE 75M, other 32M; Ken Research) × $2.382 admin cost per claim.
- UK and EU: not computed (no public cost per coded episode). England has 22.6M finished consultant episodes a year for context.

**SAM (base):** US $10.66B · UK $0.28B · EU-27 $2.19B · GCC $0.20B (total $13.3B).

**SOM, GCC only (illustrative per-claim prices):** year 3 $0.07M; year 5 $0.64M (range $0.06–3.26M). **[DESIGN ONLY] [PENDING LEGAL]** needs NPHIES and eClaimLink integration and in-country hosting.

### 11.2 Patient payments and wallet

**Top-down (vendor revenue):** $7.15B (Mordor healthcare fintech $13.75B × payments share 52%) to $24.5B (Grand View healthcare digital payments).

**Bottom-up (card-fee pool):** patients' out-of-pocket spend (WHO GHED 2024) × share paid by card (50% / 75% / 100%, ASSUMPTION; **Pakistan 5% / 7.5% / 10%** from 12 Dec, bounded by SBP-APSR-FY26 and IPA-CASH) × 2.9% card fee.

| | Out-of-pocket spend | Fee pool, low | Base | High |
|---|---|---|---|---|
| United States | $556.6B | $8.07B | $12.11B | $16.14B |
| United Kingdom | $58.2B | $0.84B | $1.27B | $1.69B |
| EU-27 | $298.9B | $4.33B | $6.50B | $8.67B |
| GCC (6) | $11.4B | $0.17B | $0.25B | $0.33B |
| Pakistan | $5.04B | $0.007B | $0.011B | $0.015B |
| Global | $1,914B | $27.69B | $41.53B | $55.38B |

Bottom-up is 1.7× top-down because the gross fee includes interchange passed to card networks and banks.

**Card-fee pool, Pakistan + GCC: $0.26B (base). This is not a Wumi SAM:** Wumi would earn only a reseller share via a licensed payment partner. **SOM: not modelled.** **[DESIGN ONLY]** Check: at the old 75% card share, Pakistan health card spend would be about 34% of all POS card payments in the country (PKR 3.1T, SBP FY26); at 7.5% it is about 3.4%.

**Excluded:** payer-to-provider remittance, patient financing ($22.2B Mordor, measure unclear), insurance and float (need banking or insurance licences).

### 11.3 Procurement marketplace: medicines, devices, equipment, instruments, lab and dental

**Layer 1: what facilities and pharmacies buy each year (goods value, not revenue).**

| Goods bought, 2026 | US | EU-27 | UK | GCC (6) | Pakistan |
|---|---|---|---|---|---|
| Pharmacy purchasing (retail medicines; Pakistan at purchase value) | $467B | $257B | $37B | $12.3B | $3.78B |
| Medical devices, equipment, instruments, consumables, lab diagnostics and dental | $210B | $135B | $20B | $8.3B | $0.5B |
| **Total** | **$677B** | **$392B** | **$57B** | **$20.7B** | **$4.3B** |

**What the devices row covers.** Fortune Business Insights' medical devices market ($605B, 2026) includes syringes, needles, gloves and other consumables; forceps and surgical instruments; operating-theatre equipment (tables, lights, anaesthesia, monitors, electrosurgery); lab diagnostics (13.5%); dental; imaging; wound care and more.

**How each cell was built:**

- **Pharmacy, US/EU/UK:** WHO GHED spending at pharmacies (HP.5.1, or HC.5.1 for the UK). Tier 1.
- **Pharmacy, Pakistan:** retail sales FY26 Rs 1.251 trillion (DRAP/industry) ÷ PKR rate × (1 − 15% DRAP retailer discount, DRAP-DPP-2018) = what pharmacies pay.
- **Pharmacy, GCC:** Saudi pharma market (Oliver Wyman, $14–16B) × retail share (Grand View Middle East) scaled to the GCC by health spending. Proxy.
- **Devices, US, UK, GCC:** Fortune's own country and region values (GCC is the 2025 value).
- **Devices, EU:** Fortune Europe minus UK. Still includes non-EU Europe, so an upper bound.
- **Devices, Pakistan:** global devices × Pakistan's share of world health spending. Proxy.
- **No double count:** hospital supplies ($97B, Grand View) sit inside the devices total and are not added. Cross-checks: lab diagnostics $113B (Mordor), dental equipment $12.6B (Mordor).
- Pharmacy values are retail, so they include the pharmacy's margin.

**Layer 3: Wumi's revenue opportunity.** Goods value × 10% bought through Wumi × (2% transaction fee + 1% supplier ads). **All three numbers are ILLUSTRATIVE ASSUMPTIONS**; no public benchmark exists for B2B health-marketplace take rates.

| Revenue opportunity, base | US | EU-27 | UK | GCC (6) | Pakistan |
|---|---|---|---|---|---|
| Fee + supplier ads | $2.03B | $1.18B | $0.17B | $0.062B | $0.013B |

**Illustrative revenue opportunity, Pakistan + GCC: about $75M a year** (base). **Not a SAM:** it rests on Wumi's own assumed share and fee, so under the pricing rule it is labelled ILLUSTRATIVE. Sensitivity: about $25M to $250M for 5–20% of purchasing on the platform at 2–5% total take. **[DESIGN ONLY] [PENDING LEGAL]** DRAP sets no rule for online B2B medicine marketplaces; the Drugs Act 1976 s.23 requires a licence to sell, including distribution.

**Limits:** large capital equipment (MRI, CT) and implants usually go through tenders or direct from the manufacturer, so less of that spend will reach a marketplace. To raise confidence: test fees with suppliers; get legal advice on the Drugs Act s.23 licence (Pakistan) and SFDA distribution rules (Saudi).

### 11.4 Health-platform advertising

Pharma, device and health brands paying platforms to reach clinicians, pharmacies and patients.

| 2026 | US | EU-27 | UK | GCC (6) | Global |
|---|---|---|---|---|---|
| Clinician-facing digital | $2.63B | $1.45B | $0.30B | $0.06B | $5.8B |
| Point of care (waiting rooms, pharmacies, telehealth) | $1.2B | $0.66B | $0.14B | $0.03B | $2.7B |
| **Platform ad pool, base** | **$3.83B** | **$2.12B** | **$0.44B** | **$0.09B** | **$8.5B** |
| Patient-facing digital, all health and pharma (US only) | $26.2B | – | – | – | – |
| **Platform ad pool, high** | **$30.0B** | $2.12B | $0.44B | $0.09B | **$34.7B** |

**How built:**

- **US clinician digital:** eMarketer, US pharma B2B digital ads $2.63B (2026).
- **US point of care:** Point of Care Marketing Association member spend $1.2B (2025). Members only, so a floor.
- **US patient digital:** eMarketer via FiercePharma, US healthcare and pharma digital ads $26.2B (2026).
- **Europe and GCC:** proxies scaled from US spend (Europe by Europe/North America platform-spend ratio, split UK/EU by health spending; GCC by health spending). Prescription-medicine ads to the public are banned in the EU (Directive 2001/83/EC), UK and GCC, so point-of-care there is limited to OTC, devices and disease awareness.
- **Not sized:** pharmacy-facing trade promotion and non-US patient digital.
- **No double count:** supplier promotion on the marketplace is in 11.3, not here.

**Wumi SAM/SOM:** not modelled. Needs audience scale and compliance review of DRAP, SFDA and MOHAP pharma promotion rules.

---

## 12. Original model audit and the bridge from $252B

### 12.1 Old model, reconstructed

| Measure | Value |
|---|---|
| Top-down base | $252.10B |
| Bottom-up base | $183.96B |
| Midpoint | $218.03B |
| SAM midpoint | $34.06B |
| SOM year 5, full workbook | $50.69M |
| Appendix SOM, served streams | $18.69M |

### 12.2 Bridge

| Step | Change | Running total |
|---|---|---|
| Old top-down TAM (43 streams, incl. Pakistan) | | **$252.1B** |
| 1. Pharmacy cut to software only (old input included robots $23.7B and outsourced fulfilment $33.3B, and its source fails a sanity check) | −$99.7B | $152.4B |
| 2. Implementation and managed services moved to the services layer | −$30.8B | $121.6B |
| 3. Payments and wallet moved out | −$7.6B | $114.0B |
| 4. Procurement marketplace moved out | −$13.3B | $100.7B |
| 5. Advertising moved out | −$13.2B | $87.5B |
| 6. Research and evidence moved out | −$7.0B | $80.5B |
| 7. Core segments re-based on one published market each | −$1.2B | **$79.4B** |

Segment-level old vs new values: `Audit_Trail` sheet and Appendix C.

### 12.3 Main errors in the old model

1. **One implausible input.** $104.8B pharmacy was 42% of the total.
2. **The same report counted several times.** Hospital IT fed four streams (S01, S02, S08, S09) with shares over 100%; ERP fed two; generative-AI totals fed four.
3. **Services counted as software,** and one-off projects counted as yearly.
4. **Unsourced multipliers,** for example world population × 4.7% × $0.70 a month (triage); a US health-savings business × 4.8 (wallet); US ad spend × 1.65 (advertising).
5. **Averaging** of top-down and bottom-up figures that disagreed widely, which hid the errors.
6. **Wumi prices presented as market facts** (for example $95,000 per hospital).
7. **Modelled facility counts presented as a census:** 40% of hospitals and 51% of clinics were estimates.

Full detail: `Formula_Audit` (26 findings), `Stream_Audit_43` (43 rows × 16 questions), `Overlap_Matrix` (903 pairs: 83 direct overlaps, 60 adjacent, 14 partial, 3 embedded).

---

## 13. Every assumption

### 13.1 Core model (`Assumptions` sheet)

| # | Assumption | Where | Status |
|---|---|---|---|
| 1 | Publishers' 2025 splits still hold in 2026 | All TAM segments | ASSUMPTION |
| 2 | Published splits can be multiplied as if independent (e.g. software × provider × non-population-health) | N02, N04 cons, N07, N09 | ASSUMPTION, flagged |
| 3 | A country's share of software spend = its share of world health spending | Every regional number | ASSUMPTION |
| 4 | Private share of health spending = privately buyable software | SAM | ASSUMPTION |
| 5 | Wumi capability flags (AI scribe, WhatsApp/voice, interoperability [UNVERIFIED]) | SAM | ASSUMPTION |
| 6 | All SOM prices, churn and new-customer counts | SOM | ILLUSTRATIVE ASSUMPTION |
| 7 | One implementer onboards 250 small customers a year | SOM capacity | ASSUMPTION |
| 8 | GCC starts year 3 base (2 upside, 4 conservative) | SOM | ASSUMPTION [PENDING LEGAL] |
| 9 | Bottom-up = facilities × list price, one provider per US office | Bottom-up | ASSUMPTION |
| 10 | UK pharmacy price as US/GCC proxy | Bottom-up | PROXY, Low |
| 11 | Mumbai hosting passes legal review | Initial SAM | [PENDING LEGAL] |

### 13.2 Adjacent streams

| Assumption | Value | Where | Status |
|---|---|---|---|
| Claims & denial share of RCM is the same for services as for the total | 33.4% | Coding/claims pool B | ASSUMPTION |
| CAC 2025 value used for 2026 with no growth | $6.36B | Coding software | ASSUMPTION (conservative) |
| Regional shares of the coding/claims stream follow Fortune's denials split and health spending | | `RC_TD_Regions` | ASSUMPTION |
| SAM shares of coding/claims by region | see `RC_SAM` | | ASSUMPTION |
| GCC claims prices and adoption | see `RC_SOM` | | ILLUSTRATIVE ASSUMPTION |
| Share of out-of-pocket spend paid by card | 50% / 75% / 100% | Payments | ASSUMPTION |
| Card fee | 2.9% | Payments | Benchmark (Stripe UAE list price) |
| Payments share of healthcare fintech (2027 share used for 2026) | 52% | Payments | ASSUMPTION |
| Share of purchasing through Wumi | 10% (5–20%) | Procurement | ILLUSTRATIVE ASSUMPTION |
| Transaction fee | 2% | Procurement | ILLUSTRATIVE ASSUMPTION |
| Supplier ad spend as share of goods value | 1% | Procurement | ILLUSTRATIVE ASSUMPTION |
| GCC pharmacy purchasing = Saudi market × retail share scaled by health spending | | Procurement | PROXY |
| Pakistan devices = world devices × health-spending share | | Procurement | PROXY |
| Europe ads = US × Europe/North America platform-spend ratio | | Advertising | PROXY |
| GCC ads = US scaled by health spending | | Advertising | PROXY |

Every assumption input is also listed in Appendix B with status "ASSUMPTION" or "PROXY".

---

## 14. What was left out, missed or still unresolved

### 14.1 Left out of the headline TAM, on purpose

| Item | Why | Where now |
|---|---|---|
| Pharmacy robots and outsourced dispensing ($57B in old model) | Hardware and labour | Dropped |
| $116B "pharmacy management system" report | Implausible | Rejected (kept for audit) |
| Implementation and managed services | Mostly one-off | N12 layer, $41.0B |
| Outsourced coding and claims work | Labour | Section 11.1, $41.0B |
| Patient payments | Money flowing through; needs licences | Section 11.2 |
| Procurement goods | Goods value is not revenue | Section 11.3 |
| Advertising | Different buyer (brands) | Section 11.4 |
| Research and RWE | Different business | N16, $2.84B |
| Forecast growth | TAM is today's spend | `Growth` sheet |
| Hardware, telehealth devices, payer software | Not Wumi products | Out of scope |
| Patient financing, insurance, float | Banking or insurance licence needed | Excluded |

### 14.2 Fields the old model missed that are now covered

- Pakistan (the old headline excluded it).
- Each GCC country separately (the old "GCC" row included Israel).
- The UK and EU separately (hidden in "rest of world").
- Automated coding as its own line; outsourced coding and claims work.
- Payments, procurement and advertising by region.
- Equipment, instruments, consumables, lab and dental in procurement.

### 14.3 Still missing or unresolved

| Item | Why | What would resolve it |
|---|---|---|
| Bottom-up for UK and EU (except England pharmacy) | No public prices per coded episode or per hospital system | Procurement tenders, NHS framework prices |
| Bottom-up for hospitals, RCM, ERP, interoperability | Sold by private quote | Tender data |
| Overlap N09 patient engagement vs N02 booking/portal | No publisher split | Buyer-type split |
| Overlap N07 hospital RCM vs N01 HIS billing | No publisher split | Standalone vs embedded split |
| Overlap N08 AI scribe vs EHR-embedded AI | No publisher split | Same |
| Pharmacy-facing trade promotion; non-US patient digital ads | No source | Industry data |
| Wumi SAM/SOM for payments and advertising | No product, partner or audience | Product decisions |
| B2B health-marketplace take rates | No public benchmark | Supplier interviews |

---

## 15. What could not be verified

- **US Census County Business Patterns counts** and the **NHSBSA England pharmacy count** were carried from the old model; the sites could not be reached. **[UNVERIFIED]**
- **No usable facility count** for Bahrain or UAE federal (MOHAP) facilities.
- **Pakistan counts** come from WHO EMRO and provincial commissions; registrations are not the same as operating facilities.
- **No public prices** for hospital HIS, RCM, ERP, Pakistani pharmacy software or Pakistani LIS.
- **Paywalled methods:** publisher methods are behind paywalls; their public scope pages were read instead.
- **One price** (UpToDate $579) came from a search result, not the vendor page.
- **Some publisher figures** were taken from fetch summaries beyond page truncation (noted in the evidence log).

---

## 16. What would change the numbers most

| If this turns out true | Effect |
|---|---|
| Pharmacy software at the high figure | Core TAM about $82B |
| Interoperability and decision support fully embedded in EHRs | Core TAM down about $5.3B |
| Wumi can charge 2× the illustrative price | SOM roughly doubles |
| Mumbai hosting fails legal review | Pakistan current-product SAM on hold |
| First-year churn is 39% (benchmark), not 30% | Base year-5 SOM falls (conservative case uses 39%) |
| US entry slips from year 2 to year 3 | Base year-5 SOM loses roughly half of the $2.20M US share |
| GCC entry slips a year | Year-5 SOM loses part of the $0.50M GCC share |
| Marketplace captures 20% at 5% take instead of 10% at 3% | Pakistan + GCC illustrative marketplace revenue about $250M instead of $75M |

---

## 17. Conclusion

> Wumi is building for a **~$79B a year global provider-software market** (range $52–120B; 2026), cross-checked within 3% of an independent medical-software estimate. With the products built today, its **serviceable market is ~$47M a year** in Pakistan (public + private). With the full product vision across Pakistan, the GCC and the US, the **SAM is ~$36.7B**. A base case with US entry in year 2 reaches **~$3.9M ARR by year 5** at illustrative prices (range $0.6M–$16.1M). Around this core sit much larger adjacent pools (outsourced coding and claims work, patient payments, a $1.15T goods marketplace and $8.5–35B of health-platform advertising) that Wumi can reach only with new products, licences and scale.

**Decisions for Wumi:**

1. Use "core provider software" as the headline TAM, with the other pools shown beside it.
2. Validate pricing with 10–20 pilot customers before any SOM goes to investors as more than illustrative.
3. Confirm the [UNVERIFIED] capability flags.
4. Complete the Mumbai hosting legal review and plan GCC data residency.
5. Test marketplace fees with suppliers, and get the Drugs Act licence view, before using the ~$75M illustrative marketplace revenue externally.
6. Measure real churn from pilot customers; plan at 30% first-year churn until there is data.
7. Set up a US entity and HIPAA-compliant hosting before the US lines in SOM can start.



---

# Appendices

## Appendix A. Source register with web links

Every source used anywhere in the model. "Figures used" are the exact values copied from the page. All pages were read on the access date shown.

### A.1 Core model sources (`Sources` sheet)

| ID | Title | Publisher | Link | Published | Ref. year | Tier | Confidence | Figures used | Limitations | Accessed |
|---|---|---|---|---|---|---|---|---|---|---|
| HIS-MOR | Hospital Information System Market (2026-2031) | Mordor Intelligence | https://www.mordorintelligence.com/industry-reports/hospital-information-system-market | updated 11 Sep 2026 | 2025 actual / 2026 est. | 2 | Medium | Global HIS revenue incl. software, services and hardware in acute hospitals | Paywalled detail; services 45.30% includes one-time implementation and recurring support; hardware share not stated | 2026-12-11 |
| HIS-GVR | Hospital Information System Market Report 2033 | Grand View Research | https://www.grandviewresearch.com/industry-analysis/hospital-information-systems-his-market | Aug 2026 | 2025 / 2026 | 2 | Medium | Global HIS revenue; types incl. EHR, EMR, CDSS, nursing, CPOE, patient administration | Software share 45.0% is 2025; applied to 2026 as assumption | 2026-12-11 |
| HIS-MNM | Hospital Information Systems Market 2025-2030 | MarketsandMarkets | https://www.marketsandmarkets.com/Market-Reports/hospital-information-system-market-144083226.html | Mar 2025 | 2023/2024 | 3 | Low | HIS incl. EHR, CDSS, PM, RCM, telehealth | Page states conflicting base values (58.13B-63.81B); used only to show RCM/PM sit inside some HIS definitions | 2026-12-11 |
| EHR-GVR | Electronic Health Records Market Report 2027-2035 | Grand View Research | https://www.grandviewresearch.com/industry-analysis/electronic-health-records-ehr-market | Jun 2026, upd. Nov 2026 | 2026 | 2 | Medium | EHR software and related services; acute 45.2% (2026); professional services 32.9% of business model | Outpatient vs post-acute split not public; professional-services share from page summary | 2026-12-11 |
| EHR-FBI | Electronic Health Records Market | Fortune Business Insights | https://www.fortunebusinessinsights.com/electronic-health-records-ehr-market-102660 | 2026 (original appendix) | 2026 | 3 | Low | Original model input $33.99B | Not re-read in this run (page served wrong content in search); kept only as original value | 2026-12-11 |
| PMS-MOR | Practice Management System Market (2026-2031) | Mordor Intelligence | https://www.mordorintelligence.com/industry-reports/practice-management-system-market | updated 11 Sep 2026 | 2025 / 2026 | 2 | Medium | PM software+services; software 69.85% (2025); hospitals 40.78% end-user; integrated suites 61.88% | End-user and integration shares are 2025; applied to 2026 | 2026-12-11 |
| PMS-GVR | Practice Management System Market Report 2025-2030 | Grand View Research | https://www.grandviewresearch.com/industry-analysis/practice-management-systems-market | May 2025, upd. Jul 2026 | 2024 / 2026 est. | 2 | Medium | PM systems; software 66.39%; integrated 74.87%; physician back office 56.16% (2024) | Cross-check only | 2026-12-11 |
| DENT-MOR | Dental Practice Management Software Market (2026-2031) | Mordor Intelligence | https://www.mordorintelligence.com/industry-reports/dental-practice-management-software-market | updated 29 Jul 2026 | 2025 / 2026 | 2 | Medium | Dental PM software; dental clinics 85.13% of 2025 revenue; NA 45.13% | Component split not stated | 2026-12-11 |
| LIS-MOR | Laboratory Information System Market (2026-2031) | Mordor Intelligence | https://www.mordorintelligence.com/industry-reports/laboratory-information-system-lis-market | updated 29 Jul 2026 | 2025 / 2026 | 2 | Medium | Clinical LIS software+services; services 60.05%; hospitals&clinics 54.87% end users; NA 43.57% | Software share inferred as 1 - services (hardware excluded by scope) | 2026-12-11 |
| LABINF-GVR | Laboratory Informatics Market 2026-2033 | Grand View Research | https://www.grandviewresearch.com/industry-analysis/laboratory-informatics-market | Jun 2026 | 2025 / 2026 | 2 | Medium | LIMS/ELN/SDMS etc. incl. life sciences | Broader than clinical LIS; not used in TAM | 2026-12-11 |
| PHARM-MOR | Pharmacy Management System Market (2026-2031) | Mordor Intelligence | https://www.mordorintelligence.com/industry-reports/pharmacy-management-system-market | updated 11 Sep 2026 | 2025 / 2026 | 3 | Rejected | $101.07B 2025 / $116.45B 2026; solutions 66.90% | FAILS plausibility: larger than the whole global HIS market and ~20x a bottom-up of pharmacy software spend; publishers disagree 4x (27-116B). Rejected as a TAM input. | 2026-12-11 |
| PHARM-EMR | Pharmacy Management System Market 2025-2034 | Expert Market Research (via MarketResearch.com) | https://www.marketresearch.com/Expert-Market-Research-v4220/Pharmacy-Management-System-Size-Share-42022617 | Jul 2025 | 2024 | 3 | Rejected | $43.04B (2024) | Same plausibility failure; shown only to document publisher disagreement | 2026-12-11 |
| PHARM-360 | Pharmacy Management System Market | 360iResearch (via MarketResearch.com) | https://www.marketresearch.com/360iResearch-v4164/Pharmacy-Management-System-Component-Services-43041013 | Dec 2025 | 2024 / 2025 | 3 | Rejected | $26.95B (2024) / $30.98B (2025) | Same plausibility failure | 2026-12-11 |
| PHARM-SPH | Pharmacy Management System Market | Spherical Insights | https://www.sphericalinsights.com/blogs/top-15-companies-in-global-pharmacy-management-system-market-statistics-report-till-2035 | Jul 2026 | 2025 | 4 | Rejected | $90.12B (2025) | Blog/aggregator; same plausibility failure | 2026-12-11 |
| PHINV-GVR | Pharmacy Inventory Management Software Solutions and Cabinets Market | Grand View Research | https://www.grandviewresearch.com/industry-analysis/pharmacy-inventory-management-software-solutions-cabinets-market | 2025-2026 | 2024 / 2026 | 2 | Low | $6.6B (2024), $7.7B (2026) software + cabinets; cabinets 76.92% (2024) | Software share inferred as 1 - cabinets share (2024 applied to 2026); hospital-pharmacy heavy; community pharmacy PMS not explicitly covered | 2026-12-11 |
| PHSW-GMR | Pharmacy Software Market | Growth Market Reports | https://growthmarketreports.com/report/pharmacy-software-market-global-industry-analysis | Jun 2026 | 2025 | 3 | Low | $8.1B (2025) incl. services; software ~63.5%; NA ~37.5%; CAGR 10.9% 2026-2034 | Tier 3; 2025 value used for 2026 without growth; cross-checked by TrendX $6.85B (2025, incl. services) and MarketResearchGuru $1.40B (2026); Introspective $64B rejected like Mordor $116B | 2026-12-11 |
| PHINV-MOR | Pharmacy Inventory Management Software Solutions and Cabinets Market | Mordor Intelligence | https://www.mordorintelligence.com/industry-reports/pharmacy-inventory-management-software-solutions-and-cabinets-market | 2026 | 2026 | 2 | Low | $7.49B (2026) incl. cabinets | Cross-check of PHINV-GVR | 2026-12-11 |
| RCM-MOR | Revenue Cycle Management Market (2026-2031) | Mordor Intelligence | https://www.mordorintelligence.com/industry-reports/revenue-cycle-management-market | updated 11 Sep 2026 | 2025 / 2026 | 2 | Medium | RCM software+services; services 77.30%; hospitals 65.40%; NA 47.20% | Services are mostly outsourced billing (BPO) and are excluded from software TAM | 2026-12-11 |
| RCM-GVR | Revenue Cycle Management Market Report 2027-2035 | Grand View Research | https://www.grandviewresearch.com/industry-analysis/revenue-cycle-management-rcm-market | Jun 2026, upd. Nov 2026 | 2026 | 3 | Low | $429.4B (2026); services >68.1%; integrated type 71.3% | Order of magnitude above other publishers; used only for the integrated-vs-standalone share | 2026-12-11 |
| CLAIM-MOR | Healthcare Claims Management Market | Mordor Intelligence | https://www.mordorintelligence.com/industry-reports/healthcare-claims-management-market | 2026 | 2025 / 2026 | 2 | Medium | $27.72B (2025), $32.17B (2026); software 62.65%; capture/process/adjudicate claims | Largely payer-side adjudication + provider claims; overlaps RCM - not added | 2026-12-11 |
| CLAIM-FBI | Healthcare Claims Management Market | Fortune Business Insights | https://www.fortunebusinessinsights.com/healthcare-claims-management-market-106926 | 2026 | 2026 | 3 | Low | Original model input $65.25B | Figure not visible on page re-read in this run | 2026-12-11 |
| EDI-FBI | Healthcare Electronic Data Interchange Market | Fortune Business Insights | https://www.fortunebusinessinsights.com/healthcare-electronic-data-interchange-market-112381 | 2026 | 2025 / 2026 | 3 | Low | $6.52B (2025), $7.23B (2026) | Overlaps claims/clearinghouse; context only | 2026-12-11 |
| INTEROP-MOR | Healthcare Interoperability Solutions Market (2026-2031) | Mordor Intelligence | https://www.mordorintelligence.com/industry-reports/healthcare-interoperability-solutions-market | updated 11 Sep 2026 | 2025 / 2026 | 2 | Medium | Exchange/integration software+services; software 46.02%; hospitals 32.41% end users | Payer/HIE/government buyers included | 2026-12-11 |
| AIDOC-MOR | AI in Clinical Documentation Market | Mordor Intelligence | https://www.mordorintelligence.com/industry-reports/ai-in-clinical-documentation-market | updated 27 Apr 2026 | 2025 / 2026 | 2 | Medium | $0.98B (2025), $1.15B (2026); ambient scribing 53.34%; NA 50.16% | Includes services and devices | 2026-12-11 |
| AICONV-GVR | AI Platform for Clinical Conversations Market | Grand View Research | https://www.grandviewresearch.com/industry-analysis/ai-platform-clinical-conversations-market-report | Nov 2025, upd. Sep 2026 | 2025 / 2026 | 2 | Medium | $671.8M (2025), $839.8M (2026); software 76.8%; NA 60.8% | Narrower definition (conversation capture) | 2026-12-11 |
| AISCRIBE-US-GVR | U.S. AI in Medical Scribing Market | Grand View Research | https://www.grandviewresearch.com/industry-analysis/us-ai-medical-scribing-market-report | Dec 2025, upd. Mar 2026 | 2024 / 2025 | 2 | Medium | US only: $397.05M (2024), $493.15M (2025) | US cross-check | 2026-12-11 |
| PE-MOR | Patient Engagement Solution Market (2026-2031) | Mordor Intelligence | https://www.mordorintelligence.com/industry-reports/patient-engagement-solution-market | updated 28 Jul 2026 | 2025 / 2026 | 2 | Medium | $28.69B (2025), $32.59B (2026); software 55.74%; providers 53.28%; population health 28.12% | Includes hardware and remote monitoring; shares applied multiplicatively assume independence | 2026-12-11 |
| PE-GVR | Patient Engagement Solutions Market 2026-2033 | Grand View Research | https://www.grandviewresearch.com/industry-analysis/patient-engagement-solutions-market | Jun 2025, upd. Jun 2026 | 2025 / 2026 | 2 | Medium | $28.0B (2025), $33.8B (2026); AI-driven engagement 26.9% (2025) | Cross-check; AI share used for conservative case | 2026-12-11 |
| CDSS-FBI | Clinical Decision Support Systems Market | Fortune Business Insights | https://www.fortunebusinessinsights.com/industry-reports/clinical-decision-support-systems-market-100605 | 2026 | 2025 / 2026 | 3 | Low | $3.97B (2025), $4.45B (2026); software 60.8% | 2025/2026 values from fetch summary of truncated page; CDSS is also a listed HIS type (embedded overlap) | 2026-12-11 |
| ERP-MOR | Healthcare ERP Market (2026-2031) | Mordor Intelligence | https://www.mordorintelligence.com/industry-reports/healthcare-erp-market | updated 11 Sep 2026 | 2025 / 2026 | 2 | Medium | $5.90B (2025), $6.60B (2026); software licences 61.00%; hospitals 38.00% | Includes non-provider healthcare organisations | 2026-12-11 |
| ERP-GVR | Healthcare ERP Market 2026-2033 | Grand View Research | https://www.grandviewresearch.com/industry-analysis/healthcare-erp-market-report | Jun 2026 | 2025 / 2026 | 3 | Low | $8.4B (2025), $9.0B (2026) | Page contains copy errors; high case only | 2026-12-11 |
| RWE-MOR | Real-World Evidence Solutions Market | Mordor Intelligence | https://www.mordorintelligence.com/industry-reports/real-world-evidence-solutions-market | 2026 | 2025 / 2026 | 2 | Medium | $2.44B (2025), $2.84B (2026); services 54.30% | Ecosystem layer only | 2026-12-11 |
| RWE-GMI | Real World Evidence Solutions Market | Global Market Insights | https://www.gminsights.com/industry-analysis/real-world-evidence-solutions-market | Feb 2026 | 2025 / 2026 | 2 | Medium | $2.6B (2025), $3.1B (2026); services 58.4% | Ecosystem high case | 2026-12-11 |
| ADS-EMKT | 2026 forecast: pharma ad dollars shift from TV (eMarketer data) | Fierce Pharma / eMarketer | https://www.fiercepharma.com/marketing/2026-forecast-pharma-ad-dollars-will-continue-shifting-away-traditional-tv | 19 Dec 2025 | 2025 / 2026 forecast | 2 | Medium | US healthcare & pharma digital ad spend $24.8B (2025), $26.2B (2026 f) | US only; gross media incl. search/social/CTV; not a revenue pool for a provider platform | 2026-12-11 |
| ADSB2B-EMKT | Pharma's digital HCP investment rises | eMarketer | https://www.emarketer.com/content/pharma-s-digital-hcp-investment-rises-marketers-pair-ads-with-rep-outreach | 21 Sep 2026 | 2026 / 2028 forecast | 2 | Medium | US pharma B2B digital ads $2.63B (2026), $3.13B (2028) | US only; forecast | 2026-12-11 |
| EPIC-BECKERS | Epic's revenue climbs to $5.7B | Becker's Hospital Review (Epic spokesperson) | https://www.beckershospitalreview.com/healthcare-information-technology/ehrs/epics-revenue-increases-to-5-7b | 17 Sep 2025 | 2024 | 2 | Medium | Epic revenue $5.7B (2024), $4.9B (2023) | Private company; spokesperson figure, unaudited | 2026-12-11 |
| WAY-PR | Waystar Q4 and FY2025 results | Waystar (investor relations) | https://investors.waystar.com/news-releases/news-release-details/waystar-reports-fourth-quarter-and-fiscal-year-2025-results | 17 Feb 2026 | FY2025 | 1 | High | Revenue $1,099.3M; ~30,000 clients; 7.5B payment transactions; $2.4T gross claims | Single vendor | 2026-12-11 |
| VRDM-PR | Veradigm business and strategy update | Veradigm (Business Wire) | https://www.businesswire.com/news/home/20260217785258/en/veradigm-provides-business-and-strategy-update | 17 Feb 2026 | FY2025 prelim. | 1 | Medium | Revenue $584-589M (prelim., unaudited); provider $463-467M | Preliminary | 2026-12-11 |
| AHA | Fast Facts on U.S. Hospitals 2026 | American Hospital Association | https://www.aha.org/statistics/fast-facts-us-hospitals | 2026 | 2024 survey | 1 | High | 6,100 hospitals; community 5,121; NFP 2,984; investor-owned 1,224; state/local 913; federal 210 | Meta description says 6,093 | 2026-12-11 |
| CBP-PRIOR | County Business Patterns 2023 (as carried in project file 'Supplied facility counts') | US Census Bureau | https://www2.census.gov/programs-surveys/cbp/datasets/2023/cbp23us.zip | Jun 2025 | 2023 | 1 | Unverified | Physician offices 218,066; dentists 135,665; pharmacies 41,792; medical labs 16,635 (employer establishments) | Census hosts were not reachable from this environment; values carried from the original workbook, not re-read | 2026-12-11 |
| RCGP | Number of GP practices in England falls | Royal College of GPs | https://www.rcgp.org.uk/News/Number-of-GP-practices | 8 Sep 2025 | Jul 2025 | 2 | Medium | 6,229 open GP practices (England) | England only | 2026-12-11 |
| NHSBSA-PRIOR | General Pharmaceutical Services in England (as carried in project file) | NHS Business Services Authority | https://www.nhsbsa.nhs.uk/statistical-collections/general-pharmaceutical-services-england | 2026 | Mar 2026 | 1 | Unverified | 10,388 community pharmacies (England) | Page could not be re-read here (fetch error); carried from original workbook | 2026-12-11 |
| PES-2025 | Pakistan Economic Survey 2024-25, Ch. 11 Health and Nutrition | Finance Division, Government of Pakistan | https://finance.gov.pk/survey/chapter_25/11_Health_and_Nutrition.pdf | Jun 2025 | 2024 (provisional) | 1 | High | Public hospitals 1,696; BHUs 5,434; doctors 319,572; dentists 39,088; health expenditure Rs 924.9bn (FY24) | Public-sector infrastructure only; dispensaries/RHC counts not read verbatim | 2026-12-11 |
| WHO-EMRO-PK | Pakistan health system profile (WHO EMRO, ISBN 9789292744649) | WHO Regional Office for the Eastern Mediterranean | https://applications.emro.who.int/docs/9789292744649-eng.pdf | 2024 | not stated | 1 | Medium | Table 5: PHC clinics/centres private 73,650, public 5,941; pharmacies private 40,000, public 15,000; diagnostic facilities private 2,400, public 1,600 | Reference year not stated; counts are rounded estimates cited from a secondary source | 2026-12-11 |
| KPHCC-NEWS | 19,612 health entities registered in 3 years: KP HCC | The News (Pakistan) | https://thenews.com.pk/print/1305187-19-612-health-entities-registered-in-3-years-kp-hcc | 26 Apr 2025 | Apr 2022-Apr 2025 | 2 | Medium | KP HCC registered 19,612 HCEs | Registrations over a period, not a stock; conflicts with original 23,067 KP figure | 2026-12-11 |
| SHCC-DAWN | Only three govt and 86 private facilities licensed (Sindh HCC) | Dawn | https://www.dawn.com/news/1926771 | 27 Jul 2025 | 2025 | 2 | Medium | Sindh registration forms: 1,639 public, 11,802 private | Registration forms, not licences | 2026-12-11 |
| ICT-DAWN | Islamabad private HCEs reach 2,444 | Dawn | https://www.dawn.com/news/1928749 | 5 Aug 2025 | 2025 | 2 | Medium | Islamabad HCEs 2,444 (2025), 2,065 (2024) | Islamabad only | 2026-12-11 |
| GASTAT-2023 | Healthcare Establishments and Workforce Statistics 2023 | General Authority for Statistics, Saudi Arabia | https://www.stats.gov.sa/documents/d/guest/healthcare-establishments-and-workforce-statistics-2023en-pdf | 2024 | 2023 | 1 | High | 499 hospitals; 23.8 beds per 10,000 | No public/private split read | 2026-12-11 |
| DUBAI-MO | Dubai's healthcare ecosystem posts record growth in 2025 | Government of Dubai Media Office | https://mediaoffice.ae/en/news/2026/february/18-02/dubais-healthcare-ecosystem-posts-record-growth-in-2025 | 18 Feb 2026 | 2025 | 1 | High | DHA-licensed: 55 hospitals; 68 specialised clinics; 60 day-surgery; 70 general dental; 126 general medical clinics; 222 home care; 101 alt. medicine | Dubai only, not whole UAE (Abu Dhabi, northern emirates missing) | 2026-12-11 |
| OMAN-MOH | Health Facts 2024 | Ministry of Health, Oman | https://www.moh.gov.om/media/lnwjoogy/health-facts-2024.pdf | 2025 | 2024 | 1 | High | Hospitals 91; health centres/clinics 1,842; private hospitals 35; private clinics 1,552; private pharmacies 975 | Labs not stated | 2026-12-11 |
| KWT-ITA | Kuwait - Healthcare (Country Commercial Guide) | US International Trade Administration | https://www.trade.gov/country-commercial-guides/kuwait-healthcare | 5 May 2026 | not stated | 2 | Medium | 28 government hospitals; 16 private hospitals; >100 polyclinics | Year not stated | 2026-12-11 |
| CHN-YICAI | China's hospital numbers fall for first time in five years | Yicai Global | https://www.yicaiglobal.com/news/chinas-hospital-numbers-fall-for-first-time-in-five-years-as-private-facilities-face-pressure | 2026 | end-2025 | 2 | Medium | About 38,160 hospitals, almost 90% private | Secondary report of NHC bulletin | 2026-12-11 |
| CHN-NHC | China sees wider healthcare access as system continues to grow | National Health Commission (China) | https://en.nhc.gov.cn/2026-09/02/c_86634.htm | 2 Sep 2026 | 2025 | 1 | High | >1.1 million healthcare institutions | No breakdown on English page | 2026-12-11 |
| IND-LS | Lok Sabha Unstarred Q.3164 (citing National Health Profile 2023) | Ministry of Health & Family Welfare, India | https://eparlib.nic.in/bitstream/123456789/2980468/1/AU3164_PH48MK.pdf | 9 Aug 2024 | NHP 2023 | 1 | High | Government hospitals 36,626; beds 840,455; PM-JAY empanelled 29,281 (12,625 private) | No total private hospital count | 2026-12-11 |
| IND-PIB | PIB release PRID 2313393 (ABDM) | Press Information Bureau, India | https://www.pib.gov.in/PressReleasePage.aspx?PRID=2313393 | 22 Sep 2026 | 17 Sep 2026 | 1 | High | >5.78 lakh verified healthcare facilities on ABDM | Mixed facility types; registry, not a census | 2026-12-11 |
| GHED | WHO Global Health Expenditure Database (as processed in project file global-countries.csv) | WHO (processed by earlier Wumi research job, 2 Dec 2026) | https://apps.who.int/nha/database/DocumentationCentre/GetFile/65127251/en | Dec 2025 release | 2024 nominal USD | 1 | Medium | Current health expenditure (USD), private and OOP shares by country | Processed by a prior job (SHA-256 manifest present); not re-downloaded here; 44 small territories lack CHE | 2026-12-11 |
| FX-SBP | Weighted average customer exchange rates, 03-Dec-26 | State Bank of Pakistan | https://www.sbp.org.pk/assets/document/weighted-average-customer-exchange-rates-03-Decemeber-2026.pdf | 3 Dec 2026 | 3 Dec 2026 | 1 | High | USD buying 276.0475 / selling 276.5044 PKR | Mid-rate computed | 2026-12-11 |
| FX-ECB | Euro reference rates, 10 Nov 2026 (ECB rates published by Banca d'Italia) | Banca d'Italia / ECB | https://www.bancaditalia.it/compiti/operazioni-cambi/cambio/cambi_rif_20261110 | 10 Nov 2026 | 10 Nov 2026 | 1 | High | EUR = 1.1214 USD = 0.83545 GBP = 105.3315 INR | Cross rates derived | 2026-12-11 |
| FX-PEG | Official USD pegs: SAR 3.75, AED 3.6725 | SAMA / CBUAE (official pegs) | https://www.sama.gov.sa/ | standing | standing | 1 | Medium | Fixed pegs | Not re-read in this run | 2026-12-11 |
| APPENDIX | Wumi Market Sizing Appendix Full Breakdown | Wumi (prior job, 11 Dec 2026) | project file: investor-deck-full-vision-market/Wumi-Market-Sizing-Appendix-Full-Breakdown.docx | 11 Dec 2026 | - | 0 | Audit object | Historical model outputs | Audited, not evidence | 2026-12-11 |
| ORIG-XLSX | Wumi-Mature-Vision-TAM-SAM-SOM.xlsx | Wumi (prior job, 8 Dec 2026) | project file: uploads (73,310 bytes) | 8 Dec 2026 | - | 0 | Audit object | Original 43-stream workbook with formulas | Audited, not evidence | 2026-12-11 |

### A.2 Coding, claims and denials sources (`RC_Sources` sheet)

| ID | Title | Publisher | Link | Ref. year | Tier | Confidence | Figures used | Accessed |
|---|---|---|---|---|---|---|---|---|
| RCM-MOR | Revenue Cycle Management Market | Mordor Intelligence | https://www.mordorintelligence.com/industry-reports/revenue-cycle-management-market | 2025/2026 | 2 | Medium | $95.22B 2026; services 77.30%; claims & denial management 33.40% of 2025 revenue; hospitals 65.40%; NA 47.20% | 2026-12-11 |
| CODE-MOR | Medical Coding Market | Mordor Intelligence | https://www.mordorintelligence.com/industry-reports/medical-coding-market | 2025/2026 | 2 | Medium | $27.15B 2026; outsourced 60.32% (page also says 59.71%); NA 54.20-55%; scope: software, tools and service hours for ICD/CPT/HCPCS coding | 2026-12-11 |
| AICODE-MOR | AI in Medical Coding Market | Mordor Intelligence | https://www.mordorintelligence.com/industry-reports/ai-in-medical-coding-market | 2025/2026 | 2 | Medium | $3.38B 2026; outsourced 72.60%; providers 57.90%; NA 51.42% | 2026-12-11 |
| AICODE-GVR | AI in Medical Coding Market | Grand View Research | https://www.grandviewresearch.com/industry-analysis/artificial-intelligence-ai-medical-coding-market-report | 2025/2026 | 2 | Medium | $3.2B 2026 (chart $3.26B); outsourced 68.25%; NA 36.6% | 2026-12-11 |
| CAC-MOR | Computer-assisted Coding Market | Mordor Intelligence | https://mordorintelligence.com/industry-reports/computer-assisted-coding-market | 2025 | 3 | Low | $6.36B 2025; page last updated Nov 2024 (stale); software + services, no split | 2026-12-11 |
| CODE-MNM | Medical Coding Market (press release) | MarketsandMarkets via GlobeNewswire | https://www.globenewswire.com/news-release/2026/02/04/3232180/0/en/Global-Medical-Coding-Market.html | 2025 | 3 | Low | $8.91B 2025 - much narrower definition than Mordor; context only | 2026-12-11 |
| CLAIM-MOR | Healthcare Claims Management Market | Mordor Intelligence | https://www.mordorintelligence.com/industry-reports/healthcare-claims-management-market | 2025/2026 | 2 | Medium | $32.17B 2026; software 62.65%; payers 53.70% of claims volume; NA 45.90%; denial rate 11.8% (2024) | 2026-12-11 |
| DEN-FBI | Denials Management Software Market | Fortune Business Insights | https://www.fortunebusinessinsights.com/denials-management-software-market-115401 | 2025/2026 | 2 | Medium | $1.49B 2026; NA 61.36%; US 56.48%; UK 2.86%; Germany 4.78%; Europe $0.28B 2026; GCC 1.34% | 2026-12-11 |
| DEN-ARZ | US Healthcare Denial Management Market | Arizton | https://www.arizton.com/market-reports/us-healthcare-denial-management-market | 2024 | 3 | Low | $5.13B 2024 (US, incl. services) | 2026-12-11 |
| PREMIER-FH | Providers potentially wasted almost $18B in 2023 overturning denials (Premier) | Fierce Healthcare | https://www.fiercehealthcare.com/providers/providers-potentially-wasted-almost-18b-2023-overturning-claims-denials-premier-estimates | 2023 | 2 | Medium | $25.7B spent contesting denials 2023; ~$57 per claim; 15% denial rate; 3B claims/yr (CAQH 2020) | 2026-12-11 |
| PREMIER-TT | Private payers initially deny nearly 15% of claims (Premier survey) | TechTarget | https://www.techtarget.com/revcyclemanagement/news/366599884/Private-payers-initially-deny-nearly-15-of-medical-claims | 2023/2024 | 2 | Medium | ~15% initial denials; $43.84 average cost to fight a denial; ~3B claims/yr; $19.7B/yr reviewing denials | 2026-12-11 |
| CAQH-2025 | 2025 CAQH Index Executive Report | CAQH | https://index.caqh.org/hubfs/Index/CAQH_IndexReport_2025_Executive%20Report_v6.pdf | 2025 | 1 | High | Medical admin transaction spend $75.3B (2025); 68.8B medical transactions; claim submission 98% electronic | 2026-12-11 |
| BLS-OOH | Medical Records Specialists, Occupational Outlook Handbook | US Bureau of Labor Statistics | https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm | 2025 | 1 | High | 200,700 jobs 2025; median pay $51,140 | 2026-12-11 |
| BLS-OEWS23 | OEWS May 2023, 29-2072 | US Bureau of Labor Statistics | https://www.bls.gov/oes/2023/May/oes292072.htm | 2023 | 1 | High | 185,690 employed; mean $53,690; hospitals 47,530; physician offices 35,910 | 2026-12-11 |
| DHA-2026 | Dubai health insurance 2025 results | Dubai Health Authority | https://www.dha.gov.ae/en/media/news/991 | 2025 | 1 | High | ~49.6M claims 2025; 4.9M+ beneficiaries; 3,936 providers | 2026-12-11 |
| IA-KSA-2025 | The Saudi Insurance Market Report 2025 | Insurance Authority (KSA) | https://www.ia.gov.sa/SectorReports/The%20Saudi%20Insurance%20Market%20Report%202025.pdf | 2025 | 1 | High | Health GWP SAR 47.8B; 14.47M insured lives; claims ratio 83.0%; no claim counts | 2026-12-11 |
| KEN-GCC | Saudi Arabia Healthcare Claims Management Market | Ken Research | https://www.kenresearch.com/industry-reports/saudi-arabia-healthcare-claims-management-market | 2025 | 3 | Low | Modelled: KSA $243M & 102M claims; UAE $210M/75M; Qatar $45M/15M; Oman $28M/10M; Bahrain $20M/7M; software 17%; $2.382 admin per claim. Page calls these illustrative estimates | 2026-12-11 |
| NHS-HES | Hospital Admitted Patient Care Activity 2024-25 | NHS England Digital | https://digital.nhs.uk/data-and-information/publications/statistical/hospital-admitted-patient-care-activity/2024-25 | 2024-25 | 1 | High | 22.6M finished consultant episodes, England | 2026-12-11 |
| CHARM | CharmHealth eClaims clearinghouse charges | CharmHealth | https://www.charmhealth.com/charmtracker/resources/eclaims/clearinghouse-charges.html | 2026 | 2 | High | $0.25 per transaction, $25/mo minimum | 2026-12-11 |
| CLAIMMD | Claim.MD pricing | Claim.MD | https://www.claim.md/pricing | 2026 | 2 | High | $30/$60/$120 per practice per month | 2026-12-11 |
| GHED | Global Health Expenditure Database (via main workbook Geo_Bridge) | WHO | https://apps.who.int/nha/database | 2024 | 1 | High | CHE shares: US 45.16%, UK 3.67%, EU-27 17.78%, GCC 1.03% | 2026-12-11 |

### A.3 Gap-check sources: payments, procurement, advertising, cross-checks (`GAP_Sources` sheet)

| ID | Title | Publisher | Link | Ref. year | Tier | Confidence | Figures used | Accessed |
|---|---|---|---|---|---|---|---|---|
| PAY-GVR | Healthcare Digital Payment Market | Grand View Research | https://www.grandviewresearch.com/industry-analysis/healthcare-digital-payment-market-report | 2022 base; 2026 est. | 3 | Low | $24.5B 2026 revenue; NA 39.0% (2022); payment processing >22% (2022); published Nov 2023, upd. Jul 2026 | 2026-12-11 |
| FIN-MOR | Healthcare Fintech Market | Mordor Intelligence | https://mordorintelligence.com/industry-reports/global-healthcare-fintech-market | 2026/2027 | 2 | Medium | $13.75B 2026 net provider revenue; healthcare payments 52% (2027); NA 87.56% (2027) | 2026-12-11 |
| PFIN-MOR | Medical Patient Financing Market | Mordor Intelligence | https://www.mordorintelligence.com/industry-reports/medical-patient-financing-market | 2025/2026 | 2 | Low | $22.2B 2026; measure (loan value vs revenue) not stated - context only | 2026-12-11 |
| STRIPE-US | Stripe pricing (US) | Stripe | https://stripe.com/pricing | 2026 | 2 | High | 2.9% + $0.30 per domestic card transaction | 2026-12-11 |
| HSUP-GVR | Hospital Supplies Market | Grand View Research | https://www.grandviewresearch.com/industry-analysis/hospital-supplies-market | 2025/2026 | 2 | Medium | $97.0B 2026; NA 40.8% (2025); hospitals 63.4% | 2026-12-11 |
| MSUP-MNM | Medical Supplies Market | MarketsandMarkets | https://www.marketsandmarkets.com/Market-Reports/medical-supplies-market-64344238.html | 2025/2026 | 2 | Medium | $194.76B 2026 | 2026-12-11 |
| PB2B-360 | Pharma B2B E-commerce Market | 360iResearch via GII | https://www.giiresearch.com/report/ires1978717-pharma-b2b-ecommerce-market-by-products.html | 2025/2026 | 3 | Low | $3.90B 2026; CAGR 13.21% | 2026-12-11 |
| ADS-FIERCE | 2026 forecast: pharma ad dollars shifting from TV (eMarketer data) | Fierce Pharma | https://www.fiercepharma.com/marketing/2026-forecast-pharma-ad-dollars-will-continue-shifting-away-traditional-tv | 2025/2026 | 2 | Medium | US healthcare & pharma digital ads $26.2B 2026; traditional $6.9B 2026 | 2026-12-11 |
| ADS-B2B-EMKT | Pharma's digital HCP investment rises | eMarketer | https://www.emarketer.com/content/pharma-s-digital-hcp-investment-rises-marketers-pair-ads-with-rep-outreach | 2026 | 2 | Medium | US healthcare & pharma B2B digital ads $2.63B 2026 | 2026-12-11 |
| PDM-BRI | Pharmaceutical Marketing Digital Platform Market | Business Research Insights | https://www.businessresearchinsights.com/market-reports/pharmaceutical-marketing-digital-platform-market-117512 | 2026 | 3 | Low | $9.45B 2026; North America >45%; Europe 30% (shares used as a proxy only) | 2026-12-11 |
| POC-EMKT | Pharma increases point-of-care spending (POCMA data) | eMarketer | https://www.emarketer.com/content/pharma-increases-point-of-care-spending-digital-formats-patient-trust-strengthen | 2025 | 2 | Medium | US point-of-care pharma marketing ~$1.2B 2025 (POCMA members; floor - not all report) | 2026-12-11 |
| RMN-MOR | Retail Media Networks Market | Mordor Intelligence | https://www.mordorintelligence.com/industry-reports/retail-media-networks-market | 2025/2026 | 2 | Medium | Global retail media $25.53B 2026; NA 36.62%; no health/pharmacy share - context only | 2026-12-11 |
| PK-PHARMA | Pharma sales hit record Rs 1.251 trillion (DRAP/industry data) | ProPakistani | https://propakistani.pk/2026/10/01/pharma-sales-hit-record-rs-1-251-trillion-yet-pakistanis-buy-fewer-medicines/ | FY26 | 3 | Medium | Pakistan retail pharma market Rs 1.251T (~$4.45B) FY26 | 2026-12-11 |
| KSA-PHARMA-OW | Saudi generics growth | Oliver Wyman | https://www.oliverwyman.com/our-expertise/insights/2026/aug/saudi-arabia-generic-pharmaceuticals-growth.html | 2024 | 2 | Medium | Saudi pharma market $14-16B (2024) | 2026-12-11 |
| ME-PHARMA-GVR | Middle East Pharmaceutical Market | Grand View Research | https://www.grandviewresearch.com/industry-analysis/middle-east-pharmaceutical-market-report | 2024 | 2 | Medium | ME $54.28B 2024; hospital pharmacies 53.98% of revenue (2024); Saudi 36.12% | 2026-12-11 |
| GHED-HP51 | WHO GHED: spending at pharmacies (HP.5.1) / medicines (HC.5.1) share of CHE | WHO | https://apps.who.int/nha/database | 2022-2024 | 1 | High | Country retail-pharmacy spend = CHE x HP.5.1 share (HC.5.1 where HP.5.1 missing). Retail value, includes pharmacy margin | 2026-12-11 |
| SW-ARTW | Top 10 Healthcare Software Vendors and Market Forecast | Apps Run The World | https://www.appsruntheworld.com/top-10-healthcare-software-vendors-and-market-forecast/ | 2025 | 2 | Medium | Healthcare applications (provider) vendor product revenue $40.9B 2025; top 10 = 42.8% | 2026-12-11 |
| SW-TBRC | Medical Software Market Report 2026 | The Business Research Company via Research and Markets | https://www.researchandmarkets.com/report/global-healthcare-software-market | 2025/2026 | 3 | Low | Medical software $77.35B 2026 (incl. related goods/services) | 2026-12-11 |
| SAAS-MOR | Healthcare Software as a Service Market | Mordor Intelligence | https://www.mordorintelligence.com/industry-reports/healthcare-software-as-a-service-market | 2025/2026 | 2 | Medium | Healthcare SaaS $37.68B 2026; NA 54.88% | 2026-12-11 |
| MD-FBI | Medical Devices Market | Fortune Business Insights | https://www.fortunebusinessinsights.com/industry-reports/medical-devices-market-100085 | 2025/2026 | 2 | Medium | $604.99B 2026 incl. IVD (13.53%), dental, orthopedic, cardiovascular, imaging, surgical, wound care etc.; hospitals & ASCs 48.97%; US $210.45B, UK $20.04B, Europe $154.82B, GCC $8.31B (2025) | 2026-12-11 |
| IVD-MOR | In Vitro Diagnostic Market | Mordor Intelligence | https://www.mordorintelligence.com/industry-reports/in-vitro-diagnostics-market | 2026 | 2 | Medium | $113.08B 2026; reagents & kits 54.28% - cross-check of the IVD slice inside MD-FBI | 2026-12-11 |
| DENT-EQ-MOR | Dental Equipment Market | Mordor Intelligence | https://www.mordorintelligence.com/industry-reports/global-dental-equipment-market-industry | 2026 | 2 | Medium | $12.56B 2026 incl. consumables & implants - cross-check (inside MD-FBI dental devices) | 2026-12-11 |
| EU-2001-83 | Directive 2001/83/EC Art. 88 (ban on advertising prescription medicines to the public) | European Union | https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX:32001L0083 | 2001 | 1 | High | Rx advertising to the public prohibited in the EU; HCP advertising permitted | 2026-12-11 |

### A.4 Sources added 12 December 2026 (`UPD_Sources` sheet)

| ID | Title | Publisher | URL | Ref year | Tier | Confidence | Figures used (as stated on the page) | Accessed |
|---|---|---|---|---|---|---|---|---|
| SBP-APSR-FY26 | Annual Payment Systems Review FY26 | State Bank of Pakistan | https://www.sbp.org.pk/assets/document/publications/Annual-Payment-Systems-Review-FY26.pdf | FY26 (Jul 2025-Jun 2026) | 1 | High | Digital = 92% of retail payment volume (13,192.4m of 14,297.5m) and 38% of value (PKR 257.1T of 672.7T). "Digital" includes ATM/CDM transactions: 1,056m ATM transactions, PKR 18.4T. POS-based merchant payments 564m, PKR 3.1T; e-commerce card payments 65m, PKR 0.3T. No MDR stated in the part read. | 2026-12-12 |
| SBP-PR-FY26 | Press release: payment systems FY26 | State Bank of Pakistan | https://www.sbp.org.pk/assets/documents/press-release/PR-06-October-2026.pdf | FY26 | 1 | High | 92% of retail payment transactions digital; 13.2bn digital transactions; 14.3bn retail transactions worth PKR 673T. | 2026-12-12 |
| IPA-CASH | Why Pakistan's shopkeepers and customers keep choosing cash over digital payments | Innovations for Poverty Action | https://poverty-action.org/why-pakistans-shopkeepers-and-customers-keep-choosing-cash-over-digital-payments | 2024 / Apr 2026 | 2 | Medium | "In 2024, only 4.3 percent of individuals paid a merchant digitally." Cash remains the dominant method in small retail shops (Punjab sample of 1,192 merchants). | 2026-12-12 |
| DAWN-SBP-Q2FY26 | Digital channels account for 92pc of retail payments | Dawn (SBP Q2 FY26 data) | https://www.dawn.com/news/1983912 | Oct-Dec 2025 | 2 | Medium | POS and e-commerce card payments about 1.7m transactions a day; app-based payments 83% of digital volume. | 2026-12-12 |
| TRIB-SBP-Q2FY26 | Cash grip persists despite digital surge: SBP | Express Tribune (SBP Q2 FY26 data) | https://tribune.com.pk/story/2598527/cash-grip-persists-despite-digital-surge-sbp | Oct-Dec 2025 | 2 | Medium | 66.7m cards in circulation of which 3.1m credit cards; 95% of e-commerce account-based; "ATM withdrawals still dominating transaction values". | 2026-12-12 |
| PBS-NHA-2122 | National Health Accounts Pakistan 2021-22 | Pakistan Bureau of Statistics | https://www.pbs.gov.pk/wp-content/uploads/2020/07/NHA-Pakistan-2021-22.pdf | FY2021-22 | 1 | High | Total health expenditure Rs 1,962bn; CHE per capita Rs 8,526 (US$48.05); private sector ~52.6% of spending, of which 89% out of pocket (implies OOP ~47% of total). | 2026-12-12 |
| DAWN-OOP-2024 | OOP health expenditures (op-ed citing PBS OOPHE survey 2021-22) | Dawn | https://www.dawn.com/news/1872505 | FY2021-22 | 2 | Medium | OOP over Rs 983bn (Rs 4,334 per capita); medicines 50.63%, doctor fees 12.93%, lab tests 8.22% of OOP. | 2026-12-12 |
| APP-PES-2026 | Health sector spending rises 1.9% to Rs 942.2 billion (Economic Survey 2025-26) | Associated Press of Pakistan | https://www.app.com.pk/national/health-sector-spending-rises-1-9-to-rs-942-2-billion-economic-survey/ | FY2025 | 2 | Medium | Public health expenditure Rs 942.2bn FY2025 vs Rs 924.9bn FY2024 (+1.9%). Survey PDF itself could not be fetched. | 2026-12-12 |
| CMS-NHE | National Health Expenditure Fact Sheet | US Centers for Medicare & Medicaid Services | https://www.cms.gov/data-research/statistics-trends-and-reports/national-health-expenditure-data/nhe-fact-sheet | 2024 | 1 | High | NHE $5.3T in 2024 ($15,474 per person, 18.0% of GDP); out-of-pocket $556.6B (11% of NHE). | 2026-12-12 |
| ONS-UKHA | UK Health Accounts: 2024 and 2025 | Office for National Statistics | https://www.ons.gov.uk/peoplepopulationandcommunity/healthandsocialcare/healthcaresystem/bulletins/ukhealthaccounts/2024and2025 | 2025 (provisional) | 1 | High | About GBP 345bn healthcare spend 2025; out-of-pocket 14.1% (GBP 49bn); government-financed 81%. | 2026-12-12 |
| EUROSTAT-HCE | Healthcare expenditure statistics | Eurostat | https://ec.europa.eu/eurostat/statistics-explained/SEPDF/cache/123242.pdf | 2023 | 1 | High | EU current healthcare expenditure EUR 1,720bn (10.0% of GDP); household out-of-pocket 14.9%. | 2026-12-12 |
| ALPEN-GCC | GCC Healthcare Industry Report 2025 (summary page) | Alpen Capital | https://alpencapital.com/report/gcc-healthcare-industry-report-2025/ | 2024E-2029F | 2 | Medium | GCC current health expenditure US$109.1bn (2024E) to US$159bn (2029F), CAGR 7.8%. | 2026-12-12 |
| DRAP-DPP-2018 | Drug Pricing Policy 2018 (as amended up to 30 Sep 2024) | Drug Regulatory Authority of Pakistan | https://dra.gov.pk/wp-content/uploads/2025/04/Drug-Pricing-Policy-2018.pdf | 2018, amended 2024 | 1 | High | Retailer discount "calculated at the rate of fifteen per cent on maximum retail price"; trade price = MRP minus retailer discount. No distributor/wholesale margin set. No provision on online sale or marketplaces. MRPs regulated for National Essential Medicines List. | 2026-12-12 |
| DRUGS-ACT-1976 | The Drugs Act, 1976 | Government of Pakistan (via DRAP) | https://www.dra.gov.pk/wp-content/uploads/2022/10/Drugs-Act-1976.pdf | 1976 (amended 2002) | 1 | High | s.23(1)(c): no one may "sell any drug except under ... a licence"; s.3(za): "sell" includes offer for sale and distribution; s.23 applies to acts by any person on another's behalf. No marketplace provision. | 2026-12-12 |
| DRAP-GDP-DRAFT | Good Distribution Practices for Pharmaceutical Products (draft for comments) | Drug Regulatory Authority of Pakistan | https://www.dra.gov.pk/wp-content/uploads/2022/05/Guidelines-on-Good-Distribution-Practices-for-Pharamceutical-Products-DRAP-GDP-28-May2020.pdf | draft, uploaded 28 May 2022 | 1 | Medium | Draft guidance only; defines "E-Commerce" but sets no operative online rules; distribution through MAHs and authorised distributors to licensed outlets. | 2026-12-12 |
| TRIB-MARGINS | Drug margins put under scrutiny | Express Tribune | https://tribune.com.pk/story/2626336/drug-margins-put-under-scrutiny | Aug 2026 | 2 | Low | Minister objected to dealer margins "up to 40%" on essential medicines; Health Secretary: no decision taken. Not a DRAP figure. | 2026-12-12 |
| BOL-DRAP-ONLINE | DRAP warns of strict action over unauthorized online drug promotion | BOL News | https://www.bolnews.com/health/drap-warns-of-strict-action-over-unauthorized-online-drug-promotion/ | Apr 2026 | 2 | Medium | DRAP notice of illegal online sale and advertisement of medicines; asked PTA to block sites; prior approval mandatory for pharma advertisements. | 2026-12-12 |
| CRV-CHURN | SaaS Churn Rate Benchmarks for Investors (2026) | CRV | https://crv.com/content/saas-churn-rate | Jun 2026 | 2 | Medium | "Monthly logo churn in the $500 to $5,000 ACV band runs around 4.1 percent, annualizing to roughly 39 percent." Seed stage: 3-5% monthly. | 2026-12-12 |
| FOUNDAMENTAL-B2B | Foundamental's B2B commerce benchmarks | Foundamental | https://www.foundamental.com/perspectives/foundamentals-b2b-commerce-benchmarks | Jul 2026 | 3 | Low | Context only: commodity B2B marketplaces cited at ~3-6% contribution margin; no take-rate table. | 2026-12-12 |

## Appendix B. Every input value

Shares are fractions (0.452 = 45.2%). Money is in USD unless the description says otherwise. "ASSUMPTION", "PROXY" or "ILLUSTRATIVE" in the source column means it is not from a source.

### B.1 Core model inputs (`Market_Inputs` sheet)

| Name | Value | Source ID / status | What it is |
|---|---|---|---|
| HIS_MOR_2026 | 65,470,000,000 | HIS-MOR | HIS market 2026 (USD) |
| HIS_MOR_2025 | 61,460,000,000 | HIS-MOR | HIS market 2025 (USD) |
| HIS_MOR_2031 | 89,750,000,000 | HIS-MOR | HIS market 2031 forecast |
| HIS_MOR_SERV | 0.453 | HIS-MOR | Services share of HIS (2025) |
| HIS_MOR_NA | 0.416 | HIS-MOR | North America share (2025) |
| HIS_GVR_2026 | 57,800,000,000 | HIS-GVR | HIS market 2026 |
| HIS_GVR_SW | 0.45 | HIS-GVR | Software share of HIS (2025, applied to 2026) |
| EHR_GVR_2026 | 37,500,000,000 | EHR-GVR | EHR market 2026 |
| EHR_GVR_ACUTE | 0.452 | EHR-GVR | Acute share of EHR (2026) |
| EHR_GVR_PROFSERV | 0.329 | EHR-GVR | Professional-services share of EHR business model (from page summary) |
| EHR_GVR_NA | 0.427 | EHR-GVR | North America share (2026) |
| PMS_MOR_2026 | 13,810,000,000 | PMS-MOR | Practice management market 2026 |
| PMS_MOR_SW | 0.6985 | PMS-MOR | Software share (2025) |
| PMS_MOR_HOSP | 0.4078 | PMS-MOR | Hospital end-user share (2025) |
| PMS_MOR_INTEG | 0.6188 | PMS-MOR | Integrated suites share (2025) |
| PMS_MOR_NA | 0.4196 | PMS-MOR | North America share (2025) |
| DENT_MOR_2026 | 2,620,000,000 | DENT-MOR | Dental PMS market 2026 |
| DENT_MOR_CLINIC | 0.8513 | DENT-MOR | Dental clinics end-user share (2025) |
| DENT_MOR_NA | 0.4513 | DENT-MOR | North America share (2025) |
| LIS_MOR_2026 | 2,650,000,000 | LIS-MOR | LIS market 2026 |
| LIS_MOR_SERV | 0.6005 | LIS-MOR | Services share (2025) |
| LIS_MOR_HOSP | 0.5487 | LIS-MOR | Hospitals & clinics end-user share (2025) |
| LIS_MOR_NA | 0.4357 | LIS-MOR | North America share (2025) |
| PHINV_GVR_2026 | 7,700,000,000 | PHINV-GVR | Pharmacy inventory software + cabinets 2026 |
| PHINV_GVR_CAB | 0.7692 | PHINV-GVR | Cabinets share (2024, applied to 2026) |
| PHSW_GMR_2025 | 8,100,000,000 | PHSW-GMR | Pharmacy software market 2025 (software + services) |
| PHSW_GMR_SW | 0.635 | PHSW-GMR | Software share 2025 |
| PHARM_MOR_2026 | 116,450,000,000 | PHARM-MOR | REJECTED: Mordor pharmacy management system 2026 (kept for audit) |
| RCM_MOR_2026 | 95,220,000,000 | RCM-MOR | RCM market 2026 (software + services) |
| RCM_MOR_SERV | 0.773 | RCM-MOR | Services share (2025) |
| RCM_MOR_HOSP | 0.654 | RCM-MOR | Hospital share (2025) |
| RCM_MOR_NA | 0.472 | RCM-MOR | North America share (2025) |
| RCM_GVR_INTEG | 0.713 | RCM-GVR | Integrated (with EHR/PM) type share (2026) |
| INTEROP_MOR_2026 | 5,610,000,000 | INTEROP-MOR | Interoperability solutions 2026 |
| INTEROP_MOR_SW | 0.4602 | INTEROP-MOR | Software share (2025) |
| AIDOC_MOR_2026 | 1,150,000,000 | AIDOC-MOR | AI clinical documentation 2026 |
| AICONV_GVR_2026 | 839,800,000 | AICONV-GVR | AI clinical conversations 2026 |
| AICONV_GVR_SW | 0.768 | AICONV-GVR | Software share (2025) |
| PE_MOR_2026 | 32,590,000,000 | PE-MOR | Patient engagement 2026 |
| PE_MOR_SW | 0.5574 | PE-MOR | Software share (2025) |
| PE_MOR_PROV | 0.5328 | PE-MOR | Provider end-user share (2025) |
| PE_MOR_POPH | 0.2812 | PE-MOR | Population-health application share (2025) |
| PE_GVR_2026 | 33,800,000,000 | PE-GVR | Patient engagement 2026 (GVR) |
| PE_GVR_AI | 0.269 | PE-GVR | AI-driven engagement type share (2025) |
| CDSS_FBI_2026 | 4,450,000,000 | CDSS-FBI | CDSS market 2026 |
| CDSS_FBI_SW | 0.608 | CDSS-FBI | Software share |
| ERP_MOR_2026 | 6,600,000,000 | ERP-MOR | Healthcare ERP 2026 |
| ERP_MOR_SW | 0.61 | ERP-MOR | Software licence share (2025) |
| ERP_GVR_2026 | 9,000,000,000 | ERP-GVR | Healthcare ERP 2026 (GVR) |
| RWE_MOR_2026 | 2,840,000,000 | RWE-MOR | RWE solutions 2026 |
| RWE_MOR_SERV | 0.543 | RWE-MOR | Services share (2025) |
| RWE_GMI_2026 | 3,100,000,000 | RWE-GMI | RWE solutions 2026 (GMI) |
| ADS_US_2026 | 26,200,000,000 | ADS-EMKT | US healthcare & pharma digital ad spend 2026 (forecast) |
| ADSB2B_US_2026 | 2,630,000,000 | ADSB2B-EMKT | US pharma B2B digital ad spend 2026 |
| CLAIM_MOR_2026 | 32,170,000,000 | CLAIM-MOR | Claims management 2026 (context; not added) |
| EPIC_REV_2024 | 5,700,000,000 | EPIC-BECKERS | Epic revenue 2024 (vendor floor check) |
| WAY_REV_2025 | 1,099,300,000 | WAY-PR | Waystar revenue FY2025 |
| VRDM_REV_2025 | 586,500,000 | VRDM-PR | Veradigm revenue FY2025 (midpoint of prelim. range) |

### B.2 Coding, claims and denials inputs (`RC_Inputs` sheet)

| Name | Value | Source ID / status | What it is |
|---|---|---|---|
| RCM_2026 | 95,220,000,000 | RCM-MOR | Global RCM market 2026 (software+services) |
| RCM_SERV | 0.773 | RCM-MOR | Services share 2025 |
| RCM_CDM | 0.334 | RCM-MOR | Claims & denial management share of RCM revenue 2025 |
| RCM_HOSP | 0.654 | RCM-MOR | Hospital share of RCM revenue 2025 |
| CODE_2026 | 27,150,000,000 | CODE-MOR | Medical coding market 2026 |
| CODE_OUT | 0.6032 | CODE-MOR | Outsourced share 2025 (page also prints 59.71%) |
| CODE_HOSP | 0.4012 | CODE-MOR | Hospital end-user share 2025 |
| AICODE_MOR | 3,380,000,000 | AICODE-MOR | AI in medical coding 2026 |
| AICODE_OUT | 0.726 | AICODE-MOR | Outsourced share 2025 |
| CAC_2025 | 6,360,000,000 | CAC-MOR | Computer-assisted coding 2025 (stale page) |
| CLAIM_2026 | 32,170,000,000 | CLAIM-MOR | Claims management 2026 (provider+payer) |
| CLAIM_SW | 0.6265 | CLAIM-MOR | Software share 2025 |
| DEN_2026 | 1,490,000,000 | DEN-FBI | Denials management software 2026 |
| SH_US | 0.5648 | DEN-FBI | US share of denials software 2026 |
| SH_UK | 0.0286 | DEN-FBI | UK share |
| SH_EUROPE | 0.187919 | DEN-FBI | Europe share ($0.28B / $1.49B, 2026) |
| SH_GCC | 0.0134 | DEN-FBI | GCC share |
| CHE_US | 0.4516 | GHED | US share of world health spending |
| CHE_UK | 0.0367 | GHED | UK share |
| CHE_EU | 0.1778 | GHED | EU-27 share |
| CHE_GCC | 0.0103 | GHED | GCC six share |
| US_CLAIMS | 3,000,000,000 | PREMIER-FH | US medical claims per year (CAQH 2020 figure via Premier) |
| US_DENRATE | 0.15 | PREMIER-TT | Initial denial rate, private payers |
| US_DENCOST | 43.84 | PREMIER-TT | Average cost to fight one denial |
| US_DENCOST_HI | 57 | PREMIER-FH | 2023: ~$57 admin cost per contested claim |
| US_CODERS | 200,700 | BLS-OOH | Medical records specialists 2025 |
| US_CODER_PAY | 51,140 | BLS-OOH | Median annual pay 2025 (wages only, no benefits) |
| CLR_FEE | 0.25 | CHARM | Clearinghouse fee per transaction (public list price) |
| GCC_CLAIMS_KSA | 102,000,000 | KEN-GCC | Saudi claims 2025 (modelled, Tier 3) |
| GCC_CLAIMS_UAE | 75,000,000 | KEN-GCC | UAE claims 2025 (modelled; Dubai alone 49.6M official) |
| GCC_CLAIMS_OTH | 32,000,000 | KEN-GCC | Qatar+Oman+Bahrain claims (modelled; Kuwait not covered) |
| GCC_COST_CLAIM | 2.382 | KEN-GCC | Admin spend per claim, software+services (modelled) |
| GCC_SW | 0.17 | KEN-GCC | Software share of GCC claims-management spend (modelled) |
| DXB_CLAIMS | 49,600,000 | DHA-2026 | Dubai claims 2025 (official) |
| DXB_PROV | 3,936 | DHA-2026 | Dubai network providers |
| UK_FCE | 22,600,000 | NHS-HES | England finished consultant episodes 2024-25 |
| PRIV_US | 0.4692 | GHED | US private share of health spending |
| PRIV_UK | 0.1827 | GHED | UK private share |
| PRIV_EU | 0.2515 | GHED | EU-27 private share |
| PRIV_GCC | 0.2785 | GHED | GCC private share (CHE-weighted, main workbook SAM) |

### B.3 Payments, procurement and advertising inputs (`GAP_Inputs` sheet)

| Name | Value | Source ID / status | What it is |
|---|---|---|---|
| PAY_FIN | 13,750,000,000 | FIN-MOR | Healthcare fintech net revenue 2026 |
| PAY_FIN_SH | 0.52 | FIN-MOR | Payments share (2027 share applied to 2026) |
| PAY_GVR | 24,500,000,000 | PAY-GVR | Healthcare digital payment revenue 2026 |
| FEE | 0.029 | STRIPE-US | Card fee rate (percentage part; Stripe UAE also 2.9%) |
| CARD_LO | 0.5 | ASSUMPTION (scenario bound) | Share of patient out-of-pocket paid by card/digital - low |
| CARD_BASE | 0.75 | ASSUMPTION (scenario bound) | base |
| CARD_HI | 1 | ASSUMPTION (scenario bound) | high = every OOP payment by card |
| HSUP | 97,000,000,000 | HSUP-GVR | Hospital supplies 2026 (goods value, not revenue) |
| HSUP_NA | 0.408 | HSUP-GVR | North America share 2025 |
| MSUP | 194,760,000,000 | MSUP-MNM | Medical supplies 2026 (goods value) |
| PB2B | 3,900,000,000 | PB2B-360 | Pharma B2B e-commerce 2026 |
| PH_US | 466,967,781,129 | GHED-HP51 | US retail pharmacy spend (CHE x HP.5.1) |
| PH_UK | 37,089,890,240 | GHED-HP51 | UK medicines spend (CHE x HC.5.1; HP.5.1 missing) |
| PH_EU | 257,235,625,008 | GHED-HP51 | EU-27 sum (HP.5.1, else HC.5.1; missing: none) |
| PH_PK | 4,450,000,000 | PK-PHARMA | Pakistan retail pharma FY26 |
| PH_KSA | 15,000,000,000 | KSA-PHARMA-OW | Saudi pharma market midpoint of $14-16B (2024) |
| ME_HOSP | 0.5398 | ME-PHARMA-GVR | Hospital-pharmacy share of ME pharma (2024) |
| CHE_KSA | 0.00573972 | GHED | Saudi share of world CHE |
| MD_2026 | 604,990,000,000 | MD-FBI | Medical devices, equipment, instruments, IVD, dental 2026 |
| MD_US | 210,450,000,000 | MD-FBI | US 2026 |
| MD_UK | 20,040,000,000 | MD-FBI | UK 2026 |
| MD_EUROPE | 154,820,000,000 | MD-FBI | Europe 2026 (incl. UK and non-EU Europe) |
| MD_GCC | 8,310,000,000 | MD-FBI | GCC 2025 |
| POC_US | 1,200,000,000 | POC-EMKT | US point-of-care pharma marketing 2025 |
| MKT_ADOPT | 0.1 | ASSUMPTION (illustrative) | Share of purchasing on the Wumi marketplace (base) |
| MKT_FEE | 0.02 | ASSUMPTION (illustrative Wumi price) | Transaction fee on marketplace GMV (base) |
| MKT_ADS | 0.01 | ASSUMPTION (illustrative Wumi price) | Supplier promotion revenue as % of marketplace GMV (base) |
| SW_ARTW | 40,900,000,000 | SW-ARTW | Provider healthcare applications 2025 |
| SW_TBRC | 77,350,000,000 | SW-TBRC | Medical software 2026 |
| SW_SAAS | 37,680,000,000 | SAAS-MOR | Healthcare SaaS 2026 |
| ADS_US_DIG | 26,200,000,000 | ADS-FIERCE | US healthcare & pharma digital ad spend 2026 |
| ADS_US_TRAD | 6,900,000,000 | ADS-FIERCE | US traditional 2026 |
| ADS_US_HCP | 2,630,000,000 | ADS-B2B-EMKT | US B2B (clinician-facing) digital 2026 |
| PDM_NA | 0.45 | PDM-BRI | NA share of pharma digital marketing platforms (proxy) |
| PDM_EU | 0.3 | PDM-BRI | Europe share (proxy) |
| CHE_US | 0.451554 | GHED | US share of world CHE |
| CHE_UK | 0.036681 | GHED | UK |
| CHE_EU | 0.177838 | GHED | EU-27 |
| CHE_GCC | 0.0102671 | GHED | GCC six |
| CHE_PK | 0.000817751 | GHED | Pakistan |
| CHE_USCA | 0.474993 | GHED | US+Canada share |

### B.5 Inputs added 12 December 2026 (`UPD_Inputs` sheet)

| Name | Value | Source / status | What it is |
|---|---|---|---|
| PK_CARD_LO | 0.05 | ASSUMPTION bounded by SBP-APSR-FY26 and IPA-CASH | Share of Pakistan OOP health spend paid by card - low |
| PK_CARD_BASE | 0.075 | ASSUMPTION bounded by SBP-APSR-FY26 and IPA-CASH | base |
| PK_CARD_HI | 0.1 | ASSUMPTION bounded by SBP-APSR-FY26 and IPA-CASH | high |
| PK_POS_CARD_PKR | 3100000000000 | SBP-APSR-FY26 | All POS card payments in Pakistan FY26, PKR (whole economy) |
| DRAP_RET_DISC | 0.15 | DRAP-DPP-2018 | Retailer discount = 15% of MRP (pharmacy buys at MRP x 85%) |
| US_OOP_CMS | 556600000000 | CMS-NHE | US out-of-pocket 2024 (cross-check of WHO GHED value) |
| CHURN_SMB_BENCH | 0.39 | CRV-CHURN | Annual SMB logo churn benchmark ($500-5,000 ACV) |

SOM_v2 inputs (ACV, churn, first-year churn, new customers by year, for every line and case) are typed in `SOM_v2` columns D–K and printed in C.22 through the formulas that use them.

### B.4 Exchange rates (`FX` sheet)

| Name | Value | Source ID / status | What it is |
|---|---|---|---|
| PKR | 276.276 | FX-SBP | Mid of SBP weighted average customer buy/sell, 3 Dec 2026 |
| GBP | 0.745006 | FX-ECB | Cross via ECB EUR reference rates, 10 Nov 2026 |
| EUR | 0.891742 | FX-ECB | ECB reference, 10 Nov 2026 |
| INR | 93.9286 | FX-ECB | Cross via ECB EUR reference rates, 10 Nov 2026 |
| SAR | 3.75 | FX-PEG | Official peg |
| AED | 3.6725 | FX-PEG | Official peg |
| USD | 1 | - | - |

## Appendix C. Calculation trace, cell by cell

Every formula cell in the calculation sheets. `Formula` shows the Excel formula with input cells replaced by input names; references to other calculation cells show the cell and its value in brackets. Labels come from the row's first column and the column header.

### C.1 `Headline` (25 formulas)

> **12 Dec 2026:** Headline rows 5–15 and 18 were rewired on 12 Dec 2026; this table shows the 11 Dec state. Current formulas: C.23.

| Cell | Row | Column | Formula | Value |
|---|---|---|---|---|
| B2 | Global TAM - core provider software (N01-N11), top-down | Conservative | `TAM_TopDown!E19[$52.22B]` | $52.22B |
| C2 | Global TAM - core provider software (N01-N11), top-down | Base | `TAM_TopDown!F19[$79.37B]` | $79.37B |
| D2 | Global TAM - core provider software (N01-N11), top-down | High / Upside | `TAM_TopDown!G19[$119.79B]` | $119.79B |
| E2 | Global TAM - core provider software (N01-N11), top-down | Previous model (base) | `Original_Model!E45[$252.10B]` | $252.10B |
| B3 | Services layer (N12) - shown separately | Conservative | `TAM_TopDown!E20[$29.66B]` | $29.66B |
| C3 | Services layer (N12) - shown separately | Base | `TAM_TopDown!F20[$41.02B]` | $41.02B |
| D3 | Services layer (N12) - shown separately | High / Upside | `TAM_TopDown!G20[$114.62B]` | $114.62B |
| B4 | Ecosystem sized (RWE global + US-only advertising) - shown separately | Conservative | `TAM_TopDown!E22[$1.30B]` | $1.30B |
| C4 | Ecosystem sized (RWE global + US-only advertising) - shown separately | Base | `TAM_TopDown!F22[$5.47B]` | $5.47B |
| D4 | Ecosystem sized (RWE global + US-only advertising) - shown separately | High / Upside | `TAM_TopDown!G22[$29.30B]` | $29.30B |
| C5 | Initial SAM - Pakistan, current product, private sector | Base | `SAM!H13[$28.30M]` | $28.30M |
| C6 | Expansion SAM - GCC + Pakistan public sector | Base | `SAM!L13[$237.82M]` | $237.82M |
| C7 | Long-term SAM - US/UK/EU, SMB-type segments | Base | `SAM!N13[$21.65B]` | $21.65B |
| B8 | Year-1 SOM (ARR, illustrative pricing) | Conservative | `SOM!P24[10,650]` | 10,650 |
| C8 | Year-1 SOM (ARR, illustrative pricing) | Base | `SOM!P25[30,000]` | 30,000 |
| D8 | Year-1 SOM (ARR, illustrative pricing) | High / Upside | `SOM!P26[96,000]` | 96,000 |
| B9 | Year-3 SOM (ARR, illustrative pricing) | Conservative | `SOM!Q24[84,920]` | 84,920 |
| C9 | Year-3 SOM (ARR, illustrative pricing) | Base | `SOM!Q25[412,278]` | 412,278 |
| D9 | Year-3 SOM (ARR, illustrative pricing) | High / Upside | `SOM!Q26[$1.50M]` | $1.50M |
| B10 | Year-5 SOM (ARR, illustrative pricing) | Conservative | `SOM!R24[357,410]` | 357,410 |
| C10 | Year-5 SOM (ARR, illustrative pricing) | Base | `SOM!R25[$1.78M]` | $1.78M |
| D10 | Year-5 SOM (ARR, illustrative pricing) | High / Upside | `SOM!R26[$6.45M]` | $6.45M |
| C11 | Pakistan core TAM (base, top-down allocation) | Base | `SAM!G13[$64.90M]` | $64.90M |
| C12 | GCC six-country core TAM (base) | Base | `SAM!I13[$814.85M]` | $814.85M |
| C13 | United States core TAM (base) | Base | `Geo_Bridge!Q9[$35.84B]` | $35.84B |

### C.2 `TAM_TopDown` (57 formulas)

| Cell | Row | Column | Formula | Value |
|---|---|---|---|---|
| E2 | N01 · Hospital clinical & administrative software (HIS incl. inpatient | Conservative USD | `EHR_GVR_2026*EHR_GVR_ACUTE` | $16.95B |
| F2 | N01 · Hospital clinical & administrative software (HIS incl. inpatient | Base USD | `HIS_GVR_2026*HIS_GVR_SW` | $26.01B |
| G2 | N01 · Hospital clinical & administrative software (HIS incl. inpatient | High USD | `HIS_MOR_2026*(1-HIS_MOR_SERV)` | $35.81B |
| E3 | N02 · Ambulatory EHR + practice management (incl. booking) | Conservative USD | `EHR_GVR_2026*(1-EHR_GVR_ACUTE)*(1-EHR_GVR_PROFSERV)` | $13.79B |
| F3 | N02 · Ambulatory EHR + practice management (incl. booking) | Base USD | `EHR_GVR_2026*(1-EHR_GVR_ACUTE)*(1-EHR_GVR_PROFSERV)+PMS_MOR_2026*PMS_MOR_SW*(1-PMS_MOR_HOSP)*(1-PMS_MOR_INTEG)` | $15.97B |
| G3 | N02 · Ambulatory EHR + practice management (incl. booking) | High USD | `EHR_GVR_2026*(1-EHR_GVR_ACUTE)*(1-EHR_GVR_PROFSERV)+PMS_MOR_2026*PMS_MOR_SW*(1-PMS_MOR_HOSP)` | $19.50B |
| E4 | N03 · Dental practice software | Conservative USD | `DENT_MOR_2026*DENT_MOR_CLINIC` | $2.23B |
| F4 | N03 · Dental practice software | Base USD | `DENT_MOR_2026*DENT_MOR_CLINIC` | $2.23B |
| G4 | N03 · Dental practice software | High USD | `DENT_MOR_2026` | $2.62B |
| E5 | N04 · Clinical laboratory information systems (software) | Conservative USD | `LIS_MOR_2026*(1-LIS_MOR_SERV)*(1-LIS_MOR_HOSP)` | $477.78M |
| F5 | N04 · Clinical laboratory information systems (software) | Base USD | `LIS_MOR_2026*(1-LIS_MOR_SERV)` | $1.06B |
| G5 | N04 · Clinical laboratory information systems (software) | High USD | `LIS_MOR_2026` | $2.65B |
| E6 | N05 · Pharmacy management software | Conservative USD | `PHINV_GVR_2026*(1-PHINV_GVR_CAB)` | $1.78B |
| F6 | N05 · Pharmacy management software | Base USD | `PHSW_GMR_2025*PHSW_GMR_SW` | $5.14B |
| G6 | N05 · Pharmacy management software | High USD | `PHINV_GVR_2026` | $7.70B |
| E7 | N06 · Interoperability / data-exchange software | Conservative USD | `0` | 0 |
| F7 | N06 · Interoperability / data-exchange software | Base USD | `INTEROP_MOR_2026*INTEROP_MOR_SW` | $2.58B |
| G7 | N06 · Interoperability / data-exchange software | High USD | `INTEROP_MOR_2026` | $5.61B |
| E8 | N07 · Revenue-cycle, billing & claims software | Conservative USD | `RCM_MOR_2026*(1-RCM_MOR_SERV)*(1-RCM_MOR_HOSP)` | $7.48B |
| F8 | N07 · Revenue-cycle, billing & claims software | Base USD | `RCM_MOR_2026*(1-RCM_MOR_SERV)*((1-RCM_MOR_HOSP)+RCM_MOR_HOSP*(1-RCM_GVR_INTEG))` | $11.54B |
| G8 | N07 · Revenue-cycle, billing & claims software | High USD | `RCM_MOR_2026*(1-RCM_MOR_SERV)` | $21.61B |
| E9 | N08 · Clinical AI documentation (medical + dental scribe) | Conservative USD | `AICONV_GVR_2026*AICONV_GVR_SW` | $644.97M |
| F9 | N08 · Clinical AI documentation (medical + dental scribe) | Base USD | `AIDOC_MOR_2026` | $1.15B |
| G9 | N08 · Clinical AI documentation (medical + dental scribe) | High USD | `AIDOC_MOR_2026` | $1.15B |
| E10 | N09 · Patient engagement, communication & navigation software | Conservative USD | `PE_GVR_2026*PE_GVR_AI*PE_MOR_PROV` | $4.84B |
| F10 | N09 · Patient engagement, communication & navigation software | Base USD | `PE_MOR_2026*PE_MOR_SW*PE_MOR_PROV*(1-PE_MOR_POPH)` | $6.96B |
| G10 | N09 · Patient engagement, communication & navigation software | High USD | `PE_MOR_2026*PE_MOR_SW*PE_MOR_PROV` | $9.68B |
| E11 | N10 · Clinical decision support & evidence | Conservative USD | `0` | 0 |
| F11 | N10 · Clinical decision support & evidence | Base USD | `CDSS_FBI_2026*CDSS_FBI_SW` | $2.71B |
| G11 | N10 · Clinical decision support & evidence | High USD | `CDSS_FBI_2026` | $4.45B |
| E12 | N11 · Healthcare ERP, inventory & supply-chain software | Conservative USD | `ERP_MOR_2026*ERP_MOR_SW` | $4.03B |
| F12 | N11 · Healthcare ERP, inventory & supply-chain software | Base USD | `ERP_MOR_2026*ERP_MOR_SW` | $4.03B |
| G12 | N11 · Healthcare ERP, inventory & supply-chain software | High USD | `ERP_GVR_2026` | $9.00B |
| E13 | N12 · Implementation, integration & support services | Conservative USD | `HIS_MOR_2026*HIS_MOR_SERV` | $29.66B |
| F13 | N12 · Implementation, integration & support services | Base USD | `HIS_MOR_2026*HIS_MOR_SERV+LIS_MOR_2026*LIS_MOR_SERV+PMS_MOR_2026*(1-PMS_MOR_SW)+ERP_MOR_2026*(1-ERP_MOR_SW)+INTEROP_MOR_2026*(1-INTEROP_MOR_SW)` | $41.02B |
| G13 | N12 · Implementation, integration & support services | High USD | `HIS_MOR_2026*HIS_MOR_SERV+LIS_MOR_2026*LIS_MOR_SERV+PMS_MOR_2026*(1-PMS_MOR_SW)+ERP_MOR_2026*(1-ERP_MOR_SW)+INTEROP_MOR_2026*(1-INTEROP_MOR_SW)+RCM_MOR_2026*RCM_MOR_SERV` | $114.62B |
| E16 | N15 · Healthcare & pharma advertising and sponsored discovery | Conservative USD | `0` | 0 |
| F16 | N15 · Healthcare & pharma advertising and sponsored discovery | Base USD | `ADSB2B_US_2026` | $2.63B |
| G16 | N15 · Healthcare & pharma advertising and sponsored discovery | High USD | `ADS_US_2026` | $26.20B |
| E17 | N16 · Real-world evidence & research | Conservative USD | `RWE_MOR_2026*(1-RWE_MOR_SERV)` | $1.30B |
| F17 | N16 · Real-world evidence & research | Base USD | `RWE_MOR_2026` | $2.84B |
| G17 | N16 · Real-world evidence & research | High USD | `RWE_GMI_2026` | $3.10B |
| E19 | CORE PROVIDER SOFTWARE TAM (N01-N11) - headline | Conservative USD | `SUM(E2:E12)` | $52.22B |
| F19 | CORE PROVIDER SOFTWARE TAM (N01-N11) - headline | Base USD | `SUM(F2:F12)` | $79.37B |
| G19 | CORE PROVIDER SOFTWARE TAM (N01-N11) - headline | High USD | `SUM(G2:G12)` | $119.79B |
| E20 | Services layer (N12) - not in headline | Conservative USD | `E13[$29.66B]` | $29.66B |
| F20 | Services layer (N12) - not in headline | Base USD | `F13[$41.02B]` | $41.02B |
| G20 | Services layer (N12) - not in headline | High USD | `G13[$114.62B]` | $114.62B |
| E21 | Core software + services | Conservative USD | `E19[$52.22B]+E20[$29.66B]` | $81.88B |
| F21 | Core software + services | Base USD | `F19[$79.37B]+F20[$41.02B]` | $120.38B |
| G21 | Core software + services | High USD | `G19[$119.79B]+G20[$114.62B]` | $234.41B |
| E22 | Ecosystem sized (N15 US-only + N16 global) - not in headline | Conservative USD | `E16[0]+E17[$1.30B]` | $1.30B |
| F22 | Ecosystem sized (N15 US-only + N16 global) - not in headline | Base USD | `F16[$2.63B]+F17[$2.84B]` | $5.47B |
| G22 | Ecosystem sized (N15 US-only + N16 global) - not in headline | High USD | `G16[$26.20B]+G17[$3.10B]` | $29.30B |
| F25 | Vendor-revenue floor check (Tier 1/2): Epic 2024 + Waystar FY2025 + Ve | Base USD | `EPIC_REV_2024+WAY_REV_2025+VRDM_REV_2025` | $7.39B |
| F26 | Floor as share of base core TAM (three vendors only) | Base USD | `F25[$7.39B]/F19[$79.37B]` | 0.09306 |
| F27 | REJECTED input kept for audit: Mordor pharmacy management system 2026  | Base USD | `PHARM_MOR_2026/HIS_MOR_2026` | 1.779 |

### C.3 `Geo_Bridge` (330 formulas)

| Cell | Row | Column | Formula | Value |
|---|---|---|---|---|
| B2 | Pakistan | CHE USD | `SUMIF(Countries!C2:C238,A2[Pakistan],Countries!E2:E238)` | $9.13B |
| C2 | Pakistan | Share of world CHE | `B2[$9.13B]/Countries!E240[$11,161.29B]` | 0.0008178 |
| D2 | Pakistan | Private share (CHE-weighted) | `IFERROR(SUMIF(Countries!C2:C238,A2[Pakistan],Countries!L2:L238)/B2[$9.13B],0)` | 0.6033 |
| E2 | Pakistan | N01 base | `C2[0.0008178]*TAM_TopDown!F2[$26.01B]` | $21.27M |
| F2 | Pakistan | N02 base | `C2[0.0008178]*TAM_TopDown!F3[$15.97B]` | $13.06M |
| G2 | Pakistan | N03 base | `C2[0.0008178]*TAM_TopDown!F4[$2.23B]` | $1.82M |
| H2 | Pakistan | N04 base | `C2[0.0008178]*TAM_TopDown!F5[$1.06B]` | 865,733 |
| I2 | Pakistan | N05 base | `C2[0.0008178]*TAM_TopDown!F6[$5.14B]` | $4.21M |
| J2 | Pakistan | N06 base | `C2[0.0008178]*TAM_TopDown!F7[$2.58B]` | $2.11M |
| K2 | Pakistan | N07 base | `C2[0.0008178]*TAM_TopDown!F8[$11.54B]` | $9.43M |
| L2 | Pakistan | N08 base | `C2[0.0008178]*TAM_TopDown!F9[$1.15B]` | 940,414 |
| M2 | Pakistan | N09 base | `C2[0.0008178]*TAM_TopDown!F10[$6.96B]` | $5.69M |
| N2 | Pakistan | N10 base | `C2[0.0008178]*TAM_TopDown!F11[$2.71B]` | $2.21M |
| O2 | Pakistan | N11 base | `C2[0.0008178]*TAM_TopDown!F12[$4.03B]` | $3.29M |
| P2 | Pakistan | Core TAM cons | `C2[0.0008178]*TAM_TopDown!E19[$52.22B]` | $42.70M |
| Q2 | Pakistan | Core TAM base | `C2[0.0008178]*TAM_TopDown!F19[$79.37B]` | $64.90M |
| R2 | Pakistan | Core TAM high | `C2[0.0008178]*TAM_TopDown!G19[$119.79B]` | $97.96M |
| S2 | Pakistan | Services N12 base | `C2[0.0008178]*TAM_TopDown!F13[$41.02B]` | $33.54M |
| B3 | Saudi Arabia | CHE USD | `SUMIF(Countries!C2:C238,A3[Saudi Arabia],Countries!E2:E238)` | $64.06B |
| C3 | Saudi Arabia | Share of world CHE | `B3[$64.06B]/Countries!E240[$11,161.29B]` | 0.00574 |
| D3 | Saudi Arabia | Private share (CHE-weighted) | `IFERROR(SUMIF(Countries!C2:C238,A3[Saudi Arabia],Countries!L2:L238)/B3[$64.06B],0)` | 0.2973 |
| E3 | Saudi Arabia | N01 base | `C3[0.00574]*TAM_TopDown!F2[$26.01B]` | $149.29M |
| F3 | Saudi Arabia | N02 base | `C3[0.00574]*TAM_TopDown!F3[$15.97B]` | $91.64M |
| G3 | Saudi Arabia | N03 base | `C3[0.00574]*TAM_TopDown!F4[$2.23B]` | $12.80M |
| H3 | Saudi Arabia | N04 base | `C3[0.00574]*TAM_TopDown!F5[$1.06B]` | $6.08M |
| I3 | Saudi Arabia | N05 base | `C3[0.00574]*TAM_TopDown!F6[$5.14B]` | $29.52M |
| J3 | Saudi Arabia | N06 base | `C3[0.00574]*TAM_TopDown!F7[$2.58B]` | $14.82M |
| K3 | Saudi Arabia | N07 base | `C3[0.00574]*TAM_TopDown!F8[$11.54B]` | $66.21M |
| L3 | Saudi Arabia | N08 base | `C3[0.00574]*TAM_TopDown!F9[$1.15B]` | $6.60M |
| M3 | Saudi Arabia | N09 base | `C3[0.00574]*TAM_TopDown!F10[$6.96B]` | $39.93M |
| N3 | Saudi Arabia | N10 base | `C3[0.00574]*TAM_TopDown!F11[$2.71B]` | $15.53M |
| O3 | Saudi Arabia | N11 base | `C3[0.00574]*TAM_TopDown!F12[$4.03B]` | $23.11M |
| P3 | Saudi Arabia | Core TAM cons | `C3[0.00574]*TAM_TopDown!E19[$52.22B]` | $299.72M |
| Q3 | Saudi Arabia | Core TAM base | `C3[0.00574]*TAM_TopDown!F19[$79.37B]` | $455.54M |
| R3 | Saudi Arabia | Core TAM high | `C3[0.00574]*TAM_TopDown!G19[$119.79B]` | $687.55M |
| S3 | Saudi Arabia | Services N12 base | `C3[0.00574]*TAM_TopDown!F13[$41.02B]` | $235.42M |
| B4 | UAE | CHE USD | `SUMIF(Countries!C2:C238,A4[UAE],Countries!E2:E238)` | $32.01B |
| C4 | UAE | Share of world CHE | `B4[$32.01B]/Countries!E240[$11,161.29B]` | 0.002868 |
| D4 | UAE | Private share (CHE-weighted) | `IFERROR(SUMIF(Countries!C2:C238,A4[UAE],Countries!L2:L238)/B4[$32.01B],0)` | 0.2943 |
| E4 | UAE | N01 base | `C4[0.002868]*TAM_TopDown!F2[$26.01B]` | $74.59M |
| F4 | UAE | N02 base | `C4[0.002868]*TAM_TopDown!F3[$15.97B]` | $45.79M |
| G4 | UAE | N03 base | `C4[0.002868]*TAM_TopDown!F4[$2.23B]` | $6.40M |
| H4 | UAE | N04 base | `C4[0.002868]*TAM_TopDown!F5[$1.06B]` | $3.04M |
| I4 | UAE | N05 base | `C4[0.002868]*TAM_TopDown!F6[$5.14B]` | $14.75M |
| J4 | UAE | N06 base | `C4[0.002868]*TAM_TopDown!F7[$2.58B]` | $7.40M |
| K4 | UAE | N07 base | `C4[0.002868]*TAM_TopDown!F8[$11.54B]` | $33.08M |
| L4 | UAE | N08 base | `C4[0.002868]*TAM_TopDown!F9[$1.15B]` | $3.30M |
| M4 | UAE | N09 base | `C4[0.002868]*TAM_TopDown!F10[$6.96B]` | $19.95M |
| N4 | UAE | N10 base | `C4[0.002868]*TAM_TopDown!F11[$2.71B]` | $7.76M |
| O4 | UAE | N11 base | `C4[0.002868]*TAM_TopDown!F12[$4.03B]` | $11.55M |
| P4 | UAE | Core TAM cons | `C4[0.002868]*TAM_TopDown!E19[$52.22B]` | $149.75M |
| Q4 | UAE | Core TAM base | `C4[0.002868]*TAM_TopDown!F19[$79.37B]` | $227.59M |
| R4 | UAE | Core TAM high | `C4[0.002868]*TAM_TopDown!G19[$119.79B]` | $343.51M |
| S4 | UAE | Services N12 base | `C4[0.002868]*TAM_TopDown!F13[$41.02B]` | $117.62M |
| B5 | Qatar | CHE USD | `SUMIF(Countries!C2:C238,A5[Qatar],Countries!E2:E238)` | $5.65B |
| C5 | Qatar | Share of world CHE | `B5[$5.65B]/Countries!E240[$11,161.29B]` | 0.0005065 |
| D5 | Qatar | Private share (CHE-weighted) | `IFERROR(SUMIF(Countries!C2:C238,A5[Qatar],Countries!L2:L238)/B5[$5.65B],0)` | 0.1845 |
| E5 | Qatar | N01 base | `C5[0.0005065]*TAM_TopDown!F2[$26.01B]` | $13.18M |
| F5 | Qatar | N02 base | `C5[0.0005065]*TAM_TopDown!F3[$15.97B]` | $8.09M |
| G5 | Qatar | N03 base | `C5[0.0005065]*TAM_TopDown!F4[$2.23B]` | $1.13M |
| H5 | Qatar | N04 base | `C5[0.0005065]*TAM_TopDown!F5[$1.06B]` | 536,266 |
| I5 | Qatar | N05 base | `C5[0.0005065]*TAM_TopDown!F6[$5.14B]` | $2.61M |
| J5 | Qatar | N06 base | `C5[0.0005065]*TAM_TopDown!F7[$2.58B]` | $1.31M |
| K5 | Qatar | N07 base | `C5[0.0005065]*TAM_TopDown!F8[$11.54B]` | $5.84M |
| L5 | Qatar | N08 base | `C5[0.0005065]*TAM_TopDown!F9[$1.15B]` | 582,526 |
| M5 | Qatar | N09 base | `C5[0.0005065]*TAM_TopDown!F10[$6.96B]` | $3.52M |
| N5 | Qatar | N10 base | `C5[0.0005065]*TAM_TopDown!F11[$2.71B]` | $1.37M |
| O5 | Qatar | N11 base | `C5[0.0005065]*TAM_TopDown!F12[$4.03B]` | $2.04M |
| P5 | Qatar | Core TAM cons | `C5[0.0005065]*TAM_TopDown!E19[$52.22B]` | $26.45M |
| Q5 | Qatar | Core TAM base | `C5[0.0005065]*TAM_TopDown!F19[$79.37B]` | $40.20M |
| R5 | Qatar | Core TAM high | `C5[0.0005065]*TAM_TopDown!G19[$119.79B]` | $60.68M |
| S5 | Qatar | Services N12 base | `C5[0.0005065]*TAM_TopDown!F13[$41.02B]` | $20.78M |
| B6 | Kuwait | CHE USD | `SUMIF(Countries!C2:C238,A6[Kuwait],Countries!E2:E238)` | $7.94B |
| C6 | Kuwait | Share of world CHE | `B6[$7.94B]/Countries!E240[$11,161.29B]` | 0.0007114 |
| D6 | Kuwait | Private share (CHE-weighted) | `IFERROR(SUMIF(Countries!C2:C238,A6[Kuwait],Countries!L2:L238)/B6[$7.94B],0)` | 0.1244 |
| E6 | Kuwait | N01 base | `C6[0.0007114]*TAM_TopDown!F2[$26.01B]` | $18.50M |
| F6 | Kuwait | N02 base | `C6[0.0007114]*TAM_TopDown!F3[$15.97B]` | $11.36M |
| G6 | Kuwait | N03 base | `C6[0.0007114]*TAM_TopDown!F4[$2.23B]` | $1.59M |
| H6 | Kuwait | N04 base | `C6[0.0007114]*TAM_TopDown!F5[$1.06B]` | 753,095 |
| I6 | Kuwait | N05 base | `C6[0.0007114]*TAM_TopDown!F6[$5.14B]` | $3.66M |
| J6 | Kuwait | N06 base | `C6[0.0007114]*TAM_TopDown!F7[$2.58B]` | $1.84M |
| K6 | Kuwait | N07 base | `C6[0.0007114]*TAM_TopDown!F8[$11.54B]` | $8.21M |
| L6 | Kuwait | N08 base | `C6[0.0007114]*TAM_TopDown!F9[$1.15B]` | 818,060 |
| M6 | Kuwait | N09 base | `C6[0.0007114]*TAM_TopDown!F10[$6.96B]` | $4.95M |
| N6 | Kuwait | N10 base | `C6[0.0007114]*TAM_TopDown!F11[$2.71B]` | $1.92M |
| O6 | Kuwait | N11 base | `C6[0.0007114]*TAM_TopDown!F12[$4.03B]` | $2.86M |
| P6 | Kuwait | Core TAM cons | `C6[0.0007114]*TAM_TopDown!E19[$52.22B]` | $37.15M |
| Q6 | Kuwait | Core TAM base | `C6[0.0007114]*TAM_TopDown!F19[$79.37B]` | $56.46M |
| R6 | Kuwait | Core TAM high | `C6[0.0007114]*TAM_TopDown!G19[$119.79B]` | $85.21M |
| S6 | Kuwait | Services N12 base | `C6[0.0007114]*TAM_TopDown!F13[$41.02B]` | $29.18M |
| B7 | Bahrain | CHE USD | `SUMIF(Countries!C2:C238,A7[Bahrain],Countries!E2:E238)` | $1.92B |
| C7 | Bahrain | Share of world CHE | `B7[$1.92B]/Countries!E240[$11,161.29B]` | 0.0001718 |
| D7 | Bahrain | Private share (CHE-weighted) | `IFERROR(SUMIF(Countries!C2:C238,A7[Bahrain],Countries!L2:L238)/B7[$1.92B],0)` | 0.4145 |
| E7 | Bahrain | N01 base | `C7[0.0001718]*TAM_TopDown!F2[$26.01B]` | $4.47M |
| F7 | Bahrain | N02 base | `C7[0.0001718]*TAM_TopDown!F3[$15.97B]` | $2.74M |
| G7 | Bahrain | N03 base | `C7[0.0001718]*TAM_TopDown!F4[$2.23B]` | 383,173 |
| H7 | Bahrain | N04 base | `C7[0.0001718]*TAM_TopDown!F5[$1.06B]` | 181,875 |
| I7 | Bahrain | N05 base | `C7[0.0001718]*TAM_TopDown!F6[$5.14B]` | 883,628 |
| J7 | Bahrain | N06 base | `C7[0.0001718]*TAM_TopDown!F7[$2.58B]` | 443,527 |
| K7 | Bahrain | N07 base | `C7[0.0001718]*TAM_TopDown!F8[$11.54B]` | $1.98M |
| L7 | Bahrain | N08 base | `C7[0.0001718]*TAM_TopDown!F9[$1.15B]` | 197,564 |
| M7 | Bahrain | N09 base | `C7[0.0001718]*TAM_TopDown!F10[$6.96B]` | $1.20M |
| N7 | Bahrain | N10 base | `C7[0.0001718]*TAM_TopDown!F11[$2.71B]` | 464,809 |
| O7 | Bahrain | N11 base | `C7[0.0001718]*TAM_TopDown!F12[$4.03B]` | 691,647 |
| P7 | Bahrain | Core TAM cons | `C7[0.0001718]*TAM_TopDown!E19[$52.22B]` | $8.97M |
| Q7 | Bahrain | Core TAM base | `C7[0.0001718]*TAM_TopDown!F19[$79.37B]` | $13.63M |
| R7 | Bahrain | Core TAM high | `C7[0.0001718]*TAM_TopDown!G19[$119.79B]` | $20.58M |
| S7 | Bahrain | Services N12 base | `C7[0.0001718]*TAM_TopDown!F13[$41.02B]` | $7.05M |
| B8 | Oman | CHE USD | `SUMIF(Countries!C2:C238,A8[Oman],Countries!E2:E238)` | $3.01B |
| C8 | Oman | Share of world CHE | `B8[$3.01B]/Countries!E240[$11,161.29B]` | 0.00027 |
| D8 | Oman | Private share (CHE-weighted) | `IFERROR(SUMIF(Countries!C2:C238,A8[Oman],Countries!L2:L238)/B8[$3.01B],0)` | 0.2062 |
| E8 | Oman | N01 base | `C8[0.00027]*TAM_TopDown!F2[$26.01B]` | $7.02M |
| F8 | Oman | N02 base | `C8[0.00027]*TAM_TopDown!F3[$15.97B]` | $4.31M |
| G8 | Oman | N03 base | `C8[0.00027]*TAM_TopDown!F4[$2.23B]` | 602,159 |
| H8 | Oman | N04 base | `C8[0.00027]*TAM_TopDown!F5[$1.06B]` | 285,818 |
| I8 | Oman | N05 base | `C8[0.00027]*TAM_TopDown!F6[$5.14B]` | $1.39M |
| J8 | Oman | N06 base | `C8[0.00027]*TAM_TopDown!F7[$2.58B]` | 697,006 |
| K8 | Oman | N07 base | `C8[0.00027]*TAM_TopDown!F8[$11.54B]` | $3.11M |
| L8 | Oman | N08 base | `C8[0.00027]*TAM_TopDown!F9[$1.15B]` | 310,474 |
| M8 | Oman | N09 base | `C8[0.00027]*TAM_TopDown!F10[$6.96B]` | $1.88M |
| N8 | Oman | N10 base | `C8[0.00027]*TAM_TopDown!F11[$2.71B]` | 730,451 |
| O8 | Oman | N11 base | `C8[0.00027]*TAM_TopDown!F12[$4.03B]` | $1.09M |
| P8 | Oman | Core TAM cons | `C8[0.00027]*TAM_TopDown!E19[$52.22B]` | $14.10M |
| Q8 | Oman | Core TAM base | `C8[0.00027]*TAM_TopDown!F19[$79.37B]` | $21.43M |
| R8 | Oman | Core TAM high | `C8[0.00027]*TAM_TopDown!G19[$119.79B]` | $32.34M |
| S8 | Oman | Services N12 base | `C8[0.00027]*TAM_TopDown!F13[$41.02B]` | $11.07M |
| B9 | United States | CHE USD | `SUMIF(Countries!C2:C238,A9[United States],Countries!E2:E238)` | $5,039.92B |
| C9 | United States | Share of world CHE | `B9[$5,039.92B]/Countries!E240[$11,161.29B]` | 0.4516 |
| D9 | United States | Private share (CHE-weighted) | `IFERROR(SUMIF(Countries!C2:C238,A9[United States],Countries!L2:L238)/B9[$5,039.92B],0)` | 0.4692 |
| E9 | United States | N01 base | `C9[0.4516]*TAM_TopDown!F2[$26.01B]` | $11.74B |
| F9 | United States | N02 base | `C9[0.4516]*TAM_TopDown!F3[$15.97B]` | $7.21B |
| G9 | United States | N03 base | `C9[0.4516]*TAM_TopDown!F4[$2.23B]` | $1.01B |
| H9 | United States | N04 base | `C9[0.4516]*TAM_TopDown!F5[$1.06B]` | $478.05M |
| I9 | United States | N05 base | `C9[0.4516]*TAM_TopDown!F6[$5.14B]` | $2.32B |
| J9 | United States | N06 base | `C9[0.4516]*TAM_TopDown!F7[$2.58B]` | $1.17B |
| K9 | United States | N07 base | `C9[0.4516]*TAM_TopDown!F8[$11.54B]` | $5.21B |
| L9 | United States | N08 base | `C9[0.4516]*TAM_TopDown!F9[$1.15B]` | $519.29M |
| M9 | United States | N09 base | `C9[0.4516]*TAM_TopDown!F10[$6.96B]` | $3.14B |
| N9 | United States | N10 base | `C9[0.4516]*TAM_TopDown!F11[$2.71B]` | $1.22B |
| O9 | United States | N11 base | `C9[0.4516]*TAM_TopDown!F12[$4.03B]` | $1.82B |
| P9 | United States | Core TAM cons | `C9[0.4516]*TAM_TopDown!E19[$52.22B]` | $23.58B |
| Q9 | United States | Core TAM base | `C9[0.4516]*TAM_TopDown!F19[$79.37B]` | $35.84B |
| R9 | United States | Core TAM high | `C9[0.4516]*TAM_TopDown!G19[$119.79B]` | $54.09B |
| S9 | United States | Services N12 base | `C9[0.4516]*TAM_TopDown!F13[$41.02B]` | $18.52B |
| B10 | United Kingdom | CHE USD | `SUMIF(Countries!C2:C238,A10[United Kingdom],Countries!E2:E238)` | $409.41B |
| C10 | United Kingdom | Share of world CHE | `B10[$409.41B]/Countries!E240[$11,161.29B]` | 0.03668 |
| D10 | United Kingdom | Private share (CHE-weighted) | `IFERROR(SUMIF(Countries!C2:C238,A10[United Kingdom],Countries!L2:L238)/B10[$409.41B],0)` | 0.1827 |
| E10 | United Kingdom | N01 base | `C10[0.03668]*TAM_TopDown!F2[$26.01B]` | $954.07M |
| F10 | United Kingdom | N02 base | `C10[0.03668]*TAM_TopDown!F3[$15.97B]` | $585.67M |
| G10 | United Kingdom | N03 base | `C10[0.03668]*TAM_TopDown!F4[$2.23B]` | $81.81M |
| H10 | United Kingdom | N04 base | `C10[0.03668]*TAM_TopDown!F5[$1.06B]` | $38.83M |
| I10 | United Kingdom | N05 base | `C10[0.03668]*TAM_TopDown!F6[$5.14B]` | $188.67M |
| J10 | United Kingdom | N06 base | `C10[0.03668]*TAM_TopDown!F7[$2.58B]` | $94.70M |
| K10 | United Kingdom | N07 base | `C10[0.03668]*TAM_TopDown!F8[$11.54B]` | $423.15M |
| L10 | United Kingdom | N08 base | `C10[0.03668]*TAM_TopDown!F9[$1.15B]` | $42.18M |
| M10 | United Kingdom | N09 base | `C10[0.03668]*TAM_TopDown!F10[$6.96B]` | $255.19M |
| N10 | United Kingdom | N10 base | `C10[0.03668]*TAM_TopDown!F11[$2.71B]` | $99.24M |
| O10 | United Kingdom | N11 base | `C10[0.03668]*TAM_TopDown!F12[$4.03B]` | $147.68M |
| P10 | United Kingdom | Core TAM cons | `C10[0.03668]*TAM_TopDown!E19[$52.22B]` | $1.92B |
| Q10 | United Kingdom | Core TAM base | `C10[0.03668]*TAM_TopDown!F19[$79.37B]` | $2.91B |
| R10 | United Kingdom | Core TAM high | `C10[0.03668]*TAM_TopDown!G19[$119.79B]` | $4.39B |
| S10 | United Kingdom | Services N12 base | `C10[0.03668]*TAM_TopDown!F13[$41.02B]` | $1.50B |
| B11 | EU-27 | CHE USD | `SUMIF(Countries!C2:C238,A11[EU-27],Countries!E2:E238)` | $1,984.90B |
| C11 | EU-27 | Share of world CHE | `B11[$1,984.90B]/Countries!E240[$11,161.29B]` | 0.1778 |
| D11 | EU-27 | Private share (CHE-weighted) | `IFERROR(SUMIF(Countries!C2:C238,A11[EU-27],Countries!L2:L238)/B11[$1,984.90B],0)` | 0.2515 |
| E11 | EU-27 | N01 base | `C11[0.1778]*TAM_TopDown!F2[$26.01B]` | $4.63B |
| F11 | EU-27 | N02 base | `C11[0.1778]*TAM_TopDown!F3[$15.97B]` | $2.84B |
| G11 | EU-27 | N03 base | `C11[0.1778]*TAM_TopDown!F4[$2.23B]` | $396.65M |
| H11 | EU-27 | N04 base | `C11[0.1778]*TAM_TopDown!F5[$1.06B]` | $188.27M |
| I11 | EU-27 | N05 base | `C11[0.1778]*TAM_TopDown!F6[$5.14B]` | $914.71M |
| J11 | EU-27 | N06 base | `C11[0.1778]*TAM_TopDown!F7[$2.58B]` | $459.13M |
| K11 | EU-27 | N07 base | `C11[0.1778]*TAM_TopDown!F8[$11.54B]` | $2.05B |
| L11 | EU-27 | N08 base | `C11[0.1778]*TAM_TopDown!F9[$1.15B]` | $204.51M |
| M11 | EU-27 | N09 base | `C11[0.1778]*TAM_TopDown!F10[$6.96B]` | $1.24B |
| N11 | EU-27 | N10 base | `C11[0.1778]*TAM_TopDown!F11[$2.71B]` | $481.16M |
| O11 | EU-27 | N11 base | `C11[0.1778]*TAM_TopDown!F12[$4.03B]` | $715.97M |
| P11 | EU-27 | Core TAM cons | `C11[0.1778]*TAM_TopDown!E19[$52.22B]` | $9.29B |
| Q11 | EU-27 | Core TAM base | `C11[0.1778]*TAM_TopDown!F19[$79.37B]` | $14.11B |
| R11 | EU-27 | Core TAM high | `C11[0.1778]*TAM_TopDown!G19[$119.79B]` | $21.30B |
| S11 | EU-27 | Services N12 base | `C11[0.1778]*TAM_TopDown!F13[$41.02B]` | $7.29B |
| B12 | India | CHE USD | `SUMIF(Countries!C2:C238,A12[India],Countries!E2:E238)` | $112.02B |
| C12 | India | Share of world CHE | `B12[$112.02B]/Countries!E240[$11,161.29B]` | 0.01004 |
| D12 | India | Private share (CHE-weighted) | `IFERROR(SUMIF(Countries!C2:C238,A12[India],Countries!L2:L238)/B12[$112.02B],0)` | 0.6516 |
| E12 | India | N01 base | `C12[0.01004]*TAM_TopDown!F2[$26.01B]` | $261.05M |
| F12 | India | N02 base | `C12[0.01004]*TAM_TopDown!F3[$15.97B]` | $160.25M |
| G12 | India | N03 base | `C12[0.01004]*TAM_TopDown!F4[$2.23B]` | $22.39M |
| H12 | India | N04 base | `C12[0.01004]*TAM_TopDown!F5[$1.06B]` | $10.63M |
| I12 | India | N05 base | `C12[0.01004]*TAM_TopDown!F6[$5.14B]` | $51.62M |
| J12 | India | N06 base | `C12[0.01004]*TAM_TopDown!F7[$2.58B]` | $25.91M |
| K12 | India | N07 base | `C12[0.01004]*TAM_TopDown!F8[$11.54B]` | $115.78M |
| L12 | India | N08 base | `C12[0.01004]*TAM_TopDown!F9[$1.15B]` | $11.54M |
| M12 | India | N09 base | `C12[0.01004]*TAM_TopDown!F10[$6.96B]` | $69.82M |
| N12 | India | N10 base | `C12[0.01004]*TAM_TopDown!F11[$2.71B]` | $27.15M |
| O12 | India | N11 base | `C12[0.01004]*TAM_TopDown!F12[$4.03B]` | $40.41M |
| P12 | India | Core TAM cons | `C12[0.01004]*TAM_TopDown!E19[$52.22B]` | $524.08M |
| Q12 | India | Core TAM base | `C12[0.01004]*TAM_TopDown!F19[$79.37B]` | $796.54M |
| R12 | India | Core TAM high | `C12[0.01004]*TAM_TopDown!G19[$119.79B]` | $1.20B |
| S12 | India | Services N12 base | `C12[0.01004]*TAM_TopDown!F13[$41.02B]` | $411.64M |
| B13 | China | CHE USD | `SUMIF(Countries!C2:C238,A13[China],Countries!E2:E238)` | $1,009.08B |
| C13 | China | Share of world CHE | `B13[$1,009.08B]/Countries!E240[$11,161.29B]` | 0.09041 |
| D13 | China | Private share (CHE-weighted) | `IFERROR(SUMIF(Countries!C2:C238,A13[China],Countries!L2:L238)/B13[$1,009.08B],0)` | 0.4509 |
| E13 | China | N01 base | `C13[0.09041]*TAM_TopDown!F2[$26.01B]` | $2.35B |
| F13 | China | N02 base | `C13[0.09041]*TAM_TopDown!F3[$15.97B]` | $1.44B |
| G13 | China | N03 base | `C13[0.09041]*TAM_TopDown!F4[$2.23B]` | $201.65M |
| H13 | China | N04 base | `C13[0.09041]*TAM_TopDown!F5[$1.06B]` | $95.71M |
| I13 | China | N05 base | `C13[0.09041]*TAM_TopDown!F6[$5.14B]` | $465.02M |
| J13 | China | N06 base | `C13[0.09041]*TAM_TopDown!F7[$2.58B]` | $233.41M |
| K13 | China | N07 base | `C13[0.09041]*TAM_TopDown!F8[$11.54B]` | $1.04B |
| L13 | China | N08 base | `C13[0.09041]*TAM_TopDown!F9[$1.15B]` | $103.97M |
| M13 | China | N09 base | `C13[0.09041]*TAM_TopDown!F10[$6.96B]` | $628.98M |
| N13 | China | N10 base | `C13[0.09041]*TAM_TopDown!F11[$2.71B]` | $244.61M |
| O13 | China | N11 base | `C13[0.09041]*TAM_TopDown!F12[$4.03B]` | $363.99M |
| P13 | China | Core TAM cons | `C13[0.09041]*TAM_TopDown!E19[$52.22B]` | $4.72B |
| Q13 | China | Core TAM base | `C13[0.09041]*TAM_TopDown!F19[$79.37B]` | $7.18B |
| R13 | China | Core TAM high | `C13[0.09041]*TAM_TopDown!G19[$119.79B]` | $10.83B |
| S13 | China | Services N12 base | `C13[0.09041]*TAM_TopDown!F13[$41.02B]` | $3.71B |
| B14 | Other Asia-Pacific | CHE USD | `SUMIF(Countries!C2:C238,A14[Other Asia-Pacific],Countries!E2:E238)` | $1,099.31B |
| C14 | Other Asia-Pacific | Share of world CHE | `B14[$1,099.31B]/Countries!E240[$11,161.29B]` | 0.09849 |
| D14 | Other Asia-Pacific | Private share (CHE-weighted) | `IFERROR(SUMIF(Countries!C2:C238,A14[Other Asia-Pacific],Countries!L2:L238)/B14[$1,099.31B],0)` | 0.2819 |
| E14 | Other Asia-Pacific | N01 base | `C14[0.09849]*TAM_TopDown!F2[$26.01B]` | $2.56B |
| F14 | Other Asia-Pacific | N02 base | `C14[0.09849]*TAM_TopDown!F3[$15.97B]` | $1.57B |
| G14 | Other Asia-Pacific | N03 base | `C14[0.09849]*TAM_TopDown!F4[$2.23B]` | $219.68M |
| H14 | Other Asia-Pacific | N04 base | `C14[0.09849]*TAM_TopDown!F5[$1.06B]` | $104.27M |
| I14 | Other Asia-Pacific | N05 base | `C14[0.09849]*TAM_TopDown!F6[$5.14B]` | $506.60M |
| J14 | Other Asia-Pacific | N06 base | `C14[0.09849]*TAM_TopDown!F7[$2.58B]` | $254.28M |
| K14 | Other Asia-Pacific | N07 base | `C14[0.09849]*TAM_TopDown!F8[$11.54B]` | $1.14B |
| L14 | Other Asia-Pacific | N08 base | `C14[0.09849]*TAM_TopDown!F9[$1.15B]` | $113.27M |
| M14 | Other Asia-Pacific | N09 base | `C14[0.09849]*TAM_TopDown!F10[$6.96B]` | $685.22M |
| N14 | Other Asia-Pacific | N10 base | `C14[0.09849]*TAM_TopDown!F11[$2.71B]` | $266.48M |
| O14 | Other Asia-Pacific | N11 base | `C14[0.09849]*TAM_TopDown!F12[$4.03B]` | $396.53M |
| P14 | Other Asia-Pacific | Core TAM cons | `C14[0.09849]*TAM_TopDown!E19[$52.22B]` | $5.14B |
| Q14 | Other Asia-Pacific | Core TAM base | `C14[0.09849]*TAM_TopDown!F19[$79.37B]` | $7.82B |
| R14 | Other Asia-Pacific | Core TAM high | `C14[0.09849]*TAM_TopDown!G19[$119.79B]` | $11.80B |
| S14 | Other Asia-Pacific | Services N12 base | `C14[0.09849]*TAM_TopDown!F13[$41.02B]` | $4.04B |
| B15 | Other MENA | CHE USD | `SUMIF(Countries!C2:C238,A15[Other MENA],Countries!E2:E238)` | $129.55B |
| C15 | Other MENA | Share of world CHE | `B15[$129.55B]/Countries!E240[$11,161.29B]` | 0.01161 |
| D15 | Other MENA | Private share (CHE-weighted) | `IFERROR(SUMIF(Countries!C2:C238,A15[Other MENA],Countries!L2:L238)/B15[$129.55B],0)` | 0.4508 |
| E15 | Other MENA | N01 base | `C15[0.01161]*TAM_TopDown!F2[$26.01B]` | $301.90M |
| F15 | Other MENA | N02 base | `C15[0.01161]*TAM_TopDown!F3[$15.97B]` | $185.33M |
| G15 | Other MENA | N03 base | `C15[0.01161]*TAM_TopDown!F4[$2.23B]` | $25.89M |
| H15 | Other MENA | N04 base | `C15[0.01161]*TAM_TopDown!F5[$1.06B]` | $12.29M |
| I15 | Other MENA | N05 base | `C15[0.01161]*TAM_TopDown!F6[$5.14B]` | $59.70M |
| J15 | Other MENA | N06 base | `C15[0.01161]*TAM_TopDown!F7[$2.58B]` | $29.97M |
| K15 | Other MENA | N07 base | `C15[0.01161]*TAM_TopDown!F8[$11.54B]` | $133.90M |
| L15 | Other MENA | N08 base | `C15[0.01161]*TAM_TopDown!F9[$1.15B]` | $13.35M |
| M15 | Other MENA | N09 base | `C15[0.01161]*TAM_TopDown!F10[$6.96B]` | $80.75M |
| N15 | Other MENA | N10 base | `C15[0.01161]*TAM_TopDown!F11[$2.71B]` | $31.40M |
| O15 | Other MENA | N11 base | `C15[0.01161]*TAM_TopDown!F12[$4.03B]` | $46.73M |
| P15 | Other MENA | Core TAM cons | `C15[0.01161]*TAM_TopDown!E19[$52.22B]` | $606.10M |
| Q15 | Other MENA | Core TAM base | `C15[0.01161]*TAM_TopDown!F19[$79.37B]` | $921.20M |
| R15 | Other MENA | Core TAM high | `C15[0.01161]*TAM_TopDown!G19[$119.79B]` | $1.39B |
| S15 | Other MENA | Services N12 base | `C15[0.01161]*TAM_TopDown!F13[$41.02B]` | $476.06M |
| B16 | Africa | CHE USD | `SUMIF(Countries!C2:C238,A16[Africa],Countries!E2:E238)` | $95.47B |
| C16 | Africa | Share of world CHE | `B16[$95.47B]/Countries!E240[$11,161.29B]` | 0.008554 |
| D16 | Africa | Private share (CHE-weighted) | `IFERROR(SUMIF(Countries!C2:C238,A16[Africa],Countries!L2:L238)/B16[$95.47B],0)` | 0.4085 |
| E16 | Africa | N01 base | `C16[0.008554]*TAM_TopDown!F2[$26.01B]` | $222.49M |
| F16 | Africa | N02 base | `C16[0.008554]*TAM_TopDown!F3[$15.97B]` | $136.58M |
| G16 | Africa | N03 base | `C16[0.008554]*TAM_TopDown!F4[$2.23B]` | $19.08M |
| H16 | Africa | N04 base | `C16[0.008554]*TAM_TopDown!F5[$1.06B]` | $9.06M |
| I16 | Africa | N05 base | `C16[0.008554]*TAM_TopDown!F6[$5.14B]` | $44.00M |
| J16 | Africa | N06 base | `C16[0.008554]*TAM_TopDown!F7[$2.58B]` | $22.08M |
| K16 | Africa | N07 base | `C16[0.008554]*TAM_TopDown!F8[$11.54B]` | $98.68M |
| L16 | Africa | N08 base | `C16[0.008554]*TAM_TopDown!F9[$1.15B]` | $9.84M |
| M16 | Africa | N09 base | `C16[0.008554]*TAM_TopDown!F10[$6.96B]` | $59.51M |
| N16 | Africa | N10 base | `C16[0.008554]*TAM_TopDown!F11[$2.71B]` | $23.14M |
| O16 | Africa | N11 base | `C16[0.008554]*TAM_TopDown!F12[$4.03B]` | $34.44M |
| P16 | Africa | Core TAM cons | `C16[0.008554]*TAM_TopDown!E19[$52.22B]` | $446.68M |
| Q16 | Africa | Core TAM base | `C16[0.008554]*TAM_TopDown!F19[$79.37B]` | $678.90M |
| R16 | Africa | Core TAM high | `C16[0.008554]*TAM_TopDown!G19[$119.79B]` | $1.02B |
| S16 | Africa | Services N12 base | `C16[0.008554]*TAM_TopDown!F13[$41.02B]` | $350.85M |
| B17 | Latin America | CHE USD | `SUMIF(Countries!C2:C238,A17[Latin America],Countries!E2:E238)` | $557.67B |
| C17 | Latin America | Share of world CHE | `B17[$557.67B]/Countries!E240[$11,161.29B]` | 0.04996 |
| D17 | Latin America | Private share (CHE-weighted) | `IFERROR(SUMIF(Countries!C2:C238,A17[Latin America],Countries!L2:L238)/B17[$557.67B],0)` | 0.4737 |
| E17 | Latin America | N01 base | `C17[0.04996]*TAM_TopDown!F2[$26.01B]` | $1.30B |
| F17 | Latin America | N02 base | `C17[0.04996]*TAM_TopDown!F3[$15.97B]` | $797.77M |
| G17 | Latin America | N03 base | `C17[0.04996]*TAM_TopDown!F4[$2.23B]` | $111.44M |
| H17 | Latin America | N04 base | `C17[0.04996]*TAM_TopDown!F5[$1.06B]` | $52.90M |
| I17 | Latin America | N05 base | `C17[0.04996]*TAM_TopDown!F6[$5.14B]` | $256.99M |
| J17 | Latin America | N06 base | `C17[0.04996]*TAM_TopDown!F7[$2.58B]` | $129.00M |
| K17 | Latin America | N07 base | `C17[0.04996]*TAM_TopDown!F8[$11.54B]` | $576.39M |
| L17 | Latin America | N08 base | `C17[0.04996]*TAM_TopDown!F9[$1.15B]` | $57.46M |
| M17 | Latin America | N09 base | `C17[0.04996]*TAM_TopDown!F10[$6.96B]` | $347.61M |
| N17 | Latin America | N10 base | `C17[0.04996]*TAM_TopDown!F11[$2.71B]` | $135.18M |
| O17 | Latin America | N11 base | `C17[0.04996]*TAM_TopDown!F12[$4.03B]` | $201.16M |
| P17 | Latin America | Core TAM cons | `C17[0.04996]*TAM_TopDown!E19[$52.22B]` | $2.61B |
| Q17 | Latin America | Core TAM base | `C17[0.04996]*TAM_TopDown!F19[$79.37B]` | $3.97B |
| R17 | Latin America | Core TAM high | `C17[0.04996]*TAM_TopDown!G19[$119.79B]` | $5.99B |
| S17 | Latin America | Services N12 base | `C17[0.04996]*TAM_TopDown!F13[$41.02B]` | $2.05B |
| B18 | Other markets | CHE USD | `SUMIF(Countries!C2:C238,A18[Other markets],Countries!E2:E238)` | $600.24B |
| C18 | Other markets | Share of world CHE | `B18[$600.24B]/Countries!E240[$11,161.29B]` | 0.05378 |
| D18 | Other markets | Private share (CHE-weighted) | `IFERROR(SUMIF(Countries!C2:C238,A18[Other markets],Countries!L2:L238)/B18[$600.24B],0)` | 0.3541 |
| E18 | Other markets | N01 base | `C18[0.05378]*TAM_TopDown!F2[$26.01B]` | $1.40B |
| F18 | Other markets | N02 base | `C18[0.05378]*TAM_TopDown!F3[$15.97B]` | $858.67M |
| G18 | Other markets | N03 base | `C18[0.05378]*TAM_TopDown!F4[$2.23B]` | $119.95M |
| H18 | Other markets | N04 base | `C18[0.05378]*TAM_TopDown!F5[$1.06B]` | $56.93M |
| I18 | Other markets | N05 base | `C18[0.05378]*TAM_TopDown!F6[$5.14B]` | $276.61M |
| J18 | Other markets | N06 base | `C18[0.05378]*TAM_TopDown!F7[$2.58B]` | $138.84M |
| K18 | Other markets | N07 base | `C18[0.05378]*TAM_TopDown!F8[$11.54B]` | $620.38M |
| L18 | Other markets | N08 base | `C18[0.05378]*TAM_TopDown!F9[$1.15B]` | $61.85M |
| M18 | Other markets | N09 base | `C18[0.05378]*TAM_TopDown!F10[$6.96B]` | $374.14M |
| N18 | Other markets | N10 base | `C18[0.05378]*TAM_TopDown!F11[$2.71B]` | $145.50M |
| O18 | Other markets | N11 base | `C18[0.05378]*TAM_TopDown!F12[$4.03B]` | $216.51M |
| P18 | Other markets | Core TAM cons | `C18[0.05378]*TAM_TopDown!E19[$52.22B]` | $2.81B |
| Q18 | Other markets | Core TAM base | `C18[0.05378]*TAM_TopDown!F19[$79.37B]` | $4.27B |
| R18 | Other markets | Core TAM high | `C18[0.05378]*TAM_TopDown!G19[$119.79B]` | $6.44B |
| S18 | Other markets | Services N12 base | `C18[0.05378]*TAM_TopDown!F13[$41.02B]` | $2.21B |
| B19 | Global (sum of regions) | CHE USD | `SUM(B2:B18)` | $11,161.29B |
| C19 | Global (sum of regions) | Share of world CHE | `SUM(C2:C18)` | 1 |
| E19 | Global (sum of regions) | N01 base | `SUM(E2:E18)` | $26.01B |
| F19 | Global (sum of regions) | N02 base | `SUM(F2:F18)` | $15.97B |
| G19 | Global (sum of regions) | N03 base | `SUM(G2:G18)` | $2.23B |
| H19 | Global (sum of regions) | N04 base | `SUM(H2:H18)` | $1.06B |
| I19 | Global (sum of regions) | N05 base | `SUM(I2:I18)` | $5.14B |
| J19 | Global (sum of regions) | N06 base | `SUM(J2:J18)` | $2.58B |
| K19 | Global (sum of regions) | N07 base | `SUM(K2:K18)` | $11.54B |
| L19 | Global (sum of regions) | N08 base | `SUM(L2:L18)` | $1.15B |
| M19 | Global (sum of regions) | N09 base | `SUM(M2:M18)` | $6.96B |
| N19 | Global (sum of regions) | N10 base | `SUM(N2:N18)` | $2.71B |
| O19 | Global (sum of regions) | N11 base | `SUM(O2:O18)` | $4.03B |
| P19 | Global (sum of regions) | Core TAM cons | `SUM(P2:P18)` | $52.22B |
| Q19 | Global (sum of regions) | Core TAM base | `SUM(Q2:Q18)` | $79.37B |
| R19 | Global (sum of regions) | Core TAM high | `SUM(R2:R18)` | $119.79B |
| S19 | Global (sum of regions) | Services N12 base | `SUM(S2:S18)` | $41.02B |
| B22 | US + Canada CHE share | CHE USD | `(Countries!E228[$5,039.92B]+Countries!E39[$261.61B])/Countries!E240[$11,161.29B]` | 0.475 |
| B23 | Publisher NA share: HIS_MOR_NA | CHE USD | `HIS_MOR_NA` | 0.416 |
| B24 | Publisher NA share: EHR_GVR_NA | CHE USD | `EHR_GVR_NA` | 0.427 |
| B25 | Publisher NA share: PMS_MOR_NA | CHE USD | `PMS_MOR_NA` | 0.4196 |
| B26 | Publisher NA share: DENT_MOR_NA | CHE USD | `DENT_MOR_NA` | 0.4513 |
| B27 | Publisher NA share: LIS_MOR_NA | CHE USD | `LIS_MOR_NA` | 0.4357 |
| B28 | Publisher NA share: RCM_MOR_NA | CHE USD | `RCM_MOR_NA` | 0.472 |

### C.4 `TAM_BottomUp` (90 formulas)

| Cell | Row | Column | Formula | Value |
|---|---|---|---|---|
| C2 | USA · N02 | Facilities (formula ref) | `Facility_Census!D6[218,066]` | 218,066 |
| E2 | USA · N02 | Price low (annual USD) | `Prices!O3[1,140]` | 1,140 |
| F2 | USA · N02 | Price base | `Prices!O5[7,188]` | 7,188 |
| G2 | USA · N02 | Price high | `Prices!O6[9,588]` | 9,588 |
| H2 | USA · N02 | BU low USD | `C2[218,066]*E2[1,140]` | $248.60M |
| I2 | USA · N02 | BU base USD | `C2[218,066]*F2[7,188]` | $1.57B |
| J2 | USA · N02 | BU high USD | `C2[218,066]*G2[9,588]` | $2.09B |
| K2 | USA · N02 | TD base allocated to country USD | `Countries!H228[0.4516]*TAM_TopDown!F3[$15.97B]` | $7.21B |
| L2 | USA · N02 | TD / BU base (implied paid coverage at list price) | `IFERROR(K2[$7.21B]/I2[$1.57B],"")` | 4.6 |
| C3 | USA · N03 | Facilities (formula ref) | `Facility_Census!D7[135,665]` | 135,665 |
| E3 | USA · N03 | Price low (annual USD) | `149*12` | 1,788 |
| F3 | USA · N03 | Price base | `Prices!O14[2,388]` | 2,388 |
| G3 | USA · N03 | Price high | `1021*12/GBP` | 16,445 |
| H3 | USA · N03 | BU low USD | `C3[135,665]*E3[1,788]` | $242.57M |
| I3 | USA · N03 | BU base USD | `C3[135,665]*F3[2,388]` | $323.97M |
| J3 | USA · N03 | BU high USD | `C3[135,665]*G3[16,445]` | $2.23B |
| K3 | USA · N03 | TD base allocated to country USD | `Countries!H228[0.4516]*TAM_TopDown!F4[$2.23B]` | $1.01B |
| L3 | USA · N03 | TD / BU base (implied paid coverage at list price) | `IFERROR(K3[$1.01B]/I3[$323.97M],"")` | 3.109 |
| C4 | USA · N04 | Facilities (formula ref) | `Facility_Census!D9[16,635]` | 16,635 |
| E4 | USA · N04 | Price low (annual USD) | `Prices!O18[7,200]` | 7,200 |
| F4 | USA · N04 | Price base | `Prices!O19[16,800]` | 16,800 |
| G4 | USA · N04 | Price high | `Prices!O20[58,800]` | 58,800 |
| H4 | USA · N04 | BU low USD | `C4[16,635]*E4[7,200]` | $119.77M |
| I4 | USA · N04 | BU base USD | `C4[16,635]*F4[16,800]` | $279.47M |
| J4 | USA · N04 | BU high USD | `C4[16,635]*G4[58,800]` | $978.14M |
| K4 | USA · N04 | TD base allocated to country USD | `Countries!H228[0.4516]*TAM_TopDown!F5[$1.06B]` | $478.05M |
| L4 | USA · N04 | TD / BU base (implied paid coverage at list price) | `IFERROR(K4[$478.05M]/I4[$279.47M],"")` | 1.711 |
| C5 | USA · N05 | Facilities (formula ref) | `Facility_Census!D8[41,792]` | 41,792 |
| E5 | USA · N05 | Price low (annual USD) | `Prices!O23[5,638]` | 5,638 |
| F5 | USA · N05 | Price base | `400*12/GBP` | 6,443 |
| G5 | USA · N05 | Price high | `Prices!O24[7,651]` | 7,651 |
| H5 | USA · N05 | BU low USD | `C5[41,792]*E5[5,638]` | $235.60M |
| I5 | USA · N05 | BU base USD | `C5[41,792]*F5[6,443]` | $269.26M |
| J5 | USA · N05 | BU high USD | `C5[41,792]*G5[7,651]` | $319.75M |
| K5 | USA · N05 | TD base allocated to country USD | `Countries!H228[0.4516]*TAM_TopDown!F6[$5.14B]` | $2.32B |
| L5 | USA · N05 | TD / BU base (implied paid coverage at list price) | `IFERROR(K5[$2.32B]/I5[$269.26M],"")` | 8.626 |
| C6 | GBR · N05 | Facilities (formula ref) | `Facility_Census!D11[10,388]` | 10,388 |
| E6 | GBR · N05 | Price low (annual USD) | `Prices!O23[5,638]` | 5,638 |
| F6 | GBR · N05 | Price base | `400*12/GBP` | 6,443 |
| G6 | GBR · N05 | Price high | `Prices!O24[7,651]` | 7,651 |
| H6 | GBR · N05 | BU low USD | `C6[10,388]*E6[5,638]` | $58.56M |
| I6 | GBR · N05 | BU base USD | `C6[10,388]*F6[6,443]` | $66.93M |
| J6 | GBR · N05 | BU high USD | `C6[10,388]*G6[7,651]` | $79.48M |
| K6 | GBR · N05 | TD base allocated to country USD | `Countries!H225[0.03668]*TAM_TopDown!F6[$5.14B]` | $188.67M |
| L6 | GBR · N05 | TD / BU base (implied paid coverage at list price) | `IFERROR(K6[$188.67M]/I6[$66.93M],"")` | 2.819 |
| C7 | PAK · N02 | Facilities (formula ref) | `Facility_Census!D14[73,650]` | 73,650 |
| E7 | PAK · N02 | Price low (annual USD) | `Prices!O9[108.6]` | 108.6 |
| F7 | PAK · N02 | Price base | `Prices!O10[325.8]` | 325.8 |
| G7 | PAK · N02 | Price high | `12500*12/PKR` | 542.9 |
| H7 | PAK · N02 | BU low USD | `C7[73,650]*E7[108.6]` | $8.00M |
| I7 | PAK · N02 | BU base USD | `C7[73,650]*F7[325.8]` | $23.99M |
| J7 | PAK · N02 | BU high USD | `C7[73,650]*G7[542.9]` | $39.99M |
| K7 | PAK · N02 | TD base allocated to country USD | `Countries!H162[0.0008178]*TAM_TopDown!F3[$15.97B]` | $13.06M |
| L7 | PAK · N02 | TD / BU base (implied paid coverage at list price) | `IFERROR(K7[$13.06M]/I7[$23.99M],"")` | 0.5442 |
| C8 | PAK · N05 | Facilities (formula ref) | `Facility_Census!D16[40,000]` | 40,000 |
| E8 | PAK · N05 | Price low (annual USD) | `Prices!O11[43.43]` | 43.43 |
| F8 | PAK · N05 | Price base | `2500*12/PKR` | 108.6 |
| G8 | PAK · N05 | Price high | `7500*12/PKR` | 325.8 |
| H8 | PAK · N05 | BU low USD | `C8[40,000]*E8[43.43]` | $1.74M |
| I8 | PAK · N05 | BU base USD | `C8[40,000]*F8[108.6]` | $4.34M |
| J8 | PAK · N05 | BU high USD | `C8[40,000]*G8[325.8]` | $13.03M |
| K8 | PAK · N05 | TD base allocated to country USD | `Countries!H162[0.0008178]*TAM_TopDown!F6[$5.14B]` | $4.21M |
| L8 | PAK · N05 | TD / BU base (implied paid coverage at list price) | `IFERROR(K8[$4.21M]/I8[$4.34M],"")` | 0.9684 |
| C9 | PAK · N04 | Facilities (formula ref) | `Facility_Census!D18[2,400]` | 2,400 |
| E9 | PAK · N04 | Price low (annual USD) | `100*12` | 1,200 |
| F9 | PAK · N04 | Price base | `300*12` | 3,600 |
| G9 | PAK · N04 | Price high | `600*12` | 7,200 |
| H9 | PAK · N04 | BU low USD | `C9[2,400]*E9[1,200]` | $2.88M |
| I9 | PAK · N04 | BU base USD | `C9[2,400]*F9[3,600]` | $8.64M |
| J9 | PAK · N04 | BU high USD | `C9[2,400]*G9[7,200]` | $17.28M |
| K9 | PAK · N04 | TD base allocated to country USD | `Countries!H162[0.0008178]*TAM_TopDown!F5[$1.06B]` | 865,733 |
| L9 | PAK · N04 | TD / BU base (implied paid coverage at list price) | `IFERROR(K9[865,733]/I9[$8.64M],"")` | 0.1002 |
| C10 | OMN · N02 | Facilities (formula ref) | `Facility_Census!D32[1,552]` | 1,552 |
| E10 | OMN · N02 | Price low (annual USD) | `Prices!O8[828]` | 828 |
| F10 | OMN · N02 | Price base | `69*12*2` | 1,656 |
| G10 | OMN · N02 | Price high | `89*12*3` | 3,204 |
| H10 | OMN · N02 | BU low USD | `C10[1,552]*E10[828]` | $1.29M |
| I10 | OMN · N02 | BU base USD | `C10[1,552]*F10[1,656]` | $2.57M |
| J10 | OMN · N02 | BU high USD | `C10[1,552]*G10[3,204]` | $4.97M |
| K10 | OMN · N02 | TD base allocated to country USD | `Countries!H161[0.00027]*TAM_TopDown!F3[$15.97B]` | $4.31M |
| L10 | OMN · N02 | TD / BU base (implied paid coverage at list price) | `IFERROR(K10[$4.31M]/I10[$2.57M],"")` | 1.677 |
| C11 | OMN · N05 | Facilities (formula ref) | `Facility_Census!D33[975]` | 975 |
| E11 | OMN · N05 | Price low (annual USD) | `Prices!O23[5,638]` | 5,638 |
| F11 | OMN · N05 | Price base | `400*12/GBP` | 6,443 |
| G11 | OMN · N05 | Price high | `Prices!O24[7,651]` | 7,651 |
| H11 | OMN · N05 | BU low USD | `C11[975]*E11[5,638]` | $5.50M |
| I11 | OMN · N05 | BU base USD | `C11[975]*F11[6,443]` | $6.28M |
| J11 | OMN · N05 | BU high USD | `C11[975]*G11[7,651]` | $7.46M |
| K11 | OMN · N05 | TD base allocated to country USD | `Countries!H161[0.00027]*TAM_TopDown!F6[$5.14B]` | $1.39M |
| L11 | OMN · N05 | TD / BU base (implied paid coverage at list price) | `IFERROR(K11[$1.39M]/I11[$6.28M],"")` | 0.2211 |

### C.5 `SAM` (98 formulas)

> **12 Dec 2026:** SUPERSEDED on 12 Dec 2026 by `SAM_v2` (C.21). Kept for audit.

| Cell | Row | Column | Formula | Value |
|---|---|---|---|---|
| G2 | N01 · Hospital clinical & administrative software (HIS incl. inpatient | Pakistan TD base | `Geo_Bridge!E2[$21.27M]` | $21.27M |
| H2 | N01 · Hospital clinical & administrative software (HIS incl. inpatient | Initial SAM base | `D2[1]*G2[$21.27M]*Geo_Bridge!D2[0.6033]` | $12.83M |
| I2 | N01 · Hospital clinical & administrative software (HIS incl. inpatient | GCC TD base | `Geo_Bridge!E3[$149.29M]+Geo_Bridge!E4[$74.59M]+Geo_Bridge!E5[$13.18M]+Geo_Bridge!E6[$18.50M]+Geo_Bridge!E7[$4.47M]+Geo_Bridge!E8[$7.02M]` | $267.05M |
| J2 | N01 · Hospital clinical & administrative software (HIS incl. inpatient | GCC private-share weighted | `Geo_Bridge!E3[$149.29M]*Geo_Bridge!D3[0.2973]+Geo_Bridge!E4[$74.59M]*Geo_Bridge!D4[0.2943]+Geo_Bridge!E5[$13.18M]*Geo_Bridge!D5[0.1845]+Geo_Bridge!E6[$18.50M]*Geo_Bridge!D6[0.1244]+Geo_Bridge!E7[$4.47M]*Geo_Bridge!D7[0.4145]+Geo_Bridge!E8[$7.02M]*Geo_Bridge!D8[0.2062]` | $74.38M |
| K2 | N01 · Hospital clinical & administrative software (HIS incl. inpatient | PK public portion | `G2[$21.27M]*(1-Geo_Bridge!D2[0.6033])` | $8.44M |
| L2 | N01 · Hospital clinical & administrative software (HIS incl. inpatient | Expansion SAM base | `E2[1]*(J2[$74.38M]+K2[$8.44M]*D2[1])` | $82.82M |
| M2 | N01 · Hospital clinical & administrative software (HIS incl. inpatient | US+UK+EU TD base | `Geo_Bridge!E9[$11.74B]+Geo_Bridge!E10[$954.07M]+Geo_Bridge!E11[$4.63B]` | $17.32B |
| N2 | N01 · Hospital clinical & administrative software (HIS incl. inpatient | Long-term SAM base | `F2[0]*M2[$17.32B]` | 0 |
| G3 | N02 · Ambulatory EHR + practice management (incl. booking) | Pakistan TD base | `Geo_Bridge!F2[$13.06M]` | $13.06M |
| H3 | N02 · Ambulatory EHR + practice management (incl. booking) | Initial SAM base | `D3[1]*G3[$13.06M]*Geo_Bridge!D2[0.6033]` | $7.88M |
| I3 | N02 · Ambulatory EHR + practice management (incl. booking) | GCC TD base | `Geo_Bridge!F3[$91.64M]+Geo_Bridge!F4[$45.79M]+Geo_Bridge!F5[$8.09M]+Geo_Bridge!F6[$11.36M]+Geo_Bridge!F7[$2.74M]+Geo_Bridge!F8[$4.31M]` | $163.93M |
| J3 | N02 · Ambulatory EHR + practice management (incl. booking) | GCC private-share weighted | `Geo_Bridge!F3[$91.64M]*Geo_Bridge!D3[0.2973]+Geo_Bridge!F4[$45.79M]*Geo_Bridge!D4[0.2943]+Geo_Bridge!F5[$8.09M]*Geo_Bridge!D5[0.1845]+Geo_Bridge!F6[$11.36M]*Geo_Bridge!D6[0.1244]+Geo_Bridge!F7[$2.74M]*Geo_Bridge!D7[0.4145]+Geo_Bridge!F8[$4.31M]*Geo_Bridge!D8[0.2062]` | $45.66M |
| K3 | N02 · Ambulatory EHR + practice management (incl. booking) | PK public portion | `G3[$13.06M]*(1-Geo_Bridge!D2[0.6033])` | $5.18M |
| L3 | N02 · Ambulatory EHR + practice management (incl. booking) | Expansion SAM base | `E3[1]*(J3[$45.66M]+K3[$5.18M]*D3[1])` | $50.84M |
| M3 | N02 · Ambulatory EHR + practice management (incl. booking) | US+UK+EU TD base | `Geo_Bridge!F9[$7.21B]+Geo_Bridge!F10[$585.67M]+Geo_Bridge!F11[$2.84B]` | $10.63B |
| N3 | N02 · Ambulatory EHR + practice management (incl. booking) | Long-term SAM base | `F3[1]*M3[$10.63B]` | $10.63B |
| G4 | N03 · Dental practice software | Pakistan TD base | `Geo_Bridge!G2[$1.82M]` | $1.82M |
| H4 | N03 · Dental practice software | Initial SAM base | `D4[1]*G4[$1.82M]*Geo_Bridge!D2[0.6033]` | $1.10M |
| I4 | N03 · Dental practice software | GCC TD base | `Geo_Bridge!G3[$12.80M]+Geo_Bridge!G4[$6.40M]+Geo_Bridge!G5[$1.13M]+Geo_Bridge!G6[$1.59M]+Geo_Bridge!G7[383,173]+Geo_Bridge!G8[602,159]` | $22.90M |
| J4 | N03 · Dental practice software | GCC private-share weighted | `Geo_Bridge!G3[$12.80M]*Geo_Bridge!D3[0.2973]+Geo_Bridge!G4[$6.40M]*Geo_Bridge!D4[0.2943]+Geo_Bridge!G5[$1.13M]*Geo_Bridge!D5[0.1845]+Geo_Bridge!G6[$1.59M]*Geo_Bridge!D6[0.1244]+Geo_Bridge!G7[383,173]*Geo_Bridge!D7[0.4145]+Geo_Bridge!G8[602,159]*Geo_Bridge!D8[0.2062]` | $6.38M |
| K4 | N03 · Dental practice software | PK public portion | `G4[$1.82M]*(1-Geo_Bridge!D2[0.6033])` | 723,534 |
| L4 | N03 · Dental practice software | Expansion SAM base | `E4[1]*(J4[$6.38M]+K4[723,534]*D4[1])` | $7.10M |
| M4 | N03 · Dental practice software | US+UK+EU TD base | `Geo_Bridge!G9[$1.01B]+Geo_Bridge!G10[$81.81M]+Geo_Bridge!G11[$396.65M]` | $1.49B |
| N4 | N03 · Dental practice software | Long-term SAM base | `F4[1]*M4[$1.49B]` | $1.49B |
| G5 | N04 · Clinical laboratory information systems (software) | Pakistan TD base | `Geo_Bridge!H2[865,733]` | 865,733 |
| H5 | N04 · Clinical laboratory information systems (software) | Initial SAM base | `D5[1]*G5[865,733]*Geo_Bridge!D2[0.6033]` | 522,303 |
| I5 | N04 · Clinical laboratory information systems (software) | GCC TD base | `Geo_Bridge!H3[$6.08M]+Geo_Bridge!H4[$3.04M]+Geo_Bridge!H5[536,266]+Geo_Bridge!H6[753,095]+Geo_Bridge!H7[181,875]+Geo_Bridge!H8[285,818]` | $10.87M |
| J5 | N04 · Clinical laboratory information systems (software) | GCC private-share weighted | `Geo_Bridge!H3[$6.08M]*Geo_Bridge!D3[0.2973]+Geo_Bridge!H4[$3.04M]*Geo_Bridge!D4[0.2943]+Geo_Bridge!H5[536,266]*Geo_Bridge!D5[0.1845]+Geo_Bridge!H6[753,095]*Geo_Bridge!D6[0.1244]+Geo_Bridge!H7[181,875]*Geo_Bridge!D7[0.4145]+Geo_Bridge!H8[285,818]*Geo_Bridge!D8[0.2062]` | $3.03M |
| K5 | N04 · Clinical laboratory information systems (software) | PK public portion | `G5[865,733]*(1-Geo_Bridge!D2[0.6033])` | 343,430 |
| L5 | N04 · Clinical laboratory information systems (software) | Expansion SAM base | `E5[1]*(J5[$3.03M]+K5[343,430]*D5[1])` | $3.37M |
| M5 | N04 · Clinical laboratory information systems (software) | US+UK+EU TD base | `Geo_Bridge!H9[$478.05M]+Geo_Bridge!H10[$38.83M]+Geo_Bridge!H11[$188.27M]` | $705.15M |
| N5 | N04 · Clinical laboratory information systems (software) | Long-term SAM base | `F5[1]*M5[$705.15M]` | $705.15M |
| G6 | N05 · Pharmacy management software | Pakistan TD base | `Geo_Bridge!I2[$4.21M]` | $4.21M |
| H6 | N05 · Pharmacy management software | Initial SAM base | `D6[1]*G6[$4.21M]*Geo_Bridge!D2[0.6033]` | $2.54M |
| I6 | N05 · Pharmacy management software | GCC TD base | `Geo_Bridge!I3[$29.52M]+Geo_Bridge!I4[$14.75M]+Geo_Bridge!I5[$2.61M]+Geo_Bridge!I6[$3.66M]+Geo_Bridge!I7[883,628]+Geo_Bridge!I8[$1.39M]` | $52.81M |
| J6 | N05 · Pharmacy management software | GCC private-share weighted | `Geo_Bridge!I3[$29.52M]*Geo_Bridge!D3[0.2973]+Geo_Bridge!I4[$14.75M]*Geo_Bridge!D4[0.2943]+Geo_Bridge!I5[$2.61M]*Geo_Bridge!D5[0.1845]+Geo_Bridge!I6[$3.66M]*Geo_Bridge!D6[0.1244]+Geo_Bridge!I7[883,628]*Geo_Bridge!D7[0.4145]+Geo_Bridge!I8[$1.39M]*Geo_Bridge!D8[0.2062]` | $14.71M |
| K6 | N05 · Pharmacy management software | PK public portion | `G6[$4.21M]*(1-Geo_Bridge!D2[0.6033])` | $1.67M |
| L6 | N05 · Pharmacy management software | Expansion SAM base | `E6[1]*(J6[$14.71M]+K6[$1.67M]*D6[1])` | $16.38M |
| M6 | N05 · Pharmacy management software | US+UK+EU TD base | `Geo_Bridge!I9[$2.32B]+Geo_Bridge!I10[$188.67M]+Geo_Bridge!I11[$914.71M]` | $3.43B |
| N6 | N05 · Pharmacy management software | Long-term SAM base | `F6[1]*M6[$3.43B]` | $3.43B |
| G7 | N06 · Interoperability / data-exchange software | Pakistan TD base | `Geo_Bridge!J2[$2.11M]` | $2.11M |
| H7 | N06 · Interoperability / data-exchange software | Initial SAM base | `D7[0]*G7[$2.11M]*Geo_Bridge!D2[0.6033]` | 0 |
| I7 | N06 · Interoperability / data-exchange software | GCC TD base | `Geo_Bridge!J3[$14.82M]+Geo_Bridge!J4[$7.40M]+Geo_Bridge!J5[$1.31M]+Geo_Bridge!J6[$1.84M]+Geo_Bridge!J7[443,527]+Geo_Bridge!J8[697,006]` | $26.51M |
| J7 | N06 · Interoperability / data-exchange software | GCC private-share weighted | `Geo_Bridge!J3[$14.82M]*Geo_Bridge!D3[0.2973]+Geo_Bridge!J4[$7.40M]*Geo_Bridge!D4[0.2943]+Geo_Bridge!J5[$1.31M]*Geo_Bridge!D5[0.1845]+Geo_Bridge!J6[$1.84M]*Geo_Bridge!D6[0.1244]+Geo_Bridge!J7[443,527]*Geo_Bridge!D7[0.4145]+Geo_Bridge!J8[697,006]*Geo_Bridge!D8[0.2062]` | $7.38M |
| K7 | N06 · Interoperability / data-exchange software | PK public portion | `G7[$2.11M]*(1-Geo_Bridge!D2[0.6033])` | 837,499 |
| L7 | N06 · Interoperability / data-exchange software | Expansion SAM base | `E7[1]*(J7[$7.38M]+K7[837,499]*D7[0])` | $7.38M |
| M7 | N06 · Interoperability / data-exchange software | US+UK+EU TD base | `Geo_Bridge!J9[$1.17B]+Geo_Bridge!J10[$94.70M]+Geo_Bridge!J11[$459.13M]` | $1.72B |
| N7 | N06 · Interoperability / data-exchange software | Long-term SAM base | `F7[0]*M7[$1.72B]` | 0 |
| G8 | N07 · Revenue-cycle, billing & claims software | Pakistan TD base | `Geo_Bridge!K2[$9.43M]` | $9.43M |
| H8 | N07 · Revenue-cycle, billing & claims software | Initial SAM base | `D8[0]*G8[$9.43M]*Geo_Bridge!D2[0.6033]` | 0 |
| I8 | N07 · Revenue-cycle, billing & claims software | GCC TD base | `Geo_Bridge!K3[$66.21M]+Geo_Bridge!K4[$33.08M]+Geo_Bridge!K5[$5.84M]+Geo_Bridge!K6[$8.21M]+Geo_Bridge!K7[$1.98M]+Geo_Bridge!K8[$3.11M]` | $118.44M |
| J8 | N07 · Revenue-cycle, billing & claims software | GCC private-share weighted | `Geo_Bridge!K3[$66.21M]*Geo_Bridge!D3[0.2973]+Geo_Bridge!K4[$33.08M]*Geo_Bridge!D4[0.2943]+Geo_Bridge!K5[$5.84M]*Geo_Bridge!D5[0.1845]+Geo_Bridge!K6[$8.21M]*Geo_Bridge!D6[0.1244]+Geo_Bridge!K7[$1.98M]*Geo_Bridge!D7[0.4145]+Geo_Bridge!K8[$3.11M]*Geo_Bridge!D8[0.2062]` | $32.99M |
| K8 | N07 · Revenue-cycle, billing & claims software | PK public portion | `G8[$9.43M]*(1-Geo_Bridge!D2[0.6033])` | $3.74M |
| L8 | N07 · Revenue-cycle, billing & claims software | Expansion SAM base | `E8[1]*(J8[$32.99M]+K8[$3.74M]*D8[0])` | $32.99M |
| M8 | N07 · Revenue-cycle, billing & claims software | US+UK+EU TD base | `Geo_Bridge!K9[$5.21B]+Geo_Bridge!K10[$423.15M]+Geo_Bridge!K11[$2.05B]` | $7.68B |
| N8 | N07 · Revenue-cycle, billing & claims software | Long-term SAM base | `F8[0]*M8[$7.68B]` | 0 |
| G9 | N08 · Clinical AI documentation (medical + dental scribe) | Pakistan TD base | `Geo_Bridge!L2[940,414]` | 940,414 |
| H9 | N08 · Clinical AI documentation (medical + dental scribe) | Initial SAM base | `D9[0]*G9[940,414]*Geo_Bridge!D2[0.6033]` | 0 |
| I9 | N08 · Clinical AI documentation (medical + dental scribe) | GCC TD base | `Geo_Bridge!L3[$6.60M]+Geo_Bridge!L4[$3.30M]+Geo_Bridge!L5[582,526]+Geo_Bridge!L6[818,060]+Geo_Bridge!L7[197,564]+Geo_Bridge!L8[310,474]` | $11.81M |
| J9 | N08 · Clinical AI documentation (medical + dental scribe) | GCC private-share weighted | `Geo_Bridge!L3[$6.60M]*Geo_Bridge!D3[0.2973]+Geo_Bridge!L4[$3.30M]*Geo_Bridge!D4[0.2943]+Geo_Bridge!L5[582,526]*Geo_Bridge!D5[0.1845]+Geo_Bridge!L6[818,060]*Geo_Bridge!D6[0.1244]+Geo_Bridge!L7[197,564]*Geo_Bridge!D7[0.4145]+Geo_Bridge!L8[310,474]*Geo_Bridge!D8[0.2062]` | $3.29M |
| K9 | N08 · Clinical AI documentation (medical + dental scribe) | PK public portion | `G9[940,414]*(1-Geo_Bridge!D2[0.6033])` | 373,055 |
| L9 | N08 · Clinical AI documentation (medical + dental scribe) | Expansion SAM base | `E9[1]*(J9[$3.29M]+K9[373,055]*D9[0])` | $3.29M |
| M9 | N08 · Clinical AI documentation (medical + dental scribe) | US+UK+EU TD base | `Geo_Bridge!L9[$519.29M]+Geo_Bridge!L10[$42.18M]+Geo_Bridge!L11[$204.51M]` | $765.98M |
| N9 | N08 · Clinical AI documentation (medical + dental scribe) | Long-term SAM base | `F9[1]*M9[$765.98M]` | $765.98M |
| G10 | N09 · Patient engagement, communication & navigation software | Pakistan TD base | `Geo_Bridge!M2[$5.69M]` | $5.69M |
| H10 | N09 · Patient engagement, communication & navigation software | Initial SAM base | `D10[1]*G10[$5.69M]*Geo_Bridge!D2[0.6033]` | $3.43M |
| I10 | N09 · Patient engagement, communication & navigation software | GCC TD base | `Geo_Bridge!M3[$39.93M]+Geo_Bridge!M4[$19.95M]+Geo_Bridge!M5[$3.52M]+Geo_Bridge!M6[$4.95M]+Geo_Bridge!M7[$1.20M]+Geo_Bridge!M8[$1.88M]` | $71.43M |
| J10 | N09 · Patient engagement, communication & navigation software | GCC private-share weighted | `Geo_Bridge!M3[$39.93M]*Geo_Bridge!D3[0.2973]+Geo_Bridge!M4[$19.95M]*Geo_Bridge!D4[0.2943]+Geo_Bridge!M5[$3.52M]*Geo_Bridge!D5[0.1845]+Geo_Bridge!M6[$4.95M]*Geo_Bridge!D6[0.1244]+Geo_Bridge!M7[$1.20M]*Geo_Bridge!D7[0.4145]+Geo_Bridge!M8[$1.88M]*Geo_Bridge!D8[0.2062]` | $19.89M |
| K10 | N09 · Patient engagement, communication & navigation software | PK public portion | `G10[$5.69M]*(1-Geo_Bridge!D2[0.6033])` | $2.26M |
| L10 | N09 · Patient engagement, communication & navigation software | Expansion SAM base | `E10[1]*(J10[$19.89M]+K10[$2.26M]*D10[1])` | $22.15M |
| M10 | N09 · Patient engagement, communication & navigation software | US+UK+EU TD base | `Geo_Bridge!M9[$3.14B]+Geo_Bridge!M10[$255.19M]+Geo_Bridge!M11[$1.24B]` | $4.63B |
| N10 | N09 · Patient engagement, communication & navigation software | Long-term SAM base | `F10[1]*M10[$4.63B]` | $4.63B |
| G11 | N10 · Clinical decision support & evidence | Pakistan TD base | `Geo_Bridge!N2[$2.21M]` | $2.21M |
| H11 | N10 · Clinical decision support & evidence | Initial SAM base | `D11[0]*G11[$2.21M]*Geo_Bridge!D2[0.6033]` | 0 |
| I11 | N10 · Clinical decision support & evidence | GCC TD base | `Geo_Bridge!N3[$15.53M]+Geo_Bridge!N4[$7.76M]+Geo_Bridge!N5[$1.37M]+Geo_Bridge!N6[$1.92M]+Geo_Bridge!N7[464,809]+Geo_Bridge!N8[730,451]` | $27.78M |
| J11 | N10 · Clinical decision support & evidence | GCC private-share weighted | `Geo_Bridge!N3[$15.53M]*Geo_Bridge!D3[0.2973]+Geo_Bridge!N4[$7.76M]*Geo_Bridge!D4[0.2943]+Geo_Bridge!N5[$1.37M]*Geo_Bridge!D5[0.1845]+Geo_Bridge!N6[$1.92M]*Geo_Bridge!D6[0.1244]+Geo_Bridge!N7[464,809]*Geo_Bridge!D7[0.4145]+Geo_Bridge!N8[730,451]*Geo_Bridge!D8[0.2062]` | $7.74M |
| K11 | N10 · Clinical decision support & evidence | PK public portion | `G11[$2.21M]*(1-Geo_Bridge!D2[0.6033])` | 877,685 |
| L11 | N10 · Clinical decision support & evidence | Expansion SAM base | `E11[0]*(J11[$7.74M]+K11[877,685]*D11[0])` | 0 |
| M11 | N10 · Clinical decision support & evidence | US+UK+EU TD base | `Geo_Bridge!N9[$1.22B]+Geo_Bridge!N10[$99.24M]+Geo_Bridge!N11[$481.16M]` | $1.80B |
| N11 | N10 · Clinical decision support & evidence | Long-term SAM base | `F11[0]*M11[$1.80B]` | 0 |
| G12 | N11 · Healthcare ERP, inventory & supply-chain software | Pakistan TD base | `Geo_Bridge!O2[$3.29M]` | $3.29M |
| H12 | N11 · Healthcare ERP, inventory & supply-chain software | Initial SAM base | `D12[0]*G12[$3.29M]*Geo_Bridge!D2[0.6033]` | 0 |
| I12 | N11 · Healthcare ERP, inventory & supply-chain software | GCC TD base | `Geo_Bridge!O3[$23.11M]+Geo_Bridge!O4[$11.55M]+Geo_Bridge!O5[$2.04M]+Geo_Bridge!O6[$2.86M]+Geo_Bridge!O7[691,647]+Geo_Bridge!O8[$1.09M]` | $41.34M |
| J12 | N11 · Healthcare ERP, inventory & supply-chain software | GCC private-share weighted | `Geo_Bridge!O3[$23.11M]*Geo_Bridge!D3[0.2973]+Geo_Bridge!O4[$11.55M]*Geo_Bridge!D4[0.2943]+Geo_Bridge!O5[$2.04M]*Geo_Bridge!D5[0.1845]+Geo_Bridge!O6[$2.86M]*Geo_Bridge!D6[0.1244]+Geo_Bridge!O7[691,647]*Geo_Bridge!D7[0.4145]+Geo_Bridge!O8[$1.09M]*Geo_Bridge!D8[0.2062]` | $11.51M |
| K12 | N11 · Healthcare ERP, inventory & supply-chain software | PK public portion | `G12[$3.29M]*(1-Geo_Bridge!D2[0.6033])` | $1.31M |
| L12 | N11 · Healthcare ERP, inventory & supply-chain software | Expansion SAM base | `E12[1]*(J12[$11.51M]+K12[$1.31M]*D12[0])` | $11.51M |
| M12 | N11 · Healthcare ERP, inventory & supply-chain software | US+UK+EU TD base | `Geo_Bridge!O9[$1.82B]+Geo_Bridge!O10[$147.68M]+Geo_Bridge!O11[$715.97M]` | $2.68B |
| N12 | N11 · Healthcare ERP, inventory & supply-chain software | Long-term SAM base | `F12[0]*M12[$2.68B]` | 0 |
| G13 | TOTAL | Pakistan TD base | `SUM(G2:G12)` | $64.90M |
| H13 | TOTAL | Initial SAM base | `SUM(H2:H12)` | $28.30M |
| I13 | TOTAL | GCC TD base | `SUM(I2:I12)` | $814.85M |
| J13 | TOTAL | GCC private-share weighted | `SUM(J2:J12)` | $226.95M |
| K13 | TOTAL | PK public portion | `SUM(K2:K12)` | $25.75M |
| L13 | TOTAL | Expansion SAM base | `SUM(L2:L12)` | $237.82M |
| M13 | TOTAL | US+UK+EU TD base | `SUM(M2:M12)` | $52.86B |
| N13 | TOTAL | Long-term SAM base | `SUM(N2:N12)` | $21.65B |
| H21 | Initial SAM / Pakistan core TAM | Initial SAM base | `H13[$28.30M]/G13[$64.90M]` | 0.4361 |
| L22 | Expansion SAM / (GCC + PK) core TAM | Expansion SAM base | `L13[$237.82M]/(I13[$814.85M]+G13[$64.90M])` | 0.2703 |

### C.6 `SOM` (181 formulas)

> **12 Dec 2026:** SUPERSEDED on 12 Dec 2026 by `SOM_v2` (C.22). Kept for audit.

| Cell | Row | Column | Formula | Value |
|---|---|---|---|---|
| K2 | PK clinics (N02) · Pakistan | Active Y1 | `F2[30]` | 30 |
| L2 | PK clinics (N02) · Pakistan | Active Y2 | `K2[30]*(1-E2[0.2])+G2[100]` | 124 |
| M2 | PK clinics (N02) · Pakistan | Active Y3 | `L2[124]*(1-E2[0.2])+H2[200]` | 299.2 |
| N2 | PK clinics (N02) · Pakistan | Active Y4 | `M2[299.2]*(1-E2[0.2])+I2[350]` | 589.4 |
| O2 | PK clinics (N02) · Pakistan | Active Y5 | `N2[589.4]*(1-E2[0.2])+J2[500]` | 971.5 |
| P2 | PK clinics (N02) · Pakistan | ARR Y1 | `K2[30]*D2[150]` | 4,500 |
| Q2 | PK clinics (N02) · Pakistan | ARR Y3 | `M2[299.2]*D2[150]` | 44,880 |
| R2 | PK clinics (N02) · Pakistan | ARR Y5 | `O2[971.5]*D2[150]` | 145,723 |
| K3 | PK clinics (N02) · Pakistan | Active Y1 | `F3[60]` | 60 |
| L3 | PK clinics (N02) · Pakistan | Active Y2 | `K3[60]*(1-E3[0.15])+G3[200]` | 251 |
| M3 | PK clinics (N02) · Pakistan | Active Y3 | `L3[251]*(1-E3[0.15])+H3[450]` | 663.4 |
| N3 | PK clinics (N02) · Pakistan | Active Y4 | `M3[663.4]*(1-E3[0.15])+I3[800]` | 1,364 |
| O3 | PK clinics (N02) · Pakistan | Active Y5 | `N3[1,364]*(1-E3[0.15])+J3[1,200]` | 2,359 |
| P3 | PK clinics (N02) · Pakistan | ARR Y1 | `K3[60]*D3[250]` | 15,000 |
| Q3 | PK clinics (N02) · Pakistan | ARR Y3 | `M3[663.4]*D3[250]` | 165,838 |
| R3 | PK clinics (N02) · Pakistan | ARR Y5 | `O3[2,359]*D3[250]` | 589,818 |
| K4 | PK clinics (N02) · Pakistan | Active Y1 | `F4[100]` | 100 |
| L4 | PK clinics (N02) · Pakistan | Active Y2 | `K4[100]*(1-E4[0.1])+G4[400]` | 490 |
| M4 | PK clinics (N02) · Pakistan | Active Y3 | `L4[490]*(1-E4[0.1])+H4[900]` | 1,341 |
| N4 | PK clinics (N02) · Pakistan | Active Y4 | `M4[1,341]*(1-E4[0.1])+I4[1,600]` | 2,807 |
| O4 | PK clinics (N02) · Pakistan | Active Y5 | `N4[2,807]*(1-E4[0.1])+J4[2,500]` | 5,026 |
| P4 | PK clinics (N02) · Pakistan | ARR Y1 | `K4[100]*D4[400]` | 40,000 |
| Q4 | PK clinics (N02) · Pakistan | ARR Y3 | `M4[1,341]*D4[400]` | 536,400 |
| R4 | PK clinics (N02) · Pakistan | ARR Y5 | `O4[5,026]*D4[400]` | $2.01M |
| K5 | PK dental (N03) · Pakistan | Active Y1 | `F5[5]` | 5 |
| L5 | PK dental (N03) · Pakistan | Active Y2 | `K5[5]*(1-E5[0.2])+G5[15]` | 19 |
| M5 | PK dental (N03) · Pakistan | Active Y3 | `L5[19]*(1-E5[0.2])+H5[30]` | 45.2 |
| N5 | PK dental (N03) · Pakistan | Active Y4 | `M5[45.2]*(1-E5[0.2])+I5[50]` | 86.16 |
| O5 | PK dental (N03) · Pakistan | Active Y5 | `N5[86.16]*(1-E5[0.2])+J5[70]` | 138.9 |
| P5 | PK dental (N03) · Pakistan | ARR Y1 | `K5[5]*D5[150]` | 750 |
| Q5 | PK dental (N03) · Pakistan | ARR Y3 | `M5[45.2]*D5[150]` | 6,780 |
| R5 | PK dental (N03) · Pakistan | ARR Y5 | `O5[138.9]*D5[150]` | 20,839 |
| K6 | PK dental (N03) · Pakistan | Active Y1 | `F6[10]` | 10 |
| L6 | PK dental (N03) · Pakistan | Active Y2 | `K6[10]*(1-E6[0.15])+G6[40]` | 48.5 |
| M6 | PK dental (N03) · Pakistan | Active Y3 | `L6[48.5]*(1-E6[0.15])+H6[90]` | 131.2 |
| N6 | PK dental (N03) · Pakistan | Active Y4 | `M6[131.2]*(1-E6[0.15])+I6[150]` | 261.5 |
| O6 | PK dental (N03) · Pakistan | Active Y5 | `N6[261.5]*(1-E6[0.15])+J6[220]` | 442.3 |
| P6 | PK dental (N03) · Pakistan | ARR Y1 | `K6[10]*D6[250]` | 2,500 |
| Q6 | PK dental (N03) · Pakistan | ARR Y3 | `M6[131.2]*D6[250]` | 32,806 |
| R6 | PK dental (N03) · Pakistan | ARR Y5 | `O6[442.3]*D6[250]` | 110,578 |
| K7 | PK dental (N03) · Pakistan | Active Y1 | `F7[20]` | 20 |
| L7 | PK dental (N03) · Pakistan | Active Y2 | `K7[20]*(1-E7[0.1])+G7[80]` | 98 |
| M7 | PK dental (N03) · Pakistan | Active Y3 | `L7[98]*(1-E7[0.1])+H7[180]` | 268.2 |
| N7 | PK dental (N03) · Pakistan | Active Y4 | `M7[268.2]*(1-E7[0.1])+I7[300]` | 541.4 |
| O7 | PK dental (N03) · Pakistan | Active Y5 | `N7[541.4]*(1-E7[0.1])+J7[450]` | 937.2 |
| P7 | PK dental (N03) · Pakistan | ARR Y1 | `K7[20]*D7[400]` | 8,000 |
| Q7 | PK dental (N03) · Pakistan | ARR Y3 | `M7[268.2]*D7[400]` | 107,280 |
| R7 | PK dental (N03) · Pakistan | ARR Y5 | `O7[937.2]*D7[400]` | 374,897 |
| K8 | PK labs (N04) · Pakistan | Active Y1 | `F8[3]` | 3 |
| L8 | PK labs (N04) · Pakistan | Active Y2 | `K8[3]*(1-E8[0.2])+G8[8]` | 10.4 |
| M8 | PK labs (N04) · Pakistan | Active Y3 | `L8[10.4]*(1-E8[0.2])+H8[15]` | 23.32 |
| N8 | PK labs (N04) · Pakistan | Active Y4 | `M8[23.32]*(1-E8[0.2])+I8[25]` | 43.66 |
| O8 | PK labs (N04) · Pakistan | Active Y5 | `N8[43.66]*(1-E8[0.2])+J8[35]` | 69.92 |
| P8 | PK labs (N04) · Pakistan | ARR Y1 | `K8[3]*D8[600]` | 1,800 |
| Q8 | PK labs (N04) · Pakistan | ARR Y3 | `M8[23.32]*D8[600]` | 13,992 |
| R8 | PK labs (N04) · Pakistan | ARR Y5 | `O8[69.92]*D8[600]` | 41,955 |
| K9 | PK labs (N04) · Pakistan | Active Y1 | `F9[5]` | 5 |
| L9 | PK labs (N04) · Pakistan | Active Y2 | `K9[5]*(1-E9[0.15])+G9[20]` | 24.25 |
| M9 | PK labs (N04) · Pakistan | Active Y3 | `L9[24.25]*(1-E9[0.15])+H9[45]` | 65.61 |
| N9 | PK labs (N04) · Pakistan | Active Y4 | `M9[65.61]*(1-E9[0.15])+I9[80]` | 135.8 |
| O9 | PK labs (N04) · Pakistan | Active Y5 | `N9[135.8]*(1-E9[0.15])+J9[120]` | 235.4 |
| P9 | PK labs (N04) · Pakistan | ARR Y1 | `K9[5]*D9[900]` | 4,500 |
| Q9 | PK labs (N04) · Pakistan | ARR Y3 | `M9[65.61]*D9[900]` | 59,051 |
| R9 | PK labs (N04) · Pakistan | ARR Y5 | `O9[235.4]*D9[900]` | 211,865 |
| K10 | PK labs (N04) · Pakistan | Active Y1 | `F10[10]` | 10 |
| L10 | PK labs (N04) · Pakistan | Active Y2 | `K10[10]*(1-E10[0.1])+G10[40]` | 49 |
| M10 | PK labs (N04) · Pakistan | Active Y3 | `L10[49]*(1-E10[0.1])+H10[90]` | 134.1 |
| N10 | PK labs (N04) · Pakistan | Active Y4 | `M10[134.1]*(1-E10[0.1])+I10[160]` | 280.7 |
| O10 | PK labs (N04) · Pakistan | Active Y5 | `N10[280.7]*(1-E10[0.1])+J10[240]` | 492.6 |
| P10 | PK labs (N04) · Pakistan | ARR Y1 | `K10[10]*D10[1,500]` | 15,000 |
| Q10 | PK labs (N04) · Pakistan | ARR Y3 | `M10[134.1]*D10[1,500]` | 201,150 |
| R10 | PK labs (N04) · Pakistan | ARR Y5 | `O10[492.6]*D10[1,500]` | 738,932 |
| K11 | PK pharmacies (N05) · Pakistan | Active Y1 | `F11[10]` | 10 |
| L11 | PK pharmacies (N05) · Pakistan | Active Y2 | `K11[10]*(1-E11[0.25])+G11[40]` | 47.5 |
| M11 | PK pharmacies (N05) · Pakistan | Active Y3 | `L11[47.5]*(1-E11[0.25])+H11[100]` | 135.6 |
| N11 | PK pharmacies (N05) · Pakistan | Active Y4 | `M11[135.6]*(1-E11[0.25])+I11[180]` | 281.7 |
| O11 | PK pharmacies (N05) · Pakistan | Active Y5 | `N11[281.7]*(1-E11[0.25])+J11[250]` | 461.3 |
| P11 | PK pharmacies (N05) · Pakistan | ARR Y1 | `K11[10]*D11[60]` | 600 |
| Q11 | PK pharmacies (N05) · Pakistan | ARR Y3 | `M11[135.6]*D11[60]` | 8,138 |
| R11 | PK pharmacies (N05) · Pakistan | ARR Y5 | `O11[461.3]*D11[60]` | 27,677 |
| K12 | PK pharmacies (N05) · Pakistan | Active Y1 | `F12[20]` | 20 |
| L12 | PK pharmacies (N05) · Pakistan | Active Y2 | `K12[20]*(1-E12[0.18])+G12[100]` | 116.4 |
| M12 | PK pharmacies (N05) · Pakistan | Active Y3 | `L12[116.4]*(1-E12[0.18])+H12[250]` | 345.4 |
| N12 | PK pharmacies (N05) · Pakistan | Active Y4 | `M12[345.4]*(1-E12[0.18])+I12[450]` | 733.3 |
| O12 | PK pharmacies (N05) · Pakistan | Active Y5 | `N12[733.3]*(1-E12[0.18])+J12[700]` | 1,301 |
| P12 | PK pharmacies (N05) · Pakistan | ARR Y1 | `K12[20]*D12[100]` | 2,000 |
| Q12 | PK pharmacies (N05) · Pakistan | ARR Y3 | `M12[345.4]*D12[100]` | 34,545 |
| R12 | PK pharmacies (N05) · Pakistan | ARR Y5 | `O12[1,301]*D12[100]` | 130,128 |
| K13 | PK pharmacies (N05) · Pakistan | Active Y1 | `F13[50]` | 50 |
| L13 | PK pharmacies (N05) · Pakistan | Active Y2 | `K13[50]*(1-E13[0.12])+G13[250]` | 294 |
| M13 | PK pharmacies (N05) · Pakistan | Active Y3 | `L13[294]*(1-E13[0.12])+H13[600]` | 858.7 |
| N13 | PK pharmacies (N05) · Pakistan | Active Y4 | `M13[858.7]*(1-E13[0.12])+I13[1,000]` | 1,756 |
| O13 | PK pharmacies (N05) · Pakistan | Active Y5 | `N13[1,756]*(1-E13[0.12])+J13[1,500]` | 3,045 |
| P13 | PK pharmacies (N05) · Pakistan | ARR Y1 | `K13[50]*D13[180]` | 9,000 |
| Q13 | PK pharmacies (N05) · Pakistan | ARR Y3 | `M13[858.7]*D13[180]` | 154,570 |
| R13 | PK pharmacies (N05) · Pakistan | ARR Y5 | `O13[3,045]*D13[180]` | 548,099 |
| K14 | PK hospitals (N01) · Pakistan | Active Y1 | `F14[1]` | 1 |
| L14 | PK hospitals (N01) · Pakistan | Active Y2 | `K14[1]*(1-E14[0.1])+G14[1]` | 1.9 |
| M14 | PK hospitals (N01) · Pakistan | Active Y3 | `L14[1.9]*(1-E14[0.1])+H14[2]` | 3.71 |
| N14 | PK hospitals (N01) · Pakistan | Active Y4 | `M14[3.71]*(1-E14[0.1])+I14[3]` | 6.339 |
| O14 | PK hospitals (N01) · Pakistan | Active Y5 | `N14[6.339]*(1-E14[0.1])+J14[4]` | 9.705 |
| P14 | PK hospitals (N01) · Pakistan | ARR Y1 | `K14[1]*D14[3,000]` | 3,000 |
| Q14 | PK hospitals (N01) · Pakistan | ARR Y3 | `M14[3.71]*D14[3,000]` | 11,130 |
| R14 | PK hospitals (N01) · Pakistan | ARR Y5 | `O14[9.705]*D14[3,000]` | 29,115 |
| K15 | PK hospitals (N01) · Pakistan | Active Y1 | `F15[1]` | 1 |
| L15 | PK hospitals (N01) · Pakistan | Active Y2 | `K15[1]*(1-E15[0.08])+G15[3]` | 3.92 |
| M15 | PK hospitals (N01) · Pakistan | Active Y3 | `L15[3.92]*(1-E15[0.08])+H15[6]` | 9.606 |
| N15 | PK hospitals (N01) · Pakistan | Active Y4 | `M15[9.606]*(1-E15[0.08])+I15[10]` | 18.84 |
| O15 | PK hospitals (N01) · Pakistan | Active Y5 | `N15[18.84]*(1-E15[0.08])+J15[15]` | 32.33 |
| P15 | PK hospitals (N01) · Pakistan | ARR Y1 | `K15[1]*D15[6,000]` | 6,000 |
| Q15 | PK hospitals (N01) · Pakistan | ARR Y3 | `M15[9.606]*D15[6,000]` | 57,638 |
| R15 | PK hospitals (N01) · Pakistan | ARR Y5 | `O15[32.33]*D15[6,000]` | 193,985 |
| K16 | PK hospitals (N01) · Pakistan | Active Y1 | `F16[2]` | 2 |
| L16 | PK hospitals (N01) · Pakistan | Active Y2 | `K16[2]*(1-E16[0.05])+G16[6]` | 7.9 |
| M16 | PK hospitals (N01) · Pakistan | Active Y3 | `L16[7.9]*(1-E16[0.05])+H16[12]` | 19.5 |
| N16 | PK hospitals (N01) · Pakistan | Active Y4 | `M16[19.5]*(1-E16[0.05])+I16[20]` | 38.53 |
| O16 | PK hospitals (N01) · Pakistan | Active Y5 | `N16[38.53]*(1-E16[0.05])+J16[30]` | 66.6 |
| P16 | PK hospitals (N01) · Pakistan | ARR Y1 | `K16[2]*D16[12,000]` | 24,000 |
| Q16 | PK hospitals (N01) · Pakistan | ARR Y3 | `M16[19.5]*D16[12,000]` | 234,060 |
| R16 | PK hospitals (N01) · Pakistan | ARR Y5 | `O16[66.6]*D16[12,000]` | 799,239 |
| K17 | GCC clinics (N02) · GCC | Active Y1 | `F17[0]` | 0 |
| L17 | GCC clinics (N02) · GCC | Active Y2 | `K17[0]*(1-E17[0.15])+G17[0]` | 0 |
| M17 | GCC clinics (N02) · GCC | Active Y3 | `L17[0]*(1-E17[0.15])+H17[0]` | 0 |
| N17 | GCC clinics (N02) · GCC | Active Y4 | `M17[0]*(1-E17[0.15])+I17[10]` | 10 |
| O17 | GCC clinics (N02) · GCC | Active Y5 | `N17[10]*(1-E17[0.15])+J17[30]` | 38.5 |
| P17 | GCC clinics (N02) · GCC | ARR Y1 | `K17[0]*D17[1,000]` | 0 |
| Q17 | GCC clinics (N02) · GCC | ARR Y3 | `M17[0]*D17[1,000]` | 0 |
| R17 | GCC clinics (N02) · GCC | ARR Y5 | `O17[38.5]*D17[1,000]` | 38,500 |
| K18 | GCC clinics (N02) · GCC | Active Y1 | `F18[0]` | 0 |
| L18 | GCC clinics (N02) · GCC | Active Y2 | `K18[0]*(1-E18[0.12])+G18[0]` | 0 |
| M18 | GCC clinics (N02) · GCC | Active Y3 | `L18[0]*(1-E18[0.12])+H18[20]` | 20 |
| N18 | GCC clinics (N02) · GCC | Active Y4 | `M18[20]*(1-E18[0.12])+I18[60]` | 77.6 |
| O18 | GCC clinics (N02) · GCC | Active Y5 | `N18[77.6]*(1-E18[0.12])+J18[120]` | 188.3 |
| P18 | GCC clinics (N02) · GCC | ARR Y1 | `K18[0]*D18[1,500]` | 0 |
| Q18 | GCC clinics (N02) · GCC | ARR Y3 | `M18[20]*D18[1,500]` | 30,000 |
| R18 | GCC clinics (N02) · GCC | ARR Y5 | `O18[188.3]*D18[1,500]` | 282,432 |
| K19 | GCC clinics (N02) · GCC | Active Y1 | `F19[0]` | 0 |
| L19 | GCC clinics (N02) · GCC | Active Y2 | `K19[0]*(1-E19[0.08])+G19[10]` | 10 |
| M19 | GCC clinics (N02) · GCC | Active Y3 | `L19[10]*(1-E19[0.08])+H19[50]` | 59.2 |
| N19 | GCC clinics (N02) · GCC | Active Y4 | `M19[59.2]*(1-E19[0.08])+I19[150]` | 204.5 |
| O19 | GCC clinics (N02) · GCC | Active Y5 | `N19[204.5]*(1-E19[0.08])+J19[300]` | 488.1 |
| P19 | GCC clinics (N02) · GCC | ARR Y1 | `K19[0]*D19[2,400]` | 0 |
| Q19 | GCC clinics (N02) · GCC | ARR Y3 | `M19[59.2]*D19[2,400]` | 142,080 |
| R19 | GCC clinics (N02) · GCC | ARR Y5 | `O19[488.1]*D19[2,400]` | $1.17M |
| K20 | GCC labs (N04) · GCC | Active Y1 | `F20[0]` | 0 |
| L20 | GCC labs (N04) · GCC | Active Y2 | `K20[0]*(1-E20[0.15])+G20[0]` | 0 |
| M20 | GCC labs (N04) · GCC | Active Y3 | `L20[0]*(1-E20[0.15])+H20[0]` | 0 |
| N20 | GCC labs (N04) · GCC | Active Y4 | `M20[0]*(1-E20[0.15])+I20[2]` | 2 |
| O20 | GCC labs (N04) · GCC | Active Y5 | `N20[2]*(1-E20[0.15])+J20[5]` | 6.7 |
| P20 | GCC labs (N04) · GCC | ARR Y1 | `K20[0]*D20[8,000]` | 0 |
| Q20 | GCC labs (N04) · GCC | ARR Y3 | `M20[0]*D20[8,000]` | 0 |
| R20 | GCC labs (N04) · GCC | ARR Y5 | `O20[6.7]*D20[8,000]` | 53,600 |
| K21 | GCC labs (N04) · GCC | Active Y1 | `F21[0]` | 0 |
| L21 | GCC labs (N04) · GCC | Active Y2 | `K21[0]*(1-E21[0.12])+G21[0]` | 0 |
| M21 | GCC labs (N04) · GCC | Active Y3 | `L21[0]*(1-E21[0.12])+H21[3]` | 3 |
| N21 | GCC labs (N04) · GCC | Active Y4 | `M21[3]*(1-E21[0.12])+I21[8]` | 10.64 |
| O21 | GCC labs (N04) · GCC | Active Y5 | `N21[10.64]*(1-E21[0.12])+J21[15]` | 24.36 |
| P21 | GCC labs (N04) · GCC | ARR Y1 | `K21[0]*D21[10,800]` | 0 |
| Q21 | GCC labs (N04) · GCC | ARR Y3 | `M21[3]*D21[10,800]` | 32,400 |
| R21 | GCC labs (N04) · GCC | ARR Y5 | `O21[24.36]*D21[10,800]` | 263,123 |
| K22 | GCC labs (N04) · GCC | Active Y1 | `F22[0]` | 0 |
| L22 | GCC labs (N04) · GCC | Active Y2 | `K22[0]*(1-E22[0.08])+G22[2]` | 2 |
| M22 | GCC labs (N04) · GCC | Active Y3 | `L22[2]*(1-E22[0.08])+H22[6]` | 7.84 |
| N22 | GCC labs (N04) · GCC | Active Y4 | `M22[7.84]*(1-E22[0.08])+I22[15]` | 22.21 |
| O22 | GCC labs (N04) · GCC | Active Y5 | `N22[22.21]*(1-E22[0.08])+J22[30]` | 50.44 |
| P22 | GCC labs (N04) · GCC | ARR Y1 | `K22[0]*D22[16,000]` | 0 |
| Q22 | GCC labs (N04) · GCC | ARR Y3 | `M22[7.84]*D22[16,000]` | 125,440 |
| R22 | GCC labs (N04) · GCC | ARR Y5 | `O22[50.44]*D22[16,000]` | 806,972 |
| P24 | TOTAL Conservative | ARR Y1 | `P2[4,500]+P5[750]+P8[1,800]+P11[600]+P14[3,000]+P17[0]+P20[0]` | 10,650 |
| Q24 | TOTAL Conservative | ARR Y3 | `Q2[44,880]+Q5[6,780]+Q8[13,992]+Q11[8,138]+Q14[11,130]+Q17[0]+Q20[0]` | 84,920 |
| R24 | TOTAL Conservative | ARR Y5 | `R2[145,723]+R5[20,839]+R8[41,955]+R11[27,677]+R14[29,115]+R17[38,500]+R20[53,600]` | 357,410 |
| P25 | TOTAL Base | ARR Y1 | `P3[15,000]+P6[2,500]+P9[4,500]+P12[2,000]+P15[6,000]+P18[0]+P21[0]` | 30,000 |
| Q25 | TOTAL Base | ARR Y3 | `Q3[165,838]+Q6[32,806]+Q9[59,051]+Q12[34,545]+Q15[57,638]+Q18[30,000]+Q21[32,400]` | 412,278 |
| R25 | TOTAL Base | ARR Y5 | `R3[589,818]+R6[110,578]+R9[211,865]+R12[130,128]+R15[193,985]+R18[282,432]+R21[263,123]` | $1.78M |
| P26 | TOTAL Upside | ARR Y1 | `P4[40,000]+P7[8,000]+P10[15,000]+P13[9,000]+P16[24,000]+P19[0]+P22[0]` | 96,000 |
| Q26 | TOTAL Upside | ARR Y3 | `Q4[536,400]+Q7[107,280]+Q10[201,150]+Q13[154,570]+Q16[234,060]+Q19[142,080]+Q22[125,440]` | $1.50M |
| R26 | TOTAL Upside | ARR Y5 | `R4[$2.01M]+R7[374,897]+R10[738,932]+R13[548,099]+R16[799,239]+R19[$1.17M]+R22[806,972]` | $6.45M |
| F28 | Capacity check (base): total new logos Y5 | New Y1 | `J3[1,200]+J6[220]+J9[120]+J12[700]+J15[15]+J18[120]+J21[15]` | 2,390 |
| F30 | Implied implementation FTE in Y5 | New Y1 | `F28[2,390]/F29[250]` | 9.56 |
| F31 | Base SOM Y5 / Initial+Expansion SAM | New Y1 | `R25[$1.78M]/(SAM!H13[$28.30M]+SAM!L13[$237.82M])` | 0.006696 |
| F32 | Base SOM Y5 / Initial SAM (Pakistan lines only) | New Y1 | `(R3[589,818]+R6[110,578]+R9[211,865]+R12[130,128]+R15[193,985])/SAM!H13[$28.30M]` | 0.04369 |

### C.7 `Growth` (15 formulas)

| Cell | Row | Column | Formula | Value |
|---|---|---|---|---|
| I2 | N01 · HIS-MOR | Implied CAGR check | `(F2[$89.75B]/D2[$65.47B])^(1/(E2[2,031]-2026))-1` | 0.06512 |
| I3 | N01 · HIS-GVR | Implied CAGR check | `(F3[$89.20B]/D3[$57.80B])^(1/(E3[2,033]-2026))-1` | 0.06395 |
| I4 | N02 · EHR-GVR | Implied CAGR check | `(F4[$61.20B]/D4[$37.50B])^(1/(E4[2,035]-2026))-1` | 0.05593 |
| I5 | N02 · PMS-MOR | Implied CAGR check | `(F5[$20.75B]/D5[$13.81B])^(1/(E5[2,031]-2026))-1` | 0.08484 |
| I6 | N03 · DENT-MOR | Implied CAGR check | `(F6[$4.44B]/D6[$2.62B])^(1/(E6[2,031]-2026))-1` | 0.1113 |
| I7 | N04 · LIS-MOR | Implied CAGR check | `(F7[$4.90B]/D7[$2.65B])^(1/(E7[2,031]-2026))-1` | 0.1308 |
| I8 | N05 · PHINV-GVR | Implied CAGR check | `(F8[$13.00B]/D8[$7.70B])^(1/(E8[2,033]-2026))-1` | 0.07769 |
| I9 | N06 · INTEROP-MOR | Implied CAGR check | `(F9[$9.57B]/D9[$5.61B])^(1/(E9[2,031]-2026))-1` | 0.1127 |
| I10 | N07 · RCM-MOR | Implied CAGR check | `(F10[$154.39B]/D10[$95.22B])^(1/(E10[2,031]-2026))-1` | 0.1015 |
| I11 | N08 · AIDOC-MOR | Implied CAGR check | `(F11[$3.05B]/D11[$1.15B])^(1/(E11[2,031]-2026))-1` | 0.2154 |
| I12 | N08 · AICONV-GVR | Implied CAGR check | `(F12[$4.19B]/D12[$839.80M])^(1/(E12[2,033]-2026))-1` | 0.258 |
| I13 | N09 · PE-MOR | Implied CAGR check | `(F13[$61.64B]/D13[$32.59B])^(1/(E13[2,031]-2026))-1` | 0.1359 |
| I14 | N10 · CDSS-FBI | Implied CAGR check | `(F14[$9.18B]/D14[$4.45B])^(1/(E14[2,034]-2026))-1` | 0.09474 |
| I15 | N11 · ERP-MOR | Implied CAGR check | `(F15[$12.75B]/D15[$6.60B])^(1/(E15[2,031]-2026))-1` | 0.1408 |
| I16 | N16 · RWE-MOR | Implied CAGR check | `(F16[$6.04B]/D16[$2.84B])^(1/(E16[2,031]-2026))-1` | 0.1629 |

### C.8 `RC_TD_Global` (22 formulas)

| Cell | Row | Column | Formula | Value |
|---|---|---|---|---|
| C2 | A Software · Claims & denial software (provider RCM software x claims/ | Conservative | `RCM_2026*(1-RCM_SERV)*RCM_CDM*(1-RCM_HOSP)` | $2.50B |
| D2 | A Software · Claims & denial software (provider RCM software x claims/ | Base | `RCM_2026*(1-RCM_SERV)*RCM_CDM` | $7.22B |
| E2 | A Software · Claims & denial software (provider RCM software x claims/ | High | `CLAIM_2026*CLAIM_SW` | $20.15B |
| C3 | A Software · Coding software (CAC / AI coding tools) | Conservative | `AICODE_MOR*(1-AICODE_OUT)` | $926.12M |
| D3 | A Software · Coding software (CAC / AI coding tools) | Base | `CAC_2025` | $6.36B |
| E3 | A Software · Coding software (CAC / AI coding tools) | High | `CAC_2025+AICODE_MOR*(1-AICODE_OUT)` | $7.29B |
| C4 | B Automatable labour · Outsourced medical coding services | Conservative | `CODE_2026*CODE_OUT*(1-CODE_HOSP)` | $9.81B |
| D4 | B Automatable labour · Outsourced medical coding services | Base | `CODE_2026*CODE_OUT` | $16.38B |
| E4 | B Automatable labour · Outsourced medical coding services | High | `CODE_2026*CODE_OUT` | $16.38B |
| C5 | B Automatable labour · Outsourced claims & denial services | Conservative | `RCM_2026*RCM_SERV*RCM_CDM*(1-RCM_HOSP)` | $8.51B |
| D5 | B Automatable labour · Outsourced claims & denial services | Base | `RCM_2026*RCM_SERV*RCM_CDM` | $24.58B |
| E5 | B Automatable labour · Outsourced claims & denial services | High | `RCM_2026*RCM_SERV*RCM_CDM` | $24.58B |
| C6 | A · TOTAL SOFTWARE (pool A) | Conservative | `SUM(C2:C3)` | $3.42B |
| D6 | A · TOTAL SOFTWARE (pool A) | Base | `SUM(D2:D3)` | $13.58B |
| E6 | A · TOTAL SOFTWARE (pool A) | High | `SUM(E2:E3)` | $27.44B |
| C7 | B · TOTAL AUTOMATABLE OUTSOURCED LABOUR (pool B) | Conservative | `SUM(C4:C5)` | $18.31B |
| D7 | B · TOTAL AUTOMATABLE OUTSOURCED LABOUR (pool B) | Base | `SUM(D4:D5)` | $40.96B |
| E7 | B · TOTAL AUTOMATABLE OUTSOURCED LABOUR (pool B) | High | `SUM(E4:E5)` | $40.96B |
| C8 | A+B · STREAM TOTAL (software + automatable outsourced spend) | Conservative | `C6[$3.42B]+C7[$18.31B]` | $21.74B |
| D8 | A+B · STREAM TOTAL (software + automatable outsourced spend) | Base | `D6[$13.58B]+D7[$40.96B]` | $54.54B |
| E8 | A+B · STREAM TOTAL (software + automatable outsourced spend) | High | `E6[$27.44B]+E7[$40.96B]` | $68.40B |
| C11 | Denials software (Fortune) as share of base claims & denial software | Conservative | `DEN_2026/D2[$7.22B]` | 0.2064 |

### C.9 `RC_TD_Regions` (38 formulas)

| Cell | Row | Column | Formula | Value |
|---|---|---|---|---|
| B2 | United States | Share base (Fortune denials, this stream's own geo | `SH_US` | 0.5648 |
| C2 | United States | Share alt (WHO health-spend share) | `CHE_US` | 0.4516 |
| D2 | United States | Software base | `B2[0.5648]*RC_TD_Global!D6[$13.58B]` | $7.67B |
| E2 | United States | Software range (cons-high, base share) | `TEXT(B2[0.5648]*RC_TD_Global!C6[$3.42B]/1e9,"0.00")&" - "&TEXT(B2[0.5648]*RC_TD_Global!E6[$27.44B]/1e9,"0.00")&" $B"` | 1.93 - 15.50 $B |
| F2 | United States | Automatable labour base | `B2[0.5648]*RC_TD_Global!D7[$40.96B]` | $23.13B |
| G2 | United States | Labour range (cons-high) | `TEXT(B2[0.5648]*RC_TD_Global!C7[$18.31B]/1e9,"0.00")&" - "&TEXT(B2[0.5648]*RC_TD_Global!E7[$40.96B]/1e9,"0.00")&" $B"` | 10.34 - 23.13 $B |
| H2 | United States | Stream total base | `D2[$7.67B]+F2[$23.13B]` | $30.80B |
| I2 | United States | Stream total - alt share (sensitivity) | `C2[0.4516]*RC_TD_Global!D8[$54.54B]` | $24.63B |
| B3 | United Kingdom | Share base (Fortune denials, this stream's own geo | `SH_UK` | 0.0286 |
| C3 | United Kingdom | Share alt (WHO health-spend share) | `CHE_UK` | 0.0367 |
| D3 | United Kingdom | Software base | `B3[0.0286]*RC_TD_Global!D6[$13.58B]` | $388.37M |
| E3 | United Kingdom | Software range (cons-high, base share) | `TEXT(B3[0.0286]*RC_TD_Global!C6[$3.42B]/1e9,"0.00")&" - "&TEXT(B3[0.0286]*RC_TD_Global!E6[$27.44B]/1e9,"0.00")&" $B"` | 0.10 - 0.78 $B |
| F3 | United Kingdom | Automatable labour base | `B3[0.0286]*RC_TD_Global!D7[$40.96B]` | $1.17B |
| G3 | United Kingdom | Labour range (cons-high) | `TEXT(B3[0.0286]*RC_TD_Global!C7[$18.31B]/1e9,"0.00")&" - "&TEXT(B3[0.0286]*RC_TD_Global!E7[$40.96B]/1e9,"0.00")&" $B"` | 0.52 - 1.17 $B |
| H3 | United Kingdom | Stream total base | `D3[$388.37M]+F3[$1.17B]` | $1.56B |
| I3 | United Kingdom | Stream total - alt share (sensitivity) | `C3[0.0367]*RC_TD_Global!D8[$54.54B]` | $2.00B |
| B4 | EU-27 | Share base (Fortune denials, this stream's own geo | `SH_EUROPE-SH_UK` | 0.1593 |
| C4 | EU-27 | Share alt (WHO health-spend share) | `CHE_EU` | 0.1778 |
| D4 | EU-27 | Software base | `B4[0.1593]*RC_TD_Global!D6[$13.58B]` | $2.16B |
| E4 | EU-27 | Software range (cons-high, base share) | `TEXT(B4[0.1593]*RC_TD_Global!C6[$3.42B]/1e9,"0.00")&" - "&TEXT(B4[0.1593]*RC_TD_Global!E6[$27.44B]/1e9,"0.00")&" $B"` | 0.55 - 4.37 $B |
| F4 | EU-27 | Automatable labour base | `B4[0.1593]*RC_TD_Global!D7[$40.96B]` | $6.53B |
| G4 | EU-27 | Labour range (cons-high) | `TEXT(B4[0.1593]*RC_TD_Global!C7[$18.31B]/1e9,"0.00")&" - "&TEXT(B4[0.1593]*RC_TD_Global!E7[$40.96B]/1e9,"0.00")&" $B"` | 2.92 - 6.53 $B |
| H4 | EU-27 | Stream total base | `D4[$2.16B]+F4[$6.53B]` | $8.69B |
| I4 | EU-27 | Stream total - alt share (sensitivity) | `C4[0.1778]*RC_TD_Global!D8[$54.54B]` | $9.70B |
| B5 | GCC (6) | Share base (Fortune denials, this stream's own geo | `SH_GCC` | 0.0134 |
| C5 | GCC (6) | Share alt (WHO health-spend share) | `CHE_GCC` | 0.0103 |
| D5 | GCC (6) | Software base | `B5[0.0134]*RC_TD_Global!D6[$13.58B]` | $181.96M |
| E5 | GCC (6) | Software range (cons-high, base share) | `TEXT(B5[0.0134]*RC_TD_Global!C6[$3.42B]/1e9,"0.00")&" - "&TEXT(B5[0.0134]*RC_TD_Global!E6[$27.44B]/1e9,"0.00")&" $B"` | 0.05 - 0.37 $B |
| F5 | GCC (6) | Automatable labour base | `B5[0.0134]*RC_TD_Global!D7[$40.96B]` | $548.88M |
| G5 | GCC (6) | Labour range (cons-high) | `TEXT(B5[0.0134]*RC_TD_Global!C7[$18.31B]/1e9,"0.00")&" - "&TEXT(B5[0.0134]*RC_TD_Global!E7[$40.96B]/1e9,"0.00")&" $B"` | 0.25 - 0.55 $B |
| H5 | GCC (6) | Stream total base | `D5[$181.96M]+F5[$548.88M]` | $730.84M |
| I5 | GCC (6) | Stream total - alt share (sensitivity) | `C5[0.0103]*RC_TD_Global!D8[$54.54B]` | $561.77M |
| B6 | Global | Share base (Fortune denials, this stream's own geo | `1` | 1 |
| C6 | Global | Share alt (WHO health-spend share) | `1` | 1 |
| D6 | Global | Software base | `RC_TD_Global!D6[$13.58B]` | $13.58B |
| F6 | Global | Automatable labour base | `RC_TD_Global!D7[$40.96B]` | $40.96B |
| H6 | Global | Stream total base | `RC_TD_Global!D8[$54.54B]` | $54.54B |
| I6 | Global | Stream total - alt share (sensitivity) | `RC_TD_Global!D8[$54.54B]` | $54.54B |

### C.10 `RC_BottomUp` (28 formulas)

| Cell | Row | Column | Formula | Value |
|---|---|---|---|---|
| C2 | United States · Denial rework labour (claims x denial rate x cost to f | Volume | `US_CLAIMS*US_DENRATE` | $450.00M |
| E2 | United States · Denial rework labour (claims x denial rate x cost to f | Price / cost per unit (USD) | `US_DENCOST` | 43.84 |
| F2 | United States · Denial rework labour (claims x denial rate x cost to f | Annual spend (USD) | `C2[$450.00M]*E2[43.84]` | $19.73B |
| C3 | United States · Denial rework labour - high ($57/claim, 2023) | Volume | `C2[$450.00M]` | $450.00M |
| E3 | United States · Denial rework labour - high ($57/claim, 2023) | Price / cost per unit (USD) | `US_DENCOST_HI` | 57 |
| F3 | United States · Denial rework labour - high ($57/claim, 2023) | Annual spend (USD) | `C3[$450.00M]*E3[57]` | $25.65B |
| C4 | United States · In-house coding labour (coders x median wage) | Volume | `US_CODERS` | 200,700 |
| E4 | United States · In-house coding labour (coders x median wage) | Price / cost per unit (USD) | `US_CODER_PAY` | 51,140 |
| F4 | United States · In-house coding labour (coders x median wage) | Annual spend (USD) | `C4[200,700]*E4[51,140]` | $10.26B |
| C5 | United States · Claims software floor (clearinghouse fee per claim) | Volume | `US_CLAIMS` | $3.00B |
| E5 | United States · Claims software floor (clearinghouse fee per claim) | Price / cost per unit (USD) | `CLR_FEE` | 0.25 |
| F5 | United States · Claims software floor (clearinghouse fee per claim) | Annual spend (USD) | `C5[$3.00B]*E5[0.25]` | $750.00M |
| C6 | GCC (6) · All claims-admin spend (software+services) | Volume | `GCC_CLAIMS_KSA+GCC_CLAIMS_UAE+GCC_CLAIMS_OTH` | $209.00M |
| E6 | GCC (6) · All claims-admin spend (software+services) | Price / cost per unit (USD) | `GCC_COST_CLAIM` | 2.382 |
| F6 | GCC (6) · All claims-admin spend (software+services) | Annual spend (USD) | `C6[$209.00M]*E6[2.382]` | $497.84M |
| C7 | GCC (6) ·   of which software | Volume | `C6[$209.00M]` | $209.00M |
| E7 | GCC (6) ·   of which software | Price / cost per unit (USD) | `GCC_COST_CLAIM*GCC_SW` | 0.4049 |
| F7 | GCC (6) ·   of which software | Annual spend (USD) | `C7[$209.00M]*E7[0.4049]` | $84.63M |
| C8 | GCC (6) · Claims software at US clearinghouse list price (cross-check) | Volume | `C6[$209.00M]` | $209.00M |
| E8 | GCC (6) · Claims software at US clearinghouse list price (cross-check) | Price / cost per unit (USD) | `CLR_FEE` | 0.25 |
| F8 | GCC (6) · Claims software at US clearinghouse list price (cross-check) | Annual spend (USD) | `C8[$209.00M]*E8[0.25]` | $52.25M |
| C9 | United Kingdom · Volume only: NHS England coded episodes | Volume | `UK_FCE` | $22.60M |
| C12 | Reconciliation · US automatable labour: BU (denials base + in-house co | Volume | `F2[$19.73B]+F4[$10.26B]` | $29.99B |
| E12 | Reconciliation · US automatable labour: BU (denials base + in-house co | Price / cost per unit (USD) | `RC_TD_Regions!F2[$23.13B]` | $23.13B |
| F12 | Reconciliation · US automatable labour: BU (denials base + in-house co | Annual spend (USD) | `C12[$29.99B]/E12[$23.13B]` | 1.296 |
| C13 | Reconciliation · GCC total: BU (Ken) vs TD base stream total | Volume | `F6[$497.84M]` | $497.84M |
| E13 | Reconciliation · GCC total: BU (Ken) vs TD base stream total | Price / cost per unit (USD) | `RC_TD_Regions!H5[$730.84M]` | $730.84M |
| F13 | Reconciliation · GCC total: BU (Ken) vs TD base stream total | Annual spend (USD) | `C13[$497.84M]/E13[$730.84M]` | 0.6812 |

### C.11 `RC_SAM` (19 formulas)

| Cell | Row | Column | Formula | Value |
|---|---|---|---|---|
| D2 | United States · Not built | Filter value | `1-RCM_HOSP` | 0.346 |
| E2 | United States · Not built | SAM software (pool A) | `RC_TD_Regions!D2[$7.67B]*D2[0.346]` | $2.65B |
| F2 | United States · Not built | SAM automatable labour (pool B) | `RC_TD_Regions!F2[$23.13B]*D2[0.346]` | $8.00B |
| G2 | United States · Not built | SAM total | `E2[$2.65B]+F2[$8.00B]` | $10.66B |
| D3 | United Kingdom · Not built | Filter value | `PRIV_UK` | 0.1827 |
| E3 | United Kingdom · Not built | SAM software (pool A) | `RC_TD_Regions!D3[$388.37M]*D3[0.1827]` | $70.96M |
| F3 | United Kingdom · Not built | SAM automatable labour (pool B) | `RC_TD_Regions!F3[$1.17B]*D3[0.1827]` | $214.03M |
| G3 | United Kingdom · Not built | SAM total | `E3[$70.96M]+F3[$214.03M]` | $284.99M |
| D4 | EU-27 · Not built | Filter value | `PRIV_EU` | 0.2515 |
| E4 | EU-27 · Not built | SAM software (pool A) | `RC_TD_Regions!D4[$2.16B]*D4[0.2515]` | $544.11M |
| F4 | EU-27 · Not built | SAM automatable labour (pool B) | `RC_TD_Regions!F4[$6.53B]*D4[0.2515]` | $1.64B |
| G4 | EU-27 · Not built | SAM total | `E4[$544.11M]+F4[$1.64B]` | $2.19B |
| D5 | GCC (6) · Not built (billing only) | Filter value | `PRIV_GCC` | 0.2785 |
| E5 | GCC (6) · Not built (billing only) | SAM software (pool A) | `RC_TD_Regions!D5[$181.96M]*D5[0.2785]` | $50.68M |
| F5 | GCC (6) · Not built (billing only) | SAM automatable labour (pool B) | `RC_TD_Regions!F5[$548.88M]*D5[0.2785]` | $152.86M |
| G5 | GCC (6) · Not built (billing only) | SAM total | `E5[$50.68M]+F5[$152.86M]` | $203.54M |
| E6 | TOTAL (4 regions) | SAM software (pool A) | `SUM(E2:E5)` | $3.32B |
| F6 | TOTAL (4 regions) | SAM automatable labour (pool B) | `SUM(F2:F5)` | $10.01B |
| G6 | TOTAL (4 regions) | SAM total | `SUM(G2:G5)` | $13.33B |

### C.12 `RC_SOM` (12 formulas)

| Cell | Row | Column | Formula | Value |
|---|---|---|---|---|
| D2 | Conservative | Claims per provider per year | `DXB_CLAIMS/DXB_PROV` | 12,602 |
| F2 | Conservative | ARR per customer | `D2[12,602]*E2[0.25]` | 3,150 |
| G2 | Conservative | Y5 ARR | `B2[45.2]*C2[0.4]*F2[3,150]` | 56,959 |
| H2 | Conservative | Y3 ARR (GCC customers Y3 x attach x ARR/cust) | `I2[0]*C2[0.4]*F2[3,150]` | 0 |
| D3 | Base | Claims per provider per year | `DXB_CLAIMS/DXB_PROV` | 12,602 |
| F3 | Base | ARR per customer | `D3[12,602]*E3[0.4]` | 5,041 |
| G3 | Base | Y5 ARR | `B3[212.7]*C3[0.6]*F3[5,041]` | 643,288 |
| H3 | Base | Y3 ARR (GCC customers Y3 x attach x ARR/cust) | `I3[23]*C3[0.6]*F3[5,041]` | 69,561 |
| D4 | Upside | Claims per provider per year | `DXB_CLAIMS/DXB_PROV` | 12,602 |
| F4 | Upside | ARR per customer | `D4[12,602]*E4[0.6]` | 7,561 |
| G4 | Upside | Y5 ARR | `B4[538.5]*C4[0.8]*F4[7,561]` | $3.26M |
| H4 | Upside | Y3 ARR (GCC customers Y3 x attach x ARR/cust) | `I4[67]*C4[0.8]*F4[7,561]` | 405,268 |

### C.13 `RC_Headline` (36 formulas)

| Cell | Row | Column | Formula | Value |
|---|---|---|---|---|
| B2 | GLOBAL TAM - software (pool A; already inside the core TAM) | Conservative | `RC_TD_Global!C6[$3.42B]` | $3.42B |
| C2 | GLOBAL TAM - software (pool A; already inside the core TAM) | Base | `RC_TD_Global!D6[$13.58B]` | $13.58B |
| D2 | GLOBAL TAM - software (pool A; already inside the core TAM) | High / Upside | `RC_TD_Global!E6[$27.44B]` | $27.44B |
| B3 | GLOBAL - automatable outsourced labour (pool B; NOT in core TAM) | Conservative | `RC_TD_Global!C7[$18.31B]` | $18.31B |
| C3 | GLOBAL - automatable outsourced labour (pool B; NOT in core TAM) | Base | `RC_TD_Global!D7[$40.96B]` | $40.96B |
| D3 | GLOBAL - automatable outsourced labour (pool B; NOT in core TAM) | High / Upside | `RC_TD_Global!E7[$40.96B]` | $40.96B |
| B4 | GLOBAL - stream total (A+B) | Conservative | `RC_TD_Global!C8[$21.74B]` | $21.74B |
| C4 | GLOBAL - stream total (A+B) | Base | `RC_TD_Global!D8[$54.54B]` | $54.54B |
| D4 | GLOBAL - stream total (A+B) | High / Upside | `RC_TD_Global!E8[$68.40B]` | $68.40B |
| B5 | United States - stream total TD (base share) | Conservative | `RC_TD_Regions!B2[0.5648]*RC_TD_Global!C8[$21.74B]` | $12.28B |
| C5 | United States - stream total TD (base share) | Base | `RC_TD_Regions!H2[$30.80B]` | $30.80B |
| D5 | United States - stream total TD (base share) | High / Upside | `RC_TD_Regions!B2[0.5648]*RC_TD_Global!E8[$68.40B]` | $38.63B |
| B6 | United Kingdom - stream total TD (base share) | Conservative | `RC_TD_Regions!B3[0.0286]*RC_TD_Global!C8[$21.74B]` | $621.67M |
| C6 | United Kingdom - stream total TD (base share) | Base | `RC_TD_Regions!H3[$1.56B]` | $1.56B |
| D6 | United Kingdom - stream total TD (base share) | High / Upside | `RC_TD_Regions!B3[0.0286]*RC_TD_Global!E8[$68.40B]` | $1.96B |
| B7 | EU-27 - stream total TD (base share) | Conservative | `RC_TD_Regions!B4[0.1593]*RC_TD_Global!C8[$21.74B]` | $3.46B |
| C7 | EU-27 - stream total TD (base share) | Base | `RC_TD_Regions!H4[$8.69B]` | $8.69B |
| D7 | EU-27 - stream total TD (base share) | High / Upside | `RC_TD_Regions!B4[0.1593]*RC_TD_Global!E8[$68.40B]` | $10.90B |
| B8 | GCC (6) - stream total TD (base share) | Conservative | `RC_TD_Regions!B5[0.0134]*RC_TD_Global!C8[$21.74B]` | $291.27M |
| C8 | GCC (6) - stream total TD (base share) | Base | `RC_TD_Regions!H5[$730.84M]` | $730.84M |
| D8 | GCC (6) - stream total TD (base share) | High / Upside | `RC_TD_Regions!B5[0.0134]*RC_TD_Global!E8[$68.40B]` | $916.58M |
| B9 | US bottom-up automatable labour (denial rework + in-house coding) | Conservative | `RC_BottomUp!F2[$19.73B]+RC_BottomUp!F4[$10.26B]` | $29.99B |
| C9 | US bottom-up automatable labour (denial rework + in-house coding) | Base | `RC_BottomUp!F2[$19.73B]+RC_BottomUp!F4[$10.26B]` | $29.99B |
| D9 | US bottom-up automatable labour (denial rework + in-house coding) | High / Upside | `RC_BottomUp!F3[$25.65B]+RC_BottomUp!F4[$10.26B]` | $35.91B |
| C10 | GCC bottom-up claims-admin spend (Ken Research, modelled) | Base | `RC_BottomUp!F6[$497.84M]` | $497.84M |
| C11 | SAM total, 4 regions (base) | Base | `RC_SAM!G6[$13.33B]` | $13.33B |
| C12 | SAM - United States | Base | `RC_SAM!G2[$10.66B]` | $10.66B |
| C13 | SAM - United Kingdom | Base | `RC_SAM!G3[$284.99M]` | $284.99M |
| C14 | SAM - EU-27 | Base | `RC_SAM!G4[$2.19B]` | $2.19B |
| C15 | SAM - GCC (6) | Base | `RC_SAM!G5[$203.54M]` | $203.54M |
| B16 | SOM Y3 ARR (GCC only) | Conservative | `RC_SOM!H2[0]` | 0 |
| C16 | SOM Y3 ARR (GCC only) | Base | `RC_SOM!H3[69,561]` | 69,561 |
| D16 | SOM Y3 ARR (GCC only) | High / Upside | `RC_SOM!H4[405,268]` | 405,268 |
| B17 | SOM Y5 ARR (GCC only) | Conservative | `RC_SOM!G2[56,959]` | 56,959 |
| C17 | SOM Y5 ARR (GCC only) | Base | `RC_SOM!G3[643,288]` | 643,288 |
| D17 | SOM Y5 ARR (GCC only) | High / Upside | `RC_SOM!G4[$3.26M]` | $3.26M |

### C.14 `GAP_Payments` (29 formulas)

> **12 Dec 2026:** Rows 10, 11, 15 and 17–19 changed on 12 Dec 2026. Current formulas: C.23.

| Cell | Row | Column | Formula | Value |
|---|---|---|---|---|
| B3 | Healthcare payments revenue | Conservative | `PAY_FIN*PAY_FIN_SH` | $7.15B |
| C3 | Healthcare payments revenue | Base | `PAY_GVR` | $24.50B |
| D3 | Healthcare payments revenue | High | `PAY_GVR` | $24.50B |
| B6 | United States | Conservative | `SUMIF(Countries!C2:C238,"United States",Countries!I2:I238)` | $556.55B |
| C6 | United States | Base | `B6[$556.55B]*CARD_LO*FEE` | $8.07B |
| D6 | United States | High | `B6[$556.55B]*CARD_BASE*FEE` | $12.11B |
| E6 | United States | Note | `B6[$556.55B]*CARD_HI*FEE` | $16.14B |
| B7 | United Kingdom | Conservative | `SUMIF(Countries!C2:C238,"United Kingdom",Countries!I2:I238)` | $58.22B |
| C7 | United Kingdom | Base | `B7[$58.22B]*CARD_LO*FEE` | $844.19M |
| D7 | United Kingdom | High | `B7[$58.22B]*CARD_BASE*FEE` | $1.27B |
| E7 | United Kingdom | Note | `B7[$58.22B]*CARD_HI*FEE` | $1.69B |
| B8 | EU-27 | Conservative | `SUMIF(Countries!C2:C238,"EU-27",Countries!I2:I238)` | $298.88B |
| C8 | EU-27 | Base | `B8[$298.88B]*CARD_LO*FEE` | $4.33B |
| D8 | EU-27 | High | `B8[$298.88B]*CARD_BASE*FEE` | $6.50B |
| E8 | EU-27 | Note | `B8[$298.88B]*CARD_HI*FEE` | $8.67B |
| B9 | GCC (6) | Conservative | `SUMIF(Countries!C2:C238,"Saudi Arabia",Countries!I2:I238)+SUMIF(Countries!C2:C238,"UAE",Countries!I2:I238)+SUMIF(Countries!C2:C238,"Qatar",Countries!I2:I238)+SUMIF(Countries!C2:C238,"Kuwait",Countries!I2:I238)+SUMIF(Countries!C2:C238,"Bahrain",Countries!I2:I238)+SUMIF(Countries!C2:C238,"Oman",Countries!I2:I238)` | $11.40B |
| C9 | GCC (6) | Base | `B9[$11.40B]*CARD_LO*FEE` | $165.36M |
| D9 | GCC (6) | High | `B9[$11.40B]*CARD_BASE*FEE` | $248.04M |
| E9 | GCC (6) | Note | `B9[$11.40B]*CARD_HI*FEE` | $330.72M |
| B10 | Pakistan | Conservative | `SUMIF(Countries!C2:C238,"Pakistan",Countries!I2:I238)` | $5.04B |
| C10 | Pakistan | Base | `B10[$5.04B]*CARD_LO*FEE` | $73.02M |
| D10 | Pakistan | High | `B10[$5.04B]*CARD_BASE*FEE` | $109.53M |
| E10 | Pakistan | Note | `B10[$5.04B]*CARD_HI*FEE` | $146.04M |
| B11 | Global | Conservative | `SUM(Countries!I2:I238)` | $1,914.05B |
| C11 | Global | Base | `B11[$1,914.05B]*CARD_LO*FEE` | $27.75B |
| D11 | Global | High | `B11[$1,914.05B]*CARD_BASE*FEE` | $41.63B |
| E11 | Global | Note | `B11[$1,914.05B]*CARD_HI*FEE` | $55.51B |
| D13 | Reconciliation: global BU base / TD base | High | `D11[$41.63B]/C3[$24.50B]` | 1.699 |
| D15 | SAM for Wumi: Pakistan + GCC fee pool, base | High | `D10[$109.53M]+D9[$248.04M]` | $357.57M |

### C.15 `GAP_Procurement` (32 formulas)

> **12 Dec 2026:** Rows 7, 18 and 19 changed on 12 Dec 2026. Current formulas: C.23.

| Cell | Row | Column | Formula | Value |
|---|---|---|---|---|
| B3 | United States | Pharmacy purchasing (retail medicines) | `PH_US` | $466.97B |
| C3 | United States | Medical devices, equipment, instruments, lab (IVD) | `MD_US` | $210.45B |
| D3 | United States | Total GMV pool | `B3[$466.97B]+C3[$210.45B]` | $677.42B |
| E3 | United States | Wumi revenue opportunity - base (GMV x 10% on plat | `D3[$677.42B]*MKT_ADOPT*(MKT_FEE+MKT_ADS)` | $2.03B |
| B4 | United Kingdom | Pharmacy purchasing (retail medicines) | `PH_UK` | $37.09B |
| C4 | United Kingdom | Medical devices, equipment, instruments, lab (IVD) | `MD_UK` | $20.04B |
| D4 | United Kingdom | Total GMV pool | `B4[$37.09B]+C4[$20.04B]` | $57.13B |
| E4 | United Kingdom | Wumi revenue opportunity - base (GMV x 10% on plat | `D4[$57.13B]*MKT_ADOPT*(MKT_FEE+MKT_ADS)` | $171.39M |
| B5 | EU-27 | Pharmacy purchasing (retail medicines) | `PH_EU` | $257.24B |
| C5 | EU-27 | Medical devices, equipment, instruments, lab (IVD) | `MD_EUROPE-MD_UK` | $134.78B |
| D5 | EU-27 | Total GMV pool | `B5[$257.24B]+C5[$134.78B]` | $392.02B |
| E5 | EU-27 | Wumi revenue opportunity - base (GMV x 10% on plat | `D5[$392.02B]*MKT_ADOPT*(MKT_FEE+MKT_ADS)` | $1.18B |
| B6 | GCC (6) | Pharmacy purchasing (retail medicines) | `PH_KSA*(1-ME_HOSP)*CHE_GCC/CHE_KSA` | $12.35B |
| C6 | GCC (6) | Medical devices, equipment, instruments, lab (IVD) | `MD_GCC` | $8.31B |
| D6 | GCC (6) | Total GMV pool | `B6[$12.35B]+C6[$8.31B]` | $20.66B |
| E6 | GCC (6) | Wumi revenue opportunity - base (GMV x 10% on plat | `D6[$20.66B]*MKT_ADOPT*(MKT_FEE+MKT_ADS)` | $61.97M |
| B7 | Pakistan | Pharmacy purchasing (retail medicines) | `PH_PK` | $4.45B |
| C7 | Pakistan | Medical devices, equipment, instruments, lab (IVD) | `MD_2026*CHE_PK` | $494.73M |
| D7 | Pakistan | Total GMV pool | `B7[$4.45B]+C7[$494.73M]` | $4.94B |
| E7 | Pakistan | Wumi revenue opportunity - base (GMV x 10% on plat | `D7[$4.94B]*MKT_ADOPT*(MKT_FEE+MKT_ADS)` | $14.83M |
| B9 | Global medical devices incl. IVD & dental (Fortune) | Pharmacy purchasing (retail medicines) | `MD_2026` | $604.99B |
| B10 | Only published platform-level figure: pharma B2B e-commerce 2026 | Pharmacy purchasing (retail medicines) | `PB2B` | $3.90B |
| B14 | 0.05 | Pharmacy purchasing (retail medicines) | `(D6[$20.66B]+D7[$4.94B])*A14[0.05]*B13[0.02]` | $25.60M |
| C14 | 0.05 | Medical devices, equipment, instruments, lab (IVD) | `(D6[$20.66B]+D7[$4.94B])*A14[0.05]*C13[0.03]` | $38.40M |
| D14 | 0.05 | Total GMV pool | `(D6[$20.66B]+D7[$4.94B])*A14[0.05]*D13[0.05]` | $64.01M |
| B15 | 0.1 | Pharmacy purchasing (retail medicines) | `(D6[$20.66B]+D7[$4.94B])*A15[0.1]*B13[0.02]` | $51.21M |
| C15 | 0.1 | Medical devices, equipment, instruments, lab (IVD) | `(D6[$20.66B]+D7[$4.94B])*A15[0.1]*C13[0.03]` | $76.81M |
| D15 | 0.1 | Total GMV pool | `(D6[$20.66B]+D7[$4.94B])*A15[0.1]*D13[0.05]` | $128.01M |
| B16 | 0.2 | Pharmacy purchasing (retail medicines) | `(D6[$20.66B]+D7[$4.94B])*A16[0.2]*B13[0.02]` | $102.41M |
| C16 | 0.2 | Medical devices, equipment, instruments, lab (IVD) | `(D6[$20.66B]+D7[$4.94B])*A16[0.2]*C13[0.03]` | $153.62M |
| D16 | 0.2 | Total GMV pool | `(D6[$20.66B]+D7[$4.94B])*A16[0.2]*D13[0.05]` | $256.03M |
| E18 | SAM for Wumi (base) = Pakistan + GCC revenue opportunity | Wumi revenue opportunity - base (GMV x 10% on plat | `E6[$61.97M]+E7[$14.83M]` | $76.81M |

### C.16 `GAP_Advertising` (26 formulas)

| Cell | Row | Column | Formula | Value |
|---|---|---|---|---|
| B3 | United States | Clinician-facing digital | `ADS_US_HCP` | $2.63B |
| C3 | United States | Point-of-care (patients & pharmacies at clinic/pha | `POC_US` | $1.20B |
| D3 | United States | Patient-facing digital (all health & pharma) | `ADS_US_DIG` | $26.20B |
| F3 | United States | Platform ad pool - base (clinician + point-of-care | `B3[$2.63B]+C3[$1.20B]` | $3.83B |
| G3 | United States | Platform ad pool - high (+ patient digital) | `B3[$2.63B]+C3[$1.20B]+D3[$26.20B]` | $30.03B |
| B4 | Europe (UK + EU) | Clinician-facing digital | `B3[$2.63B]*PDM_EU/PDM_NA` | $1.75B |
| C4 | Europe (UK + EU) | Point-of-care (patients & pharmacies at clinic/pha | `C3[$1.20B]*PDM_EU/PDM_NA` | $800.00M |
| F4 | Europe (UK + EU) | Platform ad pool - base (clinician + point-of-care | `B4[$1.75B]+C4[$800.00M]` | $2.55B |
| G4 | Europe (UK + EU) | Platform ad pool - high (+ patient digital) | `F4[$2.55B]` | $2.55B |
| B5 |   United Kingdom | Clinician-facing digital | `B4[$1.75B]*CHE_UK/(CHE_UK+CHE_EU)` | $299.81M |
| C5 |   United Kingdom | Point-of-care (patients & pharmacies at clinic/pha | `C4[$800.00M]*CHE_UK/(CHE_UK+CHE_EU)` | $136.79M |
| F5 |   United Kingdom | Platform ad pool - base (clinician + point-of-care | `B5[$299.81M]+C5[$136.79M]` | $436.60M |
| G5 |   United Kingdom | Platform ad pool - high (+ patient digital) | `F5[$436.60M]` | $436.60M |
| B6 |   EU-27 | Clinician-facing digital | `B4[$1.75B]-B5[$299.81M]` | $1.45B |
| C6 |   EU-27 | Point-of-care (patients & pharmacies at clinic/pha | `C4[$800.00M]-C5[$136.79M]` | $663.21M |
| F6 |   EU-27 | Platform ad pool - base (clinician + point-of-care | `B6[$1.45B]+C6[$663.21M]` | $2.12B |
| G6 |   EU-27 | Platform ad pool - high (+ patient digital) | `F6[$2.12B]` | $2.12B |
| B7 | GCC (6) | Clinician-facing digital | `B3[$2.63B]*CHE_GCC/CHE_US` | $59.80M |
| C7 | GCC (6) | Point-of-care (patients & pharmacies at clinic/pha | `C3[$1.20B]*CHE_GCC/CHE_US` | $27.28M |
| F7 | GCC (6) | Platform ad pool - base (clinician + point-of-care | `B7[$59.80M]+C7[$27.28M]` | $87.08M |
| G7 | GCC (6) | Platform ad pool - high (+ patient digital) | `F7[$87.08M]` | $87.08M |
| B8 | Global (proxy) | Clinician-facing digital | `B3[$2.63B]/PDM_NA` | $5.84B |
| C8 | Global (proxy) | Point-of-care (patients & pharmacies at clinic/pha | `C3[$1.20B]/PDM_NA` | $2.67B |
| D8 | Global (proxy) | Patient-facing digital (all health & pharma) | `D3[$26.20B]` | $26.20B |
| F8 | Global (proxy) | Platform ad pool - base (clinician + point-of-care | `B8[$5.84B]+C8[$2.67B]` | $8.51B |
| G8 | Global (proxy) | Platform ad pool - high (+ patient digital) | `F8[$8.51B]+D8[$26.20B]` | $34.71B |

### C.17 `GAP_Crosscheck` (9 formulas)

| Cell | Row | Column | Formula | Value |
|---|---|---|---|---|
| B2 | Apps Run The World: provider healthcare applications 2025 (vendor prod | Value | `SW_ARTW` | $40.90B |
| C2 | Apps Run The World: provider healthcare applications 2025 (vendor prod | Revised core TAM base | `TAM_TopDown!F19[$79.37B]` | $79.37B |
| D2 | Apps Run The World: provider healthcare applications 2025 (vendor prod | Ratio | `C2[$79.37B]/B2[$40.90B]` | 1.94 |
| B3 | TBRC medical software 2026 (incl. related goods/services) | Value | `SW_TBRC` | $77.35B |
| C3 | TBRC medical software 2026 (incl. related goods/services) | Revised core TAM base | `TAM_TopDown!F19[$79.37B]` | $79.37B |
| D3 | TBRC medical software 2026 (incl. related goods/services) | Ratio | `C3[$79.37B]/B3[$77.35B]` | 1.026 |
| B4 | Mordor healthcare SaaS 2026 (cloud subset) | Value | `SW_SAAS` | $37.68B |
| C4 | Mordor healthcare SaaS 2026 (cloud subset) | Revised core TAM base | `TAM_TopDown!F19[$79.37B]` | $79.37B |
| D4 | Mordor healthcare SaaS 2026 (cloud subset) | Ratio | `C4[$79.37B]/B4[$37.68B]` | 2.106 |

### C.18 `GAP_Check` (20 formulas)

| Cell | Row | Column | Formula | Value |
|---|---|---|---|---|
| C2 | Hospital information systems, inpatient EHR · N01 | Global base (USD) | `TAM_TopDown!F2[$26.01B]` | $26.01B |
| C3 | Ambulatory EHR, practice management, registration & scheduling · N02 | Global base (USD) | `TAM_TopDown!F3[$15.97B]` | $15.97B |
| C4 | Dental practice management · N03 | Global base (USD) | `TAM_TopDown!F4[$2.23B]` | $2.23B |
| C5 | Laboratory information systems · N04 | Global base (USD) | `TAM_TopDown!F5[$1.06B]` | $1.06B |
| C6 | Pharmacy management systems · N05 | Global base (USD) | `TAM_TopDown!F6[$5.14B]` | $5.14B |
| C7 | Interoperability / data exchange · N06 | Global base (USD) | `TAM_TopDown!F7[$2.58B]` | $2.58B |
| C8 | Billing, RCM, claims, clearinghouse, payer reconciliation (software) · | Global base (USD) | `TAM_TopDown!F8[$11.54B]` | $11.54B |
| C9 | Automated medical coding (software) · RC_TD_Global | Global base (USD) | `RC_TD_Global!D3[$6.36B]` | $6.36B |
| C10 | Outsourced coding, claims & denial work automation can replace · RC_TD | Global base (USD) | `RC_TD_Global!D7[$40.96B]` | $40.96B |
| C11 | AI scribe / clinical documentation · N08 | Global base (USD) | `TAM_TopDown!F9[$1.15B]` | $1.15B |
| C12 | Voice/WhatsApp automation, patient comms, triage & navigation · N09 | Global base (USD) | `TAM_TopDown!F10[$6.96B]` | $6.96B |
| C13 | Clinical decision support, evidence search · N10 | Global base (USD) | `TAM_TopDown!F11[$2.71B]` | $2.71B |
| C14 | Inventory, facility ERP, finance · N11 | Global base (USD) | `TAM_TopDown!F12[$4.03B]` | $4.03B |
| C15 | Implementation, migration, managed services · N12 | Global base (USD) | `TAM_TopDown!F13[$41.02B]` | $41.02B |
| C16 | Patient payments, collections, wallet · N13 | Global base (USD) | `GAP_Payments!C3[$24.50B]` | $24.50B |
| C17 | Procurement, pharmacy/lab purchasing, supplier marketplace (GMV) · N14 | Global base (USD) | `GAP_Procurement!D3[$677.42B]+GAP_Procurement!D4[$57.13B]+GAP_Procurement!D5[$392.02B]+GAP_Procurement!D6[$20.66B]+GAP_Procurement!D7[$4.94B]` | $1,152.17B |
| C18 | Health-platform advertising (clinicians, point-of-care, patients) · N1 | Global base (USD) | `GAP_Advertising!F8[$8.51B]` | $8.51B |
| C19 | Research partnerships, RWE, data products · N16 | Global base (USD) | `TAM_TopDown!F17[$2.84B]` | $2.84B |
| C20 | Patient financing / credit, insurance, float · - | Global base (USD) | `0` | 0 |
| C21 | Bottom-up checks for UK and EU · - | Global base (USD) | `0` | 0 |

### C.19 `QC_Tests` (45 formulas)

> **12 Dec 2026:** Test 15 was replaced and tests 16–22 added on 12 Dec 2026 (22 tests, all PASS). Current formulas: C.23.

| Cell | Row | Column | Formula | Value |
|---|---|---|---|---|
| C2 | 1 · Regional base core TAM sums to global | Value | `Geo_Bridge!Q19[$79.37B]` | $79.37B |
| D2 | 1 · Regional base core TAM sums to global | Expected | `TAM_TopDown!F19[$79.37B]` | $79.37B |
| E2 | 1 · Regional base core TAM sums to global | Pass? | `IF(ABS(C2[$79.37B]-D2[$79.37B])<=MAX(1,ABS(D2[$79.37B])*1E-9),"PASS","FAIL")` | PASS |
| C3 | 2 · Regional share of CHE sums to 100% | Value | `Geo_Bridge!C19[1]` | 1 |
| D3 | 2 · Regional share of CHE sums to 100% | Expected | `1` | 1 |
| E3 | 2 · Regional share of CHE sums to 100% | Pass? | `IF(ABS(C3[1]-D3[1])<=MAX(1,ABS(D3[1])*1E-9),"PASS","FAIL")` | PASS |
| C4 | 3 · Every country row assigned to a Wumi region | Value | `Countries!E242[237]` | 237 |
| D4 | 3 · Every country row assigned to a Wumi region | Expected | `Countries!E241[237]` | 237 |
| E4 | 3 · Every country row assigned to a Wumi region | Pass? | `IF(ABS(C4[237]-D4[237])<=MAX(1,ABS(D4[237])*1E-9),"PASS","FAIL")` | PASS |
| C5 | 4 · Stream-audit revised TAM = core + services + ecosystem sized (N16) | Value | `Stream_Audit_43!Q45[$125.85B]` | $125.85B |
| D5 | 4 · Stream-audit revised TAM = core + services + ecosystem sized (N16) | Expected | `TAM_TopDown!F19[$79.37B]+TAM_TopDown!F20[$41.02B]+TAM_TopDown!F17[$2.84B]+TAM_TopDown!F16[$2.63B]` | $125.85B |
| E5 | 4 · Stream-audit revised TAM = core + services + ecosystem sized (N16) | Pass? | `IF(ABS(C5[$125.85B]-D5[$125.85B])<=MAX(1,ABS(D5[$125.85B])*1E-9),"PASS","FAIL")` | PASS |
| C6 | 5 · Stream-audit SAM total = Initial + Expansion SAM | Value | `Stream_Audit_43!R45[$266.13M]` | $266.13M |
| D6 | 5 · Stream-audit SAM total = Initial + Expansion SAM | Expected | `SAM!H13[$28.30M]+SAM!L13[$237.82M]` | $266.13M |
| E6 | 5 · Stream-audit SAM total = Initial + Expansion SAM | Pass? | `IF(ABS(C6[$266.13M]-D6[$266.13M])<=MAX(1,ABS(D6[$266.13M])*1E-9),"PASS","FAIL")` | PASS |
| C7 | 6 · Stream-audit SOM total = base SOM Y5 | Value | `Stream_Audit_43!S45[$1.78M]` | $1.78M |
| D7 | 6 · Stream-audit SOM total = base SOM Y5 | Expected | `SOM!R25[$1.78M]` | $1.78M |
| E7 | 6 · Stream-audit SOM total = base SOM Y5 | Pass? | `IF(ABS(C7[$1.78M]-D7[$1.78M])<=MAX(1,ABS(D7[$1.78M])*1E-9),"PASS","FAIL")` | PASS |
| C8 | 7 · Core TAM = sum of segment rows N01-N11 (base) | Value | `TAM_TopDown!F19[$79.37B]` | $79.37B |
| D8 | 7 · Core TAM = sum of segment rows N01-N11 (base) | Expected | `TAM_TopDown!F2[$26.01B]+TAM_TopDown!F3[$15.97B]+TAM_TopDown!F4[$2.23B]+TAM_TopDown!F5[$1.06B]+TAM_TopDown!F6[$5.14B]+TAM_TopDown!F7[$2.58B]+TAM_TopDown!F8[$11.54B]+TAM_TopDown!F9[$1.15B]+TAM_TopDown!F10[$6.96B]+TAM_TopDown!F11[$2.71B]+TAM_TopDown!F12[$4.03B]` | $79.37B |
| E8 | 7 · Core TAM = sum of segment rows N01-N11 (base) | Pass? | `IF(ABS(C8[$79.37B]-D8[$79.37B])<=MAX(1,ABS(D8[$79.37B])*1E-9),"PASS","FAIL")` | PASS |
| C9 | 8 · Pakistan represented separately (count of PAK rows in Countries) | Value | `COUNTIF(Countries!C2:C238,"Pakistan")` | 1 |
| D9 | 8 · Pakistan represented separately (count of PAK rows in Countries) | Expected | `1` | 1 |
| E9 | 8 · Pakistan represented separately (count of PAK rows in Countries) | Pass? | `IF(ABS(C9[1]-D9[1])<=MAX(1,ABS(D9[1])*1E-9),"PASS","FAIL")` | PASS |
| C10 | 9 · Israel not in any GCC region | Value | `IF(Countries!C107[Other MENA]="Other MENA",1,0)` | 1 |
| D10 | 9 · Israel not in any GCC region | Expected | `1` | 1 |
| E10 | 9 · Israel not in any GCC region | Pass? | `IF(ABS(C10[1]-D10[1])<=MAX(1,ABS(D10[1])*1E-9),"PASS","FAIL")` | PASS |
| C11 | 10 · Each GCC country has its own region | Value | `COUNTIF(Countries!C2:C238,"Saudi Arabia")+COUNTIF(Countries!C2:C238,"UAE")+COUNTIF(Countries!C2:C238,"Qatar")+COUNTIF(Countries!C2:C238,"Kuwait")+COUNTIF(Countries!C2:C238,"Bahrain")+COUNTIF(Countries!C2:C238,"Oman")` | 6 |
| D11 | 10 · Each GCC country has its own region | Expected | `6` | 6 |
| E11 | 10 · Each GCC country has its own region | Pass? | `IF(ABS(C11[6]-D11[6])<=MAX(1,ABS(D11[6])*1E-9),"PASS","FAIL")` | PASS |
| C12 | 11 · UK separate | Value | `COUNTIF(Countries!C2:C238,"United Kingdom")` | 1 |
| D12 | 11 · UK separate | Expected | `1` | 1 |
| E12 | 11 · UK separate | Pass? | `IF(ABS(C12[1]-D12[1])<=MAX(1,ABS(D12[1])*1E-9),"PASS","FAIL")` | PASS |
| C13 | 12 · EU-27 has 27 members | Value | `COUNTIF(Countries!C2:C238,"EU-27")` | 27 |
| D13 | 12 · EU-27 has 27 members | Expected | `27` | 27 |
| E13 | 12 · EU-27 has 27 members | Pass? | `IF(ABS(C13[27]-D13[27])<=MAX(1,ABS(D13[27])*1E-9),"PASS","FAIL")` | PASS |
| C14 | 13 · SOM base Y5 below Initial + Expansion SAM | Value | `IF(SOM!R25[$1.78M]<SAM!H13[$28.30M]+SAM!L13[$237.82M],1,0)` | 1 |
| D14 | 13 · SOM base Y5 below Initial + Expansion SAM | Expected | `1` | 1 |
| E14 | 13 · SOM base Y5 below Initial + Expansion SAM | Pass? | `IF(ABS(C14[1]-D14[1])<=MAX(1,ABS(D14[1])*1E-9),"PASS","FAIL")` | PASS |
| C15 | 14 · Conservative <= Base <= High (core TAM) | Value | `IF(AND(TAM_TopDown!E19[$52.22B]<=TAM_TopDown!F19[$79.37B],TAM_TopDown!F19[$79.37B]<=TAM_TopDown!G19[$119.79B]),1,0)` | 1 |
| D15 | 14 · Conservative <= Base <= High (core TAM) | Expected | `1` | 1 |
| E15 | 14 · Conservative <= Base <= High (core TAM) | Pass? | `IF(ABS(C15[1]-D15[1])<=MAX(1,ABS(D15[1])*1E-9),"PASS","FAIL")` | PASS |
| C16 | 15 · No rejected input used (pharmacy PMS $116B not referenced in N05) | Value | `IF(ISNUMBER(SEARCH("PHARM_MOR","=PHSW_GMR_2025*PHSW_GMR_SW")),0,1)` | 1 |
| D16 | 15 · No rejected input used (pharmacy PMS $116B not referenced in N05) | Expected | `1` | 1 |
| E16 | 15 · No rejected input used (pharmacy PMS $116B not referenced in N05) | Pass? | `IF(ABS(C16[1]-D16[1])<=MAX(1,ABS(D16[1])*1E-9),"PASS","FAIL")` | PASS |

### C.20 `QA_Challenges` (9 formulas)

| Cell | Row | Column | Formula | Value |
|---|---|---|---|---|
| D2 | 1 · Is the core TAM inflated by overlapping publisher pools? | Result (formula where possible) | `TAM_TopDown!F26[0.09306]` | 0.09306 |
| D3 | 2 · What if we had used total HIS (incl. services and hardware) for N0 | Result (formula where possible) | `HIS_MOR_2026-TAM_TopDown!F2[$26.01B]` | $39.46B |
| D4 | 3 · What drove the old $252B? | Result (formula where possible) | `(Original_Model!E8[$104.81B]+Original_Model!E10[$30.83B])/Original_Model!E45[$252.10B]` | 0.538 |
| D5 | 4 · Is the geographic allocation defensible? | Result (formula where possible) | `Geo_Bridge!B22[0.475]-AVERAGE(Geo_Bridge!B23:B28)` | 0.03806 |
| D6 | 5 · Does Pakistan's top-down allocation survive a bottom-up test? | Result (formula where possible) | `TAM_BottomUp!L7[0.5442]` | 0.5442 |
| D7 | 6 · Is the US bottom-up consistent with top-down? | Result (formula where possible) | `TAM_BottomUp!L2[4.6]` | 4.6 |
| D8 | 7 · Is pharmacy software understated? | Result (formula where possible) | `TAM_BottomUp!I5[$269.26M]/TAM_BottomUp!K5[$2.32B]` | 0.1159 |
| D9 | 8 · Is SOM achievable with the implied team? | Result (formula where possible) | `SOM!F30[9.56]` | 9.56 |
| D10 | 9 · Does SOM rely on Wumi prices that look like competitors'? | Result (formula where possible) | `SOM!D3[250]/Prices!O10[325.8]` | 0.7674 |

### C.21 `SAM_v2` (131 formulas, added 12 Dec 2026)

| Cell | Row | Column | Formula | Value |
|---|---|---|---|---|
| B2 | N01 | Name | `SAM!B2` | Hospital clinical & administrative software (HIS incl. inpatient EHR) |
| E2 | N01 | Pakistan core TAM (public + private) | `SAM!G2` | $21.27M |
| F2 | N01 | GCC six core TAM | `SAM!I2` | $267.05M |
| G2 | N01 | US core TAM | `Geo_Bridge!$E$9` | $11.74B |
| H2 | N01 | Current-product SAM - Pakistan | `C2*E2` | $21.27M |
| I2 | N01 | Current-product SAM - Pakistan excl. hos | `IF(A2="N01",0,H2)` | 0 |
| J2 | N01 | Current-product SAM - US excl. hospital  | `IF(A2="N01",0,C2*G2)` | 0 |
| K2 | N01 | Full-vision SAM - Pakistan | `D2*E2` | $21.27M |
| L2 | N01 | Full-vision SAM - GCC | `D2*F2` | $267.05M |
| M2 | N01 | Full-vision SAM - US | `D2*G2` | $11.74B |
| N2 | N01 | Full-vision SAM - total | `K2+L2+M2` | $12.03B |
| B3 | N02 | Name | `SAM!B3` | Ambulatory EHR + practice management (incl. booking) |
| E3 | N02 | Pakistan core TAM (public + private) | `SAM!G3` | $13.06M |
| F3 | N02 | GCC six core TAM | `SAM!I3` | $163.93M |
| G3 | N02 | US core TAM | `Geo_Bridge!$F$9` | $7.21B |
| H3 | N02 | Current-product SAM - Pakistan | `C3*E3` | $13.06M |
| I3 | N02 | Current-product SAM - Pakistan excl. hos | `IF(A3="N01",0,H3)` | $13.06M |
| J3 | N02 | Current-product SAM - US excl. hospital  | `IF(A3="N01",0,C3*G3)` | $7.21B |
| K3 | N02 | Full-vision SAM - Pakistan | `D3*E3` | $13.06M |
| L3 | N02 | Full-vision SAM - GCC | `D3*F3` | $163.93M |
| M3 | N02 | Full-vision SAM - US | `D3*G3` | $7.21B |
| N3 | N02 | Full-vision SAM - total | `K3+L3+M3` | $7.39B |
| B4 | N03 | Name | `SAM!B4` | Dental practice software |
| E4 | N03 | Pakistan core TAM (public + private) | `SAM!G4` | $1.82M |
| F4 | N03 | GCC six core TAM | `SAM!I4` | $22.90M |
| G4 | N03 | US core TAM | `Geo_Bridge!$G$9` | $1.01B |
| H4 | N03 | Current-product SAM - Pakistan | `C4*E4` | $1.82M |
| I4 | N03 | Current-product SAM - Pakistan excl. hos | `IF(A4="N01",0,H4)` | $1.82M |
| J4 | N03 | Current-product SAM - US excl. hospital  | `IF(A4="N01",0,C4*G4)` | $1.01B |
| K4 | N03 | Full-vision SAM - Pakistan | `D4*E4` | $1.82M |
| L4 | N03 | Full-vision SAM - GCC | `D4*F4` | $22.90M |
| M4 | N03 | Full-vision SAM - US | `D4*G4` | $1.01B |
| N4 | N03 | Full-vision SAM - total | `K4+L4+M4` | $1.03B |
| B5 | N04 | Name | `SAM!B5` | Clinical laboratory information systems (software) |
| E5 | N04 | Pakistan core TAM (public + private) | `SAM!G5` | 865,733 |
| F5 | N04 | GCC six core TAM | `SAM!I5` | $10.87M |
| G5 | N04 | US core TAM | `Geo_Bridge!$H$9` | $478.05M |
| H5 | N04 | Current-product SAM - Pakistan | `C5*E5` | 865,733 |
| I5 | N04 | Current-product SAM - Pakistan excl. hos | `IF(A5="N01",0,H5)` | 865,733 |
| J5 | N04 | Current-product SAM - US excl. hospital  | `IF(A5="N01",0,C5*G5)` | $478.05M |
| K5 | N04 | Full-vision SAM - Pakistan | `D5*E5` | 865,733 |
| L5 | N04 | Full-vision SAM - GCC | `D5*F5` | $10.87M |
| M5 | N04 | Full-vision SAM - US | `D5*G5` | $478.05M |
| N5 | N04 | Full-vision SAM - total | `K5+L5+M5` | $489.78M |
| B6 | N05 | Name | `SAM!B6` | Pharmacy management software |
| E6 | N05 | Pakistan core TAM (public + private) | `SAM!G6` | $4.21M |
| F6 | N05 | GCC six core TAM | `SAM!I6` | $52.81M |
| G6 | N05 | US core TAM | `Geo_Bridge!$I$9` | $2.32B |
| H6 | N05 | Current-product SAM - Pakistan | `C6*E6` | $4.21M |
| I6 | N05 | Current-product SAM - Pakistan excl. hos | `IF(A6="N01",0,H6)` | $4.21M |
| J6 | N05 | Current-product SAM - US excl. hospital  | `IF(A6="N01",0,C6*G6)` | $2.32B |
| K6 | N05 | Full-vision SAM - Pakistan | `D6*E6` | $4.21M |
| L6 | N05 | Full-vision SAM - GCC | `D6*F6` | $52.81M |
| M6 | N05 | Full-vision SAM - US | `D6*G6` | $2.32B |
| N6 | N05 | Full-vision SAM - total | `K6+L6+M6` | $2.38B |
| B7 | N06 | Name | `SAM!B7` | Interoperability / data-exchange software |
| E7 | N06 | Pakistan core TAM (public + private) | `SAM!G7` | $2.11M |
| F7 | N06 | GCC six core TAM | `SAM!I7` | $26.51M |
| G7 | N06 | US core TAM | `Geo_Bridge!$J$9` | $1.17B |
| H7 | N06 | Current-product SAM - Pakistan | `C7*E7` | 0 |
| I7 | N06 | Current-product SAM - Pakistan excl. hos | `IF(A7="N01",0,H7)` | 0 |
| J7 | N06 | Current-product SAM - US excl. hospital  | `IF(A7="N01",0,C7*G7)` | 0 |
| K7 | N06 | Full-vision SAM - Pakistan | `D7*E7` | $2.11M |
| L7 | N06 | Full-vision SAM - GCC | `D7*F7` | $26.51M |
| M7 | N06 | Full-vision SAM - US | `D7*G7` | $1.17B |
| N7 | N06 | Full-vision SAM - total | `K7+L7+M7` | $1.19B |
| B8 | N07 | Name | `SAM!B8` | Revenue-cycle, billing & claims software |
| E8 | N07 | Pakistan core TAM (public + private) | `SAM!G8` | $9.43M |
| F8 | N07 | GCC six core TAM | `SAM!I8` | $118.44M |
| G8 | N07 | US core TAM | `Geo_Bridge!$K$9` | $5.21B |
| H8 | N07 | Current-product SAM - Pakistan | `C8*E8` | 0 |
| I8 | N07 | Current-product SAM - Pakistan excl. hos | `IF(A8="N01",0,H8)` | 0 |
| J8 | N07 | Current-product SAM - US excl. hospital  | `IF(A8="N01",0,C8*G8)` | 0 |
| K8 | N07 | Full-vision SAM - Pakistan | `D8*E8` | $9.43M |
| L8 | N07 | Full-vision SAM - GCC | `D8*F8` | $118.44M |
| M8 | N07 | Full-vision SAM - US | `D8*G8` | $5.21B |
| N8 | N07 | Full-vision SAM - total | `K8+L8+M8` | $5.34B |
| B9 | N08 | Name | `SAM!B9` | Clinical AI documentation (medical + dental scribe) |
| E9 | N08 | Pakistan core TAM (public + private) | `SAM!G9` | 940,414 |
| F9 | N08 | GCC six core TAM | `SAM!I9` | $11.81M |
| G9 | N08 | US core TAM | `Geo_Bridge!$L$9` | $519.29M |
| H9 | N08 | Current-product SAM - Pakistan | `C9*E9` | 0 |
| I9 | N08 | Current-product SAM - Pakistan excl. hos | `IF(A9="N01",0,H9)` | 0 |
| J9 | N08 | Current-product SAM - US excl. hospital  | `IF(A9="N01",0,C9*G9)` | 0 |
| K9 | N08 | Full-vision SAM - Pakistan | `D9*E9` | 940,414 |
| L9 | N08 | Full-vision SAM - GCC | `D9*F9` | $11.81M |
| M9 | N08 | Full-vision SAM - US | `D9*G9` | $519.29M |
| N9 | N08 | Full-vision SAM - total | `K9+L9+M9` | $532.03M |
| B10 | N09 | Name | `SAM!B10` | Patient engagement, communication & navigation software |
| E10 | N09 | Pakistan core TAM (public + private) | `SAM!G10` | $5.69M |
| F10 | N09 | GCC six core TAM | `SAM!I10` | $71.43M |
| G10 | N09 | US core TAM | `Geo_Bridge!$M$9` | $3.14B |
| H10 | N09 | Current-product SAM - Pakistan | `C10*E10` | $5.69M |
| I10 | N09 | Current-product SAM - Pakistan excl. hos | `IF(A10="N01",0,H10)` | $5.69M |
| J10 | N09 | Current-product SAM - US excl. hospital  | `IF(A10="N01",0,C10*G10)` | $3.14B |
| K10 | N09 | Full-vision SAM - Pakistan | `D10*E10` | $5.69M |
| L10 | N09 | Full-vision SAM - GCC | `D10*F10` | $71.43M |
| M10 | N09 | Full-vision SAM - US | `D10*G10` | $3.14B |
| N10 | N09 | Full-vision SAM - total | `K10+L10+M10` | $3.22B |
| B11 | N10 | Name | `SAM!B11` | Clinical decision support & evidence |
| E11 | N10 | Pakistan core TAM (public + private) | `SAM!G11` | $2.21M |
| F11 | N10 | GCC six core TAM | `SAM!I11` | $27.78M |
| G11 | N10 | US core TAM | `Geo_Bridge!$N$9` | $1.22B |
| H11 | N10 | Current-product SAM - Pakistan | `C11*E11` | 0 |
| I11 | N10 | Current-product SAM - Pakistan excl. hos | `IF(A11="N01",0,H11)` | 0 |
| J11 | N10 | Current-product SAM - US excl. hospital  | `IF(A11="N01",0,C11*G11)` | 0 |
| K11 | N10 | Full-vision SAM - Pakistan | `D11*E11` | $2.21M |
| L11 | N10 | Full-vision SAM - GCC | `D11*F11` | $27.78M |
| M11 | N10 | Full-vision SAM - US | `D11*G11` | $1.22B |
| N11 | N10 | Full-vision SAM - total | `K11+L11+M11` | $1.25B |
| B12 | N11 | Name | `SAM!B12` | Healthcare ERP, inventory & supply-chain software |
| E12 | N11 | Pakistan core TAM (public + private) | `SAM!G12` | $3.29M |
| F12 | N11 | GCC six core TAM | `SAM!I12` | $41.34M |
| G12 | N11 | US core TAM | `Geo_Bridge!$O$9` | $1.82B |
| H12 | N11 | Current-product SAM - Pakistan | `C12*E12` | 0 |
| I12 | N11 | Current-product SAM - Pakistan excl. hos | `IF(A12="N01",0,H12)` | 0 |
| J12 | N11 | Current-product SAM - US excl. hospital  | `IF(A12="N01",0,C12*G12)` | 0 |
| K12 | N11 | Full-vision SAM - Pakistan | `D12*E12` | $3.29M |
| L12 | N11 | Full-vision SAM - GCC | `D12*F12` | $41.34M |
| M12 | N11 | Full-vision SAM - US | `D12*G12` | $1.82B |
| N12 | N11 | Full-vision SAM - total | `K12+L12+M12` | $1.86B |
| E13 | None | Pakistan core TAM (public + private) | `SUM(E2:E12)` | $64.90M |
| F13 | None | GCC six core TAM | `SUM(F2:F12)` | $814.85M |
| G13 | None | US core TAM | `SUM(G2:G12)` | $35.84B |
| H13 | None | Current-product SAM - Pakistan | `SUM(H2:H12)` | $46.91M |
| I13 | None | Current-product SAM - Pakistan excl. hos | `SUM(I2:I12)` | $25.64M |
| J13 | None | Current-product SAM - US excl. hospital  | `SUM(J2:J12)` | $14.16B |
| K13 | None | Full-vision SAM - Pakistan | `SUM(K2:K12)` | $64.90M |
| L13 | None | Full-vision SAM - GCC | `SUM(L2:L12)` | $814.85M |
| M13 | None | Full-vision SAM - US | `SUM(M2:M12)` | $35.84B |
| N13 | None | Full-vision SAM - total | `SUM(N2:N12)` | $36.72B |

### C.22 `SOM_v2` (350 formulas, added 12 Dec 2026)

| Cell | Row | Column | Formula | Value |
|---|---|---|---|---|
| L2 | PK clinics (N02) | Active Y1 | `G2` | 30 |
| M2 | PK clinics (N02) | Active Y2 | `(L2-G2)*(1-$E2)+G2*(1-$F2)+H2` | 118.3 |
| N2 | PK clinics (N02) | Active Y3 | `(M2-H2)*(1-$E2)+H2*(1-$F2)+I2` | 275.6 |
| O2 | PK clinics (N02) | Active Y4 | `(N2-I2)*(1-$E2)+I2*(1-$F2)+J2` | 532.5 |
| P2 | PK clinics (N02) | Active Y5 | `(O2-J2)*(1-$E2)+J2*(1-$F2)+K2` | 859.5 |
| Q2 | PK clinics (N02) | ARR Y1 | `L2*$D2` | 4,500 |
| R2 | PK clinics (N02) | ARR Y2 | `M2*$D2` | 17,745 |
| S2 | PK clinics (N02) | ARR Y3 | `N2*$D2` | 41,346 |
| T2 | PK clinics (N02) | ARR Y4 | `O2*$D2` | 79,877 |
| U2 | PK clinics (N02) | ARR Y5 | `P2*$D2` | 128,926 |
| L3 | PK clinics (N02) | Active Y1 | `G3` | 60 |
| M3 | PK clinics (N02) | Active Y2 | `(L3-G3)*(1-$E3)+G3*(1-$F3)+H3` | 242 |
| N3 | PK clinics (N02) | Active Y3 | `(M3-H3)*(1-$E3)+H3*(1-$F3)+I3` | 625.7 |
| O3 | PK clinics (N02) | Active Y4 | `(N3-I3)*(1-$E3)+I3*(1-$F3)+J3` | 1,264 |
| P3 | PK clinics (N02) | Active Y5 | `(O3-J3)*(1-$E3)+J3*(1-$F3)+K3` | 2,155 |
| Q3 | PK clinics (N02) | ARR Y1 | `L3*$D3` | 15,000 |
| R3 | PK clinics (N02) | ARR Y2 | `M3*$D3` | 60,500 |
| S3 | PK clinics (N02) | ARR Y3 | `N3*$D3` | 156,425 |
| T3 | PK clinics (N02) | ARR Y4 | `O3*$D3` | 316,086 |
| U3 | PK clinics (N02) | ARR Y5 | `P3*$D3` | 538,673 |
| L4 | PK clinics (N02) | Active Y1 | `G4` | 100 |
| M4 | PK clinics (N02) | Active Y2 | `(L4-G4)*(1-$E4)+G4*(1-$F4)+H4` | 490 |
| N4 | PK clinics (N02) | Active Y3 | `(M4-H4)*(1-$E4)+H4*(1-$F4)+I4` | 1,341 |
| O4 | PK clinics (N02) | Active Y4 | `(N4-I4)*(1-$E4)+I4*(1-$F4)+J4` | 2,807 |
| P4 | PK clinics (N02) | Active Y5 | `(O4-J4)*(1-$E4)+J4*(1-$F4)+K4` | 5,026 |
| Q4 | PK clinics (N02) | ARR Y1 | `L4*$D4` | 40,000 |
| R4 | PK clinics (N02) | ARR Y2 | `M4*$D4` | 196,000 |
| S4 | PK clinics (N02) | ARR Y3 | `N4*$D4` | 536,400 |
| T4 | PK clinics (N02) | ARR Y4 | `O4*$D4` | $1.12M |
| U4 | PK clinics (N02) | ARR Y5 | `P4*$D4` | $2.01M |
| L5 | PK dental (N03) | Active Y1 | `G5` | 5 |
| M5 | PK dental (N03) | Active Y2 | `(L5-G5)*(1-$E5)+G5*(1-$F5)+H5` | 18.05 |
| N5 | PK dental (N03) | Active Y3 | `(M5-H5)*(1-$E5)+H5*(1-$F5)+I5` | 41.59 |
| O5 | PK dental (N03) | Active Y4 | `(N5-I5)*(1-$E5)+I5*(1-$F5)+J5` | 77.57 |
| P5 | PK dental (N03) | Active Y5 | `(O5-J5)*(1-$E5)+J5*(1-$F5)+K5` | 122.6 |
| Q5 | PK dental (N03) | ARR Y1 | `L5*$D5` | 750 |
| R5 | PK dental (N03) | ARR Y2 | `M5*$D5` | 2,708 |
| S5 | PK dental (N03) | ARR Y3 | `N5*$D5` | 6,238 |
| T5 | PK dental (N03) | ARR Y4 | `O5*$D5` | 11,636 |
| U5 | PK dental (N03) | ARR Y5 | `P5*$D5` | 18,384 |
| L6 | PK dental (N03) | Active Y1 | `G6` | 10 |
| M6 | PK dental (N03) | Active Y2 | `(L6-G6)*(1-$E6)+G6*(1-$F6)+H6` | 47 |
| N6 | PK dental (N03) | Active Y3 | `(M6-H6)*(1-$E6)+H6*(1-$F6)+I6` | 124 |
| O6 | PK dental (N03) | Active Y4 | `(N6-I6)*(1-$E6)+I6*(1-$F6)+J6` | 241.9 |
| P6 | PK dental (N03) | Active Y5 | `(O6-J6)*(1-$E6)+J6*(1-$F6)+K6` | 403.1 |
| Q6 | PK dental (N03) | ARR Y1 | `L6*$D6` | 2,500 |
| R6 | PK dental (N03) | ARR Y2 | `M6*$D6` | 11,750 |
| S6 | PK dental (N03) | ARR Y3 | `N6*$D6` | 30,988 |
| T6 | PK dental (N03) | ARR Y4 | `O6*$D6` | 60,464 |
| U6 | PK dental (N03) | ARR Y5 | `P6*$D6` | 100,770 |
| L7 | PK dental (N03) | Active Y1 | `G7` | 20 |
| M7 | PK dental (N03) | Active Y2 | `(L7-G7)*(1-$E7)+G7*(1-$F7)+H7` | 98 |
| N7 | PK dental (N03) | Active Y3 | `(M7-H7)*(1-$E7)+H7*(1-$F7)+I7` | 268.2 |
| O7 | PK dental (N03) | Active Y4 | `(N7-I7)*(1-$E7)+I7*(1-$F7)+J7` | 541.4 |
| P7 | PK dental (N03) | Active Y5 | `(O7-J7)*(1-$E7)+J7*(1-$F7)+K7` | 937.2 |
| Q7 | PK dental (N03) | ARR Y1 | `L7*$D7` | 8,000 |
| R7 | PK dental (N03) | ARR Y2 | `M7*$D7` | 39,200 |
| S7 | PK dental (N03) | ARR Y3 | `N7*$D7` | 107,280 |
| T7 | PK dental (N03) | ARR Y4 | `O7*$D7` | 216,552 |
| U7 | PK dental (N03) | ARR Y5 | `P7*$D7` | 374,897 |
| L8 | PK labs (N04) | Active Y1 | `G8` | 3 |
| M8 | PK labs (N04) | Active Y2 | `(L8-G8)*(1-$E8)+G8*(1-$F8)+H8` | 9.83 |
| N8 | PK labs (N04) | Active Y3 | `(M8-H8)*(1-$E8)+H8*(1-$F8)+I8` | 21.34 |
| O8 | PK labs (N04) | Active Y4 | `(N8-I8)*(1-$E8)+I8*(1-$F8)+J8` | 39.23 |
| P8 | PK labs (N04) | Active Y5 | `(O8-J8)*(1-$E8)+J8*(1-$F8)+K8` | 61.63 |
| Q8 | PK labs (N04) | ARR Y1 | `L8*$D8` | 1,800 |
| R8 | PK labs (N04) | ARR Y2 | `M8*$D8` | 5,898 |
| S8 | PK labs (N04) | ARR Y3 | `N8*$D8` | 12,806 |
| T8 | PK labs (N04) | ARR Y4 | `O8*$D8` | 23,535 |
| U8 | PK labs (N04) | ARR Y5 | `P8*$D8` | 36,978 |
| L9 | PK labs (N04) | Active Y1 | `G9` | 5 |
| M9 | PK labs (N04) | Active Y2 | `(L9-G9)*(1-$E9)+G9*(1-$F9)+H9` | 23.5 |
| N9 | PK labs (N04) | Active Y3 | `(M9-H9)*(1-$E9)+H9*(1-$F9)+I9` | 61.98 |
| O9 | PK labs (N04) | Active Y4 | `(N9-I9)*(1-$E9)+I9*(1-$F9)+J9` | 125.9 |
| P9 | PK labs (N04) | Active Y5 | `(O9-J9)*(1-$E9)+J9*(1-$F9)+K9` | 215 |
| Q9 | PK labs (N04) | ARR Y1 | `L9*$D9` | 4,500 |
| R9 | PK labs (N04) | ARR Y2 | `M9*$D9` | 21,150 |
| S9 | PK labs (N04) | ARR Y3 | `N9*$D9` | 55,778 |
| T9 | PK labs (N04) | ARR Y4 | `O9*$D9` | 113,336 |
| U9 | PK labs (N04) | ARR Y5 | `P9*$D9` | 193,535 |
| L10 | PK labs (N04) | Active Y1 | `G10` | 10 |
| M10 | PK labs (N04) | Active Y2 | `(L10-G10)*(1-$E10)+G10*(1-$F10)+H10` | 49 |
| N10 | PK labs (N04) | Active Y3 | `(M10-H10)*(1-$E10)+H10*(1-$F10)+I10` | 134.1 |
| O10 | PK labs (N04) | Active Y4 | `(N10-I10)*(1-$E10)+I10*(1-$F10)+J10` | 280.7 |
| P10 | PK labs (N04) | Active Y5 | `(O10-J10)*(1-$E10)+J10*(1-$F10)+K10` | 492.6 |
| Q10 | PK labs (N04) | ARR Y1 | `L10*$D10` | 15,000 |
| R10 | PK labs (N04) | ARR Y2 | `M10*$D10` | 73,500 |
| S10 | PK labs (N04) | ARR Y3 | `N10*$D10` | 201,150 |
| T10 | PK labs (N04) | ARR Y4 | `O10*$D10` | 421,035 |
| U10 | PK labs (N04) | ARR Y5 | `P10*$D10` | 738,932 |
| L11 | PK pharmacies (N05) | Active Y1 | `G11` | 10 |
| M11 | PK pharmacies (N05) | Active Y2 | `(L11-G11)*(1-$E11)+G11*(1-$F11)+H11` | 46.1 |
| N11 | PK pharmacies (N05) | Active Y3 | `(M11-H11)*(1-$E11)+H11*(1-$F11)+I11` | 129 |
| O11 | PK pharmacies (N05) | Active Y4 | `(N11-I11)*(1-$E11)+I11*(1-$F11)+J11` | 262.7 |
| P11 | PK pharmacies (N05) | Active Y5 | `(O11-J11)*(1-$E11)+J11*(1-$F11)+K11` | 421.8 |
| Q11 | PK pharmacies (N05) | ARR Y1 | `L11*$D11` | 600 |
| R11 | PK pharmacies (N05) | ARR Y2 | `M11*$D11` | 2,766 |
| S11 | PK pharmacies (N05) | ARR Y3 | `N11*$D11` | 7,738 |
| T11 | PK pharmacies (N05) | ARR Y4 | `O11*$D11` | 15,764 |
| U11 | PK pharmacies (N05) | ARR Y5 | `P11*$D11` | 25,311 |
| L12 | PK pharmacies (N05) | Active Y1 | `G12` | 20 |
| M12 | PK pharmacies (N05) | Active Y2 | `(L12-G12)*(1-$E12)+G12*(1-$F12)+H12` | 114 |
| N12 | PK pharmacies (N05) | Active Y3 | `(M12-H12)*(1-$E12)+H12*(1-$F12)+I12` | 331.5 |
| O12 | PK pharmacies (N05) | Active Y4 | `(N12-I12)*(1-$E12)+I12*(1-$F12)+J12` | 691.8 |
| P12 | PK pharmacies (N05) | Active Y5 | `(O12-J12)*(1-$E12)+J12*(1-$F12)+K12` | 1,213 |
| Q12 | PK pharmacies (N05) | ARR Y1 | `L12*$D12` | 2,000 |
| R12 | PK pharmacies (N05) | ARR Y2 | `M12*$D12` | 11,400 |
| S12 | PK pharmacies (N05) | ARR Y3 | `N12*$D12` | 33,148 |
| T12 | PK pharmacies (N05) | ARR Y4 | `O12*$D12` | 69,181 |
| U12 | PK pharmacies (N05) | ARR Y5 | `P12*$D12` | 121,329 |
| L13 | PK pharmacies (N05) | Active Y1 | `G13` | 50 |
| M13 | PK pharmacies (N05) | Active Y2 | `(L13-G13)*(1-$E13)+G13*(1-$F13)+H13` | 294 |
| N13 | PK pharmacies (N05) | Active Y3 | `(M13-H13)*(1-$E13)+H13*(1-$F13)+I13` | 858.7 |
| O13 | PK pharmacies (N05) | Active Y4 | `(N13-I13)*(1-$E13)+I13*(1-$F13)+J13` | 1,756 |
| P13 | PK pharmacies (N05) | Active Y5 | `(O13-J13)*(1-$E13)+J13*(1-$F13)+K13` | 3,045 |
| Q13 | PK pharmacies (N05) | ARR Y1 | `L13*$D13` | 9,000 |
| R13 | PK pharmacies (N05) | ARR Y2 | `M13*$D13` | 52,920 |
| S13 | PK pharmacies (N05) | ARR Y3 | `N13*$D13` | 154,570 |
| T13 | PK pharmacies (N05) | ARR Y4 | `O13*$D13` | 316,021 |
| U13 | PK pharmacies (N05) | ARR Y5 | `P13*$D13` | 548,099 |
| L14 | PK hospitals (N01, public + private) | Active Y1 | `G14` | 1 |
| M14 | PK hospitals (N01, public + private) | Active Y2 | `(L14-G14)*(1-$E14)+G14*(1-$F14)+H14` | 1.9 |
| N14 | PK hospitals (N01, public + private) | Active Y3 | `(M14-H14)*(1-$E14)+H14*(1-$F14)+I14` | 3.71 |
| O14 | PK hospitals (N01, public + private) | Active Y4 | `(N14-I14)*(1-$E14)+I14*(1-$F14)+J14` | 6.339 |
| P14 | PK hospitals (N01, public + private) | Active Y5 | `(O14-J14)*(1-$E14)+J14*(1-$F14)+K14` | 9.705 |
| Q14 | PK hospitals (N01, public + private) | ARR Y1 | `L14*$D14` | 3,000 |
| R14 | PK hospitals (N01, public + private) | ARR Y2 | `M14*$D14` | 5,700 |
| S14 | PK hospitals (N01, public + private) | ARR Y3 | `N14*$D14` | 11,130 |
| T14 | PK hospitals (N01, public + private) | ARR Y4 | `O14*$D14` | 19,017 |
| U14 | PK hospitals (N01, public + private) | ARR Y5 | `P14*$D14` | 29,115 |
| L15 | PK hospitals (N01, public + private) | Active Y1 | `G15` | 1 |
| M15 | PK hospitals (N01, public + private) | Active Y2 | `(L15-G15)*(1-$E15)+G15*(1-$F15)+H15` | 3.92 |
| N15 | PK hospitals (N01, public + private) | Active Y3 | `(M15-H15)*(1-$E15)+H15*(1-$F15)+I15` | 9.606 |
| O15 | PK hospitals (N01, public + private) | Active Y4 | `(N15-I15)*(1-$E15)+I15*(1-$F15)+J15` | 18.84 |
| P15 | PK hospitals (N01, public + private) | Active Y5 | `(O15-J15)*(1-$E15)+J15*(1-$F15)+K15` | 32.33 |
| Q15 | PK hospitals (N01, public + private) | ARR Y1 | `L15*$D15` | 6,000 |
| R15 | PK hospitals (N01, public + private) | ARR Y2 | `M15*$D15` | 23,520 |
| S15 | PK hospitals (N01, public + private) | ARR Y3 | `N15*$D15` | 57,638 |
| T15 | PK hospitals (N01, public + private) | ARR Y4 | `O15*$D15` | 113,027 |
| U15 | PK hospitals (N01, public + private) | ARR Y5 | `P15*$D15` | 193,985 |
| L16 | PK hospitals (N01, public + private) | Active Y1 | `G16` | 2 |
| M16 | PK hospitals (N01, public + private) | Active Y2 | `(L16-G16)*(1-$E16)+G16*(1-$F16)+H16` | 7.9 |
| N16 | PK hospitals (N01, public + private) | Active Y3 | `(M16-H16)*(1-$E16)+H16*(1-$F16)+I16` | 19.5 |
| O16 | PK hospitals (N01, public + private) | Active Y4 | `(N16-I16)*(1-$E16)+I16*(1-$F16)+J16` | 38.53 |
| P16 | PK hospitals (N01, public + private) | Active Y5 | `(O16-J16)*(1-$E16)+J16*(1-$F16)+K16` | 66.6 |
| Q16 | PK hospitals (N01, public + private) | ARR Y1 | `L16*$D16` | 24,000 |
| R16 | PK hospitals (N01, public + private) | ARR Y2 | `M16*$D16` | 94,800 |
| S16 | PK hospitals (N01, public + private) | ARR Y3 | `N16*$D16` | 234,060 |
| T16 | PK hospitals (N01, public + private) | ARR Y4 | `O16*$D16` | 462,357 |
| U16 | PK hospitals (N01, public + private) | ARR Y5 | `P16*$D16` | 799,239 |
| L17 | GCC clinics (N02) | Active Y1 | `G17` | 0 |
| M17 | GCC clinics (N02) | Active Y2 | `(L17-G17)*(1-$E17)+G17*(1-$F17)+H17` | 0 |
| N17 | GCC clinics (N02) | Active Y3 | `(M17-H17)*(1-$E17)+H17*(1-$F17)+I17` | 0 |
| O17 | GCC clinics (N02) | Active Y4 | `(N17-I17)*(1-$E17)+I17*(1-$F17)+J17` | 10 |
| P17 | GCC clinics (N02) | Active Y5 | `(O17-J17)*(1-$E17)+J17*(1-$F17)+K17` | 36.1 |
| Q17 | GCC clinics (N02) | ARR Y1 | `L17*$D17` | 0 |
| R17 | GCC clinics (N02) | ARR Y2 | `M17*$D17` | 0 |
| S17 | GCC clinics (N02) | ARR Y3 | `N17*$D17` | 0 |
| T17 | GCC clinics (N02) | ARR Y4 | `O17*$D17` | 10,000 |
| U17 | GCC clinics (N02) | ARR Y5 | `P17*$D17` | 36,100 |
| L18 | GCC clinics (N02) | Active Y1 | `G18` | 0 |
| M18 | GCC clinics (N02) | Active Y2 | `(L18-G18)*(1-$E18)+G18*(1-$F18)+H18` | 0 |
| N18 | GCC clinics (N02) | Active Y3 | `(M18-H18)*(1-$E18)+H18*(1-$F18)+I18` | 20 |
| O18 | GCC clinics (N02) | Active Y4 | `(N18-I18)*(1-$E18)+I18*(1-$F18)+J18` | 74 |
| P18 | GCC clinics (N02) | Active Y5 | `(O18-J18)*(1-$E18)+J18*(1-$F18)+K18` | 174.3 |
| Q18 | GCC clinics (N02) | ARR Y1 | `L18*$D18` | 0 |
| R18 | GCC clinics (N02) | ARR Y2 | `M18*$D18` | 0 |
| S18 | GCC clinics (N02) | ARR Y3 | `N18*$D18` | 30,000 |
| T18 | GCC clinics (N02) | ARR Y4 | `O18*$D18` | 111,000 |
| U18 | GCC clinics (N02) | ARR Y5 | `P18*$D18` | 261,480 |
| L19 | GCC clinics (N02) | Active Y1 | `G19` | 0 |
| M19 | GCC clinics (N02) | Active Y2 | `(L19-G19)*(1-$E19)+G19*(1-$F19)+H19` | 10 |
| N19 | GCC clinics (N02) | Active Y3 | `(M19-H19)*(1-$E19)+H19*(1-$F19)+I19` | 59.2 |
| O19 | GCC clinics (N02) | Active Y4 | `(N19-I19)*(1-$E19)+I19*(1-$F19)+J19` | 204.5 |
| P19 | GCC clinics (N02) | Active Y5 | `(O19-J19)*(1-$E19)+J19*(1-$F19)+K19` | 488.1 |
| Q19 | GCC clinics (N02) | ARR Y1 | `L19*$D19` | 0 |
| R19 | GCC clinics (N02) | ARR Y2 | `M19*$D19` | 24,000 |
| S19 | GCC clinics (N02) | ARR Y3 | `N19*$D19` | 142,080 |
| T19 | GCC clinics (N02) | ARR Y4 | `O19*$D19` | 490,714 |
| U19 | GCC clinics (N02) | ARR Y5 | `P19*$D19` | $1.17M |
| L20 | GCC labs (N04) | Active Y1 | `G20` | 0 |
| M20 | GCC labs (N04) | Active Y2 | `(L20-G20)*(1-$E20)+G20*(1-$F20)+H20` | 0 |
| N20 | GCC labs (N04) | Active Y3 | `(M20-H20)*(1-$E20)+H20*(1-$F20)+I20` | 0 |
| O20 | GCC labs (N04) | Active Y4 | `(N20-I20)*(1-$E20)+I20*(1-$F20)+J20` | 2 |
| P20 | GCC labs (N04) | Active Y5 | `(O20-J20)*(1-$E20)+J20*(1-$F20)+K20` | 6.22 |
| Q20 | GCC labs (N04) | ARR Y1 | `L20*$D20` | 0 |
| R20 | GCC labs (N04) | ARR Y2 | `M20*$D20` | 0 |
| S20 | GCC labs (N04) | ARR Y3 | `N20*$D20` | 0 |
| T20 | GCC labs (N04) | ARR Y4 | `O20*$D20` | 16,000 |
| U20 | GCC labs (N04) | ARR Y5 | `P20*$D20` | 49,760 |
| L21 | GCC labs (N04) | Active Y1 | `G21` | 0 |
| M21 | GCC labs (N04) | Active Y2 | `(L21-G21)*(1-$E21)+G21*(1-$F21)+H21` | 0 |
| N21 | GCC labs (N04) | Active Y3 | `(M21-H21)*(1-$E21)+H21*(1-$F21)+I21` | 3 |
| O21 | GCC labs (N04) | Active Y4 | `(N21-I21)*(1-$E21)+I21*(1-$F21)+J21` | 10.1 |
| P21 | GCC labs (N04) | Active Y5 | `(O21-J21)*(1-$E21)+J21*(1-$F21)+K21` | 22.45 |
| Q21 | GCC labs (N04) | ARR Y1 | `L21*$D21` | 0 |
| R21 | GCC labs (N04) | ARR Y2 | `M21*$D21` | 0 |
| S21 | GCC labs (N04) | ARR Y3 | `N21*$D21` | 32,400 |
| T21 | GCC labs (N04) | ARR Y4 | `O21*$D21` | 109,080 |
| U21 | GCC labs (N04) | ARR Y5 | `P21*$D21` | 242,438 |
| L22 | GCC labs (N04) | Active Y1 | `G22` | 0 |
| M22 | GCC labs (N04) | Active Y2 | `(L22-G22)*(1-$E22)+G22*(1-$F22)+H22` | 2 |
| N22 | GCC labs (N04) | Active Y3 | `(M22-H22)*(1-$E22)+H22*(1-$F22)+I22` | 7.84 |
| O22 | GCC labs (N04) | Active Y4 | `(N22-I22)*(1-$E22)+I22*(1-$F22)+J22` | 22.21 |
| P22 | GCC labs (N04) | Active Y5 | `(O22-J22)*(1-$E22)+J22*(1-$F22)+K22` | 50.44 |
| Q22 | GCC labs (N04) | ARR Y1 | `L22*$D22` | 0 |
| R22 | GCC labs (N04) | ARR Y2 | `M22*$D22` | 32,000 |
| S22 | GCC labs (N04) | ARR Y3 | `N22*$D22` | 125,440 |
| T22 | GCC labs (N04) | ARR Y4 | `O22*$D22` | 355,405 |
| U22 | GCC labs (N04) | ARR Y5 | `P22*$D22` | 806,972 |
| L23 | US clinics (N02) | Active Y1 | `G23` | 0 |
| M23 | US clinics (N02) | Active Y2 | `(L23-G23)*(1-$E23)+G23*(1-$F23)+H23` | 0 |
| N23 | US clinics (N02) | Active Y3 | `(M23-H23)*(1-$E23)+H23*(1-$F23)+I23` | 10 |
| O23 | US clinics (N02) | Active Y4 | `(N23-I23)*(1-$E23)+I23*(1-$F23)+J23` | 46.1 |
| P23 | US clinics (N02) | Active Y5 | `(O23-J23)*(1-$E23)+J23*(1-$F23)+K23` | 129.3 |
| Q23 | US clinics (N02) | ARR Y1 | `L23*$D23` | 0 |
| R23 | US clinics (N02) | ARR Y2 | `M23*$D23` | 0 |
| S23 | US clinics (N02) | ARR Y3 | `N23*$D23` | 18,000 |
| T23 | US clinics (N02) | ARR Y4 | `O23*$D23` | 82,980 |
| U23 | US clinics (N02) | ARR Y5 | `P23*$D23` | 232,704 |
| L24 | US clinics (N02) | Active Y1 | `G24` | 0 |
| M24 | US clinics (N02) | Active Y2 | `(L24-G24)*(1-$E24)+G24*(1-$F24)+H24` | 20 |
| N24 | US clinics (N02) | Active Y3 | `(M24-H24)*(1-$E24)+H24*(1-$F24)+I24` | 94 |
| O24 | US clinics (N02) | Active Y4 | `(N24-I24)*(1-$E24)+I24*(1-$F24)+J24` | 267.9 |
| P24 | US clinics (N02) | Active Y5 | `(O24-J24)*(1-$E24)+J24*(1-$F24)+K24` | 597.7 |
| Q24 | US clinics (N02) | ARR Y1 | `L24*$D24` | 0 |
| R24 | US clinics (N02) | ARR Y2 | `M24*$D24` | 60,000 |
| S24 | US clinics (N02) | ARR Y3 | `N24*$D24` | 282,000 |
| T24 | US clinics (N02) | ARR Y4 | `O24*$D24` | 803,700 |
| U24 | US clinics (N02) | ARR Y5 | `P24*$D24` | $1.79M |
| L25 | US clinics (N02) | Active Y1 | `G25` | 0 |
| M25 | US clinics (N02) | Active Y2 | `(L25-G25)*(1-$E25)+G25*(1-$F25)+H25` | 50 |
| N25 | US clinics (N02) | Active Y3 | `(M25-H25)*(1-$E25)+H25*(1-$F25)+I25` | 245 |
| O25 | US clinics (N02) | Active Y4 | `(N25-I25)*(1-$E25)+I25*(1-$F25)+J25` | 720.5 |
| P25 | US clinics (N02) | Active Y5 | `(O25-J25)*(1-$E25)+J25*(1-$F25)+K25` | 1,648 |
| Q25 | US clinics (N02) | ARR Y1 | `L25*$D25` | 0 |
| R25 | US clinics (N02) | ARR Y2 | `M25*$D25` | 240,000 |
| S25 | US clinics (N02) | ARR Y3 | `N25*$D25` | $1.18M |
| T25 | US clinics (N02) | ARR Y4 | `O25*$D25` | $3.46M |
| U25 | US clinics (N02) | ARR Y5 | `P25*$D25` | $7.91M |
| L26 | US dental (N03) | Active Y1 | `G26` | 0 |
| M26 | US dental (N03) | Active Y2 | `(L26-G26)*(1-$E26)+G26*(1-$F26)+H26` | 0 |
| N26 | US dental (N03) | Active Y3 | `(M26-H26)*(1-$E26)+H26*(1-$F26)+I26` | 2 |
| O26 | US dental (N03) | Active Y4 | `(N26-I26)*(1-$E26)+I26*(1-$F26)+J26` | 11.22 |
| P26 | US dental (N03) | Active Y5 | `(O26-J26)*(1-$E26)+J26*(1-$F26)+K26` | 32.08 |
| Q26 | US dental (N03) | ARR Y1 | `L26*$D26` | 0 |
| R26 | US dental (N03) | ARR Y2 | `M26*$D26` | 0 |
| S26 | US dental (N03) | ARR Y3 | `N26*$D26` | 2,000 |
| T26 | US dental (N03) | ARR Y4 | `O26*$D26` | 11,220 |
| U26 | US dental (N03) | ARR Y5 | `P26*$D26` | 32,076 |
| L27 | US dental (N03) | Active Y1 | `G27` | 0 |
| M27 | US dental (N03) | Active Y2 | `(L27-G27)*(1-$E27)+G27*(1-$F27)+H27` | 5 |
| N27 | US dental (N03) | Active Y3 | `(M27-H27)*(1-$E27)+H27*(1-$F27)+I27` | 23.5 |
| O27 | US dental (N03) | Active Y4 | `(N27-I27)*(1-$E27)+I27*(1-$F27)+J27` | 66.97 |
| P27 | US dental (N03) | Active Y5 | `(O27-J27)*(1-$E27)+J27*(1-$F27)+K27` | 149.4 |
| Q27 | US dental (N03) | ARR Y1 | `L27*$D27` | 0 |
| R27 | US dental (N03) | ARR Y2 | `M27*$D27` | 7,500 |
| S27 | US dental (N03) | ARR Y3 | `N27*$D27` | 35,250 |
| T27 | US dental (N03) | ARR Y4 | `O27*$D27` | 100,462 |
| U27 | US dental (N03) | ARR Y5 | `P27*$D27` | 224,143 |
| L28 | US dental (N03) | Active Y1 | `G28` | 0 |
| M28 | US dental (N03) | Active Y2 | `(L28-G28)*(1-$E28)+G28*(1-$F28)+H28` | 10 |
| N28 | US dental (N03) | Active Y3 | `(M28-H28)*(1-$E28)+H28*(1-$F28)+I28` | 59 |
| O28 | US dental (N03) | Active Y4 | `(N28-I28)*(1-$E28)+I28*(1-$F28)+J28` | 173.1 |
| P28 | US dental (N03) | Active Y5 | `(O28-J28)*(1-$E28)+J28*(1-$F28)+K28` | 405.8 |
| Q28 | US dental (N03) | ARR Y1 | `L28*$D28` | 0 |
| R28 | US dental (N03) | ARR Y2 | `M28*$D28` | 24,000 |
| S28 | US dental (N03) | ARR Y3 | `N28*$D28` | 141,600 |
| T28 | US dental (N03) | ARR Y4 | `O28*$D28` | 415,440 |
| U28 | US dental (N03) | ARR Y5 | `P28*$D28` | 973,896 |
| L29 | US labs (N04) | Active Y1 | `G29` | 0 |
| M29 | US labs (N04) | Active Y2 | `(L29-G29)*(1-$E29)+G29*(1-$F29)+H29` | 0 |
| N29 | US labs (N04) | Active Y3 | `(M29-H29)*(1-$E29)+H29*(1-$F29)+I29` | 1 |
| O29 | US labs (N04) | Active Y4 | `(N29-I29)*(1-$E29)+I29*(1-$F29)+J29` | 3.61 |
| P29 | US labs (N04) | Active Y5 | `(O29-J29)*(1-$E29)+J29*(1-$F29)+K29` | 8.318 |
| Q29 | US labs (N04) | ARR Y1 | `L29*$D29` | 0 |
| R29 | US labs (N04) | ARR Y2 | `M29*$D29` | 0 |
| S29 | US labs (N04) | ARR Y3 | `N29*$D29` | 4,000 |
| T29 | US labs (N04) | ARR Y4 | `O29*$D29` | 14,440 |
| U29 | US labs (N04) | ARR Y5 | `P29*$D29` | 33,272 |
| L30 | US labs (N04) | Active Y1 | `G30` | 0 |
| M30 | US labs (N04) | Active Y2 | `(L30-G30)*(1-$E30)+G30*(1-$F30)+H30` | 2 |
| N30 | US labs (N04) | Active Y3 | `(M30-H30)*(1-$E30)+H30*(1-$F30)+I30` | 6.4 |
| O30 | US labs (N04) | Active Y4 | `(N30-I30)*(1-$E30)+I30*(1-$F30)+J30` | 14.69 |
| P30 | US labs (N04) | Active Y5 | `(O30-J30)*(1-$E30)+J30*(1-$F30)+K30` | 30.99 |
| Q30 | US labs (N04) | ARR Y1 | `L30*$D30` | 0 |
| R30 | US labs (N04) | ARR Y2 | `M30*$D30` | 12,000 |
| S30 | US labs (N04) | ARR Y3 | `N30*$D30` | 38,400 |
| T30 | US labs (N04) | ARR Y4 | `O30*$D30` | 88,140 |
| U30 | US labs (N04) | ARR Y5 | `P30*$D30` | 185,919 |
| L31 | US labs (N04) | Active Y1 | `G31` | 0 |
| M31 | US labs (N04) | Active Y2 | `(L31-G31)*(1-$E31)+G31*(1-$F31)+H31` | 4 |
| N31 | US labs (N04) | Active Y3 | `(M31-H31)*(1-$E31)+H31*(1-$F31)+I31` | 13.6 |
| O31 | US labs (N04) | Active Y4 | `(N31-I31)*(1-$E31)+I31*(1-$F31)+J31` | 37.24 |
| P31 | US labs (N04) | Active Y5 | `(O31-J31)*(1-$E31)+J31*(1-$F31)+K31` | 83.52 |
| Q31 | US labs (N04) | ARR Y1 | `L31*$D31` | 0 |
| R31 | US labs (N04) | ARR Y2 | `M31*$D31` | 38,400 |
| S31 | US labs (N04) | ARR Y3 | `N31*$D31` | 130,560 |
| T31 | US labs (N04) | ARR Y4 | `O31*$D31` | 357,504 |
| U31 | US labs (N04) | ARR Y5 | `P31*$D31` | 801,754 |
| Q33 | TOTAL Conservative | ARR Y1 | `SUMIF($C$2:$C$31,"Conservative",Q$2:Q$31)` | 10,650 |
| R33 | TOTAL Conservative | ARR Y2 | `SUMIF($C$2:$C$31,"Conservative",R$2:R$31)` | 34,816 |
| S33 | TOTAL Conservative | ARR Y3 | `SUMIF($C$2:$C$31,"Conservative",S$2:S$31)` | 103,259 |
| T33 | TOTAL Conservative | ARR Y4 | `SUMIF($C$2:$C$31,"Conservative",T$2:T$31)` | 284,469 |
| U33 | TOTAL Conservative | ARR Y5 | `SUMIF($C$2:$C$31,"Conservative",U$2:U$31)` | 622,626 |
| Q34 | TOTAL Base | ARR Y1 | `SUMIF($C$2:$C$31,"Base",Q$2:Q$31)` | 30,000 |
| R34 | TOTAL Base | ARR Y2 | `SUMIF($C$2:$C$31,"Base",R$2:R$31)` | 207,820 |
| S34 | TOTAL Base | ARR Y3 | `SUMIF($C$2:$C$31,"Base",S$2:S$31)` | 752,026 |
| T34 | TOTAL Base | ARR Y4 | `SUMIF($C$2:$C$31,"Base",T$2:T$31)` | $1.88M |
| U34 | TOTAL Base | ARR Y5 | `SUMIF($C$2:$C$31,"Base",U$2:U$31)` | $3.86M |
| Q35 | TOTAL Upside | ARR Y1 | `SUMIF($C$2:$C$31,"Upside",Q$2:Q$31)` | 96,000 |
| R35 | TOTAL Upside | ARR Y2 | `SUMIF($C$2:$C$31,"Upside",R$2:R$31)` | 814,820 |
| S35 | TOTAL Upside | ARR Y3 | `SUMIF($C$2:$C$31,"Upside",S$2:S$31)` | $2.95M |
| T35 | TOTAL Upside | ARR Y4 | `SUMIF($C$2:$C$31,"Upside",T$2:T$31)` | $7.62M |
| U35 | TOTAL Upside | ARR Y5 | `SUMIF($C$2:$C$31,"Upside",U$2:U$31)` | $16.14M |
| Q36 | of which US - Conservative | ARR Y1 | `SUMIFS(Q$2:Q$31,$C$2:$C$31,"Conservative",$B$2:$B$31,"US")` | 0 |
| R36 | of which US - Conservative | ARR Y2 | `SUMIFS(R$2:R$31,$C$2:$C$31,"Conservative",$B$2:$B$31,"US")` | 0 |
| S36 | of which US - Conservative | ARR Y3 | `SUMIFS(S$2:S$31,$C$2:$C$31,"Conservative",$B$2:$B$31,"US")` | 24,000 |
| T36 | of which US - Conservative | ARR Y4 | `SUMIFS(T$2:T$31,$C$2:$C$31,"Conservative",$B$2:$B$31,"US")` | 108,640 |
| U36 | of which US - Conservative | ARR Y5 | `SUMIFS(U$2:U$31,$C$2:$C$31,"Conservative",$B$2:$B$31,"US")` | 298,052 |
| Q37 | of which US - Base | ARR Y1 | `SUMIFS(Q$2:Q$31,$C$2:$C$31,"Base",$B$2:$B$31,"US")` | 0 |
| R37 | of which US - Base | ARR Y2 | `SUMIFS(R$2:R$31,$C$2:$C$31,"Base",$B$2:$B$31,"US")` | 79,500 |
| S37 | of which US - Base | ARR Y3 | `SUMIFS(S$2:S$31,$C$2:$C$31,"Base",$B$2:$B$31,"US")` | 355,650 |
| T37 | of which US - Base | ARR Y4 | `SUMIFS(T$2:T$31,$C$2:$C$31,"Base",$B$2:$B$31,"US")` | 992,302 |
| U37 | of which US - Base | ARR Y5 | `SUMIFS(U$2:U$31,$C$2:$C$31,"Base",$B$2:$B$31,"US")` | $2.20M |
| Q38 | of which US - Upside | ARR Y1 | `SUMIFS(Q$2:Q$31,$C$2:$C$31,"Upside",$B$2:$B$31,"US")` | 0 |
| R38 | of which US - Upside | ARR Y2 | `SUMIFS(R$2:R$31,$C$2:$C$31,"Upside",$B$2:$B$31,"US")` | 302,400 |
| S38 | of which US - Upside | ARR Y3 | `SUMIFS(S$2:S$31,$C$2:$C$31,"Upside",$B$2:$B$31,"US")` | $1.45M |
| T38 | of which US - Upside | ARR Y4 | `SUMIFS(T$2:T$31,$C$2:$C$31,"Upside",$B$2:$B$31,"US")` | $4.23M |
| U38 | of which US - Upside | ARR Y5 | `SUMIFS(U$2:U$31,$C$2:$C$31,"Upside",$B$2:$B$31,"US")` | $9.69M |
| Q39 | of which Pakistan - Conservative | ARR Y1 | `SUMIFS(Q$2:Q$31,$C$2:$C$31,"Conservative",$B$2:$B$31,"Pakistan")` | 10,650 |
| R39 | of which Pakistan - Conservative | ARR Y2 | `SUMIFS(R$2:R$31,$C$2:$C$31,"Conservative",$B$2:$B$31,"Pakistan")` | 34,816 |
| S39 | of which Pakistan - Conservative | ARR Y3 | `SUMIFS(S$2:S$31,$C$2:$C$31,"Conservative",$B$2:$B$31,"Pakistan")` | 79,259 |
| T39 | of which Pakistan - Conservative | ARR Y4 | `SUMIFS(T$2:T$31,$C$2:$C$31,"Conservative",$B$2:$B$31,"Pakistan")` | 149,829 |
| U39 | of which Pakistan - Conservative | ARR Y5 | `SUMIFS(U$2:U$31,$C$2:$C$31,"Conservative",$B$2:$B$31,"Pakistan")` | 238,714 |
| Q40 | of which Pakistan - Base | ARR Y1 | `SUMIFS(Q$2:Q$31,$C$2:$C$31,"Base",$B$2:$B$31,"Pakistan")` | 30,000 |
| R40 | of which Pakistan - Base | ARR Y2 | `SUMIFS(R$2:R$31,$C$2:$C$31,"Base",$B$2:$B$31,"Pakistan")` | 128,320 |
| S40 | of which Pakistan - Base | ARR Y3 | `SUMIFS(S$2:S$31,$C$2:$C$31,"Base",$B$2:$B$31,"Pakistan")` | 333,976 |
| T40 | of which Pakistan - Base | ARR Y4 | `SUMIFS(T$2:T$31,$C$2:$C$31,"Base",$B$2:$B$31,"Pakistan")` | 672,095 |
| U40 | of which Pakistan - Base | ARR Y5 | `SUMIFS(U$2:U$31,$C$2:$C$31,"Base",$B$2:$B$31,"Pakistan")` | $1.15M |
| Q41 | of which Pakistan - Upside | ARR Y1 | `SUMIFS(Q$2:Q$31,$C$2:$C$31,"Upside",$B$2:$B$31,"Pakistan")` | 96,000 |
| R41 | of which Pakistan - Upside | ARR Y2 | `SUMIFS(R$2:R$31,$C$2:$C$31,"Upside",$B$2:$B$31,"Pakistan")` | 456,420 |
| S41 | of which Pakistan - Upside | ARR Y3 | `SUMIFS(S$2:S$31,$C$2:$C$31,"Upside",$B$2:$B$31,"Pakistan")` | $1.23M |
| T41 | of which Pakistan - Upside | ARR Y4 | `SUMIFS(T$2:T$31,$C$2:$C$31,"Upside",$B$2:$B$31,"Pakistan")` | $2.54M |
| U41 | of which Pakistan - Upside | ARR Y5 | `SUMIFS(U$2:U$31,$C$2:$C$31,"Upside",$B$2:$B$31,"Pakistan")` | $4.47M |
| F43 | Capacity check (base): total new logos Y5 | Churn in a customer's first year (ASSUMP | `SUMIF($C$2:$C$31,"Base",K$2:K$31)` | 2,910 |
| F45 | Implied implementation FTE in Y5 | Churn in a customer's first year (ASSUMP | `F43/F44` | 11.64 |
| F46 | Base SOM Y5 / Full-vision SAM | Churn in a customer's first year (ASSUMP | `U34/SAM_v2!$N$13` | 0.000105 |
| F47 | Base SOM Y5 Pakistan / Current-product SAM Pakistan | Churn in a customer's first year (ASSUMP | `U40/SAM_v2!$H$13` | 0.02448 |
| F48 | Base SOM Y5 US / Current-product SAM US | Churn in a customer's first year (ASSUMP | `U37/SAM_v2!$J$13` | 0.0001556 |

### C.23 Cells changed on 12 Dec 2026 in `GAP_Payments`, `GAP_Procurement`, `Headline` and `QC_Tests`

| Cell | Row | Column | Formula | Value |
|---|---|---|---|---|
| B10 | Pakistan | None | `SUMIF(Countries!$C$2:$C$238,"Pakistan",Countries!$I$2:$I$238)` | $5.04B |
| C10 | Pakistan | None | `B10*UPD_Inputs!$B$2*GAP_Inputs!$B$5` | $7.30M |
| D10 | Pakistan | None | `B10*UPD_Inputs!$B$3*GAP_Inputs!$B$5` | $10.95M |
| E10 | Pakistan | None | `B10*UPD_Inputs!$B$4*GAP_Inputs!$B$5` | $14.60M |
| B11 | Global | None | `SUM(Countries!$I$2:$I$238)` | $1,914.05B |
| C11 | Global | None | `(B11-B10)*GAP_Inputs!$B$6*GAP_Inputs!$B$5+C10` | $27.69B |
| D11 | Global | None | `(B11-B10)*GAP_Inputs!$B$7*GAP_Inputs!$B$5+D10` | $41.53B |
| E11 | Global | None | `(B11-B10)*GAP_Inputs!$B$8*GAP_Inputs!$B$5+E10` | $55.38B |
| D15 | Pakistan + GCC card-fee pool, base (gross fees, NOT a Wumi SAM) | None | `D10+D9` | $258.99M |
| D17 | Check: Pakistan health card spend implied at the old 75% card share, a | None | `B10*GAP_Inputs!$B$7/(UPD_Inputs!$B$5/FX!$B$2)` | 0.3366 |
| D18 | Check: Pakistan health card spend at new base share, as % of all POS c | None | `B10*UPD_Inputs!$B$3/(UPD_Inputs!$B$5/FX!$B$2)` | 0.03366 |
| D19 | Cross-check: US OOP, WHO GHED vs CMS NHE 2024 | None | `B6/UPD_Inputs!$B$7` | 0.9999 |

| Cell | Row | Column | Formula | Value |
|---|---|---|---|---|
| B7 | Pakistan | None | `GAP_Inputs!$B$16*(1-UPD_Inputs!$B$6)` | $3.78B |
| C7 | Pakistan | None | `GAP_Inputs!$B$20*GAP_Inputs!$B$41` | $494.73M |
| D7 | Pakistan | None | `B7+C7` | $4.28B |
| E7 | Pakistan | None | `D7*GAP_Inputs!$B$26*(GAP_Inputs!$B$27+GAP_Inputs!$B$28)` | $12.83M |
| E18 | ILLUSTRATIVE REVENUE OPPORTUNITY (not SAM) - Pakistan + GCC, base: goo | None | `E6+E7` | $74.81M |

| Cell | Row | Column | Formula | Value |
|---|---|---|---|---|
| B2 | Global TAM - core provider software (N01-N11), top-down | Conservative | `TAM_TopDown!$E$19` | $52.22B |
| C2 | Global TAM - core provider software (N01-N11), top-down | Base | `TAM_TopDown!$F$19` | $79.37B |
| D2 | Global TAM - core provider software (N01-N11), top-down | High / Upside | `TAM_TopDown!$G$19` | $119.79B |
| E2 | Global TAM - core provider software (N01-N11), top-down | Previous model (base) | `Original_Model!$E$45` | $252.10B |
| B3 | Services layer (N12) - shown separately | Conservative | `TAM_TopDown!$E$20` | $29.66B |
| C3 | Services layer (N12) - shown separately | Base | `TAM_TopDown!$F$20` | $41.02B |
| D3 | Services layer (N12) - shown separately | High / Upside | `TAM_TopDown!$G$20` | $114.62B |
| B4 | Ecosystem sized (RWE global + US-only advertising) - shown separately | Conservative | `TAM_TopDown!$E$22` | $1.30B |
| C4 | Ecosystem sized (RWE global + US-only advertising) - shown separately | Base | `TAM_TopDown!$F$22` | $5.47B |
| D4 | Ecosystem sized (RWE global + US-only advertising) - shown separately | High / Upside | `TAM_TopDown!$G$22` | $29.30B |
| C5 | Current-product SAM - Pakistan (public + private, built products incl. | Base | `SAM_v2!$H$13` | $46.91M |
| C6 | Full-vision SAM - Pakistan + GCC + US (public + private, all products  | Base | `SAM_v2!$N$13` | $36.72B |
| C7 | Current-product SAM - US (built products excl. hospital; from US entry | Base | `SAM_v2!$J$13` | $14.16B |
| B8 | Year-1 SOM (ARR, illustrative pricing, incl. US) | Conservative | `SOM_v2!$Q$33` | 10,650 |
| C8 | Year-1 SOM (ARR, illustrative pricing, incl. US) | Base | `SOM_v2!$Q$34` | 30,000 |
| D8 | Year-1 SOM (ARR, illustrative pricing, incl. US) | High / Upside | `SOM_v2!$Q$35` | 96,000 |
| B9 | Year-3 SOM (ARR, illustrative pricing, incl. US) | Conservative | `SOM_v2!$S$33` | 103,259 |
| C9 | Year-3 SOM (ARR, illustrative pricing, incl. US) | Base | `SOM_v2!$S$34` | 752,026 |
| D9 | Year-3 SOM (ARR, illustrative pricing, incl. US) | High / Upside | `SOM_v2!$S$35` | $2.95M |
| B10 | Year-5 SOM (ARR, illustrative pricing, incl. US) | Conservative | `SOM_v2!$U$33` | 622,626 |
| C10 | Year-5 SOM (ARR, illustrative pricing, incl. US) | Base | `SOM_v2!$U$34` | $3.86M |
| D10 | Year-5 SOM (ARR, illustrative pricing, incl. US) | High / Upside | `SOM_v2!$U$35` | $16.14M |
| C11 | Pakistan core TAM (base, top-down allocation) | Base | `SAM!$G$13` | $64.90M |
| C12 | GCC six-country core TAM (base) | Base | `SAM!$I$13` | $814.85M |
| C13 | United States core TAM (base) | Base | `Geo_Bridge!$Q$9` | $35.84B |
| C14 | Current-product SAM - Pakistan excl. hospital | Base | `SAM_v2!$I$13` | $25.64M |
| B15 | Year-5 SOM - US lines only (ARR) | Conservative | `SOM_v2!$U$36` | 298,052 |
| C15 | Year-5 SOM - US lines only (ARR) | Base | `SOM_v2!$U$37` | $2.20M |
| D15 | Year-5 SOM - US lines only (ARR) | High / Upside | `SOM_v2!$U$38` | $9.69M |

| Cell | Row | Column | Formula | Value |
|---|---|---|---|---|
| C16 | 15 | Value | `IF(ISNUMBER(SEARCH("B$29",FORMULATEXT(TAM_TopDown!F6))),0,1)` | 1 |
| D16 | 15 | Expected | `1` | 1 |
| E16 | 15 | Pass? | `IF(ABS(C16-D16)<=MAX(1,ABS(D16)*0.000000001),"PASS","FAIL")` | PASS |
| C17 | 16 | Value | `SAM_v2!N13` | $36.72B |
| D17 | 16 | Expected | `SAM_v2!E13+SAM_v2!F13+SAM_v2!G13` | $36.72B |
| E17 | 16 | Pass? | `IF(ABS(C17-D17)<=MAX(1,ABS(D17)*0.000000001),"PASS","FAIL")` | PASS |
| C18 | 17 | Value | `IF(SAM_v2!H13<=SAM_v2!K13,1,0)` | 1 |
| D18 | 17 | Expected | `1` | 1 |
| E18 | 17 | Pass? | `IF(ABS(C18-D18)<=MAX(1,ABS(D18)*0.000000001),"PASS","FAIL")` | PASS |
| C19 | 18 | Value | `IF(SOM_v2!U34<SAM_v2!N13,1,0)` | 1 |
| D19 | 18 | Expected | `1` | 1 |
| E19 | 18 | Pass? | `IF(ABS(C19-D19)<=MAX(1,ABS(D19)*0.000000001),"PASS","FAIL")` | PASS |
| C20 | 19 | Value | `SOM_v2!Q37+SOM_v2!Q36+SOM_v2!Q38` | 0 |
| D20 | 19 | Expected | `0` | 0 |
| E20 | 19 | Pass? | `IF(ABS(C20-D20)<=MAX(1,ABS(D20)*0.000000001),"PASS","FAIL")` | PASS |
| C21 | 20 | Value | `SOM_v2!U37+SOM_v2!U40+SUMIFS(SOM_v2!U2:U31,SOM_v2!C2:C31,"Base",SOM_v2!B2:B31,"GCC")` | $3.86M |
| D21 | 20 | Expected | `SOM_v2!U34` | $3.86M |
| E21 | 20 | Pass? | `IF(ABS(C21-D21)<=MAX(1,ABS(D21)*0.000000001),"PASS","FAIL")` | PASS |
| C22 | 21 | Value | `IF(AND(SOM_v2!U33<=SOM_v2!U34,SOM_v2!U34<=SOM_v2!U35),1,0)` | 1 |
| D22 | 21 | Expected | `1` | 1 |
| E22 | 21 | Pass? | `IF(ABS(C22-D22)<=MAX(1,ABS(D22)*0.000000001),"PASS","FAIL")` | PASS |
| C23 | 22 | Value | `IF(ISNUMBER(SEARCH("UPD_Inputs",FORMULATEXT(GAP_Payments!D10))),1,0)` | 0 |
| D23 | 22 | Expected | `1` | 1 |
| E23 | 22 | Pass? | `IF(ABS(C23-D23)<=MAX(1,ABS(D23)*0.000000001),"PASS","FAIL")` | PASS |

## Appendix D. Competitor prices with links (`Prices` sheet)

| # | Vendor | Product / plan | Country | Currency | Price as stated | Billing unit | Basis | Setup / implementation (one-time, not annualised) | Notes | Source URL | Public / quoted | Confidence | Pricing unit class | Annual USD (formula) | Date accessed |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Cliniko | Practice mgmt + notes, 1 practitioner | Global (USD list) | USD | 45 | per practice / month | monthly | none | Unlimited admin users and locations; SMS $0.10 | https://cliniko.com/pricing/ | public | High | per-facility | 540 | 2026-12-11 |
| 2 | Cliniko | 2-5 practitioners | Global (USD list) | USD | 95 | per practice / month | monthly | none | None | https://cliniko.com/pricing/ | public | High | per-facility | 1,140 | 2026-12-11 |
| 3 | Cliniko | 26-200 practitioners | Global (USD list) | USD | 395 | per practice / month | monthly | none | None | https://cliniko.com/pricing/ | public | High | per-facility | 4,740 | 2026-12-11 |
| 4 | Tebra | Practice Essentials (physician) | US | USD | 599 | per provider / month | monthly | not stated | Low-volume from $349 (<=100 claims/mo) | https://www.tebra.com/pricing/overview | public | High | per-user | 7,188 | 2026-12-11 |
| 5 | Tebra | Practice Automation (physician) | US | USD | 799 | per provider / month | monthly | not stated | From $399 low-volume | https://www.tebra.com/pricing/overview | public | High | per-user | 9,588 | 2026-12-11 |
| 6 | Tebra | AI Note Assist add-on | US | USD | 99 | per provider / month | monthly | not stated | Add-on to platform | https://www.tebra.com/pricing/overview | public | High | per-user | 1,188 | 2026-12-11 |
| 7 | Clinicea | Starter / Pro / Enterprise | Global (incl. GCC) | USD | 69 | per practitioner / month (Pro) | monthly | not mandatory | Starter $59, Enterprise $89; patient portal $89/clinic/mo | https://clinicea.com/pricing | public | High | per-user | 828 | 2026-12-11 |
| 8 | xMed | Basic clinic EMR | Pakistan | PKR | 2,500 | per clinic / month (implied) | monthly | Rs 5,000 | Basic+ Rs 7,500/mo; Standard Rs 12,500 (unit not stated) | https://xmed.pk/pricing.html | public | Medium | per-facility | 108.587 | 2026-12-11 |
| 9 | xMed | Basic+ clinic EMR | Pakistan | PKR | 7,500 | per clinic / month (implied) | monthly | Rs 1,000 | None | https://xmed.pk/pricing.html | public | Medium | per-facility | 325.761 | 2026-12-11 |
| 10 | xMed | Pharmacy add-on | Pakistan | PKR | 1,000 | per month (add-on) | monthly | - | Add-on, not standalone PMS | https://xmed.pk/pricing.html | public | Medium | per-facility | 43.4348 | 2026-12-11 |
| 11 | Healthray | Clinical management basic | India | INR | 30,000 | per user / year (billed annually) | annual | not stated | INR 499/user/mo | https://healthray.com/pricing/ | public | High | per-user | 319.392 | 2026-12-11 |
| 12 | Healthray | Hospital management basic | India | INR | 54,000 | per care centre / year | annual | not stated | INR 1,299/mo | https://healthray.com/pricing/ | public | High | per-facility | 574.905 | 2026-12-11 |
| 13 | Open Dental | Licence and support | US | USD | 199 | per location / month (first 12 months; then $149) | monthly | post-conversion $160; on-site training $4,325/day | Up to 3 providers; +$20/provider | https://opendental.com/site/fees.html | public | High | per-facility | 2,388 | 2026-12-11 |
| 14 | Open Dental | Licence and support | Outside US/Canada | USD | 89 | per location / month | monthly | as above | None | https://opendental.com/site/fees.html | public | High | per-facility | 1,068 | 2026-12-11 |
| 15 | Dentally | Starter (lowest slider value) | UK | GBP | 134 | per site / month | monthly | not stated | Mapping of slider to surgeries ambiguous on page | https://www.dentally.com/en-gb/pricing | public | Medium | per-facility | 2,158.37 | 2026-12-11 |
| 16 | Dentally | Pro (highest listed) | UK | GBP | 1,021 | per site / month | monthly | not stated | None | https://www.dentally.com/en-gb/pricing | public | Medium | per-facility | 16,445 | 2026-12-11 |
| 17 | CrelioHealth | LIS Smart | US list | USD | 600 | per lab / month (billed annually) | annual | self-service | 1 user, 2 analyzers | https://creliohealth.com/pricing/ | public | High | per-facility | 7,200 | 2026-12-11 |
| 18 | CrelioHealth | LIS Optimized | US list | USD | 1,400 | per lab / month (billed annually) | annual | $7,500 onboarding (one-time) | 6 users | https://creliohealth.com/pricing/ | public | High | per-facility | 16,800 | 2026-12-11 |
| 19 | CrelioHealth | LIS Power | US list | USD | 4,900 | per lab / month (billed annually) | annual | $18,000 onboarding (one-time) | 30 users | https://creliohealth.com/pricing/ | public | High | per-facility | 58,800 | 2026-12-11 |
| 20 | CrelioHealth | LIMS Standard | UAE | USD | 900 | per lab / month | not stated | $3,000 onboarding | 6 users; taxes extra | https://creliohealth.com/ae/lab-software/lims-pricing/ | public | Medium | per-facility | 10,800 | 2026-12-11 |
| 21 | CrelioHealth | LIMS Advanced | UAE | USD | 1,800 | per lab / month | not stated | $5,000 onboarding | 8 users | https://creliohealth.com/ae/lab-software/lims-pricing/ | public | Medium | per-facility | 21,600 | 2026-12-11 |
| 22 | Cegedim Rx | Pharmacy PMS Core | UK | GBP | 350 | per pharmacy / month | monthly (12-mo contract) | none stated | Advanced £400, Ultimate £475 | https://cegedimrx.co.uk/pharmacy-management-system-pricing | public | High | per-facility | 5,637.54 | 2026-12-11 |
| 23 | Cegedim Rx | Pharmacy PMS Ultimate | UK | GBP | 475 | per pharmacy / month | monthly (12-mo contract) | none stated | None | https://cegedimrx.co.uk/pharmacy-management-system-pricing | public | High | per-facility | 7,650.94 | 2026-12-11 |
| 24 | Claim.MD | Clearinghouse Unlimited | US | USD | 120 | per practice / month | monthly | none | Small volume $60; Basic $30 + per claim | https://www.claim.md/pricing | public | High | per-facility | 1,440 | 2026-12-11 |
| 25 | CharmHealth | eClaims | US | USD | 0.25 | per transaction (min $25/mo) | usage | not stated | Claims, eligibility, status | https://www.charmhealth.com/charmtracker/resources/eclaims/clearinghouse-charges.html | public | High | per-transaction | None | 2026-12-11 |
| 26 | AdvancedMD | Full-service RCM | US | % | 0.06 | 4-8% of collections (midpoint shown) | usage | not stated | Outsourced service, not software | https://www.advancedmd.com/software-pricing/standard/revenue-cycle-management-pricing/ | public | Medium | per-transaction | None | 2026-12-11 |
| 27 | Freed | AI scribe Core | US | USD | 79 | per clinician / month (page shows $59 and $79) | monthly | not stated | Ambiguous current price; Starter $39 | https://getfreed.ai/pricing | public | Medium | per-user | 948 | 2026-12-11 |
| 28 | Heidi | AI scribe paid tiers | Global | - | None | contact sales | - | - | Free tier exists; no paid price published | https://www.heidihealth.com/pricing | not public | - | per-user | None | 2026-12-11 |
| 29 | Wolters Kluwer | UpToDate individual | US | USD | 579 | per clinician / year (starting price) | annual | - | From fetch summary of truncated page - verify | https://www.wolterskluwer.com/en/solutions/uptodate/pro | public | Medium | per-user | 579 | 2026-12-11 |
| 30 | Zocdoc | Marketplace | US | USD | None | per new-patient booking (amount not stated) | usage | none | Practice Solutions free | https://www.zocdoc.com/about/newpricing | not public | - | per-transaction | None | 2026-12-11 |
| 31 | Stripe | Card payments | UAE | AED | None | 2.9% + AED 1.00 per domestic card txn | usage | none | Processing fee, not healthcare-specific | https://stripe.com/ae/pricing | public | High | per-transaction | None | 2026-12-11 |

## Appendix E. Facility census (`Facility_Census` sheet)

Source IDs link to Appendix A.1.

| Region | ISO3 | Facility type / counting unit | Count | Public / private | Source ID | Reference year | Definition | Official or estimated | Adjustment | Confidence | Duplication note |
|---|---|---|---|---|---|---|---|---|---|---|---|
| United States | USA | Hospitals (all) | 6,100 | Mixed | AHA | 2024 | AHA-registered hospitals | Official (association census) | none | High | Contains community 5,121 and federal 210 |
| United States | USA | Hospitals - investor-owned community | 1,224 | Private | AHA | 2024 | Community hospitals, for-profit | Official | none | High | Subset of 6,100 |
| United States | USA | Hospitals - NFP community | 2,984 | Private non-profit | AHA | 2024 | None | Official | none | High | Subset |
| United States | USA | Hospitals - state/local government community | 913 | Public | AHA | 2024 | None | Official | none | High | Subset |
| United States | USA | Offices of physicians (employer establishments) | 218,066 | Private | CBP-PRIOR | 2023 | Establishments, not practices or physicians | Official [not re-read] | none | Unverified | Excludes hospital-owned practices counted within hospitals |
| United States | USA | Dental offices | 135,665 | Private | CBP-PRIOR | 2023 | Employer establishments | Official [not re-read] | none | Unverified | None |
| United States | USA | Pharmacies & drug stores | 41,792 | Private | CBP-PRIOR | 2023 | Employer establishments | Official [not re-read] | none | Unverified | Excludes hospital pharmacies |
| United States | USA | Medical laboratories | 16,635 | Private | CBP-PRIOR | 2023 | Employer establishments | Official [not re-read] | none | Unverified | Excludes hospital labs |
| United Kingdom | GBR | GP practices (England) | 6,229 | Public contract | RCGP | Jul 2025 | Open active practices, England only | Official data reported by RCGP | none | Medium | GP clinical systems are procured centrally by NHS England (price not public) |
| United Kingdom | GBR | Community pharmacies (England) | 10,388 | Private | NHSBSA-PRIOR | Mar 2026 | England only | Official [not re-read] | none | Unverified | None |
| Pakistan | PAK | Public hospitals | 1,696 | Public | PES-2025 | 2024 (P) | Public-sector hospitals | Official | none | High | None |
| Pakistan | PAK | Basic Health Units | 5,434 | Public | PES-2025 | 2024 (P) | Public primary care units | Official | none | High | Overlaps WHO public PHC 5,941 |
| Pakistan | PAK | PHC clinics and centres - private | 73,650 | Private | WHO-EMRO-PK | not stated | Private clinics | Estimated (WHO profile citing secondary source) | none | Medium | Includes single-doctor clinics |
| Pakistan | PAK | PHC clinics and centres - public | 5,941 | Public | WHO-EMRO-PK | not stated | None | Estimated | none | Medium | Overlaps BHUs |
| Pakistan | PAK | Pharmacies - private | 40,000 | Private | WHO-EMRO-PK | not stated | Pharmacies/medical stores | Estimated | none | Medium | None |
| Pakistan | PAK | Pharmacies - public | 15,000 | Public | WHO-EMRO-PK | not stated | Dispensing points in public facilities | Estimated | none | Medium | Likely inside public facilities - not separate buyers |
| Pakistan | PAK | Diagnostic facilities - private | 2,400 | Private | WHO-EMRO-PK | not stated | Labs and imaging | Estimated | none | Medium | Includes imaging; collection centres unclear |
| Pakistan | PAK | Diagnostic facilities - public | 1,600 | Public | WHO-EMRO-PK | not stated | None | Estimated | none | Medium | None |
| Pakistan | PAK | HCE registrations - KP HCC (Apr 2022-Apr 2025) | 19,612 | Mixed | KPHCC-NEWS | 2022-2025 | Registrations (flow), mixed types | Official (regulator via press) | none | Medium | Original model used 23,067 for KP - not reproduced |
| Pakistan | PAK | HCE registration forms - Sindh HCC | 13,441 | Mixed | SHCC-DAWN | 2025 | 1,639 public + 11,802 private forms | Official (regulator via press) | none | Medium | Original used 14,043 |
| Pakistan | PAK | HCEs - Islamabad | 2,444 | Mixed | ICT-DAWN | 2025 | Islamabad HCEs | Official via press | none | Medium | Matches original |
| Pakistan | PAK | HCE registrations - Punjab HCC (original model) | 70,787 | Mixed | ORIG-XLSX | unknown | Carried from original workbook | Unverified | none | Unverified | Could not confirm from PHC dashboard |
| Saudi Arabia | SAU | Hospitals (all) | 499 | Mixed | GASTAT-2023 | 2023 | All hospitals | Official | none | High | No public/private split read |
| Saudi Arabia | SAU | Pharmacies (original model) | 10,819 | Mixed | ORIG-XLSX | unknown | Carried from original workbook (GASTAT) | Unverified | none | Unverified | None |
| UAE | ARE | Hospitals - Dubai | 55 | Mixed | DUBAI-MO | 2025 | DHA-licensed | Official | none | High | Dubai only |
| UAE | ARE | General medical clinics - Dubai | 126 | Mixed | DUBAI-MO | 2025 | None | Official | none | High | Dubai only |
| UAE | ARE | Specialised clinics - Dubai | 68 | Mixed | DUBAI-MO | 2025 | None | Official | none | High | Dubai only |
| UAE | ARE | General dental clinics - Dubai | 70 | Mixed | DUBAI-MO | 2025 | None | Official | none | High | Dubai only |
| Oman | OMN | Hospitals (all) | 91 | Mixed | OMAN-MOH | 2024 | None | Official | none | High | 98 in 2025 (Times of Oman) |
| Oman | OMN | Private hospitals | 35 | Private | OMAN-MOH | 2024 | None | Official | none | High | Subset |
| Oman | OMN | Private clinics | 1,552 | Private | OMAN-MOH | 2024 | None | Official | none | High | None |
| Oman | OMN | Private pharmacies | 975 | Private | OMAN-MOH | 2024 | None | Official | none | High | None |
| Kuwait | KWT | Government hospitals | 28 | Public | KWT-ITA | not stated | General and specialised | Official-sourced guide | none | Medium | None |
| Kuwait | KWT | Private hospitals | 16 | Private | KWT-ITA | not stated | None | Official-sourced guide | none | Medium | None |
| Qatar | QAT | Dental centres (original model) | 99 | Mixed | ORIG-XLSX | 2024 | Carried from original workbook | Unverified | none | Unverified | Open-data page did not render counts |
| Bahrain | BHR | No usable facility count accessed | None | - | - | - | GDN '61 facilities' type unclear | - | - | - | None |
| India | IND | Government hospitals | 36,626 | Public | IND-LS | NHP 2023 | None | Official | none | High | None |
| India | IND | PM-JAY empanelled private hospitals | 12,625 | Private | IND-LS | 2024 | Subset of private hospitals | Official | none | High | Lower bound of private hospitals |
| India | IND | ABDM verified facilities (all types) | 578,000 | Mixed | IND-PIB | Sep 2026 | Registry, mixed types | Official registry | none | Medium | Overlaps the two rows above |
| China | CHN | Hospitals | 38,160 | Mixed (~90% private) | CHN-YICAI | 2025 | None | Official via press | none | Medium | None |
| China | CHN | Healthcare institutions (all) | 1,100,000 | Mixed | CHN-NHC | 2025 | 'more than 1.1 million' | Official | rounded | Medium | Includes hospitals and village clinics |
| EU-27 | EU | Hospitals (partial OECD subtotal, original model) | 12,426 | Mixed | ORIG-XLSX | 2024 | Incomplete country coverage | Unverified (Eurostat unreachable here) | none | Unverified | Not usable as a full EU count |
| Other APAC / Other MENA / Africa / Latin America / Other | - | No country census accessed in this run | None | - | - | - | - | - | - | - | Top-down allocation by health spend used instead |

Country-level health spending for all 237 countries and areas is on the `Countries` sheet and in `Deliverable-5-Countries-CHE.csv` (WHO GHED, source `WHO-GHED`).

## Appendix F. Source files reviewed, and every web link found inside them

Links were extracted automatically from each file (text, spreadsheet cells, spreadsheet hyperlinks and Word document links). Duplicates within a file are removed. These are the links the **original** Wumi files cite; they were not all re-checked. The links this re-evaluation relies on are in Appendix A.

| File | Where it is in the project files | What it is / how it was used | Links found |
|---|---|---|---|
| Wumi-43-Revenue-Streams-Global-Market.csv | uploaded by you (uploads folder) | Old model: 43 revenue streams with TD/BU/SAM/SOM values. Copied to Original_Model; audited stream by stream. | 0 |
| Wumi-Geographic-Market-Bridge.csv | uploaded by you (uploads folder) | Old model regional split. Replaced by WHO-based Geo_Bridge. | 0 |
| Wumi-Market-Repriced.xlsx | investor-deck-full-vision-market/ | Old repriced market workbook. Values reconciled. | 0 |
| Wumi-Market-Sizing-Appendix-Full-Breakdown.docx | investor-deck-full-vision-market/ | Old appendix with the $250.6B breakdown and 21 known issues. All 21 tested. | 110 |
| Wumi-Mature-Vision-TAM-SAM-SOM-Report.md | uploaded by you (uploads folder) | Old mature-vision report ($252B). Reconstructed. | 26 |
| Wumi-Mature-Vision-TAM-SAM-SOM.xlsx | uploaded by you (uploads folder) | Old mature-vision workbook (7 sheets). Formulas reproduced and audited. | 50 |
| appendix.txt | text extracted from the appendix .docx | Same content as the appendix .docx (links listed under the .docx). | 110 |
| competitor-prices-full.xlsx | investor-deck-full-vision-market/ | Old competitor price list (188 lines). Lines re-read where possible; 31 verified lines kept in Prices. | 44 |
| competitor-pricing-redo.csv | investor-deck-full-vision-market/ | Old price re-check notes. | 21 |
| facility-counts-upload.csv | uploaded by you (uploads folder) | Old facility counts. Re-sourced to official counts in Facility_Census; modelled counts flagged. | 0 |
| market-impact-full.xlsx | investor-deck-full-vision-market/ | Old market-impact workbook. | 15 |
| market-impact-memo.md | investor-deck-full-vision-market/ | Old market-impact memo. | 0 |
| price-research-findings.md | investor-deck-full-vision-market/ | Old price research notes. | 13 |
| price-research-prompt.md | investor-deck-full-vision-market/ | Old price research brief. | 0 |
| reprice.py | investor-deck-full-vision-market/ | Old repricing script. Read to reproduce old SOM. | 0 |
| reprice_full.py | investor-deck-full-vision-market/ | Old full repricing script (contains price source links). | 44 |
| README.md | Wumi-Complete-Research bundle | Earlier research bundle readme. Source of WHO GHED country data. | 4 |
| SHA256SUMS.txt | Wumi-Complete-Research bundle | File hashes. | 0 |
| Wumi-Model-and-Evidence.xlsx | Wumi-Complete-Research bundle | Earlier company model. | 2 |
| build_company_workbook.py | Wumi-Complete-Research bundle | Earlier build script. | 2 |
| catalog.json | Wumi-Complete-Research bundle | File catalog. | 0 |
| Wumi-Global-Market.md | Wumi-Complete-Research bundle | Earlier global market report ($22.27B site-flow TAM). | 172 |
| Wumi-Investor-Diligence.md | Wumi-Complete-Research bundle | Earlier investor diligence report. | 438 |
| Official-source-manifest.txt | Wumi-Complete-Research bundle | Official WHO/UN/World Bank download links and hashes. | 5 |
| facility-workforce-wdi-crosscheck.csv | Wumi-Complete-Research bundle | Earlier research data file. | 0 |
| global-assumptions.csv | Wumi-Complete-Research bundle | Earlier research data file. | 10 |
| global-baseline.csv | Wumi-Complete-Research bundle | Earlier research data file. | 0 |
| global-che-vintages.csv | Wumi-Complete-Research bundle | Earlier research data file. | 2 |
| global-countries.csv | Wumi-Complete-Research bundle | 237 countries: WHO GHED 2024 health spending, private and out-of-pocket shares. Used for Countries, Geo_Bridge, SAM, payments. | 0 |
| global-growth.csv | Wumi-Complete-Research bundle | Earlier research data file. | 0 |
| global-model.csv | Wumi-Complete-Research bundle | Earlier research data file. | 0 |
| global-sensitivity.csv | Wumi-Complete-Research bundle | Earlier research data file. | 0 |
| global_model.py | Wumi-Complete-Research bundle | Earlier research data file. | 11 |
| global_primary_data.py | Wumi-Complete-Research bundle | Earlier research data file. | 5 |
| global_workbook.py | Wumi-Complete-Research bundle | Earlier research data file. | 6 |
| platform-forecast.csv | Wumi-Complete-Research bundle | Earlier research data file. | 0 |
| platform_regions.py | Wumi-Complete-Research bundle | Earlier research data file. | 0 |
| revised_platform_sizing.py | Wumi-Complete-Research bundle | Earlier research data file. | 9 |
| global-inputs.md | Wumi-Complete-Research bundle | Earlier research data file. | 10 |
| global-model.md | Wumi-Complete-Research bundle | Earlier research data file. | 7 |
| global-tables.md | Wumi-Complete-Research bundle | Earlier research data file. | 0 |
| country | Wumi-Complete-Research bundle | Earlier research data file. | 0 |

### F · Wumi-Market-Sizing-Appendix-Full-Breakdown.docx (110 links)

- https://arkenea.com/blog/cost-of-ehr-implementation/
- https://www.digitalhealth.net/2023/02/sheffield-teaching-hospitals-invests-85m-in-new-oracle-cerner-epr/
- https://codingclave.com/blog/hospital-management-software-uae
- https://www.tebra.com/pricing/overview
- https://cliniko.com/pricing/
- https://writeupp.com/pricing
- https://pabau.com/de/blog/medxsmart-preise/
- https://pabau.com/de/blog/indamed-preise/
- https://hackceleration.com/de/labs/vergleich/praxissoftware-hausarzt
- https://clinicea.com/pricing
- https://www.zocdoc.com/about/newpricing
- https://pabau.com/fr/blog/doctolib-tarif/
- https://opendental.com/site/fees.html
- https://www.dentally.com/en-gb/pricing
- https://www.dentally.com/en-ie/pricing
- https://creliohealth.com/pricing/
- https://creliohealth.com/uk/lab-software/lims-pricing/
- https://creliohealth.com/ae/lab-software/lims-pricing/
- https://fitsmallbusiness.com/best-pharmacy-pos-system/
- https://cegedimrx.co.uk/pharmacy-management-system-pricing
- https://ehealthexchange.org/pricing-providers-non-profit-health-information-exchanges-or-networks/
- https://apis.io/plans/metriport/metriport-plans-pricing/
- https://stripe.com/pricing
- https://stripe.com/gb/pricing
- https://stripe.com/de/pricing
- https://stripe.com/ae/pricing
- https://www.claim.md/pricing
- https://www.charmhealth.com/charmtracker/resources/eclaims/clearinghouse-charges.html
- https://www.enter.health/post/medical-billing-clearinghouse-fees-per-claim-flat-fee-all-in-one
- https://www.advancedmd.com/software-pricing/standard/revenue-cycle-management-pricing/
- https://www.quo.com/blog/weave-pricing/
- https://www.wolterskluwer.com/en/solutions/uptodate/pro
- https://bestpractice.bmj.com/info/subscribe
- https://www.wolterskluwer.com/en-gb/solutions/uptodate/pro
- https://commure.com/blog-scribe/scribe-pricing
- https://getfreed.ai/pricing
- https://www.heidihealth.com/pricing
- https://www.capterra.com/p/10003273/Bola-AI/
- https://www.optimizerx.com/blog/rethinking-hcp-digital-reach-transparency-layer
- https://www.zocdoc.com/provider-help/en/articles/10859404-understanding-zocdoc-pricing-and-billing
- https://www.iatrox.com/blog/is-doctify-worth-it-doctors-costs-roi
- https://propharmaresearch.com/en/resources/diffusion/unveiling-cost-factors-real-world-evidence-rwe-studies
- https://vitaccess.com/blogs/how-much-does-a-real-world-study-cost/
- https://api.worldbank.org/v2/country/WLD/indicator/SH.XPD.CHEX.PC.CD?format=json&amp
- https://applications.emro.who.int/docs/9789292744649-eng.pdf#page=21
- https://blog.creliohealth.com/how-creliohealth-unified-automated-order-management-for-moh-ksa/
- https://codingclave.com/guides/hospital-management-software-cost-india-2026
- https://creliohealth.com/lab-software/lis-pricing/
- https://data-explorer.oecd.org/vis?df%5Bag%5D=OECD.ELS.HD&amp
- https://emrguides.com/cerner-emr-pricing-unveiled-real-life-quotes-and-costs/
- https://hcc.kp.gov.pk/
- https://healthray.com/pricing/
- https://os.phc.org.pk/listPL.aspx
- https://razorpay.com/pricing/
- https://sec.gov/Archives/edgar/data/1169445/000116944525000042/tbrg-20241231.htm
- https://shcc.org.pk/
- https://surescripts.com/why-surescripts/our-impact/annual-impact-report
- https://tribune.com.pk/story/2351649/pessi-to-spend-over-rs50-million-on-hmis
- https://whito.co.uk/dentists/best-software-for-uk-dentists/
- https://wjw.shanxi.gov.cn/zfxxgk/fdzdgknr/ghjh/202608/P020260831335869219767.pdf
- https://www.aha.org/statistics/fast-facts-us-hospitals
- https://www.bd.com/en-us/products-and-solutions/solutions/pharmacy-automation
- https://www.capterra.com/p/106400/PioneerRx/
- https://www.carepatron.com/blog/how-much-do-medical-billing-services-cost/
- https://www.cliniko.com/pricing/
- https://www.cms.gov/data-research/statistics-trends-and-reports/national-health-expenditure-data/nhe-fact-sheet
- https://www.commure.com/blog-scribe/scribe-pricing
- https://www.cqc.org.uk/publications/major-report/state-care/2025-2026/pcs/capacity
- https://www.data.gov.qa/explore/dataset/health-care-facility-classification-by-type-2024/
- https://www.dawn.com/news/1928749
- https://www.drugtopics.com/article/future-pharmacy-automation
- https://www.fiercepharma.com/marketing/2026-forecast-pharma-ad-dollars-will-continue-shifting-away-traditional-tv
- https://www.fortunebusinessinsights.com/agentic-ai-in-healthcare-market-115702
- https://www.fortunebusinessinsights.com/electronic-health-records-ehr-market-102660
- https://www.fortunebusinessinsights.com/generative-artificial-intelligence-ai-in-healthcare-market-109466
- https://www.fortunebusinessinsights.com/healthcare-claims-management-market-106926
- https://www.fortunebusinessinsights.com/industry-reports/clinical-decision-support-systems-market-100605
- https://www.g2.com/products/heidi-health/pricing
- https://www.getfreed.ai/pricing
- https://www.globenewswire.com/news-release/2026/10/20/3384107/0/en/global-real-world-evidence-solutions-market-forecast-2026-2031-value-based-care-set-to-double-the-real-world-evidence-market-to-12-billion.html
- https://www.gov.uk/guidance/advertise-your-medicines
- https://www.healthcareforesights.com/reports/ai-voice-agents-in-healthcare-market
- https://www.hhs.gov/ohrp/regulations-and-policy/regulations/45-cfr-46/index.html
- https://www.microsoft.com/en-us/health-solutions/clinical-workflow/dragon-copilot
- https://www.mordorintelligence.com/industry-reports/dental-practice-management-software-market
- https://www.mordorintelligence.com/industry-reports/healthcare-erp-market
- https://www.mordorintelligence.com/industry-reports/hospital-information-system-market
- https://www.mordorintelligence.com/industry-reports/pharmacy-management-system-market
- https://www.mordorintelligence.com/industry-reports/practice-management-system-market
- https://www.nhsbsa.nhs.uk/statistical-collections/general-pharmaceutical-services-england/general-pharmaceutical-services-england-201617-202526
- https://www.opendental.com/site/fees.html
- https://www.phirda.com/artilce_43712.html
- https://www.pib.gov.in/PressReleasePage.aspx?PRID=2243769
- https://www.pib.gov.in/PressReleasePage.aspx?PRID=2313393
- https://www.researchandmarkets.com/reports/6226000/ai-powered-clinical-documentation-market-report
- https://www.scnsoft.com/healthcare/ehr/implementation/costs
- https://www.sec.gov/Archives/edgar/data/1428336/000142833626000010/hqy-20260131.htm
- https://www.sec.gov/Archives/edgar/data/1478242/000162828026008322/iqv-20251231.htm
- https://www.sec.gov/Archives/edgar/data/1516513/000151651326000025/docs-20260331.htm
- https://www.sec.gov/Archives/edgar/data/1577916/000157791625000011/pinc-20250630.htm
- https://www.sec.gov/Archives/edgar/data/1990354/000199035426000011/way-20251231.htm
- https://www.selecthub.com/ehr/ehr-implementation-cost/
- https://www.stats.gov.cn/sj/zxfb/202602/t20260228_1962662.html
- https://www.stats.gov.sa/
- https://www.stats.gov.sa/en
- https://www.twilio.com/en-us/voice/pricing/us
- https://www.uehp.eu/wp-content/uploads/2025/11/UEHP_FACTBOOK-2025.pdf
- https://www.wolterskluwer.com/en/solutions/uptodate
- https://www.worldhealthexpo.com/insights/healthcare-management/dubai-health-authority-records-an-increase-in-healthcare-facilities-and-workforce
- https://www2.census.gov/programs-surveys/cbp/datasets/2023/cbp23us.zip

### F · Wumi-Mature-Vision-TAM-SAM-SOM-Report.md (26 links)

- https://www.mordorintelligence.com/industry-reports/pharmacy-management-system-market
- https://www.bd.com/en-us/products-and-solutions/solutions/pharmacy-automation
- https://www.mordorintelligence.com/industry-reports/hospital-information-system-market
- https://www.fortunebusinessinsights.com/electronic-health-records-ehr-market-102660
- https://data-explorer.oecd.org/vis?df%5Bag%5D=OECD.ELS.HD&df%5Bid%5D=DSD_HEALTH_REAC_HOSP%40DF_HOSP
- https://www.uehp.eu/wp-content/uploads/2025/11/UEHP_FACTBOOK-2025.pdf
- https://www.stats.gov.sa/en
- https://www.worldhealthexpo.com/insights/healthcare-management/dubai-health-authority-records-an-increase-in-healthcare-facilities-and-workforce
- https://www.data.gov.qa/explore/dataset/health-care-facility-classification-by-type-2024/
- https://www2.census.gov/programs-surveys/cbp/datasets/2023/cbp23us.zip
- https://www.aha.org/statistics/fast-facts-us-hospitals
- https://www.nhsbsa.nhs.uk/statistical-collections/general-pharmaceutical-services-england/general-pharmaceutical-services-england-201617-202526
- https://www.cqc.org.uk/publications/major-report/state-care/2025-2026/pcs/capacity
- https://os.phc.org.pk/listPL.aspx
- https://hcc.kp.gov.pk/
- https://shcc.org.pk/
- https://www.dawn.com/news/1928749
- https://applications.emro.who.int/docs/9789292744649-eng.pdf#page=21
- https://www.pib.gov.in/PressReleasePage.aspx?PRID=2313393
- https://www.pib.gov.in/PressReleasePage.aspx?PRID=2243769
- https://www.stats.gov.cn/sj/zxfb/202602/t20260228_1962662.html
- https://wjw.shanxi.gov.cn/zfxxgk/fdzdgknr/ghjh/202608/P020260831335869219767.pdf
- https://www.fiercepharma.com/marketing/2026-forecast-pharma-ad-dollars-will-continue-shifting-away-traditional-tv
- https://www.gov.uk/guidance/advertise-your-medicines
- https://www.sec.gov/Archives/edgar/data/1478242/000162828026008322/iqv-20251231.htm
- https://www.globenewswire.com/news-release/2026/10/20/3384107/0/en/global-real-world-evidence-solutions-market-forecast-2026-2031-value-based-care-set-to-double-the-real-world-evidence-market-to-12-billion.html

### F · Wumi-Mature-Vision-TAM-SAM-SOM.xlsx (50 links)

- https://data-explorer.oecd.org/vis?df%5Bag%5D=OECD.ELS.HD&df%5Bid%5D=DSD_HEALTH_REAC_HOSP%40DF_HOSP (sheet: Supplied facility counts)
- https://www.stats.gov.sa/ (sheet: Supplied facility counts)
- https://www.worldhealthexpo.com/insights/healthcare-management/dubai-health-authority-records-an-increase-in-healthcare-facilities-and-workforce (sheet: Supplied facility counts)
- https://www.data.gov.qa/explore/dataset/health-care-facility-classification-by-type-2024/ (sheet: Supplied facility counts)
- https://www.aha.org/statistics/fast-facts-us-hospitals (sheet: Supplied facility counts)
- https://www2.census.gov/programs-surveys/cbp/datasets/2023/cbp23us.zip (sheet: Supplied facility counts)
- https://www.nhsbsa.nhs.uk/statistical-collections/general-pharmaceutical-services-england/general-pharmaceutical-services-england-201617-202526 (sheet: Supplied facility counts)
- https://www.cqc.org.uk/publications/major-report/state-care/2025-2026/pcs/capacity (sheet: Supplied facility counts)
- https://www.dawn.com/news/1928749 (sheet: Supplied facility counts)
- https://applications.emro.who.int/docs/9789292744649-eng.pdf (sheet: Supplied facility counts)
- https://applications.emro.who.int/docs/9789292744649-eng.pdf#page=21 (sheet: Supplied facility counts)
- https://os.phc.org.pk/listPL.aspx (sheet: Supplied facility counts)
- https://www.pib.gov.in/PressReleasePage.aspx?PRID=2313393 (sheet: Supplied facility counts)
- https://www.pib.gov.in/PressReleasePage.aspx?PRID=2243769 (sheet: Supplied facility counts)
- https://wjw.shanxi.gov.cn/zfxxgk/fdzdgknr/ghjh/202608/P020260831335869219767.pdf (sheet: Supplied facility counts)
- https://www.stats.gov.cn/sj/zxfb/202602/t20260228_1962662.html (sheet: Supplied facility counts)
- https://www.phirda.com/artilce_43712.html (sheet: Supplied facility counts)
- https://www.mordorintelligence.com/industry-reports/hospital-information-system-market (sheet: Evidence)
- https://www.mordorintelligence.com/industry-reports/pharmacy-management-system-market (sheet: Evidence)
- https://www.bd.com/en-us/products-and-solutions/solutions/pharmacy-automation (sheet: Evidence)
- https://www.fortunebusinessinsights.com/electronic-health-records-ehr-market-102660 (sheet: Evidence)
- https://www.mordorintelligence.com/industry-reports/practice-management-system-market (sheet: Evidence)
- https://www.mordorintelligence.com/industry-reports/dental-practice-management-software-market (sheet: Evidence)
- https://www.cliniko.com/pricing/ (sheet: Evidence)
- https://www.opendental.com/site/fees.html (sheet: Evidence)
- https://creliohealth.com/lab-software/lis-pricing/ (sheet: Evidence)
- https://surescripts.com/why-surescripts/our-impact/annual-impact-report (sheet: Evidence)
- https://api.worldbank.org/v2/country/WLD/indicator/SH.XPD.CHEX.PC.CD?format=json&date=2023 (sheet: Evidence)
- https://www.cms.gov/data-research/statistics-trends-and-reports/national-health-expenditure-data/nhe-fact-sheet (sheet: Evidence)
- https://razorpay.com/pricing/ (sheet: Evidence)
- https://www.fortunebusinessinsights.com/healthcare-claims-management-market-106926 (sheet: Evidence)
- https://www.sec.gov/Archives/edgar/data/1990354/000199035426000011/way-20251231.htm (sheet: Evidence)
- https://www.sec.gov/Archives/edgar/data/1428336/000142833626000010/hqy-20260131.htm (sheet: Evidence)
- https://www.mordorintelligence.com/industry-reports/healthcare-erp-market (sheet: Evidence)
- https://www.sec.gov/Archives/edgar/data/1577916/000157791625000011/pinc-20250630.htm (sheet: Evidence)
- https://www.healthcareforesights.com/reports/ai-voice-agents-in-healthcare-market (sheet: Evidence)
- https://www.twilio.com/en-us/voice/pricing/us (sheet: Evidence)
- https://www.wolterskluwer.com/en/solutions/uptodate (sheet: Evidence)
- https://www.fortunebusinessinsights.com/industry-reports/clinical-decision-support-systems-market-100605 (sheet: Evidence)
- https://www.researchandmarkets.com/reports/6226000/ai-powered-clinical-documentation-market-report (sheet: Evidence)
- https://www.getfreed.ai/pricing (sheet: Evidence)
- https://www.fortunebusinessinsights.com/generative-artificial-intelligence-ai-in-healthcare-market-109466 (sheet: Evidence)
- https://www.fortunebusinessinsights.com/agentic-ai-in-healthcare-market-115702 (sheet: Evidence)
- https://www.microsoft.com/en-us/health-solutions/clinical-workflow/dragon-copilot (sheet: Evidence)
- https://www.fiercepharma.com/marketing/2026-forecast-pharma-ad-dollars-will-continue-shifting-away-traditional-tv (sheet: Evidence)
- https://www.sec.gov/Archives/edgar/data/1516513/000151651326000025/docs-20260331.htm (sheet: Evidence)
- https://www.gov.uk/guidance/advertise-your-medicines (sheet: Evidence)
- https://www.sec.gov/Archives/edgar/data/1478242/000162828026008322/iqv-20251231.htm (sheet: Evidence)
- https://www.globenewswire.com/news-release/2026/10/20/3384107/0/en/global-real-world-evidence-solutions-market-forecast-2026-2031-value-based-care-set-to-double-the-real-world-evidence-market-to-12-billion.html (sheet: Evidence)
- https://www.hhs.gov/ohrp/regulations-and-policy/regulations/45-cfr-46/index.html (sheet: Evidence)

### F · appendix.txt (110 links)

- https://arkenea.com/blog/cost-of-ehr-implementation/
- https://www.digitalhealth.net/2023/02/sheffield-teaching-hospitals-invests-85m-in-new-oracle-cerner-epr/
- https://codingclave.com/blog/hospital-management-software-uae
- https://www.tebra.com/pricing/overview
- https://cliniko.com/pricing/
- https://writeupp.com/pricing
- https://pabau.com/de/blog/medxsmart-preise/
- https://pabau.com/de/blog/indamed-preise/
- https://hackceleration.com/de/labs/vergleich/praxissoftware-hausarzt
- https://clinicea.com/pricing
- https://www.zocdoc.com/about/newpricing
- https://pabau.com/fr/blog/doctolib-tarif/
- https://opendental.com/site/fees.html
- https://www.dentally.com/en-gb/pricing
- https://www.dentally.com/en-ie/pricing
- https://creliohealth.com/pricing/
- https://creliohealth.com/uk/lab-software/lims-pricing/
- https://creliohealth.com/ae/lab-software/lims-pricing/
- https://fitsmallbusiness.com/best-pharmacy-pos-system/
- https://cegedimrx.co.uk/pharmacy-management-system-pricing
- https://ehealthexchange.org/pricing-providers-non-profit-health-information-exchanges-or-networks/
- https://apis.io/plans/metriport/metriport-plans-pricing/
- https://stripe.com/pricing
- https://stripe.com/gb/pricing
- https://stripe.com/de/pricing
- https://stripe.com/ae/pricing
- https://www.claim.md/pricing
- https://www.charmhealth.com/charmtracker/resources/eclaims/clearinghouse-charges.html
- https://www.enter.health/post/medical-billing-clearinghouse-fees-per-claim-flat-fee-all-in-one
- https://www.advancedmd.com/software-pricing/standard/revenue-cycle-management-pricing/
- https://www.quo.com/blog/weave-pricing/
- https://www.wolterskluwer.com/en/solutions/uptodate/pro
- https://bestpractice.bmj.com/info/subscribe
- https://www.wolterskluwer.com/en-gb/solutions/uptodate/pro
- https://commure.com/blog-scribe/scribe-pricing
- https://getfreed.ai/pricing
- https://www.heidihealth.com/pricing
- https://www.capterra.com/p/10003273/Bola-AI/
- https://www.optimizerx.com/blog/rethinking-hcp-digital-reach-transparency-layer
- https://www.zocdoc.com/provider-help/en/articles/10859404-understanding-zocdoc-pricing-and-billing
- https://www.iatrox.com/blog/is-doctify-worth-it-doctors-costs-roi
- https://propharmaresearch.com/en/resources/diffusion/unveiling-cost-factors-real-world-evidence-rwe-studies
- https://vitaccess.com/blogs/how-much-does-a-real-world-study-cost/
- https://api.worldbank.org/v2/country/WLD/indicator/SH.XPD.CHEX.PC.CD?format=json&date=2023
- https://applications.emro.who.int/docs/9789292744649-eng.pdf#page=21
- https://blog.creliohealth.com/how-creliohealth-unified-automated-order-management-for-moh-ksa/
- https://codingclave.com/guides/hospital-management-software-cost-india-2026
- https://creliohealth.com/lab-software/lis-pricing/
- https://data-explorer.oecd.org/vis?df%5Bag%5D=OECD.ELS.HD&df%5Bid%5D=DSD_HEALTH_REAC_HOSP%40DF_HOSP
- https://emrguides.com/cerner-emr-pricing-unveiled-real-life-quotes-and-costs/
- https://hcc.kp.gov.pk/
- https://healthray.com/pricing/
- https://os.phc.org.pk/listPL.aspx
- https://razorpay.com/pricing/
- https://sec.gov/Archives/edgar/data/1169445/000116944525000042/tbrg-20241231.htm
- https://shcc.org.pk/
- https://surescripts.com/why-surescripts/our-impact/annual-impact-report
- https://tribune.com.pk/story/2351649/pessi-to-spend-over-rs50-million-on-hmis
- https://whito.co.uk/dentists/best-software-for-uk-dentists/
- https://wjw.shanxi.gov.cn/zfxxgk/fdzdgknr/ghjh/202608/P020260831335869219767.pdf
- https://www.aha.org/statistics/fast-facts-us-hospitals
- https://www.bd.com/en-us/products-and-solutions/solutions/pharmacy-automation
- https://www.capterra.com/p/106400/PioneerRx/
- https://www.carepatron.com/blog/how-much-do-medical-billing-services-cost/
- https://www.cliniko.com/pricing/
- https://www.cms.gov/data-research/statistics-trends-and-reports/national-health-expenditure-data/nhe-fact-sheet
- https://www.commure.com/blog-scribe/scribe-pricing
- https://www.cqc.org.uk/publications/major-report/state-care/2025-2026/pcs/capacity
- https://www.data.gov.qa/explore/dataset/health-care-facility-classification-by-type-2024/
- https://www.dawn.com/news/1928749
- https://www.drugtopics.com/article/future-pharmacy-automation
- https://www.fiercepharma.com/marketing/2026-forecast-pharma-ad-dollars-will-continue-shifting-away-traditional-tv
- https://www.fortunebusinessinsights.com/agentic-ai-in-healthcare-market-115702
- https://www.fortunebusinessinsights.com/electronic-health-records-ehr-market-102660
- https://www.fortunebusinessinsights.com/generative-artificial-intelligence-ai-in-healthcare-market-109466
- https://www.fortunebusinessinsights.com/healthcare-claims-management-market-106926
- https://www.fortunebusinessinsights.com/industry-reports/clinical-decision-support-systems-market-100605
- https://www.g2.com/products/heidi-health/pricing
- https://www.getfreed.ai/pricing
- https://www.globenewswire.com/news-release/2026/10/20/3384107/0/en/global-real-world-evidence-solutions-market-forecast-2026-2031-value-based-care-set-to-double-the-real-world-evidence-market-to-12-billion.html
- https://www.gov.uk/guidance/advertise-your-medicines
- https://www.healthcareforesights.com/reports/ai-voice-agents-in-healthcare-market
- https://www.hhs.gov/ohrp/regulations-and-policy/regulations/45-cfr-46/index.html
- https://www.microsoft.com/en-us/health-solutions/clinical-workflow/dragon-copilot
- https://www.mordorintelligence.com/industry-reports/dental-practice-management-software-market
- https://www.mordorintelligence.com/industry-reports/healthcare-erp-market
- https://www.mordorintelligence.com/industry-reports/hospital-information-system-market
- https://www.mordorintelligence.com/industry-reports/pharmacy-management-system-market
- https://www.mordorintelligence.com/industry-reports/practice-management-system-market
- https://www.nhsbsa.nhs.uk/statistical-collections/general-pharmaceutical-services-england/general-pharmaceutical-services-england-201617-202526
- https://www.opendental.com/site/fees.html
- https://www.phirda.com/artilce_43712.html
- https://www.pib.gov.in/PressReleasePage.aspx?PRID=2243769
- https://www.pib.gov.in/PressReleasePage.aspx?PRID=2313393
- https://www.researchandmarkets.com/reports/6226000/ai-powered-clinical-documentation-market-report
- https://www.scnsoft.com/healthcare/ehr/implementation/costs
- https://www.sec.gov/Archives/edgar/data/1428336/000142833626000010/hqy-20260131.htm
- https://www.sec.gov/Archives/edgar/data/1478242/000162828026008322/iqv-20251231.htm
- https://www.sec.gov/Archives/edgar/data/1516513/000151651326000025/docs-20260331.htm
- https://www.sec.gov/Archives/edgar/data/1577916/000157791625000011/pinc-20250630.htm
- https://www.sec.gov/Archives/edgar/data/1990354/000199035426000011/way-20251231.htm
- https://www.selecthub.com/ehr/ehr-implementation-cost/
- https://www.stats.gov.cn/sj/zxfb/202602/t20260228_1962662.html
- https://www.stats.gov.sa/
- https://www.stats.gov.sa/en
- https://www.twilio.com/en-us/voice/pricing/us
- https://www.uehp.eu/wp-content/uploads/2025/11/UEHP_FACTBOOK-2025.pdf
- https://www.wolterskluwer.com/en/solutions/uptodate
- https://www.worldhealthexpo.com/insights/healthcare-management/dubai-health-authority-records-an-increase-in-healthcare-facilities-and-workforce
- https://www2.census.gov/programs-surveys/cbp/datasets/2023/cbp23us.zip

### F · competitor-prices-full.xlsx (44 links)

- https://arkenea.com/blog/cost-of-ehr-implementation/ (sheet: Prices)
- https://www.digitalhealth.net/2023/02/sheffield-teaching-hospitals-invests-85m-in-new-oracle-cerner-epr/ (sheet: Prices)
- https://codingclave.com/blog/hospital-management-software-uae (sheet: Prices)
- https://www.tebra.com/pricing/overview (sheet: Prices)
- https://cliniko.com/pricing/ (sheet: Prices)
- https://writeupp.com/pricing (sheet: Prices)
- https://pabau.com/de/blog/medxsmart-preise/ (sheet: Prices)
- https://pabau.com/de/blog/indamed-preise/ (sheet: Prices)
- https://hackceleration.com/de/labs/vergleich/praxissoftware-hausarzt (sheet: Prices)
- https://clinicea.com/pricing (sheet: Prices)
- https://www.zocdoc.com/about/newpricing (sheet: Prices)
- https://pabau.com/fr/blog/doctolib-tarif/ (sheet: Prices)
- https://opendental.com/site/fees.html (sheet: Prices)
- https://www.dentally.com/en-gb/pricing (sheet: Prices)
- https://www.dentally.com/en-ie/pricing (sheet: Prices)
- https://creliohealth.com/pricing/ (sheet: Prices)
- https://creliohealth.com/uk/lab-software/lims-pricing/ (sheet: Prices)
- https://creliohealth.com/ae/lab-software/lims-pricing/ (sheet: Prices)
- https://blog.creliohealth.com/how-creliohealth-unified-automated-order-management-for-moh-ksa/ (sheet: Prices)
- https://fitsmallbusiness.com/best-pharmacy-pos-system/ (sheet: Prices)
- https://cegedimrx.co.uk/pharmacy-management-system-pricing (sheet: Prices)
- https://ehealthexchange.org/pricing-providers-non-profit-health-information-exchanges-or-networks/ (sheet: Prices)
- https://apis.io/plans/metriport/metriport-plans-pricing/ (sheet: Prices)
- https://stripe.com/pricing (sheet: Prices)
- https://stripe.com/gb/pricing (sheet: Prices)
- https://stripe.com/de/pricing (sheet: Prices)
- https://stripe.com/ae/pricing (sheet: Prices)
- https://www.claim.md/pricing (sheet: Prices)
- https://www.charmhealth.com/charmtracker/resources/eclaims/clearinghouse-charges.html (sheet: Prices)
- https://www.enter.health/post/medical-billing-clearinghouse-fees-per-claim-flat-fee-all-in-one (sheet: Prices)
- https://www.advancedmd.com/software-pricing/standard/revenue-cycle-management-pricing/ (sheet: Prices)
- https://www.quo.com/blog/weave-pricing/ (sheet: Prices)
- https://www.wolterskluwer.com/en/solutions/uptodate/pro (sheet: Prices)
- https://bestpractice.bmj.com/info/subscribe (sheet: Prices)
- https://www.wolterskluwer.com/en-gb/solutions/uptodate/pro (sheet: Prices)
- https://commure.com/blog-scribe/scribe-pricing (sheet: Prices)
- https://getfreed.ai/pricing (sheet: Prices)
- https://www.heidihealth.com/pricing (sheet: Prices)
- https://www.capterra.com/p/10003273/Bola-AI/ (sheet: Prices)
- https://www.optimizerx.com/blog/rethinking-hcp-digital-reach-transparency-layer (sheet: Prices)
- https://www.zocdoc.com/provider-help/en/articles/10859404-understanding-zocdoc-pricing-and-billing (sheet: Prices)
- https://www.iatrox.com/blog/is-doctify-worth-it-doctors-costs-roi (sheet: Prices)
- https://propharmaresearch.com/en/resources/diffusion/unveiling-cost-factors-real-world-evidence-rwe-studies (sheet: Prices)
- https://vitaccess.com/blogs/how-much-does-a-real-world-study-cost/ (sheet: Prices)

### F · competitor-pricing-redo.csv (21 links)

- https://www.tebra.com/pricing/overview
- https://clinicea.com/pricing
- https://pabau.com/de/blog/medxsmart-preise/
- https://pabau.com/de/blog/indamed-preise/
- https://hackceleration.com/de/labs/vergleich/praxissoftware-hausarzt
- https://www.opendental.com/site/fees.html
- https://www.dentally.com/en-gb/pricing
- https://whito.co.uk/dentists/best-software-for-uk-dentists/
- https://creliohealth.com/pricing/
- https://creliohealth.com/ae/lab-software/lims-pricing/
- https://creliohealth.com/uk/lab-software/lims-pricing/
- https://fitsmallbusiness.com/best-pharmacy-pos-system/
- https://cegedimrx.co.uk/pharmacy-management-system-pricing
- https://codingclave.com/blog/hospital-management-software-uae
- https://www.digitalhealth.net/2023/02/sheffield-teaching-hospitals-invests-85m-in-new-oracle-cerner-epr/
- https://www.claim.md/pricing
- https://www.carepatron.com/blog/how-much-do-medical-billing-services-cost/
- https://www.advancedmd.com/software-pricing/standard/revenue-cycle-management-pricing/
- https://www.commure.com/blog-scribe/scribe-pricing
- https://www.g2.com/products/heidi-health/pricing
- https://www.optimizerx.com/blog/rethinking-hcp-digital-reach-transparency-layer

### F · market-impact-full.xlsx (15 links)

- https://www.quo.com/blog/weave-pricing/ (sheet: Changes)
- https://bestpractice.bmj.com/info/subscribe (sheet: Changes)
- https://www.wolterskluwer.com/en/solutions/uptodate/pro (sheet: Changes)
- https://commure.com/blog-scribe/scribe-pricing (sheet: Changes)
- https://getfreed.ai/pricing (sheet: Changes)
- https://www.tebra.com/pricing/overview (sheet: Changes)
- https://www.charmhealth.com/charmtracker/resources/eclaims/clearinghouse-charges.html (sheet: Changes)
- https://www.claim.md/pricing (sheet: Changes)
- https://propharmaresearch.com/en/resources/diffusion/unveiling-cost-factors-real-world-evidence-rwe-studies (sheet: Changes)
- https://vitaccess.com/blogs/how-much-does-a-real-world-study-cost/ (sheet: Changes)
- https://arkenea.com/blog/cost-of-ehr-implementation/ (sheet: Changes)
- https://opendental.com/site/fees.html (sheet: Changes)
- https://creliohealth.com/ae/lab-software/lims-pricing/ (sheet: Changes)
- https://creliohealth.com/pricing/ (sheet: Changes)
- https://fitsmallbusiness.com/best-pharmacy-pos-system/ (sheet: Changes)

### F · price-research-findings.md (13 links)

- https://sec.gov/Archives/edgar/data/1169445/000116944525000042/tbrg-20241231.htm
- https://arkenea.com/blog/cost-of-ehr-implementation/
- https://emrguides.com/cerner-emr-pricing-unveiled-real-life-quotes-and-costs/
- https://codingclave.com/guides/hospital-management-software-cost-india-2026
- https://healthray.com/pricing/
- https://tribune.com.pk/story/2351649/pessi-to-spend-over-rs50-million-on-hmis
- https://www.selecthub.com/ehr/ehr-implementation-cost/
- https://www.scnsoft.com/healthcare/ehr/implementation/costs
- https://fitsmallbusiness.com/best-pharmacy-pos-system/
- https://www.capterra.com/p/106400/PioneerRx/
- https://www.drugtopics.com/article/future-pharmacy-automation
- https://propharmaresearch.com/en/resources/diffusion/unveiling-cost-factors-real-world-evidence-rwe-studies
- https://vitaccess.com/blogs/how-much-does-a-real-world-study-cost/

### F · reprice_full.py (44 links)

- https://arkenea.com/blog/cost-of-ehr-implementation/
- https://www.digitalhealth.net/2023/02/sheffield-teaching-hospitals-invests-85m-in-new-oracle-cerner-epr/
- https://codingclave.com/blog/hospital-management-software-uae
- https://www.tebra.com/pricing/overview
- https://cliniko.com/pricing/
- https://writeupp.com/pricing
- https://pabau.com/de/blog/medxsmart-preise/
- https://pabau.com/de/blog/indamed-preise/
- https://hackceleration.com/de/labs/vergleich/praxissoftware-hausarzt
- https://clinicea.com/pricing
- https://www.zocdoc.com/about/newpricing
- https://pabau.com/fr/blog/doctolib-tarif/
- https://opendental.com/site/fees.html
- https://www.dentally.com/en-gb/pricing
- https://www.dentally.com/en-ie/pricing
- https://creliohealth.com/pricing/
- https://creliohealth.com/uk/lab-software/lims-pricing/
- https://creliohealth.com/ae/lab-software/lims-pricing/
- https://blog.creliohealth.com/how-creliohealth-unified-automated-order-management-for-moh-ksa/
- https://fitsmallbusiness.com/best-pharmacy-pos-system/
- https://cegedimrx.co.uk/pharmacy-management-system-pricing
- https://ehealthexchange.org/pricing-providers-non-profit-health-information-exchanges-or-networks/
- https://apis.io/plans/metriport/metriport-plans-pricing/
- https://stripe.com/pricing
- https://stripe.com/gb/pricing
- https://stripe.com/de/pricing
- https://stripe.com/ae/pricing
- https://www.claim.md/pricing
- https://www.charmhealth.com/charmtracker/resources/eclaims/clearinghouse-charges.html
- https://www.enter.health/post/medical-billing-clearinghouse-fees-per-claim-flat-fee-all-in-one
- https://www.advancedmd.com/software-pricing/standard/revenue-cycle-management-pricing/
- https://www.quo.com/blog/weave-pricing/
- https://www.wolterskluwer.com/en/solutions/uptodate/pro
- https://bestpractice.bmj.com/info/subscribe
- https://www.wolterskluwer.com/en-gb/solutions/uptodate/pro
- https://commure.com/blog-scribe/scribe-pricing
- https://getfreed.ai/pricing
- https://www.heidihealth.com/pricing
- https://www.capterra.com/p/10003273/Bola-AI/
- https://www.zocdoc.com/provider-help/en/articles/10859404-understanding-zocdoc-pricing-and-billing
- https://www.iatrox.com/blog/is-doctify-worth-it-doctors-costs-roi
- https://www.optimizerx.com/blog/rethinking-hcp-digital-reach-transparency-layer
- https://propharmaresearch.com/en/resources/diffusion/unveiling-cost-factors-real-world-evidence-rwe-studies
- https://vitaccess.com/blogs/how-much-does-a-real-world-study-cost/

### F · README.md (4 links)

- https://apps.who.int/nha/database/DocumentationCentre/GetFile/65127251/en
- https://unstats.un.org/unsd/methodology/m49/overview/
- https://api.worldbank.org/v2/country/all/indicator/SP.POP.TOTL?date=2024&format=json&per_page=400
- https://api.worldbank.org/v2/country/all/indicator/SH.MED.PHYS.ZS?date=2014:2024&format=json&per_page=10000

### F · Wumi-Model-and-Evidence.xlsx (2 links)

- https://pmdc.pk/ (sheet: Market)
- https://www.stats.gov.sa/documents/20117/2435273/Healthcare%2BEstablishments%2Band%2BWorkforce%2BStatistics%2BPublication%2B2024%2BEN%2B%281%29.pdf/a9775b6f-5333-c2d7-4f32-dcb5d8c549b0 (sheet: Market)

### F · build_company_workbook.py (2 links)

- https://pmdc.pk/
- https://www.stats.gov.sa/documents/20117/2435273/Healthcare%2BEstablishments%2Band%2BWorkforce%2BStatistics%2BPublication%2B2024%2BEN%2B%281%29.pdf/a9775b6f-5333-c2d7-4f32-dcb5d8c549b0

### F · Wumi-Global-Market.md (172 links)

- https://www.fortunebusinessinsights.com/hospital-emr-systems-market-115346
- https://apps.who.int/nha/database/DocumentationCentre/GetFile/65127251/en
- https://api.worldbank.org/v2/country?format=json&per_page=400
- https://www.grandviewresearch.com/horizon/statistics/electronic-health-records-market/end-use/hospital/global
- https://www.instahms.com/row/pricing
- https://www.salinasvalleyhealth.com/documents/2024%20agendas-packets/finance/05may/Fin-05-20-24-PACKET3.pdf#page=17
- https://www.sell2wales.gov.wales/search/show/search_view.aspx?ID=NOV675949&catID=
- https://agp.gov.pk/SiteImage/Policy/CONSOLIDATED%20AUDIT%20REPORT%20-%20PUNJAB%20AY2023-24.pdf#page=82
- https://instacare.com.pk/hmis/best-hospital-management-software-in-pakistan/
- https://www.sec.gov/Archives/edgar/data/78003/000007800326000026/pfe-20251231.htm
- https://www.sec.gov/Archives/edgar/data/1516513/000151651326000025/docs-20260331.htm
- https://www.medtecheurope.org/wp-content/uploads/2026/10/facts-figures-2026-digital.pdf#page=15
- https://www.sec.gov/Archives/edgar/data/1093557/000109355726000027/dxcm-20251231.htm
- https://www.zocdoc.com/provider-help/en/articles/8709747-what-is-sponsored-results
- https://population.un.org/wpp/
- https://iris.who.int/bitstream/handle/10665/379750/9789240104495-eng.pdf
- https://apps.who.int/nha/database/Home/IndicatorsDownload/en
- https://unstats.un.org/unsd/methodology/m49/overview/
- https://population.un.org/wpp/assets/Excel%20Files/1_Indicator%20(Standard
- https://ghoapi.azureedge.net/api/HWF_0001?%24filter=TimeDim%20ge%202010%20and%20TimeDim%20le%202024&%24format=json
- https://ghoapi.azureedge.net/api/HWF_0002?%24filter=TimeDim%20ge%202010%20and%20TimeDim%20le%202024&%24format=json
- https://data.who.int/indicators/i/CCCEBB2/217795A
- https://api.worldbank.org/v2/country/all/indicator/SH.XPD.CHEX.PC.CD?format=json&date=2023:2024&per_page=30000
- https://apps.who.int/nha/database/DocumentationCentre/GetTree/en
- https://api.worldbank.org/v2/country/all/indicator/SH.MED.PHYS.ZS?date=2014:2024&format=json&per_page=10000
- https://api.worldbank.org/v2/country/all/indicator/SP.POP.TOTL?date=2024&format=json&per_page=400
- https://data.worldbank.org/indicator/SH.MED.PHYS.ZS
- https://www2.census.gov/programs-surveys/cbp/datasets/2023/cbp23us.zip
- https://www.ama-assn.org/system/files/2024-prp-pp-characteristics.pdf
- https://www.economia.gob.mx/datamexico/es/profile/industry/offices-of-physicians?redirect=true
- https://cnes2.datasus.gov.br/Mod_Ind_Unidade.asp?VComp=202412&VEstado=00
- https://digital.nhs.uk/data-and-information/publications/statistical/patients-registered-at-a-gp-practice/march-2024
- https://files.digital.nhs.uk/E7/BD21B4/gp-reg-pat-prac-all.zip
- https://www.health.go.ke/sites/default/files/2024-01/Kenya%20Health%20Facility%20Census%20Report%20September%202023.pdf
- https://www.mhlw.go.jp/toukei/saikin/hw/iryosd/24/dl/02sisetu06.pdf
- https://www.health.govt.nz/publications/health-and-independence-report-2025-online-version
- https://digital.nhs.uk/data-and-information/publications/statistical/general-and-personal-medical-services/31-march-2024
- https://www.cms.gov/data-research/statistics-trends-and-reports/national-health-expenditure-data/nhe-fact-sheet
- https://www.cihi.ca/en/national-health-expenditure-trends/nhex-trends-reports/nhex-trends-2026-snapshot
- https://www.cihi.ca/sites/default/files/document/health-expenditure-data-in-brief-2026-en.pdf
- https://api.worldbank.org/v2/country/all/indicator/PA.NUS.FCRF?date=2023:2024&format=json&per_page=1000
- https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Healthcare_expenditure_statistics_by_function
- https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/11/health-at-a-glance-2025_a894f72e/8f9e3f98-en.pdf#page=167
- https://stat.link/qx5d49
- https://www.oecd.org/en/publications/institutionalising-health-accounts-in-brazil_b6d405f9-en/full-report/putting-brazilian-health-spending-data-into-an-international-context_443a3911.html
- https://www.moh.gov.gh/wp-content/uploads/2025/05/Final-2018-2022-Ghana-National_Health_Accounts_Report.pdf#page=34
- https://www.aihw.gov.au/reports/health-welfare-expenditure/health-expenditure-australia-2023-24/contents/summary
- https://www.aihw.gov.au/reports/health-welfare-expenditure/health-expenditure-australia-2023-24/contents/trends-by-area-of-spending/primary-health-care
- https://api.worldbank.org/v2/country/all/indicator/SH.XPD.CHEX.PC.CD?date=2023:2024&format=json&per_page=1000
- https://api.worldbank.org/v2/country/all/indicator/SP.POP.TOTL?date=2023&format=json&per_page=400
- https://healthit.gov/data/quickstats/office-based-physician-electronic-health-record-adoption/
- https://www.cma.ca/about-us/what-we-do/press-room/canada-health-infoway-canadian-medical-association-survey-shows-physicians-are-embracing-connected
- https://www.cetic.br/pt/tics/saude/2024/estabelecimentos/B1/expandido/
- https://www.kbv.de/media/sp/2024-11-19_kurzbericht_IGES_praxisbarometer_digitalisierung_2024.pdf
- https://www.mhlw.go.jp/content/10800000/000938782.pdf
- https://www.commonwealthfund.org/international-health-policy-center/system-stats/primary-care-physicians-emrs
- https://www.destatis.de/DE/Themen/Branchen-Unternehmen/Dienstleistungen/Tabellen/kost-03-grundzahlen-aerzte-bereiche.html
- https://apps.who.int/nha/database/
- https://www.nhc.gov.cn/guihuaxxs/c100133/202512/f1c3a3c617484a27a1a26a468afbaeee/files/2024%E5%B9%B4%E6%88%91%E5%9B%BD%E5%8D%AB%E7%94%9F%E5%81%A5%E5%BA%B7%E4%BA%8B%E4%B8%9A%E5%8F%91%E5%B1%95%E7%BB%9F%E8%AE%A1%E5%85%AC%E6%8A%A5-20251201161542231.pdf#page=6
- https://www.federalreserve.gov/releases/g5a/20250106/
- https://nhsrcindia.org/sites/default/files/2026-11/NHA%20Report%202023-24.pdf#page=34
- https://www.indiabudget.gov.in/budget2024-25/economicsurvey/doc/Statistical-Appendix-in-English.pdf#page=115
- https://www.mhlw.go.jp/toukei/saikin/hw/k-iryohi/24/dl/R06houdou.pdf
- https://www.mhlw.go.jp/toukei/saikin/hw/k-iryohi/24/dl/R06kekka.pdf#page=3
- https://fred.stlouisfed.org/graph/fredgraph.csv?id=DEXJPUS&cosd=2024-04-01&coed=2025-03-31
- https://www.index.go.kr/unity/potal/main/EachDtlPageDetail.do?idx_cd=1431
- https://nhic.gov.sa/standards/Reports/National%20Health%20Accounts-%202022-2023.pdf#page=18
- https://mohap.gov.ae/documents/37849/874734/UAE%2BStatistical%2BAnnual%2BReport%2B2023.pdf/484bbd9a-a2ce-f8e5-cb90-c1023269766a?t=1747803829784
- https://setjen.kemkes.go.id/uploads/topics/17756339124970.pdf#page=24
- https://www.who.int/indonesia/news/detail/12-02-2026-indonesia-health-accounts-2024--strengthening-evidence-for-sustainable-health-financing
- https://setjen.kemkes.go.id/uploads/topics/17736305521153.pdf#page=61
- https://www.stat.go.jp/english/data/nenkan/76nenkan/pdf/30e.pdf#page=25
- https://www.aihw.gov.au/reports/health-welfare-expenditure/health-expenditure-australia-2023-24/contents/overview/total-health-spending
- https://www.aihw.gov.au/reports/health-welfare-expenditure/health-expenditure
- https://www.ato.gov.au/api/public/content/0-934455fa-7f46-40b2-87e4-be5530a8398e
- https://www.commonwealthfund.org/international-health-policy-center/countries/china
- https://nhsrcindia.org/sites/default/files/2026-11/NHA%20Report%202023-24.pdf#page=61
- https://www.mhlw.go.jp/toukei/saikin/hw/iryosd/24/dl/11gaikyou06.pdf#page=21
- https://www.nhc.gov.cn/guihuaxxs/c100133/202512/f1c3a3c617484a27a1a26a468afbaeee/files/2024%E5%B9%B4%E6%88%91%E5%9B%BD%E5%8D%AB%E7%94%9F%E5%81%A5%E5%BA%B7%E4%BA%8B%E4%B8%9A%E5%8F%91%E5%B1%95%E7%BB%9F%E8%AE%A1%E5%85%AC%E6%8A%A5-20251201161542231.pdf
- https://www.hira.or.kr/cms/open/04/04/12/2025_3.pdf#page=11
- https://www.isahd.ae/content/docs/HASD_2024%20.pdf
- https://www.isahd.ae/Home/Reports
- https://www.centralbank.ae/media/w53dpzhe/fx_jul24_en.pdf#page=1
- https://www.chi.gov.sa/en/Uniplat/Documents/PD03.pdf
- https://uaelegislation.gov.ae/en/legislations/1209/download
- https://www.doh.gov.ae/-/media/Feature/Resources/Circulars/2026/212--2026.ashx
- https://ec.europa.eu/eurostat/documents/3859598/7985806/KS-05-19-103-EN-N.pdf/60aa44b0-2738-4c4d-be4b-48b6590be1b0
- https://www.grandviewresearch.com/industry-analysis/practice-management-systems-market
- https://www.psmarketresearch.com/market-analysis/practice-management-systems-market
- https://www.theinsightpartners.com/reports/practice-management-system-market
- https://www.fortunebusinessinsights.com/practice-management-system-market-109488
- https://www.mordorintelligence.com/industry-reports/practice-management-system-market
- https://www.verifiedmarketresearch.com/product/clinic-management-software-market/
- https://www.grandviewresearch.com/press-release/global-practice-management-systems-market
- https://www.sec.gov/Archives/edgar/data/920148/000092014825000032/lh-20241231.htm
- https://www.credenceresearch.com/report/clinical-laboratory-services-market
- https://www.transparencymarketresearch.com/clinical-laboratory-services-market-report.html
- https://www.expertmarketresearch.com/reports/clinical-laboratory-services-market
- https://www.grandviewresearch.com/industry-analysis/clinical-laboratory-services-market
- https://www.fortunebusinessinsights.com/industry-reports/clinical-laboratory-services-market-100725
- https://www.mordorintelligence.com/industry-reports/clinical-laboratory-services-market
- https://www.oecd.org/en/publications/health-at-a-glance-2025_8f9e3f98-en/full-report/pharmaceutical-expenditure_ab82eef9.html
- https://www.credenceresearch.com/report/retail-pharmacy-market
- https://www.prnewswire.com/news-releases/retail-pharmacy-market-to-reach-usd-1-97-trillion-by-2032--driven-by-aging-population-and-digital-health-expansion--credence-research-302681513.html
- https://www.mordorintelligence.com/industry-reports/retail-pharmacy-market
- https://www.grandviewresearch.com/industry-analysis/pharmacy-market-report
- https://www.fortunebusinessinsights.com/pharmacy-market-110942
- https://www.grandviewresearch.com/press-release/global-pharmacy-market
- https://www.grandviewresearch.com/horizon/outlook/pharmacy-market-size/global
- https://s2.q4cdn.com/390454341/files/doc_earnings/2025/q1/supplemental-info/Supplemental-Information.pdf
- https://www.cliniko.com/pricing/
- https://mediflow.pk/pricing/
- https://api.worldbank.org/v2/country/PAK/indicator/PA.NUS.FCRF?date=2024&format=json
- https://www.pib.gov.in/PressReleasePage.aspx?PRID=2278996&lang=1&reg=6
- https://api.worldbank.org/v2/country/IND/indicator/PA.NUS.FCRF?date=2024&format=json
- https://meps.ahrq.gov/data_stats/download_data/pufs/h254a/h254adoc.shtml
- https://www.precedenceresearch.com/clinical-laboratory-services-market
- https://www.gminsights.com/industry-analysis/real-world-evidence-solutions-market
- https://www.emarketer.com/content/pharma-s-digital-hcp-investment-rises-marketers-pair-ads-with-rep-outreach/
- https://www.imarcgroup.com/real-world-evidence-solutions-market
- https://www.mordorintelligence.com/industry-reports/real-world-evidence-solutions-market
- https://www.grandviewresearch.com/industry-analysis/real-world-evidence-solutions-market-report
- https://www.marketsandmarkets.com/Market-Reports/real-world-evidence-solution-market-76173991.html
- https://www.fortunebusinessinsights.com/real-world-evidence-solutions-market-107676
- https://www.marketresearch.com/IMARC-v3797/Real-Evidence-Solutions-Component-Clinical-40669753/
- https://www.prnewswire.com/news-releases/real-world-evidence-solutions-market-worth-4-5-billion--marketsandmarkets-302063988.html
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/north-america
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/europe
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/asia-pacific
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/latin-america
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/middle-east-africa
- https://www.marketsandmarkets.com/Market-Reports/geography/real-world-evidence-solution-market/North-America
- https://www.marketsandmarkets.com/Market-Reports/geography/real-world-evidence-solution-market/Europe
- https://www.marketsandmarkets.com/Market-Reports/geography/real-world-evidence-solution-market/Asia-Pacific
- https://www.marketsandmarkets.com/Market-Reports/geography/real-world-evidence-solution-market/latin-America
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/mexico
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/brazil
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/argentina
- https://unstats.un.org/unsd/methodology/m49/
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/south-africa
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/india
- https://www.dra.gov.pk/wp-content/uploads/2024/11/Guidelines-on-EMHP.pdf
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/japan
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/china
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/thailand
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/saudi-arabia
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/uae
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/australia
- https://jamanetwork.com/journals/jama/fullarticle/2720029
- https://www.linkedin.com/posts/mediaradar-inc-_mediaradar-pharma-marketingintelligence-activity-7346247573143285764-qvYg
- https://www.emarketer.com/content/pharma-marketers-spent-more-than--10-billion-on-prescription-drug-ads-last-year
- https://www.emarketer.com/content/pharma-accounts-nearly-90-of-broader-industry-digital-ad-spending
- https://4277189.fs1.hubspotusercontent-na1.net/hubfs/4277189/MARKETING%20CONTENT/05.%20KEEN%20IN%20THE%20NEWS/B2B_Digital_Ad_Spend_Forecast_2023_eMarketer.pdf#page=9
- https://www.iqvia.com/-/media/iqvia/pdfs/library/infographics/2025/channeldynamics-infographic.pdf
- https://www.abpi.org.uk/media/blogs/2025/june/disclosure-uk-2024-new-record-for-transparency-with-nine-in-ten-healthcare-professionals-named-in-database/
- https://www.medicinesaustralia.com.au/code/transparency-reporting/payments-to-healthcare-professionals/
- https://pdf.dfcfw.com/pdf/H3_AP202504301665085403_1.pdf#page=15
- https://www.citeline.com/-/media/0696EC887C5543CCAD59E8B689FC1177#page=1
- https://www.efpia.eu/media/2rxdkn43/the-pharmaceutical-industry-in-figures-2024.pdf
- https://en.jpma.or.jp/about/member/company/
- https://www.ifpma.org/about-us/membership/become-a-member/
- https://www.sec.gov/Archives/edgar/data/1516513/000151651324000035/docs-20240331.htm
- https://investors.tempus.com/news/news-details/2025/Tempus-Reports-Fourth-Quarter-and-Full-Year-2024-Results-02-24-2025/default.aspx
- https://www.dra.gov.pk/about_us/legislation/sros/ethical-marketing-to-healthcare-professionals-rules-2021-s-r-o-1472i-2021/
- https://www.cms.gov/priorities/key-initiatives/open-payments
- https://www.iclinic.com.br/precos/
- https://hospital.or.ke/pricing/
- https://techsacare.com/insights/clinic-management-software-price-pakistan
- https://www.oig.hhs.gov/reports/all/2026/total-medicare-part-b-spending-on-lab-tests-rose-in-2024-driven-by-increased-spending-on-genetic-tests/
- https://www.medicalschemes.co.za/wp-content/uploads/2024/11/CMS_Industry-Report-2024_v12_211124.pdf
- https://applications.emro.who.int/docs/9789292741549-eng.pdf
- https://www.citeline.com/-/media/0696EC887C5543CCAD59E8B689FC1177

### F · Wumi-Investor-Diligence.md (438 links)

- https://wumihealth.com/
- https://www.fortunebusinessinsights.com/hospital-emr-systems-market-115346
- https://doi.org/10.1016/j.cell.2019.02.048
- https://doi.org/10.1371/journal.pdig.0000022
- https://app.wumihealth.com/login
- https://www.fda.gov/regulatory-information/search-fda-guidance-documents/real-world-data-assessing-electronic-health-records-and-medical-claims-data-support-regulatory
- https://www.who.int/observatories/global-observatory-on-health-research-and-development/monitoring/number-of-clinical-trials-by-year-country-who-region-and-income-group/
- https://pmc.ncbi.nlm.nih.gov/articles/PMC10550831/
- https://www.fda.gov/media/145718/download
- https://www.fda.gov/media/193285/download
- https://pmc.ncbi.nlm.nih.gov/articles/PMC7380073/
- https://www.ebi.ac.uk/gwas/docs/ancestry-data/
- https://journals.plos.org/digitalhealth/article?id=10.1371/journal.pdig.0000022
- https://doi.org/10.1371/journal.pdig.0001283
- https://pmc.ncbi.nlm.nih.gov/articles/PMC9374341/
- https://pmc.ncbi.nlm.nih.gov/articles/PMC9287492/
- https://researchinformation.umcutrecht.nl/en/publications/a-12-gene-pharmacogenetic-panel-to-prevent-adverse-drug-reactions/
- https://www.nature.com/articles/s41598-022-09679-8
- https://europepmc.org/article/MED/9241658
- https://pmc.ncbi.nlm.nih.gov/articles/PMC8249478/
- https://pmc.ncbi.nlm.nih.gov/articles/PMC5546947/
- https://pmc.ncbi.nlm.nih.gov/articles/PMC6714692/
- https://pmc.ncbi.nlm.nih.gov/articles/PMC8797234/
- https://europepmc.org/article/MED/25305458
- https://pmc.ncbi.nlm.nih.gov/articles/PMC5847474/
- https://europepmc.org/article/MED/21428768
- https://pmc.ncbi.nlm.nih.gov/articles/PMC5007158/
- https://pmc.ncbi.nlm.nih.gov/articles/PMC8847489/
- https://pmc.ncbi.nlm.nih.gov/articles/PMC9035072/
- https://pmc.ncbi.nlm.nih.gov/articles/PMC7808260/
- https://pmc.ncbi.nlm.nih.gov/articles/PMC12205144/
- https://pmc.ncbi.nlm.nih.gov/articles/PMC8218233/
- https://www.nature.com/articles/s41591-022-01772-9
- https://pmc.ncbi.nlm.nih.gov/articles/PMC11147584/
- https://hl7.org/fhir/R4/diagnosticreport.html
- https://hl7.org/fhir/R4/bundle.html
- https://hl7.org/fhir/R4/security.html
- https://doi.org/10.1371/journal.pone.0199456
- https://pmc.ncbi.nlm.nih.gov/articles/PMC4947792/
- https://www.aku.edu/events/hsra/Documents/Final%20Abstract%20Book%202013.pdf#page=355
- https://doi.org/10.1186/1472-6963-13-495
- https://pmc.ncbi.nlm.nih.gov/articles/PMC4722040/
- https://www.who.int/news/item/16-09-2022-who-calls-for-urgent-action-by-countries-for-achieving-medication-without-harm
- https://www.who.int/publications/i/item/9789241512657
- https://phb.nih.org.pk/integratedisease-surveillance-and-response
- https://www.who.int/publications/i/item/9789240063587
- https://www.who.int/publications/i/item/9789240101432
- https://www.who.int/emergencies/outbreak-toolkit/disease-outbreak-toolboxes/dengue-outbreak-toolbox
- https://www.who.int/publications/m/item/vaccine-preventable-diseases-surveillance-standards-typhoid
- https://www.who.int/emergencies/outbreak-toolkit/disease-outbreak-toolboxes/cholera-outbreak-toolbox
- https://www.gtfcc.org/resources/public-health-surveillance-for-cholera/
- https://www.who.int/teams/global-influenza-programme/surveillance-and-monitoring/case-definitions-for-ili-and-sari
- https://www.hhs.gov/hipaa/for-professionals/special-topics/de-identification/index.html
- https://www.cdc.gov/mmwr/preview/mmwrhtml/rr5013a1.htm
- https://www.postgresql.org/docs/18/sql-createfunction.html
- https://www.postgresql.org/docs/18/ddl-rowsecurity.html
- https://www.postgresql.org/docs/18/pgcrypto.html
- https://hl7.org/fhir/R4/validation.html
- https://hl7.org/fhir/R4/terminologies.html
- https://www.chi.gov.sa/en/Uniplat/Documents/PD03.pdf
- https://www.doh.gov.ae/-/media/Feature/Resources/Circulars/2026/212--2026.ashx
- https://ihra.gov.pk/reg_and_lic/
- https://www.dra.gov.pk/therapeutic-goods/medical-devices/risk-classification/
- https://www.nadra.gov.pk/verification
- https://archive.sbp.org.pk/psd/2014/C3.htm
- https://pakistancode.gov.pk/pdffiles/administrator6a061efe0ed5bd153fa8b79b8eb4cba7.pdf
- https://www.senate.gov.pk/en/acts.php
- https://www.moitt.gov.pk/Legislations
- https://senate.gov.pk/en/billsummary.php?bid=1182
- https://www.nadra.gov.pk/media-release/nadra-unveils-nishan-pakistan-to-strengthen-secure-identity-verification-and-power-pakistans-digital-economy-4e319da8
- https://sindhlaws.gov.pk/setup/publications_SindhCode/PUB-NEW-23-000066.pdf
- https://dgkhan.punjab.gov.pk/system/files/Procedure-Rules-for-Drug-Sale-License.pdf
- https://os.phc.org.pk/act.aspx
- https://os.phc.org.pk/licensingType.aspx
- https://os.phc.org.pk/MSDS_Download_.aspx
- https://shcc.org.pk/registration/
- https://shcc.org.pk/wp-content/uploads/2025/06/SDS-for-Clinics-Primary-Healthcare-Facilities.pdf
- https://shcc.org.pk/wp-content/uploads/2025/06/Sindh-Service-Delivery-Standards-v7.pdf#page=22
- https://www.pakp.gov.pk/wp-content/uploads/2024/05/The-Khyber-Pakhtunkhwa-Health-Care-Commission-Act-2015-Act-No.-V-2015.pdf#page=10
- https://hcc.kp.gov.pk/wp-content/uploads/2025/11/SDS-for-GP-and-Specialist-Clinics-2nd-Edition.pdf
- https://ihra.gov.pk/wp-content/uploads/2026/09/GP-MSDS-updated24-09-26.pdf#page=24
- https://ihra.gov.pk/wp-content/uploads/2026/09/GP-MSDS-updated24-09-26.pdf#page=25
- https://www.dra.gov.pk/therapeutic-goods/medical-devices/is-it-a-medical-device/
- https://dra.gov.pk/wp-content/uploads/2022/02/FFMedicalDevicesRules2017Notifiedon16-01-2018-1.pdf#page=69
- https://www.dra.gov.pk/about_us/legislation/sros/amendment-in-medical-devices-rules-2017-s-r-o-1049i-2025/
- https://archive.sbp.org.pk/PS/PSOSP.htm
- https://www.sbp.org.pk/circulars/pspod-circular-no-03-of-2023
- https://www.psw.gov.pk/media/Legal/Laws/PSW-Act-2021.pdf
- https://www.sbp.org.pk/our-operations/payments-ecosystem-and-infrastructure/emis-and-pso-psps
- https://www.chi.gov.sa/en/MediaCenter/News/pages/news-11-3-2021.aspx
- https://dgp.sdaia.gov.sa/wps/portal/pdp/knowledgecenter/details/PDPL
- https://dgp.sdaia.gov.sa/wps/wcm/connect/f579bc32-fda8-47bd-bc6f-66b8cb77985c/ENG-Guide%2Bto%2Bthe%2Bsaudi%2BPDP%2Blaw%2Bfor%2Bcontrollers%2Bprocessors.pdf?MOD=AJPERES#page=15
- https://dgp.sdaia.gov.sa/wps/portal/pdp/knowledgecenter/details/PDPL2
- https://dgp.sdaia.gov.sa/wps/portal/pdp/knowledgecenter/details/RegulationonPersonalDataTransferOutsidetheKingdom
- https://laws.boe.gov.sa/Files/Download/?attId=8b926e0f-4acc-4093-9415-adbb0107f1c7#page=9
- https://ncbe.kacst.gov.sa/en/standards-and-regulations/
- https://portal.nphies.sa/ig/usecase-eligibility.html
- https://portal.nphies.sa/ig/usecase-prior-authorizations.html
- https://portal.nphies.sa/ig/usecase-claims.html
- https://www.chi.gov.sa/en/aboutchi/Pages/who-we-are.aspx
- https://www.chi.gov.sa/en/Uniplat/Documents/GC%2004-EN.pdf
- https://www.sfda.gov.sa/en/guide/19247
- https://sfda.gov.sa/en/regulations/requirements-medical-devices-marketing-authorization-mds-req-1
- https://rulebook.sama.gov.sa/en/guidelines-apply-payment-service-providers-license
- https://www.uaelegislation.gov.ae/en/legislations/1972/download
- https://uaelegislation.gov.ae/en/legislations/1209/download
- https://uaelegislation.gov.ae/en/legislations/1444
- https://mohap.gov.ae/en/w/ministerial-decree-no.-51-of-the-year-2021-regarding-cases-in-which-health-data-and-information-may-be-stored-or-transferred-outside-the-country
- https://uaelegislation.gov.ae/en/legislations/1209/download#page=8
- https://uaelegislation.gov.ae/en/legislations/1209/download#page=11
- https://services.dha.gov.ae/sheryan/wps/portal/home/circular-details?circularRefNo=CIR-2022-00000231&fromHome=true&isPublicCircular=true
- https://dha.gov.ae/uploads/102022/NABIDH%20Policies%20%26%20Standards%20-Authentication%20and%20Authorization%20policy2022102621.pdf
- https://dha.gov.ae/uploads/102022/NABIDH%20Policies%20%26%20Standards%20-%20Subject%20of%20Care%20Rights20221018860.pdf
- https://www.doh.gov.ae/en/resources/HIE
- https://mohap.gov.ae/en/riayati/about-numr
- https://www.doh.gov.ae/en/news/uae-health-authorities-announce-successful-integration-between-riayati-malaffi-and-nabidh
- https://www.uaelegislation.gov.ae/en/legislations/2195/download#page=5
- https://www.ede.gov.ae/en/w/issuance-of-marketing-authorization-for-a-medical-device
- https://rulebook.centralbank.ae/en/rulebook/article-3-license-categories
- https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/business-associates/index.html
- https://www.ftc.gov/business-guidance/resources/complying-ftcs-health-breach-notification-rule-0
- https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/
- https://www.odpc.go.ke/wp-content/uploads/2024/03/THE-DATA-PROTECTION-GENERAL-REGULATIONS-2021-1.pdf
- https://www.dha.go.ke/uploads/The_Digital_Health_Health_Information_Management_Procedures_Regulations_2025_d3437d6834.pdf
- https://ndpc.gov.ng/wp-content/uploads/2024/03/Nigeria_Data_Protection_Act_2023.pdf
- https://ndpc.gov.ng/wp-content/uploads/2025/03/NDP-ACT-GAID-2025-MARCH-20TH.pdf
- https://jdih.kemkes.go.id/storage/documents/pdfs/2022permenkes024.pdf
- https://satusehat.kemkes.go.id/platform/docs/id/fhir/resources/patient/
- https://www.meity.gov.in/static/uploads/2025/11/c56ceae6c383460ca69577428d36828b.pdf
- https://abdm.gov.in/strapicms/uploads/HIP_HIU_Guidelines_f85df336ec.pdf
- https://www.hhs.gov/hipaa/for-professionals/privacy/laws-regulations/index.html
- https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html
- https://www.hhs.gov/hipaa/for-professionals/covered-entities/sample-business-associate-agreement-provisions/index.html
- https://www.hhs.gov/hipaa/for-professionals/security/laws-regulations/index.html
- https://www.hhs.gov/hipaa/for-professionals/privacy/laws-regulations/combined-regulation-text/omnibus-hipaa-rulemaking/index.html
- https://www.hhs.gov/hipaa/for-professionals/breach-notification/index.html
- https://www.hhs.gov/hipaa/for-professionals/faq/does-hipaa-require-covered-entities-to-keep-medical-records-for-any-period/index.html
- https://www.hhs.gov/hipaa/for-professionals/compliance-enforcement/audit/protocol/index.html
- https://www.hhs.gov/hipaa/for-professionals/faq/how-timely-must-a-covered-entity-be/index.html
- https://www.govinfo.gov/content/pkg/FR-2026-11-19/html/2026-23429.htm
- https://www.hhs.gov/hipaa/for-professionals/security/hipaa-security-rule-nprm/index.html
- https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/disclosures-public-health-activities/index.html
- https://www.fda.gov/regulatory-information/search-fda-guidance-documents/clinical-decision-support-software
- https://eur-lex.europa.eu/eli/dec_impl/2021/914/oj/eng
- https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX%3A32025R0327
- https://health.ec.europa.eu/ehealth-digital-health-and-care/european-health-data-space-regulation-ehds_en
- https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32017R0745
- https://eur-lex.europa.eu/eli/reg/2017/746/oj/eng
- https://eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27/eng
- https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng
- https://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force
- https://kenyalaw.org/akn/ke/act/2019/24/
- https://odpc.go.ke/wp-content/uploads/2026/09/ODPC-%E2%80%93-Guidance-Notes-for-Cross-border-Data-Transfers.pdf
- https://new.kenyalaw.org/akn/ke/act/ln/2025/77/eng%402025-04-11/publication
- https://new.kenyalaw.org/akn/ke/judgment/keca/2024/1195/eng@2024-09-20
- https://new.kenyalaw.org/akn/ke/judgment/kehc/2026/3972/eng%402026-03-19/source.pdf
- https://ndpc.gov.ng/wp-content/uploads/2025/03/Updated-Guidance-Notice-on-Registtration-2024.pdf
- https://scorecard.prb.org/wp-content/uploads/2019/06/Nigeria-National-Health-Act-2014.pdf
- https://peraturan.bpk.go.id/Download/224884/UU_Nomor_27_Tahun_2022.pdf
- https://satusehat.kemkes.go.id/platform/docs/id/fhir/prerequisites/
- https://egazette.gov.in/WriteReadData/2025/267650.pdf
- https://egazette.gov.in/WriteReadData/2023/248045.pdf
- https://upload.indiacode.nic.in/showfile?actid=AC_CEN_45_76_00001_200021_1517807324077&filename=GSR313E_10511%281%29_0.pdf&type=rule
- https://sansad.in/getFile/annex/266/AU2518_3blf7g.pdf?source=pqars
- https://abdm.gov.in/strapicms/uploads/privacypolicy_178041845b.pdf
- https://sansad.in/getFile/annex/268/AU2657_1ATT8S.pdf?source=pqars
- https://abdm.gov.in/static/media/health_management_policy_bac9429a79.80f74bc3e039c00acd4f.pdf
- https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf
- https://www.cert-in.org.in/PDF/FAQs_on_CyberSecurityDirections_May2022.pdf
- https://doe.gov.in/files/circulars_document/MfPoCS_2025.pdf
- https://hl7.org/fhir/R4/observation.html
- https://hl7.org/fhir/R4/datatypes.html#Identifier
- https://www.fda.gov/regulatory-information/search-fda-guidance-documents/considerations-use-real-world-data-and-real-world-evidence-support-regulatory-decision-making-drug
- https://pmdc.pk/
- https://www.pbs.gov.pk/wp-content/uploads/2020/07/NHA_Report_2009-10.pdf#page=61
- https://www.pbs.gov.pk/pakistan-bureau-of-statistics-economic-statistics-production/
- https://www.pbs.gov.pk/wp-content/uploads/2020/07/Table_7-2.pdf
- https://www.pbs.gov.pk/wp-content/uploads/2020/07/NHA-Pakistan-2021-22-1.pdf#page=47
- https://pk.accelerateprosperity.org/wp-content/uploads/2025/06/health-sector.pdf#page=5
- https://os.phc.org.pk/Registered_Labs.aspx
- https://os.phc.org.pk/licensingfee.aspx
- https://dgme.punjab.gov.pk/system/files?file=EVL-564+Evaluation+Report+on+Revamping+of+Chief+Drugs+Controller+office.pdf#page=18
- https://www.dra.gov.pk/wp-content/uploads/2022/11/Punjab-Drug-Sale-Rules.pdf
- https://www.stats.gov.sa/documents/20117/2435273/Healthcare%2BEstablishments%2Band%2BWorkforce%2BStatistics%2BPublication%2B2024%2BEN%2B%281%29.pdf/a9775b6f-5333-c2d7-4f32-dcb5d8c549b0
- https://mohap.gov.ae/documents/20117/1770432/UAE%20Statistical%20Annual%20Report%202023/484bbd9a-a2ce-f8e5-cb90-c1023269766a#page=38
- https://www.stats.gov.sa/en/w/methodology-and-quality-report-for-healthcare-establishments-and-workforce-statistics
- https://www.marketsandmarkets.com/Market-Reports/geography/digital-health-market/saudi-arabia
- https://www.imarcgroup.com/saudi-arabia-digital-health-market
- https://www.grandviewresearch.com/industry-analysis/saudi-arabia-digital-health-market-report
- https://www.grandviewresearch.com/industry-analysis/middle-east-digital-health-market-report
- https://www.grandviewresearch.com/industry-analysis/real-world-evidence-solutions-market-report
- https://www.sec.gov/Archives/edgar/data/1478242/000162828026008322/iqv-20251231.htm
- https://www.grandviewresearch.com/industry-analysis/pharmacogenomics-technology-market
- https://www.sec.gov/Archives/edgar/data/1804591/000119312523266162/d576451d8k.htm
- https://www.sec.gov/Archives/edgar/data/1804591/000095017023061138/me-ex10_2.htm
- https://www.who.int/publications/i/item/9789240104495
- https://apps.who.int/nha/database/DocumentationCentre/GetFile/65127251/en
- https://api.worldbank.org/v2/country?format=json&per_page=400
- https://www.grandviewresearch.com/horizon/statistics/electronic-health-records-market/end-use/hospital/global
- https://www.instahms.com/row/pricing
- https://www.salinasvalleyhealth.com/documents/2024%20agendas-packets/finance/05may/Fin-05-20-24-PACKET3.pdf#page=17
- https://www.sell2wales.gov.wales/search/show/search_view.aspx?ID=NOV675949&catID=
- https://agp.gov.pk/SiteImage/Policy/CONSOLIDATED%20AUDIT%20REPORT%20-%20PUNJAB%20AY2023-24.pdf#page=82
- https://instacare.com.pk/hmis/best-hospital-management-software-in-pakistan/
- https://www.sec.gov/Archives/edgar/data/78003/000007800326000026/pfe-20251231.htm
- https://www.sec.gov/Archives/edgar/data/1516513/000151651326000025/docs-20260331.htm
- https://www.medtecheurope.org/wp-content/uploads/2026/10/facts-figures-2026-digital.pdf#page=15
- https://www.sec.gov/Archives/edgar/data/1093557/000109355726000027/dxcm-20251231.htm
- https://www.zocdoc.com/provider-help/en/articles/8709747-what-is-sponsored-results
- https://population.un.org/wpp/
- https://iris.who.int/bitstream/handle/10665/379750/9789240104495-eng.pdf
- https://apps.who.int/nha/database/Home/IndicatorsDownload/en
- https://unstats.un.org/unsd/methodology/m49/overview/
- https://population.un.org/wpp/assets/Excel%20Files/1_Indicator%20(Standard
- https://ghoapi.azureedge.net/api/HWF_0001?%24filter=TimeDim%20ge%202010%20and%20TimeDim%20le%202024&%24format=json
- https://ghoapi.azureedge.net/api/HWF_0002?%24filter=TimeDim%20ge%202010%20and%20TimeDim%20le%202024&%24format=json
- https://data.who.int/indicators/i/CCCEBB2/217795A
- https://api.worldbank.org/v2/country/all/indicator/SH.XPD.CHEX.PC.CD?format=json&date=2023:2024&per_page=30000
- https://apps.who.int/nha/database/DocumentationCentre/GetTree/en
- https://api.worldbank.org/v2/country/all/indicator/SH.MED.PHYS.ZS?date=2014:2024&format=json&per_page=10000
- https://api.worldbank.org/v2/country/all/indicator/SP.POP.TOTL?date=2024&format=json&per_page=400
- https://data.worldbank.org/indicator/SH.MED.PHYS.ZS
- https://www2.census.gov/programs-surveys/cbp/datasets/2023/cbp23us.zip
- https://www.ama-assn.org/system/files/2024-prp-pp-characteristics.pdf
- https://www.economia.gob.mx/datamexico/es/profile/industry/offices-of-physicians?redirect=true
- https://cnes2.datasus.gov.br/Mod_Ind_Unidade.asp?VComp=202412&VEstado=00
- https://digital.nhs.uk/data-and-information/publications/statistical/patients-registered-at-a-gp-practice/march-2024
- https://files.digital.nhs.uk/E7/BD21B4/gp-reg-pat-prac-all.zip
- https://www.health.go.ke/sites/default/files/2024-01/Kenya%20Health%20Facility%20Census%20Report%20September%202023.pdf
- https://www.mhlw.go.jp/toukei/saikin/hw/iryosd/24/dl/02sisetu06.pdf
- https://www.health.govt.nz/publications/health-and-independence-report-2025-online-version
- https://digital.nhs.uk/data-and-information/publications/statistical/general-and-personal-medical-services/31-march-2024
- https://www.cms.gov/data-research/statistics-trends-and-reports/national-health-expenditure-data/nhe-fact-sheet
- https://www.cihi.ca/en/national-health-expenditure-trends/nhex-trends-reports/nhex-trends-2026-snapshot
- https://www.cihi.ca/sites/default/files/document/health-expenditure-data-in-brief-2026-en.pdf
- https://api.worldbank.org/v2/country/all/indicator/PA.NUS.FCRF?date=2023:2024&format=json&per_page=1000
- https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Healthcare_expenditure_statistics_by_function
- https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/11/health-at-a-glance-2025_a894f72e/8f9e3f98-en.pdf#page=167
- https://stat.link/qx5d49
- https://www.oecd.org/en/publications/institutionalising-health-accounts-in-brazil_b6d405f9-en/full-report/putting-brazilian-health-spending-data-into-an-international-context_443a3911.html
- https://www.moh.gov.gh/wp-content/uploads/2025/05/Final-2018-2022-Ghana-National_Health_Accounts_Report.pdf#page=34
- https://www.aihw.gov.au/reports/health-welfare-expenditure/health-expenditure-australia-2023-24/contents/summary
- https://www.aihw.gov.au/reports/health-welfare-expenditure/health-expenditure-australia-2023-24/contents/trends-by-area-of-spending/primary-health-care
- https://api.worldbank.org/v2/country/all/indicator/SH.XPD.CHEX.PC.CD?date=2023:2024&format=json&per_page=1000
- https://api.worldbank.org/v2/country/all/indicator/SP.POP.TOTL?date=2023&format=json&per_page=400
- https://healthit.gov/data/quickstats/office-based-physician-electronic-health-record-adoption/
- https://www.cma.ca/about-us/what-we-do/press-room/canada-health-infoway-canadian-medical-association-survey-shows-physicians-are-embracing-connected
- https://www.cetic.br/pt/tics/saude/2024/estabelecimentos/B1/expandido/
- https://www.kbv.de/media/sp/2024-11-19_kurzbericht_IGES_praxisbarometer_digitalisierung_2024.pdf
- https://www.mhlw.go.jp/content/10800000/000938782.pdf
- https://www.commonwealthfund.org/international-health-policy-center/system-stats/primary-care-physicians-emrs
- https://www.destatis.de/DE/Themen/Branchen-Unternehmen/Dienstleistungen/Tabellen/kost-03-grundzahlen-aerzte-bereiche.html
- https://apps.who.int/nha/database/
- https://www.nhc.gov.cn/guihuaxxs/c100133/202512/f1c3a3c617484a27a1a26a468afbaeee/files/2024%E5%B9%B4%E6%88%91%E5%9B%BD%E5%8D%AB%E7%94%9F%E5%81%A5%E5%BA%B7%E4%BA%8B%E4%B8%9A%E5%8F%91%E5%B1%95%E7%BB%9F%E8%AE%A1%E5%85%AC%E6%8A%A5-20251201161542231.pdf#page=6
- https://www.federalreserve.gov/releases/g5a/20250106/
- https://nhsrcindia.org/sites/default/files/2026-11/NHA%20Report%202023-24.pdf#page=34
- https://www.indiabudget.gov.in/budget2024-25/economicsurvey/doc/Statistical-Appendix-in-English.pdf#page=115
- https://www.mhlw.go.jp/toukei/saikin/hw/k-iryohi/24/dl/R06houdou.pdf
- https://www.mhlw.go.jp/toukei/saikin/hw/k-iryohi/24/dl/R06kekka.pdf#page=3
- https://fred.stlouisfed.org/graph/fredgraph.csv?id=DEXJPUS&cosd=2024-04-01&coed=2025-03-31
- https://www.index.go.kr/unity/potal/main/EachDtlPageDetail.do?idx_cd=1431
- https://nhic.gov.sa/standards/Reports/National%20Health%20Accounts-%202022-2023.pdf#page=18
- https://mohap.gov.ae/documents/37849/874734/UAE%2BStatistical%2BAnnual%2BReport%2B2023.pdf/484bbd9a-a2ce-f8e5-cb90-c1023269766a?t=1747803829784
- https://setjen.kemkes.go.id/uploads/topics/17756339124970.pdf#page=24
- https://www.who.int/indonesia/news/detail/12-02-2026-indonesia-health-accounts-2024--strengthening-evidence-for-sustainable-health-financing
- https://setjen.kemkes.go.id/uploads/topics/17736305521153.pdf#page=61
- https://www.stat.go.jp/english/data/nenkan/76nenkan/pdf/30e.pdf#page=25
- https://www.aihw.gov.au/reports/health-welfare-expenditure/health-expenditure-australia-2023-24/contents/overview/total-health-spending
- https://www.aihw.gov.au/reports/health-welfare-expenditure/health-expenditure
- https://www.ato.gov.au/api/public/content/0-934455fa-7f46-40b2-87e4-be5530a8398e
- https://www.commonwealthfund.org/international-health-policy-center/countries/china
- https://nhsrcindia.org/sites/default/files/2026-11/NHA%20Report%202023-24.pdf#page=61
- https://www.mhlw.go.jp/toukei/saikin/hw/iryosd/24/dl/11gaikyou06.pdf#page=21
- https://www.nhc.gov.cn/guihuaxxs/c100133/202512/f1c3a3c617484a27a1a26a468afbaeee/files/2024%E5%B9%B4%E6%88%91%E5%9B%BD%E5%8D%AB%E7%94%9F%E5%81%A5%E5%BA%B7%E4%BA%8B%E4%B8%9A%E5%8F%91%E5%B1%95%E7%BB%9F%E8%AE%A1%E5%85%AC%E6%8A%A5-20251201161542231.pdf
- https://www.hira.or.kr/cms/open/04/04/12/2025_3.pdf#page=11
- https://www.isahd.ae/content/docs/HASD_2024%20.pdf
- https://www.isahd.ae/Home/Reports
- https://www.centralbank.ae/media/w53dpzhe/fx_jul24_en.pdf#page=1
- https://ec.europa.eu/eurostat/documents/3859598/7985806/KS-05-19-103-EN-N.pdf/60aa44b0-2738-4c4d-be4b-48b6590be1b0
- https://www.grandviewresearch.com/industry-analysis/practice-management-systems-market
- https://www.psmarketresearch.com/market-analysis/practice-management-systems-market
- https://www.theinsightpartners.com/reports/practice-management-system-market
- https://www.fortunebusinessinsights.com/practice-management-system-market-109488
- https://www.mordorintelligence.com/industry-reports/practice-management-system-market
- https://www.verifiedmarketresearch.com/product/clinic-management-software-market/
- https://www.grandviewresearch.com/press-release/global-practice-management-systems-market
- https://www.sec.gov/Archives/edgar/data/920148/000092014825000032/lh-20241231.htm
- https://www.credenceresearch.com/report/clinical-laboratory-services-market
- https://www.transparencymarketresearch.com/clinical-laboratory-services-market-report.html
- https://www.expertmarketresearch.com/reports/clinical-laboratory-services-market
- https://www.grandviewresearch.com/industry-analysis/clinical-laboratory-services-market
- https://www.fortunebusinessinsights.com/industry-reports/clinical-laboratory-services-market-100725
- https://www.mordorintelligence.com/industry-reports/clinical-laboratory-services-market
- https://www.oecd.org/en/publications/health-at-a-glance-2025_8f9e3f98-en/full-report/pharmaceutical-expenditure_ab82eef9.html
- https://www.credenceresearch.com/report/retail-pharmacy-market
- https://www.prnewswire.com/news-releases/retail-pharmacy-market-to-reach-usd-1-97-trillion-by-2032--driven-by-aging-population-and-digital-health-expansion--credence-research-302681513.html
- https://www.mordorintelligence.com/industry-reports/retail-pharmacy-market
- https://www.grandviewresearch.com/industry-analysis/pharmacy-market-report
- https://www.fortunebusinessinsights.com/pharmacy-market-110942
- https://www.grandviewresearch.com/press-release/global-pharmacy-market
- https://www.grandviewresearch.com/horizon/outlook/pharmacy-market-size/global
- https://s2.q4cdn.com/390454341/files/doc_earnings/2025/q1/supplemental-info/Supplemental-Information.pdf
- https://www.cliniko.com/pricing/
- https://mediflow.pk/pricing/
- https://api.worldbank.org/v2/country/PAK/indicator/PA.NUS.FCRF?date=2024&format=json
- https://www.pib.gov.in/PressReleasePage.aspx?PRID=2278996&lang=1&reg=6
- https://api.worldbank.org/v2/country/IND/indicator/PA.NUS.FCRF?date=2024&format=json
- https://meps.ahrq.gov/data_stats/download_data/pufs/h254a/h254adoc.shtml
- https://www.precedenceresearch.com/clinical-laboratory-services-market
- https://www.gminsights.com/industry-analysis/real-world-evidence-solutions-market
- https://www.emarketer.com/content/pharma-s-digital-hcp-investment-rises-marketers-pair-ads-with-rep-outreach/
- https://www.imarcgroup.com/real-world-evidence-solutions-market
- https://www.mordorintelligence.com/industry-reports/real-world-evidence-solutions-market
- https://www.marketsandmarkets.com/Market-Reports/real-world-evidence-solution-market-76173991.html
- https://www.fortunebusinessinsights.com/real-world-evidence-solutions-market-107676
- https://www.marketresearch.com/IMARC-v3797/Real-Evidence-Solutions-Component-Clinical-40669753/
- https://www.prnewswire.com/news-releases/real-world-evidence-solutions-market-worth-4-5-billion--marketsandmarkets-302063988.html
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/north-america
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/europe
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/asia-pacific
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/latin-america
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/middle-east-africa
- https://www.marketsandmarkets.com/Market-Reports/geography/real-world-evidence-solution-market/North-America
- https://www.marketsandmarkets.com/Market-Reports/geography/real-world-evidence-solution-market/Europe
- https://www.marketsandmarkets.com/Market-Reports/geography/real-world-evidence-solution-market/Asia-Pacific
- https://www.marketsandmarkets.com/Market-Reports/geography/real-world-evidence-solution-market/latin-America
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/mexico
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/brazil
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/argentina
- https://unstats.un.org/unsd/methodology/m49/
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/south-africa
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/india
- https://www.dra.gov.pk/wp-content/uploads/2024/11/Guidelines-on-EMHP.pdf
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/japan
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/china
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/thailand
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/saudi-arabia
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/uae
- https://www.grandviewresearch.com/horizon/outlook/real-world-evidence-solutions-market/australia
- https://jamanetwork.com/journals/jama/fullarticle/2720029
- https://www.linkedin.com/posts/mediaradar-inc-_mediaradar-pharma-marketingintelligence-activity-7346247573143285764-qvYg
- https://www.emarketer.com/content/pharma-marketers-spent-more-than--10-billion-on-prescription-drug-ads-last-year
- https://www.emarketer.com/content/pharma-accounts-nearly-90-of-broader-industry-digital-ad-spending
- https://4277189.fs1.hubspotusercontent-na1.net/hubfs/4277189/MARKETING%20CONTENT/05.%20KEEN%20IN%20THE%20NEWS/B2B_Digital_Ad_Spend_Forecast_2023_eMarketer.pdf#page=9
- https://www.iqvia.com/-/media/iqvia/pdfs/library/infographics/2025/channeldynamics-infographic.pdf
- https://www.abpi.org.uk/media/blogs/2025/june/disclosure-uk-2024-new-record-for-transparency-with-nine-in-ten-healthcare-professionals-named-in-database/
- https://www.medicinesaustralia.com.au/code/transparency-reporting/payments-to-healthcare-professionals/
- https://pdf.dfcfw.com/pdf/H3_AP202504301665085403_1.pdf#page=15
- https://www.citeline.com/-/media/0696EC887C5543CCAD59E8B689FC1177#page=1
- https://www.efpia.eu/media/2rxdkn43/the-pharmaceutical-industry-in-figures-2024.pdf
- https://en.jpma.or.jp/about/member/company/
- https://www.ifpma.org/about-us/membership/become-a-member/
- https://www.sec.gov/Archives/edgar/data/1516513/000151651324000035/docs-20240331.htm
- https://investors.tempus.com/news/news-details/2025/Tempus-Reports-Fourth-Quarter-and-Full-Year-2024-Results-02-24-2025/default.aspx
- https://www.dra.gov.pk/about_us/legislation/sros/ethical-marketing-to-healthcare-professionals-rules-2021-s-r-o-1472i-2021/
- https://www.cms.gov/priorities/key-initiatives/open-payments
- https://www.iclinic.com.br/precos/
- https://hospital.or.ke/pricing/
- https://techsacare.com/insights/clinic-management-software-price-pakistan
- https://www.oig.hhs.gov/reports/all/2026/total-medicare-part-b-spending-on-lab-tests-rose-in-2024-driven-by-increased-spending-on-genetic-tests/
- https://www.medicalschemes.co.za/wp-content/uploads/2024/11/CMS_Industry-Report-2024_v12_211124.pdf
- https://applications.emro.who.int/docs/9789292741549-eng.pdf
- https://www.citeline.com/-/media/0696EC887C5543CCAD59E8B689FC1177
- https://www.sbp.org.pk/circulars/pspod-circular-no-03-of-2025
- https://www.ycombinator.com/documents
- https://www.ycombinator.com/library/6m-understanding-safes-and-priced-equity-rounds
- https://oladoc.com/contact/
- https://www.okadoc.com/en-ae/pro
- https://www.oracle.com/health/interoperability/
- https://www.zong.com.pk/press-release/zong-4g-and-oladoc-collaborate-to-revolutionize-digital-healthcare-solutions
- https://www.marham.pk/privacy
- https://instacare.com.pk/laboratory-information-management-software/
- https://oladoc.com/terms-of-use/
- https://shareeverywhere.epic.com/FAQ
- https://cosmos.epic.com/governance/
- https://help.practo.com/practo-ray/emr/prescriptions/sharing-records-with-patients/
- https://www.marham.pk/
- https://digitalx.undp.org/sehat-kahani_1.html
- https://www.sehatkahani.com/
- https://www.shifaam.com/about
- https://instacare.com.pk/emr-software-in-pakistan/
- https://instacare.com.pk/hmis/e-prescription-dispensing-software/
- https://www.vezeeta.com/en/generic/aboutus
- https://saudi.vezeeta.com/en/Generic/TermsAndConditions
- https://www.vezeeta.com/en/shamel
- https://altibbi.com/landing-pages/business
- https://altibbi.com/
- https://help.practo.com/practo-ray/emr/physician-emr/all-about-lab-tests-in-practo-ray-physician-emr/
- https://help.practo.com/practo-ray/rps/transaction-charges-for-rps/
- https://www.halodoc.com/faq/questions/what-kind-of-services-does-halodoc-provide
- https://setkab.go.id/en/govt-provides-telemedicine-service-for-omicron-self-isolation-patients/
- https://www.epic.com/software/interoperability/
- https://www.oracle.com/corporate/acquisitions/cerner/
- https://docs.athenahealth.com/patientrecordsharing/guides/patient-record-sharing-overview
- https://www.athenahealth.com/solutions/athenaconnect
- https://patientsknowbest.com/single-patient-record/
- https://www.nhs.uk/nhs-app/about/privacy-legal-information/privacy-notices/personal-health-record-services/
- https://www.eka.care/data-controls
- https://www.secp.gov.pk/company-formation/faqs-on-company-regulation-2024/
- https://doi.org/10.1097/MS9.0000000000003470
- https://doi.org/10.1097/MS9.0000000000003207
- https://doi.org/10.1097/MS9.0000000000003038
- https://pubmed.ncbi.nlm.nih.gov/37790040/
- https://doi.org/10.4103/REGENMED.REGENMED-D-24-00024
- https://hl7.org/fhir/R4/
- https://shareeverywhere.epic.com/
- https://www.fda.gov/science-research/science-and-research-special-topics/real-world-evidence
- https://shcc.org.pk/wp-content/uploads/2025/06/SDS-for-Clinics-Primary-Healthcare-Facilities.pdf#page=9
- https://pmdc.pk/Documents/press/PM%26DC%20REINFORCES%20ETHICS%20AND%20PATIENT%20SAFETY%20WITH%20LANDMARK%20REFORMS.pdf
- https://nbc.nih.org.pk/
- https://nbcpakistan.org.pk/assets/advisory-for-irb-approval.pdf
- https://dha.gov.ae/uploads/012026/Standards%20for%20Genomic%20Services%20Final%202026132370.pdf#page=50
- https://www.uaelegislation.gov.ae/en/legislations/2195/download
- https://www.edpb.europa.eu/system/files/documents/2023-02/edpb_guidelines_05-2021_interplay_between_the_application_of_art3-chapter_v_of_the_gdpr_v2_en_0.pdf
- https://hl7.org/fhir/R4/provenance.html
- https://www.hhs.gov/hipaa/for-professionals/special-topics/research/index.html
- https://health.ec.europa.eu/system/files/2025-06/mdcg_2019_11_en.pdf
- https://pubmed.ncbi.nlm.nih.gov/30901543/
- https://sansad.in/getFile/loksabhaquestions/annex/187/AS308_3Qwpg5.pdf?source=pqals
- https://eur-lex.europa.eu/eli/reg/2025/327/oj/eng
- https://support.apple.com/guide/healthregister/health-app-data-share-with-provider-faq-apd531bc6215/1.0/web/1.0
- https://stripe.com/pricing?locale=en-US
- https://www.npci.org.in/uploads/FA_Qs_Merchant_Discount_Rate_MDR_on_Select_UPI_P2_M_Transactions_58dba1d39e.pdf
- https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2281466&lang=2&reg=48
- https://mediq.com.pk/2025/05/05/mediq-raises-6-million-to-accelerate-digital-healthcare-expansion-across-the-gcc/
- https://www.marham.pk/open/doctor
- https://www.zong.com.pk/vas/oladoc-subscription
- https://sehatkahani.com/continuing-to-lead-the-digital-health-industry-in-pakistan-as-the-first-all-female-led-company-from-pakistan-to-raise-a-us-2-7-million-series-a-funding-round/
- https://www.shifaam.com/privacy-policy
- https://disclosures.ifc.org/project-detail/SII/40783/esip-vezeeta
- https://www.okadoc.com/en-ae/policy/terms
- https://doctors.altibbi.com/
- https://www.practo.com/providers/clinics/ray/plans
- https://www.halodoc.com/homecare
- https://satusehat.kemkes.go.id/faq/platform/50c0fb80-1c3b-4bd2-bff1-119b51b96afe/siapa-yang-harus-terintegrasi-dengan-satusehat-platform
- https://docs.oracle.com/en/industries/health/lifesciences-ai-data-platform/haiug/oracle-health-real-world-data-core-model.html
- https://www.athenahealth.com/why-choose-us/interoperability
- https://www.athenahealth.com/why-choose-us/cost-value

### F · Official-source-manifest.txt (5 links)

- https://apps.who.int/nha/database/DocumentationCentre/GetFile/65127251/en
- https://population.un.org/wpp/assets/Excel%20Files/1_Indicator%20(Standard
- https://unstats.un.org/unsd/methodology/m49/overview/
- https://ghoapi.azureedge.net/api/HWF_0001?$filter=TimeDim%20ge%202010%20and%20TimeDim%20le%202024&$format=json
- https://ghoapi.azureedge.net/api/HWF_0002?$filter=TimeDim%20ge%202010%20and%20TimeDim%20le%202024&$format=json

### F · global-assumptions.csv (10 links)

- https://www.cliniko.com/pricing/
- https://mediflow.pk/pricing/
- https://apps.who.int/nha/database/DocumentationCentre/GetFile/65127251/en
- https://www.citeline.com/-/media/0696EC887C5543CCAD59E8B689FC1177
- https://pdf.dfcfw.com/pdf/H3_AP202504301665085403_1.pdf#page=15
- https://www.grandviewresearch.com/industry-analysis/practice-management-systems-market
- https://s2.q4cdn.com/390454341/files/doc_earnings/2025/q1/supplemental-info/Supplemental-Information.pdf
- https://www.gminsights.com/industry-analysis/real-world-evidence-solutions-market
- https://www.emarketer.com/content/pharma-s-digital-hcp-investment-rises-marketers-pair-ads-with-rep-outreach/
- https://4277189.fs1.hubspotusercontent-na1.net/hubfs/4277189/MARKETING%20CONTENT/05.%20KEEN%20IN%20THE%20NEWS/B2B_Digital_Ad_Spend_Forecast_2023_eMarketer.pdf#page=9

### F · global-che-vintages.csv (2 links)

- https://apps.who.int/nha/database/Home/IndicatorsDownload/en
- https://apps.who.int/nha/database/DocumentationCentre/GetFile/65127251/en

### F · global_model.py (11 links)

- https://apps.who.int/nha/database/DocumentationCentre/GetFile/65127251/en
- https://www.grandviewresearch.com/industry-analysis/practice-management-systems-market
- https://www.cliniko.com/pricing/
- https://mediflow.pk/pricing/
- https://www.gminsights.com/industry-analysis/real-world-evidence-solutions-market
- https://www.citeline.com/-/media/0696EC887C5543CCAD59E8B689FC1177
- https://pdf.dfcfw.com/pdf/H3_AP202504301665085403_1.pdf#page=15
- https://4277189.fs1.hubspotusercontent-na1.net/hubfs/4277189/MARKETING%20CONTENT/05.%20KEEN%20IN%20THE%20NEWS/B2B_Digital_Ad_Spend_Forecast_2023_eMarketer.pdf#page=9
- https://www.emarketer.com/content/pharma-s-digital-hcp-investment-rises-marketers-pair-ads-with-rep-outreach/
- https://s2.q4cdn.com/390454341/files/doc_earnings/2025/q1/supplemental-info/Supplemental-Information.pdf
- https://data.who.int/indicators/i/CCCEBB2/217795A

### F · global_primary_data.py (5 links)

- https://apps.who.int/nha/database/DocumentationCentre/GetFile/65127251/en
- https://population.un.org/wpp/assets/Excel%20Files/1_Indicator%20(Standard
- https://unstats.un.org/unsd/methodology/m49/overview/
- https://ghoapi.azureedge.net/api/HWF_0001?$filter=TimeDim%20ge%202010%20and%20TimeDim%20le%202024&$format=json
- https://ghoapi.azureedge.net/api/HWF_0002?$filter=TimeDim%20ge%202010%20and%20TimeDim%20le%202024&$format=json

### F · global_workbook.py (6 links)

- https://apps.who.int/nha/database/DocumentationCentre/GetFile/65127251/en
- https://apps.who.int/nha/database/DocumentationCentre/GetTree/en
- https://population.un.org/wpp/assets/Excel%20Files/1_Indicator%20(Standard
- https://unstats.un.org/unsd/methodology/m49/overview/
- https://ghoapi.azureedge.net/api/HWF_0001?%24filter=TimeDim%20ge%202010%20and%20TimeDim%20le%202024&%24format=json
- https://ghoapi.azureedge.net/api/HWF_0002?%24filter=TimeDim%20ge%202010%20and%20TimeDim%20le%202024&%24format=json

### F · revised_platform_sizing.py (9 links)

- https://chatgpt.com/space/page_2394b25bfb148191b83a1ca8ab586e19
- https://api.worldbank.org/v2/country?format=json&per_page=400
- https://data.who.int/indicators/i/CCCEBB2/217795A
- https://population.un.org/wpp/
- https://www.fortunebusinessinsights.com/hospital-emr-systems-market-115346
- https://www.instahms.com/row/pricing
- https://www.medtecheurope.org/wp-content/uploads/2026/10/facts-figures-2026-digital.pdf#page=15
- https://www.sec.gov/Archives/edgar/data/1093557/000109355726000027/dxcm-20251231.htm
- https://www.zocdoc.com/provider-help/en/articles/8709747-what-is-sponsored-results

### F · global-inputs.md (10 links)

- https://apps.who.int/nha/database/DocumentationCentre/GetFile/65127251/en
- https://www.grandviewresearch.com/industry-analysis/practice-management-systems-market
- https://s2.q4cdn.com/390454341/files/doc_earnings/2025/q1/supplemental-info/Supplemental-Information.pdf
- https://www.gminsights.com/industry-analysis/real-world-evidence-solutions-market
- https://www.emarketer.com/content/pharma-s-digital-hcp-investment-rises-marketers-pair-ads-with-rep-outreach/
- https://4277189.fs1.hubspotusercontent-na1.net/hubfs/4277189/MARKETING%20CONTENT/05.%20KEEN%20IN%20THE%20NEWS/B2B_Digital_Ad_Spend_Forecast_2023_eMarketer.pdf#page=9
- https://www.citeline.com/-/media/0696EC887C5543CCAD59E8B689FC1177
- https://pdf.dfcfw.com/pdf/H3_AP202504301665085403_1.pdf#page=15
- https://www.cliniko.com/pricing/
- https://mediflow.pk/pricing/

### F · global-model.md (7 links)

- https://www.grandviewresearch.com/industry-analysis/practice-management-systems-market
- https://apps.who.int/nha/database/DocumentationCentre/GetFile/65127251/en
- https://www.gminsights.com/industry-analysis/real-world-evidence-solutions-market
- https://pdf.dfcfw.com/pdf/H3_AP202504301665085403_1.pdf#page=15
- https://4277189.fs1.hubspotusercontent-na1.net/hubfs/4277189/MARKETING%20CONTENT/05.%20KEEN%20IN%20THE%20NEWS/B2B_Digital_Ad_Spend_Forecast_2023_eMarketer.pdf#page=9
- https://www.emarketer.com/content/pharma-s-digital-hcp-investment-rises-marketers-pair-ads-with-rep-outreach/
- https://data.who.int/indicators/i/CCCEBB2/217795A

## Appendix G. Original model audit tables

### G.1 Formula audit (26 findings) (`Formula_Audit` sheet)

| # | Issue (brief s.15 or new) | Original value / treatment | Finding | Corrected treatment | Verdict on appendix diagnosis | Evidence |
|---|---|---|---|---|---|---|
| 1 | S07 96% of BU value had no competitor price | BU base $60.2B; TD $104.8B | The unpriced terms are robots ($23.7B) and outsourced fulfilment ($33.3B) - not software. The TD input ($116.45B Mordor) also fails plausibility: 1.78x Mordor's own HIS market. | Software only (N05 $1.78B base); TD input rejected | Correct but understated - the TD was the bigger error | Editable TAM inputs rows 43-47; Market_Inputs PHARM_MOR_2026 |
| 2 | S09 76% unpriced | TD $30.8B; BU $29.6B | S09 TD = HIS services 45.3% (already a share of HIS) + 8.5% of PMS. BU adds vendor-change projects + managed services: overlapping layers; implementation is one-time. | Moved to services layer N12 using publisher service shares only | Correct | Rows 67-71 |
| 3 | S02 inpatient EHR had no price | BU $5.94B | S01 (77%) + S02 (23%) split one HIS tech pool; S02 is not a separate market. | Merged into N01 | Correct, but the real issue is double structure not price | Rows 2-13 |
| 4 | F06 billing/RCM had no price | TD $8.16B | TD = 12.5% of a claims total (unsourced). No vendor price used. | N07 from RCM software share; claims reports not added | Correct | Row 109 |
| 5 | E02 ERP had no price | BU $3.52B | 160,000 buyers x $22,000 - both assumed. E01 and E02 drew on the same $6.6B ERP pool (29% + 26%). | Merged N11 = ERP software share | Correct | Rows 133-140 |
| 6 | E03 pharmacy procurement had no price | TD $4.72B | Global CHE x 10.5% x 47% x 0.9% - all factors assumed; GMV-based commission is not a software market. | Ecosystem N14, not sized | Correct | Row 145 |
| 7 | W04 wallet economics no price | TD $2.73B | World population x 6.5% x $5.20 - no evidence; regulated finance. | Excluded | Correct | Row 127 |
| 8 | A01 pharma clinician campaigns no price | TD $4.90B | US $26.2B x 1.65 world multiplier x 0.42 x 0.45 x 0.6 - multipliers unsourced; A01-A08 slice one pool. | N15 ecosystem, US-only | Correct | Rows 217-259 |
| 9 | C05 enterprise clinical AI no price | TD $1.96B | Built from genAI ($3.74B) and agentic ($1.83B) envelopes that also feed C01/C03/C06. | Removed as separate stream | Correct | Rows 203-205 |
| 10 | W02 wallet administration no price | BU $2.33B | HealthEquity service revenue x 4.8 'network equivalents' - unsourced multiplier on a US HSA business. | Excluded | Correct | Row 116 |
| 11 | C06 triage no price | TD $3.18B | World population x 4.7% x $0.70 PMPM x 12. | Merged into N09 (published patient-engagement market) | Correct | Row 211 |
| 12 | E01 inventory ERP no price | BU $2.21B | 4.63M 'non-overlapping providers' x 14% x $3,400 - assumed. | Merged into N11 | Correct | Row 134 |
| 13 | R02 research partnerships no price | TD $2.67B | 43% of RWE solutions (unsourced share). | N16 ecosystem from RWE market | Correct | Row 277 |
| 14 | E04 hospital procurement no price | TD $5.72B | Same procurement formula as E03. | N14 not sized | Correct | Row 151 |
| 15 | S08 interop price not mapped | eHealth Exchange / Metriport prices | Model term is per-hospital interface bundle $16k; vendor prices are per-network/per-API - unlike units. | N06 from published interop market; no BU | Correct | Row 56-58 |
| 16 | UK and EU not represented | Inside 'Rest of world' $198.9B | Confirmed. | Separate rows in Geo_Bridge | Correct | Geographic bridge CSV |
| 17 | MENA proxy included Israel and was treated as GCC | MENA row = Saudi, Dubai, Kuwait, Qatar, Israel | Confirmed; Dubai is not whole UAE; Oman/Bahrain absent. | Six GCC countries separate; Israel in Other MENA | Correct | Supplied facility counts row 3 |
| 18 | Pakistan excluded | Headline 'global ex-Pakistan' | Confirmed in appendix; the original 43-stream CSV did include Pakistan ($2.94B TD). | Pakistan separate (it is the initial market) | Correct | Bridge CSV |
| 19 | Regional Y5 SOM included non-served streams; headline excluded them | $35.20M vs $18.69M | Confirmed: two different scopes presented side by side. | Single SOM definition: bottom-up adoption model | Correct | Appendix s.4 |
| 20 | Headline served SOM vs stream sum differ | $18.69M vs $18.68M | Rounding of stream-level values (sum of displayed $M values). Immaterial. | n/a | Correct (rounding) | Appendix s.3 |
| 21 | S09 one-time implementation treated as annual | BU row 69: 15% vendor-change rate x $300k project | Annualised via a change-rate assumption without evidence; still one-time revenue. | Flagged in N12; not in headline | Correct | Row 69 |
| 22 | NEW: equal-weight TD/BU midpoint | Midpoint TAM $218.0B | Averaging contradictory estimates (S07 TD $104.8B vs BU $60.2B) hides the error. | No averaging; scenarios defined by definitions | New finding | Executive sheet row 4 |
| 23 | NEW: SAM = TAM x product of three unsourced shares | e.g. S01 0.42 x 0.67 x 0.55 | Corridor, fit and distribution shares are assumptions applied to every stream; not country-level. | Country-level SAM from Geo_Bridge with explicit capability flags | New finding | Editable SAM SOM sheet |
| 24 | NEW: SOM per-unit prices are Wumi prices | e.g. S01 $95,000/hospital | Hypothetical Wumi prices drove SOM without being labelled assumptions; S01 at $95k vs Pakistan market evidence far lower. | SOM ACVs labelled ASSUMPTION with local benchmarks | New finding | Editable SAM SOM col I |
| 25 | NEW: bottom-up counts used modelled gap-fill as if census | Base hospitals 158,936 (95,470 named + 63,466 modelled) | 40% of hospital count and 51% of medical sites in base were modelled, not counted. | Bottom-up limited to countries with official counts | New finding | Count bridge sheet |
| 26 | NEW: original TD summed overlapping publisher pools | HIS $65.47B used by S01, S02, S08, S09 (4x) | The same HIS total feeds four streams with unsourced shares summing to >100% of its tech pool plus its services. | Each publisher pool used once (see Overlap_Notes) | New finding | Rows 2-13, 56, 67 |

### G.2 Old vs new value for every stream (`Audit_Trail` sheet)

| Model ID | Original value (TD base USD) | Revised value (USD) | Change | Reason | Source | Evidence | Formula | Confidence | Reviewer note |
|---|---|---|---|---|---|---|---|---|---|
| S01 | $24.13B | $26.01B | Increase | Retain as lead of merged hospital segment. Original TD = HIS total x non-service x 'direct tech mix' 0.875 x 'core share' 0.77; the two shares had no source. Revised: HIS software share published by GVR (45%). | HIS-GVR, EHR-GVR, HIS-MOR | Integrated hospital software: inpatient EHR, CPOE, nursing, patient administration, hospital-embedded lab/pharmacy modules. Software only; services in N12; hardware excluded in base. | Cons: acute EHR software+services (GVR EHR x acute 45.2%). Base: GVR HIS x software share 45%. High: Mordor HIS minus services (includes hardware, not separable). | Medium | UNRESOLVED residual overlap - see Overlap_Notes |
| S02 | $7.21B | 0 | Merged / removed | Merge into N01. Original took 23% of the same HIS pool already used by S01 (0.77 + 0.23 = 100% of the tech pool) - so S01+S02 together equal the full HIS tech pool; the split itself was arbitrary. Merged; value carried on S01. | HIS-GVR, EHR-GVR, HIS-MOR | Integrated hospital software: inpatient EHR, CPOE, nursing, patient administration, hospital-embedded lab/pharmacy modules. Software only; services in N12; hardware excluded in base. | Value carried on lead stream S01 (N01) | Medium | None |
| S03 | $4.42B | $15.97B | Increase | Retain as lead of merged ambulatory segment. Original allocated 13% of a Fortune EHR total (unsourced share). Revised from GVR EHR non-acute software, plus standalone PM only. | EHR-GVR, PMS-MOR | Clinic EHR, scheduling, registration, billing front-end for non-hospital medical practices. Integrated suites counted once. | Non-acute EHR software (includes post-acute care; outpatient-only split not published) + non-hospital PM software. Base adds only standalone PM (1 - integrated 61.88%); cons assumes all PM embedded; high assumes none embedded. | Medium | None |
| S04 | $4.83B | 0 | Merged / removed | Merge into N02. Mordor PM includes hospitals (40.78%) - overlaps HIS patient administration. Only non-hospital, non-integrated PM is added to N02. | EHR-GVR, PMS-MOR | Clinic EHR, scheduling, registration, billing front-end for non-hospital medical practices. Integrated suites counted once. | Value carried on lead stream S03 (N02) | Medium | UNRESOLVED residual overlap - see Overlap_Notes |
| S05 | $2.23B | $2.23B | Decrease | Retain. Published dental PMS market used directly; only dental-clinic end users (85.13%). | DENT-MOR | Dental practice management and charting for dental clinics. | Mordor dental PMS; base keeps dental-clinic end users (85.13%), high all end users. | Medium | None |
| S06 | $691.67M | $1.06B | Increase | Retain, software only. Original TD $0.69B came from a 'prior scenario' with no publisher. Replaced with Mordor LIS; services (60%) moved to N12. | LIS-MOR | LIS software for clinical labs. LIS services moved to N12. | Mordor LIS software (1 - services 60.05%). Cons drops hospital/clinic labs (possible HIS overlap). High includes LIS services. | Medium | None |
| S07 | $104.81B | $5.14B | Decrease | Carve-out: software only; automation and fulfilment excluded. Largest single error. TD used Mordor 'pharmacy management system' $116.45B x 0.9 = $104.8B = 42% of the old TAM. That figure fails plausibility (bigger than global HIS; four publishers range $27-116B). BU added robots ($23.7B) and outsourced fulfilment ($33.3B), which are not software spend. | PHINV-GVR, PHSW-GMR (PHARM-* rejected) | Dispensing, inventory and POS software for pharmacies. Automation hardware and outsourced fulfilment excluded. | Mordor/Introspective 'pharmacy management system' estimates ($58-116B) REJECTED (fail plausibility). Cons: GVR pharmacy inventory software (1 - cabinets 76.92%). Base (revised 11 Dec): Growth Market Reports pharmacy software x software share 63.5% (2025 value). High: GVR incl. cabinets. | Low | UNRESOLVED residual overlap - see Overlap_Notes |
| S08 | $1.57B | $2.58B | Increase | Retain with embedded carve-out. Original took 2.4% of HIS (unsourced). Revised uses published interoperability market; conservative case treats it as fully embedded. | INTEROP-MOR | Integration engines, exchange platforms, APIs. Excludes interfaces bundled in EHR/HIS contracts. | Cons treats exchange as embedded in EHR/HIS. Base: Mordor interoperability software (46.02%). High incl. services. | Low | None |
| S09 | $30.83B | $41.02B | Increase | Move to services layer; flag one-time vs recurring. Original counted HIS services (45.3% of HIS) PLUS a bottom-up of vendor-change projects ($7.2B/yr) PLUS managed services ($21.7B) - the latter two overlap the first. Implementation fees are one-time but were treated as annual market. | HIS-MOR, LIS-MOR, PMS-MOR, ERP-MOR, INTEROP-MOR, RCM-MOR | Vendor services attached to N01/N02/N04/N06/N11: implementation (one-time), training, support/maintenance (recurring). Not split by publishers. | Services shares of the same publisher reports (never added on top of a total that already contains them). Mixes one-time implementation and recurring support - publishers do not split. High adds outsourced RCM/billing services (BPO). | Low | None |
| F01 | $536.89M | NOT SIZED | Not sized | Ecosystem: not sized. Revenue = fee x payment volume; no independent healthcare-payment volume by country was found. Gross OOP spend is shown as context, not TAM. | - | Processing/collection fees on patient and payer payments; wallet, benefits administration, cards, credit, float. | NOT SIZED. No independent estimate of healthcare payment-processing revenue by geography. Context only: gross OOP spend (transaction value, not revenue) on Countries sheet. | Low | None |
| F02 | $196.86M | 0 | Merged / removed | Merge into N13. Cash-to-digital conversion share (22%) was an assumption. | - | Processing/collection fees on patient and payer payments; wallet, benefits administration, cards, credit, float. | Value carried on lead stream F01 (N13) | Low | None |
| F03 | $478.23M | 0 | Merged / removed | Exclude from TAM. Payer remittance fees are part of claims/RCM economics; separate yield (0.07%) unsourced. | - | Processing/collection fees on patient and payer payments; wallet, benefits administration, cards, credit, float. | Value carried on lead stream F01 (N13) | Low | None |
| F04 | $727.89M | 0 | Merged / removed | Exclude from TAM. Statutory payer channels are government-procured; yield unsourced. | - | Processing/collection fees on patient and payer payments; wallet, benefits administration, cards, credit, float. | Value carried on lead stream F01 (N13) | Low | None |
| F05 | $5.55B | 0 | Merged / removed | Merge into N07. Claims management market (Mordor $32B) is mostly payer-side adjudication and overlaps RCM; not added. | RCM-MOR, RCM-GVR | Provider RCM software incl. clearinghouse/claims and reconciliation. Outsourced billing services excluded (N12b). | Value carried on lead stream F06 (N07) | Medium | None |
| F06 | $8.16B | $11.54B | Increase | Retain as lead of merged RCM segment. Original used 12.5% of the Fortune claims total as 'additional RCM' (unsourced). Revised: Mordor RCM software share, minus hospital RCM integrated in HIS. | RCM-MOR, RCM-GVR | Provider RCM software incl. clearinghouse/claims and reconciliation. Outsourced billing services excluded (N12b). | Mordor RCM software (1 - services 77.3%). Cons: non-hospital only. Base: + standalone share of hospital RCM (1 - integrated 71.3%, GVR). High: all RCM software. Outsourced billing services excluded. Claims-management reports not added (overlap). | Medium | UNRESOLVED residual overlap - see Overlap_Notes |
| W01 | 0 | 0 | Merged / removed | Exclude (tracking row, zero value). Zero in original; kept for traceability. | - | Processing/collection fees on patient and payer payments; wallet, benefits administration, cards, credit, float. | Value carried on lead stream F01 (N13) | High | None |
| W02 | $2.90B | 0 | Merged / removed | Exclude. Built from one US company's revenue multiplied by an unsourced 4.8; not a healthcare-software market for Wumi. | - | Processing/collection fees on patient and payer payments; wallet, benefits administration, cards, credit, float. | Value carried on lead stream F01 (N13) | Low | None |
| W03 | $423.30M | 0 | Merged / removed | Merge into N07 (no separate value). Wallet claims events duplicate claims/clearinghouse. | RCM-MOR, RCM-GVR | Provider RCM software incl. clearinghouse/claims and reconciliation. Outsourced billing services excluded (N12b). | Value carried on lead stream F06 (N07) | Low | None |
| W04 | $2.73B | 0 | Merged / removed | Exclude. Requires banking/insurance licences; no evidence; not a Wumi market today. | - | Processing/collection fees on patient and payer payments; wallet, benefits administration, cards, credit, float. | Value carried on lead stream F01 (N13) | Low | None |
| E01 | $1.91B | 0 | Merged / removed | Merge into N11. Original: 29% of Mordor ERP. Both E01 and E02 drew on the same $6.6B ERP pool. | ERP-MOR, ERP-GVR | Finance, HR, inventory and procurement software for providers. | Value carried on lead stream E02 (N11) | Medium | None |
| E02 | $1.72B | $4.03B | Increase | Retain as lead of merged ERP segment. Revised: ERP software share (61%) of Mordor total. | ERP-MOR, ERP-GVR | Finance, HR, inventory and procurement software for providers. | Mordor healthcare ERP software licences (61%). High: GVR total. | Medium | None |
| E03 | $4.72B | NOT SIZED | Not sized | Ecosystem: not sized. Original used % of global health spend x 0.9% net fee - all factors assumed. GMV is not TAM. | - | Commission/admin fees on supplier orders routed through Wumi. | NOT SIZED. Commission pool on supplier GMV; no independent market estimate; GMV is not revenue. | Low | None |
| E04 | $5.72B | 0 | Merged / removed | Ecosystem: not sized. Same method as E03. | - | Commission/admin fees on supplier orders routed through Wumi. | Value carried on lead stream E03 (N14) | Low | None |
| E05 | $994.12M | 0 | Merged / removed | Ecosystem: not sized. Same method. | - | Commission/admin fees on supplier orders routed through Wumi. | Value carried on lead stream E03 (N14) | Low | None |
| E06 | $841.18M | 0 | Merged / removed | Ecosystem: not sized. Same method. | - | Commission/admin fees on supplier orders routed through Wumi. | Value carried on lead stream E03 (N14) | Low | None |
| E07 | $1.01B | 0 | Merged / removed | Ecosystem: not sized. Same method. | - | Commission/admin fees on supplier orders routed through Wumi. | Value carried on lead stream E03 (N14) | Low | None |
| C01 | $2.26B | $6.96B | Increase | Retain as lead of patient-engagement segment. Original used 68% of a Tier-3 voice-agent estimate plus 24% of agentic AI (unsourced shares). | PE-MOR, PE-GVR | Booking, reminders, WhatsApp/voice automation, portals, triage/navigation used by providers. Excludes hardware, remote monitoring devices and payer/population-health programmes. | Base: Mordor patient engagement x software x providers x (1 - population health). Shares multiplied assume independence (not published as cross-tabs). Cons: GVR AI-driven engagement x provider share (mixed publishers). | Low | None |
| C02 | $1.47B | $2.71B | Increase | Retain. Revised from Fortune CDSS software share; conservative case treats CDS as embedded. | CDSS-FBI | Standalone CDS and point-of-care evidence subscriptions. | Cons treats CDS as embedded in HIS/EHR (CDSS is an HIS type in GVR). Base: Fortune CDSS software. | Low | None |
| C03 | $3.10B | $1.15B | Decrease | Retain as lead of AI documentation segment. Original took 60% of a $5.16B Research and Markets estimate; Mordor and GVR put the market at $0.84-1.15B (2026). | AIDOC-MOR, AICONV-GVR | Ambient/AI documentation sold separately from the EHR. Enterprise clinical AI licence (C05) has no separate evidence and is merged here and in N10. | Cons: GVR AI clinical-conversation software. Base/high: Mordor AI clinical documentation (incl. services/devices). | Medium | None |
| C04 | $567.60M | 0 | Merged / removed | Merge into N08. No publisher splits dental documentation; the 11% allocation was unsourced. | AIDOC-MOR, AICONV-GVR | Ambient/AI documentation sold separately from the EHR. Enterprise clinical AI licence (C05) has no separate evidence and is merged here and in N10. | Value carried on lead stream C03 (N08) | Low | None |
| C05 | $1.96B | 0 | Merged / removed | Merge (no separate value). Built from the 'genAI in healthcare' and 'agentic AI' envelopes, which contain C01/C03/C06 functionality. | AIDOC-MOR, AICONV-GVR | Ambient/AI documentation sold separately from the EHR. Enterprise clinical AI licence (C05) has no separate evidence and is merged here and in N10. | Value carried on lead stream C03 (N08) | Low | None |
| C06 | $3.18B | 0 | Merged / removed | Merge into N09. World-population x PMPM method has no market evidence. | PE-MOR, PE-GVR | Booking, reminders, WhatsApp/voice automation, portals, triage/navigation used by providers. Excludes hardware, remote monitoring devices and payer/population-health programmes. | Value carried on lead stream C01 (N09) | Low | None |
| A01 | $4.90B | $2.63B | Decrease | Ecosystem: lead of advertising. All nine A-streams sliced one eMarketer US total with unsourced multipliers (world 1.65x, scope, audience, net yield). | ADS-EMKT, ADSB2B-EMKT | Pharma/device/provider media and sponsored placements on Wumi surfaces. | US ONLY, not global. Base: US pharma B2B (clinician) digital ads. High: all US healthcare & pharma digital ads. Cons 0 = not addressable before regulatory review [PENDING LEGAL]. | Low | None |
| A02 | $1.53B | 0 | Merged / removed | Merge into N15. Same pool. | ADS-EMKT, ADSB2B-EMKT | Pharma/device/provider media and sponsored placements on Wumi surfaces. | Value carried on lead stream A01 (N15) | Low | None |
| A03 | $1.63B | 0 | Merged / removed | Merge into N15. Regulatory limits on DTC Rx advertising in most markets incl. UK and Pakistan [PENDING LEGAL]. | ADS-EMKT, ADSB2B-EMKT | Pharma/device/provider media and sponsored placements on Wumi surfaces. | Value carried on lead stream A01 (N15) | Low | None |
| A04 | $871.52M | 0 | Merged / removed | Merge into N15. Same pool. | ADS-EMKT, ADSB2B-EMKT | Pharma/device/provider media and sponsored placements on Wumi surfaces. | Value carried on lead stream A01 (N15) | Low | None |
| A05 | $1.54B | 0 | Merged / removed | Merge into N15. Device share 13% unsourced. | ADS-EMKT, ADSB2B-EMKT | Pharma/device/provider media and sponsored placements on Wumi surfaces. | Value carried on lead stream A01 (N15) | Low | None |
| A06 | $555.86M | 0 | Merged / removed | Merge into N15. Same. | ADS-EMKT, ADSB2B-EMKT | Pharma/device/provider media and sponsored placements on Wumi surfaces. | Value carried on lead stream A01 (N15) | Low | None |
| A07 | $490.46M | 0 | Merged / removed | Merge into N15. Same. | ADS-EMKT, ADSB2B-EMKT | Pharma/device/provider media and sponsored placements on Wumi surfaces. | Value carried on lead stream A01 (N15) | Low | None |
| A08 | $261.58M | 0 | Merged / removed | Merge into N15. Same. | ADS-EMKT, ADSB2B-EMKT | Pharma/device/provider media and sponsored placements on Wumi surfaces. | Value carried on lead stream A01 (N15) | Low | None |
| A09 | $1.44B | 0 | Merged / removed | Merge into N15. Provider marketing spend is inside the same healthcare ad totals. | ADS-EMKT, ADSB2B-EMKT | Pharma/device/provider media and sponsored placements on Wumi surfaces. | Value carried on lead stream A01 (N15) | Low | None |
| R01 | $4.35B | 0 | Merged / removed | Exclude original method; merge into N16. Wrong market boundary: Wumi would not run clinical trials; any commissioned RWE studies sit in the RWE market. | RWE-MOR, RWE-GMI | Licensed de-identified evidence products and commissioned studies under consent and ethics approval. | Value carried on lead stream R02 (N16) | Low | None |
| R02 | $2.67B | $2.84B | Increase | Retain as lead of RWE. Revised from Mordor RWE. Ecosystem layer only. | RWE-MOR, RWE-GMI | Licensed de-identified evidence products and commissioned studies under consent and ethics approval. | Mordor RWE solutions; cons = non-services portion; high = GMI. | Medium | None |
| HEADLINE | $252.10B | $79.37B | Decrease | Old TD TAM (all 43 streams) vs new core provider-software TAM (base). Services, ecosystem and unsized streams now shown separately. | TAM_TopDown | None | Sum N01-N11 base | Medium | None |

### G.3 Material overlaps between old streams (`Overlap_Notes` sheet)

| Stream A | Stream B | Code | Basis (functional / customer / revenue) | What is duplicated | Source definitions showing it | Resolution in revised model |
|---|---|---|---|---|---|---|
| S01 | S02 | D | Revenue | Inpatient EHR revenue is inside HIS totals; original split one HIS tech pool 77/23 | GVR and Mordor HIS definitions list EHR/clinical systems (61.4% clinical, Mordor) | Merged into N01; counted once |
| S01 | S06 | P | Functional | Hospital lab modules within HIS suites vs standalone LIS | LIS-MOR: hospitals & clinics 54.87% of LIS spend | Kept LIS separate (Mordor LIS excludes interface-only); conservative N04 drops hospital share |
| S01 | S07 | E | Functional | Hospital pharmacy modules inside HIS | Mordor HIS scope covers integrated platforms | N05 uses pharmacy inventory software (hospital-heavy); hospital pharmacy inside HIS not separately added. Residual overlap UNRESOLVED - evidence needed: vendor revenue split of hospital pharmacy modules |
| S01 | S08 | E | Functional | Interfaces sold with HIS contracts | INTEROP-MOR: hospitals 32.41% of spend | N06 conservative = 0 (fully embedded) |
| S01 | S09 | D | Revenue | HIS services (45.3%) vs separate implementation/managed services | HIS-MOR services share | S09 moved to services layer N12 and built only from publisher services shares (no bottom-up add-on) |
| S01 | F06 | P | Revenue | Hospital RCM is a module of integrated HIS (e.g. MnM HIS product types include RCM) | HIS-MNM product types; RCM-GVR integrated 71.3% | N07 adds only standalone share of hospital RCM software (1 - 71.3%) |
| S01 | E02 | A | Customer | Hospital ERP (finance/HR) vs HIS administrative modules | ERP-MOR hospitals 38% | Treated as distinct revenue pools (ERP is usually a separate vendor); partial overlap noted |
| S01 | E01 | P | Functional | Inventory/materials management in HIS vs ERP | ERP-GVR functions incl. inventory | E01 merged into N11; no separate add |
| S01 | C02 | E | Functional | CDSS is an HIS type in GVR definition | HIS-GVR types incl. CDSS | N10 conservative = 0 |
| S01 | C05 | P | Functional | Enterprise clinical AI sold into hospitals overlaps HIS-native AI | No publisher split | C05 removed as separate stream |
| S03 | S04 | D | Revenue | Integrated EHR+PM suites counted in both EHR and PM reports | PMS-MOR integrated 61.88%; PMS-GVR integrated 74.87% | N02 adds only standalone, non-hospital PM software to ambulatory EHR software |
| S03 | S01 | P | Customer | Hospital outpatient departments vs ambulatory EHR | EHR-GVR acute vs outpatient types | Acute share (45.2%) assigned to N01 conservative; non-acute to N02 |
| S03 | C03 | P | Functional | EHR-native AI note assist vs standalone scribe | Tebra AI Note Assist add-on $99; Mordor AI documentation separate market | Kept separate (distinct purchases observed); residual overlap U |
| S03 | C01 | P | Functional | EHR/PM reminders and booking vs engagement platforms | PE-MOR excludes stand-alone EHR unless engagement layer sold | Kept separate; N09 restricted to providers, excl. population health |
| S04 | F06 | P | Functional | PM systems include billing and claims | PMS-MOR scope: scheduling, intake, billing, claims | N07 uses RCM software; PM billing counted in N02. Residual overlap UNRESOLVED - evidence needed: PM vendor revenue split billing vs scheduling |
| S04 | S05 | P | Customer | Generic PM vendors serving dental | PMS-MOR end users not split for dental | Dental counted only in N03 (dental-specific report) |
| S04 | C01 | P | Functional | Online booking within PM vs booking/communication platforms | - | Counted in both N02 and N09 at partial; flagged U |
| S04 | A09 | A | Customer | Practice software vs provider marketplace fees | Zocdoc: PM free, fee per booking | Distinct revenue pools |
| S05 | C04 | A | Customer | Dental PM vs dental AI documentation | No dental AI market published | C04 merged into N08 |
| S06 | E05 | A | Customer | Lab software vs lab procurement commissions | - | Distinct; E05 ecosystem, not sized |
| S07 | E01 | D | Functional | Pharmacy inventory modules vs independent inventory ERP | PHINV scope = pharmacy inventory software | E01 merged into N11; pharmacy inventory counted only in N05 |
| S07 | E03 | A | Customer | Pharmacy software vs pharmacy wholesale procurement commissions | - | Distinct; E03 ecosystem, not sized; original fulfilment term (logistics) removed from S07 |
| S07 | S09 | D | Revenue | S07 BU included 'paid implementation/support attach' ($1.5B) while S09 also sized services | Original Editable TAM inputs rows 47 and 67-71 | Removed from N05; services only in N12 |
| S08 | F05 | P | Functional | EDI claims exchange vs interoperability | EDI-FBI market overlaps both | Not added |
| F01 | F02 | D | Revenue | Both slice the same global OOP payment pool (0.55 x 0.5 eligible bills) | Original rows 79 and 85 share factors | Merged in N13; not sized |
| F01 | W01 | D | Revenue | Wallet origination = same payment flows | Original sets W01 to zero | Excluded |
| F03 | F05 | D | Revenue | Payer remittance is part of claims lifecycle | CLAIM-MOR scope: capture, process, adjudicate | F03 excluded |
| F04 | F05 | D | Revenue | Statutory payer remittance is part of claims lifecycle | - | F04 excluded |
| F05 | F06 | D | Revenue | Clearinghouse/claims is a component of RCM | RCM-MOR scope includes claims and denials | Merged into N07 |
| F05 | W03 | D | Revenue | Wallet claims events duplicate claims events | - | W03 merged, no value |
| W02 | C06 | P | Customer | Benefits administration vs sponsored navigation (same sponsors) | - | Both excluded/merged |
| E01 | E02 | D | Revenue | Both are shares of one Mordor ERP total (29% + 26%) | Original rows 133 and 139 | Merged into N11 using the published software share |
| E03 | E04 | A | Method | All five procurement streams use one formula on global health spend | Original rows 145-170 | All moved to N14, not sized |
| C01 | C06 | P | Functional | Patient triage/navigation vs messaging/voice automation | - | Merged into N09 |
| C01 | C05 | D | Revenue | Agentic AI envelope used for both C01 (24%) and C05 (19%) | Original rows 177 and 204 | C05 removed |
| C02 | C05 | D | Revenue | GenAI envelope overlaps CDS | Original row 203 | C05 removed |
| C03 | C04 | D | Revenue | Same documentation AI envelope split 60/11 | Original rows 190 and 196 | Merged into N08 |
| C03 | C05 | D | Revenue | Enterprise AI licences include documentation | - | C05 removed |
| A01 | A02 | D | Revenue | All A01-A08 slice one US $26.2B pool | Original rows 217-259 | Merged into N15 |
| A01 | A04 | D | Revenue | Sponsored discovery is a format within the same pharma media budget | - | Merged |
| A01 | A05 | D | Revenue | Device share carved from the same healthcare ad pool | - | Merged |
| A05 | A08 | D | Revenue | Same | - | Merged |
| A01 | A09 | P | Revenue | Provider marketing sits inside healthcare & pharma ad totals | ADS-EMKT covers healthcare and pharma | Merged |
| R01 | R02 | D | Revenue | Commissioned studies are part of RWE solutions services | RWE-MOR services 54.3% | R01 merged into N16; IQVIA CRO pool rejected |
| S09 | S06 | D | Revenue | LIS services (60%) vs implementation services | LIS-MOR | LIS services placed only in N12 |
| Matrix code counts (off-diagonal cells): | None | None | None | None | None | None |
| D | 166 | None | None | None | None | None |
| E | 6 | None | None | None | None | None |
| P | 28 | None | None | None | None | None |
| A | 120 | None | None | None | None | None |
| 0 | 1,486 | None | None | None | None | None |
| U | 0 | None | None | None | None | None |

The full 43-stream audit (16 questions per stream) is `Deliverable-3-Stream-Audit-43.csv`; the 43 × 43 overlap matrix is `Deliverable-4-Overlap-Matrix.csv`; the old values are on the `Original_Model` sheet.

## Appendix H. Files, and how to rebuild every number

| File | What it is |
|---|---|
| `Wumi-Complete-Market-Sizing-Report.docx` / `.md` | This report |
| `Wumi-Market-Sizing-Reevaluation.xlsx` | Workbook with every formula (42 sheets; `SAM_v2`, `SOM_v2`, `UPD_Sources`, `UPD_Inputs` added 12 Dec) |
| `Wumi-Market-Sizing-Reevaluation-Report.docx` | Earlier executive report |
| `Wumi-How-The-Numbers-Were-Built.docx` | Earlier plain-English explainer |
| `Deliverable-3` to `Deliverable-13` CSVs, `Audit-Trail.csv` | Sheet exports |
| `Wumi-Market-Opportunity-Slide-Revised.pptx` | Revised investor slide (the deck itself was not changed) |
| `reproduce/` | Scripts and evidence log |

**Rebuild steps** (Python 3 with openpyxl, plus LibreOffice):

1. `python3 build.py out/model_v2.xlsx` builds the core model from `data.py` (sources and inputs).
2. `python3 rc_into_main.py out/model_v2.xlsx step1.xlsx` adds the coding, claims and denials sheets.
3. `python3 gap.py step1.xlsx final.xlsx` adds the payments, procurement, advertising and gap-check sheets.
4. `soffice --headless --calc --convert-to xlsx final.xlsx` recalculates all formulas.
5. `python3 update_workbook.py final.xlsx final_v2.xlsx` applies the 12 December changes (SAM_v2, SOM_v2, new sources and inputs, payments and procurement fixes, new tests). Recalculate again.
6. Open `QC_Tests`: all 22 tests should show PASS.

`evidence-log.md` holds the raw notes taken from each web page, with the date read.
