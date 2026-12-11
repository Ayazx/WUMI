# How Wumi's market numbers were built, and why they changed from $250B

*11 December 2026, SAM and SOM updated 12 December 2026. One-document explainer for the re-evaluation. The workbook `Wumi-Market-Sizing-Reevaluation.xlsx` holds every formula and source.*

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

## 1. The short version

| | Old model | New model (base) | Range (conservative to high) |
|---|---|---|---|
| **TAM**: what the world spends each year on the software Wumi makes | $252.1B ($250.6B excluding Pakistan) | **$79.4B** | $52.2B to $119.8B |
| **SAM**: the part Wumi can sell into | $39.1B "global" | **$36.72B** full vision (Pakistan + GCC + US); **$46.9M** current product, Pakistan (12 Dec) | n/a |
| **SOM**: revenue Wumi could realistically have in year 5 | $18.69M | **$3.86M** incl. US (12 Dec) | $0.62M to $16.14M |

**Most of the drop has one cause: one bad number.** The old model counted a $104.8B "pharmacy systems" figure. That is more than the whole world's hospital-IT market, and it included pharmacy robots and outsourced dispensing, which aren't software. Replace it with a software-only pharmacy figure ($5.1B) and about $100B goes.

**The rest of the drop is a change of what the TAM covers, not a discovery that the market is smaller:**
- About $31B of implementation and consulting services moved out of the TAM.
- About $41B of payments, procurement, advertising and research moved out of the TAM.

Both are still shown, just separately.

**The core software markets came out about the same.** In the old model, hospital, clinic, dental, lab, billing, AI and ERP software (pharmacy aside) added up to $75.4B. In the new model the same group adds up to $74.2B. The old model wasn't wrong about Wumi's core market. It buried that market under things that don't belong in it.

---

## 2. The bridge: from $252.1B to $79.4B

| Step | Change | Running total |
|---|---|---|
| Old top-down TAM (all 43 streams, including Pakistan) | | **$252.1B** |
| 1. Pharmacy (S07) cut to software only. The $104.8B input included robots ($23.7B) and outsourced fulfilment ($33.3B), and its source fails a sanity check. | −$99.7B | $152.4B |
| 2. Implementation and managed services (S09) moved to a separate "services" layer. They are mostly one-off projects, and the old model derived them from the same hospital-IT total already used for S01 and S02. | −$30.8B | $121.6B |
| 3. Payments and wallet (F01–F04, W01, W02, W04) moved out. Patient payments, payer remittance and wallet products need financial licences, and no independent estimate of the revenue (as opposed to the money flowing through) exists. | −$7.6B | $114.0B |
| 4. Procurement marketplace (E03–E07) moved out. It was calculated as a commission on supplies bought. Goods bought are not Wumi revenue, and every factor in the formula was assumed. | −$13.3B | $100.7B |
| 5. Advertising (A01–A09) moved out. It was built from US pharma ad spend × an unsourced 1.65 "world multiplier", then split into 9 streams. | −$13.2B | $87.5B |
| 6. Research and evidence (R01, R02) moved out | −$7.0B | $80.5B |
| 7. Core software segments re-based on one published market each (details in the next table) | −$1.2B | **$79.4B** |

Step 7 is a net figure. Inside it, some segments went up and some went down:

| Segment (old streams) | Old | New base | Why it moved |
|---|---|---|---|
| Hospital HIS incl. inpatient EHR (S01+S02) | $31.3B | $26.0B | One hospital-IT market, software portion only (45%). The old model split it 77/23 into two streams and also took services out of it for S09. |
| Clinic EHR + practice management (S03+S04) | $9.3B | $16.0B | **Up.** Uses the full published outpatient EHR software market plus standalone practice-management software. The old shares were too small. |
| Billing, RCM, claims (F05, F06, W03) | $14.1B | $11.5B | One RCM software market. The old claims and billing streams overlapped. |
| AI documentation (C03, C04, C05) | $5.6B | $1.2B | One published AI-documentation market. C05 "enterprise clinical AI" re-used generative-AI totals that also fed C01, C03 and C06. |
| Patient engagement and navigation (C01, C06) | $5.4B | $7.0B | Up. Published patient-engagement market. The old C06 was world population × an assumed rate. |
| Decision support (C02) | $1.5B | $2.7B | Up. Uses a published CDS software market. |
| Interoperability (S08) | $1.6B | $2.6B | Up. Published interoperability software market. |
| Lab software (S06) | $0.7B | $1.1B | Up. Lab software market, software portion only. |
| ERP and inventory (E01, E02) | $3.6B | $4.0B | Both old streams drew on the same ERP total. Now counted once. |
| Dental (S05) | $2.2B | $2.2B | Unchanged |
| Pharmacy software (S07) | $104.8B | $5.1B | See step 1 (revised 11 Dec from $1.8B after checking newer pharmacy-software reports) |

**If you add everything back that was moved out**, core $79.4B + services $41.0B + sized research and US advertising $5.5B gives about **$126B**. That is the most anyone could defend as "everything around Wumi", and it is still half the old figure. Payments and procurement would add more, but nobody has measured them independently.

---

## 3. How each new number was built

### TAM (what the market spends today)

1. **Define the market as software that healthcare providers buy.** That gives 11 segments, N01 to N11, matching Wumi's product: hospital, clinic, dental, lab, pharmacy, interoperability, billing, AI scribe, patient engagement, decision support, and ERP/inventory.
2. **For each segment, take one published 2026 market size** from Grand View Research, Mordor Intelligence or Fortune Business Insights. I read each report's scope page to see what it includes.
3. **Keep only the software portion, using the publisher's own split.** Example: hospital IT is $57.8B (Grand View) × the 45% the publisher says is software = $26.0B. No overlap percentage was invented. Where a publisher gives no split, the overlap is marked "unresolved", and the conservative and high cases bracket it.
4. **Never use the same report total in two segments.** This rule is what removes the double counting.
5. **Three cases come from honest disagreements about definitions, not from adding a margin.** Examples:
   - The conservative case treats interoperability and decision support as already inside EHRs, so they count as $0.
   - The high case uses the larger publisher's figure.
6. **Sanity checks:**
   - Three named vendors alone (Epic, Waystar, Veradigm) earn $7.4B a year, from their filings. That is about 9% of $79B, which is plausible for a fragmented market.
   - Top-down and bottom-up figures were compared, not averaged. The old model averaged them, which hid its errors.

### Splitting the TAM by country

Each country gets the same share of the TAM as its share of world health spending (WHO Global Health Expenditure Database, 2024, 237 countries). The resulting shares:

| Region | Core TAM (base) |
|---|---|
| United States | $35.8B |
| EU-27 | $14.1B |
| China | $7.2B |
| UK | $2.9B |
| GCC (six countries) | $815M |
| India | $797M |
| Pakistan | $65M |

Check: this method gives the US and Canada 47.5% of the world total, against 42–47% in the publishers' own regional splits. So the US may be slightly overstated.

### Bottom-up check

Facilities × competitor list price, wherever an official facility count and a public price both exist:

| Example | Facilities | Price | Result | Top-down allocation | Reading |
|---|---|---|---|---|---|
| Pakistan private clinics | 73,650 (WHO EMRO) | xMed's Pakistan list price (about $326 a year) | $24M | $13M | Top-down is about half of full list-price potential. Pakistan is not overstated. |
| US clinics | 218,066 | Per-office list price | $1.6B | $7.2B | Bottom-up assumed one doctor per office; real practices have several. |

Hospital, billing and ERP software have no public prices because they are sold by private quote, so those segments have no bottom-up check.

### SAM (what Wumi can actually sell into): 11 December version, SUPERSEDED by the 12 December update above

The SAM is built country by country:

| Tier | Base | How it is built | What has to happen first |
|---|---|---|---|
| **Initial** | $28.3M | Pakistan TAM, only for segments Wumi has built (clinic, dental, lab, pharmacy, patient app, hospital pilot), × the private share of Pakistan's health spending (60.3%, WHO). Government hospitals buy through tenders, so they are left out at the start. | Nothing new built. **[PENDING LEGAL]** Assumes hosting Pakistani patient data in Mumbai passes legal review. |
| **Expansion** | $238M | Six GCC countries, each weighted by its private share of health spending, plus Pakistan's public sector | Arabic, Saudi NPHIES integration, DHA/DoH/MOHAP licences and in-country hosting. None of these exist yet. |
| **Long-term** | $21.7B | US, UK and EU small-clinic segments only. Enterprise hospital, billing and ERP are left out because large incumbents dominate them. | Not in the 5-year plan |

### SOM (what Wumi could earn in 5 years): 11 December version, SUPERSEDED by the 12 December update above

The SOM is a customer-count model, not a percentage of SAM:

> customers at the end of each year = last year's customers × (1 − churn) + new customers
> revenue = customers × price

Base case, year 5:

| Customer group | Customers | Revenue |
|---|---|---|
| Pakistani clinics | 2,359 | $0.59M |
| Pakistani pharmacies | 1,301 | $0.13M |
| Pakistani dental | 442 | $0.11M |
| Pakistani labs | 235 | $0.21M |
| Pakistani hospitals | 32 | $0.19M |
| GCC clinics and labs (from year 3) | | $0.54M |
| **Total** | | **$1.78M** |

**Prices are illustrative assumptions, because Wumi has no validated price.** Each one is set against a local competitor. Example: $250 a year per Pakistani clinic is about 0.8× xMed's Basic+ plan. These Wumi prices appear only in the SOM and never in the TAM or SAM.

Capacity check: year 5 needs about 2,400 new customers, which is roughly 10 implementation staff at 250 onboardings each a year.

---

## 4. Every assumption that was made

| # | Assumption | Where it matters | How solid |
|---|---|---|---|
| 1 | Publishers' 2025 splits (software vs services, by buyer type) still hold in 2026 | All TAM segments | Medium |
| 2 | Publisher splits can be multiplied together as if independent (e.g. software share × provider share) | Clinic, lab, billing, patient-engagement segments | Low. Flagged. |
| 3 | A country's share of software spend equals its share of world health spending | Every regional number | Low for small countries, OK at the North America level |
| 4 | Private share of health spending stands in for privately bought software | SAM | Low. No country data exists. |
| 5 | Which products Wumi has today. AI scribe, WhatsApp/voice and interoperability are **[UNVERIFIED]**. | SAM | Needs your team to confirm |
| 6 | All SOM prices, churn and new-customer numbers | SOM | Illustrative only |
| 7 | One implementer onboards 250 small customers a year | SOM capacity | Assumption |
| 8 | GCC sales start in year 3 (year 2 upside, year 4 conservative) | SOM | Depends on licensing and hosting |
| 9 | UK pharmacy software price used as a stand-in where no US or GCC price exists | Bottom-up check only | Low |
| 10 | Mumbai hosting passes legal review | Initial SAM | **[PENDING LEGAL]** |

Exchange rates:
- **PKR:** State Bank of Pakistan, 3 Dec 2026.
- **EUR, GBP, INR:** ECB reference rates, 10 Nov 2026.
- **SAR, AED:** official pegs.

---

## 5. What was ignored or left out, and why

| Left out of the headline TAM | Why | Where it is now |
|---|---|---|
| Pharmacy robots and outsourced dispensing ($57B in the old model) | Hardware and labour, not software | Dropped |
| The $116B "pharmacy management system" market report | 1.8× the same publisher's whole hospital-IT market; other publishers say $27–90B | Rejected; kept in the workbook for audit |
| Implementation, migration and managed services | Mostly one-off project fees, not yearly software spend | Separate services layer: $41.0B base |
| Patient payments, wallets, cards, credit, float | The money flowing through is not revenue; needs licences; no independent revenue estimate | Not sized |
| Procurement marketplace commissions | The value of goods bought is not revenue; every factor in the old formula was assumed | Not sized |
| Pharma and medical-device advertising | No defensible global figure; US-only estimate exists | Separate: $2.6B base (US only) |
| Research and real-world evidence | A different business (data licensing and studies) | Separate: $2.8B base |
| Forecast growth | TAM is today's spend. Growth rates (6% for hospital IT, up to 21–26% for AI scribes) are shown separately. | `Growth` sheet |
| Hardware, devices, telehealth, payer software | Not what Wumi sells | Out of scope |

**What the new model does not ignore, unlike the old one:**
- Pakistan, which the old headline excluded.
- Each GCC country separately. The old "GCC" row was Saudi Arabia, Dubai, Kuwait, Qatar **and Israel**.
- The UK and EU, which were hidden inside "rest of world".

---

## 6. Why the old method produced $250B

1. **One implausible input.** The $104.8B pharmacy figure was 42% of the total on its own.
2. **The same report counted several times.** The hospital-IT total fed four streams (S01, S02, S08, S09), with shares that added up to more than 100%. The ERP total fed two streams. Generative-AI totals fed four streams.
3. **Services counted as software,** and one-off projects counted as if they repeat every year.
4. **Unsourced multipliers.** Examples:
   - World population × 4.7% × $0.70 a month (triage).
   - A US health-savings business × 4.8 "network equivalents" (wallet).
   - US ad spend × 1.65 (advertising).
5. **Averaging.** The headline averaged top-down and bottom-up figures that disagreed widely (pharmacy: $104.8B vs $60.2B), which hid the errors.
6. **Wumi prices presented as market facts.** The SOM used prices such as $95,000 per hospital without labelling them as assumptions.
7. **Modelled facility counts presented as a census.** 40% of hospitals and 51% of clinics in the old bottom-up were estimates, not counts.

---

## 7. What could not be checked

- **Two facility counts were carried from the old model and marked Unverified:** US business counts (the Census site was unreachable) and the England pharmacy count (NHSBSA returned an error).
- **No usable count** for Bahrain, or for UAE federal facilities.
- **No public prices** for hospital, billing or ERP software, or for Pakistani pharmacy and lab software.
- **Paywalled methods.** Market-report methods are behind paywalls; scope pages were read instead.
- **Search-result source.** One price (UpToDate, $579) came from a search result rather than the vendor's page.

---

## 8. What would change the numbers most

| If this turns out true | Effect |
|---|---|
| Pharmacy software is worth more than the base figure | TAM up to about $82B (high case $7.7B instead of $5.1B) |
| Interoperability and decision support are fully embedded in EHRs | TAM down about $5.3B |
| Wumi can charge 2× the illustrative price | SOM roughly doubles |
| Mumbai hosting fails legal review | Initial SAM is on hold until data is hosted in Pakistan or the GCC |
| GCC entry slips from year 3 to year 4 | Year-5 SOM loses part of the $0.55M GCC share |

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
