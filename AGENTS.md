# WUMI Project Memory — Investor Materials Program

## MANDATORY MEMORY PROTOCOL (every agent, every session, this directory)

1. **READ FIRST, before any work, in this order:**
   - `MEMORY.md` — durable project memory (facts, taste, infrastructure)
   - `SESSION_STATE.md` — what's in flight right now + resume checklists
   - `LOGS.md` — recent task history (skim latest entries)
2. **AFTER completing ANY task (non-negotiable):**
   - Update `SESSION_STATE.md` (mark done, move next steps up)
   - Append an entry to `LOGS.md` (date · task · result · commits)
   - Amend `MEMORY.md` only if durable facts/lessons changed
3. Working inside `wumi-health-launchpad/`? Its `docs/SESSION_STATE.md` holds
   website-deep state — read it too, and keep it in sync when you update root state.
4. Never fabricate: numbers must trace to `vault/02_verification/VERIFIED_FACTS.md`
   or `wumi-health-launchpad/docs/BUILD_FACTS.md`.
5. **UI, Brand, Motion & Cross-Platform Parity Constitution:** Every change to
   `wumi-health-launchpad/` (`wumihealth.com`), `wumi-platform/apps/hospital-web/`
   (`app.wumihealth.com`), `wumi-health/` (Flutter), or `vault/04_decks/` MUST obey
   `wumi-engineering-docs/02-engineering-constitution/07-UI-UX-BRAND-MOTION-AND-PARITY-RULES.md`.

---

## What this project is
Pitch-deck program for **Wumi Health** (Pakistan-origin digital health: clinic OS + patient-held consent-governed CNIC-anchored records + labs/pharmacy rails). $500K pre-seed SAFE, **$6.0M post cap** (locked 2026-08-26). All work in `vault/` (Obsidian vault — open this folder in Obsidian).
Also home of the **website** `wumi-health-launchpad/` (wumihealth.com, Vercel, React+Tailwind+shadcn).

## Current state (2026-08-26)
- **5 decks final** at `vault/04_decks/`: master + pk + mena + us-eu + africa-seasia (16pp each, HTML + PDF). Edit HTML → re-export via headless Chrome print-to-pdf.
- Deck review history: VC-reviewer pass 1 (5-6/10) → pass 2 (8/8/8/7) → brutal critique pass 3 (7/7/7/6.5, `vault/03_research/CRITIQUE_V3_1.md`) → all 26 fixes applied. Antler/50-deck gap analysis applied (`GAP_ANALYSIS_ANTLER_50DECKS.md`).
- **Single source of truth for every claim: `vault/02_verification/VERIFIED_FACTS.md`** — no number enters a deck without tracing there. Dead numbers (never resurrect): $275M PK SOM, $222M/$128M Y5 revenue, "breakeven 2026", 9–12mo runway, LTV:CAC 14.6x/43.5x, "<3%/mo churn".
- Canonical financial model: `FINANCIALS_VERIFIED.md` §3 ($36K→$1.06M rev, peak need ~$475K, EBITDA+ FY29, churn 15→10→8, KSA revenue FY27+).

## Founders (confirmed)
- **Muhammed Musa** — Founder & CEO, Ph.D. CS, all engineering. 51%.
- **Ayaz Ahmed Awan, MD** — Co-founder, 12+ publications (Annals of Medicine & Surgery, Cureus, JPMA), founded MCORP (profitable construction), 49%.
- Bootstrap: $20K ($10K each). Friends 15 yrs (3rd grade → A Levels). 3 devs recruited.

## Pending founder actions
1. Password rotation in `Users GW/Add new users.pdf` (leaked credential) — founder said "later" ⚠️
2. App screenshots (patient timeline / clinician encounter / lab inbox) → slides 3–4 — founder "will add later"
3. PK pricing decision (premium $1.5K+ vs local ~$150/yr competitors) — deferred
4. Accountant restatement of Sep-2025 audit ($0 equity vs 51/49) BEFORE data room
5. Collect 6 LOI documents
6. Score path to 9+: screenshots → first paying clinic → pilot outcome data → 2 named advisors → LOI quotes

## Key mechanics
- Rebuild variants: `/var/folders/28/ghdcqp2j5td9wyd4t5dxmd2m0000gn/T/opencode/build_variants.py` (reads master index.html, swaps slides 7–8 per region, renders PDFs via headless Chrome). May be gone after reboot — recreate if needed.
- PDF page count check: `python3 -c "import re; print(len(re.findall(rb'/Type\s*/Page[^s]', open('file.pdf','rb').read())))"` — mdls gives stale Spotlight counts.
- Investor target lists (tiered A/B/C): `vault/03_research/targets_*.md`. Bulk sheets (~1,400 rows) are name-only; rankings drew from ~120 structured entries.
- Data rules: never blend market-research firms; RAAST volume figures unresolved at SBP primary source (omitted from decks); India market = attribute GVR $14.5B '24.
