# Quality and acceptance

A feature is DONE only when all boxes are evidenced:

1. Implementation exists in source (file path recorded).
2. Unit tests pass (`npm run test:unit`).
3. Integration/e2e pass where applicable (`npm run test:e2e`).
4. Authorization verified (RLS/RPC refusal paths tested).
5. Input validation (non-numeric, blank, malformed) tested.
6. Failure handling returns named refusals, not silent empty data.
7. Security implications reviewed (client-supplied clinical values never authoritative).
8. Audit requirement addressed (append-only history via RPC).
9. Workflow usable in browser (loading/empty/error states, a11y).
10. Docs updated (roadmap, backlog, execution log).

Clinical features additionally require: explicit provisional vs final state, clinician review before finalization, no fabricated facts, representative/incorrect/uncertain/failure-case AI tests.
Offline features require disconnected-operation and sync-recovery demonstration.
Integrations require real request/response verification, not mocked success alone.

## Evidence from this cycle
- Lab fix (P-01): 20/20 unit PASS; e2e 58/58 PASS (`e2e-lab-fix.log`).
- Pharmacy ack (P-03): 24/24 unit PASS; e2e 58/58 PASS incl pharmacist dispense (`e2e-p03.log`).
- Money parity (P-04a): 26/26 unit PASS; targeted receipt e2e 2/2 and receipt a11y 2/2 PASS (`e2e-receipt-*.log`).
- Lint: 0 errors, 1 pre-existing warning (`schedule-recovery.spec.ts:24` unused `CARD`).
- Build: PASS (all routes compiled).
- Limitation: repeated full-e2e runs after local DB mutation showed 51–53/58 with facility/authorization seed failures; not attributed to these code changes and not claimed as PASS (`e2e-money-parity*.log`).

## P-05 / P-02a evidence
- `p05-unit.log` 26/26 PASS; `p05-lint.log` 0 errors; `p05-build.log` PASS; `e2e-p05-billing-rerun.log` 2/2 PASS.
- `e2e-p02-provisional-rerun.log` 2/2 PASS (lab save → provisional → sign → not visible).
- Stale server note: first billing e2e failed against an old `:3100` build; the test server (not a HIVE/production process) was stopped and Playwright started a fresh one.

## P-02 DB safety / rails evidence
- `p02-db-unit-safety.log` 7/7 PASS; `p02-related-pgtap.log` 58/58 PASS; `p02-publish-report-existing.log` 17/17 PASS.
- `rails-unit.log` 26/26; `rails-lint.log` 0 errors; `rails-build.log` PASS; `e2e-rails-final.log` 2/2; `e2e-rails-a11y.log` 2/2.
- Local DB migration applied to the disposable/dev Supabase instance only. No production migration.

## P-09 evidence
- `p09-identity-pgtap.log` 11/11 PASS; `p09-related-pgtap.log` 49/49 PASS.
- `p09-unit.log` 26/26; `p09-lint.log` 0 errors; `p09-build.log` PASS.
- Migration applied to local dev Supabase only (`supabase_db_wumi-health`, host :64322). No production data or migration.

## P-10 evidence
- `p10-ai-prompt-pgtap.log` 12/12 PASS.
- `p10-unit.log` 29/29 PASS, `p10-lint.log` 0 errors, `p10-build.log` PASS.
- Migration applied to local dev Supabase only (`supabase_db_wumi-health`, host :64322). No production migration or data.

## P-07 evidence
- `p07-fhir-baseline-2.log`: 12 ok / 0 fail. `p07-fhir-patient_record_export_test.log`: 8/8. `p07-fhir-validation-pgtap.log`: 6/6.
- Migration applied to local dev DB :64322 only. No production migration/patient data.
