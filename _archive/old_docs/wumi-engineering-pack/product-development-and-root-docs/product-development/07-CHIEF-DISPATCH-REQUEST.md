# Chief dispatch request — P-02 (not sent)

Status: BLOCKED pending AF3-D. No real session prompted.

**Task:** P-02 — G-10 lab acceptance hardening.
**Target agents:** `hive-01-chief` → `hive-05-frontend` + `hive-04-database` + `hive-09-qa`.
**Exact session:** `ses_e1935522fffegHFE3OaFjT0AQj`, server `http://127.0.0.1:4111` (:4131 Founder is not used for dispatch).
**Working scopes:** `wumi-platform/apps/hospital-web/src/app/(shell)/lab/[orderId]/page.tsx`, `wumi-health/supabase/migrations/`, `wumi-health/supabase/tests/`, `wumi-platform/apps/hospital-web/tests/write-path.spec.ts`. Isolated dev only.
**Exact instruction (planned, NOT SENT):**
```
[HIVE-00 INSTRUCTION P-02] Implement G-10 lab acceptance hardening. (1) Show unsigned lab results
as PROVISIONAL in the workstation and patient summary; released results must read final. (2) Add
pgTAP assertion that a bad unit is refused by api_upsert_result_observation. (3) Add an e2e assertion
that signing/audit is recorded before the result is final. Do not touch production, website, patient
data or Desktop Wumi. Report files changed, tests run, pass/fail, evidence paths, limitations and next
recommended task through hive_chief_report.
```
**Acceptance:** pgTAP success+refusal; e2e provisional + final states; unit/lint/build green; audit entry present.
**Rollback:** revert the three scoped files; no DB migration applied to production.
**Approval needed:** AF3-D (previously requested in `wumi-hive/docs/af-implementation/18-REAL-CHIEF-EXECUTION-PACKAGE.md`). This document is not approval.
