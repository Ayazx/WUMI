# Database and API Standards

Doc ID: WUMI-CON-001 · Version: 2.0 (Consolidated) · Status: **In Force** · Scope: `wumi-health/supabase/`, `public.api_*` RPCs, Next.js `/api/*` route handlers, and client codegen.  
Supersedes: `constitution/03-ENGINEERING/DATABASE-STANDARDS.md`, `API-STANDARDS.md`

---

## 1. Schema Architecture & Ownership

| Schema | Owns | May Be Written By |
|---|---|---|
| `public` | Domain tables, `api_*` RPC surface | `SECURITY DEFINER` RPCs only (clients have zero write policies on PHI/money) |
| `authz` | Permissions, role helpers, `audit_log`, `tenant_keys`, `super_admin_access`, `pending_approvals`, PHI crypto | `SECURITY DEFINER` functions |
| `vault` | Root/symmetric key material (`vault.secrets`) | Supabase Vault / KMS unwrap / controlled migration only |
| `auth`, `storage` | Supabase-managed identity & buckets | Supabase |

---

## 2. Table Rules (`DB-01`..`DB-08`)

- **DB-01 (Identity & Timestamps):** Every domain table has `id uuid DEFAULT gen_random_uuid() PRIMARY KEY`, `created_at timestamptz NOT NULL DEFAULT now()`. Clinical rows carry `updated_at timestamptz NOT NULL DEFAULT now()` maintained by a DB trigger, never by the client.
- **DB-02 (Encrypted PHI Columns):** Every clinical narrative or sensitive identifier column is `*_cipher bytea` (`S-02`), bound via `authz.bind_row_cipher()` (`E-07`/`G-79`), and read only through `authz.decrypt_phi` inside an authority-checked RPC.
- **DB-03 (RLS & Coverage Gate):** Every table has RLS enabled and named policies `p_<table>_<action>_<scope>`. `audit_trigger_gate_test.sql` and `tenant_rpc_gate_test.sql` fail CI if any PHI table is uncovered.
- **DB-04 (Money Tables Read-Only to Clients):** `invoices`, `invoice_lines`, `payments`, `rail_rates`, `rails_entries`, `settlement_batches`, and `settlement_batch_items` carry `SELECT` policies only — zero client `INSERT`/`UPDATE`/`DELETE` policies.
- **DB-05 (Append-Only Ledgers):** `authz.audit_log` and `public.rails_entries` have no `UPDATE` or `DELETE` path (enforced by triggers `audit_log_no_mutate`, `audit_log_no_truncate`). Corrections are compensating rows. Direct `DELETE` on `public.observations` is revoked (`REVOKE DELETE`, `FOR DELETE` policy dropped); clinical retractions use `api_retract_observation` (`status = 'entered-in-error'`).
- **DB-06 (Explicit Foreign Keys):** All relationships use real FKs. `ON DELETE RESTRICT` is mandatory for clinical and financial records (`invoices`, `identity_verifications`, `encounters`); `ON DELETE CASCADE` is restricted to non-clinical join tables and never used to bypass retention/legal-hold rules (`G-44`/`G-50`).
- **DB-07 (Text + CHECK Statuses):** Status columns use `text` with an explicit `CHECK (...)` constraint, never PostgreSQL `ENUM` types.
- **DB-08 (Versioned Reference Data):** Reference data (`codes`, `drug_interactions`, `service_catalog`, `unit_map`) is seeded via migrations or `seed.sql`, never edited in place in a live database.

---

## 3. Function & `SECURITY DEFINER` Rules (`DB-09`..`DB-16`, Reconciling `DB-11` & `SQL-02`)

- **DB-09 (Naming & Exposure):** Public RPCs are named `public.api_<verb>_<noun>`. Internal helpers live in `authz.*` or `private_*` and are `REVOKE ALL ON FUNCTION ... FROM PUBLIC, anon, authenticated`.
- **DB-10 (Parameter Prefixing):** Every RPC parameter MUST use the `p_` prefix (`p_organization_id`, `p_patient_id`, `p_idempotency_key`) so column names never shadow parameters.
- **DB-11 (Authority-Check-FIRST — Reconciles `DB-11` & `SQL-02`):** Every `SECURITY DEFINER` function MUST declare `SET search_path = ''` (or explicit schema-qualified references with empty search path) and MUST execute caller authentication (`auth.uid() IS NOT NULL`), active status (`authz.is_active`), facility/role permission (`authz.has_permission`), and patient access (`authz.has_patient_access`) as its **FIRST executable statements** before any table `SELECT`, `FOR UPDATE` lock, or state mutation.
  - *Amended Rule (`SQL-02` superseded):* Placing authority checks at the end of a mutating function is **strictly forbidden** and blocked by `tenant_rpc_gate_test.sql`.
- **DB-12 (Machine-Readable Refusals):** Refusals raise `EXCEPTION` with `ERRCODE = 'P0001'` and a canonical refusal code from §6.
- **DB-13 (Audit Verb Vocabulary):** Audit actions MUST be one of `INSERT | UPDATE | DELETE | READ | EXPORT` (`audit_log_action_check`).
- **DB-14 (`VOLATILE` for Audited Reads):** Any function that writes to `authz.audit_log` — including read and export RPCs (`S-03`, `G-87`) — MUST be declared `VOLATILE`.
- **DB-15 (Transactional Locking for Money):** Money-mutating RPCs run in a single transaction and acquire `SELECT ... FOR UPDATE` on the parent row (`invoices`, `settlement_batches`) before checking balances or inserting entries.
- **DB-16 (Zero Ciphertext Return):** No `api_*` RPC may ever return a `*_cipher` column to a client.

---

## 4. Migration, Pagination & Query Rules (`DB-17`..`DB-27`)

- **DB-17 (Monotonic Numbered Migrations):** Filenames follow `YYYYMMDDNNNNNN_description.sql`. Never edit an already-applied migration.
- **DB-18 (Additive-First Changes):** Column drops/renames require an ADR and a two-step expand-and-contract deploy.
- **DB-19 (Idempotent Backfills):** Any data backfill inside a migration must be guarded (`WHERE col IS NULL` or `ON CONFLICT DO NOTHING`).
- **DB-20 (Schema Acceptance):** `npx supabase db reset && npx supabase test db` green + local stack exercise (`R-07`, `R-19`).
- **DB-21 (Foreign Key Indexing):** Every foreign key used in a list or join query MUST have a covering index.
- **DB-22 (Mandatory Keyset Pagination):** High-volume list RPCs MUST use keyset (seek) pagination (`p_before timestamptz`, `p_before_id uuid`, `p_limit int DEFAULT 50 CHECK (p_limit BETWEEN 1 AND 200)`) ordered deterministically by `(created_at DESC, id DESC)`. Unbounded queries and deep `OFFSET` scans on clinical/ledger tables are forbidden (`R-16`).
- **DB-23 (Explicit Projections):** `SELECT *` is forbidden in client-facing RPCs (`SQL-04`).
- **DB-24 (Query Plans):** Slow RPCs are diagnosed with `EXPLAIN (ANALYZE, BUFFERS)` recorded in the PR.
- **DB-25..DB-27 (Tenant Isolation):** Every cross-facility read requires `p_organization_id` (`NULL` raises `invalid_argument`); membership is checked via `authz.is_active(auth.uid(), p_organization_id)` at call time (never JWT claims); every PHI/money RPC requires a negative cross-tenant pgTAP test.

---

## 5. API Contract & Codegen Standards (`API-01`..`API-16`)

### 5.1 Surface & Rules (Uniquely Numbered)
- **API-01 (Stable Contract):** RPC argument names and `P0001` refusal codes are public contract.
- **API-02 (JSON Envelope):** Every `api_*` RPC returns a JSON object (`{ok: true, ...}` on success) and raises `P0001` on refusal — never `{ok: false}` with HTTP 200.
- **API-03 (Complete Refusal Vocabulary):** See §6.
- **API-04 (Write Auditing):** Every clinical/financial mutation writes one `authz.audit_log` row with `request_id` correlation.
- **API-05 (Read Auditing):** PHI-decrypting reads and exports are `VOLATILE` and audited (`S-03`).
- **API-06 (Bounded Lists):** All list RPCs enforce `DB-22` keyset pagination.
- **API-07 (No Sensitive Leaks):** Never return `*_cipher`, raw full CNICs on shared lists, or another patient's identifiers.
- **API-08 (Canonical Wire Types):** Timestamps are ISO-8601 UTC strings; money is integer minor units (`paisa`, `bigint`); counts are integers.
- **API-09 (Mandatory Idempotency — Reconciles `G-32`):** Every money-moving (`api_record_payment`, `api_record_settlement_outcome`), billed external call (`api_start_identity_verification`), or replayable registration (`api_register_patient`) RPC MUST require a non-null `p_idempotency_key uuid` (or `p_request_id`) backed by a `UNIQUE (organization_id, idempotency_key)` constraint. Replaying the same key with the same payload fingerprint returns the original receipt (`idempotent_replay: true`); reusing the key with different parameters raises `P0001: idempotency_conflict` / `idempotency_key_reused`.
- **API-10 (Two-Phase External Calls):** External integrations split into a request RPC (permission, consent, idempotency, `pending`) and an outcome RPC (adapter-only, immutable terminal states).
- **API-11 (HTTP Route Auth):** Next.js `/api/*` route handlers authenticate exclusively from `@supabase/ssr` `httpOnly` session cookies — never from body-supplied `user_id` or `organization_id`.
- **API-12 (HTTP Route Envelope & Status):** Route handlers validate inputs before calling RPCs and return `{data, error: null}` or `{data: null, error: {code, message}}` with true HTTP status codes (§6) — never HTTP 200 with `{error}`.
- **API-13 (No Internal Secrets in Responses):** Never expose service-role keys, internal stack traces, or raw SQL errors in HTTP responses.
- **API-14..API-16 (Versioning & Deprecation):** Breaking RPC changes ship as `api_v2_*` (or `/api/v2/*`); deprecated RPCs log one warning per actor per day and remain active for at least one full release cycle before removal via ADR.

### 5.2 Automated RPC-to-TypeScript / Dart Codegen Standard
Manual per-call-site typing of 140+ `api_*` RPCs (`TS-02`) is a contract-drift hazard.
- **Pipeline:** CI and local schema workflows run a deterministic generator (`supabase gen types` + RPC signature extractor) producing:
  1. `apps/hospital-web/src/lib/rpc.generated.ts` (typed arguments, return shapes, and `RefusalCode` union).
  2. `wumi-health/lib/core/api/rpc_contracts.g.dart` (immutable Dart request/response DTOs).
- **Enforcement:** Hand-edited generated files are rejected; CI fails if `git diff` detects stale generated contracts after a migration.

---

## 6. Complete `P0001` Refusal-to-HTTP Mapping Table

| `P0001` Refusal Code | HTTP Status | Server Action `?err=` | Meaning | Required UI Behaviour |
|---|---|---|---|---|
| `not_authenticated` | `401` | `not_authenticated` | Missing or expired session | Redirect to `/login` |
| `step_up_required` / `aal2_required` | `401` | `step_up_required` | AAL2 / step-up MFA expired | Open inline `StepUpAuthDialog` (`G-59`), freeze payload, replay on success |
| `insufficient_authority` / `not_authorized` | `403` | `not_authorized` | Missing role, permission, or active status | Persistent error banner; no retry |
| `approval_required` / `self_approval_forbidden` | `403` | `approval_required` | `G-41` two-person approval missing or self-approved | Prompt for second approver (`pending_approvals`) |
| `cannot_deny_unheld_permission` | `403` | `cannot_deny_unheld_permission` | `G-85` caller attempted to deny/grant unheld perm | Persistent error banner; no retry |
| `consent_required` / `consent_invalid` | `403` | `consent_required` | Patient has not granted required category/identity consent | Banner explaining missing scope + consent grant/break-glass path |
| `patient_on_legal_hold` | `403` | `patient_on_legal_hold` | `G-50` active legal hold blocks erasure/retraction | Persistent banner; contact compliance/CSO |
| `facility_writes_frozen` | `423` | `facility_writes_frozen` | `G-52` facility write-freeze kill switch active | Banner: "Facility writes paused for incident" |
| `invalid_argument` / `invalid_cnic` | `400` | `invalid_argument` | Malformed input, `NULL` org, or bad unit | Inline field validation error |
| `idempotency_key_required` / `baseline_required` | `400` | `baseline_required` | Missing `idempotency_key` (`G-32`) or `baseVersion` (`G-27`) | Client bug alert or route to conflict review |
| `not_found` | `404` | `not_found` | Record absent or not visible under RLS/consent | "No matching record" empty state |
| `conflict` / `already_claimed` / `not_arrivable` | `409` | `conflict` | CAS `updated_at` mismatch, slot taken, or inbox claimed | Re-read server state; show diff or next free slot |
| `idempotency_key_reused` / `idempotency_conflict` | `409` | `idempotency_conflict` | Same key reused with different payload/amount | Persistent banner + support escalation |
| `cnic_matches_existing_record` / `already_active` | `409` | `cnic_exists` | `P-12` registration matched existing patient | Route to existing patient lookup / claim flow |
| `contraindicated_blocked` / `interaction_override_forbidden` | `422` | `contraindicated_blocked` | `G-82` drug interaction / allergy safety hard-stop | Clinical safety banner naming hazard (`CS-02`); block dispense |
| `ciphertext_context_mismatch` | `422` | `security_error` | `E-07`/`G-79` AAD tag mismatch (tamper signal) | Security alert; abort render; no retry |
| `rate_limit_exceeded` | `429` | `rate_limit_exceeded` | `G-18`/`G-30` read/write/break-glass rate limit hit | Retry-After backoff notice |
| `verification_unavailable` | `503` | `verification_unavailable` | External registry (`nadra_nishan`) disabled/down | Non-blocking: save as `unverified` (`ID-09`) |

### 6.1 Wave-13 additions (2026-12-07)

Codes added by wave-13 migrations `…000261`–`…000268` (frozen in `WAVE13-CONTRACTS.md §3`), plus codes the rows above did not yet list that wave 13 reuses. The server action `?err=` value is the code itself. Codes already in the table above keep their row (`not_authenticated`, `not_authorized`, `aal2_required`, `invalid_argument`, `idempotency_conflict`, `cnic_matches_existing_record`).

| `P0001` Refusal Code | HTTP Status | Track | Meaning | Required UI Behaviour |
|---|---|---|---|---|
| `rate_limited` | `429` | all | Same as `rate_limit_exceeded`; the name `authz.rate_limit` and `authz.rate_limit_public` raise | Retry-After backoff notice. Claim search never shows it (enumeration-safe `no_match`, H-1) |
| `version_conflict` | `409` | all | `p_base_version` no longer matches (compare-and-set) | Re-read and show the current version before retry |
| `reason_required` | `400` | T3, T4, T8 | A decision or switch needs a written reason | Inline error on the reason field |
| `evidence_required` | `422` | T1, T3, T4 | A desk claim, approval or publication is missing its recorded evidence | Inline error naming the missing evidence |
| `invalid_decision` | `400` | T3, T6 | Decision value not in the allowed list | Client bug alert |
| `invalid_status` | `400` | T2 | Section status not `skipped` or `declined` | Client bug alert |
| `invalid_entry_answer` | `400` | T1 | Entry answer not in the allowed list | Client bug alert |
| `invalid_onboarding_path` | `400` | T1 | Onboarding path not in the allowed list | Client bug alert |
| `illegal_onboarding_transition` | `409` | T1 | The onboarding step is not allowed from the current state | Re-read onboarding state and render `next_step` |
| `minimum_identity_required` | `422` | T1, T2 | Minimum identity must be saved first | Route to the minimum-identity step |
| `invalid_identifier` | `400` | T1 | CNIC, B-form or passport format is wrong (checked before any lookup) | Inline field error |
| `otp_expired` | `422` | T1 | The record-phone code expired | Offer a new code or the in-person path |
| `claim_assist_not_pending` | `409` | T1 | The desk claim was already completed, cancelled or expired | Refresh the reception claims list |
| `invalid_section` | `400` | T2 | Intake section key not in the frozen list | Client bug alert |
| `invalid_section_payload` | `400` | T2 | Section payload failed validation (`detail` names the key path) | Inline error on that field |
| `uncoded_entry_requires_description` | `422` | T2 | A free-text history entry with no code needs a description | Inline field error |
| `invalid_mode` | `400` | T2 | Intake submit mode not allowed | Client bug alert |
| `invalid_reconcile_table` / `invalid_reconcile_action` | `400` | T2 | Reconciliation target or action not in the allow-list | Client bug alert |
| `not_patient_reported` | `409` | T2 | Only patient-reported rows can be reconciled | Refresh the reported-history list |
| `invalid_document_kind` | `400` | T3 | Credential document kind not allowed | Inline error on the upload |
| `file_too_large` | `413` | T3 | Upload exceeds the size limit | Inline error with the limit |
| `unsupported_mime` | `415` | T3 | Upload type not allowed | Inline error listing allowed types |
| `not_pending_practitioner` | `403` | T3 | Caller is not a pending practitioner applicant | Route to `/join` |
| `specialty_required` / `dental_specialty_required` / `medical_specialty_required` | `422` | T3 | At least one valid PMDC specialty for the practice type is needed | Inline error on the specialty picker |
| `specialty_not_bookable` | `422` | T3 | Specialty code is not a bookable catalogue row | Inline error on the specialty picker |
| `qualification_evidence_required` | `422` | T3 | Each claimed specialty needs its qualification and certificate | Inline error on that specialty |
| `invalid_registration_number` | `400` | T3 | PMDC registration number format is wrong | Inline field error |
| `duplicate_open_request` | `409` | T3 | An open verification request already exists | Route to `/practice/setup/status` |
| `self_review_forbidden` | `403` | T3 | Reviewer is the submitter | Persistent banner; another reviewer must act |
| `no_verified_specialty` | `422` | T3 | Approval with no verified specialty | Request info instead of approving |
| `illegal_verification_transition` | `409` | T3 | The verification decision is not allowed from the current status | Re-read the request |
| `invalid_profile_field` / `invalid_practice_field` | `400` | T3 | A profile or practice field failed validation | Inline field error |
| `prohibited_claim` | `422` | T3, T4 | Profile copy breaks the PMDC Code of Ethics word list (reg. 31, reg. 8(2)) | Inline error naming the phrase |
| `profile_incomplete` | `422` | T3, T4 | Publication needs the fields in `missing` | Checklist of missing fields |
| `practitioner_not_verified` | `409` | T3, T4 | The practitioner has no approved, unexpired verification | Banner; no publish button |
| `listing_not_found` | `404` | T4, T6 | Listing missing, unpublished or suspended (one code for all, so nothing is revealed) | Public "not found" page |
| `invalid_red_flag_code` | `400` | T5 | Red-flag code not in the catalogue | Client bug alert |
| `session_not_found` | `404` | T5 | Navigator session missing or not the caller's | Restart the navigator |
| `session_closed` | `409` | T5 | Navigator session already finalised | Show the saved result |
| `invalid_answer` | `400` | T5 | Answer does not fit the question | Inline error on the question |
| `too_many_questions` | `422` | T5 | Question budget used up | Finalise with what was answered |
| `appointment_not_yours` | `403` | T5 | Summary can only be shared to the caller's own appointment | Persistent banner |
| `feature_disabled` | `403` | T4, T5, T6 | The feature flag behind this call is off | Hide the feature; show `[DESIGN ONLY]` copy where it is described |
| `schema_invalid` | `422` | T5 | Model output failed the output schema; the deterministic fallback is used | None for the patient; logged for the evaluation set |
| `no_approved_analyzer_policy` | `422` | T6 | The lab has no approved analyzer policy for that test | Inline error on the offering |
| `invalid_offering_field` | `400` | T6 | An offering field failed validation | Inline field error |
| `order_required` | `422` | T6 | The test needs a clinician order | Explain and link to booking a doctor |
| `self_order_disabled` | `403` | T6 | Self-ordering is off (`lab_self_order` or the lab's opt-in) | Explain and link to booking a doctor |
| `home_collection_unavailable` | `422` | T6 | The lab does not collect at that address | Offer a lab visit |
| `address_required` | `400` | T6 | Home collection needs an address | Inline field error |
| `booking_not_cancellable` / `booking_not_pending` / `booking_not_confirmed` | `409` | T6 | The lab booking is not in the state the action needs | Refresh the booking |
| `already_accessioned` | `409` | T6 | Specimens were already accessioned for this booking | Open the existing accession |
| `unknown_flag` | `404` | T8 | Feature switch key does not exist (keys come only from migrations) | Persistent banner |
| `unknown_role` | `400` | T8 (existing RPC) | Role not in the permission catalogue | Inline error on the role select |
| `cannot_change_own_role` / `cannot_end_own_membership` | `403` | T8 (existing RPC) | An administrator cannot change or end their own membership | Actions hidden on the admin's own row; banner if reached |
| `cannot_grant_super_admin` | `403` | T8 (existing RPC) | Only a platform super admin can grant `super_admin` | Persistent banner |
| `append_only` | `409` | T8 | Attempt to rewrite the feature-switch change ledger (database callers only) | None in the UI |
| `request_changed` / `request_conflict` | `409` | T5, T6 | A request id was reused with a different payload (T5 and T6 names for `idempotency_conflict`) | Reload; mint a new request id |
| `slug_taken` | `409` | T4 | Another listing already uses that web address | Inline error on the slug field |
| `prompt_not_published` | `503` | T5 | The AI prompt is still a draft in the registry | Fall back to the category list |
| `ai_budget_exceeded` | `429` | T5 | Per-user or platform AI call budget for the day is spent | Fall back to the category list |
| `order_not_bookable` | `409` | T6 | The doctor's order cannot be booked at a lab (wrong status or not the patient's) | Refresh the order list |
| `order_already_booked` | `409` | T6 | The order already has a live lab booking | Open the existing booking |
| `test_not_offered` | `422` | T6 | The chosen lab does not publish that test | Pick another lab or test |
