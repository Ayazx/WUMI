# System Architecture — Wumi Health

> **Document Class:** Canonical Architecture Specification (`01-architecture/SYSTEM-ARCHITECTURE.md`)  
> **Status Vocabulary:** `[SHIPPED]` (implemented & verified in repo/local stack) · `[IN FLIGHT]` (partial, local-only, or blocked on harness/decision) · `[TARGET DESIGN]` (finalized world-class target architecture) · `[UNVERIFIED]` / `[PENDING LEGAL]` (explicitly unproven or unsigned)  
> **Authority:** Reconciles `wumi-platform/docs/constitution/02-ARCHITECTURE/SYSTEM-ARCHITECTURE.md` (`WUMI-ARCH-001`), `ADR-0001`, `ADR-0016`, `PRODUCT-READINESS-MASTER.md`, and principal architecture upgrades.

---

## 1. Executive Summary & Architectural Invariants

Wumi Health is a **database-authoritative, multi-tenant, patient-held digital health platform** designed for Pakistan-first clinic operations and regional expansion (MENA/KSA, US/EU). Its core architectural thesis is **single source of clinical, financial, and authorization truth in PostgreSQL**:

1. **Zero Client Trust (`WUMI-ENG-001` R-01..R-08):** `[SHIPPED]` All business rules, tenant isolation, consent evaluation, clinical safety checks, and money math execute inside PostgreSQL `SECURITY DEFINER SET search_path = ''` RPCs (`public.api_*`) and Row-Level Security (RLS) policies. Neither Flutter nor Next.js may duplicate domain rules or hold authoritative state.
2. **No Service-Role Bypass in Application Surfaces:** `[SHIPPED]` `apps/hospital-web` uses only the caller's Supabase session (`anon` key + user JWT). There is no service-role client in the workstation.
3. **Patient-Held, Longitudinal Record:** `[SHIPPED]` Patients are not partitioned by facility. A patient has one canonical UUID (`patients.id`) and a longitudinal record; facilities see only what active `consents`, open treatment encounters, or audited `break_glass_grants` permit at read time.
4. **Strict Offline Clinical Boundary (`OFF-01`/`OFF-02`):** `[SHIPPED]` High-stakes clinical and financial writes (encounters, orders, lab releases, dispenses, payments) are **never** queued offline.
5. **Immutable Audit Trail:** `[SHIPPED]` `authz.audit_log` is append-only, enforced by row-level (`audit_log_no_mutate`) and statement-level (`audit_log_no_truncate`) triggers, with no `SELECT` granted to clients.

---

## 2. System Topology

```mermaid
flowchart TB
    subgraph Surfaces["Application Surfaces"]
        FL["Flutter Mobile App<br/>(wumi-health: Android & iOS)<br/>Patient + Staff Handset<br/>Drift + ColumnCipher [IN FLIGHT]"]
        FD["Flutter Desktop<br/>[TARGET DESIGN: Selective Kiosks]<br/>USB Scanner / Thermal Printer"]
        WEB["Hospital Workstation<br/>(wumi-platform/apps/hospital-web)<br/>Next.js RSC + Server Actions<br/>17 Shell Routes + Receipt"]
        PUB["Public Marketing Site<br/>(wumi-health-launchpad)<br/>wumihealth.com [FROZEN]"]
    end

    subgraph Edge["Edge / Gateway Layer"]
        MW["Next.js Middleware<br/>Auth / AAL2 / Outage -> /unavailable<br/>+ x-request-id & Server-Timing [TARGET DESIGN]"]
        FHIR["FHIR R4 Facade (/fhir/r4/*)<br/>CapabilityStatement / $validate [TARGET DESIGN]"]
        AIGW["AI Gateway (/ai/v1/*)<br/>11-Step Pipeline + PII Scrubber [TARGET DESIGN]"]
    end

    subgraph Kernel["PostgreSQL / Supabase Kernel (wumi-health)"]
        GT["GoTrue (Auth + TOTP AAL2)"]
        PR["PostgREST -> public.api_* RPCs"]
        AUTHZ["authz.* Schema<br/>is_active, has_permission, has_patient_access<br/>super_admin_access [TARGET DESIGN]"]
        DATA["Domain Tables (60+ Public Tables, RLS)<br/>patients, encounters, observations, invoices, rails_entries"]
        CRYPTO["pgcrypto + Vault / KMS<br/>*_cipher + authz.bind_row_cipher<br/>phi_dek_v2 per-tenant [TARGET DESIGN]"]
        AUDIT["authz.audit_log (Append-Only)"]
    end

    FL -->|supabase-js / Dart + Outbox| PR
    FL -->|Auth / MFA| GT
    FD -.->|supabase-js / Dart| PR
    WEB --> MW --> PR
    WEB --> MW --> GT
    FHIR --> PR
    AIGW --> PR
    PR --> AUTHZ --> DATA
    DATA --> CRYPTO
    DATA --> AUDIT
```

---

## 3. Application Surfaces & Stack (`ADR-0001`)

| Surface | Repo & Path | Stack | Ownership & Boundaries | Status |
|---|---|---|---|---|
| **Mobile App** | `wumi-health` (`lib/`) | Flutter (Android + iOS), Drift SQLite, `ColumnCipher`, `supabase_flutter` | Patient handset (records, consents, QR health card, outbox) + staff mobile handset. | `[SHIPPED]` core; `[IN FLIGHT]` P-12 / G-26 / G-27 |
| **Hospital Workstation** | `wumi-platform` (`apps/hospital-web`) | Next.js App Router (RSC + Server Actions), TypeScript (5 runtime deps), Tailwind | High-throughput clinic/lab/pharmacy/billing desk: 17 `(shell)` routes, `/billing/[id]/receipt`, 2 thin `/api/v1/*` routes (`patients/lookup`, `worklist`), `/api/patients/[id]/export`. | `[SHIPPED]` (synthetic/seeded); `[TARGET DESIGN]` UX/RTL/offline drafts |
| **Flutter Desktop** | `wumi-health` | Flutter Desktop | Reserved strictly for hardware-bound kiosks (instrument serial interfaces, dedicated thermal label printers, offline shifts). | `[TARGET DESIGN]` |
| **Public Website** | `wumi-health-launchpad` | React + Vite + Tailwind v3 + shadcn (Vercel) | Marketing site (`wumihealth.com`). **Frozen; strictly separate from product.** | `[SHIPPED]` (frozen) |
| **Engineering Runtime** | `wumi-hive` | Node.js + OpenCode + dedicated Postgres (`:64330`) | Internal agentic dev/QA runtime (`hive` schema). Isolated from product DB (`:64322`). | `[SHIPPED]` (internal) |

> **Rule (`ADR-0001`):** Two frontend languages (Dart + TypeScript) are maintained intentionally. Any business rule needed in both **must** live in PostgreSQL (`public.api_*` RPCs), never duplicated in Dart and TypeScript.

---

## 4. Multi-Tenancy & Facility Isolation

### 4.1 Tenant Model (`[SHIPPED]`)
- **Tenant Unit:** `organizations` / `facilities` (`facility_memberships(user_id, organization_id, role, valid_from, valid_until)`).
- **Authoritative Resolution (`ADR-0016`, `MASTER-006/007`):**
  - The workstation resolves the caller's memberships exclusively via `public.api_get_my_facilities()` (`...0188`), persisting the chosen `organization_id` in the `wumi_active_org` session cookie (`lib/facility-context.ts`).
  - `NULL` `p_organization_id` is **never** "all facilities" (`TI-01`). `api_get_clinician_worklist(p_organization_id)` (`...0194`) fails closed on `NULL` when the caller has 0 or >1 memberships.
  - Switching facilities clears all patient-scoped context cookies (patient ID, encounter ID, invoice ID, inbox selection) and recomputes nav capabilities.
- **Residual Known Limit (`MASTER-006`):** ID-keyed PHI routes (`/patients/[id]`, `/visits/[id]`, `/lab/[orderId]`, `/billing/[id]/receipt`, `/api/patients/[id]/export`) authorize by DB membership/consent at read time rather than restricting to the currently selected facility cookie.

### 4.2 Patient Record vs. Tenant Partitioning (`[SHIPPED]`)
- `patients` rows are **not** owned by a single facility. A patient treated at Facility A and Facility B has one `patients.id` (and merged duplicates link via `patients.merged_into` + `public.patient_root(uuid)`, `ADR-0012`).
- Cross-facility clinical visibility is governed at read time by `authz.has_patient_access(p_patient_id, p_category)` checking:
  1. Patient self-access (`patients.user_id = auth.uid()`),
  2. Active treatment encounter (`in-progress` at caller's facility),
  3. Active `consents` grant (`Denial always wins`), or
  4. Active `break_glass_grants` (reason `>= 10` chars, `<= 3/hour`, audited, visible to patient via `api_get_my_access_history`).

---

## 5. Authentication, MFA & Authorization

### 5.1 Authentication & Step-Up (`aal2`) (`[SHIPPED]`)
- **Identity Provider:** Supabase GoTrue (`auth.users`).
- **AAL2 Step-Up:** High-risk actions (`api_dispense_medication`, `publish_report`, `break_glass_grants`, and target `api_approve_settlement_batch`) require `aal2` MFA / fresh `p_stepup_password` verification.
- **Session Revocation:** `api_list_my_sessions()` and `api_revoke_user_sessions()` (`[SHIPPED]` for self; `[TARGET DESIGN]` for `G-41` cross-facility admin fix).

### 5.2 Database RBAC & Overrides (`[SHIPPED]` with `[TARGET DESIGN]` Hardening)
- **9 Database Roles (`authz.is_known_role`):** `patient`, `clinic_admin`, `doctor`, `hospital_admin`, `lab_admin`, `lab_technician`, `nurse`, `pharmacist`, `super_admin`.
  - Note: There is **no** `receptionist` role in `facility_memberships`. Front-desk duties map to `nurse` or `clinic_admin` (with `patient.register` in local-only `...0199`).
  - `patient` never holds a `facility_memberships` row (`AC-09`).
- **Catalog Permissions:** 18 permissions in `authz.permissions` (plus `patient.register` local-only `...0199`).
- **Per-User Overrides (`user_permission_overrides`):** Supports `grant` and `deny`. **`deny` always wins** in `authz.has_permission(p_perm, p_org_id)`.
- **Nav Capability Projection (`...0186`):** `api_get_my_dashboard_capabilities(p_organization_id)` returns 15 fixed route-level booleans. UI visibility is strictly a courtesy (`AC-01`/`S-6`); every RPC re-evaluates `authz.is_active`, `authz.has_permission`, and `authz.has_patient_access`.

---

## 6. Target World-Class Architecture Upgrades

All gaps identified in the platform audit are resolved below with explicit status tags and concrete interfaces.

### 6.1 Security, Access Control & Governance Hardening

| Upgrade | Current State | Target World-Class Design & Contracts | Status |
|---|---|---|---|
| **DB-11 vs SQL-02 Fail-First Authority Gate** | `DB-11` requires authz first; `SQL-02` allowed late checks. | Every `SECURITY DEFINER SET search_path=''` RPC MUST execute `auth.uid() IS NULL` + `authz.is_active` / `has_permission` / `has_patient_access` as the **first** executable block before any read, lock, or DML. Enforced by `tenant_rpc_gate_test.sql` AST/meta-gate; `SQL-02` amended. | `[TARGET DESIGN]` |
| **G-41: Time-Boxed `super_admin` Break-Glass & Two-Person Approval** | Global `super_admin` (`facility_id IS NULL`) unconditionally reaches 30 RPCs across all tenants; `api_revoke_user_sessions` has a dead `actor.facility_id = target.facility_id` join. | Zero ambient cross-tenant privilege. Add `authz.super_admin_access (id, actor_uid, facility_id, reason >= 10 chars, ticket_ref, granted_at, expires_at <= +4h, revoked_at)` via `api_grant_super_admin_access` (requires `aal2`). Predicate helpers (`current_role_at`, `has_permission`, `has_facility_access`, `can_admin_user`) require an active `super_admin_access` row. High-blast-radius mutations (`api_add_membership`, `api_change_membership_role`, `api_admin_set_override`, `api_end_membership` for `super_admin`) require `authz.pending_approvals` (`approved_by <> requested_by`). Fix `api_revoke_user_sessions` join. | `[TARGET DESIGN]` |
| **G-85: Deny-Override Subset & `super_admin` Restriction** | `api_admin_set_override` checks subset on `grant` only, allowing tenant lockout via `deny` on `staff.manage`. | Adopt Option B+A: `p_effect = 'deny'` restricted to `super_admin` with active `super_admin_access`, mandatory `p_reason >= 10 chars`, and subset-of-own-permissions check (`cannot_deny_unheld_permission`). Verified by `override_deny_test.sql` (6 pgTAP assertions). | `[TARGET DESIGN]` |
| **E-06..E-10 / G-79: KMS Envelope, Per-Tenant DEKs & 18-Column Cipher Binding** | Single `phi_dek_v1` in `vault.secrets`; `authz.bind_row_cipher` bound only to `patient_identifiers` (17 `*_cipher` columns unbound); numeric observations & demographics plaintext. | 1) `authz.tenant_keys (organization_id, key_version, kms_key_arn, wrapped_dek, status)` with `phi_dek_v2` online rotation (dual-read, write-new). 2) Apply `authz.bind_row_cipher` (`wumi1.<table_name>.<row_id>.<patient_id>.<col>.`) to all **18** `*_cipher` columns (`authz.phi_binding_report()` returns `unbound_columns = 0`). 3) Sign `G-66` Option A (keep numeric `observations.value_quantity` comparable in SQL; prioritize `patients` demographics encryption next). | `[SHIPPED]` on `patient_identifiers`; `[TARGET DESIGN]` on 17 cols + KMS |
| **G-42 / G-44 / G-50: Retention, Erasure & Legal Hold** | Direct `DELETE` allowed on `observations` (`...0033`); retention/erasure/legal-hold unsigned `[PENDING LEGAL]`. | Drop `FOR DELETE` policy & `REVOKE DELETE ON public.observations`. Route retractions through `api_retract_observation` (`status='entered-in-error'`, checking `authz.patient_on_legal_hold(patient_root(id))`). Ship `legal_holds`, `retention_policies` (`api_retention_dry_run`), and `deletion_requests` (`api_deletion_dry_run`) together. | `[TARGET DESIGN]` (`[PENDING LEGAL]`) |

### 6.2 Reliability, Rate Limiting, Settlement & Observability

| Upgrade | Current State | Target World-Class Design & Contracts | Status |
|---|---|---|---|
| **G-32: Mandatory Payment Idempotency** | Contradiction between `API-09` and `RELIABILITY-STANDARDS.md` (`api_record_payment` flagged as no idempotency key). | Make `p_idempotency_key uuid NOT NULL` mandatory on `api_record_payment`, backed by `UNIQUE (organization_id, idempotency_key)` in `public.payment_idempotency`, row lock `FOR UPDATE` on `invoices`, replay returning original receipt, and `P0001 idempotency_conflict` on amount/invoice mismatch. | `[TARGET DESIGN]` |
| **G-18: 100% Read-RPC Rate Limiting & `perm_catalog` Budget** | 5-way doc drift on read-RPC coverage; `perm_catalog` 300/hr ceiling exhausts in multi-tab / E2E runs. | Enforce 100% `api_get_*` / `api_list_*` / `api_export_*` wrapper coverage in `read_limits_coverage_test.sql`; assign `api_export_fhir_bundle` to an expensive-export bucket. Add request-memoized / 60s facility-scoped capability cache in Next.js and raise `perm_catalog` burst ceiling (e.g., 3000/hr/user). | `[IN FLIGHT]` / `[TARGET DESIGN]` |
| **G-11: Engine 2 Rails Payout & Settlement State Machine** | `rails_entries` accrues 2.5% fees in integer paisa only; no payout batching or reconciliation. | Add `public.settlement_batches` (`draft -> approved -> submitted -> settled -> reconciled | failed | reversed`) and `public.settlement_batch_items (rails_entry_id UNIQUE)` preventing double-payout. Dual-control `api_approve_settlement_batch` (`billing.settle` + `aal2`, `approved_by <> created_by`) + daily zero-drift ledger invariant check. | `[TARGET DESIGN]` |
| **G-20 / G-51 / G-53 / G-05: Observability, SLOs & Hosted DR** | Zero `Server-Timing`, zero `x-request-id` in `audit_log`, zero measured clinical p95s; hosted PITR unmeasured. | Edge middleware injects `x-request-id` -> PostgREST -> `authz.audit_log.request_id`. Emit `Server-Timing: app;dur=, db;dur=, authz;dur=` and PHI-scrubbed JSON logs. Enforce SLOs (clinical read p95 `<150ms`, write p95 `<300ms`, route `<800ms`) on 100k-patient synthetic staging DB. Enable Supabase PITR (`RPO <= 5m`, `RTO <= 4h`) + off-host encrypted `vault.secrets` backup with quarterly restore drills. | `[TARGET DESIGN]` |

### 6.3 Interoperability, Country-Adapter SPI & Safe Clinical AI

1. **Country-Adapter SPI (`"Pitch the Grid, Sell One Cell"`, `[TARGET DESIGN]`):**
   - Generalize `patient_identifiers` beyond Pakistan 13-digit CNIC (`ID-01`) to `(country_code char(2), id_type text, value_cipher bytea, value_bidx bytea, issuer_system text, verification_status text)` keyed by `public.country_profiles`.
   - Implement TypeScript/Edge `CountryAdapter` SPI encapsulating `identityValidator`, `nationalRegistryAdapter` (`nadra_nishan` `[BLOCKED on G-07]`, `absher_yakheen`, `nphies`, `disabled`), `dataResidencyPolicy` (`me-central-1`, `ap-south-1`, `eu-central-1`), `terminologyProfile`, and `localeRtl`.
2. **HL7 FHIR R4 Conformance (`[IN FLIGHT]` structural -> `[TARGET DESIGN]` full R4):**
   - `api_export_fhir_bundle` (`...0169`) + `api_validate_fhir_export` (`P-07`, `fhirVersion: "4.0.1"`) are `[SHIPPED]` locally for 8 resources.
   - Target design: fix non-standard root `Bundle.exported_by` -> `Provenance` resource, emit `Bundle.type = 'searchset'` / `'document'`, expose `GET /fhir/r4/metadata` (`CapabilityStatement`), `GET /fhir/r4/Patient/{id}/$everything` (consent-filtered inside Postgres), `POST /fhir/r4/$validate`, expand to all 17 resources (`AllergyIntolerance`, `Condition`, `DocumentReference`, `EpisodeOfCare`, `AuditEvent`), and gate CI with official HL7 `validator_cli.jar` (`FHIR-03`).
3. **Safe Clinical AI & Research Engine (`[TARGET DESIGN]`, `C1-C5` / `G-47` Blocked):**
   - Local-only `ai_prompt_definitions` / `ai_executions` migration (`20261125000197`, `P-10` in `product-development`) exists `[IN FLIGHT]` with zero external AI calls (`P-06` blocked).
   - Target design: 11-step `POST /ai/v1/tasks/{task}` AI Gateway with deterministic PII/PHI scrubber for non-clinical tasks, DPA-signed PHI provider routing (`phi_permitted = true` + matching `storageRegion`), per-facility token budgets, immutable `ai.audit_log`, consent-gated AI Scribe (`draft -> edited -> approved -> signed`, never auto-writing to signed encounters), and `G-47` Option B materialized de-identified cohort snapshots (`patient_root()` + per-dataset salted HMAC + zero `*_cipher` columns).
