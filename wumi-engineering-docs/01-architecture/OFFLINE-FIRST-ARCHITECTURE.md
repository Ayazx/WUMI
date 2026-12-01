# Offline-First Architecture & Sync Specification

> **Document Class:** Unified Offline & Outbox Specification (`01-architecture/OFFLINE-FIRST-ARCHITECTURE.md`)  
> **Status Vocabulary:** `[SHIPPED]` · `[IN FLIGHT]` · `[TARGET DESIGN]` · `[UNVERIFIED]` · `[BLOCKED]`  
> **Authority:** Merges `OFFLINE-FIRST-ARCHITECTURE.md` (`WUMI-ARCH-002`), `OFFLINE-CONFLICTS.md` (`ADR-P05-01`/`ADR-P05-02`), `OUTBOX-API-BEHAVIOUR.md`, `OUTBOX-DB-CONCURRENCY.md` (`ADR-0017`, `MASTER-006`), `P-12` offline intake, `G-27` (`baseVersion=0` fix), and `G-26` (`ColumnCipher` / keystore spec).

---

## 1. Core Offline Doctrine (`OFF-01` .. `OFF-10`)

**The outbox is not a general-purpose write queue.** Clinical writes (encounters, orders, lab releases, medication dispenses, payments) are multi-step, high-stakes acts that depend on live server state (allergy checks, drug-drug interactions, stock, invoice balance). Queuing them would replay decisions made against stale state—the exact failure mode that harms patients.

### 1.1 Eligible Operations Whitelist
| Op | Wire Value (`OutboxEligibleOp`) | Target RPC | Status |
|---|---|---|---|
| Patient identity edit | `identity_edit` | `api_save_patient_identity` | `[SHIPPED]` |
| Consent grant | `consent_grant` | `api_grant_consent` | `[SHIPPED]` |
| Consent revoke | `consent_revoke` | `api_revoke_consent` | `[SHIPPED]` |
| Own medical-info edit | `medical_info_edit` | `api_add/update/delete_my_asserted_fact` | `[SHIPPED]` |
| New unclaimed patient intake (`P-12`) | `patient_register` | `api_register_patient(..., p_request_id)` | `[IN FLIGHT]` (local-only `...0199-0201`; `BLOCKED — TEST HARNESS`) |

### 1.2 Normative Rules
- **OFF-01:** Adding any operation to `OutboxEligibleOp` requires an ADR proving it is idempotent, single-step, and safe against stale server state.
- **OFF-02:** A clinical write attempted while offline is refused with a clear message and the input is preserved locally for manual retry—never silently queued.
- **OFF-03:** `OutboxEligibleOp` wire values are persisted data; renaming one requires a migration of queued Drift rows.
- **OFF-04:** `idempotency_key` (client UUIDv4 via `Random.secure`) is generated at `enqueue()` time, never at replay time.
- **OFF-05:** Replay uses capped exponential backoff via `retry_at` (`kOutboxMaxAttempts = 6`). Poison items under backoff must not cause head-of-line blocking (`OutboxReplayService`).
- **OFF-06 / OFF-09:** Reaching the attempt cap or receiving `outbox_conflict` moves the row to terminal `failed` / `conflict` (visible in `api_get_outbox_status()` and device dead-letter UI). Never dropped, never auto-retried.
- **OFF-07:** Replay triggers on app start and connectivity change; failures must not crash the app. `recoverStrandedReplaying` resets in-flight rows after process death.
- **OFF-08:** Every replayable RPC accepts an idempotency key and returns the original result (`already_recorded` / `idempotent_replay`) on duplicate delivery.
- **OFF-10 (Read Path):** Offline reads are handled by a separate local cache, never the outbox. Any cached clinical read **must** display a visible cached-timestamp badge (`[UNVERIFIED]` on device today).

---

## 2. Mobile Local Queue & Replay Protocol (`wumi-health`)

### 2.1 Drift Outbox Schema & State Machine (`[SHIPPED]`)
- **Table (`OutboxDatabase`):** `id`, `idempotencyKey` (unique UUID), `operation`, `eligibleOp`, `payload` (encrypted bytes), `attemptCount`, `status` (`pending -> replaying -> done | failed | conflict`), `createdAt`, `retryAt`.
- **Encrypted Envelope (`ADR-P05-02`):** `_base_version` (microsecond `patients.updated_at`) and `_patient_id` are folded inside the **same encrypted `payload` envelope** before writing to SQLite so a tampered client row cannot alter its own baseline independently.
- **Version Token (`...0175`):** `authz.outbox_current_version(p_payload jsonb)` returns `(extract(epoch from patients.updated_at) * 1000000)::bigint`. Dart's `DateTime.microsecondsSinceEpoch` matches this token 1:1 (proven by `outbox_conflict_test.dart`).
- **Token Bumps (`...0187`):** `api_grant_consent`, `api_revoke_consent`, `api_add/update/delete_my_asserted_fact`, `api_save_patient_identity`, and `api_set_record_sharing_posture` all atomically update `patients.updated_at = now()` in the same transaction (`outbox_version_bump_test.sql` 12/12).

### 2.2 Server Replay Verdicts (`api_replay_outbox_write`)
| Verdict | Server Behaviour (`...0175`) | Client Action (`OutboxReplayService`) |
|---|---|---|
| `accepted` | New key recorded as `pending`; caller/org stamped. | Call target RPC once (with `p_base_version` CAS since `...0191/0192`), then `api_mark_outbox_applied` + `rebasePendingAfter(patientId, newVersion)`. |
| `already_recorded` | Same key **at same baseline** already recorded. | **Terminal success (`markDone`) — do NOT re-call target RPC** (`c25efa5`, `[UNVERIFIED]` by Dart unit test). |
| `outbox_conflict` | Stale baseline or same key with different baseline. Persists `failed` row with `failure_reason='outbox_conflict'` (no `RAISE` rollback). | `markConflict` — terminal state, preserved encrypted for human Retry/Discard. Never auto-retried. |

---

## 3. Concurrency Races & `G-27` Closure (`baseVersion = 0` Fix)

### 3.1 Current Concurrency Status (`OUTBOX-DB-CONCURRENCY.md`)
- **R1 (Guard/Target Split) — `[IN FLIGHT]`:** Today `api_replay_outbox_write` (T1) and the target RPC (T2) run in two separate transactions. `MASTER-006` (`...0191/0192/0193`) substantially reduced R1 by adding `p_base_version` compare-and-set to the 6 target RPCs and dropping unguarded overloads (`r1_compare_and_set_test.sql`). However, T1 and T2 remain two transactions.
- **R2 (Same-Device Batch Self-Conflict) — `[IN FLIGHT]`:** Queuing two edits offline against `T0` causes entry 1 to bump to `T1`, which would conflict entry 2. `OutboxReplayService` mitigates this with `rebasePendingAfter(patientId, newVersion)`, though named Dart integration tests remain incomplete.
- **R3 (Same-Transaction `now()` Caveat — `ADR-0017`) — `[SHIPPED]`:** `now()` is transaction-start time; accepted because each eligible RPC performs one patient-scoped write.
- **R6 (`baseVersion = 0` Silent Overwrite) — `[OPEN / CRITICAL]`:** `authz.assert_outbox_base_version` (`...0175:78-80`) skips version comparison when `p_base_version <= 0` or `NULL`. Cold-start / never-synced devices (and 6 prod + 1 debug call sites historically) fall back to `0`, silently performing last-write-wins. Real-device and joined Supabase+Dart E2E remain `[UNPROVEN]`.

### 3.2 `G-27` Target World-Class Design (`[TARGET DESIGN]`)
1. **Eliminate `baseVersion <= 0` Bypass Completely:**
   - Update `api_replay_outbox_write(p_idempotency_key uuid, p_op text, p_payload jsonb, p_base_version bigint, p_allow_cold_start_review boolean DEFAULT false) -> jsonb`:
   - If `p_base_version IS NULL OR p_base_version <= 0`:
     - Default: **RAISE `P0001 baseline_required`**. Zero silent overwrites.
     - If `p_allow_cold_start_review = true`: insert into `public.outbox_conflicts (status='pending_adjudication', server_snapshot, client_payload, actor_uid, patient_id)` and return `{status: 'conflict', conflict_id}` without applying.
2. **Single-Transaction Guard + Target Execution (0ms R1 Window):**
   - Collapse `api_replay_outbox_write` and target RPC dispatch into **one implicit PostgreSQL transaction** while holding `SELECT ... FOR UPDATE` on `patients(id)`.
   - Returns `{status: 'applied' | 'already_recorded' | 'conflict', new_version: bigint, conflict_id: uuid}`.
3. **Cold-Start Baseline Persistence & Same-Device Rebasing:**
   - `OutboxDatabase` persists `lastKnownPatientVersion` (`bigint`, per `patient_id`) in an encrypted Drift metadata table across app restarts.
   - `OutboxReplayService` runs `rebasePendingAfter(patientId, newVersion)` deterministically after each `applied` entry in a batch.
4. **Acceptance Gate:** Unmocked 2-device + real PostgREST E2E test proving conflict detection, zero R1/R2 regressions, and zero `baseVersion <= 0` overwrites.

---

## 4. `G-26` Mobile PHI Encryption at Rest & Hardware Keystore

### 4.1 Honest Current State (`[IN FLIGHT]`)
- `ADR-P05-01` originally claimed queued payloads were encrypted at `enqueue()`. Audit (`LOGS.md` 2026-11-19, `column_cipher.dart:11-13`) reopened **G-26**: `ColumnCipher` primitive exists (`flutter_secure_storage` + `cryptography`), but full PHI column wiring across Drift tables/caches is incomplete (Phase 2 absent), hardware-backed keystore attestation on physical Android/iOS devices is `[UNVERIFIED]`, and SQLite WAL/temp files remain unencrypted if any plaintext touches disk.

### 4.2 Target `ColumnCipher` & SQLCipher Boundary (`[TARGET DESIGN]`)
- **Column Encryption Contract:**
  - `ColumnCipher.encryptField(table, rowId, column, plaintext) -> Uint8List` using **AES-256-GCM** with a **96-bit random nonce** and **AAD** = `utf8("${table}:${rowId}:${column}")`.
  - **Master DEK (32 bytes):** Wrapped by **Android Keystore** (StrongBox / TEE, `setUserAuthenticationRequired` where supported) and **iOS Secure Enclave / Keychain** (`kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly`).
  - **Plaintext Column Restriction:** All PHI columns in `OutboxDatabase` (`payload`) and any local read-cache tables store encrypted bytes only. Plaintext columns are restricted strictly to structural routing keys (`id`, `idempotencyKey`, `retryAt`, `status`, `operation`).
  - **Logout Zeroization:** `FlutterSecureStorage.deleteAll()` on sign-out cryptographically shreds the local queue.
- **SQLCipher Architectural Gate:**
  - Today, SQLCipher is **not** in `pubspec.yaml`. If mobile expands beyond outbox payloads to store cached clinical read-models (`OFF-10`), **adopt SQLCipher** (`PRAGMA key` from hardware-wrapped DEK, `PRAGMA cipher_page_size = 4096`) so SQLite pages, WAL, rollback journals, and temp-store files are encrypted at the page layer.
- **Verification Invariants:** (1) Zero plaintext PHI in raw SQLite bytes or WAL on rooted/jailbroken inspection; (2) Physical Android & iOS hardware-backed attestation check passes.

---

## 5. `P-12` Offline Patient Intake Reconciliation with `OFF-01`

### 5.1 Current State (`[IN FLIGHT]` — `BLOCKED — TEST HARNESS`)
- Local-only migrations `20261126000199` (`patient.register` permission), `20261126000200` (`p_request_id` + `patient_registration_requests`), and `20261126000201` (concurrent CNIC `ON CONFLICT`) exist on `:64322` (13/13 pgTAP `patient_registration_idempotency_test`), along with Flutter `OutboxEligibleOp.patientRegister` (`registerPatientOffline`, `patient_register_outbox_test`, `patient_register_restart_test`).
- **Two Architectural Gaps:**
  1. `patient_register` bypasses `api_replay_outbox_write` and lacks a formal `OFF-01` ADR.
  2. `patient_register_replay_test.dart` (real `SupabaseClient` + local `api_register_patient`) is `BLOCKED — TEST HARNESS` (`AuthUnknownException empty 400` from `MissingPluginException` on `shared_preferences` -> `EmptyLocalStorage`).

### 5.2 Reconciliation & Target Contract (`[TARGET DESIGN]`)
1. **Formal `OFF-01` ADR Justification:** `patient_register` is safe for offline queueing because it creates a **net-new unclaimed record** (`user_id IS NULL`) and fails closed on CNIC collision (`cnic_matches_existing_record` / `already_active`) without mutating any existing clinical or consent state.
2. **Idempotency & Concurrency Contract (`...0200`/`...0201`):**
   - `api_register_patient(..., p_request_id uuid DEFAULT NULL)` delegates to `api_register_patient_impl`.
   - **Fail-First Validation:** Auth (`encounter.write OR patient.register`) and `invalid_cnic` (`^\d{13}$`) execute **before** idempotency lookup.
   - `public.patient_registration_requests` keyed by `UNIQUE (request_scope, request_key)` (`scope = 'api_register_patient:uid:facility:key'`) with `request_fingerprint = sha256(normalized_payload)`:
     - Same key + same fingerprint -> `idempotent_replay = true` returning encrypted `claim_code_cipher` (`authz.encrypt_phi`; `patient_claim_codes` remains hash-only).
     - Same key + different fingerprint -> `P0001 idempotency_conflict`.
     - Different key + concurrent identical CNIC -> `ON CONFLICT (value_bidx) WHERE type = 'cnic' DO NOTHING` -> `cnic_matches_existing_record` (zero `23505` leaks, zero partial rows).
3. **Unify Telemetry & Unblock Harness:**
   - Surface `patient_register` failures/conflicts in `api_get_outbox_status()` alongside the 4 canonical ops.
   - Fix `patient_register_replay_test.dart` by injecting a test-only `LocalStorage` / HTTP adapter for GoTrue session hydration.
   - **Release Gate:** Local migrations `...0199-0201` are NOT committed until unmocked Flutter+Supabase replay and physical device-restart tests pass.

---

## 6. Workstation Offline Draft Auto-Save (`G-12`, `G-65`, `[TARGET DESIGN]`)

`apps/hospital-web` currently has **zero** offline/draft persistence (`G-12`), causing encounter notes to be lost on transient clinic Wi-Fi drops.

- **Decoupled Draft Store (`[TARGET DESIGN]`):**
  - `LocalDraftStore` backed by **IndexedDB**, encrypted with a **WebCrypto AES-GCM ephemeral session key**, keyed by `(facility_id, patient_id, encounter_id)`, debounced at **400ms** on form change.
  - **Strict `OFF-01` Compliance:** Drafts are **never** auto-replayed to `api_save_encounter`. Authoritative commits remain strictly online and CAS-guarded (`p_expected_updated_at`, `G-65`).
  - **Status Pill:** `"Draft saved locally · Synced"` vs `"Offline — draft preserved locally, commit paused"`.
  - **Conflict & Purge:** On `409` / `encounter_conflict`, opens side-by-side diff rather than overwriting. Drafts purge automatically on commit success, explicit discard, facility switch, or session revocation/logout.
