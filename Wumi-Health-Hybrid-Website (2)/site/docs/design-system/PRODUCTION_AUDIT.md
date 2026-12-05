# Wumi Component Library — Production Audit (2026-09-08)

Authority: `docs/DESIGN_SYSTEM.md` v2 (Lagoon Ink + Clinic Paper), `docs/DESIGN_SPEC.md`,
`docs/MOTION.md`. Components: `docs/design-system/components/01–28` + index.

## Phase 1 — Audit findings

### Normalized this pass (spec compliance sweep, all 28 files)
| Rule (spec) | Was | Now |
|---|---|---|
| §9 Motion contract: outExpo `cubic-bezier(0.22,1,0.36,1)`, no springs/bounce | 7 spring bezier variants incl. `.3,1.4,.5,1` | `var(--ease)` everywhere |
| §8 Radius tokens 10/14/18/9999 | ad-hoc 6,7,8,9,12,13,15,16,20,22,24px, raw 999px | `--radius-1/-2/-card/-pill` tokens declared + used |
| §10 `.press` scale .98 | .88/.93/.96/.965 | uniform `scale(.98)` |

### Verified compliant already
- Two status labels only (Live / In flight) — every component, no exceptions
- Facts: 748 / 40 / 26 / 6-of-13 only; CNIC masked 42201-******7-1; consent maxim
- Acid discipline: acid appears once (09 acid band), never acid text on paper
- `prefers-reduced-motion` collapse on every animated component
- Focus-visible rings (double-ring grammar: paper gap + leaf ring)
- Keyboard: dropdown/palette/tabs/segmented/stepper arrows, Esc, focus traps (modal, palette)
- Masked-identity grammar (CNIC dots, QR patient-held) consistent 01/02/03/11/18/26

### Inventory: Existing → gaps
**Existing (28):** ledger timeline, cnic input, qr card, buttons+segmented, loading×6,
dropdown, avatars+consent-ring, carousel, stat+acid, pill navbar, queue table (subgrid),
modal+toast, consent toggle, marquee, proof strip, roadmap, rails diagram, scope picker,
audit chain, command palette, tooltip, tabs, accordion, empty states, badge set,
copy field, stepper, breadcrumbs.

**Gaps vs production checklist (prioritized):**
1. **Input set** — the largest real hole: textarea, select, search, checkbox/radio rows,
   number, OTP (clinic verification codes), file upload (lab reports), form field wrapper
   (label + input + helper + error + success states). Only CNIC mask + copy-field exist.
2. **Overlay set** — drawer/sheet (mobile nav + record panels), popover (rich hover panels
   beyond tooltip), lightbox (scanned lab reports). Only modal + tooltip + dropdown exist.
3. **Feedback set** — alert/banner (info/warn/error grammar), notification center (feed
   list + mark-read), snackbar vs toast rules. Only toast exists.
4. **Data set** — description list / key-value rows (spec §7 hairline-row grammar),
   pagination (blog-adjacent), tree view (rare — skip unless product needs), sortable
   table header states (extends queue table).
5. **Actions** — link styles (spec: emerald links, underline draw), FAB (skip — not in
   spec grammar), toggle button group (segmented covers most).
6. **Dark theme parity** — spec is dual-theme (Lagoon Ink default + Clinic Paper).
   All 28 components built in paper grammar; ink-surface variants exist only in
   toast/palette/breadcrumbs. → needs tokenized dual-theme render pass, not new components.

**Deliberately skipped (spec bans or YAGNI):** FAB, glassmorphism, gradient text,
icon-in-box, third status label, spring physics, side-stripe borders, fake content.

## Phase 2 — Build order
Wave 3 (forms): input set + form field + OTP + file upload + select/search.
Wave 4 (overlays/feedback): drawer + popover + lightbox + alert + notification center.
Wave 5 (data/completion): description list, pagination, table sort states, link set.
Wave 6: dual-theme tokenization (CSS vars swap per spec §2/§3 tables).
Then: final consistency audit (QA checklist §15 per file).

## Phase 3 — Inventory completion (2026-09-09, wave 7)

Built + script-verified 41–52:
| # | Component | Fills |
|---|---|---|
| 41 | FoundationsReference | tokens rendered (type/spacing/radius/elev/color/motion/z) — spec §6–§9 |
| 42 | LayoutPrimitives | l-stack/inline/grid/split/aside/aspect/scroll/divider/panel — class-only |
| 43 | SplitButton | actions gap; seam menu, arrow nav, Esc/outside |
| 44 | PasswordInput | reveal toggle, 4-seg strength (ink/emerald, no rainbow) |
| 45 | Combobox | multi-select chips, filter, backspace-edit, aria-expanded |
| 46 | Slider | native range under flat meter; range pair clamps |
| 47 | DatePicker | monday grid, today ring, sel fill, arrow/Enter/Esc/PageUp-Down |
| 48 | Sidebar | rail ≥760px → bottom-nav <760px (safe-area, thumb→top mark) — resize-verified |
| 49 | ContextMenu | pointer anchor, viewport flip, Shift+F10, scroll-close |
| 50 | Lightbox | scanned reports, arrows roam, Esc/outside, scroll lock, focus trap+restore |
| 51 | FilterChips | facet counts, ink active, predicate line, clear-all |
| 52 | ContentFrames | pull-quote hairline rules, figure+mono caption, stat callout |

Consistency sweep (52 files): zero hex outside token blocks, zero spring beziers,
zero conic, zero third status labels (16 legend trimmed to Closed/In flight),
zero console errors. Fixes this pass: 07 avatar demo hexes tokenized (--skin/-2/-3),
16 "Planned" legend entry removed.

Still deliberately skipped (YAGNI/spec): FAB, tree view, color picker, video/audio,
cart/checkout/invoice, rich text editor, time picker (date covers scheduling),
organization switcher (single-clinic product today).

Library total: 52 components. Inventory vs phase-2 brief: complete.
