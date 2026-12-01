# Software and Frontend Standards

Doc ID: WUMI-CON-002 · Version: 2.0 (Consolidated) · Status: **In Force** · Scope: `apps/hospital-web` (Next.js 16 / React 19 / TypeScript), `wumi-health` (Flutter / Dart), and `packages/tokens`.  
Supersedes: `constitution/03-ENGINEERING/SOFTWARE-STANDARDS.md`, `WEB-FRONTEND-STANDARDS.md`, `04-DESIGN/DESIGN-CONSTITUTION.md`

---

## 1. Universal Software Rules (`U-01`..`U-08`)

A file is acceptable only if an unfamiliar engineer can identify its responsibility in 20 lines, locate every DB/network boundary, predict failure handling, and change one behaviour without editing three unrelated files.

- **U-01 (Single Responsibility):** One reason to change per file. A UI component that builds SQL or an RPC that formats currency is a defect.
- **U-02 (Domain Naming):** Names carry clinical/domain meaning (`recordPayment`, `claimServiceRequest`, `encounter_draft`). Ban generic names (`handleClick`, `data2`, `tmp`, `Helper`, `Manager`).
- **U-03 (No Silent Catch):** Every `catch` block must recover via a stated rule, rethrow with context, or surface a user-visible error. `catch (_) {}` is rejected.
- **U-04 (No Dead Code):** Delete commented-out blocks; git retains history.
- **U-05 (No Unowned Global State):** No mutable global state outside a declared provider/store.
- **U-06 (Canonical Units at Rest):** Time is ISO-8601 UTC at rest (localized only at render). Money is integer minor units (`paisa`) at rest (formatted only at render via `formatMoney` / `formatPkr`).
- **U-07 (Idempotency):** Any retryable write carries a client/natural key (`idempotency_key` / `p_request_id`) and never creates duplicate rows on retry.
- **U-08 (Dependency Discipline):** Every new dependency requires a one-line PR justification (`R-11`); framework/state/data-layer additions require an ADR.

---

## 2. TypeScript, Next.js & Workstation Ergonomics (`TS-01`..`TS-08`)

Baseline: `strict: true`, `isolatedModules`, path alias `@/*`, Next.js 16, React 19, `@supabase/ssr` (`httpOnly` cookies, zero service-role client in `hospital-web`).

### 2.1 Language & Server Action Rules
- **TS-01 (No `any`):** `any` is forbidden. Use `unknown` with runtime narrowing or generated RPC interfaces (`rpc.generated.ts`).
- **TS-02 (Generated & Checked RPC Types):** Never cast `data as Foo` without checking `error` and `null` first (PostgREST returns `null` on error).
- **TS-03 (Error-First Inspection):** Always inspect `{ error, data }` — `error` first. `data!.field` on a nullable result is rejected.
- **TS-04 (Server Action Refusal Handling):** Server Actions return `{ ok: true, ... }` or redirect/return with `?err=<code>` mapped via §6 of `01-DATABASE-AND-API-STANDARDS.md`. They never throw expected `P0001` refusals into the React error boundary (`R-09`).
- **TS-05 (Server Read / Client Interaction):** Server Components (`(shell)` route group) own clinical reads; Client Components own interaction (`R-15`). Direct client-side `supabase.from(...)` reads of clinical tables are rejected.
- **TS-06 (Minimal Client State):** No external state manager without an ADR; use React state + RSC reads.
- **TS-07 (Dynamic Opt-Out):** Use `export const instant = false;` to opt routes out of prerendering under `cacheComponents`.
- **TS-08 (Single Money Formatter):** One shared `formatMoney` (`PKR 2,700.00` / `PKR 2,700`) helper per app; zero float arithmetic at render (`WF-08`).

### 2.2 Facility Context & Route Contract (ADR-0016 / MASTER-006)
- Active facility is resolved exclusively server-side via `selectedFacility()` / `requireActiveFacility()` backed by `api_get_my_facilities()` and `wumi_active_org` cookie — **never** `.limit(1)` queries or client-supplied `organization_id` (`TI-01`).
- Switching facility clears all patient/worklist context cookies, revalidates layout, and resets pinned patient tabs.
- Every protected route lives in `app/(shell)/` (except nav-free `/print/*` and `/receipt/*`), renders loading/empty/error states (`R-17`), and has a Playwright + axe test (`G-02`).

### 2.3 High-Throughput Desk Ergonomics
- **Command Palette (`Cmd+K` / `Ctrl+K`):** Universal jump across (a) blind-indexed Patient Jump (`api_search_patients`, zero PHI in client logs), (b) Route Jump, and (c) Clinical Verbs (`E` New Encounter, `L` Order Lab, `R` Prescribe Rx, `D` Dispense, `P` Record Payment). `Cmd+Enter` submits active clinical forms.
- **Multi-Patient Tabs:** Up to 6 pinned patient tabs (`Ctrl+1..6`, `Ctrl+W`), deterministically cleared on facility switch.
- **USB/HID Wedge Scanner (`useHidScanner`):** Burst-timing classifier (`<35ms` inter-keystroke, `>=8` chars, `Enter`/`Tab` terminated) routes 13-digit CNICs, `wumi:card:v1:<token>` QRs, and `LAB-*`/`RX-*`/GS1-128 barcodes directly to the target action without logging raw CNICs.
- **Optimistic Encounter Draft Auto-Save (`G-12` / `G-65`):** `LocalDraftStore` (IndexedDB encrypted with ephemeral WebCrypto AES-GCM session key, keyed by `(facility_id, patient_id, encounter_id)`) auto-saves every 400ms. Authoritative commits remain strictly online via `api_save_encounter` with `p_expected_updated_at` CAS (409 opens side-by-side diff). Drafts purge on commit, discard, or logout.
- **Inline Step-Up Re-Auth (`G-59`):** Shared RPC/Action interceptor catches `step_up_required` / `aal2_required`, freezes the in-flight mutation payload (preserving `idempotency_key`) and form state in memory, opens `StepUpAuthDialog` (TOTP/passkey/password), and automatically replays the frozen mutation on `aal2` upgrade with zero navigation or lost input.

---

## 3. Dart & Flutter Standards (`D-01`..`D-07`)

Baseline: `flutter_lints` + `riverpod_lint`, `missing_required_param` & `missing_return` as errors, `avoid_print` enabled.

- **D-01 (Widget Tests):** Every widget with conditional logic ships a widget test.
- **D-02 (No Raw Hex):** Zero `Color(0xFF...)` outside generated `app_color_tokens.g.dart`; consume tokens via `context.wumiColors` / `Theme.of(context).colorScheme`.
- **D-03 (Structured Logger):** `print()` is forbidden; use the project logger (zero PHI).
- **D-04 (Repository Boundary):** Repositories/providers own Supabase/Drift IO; widgets never call `supabase.from(...)`.
- **D-05 (Explicit Sync States):** Offline-capable writes return an explicit enum/state (`local`, `syncing`, `confirmed`, `conflict`, `pending_adjudication`), never a `bool`.
- **D-06 (Immutable Models):** Domain models are immutable with `copyWith`.
- **D-07 (Generated Code):** `.g.dart` / `.freezed.dart` files are committed and never hand-edited.
- **Mobile Encryption & Sync Invariants (`G-26` / `G-27`):**
  - `ColumnCipher.encryptField(table, rowId, column, plaintext)` uses AES-256-GCM (96-bit random nonce, AAD = `utf8("${table}:${rowId}:${column}")`) with a 32-byte DEK wrapped by Android Keystore (StrongBox/TEE) / iOS Secure Enclave (`kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly`). All Drift PHI columns store ciphertext; SQLCipher (`PRAGMA cipher_page_size=4096`) is required if local clinical read-models expand beyond outbox payloads.
  - `OutboxDatabase` persists `lastKnownPatientVersion` (`patients.updated_at` in microseconds) across app restarts; `OutboxReplayService` executes `rebasePendingAfter(patientId, newVersion)` after each applied batch entry. Passing `baseVersion <= 0` for silent overwrite is forbidden.

---

## 4. Unified 4-Theme Design System & Shared UI Primitives (`G-23`)

Reconciles the prior split between `WF-03`/`WF-04` (Sky Clinical light-only), `globals.css` (ad-hoc `#020617` slate), and Launchpad `DESIGN_SYSTEM.md`.

### 4.1 Single-Source DTCG Token Pipeline
- Canonical W3C DTCG tokens live in `packages/tokens/*.tokens.json` and compile via Style Dictionary v4 into:
  - Flutter: `lib/core/theme/app_color_tokens.g.dart`, `WumiColors`, `WumiDimens` (4pt grid: `4/8/16/24/32/48`; radii `8/12/16/24`).
  - Web: `apps/hospital-web/src/styles/tokens.css` (`:root[data-theme][data-mode]`) + Tailwind v4 `@theme inline`.
  - Audit artifact: `packages/tokens/contrast-matrix.json` verified by `wcag_audit.py` and Flutter contrast tests.
- **Typography Ink Binding:** `app_typography.dart` MUST bind `bodyColor` and `displayColor` to the active theme variant's `textPrimary` token (never hardcoded Sky ink).
- **Surface Elevation Contract:** Treatment A (auth/forms/inputs) = `elevation 0` flat; Treatment B (dashboard/worklist cards) = `1px` hairline rim (dark) or `1–2dp` soft shadow (light); Treatment C (hero/health card) = pre-baked gradient scrim.
- **Brand Assets (`DF-16`):** Logo marks live in `assets/brand/` (including reversed-dark, square monogram, splash) and are never CSS-tokenized or redrawn.

### 4.2 Orthogonal `[data-theme] x [data-mode]` Registry
| Surface | Default Theme | Alternate Theme | Key Tokens |
|---|---|---|---|
| Marketing (`wumihealth.com`) | **Lagoon Ink** (Dark) | **Clinic Paper** (Light) | Lagoon: `#09181b` canvas, `#0f2429` surface, `#f5f6fa` text, `#c7ff2e` acid (`<=5%` viewport), `#00cec9` tide. Paper: `#f7f7f1` paper, `#ffffff` surface, `#0a0a0a` ink. |
| Workstation & Mobile | **Sky Clinical** (Light & Dark) | **Teal·Navy·Gold** (Institutional; **Cyan·Peach** preserved on Mobile) | Sky Light: `#F2FAFC` bg, `#FFFFFF` surface, `#126E84` primary, `#12313A` text. Sky Dark: `#08222A` bg, `#0F313B` surface, `#46C2D6` primary, `#E7F4F7` text. |

- **Theme-Neutral Clinical Status Tokens:** `labNormal` (`#166534`/`#DCFCE7` light, `#4ADE80` dark), `labAbnormal` (`#92600A`/`#FEF3C7` light, `#FBBF24` dark), `labCritical` (`#B91C1C`/`#FEE2E2` light, `#F87171` dark). Status MUST always pair **color + icon + label** (plus marker shape on charts).

### 4.3 Shared Web Primitives & Print Profiles
- Required shared primitives in `apps/hospital-web/src/components/ui/`: `Button`, `Banner`, `StatusBadge`, `DataTable` (`WF-05`: sticky header, `j/k/Enter` row nav, right-aligned `tabular-nums` paisa column), `FormField` (explicit `<label>`, never placeholder-only), `Dialog`/`StepUpAuthDialog`, and `Skeleton`.
- **Icons & Fonts:** Lucide icons across web (`WumiIcons` semantic mapping on mobile). 3-tier font contract: `The Seasons` (marketing serif) + `Satoshi` (marketing/workstation sans) + `Figtree`/`Noto Sans` (mobile) + `Noto Nastaliq Urdu` (RTL) + `JetBrains Mono` (`tabular-nums` clinical/money data).
- **Print Templates (`G-04`):** Dedicated `/print/[type]/[id]` routes locked to Clinic Paper high-contrast (`#0a0a0a` on `#ffffff`) with two `@page` profiles: `thermal` (`80mm auto; margin: 4mm` for receipts/labels/tokens) and `a4` (`A4 portrait; margin: 14mm 16mm` for signed Rx, lab reports, consent summaries).
- **Masked Shared-Desk Identity (`WF-10`):** Display `Name · CNIC ****1234 · WUM-xxxx` — never full CNIC on shared lists or bare names in pickers.

---

## 5. Accessibility (WCAG 2.2 AA) & RTL / i18n (`G-24`, `D-22`)

### 5.1 WCAG 2.2 AA Bar (Mandatory)
- Contrast: `>= 4.5:1` normal text, `>= 3.0:1` large text and UI borders/focus rings; `textPrimary` on `accentSoft` `>= 11.58:1` (`DF-124`). Verified in CI by `wcag_audit.py` and `@axe-core/playwright`.
- Full keyboard operation: logical tab order, visible focus ring, zero keyboard traps in modals.
- Every input has a programmatic `<label>`; errors announce via `role="alert"` and never rely on color alone.
- Interactive target size: `>= 24x24` CSS px on desktop (`>= 44x44` on touch-first mobile).
- `prefers-reduced-motion` disables non-essential transitions.

### 5.2 Urdu / Arabic RTL & Bidirectional Rules (`G-24`, `D-22`)
- `<html lang={locale} dir={isRtl ? 'rtl' : 'ltr'}>` driven by `CountryAdapter.localeRtl`.
- **Logical CSS Only:** Tailwind logical utilities (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `rounded-s-*`) are enforced by lint rule; physical `ml-*`, `mr-*`, `pl-*`, `pr-*`, `left-*`, `right-*` are banned. Flutter uses `EdgeInsetsDirectional` / `AlignmentDirectional`.
- **Nastaliq Typography:** `[dir='rtl']` swaps to `'Noto Nastaliq Urdu', 'Noto Sans Arabic', sans-serif` with `line-height: 2.05` for ascender/descender clearance.
- **Bidirectional Isolation:** CNICs, phone numbers, lab units, and `PKR`/`Rs.` amounts render in `JetBrains Mono` wrapped with `dir="ltr"` and `unicode-bidi: isolate` so numbers never reverse in RTL sentences.
