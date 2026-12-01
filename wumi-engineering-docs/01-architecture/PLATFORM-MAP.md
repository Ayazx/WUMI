# Platform Map — Domain Boundaries, Ownership & Cross-Repo Contracts

> **Document Class:** Canonical Platform Map (`01-architecture/PLATFORM-MAP.md`)  
> **Status Vocabulary:** `[SHIPPED]` · `[IN FLIGHT]` · `[TARGET DESIGN]` · `[BLOCKED]`  
> **Authority:** Reconciles `wumi-platform/docs/architecture/PLATFORM_MAP.md`, `SYSTEM-INVENTORY.md`, `DATABASE-INVENTORY.md`, `REMAINING.md`, and `principal_upgrades.json`.

---

## 1. Repository & Runtime Topology

```
Application Surfaces
├── wumi-platform/apps/hospital-web   (Next.js App Router — Staff Workstation, 17 shell routes + receipt)
├── wumi-health (Flutter)             (Android & iOS — Patient & Staff Mobile; Drift + ColumnCipher)
├── wumi-health (Flutter Desktop)     ([TARGET DESIGN] Selective hardware-bound kiosks only)
└── wumi-health-launchpad             (React + Vite — Public marketing site wumihealth.com [FROZEN])
                 │
                 ▼  (Cross-Repo Contract: PostgREST /api/* RPCs + [TARGET DESIGN] OpenAPI /api/v1/*)
Wumi Core (PostgreSQL / Supabase in wumi-health/supabase/)
├── 10 Domain Boundaries (60+ public tables, 102+ RLS policies, 144+ public.api_* RPCs)
├── authz.* Kernel (is_active, has_permission, has_patient_access, audit_log, rate_limit_*)
└── pgcrypto + Supabase Vault / [TARGET DESIGN] KMS-wrapped per-tenant DEKs
                 │
                 ▼  (Isolated Internal Tooling — NEVER shares DB or state with Product)
wumi-hive                             (Agentic engineering runtime on :64330; Product DB is :64322)
```

---

## 2. Domain Ownership Matrix (No Cross-Domain Table Writes)

Every table in `public` and `authz` is owned by exactly one domain. Cross-domain mutations must go through the owning domain's `SECURITY DEFINER` RPCs—never via direct cross-domain `INSERT`/`UPDATE`/`DELETE`.

| # | Domain | Owned Tables (Core) | Primary `api_*` RPCs & Routes | Status |
|---|---|---|---|---|
| 1 | **Identity & Access** | `authz.permissions`, `authz.role_permissions`, `authz.user_permission_overrides`, `authz.audit_log`, `authz.super_admin_access` `[TARGET]`, `authz.pending_approvals` `[TARGET]` | `api_get_my_dashboard_capabilities`, `api_admin_set_override`, `api_admin_clear_override`, `api_list_my_sessions`, `api_revoke_user_sessions`, `api_grant_super_admin_access` `[TARGET]` · `/sessions`, `/operations` | `[SHIPPED]` core; `[TARGET DESIGN]` G-41, G-85 |
| 2 | **Organization** | `organizations`, `facilities`, `facility_memberships`, `incidents`, `facility_write_freezes` | `api_get_my_facilities`, `api_add_membership`, `api_change_membership_role`, `api_end_membership`, `api_get_facility_state`, `api_list_incidents` · `/operations` | `[SHIPPED]` (G-38 direct `facility_memberships` write hardening `[TARGET DESIGN]`) |
| 3 | **Patient Identity** | `patients`, `patient_identifiers`, `patient_claim_codes`, `identity_verifications`, `patient_registration_requests` `[IN FLIGHT]` | `api_register_patient`, `api_find_possible_patient_duplicates`, `api_lookup_patient`, `api_lookup_patient_demographics`, `api_claim_with_code`, `api_find_patient_for_merge`, `api_merge_patient`, `api_start_identity_verification` · `/reception`, `/reception/register`, `/merge`, `/api/v1/patients/lookup` | `[SHIPPED]` core + P-08; `[IN FLIGHT]` P-12; `[TARGET DESIGN]` `CountryAdapter` ID-01 |
| 4 | **Clinical** | `encounters`, `encounter_addenda`, `encounter_diagnoses`, `allergy_intolerances`, `conditions`, `observations`, `service_requests`, `service_request_targets`, `diagnostic_reports`, `medication_requests`, `medication_dispenses`, `drug_interactions`, `provenance` | `api_open_patient_record`, `api_start_treatment_encounter`, `api_save_encounter`, `api_finalize_encounter`, `api_add_encounter_addendum`, `api_create_service_request`, `api_upsert_result_observation`, `publish_report`, `api_create_medication_request`, `api_accept_medication_request`, `api_dispense_medication`, `api_retract_observation` `[TARGET]` · `/worklist`, `/patients/[id]`, `/visits/[id]`, `/lab`, `/lab/[orderId]`, `/pharmacy`, `/api/v1/worklist` | `[SHIPPED]` core; `[BLOCKED]` G-82 policy; `[TARGET DESIGN]` G-79 cipher binding, revoke `DELETE` on `observations` |
| 5 | **Operations** | `appointments`, `provider_availability`, `outbox_entries`, `outbox_conflicts` `[TARGET]` | `api_get_available_slots`, `api_book_appointment`, `api_get_provider_schedule`, `api_arrive_appointment`, `api_get_outbox_status`, `api_replay_outbox_write`, `api_mark_outbox_applied` · `/schedule`, `/queue`, `/outbox` | `[SHIPPED]` desk; `[IN FLIGHT]` G-27/P-12; `[TARGET DESIGN]` WhatsApp/SMS `G-15` |
| 6 | **Financial** | `invoices`, `invoice_items`, `payments`, `rails_entries`, `payment_idempotency` `[TARGET]`, `settlement_batches` `[TARGET]`, `settlement_batch_items` `[TARGET]` | `api_list_invoices`, `api_get_invoice`, `api_record_payment`, `api_get_rails_ledger`, `api_create_settlement_batch` `[TARGET]`, `api_approve_settlement_batch` `[TARGET]` · `/billing`, `/billing/[id]`, `/billing/[id]/receipt`, `/rails` | `[SHIPPED]` accrual; `[TARGET DESIGN]` G-32 mandatory idempotency, G-11 settlement |
| 7 | **Commercial** | `inventory_items`, `suppliers`, `purchase_orders`, `stock_movements` | `/api/v1/inventory` | `[TARGET DESIGN]` (G-17 absent) |
| 8 | **AI** | `ai_prompt_definitions` `[IN FLIGHT]`, `ai_prompt_versions` `[IN FLIGHT]`, `ai_executions` `[IN FLIGHT]`, `ai.prompt_registry` `[TARGET]`, `ai.facility_budgets` `[TARGET]`, `ai.audit_log` `[TARGET]` | `POST /ai/v1/tasks/{task}` (11-step Gateway), AI Scribe (`draft -> edited -> approved -> signed`), Literature RAG, `G-47` Cohort Snapshots | `[IN FLIGHT]` local prompt registry P-10 (`20261125000197`); `[BLOCKED]` C1-C5 / P-06 |
| 9 | **Interoperability** | `codes.*`, `unit_map`, `terminology_reviews`, `country_profiles` `[TARGET]`, `migration_staging` `[TARGET]` | `api_export_fhir_bundle`, `api_validate_fhir_export`, `api_list_unmapped_units`, `GET /fhir/r4/metadata` `[TARGET]`, `GET /fhir/r4/Patient/{id}/$everything` `[TARGET]`, `POST /fhir/r4/$validate` `[TARGET]` | `[SHIPPED]` export/validate + terminology; `[TARGET DESIGN]` HL7 CI (`FHIR-03`), `CountryAdapter` SPI, legacy import |
| 10 | **Governance** | `consents`, `pdpb_consents`, `vault_items`, `vault_grants`, `break_glass_grants`, `encounters_archive`, `processors`, `retention_policies` `[TARGET]`, `deletion_requests` `[TARGET]`, `legal_holds` `[TARGET]` | `api_grant_consent`, `api_revoke_consent`, `api_export_patient_record`, `api_get_my_access_history`, `api_list_processors`, `api_get_lineage`, `api_retention_dry_run` `[TARGET]`, `api_deletion_dry_run` `[TARGET]` · `/api/patients/[id]/export` | `[SHIPPED]` consent/vault/export/archive/processors; `[PENDING LEGAL]` G-42, G-44, G-47, G-50 |

---

## 3. Architectural Non-Negotiables

1. **Internal UUID Primary Key (`ADR-0010`):** Patient identity uses `patients.id` (UUID). CNIC, Iqama, or passport are validated, encrypted attributes in `patient_identifiers` with blind-index lookup (`value_bidx`)—never the primary key.
2. **No Automatic Patient Merges (`ID-07`, `ADR-0012`):** Duplicates are never merged automatically on name or phone. Merges are explicit, human-reviewed pointer relationships (`patients.merged_into` + `public.patient_root(uuid)`) with zero row movement.
3. **Append-Only Clinical History (`HC-01`, `DI-05`):** Signed encounters and clinical facts are never overwritten or deleted. Corrections create `encounter_addenda`; observation retractions (`[TARGET DESIGN]`) set `status = 'entered-in-error'` via `api_retract_observation`.
4. **Integer Paisa & Idempotent Financial Postings (`DB-05`, `G-32`):** All monetary amounts are stored as `bigint` integer paisa (`PKR * 100`). `rails_entries` is append-only; `api_record_payment` requires mandatory `p_idempotency_key` (`[TARGET DESIGN]`).
5. **Fail-First `SECURITY DEFINER` Authority (`DB-11`):** Every `SECURITY DEFINER SET search_path = ''` RPC must validate `auth.uid()`, `authz.is_active`, `authz.has_permission`, and `authz.has_patient_access` as its **first** executable block.
6. **Honest Offline State Vocabulary:** Offline actions are rendered as `local (pending) -> syncing (replaying) -> confirmed (done)` or `conflict / failed`—never as confirmed before server acknowledgement. Clinical writes are never queued (`OFF-01`/`OFF-02`).
7. **AI Draft-Until-Signed (`A-01`, `HC-08`):** No AI output may enter a signed clinical record or medication order without explicit human review, diff inspection, and clinician signature.
8. **Zero Client Org Trust (`TI-01`, `MASTER-006`):** Clients never supply authoritative `organization_id` via hidden form fields or query strings without server-side membership validation; `NULL` org is `invalid_argument` / `not_authorized`.

---

## 4. Cross-Repo Contracts

### 4.1 Current State vs. Target API Contract Pipeline
- **`[SHIPPED]` Today:** Both `wumi-platform` (TypeScript Server Actions + 2 `/api/v1/*` routes) and `wumi-health` (Flutter `supabase_flutter`) call `public.api_*` PostgreSQL RPCs directly via PostgREST. Types and P0001 refusal mappings are hand-maintained per call site (`src/lib/errors.ts`, `TS-02`).
- **Known Drift Today:** `API-STANDARDS.md` rule numbering collisions, `errors.ts` vs `...0105` `contraindicated_blocked` contradiction (`G-82`), and 10 `terminology.review` refusal codes lacking copy in `errors.ts`.
- **`[TARGET DESIGN]` Automated Contract Codegen:**
  1. Generate a canonical OpenAPI / PostgREST schema artifact from `wumi-health/supabase/migrations/` in CI.
  2. Emit typed RPC client bindings (`packages/api-contracts/ts/` for Next.js and `lib/core/api/rpc_contracts.g.dart` for Flutter) so signature or parameter-name drift (e.g., `p_organization_id` vs `p_facility_id`) fails at build time.
  3. Maintain a single machine-readable **P0001 Refusal Registry** mapping every database `ERRCODE = 'P0001'` message (`not_authenticated`, `not_authorized`, `outbox_conflict`, `encounter_conflict`, `contraindicated_blocked` / `interaction_override_forbidden`, `idempotency_conflict`, `patient_on_legal_hold`, `step_up_required`, `ciphertext_context_mismatch`) to HTTP status codes, Server Action `?err=` query keys, and localized UI copy.

### 4.2 Cross-Repo CI & Verification Contract
- **`wumi-health` (DB + Mobile):** `npx supabase db reset` -> `npx supabase test db` (94+ pgTAP files, including `audit_trigger_gate_test.sql`, `tenant_rpc_gate_test.sql`, `read_limits_coverage_test.sql`) + `flutter analyze` + `flutter test` (contrast guards, outbox tests).
- **`wumi-platform` (Workstation):** `npm run lint` (includes `check-phi-logs.mjs` & `check-tokens.mjs` self-tests) + `npm run test:unit` + `npm run build` + Playwright E2E + axe accessibility suite.
- **`[TARGET DESIGN]` Blocking Cross-Repo Gate (`G-76`/`G-31`):** Standardize the CI secret (`WUMI_SCHEMA_TOKEN`) so `wumi-platform` PRs automatically spin up the sibling `wumi-health` Supabase schema, run `check-phi-logs.mjs` against SQL + TS, and block merges on any contract or RLS regression.
