# WUMI HEALTH — MASTER ENGINEERING RULES & OUTPUT FORMAT (UPLOAD TO ALL 3 BROWSER AIs)

> Upload this file to **Claude**, **ChatGPT**, and **Google AI Pro (Gemini)** as permanent project knowledge (or paste into System / Custom Instructions).
> Generated directly from live Wumi Health repositories on 2026-12-02.

---

## 1. STRICT MULTI-FILE OUTPUT FORMAT (MANDATORY FOR AUTO-APPLY)

Every time you produce code, emit **COMPLETE, DROP-IN FILES** (never partial ellipses like `// ... rest of file`) wrapped in this exact delimiter so our local `apply-inbox.mjs` script writes every file automatically in 1 second:

```text
=== FILE: wumi-health/supabase/migrations/20261202000217_example.sql ===
-- full file content here
=== END FILE ===

=== FILE: wumi-platform/apps/hospital-web/src/components/example.tsx ===
// full file content here
=== END FILE ===
```

**Allowed Path Prefixes ONLY:**
- `wumi-health/supabase/migrations/...`
- `wumi-health/supabase/tests/...`
- `wumi-health/scripts/...`
- `wumi-health/lib/...`
- `wumi-health/test/...`
- `wumi-platform/apps/hospital-web/src/...`
- `wumi-platform/apps/hospital-web/tests/...`
- `wumi-platform/apps/hospital-web/scripts/...`

**NEVER** output edits to `.env*`, `wumi-health/supabase/seed.sql`, or `wumi-health-launchpad/`.

---

## 2. NON-NEGOTIABLE SECURITY & ARCHITECTURE INVARIANTS

### Postgres / Supabase Backend (`wumi-health/supabase/`)
1. Every new table MUST have:
   - `ENABLE ROW LEVEL SECURITY;` and `FORCE ROW LEVEL SECURITY;`
   - `REVOKE ALL ON TABLE public.<tbl> FROM PUBLIC, anon, authenticated;` + minimal `GRANT SELECT` to `authenticated` (mutations ONLY via `SECURITY DEFINER` RPCs).
   - Immutable audit trigger: `AFTER INSERT OR UPDATE OR DELETE ON public.<tbl> FOR EACH ROW EXECUTE FUNCTION authz.audit_row();`
   - Write rate-limit trigger: `BEFORE INSERT OR UPDATE ON public.<tbl> FOR EACH ROW EXECUTE FUNCTION authz.rate_limit_write();`
2. Every `public.api_*` RPC MUST have:
   - `LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = ''`
   - `PERFORM authz.rate_limit('clinical_read', 600, 3600);` (or `'clinical_write', 120, 3600`) **directly in the function body** (required by `read_limits_coverage_test.sql`!).
   - `REVOKE ALL ON FUNCTION ... FROM PUBLIC, anon; GRANT EXECUTE ON FUNCTION ... TO authenticated;`
   - Zero-leak authority-first checks: check `v_uid := (SELECT auth.uid())` (`'not_authenticated'`), `authz.is_active(v_uid)` (`'not_authorized'`), and facility/patient authorization BEFORE existence checks!
   - Always resolve patient IDs through `public.patient_root(p_patient_id)`.
   - Note: `authz.has_patient_access(p_patient_id, p_category)` takes a category text such as `'encounters'`, `'labs'`, `'prescriptions'`, or `NULL`.

### Next.js 16 / React 19 Webapp (`wumi-platform/apps/hospital-web/`)
1. **Zero raw hex colors (`#...`) or hardcoded Tailwind palette utilities** (`bg-emerald-500`, `text-white`, `bg-black`, etc.) anywhere outside `src/app/globals.css`. Use semantic tokens ONLY (`bg-canvas`, `bg-raised`, `bg-surface`, `text-ink`, `text-ink-2`, `text-ink-3`, `border-line`, `border-line-strong`, `bg-accent`, `text-accent`, `text-accent-fg`, `bg-accent-surface`, `text-danger`, `bg-danger-surface`, `text-warn`, `bg-warn-surface`, `text-success`, `bg-success-surface`).
2. **Zero `<title>` inside inline `<svg>`** (triggers React 19 hydration error `#418`). Always use `aria-label` / `aria-hidden="true"` or `<desc>`.
3. **Every modal backdrop/dialog MUST mount via `createPortal(..., document.body)`** so `<MotionEnter>` CSS transforms never trap `position: fixed`.
4. **Zero PHI in `console.*`** (enforced by `check-phi-logs.mjs`).
5. **Zero `.vercel.app` URLs**, zero legacy polyline `W` logos (use `<WumiLogo variant="mark" | "full" />`), zero 4-theme `ThemeToggle` on `/login*` or `/register*`.
6. **Every client chunk MUST stay `<= 250,000` raw bytes** (prefer zero-dependency pure SVG + Tailwind over heavy packages).
7. **Every screen MUST pass `axe-core` WCAG 2.2 AA across ALL 4 themes** (`dark`, `light`, `sky`, `navy`).

### Flutter Mobile App (`wumi-health/lib/`)
1. **Zero `Color(0x...)` raw hex literals in `lib/features/`** — pull exclusively from `Theme.of(context).colorScheme` and `Theme.of(context).extension<WumiColors>()`.
2. **Zero `print(` calls** anywhere in `lib/`.
3. **Zero `.vercel.app` URLs** anywhere in `lib/`.
4. Wrap cards/sections in `WumiAnimatedEntrance` (`lib/core/motion/wumi_motion.dart`) which honors `MediaQuery.disableAnimationsOf(context)`.
5. Every new panel wired into existing home/worklist screens MUST accept `bool silentOnError = false` (defaulting to `true` on home screens) so existing isolated widget tests stay 100% green, and MUST pass `360×640` overflow widget tests in both light and dark themes.

---

## 3. FULL CONSTITUTION 07 (VERBATIM)

# 07 — UI, UX, Brand, Motion & Cross-Platform Parity Constitution

**Status:** MANDATORY · Permanent Engineering Governance  
**Applies to:** `wumi-health-launchpad/` (`wumihealth.com`), `wumi-platform/apps/hospital-web/` (`app.wumihealth.com`), `wumi-health/` (Flutter Mobile App), and `vault/04_decks/` (`wumi_global_deck_v5`).  
**Enforcement:** Automated CI guardrails (`check-tokens.mjs`, `check-phi-logs.mjs`, `check-brand-and-ui-rules.mjs`, `wumi-health/scripts/check_ui_rules.sh`, Playwright `axe-core` WCAG 2.2 AA).

---

## 1. Brand & Logo Hierarchy (Rules `B-01` – `B-05`)

- **`B-01` Official Brand Assets Only (Zero Fake Marks):**
  - Never hand-code geometric polyline `W` SVGs (`M3 7l3.5 10L12 9`, `M6.5 9.25L9.2 15.25`) or approximate the Wumi wordmark with raw text.
  - Webapp renders exclusively via `<WumiLogo variant="full" | "mark" size="xs|sm|md|lg" />` (`src/components/brand/wumi-logo.tsx`).
  - Flutter renders exclusively via `WumiLogo(variant: WumiLogoVariant.primary | .mark | .corporate)` (`lib/core/widgets/wumi_logo.dart`).
  - **Strict Logo Hierarchy:**
    - **Full Wumi Logo** (`wumi-logo-full.png` / `wumi-health-primary.png`): ONLY in primary site/app headers, footers, authentication top bars, splash/launch screens, and A4 print letterheads.
    - **Official Wumi W Mark** (`wumi-mark.svg` / `wumi-mark.png` — emerald-teal `#3db597` calligraphic W + protective arc + navy `#073651` dot, or theme-harmonized accent on dark surfaces): EVERYWHERE ELSE — sidebar headers, mobile navigation chrome, Digital Health Card crests, favicons (`favicon-64.png`, `apple-touch-icon.png`, `icon-512.png`), loading states, and compact badges.
- **`B-02` Unified Production Domain (Zero `.vercel.app` Leaks):**
  - Marketing website lives at `https://wumihealth.com`.
  - Clinic OS & Patient Web Portal live at `https://app.wumihealth.com`.
  - Zero user-facing `.vercel.app` URLs may appear in `wumi-health-launchpad/public/*.html`, `wumi-platform/apps/hospital-web/src/`, `wumi-health/lib/`, or investor pitch decks.
- **`B-03` Auth Portal Aesthetics & Operational Copy:**
  - Public authentication screens (`/login`, `/login/mfa`, `/login/forgot-password`, `/login/reset-password`, `/register`) are a seamless visual extension of `wumihealth.com`.
  - **Theme Lock:** Auth screens support **ONLY** the two website themes (`dark` and `light`), inherited seamlessly via `?theme=dark|light` and the shared `.wumihealth.com` `wumi_site_theme` cookie. Never render the 4-theme workstation `<ThemeToggle />` on public auth routes.
  - **Aurora Hero Split-Pane:** Desktop auth pages render the official `FRAG_AURORA` WebGL2 shader backdrop on the left panel (with CSS gradient fallback and static `prefers-reduced-motion` frame).
  - **Zero Marketing Copy on Auth Screens:** Auth sidebars and verification cards contain only calm, operational sign-in help (session security, recovery instructions, support reference, `"← Back to wumihealth.com"`). Banned strings on `/login*`: `"AAL2 session elevation"`, `"AAL2 Enforcement"`, `"Clinical Infrastructure"`.
  - **Every password input** MUST use `<PasswordInput />` (web) or obscured field with explicit show/hide toggle + Caps Lock awareness (Flutter).
- **`B-04` Demo Authenticator Security Boundary:**
  - Live TOTP assistance on `/login/mfa` (`GET /api/demo/totp`) MUST be gated by BOTH `WUMI_DEMO_MODE=true` (server env) AND strict allowlist check (`email.endsWith('@wumihealth.dev')`).
  - Real clinic, hospital, or production staff accounts NEVER receive TOTP hints, secrets, or auto-fill under any circumstance.
- **`B-05` Printable Clinical & Financial Documents:**
  - Every printable report, prescription, invoice, settlement batch statement, and patient wallet card uses `<PrintButton />` (`@media print` A4 stylesheet, official full logo letterhead or W mark crest, crisp high-contrast ink).

---

## 2. Typography & 4-Theme Semantic Token Discipline (Rules `T-01` – `T-03`)

- **`T-01` Unified Type System:**
  - Web (`wumihealth.com` & `app.wumihealth.com`): `Geist` (`--font-geist-sans`) for UI/headings + `Geist Mono` (`--font-geist-mono`) for IDs, CNICs, timestamps, invoice numbers, and TOTP codes.
  - Every numeric KPI, chart axis, counter, turnaround timer, and currency figure MUST set `font-variant-numeric: tabular-nums` (`tabular-nums`).
- **`T-02` Four Workstation Themes (Authenticated Shells Only):**
  - Authenticated Clinic OS & Patient Web Portal + Flutter Mobile App support 4 named themes:
    1. **Lagoon Ink** (`dark`)
    2. **Clinic Paper** (`light`)
    3. **Sky Clinical** (`sky`)
    4. **Teal · Navy · Gold** (`navy`)
  - Every component MUST pull colors exclusively from semantic CSS custom properties (`var(--bg-canvas)`, `var(--surface-1)`, `var(--text-primary)`, `var(--accent-primary)`, etc.) on Web and `Theme.of(context)` / `WumiColors` on Flutter.
  - Raw hex colors (`#...`) and hardcoded Tailwind color utilities (`bg-emerald-500`, `text-slate-400`, etc.) are strictly forbidden outside `src/app/globals.css` and `lib/core/theme/`.
- **`T-03` High-Contrast QR Quiet Zone Exception:**
  - Patient Digital Health Card QR codes and Clinician Provider Badge QR codes MUST always render dark modules (`#000000`) on a solid white (`#FFFFFF`) quiet zone in ALL 4 themes so optical hospital scanners read reliably on the first pass.

---

## 3. Motion & Clinical Interaction Craft (Rules `M-01` – `M-04`)

- **`M-01` Easing & Timing Physics:**
  - Primary curve across Website, Webapp, and Flutter: `outExpo` (`cubic-bezier(0.22, 1, 0.36, 1)`).
  - Micro-interactions (hover, active press, toggle, badge swap): `140ms – 200ms`.
  - Surface entrances (modals, drawers, route panels, staggered lists): `240ms – 380ms`.
  - Data transitions (KPI counters, chart line/bar draw-in, radial SLA arcs): `450ms – 650ms`.
  - No cartoon springs, excessive bounce, or jarring layout shifts.
- **`M-02` GPU-Only 60fps Properties:**
  - Animate ONLY `transform`, `opacity`, `clip-path`, and `stroke-dashoffset`. Never animate `width`, `height`, `top`, `left`, or `box-shadow` continuously.
- **`M-03` Reduced Motion Mandate:**
  - Every animated component (Web CSS, WebGL `AuroraBackdrop`, Chart draw-in, Flutter `WumiMotion`) MUST respect `prefers-reduced-motion: reduce` / `MediaQuery.disableAnimationsOf(context)` by snapping immediately to the settled resting state.
- **`M-04` Interactive Analytics & Clinical Density:**
  - `Analytics` (`/dashboard`) is a top-level navigation destination visible immediately after sign-in — never buried in secondary drawers.
  - Every role (`Clinic Admin`, `Doctor`, `Lab Tech`, `Pharmacist`, `Nurse / Front Desk`, `Super Admin`, and `Patient`) gets live, DB-backed interactive charts (`7D / 14D / 30D / 90D` switching + hover/keyboard-focus tooltips + `tabular-nums`) powered by zero-PHI aggregated RPCs (`api_get_role_analytics`, `api_get_patient_health_analytics`, `api_get_platform_analytics`).

---

## 4. Technical Correctness, Accessibility & Privacy Gates (Rules `R-19`, `A-01` – `A-03`)

- **`R-19` Zero `<title>` Inside Inline `<svg>` (React 19 Hydration Guard):**
  - Never render `<title>` inside an inline `<svg>` in React 19 / Next.js 16 (triggers React Hydration Error `#418`). Use `aria-label` / `aria-hidden="true"` on the `<svg>` or `<desc>` where needed.
- **`A-01` WCAG 2.2 AA Contrast & Keyboard Accessibility:**
  - Every route in `app.wumihealth.com` MUST pass `axe-core` with **0 violations** across all 4 themes (`dark`, `light`, `sky`, `navy`), including proper `<dl>` structure, focusable scrollable containers (`tabIndex={0}`), focus restoration on modal close, and visible focus rings.
- **`A-02` Zero PHI Logging & Zero-Leak Authorization:**
  - Never log patient names, CNICs, phone numbers, clinical notes, or PINs to `console.*` (web) or `print()`/`debugPrint()` (Flutter).
  - All analytics and read RPCs are `VOLATILE SECURITY DEFINER SET search_path = ''`, execute `authz.rate_limit(...)` directly in the body, fail closed with `'not_authorized'` before existence checks, and record AUDIT-02 reads for cross-actor patient telemetry.
- **`A-03` Client Bundle Budget:**
  - Every Next.js client chunk MUST remain `<= 250,000` raw bytes (`node scripts/client-bundles.mjs` exits `0`). Prefer lightweight pure-SVG interactive chart primitives over heavy third-party charting bundles.

---

## 5. Strict Webapp ↔ Flutter Mobile App Parity (Rules `P-01` – `P-03`)

- **`P-01` Zero Feature Asymmetry:**
  - Every patient capability (Health Insights charts, Digital QR Health Card, Profile/Emergency/Claim code, Longitudinal Timeline, Reports & Attachments, Medications & Self-Asserted Medical Info, Appointment Booking/Cancellation, Granular Consent Scoping + Privacy Vault, Access History, Billing Receipts, Sessions & Security) MUST exist in BOTH `app.wumihealth.com/patient/*` AND the Flutter Mobile App.
  - Every staff capability (Role Analytics, Patient Lookup/Registration/Duplicate Warning, Encounter Documentation, Critical Lab Ack + TAT SLA, Pharmacy Safety Hold + Step-Up Override, Break-Glass Request + Admin Review Queue, Wumi Rails Settlement Batches, Staff Invites/Overrides, Provider Badge QR, Super Admin Org Verification & Platform Analytics) MUST exist in BOTH `app.wumihealth.com` AND the Flutter Mobile App.
- **`P-02` Fail-Closed Patient ↔ Staff Session Isolation:**
  - Patient accounts authenticate at AAL1 into `/patient/*` (optional 2FA enrollment available in `/patient/security`) and are blocked from staff routes.
  - Staff accounts with enrolled TOTP MUST achieve AAL2 before accessing any staff workspace. Dual-role accounts (staff who also hold a patient profile) switch cleanly between Clinic OS and Patient Portal via an explicit switcher.
- **`P-03` Automated CI Enforcement:**
  - `hospital-web`: `npm run lint` runs ESLint + `check-tokens.mjs` + `check-phi-logs.mjs` + `check-brand-and-ui-rules.mjs` (all with planted-violation self-tests).
  - `wumi-health`: CI runs `bash scripts/check_ui_rules.sh` + `flutter analyze` + `flutter test` + full `pgTAP` suite.
  - Any PR violating any rule in this constitution is blocked at CI.

