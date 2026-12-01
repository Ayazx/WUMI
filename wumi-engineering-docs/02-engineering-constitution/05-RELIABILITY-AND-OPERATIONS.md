# Reliability and Operations Constitution

Doc ID: WUMI-CON-005 · Version: 2.0 (Consolidated) · Status: **In Force**  
Supersedes: `constitution/03-ENGINEERING/RELIABILITY-STANDARDS.md`, `10-OPERATIONS/OBSERVABILITY.md`, `DISASTER-RECOVERY.md`, `PRODUCTION-OPERATIONS.md`, `08-SECURITY-AND-PRIVACY/INCIDENT-RESPONSE.md`

---

## 1. Mandatory Idempotency & Retry Rules (`G-32`, `RL-01`..`RL-09`)

Every subsystem is designed assuming networks fail, Postgres restarts, devices die mid-write, and users double-submit.

### 1.1 Mandatory Idempotency (`G-32` & `P-12`)
- **Payments (`api_record_payment` — `G-32`):** `p_idempotency_key uuid` is **mandatory (NOT NULL)**; `NULL` raises `P0001: idempotency_key_required`. Backed by `public.payment_idempotency` with `UNIQUE (organization_id, idempotency_key)` and `SELECT ... FOR UPDATE` on the invoice row. Replay with matching payload returns the original receipt; mismatch raises `P0001: idempotency_key_reused`.
- **Patient Registration (`api_register_patient` — `P-12`):** Accepts `p_request_id uuid` backed by `public.patient_registration_requests` (`UNIQUE (request_scope, request_key)` + `sha256` payload fingerprint).
- **Engine 2 Payouts & Settlement (`G-11`):** `public.settlement_batches` (`draft -> approved -> submitted -> settled -> reconciled | failed | reversed`) + `public.settlement_batch_items (rails_entry_id UNIQUE)` prevents double-payouts. `api_approve_settlement_batch` requires `billing.settle` + `aal2` + two-person separation (`approved_by <> created_by`). Daily reconciliation enforces `SUM(rails_entries.net_paisa) - SUM(settled_items) == pending_payable_paisa` (zero drift).

### 1.2 Retry & Degradation Policy (`RL-01`..`RL-09`)
- **RL-01:** Retries are permitted ONLY for idempotent operations or operations carrying an `idempotency_key`.
- **RL-02:** Backoff is capped exponential with jitter (`retry_at`, attempt cap, visible dead-letter queue).
- **RL-03:** Never retry a `P0001` refusal (`contraindicated_blocked`, `insufficient_authority`, `conflict`).
- **RL-04 / RL-05:** Retries >2s must be visible to the user; dead-lettered operations are surfaced to operators, never silently dropped.
- **RL-06 / RL-08:** All core clinical/billing workflows MUST operate when external integrations (`nadra_nishan`, WhatsApp, FHIR) or the AI gateway are down.
- **RL-07:** When Postgres is unreachable, show a clear offline/outage banner with retry — never present stale clinical data as live.

---

## 2. Observability, Tracing & `Server-Timing` (`G-20`, `G-51`, `G-53`)

- **OBS-01:** `authz.audit_log` is the primary forensic system of record; external metrics are secondary.
- **OBS-02 (`G-31`):** Zero PHI in logs, error trackers, or `Server-Timing` headers.
- **OBS-03:** `P0001` refusals log at `info` level (expected business rules), never `error` alerts.
- **End-to-End Correlation (`x-request-id`):** Next.js edge middleware generates `x-request-id` (UUIDv4), forwards it via PostgREST header `x-request-id` → Postgres `current_setting('request.headers', true)::jsonb->>'x-request-id'`, and records it on `authz.audit_log.request_id`.
- **`Server-Timing` & Structured JSON Logs:** Every Next.js route/action emits `Server-Timing: app;dur=<ms>, db;dur=<ms>, authz;dur=<ms>` and one structured JSON log line `{ts, level, request_id, route, rpc, actor_id, facility_id, outcome, refusal_code, ms}` scrubbed by `check-phi-logs.mjs`.
- **Minimum Production Alerting Bar (`G-53`):**
  1. 4 dashboards: RPC latency p50/p95, refusals by `P0001` code, failed/dead-letter writes, login/MFA failure rate.
  2. 5 owned alerts: RPC 5xx > 5% (5m), p95 > 3× SLO (10m), any `audit_log` write failure (immediate S1), auth failure spike, DB connections > 80%.
  3. External uptime check on workstation and API host.

---

## 3. Performance SLOs & Error Budget

Measured against a **100k-patient synthetic staging DB** in CI/perf-gate via `Server-Timing` and Playwright trace timing:

| Operation / Surface | p95 Target | Notes |
|---|---|---|
| Clinical Read RPCs | **< 150 ms** | Keyset-paginated (`DB-22`) |
| Clinical & Billing Write RPCs | **< 300 ms** | Includes `FOR UPDATE` + `audit_log` |
| `/reception` lookup | **< 800 ms** | Blind-index lookup |
| `/patients/[id]` chart render | **< 1.2 s** | Consent gate + decrypt |
| `/queue` board render | **< 1.5 s** | Per-provider merged read |
| Cold first load (4G) | **< 2.5 s** | Workstation desk |

- **Availability & Error Budget:** Proposed **99.5% monthly availability** (~3h 39m/month) for workstation write paths. At 50% budget consumed, feature work pauses for reliability; at 100%, only reliability fixes ship. Any S1 incident consumes the monthly budget.

---

## 4. Disaster Recovery, Hosted PITR & Vault Key Backup (`G-05`)

- **Objectives:** `RPO <= 5 min` (clinical & billing via WAL/PITR), `RTO <= 4 h` (full restore + verification), `RTO <= 1 h` (single-table repair via scratch PITR).
- **DR-01..DR-05:**
  - **DR-01:** Automated encrypted, off-host, versioned backups (7 daily, 4 weekly, 3 monthly).
  - **DR-02 (Critical):** `vault.secrets` and KMS root/wrapping keys MUST be backed up **separately** from the database under dual-control; a DB dump without Vault keys restores into unreadable ciphertext.
  - **DR-04 (Verification Procedure):** A backup is "verified" ONLY after quarterly automated restore into a fresh `postgres`-named instance (`pg_cron` requirement) → `npx supabase test db` green → 6-table row-count parity check → **known PHI row decryption** (`phi_dek_v1`/`v2`).
  - **DR-05:** Production restore requires two-person authorization.

---

## 5. Facility Write-Freeze Kill Switch (`G-52`) & Incident Response

### 5.1 Facility Write-Freeze Kill Switch (`G-52`)
- Per-facility write-freeze flag enforced at the RPC layer (`facility_writes_frozen`, HTTP `423`).
- **Separation of Duties:** Freezing a facility's writes can be triggered immediately by an on-call operator/admin during an S1 ledger or wrong-patient incident; **unfreezing** requires `super_admin` + `aal2` + two-person `pending_approvals` sign-off after reconciliation.

### 5.2 Incident Severity & Runbooks (`G-54`)
| Severity | Definition | Response SLA |
|---|---|---|
| **S1** | Wrong-patient exposure, PHI breach, ledger corruption, total outage | Freeze writes (`G-52`), notify Founder `< 1h`, postmortem `< 72h` |
| **S2** | One role or facility blocked from core workflow | Desk workaround `< 1h`, fix `< 1 week` |
| **S3** | Degraded performance, cosmetic, single-user | Normal backlog |

- **Three Mandatory Runbooks:** (1) *PHI Exposure* (revoke sessions/rotate DEK `E-08`, preserve `audit_log`, scope affected rows/classes, legal notification `[PENDING LEGAL]`); (2) *Money Ledger Mismatch* (`G-52` freeze, reconcile `payments` vs `invoices` vs `rails_entries`, correct via compensating rows only `DB-05`); (3) *Wrong-Patient Association* (halt session, never delete persisted wrong-chart notes — append corrective addendum + re-create on correct chart with audit trail).
- All incidents are recorded in a dedicated incident log store (`G-54`), never only in chat. Postmortems are blameless and must name the prevention test.
