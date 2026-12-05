# WUMI HEALTH — MASTER FULL-STACK POLISH, UNIFIED BRAND, ANALYTICS, FULL WEB↔MOBILE PARITY, MOTION & AUDIT PROMPT

> **Execution Directive:** You are the **Principal Staff Full-Stack, Brand Design Systems, Motion, Security, Mobile (Flutter), Infrastructure & Release Engineering Team** for **Wumi Health** (`/Users/mac/Founder-OS/WUMI`).
> This is a **complete engineering, polish, parity, and forensic audit program** spanning **all four surfaces** of Wumi Health:
> 1. **Marketing Website** — `/Users/mac/Founder-OS/WUMI/wumi-health-launchpad/` (`https://wumihealth.com`, Vercel project `prj_EltNoSdWCAfpLEKtXJ5UbREzqPat`, team `mcorpltc`)
> 2. **Clinic OS & Patient Web Application** — `/Users/mac/Founder-OS/WUMI/wumi-platform/apps/hospital-web/` (Next.js 16.4.5, React 19, Tailwind v4, Vercel project `mcorpltc/wumi-workstation`, migrating off `.vercel.app` onto `https://app.wumihealth.com` under `wumihealth.com`)
> 3. **Backend Schema, RPCs & Flutter Mobile App (iOS / Android)** — `/Users/mac/Founder-OS/WUMI/wumi-health/` (Supabase Postgres 214+ migrations + 110+ pgTAP suites + Flutter 3.44.2 Riverpod/GoRouter/Drift mobile app)
> 4. **Investor Pitch Deck & Permanent Engineering Governance** — `/Users/mac/Founder-OS/WUMI/vault/04_decks/wumi_global_deck_v5.html` (+ `.pdf`) and durable cross-repo UI/UX/Architecture governance rules so these defects can NEVER recur.
>
> **Core Quality Standard:** Zero "vibecoded" shortcuts. Zero generic placeholder gradients. Zero fake SVG logos. Zero marketing fluff inside operational portals. Zero broken demo dead-ends. Every screen, chart, animation, icon, font weight, empty state, error state, and security boundary must read as if a world-class Apple / Linear / Stripe / Epic-reimagined product engineering team spent months crafting every pixel and every SQL row-level policy.

---

## TABLE OF CONTENTS

- **SECTION 0:** Mandatory Context Sync, Non-Negotiable Safety & Memory Protocol
- **SECTION 1:** Pre-Flight Cleanup — Close the 2 Residual Playwright Failures (138/140 → 140/140)
- **SECTION 2:** Unified `wumihealth.com` Domain & Seamless Website↔Webapp Architecture (Zero `.vercel.app` Links)
- **SECTION 3:** Official Wumi Brand System, Logo Hierarchy & Cross-Platform Typography Unification
- **SECTION 4:** Login, MFA, Demo TOTP Automation, Hero Aurora Gradient, Website-Theme Lock & Complete Auth Workflows
- **SECTION 5:** World-Class Dynamic Analytics & Role-Tailored Dashboards (Clinic Admin, Doctor, Lab, Pharmacy, Nurse, Super Admin & Patient — Web + Mobile)
- **SECTION 6:** Complete Patient Web Portal & 100% Webapp ↔ Mobile App Feature Parity Matrix
- **SECTION 7:** Flutter Mobile App (`wumi-health/lib/`) Full Forensic Audit, Visual Polish, Analytics & Brand Alignment
- **SECTION 8:** Top-Tier Non-"Vibecoded" Motion & Micro-Interaction Choreography (Website + Clinic OS + Flutter)
- **SECTION 9:** Pitch Deck (`wumi_global_deck_v5`) Brand, Logo & Live Screenshot Alignment
- **SECTION 10:** Permanent UI/UX, Motion & Engineering Governance Constitution + Automated CI Gates
- **SECTION 11:** Multi-Agent Parallel Execution Plan & Strict File Ownership Map
- **SECTION 12:** End-to-End Verification Matrix, Release Gate, Live Production Smoke Audit & Session Sync

---

## SECTION 0: MANDATORY CONTEXT SYNC, NON-NEGOTIABLE SAFETY & MEMORY PROTOCOL

### 0.1 Mandatory Read Order (BEFORE editing any file)
Read these files in exact order:
1. `/Users/mac/Founder-OS/WUMI/MEMORY.md`
2. `/Users/mac/Founder-OS/WUMI/SESSION_STATE.md`
3. `/Users/mac/Founder-OS/WUMI/LOGS.md` (latest 10 entries)
4. `/Users/mac/Founder-OS/WUMI/wumi-engineering-docs/01-architecture/DESIGN-SYSTEM-AND-UX.md`
5. `/Users/mac/Founder-OS/WUMI/wumi-engineering-docs/02-engineering-constitution/00-MISSION-AND-FOUNDATION.md`

### 0.2 Hard Security, Data & Infrastructure Boundaries
1. **NEVER touch HIVE registry DB (`127.0.0.1:64330`, `wumi-hive-registry`).** Product DB is strictly `127.0.0.1:64322` (`supabase_db_wumi-health`).
2. **NEVER fabricate** test counts, command outputs, financial metrics, patient counts, or clinical stats. Every investor-facing claim traces to `/Users/mac/Founder-OS/WUMI/vault/02_verification/VERIFIED_FACTS.md`.
3. **NEVER log PHI or patient identifiers** (`patient_id`, `cnic`, `app_id`, `given_name`, `family_name`, `phone`, `birth_date`, `email`, clinical notes, medications, lab values) to `console.*`, Flutter `print`/`debugPrint`, or client analytics. `node scripts/check-phi-logs.mjs` MUST stay 0 violations.
4. **NEVER leak raw hex colors or hardcoded Tailwind color palette literals** (`bg-white`, `text-black`, `bg-slate-*`, `text-teal-*`, `#...`) outside `src/app/globals.css` (web) or `lib/core/theme/app_color_tokens.dart` / `app_color_scheme.dart` (Flutter) — with the **sole documented exception** of the official multi-color brand vector mark SVG (`#3db597` + `#073651`) stored as an official brand asset in `public/brand/` / `assets/brand/` and shader uniform vectors inside the dedicated Aurora canvas shader file (whitelisted cleanly in `check-tokens.mjs` ONLY for the official brand asset / GLSL uniform module, never general UI components).
5. **Website Freeze Protocol (`wumi-health-launchpad/`):**
   - Historically `wumi-health-launchpad/` was frozen under `/Users/mac/Founder-OS/WUMI/wumi-hive/config/website-freeze.sha256`.
   - **Founder Authorization (2026-12-01):** The founder has explicitly authorized surgical, intentional updates to `wumi-health-launchpad/` ONLY for:
     1. Updating `"Clinic sign-in"` links from the stale `.vercel.app` URL to `https://app.wumihealth.com/login` with live theme handoff (`?theme=dark|light` + `.wumihealth.com` shared theme cookie),
     2. Upgrading deliberate micro-interactions / motion polish (strictly preserving the Living Ledger visual identity, copy, verified facts, and zero-bloat performance),
     3. Ensuring official logo consistency across header/footer/favicon.
   - **Mandatory Freeze Re-seal:** BEFORE editing `wumi-health-launchpad/`, create a clean git branch/backup tag; AFTER verifying `wumi-health-launchpad` builds cleanly and deploys to `https://wumihealth.com`, regenerate `/Users/mac/Founder-OS/WUMI/wumi-hive/config/website-freeze.sha256` from the verified final files and record old vs new SHA-256 checksums in `LOGS.md`.
6. **Zero Regression on Existing Security & Clinical Invariants:**
   - Every new SQL RPC MUST be `LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = ''` (or `STABLE` only if purely read-only without `rate_limit`/`audit_log`), include direct `PERFORM authz.rate_limit(...)` for read RPCs (satisfying `authz.rate_limit_coverage_gate()`), enforce authority-first 0-leak (`DB-11`), `REVOKE ALL FROM PUBLIC, anon`, `GRANT EXECUTE TO authenticated`, and pass ALL 110+ pgTAP files (`supabase test db`).
   - All existing step-up password gates (`/pharmacy`, `/lab/[orderId]`, `/staff/[userId]`, `/patients/[id]` Emergency Break-Glass) MUST continue using `<PasswordInput />` with server-verified `api_verify_password`.
   - Never weaken RLS, MFA enforcement (`AAL2` for clinical/operational staff), or consent denial ("Denial always wins").
7. **Post-Task Memory Protocol (Non-Negotiable):**
   - Update `/Users/mac/Founder-OS/WUMI/SESSION_STATE.md`
   - Append to top of `/Users/mac/Founder-OS/WUMI/LOGS.md`
   - Update `/Users/mac/Founder-OS/WUMI/MEMORY.md` only if durable facts/rules changed.

---

## SECTION 1: PRE-FLIGHT CLEANUP — CLOSE THE 2 RESIDUAL PLAYWRIGHT FAILURES (138/140 → 140/140)

Before starting new feature lanes, eliminate the 2 known tiny failures from the 2026-12-01 140-test Playwright run so the baseline starts at **140/140 (100% green)**:

### 1.1 Fix `a11y.spec.ts` Serious `definition-list` Violation on `/billing`
- **File:** `/Users/mac/Founder-OS/WUMI/wumi-platform/apps/hospital-web/src/app/(shell)/billing/page.tsx`
- **Root Cause:** Axe rule `definition-list` flagged `.sm:grid-cols-3` inside a `<dl>` where an invalid child element (or non-`<dt>`/`<dd>` sibling wrapper) violates ARIA/HTML `<dl>` content model (`<dl>` may ONLY contain `<dt>`, `<dd>`, or `<div>` wrappers each directly containing `<dt>` + `<dd>` — never `<p>`, `<span>`, or empty divs as direct children of `<dl>`).
- **Fix:** Audit every `<dl>` in `src/app/(shell)/billing/page.tsx` (including print header `<dl>` and revenue summary `<dl>`). Ensure every child of `<dl>` is strictly a `<div>` containing only `<dt>` and `<dd>`, OR convert summary cards to semantic `<div role="list">` / `<ul className="grid sm:grid-cols-3">`.
- **Verification:** `npx playwright test tests/a11y.spec.ts --reporter=line` → 100% PASS (0 serious/critical violations on `/billing` and all 18 other audited routes).

### 1.2 Fix `golden-path-all-roles.spec.ts:237` App ID Regex Truncating `$`
- **File:** `/Users/mac/Founder-OS/WUMI/wumi-platform/apps/hospital-web/tests/golden-path-all-roles.spec.ts`
- **Root Cause:** `authz.issue_app_id()` generated `WMH-0CQVHPQ$` (containing `$`), whereas the regex extracting `appId` from the reception registration status banner only matched `[A-Z0-9=-]+`, dropping the trailing `$` and failing `expect(patientRow?.app_id).toBe(appId)`.
- **Fix:** Inspect `authz.issue_app_id()` alphabet in `wumi-health/supabase/migrations/20260618000022_issue_app_id.sql` (and any subsequent migration) to get the exact legal character class; update the regex in `golden-path-all-roles.spec.ts` (and any UI App ID parser) to match `WMH-[^\s,.;)]+` (or the exact Crockford/Base32/symbol alphabet emitted by Postgres) and also verify whether `authz.issue_app_id()` should be strictly alphanumeric in a separate review (do NOT break existing seeded App IDs).
- **Verification:** `npx playwright test tests/golden-path-all-roles.spec.ts --reporter=line` → PASS.

### 1.3 Commit & Push Current Verified Phase 1/2 Baseline First
- Confirm `wumi-health` (`20261201000214_longitudinal_timeline.sql`, extended `demo-seed-rich.sql`, 6 pgTAP suites `0209`–`0214`, `ci.yml` `pull-requests: read` fix) and `wumi-platform` (hydration `#418` fix, 4-theme WCAG contrast fixes, timeline/break-glass/critical-ack/settlements wiring, `ci.yml` `pull-requests: read` fix, plus §1.1–§1.2 fixes) are cleanly committed as Checkpoint 0 before starting the massive polish wave, so git history stays bisectable and auditable.

---

## SECTION 2: UNIFIED `wumihealth.com` DOMAIN & SEAMLESS WEBSITE↔WEBAPP ARCHITECTURE (ZERO `.vercel.app` LINKS)

### 2.1 Architectural Decision: Clean Dual-Surface Domain on `wumihealth.com`
The user explicitly requires:
> *"the web app should not have a .vercel domain, it should be on the wumihealth.com domain, right now that domain on vercel is associated with wumihealth launchpad, i want both webpage and webapp to use the domain. get this done."*

Implement the **canonical enterprise dual-surface architecture** on `wumihealth.com` (zero downtime, zero broken marketing URLs, zero Next.js `basePath` asset breakage, full cookie sharing across `.wumihealth.com`):

| Surface | Canonical Production URL | Vercel Project (`team_6wW1DXj7t6qbHtbLeIUygwlM` / `mcorpltc`) | Notes |
|---|---|---|---|
| **Marketing Website** | `https://wumihealth.com` & `https://www.wumihealth.com` | `wumi-health-launchpad` (`prj_EltNoSdWCAfpLEKtXJ5UbREzqPat`) | Static + Vite marketing site ("The Living Ledger") |
| **Clinic OS & Patient Web App** | `https://app.wumihealth.com` | `wumi-workstation` (`mcorpltc/wumi-workstation`) | Next.js 16.4.5 App Router workstation + patient portal |
| **Convenience Redirects on Root** | `https://wumihealth.com/login` → `307` → `https://app.wumihealth.com/login` <br> `https://wumihealth.com/app` → `307` → `https://app.wumihealth.com/` <br> `https://wumihealth.com/portal` → `307` → `https://app.wumihealth.com/` | Configured in `wumi-health-launchpad/vercel.json` | Anyone typing `wumihealth.com/login` or `wumihealth.com/app` lands seamlessly on `app.wumihealth.com` (preserving query string `?theme=...`!) |

*(Alternative fallback ONLY if DNS access to GoDaddy is temporarily unavailable at execution time: Vercel Multi-Zone Rewrite in `wumi-health-launchpad/vercel.json` proxying `/app/:path*` to `wumi-workstation` with `basePath: "/app"` — however `app.wumihealth.com` is vastly superior because Next.js middleware, Supabase Auth redirect URLs, cookies, and service workers stay root-mounted with zero path-prefix complexity!)*

### 2.2 Exact Step-by-Step Domain Provisioning Checklist
1. **Attach `app.wumihealth.com` to Vercel project `mcorpltc/wumi-workstation`:**
   - Use Vercel MCP (`add_project_domain` / `get_domain_config` / `verify_project_domain`) or CLI `vercel domains add app.wumihealth.com --scope mcorpltc`.
   - Inspect DNS configuration (`get_domain_config` for `app.wumihealth.com` and `list_domains` for `wumihealth.com`).
   - If `wumihealth.com` nameservers are on Vercel DNS, create the `CNAME app -> cname.vercel-dns.com` record directly via Vercel MCP (`create_record`).
   - If `wumihealth.com` DNS is at GoDaddy (per `MEMORY.md`: *"DNS at GoDaddy → Vercel IPs"*):
     - Attach `app.wumihealth.com` to `mcorpltc/wumi-workstation` in Vercel now,
     - Retrieve the exact required `CNAME` target (`cname.vercel-dns.com` or project-specific `*.vercel-dns-017.com`) and any TXT verification token from `verify_project_domain`,
     - Present the exact 1-row GoDaddy DNS record in a highlighted callout if external GoDaddy login is required (NEVER attempt to bypass credentials), AND verify SSL certificate issuance (`issue_cert` / `curl -I https://app.wumihealth.com/login`) as soon as DNS propagates.
2. **Update Supabase Auth Redirect URLs & Site URL (Hosted Project `gqztkqgqqcboykoimwqv`):**
   - Configure `Site URL = https://app.wumihealth.com` and add allowlisted Redirect URLs:
     - `https://app.wumihealth.com/**`
     - `https://app.wumihealth.com/login/reset-password`
     - `https://wumihealth.com/**`
     - `http://127.0.0.1:3100/**` (local dev)
     - `http://localhost:3100/**` (local dev)
3. **Purge EVERY `.vercel.app` Reference from All User-Facing Code:**
   - In `/Users/mac/Founder-OS/WUMI/wumi-health-launchpad/public/home.html` (lines 804 & 818 — currently hardcoded to stale `https://wumi-workstation-ig9er146o-mcorpltc.vercel.app`!):
     - Replace with `https://app.wumihealth.com/login` (and dynamically append `?theme=<current>` on click via `wumi.js`!).
   - Search EVERY HTML/TSX/JS file in `wumi-health-launchpad/` (`about.html`, `security.html`, `contact.html`, `request-demo.html`, `404.html`, `src/**`) and `wumi-platform/` for `vercel.app` — zero user-facing `.vercel.app` links may remain anywhere!
   - Add redirects in `/Users/mac/Founder-OS/WUMI/wumi-health-launchpad/vercel.json`:
     ```json
     {
       "cleanUrls": true,
       "redirects": [
         { "source": "/login", "destination": "https://app.wumihealth.com/login", "permanent": false },
         { "source": "/app", "destination": "https://app.wumihealth.com/", "permanent": false },
         { "source": "/app/:path*", "destination": "https://app.wumihealth.com/:path*", "permanent": false }
       ],
       "rewrites": [
         { "source": "/(.*)", "destination": "/app.html" }
       ]
     }
     ```
4. **Canonical Environment Variables (`hospital-web`):**
   - Add `NEXT_PUBLIC_SITE_URL=https://wumihealth.com` and `NEXT_PUBLIC_APP_URL=https://app.wumihealth.com` (with local defaults in `.env.local`) so `"← Back to wumihealth.com"` links, canonical `<meta>`, password reset emails, and print letterheads NEVER hardcode `.vercel.app`.

### 2.3 Cross-Subdomain Theme Handoff (`wumihealth.com` ↔ `app.wumihealth.com`)
Make the website → login transition feel **100% single-app seamless**:
1. **On `wumihealth.com` (`wumi-health-launchpad/public/assets/theme.js` & `wumi.js`):**
   - Whenever the visitor toggles dark/light mode (or on boot), persist BOTH:
     - `localStorage.setItem('wumi-theme', theme)` (existing), AND
     - `document.cookie = 'wumi_site_theme=' + theme + '; Domain=.wumihealth.com; Path=/; Max-Age=31536000; SameSite=Lax; Secure'` (only set `Domain=.wumihealth.com; Secure` when `location.hostname.endsWith('wumihealth.com')`, else `Path=/; SameSite=Lax`).
   - Intercept clicks on any `a[data-app-signin]` link pointing to `app.wumihealth.com/login` to attach `?theme=${activeTheme}` dynamically so theme continuity works across both production subdomains AND local testing!
2. **On `app.wumihealth.com` (`wumi-platform/apps/hospital-web/src/app/layout.tsx`):**
   - Split theme storage cleanly into TWO independent concerns:
     - **Public Auth Theme (`wumi_site_theme` / `?theme=dark|light`):** Strictly `'dark'` or `'light'` (matching the website's 2 themes). Used EXCLUSIVELY on `/login`, `/login/mfa`, `/login/forgot-password`, `/login/reset-password`, `/unavailable`.
     - **Authenticated Workstation Theme (`wumi-workstation-theme` / `wumi-theme`):** Supports all 4 official themes (`dark` Lagoon Ink, `light` Clinic Paper, `sky` Sky Clinical, `navy` Teal · Navy · Gold). Used ONLY inside the authenticated `(shell)` routes and selectable via the sidebar theme picker & `Cmd+K`.
   - **Pre-hydration boot script (`THEME_INIT_SCRIPT` in `layout.tsx`):**
     - Detect whether `location.pathname` is an auth/public route (`/^\/(login|unavailable)(\/|$)/`):
       - If YES: resolve theme in strict priority: (1) `?theme=dark|light` URL param (and persist to `wumi_site_theme` cookie + `sessionStorage`), (2) `wumi_site_theme` cookie (`.wumihealth.com`), (3) fallback `'dark'` (matching website default). NEVER apply `'sky'` or `'navy'` on `/login*` — strip `?theme=` visually with `history.replaceState` only if safe or keep clean.
       - If NO (authenticated shell): resolve `localStorage.getItem('wumi-theme')` among `['dark','light','sky','navy']`, falling back to `wumi_site_theme` cookie so a first-time user who came from the light website starts in Clinic Paper light until they pick another theme!
   - **Zero Theme Picker on Auth Pages:** Confirm `/login`, `/login/mfa`, `/login/forgot-password`, `/login/reset-password` render ZERO 4-theme pickers — they inherit the exact website look and feel seamlessly.

---

## SECTION 3: OFFICIAL WUMI BRAND SYSTEM, LOGO HIERARCHY & CROSS-PLATFORM TYPOGRAPHY UNIFICATION

### 3.1 Official Source Brand Assets (Exact Paths)
The founder uploaded the official Wumi "W" emblem assets to this session:
- **Canonical Vector W Mark (SVG):** `/Users/mac/.gemini/antigravity-cli/brain/2a6e6fa5-3651-4244-a4fb-a6a771881f8c/.user_uploaded/uploaded_media_1_1796115493001.svg`
  - Exact artwork: `viewBox="0 0 8972.53 8972.53"` — 3 paths:
    1. Top-right dot: `#073651` (Deep Institutional Navy)
    2. Upper protective arc: `#3db597` (Wumi Emerald Teal)
    3. Sweeping calligraphic `W`: `#3db597` (Wumi Emerald Teal)
  - *(Note: Clean up the Vectornator export metadata: strip `stroke="#f20f0f" stroke-opacity="0" stroke-width="1.43068"`, optimize viewBox to tight square `0 0 9000 9000` or normalized `0 0 100 100` precision coordinates while keeping 100% pixel-identical curves!)*
- **Uploaded Raster PNG Variants:**
  - `/Users/mac/.gemini/antigravity-cli/brain/2a6e6fa5-3651-4244-a4fb-a6a771881f8c/.user_uploaded/uploaded_media_0_1796115493001.png` (transparent W mark)
  - `/Users/mac/.gemini/antigravity-cli/brain/2a6e6fa5-3651-4244-a4fb-a6a771881f8c/.user_uploaded/uploaded_media_2_1796115493001.png` (white-bg W mark)
  - `/Users/mac/.gemini/antigravity-cli/brain/2a6e6fa5-3651-4244-a4fb-a6a771881f8c/.user_uploaded/uploaded_media_3_1796115493001.png` (tight transparent W mark)
  - `/Users/mac/.gemini/antigravity-cli/brain/2a6e6fa5-3651-4244-a4fb-a6a771881f8c/.user_uploaded/uploaded_media_4_1796115493001.png` (padded app-icon W mark)
- **Canonical Full Wordmark Logo (from Website):**
  - `/Users/mac/Founder-OS/WUMI/wumi-health-launchpad/public/assets/logo-header.png`
  - `/Users/mac/Founder-OS/WUMI/wumi-health-launchpad/src/assets/wumi-logo-full.png`
  - `/Users/mac/Founder-OS/WUMI/wumi-health-launchpad/src/assets/wumi-logo-header.png`

### 3.2 Install Official Brand Assets Across All 3 Repos
1. **`wumi-platform/apps/hospital-web/public/brand/`:**
   - `wumi-mark.svg` (cleaned official SVG mark — color variant `#3db597` + `#073651`, plus dark-surface contrast tuning: on dark surfaces `#09181b` / `#0a1822`, the `#073651` dot has low contrast against dark teal/navy! Create BOTH:
     - `wumi-mark-color.svg` (light surfaces: `#3db597` W/arc + `#073651` navy dot — 100% faithful to uploaded SVG)
     - `wumi-mark-dark.svg` (dark surfaces: `#3db597` W/arc + `#e6eff4` or `#c7ff2e`? **NO — keep brand fidelity:** use `#3db597` W/arc + `#f5f6fa` crisp light dot OR a subtle light ring around `#073651` dot? Best: render `#3db597` W/arc + crisp `#e8f4f6` dot on dark backgrounds, and `#3db597` + `#073651` on light backgrounds, controlled cleanly via CSS token `--brand-mark-w` & `--brand-mark-dot` inside `globals.css`! Wait — using CSS variables `--brand-mark-w` and `--brand-mark-dot` in `globals.css` ALSO satisfies `check-tokens.mjs` with ZERO raw hex in TSX!)
   - `wumi-logo-full.png` (copied from `wumi-health-launchpad/public/assets/logo-header.png` — or crisp SVG/PNG full lockup combining the official W mark + exact Wumi wordmark for dark & light headers/footers/print letterheads).
   - `favicon.ico`, `favicon-64.png`, `apple-touch-icon.png`, `icon-512.png` (generated from official uploaded W mark PNGs so browser tabs, bookmarks, and PWA installs show the real Wumi mark instead of default Next.js favicon!).
2. **`wumi-health/assets/brand/` (Flutter Mobile App):**
   - Install `wumi_mark.svg` (using `flutter_svg` if already in `pubspec.yaml` or crisp `CustomPainter` / high-DPI PNGs `wumi_mark.png`, `wumi_logo_full.png` + `flutter_launcher_icons` config) and replace every placeholder/generic icon on Splash, Login, AppBar, Drawer, QR Health Card, and Settings screens.
3. **`wumi-health-launchpad/public/assets/`:**
   - Ensure `logo-mark.png`, `favicon.ico`, `favicon-64.png`, `apple-touch-icon.png`, `icon-512.png` match the exact uploaded official Wumi W mark, while `logo-header.png` stays the full Wumi logo in the website navbar & footer.

### 3.3 Strict Logo Hierarchy & Placement Matrix (Enforced by Component + Lint Rule)
Create ONE reusable brand component per platform:
- **Web (`src/components/brand/wumi-logo.tsx`):** `<WumiLogo variant="full" | "mark" size="sm" | "md" | "lg" />`
- **Flutter (`lib/core/widgets/wumi_logo.dart`):** `WumiLogo.full(...)` and `WumiLogo.mark(...)`

| Surface / Location | Required Variant | Explicitly Forbidden |
|---|---|---|
| Website Navbar (`wumihealth.com`) & Footer | **`full`** (Full Wumi logo + wordmark) | Fake geometric polyline `W` |
| Webapp Auth Header (`/login`, `/login/mfa`, `/login/forgot-password`, `/login/reset-password`) | **`full`** (Full Wumi logo + wordmark) | Fake boxed zig-zag SVG |
| Printable A4 Clinical Summaries, Lab Reports, Receipts & Rails Statements Header/Footer | **`full`** (Full Wumi logo in crisp print black) | Unbranded text-only header |
| Pitch Deck Cover & Closing Slide (`wumi_global_deck_v5`) | **`full`** (Full Wumi logo) | Generic text wordmark |
| Workstation Left Sidebar Top Brand (`nav.tsx`), Mobile Top Bar, Loading Skeletons, Modals, Command Palette, QR Health Card Crest, Favicon, App Icons, Empty-State Watermarks, Flutter Splash / AppBar Icon / Bottom-Sheet Header | **`mark`** (Official Wumi swooping `W` + dot emblem) | Hand-coded `<path d="M3 7l3.5 10L12 9l5.5 8L21 7" />` or boxed `W` |

**DELETE IMMEDIATELY:**
- `src/components/nav.tsx:34-45` fake `<path d="M3 7l3.5 10L12 9l5.5 8L21 7" />`
- `src/app/login/page.tsx:11-39` fake `WumiMark()`
- `src/app/login/mfa/page.tsx:10-38` fake `WumiMark()`
- Any hardcoded `Icons.local_hospital` / placeholder icon used as brand mark in Flutter `wumi-health/lib/`.

### 3.4 Cross-Platform Typography Unification
Audit and lock ONE typographic system across Website, Webapp, and Flutter:
- **Primary Display & UI Sans:** `Geist` (`--font-geist-sans`, weights `400 / 500 / 600 / 700`) — ALREADY bundled locally in BOTH `wumi-health-launchpad/public/fonts/Geist.woff2` AND `wumi-platform/apps/hospital-web/src/app/fonts/geist-latin.woff2`!
- **Monospace Telemetry, IDs, Codes, Timestamps & Money:** `Geist Mono` (`--font-geist-mono`) with mandatory `font-variant-numeric: tabular-nums` (`tnum`).
- **Unified Type Scale & Tracking Contract:**
  - Page H1: `clamp(1.375rem, 2vw, 1.75rem)`, `font-weight: 600`, `letter-spacing: -0.025em`, `line-height: 1.15`
  - Section H2: `1rem` (`16px`), `font-weight: 600`, `letter-spacing: -0.015em`
  - Eyebrow / Kicker: `Geist Mono`, `11px`, `uppercase`, `letter-spacing: 0.14em`, `font-weight: 600` (used SPARINGLY — max 1 per page header, NEVER eyebrow-chip spam on every card!)
  - KPI Hero Stat: `Geist Mono`, `clamp(1.5rem, 2.2vw, 1.875rem)`, `font-weight: 600`, `tabular-nums`, `letter-spacing: -0.02em`
  - Clinical Table Body: `13.5px–14px`, `line-height: 1.45`
- **Flutter Typography (`wumi-health/lib/core/theme/app_typography.dart` & `pubspec.yaml`):**
  - Bundle `Geist` + `GeistMono` `.ttf`/`.otf` (or `google_fonts` fallback if offline font files are converted from `woff2` via `fonttools`) in `wumi-health/assets/fonts/` and register in `pubspec.yaml` so iOS/Android mobile screens render the EXACT same crisp Geist + Geist Mono typography with `FontFeature.tabularFigures()` on vitals, money, lab values, and timestamps!

---

## SECTION 4: LOGIN, MFA, DEMO TOTP AUTOMATION, HERO AURORA GRADIENT, WEBSITE-THEME LOCK & COMPLETE AUTH WORKFLOWS

### 4.1 Exact Website Hero Aurora Gradient on Split Auth Pages (`/login`, `/login/mfa`, `/login/forgot-password`, `/login/reset-password`)
Create a dedicated, 60fps, GPU-accelerated component `src/components/brand/aurora-backdrop.tsx` ported DIRECTLY from `/Users/mac/Founder-OS/WUMI/wumi-health-launchpad/public/assets/wumi.js:21-57`:
- **WebGL2 Fragment Shader (`FRAG_AURORA`):**
  - Exact same domain-warped 5-octave fBM noise (`t = uTime * 0.035 + 5.2`)
  - Exact same colors:
    - Dark mode (`uLight = 0.0`): `base = (0.043, 0.051, 0.055)` (`#0b0d0e`), `lagoon = (0.035, 0.094, 0.106)` (`#09181b`), `tide = (0.0, 0.808, 0.788)` (`#00cec9`), subtle pointer-reactive breathing glow (`exp(-d * 1.8) * 0.10`), permanent color floor (`0.30`), soft vignette.
    - Light mode (`uLight = 1.0`): `base = (0.949, 0.957, 0.941)` (`#f1f4ef`), `lagoon = (0.784, 0.882, 0.867)` (`#c8e1dd`), `tide = (0.0, 0.808, 0.788)` (`#00cec9`), warm sunlit paper-lagoon wash (`0.94..1.0` vignette).
  - Automatically reads `document.documentElement.dataset.theme === 'light' ? 1.0 : 0.0` (matching the website's active color scheme seamlessly!).
  - **Graceful Degradation & Accessibility:**
    - Respects `prefers-reduced-motion: reduce`: renders 1 static frame at `uTime = 0` with zero `requestAnimationFrame` loop.
    - Falls back cleanly to the exact CSS radial-gradient atmosphere when WebGL2 is unavailable (e.g., headless CI / older GPUs):
      - Dark: `radial-gradient(120% 90% at 35% 20%, rgba(0,206,201,0.18) 0%, #09181b 45%, #0b0d0e 100%)`
      - Light: `radial-gradient(120% 90% at 35% 20%, rgba(0,206,201,0.16) 0%, #d9e9dd 48%, #f1f4ef 100%)`
    - Pauses `rAF` when `document.hidden` is true; cleans up WebGL context & event listeners cleanly on unmount; capped `dpr = Math.min(window.devicePixelRatio, 1.5)` for battery efficiency.
- **Visual Placement:** Renders full-bleed inside the **left architectural panel** (`lg:grid-cols-[1.1fr_1fr]`) of `/login`, `/login/mfa`, `/login/forgot-password`, and `/login/reset-password`, with subtle guilloche hairline grid overlay matching `wumihealth.com`, while the right panel stays ultra-clean, calm, high-contrast form surface.

### 4.2 Replace Marketing Fluff on `/login` & `/login/mfa` with Purposeful Operational Portal Content
The founder explicitly flagged:
> *"also in the login pages i dont think [Wumi Health / Verification / Session Security / Two-factor verification protects every patient chart / AAL2 session elevation / Time-based one-time code / Audited staff sessions / Wumi Health · Staff Access · AAL2 Enforcement] should be the text, we need better text the login portal shouldnt be for marketing, it should have some other content. doesnt have to be empty, but something else something relevant to the login screen."*

**REMOVE ALL marketing/architecture pitch copy from the left panel of `/login` and `/login/mfa`.**
Instead, design the left Aurora panel as a **calm, authentic, operational Wumi Access Portal panel** that actually helps a clinician, pharmacist, lab tech, clinic admin, or patient signing in:

1. **Top Bar of Left Panel (and Mobile Top Bar):**
   - Left: `<WumiLogo variant="full" />` linking back to `https://wumihealth.com` (passing active theme)
   - Right: Subtle pill link **`← wumihealth.com`** (`href={process.env.NEXT_PUBLIC_SITE_URL ?? "https://wumihealth.com"}`) so ANY user can always return to the main website in 1 click!
2. **Center Operational Content on `/login` (Over the Live Aurora Canvas):**
   - Concise, grounded greeting + live portal context (ZERO marketing hype):
     - Eyebrow (small mono): `WUMI ACCESS PORTAL · PK-CENTRAL` (or live facility clock in local time `Asia/Karachi`!)
     - Headline (calm, short): **`Sign in to your clinic or patient record.`**
     - Subcopy (1 sentence, practical): `Use your facility staff account or personal Wumi patient credentials to continue.`
   - **Live Operational Status Card** (translucent glass over Aurora, WCAG AA contrast):
     - Real health check indicator from `/api/health` (or server-rendered DB reachability status): `All clinical services operational` (green live dot) · `Database & Auth` · `Lab & Pharmacy Routing` · `Encrypted Record Store`
   - **Practical Sign-In Quick Guide (Compact 2-row utility card, NOT marketing bullets):**
     - `Staff & clinicians:` Sign in with your facility email, then complete your 6-digit authenticator verification.
     - `Patients:` Access your CNIC-anchored health card, lab reports, prescriptions, and consent controls.
     - `New clinic or branch?` Direct link → `Register your organization →` (`/onboarding/register-organization` or `https://wumihealth.com/request-demo`)
3. **Center Operational Content on `/login/mfa` (Over the Live Aurora Canvas):**
   - Keep it focused strictly on **completing the sign-in step** (NO jargon like "AAL2 session elevation", NO marketing copy!):
     - Eyebrow: `STEP 2 OF 2 · VERIFICATION`
     - Headline: **`Verify your sign-in.`**
     - Signed-in identity pill: Shows the masked/current email being verified (e.g., `Signed in as doctor@wumihealth.dev`) + a clean **`Use a different account`** sign-out button!
     - Practical authenticator troubleshooting card:
       - `Open your authenticator app (Google Authenticator, Authy, or 1Password) and enter the current 6-digit code for Wumi Health.`
       - `Clock out of sync? Ensure automatic date & time is enabled on your device.`
       - `Lost your device? Contact your clinic administrator to reset your authenticator.`
4. **Footer of Left Panel:**
   - Clean, understated utility links: `← Back to wumihealth.com` · `Security` (`wumihealth.com/security`) · `Support` (`wumihealth.com/contact`)

### 4.3 Seamless Demo Account Sign-In + Automatic/Displayed Live TOTP on `/login/mfa`
The founder explicitly flagged:
> *"now weve added demo accs in login screen, but when one of the demo accs is clicked it asks for totp in case of demo acc login the totp should be shown below, or filled automatically, whichever is better."*

**Design the BEST possible UX that preserves 100% real Supabase AAL2 MFA security AND makes demos effortless:**
1. **Strict Security Gate (NEVER weakens real accounts!):**
   - Demo TOTP assistance is ONLY active when **BOTH** of the following hold:
     1. Environment flag `WUMI_DEMO_MODE=true` (enabled in local dev & controlled demo deployments; `false`/unset in real clinic production!), **AND**
     2. The currently signed-in AAL1 user email is in the strict hardcoded `@wumihealth.dev` demo allowlist (`doctor@wumihealth.dev`, `nurse@wumihealth.dev`, `lab.tech@wumihealth.dev`, `pharmacist@wumihealth.dev`, `clinic.admin@wumihealth.dev`, `hospital.admin@wumihealth.dev`, `superadmin@wumihealth.dev`, `patient@wumihealth.dev`).
   - Real accounts (any non-`@wumihealth.dev` email, or whenever `WUMI_DEMO_MODE !== "true"`) NEVER receive any TOTP hint, code, or endpoint response (`404` fail-closed).
2. **How Demo TOTP Generation Works (Works BOTH Locally AND on Vercel Production Demo!):**
   - Look at `wumi-health/supabase/seed.sql` — seeded demo accounts have deterministic TOTP secrets (or create a read-only server helper in `src/lib/demo-totp.ts` + `GET /api/demo/totp` Route Handler):
     - **Priority 1 (Hosted / Vercel Demo):** Read the seeded demo account's base32 TOTP secret from a server-only env var `WUMI_DEMO_TOTP_SECRETS_JSON` (or deterministic seed secret map matching `supabase/seed.sql`, NEVER exposed in `NEXT_PUBLIC_*`!) and compute the live RFC-6238 SHA-1 6-digit TOTP + `secondsRemaining = 30 - (Math.floor(Date.now() / 1000) % 30)` in pure Node `node:crypto` (zero external deps, zero `docker exec`!).
     - **Priority 2 (Local Dev fallback):** If `WUMI_DEMO_TOTP_SECRETS_JSON` is unset in local dev and `NODE_ENV !== 'production'`, read from the known deterministic `seed.sql` secret map (inspect `wumi-health/supabase/seed.sql` to verify whether demo TOTP secrets are deterministic — if random per reset, seed deterministic dev-only base32 secrets in `seed.sql` OR query via service-role / server RPC strictly restricted to `@wumihealth.dev` demo users!).
     - **IMPORTANT:** Check `wumi-health/supabase/seed.sql` for `auth.mfa_factors`! Also ensure `patient@wumihealth.dev` has a clean login path (either verified TOTP factor OR patient-role AAL1 exemption matching mobile patient UX so `patient@wumihealth.dev` logs straight into `/patient`!).
3. **Demo TOTP UX on `/login/mfa` (Best of BOTH worlds — Visible + 1-Click Auto-Fill + Countdown):**
   - When the signed-in AAL1 user is an allowlisted demo account AND `WUMI_DEMO_MODE=true`:
     - Show a sleek, calm **`Demo Authenticator`** panel directly below the 6-digit `<MfaCodeInput />` box:
       - Displays the live rotating **6-digit code** in large spaced `Geist Mono` (`482 910`) with a smooth circular **30-second countdown ring** that automatically fetches the fresh code when the window rolls over!
       - Displays a **`Fill & Verify`** primary-accent micro-button (fills all 6 digits into `<MfaCodeInput />` and submits immediately!) AND a **`Fill code`** secondary button (fills without auto-submitting so presenters can show the code to investors before clicking Verify!).
       - When clicking a demo role card on `/login` (`DemoLoginHelper`), offer BOTH:
         - Clicking a role card fills email + password cleanly (existing behavior for E2E & manual demos), AND
         - An optional subtle badge on `/login/mfa` showing `"Demo mode · live TOTP ready below"` so NO presenter or investor testing the link EVER gets stuck at the 6-digit prompt!
   - Also check `tests/demo-polish.spec.ts` & `tests/auth.setup.ts`: ensure existing Playwright tests that manually enter `dev-totp.mjs` codes continue to pass 100% without conflict!

### 4.4 Complete Missing Auth Workflows (Web + Mobile Parity)
1. **Forgot Password (`/login/forgot-password`):**
   - Add `"Forgot password?"` link next to the Password label on `/login`.
   - Build `/login/forgot-password` using the exact same split Aurora layout + website theme lock + `<WumiLogo variant="full" />` + `← Back to sign in` link.
   - Calls `supabase.auth.resetPasswordForEmail(email, { redirectTo: "${APP_URL}/login/reset-password" })`.
   - Zero account-enumeration copy: ALWAYS shows `"If an account matches that email, a password reset link has been sent. Check your inbox and spam folder."` (same response whether email exists or not!).
   - Rate-limited & accessible (`aria-live="polite"`, WCAG AA).
2. **Reset Password (`/login/reset-password`):**
   - Handles Supabase recovery session callback cleanly.
   - Two `<PasswordInput />` fields (`New password` + `Confirm new password`) with live password-strength checklist (≥12 chars, upper, lower, number, symbol) and calls `supabase.auth.updateUser({ password })`.
   - On success, signs out other sessions if requested and redirects to `/login?ok=password_reset` with confirmation banner.
3. **Return to Website Navigation & Account Switch:**
   - `/login`, `/login/mfa`, `/login/forgot-password`, `/login/reset-password` ALL have a visible **`← Back to wumihealth.com`** link (top-left/header + mobile).
   - `/login/mfa` has a **`Sign out / Switch account`** button so a user who entered the wrong email isn't trapped on `/login/mfa`!
4. **Demo Accounts Drawer Upgrade (`/login`):**
   - Include ALL 8 demo personas cleanly grouped into **Clinical Staff**, **Operations & Admin**, and **Patient Portal**:
     - Doctor (`doctor@wumihealth.dev`), Nurse / Reception (`nurse@wumihealth.dev`), Lab Tech (`lab.tech@wumihealth.dev`), Pharmacist (`pharmacist@wumihealth.dev`), Clinic Admin (`clinic.admin@wumihealth.dev`), Hospital Admin (`hospital.admin@wumihealth.dev`), Platform Super Admin (`superadmin@wumihealth.dev`), **Patient (`patient@wumihealth.dev`)**.
   - Clearly label that demo TOTP auto-displays on Step 2 so first-time evaluators know immediately they won't be blocked!

---

## SECTION 5: WORLD-CLASS DYNAMIC ANALYTICS & ROLE-TAILORED DASHBOARDS (ALL ROLES + PATIENT — WEB & MOBILE)

### 5.1 Root Cause Fix: Make `/dashboard` First-Class & Always Visible in Navigation!
The founder reported:
> *"i also didnt see the dashboard in the demo... i want excellent dynamic charts/dash analytics to show multiple kpis analytics, stats, pertaining to the doc, pharmacy, lab, clinic also for patients in the mobile app."*

**Why it was invisible:**
1. `wumi-health-launchpad/public/home.html` linked to an obsolete preview deployment before `/dashboard` existed (fixed in §2).
2. `wumi-platform/apps/hospital-web/src/lib/dashboard-nav.ts` `NAV_LINKS` did NOT include `/dashboard` as a top-level sidebar destination!
3. Every role's home workspace (`/`) only showed basic text KPI cards instead of interactive, role-relevant live charts!

**Fix:**
- Add **`Analytics`** (`/dashboard`) as a first-class top-level sidebar item in `NAV_LINKS` (`dashboard-nav.ts`, `nav-links.tsx` with `BarChart3` icon) for all clinical/operational roles that have facility analytics access (update `dashboard-nav.test.mjs` unit tests carefully while preserving fail-closed capability gating!).
- Embed **live interactive role-specific charts** directly inside BOTH `/` (Role Workspace Home) AND `/dashboard` (Full Analytics Hub with timeframe selector `7D · 14D · 30D` and role-adaptive tabs!).

### 5.2 Backend Analytics RPC Expansion (`wumi-health/supabase/migrations/20261202000215_role_and_patient_analytics.sql`)
Build ONE clean, heavily tested, zero-PHI-leak analytics migration adding **3 new security-hardened RPCs** (all `VOLATILE SECURITY DEFINER SET search_path = ''`, direct `PERFORM authz.rate_limit('clinical_read', 600, 3600);`, `REVOKE ALL FROM PUBLIC, anon; GRANT EXECUTE TO authenticated;`, authority-first 0-leak):

1. **`public.api_get_role_analytics(p_organization_id uuid, p_role_view text DEFAULT 'clinic', p_days integer DEFAULT 14) RETURNS jsonb`**
   - Clamps `p_days` to `[7..90]`. Enforces `is_active` + `has_facility_access(p_organization_id)` + role/permission checks per view (`clinic`, `doctor`, `lab`, `pharmacy`, `front_desk`).
   - Returns structured, real DB-computed datasets (ZERO fabricated numbers!):
     - **`clinic` view (Clinic / Hospital Admin):**
       - Daily series (`date`, `appointments`, `encounters`, `revenue_collected`, `rails_take`)
       - Revenue by payment method (`cash`, `card`, `bank_transfer`, `wallet` — amount + count)
       - Settlement batch summary (`settled_total`, `reconciled_total`, `unbatched_accrued`, `take_rate`)
       - Top ICD-10 diagnosis breakdown (top 8 codes + display + count, zero patient names)
       - Governance KPIs (`active_consents`, `break_glass_window`, `break_glass_unreviewed`, `audited_reads`, `open_incidents`, `write_frozen`)
     - **`doctor` view (Clinician):**
       - Personal + facility daily encounters (`signed`, `in_progress`), appointment completion/no-show rate
       - Top diagnoses coded in window (ICD-10 distribution)
       - Diagnostic & prescribing mix (`lab_orders_placed`, `critical_alerts_pending`, `prescriptions_written`, `dispensed_rate`)
       - Average encounter documentation turnaround & open draft backlog
     - **`lab` view (Lab Tech / Lab Admin):**
       - Daily test volume (`ordered`, `preliminary`, `released`)
       - Priority breakdown (`stat`, `urgent`, `routine`) + SLA TAT compliance % vs `lab_safety_policies` targets (`60m / 240m / 1440m`)
       - Critical / Abnormal value rate (`critical_open`, `critical_escalated`, `critical_acknowledged`, `avg_ack_minutes`)
       - Top LOINC panels processed
     - **`pharmacy` view (Pharmacist):**
       - Daily dispensing throughput (`claimed`, `dispensed`, `held`, `declined`)
       - Clinical safety posture (`contraindicated_hard_stops`, `major_overrides_approved`, `active_safety_holds`, `clean_dispenses`)
       - Top formulary categories / medications dispensed
       - Average fulfillment time (`authored_on → handed_over_at` minutes)
     - **`front_desk` view (Nurse / Reception):**
       - Daily arrivals vs booked vs no-show vs cancelled
       - Hourly queue load distribution (peak clinic hours in `Asia/Karachi`)
       - New patient registrations & claim-code redemption rate
2. **`public.api_get_patient_health_analytics(p_patient_id uuid DEFAULT NULL, p_days integer DEFAULT 90) RETURNS jsonb`**
   - Self-owned patient analytics (resolves caller's own patient row when `p_patient_id IS NULL`, or checks `is_patient_self` / `is_patient_proxy` / `has_patient_access` with audit bracket for clinicians).
   - Returns real longitudinal personal health telemetry for BOTH Patient Web Portal AND Flutter Mobile App:
     - **Vitals multi-series trends** (`systolic_bp`, `diastolic_bp`, `heart_rate`, `spo2`, `temperature`, `weight` — array of `{ timestamp, value, unit, status }`, latest reading, delta vs previous, min/max/avg)
     - **Lab trend markers** (e.g., HbA1c, Fasting Glucose, Hemoglobin, LDL/Cholesterol series with reference range bands `normal_low..normal_high` and `interpretation` flags!)
     - **Care summary KPIs** (`visits_count`, `active_medications_count`, `released_reports_count`, `upcoming_appointments_count`, `active_consents_count`, `recent_access_events_count`)
     - **Medication adherence / refill timeline** (`dispensed` fills vs `duration_days`)
     - **Privacy & Consent Pulse** (number of facilities with active access, breakdown by `whole` vs `category`, count of audited reads in last 30d, vault status).
3. **`public.api_get_platform_analytics(p_days integer DEFAULT 30) RETURNS jsonb`**
   - Strictly `super_admin` gated (`has_permission('platform.manage', NULL)` or `super_admin` active role).
   - Network-wide KPIs across all facilities: total organizations (verified vs pending), active facilities by type (`clinic`, `lab`, `pharmacy`), aggregate network encounters/labs/dispenses, aggregate Wumi Rails GMV & 2.5% platform fee take, and break-glass / incident governance posture.
4. **pgTAP Suite (`supabase/tests/role_and_patient_analytics_test.sql`):**
   - Assert authz isolation (doctor cannot call `platform`, suspended user denied, cross-facility denied, patient cannot read another patient's analytics, rate-limit gate satisfied, exact numeric aggregation on seeded data).

### 5.3 Interactive, Animated, Accessible Chart Library Architecture (Web + Flutter)
**Design Philosophy — Linear / Apple Health / Stripe Dashboard Standard:**
- **ZERO React 19 Hydration Bugs:** NEVER put `<title>` inside `<svg>`! Use `<desc>` + `aria-label` + interactive HTML hover/focus tooltip popovers rendered cleanly on client interaction.
- **ZERO Heavy Bloated Bundles:** Keep client bundle chunks `< 250 KB raw` (`node scripts/client-bundles.mjs` MUST stay `0/N oversized`!). Build a crisp, reusable, semantic-token-driven interactive chart kit in `src/components/charts/`:
  1. `<AreaLineChart />` — Smooth monotone cubic curve + gradient area fill (`--tide` / `--accent-ink`) + reference-range band (for clinical vitals/labs!) + interactive crosshair & floating tabular-nums tooltip on hover/keyboard-focus!
  2. `<GroupedBarChart />` — Animated-on-mount spring bars (`outExpo`, `prefers-reduced-motion` instant) with hover highlight, interactive tooltip (date + exact breakdown), and clean gridlines.
  3. `<DonutBreakdownChart />` — Crisp segmented ring chart with center KPI readout, interactive slice hover/focus legend (for Payment Methods, ICD-10 Case Mix, Pharmacy Safety Outcomes, Lab Priority Mix).
  4. `<RadialSlaGauge />` — Animated progress arc with SLA target threshold tick marker (Lab TAT SLA %, Collection Rate %, Dispense Turnaround %).
  5. `<AnimatedCounter />` — Subtle `outExpo` count-up on mount (≤450ms, instant under `prefers-reduced-motion`, strictly `tabular-nums`, NEVER flashes `0` on SSR — hydrates directly to target value and animates cleanly on timeframe filter changes!).
  6. `<TimeframeSwitcher />` — Crisp segmented pill (`7D` · `14D` · `30D` · `90D`) with sliding active indicator pill updating URL `?days=` cleanly.
- **Role-Adaptive `/dashboard` Experience:**
  - Automatically opens to the signed-in user's relevant role tab (`Clinic Overview` for Admin, `Clinical Practice` for Doctor, `Lab Operations & TAT` for Lab Tech, `Dispensary & Safety` for Pharmacist, `Front Desk & Flow` for Nurse, `Platform Network` for Super Admin), while Admins can switch across ALL department tabs (`Clinic` · `Clinical` · `Lab` · `Pharmacy` · `Front Desk`) in 1 click!
  - Every chart works cleanly in ALL 4 workstation themes (`Lagoon Ink`, `Clinic Paper`, `Sky Clinical`, `Teal · Navy · Gold`) with ≥4.5:1 text contrast and ≥3:1 graphical-object contrast (WCAG 2.2 AA).
- **Flutter Chart Kit (`wumi-health/lib/core/widgets/charts/`):**
  - Build matching smooth, touch-interactive charts (using `fl_chart` if already in `pubspec.yaml`, or zero-dep `CustomPainter` with `TweenAnimationBuilder` + touch tooltip overlay) for:
    - **Patient Home & Trends:** BP dual-line (Systolic/Diastolic), Heart Rate, SpO₂, Weight, HbA1c/Glucose with normal reference band & tap-to-inspect data point!
    - **Doctor / Lab / Pharmacy / Clinic Admin Mobile Dashboards:** Matching role KPIs, 14-day encounter/order sparklines, TAT SLA gauges, and safety/revenue breakdowns powered by the EXACT same `api_get_role_analytics` & `api_get_patient_health_analytics` RPCs!

---

## SECTION 6: COMPLETE PATIENT WEB PORTAL & 100% WEBAPP ↔ MOBILE APP FEATURE PARITY MATRIX

The founder explicitly mandated:
> *"we should also give patients access to their profile through the webapp we have to make sure everything is well organised structured, working, visually appealing... the mobile app and the webapp have the same use cases, theres nothing that a user cant do in the mobile app which can be done in the webapp. we have everything."*

### 6.1 Architectural Foundation: Unified Multi-Role Routing (Staff Shell + Patient Portal)
Currently `hospital-web` redirects authenticated users into `(shell)` which assumes facility membership (`api_get_my_facilities`) and redirects staff-only MFA checks. Patients own a row in `public.patients` (`user_id = auth.uid()`) and have zero `facility_memberships`.

**Clean Architecture:**
1. **Authentication & Role Detection (`src/middleware.ts` + `src/lib/session-role.ts`):**
   - Inspect whether the authenticated user has active staff `facility_memberships` / `super_admin` role OR a patient profile (`api_get_my_patient_profile` / `patients.user_id = auth.uid()`).
   - **Staff / Clinical / Admin roles:** Continue enforcing AAL2 MFA (`/login/mfa` required before accessing staff routes).
   - **Patient role (`patient@wumihealth.dev` & registered patients):**
     - If patient has an enrolled TOTP factor, honor MFA (`/login/mfa`); if patient does not have MFA enrolled (standard patient UX matching mobile app), allow AAL1 session into `/patient/*` while still offering optional 2FA enrollment under `/patient/security`!
     - **Fail-Closed Isolation:** Patients attempting to visit staff routes (`/queue`, `/worklist`, `/lab`, `/pharmacy`, `/billing`, `/rails`, `/staff`, `/platform`) are redirected cleanly to `/patient` (and DB RPCs remain fail-closed regardless).
     - **Dual-Role Support (e.g., a doctor who is ALSO a patient):** Provide a clean top-shell switcher (`Clinical Desk` ↔ `My Personal Record`) when a user holds both a staff membership and a linked `patients.user_id` row!
2. **Patient Portal Shell (`src/app/(patient)/layout.tsx` + `src/components/patient-shell.tsx`):**
   - Clean, calm, consumer-clinical layout using the EXACT same 4-theme token engine (`Lagoon Ink`, `Clinic Paper`, `Sky Clinical`, `Teal · Navy · Gold`), `<WumiLogo variant="mark" />` sidebar, `Cmd+K` quick-jump, `<NotificationBell />`, and `<ThemeToggle />`.
   - Top-level Patient Sidebar Navigation:
     1. **Home & Health Insights** (`/patient`) — Personalized dynamic charts (BP, HR, SpO₂, Weight, HbA1c/Glucose via `api_get_patient_health_analytics`), next upcoming appointment card, active medications strip, pending consent requests callout!
     2. **My Health Card & Profile** (`/patient/card` & `/patient/profile`) — Scannable QR Health Card (`app_id`, `card_token`, CNIC masked display with reveal toggle, emergency contact editor via `api_update_emergency_contact`, demographic profile editor via `api_save_patient_identity`, claim-code redemption via `api_redeem_claim_code` for linking walk-in clinic records!).
     3. **Medical Timeline & Records** (`/patient/records`) — Full interactive longitudinal timeline (`api_get_my_timeline` / `api_get_patient_longitudinal_timeline`), filterable (`All / Encounters / Vitals / Labs / Rx / Consent`), printable A4 Health Summary, and 1-click **Download FHIR R4 Record** (`/api/patients/me/export` via `api_export_my_record`).
     4. **Lab Results & Reports** (`/patient/reports`) — Released diagnostic reports (`api_get_my_diagnostic_reports` / `api_list_my_attachments`), analyte reference bands, critical/abnormal highlights, PDF/image attachments viewer, and print button.
     5. **Prescriptions & Medical Info** (`/patient/medications`) — Active & historical prescriptions + dispenses, patient-asserted allergies & conditions (`api_add_my_asserted_fact`, `api_update_my_asserted_fact`, `api_delete_my_asserted_fact` — full self-asserted FHIR parity with Flutter `patientMedicalInfo`!).
     6. **Appointments** (`/patient/appointments`) — Upcoming & past appointments, self-booking workflow (`api_list_bookable_slots` / `api_book_my_appointment` / `api_cancel_my_appointment`), and reminder preferences.
     7. **Consent, Sharing & Privacy Vault** (`/patient/consents`) —
        - Global sharing posture toggle (`Private` vs `Open` via `api_set_record_sharing_posture`)
        - Pending consent requests from clinics/doctors with 1-click **Approve (`read_only` or `read_write`, whole or category, expiry picker)** / **Decline** (`api_approve_consent_request`, `api_grant_scoped_consent`, `api_update_consent_scope`, `api_revoke_consent`, `api_revoke_all_consents`)
        - Per-item Hide/Reveal controls (`record_shares` — "Denial always wins" live in the UI!)
        - **Privacy Vault** management (set/verify/reset Vault PIN, lock/unlock vaulted items via `api_unlock_vault` / `vault` RPCs)
        - **Who Viewed My Record** (`/patient/access-history`) — Complete immutable `api_get_my_access_history` ledger showing every clinician/facility read, break-glass alert, and timestamp!
     8. **Billing & Receipts** (`/patient/billing`) — View personal invoices and print official A4/thermal receipts.
     9. **Security & Sessions** (`/patient/security`) — Active sessions list + revoke (`api_list_my_sessions` / `api_revoke_my_session`), change password, and 2FA enrollment.

### 6.2 Exhaustive 100% Webapp ↔ Flutter Mobile App Feature Parity Matrix
Audit EVERY SINGLE capability across BOTH platforms (`wumi-platform/apps/hospital-web` AND `wumi-health/lib`) — at the end of this program, **ZERO rows may be `Missing` on either platform**:

| Domain | Capability / Use Case | Backend RPC(s) | Webapp Route (`hospital-web`) | Flutter Route (`wumi-health`) | Action Required |
|---|---|---|---|---|---|
| **Auth** | Email + Password Sign-In (Show/Hide + Caps Lock) | Supabase Auth | `/login` | `RouteNames.login` | Align brand logo, Aurora gradient, website theme lock, demo helper |
| **Auth** | 2FA / TOTP Challenge + Demo Helper | Supabase MFA | `/login/mfa` | `RouteNames.mfaChallenge` | Add Demo TOTP live card (web + dev Flutter), replace fluff copy, add switch account |
| **Auth** | 2FA / TOTP Enrollment Setup | Supabase MFA | `/login/mfa/setup` & `/sessions` | `RouteNames.mfaSetup` | Add Webapp TOTP QR setup screen for full parity |
| **Auth** | Forgot Password & Reset Password | Supabase Recovery | `/login/forgot-password`, `/login/reset-password` | `RouteNames.forgotPassword`, `RouteNames.resetPassword` | Build Webapp forgot/reset flows; polish Flutter screens |
| **Auth** | Patient Self-Registration & Email Verification | Supabase Auth + Claim | `/register` | `RouteNames.register`, `RouteNames.verifyEmail` | Add Webapp patient signup + claim-code redemption flow |
| **Auth** | Active Sessions List & Revocation | `api_list_my_sessions`, `api_revoke_*` | `/sessions`, `/patient/security` | `RouteNames.accountSecurity` | Verify parity on both |
| **Patient** | Health Analytics Dashboard & Vitals/Lab Trends | `api_get_patient_health_analytics` | `/patient` | `PatientHomeScreen`, `RouteNames.patientTrendDetail` | Add rich interactive trend charts on BOTH Web & Flutter |
| **Patient** | Digital Health Card (CNIC + QR Code + App ID) | `api_get_my_card`, `api_get_my_record` | `/patient/card` | `RouteNames.healthCard` | Build Webapp scannable QR card + printable wallet card |
| **Patient** | Profile Edit, Emergency Contact & Claim Code | `api_save_patient_identity`, `api_update_emergency_contact`, `api_redeem_claim_code` | `/patient/profile` | `RouteNames.patientProfileEdit`, `RouteNames.claimRedeem` | Build Webapp profile/emergency/claim screens |
| **Patient** | Longitudinal Record, Timeline & FHIR Export | `api_get_my_timeline`, `api_get_patient_longitudinal_timeline`, `api_export_my_record` | `/patient/records` | `TimelineScreen` | Build Webapp patient timeline + FHIR download |
| **Patient** | Lab Results, Attachments & Critical Highlights | `api_get_my_record`, `api_list_my_attachments` | `/patient/reports` | `RouteNames.patientReports` | Build Webapp patient reports & attachment viewer |
| **Patient** | Self-Asserted Allergies, Conditions & Meds | `api_add/update/delete_my_asserted_fact` | `/patient/medications` | `RouteNames.patientMedicalInfo` | Build Webapp self-asserted medical info manager |
| **Patient** | Granular Consent Manager (`read_only`/`read_write`, Scope, Expiry, Revoke All) | `api_grant_scoped_consent`, `api_update_consent_scope`, `api_revoke_all_consents`, `api_approve_consent_request`, `api_set_record_sharing_posture` | `/patient/consents` | `RouteNames.consentList`, `RouteNames.patientRecordSharing` | Build Webapp consent center; upgrade Flutter to use `0209` `access_level` + `revoke_all` |
| **Patient** | Privacy Vault (PIN Set/Unlock/Reset + Hide/Reveal) | `vault_*`, `record_shares` RPCs | `/patient/consents#vault` | `RouteNames.vaultGate`, `RouteNames.vaultPinSet` | Build Webapp vault PIN & per-item hide/reveal |
| **Patient** | Access History Audit Log ("Who Viewed My Record") | `api_get_my_access_history` | `/patient/access-history` | `RouteNames.patientAccessHistory` | Build Webapp immutable access history view |
| **Patient** | Patient Appointments & Self-Booking | `api_list_appointments`, `api_book_*` | `/patient/appointments` | `RouteNames.patientAppointmentBook`, `RouteNames.patientAppointmentDetail` | Build Webapp patient appointments view & booking |
| **Clinician** | Doctor Analytics & Practice KPIs | `api_get_role_analytics('doctor')` | `/dashboard` & `/` | `DoctorHomeScreen` | Add interactive charts to BOTH Web & Flutter |
| **Clinician** | Patient Lookup (CNIC / App ID / QR Scan) & Registration | `api_lookup_patient*`, `api_register_patient`, `api_find_possible_patient_duplicates` | `/reception`, `/reception/register` | `RouteNames.clinicianPatientLookup`, `RouteNames.clinicianRegisterPatient` | Verify duplicate warning + QR scan parity |
| **Clinician** | Encounter Documentation (SOAP, Vitals, ICD-10, Orders, Rx, Sign, Addenda) | `api_save_encounter`, `api_record_observation`, `api_add_encounter_diagnosis`, `api_finalize_encounter`, `api_add_encounter_addendum` | `/patients/[id]`, `/visits/[id]` | `RouteNames.clinicianPatientRecord`, `RouteNames.clinicianEncounter` | Verify longitudinal timeline (`0214`) + SOAP templates + print parity |
| **Clinician** | Consent Request & Audited Emergency Break-Glass (with Reason Code + Step-Up) | `api_request_consent`, `api_break_glass_access` (`0210`) | `/patients/[id]` modal | `ClinicianPatientRecordScreen` | Upgrade Flutter break-glass dialog to pass `reason_code` + step-up password parity |
| **Clinician** | Critical Lab Alert Inbox & 1-Click Ack | `api_list_critical_results`, `api_acknowledge_critical_result` (`0211`) | `NotificationBell`, `/lab`, `/patients/[id]` | `DoctorHomeScreen` + Notifications | Wire `0211` critical alert inbox & ack into BOTH Web & Flutter |
| **Clinician** | Provider Badge (QR for Patient-Initiated Consent) | `api_get_my_provider_badge` | `/sessions` or `/worklist` badge modal | `RouteNames.clinicianBadge` | Add clinician QR badge modal on Webapp for 100% parity! |
| **Lab** | Lab Inbox, TAT SLA Badges, Critical Escalation, Provisional/Final Release, Hold/Reject | `api_get_lab_inbox`, `api_get_lab_tat_report`, `api_list_critical_results`, `api_publish_diagnostic_report`, `api_hold/reject_service_request` | `/lab`, `/lab/[orderId]`, `/dashboard` | `LabInboxScreen`, `LabOrderDetailScreen` | Add `0211` TAT dashboard + critical escalation parity in Flutter & Web |
| **Pharmacy** | Pharmacy Queue, Safety Check, Safety Holds (`0212`), Major Override + Step-Up, Hold/Decline | `api_check_medication_safety`, `api_place_medication_safety_hold`, `api_override_medication_safety_hold`, `api_list_medication_safety_holds`, `api_dispense_medication` | `/pharmacy`, `/dashboard` | `PharmacyInboxScreen`, `PharmacyDispenseScreen` | Wire `0212` `medication_safety_holds` RPCs cleanly on BOTH Web & Flutter |
| **Clinic Admin** | Executive Analytics, Billing, Payments, Receipts, Wumi Rails & Settlement Batches (`0213`) | `api_get_role_analytics`, `api_get_rails_ledger`, `api_create/verify/settle/list_settlement_batches` | `/dashboard`, `/billing`, `/rails` | `AdminHomeScreen`, Admin Billing/Rails screens | Add full Settlement Batch create/verify/settle actions on Web & Flutter |
| **Clinic Admin** | Staff Directory, Invites, Step-Up Overrides, Break-Glass Review Queue (`0210`), Freeze/Incidents, Merge | `api_create_staff_invite`, `api_admin_set/clear_override`, `api_list_break_glass_events`, `api_review_break_glass`, `api_set_facility_freeze`, `api_merge_patient` | `/staff`, `/staff/[userId]`, `/operations`, `/merge` | `AdminStaffScreen`, `AdminOpsScreen` | Add Break-Glass Review Queue (`0210`) UI on `/operations` (Web) AND Flutter Admin! |
| **Super Admin** | Platform Analytics, Organization Verification Queue, Network Health | `api_get_platform_analytics`, `api_list/review_organization_applications` | `/platform`, `/dashboard` | `SuperAdminHomeScreen` | Add platform network charts & org verification parity on both |

*(Every single row above MUST be verified — any backend RPC missing a client wrapper or any Flutter screen missing a Web counterpart or vice-versa gets closed in this sprint!)*

---

## SECTION 7: FLUTTER MOBILE APP (`wumi-health/lib/`) FULL FORENSIC AUDIT, VISUAL POLISH, ANALYTICS & BRAND ALIGNMENT

Conduct a **complete forensic audit** of `/Users/mac/Founder-OS/WUMI/wumi-health/lib/` (25 feature modules) against the exact same standards as the web app:

### 7.1 Visual & Brand Audit (`wumi-health/lib/core/theme/` & `lib/features/auth/`)
1. **Official Wumi Logo & Mark:**
   - Add `/Users/mac/Founder-OS/WUMI/wumi-health/assets/brand/wumi_mark.svg` (and crisp PNG fallback) + `wumi_logo_full.png` to `pubspec.yaml`.
   - Build `lib/core/widgets/wumi_logo.dart` (`WumiLogo.full` for Splash/Login header/PDF exports; `WumiLogo.mark` for AppBars, Navigation Drawers, Health Card crest, Loading states).
   - Replace EVERY generic icon/text placeholder logo across `splash_screen.dart`, `login_screen.dart`, `mfa_challenge_screen.dart`, `shell/`, and `health_card/`.
2. **4-Theme Parity with Webapp (`lib/core/theme/app_color_scheme.dart` & `app_theme.dart`):**
   - Audit existing `ThemeVariant` enum against the 4 official Wumi themes:
     - **Lagoon Ink** (`#09181b` dark default, `#c7ff2e` acid CTA, `#00cec9` tide)
     - **Clinic Paper** (`#f7f7f1` warm paper, `#0a0a0a` ink CTA, `#11623b` emerald)
     - **Sky Clinical** (`#f2fafc` clinical light, `#0d5c70` accent, `#0a6f6d` tide)
     - **Teal · Navy · Gold** (`#0a1822` institutional navy, `#2dd4bf` teal CTA, `#d9a93a` gold signal)
   - Verify WCAG AA contrast on EVERY badge (`danger`, `warn`, `success`) in all 4 variants — zero washed-out red-on-pink or low-contrast grey-on-dark!
   - Ensure the **Login & MFA screens** in Flutter inherit a clean branded header + smooth subtle animated Aurora backdrop (`CustomPainter` matching `FRAG_AURORA` colors!) and NEVER show marketing fluff copy!
3. **Typography Consistency (`lib/core/theme/app_typography.dart`):**
   - Bundle Geist + Geist Mono fonts in `assets/fonts/` and wire `fontFamily: 'Geist'` + `fontFeatures: [FontFeature.tabularFigures()]` for all numeric KPIs, vitals, money, LOINC codes, and timestamps.

### 7.2 Auth & Micro-UX Audit (`lib/features/auth/`)
1. Verify Show/Hide Password eye toggle on Login, Register, Reset Password, Change Password, and every Step-Up password modal.
2. Verify 6-digit MFA code input auto-focus, paste support, and numeric keypad + in `kDebugMode` ONLY (strictly compiled out of release builds via `kDebugMode` assert!), optional Dev Quick-Fill demo role selector on Login so mobile demos are just as fast and polished as web demos.
3. Verify Forgot Password & Reset Password flows end-to-end with zero account-enumeration strings and clear error recovery.
4. Verify no dead routes, no overflow pixels (`RenderFlex overflowed`) on small `360x640` screens or large tablets, and full `Semantics` labels for accessibility.

### 7.3 Role Analytics & Patient Health Charts in Flutter (`lib/features/home/`, `trends/`, `doctor/`, `lab/`, `pharmacist/`, `admin/`)
1. **Patient Home & Trends (`lib/features/patient/`, `lib/features/trends/`):**
   - Wire `api_get_patient_health_analytics` into the Patient Home screen & Trends detail screen.
   - Render animated, touch-interactive charts for:
     - Blood Pressure (dual Systolic/Diastolic line with target zone band `90–120 / 60–80`)
     - Heart Rate (`bpm`) & SpO₂ (`%`)
     - Weight (`kg`) & Metabolic/Lab Trends (HbA1c, Fasting Glucose with reference bands)
     - Consent & Privacy Pulse card (active grants + recent audited views + 1-tap jump to Consent Manager).
2. **Clinician, Lab, Pharmacy, Clinic Admin & Super Admin Dashboards in Flutter:**
   - Wire `api_get_role_analytics` and `api_get_platform_analytics` into `DoctorHomeScreen`, `LabHomeScreen`, `PharmacistHomeScreen`, `AdminHomeScreen`, and `SuperAdminHomeScreen`.
   - Render crisp, responsive KPI strips + interactive 7D/14D/30D trend charts + SLA gauges + safety/revenue breakdowns matching the exact Webapp metrics (single source of truth from Postgres!).
3. **New Backend RPC Wiring (`0209`–`0214`) in Flutter Repositories:**
   - `0209`: Update `consent` feature UI to support `read_only` vs `read_write` access level badges, scope updates, and `Revoke all consents` safety button.
   - `0210`: Update `break_glass` dialog to pass `p_reason_code` + step-up verification; add Break-Glass Review Queue in `admin` feature.
   - `0211`: Surface Critical Lab Alerts + TAT SLA status in `lab` and `doctor` features with 1-tap `api_acknowledge_critical_result`.
   - `0212`: Wire `api_place_medication_safety_hold` & `api_override_medication_safety_hold` in `pharmacist` feature.
   - `0213`: Wire `api_list_settlement_batches` / `api_get_settlement_batch` in `admin` Rails screen.
   - `0214`: Wire `api_get_patient_longitudinal_timeline` in `timeline` feature with category filter pills (`All / Encounters / Vitals / Labs / Rx / Consent`).

### 7.4 Flutter Verification Gate
- `cd /Users/mac/Founder-OS/WUMI/wumi-health && flutter analyze` → **0 issues** (`No issues found!`)
- `cd /Users/mac/Founder-OS/WUMI/wumi-health && flutter test` → **100% pass** (all 1,021+ existing tests + new widget/unit tests for `WumiLogo`, role analytics charts, patient analytics, and `0209`–`0214` repositories!).

---

## SECTION 8: TOP-TIER NON-"VIBECODED" MOTION & MICRO-INTERACTION CHOREOGRAPHY (WEBSITE + CLINIC OS + FLUTTER)

The founder explicitly demanded:
> *"we also should work on animation in the website and the clinic os too. to make it more interactive and visually easy. its not like everything needs to be rebuilt, i need to polish everything to the max, no vibecoded thoughts to viewers, i need animated top tier components etc..."*

### 8.1 The Wumi Motion Physics Doctrine (Anti-Vibecode Standard)
**What "vibecoded" looks like (STRICTLY BANNED):**
- Bouncy cartoon springs (`bounce: 0.5`), wobbling cards, spinning icons on hover, rainbow gradients, floating orbs behind every table, 800ms sluggish page fades, `animate-pulse` on live KPIs, or distracting shimmer on clinical data!

**What Apple / Linear / Stripe-class clinical motion looks like (MANDATORY STANDARD):**
- **Single Easing Curve:** `--ease-out-expo: cubic-bezier(0.22, 1, 0.36, 1)` for entrances, drawers, popovers, chart bars, and sliding tabs; `--ease-standard: cubic-bezier(0.2, 0, 0, 1)` for hover/state transitions.
- **Duration Discipline:**
  - Tactile button press (`active:scale-[0.98]`): `120ms`
  - Hover / focus / tab pill / popover: `180ms`
  - Modal / drawer / banner / row enter: `240ms–300ms`
  - Chart bar / area path draw / gauge arc sweep: `420ms–550ms` (with subtle `25ms` stagger capped at `200ms` total!)
  - Never block user input during an animation (`pointer-events` stay responsive immediately).
- **60fps GPU-Only Properties:** Animate ONLY `transform`, `opacity`, `clip-path`, and SVG `stroke-dashoffset`. NEVER animate `height`, `width`, `top`, `left`, or `margin` in hot loops.
- **Accessibility Mandatory (`prefers-reduced-motion: reduce`):** Every keyframe, chart transition, WebGL loop, and Flutter `AnimationController` MUST honor reduced motion cleanly (instant end-state, zero dizzying motion).

### 8.2 Clinic OS & Patient Webapp Animated Components (`wumi-platform/apps/hospital-web/src/components/motion/`)
Build lightweight, zero-bloat CSS + React primitives (keeping bundle chunks strictly `< 250 KB raw` — NO heavy 150KB animation framework bloat if pure CSS `@starting-style` + `cubic-bezier(0.22,1,0.36,1)` + tiny WAAPI/rAF hooks achieve sharper 60fps results!):
1. **`<MotionEnter />` / Staggered Section Reveal:** Crisp `6px` vertical settle (`opacity 0 → 1`, `translateY(6px) → 0`, `260ms outExpo`) for page headers, KPI rows, and cards — zero layout shift, SSR-visible fallback.
2. **Sliding Active Navigation & Tab Indicator:**
   - Smooth sliding active pill indicator on sidebar `NavLinks`, `/dashboard` timeframe/role tabs (`7D · 14D · 30D`), and `/patients/[id]` timeline filter pills (`All · Encounters · Vitals · Labs · Rx · Consent`)!
3. **Interactive Chart Motion (`src/components/charts/`):**
   - Bars rise smoothly from baseline (`scaleY(0) → scaleY(1)`, `transform-origin: bottom`, staggered `20ms` per day).
   - Area/Line charts draw smoothly left-to-right via `stroke-dashoffset`, with crisp crosshair + floating tabular-nums tooltip that glides smoothly between data points.
   - Radial SLA gauges sweep smoothly from `0` to target `%` (`480ms outExpo`).
   - Animated tabular number transitions on timeframe change (`7D` ↔ `14D` ↔ `30D`).
4. **Refined Interactive Surfaces:**
   - Modals (`ConsentBreakGlassModal`, `CommandPalette`, `ShortcutsHelp`) & Popovers (`ThemeToggle`, `NotificationBell`): crisp `scale(0.97) translateY(4px) → scale(1) translateY(0)` entrance (`200ms outExpo`) with subtle backdrop blur fade.
   - Toast / Status Banners: smooth slide-down settle + dismissible exit animation.
   - Table Rows & Clinical Action Cards: subtle `150ms` border-illumination + hover lift on clickable rows, crisp press feedback (`scale(0.98)`) on all CTAs.
   - CopyButton & Acknowledge transitions: smooth icon crossfade (`Copy → Check`, `Bell → CheckCircle2`).
   - Skeleton Loaders (`(shell)/loading.tsx` + `(patient)/loading.tsx`): smooth directional surface sheen (respecting reduced motion) matching exact card geometry so zero content jump occurs on stream-in.

### 8.3 Marketing Website Motion Polish (`wumi-health-launchpad/`)
Polish the existing Living Ledger animations in `/Users/mac/Founder-OS/WUMI/wumi-health-launchpad/public/home.html` & `assets/wumi.js` WITHOUT breaking its acclaimed editorial restraint:
1. Smooth theme-switch crossfade (`color`, `background-color`, `border-color` `220ms`) synchronized with WebGL `uLight` smooth interpolation (`lerp` over `400ms` instead of instant snap when toggling Dark ↔ Light!).
2. Interactive hero consent-ledger demo window: crisp row-highlight sweep and live scope toggle feedback (`granted ↔ denied` pill morph + ledger row append animation).
3. Nav link sliding indicator (`#navDot`) + magnetic primary CTA polish + crisp keyboard focus rings.
4. Ensure ZERO layout thrash, Lighthouse Performance ≥ 95, Accessibility 100, and zero console errors.

### 8.4 Flutter Mobile Motion Polish (`wumi-health/lib/core/motion/`)
Create `lib/core/motion/wumi_motion.dart` encoding the EXACT same curves & timings:
- `WumiMotion.outExpo = Cubic(0.22, 1.0, 0.36, 1.0)`
- `WumiMotion.press = Duration(milliseconds: 120)`
- `WumiMotion.ui = Duration(milliseconds: 180)`
- `WumiMotion.reveal = Duration(milliseconds: 280)`
- `WumiMotion.chart = Duration(milliseconds: 480)`
- Respect `MediaQuery.disableAnimationsOf(context)` globally.
- Add smooth `AnimatedSwitcher` state transitions on KPI timeframe changes, subtle staggered list item reveals on Home/Timeline/Inbox screens, tactile `ScaleTransition` on primary action buttons, and smooth `Hero` / custom fade-slide route transitions in `app_router.dart`!

---

## SECTION 9: PITCH DECK (`wumi_global_deck_v5`) BRAND, LOGO & LIVE SCREENSHOT ALIGNMENT

The founder confirmed:
> *"also the latest deck that we use is called wumi_global_deck_v5"*

1. Inspect `/Users/mac/Founder-OS/WUMI/vault/04_decks/wumi_global_deck_v5.html` and `/Users/mac/Founder-OS/WUMI/vault/04_decks/wumi_global_deck_v5.pdf` (read carefully before editing — NEVER alter any verified financial/traction number without tracing to `vault/02_verification/VERIFIED_FACTS.md`!).
2. **Logo Hierarchy Audit on `wumi_global_deck_v5.html`:**
   - Ensure Cover & Closing slides display the official **full Wumi logo**, and interior slide corner headers/footers display the official **Wumi W mark SVG** (replacing any old/inconsistent SVG or raster logo).
   - Ensure every reference to the live demo URL reads `wumihealth.com` / `app.wumihealth.com` — ZERO `.vercel.app` URLs!
3. **2x Retina Fresh Live Screenshots:**
   - After completing Sections 1–8 and loading the rich 14-day demo dataset (`scripts/demo-prepare.sh`), capture crisp 2x Retina screenshots of the upgraded live product:
     - Split Aurora Login (`app.wumihealth.com/login` with official full logo & live Aurora gradient)
     - Role-Adaptive Executive Analytics Dashboard (`/dashboard` with rich multi-charts)
     - Longitudinal Patient EHR + Vitals Sparklines + Timeline (`/patients/[id]`)
     - Patient Portal & QR Health Card (`/patient` & `/patient/card`)
     - Wumi Rails Settlement Batches (`/rails?view=batches`)
   - Update product showcase visuals in `wumi_global_deck_v5.html` where appropriate and re-export `wumi_global_deck_v5.pdf` via headless Chrome print-to-PDF, verifying exact page count with:
     `python3 -c "import re; print(len(re.findall(rb'/Type\s*/Page[^s]', open('/Users/mac/Founder-OS/WUMI/vault/04_decks/wumi_global_deck_v5.pdf','rb').read())))"`
   - Visually inspect rendered slide PNGs (`pdftoppm -png -r 150`) to guarantee zero text clipping, zero overflow, and crisp contrast!

---

## SECTION 10: PERMANENT UI/UX, MOTION & ENGINEERING GOVERNANCE CONSTITUTION + AUTOMATED CI GATES

The founder explicitly instructed:
> *"once the polish is done. we need to set rules for further ui ux workflow dev so that we dont keep doing this again and again."*

Codify permanent, **machine-enforced** rules across ALL repos so future engineers and AI agents CANNOT drift back into fake logos, `.vercel.app` links, raw hex leaks, marketing fluff on auth pages, missing analytics, hydration bugs, or web↔mobile parity gaps:

### 10.1 Canonical Design & Workflow Governance Document
Create `/Users/mac/Founder-OS/WUMI/wumi-engineering-docs/02-engineering-constitution/07-UI-UX-BRAND-MOTION-AND-PARITY-RULES.md` (and link it from root `AGENTS.md`, `MEMORY.md`, `wumi-platform/AGENTS.md`, `wumi-health/AGENTS.md`, and `wumi-health-launchpad/AGENTS.md`) containing:
1. **Rule B-01 (Logo Hierarchy):** Full Wumi logo ONLY in primary headers, footers, auth top bar, and print letterheads. Official Wumi W mark (`<WumiLogo variant="mark" />` / `WumiLogo.mark()`) everywhere else. Hand-coded polyline `W` SVGs are strictly prohibited.
2. **Rule B-02 (Zero `.vercel.app` in Product/Site Code):** All links between website and app use `https://wumihealth.com` and `https://app.wumihealth.com` (via env vars in app code).
3. **Rule B-03 (Auth Surface Purity):** Public auth pages (`/login*`, `/register`) MUST: (a) inherit ONLY the website's active Dark/Light theme (NO 4-theme picker before login), (b) display the official Aurora backdrop + `<WumiLogo variant="full" />` + `← Back to wumihealth.com`, (c) contain operational sign-in help ONLY (zero marketing pitch copy), (d) support Forgot/Reset Password + Account Switch on MFA, and (e) gate demo TOTP helpers strictly behind `WUMI_DEMO_MODE=true` + `@wumihealth.dev` allowlist.
4. **Rule D-01..D-04 (4-Theme Token Contract & WCAG 2.2 AA):** Zero raw hex / Tailwind palette classes outside `globals.css` / `app_color_tokens.dart`. Every new route MUST be added to `tests/route-health.spec.ts` and pass `axe-core` WCAG 2.2 AA across ALL 4 themes (`dark`, `light`, `sky`, `navy`) with ZERO console errors and ZERO React hydration warnings (`#418`, `#421`–`#425`).
5. **Rule R-19 (React 19 Hydration Safety):** Never place `<title>` inside `<svg>` (use `<desc>` + `aria-label`). Never render unstable `Date.now()` / `Math.random()` directly into initial SSR output without `useEffect` / `useSyncExternalStore` server snapshot.
6. **Rule M-01..M-05 (Anti-Vibecode Motion Budget):** Only `outExpo (0.22, 1, 0.36, 1)` & `standard (0.2, 0, 0, 1)`; `120ms` press / `180ms` UI / `240–300ms` reveal / `420–550ms` charts; GPU-composited properties only; mandatory `prefers-reduced-motion` compliance; zero cartoon bounce / gratuitous pulse / layout thrash.
7. **Rule P-01 (Mandatory Web ↔ Mobile Parity Gate):** Any new clinical, patient, admin, or financial feature PR MUST update the Parity Matrix (`07-UI-UX-BRAND-MOTION-AND-PARITY-RULES.md`) and either ship on BOTH Web (`wumi-platform`) and Flutter (`wumi-health`) or record an explicit tracked parity ticket before merge.
8. **Rule A-01 (Role Analytics Coverage):** Every operational role (`clinic_admin`, `doctor`, `lab_technician`, `pharmacist`, `nurse`, `super_admin`) AND `patient` MUST have live DB-backed KPI + chart telemetry (never hardcoded/mocked numbers, never hidden from primary navigation).
9. **Rule S-01 (Security & Clinical Safety Invariants):** `npm run lint` (`eslint` + `check-tokens` + `check-phi-logs` + new `check-brand-and-links`), `npm run test:unit`, `npx next build --webpack`, `node scripts/client-bundles.mjs` (`0` chunks `> 250KB`), full pgTAP suite (`supabase test db`), `flutter analyze && flutter test`, and full Playwright suite MUST ALL pass 100% before any merge or production deploy.

### 10.2 Automated CI Enforcement Scripts (Zero Manual Policing!)
Add `/Users/mac/Founder-OS/WUMI/wumi-platform/apps/hospital-web/scripts/check-brand-and-ui-rules.mjs` wired directly into `npm run lint` (and CI):
1. **Fail build if any `.vercel.app` string** appears in `src/` (or in `wumi-health-launchpad/public/*.html`).
2. **Fail build if any `<title>` element appears inside `<svg>`** in `src/` (prevents React 19 `#418` hydration error forever!).
3. **Fail build if any hand-coded fake Wumi polyline logo** (`M3 7l3.5 10L12 9` or `M6.5 9.25L9.2 15.25`) exists anywhere in `src/`.
4. **Fail build if `<dl>` contains invalid direct children** or if any new `src/app/**/page.tsx` route is missing from `tests/route-health.spec.ts` (already enforced by `route-health.spec.ts:38`, keep extended for `/patient/*` & `/login/forgot-password` & `/login/reset-password`!).
5. **Fail build if any client chunk exceeds 250,000 raw bytes** (`client-bundles.mjs --strict` advisory/error gate).
6. Add matching Flutter static check script (`wumi-health/scripts/check_ui_rules.sh`) checking zero raw `Color(0x...)` outside `lib/core/theme/`, zero `print(` PHI leaks, and zero `.vercel.app` references, wired into `wumi-health/.github/workflows/ci.yml`!

---

## SECTION 11: MULTI-AGENT PARALLEL EXECUTION PLAN & STRICT FILE OWNERSHIP MAP

Execute this program in **4 disciplined waves** using parallel subagents with **strictly disjoint file ownership** so zero merge conflicts occur:

### Wave 0 — Baseline Checkpoint (Sequential, ~5 min)
- Fix §1.1 (`/billing` `<dl>` a11y) & §1.2 (`golden-path-all-roles.spec.ts` `$` App ID regex).
- Run `npx playwright test tests/a11y.spec.ts tests/golden-path-all-roles.spec.ts` → confirm **140/140** baseline.
- Commit Checkpoint 0 on `wumi-health` and `wumi-platform`.

### Wave 1 — Backend Analytics + Brand Assets + Domain & Website Handoff (3 Parallel Lanes)
- **Lane 1A (Backend SQL & pgTAP — owns `wumi-health/supabase/` & `wumi-health/scripts/demo-seed-rich.sql`):**
  - Build `20261202000215_role_and_patient_analytics.sql` (`api_get_role_analytics`, `api_get_patient_health_analytics`, `api_get_platform_analytics`).
  - Ensure `patient@wumihealth.dev` demo login works cleanly (inspect `seed.sql` / patient auth path + deterministic dev TOTP support for demo staff accounts).
  - Write `supabase/tests/role_and_patient_analytics_test.sql`.
  - Verify `scripts/demo-reset.sh && npx supabase test db` (100% PASS) + double `scripts/demo-prepare.sh` idempotency.
- **Lane 1B (Website & Domain — owns `wumi-health-launchpad/` & Vercel domain config):**
  - Configure `app.wumihealth.com` on Vercel `mcorpltc/wumi-workstation` + check DNS / GoDaddy CNAME requirements.
  - Update `wumi-health-launchpad/public/home.html`, `about.html`, `security.html`, `contact.html`, `request-demo.html`, `assets/theme.js`, `assets/wumi.js`, `vercel.json`:
    - Purge all `.vercel.app` links → `https://app.wumihealth.com/login` with live `?theme=` + `.wumihealth.com` shared cookie.
    - Sync official uploaded W mark favicons/icons while preserving full Wumi logo in header/footer.
    - Polish smooth WebGL `uLight` theme transition + living ledger micro-interactions.
  - Verify website build, re-deploy `wumihealth.com`, and re-seal `wumi-hive/config/website-freeze.sha256`.
- **Lane 1C (Brand Kit, Motion Primitives & Chart Kit — owns `wumi-platform/apps/hospital-web/public/brand/`, `src/components/brand/`, `src/components/motion/`, `src/components/charts/`, `src/app/globals.css`, `src/app/layout.tsx`):**
  - Install official uploaded Wumi W mark SVG + full logo PNG + favicons.
  - Build `<WumiLogo variant="full" | "mark" />`, `<AuroraBackdrop />` (exact `FRAG_AURORA` WebGL2 shader + CSS fallback), `<MotionEnter />`, and full interactive accessible chart kit (`AreaLineChart`, `GroupedBarChart`, `DonutBreakdownChart`, `RadialSlaGauge`, `AnimatedCounter`, `TimeframeSwitcher`).
  - Update `layout.tsx` dual theme boot script (strict website Dark/Light lock on `/login*`, full 4-theme engine in authenticated shell).

### Wave 2 — Auth Overhaul + Role Analytics Dashboards + Patient Web Portal + Flutter Audit (4 Parallel Lanes)
- **Lane 2A (Web Auth Overhaul — owns `src/app/login/**`, `src/app/register/**`, `src/app/api/demo/totp/**`, `src/lib/demo-totp.ts`, `src/components/demo-login-helper.tsx`, `src/components/mfa-code-input.tsx`):**
  - Upgrade `/login` & `/login/mfa` with `<AuroraBackdrop />`, `<WumiLogo variant="full" />`, `← Back to wumihealth.com`, operational non-marketing portal copy, Demo Authenticator live rotating 6-digit TOTP card + 1-click Fill/Verify (strictly gated to `WUMI_DEMO_MODE=true` + `@wumihealth.dev`), Account Switch on MFA, `/login/forgot-password`, `/login/reset-password`, `/login/mfa/setup`, and `/register`.
- **Lane 2B (Web Navigation + Role Analytics + Clinical Parity — owns `src/lib/dashboard-nav.ts`, `src/components/nav.tsx`, `src/components/nav-links.tsx`, `src/components/workspaces/**`, `src/app/(shell)/dashboard/**`, `src/app/(shell)/operations/**`, `src/app/(shell)/rails/**`, `src/app/(shell)/pharmacy/**`, `src/app/(shell)/lab/**`):**
  - Promote `/dashboard` (`Analytics`) to top-level sidebar navigation!
  - Upgrade `/dashboard` & all 6 role workspaces with live interactive multi-charts from `api_get_role_analytics` & `api_get_platform_analytics` + `7D / 14D / 30D` timeframe selector.
  - Close remaining staff web parity items: Break-Glass Review Queue (`0210`) on `/operations`, Pharmacy Safety Holds (`0212`) controls on `/pharmacy`, Settlement Batch create/settle (`0213`) actions on `/rails`, and Clinician QR Badge modal.
- **Lane 2C (Web Patient Portal — owns `src/app/(patient)/**`, `src/components/patient-shell.tsx`, `src/app/api/patients/me/**`, `src/middleware.ts`):**
  - Build complete Patient Web Portal (`/patient`, `/patient/card`, `/patient/profile`, `/patient/records`, `/patient/reports`, `/patient/medications`, `/patient/appointments`, `/patient/consents`, `/patient/access-history`, `/patient/billing`, `/patient/security`) with 100% parity to Flutter's patient screens!
  - Wire `patient@wumihealth.dev` seamless login and strict fail-closed staff↔patient route isolation.
- **Lane 2D (Flutter Mobile Forensic Audit & Upgrade — owns `wumi-health/lib/**`, `wumi-health/assets/**`, `wumi-health/test/**`, `wumi-health/pubspec.yaml`):**
  - Install official Wumi logo assets + Geist/GeistMono fonts.
  - Align all 4 official themes + WCAG contrast + Aurora login backdrop + non-marketing login/MFA copy.
  - Add interactive role analytics charts + Patient health trend charts (`api_get_role_analytics` + `api_get_patient_health_analytics`).
  - Wire migrations `0209`–`0214` into Flutter consent, break-glass, critical lab, pharmacy hold, settlement batch, and longitudinal timeline screens.
  - Add `lib/core/motion/wumi_motion.dart` choreography across transitions and lists.
  - Run `flutter analyze && flutter test` → 100% PASS.

### Wave 3 — Pitch Deck Sync + Permanent Governance Rules + Full E2E/A11y/Security Verification (2 Parallel Lanes + Final Gate)
- **Lane 3A (Governance & CI Guardrails — owns `wumi-engineering-docs/02-engineering-constitution/07-UI-UX-BRAND-MOTION-AND-PARITY-RULES.md`, `scripts/check-brand-and-ui-rules.mjs`, `wumi-health/scripts/check_ui_rules.sh`, `AGENTS.md` updates, `.github/workflows/ci.yml`):**
  - Codify all permanent UI/UX, brand, motion, hydration, and web↔mobile parity rules and automated CI checks.
- **Lane 3B (Expanded E2E, Route-Health & Deck Sync — owns `tests/route-health.spec.ts`, `tests/patient-portal.spec.ts`, `tests/auth-and-demo-totp.spec.ts`, `tests/role-analytics.spec.ts`, `vault/04_decks/wumi_global_deck_v5.html`):**
  - Add every new route (`/patient/*`, `/login/forgot-password`, `/login/reset-password`, `/register`) to `tests/route-health.spec.ts` with 4-theme WCAG AA + zero console/hydration assertions.
  - Add dedicated Playwright specs verifying:
    - Website theme handoff (`?theme=light` / `?theme=dark`) locking `/login` & `/login/mfa` without showing 4-theme picker, and 4-theme picker unlocking post-login.
    - Demo account login → `/login/mfa` displays live rotating 6-digit TOTP → 1-click Fill & Verify succeeds into `/dashboard`!
    - Forgot Password flow returns non-enumerating success state; `← Back to wumihealth.com` link present.
    - Every role (`doctor`, `nurse`, `lab.tech`, `pharmacist`, `clinic.admin`, `superadmin`, `patient`) sees interactive charts & zero console/hydration errors.
    - Full Patient Web Portal golden path (`patient@wumihealth.dev` logs in → views Health Trends & QR Card → edits emergency contact → views timeline & reports → toggles consent scope & access history).
  - Capture fresh 2x Retina screenshots from live `:3100` (rich 14-day demo data loaded), update `vault/04_decks/wumi_global_deck_v5.html` logos/URLs/visuals, export `wumi_global_deck_v5.pdf`, and verify page count + rendered slides visually.

---

## SECTION 12: END-TO-END VERIFICATION MATRIX, RELEASE GATE, LIVE PRODUCTION SMOKE AUDIT & SESSION SYNC

Every single command below MUST be executed verbatim and pass with **ZERO errors, ZERO skipped safety checks, and ZERO fabricated numbers** before declaring completion:

### 12.1 Backend & Mobile Verification (`wumi-health`)
1. `cd /Users/mac/Founder-OS/WUMI/wumi-health && scripts/demo-reset.sh && npx supabase test db` → **100% PASS** (111+ pgTAP files, 1,850+ assertions, including all security/rate-limit/tenant/audit gates).
2. `cd /Users/mac/Founder-OS/WUMI/wumi-health && scripts/demo-prepare.sh && scripts/demo-prepare.sh` → **100% PASS** (strictly idempotent rich 14-day demo dataset).
3. `cd /Users/mac/Founder-OS/WUMI/wumi-health && bash scripts/check_ui_rules.sh` → **0 violations**.
4. `cd /Users/mac/Founder-OS/WUMI/wumi-health && flutter analyze` → **`No issues found!`**.
5. `cd /Users/mac/Founder-OS/WUMI/wumi-health && flutter test` → **100% PASS** (0 failures).

### 12.2 Webapp Verification (`wumi-platform/apps/hospital-web`)
1. `cd /Users/mac/Founder-OS/WUMI/wumi-platform/apps/hospital-web && npm run lint` → **0 errors, 0 warnings** (`eslint` + `check-tokens.mjs` + `check-phi-logs.mjs` + `check-brand-and-ui-rules.mjs`).
2. `cd /Users/mac/Founder-OS/WUMI/wumi-platform/apps/hospital-web && npm run test:unit` → **100% PASS**.
3. `cd /Users/mac/Founder-OS/WUMI/wumi-platform/apps/hospital-web && npx next build --webpack` → **0 TypeScript/build errors**, all routes generated cleanly.
4. `cd /Users/mac/Founder-OS/WUMI/wumi-platform/apps/hospital-web && node scripts/client-bundles.mjs` → **0 oversized client chunks (`> 250,000` raw bytes)**.
5. Clean DB reset + FULL Playwright + axe WCAG 2.2 AA suite:
   `cd /Users/mac/Founder-OS/WUMI/wumi-health && scripts/demo-reset.sh && cd /Users/mac/Founder-OS/WUMI/wumi-platform/apps/hospital-web && npx playwright test --reporter=line` → **100% PASS (0 failures, 0 console errors, 0 React `#418` hydration errors, 0 axe WCAG AA violations across ALL routes and ALL 4 themes)**.

### 12.3 Visual Screenshot QA (Mandatory Human-Eye Inspection)
Load rich demo data (`scripts/demo-prepare.sh`), start local production server on `http://localhost:3100`, capture & inspect rendered screenshots (via `read_file` on PNGs) of:
1. `/login` in Dark (Lagoon Aurora) AND Light (Paper Aurora) — verify official full logo, exact Aurora gradient, `← Back to wumihealth.com`, operational copy (zero marketing fluff), Demo Accounts drawer, and NO 4-theme picker.
2. `/login/mfa` — verify live Demo Authenticator rotating 6-digit code + countdown ring + 1-click Fill & Verify + Account Switch button.
3. `/dashboard` in all 4 themes (`dark`, `light`, `sky`, `navy`) — verify multi-chart analytics, tooltips, timeframe switcher, sidebar `Analytics` active link, and official Wumi W mark in sidebar.
4. `/patient` & `/patient/card` — verify Patient Health Insights charts, QR Health Card, and Consent Manager.
5. `/patients/[id]`, `/lab`, `/pharmacy`, `/rails?view=batches`, and `wumi_global_deck_v5.pdf` updated slides.

### 12.4 Live Production Deployments, Domain Verification & GitHub CI Green Gate
1. **Website (`wumi-health-launchpad`):**
   - Deploy to Vercel production (`wumihealth.com`), verify `https://wumihealth.com` returns `200`, `"Clinic sign-in"` points to `https://app.wumihealth.com/login?theme=...` (zero `.vercel.app` links!), and re-seal `wumi-hive/config/website-freeze.sha256`.
2. **Webapp (`wumi-platform/apps/hospital-web`):**
   - Deploy to Vercel production: `vercel deploy --prod --yes --archive=tgz --scope mcorpltc < /dev/null`
   - Verify `https://app.wumihealth.com/login` (or report exact pending GoDaddy CNAME record if DNS awaits founder's GoDaddy console click, while verifying the attached Vercel domain & production deployment `READY` state).
   - Confirm hosted Supabase migrations status (`gqztkqgqqcboykoimwqv`) and surface exact one-liner if interactive `supabase login` is still needed for `db push`.
3. **Git Commit, Push & Green GitHub Actions CI:**
   - Commit & push clean commits to `main` on `Ayazx/WUMI-V1.01`, `Ayazx/WUMI-Platform`, and `Ayazx/wumi-health-launchpad`.
   - Wait for and verify **100% green GitHub Actions CI** (`analyze · test`, `migrations · pgTAP`, `secret scan`, `lint · typecheck · build`, `e2e`) on `Ayazx/WUMI-V1.01` and `Ayazx/WUMI-Platform` via `gh run list`.
4. **Leave Demo Environment Ready & Sync Memory:**
   - Leave local `:64322` loaded with rich 14-day demo data (`scripts/demo-prepare.sh`) and local production server running cleanly on `http://localhost:3100`.
   - Update `/Users/mac/Founder-OS/WUMI/SESSION_STATE.md`, append to `/Users/mac/Founder-OS/WUMI/LOGS.md`, and update `/Users/mac/Founder-OS/WUMI/MEMORY.md` with exact commit hashes, test counts, live URLs, and permanent governance doc path.

---

## APPENDIX A: EXACT WEBGL2 `FRAG_AURORA` SHADER, CSS FALLBACK & THEME-LOCKED AUTH CONTRACT

### A.1 Verbatim `FRAG_AURORA` Shader Port (Source: `wumi-health-launchpad/public/assets/wumi.js:21-57`)
Port this exact shader into `/Users/mac/Founder-OS/WUMI/wumi-platform/apps/hospital-web/src/components/brand/aurora-backdrop.tsx` so the split login/MFA/forgot-password panel is **100% visually identical** to the hero field on `https://wumihealth.com` in both Dark (`uLight = 0.0`) and Light (`uLight = 1.0`) modes:

```glsl
// Vertex shader (full-screen triangle, 3 vertices, zero index buffer overhead)
#version 300 es
in vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}

// Fragment shader (exact Living Ledger Aurora field)
#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uSwell;
uniform vec2 uPointer;
uniform float uLight;
out vec4 fragColor;

float hash21(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int k = 0; k < 5; k++) {
    v += a * vnoise(p);
    p = p * 2.03 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  float asp = uRes.x / max(uRes.y, 1.0);
  vec2 p = vec2(gl_FragCoord.x / uRes.x, 1.0 - gl_FragCoord.y / uRes.y);
  p.x *= asp;
  float t = uTime * 0.035 + 5.2;
  vec2 w = vec2(fbm(p * 1.35 + t), fbm(p * 1.35 + vec2(5.2, 1.3) - t));
  float f = fbm(p * 2.1 + w * 1.5 + t * 0.4);
  float d = distance(p, vec2(uPointer.x * asp, 1.0 - uPointer.y));
  float breathe = exp(-d * 1.8) * 0.10;

  vec3 base = mix(vec3(0.043, 0.051, 0.055), vec3(0.949, 0.957, 0.941), uLight);
  vec3 lagoon = mix(vec3(0.035, 0.094, 0.106), vec3(0.784, 0.882, 0.867), uLight);
  vec3 tide = vec3(0.0, 0.808, 0.788);

  vec3 col = mix(base, lagoon, smoothstep(0.22, 0.85, f));
  float washAmt = smoothstep(0.60, 0.98, f) * (0.38 + uSwell * 0.62 + breathe);
  vec3 wash = mix(tide * 0.30 + lagoon, tide * 0.42 + vec3(0.575, 0.668, 0.652), uLight);
  col = mix(col, wash, clamp(washAmt, 0.0, 0.92));

  // Permanent color floor — never opens on flat black or plain white
  col = mix(col, mix(tide * 0.16 + lagoon, tide * 0.20 + vec3(0.72, 0.80, 0.78), uLight), 0.30);

  float vig = smoothstep(1.25, 0.35, length(vec2(gl_FragCoord.x / uRes.x, gl_FragCoord.y / uRes.y) - vec2(0.5, 0.55)));
  col *= mix(mix(0.6, 1.0, vig), mix(0.94, 1.0, vig), uLight);
  fragColor = vec4(col, 1.0);
}
```

### A.2 CSS Aurora Fallback & Guilloche Overlay Tokens (`src/app/globals.css`)
Define these tokens inside `src/app/globals.css` (zero hex literals in TSX!):
```css
:root {
  --auth-aurora-fallback: radial-gradient(120% 90% at 35% 15%, rgba(0, 206, 201, 0.22) 0%, #0d2226 42%, #0b0d0e 100%);
  --auth-guilloche: repeating-linear-gradient(135deg, transparent 0 6px, rgba(255, 255, 255, 0.055) 6px 7px);
  --brand-mark-w: #3db597;
  --brand-mark-dot: #e8f4f6;
}

[data-theme="light"] {
  --auth-aurora-fallback: radial-gradient(120% 90% at 35% 15%, rgba(0, 206, 201, 0.18) 0%, #d9e9dd 46%, #f1f4ef 100%);
  --auth-guilloche: repeating-linear-gradient(135deg, transparent 0 6px, rgba(13, 20, 16, 0.055) 6px 7px);
  --brand-mark-w: #3db597;
  --brand-mark-dot: #073651;
}

[data-theme="sky"] {
  --brand-mark-w: #3db597;
  --brand-mark-dot: #073651;
}

[data-theme="navy"] {
  --brand-mark-w: #3db597;
  --brand-mark-dot: #e6eff4;
}
```

### A.3 Pre-Hydration Theme Boot Script Contract (`src/app/layout.tsx`)
Implement deterministic zero-FOUC theme resolution:
1. Parse `pathname = location.pathname`.
2. `isPublicAuth = /^\/(login|register|unavailable)(\/|$)/.test(pathname)`.
3. Helper `readCookie(name)` parsing `document.cookie`.
4. Helper `writeSiteThemeCookie(val)` setting `wumi_site_theme=${val}; Path=/; Max-Age=31536000; SameSite=Lax` (+ `; Domain=.wumihealth.com; Secure` when `location.hostname.endsWith('wumihealth.com')`).
5. Read URL param `qp = new URLSearchParams(location.search).get('theme')`.
6. If `qp === 'light' || qp === 'dark'`: persist via `writeSiteThemeCookie(qp)`.
7. If `isPublicAuth`:
   - `const siteTheme = (qp === 'light' || qp === 'dark') ? qp : (readCookie('wumi_site_theme') === 'light' ? 'light' : 'dark');`
   - `document.documentElement.dataset.theme = siteTheme;`
   - NEVER set `sky` or `navy` on public auth routes!
8. Else (authenticated workstation / patient shell):
   - `const saved = localStorage.getItem('wumi-theme');`
   - `const valid = saved === 'light' || saved === 'sky' || saved === 'navy' || saved === 'dark';`
   - `const fallback = readCookie('wumi_site_theme') === 'light' ? 'light' : 'dark';`
   - `document.documentElement.dataset.theme = valid ? saved : fallback;`

---

## APPENDIX B: OFFICIAL WUMI BRAND COMPONENT & ASSET SPECIFICATION

### B.1 Clean Normalized Official Wumi W Mark (`src/components/brand/wumi-logo.tsx`)
Use the exact 3 vector paths from `/Users/mac/.gemini/antigravity-cli/brain/2a6e6fa5-3651-4244-a4fb-a6a771881f8c/.user_uploaded/uploaded_media_1_1796115493001.svg` (`viewBox="0 0 8972.53 8972.53"`), binding fills strictly to CSS tokens (`fill="var(--brand-mark-w)"` and `fill="var(--brand-mark-dot)"` — zero raw hex in TSX!):
- **Path 1 (Top-Right Dot):** `fill="var(--brand-mark-dot)"` — circle at `(8084.74, 1597.57)` radius `741.31`
- **Path 2 (Upper Protective Arc):** `fill="var(--brand-mark-w)"`
- **Path 3 (Calligraphic W Emblem):** `fill="var(--brand-mark-w)"`

### B.2 `<WumiLogo />` API Contract
```tsx
export type WumiLogoProps = {
  /** 'full' ONLY for primary headers, footers, auth top bar, and print letterheads. 'mark' everywhere else. */
  variant: "full" | "mark";
  size?: "xs" | "sm" | "md" | "lg";
  /** Optional monochrome override for thermal/A4 print or single-ink badges */
  monochrome?: boolean;
  className?: string;
};
```
- When `variant === "full"`:
  - Renders the official crisp Wumi full lockup (matching `wumi-health-launchpad/public/assets/logo-header.png` — exact proportions, crisp SVG/high-DPI `<img>` with `alt="Wumi Health"`, automatic light/dark treatment matching website header!).
- When `variant === "mark"`:
  - Renders ONLY the official 3-path Wumi W mark SVG (`role="img"` / `aria-hidden` when paired with visible `"Wumi"` label).
- **Size Mapping:**
  - `xs`: `20px` mark / `22px` full height (compact badges, breadcrumbs)
  - `sm`: `24px` mark / `26px` full height (sidebar header, mobile nav bar)
  - `md`: `28px` mark / `30px` full height (auth header, card header)
  - `lg`: `36px` mark / `38px` full height (splash, print letterhead)

### B.3 Flutter `WumiLogo` API Contract (`wumi-health/lib/core/widgets/wumi_logo.dart`)
- `const WumiLogo.mark({super.key, this.size = 28})` → renders `assets/brand/wumi_mark.svg` (or `CustomPainter` with exact normalized paths tinted by `WumiColors.brandMarkW` & `WumiColors.brandMarkDot`).
- `const WumiLogo.full({super.key, this.height = 30})` → renders `assets/brand/wumi_logo_full.png` with theme-aware `ColorFilter` (`Colors.white` on dark surfaces, `Colors.black` on light surfaces — identical to `wumihealth.com`!).

---

## APPENDIX C: EXACT SQL CONTRACT FOR `20261202000215_role_and_patient_analytics.sql`

### C.1 `public.api_get_role_analytics(p_organization_id uuid, p_role_view text DEFAULT 'clinic', p_days integer DEFAULT 14) RETURNS jsonb`
- **Security & Gates:**
  - `LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = ''`
  - `PERFORM authz.rate_limit('clinical_read', 600, 3600);` (directly in function body!)
  - `REVOKE ALL ... FROM PUBLIC, anon; GRANT EXECUTE ... TO authenticated;`
  - Check `v_uid := (SELECT auth.uid())` (`not_authenticated`), `authz.is_active(v_uid)` (`not_authorized`), `p_organization_id IS NOT NULL`, `authz.has_facility_access(p_organization_id)` (`not_authorized`).
  - Validate `p_role_view IN ('clinic', 'doctor', 'lab', 'pharmacy', 'front_desk')` else raise `'invalid_argument'`.
  - Permission check per `p_role_view`:
    - `clinic`: `has_permission('billing.manage', p_organization_id)` OR `has_permission('staff.manage', p_organization_id)` OR `has_permission('encounter.write', p_organization_id)`
    - `doctor`: `has_permission('encounter.write', p_organization_id)` OR `has_permission('staff.manage', p_organization_id)`
    - `lab`: `has_permission('diagnostic_report.write', p_organization_id)` OR `has_permission('staff.manage', p_organization_id)` OR `has_permission('encounter.write', p_organization_id)`
    - `pharmacy`: `has_permission('medication_dispense.write', p_organization_id)` OR `has_permission('staff.manage', p_organization_id)`
    - `front_desk`: `has_permission('appointment.manage', p_organization_id)` OR `has_permission('patient.register', p_organization_id)` OR `has_permission('staff.manage', p_organization_id)`
  - Clamp `v_days := LEAST(GREATEST(COALESCE(p_days, 14), 7), 90)`.
  - Compute facility wall-clock date window using `authz.facility_zone(p_organization_id)` (default `'Asia/Karachi'`).
- **Exact JSONB Return Shapes (zero PHI / zero patient names!):**
  - Common envelope:
    ```json
    {
      "organization_id": "...",
      "role_view": "clinic|doctor|lab|pharmacy|front_desk",
      "window_days": 14,
      "timezone": "Asia/Karachi",
      "kpis": [ { "key": "...", "label": "...", "value": 0, "unit": "PKR|%|count|min", "delta_pct": null } ],
      "daily_series": [ { "date": "2026-12-01", "primary": 4, "secondary": 3, "revenue": 10500 } ],
      "breakdowns": {
        "payment_methods": [ { "label": "bank_transfer", "count": 4, "amount": 42000 } ],
        "top_diagnoses": [ { "code": "I10", "display": "Essential hypertension", "count": 9 } ],
        "lab_priorities": [ { "priority": "stat", "total": 2, "within_sla": 2, "avg_tat_minutes": 32 } ],
        "pharmacy_safety": { "clean_dispenses": 40, "major_overrides": 2, "contraindicated_blocks": 1, "active_holds": 1 },
        "hourly_queue": [ { "hour": 9, "count": 6 } ],
        "settlement_summary": { "settled": 20500, "reconciled": 11000, "unbatched_accrued": 113500, "rails_take_total": 3625, "take_rate": 0.025 }
      },
      "governance": {
        "active_consents": 9,
        "audited_reads": 27,
        "break_glass_total": 2,
        "break_glass_unreviewed": 1,
        "open_incidents": 0,
        "write_frozen": false
      }
    }
    ```

### C.2 `public.api_get_patient_health_analytics(p_patient_id uuid DEFAULT NULL, p_days integer DEFAULT 90) RETURNS jsonb`
- **Security & Gates:**
  - `LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = ''`
  - `PERFORM authz.rate_limit('clinical_read', 600, 3600);`
  - Resolve `v_target_patient`: if `p_patient_id IS NULL`, find `SELECT id FROM public.patients WHERE user_id = v_uid AND merged_into IS NULL LIMIT 1`; else `public.patient_root(p_patient_id)`.
  - Gate access via `authz.is_patient_self(v_root) OR authz.is_patient_proxy(v_root) OR authz.has_patient_access(v_root, NULL)` — fail-closed `'not_authorized'`.
  - If `NOT authz.is_patient_self(v_root)`: execute AUDIT-02 single `'READ'` row + `wumi.bypass_audit_lock` bracket (with exception-safe reset) AND exclude `authz.is_provider_hidden(...)` rows!
  - Exclude `status = 'entered-in-error'` rows everywhere.
- **Exact JSONB Return Shape:**
  ```json
  {
    "patient_id": "...",
    "window_days": 90,
    "summary": {
      "encounters_count": 5,
      "active_medications_count": 3,
      "released_lab_reports_count": 4,
      "upcoming_appointments_count": 1,
      "active_consents_count": 2,
      "audited_reads_30d": 6
    },
    "vitals": {
      "systolic_bp": { "unit": "mmHg", "latest": 124, "previous": 129, "delta": -5, "ref_low": 90, "ref_high": 120, "points": [ { "ts": "...", "value": 144 } ] },
      "diastolic_bp": { "unit": "mmHg", "latest": 79, "previous": 82, "delta": -3, "ref_low": 60, "ref_high": 80, "points": [] },
      "heart_rate": { "unit": "beats/min", "latest": 72, "previous": 76, "delta": -4, "ref_low": 60, "ref_high": 100, "points": [] },
      "spo2": { "unit": "%", "latest": 99, "previous": 98, "delta": 1, "ref_low": 95, "ref_high": 100, "points": [] },
      "temperature": { "unit": "°C", "latest": 36.7, "previous": 36.8, "delta": -0.1, "ref_low": 36.1, "ref_high": 37.2, "points": [] },
      "weight": { "unit": "kg", "latest": 80.2, "previous": 80.5, "delta": -0.3, "ref_low": null, "ref_high": null, "points": [] }
    },
    "lab_trends": [
      { "code": "4548-4", "display": "Hemoglobin A1c", "unit": "%", "ref_low": 4.0, "ref_high": 5.6, "points": [ { "ts": "...", "value": 6.7, "interpretation": "H" } ] }
    ],
    "privacy_pulse": {
      "posture": "private",
      "active_facility_grants": 1,
      "active_provider_grants": 0,
      "pending_requests": 0,
      "break_glass_events_90d": 0
    }
  }
  ```

### C.3 `public.api_get_platform_analytics(p_days integer DEFAULT 30) RETURNS jsonb`
- Strictly gated to `super_admin` (`authz.is_active(v_uid)` AND `authz.has_permission('platform.manage', NULL)` or active `super_admin` membership — verify exact permission name in `20261130000207_organizations_and_staff_invites.sql`!).
- Returns aggregate zero-PHI network metrics: `organizations` (`verified`, `pending`, `rejected`), `facilities_by_type`, `network_daily_activity`, `rails_gmv_total`, `rails_fee_total`, `total_settlement_batches`, `open_incidents`, `unreviewed_break_glass`.

---

## APPENDIX D: COMPLETE 25-MODULE FLUTTER MOBILE APP FORENSIC AUDIT CHECKLIST (`wumi-health/lib/`)

Audit EVERY SINGLE module inside `/Users/mac/Founder-OS/WUMI/wumi-health/lib/features/` and record PASS / FIXED status for each:

1. **`auth/`** — Official `WumiLogo.full` header, Aurora backdrop matching website Dark/Light, clean operational sign-in/MFA copy (zero marketing fluff), Show/Hide password toggle on EVERY password input, Forgot/Reset Password end-to-end polish, `kDebugMode`-only demo quick-fill + TOTP helper, zero hardcoded hex colors.
2. **`shell/`** — Official `WumiLogo.mark` in AppBar/Drawer/BottomNav, crisp `Geist` typography, active-tab indicator with `WumiMotion.outExpo`, role switcher when multi-facility, offline sync badge.
3. **`home/`** — Every role home (`Patient`, `Doctor`, `Nurse`, `Lab`, `Pharmacist`, `Clinic Admin`, `Super Admin`) renders live interactive KPI + trend charts from `api_get_role_analytics` / `api_get_patient_health_analytics` / `api_get_platform_analytics` (no dead static placeholder cards!).
4. **`patient/`** — Patient dashboard with vitals sparklines, active meds, upcoming appointments, consent pulse, and zero overflow on `360x640` screens.
5. **`trends/`** — Interactive multi-series vitals & lab biomarker trend charts (`BP`, `HR`, `SpO₂`, `Temp`, `Weight`, `HbA1c`, `Glucose`) with normal range bands and tap-to-inspect tooltip.
6. **`timeline/`** — Wired to `api_get_patient_longitudinal_timeline` (`0214`) with category filter pills (`All / Encounters / Vitals / Labs / Rx / Consent`), critical lab badges, and smooth list reveal animation.
7. **`health_card/`** — Official `WumiLogo.mark` crest, high-contrast QR card (always pure black modules on pure white quiet zone regardless of dark/light/sky/navy theme!), copyable `app_id`, masked CNIC reveal.
8. **`consent/`** — Wired to `0209` (`api_grant_scoped_consent` with `read_only` / `read_write` toggle, `api_update_consent_scope`, `api_revoke_all_consents` with confirmation dialog, stamped `revoked_at` history).
9. **`access_history/`** — Immutable audit ledger of who viewed record, highlighting break-glass accesses distinctly.
10. **`vault/`** — Privacy Vault PIN entry, lock/unlock state, per-item hide/reveal feedback, zero PIN logging.
11. **`medical_info/`** — Patient-asserted allergies, conditions, medications CRUD (`api_add/update/delete_my_asserted_fact`), clean empty states.
12. **`reports/`** — Diagnostic reports list + detail with critical/abnormal chips, reference ranges, attachments preview, share/print.
13. **`appointments/`** — Patient booking + clinician schedule view + slot conflict alternatives + reminder preferences.
14. **`profile/`** — Identity capture, profile edit, emergency contact update, claim-code redemption (`claimRedeem`).
15. **`doctor/`** — Doctor practice analytics dashboard, worklist, critical result alerts banner with 1-tap `api_acknowledge_critical_result` (`0211`).
16. **`clinician/`** — Patient lookup/QR scan, patient registration with duplicate warning (`api_find_possible_patient_duplicates`), encounter SOAP documentation, vitals/ICD-10/orders/Rx, sign & addenda, break-glass dialog updated for `0210` `reason_code` + step-up auth, Provider Badge QR screen.
17. **`nurse/`** — Front desk queue, arrivals, triage vitals recording, walk-in registration, `front_desk` analytics.
18. **`lab/`** — Lab inbox with SLA TAT badges (`0211`), critical escalation alerts, provisional/final result entry with step-up password, hold/reject, `lab` analytics dashboard.
19. **`pharmacist/`** — Pharmacy inbox, fail-closed safety check, `0212` `api_place_medication_safety_hold` & `api_override_medication_safety_hold` (coded reason + ≥20-char text + step-up password), dispense/hold/decline, `pharmacy` analytics dashboard.
20. **`admin/`** — Clinic Admin executive analytics, billing/invoices/payments/receipts, Wumi Rails & `0213` Settlement Batches (`api_list/create/verify/settle_settlement_batches`), Staff invites & step-up overrides, `0210` Break-Glass Review Queue (`api_list_break_glass_events` + `api_review_break_glass`), facility freeze & incidents, duplicate merge.
21. **`super_admin/`** — Platform analytics (`api_get_platform_analytics`), pending organization verification queue (`api_list/review_organization_applications`).
22. **`offline/`** — Outbox status, conflict refusal visibility, dead-letter queue UI, never silently overwrites clinical data.
23. **`settings/`** — 4-Theme selector (`Lagoon Ink`, `Clinic Paper`, `Sky Clinical`, `Teal · Navy · Gold`), security/sessions, notification preferences, official app version info.
24. **`reference_data/`** — Terminology / LOINC / ICD-10 / formulary lookup integrity.
25. **`debug/`** — Strictly compiled/guarded behind `kDebugMode`; zero leakage into release builds.

---

## APPENDIX E: ROUTE-BY-ROUTE PATIENT WEB PORTAL BLUEPRINT (`wumi-platform/apps/hospital-web/src/app/(patient)/`)

Build every route below using Server Components + Server Actions + our semantic 4-theme UI Kit + `<WumiLogo variant="mark" />` sidebar shell + full `route-health.spec.ts` WCAG 2.2 AA coverage:

1. **`/patient` (Patient Home & Health Insights):**
   - Calls `api_get_patient_health_analytics(NULL, days)` + `api_get_my_card()` + pending consent requests.
   - Displays 4 animated KPI cards (`Active Medications`, `Lab Reports`, `Upcoming Visits`, `Active Consents`), interactive `<AreaLineChart />` vitals trends (`BP`, `Heart Rate`, `SpO₂`, `Weight`) with `30D / 90D` toggle, pending consent action banner, and quick actions (`Show QR Health Card`, `Book Appointment`, `Manage Consents`).
2. **`/patient/card` (Digital Health Card):**
   - Calls `api_get_my_card()` + `api_get_my_record()`.
   - Renders a sleek, high-contrast **Wumi Digital Health Card** featuring official `<WumiLogo variant="mark" />`, patient name, copyable `<CopyButton />` App ID (`WMH-...`), crisp pure-SVG QR code encoding `card_token` (always pure black on white quiet zone for reliable hospital scanner reads in ALL 4 themes!), masked CNIC with reveal toggle, blood group/allergies alert strip, and `<PrintButton label="Print wallet card" />`.
3. **`/patient/profile` (Profile, Emergency Contact & Claim Record):**
   - Edit identity (`api_save_patient_identity`), update emergency contact (`api_update_emergency_contact`), and redeem a walk-in clinic claim code (`api_redeem_claim_code`) to merge/claim an offline-registered chart.
4. **`/patient/records` (Longitudinal Medical Timeline & FHIR Export):**
   - Calls `api_get_patient_longitudinal_timeline` (or `api_get_my_timeline`) rendered through `<PatientTimeline />` (`All / Encounters / Vitals / Labs / Rx / Consent` filter pills), `<PrintButton label="Print health summary" />`, and 1-click **Download FHIR R4 Bundle** (`/api/patients/me/export` backed by `api_export_my_record`).
5. **`/patient/reports` (Lab Results & Attachments):**
   - Lists diagnostic reports (`api_get_my_record` / `api_list_my_attachments`) with analyte reference range bars, critical/abnormal badges, lab facility attribution, attachment downloads, and printable A4 report layout.
6. **`/patient/medications` (Prescriptions & Self-Asserted Medical Info):**
   - Tab 1: Clinician-prescribed active & past medications + pharmacy dispense receipts.
   - Tab 2: Patient-asserted allergies, chronic conditions, and over-the-counter medications with full Add / Edit / Retract Server Actions (`api_add_my_asserted_fact`, `api_update_my_asserted_fact`, `api_delete_my_asserted_fact`).
7. **`/patient/appointments` (Appointments & Booking):**
   - Upcoming & past appointments list, 1-click Cancel (`api_cancel_my_appointment`), and clean clinic/doctor/date slot picker to book an appointment (`api_list_bookable_slots` / `api_book_my_appointment`).
8. **`/patient/consents` (Consent Center, Sharing Posture & Privacy Vault):**
   - Top card: Global Record Sharing Posture (`Private — explicit consent required` vs `Open — trusted clinics can view`) wired to `api_set_record_sharing_posture`.
   - Pending Consent Requests queue: Approve with granular scope (`whole` vs `category`: `encounters`/`labs`/`prescriptions`), access level (`read_only` vs `read_write` per `0209`!), and expiry duration (`24h`, `7d`, `30d`, `90d`, `No expiry`), OR Decline.
   - Active Consents table: Update scope/level (`api_update_consent_scope`), Revoke individual (`api_revoke_consent`), and Emergency **"Revoke all consents"** button (`api_revoke_all_consents`) with step-up confirmation.
   - Privacy Vault panel: Set/Unlock/Lock Vault PIN & per-item Hide/Reveal controls (`record_shares`).
9. **`/patient/access-history` ("Who Viewed My Record"):**
   - Immutable audit feed (`api_get_my_access_history`) with clear actor role, facility, timestamp, access basis (`Treatment`, `Consent`, `Emergency Break-Glass`), and prominent alert styling for any break-glass read.
10. **`/patient/billing` (Invoices & Receipts):**
    - Lists patient's facility invoices with status badges (`Issued`, `Partially Paid`, `Paid`) and 1-click printable A4 receipt view.
11. **`/patient/security` (Sessions, Password & 2FA):**
    - Active sessions (`api_list_my_sessions`) with 1-click revoke, change password form, and optional 2FA/TOTP enrollment QR wizard.

---

## APPENDIX F: AUTOMATED CI GUARDRAIL SPEC & 25-POINT ANTI-VIBECODE PRE-SHIP AUDIT CHECKLIST

### F.1 `wumi-platform/apps/hospital-web/scripts/check-brand-and-ui-rules.mjs` (Wired into `npm run lint`)
Write a zero-dependency Node ESM script that scans `src/**` (and optionally `WUMI_LAUNCHPAD_DIR`) and exits non-zero on ANY violation:
1. **No `.vercel.app` URLs** in `src/` or `wumi-health-launchpad/public/*.html` (Rule `B-02`).
2. **No `<title>` inside `<svg>`** anywhere in `src/` (Rule `R-19` — prevents React 19 `#418` hydration crashes forever!).
3. **No legacy hand-coded polyline W logo** (`M3 7l3.5 10L12 9` or `M6.5 9.25L9.2 15.25`) anywhere in `src/` (Rule `B-01`).
4. **No `ThemeToggle` imported or rendered** inside `src/app/login/**` or `src/app/register/**` (Rule `B-03` — auth screens strictly inherit website Dark/Light theme!).
5. **No banned marketing boilerplate strings** (`"AAL2 session elevation"`, `"AAL2 Enforcement"`, `"Clinical Infrastructure"`) inside `src/app/login/**` (Rule `B-03`).
6. **Self-test mode** (planted violation check in CI, matching `check-tokens.mjs` and `check-phi-logs.mjs`!) proving the gate fails closed when a violation is injected.

### F.2 `wumi-health/scripts/check_ui_rules.sh` (Wired into `wumi-health/.github/workflows/ci.yml`)
1. Zero `Color(0x` raw hex literals in `lib/features/` (all colors must flow from `Theme.of(context)` / `WumiColors`).
2. Zero `.vercel.app` URLs in `lib/`.
3. Zero `print(` calls in `lib/` (prevent PHI console leakage).
4. Verify official brand assets exist in `assets/brand/` and are declared in `pubspec.yaml`.

### F.3 Mandatory 25-Point Anti-Vibecode Pre-Ship Audit Checklist (Sign Off Every Item!)
- [ ] **01.** Zero `.vercel.app` links anywhere on `wumihealth.com`, `app.wumihealth.com`, Flutter app, or `wumi_global_deck_v5`.
- [ ] **02.** `https://wumihealth.com` and `https://app.wumihealth.com` both live under `wumihealth.com` with valid TLS (or exact GoDaddy CNAME surfaced if DNS awaits founder click).
- [ ] **03.** Clicking `"Sign in"` on `wumihealth.com` in Dark mode opens `app.wumihealth.com/login` in Dark Aurora; clicking in Light mode opens in Light Aurora — zero FOUC, zero 4-theme picker on login/MFA!
- [ ] **04.** Left side of `/login`, `/login/mfa`, `/login/forgot-password`, `/login/reset-password` renders the EXACT working `FRAG_AURORA` WebGL2 hero gradient (+ CSS fallback & `prefers-reduced-motion` static frame).
- [ ] **05.** Official full Wumi logo appears ONLY in primary headers, footers, auth top bar, and print letterheads; official uploaded Wumi W mark (`#3db597` + dot) appears everywhere else — ZERO fake geometric polyline `W`s remain.
- [ ] **06.** Browser favicons (`favicon.ico`, `apple-touch-icon.png`) and Flutter launcher/splash icons use the official Wumi W mark.
- [ ] **07.** Typography is unified (`Geist` + `Geist Mono` + `tabular-nums`) across Website, Webapp, and Flutter Mobile App.
- [ ] **08.** `/login` & `/login/mfa` contain calm, purposeful operational sign-in help — ZERO marketing pitch fluff.
- [ ] **09.** `/login` has working `"Forgot password?"` → `/login/forgot-password` → `/login/reset-password`, `"← Back to wumihealth.com"`, Show/Hide password + Caps Lock badge, and Demo Accounts drawer (including Patient!).
- [ ] **10.** `/login/mfa` has `"Use a different account"` sign-out AND (when `WUMI_DEMO_MODE=true` + `@wumihealth.dev`) live rotating **Demo Authenticator** 6-digit TOTP with 30s countdown ring + 1-click **Fill & Verify** — NEVER exposed for real accounts!
- [ ] **11.** `Analytics` (`/dashboard`) is a top-level sidebar destination visible immediately after login (never hidden!).
- [ ] **12.** Every role (`Clinic Admin`, `Doctor`, `Lab Tech`, `Pharmacist`, `Nurse`, `Super Admin`, AND `Patient`) has dynamic, interactive, DB-backed charts (`7D / 14D / 30D` + hover/focus tooltips) on BOTH Webapp and Flutter Mobile App!
- [ ] **13.** `patient@wumihealth.dev` logs seamlessly into the complete Patient Web Portal (`/patient/*`) with Health Insights charts, QR Health Card, Profile/Emergency/Claim, Longitudinal Timeline, Reports, Medications/Allergies, Appointments, Granular Consent & Vault Manager, Access History, Billing, and Security!
- [ ] **14.** 100% Webapp ↔ Flutter Mobile App feature parity verified across all rows of §6.2 (including migrations `0209`–`0214` and `0215`!).
- [ ] **15.** All animations across Website, Clinic OS, and Flutter obey `outExpo (0.22,1,0.36,1)`, 60fps GPU-only properties, `prefers-reduced-motion`, and feel Apple/Linear-grade (zero cartoon bounce or bloat).
- [ ] **16.** `wumi_global_deck_v5.html` & `wumi_global_deck_v5.pdf` updated with official logo hierarchy, `wumihealth.com` / `app.wumihealth.com` URLs, and crisp 2x Retina live screenshots (exact page count verified & visually inspected).
- [ ] **17.** `wumi-health`: `scripts/demo-reset.sh && npx supabase test db` → **100% PASS** (111+ files, 1,850+ assertions, all security/rate-limit/tenant/audit gates green).
- [ ] **18.** `wumi-health`: `scripts/demo-prepare.sh` run twice → **100% idempotent PASS**.
- [ ] **19.** `wumi-health`: `flutter analyze` (0 issues) + `flutter test` (100% pass) + `scripts/check_ui_rules.sh` (0 violations).
- [ ] **20.** `hospital-web`: `npm run lint` (0 errors, 0 warnings, tokens + PHI logs + brand/UI rules clean) + `npm run test:unit` (100% pass).
- [ ] **21.** `hospital-web`: `npx next build --webpack` (0 TS/build errors) + `node scripts/client-bundles.mjs` (0 chunks `> 250,000` raw bytes).
- [ ] **22.** `hospital-web`: Full Playwright + `axe-core` WCAG 2.2 AA suite across ALL routes & ALL 4 themes → **100% PASS** (0 failures, 0 console errors, 0 React `#418` hydration errors).
- [ ] **23.** Visual screenshot inspection completed on `/login` (dark & light Aurora), `/login/mfa` (Demo TOTP), `/dashboard` (4 themes), `/patient` + `/patient/card`, `/patients/[id]`, `/rails?view=batches`, and `wumi_global_deck_v5.pdf`.
- [ ] **24.** Permanent governance rulebook (`07-UI-UX-BRAND-MOTION-AND-PARITY-RULES.md`) + CI scripts committed and linked in `AGENTS.md` & `MEMORY.md`, and `website-freeze.sha256` cleanly re-sealed after authorized `wumi-health-launchpad` release.
- [ ] **25.** All repos pushed to `main` with **100% green GitHub Actions CI**, Vercel production live on `wumihealth.com` & `app.wumihealth.com`, local demo server ready on `:3100` with rich 14-day data, and `SESSION_STATE.md` + `LOGS.md` updated with exact commits and test counts.
