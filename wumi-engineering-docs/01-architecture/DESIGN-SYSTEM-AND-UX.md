# Unified 4-Theme Design System & Clinical Desk Ergonomics

> **Document Status:** Canonical Architecture Specification (2026-11-29)  
> **Scope:** Orthogonal 4-Theme Unified Design System (`Lagoon Ink`, `Clinic Paper`, `Sky Clinical`, `Teal·Navy·Gold` + `Cyan·Peach` note), single-source DTCG token pipeline (`G-23`), Urdu/Arabic RTL logical CSS (`G-24`, `D-22`), and World-Class Clinical Desk Ergonomics (`Cmd+K`, `<3`-click flows, USB/HID wedge, `G-12` draft recovery, `G-59` inline step-up, `G-04` thermal/A4 print).  
> **Contradictions Resolved:** Unifies the 3-way split between `WEB-FRONTEND-STANDARDS.md` (`WF-03`/`WF-04`), `apps/hospital-web/src/app/globals.css` (ad-hoc dark slate `#020617` — **retired**), and `wumi-health-launchpad` (`Lagoon Ink` / `Clinic Paper`); restores full light/dark parity across web and mobile; fixes `app_typography.dart`'s hardcoded Sky ink drift; and reconciles Card elevation across Treatments A, B, and C.

---

## 1. Orthogonal 4-Theme Architecture (`[data-theme]` × `[data-mode]`)

Wumi's visual system separates **surface context** (`themeVariant`) from **brightness** (`themeMode`: light / dark / system):

- **Marketing Site (`wumihealth.com`):** Defaults to **Theme 1: Lagoon Ink** (dark) and **Theme 2: Clinic Paper** (light).
- **Clinical Workstation (`hospital-web`) & Mobile (`wumi-health`):** Default to **Theme 3: Sky Clinical** (light + dark), with **Theme 4: Teal·Navy·Gold** (light + dark) as the institutional alternate. **Cyan·Peach** is preserved as Mobile Alternate 3.

### 1.1 Theme 1 — Lagoon Ink (Website Dark Default)
| Token | Value | Role & Contrast |
|---|---|---|
| `--canvas` | `#09181b` | Dominant near-black lagoon ink |
| `--band` | `#0c2124` | Section band (muted 7.5:1) |
| `--deep` | `#061114` | Footer / deepest inset |
| `--surface` | `#0f2429` | Cards (text 15.9:1, muted 6.4:1) |
| `--surface2` | `#132c31` | Raised / hover (muted 5.9:1) |
| `--hairline` | `rgba(245,246,250,.10)` | Neutral white-alpha border (never teal-tinted) |
| `--text` | `#f5f6fa` | Body & headings (17.5:1) |
| `--text-muted` | `#93a9ac` | Secondary text (6.2:1 AA) |
| `--color-brand-core` | `#c7ff2e` | **Acid energy** — CTA fill, focus ring, `.hot-word`, `.acid-block` (**≤5% viewport**) |
| `--grad` / `--grad-ink` | `#c7ff2e → #a7e302` / `#041e23` | CTA fill & ink (14.6:1 AA) |
| `--signal-tide` | `#00cec9` | Data / charts **only** (9.6:1) |
| `--signal-info` / `--signal-alert` | `#0984e3` (4.9:1) / `#e1272e` (4.1:1 UI) | System states only |

### 1.2 Theme 2 — Clinic Paper (Website Light & `@media print` Baseline)
| Token | Value | Role & Contrast |
|---|---|---|
| `--canvas` | `#f7f7f1` | Warm paper |
| `--band` | `#F1f8dd` | Editorial band (ink 18.1:1) |
| `--deep` | `#e9f0d8` | Band inset |
| `--surface` | `#ffffff` | Cards — hard white (text 19.8:1) |
| `--surface2` | `#f5f6fa` | Chips / hover (muted 7.8:1) |
| `--hairline` | `rgba(10,10,10,.12)` | Ink borders |
| `--text` | `#0a0a0a` | True ink (18.4:1) |
| `--text-muted` | `#525a54` | Honest ink-gray (6.6:1 AA) |
| `--color-brand-700` | `#1a7b4d` | Deep emerald — accent **text** on light (4.9:1 AA) |
| `--color-brand-core` | `#c7ff2e` (block) | `.acid-block` stats moment only (ink `#0a0a0a`, 16.8:1) — **zero acid text on paper** |
| CTA | `#0a0a0a` fill / `#f7f7f1` text | Solid ink CTA (18.4:1) |

### 1.3 Theme 3 — Sky Clinical (Mobile & Workstation Default)
| Token | Light | Dark | Role |
|---|---|---|---|
| `primary` | `#126E84` | `#46C2D6` | Primary CTAs, active nav, focus |
| `primaryDark` | `#0F5A6E` | `#0B2A33` | Pressed, health-card surface |
| `onPrimary` | `#FFFFFF` | `#04262E` | Text/icon on `primary` |
| `background` | `#F2FAFC` | `#08222A` | Scaffold / page background |
| `surface` | `#FFFFFF` | `#0F313B` | Cards, inputs, nav |
| `textPrimary` | `#12313A` | `#E7F4F7` | Body & headings |
| `textSecondary` | `#5A767C` | `#84A2A9` | Hints, metadata (4.86 / 4.60 AA) |
| `accent` | `#8FE0E0` | `#46C2D6` | Secondary highlight (on-accent `#063C3C`) |
| `accentSoft` | `#E1F6F7` | `#143540` | Chip/tile bg (**on-text = `textPrimary` per `DF-124`**, ≥11.58:1) |
| `border` | `#E2EEF0` | `#1B3B45` | Hairline dividers |

### 1.4 Theme 4 — Teal · Navy · Gold (Mobile & Workstation Institutional Alternate)
| Token | Light | Dark | Role |
|---|---|---|---|
| `chrome` | `#1E3A5F` | `#122A3A` | Institutional navy app bar |
| `primary` | `#0F766E` | `#2DD4BF` | Actions / CTA |
| `onPrimary` | `#FFFFFF` | `#04302B` | Text/icon on `primary` |
| `background` | `#EEF3F5` | `#0A1822` | Scaffold / page background |
| `surface` | `#FFFFFF` | `#122A3A` | Cards, inputs |
| `textPrimary` | `#16252C` | `#E6EFF4` | Body & headings |
| `textSecondary` | `#5D707B` | `#84979F` | Hints, metadata |
| `accent` | `#C8962B` | `#D9A93A` | Gold accent (on-text `#3D2C06`) |
| `accentSoft` | `#F6ECD6` | `#2C2A18` | Soft gold chip bg (**on-text = `textPrimary`**) |
| `border` | `#DDE6EA` | `#1E3346` | Hairline dividers |

> **Mobile Theme 3 Note (`Cyan · Peach`):** Preserved in Flutter `ThemeVariant.cyanPeach` (`primary` `#0E7490`/`#38BED4`, `background` `#F0FAFB`/`#07212A`, `surface` `#FFFFFF`/`#0E2F3A`, `textPrimary` `#11313A`/`#E6F4F6`, `accent` `#F2A98C`/`#F5C4B3`).

---

## 2. Clinical Semantics, Surface Treatments & Brand Rules

1. **Theme-Neutral Clinical Status (`WumiColors`):** Clinical hues never shift across themes and **never** rely on color alone (always color + icon + label, or shape + tap value on trend charts):
   - `labNormal`: `#166534` on `#DCFCE7` (light) / `#4ADE80` (dark) · `check_circle` + "Normal"
   - `labAbnormal`: `#92600A` on `#FEF3C7` (light) / `#FBBF24` (dark) · `warning` + "Out of range"
   - `labCritical`: `#B91C1C` on `#FEE2E2` (light) / `#F87171` (dark) · `error` + "Critical"
   - `pending` / `other`: `#475569` on `#EEF2F4` (light) / `#84A2A9` (dark) · `schedule` / `help`
2. **Typography Ink Fix:** `app_typography.dart` must bind `TextTheme` `bodyColor` and `displayColor` to the active `ThemeVariant`'s `textPrimary` token (fixing the pre-existing `skyTextPrimary` hardcoding).
3. **Three-Treatment Surface Hybrid (No Neumorphism):**
   - **Treatment A (Calm Clinical, `elevation: 0`):** Auth, forms, data entry, admin tables.
   - **Treatment B (Warm Depth, default):** Dashboards, worklists, cards — `1px` hairline rim in dark mode, soft `1–2dp` shadow in light mode.
   - **Treatment C (Glass Sky):** Hero / digital health card / Vault step-up header only — `primary → primaryDark` gradient + light pre-baked frost (no heavy live `backdrop-filter` blur).
4. **Brand Assets & Iconography:** Logo marks live strictly in `assets/brand/` (`wumi-health-primary.png`, `wumi-health-corporate.png`, plus `DF-16` reversed-dark, square monogram, and splash assets). Web/workstation standardizes on **Lucide**; mobile locks one set via `WumiIcons`.
5. **3-Tier Typography & Motion:**
   - **Fonts:** *The Seasons* (marketing serif) + *Satoshi* (marketing/workstation sans) + *Figtree / Noto Sans* (mobile) + *Noto Nastaliq Urdu* (RTL) + *JetBrains Mono* (`tabular-nums` clinical data & paisa).
   - **Motion:** `outExpo` (`cubic-bezier(0.22, 1, 0.36, 1)`), durations `120 / 180 / 320 / 700ms`, `.press` scale `0.98`, collapsing cleanly under `prefers-reduced-motion` / `MediaQuery.disableAnimations`.

---

## 3. Single-Source Token Pipeline (`G-23`)

To eliminate cross-platform hex drift (`G-23`), all tokens originate from a single W3C DTCG source:

```
packages/tokens/*.tokens.json
        │
        ├──▶ Style Dictionary v4 (Dart)  ──▶ lib/core/theme/app_color_tokens.g.dart (WumiColors + WumiDimens)
        ├──▶ Style Dictionary v4 (CSS)   ──▶ apps/hospital-web/src/styles/tokens.css (:root[data-theme][data-mode] + @theme inline)
        └──▶ Contrast Matrix Generator   ──▶ packages/tokens/contrast-matrix.json
                                                    │
                                                    ├──▶ scripts/wcag_audit.py (CI gate)
                                                    └──▶ Flutter text_secondary_contrast_test.dart & clinical_status_tokens_test.dart
```

- **4pt Grid (`WumiDimens`):** `xs=4, sm=8, md=16, lg=24, xl=32, xxl=48`; radii `8 / 12 / 16 / 24` (mobile) and `10 / 14 / 18 / pill` (marketing).
- **Zero Raw Hex:** ESLint / `npm run lint` (`G-75`) and Flutter analyze/tests reject raw hex literals outside generated token files.

---

## 4. Urdu / Arabic RTL & Logical CSS (`G-24`, `D-22`)

1. **Document Direction:** `<html lang={locale} dir={isRtl ? 'rtl' : 'ltr'}>` mirrored on mobile by `EdgeInsetsDirectional` and `AlignmentDirectional`.
2. **Logical Utilities Only:** Tailwind logical utilities (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `rounded-s-*`) are enforced by lint; physical `ml-*`, `mr-*`, `pl-*`, `pr-*`, `left-*`, `right-*` are banned.
3. **Nastaliq & Bidi Isolation:**
   - `[dir='rtl']` switches body/headings to `'Noto Nastaliq Urdu', 'Noto Sans Arabic', sans-serif` with `line-height: 2.05` for Nastaliq ascender/descender clearance.
   - `JetBrains Mono` clinical values (CNICs, phone numbers, lab units, `Rs.` amounts) force `dir="ltr"` and `unicode-bidi: isolate` so numbers never reverse in RTL sentences.

---

## 5. World-Class Clinical Desk Ergonomics (`hospital-web`)

Designed for clinicians seeing 40+ patients/day with zero wasted clicks or lost keystrokes:

### 5.1 `Cmd+K` Command Palette & `<3`-Click Clinical Flows (`WF-05`, `G-02`)
- **`Cmd+K` / `Ctrl+K` Palette (`CommandPaletteProvider`):**
  1. **Patient Jump:** Blind-indexed CNIC/MRN/phone prefix search via `api_search_patients` (zero raw PHI in client logs).
  2. **Route Jump:** `/worklist`, `/encounters`, `/lab`, `/pharmacy`, `/billing`, `/rails`, `/outbox`.
  3. **Direct Clinical Verbs:** `E` (New Encounter), `L` (Order Lab), `R` (Prescribe Rx), `D` (Dispense), `P` (Record Payment) when focus is outside text inputs.
- **Multi-Patient Workspace Tabs:** Up to **6 pinned patient tabs** (`Ctrl+1..6` switch, `Ctrl+W` close), deterministically cleared on facility switch (`ADR-0016`).
- **Shared `WF-05` `DataTable`:** Sticky header, `j`/`k`/`Enter` row navigation, `tabular-nums` right-aligned integer paisa column, and icon + label `StatusBadge`.
- **Click & Latency Budgets (`<3` clicks, `<1.2s` p95):**
  - *Order Lab:* Patient → `L` → favorite panel → `Cmd+Enter` submit.
  - *Prescribe Rx:* Patient → `R` → drug + sig preset → `Cmd+Enter` submit.
  - *Pharmacy Dispense:* `/pharmacy` → scan/select → confirm batch → `Cmd+Enter` submit.

### 5.2 USB/HID Barcode & CNIC/QR Wedge Scanner
Global `useHidScanner` hook listens on `window` `keydown` using a burst-timing classifier (inter-keystroke delta `<35ms`, length `>=8`, terminated by `Enter`/`Tab`; suppressed inside multi-line `<textarea>` unless prefixed with a GS1/Wumi sentinel):
- **13-digit CNIC** (`/^\d{5}-?\d{7}-?\d$/`) → normalize & invoke `api_search_patients` (no raw CNIC logged).
- **Wumi Health Card QR** (`wumi:card:v1:<token>`) → resolve `card_token`/`claim_code` and open patient summary or consent sheet.
- **Specimen / Rx Barcode** (`LAB-*` / `RX-*` / `GS1-128`) → route to `/lab` accession or `/pharmacy` dispense verification and auto-focus the quantitative/batch input.

### 5.3 Optimistic Local Encounter Draft Auto-Save (`G-12`, `G-65`)
- **Encrypted Local Drafts (`LocalDraftStore`):** Backed by IndexedDB encrypted with a WebCrypto AES-GCM ephemeral session key, keyed by `(facility_id, patient_id, encounter_id)`, debounced at `400ms`.
- **Honest Sync Status Pill:** Displays `"Draft saved locally · Synced"` vs `"Offline — draft preserved locally, commit paused"`.
- **Authoritative CAS Commit (`OFF-01`, `G-65`):** Clinical commits remain strictly online via `api_save_encounter` with `p_expected_updated_at` CAS; a `409` conflict opens a side-by-side diff rather than overwriting. Drafts purge on commit success, explicit discard, or logout.

### 5.4 Inline Step-Up Re-Authentication (`G-59`)
- A shared RPC/Server Action interceptor catches `P0001: step_up_required` / `aal2_required` (on `api_dispense_medication`, `api_sign_encounter`, `api_record_payment`, `api_admin_set_override`).
- It freezes the in-flight mutation payload (preserving `idempotency_key` for payments) and React Hook Form state in memory, opens `StepUpAuthDialog` (Treatment A flat surface: 6-digit TOTP, passkey, or password), upgrades the session to `aal2`, and automatically replays the exact frozen mutation—**zero route navigation, zero lost fields**.

### 5.5 Thermal (80mm) & A4 Print Templates (`G-04`)
- Dedicated `/print/[type]/[id]` routes + `@media print` stylesheet locked to **Clinic Paper** high-contrast (`#0a0a0a` on `#ffffff`, zero dark backgrounds/acid fills), monochrome `wumi-health-corporate.png` header, `tabular-nums` paisa totals, and verification QR.
- **Two `@page` Profiles:**
  - `thermal`: `size: 80mm auto; margin: 4mm;` (pharmacy dispense labels, token slips, billing receipts).
  - `a4`: `size: A4 portrait; margin: 14mm 16mm;` (signed Rx, lab reports with icon+text normal/abnormal/critical markers, consent/export summaries).
