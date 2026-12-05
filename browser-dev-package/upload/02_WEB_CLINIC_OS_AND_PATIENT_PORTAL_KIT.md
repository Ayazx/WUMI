# WUMI HEALTH — WEBAPP ARCHITECTURE, SEMANTIC TOKENS & COMPONENT KIT

> Upload to **Claude** and **ChatGPT** when building Next.js 16 / React 19 UI features, Server Actions, API routes, or Playwright E2E specs inside `wumi-platform/apps/hospital-web/`.

---

## 1. `package.json`

```json
{
  "name": "hospital-web",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "next dev",
    "build": "next build --webpack",
    "start": "next start",
    "lint": "eslint && node scripts/check-tokens.mjs && node scripts/check-phi-logs.mjs && node scripts/check-brand-and-ui-rules.mjs",
    "test:e2e": "playwright test",
    "test:unit": "node --test scripts/*.test.mjs"
  },
  "dependencies": {
    "@supabase/ssr": "^0.12.7",
    "@supabase/supabase-js": "^2.119.0",
    "lucide-react": "^1.84.0",
    "next": "16.4.5",
    "react": "19.3.0",
    "react-dom": "19.3.0"
  },
  "devDependencies": {
    "@axe-core/playwright": "^4.14.0",
    "@playwright/test": "^1.65.0",
    "@tailwindcss/postcss": "^4.3.5",
    "@tailwindcss/turbopack": "^4",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^9",
    "eslint-config-next": "16.4.5",
    "tailwindcss": "^4",
    "typescript": "^5"
  }
}

```

---

## 2. ALL LIVE ROUTES (50)

```text
src/app/(patient)/patient/access-history/page.tsx
src/app/(patient)/patient/appointments/page.tsx
src/app/(patient)/patient/billing/page.tsx
src/app/(patient)/patient/card/page.tsx
src/app/(patient)/patient/consents/page.tsx
src/app/(patient)/patient/family/page.tsx
src/app/(patient)/patient/medications/page.tsx
src/app/(patient)/patient/messages/page.tsx
src/app/(patient)/patient/page.tsx
src/app/(patient)/patient/profile/page.tsx
src/app/(patient)/patient/records/page.tsx
src/app/(patient)/patient/reports/page.tsx
src/app/(patient)/patient/security/page.tsx
src/app/(shell)/billing/[id]/page.tsx
src/app/(shell)/billing/page.tsx
src/app/(shell)/dashboard/page.tsx
src/app/(shell)/lab/[orderId]/page.tsx
src/app/(shell)/lab/page.tsx
src/app/(shell)/merge/page.tsx
src/app/(shell)/onboarding/register-organization/page.tsx
src/app/(shell)/operations/page.tsx
src/app/(shell)/outbox/page.tsx
src/app/(shell)/page.tsx
src/app/(shell)/patients/[id]/page.tsx
src/app/(shell)/pharmacy/page.tsx
src/app/(shell)/platform/page.tsx
src/app/(shell)/queue/page.tsx
src/app/(shell)/rails/page.tsx
src/app/(shell)/reception/page.tsx
src/app/(shell)/reception/register/page.tsx
src/app/(shell)/schedule/page.tsx
src/app/(shell)/sessions/page.tsx
src/app/(shell)/staff/[userId]/page.tsx
src/app/(shell)/staff/page.tsx
src/app/(shell)/verify/page.tsx
src/app/(shell)/visits/[id]/page.tsx
src/app/(shell)/worklist/page.tsx
src/app/api/demo/totp/route.ts
src/app/api/patients/[id]/export/route.ts
src/app/api/patients/me/export/route.ts
src/app/api/v1/patients/lookup/route.ts
src/app/api/v1/worklist/route.ts
src/app/auth/signout/route.ts
src/app/billing/[id]/receipt/page.tsx
src/app/login/forgot-password/page.tsx
src/app/login/mfa/page.tsx
src/app/login/page.tsx
src/app/login/reset-password/page.tsx
src/app/register/page.tsx
src/app/unavailable/page.tsx
```

---

## 3. SHARED COMPONENTS (71) & LIB UTILITIES (14)

### Components
```text
src/components/billing-export-controls.tsx
src/components/brand/aurora-backdrop.tsx
src/components/brand/auth-portal-shell.tsx
src/components/brand/wumi-logo.tsx
src/components/care-messages-thread.tsx
src/components/care-plan-modal.tsx
src/components/care-plans-panel.tsx
src/components/certificate-modal.tsx
src/components/certificates-panel.tsx
src/components/charts/animated-counter.tsx
src/components/charts/area-line-chart.tsx
src/components/charts/donut-breakdown-chart.tsx
src/components/charts/grouped-bar-chart.tsx
src/components/charts/index.ts
src/components/charts/radial-sla-gauge.tsx
src/components/charts/timeframe-switcher.tsx
src/components/clinical-referral-modal.tsx
src/components/command-palette.tsx
src/components/consent-breakglass-modal.tsx
src/components/critical-ack-banner.tsx
src/components/demo-login-helper.tsx
src/components/immunization-modal.tsx
src/components/immunizations-panel.tsx
src/components/inbox-refresh.tsx
src/components/live-clock.tsx
src/components/mfa-code-input.tsx
src/components/motion/motion-enter.tsx
src/components/nav-links.tsx
src/components/nav.tsx
src/components/notification-bell.tsx
src/components/patient-shell.tsx
src/components/patient-timeline.tsx
src/components/patient/appointment-booking-form.tsx
src/components/patient/cnic-reveal.tsx
src/components/patient/dependent-modal.tsx
src/components/patient/family-care-panel.tsx
src/components/patient/patient-care-plans-card.tsx
src/components/patient/patient-certificates-card.tsx
src/components/patient/patient-data.ts
src/components/patient/patient-immunizations-card.tsx
src/components/patient/patient-nav-links.tsx
src/components/patient/patient-referrals-card.tsx
src/components/patient/vitals-switcher.tsx
src/components/prescription-safety-preview.tsx
src/components/print-button.tsx
src/components/provider-badge-modal.tsx
src/components/qr-card-scanner.tsx
src/components/rails-settlement-controls.tsx
src/components/shell.tsx
src/components/shortcuts-help.tsx
src/components/soap-quick-fill.tsx
src/components/theme-toggle.tsx
src/components/ui/banner.tsx
src/components/ui/button.tsx
src/components/ui/copy-button.tsx
src/components/ui/empty-state.tsx
src/components/ui/page-header.tsx
src/components/ui/password-input.tsx
src/components/ui/section-card.tsx
src/components/ui/stat-card.tsx
src/components/ui/status-badge.tsx
src/components/ui/submit-button.tsx
src/components/vitals-trend-strip.tsx
src/components/workspaces/admin-workspace.tsx
src/components/workspaces/doctor-workspace.tsx
src/components/workspaces/fallback-workspace.tsx
src/components/workspaces/lab-workspace.tsx
src/components/workspaces/nurse-workspace.tsx
src/components/workspaces/pharmacist-workspace.tsx
src/components/workspaces/super-admin-workspace.tsx
src/components/workspaces/workspace-ui.tsx
```

### Lib Utilities
```text
src/lib/action-helpers.ts
src/lib/auth/claims.ts
src/lib/dashboard-nav.ts
src/lib/demo-totp.ts
src/lib/errors.ts
src/lib/facility-actions.ts
src/lib/facility-context.ts
src/lib/facility-selection.ts
src/lib/notification-actions.ts
src/lib/prescription-safety.ts
src/lib/qr-svg.ts
src/lib/supabase/client.ts
src/lib/supabase/server.ts
src/lib/use-hydrated.ts
```

---

## 4. SEMANTIC CSS DESIGN TOKENS (`src/app/globals.css` — ALL 4 THEMES)
**NEVER use raw hex or Tailwind palette colors outside `globals.css`. Use ONLY these semantic classes!**

```css
@import "tailwindcss";

/* Wumi workstation design tokens — 4 official themes:
 * Lagoon Ink (dark default), Clinic Paper (light), Sky Clinical (sky), Teal · Navy · Gold (navy).
 * Single source of colour across the entire workstation.
 * Rule: no hex or Tailwind palette literal outside this file (DESIGN-CONSTITUTION D-01/D-04).
 */
:root {
  color-scheme: dark;

  --surface-base: #09181b;
  --surface-band: #0c2124;
  --surface-raised: #0f2429;
  --surface-sunken: #061114;
  --surface-hover: #132c31;

  --border: rgba(245, 246, 250, 0.10);
  --border-strong: rgba(245, 246, 250, 0.20);

  --text-primary: #f5f6fa;
  --text-secondary: #d7e3e5;
  --text-muted: #93a9ac;
  --text-subtle: #7e9699;

  --accent: #c7ff2e;
  --accent-hover: #a7e302;
  --accent-fg: #041e23;
  --accent-text: #c7ff2e;
  --accent-surface: rgba(199, 255, 46, 0.11);

  --tide: #00cec9;

  --success: #25c77a;
  --success-surface: rgba(37, 199, 122, 0.14);
  --warn: #fbbf24;
  --warn-surface: rgba(251, 191, 36, 0.14);
  --danger: #ff8286;
  --danger-surface: rgba(225, 39, 46, 0.16);

  --lift-sm: 0 0 0 1px rgba(231, 255, 242, 0.07), 0 1px 2px rgba(2, 12, 15, 0.5);
  --lift-md: 0 0 0 1px rgba(231, 255, 242, 0.08), 0 10px 28px -12px rgba(2, 12, 15, 0.7);

  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;

  --ease-out-expo: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
  --ring: var(--accent-text);

  --brand-mark-w: #3db597;
  --brand-mark-dot: #e8f4f6;
  --auth-aurora-fallback: radial-gradient(120% 90% at 35% 15%, rgba(0, 206, 201, 0.22) 0%, #0d2226 42%, #0b0d0e 100%);
  --auth-guilloche: repeating-linear-gradient(135deg, transparent 0 6px, rgba(255, 255, 255, 0.055) 6px 7px);
}

[data-theme="light"] {
  color-scheme: light;

  --surface-base: #f7f7f1;
  --surface-band: #f1f8dd;
  --surface-raised: #ffffff;
  --surface-sunken: #f0f2ea;
  --surface-hover: #eef2e6;

  --border: rgba(10, 10, 10, 0.12);
  --border-strong: rgba(10, 10, 10, 0.24);

  --text-primary: #0a0a0a;
  --text-secondary: #1d1f24;
  --text-muted: #525a54;
  --text-subtle: #646d67;

  --accent: #0a0a0a;
  --accent-hover: #1d1f24;
  --accent-fg: #f7f7f1;
  --accent-text: #11623b;
  --accent-surface: rgba(17, 98, 59, 0.10);

  --tide: #0a6f6d;

  --success: #11623b;
  --success-surface: rgba(17, 98, 59, 0.10);
  --warn: #92400e;
  --warn-surface: rgba(217, 119, 6, 0.14);
  --danger: #a5151d;
  --danger-surface: rgba(165, 21, 29, 0.10);

  --lift-sm: 0 1px 2px rgba(10, 10, 10, 0.06);
  --lift-md: 0 8px 24px -10px rgba(10, 10, 10, 0.12);

  --brand-mark-w: #3db597;
  --brand-mark-dot: #073651;
  --auth-aurora-fallback: radial-gradient(120% 90% at 35% 15%, rgba(0, 206, 201, 0.18) 0%, #d9e9dd 46%, #f1f4ef 100%);
  --auth-guilloche: repeating-linear-gradient(135deg, transparent 0 6px, rgba(13, 20, 16, 0.055) 6px 7px);
}

[data-theme="sky"] {
  color-scheme: light;

  --surface-base: #f2fafc;
  --surface-band: #e1f6f7;
  --surface-raised: #ffffff;
  --surface-sunken: #e8f4f6;
  --surface-hover: #d8eff2;

  --border: rgba(18, 49, 58, 0.12);
  --border-strong: rgba(18, 49, 58, 0.22);

  --text-primary: #12313a;
  --text-secondary: #244852;
  --text-muted: #48656c;
  --text-subtle: #516d73;

  --accent: #0d5c70;
  --accent-hover: #0a4a5b;
  --accent-fg: #ffffff;
  --accent-text: #0a4a5b;
  --accent-surface: rgba(13, 92, 112, 0.10);

  --tide: #0a6f6d;

  --success: #166534;
  --success-surface: #dcfce7;
  --warn: #92600a;
  --warn-surface: #fef3c7;
  --danger: #b91c1c;
  --danger-surface: #fee2e2;

  --lift-sm: 0 1px 2px rgba(18, 49, 58, 0.08);
  --lift-md: 0 8px 24px -10px rgba(18, 49, 58, 0.14);

  --brand-mark-w: #3db597;
  --brand-mark-dot: #073651;
  --auth-aurora-fallback: radial-gradient(120% 90% at 35% 15%, rgba(0, 206, 201, 0.18) 0%, #d9e9dd 46%, #f1f4ef 100%);
  --auth-guilloche: repeating-linear-gradient(135deg, transparent 0 6px, rgba(13, 20, 16, 0.055) 6px 7px);
}

[data-theme="navy"] {
  color-scheme: dark;

  --surface-base: #0a1822;
  --surface-band: #0f2230;
  --surface-raised: #122a3a;
  --surface-sunken: #07121a;
  --surface-hover: #183649;

  --border: rgba(230, 239, 244, 0.11);
  --border-strong: rgba(230, 239, 244, 0.22);

  --text-primary: #e6eff4;
  --text-secondary: #c4d6e0;
  --text-muted: #8ea5b2;
  --text-subtle: #839ba7;

  --accent: #2dd4bf;
  --accent-hover: #14b8a6;
  --accent-fg: #042f2e;
  --accent-text: #2dd4bf;
  --accent-surface: rgba(45, 212, 191, 0.12);

  --tide: #d9a93a;

  --success: #4ade80;
  --success-surface: rgba(74, 222, 128, 0.14);
  --warn: #fbbf24;
  --warn-surface: rgba(251, 191, 36, 0.14);
  --danger: #ffa3a3;
  --danger-surface: rgba(248, 113, 113, 0.14);

  --lift-sm: 0 0 0 1px rgba(230, 239, 244, 0.08), 0 1px 2px rgba(2, 8, 14, 0.5);
  --lift-md: 0 0 0 1px rgba(230, 239, 244, 0.08), 0 8px 24px -10px rgba(2, 8, 14, 0.65);

  --brand-mark-w: #3db597;
  --brand-mark-dot: #e6eff4;
  --auth-aurora-fallback: radial-gradient(120% 90% at 35% 15%, rgba(0, 206, 201, 0.22) 0%, #0d2226 42%, #0b0d0e 100%);
  --auth-guilloche: repeating-linear-gradient(135deg, transparent 0 6px, rgba(255, 255, 255, 0.055) 6px 7px);
}

@theme inline {
  --color-surface: var(--surface-base);
  --color-band: var(--surface-band);
  --color-raised: var(--surface-raised);
  --color-sunken: var(--surface-sunken);
  --color-hover: var(--surface-hover);
  --color-line: var(--border);
  --color-line-strong: var(--border-strong);

  --color-ink: var(--text-primary);
  --color-ink-2: var(--text-secondary);
  --color-ink-3: var(--text-muted);
  --color-ink-4: var(--text-subtle);

  --color-accent: var(--accent);
  --color-accent-hover: var(--accent-hover);
  --color-accent-fg: var(--accent-fg);
  --color-accent-ink: var(--accent-text);
  --color-accent-surface: var(--accent-surface);

  --color-tide: var(--tide);

  --color-success: var(--success);
  --color-success-surface: var(--success-surface);
  --color-warn: var(--warn);
  --color-warn-surface: var(--warn-surface);
  --color-danger: var(--danger);
  --color-danger-surface: var(--danger-surface);

  --shadow-lift-sm: var(--lift-sm);
  --shadow-lift-md: var(--lift-md);

  --radius-token-sm: var(--radius-sm);
  --radius-token-md: var(--radius-md);
  --radius-token-lg: var(--radius-lg);

  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}

body {
  background: var(--surface-base);
  color: var(--text-primary);
  font-family: var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif;
  font-feature-settings: "tnum" 1;
}

/* Guarantee WCAG AAA contrast on every solid accent CTA across all routes,
 * including routes still carrying `bg-accent text-ink`:
 * Lagoon Ink dark: #041e23 on #c7ff2e (14.6:1).
 * Clinic Paper light: #f7f7f1 on #0a0a0a (18.4:1).
 */
button.bg-accent,
a.bg-accent,
.bg-accent {
  background-color: var(--accent);
  color: var(--accent-fg) !important;
}

/* Theme picker swatches — defined here so components stay free of raw colour literals. */
.theme-swatch-dark {
... [truncated at 240 lines; full file has 468 lines]

```

---

## 5. CORE SERVER & AUTH PATTERNS

### `src/lib/supabase/server.ts`
```ts
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { supabaseEnv } from "./client";

/**
 * Server client — server components, route handlers, server actions.
 * Session lives in httpOnly cookies so the workstation app can render
 * role-scoped screens on the server without shipping tokens to the browser.
 */
export async function createServerSupabase() {
  const { url, key } = supabaseEnv();
  const cookieStore = await cookies();

  return createServerClient(url, key, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (cookiesToSet) => {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          // Server components cannot set cookies; middleware refreshes the session.
        }
      },
    },
  });
}

```

### `src/middleware.ts`
```ts
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { isUnreachable } from "@/lib/errors";

/**
 * Refreshes the Supabase session on every navigation and keeps unauthenticated
 * users out of the workstation routes.
 */
export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return response;

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (cookiesToSet) => {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value),
        );
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
      },
    },
  });

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  const path = request.nextUrl.pathname;
  const isPublic =
    path.startsWith("/login") ||
    path.startsWith("/register") ||
    path.startsWith("/auth") ||
    path.startsWith("/unavailable");
  const isApi = path.startsWith("/api/");

  // API routes return JSON status codes (401/403/503) instead of HTML login/MFA redirects.
  if (isApi) {
    return response;
  }

  // A dead server is not a signed-out user. Without this, an outage sent every desk to the sign-in
  // page, where their correct password failed too — which teaches staff that the app is broken
  // rather than the network. The session is still in its cookie; only the check could not run.
  if (!user && !isPublic && isUnreachable(authError?.message)) {
    const redirect = request.nextUrl.clone();
    redirect.pathname = "/unavailable";
    return NextResponse.redirect(redirect);
  }

  // Staff accounts with an enrolled authenticator must reach aal2 before any
  // authenticated screen renders. The server action redirects here; this keeps a
  // manually-typed URL from slipping through.
  if (user && !isPublic) {
    const { data: aal } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
    if (aal?.nextLevel === "aal2" && aal.currentLevel !== "aal2") {
      const redirect = request.nextUrl.clone();
      redirect.pathname = "/login/mfa";
      return NextResponse.redirect(redirect);
    }
  }

  if (!user && !isPublic) {
    const redirect = request.nextUrl.clone();
    redirect.pathname = "/login";
    return NextResponse.redirect(redirect);
  }

  if (user && path === "/login") {
    const redirect = request.nextUrl.clone();
    redirect.pathname = "/";
    return NextResponse.redirect(redirect);
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|ico|webp|css|js|map)$).*)",
  ],
};

```

### `src/lib/errors.ts` (excerpt)
```ts
/**
 * Refusal codes are API contract (API-03): the RPC raises P0001 with a stable
 * snake_case message and the UI must show a human sentence plus the code, never
 * the bare code and never a generic "error" (WF-09).
 */
const human: Record<string, string> = {
  not_authorized:
    "Your role cannot open patient records. Ask a clinician or an administrator to look this up.",
  not_authenticated: "Your session expired. Sign in again.",
  lookup_input_required: "Type a CNIC or scan a card first.",
  rate_limited:
    "Too many requests from this account in this window. Nothing further was read or written. Wait until the window ends, then try once more.",
  rate_limit_exceeded:
    "Too many requests from this account in this window. Nothing further was read or written. Wait until the window ends, then try once more.",
  invalid_argument: "That value is not valid. Check it and try again.",
  insufficient_authority: "You do not have permission for this action.",
  facility_not_available: "That facility is not available for your account.",
  facility_frozen: "Writes are temporarily frozen at this facility. Contact an administrator.",
  facility_writes_frozen: "Writes are temporarily frozen at this facility. Contact an administrator.",
  not_found: "No matching record.",
  patient_not_found: "No such patient record.",
  invoice_not_found: "No such invoice at this facility.",
  order_not_found: "No such lab order at this facility.",
  contraindicated_blocked:
    "Blocked by a contraindicated drug interaction. This prescription cannot be dispensed here — contact the prescriber.",
  already_claimed: "Someone else has already taken this item. Refresh the list.",
  already_accepted: "This item has already been accepted.",
  already_paid: "This invoice is already paid.",
  slot_taken:
    "Someone else just took that time. Pick one of the alternative times below, or choose another day.",
  conflict: "The record changed while you were working. Reload and try again.",
  idempotency_conflict:
    "This request key was already used with different details. Start a fresh submission.",
  invalid_request_id: "The request identifier is missing or invalid. Reload and try again.",
  encounter_conflict:
    "A colleague saved this encounter while you were writing. Reload to see their note — your text has not been saved.",
  analyte_not_in_panel:
    "That analyte is not part of the panel that was ordered. Add the test as its own order instead.",
  step_up_required:
    "That password was not accepted, so nothing was signed. Try again.",
  reauth_required:
    "Signing and dispensing need your own password. That one was not accepted, so nothing was written.",
  reason_required: "A reason is required for this action.",
  consent_required: "Patient consent is required before accessing this record.",
  consent_revoked: "Patient consent has been revoked.",
  invalid_cnic: "Enter a valid 13-digit CNIC (for example 35202-1234567-1).",
  invalid_phone: "Enter a valid phone number.",
  cnic_matches_existing_record:
    "A patient record with this CNIC already exists at this facility.",
  // Lab
  empty_report: "A report with no results cannot be released. Enter at least one value.",
  report_not_for_order: "That report does not belong to this order.",
  invalid_unit: "That unit is not valid for this analyte.",
  unit_mismatch: "That unit does not match the analyte. Check the result's unit.",
  invalid_interpretation:
    "That abnormal flag is not one the database accepts (normal, low, high, or critical).",
  invalid_priority: "That priority is not one the lab queue accepts.",
  invalid_range: "A reference range needs both a low and a high, and low cannot exceed high.",
  not_a_lab_member: "You are not a member of a laboratory, so the lab desk is not open to you.",
  // Pharmacy
  prescription_expired: "This prescription has expired. The prescriber has to issue a new one.",
  prescription_not_dispensable:
    "This prescription cannot be dispensed in its current state — check whether it was already filled or cancelled.",
  no_refills_left: "No refills left. The prescriber has to authorise another one.",
  over_dispense: "That is more than the prescribed quantity.",
  unacknowledged_interaction:
    "Every safety finding needs a recorded reason before this can be dispensed.",
  safety_check_failed:
    "The interaction check could not run, so nothing was dispensed. Try again; if it keeps failing, a pharmacist has to review outside the system.",
  safety_findings_changed:
    "The safety findings changed while you were reviewing. Reload and review them again.",
  invalid_fulfillment_actor: "That kind of desk cannot fill this prescription.",
  not_a_pharmacy_member:
    "You are not a member of a pharmacy, so the pharmacy desk is not open to you.",
  no_valid_targets: "No desk at this facility can receive this item.",
  // Records and visits
  encounter_not_editable:
    "That visit is signed and closed. A change now needs an addendum, not an edit.",
  encounter_not_found: "No such visit on this record.",
  encounter_not_finalized:
    "This visit is not signed yet, so it is edited rather than amended. Nothing was added.",
  addendum_text_required: "Type the addendum before saving.",
  linked_encounter_locked_or_invalid:
    "The visit this belongs to is closed, so nothing can be added to it.",
  invalid_encounter_class: "That visit type is not one the facility offers (for example AMB or EMER).",
  invalid_visibility_scope: "That visibility scope is not one this record supports.",
  unknown_practitioner: "That practitioner is not registered at this facility.",
  // Requests and lists
  invalid_quantity: "Quantity has to be a number greater than zero.",
  invalid_arguments: "Some values were rejected. Check the fields and try again.",
  range_too_large: "That date range is too wide to load. Narrow it and try again.",
  too_many_ids: "Too many items were sent at once.",
  invalid_amount: "Enter a valid positive amount.",
  invalid_payment_method: "Select a supported payment method.",
  payment_exceeds_balance: "Payment amount exceeds the remaining invoice balance.",
  patient_already_merged: "This patient record has already been merged.",
  cannot_merge_same_patient: "Source and target patient records must be different.",
  invalid_facilities_response: "Could not read facility memberships. Try again.",
  // Organization onboarding & staff invites
  invite_not_found: "No matching staff invite was found for that code. Check the code and try again.",
  invite_expired: "This staff invite has expired. Ask your facility administrator to issue a new invite.",
  invite_email_mismatch:
    "This invite is restricted to a different email address. Sign in with the invited account or ask an administrator for a new invite.",
  application_not_pending: "This organization application has already been reviewed and is no longer pending.",
  organization_not_found: "No matching organization application was found.",
  invalid_decision: "Choose either approve or reject to review this application.",
  rejection_reason_required: "Provide a rejection reason before rejecting an organization application.",
  invalid_facility_type:
    "Select a valid facility type (clinic, dental, hospital, lab, or pharmacy).",
  invalid_role: "Select a valid staff role for this facility.",
  user_not_pending: "This staff account is no longer pending approval.",
  invalid_state_transition:
    "This referral has already been finalized and cannot be changed.",
  invalid_state:
    "This item can no longer be changed in its current state.",
  already_exists:
    "This link or record already exists.",
  limit_exceeded:
    "The maximum number of active links has been reached. Remove an existing one before adding another.",
  verification_code_unavailable:
... [truncated at 120 lines; full file has 209 lines]

```

---

## 6. REUSABLE BRAND, MOTION, CHART & UI PRIMITIVES

### `src/components/charts/index.ts`
```ts
export {
  AreaLineChart,
  type AreaLineChartProps,
  type AreaLineSeries,
  type AreaLinePoint,
  type ReferenceBand,
  type ChartTone,
} from "./area-line-chart";
export {
  GroupedBarChart,
  type GroupedBarChartProps,
  type GroupedBarSeries,
  type GroupedBarDatum,
} from "./grouped-bar-chart";
export {
  DonutBreakdownChart,
  type DonutBreakdownChartProps,
  type DonutSlice,
} from "./donut-breakdown-chart";
export {
  RadialSlaGauge,
  type RadialSlaGaugeProps,
  type GaugeTone,
} from "./radial-sla-gauge";
export {
  AnimatedCounter,
  type AnimatedCounterProps,
} from "./animated-counter";
export {
  TimeframeSwitcher,
  type TimeframeSwitcherProps,
  type TimeframeOption,
} from "./timeframe-switcher";

```

### `src/components/brand/wumi-logo.tsx`
```tsx
import Image from "next/image";

export type WumiLogoSize = "xs" | "sm" | "md" | "lg";

export type WumiLogoProps = {
  /** 'full' ONLY for primary headers, footers, auth top bar, and print letterheads. 'mark' everywhere else. */
  variant: "full" | "mark";
  size?: WumiLogoSize;
  /** Optional monochrome override for thermal/A4 print or single-ink badges */
  monochrome?: boolean;
  /** Set true when paired with adjacent visible "Wumi" text so screen readers do not repeat the label. */
  decorative?: boolean;
  className?: string;
};

const MARK_SIZE_PX: Record<WumiLogoSize, number> = {
  xs: 20,
  sm: 24,
  md: 28,
  lg: 36,
};

const FULL_HEIGHT_CLASS: Record<WumiLogoSize, string> = {
  xs: "h-[22px]",
  sm: "h-[26px]",
  md: "h-[30px]",
  lg: "h-[38px]",
};

/**
 * Official Wumi Health brand logo component.
 * - `variant="mark"` renders the exact 3-path calligraphic W + dot emblem using CSS variables
 *   (`--brand-mark-w`, `--brand-mark-dot`) so theme contrast and print ink stay governed by `globals.css`.
 * - `variant="full"` renders the official full wordmark lockup matching `wumihealth.com`.
 */
export function WumiLogo({
  variant,
  size = "md",
  monochrome = false,
  decorative = false,
  className = "",
}: WumiLogoProps) {
  if (variant === "full") {
    const heightClass = FULL_HEIGHT_CLASS[size];
    return (
      <Image
        src="/brand/wumi-logo-full.png"
        alt={decorative ? "" : "Wumi Health"}
        width={320}
        height={151}
        unoptimized
        aria-hidden={decorative || undefined}
        className={`wumi-logo-full ${monochrome ? "wumi-logo-full-mono-dark" : ""} block w-auto shrink-0 select-none ${heightClass} ${className}`.trim()}
      />
    );
  }

  const px = MARK_SIZE_PX[size];
  const wFill = monochrome ? "currentColor" : "var(--brand-mark-w)";
  const dotFill = monochrome ? "currentColor" : "var(--brand-mark-dot)";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 8972.53 8972.53"
      width={px}
      height={px}
      fillRule="nonzero"
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Wumi Health"}
      aria-hidden={decorative || undefined}
      className={`shrink-0 select-none ${className}`.trim()}
    >
      {!decorative && <desc>Wumi Health emblem</desc>}
      <path
        d="M7343.43 1597.57C7343.43 1188.16 7675.33 856.259 8084.74 856.259C8494.16 856.259 8826.05 1188.16 8826.05 1597.57C8826.05 2006.99 8494.16 2338.88 8084.74 2338.88C7675.33 2338.88 7343.43 2006.99 7343.43 1597.57Z"
        fill={dotFill}
      />
      <path
        d="M207.698 5674.37C207.698 5674.37 42.3366 5690.66 18.4686 5397.31C-5.39944 5103.96-138.748 1874.08 3213.17 589.408C3213.17 589.408 4910.48 96.4162 6543.76 761.914C6543.76 761.914 7060.94 956.986 6948.61 1274.99C6869.81 1485.11 6475.82 1274.99 6475.82 1274.99C6475.82 1274.99 3358.75-194.789 1170.6 2744.26C1170.6 2744.26 445.866 3590.81 445.866 5397.31C445.866 5397.31 469.604 5674.37 207.698 5674.37Z"
        fill={wFill}
      />
      <path
        d="M8655 2790.02C8638.64 2790.61 8621.39 2793.35 8603.36 2798.44C8603.36 2798.44 8377.68 2827.5 8423.69 3008.09C8423.69 3008.09 8704.22 5148.5 7437.93 7035.38C6363.04 8463.17 5590.3 7579.17 5520.9 7487.07C5395.61 7345.02 5074.54 6882.28 5420.78 6511.92C5420.78 6511.92 6647.47 4850.6 6495.83 3850.73C6275.37 3053.47 5661.06 3256.99 5345.39 3471.59C5345.39 3471.59 5073.59 3694.51 4944.81 3967.26C4424.66 5033.89 4558.45 6081.68 4558.45 6081.68C4622.93 6948.39 4375.53 7035.39 4360.84 7069.08C4140.45 7322.48 2718.73 8566.31 2258.23 7544.73C1959.15 6938.04 2447.95 5061.63 2662.65 4612.95C2877.35 4164.26 3170.01 3609.13 2965.08 3471.59C2965.08 3471.59 2754.89 3228.68 2301.67 4135.11C1848.46 5041.54 1134.41 7085.57 1959.19 8130.67C2783.97 9175.78 4305.4 8058.31 4716.01 7421.2C4716.01 7421.2 5214.01 8483.51 6081.79 8419.32C6081.79 8419.32 8108.28 8549.61 8886.1 4850.61C8886.1 4850.61 9162.37 2771.81 8655 2790.02ZM5861.74 3727.96C5868.63 3728.19 5875.57 3728.74 5882.53 3729.6C6079.9 3815.79 5952.01 4405.27 5952.01 4405.27C5952.01 4405.27 5659.8 5352.46 5031.14 6107.94C5031.14 6107.94 5142.99 5236.43 5148.88 5082.9C5154.67 4931.78 5427.87 3713.36 5861.74 3727.96Z"
        fill={wFill}
      />
    </svg>
  );
}

```

### `src/components/motion/motion-enter.tsx`
```tsx
import type { CSSProperties, ReactNode } from "react";

export type MotionEnterProps = {
  children: ReactNode;
  /** Optional stagger delay in milliseconds (capped smoothly at 240ms to keep interfaces snappy). */
  delayMs?: number;
  className?: string;
};

/**
 * Lightweight CSS-driven vertical settle primitive (`6px`, `260ms outExpo`).
 * Zero client JS required, zero hydration mismatch, instant end-state under `prefers-reduced-motion: reduce`.
 */
export function MotionEnter({ children, delayMs = 0, className = "" }: MotionEnterProps) {
  const clampedDelay = Math.max(0, Math.min(240, delayMs));
  const style: CSSProperties | undefined =
    clampedDelay > 0 ? { animationDelay: `${clampedDelay}ms` } : undefined;

  return (
    <div className={`wumi-enter ${className}`.trim()} style={style}>
      {children}
    </div>
  );
}

```

### `src/components/ui/status-badge.tsx`
```tsx
/**
 * One mapping from a domain status to a label and a tone. Never pick a colour
 * per screen (WF-06). Unknown statuses render neutrally rather than crashing on
 * a status the UI has not learned yet.
 */
const statuses: Record<
  string,
  { label: string; tone: "neutral" | "open" | "active" | "done" | "closed" }
> = {
  // appointments
  booked: { label: "Expected", tone: "open" },
  arrived: { label: "In waiting room", tone: "active" },
  fulfilled: { label: "Seen", tone: "done" },
  cancelled: { label: "Cancelled", tone: "closed" },
  no_show: { label: "No-show", tone: "closed" },
  // invoices
  draft: { label: "Draft", tone: "neutral" },
  issued: { label: "Issued", tone: "open" },
  partially_paid: { label: "Partially paid", tone: "open" },
  paid: { label: "Paid", tone: "done" },
  void: { label: "Void", tone: "closed" },
  // rails ledger (one truth across billing and rails)
  accrued: { label: "Accrued", tone: "open" },
  invoiced: { label: "Invoiced", tone: "active" },
  settled: { label: "Settled", tone: "done" },
  // orders / prescriptions
  ordered: { label: "Ordered", tone: "open" },
  claimed: { label: "Claimed", tone: "active" },
  resulted: { label: "Resulted", tone: "active" },
  signed: { label: "Signed", tone: "done" },
  dispensed: { label: "Dispensed", tone: "done" },
  refused: { label: "Refused", tone: "closed" },
  // clinical referrals
  pending: { label: "Pending", tone: "open" },
  accepted: { label: "Accepted", tone: "active" },
  completed: { label: "Completed", tone: "done" },
  declined: { label: "Declined", tone: "closed" },
};

const tones = {
  neutral: "bg-raised text-ink-3 border-line-strong",
  open: "bg-accent-surface text-accent-ink border-accent-ink/35",
  active: "bg-warn-surface text-warn border-warn/35",
  done: "bg-success-surface text-success border-success/35",
  closed: "bg-danger-surface text-danger border-danger/35",
} as const;

export function StatusBadge({ status }: { status: string }) {
  const meta = statuses[status] ?? {
    label: status.replace(/_/g, " "),
    tone: "neutral" as const,
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] shadow-[var(--lift-sm)] transition-colors duration-150 ease-[var(--ease-out-expo)] ${tones[meta.tone]}`}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
      {meta.label}
    </span>
  );
}

```

---

## 7. GOLDEN REFERENCE PORTAL MODAL + SERVER ACTION COMPONENT (`src/components/clinical-referral-modal.tsx`)
Follow this exact `createPortal(..., document.body)` + semantic-token + accessibility pattern for modals:

```tsx
"use client";

import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { Send, Stethoscope, X } from "lucide-react";

export type ClinicalReferralActionResult = {
  ok: boolean;
  error?: string;
};

type ClinicalReferralModalProps = {
  patientId: string;
  patientName: string;
  encounterId?: string | null;
  facilities?: { id: string; name: string }[];
  createReferralAction: (formData: FormData) => Promise<ClinicalReferralActionResult>;
};

const SPECIALTY_OPTIONS = [
  "Cardiology",
  "Endocrinology",
  "Neurology",
  "Ophthalmology",
  "Orthopedics",
  "Pulmonology",
  "Nephrology",
  "General Surgery",
  "Other",
] as const;

const INPUT_CLASS =
  "w-full rounded-[var(--radius-sm)] border border-line-strong bg-sunken px-3 py-2 text-sm text-ink placeholder:text-ink-4 outline-none transition-colors duration-150 focus:border-accent-ink";

export function ClinicalReferralModal({
  patientId,
  patientName,
  encounterId,
  facilities = [],
  createReferralAction,
}: ClinicalReferralModalProps) {
  const router = useRouter();
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const specialtyRef = useRef<HTMLSelectElement | null>(null);

  const [open, setOpen] = useState(false);
  const [specialty, setSpecialty] = useState<string>("Cardiology");
  const [customSpecialty, setCustomSpecialty] = useState("");
  const [priority, setPriority] = useState<"routine" | "urgent" | "stat">("routine");
  const [toFacilityId, setToFacilityId] = useState("");
  const [reasonText, setReasonText] = useState("");
  const [clinicalNotes, setClinicalNotes] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const closeModal = useCallback(() => {
    setOpen(false);
    setErrorMessage(null);
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    if (!open) return;
    const raf = requestAnimationFrame(() => {
      specialtyRef.current?.focus();
    });
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, closeModal]);

  const resolvedSpecialty =
    specialty === "Other" ? customSpecialty.trim() : specialty;
  const trimmedReasonLen = reasonText.trim().length;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    if (!resolvedSpecialty) {
      setErrorMessage("Please enter a target specialty.");
      return;
    }
    if (trimmedReasonLen < 10) {
      setErrorMessage(
        "Clinical indication must be at least 10 characters so the receiving specialist has context.",
      );
      return;
    }

    const fd = new FormData();
    fd.set("patientId", patientId);
    if (encounterId) fd.set("encounterId", encounterId);
    fd.set("targetSpecialty", resolvedSpecialty);
    fd.set("priority", priority);
    if (toFacilityId) fd.set("toFacilityId", toFacilityId);
    fd.set("reasonText", reasonText.trim());
    if (clinicalNotes.trim()) fd.set("clinicalNotes", clinicalNotes.trim());

    startTransition(async () => {
      const result = await createReferralAction(fd);
      if (!result.ok) {
        setErrorMessage(
          result.error ?? "Unable to create specialist referral. Check your inputs and try again.",
        );
        return;
      }
      setOpen(false);
      setReasonText("");
      setClinicalNotes("");
      setCustomSpecialty("");
      setPriority("routine");
      setToFacilityId("");
      setErrorMessage(null);
      router.replace(`/patients/${patientId}?ok=referral_created`);
      router.refresh();
      requestAnimationFrame(() => {
        triggerRef.current?.focus();
      });
    });
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          setErrorMessage(null);
          setOpen(true);
        }}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-accent-ink/40 bg-accent-surface px-3.5 py-2 text-xs font-semibold text-accent-ink transition-colors duration-150 hover:bg-hover"
      >
        <Stethoscope className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Refer to specialist</span>
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-sunken/80 p-4 backdrop-blur-sm"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                closeModal();
              }
            }}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="clinical-referral-modal-title"
              className="wumi-popover-in w-full max-w-lg overflow-hidden rounded-[var(--radius-lg)] border border-line-strong bg-raised shadow-[var(--lift-md)]"
            >
              <div className="flex items-center justify-between gap-3 border-b border-line bg-band/70 px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border border-accent-ink/30 bg-accent-surface text-accent-ink">
                    <Stethoscope className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h2
                      id="clinical-referral-modal-title"
                      className="text-sm font-semibold text-ink"
                    >
                      Refer to specialist
                    </h2>
                    <p className="text-xs text-ink-3">
                      {patientName} · Audited clinical referral
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close specialist referral dialog"
                  className="rounded-[var(--radius-sm)] border border-line bg-surface p-1.5 text-ink-2 transition-colors hover:bg-hover hover:text-ink"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 p-5">
                {errorMessage && (
                  <p
                    role="alert"
                    className="rounded-[var(--radius-sm)] border border-danger/45 bg-danger-surface px-3.5 py-2.5 text-xs font-medium text-danger"
                  >
                    {errorMessage}
                  </p>
                )}

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="referral-specialty"
                      className="mb-1 block text-xs font-semibold text-ink-2"
                    >
                      Target specialty
                    </label>
                    <select
                      ref={specialtyRef}
                      id="referral-specialty"
                      name="targetSpecialty"
                      value={specialty}
                      onChange={(e) => setSpecialty(e.target.value)}
                      className={INPUT_CLASS}
                    >
                      {SPECIALTY_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="referral-priority"
                      className="mb-1 block text-xs font-semibold text-ink-2"
                    >
                      Priority
                    </label>
                    <select
                      id="referral-priority"
                      name="priority"
                      value={priority}
                      onChange={(e) =>
                        setPriority(e.target.value as "routine" | "urgent" | "stat")
                      }
                      className={INPUT_CLASS}
                    >
                      <option value="routine">Routine</option>
                      <option value="urgent">Urgent</option>
                      <option value="stat">STAT (Immediate)</option>
                    </select>
                  </div>
                </div>

                {specialty === "Other" && (
                  <div>
                    <label
                      htmlFor="referral-custom-specialty"
                      className="mb-1 block text-xs font-semibold text-ink-2"
                    >
                      Specify specialty
                    </label>
                    <input
                      id="referral-custom-specialty"
                      type="text"
                      required
                      value={customSpecialty}
                      onChange={(e) => setCustomSpecialty(e.target.value)}
                      placeholder="e.g. Dermatology, Gastroenterology…"
                      className={INPUT_CLASS}
                    />
                  </div>
                )}

                {facilities.length > 0 && (
                  <div>
                    <label
                      htmlFor="referral-to-facility"
                      className="mb-1 block text-xs font-semibold text-ink-2"
                    >
                      Receiving facility (optional)
                    </label>
                    <select
                      id="referral-to-facility"
                      name="toFacilityId"
                      value={toFacilityId}
                      onChange={(e) => setToFacilityId(e.target.value)}
                      className={INPUT_CLASS}
                    >
                      <option value="">Open specialty referral (any facility)</option>
                      {facilities.map((f) => (
                        <option key={f.id} value={f.id}>
                          {f.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <label
                      htmlFor="referral-reason"
                      className="text-xs font-semibold text-ink-2"
                    >
                      Clinical indication
                    </label>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        trimmedReasonLen >= 10 ? "text-success" : "text-ink-3"
                      }`}
                    >
                      {trimmedReasonLen} / 10 min chars
                    </span>
                  </div>
                  <textarea
                    id="referral-reason"
                    name="reasonText"
                    rows={3}
                    required
                    minLength={10}
                    value={reasonText}
                    onChange={(e) => setReasonText(e.target.value)}
                    placeholder="Summarize chief complaint, exam findings, and reason for specialist evaluation…"
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label
                    htmlFor="referral-notes"
                    className="mb-1 block text-xs font-semibold text-ink-2"
                  >
                    Clinical notes (optional)
                  </label>
                  <textarea
                    id="referral-notes"
                    name="clinicalNotes"
                    rows={2}
                    value={clinicalNotes}
                    onChange={(e) => setClinicalNotes(e.target.value)}
                    placeholder="Relevant labs, current therapy, or handover instructions…"
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="flex items-center justify-end gap-2 border-t border-line pt-4">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="rounded-[var(--radius-sm)] border border-line-strong bg-sunken px-3.5 py-2 text-xs font-medium text-ink-2 transition-colors hover:bg-hover hover:text-ink"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isPending}
                    className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-accent px-4 py-2 text-xs font-semibold text-accent-fg shadow-[var(--lift-sm)] transition-colors hover:bg-accent-hover disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isPending ? "Creating referral…" : "Create referral"}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

```
