# WUMI HEALTH OS — GREATEST DEMO EVER: 4-THEME ENGINE & MICRO-UX POLISH PROMPT

**Mission:** Elevate `wumi-platform/apps/hospital-web` to unmistakable, Series-B-caliber clinical product polish before demo day by shipping all **4 official Wumi Themes** (from `wumihealth.com` / `DESIGN-SYSTEM-AND-UX.md`) plus every high-craft micro-UX detail that founders, doctors, and investors immediately feel on stage.

## Hard Guardrails (Non-Negotiable)
1. **NEVER modify `/Users/mac/Founder-OS/WUMI/wumi-health-launchpad/`** (strictly read-only, frozen via `wumi-hive/config/website-freeze.sha256`).
2. **NEVER touch `:64330` (`wumi-hive-registry`).**
3. **Design Token & PHI Hygiene:** Zero raw hex colors or Tailwind palette literals outside `src/app/globals.css` (`node scripts/check-tokens.mjs` must pass). Zero PHI/identifiers in logs (`node scripts/check-phi-logs.mjs` must pass).
4. **Zero Regressions:** All 73 existing Playwright + axe WCAG AA tests, 41 unit tests, and 104 pgTAP DB tests must remain 100% green. Keep all existing accessible labels, placeholders (`"000000"`, `"password"`, `"Staff email"`, `"Password"`), and button names intact (`WCAG 2.5.3` label-content-name-mismatch = 0).

---

## Lane 1 — Official 4-Theme Engine (`Lagoon Ink`, `Clinic Paper`, `Sky Clinical`, `Teal · Navy · Gold`)
1. **`src/app/globals.css`:**
   - Preserve default `:root` (**Lagoon Ink** dark) and `[data-theme="light"]` (**Clinic Paper** light).
   - Add `[data-theme="sky"]` (**Sky Clinical** — crisp clinical light theme from `DESIGN-SYSTEM-AND-UX.md` §1.3: `#F2FAFC` canvas, `#FFFFFF` cards, `#E1F6F7` band, `#126E84` primary teal with `#FFFFFF` text, `#12313A` ink, `#5A767C` secondary ink, `#E2EEF0` borders, `#0E8F8C` tide data signal).
   - Add `[data-theme="navy"]` (**Teal · Navy · Gold** — institutional dark hospital theme from `DESIGN-SYSTEM-AND-UX.md` §1.4: `#0A1822` canvas, `#122A3A` cards/band, `#183548` hover, `#2DD4BF` primary teal CTA with `#04302B` ink, `#D9A93A` gold accent signal, `#E6EFF4` ink, `#84979F` secondary ink, `#1E3346` borders).
   - Verify `.bg-accent` text contrast rules and WCAG AA contrast ratios across all 4 themes!
2. **`src/app/layout.tsx`:**
   - Update the zero-FOUC inline theme bootstrap script to accept `"dark" | "light" | "sky" | "navy"` from `localStorage.getItem("wumi-theme")` (defaulting to `"dark"`).
3. **`src/components/theme-toggle.tsx`:**
   - Upgrade from 2-state toggle to a crisp 4-theme selector (popover menu or compact cycling/picker control in sidebar footer) showing:
     - **Lagoon Ink** (`dark`)
     - **Clinic Paper** (`light`)
     - **Sky Clinical** (`sky`)
     - **Teal · Navy** (`navy`)
   - Use semantic token swatch dots (NO raw hex in TSX — use `data-swatch="dark|light|sky|navy"` classes defined in `globals.css`!). Keep clean accessible button label so WCAG 2.5.3 `label-content-name-mismatch` stays 0.
4. **`src/components/command-palette.tsx`:**
   - Add all 4 theme quick-switch entries (`Theme: Lagoon Ink`, `Theme: Clinic Paper`, `Theme: Sky Clinical`, `Theme: Teal · Navy · Gold`) inside the `Cmd+K` Command Palette.

## Lane 2 — "Little Things That Matter": Show Password, Caps Lock, Copy Buttons, Smart MFA & Demo Quick-Fill
1. **`src/components/ui/password-input.tsx`:**
   - Reusable `"use client"` password input with:
     - Crisp `Eye` / `EyeOff` toggle button (`aria-label="Show password"` / `"Hide password"`, `aria-pressed={visible}`)
     - Live **Caps Lock** warning pill (`e.getModifierState("CapsLock")`)
     - Preserves all standard `<input>` props (`id`, `name`, `placeholder`, `required`, `autoComplete`, `className`, `aria-label`, `value`, `onChange`, `form`).
   - Wire `<PasswordInput />` into:
     - `src/app/login/page.tsx`
     - `src/app/(shell)/pharmacy/dispense-form.tsx`
     - `src/app/(shell)/lab/[orderId]/page.tsx`
     - `src/app/(shell)/staff/[userId]/page.tsx`
     - `src/app/(shell)/operations/page.tsx`
     - `src/app/(shell)/sessions/page.tsx`
2. **`src/components/ui/copy-button.tsx`:**
   - Crisp `"use client"` copy button (`Copy` icon → `Check` + `"Copied"` for 1.8s).
   - Wire onto:
     - Patient App ID (`WMH-…`) in `src/app/(shell)/patients/[id]/page.tsx`
     - Invoice number on `src/app/(shell)/billing/[id]/page.tsx`
     - Invite code on `src/app/(shell)/staff/page.tsx`
3. **Smart MFA Input (`src/app/login/mfa/page.tsx` + client helper):**
   - Auto-focus, `inputMode="numeric"`, strips spaces/hyphens on paste, shows live `0/6` → `6/6` digit counter while preserving `placeholder="000000"` and `Verify` button.
4. **Collapsible Demo Quick-Fill Helper on `/login` (`src/components/demo-login-helper.tsx`):**
   - Compact collapsed `<details>` ("Demo accounts") below the login card with 1-click buttons for `Clinic Admin`, `Doctor`, `Nurse`, `Lab Tech`, `Pharmacist`, `Super Admin` that populate the email + password inputs (`Wumi@DevTest2026`) so the founder never mistypes on stage.

## Lane 3 — Loading Skeletons, Dismissible Banners, Keyboard Shortcuts (`?`) & Live Clinical Clock
1. **`src/app/(shell)/loading.tsx`:**
   - Crisp semantic-token route skeleton (header + 4 stat card placeholders + main panel shimmer) so route transitions feel instant and silky.
2. **Dismissible `<Banner />` (`src/components/ui/banner.tsx`):**
   - Add an optional smooth client dismiss button (`×` with `aria-label="Dismiss notice"`) while preserving `role="status"` / `role="alert"` and all existing text/props.
3. **Keyboard Shortcuts Overlay (`src/components/shortcuts-help.tsx`):**
   - Pressing `?` (when not typing in an input/textarea/select) opens a clean Linear-style Keyboard Shortcuts dialog (`⌘K` Quick Jump, `?` Shortcuts, `Esc` Close modal, `↑ / ↓ / ↵` Palette navigation). Also add a subtle `?` icon button in the top utility bar (`shell.tsx`).
4. **Live Facility Clock Pill (`src/components/live-clock.tsx`):**
   - Compact tabular-nums live clock (`HH:MM` + `PKT` / local tz) in the top utility bar of `shell.tsx` (`hidden md:inline-flex`), subtle clinical telemetry feel.

## Lane 4 — Automated E2E & 4-Theme WCAG Verification (`tests/demo-polish.spec.ts`)
- Author `apps/hospital-web/tests/demo-polish.spec.ts`:
  1. Verifies `/login` `<PasswordInput />` Show/Hide toggle switches input `type` between `"password"` and `"text"`.
  2. Verifies switching through all 4 themes (`dark`, `light`, `sky`, `navy`) updates `document.documentElement.dataset.theme`, persists across reload, and passes **axe-core WCAG AA** (`color-contrast` + `label-content-name-mismatch`) on `/dashboard` in **Sky Clinical** and **Teal · Navy · Gold**!
  3. Verifies `?` Keyboard Shortcuts modal opens & closes with `Escape`.
  4. Verifies `CopyButton` on `/patients/[id]` is visible and clickable.

## Final Ship Checklist
1. `npm run lint` (0 errors, tokens + PHI-log clean), `npm run test:unit` (41/41), `npm run build` (`next build --webpack`), `npx playwright test` (all 77+ tests PASS!).
2. Visual screenshot QA of **Sky Clinical** & **Teal · Navy · Gold** on `/dashboard` + `/login` with Show Password & Demo Accounts.
3. Re-run `wumi-health/scripts/demo-prepare.sh` and restart local `:3100` server.
4. Commit & push `wumi-platform` (`main` + `sprint/demo-and-audit-fixes`), redeploy Vercel production (`https://wumi-workstation.vercel.app`), verify `wumi-health-launchpad/` freeze (`FREEZE_ALL_OK`), and update `SESSION_STATE.md` + `LOGS.md`.
