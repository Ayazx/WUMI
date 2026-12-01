# Architecture Decision Records (Consolidated Ledger)

**Doc ID:** WUMI-GOV-001 (Consolidated) · **Updated:** 2026-11-29  
**Sources:** `constitution/11-RELEASE-AND-GOVERNANCE/ARCHITECTURE-DECISIONS.md` (`ADR-0001..0017`), `docs/architecture/DASHBOARD-SHELL.md` (`ADR-0016`), `docs/product-development/03-ARCHITECTURE-DECISIONS.md` (`P-ADR-001..003`), and Principal Architecture Upgrades (`ADR-0018..0020`).

---

## 1. Platform & Constitution ADRs (`ADR-0001..0017`)

| ID | Title | Status | Core Decision |
|---|---|---|---|
| **ADR-0001** | Three surfaces, not one framework | Accepted | Flutter for mobile/hardware; Next.js for desk workstation; static site (`wumi-health-launchpad`) for marketing. One Postgres DB behind product surfaces. |
| **ADR-0002** | Business rules live in PostgreSQL; API layer is thin | Accepted | Every rule that can refuse an operation is a `SECURITY DEFINER SET search_path = ''` `api_*` RPC. No FastAPI/Node service tier. |
| **ADR-0003** | Schema is canonical in the mobile repo | Accepted | All migrations and pgTAP tests live in `wumi-health/supabase/`. Workstation consumes them and never defines schema. |
| **ADR-0004** | Enforce TOTP, do not bypass it | Accepted | Workstation performs real `challenge → verify` to reach `aal2`. Dev codes generated locally (`scripts/dev-totp.mjs`) from fixed seed factors. |
| **ADR-0005** | Billing starts from the queue, not a CNIC box | Accepted | Billing opens from Queue's **Bill** action on an already-known patient; `api_lookup_patient` stays clinician-gated. |
| **ADR-0006** | Rails accrue only on collected money | Accepted | 2.5% take accrues inside `api_record_payment` on collected amount (`rails_entries`). Revisit at settlement build (`G-11`). |
| **ADR-0007** | pgTAP is the schema acceptance gate | Accepted | `supabase db reset` + `supabase test db` green is the only accepted proof for schema work; assert both success and refusal. |
| **ADR-0008** | Database refuses money and clinical writes from clients | Accepted | Money and PHI tables have `SELECT` policies only; every write is an audited RPC. |
| **ADR-0009** | CI gates only what the pipeline can prove | Accepted | `wumi-health` runs analyze/tests/pgTAP/gitleaks; `wumi-platform` runs lint/build/gitleaks/audit (blocking) and `e2e.yml` (non-blocking until `WUMI_SCHEMA_TOKEN` exists). |
| **ADR-0010** | Patient identity is provider-independent | Accepted | `patients.id` (UUID) is the sole PK. National IDs live in `patient_identifiers` (encrypted + blind-indexed). Registration never blocks on NADRA (`G-07`). |
| **ADR-0011** | Integration adapter is a module, not a service | Accepted | Server-side adapter module calls `api_record_identity_verification` as `service_role`; no Python microservice or client credentials. |
| **ADR-0012** | A merge records a relationship; never moves or deletes a row | Accepted | `patients.merged_into` + `patient_root(uuid)` 1-hop resolver. Reads resolve; writes to merged row raise `patient_merged`. Human-only, never auto-merged. |
| **ADR-0013** | Rate limiting lives in a trigger, and coverage is counted | Accepted | `authz.rate_limit_write()` trigger on 63 public tables (240/min/caller, skips `auth.uid() IS NULL`). PostgREST `db_pre_request` rejected (never fired). Reads wired via wrappers & counted by `authz.rate_limit_unwired()`. |
| **ADR-0014** | Offline payload encryption uses keystore-held AES key | Accepted (G-26 partial) | `ColumnCipher` AES-GCM in `OutboxDatabase.enqueue` with `flutter_secure_storage` key. *Note: PHI column wiring is incomplete (`column_cipher.dart:11-13`) and hardware backing is `[UNVERIFIED]`.* |
| **ADR-0015** | FHIR mapping lives in the database, not TypeScript | Accepted | `public.api_export_fhir_bundle(p_patient_id)` (`...0169`) behind `authz.has_patient_access`, audited as `EXPORT`. Structural validation only (`golden-bundle.json`). |
| **ADR-0016** | Unified capability-driven dashboard shell | Accepted (Phase 1 & 2, 2026-11-18) | 17 protected pages under `app/(shell)/layout.tsx`; single `Nav` driven by `api_get_my_facilities()` + `api_get_my_dashboard_capabilities()`; facility switch clears patient context; `/billing/[id]/receipt` stays nav-free. |
| **ADR-0017** | Eligible offline writes share one patient version token | Accepted (2026-11-17) | Five eligible RPCs bump `patients.updated_at = now()` after write (`...0187`). Accepted caveat: `now()` is transaction-start time. Blocker B (cold-start) & Flutter `baseVersion` capture remain open (`G-27`). |

---

## 2. Product Execution ADRs (`P-ADR-001..003`)

| ID | Title | Status | Core Decision |
|---|---|---|---|
| **P-ADR-001** | Lab result interpretation is server-authoritative | Accepted (`[LOCAL-ONLY]`, 2026-11-25) | `lab/[orderId]/actions.ts` re-reads `analyte_reference_catalog` ranges and `codes` display names server-side instead of trusting hidden form fields; rejects non-finite values. |
| **P-ADR-002** | No production or patient data in engineering cycles | Accepted | All work runs on local dev stack (`:64322`) with synthetic fixtures; explicit approval gates for production, website, Desktop `Wumi`, live HIVE sessions, and permissions. |
| **P-ADR-003** | Existing stack and gates retained | Accepted | Incremental per-route/slice work on Next.js, Flutter, Postgres RPCs, pgTAP, and Playwright; no framework rewrites. |

---

## 3. Proposed Architecture Upgrades (`ADR-0018..0020`)

### ADR-0018 — P-12 Offline Patient Intake Reconciliation with OFF-01
- **Status:** Proposed (2026-11-29) · Reconciles local-only `P-12` (`20261126000199..000201`) with `OFFLINE-FIRST-ARCHITECTURE.md` (`OFF-01`).
- **Context:** `P-12` introduced a 5th `OutboxEligibleOp.patientRegister` (`patient_register`) and `p_request_id` (`patient_registration_requests`), bypassing `api_replay_outbox_write` without an ADR.
- **Decision:** Formally approve `patient_register` as a 5th eligible op **scoped strictly to net-new unclaimed intake (`user_id IS NULL`)** that fails closed on CNIC collision (`cnic_matches_existing_record` / `already_active`) without mutating existing clinical state. Unify `p_request_id` (`UNIQUE (request_scope, request_key)`, `request_fingerprint` SHA-256) with canonical outbox telemetry, enforce `authz` + `invalid_cnic` checks before idempotency lookup, and inject a test-only GoTrue storage/HTTP adapter to unblock `patient_register_replay_test.dart` before any commit.
- **Consequences:** Eliminates `OFF-01` constitutional violation while preserving safe offline front-desk registration.

### ADR-0019 — Unified 4-Theme Design Token Pipeline
- **Status:** Proposed (2026-11-29) · Resolves `G-23`, `DF-16`, `M-042`, and `WF-03/04` vs `globals.css` (`#020617` slate) drift.
- **Context:** Flutter (`app_color_tokens.dart`), workstation (`globals.css`), and marketing (`Lagoon Ink` / `Clinic Paper`) maintain separate, drifting palettes, and `app_typography.dart` hardcodes Sky ink.
- **Decision:** Establish W3C DTCG JSON tokens (`packages/tokens/*.tokens.json`) compiled via Style Dictionary v4 into Flutter `app_color_tokens.g.dart` + Next.js `tokens.css` (`:root[data-theme][data-mode]`). Marketing defaults to `Lagoon Ink` (dark) / `Clinic Paper` (light); Clinical Workstation & Mobile default to `Sky Clinical` (light `#F2FAFC` / dark `#08222A`) with `Teal·Navy·Gold` as institutional alternate (retiring ad-hoc `#020617` slate). Bind `TextTheme` ink dynamically to the active theme and keep clinical status tokens (`labNormal`, `labAbnormal`, `labCritical`) theme-neutral with icon + label pairing.
- **Consequences:** Single source of truth for colors, radii, 4pt spacing, and automated WCAG AA contrast matrix verification (`wcag_audit.py`).

### ADR-0020 — Country-Adapter Service Provider Interface (SPI)
- **Status:** Proposed (2026-11-29) · Resolves `ID-01` CNIC hardcoding vs `"Pitch the Grid, Sell One Cell"`.
- **Context:** `api_lookup_patient` and `patient_identifiers` hardcode 13-digit Pakistan CNICs, blocking KSA (Iqama/NPHIES) and EU (EHDS) portability.
- **Decision:** Introduce `public.country_profiles` and generalize `patient_identifiers` to `(country_code, id_type, value_cipher, value_bidx, issuer_system, verification_status)` with `authz.bind_row_cipher` AAD binding. Define a TypeScript/Edge `CountryAdapter` SPI encapsulating `identityValidator`, `nationalRegistryAdapter`, `dataResidencyPolicy`, `terminologyProfile`, and `localeRtl` (Urdu/Arabic Nastaliq line-height `2.05` + logical CSS `ms-/me-/ps-/pe-`).
- **Consequences:** Core clinical/consent Postgres invariants remain untouched when deploying to KSA or EU; regional rules live in isolated adapters.
