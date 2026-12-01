# Critique v3.1 — Third Pass

**Reviewer stance:** brutal senior screening pass (a16z healthtech / YC 2-min filter / Sequoia doctrine / Antler speed round). Prior trajectory 5–6/10 → 7–8/10. At this level, remaining flaws are word-level, order-level, and trust-level. Known-unfixed by design (co-founder name, contact, LOI docs) not re-flagged.

---

## Scores vs prior pass

| Lens              | Prior | Now     | Why the drop                                                                                                                                       |
| ----------------- | ----- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| YC                | 8     | **7**   | Clarity is there; "Live in Pakistan" overclaims a pre-launch product, GTM funnel math is asserted not shown, defensive tone cluster reads as fear. |
| a16z (healthtech) | 8     | **7**   | Model discipline survives scrutiny, but slide 9 contains two one-search credibility kills: the misattributed pricing band and the word "audited."  |
| Sequoia           | 8     | **7**   | Structural doctrine mostly held; Why Now violates their own one-question-one-answer rule with a four-country trend table.                          |
| Antler            | 7     | **6.5** | Speed-round reality: the ask slide must close alone. It wobbles — "(proposed)" cap and an overclaiming runway line.                                |

**Flaw counts:** 2 critical · 4 high · 4 medium · 10 total. Plus ~7 micro-leaks (below).

---

## The Ten Sharpest Remaining Flaws

### 1. Slide 9 — the word "audited" walks investors into your worst room
> "costs anchored to our **audited budget floor** ($161.5K/yr)"

**Why weak:** The $161.5K/yr figure comes from a line-item budget document, not audited financials. Your own verification file flags that the Sep 2025 audit shows $0 equity/cash against an issued 51/49 cap table — a DD landmine. Using "audited" anywhere invites the question "oh, which auditor?" and hands an associate the thread that unravels governance. One word, maximum downside.

**Replacement:**
> costs anchored to our line-item operating floor ($161.5K/yr)

---

### 2. Slide 9 — the pricing anchor names the wrong companies
> "global SME EMR median (~$2,400/provider/yr — **the Tebra / Jane / Cliniko band**)"

**Why weak:** Jane publishes $54/mo (~$648/yr). Cliniko publishes $45/mo (~$540/yr). Both are roughly a quarter of the $2,400 median you're claiming. Any associate who opens two pricing tabs — and healthtech associates open pricing tabs reflexively — sees the deck anchoring to companies that disprove the anchor. The median itself is right (per the pricing research: global entry median ≈ $2,400); the named examples are the cheapest outliers in the sample, not the median carriers.

**Replacement (both facts verified in pricing research):**
> priced at the global small-practice EMR entry median (~$2,400/provider/yr — the tier where Practice Fusion and Tebra publish $199/provider/mo)

---

### 3. Slide 14 — "fully funded path to EBITDA-positive" invites the spreadsheet that kills it
> "covers modeled peak need (~$475K); contingency reserve built into the use-of-funds split — **fully funded path to EBITDA-positive**"

**Why weak:** Peak drawdown is −$475K against $500K — 5% headroom. Any partner runs one sensitivity (burn × 1.2) and watches the claim die on screen. Worse, it contradicts your own financing logic: the canonical model raises seed at M18–21 on traction precisely because you should not run pre-seed capital to breakeven. You're overselling the one number most likely to be stress-tested.

**Replacement:**
> peak modeled need ≈ $475K sits inside the raise · seed targeted M18–21 on traction (~$11K MRR), not on reaching breakeven

---

### 4. Slide 14 — "(proposed)" is indecision printed on the money slide
> "Post-money SAFE · $5.0M cap **(proposed)**"

**Why weak:** Check-writers read qualifiers on terms, not on prose. "(proposed)" signals the founders haven't decided their own cap — in a speed round that's a slow-no. Your verification file marks the cap as an open founder decision with a $5.0M default; the deck should either commit or stay silent, not negotiate with itself in public.

**Replacement:** Once the founder ratifies the default:
> Post-money SAFE · $5.0M cap

Until ratified, delete the cap line entirely and let the comps row do the anchoring. Never print "(proposed)."

---

### 5. Slide 6 — the Why Now is a country table, which is the anti-pattern
> Table: European Union / Saudi Arabia / India / Pakistan rows · "Four governments, four continents…" · "**Pakistan moved first (Apr 2025).**"

**Why weak:** Three problems in one slide. (a) Sequoia's doctrine is one question, one answer — "why hasn't this been built before now?" A four-row geography table makes the reader assemble the argument themselves; your own why-now research explicitly rejected per-country lists. (b) "Nobody has commercialized this layer yet" is contradicted by your own competition matrix, which shows Indian analogs shipping ABDM-linked wallets. (c) "Pakistan moved first" is a false superlative — India's ABDM went live in 2021; one Googler dings it and the slide's credibility leaks everywhere else.

**Replacement paragraph (table moves to appendix):**
> Estonia proved the architecture two decades ago. Between 2022 and 2025, the mandates arrived: EU EHDS (in force Mar 2025, cross-border exchange mandatory 2029), Saudi Vision 2030's unified record, India's ABDM at population scale — and Pakistan's One Patient One ID (Apr 2025), the newest and broadest: every citizen's CNIC doubles as their permanent medical record number. Outside government stacks, no venture product owns the commercial patient-record layer anywhere. **Wumi already runs on those rails.**

---

### 6. Five slides defend against objections nobody raised
> Slide 4: "This isn't a mockup." · Slide 5: "documents behind every claim" / "design constraint, **not slogan**" · Slide 7: "Assumptions stated, **not hidden**" · Slide 12: "labeled, **not presented as bookings**" · Slide 13: "answered by 15 years of shared track record, **not promises**"

**Why weak:** Six negation-framed defenses across the deck. Each one spends scarce headline space answering an imaginary heckler, and the pattern reads as committee-writing-to-survive-review. Confidence states claims; defensiveness previews doubts. The strongest version of each line simply asserts the fact.

**Replacements (paste-ready):**
- Slide 4 headline → **Six of thirteen phases shipped. Security came first.**
- Slide 5 headline → **$13K in. Six phases shipped. Six clinics signed.**
- Slide 5 bullet → Entire build to date: **$13K.** *(delete "not slogan" clause)*
- Slide 7 note → \*Method: doctor-count proxy, labeled per source. *(delete "stated, not hidden")*
- Slide 12 footnote → KSA client counts: placeholders pending NPHIES certification progress. *(delete "labeled, not presented as bookings")*
- Slide 13 → …answered by fifteen years of shared history. *(delete "not promises")*

---

### 7. Slides 3 ↔ 4 — seven role shells vs "9 roles," an internal contradiction
> Slide 3: "SEVEN ROLE SHELLS — one Flutter codebase" · Slide 4: "…86 server functions · **9 roles**"

**Why weak:** An associate reconciles these in thirty seconds and finds the deck disagreeing with itself about basic architecture — on the two slides whose entire job is proving rigor. Whatever the reconciliation (DB service accounts, super-admin splits), the deck shouldn't carry the burden.

**Replacement (slide 4 census line):**
> Full engineering census (321 source files · 99 migrations) available in the data room.

---

### 8. Slide 1 — "Live in Pakistan" overclaims a pre-launch product
> "**Live in Pakistan** · Built for every market mandating patient-held records next"

**Why weak:** Zero paying clinics, pilots not started — the product is built, not deployed. The first sentence of the deck sets a promise the traction slide then quietly walks back ("platform through Phase 5" = live software, no live customers). Partners remember the gap between slide 1 and slide 5 longer than either slide.

**Replacement:**
> **Built in Pakistan** · Built for every market mandating patient-held records next · Raising $500K pre-seed SAFE

---

### 9. Slide 10 — the funnel closes by assertion
> "**6 signed LOIs + 15 verbal commitments** feed the FY26 target of 15 paying clinics." / "15 paying clinics FY26 **from existing pipeline**."

**Why weak:** Pipeline = 21. Target = 15. That's an implied >70% close rate with no mechanism shown — the exact "assert instead of demonstrate" pattern associates are paid to poke. The canonical model already contains the honest answer (gross adds higher, churn embedded, ~half of pilots converting); the slide just doesn't say it.

**Replacement:**
> FY26 target: 15 paying clinics. Pipeline holds 21 (6 signed LOIs + 15 verbal); the model assumes roughly half of guided pilots convert, churn embedded.

---

### 10. Security stats repeat three times and stop differentiating
> Slide 3: "consent built into row-level security (**110 policies**)" · Slide 4: "**748** database security assertions… 110 row-level-security policies" · Slide 11: "**110 policies**, denial wins by default… The **748**-assertion test suite…" — plus "enforced in the database, not the app" appearing near-verbatim on slides 3, 4, and 11.

**Why weak:** By the third repetition the numbers read as one rehearsed talking point rather than measured depth — and they tax the skimmer who has already bought the claim. YC's own design guidance: extra information costs comprehension. State the full evidence once, then reference it in shorthand.

**Placement fix (paste-ready):**
- Slide 3 diagram line → Consent enforced at the database layer *(drop the 110 count here)*
- Slide 4 → keeps 748 / 110 / 26 in full — the one authoritative statement
- Slide 11 heading → **Deny-by-default architecture** ; body references "the 748-assertion suite" once as the regulator-inspectable artifact, drops the second 110

---

## Micro-Leak Scan Results

| Location | Quote | Read | Rewrite |
|---|---|---|---|
| Slide 7 | "We sized **honestly** so the plan fits inside the market." | Self-praised virtue — honest things are shown, not claimed | "Our 5-year plan needs ~$1.06M ARR — under 2% of Pakistani SAM." |
| Slide 13 | "Cofounder conflict contributes to ~65% of failed startup teams" | Only uncited number in a deck where everything carries a footnote; reads as pre-justifying the 51/49 split | Cut the stat. "Teams split over trust. We've had fifteen years to build it." |
| Slide 13 | "Built scalable systems and AI infrastructure" | Résumé fog — no institution, no artifact, unverifiable | Delete clause; keep "Designed and leads all engineering — the security-first platform is his architecture." |
| Slide 13 | "Built MCORP **from zero industry experience**" | Odd brag structure; foregrounds inexperience | "Founded MCORP outside his field and made it profitable on government contracts." |
| Slide 8 vs 15 | Flywheel sentence repeated near-verbatim on both slides | Template-y bookend | Vary slide 15: "Each clinic added deepens the record; each record recruits the next clinic." |
| Slide 3 vs 10 | "Urdu-ready" vs "Urdu-first onboarding" | Small inconsistency; pick one register | Standardize on "Urdu-first." |
| Slide 5 | "SMS gateway account: next procurement step for OTP flows" | Procurement intent presented as traction; dilutes the column | Delete the bullet. |
| Slide 2 | "vs ~15% globally" | Unverified comparator (WHO puts global OOP nearer ~18%) sitting beside two sourced figures | "vs a fraction of OECD levels" or add the WHO GHED citation. |
| Gap carried from last pass | No product screenshots (Antler element 7) | Still the largest unforced gap — the app exists; two screenshots beat any diagram | Capture patient timeline + clinician encounter screens before next send-out. |

---

## Ask-Slide Alone Test

**Would I wire $500K reading only slide 14? Not as written — one editing session away from yes.**

What works alone: the number, the runway claim, use-of-funds with contingency, dated milestone chain, comparable rounds. That's 80% of a closable ask.

What breaks it:
1. **"(proposed)" cap** — the founder hasn't decided his own terms; the reader feels it (Flaw 4).
2. **"Fully funded path to EBITDA-positive"** — a 5%-headroom claim dressed as a guarantee; the sensitivity math refutes it in one row (Flaw 3).
3. **Missing momentum strip** — the slide never reminds the check-writer what already exists: $13K spent, six phases shipped, six signed LOIs. Ask slides convert on "this is already happening; you're joining it."
4. **Missing gate cross-reference** — the M9–12 checkpoint (25 paying clinics ≈ $200K consumed) lives on slide 10; it belongs on the ask as the dated tripwire that de-risks the wire.

Add one line above use of funds: *"Where we stand: $13K spent · 6/13 phases shipped · 6 signed LOIs · gate at M9–12: 25 paying clinics."* With Flaws 3–4 fixed and that line added, the slide closes alone.

---

## Final Word

The architecture of this deck now outruns its prose: structure, sourcing, and model discipline are pre-seed top-decile, but slide 9 still contains the two fastest due-diligence kills in the document — a misused "audited" and pricing anchors that disprove themselves. The defensive voice is the last systemic tell; five slides answer objections no partner has raised yet, and that posture reads weaker than any individual claim it protects. Fix slide 9, commit the cap, replace defense with assertion — the difference between this and a clear fundable deck is roughly forty edited words.
