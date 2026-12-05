# WUMI HEALTH — WEBAPP UI SOURCE BUNDLE FOR GPT ASTRA 6.2 MAX

> Live zero-secret UI source code from `wumi-platform/apps/hospital-web/` covering styling tokens (`globals.css`), Clinic OS & Patient Portal shells/navigation, UI primitives, all 7 role workspaces, and core clinical/patient screens.

## `src/app/globals.css`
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
  background: linear-gradient(135deg, #09181b 55%, #c7ff2e 55%);
}

.theme-swatch-light {
  background: linear-gradient(135deg, #f7f7f1 55%, #1a7b4d 55%);
}

.theme-swatch-sky {
  background: linear-gradient(135deg, #f2fafc 55%, #126e84 55%);
}

.theme-swatch-navy {
  background: linear-gradient(135deg, #0a1822 50%, #2dd4bf 50%, #2dd4bf 78%, #d9a93a 78%);
}

/* Official full Wumi wordmark logo treatment — identical to wumihealth.com:
 * white ink on dark/navy surfaces, deep black ink on light/sky/print surfaces.
 */
.wumi-logo-full {
  filter: brightness(0) invert(1);
  transition: filter 220ms var(--ease-standard);
}

[data-theme="light"] .wumi-logo-full,
[data-theme="sky"] .wumi-logo-full,
.wumi-logo-full-mono-dark {
  filter: brightness(0);
}

/* Auth split-panel Aurora fallback & guilloche hairline texture. */
.auth-aurora-fallback {
  background: var(--auth-aurora-fallback);
}

.auth-guilloche {
  background-image: var(--auth-guilloche);
}

/* Wumi Motion Physics Doctrine (anti-vibecode, GPU-composited, outExpo). */
@keyframes wumi-enter {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes wumi-bar-rise {
  from {
    transform: scaleY(0);
  }
  to {
    transform: scaleY(1);
  }
}

@keyframes wumi-line-draw {
  from {
    stroke-dashoffset: var(--wumi-path-len, 1000);
  }
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes wumi-popover-in {
  from {
    opacity: 0;
    transform: scale(0.97) translateY(4px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

@keyframes wumi-sheen {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(100%);
  }
}

.wumi-enter {
  animation: wumi-enter 260ms var(--ease-out-expo) both;
}

.wumi-bar-rise {
  transform-origin: bottom;
  transform-box: fill-box;
  animation: wumi-bar-rise 460ms var(--ease-out-expo) both;
}

.wumi-line-draw {
  animation: wumi-line-draw 520ms var(--ease-out-expo) both;
}

.wumi-popover-in {
  animation: wumi-popover-in 200ms var(--ease-out-expo) both;
}

.wumi-sheen {
  position: relative;
  overflow: hidden;
}

.wumi-sheen::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.06) 50%,
    transparent 100%
  );
  animation: wumi-sheen 1400ms var(--ease-standard) infinite;
}

[data-theme="light"] .wumi-sheen::after,
[data-theme="sky"] .wumi-sheen::after {
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(10, 10, 10, 0.05) 50%,
    transparent 100%
  );
}

/* Keyboard users must always see where they are (WCAG 2.2 AA). */
:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }

  .wumi-sheen::after {
    display: none;
  }
}

/* A receipt is meant to leave the screen. Navigation and controls do not travel with it. */
@page {
  margin: 10mm;
}

@media print {
  :root,
  [data-theme="light"],
  [data-theme="sky"],
  [data-theme="navy"] {
    --surface-base: #ffffff;
    --surface-band: #ffffff;
    --surface-raised: #ffffff;
    --surface-sunken: #ffffff;
    --surface-hover: #ffffff;
    --border: #000000;
    --border-strong: #000000;

    --text-primary: #000000;
    --text-secondary: #111111;
    --text-muted: #222222;
    --text-subtle: #333333;

    --accent: #000000;
    --accent-hover: #000000;
    --accent-fg: #ffffff;
    --accent-text: #000000;
    --accent-surface: #ffffff;
    --tide: #000000;
    --brand-mark-w: #000000;
    --brand-mark-dot: #000000;
    --lift-sm: none;
    --lift-md: none;
  }

  .wumi-logo-full {
    filter: brightness(0) !important;
  }

  nav,
  aside[data-shell-sidebar],
  .print\:hidden {
    display: none !important;
  }

  table {
    break-inside: auto;
  }

  tr {
    break-inside: avoid;
  }

  html,
  body {
    background: #ffffff !important;
    color: #000000 !important;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}

/* 80mm thermal paper: tighten margins and font scale so columns never clip. */
@media print and (max-width: 90mm) {
  @page {
    margin: 3mm;
  }

  body {
    font-size: 11px;
    line-height: 1.3;
  }
}
```

## `src/components/shell.tsx`
```tsx
import { CommandPalette, type CommandRoute } from "@/components/command-palette";
import { LiveClock } from "@/components/live-clock";
import { Nav } from "@/components/nav";
import {
  NotificationBell,
  type NotificationItem,
} from "@/components/notification-bell";
import { ShortcutsHelp } from "@/components/shortcuts-help";
import { Banner } from "@/components/ui/banner";
import { SubmitButton } from "@/components/ui/submit-button";
import { formatRoleLabel } from "@/components/workspaces/workspace-ui";
import { visibleLinks } from "@/lib/dashboard-nav";
import { refusal } from "@/lib/errors";
import {
  activeOrganization,
  readCachedDashboardCapabilities,
  readFacilitiesResult,
} from "@/lib/facility-context";
import { switchFacility } from "@/lib/facility-actions";
import { createServerSupabase } from "@/lib/supabase/server";

const EXTRA_COMMAND_ROUTES: readonly CommandRoute[] = [
  {
    href: "/dashboard",
    label: "Executive Dashboard",
    section: "Analytics",
    keywords: "metrics charts telemetry kpi revenue rails",
  },
  {
    href: "/staff",
    label: "Staff & Invites",
    section: "Admin",
    keywords: "roles members invitations permissions",
  },
  {
    href: "/platform",
    label: "Platform Console",
    section: "Platform",
    keywords: "super admin organizations global",
  },
  {
    href: "/onboarding/register-organization",
    label: "Register Organization",
    section: "Onboarding",
    keywords: "new clinic hospital branch",
  },
  {
    href: "/verify",
    label: "Verify Certificate",
    section: "Verification",
    keywords: "medical certificate wmc qr authenticity zero phi",
  },
];

function parseNotifications(raw: unknown): NotificationItem[] {
  if (!Array.isArray(raw)) return [];
  const items: NotificationItem[] = [];
  for (const row of raw) {
    if (!row || typeof row !== "object") continue;
    const rec = row as Record<string, unknown>;
    const id = typeof rec.id === "string" ? rec.id : null;
    const title = typeof rec.title === "string" ? rec.title : null;
    if (!id || !title) continue;
    items.push({
      id,
      title,
      body: typeof rec.body === "string" ? rec.body : null,
      kind: typeof rec.kind === "string" ? rec.kind : null,
      resource_type:
        typeof rec.resource_type === "string" ? rec.resource_type : null,
      resource_id:
        typeof rec.resource_id === "string" ? rec.resource_id : null,
      created_at: typeof rec.created_at === "string" ? rec.created_at : null,
      read_at: typeof rec.read_at === "string" ? rec.read_at : null,
    });
  }
  return items;
}

async function readNotificationsSafe(): Promise<NotificationItem[]> {
  try {
    const supabase = await createServerSupabase();
    const { data, error } = await supabase.rpc("api_list_my_notifications", {
      p_limit: 20,
      p_offset: 0,
    });
    if (error) return [];
    return parseNotifications(data);
  } catch {
    return [];
  }
}

/**
 * ADR-0016 Phase 2 — one shell for every protected route. Pages own data and
 * their loading/empty/error states; the shell owns brand, tenant context, nav
 * and sign-out.
 */
export async function Shell({ children }: { children: React.ReactNode }) {
  const { facilities, error: facilitiesError } = await readFacilitiesResult();
  const organizationId = await activeOrganization(facilities);
  const current = facilities.find((row) => row.organization_id === organizationId);

  const [capabilities, notifications] = await Promise.all([
    organizationId ? readCachedDashboardCapabilities(organizationId) : null,
    readNotificationsSafe(),
  ]);

  const commandRoutes: CommandRoute[] = [
    ...visibleLinks(capabilities).map((link) => ({
      href: link.href,
      label: link.label,
      section: "Desk",
    })),
    ...EXTRA_COMMAND_ROUTES,
  ];

  return (
    <div className="min-h-screen w-full min-w-0 bg-surface text-ink lg:grid lg:grid-cols-[248px_minmax(0,1fr)]">
      <Nav />
      <main className="min-w-0 min-h-screen bg-surface text-ink">
        <header className="sticky top-0 z-10 border-b border-line bg-surface px-4 py-3 sm:px-8 print:hidden">
          <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              {facilities.length > 1 ? (
                <form
                  action={switchFacility}
                  className="flex flex-wrap items-center gap-2.5"
                >
                  <label
                    className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-3"
                    htmlFor="active-facility"
                  >
                    Facility
                  </label>
                  <select
                    id="active-facility"
                    name="organizationId"
                    defaultValue={organizationId ?? ""}
                    className="max-w-full min-w-0 rounded-[var(--radius-sm)] border border-line-strong bg-sunken px-3 py-1.5 text-sm text-ink shadow-[var(--lift-sm)] transition-colors duration-150 hover:border-line-strong"
                  >
                    <option value="">Select facility…</option>
                    {facilities.map((row) => (
                      <option key={row.organization_id} value={row.organization_id}>
                        {row.name} · {row.role}
                      </option>
                    ))}
                  </select>
                  <SubmitButton className="rounded-[var(--radius-sm)] bg-accent px-3.5 py-1.5 text-sm font-semibold text-accent-fg shadow-[var(--lift-sm)] hover:bg-accent-hover">
                    Switch facility
                  </SubmitButton>
                </form>
              ) : current ? (
                <div className="flex flex-wrap items-center gap-2 text-xs text-ink-3">
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 rounded-full bg-tide"
                  />
                  <span className="font-medium text-ink-2">Facility: {current.name}</span>
                  <span aria-hidden="true" className="text-ink-4">
                    ·
                  </span>
                  <span className="rounded-[var(--radius-sm)] border border-line-strong bg-raised px-2 py-0.5 text-[11px] font-medium text-ink-2 shadow-[var(--lift-sm)]">
                    {formatRoleLabel(current.role)}
                  </span>
                </div>
              ) : null}
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <LiveClock />
              <CommandPalette routes={commandRoutes} />
              <ShortcutsHelp />
              <NotificationBell notifications={notifications} />
            </div>
          </div>
        </header>
        <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-8 sm:py-8">
          {facilitiesError && <Banner tone="danger">{refusal(facilitiesError)}</Banner>}
          {children}
        </div>
      </main>
    </div>
  );
}
```

## `src/components/nav-links.tsx`
```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  LayoutDashboard,
  UserCheck,
  Users,
  Calendar,
  ClipboardList,
  Receipt,
  Landmark,
  FlaskConical,
  Pill,
  GitMerge,
  ShieldAlert,
  Laptop,
  CloudUpload,
} from "lucide-react";
import type { NavLink, NavLinkKey } from "@/lib/dashboard-nav";

const ICONS: Record<NavLinkKey, React.ComponentType<{ className?: string }>> = {
  overview: LayoutDashboard,
  analytics: BarChart3,
  reception: UserCheck,
  queue: Users,
  schedule: Calendar,
  worklist: ClipboardList,
  patients: Users,
  visits: ClipboardList,
  billing: Receipt,
  rails: Landmark,
  lab: FlaskConical,
  pharmacy: Pill,
  merge: GitMerge,
  operations: ShieldAlert,
  sessions: Laptop,
  outbox: CloudUpload,
};

export function NavLinks({ links }: { links: readonly NavLink[] }) {
  const pathname = usePathname();

  return (
    <div className="flex flex-wrap items-center gap-1 lg:flex-1 lg:flex-col lg:items-stretch lg:gap-0.5 lg:overflow-y-auto">
      {links.map((link) => {
        const Icon = ICONS[link.key] ?? LayoutDashboard;
        const active =
          link.href === "/"
            ? pathname === "/"
            : pathname === link.href || pathname.startsWith(`${link.href}/`);
        return (
          <Link
            key={link.key}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={`group relative flex items-center gap-2.5 rounded-[var(--radius-sm)] px-2.5 py-2 text-sm font-medium transition-all duration-150 active:scale-[0.99] ${
              active
                ? "bg-accent-surface text-ink shadow-[var(--lift-sm)]"
                : "text-ink-2 hover:bg-hover hover:text-ink"
            }`}
          >
            <span
              aria-hidden="true"
              className={`hidden h-4 w-0.5 rounded-full transition-opacity duration-150 lg:block ${
                active ? "bg-accent-ink opacity-100" : "bg-transparent opacity-0"
              }`}
            />
            <Icon
              className={`h-4 w-4 shrink-0 transition-colors duration-150 ${
                active ? "text-accent-ink" : "text-ink-3 group-hover:text-ink"
              }`}
              aria-hidden="true"
            />
            <span className="truncate">{link.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
```

## `src/components/patient-shell.tsx`
```tsx
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRightLeft, QrCode, ShieldCheck } from "lucide-react";
import { WumiLogo } from "@/components/brand/wumi-logo";
import {
  formatPatientFullName,
  readCachedPatientContext,
} from "@/components/patient/patient-data";
import { PatientNavLinks } from "@/components/patient/patient-nav-links";
import { ThemeToggle } from "@/components/theme-toggle";
import { SubmitButton } from "@/components/ui/submit-button";
import { serverClaims } from "@/lib/auth/claims";
import { readFacilitiesResult } from "@/lib/facility-context";
import { createServerSupabase } from "@/lib/supabase/server";

/**
 * Dedicated Patient Web Portal shell.
 * Isolated from the staff Clinic OS shell; exposes a dual-role "Switch to Clinic OS"
 * shortcut ONLY when the signed-in account also holds active staff memberships or super_admin.
 */
export async function PatientShell({ children }: { children: React.ReactNode }) {
  const ctx = await readCachedPatientContext();
  if (!ctx) {
    redirect("/login");
  }

  const supabase = await createServerSupabase();
  const [{ facilities }, claims, consentsRes] = await Promise.all([
    readFacilitiesResult(),
    serverClaims(supabase),
    supabase.rpc("api_list_my_consents"),
  ]);

  const hasStaffAccess =
    facilities.length > 0 || claims.role === "super_admin";

  const consentsList = Array.isArray(consentsRes.data)
    ? (consentsRes.data as { status?: string }[])
    : [];
  const pendingConsentCount = consentsList.filter(
    (c) => c.status === "proposed",
  ).length;

  const fullName = formatPatientFullName(ctx.patient, ctx.email);
  const posture = ctx.patient?.record_sharing_posture ?? "private";

  return (
    <div className="min-h-screen bg-surface text-ink lg:grid lg:grid-cols-[260px_minmax(0,1fr)]">
      <nav
        aria-label="Patient portal navigation"
        className="border-b border-line bg-band px-4 py-3 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:border-b-0 lg:border-e lg:px-3.5 lg:py-5 print:hidden"
      >
        <div className="mb-3 flex items-center justify-between gap-2 lg:mb-5 lg:border-b lg:border-line lg:px-2 lg:pb-4">
          <Link
            href="/patient"
            className="group flex items-center gap-2.5 rounded-[var(--radius-sm)] transition-opacity duration-150 hover:opacity-90"
          >
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-line-strong bg-raised shadow-[var(--lift-sm)] transition-transform duration-150 group-active:scale-[0.97]"
            >
              <WumiLogo variant="mark" size="sm" decorative />
            </span>
            <div className="flex flex-col leading-none">
              <span className="text-sm font-semibold uppercase tracking-[0.14em] text-ink">
                Wumi
              </span>
              <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-tide">
                Patient Portal
              </span>
            </div>
          </Link>
        </div>

        <PatientNavLinks pendingConsentCount={pendingConsentCount} />

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 lg:mt-4 lg:flex-col lg:items-stretch lg:gap-2 lg:pt-4">
          {hasStaffAccess && (
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-1.5 rounded-[var(--radius-sm)] border border-tide/35 bg-raised px-3 py-1.5 text-xs font-semibold text-tide shadow-[var(--lift-sm)] transition-colors hover:bg-hover"
            >
              <ArrowRightLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Switch to Clinic OS</span>
            </Link>
          )}
          <ThemeToggle />
          <form action="/auth/signout" method="post" className="lg:w-full">
            <SubmitButton className="w-full rounded-[var(--radius-sm)] border border-line-strong bg-raised px-3 py-1.5 text-sm font-medium text-ink-2 shadow-[var(--lift-sm)] hover:bg-hover hover:text-ink">
              Sign out
            </SubmitButton>
          </form>
        </div>
      </nav>

      <main className="min-h-screen min-w-0 bg-surface text-ink">
        <header className="sticky top-0 z-10 border-b border-line bg-surface/95 px-4 py-3 backdrop-blur-sm sm:px-8 print:hidden">
          <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 flex-wrap items-center gap-2 text-xs text-ink-3">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-tide"
              />
              <span className="truncate font-medium text-ink">{fullName}</span>
              {ctx.patient?.app_id ? (
                <>
                  <span aria-hidden="true" className="text-ink-4">
                    ·
                  </span>
                  <span className="rounded-[var(--radius-sm)] border border-line-strong bg-raised px-2 py-0.5 font-mono text-[11px] font-medium tabular-nums text-ink-2 shadow-[var(--lift-sm)]">
                    {ctx.patient.app_id}
                  </span>
                </>
              ) : (
                <>
                  <span aria-hidden="true" className="text-ink-4">
                    ·
                  </span>
                  <Link
                    href="/patient/profile"
                    className="font-medium text-accent-ink underline-offset-4 hover:underline"
                  >
                    Set up patient profile
                  </Link>
                </>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <Link
                href="/patient/consents"
                className={`inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] transition-colors ${
                  posture === "open"
                    ? "border-warn/40 bg-warn-surface text-warn"
                    : "border-success/35 bg-success-surface text-success"
                }`}
              >
                <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                <span>{posture === "open" ? "Open sharing" : "Private vault"}</span>
              </Link>
              <Link
                href="/patient/card"
                aria-label="Health Card"
                className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-line-strong bg-raised px-2.5 py-1 text-xs font-medium text-ink-2 shadow-[var(--lift-sm)] transition-colors hover:bg-hover hover:text-ink"
              >
                <QrCode className="h-3.5 w-3.5 text-accent-ink" aria-hidden="true" />
                <span className="hidden sm:inline">Health Card</span>
              </Link>
            </div>
          </div>
        </header>

        <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-8 sm:py-8">
          {children}
        </div>
      </main>
    </div>
  );
}
```

## `src/components/patient/patient-nav-links.tsx`
```tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  Calendar,
  Eye,
  FileHeart,
  FlaskConical,
  KeyRound,
  Menu,
  MessageSquare,
  Pill,
  QrCode,
  Receipt,
  ShieldCheck,
  User,
  Users,
  X,
} from "lucide-react";

export type PatientNavKey =
  | "insights"
  | "card"
  | "records"
  | "reports"
  | "medications"
  | "appointments"
  | "messages"
  | "family"
  | "consents"
  | "access-history"
  | "billing"
  | "profile"
  | "security";

export type PatientNavGroup = {
  heading: string;
  items: readonly {
    key: PatientNavKey;
    href: string;
    label: string;
  }[];
};

export const PATIENT_NAV_GROUPS: readonly PatientNavGroup[] = [
  {
    heading: "Health",
    items: [
      { key: "insights", href: "/patient", label: "Health Insights" },
      { key: "card", href: "/patient/card", label: "Health Card & QR" },
      { key: "records", href: "/patient/records", label: "Medical Timeline" },
      { key: "reports", href: "/patient/reports", label: "Lab Reports" },
      { key: "medications", href: "/patient/medications", label: "Medications & Info" },
    ],
  },
  {
    heading: "Care & Billing",
    items: [
      { key: "appointments", href: "/patient/appointments", label: "Appointments" },
      { key: "messages", href: "/patient/messages", label: "Messages" },
      { key: "family", href: "/patient/family", label: "Family & Dependents" },
      { key: "billing", href: "/patient/billing", label: "Invoices & Receipts" },
    ],
  },
  {
    heading: "Privacy & Account",
    items: [
      { key: "consents", href: "/patient/consents", label: "Consents & Vault" },
      {
        key: "access-history",
        href: "/patient/access-history",
        label: "Who Viewed My Record",
      },
      { key: "profile", href: "/patient/profile", label: "Profile & Claim" },
      { key: "security", href: "/patient/security", label: "Security & Sessions" },
    ],
  },
];

const ICONS: Record<PatientNavKey, React.ComponentType<{ className?: string }>> = {
  insights: Activity,
  card: QrCode,
  records: FileHeart,
  reports: FlaskConical,
  medications: Pill,
  appointments: Calendar,
  messages: MessageSquare,
  family: Users,
  consents: ShieldCheck,
  "access-history": Eye,
  billing: Receipt,
  profile: User,
  security: KeyRound,
};

export function PatientNavLinks({
  pendingConsentCount = 0,
}: {
  pendingConsentCount?: number;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/patient"
      ? pathname === "/patient"
      : pathname === href || pathname.startsWith(`${href}/`);

  const activeItem =
    PATIENT_NAV_GROUPS.flatMap((g) => g.items).find((item) => isActive(item.href)) ??
    PATIENT_NAV_GROUPS[0].items[0];

  const renderLinks = (onNavigate?: () => void) => (
    <div className="space-y-4">
      {PATIENT_NAV_GROUPS.map((group) => (
        <div key={group.heading}>
          <p className="mb-1.5 px-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-4">
            {group.heading}
          </p>
          <div className="flex flex-col gap-0.5">
            {group.items.map((item) => {
              const Icon = ICONS[item.key];
              const active = isActive(item.href);
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className={`group relative flex items-center gap-2.5 rounded-[var(--radius-sm)] px-2.5 py-2 text-sm font-medium transition-all duration-150 active:scale-[0.99] ${
                    active
                      ? "bg-accent-surface text-ink shadow-[var(--lift-sm)]"
                      : "text-ink-2 hover:bg-hover hover:text-ink"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-4 w-0.5 rounded-full transition-opacity duration-150 ${
                      active ? "bg-accent-ink opacity-100" : "bg-transparent opacity-0"
                    }`}
                  />
                  <Icon
                    className={`h-4 w-4 shrink-0 transition-colors duration-150 ${
                      active ? "text-accent-ink" : "text-ink-3 group-hover:text-ink"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="min-w-0 flex-1 truncate">{item.label}</span>
                  {item.key === "consents" && pendingConsentCount > 0 && (
                    <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full border border-warn/40 bg-warn-surface px-1.5 font-mono text-[10px] font-semibold tabular-nums text-warn">
                      {pendingConsentCount}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <>
      {/* Mobile compact toggle */}
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="patient-mobile-nav"
          className="flex w-full items-center justify-between gap-2 rounded-[var(--radius-sm)] border border-line-strong bg-raised px-3 py-2 text-sm font-medium text-ink shadow-[var(--lift-sm)] hover:bg-hover"
        >
          <span className="flex items-center gap-2 truncate">
            {(() => {
              const ActiveIcon = ICONS[activeItem.key];
              return <ActiveIcon className="h-4 w-4 text-accent-ink" aria-hidden="true" />;
            })()}
            <span className="truncate">{activeItem.label}</span>
            {pendingConsentCount > 0 && (
              <span className="rounded-full border border-warn/40 bg-warn-surface px-1.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-warn">
                {pendingConsentCount} pending
              </span>
            )}
          </span>
          {mobileOpen ? (
            <X className="h-4 w-4 shrink-0 text-ink-3" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4 shrink-0 text-ink-3" aria-hidden="true" />
          )}
        </button>
        {mobileOpen && (
          <div
            id="patient-mobile-nav"
            className="wumi-popover-in mt-3 rounded-[var(--radius-md)] border border-line bg-raised p-3 shadow-[var(--lift-md)]"
          >
            {renderLinks(() => setMobileOpen(false))}
          </div>
        )}
      </div>

      {/* Desktop full sidebar list */}
      <div className="hidden lg:block lg:flex-1 lg:overflow-y-auto">
        {renderLinks()}
      </div>
    </>
  );
}
```

## `src/components/command-palette.tsx`
```tsx
"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Search, X } from "lucide-react";
import { applyTheme, THEMES, type Theme } from "./theme-toggle";

export type CommandRoute = {
  href: string;
  label: string;
  section?: string;
  keywords?: string;
};

type CommandEntry =
  | {
      id: string;
      kind: "route";
      label: string;
      subtitle: string;
      section: string;
      href: string;
      searchText: string;
    }
  | {
      id: string;
      kind: "theme";
      theme: Theme;
      swatchClass: string;
      label: string;
      subtitle: string;
      section: string;
      searchText: string;
    };

export function CommandPalette({
  routes,
}: {
  routes: readonly CommandRoute[];
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const entries = useMemo<CommandEntry[]>(() => {
    const seen = new Set<string>();
    const routeEntries: CommandEntry[] = [];

    for (const route of routes) {
      if (!route.href || seen.has(route.href)) continue;
      seen.add(route.href);
      routeEntries.push({
        id: `route:${route.href}`,
        kind: "route",
        label: route.label,
        subtitle: route.href,
        section: route.section ?? "Navigate",
        href: route.href,
        searchText: `${route.label} ${route.href} ${route.section ?? ""} ${route.keywords ?? ""}`.toLowerCase(),
      });
    }

    for (const option of THEMES) {
      routeEntries.push({
        id: `action:theme:${option.id}`,
        kind: "theme",
        theme: option.id,
        swatchClass: option.swatchClass,
        label: `Theme: ${option.label}`,
        subtitle: `${option.subtitle} workstation palette`,
        section: "Appearance",
        searchText: `theme ${option.label} ${option.subtitle} ${option.keywords} appearance palette mode`.toLowerCase(),
      });
    }

    return routeEntries;
  }, [routes]);

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return entries;
    return entries.filter((entry) => entry.searchText.includes(trimmed));
  }, [entries, query]);

  const closePalette = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, []);

  const executeEntry = useCallback(
    (entry: CommandEntry) => {
      if (entry.kind === "route") {
        closePalette();
        router.push(entry.href);
      } else {
        applyTheme(entry.theme);
        closePalette();
      }
    },
    [closePalette, router],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => {
          if (prev) {
            setQuery("");
            setActiveIndex(0);
            return false;
          }
          return true;
        });
      } else if (event.key === "Escape" && open) {
        event.preventDefault();
        closePalette();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, closePalette]);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [open]);

  const clampedIndex =
    filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filtered.length);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      }
    } else if (event.key === "Enter") {
      event.preventDefault();
      const target = filtered[clampedIndex];
      if (target) {
        executeEntry(target);
      }
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-8 max-w-full items-center gap-2 rounded-[var(--radius-sm)] border border-line-strong bg-sunken px-2.5 text-xs text-ink-3 shadow-[var(--lift-sm)] transition-colors duration-150 hover:bg-hover hover:text-ink"
      >
        <Search className="h-3.5 w-3.5 shrink-0 text-ink-3" aria-hidden="true" />
        <span className="truncate">Quick jump</span>
        <kbd
          aria-hidden="true"
          className="rounded-[var(--radius-sm)] border border-line bg-raised px-1.5 py-0.5 font-mono text-[10px] font-medium text-ink-2"
        >
          ⌘K
        </kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-sunken/75 px-4 pt-[12vh] backdrop-blur-xs"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closePalette();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="w-full max-w-lg overflow-hidden rounded-[var(--radius-lg)] border border-line-strong bg-raised shadow-[var(--lift-md)]"
          >
            <div className="flex items-center gap-2.5 border-b border-line bg-band/60 px-4 py-3">
              <Search
                className="h-4 w-4 shrink-0 text-accent-ink"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={onInputKeyDown}
                placeholder="Jump to a desk, dashboard, or action…"
                aria-label="Filter routes and actions"
                className="w-full min-w-0 bg-transparent text-sm text-ink placeholder:text-ink-4 focus:outline-none"
              />
              <button
                type="button"
                onClick={closePalette}
                aria-label="Close command palette"
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[var(--radius-sm)] text-ink-3 transition-colors hover:bg-hover hover:text-ink"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center text-xs text-ink-3">
                  No matching routes or actions for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <ul role="listbox" aria-label="Matching commands" className="space-y-1">
                  {filtered.map((entry, index) => {
                    const isSelected = index === clampedIndex;
                    return (
                      <li key={entry.id} role="option" aria-selected={isSelected}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(index)}
                          onClick={() => executeEntry(entry)}
                          className={`flex w-full items-center justify-between gap-3 rounded-[var(--radius-sm)] px-3 py-2.5 text-left transition-colors ${
                            isSelected
                              ? "bg-accent-surface text-ink"
                              : "text-ink-2 hover:bg-hover hover:text-ink"
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            {entry.kind === "theme" ? (
                              <span
                                aria-hidden="true"
                                className={`h-4 w-4 shrink-0 rounded-full border border-line-strong ${entry.swatchClass}`}
                              />
                            ) : (
                              <ArrowRight
                                className={`h-3.5 w-3.5 shrink-0 ${
                                  isSelected ? "text-accent-ink" : "text-ink-4"
                                }`}
                                aria-hidden="true"
                              />
                            )}
                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium text-ink">
                                {entry.label}
                              </p>
                              <p className="truncate font-mono text-[11px] text-ink-3">
                                {entry.subtitle}
                              </p>
                            </div>
                          </div>
                          <span className="shrink-0 rounded-[var(--radius-sm)] border border-line bg-sunken px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-3">
                            {entry.section}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-line bg-sunken/70 px-4 py-2 font-mono text-[10px] text-ink-4">
              <span>↑↓ navigate · ↵ select</span>
              <span>ESC close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
```

## `src/components/ui/banner.tsx`
```tsx
"use client";

import { useState } from "react";
import { X } from "lucide-react";

const tones = {
  success: "border-success/35 bg-success-surface text-success",
  warn: "border-warn/35 bg-warn-surface text-warn",
  danger: "border-danger/35 bg-danger-surface text-danger",
} as const;

export type BannerTone = keyof typeof tones;

/**
 * Persistent message strip. Refusals must be readable, not a toast that vanishes
 * before it is read (WF-09). Announced to screen readers (role="status").
 */
export function Banner({
  tone = "success",
  children,
  className = "",
}: {
  tone?: BannerTone;
  children: React.ReactNode;
  className?: string;
}) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      role="status"
      className={`mb-5 flex items-start gap-2.5 rounded-[var(--radius-md)] border px-3.5 py-2.5 text-sm font-medium leading-relaxed shadow-[var(--lift-sm)] transition-colors duration-150 ease-[var(--ease-out-expo)] ${tones[tone]} ${className}`.trim()}
    >
      <span
        aria-hidden="true"
        className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-current"
      />
      <span className="min-w-0 flex-1">{children}</span>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss notice"
        className="ml-auto -mr-1 -mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[var(--radius-sm)] text-current opacity-70 transition-opacity duration-150 hover:opacity-100 focus-visible:opacity-100"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
```

## `src/components/ui/button.tsx`
```tsx
import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";

const base =
  "inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] px-3 py-1.5 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-on-brand hover:bg-accent-hover",
  secondary: "border border-line-strong text-ink-2 hover:bg-raised",
  ghost: "text-ink-4 hover:text-warn",
  danger: "border border-danger/40 text-danger hover:bg-danger-surface",
};

/** One button. Do not restyle per screen (DESIGN-CONSTITUTION D-07). */
export function Button({
  variant = "secondary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />;
}
```

## `src/components/ui/copy-button.tsx`
```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

type CopyButtonProps = {
  value: string;
  label?: string;
  className?: string;
};

/**
 * Compact clipboard copy button that flashes a Check icon + "Copied" state for 1.8s.
 */
export function CopyButton({
  value,
  label = "Copy to clipboard",
  className = "",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(value);
      } else {
        const area = document.createElement("textarea");
        area.value = value;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        document.body.removeChild(area);
      }
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? undefined : label}
      title={copied ? "Copied" : label}
      className={`print:hidden inline-flex items-center gap-1 rounded-[var(--radius-sm)] border px-1.5 py-0.5 font-mono text-[10px] font-medium transition-colors duration-150 ${
        copied
          ? "border-success/40 bg-success-surface text-success"
          : "border-line bg-sunken text-ink-3 hover:border-line-strong hover:bg-hover hover:text-ink"
      } ${className}`.trim()}
    >
      {copied ? (
        <>
          <Check className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : (
        <Copy className="h-3 w-3 shrink-0" aria-hidden="true" />
      )}
    </button>
  );
}
```

## `src/components/ui/empty-state.tsx`
```tsx
import Link from "next/link";
import type { ReactNode } from "react";

type EmptyStateProps = {
  icon?: ReactNode;
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
};

/**
 * Canonical P2 empty state: subtle icon badge + clear heading + 1-line next step + optional CTA.
 */
export function EmptyState({
  icon,
  title,
  description,
  actionHref,
  actionLabel,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
      {icon && (
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-sunken text-ink-3">
          {icon}
        </div>
      )}
      <p className="text-sm font-semibold text-ink">{title}</p>
      <p className="mt-1 max-w-md text-xs leading-relaxed text-ink-3">
        {description}
      </p>
      {actionHref && actionLabel && (
        <Link
          href={actionHref}
          className="mt-4 inline-flex items-center rounded-[var(--radius-sm)] bg-accent px-4 py-2 text-xs font-semibold transition-colors hover:bg-accent-hover"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
```

## `src/components/ui/page-header.tsx`
```tsx
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  kicker?: string;
  backHref?: string;
  backLabel?: string;
  actions?: ReactNode;
};

/**
 * Canonical Health OS page header: optional back breadcrumb, monospace kicker,
 * clear h1, concise subtitle, and right-aligned action bar.
 */
export function PageHeader({
  title,
  subtitle,
  kicker,
  backHref,
  backLabel,
  actions,
}: PageHeaderProps) {
  return (
    <header className="mb-8 border-b border-line pb-6">
      {backHref && backLabel && (
        <Link
          href={backHref}
          className="print:hidden mb-3 inline-flex items-center gap-1.5 text-xs font-medium text-ink-3 transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{backLabel}</span>
        </Link>
      )}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          {kicker && (
            <p className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-ink">
              {kicker}
            </p>
          )}
          <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-3">
              {subtitle}
            </p>
          )}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
      </div>
    </header>
  );
}
```

## `src/components/ui/password-input.tsx`
```tsx
"use client";

import {
  useState,
  type FocusEvent,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { Eye, EyeOff } from "lucide-react";

export type PasswordInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> & {
  wrapperClassName?: string;
};

/**
 * Password input with a right-aligned visibility toggle and live Caps Lock indicator.
 * Forwards all standard input props so labels, placeholders, and form bindings stay intact.
 */
export function PasswordInput({
  className = "",
  wrapperClassName,
  onKeyDown,
  onKeyUp,
  onMouseDown,
  onBlur,
  ...props
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);
  const [capsLock, setCapsLock] = useState(false);

  const isFullWidth = /\bw-full\b/.test(className);

  function syncCapsLock(
    event: KeyboardEvent<HTMLInputElement> | MouseEvent<HTMLInputElement>,
  ) {
    if (typeof event.getModifierState === "function") {
      setCapsLock(event.getModifierState("CapsLock"));
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    syncCapsLock(event);
    onKeyDown?.(event);
  }

  function handleKeyUp(event: KeyboardEvent<HTMLInputElement>) {
    syncCapsLock(event);
    onKeyUp?.(event);
  }

  function handleMouseDown(event: MouseEvent<HTMLInputElement>) {
    syncCapsLock(event);
    onMouseDown?.(event);
  }

  function handleBlur(event: FocusEvent<HTMLInputElement>) {
    setCapsLock(false);
    onBlur?.(event);
  }

  return (
    <span
      className={
        wrapperClassName ??
        (isFullWidth ? "block w-full" : "inline-block align-middle")
      }
    >
      <span className={isFullWidth ? "relative block w-full" : "relative inline-block"}>
        <input
          {...props}
          type={visible ? "text" : "password"}
          onKeyDown={handleKeyDown}
          onKeyUp={handleKeyUp}
          onMouseDown={handleMouseDown}
          onBlur={handleBlur}
          className={`${className} pe-9`.trim()}
        />
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? "Hide characters" : "Reveal characters"}
          aria-pressed={visible}
          className="absolute inset-y-0 end-0 inline-flex items-center justify-center px-2.5 text-ink-3 transition-colors duration-150 hover:text-ink focus-visible:rounded-[var(--radius-sm)]"
        >
          {visible ? (
            <EyeOff className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Eye className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </span>
      {capsLock && (
        <span
          role="status"
          aria-live="polite"
          className="mt-1.5 inline-flex items-center rounded-[var(--radius-sm)] border border-warn/40 bg-warn-surface px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-warn"
        >
          Caps Lock
        </span>
      )}
    </span>
  );
}
```

## `src/components/ui/section-card.tsx`
```tsx
import type { ReactNode } from "react";

type SectionCardProps = {
  title?: string;
  titleId?: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  noPadding?: boolean;
  className?: string;
};

/**
 * Rim-elevated Health OS panel (Lagoon Ink / Clinic Paper).
 * Avoids nested cards; pairs crisp header bar with structured body or table.
 */
export function SectionCard({
  title,
  titleId,
  description,
  action,
  children,
  noPadding = false,
  className = "",
}: SectionCardProps) {
  return (
    <section
      aria-labelledby={titleId}
      className={`overflow-hidden rounded-[var(--radius-md)] border border-line bg-raised shadow-[var(--lift-sm)] ${className}`}
    >
      {(title || description || action) && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-band/50 px-5 py-3.5">
          <div className="min-w-0">
            {title && (
              <h2 id={titleId} className="text-sm font-semibold text-ink">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-0.5 text-xs text-ink-3">{description}</p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      <div className={noPadding ? "" : "p-5"}>{children}</div>
    </section>
  );
}
```

## `src/components/ui/stat-card.tsx`
```tsx
import Link from "next/link";

export type StatItem = {
  label: string;
  value: string | number;
  detail?: string;
  href?: string;
  tone?: "default" | "accent" | "warn" | "danger";
};

const TONE_BORDER: Record<NonNullable<StatItem["tone"]>, string> = {
  default: "border-line",
  accent: "border-line border-t-2 border-t-accent-ink",
  warn: "border-line border-t-2 border-t-warn",
  danger: "border-line border-t-2 border-t-danger",
};

export function StatGrid({ items }: { items: readonly StatItem[] }) {
  return (
    <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => {
        const tone = item.tone ?? "default";
        const body = (
          <>
            <p className="text-xs font-medium text-ink-3">{item.label}</p>
            <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-ink tabular-nums sm:text-3xl">
              {item.value}
            </p>
            {item.detail && (
              <p className="mt-1.5 text-xs text-ink-4">{item.detail}</p>
            )}
          </>
        );
        const cls = `rounded-[var(--radius-md)] border bg-raised p-5 shadow-[var(--lift-sm)] transition-colors ${TONE_BORDER[tone]} ${
          item.href ? "hover:border-line-strong hover:bg-hover" : ""
        }`;
        return item.href ? (
          <Link key={item.label} href={item.href} className={cls}>
            {body}
          </Link>
        ) : (
          <div key={item.label} className={cls}>
            {body}
          </div>
        );
      })}
    </div>
  );
}
```

## `src/components/ui/status-badge.tsx`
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
  // prescription refills
  requested: { label: "Requested", tone: "open" },
  approved: { label: "Approved", tone: "done" },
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

## `src/components/ui/submit-button.tsx`
```tsx
"use client";

import type { ButtonHTMLAttributes } from "react";
import { useHydrated } from "@/lib/use-hydrated";

/**
 * A submit button that stays disabled until React can handle the submit.
 *
 * Before hydration, a submit on a server-action form is silently dropped: no
 * request, no error, no banner. The user believes the clinical action was taken
 * (G-81 — reproduced on Prescribe, Dispense and Sign-and-release). Staying
 * disabled is the only honest state: a dead control is better than a lying one.
 *
 * Consequence, stated plainly: this workstation requires JavaScript. Its no-JS
 * fallback is gone, and that is a deliberate trade — a silent no-op on a
 * medication dispense is not an acceptable failure mode.
 */
export function SubmitButton({
  className = "",
  disabled,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  const hydrated = useHydrated();
  return (
    <button
      type="submit"
      disabled={Boolean(disabled) || !hydrated}
      className={`${className} transition-colors duration-150 ease-[var(--ease-out-expo)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100`}
      {...props}
    >
      {children}
    </button>
  );
}
```

## `src/components/workspaces/workspace-ui.tsx`
```tsx
import Link from "next/link";
import type { ReactNode } from "react";
import { BarChart3 } from "lucide-react";
import {
  GroupedBarChart,
  type GroupedBarDatum,
  type GroupedBarSeries,
} from "@/components/charts";

const ROLE_LABELS: Record<string, string> = {
  nurse: "Nurse",
  doctor: "Doctor",
  lab_technician: "Lab Technician",
  lab_admin: "Lab Admin",
  pharmacist: "Pharmacist",
  clinic_admin: "Clinic Admin",
  hospital_admin: "Hospital Admin",
  super_admin: "Super Admin",
};

export function formatRoleLabel(role: string | null | undefined): string {
  if (!role) return "Staff";
  return (
    ROLE_LABELS[role] ??
    role
      .split("_")
      .map((part) => (part ? part[0].toUpperCase() + part.slice(1) : ""))
      .join(" ")
  );
}

export function formatToday(timezone: string | null | undefined): string {
  return new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: timezone || undefined,
  });
}

export function WorkspaceHeader({
  eyebrow,
  title,
  subtitle,
  email,
  role,
  aal,
  timezone,
  analyticsHref,
  analyticsLabel = "Open Analytics Dashboard",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  email?: string | null;
  role?: string | null;
  aal?: string | null;
  timezone?: string | null;
  analyticsHref?: string;
  analyticsLabel?: string;
}) {
  return (
    <header className="mb-8 border-b border-line pb-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent-ink">
            {eyebrow}
          </p>
          <h1 className="mt-1.5 break-words text-2xl font-semibold tracking-tight text-ink sm:text-[1.75rem]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-2">
              {subtitle}
            </p>
          )}
        </div>
        {analyticsHref && (
          <Link
            href={analyticsHref}
            className="inline-flex shrink-0 items-center gap-2 rounded-[var(--radius-sm)] border border-accent-ink/40 bg-accent-surface/50 px-3.5 py-2 text-xs font-semibold text-ink shadow-[var(--lift-sm)] transition-all duration-150 hover:border-accent-ink/70 hover:bg-accent-surface active:scale-[0.98]"
          >
            <BarChart3 className="h-3.5 w-3.5 text-accent-ink" aria-hidden="true" />
            <span>{analyticsLabel} →</span>
          </Link>
        )}
      </div>
      <p className="mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-ink-3">
        <span>{formatToday(timezone)}</span>
        {email && (
          <>
            <span aria-hidden="true" className="text-ink-3">
              ·
            </span>
            <span className="break-all font-mono text-[11px] text-ink-3">
              {email}
            </span>
          </>
        )}
        <span aria-hidden="true" className="text-ink-3">
          ·
        </span>
        <span className="font-medium text-ink-2">{formatRoleLabel(role)}</span>
        {aal && (
          <>
            <span aria-hidden="true" className="text-ink-3">
              ·
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wide text-ink-3">
              session {aal}
            </span>
          </>
        )}
        <span aria-hidden="true" className="text-ink-3">
          ·
        </span>
        <Link
          href="/sessions"
          className="font-medium text-accent-ink underline-offset-4 transition-colors duration-150 hover:underline"
        >
          Sessions
        </Link>
      </p>
    </header>
  );
}

export type KpiItem = {
  label: string;
  value: string | number;
  detail?: string;
  href?: string;
  tone?: "default" | "accent" | "warn";
};

const kpiToneStyles = {
  default: "text-ink",
  accent: "text-accent-ink",
  warn: "text-warn",
} as const;

const kpiTopBorderStyles = {
  default: "",
  accent: "border-t-2 border-t-accent-ink",
  warn: "border-t-2 border-t-warn",
} as const;

export function KpiGrid({ items }: { items: readonly KpiItem[] }) {
  const cols =
    items.length >= 4
      ? "sm:grid-cols-2 xl:grid-cols-4"
      : items.length === 3
        ? "sm:grid-cols-3"
        : "sm:grid-cols-2";

  return (
    <section aria-label="Key metrics" className={`grid gap-4 ${cols}`}>
      {items.map((item) => {
        const tone = item.tone ?? "default";
        const valueClass = kpiToneStyles[tone];
        const topBorderClass = kpiTopBorderStyles[tone];
        const inner = (
          <>
            <div className="flex items-start justify-between gap-2">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-3">
                {item.label}
              </p>
              {item.href && (
                <span
                  aria-hidden="true"
                  className="text-xs text-ink-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent-ink"
                >
                  →
                </span>
              )}
            </div>
            <p
              className={`mt-2.5 font-mono text-3xl font-semibold tracking-tight tabular-nums ${valueClass}`}
            >
              {item.value}
            </p>
            {item.detail && (
              <p className="mt-2 text-xs leading-relaxed text-ink-3">
                {item.detail}
              </p>
            )}
          </>
        );

        if (item.href) {
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`group block rounded-[var(--radius-md)] border border-line bg-raised p-5 shadow-[var(--lift-sm)] transition-all duration-150 hover:border-line-strong hover:bg-hover active:scale-[0.99] ${topBorderClass}`}
            >
              {inner}
            </Link>
          );
        }

        return (
          <div
            key={item.label}
            className={`rounded-[var(--radius-md)] border border-line bg-raised p-5 shadow-[var(--lift-sm)] ${topBorderClass}`}
          >
            {inner}
          </div>
        );
      })}
    </section>
  );
}

export type ActionCardItem = {
  href: string;
  title: string;
  description: string;
  emphasis?: "primary" | "default";
};

export function ActionGrid({
  heading = "Quick actions",
  items,
}: {
  heading?: string;
  items: readonly ActionCardItem[];
}) {
  return (
    <section className="mt-8">
      <h2 className="mb-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">
        {heading}
      </h2>
      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`group flex flex-col justify-between rounded-[var(--radius-md)] border p-5 shadow-[var(--lift-sm)] transition-all duration-150 active:scale-[0.99] ${
              item.emphasis === "primary"
                ? "border-accent-ink/35 bg-accent-surface/40 hover:border-accent-ink/60 hover:bg-accent-surface/65"
                : "border-line bg-raised hover:border-line-strong hover:bg-hover"
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-sm font-semibold text-ink transition-colors duration-150 group-hover:text-accent-ink">
                  {item.title}
                </h3>
                <span
                  aria-hidden="true"
                  className="shrink-0 text-sm text-ink-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent-ink"
                >
                  →
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-3">
                {item.description}
              </p>
            </div>
            <p className="mt-4 text-xs font-medium text-accent-ink underline-offset-4 group-hover:underline">
              Open
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function WorkspaceListSection({
  title,
  count,
  actionHref,
  actionLabel,
  emptyMessage,
  children,
}: {
  title: string;
  count?: number;
  actionHref?: string;
  actionLabel?: string;
  emptyMessage: string;
  children: ReactNode;
}) {
  const isEmpty = count === 0;
  return (
    <section className="mt-8">
      <div className="overflow-hidden rounded-[var(--radius-md)] border border-line bg-raised shadow-[var(--lift-sm)]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-band/60 px-5 py-3.5">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">
            {title}
            {typeof count === "number" ? ` · ${count}` : ""}
          </h2>
          {actionHref && actionLabel && (
            <Link
              href={actionHref}
              className="text-xs font-medium text-accent-ink underline-offset-4 transition-colors duration-150 hover:underline"
            >
              {actionLabel} →
            </Link>
          )}
        </div>
        {isEmpty ? (
          <p className="px-5 py-6 text-sm text-ink-3">{emptyMessage}</p>
        ) : (
          <ul className="divide-y divide-line">{children}</ul>
        )}
      </div>
    </section>
  );
}

/**
 * Extracts daily series points from `api_get_role_analytics` payload safely for
 * inline workspace pulse charts (zero PHI).
 */
export function extractRoleDailyBarData(
  payload: unknown,
  primaryKey: string,
  secondaryKey: string,
): GroupedBarDatum[] {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) return [];
  const raw = (payload as Record<string, unknown>).daily_series;
  if (!Array.isArray(raw)) return [];
  const out: GroupedBarDatum[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object" || Array.isArray(item)) continue;
    const row = item as Record<string, unknown>;
    const date = typeof row.date === "string" ? row.date : "";
    if (!date) continue;
    const parts = date.slice(0, 10).split("-");
    const label = parts.length === 3 ? `${parts[1]}/${parts[2]}` : date.slice(0, 5);
    out.push({
      label,
      sublabel: date,
      values: {
        [primaryKey]: Number(row.primary) || 0,
        [secondaryKey]: Number(row.secondary) || 0,
      },
    });
  }
  return out;
}

export function WorkspaceAnalyticsPulse({
  title,
  description,
  ariaLabel,
  dashboardHref,
  data,
  series,
}: {
  title: string;
  description: string;
  ariaLabel: string;
  dashboardHref: string;
  data: GroupedBarDatum[];
  series: GroupedBarSeries[];
}) {
  if (data.length === 0) return null;
  return (
    <section className="mt-8">
      <div className="overflow-hidden rounded-[var(--radius-md)] border border-line bg-raised shadow-[var(--lift-sm)]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-band/60 px-5 py-3.5">
          <div>
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">
              {title}
            </h2>
            <p className="mt-0.5 text-xs text-ink-3">{description}</p>
          </div>
          <Link
            href={dashboardHref}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-ink underline-offset-4 transition-colors duration-150 hover:underline"
          >
            <span>Open Analytics Dashboard →</span>
          </Link>
        </div>
        <div className="p-5">
          <GroupedBarChart
            ariaLabel={ariaLabel}
            data={data}
            series={series}
            height={185}
          />
        </div>
      </div>
    </section>
  );
}
```

## `src/components/workspaces/admin-workspace.tsx`
```tsx
import type { SupabaseClient } from "@supabase/supabase-js";
import { MotionEnter } from "@/components/motion/motion-enter";
import { Banner } from "@/components/ui/banner";
import { refusal } from "@/lib/errors";
import { formatMoney } from "@/lib/money.mjs";
import {
  ActionGrid,
  KpiGrid,
  WorkspaceAnalyticsPulse,
  WorkspaceHeader,
  extractRoleDailyBarData,
  type ActionCardItem,
  type KpiItem,
} from "./workspace-ui";

type Invoice = {
  status: string;
  total: number;
  amount_paid: number;
};

type Ledger = {
  rate: number;
  totals: { entries: number; base: number; fees: number };
};

export async function AdminWorkspace({
  supabase,
  facility,
  role,
  email,
  aal,
}: {
  supabase: SupabaseClient;
  facility: { id: string; name: string; timezone?: string | null };
  role: "clinic_admin" | "hospital_admin";
  email?: string | null;
  aal?: string | null;
}) {
  const [invoicesRes, railsRes, analyticsRes] = await Promise.all([
    supabase.rpc("api_list_invoices", {
      p_organization_id: facility.id,
      p_status: null,
    }),
    supabase.rpc("api_get_rails_ledger", {
      p_organization_id: facility.id,
    }),
    supabase.rpc("api_get_role_analytics", {
      p_organization_id: facility.id,
      p_role_view: "clinic",
      p_days: 14,
    }),
  ]);

  const bills = (invoicesRes.data ?? []) as Invoice[];
  const unpaidCount = bills.filter(
    (b) => b.status !== "void" && Number(b.total) > Number(b.amount_paid),
  ).length;
  const outstanding = bills
    .filter((b) => b.status !== "void")
    .reduce((sum, b) => sum + (Number(b.total) - Number(b.amount_paid)), 0);

  const ledger = !railsRes.error ? (railsRes.data as Ledger | null) : null;
  const pulseData = !analyticsRes.error
    ? extractRoleDailyBarData(analyticsRes.data, "appointments", "encounters")
    : [];

  const kpis: KpiItem[] = [
    {
      label: "Unpaid invoices",
      value: unpaidCount,
      detail: "Open balances awaiting collection",
      href: "/billing",
      tone: unpaidCount > 0 ? "warn" : "default",
    },
    {
      label: "Outstanding balance",
      value: formatMoney(outstanding, "PKR"),
      detail: "Across non-void facility invoices",
      href: "/billing",
      tone: "accent",
    },
    ...(ledger
      ? [
          {
            label: "Rails volume",
            value: formatMoney(ledger.totals?.base ?? 0, "PKR"),
            detail: `Take ${formatMoney(ledger.totals?.fees ?? 0, "PKR")}`,
            href: "/rails",
          },
          {
            label: "Rails entries",
            value: ledger.totals?.entries ?? 0,
            detail: `${((ledger.rate ?? 0.025) * 100).toFixed(1)}% accrued take rate`,
            href: "/rails",
          },
        ]
      : []),
  ];

  const actions: ActionCardItem[] = [
    {
      href: "/dashboard?view=clinic",
      title: "Open Analytics Dashboard",
      description:
        "Inspect 14-day patient flow, revenue rails, diagnostics SLA, and governance telemetry.",
      emphasis: "primary",
    },
    {
      href: "/staff",
      title: "Staff & Role Invites",
      description:
        "Issue role-bound invite codes, approve staff, and manage overrides.",
    },
    {
      href: "/billing",
      title: "Billing & Receipts",
      description:
        "Issue invoices, record payments, and print thermal receipts.",
    },
    {
      href: "/rails",
      title: "Rails Ledger",
      description:
        "Inspect payment volume, accrued take, and immutable ledger entries.",
    },
    {
      href: "/operations",
      title: "Operations & Break-Glass",
      description:
        "Control facility write-freeze state, review break-glass grants, and log incidents.",
    },
    {
      href: "/merge",
      title: "Duplicate Merge",
      description:
        "Resolve duplicate patient records with full audit history.",
    },
    {
      href: "/onboarding/register-organization",
      title: "Register New Organization",
      description:
        "Submit a legal entity and new operational branch for verification.",
    },
  ];

  return (
    <div>
      <MotionEnter delayMs={0}>
        <WorkspaceHeader
          eyebrow="Facility Command Center"
          title={facility.name}
          subtitle="Staff governance, billing collections, rails ledger, and facility operations."
          email={email}
          role={role}
          aal={aal}
          timezone={facility.timezone}
          analyticsHref="/dashboard?view=clinic"
        />
      </MotionEnter>

      {invoicesRes.error && (
        <Banner tone="danger">{refusal(invoicesRes.error.message)}</Banner>
      )}

      <MotionEnter delayMs={50}>
        <KpiGrid items={kpis} />
      </MotionEnter>

      {pulseData.length > 0 && (
        <MotionEnter delayMs={90}>
          <WorkspaceAnalyticsPulse
            title="14-Day Clinic Activity Pulse"
            description="Scheduled appointments vs. clinical encounters across this facility."
            ariaLabel="14-day clinic appointments and encounters chart"
            dashboardHref="/dashboard?view=clinic"
            data={pulseData}
            series={[
              { key: "appointments", label: "Appointments", tone: "tide" },
              { key: "encounters", label: "Encounters", tone: "accent" },
            ]}
          />
        </MotionEnter>
      )}

      <MotionEnter delayMs={130}>
        <ActionGrid heading="Administration & operations" items={actions} />
      </MotionEnter>
    </div>
  );
}
```

## `src/components/workspaces/doctor-workspace.tsx`
```tsx
import Link from "next/link";
import type { SupabaseClient } from "@supabase/supabase-js";
import { MotionEnter } from "@/components/motion/motion-enter";
import { Banner } from "@/components/ui/banner";
import { StatusBadge } from "@/components/ui/status-badge";
import { refusal } from "@/lib/errors";
import {
  ActionGrid,
  KpiGrid,
  WorkspaceAnalyticsPulse,
  WorkspaceHeader,
  WorkspaceListSection,
  extractRoleDailyBarData,
  type ActionCardItem,
  type KpiItem,
} from "./workspace-ui";

type WorklistRow = Record<string, unknown>;

type WorklistPatientPreview = {
  patientId: string;
  label: string;
  status: string;
  context: string;
};

type Appointment = {
  id: string;
  status: string;
};

function extractWorklistPatients(
  payload: Record<string, unknown>,
): WorklistPatientPreview[] {
  const seen = new Set<string>();
  const previews: WorklistPatientPreview[] = [];

  for (const [bucket, value] of Object.entries(payload)) {
    if (!Array.isArray(value)) continue;
    for (const raw of value) {
      if (!raw || typeof raw !== "object") continue;
      const row = raw as WorklistRow;
      const patientId =
        typeof row.patient_id === "string" && row.patient_id.length > 0
          ? row.patient_id
          : null;
      if (!patientId || seen.has(patientId)) continue;
      seen.add(patientId);

      const label =
        (typeof row.patient_label === "string" && row.patient_label) ||
        (typeof row.patient_name === "string" && row.patient_name) ||
        (typeof row.full_name === "string" && row.full_name) ||
        (typeof row.patient_app_id === "string" && row.patient_app_id) ||
        `Patient ${patientId.slice(0, 8)}`;

      const status =
        typeof row.status === "string" && row.status.length > 0
          ? row.status
          : bucket.replace(/_/g, " ");

      const detailParts: string[] = [];
      if (typeof row.description === "string" && row.description) {
        detailParts.push(row.description);
      } else if (
        typeof row.chief_complaint === "string" &&
        row.chief_complaint
      ) {
        detailParts.push(row.chief_complaint);
      } else {
        detailParts.push(bucket.replace(/_/g, " "));
      }

      previews.push({
        patientId,
        label,
        status,
        context: detailParts.join(" · "),
      });
    }
  }

  return previews;
}

export async function DoctorWorkspace({
  supabase,
  facility,
  email,
  aal,
}: {
  supabase: SupabaseClient;
  facility: { id: string; name: string; timezone?: string | null };
  email?: string | null;
  aal?: string | null;
}) {
  const [worklistRes, practitionersRes, analyticsRes] = await Promise.all([
    supabase.rpc("api_get_clinician_worklist", {
      p_organization_id: facility.id,
    }),
    supabase.from("practitioners").select("id").eq("active", true),
    supabase.rpc("api_get_role_analytics", {
      p_organization_id: facility.id,
      p_role_view: "doctor",
      p_days: 14,
    }),
  ]);

  const people = (practitionersRes.data ?? []) as { id: string }[];
  const schedules = await Promise.all(
    people.map((p) =>
      supabase
        .rpc("api_get_provider_schedule", {
          p_practitioner_id: p.id,
          p_organization_id: facility.id,
        })
        .then(({ data, error }) => ({ data, error })),
    ),
  );

  const appointmentsMap = new Map<string, Appointment>();
  for (const s of schedules) {
    if (s.error) continue;
    const list =
      (s.data as { appointments?: Appointment[] } | null)?.appointments ?? [];
    for (const a of list) appointmentsMap.set(a.id, a);
  }
  const appointments = [...appointmentsMap.values()];
  const waitingRoom = appointments.filter((a) => a.status === "arrived").length;
  const todaysAppointments = appointments.filter(
    (a) => a.status === "booked" || a.status === "arrived",
  ).length;

  const payload = (worklistRes.data ?? {}) as Record<string, unknown>;
  const counts = (payload.counts ?? {}) as Record<string, number>;
  const allWorklistPatients = extractWorklistPatients(payload);
  const topPatients = allWorklistPatients.slice(0, 6);

  const worklistTotal =
    Object.values(counts).reduce(
      (sum, n) => sum + (Number.isFinite(n) ? Number(n) : 0),
      0,
    ) || allWorklistPatients.length;

  const pulseData = !analyticsRes.error
    ? extractRoleDailyBarData(analyticsRes.data, "signed", "drafts")
    : [];

  const kpis: KpiItem[] = [
    {
      label: "Active worklist",
      value: worklistTotal,
      detail: "Patients & open items waiting on you",
      href: "/worklist",
      tone: worklistTotal > 0 ? "accent" : "default",
    },
    {
      label: "Waiting room",
      value: waitingRoom,
      detail: "Patients checked in and ready",
      href: "/schedule",
      tone: waitingRoom > 0 ? "warn" : "default",
    },
    {
      label: "Today's appointments",
      value: todaysAppointments,
      detail: "Booked and arrived for today",
      href: "/schedule",
    },
  ];

  const actions: ActionCardItem[] = [
    {
      href: "/worklist",
      title: "Open My Worklist",
      description:
        "Review open encounters, pending notes, active patients, and your provider QR badge.",
      emphasis: "primary",
    },
    {
      href: "/reception",
      title: "Search Patient (CNIC / QR)",
      description: "Look up any consented patient chart by CNIC or QR card.",
    },
    {
      href: "/schedule",
      title: "View Schedule",
      description: "Inspect today's clinic slots and upcoming appointments.",
    },
    {
      href: "/dashboard?view=doctor",
      title: "Open Analytics Dashboard",
      description:
        "Inspect 14-day signed encounters, ICD-10 case mix, lab orders, and Rx velocity.",
    },
  ];

  return (
    <div>
      <MotionEnter delayMs={0}>
        <WorkspaceHeader
          eyebrow="Clinician Desk"
          title={facility.name}
          subtitle="Active patient worklist, longitudinal charts, orders, and e-prescribing."
          email={email}
          role="doctor"
          aal={aal}
          timezone={facility.timezone}
          analyticsHref="/dashboard?view=doctor"
        />
      </MotionEnter>

      {worklistRes.error && (
        <Banner tone="danger">{refusal(worklistRes.error.message)}</Banner>
      )}

      <MotionEnter delayMs={50}>
        <KpiGrid items={kpis} />
      </MotionEnter>

      {pulseData.length > 0 && (
        <MotionEnter delayMs={90}>
          <WorkspaceAnalyticsPulse
            title="14-Day Clinical Practice Pulse"
            description="Signed encounters compared against open in-progress drafts."
            ariaLabel="14-day signed encounters and open drafts chart"
            dashboardHref="/dashboard?view=doctor"
            data={pulseData}
            series={[
              { key: "signed", label: "Signed encounters", tone: "accent" },
              { key: "drafts", label: "Open drafts", tone: "warn" },
            ]}
          />
        </MotionEnter>
      )}

      <MotionEnter delayMs={130}>
        <ActionGrid heading="Clinician actions" items={actions} />
      </MotionEnter>

      <MotionEnter delayMs={170}>
        <WorkspaceListSection
          title="Active worklist patients"
          count={topPatients.length}
          actionHref="/worklist"
          actionLabel="Open full worklist"
          emptyMessage="No active patients are on your worklist right now."
        >
          {topPatients.map((patient) => (
            <li
              key={patient.patientId}
              className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm transition-colors hover:bg-hover/40"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={`/patients/${patient.patientId}`}
                    className="truncate font-medium text-ink hover:text-accent-ink hover:underline"
                  >
                    {patient.label}
                  </Link>
                  <StatusBadge status={patient.status} />
                </div>
                <p className="mt-0.5 truncate text-xs text-ink-3">
                  {patient.context}
                </p>
              </div>
              <Link
                href={`/patients/${patient.patientId}`}
                className="shrink-0 rounded-[var(--radius-sm)] border border-line-strong px-2.5 py-1 text-xs font-medium text-accent-ink transition-colors hover:bg-surface"
              >
                Open chart →
              </Link>
            </li>
          ))}
        </WorkspaceListSection>
      </MotionEnter>
    </div>
  );
}
```

## `src/components/workspaces/nurse-workspace.tsx`
```tsx
import Link from "next/link";
import type { SupabaseClient } from "@supabase/supabase-js";
import { MotionEnter } from "@/components/motion/motion-enter";
import { Banner } from "@/components/ui/banner";
import { StatusBadge } from "@/components/ui/status-badge";
import { refusal } from "@/lib/errors";
import {
  ActionGrid,
  KpiGrid,
  WorkspaceAnalyticsPulse,
  WorkspaceHeader,
  WorkspaceListSection,
  extractRoleDailyBarData,
  type ActionCardItem,
  type KpiItem,
} from "./workspace-ui";

type Appointment = {
  id: string;
  status: string;
  patient_id: string;
  start_time: string | null;
  start_time_local: string | null;
  description: string | null;
  practitioner_id: string;
};

type Practitioner = {
  id: string;
  given_name: string | null;
  family_name: string | null;
};

const localTime = (iso: string | null) => (iso ? iso.slice(11, 16) : "—");

export async function NurseWorkspace({
  supabase,
  facility,
  email,
  aal,
}: {
  supabase: SupabaseClient;
  facility: { id: string; name: string; timezone?: string | null };
  email?: string | null;
  aal?: string | null;
}) {
  const [{ data: practitioners, error: practitionersError }, analyticsRes] =
    await Promise.all([
      supabase
        .from("practitioners")
        .select("id, given_name, family_name")
        .eq("active", true),
      supabase.rpc("api_get_role_analytics", {
        p_organization_id: facility.id,
        p_role_view: "front_desk",
        p_days: 14,
      }),
    ]);

  const people = (practitioners ?? []) as Practitioner[];

  const schedules = await Promise.all(
    people.map((p) =>
      supabase
        .rpc("api_get_provider_schedule", {
          p_practitioner_id: p.id,
          p_organization_id: facility.id,
        })
        .then(({ data, error }) => ({ data, error })),
    ),
  );

  const scheduleError = schedules.find((s) => s.error)?.error ?? null;
  const rows = new Map<string, Appointment>();
  for (const schedule of schedules) {
    const list =
      (schedule.data as { appointments?: Appointment[] } | null)
        ?.appointments ?? [];
    for (const appt of list) rows.set(appt.id, appt);
  }
  const appointments = [...rows.values()].sort((a, b) =>
    (a.start_time ?? "") < (b.start_time ?? "") ? -1 : 1,
  );

  const waitingCount = appointments.filter((a) => a.status === "arrived").length;
  const bookedCount = appointments.filter((a) => a.status === "booked").length;
  const completedCount = appointments.filter(
    (a) => a.status === "fulfilled",
  ).length;

  const activeQueue = [
    ...appointments.filter((a) => a.status === "arrived"),
    ...appointments.filter((a) => a.status === "booked"),
  ].slice(0, 5);

  const previewIds = activeQueue.map((a) => a.id);
  const { data: labels } = previewIds.length
    ? await supabase.rpc("api_get_appointment_patient_labels", {
        p_appointment_ids: previewIds,
      })
    : { data: {} };

  const labelFor = (id: string) =>
    (labels as Record<string, { patient_label?: string }> | null)?.[id]
      ?.patient_label ?? "Patient";

  const providerName = (id: string) => {
    const match = people.find((p) => p.id === id);
    if (!match) return "Provider";
    return match.family_name || match.given_name || "Provider";
  };

  const pulseData = !analyticsRes.error
    ? extractRoleDailyBarData(analyticsRes.data, "arrived", "total")
    : [];

  const kpis: KpiItem[] = [
    {
      label: "Waiting room",
      value: waitingCount,
      detail: "Patients arrived & checked in",
      href: "/queue",
      tone: waitingCount > 0 ? "warn" : "default",
    },
    {
      label: "Booked today",
      value: bookedCount,
      detail: "Expected arrivals remaining",
      href: "/schedule",
      tone: "accent",
    },
    {
      label: "Completed today",
      value: completedCount,
      detail: "Visits fulfilled on today's board",
      href: "/queue",
    },
  ];

  const actions: ActionCardItem[] = [
    {
      href: "/reception/register",
      title: "Register walk-in patient",
      description: "Create a CNIC-anchored record and issue a patient card.",
      emphasis: "primary",
    },
    {
      href: "/queue",
      title: "Open Front Desk Queue",
      description: "Check in arrivals, track wait times, and manage no-shows.",
    },
    {
      href: "/schedule",
      title: "Book Appointment",
      description: "Schedule a visit against an active provider slot.",
    },
    {
      href: "/reception",
      title: "Patient Lookup (CNIC / QR)",
      description:
        "Find an existing patient by CNIC, phone, or QR card token.",
    },
    {
      href: "/worklist",
      title: "Clinical Worklist",
      description:
        "Review active triage and clinical handoffs for your shift.",
    },
    {
      href: "/dashboard?view=front_desk",
      title: "Open Analytics Dashboard",
      description:
        "Inspect 14-day arrivals, peak clinic hours, no-show rates, and claim redemptions.",
    },
  ];

  return (
    <div>
      <MotionEnter delayMs={0}>
        <WorkspaceHeader
          eyebrow="Front Desk & Triage Hub"
          title={facility.name}
          subtitle="Check-in, walk-in registration, and live waiting room flow."
          email={email}
          role="nurse"
          aal={aal}
          timezone={facility.timezone}
          analyticsHref="/dashboard?view=front_desk"
        />
      </MotionEnter>

      {(practitionersError || scheduleError) && (
        <Banner tone="danger">
          {refusal(practitionersError?.message ?? scheduleError?.message)}
        </Banner>
      )}

      <MotionEnter delayMs={50}>
        <KpiGrid items={kpis} />
      </MotionEnter>

      {pulseData.length > 0 && (
        <MotionEnter delayMs={90}>
          <WorkspaceAnalyticsPulse
            title="14-Day Front Desk Arrival Flow"
            description="Daily check-ins and fulfilled visits compared against booked appointments."
            ariaLabel="14-day front desk arrivals and total booked appointments chart"
            dashboardHref="/dashboard?view=front_desk"
            data={pulseData}
            series={[
              { key: "arrived", label: "Arrivals & check-ins", tone: "accent" },
              { key: "total", label: "Total booked", tone: "tide" },
            ]}
          />
        </MotionEnter>
      )}

      <MotionEnter delayMs={130}>
        <ActionGrid heading="Front desk actions" items={actions} />
      </MotionEnter>

      <MotionEnter delayMs={170}>
        <WorkspaceListSection
          title="Waiting & upcoming today"
          count={activeQueue.length}
          actionHref="/queue"
          actionLabel="Open Front Desk Queue"
          emptyMessage="No patients are currently waiting or booked on today's board."
        >
          {activeQueue.map((appt) => (
            <li
              key={appt.id}
              className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm transition-colors hover:bg-hover/40"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs tabular-nums text-ink-3">
                    {localTime(appt.start_time_local ?? appt.start_time)}
                  </span>
                  <Link
                    href={`/patients/${appt.patient_id}`}
                    className="truncate font-medium text-ink hover:text-accent-ink hover:underline"
                  >
                    {labelFor(appt.id)}
                  </Link>
                  <StatusBadge status={appt.status} />
                </div>
                <p className="mt-0.5 truncate text-xs text-ink-3">
                  Dr. {providerName(appt.practitioner_id)}
                  {appt.description ? ` · ${appt.description}` : ""}
                </p>
              </div>
              <Link
                href="/queue"
                className="shrink-0 text-xs font-medium text-accent-ink hover:underline"
              >
                Manage in queue →
              </Link>
            </li>
          ))}
        </WorkspaceListSection>
      </MotionEnter>
    </div>
  );
}
```

## `src/components/workspaces/lab-workspace.tsx`
```tsx
import Link from "next/link";
import type { SupabaseClient } from "@supabase/supabase-js";
import { MotionEnter } from "@/components/motion/motion-enter";
import { Banner } from "@/components/ui/banner";
import { StatusBadge } from "@/components/ui/status-badge";
import { refusal } from "@/lib/errors";
import {
  ActionGrid,
  KpiGrid,
  WorkspaceAnalyticsPulse,
  WorkspaceHeader,
  WorkspaceListSection,
  extractRoleDailyBarData,
  type ActionCardItem,
  type KpiItem,
} from "./workspace-ui";

type LabOrder = {
  id: string;
  status: string;
  accepted: boolean;
  priority: string;
  code_code: string;
  code_display: string;
  authored_on: string;
  patient_app_id: string;
};

export async function LabWorkspace({
  supabase,
  facility,
  role,
  email,
  aal,
}: {
  supabase: SupabaseClient;
  facility: { id: string; name: string; timezone?: string | null };
  role: "lab_technician" | "lab_admin";
  email?: string | null;
  aal?: string | null;
}) {
  const isLabAdmin = role === "lab_admin";
  const [{ data, error }, analyticsRes] = await Promise.all([
    supabase.rpc("api_get_lab_inbox", {}),
    supabase.rpc("api_get_role_analytics", {
      p_organization_id: facility.id,
      p_role_view: "lab",
      p_days: 14,
    }),
  ]);
  const orders = (data ?? []) as LabOrder[];

  const unclaimed = orders.filter((o) => !o.accepted).length;
  const inProgress = orders.filter(
    (o) => o.accepted && o.status === "active",
  ).length;
  const topOrders = orders.slice(0, 6);
  const pulseData = !analyticsRes.error
    ? extractRoleDailyBarData(analyticsRes.data, "released", "ordered")
    : [];

  const kpis: KpiItem[] = [
    {
      label: "Unclaimed orders",
      value: unclaimed,
      detail: "Incoming requisitions waiting to be claimed",
      href: "/lab",
      tone: unclaimed > 0 ? "warn" : "default",
    },
    {
      label: "Claimed in progress",
      value: inProgress,
      detail: "Active orders ready for analyte entry & release",
      href: "/lab",
      tone: "accent",
    },
    {
      label: "Total in inbox",
      value: orders.length,
      detail: "All orders routed to this lab",
      href: "/lab",
    },
  ];

  const actions: ActionCardItem[] = [
    {
      href: "/lab",
      title: "Open Lab Inbox",
      description:
        "Claim incoming orders, enter analyte values, and sign reports.",
      emphasis: "primary",
    },
    {
      href: "/dashboard?view=lab",
      title: "Open Analytics Dashboard",
      description:
        "Track 14-day lab throughput, STAT/Urgent TAT SLA compliance, and top panels.",
    },
    ...(isLabAdmin
      ? [
          {
            href: "/staff",
            title: "Staff & Invites",
            description:
              "Invite lab technicians and manage facility role permissions.",
          },
          {
            href: "/operations",
            title: "Facility Operations",
            description:
              "Review write-freeze controls, break-glass queue, and incident logs.",
          },
        ]
      : []),
  ];

  return (
    <div>
      <MotionEnter delayMs={0}>
        <WorkspaceHeader
          eyebrow={isLabAdmin ? "Lab Operations Workbench" : "Lab Workbench"}
          title={facility.name}
          subtitle={
            isLabAdmin
              ? "Incoming lab orders, result release, and laboratory operations."
              : "Claim routed orders, record analyte results, and sign reports."
          }
          email={email}
          role={role}
          aal={aal}
          timezone={facility.timezone}
          analyticsHref="/dashboard?view=lab"
        />
      </MotionEnter>

      {error && <Banner tone="danger">{refusal(error.message)}</Banner>}

      <MotionEnter delayMs={50}>
        <KpiGrid items={kpis} />
      </MotionEnter>

      {pulseData.length > 0 && (
        <MotionEnter delayMs={90}>
          <WorkspaceAnalyticsPulse
            title="14-Day Laboratory Throughput"
            description="Released diagnostic reports compared against routed orders."
            ariaLabel="14-day laboratory reports released vs orders received chart"
            dashboardHref="/dashboard?view=lab"
            data={pulseData}
            series={[
              { key: "released", label: "Reports released", tone: "tide" },
              { key: "ordered", label: "Orders received", tone: "accent" },
            ]}
          />
        </MotionEnter>
      )}

      <MotionEnter delayMs={130}>
        <ActionGrid heading="Workbench actions" items={actions} />
      </MotionEnter>

      <MotionEnter delayMs={170}>
        <WorkspaceListSection
          title="Recent lab orders"
          count={topOrders.length}
          actionHref="/lab"
          actionLabel="Open Lab Inbox"
          emptyMessage="No orders are routed to this lab right now."
        >
          {topOrders.map((order) => (
            <li
              key={order.id}
              className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm transition-colors hover:bg-hover/40"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-ink-2">
                    {order.patient_app_id}
                  </span>
                  <span className="text-xs font-medium uppercase tracking-wide text-warn">
                    {order.priority}
                  </span>
                  <StatusBadge
                    status={order.accepted ? "claimed" : order.status}
                  />
                </div>
                <p className="mt-0.5 truncate text-xs text-ink-3">
                  {order.code_display}
                  {order.code_code ? ` · ${order.code_code}` : ""}
                </p>
              </div>
              <Link
                href={order.accepted ? `/lab/${order.id}` : "/lab"}
                className="shrink-0 rounded-[var(--radius-sm)] border border-line-strong px-2.5 py-1 text-xs font-medium text-accent-ink transition-colors hover:bg-surface"
              >
                {order.accepted ? "Enter results →" : "Claim in inbox →"}
              </Link>
            </li>
          ))}
        </WorkspaceListSection>
      </MotionEnter>
    </div>
  );
}
```

## `src/components/workspaces/pharmacist-workspace.tsx`
```tsx
import Link from "next/link";
import type { SupabaseClient } from "@supabase/supabase-js";
import { MotionEnter } from "@/components/motion/motion-enter";
import { Banner } from "@/components/ui/banner";
import { StatusBadge } from "@/components/ui/status-badge";
import { refusal } from "@/lib/errors";
import {
  ActionGrid,
  KpiGrid,
  WorkspaceAnalyticsPulse,
  WorkspaceHeader,
  WorkspaceListSection,
  extractRoleDailyBarData,
  type ActionCardItem,
  type KpiItem,
} from "./workspace-ui";

type PrescriptionRow = {
  id: string;
  status: string;
  accepted: boolean;
  priority: string;
  authored_on: string;
  patient_app_id: string;
  pharmacy_display_category: string | null;
};

export async function PharmacistWorkspace({
  supabase,
  facility,
  email,
  aal,
}: {
  supabase: SupabaseClient;
  facility: { id: string; name: string; timezone?: string | null };
  email?: string | null;
  aal?: string | null;
}) {
  const [{ data, error }, analyticsRes] = await Promise.all([
    supabase.rpc("api_get_pharmacy_inbox", {}),
    supabase.rpc("api_get_role_analytics", {
      p_organization_id: facility.id,
      p_role_view: "pharmacy",
      p_days: 14,
    }),
  ]);
  const rows = (data ?? []) as PrescriptionRow[];

  const unclaimed = rows.filter((r) => !r.accepted).length;
  const readyToDispense = rows.filter(
    (r) => r.accepted && r.status === "active",
  ).length;
  const topScripts = rows.slice(0, 6);
  const pulseData = !analyticsRes.error
    ? extractRoleDailyBarData(analyticsRes.data, "dispensed", "routed")
    : [];

  const kpis: KpiItem[] = [
    {
      label: "Unclaimed prescriptions",
      value: unclaimed,
      detail: "Drug names masked until claimed",
      href: "/pharmacy",
      tone: unclaimed > 0 ? "warn" : "default",
    },
    {
      label: "Claimed ready to dispense",
      value: readyToDispense,
      detail: "Active scripts awaiting safety check & dispense",
      href: "/pharmacy",
      tone: "accent",
    },
    {
      label: "Total in inbox",
      value: rows.length,
      detail: "Prescriptions routed to this dispensary",
      href: "/pharmacy",
    },
  ];

  const actions: ActionCardItem[] = [
    {
      href: "/pharmacy",
      title: "Open Pharmacy Inbox",
      description:
        "Claim masked prescriptions, review fail-closed safety checks, and dispense.",
      emphasis: "primary",
    },
    {
      href: "/dashboard?view=pharmacy",
      title: "Open Analytics Dashboard",
      description:
        "Inspect 14-day dispense throughput, clinical safety holds, overrides, and turnaround.",
    },
  ];

  return (
    <div>
      <MotionEnter delayMs={0}>
        <WorkspaceHeader
          eyebrow="Dispensary Workbench"
          title={facility.name}
          subtitle="Pre-claim drug masking, clinical safety checks, and step-up dispensing."
          email={email}
          role="pharmacist"
          aal={aal}
          timezone={facility.timezone}
          analyticsHref="/dashboard?view=pharmacy"
        />
      </MotionEnter>

      {error && <Banner tone="danger">{refusal(error.message)}</Banner>}

      <MotionEnter delayMs={50}>
        <KpiGrid items={kpis} />
      </MotionEnter>

      {pulseData.length > 0 && (
        <MotionEnter delayMs={90}>
          <WorkspaceAnalyticsPulse
            title="14-Day Dispensary Throughput"
            description="Completed dispenses compared against prescriptions routed to this dispensary."
            ariaLabel="14-day pharmacy dispenses vs routed prescriptions chart"
            dashboardHref="/dashboard?view=pharmacy"
            data={pulseData}
            series={[
              { key: "dispensed", label: "Dispensed", tone: "success" },
              { key: "routed", label: "Prescriptions routed", tone: "tide" },
            ]}
          />
        </MotionEnter>
      )}

      <MotionEnter delayMs={130}>
        <ActionGrid heading="Dispensary actions" items={actions} />
      </MotionEnter>

      <MotionEnter delayMs={170}>
        <WorkspaceListSection
          title="Prescription queue"
          count={topScripts.length}
          actionHref="/pharmacy"
          actionLabel="Open Pharmacy Inbox"
          emptyMessage="No prescriptions are routed to this pharmacy right now."
        >
          {topScripts.map((script) => (
            <li
              key={script.id}
              className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm transition-colors hover:bg-hover/40"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-ink-2">
                    {script.patient_app_id}
                  </span>
                  <span className="text-xs font-medium uppercase tracking-wide text-warn">
                    {script.priority}
                  </span>
                  <StatusBadge
                    status={script.accepted ? "claimed" : script.status}
                  />
                </div>
                <p className="mt-0.5 truncate text-xs text-ink-3">
                  {script.pharmacy_display_category ?? "General category"}
                  {!script.accepted && (
                    <span className="text-ink-3">
                      {" "}
                      · Drug masked until claimed
                    </span>
                  )}
                </p>
              </div>
              <Link
                href="/pharmacy"
                className="shrink-0 rounded-[var(--radius-sm)] border border-line-strong px-2.5 py-1 text-xs font-medium text-accent-ink transition-colors hover:bg-surface"
              >
                {script.accepted ? "Review & dispense →" : "Claim script →"}
              </Link>
            </li>
          ))}
        </WorkspaceListSection>
      </MotionEnter>
    </div>
  );
}
```

## `src/components/workspaces/super-admin-workspace.tsx`
```tsx
import { MotionEnter } from "@/components/motion/motion-enter";
import type { FacilityRow } from "@/lib/dashboard-nav";
import {
  ActionGrid,
  KpiGrid,
  WorkspaceHeader,
  WorkspaceListSection,
  formatRoleLabel,
  type ActionCardItem,
  type KpiItem,
} from "./workspace-ui";

export function SuperAdminWorkspace({
  facility,
  facilities,
  email,
  aal,
}: {
  facility: { id: string; name: string; timezone?: string | null } | null;
  facilities: readonly FacilityRow[];
  email?: string | null;
  aal?: string | null;
}) {
  const kpis: KpiItem[] = [
    {
      label: "Active facilities",
      value: facilities.length,
      detail: "Operational facilities accessible to your governance account",
      href: "/platform",
      tone: "accent",
    },
    {
      label: "Active scope",
      value: facility ? facility.name : "Global",
      detail: facility
        ? "Selected facility context"
        : "Platform-wide governance mode",
      href: "/operations",
    },
  ];

  const actions: ActionCardItem[] = [
    {
      href: "/dashboard?view=platform",
      title: "Open Analytics Dashboard",
      description:
        "Inspect network-wide clinical volume, verified organizations, Wumi Rails GMV, and governance.",
      emphasis: "primary",
    },
    {
      href: "/platform",
      title: "Organization Verification Queue",
      description:
        "Review legal entity filings, verify licenses, and activate branches.",
    },
    {
      href: "/staff",
      title: "Staff & Global Users",
      description:
        "Audit staff memberships, approve accounts, and manage overrides.",
    },
    {
      href: "/operations",
      title: "Facility Operations",
      description:
        "Inspect freeze states, break-glass review queue, and incident logs.",
    },
    {
      href: "/onboarding/register-organization",
      title: "Register Organization",
      description:
        "Create a new legal organization and primary operational facility.",
    },
  ];

  const previewFacilities = facilities.slice(0, 8);

  return (
    <div>
      <MotionEnter delayMs={0}>
        <WorkspaceHeader
          eyebrow="Platform Governance Console"
          title={facility?.name ?? "Wumi Platform Governance"}
          subtitle="Organization verification, global staff oversight, and operational readiness."
          email={email}
          role="super_admin"
          aal={aal}
          timezone={facility?.timezone}
          analyticsHref="/dashboard?view=platform"
        />
      </MotionEnter>

      <MotionEnter delayMs={50}>
        <KpiGrid items={kpis} />
      </MotionEnter>

      <MotionEnter delayMs={100}>
        <ActionGrid heading="Governance actions" items={actions} />
      </MotionEnter>

      <MotionEnter delayMs={150}>
        <WorkspaceListSection
          title="Active facilities managed"
          count={facilities.length}
          actionHref="/platform"
          actionLabel="Open Verification Queue"
          emptyMessage="No active facilities are currently linked to this account."
        >
          {previewFacilities.map((row) => (
            <li
              key={row.organization_id}
              className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm transition-colors hover:bg-hover/40"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-ink">{row.name}</p>
                <p className="truncate font-mono text-xs text-ink-3">
                  {row.organization_id}
                </p>
              </div>
              <span className="shrink-0 rounded-[var(--radius-sm)] border border-line-strong bg-surface px-2 py-0.5 text-xs text-ink-2">
                {formatRoleLabel(row.role)}
              </span>
            </li>
          ))}
        </WorkspaceListSection>
      </MotionEnter>
    </div>
  );
}
```

## `src/components/workspaces/fallback-workspace.tsx`
```tsx
import { MotionEnter } from "@/components/motion/motion-enter";
import {
  ActionGrid,
  WorkspaceHeader,
  type ActionCardItem,
} from "./workspace-ui";

export function FallbackWorkspace({
  hasMultipleFacilities,
  email,
  role,
  aal,
}: {
  hasMultipleFacilities: boolean;
  email?: string | null;
  role?: string | null;
  aal?: string | null;
}) {
  const actions: ActionCardItem[] = [
    {
      href: "/staff",
      title: "Accept a Staff Invite",
      description:
        "Enter an invite code from your facility administrator to join a desk.",
      emphasis: "primary",
    },
    {
      href: "/onboarding/register-organization",
      title: "Register an Organization",
      description:
        "Apply to onboard a new clinic, hospital, laboratory, or pharmacy.",
    },
    {
      href: "/sessions",
      title: "Active Sessions",
      description: "Review your signed-in devices and security status.",
    },
  ];

  return (
    <div>
      <MotionEnter delayMs={0}>
        <WorkspaceHeader
          eyebrow="Wumi Workstation"
          title={
            hasMultipleFacilities ? "Select a facility" : "No active facility"
          }
          subtitle={
            hasMultipleFacilities
              ? "Choose a facility from the switcher above to open your role-specific workspace."
              : "Your account is not linked to an active facility yet. Accept a staff invite or register a new organization below."
          }
          email={email}
          role={role}
          aal={aal}
        />
      </MotionEnter>

      <MotionEnter delayMs={60}>
        <ActionGrid heading="Get started" items={actions} />
      </MotionEnter>
    </div>
  );
}
```

## `src/app/login/page.tsx`
```tsx
"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useActionState } from "react";
import { ArrowUpRight, CheckCircle2, ShieldCheck, UserRound } from "lucide-react";
import {
  AuthPortalShell,
  WUMI_SITE_URL,
} from "@/components/brand/auth-portal-shell";
import { DemoLoginHelper } from "@/components/demo-login-helper";
import { PasswordInput } from "@/components/ui/password-input";
import { useHydrated } from "@/lib/use-hydrated";
import { signIn, type SignInState } from "./actions";

const initial: SignInState = { error: null };

function LoginStatusBanner() {
  const searchParams = useSearchParams();
  const ok = searchParams.get("ok");

  if (ok === "password_reset") {
    return (
      <p
        role="status"
        aria-live="polite"
        className="mb-5 flex items-start gap-2 rounded-[var(--radius-sm)] border border-success/40 bg-success-surface px-3.5 py-2.5 text-xs leading-relaxed text-success"
      >
        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>
          Your password has been updated. Sign in with your new password.
        </span>
      </p>
    );
  }

  if (ok === "registered") {
    return (
      <p
        role="status"
        aria-live="polite"
        className="mb-5 flex items-start gap-2 rounded-[var(--radius-sm)] border border-success/40 bg-success-surface px-3.5 py-2.5 text-xs leading-relaxed text-success"
      >
        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>
          Account created. Verify your email if prompted, then sign in below.
        </span>
      </p>
    );
  }

  return null;
}

export default function LoginPage() {
  const [state, action, pending] = useActionState(signIn, initial);
  const hydrated = useHydrated();

  const leftContent = (
    <div className="space-y-4 rounded-[var(--radius-md)] border border-line-strong bg-raised/85 p-5 shadow-[var(--lift-sm)] backdrop-blur-md">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-line bg-sunken text-accent-ink">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm font-medium text-ink">Staff &amp; clinicians</p>
          <p className="mt-0.5 text-xs leading-relaxed text-ink-3">
            Sign in with your facility email, then confirm with your 6-digit
            authenticator code on Step 2.
          </p>
        </div>
      </div>

      <div className="flex items-start gap-3 border-t border-line pt-4">
        <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-line bg-sunken text-tide">
          <UserRound className="h-4 w-4" aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm font-medium text-ink">Patients</p>
          <p className="mt-0.5 text-xs leading-relaxed text-ink-3">
            Access your personal record, QR health card, released lab reports,
            and consent controls.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-line pt-3.5 text-xs">
        <span className="text-ink-3">New clinic or branch?</span>
        <a
          href={`${WUMI_SITE_URL}/request-demo`}
          className="inline-flex items-center gap-1 font-medium text-accent-ink transition-colors hover:underline"
        >
          <span>Request onboarding</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );

  return (
    <AuthPortalShell
      eyebrow="WUMI ACCESS PORTAL"
      heading="Sign in to your clinic or patient record."
      subcopy="Use your facility staff credentials or personal Wumi patient account to continue."
      leftContent={leftContent}
    >
      <div className="wumi-enter w-full max-w-md rounded-[var(--radius-lg)] border border-line bg-raised p-8 shadow-[var(--lift-md)]">
        <form action={action}>
          <div className="mb-7">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent-ink">
              Wumi Health
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
              Workstation sign in
            </h1>
            <p className="mt-1.5 text-sm text-ink-3">
              Clinic, lab, pharmacy staff and patients.
            </p>
          </div>

          <Suspense fallback={null}>
            <LoginStatusBanner />
          </Suspense>

          <div className="mb-4">
            <label
              htmlFor="login-email"
              className="mb-1.5 block text-xs font-medium text-ink-2"
            >
              Staff email
            </label>
            <input
              id="login-email"
              name="email"
              type="email"
              required
              autoComplete="username"
              className="w-full rounded-[var(--radius-sm)] border border-line-strong bg-sunken px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-4 outline-none transition-colors duration-150 focus:border-accent-ink"
              placeholder="doctor@wumihealth.dev"
            />
          </div>

          <div className="mb-6">
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label
                htmlFor="login-password"
                className="block text-xs font-medium text-ink-2"
              >
                Password
              </label>
              <Link
                href="/login/forgot-password"
                className="text-xs font-medium text-accent-ink transition-colors hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <PasswordInput
              id="login-password"
              name="password"
              required
              autoComplete="current-password"
              className="w-full rounded-[var(--radius-sm)] border border-line-strong bg-sunken px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-4 outline-none transition-colors duration-150 focus:border-accent-ink"
            />
          </div>

          {state.error && (
            <p
              role="alert"
              className="mb-5 rounded-[var(--radius-sm)] border border-danger/40 bg-danger-surface px-3.5 py-2.5 text-sm text-danger"
            >
              {state.error}
            </p>
          )}

          <button
            type="submit"
            disabled={pending || !hydrated}
            className="w-full rounded-[var(--radius-sm)] bg-accent px-4 py-2.5 text-sm font-semibold text-accent-fg transition-colors duration-150 hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            {pending ? "Signing in…" : "Sign in"}
          </button>

          <DemoLoginHelper />
        </form>

        <p className="mt-6 flex items-center justify-between gap-2 border-t border-line pt-4 text-xs text-ink-3">
          <span>Personal patient account?</span>
          <Link
            href="/register"
            className="font-medium text-accent-ink transition-colors hover:underline"
          >
            Create account
          </Link>
        </p>
      </div>
    </AuthPortalShell>
  );
}
```

## `src/app/login/mfa/page.tsx`
```tsx
"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import {
  Clock,
  KeyRound,
  LogOut,
  ShieldAlert,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { AuthPortalShell } from "@/components/brand/auth-portal-shell";
import { MfaCodeInput } from "@/components/mfa-code-input";
import { useHydrated } from "@/lib/use-hydrated";
import { verifyTotp, type MfaState } from "./actions";

const initial: MfaState = { error: null };

type DemoTotpPayload = {
  enabled: true;
  email: string;
  code: string;
  secondsRemaining: number;
  period: number;
};

const RING_RADIUS = 15;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function formatSpacedCode(code: string): string {
  const digits = code.replace(/\D/g, "").slice(0, 6);
  if (digits.length <= 3) return digits;
  return `${digits.slice(0, 3)} ${digits.slice(3)}`;
}

function DemoTotpAssistant({
  onFill,
  onFillAndVerify,
  disabled,
}: {
  onFill: (code: string) => void;
  onFillAndVerify: (code: string) => void;
  disabled: boolean;
}) {
  const [data, setData] = useState<DemoTotpPayload | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number>(30);

  useEffect(() => {
    let cancelled = false;
    let refreshTimer: ReturnType<typeof setTimeout> | null = null;
    let tickInterval: ReturnType<typeof setInterval> | null = null;

    const clearTimers = () => {
      if (refreshTimer) {
        clearTimeout(refreshTimer);
        refreshTimer = null;
      }
      if (tickInterval) {
        clearInterval(tickInterval);
        tickInterval = null;
      }
    };

    const load = async () => {
      clearTimers();
      try {
        const response = await fetch("/api/demo/totp", {
          method: "GET",
          cache: "no-store",
        });
        if (!response.ok) {
          await response.body?.cancel().catch(() => {});
          if (!cancelled) setData(null);
          return;
        }
        const json = (await response.json()) as Partial<DemoTotpPayload>;
        if (
          cancelled ||
          !json.enabled ||
          typeof json.code !== "string" ||
          typeof json.email !== "string"
        ) {
          if (!cancelled) setData(null);
          return;
        }

        const period =
          typeof json.period === "number" && json.period > 0 ? json.period : 30;
        const remaining =
          typeof json.secondsRemaining === "number" && json.secondsRemaining > 0
            ? json.secondsRemaining
            : period;

        setData({
          enabled: true,
          email: json.email,
          code: json.code,
          secondsRemaining: remaining,
          period,
        });
        setSecondsLeft(remaining);

        // Smooth 1-second local countdown synced to server rollover.
        tickInterval = setInterval(() => {
          setSecondsLeft((prev) => (prev > 1 ? prev - 1 : 0));
        }, 1000);

        // Re-fetch fresh code right after the 30s TOTP step rolls over.
        refreshTimer = setTimeout(() => {
          void load();
        }, remaining * 1000 + 200);
      } catch {
        if (!cancelled) setData(null);
      }
    };

    void load();

    return () => {
      cancelled = true;
      clearTimers();
    };
  }, []);

  if (!data) return null;

  const progress = Math.max(0, Math.min(1, secondsLeft / data.period));
  const dashOffset = RING_CIRCUMFERENCE * (1 - progress);

  return (
    <div
      aria-live="polite"
      className="mb-5 rounded-[var(--radius-md)] border border-accent-ink/35 bg-accent-surface p-3.5"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-accent-ink">
          <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span>Demo Authenticator</span>
        </span>
        <span className="truncate font-mono text-[11px] text-ink-3">
          {data.email}
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] text-ink-3">Live 6-digit code</p>
          <p className="mt-0.5 font-mono text-2xl font-semibold tracking-[0.18em] tabular-nums text-ink">
            {formatSpacedCode(data.code)}
          </p>
        </div>

        <div className="relative flex h-10 w-10 shrink-0 items-center justify-center">
          <svg
            viewBox="0 0 36 36"
            className="h-10 w-10"
            role="img"
            aria-label={`${secondsLeft} seconds remaining`}
          >
            <desc>Demo authenticator 30-second countdown ring</desc>
            <circle
              cx="18"
              cy="18"
              r={RING_RADIUS}
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              className="text-line-strong"
            />
            <circle
              cx="18"
              cy="18"
              r={RING_RADIUS}
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
              transform="rotate(-90 18 18)"
              className="text-accent-ink transition-[stroke-dashoffset] duration-700 ease-linear"
            />
          </svg>
          <span
            aria-hidden="true"
            className="absolute font-mono text-[10px] font-semibold tabular-nums text-ink-2"
          >
            {secondsLeft}s
          </span>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <button
          type="button"
          disabled={disabled}
          onClick={() => onFill(data.code)}
          className="rounded-[var(--radius-sm)] border border-line-strong bg-raised px-3 py-1.5 text-xs font-medium text-ink-2 transition-colors duration-150 hover:bg-hover hover:text-ink disabled:cursor-not-allowed disabled:opacity-50"
        >
          Fill code
        </button>
        <button
          type="button"
          disabled={disabled}
          onClick={() => onFillAndVerify(data.code)}
          className="rounded-[var(--radius-sm)] bg-accent px-3 py-1.5 text-xs font-semibold text-accent-fg transition-colors duration-150 hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          Fill &amp; Verify
        </button>
      </div>
    </div>
  );
}

export default function MfaPage() {
  const [state, action, pending] = useActionState(verifyTotp, initial);
  const hydrated = useHydrated();
  const [code, setCode] = useState("");
  const pendingSubmitCodeRef = useRef<string | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    if (
      !pendingSubmitCodeRef.current ||
      code !== pendingSubmitCodeRef.current
    ) {
      return;
    }
    pendingSubmitCodeRef.current = null;
    formRef.current?.requestSubmit();
  }, [code]);

  function handleFillAndVerify(nextCode: string) {
    if (code === nextCode) {
      formRef.current?.requestSubmit();
      return;
    }
    pendingSubmitCodeRef.current = nextCode;
    setCode(nextCode);
  }

  const leftContent = (
    <div className="space-y-4">
      <div className="space-y-4 rounded-[var(--radius-md)] border border-line-strong bg-raised/85 p-5 shadow-[var(--lift-sm)] backdrop-blur-md">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-line bg-sunken text-accent-ink">
            <Smartphone className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-medium text-ink">Authenticator apps</p>
            <p className="mt-0.5 text-xs leading-relaxed text-ink-3">
              Open Google Authenticator, Authy, or 1Password and enter the
              current 6-digit code for Wumi Health.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 border-t border-line pt-4">
          <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-line bg-sunken text-tide">
            <Clock className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-medium text-ink">Clock out of sync?</p>
            <p className="mt-0.5 text-xs leading-relaxed text-ink-3">
              Codes rotate every 30 seconds. Confirm automatic date and time is
              enabled on your device.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 border-t border-line pt-4">
          <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-line bg-sunken text-ink-2">
            <ShieldAlert className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-medium text-ink">Lost your device?</p>
            <p className="mt-0.5 text-xs leading-relaxed text-ink-3">
              Contact your clinic or hospital administrator to reset your
              authenticator enrollment.
            </p>
          </div>
        </div>
      </div>

      <form action="/auth/signout" method="post">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-line-strong bg-raised/85 px-3.5 py-2 text-xs font-medium text-ink-2 backdrop-blur-md transition-colors duration-150 hover:bg-raised hover:text-ink"
        >
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Use a different account</span>
        </button>
      </form>
    </div>
  );

  return (
    <AuthPortalShell
      eyebrow="STEP 2 OF 2 · VERIFICATION"
      heading="Verify your sign-in."
      subcopy="Enter the current 6-digit code from your authenticator app to finish signing in."
      leftContent={leftContent}
    >
      <div className="wumi-enter w-full max-w-md rounded-[var(--radius-lg)] border border-line bg-raised p-8 shadow-[var(--lift-md)]">
        <form ref={formRef} action={action}>
          <div className="mb-7">
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent-ink">
              <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Wumi Health</span>
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
              Two-factor verification
            </h1>
            <p className="mt-1.5 text-sm text-ink-3">
              Staff accounts require a code from your authenticator app.
            </p>
          </div>

          <div className="mb-5">
            <MfaCodeInput
              id="mfa-code"
              name="code"
              value={code}
              onValueChange={setCode}
            />
          </div>

          <DemoTotpAssistant
            onFill={(nextCode) => setCode(nextCode)}
            onFillAndVerify={handleFillAndVerify}
            disabled={pending || !hydrated}
          />

          {state.error && (
            <p
              role="alert"
              className="mb-5 rounded-[var(--radius-sm)] border border-danger/40 bg-danger-surface px-3.5 py-2.5 text-sm text-danger"
            >
              {state.error}
            </p>
          )}

          <button
            type="submit"
            disabled={pending || !hydrated}
            className="w-full rounded-[var(--radius-sm)] bg-accent px-4 py-2.5 text-sm font-semibold text-accent-fg transition-colors duration-150 hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            {pending ? "Verifying…" : "Verify"}
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-4 text-xs text-ink-3">
          <span>Wrong account?</span>
          <form action="/auth/signout" method="post">
            <button
              type="submit"
              className="inline-flex items-center gap-1 font-medium text-accent-ink transition-colors hover:underline"
            >
              <LogOut className="h-3 w-3" aria-hidden="true" />
              <span>Use a different account</span>
            </button>
          </form>
        </div>
      </div>
    </AuthPortalShell>
  );
}
```

## `src/app/(shell)/reception/page.tsx`
```tsx
import Link from "next/link";
import { UserPlus } from "lucide-react";
import { selectedFacility } from "@/lib/facility-context";
import { createServerSupabase } from "@/lib/supabase/server";
import { Banner } from "@/components/ui/banner";
import { PageHeader } from "@/components/ui/page-header";
import { refusal } from "@/lib/errors";
import { ReceptionLookup } from "./lookup-client";

export const instant = false;

export default async function ReceptionPage({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string; err?: string }>;
}) {
  const sp = await searchParams;
  const supabase = await createServerSupabase();

  const organizationId = (await selectedFacility(supabase))?.organization_id ?? null;

  const { data: serviceRows, error: servicesError } = organizationId
    ? await supabase.rpc("api_list_identity_services", { p_organization_id: organizationId })
    : { data: [] as unknown[], error: null };
  const services = (serviceRows ?? []) as {
    service_code: string;
    provider_name: string;
    usable: boolean;
  }[];
  const usableService = services.find((s) => s.usable) ?? null;

  return (
    <div>
      <PageHeader
        kicker="Front desk"
        title="Patient lookup"
        subtitle="Scan a health card, or type the 13 digits of a CNIC. This desk shows who the patient is — name, sex, year of birth and whether their app is active. It never shows the chart."
        actions={
          <Link
            href="/reception/register"
            className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-line-strong bg-raised px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:bg-hover"
          >
            <UserPlus className="h-3.5 w-3.5 text-accent-ink" aria-hidden="true" />
            <span>Register new patient →</span>
          </Link>
        }
      />

      {servicesError && <Banner tone="warn">{refusal(servicesError.message)}</Banner>}
      {sp.err && <Banner tone="warn">{refusal(sp.err)}</Banner>}
      {sp.ok === "pending" && (
        <Banner tone="warn">
          Sent to {usableService?.provider_name ?? "the provider"}. It has not answered yet — the
          record stays pending until a result is recorded.
        </Banner>
      )}

      <ReceptionLookup
        organizationId={organizationId}
        usableService={
          usableService
            ? {
                service_code: usableService.service_code,
                provider_name: usableService.provider_name,
              }
            : null
        }
      />
    </div>
  );
}
```

## `src/app/(shell)/reception/lookup-client.tsx`
```tsx
"use client";

import Link from "next/link";
import { startTransition, useActionState, useRef, useState } from "react";
import {
  CalendarPlus,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ScanLine,
  Search,
  SearchX,
  Shield,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { QrCardScanner } from "@/components/qr-card-scanner";
import { Banner } from "@/components/ui/banner";
import { EmptyState } from "@/components/ui/empty-state";
import { SectionCard } from "@/components/ui/section-card";
import { SubmitButton } from "@/components/ui/submit-button";
import { refusal } from "@/lib/errors";
import {
  lookupReceptionPatient,
  verifyIdentity,
  type ReceptionLookupState,
  type ReceptionRow,
} from "./actions";

const initialState: ReceptionLookupState = {
  searched: false,
  rows: [],
  code: null,
  maskHint: null,
  verifications: {},
};

const titleCase = (s: string | null) =>
  s ? s.charAt(0).toUpperCase() + s.slice(1) : null;

const nameOf = (r: ReceptionRow) =>
  [r.given_name, r.family_name].filter(Boolean).join(" ") || "Unnamed patient";

export function ReceptionLookup({
  organizationId,
  usableService,
}: {
  organizationId: string | null;
  usableService: { service_code: string; provider_name: string } | null;
}) {
  const [state, formAction] = useActionState(lookupReceptionPatient, initialState);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  function handleScannedToken(token: string) {
    if (inputRef.current) {
      inputRef.current.value = token;
    }
    const fd = new FormData();
    fd.set("q", token);
    startTransition(() => {
      formAction(fd);
    });
  }

  async function copyAppId(appId: string) {
    try {
      await navigator.clipboard.writeText(appId);
      setCopiedId(appId);
      setTimeout(() => {
        setCopiedId((current) => (current === appId ? null : current));
      }, 2000);
    } catch {
      // Clipboard unavailable in insecure contexts; fail silently.
    }
  }

  return (
    <div className="space-y-6">
      <SectionCard
        title="Search registry"
        description="Enter a 13-digit CNIC (with or without dashes) or scan a patient QR health card."
      >
        <form action={formAction} className="flex max-w-3xl flex-wrap items-end gap-3">
          <div className="min-w-0 flex-1 basis-60">
            <label
              htmlFor="q"
              className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-3"
            >
              CNIC or card
            </label>
            <input
              ref={inputRef}
              id="q"
              name="q"
              autoFocus
              placeholder="33300-1234567-8"
              inputMode="numeric"
              autoComplete="off"
              className="w-full rounded-[var(--radius-sm)] border border-line-strong bg-surface px-3.5 py-2 text-sm text-ink placeholder:text-ink-4 transition-colors focus:border-accent-ink"
            />
          </div>
          <SubmitButton className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-accent px-4 py-2 text-sm font-semibold text-accent-fg hover:bg-accent-hover">
            <Search className="h-4 w-4" aria-hidden="true" />
            <span>Search</span>
          </SubmitButton>
          <QrCardScanner onTokenDetected={handleScannedToken} />
        </form>
      </SectionCard>

      <div aria-live="polite">
        {state.code && <Banner tone="warn">{refusal(state.code)}</Banner>}

        {!state.code && state.rows.length > 0 && (
          <SectionCard
            title={`Matching records · ${state.rows.length}`}
            description="Identity summary only. Select a patient to open their authorized workspace or book a visit."
            noPadding
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-line bg-sunken/60 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-4">
                  <tr>
                    {["App id", "Name", "Sex", "Born", "CNIC", "App status", "Identity", ""].map(
                      (h, i) => (
                        <th key={i} className="whitespace-nowrap px-4 py-2.5 font-medium">
                          {h}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {state.rows.map((r) => {
                    const v = state.verifications[r.patient_id];
                    return (
                      <tr
                        key={r.patient_id}
                        className="align-top transition-colors hover:bg-hover/50"
                      >
                        <td className="whitespace-nowrap px-4 py-3 font-mono text-xs">
                          {r.app_id ? (
                            <div className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-line-strong bg-sunken/70 px-2 py-0.5">
                              <Link
                                href={`/patients/${r.patient_id}`}
                                className="font-semibold text-accent-ink underline-offset-2 hover:underline"
                              >
                                {r.app_id}
                              </Link>
                              <button
                                type="button"
                                onClick={() => copyAppId(r.app_id!)}
                                aria-label={`Copy App ID ${r.app_id}`}
                                title={copiedId === r.app_id ? "Copied" : "Copy App ID"}
                                className="inline-flex items-center rounded-[var(--radius-sm)] p-0.5 text-ink-3 transition-colors hover:bg-hover hover:text-ink"
                              >
                                {copiedId === r.app_id ? (
                                  <Check className="h-3 w-3 text-success" aria-hidden="true" />
                                ) : (
                                  <Copy className="h-3 w-3" aria-hidden="true" />
                                )}
                              </button>
                            </div>
                          ) : (
                            <Link
                              href={`/patients/${r.patient_id}`}
                              className="font-medium text-accent-ink underline-offset-2 hover:underline"
                            >
                              —
                            </Link>
                          )}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 font-medium">
                          <Link
                            href={`/patients/${r.patient_id}`}
                            className="text-ink underline-offset-2 hover:text-accent-ink hover:underline"
                          >
                            {nameOf(r)}
                          </Link>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-ink-2">
                          {titleCase(r.gender) ?? "—"}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 font-mono text-xs tabular-nums text-ink-2">
                          {r.birth_year ?? "—"}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-ink-2">
                          {r.cnic_masked ?? state.maskHint ?? "—"}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] ${
                              r.claim_state === "unclaimed"
                                ? "border-warn/35 bg-warn-surface text-warn"
                                : "border-success/35 bg-success-surface text-success"
                            }`}
                          >
                            {r.claim_state === "unclaimed" ? (
                              <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                            ) : (
                              <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                            )}
                            {r.claim_state === "unclaimed" ? "App not claimed" : "App active"}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-col items-start gap-1.5">
                            {!v ? (
                              <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-line-strong bg-surface px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-ink-3">
                                <Shield className="h-3 w-3 shrink-0" aria-hidden="true" />
                                Not checked
                              </span>
                            ) : (
                              <span
                                className={`inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] ${
                                  v.status === "verified"
                                    ? "border-success/35 bg-success-surface text-success"
                                    : v.status === "pending"
                                      ? "border-warn/35 bg-warn-surface text-warn"
                                      : "border-danger/35 bg-danger-surface text-danger"
                                }`}
                              >
                                {v.status === "verified" ? (
                                  <ShieldCheck className="h-3 w-3 shrink-0" aria-hidden="true" />
                                ) : v.status === "pending" ? (
                                  <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                                ) : (
                                  <ShieldAlert className="h-3 w-3 shrink-0" aria-hidden="true" />
                                )}
                                {v.status === "verified"
                                  ? `Verified by ${v.provider_code ?? "unknown provider"}${v.verified_at ? ` on ${v.verified_at.slice(0, 10)}` : ""}`
                                  : v.status === "pending"
                                    ? `Pending — ${v.service_code ?? "provider"} has not answered`
                                    : `${v.status} — ${v.provider_code ?? "unknown provider"}`}
                              </span>
                            )}
                            {organizationId && usableService && v?.status !== "verified" && (
                              <form action={verifyIdentity}>
                                <input type="hidden" name="patientId" value={r.patient_id} />
                                <input
                                  type="hidden"
                                  name="serviceCode"
                                  value={usableService.service_code}
                                />
                                <input type="hidden" name="back" value="/reception" />
                                <SubmitButton className="text-xs font-medium text-accent-ink underline underline-offset-2 hover:text-ink">
                                  Verify CNIC ({usableService.provider_name})
                                </SubmitButton>
                              </form>
                            )}
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-right">
                          <Link
                            href="/schedule"
                            className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-line-strong bg-surface px-2.5 py-1 text-xs font-medium text-ink-2 transition-colors hover:bg-hover hover:text-ink"
                          >
                            <CalendarPlus className="h-3.5 w-3.5 text-ink-3" aria-hidden="true" />
                            <span>Book a visit →</span>
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </SectionCard>
        )}

        {!state.code && state.searched && state.rows.length === 0 && (
          <SectionCard>
            <EmptyState
              icon={<SearchX className="h-5 w-5 text-warn" aria-hidden="true" />}
              title="No patient matches that number."
              description="Nothing came back for this search. That is not the same as the patient not being registered — check the digits, or scan the card again."
              actionHref="/reception/register"
              actionLabel="Register new patient"
            />
          </SectionCard>
        )}

        {!state.code && !state.searched && (
          <SectionCard>
            <EmptyState
              icon={<ScanLine className="h-5 w-5" aria-hidden="true" />}
              title="No patient loaded."
              description="Matches appear here after a search. Scan a QR health card or type a 13-digit CNIC above."
            />
          </SectionCard>
        )}
      </div>
    </div>
  );
}
```

## `src/app/(shell)/queue/page.tsx`
```tsx
import Link from "next/link";
import { CalendarPlus, Clock } from "lucide-react";
import { selectedFacilityDetail } from "@/lib/facility-context";
import { createServerSupabase } from "@/lib/supabase/server";
import { Banner } from "@/components/ui/banner";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { SectionCard } from "@/components/ui/section-card";
import { StatGrid } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SubmitButton } from "@/components/ui/submit-button";
import { refusal } from "@/lib/errors";
import { arriveAppointment, cancelAppointment, markNoShow } from "./actions";
import { billAppointment } from "../billing/actions";

export const instant = false;

type Appointment = {
  id: string;
  status: string;
  patient_id: string;
  start_time: string | null;
  end_time: string | null;
  start_time_local: string | null;
  end_time_local: string | null;
  description: string | null;
  is_overbook: boolean;
  practitioner_id: string;
};

const localTime = (iso: string | null) =>
  iso ? iso.slice(11, 16) : "—";

function isoDateInZone(date: Date, timeZone?: string | null): string {
  try {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: timeZone || "UTC",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(date);
  } catch {
    return date.toISOString().slice(0, 10);
  }
}

export default async function QueuePage({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string; err?: string; date?: string }>;
}) {
  const sp = await searchParams;
  const selectedDate = sp.date && /^\d{4}-\d{2}-\d{2}$/.test(sp.date) ? sp.date : null;
  const dateRangeArgs = selectedDate
    ? {
        p_from: new Date(Date.parse(`${selectedDate}T00:00:00Z`) - 14 * 3600 * 1000).toISOString(),
        p_to: new Date(Date.parse(`${selectedDate}T00:00:00Z`) + 38 * 3600 * 1000).toISOString(),
      }
    : {};
  const supabase = await createServerSupabase();

  const [facility, { data: practitioners, error: practitionersError }] = await Promise.all([
    selectedFacilityDetail(supabase),
    supabase.from("practitioners").select("id, given_name, family_name").eq("active", true),
  ]);
  const people = (practitioners ?? []) as {
    id: string;
    given_name: string;
    family_name: string;
  }[];

  // Reception's day board: every practitioner's book for the facility-local day,
  // merged here because api_get_provider_schedule is per-provider (and defaults `from`
  // to the facility's own local day start, which is the day reception means).
  const schedules = facility
    ? await Promise.all(
        people.map((p) =>
          supabase
            .rpc("api_get_provider_schedule", {
              p_practitioner_id: p.id,
              p_organization_id: facility.id,
              ...dateRangeArgs,
            })
            .then(({ data, error }) => ({ data, error })),
        ),
      )
    : [];

  const scheduleError = schedules.find((s) => s.error)?.error ?? null;
  const rows = new Map<string, Appointment>();
  for (const schedule of schedules) {
    const list = (schedule.data as { appointments?: Appointment[] } | null)?.appointments ?? [];
    for (const a of list) {
      if (selectedDate && a.start_time_local && !a.start_time_local.startsWith(selectedDate)) {
        continue;
      }
      rows.set(a.id, a);
    }
  }
  const appointments = [...rows.values()].sort((a, b) =>
    (a.start_time ?? "") < (b.start_time ?? "") ? -1 : 1,
  );

  const ids = appointments.map((a) => a.id);
  const { data: labels, error: labelsError } = ids.length
    ? await supabase.rpc("api_get_appointment_patient_labels", { p_appointment_ids: ids })
    : { data: {}, error: null };
  const labelFor = (id: string) =>
    (labels as Record<string, { patient_label?: string }> | null)?.[id]?.patient_label ?? "—";

  const who = (id: string) =>
    people.find((p) => p.id === id)?.family_name ?? "Provider";

  const waiting = appointments.filter((a) => a.status === "arrived").length;
  const booked = appointments.filter((a) => a.status === "booked").length;
  const completed = appointments.filter((a) => a.status === "fulfilled").length;

  const now = new Date();
  const today = isoDateInZone(now, facility?.timezone);
  const tomorrow = isoDateInZone(
    new Date(now.getTime() + 24 * 60 * 60 * 1000),
    facility?.timezone,
  );
  const activeDate = selectedDate ?? today;
  const isToday = !selectedDate || selectedDate === today;
  const isTomorrow = selectedDate === tomorrow;

  return (
    <div>
      <PageHeader
        kicker="Front desk"
        title="Front desk queue"
        subtitle={`${facility?.name ?? "No facility"} · ${facility?.timezone ?? "—"}`}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <div
              className="flex flex-wrap items-center gap-1.5 rounded-[var(--radius-sm)] border border-line bg-raised p-1 shadow-[var(--lift-sm)]"
              role="group"
              aria-label="Queue date navigation"
            >
              <Link
                href="/queue"
                aria-current={isToday ? "page" : undefined}
                className={`rounded-[var(--radius-sm)] px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  isToday
                    ? "bg-accent-surface text-accent-ink"
                    : "text-ink-2 hover:bg-hover hover:text-ink"
                }`}
              >
                Today
              </Link>
              <Link
                href={`/queue?date=${tomorrow}`}
                aria-current={isTomorrow ? "page" : undefined}
                className={`rounded-[var(--radius-sm)] px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  isTomorrow
                    ? "bg-accent-surface text-accent-ink"
                    : "text-ink-2 hover:bg-hover hover:text-ink"
                }`}
              >
                Tomorrow
              </Link>
              <form
                action="/queue"
                method="get"
                className="flex items-center gap-1.5 pl-1"
              >
                <input
                  type="date"
                  name="date"
                  defaultValue={activeDate}
                  aria-label="Queue date"
                  className="rounded-[var(--radius-sm)] border border-line-strong bg-sunken px-2 py-1 font-mono text-xs text-ink outline-none focus:border-accent-ink"
                />
                <button
                  type="submit"
                  className="rounded-[var(--radius-sm)] border border-line-strong bg-sunken px-2.5 py-1 text-xs font-medium text-ink-2 transition-colors hover:bg-hover hover:text-ink"
                >
                  View
                </button>
              </form>
            </div>
            <Link
              href="/schedule"
              className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] bg-accent px-3.5 py-2 text-xs font-semibold text-accent-fg transition-colors hover:bg-accent-hover"
            >
              <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Book a visit →</span>
            </Link>
          </div>
        }
      />

      {sp.ok && <Banner>{sp.ok === "booked" ? "Appointment booked." : "Updated."}</Banner>}
      {sp.err && <Banner tone="warn">{refusal(sp.err)}</Banner>}
      {(practitionersError || scheduleError || labelsError) && (
        <Banner tone="danger">
          {refusal(practitionersError?.message ?? scheduleError?.message ?? labelsError?.message)}
        </Banner>
      )}

      <StatGrid
        items={[
          {
            label: "Waiting room",
            value: waiting,
            detail: "in the waiting room",
            tone: waiting > 0 ? "warn" : "default",
          },
          {
            label: "Expected",
            value: booked,
            detail: "still expected",
            tone: booked > 0 ? "accent" : "default",
          },
          {
            label: "Completed",
            value: completed,
            detail: "visits seen today",
          },
          {
            label: "Total today",
            value: appointments.length,
            detail: "on the board",
          },
        ]}
      />

      <SectionCard
        title={isToday ? "Today's board" : `Board for ${activeDate}`}
        description="Check in arrivals, mark no-shows, cancel appointments, or open billing."
        noPadding
      >
        {appointments.length === 0 ? (
          <EmptyState
            icon={<Clock className="h-5 w-5" aria-hidden="true" />}
            title="Nothing scheduled for this day yet."
            description="Book a visit to add the first patient to today's board."
            actionHref="/schedule"
            actionLabel="Book a visit"
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-line bg-sunken/60 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-4">
                <tr>
                  {["Local", "Patient", "Provider", "Status", "Visit", "Actions"].map((h) => (
                    <th key={h} className="whitespace-nowrap px-4 py-2.5 font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {appointments.map((a) => {
                  const open = a.status === "booked";
                  const arrived = a.status === "arrived";
                  return (
                    <tr
                      key={a.id}
                      className="align-top transition-colors hover:bg-hover/50"
                    >
                      <td className="whitespace-nowrap px-4 py-3 font-mono text-xs tabular-nums text-ink-2">
                        {localTime(a.start_time_local ?? a.start_time)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <Link
                            href={`/patients/${a.patient_id}`}
                            className="font-medium text-accent-ink underline-offset-2 hover:underline"
                          >
                            {labelFor(a.id)}
                          </Link>
                          {a.is_overbook && (
                            <span className="rounded-[var(--radius-sm)] border border-warn/35 bg-warn-surface px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-warn">
                              overbook
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-ink-2">
                        {who(a.practitioner_id)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <StatusBadge status={a.status} />
                      </td>
                      <td className="max-w-xs truncate px-4 py-3 text-ink-3">
                        {a.description ?? "—"}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {open && (
                            <>
                              <form action={arriveAppointment}>
                                <input type="hidden" name="appointmentId" value={a.id} />
                                {selectedDate && <input type="hidden" name="date" value={selectedDate} />}
                                <SubmitButton className="rounded-[var(--radius-sm)] bg-accent px-2.5 py-1 text-xs font-semibold text-accent-fg hover:bg-accent-hover">
                                  Arrive
                                </SubmitButton>
                              </form>
                              <form action={markNoShow}>
                                <input type="hidden" name="appointmentId" value={a.id} />
                                {selectedDate && <input type="hidden" name="date" value={selectedDate} />}
                                <SubmitButton className="rounded-[var(--radius-sm)] border border-line-strong bg-surface px-2.5 py-1 text-xs font-medium text-ink-2 hover:bg-hover hover:text-ink">
                                  No-show
                                </SubmitButton>
                              </form>
                            </>
                          )}
                          {(open || arrived) && (
                            <form action={cancelAppointment}>
                              <input type="hidden" name="appointmentId" value={a.id} />
                              {selectedDate && <input type="hidden" name="date" value={selectedDate} />}
                              <SubmitButton className="rounded-[var(--radius-sm)] px-2.5 py-1 text-xs font-medium text-ink-3 hover:bg-danger-surface hover:text-danger">
                                Cancel
                              </SubmitButton>
                            </form>
                          )}
                          {(arrived || a.status === "fulfilled") && (
                            <form action={billAppointment}>
                              <input type="hidden" name="appointmentId" value={a.id} />
                              <input type="hidden" name="patientId" value={a.patient_id} />
                              <SubmitButton className="rounded-[var(--radius-sm)] border border-line-strong bg-surface px-2.5 py-1 text-xs font-medium text-ink-2 hover:bg-hover hover:text-ink">
                                Bill
                              </SubmitButton>
                            </form>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </SectionCard>
    </div>
  );
}
```

## `src/app/(shell)/worklist/page.tsx`
```tsx
import Link from "next/link";
import {
  AlertCircle,
  Calendar,
  ClipboardCheck,
  Clock,
  FileText,
  FlaskConical,
  Search,
  Stethoscope,
  Users,
} from "lucide-react";
import { MotionEnter } from "@/components/motion/motion-enter";
import {
  ProviderBadgeModal,
  type ProviderBadgeInfo,
} from "@/components/provider-badge-modal";
import { QrCardScanner } from "@/components/qr-card-scanner";
import { Banner } from "@/components/ui/banner";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { SectionCard } from "@/components/ui/section-card";
import { StatGrid } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SubmitButton } from "@/components/ui/submit-button";
import { refusal } from "@/lib/errors";
import { selectedFacility } from "@/lib/facility-context";
import { createServerSupabase } from "@/lib/supabase/server";
import { cancelOrder, updateReferralStatus } from "./actions";

export const instant = false;

type TodayPatientRow = {
  id: string;
  app_id: string | null;
  given_name: string | null;
  family_name: string | null;
  gender: string | null;
  birth_date: string | null;
  last_seen: string | null;
};

type OpenOrderRow = {
  id: string;
  encounter_id: string | null;
  patient_id: string;
  patient_given_name: string | null;
  patient_family_name: string | null;
  patient_app_id: string | null;
  code_display: string | null;
  priority: string | null;
  status: string | null;
  fulfillment_actor: string | null;
  authored_on: string | null;
};

type DraftEncounterRow = {
  id: string;
  patient_id: string;
  patient_given_name: string | null;
  patient_family_name: string | null;
  patient_app_id: string | null;
  organization_id: string | null;
  class_code: string | null;
  class_display: string | null;
  period_start: string | null;
  status: string | null;
};

type FacilityReferralRow = {
  id: string;
  patient_id: string;
  encounter_id: string | null;
  app_id: string | null;
  full_name: string | null;
  from_facility_id: string;
  from_facility_name: string | null;
  to_facility_id: string | null;
  to_facility_name: string | null;
  referring_clinician_name: string | null;
  target_specialty: string;
  priority: string;
  status: string;
  reason_text: string;
  clinical_notes: string | null;
  response_note: string | null;
  created_at: string;
  direction: string;
};

type WorklistPayload = {
  acting_facility_name?: string | null;
  today_patients?: TodayPatientRow[];
  open_orders?: OpenOrderRow[];
  draft_encounters?: DraftEncounterRow[];
  counts?: {
    today_patients?: number;
    open_orders?: number;
    draft_encounters?: number;
  };
};

const fullName = (given: string | null | undefined, family: string | null | undefined) =>
  [given, family].filter(Boolean).join(" ") || "Unnamed patient";

const titleCase = (value: string | null | undefined) =>
  value ? value.charAt(0).toUpperCase() + value.slice(1) : "—";

const formatTimestamp = (iso: string | null | undefined) => {
  if (!iso) return "—";
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return iso;
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(parsed);
};

function PriorityBadge({ priority }: { priority: string | null | undefined }) {
  const normalized = (priority ?? "routine").toLowerCase();
  const isStat = normalized === "stat";
  const isUrgent = normalized === "urgent";
  const isAsap = normalized === "asap";
  const style = isStat
    ? "border-danger/40 bg-danger-surface text-danger"
    : isUrgent || isAsap
      ? "border-warn/40 bg-warn-surface text-warn"
      : "border-line-strong bg-surface text-ink-3";

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-[var(--radius-sm)] border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] ${style}`}
    >
      {isStat || isUrgent ? (
        <AlertCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
      ) : (
        <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
      )}
      {normalized}
    </span>
  );
}

function parseProviderBadge(raw: unknown): ProviderBadgeInfo | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const rec = raw as Record<string, unknown>;
  const token =
    typeof rec.badge_token === "string" && rec.badge_token.trim().length > 0
      ? rec.badge_token.trim()
      : null;
  if (!token) return null;
  return {
    badge_token: token,
    label: typeof rec.label === "string" ? rec.label : null,
    role: typeof rec.role === "string" ? rec.role : null,
    facility_name:
      typeof rec.facility_name === "string" ? rec.facility_name : null,
  };
}

export default async function WorklistPage({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string; err?: string }>;
}) {
  const [sp, supabase] = await Promise.all([searchParams, createServerSupabase()]);
  const facility = await selectedFacility(supabase);
  const [{ data, error }, badgeRes, referralsRes] = await Promise.all([
    facility
      ? supabase.rpc("api_get_clinician_worklist", {
          p_organization_id: facility.organization_id,
        })
      : Promise.resolve({ data: null, error: { message: "not_authorized" } }),
    supabase.rpc("api_get_my_provider_badge"),
    facility
      ? supabase
          .rpc("api_list_facility_referrals", {
            p_facility_id: facility.organization_id,
            p_direction: "all",
            p_status: null,
          })
          .then(
            (res) => (res.error ? { data: null } : res),
            () => ({ data: null }),
          )
      : Promise.resolve({ data: null }),
  ]);

  const providerBadge = !badgeRes.error
    ? parseProviderBadge(badgeRes.data)
    : null;

  const referrals = (
    Array.isArray(referralsRes.data) ? referralsRes.data : []
  ).filter(
    (item): item is FacilityReferralRow =>
      Boolean(item) &&
      typeof item === "object" &&
      typeof (item as FacilityReferralRow).id === "string",
  );
  const activeReferralCount = referrals.filter(
    (r) => r.status === "pending" || r.status === "accepted",
  ).length;
  const activeFacilityId = facility?.organization_id ?? null;

  const payload = (data ?? {}) as WorklistPayload;
  const draftEncounters = Array.isArray(payload.draft_encounters)
    ? payload.draft_encounters
    : [];
  const openOrders = Array.isArray(payload.open_orders) ? payload.open_orders : [];
  const todayPatients = Array.isArray(payload.today_patients) ? payload.today_patients : [];

  const draftCount = payload.counts?.draft_encounters ?? draftEncounters.length;
  const orderCount = payload.counts?.open_orders ?? openOrders.length;
  const patientCount = payload.counts?.today_patients ?? todayPatients.length;
  const hasAnyRows =
    draftEncounters.length > 0 ||
    openOrders.length > 0 ||
    referrals.length > 0 ||
    todayPatients.length > 0;

  return (
    <div>
      <MotionEnter delayMs={0}>
        <PageHeader
          kicker="Clinician desk"
          title="Clinician worklist"
          subtitle={
            payload.acting_facility_name
              ? `${payload.acting_facility_name} · Everything waiting on you right now.`
              : "Everything waiting on you right now."
          }
          actions={
            <>
              <QrCardScanner />
              {providerBadge && <ProviderBadgeModal badge={providerBadge} />}
              <Link
                href="/reception"
                className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-accent px-3.5 py-2 text-xs font-semibold text-accent-fg transition-colors hover:bg-accent-hover"
              >
                <Search className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Find patient</span>
              </Link>
              <Link
                href="/schedule"
                className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-line-strong bg-raised px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:bg-hover"
              >
                <Calendar className="h-3.5 w-3.5 text-accent-ink" aria-hidden="true" />
                <span>Schedule</span>
              </Link>
            </>
          }
        />
      </MotionEnter>

      {sp.ok === "cancelled" && <Banner tone="success">Order cancelled.</Banner>}
      {sp.ok === "referral_accepted" && (
        <Banner tone="success">Specialist referral accepted.</Banner>
      )}
      {sp.ok === "referral_completed" && (
        <Banner tone="success">Specialist referral marked completed.</Banner>
      )}
      {sp.ok === "referral_declined" && (
        <Banner tone="success">Specialist referral declined.</Banner>
      )}
      {sp.ok === "referral_cancelled" && (
        <Banner tone="success">Specialist referral cancelled.</Banner>
      )}
      {sp.err && <Banner tone="danger">{refusal(sp.err)}</Banner>}
      {error && <Banner tone="danger">{refusal(error.message)}</Banner>}

      <MotionEnter delayMs={50}>
        <StatGrid
          items={[
            {
              label: "Draft encounters",
              value: draftCount,
              detail: "In-progress notes to sign",
              tone: draftCount > 0 ? "warn" : "default",
            },
            {
              label: "Open orders",
              value: orderCount,
              detail: "Active lab & diagnostic requests",
              tone: orderCount > 0 ? "accent" : "default",
            },
            {
              label: "Specialist referrals",
              value: activeReferralCount,
              detail: "Active incoming & outgoing",
              tone: activeReferralCount > 0 ? "accent" : "default",
            },
            {
              label: "Patients seen today",
              value: patientCount,
              detail: "Facility-local day",
            },
          ]}
        />
      </MotionEnter>

      {!error && !hasAnyRows ? (
        <SectionCard>
          <EmptyState
            icon={<ClipboardCheck className="h-5 w-5" aria-hidden="true" />}
            title="Your worklist is clear"
            description="No draft encounters, open orders, or patients seen today yet. Look up a patient or check today's schedule to begin."
            actionHref="/reception"
            actionLabel="Find patient"
          />
        </SectionCard>
      ) : (
        <div className="space-y-6">
          {draftEncounters.length > 0 && (
            <SectionCard
              title={`Draft encounters · ${draftEncounters.length}`}
              description="Open encounters awaiting clinical completion and signature."
              action={
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-warn">
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  Needs signature
                </span>
              }
              noPadding
            >
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-line bg-sunken/60 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-4">
                    <tr>
                      {["Patient", "App ID", "Visit type", "Started", "Status", "Actions"].map(
                        (h) => (
                          <th key={h} className="whitespace-nowrap px-4 py-2.5 font-medium">
                            {h}
                          </th>
                        ),
                      )}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {draftEncounters.map((enc) => (
                      <tr key={enc.id} className="transition-colors hover:bg-hover/50">
                        <td className="whitespace-nowrap px-4 py-3 font-medium">
                          <Link
                            href={`/patients/${enc.patient_id}`}
                            className="text-ink underline-offset-2 hover:text-accent-ink hover:underline"
                          >
                            {fullName(enc.patient_given_name, enc.patient_family_name)}
                          </Link>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-ink-3">
                          {enc.patient_app_id ?? "—"}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-ink-2">
                          {enc.class_display ?? enc.class_code ?? "Outpatient"}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 font-mono text-xs tabular-nums text-ink-3">
                          {formatTimestamp(enc.period_start)}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3">
                          <StatusBadge status={enc.status ?? "in-progress"} />
                        </td>
                        <td className="whitespace-nowrap px-4 py-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <Link
                              href={`/patients/${enc.patient_id}`}
                              className="rounded-[var(--radius-sm)] border border-line-strong bg-surface px-2.5 py-1 text-xs font-medium text-accent-ink transition-colors hover:bg-hover"
                            >
                              Open chart →
                            </Link>
                            <Link
                              href={`/visits/${enc.id}`}
                              className="rounded-[var(--radius-sm)] px-2 py-1 text-xs font-medium text-ink-3 transition-colors hover:bg-hover hover:text-ink"
                            >
                              Visit
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </SectionCard>
          )}

          {openOrders.length > 0 && (
            <SectionCard
              title={`Open orders · ${openOrders.length}`}
              description="Active diagnostic and lab orders authored on your encounters."
              action={
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-accent-ink">
                  <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                  In progress
                </span>
              }
              noPadding
            >
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-line bg-sunken/60 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-4">
                    <tr>
                      {["Patient", "Order", "Priority", "Status", "Authored", "Action"].map(
                        (h) => (
                          <th key={h} className="whitespace-nowrap px-4 py-2.5 font-medium">
                            {h}
                          </th>
                        ),
                      )}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {openOrders.map((order) => (
                      <tr key={order.id} className="transition-colors hover:bg-hover/50">
                        <td className="whitespace-nowrap px-4 py-3">
                          <Link
                            href={`/patients/${order.patient_id}`}
                            className="font-medium text-ink underline-offset-2 hover:text-accent-ink hover:underline"
                          >
                            {fullName(order.patient_given_name, order.patient_family_name)}
                          </Link>
                          {order.patient_app_id && (
                            <p className="font-mono text-[11px] text-ink-4">
                              {order.patient_app_id}
                            </p>
                          )}
                        </td>
                        <td className="px-4 py-3 font-medium text-ink-2">
                          {order.code_display ?? "Diagnostic order"}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3">
                          <PriorityBadge priority={order.priority} />
                        </td>
                        <td className="whitespace-nowrap px-4 py-3">
                          <StatusBadge status={order.status ?? "ordered"} />
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 font-mono text-xs tabular-nums text-ink-3">
                          {formatTimestamp(order.authored_on)}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <Link
                              href={`/patients/${order.patient_id}`}
                              className="rounded-[var(--radius-sm)] border border-line-strong bg-surface px-2.5 py-1 text-xs font-medium text-accent-ink transition-colors hover:bg-hover"
                            >
                              Open chart →
                            </Link>
                            <form action={cancelOrder}>
                              <input type="hidden" name="serviceRequestId" value={order.id} />
                              <SubmitButton className="rounded-[var(--radius-sm)] border border-danger/35 bg-danger-surface px-2.5 py-1 text-xs font-medium text-danger hover:bg-danger/15">
                                Cancel
                              </SubmitButton>
                            </form>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </SectionCard>
          )}

          {referrals.length > 0 && (
            <SectionCard
              title={`Specialist Referrals · ${referrals.length}`}
              titleId="worklist-referrals-heading"
              description="Cross-facility and open specialty referrals requiring triage, acceptance, or completion."
              action={
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-accent-ink">
                  <Stethoscope className="h-3.5 w-3.5" aria-hidden="true" />
                  {activeReferralCount} active
                </span>
              }
              noPadding
            >
              <div
                tabIndex={0}
                aria-label="Specialist referrals queue"
                className="overflow-x-auto"
              >
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-line bg-sunken/60 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-4">
                    <tr>
                      {["Patient", "Specialty & indication", "Priority", "Status", "Created", "Actions"].map(
                        (h) => (
                          <th key={h} className="whitespace-nowrap px-4 py-2.5 font-medium">
                            {h}
                          </th>
                        ),
                      )}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {referrals.map((ref) => {
                      const isTerminal =
                        ref.status === "completed" ||
                        ref.status === "declined" ||
                        ref.status === "cancelled";
                      const canRespond =
                        Boolean(activeFacilityId) &&
                        !isTerminal &&
                        (ref.to_facility_id === activeFacilityId ||
                          (ref.to_facility_id === null &&
                            ref.from_facility_id === activeFacilityId));
                      const canCancel =
                        Boolean(activeFacilityId) &&
                        !isTerminal &&
                        ref.from_facility_id === activeFacilityId;

                      return (
                        <tr key={ref.id} className="align-top transition-colors hover:bg-hover/50">
                          <td className="whitespace-nowrap px-4 py-3">
                            <Link
                              href={`/patients/${ref.patient_id}`}
                              className="font-medium text-ink underline-offset-2 hover:text-accent-ink hover:underline"
                            >
                              {ref.full_name ?? "Unnamed patient"}
                            </Link>
                            {ref.app_id && (
                              <p className="font-mono text-[11px] text-ink-4">{ref.app_id}</p>
                            )}
                          </td>
                          <td className="min-w-[220px] px-4 py-3">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-semibold text-ink">
                                {ref.target_specialty}
                              </span>
                              <span className="rounded-[var(--radius-sm)] border border-line bg-sunken px-1.5 py-0.5 font-mono text-[10px] uppercase text-ink-3">
                                {ref.direction}
                              </span>
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-ink-2">
                              {ref.reason_text}
                            </p>
                            {ref.clinical_notes && (
                              <p className="mt-0.5 text-[11px] text-ink-3">
                                Notes: {ref.clinical_notes}
                              </p>
                            )}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3">
                            <PriorityBadge priority={ref.priority} />
                          </td>
                          <td className="whitespace-nowrap px-4 py-3">
                            <StatusBadge status={ref.status} />
                          </td>
                          <td className="whitespace-nowrap px-4 py-3 font-mono text-xs tabular-nums text-ink-3">
                            {formatTimestamp(ref.created_at)}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3">
                            <div className="flex flex-wrap items-center gap-1.5">
                              {canRespond && ref.status === "pending" && (
                                <form action={updateReferralStatus}>
                                  <input type="hidden" name="referralId" value={ref.id} />
                                  <input type="hidden" name="status" value="accepted" />
                                  <SubmitButton className="rounded-[var(--radius-sm)] bg-accent px-2.5 py-1 text-xs font-semibold text-accent-fg hover:bg-accent-hover">
                                    Accept
                                  </SubmitButton>
                                </form>
                              )}
                              {canRespond && (
                                <form action={updateReferralStatus}>
                                  <input type="hidden" name="referralId" value={ref.id} />
                                  <input type="hidden" name="status" value="completed" />
                                  <SubmitButton className="rounded-[var(--radius-sm)] border border-success/40 bg-success-surface px-2.5 py-1 text-xs font-medium text-success hover:bg-success/15">
                                    Complete
                                  </SubmitButton>
                                </form>
                              )}
                              {canRespond && (
                                <form action={updateReferralStatus}>
                                  <input type="hidden" name="referralId" value={ref.id} />
                                  <input type="hidden" name="status" value="declined" />
                                  <SubmitButton className="rounded-[var(--radius-sm)] border border-warn/40 bg-warn-surface px-2.5 py-1 text-xs font-medium text-warn hover:bg-warn/15">
                                    Decline
                                  </SubmitButton>
                                </form>
                              )}
                              {canCancel && (
                                <form action={updateReferralStatus}>
                                  <input type="hidden" name="referralId" value={ref.id} />
                                  <input type="hidden" name="status" value="cancelled" />
                                  <SubmitButton className="rounded-[var(--radius-sm)] border border-danger/35 bg-danger-surface px-2.5 py-1 text-xs font-medium text-danger hover:bg-danger/15">
                                    Cancel
                                  </SubmitButton>
                                </form>
                              )}
                              <Link
                                href={`/patients/${ref.patient_id}`}
                                className="rounded-[var(--radius-sm)] border border-line-strong bg-surface px-2.5 py-1 text-xs font-medium text-accent-ink transition-colors hover:bg-hover"
                              >
                                Chart →
                              </Link>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </SectionCard>
          )}

          {todayPatients.length > 0 && (
            <SectionCard
              title={`Today's patients · ${todayPatients.length}`}
              description="Patients with encounters recorded by you during the facility-local day."
              action={
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-3">
                  <Users className="h-3.5 w-3.5" aria-hidden="true" />
                  Seen today
                </span>
              }
              noPadding
            >
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-line bg-sunken/60 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-4">
                    <tr>
                      {["Patient", "App ID", "Sex", "Birth date", "Last seen", "Action"].map(
                        (h) => (
                          <th key={h} className="whitespace-nowrap px-4 py-2.5 font-medium">
                            {h}
                          </th>
                        ),
                      )}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {todayPatients.map((patient) => (
                      <tr key={patient.id} className="transition-colors hover:bg-hover/50">
                        <td className="whitespace-nowrap px-4 py-3 font-medium">
                          <Link
                            href={`/patients/${patient.id}`}
                            className="text-ink underline-offset-2 hover:text-accent-ink hover:underline"
                          >
                            {fullName(patient.given_name, patient.family_name)}
                          </Link>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-ink-3">
                          {patient.app_id ?? "—"}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-ink-2">
                          {titleCase(patient.gender)}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 font-mono text-xs tabular-nums text-ink-3">
                          {patient.birth_date ?? "—"}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 font-mono text-xs tabular-nums text-ink-3">
                          {formatTimestamp(patient.last_seen)}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3">
                          <Link
                            href={`/patients/${patient.id}`}
                            className="rounded-[var(--radius-sm)] border border-line-strong bg-surface px-2.5 py-1 text-xs font-medium text-accent-ink transition-colors hover:bg-hover"
                          >
                            Open chart →
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </SectionCard>
          )}
        </div>
      )}
    </div>
  );
}
```

## `src/app/(shell)/patients/[id]/page.tsx`
```tsx
import Link from "next/link";
import { redirect } from "next/navigation";
import { createServerSupabase } from "@/lib/supabase/server";
import { selectedFacility } from "@/lib/facility-context";
import { refusal } from "@/lib/errors";
import { CopyButton } from "@/components/ui/copy-button";
import { SectionCard } from "@/components/ui/section-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SubmitButton } from "@/components/ui/submit-button";
import { CareMessagesThread, type CareMessageRecord } from "@/components/care-messages-thread";
import { CarePlanModal } from "@/components/care-plan-modal";
import { CarePlansPanel, type CarePlanRecord } from "@/components/care-plans-panel";
import { CertificateModal } from "@/components/certificate-modal";
import {
  CertificatesPanel,
  type CertificateRecord,
} from "@/components/certificates-panel";
import { ClinicalReferralModal } from "@/components/clinical-referral-modal";
import { ConsentBreakGlassModal } from "@/components/consent-breakglass-modal";
import { ImmunizationModal } from "@/components/immunization-modal";
import {
  ImmunizationsPanel,
  type ImmunizationRecord,
} from "@/components/immunizations-panel";
import {
  PatientTimeline,
  type TimelineEvent,
} from "@/components/patient-timeline";
import { PrescriptionSafetyPreview } from "@/components/prescription-safety-preview";
import type { PrescriptionRefillItem } from "@/components/patient/patient-refills-and-adherence";
import { PrintButton } from "@/components/print-button";
import { RefillRequestsPanel } from "@/components/refill-requests-panel";
import { SoapQuickFill } from "@/components/soap-quick-fill";
import {
  VitalsTrendStrip,
  type RawObservation,
} from "@/components/vitals-trend-strip";
import {
  addDiagnosis,
  createCarePlan,
  createClinicalReferral,
  createOrder,
  finalizeEncounter,
  issueMedicalCertificate,
  markCareMessagesRead,
  prescribe,
  recordImmunization,
  recordVitals,
  requestPatientConsent,
  reviewPrescriptionRefill,
  revokeMedicalCertificate,
  saveEncounter,
  sendCareMessage,
  triggerBreakGlass,
  updateCarePlan,
} from "./actions";

export const instant = false;

type FacilityOption = { id: string; name: string };

const COMMON_ICD10_DIAGNOSES: readonly [string, string][] = [
  ["I10", "Essential hypertension"],
  ["E11.9", "Type 2 diabetes mellitus"],
  ["J06.9", "Acute upper respiratory infection"],
  ["A90", "Dengue fever"],
  ["D50.9", "Iron deficiency anaemia"],
  ["K29.7", "Gastritis"],
  ["K02.9", "Dental caries"],
];

function normalizeFacilities(raw: unknown): FacilityOption[] {
  const list = Array.isArray(raw)
    ? raw
    : raw &&
        typeof raw === "object" &&
        Array.isArray((raw as { facilities?: unknown }).facilities)
      ? (raw as { facilities: unknown[] }).facilities
      : [];
  const out: FacilityOption[] = [];
  for (const item of list) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const fid = String(row.id ?? row.facility_id ?? "").trim();
    const name = String(row.name ?? "").trim();
    if (fid && name) out.push({ id: fid, name });
  }
  return out;
}

type Summary = {
  access?: Record<string, unknown>;
  summary?: {
    allergies?: Record<string, string>[];
    active_problems?: Record<string, string>[];
    current_medications?: Record<string, string>[];
    recent_results?: Record<string, unknown>[];
    observations?: Record<string, unknown>[];
    vitals?: Record<string, unknown>[];
  };
  observations?: Record<string, unknown>[];
  timeline?: unknown[];
};

function getInitials(given?: string, family?: string): string {
  const first = (given ?? "").trim().charAt(0).toUpperCase();
  const last = (family ?? "").trim().charAt(0).toUpperCase();
  return `${first}${last}` || "PT";
}

const INPUT_CLASS =
  "w-full rounded-[var(--radius-sm)] border border-line-strong bg-sunken px-3 py-2 text-sm text-ink placeholder:text-ink-4 outline-none transition-colors duration-150 focus:border-accent-ink";

const OK_MESSAGES: Record<string, string> = {
  saved: "Encounter saved.",
  encounter: "Encounter saved.",
  signed: "Encounter signed and closed.",
  ordered: "Test ordered — it is now in the lab inbox.",
  prescribed: "Prescription written — it is now in the pharmacy inbox.",
  vitals: "Vitals recorded.",
  diagnosis: "Diagnosis recorded.",
  consent_requested: "Consent request sent to patient.",
  break_glass: "Emergency break-glass access recorded and audited.",
  referral_created: "Specialist referral created and queued.",
};

function formatPatientError(code: string): string {
  if (code === "break_glass_reason_too_short") {
    return "Emergency break-glass requires a clinical justification of at least 10 characters. (break_glass_reason_too_short)";
  }
  if (code === "reauth_required") {
    return "Your password was not accepted. Please check it and try again. (reauth_required)";
  }
  return refusal(code);
}

const VITAL_LOINC_CODES = new Set([
  "8480-6",
  "8462-4",
  "8867-4",
  "8310-5",
  "29463-7",
  "59408-5",
  "2708-6",
]);

function isVitalObservation(row: Record<string, unknown>): boolean {
  const code = String(row.code_code ?? row.code ?? "").trim();
  if (VITAL_LOINC_CODES.has(code)) return true;
  const display = String(
    row.code_display ?? row.display ?? row.title ?? "",
  ).toLowerCase();
  return (
    display.includes("systolic") ||
    display.includes("diastolic") ||
    display.includes("heart rate") ||
    display.includes("pulse") ||
    display.includes("body temperature") ||
    display.includes("body weight") ||
    display.includes("spo2") ||
    display.includes("oxygen saturation")
  );
}

function readRowTimestamp(row: Record<string, unknown>): string {
  for (const key of [
    "effective_time",
    "effective_datetime",
    "occurred_at",
    "authored_on",
    "recorded_at",
    "recorded_date",
    "period_start",
    "issued_at",
    "updated_at",
    "created_at",
  ]) {
    const value = row[key];
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return "";
}

function formatObservationDetail(row: Record<string, unknown>): string {
  const parts: string[] = [];
  if (row.value_quantity != null && String(row.value_quantity).trim()) {
    parts.push(
      `${String(row.value_quantity)}${row.value_unit ? ` ${String(row.value_unit)}` : ""}`,
    );
  } else if (typeof row.value_string === "string" && row.value_string.trim()) {
    parts.push(row.value_string.trim());
  }
  if (typeof row.interpretation === "string" && row.interpretation.trim()) {
    parts.push(`Flag: ${row.interpretation.trim()}`);
  }
  if (row.range_low != null && row.range_high != null) {
    parts.push(
      `Ref ${String(row.range_low)}–${String(row.range_high)}${row.range_unit ? ` ${String(row.range_unit)}` : ""}`,
    );
  }
  if (row.is_provisional === true || row.status === "preliminary") {
    parts.push("Provisional result");
  }
  return parts.join(" · ");
}

function normalizeLongitudinalEvents(raw: unknown): Record<string, unknown>[] {
  const list = Array.isArray(raw)
    ? raw
    : raw && typeof raw === "object"
      ? Array.isArray((raw as { events?: unknown }).events)
        ? (raw as { events: unknown[] }).events
        : Array.isArray((raw as { items?: unknown }).items)
          ? (raw as { items: unknown[] }).items
          : Array.isArray((raw as { timeline?: unknown }).timeline)
            ? (raw as { timeline: unknown[] }).timeline
            : []
      : [];
  return list.filter(
    (item): item is Record<string, unknown> =>
      Boolean(item) && typeof item === "object",
  );
}

function buildTimelineEvents({
  visits,
  rawObservations,
  recentResults,
  currentMedications,
  rawTimeline,
  longitudinalEvents,
  access,
}: {
  visits: {
    id: string;
    status: string;
    period_start: string | null;
    reason: string | null;
    note: string | null;
    assessment: string | null;
    updated_at: string;
  }[];
  rawObservations: RawObservation[];
  recentResults: Record<string, unknown>[];
  currentMedications: Record<string, string>[];
  rawTimeline: unknown[];
  longitudinalEvents: Record<string, unknown>[];
  access: Record<string, unknown>;
}): TimelineEvent[] {
  const events: TimelineEvent[] = [];
  const seenIds = new Set<string>();

  for (const row of longitudinalEvents) {
    const rawType = String(
      row.category ?? row.event_type ?? row.entry_type ?? row.kind ?? "",
    )
      .trim()
      .toLowerCase();
    const resourceId = String(
      row.resource_id ?? row.event_id ?? row.id ?? "",
    ).trim();
    if (!rawType || !resourceId) continue;

    let category: TimelineEvent["category"] | null = null;
    let href: string | undefined;

    if (rawType === "encounter" || rawType === "visit") {
      category = "encounter";
      href = `/visits/${resourceId}`;
    } else if (
      rawType === "vital" ||
      rawType === "vitals" ||
      (rawType === "observation" && isVitalObservation(row))
    ) {
      category = "vital";
    } else if (
      rawType === "lab" ||
      rawType === "lab_order" ||
      rawType === "lab_result" ||
      rawType === "service_request" ||
      rawType === "diagnostic_report" ||
      rawType === "observation"
    ) {
      category = "lab";
    } else if (
      rawType === "rx" ||
      rawType === "medication" ||
      rawType === "medication_request" ||
      rawType === "medication_dispense" ||
      rawType === "dispense"
    ) {
      category = "rx";
    } else if (
      rawType === "consent" ||
      rawType === "break_glass" ||
      rawType === "break_glass_grant"
    ) {
      category = "consent";
    }

    if (!category) continue;
    const key = `${category}:${resourceId}`;
    if (
      seenIds.has(key) ||
      (category === "vital" && seenIds.has(`lab:${resourceId}`)) ||
      (category === "lab" && seenIds.has(`vital:${resourceId}`))
    ) {
      continue;
    }
    seenIds.add(key);

    const detailParts: string[] = [];
    const obsDetail = formatObservationDetail(row);
    if (obsDetail) detailParts.push(obsDetail);
    if (row.is_critical === true || row.critical === true) {
      detailParts.push("Critical result");
    }
    const rawSummary = String(
      row.detail ?? row.summary ?? row.subtitle ?? row.reason ?? "",
    ).trim();
    if (rawSummary && !detailParts.includes(rawSummary)) {
      detailParts.push(rawSummary);
    }

    const fallbackTitle =
      category === "encounter"
        ? "Clinical encounter"
        : category === "vital"
          ? "Vital sign"
          : category === "lab"
            ? rawType === "service_request" || rawType === "lab_order"
              ? "Lab order"
              : "Lab result"
            : category === "rx"
              ? rawType.includes("dispense")
                ? "Medication dispensed"
                : "Prescription"
              : rawType.includes("break_glass")
                ? "Emergency break-glass access"
                : "Consent update";

    events.push({
      id: key,
      category,
      title: String(
        row.title ??
          row.code_display ??
          row.display ??
          row.label ??
          fallbackTitle,
      ),
      detail: detailParts.join(" · "),
      status: String(row.status ?? (row.is_critical === true ? "critical" : "recorded")),
      timestamp: readRowTimestamp(row),
      href,
    });
  }

  for (const v of visits) {
    if (seenIds.has(`encounter:${v.id}`)) continue;
    seenIds.add(`encounter:${v.id}`);
    const detail = [v.assessment, v.note].filter(Boolean).join(" — ");
    events.push({
      id: `encounter:${v.id}`,
      category: "encounter",
      title: v.reason?.trim() || "Clinical encounter",
      detail: detail || "Ambulatory encounter recorded on patient chart.",
      status: v.status || "in-progress",
      timestamp: v.period_start ?? v.updated_at ?? "",
      href: `/visits/${v.id}`,
    });
  }

  const combinedObservations = [...rawObservations, ...recentResults];
  combinedObservations.forEach((row, index) => {
    if (row.status === "entered-in-error") return;
    const rawId = typeof row.id === "string" && row.id.trim() ? row.id.trim() : "";
    const vital = isVitalObservation(row);
    const category = vital ? "vital" : "lab";
    const key = rawId
      ? `${category}:${rawId}`
      : `${category}:idx-${index}-${String(row.code_display ?? row.display ?? "")}-${readRowTimestamp(row)}`;
    if (seenIds.has(key) || (rawId && (seenIds.has(`vital:${rawId}`) || seenIds.has(`lab:${rawId}`)))) {
      return;
    }
    seenIds.add(key);

    const title = String(
      row.code_display ??
        row.display ??
        row.title ??
        (vital ? "Vital sign" : "Lab result"),
    );
    const detail = formatObservationDetail(row);
    events.push({
      id: key,
      category,
      title,
      detail:
        detail ||
        (row.kind === "diagnostic_report"
          ? "Diagnostic report posted to record."
          : vital
            ? "Vital sign observation recorded."
            : "Clinical result posted."),
      status: String(row.status ?? "final"),
      timestamp: readRowTimestamp(row),
    });
  });

  currentMedications.forEach((med, index) => {
    if (med.status === "entered-in-error") return;
    const rawId = typeof med.id === "string" && med.id.trim() ? med.id.trim() : "";
    const key = rawId ? `rx:${rawId}` : `rx:idx-${index}`;
    if (seenIds.has(key)) return;
    seenIds.add(key);

    const title = String(
      med.medication_code_display ?? med.code_display ?? med.display ?? "Medication",
    );
    const code = med.medication_code_code ?? med.code_code;
    events.push({
      id: key,
      category: "rx",
      title,
      detail: code ? `Formulary code ${code}` : "Active medication on patient chart.",
      status: med.status || "active",
      timestamp: readRowTimestamp(med),
    });
  });

  for (const item of rawTimeline) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const entryType = String(row.entry_type ?? "").trim();
    const resourceId = String(row.resource_id ?? row.id ?? "").trim();
    if (!entryType || !resourceId) continue;

    if (entryType === "encounter") {
      if (seenIds.has(`encounter:${resourceId}`)) continue;
      seenIds.add(`encounter:${resourceId}`);
      events.push({
        id: `encounter:${resourceId}`,
        category: "encounter",
        title: String(row.title ?? "Clinical encounter"),
        detail: "Historical encounter on longitudinal record.",
        status: String(row.status ?? "finished"),
        timestamp: readRowTimestamp(row),
        href: `/visits/${resourceId}`,
      });
    } else if (entryType === "medication_request") {
      if (seenIds.has(`rx:${resourceId}`)) continue;
      seenIds.add(`rx:${resourceId}`);
      events.push({
        id: `rx:${resourceId}`,
        category: "rx",
        title: String(row.title ?? "Prescription"),
        detail: "Medication request recorded on patient chart.",
        status: String(row.status ?? "active"),
        timestamp: readRowTimestamp(row),
      });
    } else if (entryType === "diagnostic_report" || entryType === "observation") {
      const vital = entryType === "observation" && isVitalObservation(row);
      const category = vital ? "vital" : "lab";
      if (seenIds.has(`vital:${resourceId}`) || seenIds.has(`lab:${resourceId}`)) {
        continue;
      }
      seenIds.add(`${category}:${resourceId}`);
      events.push({
        id: `${category}:${resourceId}`,
        category,
        title: String(row.title ?? (vital ? "Vital sign" : "Lab report")),
        detail:
          entryType === "diagnostic_report"
            ? "Diagnostic report on longitudinal record."
            : "Clinical observation recorded.",
        status: String(row.status ?? "final"),
        timestamp: readRowTimestamp(row),
      });
    }
  }

  const posture = String(access.posture ?? "standard");
  const scopesSummary = [
    `Encounters: ${access.consent_encounters ? "granted" : "not granted"}`,
    `Diagnostics: ${access.consent_labs ? "granted" : "not granted"}`,
    `Prescriptions: ${access.consent_prescriptions ? "granted" : "not granted"}`,
  ].join(" · ");

  events.push({
    id: "consent:posture",
    category: "consent",
    title: `Consent posture: ${posture}`,
    detail: scopesSummary,
    status: access.consent_whole
      ? "whole_consent"
      : access.open_widened
        ? "open_posture"
        : "scoped",
    timestamp: "",
  });

  return events.sort((a, b) => {
    const aMs = a.timestamp ? Date.parse(a.timestamp) : Number.NaN;
    const bMs = b.timestamp ? Date.parse(b.timestamp) : Number.NaN;
    const aValid = Number.isFinite(aMs);
    const bValid = Number.isFinite(bMs);
    if (aValid && bValid) return bMs - aMs;
    if (aValid) return -1;
    if (bValid) return 1;
    return 0;
  });
}

export default async function PatientPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ ok?: string; err?: string; mergedFrom?: string }>;
}) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const supabase = await createServerSupabase();

  const [
    { data: record, error: recordError },
    { data: summary },
    { data: encounters },
    activeFacility,
  ] = await Promise.all([
    supabase.rpc("api_get_patient_record", { p_patient_id: id }),
    supabase.rpc("api_get_clinician_summary", { p_patient_id: id }),
    supabase.rpc("api_list_patient_encounters", { p_patient_id: id }),
    selectedFacility(supabase),
  ]);
  const facilityName = activeFacility?.name ?? "Active facility";

  // A record you cannot read is not an empty record. Showing "0 problems, 0 allergies" to a clinician
  // who has lost access is a lie about the patient, and a dangerous one: it reads as "nothing wrong".
  if (recordError || !record) {
    return (
      <div className="max-w-xl rounded-[var(--radius-lg)] border border-line bg-raised p-6 shadow-[var(--lift-sm)]">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink-4">
          Record Access
        </p>
        <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink">
          This record is not open to you
        </h1>
        {(sp.ok || sp.err) && (
          <p
            role="status"
            className={
              sp.err
                ? "mt-4 rounded-[var(--radius-sm)] border border-warn/40 bg-warn-surface/60 px-3.5 py-2.5 text-sm text-warn"
                : "mt-4 rounded-[var(--radius-sm)] border border-accent-ink/30 bg-accent-surface/50 px-3.5 py-2.5 text-sm text-accent-ink"
            }
          >
            {sp.err
              ? formatPatientError(sp.err)
              : OK_MESSAGES[sp.ok ?? ""] ?? "Saved."}
          </p>
        )}
        {/* Deliberately not refusal(): the generic "your role cannot look patients up" copy is about
            the reception lookup, and it would be a lie here. The reason is stated below instead. */}
        <p className="mt-3 max-w-prose text-sm leading-relaxed text-ink-2">
          You are signed in, but nothing on this patient is visible to you right now.
        </p>
        <p className="mt-3 max-w-prose text-sm leading-relaxed text-ink-3">
          Access to a patient record comes from treatment, the patient&apos;s consent, or break-glass.
          A visit that has been signed and closed is no longer an open treatment relationship — which
          is why signing a visit removes the record from your list. Nothing has been lost: the note is
          stored, and the patient can still show it to you.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <ConsentBreakGlassModal
            patientId={id}
            facilityName={facilityName}
            access={{}}
            isLocked
            requestAction={requestPatientConsent}
            breakGlassAction={triggerBreakGlass}
          />
          <Link
            href="/queue"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink underline-offset-4 hover:underline"
          >
            Back to the queue
          </Link>
        </div>
      </div>
    );
  }

  const patient = (record ?? {}) as Record<string, string> & {
    merged?: boolean;
    requested_id?: string;
  };

  // A merged record resolves to the survivor (ADR-0012). Every other read on this page — summary,
  // encounters, care thread — is keyed by the id in the URL, so the page redirects once rather than
  // showing a survivor's name above a duplicate's empty summary. The banner carries the fact forward.
  if (patient.merged === true && patient.requested_id) {
    redirect(`/patients/${patient.id}?mergedFrom=${patient.requested_id}`);
  }
  const view = (summary ?? {}) as Summary;
  const access = view.access ?? {};
  const s = view.summary ?? {};
  const visits = (encounters ?? []) as {
    id: string;
    status: string;
    period_start: string | null;
    reason: string | null;
    note: string | null;
    assessment: string | null;
    updated_at: string;
  }[];
  const draft = visits.find((v) => v.status === "in-progress");

  const [
    { data: longitudinalTimelineRaw },
    { data: facilityReferralsRaw },
    { data: carePlansRaw },
    { data: immunizationsRaw },
    { data: certificatesRaw },
    { data: careMessagesRaw },
    { data: patientRefillsRaw },
    { data: thread },
    { data: formulary },
    { data: labFacilitiesRaw },
    { data: pharmacyFacilitiesRaw },
  ] = await Promise.all([
    supabase
      .rpc("api_get_patient_longitudinal_timeline", {
        p_patient_id: id,
        p_organization_id: activeFacility?.id ?? null,
      })
      .then(
        (res) => (res.error ? { data: null } : res),
        () => ({ data: null }),
      ),
    activeFacility?.organization_id
      ? supabase
          .rpc("api_list_facility_referrals", {
            p_facility_id: activeFacility.organization_id,
            p_direction: "all",
            p_status: null,
          })
          .then(
            (res) => (res.error ? { data: null } : res),
            () => ({ data: null }),
          )
      : Promise.resolve({ data: null }),
    supabase
      .rpc("api_list_patient_care_plans", {
        p_patient_id: id,
        p_facility_id: activeFacility?.organization_id ?? null,
      })
      .then(
        (res) => (res.error ? { data: [] } : res),
        () => ({ data: [] }),
      ),
    supabase
      .rpc("api_list_patient_immunizations", {
        p_patient_id: id,
      })
      .then(
        (res) => (res.error ? { data: [] } : res),
        () => ({ data: [] }),
      ),
    supabase
      .rpc("api_list_patient_certificates", {
        p_patient_id: id,
        p_facility_id: activeFacility?.organization_id ?? null,
      })
      .then(
        (res) => (res.error ? { data: [] } : res),
        () => ({ data: [] }),
      ),
    activeFacility?.organization_id
      ? supabase
          .rpc("api_list_care_messages", {
            p_patient_id: id,
            p_facility_id: activeFacility.organization_id,
            p_limit: 50,
          })
          .then(
            (res) => (res.error ? { data: [] } : res),
            () => ({ data: [] }),
          )
      : Promise.resolve({ data: [] }),
    activeFacility?.organization_id
      ? supabase
          .rpc("api_list_prescription_refills", {
            p_patient_id: id,
            p_facility_id: activeFacility.organization_id,
            p_status: null,
          })
          .then(
            (res) => (res.error ? { data: [] } : res),
            () => ({ data: [] }),
          )
      : Promise.resolve({ data: [] }),
    ...(draft
      ? [
          supabase.rpc("api_get_care_thread", { p_encounter_id: draft.id }),
          supabase
            .from("codes")
            .select("code, display")
            .eq("system", "urn:wumi:formulary")
            .order("display")
            .limit(60),
          supabase.rpc("api_list_lab_facilities").then(
            (res) => res,
            () => ({ data: null }),
          ),
          supabase.rpc("api_list_pharmacy_facilities").then(
            (res) => res,
            () => ({ data: null }),
          ),
        ]
      : [
          Promise.resolve({ data: null }),
          Promise.resolve({ data: null }),
          Promise.resolve({ data: null }),
          Promise.resolve({ data: null }),
        ]),
  ]);

  const carePlans: CarePlanRecord[] = Array.isArray(carePlansRaw)
    ? (carePlansRaw as CarePlanRecord[])
    : [];
  const immunizations: ImmunizationRecord[] = Array.isArray(immunizationsRaw)
    ? (immunizationsRaw as ImmunizationRecord[])
    : [];
  const certificates: CertificateRecord[] = Array.isArray(certificatesRaw)
    ? (certificatesRaw as CertificateRecord[])
    : [];
  const careMessages: CareMessageRecord[] = Array.isArray(careMessagesRaw)
    ? (careMessagesRaw as CareMessageRecord[])
    : [];
  const patientRefills: PrescriptionRefillItem[] = Array.isArray(patientRefillsRaw)
    ? (patientRefillsRaw as PrescriptionRefillItem[])
    : [];
  const canReviewRefills =
    activeFacility?.role === "doctor" || activeFacility?.role === "pharmacist";

  const items = (thread as { items?: Record<string, string>[] } | null)?.items ?? [];
  const meds = (formulary ?? []) as { code: string; display: string }[];
  const labFacilities = normalizeFacilities(labFacilitiesRaw);
  const pharmacyFacilities = normalizeFacilities(pharmacyFacilitiesRaw);
  const longitudinalEvents = normalizeLongitudinalEvents(longitudinalTimelineRaw);
  const patientReferrals = (
    Array.isArray(facilityReferralsRaw) ? facilityReferralsRaw : []
  ).filter(
    (r): r is {
      id: string;
      patient_id: string;
      target_specialty: string;
      priority: string;
      status: string;
      reason_text: string;
      created_at: string;
    } =>
      Boolean(r) &&
      typeof r === "object" &&
      (r as { patient_id?: string }).patient_id === id,
  );

  const activeAllergies = (s.allergies ?? []).filter(
    (a) => a.status !== "entered-in-error",
  );
  const allergyNames = activeAllergies
    .map((a) => String(a.code_display ?? a.display ?? "").trim())
    .filter(Boolean);
  const activeMedicationNames = (s.current_medications ?? [])
    .filter((m) => m.status !== "entered-in-error")
    .map((m) =>
      String(m.medication_code_display ?? m.code_display ?? m.display ?? "").trim(),
    )
    .filter(Boolean);
  const patientFullName =
    `${patient.given_name ?? ""} ${patient.family_name ?? ""}`.trim() || "Patient";
  const initials = getInitials(patient.given_name, patient.family_name);

  const rawObservations: RawObservation[] = [
    ...(s.observations ?? []),
    ...(s.vitals ?? []),
    ...(view.observations ?? []),
  ];

  const vitalObservations: RawObservation[] = [
    ...rawObservations,
    ...(s.recent_results ?? []),
  ];

  const timelineEvents = buildTimelineEvents({
    visits,
    rawObservations,
    recentResults: s.recent_results ?? [],
    currentMedications: s.current_medications ?? [],
    rawTimeline: view.timeline ?? [],
    longitudinalEvents,
    access,
  });

  return (
    <div>
      {/* A merged record answers with the survivor (ADR-0012), and the page says which id was asked
          for. Silence here would let a desk believe it opened the record it typed. */}
      {sp.mergedFrom && (
        <p className="mb-4 rounded-[var(--radius-md)] border border-warn/40 bg-warn-surface/60 px-4 py-3 text-sm text-warn">
          You opened a record that has been merged into this one. Everything below is the surviving
          patient; the record you asked for ({sp.mergedFrom.slice(0, 8)}…) is kept, not deleted, and can be
          separated again by an administrator.
        </p>
      )}

      {(sp.ok || sp.err) && (
        <p
          role="status"
          className={
            sp.err
              ? "mb-4 rounded-[var(--radius-md)] border border-warn/40 bg-warn-surface/60 px-4 py-3 text-sm text-warn"
              : "mb-4 rounded-[var(--radius-md)] border border-accent-ink/35 bg-accent-surface/50 px-4 py-3 text-sm text-accent-ink"
          }
        >
          {sp.err
            ? formatPatientError(sp.err)
            : OK_MESSAGES[sp.ok ?? ""] ?? "Saved."}
        </p>
      )}

      {/* Patient Identity Banner Card */}
      <header className="rounded-[var(--radius-lg)] border border-line bg-raised p-5 shadow-[var(--lift-sm)]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              aria-hidden="true"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-accent-ink/25 bg-accent-surface text-sm font-semibold tracking-tight text-accent-ink"
            >
              {initials}
            </div>
            <div>
              <h1 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                {patient.given_name} {patient.family_name}
              </h1>
              <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-ink-3">
                <span className="inline-flex items-center gap-1.5 font-mono font-medium text-ink-2">
                  {patient.app_id}
                  {patient.app_id && (
                    <CopyButton value={patient.app_id} label="Copy patient App ID" />
                  )}
                </span>
                <span aria-hidden="true" className="text-ink-4">
                  ·
                </span>
                <span className="capitalize">{patient.gender}</span>
                <span aria-hidden="true" className="text-ink-4">
                  ·
                </span>
                <span className="tabular-nums">born {patient.birth_date}</span>
              </p>
            </div>
          </div>

          {/* Offered only on this branch: the record itself loaded, so the export RPC — which runs the
              same access check — will not refuse. The route still answers 403 if it does. */}
          <div className="print:hidden flex flex-wrap items-center gap-2">
            {activeFacility?.organization_id && (
              <>
                <CarePlanModal
                  patientId={id}
                  patientName={patientFullName}
                  facilityId={activeFacility.organization_id}
                  createCarePlanAction={createCarePlan}
                />
                <ImmunizationModal
                  patientId={id}
                  patientName={patientFullName}
                  facilityId={activeFacility.organization_id}
                  recordImmunizationAction={recordImmunization}
                />
                <CertificateModal
                  patientId={id}
                  patientName={patientFullName}
                  facilityId={activeFacility.organization_id}
                  encounterId={draft?.id ?? null}
                  issueCertificateAction={issueMedicalCertificate}
                />
              </>
            )}
            <ClinicalReferralModal
              patientId={id}
              patientName={patientFullName}
              encounterId={draft?.id ?? null}
              createReferralAction={createClinicalReferral}
            />
            <ConsentBreakGlassModal
              patientId={id}
              facilityName={facilityName}
              access={access}
              requestAction={requestPatientConsent}
              breakGlassAction={triggerBreakGlass}
            />
            <PrintButton label="Print summary" />
            <a
              href={`/api/patients/${id}/export`}
              className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-line-strong bg-sunken px-3.5 py-2 text-xs font-medium text-ink-2 transition-colors duration-150 hover:border-accent-ink/50 hover:bg-hover hover:text-ink"
            >
              Download record
            </a>
          </div>
        </div>

        {activeAllergies.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-3.5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-danger">
              Allergy alert
            </span>
            {activeAllergies.slice(0, 6).map((a, idx) => (
              <span
                key={idx}
                className="rounded-full border border-danger/35 bg-danger-surface px-2.5 py-0.5 text-xs font-medium text-danger"
              >
                {String(a.code_display ?? a.display ?? "Recorded allergy")}
              </span>
            ))}
            {activeAllergies.length > 6 && (
              <span className="text-xs font-medium text-danger">
                +{activeAllergies.length - 6} more
              </span>
            )}
          </div>
        )}

        <p className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-line pt-3.5 text-xs text-ink-3">
          <span>
            consent posture:{" "}
            <b className="font-semibold text-ink">
              {String(access.posture ?? "—")}
            </b>
          </span>
          <span aria-hidden="true" className="text-ink-4">
            ·
          </span>
          <span>
            encounters{" "}
            <span
              className={
                access.consent_encounters ? "text-success" : "text-ink-4"
              }
            >
              {access.consent_encounters ? "granted" : "not granted"}
            </span>
          </span>
          <span aria-hidden="true" className="text-ink-4">
            ·
          </span>
          <span>
            labs{" "}
            <span className={access.consent_labs ? "text-success" : "text-ink-4"}>
              {access.consent_labs ? "granted" : "not granted"}
            </span>
          </span>
          <span aria-hidden="true" className="text-ink-4">
            ·
          </span>
          <span>
            prescriptions{" "}
            <span
              className={
                access.consent_prescriptions ? "text-success" : "text-ink-4"
              }
            >
              {access.consent_prescriptions ? "granted" : "not granted"}
            </span>
          </span>
        </p>
      </header>

      <VitalsTrendStrip observations={vitalObservations} />

      {/* Main 2-column EHR split */}
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        {/* Left Column: Active Encounter Documentation, Orders, Prescriptions, Sign-off */}
        <div className="space-y-6">
          {/* Encounter Documentation Card */}
          <section className="overflow-hidden rounded-[var(--radius-md)] border border-line bg-raised shadow-[var(--lift-sm)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-band/60 px-5 py-3.5">
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">
                {draft ? "Continue open visit" : "New encounter"}
              </h2>
              {draft && (
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wide text-accent-ink">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-accent-ink"
                  />
                  In progress
                </span>
              )}
            </div>

            <form
              key={draft?.updated_at ?? "new"}
              action={saveEncounter}
              className="grid gap-3.5 p-5"
            >
              <input type="hidden" name="patientId" value={id} />
              {/* The open draft, if there is one. Without this the form minted a NEW encounter on every
                  save — which is why a patient's history filled with empty in-progress visits. */}
              <input type="hidden" name="encounterId" value={draft?.id ?? ""} />
              {/* The version this page read. If a colleague saves first, the server refuses rather than
                  letting this form quietly replace their note (G-65). */}
              <input
                type="hidden"
                name="expectedUpdatedAt"
                value={draft?.updated_at ?? ""}
              />
              <div>
                <input
                  id="encounter-reason"
                  name="reason"
                  defaultValue={draft?.reason ?? ""}
                  placeholder="Reason for visit"
                  className={INPUT_CLASS}
                />
              </div>
              <SoapQuickFill
                reasonId="encounter-reason"
                noteId="encounter-note"
                assessmentId="encounter-assessment"
              />
              <div>
                <textarea
                  id="encounter-note"
                  name="note"
                  rows={5}
                  defaultValue={draft?.note ?? ""}
                  placeholder="Clinical note"
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <textarea
                  id="encounter-assessment"
                  name="assessment"
                  rows={3}
                  defaultValue={draft?.assessment ?? ""}
                  placeholder="Assessment"
                  className={INPUT_CLASS}
                />
              </div>
              <div className="pt-1">
                <SubmitButton className="w-fit rounded-[var(--radius-sm)] bg-accent px-4 py-2 text-sm font-semibold text-on-brand transition-colors duration-150 hover:bg-accent-hover">
                  Save encounter
                </SubmitButton>
              </div>
            </form>
          </section>

          {draft && items.length > 0 && (
            <section className="overflow-hidden rounded-[var(--radius-md)] border border-line bg-raised shadow-[var(--lift-sm)]">
              <div className="border-b border-line bg-band/60 px-5 py-3.5">
                <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">
                  This encounter · {items.length}
                </h2>
              </div>
              <ul className="divide-y divide-line">
                {items.map((it, i) => (
                  <li
                    key={i}
                    className="flex flex-wrap items-center gap-3 px-5 py-3 text-sm"
                  >
                    <span className="rounded-[var(--radius-sm)] border border-line bg-sunken px-2 py-0.5 font-mono text-[11px] uppercase tracking-wide text-ink-3">
                      {it.entry_type?.replace("_", " ")}
                    </span>
                    <span className="font-medium text-ink-2">{it.title}</span>
                    <span className="ml-auto font-mono text-[11px] uppercase text-ink-4">
                      {it.status}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {draft && (
            <>
              {/* Record Vitals Card */}
              <form
                action={recordVitals}
                className="overflow-hidden rounded-[var(--radius-md)] border border-line bg-raised shadow-[var(--lift-sm)]"
              >
                <div className="border-b border-line bg-band/60 px-5 py-3.5">
                  <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">
                    Record vitals
                  </h2>
                </div>
                <input type="hidden" name="patientId" value={id} />
                <input type="hidden" name="encounterId" value={draft.id} />
                <div className="grid gap-3.5 p-5">
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                    <div>
                      <label
                        htmlFor="vital-systolic-bp"
                        className="mb-1 block text-xs font-medium text-ink-3"
                      >
                        Systolic BP (mmHg)
                      </label>
                      <input
                        id="vital-systolic-bp"
                        name="systolicBp"
                        type="number"
                        step="1"
                        min="1"
                        placeholder="120"
                        className={`${INPUT_CLASS} tabular-nums`}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="vital-diastolic-bp"
                        className="mb-1 block text-xs font-medium text-ink-3"
                      >
                        Diastolic BP (mmHg)
                      </label>
                      <input
                        id="vital-diastolic-bp"
                        name="diastolicBp"
                        type="number"
                        step="1"
                        min="1"
                        placeholder="80"
                        className={`${INPUT_CLASS} tabular-nums`}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="vital-pulse"
                        className="mb-1 block text-xs font-medium text-ink-3"
                      >
                        Pulse (beats/min)
                      </label>
                      <input
                        id="vital-pulse"
                        name="pulse"
                        type="number"
                        step="1"
                        min="1"
                        placeholder="72"
                        className={`${INPUT_CLASS} tabular-nums`}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="vital-temp"
                        className="mb-1 block text-xs font-medium text-ink-3"
                      >
                        Temp (°C)
                      </label>
                      <input
                        id="vital-temp"
                        name="temp"
                        type="number"
                        step="0.1"
                        min="25"
                        placeholder="37.0"
                        className={`${INPUT_CLASS} tabular-nums`}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="vital-weight"
                        className="mb-1 block text-xs font-medium text-ink-3"
                      >
                        Weight (kg)
                      </label>
                      <input
                        id="vital-weight"
                        name="weight"
                        type="number"
                        step="0.1"
                        min="0.5"
                        placeholder="70.0"
                        className={`${INPUT_CLASS} tabular-nums`}
                      />
                    </div>
                  </div>
                  <div className="pt-1">
                    <SubmitButton className="w-fit rounded-[var(--radius-sm)] bg-accent px-4 py-2 text-sm font-semibold text-on-brand transition-colors duration-150 hover:bg-accent-hover">
                      Record vitals
                    </SubmitButton>
                  </div>
                </div>
              </form>

              {/* Record Diagnosis (ICD-10) Card */}
              <form
                action={addDiagnosis}
                className="overflow-hidden rounded-[var(--radius-md)] border border-line bg-raised shadow-[var(--lift-sm)]"
              >
                <div className="border-b border-line bg-band/60 px-5 py-3.5">
                  <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">
                    Record diagnosis (ICD-10)
                  </h2>
                </div>
                <input type="hidden" name="patientId" value={id} />
                <input type="hidden" name="encounterId" value={draft.id} />
                <div className="grid gap-3.5 p-5">
                  <div>
                    <label
                      htmlFor="icd10-diagnosis"
                      className="mb-1 block text-xs font-medium text-ink-3"
                    >
                      ICD-10 diagnosis
                    </label>
                    <select
                      id="icd10-diagnosis"
                      name="diagnosis"
                      className={INPUT_CLASS}
                    >
                      {COMMON_ICD10_DIAGNOSES.map(([code, display]) => (
                        <option key={code} value={`${code}|${display}`}>
                          {code} — {display}
                        </option>
                      ))}
                    </select>
                  </div>
                  <input
                    name="note"
                    aria-label="Diagnosis note"
                    placeholder="Diagnosis note (optional)"
                    className={INPUT_CLASS}
                  />
                  <div className="pt-1">
                    <SubmitButton className="w-fit rounded-[var(--radius-sm)] bg-accent px-4 py-2 text-sm font-semibold text-on-brand transition-colors duration-150 hover:bg-accent-hover">
                      Add diagnosis
                    </SubmitButton>
                  </div>
                </div>
              </form>

              {/* Order a Test Card */}
              <form
                action={createOrder}
                className="overflow-hidden rounded-[var(--radius-md)] border border-line bg-raised shadow-[var(--lift-sm)]"
              >
                <div className="border-b border-line bg-band/60 px-5 py-3.5">
                  <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">
                    Order a test
                  </h2>
                </div>
                <input type="hidden" name="patientId" value={id} />
                <input type="hidden" name="encounterId" value={draft.id} />
                <input type="hidden" name="system" value="http://loinc.org" />
                <div className="grid gap-3.5 p-5">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <select
                      name="code"
                      aria-label="Diagnosis code"
                      className={INPUT_CLASS}
                    >
                      {[
                        ["58410-2", "CBC panel"],
                        ["4548-4", "HbA1c"],
                        ["2345-7", "Glucose"],
                        ["2160-0", "Creatinine"],
                      ].map(([c, d]) => (
                        <option key={c} value={c}>
                          {d} ({c})
                        </option>
                      ))}
                    </select>
                    <input
                      name="display"
                      required
                      placeholder="Test name"
                      defaultValue="CBC panel"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <input
                    name="reason"
                    placeholder="Clinical reason"
                    className={INPUT_CLASS}
                  />
                  <div>
                    <label
                      htmlFor="target-lab"
                      className="mb-1 block text-xs font-medium text-ink-3"
                    >
                      Target lab
                    </label>
                    <select
                      id="target-lab"
                      name="targetLabId"
                      defaultValue=""
                      className={INPUT_CLASS}
                    >
                      <option value="">All labs (global)</option>
                      {labFacilities.map((f) => (
                        <option key={f.id} value={f.id}>
                          {f.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="pt-1">
                    <SubmitButton className="w-fit rounded-[var(--radius-sm)] bg-accent px-4 py-2 text-sm font-semibold text-on-brand transition-colors duration-150 hover:bg-accent-hover">
                      Send to lab
                    </SubmitButton>
                  </div>
                </div>
              </form>

              {/* Prescribe Medication Card */}
              <form
                action={prescribe}
                className="overflow-hidden rounded-[var(--radius-md)] border border-line bg-raised shadow-[var(--lift-sm)]"
              >
                <div className="border-b border-line bg-band/60 px-5 py-3.5">
                  <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">
                    Prescribe
                  </h2>
                </div>
                <input type="hidden" name="patientId" value={id} />
                <input type="hidden" name="encounterId" value={draft.id} />
                <div className="grid gap-3.5 p-5">
                  <select
                    id="prescribe-medication"
                    name="medication"
                    aria-label="Medication"
                    className={INPUT_CLASS}
                  >
                    {meds.map((m) => (
                      <option key={m.code} value={`${m.code}|${m.display}`}>
                        {m.display}
                      </option>
                    ))}
                  </select>
                  <PrescriptionSafetyPreview
                    allergies={allergyNames}
                    currentMedications={activeMedicationNames}
                    selectId="prescribe-medication"
                    overrideCheckboxId="prescribe-allergy-override"
                  />
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    <select
                      name="frequency"
                      aria-label="Frequency"
                      className={INPUT_CLASS}
                    >
                      {["OD", "BD", "TDS", "QID"].map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                    <input
                      name="durationDays"
                      aria-label="Duration (days)"
                      type="number"
                      min="1"
                      defaultValue="7"
                      className={`${INPUT_CLASS} tabular-nums`}
                    />
                    <input
                      name="dispenseQuantity"
                      aria-label="Dispense quantity"
                      type="number"
                      min="1"
                      defaultValue="14"
                      className={`${INPUT_CLASS} tabular-nums`}
                    />
                    <select
                      name="doseUnit"
                      aria-label="Dose unit"
                      defaultValue="tablet"
                      className={INPUT_CLASS}
                    >
                      {[
                        "tablet",
                        "capsule",
                        "ml",
                        "mg",
                        "mcg",
                        "vial",
                        "puff",
                        "drop",
                        "unit",
                      ].map((u) => (
                        <option key={u} value={u}>
                          {u}
                        </option>
                      ))}
                    </select>
                  </div>
                  <input
                    name="instructions"
                    placeholder="Instructions (after meals…)"
                    className={INPUT_CLASS}
                  />
                  <div>
                    <label
                      htmlFor="target-pharmacy"
                      className="mb-1 block text-xs font-medium text-ink-3"
                    >
                      Target pharmacy
                    </label>
                    <select
                      id="target-pharmacy"
                      name="targetPharmacyId"
                      defaultValue=""
                      className={INPUT_CLASS}
                    >
                      <option value="">All pharmacies (global)</option>
                      {pharmacyFacilities.map((f) => (
                        <option key={f.id} value={f.id}>
                          {f.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="rounded-[var(--radius-sm)] border border-warn/30 bg-warn-surface/35 p-3">
                    <label className="flex items-center gap-2 text-xs font-medium text-warn">
                      <input
                        id="prescribe-allergy-override"
                        type="checkbox"
                        name="allergyOverride"
                        className="accent-accent"
                      />
                      override allergy block
                    </label>
                    <input
                      name="allergyOverrideReason"
                      placeholder="Override reason"
                      className={`mt-2.5 ${INPUT_CLASS}`}
                    />
                  </div>
                  <div className="pt-1">
                    <SubmitButton className="w-fit rounded-[var(--radius-sm)] bg-accent px-4 py-2 text-sm font-semibold text-on-brand transition-colors duration-150 hover:bg-accent-hover">
                      Prescribe
                    </SubmitButton>
                  </div>
                </div>
              </form>

              {/* Sign & Close Encounter Card */}
              {/* The action existed with no control on any screen, so a visit could never be closed: every
                  patient accumulated open in-progress encounters. Signing is what makes a note final. */}
              <section className="overflow-hidden rounded-[var(--radius-md)] border border-line bg-raised shadow-[var(--lift-sm)]">
                <div className="border-b border-line bg-band/60 px-5 py-3.5">
                  <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">
                    Sign &amp; close encounter
                  </h2>
                </div>
                <form action={finalizeEncounter} className="p-5">
                  <input type="hidden" name="patientId" value={id} />
                  <input type="hidden" name="encounterId" value={draft.id} />
                  <p className="mb-4 text-xs leading-relaxed text-ink-3">
                    Signing closes this visit. The note stays readable and can only be changed by an
                    addendum — it cannot be edited after signing.
                  </p>
                  <SubmitButton className="rounded-[var(--radius-sm)] border border-line-strong bg-sunken px-4 py-2 text-sm font-medium text-ink transition-colors duration-150 hover:border-accent-ink/50 hover:bg-hover">
                    Sign and close encounter
                  </SubmitButton>
                </form>
              </section>
            </>
          )}
        </div>

        {/* Right Column: Clinical Summary Rail */}
        <aside className="space-y-4">
          <Panel
            title="Active problems"
            rows={s.active_problems}
            nameKey="code_display"
          />
          <Panel
            title="Allergies"
            rows={s.allergies}
            nameKey="code_display"
            tone="danger"
          />
          <Panel
            title="Current medications"
            rows={s.current_medications}
            nameKey="code_display"
          />
          <Panel
            title="Recent results"
            rows={s.recent_results}
            nameKey="code_display"
          />

          <section className="overflow-hidden rounded-[var(--radius-md)] border border-line bg-raised shadow-[var(--lift-sm)]">
            <div className="flex items-center justify-between border-b border-line bg-band/60 px-4 py-3">
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">
                Specialist referrals · {patientReferrals.length}
              </h2>
              <Link
                href="/worklist"
                className="text-[11px] font-medium text-accent-ink underline-offset-2 hover:underline"
              >
                Worklist →
              </Link>
            </div>
            <ul className="divide-y divide-line">
              {patientReferrals.slice(0, 6).map((ref) => (
                <li key={ref.id} className="space-y-1.5 px-4 py-3 text-sm">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-ink">
                      {ref.target_specialty}
                    </span>
                    <span
                      className={`rounded-[var(--radius-sm)] border px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                        ref.priority === "stat"
                          ? "border-danger/40 bg-danger-surface text-danger"
                          : ref.priority === "urgent"
                            ? "border-warn/40 bg-warn-surface text-warn"
                            : "border-line-strong bg-sunken text-ink-3"
                      }`}
                    >
                      {ref.priority}
                    </span>
                    <span className="ml-auto">
                      <StatusBadge status={ref.status} />
                    </span>
                  </div>
                  <p className="line-clamp-2 text-xs leading-relaxed text-ink-3">
                    {ref.reason_text}
                  </p>
                </li>
              ))}
              {patientReferrals.length === 0 && (
                <li className="px-4 py-3 text-xs text-ink-4">
                  No specialist referrals recorded.
                </li>
              )}
            </ul>
          </section>

          <section className="overflow-hidden rounded-[var(--radius-md)] border border-line bg-raised shadow-[var(--lift-sm)]">
            <div className="border-b border-line bg-band/60 px-4 py-3">
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">
                Encounter history · {visits.length}
              </h2>
            </div>
            <ul className="divide-y divide-line">
              {visits.slice(0, 8).map((v) => (
                <li key={v.id} className="px-4 py-3 text-sm">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-[var(--radius-sm)] border border-line bg-sunken px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-ink-3">
                      {v.status}
                    </span>
                    <Link
                      href={`/visits/${v.id}`}
                      className="font-medium text-accent-ink underline-offset-4 hover:underline"
                    >
                      {v.reason ?? "View visit"}
                    </Link>
                    <span className="ml-auto font-mono text-[11px] tabular-nums text-ink-4">
                      {v.period_start?.slice(0, 16).replace("T", " ")}
                    </span>
                  </div>
                  {v.note && (
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-3">
                      {v.note}
                    </p>
                  )}
                </li>
              ))}
              {visits.length === 0 && (
                <li className="px-4 py-4 text-xs text-ink-4">
                  No encounters yet.
                </li>
              )}
            </ul>
          </section>
        </aside>
      </div>

      {/* Prescription Refill Requests */}
      {activeFacility?.organization_id && (
        <div className="mt-6">
          <RefillRequestsPanel
            facilityId={activeFacility.organization_id}
            refills={patientRefills}
            canReview={canReviewRefills}
            onReviewAction={reviewPrescriptionRefill}
          />
        </div>
      )}

      {/* Chronic Care Plans */}
      <div className="mt-6">
        <CarePlansPanel plans={carePlans} updateCarePlanAction={updateCarePlan} />
      </div>

      {/* Immunizations & Patient Care Messaging */}
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-2">
        <ImmunizationsPanel immunizations={immunizations} />
        {activeFacility?.organization_id && (
          <CareMessagesThread
            messages={careMessages}
            viewerKind="staff"
            facilityName={facilityName}
            sendMessageAction={sendCareMessage.bind(null, id)}
            markReadAction={markCareMessagesRead.bind(null, id)}
          />
        )}
      </div>

      {/* Digital Medical Certificates */}
      <div className="mt-6">
        <CertificatesPanel
          certificates={certificates}
          revokeCertificateAction={revokeMedicalCertificate}
        />
      </div>

      {/* Longitudinal Clinical Timeline */}
      <SectionCard
        title="Longitudinal clinical timeline"
        titleId="longitudinal-timeline-heading"
        description="Reverse-chronological feed of encounters, vitals, lab results, prescriptions, and active consent posture."
        className="mt-6"
      >
        <PatientTimeline events={timelineEvents} />
      </SectionCard>
    </div>
  );
}

function Panel({
  title,
  rows,
  nameKey,
  tone = "default",
}: {
  title: string;
  rows?: Record<string, unknown>[];
  nameKey: string;
  tone?: "default" | "danger";
}) {
  const visible = (rows ?? []).filter((r) => r.status !== "entered-in-error");
  const isDangerAlert = tone === "danger" && visible.length > 0;

  return (
    <section
      className={`overflow-hidden rounded-[var(--radius-md)] border bg-raised shadow-[var(--lift-sm)] ${
        isDangerAlert ? "border-danger/35" : "border-line"
      }`}
    >
      <div
        className={`flex items-center justify-between border-b px-4 py-3 ${
          isDangerAlert
            ? "border-danger/25 bg-danger-surface/40"
            : "border-line bg-band/60"
        }`}
      >
        <h2
          className={`font-mono text-[11px] font-semibold uppercase tracking-[0.14em] ${
            isDangerAlert ? "text-danger" : "text-ink-3"
          }`}
        >
          {title} · {visible.length}
        </h2>
      </div>
      <ul className="divide-y divide-line/60 px-4 py-1 text-sm text-ink-2">
        {visible.slice(0, 8).map((r, i) => {
          const isProvisional =
            r.is_provisional === true ||
            r.is_provisional === "true" ||
            r.status === "preliminary";
          return (
            <li key={i} className="flex flex-wrap items-baseline gap-2 py-2">
              <span className="text-sm text-ink">
                {String(
                  r[nameKey] ??
                    r.code_display ??
                    r.medication_code_display ??
                    r.display ??
                    "—",
                )}
              </span>
              {/* A result without its number is a filename. The flag is the database's own
                  interpretation, computed on write against the reference range. */}
              {(r.value_quantity != null || Boolean(r.value_string)) && (
                <span className="ml-auto font-mono text-xs tabular-nums text-ink-3">
                  {String(r.value_quantity ?? r.value_string)}
                  {r.value_unit ? ` ${String(r.value_unit)}` : ""}
                </span>
              )}
              {Boolean(r.interpretation) && (
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                    ["L", "H", "LL", "HH", "A"].includes(String(r.interpretation))
                      ? "bg-danger-surface text-danger"
                      : "text-ink-4"
                  }`}
                >
                  {String(r.interpretation)}
                </span>
              )}
              {isProvisional && (
                <span className="rounded border border-warn/40 bg-warn-surface px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-warn">
                  PROVISIONAL
                </span>
              )}
            </li>
          );
        })}
        {/* Never truncate silently: a list that hides four medications reads as a complete list. */}
        {visible.length > 8 && (
          <li className="py-2 text-xs text-ink-4">
            and {visible.length - 8} more
          </li>
        )}
        {visible.length === 0 && (
          <li className="py-3 text-xs text-ink-4">None.</li>
        )}
      </ul>
    </section>
  );
}
```

## `src/components/patient-timeline.tsx`
```tsx
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  FlaskConical,
  Pill,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { StatusBadge } from "@/components/ui/status-badge";

export type TimelineCategory =
  | "encounter"
  | "vital"
  | "lab"
  | "rx"
  | "consent";

export type TimelineEvent = {
  id: string;
  category: TimelineCategory;
  title: string;
  detail: string;
  status: string;
  timestamp: string;
  href?: string;
};

type FilterKey = "all" | TimelineCategory;

const FILTERS: readonly { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "encounter", label: "Encounters" },
  { key: "vital", label: "Vitals" },
  { key: "lab", label: "Labs" },
  { key: "rx", label: "Rx" },
  { key: "consent", label: "Consent" },
];

const CATEGORY_META: Record<
  TimelineCategory,
  {
    label: string;
    nodeClass: string;
    Icon: typeof Stethoscope;
  }
> = {
  encounter: {
    label: "Encounter",
    nodeClass: "border-accent-ink/35 bg-accent-surface text-accent-ink",
    Icon: Stethoscope,
  },
  vital: {
    label: "Vital",
    nodeClass: "border-tide/35 bg-sunken text-tide",
    Icon: Activity,
  },
  lab: {
    label: "Lab",
    nodeClass: "border-warn/35 bg-warn-surface text-warn",
    Icon: FlaskConical,
  },
  rx: {
    label: "Rx",
    nodeClass: "border-success/35 bg-success-surface text-success",
    Icon: Pill,
  },
  consent: {
    label: "Consent",
    nodeClass: "border-line-strong bg-band text-ink-2",
    Icon: ShieldCheck,
  },
};

function formatTimelineTimestamp(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "Current posture";
  const normalized = trimmed.replace("T", " ");
  if (/^\d{4}-\d{2}-\d{2}/.test(normalized)) {
    return normalized.length >= 16 ? normalized.slice(0, 16) : normalized;
  }
  return trimmed;
}

export function PatientTimeline({ events }: { events: TimelineEvent[] }) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  const counts = useMemo(() => {
    const map: Record<FilterKey, number> = {
      all: events.length,
      encounter: 0,
      vital: 0,
      lab: 0,
      rx: 0,
      consent: 0,
    };
    for (const event of events) {
      map[event.category] += 1;
    }
    return map;
  }, [events]);

  const filtered = useMemo(() => {
    if (activeFilter === "all") return events;
    return events.filter((event) => event.category === activeFilter);
  }, [events, activeFilter]);

  return (
    <div className="space-y-5">
      {/* Filter pill bar */}
      <div
        role="group"
        aria-label="Filter timeline by category"
        className="flex flex-wrap items-center gap-2"
      >
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter.key;
          const count = counts[filter.key];
          return (
            <button
              key={filter.key}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveFilter(filter.key)}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                isActive
                  ? "border-transparent bg-accent text-accent-fg shadow-[var(--lift-sm)]"
                  : "border-line bg-raised text-ink-2 hover:border-line-strong hover:bg-hover hover:text-ink"
              }`}
            >
              <span>{filter.label}</span>
              <span
                aria-hidden="true"
                className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums leading-none ${
                  isActive
                    ? "border border-accent-fg/35 text-accent-fg"
                    : "bg-sunken text-ink-3"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Empty filter state */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-start justify-between gap-3 rounded-[var(--radius-md)] border border-dashed border-line-strong bg-sunken/60 px-5 py-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-ink">
              No{" "}
              {activeFilter === "all"
                ? "timeline entries"
                : `${FILTERS.find((f) => f.key === activeFilter)?.label.toLowerCase()} entries`}{" "}
              recorded
            </p>
            <p className="mt-1 text-xs text-ink-3">
              {activeFilter === "all"
                ? "Clinical encounters, vitals, lab results, prescriptions, and consent updates will appear here in chronological order."
                : "There are no visible items in this category under your current access scope."}
            </p>
          </div>
          {activeFilter !== "all" && events.length > 0 && (
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className="shrink-0 rounded-[var(--radius-sm)] border border-line-strong bg-raised px-3 py-1.5 text-xs font-medium text-ink transition-colors duration-150 hover:bg-hover"
            >
              Show all events
            </button>
          )}
        </div>
      ) : (
        /* Reverse-chronological timeline rail */
        <ol className="relative space-y-4 before:pointer-events-none before:absolute before:top-4 before:bottom-4 before:left-[15px] before:w-px before:bg-line">
          {filtered.map((event) => {
            const meta = CATEGORY_META[event.category];
            const Icon = meta.Icon;
            return (
              <li key={event.id} className="relative pl-10">
                <span
                  aria-hidden="true"
                  className={`absolute top-1 left-0 flex h-8 w-8 items-center justify-center rounded-full border shadow-[var(--lift-sm)] ${meta.nodeClass}`}
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>

                <div className="rounded-[var(--radius-md)] border border-line bg-sunken/45 px-4 py-3 transition-colors duration-150 hover:border-line-strong hover:bg-hover/40">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-3">
                          {meta.label}
                        </span>
                        <StatusBadge status={event.status} />
                      </div>
                      <p className="mt-1 text-sm font-medium text-ink">
                        {event.href ? (
                          <Link
                            href={event.href}
                            className="text-accent-ink underline-offset-4 hover:underline"
                          >
                            {event.title}
                          </Link>
                        ) : (
                          event.title
                        )}
                      </p>
                    </div>
                    <time
                      dateTime={event.timestamp || undefined}
                      className="shrink-0 font-mono text-[11px] tabular-nums text-ink-3"
                    >
                      {formatTimelineTimestamp(event.timestamp)}
                    </time>
                  </div>

                  {event.detail && (
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-2">
                      {event.detail}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
```

## `src/components/consent-breakglass-modal.tsx`
```tsx
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useTransition,
} from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, ShieldAlert, ShieldCheck, X } from "lucide-react";
import { PasswordInput } from "@/components/ui/password-input";
import { SubmitButton } from "@/components/ui/submit-button";

export type BreakGlassActionResult = { ok: boolean; error?: string };

export type ConsentBreakGlassModalProps = {
  patientId: string;
  facilityName: string;
  access: Record<string, unknown>;
  isLocked?: boolean;
  requestAction: (formData: FormData) => Promise<void>;
  breakGlassAction: (formData: FormData) => Promise<BreakGlassActionResult>;
};

type ActiveTab = "consent" | "breakglass";

const INPUT_CLASS =
  "w-full rounded-[var(--radius-sm)] border border-line-strong bg-sunken px-3 py-2 text-sm text-ink placeholder:text-ink-4 outline-none transition-colors duration-150 focus:border-accent-ink";

function resolveAccessBasis(
  access: Record<string, unknown>,
  isLocked: boolean,
): string {
  if (isLocked) return "No active access";
  if (access.consent_whole) return "Whole-record consent";
  if (access.open_widened) return "Open sharing posture";
  if (
    access.consent_encounters ||
    access.consent_labs ||
    access.consent_prescriptions
  ) {
    return "Category consent";
  }
  return "Active treatment";
}

function ScopeCell({
  label,
  value,
  granted,
}: {
  label: string;
  value: string;
  granted?: boolean;
}) {
  return (
    <div className="rounded-[var(--radius-sm)] border border-line bg-sunken/70 px-3 py-2">
      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-3">
        {label}
      </p>
      <p
        className={`mt-0.5 text-xs font-semibold ${
          granted === true
            ? "text-success"
            : granted === false
              ? "text-ink-3"
              : "text-ink"
        }`}
      >
        {value}
      </p>
    </div>
  );
}

export function ConsentBreakGlassModal({
  patientId,
  facilityName,
  access,
  isLocked = false,
  requestAction,
  breakGlassAction,
}: ConsentBreakGlassModalProps) {
  const router = useRouter();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<ActiveTab>(isLocked ? "breakglass" : "consent");
  const [granteeType, setGranteeType] = useState<"facility" | "practitioner">(
    "facility",
  );
  const [scope, setScope] = useState<"whole" | "category">("whole");
  const [category, setCategory] = useState<
    "encounters" | "labs" | "prescriptions"
  >("encounters");
  const [reasonCode, setReasonCode] = useState<
    | "emergency_treatment"
    | "patient_incapacitated"
    | "imminent_harm"
    | "care_continuity"
    | "other"
  >("emergency_treatment");
  const [reason, setReason] = useState("");
  const [breakGlassError, setBreakGlassError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const closeModal = useCallback(() => {
    setOpen(false);
    setBreakGlassError(null);
    triggerRef.current?.focus();
  }, []);

  const handleBreakGlassSubmit = useCallback(
    (formData: FormData) => {
      setBreakGlassError(null);
      startTransition(async () => {
        const result = await breakGlassAction(formData);
        if (!result.ok) {
          setBreakGlassError(
            result.error ??
              "Emergency access could not be granted. Please verify your justification and password.",
          );
          return;
        }
        setOpen(false);
        setBreakGlassError(null);
        router.refresh();
      });
    },
    [breakGlassAction, router],
  );

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, closeModal]);

  const postureLabel = String(
    access.posture ?? (isLocked ? "restricted" : "—"),
  );
  const encountersGranted = Boolean(access.consent_encounters);
  const labsGranted = Boolean(access.consent_labs);
  const rxGranted = Boolean(access.consent_prescriptions);
  const accessBasis = resolveAccessBasis(access, isLocked);
  const trimmedReasonLen = reason.trim().length;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          setTab(isLocked ? "breakglass" : "consent");
          setOpen(true);
        }}
        aria-haspopup="dialog"
        aria-expanded={open}
        className={
          isLocked
            ? "inline-flex items-center gap-2 rounded-[var(--radius-sm)] bg-accent px-4 py-2 text-sm font-semibold text-accent-fg shadow-[var(--lift-sm)] transition-colors duration-150 hover:bg-accent-hover"
            : "inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-line-strong bg-sunken px-3.5 py-2 text-xs font-medium text-ink-2 transition-colors duration-150 hover:border-accent-ink/50 hover:bg-hover hover:text-ink"
        }
      >
        <ShieldCheck
          className={`h-3.5 w-3.5 shrink-0 ${isLocked ? "" : "text-accent-ink"}`}
          aria-hidden="true"
        />
        {isLocked ? "Request Access / Break-Glass" : "Consent & Access"}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-sunken/75 px-4 py-[8vh] backdrop-blur-xs"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeModal();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Consent and break-glass access"
            className="w-full max-w-xl overflow-hidden rounded-[var(--radius-lg)] border border-line-strong bg-raised shadow-[var(--lift-md)]"
          >
            {/* Modal header */}
            <div className="flex items-center justify-between gap-3 border-b border-line bg-band/60 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <ShieldCheck
                  className="h-4 w-4 shrink-0 text-accent-ink"
                  aria-hidden="true"
                />
                <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-2">
                  Consent &amp; Break-Glass Access
                </h2>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close consent and break-glass dialog"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-sm)] text-ink-3 transition-colors duration-150 hover:bg-hover hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-5 p-5">
              {/* Active Consent Posture & Scopes Grid */}
              <div>
                <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">
                  Active consent posture &amp; scopes
                </p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  <ScopeCell label="Posture" value={postureLabel} />
                  <ScopeCell
                    label="Encounters"
                    value={encountersGranted ? "Granted" : "Not granted"}
                    granted={encountersGranted}
                  />
                  <ScopeCell
                    label="Labs"
                    value={labsGranted ? "Granted" : "Not granted"}
                    granted={labsGranted}
                  />
                  <ScopeCell
                    label="Prescriptions"
                    value={rxGranted ? "Granted" : "Not granted"}
                    granted={rxGranted}
                  />
                  <div className="col-span-2 sm:col-span-2">
                    <ScopeCell label="Access basis" value={accessBasis} />
                  </div>
                </div>
              </div>

              {/* 2-tab switcher */}
              <div
                role="tablist"
                aria-label="Access action mode"
                className="grid grid-cols-2 gap-2 rounded-[var(--radius-md)] border border-line bg-sunken p-1"
              >
                <button
                  id="tab-request-consent"
                  type="button"
                  role="tab"
                  aria-selected={tab === "consent"}
                  aria-controls="panel-request-consent"
                  onClick={() => setTab("consent")}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-[var(--radius-sm)] px-3 py-2 text-xs font-semibold transition-colors duration-150 ${
                    tab === "consent"
                      ? "bg-accent text-accent-fg shadow-[var(--lift-sm)]"
                      : "text-ink-2 hover:bg-hover hover:text-ink"
                  }`}
                >
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Request Consent
                </button>
                <button
                  id="tab-break-glass"
                  type="button"
                  role="tab"
                  aria-selected={tab === "breakglass"}
                  aria-controls="panel-break-glass"
                  onClick={() => setTab("breakglass")}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-[var(--radius-sm)] border px-3 py-2 text-xs font-semibold transition-colors duration-150 ${
                    tab === "breakglass"
                      ? "border-danger/50 bg-danger-surface text-danger shadow-[var(--lift-sm)]"
                      : "border-transparent text-ink-2 hover:bg-hover hover:text-ink"
                  }`}
                >
                  <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                  Emergency Break-Glass
                </button>
              </div>

              {/* Tab Panel 1: Request Consent */}
              {tab === "consent" && (
                <form
                  id="panel-request-consent"
                  role="tabpanel"
                  aria-labelledby="tab-request-consent"
                  action={requestAction}
                  className="space-y-4"
                >
                  <input type="hidden" name="patientId" value={patientId} />

                  <fieldset className="space-y-2">
                    <legend className="text-xs font-semibold text-ink-2">
                      Grantee
                    </legend>
                    <div className="grid gap-2 sm:grid-cols-2">
                      <label
                        className={`flex cursor-pointer items-start gap-2.5 rounded-[var(--radius-sm)] border p-3 transition-colors duration-150 ${
                          granteeType === "facility"
                            ? "border-accent-ink/55 bg-accent-surface/50"
                            : "border-line bg-sunken/60 hover:border-line-strong"
                        }`}
                      >
                        <input
                          type="radio"
                          name="granteeType"
                          value="facility"
                          checked={granteeType === "facility"}
                          onChange={() => setGranteeType("facility")}
                          className="mt-0.5 accent-accent"
                        />
                        <span className="min-w-0">
                          <span className="block text-xs font-semibold text-ink">
                            Facility
                          </span>
                          <span className="block truncate text-[11px] text-ink-3">
                            {facilityName}
                          </span>
                        </span>
                      </label>

                      <label
                        className={`flex cursor-pointer items-start gap-2.5 rounded-[var(--radius-sm)] border p-3 transition-colors duration-150 ${
                          granteeType === "practitioner"
                            ? "border-accent-ink/55 bg-accent-surface/50"
                            : "border-line bg-sunken/60 hover:border-line-strong"
                        }`}
                      >
                        <input
                          type="radio"
                          name="granteeType"
                          value="practitioner"
                          checked={granteeType === "practitioner"}
                          onChange={() => setGranteeType("practitioner")}
                          className="mt-0.5 accent-accent"
                        />
                        <span className="min-w-0">
                          <span className="block text-xs font-semibold text-ink">
                            Current practitioner
                          </span>
                          <span className="block text-[11px] text-ink-3">
                            Your signed-in account
                          </span>
                        </span>
                      </label>
                    </div>
                  </fieldset>

                  <fieldset className="space-y-2">
                    <legend className="text-xs font-semibold text-ink-2">
                      Requested scope
                    </legend>
                    <div className="grid gap-2 sm:grid-cols-2">
                      <label
                        className={`flex cursor-pointer items-start gap-2.5 rounded-[var(--radius-sm)] border p-3 transition-colors duration-150 ${
                          scope === "whole"
                            ? "border-accent-ink/55 bg-accent-surface/50"
                            : "border-line bg-sunken/60 hover:border-line-strong"
                        }`}
                      >
                        <input
                          type="radio"
                          name="scope"
                          value="whole"
                          checked={scope === "whole"}
                          onChange={() => setScope("whole")}
                          className="mt-0.5 accent-accent"
                        />
                        <span>
                          <span className="block text-xs font-semibold text-ink">
                            Whole record
                          </span>
                          <span className="block text-[11px] text-ink-3">
                            Encounters, labs, and prescriptions
                          </span>
                        </span>
                      </label>

                      <label
                        className={`flex cursor-pointer items-start gap-2.5 rounded-[var(--radius-sm)] border p-3 transition-colors duration-150 ${
                          scope === "category"
                            ? "border-accent-ink/55 bg-accent-surface/50"
                            : "border-line bg-sunken/60 hover:border-line-strong"
                        }`}
                      >
                        <input
                          type="radio"
                          name="scope"
                          value="category"
                          checked={scope === "category"}
                          onChange={() => setScope("category")}
                          className="mt-0.5 accent-accent"
                        />
                        <span>
                          <span className="block text-xs font-semibold text-ink">
                            Specific category
                          </span>
                          <span className="block text-[11px] text-ink-3">
                            Limit to one clinical domain
                          </span>
                        </span>
                      </label>
                    </div>
                  </fieldset>

                  {scope === "category" ? (
                    <div>
                      <label
                        htmlFor="consent-category"
                        className="mb-1 block text-xs font-semibold text-ink-2"
                      >
                        Record category
                      </label>
                      <select
                        id="consent-category"
                        name="category"
                        value={category}
                        onChange={(event) =>
                          setCategory(
                            event.target.value as
                              | "encounters"
                              | "labs"
                              | "prescriptions",
                          )
                        }
                        className={INPUT_CLASS}
                      >
                        <option value="encounters">Encounters</option>
                        <option value="labs">Labs</option>
                        <option value="prescriptions">Prescriptions</option>
                      </select>
                    </div>
                  ) : (
                    <input type="hidden" name="category" value="" />
                  )}

                  <div className="flex items-center justify-end gap-2 border-t border-line pt-4">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="rounded-[var(--radius-sm)] border border-line-strong bg-sunken px-3.5 py-2 text-xs font-medium text-ink-2 transition-colors duration-150 hover:bg-hover hover:text-ink"
                    >
                      Cancel
                    </button>
                    <SubmitButton className="rounded-[var(--radius-sm)] bg-accent px-4 py-2 text-sm font-semibold text-accent-fg hover:bg-accent-hover">
                      Send consent request
                    </SubmitButton>
                  </div>
                </form>
              )}

              {/* Tab Panel 2: Emergency Break-Glass */}
              {tab === "breakglass" && (
                <form
                  id="panel-break-glass"
                  role="tabpanel"
                  aria-labelledby="tab-break-glass"
                  action={handleBreakGlassSubmit}
                  className="space-y-4"
                >
                  <input type="hidden" name="patientId" value={patientId} />

                  {breakGlassError && (
                    <p
                      role="alert"
                      className="rounded-[var(--radius-sm)] border border-danger/45 bg-danger-surface px-3.5 py-2.5 text-xs font-medium text-danger"
                    >
                      {breakGlassError}
                    </p>
                  )}

                  <div className="flex items-start gap-3 rounded-[var(--radius-md)] border border-danger/40 bg-danger-surface p-3.5 text-danger">
                    <AlertTriangle
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <div className="space-y-1 text-xs leading-relaxed">
                      <p className="font-semibold">
                        Immutable high-severity clinical audit notice
                      </p>
                      <p>
                        Emergency break-glass grants time-boxed access (1 hour)
                        without prior patient consent. Every invocation writes
                        an immutable audit log entry and triggers immediate
                        patient and security review notifications.
                      </p>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="break-glass-category"
                      className="mb-1 block text-xs font-semibold text-ink-2"
                    >
                      Emergency category
                    </label>
                    <select
                      id="break-glass-category"
                      name="reasonCode"
                      value={reasonCode}
                      onChange={(event) =>
                        setReasonCode(
                          event.target.value as
                            | "emergency_treatment"
                            | "patient_incapacitated"
                            | "imminent_harm"
                            | "care_continuity"
                            | "other",
                        )
                      }
                      className={INPUT_CLASS}
                    >
                      <option value="emergency_treatment">
                        Emergency treatment
                      </option>
                      <option value="patient_incapacitated">
                        Patient incapacitated
                      </option>
                      <option value="imminent_harm">Imminent harm</option>
                      <option value="care_continuity">Care continuity</option>
                      <option value="other">Other emergency</option>
                    </select>
                  </div>

                  <div>
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <label
                        htmlFor="break-glass-reason"
                        className="text-xs font-semibold text-ink-2"
                      >
                        Emergency clinical justification
                      </label>
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          trimmedReasonLen >= 10
                            ? "text-success"
                            : "text-ink-3"
                        }`}
                      >
                        {trimmedReasonLen} / 10 min chars
                      </span>
                    </div>
                    <textarea
                      id="break-glass-reason"
                      name="reason"
                      rows={3}
                      minLength={10}
                      required
                      value={reason}
                      onChange={(event) => setReason(event.target.value)}
                      placeholder="Document emergency clinical justification (min 10 chars)…"
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="break-glass-password"
                      className="mb-1 block text-xs font-semibold text-ink-2"
                    >
                      Password to confirm emergency access
                    </label>
                    <PasswordInput
                      id="break-glass-password"
                      name="stepupPassword"
                      required
                      autoComplete="current-password"
                      placeholder="Your workstation password"
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div className="flex items-center justify-end gap-2 border-t border-line pt-4">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="rounded-[var(--radius-sm)] border border-line-strong bg-sunken px-3.5 py-2 text-xs font-medium text-ink-2 transition-colors duration-150 hover:bg-hover hover:text-ink"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isPending}
                      className="rounded-[var(--radius-sm)] border border-danger/55 bg-danger-surface px-4 py-2 text-sm font-semibold text-danger transition-colors duration-150 hover:border-danger disabled:opacity-60"
                    >
                      {isPending
                        ? "Confirming…"
                        : "Confirm emergency break-glass"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
```

## `src/components/prescription-safety-preview.tsx`
```tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, ShieldAlert } from "lucide-react";
import { evaluatePrescriptionSafety } from "@/lib/prescription-safety";

type PrescriptionSafetyPreviewProps = {
  allergies: string[];
  currentMedications: string[];
  selectId?: string;
  overrideCheckboxId?: string;
};

const INPUT_CLASS =
  "w-full rounded-[var(--radius-sm)] border border-line-strong bg-sunken px-3 py-2 text-sm text-ink placeholder:text-ink-4 outline-none transition-colors duration-150 focus:border-accent-ink";

function extractDisplayFromSelectValue(value: string): string {
  const idx = value.indexOf("|");
  return idx >= 0 ? value.slice(idx + 1).trim() : value.trim();
}

export function PrescriptionSafetyPreview({
  allergies,
  currentMedications,
  selectId = "prescribe-medication",
  overrideCheckboxId = "prescribe-allergy-override",
}: PrescriptionSafetyPreviewProps) {
  const [typedMedication, setTypedMedication] = useState("");
  const [selectedMedication, setSelectedMedication] = useState("");
  const [allergyAcknowledged, setAllergyAcknowledged] = useState(false);

  useEffect(() => {
    const selectEl = document.getElementById(selectId) as HTMLSelectElement | null;
    if (!selectEl) return;

    const syncFromSelect = () => {
      setSelectedMedication(extractDisplayFromSelectValue(selectEl.value));
      setAllergyAcknowledged(false);
    };

    syncFromSelect();
    selectEl.addEventListener("change", syncFromSelect);
    return () => {
      selectEl.removeEventListener("change", syncFromSelect);
    };
  }, [selectId]);

  const activeDraft = typedMedication.trim() || selectedMedication;

  const evaluation = useMemo(
    () => evaluatePrescriptionSafety(activeDraft, allergies, currentMedications),
    [activeDraft, allergies, currentMedications],
  );

  const hasAllergyAlert = evaluation.allergyAlerts.length > 0;
  const hasDuplicateAlert = evaluation.duplicateAlerts.length > 0;

  function handleDraftInputChange(value: string) {
    setTypedMedication(value);
    setAllergyAcknowledged(false);

    // If the typed text clearly matches a formulary option, keep the select aligned
    // when the user is actively typing a medication name.
    const needle = value.trim().toLowerCase();
    if (needle.length >= 4) {
      const selectEl = document.getElementById(selectId) as HTMLSelectElement | null;
      if (selectEl) {
        const match = Array.from(selectEl.options).find((opt) =>
          extractDisplayFromSelectValue(opt.value).toLowerCase().includes(needle.split(/\s+/)[0]),
        );
        if (match && selectEl.value !== match.value) {
          selectEl.value = match.value;
          setSelectedMedication(extractDisplayFromSelectValue(match.value));
        }
      }
    }
  }

  function handleAcknowledgeToggle(checked: boolean) {
    setAllergyAcknowledged(checked);
    const overrideEl = document.getElementById(
      overrideCheckboxId,
    ) as HTMLInputElement | null;
    if (overrideEl) {
      overrideEl.checked = checked;
    }
  }

  return (
    <div className="space-y-2.5">
      <div>
        <label
          htmlFor="prescribe-medication-draft"
          className="mb-1 block text-xs font-medium text-ink-3"
        >
          Live allergy &amp; duplicate safety check
        </label>
        <input
          id="prescribe-medication-draft"
          name="medicationDraftPreview"
          type="text"
          value={typedMedication}
          onChange={(e) => handleDraftInputChange(e.target.value)}
          placeholder="Type drug name (e.g. Amoxicillin 500mg) to check allergies & duplicates…"
          autoComplete="off"
          className={INPUT_CLASS}
        />
      </div>

      {hasAllergyAlert && (
        <div
          role="alert"
          aria-live="assertive"
          className="rounded-[var(--radius-sm)] border border-danger/50 bg-danger-surface p-3.5 text-danger shadow-[var(--lift-sm)]"
        >
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <div className="min-w-0 flex-1 space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-[0.06em]">
                Allergy Cross-Reactivity Alert
              </p>
              <ul className="space-y-1 text-xs leading-relaxed">
                {evaluation.allergyAlerts.map((alert, idx) => (
                  <li key={`${alert.recordedAllergy}-${alert.matchedTerm}-${idx}`}>
                    {alert.kind === "cross_reactivity" ? (
                      <>
                        Draft medication <strong className="font-semibold">{activeDraft}</strong>{" "}
                        belongs to the <strong className="font-semibold">{alert.drugClass}</strong>{" "}
                        class, which cross-reacts with the patient&apos;s recorded{" "}
                        <strong className="font-semibold">{alert.recordedAllergy}</strong> allergy.
                      </>
                    ) : (
                      <>
                        Draft medication <strong className="font-semibold">{activeDraft}</strong>{" "}
                        directly matches the patient&apos;s recorded{" "}
                        <strong className="font-semibold">{alert.recordedAllergy}</strong> allergy.
                      </>
                    )}
                  </li>
                ))}
              </ul>
              <label className="mt-2 flex cursor-pointer items-start gap-2 rounded-[var(--radius-sm)] border border-danger/35 bg-raised/70 px-2.5 py-2 text-xs font-medium text-ink">
                <input
                  id="allergy-safety-ack"
                  type="checkbox"
                  checked={allergyAcknowledged}
                  onChange={(e) => handleAcknowledgeToggle(e.target.checked)}
                  className="mt-0.5 accent-danger"
                />
                <span>
                  I acknowledge this allergy cross-reactivity alert and have reviewed safer
                  alternatives (documented override reason required below if proceeding).
                </span>
              </label>
            </div>
          </div>
        </div>
      )}

      {hasDuplicateAlert && (
        <div
          role="alert"
          aria-live="polite"
          className="rounded-[var(--radius-sm)] border border-warn/45 bg-warn-surface p-3 text-warn shadow-[var(--lift-sm)]"
        >
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <div className="min-w-0 flex-1 space-y-1">
              <p className="text-xs font-semibold uppercase tracking-[0.06em]">
                Duplicate Therapy Alert
              </p>
              <p className="text-xs leading-relaxed">
                Patient already has an active prescription sharing the generic ingredient{" "}
                <strong className="font-semibold">{evaluation.duplicateAlerts[0].genericRoot}</strong>:{" "}
                {evaluation.duplicateAlerts.map((d) => d.existingMedication).join(", ")}.
              </p>
            </div>
          </div>
        </div>
      )}

      {!hasAllergyAlert && !hasDuplicateAlert && typedMedication.trim().length >= 3 && (
        <p className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-success/35 bg-success-surface px-2.5 py-1.5 text-xs font-medium text-success">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>No allergy cross-reactivity or duplicate active therapy detected.</span>
        </p>
      )}
    </div>
  );
}
```

## `src/app/(shell)/lab/page.tsx`
```tsx
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  FileText,
  FlaskConical,
} from "lucide-react";
import { createServerSupabase } from "@/lib/supabase/server";
import { InboxRefresh } from "@/components/inbox-refresh";
import { Banner } from "@/components/ui/banner";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { SectionCard } from "@/components/ui/section-card";
import { StatGrid, type StatItem } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SubmitButton } from "@/components/ui/submit-button";
import { refusal } from "@/lib/errors";
import { acceptOrder } from "./actions";

export const instant = false;

type Order = {
  id: string;
  status: string;
  accepted: boolean;
  priority: string;
  code_code: string;
  code_display: string;
  authored_on: string;
  patient_app_id: string;
};

type LabReport = {
  id: string;
  service_request_id: string;
  patient_app_id: string;
  status: string;
  code_system: string | null;
  code_code: string | null;
  code_display: string | null;
  priority: string | null;
  issued_at: string | null;
  updated_at: string | null;
};

type TatTone = "danger" | "warn" | "default";

type TatInfo = {
  label: string;
  tone: TatTone;
  minutes: number;
};

function formatTat(
  authoredOn: string,
  endIso?: string | null,
  priority?: string | null,
): TatInfo | null {
  const startMs = Date.parse(authoredOn);
  const endMs = endIso ? Date.parse(endIso) : Date.now();
  if (Number.isNaN(startMs) || Number.isNaN(endMs)) return null;

  const totalMinutes = Math.max(0, Math.floor((endMs - startMs) / 60_000));
  let label: string;
  if (totalMinutes < 1) {
    label = "<1m";
  } else if (totalMinutes < 60) {
    label = `${totalMinutes}m`;
  } else if (totalMinutes < 1440) {
    const hours = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    label = mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  } else {
    const days = Math.floor(totalMinutes / 1440);
    const hours = Math.floor((totalMinutes % 1440) / 60);
    label = hours > 0 ? `${days}d ${hours}h` : `${days}d`;
  }

  const normalizedPriority = (priority ?? "routine").toLowerCase();
  let tone: TatTone = "default";
  if (normalizedPriority === "stat" || normalizedPriority === "urgent") {
    if (totalMinutes > 60) tone = "danger";
    else if (totalMinutes >= 40) tone = "warn";
  } else if (normalizedPriority === "asap") {
    if (totalMinutes > 240) tone = "danger";
    else if (totalMinutes >= 150) tone = "warn";
  } else {
    if (totalMinutes > 1440) tone = "danger";
    else if (totalMinutes >= 1080) tone = "warn";
  }

  return { label, tone, minutes: totalMinutes };
}

function tatBadgeClass(tone: TatTone): string {
  if (tone === "danger") {
    return "border-danger/45 bg-danger-surface text-danger";
  }
  if (tone === "warn") {
    return "border-warn/45 bg-warn-surface text-warn";
  }
  return "border-line-strong bg-raised text-ink-2";
}

function isCriticalPriority(priority: string | null | undefined): boolean {
  const normalized = (priority ?? "").toLowerCase();
  return normalized === "stat" || normalized === "urgent";
}

function isAsapPriority(priority: string | null | undefined): boolean {
  return (priority ?? "").toLowerCase() === "asap";
}

function reportStatusMeta(status: string): {
  label: string;
  badgeClass: string;
} {
  const normalized = status.toLowerCase();
  if (["final", "amended", "corrected", "appended"].includes(normalized)) {
    return {
      label: normalized === "final" ? "Final" : status,
      badgeClass: "border-success/35 bg-success-surface text-success",
    };
  }
  if (normalized === "preliminary") {
    return {
      label: "Preliminary",
      badgeClass: "border-warn/35 bg-warn-surface text-warn",
    };
  }
  return {
    label: normalized === "registered" || normalized === "partial" ? "Draft" : status,
    badgeClass: "border-line-strong bg-raised text-ink-3",
  };
}

function formatReportTimestamp(iso: string | null): string {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function priorityBadgeClass(priority: string): string {
  const normalized = priority.toLowerCase();
  if (normalized === "stat" || normalized === "urgent") {
    return "border-danger/40 bg-danger-surface text-danger";
  }
  if (normalized === "asap") {
    return "border-warn/40 bg-warn-surface text-warn";
  }
  return "border-line-strong bg-raised text-ink-3";
}

export default async function LabPage({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string; err?: string }>;
}) {
  const sp = await searchParams;
  const supabase = await createServerSupabase();
  const [
    { data, error },
    { data: resultsData, error: resultsError },
    { data: pollSeconds },
  ] = await Promise.all([
    supabase.rpc("api_get_lab_inbox", {}),
    supabase.rpc("api_get_lab_results", {
      p_status_filter: null,
      p_limit: 20,
      p_offset: 0,
    }),
    supabase.rpc("inbox_poll_interval_seconds"),
  ]);

  const pollInterval = Number(pollSeconds ?? 30);
  const orders = (data ?? []) as Order[];
  const orderById = new Map(orders.map((o) => [o.id, o]));
  const reports = Array.isArray(resultsData) ? (resultsData as LabReport[]) : [];
  const waiting = orders.filter((o) => !o.accepted).length;
  const inProgress = orders.filter((o) => o.accepted).length;
  const urgentCount = orders.filter((o) => {
    const p = o.priority.toLowerCase();
    return p === "stat" || p === "urgent" || p === "asap";
  }).length;

  const stats: StatItem[] = [
    {
      label: "Unclaimed orders",
      value: waiting,
      detail: "Waiting to be accepted",
      tone: waiting > 0 ? "warn" : "default",
    },
    {
      label: "In progress",
      value: inProgress,
      detail: "Claimed for result entry",
      tone: inProgress > 0 ? "accent" : "default",
    },
    {
      label: "Priority / stat",
      value: urgentCount,
      detail: "Urgent or ASAP requests",
      tone: urgentCount > 0 ? "danger" : "default",
    },
    {
      label: "Total in inbox",
      value: orders.length,
      detail: "Active routed orders",
      tone: "default",
    },
  ];

  return (
    <div>
      <InboxRefresh intervalSeconds={pollInterval} />

      <PageHeader
        kicker="Diagnostics · Lab Workbench"
        title="Lab inbox"
        subtitle={`${waiting} waiting to be claimed · ${orders.length} in the inbox`}
        actions={
          <span className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-line bg-raised px-3 py-1.5 font-mono text-[11px] text-ink-3">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-tide"
            />
            <span>Live · {pollInterval}s</span>
          </span>
        }
      />

      <StatGrid items={stats} />

      {(sp.ok || sp.err || error) && (
        <Banner tone={sp.err || error ? "danger" : "success"}>
          {sp.err
            ? refusal(sp.err)
            : error
              ? refusal(error.message)
              : sp.ok === "released"
                ? "Report released."
                : sp.ok === "held"
                  ? "Order placed on hold."
                  : sp.ok === "rejected"
                    ? "Order rejected."
                    : "Order claimed."}
        </Banner>
      )}

      <SectionCard
        title="Routed diagnostic orders"
        titleId="lab-orders-heading"
        description="Accept an order to unlock result entry, enter analyte values, and sign with your password to release."
        noPadding
      >
        {orders.length === 0 ? (
          <EmptyState
            icon={<FlaskConical className="h-5 w-5" aria-hidden="true" />}
            title="No orders routed to this lab"
            description="Diagnostic orders sent by ordering clinicians will appear here automatically."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-line bg-band/50 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-3">
                <tr>
                  <th className="px-4 py-3 font-semibold">Patient</th>
                  <th className="px-4 py-3 font-semibold">Test &amp; LOINC</th>
                  <th className="px-4 py-3 font-semibold">Priority</th>
                  <th className="px-4 py-3 font-semibold">TAT</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {orders.map((o) => {
                  const tat = formatTat(o.authored_on, null, o.priority);
                  const criticalPriority = isCriticalPriority(o.priority);
                  const asapPriority = isAsapPriority(o.priority);
                  return (
                    <tr
                      key={o.id}
                      className={`transition-colors ${
                        criticalPriority
                          ? "bg-danger-surface/10 hover:bg-danger-surface/20"
                          : "hover:bg-hover/60"
                      }`}
                    >
                      <td className="px-4 py-3 font-mono text-xs font-medium text-ink tabular-nums">
                        {o.patient_app_id}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <FlaskConical
                            className={`h-3.5 w-3.5 shrink-0 ${
                              criticalPriority ? "text-danger" : "text-ink-4"
                            }`}
                            aria-hidden="true"
                          />
                          <span className="font-medium text-ink">
                            {o.code_display}
                          </span>
                          <span className="rounded-[var(--radius-sm)] border border-line bg-sunken px-1.5 py-0.5 font-mono text-[11px] text-ink-3">
                            {o.code_code}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`inline-flex items-center gap-1 rounded-[var(--radius-sm)] border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] ${priorityBadgeClass(o.priority)}`}
                          >
                            {(criticalPriority || asapPriority) && (
                              <AlertTriangle
                                className="h-3 w-3 shrink-0"
                                aria-hidden="true"
                              />
                            )}
                            <span>{o.priority}</span>
                          </span>
                          {criticalPriority && (
                            <span className="inline-flex items-center rounded-[var(--radius-sm)] border border-danger/35 bg-raised px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.05em] text-danger">
                              Critical escalation
                            </span>
                          )}
                          {asapPriority && (
                            <span className="inline-flex items-center rounded-[var(--radius-sm)] border border-warn/35 bg-raised px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.05em] text-warn">
                              Priority
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        {tat ? (
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums ${tatBadgeClass(tat.tone)}`}
                          >
                            <Clock
                              className="h-3 w-3 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{tat.label}</span>
                          </span>
                        ) : (
                          <span className="font-mono text-xs text-ink-4">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge
                          status={o.accepted ? "claimed" : o.status}
                        />
                      </td>
                      <td className="px-4 py-3 text-right">
                        {o.accepted ? (
                          <Link
                            href={`/lab/${o.id}`}
                            className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-line-strong bg-raised px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-accent-ink/50 hover:bg-hover"
                          >
                            <FileText
                              className="h-3.5 w-3.5 text-accent-ink"
                              aria-hidden="true"
                            />
                            <span>Enter results</span>
                          </Link>
                        ) : (
                          <form action={acceptOrder} className="inline-block">
                            <input type="hidden" name="orderId" value={o.id} />
                            <SubmitButton className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-accent px-3 py-1.5 text-xs font-semibold hover:bg-accent-hover">
                              <CheckCircle2
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              <span>Accept</span>
                            </SubmitButton>
                          </form>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </SectionCard>

      <div className="mt-6">
        <SectionCard
          title="Recent & Released Lab Reports"
          titleId="lab-reports-heading"
          description="Diagnostic reports created or released by this lab, ordered by most recently updated."
          noPadding
        >
          {resultsError ? (
            <div className="p-4">
              <Banner tone="danger">{refusal(resultsError.message)}</Banner>
            </div>
          ) : reports.length === 0 ? (
            <EmptyState
              icon={<FileText className="h-5 w-5" aria-hidden="true" />}
              title="No recent lab reports"
              description="Draft, preliminary, and released reports for this laboratory will appear here."
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-line bg-band/50 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-3">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Patient</th>
                    <th className="px-4 py-3 font-semibold">Test</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 font-semibold">Turnaround</th>
                    <th className="px-4 py-3 text-right font-semibold">
                      Timestamp
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {reports.map((report) => {
                    const statusMeta = reportStatusMeta(report.status);
                    const criticalReport = isCriticalPriority(report.priority);
                    const matchingOrder = orderById.get(
                      report.service_request_id,
                    );
                    const reportTimestamp =
                      report.issued_at ?? report.updated_at;
                    const reportTat = matchingOrder?.authored_on
                      ? formatTat(
                          matchingOrder.authored_on,
                          reportTimestamp,
                          report.priority,
                        )
                      : reportTimestamp
                        ? formatTat(reportTimestamp, null, "routine")
                        : null;
                    const isElapsedAge = !matchingOrder?.authored_on;

                    return (
                      <tr
                        key={report.id}
                        className={`transition-colors ${
                          criticalReport
                            ? "bg-danger-surface/10 hover:bg-danger-surface/20"
                            : "hover:bg-hover/60"
                        }`}
                      >
                        <td className="px-4 py-3 font-mono text-xs font-medium text-ink tabular-nums">
                          {report.patient_app_id}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <FileText
                              className="h-3.5 w-3.5 shrink-0 text-ink-4"
                              aria-hidden="true"
                            />
                            <span className="font-medium text-ink">
                              {report.code_display ?? report.code_code ?? "—"}
                            </span>
                            {report.code_code && (
                              <span className="rounded-[var(--radius-sm)] border border-line bg-sunken px-1.5 py-0.5 font-mono text-[11px] text-ink-3">
                                {report.code_code}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {criticalReport && (
                              <span className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-danger/45 bg-danger-surface px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-danger">
                                <AlertTriangle
                                  className="h-3 w-3 shrink-0"
                                  aria-hidden="true"
                                />
                                <span>Critical</span>
                              </span>
                            )}
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] ${statusMeta.badgeClass}`}
                            >
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 shrink-0 rounded-full bg-current"
                              />
                              <span>{statusMeta.label}</span>
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          {reportTat ? (
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums ${
                                isElapsedAge
                                  ? tatBadgeClass("default")
                                  : tatBadgeClass(reportTat.tone)
                              }`}
                            >
                              <Clock
                                className="h-3 w-3 shrink-0"
                                aria-hidden="true"
                              />
                              <span>
                                {isElapsedAge
                                  ? `${reportTat.label} ago`
                                  : reportTat.label}
                              </span>
                            </span>
                          ) : (
                            <span className="font-mono text-xs text-ink-4">
                              —
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-right font-mono text-xs text-ink-3 tabular-nums">
                          {formatReportTimestamp(reportTimestamp)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </SectionCard>
      </div>
    </div>
  );
}
```

## `src/app/(shell)/lab/[orderId]/page.tsx`
```tsx
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  FileText,
  FlaskConical,
  Lock,
  PauseCircle,
  ShieldAlert,
  XCircle,
} from "lucide-react";
import { createServerSupabase } from "@/lib/supabase/server";
import { Banner } from "@/components/ui/banner";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { PasswordInput } from "@/components/ui/password-input";
import { SectionCard } from "@/components/ui/section-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SubmitButton } from "@/components/ui/submit-button";
import { PrintButton } from "@/components/print-button";
import {
  CriticalAckBanner,
  type FlaggedAnalyte,
} from "@/components/critical-ack-banner";
import { refusal } from "@/lib/errors";
import {
  holdLabOrder,
  rejectLabOrder,
  releaseReport,
  saveResults,
} from "./actions";

export const instant = false;

type OrderDetail = {
  id: string;
  patient_app_id: string;
  code_system: string;
  code_code: string;
  code_display: string;
  priority: string;
  status: string;
  authored_on?: string | null;
  reason: string | null;
  patient_age: number | null;
  patient_sex: string | null;
  diagnostic_report_id: string | null;
};

type Component = {
  component_system: string;
  component_code: string;
  default_unit: string | null;
  display_order: number;
};

type Range = {
  loinc_code: string;
  unit: string | null;
  sex: string | null;
  normal_low: number | null;
  normal_high: number | null;
};

type Draft = {
  code: string;
  code_display: string | null;
  value_quantity: number | null;
  value_codeable_system?: string | null;
  value_codeable_code?: string | null;
  value_codeable_display?: string | null;
  unit: string | null;
  interpretation: string | null;
};

type ValueSetOption = {
  loinc_code: string;
  answer_system: string;
  answer_code: string;
  answer_display: string;
  display_order: number;
};

function priorityBadgeClass(priority: string): string {
  const normalized = priority.toLowerCase();
  if (normalized === "stat" || normalized === "urgent") {
    return "border-danger/40 bg-danger-surface text-danger";
  }
  if (normalized === "asap") {
    return "border-warn/40 bg-warn-surface text-warn";
  }
  return "border-line-strong bg-raised text-ink-3";
}

const CRITICAL_FLAGS = new Set(["LL", "HH", "CRIT", "AA"]);
const ABNORMAL_FLAGS = new Set(["L", "H", "A"]);

type TatTone = "danger" | "warn" | "default";

function formatOrderTat(
  authoredOn: string | null | undefined,
  priority: string | null | undefined,
): { label: string; tone: TatTone } | null {
  if (!authoredOn) return null;
  const startMs = Date.parse(authoredOn);
  if (Number.isNaN(startMs)) return null;

  const totalMinutes = Math.max(0, Math.floor((Date.now() - startMs) / 60_000));
  let label: string;
  if (totalMinutes < 1) {
    label = "<1m";
  } else if (totalMinutes < 60) {
    label = `${totalMinutes}m`;
  } else if (totalMinutes < 1440) {
    const hours = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    label = mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  } else {
    const days = Math.floor(totalMinutes / 1440);
    const hours = Math.floor((totalMinutes % 1440) / 60);
    label = hours > 0 ? `${days}d ${hours}h` : `${days}d`;
  }

  const normalizedPriority = (priority ?? "routine").toLowerCase();
  let tone: TatTone = "default";
  if (normalizedPriority === "stat" || normalizedPriority === "urgent") {
    if (totalMinutes > 60) tone = "danger";
    else if (totalMinutes >= 40) tone = "warn";
  } else if (normalizedPriority === "asap") {
    if (totalMinutes > 240) tone = "danger";
    else if (totalMinutes >= 150) tone = "warn";
  } else {
    if (totalMinutes > 1440) tone = "danger";
    else if (totalMinutes >= 1080) tone = "warn";
  }

  return { label, tone };
}

function tatBadgeClass(tone: TatTone): string {
  if (tone === "danger") {
    return "border-danger/45 bg-danger-surface text-danger";
  }
  if (tone === "warn") {
    return "border-warn/45 bg-warn-surface text-warn";
  }
  return "border-line-strong bg-raised text-ink-2";
}

function flagBadgeClass(flag: string): string {
  const upper = flag.toUpperCase();
  if (CRITICAL_FLAGS.has(upper)) {
    return "border-danger/45 bg-danger-surface text-danger";
  }
  if (ABNORMAL_FLAGS.has(upper)) {
    return "border-warn/45 bg-warn-surface text-warn";
  }
  if (upper === "N") {
    return "border-success/35 bg-success-surface text-success";
  }
  return "border-line-strong bg-raised text-ink-3";
}

export default async function LabResultPage({
  params,
  searchParams,
}: {
  params: Promise<{ orderId: string }>;
  searchParams: Promise<{ ok?: string; err?: string }>;
}) {
  const { orderId } = await params;
  const sp = await searchParams;
  const supabase = await createServerSupabase();

  const detail = await supabase.rpc("api_get_lab_order_detail", {
    p_order_id: orderId,
  });
  if (detail.error) {
    return (
      <div>
        <PageHeader
          backHref="/lab"
          backLabel="Lab inbox"
          kicker="Diagnostics · Lab Order"
          title="Order unavailable"
        />
        <Banner tone="danger">{refusal(detail.error.message)}</Banner>
      </div>
    );
  }
  const order = (detail.data ?? null) as OrderDetail | null;
  if (!order) {
    return (
      <div>
        <PageHeader
          backHref="/lab"
          backLabel="Lab inbox"
          kicker="Diagnostics · Lab Order"
          title="Order not found"
        />
        <SectionCard>
          <EmptyState
            icon={<FlaskConical className="h-5 w-5" aria-hidden="true" />}
            title="No order with that id is visible to you"
            description="Return to the lab inbox to claim or open an active diagnostic order."
            actionHref="/lab"
            actionLabel="Back to lab inbox"
          />
        </SectionCard>
      </div>
    );
  }

  const reportId = String(order.diagnostic_report_id ?? "");

  const [components, draft] = await Promise.all([
    supabase
      .from("panel_components")
      .select("component_system, component_code, default_unit, display_order")
      .eq("panel_system", order.code_system)
      .eq("panel_code", order.code_code)
      .order("display_order"),
    reportId
      ? supabase.rpc("api_get_lab_result_draft", {
          p_diagnostic_report_id: reportId,
        })
      : Promise.resolve({ data: [] as Draft[] }),
  ]);

  const rows = (components.data ?? []) as Component[];

  // Reference ranges come from the seeded catalog, which is explicitly a
  // LAB-CONFIRMABLE PREFILL and NOT authoritative (DF-48). Showing it is the point: a tech entering
  // a haemoglobin must see what normal looks like. Sending it with the value is what lets the
  // database flag the result, which it can only do when it has a range to compare against.
  const { data: rangeRows } = rows.length
    ? await supabase
        .from("analyte_reference_catalog")
        .select("loinc_code, unit, sex, normal_low, normal_high")
        .in(
          "loinc_code",
          rows.map((r) => r.component_code),
        )
    : { data: [] as Range[] };
  const catalog = (rangeRows ?? []) as Range[];
  const rangeFor = (code: string) =>
    catalog.find((r) => r.loinc_code === code && r.sex === order.patient_sex) ??
    catalog.find((r) => r.loinc_code === code && r.sex === "both") ??
    catalog.find((r) => r.loinc_code === code) ??
    null;

  const names = new Map<string, string>();
  const valueSets = new Map<string, ValueSetOption[]>();
  if (rows.length > 0) {
    const componentCodes = rows.map((r) => r.component_code);
    const [{ data: codes }, { data: vsRows }] = await Promise.all([
      supabase
        .from("codes")
        .select("code, display")
        .eq("system", "http://loinc.org")
        .in("code", componentCodes),
      supabase
        .from("analyte_value_sets")
        .select(
          "loinc_code, answer_system, answer_code, answer_display, display_order",
        )
        .eq("loinc_system", "http://loinc.org")
        .in("loinc_code", componentCodes)
        .order("display_order"),
    ]);
    for (const c of (codes ?? []) as { code: string; display: string }[]) {
      names.set(c.code, c.display);
    }
    for (const vs of (vsRows ?? []) as ValueSetOption[]) {
      const list = valueSets.get(vs.loinc_code) ?? [];
      list.push(vs);
      valueSets.set(vs.loinc_code, list);
    }
  }
  const entered = new Map(
    ((draft.data ?? []) as Draft[]).map((d) => [d.code, d]),
  );
  const released = order.status === "completed";
  const orderTat = formatOrderTat(order.authored_on, order.priority);

  const flaggedAnalytes: FlaggedAnalyte[] = [];
  const seenCodes = new Set<string>();
  for (const c of rows) {
    seenCodes.add(c.component_code);
    const prior = entered.get(c.component_code);
    const flag = (prior?.interpretation ?? "").trim().toUpperCase();
    if (!CRITICAL_FLAGS.has(flag) && !ABNORMAL_FLAGS.has(flag)) continue;
    const range = rangeFor(c.component_code);
    const unit = prior?.unit ?? c.default_unit ?? "";
    const value =
      prior?.value_codeable_display ??
      (prior?.value_quantity != null ? String(prior.value_quantity) : "—");
    const reference = range
      ? `${range.normal_low ?? "—"}–${range.normal_high ?? "—"} ${range.unit ?? ""}`.trim()
      : "—";
    flaggedAnalytes.push({
      code: c.component_code,
      name: names.get(c.component_code) ?? prior?.code_display ?? c.component_code,
      value,
      unit,
      flag,
      reference,
    });
  }
  for (const [code, prior] of entered.entries()) {
    if (seenCodes.has(code)) continue;
    const flag = (prior.interpretation ?? "").trim().toUpperCase();
    if (!CRITICAL_FLAGS.has(flag) && !ABNORMAL_FLAGS.has(flag)) continue;
    const range = rangeFor(code);
    flaggedAnalytes.push({
      code,
      name: prior.code_display ?? names.get(code) ?? code,
      value:
        prior.value_codeable_display ??
        (prior.value_quantity != null ? String(prior.value_quantity) : "—"),
      unit: prior.unit ?? "",
      flag,
      reference: range
        ? `${range.normal_low ?? "—"}–${range.normal_high ?? "—"} ${range.unit ?? ""}`.trim()
        : "—",
    });
  }

  const criticalCount = flaggedAnalytes.filter((a) =>
    CRITICAL_FLAGS.has(a.flag),
  ).length;
  const abnormalCount = flaggedAnalytes.filter((a) =>
    ABNORMAL_FLAGS.has(a.flag),
  ).length;

  const demographics = [
    order.patient_app_id,
    order.patient_age != null ? `${order.patient_age}y` : null,
    order.patient_sex ?? null,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className="space-y-6">
      <PageHeader
        backHref="/lab"
        backLabel="Lab inbox"
        kicker={`Lab Order · LOINC ${order.code_code}`}
        title={order.code_display}
        subtitle={demographics}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center rounded-[var(--radius-sm)] border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] ${priorityBadgeClass(order.priority)}`}
            >
              {order.priority}
            </span>
            {orderTat && (
              <span
                className={`inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums ${tatBadgeClass(orderTat.tone)}`}
              >
                <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>TAT {orderTat.label}</span>
              </span>
            )}
            {criticalCount > 0 ? (
              <span className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-danger/45 bg-danger-surface px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-danger">
                <ShieldAlert className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>
                  {criticalCount} critical
                  {abnormalCount > 0 ? ` · ${abnormalCount} abnormal` : ""}
                </span>
              </span>
            ) : abnormalCount > 0 ? (
              <span className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-warn/45 bg-warn-surface px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-warn">
                <AlertTriangle
                  className="h-3 w-3 shrink-0"
                  aria-hidden="true"
                />
                <span>{abnormalCount} abnormal</span>
              </span>
            ) : null}
            <StatusBadge status={released ? "signed" : order.status} />
            <PrintButton label="Print lab report" />
          </div>
        }
      />

      {/* The database owns release state; this label only restates it. Unsigned results are never
          presented as final, even after they have been saved and are readable. */}
      {!released && entered.size > 0 && (
        <div className="flex items-start gap-3 rounded-[var(--radius-md)] border border-warn/45 bg-warn-surface px-4 py-3 text-warn shadow-[var(--lift-sm)]">
          <ShieldAlert
            className="mt-0.5 h-4 w-4 shrink-0"
            aria-hidden="true"
          />
          <p className="text-xs font-semibold uppercase tracking-[0.06em] leading-relaxed">
            Provisional — saved, not yet released to the patient or ordering
            clinician
          </p>
        </div>
      )}

      {(sp.err || sp.ok) && (
        <Banner tone={sp.err ? "danger" : "success"}>
          {sp.err ? refusal(sp.err) : `Saved ${sp.ok} result(s).`}
        </Banner>
      )}

      {order.reason && (
        <div className="flex items-start gap-3 rounded-[var(--radius-md)] border border-line bg-raised px-4 py-3 shadow-[var(--lift-sm)]">
          <FileText
            className="mt-0.5 h-4 w-4 shrink-0 text-ink-4"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-4">
              Clinical reason
            </p>
            <p className="mt-0.5 max-w-prose text-sm text-ink-2">
              {order.reason}
            </p>
          </div>
        </div>
      )}

      {flaggedAnalytes.length > 0 && (
        <CriticalAckBanner
          orderId={orderId}
          flaggedAnalytes={flaggedAnalytes}
        />
      )}

      <SectionCard
        title="Analyte results"
        titleId="analyte-results-heading"
        description="Enter numeric values or select coded findings. Reference ranges are prefilled from the catalog for lab confirmation."
        noPadding
      >
        {rows.length === 0 ? (
          <EmptyState
            icon={<FlaskConical className="h-5 w-5" aria-hidden="true" />}
            title="No analyte map for this panel"
            description="No analyte map for this panel, so there is nothing to enter yet."
          />
        ) : (
          <form action={saveResults}>
            <input type="hidden" name="orderId" value={orderId} />
            <input type="hidden" name="reportId" value={reportId} />
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-line bg-band/50 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-3">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Analyte</th>
                    <th className="px-4 py-3 font-semibold">Value</th>
                    <th className="px-4 py-3 font-semibold">Unit</th>
                    <th className="px-4 py-3 font-semibold">Reference</th>
                    <th className="px-4 py-3 font-semibold">Flag</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {rows.map((c) => {
                    const prior = entered.get(c.component_code);
                    const unit = prior?.unit ?? c.default_unit ?? "";
                    const range = rangeFor(c.component_code);
                    const options = valueSets.get(c.component_code) ?? [];
                    const priorCoded =
                      prior?.value_codeable_system && prior?.value_codeable_code
                        ? `${prior.value_codeable_system}|${prior.value_codeable_code}|${prior.value_codeable_display ?? ""}`
                        : "";
                    const flag = prior?.interpretation ?? "";
                    const upperFlag = flag.trim().toUpperCase();
                    const rowToneClass = CRITICAL_FLAGS.has(upperFlag)
                      ? "bg-danger-surface/10 hover:bg-danger-surface/20"
                      : ABNORMAL_FLAGS.has(upperFlag)
                        ? "bg-warn-surface/10 hover:bg-warn-surface/20"
                        : "hover:bg-hover/50";
                    return (
                      <tr
                        key={c.component_code}
                        className={`transition-colors ${rowToneClass}`}
                      >
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-medium text-ink">
                              {names.get(c.component_code) ?? c.component_code}
                            </span>
                            <span className="font-mono text-xs text-ink-4">
                              {c.component_code}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-2.5">
                          {options.length > 0 ? (
                            <select
                              aria-label={`Value for ${c.component_code}`}
                              name={`c:|${c.component_system}|${c.component_code}|${encodeURIComponent(
                                names.get(c.component_code) ?? c.component_code,
                              )}`}
                              defaultValue={priorCoded}
                              className="w-44 rounded-[var(--radius-sm)] border border-line-strong bg-sunken px-2.5 py-1.5 text-sm text-ink"
                            >
                              <option value="">Select…</option>
                              {options.map((opt) => (
                                <option
                                  key={`${opt.answer_system}|${opt.answer_code}`}
                                  value={`${opt.answer_system}|${opt.answer_code}|${opt.answer_display}`}
                                >
                                  {opt.answer_display}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <input
                              aria-label={`Value for ${c.component_code}`}
                              // The field name is an untrusted transport key: code, display and unit.
                              // The server re-reads the reference range and display from the database,
                              // so editing this hidden key cannot change a result's abnormal flag.
                              name={`v:|${c.component_system}|${c.component_code}|${encodeURIComponent(
                                names.get(c.component_code) ?? c.component_code,
                              )}|${unit}|${range?.normal_low ?? ""}|${range?.normal_high ?? ""}`}
                              defaultValue={prior?.value_quantity ?? ""}
                              inputMode="decimal"
                              className="w-32 rounded-[var(--radius-sm)] border border-line-strong bg-sunken px-2.5 py-1.5 font-mono text-sm text-ink tabular-nums"
                            />
                          )}
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-ink-3">
                          {unit || "—"}
                        </td>
                        <td className="px-4 py-3 font-mono text-xs tabular-nums text-ink-3">
                          {range
                            ? `${range.normal_low ?? "—"}–${range.normal_high ?? "—"} ${range.unit ?? ""}`.trim()
                            : "—"}
                        </td>
                        <td className="px-4 py-3">
                          {flag ? (
                            <span
                              className={`inline-flex items-center rounded-[var(--radius-sm)] border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] ${flagBadgeClass(flag)}`}
                            >
                              {flag}
                            </span>
                          ) : (
                            <span className="text-xs text-ink-4">—</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="print:hidden flex flex-wrap items-center justify-between gap-3 border-t border-line bg-band/40 px-5 py-3.5">
              <p className="text-xs text-ink-3">
                Saved results stay provisional until signed and released below.
              </p>
              <SubmitButton className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-accent px-4 py-2 text-xs font-semibold hover:bg-accent-hover">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Save results</span>
              </SubmitButton>
            </div>
          </form>
        )}
      </SectionCard>

      {!released && rows.length > 0 && reportId && (
        <SectionCard
          title="Sign and release report"
          titleId="sign-release-heading"
          description="Releasing publishes the report to the patient and the ordering clinician. Abnormal values are flagged by the database, not by this screen."
          className="print:hidden"
        >
          <form action={releaseReport} className="max-w-xl">
            <input type="hidden" name="orderId" value={orderId} />
            <input type="hidden" name="reportId" value={reportId} />
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[220px]">
                <PasswordInput
                  name="stepupPassword"
                  required
                  placeholder="your password"
                  aria-label="Password to sign the report"
                  className="w-full rounded-[var(--radius-sm)] border border-line-strong bg-sunken px-3 py-2 text-sm text-ink placeholder:text-ink-4"
                />
              </div>
              <SubmitButton className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-line-strong bg-raised px-4 py-2 text-xs font-semibold text-ink hover:border-accent-ink/50 hover:bg-hover">
                <Lock
                  className="h-3.5 w-3.5 text-accent-ink"
                  aria-hidden="true"
                />
                <span>Sign and release</span>
              </SubmitButton>
            </div>
          </form>
        </SectionCard>
      )}

      {!released && (order.status === "active" || order.status === "on-hold") && (
        <SectionCard
          title="Order actions"
          titleId="order-actions-heading"
          description="Place this order on hold while awaiting specimen clarification, or reject it with a clinical reason to notify the ordering clinician."
          className="print:hidden"
        >
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-sm)] border border-line bg-band/40 px-4 py-3">
              <div className="min-w-0">
                <p className="text-sm font-medium text-ink">Hold order</p>
                <p className="mt-0.5 text-xs text-ink-3">
                  Pauses processing and notifies the ordering clinician without
                  cancelling the request.
                </p>
              </div>
              <form action={holdLabOrder} className="shrink-0">
                <input type="hidden" name="orderId" value={orderId} />
                <SubmitButton className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-warn/45 bg-warn-surface px-3.5 py-2 text-xs font-semibold text-warn hover:bg-hover">
                  <PauseCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Put on hold</span>
                </SubmitButton>
              </form>
            </div>

            <form
              action={rejectLabOrder}
              className="rounded-[var(--radius-sm)] border border-danger/35 bg-danger-surface/20 px-4 py-3.5"
            >
              <input type="hidden" name="orderId" value={orderId} />
              <label
                htmlFor="rejection-reason"
                className="block text-sm font-medium text-ink"
              >
                Rejection reason
              </label>
              <p className="mt-0.5 text-xs text-ink-3">
                Revokes the order and sends an encrypted reason to the ordering
                clinician (minimum 10 characters).
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <input
                  id="rejection-reason"
                  name="reason"
                  type="text"
                  required
                  minLength={10}
                  placeholder="Specimen hemolyzed / insufficient volume — please recollect"
                  aria-label="Rejection reason"
                  className="min-w-[240px] flex-1 rounded-[var(--radius-sm)] border border-line-strong bg-sunken px-3 py-2 text-sm text-ink placeholder:text-ink-4"
                />
                <SubmitButton className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-danger/45 bg-danger-surface px-4 py-2 text-xs font-semibold text-danger hover:bg-hover">
                  <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reject order</span>
                </SubmitButton>
              </div>
            </form>
          </div>
        </SectionCard>
      )}
    </div>
  );
}
```

## `src/app/(shell)/pharmacy/page.tsx`
```tsx
import { Fragment } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Lock,
  PauseCircle,
  Pill,
  ShieldAlert,
  XCircle,
} from "lucide-react";
import { refusal } from "@/lib/errors";
import { selectedFacility } from "@/lib/facility-context";
import { createServerSupabase } from "@/lib/supabase/server";
import { InboxRefresh } from "@/components/inbox-refresh";
import type { PrescriptionRefillItem } from "@/components/patient/patient-refills-and-adherence";
import { RefillRequestsPanel } from "@/components/refill-requests-panel";
import { Banner } from "@/components/ui/banner";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { SectionCard } from "@/components/ui/section-card";
import { StatGrid, type StatItem } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SubmitButton } from "@/components/ui/submit-button";
import {
  acceptPrescription,
  declinePrescription,
  dispensePrescription,
  holdPrescription,
  reviewPrescriptionRefill,
} from "./actions";
import { DispenseForm } from "./dispense-form";
import { reasonOptions } from "@/lib/pharmacy-ack.mjs";

export const instant = false;

type Row = {
  id: string;
  status: string;
  accepted: boolean;
  priority: string;
  authored_on: string;
  patient_app_id: string;
  pharmacy_display_category: string | null;
};

type Finding = {
  finding_id: string;
  tier: string;
  kind: string;
  a: string;
  b: string | null;
  reason: string | null;
  action: string | null;
};

/**
 * Labels for coded reasons (D6-44). The allowed codes PER FINDING KIND live in
 * `lib/pharmacy-ack.mjs`, mirrored from the Flutter pharmacist screen and validated server-side.
 */
const REASONS: Record<string, string> = {
  prescriber_reviewed: "Prescriber reviewed this combination",
  acted_on_guidance: "Acted on the guidance above",
  benefit_outweighs_risk: "Benefit outweighs the risk for this patient",
  patient_counselled: "Patient counselled on the risk",
  product_identity_confirmed_pack: "Product identity confirmed from the pack",
  product_confirmed_prescriber: "Product confirmed with the prescriber",
};

/** `contraindicated` is a non-overridable hard-stop; only `major` findings are overridable. */
const gatingMajor = (findings: Finding[]) =>
  findings.filter((f) => f.tier === "major");
const hardStopContraindicated = (findings: Finding[]) =>
  findings.filter((f) => f.tier === "contraindicated");

type SafetyState = {
  major: Finding[];
  contraindicated: Finding[];
  digest: string | null;
};

function priorityBadgeClass(priority: string): string {
  const normalized = priority.toLowerCase();
  if (normalized === "stat" || normalized === "urgent") {
    return "border-danger/40 bg-danger-surface text-danger";
  }
  if (normalized === "asap") {
    return "border-warn/40 bg-warn-surface text-warn";
  }
  return "border-line-strong bg-raised text-ink-3";
}

export default async function PharmacyPage({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string; err?: string }>;
}) {
  const sp = await searchParams;
  const supabase = await createServerSupabase();
  const [{ data, error }, { data: mine }, { data: pollSeconds }, activeFacility] =
    await Promise.all([
      supabase.rpc("api_get_pharmacy_inbox", {}),
      // The inbox withholds the drug name until a script is claimed (D6-28/D6-39), and a pharmacist
      // must not dispense blind — so claimed rows get their name from the my-work list, which is
      // exactly the surface that may show it.
      supabase.rpc("api_get_pharmacy_prescriptions", {}),
      supabase.rpc("inbox_poll_interval_seconds"),
      selectedFacility(supabase),
    ]);

  const refillRes = activeFacility?.organization_id
    ? await supabase
        .rpc("api_list_prescription_refills", {
          p_patient_id: null,
          p_facility_id: activeFacility.organization_id,
          p_status: null,
        })
        .then(
          (res) => (res.error ? { data: [] } : res),
          () => ({ data: [] }),
        )
    : { data: [] };
  const refillRequests: PrescriptionRefillItem[] = Array.isArray(refillRes.data)
    ? (refillRes.data as PrescriptionRefillItem[])
    : [];
  const canReviewRefills =
    activeFacility?.role === "doctor" || activeFacility?.role === "pharmacist";

  const pollInterval = Number(pollSeconds ?? 30);
  const names = new Map(
    (
      (mine ?? []) as { id: string; medication_code_display: string | null }[]
    ).map((m) => [m.id, m.medication_code_display]),
  );
  const rows = (data ?? []) as Row[];
  const waiting = rows.filter((r) => !r.accepted).length;

  // The safety check is RECOMPUTED by the dispense RPC under its lock; this read exists only so the
  // pharmacist sees the pair and can record a reason before pressing the button. A failed check is
  // carried as the error message, never as "no findings" — fail-closed, like the RPC.
  const safety = new Map<string, SafetyState | string>();
  await Promise.all(
    rows
      .filter((r) => r.accepted && r.status === "active")
      .map(async (r) => {
        const { data: checked, error: checkError } = await supabase.rpc(
          "api_check_medication_safety",
          { p_medication_request_id: r.id },
        );
        if (checkError) {
          safety.set(r.id, checkError.message);
          return;
        }
        const payload = (checked ?? {}) as {
          findings?: Finding[];
          result_digest?: string | null;
        };
        const found = payload.findings ?? [];
        safety.set(r.id, {
          major: gatingMajor(found),
          contraindicated: hardStopContraindicated(found),
          digest: payload.result_digest ?? null,
        });
      }),
  );

  let readyCount = 0;
  let blockedCount = 0;
  let contraindicatedRxCount = 0;
  let contraindicatedFindingsTotal = 0;
  let checkFailedCount = 0;
  let majorRxCount = 0;
  let majorFindingsTotal = 0;
  for (const r of rows) {
    if (!r.accepted || r.status !== "active") continue;
    const check = safety.get(r.id);
    if (typeof check === "string") {
      blockedCount += 1;
      checkFailedCount += 1;
    } else if (check && check.contraindicated.length > 0) {
      blockedCount += 1;
      contraindicatedRxCount += 1;
      contraindicatedFindingsTotal += check.contraindicated.length;
    } else {
      readyCount += 1;
      if (check && check.major.length > 0) {
        majorRxCount += 1;
        majorFindingsTotal += check.major.length;
      }
    }
  }
  const hasSafetyPostureAlert = blockedCount > 0 || majorRxCount > 0;

  const stats: StatItem[] = [
    {
      label: "Waiting (unclaimed)",
      value: waiting,
      detail: "Medication masked until claimed",
      tone: waiting > 0 ? "warn" : "default",
    },
    {
      label: "Claimed & ready",
      value: readyCount,
      detail: "Ready for safety-checked dispense",
      tone: readyCount > 0 ? "accent" : "default",
    },
    {
      label: "Safety holds",
      value: blockedCount,
      detail: "Contraindicated or check failed",
      tone: blockedCount > 0 ? "danger" : "default",
    },
    {
      label: "Total in inbox",
      value: rows.length,
      detail: "Active routed prescriptions",
      tone: "default",
    },
  ];

  return (
    <div>
      <InboxRefresh intervalSeconds={pollInterval} />

      <PageHeader
        kicker="Dispensary · Clinical Pharmacy"
        title="Pharmacy inbox"
        subtitle={`${waiting} waiting to be claimed · ${rows.length} in the inbox`}
        actions={
          <span className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-line bg-raised px-3 py-1.5 font-mono text-[11px] text-ink-3">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-tide"
            />
            <span>Live · {pollInterval}s</span>
          </span>
        }
      />

      <StatGrid items={stats} />

      {(sp.ok || sp.err || error) && (
        <Banner tone={sp.err || error ? "danger" : "success"}>
          {sp.err
            ? refusal(sp.err)
            : error
              ? refusal(error.message)
              : sp.ok === "accepted"
                ? "Prescription claimed."
                : sp.ok === "held"
                  ? "Prescription placed on hold."
                  : sp.ok === "declined"
                    ? "Prescription declined."
                    : "Dispensed."}
        </Banner>
      )}

      {hasSafetyPostureAlert && (
        <section
          aria-label="Clinical safety posture"
          className={`mb-5 rounded-[var(--radius-md)] border p-4 shadow-[var(--lift-sm)] ${
            blockedCount > 0
              ? "border-danger/50 bg-danger-surface/25"
              : "border-warn/45 bg-warn-surface/25"
          }`}
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex min-w-0 items-start gap-2.5">
              {blockedCount > 0 ? (
                <ShieldAlert
                  className="mt-0.5 h-4 w-4 shrink-0 text-danger"
                  aria-hidden="true"
                />
              ) : (
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0 text-warn"
                  aria-hidden="true"
                />
              )}
              <div className="min-w-0">
                <p
                  className={`font-mono text-[11px] font-semibold uppercase tracking-[0.08em] ${
                    blockedCount > 0 ? "text-danger" : "text-warn"
                  }`}
                >
                  Clinical safety posture ·{" "}
                  {blockedCount > 0
                    ? "Active hard-stop holds"
                    : "Override verification required"}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-2">
                  {blockedCount > 0
                    ? "Contraindicated prescriptions are locked against dispensing at the server — use Hold or Decline to escalate to the prescriber."
                    : "Claimed prescriptions with major interactions require a coded override reason per finding and step-up password verification before dispensing."}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {contraindicatedRxCount > 0 && (
                <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-danger/45 bg-raised px-2.5 py-1 font-mono text-[11px] font-semibold text-danger tabular-nums shadow-[var(--lift-sm)]">
                  <ShieldAlert
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {contraindicatedRxCount} hard-stop
                    {contraindicatedRxCount === 1 ? "" : "s"} (
                    {contraindicatedFindingsTotal} finding
                    {contraindicatedFindingsTotal === 1 ? "" : "s"})
                  </span>
                </span>
              )}
              {checkFailedCount > 0 && (
                <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-danger/45 bg-raised px-2.5 py-1 font-mono text-[11px] font-semibold text-danger tabular-nums shadow-[var(--lift-sm)]">
                  <ShieldAlert
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {checkFailedCount} check unavailable (fail-closed)
                  </span>
                </span>
              )}
              {majorRxCount > 0 && (
                <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-warn/45 bg-raised px-2.5 py-1 font-mono text-[11px] font-semibold text-warn tabular-nums shadow-[var(--lift-sm)]">
                  <AlertTriangle
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {majorRxCount} major override
                    {majorRxCount === 1 ? "" : "s"} ({majorFindingsTotal}{" "}
                    finding{majorFindingsTotal === 1 ? "" : "s"})
                  </span>
                </span>
              )}
            </div>
          </div>
        </section>
      )}

      <SectionCard
        title="Prescription queue"
        titleId="pharmacy-queue-heading"
        description="Medication names remain masked until claimed. Claimed prescriptions undergo an automated clinical safety check before dispensing."
        noPadding
      >
        {rows.length === 0 ? (
          <EmptyState
            icon={<Pill className="h-5 w-5" aria-hidden="true" />}
            title="No prescriptions routed to this pharmacy"
            description="Active prescriptions routed to this dispensary will appear here automatically."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-line bg-band/50 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-3">
                <tr>
                  <th className="px-4 py-3 font-semibold">Patient</th>
                  <th className="px-4 py-3 font-semibold">
                    Medication &amp; category
                  </th>
                  <th className="px-4 py-3 font-semibold">Priority</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {rows.map((r) => {
                  const check = safety.get(r.id);
                  const safetyState =
                    typeof check === "object" && check !== null ? check : null;
                  const findings = safetyState?.major ?? [];
                  const contraindicated = safetyState?.contraindicated ?? [];
                  const checkFailed = typeof check === "string" ? check : null;
                  const formId = `dispense-${r.id}`;
                  return (
                    <Fragment key={r.id}>
                      <tr className="transition-colors hover:bg-hover/60">
                        <td className="px-4 py-3 font-mono text-xs font-medium text-ink tabular-nums">
                          {r.patient_app_id}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap items-center gap-2">
                            {r.accepted ? (
                              <Pill
                                className="h-3.5 w-3.5 shrink-0 text-accent-ink"
                                aria-hidden="true"
                              />
                            ) : (
                              <Lock
                                className="h-3.5 w-3.5 shrink-0 text-ink-4"
                                aria-hidden="true"
                              />
                            )}
                            <span
                              className={
                                r.accepted
                                  ? "font-medium text-ink"
                                  : "text-ink-3"
                              }
                            >
                              {r.accepted
                                ? (names.get(r.id) ??
                                  r.pharmacy_display_category ??
                                  "—")
                                : "—"}
                            </span>
                            {r.pharmacy_display_category && (
                              <span className="rounded-[var(--radius-sm)] border border-line bg-sunken px-1.5 py-0.5 text-[11px] text-ink-3">
                                {r.pharmacy_display_category}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex items-center rounded-[var(--radius-sm)] border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] ${priorityBadgeClass(r.priority)}`}
                          >
                            {r.priority}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge
                            status={r.accepted ? "claimed" : r.status}
                          />
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap items-center gap-2">
                            {!r.accepted && (
                              <form action={acceptPrescription}>
                                <input
                                  type="hidden"
                                  name="requestId"
                                  value={r.id}
                                />
                                <SubmitButton className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-accent px-3 py-1.5 text-xs font-semibold hover:bg-accent-hover">
                                  <CheckCircle2
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                  <span>Accept</span>
                                </SubmitButton>
                              </form>
                            )}
                            {r.accepted &&
                              r.status === "active" &&
                              contraindicated.length === 0 &&
                              !checkFailed && (
                                <DispenseForm
                                  formId={formId}
                                  requestId={r.id}
                                  expectedResultDigest={
                                    safetyState?.digest ?? null
                                  }
                                  action={dispensePrescription}
                                  hasMajorFindings={findings.length > 0}
                                />
                              )}
                            {r.accepted &&
                              r.status === "active" &&
                              contraindicated.length > 0 && (
                                <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-danger/50 bg-danger-surface px-2.5 py-1 text-xs font-semibold text-danger">
                                  <ShieldAlert
                                    className="h-3.5 w-3.5 shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span>Blocked — contact prescriber</span>
                                </span>
                              )}
                          </div>
                        </td>
                      </tr>
                      {checkFailed && (
                        <tr className="bg-danger-surface/30">
                          <td colSpan={5} className="px-4 py-3">
                            <div className="flex items-start gap-2.5 text-xs font-medium text-danger">
                              <ShieldAlert
                                className="mt-0.5 h-4 w-4 shrink-0"
                                aria-hidden="true"
                              />
                              <span>
                                The safety check could not run (
                                {refusal(checkFailed)}). Dispensing stays
                                blocked until it does — the server refuses too.
                              </span>
                            </div>
                          </td>
                        </tr>
                      )}
                      {contraindicated.length > 0 && (
                        <tr className="bg-danger-surface/25">
                          <td colSpan={5} className="px-4 py-4">
                            <div className="rounded-[var(--radius-md)] border border-danger/50 bg-danger-surface/35 p-4">
                              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-danger/25 pb-3">
                                <div className="flex items-start gap-2.5 text-danger">
                                  <ShieldAlert
                                    className="mt-0.5 h-4 w-4 shrink-0"
                                    aria-hidden="true"
                                  />
                                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.06em] leading-relaxed">
                                    CLINICAL HARD-STOP · DISPENSE BLOCKED
                                  </p>
                                </div>
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span className="inline-flex items-center rounded-[var(--radius-sm)] border border-danger/45 bg-raised px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-danger tabular-nums">
                                    {contraindicated.length} contraindicated
                                  </span>
                                  <span className="inline-flex items-center rounded-[var(--radius-sm)] border border-danger/40 bg-danger-surface px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-danger">
                                    Non-overridable
                                  </span>
                                </div>
                              </div>
                              <ul className="grid gap-2.5">
                                {contraindicated.map((f) => (
                                  <li
                                    key={f.finding_id}
                                    className="rounded-[var(--radius-sm)] border border-danger/45 bg-raised p-3.5 shadow-[var(--lift-sm)]"
                                  >
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                      <p className="text-sm font-semibold text-danger">
                                        {f.b ? `${f.a} + ${f.b}` : f.a}
                                      </p>
                                      <span className="inline-flex items-center rounded-[var(--radius-sm)] border border-danger/40 bg-danger-surface px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-danger">
                                        {f.tier} · {f.kind}
                                      </span>
                                    </div>
                                    {(f.reason || f.action) && (
                                      <dl className="mt-2.5 grid gap-2 border-t border-line pt-2.5 sm:grid-cols-2">
                                        {f.reason && (
                                          <div>
                                            <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-ink-4">
                                              Clinical mechanism
                                            </dt>
                                            <dd className="mt-0.5 text-xs leading-relaxed text-ink-2">
                                              {f.reason}
                                            </dd>
                                          </div>
                                        )}
                                        {f.action && (
                                          <div>
                                            <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-danger">
                                              Recommended action
                                            </dt>
                                            <dd className="mt-0.5 text-xs leading-relaxed text-ink-2">
                                              {f.action}
                                            </dd>
                                          </div>
                                        )}
                                      </dl>
                                    )}
                                  </li>
                                ))}
                              </ul>
                              <div className="mt-3 flex items-start gap-2 rounded-[var(--radius-sm)] border border-danger/40 bg-raised px-3.5 py-2.5 text-xs text-ink-2 shadow-[var(--lift-sm)]">
                                <AlertTriangle
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-danger"
                                  aria-hidden="true"
                                />
                                <p className="leading-relaxed">
                                  <span className="font-semibold text-danger">
                                    Prescriber escalation required:
                                  </span>{" "}
                                  Use{" "}
                                  <span className="font-semibold text-ink">
                                    Hold
                                  </span>{" "}
                                  or{" "}
                                  <span className="font-semibold text-ink">
                                    Decline
                                  </span>{" "}
                                  below to notify the ordering clinician and
                                  request an alternative therapy.
                                </p>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                      {findings.length > 0 && contraindicated.length === 0 && (
                        <tr className="bg-warn-surface/20">
                          <td colSpan={5} className="px-4 py-4">
                            <div className="rounded-[var(--radius-md)] border border-warn/45 bg-warn-surface/25 p-4">
                              <div className="mb-3 border-b border-warn/25 pb-3">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div className="flex items-start gap-2.5 text-warn">
                                    <ShieldAlert
                                      className="mt-0.5 h-4 w-4 shrink-0"
                                      aria-hidden="true"
                                    />
                                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.06em] leading-relaxed">
                                      Major interaction override ·{" "}
                                      {findings.length} finding
                                      {findings.length === 1 ? "" : "s"}
                                    </p>
                                  </div>
                                  <span className="inline-flex items-center rounded-[var(--radius-sm)] border border-warn/40 bg-raised px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-warn">
                                    2-step verification
                                  </span>
                                </div>
                                <ol className="mt-2.5 grid gap-2 sm:grid-cols-2">
                                  <li className="rounded-[var(--radius-sm)] border border-warn/35 bg-raised px-3 py-2 text-xs text-ink-2">
                                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-warn">
                                      Step 1 · Override reason
                                    </span>
                                    <p className="mt-0.5 leading-relaxed">
                                      Select a mandatory clinical override
                                      reason for each interaction below (add an
                                      optional rationale note in the dispense
                                      bar if needed).
                                    </p>
                                  </li>
                                  <li className="rounded-[var(--radius-sm)] border border-warn/35 bg-raised px-3 py-2 text-xs text-ink-2">
                                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-warn">
                                      Step 2 · Step-up sign-off
                                    </span>
                                    <p className="mt-0.5 leading-relaxed">
                                      Verify identity with your password in the
                                      dispense bar above and click{" "}
                                      <span className="font-semibold text-ink">
                                        Dispense
                                      </span>
                                      .
                                    </p>
                                  </li>
                                </ol>
                              </div>
                              <ul className="grid gap-3">
                                {findings.map((f) => {
                                  const pairLabel = f.b
                                    ? `${f.a} + ${f.b}`
                                    : f.a;
                                  const selectId = `ack-${r.id}-${f.finding_id}`;
                                  return (
                                    <li
                                      key={f.finding_id}
                                      className="rounded-[var(--radius-sm)] border border-warn/40 bg-raised p-3.5 shadow-[var(--lift-sm)]"
                                    >
                                      <div className="flex flex-wrap items-center justify-between gap-2">
                                        <p className="text-sm font-semibold text-ink">
                                          {pairLabel}
                                        </p>
                                        <span className="inline-flex items-center rounded-[var(--radius-sm)] border border-warn/40 bg-warn-surface px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-warn">
                                          {f.tier} · {f.kind}
                                        </span>
                                      </div>
                                      {(f.reason || f.action) && (
                                        <dl className="mt-2 grid gap-2 border-t border-line pt-2 sm:grid-cols-2">
                                          {f.reason && (
                                            <div>
                                              <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-ink-4">
                                                Clinical mechanism
                                              </dt>
                                              <dd className="mt-0.5 text-xs leading-relaxed text-ink-2">
                                                {f.reason}
                                              </dd>
                                            </div>
                                          )}
                                          {f.action && (
                                            <div>
                                              <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-warn">
                                                Recommended action
                                              </dt>
                                              <dd className="mt-0.5 text-xs leading-relaxed text-ink-2">
                                                {f.action}
                                              </dd>
                                            </div>
                                          )}
                                        </dl>
                                      )}
                                      <div className="mt-3">
                                        <label
                                          htmlFor={selectId}
                                          className="block font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-warn"
                                        >
                                          Mandatory override reason
                                          <span className="sr-only">
                                            {" "}
                                            for {pairLabel}
                                          </span>
                                        </label>
                                        <select
                                          id={selectId}
                                          form={formId}
                                          name={`ack:${f.finding_id}`}
                                          required
                                          defaultValue=""
                                          className="mt-1 w-full max-w-md rounded-[var(--radius-sm)] border border-warn/50 bg-sunken px-2.5 py-1.5 text-xs text-ink"
                                        >
                                          <option value="" disabled>
                                            Record why this is being dispensed…
                                          </option>
                                          {reasonOptions(f.kind).map((code) => (
                                            <option key={code} value={code}>
                                              {REASONS[code]}
                                            </option>
                                          ))}
                                        </select>
                                      </div>
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          </td>
                        </tr>
                      )}
                      {r.accepted && r.status === "active" && (
                        <tr className="bg-sunken/35">
                          <td colSpan={5} className="px-4 py-2">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-4">
                                Order disposition
                              </span>
                              <div className="flex flex-wrap items-start gap-2">
                                <form action={holdPrescription}>
                                  <input
                                    type="hidden"
                                    name="requestId"
                                    value={r.id}
                                  />
                                  <SubmitButton className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-warn/40 bg-warn-surface px-2.5 py-1 text-xs font-semibold text-warn hover:bg-hover">
                                    <PauseCircle
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                    <span>Hold</span>
                                  </SubmitButton>
                                </form>
                                <details className="group">
                                  <summary className="inline-flex cursor-pointer list-none items-center gap-1 rounded-[var(--radius-sm)] border border-danger/40 bg-danger-surface px-2.5 py-1 text-xs font-semibold text-danger transition-colors hover:bg-hover [&::-webkit-details-marker]:hidden">
                                    <XCircle
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                    <span>Decline</span>
                                  </summary>
                                  <form
                                    action={declinePrescription}
                                    className="mt-2 flex flex-wrap items-center gap-1.5"
                                  >
                                    <input
                                      type="hidden"
                                      name="requestId"
                                      value={r.id}
                                    />
                                    <input
                                      name="reason"
                                      type="text"
                                      required
                                      minLength={10}
                                      placeholder="Decline reason (min 10 chars)"
                                      aria-label="Decline reason"
                                      className="w-48 rounded-[var(--radius-sm)] border border-line-strong bg-sunken px-2 py-1 text-xs text-ink placeholder:text-ink-4"
                                    />
                                    <SubmitButton className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-danger/45 bg-danger-surface px-2.5 py-1 text-xs font-semibold text-danger hover:bg-hover">
                                      <span>Confirm decline</span>
                                    </SubmitButton>
                                  </form>
                                </details>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </SectionCard>

      {activeFacility?.organization_id && (
        <div className="mt-6">
          <RefillRequestsPanel
            facilityId={activeFacility.organization_id}
            refills={refillRequests}
            canReview={canReviewRefills}
            onReviewAction={reviewPrescriptionRefill}
          />
        </div>
      )}
    </div>
  );
}
```

## `src/app/(shell)/billing/page.tsx`
```tsx
import Link from "next/link";
import { ArrowUpRight, Filter, Receipt } from "lucide-react";
import { selectedFacility } from "@/lib/facility-context";
import { createServerSupabase } from "@/lib/supabase/server";
import { refusal } from "@/lib/errors";
import { formatMoney } from "@/lib/money.mjs";
import {
  BillingExportControls,
  type BillingInvoiceExportRow,
} from "@/components/billing-export-controls";
import { Banner } from "@/components/ui/banner";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { SectionCard } from "@/components/ui/section-card";
import { StatGrid, type StatItem } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/ui/status-badge";

export const instant = false;

const ESTIMATED_RAILS_RATE = 0.025;

type Invoice = {
  id: string;
  number: string;
  status: string;
  patient_id: string;
  patient_label: string | null;
  total: number;
  amount_paid: number;
  currency: string;
  created_at: string;
};

const STATUS_FILTERS: readonly { value: string | null; label: string }[] = [
  { value: null, label: "All" },
  { value: "draft", label: "Draft" },
  { value: "issued", label: "Issued" },
  { value: "partially_paid", label: "Partially paid" },
  { value: "paid", label: "Paid" },
  { value: "void", label: "Void" },
];

export default async function BillingPage({
  searchParams,
}: {
  searchParams: Promise<{ err?: string; status?: string }>;
}) {
  const sp = await searchParams;
  const supabase = await createServerSupabase();

  const facility = await selectedFacility(supabase);
  const facilityName = facility?.name ?? "No facility";
  const activeStatus =
    STATUS_FILTERS.find((f) => f.value !== null && f.value === sp.status)?.value ?? null;

  const { data, error } = facility
    ? await supabase.rpc("api_list_invoices", {
        p_organization_id: facility.id,
        p_status: activeStatus,
      })
    : { data: [] as Invoice[], error: null };

  const invoices = (data ?? []) as Invoice[];
  const nonVoid = invoices.filter((i) => i.status !== "void");
  const totalBilled = nonVoid.reduce((sum, i) => sum + Number(i.total), 0);
  const collected = nonVoid.reduce((sum, i) => sum + Number(i.amount_paid), 0);
  const outstanding = nonVoid.reduce(
    (sum, i) => sum + Number(i.total) - Number(i.amount_paid),
    0,
  );

  const collectionRatePct =
    totalBilled > 0
      ? Math.max(0, Math.min(100, (collected / totalBilled) * 100))
      : 0;
  const estimatedRailsFee = Math.round(collected * ESTIMATED_RAILS_RATE * 100) / 100;
  const estimatedNetPayout = Math.round((collected - estimatedRailsFee) * 100) / 100;
  const statementDate = new Date().toISOString().slice(0, 10);

  const exportRows: BillingInvoiceExportRow[] = invoices.map((i) => ({
    number: i.number,
    status: i.status,
    created_at: i.created_at,
    total: Number(i.total),
    amount_paid: Number(i.amount_paid),
    currency: i.currency,
  }));

  const activeFilterLabel =
    STATUS_FILTERS.find((f) => f.value === activeStatus)?.label ?? "All";

  const stats: StatItem[] = [
    {
      label: "Total billed",
      value: formatMoney(totalBilled, "PKR"),
      detail: "excluding voided invoices",
    },
    {
      label: "Collected",
      value: formatMoney(collected, "PKR"),
      detail: "recorded payments",
      tone: "accent",
    },
    {
      label: "Outstanding",
      value: formatMoney(outstanding, "PKR"),
      detail: "balance remaining",
      tone: outstanding > 0 ? "warn" : "default",
    },
    {
      label: "Invoices",
      value: invoices.length,
      detail: activeStatus ? `filtered: ${activeFilterLabel}` : "all statuses",
    },
  ];

  return (
    <div>
      <section
        aria-label="Printable billing statement header"
        className="hidden print:block mb-6 border-b border-line-strong pb-4"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-3">
              Wumi Health · Billing Statement
            </p>
            <h2 className="mt-1 text-lg font-semibold text-ink">{facilityName}</h2>
          </div>
          <div className="text-right font-mono text-xs text-ink-2">
            <p>Statement Date: {statementDate}</p>
            <p>Status Filter: {activeFilterLabel}</p>
          </div>
        </div>
        <dl className="mt-4 grid grid-cols-4 gap-4 border-t border-line pt-3 text-xs">
          <div>
            <dt className="text-ink-3">Total Billed</dt>
            <dd className="mt-0.5 font-mono font-semibold tabular-nums text-ink">
              {formatMoney(totalBilled, "PKR")}
            </dd>
          </div>
          <div>
            <dt className="text-ink-3">Collected</dt>
            <dd className="mt-0.5 font-mono font-semibold tabular-nums text-ink">
              {formatMoney(collected, "PKR")}
            </dd>
          </div>
          <div>
            <dt className="text-ink-3">Est. 2.5% Rails Fee</dt>
            <dd className="mt-0.5 font-mono font-semibold tabular-nums text-ink">
              {formatMoney(estimatedRailsFee, "PKR")}
            </dd>
          </div>
          <div>
            <dt className="text-ink-3">Est. Net Payout</dt>
            <dd className="mt-0.5 font-mono font-semibold tabular-nums text-ink">
              {formatMoney(estimatedNetPayout, "PKR")}
            </dd>
          </div>
        </dl>
      </section>

      <PageHeader
        kicker="Finance & Revenue"
        title="Billing"
        subtitle={`${facilityName} · every invoice is a draft until issued, and issued invoices never change — corrections are a void and a new invoice.`}
        actions={
          <>
            <BillingExportControls invoices={exportRows} />
            <Link
              href="/queue"
              className="print:hidden inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-line-strong bg-raised px-3.5 py-2 text-xs font-semibold text-ink-2 transition-colors hover:bg-hover hover:text-ink"
            >
              <span>Front desk queue</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/rails"
              className="print:hidden inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-line-strong bg-raised px-3.5 py-2 text-xs font-semibold text-ink-2 transition-colors hover:bg-hover hover:text-ink"
            >
              <span>Rails ledger</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </>
        }
      />

      {sp.err && <Banner tone="warn">{refusal(sp.err)}</Banner>}
      {error && <Banner tone="danger">{refusal(error.message)}</Banner>}

      <StatGrid items={stats} />

      <section
        aria-labelledby="billing-rails-breakdown-heading"
        className="mb-6 rounded-[var(--radius-md)] border border-line bg-raised px-5 py-4 shadow-[var(--lift-sm)] print:break-inside-avoid"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              id="billing-rails-breakdown-heading"
              className="text-xs font-semibold uppercase tracking-[0.1em] text-ink-3"
            >
              Wumi Rails revenue &amp; net payout breakdown
            </h2>
          </div>
          <Link
            href="/rails"
            className="print:hidden inline-flex items-center gap-1 text-xs font-semibold text-accent-ink underline-offset-2 hover:underline"
          >
            <span>View settlement batches</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <dl className="mt-3 grid gap-4 sm:grid-cols-3">
          <div className="rounded-[var(--radius-sm)] border border-line bg-sunken/60 px-3.5 py-2.5">
            <dt className="text-xs text-ink-3">Collection rate</dt>
            <dd className="mt-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono text-base font-semibold tabular-nums text-ink">
                  {collectionRatePct.toFixed(1)}%
                </span>
                <span className="font-mono text-[11px] text-ink-3 tabular-nums">
                  {formatMoney(collected, "PKR")} / {formatMoney(totalBilled, "PKR")}
                </span>
              </div>
              <div
                aria-hidden="true"
                className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-sunken border border-line"
              >
                <div
                  className="h-full bg-tide transition-all"
                  style={{ width: `${collectionRatePct}%` }}
                />
              </div>
            </dd>
          </div>

          <div className="rounded-[var(--radius-sm)] border border-line bg-sunken/60 px-3.5 py-2.5">
            <dt className="text-xs text-ink-3">Estimated 2.5% Rails fee</dt>
            <dd className="mt-1">
              <span className="block font-mono text-base font-semibold tabular-nums text-accent-ink">
                {formatMoney(estimatedRailsFee, "PKR")}
              </span>
              <span className="mt-1 block text-[11px] text-ink-3">
                accrued on recorded collections
              </span>
            </dd>
          </div>

          <div className="rounded-[var(--radius-sm)] border border-line bg-sunken/60 px-3.5 py-2.5">
            <dt className="text-xs text-ink-3">Estimated net clinic payout</dt>
            <dd className="mt-1">
              <span className="block font-mono text-base font-semibold tabular-nums text-tide">
                {formatMoney(estimatedNetPayout, "PKR")}
              </span>
              <span className="mt-1 block text-[11px] text-ink-3">
                97.5% retained by facility
              </span>
            </dd>
          </div>
        </dl>
      </section>

      <div className="print:hidden mb-6 flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-md)] border border-line bg-band/50 px-4 py-3">
        <p className="text-xs leading-relaxed text-ink-3">
          Invoices open from the{" "}
          <Link
            href="/queue"
            className="font-medium text-accent-ink underline-offset-2 hover:underline"
          >
            front desk queue
          </Link>
          : bill the visit that actually happened, so a line always traces to a patient and an
          appointment.
        </p>
      </div>

      <nav
        aria-label="Filter invoices by status"
        className="print:hidden mb-5 flex flex-wrap items-center gap-2"
      >
        <span className="inline-flex items-center gap-1.5 pe-1 text-xs font-medium text-ink-4">
          <Filter className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Status</span>
        </span>
        {STATUS_FILTERS.map((filter) => {
          const isActive = activeStatus === filter.value;
          const href = filter.value ? `/billing?status=${filter.value}` : "/billing";
          return (
            <Link
              key={filter.label}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={
                isActive
                  ? "inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-semibold transition-colors hover:bg-accent-hover"
                  : "inline-flex items-center rounded-full border border-line bg-raised px-3 py-1 text-xs font-medium text-ink-3 transition-colors hover:border-line-strong hover:bg-hover hover:text-ink"
              }
            >
              {filter.label}
            </Link>
          );
        })}
      </nav>

      <SectionCard
        title="Invoices"
        titleId="invoices-heading"
        description={
          activeStatus
            ? `Showing ${invoices.length} ${activeFilterLabel.toLowerCase()} invoice${invoices.length === 1 ? "" : "s"}.`
            : `Showing ${invoices.length} invoice${invoices.length === 1 ? "" : "s"} for this facility.`
        }
        noPadding
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line bg-sunken/60 text-xs uppercase tracking-wide text-ink-4">
              <tr>
                {["Invoice", "Patient", "Status", "Total", "Paid", "Outstanding", ""].map((h) => (
                  <th
                    key={h}
                    className={`px-4 py-3 font-medium ${h === "" ? "print:hidden" : ""}`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {invoices.map((i) => (
                <tr key={i.id} className="transition-colors hover:bg-hover/60">
                  <td className="px-4 py-3 font-mono text-xs font-medium text-ink">{i.number}</td>
                  <td className="px-4 py-3 text-ink-2">{i.patient_label ?? "—"}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={i.status} />
                  </td>
                  <td className="px-4 py-3 font-mono tabular-nums text-ink">
                    {formatMoney(i.total, i.currency)}
                  </td>
                  <td className="px-4 py-3 font-mono tabular-nums text-ink-3">
                    {formatMoney(i.amount_paid, i.currency)}
                  </td>
                  <td className="px-4 py-3 font-mono font-medium tabular-nums text-ink">
                    {formatMoney(Number(i.total) - Number(i.amount_paid), i.currency)}
                  </td>
                  <td className="print:hidden px-4 py-3 text-right">
                    <Link
                      href={`/billing/${i.id}`}
                      className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-line px-2.5 py-1 text-xs font-medium text-accent-ink transition-colors hover:border-line-strong hover:bg-raised"
                    >
                      open
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </td>
                </tr>
              ))}
              {invoices.length === 0 && (
                <tr>
                  <td colSpan={7}>
                    <EmptyState
                      icon={<Receipt className="h-5 w-5" aria-hidden="true" />}
                      title="No invoices yet."
                      description={
                        activeStatus
                          ? `No ${activeFilterLabel.toLowerCase()} invoices found for this facility.`
                          : "Open a visit from the front desk queue to create the first invoice."
                      }
                      actionHref={activeStatus ? "/billing" : "/queue"}
                      actionLabel={activeStatus ? "Show all invoices" : "Open front desk queue"}
                    />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}
```

## `src/app/(shell)/rails/page.tsx`
```tsx
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Landmark, Layers, ShieldCheck } from "lucide-react";
import { selectedFacility } from "@/lib/facility-context";
import { createServerSupabase } from "@/lib/supabase/server";
import { refusal } from "@/lib/errors";
import { formatMoney } from "@/lib/money.mjs";
import {
  RailsSettlementControls,
  type LedgerEntryRow,
  type ReconciliationStatus,
  type SettlementBatch,
} from "@/components/rails-settlement-controls";
import { Banner } from "@/components/ui/banner";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { SectionCard } from "@/components/ui/section-card";
import { StatGrid, type StatItem } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/ui/status-badge";

export const instant = false;

type Ledger = {
  rate: number;
  totals: { entries: number; base: number; fees: number };
  entries: LedgerEntryRow[];
};

type PersistedSettlementBatch = {
  id: string;
  period_kind: string;
  period_start: string;
  period_end: string;
  payment_count: number;
  gross_collected: number;
  platform_fee: number;
  rounding_adjustment: number;
  net_payable: number;
  status: string;
};

const RECONCILIATION_META: Record<
  ReconciliationStatus | "exception",
  { label: string; badgeClass: string }
> = {
  settled: {
    label: "Settled",
    badgeClass: "bg-success-surface text-success border-success/35",
  },
  reconciled: {
    label: "Reconciled",
    badgeClass: "bg-accent-surface text-accent-ink border-accent-ink/35",
  },
  pending_review: {
    label: "Pending review",
    badgeClass: "bg-warn-surface text-warn border-warn/35",
  },
  exception: {
    label: "Exception",
    badgeClass: "bg-danger-surface text-danger border-danger/35",
  },
};

function parsePersistedBatches(raw: unknown): PersistedSettlementBatch[] {
  if (!raw || typeof raw !== "object") return [];
  const list = (raw as { batches?: unknown }).batches;
  if (!Array.isArray(list)) return [];
  const out: PersistedSettlementBatch[] = [];
  for (const item of list) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const id = typeof row.id === "string" ? row.id : "";
    const periodStart = typeof row.period_start === "string" ? row.period_start : "";
    if (!id || !periodStart) continue;
    out.push({
      id,
      period_kind: String(row.period_kind ?? "daily"),
      period_start: periodStart,
      period_end: String(row.period_end ?? periodStart),
      payment_count: Number(row.payment_count ?? 0),
      gross_collected: Number(row.gross_collected ?? 0),
      platform_fee: Number(row.platform_fee ?? 0),
      rounding_adjustment: Number(row.rounding_adjustment ?? 0),
      net_payable: Number(row.net_payable ?? 0),
      status: String(row.status ?? "reconciled"),
    });
  }
  return out;
}

function buildSettlementBatches(
  entries: LedgerEntryRow[],
  rate: number,
): SettlementBatch[] {
  const byDay = new Map<string, LedgerEntryRow[]>();
  for (const entry of entries) {
    const day = entry.accrued_at.slice(0, 10);
    const list = byDay.get(day);
    if (list) list.push(entry);
    else byDay.set(day, [entry]);
  }

  return Array.from(byDay.entries())
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([day, group]) => {
      const gross = group.reduce((sum, e) => sum + Number(e.base_amount), 0);
      const railsFee = group.reduce((sum, e) => sum + Number(e.fee_amount), 0);
      const netPayout = gross - railsFee;

      const allSettled = group.every(
        (e) => e.status === "settled" || e.status === "paid",
      );
      const allReconciled = group.every((e) => {
        const expected = Math.round(Number(e.base_amount) * rate * 100) / 100;
        const statusOk =
          e.status === "accrued" ||
          e.status === "invoiced" ||
          e.status === "settled" ||
          e.status === "paid";
        return statusOk && Math.abs(Number(e.fee_amount) - expected) <= 0.05;
      });

      const reconciliationStatus: ReconciliationStatus = allSettled
        ? "settled"
        : allReconciled
          ? "reconciled"
          : "pending_review";

      return {
        batchId: `STL-${day}`,
        date: day,
        entryCount: group.length,
        gross,
        railsFee,
        netPayout,
        reconciliationStatus,
      };
    });
}

export default async function RailsPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string; ok?: string; err?: string }>;
}) {
  const sp = await searchParams;
  const isBatchesView = sp.view === "batches";

  const supabase = await createServerSupabase();
  const facility = await selectedFacility(supabase);

  const [{ data, error }, { data: persistedBatchesRaw }] = facility
    ? await Promise.all([
        supabase.rpc("api_get_rails_ledger", {
          p_organization_id: facility.id,
        }),
        supabase
          .rpc("api_list_settlement_batches", {
            p_organization_id: facility.id,
            p_limit: 30,
          })
          .then(
            (res) => (res.error ? { data: null } : res),
            () => ({ data: null }),
          ),
      ])
    : [{ data: null, error: null }, { data: null }];

  const ledger = data as Ledger | null;
  const totals = ledger?.totals;
  const entries = ledger?.entries ?? [];
  const rate = ledger?.rate ?? 0.025;
  const ratePct = (rate * 100).toFixed(1);
  const facilityName = facility?.name ?? "No facility";

  const totalGross = Number(totals?.base ?? 0);
  const totalFees = Number(totals?.fees ?? 0);
  const netClinicPayout = totalGross - totalFees;
  const batches = buildSettlementBatches(entries, rate);
  const persistedBatches = parsePersistedBatches(persistedBatchesRaw);
  const statementDate = new Date().toISOString().slice(0, 10);

  const payoutSharePct =
    totalGross > 0
      ? Math.max(0, Math.min(100, (netClinicPayout / totalGross) * 100))
      : 0;
  const feeSharePct =
    totalGross > 0
      ? Math.max(0, Math.min(100 - payoutSharePct, (totalFees / totalGross) * 100))
      : 0;

  const stats: StatItem[] = [
    {
      label: "Take rate",
      value: `${ratePct}%`,
      detail: "configured platform rate",
    },
    {
      label: "Volume",
      value: ledger ? formatMoney(totalGross, "PKR") : "—",
      detail: "recorded payment base",
    },
    {
      label: "Take",
      value: ledger ? formatMoney(totalFees, "PKR") : "—",
      detail: "accrued rails fee",
      tone: "accent",
    },
    {
      label: "Entries",
      value: ledger ? String(totals?.entries ?? 0) : "—",
      detail: "immutable ledger rows",
    },
  ];

  return (
    <div>
      <section
        aria-label="Printable settlement statement header"
        className="hidden print:block mb-6 border-b border-line-strong pb-4"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-3">
              Wumi Health · Platform Rails Statement
            </p>
            <h2 className="mt-1 text-lg font-semibold text-ink">
              {facilityName}
            </h2>
          </div>
          <div className="text-right font-mono text-xs text-ink-2">
            <p>Statement Date: {statementDate}</p>
            <p>Take Rate: {ratePct}%</p>
          </div>
        </div>
        <dl className="mt-4 grid grid-cols-3 gap-4 border-t border-line pt-3 text-xs">
          <div>
            <dt className="text-ink-3">Gross Collections</dt>
            <dd className="mt-0.5 font-mono font-semibold tabular-nums text-ink">
              {formatMoney(totalGross, "PKR")}
            </dd>
          </div>
          <div>
            <dt className="text-ink-3">{ratePct}% Wumi Rails Fee</dt>
            <dd className="mt-0.5 font-mono font-semibold tabular-nums text-ink">
              {formatMoney(totalFees, "PKR")}
            </dd>
          </div>
          <div>
            <dt className="text-ink-3">Net Clinic Payout</dt>
            <dd className="mt-0.5 font-mono font-semibold tabular-nums text-ink">
              {formatMoney(netClinicPayout, "PKR")}
            </dd>
          </div>
        </dl>
      </section>

      <PageHeader
        kicker="Platform Rails"
        title={isBatchesView ? "Settlement batches" : "Rails ledger"}
        subtitle={
          isBatchesView
            ? `${facilityName} · reconciled daily rollups and itemized clinic payout breakdown at ${ratePct}%.`
            : `${facilityName} · the take accrues with the payment that caused it, and entries are never edited or deleted.`
        }
        actions={
          <>
            {isBatchesView ? (
              <Link
                href="/rails"
                className="print:hidden inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-line-strong bg-raised px-3.5 py-2 text-xs font-semibold text-ink-2 transition-colors hover:bg-hover hover:text-ink"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ledger entries</span>
              </Link>
            ) : (
              <Link
                href="/rails?view=batches"
                className="print:hidden inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-accent px-3.5 py-2 text-xs font-semibold text-accent-fg shadow-[var(--lift-sm)] transition-colors hover:bg-accent-hover"
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Settlement batches</span>
              </Link>
            )}
            <RailsSettlementControls
              facilityName={facilityName}
              rate={rate}
              batches={batches}
              entries={entries}
            />
            <Link
              href="/billing"
              className="print:hidden inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-line-strong bg-raised px-3.5 py-2 text-xs font-semibold text-ink-2 transition-colors hover:bg-hover hover:text-ink"
            >
              <span>Open billing</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </>
        }
      />

      {error && <Banner tone="danger">{refusal(error.message)}</Banner>}
      {sp.err && <Banner tone="danger">{refusal(sp.err)}</Banner>}
      {sp.ok && <Banner tone="success">Settlement update saved.</Banner>}

      <StatGrid items={stats} />

      <section
        aria-labelledby="rails-settlement-summary-heading"
        className="mb-8 rounded-[var(--radius-md)] border border-line bg-raised p-5 shadow-[var(--lift-sm)] print:break-inside-avoid"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              id="rails-settlement-summary-heading"
              className="text-sm font-semibold text-ink"
            >
              Settlement summary &amp; reconciliation
            </h2>
            <p className="mt-0.5 text-xs text-ink-3">
              Gross collections split between net clinic payout and the {ratePct}% Wumi Rails fee.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-line bg-sunken px-2.5 py-1 font-mono text-[11px] font-medium text-ink-2">
            <ShieldCheck className="h-3.5 w-3.5 text-tide" aria-hidden="true" />
            <span>
              {batches.length > 0
                ? `${batches.length} daily rollup${batches.length === 1 ? "" : "s"}`
                : "Awaiting first recorded payment"}
            </span>
          </span>
        </div>

        <dl className="mt-4 grid gap-4 sm:grid-cols-3">
          <div className="rounded-[var(--radius-sm)] border border-line bg-sunken/60 px-4 py-3">
            <dt className="text-xs font-medium text-ink-3">Gross collections</dt>
            <dd className="mt-1 font-mono text-lg font-semibold tabular-nums text-ink">
              {ledger ? formatMoney(totalGross, "PKR") : "—"}
            </dd>
          </div>
          <div className="rounded-[var(--radius-sm)] border border-line bg-sunken/60 px-4 py-3">
            <dt className="text-xs font-medium text-ink-3">
              −{ratePct}% Wumi Rails fee
            </dt>
            <dd className="mt-1 font-mono text-lg font-semibold tabular-nums text-accent-ink">
              {ledger ? formatMoney(totalFees, "PKR") : "—"}
            </dd>
          </div>
          <div className="rounded-[var(--radius-sm)] border border-line bg-sunken/60 px-4 py-3">
            <dt className="text-xs font-medium text-ink-3">Net clinic payout</dt>
            <dd className="mt-1 font-mono text-lg font-semibold tabular-nums text-tide">
              {ledger ? formatMoney(netClinicPayout, "PKR") : "—"}
            </dd>
          </div>
        </dl>

        <div className="mt-4">
          <div
            aria-hidden="true"
            className="flex h-2.5 w-full overflow-hidden rounded-full bg-sunken border border-line"
          >
            {totalGross > 0 && (
              <>
                <div
                  className="h-full bg-tide transition-all"
                  style={{ width: `${payoutSharePct}%` }}
                />
                <div
                  className="h-full min-w-[4px] bg-accent transition-all"
                  style={{ width: `${feeSharePct}%` }}
                />
              </>
            )}
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-3">
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-tide"
              />
              <span>
                Clinic payout ({totalGross > 0 ? `${payoutSharePct.toFixed(1)}%` : `${(100 - rate * 100).toFixed(1)}%`})
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-accent"
              />
              <span>
                Wumi Rails fee ({totalGross > 0 ? `${feeSharePct.toFixed(1)}%` : `${ratePct}%`})
              </span>
            </span>
          </div>
        </div>
      </section>

      {isBatchesView ? (
        <>
          {persistedBatches.length > 0 && (
            <SectionCard
              title="Closed period statements"
              titleId="rails-persisted-batches-heading"
              description="Immutable period statements finalized in the settlement ledger."
              noPadding
              className="mb-8"
            >
              <div
                tabIndex={0}
                aria-label="Closed period statements"
                className="overflow-x-auto"
              >
                <div className="min-w-[820px]">
                  <div
                    aria-hidden="true"
                    className="grid grid-cols-12 items-center gap-3 border-b border-line bg-sunken/60 px-4 py-3 text-xs font-medium uppercase tracking-wide text-ink-3"
                  >
                    <div className="col-span-2 whitespace-nowrap">Period</div>
                    <div className="col-span-1 whitespace-nowrap">Cadence</div>
                    <div className="col-span-1 whitespace-nowrap text-right">Txns</div>
                    <div className="col-span-2 whitespace-nowrap text-right">Gross</div>
                    <div className="col-span-2 whitespace-nowrap text-right">Platform fee</div>
                    <div className="col-span-2 whitespace-nowrap pr-6 text-right">Net payable</div>
                    <div className="col-span-2 whitespace-nowrap pl-4 text-right">Status</div>
                  </div>
                  <ul className="divide-y divide-line text-sm">
                    {persistedBatches.map((batch) => {
                      const statusKey =
                        batch.status === "settled" ||
                        batch.status === "reconciled" ||
                        batch.status === "exception"
                          ? batch.status
                          : "pending_review";
                      const meta = RECONCILIATION_META[statusKey];
                      return (
                        <li
                          key={batch.id}
                          className="grid grid-cols-12 items-center gap-3 px-4 py-3 transition-colors hover:bg-hover/60 print:break-inside-avoid"
                        >
                          <div className="col-span-2 whitespace-nowrap font-mono text-xs font-semibold text-ink">
                            {batch.period_start === batch.period_end
                              ? batch.period_start
                              : `${batch.period_start} – ${batch.period_end}`}
                          </div>
                          <div className="col-span-1 whitespace-nowrap font-mono text-xs uppercase text-ink-3">
                            {batch.period_kind}
                          </div>
                          <div className="col-span-1 whitespace-nowrap text-right font-mono text-xs tabular-nums text-ink-2">
                            {batch.payment_count}
                          </div>
                          <div className="col-span-2 whitespace-nowrap text-right font-mono text-xs tabular-nums text-ink-2">
                            {formatMoney(batch.gross_collected, "PKR")}
                          </div>
                          <div className="col-span-2 whitespace-nowrap text-right font-mono text-xs font-medium tabular-nums text-accent-ink">
                            {formatMoney(batch.platform_fee, "PKR")}
                          </div>
                          <div className="col-span-2 whitespace-nowrap pr-6 text-right font-mono text-xs font-semibold tabular-nums text-tide">
                            {formatMoney(batch.net_payable, "PKR")}
                          </div>
                          <div className="col-span-2 flex justify-end pl-4">
                            <span
                              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-[var(--radius-sm)] border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] shadow-[var(--lift-sm)] ${meta.badgeClass}`}
                            >
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 shrink-0 rounded-full bg-current"
                              />
                              {meta.label}
                            </span>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </SectionCard>
          )}

          {batches.length > 0 && (
            <SectionCard
              title="Daily rollups"
              titleId="rails-daily-rollups-heading"
              description="Collections grouped by accrual date and reconciled against the configured take rate."
              noPadding
              className="mb-8"
            >
              <div
                tabIndex={0}
                aria-label="Daily settlement rollups"
                className="overflow-x-auto"
              >
                <div className="min-w-[820px]">
                  <div
                    aria-hidden="true"
                    className="grid grid-cols-12 items-center gap-3 border-b border-line bg-sunken/60 px-4 py-3 text-xs font-medium uppercase tracking-wide text-ink-3"
                  >
                    <div className="col-span-2 whitespace-nowrap">Batch ID</div>
                    <div className="col-span-1 whitespace-nowrap">Date</div>
                    <div className="col-span-1 whitespace-nowrap text-right">Txns</div>
                    <div className="col-span-2 whitespace-nowrap text-right">Gross collections</div>
                    <div className="col-span-2 whitespace-nowrap text-right">{ratePct}% Rails fee</div>
                    <div className="col-span-2 whitespace-nowrap pr-6 text-right">Net payout</div>
                    <div className="col-span-2 whitespace-nowrap pl-4 text-right">Reconciliation</div>
                  </div>
                  <ul className="divide-y divide-line text-sm">
                    {batches.map((batch) => {
                      const meta = RECONCILIATION_META[batch.reconciliationStatus];
                      return (
                        <li
                          key={batch.batchId}
                          className="grid grid-cols-12 items-center gap-3 px-4 py-3 transition-colors hover:bg-hover/60 print:break-inside-avoid"
                        >
                          <div className="col-span-2 whitespace-nowrap font-mono text-xs font-semibold text-ink">
                            {batch.batchId}
                          </div>
                          <div className="col-span-1 whitespace-nowrap font-mono text-xs text-ink-3">
                            {batch.date}
                          </div>
                          <div className="col-span-1 whitespace-nowrap text-right font-mono text-xs tabular-nums text-ink-2">
                            {batch.entryCount}
                          </div>
                          <div className="col-span-2 whitespace-nowrap text-right font-mono text-xs tabular-nums text-ink-2">
                            {formatMoney(batch.gross, "PKR")}
                          </div>
                          <div className="col-span-2 whitespace-nowrap text-right font-mono text-xs font-medium tabular-nums text-accent-ink">
                            {formatMoney(batch.railsFee, "PKR")}
                          </div>
                          <div className="col-span-2 whitespace-nowrap pr-6 text-right font-mono text-xs font-semibold tabular-nums text-tide">
                            {formatMoney(batch.netPayout, "PKR")}
                          </div>
                          <div className="col-span-2 flex justify-end pl-4">
                            <span
                              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-[var(--radius-sm)] border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] shadow-[var(--lift-sm)] ${meta.badgeClass}`}
                            >
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 shrink-0 rounded-full bg-current"
                              />
                              {meta.label}
                            </span>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </SectionCard>
          )}

          <SectionCard
            title="Reconciled ledger items"
            titleId="rails-reconciled-items-heading"
            description="Itemized payment entries matched to each daily batch with gross amount, rails fee, and net payout."
            noPadding
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-line bg-sunken/60 text-xs uppercase tracking-wide text-ink-3">
                  <tr>
                    {[
                      "Batch",
                      "Date",
                      "Invoice",
                      "Gross",
                      `Rails fee (${ratePct}%)`,
                      "Net payout",
                      "Status",
                    ].map((h) => (
                      <th key={h} className="px-4 py-3 font-medium">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {entries.map((e) => {
                    const day = e.accrued_at.slice(0, 10);
                    const base = Number(e.base_amount);
                    const fee = Number(e.fee_amount);
                    const net = base - fee;
                    return (
                      <tr key={e.id} className="transition-colors hover:bg-hover/60">
                        <td className="px-4 py-3 font-mono text-xs font-semibold text-ink">
                          STL-{day}
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-ink-3">
                          {day}
                        </td>
                        <td className="px-4 py-3 font-mono text-xs font-medium text-ink">
                          {e.invoice_number ?? "—"}
                        </td>
                        <td className="px-4 py-3 font-mono tabular-nums text-ink-2">
                          {formatMoney(base, "PKR")}
                        </td>
                        <td className="px-4 py-3 font-mono font-medium tabular-nums text-accent-ink">
                          {formatMoney(fee, "PKR")}
                        </td>
                        <td className="px-4 py-3 font-mono font-semibold tabular-nums text-tide">
                          {formatMoney(net, "PKR")}
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge status={e.status} />
                        </td>
                      </tr>
                    );
                  })}
                  {entries.length === 0 && (
                    <tr>
                      <td colSpan={7}>
                        <EmptyState
                          icon={<Landmark className="h-5 w-5" aria-hidden="true" />}
                          title="No reconciled entries yet"
                          description="Batch rows appear as soon as payments accrue on the Wumi Rails ledger."
                          actionHref="/billing"
                          actionLabel="Open billing"
                        />
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </SectionCard>
        </>
      ) : (
        <SectionCard
          title="Ledger entries"
          titleId="rails-ledger-heading"
          description="Read-only, append-only ledger of accrued rails fees across facility payments."
          noPadding
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-line bg-sunken/60 text-xs uppercase tracking-wide text-ink-3">
                <tr>
                  {["Accrued", "Invoice", "Base", "Take", "Status"].map((h) => (
                    <th key={h} className="px-4 py-3 font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {entries.map((e) => (
                  <tr key={e.id} className="transition-colors hover:bg-hover/60">
                    <td className="px-4 py-3 font-mono text-xs text-ink-3">
                      {e.accrued_at.slice(0, 16).replace("T", " ")}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs font-medium text-ink">
                      {e.invoice_number ?? "—"}
                    </td>
                    <td className="px-4 py-3 font-mono tabular-nums text-ink-2">
                      {formatMoney(e.base_amount, "PKR")}
                    </td>
                    <td className="px-4 py-3 font-mono font-medium tabular-nums text-accent-ink">
                      {formatMoney(e.fee_amount, "PKR")}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={e.status} />
                    </td>
                  </tr>
                ))}
                {entries.length === 0 && (
                  <tr>
                    <td colSpan={5}>
                      <EmptyState
                        icon={<Landmark className="h-5 w-5" aria-hidden="true" />}
                        title="No take accrued yet"
                        description="Accrual entries appear the moment a payment is recorded."
                        actionHref="/billing"
                        actionLabel="Open billing"
                      />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </SectionCard>
      )}

      <p className="hidden print:block mt-6 border-t border-line pt-3 font-mono text-[10px] text-ink-3">
        Generated from the immutable Wumi Rails ledger for {facilityName} on {statementDate}.
      </p>
    </div>
  );
}
```

## `src/app/(shell)/verify/page.tsx`
```tsx
import Link from "next/link";
import {
  BadgeCheck,
  Ban,
  Building2,
  CalendarClock,
  FileSearch,
  Search,
  ShieldAlert,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";
import type {
  CertificateStatus,
  CertificateType,
} from "@/components/certificates-panel";
import { MotionEnter } from "@/components/motion/motion-enter";
import { Banner } from "@/components/ui/banner";
import { CopyButton } from "@/components/ui/copy-button";
import { PageHeader } from "@/components/ui/page-header";
import { SectionCard } from "@/components/ui/section-card";
import { refusal } from "@/lib/errors";
import { createServerSupabase } from "@/lib/supabase/server";

export const instant = false;

const CERTIFICATE_TYPE_LABELS: Record<CertificateType, string> = {
  sick_leave: "Sick leave",
  medical_fitness: "Medical fitness",
  discharge_summary: "Discharge summary",
  vaccination_certificate: "Vaccination certificate",
  referral_letter: "Referral letter",
};

type VerifyCertificatePayload =
  | {
      found: false;
      valid: false;
    }
  | {
      found: true;
      valid: boolean;
      verification_code: string;
      status: CertificateStatus;
      certificate_type: CertificateType;
      facility_name: string;
      issued_at: string;
      valid_from: string;
      valid_until: string | null;
      is_expired: boolean;
    };

function parseVerificationPayload(raw: unknown): VerifyCertificatePayload | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const rec = raw as Record<string, unknown>;
  if (rec.found !== true) {
    return { found: false, valid: false };
  }
  const code = typeof rec.verification_code === "string" ? rec.verification_code : "";
  const status: CertificateStatus = rec.status === "revoked" ? "revoked" : "issued";
  const certType = (
    typeof rec.certificate_type === "string" && rec.certificate_type in CERTIFICATE_TYPE_LABELS
      ? rec.certificate_type
      : "medical_fitness"
  ) as CertificateType;

  return {
    found: true,
    valid: rec.valid === true,
    verification_code: code,
    status,
    certificate_type: certType,
    facility_name: typeof rec.facility_name === "string" ? rec.facility_name : "Wumi Health Facility",
    issued_at: typeof rec.issued_at === "string" ? rec.issued_at : "",
    valid_from: typeof rec.valid_from === "string" ? rec.valid_from : "",
    valid_until: typeof rec.valid_until === "string" ? rec.valid_until : null,
    is_expired: rec.is_expired === true,
  };
}

export default async function VerifyCertificatePage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string }>;
}) {
  const sp = await searchParams;
  const rawCode = (sp.code ?? "").trim().toUpperCase();

  let result: VerifyCertificatePayload | null = null;
  let verifyError: string | null = null;

  if (rawCode) {
    const supabase = await createServerSupabase();
    const { data, error } = await supabase.rpc("api_verify_medical_certificate", {
      p_verification_code: rawCode,
    });
    if (error) {
      verifyError = error.message;
    } else {
      result = parseVerificationPayload(data);
    }
  }

  const outcome =
    result === null
      ? null
      : !result.found
        ? "not_found"
        : result.status === "revoked"
          ? "revoked"
          : result.is_expired || !result.valid
            ? "expired"
            : "verified";

  return (
    <div className="space-y-6">
      <PageHeader
        kicker="Zero-PHI Authenticity Check"
        title="Verify certificate"
        subtitle="Confirm whether a Wumi Health digital medical certificate is genuine and currently valid without revealing patient identity or clinical notes."
      />

      <SectionCard
        title="Lookup by verification code"
        titleId="verify-lookup-heading"
        description="Enter the WMC-XXXXXXXX code printed on the certificate or scanned from its QR code."
      >
        <form method="GET" action="/verify" className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label
              htmlFor="verify-code-input"
              className="mb-1 block text-xs font-semibold text-ink-2"
            >
              Verification code
            </label>
            <input
              id="verify-code-input"
              name="code"
              type="text"
              defaultValue={rawCode}
              placeholder="WMC-XXXXXXXX"
              autoComplete="off"
              spellCheck={false}
              className="w-full rounded-[var(--radius-sm)] border border-line-strong bg-sunken px-3 py-2 font-mono text-sm uppercase tracking-wider text-ink placeholder:text-ink-4 outline-none transition-colors duration-150 focus:border-accent-ink"
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-accent px-4 py-2 text-sm font-semibold text-accent-fg shadow-[var(--lift-sm)] transition-colors hover:bg-accent-hover"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>Verify code</span>
            </button>
            {rawCode && (
              <Link
                href="/verify"
                className="rounded-[var(--radius-sm)] border border-line-strong bg-sunken px-3.5 py-2 text-sm font-medium text-ink-2 transition-colors hover:bg-hover hover:text-ink"
              >
                Clear
              </Link>
            )}
          </div>
        </form>
      </SectionCard>

      {verifyError && <Banner tone="warn">{refusal(verifyError)}</Banner>}

      {outcome && result && (
        <MotionEnter>
          <section
            aria-labelledby="verify-result-heading"
            className="rounded-[var(--radius-lg)] border border-line-strong bg-raised p-6 shadow-[var(--lift-sm)]"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border ${
                    outcome === "verified"
                      ? "border-success/35 bg-success-surface text-success"
                      : outcome === "expired"
                        ? "border-warn/35 bg-warn-surface text-warn"
                        : "border-danger/35 bg-danger-surface text-danger"
                  }`}
                >
                  {outcome === "verified" ? (
                    <BadgeCheck className="h-5 w-5" aria-hidden="true" />
                  ) : outcome === "expired" ? (
                    <TriangleAlert className="h-5 w-5" aria-hidden="true" />
                  ) : outcome === "revoked" ? (
                    <Ban className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <ShieldAlert className="h-5 w-5" aria-hidden="true" />
                  )}
                </div>
                <div>
                  <h2 id="verify-result-heading" className="text-base font-semibold text-ink">
                    {outcome === "verified"
                      ? "Verified active certificate"
                      : outcome === "expired"
                        ? "Certificate expired"
                        : outcome === "revoked"
                          ? "Certificate revoked"
                          : "Certificate not found"}
                  </h2>
                  <p className="mt-0.5 text-xs text-ink-3">
                    {outcome === "verified"
                      ? "This code matches a genuine, active medical certificate in the Wumi Health registry."
                      : outcome === "expired"
                        ? "This certificate was genuinely issued by the facility below, but its validity period has ended."
                        : outcome === "revoked"
                          ? "The issuing facility has revoked this certificate. Do not accept it as valid."
                          : `No medical certificate matches code ${rawCode}. Double-check the characters after WMC- and try again.`}
                  </p>
                </div>
              </div>

              <span
                className={`inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] ${
                  outcome === "verified"
                    ? "border-success/35 bg-success-surface text-success"
                    : outcome === "expired"
                      ? "border-warn/35 bg-warn-surface text-warn"
                      : "border-danger/35 bg-danger-surface text-danger"
                }`}
              >
                {outcome === "verified"
                  ? "Verified"
                  : outcome === "expired"
                    ? "Expired"
                    : outcome === "revoked"
                      ? "Revoked"
                      : "Not found"}
              </span>
            </div>

            {result.found && (
              <dl className="mt-5 grid gap-4 text-xs sm:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-[var(--radius-sm)] border border-line bg-sunken p-3.5">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-3">
                    Verification code
                  </dt>
                  <dd className="mt-1.5 flex items-center gap-2">
                    <code className="font-mono text-sm font-semibold text-ink">
                      {result.verification_code}
                    </code>
                    <CopyButton
                      value={result.verification_code}
                      label="Copy verification code"
                    />
                  </dd>
                </div>

                <div className="rounded-[var(--radius-sm)] border border-line bg-sunken p-3.5">
                  <dt className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-3">
                    <Building2 className="h-3 w-3" aria-hidden="true" />
                    Issuing facility
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-ink">
                    {result.facility_name}
                  </dd>
                </div>

                <div className="rounded-[var(--radius-sm)] border border-line bg-sunken p-3.5">
                  <dt className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-3">
                    <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                    Certificate type
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-ink">
                    {CERTIFICATE_TYPE_LABELS[result.certificate_type]}
                  </dd>
                </div>

                <div className="rounded-[var(--radius-sm)] border border-line bg-sunken p-3.5">
                  <dt className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-3">
                    <CalendarClock className="h-3 w-3" aria-hidden="true" />
                    Valid from
                  </dt>
                  <dd className="mt-1.5 font-mono text-sm tabular-nums text-ink">
                    {result.valid_from}
                  </dd>
                </div>

                <div className="rounded-[var(--radius-sm)] border border-line bg-sunken p-3.5">
                  <dt className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-3">
                    <CalendarClock className="h-3 w-3" aria-hidden="true" />
                    Valid until
                  </dt>
                  <dd className="mt-1.5 font-mono text-sm tabular-nums text-ink">
                    {result.valid_until ?? "Open-ended"}
                  </dd>
                </div>

                <div className="rounded-[var(--radius-sm)] border border-line bg-sunken p-3.5">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-3">
                    Issued on
                  </dt>
                  <dd className="mt-1.5 font-mono text-sm tabular-nums text-ink">
                    {result.issued_at ? result.issued_at.slice(0, 10) : "—"}
                  </dd>
                </div>
              </dl>
            )}

            <p className="mt-5 border-t border-line pt-3.5 text-xs text-ink-3">
              Zero-PHI attestation: verification lookups intentionally omit patient name, CNIC,
              clinical summary, and private notes. Every check is recorded in the audit log.
            </p>
          </section>
        </MotionEnter>
      )}

      {!rawCode && !verifyError && (
        <SectionCard>
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-line bg-sunken text-accent-ink">
              <FileSearch className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="space-y-1 text-xs leading-relaxed text-ink-2">
              <h2 className="text-sm font-semibold text-ink">How zero-PHI verification works</h2>
              <p>
                Scanning a certificate QR code opens this page with the{" "}
                <code className="font-mono text-ink">WMC-XXXXXXXX</code> code pre-filled. The
                registry confirms authenticity, issuing facility, certificate type, and validity
                window without exposing protected health information.
              </p>
            </div>
          </div>
        </SectionCard>
      )}
    </div>
  );
}
```

## `src/app/(patient)/patient/page.tsx`
```tsx
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  Download,
  Eye,
  FlaskConical,
  Pill,
  QrCode,
  ShieldCheck,
  UserPlus,
} from "lucide-react";
import { AnimatedCounter } from "@/components/charts/animated-counter";
import { type CarePlanRecord } from "@/components/care-plans-panel";
import { MotionEnter } from "@/components/motion/motion-enter";
import { PatientCarePlansCard } from "@/components/patient/patient-care-plans-card";
import {
  formatPatientFullName,
  readCachedPatientContext,
} from "@/components/patient/patient-data";
import {
  VitalsSwitcher,
  type PatientVitalsMap,
} from "@/components/patient/vitals-switcher";
import { Banner } from "@/components/ui/banner";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { SectionCard } from "@/components/ui/section-card";
import { refusal } from "@/lib/errors";
import { createServerSupabase } from "@/lib/supabase/server";

export const instant = false;

type AnalyticsPayload = {
  patient_id?: string;
  window_days?: number;
  summary?: {
    encounters_count?: number;
    active_medications_count?: number;
    released_lab_reports_count?: number;
    upcoming_appointments_count?: number;
    active_consents_count?: number;
    audited_reads_30d?: number;
  };
  vitals?: PatientVitalsMap;
  lab_trends?: {
    code: string;
    display: string;
    unit: string | null;
    ref_low: number | null;
    ref_high: number | null;
    points: { ts: string; value: number; interpretation: string | null }[];
  }[];
  privacy_pulse?: {
    posture?: string;
    active_facility_grants?: number;
    active_provider_grants?: number;
    pending_requests?: number;
    break_glass_events_90d?: number;
  };
};

type ConsentRow = {
  id: string;
  grantee_label: string | null;
  grantee_type: string;
  scope: string;
  category: string | null;
  status: string;
  created_at: string;
};

export default async function PatientInsightsPage({
  searchParams,
}: {
  searchParams: Promise<{ days?: string }>;
}) {
  const sp = await searchParams;
  const days = sp.days === "30" ? 30 : 90;

  const ctx = await readCachedPatientContext();
  const patient = ctx?.patient ?? null;
  const fullName = formatPatientFullName(patient, ctx?.email);

  const supabase = await createServerSupabase();

  const [analyticsRes, consentsRes, carePlansRes] = patient
    ? await Promise.all([
        supabase.rpc("api_get_patient_health_analytics", {
          p_patient_id: null,
          p_days: days,
        }),
        supabase.rpc("api_list_my_consents"),
        supabase.rpc("api_list_my_care_plans").then(
          (res) => (res.error ? { data: [] } : res),
          () => ({ data: [] }),
        ),
      ])
    : [
        { data: null, error: null },
        { data: [], error: null },
        { data: [] },
      ];

  const carePlans: CarePlanRecord[] = Array.isArray(carePlansRes.data)
    ? (carePlansRes.data as CarePlanRecord[])
    : [];

  const analytics = (analyticsRes.data ?? null) as AnalyticsPayload | null;
  const summary = analytics?.summary ?? {};
  const pulse = analytics?.privacy_pulse ?? {};
  const vitals = (analytics?.vitals ?? {}) as PatientVitalsMap;
  const labTrends = Array.isArray(analytics?.lab_trends)
    ? analytics!.lab_trends!
    : [];

  const consents = Array.isArray(consentsRes.data)
    ? (consentsRes.data as ConsentRow[])
    : [];
  const pendingRequests = consents.filter((c) => c.status === "proposed");

  const kpiCards = [
    {
      label: "Active Medications",
      value: Number(summary.active_medications_count ?? 0),
      detail: "Current clinician prescriptions",
      href: "/patient/medications",
      Icon: Pill,
      accentClass: "border-t-2 border-t-success",
    },
    {
      label: "Lab Reports",
      value: Number(summary.released_lab_reports_count ?? 0),
      detail: "Released diagnostic results",
      href: "/patient/reports",
      Icon: FlaskConical,
      accentClass: "border-t-2 border-t-tide",
    },
    {
      label: "Upcoming Visits",
      value: Number(summary.upcoming_appointments_count ?? 0),
      detail: "Confirmed appointments ahead",
      href: "/patient/appointments",
      Icon: Calendar,
      accentClass: "border-t-2 border-t-accent-ink",
    },
    {
      label: "Active Consents",
      value: Number(summary.active_consents_count ?? 0),
      detail:
        pendingRequests.length > 0
          ? `${pendingRequests.length} pending approval`
          : "Clinics & providers with access",
      href: "/patient/consents",
      Icon: ShieldCheck,
      accentClass:
        pendingRequests.length > 0
          ? "border-t-2 border-t-warn"
          : "border-t-2 border-t-line-strong",
    },
  ];

  const posture =
    pulse.posture === "open" || patient?.record_sharing_posture === "open"
      ? "open"
      : "private";
  const breakGlassCount = Number(pulse.break_glass_events_90d ?? 0);

  return (
    <div className="space-y-8">
      <PageHeader
        kicker="Patient Health Overview"
        title={`Welcome back, ${fullName}`}
        subtitle="Your longitudinal vital trends, care summary, and consent posture — all governed by your personal Wumi Health vault."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/patient/card"
              className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-accent px-3.5 py-2 text-xs font-semibold text-accent-fg shadow-[var(--lift-sm)] transition-colors hover:bg-accent-hover"
            >
              <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Show QR Health Card</span>
            </Link>
            <Link
              href="/patient/appointments"
              className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-line-strong bg-raised px-3.5 py-2 text-xs font-semibold text-ink shadow-[var(--lift-sm)] transition-colors hover:bg-hover"
            >
              <Calendar className="h-3.5 w-3.5 text-tide" aria-hidden="true" />
              <span>Book Appointment</span>
            </Link>
          </div>
        }
      />

      {!patient && (
        <MotionEnter>
          <SectionCard
            title="Finish setting up your patient record"
            description="Add your identity details or redeem a walk-in clinic claim code to activate your QR Health Card and longitudinal timeline."
            action={
              <Link
                href="/patient/profile"
                className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-accent px-3.5 py-2 text-xs font-semibold text-accent-fg hover:bg-accent-hover"
              >
                <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Complete profile</span>
              </Link>
            }
          >
            <p className="text-sm leading-relaxed text-ink-2">
              Your account is signed in, but no patient record is linked yet. Save your
              demographics or claim an existing clinic record on the Profile &amp; Claim
              screen.
            </p>
          </SectionCard>
        </MotionEnter>
      )}

      {analyticsRes.error && (
        <Banner tone="warn">{refusal(analyticsRes.error.message)}</Banner>
      )}

      {breakGlassCount > 0 && (
        <Banner tone="danger">
          Emergency break-glass access was used {breakGlassCount}{" "}
          {breakGlassCount === 1 ? "time" : "times"} in the last 90 days.{" "}
          <Link
            href="/patient/access-history?type=emergency"
            className="font-semibold underline underline-offset-4"
          >
            Review audit receipt
          </Link>
        </Banner>
      )}

      {pendingRequests.length > 0 && (
        <Banner tone="warn">
          You have {pendingRequests.length} pending record access{" "}
          {pendingRequests.length === 1 ? "request" : "requests"} awaiting your decision.{" "}
          <Link
            href="/patient/consents"
            className="font-semibold underline underline-offset-4"
          >
            Review requests
          </Link>
        </Banner>
      )}

      {/* 4 AnimatedCounter KPI cards */}
      <MotionEnter delayMs={40}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpiCards.map((card) => {
            const Icon = card.Icon;
            return (
              <Link
                key={card.label}
                href={card.href}
                className={`group rounded-[var(--radius-md)] border border-line bg-raised p-5 shadow-[var(--lift-sm)] transition-colors hover:border-line-strong hover:bg-hover ${card.accentClass}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-medium text-ink-3">{card.label}</p>
                  <Icon
                    className="h-4 w-4 text-ink-4 transition-colors group-hover:text-accent-ink"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2.5 text-3xl font-semibold tracking-tight text-ink tabular-nums">
                  <AnimatedCounter value={card.value} />
                </p>
                <p className="mt-1.5 text-xs text-ink-4">{card.detail}</p>
              </Link>
            );
          })}
        </div>
      </MotionEnter>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Vital Trends Interactive Chart */}
        <MotionEnter delayMs={80} className="lg:col-span-2">
          <SectionCard
            title="Vital trends"
            titleId="vital-trends-heading"
            description={`Clinical vitals recorded across participating facilities over the past ${days} days.`}
            action={
              <div
                role="group"
                aria-label="Vital trend timeframe"
                className="inline-flex items-center rounded-[var(--radius-sm)] border border-line-strong bg-sunken p-0.5"
              >
                {([30, 90] as const).map((windowOpt) => {
                  const active = days === windowOpt;
                  return (
                    <Link
                      key={windowOpt}
                      href={`/patient?days=${windowOpt}`}
                      aria-current={active ? "page" : undefined}
                      className={`rounded-[calc(var(--radius-sm)-2px)] px-2.5 py-1 font-mono text-[11px] font-semibold tabular-nums transition-colors ${
                        active
                          ? "bg-accent text-accent-fg shadow-[var(--lift-sm)]"
                          : "text-ink-3 hover:text-ink"
                      }`}
                    >
                      {windowOpt}D
                    </Link>
                  );
                })}
              </div>
            }
          >
            <VitalsSwitcher vitals={vitals} days={days} />
          </SectionCard>
        </MotionEnter>

        {/* Privacy Pulse & Quick Actions */}
        <div className="space-y-6">
          <MotionEnter delayMs={120}>
            <SectionCard
              title="Privacy pulse"
              titleId="privacy-pulse-heading"
              description="Live visibility over who can read your chart."
              action={
                <Link
                  href="/patient/consents"
                  className="text-xs font-medium text-accent-ink hover:underline"
                >
                  Manage
                </Link>
              }
            >
              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between gap-2 rounded-[var(--radius-sm)] border border-line bg-sunken/50 px-3 py-2.5">
                  <span className="text-ink-3">Sharing posture</span>
                  <span
                    className={`rounded-[var(--radius-sm)] border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] ${
                      posture === "open"
                        ? "border-warn/40 bg-warn-surface text-warn"
                        : "border-success/35 bg-success-surface text-success"
                    }`}
                  >
                    {posture === "open" ? "Open Network" : "Private Vault"}
                  </span>
                </div>

                <dl className="divide-y divide-line rounded-[var(--radius-sm)] border border-line bg-sunken/30">
                  <div className="flex items-center justify-between px-3 py-2">
                    <dt className="text-ink-3">Active facility grants</dt>
                    <dd className="font-mono font-semibold tabular-nums text-ink">
                      {Number(pulse.active_facility_grants ?? 0)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between px-3 py-2">
                    <dt className="text-ink-3">Active clinician grants</dt>
                    <dd className="font-mono font-semibold tabular-nums text-ink">
                      {Number(pulse.active_provider_grants ?? 0)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between px-3 py-2">
                    <dt className="text-ink-3">Pending requests</dt>
                    <dd className="font-mono font-semibold tabular-nums text-ink">
                      {Number(pulse.pending_requests ?? pendingRequests.length)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between px-3 py-2">
                    <dt className="text-ink-3">Audited reads (30d)</dt>
                    <dd className="font-mono font-semibold tabular-nums text-ink">
                      {Number(summary.audited_reads_30d ?? 0)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between px-3 py-2">
                    <dt className="text-ink-3">Emergency overrides (90d)</dt>
                    <dd
                      className={`font-mono font-semibold tabular-nums ${
                        breakGlassCount > 0 ? "text-danger" : "text-ink"
                      }`}
                    >
                      {breakGlassCount}
                    </dd>
                  </div>
                </dl>

                <Link
                  href="/patient/access-history"
                  className="inline-flex w-full items-center justify-between rounded-[var(--radius-sm)] border border-line-strong bg-surface px-3 py-2 text-xs font-medium text-ink-2 transition-colors hover:bg-hover hover:text-ink"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Eye className="h-3.5 w-3.5 text-tide" aria-hidden="true" />
                    <span>Inspect access audit log</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </SectionCard>
          </MotionEnter>

          <MotionEnter delayMs={160}>
            <SectionCard
              title="Quick actions"
              titleId="quick-actions-heading"
              description="Common patient controls."
            >
              <div className="grid gap-2">
                <Link
                  href="/patient/card"
                  className="flex items-center justify-between rounded-[var(--radius-sm)] border border-line bg-sunken/50 px-3 py-2.5 text-xs font-medium text-ink transition-colors hover:border-line-strong hover:bg-hover"
                >
                  <span className="inline-flex items-center gap-2">
                    <QrCode className="h-4 w-4 text-accent-ink" aria-hidden="true" />
                    <span>Show QR Health Card</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-ink-3" aria-hidden="true" />
                </Link>
                <Link
                  href="/patient/appointments"
                  className="flex items-center justify-between rounded-[var(--radius-sm)] border border-line bg-sunken/50 px-3 py-2.5 text-xs font-medium text-ink transition-colors hover:border-line-strong hover:bg-hover"
                >
                  <span className="inline-flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-tide" aria-hidden="true" />
                    <span>Book Appointment</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-ink-3" aria-hidden="true" />
                </Link>
                <Link
                  href="/patient/consents"
                  className="flex items-center justify-between rounded-[var(--radius-sm)] border border-line bg-sunken/50 px-3 py-2.5 text-xs font-medium text-ink transition-colors hover:border-line-strong hover:bg-hover"
                >
                  <span className="inline-flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-success" aria-hidden="true" />
                    <span>Manage Consents</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-ink-3" aria-hidden="true" />
                </Link>
                {patient && (
                  <a
                    href="/api/patients/me/export"
                    download="wumi-health-record-fhir.json"
                    className="flex items-center justify-between rounded-[var(--radius-sm)] border border-line bg-sunken/50 px-3 py-2.5 text-xs font-medium text-ink transition-colors hover:border-line-strong hover:bg-hover"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Download className="h-4 w-4 text-ink-3" aria-hidden="true" />
                      <span>Download FHIR R4 Record</span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-ink-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </SectionCard>
          </MotionEnter>
        </div>
      </div>

      {/* Active Chronic Care Plans & Goals */}
      {patient && <PatientCarePlansCard plans={carePlans} />}

      {/* Recent Lab Marker Highlights */}
      <MotionEnter delayMs={200}>
        <SectionCard
          title="Recent lab markers"
          titleId="recent-labs-heading"
          description="Latest quantitative analytes released to your record."
          action={
            <Link
              href="/patient/reports"
              className="text-xs font-medium text-accent-ink hover:underline"
            >
              All lab reports
            </Link>
          }
          noPadding={labTrends.length === 0}
        >
          {labTrends.length === 0 ? (
            <EmptyState
              icon={<FlaskConical className="h-5 w-5" aria-hidden="true" />}
              title="No quantitative lab markers in this window"
              description="Once a participating laboratory releases finalized results, key analytes and reference ranges will appear here."
              actionHref="/patient/reports"
              actionLabel="View lab reports"
            />
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {labTrends.slice(0, 6).map((marker) => {
                const latestPt = marker.points[marker.points.length - 1];
                const interp = (latestPt?.interpretation ?? "normal").toLowerCase();
                const isFlagged =
                  interp === "high" || interp === "low" || interp === "critical";
                return (
                  <div
                    key={`${marker.code}-${marker.unit ?? ""}`}
                    className="rounded-[var(--radius-sm)] border border-line bg-sunken/45 p-3.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-semibold text-ink">{marker.display}</p>
                      {isFlagged && (
                        <span
                          className={`inline-flex items-center gap-1 rounded-[var(--radius-sm)] border px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                            interp === "critical"
                              ? "border-danger/40 bg-danger-surface text-danger"
                              : "border-warn/40 bg-warn-surface text-warn"
                          }`}
                        >
                          <AlertTriangle className="h-2.5 w-2.5" aria-hidden="true" />
                          <span>{interp}</span>
                        </span>
                      )}
                    </div>
                    <p className="mt-2 font-mono text-xl font-semibold tabular-nums text-ink">
                      {latestPt ? latestPt.value : "—"}
                      {marker.unit && (
                        <span className="ml-1 text-xs font-normal text-ink-3">
                          {marker.unit}
                        </span>
                      )}
                    </p>
                    <p className="mt-1 font-mono text-[11px] tabular-nums text-ink-3">
                      {marker.ref_low != null && marker.ref_high != null
                        ? `Ref ${marker.ref_low}–${marker.ref_high}${marker.unit ? ` ${marker.unit}` : ""}`
                        : `${marker.points.length} ${marker.points.length === 1 ? "reading" : "readings"}`}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </SectionCard>
      </MotionEnter>
    </div>
  );
}
```

## `src/app/(patient)/patient/card/page.tsx`
```tsx
import Link from "next/link";
import {
  AlertTriangle,
  Droplets,
  PhoneCall,
  QrCode,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { WumiLogo } from "@/components/brand/wumi-logo";
import { MotionEnter } from "@/components/motion/motion-enter";
import { CnicReveal } from "@/components/patient/cnic-reveal";
import {
  formatCnic,
  formatPatientFullName,
  formatShortDate,
  maskCnic,
  readCachedPatientContext,
} from "@/components/patient/patient-data";
import { PrintButton } from "@/components/print-button";
import { Banner } from "@/components/ui/banner";
import { CopyButton } from "@/components/ui/copy-button";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { SectionCard } from "@/components/ui/section-card";
import { SubmitButton } from "@/components/ui/submit-button";
import { refusal } from "@/lib/errors";
import { encodeQrMatrix, qrMatrixToSvgPath } from "@/lib/qr-svg";
import { createServerSupabase } from "@/lib/supabase/server";
import { regenerateCardToken } from "./actions";

export const instant = false;

type MedicalFactItem = {
  id: string;
  kind: string;
  code_system: string | null;
  code_code: string | null;
  code_display: string | null;
  clinical_status: string | null;
  note: string | null;
};

type MedicalInfoPayload = {
  provider_recorded?: MedicalFactItem[];
  added_by_you?: MedicalFactItem[];
};

export default async function PatientCardPage({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string; err?: string }>;
}) {
  const sp = await searchParams;
  const ctx = await readCachedPatientContext();
  const patient = ctx?.patient ?? null;

  const supabase = await createServerSupabase();
  const medicalRes = patient
    ? await supabase.rpc("api_get_my_medical_info")
    : { data: null, error: null };

  const medData = (medicalRes.data ?? {}) as MedicalInfoPayload;
  const allFacts = [
    ...(Array.isArray(medData.provider_recorded) ? medData.provider_recorded : []),
    ...(Array.isArray(medData.added_by_you) ? medData.added_by_you : []),
  ];

  const bloodGroupFact = allFacts.find(
    (f) =>
      f.code_system === "urn:wumi:clinical-fact" ||
      (f.code_display ?? "").toLowerCase().includes("blood") ||
      /^(A|B|AB|O)[+-]$/i.test((f.code_display ?? "").trim()),
  );
  const allergies = allFacts.filter(
    (f) => f.kind === "allergy" && (f.clinical_status ?? "active") !== "resolved",
  );

  const cnicRaw =
    patient?.identifiers.find((i) => i.type === "cnic")?.value ?? null;
  const fullName = formatPatientFullName(patient, ctx?.email);

  const qrData =
    patient?.card_token && patient.card_token.trim().length > 0
      ? qrMatrixToSvgPath(encodeQrMatrix(patient.card_token.trim()), 3)
      : null;

  return (
    <div className="space-y-8">
      <PageHeader
        kicker="Digital Identity"
        title="Health Card & QR"
        subtitle="Present this opaque QR token at any Wumi-enabled clinic, laboratory, or pharmacy for instant check-in without exposing raw identifiers."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <PrintButton label="Print wallet card" />
            {patient && (
              <form action={regenerateCardToken}>
                <SubmitButton className="print:hidden inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-line-strong bg-raised px-3 py-1.5 text-xs font-medium text-ink-2 transition-colors hover:bg-hover hover:text-ink">
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Rotate QR token</span>
                </SubmitButton>
              </form>
            )}
          </div>
        }
      />

      {sp.err && <Banner tone="warn">{refusal(sp.err)}</Banner>}
      {sp.ok === "rotated" && (
        <Banner>
          Your QR health card token has been rotated. Any previously printed card is now
          invalidated.
        </Banner>
      )}

      {!patient ? (
        <SectionCard>
          <EmptyState
            icon={<QrCode className="h-5 w-5" aria-hidden="true" />}
            title="Your Health Card is not active yet"
            description="Complete your patient identity or claim an existing walk-in clinic record to issue your WMH App ID and scannable QR card."
            actionHref="/patient/profile"
            actionLabel="Set up profile"
          />
        </SectionCard>
      ) : (
        <MotionEnter>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
            {/* Official Digital Health Card */}
            <section
              aria-label="Official Wumi Health digital wallet card"
              className="overflow-hidden rounded-[var(--radius-lg)] border border-line-strong bg-raised shadow-[var(--lift-md)]"
            >
              {/* Card Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-band px-6 py-4">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-line-strong bg-raised shadow-[var(--lift-sm)]"
                  >
                    <WumiLogo variant="mark" size="sm" decorative />
                  </span>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.14em] text-ink">
                      Wumi Health Card
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-tide">
                      Verified Patient Credential · Zero-PHI QR
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-success/35 bg-success-surface px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-success">
                  <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                  <span>Active</span>
                </span>
              </div>

              {/* Card Body */}
              <div className="grid gap-6 p-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
                <div className="space-y-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-3">
                      Cardholder
                    </p>
                    <p className="mt-0.5 text-2xl font-semibold tracking-tight text-ink">
                      {fullName}
                    </p>
                  </div>

                  <div className="rounded-[var(--radius-sm)] border border-line bg-sunken/60 p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-3">
                        Wumi App ID
                      </span>
                      {patient.app_id && (
                        <CopyButton
                          value={patient.app_id}
                          label="Copy Wumi App ID"
                        />
                      )}
                    </div>
                    <p className="mt-1 font-mono text-base font-semibold tabular-nums text-accent-ink">
                      {patient.app_id ?? "Pending assignment"}
                    </p>
                  </div>

                  <dl className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-3">
                        Date of birth
                      </dt>
                      <dd className="mt-0.5 font-mono text-sm tabular-nums text-ink">
                        {formatShortDate(patient.birth_date)}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-3">
                        Gender
                      </dt>
                      <dd className="mt-0.5 text-sm capitalize text-ink">
                        {patient.gender ?? "Not specified"}
                      </dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-3">
                        National ID (CNIC)
                      </dt>
                      <dd className="mt-1">
                        <CnicReveal
                          masked={maskCnic(cnicRaw)}
                          full={cnicRaw ? formatCnic(cnicRaw) : null}
                        />
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* High-contrast light quiet-zone QR container (zero raw hex) */}
                <div className="flex flex-col items-center">
                  {qrData ? (
                    <div
                      data-theme="light"
                      className="inline-block rounded-[var(--radius-md)] border border-line-strong bg-raised p-4 text-ink shadow-[var(--lift-sm)]"
                    >
                      <svg
                        viewBox={`0 0 ${qrData.viewBoxSize} ${qrData.viewBoxSize}`}
                        width={184}
                        height={184}
                        className="block h-[184px] w-[184px]"
                        shapeRendering="crispEdges"
                        role="img"
                        aria-label="Scannable Wumi Health patient card QR code"
                      >
                        <desc>
                          QR code encoding the patient&apos;s opaque Wumi Health card
                          token for clinic check-in and consent lookup.
                        </desc>
                        <rect
                          x="0"
                          y="0"
                          width={qrData.viewBoxSize}
                          height={qrData.viewBoxSize}
                          fill="var(--surface-raised)"
                        />
                        <path d={qrData.path} fill="var(--text-primary)" />
                      </svg>
                    </div>
                  ) : (
                    <div className="flex h-[184px] w-[184px] items-center justify-center rounded-[var(--radius-md)] border border-dashed border-line-strong bg-sunken p-4 text-center text-xs text-ink-3">
                      Rotate token to generate QR
                    </div>
                  )}
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-3">
                    Scan at reception desk
                  </p>
                </div>
              </div>

              {/* Critical Clinical Alert Strip: Blood Group & Allergies */}
              <div className="grid gap-3 border-t border-line bg-sunken/50 px-6 py-4 sm:grid-cols-2">
                <div className="flex items-start gap-2.5">
                  <Droplets
                    className="mt-0.5 h-4 w-4 shrink-0 text-tide"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-3">
                      Blood group
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-ink">
                      {bloodGroupFact?.code_display ??
                        bloodGroupFact?.note ??
                        "Not recorded"}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <AlertTriangle
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      allergies.length > 0 ? "text-danger" : "text-ink-4"
                    }`}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-3">
                      Active allergies
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-ink">
                      {allergies.length > 0
                        ? allergies
                            .slice(0, 3)
                            .map((a) => a.code_display || a.note || "Recorded allergy")
                            .join(", ")
                        : "None reported"}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Companion details */}
            <div className="space-y-6">
              <SectionCard
                title="Emergency contact"
                titleId="card-emergency-heading"
                action={
                  <Link
                    href="/patient/profile"
                    className="print:hidden text-xs font-medium text-accent-ink hover:underline"
                  >
                    Edit
                  </Link>
                }
              >
                {patient.emergency_contact ? (
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-sunken text-tide">
                      <PhoneCall className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-ink">
                        {patient.emergency_contact.name || "Emergency contact"}
                      </p>
                      <p className="mt-0.5 font-mono text-xs tabular-nums text-ink-2">
                        {patient.emergency_contact.phone || "No phone saved"}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs leading-relaxed text-ink-3">
                    No emergency contact saved yet. Add a trusted person on your{" "}
                    <Link
                      href="/patient/profile"
                      className="font-medium text-accent-ink hover:underline"
                    >
                      Profile &amp; Claim
                    </Link>{" "}
                    page so emergency teams know who to reach.
                  </p>
                )}
              </SectionCard>

              <SectionCard
                title="How your QR stays private"
                titleId="card-privacy-heading"
              >
                <ul className="space-y-2.5 text-xs leading-relaxed text-ink-2">
                  <li>
                    The QR encodes only an opaque token — never your name, CNIC, or
                    medical history.
                  </li>
                  <li>
                    Scanning identifies your record at check-in; clinical access still
                    follows your{" "}
                    <Link
                      href="/patient/consents"
                      className="font-medium text-accent-ink hover:underline"
                    >
                      Consent &amp; Vault
                    </Link>{" "}
                    rules.
                  </li>
                  <li>
                    Lost a printed card? Use{" "}
                    <strong className="font-semibold text-ink">Rotate QR token</strong>{" "}
                    above to invalidate old copies immediately.
                  </li>
                </ul>
              </SectionCard>
            </div>
          </div>
        </MotionEnter>
      )}
    </div>
  );
}
```

## `src/app/(patient)/patient/records/page.tsx`
```tsx
import { Download, FileHeart } from "lucide-react";
import { type CarePlanRecord } from "@/components/care-plans-panel";
import { type CertificateRecord } from "@/components/certificates-panel";
import { type ImmunizationRecord } from "@/components/immunizations-panel";
import { MotionEnter } from "@/components/motion/motion-enter";
import { PatientCarePlansCard } from "@/components/patient/patient-care-plans-card";
import {
  PatientCertificatesCard,
  type PatientCertificateItem,
} from "@/components/patient/patient-certificates-card";
import { readCachedPatientContext } from "@/components/patient/patient-data";
import { PatientImmunizationsCard } from "@/components/patient/patient-immunizations-card";
import {
  PatientReferralsCard,
  parsePatientReferrals,
  type PatientReferralRow,
} from "@/components/patient/patient-referrals-card";
import {
  PatientTimeline,
  type TimelineCategory,
  type TimelineEvent,
} from "@/components/patient-timeline";
import { PrintButton } from "@/components/print-button";
import { Banner } from "@/components/ui/banner";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { SectionCard } from "@/components/ui/section-card";
import { refusal } from "@/lib/errors";
import { createServerSupabase } from "@/lib/supabase/server";

export const instant = false;

type LongitudinalEventRow = {
  id: string;
  event_type?: string | null;
  category?: string | null;
  occurred_at?: string | null;
  title?: string | null;
  status?: string | null;
  facility_name?: string | null;
  is_vaulted?: boolean;
  details?: Record<string, unknown> | null;
};

type LegacyTimelineRow = {
  id?: string;
  entry_type?: string | null;
  occurred_at?: string | null;
  title?: string | null;
  summary?: string | null;
  status?: string | null;
  facility_name?: string | null;
  is_vaulted?: boolean;
};

function mapCategory(
  rawType: string | null | undefined,
  rawCat: string | null | undefined,
): TimelineCategory {
  const token = `${rawType ?? ""} ${rawCat ?? ""}`.toLowerCase();
  if (token.includes("lab") || token.includes("diagnostic")) return "lab";
  if (token.includes("med") || token.includes("rx") || token.includes("prescription")) {
    return "rx";
  }
  if (token.includes("vital") || token.includes("observation")) return "vital";
  if (token.includes("consent") || token.includes("vault")) return "consent";
  return "encounter";
}

function summarizeDetails(row: LongitudinalEventRow): string {
  if (row.is_vaulted) {
    return "Stored in your Privacy Vault. Unlock your vault to inspect details.";
  }
  const bits: string[] = [];
  if (row.facility_name) bits.push(row.facility_name);
  const details = row.details ?? {};
  if (typeof details.diagnosis_display === "string" && details.diagnosis_display) {
    bits.push(details.diagnosis_display);
  }
  if (typeof details.dosage_text === "string" && details.dosage_text) {
    bits.push(details.dosage_text);
  }
  if (typeof details.value_quantity === "number") {
    const unit = typeof details.value_unit === "string" ? ` ${details.value_unit}` : "";
    bits.push(`${details.value_quantity}${unit}`);
  }
  if (typeof details.conclusion === "string" && details.conclusion) {
    bits.push(details.conclusion);
  }
  return bits.join(" · ");
}

export default async function PatientRecordsPage() {
  const ctx = await readCachedPatientContext();
  const patient = ctx?.patient ?? null;
  const supabase = await createServerSupabase();

  let events: TimelineEvent[] = [];
  let referrals: PatientReferralRow[] = [];
  let carePlans: CarePlanRecord[] = [];
  let immunizations: ImmunizationRecord[] = [];
  let certificates: PatientCertificateItem[] = [];
  let loadError: string | null = null;
  let totalCount = 0;

  if (patient) {
    const [longitudinalRes, referralsRes, carePlansRes, immunizationsRes, certificatesRes] =
      await Promise.all([
        supabase.rpc("api_get_patient_longitudinal_timeline", {
          p_patient_id: patient.id,
          p_organization_id: null,
          p_categories: null,
          p_limit: 100,
          p_offset: 0,
        }),
        supabase.rpc("api_list_my_referrals").then(
          (res) => (res.error ? { data: null } : res),
          () => ({ data: null }),
        ),
        supabase.rpc("api_list_my_care_plans").then(
          (res) => (res.error ? { data: [] } : res),
          () => ({ data: [] }),
        ),
        supabase
          .rpc("api_list_patient_immunizations", { p_patient_id: null })
          .then(
            (res) => (res.error ? { data: [] } : res),
            () => ({ data: [] }),
          ),
        supabase
          .rpc("api_list_patient_certificates", {
            p_patient_id: null,
            p_facility_id: null,
          })
          .then(
            (res) => (res.error ? { data: [] } : res),
            () => ({ data: [] }),
          ),
      ]);

    referrals = parsePatientReferrals(referralsRes.data);
    carePlans = Array.isArray(carePlansRes.data)
      ? (carePlansRes.data as CarePlanRecord[])
      : [];
    immunizations = Array.isArray(immunizationsRes.data)
      ? (immunizationsRes.data as ImmunizationRecord[])
      : [];
    const rawCertificates = Array.isArray(certificatesRes.data)
      ? (certificatesRes.data as CertificateRecord[])
      : [];
    // Allowlist patient-visible fields only; private clinical_notes never reach patient UI.
    certificates = rawCertificates.map((c) => ({
      id: c.id,
      verification_code: c.verification_code,
      facility_id: c.facility_id,
      facility_name: c.facility_name,
      encounter_id: c.encounter_id,
      issued_by_name: c.issued_by_name,
      certificate_type: c.certificate_type,
      title: c.title,
      summary_text: c.summary_text,
      valid_from: c.valid_from,
      valid_until: c.valid_until,
      status: c.status,
      issued_at: c.issued_at,
      revoked_at: c.revoked_at,
      revocation_reason: c.revocation_reason,
      is_expired: c.is_expired,
    }));

    if (!longitudinalRes.error && longitudinalRes.data) {
      const payload = longitudinalRes.data as {
        total?: number;
        events?: LongitudinalEventRow[];
      };
      const rows = Array.isArray(payload.events) ? payload.events : [];
      totalCount = Number(payload.total ?? rows.length);
      events = rows.map((row, idx) => ({
        id: row.id || `event-${idx}`,
        category: mapCategory(row.event_type, row.category),
        title: row.title || "Clinical entry",
        detail: summarizeDetails(row),
        status: row.status || "final",
        timestamp: row.occurred_at || "",
      }));
    } else {
      // Fallback to api_get_my_timeline
      const legacyRes = await supabase.rpc("api_get_my_timeline", {
        p_types: null,
        p_from: null,
        p_to: null,
        p_facility_id: null,
        p_limit: 100,
        p_offset: 0,
      });

      if (legacyRes.error) {
        loadError = longitudinalRes.error?.message ?? legacyRes.error.message;
      } else {
        const rows = Array.isArray(legacyRes.data)
          ? (legacyRes.data as LegacyTimelineRow[])
          : [];
        totalCount = rows.length;
        events = rows.map((row, idx) => ({
          id: row.id || `legacy-${idx}`,
          category: mapCategory(row.entry_type, null),
          title: row.title || "Clinical entry",
          detail: [row.facility_name, row.summary].filter(Boolean).join(" · "),
          status: row.status || "final",
          timestamp: row.occurred_at || "",
        }));
      }
    }
  }

  return (
    <div className="space-y-8">
      <PageHeader
        kicker="Longitudinal Health Record"
        title="Medical Timeline"
        subtitle="Every clinical encounter, vital observation, lab report, prescription, and consent update across participating Wumi facilities."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <PrintButton label="Print health summary" />
            {patient && (
              <a
                href="/api/patients/me/export"
                download="wumi-health-record-fhir.json"
                className="print:hidden inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-accent px-3.5 py-2 text-xs font-semibold text-accent-fg shadow-[var(--lift-sm)] transition-colors hover:bg-accent-hover"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download FHIR R4 Bundle</span>
              </a>
            )}
          </div>
        }
      />

      {loadError && <Banner tone="warn">{refusal(loadError)}</Banner>}

      {!patient ? (
        <SectionCard>
          <EmptyState
            icon={<FileHeart className="h-5 w-5" aria-hidden="true" />}
            title="No patient record linked yet"
            description="Complete your profile or claim a walk-in clinic record to view your longitudinal timeline and export a FHIR R4 bundle."
            actionHref="/patient/profile"
            actionLabel="Go to Profile & Claim"
          />
        </SectionCard>
      ) : (
        <div className="space-y-6">
          <PatientCarePlansCard plans={carePlans} />
          <PatientImmunizationsCard immunizations={immunizations} />
          <PatientCertificatesCard certificates={certificates} />
          <MotionEnter delayMs={40}>
            <PatientReferralsCard
              referrals={referrals}
              titleId="records-referrals-heading"
            />
          </MotionEnter>
          <MotionEnter delayMs={80}>
            <SectionCard
              title="Chronological record"
              titleId="timeline-heading"
              description={`Showing ${events.length} of ${totalCount} recorded items. Filter by clinical category below.`}
            >
              <PatientTimeline events={events} />
            </SectionCard>
          </MotionEnter>
        </div>
      )}
    </div>
  );
}
```

## `src/app/(patient)/patient/medications/page.tsx`
```tsx
import {
  AlertTriangle,
  CheckCircle2,
  HeartPulse,
  Pill,
  Plus,
  Stethoscope,
  Trash2,
} from "lucide-react";
import { MotionEnter } from "@/components/motion/motion-enter";
import {
  formatTimestamp,
  readCachedPatientContext,
} from "@/components/patient/patient-data";
import {
  PatientRefillsAndAdherence,
  type ActiveMedication,
  type MedicationAdherenceSummary,
  type PrescriptionRefillItem,
} from "@/components/patient/patient-refills-and-adherence";
import { Banner } from "@/components/ui/banner";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { SectionCard } from "@/components/ui/section-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SubmitButton } from "@/components/ui/submit-button";
import { refusal } from "@/lib/errors";
import { createServerSupabase } from "@/lib/supabase/server";
import {
  addAssertedFact,
  deleteAssertedFact,
  updateAssertedFact,
} from "./actions";

export const instant = false;

type MedicationRequestRow = {
  id: string;
  status: string;
  medication_code_display: string | null;
  medication_code_code: string | null;
  dose_quantity: number | null;
  dose_unit: string | null;
  route: string | null;
  frequency: string | null;
  duration_days: number | null;
  dispense_quantity: number | null;
  refills_allowed: number | null;
  authored_on: string;
};

type MedicationDispenseRow = {
  id: string;
  medication_request_id: string | null;
  status: string;
  quantity_value: number | null;
  quantity_unit: string | null;
  handed_over_at: string | null;
  created_at: string;
};

type MedicalFactItem = {
  id: string;
  kind: "allergy" | "condition";
  code_display: string | null;
  clinical_status: string | null;
  verification_status: string | null;
  note: string | null;
  recorded_date: string | null;
  provenance?: {
    actor_name?: string | null;
    actor_role?: string | null;
    facility_name?: string | null;
  } | null;
};

type MedicalInfoPayload = {
  provider_recorded?: MedicalFactItem[];
  added_by_you?: MedicalFactItem[];
};

const INPUT_CLASS =
  "w-full rounded-[var(--radius-sm)] border border-line-strong bg-sunken px-3 py-2 text-sm text-ink placeholder:text-ink-4 focus:border-accent-ink focus:outline-none";

function formatDosage(rx: MedicationRequestRow): string {
  const parts: string[] = [];
  if (rx.dose_quantity != null) {
    parts.push(`${rx.dose_quantity}${rx.dose_unit ? ` ${rx.dose_unit}` : ""}`);
  }
  if (rx.route) parts.push(rx.route);
  if (rx.frequency) parts.push(rx.frequency);
  if (rx.duration_days != null) parts.push(`${rx.duration_days} days`);
  return parts.join(" · ") || "As directed by prescriber";
}

export default async function PatientMedicationsPage({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string; err?: string }>;
}) {
  const sp = await searchParams;
  const ctx = await readCachedPatientContext();
  const patient = ctx?.patient ?? null;
  const supabase = await createServerSupabase();

  let prescriptions: MedicationRequestRow[] = [];
  let dispenses: MedicationDispenseRow[] = [];
  let providerFacts: MedicalFactItem[] = [];
  let selfFacts: MedicalFactItem[] = [];
  let refills: PrescriptionRefillItem[] = [];
  let adherence: MedicationAdherenceSummary | null = null;
  let loadError: string | null = null;

  if (patient) {
    const [rxRes, dispRes, medInfoRes, refillsRes, adherenceRes] = await Promise.all([
      supabase
        .from("medication_requests")
        .select(
          "id, status, medication_code_display, medication_code_code, dose_quantity, dose_unit, route, frequency, duration_days, dispense_quantity, refills_allowed, authored_on",
        )
        .eq("patient_id", patient.id)
        .neq("status", "entered-in-error")
        .order("authored_on", { ascending: false })
        .limit(50),
      supabase
        .from("medication_dispenses")
        .select(
          "id, medication_request_id, status, quantity_value, quantity_unit, handed_over_at, created_at",
        )
        .eq("patient_id", patient.id)
        .neq("status", "entered-in-error")
        .order("handed_over_at", { ascending: false, nullsFirst: false })
        .order("created_at", { ascending: false })
        .limit(50),
      supabase.rpc("api_get_my_medical_info"),
      supabase
        .rpc("api_list_prescription_refills", {
          p_patient_id: null,
          p_facility_id: null,
          p_status: null,
        })
        .then(
          (res) => (res.error ? { data: [] } : res),
          () => ({ data: [] }),
        ),
      supabase
        .rpc("api_get_medication_adherence_summary", {
          p_patient_id: null,
          p_days: 30,
        })
        .then(
          (res) => (res.error ? { data: null } : res),
          () => ({ data: null }),
        ),
    ]);

    if (rxRes.error) loadError = rxRes.error.message;
    prescriptions = (rxRes.data ?? []) as MedicationRequestRow[];
    dispenses = (dispRes.data ?? []) as MedicationDispenseRow[];

    const medInfo = (medInfoRes.data ?? {}) as MedicalInfoPayload;
    providerFacts = Array.isArray(medInfo.provider_recorded)
      ? medInfo.provider_recorded
      : [];
    selfFacts = Array.isArray(medInfo.added_by_you)
      ? medInfo.added_by_you
      : [];

    refills = Array.isArray(refillsRes.data)
      ? (refillsRes.data as PrescriptionRefillItem[])
      : [];
    adherence =
      adherenceRes.data && typeof adherenceRes.data === "object"
        ? (adherenceRes.data as MedicationAdherenceSummary)
        : null;
  }

  const activeRx = prescriptions.filter((r) => r.status === "active");
  const activeMedications: ActiveMedication[] = activeRx.map((rx) => ({
    id: rx.id,
    name: rx.medication_code_display || rx.medication_code_code || "Medication",
    doseSummary: formatDosage(rx),
    refillsAllowed: rx.refills_allowed,
  }));
  const pastRx = prescriptions.filter((r) => r.status !== "active");
  const rxNameById = new Map<string, string>();
  for (const r of prescriptions) {
    rxNameById.set(
      r.id,
      r.medication_code_display || r.medication_code_code || "Prescription",
    );
  }

  return (
    <div className="space-y-8">
      <PageHeader
        kicker="Medications & Clinical Profile"
        title="Medications & Info"
        subtitle="Review clinician-prescribed medications, pharmacy dispenses, provider-confirmed medical history, and manage your self-reported allergies, conditions, or OTC notes."
      />

      <div>
        {sp.err && <Banner tone="warn">{refusal(sp.err)}</Banner>}
        {loadError && <Banner tone="warn">{refusal(loadError)}</Banner>}
        {sp.ok === "added" && (
          <Banner>Added to your self-reported medical information.</Banner>
        )}
        {sp.ok === "updated" && (
          <Banner>Updated your self-reported medical entry.</Banner>
        )}
        {sp.ok === "deleted" && (
          <Banner>Removed from your self-reported medical information.</Banner>
        )}
      </div>

      {!patient ? (
        <SectionCard>
          <EmptyState
            icon={<Pill className="h-5 w-5" aria-hidden="true" />}
            title="No patient record linked yet"
            description="Complete your profile or claim a walk-in clinic record to view prescriptions and manage your allergies and conditions."
            actionHref="/patient/profile"
            actionLabel="Go to Profile & Claim"
          />
        </SectionCard>
      ) : (
        <>
          {/* Medication Adherence & Prescription Refill Requests */}
          <PatientRefillsAndAdherence
            activeMedications={activeMedications}
            refills={refills}
            adherence={adherence}
          />

          {/* Active & Past Clinician Prescriptions */}
          <MotionEnter>
            <SectionCard
              title="Active prescriptions"
              titleId="active-rx-heading"
              description={`${activeRx.length} active clinician-authored ${
                activeRx.length === 1 ? "medication" : "medications"
              }.`}
              noPadding={activeRx.length === 0}
            >
              {activeRx.length === 0 ? (
                <EmptyState
                  icon={<Pill className="h-5 w-5" aria-hidden="true" />}
                  title="No active prescriptions"
                  description="Prescriptions signed by clinicians during your visits will appear here automatically."
                />
              ) : (
                <ul className="divide-y divide-line">
                  {activeRx.map((rx) => (
                    <li
                      key={rx.id}
                      className="flex flex-wrap items-start justify-between gap-3 py-3.5 first:pt-0 last:pb-0"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-sm font-semibold text-ink">
                            {rx.medication_code_display ||
                              rx.medication_code_code ||
                              "Medication"}
                          </p>
                          <StatusBadge status={rx.status} />
                        </div>
                        <p className="mt-1 text-xs text-ink-2">
                          {formatDosage(rx)}
                        </p>
                      </div>
                      <div className="text-right font-mono text-xs tabular-nums text-ink-3">
                        <p>{formatTimestamp(rx.authored_on).slice(0, 10)}</p>
                        {rx.refills_allowed != null && (
                          <p className="mt-0.5 text-[11px] text-ink-4">
                            Refills allowed: {rx.refills_allowed}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </SectionCard>
          </MotionEnter>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Past Medications */}
            <MotionEnter delayMs={60}>
              <SectionCard
                title="Past prescriptions"
                titleId="past-rx-heading"
                description="Completed, stopped, or cancelled orders."
                noPadding={pastRx.length === 0}
              >
                {pastRx.length === 0 ? (
                  <EmptyState
                    icon={<CheckCircle2 className="h-5 w-5" aria-hidden="true" />}
                    title="No past prescriptions"
                    description="Completed courses and historical prescriptions will be archived here."
                  />
                ) : (
                  <ul className="divide-y divide-line">
                    {pastRx.map((rx) => (
                      <li
                        key={rx.id}
                        className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-sm font-medium text-ink">
                              {rx.medication_code_display ||
                                rx.medication_code_code ||
                                "Medication"}
                            </p>
                            <StatusBadge status={rx.status} />
                          </div>
                          <p className="mt-0.5 text-xs text-ink-3">
                            {formatDosage(rx)}
                          </p>
                        </div>
                        <span className="shrink-0 font-mono text-[11px] tabular-nums text-ink-3">
                          {formatTimestamp(rx.authored_on).slice(0, 10)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </SectionCard>
            </MotionEnter>

            {/* Pharmacy Dispense History */}
            <MotionEnter delayMs={100}>
              <SectionCard
                title="Pharmacy dispense history"
                titleId="dispenses-heading"
                description="Verified hand-overs recorded by participating pharmacies."
                noPadding={dispenses.length === 0}
              >
                {dispenses.length === 0 ? (
                  <EmptyState
                    icon={<Pill className="h-5 w-5" aria-hidden="true" />}
                    title="No pharmacy dispenses recorded"
                    description="When a participating pharmacy dispenses a prescription, quantity and timestamp appear here."
                  />
                ) : (
                  <ul className="divide-y divide-line">
                    {dispenses.map((d) => (
                      <li
                        key={d.id}
                        className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-sm font-medium text-ink">
                              {(d.medication_request_id &&
                                rxNameById.get(d.medication_request_id)) ||
                                "Dispensed medication"}
                            </p>
                            <StatusBadge status={d.status} />
                          </div>
                          {d.quantity_value != null && (
                            <p className="mt-0.5 font-mono text-xs tabular-nums text-ink-3">
                              Qty: {d.quantity_value} {d.quantity_unit ?? "units"}
                            </p>
                          )}
                        </div>
                        <span className="shrink-0 font-mono text-[11px] tabular-nums text-ink-3">
                          {formatTimestamp(d.handed_over_at ?? d.created_at).slice(0, 10)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </SectionCard>
            </MotionEnter>
          </div>

          {/* Medical Info: Provider-Recorded vs Self-Asserted */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Clinician-Recorded Facts */}
            <MotionEnter delayMs={140}>
              <SectionCard
                title="Clinician-recorded allergies & conditions"
                titleId="provider-facts-heading"
                description="Verified entries documented during clinical encounters (read-only)."
                noPadding={providerFacts.length === 0}
              >
                {providerFacts.length === 0 ? (
                  <EmptyState
                    icon={<Stethoscope className="h-5 w-5" aria-hidden="true" />}
                    title="No clinician-recorded medical facts"
                    description="Allergies and diagnoses documented by your clinicians will appear here with full provenance."
                  />
                ) : (
                  <ul className="divide-y divide-line">
                    {providerFacts.map((fact) => (
                      <li key={fact.id} className="space-y-1 py-3 first:pt-0 last:pb-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`inline-flex items-center gap-1 rounded-[var(--radius-sm)] border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                                fact.kind === "allergy"
                                  ? "border-danger/35 bg-danger-surface text-danger"
                                  : "border-tide/35 bg-sunken text-tide"
                              }`}
                            >
                              {fact.kind === "allergy" ? (
                                <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                              ) : (
                                <HeartPulse className="h-3 w-3" aria-hidden="true" />
                              )}
                              <span>{fact.kind}</span>
                            </span>
                            <span className="text-sm font-semibold text-ink">
                              {fact.code_display || fact.note || "Recorded fact"}
                            </span>
                          </div>
                          {fact.clinical_status && (
                            <StatusBadge status={fact.clinical_status} />
                          )}
                        </div>
                        {fact.note && fact.code_display && (
                          <p className="text-xs text-ink-2">{fact.note}</p>
                        )}
                        {fact.provenance && (
                          <p className="font-mono text-[11px] text-ink-3">
                            Recorded by{" "}
                            {[
                              fact.provenance.actor_name,
                              fact.provenance.facility_name,
                            ]
                              .filter(Boolean)
                              .join(" · ") || "Clinician"}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </SectionCard>
            </MotionEnter>

            {/* Patient-Asserted CRUD */}
            <MotionEnter delayMs={180}>
              <SectionCard
                title="Added by you (allergies, conditions & OTC notes)"
                titleId="self-facts-heading"
                description="Share self-reported allergies, chronic conditions, or over-the-counter medicines with your care team."
              >
                <form
                  action={addAssertedFact}
                  className="mb-5 space-y-3 rounded-[var(--radius-sm)] border border-line bg-sunken/50 p-4"
                >
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="factKind"
                        className="mb-1 block text-xs font-medium text-ink-2"
                      >
                        Category
                      </label>
                      <select id="factKind" name="kind" className={INPUT_CLASS}>
                        <option value="allergy">Allergy</option>
                        <option value="condition">Condition / OTC Note</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="factStatus"
                        className="mb-1 block text-xs font-medium text-ink-2"
                      >
                        Status
                      </label>
                      <select
                        id="factStatus"
                        name="clinicalStatus"
                        className={INPUT_CLASS}
                      >
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                        <option value="resolved">Resolved</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="factDisplay"
                      className="mb-1 block text-xs font-medium text-ink-2"
                    >
                      Name (e.g. Penicillin allergy, Type 2 Diabetes, Vitamin D3 OTC)
                    </label>
                    <input
                      id="factDisplay"
                      name="display"
                      type="text"
                      required
                      placeholder="Enter allergy, condition, or OTC medication"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="factNote"
                      className="mb-1 block text-xs font-medium text-ink-2"
                    >
                      Reaction or notes (optional)
                    </label>
                    <input
                      id="factNote"
                      name="note"
                      type="text"
                      placeholder="e.g. Mild rash; taking 1000 IU daily"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div className="flex justify-end">
                    <SubmitButton className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-accent px-3.5 py-2 text-xs font-semibold text-accent-fg hover:bg-accent-hover">
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Add to my info</span>
                    </SubmitButton>
                  </div>
                </form>

                {selfFacts.length === 0 ? (
                  <p className="text-center text-xs text-ink-3">
                    You haven&apos;t added any self-reported entries yet.
                  </p>
                ) : (
                  <ul className="space-y-3">
                    {selfFacts.map((fact) => (
                      <li
                        key={fact.id}
                        className="rounded-[var(--radius-sm)] border border-line bg-sunken/40 p-3.5"
                      >
                        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span
                              className={`rounded-[var(--radius-sm)] border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                                fact.kind === "allergy"
                                  ? "border-danger/35 bg-danger-surface text-danger"
                                  : "border-tide/35 bg-surface text-tide"
                              }`}
                            >
                              {fact.kind}
                            </span>
                            <span className="text-sm font-semibold text-ink">
                              {fact.code_display || fact.note || "Self-reported entry"}
                            </span>
                          </div>
                          <form action={deleteAssertedFact}>
                            <input type="hidden" name="kind" value={fact.kind} />
                            <input type="hidden" name="id" value={fact.id} />
                            <SubmitButton
                              aria-label="Remove self-reported entry"
                              className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-danger/35 bg-danger-surface px-2.5 py-1 text-[11px] font-semibold text-danger hover:bg-danger/20"
                            >
                              <Trash2 className="h-3 w-3" aria-hidden="true" />
                              <span>Remove</span>
                            </SubmitButton>
                          </form>
                        </div>

                        <form
                          action={updateAssertedFact}
                          className="grid gap-2 sm:grid-cols-[120px_minmax(0,1fr)_auto]"
                        >
                          <input type="hidden" name="kind" value={fact.kind} />
                          <input type="hidden" name="id" value={fact.id} />
                          <select
                            name="clinicalStatus"
                            aria-label="Entry status"
                            defaultValue={fact.clinical_status ?? "active"}
                            className="rounded-[var(--radius-sm)] border border-line-strong bg-surface px-2 py-1.5 text-xs text-ink"
                          >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                            <option value="resolved">Resolved</option>
                          </select>
                          <input
                            type="text"
                            name="note"
                            aria-label="Entry note"
                            defaultValue={fact.note ?? ""}
                            placeholder="Update note…"
                            className="rounded-[var(--radius-sm)] border border-line-strong bg-surface px-2.5 py-1.5 text-xs text-ink"
                          />
                          <SubmitButton className="rounded-[var(--radius-sm)] border border-line-strong bg-raised px-3 py-1.5 text-xs font-semibold text-ink hover:bg-hover">
                            Save
                          </SubmitButton>
                        </form>
                      </li>
                    ))}
                  </ul>
                )}
              </SectionCard>
            </MotionEnter>
          </div>
        </>
      )}
    </div>
  );
}
```

## `src/app/(patient)/patient/consents/page.tsx`
```tsx
import Link from "next/link";
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Unlock,
  UserCheck,
  XCircle,
} from "lucide-react";
import { MotionEnter } from "@/components/motion/motion-enter";
import {
  formatShortDate,
  formatTimestamp,
  readCachedPatientContext,
} from "@/components/patient/patient-data";
import { Banner } from "@/components/ui/banner";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { PasswordInput } from "@/components/ui/password-input";
import { SectionCard } from "@/components/ui/section-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SubmitButton } from "@/components/ui/submit-button";
import { refusal } from "@/lib/errors";
import { createServerSupabase } from "@/lib/supabase/server";
import {
  approveConsentRequest,
  declineConsentRequest,
  grantScopedConsent,
  revokeAllConsents,
  revokeSingleConsent,
  setSharingPosture,
  updateConsentScope,
} from "./actions";

export const instant = false;

type ConsentItem = {
  id: string;
  grantee_type: string;
  grantee_label: string | null;
  scope: string;
  category: string | null;
  status: string;
  expires_at: string | null;
  is_provider_request?: boolean;
  created_at: string;
  access_level?: string | null;
};

type GranteeOption = {
  grantee_type: string;
  id: string;
  label: string;
  sublabel: string | null;
};

const SELECT_CLASS =
  "rounded-[var(--radius-sm)] border border-line-strong bg-sunken px-2.5 py-1.5 text-xs text-ink focus:border-accent-ink focus:outline-none";

const INPUT_CLASS =
  "w-full rounded-[var(--radius-sm)] border border-line-strong bg-sunken px-3 py-2 text-sm text-ink placeholder:text-ink-4 focus:border-accent-ink focus:outline-none";

export default async function PatientConsentsPage({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string; err?: string; p?: string; n?: string }>;
}) {
  const sp = await searchParams;
  const ctx = await readCachedPatientContext();
  const patient = ctx?.patient ?? null;
  const supabase = await createServerSupabase();

  let consents: ConsentItem[] = [];
  let facilities: GranteeOption[] = [];
  let hasVaultPin = false;
  let vaultedCount = 0;
  let loadError: string | null = null;

  if (patient) {
    const [consentsRes, directConsentsRes, granteesRes, vaultPinRes, vaultItemsRes] =
      await Promise.all([
        supabase.rpc("api_list_my_consents"),
        supabase
          .from("consents")
          .select("id, access_level")
          .eq("patient_id", patient.id),
        supabase.rpc("api_search_consent_grantees", {
          p_query: "",
          p_grantee_type: "facility",
        }),
        supabase.rpc("api_has_vault_pin"),
        supabase
          .from("vault_items")
          .select("id", { count: "exact", head: true })
          .eq("patient_id", patient.id),
      ]);

    if (consentsRes.error) loadError = consentsRes.error.message;

    const accessLevelById = new Map<string, string>();
    if (Array.isArray(directConsentsRes.data)) {
      for (const row of directConsentsRes.data as {
        id: string;
        access_level?: string | null;
      }[]) {
        if (row.id && row.access_level) {
          accessLevelById.set(row.id, row.access_level);
        }
      }
    }

    const rawList = Array.isArray(consentsRes.data)
      ? (consentsRes.data as ConsentItem[])
      : [];
    consents = rawList.map((c) => ({
      ...c,
      access_level: accessLevelById.get(c.id) ?? c.access_level ?? "read_only",
    }));

    if (Array.isArray(granteesRes.data)) {
      facilities = (granteesRes.data as GranteeOption[]).filter(
        (g) => g.grantee_type === "facility" && g.id,
      );
    }

    hasVaultPin = Boolean(vaultPinRes.data);
    vaultedCount = Number(vaultItemsRes.count ?? 0);
  }

  const pendingRequests = consents.filter((c) => c.status === "proposed");
  const activeConsents = consents.filter((c) => c.status === "active");
  const posture = patient?.record_sharing_posture ?? "private";
  const targetPosture = posture === "open" ? "private" : "open";

  return (
    <div className="space-y-8">
      <PageHeader
        kicker="Patient Sovereignty"
        title="Consents & Vault"
        subtitle="Control global record sharing posture, approve or decline access requests, adjust read-only vs read-write scopes, and inspect your Privacy Vault."
        actions={
          <Link
            href="/patient/access-history"
            className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-line-strong bg-raised px-3.5 py-2 text-xs font-semibold text-ink shadow-[var(--lift-sm)] hover:bg-hover"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-tide" aria-hidden="true" />
            <span>View audit receipts</span>
          </Link>
        }
      />

      <div>
        {sp.err && <Banner tone="warn">{refusal(sp.err)}</Banner>}
        {loadError && <Banner tone="warn">{refusal(loadError)}</Banner>}
        {sp.ok === "posture" && (
          <Banner>
            Record sharing posture updated to{" "}
            {sp.p === "open" ? "Open Network" : "Private Vault"}.
          </Banner>
        )}
        {sp.ok === "approved" && (
          <Banner>Consent request approved with your chosen access scope.</Banner>
        )}
        {sp.ok === "declined" && <Banner>Consent request declined.</Banner>}
        {sp.ok === "granted" && <Banner>New scoped consent granted.</Banner>}
        {sp.ok === "updated" && <Banner>Active consent scope updated.</Banner>}
        {sp.ok === "revoked" && (
          <Banner>Consent revoked immediately. Future reads are blocked.</Banner>
        )}
        {sp.ok === "revoked_all" && (
          <Banner tone="warn">
            Emergency revocation complete ({Number(sp.n ?? 0)} active grants and
            pending requests closed).
          </Banner>
        )}
      </div>

      {!patient ? (
        <SectionCard>
          <EmptyState
            icon={<ShieldCheck className="h-5 w-5" aria-hidden="true" />}
            title="No patient record linked yet"
            description="Complete your profile or claim a walk-in clinic record to manage your consent rules and privacy vault."
            actionHref="/patient/profile"
            actionLabel="Go to Profile & Claim"
          />
        </SectionCard>
      ) : (
        <>
          {/* Global Record Sharing Posture + Privacy Vault Status */}
          <div className="grid gap-6 lg:grid-cols-2">
            <MotionEnter>
              <SectionCard
                title="Global record sharing posture"
                titleId="posture-heading"
                description="Switching between Private and Open requires your account password for step-up verification."
              >
                <div className="mb-4 flex items-center justify-between gap-3 rounded-[var(--radius-sm)] border border-line bg-sunken/50 px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    {posture === "open" ? (
                      <Unlock className="h-4 w-4 text-warn" aria-hidden="true" />
                    ) : (
                      <Lock className="h-4 w-4 text-success" aria-hidden="true" />
                    )}
                    <div>
                      <p className="text-sm font-semibold text-ink">
                        {posture === "open" ? "Open sharing" : "Private by default"}
                      </p>
                      <p className="text-xs text-ink-3">
                        {posture === "open"
                          ? "Treating clinicians across Wumi can view prior non-vaulted records during an active visit."
                          : "Only explicitly consented facilities or providers can read your history."}
                      </p>
                    </div>
                  </div>
                </div>

                <form action={setSharingPosture} className="space-y-3">
                  <input type="hidden" name="posture" value={targetPosture} />
                  <div>
                    <label
                      htmlFor="postureStepupPassword"
                      className="mb-1.5 block text-xs font-medium text-ink-2"
                    >
                      Confirm account password to switch to{" "}
                      <span className="font-semibold text-ink">
                        {targetPosture === "open" ? "Open" : "Private"}
                      </span>
                    </label>
                    <PasswordInput
                      id="postureStepupPassword"
                      name="stepupPassword"
                      required
                      autoComplete="current-password"
                      placeholder="Enter your Wumi password"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div className="flex justify-end">
                    <SubmitButton className="rounded-[var(--radius-sm)] bg-accent px-4 py-2 text-xs font-semibold text-accent-fg shadow-[var(--lift-sm)] hover:bg-accent-hover">
                      {targetPosture === "open"
                        ? "Switch to Open sharing"
                        : "Switch to Private vault"}
                    </SubmitButton>
                  </div>
                </form>
              </SectionCard>
            </MotionEnter>

            <MotionEnter delayMs={60}>
              <SectionCard
                title="Privacy Vault posture"
                titleId="vault-heading"
                description="Sensitive items placed in your Privacy Vault remain hidden even from consented providers until you explicitly unlock."
              >
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-[var(--radius-sm)] border border-line bg-sunken/50 p-3.5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-3">
                        Vault PIN status
                      </p>
                      <p className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-ink">
                        {hasVaultPin ? (
                          <>
                            <Lock className="h-4 w-4 text-success" aria-hidden="true" />
                            <span>PIN configured</span>
                          </>
                        ) : (
                          <>
                            <Unlock className="h-4 w-4 text-ink-3" aria-hidden="true" />
                            <span>Not configured</span>
                          </>
                        )}
                      </p>
                    </div>
                    <div className="rounded-[var(--radius-sm)] border border-line bg-sunken/50 p-3.5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-3">
                        Protected items
                      </p>
                      <p className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-ink">
                        {vaultedCount}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-ink-3">
                    Vaulted encounters, lab results, or prescriptions render as{" "}
                    <span className="font-mono text-ink-2">&ldquo;Protected record&rdquo;</span>{" "}
                    across timelines and are excluded from routine provider reads and
                    open-sharing lookups.
                  </p>
                </div>
              </SectionCard>
            </MotionEnter>
          </div>

          {/* Pending Consent Requests Queue */}
          <MotionEnter delayMs={100}>
            <SectionCard
              title="Pending consent requests"
              titleId="pending-consents-heading"
              description={`${pendingRequests.length} clinician or facility ${
                pendingRequests.length === 1 ? "request" : "requests"
              } awaiting approval.`}
              noPadding={pendingRequests.length === 0}
            >
              {pendingRequests.length === 0 ? (
                <EmptyState
                  icon={<CheckCircle2 className="h-5 w-5" aria-hidden="true" />}
                  title="No pending access requests"
                  description="When a doctor or clinic requests access to your medical history, it will appear here for you to approve with exact scope and expiry or decline."
                />
              ) : (
                <ul className="divide-y divide-line">
                  {pendingRequests.map((req) => (
                    <li
                      key={req.id}
                      className="space-y-3 py-4 first:pt-0 last:pb-0"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            {req.grantee_type === "facility" ? (
                              <Building2
                                className="h-4 w-4 text-tide"
                                aria-hidden="true"
                              />
                            ) : (
                              <UserCheck
                                className="h-4 w-4 text-accent-ink"
                                aria-hidden="true"
                              />
                            )}
                            <p className="text-sm font-semibold text-ink">
                              {req.grantee_label || "Requesting provider"}
                            </p>
                            <StatusBadge status="pending" />
                          </div>
                          <p className="mt-1 font-mono text-xs text-ink-3">
                            Requested scope:{" "}
                            {req.scope === "category" && req.category
                              ? `Category (${req.category})`
                              : "Whole record"}{" "}
                            · {formatTimestamp(req.created_at)}
                          </p>
                        </div>

                        <form action={declineConsentRequest}>
                          <input type="hidden" name="consentId" value={req.id} />
                          <SubmitButton className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-danger/35 bg-danger-surface px-3 py-1.5 text-xs font-semibold text-danger hover:bg-danger/20">
                            <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Decline</span>
                          </SubmitButton>
                        </form>
                      </div>

                      <form
                        action={approveConsentRequest}
                        className="flex flex-wrap items-center gap-2 rounded-[var(--radius-sm)] border border-line bg-sunken/50 p-3"
                      >
                        <input type="hidden" name="consentId" value={req.id} />
                        <label className="sr-only" htmlFor={`approve-level-${req.id}`}>
                          Access level
                        </label>
                        <select
                          id={`approve-level-${req.id}`}
                          name="accessLevel"
                          defaultValue="read_only"
                          className={SELECT_CLASS}
                        >
                          <option value="read_only">Read only</option>
                          <option value="read_write">Read &amp; write</option>
                        </select>
                        <label className="sr-only" htmlFor={`approve-exp-${req.id}`}>
                          Expiry duration
                        </label>
                        <select
                          id={`approve-exp-${req.id}`}
                          name="expiryDays"
                          defaultValue="30"
                          className={SELECT_CLASS}
                        >
                          <option value="7">Expires in 7 days</option>
                          <option value="30">Expires in 30 days</option>
                          <option value="90">Expires in 90 days</option>
                          <option value="0">No expiry</option>
                        </select>
                        <SubmitButton className="ml-auto inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-accent px-3.5 py-1.5 text-xs font-semibold text-accent-fg hover:bg-accent-hover">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Approve request</span>
                        </SubmitButton>
                      </form>
                    </li>
                  ))}
                </ul>
              )}
            </SectionCard>
          </MotionEnter>

          {/* Active Consents + Grant New Scoped Consent */}
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
            <MotionEnter delayMs={140}>
              <SectionCard
                title="Active consents"
                titleId="active-consents-heading"
                description={`${activeConsents.length} active ${
                  activeConsents.length === 1 ? "grant" : "grants"
                }. Adjust access level or revoke anytime.`}
                noPadding={activeConsents.length === 0}
              >
                {activeConsents.length === 0 ? (
                  <EmptyState
                    icon={<ShieldCheck className="h-5 w-5" aria-hidden="true" />}
                    title="No active consents"
                    description="You have not granted standing access to any facility or clinician."
                  />
                ) : (
                  <ul className="divide-y divide-line">
                    {activeConsents.map((consent) => (
                      <li
                        key={consent.id}
                        className="space-y-3 py-4 first:pt-0 last:pb-0"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="text-sm font-semibold text-ink">
                                {consent.grantee_label || "Authorized Grantee"}
                              </p>
                              <span className="rounded-[var(--radius-sm)] border border-line-strong bg-sunken px-2 py-0.5 font-mono text-[10px] uppercase text-ink-2">
                                {consent.grantee_type}
                              </span>
                              <span className="rounded-[var(--radius-sm)] border border-accent-ink/35 bg-accent-surface px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-accent-ink">
                                {consent.access_level === "read_write"
                                  ? "Read & Write"
                                  : "Read Only"}
                              </span>
                            </div>
                            <p className="mt-1 font-mono text-xs text-ink-3">
                              Scope:{" "}
                              {consent.scope === "category" && consent.category
                                ? `Category · ${consent.category}`
                                : "Whole record"}{" "}
                              ·{" "}
                              {consent.expires_at
                                ? `Expires ${formatShortDate(consent.expires_at)}`
                                : "No expiry"}
                            </p>
                          </div>

                          <form action={revokeSingleConsent}>
                            <input
                              type="hidden"
                              name="consentId"
                              value={consent.id}
                            />
                            <SubmitButton className="rounded-[var(--radius-sm)] border border-danger/35 bg-danger-surface px-3 py-1.5 text-xs font-semibold text-danger hover:bg-danger/20">
                              Revoke
                            </SubmitButton>
                          </form>
                        </div>

                        <form
                          action={updateConsentScope}
                          className="flex flex-wrap items-center gap-2 rounded-[var(--radius-sm)] border border-line bg-sunken/40 px-3 py-2"
                        >
                          <input
                            type="hidden"
                            name="consentId"
                            value={consent.id}
                          />
                          <select
                            name="accessLevel"
                            aria-label="Update access level"
                            defaultValue={consent.access_level ?? "read_only"}
                            className={SELECT_CLASS}
                          >
                            <option value="read_only">Read only</option>
                            <option value="read_write">Read &amp; write</option>
                          </select>
                          <select
                            name="expiryDays"
                            aria-label="Update expiry"
                            defaultValue=""
                            className={SELECT_CLASS}
                          >
                            <option value="">Keep current expiry</option>
                            <option value="7">Set 7 days</option>
                            <option value="30">Set 30 days</option>
                            <option value="90">Set 90 days</option>
                            <option value="clear">Remove expiry</option>
                          </select>
                          <SubmitButton className="ml-auto rounded-[var(--radius-sm)] border border-line-strong bg-raised px-3 py-1.5 text-xs font-semibold text-ink hover:bg-hover">
                            Update scope
                          </SubmitButton>
                        </form>
                      </li>
                    ))}
                  </ul>
                )}
              </SectionCard>
            </MotionEnter>

            <div className="space-y-6">
              {/* Grant Scoped Consent to a Facility */}
              <MotionEnter delayMs={180}>
                <SectionCard
                  title="Grant scoped consent"
                  titleId="grant-consent-heading"
                  description="Proactively share whole or category-scoped access with a participating clinic."
                >
                  {facilities.length === 0 ? (
                    <p className="text-xs text-ink-3">
                      No participating facilities available to grant at this time.
                    </p>
                  ) : (
                    <form action={grantScopedConsent} className="space-y-3">
                      <input type="hidden" name="patientId" value={patient.id} />
                      <div>
                        <label
                          htmlFor="grantFacility"
                          className="mb-1 block text-xs font-medium text-ink-2"
                        >
                          Facility
                        </label>
                        <select
                          id="grantFacility"
                          name="granteeFacilityId"
                          required
                          className={INPUT_CLASS}
                        >
                          {facilities.map((f) => (
                            <option key={f.id} value={f.id}>
                              {f.label}
                              {f.sublabel ? ` (${f.sublabel})` : ""}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="grid grid-cols-2 gap-2.5">
                        <div>
                          <label
                            htmlFor="grantScope"
                            className="mb-1 block text-xs font-medium text-ink-2"
                          >
                            Scope
                          </label>
                          <select
                            id="grantScope"
                            name="scope"
                            defaultValue="whole"
                            className={INPUT_CLASS}
                          >
                            <option value="whole">Whole record</option>
                            <option value="category">Single category</option>
                          </select>
                        </div>
                        <div>
                          <label
                            htmlFor="grantCategory"
                            className="mb-1 block text-xs font-medium text-ink-2"
                          >
                            Category (if scoped)
                          </label>
                          <select
                            id="grantCategory"
                            name="category"
                            defaultValue="labs"
                            className={INPUT_CLASS}
                          >
                            <option value="labs">Labs</option>
                            <option value="prescriptions">Prescriptions</option>
                            <option value="encounters">Encounters</option>
                            <option value="imaging">Imaging</option>
                          </select>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2.5">
                        <div>
                          <label
                            htmlFor="grantAccessLevel"
                            className="mb-1 block text-xs font-medium text-ink-2"
                          >
                            Access level
                          </label>
                          <select
                            id="grantAccessLevel"
                            name="accessLevel"
                            defaultValue="read_only"
                            className={INPUT_CLASS}
                          >
                            <option value="read_only">Read only</option>
                            <option value="read_write">Read &amp; write</option>
                          </select>
                        </div>
                        <div>
                          <label
                            htmlFor="grantExpiry"
                            className="mb-1 block text-xs font-medium text-ink-2"
                          >
                            Expiry
                          </label>
                          <select
                            id="grantExpiry"
                            name="expiryDays"
                            defaultValue="30"
                            className={INPUT_CLASS}
                          >
                            <option value="7">7 days</option>
                            <option value="30">30 days</option>
                            <option value="90">90 days</option>
                            <option value="0">No expiry</option>
                          </select>
                        </div>
                      </div>
                      <SubmitButton className="w-full rounded-[var(--radius-sm)] bg-accent px-4 py-2 text-xs font-semibold text-accent-fg hover:bg-accent-hover">
                        Grant consent
                      </SubmitButton>
                    </form>
                  )}
                </SectionCard>
              </MotionEnter>

              {/* Emergency Revoke All */}
              <MotionEnter delayMs={220}>
                <section
                  aria-labelledby="emergency-revoke-heading"
                  className="rounded-[var(--radius-md)] border border-danger/40 bg-danger-surface/60 p-5 shadow-[var(--lift-sm)]"
                >
                  <div className="flex items-start gap-2.5">
                    <ShieldAlert
                      className="mt-0.5 h-5 w-5 shrink-0 text-danger"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <h2
                        id="emergency-revoke-heading"
                        className="text-sm font-semibold text-danger"
                      >
                        Emergency revoke all consents
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-ink-2">
                        Immediately revokes every active facility and clinician grant
                        and declines all pending requests in a single audited action.
                      </p>
                      <form action={revokeAllConsents} className="mt-3 space-y-2.5">
                        <input type="hidden" name="patientId" value={patient.id} />
                        <input
                          type="text"
                          name="reason"
                          aria-label="Reason for revoking all consents"
                          placeholder="Optional reason (recorded in audit log)"
                          className="w-full rounded-[var(--radius-sm)] border border-danger/35 bg-surface px-3 py-1.5 text-xs text-ink placeholder:text-ink-4"
                        />
                        <SubmitButton
                          disabled={
                            activeConsents.length === 0 &&
                            pendingRequests.length === 0
                          }
                          className="inline-flex w-full items-center justify-center gap-1.5 rounded-[var(--radius-sm)] border border-danger/50 bg-danger-surface px-3.5 py-2 text-xs font-semibold text-danger hover:bg-danger/20 disabled:opacity-50"
                        >
                          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Revoke all consents</span>
                        </SubmitButton>
                      </form>
                    </div>
                  </div>
                </section>
              </MotionEnter>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
```

## `src/app/(patient)/patient/appointments/page.tsx`
```tsx
import { Building2, Calendar, Clock, Stethoscope, XCircle } from "lucide-react";
import { MotionEnter } from "@/components/motion/motion-enter";
import {
  AppointmentBookingForm,
  type BookableProvider,
  type BookingSubject,
} from "@/components/patient/appointment-booking-form";
import {
  formatTimestamp,
  readCachedPatientContext,
} from "@/components/patient/patient-data";
import {
  PatientReferralsCard,
  parsePatientReferrals,
  type PatientReferralRow,
} from "@/components/patient/patient-referrals-card";
import { Banner } from "@/components/ui/banner";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { SectionCard } from "@/components/ui/section-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SubmitButton } from "@/components/ui/submit-button";
import { refusal } from "@/lib/errors";
import { createServerSupabase } from "@/lib/supabase/server";
import { cancelMyAppointment } from "./actions";

export const instant = false;

type AppointmentRow = {
  id: string;
  status: string;
  start_time: string | null;
  end_time: string | null;
  description: string | null;
  created_at: string;
};

type AppointmentLabel = {
  practitioner_label?: string | null;
  practitioner_specialty?: string | null;
  facility_label?: string | null;
  facility_type?: string | null;
};

const CANCELLABLE = new Set(["booked", "pending", "arrived"]);

export default async function PatientAppointmentsPage({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string; err?: string }>;
}) {
  const sp = await searchParams;
  const ctx = await readCachedPatientContext();
  const patient = ctx?.patient ?? null;
  const supabase = await createServerSupabase();

  let appointments: AppointmentRow[] = [];
  let labels: Record<string, AppointmentLabel> = {};
  let subjects: BookingSubject[] = [];
  let providers: BookableProvider[] = [];
  let referrals: PatientReferralRow[] = [];
  let loadError: string | null = null;

  if (patient) {
    const [apptsRes, subjectsRes, providersRes, referralsRes] = await Promise.all([
      supabase
        .from("appointments")
        .select("id, status, start_time, end_time, description, created_at")
        .eq("patient_id", patient.id)
        .neq("status", "entered-in-error")
        .order("start_time", { ascending: false, nullsFirst: false })
        .limit(60),
      supabase.rpc("api_list_booking_subjects"),
      supabase.rpc("api_search_providers", {
        p_query: "",
        p_mode: "provider",
        p_organization_id: null,
        p_specialty_code: null,
      }),
      supabase.rpc("api_list_my_referrals").then(
        (res) => (res.error ? { data: null } : res),
        () => ({ data: null }),
      ),
    ]);

    referrals = parsePatientReferrals(referralsRes.data);

    if (apptsRes.error) loadError = apptsRes.error.message;
    appointments = (apptsRes.data ?? []) as AppointmentRow[];
    subjects = Array.isArray(subjectsRes.data)
      ? (subjectsRes.data as BookingSubject[])
      : [
          {
            patient_id: patient.id,
            label: [patient.given_name, patient.family_name]
              .filter(Boolean)
              .join(" "),
            relationship: null,
            is_self: true,
          },
        ];

    if (Array.isArray(providersRes.data)) {
      providers = (providersRes.data as BookableProvider[]).filter(
        (p) =>
          p.practitioner_id &&
          Array.isArray(p.organizations) &&
          p.organizations.length > 0,
      );
    }

    if (appointments.length > 0) {
      const labelRes = await supabase.rpc("api_get_appointment_labels", {
        p_appointment_ids: appointments.map((a) => a.id),
      });
      if (!labelRes.error && labelRes.data && typeof labelRes.data === "object") {
        labels = labelRes.data as Record<string, AppointmentLabel>;
      }
    }
  }

  const nowIso = new Date().toISOString();
  const upcoming = appointments.filter(
    (a) =>
      CANCELLABLE.has(a.status) &&
      (!a.start_time || a.start_time >= nowIso),
  );
  const past = appointments.filter((a) => !upcoming.some((u) => u.id === a.id));

  return (
    <div className="space-y-8">
      <PageHeader
        kicker="Scheduling"
        title="Appointments"
        subtitle="Manage upcoming clinic visits, cancel appointments with one click, or book an open slot with participating clinicians."
      />

      <div>
        {sp.err && <Banner tone="warn">{refusal(sp.err)}</Banner>}
        {loadError && <Banner tone="warn">{refusal(loadError)}</Banner>}
        {sp.ok === "booked" && (
          <Banner>Your appointment has been booked and confirmed.</Banner>
        )}
        {sp.ok === "cancelled" && (
          <Banner>Your appointment has been cancelled.</Banner>
        )}
      </div>

      {!patient ? (
        <SectionCard>
          <EmptyState
            icon={<Calendar className="h-5 w-5" aria-hidden="true" />}
            title="No patient record linked yet"
            description="Complete your profile or claim a walk-in clinic record to book and manage appointments."
            actionHref="/patient/profile"
            actionLabel="Go to Profile & Claim"
          />
        </SectionCard>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div className="space-y-6">
            {/* Upcoming Appointments */}
            <MotionEnter>
              <SectionCard
                title="Upcoming visits"
                titleId="upcoming-visits-heading"
                description={`${upcoming.length} confirmed ${
                  upcoming.length === 1 ? "visit" : "visits"
                } ahead.`}
                noPadding={upcoming.length === 0}
              >
                {upcoming.length === 0 ? (
                  <EmptyState
                    icon={<Calendar className="h-5 w-5" aria-hidden="true" />}
                    title="No upcoming appointments"
                    description="Choose a clinician and available slot in the booking panel to schedule your next visit."
                  />
                ) : (
                  <ul className="divide-y divide-line">
                    {upcoming.map((appt) => {
                      const lbl = labels[appt.id];
                      return (
                        <li
                          key={appt.id}
                          className="flex flex-wrap items-start justify-between gap-4 py-4 first:pt-0 last:pb-0"
                        >
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <Stethoscope
                                className="h-4 w-4 shrink-0 text-accent-ink"
                                aria-hidden="true"
                              />
                              <p className="text-sm font-semibold text-ink">
                                {lbl?.practitioner_label ?? "Assigned Clinician"}
                              </p>
                              <StatusBadge status={appt.status} />
                            </div>
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-3">
                              {lbl?.practitioner_specialty && (
                                <span>{lbl.practitioner_specialty}</span>
                              )}
                              {lbl?.facility_label && (
                                <span className="inline-flex items-center gap-1">
                                  <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>{lbl.facility_label}</span>
                                </span>
                              )}
                            </div>
                            <p className="inline-flex items-center gap-1.5 font-mono text-xs tabular-nums text-ink-2">
                              <Clock className="h-3.5 w-3.5 text-tide" aria-hidden="true" />
                              <span>{formatTimestamp(appt.start_time)}</span>
                            </p>
                            {appt.description && (
                              <p className="text-xs text-ink-2">{appt.description}</p>
                            )}
                          </div>

                          <form action={cancelMyAppointment}>
                            <input
                              type="hidden"
                              name="appointmentId"
                              value={appt.id}
                            />
                            <SubmitButton className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-danger/35 bg-danger-surface px-3 py-1.5 text-xs font-semibold text-danger hover:bg-danger/20">
                              <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Cancel</span>
                            </SubmitButton>
                          </form>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </SectionCard>
            </MotionEnter>

            {/* Past Appointments */}
            <MotionEnter delayMs={80}>
              <SectionCard
                title="Past & cancelled visits"
                titleId="past-visits-heading"
                description="Historical appointments across your Wumi clinics."
                noPadding={past.length === 0}
              >
                {past.length === 0 ? (
                  <EmptyState
                    icon={<Clock className="h-5 w-5" aria-hidden="true" />}
                    title="No past appointments"
                    description="Completed and cancelled appointments will remain listed here for reference."
                  />
                ) : (
                  <ul className="divide-y divide-line">
                    {past.map((appt) => {
                      const lbl = labels[appt.id];
                      return (
                        <li
                          key={appt.id}
                          className="flex flex-wrap items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="text-sm font-medium text-ink">
                                {lbl?.practitioner_label ?? "Clinician visit"}
                              </p>
                              <StatusBadge status={appt.status} />
                            </div>
                            <p className="mt-0.5 text-xs text-ink-3">
                              {[lbl?.practitioner_specialty, lbl?.facility_label]
                                .filter(Boolean)
                                .join(" · ") || appt.description || "Clinic appointment"}
                            </p>
                          </div>
                          <span className="shrink-0 font-mono text-xs tabular-nums text-ink-3">
                            {formatTimestamp(appt.start_time ?? appt.created_at)}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </SectionCard>
            </MotionEnter>
            {/* Specialist Referrals */}
            <MotionEnter delayMs={100}>
              <PatientReferralsCard
                referrals={referrals}
                titleId="appointments-referrals-heading"
              />
            </MotionEnter>
          </div>

          {/* Book Appointment Form */}
          <MotionEnter delayMs={120}>
            <SectionCard
              title="Book an appointment"
              titleId="book-appointment-heading"
              description="Live slot availability straight from each clinician's schedule."
            >
              <AppointmentBookingForm subjects={subjects} providers={providers} />
            </SectionCard>
          </MotionEnter>
        </div>
      )}
    </div>
  );
}
```

## `src/app/(patient)/patient/messages/page.tsx`
```tsx
import Link from "next/link";
import { Building2, MessageSquare } from "lucide-react";
import {
  CareMessagesThread,
  type CareMessageRecord,
} from "@/components/care-messages-thread";
import { MotionEnter } from "@/components/motion/motion-enter";
import { readCachedPatientContext } from "@/components/patient/patient-data";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { SectionCard } from "@/components/ui/section-card";
import { createServerSupabase } from "@/lib/supabase/server";
import { markPatientMessagesRead, sendPatientCareMessage } from "./actions";

export const instant = false;

const DEV_CLINIC_ID = "00000000-0000-0000-0000-0000000000c1";
const DEV_CLINIC_NAME = "Wumi Dev Clinic";

type FacilityChoice = {
  id: string;
  name: string;
};

type GranteeFacilityRow = {
  grantee_type?: string | null;
  id?: string | null;
  label?: string | null;
};

export default async function PatientMessagesPage({
  searchParams,
}: {
  searchParams: Promise<{ facility?: string }>;
}) {
  const sp = await searchParams;
  const ctx = await readCachedPatientContext();
  const patient = ctx?.patient ?? null;
  const supabase = await createServerSupabase();

  let facilities: FacilityChoice[] = [];
  let activeFacility: FacilityChoice | null = null;
  let threadMessages: CareMessageRecord[] = [];

  if (patient) {
    const [allMessagesRes, encountersRes, consentsRes, granteesRes] =
      await Promise.all([
        supabase
          .rpc("api_list_care_messages", {
            p_patient_id: null,
            p_facility_id: null,
            p_limit: 100,
          })
          .then(
            (res) => (res.error ? { data: [] } : res),
            () => ({ data: [] }),
          ),
        supabase
          .from("encounters")
          .select("organization_id")
          .eq("patient_id", patient.id)
          .neq("status", "entered-in-error")
          .order("updated_at", { ascending: false })
          .limit(50)
          .then(
            (res) => (res.error ? { data: [] } : res),
            () => ({ data: [] }),
          ),
        supabase
          .from("consents")
          .select("grantee_facility_id")
          .eq("patient_id", patient.id)
          .eq("status", "active")
          .is("revoked_at", null)
          .not("grantee_facility_id", "is", null)
          .limit(50)
          .then(
            (res) => (res.error ? { data: [] } : res),
            () => ({ data: [] }),
          ),
        supabase
          .rpc("api_search_consent_grantees", {
            p_query: "",
            p_grantee_type: "facility",
          })
          .then(
            (res) => (res.error ? { data: [] } : res),
            () => ({ data: [] }),
          ),
      ]);

    const allMessages: CareMessageRecord[] = Array.isArray(allMessagesRes.data)
      ? (allMessagesRes.data as CareMessageRecord[])
      : [];

    const nameById = new Map<string, string>([[DEV_CLINIC_ID, DEV_CLINIC_NAME]]);
    if (Array.isArray(granteesRes.data)) {
      for (const row of granteesRes.data as GranteeFacilityRow[]) {
        if (row.grantee_type === "facility" && row.id && row.label) {
          nameById.set(row.id, row.label);
        }
      }
    }
    for (const msg of allMessages) {
      if (msg.facility_id && msg.facility_name) {
        nameById.set(msg.facility_id, msg.facility_name);
      }
    }

    const seen = new Set<string>();
    const ordered: FacilityChoice[] = [];
    const addFacility = (id: string | null | undefined, fallbackName?: string | null) => {
      const cleanId = (id ?? "").trim();
      if (!cleanId || seen.has(cleanId)) return;
      seen.add(cleanId);
      ordered.push({
        id: cleanId,
        name: nameById.get(cleanId) ?? fallbackName?.trim() ?? "Care clinic",
      });
    };

    // Prioritize clinics with the newest messages so active conversations open first.
    for (let i = allMessages.length - 1; i >= 0; i -= 1) {
      const msg = allMessages[i];
      addFacility(msg.facility_id, msg.facility_name);
    }

    if (Array.isArray(encountersRes.data)) {
      for (const enc of encountersRes.data as { organization_id?: string | null }[]) {
        addFacility(enc.organization_id);
      }
    }

    if (Array.isArray(consentsRes.data)) {
      for (const consent of consentsRes.data as { grantee_facility_id?: string | null }[]) {
        addFacility(consent.grantee_facility_id);
      }
    }

    if (ordered.length === 0) {
      addFacility(DEV_CLINIC_ID, DEV_CLINIC_NAME);
    }

    facilities = ordered;
    const requestedId = (sp.facility ?? "").trim();
    activeFacility =
      facilities.find((f) => f.id === requestedId) ?? facilities[0] ?? null;

    if (activeFacility) {
      const scopedRes = await supabase
        .rpc("api_list_care_messages", {
          p_patient_id: null,
          p_facility_id: activeFacility.id,
          p_limit: 100,
        })
        .then(
          (res) => (res.error ? { data: null } : res),
          () => ({ data: null }),
        );

      threadMessages = Array.isArray(scopedRes.data)
        ? (scopedRes.data as CareMessageRecord[])
        : allMessages.filter((m) => m.facility_id === activeFacility!.id);
    }
  }

  return (
    <div className="space-y-8">
      <PageHeader
        kicker="Care Team Communication"
        title="Messages"
        subtitle="Secure, audited messaging with clinics where you have an active care relationship or consent."
      />

      {!patient ? (
        <SectionCard>
          <EmptyState
            icon={<MessageSquare className="h-5 w-5" aria-hidden="true" />}
            title="No patient record linked yet"
            description="Complete your profile or claim a walk-in clinic record before messaging your care team."
            actionHref="/patient/profile"
            actionLabel="Go to Profile & Claim"
          />
        </SectionCard>
      ) : !activeFacility ? (
        <SectionCard>
          <EmptyState
            icon={<MessageSquare className="h-5 w-5" aria-hidden="true" />}
            title="No linked clinics yet"
            description="Once you visit a Wumi clinic or grant consent, you can message your care team directly here."
            actionHref="/patient/consents"
            actionLabel="Manage consents"
          />
        </SectionCard>
      ) : (
        <div className="space-y-4">
          {facilities.length > 1 && (
            <nav
              aria-label="Care team clinics"
              className="flex flex-wrap items-center gap-2"
            >
              {facilities.map((facility) => {
                const isSelected = facility.id === activeFacility.id;
                return (
                  <Link
                    key={facility.id}
                    href={`/patient/messages?facility=${encodeURIComponent(facility.id)}`}
                    aria-current={isSelected ? "page" : undefined}
                    className={`inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      isSelected
                        ? "border-accent-ink/40 bg-accent-surface text-accent-ink"
                        : "border-line-strong bg-raised text-ink-2 hover:bg-hover hover:text-ink"
                    }`}
                  >
                    <Building2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{facility.name}</span>
                  </Link>
                );
              })}
            </nav>
          )}

          <MotionEnter>
            <CareMessagesThread
              messages={threadMessages}
              viewerKind="patient"
              facilityName={activeFacility.name}
              sendMessageAction={sendPatientCareMessage.bind(null, activeFacility.id)}
              markReadAction={markPatientMessagesRead.bind(null, activeFacility.id)}
            />
          </MotionEnter>
        </div>
      )}
    </div>
  );
}
```

## `src/app/(patient)/patient/family/page.tsx`
```tsx
import {
  FamilyCarePanel,
  type FamilyCaregiver,
  type FamilyDependent,
} from "@/components/patient/family-care-panel";
import { PageHeader } from "@/components/ui/page-header";
import { createServerSupabase } from "@/lib/supabase/server";
import { createDependent, grantFamilyProxy, revokeFamilyProxy } from "./actions";

export const instant = false;

type FamilyCareResponse = {
  dependents?: unknown;
  caregivers?: unknown;
};

function parseFamilyCare(raw: unknown): {
  dependents: FamilyDependent[];
  caregivers: FamilyCaregiver[];
} {
  if (!raw || typeof raw !== "object") {
    return { dependents: [], caregivers: [] };
  }
  const obj = raw as FamilyCareResponse;
  return {
    dependents: Array.isArray(obj.dependents) ? (obj.dependents as FamilyDependent[]) : [],
    caregivers: Array.isArray(obj.caregivers) ? (obj.caregivers as FamilyCaregiver[]) : [],
  };
}

export default async function PatientFamilyPage() {
  const supabase = await createServerSupabase();
  const res = await supabase
    .rpc("api_list_my_family_care")
    .then(
      (r) => (r.error ? { data: null } : r),
      () => ({ data: null }),
    );

  const { dependents, caregivers } = parseFamilyCare(res.data);

  return (
    <div className="space-y-8">
      <PageHeader
        kicker="Family & Proxy Care"
        title="Family & Dependents"
        subtitle="Create and manage dependent charts for children or elderly relatives, and grant or revoke trusted caregiver access to your own chart."
      />

      <FamilyCarePanel
        dependents={dependents}
        caregivers={caregivers}
        createDependentAction={createDependent}
        grantProxyAction={grantFamilyProxy}
        revokeProxyAction={revokeFamilyProxy}
      />
    </div>
  );
}
```
