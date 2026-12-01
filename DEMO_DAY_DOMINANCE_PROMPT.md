# WUMI HEALTH OS — DEMO-DAY DOMINANCE EXECUTION PROMPT

**Mission:** Transform Wumi Health OS (`wumi-health` + `wumi-platform/apps/hospital-web` + `vault/04_decks/`) from "cleanly working empty seed" into an **undeniable, investor-ready, live-hospital-grade Demo-Day Showcase** across every screen, chart, ledger, printable clinical document, and pitch deck slide.

## Hard Guardrails (Non-Negotiable)
1. **NEVER modify `/Users/mac/Founder-OS/WUMI/wumi-health-launchpad/`** (frozen via `wumi-hive/config/website-freeze.sha256`).
2. **NEVER touch `:64330` (`wumi-hive-registry`).**
3. **NEVER weaken RLS, `SECURITY DEFINER SET search_path = ''`, or break existing `supabase/seed.sql` / 104 pgTAP tests.** Keep rich demo data in a separate idempotent `scripts/demo-seed-rich.sql` + `scripts/demo-prepare.sh`.
4. **Design System Discipline:** Zero raw hex colors or Tailwind palette literals outside `globals.css` (`node scripts/check-tokens.mjs` must pass). Zero PHI/identifiers in log statements (`node scripts/check-phi-logs.mjs` must pass). Full WCAG 2.2 AA contrast in both **Lagoon Ink** (dark) and **Clinic Paper** (light).
5. **100% Post-Edit Verification:** `npx supabase test db` (104/104), `npm run lint`, `npm run test:unit` (41/41), `npm run build` (`next build --webpack`), `npx playwright test` (all existing 69 + new `next-wave.spec.ts` passing), visual screenshot QA, and `FREEZE_ALL_OK`.

---

## Lane A — Rich 14-Day Hospital Demo Seeder (`wumi-health`)
- Inspect exact table schemas & constraints in `wumi-health/supabase/migrations/` and live `:64322` (`supabase_db_wumi-health`), especially all tables queried by `api_get_facility_dashboard_metrics`, `/billing`, `/rails`, `/lab`, `/pharmacy`, `/patients/[id]`, `/operations`, and `/platform`.
- Author idempotent `wumi-health/scripts/demo-seed-rich.sql` (wrapped in a transaction, deterministic UUIDs, `ON CONFLICT DO NOTHING`) that layers on top of `demo-reset.sh` to populate:
  - **14-day Appointments & Signed Encounters** across the last 14 days (lively daily peaks of 2–6/day on `/dashboard` 14-day bar chart).
  - **Vitals Observations** (BP systolic/diastolic, HR, SpO₂, Temperature) across multiple timestamps on the seeded primary demo patient so the Vitals Trend Sparklines on `/patients/[id]` render rich multi-point curves.
  - **Billing & Wumi Rails (2.5% take):** Paid + open PKR invoices totaling `PKR 140,000+` collected (`~82%` collection bar) and `PKR 3,500+` accrued Wumi Rails fees on `/rails` and `/dashboard`.
  - **Laboratory & Pharmacy Turnaround:** Released + pending lab panels (`~80%` donut gauge) + dispensed & waiting prescriptions (`~80%` donut gauge).
  - **Consent & Audit Governance:** Active patient consents and audited chart read logs over the last 14 days.
  - **Platform Org Onboarding:** 1 pending organization application (*"Smile Center Dental Clinic"*) visible on `/platform`.
- Author `wumi-health/scripts/demo-prepare.sh` (`chmod +x`) that runs `scripts/demo-reset.sh` followed by applying `scripts/demo-seed-rich.sql` against `supabase_db_wumi-health`, and verifies `api_get_facility_dashboard_metrics` returns non-zero rich metrics.

## Lane B — Clinical Chart Polish, Printable Clinical/Lab PDFs & `/queue` Date Switcher (`hospital-web`)
1. **Pure-SVG Vitals Trend Strip (`src/components/vitals-trend-strip.tsx`) on `/patients/[id]`:**
   - Parses recorded observations (BP, HR, SpO₂, Temp) from the patient's chart and renders a crisp 4-card Lagoon Ink / Clinic Paper vitals telemetry strip with latest value, unit, status tone, and pure-SVG polyline sparkline (using CSS token variables `var(--tide)`, `var(--accent)`, `var(--warn)` — zero hardcoded hex!).
2. **SOAP Quick-Templates + Print Clinical Summary (`@media print`) on `/patients/[id]`:**
   - Add a clean client helper or buttons inside the encounter workspace (`SOAP Quick-Fill`: *URTI / Viral Fever*, *Hypertension Follow-up*, *Type 2 Diabetes Review*) that populate structured Subjective/Objective/Assessment/Plan notes in 1 click without overwriting existing non-empty notes unless clicked.
   - Add a **Print Clinical Summary** button (`window.print()`) with crisp `@media print` styling (`print:hidden` chrome, clean A4 clinical sheet).
3. **Printable A4 Lab Report on `/lab/[orderId]`:**
   - Add a **Print Lab Report** client button (`src/components/print-button.tsx`) on `/lab/[orderId]` with clean `@media print` A4 formatting showing facility, patient App ID, panel name, analytes, values, reference ranges, and release status.
4. **Interactive Date Switcher on `/queue`:**
   - Add a clean `GET` date selector bar (`Today`, `Tomorrow`, and `<input type="date" name="date" />` + `Go`) on `/queue` wired to `?date=YYYY-MM-DD` (already supported by `/queue/page.tsx`).

## Lane C — Next-Wave Automated Playwright E2E Suite (`hospital-web/tests/next-wave.spec.ts`)
- Author `apps/hospital-web/tests/next-wave.spec.ts` verifying all new Next-Wave capabilities end-to-end:
  1. `/dashboard`: KPI cards, 14-day SVG bar chart, Lab & Pharmacy gauges, Revenue & Rails Breakdown, Governance posture.
  2. Global `Cmd+K` Command Palette: trigger button opens dialog, typing filters routes, Escape closes, theme toggle switches `data-theme`.
  3. Notification Bell: opens unread alerts popover and closes cleanly.
  4. Doctor `/patients/[id]`: Record Vitals submission succeeds and appears in chart/observations + ICD-10 diagnosis submission succeeds.
  5. `/staff/[userId]`: renders step-up password override console and role default permissions catalog.

## Lane D — Pitch Deck Product Screenshots & 5-Deck PDF Export (`vault/04_decks/`)
- After Lanes A, B, and C pass and `demo-prepare.sh` loads rich 14-day data onto `http://localhost:3100`:
  - Capture 2x Retina screenshots of `/dashboard` (Lagoon Ink), `/patients/[id]` (2-column EHR + Vitals Trend Strip), `/pharmacy` (Safety Check), and `/rails` (Accrued Take Ledger).
  - Inspect screenshots visually.
  - Embed the crisp product screenshots into Slides 3–4 of `vault/04_decks/` (master + 4 regional variants: `pk`, `mena`, `us-eu`, `africa-seasia`) without breaking the strict 16-page layout, and re-export all 5 PDFs via headless Chrome print-to-pdf.

## Lane E — Final Verification, GitHub Push, Vercel Production Deploy & Memory Sync
- Verify: `npx supabase test db` (104/104 PASS), `npm run lint` (0 errors, tokens + PHI-log clean), `npm run test:unit` (41/41), `npm run build` (`next build --webpack`), `npx playwright test` (all 70+ tests PASS), `wumi-health-launchpad/` freeze (`FREEZE_ALL_OK`).
- Re-run `scripts/demo-prepare.sh` and restart local production server on `http://localhost:3100` so the founder's demo machine is 100% live and pre-loaded.
- Commit and push `wumi-health` and `wumi-platform` (`main` + `sprint/demo-and-audit-fixes`) to GitHub.
- Redeploy `apps/hospital-web` to Vercel production (`https://wumi-workstation.vercel.app`).
- Update `SESSION_STATE.md` and `LOGS.md`.
