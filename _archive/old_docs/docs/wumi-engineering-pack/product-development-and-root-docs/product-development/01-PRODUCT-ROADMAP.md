# Wumi Health product roadmap (living)

Status: 2026-11-25. Source of truth for sequencing: `wumi-hive/docs/constitution/13-ROADMAP/IMPLEMENTATION-ROADMAP.md` (WUMI-RM-002) plus verified source in `wumi-health` / `wumi-platform`. This document tracks execution, not strategy invention.

## Now (MVP clinical/front-desk reliability)
1. **DONE 2026-11-25 — Lab result trust boundary.** Reference range and display name re-read server-side in `lab/[orderId]/actions.ts`; non-numeric values rejected. Evidence: `apps/hospital-web/scripts/lab-observations.test.mjs`, `docs/product-development/e2e-lab-fix.log`.
2. **NEXT — G-10 lab acceptance hardening:** show unsigned results explicitly as provisional; assert bad-unit refusal and signing audit in pgTAP + e2e.
3. **NEXT — G-03 pharmacy acknowledgement parity:** per-interaction ack payload from Flutter ported to workstation; pgTAP asserts refusal without ack and success with reason.
4. **NEXT — G-04 receipts:** printable receipt per payment; two payments → two receipts summing to paid total.

## Then
0. **DONE 2026-11-25 — P-09** patient identity possible-match foundation (warning-only, no merge). UI surfacing remains a separate workflow.
5. G-01 restyle remaining routes one per PR. **`/billing` and `/rails` DONE 2026-11-25** (shared StatusBadge + money formatter). Next: `/pharmacy`, `/schedule`, `/worklist`, `/`, each with loading/empty/error + axe pass.
6. G-08/G-09 CI gates; G-02 e2e for remaining routes; G-21 a11y.
7. G-11 rails settlement; G-19 session revocation/staff admin hardening.
8. G-26/G-27 offline hardening; G-05 rehearsed restore.
9. G-13 AI gateway skeleton with prompt registry/schema validation/metering/audit; clinical AI only after `EVALUATION-FRAMEWORK.md` has numbers and draft-until-signed UI.
10. G-14 FHIR export validation (Patient, Encounter, Observation); G-07 NADRA after contract/licence; G-15 WhatsApp after Meta verification; G-16/G-17 claims/inventory ADR first.

## Standing constraints
- No production deployment, patient data, payments, hospital systems, public website or Desktop `Wumi` writes.
- Every migration in `wumi-health/supabase/migrations` with pgTAP success+refusal assertions.
- No number enters a deck that a query cannot reproduce.
- Definition of done per `04-QUALITY-AND-ACCEPTANCE.md`.
