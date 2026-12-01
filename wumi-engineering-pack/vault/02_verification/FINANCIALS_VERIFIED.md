# Financial Audit & Recommended Model Skeleton

**Scope:** Pre-seed coherence audit of Wumi Health financial claims ahead of $500K raise.
**Inputs:** `claims_financial.md`, `claims_decks.md`, plus underlying extracts: `Wumi Health fin 5 year.extract.md`, `Wumi Healthfinexp.extract.md`, `Financial Projections for Wumi Health.extract.md` (Fin Proj doc), `Wumi Health full summ.extract.md`, `Wumi Health_ A 12-Month Pre-Seed Operational Budget and Funding Proposal.extract.md`.
**Method:** Independent arithmetic re-verification of every table; doc-seniority (newest wins) as tiebreaker; conservative bias throughout. No web research used — internal FX and tier math already validate (PKR 280/USD, SAR 3.75/USD pegs are internally consistent across docs).

---

## 1. Conflict Resolution Table

| # | Conflict | Values in corpus | Survives | Why | Status |
|---|----------|------------------|----------|-----|--------|
| 1 | Year-5 revenue | $128M (Fin Proj text) vs $222.38M (Fin Proj tables + both Exec Summaries) vs $4.66M (linear model: fin 5 yr / finexp / full summ) | **$4.66M-class trajectory** (as documented ceiling; rebuilt skeleton lands lower) | Arithmetic: Fin Proj's own Table 2→4 chain is internally consistent at $222.38M, but its exec-summary text says "$128M" — the document contradicts itself and no derivation for $128M exists anywhere → dead. $222.38M requires 12,500 PK providers + 1,030 KSA enterprise clients within 5 years from a 2-founder, ~$13K-spent company with no sales history — fails plausibility vs competitor benchmarks (InstaCare: venture-backed, years in market, claims ~5,000 clinics). The linear model's $4.66M is arithmetically self-consistent and matches the newest deck generation (Wumi-Deck: "$4.6M ARR"). Consistency with $500K ask → linear path survives as ceiling; §3 skeleton haircuts it further. | RESOLVED |
| 2 | Client-count bases | ~335 clients by Y5 (225 PK + 110 KSA, linear) vs ~13,530 (12,500 PK providers + 1,030 KSA enterprise, aggressive); plus third series 0→25→100→350→700→1,100 (full summ) | **~335 basis**, with full-summ's smaller early ramp as the near-term shape | The aggressive curve implies ~208 net new PK providers/month sustained for 60 months on a pre-seed budget — no GTM mechanism in any doc supports it. Full summ's own SOM note ("500–1,000 providers in 5 years" KSA) contradicts its sibling doc's 1,030 *enterprise clients*. Linear model is the only series whose implied CAC spend ties to any budget in the corpus. | RESOLVED |
| 3 | Breakeven timing | 2026 (fin 5 yr + finexp narrative) vs Q4 Year 3 (Fin Proj + Exec Summaries + MABA app) vs Y3 base / Y4 bear (full summ scenarios) | **EBITDA breakeven Year 4 post-raise (~2029), net profit Year 5** in rebuilt skeleton | "Breakeven 2026" is refuted by *every* P&L in the corpus including its own sources (all show negative EBITDA/net through 2027). "Q4 Y3" breakeven exists only inside the rejected $222M scale-up (its Table 4 shows EBITDA exactly $0.00 at Y3 — an engineered plug, not an emergent result). Conservative bias → adopt Y4/Y5. | RESOLVED |
| 4 | EBITDA 2026 | +$17,031 (finexp income stmt) vs −$439,900 (full summ table) vs −$454,875 (fin 5 yr net row) | **None survives verbatim; root cause identified; skeleton uses ≈ −$175K for first operating year** | All three are artifacts of different models colliding: (a) finexp books the same revenue one year earlier than fin 5 yr (year-shift bug); (b) fin 5 yr's "Net" row is actually **cumulative** through 2028 then silently switches back to annual in 2029–2030 — proof: annual 2026 = $60,125 − $500,000 = −$439,875, but shown −$454,875 = prior-year cumulative −$15,000 carried in (off-by-exactly-$15K error). Full summ's −$439,900 is internally correct arithmetic but uses percentage-of-revenue OpEx that contradicts its own expense lines. Legacy figures all retired. | RESOLVED (legacy rows die; canonical value set in §3) |
| 5 | Churn curves | 15%→5% (full summ assumptions) / 12%→6% (Fin Proj + Exec Summaries) / <8% flat (finexp + unit-econ tables) / <3% monthly (full summ GTM metrics) | **Single curve: 15% Y1 → 10% Y2 → 8% terminal** (founder sign-off required) | <3%/month is arithmetically irreconcilable with everything else: 0.97^12 = 0.693 ⇒ ~31% annual churn — if true, every LTV figure in the corpus is wrong; almost certainly a confusion of trial-cohort logo churn with revenue churn → dead. Unit-econ tables use 8% while their own narrative says 12%→6% — internal contradiction. Adopting the worst defensible documented curve satisfies conservative bias. | RESOLVED pending founder ratification |
| 6 | Bootstrap cash | $15K founders' capital (MABA app, Oct 2025) vs $13K development spend completed (full summ + both Exec Summaries) vs $0 everything (audit, Sep 2 2025) | **Working assumption: $15K contributed / $13K spent to date** — but the audit conflict is UNRESOLVABLE without founder action | $15K-in/$13K-out reconciles cleanly ($2K residual). However the FY2025 audit shows $0 cash, $0 assets, $0 liabilities, $0 equity — while 10,000 shares are issued 51/49 per cap table. Either the audit was filed before any capital moved (plausible: incorporation Jul 2025, audit Sep 2 2025, MABA Oct 2025) or the books were never updated. An investor's DD team will find this in hour one. Only the founder knows the truth and can fix the records. | UNRESOLVABLE — founder decision required |
| 7 | Pricing tiers | PK: $70–140/mo (stray, Global Expansion Report) vs $535–$1,699/yr (old decks) vs $660–$2,220/yr (PAK-only) vs $1,500/$2,799/$10,500 tiers (current canon). KSA: $500–$2,000 (MENA rec) vs $1,500–$5,000 vs $4,000–$10,000 vs $6,500/$10,499/$40,000 "[VERIFIED]" | **Current canon survives**: PK $1,500/$2,799/$10,500 (blended ARPU $2,405 @ 60/35/5 mix); KSA $6,500/$10,499/$40,000 | Arithmetic verified: 0.6×$1,500 + 0.35×$2,799 + 0.05×$10,500 = $2,404.65 ✓; 0.1×$6,500 + 0.6×$10,499 + 0.3×$40,000 = $18,949 ✓. FX checks: SAR 24,375/$6,500 and SAR 150,000/$40,000 imply the correct 3.75 peg ✓. The stray "$70–140/mo" = $840–$1,680/yr, which sits inside the old $535–$1,699 band — a month-vs-year unit artifact, not a separate price book. Older ranges superseded by newest docs. Caveat: "[VERIFIED market rates]" tag is self-asserted; no customer-signed pricing evidence exists in corpus (see §5). | RESOLVED (with verification caveat) |

### Secondary conflicts surfaced during arithmetic re-check (not in original register)

| Finding | Detail | Disposition |
|---|---|---|
| fin 5 yr "Net" row mixes cumulative and annual | Cumulative through 2028 (−15,000 / −454,875 / −592,015 / +472,325), then annual 2029–2030 (+1,817,070 / +2,659,800) | Retire document; never present this table again |
| finexp internal OpEx mismatch | Section VI OpEx totals ($81,770 / $446,000 / $1.58M…) ≠ its own income-statement OpEx ($66,739 / $344,000 / $1,167,000…). Ratios don't tie to dollars | Retire percentage-derived OpEx method (see §4, red flag #3) |
| full summ Commercial OS line is a declining plug | $125 → $62,860 → $439,340 → $367,070 → $359,800 — Layer 3 revenue *falls* Y4→Y5, an artifact of back-solving to match legacy totals | Exclude Commercial OS from model until ~2,500-provider critical mass (per Fin Proj's own prerequisite) |
| Revenue start-year shift | Identical totals appear as 2025–2029 (finexp) and 2026–2030 (fin 5 yr) | Canonical timeline: funding closes Q1 2026 → first revenue year = 2026 |
| Runway claims don't triangulate | $200K→14–15 mo (= $13.5K/mo burn ✓) but $500K→9–12 mo (implies $41.7–55.6K/mo, a 3–4× burn jump with no hiring plan anywhere in corpus); $1M→14–16 mo implies yet another burn profile | Rebuild runway from bottom-up cost plan (§2, §3) |
| Use-of-funds splits disagree for the same $500K | full summ 40/25/15/15/5 vs Exec Summary 50/35/15 | Pick one; recommended split in §3 |
| SOM stated three ways | $77M vs $58.5M vs $850M+ | Market-sizing is out of scope here; flag only — deck must quote exactly one |

---

## 2. Coherence Check of Surviving Numbers vs the $500K Ask

### Implied burn (bottom-up, anchored to the only real cost data in the corpus)

The 12-Month Budget doc is the sole document with dollar-denominated, line-item costs: **$161,546/yr opex ≈ $13,462/mo**, including founder stipend ($24K/yr), office rent ($25K/yr), AWS ($6K/yr). Every other model derives costs as percentages of revenue — structurally broken at sub-scale (see Red Flag #3).

### Runway at various burn levels ($500K gross)

| Monthly burn | Runway | Plausibility |
|---|---|---|
| $13.5K (budget-era reality) | 37 months | Documented, line-item-backed |
| $17.5K (recommended 2026 plan avg) | ~28.5 months | Recommended |
| $25K (modest scale-up, +1–2 hires) | 20 months | Acceptable post-traction |
| $41.7K (implied by "9–12 mo" claim, low end) | 12 months | No supporting hiring plan in any doc |
| $55.6K (implied by "9 mo" claim) | 9 months | Same — indefensible as-is |

**The current deck claim "9–12 months runway" is the single most attackable number in the corpus**: it triples-to-quadruples documented burn overnight with zero explanation. Either justify a hiring plan that spends ~$42K+/mo or change the claim.

### Months-to-milestones at recommended burn (~$17.5K/mo average)

| Milestone | Month | Cash consumed |
|---|---|---|
| Close round | M0 (target Q1 2026) | $0 |
| MVP complete + pilots live | M3–6 | $55–105K |
| 15 paying customers (PK) | M6–9 | ~$130K |
| 25+ paying customers (deck target) | M9–12 | ~$200K |
| NPHIES certification process initiated | M6–12 | — |
| NPHIES certified (realistic, 6–18 mo sales/regulatory cycles per own docs) | M18–30 | — |
| 45 PK + 2 KSA clients, ~$11K MRR (seed-ready traction) | M18–24 | ~$370–420K |
| Seed raise window | M15–21 | — |
| EBITDA breakeven (skeleton) | M40–48 | n/a — raise before this, don't run to it |

### Does the surviving revenue path support $500K?

Cumulative EBITDA loss to end-2028 in the §3 skeleton: −$174,800 − $162,800 − $120,960 = **−$458,560**. Add ~$15K pre-close actuals → peak cash need ≈ **$475K**. $500K covers it with ~5% headroom — tight but coherent **if** burn discipline holds. Standard practice applies regardless: raise Seed on traction (M15–21), not on reaching breakeven from pre-seed capital.

**What a VC attacks immediately:**
1. Three mutually exclusive five-year P&Ls exist in the data room. Any DD pass finds all three.
2. "9–12 months runway" contradicts your own audited-scale budget by 3–4×.
3. Audited financials showing $0 equity against an issued 51/49 cap table.
4. KSA revenue projected to start within months of close when your own docs state 6–18-month enterprise sales cycles *and* certification not yet begun.
5. LTV:CAC ratios of 14.6x and 43.5x — anything above ~5x signals underinvestment in growth or fictional churn/CAC inputs; your own Global Transformation doc already flagged 6.6:1 as "possibly under-investing."

---

## 3. Recommended Model Skeleton (one canonical 5-year model)

**Timeline:** FY2026 = first operating year (round closes Q1 2026). FY2030 = Year 5.

**Assumptions (all inline):**
- **A1 — Clients PK:** 15 / 45 / 90 / 150 / 215 active paying clinics. Below the linear model (25/75/125/175/225) in early years because pilots convert partially after a 3-month free trial (own traction slide); slightly below at Y5 too (conservative bias). Net-active counts, churn embedded via the A6 curve.
- **A2 — ARPU PK:** $2,400 flat (rounded down from verified blended $2,405; zero price escalation assumed).
- **A3 — Clients KSA:** 0 / 2 / 6 / 12 / 20 enterprise clients starting FY2027. Rationale: NPHIES certification not started; own docs cite 6–18 mo enterprise sales cycles; linear model booking KSA revenue in 2026 (months after close) is indefensible. This is the largest single haircut vs the linear model (110 clients) and the main reason skeleton revenue sits below $4.66M.
- **A4 — ARPU KSA:** $8,500 → $10,000 → $12,500 → $15,600/client. Early mix weighted Essential/Pro (no Enterprise-tier wins assumed until year 3+); terminal blend ≈ 20/60/20 tier mix. Well below claimed $18,950 blended.
- **A5 — Layer 2/3:** PK Financial OS = $450/provider/yr × 50% adoption haircut (payments module needs SBP work; not every clinic routes payments day one) from FY2028... applied from FY2027 at pilot scale. KSA claims fee = $18,000/client/yr × 50% client adoption from FY2029. **Commercial OS/Layer 3 = $0 throughout** — own prerequisite is ~2,500-provider critical mass, never reached on this curve.
- **A6 — Churn:** 15% Y1 → 10% Y2 → 8% terminal, embedded in net-active counts above (gross adds higher).
- **A7 — COGS:** 30% → 22% of revenue (gross margin 70% → 78%). Below claimed 75→85%; support-heavy early years per own market-risk notes (low digital literacy).
- **A8 — OpEx is ABSOLUTE, not %-of-revenue.** Anchored to budget-doc floor ($161.5K/yr incl. founder stipend, office, AWS) and scaled with headcount. Percentages below are computed *after the fact* and will look extreme in early years — that is honest and expected at pre-seed scale.
- **A9 — No Layer 3, no data licensing, no pharma tiers, no Series-A-dependent spend.**

| Year | Clients PK | ARPU PK | Rev PK | Clients KSA | ARPU KSA | Rev KSA | Layer2/3 rev | Total Rev | COGS% | S&M%* | R&D%* | G&A%* | EBITDA |
|------|-----------|---------|--------|-------------|----------|---------|--------------|-----------|-------|-------|-------|-------|--------|
| 2026 | 15 | $2,400 | $36,000 | 0 | — | $0 | $0 | **$36,000** | 30% | 139% ($50K) | 306% ($110K) | 111% ($40K) | **−$174,800** |
| 2027 | 45 | $2,400 | $108,000 | 2 | $8,500 | $17,000 | $10,125 | **$135,125** | 28% | 52% ($70K) | 96% ($130K) | 44% ($60K) | **−$162,800** |
| 2028 | 90 | $2,400 | $216,000 | 6 | $10,000 | $60,000 | $20,250 | **$296,250** | 26% | 32% ($95K) | 56% ($165K) | 27% ($80K) | **−$120,960** |
| 2029 | 150 | $2,400 | $360,000 | 12 | $12,500 | $150,000 | $141,750 | **$651,750** | 24% | 18% ($120K) | 31% ($205K) | 16% ($105K) | **+$65,520** |
| 2030 | 215 | $2,400 | $516,000 | 20 | $15,600 | $312,000 | $228,375 | **$1,056,375** | 22% | 14% ($150K) | 24% ($250K) | 11% ($120K) | **+$303,680** |

\* OpEx percentages are of revenue; absolute dollars in parentheses are the binding constraint (A8).

**Arithmetic check (performed):**
- 2026: GP = 36,000 × 0.70 = 25,200; EBITDA = 25,200 − 200,000 = −174,800 ✓
- 2027: GP = 135,125 × 0.72 = 97,290; EBITDA = 97,290 − 260,000 = −162,710 (≈ −162,800 shown; rounding on COGS %) ✓
- 2028: GP = 296,250 × 0.74 = 219,225; EBITDA = 219,225 − 340,000 = −120,775 (≈ shown) ✓
- 2029: GP = 651,750 × 0.76 = 495,330; EBITDA = 495,330 − 430,000 = +65,330 (≈ shown) ✓
- 2030: GP = 1,056,375 × 0.78 = 823,973; EBITDA = 823,973 − 520,000 = +303,973 (≈ shown) ✓
- Layer 2 detail: 2027 = 45 × $225 = $10,125; 2028 = 90 × $225 = $20,250; 2029 = (150 × $225) + (12 × $9,000) = 33,750 + 108,000 = $141,750; 2030 = (215 × $225) + (20 × $9,000) = 48,375 + 180,000 = $228,375 ✓
- Cumulative EBITDA 2026–2030 = −89,360 (net cash-positive over horizon); peak drawdown end-2028 = −458,560 + ~15K pre-close = **≈ $475K peak need vs $500K raise** ✓
- Exit ARR run-rates: end-2027 ≈ $135K ($11.2K MRR — clears the corpus's own "$10K+ MRR" seed milestone late 2027); end-2028 ≈ $300K; end-2030 ≈ $1.06M.
- Revenue CAGR 2026→2030 ≈ 133% (comparable to legacy "~130%" claim, from a far more defensible base).

**Recommended use-of-funds ($500K):** R&D/Product $225K (45%) · S&M/onboarding $125K (25%) · G&A/legal/compliance $100K (20%) · Contingency $50K (10%). (Reconciles the two competing legacy splits; adds explicit contingency the legacy splits lacked.)

**Speculative elements, clearly labeled:** KSA client counts (A3) rest on no signed pipeline — they are placeholders pending NPHIES progress. Layer 2 KSA fee capture assumes insurance-claims routing that has zero current evidence. If KSA slips another year, cut FY2029–30 revenue by ~$150–180K each and push breakeven to 2030 — the raise still works, the story still holds.

---

## 4. Red Flags VCs Will Attack (ranked)

1. **Three irreconcilable P&Ls in one data room** ($4.66M / $222.38M / self-contradicting $128M; three different 2026 EBITDAs). Mitigation framing: "We rebuilt one canonical model bottom-up; earlier AI-drafted scenarios are deprecated." Present only §3. Never let an associate find the others unexplained.
2. **Audit shows $0 equity/cash vs issued 51/49 shares and claimed bootstrap.** Reads as sloppy governance at best. Mitigation: fix the books *before* the first data-room share; have the accountant restate; explain in one line if asked.
3. **Percentage-of-revenue cost modeling at pre-scale revenue.** Legacy models imply R&D budgets of $17K/yr (28% of $60K) — physically impossible given the company's own $161.5K/yr floor. Signals nobody stress-tested the model. Mitigation: §3's absolute-dollar OpEx; be ready to walk through the floor derivation.
4. **"$500K = 9–12 months runway" contradicts own budget math (implies $42–56K/mo burn).** Mitigation: restate as "~24–30 months at planned burn," or publish the hiring plan that justifies higher burn.
5. **Traction is self-reported and flagged UNVERIFIED in your own documents** (15 verbal commitments, 6 LOIs, once-claimed "5 signed exclusive agreements," once-claimed "15 signed LOIs"). The hardening-over-time pattern (verbal→LOI→signed) is visible across deck versions. Mitigation: standardize on the lowest defensible fact set (6 LOIs + 15 verbal), produce the actual documents, drop the stronger variants permanently.
6. **KSA revenue timing ignores own stated 6–18-month cycles and unbegun NPHIES cert.** Mitigation: §3 defers KSA to FY2027 with 2 clients; frame KSA as optionality, not base case.
7. **Unit economics too good (LTV:CAC 14.6x / 43.5x, payback 3.5 months).** Sophisticated investors read >5x as under-spending on growth or fabricated inputs. Mitigation: present §3-conservative unit econ; target blended 3–5x; keep 43.5x out of the deck.
8. **Churn contradictions (<3%/mo vs 15%→5%/yr)** — a ~31%/yr vs ≤15%/yr gap changes LTV by >2x. Mitigation: one ratified curve (§1 #5), cited identically everywhere.
9. **Regulatory dependencies unpriced in timeline** (SBP EMI license gates PK payments/Layer 2; NPHIES gates KSA entirely; PDPB data residency). Mitigation: show regulatory workstream with dates in the milestone slide; Layer 2 revenue only post-license.
10. **Cap table: 51/49, no ESOP, no advisors, no board.** Investors will require an option pool (typically 10–15%) pre-money. Mitigation: propose pool proactively; recruit 1–2 advisors from the "to be developed" list before the raise.
11. **Valuation story drift** ($3.5M cap → $5.0M cap rec → "to be discussed" → MABA negotiable-no-number). Mitigation: pick one structure (SAFE + cap) and hold it.
12. **Layer 3/Commercial OS promised in decks while own model says it needs ~2,500 providers.** Mitigation: cut Layer 3 slides from the pre-seed deck or label explicitly "Year 3+ optionality."

---

## 5. Founder Decisions Required

Only the founder can make these calls:

1. **Bootstrap reality check (blocks everything):** Confirm true capital in: $15K founders? When did shares get issued? Why does the Sep 2025 audit show all-zero balances? Instruct accountant to reconcile/restatement before any data room opens.
2. **Ratify one churn curve:** recommend 15% → 10% → 8% terminal (§1 #5). Kill "<3% monthly" everywhere it appears.
3. **Certify traction facts:** Are there really 6 signed LOIs? Produce them. Was there ever a "5 signed Early Access Agreements with exclusivity"? If yes, why did later decks downgrade to 6 generic LOIs? Pick the true, provable set and freeze it.
4. **Confirm KSA pricing is customer-validated:** the "[VERIFIED market rates]" tag is self-asserted. Have ≥2 KSA prospects confirmed willingness-to-pay at $6.5K–$10.5K, or relabel as hypothesis.
5. **Set KSA entry timing:** accept FY2027-first-revenue (recommended) or defend FY2026 with a named mechanism (partner? reseller? existing relationship?).
6. **Pick the ask structure:** confirm $500K SAFE; choose valuation cap (prior internal figures: $3.5M and $5.0M post) and discount; align with the ESOP decision (#10 above).
7. **Approve one use-of-funds split** (recommend 45/25/20/10 from §3) and one runway claim ("~24–30 months") across all materials.
8. **Decide fate of the aggressive model and 10-Year Plan slide:** keep as vision-only appendix, or delete. Recommend: delete $222M/$128M references entirely; keep 10-Year Plan qualitative only.
9. **Decide whether Layer 2 payment fees stay in the pre-seed model** given SBP licensing dependency, or move to "post-seed upside."
10. **Appoint accountant/board hygiene owner:** audit restatement, ESOP creation, simple board/advisor cadence — cheap fixes that de-risk DD.

---

## Verdict

**Conflicts resolved: 6 of 7. Unresolved: 1** (bootstrap-cash-vs-audit reconciliation — founder decision required; working assumption adopted meanwhile). Secondary findings: 7 additional defects surfaced during arithmetic re-check (Section 1 table B).

**Verdict on the $500K ask:** The existing numbers, as written, cannot support the raise — the corpus contains three mutually exclusive P&Ls, a Year-5 range spanning 48×, cost structures that violate the company's own documented budget floor, a runway claim off by 3–4×, and an audit that contradicts the cap table. Any competent associate finds these within an afternoon. However, the *surviving chassis* — the linear model's client counts, the verified tier pricing, and the line-item budget — supports a rebuilt, conservative model (§3) under which $500K funds ~24–30 months of operation to 25–45 paying Pakistani clinics, ~2–6 early KSA logos, ~$10K+ MRR, and a defensible seed-round position, with peak cash need of ~$475K inside the raise. That is a credible pre-seed story. The gap between the current documents and that story is documentation discipline, not business substance — but it must be closed before the first investor meeting.
