# Local Development & Demo Runbook

**Status:** Verified local runbook (2026-11-29).  
**Sources:** `wumi-platform/docs/DEMO.md`, `wumi-platform/docs/operations/HOW-TO-SEE.md`, `wumi-health/scripts/demo-reset.sh`, `SESSION_STATE.md`.

---

## 1. Clean `db reset` Order (Critical)

Both Playwright E2E tests and the manual demo mutate seeded rows (e.g., booking open slots, ordering `CBC panel E2E-*`, dispensing prescriptions, closing the open encounter). Always follow this exact sequence:

```text
npx supabase db reset  ──▶  npx playwright test  ──▶  demo-reset.sh  ──▶  Manual Demo
```

### Reset Command

```bash
cd /Users/mac/Founder-OS/WUMI/wumi-health
scripts/demo-reset.sh
```

This runs `npx supabase db reset` (rebuilding `:64322` from `supabase/migrations/` + `supabase/seed.sql`) and prints the dev TOTP codes. It does **not** touch the separate HIVE registry on `:64330`.

---

## 2. Starting the Workstation & Generating 2FA (`dev-totp.mjs`)

1. **Clear any stale server on `:3100`** and build/start fresh:
   ```bash
   lsof -ti :3100 | xargs kill -9 2>/dev/null || true
   cd /Users/mac/Founder-OS/WUMI/wumi-platform/apps/hospital-web
   npm run build
   npm run start -- -p 3100
   ```
2. Open **<http://127.0.0.1:3100/login>**.
3. **Generate a fresh 6-digit TOTP code** (valid for 30s):
   ```bash
   # From workstation directory:
   cd /Users/mac/Founder-OS/WUMI/wumi-platform/apps/hospital-web
   node scripts/dev-totp.mjs doctor@wumihealth.dev

   # Or from wumi-health:
   cd /Users/mac/Founder-OS/WUMI/wumi-health
   scripts/dev_totp_codes.sh doctor@wumihealth.dev
   ```

### Synthetic Seeded Accounts (Local-Only)

Password for all seeded accounts: **`Wumi@DevTest2026`**

| Email | Role | TOTP Seeded? | Primary Demo / Test Use |
|---|---|---|---|
| `clinic.admin@wumihealth.dev` | `clinic_admin` | Yes | Overview, Queue, Billing, Rails, Reception (`/reception/register` `[LOCAL-ONLY]`), Operations, Merge |
| `doctor@wumihealth.dev` | `doctor` | Yes | Clinical lookup, Patient chart, Encounters, Lab orders, e-Rx, `/visits/[id]` addenda |
| `nurse@wumihealth.dev` | `nurse` | Yes | Reception clinical lookup (`encounter.write`), vitals/intake |
| `lab.tech@wumihealth.dev` | `lab_technician` | Yes | `/lab` inbox claim, analyte entry, `aal2` sign & release |
| `pharmacist@wumihealth.dev` | `pharmacist` | Yes | `/pharmacy` inbox claim, interaction ack, `aal2` dispense |
| `hospital.admin@wumihealth.dev` | `hospital_admin` | Yes | Facility-level admin, `/sessions`, `/operations` |
| `lab.admin@wumihealth.dev` | `lab_admin` | **No** | Sign-in fails (no verified TOTP factor in seed) |
| `patient@wumihealth.dev` | `patient` | **No** | Sign-in fails on workstation (no verified TOTP factor in seed) |

> **Note:** Seeded dev patient CNIC is **`3520112223334`** (`35201-1222333-4`).

---

## 3. End-to-End Workstation Demo Walkthrough

### Automated Demo Script
```bash
cd /Users/mac/Founder-OS/WUMI/wumi-platform/apps/hospital-web
node scripts/demo-walkthrough.mjs
```

### Manual 9-Step Clinical Loop (`DEMO.md`)

1. **Overview (`clinic.admin@`):** Read the 4 live tiles; unpermitted desks show `"—"`, not `0`.
2. **Reception (`nurse@` or `doctor@`):** Look up CNIC `3520112223334` (13 digits). *(Note: `clinic.admin@` uses `/reception/register` `[LOCAL-ONLY]` for new intake or `/reception` demographic lookup `api_lookup_patient_demographics`.)*
3. **Queue (`clinic.admin@`):** Click **Arrive** on a booked appointment → status flips to `arrived`; Overview tile updates.
4. **Clinician (`doctor@`):** Open patient → **Order a test** & **Prescribe** → both appear under *This encounter*.
5. **Lab (`lab.tech@`):** Claim order → enter 4 analytes → **Sign and release** (re-enter password) → report goes `final`, order goes `completed`.
6. **Clinician (`doctor@`):** Reload patient → result appears under **Recent results** with DB-computed flags (G-80: ordering provider reads ordered result without separate labs grant).
7. **Pharmacy (`pharmacist@`):** Claim script → pick coded reason per gating interaction → **Dispense** (password) → row leaves inbox.
8. **Queue → Billing (`clinic.admin@`):** Click **Bill** on arrived appointment → record payment on `/billing/[id]` → open **Receipt** (`/billing/[id]/receipt`, prints nav-free).
9. **Clinician (`doctor@`):** **Sign and close encounter** → note becomes final and record closes (`"nothing on this patient is visible to you right now"` — expected per G-84).

### Honest Demo Caveats (Never Overclaim)
- **Zero real clinics, zero paying customers, zero usability/screen-reader sessions.**
- `analyte_reference_catalog` is labelled *LAB-CONFIRMABLE PREFILL, NON-AUTHORITATIVE*.
- Printed receipts have not been checked on physical paper (`G-04`).
- Contraindicated interaction picker vs RPC hard-stop (`G-82`) is pending Clinical Safety Officer sign-off.

---

## 4. `HOW-TO-SEE` Per Package

| Package | How to See It Locally |
|---|---|
| **P-01** Identity & access | `/sessions` (sign out another device); `wumi-platform/scripts/access_review.sql`; pgTAP `access_matrix_membership_test.sql`. |
| **P-02** Front desk | `/reception`, search `35201-1222333-4` → masked CNIC, birth year only, no clinical section (`front_desk_identity_lookup_test.sql`). |
| **P-03** Author reads own visit | `/visits/ec000000-0000-0000-0000-0000000000f6` as `doctor@` → opens signed note + addendum; another doctor refused (`author_reads_own_visit_test.sql`). |
| **P-04** Merge | `/merge`, merge `MRG-E2E-2` into Dev Patient → duplicate URL redirects to survivor with banner (`api_list_merged_into`, ADR-0012). |
| **P-05** Offline outbox (Mobile) | Queue eligible write offline in Flutter, restart app → row survives encrypted (`test/core/outbox_conflict_test.dart`). *Device-to-device conflict remains `[UNPROVEN]` (G-27).* |
| **P-06** Rate limits | `SELECT * FROM authz.rate_limit_unwired();` → only 3 pre-auth pins (`read_limits_coverage_test.sql`). |
| **P-07** Freeze + incidents | `/operations` → "Stop all writes" with reason → `/queue` reads stay live, booking refused with `facility_frozen` (`tests/operations.spec.ts`). |
| **P-08** Static gates | `npm run lint` fails on planted hex/palette literal (`check-tokens.mjs`) or PHI log (`check-phi-logs.mjs`); `tenant_rpc_gate_test.sql` catches planted violation. |
| **P-09** FHIR + terminology | `SELECT public.api_export_fhir_bundle('<patient_id>');` compared against `golden-bundle.json` (`fhir_export_test.sql`). |
| **P-10** Scheduling recovery | `/schedule` → book taken slot → desk offers alternatives; 2-tab claim updates without reload (`tests/schedule-recovery.spec.ts`). |
| **P-11** Verification | `/reception?q=35201-1222333-4` → "Verify CNIC (Mock verifier (development))" starts `pending` event; NADRA disabled (`tests/verification.spec.ts`). |
| **P-12 (Compliance)** | `api_list_processors()`, `api_get_lineage('observations', '<id>')`, `api_archive_encounter` / `api_restore_encounter` (`archive_tier_test.sql`). |
| **P-13** Clinical safety | **Not demonstrable** — blocked on Clinical Safety Officer (`G-68` / `G-82`). |
| **Nov 25–26 `[LOCAL-ONLY]`** | `/reception/register` (P-08 web intake + P-09 duplicate check), `/lab/[orderId]` provisional badge & server range lookup (P-01/P-02a), `/pharmacy` coded ack validation (P-03), `/rails` & `/billing` unified money/badges (P-04a/P-05/P-08). |
