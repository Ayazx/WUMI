# VC Review v3 — Re-Review

Re-reviewed 2026-08-25 against `VC_REVIEW_MASTER.md` (prior fix list), `VERIFIED_FACTS.md`, and detail files (`market_pk_mena.md`, `REJECTION_PATTERNS.md`). Founder-dependent placeholder items ([Co-founder name], [founder@wumihealth.com]) are tracked separately and not re-scored as new defects.

---

## Verdict + Scores (vs prior)

**Verdict: ADVANCE-WITH-EDITS (narrow).** The surgical-edit day happened. All five CRITICAL fixes landed; all nine HIGH fixes landed or are pending only founder-supplied dates/numbers; three of four MED fixes landed fully. The deck's failure mode has changed entirely: v2 died on substance (missing slides, overclaims, process leakage); v3's remaining issues are fill-in-the-blank items and two copy-level corrections. Nothing structural remains.

| Persona | v2 | v3 | Delta |
|---|---|---|---|
| YC 2-min filter | 5/10 | **8/10** | +3 |
| a16z healthtech | 5/10 | **8/10** | +3 |
| Sequoia structuralist | 6/10 | **8/10** | +2 |
| Antler operator | 6/10 | **7/10** | +1 |

Why not higher: YC still has zero product screenshots (the architecture SVG is the permitted substitute and earns most of the credit back, but one real UI frame would close it). a16z drops its last point on the ask-slide arithmetic error and the untraced PKR figure sitting inside an otherwise excellent regulatory posture. Sequoia is near-canonical now; team at slide 13 follows my own fix-list order even though the persona note wanted team earlier — the founders followed the fix list, which was the right call to make against a spec. Antler stays at 7 because the ask machine is coherent but the deck still self-describes its books as "clean"/"audited" while `VERIFIED_FACTS.md` §7.1 lists that reconciliation as open — the exact self-inflicted-wound pattern flagged in v2, resurfaced in new wording.

---

## Fix Application Audit

| Prior fix # | Status | Notes |
|---|---|---|
| 1 — Name the co-founder (CRIT) | **PENDING** | `[Co-founder name], MD` still bracketed. Tracked as founder-dependent; publication venues/count and MCORP bio line already inserted around it. Blocks send until filled. |
| 2 — Regulatory & Privacy slide (CRIT) | **Applied** | Slide 11 matches Rewrite 4 nearly verbatim: lane, database-enforced consent (110 RLS policies, denial-wins default, immutable audit, keys-in-vault — correct BUILD_FACTS constraint language), licensing gates ("no revenue line depends on a license we don't hold"), evidence roadmap extended with the CISO-inspectable-test-suite line. Strong slide. |
| 3 — Stat collision on Problem (CRIT) | **Applied** | Both denominators labeled inline ("51.9% of *total* / 89% of *private*") with footnote attribution; verified against `market_pk_mena.md` rows for PBS NHA 2021-22 and Ministry of NHSR&C/WHO 2022. Collision resolved, trace intact. |
| 4 — GTM slide (CRIT) | **Applied** | Slide 10 = Rewrite 5: channel funnel (visits→LOI→3-mo pilot→paid), MD-led motion, why-clinics-pay, M9–12 checkpoint (25 clinics / ~$200K) consistent with $17.5K/mo burn and FY26=15 in financials. Density fine at four cards. |
| 5 — Why Now CNIC overclaim (CRIT) | **Applied** | Rewrite 3 verbatim: identity-anchored + consent-governed + interoperable-by-law; Status column compressed to dates ("Mar 2029 · 2030 target · Live · Apr 2025"). False EHDS-requires-CNIC claim gone. |
| 6 — Internal-process leakage purge (HIGH) | **Applied** | All six named leaks gone: no AI-draft narration, no "audit guidance", no repo paths, no "engineering briefing", no "Honest milestones" headline, no self-verifying footer. `.src` lines now carry named external citations only. Residual "canonical financial model" phrasing (slides 10–12) is borderline internal vocabulary but appeared in my own prescribed rewrites — acceptable. |
| 7 — PKR 24M loophole brag (HIGH) | **Partial** | Wording fixed exactly as prescribed ("structured a position ahead of a duty change… reading where regulation lands before it does"). But the ~PKR 24M figure was retained and traces only to legacy `01_claims/*` corpora — not to any `02_verification` file. Violates hygiene rule #5. Keep the sentence, drop the number, unless a document exists for the data room. |
| 8 — Audit-restatement line deleted (HIGH) | **Applied** | Line gone from team slide. But see New Issue N2: replaced by "clean"/"audited" book language re-treading the same tripwire. |
| 9 — Traction time-boxing (HIGH) | **Partial** | Structure improved (Built/Pipeline columns; NADRA Nishan framed as application submitted; SMS gateway framed as procurement step). But zero elapsed-time framing: no "[n] months since start", no LOI accumulation window, no dated unlocks ("approval filed [date]", "gateway contracted by [date]"). Needs founder-supplied dates — same dependency class as fix #1. |
| 10 — State the SAFE cap (HIGH) | **Applied** | "$500K post-money SAFE · $5.0M cap (proposed)" — inside the derived $4–6M band, ratification still an open founder decision per §7.5 but the number now leads. |
| 11 — Broken EBITDA bars (HIGH) | **Applied** | Bars deleted; replaced with single annotated cumulative-cash statement exactly as specified (trough ≈ −$475K end-2028 → +$304K FY30). No contradiction with table. |
| 12 — Slide order (HIGH) | **Applied** | Delivered order matches the prescribed sequence exactly: Title → Problem → Solution(+SVG) → Build proof → Traction → Why Now → Market BU → Competition → Business Model → GTM → Regulatory → Financials → Team → Ask → Close → Appendix(16). See order assessment below. |
| 13 — Top-down demoted to appendix (HIGH) | **Applied** | Appendix slide 16 carries the range-disciplined top-down table verbatim; one context line moved onto slide 7 ("global EMR $32–36B @ 5–6%; PK $779M→~$1.4B") exactly as prescribed. Range-not-blend discipline preserved. |
| 14 — Six-stat wall compressed (MED) | **Applied** | Three stat cards as specified; engineering census demoted from stat row to one prose line pointing at the data room. Density solved; screenshot still absent (see #17). |
| 15 — "$475K beside $500K" rewording (MED) | **Applied** | Copy implemented verbatim as I wrote it — and my own copy contains an arithmetic error; see New Issue N1. Founders executed faithfully; fault is mine. |
| 16 — Team-card process-speak (MED) | **Applied** | "Met in person"/"#3 startup-killer" gone; replacement card matches Rewrite spec incl. the ~65% cofounder-conflict figure, which traces to `REJECTION_PATTERNS.md` (Wasserman). |
| 17 — Product imagery (MED) | **Applied** | Architecture SVG added to Solution: role-shell layer → clinical core (RLS/audit/encryption/CNIC-QR) → three product surfaces. This is the explicitly permitted substitute given UI not presentable. One real screenshot remains the upgrade path before seed. |
| 18 — Title subtitle (MED) | **Applied** | Rewrite 1 verbatim: two sentences, concrete example embedded, beachhead in headline zone, raise line separated. |

**Tally: 14 applied · 2 partial (#7, #9 — both pending founder-supplied facts) · 1 pending (#1, tracked) · 1 applied-with-error (#15, error originated in my own rewrite).**

---

## New Issues (if any)

| Severity | Slide | Problem | Fix |
|---|---|---|---|
| MED | 14 (Ask) | Arithmetic error in the cap-explainer line: "$500K = modeled peak need ($475K) + contingency reserve ($50K)" sums to $525K, not $500K. A diligence-minded associate will do this math in their head. Error originated in my v2 Rewrite, applied verbatim by founders — correcting my own copy here. | Replace with: "$500K = modeled peak need (~$475K incl. contingency buffer) — fully funded path to EBITDA-positive." Or keep both numbers and change the operator: "$500K covers modeled peak need ($475K) plus headroom." Pick one; never show numbers that don't sum. |
| MED | 13, 9 (Team, Business Model) | Book-status overclaim resurged: team `.src` says "Cap table: … clean"; business-model card says "our audited budget floor." `VERIFIED_FACTS.md` §7.1 lists audit-vs-cap-table reconciliation as OPEN. "Clean" and "audited" are checkable claims that fail the moment an associate opens the data room pre-fix. | Drop both words: "Cap table: 51/49 founder split · ESOP pool proposed 10–13% pre-money"; "costs anchored to our line-item budget floor ($161.5K/yr)." Reintroduce "clean"/"audited" only after §7.1 closes. |
| MED | 13 (Team) | ~PKR 24M retained without trace — hygiene rule #5 violation (only appears in legacy `01_claims/` files). Also duplicated risk with N2: a specific profit number invites "show me the document" at exactly the regulatory-skill moment. | Either produce a supporting doc into the data room, or soften to "seven-figure PKR profit in under a year" / drop the figure entirely. Sentence structure already survives without the number. |
| LOW | 5 (Traction) | "SMS gateway account: next procurement step" still static-state framing, not the dated unlock fix #9 specified. | "Gateway contracted by [month]" once procurement date exists. Founder-dependent date. |
| LOW | 8 (Competition) | "34 companies profiled with funding verification" reads faintly internal (diligence-process narration). | "34 competitors analyzed · funding figures verified against public disclosures" — external-facing phrasing. |
| LOW | 13 (Team) | MCORP, real-estate-brokerage-funded-MBBS, and publication-count bio facts appear nowhere in verification files. Almost certainly true founder facts, but they are exactly what associates will verify first. | Collect evidence (publication DOIs, company registry extract, brokerage records if shareable) into data-room bio tab before send. Not a deck edit. |

Count: **0 CRITICAL · 3 MED · 3 LOW.**

---

## Slide Order Assessment

The new order is better, and measurably so for the 2-minute read:

- **Build proof at 4, traction at 5** — the two strongest facts now land inside the first ~75 seconds, matching DocSend's early-dropoff curve. In v2 traction peaked at second ~95.
- **Why Now → Market BU → Competition** forms one continuous thesis arc (mandate → sized market → uncontested position); the flywheel argument now lives on Competition where the moat question gets asked, not as closing-slide poetry.
- **GTM directly answers Business Model's implied question** ("who pays" → "how you reach them"), and **Regulatory before Financials** means the FY27 KSA revenue line arrives pre-defended.
- **Appendix placement of top-down ranges** removed the scope-quibble bait from the main read without losing the range discipline.

One deliberate tradeoff to acknowledge, not reverse: Team sits at 13 of 15. My own persona note wanted team earlier while my fix list placed it post-financials; the founders correctly followed the fix list, and the Antler-grade team content (placeholder aside) is strong enough that late placement reads as confidence rather than burial. If anything changes before seed, move Team before Financials then — not now.

---

## Remaining Founder-Dependent Items

1. **Co-founder name + one-line credentials** (fix #1) — `[Co-founder name], MD` on slide 13. Blocks any send.
2. **Contact address** — `[founder@wumihealth.com]` on Close slide. Same fill-in class.
3. **Time-boxing dates** (fix #9 residual) — months-since-start, LOI accumulation window, NADRA approval filed-date, SMS gateway contracted-by date.
4. **SAFE cap ratification** (§7.5) — $5.0M shown as "(proposed)"; label disappears once ratified.
5. **Churn-curve certification** (§7.2) and **traction-set certification** (§7.3) remain open decisions underlying slides 9 and 5 respectively.
6. **Books reconciliation** (§7.1) — prerequisite for reintroducing "clean," and for opening any data room.
## Final Word

The founders did the work: every substantive criticism was met with a real fix, the two missing slides are the best in the deck, and not one "What NOT To Change" asset was damaged in the edit. What remains is a co-founder's name, four dates, two words ("clean," "audited"), and one line of my own arithmetic — none of it structural. Fill the blanks, fix the sum, drop the untraced PKR number, and this goes out.

