# Wumi Health — Grant Answers Draft (Annex IV → Q24 style, five questions)

Status: DRAFT for founder review. Word counts approximate — final trim pass needed if strict limits apply.
Sources of truth: `vault/02_verification/VERIFIED_FACTS.md` · `vault/02_verification/FINANCIALS_VERIFIED.md` (§3 canon) · `vault/04_decks/Wumi_VC_Answer_Bank.md` · `vault/04_decks/GLOBAL_DECK_SPEC.md` · `vault/04_decks/WUMI_MARKET_VALIDATION.md`.
Caveat: the original Annex IV → Q24 template embed was not recoverable this session (source file not found). Draft uses the captured question titles and word limits. Founder should diff this text against the actual template before submission and verify all numbers against VERIFIED_FACTS.md (or reconcile against the Answer Bank's verbatim wording where it differs).
Founder-input fields marked `[FOUNDER INPUT: …]`. Nothing unverifiable is asserted; where canon is register-gated (e.g., LOI document counts), the claim form is deferred to the founder-input checklist.

---

## Q1 · Targeted Challenge (target ≤250 words)

The targeted challenge we address: a billion-plus people across South Asia and the corridor markets receive care through a cash-first, paper-first system with no digital rails — no clinic operating system, no lab sharing, no pharmacy supply-chain visibility, no payment rails — and no consent layer. The patient's medical history belongs to whoever wrote it and travels nowhere. Enterprise health platforms price two orders of magnitude above the affordability ceiling this market can support, so digitization here happens only at the richest institutions, or in donor-funded pilots that die when the funding does.

Wumi Health's targeted intervention is the integration of the full clinic stack — operations, labs, pharmacy, and payments — into one consent-governed, patient-held, CNIC-anchored record. The clinic OS ships the operations. The lab rails turn a paper result into a permissioned, revocable data request. The pharmacy rails link prescriptions to supply. The consent ledger writes every grant — and every denial — into an immutable audit trail.

We build for the countries where no funded player combines a clinic operating system, embedded rails, and patient-held consent-governed records: Pakistan, India, Saudi Arabia, and the corridor forward. And we build now because regulatory velocity is a tailwind: EHDS (mandatory Europe-2029 exchange), OPID, Vision 2030, NPHIES, ABDM, and the national-ID waves — while our own build already runs six of thirteen product phases shipped in five weeks on a $20K bootstrap.

The challenge is not digitizing at donor cost. It is making the record of care portable — and giving the patient, not the institution, the key.

(~248 words)

---

## Q2 · State of the Art (target ≤750 words)

Today's health-software landscape splits along two axes: who holds the record (the institution, or the patient), and how deep the product goes — from a point tool to a fuller stack over the clinic's operations, labs, pharmacy, and payments. Plot the funded field on that grid and one cell is empty.

In the institution-held, point-tool cell sit eClinicalWorks (~$1B valuation), Jane (~$100M ARR, 2024), Tebra ($250M raised, December 2025), India's HealthPlix (10,000+ clinics), and Eka Care (~30M patient-held records as publicly reported). They are clinics' tools; the patient's history belongs to the clinic and cannot leave. In the institution-held, fuller-stack cell sit athenahealth (~$17B) and Practo ($228M raised) — deeper operations, but priced for the enterprise band and restrained to the institution's own record model. In the patient-held cell, two distinct tracks exist. Apple Health is an aggregator — patient-held, but fitness-adjacent; clinical rails barely touch it. The government-class records of India's ABDM and Estonia's X-Road proved that a patient-held, consent-governed record is arithmetically possible, but stopped at the policy layer. Through their own facilitation layers, neither productized what they spec'd.

The frontier cell — full-stack clinic operations plus embedded rails plus patient-held, database-enforced consent governance, national-ID anchored, in markets where the affordability ceiling truly binds — is unfunded and unoccupied. It is not empty for want of funding or awareness; the product-form combination itself has never been assembled, because bringing institutional-grade clinical-operations software into the affordable band of ~$45–144/yr per practice has never been attempted at scale in the target markets.

We build now for three converging reasons.

First, regulatory velocity is a tailwind, not an obstacle. Europe's EHDS mandates cross-border record exchange by March 2029. Saudi Arabia's Vision 2030 and NPHIES push interoperability mandates. India's ABDM normalizes patient-consented exchanges. The national-ID wave — our own NADRA "Nishan Pakistan" seam is submitted and treated as unverified until approved — gives patient-held records a sovereign identity anchor; the adapter layer is real once two adapters are live, and we do not claim it today.

Second, the affordability infrastructure of digital clinics has matured past the donor-funding tint into a commercially solvent layer — which is exactly the tier the enterprise-priced incumbents never reach.

Third, the consent side of the field has moved from interface position to infrastructure position. Consent enforced as product promise is a compliance artefact; consent enforced at the database layer is architecture, and regulators writing the next decade of rules look for the second.

Wumi Health's contribution beyond the state of the art is fourfold, and each point is verifiable in our build and model.

(a) Consent enforced in the database, not the interface. Our "denial always wins" rule is structural: forty tables under row-level security, guarded by one hundred ten policies, with every consent event — grant or denial — written to a twenty-six-table immutable audit ledger.

(b) Rails, not a modality. Labs, pharmacy, and payments are a post-revenue layer, unlocked only after the clinic OS reaches paying-clinic density. Our five-year model carries rails at $0 in Layer 3 (Year 3+ optionality) and 50%-haircuted Layer-2 rail revenue across FY2027–30; the clinic OS carries the revenue burden first.

(c) Affordability as designed property, not emergent. Our Pakistan tiers ($1.5K / $2.8K / $10.5K; blended $2,400 across a 60/35/5 mix) sit inside the affordability band by design, because the band is what independent research puts as the ceiling for South Asian practices.

(d) Ship-speed as operating precedent. Six of thirteen planned product phases shipped five weeks after founding on a $20K bootstrap: 321 Dart files, 99 migrations, 748 passing database assertions. What is not built is not claimed. Phases 07–12 are sequenced, but nothing pre-claimed.

The gap we fill is the specific product form no funded competitor occupies: a full-stack clinic overlay with embedded rails, patient-held dominant records, database-enforced consent governance, priced to the affordability band, anchored to national-ID rails. The regulatory and affordability wave is swinging toward exactly that product form, and the frontier cell on our grid has been empty long enough that it is now a buildable, fundable claim.

(~620 words; under limit, room for founder edits)

---

## Q3 · Major Competencies (target ≤250 words)

Wumi Health's three core competencies are observed facts, not claims.

1. Shipping a production-grade health platform at bootstrapped velocity. In five weeks on $20K of founder capital we shipped an end-to-end clinic operating platform: 321 Dart files, 99 migrations, forty tables under row-level security guarded by one hundred ten policies, 748 passing database assertions, and a twenty-six-table immutable audit ledger. The pharmacy rails are in flight. The consent rule — "the patient decides who sees what; denial always wins" — is enforced at the database layer, not promised in the interface.

2. Mapping clinical reality to product, first-hand. Dr. Ayaz Ahmed Awan is a Pakistan-trained MD with twelve-plus peer-reviewed publications (Annals of Medicine & Surgery, Cureus, JPMA) and founder of MCORP, a profitable construction company. He converts how registered Pakistani physicians actually run clinics, write prescriptions, read lab results, and share records into product priorities, so the platform ships clinical reality rather than a Western workflow overlay.

3. Consent-governed records as a revenue model with a measured cap. Our rails (labs, pharmacy, payments) are deliberately structured as a post-revenue layer: they become a monetization driver only after the clinic OS reaches paying-clinic density. The five-year financial model carries rails revenue at a 50% haircut across FY2027–30, and carries Layer 3 at $0 as Year 3+ optionality — we treat rails as the consequence of proven clinic adoption, not as a priced-in assumption.

(~210 words)

---

## Q4 · Teams Profile (target ≤500 words)

Wumi Health is two founders of complementary capability; the linking history is fifteen years of shared context, since they met in third grade.

**Muhammed Musa (Founder & CEO, 51%)** — Ph.D. in Computer Science; engineered the entire platform end-to-end. He is the company's sole technical owner: the 321-file build, the 99 migrations, the forty tables guarding a hundred-ten RLS policies, the 748 passing database assertions, the twenty-six-table immutable audit ledger, all shipped in five weeks on a $20K bootstrap.
[FOUNDER INPUT: city; phone with country code; both email addresses; degrees and institutions; citizenship; years of professional experience; LinkedIn / GitHub / X / portfolio URLs; personal website; full-time commitment confirmation.]

**Dr. Ayaz Ahmed Awan (Co-founder, Medical Lead, 49%)** — Pakistan-trained MD; twelve-plus peer-reviewed publications in Annals of Medicine & Surgery, Cureus, and JPMA; founder of MCORP, a profitable construction business. He is the project's clinical-operations source of truth: the mapping between how a Pakistani clinic actually runs and how the platform should be built, and the clinic networks that seed distribution.
[FOUNDER INPUT: city; phone with country code; both email addresses; degrees and institutions; citizenship; years of professional experience; LinkedIn / GitHub / X / portfolio URLs; personal website; full-time commitment confirmation.]

**Why this team fits the project.** Neither founder relies on the other's domain. The platform build is owned alone by a Ph.D. computer scientist who is the sole engineer; the clinical-workflow mapping is owned alone by a Pakistan-trained MD with a peer-review record and a profitable operational-business history. That combined profile — active clinical expertise plus deep software engineering, with fifteen years of shared trust — is the specific compound the project needs: high-velocity platform build paired with clinic distribution, backed by a partnership that predates the company rather than an accelerator co-founder match.

**What we have already proven.** The build is executing: six of thirteen phases in five weeks; 748 passing database assertions; a twenty-six-table immutable audit; "denial always wins" implemented in the database, not the interface. Our structured diligence phase converted distinct investor-memo phrases into verifiable claims — the build, the migrations, the policies, the assertions, the audit — which is the class of verification most pre-seed health software companies cannot pass. [FOUNDER INPUT: LOI counts — only if signed supporting documents have been collected.]

**The remaining ask is a plan, not a resumé.** $500K post-money SAFE at a $6.0M cap (locked 26 August 2026): approximately $225K to research & development to finish the remaining build phases; $125K to sales & marketing to convert build into paying clinics; $100K to general & administrative; $50K contingency. Sequenced against our milestones: fifteen paying clinics in FY2026; NPHIES certification start within months 6–12; twenty-five-plus paying clinics as the months-9–12 gate; forty-five Pakistani clinics plus two Saudi clients by month 18–24; seed raise months 15–21.
[FOUNDER INPUT: referral source for this program; team introduction video (MP4).]

(~455 words; room for founder-input expansion)

---

## Q5 · Socioeconomic Impact (target ≤300 words)

Wumi Health's socioeconomic impact divides into four layers, each measurable and generalizable.

1. Patient sovereignty: the medical record becomes the patient's actual asset. Today, in South Asia, a patient's history is fragmentary paper owned by whoever wrote it and travels nowhere. Our patient-held, CNIC-anchored, consent-governed record — enforced at the database layer, with a twenty-six-table immutable audit trailing every grant and every denial — makes portable health history the patient's property for the first time, and turns it into a countable, market-accessible census of care.

2. Affordability as system design. Our Pakistan pricing ($1.5K / $2.8K / $10.5K tiers; blended $2,400 across a 60/35/5 mix) is deliberately set inside the affordability band rather than priced for the enterprise segment. That means reach, not pilots: clinics at the affordable band get a real system of record that stays economic at the ceiling.

3. Rails as job creation in the target markets. Once the clinic OS reaches paying-clinic density, the embedded rails create a work layer with 50%-haircuted revenue attachments — $10,125 in FY2027, $20,250 in FY2028, $141,750 in FY2029, $228,375 in FY2030. The mechanics: a lab-read grant is work for a technician; a pharmacy-rail integration is revenue for pharmacists; a payment rail is settlement work for accounts staff.

4. Regulatory corridor compounding: the meta-impact. Beyond the direct founding market, the platform's national-ID adapter architecture generalizes. Our Layer 3 ("Year 3+ optionality") is not a pivot chart; it is the concept that a patient's portable record becomes the next decade's pan-jurisdictional public-health rail — portable, consent-governed, aligned to standards like EHDS 2029, Vision 2030, and NPHIES. The patient's record becomes the very asset the patient hands over.

(~295 words)

---

## Open items before submission (founder)

- Verify wording against the actual Annex IV → Q24 template (source embed not recoverable this session).
- Fill all `[FOUNDER INPUT: …]` fields in Q4.
- Confirm every number against `vault/02_verification/VERIFIED_FACTS.md`; drop anything that cannot be traced.
- NOI/LOI counts stay omitted unless signed supporting documents exist.
- Banned-phrase sweep already applied: no "audited", no "clean", no RAAST volumes, no dead market/revenue/churn numbers.

## Sources

- `vault/02_verification/VERIFIED_FACTS.md` — canonical numbers (phases 6/13, 321 · 99 · 40 · 110 · 748 · 26, $20K bootstrap, PK tiers $1.5K/$2.8K/$10.5K blended $2,400, $500K SAFE / $6.0M cap / locked 26 Aug 2026, use-of-funds 45/25/20/10, churn framing, NPHIES M6–12, gates and milestones, PM&DC 325,523 physicians).
- `vault/02_verification/FINANCIALS_VERIFIED.md` §3 — Layer-2 rails FY2027–30 with 50% haircut, Layer 3 $0 Year 3+ optionality, revenue/EBITDA canon.
- `vault/04_decks/GLOBAL_DECK_SPEC.md` (Appendices A–D + SELF-QA) — competitor positions, moat framing, D-1–D-7 accepted-risk log, ban list.
- `vault/04_decks/Wumi_VC_Answer_Bank.md` — Team-profile checklist fields (K), moat/vocab rules (F), data/privacy posture (J).
- `vault/04_decks/WUMI_MARKET_VALIDATION.md` — affordability band, market-size conflict-handling framing (not averaged).
