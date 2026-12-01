# Onboarding and Tech Stack

**Status:** Active local development baseline (2026-11-29).  
**Source of Truth:** `wumi-health/supabase/config.toml`, `wumi-health/docs/STACK.md`, `wumi-platform/PRODUCT-READINESS-MASTER.md`.

---

## 1. Architectural Mental Model

Wumi Health is a **database-authoritative** clinical platform with two client surfaces sharing one PostgreSQL kernel:

1. **PostgreSQL + Supabase (`wumi-health/supabase/`):** Owns all business rules, tenant isolation (RLS), role/permission resolution (`authz.is_active`, `authz.has_permission`, `authz.has_patient_access`), `SECURITY DEFINER SET search_path = ''` RPCs (`public.api_*`), PHI encryption (`authz.encrypt_phi` / `authz.bind_row_cipher`), CNIC blind-indexing (`authz.cnic_blind_index`), and append-only audit (`authz.audit_log`).
2. **Flutter Mobile App (`wumi-health/`):** Patient-held record + mobile clinician/staff app. Talks directly to Supabase RPCs. Includes a Drift-backed offline outbox (`OutboxDatabase` + `OutboxReplayService`) restricted strictly to non-clinical eligible ops (`OFF-01`/`OFF-02`).
3. **Next.js Workstation (`wumi-platform/apps/hospital-web/`):** Desk-first web app for reception, scheduling, worklist, lab, pharmacy, billing, rails, operations, merge, and sessions. Uses `@supabase/ssr` with the **anon key + user JWT in httpOnly cookies** (`src/lib/supabase/server.ts`, `client.ts`). **There is NO service-role client in `hospital-web`.**

> **Critical Rule (ADR-0002 / ADR-0003):** All schema migrations and pgTAP tests live in `wumi-health/supabase/`. `wumi-platform` consumes `api_*` RPCs and never defines database schema.

---

## 2. Local Supabase Stack (`wumi-health`)

Local ports are relocated to `6432x` in `wumi-health/supabase/config.toml` to avoid Windows/Hyper-V port collisions and isolate from HIVE.

| Service | Local Port | Purpose |
|---|---|---|
| Supabase API (Kong / PostgREST / GoTrue) | `127.0.0.1:64321` | REST/RPC/Auth endpoint (`SUPABASE_URL`) |
| PostgreSQL 17 (`supabase_db_wumi-health`) | `127.0.0.1:64322` | Product database (wiped & re-seeded by `db reset`) |
| Supabase Studio | `127.0.0.1:64323` | Local DB & Auth UI |
| Local SMTP (Inbucket/Mailpit) | `127.0.0.1:64324` | Captures local auth/OTP emails |
| Shadow DB | `127.0.0.1:64320` | Used by Supabase CLI for `db diff` |
| **HIVE Registry DB (SEPARATE)** | `127.0.0.1:64330` | `wumi-hive-registry` Postgres container — **DO NOT TOUCH** |

### Start & Verify Local Supabase

```bash
cd /Users/mac/Founder-OS/WUMI/wumi-health
npx supabase start
npx supabase status
```

---

## 3. Flutter Mobile Setup (`wumi-health`)

### Toolchain & Core Packages
- **SDK:** Dart `>=3.9`, Flutter `3.35+` / `4.x` (pin via `.fvmrc` if using FVM).
- **State & Routing:** `flutter_riverpod` (`3.3.1`, `@riverpod` codegen via `riverpod_generator 4.0.3`), `go_router` (`17.3.0`).
- **Models & Local Storage:** `freezed` (`3.2.5`), `json_serializable` (`6.14.0`), `drift` (`2.33.0`), `flutter_secure_storage` (`10.3.1` with `AndroidOptions(encryptedSharedPreferences: true)`).
- **Supabase & Media/Hardware:** `supabase_flutter` (`2.14.1`), `mobile_scanner` (`7.2.0`), `qr_flutter` (`4.1.0`), `fl_chart` (`1.2.0`), `connectivity_plus` (`7.1.1`), `flutter_image_compress` (`2.4.0`), `printing` + `pdf`.

### Environment & Run
Dev config lives in `wumi-health/config/dev.json` (template at `config/example.json`):
- `SUPABASE_URL`: `http://127.0.0.1:64321` (or `10.0.2.2:64321` on Android emulator)
- `SUPABASE_ANON_KEY`: local anon key from `npx supabase status`

```bash
cd /Users/mac/Founder-OS/WUMI/wumi-health
flutter pub get
dart run build_runner build --delete-conflicting-outputs
flutter analyze
flutter test
# Run dev flavor (com.wumihealth.app.dev):
flutter run -t lib/main_dev.dart --flavor dev --dart-define-from-file=config/dev.json
```

---

## 4. Next.js Workstation Setup (`wumi-platform/apps/hospital-web`)

### Toolchain & Structure
- **Framework:** Next.js App Router (`src/app/`), React, TypeScript, Tailwind CSS.
- **Dependencies:** Kept intentionally lean (~5 runtime deps including `@supabase/ssr`, `@supabase/supabase-js`).
- **Routing:**
  - Protected clinical/desk routes live under `src/app/(shell)/` (17+ routes sharing one `Shell` + `Nav` + facility selector).
  - `/billing/[id]/receipt` lives outside `(shell)` so it prints nav-free.
  - `/login` and `/unavailable` (offline/unreachable gateway fallback) live at root.
- **Design Tokens:** `src/app/globals.css` (enforced by `scripts/check-tokens.mjs` inside `npm run lint` — zero raw hex or Tailwind palette literals like `red-300` permitted in `src/`).

### Environment Variables (`apps/hospital-web/.env.local`)

```dotenv
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:64321
NEXT_PUBLIC_SUPABASE_ANON_KEY=<local-anon-key-from-supabase-status>
```

> **CI / Build Note:** `npm run build` validates `supabaseEnv()`. For offline/CI builds without a running DB, throwaway `127.0.0.1` placeholder values are used; never commit real keys.

### Install, Lint, Build, Run

```bash
cd /Users/mac/Founder-OS/WUMI/wumi-platform/apps/hospital-web
npm ci
npm run lint    # runs ESLint + check-tokens.mjs + check-phi-logs.mjs
npm run build
npm run start -- -p 3100
```

---

## 5. Key Domain Invariants to Keep in Mind

1. **Identity (`patients.id` vs CNIC):** `patients.id` (UUID) is the sole primary key. Pakistan 13-digit CNICs (`^\d{13}$`) are normalized, encrypted (`*_cipher`), and blind-indexed (`cnic_blind_index`) in `patient_identifiers`. Never use CNIC as a PK or log raw CNICs.
2. **Consent & Denial:** *"The patient decides who sees what. Denial always wins."* `authz.has_patient_access()` enforces active treatment relationships, explicit `consents`, or audited `break_glass_grants`.
3. **2FA (`aal2`):** Staff must complete password + TOTP MFA (`aal2`). Middleware blocks unverified sessions from `(shell)` routes.
4. **Offline Boundary (`OFF-01`):** Clinical writes (encounters, orders, lab results, dispenses, payments) are **never** queued offline. Only caller-scoped identity/consent/self-asserted-fact writes (plus local-only `P-12` intake under review) enter the Drift outbox.
5. **PHI Log Hygiene:** Never log patient names, CNICs, DOBs, phone numbers, or `*_cipher` values in JS `console.*` or SQL `RAISE`. Enforced by `scripts/check-phi-logs.mjs`.
