# Wumi Health — current product state

Status: reconnaissance 2026-11-25. Sources: `wumi-platform/apps/hospital-web`, `wumi-health`, `wumi-hive/docs/constitution/13-ROADMAP/IMPLEMENTATION-ROADMAP.md` (WUMI-RM-002), recent test evidence.

## Working capabilities (verified in source/tests)
- Workstation (Next.js, `apps/hospital-web`): shell/nav, reception result card, patient record view with consent posture and encounter workflow, lab inbox + result entry/release, pharmacy inbox with contraindication gating and coded override reasons, billing/rails/operations/outbox/schedule/queue pages, session revocation, patient record export (403 on unreadable patient).
- Flutter app (`wumi-health`): identity, consent, health card, lab, pharmacy, clinician/doctor/nurse, offline outbox; 1,017 unit tests and 101 pgTAP assertions reported in SESSION_STATE 2026-11-19.
- Gates: `npm run lint` (tokens + PHI logs), `npm run build`, Playwright specs (smoke, a11y, shell roles/regression, records, write-path, merge, schedule recovery, facility context), gitleaks, `supabase test db`.

## Partially implemented
- Lab result entry exists but derives abnormal flags from client-supplied reference ranges in hidden form keys — client-controlled clinical interpretation. **Fixing first.**
- AI Scribe / structured SOAP note not present in workstation; AI roadmap gated by evaluation framework (WUMI-RM-002 Phase 5).
- Digital configurable intake not present beyond basic reason/note forms.
- Financial rails settlement (G-11) and printable receipts (G-04) outstanding.
- Patient wallet QR/consent history partially present in Flutter; workstation view limited.

## Missing / critical gaps
- Configurable clinical questionnaires; structured intake summaries.
- Appointment confirmation/reminder/missed-call recovery integration (G-15/WhatsApp gated on Meta verification).
- FHIR export validation (G-14) and NADRA adapter (G-07 contractual, not engineering).
- Full offline-first demonstration on device (residual UNPROVEN in roadmap addendum).

## Critical defects
- **Lab result range trust boundary**: `lab/[orderId]/actions.ts` uses `p_range_low/high` from form field name; a client can make an abnormal result appear normal. Clinical safety issue.
- `saveResults` uses `Number(value)` without finite check; non-numeric input becomes NaN → null observation.
- Chief model drift: registry says `beam-free`, live API says `opencode/hy4-flash-free` (operator-facing, not product).

## Stack / entry points
- Workstation: `apps/hospital-web/src/app/(shell)/**/page.tsx`; server actions `actions.ts`; Supabase RPCs in `wumi-health/supabase/migrations`; design tokens `src/app/globals.css`.
- Mobile/desktop: Flutter `wumi-health/lib/{core,features}`.
- Registry/HIVE: `wumi-hive` (separate DB :64330); product DB :64322.

## Immediate priorities
1. Fix lab result authoritative-range + numeric validation (this cycle).
2. Add deterministic regression test for the fix; run lint/build/unit/e2e.
3. Next: G-10 acceptance hardening (unsigned provisional/signing audit), then G-03 pharmacy ack parity, then G-04 receipts.
