# Wumi-original 27 design systems — spec (2026-09-04)

User verdict: clone-batch (vercel/supabase/stripe/notion/material/carbon…) rejected.
Rebuild all 27 as Wumi-original systems via OpenDesign. Approved: launch.

## Direction families (CIOS x3 lenses)
- 01–09 clinical-trust: triage tags, consent ledger, prescription pad, vitals, lab stamp,
  vaccination card, ward board, QR-CNlC card, audit suture.
- 10–18 pakistan-roots: indus seals, charbagh quarters, jali lattice, nastaliq rhythm,
  truck florals (distilled), bahi-khata ledger, postage borders, monsoon ward, trust strip.
- 19–27 motion-material: ink draw, breath rail, wax seal, dossier stack, oscilloscope,
  QR sweep, audit timeline, slip tear, pharmacy crossfade.

## Variant slots
01 wumi-triage-tag · 02 wumi-consent-ledger · 03 wumi-prescription-pad ·
04 wumi-vitals-pulse · 05 wumi-lab-stamp · 06 wumi-vaccination-card ·
07 wumi-ward-board · 08 wumi-qrcnic-card · 09 wumi-audit-suture ·
10 indus-seal-grid · 11 charbagh-care-quarters · 12 jali-consent-lattice ·
13 nastaliq-flow-latin · 14 truck-floral-minimal · 15 bahi-khata-ledger ·
16 stamp-border-record · 17 monsoon-ward-rail · 18 denial-wins-trust ·
19 ledger-ink-draw · 20 breath-ward-rail · 21 wax-seal-consent ·
22 dossier-paper-stack · 23 oscilloscope-signal · 24 qr-scan-sweep ·
25 audit-trail-timeline · 26 prescription-slip-tear · 27 pharmacy-crossfade
(full per-variant narrative/palette/type/signature/motion in `.od_batch/od_batch_v3.py` VARIANTS)

## Build spec
- Driver: `.od_batch/od_batch_v3.py` (2 lanes, 3 retries, disk harvest, fresh
  `state_v3.json` / `batch_v3.log`). Model: `opencode/ling-3.0-flash-fin-free`.
- create_project: NO designSystem (ban clones at source). start_run: skill
  `frontend-skill` + skills `emilkowalski-motion`, `theme-factory` (free OD skills).
- Prompt: ORIGINALITY BAN (vercel/supabase/stripe/notion/shadcn/material/carbon/linear/
  intercom/raycast/framer/github-dark/monochrome-minimal/dark-purple-saas) + per-variant
  identity (narrative/palette/type/signature/motion) + same 17-section inventory.
- Constraints: inline CSS, system fonts, no external, no JS frameworks, CSS motion only +
  prefers-reduced-motion, labels Live/In flight only, verified facts only
  (748 / 40 RLS / 26 audit / 6-of-13 / consent maxim), CNIC mask 42201-1234567-1.
- Superseded: 25 clone files archived to `docs/design-system/_archive_clone_batch/`.
