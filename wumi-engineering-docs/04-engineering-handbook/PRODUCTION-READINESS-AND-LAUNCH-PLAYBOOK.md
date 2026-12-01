# Production Readiness & Launch Playbook

**Current Verdict:** **NOT RELEASE READY.** No production deployment, real clinic onboarding, or real patient PHI is authorized.  
**Sources:** `05-RELEASE-READINESS.md`, `PRODUCT-READINESS-MASTER.md`, `operations/DEPLOY.md`, `operations/PERFORMANCE.md`, `operations/RUNBOOK.md`.

---

## 1. Mandatory Launch Blockers (Must Close Before First Paying Clinic)

### Technical & Security Blockers
1. **G-27 Offline Conflict Detection:** Eliminate `baseVersion <= 0` bypass, close R1/R2 concurrency races, close blocker B cold-start token persistence, clear security REJECT, and pass unmocked 2-device + Supabase E2E.
2. **G-26 Mobile PHI Encryption:** Complete `ColumnCipher` wiring across all Drift PHI columns and verify hardware Keystore/Keychain backing on physical Android & iOS devices.
3. **G-41 & G-85 Access Control:** Narrow `super_admin` blast radius (`super_admin_access` break-glass + `pending_approvals` two-person sign-off) and restrict `api_admin_set_override` `deny` branch (`G-85` Option B+A).
4. **G-32 & G-11 Financial Integrity:** Verify mandatory `p_idempotency_key` on `api_record_payment` (`G-32`) and implement `settlement_batches` + reconciliation (`G-11`).
5. **E-06..E-10 & G-79 Encryption Hardening:** Run `scripts/backfill_phi_binding.sql` on any hosted DB (`G-79`), implement per-tenant versioned DEK + KMS envelope + `phi_dek_v2` rotation drill, and revoke direct `DELETE` on `observations`.
6. **G-18 Read Rate-Limiting & `perm_catalog`:** Achieve 100% read-RPC coverage (`read_limits_coverage_test.sql`) and replace per-render `perm_catalog` 300/hr hits with short-TTL capability caching.
7. **P-12 Offline Intake:** Unblock `patient_register_replay_test.dart`, verify physical-device restart, and ratify `ADR-0018` before committing local `20261126000199..000201` migrations.
8. **G-76 / G-31 CI Enforcement:** Provision `WUMI_SCHEMA_TOKEN` + `WUMI_SCHEMA_REPO`, enable `e2e.yml` as a required check, and enable GitHub branch protection on `main` in both repos.

### Human, Clinical & Legal Governance Blockers
1. **G-68 & G-82 Clinical Safety:** Appoint a named Clinical Safety Officer (`G-68`) and sign Option A or B in `CONTRAINDICATION-POLICY.md` (`G-82`) so `pharmacy/page.tsx`, `errors.ts`, and `api_dispense_medication` match 1:1.
2. **G-63 Terminology Reviewer:** Grant `terminology.review` to a named clinician.
3. **G-42 / G-44 / G-47 / G-50 / G-46:** Obtain legal sign-off on retention windows, erasure/anonymisation, de-identification, legal holds, and signed processor DPAs (`Supabase`, `Kong`, etc.).
4. **Usability & Accessibility:** Conduct real clinician usability trials (`CLINICAL-TESTING.md` §4), screen-reader verification, and physical paper/thermal print checks (`G-04`).

---

## 2. Performance Baselines (`operations/PERFORMANCE.md`)

**Measured 2026-11-18** via `apps/hospital-web/scripts/perf-baseline.sh` (`ab` against local `127.0.0.1:64321` `POST /rest/v1/rpc/api_list_specialties`, 8,815-byte zero-write `STABLE` endpoint):

| Run | n | p50 | p95 | p99 | max | Failed |
|---|---:|---:|---:|---:|---:|---:|
| Concurrency 1 | 200 | 8 ms | **16 ms** | 25 ms | 31 ms | 0 |
| Concurrency 20 | 200 | 37 ms | **176 ms** | 232 ms | 252 ms | 0 |

### Limits & Target SLOs
- **Caveat:** These are local loopback floors, **not** clinic-LAN or hosted clinical p95s. No clinical RPC has been benchmarked yet because clinical reads are `VOLATILE` and write `authz.audit_log`.
- **Target Production SLOs (Unimplemented `G-20` / `G-51`):**
  - Clinical read RPC p95 `< 150 ms` (dashboard route `< 800 ms`)
  - Clinical/billing write RPC p95 `< 300 ms`
  - Required instrumentation: edge `x-request-id` propagated to `authz.audit_log.request_id`, `Server-Timing: app;dur=..., db;dur=...` headers, and structured PHI-free JSON logs.

---

## 3. Backup, Restore & Hosted Deploy Checklist (`operations/DEPLOY.md`)

### Backup & Restore (`G-05`)
- **Local Rehearsal (`scripts/rehearse_restore.sh`):** PASS (1s dump / 3s restore / counts match / ciphertexts decrypt). Note: `vault.secrets` are **not** included in logical `pg_dump` and must be backed up separately under dual control.
- **Hosted PITR:** **Unmeasured.** Must run a quarterly automated PITR restore-to-scratch + `npx supabase test db` + 6-table count + PHI decryption verification before onboarding any paying facility.

### Hosted Demo vs Production Deploy Checklist
1. **Database:** Dedicated Supabase project in legal-approved region (`[PENDING LEGAL]` for real PHI). Push canonical migrations from `wumi-health`:
   ```bash
   cd /Users/mac/Founder-OS/WUMI/wumi-health
   npx supabase link --project-ref <project-ref>
   npx supabase db push
   ```
2. **PHI Backfill:** Run `scripts/backfill_phi_binding.sql` (`dry_run` then `apply`) so 0 unbound `*_cipher` rows exist (`G-79`).
3. **Environment Variables (`hospital-web`):** Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Vercel (`mcorpltc/wumi-workstation`).
4. **Deploy Workstation:** `vercel --cwd apps/hospital-web`.
5. **Hosted Demo Status Note (2026-11-17):** `wumi-workstation` was deployed as a **synthetic demo** against `gqztkqgqqcboykoimwqv` (167 migrations at the time + `seed.sql`); Vercel Deployment Protection was flagged for removal for invite-only clinic demos, and any leaked Supabase access token must be rotated at `supabase.com/dashboard/account/tokens`. **Do not put real patient PHI into the demo project.**
