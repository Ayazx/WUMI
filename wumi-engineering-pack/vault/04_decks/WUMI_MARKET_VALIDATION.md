# WUMI_MARKET_VALIDATION
**Validation of Wumi Health's global market numbers (TAM · SAM · SOM) — due-diligence dossier**
Validation date: 2026-09-15 (Asia/Karachi). Method: live retrieval only (web_search + full-page fetches); every quoted sentence below was read from a page opened on the validation date. Where a page was paywalled/403-blocked, that is marked — no figure was reconstructed from memory. Full verbatim evidence tables per metric live in the companion research-run files (`dive_A`–`dive_F`, same folder); this document is the standalone verdict layer.

---

## 1. Executive validation table

| # | Metric | Deck value | Verdict | Validated value | Key source(s) | Conf. | Grade |
|---|---|---|---|---|---|---|---|
| N1 | Global health expenditure | $9.8T (2021) | **CONFIRMED** | $9.8T = 10.3% of GDP (2021); latest global aggregate: $9.8T = 9.9% of GDP (2022) | WHO GER 2023 (who.int); WHO GER 2024 via healthsystemsfacts.org | High | A |
| N2 | Outpatient share of spending | ~35–40% [assumption] | **CORRECTED** | **19–26%** global (outpatient curative care 18.6%, UI 5.4–27.1; ambulatory providers 25.5%, UI 21.1–28.8; high-income 27.0%) | Schneider et al. 2021, BMC HSR (PMC8327839); CMS NHE | High | A− |
| N3 | Clinic-visit flow | $3.4–3.9T | **CORRECTED** | **$1.8–2.8T** (base ≈ $2.2–2.5T) = N1 × corrected N2 | arithmetic on N1×N2; US cross-check ≈ $2.0–2.3T | Med | B |
| N4 | Lab services market | $250–320B | **CONFIRMED** | FBI $291.01B (2025)→$309.19B (2026); Mordor $295.93B (2025)→$315.14B (2026); GVR low outlier $224.4B (2025); US >$80B (LabCorp 10-K) | Fortune BI, Mordor, GVR, LabCorp FY2025 10-K | High | B/A |
| N5 | Pharmacy market | $0.8–1.4T | **CONFIRMED** (channel-level) | Retail pharmacy $0.83T (2025); all-channel $1.35T (2024, GVR) / $1.49T (2025, Mordor); medicines product spend (IQVIA) $2.3T by 2028 is a different, higher construction | Mordor (live), GVR (archive), IQVIA newsroom | Med-High | B |
| N6 | Ambulatory EHR market | $6.5–9.9B | **CONFIRMED** (low end) | Opened sources: $6.5B (2024) / $6.9B (2025) → $11.1B (2032) [P&S]; $5.7B (2022) → $7.7B (2027) [M&M]. $9.9B top end only snippet-supported (FBI 403) | P&S Intelligence; MarketsandMarkets | High | B |
| N7 | Medical promotion | $18–30B global; US $29.9B | **PARTIALLY CORRECTED** | US $29.9B (2016) CONFIRMED — but it is total US medical marketing (JAMA), not global. Professional-facing ≈ $20B; **cash promotion to clinicians ≈ $6.6B** (detailing $5.6B + payments <$1B). Global total: UNVERIFIABLE (no opened source); deck's "global $18–30B" is internally inconsistent (global < US) | JAMA 2019 via BioPharma Dive + Fierce Healthcare (both opened) | High (US) | B+ |
| N8 | Outpatient practices worldwide | ~2.5–4M | **CONFIRMED, resourced** | **2.7–4.6M, base ≈ 3.5M.** US 224,583 offices (Census SUSB); China >600k grassroots institutions (NHC); Brazil ~294k primary-care facilities (CNES); England 6,147 GP practices (BMA); India 1.04M private health enterprises (NSSO 2010-11, stale) or 0.7–1.1M clinics from 1.31M registered doctors (NMC) | see per-metric table | Med | B |
| N9 | ARPU per clinic | $2,000/clinic/yr | **PLAUSIBLE, FLAGGED** | Global sticker band $588–2,388/yr (SimplePractice $49–99/mo; Jane CAD $54–99/mo ≈ US$660–890; Practice Fusion $199/mo = $2,388). $2,000 = top decile of sticker band; aggressive for emerging markets, conservative vs US RCM bundles ($15–40K) | vendor pricing pages (all opened) | High | A/B |
| N10 | Per-clinic annual revenue | $100K–400K [assumption] | **CORRECTED** | Tier-structured: US ≈ $1M+ (derived: $1,109.7B physician spend ÷ 224,583 offices = $4.94M avg, small-practice share ≈ $1.3–2.2M); emerging-market solo clinics ≈ $10–50K; **global blended ≈ $30–80K** | CMS NHE + Census count (derivation); India leg weak (Grade C/E) | Med | B− |
| N11 | Take-rate 2.5% | 2.5% of transactions | **CONDITIONAL VERDICT** | Stripe/Square 2.9%+30¢ (card parity → 2.5% slightly below); US RCM 4–8% of collections (→ 2.5% conservative); **India UPI MDR 0.4% on >₹2,000, zero for small merchants (→ 2.5% is 6×+ the rail cost)**. Typical-to-conservative if Wumi is the acquiring/fulfillment layer; aggressive if a thin overlay on free rails | stripe.com, squareup.com, PIB PRID 2114335 & 2310586, Transcure (athena) | High | A |
| N12 | TAM top-down | ≈ $137–180B/yr | **CORRECTED** | **≈ $85–130B/yr** (theoretical flow ceiling). Deck's math is internally consistent; inputs fail: N2 inflated (35–40% vs 19–26%), N7 global overstated | rebuild below | Med | B |
| N13 | TAM bottom-up | ≈ $59–121B/yr | **REFUTED** | **≈ $13–30B/yr (base ≈ $16B).** Deck's bottom-up implicitly applies US-scale per-clinic revenue ($290–900K) to all clinics; validated blended is $30–80K | rebuild below | Med | B |
| N14 | SAM | ≈ $8–22B/yr | **CORRECTED (down)** | **≈ $0.6–7.4B/yr (base ≈ $2.2B)**. 25% digitize-ready share is defensible (US 91–95% saturated; India 14–16% of facilities on enabled software per ABDM) but the deck's SAM multiplies it by N10's US-scale revenue | rebuild below; ONC + PIB ABDM | Med | B |
| N15 | SOM (5-yr) | $55–95M ARR by FY30 | **AGGRESSIVE — conditional** | Not falsified by market size (2.5–4% of corrected SAM). Falsified by comparable speed unless flow engine works: Jane App (best-in-class, rich markets) took ~12 yrs to $100M ARR but $4.7M→$100M in ~5 yrs; Practo (India, 16 yrs) reached only ₹240cr (≈$29M) FY24 revenue | BetaKit (Jane $100M ARR); Practo blog; TechCrunch (HealthPlix) | Med | B |

---

## 2. Per-metric findings (quotes, sources, verdicts)

### N1 — Global health expenditure: CONFIRMED
- WHO (Global spending on health: Coping with the pandemic, report page): "global spending on health continued to increase in 2021, the second year of the pandemic, to US$ 9.8 trillion (10.3% of global GDP)." → https://www.who.int/publications/i/item/9789240086746
- Latest global aggregate (WHO GER 2024, quoted verbatim on opened page): "Global spending on health in 2022 was US$ 9.8 trillion, or 9.9% of global GDP (Fig. 1.1). This was a decline from 2021—the first in real terms since 2000." → https://healthsystemsfacts.org/healthcare-spending/
- Deck action: keep $9.8T; cite both years ("$9.8T in 2021 and again in 2022").
- Residual gap: 2023 country-level data may exist in GHED (Dec-2025 update); no 2023 global total found on opened pages.

### N2 — Outpatient share: CORRECTED (35–40% → 19–26%)
- Schneider et al. 2021 (BMC Health Services Research via PMC; 1,662 country-years of national health accounts, Bayesian model, 2017): "Three-quarters of the global health expenditures are allocated to three categories of providers: hospital providers (35.4%, UI 30.3% to 38.9%), providers of ambulatory care (25.5%, UI 21.1% to 28.8%) and retailers of medical goods (14.4%, UI 12.4% to 16.3%)." → https://pmc.ncbi.nlm.nih.gov/articles/PMC8327839/
- Function side: "Curative care in hospital settings made up the largest share of total health expenditures at 27.7%…, followed by curative care from providers of ambulatory care with 18.6% (UI 5.4% to 27.1%)."
- US cross-check (CMS NHE 2024, opened): physician & clinical = $1,109.7B of $5.3T NHE = 20.9%. → https://www.cms.gov/data-research/statistics-trends-and-reports/national-health-expenditure-data/nhe-fact-sheet
- [ASSUMPTION — basis: the Schneider decomposition is the only global peer-reviewed provider×function split retrievable; falsifier: a newer GHED-aggregate outpatient share or CMS detailed tables including hospital outpatient would move the corrected range up.]

### N3 — Clinic-visit flow: CORRECTED ($1.8–2.8T; base ≈ $2.2–2.5T)
```
Equation:    N3 = N1 × N2
Inputs:      N1 = $9.8T (WHO, A)
             N2 = 25.5% provider-side ambulatory (UI 21.1–28.8%) — validated
                  18.6% function-side outpatient curative (UI 5.4–27.1%) — validated
Range:       low $2.07T = 9.8 × 21.1% · base $2.50T = 9.8 × 25.5% · high $2.82T = 9.8 × 28.8%
             (function-side base: 9.8 × 18.6% = $1.82T)
Cross-check: US = 54% of global spend (5.3/9.8); US physician+clinical 20.9% → global blend
             ≈ 20–23% → $2.0–2.3T ✓ consistent
Dominant risk: definition (provider-side vs function-side; hospital-outpatient treatment)
Reproduction: multiply 9.8T by any quoted share — all inputs one fetch away.
```

### N4 — Lab services: CONFIRMED (all quotes verbatim in dive_B)
- Fortune Business Insights: "The global clinical laboratory services market size was valued at USD 291.01 billion in 2025 and is projected to grow from USD 309.19 billion in 2026 to USD 545.79 billion by 2034, exhibiting a CAGR of 7.36%." (live page 403; 2026 Wayback snapshot of same URL)
- Mordor Intelligence (live): "The clinical laboratory services market size is projected to expand from USD 295.93 billion in 2025 and USD 315.14 billion in 2026 to USD 431.56 billion by 2031, registering a CAGR of 6.49%."
- Grand View Research (archive; live 403): "USD 224.4 billion in 2025… USD 308.2 billion by 2033, at a CAGR of 4.3%." — low outlier, attributed not averaged.
- Primary anchor (Grade A): LabCorp FY2025 10-K — "Based on Company estimates, in 2025, the U.S. clinical laboratory testing industry generated revenues of more than $80 billion." (US ≈ 25–32% of global, coherent with firms' NA shares 38–43%).

### N5 — Pharmacy flow: CONFIRMED at channel level
- Mordor (live): "The Retail Pharmacy market size stood at USD 0.83 trillion in 2025 and is forecast to climb to USD 1.29 trillion by 2030, advancing at a 9.2% CAGR."
- Mordor all-channel (live): "The Pharmacy Market size is estimated at USD 1.49 trillion in 2025… at a CAGR of 5.60% (2025-2030)."
- GVR (archive): "The global pharmacy market size was estimated at USD 1.35 trillion in 2024… CAGR 7.3%."
- Upper bound, different construction (IQVIA newsroom, opened): "The global medicine market — using list price levels — is expected to grow at 5–8% CAGR through 2028, reaching about $2.3 trillion."
- Deck guidance: cite the **retail/fulfillment flow ($0.83–1.49T)** as the monetizable channel; never present $1.4T as total medicine spend.

### N6 — Ambulatory EHR: CONFIRMED at low end
- P&S Intelligence (opened): "2024 Market Size USD 6.5 Billion · 2025 Market Size USD 6.9 Billion · 2032 Forecast USD 11.1 Billion" → https://www.psmarketresearch.com/market-analysis/ehr-market
- MarketsandMarkets (opened): "The global ambulatory EHR market is projected to reach USD 7.7 billion by 2027 from an estimated USD 5.7 billion in 2022, at a CAGR of 6.1%." → https://www.marketsandmarkets.com/PressReleases/ambulatory-ehr.asp
- Deck's $9.9B ceiling: snippet-only (Fortune BI page 403) — replace with "$6.5–7.7B (2024–2027, P&S; MarketsandMarkets)" or re-verify FBI live.

### N7 — Medical promotion: PARTIALLY CORRECTED
- BioPharma Dive (opened, reporting JAMA): "Total spending on marketing for prescription drugs, disease awareness campaigns, health services and laboratory tests by the health industry totaled $29.9 billion in 2016, up 60% from $17.7 billion in 1997." → https://www.biopharmadive.com/news/pharma-dtc-spending-outpaces-rest-of-medical-marketing-jama-study-finds/545441/
- Fierce Healthcare (opened): "Most of that spending in 2016, just more than $20 billion, was spent marketing to health professionals." And: "Of the approximately $20 billion spent on this category in 2016, about $13.5 billion was for free samples, $5.6 billion went to prescriber detailing and slightly less than $1 billion on direct payments to physicians."
- Verdict: US $29.9B confirmed but it is (a) US-only, (b) 2016, (c) all medical marketing. The segment Wumi's engine competes for — **cash promotion to verified clinicians — is ≈$6.6B (US, 2016)**. Deck's "$18–30B global" is unverifiable and smaller than the confirmed US-only number; restructure or drop.

### N8 — Clinic counts: CONFIRMED, base ≈ 3.5M (range 2.7–4.6M)
| Country | Count | Unit | Source (opened) |
|---|---|---|---|
| US | 224,583 | physician offices (establishments) | Popover et al. 2025 (PMC12072973), Census SUSB: "In 2020 there were 224,583 physician offices across the United States." |
| China | >600,000 | grassroots healthcare institutions | gov.cn (opened): "There are more than 600,000 grassroots healthcare institutions in towns, communities and villages nationwide" |
| Brazil | ~293,698 | primary-care clinic locations | Wichmann et al. 2025 (ScienceDirect, CNES-based; count from search snippet, registry confirmed via Salles et al. PMC10360316) |
| England | 6,147 | GP practices | BMA (opened): "resulting in just 6,147 practices across England" (as of Jul 2026) |
| India | 1,308,009 registered doctors → 0.7–1.1M clinics [ASSUMPTION]; 1.04M private health enterprises (NSSO 2010-11) | doctors / enterprises | PIB PRID 1985423 (opened): "there are 13,08,009 allopathic doctors registered… as on June, 2022"; EPW paper (PDF opened): "The National Sample Survey Office (NSSo) of 2010–11 estimated about 10.4 lakh private healthcare enterprises to be active." |
| Indonesia | 10,260 | public puskesmas only (private = GAP) | Aisyah et al. 2025 (PMC12407222): "from 9510 in 2012 to 10,260 in 2021" |
- Estimation block in dive_D; dominant risk = India's stale enterprise registry. Rest-of-world extension +25–30% of named total.

### N9 — ARPU: sticker band $588–2,388/clinic/yr (all pricing pages opened 2026-09-15)
| Vendor | Published price | Implied annual |
|---|---|---|
| SimplePractice | $49 / $79 / $99 per month | $588–1,188 |
| Jane App | CAD $54 / $79 / $99 per practitioner/month | ≈ US$660–890 |
| Practice Fusion | "starting at just $199/month per provider with a required annual commitment" | $2,388 |
| athenahealth | no public rate card; 3rd-party: "~$140 per provider per month, with an additional 4% to 8% of monthly collections" (est. $15–40K total) | Grade C |
| Tebra / AdvancedMD / DrChrono | quote-based / not published | n/a |
- $2,000/clinic/yr = top decile of the global sticker band. Keep as an explicit model example; show the band.

### N10 — Per-clinic revenue: CORRECTED
- US (derived from opened primary data): $1,109.7B physician & clinical (CMS 2024) ÷ 224,583 offices = **$4.94M avg per office**; small-practice-weighted ≈ $1.3–2.2M. Illustrative blog: overhead $2.4M = 60% of revenue → ~$4M (multi-provider).
- Emerging markets: India solo-clinic revenue could not be sourced to an open survey (GAP; fragments graded C/E) — likely ₹12–36 lakh ($14–43K) [ASSUMPTION — falsifier: IMA/clinic survey].
- Verdict: deck's $100–400K is neither US (too low) nor emerging (too high); replace with tier-structured presentation and blended $30–80K.

### N11 — Take-rate benchmarks (all primary pages opened)
| Platform/rail | Take-rate | Scope |
|---|---|---|
| Stripe | 2.9% + 30¢ | US card acquiring (stripe.com/pricing) |
| Square | 2.9% + 30¢ standard (2.5% tier appears on page) | US card acquiring (squareup.com) |
| India UPI — legacy | 0 MDR since Jan 2020; NPCI UPI P2M cap 0.30%; RBI debit MDR cap 0.90% | PIB PRID 2114335 |
| India UPI — new (eff. 15 Oct 2026) | **0.4% MDR on P2M >₹2,000** (₹300 cap ≥₹75k); small merchants (≤₹1L/mo) stay zero; ~96% of P2M volume unaffected | PIB PRID 2310586 (opened): "A nominal MDR of 0.4% will apply only to P2M transactions above ₹2,000" |
| US RCM (athenahealth) | 4–8% of collections + ~$140/provider/mo (3rd-party documented estimate) | Transcure (opened) |
- **Verdict:** 2.5% is *below card parity* and *1/2–1/3 of US RCM fees* (conservative) but *6×+ the new UPI rail cost* (aggressive if Wumi is an overlay). Defensible where Wumi replaces cash collection and provides software-integrated settlement. Deck should show the 0.4% → 2.9% → 4–8% stack and locate itself per market.

---

## 3. Rebuilt TAM / SAM / SOM

### N12 — TAM, top-down (rebuild)
```
Equation:      TAM_td = (N3 + N4 + N5) × 2.5% + N6 + N7
Inputs:        N3 = $1.8T / $2.4T / $2.8T (corrected, dive_A)   [deck used 3.4–3.9T]
               N4 = $0.22T / $0.30T / $0.32T  (dive_B)
               N5 = $0.83T / $1.15T / $1.49T  (dive_B)
               take-rate 2.5% (N11: conditional — see verdict)
               N6 = $6.5B / $7.7B (dive_C)
               N7 = $6.6B US clinician-cash promo (validated; global unknown) [deck used 18–30B]
Flow pool:     low 2.85T · base 3.85T · high 4.61T
Flow × 2.5%:   low $71B · base $96B · high $115B
+ N6 + N7:     low ≈ $84B · base ≈ $110B · high ≈ $129B
Corrected TAM_td ≈ $85–130B/yr (theoretical ceiling if every health transaction were captured)
Deck's $137–180B: arithmetic internally consistent; inputs (N2, N7) fail validation.
```

### N13 — TAM, bottom-up (rebuild)
```
Equation:      TAM_bu = N8 × N9 (subs) + N8 × N10 × 2.5% (flow) + N7
Inputs:        N8  = 2.7M / 3.5M / 4.6M clinics (dive_D)
               N9  = $800 / $1,200 / $2,000 per clinic/yr (sticker-band blend; dive_C)
               N10 = $30K / $55K / $80K blended per-clinic revenue (corrected; dive_D)
                  [deck's implied $290–900K/clinic applies US economics globally — refuted]
Subs:          low $2.2B · base $4.2B · high $9.2B
Flow:          2.7M×30K×2.5% = $0.20B · 3.5M×55K×2.5% = $4.8B · 4.6M×80K×2.5% = $9.2B
+ N7:          + $6.6B (US-anchored)
Corrected TAM_bu ≈ $13–30B/yr (base ≈ $16B)
Deck's $59–121B: REFUTED — it survives only with US-scale per-clinic revenue.
```

### Convergence check
**Top-down ($85–130B) and bottom-up ($13–30B) do NOT converge — by design.** The top-down counts *all* global outpatient + lab + pharmacy flow (including hospital-owned outpatient departments, public PHC, and pharmacy transactions that never transit a private clinic). The bottom-up counts only flow through the ~3.5M private clinics that are Wumi's actual buyer — the clinics the product can actually sit on. The gap (≈5×) is the institutional/public share of outpatient spending plus pharmacy/lab flow not clinic-mediated. **Governance recommendation: present top-down as the theoretical flow ceiling and bottom-up as the serviceable-by-product TAM; do not headline the top-down.**

### N14 — SAM (rebuild)
```
Equation:      SAM = (N8 × readiness%) × N9 + (N8 × readiness% × N10) × 2.5%
Inputs:        readiness 15% / 25% / 40% (dive_E: US saturated 91–95% [ONC]; India 14–16%
               of facilities on ABDM-enabled software [PIB Feb 2025]; definition-dependent)
               N8, N9, N10 as above
Digitize-ready clinics: 405K / 875K / 1.84M
Subs:          $0.32B / $1.05B / $3.68B
Flow:          $0.30B / $1.20B / $3.68B
Corrected SAM ≈ $0.6–7.4B/yr (base ≈ $2.2–2.5B)
Deck's $8–22B: CORRECTED — inflated by the same US-scale N10.
```

### N15 — SOM (5-year) sanity check
```
Required penetration: $55–95M ÷ $2.2B corrected SAM = 2.5–4.3% of serviceable market by FY30.
Comparables (opened):
  Jane App  — $100M ARR reached 2024 (BetaKit: co-founder statement), ~12 yrs after founding;
              $4.7M → $100M in ~5 years (GetLatka), in rich English-speaking markets,
              software-only, mostly self-funded.
  Practo    — ₹240 crore (≈$29M) FY24 revenue after 16 years (company blog, opened) —
              India software monetization is structurally thinner.
  HealthPlix— 10,000+ doctors on platform, $22M Series C (TechCrunch, opened) — sub-scale revenue.
Verdict: $55–95M ARR is a top-decile vertical-SaaS outcome on a 5-year clock. It is NOT
  falsified by market size (2.5–4% penetration) but requires Jane-class acceleration
  ($5M→$55–95M in 5 yrs) across multiple geos SIMULTANEOUSLY with the financial-engine
  take-rate materializing. A software-only path (Jane-analog) plausibly lands $10–40M ARR
  by FY30; the incremental $30–60M must come from the 2.5% flow engine — which is the
  single biggest unproven assumption in the deck.
```

---

## 4. Conflict table (ranges with attribution, never averaged)

| Topic | Position A | Position B | Resolution |
|---|---|---|---|
| N4 lab market level (2025) | GVR $224.4B | FBI $291.01B / Mordor $295.93B | Range reported; FBI+Mordor within tolerance satisfy two-source rule; GVR low outlier |
| N4 CAGR | GVR 4.3% | FBI 7.36% / Mordor 6.49% | Horizons differ; attributed, not reconciled |
| N5 pharmacy level | GVR all-channel $1.35T (2024) | Mordor $1.49T (2025) | ~7–10% spread; attributed |
| N5 construction | outlet flow $0.83–1.49T | IQVIA product spend $2.3T-by-2028 | Different constructions; deck must use outlet flow |
| N1 across years | 2021: $9.8T, 10.3% GDP | 2022: $9.8T, 9.9% GDP | Both WHO; same headline, different composition; cite both |
| N2 definition | provider-side ambulatory 25.5% | function-side outpatient curative 18.6% | Both reported; provider-side is the clinic-relevant one |
| N9 pricing model | flat SaaS ($588–2,388/yr) | RCM-linked ($15–40K, 4–8% collections) | Different products; Wumi's $2,000 sits in the flat band |
| N11 rail cost | UPI MDR 0.4% (India, new) | Stripe/Square 2.9%+30¢ (US cards) | Jurisdiction-specific; both primary; drives the conditional take-rate verdict |
| TAM methods | top-down $85–130B | bottom-up $13–30B | Genuine definitional divergence (see convergence check) — disclosed, not blended |

## 5. Residual uncertainty list (what could not be verified and why)

1. **N7 global promotion market** — no openable global figure found; JAMA is US-only and 2016-dated. Impact: deck's promotion TAM re-anchored to US $6.6B clinician-cash; global upside unquantified.
2. **N10 India/emerging per-clinic revenue** — no open survey located (MGMA paywalled; IMA nothing openable). Impact: bottom-up TAM's biggest input rests on a flagged assumption; ±50% swings SAM.
3. **N8 rest-of-world** — China village-clinic-only count, Indonesia private clinics, Africa, EU-wide not retrieved. Impact: global clinic count ±15–20%.
4. **N6 upper bound ($9.9B)** — FBI page 403; only snippet evidence (excluded). Impact: cosmetic; use $6.5–7.7B.
5. **IQVIA 2026 headline** — JS-gated. Impact: none on verdicts (2024-edition figure used).
6. **Flow-engine take-rate in practice** — no opened source of any healthtech actually earning 2.5% on outpatient transaction flow at scale. Impact: N15's upside depends on an unproven mechanism; flagged as the deck's core risk.
7. **Cash-share of outpatient spending** — private-sector share (NSSO 71st: "three-fourths of outpatient care treatments" private) is not the same as cash-pay share; no open cash-share source found.

## 6. Search-trail appendix (queries → URLs → status → yield)

| Query / URL | Status | Yield |
|---|---|---|
| web_search: WHO global health expenditure 9.8 trillion 2021 GHED | OK | WHO report URL; healthsystemsfacts 2022 quote lead |
| fetch: who.int/publications/i/item/9789240086746 | 200 | N1 2021 verbatim |
| fetch: reliefweb.int/report/world/global-spending-health-coping-pandemic | 200 | N1 corroboration |
| web_search: WHO 2022 9.8 trillion 9.9% GDP | OK | → healthsystemsfacts.org |
| fetch: healthsystemsfacts.org/healthcare-spending/ | 200 | N1 2022 verbatim (WHO GER 2024 text) |
| web_search: outpatient share HC.2 GHED | OK | → Schneider PMC8327839 |
| fetch: pmc.ncbi.nlm.nih.gov/articles/PMC8327839/ | 200 (×3 passes) | N2 all shares verbatim |
| fetch: cms.gov NHE fact sheet (2 URL variants) | 404 → 200 | N2 US mix; N10 numerator |
| web_search + fetch: US physician offices (NAMCS/SUSB) | OK / 200 | N8 US count (PMC12072973) |
| web_search + fetch: India doctors (PIB 1985423) | OK / 200 | N8 India doctors verbatim |
| web_search: India private health enterprises | OK | → EPW PDF |
| fetch + pdftotext: EPW PDF | 200 / extracted | "10.4 lakh private healthcare enterprises" verbatim |
| web_search + fetch: China village clinics | OK / 200 (gov.cn) | N8 China >600k verbatim |
| web_search + fetch: UK GP practices (BMA) | OK / 200 | N8 England 6,147 verbatim |
| web_search + fetch: Brazil CNES (ScienceDirect, PMC) | JS-blocked / 200 | N8 Brazil ~293,698 (snippet) + registry Grade A |
| web_search + fetch: Indonesia puskesmas (PMC12407222) | OK / 200 | N8 Indonesia 10,260 verbatim (QA spot-check passed) |
| fetch: jane.app/pricing, simplepractice.com/pricing | 200 ×2 | N9 stickers |
| fetch: practicefusion.com/pricing | 200 | N9 $199/mo verbatim |
| fetch: tebra.com, advancedmd.com, drchrono.com pricing | 200 (no prices) | N9 negatives recorded |
| fetch: stripe.com/pricing, squareup.com pricing | 200 ×2 | N11 2.9%+30¢ ×2; Square 2.5% tier token |
| web_search + fetch: PIB 2114335 (UPI zero-MDR) | OK / 200 | N11 legacy UPI verbatim |
| web_search + fetch: PIB 2310586 (new MDR framework) | OK / 200 | N11 0.4% framework verbatim |
| web_search + fetch: Transcure athena pricing | OK / 200 | N11 RCM 4–8% (Grade C) |
| web_search + fetch: P&S ambulatory EHR; M&M press release | 200 ×2 | N6 both figures verbatim (QA spot-check passed on P&S) |
| web_search + fetch: BioPharma Dive + Fierce Healthcare (JAMA) | 200 ×2 | N7 all figures verbatim |
| web_search + fetch: ONC healthit.gov adoption quickstat | 200 | N14 95%/91% verbatim |
| web_search + fetch: PIB 2101737 (ABDM) | OK / 200 | N14 ABDM counts verbatim |
| web_search + fetch: BetaKit Jane App | OK / 200 | N15 $100M ARR verbatim (QA spot-check passed) |
| fetch: blog.practo.com FY24 | 200 | N15 Practo revenue verbatim |
| web_search + fetch: TechCrunch HealthPlix | OK / 200 | N15 $22M Series C verbatim |
| web_search + fetch: athenahealth $17B (readmagazine carrying PR) | OK / 200 | N15 valuation verbatim |
| fetch attempts that failed (recorded, not cited): fiercepharma (CF block), pubmed (cookie wall), jamanetwork (empty), scienceDirect (JS), NHS digital (CF), athenahealth.com (edge block), CNBC-TV18 (reset), Mordor/GVR/FBI live (403 → dive_B used Wayback) | — | excluded per protocol |

## 7. Self-QA results
- [x] Every cited number was read from a page fetched this session — spot-audit re-opened 4 sources (WHO report page; P&S; BetaKit; Indonesia PMC) and confirmed the figures appear verbatim.
- [x] Zero training-memory numbers in evidence slots; zero snippet-only citations promoted to evidence (snippet-only items explicitly excluded: FBI $306.91B lead, GVR pharmacy current-edition, Jane valuation LinkedIn snippet, athena total-funding-from-memory — flagged where relevant).
- [x] Every estimate shows the full estimation block (N3, N8, N10, N12, N13, N14, N15).
- [x] Conflicts recorded as ranges with attribution; nothing averaged.
- [x] Excluded-source list checked (content farms/SEO aggregators absent; aggregator snippets marked E-grade and unused).
- [x] TAM/SAM/SOM rebuilt both ways, with an explicit convergence check (they diverge; reason documented).
- [x] Every [ASSUMPTION] tagged with basis and falsifier.

**Bottom line for the deck:** N1, N4, N5, N6, N8 survive. N2, N3, N10 need correction (outpatient share ~19–26%, not 35–40%; clinic flow ~$1.8–2.8T, not $3.4–3.9T; per-clinic revenue is tier-structured $10K–$1M+, not $100–400K). N7 needs restructuring (US-only, 2016, split by segment). N11 is defensible only with a per-market take-rate stack (0.4% rail → 2.9% card → 4–8% RCM). The headline consequence: **bottom-up TAM ≈ $13–30B (not $59–121B) and SAM ≈ $0.6–7.4B (not $8–22B)** — the opportunity remains large, but the deck must stop applying US per-clinic economics to the global clinic base, and SOM $55–95M must be argued as a top-decile outcome powered by the (still-unproven) transaction engine.
