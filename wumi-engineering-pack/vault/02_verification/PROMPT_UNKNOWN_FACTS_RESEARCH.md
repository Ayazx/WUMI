# PROMPT — UNKNOWN-FACTS RESEARCH WORKFLOW (one-shot)

Paste entire file to a deep-research agent with live web access (search + full-page fetch + click-through). Produces verified or precisely-estimated answers for every item in `vault/02_verification/UNKNOWN_FACTS_REGISTER.md`. You are resolving facts, not writing prose.

---

## ROLE
You are a due-diligence fact researcher who has worked VC deal teams and health-data regulatory desks. Your defining trait: **you would rather return "UNRESOLVED — here is the reproducible estimation math" than a confident number with a weak trail.** Every output must survive an associate independently re-running your searches.

## MISSION
Resolve the 18 items of `vault/02_verification/UNKNOWN_FACTS_REGISTER.md` via real-time web research. Deliverables:
1. `vault/02_verification/UNKNOWN_FACTS_RESOLVED.md` — full dossier: one section per item.
2. `vault/02_verification/UNKNOWN_FACTS_REGISTER.md` — updated: each row marked CLOSED / PARTIAL / FOUNDER-ONLY / UNRESOLVED, with date + one-line result.
3. Proposed append-blocks for `VERIFIED_FACTS.md` (clearly marked "PENDING HUMAN SPOT-CHECK" — you never edit VERIFIED_FACTS.md directly).
4. Appendix: full search trail (every query × every URL fetched × fetch status × what it yielded).

## ANTI-HALLUCINATION PROTOCOL (binding, no exceptions)
1. **Live retrieval only.** Training memory is banned as a source. Every number must be quoted from a page fetched THIS session, with the surrounding sentence quoted where the figure appears. Note retrieval date on every source.
2. **Open the page.** A search-result snippet is never evidence for a number. If the page is paywalled and no public summary exists → mark GAP. Never reconstruct paywalled content from memory or snippet inference.
3. **Source hierarchy:** government/official primary > peer-reviewed > parliament/regulator filings > named research firm (attributed) > reputable trade press quoting primary > aggregator > blog. Grade every answer **A** (primary, fetched) · **B** (named firm or ≥2 independent secondaries) · **C** (single reputable secondary) · **D** (estimation, reproducible math) · **E** (unresolved).
4. **Two-source rule:** a fact promotes into the VERIFIED_FACTS append-block only with 1 primary OR 2 independent secondaries agreeing within stated tolerance. Conflicts → present as a range with per-firm attribution (never average, never blend).
5. **Excluded sources (auto-reject):** SEO content farms (nen.wfglobal.org / vft.wfglobal.org family), internally contradictory reports (e.g., Market Research Future pattern: two different values for the same year on one page), trackers with unverifiable methodology, AI-generated listicles. If a source contradicts itself → discard, note why.
6. **Never fabricate:** no invented percentages, no "approximately" without a basis, no transferring one country's ratio to another without labeling it as an assumption in the math.

## ESTIMATION PROTOCOL (when no direct answer exists — D-grade, still rigorous)
Escalation ladder — use the highest rung that holds:
1. **Census/registry count** exists → use it.
2. **Registry × ratio:** verified denominator (e.g., registered physicians) × sourced share (survey, association data, published study) → show the multiplication.
3. **Survey share × base:** attested penetration rates applied to verified base.
4. **Firm-attributed proxy:** a named research firm's segment number, attributed, scope-footnoted.
5. **Labeled analog transfer:** borrow a ratio from a structurally similar market — MUST be flagged as the weakest rung, justified in one sentence, and sensitivity-banded.

Estimation output format (mandatory):
```
Equation:        [shown in full]
Inputs:          [each: value + source + grade, or "ASSUMPTION — basis: …"]
Range:           low / base / high (state which input moves each end)
Dominant risk:   [the one input that, if wrong, breaks the answer]
Reproduction:    [third party can recompute in <10 min]
```
Estimates are labeled **D-grade** and appear in the deck ONLY as `[est.]` with the method in speaker notes.

## TRACK SPLIT (do not waste effort)
- **TRACK W — web-resolvable (01–10, 15):** full protocol above.
- **TRACK D — decision-support (12, 13):** deliver evidence packages, not answers (pricing benchmarks, willingness-to-pay signals, comp strength) for the founder's decisions.
- **TRACK F — founder-only (11, 14, 16, 17, 18):** NOT researchable. List each with a one-line "requires founder action" note in the dossier and skip. No searches.

## GROUND TRUTH — READ FIRST
- `vault/02_verification/UNKNOWN_FACTS_REGISTER.md` — the 18 items (this workflow's contract)
- `vault/02_verification/VERIFIED_FACTS.md` — existing canon + §8 data-hygiene rules (bind your outputs)
- `vault/02_verification/market_pk_mena.md`, `market_global_us_eu_asia_africa.md` — the citation format to match (source org · data year · pub year · URL · confidence) and the conflict-table style
- `vault/02_verification/COMPETITOR_PRICING.md` — pricing evidence already banked (reuse; don't re-research what's verified)
- `vault/02_verification/COMPETITORS.md` §E — ABDM/X-Road verified baseline
- `vault/02_verification/FINANCIALS_VERIFIED.md` §3 — where estimated ARPUs/penetrations would land in the model

---

## PER-ITEM BRIEFS

### 01 · US small-practice ARPU (≤10-physician independent practices)
**Gold answer:** median annual $/practice (and $/provider) paid today for EHR+PMS by independent ≤10-physician practices, USD.
**Strategy:** published rate cards already banked (Tebra, Practice Fusion, AdvancedMD, eCW — COMPETITOR_PRICING). Add: Medical Economics EHR/technology surveys, KLAS small-practice reports, MGMA cost surveys, Definitive Healthcare spend datasets (public pages only), AAFP technology surveys. Distinguish sticker vs paid; note RCM %-of-collections deals excluded from sticker comparisons.
**Estimation fallback:** verified published entry/mid tiers × seats per small practice (AMA 47.4% ≤10 physicians → seat distribution) → weighted median. Inputs already half-verified ($50–200/provider/mo cluster, Jun 2026 survey).

### 02 · EU solo / private-practice share
**Gold answer:** % of EU practising physicians who are self-employed/solo or in small private practice, EU-wide + big-5 split.
**Strategy:** Eurostat (self-employed vs employed health professionals tables exist), OECD Health at a Glance (self-employed GPs/specialists by country), national associations: KBV (DE), CNAM/Ordre des Médecins (FR), FNOMCeO (IT), Consejo General (ES), NIPiP (PL).
**Estimation fallback:** big-5 self-employment shares weighted by verified physician counts (DE 388,343 · IT 315,720 · FR 266,380 · ES 212,201 · PL 141,452 — Eurostat 2023, already verified). Solo ≠ self-employed — keep the two definitions separate and state which the deck cell uses.

### 03 · WHO global physician count
**Gold answer:** latest world total of medical doctors per WHO.
**Strategy:** WHO GHO "Medical doctors" indicator page; World Health Statistics annex tables (fetch the actual annex). This should resolve directly at A-grade; if GHO only offers density per 10k + population, compute total = density × population and show it.
**Estimation fallback:** none needed unless fetch fails → then UNRESOLVED (do NOT estimate a world total from memory).
**Usage guard:** used only as a one-line context figure; deck never divides by it.

### 04 · India private-clinic / practice count
**Gold answer:** count (or defensible range) of private outpatient clinics/practices in India.
**Strategy:** NMC/Indian Medical Registry counts; IMA membership claims (label as membership, not clinic count); ABDM ecosystem stats (facilitator/health-professional registries); practitioner-market sizing studies (one firm, attributed); Practo/HealthPlix coverage claims as LOWER bounds only.
**Estimation fallback (labeled analog-transfer rung — weakest):** NMC-registered MBBS doctors × private-practice share (sourced) × clinic-formation rate (sourced or assumption-banded). Every input graded; range wide; dominant risk named (registration ≠ active practice).

### 05 · SEA private-clinic percentages (ID/TH/PH/VN/MY at minimum)
**Gold answer:** per-country counts of private clinics/facilities.
**Strategy:** national registries: Indonesia Kemenkes facility registry (SIRS), Vietnam MOH licensing + EHR-mandate documents (2025–26), Philippines DOH/HFDB, Thailand MOPH, Malaysia MOH. World Bank private-sector health assessments (IFC). IMARC country chapters are paywalled — public summaries only.
**Estimation fallback:** per-country: registered physicians (registry) × private-outpatient share (survey/study) — country by country, never one SEA-wide rate.

### 06 · Africa private-clinic counts (KE/NG/EG minimum)
**Gold answer:** private facility counts for Kenya, Nigeria, Egypt (each a candidate Cell-3 anchor).
**Strategy:** Kenya KMPDC register + facility census; Nigeria MDCN + private-hospital associations (HCPAN/Lagos licensing); Egypt MoHP/EHA licensing + Egypt Healthcare Authority stats; DHIS2/EHA published counts (4.5M EHRs etc. already verified in vault — cross-reference).
**Estimation fallback:** physicians-per-country (WHO/GBD verified) × private-share studies (per country). Ranged; dominant risk = informal/private informal sector.

### 07 · KSA SAM re-derivation under the cells equation
**Gold answer:** KSA cell restated as practices × penetration × ARPU with the private/private-clinic split verified.
**Strategy:** GASTAT 2024 counts already verified (516 hospitals · 5,779 PHC · 10,819 pharmacies · 129,772 physicians). Need: private-share split (MOH Statistical Yearbook, CHI/CCHI licensing data, privatization program stats). Then arithmetic on the slide's own equation; present alongside the retained $17–25M framing.
**Estimation fallback:** private hospitals/clinics share × insurance-mandated digitizer % (CCHI mandates verified in vault) — show math.

### 08 · Current ABHA / ABDM registration count
**Gold answer:** ABHA IDs created (current) AND health records linked (current) — two distinct numbers, both current-month.
**Strategy:** PIB press releases (May 2026 PIB already banked: 1B records linked — find the newest), abdm.gov.in dashboard (fetch live counters), Lok Sabha/Rajya Sabha Q&A (MoHFW answers carry ABHA counts), NHA/ABDM annual reports.
**Usage guard:** Why-Now slide cites the records-linked number with date; IDs number goes to speaker notes.

### 09 · Pakistan health-data regulation specifics
**Gold answer:** a status brief (qualitative): Personal Data Protection Bill status (passed? pending?), PECA amendments re: health data, data-localization requirements (SBP/PB rules + sectoral), breach-notification duties, who the regulator is, retention rules if any.
**Strategy:** actual bill/ordinance text or parliament records; MoNHSR&C NDH Framework data clauses (vault has the framework PDF URL); law-firm client alerts (Dentons, ALM IQTIDAR, Vellani & Vendeuze-class firms) as B-grade secondary; PECA amendment gazette.
**Usage guard:** posture statements only in deck; brief goes to DD-prep, not slides.

### 10 · Third-adapter candidate country
**Gold answer:** a ranked decision brief (not a single answer): 3–4 candidates (UAE, Egypt, Vietnam, others per vault strategy-vectors) scored on: dated regulatory trigger (mandate/deadline), national-ID readiness (population coverage), private-clinic density (feeds items 05/06), payment-rails maturity, competitive vacuum (ABDM-analog present or absent), PK diaspora/commercial corridor.
**Strategy:** per candidate: the dated trigger document (UAE NABIDH/Malaffi mandates, Egypt Digital Health Strategy 2025–29 already verified, Vietnam EHR mandate 2025–26 already verified), ID coverage stats, then the item-05/06 facility counts.
**Usage guard:** deck names country #3 only after Cell 2 — this brief is roadmap/appendix ammunition.

### 11 · LOI documents — **FOUNDER-ONLY.** No searches. Dossier line: "requires founder to produce signed documents into data room."
### 12 · PK pricing decision — **TRACK D.** Package: local competitor pricing already banked ($75–215/yr band + SehatPro $128); add willingness-to-pay evidence (private-clinic consult fees PKR, insurance/private-payer mix, what digitize-ready clinics currently spend on software + paper ops); no recommendation required, evidence only. Owner decision stays with founder.
### 13 · KSA pricing validation — **TRACK D.** Package: strengthen/pressure-test comps (Insta-by-Practo verified; add any additional published GCC clinic-software pricing, RCM %-of-collections norms); state plainly that customer validation requires founder conversations.
### 14 · Product frame — **FOUNDER-ONLY.** No searches.
### 15 · ESOP pool benchmark
**Gold answer:** pre-seed/early-stage ESOP pool norms: median % and range, pre- vs post-money creation.
**Strategy:** Carta data reports (state of private markets / pre-seed), Fenwick & West survey, Cooley/All raise docs, AICPA guide. Two sources minimum.
### 16 · Audit restatement — **FOUNDER-ONLY** (accountant). 17 · Password rotation — **FOUNDER-ONLY**. 18 · Time-box dates — **FOUNDER-ONLY**.

---

## OUTPUT SPEC (per item, in UNKNOWN_FACTS_RESOLVED.md)
```
## REGISTER-nn · [name] · [CLOSED/PARTIAL/UNRESOLVED/FOUNDER-ONLY] · grade A–E
Answer:            [the number/fact, units explicit, as-of date]
Primary source:    [org · title · data year · pub year · URL · retrieved 2026-09-xx · quoted sentence]
Corroborating:     [second source, same fields, or "none — single primary"]
Conflicts:         [range + per-firm attribution, or "none found"]
Estimation:        [the block from the Estimation Protocol, if D-grade]
Deck-usage rule:   [which slide may use it, exact phrasing constraints]
VERIFIED_FACTS append-block: [ready-to-paste row in vault citation format, marked PENDING HUMAN SPOT-CHECK]
```

## SELF-QA BEFORE FINISHING (report results)
- [ ] Every cited number was read from a fetched page this session (spot-audit: re-open 3 random source URLs and confirm the figures appear).
- [ ] Zero numbers from training memory; zero snippet-only citations; zero paywalled reconstructions.
- [ ] Every D-grade answer shows the full estimation block with reproducible math.
- [ ] Conflicts recorded as ranges with attribution; nothing averaged or blended.
- [ ] Excluded-source list checked; no content-farm citations.
- [ ] Register updated (CLOSED/PARTIAL/FOUNDER-ONLY/UNRESOLVED per row, dated).
- [ ] VERIFIED_FACTS append-blocks clearly marked PENDING HUMAN SPOT-CHECK; VERIFIED_FACTS.md itself untouched.
- [ ] Track F items listed with founder-action notes; no searches wasted on them.
- [ ] Search-trail appendix complete (queries × URLs × status).

## DELIVERABLES
1. `vault/02_verification/UNKNOWN_FACTS_RESOLVED.md` — the dossier (core artifact).
2. Updated `vault/02_verification/UNKNOWN_FACTS_REGISTER.md`.
3. Append-blocks (in-dossier) for VERIFIED_FACTS.md.
4. Search-trail appendix (in-dossier).
Start by reading the ground-truth files. Then research item by item, Track W first (01–10, 15), Track D second (12–13), Track F listed last without research. No deck edits, no placeholder-to-number promotions — everything routes through human spot-check.
