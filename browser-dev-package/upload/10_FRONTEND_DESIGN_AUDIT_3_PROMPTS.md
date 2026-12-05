# FULL FRONTEND, UI/UX, DESIGN SYSTEM & VISUAL ASSETS REVIEW — 3 PARALLEL PROMPTS

> **Goal:** Run a comprehensive, brutal, world-class **Design + UI/UX + Component + ImageGen/VideoGen** review across ALL 3 Wumi Health surfaces (**Marketing Website `wumihealth.com`**, **Webapp `app.wumihealth.com` Clinic OS & Patient Portal**, and **Flutter Mobile App — 31 Modules**) using **Claude**, **ChatGPT**, and **Google AI Pro (Gemini)** in parallel — zero overlap, maximum actionable output!
>
> **PRO TIP (HUGE QUALITY BOOST):** Because you're using them in the browser, you can **drag & drop 4–6 screenshots from `/Users/mac/Founder-OS/WUMI/product-screenshots/`** directly into each chat alongside the `.md` files! Seeing actual rendered pixels makes their visual critique 10× sharper!

---

## REVIEW PROMPT 1 — CLAUDE (Webapp `app.wumihealth.com`: Clinic OS + Patient Portal UI/UX, Clinical Speed, Design Polish & Upgraded React Components)

> **Attach from `browser-dev-package/upload/`:**
> - `00_MASTER_ENGINEERING_RULES.md`
> - `02_WEB_CLINIC_OS_AND_PATIENT_PORTAL_KIT.md`
> - **Recommended screenshots to drop in from `product-screenshots/`:** `01-login-dark-aurora.png`, `04-dashboard-dark-lagoon.png`, `05-dashboard-light-paper.png`, `10-patient-chart-timeline.png`, `17-rx-allergy-cross-reactivity.png`, `19-chronic-care-plans.png`, `20-patient-care-messages.png`, `23-public-certificate-verify.png`

```text
You are a Principal Design Engineer (ex-Linear / Stripe / Apple Health) conducting a ruthless, pixel-level UI/UX and component architecture review of **Wumi Health's Webapp (`https://app.wumihealth.com`)** — covering BOTH **Clinic OS** (Reception, Queue, Worklist, Patient Chart `/patients/[id]`, Lab, Pharmacy, Billing, Wumi Rails, Analytics, `/verify`) AND the **13-route Patient Web Portal** (`/patient/*`) across all 4 semantic themes (`Lagoon Ink` dark, `Clinic Paper` light, `Sky Clinical`, `Teal · Navy · Gold`).

Read the attached `00_MASTER_ENGINEERING_RULES.md`, `02_WEB_CLINIC_OS_AND_PATIENT_PORTAL_KIT.md`, and inspect every attached screenshot carefully.

### What I Need From You (Concrete, Actionable, Zero Fluff)
1. **Brutal Visual & UX Critique (Scored 1–10 per dimension):**
   - Visual hierarchy, typography rhythm (`Geist` + `Geist Mono` + `tabular-nums`), whitespace vs. clinical density, contrast across all 4 themes, card/border fatigue, and cognitive load on `/patients/[id]` (which now houses Timeline, Vitals, Prescribing, Referrals, Care Plans, Immunizations, Messages, Certificates — should it become tabbed/segmented or sticky-rail organized?!).
   - **Clinical Speed Audit:** Exact friction points in the 4 core loops (Reception check-in → Doctor SOAP + Rx → Lab release → Pharmacy dispense) and Patient Portal loops. List exact clicks we can cut.
   - **Mobile (390px) & Tablet (768px) Ergonomics:** Where dense tables, multi-action headers, or stacked cards break down.
2. **Prioritized Upgrade Blueprint (P0 / P1 / P2):**
   - Every item MUST name the exact route/component file, the exact problem seen, the concrete UX fix, and expected user/investor impact.
   - Flag any missing micro-interactions, empty states, optimistic UI, keyboard shortcuts (`Cmd+K`, single-key triage), loading skeletons, or print/A4 stylesheet polish.
3. **Design & Write 3–4 Production-Ready Upgraded Reusable UI Primitives** (strictly obeying Constitution 07: ZERO raw hex/Tailwind palette literals, semantic `var(--*)` tokens only, ZERO `<svg><title>`, `createPortal` for modals, 4-theme WCAG 2.2 AA clean, React 19 / Next.js 16):
   - Output them as complete `=== FILE: wumi-platform/apps/hospital-web/src/components/ui/<name>.tsx ===` ... `=== END FILE ===` blocks so we can drop them straight into the codebase (e.g., an upgraded `ClinicalSectionTabs` / sticky chart navigator to declutter `/patients/[id]`, a `ClinicalSkeleton` / `EmptyState` system, a `MetricKpiCard` with delta sparkline, or an upgraded `ConfirmActionModal`!).
```

---

## REVIEW PROMPT 2 — CHATGPT (Marketing Website `wumihealth.com`, Brand Storytelling, Conversion Funnel, Custom ImageGen Prompts & VideoGen/Motion Shot Lists)

> **Attach from `browser-dev-package/upload/`:**
> - `00_MASTER_ENGINEERING_RULES.md`
> - `04_WEBSITE_AND_BRAND_AUDIT_KIT.md`
> - **Recommended screenshots to drop in from `product-screenshots/`:** `01-login-dark-aurora.png`, `02-login-light-aurora.png`, `04-dashboard-dark-lagoon.png`, `08-patient-insights.png`, `09-patient-health-card.png`, `15-deck-v5-slide8.png`, `23-public-certificate-verify.png`

```text
You are a World-Class Brand Director, Conversion Designer, and Creative Technologist (ex-Vercel / Stripe / A24-grade B2B healthtech) reviewing **Wumi Health's complete visual brand, marketing website (`https://wumihealth.com`), cross-subdomain product handoff (`wumihealth.com` → `app.wumihealth.com`), and visual/motion asset library**.

Read `00_MASTER_ENGINEERING_RULES.md` and `04_WEBSITE_AND_BRAND_AUDIT_KIT.md`, and study every attached screenshot.

### Brand Guardrails (Non-Negotiable)
- Core palette: **Lagoon Ink** (`#0A1D20` dark canvas), **Clinic Paper** (`#F7F7F1` warm editorial light canvas), **Wumi Tide** (`#3DB597` / `#1A7B4D` clinical teal-emerald), **Deep Navy** (`#073651`), **Acid Lime** accent (`#C7F54C` dark-mode surgical highlight ONLY).
- Typography: `Geist` + `Geist Mono`.
- Aesthetic: Precision clinical architecture (Apple Health × Linear × Stripe) — **ZERO generic AI stock photos** (no cheesy smiling doctors holding glowing holograms or neon blue brains!).
- Target audiences: (1) Clinic owners & doctors in Pakistan/MENA (want speed, trust, zero chaos, billing control), (2) Patients (want dignity, privacy vault, zero-PHI QR card, family care), (3) Global Pre-Seed VCs (want undeniable technical moat + institutional polish).

### What I Need From You (4 Concrete Deliverables)
1. **Full Marketing Website (`wumihealth.com`) UI/UX & Conversion Audit:**
   - Page-by-page teardown of `/home`, `/security`, `/about`, `/request-demo`, `/contact` + the `wumihealth.com` → `app.wumihealth.com/login` theme handoff.
   - Exact headline/CTA rewrites, trust architecture improvements (live security proof bar, interactive clinic ROI calculator, 60-second interactive product tour), and visual pacing fixes (P0 / P1 / P2).
2. **Bespoke ImageGen Asset Pack (6–8 Ready-to-Generate Visual Assets):**
   - For each asset, give:
     - **Asset ID & Exact Placement** (e.g., `hero-clinical-ambient.png` on `home.html`, `security-vault-diagram.png` on `security.html`, `patient-qr-editorial.png` on Patient Portal / Deck v5, `empty-state-care-kit.png` inside Web/Flutter)
     - **Aspect Ratio & Light/Dark Variant Needs**
     - **Exact Copy-Paste ImageGen Prompt** (art direction, materials, lighting, camera/editorial isometric or frosted-glass architectural style, exact hex palette anchors, strict negative prompt banning generic stock clichés) — ready to pass directly into Antigravity's `image-generator`!
3. **VideoGen & Remotion 60fps Motion Asset Blueprint (3 Short Clips):**
   - Exact second-by-second shot list, motion choreography (`outExpo`, parallax, cursor/camera beats), captions, and audio direction for:
     1. **15-second Hero Loop Video** (muted autoplay on `wumihealth.com` / social header)
     2. **45-second Investor Product Sizzle** (for data room / LinkedIn / X launch)
     3. **20-second Zero-PHI QR Scan → Instant Triage → Verify Certificate Reel** (mobile-first vertical `9:16` + landscape `16:9`).
4. **Cross-Surface Brand Consistency Scorecard:**
   - Exact places where Website (`wumihealth.com`), Webapp (`app.wumihealth.com`), Flutter Mobile App, and Deck v5 drift visually — and the exact CSS/token rules to lock them into one unmistakable visual universe.
```

---

## REVIEW PROMPT 3 — GOOGLE AI PRO / GEMINI (Flutter Mobile App — All 31 Modules: Native iOS/Android UX, Motion Physics, Thumb-Zone Ergonomics & Upgraded Shared Widgets)

> **Attach from `browser-dev-package/upload/`:**
> - `00_MASTER_ENGINEERING_RULES.md`
> - `03_FLUTTER_MOBILE_ARCHITECTURE_KIT.md`
> - **Drop in REAL Flutter Mobile screenshots from `product-screenshots/mobile/`:** `m01-login-light.png`, `m02-login-dark.png`, `m03-patient-home-top.png`, `m05-patient-home-lower-cards.png`, `m05b-patient-home-wave5-8-cards.png`, `m05c-patient-home-certs-family.png`, `m06-patient-health-card-qr.png`, `m07-patient-records.png`, `m08-patient-consents-vault.png`, `m11-patient-home-360x640-android.png`, `m13-doctor-home-dark.png`, `m16-nurse-home.png`, `m18-lab-home.png`, `m20-pharmacist-home.png`, `m22-clinic-admin-home.png`, `m24-superadmin-home.png`

```text
You are a Staff Flutter / Mobile Product Designer & Engineer (ex-Apple Design Awards / Cash App / One Medical) conducting a deep UI/UX, ergonomics, and component architecture audit of **Wumi Health's Flutter Mobile App (`wumi-health/`, 31 feature modules, Flutter 3.44 / Dart 3.11 / Riverpod 3)** across BOTH **Patient Mobile** (iOS/Android phones down to `360×640` small Android devices common in Pakistan/MENA) AND **Clinician Mobile / Tablet** (ward rounds, reception QR scan, quick SOAP).

Read `00_MASTER_ENGINEERING_RULES.md`, `03_FLUTTER_MOBILE_ARCHITECTURE_KIT.md`, and inspect the attached screenshots for visual brand alignment with `app.wumihealth.com`.

### CRITICAL COPY-SAFETY FORMATTING RULE (WHEN OUTPUTTING DART FILES)
Wrap any Dart code files at the end inside ONE SINGLE outer fenced `text` code block (four backticks ````text at start and ```` at end) with `=== FILE: <path> ===` and `=== END FILE ===` markers (NO inner triple-backtick fences!) so the browser never strips `<Generic>` types!

### What I Need From You (3 Concrete Deliverables)
1. **Brutal Mobile UX & Architecture Audit (31 Modules):**
   - **Patient Home Screen Scroll Fatigue Audit:** `patient_home_screen.dart` now stacks Health Insights, Alerts, Referrals, Care Plans, Immunizations, Messages, Certificates Wallet, and Family Care vertically! Diagnose information overload and design a clean **Bottom Navigation + Hub / Quick-Action Architecture** (e.g., `Home · Records · Care · Family/Card` tabs with thumb-zone FAB/sheets) so a patient reaches their QR Health Card, Messages, or Active Rx in **1 tap**.
   - **Low-End Android (`360×640`) & Offline-First Ergonomics:** Typography scaling, touch targets (`>= 48×48dp`), offline outbox status banner clarity, haptic feedback moments (`HapticFeedback.lightImpact`/`mediumImpact`), skeleton loaders vs. `CircularProgressIndicator`, and RTL readiness (Urdu/Arabic future-proofing via `EdgeInsetsDirectional`).
   - **Web ↔ Mobile Visual Parity Gaps:** Exact spacing, elevation, border radius, pill badges, and `WumiMotion` (`outExpo`) deltas between Flutter and `app.wumihealth.com`.
2. **Prioritized Mobile Polish Backlog (P0 / P1 / P2):**
   - Exact file paths in `wumi-health/lib/...`, exact UX problem, exact implementation fix.
3. **Design & Write 3 Production-Ready Shared Flutter UI Primitives** (strictly Constitution 07: ZERO raw `Color(0x...)` or `Colors.*` palette literals outside `lib/core/theme/`, semantic `WumiColors`/`ColorScheme` tokens only, `EdgeInsetsDirectional`, `WumiAnimatedEntrance`, zero overflow at `360×640`, plus unit/widget tests!):
   - `wumi-health/lib/core/widgets/wumi_section_card.dart` (unified editorial surface card with optional badge, trailing action, empty state & shimmer loading state)
   - `wumi-health/lib/core/widgets/wumi_shimmer_skeleton.dart` (60fps zero-dependency semantic-token loading skeleton replacing raw spinners)
   - `wumi-health/lib/core/widgets/wumi_status_pill.dart` (parity status pill matching Web `<StatusBadge />` across success/warning/danger/info/neutral tones in Dark & Light themes)
   - `wumi-health/test/core/widgets/wumi_core_ui_primitives_test.dart` (Dark + Light `360×640` widget tests for all 3 primitives!)
```
