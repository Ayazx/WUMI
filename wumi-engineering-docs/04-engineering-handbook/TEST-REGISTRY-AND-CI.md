# Test Registry & CI Pipeline Specification

**Status:** Verified local test inventory & CI spec (2026-11-29).  
**Sources:** `PRODUCT-READINESS-MASTER.md` §5, `constitution/11-RELEASE-AND-GOVERNANCE/CI-CD.md`, `04-QUALITY-AND-ACCEPTANCE.md`, `SESSION_STATE.md`.

---

## 1. Authoritative Test Suites & Exact Commands

### A. Database / pgTAP (`wumi-health/supabase/tests/`)
**Baseline (`main` @ `e4ba776`):** **94 pgTAP files / 1,635 assertions PASS** from clean `db reset`.

```bash
cd /Users/mac/Founder-OS/WUMI/wumi-health
npx supabase db reset
npx supabase test db
```

**Key Named pgTAP Suites:**
- **Security & Gates:** `audit_trigger_gate_test.sql`, `tenant_rpc_gate_test.sql` (includes permanent planted-violation check), `auth_boundaries_security_test.sql` (9), `permission_guard_null_test.sql` (6), `membership_window_test.sql`, `read_limits_coverage_test.sql` (17), `rate_limit_test.sql` (8), `access_matrix_membership_test.sql`.
- **Clinical & Safety:** `dispense_test.sql` (assertion 15 hard-stops contraindicated), `author_reads_own_visit_test.sql`, `patient_record_read_only_test.sql` (3), `slot_alternatives_test.sql` (11), `inbox_refresh_test.sql` (5).
- **Interop & Compliance:** `fhir_export_test.sql` (12, compares 27 resources to `golden-bundle.json`), `patient_record_export_test.sql` (8), `terminology_test.sql` (32), `archive_tier_test.sql` (22), `front_desk_identity_lookup_test.sql`.
- **Offline:** `outbox_version_bump_test.sql` (11), `outbox_conflict_test.sql` (10), `outbox_status_test.sql` (9).
- **Nov 25–26 `[LOCAL-ONLY / UNCOMMITTED]` Suites:**
  - `lab_unit_safety_test.sql` (**7/7 PASS**, related 58/58, publish_report 17/17)
  - `patient_possible_duplicate_test.sql` (**11/11 PASS**, related identity 49/49)
  - `ai_prompt_registry_test.sql` (**12/12 PASS**)
  - `fhir_export_validation_test.sql` (**6/6 PASS**)
  - `patient_registration_idempotency_test.sql` (**13/13 PASS**)

**Concurrency Shell Scripts (`[LOCAL-ONLY / UNCOMMITTED]`):**
- `wumi-health/supabase/tests/patient_registration_concurrency*.sh` (independent Postgres connections testing same-key replay, different-payload `idempotency_conflict`, and concurrent CNIC `ON CONFLICT` without `23505` leaks).

---

### B. Flutter Mobile (`wumi-health/test/`)
**Baseline (`main` @ `e4ba776`):** **1,017 PASS, 1 skipped**, `flutter analyze` clean.

```bash
cd /Users/mac/Founder-OS/WUMI/wumi-health
flutter analyze
flutter test
```

**Key Named Dart Suites:**
- `test/core/outbox_conflict_test.dart` (encrypted payload & restart survival)
- `test/core/outbox_base_version_test.dart` (6 tests: patient-scoped `baseVersion` & same-device `rebasePendingAfter`)
- `test/core/two_device_conflict_test.dart` (**Note:** exercises Drift outbox status primitives with a test-local callback ONLY — **not** G-27 Supabase E2E proof)
- `test/core/theme/text_secondary_contrast_test.dart` & `clinical_status_tokens_test.dart` (WCAG AA contrast guards)
- **Nov 26 `[LOCAL-ONLY / UNCOMMITTED]`:**
  - `patient_register_outbox_test.dart` (+3 tests)
  - `patient_register_restart_test.dart` (+1 persistent restart + `recoverStrandedReplaying`)
  - `patient_register_replay_test.dart` — **`BLOCKED — TEST HARNESS`** (`AuthUnknownException empty 400` / `MissingPlugin shared_preferences` → `EmptyLocalStorage`; **NOT PASS**).

---

### C. Workstation Unit & Static Gates (`wumi-platform/apps/hospital-web/`)

```bash
cd /Users/mac/Founder-OS/WUMI/wumi-platform/apps/hospital-web
npm run lint       # ESLint + check-tokens.mjs + check-phi-logs.mjs (231 files)
npm run test:unit  # Node test runner (scripts/*.test.mjs)
npm run build      # Next.js production build
```

**Named Unit Test Files (`scripts/*.test.mjs`):**
- Baseline: `dashboard-nav.test.mjs` (9), `facility-selection.test.mjs` (7).
- Nov 25–26 `[LOCAL-ONLY / UNCOMMITTED]`: `lab-observations.test.mjs` (20 total), `pharmacy-ack.test.mjs` (24 total), `money.test.mjs` (26 total), `ai-prompt-registry.test.mjs` (29 total), `patient-registration.test.mjs` (31 total).

---

### D. Workstation Playwright & Axe (`wumi-platform/apps/hospital-web/tests/`)
**Baseline (`main` @ `e088a27`):** **58 Playwright tests PASS across 20 axe accessibility routes** from a clean `db reset`.

```bash
cd /Users/mac/Founder-OS/WUMI/wumi-health && npx supabase db reset
cd /Users/mac/Founder-OS/WUMI/wumi-platform/apps/hospital-web
npx playwright test
# Targeted spec example:
npx playwright test tests/write-path.spec.ts
```

**Named Spec Files:**
- `write-path.spec.ts` (lab order → result → sign/release, pharmacy claim → ack → dispense, billing → receipt, `/rails` settlement)
- `billing.spec.ts` (`[LOCAL-ONLY]` P-05 billing list/detail)
- `reception-registration.spec.ts` (`[LOCAL-ONLY]` P-08 reception intake)
- `operations.spec.ts` (facility freeze + incidents)
- `schedule-recovery.spec.ts` (slot alternatives + live inbox claim)
- `verification.spec.ts` (mock CNIC verification)
- `shell-roles.spec.ts` (role direct-access matrix)
- `facility-context.spec.ts` (forged query/cookie refusal, refresh persistence)

---

## 2. CI/CD Pipeline Specification

### `wumi-health/.github/workflows/ci.yml`
- **Triggers:** `pull_request`, `push` to `main`.
- **Jobs (Blocking):**
  1. `analyze · test`: `flutter pub get` → `flutter analyze` → `flutter test`
  2. `migrations · pgTAP`: `supabase start` → `supabase db reset` → `supabase test db`
  3. `secret scan`: `gitleaks-action@v2` (`fetch-depth: 0`)

### `wumi-platform/.github/workflows/ci.yml`
- **Triggers:** `pull_request`, `push` to `main`.
- **Jobs (Blocking):**
  1. `lint · typecheck · build`: `npm ci` → `npm run lint` (includes `check-tokens.mjs` + `check-phi-logs.mjs`) → `npm run build`
  2. `secret scan · dependency audit`: `gitleaks` (full history) → `npm audit --omit=dev --audit-level=critical`

### `wumi-platform/.github/workflows/e2e.yml`
- **Triggers:** `workflow_dispatch`, nightly cron, `pull_request` (ignoring `docs/**`).
- **Steps:** Checks out sibling `wumi-health` schema repo → `supabase start` → `db reset` → `supabase test db` → builds `hospital-web` → runs all Playwright + axe tests → uploads `test-results/` traces on failure.
- **Secret Standardization (`G-76` / `G-31`):** Standardize on **`WUMI_SCHEMA_TOKEN`** (fine-grained PAT with read access to `WUMI_SCHEMA_REPO`). *(Note: `REMAINING.md` previously drifted between `WUMI_SCHEMA_TOKEN` and `WUMI_SCHEMA_REPO_TOKEN` — use **`WUMI_SCHEMA_TOKEN`** everywhere.)* Until `WUMI_SCHEMA_TOKEN` is provisioned, `e2e.yml` fails loudly with `::error::WUMI_SCHEMA_TOKEN is not configured` and remains non-blocking.
