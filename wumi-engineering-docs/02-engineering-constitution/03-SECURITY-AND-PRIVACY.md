# Security and Privacy Constitution

Doc ID: WUMI-CON-003 · Version: 2.0 (Consolidated) · Status: **In Force** · Owner: Security Function  
Supersedes: `constitution/08-SECURITY-AND-PRIVACY/SECURITY-CONSTITUTION.md`, `THREAT-MODEL.md`, `ACCESS-CONTROL.md`, `TENANT-ISOLATION.md`, `ENCRYPTION.md`, `PRIVACY.md`

---

## 1. Zero-Trust Threat Model

### 1.1 Adversaries in Scope
| ID | Adversary | Assumed Capability | Primary Mitigations |
|---|---|---|---|
| **A1** | Curious insider (staff) | Valid login + `aal2`, scoped to one facility | Consent gates, `has_patient_access`, loud break-glass, `authz.audit_log` |
| **A2** | Stolen device with live session | Physical handset/browser, unlocked app | `G-19` session revocation, `aal2` step-up on dispense, `G-26` `ColumnCipher` + hardware Keystore |
| **A3** | Careless/malicious integration partner | Valid adapter credential, replay ability | `S-08` isolated adapter identity, `TI-07` single-facility scope, idempotency keys |
| **A4** | External attacker with leaked key | Access to public anon key or leaked secret | RLS + `SECURITY DEFINER`, zero service-role key in clients, CI secret scanning |
| **A5** | Patient probing another patient's chart | Valid patient JWT | `is_patient_self`, `vault_grants`, negative pgTAP tests |
| **A6** | Destructive insider / ransomware | Compromised privileged credential | `G-41` break-glass + two-person approval, `G-05` off-host PITR + separate Vault backup |

### 1.2 Five Trust Boundaries
1. **Device → Network:** Untrusted. TLS enforced in hosted environments (`E-11`); zero tokens in URLs (`S-07`).
2. **Network → PostgREST:** Authenticated JWT, but **JWT claims are never trusted** (`AC-02`). Authority is resolved at call time from `facility_memberships` and `user_coarse_roles`.
3. **RPC → Domain Tables:** Trusted only because `SECURITY DEFINER SET search_path = ''` checks authority **first** (`DB-11`).
4. **Tables → Vault/KMS:** `authz.decrypt_phi` is the sole decryption path (`E-03`).
5. **External Adapter → RPC:** Untrusted external payloads must map into a domain `api_*` RPC (`S-08`).

### 1.3 Core Security & Privacy Rules (`S-01`..`S-08`, `P-01`..`P-12`, `HS-01`..`HS-12`)
- **S-01 / AC-01:** Every security control is enforced in PostgreSQL/server-side; UI hiding is never a control.
- **S-02 / E-13:** Every C4 clinical narrative and C3 sensitive identifier column MUST be `*_cipher bytea`, row-bound (`E-07`), and never returned raw (`DB-16`).
- **S-03:** Every PHI-decrypting read and export MUST be `VOLATILE` and write one `authz.audit_log` row with `x-request-id` correlation.
- **S-04 / HS-02:** Every override (allergy, interaction, break-glass, deny) records actor, timestamp, and non-empty reason (`>= 10` chars for break-glass/deny).
- **S-05 / E-16:** Secrets, peppers, and keys never appear in source, logs, error messages, or migrations.
- **S-06:** Critical CVEs must be patched or removed before the next release.
- **S-07:** Access tokens must never appear in URLs.
- **S-08:** Integrations authenticate as themselves, scoped to one facility (`TI-07`).
- **HS-01 (Wrong-Patient Prevention):** Every write re-resolves `has_patient_access` inside the transaction.
- **HS-03 (Immutable Signed Facts):** Corrections append `encounter_addenda`; signed notes are never overwritten.
- **HS-07 / WF-10:** Shared desks mask CNICs to last 4 digits (`****1234`) + record prefix.

---

## 2. Tenant Isolation & Access Control (`TI-01`..`TI-07`)

**Core Distinction:** The clinical record is **patient-scoped**; access is **facility-scoped**. Isolation is enforced on the read/write path via consent + active membership, not database partitioning.

- **TI-01 / R-04:** Every cross-facility read RPC requires `p_organization_id`; `NULL` raises `invalid_argument`.
- **TI-02:** Cross-facility reads MUST be `api_*` functions, never widening table policies.
- **TI-03 / P-07:** Consent (`consents`, `record_shares`, `vault_grants`) is evaluated at call time; revocation takes effect on the **very next read**.
- **TI-04:** `facility_id IS NULL` in `public.facility_memberships` is reserved exclusively for `super_admin` and is **inert without an active `super_admin_access` grant** (`G-41`).
- **TI-05:** Every PHI/money RPC MUST have a negative cross-tenant pgTAP test (`G-02` target: 100% coverage).
- **TI-06:** Lab/pharmacy inbox items are visible only to the holding or targeted facility.
- **AC-05 / G-19:** Suspension sets `authz.user_coarse_roles.status != 'active'` and calls `authz.bump_perm_version_for_user`; staff-facing session revocation (`api_revoke_user_sessions`) terminates live sessions immediately.

---

## 3. `G-41` `super_admin` Break-Glass & Two-Person Approval

**Zero Standing Cross-Tenant Privilege:** A global `super_admin` (`facility_id IS NULL`) holds **zero ambient access** to any tenant's PHI, billing, or staff mutations.

1. **Time-Boxed Break-Glass Table:** `authz.super_admin_access (id uuid PK, actor_uid uuid NOT NULL, facility_id uuid NOT NULL, reason text NOT NULL CHECK (length(trim(reason)) >= 10), ticket_ref text NOT NULL, granted_at timestamptz NOT NULL DEFAULT now(), expires_at timestamptz NOT NULL, revoked_at timestamptz NULL, CHECK (expires_at > granted_at AND expires_at <= granted_at + interval '4 hours'))`.
2. **Break-Glass RPCs:** `api_grant_super_admin_access(p_facility_id, p_reason, p_ticket_ref, p_ttl_minutes DEFAULT 60)` requires `facility_id IS NULL` + `aal2` MFA + writes `authz.audit_log`. `api_revoke_super_admin_access(p_access_id)` revokes early.
3. **Predicate Hardening:** `authz.current_role_at(p_facility_id)`, `authz.has_permission(p_perm, p_facility_id)`, and `authz.has_facility_access(p_facility_id)` ONLY match `fm.facility_id IS NULL` when `p_facility_id IS NOT NULL` AND an unrevoked, unexpired `authz.super_admin_access` row exists for `(v_user_id, p_facility_id)`. `authz.can_admin_user` removes the unconditional `super_admin` bypass.
4. **Cross-Facility Session Revocation Fix:** `api_revoke_user_sessions(p_target_uid, p_facility_id)` replaces the dead `actor.facility_id = target.facility_id` join with an explicit branch requiring an active `super_admin_access` grant for `p_facility_id` where `p_target_uid` holds membership.
5. **Two-Person Approval (`authz.pending_approvals`):** High-blast-radius mutations (`api_add_membership`, `api_change_membership_role`, `api_admin_set_override`, `api_end_membership` when acting via `super_admin_access` or targeting `super_admin`) require `p_approval_id uuid` approved by a distinct actor (`approved_by <> requested_by`), refusing otherwise with `P0001: approval_required` or `self_approval_forbidden`.

---

## 4. `G-85` Deny-Override Subset Rule (Option B+A)

Because `deny` overrides win over `grant` in `authz.has_permission` (`AC-04`), unguarded `deny` writes allow permanent tenant lockout. `public.api_admin_set_override` enforces:
1. **`super_admin` + Break-Glass Only:** `p_effect = 'deny'` requires `authz.current_role_at(NULL) = 'super_admin'` AND an active `super_admin_access` grant for `p_facility_id` (plus `p_approval_id` if targeting a facility admin). `clinic_admin` is refused with `P0001: not_authorized`.
2. **Subset-of-Own-Permissions Check:** The caller MUST hold `p_permission` (`authz.has_permission(p_permission, p_facility_id)`), refusing with `P0001: cannot_deny_unheld_permission`.
3. **Mandatory Reason & Audit:** `length(trim(p_reason)) >= 10` recorded on the override row and `authz.audit_log`.
4. **Clear Guard & Proof:** `api_admin_clear_override` enforces the same `can_admin_user` + `super_admin_access` gate for `super_admin`-authored denies, verified by `override_deny_test.sql` (6 pgTAP assertions).

---

## 5. Encryption, KMS, Key Rotation & Row Binding (`E-06`..`E-10`, `G-79`, `G-66`)

### 5.1 KMS + Per-Tenant Versioned DEKs (`E-06`, `E-08`, `E-09`, `G-40`)
- `authz.tenant_keys (id uuid PK, organization_id uuid NULL, key_version int NOT NULL, key_id text NOT NULL, kms_key_arn text NOT NULL, wrapped_dek bytea NOT NULL, status text CHECK (status IN ('active','decrypt_only','retired')), created_at timestamptz, rotated_at timestamptz, UNIQUE (organization_id, key_version))`.
- Hosted deployments wrap per-tenant DEKs via managed KMS/HSM; `authz.encrypt_phi_bound(p_plain, p_context, p_org_id)` encrypts with the tenant's `active` DEK version and embeds `<key_version>:<wumi1>.<context-tag>.`. `authz.decrypt_phi` resolves the embedded `key_version` + `org_id` to support zero-downtime `phi_dek_v2+` online rotation (`E-08`).

### 5.2 Context Binding on `*_cipher` Columns (`E-07`, `G-79`, `E-12`)
- **20 `*_cipher` columns total across `public`:**
  - **19 row-bound columns** with `BEFORE INSERT OR UPDATE` triggers: `patient_identifiers.value_cipher` (`trg_patient_identifiers_bind`, context `patient_identifiers|<patient_id>|<type>|value_cipher`) plus **18 clinical narrative/override columns** calling `authz.bind_row_cipher(<column_name>)` (context `<table>|<row_id>|<column_name>`) across `allergy_intolerances`, `conditions`, `diagnostic_reports`, `encounter_addenda`, `encounter_diagnoses`, `encounters`, `medication_dispenses`, `medication_requests`, `observations`, and `service_requests`.
  - **1 idempotent replay column:** `patient_registration_requests.claim_code_cipher` (encrypted via `authz.encrypt_phi` for idempotent registration replay).
- **Envelope & tag format:** `wumi1.<32-char-hex-sha256-tag>.<plaintext>`, where `<tag>` = `authz.phi_context_tag(p_context)` (`substr(encode(extensions.digest(p_context, 'sha256'), 'hex'), 1, 32)`). Cross-row ciphertext swapping raises `P0001: ciphertext_context_mismatch`.
- `authz.phi_binding_report()` MUST return `columns_unbound = []` (with `identifiers_unbound = 0`), verified by cross-row swap negative pgTAP tests. `E-12` gate in `audit_trigger_gate_test.sql` fails if any new `text`/`varchar` clinical narrative column is added without `*_cipher` + binding trigger.

### 5.3 `G-66` Numeric Observations & Plaintext Boundary (`E-10`)
- **Signed Policy (`G-66` Option A):** `observations.value_quantity`, `reference_range_low`, and `reference_range_high` remain plaintext `numeric` so server-side `interpretation` (`N/L/H/LL/HH/A`), unit-safe trends, and `min/avg/max` operate in SQL (verified by `observation_value_encryption_test.sql`).
- **Encryption Priority Order:** (1) `patients` demographics (`given_name`, `family_name`, `birth_date`, `card_token` → `*_cipher` + blind index), (2) all 18 `*_cipher` clinical narratives bound (`G-79`), (3) selective analyte encryption only if mandated by signed customer/regulatory contract.

---

## 6. 100% Read-RPC Rate Limiting (`G-18`) & PHI Log-Hygiene (`G-31`)

### 6.1 Read-RPC Rate Limiting (`G-18` / `G-30`)
- **100% Coverage:** Every `api_get_*`, `api_list_*`, and `api_export_*` RPC MUST be wired to `authz.rate_limit_read(...)`, enforced in CI by `read_limits_coverage_test.sql` (zero unwired read RPCs).
- **Tiered Cost Buckets:** Expensive exports (`api_export_fhir_bundle`) use a dedicated strict export bucket.
- **Eliminating `perm_catalog` Exhaustion:** Replace the 300/hr `perm_catalog` bottleneck with request-scoped / 60s facility-scoped capability caching in Next.js + a higher per-user burst ceiling (e.g., 3,000/hr) in `authz.rate_limit_read` so multi-tab clinic desks and E2E suites never trip false 429s.
- **Auth Edge Throttling (`G-30`):** Per-IP and per-actor throttling is required at the edge/gateway for login/MFA endpoints.

### 6.2 PHI Log-Hygiene (`G-31` / `OBS-02` / `HS-08`)
- Logs may contain `request_id`, `actor_id`, `facility_id`, `route`, `rpc`, `refusal_code`, and `ms`. Logs MUST NEVER contain patient names, CNICs, phones, note text, result values, or medication names.
- Enforced automatically by `apps/hospital-web/scripts/check-phi-logs.mjs` (including planted-violation self-test) in `npm run lint` and by `tenant_rpc_gate_test.sql`.
