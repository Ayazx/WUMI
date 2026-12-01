# VERIFIED_FACTS.md — Gate Document (Single Source of Truth)

**Status:** 2026-08-24. Every number in any Wumi deck MUST trace to this file.
**Legend:** ✅ VERIFIED (web/official source, cited) · 🔶 RANGE (multiple credible sources, present as range) · 🚫 GAP (no reliable public data — never fabricate) · ⚠️ FOUNDER-DECISION (blocks final deck, default applied meanwhile)

**Detail files:** `02_verification/BUILD_FACTS.md` · `market_pk_mena.md` · `market_global_us_eu_asia_africa.md` · `COMPETITORS.md` · `FINANCIALS_VERIFIED.md` · `03_research/DECK_STANDARDS.md` · `REJECTION_PATTERNS.md`

---

## 1. PRODUCT TRUTH → `BUILD_FACTS.md`
6/13 phases closed. 321 Dart files · 99 migrations · 40 RLS tables / 110 policies · 748 passing DB assertions · immutable audit on 26 tables. Pharmacy (Phase 6) in flight.
**Deck language constraints:** "PHI encrypted at rest with Vault-managed keys" (NOT AES-256) · RPC-only writes = direction of travel (3/40 tables) · pre-claim drug masking NOT working yet · README must be fixed before DD.

## 2. MARKET — TOP-DOWN (verified)

| Region | Digital health market | EMR/Practice-mgmt slice | CAGR | Source(s) |
|---|---|---|---|---|
| Global | 🔶 $162B–$427B base year (2024-25, scope-dependent; GVR $288.55B '24 is mid anchor) | EHR $32–36B @ ~5–6% · Practice mgmt $13–14.5B @ ~10% | ≈22% digital health; 5–6% EHR | GVR/FBI/M&M |
| Pakistan | 🔶 $779M ('23) → ~$1.4B ('27E) — Low-Med confidence, single dev-org source | 🚫 no published PK-only EMR segment | >15% | Accelerate Prosperity 2025 |
| KSA | 🔶 $1.5–5.0B (2025); M&M $1.51B vs IMARC $5.01B — attribute, never blend | 🚫 bundled only | 6.8–21% | M&M/IMARC/GVR/TechSci |
| UAE | 🔶 $0.5–4.0B (2025) | 🚫 | 19.6–23.3% | M&M/GVR |
| MENA | 🔶 $6–23B (2024-25 by firm; definitions inconsistent — footnote scope) | ME healthcare IT $62.6B→$251B '34 (broader scope) | ~19–23% | GVR/PSMR/IMARC/NovaOne |
| US | EHR market $12.87B; NHE $5.3T = 18% GDP | PMS $5.9B @9.6% | — | CMS/GVR; ONC/CDC adoption 83–91% |
| EU | Europe $66–80B ('23-24) | EHDS Reg. 2025/327 in force 26 Mar 2025; exchange mandatory Mar **2029** | 22.3% | GVR/EUR-Lex |
| Asia | China 🔶$82–95B · India 🔶$2.7–19B (attribute one firm!) · Japan 🔶$31–35B | — | 15–25% | IMARC/F&S/M&M/BCG |
| SE Asia | $18.4B ('25, IMARC); SEA EMR slice $1.32B; Vietnam EHR mandate 2025–26 | HIS $4.5B | 8–18% | IMARC/MarkNtel/GVR |
| Africa | 🔶 $3.4–3.8B ('23) → $9.3–16.6B ('30 range) | Only 5/33 countries have national EHR | 15–23% | GVR/R&M |

## 3. MARKET — BOTTOM-UP (built on verified provider counts + verified Wumi pricing; assumptions explicit)

**Verified pricing canon:** PK blended ARPU $2,400/yr ($1.5K/$2.8K/$10.5K tiers @60/35/5). KSA blended $18.9K claimed, $10.5K used conservative.

| Region | Verified provider base | Target segment assumption (labeled) | Theoretical TAM ceiling | Serviceable SAM | Basis |
|---|---|---|---|---|---|
| Pakistan | 325,523 doctors (PM&DC 2026) ✅; clinic count 🚫 | 30–40% in private outpatient practice → 98–130K practices | $235–310M/yr @ full digitization @$2.4K | 15–25% digitize-ready → **$35–78M/yr** | Doctor-proxy method |
| KSA | 129,772 physicians, 516 hospitals, 5,779 PHC, 10,819 pharmacies (GASTAT '24) ✅ | Private clinics+small hospitals ~8–12K entities | $84–126M @ $10.5K avg | Insurance-mandated digitizers ~20% → **$17–25M/yr** | Entity-count method |
| UAE | 7,029 licensed facilities, 173 hospitals (MOHAP '23) ✅ | Private facilities ~6.3K | ~$53M @ $8K | **~$11–16M/yr** | Entity-count method |
| US | 103K Medicare TINs (CMS) ✅ / 395K groups (Definitive) 🔶 | Independent practices ≤10 physicians (47.4% of docs) | $1.2–4.7B @ $12K avg PMS pricing | — | Context only — not a launch market |
| EU | 1.98M practising physicians (Eurostat '23) ✅ | Solo/small practices ~40% | €1.6–3.2B @ €2–4K | EHDS creates 2027–29 compliance wave | Compliance-wave thesis |
| Africa | SSA density 2.9/10k physicians ✅; country registries 🚫 | Private urban clinics (est. ranges only) | 🚫 ranged: $0.5–1.5B aggregate | Kenya/Nigeria/Egypt national strategies = entry vectors | Strategy-vector method |
| SE Asia | Regional totals ✅ | Country-by-country entry post-PK/KSA proof | SEA EMR slice $1.32B ('25) ✅ | — | Follow-on market |

**Reconciliation note (kills old-deck claims):** Old decks' "$275M PK SOM / $594M KSA SOM" are theoretical full-digitization ceilings mislabeled as SOM. Verified framing: PK SAM $35–78M, KSA SAM $17–25M; Wumi 5-yr plan captures ~$1.06M ARR = <2% of PK SAM — honest and defensible.

## 4. COMPETITORS → `COMPETITORS.md`
34 profiled, 26 funding-verified. Key facts: HealthPlix (India) ~10K+ clinics EMR analog · oladoc "15M users" claim dates Jan 2022 — cite as such or drop · DrChrono acquired by **EverCommerce** (not NextGen) · Practice Fusion $100M exit after $1.5B valuation = free-EHR cautionary tale · Sehat Kahani raised $2.7M Series A '23.
**Whitespace thesis:** No funded player combines clinic OS + embedded labs/pharmacy rails + patient-held consent-governed records in a DPI-vacant market. Patient-owned records exist only inside government stacks (ABDM, X-Road) — never as venture product.

## 5. FINANCIAL CANON → `FINANCIALS_VERIFIED.md` §3
**Canonical 5-yr model (rebuilt, arithmetic-checked):**
| Year | Rev | EBITDA |
|---|---|---|
| 2026 | $36K | −$175K |
| 2027 | $135K | −$163K |
| 2028 | $296K | −$121K |
| 2029 | $652K | +$66K |
| 2030 | $1,056K | +$304K |

Peak cash need **~$475K** → $500K covers w/ headroom. Runway claim: **"24–30 months at planned burn"** (NOT "9–12 months"). Use of funds: 45% R&D / 25% S&M / 20% G&A / 10% contingency. Churn curve: 15%→10%→8%. KSA revenue starts FY2027 (NPHIES cert unbegun). Layer 3/Commercial OS = $0 in model ("Year 3+ optionality" only).
🚫 NEVER show: $222M/$128M Y5 revenue, "breakeven 2026", LTV:CAC 14.6x/43.5x, "<3%/mo churn".

## 6. RAISE CONTEXT → `DECK_STANDARDS.md` / `REJECTION_PATTERNS.md`
Ask: **$500K pre-seed SAFE** ⚠️ valuation cap TBD (prior internals: $3.5M/$5.0M post).
Comps: PK healthtech pre-seeds clear **$0.8–1.8M** (MedIQ $1.8M '22 → $6M A '25 after GCC expansion — strongest precedent arc; Marham $1M; Ailaaj $1.6M; Shadiyana $0.8M '25).
DocSend: first-pass read 3:44 → team/financials/traction get most dwell → put them early and sharp.
Top rejection drivers: no market need 42–43% · cash-out 29–70% · team 23% · outcompeted 19% · pricing 18%.

## 7. OPEN FOUNDER DECISIONS (deck ships with defaults; answers revise it)
1. ◐ Audit-vs-cap-table reconciliation — founder confirmed $20K contributed ($10K Musa / $10K Awan, 51/49 shares). Accountant restatement of Sep-2025 audit STILL REQUIRED before data room. **Password rotation still pending (founder: "later").**
2. ⚠️ Ratify churn curve (default: 15→10→8)
3. ⚠️ Certify traction set (default: 6 LOIs + 15 verbal commitments; produce documents)
4. ⚠️ KSA pricing customer validation (default: labeled hypothesis)
5. ✅ SAFE cap chosen: $6.0M post-money (founder, 2026-08-26)
6. ⚠️ ESOP pool proposal (recommend 10–13% pre-money)

## 8. DATA HYGIENE RULES FOR ALL DECKS
1. Market sizes = named firm + year + scope footnote. Never blend firms.
2. RAAST volume: DO NOT quote until resolved against primary SBP FSR.
3. Smartphone penetration: state denominator (use HIES: 50% of individuals 10+).
4. India numbers: attribute one firm explicitly (recommend GVR $14.5B '24).
5. No number appears anywhere without a trace to this file or its detail files.

## 9. FOUNDER-STATED FACTS (from YC application, 2026-08 — not independently verified, usable in Team slide only)
- Muhammed Musa: Ph.D. Computer Science; leads all engineering; recruited 3 devs from network
- Co-founder (MD): 12+ peer-reviewed publications (Annals of Medicine & Surgery, Cureus, JPMA); built MCORP (profitable construction, govt-contract-first); MBBS funded via own real-estate brokerage; cross-border ATV trade ~PKR 24M profit via legal duty exemption
- Founders met 3rd grade (~15 yrs), classmates 7th grade → A Levels; all met in person
- LOIs (6 signed + 15 verbal): documents pending — do not cite count in any material until documents exist in data room

- 2026-08-26: Co-founder named — Ayaz Ahmed Awan, MD. Bootstrap confirmed $20K ($10K/$10K). SAFE cap locked at $6.0M post. PK pricing + screenshots deferred by founder.

---

## 10. SCIENTIFIC & AI FOUNDATION: GLOBAL DATA BOTTLENECK & PHARMACOGENOMICS
1. **The Medical AI Data Bottleneck:** Over 75–80% of global clinical trials, genomic association studies (GWAS), and benchmark healthcare AI training datasets (e.g., MIMIC, ChestX-ray) derive exclusively from Western, high-income Caucasian cohorts (~16% of the world population).
2. **Clinical & Pharmacogenomic Consequences:** Diagnostic algorithms trained on static Western data exhibit severe performance drops (domain shift) when deployed in non-Western populations. In pharmacology, drug metabolism enzymes (notably Cytochrome P450 variants such as CYP2C19 and CYP2D6) exhibit distinct demographic polymorphisms across South Asian, African, and Caucasian groups. Omitting these populations leads to differential drug efficacy and elevated adverse drug reactions.
3. **Static vs. Continuous Real-World Data (RWD):** Most medical AI relies on static, retrospective datasets. Wumi’s daily clinic OS and patient-held records create an active, consented, continuously updated real-world data pipeline from underrepresented corridors—enabling the development of demographically accurate, region-specific clinical AI and informing global drug development.
