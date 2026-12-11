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

