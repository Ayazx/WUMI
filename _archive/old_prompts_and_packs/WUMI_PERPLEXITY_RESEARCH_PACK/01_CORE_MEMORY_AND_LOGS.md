# BUNDLE: 01_CORE_MEMORY_AND_LOGS.md


================================================================================
=== SOURCE FILE: 00-CURRENT-STATE.md ===
================================================================================

# Wumi Health — current product state

Status: reconnaissance 2026-11-25. Sources: `wumi-platform/apps/hospital-web`, `wumi-health`, `wumi-hive/docs/constitution/13-ROADMAP/IMPLEMENTATION-ROADMAP.md` (WUMI-RM-002), recent test evidence.

## Working capabilities (verified in source/tests)
- Workstation (Next.js, `apps/hospital-web`): shell/nav, reception result card, patient record view with consent posture and encounter workflow, lab inbox + result entry/release, pharmacy inbox with contraindication gating and coded override reasons, billing/rails/operations/outbox/schedule/queue pages, session revocation, patient record export (403 on unreadable patient).
- Flutter app (`wumi-health`): identity, consent, health card, lab, pharmacy, clinician/doctor/nurse, offline outbox; 1,017 unit tests and 101 pgTAP assertions reported in SESSION_STATE 2026-11-19.
- Gates: `npm run lint` (tokens + PHI logs), `npm run build`, Playwright specs (smoke, a11y, shell roles/regression, records, write-path, merge, schedule recovery, facility context), gitleaks, `supabase test db`.

## Partially implemented
- Lab result entry exists but derives abnormal flags from client-supplied reference ranges in hidden form keys — client-controlled clinical interpretation. **Fixing first.**
- AI Scribe / structured SOAP note not present in workstation; AI roadmap gated by evaluation framework (WUMI-RM-002 Phase 5).
- Digital configurable intake not present beyond basic reason/note forms.
- Financial rails settlement (G-11) and printable receipts (G-04) outstanding.
- Patient wallet QR/consent history partially present in Flutter; workstation view limited.

## Missing / critical gaps
- Configurable clinical questionnaires; structured intake summaries.
- Appointment confirmation/reminder/missed-call recovery integration (G-15/WhatsApp gated on Meta verification).
- FHIR export validation (G-14) and NADRA adapter (G-07 contractual, not engineering).
- Full offline-first demonstration on device (residual UNPROVEN in roadmap addendum).

## Critical defects
- **Lab result range trust boundary**: `lab/[orderId]/actions.ts` uses `p_range_low/high` from form field name; a client can make an abnormal result appear normal. Clinical safety issue.
- `saveResults` uses `Number(value)` without finite check; non-numeric input becomes NaN → null observation.
- Chief model drift: registry says `beam-free`, live API says `opencode/hy4-flash-free` (operator-facing, not product).

## Stack / entry points
- Workstation: `apps/hospital-web/src/app/(shell)/**/page.tsx`; server actions `actions.ts`; Supabase RPCs in `wumi-health/supabase/migrations`; design tokens `src/app/globals.css`.
- Mobile/desktop: Flutter `wumi-health/lib/{core,features}`.
- Registry/HIVE: `wumi-hive` (separate DB :64330); product DB :64322.

## Immediate priorities
1. Fix lab result authoritative-range + numeric validation (this cycle).
2. Add deterministic regression test for the fix; run lint/build/unit/e2e.
3. Next: G-10 acceptance hardening (unsigned provisional/signing audit), then G-03 pharmacy ack parity, then G-04 receipts.


================================================================================
=== SOURCE FILE: 04_ARCHITECTURE_AND_ENGINEERING__wumi-health-launchpad-docs__SESSION_STATE.md ===
================================================================================

# WUMI WEBSITE — SESSION STATE (2026-09-10)

## Active: NEW B2B site (two parallel tracks) — root `SESSION_STATE.md` holds resume checklist
- Track A hand-built: `docs/design-system/site/v2/` (Vite+TS+vgpu). ink.ts WGSL shader
  + app.ts done; mountInk renderer + site.css + index.html missing. Resume list in
  root SESSION_STATE.md.
- Track B OpenDesign: run `63f34270-3757-47ab-ab8f-6078a0b3dc9e` (project
  wumi-site-opendesign) — poll status first thing.
- Grammar authority: `docs/design-system/components/` (52) + DESIGN_SYSTEM.md.
- Audience: B2B healthcare decision-makers. Facts only from BUILD_FACTS.md /
  VERIFIED_FACTS.md. Banned slop list in root state.

## Where things stand (deployed wumihealth.com)

### Live site (wumihealth.com — Vercel, auto-deploy from github.com/Ayazx/wumi-health-launchpad)
- Deployed commit unknown on Vercel — local repo has Hardening pass FIRST (2026-09-09,
  spec: docs/superpowers/specs/2026-09-09-product-ux-transformation-design.md).
  Push to main restarts the deploy.
- Site grammar: Lagoon Ink tokens + The Seasons/Satoshi, pill navbar, /security, one
  conversion path (request-demo). Theme toggle flips to Clinic Paper (ink dark → paper light).
- ds/ kit lives at `src/components/ds/` — React ports of the verified 52-component
  HTML library (Badge / AlertBanner / FormField + DsInput/DsTextarea/DsSelect /
  DescriptionList / EmptyState). New pages import from `@/components/ds`.
- Known infra alert: Supabase project `utvzfqqlznzwbzndpjdf` currently INACTIVE
  (paused) — submit-contact edge fn + contact_messages migration are in-repo but
  not deployed. Demo-request flow unaffected only if Not INACTIVE at prod time.
- `/demo` = gated SeeDemo (SeeDemoGated wired to get-access-state + AdminRoute grant).
  Header auth state now points Demo → /demo (was a dead loop to /request-demo).
- Header logo no longer glows on hover (spec §10 decoration ban).

### Audit trail
- See root `SESSION_STATE.md` + docs/design-system/PRODUCTION_AUDIT.md (52 components).
- Past verdicts: v3 design batch + variant-01..10 codex originals retained in
  docs/design-system/ as reference; _archive_clone_batch/ keeps rejected clones.
- User taste: Linear/Apple. No eyebrow chips everywhere, no icon-in-box cards, no
  fab, no gradient text. Two status labels only: Live / In flight.

### Next
1. Reactivate Supabase project, deploy contact_messages migration + submit-contact fn.
2. vite build green → `git push` main → Vercel deploys.
3. Phase 3: in-app demo product (residue queue, owner totals) from
   `wumi-os/Wumi Product Experience Specification v1.pdf`, once product code lands
   or demo decision is made.

### Instatic CMS (local, `/Users/mac/instatic-founder-os`)
- Site "wumi" created. Owner account: user reset DB (old DB backed up in
  `~/instatic-db-backup/`), new credentials known only to user.
- Run manually: `cd /Users/mac/instatic-founder-os && bun run dev` → admin
  `localhost:5173/admin`, published site `localhost:3001`. Bun 1.4.0 installed via brew.
- **MCP integration (KEY GATE):** MCP endpoint `http://localhost:3001/_instatic/mcp`,
  PAT (WRITE-scoped): `imcp_pat_TdmpGyxNCQjV7B5nyjrUCxLsZm8X2HmBxW_NhcEs8q4`.
  (Config `~/.config/opencode/opencode.json` mcp.instatic updated to WRITE PAT
  `imcp_pat_Tdmp...` — the old read-only PAT `imcp_pat_hR-...` is dead.)
  51 tools incl. mutations. **CRITICAL: mutations only work when the user has the Site
  editor tab open + signed in** (`siteConnected:true` in get_context; else tools return
  "Open the Site editor in a browser" error). MCP added to
  `~/.config/opencode/opencode.json` under mcp.instatic (loads next OpenCode session).
- Helper: `/tmp/imcp.py` — python `call(name,args)` for raw JSON-RPC over HTTP.
  **/tmp clears on reboot — recreate if lost** (pattern: POST JSON-RPC with bearer,
  Accept "application/json, text/event-stream", parse last `data:` line).
- Site color/font/type-scale tokens SET (Variant A values, CSS vars `--background` etc.).
- Pages created: "Variant A — Midnight Precision" (incomplete per user — renders white
  because page relied on site tokens while site theme is light), "Variant B — Clinic
  Editorial" (renders correctly, hardcoded hex).

### The active task (interrupted, next session continues)
**12 full in-depth design-system variant pages in Instatic, each with COMPLETE component
inventory** (user: "a design system contains all components of the site too"). Not just
swatches: buttons (primary/secondary/ghost/pill), inputs (text/select/textarea/toggle/
checkbox), badges (Live/In flight/Alert), cards, tables, nav pill, tabs, breadcrumbs,
pagination, alerts, toasts, modal mock, empty state, tooltip, progress, spinner, stat
block, dashboard frame (sidebar+queue), consent-ledger entry, CNIC input, QR card mock,
hero, editorial rows, CTA band, footer, marquee, do/don't rules, principles, palette,
type scale, spacing/radii/elevation.
- Approach settled: **self-contained pages** (hardcoded hex inline styles per section —
  NOT site tokens) so each variant renders its theme regardless of site theme. This was
  the root cause of Variant A's white bg.
- Helper drafts exist: `/tmp/themer.py` (palette_row + page_sections builder, keys:
  f_disp/f_ui/f_mono, hw, ls, rbtn/rcard/rbadge, radii/elev/space labels, pal list,
  principles, do/dont, signature html, meta), `/tmp/variants.py` (V01 full spec),
  `/tmp/vgen.py` (skeleton). **Recreate cleanly in one file next session.**
- Variant list (12): 01 Midnight Precision (dark/Inter/acid-single), 02 Clinic Editorial
  (paper/serif/emerald), 03 Terminal Ledger (pure black, mono, phosphor green, 0 radii),
  04 Console (GitHub-dark #0d1117, purple), 05 Oracle Enterprise (white/blue/red/dense),
  06 Soft Clinical (mint/teal/20px), 07 Brutalist Ledger (white, 2px black, hard shadows),
  08 Night Circuit (navy/cyan glow), 09 Sandstone (warm beige/bronze), 10 Ink Press
  (pure B/W serif), 11 Hospital Blue (deep blue/teal, Cerner-class), 12 Acid Max
  (black/acid-drenched).
- Old prototype pages to DELETE first: `KxMKYk1ySmNncdP9PdsSp` (variant-a),
  `v9VoGU0gR7nWLUV4tEiS9` (variant-b). Then create variant-01..12, publish
  (publishedPages count confirms), links `localhost:3001/variant-NN`.
- Component catalog fetched via webmcp (Aceternity/Kibo/21st.dev/Skiper/watermelon/
  fancycomponents/motion-primitives — reactbits returned empty). Should be written to
  `docs/COMPONENT_CATALOG.md` (not yet written).

### End of session next steps (ordered)
1. Recreate `/tmp/imcp.py` helper (pattern above).
2. Ask user to open `localhost:5173/admin/site` (signed in) → verify `siteConnected:true`.
3. Delete 2 old prototype pages via `site_delete_page`.
4. Write ONE self-contained generator (themes + full component builders), run: 12 pages.
5. Publish → open `localhost:3001/variant-01..12`.
6. Write `docs/COMPONENT_CATALOG.md` from webmcp crawl data.
7. User picks a variant → implement on wumihealth.com (install gsap+lenis, port motion
   script from docs/MOTION.md, rebuild tokens/components to chosen system).

## Hard-won lessons
- Instatic mutations = editor-attached. No editor tab open → all writes fail.
- Site tokens are global; per-variant pages must hardcode their own colors.
- User's taste: Linear/Apple-grade restraint + product-first; hates: eyebrow chips,
  timid type, icon-in-box cards, "AI slop" cadence, white bg leaking into dark variants.
- Wumi facts (never fabricate): 6/13 phases, 748 assertions, 40 RLS tables, 26 audit
  tables, PHI encrypted at rest, CNIC-anchored, consent-governed, Pakistan→MENA,
  founders Musa (Ph.D. CS) + Awan MD (basic info only on site).

## 2026-09-04 — v3 Wumi-originals batch (supersedes everything above)
- Clone variants rejected by user. v2 batch killed, 25 files archived to
  `docs/design-system/_archive_clone_batch/`.
- 27 original systems rebuilding via OpenDesign (`.od_batch/od_batch_v3.py`, ling,
  2 lanes): 01–09 clinical-trust, 10–18 pakistan-roots, 19–27 motion-material.
- Spec: `docs/superpowers/specs/2026-09-04-wumi-original-27-design.md`.
- Next: monitor → user picks variant → implement on wumihealth.com.

## 2026-09-09 · Component library COMPLETE (docs/design-system/components/)
40/40 hand-built Clinic Editorial components, all browser-verified. Waves:
1-14 core (user-reviewed), 15-28 proof surfaces, 29-31 forms, 32-35 overlays/
feedback, 36-39 data (incl. table-sort + link-set), 40 dual-theme tokens
(Lagoon Ink §2 ↔ Clinic Paper §3, one semantic var set — CTA gradient↔solid flip).
Catalog: components/index.html (40 tiles). Audit trail: PRODUCTION_AUDIT.md.
Verification method: chrome-devtools script assertions (model can't read screenshots).
Next: user picks final set → React+Tailwind+shadcn port into site.

## 2026-09-12 late · GLM review implemented → Final-Prototype/index-improved.html (original untouched)
- Source of truth: `docs/design-system/HOME_REVIEW_IMPROVEMENTS_GLM.md` (§0 map + 35 prioritized fixes). Original `Final-Prototype/index.html` left byte-identical; all work in **`Final-Prototype/index-improved.html`** + `assets/`, `vendor/`, `fonts/`, favicon set.
- P0s fixed & browser-verified: thesis H2 reveal (root cause: `#thesisH2` `.rv-line` was never in the reveal-observer selector — permanently invisible; added to selector + load+1400ms in-viewport safety sweep); runtime extracted to `assets/wumi.js` (CMS strips inline JS); GSAP/ST/STP/Lenis vendored; fonts self-hosted as variable woff2 (SpaceGrotesk/Inter/JetBrainsMono, latin, preloaded, `fonts/fonts.css`); favicon set from real mark (`favicon.svg` + 32/180/512 PNGs from LOGOS/favicon.png) + full OG/canonical/theme-color meta.
- Latent bug found during verification: `surfaces()` IIFE calls `runCounters()` before `let countersRan` initializes (TDZ ReferenceError — present in the original too; explains the `0/0` vitals in its screenshots). Fixed by hoisting the declaration.
- Other fixes: dark ramp lift (s0–s3 + hairlines + shader base + scrim tokens); `--meta` → #7c8188 (AA), small-deny → `--deny-ink` #ff6b70; vitals carry final values in markup, count-up deferred to IO on product window; hero ledger 6 seed rows + equal pane min-heights; nav CTA ghost→acid swap after hero CTA exits (one-acid-per-viewport restored); `hello@` fully visible (was max-width:0); DENIED badge nowrap; consent-switch 44px hit area; full tablist wiring (aria-controls/tabpanel ids); mobile-menu focus trap + Escape + restore; form honeypot + privacy note; palette items never invisible; counter aligned to 10 blocks (stamps are copy-locked); QR hard black-on-white both themes; 479px order-row collapse; tabular-nums.
- **Dual theme shipped:** `[data-theme="light"]` token set (teal-tinted paper, darkened tide/deny, acid stays fill-only), theme-aware scrims, aurora dimmed to tint on light, external `assets/theme.js` pre-paint (localStorage + prefers-color-scheme, CSP-safe), toggle button in nav with aria-pressed, theme-color meta swap.
- Verified via puppeteer-core + system Chrome over local http (file:// blocks woff2 CORS — serve statically in prod anyway): dark+light hero/product/thesis/closing/faq, card-QR surface, 390px (0 horizontal overflow), zero console/page errors after TDZ fix. Note: reduced-motion desktop stacks the three platform beats (pre-existing locked design, unchanged).
- Not done: commit/push (repo tree has unrelated dirty work — left for founder), og.png 1200×630 asset (meta points to /og.png, TODO in head), BLOCK stamp renumbering (copy-locked; footer seal still says 0012 entries).

## 2026-09-13 · Type swap → Geist + Geist Mono; dark theme restored as default
- Founder feedback: disliked Space Grotesk display face + reported "shaders gone". Shaders were never removed — theme.js was auto-selecting light on light-mode systems, and the light aurora ran at 14% opacity (near-invisible).
- Fixes: (1) theme.js now applies light ONLY from explicit localStorage choice — dark is the default again regardless of prefers-color-scheme; (2) light aurora raised 14% → 32% (visible tint, no smudge); (3) fonts: Space Grotesk + JetBrains Mono removed, **Geist + Geist Mono variable woff2** (geist@1.7.2, Vercel's open family — SF Pro is Apple-licensed, not self-hostable) vendored to fonts/; Inter.woff2 kept as fallback only. Tokens: --font-display/--font-ui → "Geist", --font-mono → "Geist Mono"; d1/d2 weight 550, tracking eased to -0.031em/-0.027em for Geist's tighter cut; preloads updated.
- Verified via puppeteer: fresh load = dark + aurora opacity 1 + Geist/Geist Mono computed + zero console errors; toggle → light persisted, aurora 0.32. file:// still blocks woff2 CORS — preview over http.

## 2026-09-13 later · New brand assets applied; stamps + nav seal removed
- Founder added `Final-Prototype/new assets/` (transparent-bg PNGs: mark 1920², script wordmark 1920×907, favicon.ico/64, icon.png 4500²). Applied via clean-named copies: `assets/logo-mark.png` (128px), `assets/logo-header.png` (320px), root `favicon.ico` + `favicon-64.png`, regenerated `apple-touch-icon.png` 180 + `icon-512.png`. Old favicon.svg/-32 (derived from LOGOS white-circle version) deleted; head links now ico+png64+apple-touch.
- Brand rendering: white-circle tile + vector symbol replaced by the transparent PNG mark in nav / health card / footer; nav + footer wordmark = script logo image (`alt="Wumi Health"`), card keeps mark + text.
- Removed per founder: all 8 visible `BLOCK NN · NAME` stamps (+ `.stamp` CSS, reveal-observer selector entry, palette "block 0X" metas; heading margins compensated; invisible `<!-- BLOCK -->` comments left as structure markers). Nav seal: `sealChain()` no longer swaps to "sealed · 0x9f3c…a71d" — the block counter fades out and retires. Footer seal line untouched (copy).
- INCIDENT: a careless `open(f,'w').write(open(f).read())` "flush" line in my edit script truncated index-improved.html to 0 bytes. Rebuilt from pristine index.html by replaying every accumulated change in 3 assertion-guarded phases (assert-before-write); final byte-verified: 89,388 bytes, stamps=0, logos wired, Geist loaded, seal-fade works, 0 console/HTTP errors via puppeteer. Lesson recorded: never open-before-read in write mode on the same path.

## 2026-09-13 evening · light-mode shaders, one-color logos, founders cut, QR W-icon, responsive audit
- **Light shaders fixed properly:** the canvas had been painting the dark shader at 14→32% opacity (a translucent dark rectangle on paper = "shaders don't work" + boring light). FRAG_AURORA now takes `uniform float uLight` with a native light palette (paper base, sea-glass lagoon, aqua wash, soft vignette); mountAurora sets it per-frame from data-theme — theme toggle flips the shader instantly. Guilloché swaps to a dark-line CSS gradient in light (dark keeps the cached WebGL render). CSS dim rule removed. Light tokens punched up: sea-glass surfaces (#f1f4ef/#e7eee7/#d9e2d8), darker ink tiers, tide #006b66, denier #b8121a, scrims match.
- **One logo per slot + single color:** nav/footer = script wordmark only (mark span removed; card keeps small mark + text). All brand PNGs recolored via `filter: brightness(0) invert(1)` (dark = white ink) / `brightness(0)` (light = black ink). Favicons stay brand-colored.
- **Founders section removed** (#company + founder CSS + hover rule + media query + nav/mobile/footer Company links + palette entry + SECTION_ORDER entry + reveal selector). Counter now seals at 0009.
- **QR W-icon:** qrSVG overlays a white rounded tile + `assets/logo-mark.png` (brightness(0), black) centered at 32% — applies to card front/back + lightbox; modules stay #101312 on white.
- **Responsive audit (puppeteer, dark+light × 1440/834/390):** 0px horizontal overflow at every scroll position in all six combos; added `.rails-col` 420px cap (tablet rails were full-width oversized), `.wb-title` min-width:0/flex for narrow window bars. Founders absence verified, 0 console/page/HTTP errors.

## 2026-09-13 night · nav/window/footer declutter + shader color boost + dark elegance pass
- Removed: ⌘K chip (palette still on Cmd/Ctrl+K via guarded listener), the whole block counter (element + setBlock/sealChain + spy hooks + CSS), "head 0x9f3c…a71d" text+copy buttons in hero/playground window feet (listeners too), "ledger v1.4" version chip, footer seal line, boot hash ("> init record … ok"). Zero hash strings left in the page.
- Theme toggle: border/background stripped (naked icon); logo 19→24px in nav + footer.
- Shaders: wash envelope 0.30→0.38 (+swell 0.62, clamp 0.92); dark wash tide*0.22→0.30, light wash tide*0.34→0.42 — same hues, more presence.
- Dark elegance pass (mirrors light): s0–s4 now teal-tinted darks (#0b0d0e…#292f35), hairlines +1 step, fg-2/muted/meta lifted (#d6dce4/#9298a2/#848b95 — all AA), shader dark base matched to new s0, scrims/theme-color/no-webgl updated.
- Verified: nav = logo+links+theme+CTA only; 0 hash strings; mobile sweep 0 overflow; 0 console errors (puppeteer, dark+light).

## 2026-09-13 late · shader color-floor + rail labels + guilloché both themes + components.html showcase
- Shader "colors flow in after a minute" fixed: fbm time offset +5.2 (start deep in a colorful field) and a permanent 30% wash floor (tide-tinted in dark, aqua on light) — color present from first paint in both themes.
- Consent-gate rail labels (Clinic OS/Labs/Pharmacy + Live/In flight) restacked ABOVE each dot — they previously sat on the rail lines.
- Guilloché slanted threads now visible in BOTH themes via pure CSS `--guilloche` gradients (white threads dark / dark threads light); the invisible WebGL 1200² render + sessionStorage cache + JS swap removed (startup cost gone).
- Dark text tiers tinted sea-glass (#d2e0d9/#93a8a0/#84988f), heading ink #f4f8f5 — light was already tinted.
- **components.html** built in Final-Prototype: all components from microkit-components/components.md presented. All 18 microkit registry JSONs fetched to microkit-components/registry/ (mp text-effect JSON 404'd; mp items ported from the .md examples). 33 vanilla ports re-skinned to Wumi tokens/Geist: cursor-edge-glow, cursor-follow-share, social icons, expanding-icon-tabs, blur-glide-menu, next-dot-fill, secure-purchase, expanding-contact, contact-details-reveal, contact-reveal, subscribe-shine, pricing-slide-link, spotlight-indicator, read-more-swap, whats-new-glow, download-ios, gradient-underline, focus-input, c-breadcrumb-14, pricing-08, hover-feature-cards, motion-faqs-accordion, glow-effect, text-effect, animated-background, border-trail, in-view, transition-panel, text-loop, sliding-number, spotlight, tilt, magnetic. Shared theme.js + localStorage toggle, single-color logo, guilloché card bars.
- Verified: components.html 0 overflow at 1440/834/390 in both themes, 0 console errors; landing rails re-shot mid-pin — labels clear of lines.

## 2026-09-13 late² · reference-material pass: seamless proof strip + persistent nav
- Founder added `Final-Prototype/referance-material/` (5 Vercel customer-story screenshots: pure-black canvas, floating product windows, borderless logo strip, right-rail proof text). Implemented the asks:
- **Proof strip seamless:** `#marquee` lost its top/bottom borders + s1 band — verbs now sit directly on the page background (transparent), type 15→14px at `--muted`, tide dots dimmed to .75. Reads as texture like ref-05's logo strip.
- **Nav never hides:** removed the hide-on-scroll-down behavior (`#nav.hidden` CSS + `lastY` logic in onScrollNav); scrolled state (blur scrim) and the acid-CTA swap remain. Verified: nav visible at marquee and at scrollY 5000.
- Hero re-shot: color floor holds — teal field visible from first paint. 0 console errors.

## 2026-09-14 early · showcase wiring audit: everything wired, 3 missed md variants added, 52 founder components embedded
- INCIDENT (self-caught): the new-components CSS block got injected into components.html's JS (duplicated anchor comment) → page script died → nothing appeared "wired". Repaired by relocating CSS into <style>; script syntax re-verified.
- Automated wire-test (puppeteer, scrollIntoView + transition-aware assertions): 33/33 interactive components respond — edge-glow angle, share-follow dot, expanding tabs, blur-glide menu (glide + live filter), next-dot-fill, secure-purchase state cycle, expanding-contact, contact-details-reveal, contact-reveal, spotlight-indicator, read-more-swap, whats-new glow tracking, download-ios, gradient-underline, focus-input ring, pricing-slide-link, hover-feature-cards, motion-accordion, glow-effect, text-effect reveal, animated-background (tabs + card-grid), border-trail, in-view (text + image grid), transition-panel (tabs + carousel), text-loop, sliding-number, spotlight, tilt, magnetic. Two earlier "failures" were test-timing artifacts; text-loop had a REAL bug (roller collapsed to 0 width — absolute children) fixed with a hidden sizer + width transition. transition-pane min-height pinned.
- 3 md variants that were missing added: AnimatedCardBackgroundHover (card grid glide), InViewImagesGrid (staggered image reveal), TransitionPanelCard (prev/next carousel).
- **All 52 founder components (components/01–52) embedded** in a "Founder's set" section via lazy same-origin iframes (`../components/NN-*.html`) with auto-height (capped 620px, 340px fallback) — they run exactly as designed. NOTE: iframes are sibling-relative — components/ must ship beside Final-Prototype/; over file:// Chrome sandboxes them (fixed height + internal scroll), serve statically for auto-height.
- Verified: 0 pageerrors, 0 overflow (dark/light), no 404s with server rooted at design-system/.

## 2026-09-14 morning · DESIGN SYSTEM v3 "Living Ledger" + SITE SPEC v3 (CIOS run)
- CIOS found at ~/Founder-OS/CIOS (opencode workflow); emulated 1:1 in this harness: 4 specialist agents (IA, DS-Architect, Page/Asset-Designer, Motion-Designer) → synthesis → adversarial round (12 fixes applied).
- **docs/design-system/DESIGN_SYSTEM_V3.md** — "Living Ledger" canon: prototype tokens codified (dark/light), Geist ramp, component taxonomy a–g (N/R/F sources incl. all 33 loved components + founder set), template architecture, constitution + bans, gap list (P1: refusal walkthrough, acid stats band /security, lab-inbox window, unshipped list).
- **docs/design-system/SITE_SPEC.md** — sitemap (/, /security, /about, /contact, /request-demo, /404; one exit = /request-demo), asset registry A1–A9 (full production descriptions; zero raster marketing assets — live windows + SVG), per-page section specs with component mapping, consistency rules, build order.
- **Final-Prototype/_template.html** — working template (theme boot, persistent nav 40px targets, reveals + safety net, closing/footer, vendored defer scripts); smoke-tested 0 errors.
- Key rulings: Geist canon supersedes Lagoon Ink; stats quartet → /security only; playground relocates to /security; hello@ = reply-identity not a second exit; NADRA → "CNIC-anchored" pending founder; founder set components port out of iframes before shipping on pages.
- Open decisions for founder: home hero copy (prototype vs CONTENT.md), CTA label ("Request access" vs "Request a demo"), how-it-works (keep built scene vs M9 rebuild), marquee content (verbs vs 8 phrases).

## 2026-09-14 morning² · build prompt for site execution
- **docs/design-system/BUILD_PROMPT_SITE_V1.md** — self-contained master prompt to execute SITE_SPEC (5 pages + 404 + home deltas). Encodes: read-first canon list, 8 locked constraints, ordered build steps with efficiency protocol (template chrome reuse, port-founder-components-only-as-named, per-page completion before next, parallelizable after step 0), 11-box quality gate per page (token/ban/status lints, theme+viewport screenshots, overflow sweeps, keyboard, reduced-motion, no-js, interaction tests, tsc+build), handoff rules, and the skill invocation order (web-design-guidelines, impeccable, design-taste-frontend, apple-design, gsap trio, browser-use tester/controller, review-animations, vercel-optimize, supabase).

## 2026-09-14 · SITE BUILT — 5 pages + 404 + home deltas (BUILD_PROMPT_SITE_V1 executed)
- **New pages in Final-Prototype/**: `security.html` (model rows A3/A7, playground relocated, refusal walkthrough static beats, acid posture band 748·40·26·PHI w/ sliding-number + provenance, unshipped pills, "Ask us anything" close), `request-demo.html` (expanding-icon-tabs window: Encounter/Timeline/Lab-inbox A8, "you won't see" pills, focus-input form w/ honeypot + idle→processing→done + mailto compose, buyer-question lines: pricing-per-clinic + paper-records onboarding), `contact.html` (persona select #06-grammar, form w/ deny-ink validation, sticky next-steps 01/02/03 — two-working-days promise lives here only), `about.html` (text-effect hero, prow rows 01–03, founders MM/AAA initials-only, philosophy rows w/ border-trail, "Pakistan first. MENA next."), `404.html` (mono outline 404).
- **Home deltas**: nav/mobile/footer links → real routes (Product/Security/About/Contact + Request access); nav+hero+closing CTAs → request-demo.html; hero secondary → "See what's live" → security.html#posture; platform retitled "Three rails, one loop"; playground REMOVED (relocated) + "Try refusing" gub link added; modules bento added (hover-feature-cards grammar ×6, Live/In flight pills, pharmacy In flight); closing form removed (form is /contact + /request-demo's exit). wumi.js: pgBoard/denyAllPg/seamPg/palette-consent/SECTION_ORDER/closing-form cleaned; footEmail guarded (was null addEventListener on home).
- **Quality gates PASSED**: banned-word/status-label/number lints; overflow 0px on all 6 pages × dark/light × 1440+390 (23 combos); interaction tests (security toggle/deny-all/verify-chain/posture count-up, rd tabs + form validate→submit mailto compose, contact persona+validate, about text-effect) — all OK after fixing footEmail null; console clean on all pages; `tsc --noEmit` + `npm run build` pass.
- **OG images**: og-{home,security,request-demo,contact,about,404}.png captured at 1200×630 @2× from live DOM.
- Note: security.html scope pane keeps Emergency override as grantable toggle in playground (interactive demo, founder copy) — spec's non-toggle break-glass row noted for next pass.

## 2026-09-14 morning³ · loved-component wiring pass + cursor wash site-wide
- Cursor wash (pointer-tracked tidal radial, lerp-smoothed, whole-page area, touch/reduced-motion off) added to ALL 6 pages including home.
- Wired missing loved components: text-effect on security/request-demo/contact hero statements (word-splitter preserves inline em/color spans; about already had it), glow-effect conic ring on /security close CTA, magnetic on /about close CTA, read-more-swap on /about "Or write to us", contact-reveal-button (click-to-copy hello@) on /contact.
- Toggle: new-page theme buttons now naked like landing (box-shadow:none) with sun/moon swap CSS — moon shows in light.
- Logo 24→30px nav+footer on all pages.
- Verified: wash tracks on all 6, text-effect reveals on 3 new pages, toggle swap+no-box, glowring, magnetic, rms, crb all pass; overflow 0 × 6 pages × 2 themes; console clean.
- Deliberately unwired (no natural slot yet): spotlight-indicator, blur-glide-menu, transition-panel, in-view image grid, animated-background grid, text-loop, social icons (no accounts), download-ios (no app), next-dot-fill, cursor-follow-share, subscribe-shine, contact-details-reveal, motion-faqs (home FAQ is native) — all live in components.html when pages need them.

## 2026-09-14 · DEPLOYED to production (wumihealth.com)
- Commits: b0b73e8 (site build) + 26cd577 (deploy fix). Live: / = Living Ledger home; /security /about /contact /request-demo /404 all 200 with correct titles; og-*.png + self-hosted fonts served.
- Deploy mechanics: vite closeBundle hook swaps SPA entry → dist/app.html, Ledger home → dist/index.html; vercel.json cleanUrls + SPA catch-all → /app.html. First push FAILED (invalid `check` prop in vercel.json rewrites — caught via `vercel pull` + local `vercel build`).
- React app intact at /app.html (old home reachable via SPA routes only). Rollback = remove the closeBundle plugin + restore old vercel.json.
- NOTE (uncommitted): src/ changes (deleted Blog/JoinWaitlist/AuthDebug per kill list, modified App/Header/Index/Contact) + package.json lockfile bumps remain uncommitted — founder's in-flight work, left out of this deploy on purpose.

## 2026-09-14 · reveal-fallback fix + CIOS content plan v1 (CONTENT_PLAN.md)
- **Reveal bug fixed** ("below The record was never yours sometimes doesn't load"): problem rows were clip-path-hidden until an IO batch fired; fast scroll could miss it. Added a scroll/resize rAF fallback that force-reveals anything inside the viewport on all 6 pages (home via wumi.js). Verified: rows reveal under worst-case jump-scrolling; 0 visible-but-unrevealed elements.
- **CIOS content room** (SEO strategist + dual-audience copywriter + adversarial round, 10 fixes): **docs/design-system/CONTENT_PLAN.md** — SEO spec (titles/metas/keyword map/schema), per-page final copy (keep/change), repetition-kill matrix (one home per sentence — "Denial always wins" → /security, hash-chain → /security, pricing/migration → /request-demo, human-reads → /contact), internal-link map, canon-sync step for CONTENT.md, TSX deltas. Patient coverage added (rd patient line, persona relabel, about lead split). Founder decision recorded: home H1 stays prototype version (SEO carried in title/meta) — SEO alternate documented.
- Content plan is a PROPOSAL — page copy changes await founder approval. og:image metas fixed to og-home.png (repo + deploy copy). Deployed via 374c77c.

## 2026-09-14 · audience-split value section on home (founder direction)
- New home section "For your clinic. For your patients." — two-column benefit panel: clinic (EHR-grade clinical core, labs on rails, access that can't leak, fewer moving parts) / patient (own your record, one source of truth, you decide who sees what, history in your pocket) + Next-strip naming billing & coding, revenue-cycle tooling, AI-assisted workflows as roadmap.
- Honesty ruling applied: founder's draft promised billing/coding/RCM/AI as current offers — those are unshipped per BUILD_FACTS/STRUCTURE, so they're presented as labeled roadmap ("Next on the rails"), not offers. "Reduced delays" mechanized ("results publish the moment they're signed"). CONTENT_PLAN §2.6 updated.


================================================================================
=== SOURCE FILE: 04_ARCHITECTURE_AND_ENGINEERING__wumi-platform-docs__wumi-engineering-pack__wumi-platform-docs__memory__PROJECT_MEMORY.md ===
================================================================================

# Project memory (durable facts — read first, every session)

Last updated: 2026-11-05

## What exists

- **Mobile app:** `Ayazx/WUMI-V1.01` — Flutter 3.44.2, Supabase, 9 seeded roles, staff roles require TOTP (`scripts/dev_totp_codes.sh` prints live codes).
- **Local stack:** `npx supabase@3.0.0 start` in that repo; API `127.0.0.1:64321`, Studio `64323`, Mailpit `64324`.
- **Measured baseline:** 132 migrations · 60 tables all under RLS · 102 policies · 27 audited tables · 999 Dart tests · 1218 pgTAP assertions.
- **Gap analysis:** `WUMI-V1.01/docs/PRODUCT_GAP_ANALYSIS.md` — what the deck promises vs what the code does. Billing (Engine 1) now exists in `…0131`; still missing: payment rails take (Engine 2), research consent/de-identification, market adapters, AI.

## This repo

Monorepo for the workstation/web platform. Empty by design except docs — the first
app (`apps/hospital-web`) is being scaffolded.

## Conventions

- Domain endpoints under `/api/v1/<domain>`; clients never write clinical or financial tables directly.
- Patient ID is Wumi-generated; CNIC/passport are attributes.
- Every schema change is a migration; every state transition is audited.
- Architecture decisions get an ADR before code.
- Money and clinical records are never last-write-wins.

## Known gotchas

- **Next 16 workstation, dev mode:** client components do not hydrate under `next dev`
  on this machine (HMR websocket fails, no hydration, forms fall back to native GET).
  Verify UI behaviour against `npm run build && npx next start -p 3001`.
- Pages that read cookies need `export const instant = false;` (`dynamic` is rejected
  when `cacheComponents` is on).
- The workstation API layer must call the `api_*` RPCs; role checks live there.
  A clinic admin calling `api_lookup_patient` correctly returns `not_authorized` —
  use a clinician account to exercise lookup.
- Emulator on this Intel Mac: API 36 image never boots; use AVD `wumi34` (API 34, 4 GB, 6 cores). Debug builds ANR under load — use release/profile for demos.
- Android emulator reaches the host stack at `10.0.2.2:64321`, not `127.0.0.1`.
- Local GoTrue stores TOTP secrets in `auth.mfa_factors.secret` (dev only, never in a hosted project).
- **`public.encounters` and `appointments` are not clinician-readable by table RLS**
  (`p_encounters_select` is patient-self only; appointments select is gated on
  `is_patient_self` / `is_patient_proxy` / `provider_sees_appointment`), and the
  narrative columns are `*_cipher`. Clinician surfaces read through RPCs:
  `api_get_clinician_summary`, `api_list_patient_encounters`, `api_get_provider_schedule`.
- **`api_lookup_patient` returns `{found, patient_id, app_id, given_name, …}`** — not a
  patient row, and `patient_id` (not `id`) is the key. A 13-digit CNIC must be digits
  only (dashes return `found:false`); the `WMH-…` health-card number is a record id,
  while `card_token` is an opaque scanned value.
- Slot grouping by clock time is wrong: availability windows are contiguous blocks
  (09:00–13:00 + 17:00–20:00 here), so render one ordered grid instead of buckets.
- `api_get_provider_schedule` defaults its window to the **facility-local day**, which is
  what a front desk means by "today" — do not compute `from`/`to` in UTC yourself.
- `api_lookup_patient` is clinician-only, so the front desk cannot resolve a patient by
  CNIC. Billing therefore opens from the queue's **Bill** action (patient + appointment
  come from the visit), not from a CNIC box on the billing screen.
- `auth.mfa_factors` is seeded by `supabase/seed.sql` with fixed dev TOTP secrets, so a
  `supabase db reset` no longer leaves staff unable to reach aal2. Codes:
  `wumi-health/scripts/dev_totp_codes.sh` or `apps/hospital-web/scripts/dev-totp.mjs <email>`.
- Billing RPCs gate on `billing.manage`; only `clinic_admin`, `hospital_admin` and
  `super_admin` hold it. A doctor may read a patient's invoice, never the org ledger.
- `api_dispense_medication` requires (a) a step-up password, (b) a unit that matches the
  prescription (`dose_unit` when `dispense_unit` is null) and (c) for blocked
  interactions, the full per-interaction ack payload — a bare note is refused with
  `contraindicated_blocked`. Lab/pharmacy inbox RPCs scope to the caller's own facility,
  so `p_organization_id` on accept is a courtesy, not the gate.

- **Colour literals are a build failure.** `npm run lint` also runs
  `scripts/check-tokens.mjs`, which refuses any Tailwind palette shade (`red-300`) or
  hex colour in `src/` outside `globals.css` (G-75). Use `text-danger`,
  `bg-success-surface`, `bg-warn-surface`, `bg-accent-surface`.
- **Design tokens live in `apps/hospital-web/src/app/globals.css`** as CSS custom
  properties exposed through Tailwind's `@theme inline` (`bg-surface`, `text-ink-3`,
  `border-line`, `bg-warn-surface`, …). No hex literal outside that file. Three
  primitives: `components/ui/button.tsx`, `banner.tsx`, `status-badge.tsx`.
- **Every refusal code the workstation's RPCs can raise has a sentence** in
  `src/lib/errors.ts` — 34 codes from the RPC bodies plus `reauth_required`,
  `step_up_required` and `reason_required` from the authz helpers. The fallback
  still prints the bare code, so a NEW RPC code degrades to "Something went wrong
  (code)". The list was produced by scanning `wumi-health/supabase/migrations` for
  `RAISE EXCEPTION '<code>'` inside each function the workstation calls; it is
  hand-maintained and cross-repo, so nothing enforces it.
- **Refusal codes are rendered as sentences by `src/lib/errors.ts`.** The RPC raises
  `P0001` with a stable snake_case code (`not_authorized`, `invalid_argument`,
  `contraindicated_blocked`, …); the UI shows a human sentence plus the code in
  parentheses. Never print the bare code.
- **Stale chunk = 500 on `/_next/static/chunks/*.js` → `ChunkLoadError` → no hydration.**
  A `next start` left running from an older build makes every client component look
  dead (a form submit silently reloads the page). Fix: `pkill -f "next start"`, delete
  `.next`, rebuild. Symptom seen 2026-11-07: a client form's submit button stayed
  disabled and Playwright timed out clicking it.
- **Client forms must gate their submit until hydrated** (`useEffect` → `ready`), or an
  unhydrated click reloads the page instead of running the handler. Playwright's
  `click()` waits for `enabled`, so the same guard makes the test stable.
- `/reception` lookup is clinician-only (`api_lookup_patient` needs `encounter.write`),
  so `clinic.admin` gets `not_authorized` there — verified in a browser 2026-11-07.
  That is gap G-28, not a bug to paper over.
- **Ciphertext is row-bound for all 18 `*_cipher` columns** (`wumi1.<tag>.` inside the
  plaintext, enforced by `authz.bind_row_cipher(column)`; the tag is
  `<table>|<row id>|<column>`, and `patient_identifiers` keeps its stricter
  patient+type tag). `authz.decrypt_phi` strips the tag, so readers are unchanged; a
  ciphertext copied onto another row raises `ciphertext_context_mismatch`.
  `authz.phi_binding_report()` measures rows, not columns — and counts only non-NULL
  ciphers, because a table with no ciphertext is not "unbound". Legacy rows bind on
  their next write; `wumi-health/scripts/backfill_phi_binding.sql` does it in bulk
  (`mode=dry_run` first).
- **`api_record_payment` now takes `p_idempotency_key`** (5th arg, default null) and the
  4-arg signature was dropped. A replay returns `replayed: true` and writes nothing.
- **A new public table fails `audit_trigger_gate_test`** unless it has the
  `authz.audit_row()` trigger or is added to that test's non-PHI allow-list with a
  written reason. Add the trigger for anything carrying a patient id.
- **`api_get_invoice` returns payments with `received_at`, not `paid_at`.** A receipt
  that read `paid_at` printed a dash where the time of payment belongs (fixed
  2026-11-12). Check the RPC's own key names before binding a new field.
- **A bill starts as an EMPTY draft.** The workflow is add-line → issue (which freezes
  the lines) → take money; the server refuses to skip a step, and `api_issue_invoice`
  refuses an invoice with no lines. The queue's **Bill** action only creates it.
- **The demo has a reset script**: `wumi-health/scripts/demo-reset.sh`. The Playwright
  write-path tests are real writes, so a database used for a demo must be reset after
  them or the patient record shows `CBC panel E2E-<timestamp>`.
- **The demo itself is a script**: `apps/hospital-web/scripts/demo-walkthrough.mjs`
  signs in for five roles, drives the whole loop and writes 15 asserted screenshots.
  It fails loudly rather than screenshotting a wrong screen. See `docs/DEMO.md`.
- **The demo mutates the seed, so order matters**: reset → `npx playwright test` →
  reset → demo. It books the day's open slots and signs the open encounter; after
  signing the chart is closed to the clinician who wrote it (G-84), so the smoke
  test that expects the encounter form fails on a demo-used database.
- **Access to a chart comes from an open treatment relationship.** Signing a visit
  ends it. This is why the patient page renders "nothing on this patient is visible
  to you right now" rather than an empty chart — an empty chart reads as "nothing
  wrong with this patient", which is the dangerous lie.
- **The encounter form carries `encounterId` and `expectedUpdatedAt`.** Without the
  first, every save minted a new encounter; without the second, two clinicians
  silently overwrote each other (G-65).
- **The e2e workflow is inactive by design** until `WUMI_SCHEMA_TOKEN` +
  `WUMI_SCHEMA_REPO` exist; it reports `::notice::` and skips rather than failing.


================================================================================
=== SOURCE FILE: AGENTS.md ===
================================================================================

# WUMI Project Memory — Investor Materials Program

## MANDATORY MEMORY PROTOCOL (every agent, every session, this directory)

1. **READ FIRST, before any work, in this order:**
   - `MEMORY.md` — durable project memory (facts, taste, infrastructure)
   - `SESSION_STATE.md` — what's in flight right now + resume checklists
   - `LOGS.md` — recent task history (skim latest entries)
2. **AFTER completing ANY task (non-negotiable):**
   - Update `SESSION_STATE.md` (mark done, move next steps up)
   - Append an entry to `LOGS.md` (date · task · result · commits)
   - Amend `MEMORY.md` only if durable facts/lessons changed
3. Working inside `wumi-health-launchpad/`? Its `docs/SESSION_STATE.md` holds
   website-deep state — read it too, and keep it in sync when you update root state.
4. Never fabricate: numbers must trace to `vault/02_verification/VERIFIED_FACTS.md`
   or `wumi-health-launchpad/docs/BUILD_FACTS.md`.
5. **UI, Brand, Motion & Cross-Platform Parity Constitution:** Every change to
   `wumi-health-launchpad/` (`wumihealth.com`), `wumi-platform/apps/hospital-web/`
   (`app.wumihealth.com`), `wumi-health/` (Flutter), or `vault/04_decks/` MUST obey
   `wumi-engineering-docs/02-engineering-constitution/07-UI-UX-BRAND-MOTION-AND-PARITY-RULES.md`.

---

## What this project is
Pitch-deck program for **Wumi Health** (Pakistan-origin digital health: clinic OS + patient-held consent-governed CNIC-anchored records + labs/pharmacy rails). $500K pre-seed SAFE, **$6.0M post cap** (locked 2026-08-26). All work in `vault/` (Obsidian vault — open this folder in Obsidian).
Also home of the **website** `wumi-health-launchpad/` (wumihealth.com, Vercel, React+Tailwind+shadcn).

## Current state (2026-08-26)
- **5 decks final** at `vault/04_decks/`: master + pk + mena + us-eu + africa-seasia (16pp each, HTML + PDF). Edit HTML → re-export via headless Chrome print-to-pdf.
- Deck review history: VC-reviewer pass 1 (5-6/10) → pass 2 (8/8/8/7) → brutal critique pass 3 (7/7/7/6.5, `vault/03_research/CRITIQUE_V3_1.md`) → all 26 fixes applied. Antler/50-deck gap analysis applied (`GAP_ANALYSIS_ANTLER_50DECKS.md`).
- **Single source of truth for every claim: `vault/02_verification/VERIFIED_FACTS.md`** — no number enters a deck without tracing there. Dead numbers (never resurrect): $275M PK SOM, $222M/$128M Y5 revenue, "breakeven 2026", 9–12mo runway, LTV:CAC 14.6x/43.5x, "<3%/mo churn".
- Canonical financial model: `FINANCIALS_VERIFIED.md` §3 ($36K→$1.06M rev, peak need ~$475K, EBITDA+ FY29, churn 15→10→8, KSA revenue FY27+).

## Founders (confirmed)
- **Muhammed Musa** — Founder & CEO, Ph.D. CS, all engineering. 51%.
- **Ayaz Ahmed Awan, MD** — Co-founder, 12+ publications (Annals of Medicine & Surgery, Cureus, JPMA), founded MCORP (profitable construction), 49%.
- Bootstrap: $20K ($10K each). Friends 15 yrs (3rd grade → A Levels). 3 devs recruited.

## Pending founder actions
1. Password rotation in `Users GW/Add new users.pdf` (leaked credential) — founder said "later" ⚠️
2. App screenshots (patient timeline / clinician encounter / lab inbox) → slides 3–4 — founder "will add later"
3. PK pricing decision (premium $1.5K+ vs local ~$150/yr competitors) — deferred
4. Accountant restatement of Sep-2025 audit ($0 equity vs 51/49) BEFORE data room
5. Collect 6 LOI documents
6. Score path to 9+: screenshots → first paying clinic → pilot outcome data → 2 named advisors → LOI quotes

## Key mechanics
- Rebuild variants: `/var/folders/28/ghdcqp2j5td9wyd4t5dxmd2m0000gn/T/opencode/build_variants.py` (reads master index.html, swaps slides 7–8 per region, renders PDFs via headless Chrome). May be gone after reboot — recreate if needed.
- PDF page count check: `python3 -c "import re; print(len(re.findall(rb'/Type\s*/Page[^s]', open('file.pdf','rb').read())))"` — mdls gives stale Spotlight counts.
- Investor target lists (tiered A/B/C): `vault/03_research/targets_*.md`. Bulk sheets (~1,400 rows) are name-only; rankings drew from ~120 structured entries.
- Data rules: never blend market-research firms; RAAST volume figures unresolved at SBP primary source (omitted from decks); India market = attribute GVR $14.5B '24.


================================================================================
=== SOURCE FILE: CURRENT-STATE.md ===
================================================================================

# WUMI — CURRENT STATE (vault, for another agent to continue)

**Date 2026-11-29.** Consolidated living snapshot. **Not** a replacement for `MEMORY.md`/`SESSION_STATE.md`/`LOGS.md` (root) or `vault/02_verification/VERIFIED_FACTS.md`. **No fabrication; NOT PRODUCTION; NOT COMMITTED; synthetic only; no PHI; no HIVE change; `wumi-health-launchpad` frozen read-only; `Desktop/Wumi` read-only.**

## Read first (for handoff)
1. `vault/02_verification/VERIFIED_FACTS.md` — **single truth.** 2. `vault/02_verification/FINANCIALS_VERIFIED.md` §3. 3. `MEMORY.md`,`SESSION_STATE.md`,`LOGS.md`. 4. `wumi-engineering-pack/WUMI-MASTER.md` (+ `wumi-engineering-pack/WUMI-MASTER.pdf`, sanitized copies, `wumi-engineering-pack/README.md`). 5. `wumi-platform/docs/{REMAINING,PRODUCT-READINESS-MASTER,constitution/01-CURRENT-STATE}`. 

## Product baseline
- **`wumi-platform`** `wumi-platform/apps/hospital-web`, main@**`e088a27`**; local supabase `:64321`/`:64322`. 
- **`wumi-health`** Flutter `main_dev`, main@**`e4ba776`**, `com.wumihealth.app.dev`, `android`+`ios`, local `:64321`/`:64322`. 
- **`wumi-health-launchpad`** `wumihealth.com`, **frozen read-only**. 
- **`wumi-hive`** main@**`6b88fb5`**, registry `:64330`, **separate + untouched + `af_ready:false`.** 
- local `:64322` product; `:64330` HIVE; no production; no commit. 

## What's done (verified)
**P-08 COMPLETE.** `/reception/register`,`clinic_admin`,`api_register_patient`,P-09,CNIC `^\d{13}$`,`normalizeCnic`,`not_*`,`invalid_cnic`,`cnic_matches_existing_record`,`already_active`,no merge,`ok=registered`,`sp.*`,`patient.register`,`p_request_id`. unit **31/31**,lint,build,e2e **4**;P-09 **11/11**. 
**P-12 backend 3.1 DONE + tested (local-only).** `20261126000199`,`20261126000200`,`20261126000201`,`patient_register`,`api_register_patient(p_request_id)`,`patient_registration_requests`,`idempotency_conflict`,encrypted claim,concurrency; pgTAP **13/13**. 
**`wumi-platform` reception→schedule→clinical Playwright 9/9.** `wumi-health` `flutter test test/core test/features/clinician` **+368**. 

## P-12 **NOT COMPLETE**
`patient_register_replay_test.dart` **`BLOCKED — TEST HARNESS`**. `AuthUnknownException`/`MissingPlugin`...`EmptyLocalStorage`,`gotrue curl 200`,`package:http` 400 no gotrue logs,`setSession`. Offline **partial** `patient_register`,`pendingSync`,`registerPatientOffline`. **Persistent restart + concurrency proven; NOT strict acceptance; no physical-device.** 

## Features P-01…P-10 done/partial; P-12 not. (`wumi-platform/docs/product-development`,`wumi-platform/docs/REMAINING`.)

## Boundaries (handoff)
`wumi-platform`+`wumi-health`; `:64322`;`:64330`; no prod; synthetic; no commits/branches/pushes; preserve working tree; `wumi-health-launchpad` frozen; `Desktop/Wumi` read-only; **no HIVE**; no RLS/auth/encryption/audit/identity weakening; no auto-merge; no PHI/secrets; no external cert; no fake clinical; P-12 `patient.register`+P-12 migrations **local-only**. 

## Blockers / open
P-12 `BLOCKED—TEST HARNESS`; `patient.register`+`20261126000199/00200/00201` not canonical-doc/not applied prod; physical-device; `wumi-platform/docs/REMAINING` `G-*`; **`$6.0M` locked vs `vault` cap TBD**; audit `$0` vs `$15K/$13K`+51/49+restatement; `wumi-health-launchpad/docs/BUILD_FACTS.md` absent; **root `MEMORY.md` `imcp_pat…` rotate**; P-06 external AI NOT authorized; HIVE live NOT activated. 

## Continue
Read `WUMI-MASTER.md`, pick smallest safe task. **Don't reopen P-12 auth cycle or claim P-12/P-12 green.**


================================================================================
=== SOURCE FILE: INDEX.md ===
================================================================================

# WUMI Investor Materials Vault — Master Index

**Built:** 2026-08-24 · **Ask:** $500K pre-seed SAFE · All figures trace to `02_verification/VERIFIED_FACTS.md`

## Current product state (handoff for another agent)
**`vault/CURRENT-STATE.md`** — living snapshot (P-08 complete; **P-12 NOT COMPLETE / `BLOCKED — TEST HARNESS`**; `patient.register`+P-12 migrations local-only; boundaries; blockers; read `wumi-engineering-pack/WUMI-MASTER.md`). Not production; nothing committed.

## Start here for advisor/DD orientation
**`../WUMI_ADVISOR_MEMO.md`** (root) — vision, plan, architecture, dated product state, exact nitpicks. Single source of orientation; supersedes unreconciled FAQ lineage in `04_decks/Wumi_VC_Answer_Bank.md`.

## Final Decks (`04_decks/`)
| Deck | File | Audience |
|---|---|---|
| **Master** | `master/wumi-master-deck.pdf` | Default send + in-person meetings |
| **Pakistan** | `pk/wumi-pk-deck.pdf` | PK funds: Sarmayacar, Indus Valley, Zayn, Fatima Gobi + PK angels |
| **MENA/KSA** | `mena/wumi-mena-deck.pdf` | GCC funds: Sanabil-class, Rasmal, Beco, Shorooq, Wahed |
| **US/EU (EM-thesis)** | `us-eu/wumi-us-eu-deck.pdf` | Fluent Ventures-class, healthtech funds with EM exposure |
| **Africa/SE Asia** | `africa-seasia/wumi-africa-seasia-deck.pdf` | EM funds with Africa/SEA portfolios |

Each deck folder also has editable `index.html` (open in browser → Cmd+P to re-export PDF).

## Investor Target Lists (`03_research/targets_*.md`)
Tiered A/B/C per region. **Note:** bulk sheets (~1,400 rows) are name-only — ranking drew from ~120 structured entries. Africa/SEA list is thinnest; needs dedicated sourcing pass.

## The Verification Chain
```
00_inbox/          152 extracted source docs (Desktop/wumi R&D)
01_claims/         527 claims extracted + ~70 conflict clusters
02_verification/   BUILD_FACTS · market_pk_mena · market_global_us_eu_asia_africa
                   COMPETITORS (34 profiled) · FINANCIALS_VERIFIED · VERIFIED_FACTS ← GATE
03_research/       DECK_STANDARDS · REJECTION_PATTERNS · targets_*
04_decks/          master + 4 regional variants (HTML + PDF)
```

## Before First Investor Send — founder checklist
1. **Rotate leaked password** (`Users GW/Add new users.pdf`) + redact file
2. **Fix books:** audit shows $0 equity vs 51/49 cap table — restate before data room
3. **Fill team slide placeholders** (name, bio, founding story) — all 5 decks
4. **Produce traction documents** (6 LOIs + 15 verbals) — data room
5. **Pick SAFE cap** (internal history: $3.5M / $5.0M post)
6. **Fix repo README** (still Flutter stub) before technical DD
7. Optional: ratify churn curve 15→10→8 and KSA pricing as hypothesis

## Known data rules (do not violate)
- Never blend market-research firms — quote one + name scope
- RAAST volume figures: unresolved at primary source — deck omits them deliberately
- India market: attribute GVR $14.5B '24 if cited
- Old-deck numbers ($275M PK SOM, $222M Y5 revenue, "breakeven 2026", 9–12mo runway, LTV:CAC 14.6x) are DEAD — do not resurrect


================================================================================
=== SOURCE FILE: LOGS.md ===
================================================================================

## 2026-12-01 — Perplexity Deep-Research Pack, 2026-12-01 Stack Briefing & Cross-Check Prompt
- **Deliverable:** Created [Wumi-Health-Stack-Briefing-2026-12-01.pdf](file:///Users/mac/Founder-OS/WUMI/Wumi-Health-Stack-Briefing-2026-12-01.pdf) (original Aug 2026 briefing untouched); expanded [WUMI_PERPLEXITY_RESEARCH_PACK](file:///Users/mac/Founder-OS/WUMI/WUMI_PERPLEXITY_RESEARCH_PACK) to **348 files** including `wumi-engineering-docs/`, `wumi-health/docs/`, and `wumi-platform/docs/`; updated [00_PERPLEXITY_PROMPT.md](file:///Users/mac/Founder-OS/WUMI/WUMI_PERPLEXITY_RESEARCH_PACK/00_PERPLEXITY_PROMPT.md) to enforce full cross-checking so the output is the sole source of truth.

## 2026-12-01 — `app.wumihealth.com` Global DNS & HTTPS TLS Live
- Issued Vercel TLS certificate (`vercel certs issue app.wumihealth.com`) and verified live production end-to-end: `https://app.wumihealth.com/login` returns **`HTTP/2 200`** with HSTS (`max-age=63072000`), `http://app.wumihealth.com/login` redirects `308` → HTTPS, and `https://wumihealth.com/login` redirects `307` → `https://app.wumihealth.com/login`.

## 2026-12-01 — Master Polish, Brand Kit, Unified Domain, Role Analytics, Patient Web Portal, Flutter 25-Module Parity, Deck v5 & 200/200 E2E Release (`2d5f7e3` / `6284ea6` / `245a462`)
- **Backend & Flutter (`Ayazx/WUMI-V1.01@2d5f7e3`, CI GREEN):** Shipped migration `20261202000215_role_and_patient_analytics.sql` (`api_get_role_analytics`, `api_get_patient_health_analytics`, `api_get_platform_analytics`) + 18-assertion pgTAP suite (**111 files / 1,853 assertions PASS**, double `demo-prepare.sh` idempotent); audited & upgraded all 25 Flutter feature modules + new `lib/features/analytics/` (`fl_chart`), installed official `WumiLogo.mark`, `WumiMotion` (`outExpo`), Show/Hide password toggles across all auth screens, Aurora login accent, and migrations `0209`–`0214` parity; added `scripts/check_ui_rules.sh` to CI. Verified: `check_ui_rules.sh` PASS, `flutter analyze` (0 issues), `flutter test` (**1,034 passed**, 1 skipped, 0 failed).
- **Webapp (`Ayazx/WUMI-Platform@6284ea6`, CI GREEN):** Installed official Wumi brand kit (`<WumiLogo variant="full"|"mark" />`), `FRAG_AURORA` WebGL2 hero shader on `/login`, `/login/mfa`, `/login/forgot-password`, `/login/reset-password`, `/register` (2-theme website lock pre-login, zero marketing copy, `← wumihealth.com`), live rotating Demo Authenticator TOTP (`GET /api/demo/totp`, strictly gated to `WUMI_DEMO_MODE=true` + `@wumihealth.dev`), top-level `Analytics` (`/dashboard`) multi-chart role hub, Break-Glass Review Queue (`/operations`), Provider Badge QR Modal (`/worklist`), complete **11-route Patient Web Portal** (`/patient/*` + `/api/patients/me/export` FHIR R4 + fail-closed middleware/layout isolation), and CI guardrail `scripts/check-brand-and-ui-rules.mjs`. Verified: `npm run lint` (0 errors, 380 PHI-clean, tokens + brand/UI rules PASS), `test:unit` (**41/41**), `next build --webpack` (**50/50**), `client-bundles.mjs` (**0/77 oversized**), `WUMI_DEMO_MODE=true npx playwright test` (**200/200 PASS**, 0 failures, 0 hydration/console errors, 0 `axe-core` WCAG 2.2 AA violations across all routes & all 4 themes). Deployed to Vercel production (`mcorpltc/wumi-workstation`, `dpl_CrazWmMWaYXTyNy3EYqxnNgRrVs5`, `READY`, aliased to `https://app.wumihealth.com`).
- **Website & Domain (`Ayazx/wumi-health-launchpad@245a462`):** Migrated all sign-in links from `.vercel.app` → `https://app.wumihealth.com/login` with live Dark/Light cross-subdomain theme handoff, smooth WebGL `uLight` lerp, official Wumi W mark icons, deployed to Vercel production (`dpl_EtQusDvjrqb4fSs23ag7ZdL3bkcm`, `READY`), and re-sealed `wumi-hive/config/website-freeze.sha256` (`ALL OK`).
- **Governance, Screenshots & Deck v5:** Created permanent constitution `wumi-engineering-docs/02-engineering-constitution/07-UI-UX-BRAND-MOTION-AND-PARITY-RULES.md` (linked in `AGENTS.md` & `MEMORY.md`); captured 14 application-ready 2× Retina product screenshots into `/Users/mac/Founder-OS/WUMI/product-screenshots/` (and `vault/04_decks/screenshots/`); synced `vault/04_decks/wumi_global_deck_v5.html` + re-exported `wumi_global_deck_v5.pdf` (**14 pages** verified). Local demo server left live on `http://localhost:3100` with rich 14-day dataset.

## 2026-12-01 — Product Demo Video Production Prompts (Agent + ElevenLabs)
- **Deliverable:** Authored [WUMI_DEMO_VIDEO_PRODUCTION_PROMPTS.md](file:///Users/mac/Founder-OS/WUMI/vault/04_decks/WUMI_DEMO_VIDEO_PRODUCTION_PROMPTS.md) containing: (1) ElevenLabs voice settings + 70s timestamped VO script (`00:00–01:10`) with hook, clinical workflow walkthrough, and zero technical DB jargon; (2) detailed Agent rebuild prompt requiring real Flutter Mobile App captures, real Web Workstation captures, 3D/2.5D camera motion, cursor/click animations, and audio sync.

## 2026-12-01 — 60fps 1080p Studio Intro Video Produced (`wumi-intro-video/`)
- **Deliverable:** Built Remotion project `wumi-intro-video/` and rendered [Wumi_Intro_2026.mp4](file:///Users/mac/Founder-OS/WUMI/wumi-intro-video/out/Wumi_Intro_2026.mp4) (`1920x1080`, `60fps`, `h264`, `60.0s`, `13.9 MB`) showcasing both the Flutter Mobile App and real 2x Retina Web Clinic Workstation screens, plus verified security posture (`40` RLS tables, `26` audit tables, `1,835+` DB assertions). Verified 6 preview stills visually and `ffprobe` output; no product code, DB, or website touched.

## 2026-12-01 — 90-Second Studio Intro Video AV Script
- **Deliverable:** Authored `vault/04_decks/WUMI_Intro_Video_Script.md` (`00:00–01:30` timestamped studio AV script with voiceover, Lagoon Ink/Tide/Acid Lime motion-graphics direction, SFX cues, and Web + Flutter Mobile capture checklist, grounded in verified facts). No product code, DB, or website touched.

## 2026-12-01 — Clinic Pilot Program LOI Template
- **Deliverable:** Authored letterhead-ready, non-binding clinic pilot Letter of Intent template (`vault/04_decks/WUMI_Clinic_Pilot_LOI_Template.md`, `.html`, Chrome-rendered 1-page A4 `.pdf` verified `PDF pages: 1`, and editable `.docx`) addressed to **Wumi Health (Private) Limited**, with clinic profile/OPD volume fields, zero-cost pilot terms, privacy/consent language, and signatory/stamp block for VC data-room LOI collection. No product code, DB, or website touched.

## 2026-12-01 — Principal Release Wave (`0214` + 6 pgTAP Suites + Hydration/A11y/Wiring) & 1,095-Line Master Polish/Parity/Audit Prompt
- **Backend (`wumi-health/`, uncommitted above `ce70a82`):** Added `20261201000214_longitudinal_timeline.sql` (`api_get_patient_longitudinal_timeline` + `get_patient_longitudinal_timeline`), extended `scripts/demo-seed-rich.sql` (break-glass, critical lab alert, pharmacy safety hold, 2 settlement batches; verified strictly idempotent across 2x `demo-prepare.sh`), added 6 pgTAP suites (`0209`–`0214`, 87 new assertions), and fixed `.github/workflows/ci.yml` `secret scan` 403 (`pull-requests: read`). Verified: `supabase test db` **`110 files / 1,835 assertions PASS`**, `flutter analyze` (0 issues), `flutter test` (**1,021 passed**, 1 skipped, 0 failed).
- **Frontend (`wumi-platform/apps/hospital-web/`, uncommitted above `5794f98`):** Fixed `/dashboard` React 19 Hydration Error `#418` (`<svg><title>` → `<desc>`), fixed all 4-theme `axe-core` contrast violations in `globals.css` / `patient-timeline.tsx` / `rails/page.tsx`, wired `api_get_patient_longitudinal_timeline`, Break-Glass step-up `<PasswordInput />` + focus return + inline error retry, `NotificationBell` persistent Critical Lab Acknowledge (`src/lib/notification-actions.ts`), `/rails?view=batches` + flat-header CSV, and `.github/workflows/ci.yml` `pull-requests: read`. Verified: `npm run lint` (0 errors, 330 PHI-clean, tokens clean), `test:unit` (**41/41**), `next build --webpack` (**33/33 routes**), `client-bundles.mjs` (**0/53 oversized**), full Playwright suite **138/140 PASS** (`route-health` 50/50, `clinical-release` 10/10, `settlements` 4/4; only 2 residual items: `/billing` `<dl>` a11y + `golden-path` `$` App ID regex).
- **Master Polish & Audit Prompt Authored:** Wrote `/Users/mac/Founder-OS/WUMI/WUMI_MASTER_POLISH_AND_AUDIT_PROMPT.md` (**1,095 lines**) grounded in live forensic findings (`home.html:804` stale `.vercel.app` link, verbatim `FRAG_AURORA` WebGL2 shader from `wumi.js:21-57`, uploaded official Wumi W mark SVG `#3db597`/`#073651`, full 25-module Flutter parity audit, Patient Web Portal `/patient/*`, `20261202000215_role_and_patient_analytics.sql`, anti-vibecode motion system, `wumi_global_deck_v5` sync, and permanent CI governance rules). `wumi-health-launchpad/` untouched.

## 2026-12-01 — Neon 100x Clinical Workstation UX Wave (`wumi-platform/apps/hospital-web/src/`)
- **Patient Timeline & Consent/Break-Glass:** Added `patient-timeline.tsx` (All/Encounters/Vitals/Labs/Rx/Consent filter pills + vertical timeline rail), `consent-breakglass-modal.tsx`, and `requestPatientConsent` (`api_request_consent`) / `triggerBreakGlass` (`api_break_glass_access`) on `/patients/[id]` (open & locked views).
- **Critical Lab Escalation & Pharmacy Safety Workbench:** Added SLA TAT indicators on `/lab` & `/lab/[orderId]`, `critical-ack-banner.tsx` (Critical/Abnormal analyte chips + 1-click Acknowledge), and enhanced `/pharmacy` Clinical Safety Posture banner, Contraindicated Hard-Stop cards, and 2-step Major Interaction override checklist preserving `<PasswordInput />` step-up gates.
- **Wumi Rails Settlement & Revenue Analytics:** Added daily Settlement Batches (`STL-YYYY-MM-DD`, Gross Collections, 2.5% Wumi Rails Fee, Net Clinic Payout, Reconciliation Status), `rails-settlement-controls.tsx` & `billing-export-controls.tsx` (non-PHI CSV export + `<PrintButton label="Print statement" />`), and `@media print` A4 statement headers on `/rails` & `/billing`.
- **Verified:** `npm run lint` (0 errors, tokens clean across all 4 themes, 313 PHI-log files clean), `npm run test:unit` (**41/41 passed**), `npx next build --webpack` (**33/33 routes**, 0 TS errors), strict file ownership (`wumi-health/`, `tests/`, `wumi-health-launchpad/` untouched; `FREEZE_ALL_OK`).

## 2026-12-01 — Greatest Demo Ever: Official 4-Theme Engine & Micro-UX Polish (`6a249b7`)
- **4-Theme Engine:** Added **Sky Clinical** (`sky`) and **Teal · Navy · Gold** (`navy`) alongside **Lagoon Ink** (`dark`) and **Clinic Paper** (`light`) in `globals.css`, `layout.tsx`, `theme-toggle.tsx` (4-theme sidebar popover picker), and `command-palette.tsx` (4 quick-switch actions).
- **Micro-UX & Shell Polish:** Shipped `<PasswordInput />` (Show/Hide eye + Caps Lock badge) across `/login` and step-up gates, `<CopyButton />` on Patient App ID / Invoice / Invite codes, smart 6-digit `<MfaCodeInput />`, collapsible 1-click Demo Accounts drawer on `/login`, `(shell)/loading.tsx` skeletons, dismissible `<Banner />`, `?` Keyboard Shortcuts modal, live facility clock pill, and `tests/demo-polish.spec.ts` (4 Playwright + axe WCAG AA tests).
- **Verified & Shipped:** `npm run lint` (0 errors, 308 PHI-log files clean, tokens clean), `npm run test:unit` (**41/41**), `npm run build` (**33/33 routes**), `npx playwright test` (**77/77 PASS**, 3.2m), visual screenshot QA of Sky Clinical, Teal·Navy·Gold, and Login reveal, `wumi-health-launchpad/` freeze `FREEZE_ALL_OK`. Pushed `Ayazx/WUMI-Platform@6a249b7` (`main` + `sprint/demo-and-audit-fixes`), deployed Vercel production `https://wumi-workstation.vercel.app` (`dpl_AtKsasPQRjCRhoYmnz8Sw4ESbkWt`, `READY`), and left local `:3100` live with rich 14-day demo data.

## 2026-12-01 — Demo-Day Dominance Sprint (`2b14401` / `cc0be86`) & 5-Deck Screenshot Upgrade
- **Rich Demo Seeder (`Ayazx/WUMI-V1.01@2b14401`):** Added idempotent `scripts/demo-seed-rich.sql` + `scripts/demo-prepare.sh` populating 14-day appointments/encounters, PKR 145K billing + PKR 3,625 Wumi Rails take, 80% lab & 78% pharmacy gauges, 30 vitals points, 9 consents, 27 audited reads, and pending *"Smile Center Dental Clinic"* org (`seed.sql` untouched; **104/104 pgTAP / 1,748 tests PASS**).
- **Frontend & E2E (`Ayazx/WUMI-Platform@cc0be86`):** Added `VitalsTrendStrip`, `SoapQuickFill`, `@media print` A4 Clinical Summary & Lab Report (`PrintButton`), `/queue` Today/Tomorrow/date switcher, `tests/next-wave.spec.ts` (4 tests), and fixed `dashboard/page.tsx` + `vitals-trend-strip.tsx` mappings caught during visual QA. Verified: `lint` (0 errors, 302 PHI-log files clean), `test:unit` (**41/41**), `build` (**33/33 routes**), `playwright test` (**73/73 PASS**).
- **5 Pitch Decks Upgraded:** Captured 2x Retina rich-data screenshots into `vault/04_decks/assets/`, embedded 3-up live workstation showcase into Slide 4 of all 5 decks (`master`, `pk`, `mena`, `us-eu`, `africa-seasia`), and re-exported all 5 PDFs (verified **16 pages** each).
- **Shipped:** Pushed `main` + `sprint/demo-and-audit-fixes` to GitHub, redeployed Vercel production `https://wumi-workstation.vercel.app` (`dpl_EeKZP766HU1CuS8VTGHt6CstMv76`, `READY`), verified `wumi-health-launchpad/` freeze (`FREEZE_ALL_OK`), and left local demo server live on `http://localhost:3100` with rich 14-day demo data loaded.

## 2026-11-30 — Next-Wave Health OS Development & Demo Dominance Sprint (`bc590e9` / `4e277a7`)
- **SQL Analytics (`Ayazx/WUMI-V1.01@bc590e9`):** Added `20261130000208_facility_dashboard_metrics.sql` (`api_get_facility_dashboard_metrics`) + 6-assertion pgTAP test (`facility_dashboard_metrics_test.sql`). Verified `demo-reset.sh && npx supabase test db` (**104 files / 1,748 tests PASS**).
- **Frontend (`Ayazx/WUMI-Platform@4e277a7`):** Shipped Executive Dashboard (`/dashboard`) with pure-SVG charts/gauges, global `Cmd+K` Command Palette (`command-palette.tsx`) + Notification Bell (`notification-bell.tsx`), Doctor EHR forms (Vitals, ICD-10 Diagnoses, Lab/Pharmacy facility selectors) + `/worklist` Cancel Order, Lab Released Results History + Lab/Pharmacy Hold & Reject/Decline, `/staff/[userId]` step-up password-gated permission overrides + Role Permission Catalog, Reception copyable App ID badge, and `/schedule` → `/queue` `?date=` pass-through.
- **Verified Post-Edit & Deployed:** `npm run lint` (0 errors, 300 PHI-log files clean, design tokens clean), `npm run test:unit` (**41/41 pass**), `npm run build` (**33/33 routes**), `npx playwright test` (**69/69 pass**, incl. all axe WCAG AA checks & 7-role golden path), visually inspected screenshots in Lagoon Ink & Clinic Paper, `wumi-health-launchpad/` freeze `FREEZE_ALL_OK`. Pushed `main` + `sprint/demo-and-audit-fixes` to GitHub and deployed Vercel production `https://wumi-workstation.vercel.app` (`dpl_FB6wvipYbfRFFHBNK1RMYZjE4nv9`, `READY`). Local demo server live on `http://localhost:3100`.

## 2026-11-30 — GitHub Push & Vercel Production Deployment (`wumi-workstation`)
- Fast-forwarded `main` and pushed both `main` and `sprint/demo-and-audit-fixes` to GitHub: `Ayazx/WUMI-Platform@da3c136` and `Ayazx/WUMI-V1.01@4674390`.
- Deployed `wumi-platform/apps/hospital-web` to Vercel production (`mcorpltc/wumi-workstation`, `dpl_6RsmdyXfVnMH1Tin1DFyRJZNRN37`, `READY`) → live at `https://wumi-workstation.vercel.app` (`https://wumi-workstation-i016inwbj-mcorpltc.vercel.app`). `wumi-health-launchpad/` untouched.

## 2026-11-30 — Complete Wumi Health OS Web Suite, Blueprint, PostCSS Fix & Visual QA
- Authored `wumi-engineering-docs/01-architecture/WEB_PRODUCT_BLUEPRINT.md` (mapped from 72 Flutter screens + `UX-PATTERNS.md` + `Wumi-Health-Stack-Briefing`), installed `lucide-react` + `@tailwindcss/postcss`, added `postcss.config.mjs` (fixing uncompiled Tailwind under `next build --webpack`), built the shared Health OS UI Kit (`PageHeader`, `SectionCard`, `StatGrid`, `EmptyState`, `NavLinks`), and upgraded all 25 routes via 4 parallel suite builders.
- Visually inspected 9 rendered screenshots in both **Lagoon Ink** (dark) and **Clinic Paper** (light) themes, fixed `SubmitButton` opacity transition for axe contrast, and verified post-edit: `npm run lint` (0 errors, 293 PHI-log files clean), `npm run test:unit` (**41/41 pass**), `npx next build --webpack` (**31/31 routes**), `npx playwright test` (**69/69 pass**, 2.6m), `wumi-health-launchpad/` freeze `ALL OK`. Local server live at `http://localhost:3100`.

## 2026-11-30 — Lagoon Ink / Clinic Paper UI Overhaul & Full 69-Test E2E/A11y Verification
- Ported Wumi website design system (**Lagoon Ink** dark + **Clinic Paper** light) into `hospital-web` (`wumi-platform@7f8636c` on `sprint/demo-and-audit-fixes`): `globals.css` dual-theme tokens + AA/AAA `.bg-accent` contrast rule, zero-FOUC `ThemeToggle`, 248px left-sidebar shell (`shell.tsx`, `nav.tsx`), split `/login` & `/login/mfa`, rim-elevated `workspace-ui.tsx`, 2-column EHR chart (`/patients/[id]`), upgraded `Banner`/`StatusBadge`/`SubmitButton`, and after-hours slot resilience in `golden-path-all-roles.spec.ts`.
- Verified post-edit: `npm run lint` (0 errors, 288 PHI-log files clean), `npx tsc --noEmit` (0 errors), `npm run test:unit` (**41/41 pass**), `npx next build --webpack` (**31/31 routes**), `npx playwright test` (**69/69 pass**, incl. axe color-contrast, 2.5m), `wumi-health-launchpad/` freeze `ALL OK`. Demo DB reset and local server started on `http://localhost:3100`.

## 2026-11-30 — Role-Based Workspaces, Organization Onboarding & Staff Invite Build
- Authored `wumi-engineering-docs/01-architecture/ROLE_WORKSPACES_AND_ORG_ARCHITECTURE.md` and executed a 5-worker parallel build across `wumi-health` and `wumi-platform` (`sprint/demo-and-audit-fixes`).
- **Backend (`wumi-health`):** Added `20261130000207_organizations_and_staff_invites.sql` (`public.organizations`, `facilities.organization_id`, `public.staff_invites`, 6 RPCs) + `organizations_and_staff_invites_test.sql` (14 assertions).
- **Frontend (`hospital-web`):** Built 6 distinct role workspaces on `/` (`src/components/workspaces/*`), role badge in `shell.tsx`, `/onboarding/register-organization`, `/staff`, `/platform`, `errors.ts` copy, and `tests/role-workspaces-and-org-onboarding.spec.ts`.
- **Verified Post-Edit:** `demo-reset.sh && npx supabase test db` (**103 files / 1,742 tests PASS**), Flutter `analyze` (0 issues) + `test` (**197/197 pass**), `hospital-web` `lint` (0 errors, 287 PHI-log files clean), `test:unit` (**41/41 pass**), `next build --webpack` (**31/31 routes**), `playwright test` (**69/69 pass**, 2.5m), `wumi-health-launchpad/` freeze `ALL OK`. Committed locally; no pushes; `:64330` untouched.

## 2026-11-30 — Dual-Track Multi-Agent Sprint (7-Role Demo Golden Path + Track B Worktrees)
- Checkpointed `P-01`–`P-12` + `BATCH-01`–`BATCH-07` on `sprint/demo-and-audit-fixes` (`wumi-health@3e71997`, `wumi-platform@a5b5ef6`) and executed 5 parallel subagents across Track A (Demo) and Track B (isolated worktrees).
- **Track A:** Built `tests/golden-path-all-roles.spec.ts` (7 connected roles end-to-end on one new patient), added `G-18` short-TTL fail-closed capability cache (+4 unit tests), and polished `G-04` A4/80mm thermal receipt print CSS. Verified post-edit: `demo-reset.sh && npx supabase test db` (**102 files / 1,728 tests PASS**), `hospital-web` `npm run lint` (0 errors, 272 PHI-log files clean), `npm run test:unit` (**41/41 pass**), `npx next build --webpack` (**28/28 routes**), `npx playwright test` (**67/67 pass**, 2.3m), `wumi-health-launchpad/` freeze `ALL OK`.
- **Track B:** Committed `feat/g27-g32-p12` (`766a8eb` in `.worktrees/wumi-health-g27-g32-p12`: `G-27`, `G-32`, `P-12`; `flutter analyze` 0 issues, `flutter test test/core/` **192/192 pass**) and `feat/g41-e06-security` (`7da67dd` in `.worktrees/wumi-health-g41-e06`: `G-41` break-glass/two-person approvals + `E-06..E-10` tenant DEK registry + 20 pgTAP assertions). No pushes; `:64330` untouched.

## 2026-11-30 — Fix Sprint (`BATCH-01`–`BATCH-07`) completion & full multi-stack verification
- Remediated all 35 confirmed audit findings across `wumi-health` (SQL migrations + Flutter) and `wumi-platform` (`apps/hospital-web`), including follow-up fixes for `api_update_emergency_contact` (`20261126000205`), `api_get_lab_order_detail_unbudgeted` (`20261126000206` preserving `authz.rate_limit`), `lab/[orderId]/page.tsx` provisional draft loading, and Playwright E2E specs (`facility-context`, `reception-registration`, `smoke`, `operations`, `verification`, `write-path`). Pre-fix diffs backed up in `scratch/pre_fix_backup/`.
- Verified post-edit: `scripts/demo-reset.sh && npx supabase test db` -> **Files=102, Tests=1728, Result: PASS**; `hospital-web` `npm run lint` (0 errors, 272 PHI-log files clean), `npm run test:unit` (**37/37 pass**), `npx next build --webpack` (**28/28 routes**), `npx playwright test` (**66/66 pass**, 2.7m); `wumi-health` `flutter analyze` (0 issues) & `flutter test test/core/ test/features/clinician/clinician_register_test.dart` (**197/197 pass**); `wumi-health-launchpad/` freeze checksums `ALL OK`. No commits/pushes made; `:64330` untouched.

## 2026-11-29 — Read-only end-to-end audit of `wumi-platform/apps/hospital-web/src/`
- Inventoried all routes in `src/app/` (`(shell)/**`, `/billing/[id]/receipt`, `/api/**`, `middleware.ts`, `login/**`, `unavailable`, `auth/signout`) and traced UI -> Server Action -> `wumi-health` SQL RPC -> `src/lib/errors.ts` / redirects against `wumi-engineering-docs/02-engineering-constitution/`.
- Ran `npm run lint` (0 errors, 2 warnings; tokens clean, 259 files PHI-log clean) and `npm run test:unit` (31/31 pass). Read-only on `wumi-health`, `wumi-platform`, `wumi-health-launchpad`, `wumi-hive`; no DB reset, commit, push, or HIVE touch.
- Identified 16 confirmed findings across S1–S3 (`G-82` contraindication mismatch, `/patients/[id]` draft wipe on save, `/lab` & `/pharmacy` ignored `claimed:false`, `wumi_active_org` bypass on ID-keyed routes + `LIMIT 1` RPCs, `/patients` 404 & unreachable `/visits/[id]`/`/reception/register`, `/reception/register` `already_active`/lost `claim_code`/P-09 stub, raw CNIC in URL & `back` open redirect, uncaught `NoActiveFacilityError`, silent RPC/table error drops, 20+ missing `errors.ts` codes, `partialPrefetching` `Date.now()` prerender error in `e2e-p08-reception-register.log`, `/api/**` middleware redirect, `perm_catalog` 3x multiplier, missing `loading.tsx`/`error.tsx`, dead `mergeDuplicate`).

## 2026-11-29 — Complete multi-agent code-level dev audit (`task-121`)
- Ran 6 parallel specialist code-audit lanes + 1 Principal Adversarial Critic (`scratch/code_audit_raw.json`, `scratch/code_audit_final.json`, artifact `CODE_AUDIT_REPORT.md`) across `wumi-health` and `wumi-platform`.
- Directly verified `npm run lint` (0 errors, 2 warnings, 259 PHI-scan clean), `npm run test:unit` (31/31 pass, 2 typeless warnings), `git status -s` across repos, `git ls-files .env`, and product-development logs (`e2e-p08-reception-register.log`, `e2e-money-parity.log`); cross-referenced sandbox-blocked `:64322` / `flutter` outputs from specialist lanes and verified all citations in source.
- Result: **CONDITIONAL NO-GO FOR RELEASE** — **35 confirmed bugs** (1 S0, 26 S1, 6 S2, 2 S3), 9 false positives/overstatements rejected (including `api_unmerge_patient` already migrated in `149`, `G-32` optional idempotency in `134`, `G-82` fail-closed DB hard-stop, `TestWidgetsFlutterBinding` root cause of `patient_register_replay_test.dart` HTTP 400), and **7 parallelizable Fix Sprint Batches (`BATCH-01`–`BATCH-07`)**. Zero product code, DB, HIVE (`:64330`), or website modified.

## 2026-11-29 — World-class engineering audit, system-design upgrades & finalized `wumi-engineering-docs/` suite
- Ran a 7-domain parallel multi-agent audit (`audit_results.json`, `ARCHITECTURE_AND_ENGINEERING_AUDIT.md`) against `WUMI_Company_Brief.pdf` and `wumi-engineering-pack/`, followed by a 4-architect principal system-design upgrade (`principal_upgrades.json`) and 5-author build (`task-65`).
- Created separate parent documentation directory `/Users/mac/Founder-OS/WUMI/wumi-engineering-docs/` (29 files, 2,898 lines, 0 placeholders) organized into `README.md` + 4 clean pillars:
  - `01-architecture/` (9 docs): `SYSTEM-ARCHITECTURE.md`, `PLATFORM-MAP.md`, `OFFLINE-FIRST-ARCHITECTURE.md`, `WORKSTATION-SHELL-AND-READ-MODELS.md`, `CLINICAL-WORKFLOWS-AND-SAFETY.md`, `IDENTITY-AND-COUNTRY-ADAPTERS.md`, `INTEROP-FHIR-AND-TERMINOLOGY.md`, `AI-ARCHITECTURE.md`, `DESIGN-SYSTEM-AND-UX.md` (unified 4-theme design system: Lagoon Ink, Clinic Paper, Sky Clinical, Teal·Navy·Gold + Cyan·Peach note; G-23 DTCG pipeline; G-24 Urdu/Arabic RTL; clinical desk ergonomics).
  - `02-engineering-constitution/` (7 docs): `00-MISSION-AND-FOUNDATION.md` through `06-QUALITY-AND-AI-CONSTITUTION.md` (reconciled DB-11 vs SQL-02 authority-check-first, G-32 payment idempotency, G-18 read-RPC rate limits, G-41 `super_admin` break-glass, G-85 deny-override subset rule, G-82/G-68 contraindication governance, E-06..E-10/G-79/G-66, G-20/G-05/G-52, 7-layer test pyramid, AI safety).
  - `03-compliance-and-regulations/` (5 docs): `GDPR-AND-PAKISTAN-PDPB.md`, `HIPAA-AND-HITECH-COMPLIANCE.md`, `SOC2-TYPE-II-READINESS.md`, `DATA-MIGRATION-AND-RETENTION-GUIDE.md`, `REGIONAL-HEALTH-REGULATIONS.md` (PK, KSA/MENA, EU/UK).
  - `04-engineering-handbook/` (7 docs): `ONBOARDING-AND-STACK.md`, `LOCAL-DEV-AND-DEMO-RUNBOOK.md`, `CAPABILITY-MATRIX.md`, `ARCHITECTURE-DECISIONS.md`, `GAP-REGISTER-AND-BACKLOG.md` (reconciled `P-03`/`P-07`/`P-08`/`P-10` collisions), `TEST-REGISTRY-AND-CI.md`, `PRODUCTION-READINESS-AND-LAUNCH-PLAYBOOK.md`.
- `wumi-engineering-pack/`, `wumi-health-launchpad/`, product DB (`:64322`), HIVE registry (`:64330`), and git commits untouched.

## 2026-11-26 — agent-loop verified check s1-2459471d

- Created `wumi-hive/state/af-real-agent-loop-mwwlnbdo/06-ai/agent-work-s1-2459471d.txt` containing exactly `verified s1-2459471d` (20 bytes, no newline). `bash -c 'shasum -a 256 agent-work-s1-2459471d.txt'` → `b7d3fe5cfb320a224cc20d87cb25ea6945249656d1187cd855653844ceea4d3e`. No product/site/deck change; no commit.

## 2026-11-26 — agent-loop verified check s1-b080823a

- Created `wumi-hive/state/af-real-agent-loop-mwwlnbdo/06-ai/agent-work-s1-b080823a.txt` containing exactly `verified s1-b080823a` (20 bytes, no newline). `bash -c 'shasum -a 256 agent-work-s1-b080823a.txt'` → `6b84b9f8b114e7e5bd9333e5e852d9d49b7b1bd3afdf8366fcd6c0f4fef51b2b`. No product/site/deck change; no commit.

## 2026-11-26 — agent-loop verified check s1-534619cd

- Created `wumi-hive/state/af-real-agent-loop-mwwlnbdo/06-ai/agent-work-s1-534619cd.txt` containing exactly `verified s1-534619cd` (20 bytes, no newline). `bash -c 'shasum -a 256 agent-work-s1-534619cd.txt'` → `e25d1995f4b5f1fdafa4259ba68d337fc34921b18b295f24e32b09978ed1927e`. No product/site/deck change; no commit.

## 2026-11-26 — agent-loop verified check s1-cde9a76d

- Created `wumi-hive/state/af-real-agent-loop-mwwlnbdo/06-ai/agent-work-s1-cde9a76d.txt` containing exactly `verified s1-cde9a76d` (20 bytes, no newline). `bash -c 'shasum -a 256 agent-work-s1-cde9a76d.txt'` → `f6335538c4f955ecc8b5f63e6c27ed27b1607e5f5fd7a3263f18f576efb6196b`. No product/site/deck change; no commit.

## 2026-11-24 — WAVE-1 WI-004 verified after authorized reset

- Chief restored seeded state (192 migrations, 8 memberships, 94 pgTAP files / 1,635 assertions; only pre-existing fhir_export golden drift remains). Ran exact command `cd wumi-hive/workspaces/lane-rails-web/wumi-platform/apps/hospital-web && npx playwright test tests/write-path.spec.ts` → 5 passed (49.3s), including `/rails shows settlement states and a reconciliation report`.
- WI-001 zero-change clean at e088a27 (contract v2 ruling, no code). WI-031 approved. No push, no website, no main.

## 2026-11-19 — MASTER-009 Founder accepted MASTER-008; durable registry DSN fixed

- Independent QA + security REJECTs on first readiness doc remediated: false service-role claim corrected; 95→94 pgTAP; 14 broken `docs/operations/REMAINING.md` paths; FHIR migration `20261117000169`; G-26 reopened (column wiring absent, `column_cipher.dart:11-13`); two-device test relabelled as outbox status primitives (single in-memory DB, test-local callback, no Supabase/handset) and token self-assertions removed. 3/3 Dart tests pass.
- Tracked tasks created for G-27/G-41/G-26. Chief filed `hive_chief_report` through its real session. Founder evaluated, recorded decision `40a3d74b...`, issued G-27 follow-up `f1b31fe8...`, filed PENDING escalation for named clinical safety officer + override policy (G-82/G-68), no restricted action.
- Found DSN split: 18 HIVE MCP processes on reset-prone product DB :64322 while Founder used :64330. Reconciled 6 reports/1 task/1 event, pinned DSN in 11 configs, fixed stable port map, restarted all 11 servers; end-to-end write verified on :64330; product `db reset` left registry intact.
- Clean-reset gates: 94 pgTAP files / 1,635 assertions; Flutter 1,017 PASS +1 skipped; Playwright 58 PASS; control room PASS. Commits: health `e4ba776`, platform `e088a27`, hive `6b88fb5`. No deploy, no production data, website untouched.

## 2026-11-18 — WUMI-DD-HIVE: 36-document corporate diligence data room built

- Established separate WUMI-DD-HIVE: 43 registered document/control sessions, 15-window detached tmux control room, 3,284-file SHA-256 source baseline, evidence/canonical/review registers, central PDF factory with page-number overlay.
- Discovery wave: source discovery, Deck V5 forensic audit, evidence register, canonical facts, numerical reconciliation. Found $10M cap lineage, HealthPlix doctors-vs-clinics unit error, stale gap statuses (G-03/G-10/G-19/G-43/G-79/G-31), and an upstream "net cash-positive" error in FINANCIALS_VERIFIED §3 (source left untouched; recorded in DD output).
- Produced all 36 substantive PDFs: legal, corporate, privacy/data governance, clinical safety, security, architecture, quality, IP, commercial, financial, future governance. Every document drafted by its own session and independently reviewed; REJECTs on dd-20, dd-26 and dd-27 were corrected and re-reviewed.
- Output: WUMI_CORPORATE_DUE_DILIGENCE/ (PDFs in numbered domain folders; HTML sources in _control/html; registers in 00_HIVE_CONTROL). Final audit COMPLETE: 00.7 report + dd-15 data-room index built; 49 PDFs pass acceptance sweep; all registers reconciled; internal release PASS WITH CONDITIONS. Post-audit: four cross-document contradictions reconciled in DD output (HealthPlix doctors, EHDS dual-date/Q18, 183-vs-187 dated counts, G-19/G-43/G-79 rows); affected PDFs rebuilt and sweep re-run clean. Independent recheck found residual stale gap-status text in 03.6/06.2/00.7/05.3 plus a 187-vs-191 scan-count note in 07.3; corrected, eight PDFs rebuilt, 49/49 sweep clean.
- Source integrity: no DD agent modified source files. Concurrent engineering changed REMAINING.md and OUTBOX-DB-CONCURRENCY.md; root LOGS.md/SESSION_STATE.md updated by protocol.

## 2026-11-18 — 05-frontend base correction for MASTER-006

- Chief flagged base mismatch: old hive/05-frontend HEAD 1031d41 vs integrated main. Preserved old worktree as backup (full patch + 39 file copies in /private/var/folders/28/.../opencode/wumi-master006-backup). Created fresh worktree wumi-hive/workspaces/05-frontend/wumi-platform-m006 on branch hive/05-frontend-master006 from origin/main HEAD 66bc3d40b48886ce5bf8b984af56f96f4fc604c2 (includes Phase 2 shell 9f38a24).
- Reapplied MASTER-006 semantic changes only (not file moves): facility-selection.ts, facility-context.ts helpers, 7 pages + 7 actions + worklist route, tsconfig, 2 test files. No commit, no push.
- Re-verified on new base: 16 unit tests pass, lint clean (1 pre-existing warning), build green with 27 unchanged routes. DB-backed Playwright still not runnable here.

## 2026-11-18 — 05-frontend MASTER-006 authoritative selected facility (uncommitted)

- Added lib/facility-selection.ts (pure selectFacility + NoActiveFacilityError) and extended lib/facility-context.ts with selectedFacility(), requireActiveFacility(), selectedFacilityDetail(). Replaced all seven page-level facilities.limit(1) reads and all listed implicit/client-forged org sources (billing/patients/lab/pharmacy/schedule/operations/reception actions, worklist page, api/v1/worklist route) — no client org input remains.
- Tests: scripts/facility-selection.test.mjs (7 pure tests: two orgs, forged cookie, revoked membership, zero/multi, refresh, named refusal) + tests/facility-context.spec.ts (3 Playwright: forged query, forged cookie, refresh persistence). tsconfig gained allowImportingTsExtensions for Node TS test imports.
- Proof: node --test on both unit files = 16 pass / 0 fail; npm run lint clean (1 pre-existing warning); npm run build green, 27 routes unchanged. Playwright DB-dependent tests not runnable in this environment (fresh server sign-in 'fetch failed'; shared 3100 stale). No commit/push.

## 2026-11-17 — 05-frontend ADR-0016 Phase 2 shell (uncommitted, IN PROGRESS)

- Worktree wumi-platform branch hive/05-frontend. Moved 17 protected pages into app/(shell) route group; URL map unchanged. Created components/shell.tsx + (shell)/layout.tsx (one Nav, one main wrapper, facility selector); removed Nav/main wrappers from all 17 pages; deleted local Shell() in lab/[orderId] with back-link preserved; receipt stays outside group and nav-free. Added lib/facility-context.ts (cookie wumi_active_org, active org from api_get_my_facilities) and lib/facility-actions.ts (switch validates membership, clears 4 context cookies, revalidatePath layout, redirect /). Added tests/shell-roles.spec.ts (6 role direct-access tests).
- Proof: npm run lint green (1 pre-existing warning), npm run build green with unchanged 27-route map, 9 dashboard-nav unit tests pass, static counts: 0 Nav/0 main/0 local Shell in pages, 0 Nav imports in receipt.
- Unproven: 6 Playwright role tests could not run — fresh server on 3101 fails sign-in with 'fetch failed' against local Supabase; shared 3100 server is a stale build. Page-level facilities.limit(1) reads remain, so facility switch changes nav/context but not each page's data source. No commit/push.

## 2026-11-17 — 05-frontend MILESTONE 003 device baseVersion (uncommitted)

- Worktree: wumi-hive/workspaces/05-frontend/wumi-health, branch hive/05-frontend (chief moved it from a nested path). New lib/core/outbox/base_version.dart (patient-scoped patients.updated_at capture in microseconds, per-patient cache, enqueue wrapper); modified outbox_database.dart (encrypted _patient_id envelope, rebasePendingAfter scoped per patient), outbox_provider.dart (strip metadata from RPC params + rebase later same-device writes after accepted/already_recorded), and six production enqueue sites. New test/core/outbox_base_version_test.dart (6 tests).
- Chief review applied: version read is filtered by patient id and cache keyed by patient; explicit sequencing rebase after each accepted replay with same-device test; another patient's and another device's stale baselines are never rewritten.
- Proof: flutter analyze No issues; flutter test full suite 1008 passed / 1 skipped / 0 failed. No commit, no push. HIVE bus tool unavailable since catalog reset, so messages cannot be delivered.

## 2026-11-17 — 05-frontend Phase 1 nav registry (ADR-0016, uncommitted)

- After C-6/C-7 prerequisites landed in 03-backend worktree (migrations …0186 capabilities 16/16, …0188 api_get_my_facilities 9/9, delta-only rolled-back proof), 01-chief authorised Phase 1. 02-architecture set the boundary: helper + 15-key registry + capability-aware Nav only; no layout/route/per-page Nav removal (Phase 2).
- Files on `hive/05-frontend`: new `src/lib/dashboard-nav.ts` (single active-org source = `api_get_my_facilities()`, strict 15-key capability read, nav registry), modified `src/components/nav.tsx` (capability-aware links + persistent 'No facility selected' state), new `scripts/dashboard-nav.test.mjs`. Prior `src/app/outbox/page.tsx` unchanged.
- Proof: 9 node:test tests PASS; `npm run lint` green; `npm run build` green; rendered stub scenarios — clinic 7 links, pharmacy 3 links, zero/many/null-caps all show no-facility state with zero links; typed /lab hidden but RPC refusal copy intact; receipt still 0 Nav imports; no hex outside globals.css.
- Backend RPC …0188 remains uncommitted in its worktree; full DB-20 gate NOT claimed. Everything on 05-frontend uncommitted, no push; merge sequencing with 01-chief pending.

## 2026-11-17 — 05-frontend Stage 8: /outbox staff desk prototype (uncommitted)

- ONE new file on `hive/05-frontend` worktree: `apps/hospital-web/src/app/outbox/page.tsx` — G-12 frontend polish, admin/hospital-ops archetype. Server-side read via `api_get_outbox_status()`; empty/error/data states; Banner, Button, StatusBadge and globals.css tokens only. Refresh server action revalidates `/outbox`.
- No shared edit: no route, nav, layout, globals.css, UI primitive or public-site file changed. Per-page `<Nav/>` retained per C-6 hold; ADR-0016 §6 registered the page for later shell migration.
- Proof: `npm run lint` green (1 pre-existing warning in `tests/schedule-recovery.spec.ts`); `npm run build` green with placeholder Supabase env (`/outbox` listed as dynamic); rendered HTML captured against a local no-credential stub — 2 queue rows, pending/failed badges, warn banner. No commit, no push; left uncommitted for founder review per 01-chief.

# LOGS — append-only task log

> Agents: after completing ANY task, append one entry here (date, task, result,
> files/commits touched). Never rewrite history — append at the top.

## 2026-11-29 — Read-only SQL schema & live Postgres (:64322) security/constitution audit
- Audited `wumi-health/supabase/migrations/` (198 migrations through `20261126000201`) and live `:64322` `pg_proc`/`pg_policies`/`information_schema` metadata against `wumi-engineering-docs/02-engineering-constitution/`. Product repos, `:64322` data, `:64330` HIVE registry, and git state untouched.
- Confirmed `SECURITY DEFINER SET search_path = ''` across all 238 `public.api_*` RPCs, `api_revoke_user_sessions` super_admin join fix (`159`), and optional `G-32` payment idempotency (`134` + `payment_idempotency_test.sql`). Found S0/S1/S2 gaps: `api_ai_prompt_resolve`/`history` unauthenticated + `PUBLIC`/`anon` execute grants on 14 RPCs, DB-11 authority-order violations across payment/admin/chart RPCs, `G-41` global `super_admin` reach, `G-85` unguarded `deny` branch, `G-18` failing `rate_limit_coverage_gate()` + 20-RPC audit-log blind spot + 300/h `perm_catalog`, `G-79`/`E-07` unbound `claim_code_cipher`, stray `observations` `DELETE` & 51 tables with `anon`/`authenticated` write grants, and 4 tables failing `audit_trigger_gate` + `api_register_patient` failing `tenant_rpc_gate`.

## 2026-11-29 — Consolidated WUMI Engineering Handbook (8 docs)
- Created `wumi-engineering-docs/README.md` and 7 practical handbook documents under `wumi-engineering-docs/04-engineering-handbook/` (`ONBOARDING-AND-STACK.md`, `LOCAL-DEV-AND-DEMO-RUNBOOK.md`, `CAPABILITY-MATRIX.md`, `ARCHITECTURE-DECISIONS.md`, `GAP-REGISTER-AND-BACKLOG.md`, `TEST-REGISTRY-AND-CI.md`, `PRODUCTION-READINESS-AND-LAUNCH-PLAYBOOK.md`).
- Synthesized from `principal_upgrades.json`, `audit_results.json`, `wumi-engineering-pack/` (`README.md`, `WUMI-MASTER.md`, `REMAINING.md`, `PRODUCT-READINESS-MASTER.md`, `constitution/`, `operations/`, `product-development-and-root-docs/`). Resolved `P-03`/`P-07`/`P-08`/`P-10` ID collisions, tagged Nov 25–26 local sprint items `[LOCAL-ONLY / UNCOMMITTED]`, and standardized `WUMI_SCHEMA_TOKEN`. No product/website/HIVE code changed; no commits.

## 2026-11-29 — Canonical `01-architecture/` engineering docs authored
- Wrote 4 finalized specs in `wumi-engineering-docs/01-architecture/`: `IDENTITY-AND-COUNTRY-ADAPTERS.md`, `INTEROP-FHIR-AND-TERMINOLOGY.md`, `AI-ARCHITECTURE.md`, and `DESIGN-SYSTEM-AND-UX.md` from `principal_upgrades.json`, `audit_results.json`, `wumi-health-docs/DESIGN-SYSTEM.md`, and `wumi-health-launchpad-docs-readonly/DESIGN_SYSTEM.md`. No code, DB, or git commit touched.

## 2026-11-29 — Compliance & Migration Engineering Guides
- Wrote 5 regulatory, compliance, and migration guides in `wumi-engineering-docs/03-compliance-and-regulations/` (`GDPR-AND-PAKISTAN-PDPB.md`, `HIPAA-AND-HITECH-COMPLIANCE.md`, `SOC2-TYPE-II-READINESS.md`, `DATA-MIGRATION-AND-RETENTION-GUIDE.md`, `REGIONAL-HEALTH-REGULATIONS.md`) grounded in `principal_upgrades.json`, `audit_results.json`, `wumi-platform-docs/decisions/*`, and `compliance/*`, marking `[IMPLEMENTED]` vs `[LOCAL-ONLY]` vs `[PENDING ENGINEERING]` vs `[PENDING LEGAL]` vs `[PENDING GOVERNANCE]`. No product code, DB, HIVE, or website touched; no commit.

## 2026-11-26 — s1-5f0d7608 verified check
- Created `wumi-hive/state/af-real-agent-restart-mwxepxbc/specialist/agent-work-s1-5f0d7608.txt` containing exactly `verified s1-5f0d7608` (20 bytes, no trailing newline). `bash -c 'shasum -a 256 agent-work-s1-5f0d7608.txt'` = `05e7f89029151a330e0698c2ec499dbe38f0ad40b59a9d51de7e36ca318b0df5`. Restart objective 4 / restart-check-4. No code/repo/deck/site change; no commit.

## 2026-11-26 — s1-8a9f3753 verified check
- Created `wumi-hive/state/af-real-agent-restart-mwxepxbc/specialist/agent-work-s1-8a9f3753.txt` containing exactly `verified s1-8a9f3753` (20 bytes, no trailing newline). `bash -c 'shasum -a 256 agent-work-s1-8a9f3753.txt'` = `80d260e7773de981b4b67327d2b26ddf79fff0bfcb634dfec9995137dc54e2dd`. Restart objective 3 / restart-check-3. No code/repo/deck/site change; no commit.

## 2026-11-26 — s1-ec231930 verified check
- Created `wumi-hive/state/af-real-agent-restart-mwxepxbc/specialist/agent-work-s1-ec231930.txt` containing exactly `verified s1-ec231930` (20 bytes, no trailing newline). `bash -c 'shasum -a 256 agent-work-s1-ec231930.txt'` = `dd1972a8cc338afd1a282f7a3b31b3be7bf9f2d3558c67bc258b5c3aa794b530`. Restart objective 2 / restart-check-2. No code/repo/deck/site change; no commit.

## 2026-11-26 — s1-0cb0189a verified check
- Created `wumi-hive/state/af-real-agent-restart-mwxepxbc/specialist/agent-work-s1-0cb0189a.txt` containing exactly `verified s1-0cb0189a` (20 bytes, no trailing newline). `bash -c 'shasum -a 256 agent-work-s1-0cb0189a.txt'` = `fc4842ba786bf44f9e2dcf8ef17c9cd618be9405ff3b2c090df0837d1d3d09db`. Restart objective 1 / restart-check-1. No code/repo/deck/site change; no commit.

## 2026-11-26 — agent-loop verified check s1-e90c16cd
- Created `wumi-hive/state/af-real-agent-loop-mwwjrbx7/06-ai/agent-work-s1-e90c16cd.txt` containing exactly `verified s1-e90c16cd` (no trailing newline). `shasum -a 256` via bash = `5bc06259b5e3b355b560782ed6c946db3136976366d8143ccb82c46dcbab192a`. No code/repo/deck/site change.

## 2026-11-26 — agent-loop verified check s1-c13bd014
- Created `wumi-hive/state/af-real-agent-loop-mwwjrbx7/06-ai/agent-work-s1-c13bd014.txt` containing exactly `verified s1-c13bd014` (no trailing newline). `shasum -a 256` via bash = `dd6a2b1fa5952443ee5474d02ae0a1c777e5376fc3bbfe2344414bc8b61acad4`. No code/repo/deck/site change.

## 2026-11-26 — agent-loop verified check s1-c78dea9d
- Created `wumi-hive/state/af-real-agent-loop-mwwjrbx7/06-ai/agent-work-s1-c78dea9d.txt` containing exactly `verified s1-c78dea9d` (no trailing newline). `shasum -a 256` via bash = `1b612c7ffa4e72de39c1c4b58f97f7dcb1177ca42a0a8d68d1e9f46e0264b0a5`. No code/repo/deck/site change.

## 2026-11-17 — ADR-0016 Phase 2: clinical nav review (07-clinical)

- Assignment from 01-chief: review doctor/clinical navigation under capability nav; ensure encounter, orders, results, addenda, worklist, patient chart remain reachable. Report delivered via HIVE bus (no new file requested). Chief's baseline: lint clean, 42 Playwright PASS — not re-run by me.
- Findings: (HIGH) `/visits/[id]` addenda/signed-note route has no nav link and no link from any page — typed URL only; `visits` capability is true for doctor but has no NAV_LINKS entry. (HIGH) zero/multi-facility clinician gets zero nav links via `visibleLinks(null)` (C-8 facility selector still absent) — worklist and all downstream clinical surfaces undiscoverable. (MED) `/worklist` still passes `p_organization_id: null` (C-3). (MED) orders/results/addenda depend entirely on Worklist → patient chart. (MED) capability RPC charges `perm_catalog` 300/h on every nav read; budget unmeasured. (MED) no doctor-specific nav test — dashboard-nav.test.mjs is all(true)/all(false) only; capability pgTAP asserts doctor worklist but not patients/visits.
- No code, no tests run, no push, no website/main touched.

## 2026-11-17 — MILESTONE 003: clinical review of offline conflict (07-clinical)

- Assignment from 01-chief: review that conflict resolution cannot silently overwrite patient records; define two-clinician behaviour and human-resolution scenarios. Delivered `wumi-platform/docs/clinical/OFFLINE-CONFLICT-CLINICAL.md` (232 lines) on `hive/07-clinical`; no code/SQL, no commit, no push.
- Core finding: OFF-01/OFF-02 prohibit clinical writes from ever entering the outbox; the guard protects only the four non-clinical eligible ops (identity/consent/self-asserted facts). Stale replay is refused, preserved, never auto-retried (ADR-P05-02). Live defect is *detection*: `baseVersion = 0` at enqueue means no conflict check today; G-27 stays PARTIAL. Two-clinician encounter saves are already fail-closed on the workstation via `encounter_conflict` (G-65), but mobile does not send the version.
- Flagged without fixing: `/outbox` desk cannot adjudicate (no payload/no patient id/cannot replay); clinician review roles absent (G-63/G-68); ADR-0017 not present in worktree; real-device proof and cached-read marker marked [UNVERIFIED]. No new clinical doctrine; all rule IDs verified against constitution, all table pipes clean. No test suites run (document-only).

## 2026-11-17 — HIVE Stage 8: clinical dashboard workflow map (07-clinical)

- Task 05a73ec1 from 01-chief. Delivered `wumi-platform/docs/clinical/DASHBOARD-WORKFLOWS.md` on branch `hive/07-clinical` (worktree `wumi-hive/workspaces/07-clinical/wumi-platform`). No code/SQL, no commit, no push.
- Five role dashboards anchored to DB roles (`clinic_admin`, `nurse`, `doctor`, `lab_technician`, `pharmacist`) from ACCESS-CONTROL.md §2; login emails are DEMO.md only; patient stays a separate surface per 02-architecture. Nav deferred to their ADR; map is permission-labelled, not a hardcoded nav.
- Each workflow row names its source doc (05-HEALTHCARE / 07-INTEGRATIONS) + rule ID and an implemented/partial/planned status with named test evidence. Verified all 74 rule IDs exist in constitution and all cited test/doc paths exist. No clinical rule invented; no tests executed (document-only).
- Recorded seven source contradictions (stale G-10/G-03/G-77/G-83 rows, PATIENT-IDENTITY §4 merge mechanics vs ADR-0012, FHIR export doc staleness); only live clinical gap is G-82 contraindication override policy needing a named safety officer.
- Coordination: asked 02-architecture to confirm the five-role set; reply confirmed and aligned naming/permission constraints.

## 2026-11-17 — Outbox blocker A closed (P-05 / G-27, task c8385059)
- Migration `wumi-health/supabase/migrations/20261117000187_outbox_version_bump.sql` re-defines five eligible RPCs (api_grant_consent, api_revoke_consent, api_add/update/delete_my_asserted_fact) with a `patients.updated_at = now()` bump after a successful write. Token definition in `authz.outbox_current_version` unchanged; no back-compat branch, no Dart edits. Renumbered from 186 to free that slot for 03-backend C-6.
- Added `supabase/tests/outbox_version_bump_test.sql` (11 assertions: each RPC succeeds and changes the microsecond token). Local gate: `npx supabase db reset` (head 187) → `npx supabase test db` = 88 files / 1577 assertions PASS; migration re-run clean. Initial 5/11 failure was diagnosis error, not code: tests hit local stack still at head 185.
- ADR-0017 added to shared ADR file (ADR-0016 reserved by 02-architecture). Transaction-start-time caveat recorded. No commit/push. Blocker B and Flutter capture remain open; G-27 still UNPROVEN end to end.

## 2026-11-17 — Final advisor-facing company brief delivered as PDF

- Founder rejected the earlier Markdown memo format/content twice. Final deliverable is root `WUMI_Company_Brief.pdf` (15 pages), typeset from temp HTML via headless Chrome. Formal plain English, no financial figures/projections, no references, no verification labels, no founder information.
- Content: purpose, long-term vision, five areas of potential, full system-by-system engine catalogue with how each works, end-to-end clinic journey, current position, known constraints, three longer-term directions, advisor asks.
- Three parallel fact-finding flows (component catalogue, founder ledger, vision/potential) fed the draft; all meta/attribution content stripped per founder instruction. Layout inspected via rendered pages; PDF text scanned clean for banned terms.
- Superseded `WUMI_ADVISOR_MEMO.md` deleted. MEMORY.md + SESSION_STATE.md updated. No repo code or decks changed.

## 2026-11-17 (cont.) — Backend completion program COMPLETE, all gates green
- Six lanes + five fresh verifiers + two CIOS critics. Critical auth findings closed in migration 181;
  table-returning wrapper bug closed in 185; golden fixture, hardcoded card token, planner ordering and
  stale refusal copy corrected.
- Clean reset → pgTAP 87/1566 PASS → lint + production build → Playwright 42 PASS → reset → demo 15/15.
  Dart 1002 PASS (1 skipped). ADR-0014/0015 filed; gap register §14 authoritative; REMAINING reduced.
- Pushed: Ayazx/WUMI-V1.01 and Ayazx/WUMI-Platform.

## 2026-11-18 — directive 004: ADR-0016 Phase 2 accepted

- Baseline captured (lint clean, 42 Playwright PASS). Route group (shell) with 17 pages; receipt outside; Nav mounted once; facility switch context clearing.
- QA rejected twice; fixed tautological deepRefusal, vacuous receipt test, wrong keyboard label, added real cross-tenant fixture, owner/receptionist DB cases and a real switch-cookie test. Security APPROVED; QA APPROVED.
- Measured from clean reset: 91 pgTAP files/1617 assertions, 55 Playwright, lint/build, website freeze, control room PASS.
- Pushed wumi-health + wumi-platform; both clean. No production deploy, no website change.

## 2026-11-17 (cont.) — directive 003: visible control room + offline sync accepted

- Launched 10 visible interactive panes in Ghostty/tmux WUMI-HIVE attached to the existing 10 servers/sessions; verified identity + session per pane (control-room-health PASS). No duplicate servers/agents.
- Fixed real setup defect: team 05 had no Flutter worktree; created/moved it; QA test built and executed after team 09 stalled.
- Security REJECTED first integration (H1 guard/target split, M1 token leak, M2 ambiguous patient); fixed with migration 0189 + client order; same reviewer APPROVED. QA REJECTED simulated guard test; added production-callback test; same reviewer APPROVED.
- Integrated and pushed: wumi-health (sync loop), wumi-platform (docs + roadmap Phase 2 scheduled), wumi-hive (control room + registry auto-restore).
- Measured: 90 pgTAP files/1606 assertions, 1013 Flutter tests, analyze clean, website freeze PASS, control room PASS. No production or website changes.

## 2026-11-17 (cont.) — directive 003: visible control room launched, sync milestone in progress

- Launched Ghostty + tmux WUMI-HIVE with 10 visible interactive panes attached to the existing servers/sessions; verified identities and attached session ids (control-room-health PASS). No duplicate agents.
- Fixed real setup deficiency: team 05 had no wumi-health worktree; created and moved it to the correct isolated path before assigning Flutter device work.
- Assigned milestone 003 to all teams; integrated reviewed docs from 03/04/07 and pushed. Team 05 device implementation verified locally (1008 Dart tests, analyze clean) but held unintegrated: QA two-device test and security verdict not produced after timebox.
- HIVE repo 4e2126d (control room); platform docs pushed. No production or website changes.

## 2026-11-17 (cont.) — directive 002: verified integration, not just activity

- Collected structured status from 10 HIVE leads; inspected 14 team branches; found 03-backend implementing while assigned read-only and 04 leaving files in main (disclosed) — both corrected/absorbed.
- Independent QA found replay token bump on `already_recorded` and duplicate super_admin rows; independent security found …0187 clobbering the `staff_state_change` wrapper. All fixed with assertions.
- Integrated and pushed: wumi-health (capability RPC, facility list, outbox version bump), wumi-platform (nav, /outbox, ADRs, docs). HIVE repo at 2507550.
- Final measured: 90 files/1604 assertions pgTAP, 1002 Dart, 42 Playwright, website freeze PASS. No production changes.

## 2026-11-17 (cont.) — WUMI HIVE built and validated
- Discovery audit delivered; timestamped verified backup + website freeze baseline created before any change.
- Built wumi-hive-mcp (11 tools) routing through native OpenCode APIs to 10 persistent sessions; local `hive` schema for persistence; 14 worktrees; beam-free/hy4-flash-free assigned by use case.
- Validation PASS: cross-session + cross-team delivery, task/review/blocker/broadcast/decision, persistence, server recovery, backup restore, website freeze.
- Dashboard ecosystem integrated as an addendum to the existing IMPLEMENTATION-ROADMAP on hive/01-chief only; main repos untouched.
- Stage 8 product tasks assigned to all teams. Docs: wumi-hive/docs/{HIVE-ARCHITECTURE,VALIDATION}.md.

## 2026-11-17 — Backend completion program: full run in progress
- Six builder lanes dispatched with disjoint migration ranges; orchestrator owns all DB commands and pushes.
- Critical security fix (migration 181, 9 pgTAP assertions): NULL-facility membership grant closed;
  authorship requires active + in-facility membership; addenda are author-only; narrow visit read no
  longer carries other-lab results or other-clinician addenda. Found by CIOS security critic.
- Gate fixes: check-phi-logs + check-tokens self-test on every run and fail on planted violations;
  PHI gate now fails closed when migrations are absent; CI wired with WUMI_SCHEMA_REPO_TOKEN (secret must be created).
- Reception: URL-driven "verified" claim removed; badge shows provider/date or "Not checked".
- Evidence: processor verified_at no longer claims a fake human check; export notice + 5 new lineage cases.
- P-13 policy note delivered, code unchanged, G-82 BLOCKED on a named clinical safety officer.

## 2026-11-17 — Advisor memo delivered; five-agent verification, premise corrected

- Delivered root `WUMI_ADVISOR_MEMO.md` (~3,900 words): vision, plan, architecture, dated product state, 17 ranked nitpicks (4 BLOCKER), advisor work plan, source map. Single doc representing Wumi for legal/patent/data advisor review.
- Ran 5 parallel verification agents: product repos (measured 167 migrations / 78 pgTAP / ~1434 assertions / ~39 Playwright, Nov census), local+external vector evidence (UN/EUR-Lex/CDC/PubMed/ICRC grades), adversarial advisor audit, vault doctrine/claim reconciliation, live legal/IP/data research. One vault agent failed at provider level; relaunched narrower and completed.
- Founder's three-vector premise corrected: (A) cross-border portability already in GLOBAL_DECK_SPEC + v5 as "portability", not missing — reframe as traveler/diaspora segment; (B) surveillance already over-claimed, incl. "national biosecurity surveillance layers" (v5:1111,1146) — delete, zero code behind it; (C) war-zone absent from current material except 2020 brainstorm line, humanitarian records loss documented but no research-layer link — unsupported as stated.
- BLOCKERs verified in source: "cryptographically anonymized" (MEMORY.md:34) vs PRIVACY.md P-10/G-47; VC Answer Bank second financial lineage ($95M FY30 vs canon $1.056M); audit $0 equity vs 51/49 + leaked credential.
- Corrected MEMORY.md line 34 + added advisor-memo section; updated SESSION_STATE.md. No deck/website/repo code changed.

## 2026-11-13 — Workstation closes the clinical loop; eight gaps closed or corrected

- **Product repos only** (`wumi-health` app+DB, `wumi-platform` workstation). No deck or
  website changes this session.
- **The demo is now end to end, 15 asserted steps**: order → result → sign/release →
  dispense (with per-finding ack) → bill → pay → receipt → **sign the visit**
  (`apps/hospital-web/scripts/demo-walkthrough.mjs`, runbook `docs/DEMO.md`).
- **A visit could never be signed from the workstation** — the action existed, no screen
  called it — so every patient accumulated open encounters. Fixed, and signing now says
  honestly that the chart closes to the clinician who signed it (**G-84**, needs a
  decision: an author should be able to read their own signed note).
- **Also found and fixed:** the Save-encounter form never posted `encounterId`, so every
  save minted a NEW encounter instead of updating the open draft.
- **Gaps closed:** G-65 (optimistic lock), G-67 (analyte must belong to the panel), G-55
  (a dead API used to send every desk to the sign-in page; now `/unavailable`), G-75
  (colour literals fail `npm run lint`; found 3 real violations), G-25 (no client wrote
  `provenance` at all — release and visit-create now leave a row).
- **Gaps corrected, not built:** G-59 (no step-up window exists; the real defect was 34
  refusal codes with no sentence — a wrong password read "Something went wrong") and
  G-78 (the Flutter app has no payment surface, so "the app still sends no key" described
  a caller that does not exist).
- **ADR-0012 written** (proposed): a patient merge is a recorded relationship, no row
  moves or is deleted, reads resolve, writes to a merged row are refused.
- Measured: 145 migrations · 59 pgTAP files / 1281 assertions · 29 Playwright tests ·
  999 Dart tests (1 skipped) · 15 demo screenshots. Both repos pushed.
- **Order matters:** `db reset` → `npx playwright test` → `db reset` → demo.

## 2026-09-11 (cont.) — Research-workflow prompt for UNKNOWN_FACTS_REGISTER
- User brief: prompt for real-time web research resolving all 18 register items;
  max credibility, no hallucinations; no-answer → precise reproducible estimation.
- Delivered `vault/02_verification/PROMPT_UNKNOWN_FACTS_RESEARCH.md`: anti-
  hallucination protocol (live-fetch only, no snippet/paywall/memory citations,
  A–E grading, two-source rule, excluded-source list), estimation protocol
  (5-rung ladder + mandatory equation/inputs/range/dominant-risk block, D-grade
  labeled `[est.]`), track split (W: items 01–10+15 web-resolvable; D: 12–13
  decision-support packages; F: 11/14/16/17/18 founder-only, no searches),
  per-item briefs with gold-answer spec + strategy + estimation fallback,
  per-item output spec (incl. VERIFIED_FACTS append-blocks marked PENDING HUMAN
  SPOT-CHECK — agent never edits VERIFIED_FACTS directly), self-QA incl. 3-URL
  spot-audit, deliverables = UNKNOWN_FACTS_RESOLVED.md + updated register +
  append-blocks + search-trail appendix.
- NEXT: fire prompt at deep-research agent; founder spot-checks dossier before
  any placeholder in GLOBAL_DECK_SPEC becomes a number.

## 2026-09-11 (cont.) — GLOBAL_DECK_SPEC fired and delivered
- Fired PROMPT_GLOBAL_DECK_SPEC.md at agent; read 11 ground-truth vault files
  (VERIFIED_FACTS, BUILD_FACTS, FINANCIALS_VERIFIED, COMPETITORS, both market
  files, WHY_NOW_DOCTRINE, DECK_STANDARDS, REJECTION_PATTERNS, GAP_ANALYSIS,
  CRITIQUE_V3_1, VC_REVIEW_V3/MASTER, COMPETITOR_PRICING).
- Delivered `vault/04_decks/GLOBAL_DECK_SPEC.md`: 14-slide spec, paste-ready copy
  per slide, evidence tables w/ vault paths, layout + speaker notes + objection
  pre-empt per slide. Cover A/B decided: primary "The patient is the
  interoperability layer", runner-up "ABDM as a product". Market slide: layered
  cells, counted sum $52–103M from verified rows; $8–15B envelope register-gated.
  One attribution correction vs master prompt: $288.55B is Grand View Research
  (vault), not "GlobalData" — cited GVR per named-firm rule.
- Created `vault/02_verification/UNKNOWN_FACTS_REGISTER.md` — 18 items with
  candidate sources + blocks-which-slide (US ARPU, EU solo-share, WHO physician
  count, India/SEA/Africa practice anchors, KSA cell re-derivation, ABHA IDs,
  PK data regs, 3rd adapter, LOI docs, PK/KSA pricing, frame asset, ESOP, audit
  restatement, password rotation, time-box dates).
- Counter-agent gauntlet run inline, all PASS: IC partner (weak-yes to meeting-1,
  8 questions, flip conditions), tech DD (claim/constraint table, dead-number
  sweep zero hits, RPC/masking/AES-256 constraints honored), GTM operator (funnel
  honest via model churn, LOI posture defensible, PK premium pricing = #1 GTM
  risk). Accepted-risk log D-1…D-7 (owner founder). Self-QA checklist all [x].
- NEXT: build deck from spec once REGISTER-11 (LOI docs), REGISTER-12 (PK
  pricing), REGISTER-15 (ESOP) close or founder defers per Appendix D.

## 2026-09-11 (cont.) — Global deck pivot: CIOS + master spec prompt
- User pivot call: generalize Pakistan-first pitch to a global thesis (one record
  architecture, gov-ID-anchored patient-held records, telehealth/HMIS/EHR/AI layer).
  ONE global deck version replaces regional decks; global TAM/SAM/SOM + competitors
  + moats; strict no-hallucination with UNKNOWN-FACTS REGISTER for gaps.
- CIOS run (3 agents, serial): positioning specialist (custody framing — "record
  belongs to the clinic, not the patient"; purpose sentence locked; "pitch the grid,
  sell one cell"; never claim "one global health system"; ABDM-as-product framing),
  market/moat specialist (layered-cell bottom-up TAM $8–15B defensible; custody×scope
  quadrant; "one moat (rails), one building (adapters), two named-not-claimed"),
  counter-VC critic (IC PASS memo: 6 kill reasons, 8 meeting questions; condition —
  pivot is earned via wedge-cell evidence; most dangerous sentence identified:
  switching-cost inevitability claim).
- Deliverable: `vault/04_decks/PROMPT_GLOBAL_DECK_SPEC.md` — one-shot master prompt
  producing `GLOBAL_DECK_SPEC.md` (14-slide canon synthesizing Sequoia/YC-Hale/
  Antler/JPM/Pear/Speedrun-memo doctrine + locked CIOS decisions + mandatory
  three-agent counter review: IC partner, technical DD, health GTM operator).

## 2026-09-10 (cont.) — Track A site v2 COMPLETE, Track B blocked
- **Track A hand-built site v2 finished 5/5 + browser-verified.** Files:
  `docs/design-system/site/v2/{index.html, src/app.ts, src/ink.ts, src/site.css, tsconfig.json}`.
  `src/ink.ts` regained exported `mountInk()` (vgpu `init→surface→effect→clock→frameLoop`,
  pointer lerp .06, reduced-motion single `frame()`, `ink-fallback` on no-WebGPU).
  `site.css` full Lagoon Ink token block; `index.html` 10 sections (header/hero/acid
  stats band/problem rows/rails SVG/consent demo/thesis DL/trust/closing/footer).
  Verified chrome-devtools localhost:8092: tsc clean, vite build green (CSS 9.5kB /
  JS 151kB gzip 48kB), IO 7/7 reveals, header hide+scrolled, consent 2→deny→toggle,
  ink 1440×900 no fallback, 0 console errors, 390px no overflow, anchors clear header.
  Fixes: dead `.scrolled` wired; `html:not(.js)` reveal fallback; scroll-margin anchors;
  favicon+OG meta; hero inline-style removed. Shots `/tmp/wumi-v2-shots/`.
- **Lesson:** headless Chrome `--dump-dom`/virtual-time doesn't drive IntersectionObserver
  (false 0-5/7) — verify IO via chrome-devtools MCP `evaluate_script`, not DOM dump.
- **Track B** run1 (63f34270) succeeded but 0 artifacts — agent asked instead of built.
  Relaunch blocked: open-design MCP dropped from session (daemon healthy on 127.0.0.1:54931).
  Sharpened prompt saved `WUMI/.od_batch/trackB_relaunch_prompt.md` — fire after MCP reconnect.

## 2026-09-11 (cont.) — CIOS brainstorm + two master one-shot prompts
- CIOS room ran (visual/motion, brand/voice, vgpu tech, critic). Parallel batch hit 429; retried serially.
- Locked direction: "quiet ownership"; hero = consent ledger that writes itself (toggle precipitates hashed block, revoke severs downstream nodes); Seal rule (acid once); guilloché security-print STATIC ≤8% (fluid rejected); ONE WebGPU effect (consent-gate seam, state-change, zero idle); scroll-scrubbed chain w/ mask-wipe; editorial asymmetry; motion budget 1 shader / 2 animated regions per viewport.
- Voice: rotating section-opening grammar; hero "The patient decides who sees what. Denial always wins."; ONE primary CTA (investor proof to footer); binary verbs; real-time-stamped ledger chrome; granular status exactly "Live"/"In flight". User calls: one CTA path, problem register agent-decided via voice tests, one effect only.
- Deliverables: `wumi-health-launchpad/docs/design-system/prompts/MASTER_PROMPT_DESIGN_SYSTEM.md` (elite full design system 1-shot) + `MASTER_PROMPT_HOME_PAGE.md` (home page 1-shot). Rationale spec: `wumi-health-launchpad/docs/superpowers/specs/2026-09-11-wumi-sexiest-site-direction.md`.

## 2026-09-11 (cont.) — Instatic moved ports
- Stopped old Instatic `bun run dev` instance on `:3001` / `:5173`.
- Restarted from `/Users/mac/instatic-founder-os` with `PORT=3002 VITE_PORT=5174`.
- Verified API/public/editor HTTP 200; updated `tools/instatic.py` MCP URL to
  `http://localhost:3002/_instatic/mcp`. Editor client remained in loading state during
  reconnect, so live MCP bridge is not yet connected (`siteConnected:false`).

## 2026-09-11 — Instatic Home v3 rework
- Started Instatic from `/Users/mac/instatic-founder-os`: editor `:5173`, API/public `:3001`,
  SQLite `.tmp/dev.db`. Signed in editor as `ayaz@wumihealth.com`; editor bridge connected.
- Reworked Home inside Instatic, replacing empty canvas: Linear-style near-black surface ladder,
  Fraunces/Geist/Geist Mono tokens, product-first consent ledger hero, real Clinic OS encounter,
  immutable audit chain, CNIC/QR card, rails diagram, consent demo, dossier, founders, CTA.
- Added 183 scoped CSS rules via `site_apply_css`; added `wumi-runtime.js` via
  `site_write_code_asset` because Instatic strips inline scripts. `site_publish` published 3 pages.
- Browser proof on public `:3001`: runtime ready; consent 2 scopes → toggle 1 → deny all 0;
  1360 desktop and 390 mobile no overflow; CTAs 44px; console no errors. No external commit.

## 2026-09-10
- **Parallel site-build session (interrupted mid-build, state saved).** Goal: new
  B2B marketing site from 52-component grammar + vgpu hero; two tracks.
  - Track A (hand, `docs/design-system/site/v2/`): Vite+TS+vgpu 0.4.1 scaffolded,
    `npm i --legacy-peer-deps` OK. DONE: `src/ink.ts` (WGSL ink-field shader — fbm
    + domain warp, Lagoon palette, acid filament, pointer halo, scrollFade),
    `src/app.ts` (IO reveals, header hide/show, consent-matrix demo logic).
    LOST in file shuffle: `mountInk()` renderer fn (must live in ink.ts; pattern
    recorded in SESSION_STATE). MISSING: site.css, index.html, tsconfig — resume
    list in SESSION_STATE.md.
  - Track B (OpenDesign, opencode/kimi-k3): run `63f34270-3757-47ab-ab8f-6078a0b3dc9e`
    (project wumi-site-opendesign) launched with full brief; status unknown at
    session end — poll first next session.
  - vgpu API fully learned (effect set/uniforms/frameLoop/clock/surface; `npx vgpu
    examples` gallery). Gradient example pulled as renderer pattern.
  - User course-correction: existing wumihealth.com + uncommitted hardening diff
    deprioritized — do not continue that work.
  - Cleanup: empty `docs/design-system/product/` noted as removable leftover.

## 2026-09-09 (wave 7 + hardening)
- **Component library COMPLETE 52/52** (wave 7: foundations-reference, layout
  primitives, split-button, password, combobox, slider, date-picker, sidebar,
  context-menu, lightbox, filter-chips, content-frames). Final sweep clean.
- **Website hardening pass** (later deprioritized): ds/ kit, Contact real submit +
  submit-contact edge fn + contact_messages migration, /demo revived, dead pages
  deleted, logo glow removed. tsc/lint/build green. UNCOMMITTED in launchpad tree.
- Supabase project found INACTIVE (paused) — backend deploy deferred.

## 2026-09-08
- Components 15-28 built + verified (CIOS-designed wave). Carousel 08 anchor
  unification fix; queue-table 11 rebuilt as CSS subgrid. Index updated to 28.

## 2026-09-08
- **Premium component library built (14 components + index).** Clinic Editorial
  variant-02 locked as design-system base. Files: `wumi-health-launchpad/docs/design-system/components/01..14 + index.html`.
  All browser-verified via DevTools (anims, IO reveals, keyboard, focus traps).
  User feedback loops applied: 01 made reversible on scroll-back; 02 reveal button
  de-slopped (conic glow → flat hairline meter); 09 NaN count bug fixed.
  Craft rules locked: scroll-wired motion (IO+rAF), flat hairlines, no gradient washes.
  vgpu HeroInkCanvas deferred to site repo (needs bundler). Free-model OD batch dead
  (kimi 50 fails, z-ai stalls) — hand-build path is the active one.

## 2026-09-06
- z-ai glm-5.3-free canary run through OpenDesign: runs cancel/fail (~16 min stall).
  Default-model resolution bug found: "default" = stale kimi-k3 in opencode config →
  fixed by setting opencode.json model = tokenrouter/z-ai/glm-5.3-free.

## 2026-09-04
- **v3 Wumi-originals batch LAUNCHED (05:35 PKT).** User rejected all tech-brand clones → v2 driver killed, 25 files archived to `docs/design-system/_archive_clone_batch/`. CIOS x3 brainstorm (trust/roots/motion) → 27 original slugs, spec `docs/superpowers/specs/2026-09-04-wumi-original-27-design.md`, user approved. Driver `.od_batch/od_batch_v3.py` (no designSystem, skills frontend-skill+emilkowalski-motion+theme-factory, ling, 2 lanes). 0/27, lanes on 01+02.
- **v3 RERUN on kimi-k3-nvidia (00:26, 27 originals, fresh state).** Enhanced prompt adds
  craft-bar section (line-heights, transitions, signature motif). Project naming aligned
  to codex style. Next decision point: batch done → compare to codex-01..10 standard.
- **Craft grade rule (measure, not vibes):** skip colors/flex checks. Grade only:
  ≥120 line-height custom classes · ≥8 section-scoped transition patterns · one
  signature motif user can name in one word. Fails any → slop.
- **Shell self-kill lesson:** `ps aux | grep <pattern>` matches own bash cmdline when pattern appears in earlier args (cp). Anchor with `awk '/[p]at/ && /python/'` before kill — and even that self-matches if `python` appears in args. Use `pgrep -f` + explicit pid whitelist.
- **Variant batch rebuilt + producing.** OpenDesign app crash-loop diagnosed (fresh 0.21.1 install missing `Contents/tarballs` → npm ENOENT; daemon random ports). Workarounds: isolated better-sqlite3 build copied into `prebundled/daemon/node_modules`, durable driver `.od_batch/od_batch_v2.py` (dynamic port, disk harvest, 2 lanes, retries).
- **Model verdicts (evidence in `.od_batch/batch.log`):** kimi-k3 = stalls/empty assistant in-harness AND bare CLI on big prompts; z-ai/glm-5.3-free = step-0 stall; **ling-3.0-flash-fin-free = WORKS** (~10-15 min/variant, writes artifact). Batch switched to ling.
- **11 new variants landed (08–18)** + 07 earlier = 12 total this session; 19/20 in flight; 21–27 queued. Codex quota still dead (Oct 2).
- Projects registry: empty after daemon restart is normal — project dirs persist on disk; MCP create_project still works.

## 2026-09-02
- **Memory protocol formalized** — MEMORY.md + SESSION_STATE.md + LOGS.md at WUMI root;
  CLAUDE.md mirrors; wumi-health-launchpad has its own AGENTS.md/CLAUDE.md pointing back.
- **OpenDesign integration working end-to-end.** Daemon on localhost:59476, MCP
  stdio registered (`open-design` in opencode.json). Fixed missing hyperframes module
  via npm install into daemon dir. 162 skills + 152 design systems available.
- **Variant generation ran:** 7 complete design-system pages — 01 Midnight Precision (78KB),
  02 Clinic Editorial (57KB), 03 Terminal Ledger, 04 Developer Console, 05 Enterprise Health,
  06 Soft Clinical, 10 Ink Press (fully succeeded). Project=daemon-driven codex runs.
  Codex quota exhausted mid-batch; variants 07,08,09,11,12 switched to hand-built.

## 2026-09-01
- **Session close + memory system built.** Created MEMORY.md / SESSION_STATE.md /
- **Instatic MCP integration proven.** Localextended MCP (51 tools) driven over raw
  HTTP JSON-RPC; tokens set (colors/fonts/type-scale); Variant A page created but
  rendered white (site-token dependency bug); Variant B page OK. 12-variant full-system
  build interrupted → superseded by OpenDesign variant runs (see 09-02).
- **Site CIOS passes shipped** (commits `9bc1d26`, `5015a53`): Lagoon Ink palette,
  /security page, route cuts, one conversion path, dashboard-overlap hero, motion
  layer (BlurText/Magnetic/Tilt/Marquee), pill navbar. User verdict 5/10.
- **Site CIOS passes shipped** (commits `9bc1d26`, `5015a53`): Lagoon Ink palette,
  /security page, route cuts, one conversion path, dashboard-overlap hero, motion
  layer (BlurText/Magnetic/Tilt/Marquee), pill navbar. User verdict 5/10 → variants
  project started.
- **Domain wumihealth.com live.** DNS moved from GoDaddy parking to Vercel
  (A 76.76.21.21, CNAME www → cname.vercel-dns.com); cert fixed by remove/re-add
  after DNS correction.

## 2026-08-30
- **De-slop + alive passes** (commits `7b12488`, `cab2b8a`, `522d211`): grammar
  varies per section, Spline 3D brain removed, NumberFlow stats, BlurText headings,
  Magnetic CTAs, Tilt dashboard, marquee, living navbar. Specialist agents via task
  tool (Header/Hero/Sections/Critic/About/Contact/Footer).
- **Repodo-influenced pass** (`9cf7f31`): Satoshi + theme toggle + skip link +
  dashboard preview section born.

## 2026-08-26 → 08-29 (summary)
- Deck program: 5 regional decks finalized; VC review pass 3 critique applied;
  Antler/50-deck gap analysis; targets lists tiered A/B/C.
- Website rebranded from template to Terminal Mint with verified-facts content
  (commit `d66f4b3`).

## 2026-09-09 · Component library waves 3-6 complete — 40/40
- Built + browser-verified 29-40: input-set, otp, file-upload, drawer, popover,
  alert-banners, notification-center, description-list, pagination, table-sort,
  link-set, dual-theme-tokens. All via chrome-devtools script assertions.
- Fixed 29 invalid-email demo value (was valid-looking + hardcoded aria-invalid).
- 40 dual-theme = spec §2/§3 tokenized proof; CTA gradient↔solid flip verified.
- index.html catalog now 40 tiles, all hrefs disk-verified.
- Library COMPLETE per PRODUCTION_AUDIT.md wave plan. Next: user picks final
  set for wumihealth.com React port.

## 2026-09-09 · Phase 2 inventory complete — library 52/52
- Built + verified 41-52: foundations-reference, layout-primitives, split-button,
  password-input, combobox, slider, date-picker, sidebar, context-menu, lightbox,
  filter-chips, content-frames.
- Full consistency sweep: 0 hex outside tokens, 0 springs, 0 conic, 2-status only.
- Fixes: 07 avatar demo hexes → tokens; 16 "Planned" legend entry removed.
- Skipped (YAGNI): FAB, tree, color picker, video/audio, cart/checkout, rich text,
  time picker, org switcher. Audit trail in PRODUCTION_AUDIT.md phase 3.

## 2026-09-09 · Site UX hardening pass (PES Phase-2 wave)
- Read `wumi-os/Wumi Product Experience Specification v1.pdf` — residue-queue role-based
  philosophy; drives demo-gate wording.
- Contact: fake submit (console.log) → real `submit-contact` edge fn (new) inserting to
  `contact_messages` table; field errors moved to inline `[role=alert]` + AlertBanner;
  sent-state screen added. Note: Supabase project `utvzfqqlznzwbzndpjdf` INACTIVE at
  time of build — fn + migration checked in, deployable on reactivation; client shows
  mailto fallback when server unreachable.
- ds/ kit born: `src/components/ds/` — Badge(2 labels only), AlertBanner, FormField +
  DsInput/DsTextarea/DsSelect, DescriptionList(+Row), EmptyState. Index bento swapped
  to Badge, status-dot pattern removed.
- `/demo` route live — SeeDemoGated wired (was dead after earlier cut). Signed-in header
  "Demo" → /demo instead of loop to /request-demo.
- Deleted dead pages: Blog, BlogPost, JoinWaitlist, AuthDebug, SeeDemoGated dup.
- Header: logo glow (hover drop-shadow) removed — spec decoration.
- Motion cadence: per-row BlurFade delays collapsed to one rail/grid choreography on
  Index (fewer scroll-stagger pulses).
- QA: tsc clean, lint 0 new errors (3 pre-existing in shadcn scaffold + edge fn),
  build green, dev-serve verified: index/contact/demo/security/404, form validation
  + error banner verified via DOM scripts; mobile 390px — contact chips 80px, inputs
  16px, form unfitted.

## 2026-09-12 · HOME_PAGE_SPEC.md — client-facing landing page master spec
- Task: creative-direct a full landing-page doc (structure/content/design/motion/
  GPU program) so detailed an agent can build it all. Base: approved
  WUMI-lineardesign- variant (kept tokens/structure) + 52-component library +
  microkit list + CIOS restraint doctrine.
- Result: `wumi-health-launchpad/docs/design-system/HOME_PAGE_SPEC.md` (~15 sections):
  "Living Ledger" concept, 12-block map w/ rotating skeletons, verbatim client-facing
  copy (investor stats BANNED on page), 3 WGSL shaders (aurora/gate-seam/guilloché
  w/ fallbacks), pinned platform scene, boot moment, ledger-spine nav w/ block counter,
  25 microinteractions w/ exact ms/easings, component mapping both libraries, QA gates.
  Old MASTER_PROMPT_HOME_PAGE.md marked superseded.
- Commits: none (docs only).

## 2026-09-12 · MASTER_PROMPT_OPENDESIGN_HOME.md — OpenDesign one-shot prompt
- Task: master prompt for OpenDesign agent (home page build), adapted from
  HOME_PAGE_SPEC.md for OD constraints.
- Key adaptations: self-contained (OD can't read repo — Run 1 lesson), raw
  WebGL2 GLSL instead of vgpu (no npm in OD sandbox), GSAP+Lenis via CDN,
  single index.html, all copy/shaders/tokens inlined, OD skill routing table
  (build: frontend-design + high-end-visual-design + design-taste-frontend;
  motion: gsap suite + emil QA; GPU: WebGL Experience + shader-dev; QA:
  agent-browser + critique-theater gate ≥8 + plan-design-review + web-design-
  guidelines; discipline: full-output-enforcement), forbidden-skills list
  (direction picker, theme connectors, copywriting, image-gen).
- Result: `wumi-health-launchpad/docs/design-system/prompts/MASTER_PROMPT_OPENDESIGN_HOME.md`
- Commits: none (docs only).

## 2026-09-12 evening · Instatic offline root-caused + fixed; landing visual proposal delivered
- **Instatic "offline"/can't-delete root cause:** checkout was 95 commits behind upstream; missing fix `482553c` (idle-based bridge lease + timer-free reconnect — hidden-webview timer clamping killed editor bridges mid-call). Fix: `git pull` → `3976035`, `bun upgrade` 1.4.0→1.4.2 (dev script now enforces ≥1.4.1), `bun install`, restart. dev.db intact (integrity ok) — no wipe needed. Editor needs one hard-reload + sign-in.
- **Pivot:** founder has approved landing prototype at `~/.unstoppable-code/workspaces/cowork-default/home/index.html` (motion locked; visuals-only work). Old tools/wumi-v4.* artifacts stale.
- **Audit executed:** live DOM via DevTools (WCAG math, surface census, stamp wiring — `[data-stamp]` IS in IO reveal selector), + 2 CIOS passes (design director empty→refired, red-team/skeptic, design-director v2). Key findings: page never uses s4; meta #62666d fails 4.5:1 everywhere; 3 surfaces within ΔL≈0.006 = the "too dark" feel; Graphik/Suisse/Tiempos = commercial webfonts (licensing trap), Geist generic; acid on white paper 1.1:1 = light theme needs derived tokens + fill-only policy; QR must stay black-on-white; FOUC needs CSS-MQ base + blocking head script.
- **Deliverable:** `docs/design-system/HOME_VISUAL_PROPOSAL_v4.1.md` — A dark-lift, B typography, C stamps, D dual theme, E logo/favicon, F residual gaps, §8 decision table (A1–F1) awaiting founder marks.
- Next: apply accepted marks → mechanical re-audit both themes → port to Instatic.

## 2026-09-12 late · HOME_REVIEW_IMPROVEMENTS_GLM.md implemented as Final-Prototype/index-improved.html
- New file tree: `Final-Prototype/{index-improved.html, assets/{wumi.js,theme.js}, vendor/{gsap,ScrollTrigger,ScrollToPlugin,lenis}.min.js, fonts/{fonts.css,3×woff2}, favicon.svg, favicon-32.png, apple-touch-icon.png, icon-512.png}`. Original index.html untouched.
- Root-caused + fixed: thesis H2 permanent invisibility (missing from reveal observer) and the countersRan TDZ error (why original vitals showed 0/0). Dual light theme + self-hosted fonts + vendored libs + favicon/meta set; verified dark/light/mobile via puppeteer-core with 0 console errors. Commit/push deferred — dirty tree has unrelated work.

## 2026-09-13 · index-improved: Geist/Geist Mono swap + dark default restored
- Founder: "don't like this font… where did my shaders go?" → shaders were fine; light-theme auto-pick dimmed aurora to 14%. theme.js now light-only-by-explicit-choice; light aurora 32%. Fonts → Geist + Geist Mono (variable, geist@1.7.2), Inter demoted to fallback, d1/d2 wght 550 + eased tracking. Puppeteer-verified dark default, font load, toggle persistence, 0 errors.

## 2026-09-13 · new assets applied, stamps + nav seal removed, file-loss incident + rebuild
- Applied founder's `new assets/` (transparent mark/wordmark/favicon.ico/64/icon.png) as logo-mark.png/logo-header.png/favicon set. Nav seal text removed (counter fades out on seal); all 8 BLOCK stamps + stamp CSS/observer wiring removed, margins compensated.
- My edit script's open('w')-before-read "flush" zeroed index-improved.html; rebuilt from pristine index.html replaying all changes under assertions. Puppeteer-verified: no stamps, new logos in nav/card/footer, counter retires at closing, Geist + aurora intact, 0 errors.

## 2026-09-13 · index-improved: light shader rework + one-color logos + founders cut + QR mark
- uLight uniform gives the aurora a native light palette (fixes "shaders don't work on light" + flat light look); guilloché theme-swapped; light tokens punched to sea-glass. Logos: single script wordmark in nav/footer, all brand images one-color via CSS filters (white dark / black light). Founders section + all wiring removed. QR carries the W mark on a white tile in card/lightbox. 6-combo responsive audit: 0 overflow, 0 errors.

## 2026-09-13 · declutter pass: counter/⌘K/hashes/seal-line out, shader +, dark tokens lifted
- Nav is now logo + links + naked theme toggle + CTA. All 0x9f3c strings purged (window feet, footer seal, boot). Shader wash boosted both modes, dark base matched to teal-tinted s0 #0b0d0e. Verified dark/light/mobile via puppeteer, 0 errors.

## 2026-09-13 · shader color-floor + rail labels + components.html showcase
- Aurora: time offset +5.2 and permanent 30% color floor — no more dead first minute. Rail tags restacked above dots. Guilloché = CSS gradients both themes (WebGL render removed). Dark text tinted sea-glass. New Final-Prototype/components.html: all 33 components from the install list, vanilla ports, Wumi-skinned, dark/light, 0 overflow/errors.

## 2026-09-13 · reference pass: marquee seamless, nav persistent
- ref screenshots → marquee borderless/transparent (quiet muted verbs, dimmed dots), nav hide-on-scroll removed entirely. Verified via puppeteer (bg transparent, borders 0, nav in view at deep scroll, 0 errors).

## 2026-09-14 · components.html: full wiring audit + 52 founder components embedded
- Self-caught + fixed a CSS-into-JS injection bug that killed the showcase script. 33/33 components pass interaction tests; text-loop zero-width bug fixed; 3 missed md variants added; all 52 founder components (components/01–52) embedded as lazy auto-height iframes. 0 errors/overflow.

## 2026-09-14 · CIOS design room → DESIGN_SYSTEM_V3 + SITE_SPEC + _template.html
- Ran CIOS workflow (4 specialists + adversarial round, 12 fixes) → DS v3 "Living Ledger" + full site spec (5 pages + 404, assets A1–A9) + working page template. Deliverables in docs/design-system/; mission record in ~/Founder-OS/CIOS/missions/.

## 2026-09-14 · BUILD_PROMPT_SITE_V1.md — execution master prompt
- One-shot agent prompt to build the 5 remaining pages from SITE_SPEC + DS v3 + template. Includes locked constraints, ordered build, per-page quality gates, verification protocol, handoff, and the skill stack to invoke.

## 2026-09-14 · SITE BUILD: 5 pages + 404 shipped to Final-Prototype
- security/request-demo/contact/about/404 built from _template per BUILD_PROMPT_SITE_V1; home deltas (routes, bento, playground→security, closing retarget); wumi.js cleaned (footEmail guard); quality gates green (overflow 0 ×23 combos, interactions OK, console clean, tsc+build pass); OG images captured. Session files: security.html, request-demo.html, contact.html, about.html, 404.html, og-*.png.

## 2026-09-14 · loved-component wiring: cursor wash site-wide + text-effect heroes + toggle/logo unification
- Whole-page cursor wash on all 6 pages; text-effect wired on security/rd/contact statements; glow-effect on /security close; magnetic on /about close; read-more-swap on /about; contact-reveal-chip on /contact; theme toggle unified to landing's naked sun/moon button; logo 30px everywhere. All verified via puppeteer (wash tracks, effects fire, toggles swap, 0 overflow/errors).

## 2026-09-14 · DEPLOYED: Living Ledger site live on wumihealth.com
- 2 commits pushed (b0b73e8 + 26cd577); Vercel prod green. All 6 routes verified live with correct titles + assets. First deploy failed on invalid vercel.json (`check` prop) — fixed via vite closeBundle home-swap + /app.html SPA entry. src/ in-flight changes deliberately left uncommitted.

## 2026-09-14 · reveal-fallback fix + CIOS content plan (CONTENT_PLAN.md)
- Reveal failures impossible (scroll rAF fallback all pages; home rows verified under worst-case jumps). CIOS content room: SEO spec + dual-audience copy + dedupe matrix → CONTENT_PLAN.md (proposal, awaiting founder marks). og-home meta fixed. Pushed 374c77c.

## 2026-09-14 · home audience-split section (clinic/patient benefit props + roadmap strip)

## 2026-10-24 · GRANT_ANSWERS.md delivered: 5 grant questions answered

- Delivered `vault/04_decks/GRANT_ANSWERS.md` (~2,069 words, one H2 per question) — Q1 ~248w Targeted Challenge · Q2 ~620w State of the Art · Q3 ~210w Competencies · Q4 ~455w Teams · Q5 ~295w Socioeconomic.
- Banned sweep clean: NO market-size figures (no TAM/SAM/GVR/per-cell ARPU); only affordability ~$45–144/yr.
- Q4 bios = VERIFIED_FACTS-only + [FOUNDER INPUT:] placeholders (city, phone, emails, degrees/institutions, citizenship, years exp, socials/GitHub/X/portfolio, website, full-time, referral, MP4; LOI counts only if signed docs); Register IDs 10–18 bracketed [REGISTER-n].
- Annex IV (Q24) wording blocked — file not found, founder to supply.

## 2026-10-24 · Site audit: home UX+perf, /security spot-check · PASS

- Home Lighthouse (mobile/navigation): A11y 98 / BP 100 / SEO 100 / Agentic Browsing 100 — 56 passed, 2 failed.
  - `heading-order`: `div.window-body > div.pane > div.pane-head > h3` ("Access scopes") not sequentially-descending.
  - `label-content-name-mismatch`: `button#helloRow` aria-label="Copy email address" vs visible text `hello@wumihealth.com` — fix: include visible text in accessible name.
- CWV trace (home, CPU 1x, network none): LCP 501 ms lab (TTFB 77 ms + ~424 ms render delay), CLS 0.00. No CrUX field data, no INP measured.
- /security spot-check (Lighthouse only, page 3 → wumihealth.com/security): A11y 100 / BP 100 / SEO 100 / Agentic 100 — 49 passed, 0 failed, zero fixes. Perf trace skipped (single-section page).
- Next: apply the 2 a11y fixes, re-home-audit; pending founder gates (Annex IV path, [FOUNDER INPUT:] blanks, §8/CONTENT_PLAN marks, Track B reconnect).

## 2026-11-06 · Platform track: booking + front-desk queue shipped

- New slice in `wumi-platform/apps/hospital-web`: `/schedule` (open slots → patient → book via `api_book_appointment`) and `/queue` (merged per-provider day board → arrive / no-show / cancel). Verified in-browser: booked 2026-11-09 09:00 (row in `appointments`), arrived a seed appointment (status `arrived` + encounter bootstrapped).
- Fixed identity handling: `api_lookup_patient` returns `{found, patient_id, …}`, CNIC must be digits-only, `WMH-…` is a record id not a card token. Reception lookup updated to match.
- Mobile repo gained `api_list_patient_encounters` (`db78410`) — clinicians had no read path for `encounters` (patient-self RLS + encrypted narratives). pgTAP 50 files / 1195 tests PASS.
- Commits: `wumi-platform` `0e61f29`, `bb048f6`, `4148c07`, `ff678fb`; `WUMI-V1.01` `db78410`.
- Next: Playwright smoke (login → lookup → schedule → queue), then billing (Engine 1).

## 2026-11-06 · Platform track: Engine 1 billing shipped + Playwright smoke

- Schema (`WUMI-V1.01` `29c56a3`): `service_catalog`, `invoices`, `invoice_lines`, `payments` + 8 RPCs (`api_create_invoice`, `api_add_invoice_line`, `api_issue_invoice`, `api_record_payment`, `api_void_invoice`, `api_list_invoices`, `api_get_invoice`, `api_list_service_catalog`). Facility-scoped reads, RPC-only writes, every transition audited.
- Invariants tested: issued invoices refuse new lines; payment cannot exceed outstanding; an invoice that took money cannot be voided; patients cannot list the org ledger. Also fixed (a) audit action must be `INSERT`, not `CREATE`, (b) audited read RPCs cannot be `STABLE`.
- `billing.manage` was held only by super_admin → granted to clinic_admin + hospital_admin so a clinic can actually bill.
- Seed now carries a dev price list (5 items) and fixed dev TOTP factors — a `supabase db reset` no longer locks every staff account out of aal2.
- UI (`WUMI-Platform` `f1506f8`): `/billing` + `/billing/[id]`, invoices opened from the queue's Bill action. Verified in-browser: bill arrived visit → 2 lines PKR 2,700 → issue (lines frozen) → pay 1,000 → balance 1,700 → paid.
- Playwright smoke (`75be3ec`): `npm run test:e2e`, 7 tests, password + dev TOTP, production build.
- Repo state: 131 migrations · 51 pgTAP files / 1211 assertions PASS after a full `db reset`.

## 2026-11-06 · Platform track: Engine 2 + clinical writes + lab/pharmacy inboxes

- Engine 2 (`WUMI-V1.01` `a5d3a5f`): `rail_rates` + `rails_entries`; the 2.5% take accrues inside `api_record_payment` (unique per payment, so a retry cannot double-charge). 52 pgTAP files / 1218 assertions PASS.
- Workstation (`WUMI-Platform`): orders + e-Rx from the encounter (`3c4ce90`), rails ledger screen (`419650b`), lab + pharmacy inboxes (`b38fd35`).
- Verified in-browser: HbA1c order, amlodipine + amoxicillin prescriptions appear in the care thread; lab accept sets `service_requests.accepted_by_org`; pharmacy accept claims the prescription.
- Known limit: pharmacy dispense needs the per-interaction ack payload the Flutter app builds — a bare override note is refused (`contraindicated_blocked`). Commented as a shortcut in `pharmacy/actions.ts`.
- Also learned: `api_dispense_medication` wants the prescription's own unit (`dose_unit` when `dispense_unit` is null), and `api_lookup_patient` is clinician-only, so billing opens from the queue.

## 2026-11-07 · Constitution + workstation design system

- **Constitution established** (`wumi-platform/docs/constitution/`, 25 docs, v0.2): foundation rules R-01…R-20, measured current-state inventory, system + offline architecture, engineering standards (TS/Dart/SQL/API/DB), design constitution, healthcare domain model + patient identity, AI constitution, integration standards, security/privacy, quality thresholds, observability, ADR-0001…0008, test matrix, gap register G-01…G-29, phased roadmap. Three commits: `14b3f4a`, `de27d65`, `cae040f`.
- **Correction recorded:** an earlier claim that the workstation used the Next scaffold palette was wrong — a hex grep missed the Tailwind literals. The app already had a consistent slate/teal theme (301 slate / 54 teal / 37 amber). Real defects found instead: `globals.css` overrode the loaded Geist font with `Arial`, and carried unused light/dark vars that disagreed with every page.
- **Design tokens + primitives** (`32a1226`): CSS custom properties + `@theme inline` in `globals.css`, `Button` / `Banner` / `StatusBadge`, `/queue` and `Nav` migrated, focus-visible ring + reduced-motion. Verified by computed styles (`#020617` surface, `#f1f5f9` ink, Geist body) and every token utility present in the built CSS.
- **`/reception` result card** (`63e4653`): replaces the raw JSON dump with name, app id, masked CNIC, sex, age, claim state, Open chart / Book a visit; form disabled until hydration; refusal codes humanised via `src/lib/errors.ts`.
- **Gotcha:** a `next start` left over from an older build serves 500s on old chunk names → `ChunkLoadError` → no hydration → client forms look dead. Fix: `pkill -f "next start"`, delete `.next`, rebuild. This caused two false test failures.
- **Verified:** build clean, 7/7 Playwright tests pass on a fresh build. `/reception` is clinician-only (`clinic.admin` → `not_authorized`), recorded as G-28 rather than worked around.
- Next: finish the design pass route by route, then lab result entry (G-10).

## 2026-11-15 · Workstation half of sessions + patient-record export

- `/sessions` (`wumi-platform/apps/hospital-web/src/app/sessions/`): lists `api_list_my_sessions` rows (device, IP, signed in, last refreshed, expires, `This device`), one per-row revoke for non-current sessions, and "sign out every other device" (loops `api_revoke_user_sessions` per id — the RPC's `p_session_id = null` means *all*, which would revoke the device you are standing at). Copy states the token window; a `revoked: 0` result says nothing was found.
- Export: `GET /api/patients/[id]/export` streams `api_export_patient_record` as `wumi-record-<app_id>-<date>.json`; `not_authorized` → 403, `not_authenticated` → 401, `patient_not_found` → 404. "Download record" sits on the patient page's readable branch only.
- `errors.ts` gained `patient_not_found`. Gates: `npm run lint` clean (tokens + PHI logs), `npm run build` clean, `/sessions` and the export route both listed ƒ dynamic.
- Unproven: no live-browser click-through (dev server broken; Playwright lane not run), so the 403 path is proven by code shape, not by an observed response.

## 2026-11-19 · HIVE-00 autonomous-founder architecture document set (architecture only)
- Input: PROBE_OUT `wumi-phase0-20261119-030621` (directive, pre-discovery proposal, phase0 findings, OpenAPI 2.2.5, registry schema SQL). Read full source of `wumi-hive/mcp/server.mjs` (21 tools), `supervisor.mjs`, all `config/*.sql`, scripts, state TSVs, workspace opencode configs; platform governance/ADR/roadmap; both product repos' real CI commands; read-only registry aggregates.
- Bounded throwaway live test on port 4131: one session `phase0-probe-DELETE-ME`, 9 prompts, L1–L11 recorded in `architecture-run/live-test/RESULTS.md`; deleted, GET 404 verified. Secrets never printed. No real session touched.
- Wrote 18 implementation-grade documents (HIVE-AF-000..017), 6 proposed DDL files, ledger, 3 fact sheets, consistency report. Copied deliverable tree to `wumi-hive/docs/autonomous-founder/`; `git status --short` → `?? docs/autonomous-founder/` only; no commit, no branch, no push.
- Final assessment: **YES WITH MODIFICATIONS** — implementable on installed 2.2.5 + existing registry, but loop/hardening/host changes must be built and Gates 1–2 passed before unattended operation. Open: model tier, spend caps, capacity mix, notifier, backup RPO, launchd/Docker policy, G-76 CI gate, clinical G-decisions; gated tests T-G1..T-G4 need founder authorisation.

## 2026-11-25 · HIVE Founder–Chief implementation phase 1 (build + verify, supervised only)
- Read packet, re-baselined: CLI + 11 servers now OpenCode 2.3.2 (was 2.2.5 at probe); registry counts advanced to 3 instructions / 7 reports / 11 tasks / 68 events due to lane work. Real DB unchanged by this task.
- T37 disposable test (`tests/t37.mjs`): 8 prompts, non-blocking prompting, `msg_*` dedup, interrupt+follow-up, SSE reconnect + history recovery, delete 204→404 verified. All turns hit `provider.quota` (402) → successful-answer path NOT TESTED. Evidence `wumi-hive/docs/af-implementation/evidence/t37/`.
- Code written: 8 modules, 3 additive migrations, proposed Founder permission ruleset, 4 test files. 16/16 tests PASS on isolated clone; no migration applied to real registry; no real session prompted. Capability matrix and migration/gate records in `wumi-hive/docs/af-implementation/`.
- Not implemented: supervisor wiring, task generation, live permissions, real-Chief skeleton, host liveness, unattended mode. Checkpoints A/B/C/D/E all await explicit approval. No commit, no branch.

## 2026-11-25 · HIVE Phase 2 — integration, recovery, synthetic Founder–Chief cycle
- Verified baseline; CLI + all 11 servers 2.3.2. Provider root cause: paid default `orcarouter/orcarouter/auto`; free `opencode/hy4-flash-free` completed real answer on disposable session (evidence `phase2/provider-success.json`). No credits spent, no billing changes.
- Backup of real registry dumped (307 KB) and restored into fresh clone; migrations applied/replayed in clone only. Real registry :64330 unchanged (3 instructions / 7 reports / 11 tasks / 68 events). Checkpoint A approval report prepared, not applied.
- Built `modules/af-controller.mjs` + `modules/lifecycle.mjs`; wired supervisor behind 8 default-off flags; no live restart. 35/35 tests PASS on isolated clone, including 9 restart interruption points and 15-step synthetic cycle on three disposable sessions. All throwaway sessions deleted + 404.
- Reports `docs/af-implementation/06..10-*.md`; full evidence in `docs/af-implementation/evidence/phase2/`. Gate 0 PASS, Gate 1 PARTIAL, Gate 2 NOT TESTED, Gate 3 NOT STARTED. Checkpoints A–E await explicit approval. No commit; `scripts/supervisor.mjs` modified only.

## 2026-11-25 · HIVE Phase 3 — controlled live integration preparation
- Re-baselined: running supervisor PID 32772 still pre-Phase-2 code, no AF flags; CLI/servers 2.3.2; real registry :64330 unchanged (3/7/11/68); product :64322 untouched. Backup re-verified (307 KB, restored into clone earlier).
- No gate crossed: no migration applied, no supervisor restart, no live Founder permission change, no real Chief prompt, no host change. Four precise approval requests (AF3-A..D) in `docs/af-implementation/13-APPROVAL-REQUESTS.md`; none granted.
- Added observability + task-generation foundation (review queue only): `modules/observability.mjs`, `modules/taskgen.mjs`, `config/migrations/004_findings_review_queue.sql`, tests. Full suite 38/38 PASS (`evidence/phase3/full-suite.log`). MCP real-agent probe PARTIAL; leftover disposable session deleted + 404.
- Reports `docs/af-implementation/11..15-*.md`; evidence `docs/af-implementation/evidence/phase3/`. Gate 0 PASS, Gate 1 BLOCKED, Gate 2 NOT TESTED, Gate 3 NOT STARTED. Next: AF3-A only.

## 2026-11-25 · HIVE Phase 4 — rebaseline, AF3-A approval package, no live activation
- Rebaselined: supervisor PID 32772 still pre-Phase-2 code/no AF flags; CLI + servers 2.3.2; registry :64330 unchanged (3/7/11/68), `af_ready:false`; product :64322 separate.
- Verified backup (307,493 B, SHA-256 `92797968…`) by restore into `wumi_hive_af_phase4_preflight`, applied 001–003 there, then rollback drill into `wumi_hive_af_phase4_rollbacktest`. Checksums/logs in `evidence/phase4/`. Migration 004 explicitly excluded.
- AF3-A NOT explicitly granted by Phase 4 directive → STOP before migrations. Final approval package `14A-REGISTRY-ACTIVATION-APPROVAL.md`; reports 15–19 mark activation BLOCKED. No session, permission, host or supervisor change. No commit.
- Added read-only `scripts/hive-status.mjs` (live status with explicit `af_ready:false` degradation). Full suite 38/38 PASS after extending e2e lease TTL (`evidence/phase4/full-suite.log`). Final report `20-PHASE-4-ENGINEERING-REPORT.md`.

## 2026-11-25 · Wumi product P-01 — lab result clinical-safety fix
- Reconnaissance found lab result page forwarded client-supplied reference ranges from hidden form keys; a client could make an abnormal result appear normal. Fixed in `wumi-platform/apps/hospital-web`: new pure `src/lib/lab-observations.mjs` (+types) re-reads range/display from DB; action validates finite numbers; page comment corrected; new unit script + `test:unit`.
- Verified: `npm run test:unit` 20/20 PASS; `npm run test:e2e` 58/58 PASS (includes clinician orders → lab results → releases → final, pharmacist dispense, stale-save refusal); lint 0 errors (1 pre-existing warning); build PASS. Evidence `docs/product-development/e2e-lab-fix.log`.
- Wrote living product docs `docs/product-development/00..07-*.md`. No commit, no production/patient/website/Desktop/live-session change. Next P-02 dispatch request BLOCKED pending AF3-D.

## 2026-11-25 · Wumi product P-03 + P-04a
- P-03 pharmacy ack parity: new `src/lib/pharmacy-ack.mjs` (+types) validates per-kind coded reasons from Flutter, rejects stale/duplicate/blank/invalid; action re-runs `api_check_medication_safety`; page shows per-kind options. Unit 24/24 PASS, full e2e 58/58 PASS (`docs/product-development/e2e-p03.log`), lint 0 errors, build PASS.
- P-04a money parity: shared `src/lib/money.mjs` (+types) with 2 decimals; billing list and receipt now agree; unit 26/26 PASS; targeted receipt e2e 2/2 + a11y 2/2 PASS. Full e2e reruns 51–53/58 due to local DB facility/auth seed failures — logged, not claimed as pass.
- Product docs backlog/roadmap/quality/execution updated. No commit; no protected boundary crossed. P-02 remains queued pending AF3-D; next independent task P-05.

## 2026-11-25 · Wumi product P-05 + P-02a
- P-05: billing list/detail presentation unified via shared `StatusBadge` (added `partially_paid`) and `formatMoney`; new `tests/billing.spec.ts`. Unit 26/26, lint 0 errors, build PASS, billing e2e 2/2 after killing stale test-only Next server on :3100 (`docs/product-development/e2e-p05-billing-rerun.log`).
- P-02a: lab result page shows PROVISIONAL state until release; write-path e2e asserts provisional before sign and hidden after; targeted e2e 2/2 (`e2e-p02-provisional-rerun.log`). DB pgTAP bad-unit and signing-audit pieces remain queued for Chief.
- Docs backlog/roadmap/quality/execution updated. No commit; production, website, Desktop Wumi, live sessions/registry untouched.

## 2026-11-25/26 · P-02 DB unit safety + P-08 rails restyle
- P-02: local-only migration `20261125000195_lab_unit_safety.sql` adds trigger rejecting NULL/blank lab unit with numeric range; D5-11 unit-mismatch (no fabricated flag) preserved. New pgTAP `lab_unit_safety_test.sql` 7/7 PASS via direct psql (no supabase CLI); related pgTAP 58/58; publish_report 17/17 with Provenance RELEASE audit; write-path provisional/final e2e 2/2. No production migration.
- P-08 rails: shared money formatter + status vocabulary, `—` instead of fabricated default stats; unit 26/26, lint 0 errors, build PASS, rails e2e 2/2, rails a11y 2/2. Evidence in `docs/product-development/`.
- Next task: patient duplicate-identity review. No commit; protected boundaries intact.

## 2026-11-25 · P-09 patient identity integrity
- Added local-only DB migration `20261125000196_patient_possible_duplicate_check.sql` (warning-only `api_find_possible_patient_duplicates`) and pgTAP test. Exact CNIC uniqueness and no-auto-merge preserved; weak matches produce explainable reasons, never patient ids; cross-facility hidden; patients denied; checks audited.
- Verification: new pgTAP 11/11, related identity pgTAP 49/49, platform unit 26/26, lint 0 errors, build PASS (`docs/product-development/p09-*.log`). Local dev DB only; no production migration.
- P-06 reviewed; no external AI integration authorized. No commit; protected boundaries intact.

## 2026-11-25 · P-10 AI prompt registry foundation
- Added local-only migration `20261125000197_ai_prompt_registry.sql` (tables `ai_prompt_definitions`, `ai_prompt_versions`, `ai_executions`; RLS, audit, permissions, RPCs) and pgTAP `ai_prompt_registry_test.sql` 12/12 PASS. Platform `src/lib/ai-prompt-registry.mjs` (+types), unit 29/29, lint 0 errors, build PASS. No external calls; P-06 external gateway layer blocked on credentials/privacy boundary/eval/auth. No commit; boundaries intact.

## 2026-11-25 · P-07 FHIR R4 export validation
- Added/fixed migration 20261117000169_fhir_export.sql (`fhirVersion: 4.0.1`, `api_validate_fhir_export`) and golden `reasonCode`; verified baseline `fhir_export_test` 12/12 + related `patient_record_export_test` 8/8 + new `fhir_export_validation_test.sql` 6/6. Local dev DB :64322 only. Docs/logs in `docs/product-development/p07-*`. No production/external/commit.

## 2026-11-25 · P-08 cross-platform parity — mobile audit + web receptionist registration
- Added web receptionist registration (`src/app/(shell)/reception/register/{page.tsx,actions.ts}`, `src/lib/patient-registration.mjs`); unit 31/31, lint 0, build PASS. Browser smoke blocked by local 404 on `/reception/register` (unrelated local routing issue); logs in `docs/product-development/e2e-p08-reception-register.log`. P-09/P-07 regressions still passing (locals).

## 2026-11-26 · HIVE chief report persisted
- `hive_chief_report(instruction_id=cb063143-aec5-409e-b225-389f39c1d0c2)` → report_id `74deebd2-e4f0-4117-80f6-8a8226c68e6c`; status REPORTED. Fixed chief workspace MCP config HIVE_TEAM=chief → 01-chief (identity rejected otherwise). No commit.

## 2026-11-26 · HIVE chief report persisted (objective 2)
- `hive_chief_report(instruction_id=d27ce185-fb6c-42ac-b486-6fa1b4a80939)` → report_id `14b13467-f5b3-4c33-a35d-98f122a6adc6`; status REPORTED. No commit.

## 2026-11-26 · HIVE chief report persisted (objective 3)
- `hive_chief_report(instruction_id=3ee0bac4-6a3e-4e82-9abc-d042e8ffd0f3)` → report_id `75915c05-4a14-4fa6-b368-45d09e72f4cc`; status REPORTED. No commit.

## 2026-11-26 · HIVE chief report persisted (objective 4)
- `hive_chief_report(instruction_id=d0b145db-71fa-40d9-adcd-d9a406bb9fc4)` → report_id `fc625bec-f7bb-4333-a169-e3385f98e98b`; status REPORTED. No commit.

## 2026-11-26 · HIVE Session 2 — real-agent restart recovery investigation + live-readiness assessment
- Verified read-only: canonical `wumi-hive` main @ 6b88fb52d9dfdbb0961232afa574aca7f7523b1e; live `wumi-hive-registry`:64330 `postgres` unchanged (3/7/1/11/68, `af_ready:false`, 11 AF flags false, AF tables absent, PID 32772, no AF env); OpenCode CLI **v2.4.1** (memory said 2.3.2 — drift!); no live session prompted; no commit.
- Gate-1 evidence inspected + checksums verified BUT current tree drift breaks some recorded checksums: `gate1-evidence-checksums.txt` `tests/restart-boundaries.test.mjs` FAILED; `session2-*` `modules/conductor.mjs`/`modules/af-controller.mjs`/`scripts/hive-status.mjs`/`tests/real-agent-loop.probe.mjs` FAILED; evidence logs OK. Source now uses `modules/wake-lifecycle.mjs` (`decisionExists`,`nextWakeAttempt`,`sendWake`,`MAX_WAKE_ATTEMPTS=3`).
- Persistence boundaries + `wake-lifecycle` recovery mapped; `hive_chief_report` MCP **not idempotent** (no on-conflict; `report.ready` trigger atomic on insert before `per_criterion` update) — real finding; canonical `mwwm2zqf` avoids it only because real agent isn't double-called; my probes show duplicate inserts when Chief retried.
- **Isolated verification**: fresh disposable git clone @6b88fb5 + separate disposable `postgres:17` (baseline from read-only `pg_dump` live + migrations 001–004; checksums 001 dd6f291e50aa…,002 bd8d6b1047…,003 630f2ffb0af8…,004 e81af16d7e8e…) + separate disposable OpenCode :42931/42932 + disposable Founder/Chief/specialist sessions (`opencode/hy4-flash-free`, hy4 provider). NOTHING touched live. 
- **Regression baseline on my fresh clone: `node --test --test-concurrency=1 tests/*.test.mjs` → 80/80 PASS, 0 fail** (NOTE: clone needs `config/founder-permissions.proposed.json` + `.env`; `SessionGateway` default baseUrl `127.0.0.1:4131` retargets only via `gatewayImpl`; canonical `integration-loop`/`e2e-synthetic` target :4131+PW; baseline canonical was 79/79 not re-claimed, my clone=80). Deterministic restart `tests/restart-boundaries.test.mjs` 5/5 + wake-failure + duplicate-event PASS; `recovery.test.mjs` 9 pts; `governance-runtime` 4; `wake-lifecycle` PASS. **Migration checksums verified**; live `af_ready:false`. **killed stale orphan `node --test` PID 89989**; left user disposable `opencode -s ses_e0f2dc5cfffeF2eVgXGIzrz6W0` (PID 22617) untouched; my disposable servers + `hive-s2-*` containers + disposable sessions (DELETE 204/GET 404) cleaned.
- **Real-agent restart experiment**: reused canonical `tests/real-agent-restart.probe.mjs` (fresh isolated clone+DB+server) + my own strict `s2.mjs`. Result on current **OpenCode v2.4.1**: deterministic invariants + no-loss/no-duplicate structure proven, but **could NOT cleanly evidence all four mission boundaries with real agents** because (a) real Founder `hive_record_decision` not reliably persisted once (nondeterminism on v2.4.1 vs proven 2.3.2), (b) `hive_chief_report` not idempotent, (c) my first reuse had `AF_LEASE_ENABLED=1`+`leaseRole:'none'` mismatch (`stale_fencing_token`→`refused`) [my harness bug, fixed], (d) `report.ready` atomic trigger fires before `per_criterion`. Boundary-level + invariant results recorded in clone evidence JSONs. **NOT claiming Gate 2 / mission definition-of-done.** 
- Existing canonical artifacts: `docs/autonomous-founder/28`+`29`+`30`, `docs/af-implementation/13/14A/16/17/18`, `evidence/real-agent-loop-proof-mwwm2zqf.json` (checksum OK, 4/4, founder `hive_record_decision`, disposable cleanup 204/404), `tests/real-agent-loop.probe.mjs`, `tests/real-agent-restart.probe.mjs`, `tests/restart-boundaries.test.mjs`, `modules/wake-lifecycle.mjs`,`conductor.mjs`,`founder-decision.mjs`,`gateway.mjs`,`lease.mjs`,`governor.mjs`,`approval.mjs`,`autonomy.mjs`,`orchestrator.mjs`,`mcp/server.mjs`.
- **Live activation NOT prepared-as-approved; nothing activated.** No AF3-A/B/C/D/I granted; no `af_ready:true`; no Governor bypass; no unattended. Approvals required + staged scope + rollback/emergency-stop + monitoring + failure matrix + Gate1/2/3 distinction documented for human review.

## 2026-11-26 · SESSION 1 re-run — P-08 fully verified + narrow P-08 authz correction (P-12 NOT safely implemented)
- **P-08 routing root cause + fix:** `reception/register` was created under literal `src/app/'(shell)'/...` (quoted `'(shell)'`, not route-group `(shell)`) → Next 404; moved to `apps/hospital-web/src/app/(shell)/reception/register/{page,actions}.tsx`. Preserved `export const instant=false`; `sp.err`+`sp.ok` shown; removed `validateRegistration({})` no-op + hardcoded `Ada Lovelace` duplicate inputs; `StatusBadge`; CNIC **13-digit** + normalize (`pattern` fixed; **`p_cnic` now `normalizeCnic`**; `p_phone` `normalizePhone`); same `api_register_patient` as mobile.
- **CRITICAL authz finding (verified live DB read + rolled-back txn):** `api_register_patient` requires `authenticated` + `authz.is_active` + **`encounter.write`**; `encounter.write`=doctor/nurse ONLY; **`clinic_admin`→`not_authorized`**; **no `receptionist` role** (`facility_memberships_role_known`→`authz.is_known_role`=patient∨known); **P-09 `api_find_possible_patient_duplicates` ALSO requires `encounter.write`.** P-08 e2e earlier `clinic.admin` only proved page/invalid, NOT `ok=registered`.
- **Narrowest secure correction (LOCAL-ONLY additive, NOT production, NOT committed):** `wumi-health/supabase/migrations/20261126000199_patient_register_permission.sql` — new `patient.register`; `api_register_patient` require `encounter.write OR patient.register`; P-09 `api_find_possible_patient_duplicates` require `encounter.write OR patient.register`; `patient.register`→clinic_admin/doctor/nurse/hospital_admin/super_admin; **`encounter.write` unchanged (doctor/nurse); registration≠encounter; no weakening; still not_authenticated + not_authorized + invalid_cnic + `cnic_matches_existing_record` + `already_active` + warning-only + no merge + cross-facility hidden + audited.** Verified rolled-back: clinic_admin `registered`, P-09 ok, `invalid_cnic`, patient `not_authorized`, duplicate `cnic_matches_existing_record`. applied :64322.
- **P-08 verification:** `npm run test:unit` **31/31**, `npm run lint` 0, `npm run build` PASS, Playwright `reception-registration.spec.ts` **4 passed** (page, invalid→err, **valid→ok=registered through api_register_patient**, setup; incl my added ok=registered). P-09 pgTAP `patient_possible_duplicate_test` **11/11**. Receptionist==clinic_admin in wumi-platform `/reception`; NO `receptionist` fm.role.
- **P-12 NOT implemented.** Removed my earlier unsafe experimental P-12 (`20261125000198_patient_offline_intake`, `api_submit_patient_intake`, `api_convert_pending_intake_to_encounter`, `patient_intakes`, broken pgTAP; dropped local objects; nothing committed). Precise blockers recorded. 

## 2026-11-26 · Demo-Day sprint — P-12 (3.1 backend idempotent registration DONE + tested; 3.2 offline op partial; NOT full P-12)
- **P-08 still complete + green** after adding idempotency: test:unit 31/31, lint 0, production build PASS, Playwright `reception-registration` **4 passed**; P-08 `actions.ts` now `p_request_id=...||randomUUID()`; my e2e uses unique synthetic CNIC + no real patient data. (no HIVE; no website; no Desktop; no production; no commit.)
- **P-12 3.1 backend request idempotency (LOCAL-ONLY additive, NOT production, NOT committed):** `wumi-health/supabase/migrations/20261126000200_api_register_patient_idempotency.sql`. Renames canonical 7-arg `api_register_patient`→`api_register_patient_impl` (revoked; not directly callable); new `public.api_register_patient(…7…, p_request_id text DEFAULT NULL)`. `p_request_id NULL`→exactly canonical. Set→durable `public.patient_registration_requests` (`UNIQUE(request_scope,request_key)`; scope=`api_register_patient:<uid>:<facility>:<key>`; `request_fingerprint`=sha256 of normalized payload; `actor_uid`,`facility_id`,`status`,`patient_id`,`result`,`claim_code_cipher`,`created_at`,`updated_at`; RLS + revoked + no direct grant; `claim_code` `authz.encrypt_phi`, `patient_claim_codes` still hash-only). Same key+same→replay original `idempotent_replay=true`+`patient_id`+`app_id`+`claim_path`+`claim_code`,no dup; same key+diff→`idempotency_conflict`; interrupted+retry→adopt original; concurrent→one outcome (`on conflict do nothing`+`for update`+unique+CNIC partial UNIQUE); **AUTH + `invalid_cnic` BEFORE any idempotency write**; `not_authenticated`,`not_authorized`,`invalid_cnic`,`cnic_matches_existing_record`,`already_active`,`invalid_request_id`,`not_authorized`(re-checked in impl),`encounter.write OR patient.register`(P-08 `20261126000199`) preserved; `authz.is_active`; no auto-merge; no cross-facility id; audited. Migration ordering after `20261126000199`. Applied `:64322`.
- **Verified pgTAP `wumi-health/supabase/tests/patient_registration_idempotency_test.sql` 13/13** (canonical-no-key; no row; keyed; replay; adopt patient_id; claim_code; one patient; one request; conflict; invalid_cnic; no-row; not_authorized). P-09 `patient_possible_duplicate_test` 11/11 + P-08 re-run green.
- **P-12 3.2 partial (NOT complete):** Flutter `OutboxEligibleOp.patientRegister` (`patient_register`) added; `ClinicianLookupRepository.registerPatient` `requestId→p_request_id`; `flutter analyze lib/core/outbox lib/features/clinician/lookup` **No issues**. Reuses existing `OutboxDatabase` (AES-GCM `ColumnCipher` keystore, `idempotencyKey`, `operation`, encrypted `payload`, `eligibleOp`, `attemptCount`,`retryAt`,`recoverStrandedReplaying`,`recoverStranded`,`dequeueNext`,`markDone`,`markFailed`,`retryDeadLetter`,`discardDeadLetter`,`kOutboxMaxAttempts=6`,`outbox_conflict`,`isConflict`) + `OutboxReplayService`(`replayCallback`,`connectivity`,`start` recovery+drain,`simulatedOffline`). Existing `PHI`/no-PHI-logs + no-secrets. **NOT** built full end-to-end offline Flutter registration UI + replayCallback wiring + reconnection/termination/device-restart/conflict E2E + pending-vs-synced; NOT claiming P-12. **no unsafe `patient_intakes`; canonical `api_register_patient`+P-09 reused.**
- P-12 acceptance NOT met. Remaining blockers + next exact task recorded.

## 2026-11-26 · P-12 3.2 end-to-end wiring implemented (still NOT full acceptance; honest partial)
- Reused `wumi-hive`... no. wumi-health only. **`OutboxReplayService.replayCallback` `patientRegister` branch** in `lib/core/outbox/outbox_provider.dart`: `patient_register`/`api_register_patient`, `p_request_id=entry.idempotencyKey`, strips `_base_version`/`_patient_id`, NOT `api_replay_outbox_write`, verified `registered`/`already_active`/`idempotent_replay`, `markConflict` on `not_authorized`/`not_authenticated`/`invalid_cnic`/`cnic_matches_existing_record`/`already_active`/`idempotency_conflict`/`outbox_conflict`, retryable backoff else, **no PHI logs**. 
- **`ClinicianLookupRepository.registerPatientOffline(OutboxDatabase,...)`**: `patientRegister`, `api_register_patient`, stable `requestId` (client UUIDv4 `Random.secure`, no `uuid` dep), minimal `p_*`, `p_request_id=key`, existing encrypted `enqueue`, no merge, no PHI. `ClinicianLookupException.isOffline`. `registerPatient` `requestId`. 
- **`ClinicianRegisterNotifier.register`**: `requestId`; **offline→`registerPatientOffline`+`RegisterOutcome.pendingSync`**; `registered→success`,`alreadyActive`,`duplicateUnclaimed`, `not_authorized`/`not_authenticated`/`invalid_cnic`/`idempotency_conflict`/server→`error`, never confirm pending. `RegisterOutcome.pendingSync` + `RegisterPatientScreen` snackbar `Pending sync`. 
- **P-12 backend + Flutter tests:** pgTAP 13/13 + my Flutter `patient_register_outbox_test` 3/3 + `clinician_register_test` 8/8; `flutter test test/core test/features/clinician` **+367**; `flutter analyze` clean; P-08 31/lint/build/4 unaffected. **no commit; :64322; no production; no HIVE.**
- **P-12 NOT marked complete:** concurrent-retry DB test not executed; `patientRegister` replay branch not E2E'd against real Supabase+offline; app-termination/device-restart recovery for `patientRegister` not proven; richer pending/confirmed/action-required UI; canonical `api_replay_outbox_write` not used for patientRegister; `pendingSync` UI minimal.

## 2026-11-26 · P-12 CLOSE sprint — four proof gaps: concurrency proven, restart proven, real backend proven; strict P-12 still partial
- **Gap 1 concurrency:** genuine independent-connection concurrent tests (`psql` parallel) on `:64322`. Same key+identical concurrent→one patient+one request+replay(same patient_id/claim_code/app_id); same key+DIFF concurrent→`idempotency_conflict`; diff key+same CNIC concurrent→one `registered`+`cnic_matches_existing_record`, no `23505`, no partial, no dup; no cross-facility; txn rollback. **Added `20261126000201_cnic_concurrent_on_conflict.sql`** (`api_register_patient_impl` `patient_identifiers` `ON CONFLICT (value_bidx) WHERE type='cnic'...DO NOTHING`+`IF NOT FOUND THEN RAISE cnic_matches_existing_record`; no dup; no partial). scripts `wumi-health/supabase/tests/patient_registration_concurrency*.sh`. applied :64322; NOT production; no commit. 
- **Gap 3 app termination/device restart + interrupted replay:** `patient_register_restart_test.dart` **PASS** — persistent on-disk Drift, capture offline, close (terminate), reopen, `recoverStrandedReplaying`, original `p_request_id`, encrypted, exactly one op, no loss. **NOT physical-device.** 
- **Gap 2 real replay integration:** **real local Supabase `:64321`/`:64322` supabase-js** `clinic.admin`→`api_register_patient(p_request_id)` `registered`/`idempotent_replay`/`idempotency_conflict`/`cnic_matches_existing_record`/`invalid_cnic`/`not_authenticated`(anon→`permission denied` + no-uid `not_authenticated`)/`not_authorized`, P-09 `api_find_possible_patient_duplicates`, **no mocks, synthetic**. My Flutter `patientRegister` replay branch tested (`patient_register_outbox_test` +3). **Flutter+`OutboxReplayService`+real-Supabase unmocked test `patient_register_replay_test.dart`: NOT GREEN in `flutter test` (test-infra `MissingPlugin shared_preferences`→`SharedPreferences.setMockInitialValues`→local `AuthUnknownException 400` on signIn; real `gotrue` `curl` 200). NOT counted.** 
- **Gap 4 tri-state:** existing `RegisterOutcome` maps pendingSync/confirmed(`success`+`alreadyActive`+`idempotent_replay`)/action-required(`duplicateUnclaimed`+`error`); `pendingSync` not confirmed; `markConflict`; retryable backoff vs `markConflict`. **full richer tri-state UI + retryable-not-permanent NOT finished.** 
- STRICT P-12 NOT MET. no commit; :64322; no HIVE/website/Desktop/production/RLS-weaken/PHI.

## 2026-11-27 · P-12 GREEN REAL REPLAY sprint
- Resolved `MissingPlugin shared_preferences` in `patient_register_replay_test.dart`: `TestWidgetsFlutterBinding.ensureInitialized`, `SupabaseClient` direct + `FlutterAuthClientOptions(localStorage: EmptyLocalStorage())`/`Supabase.initialize`, `detectSessionInUri:false`, `autoRefreshToken:false`, **no shared_preferences**; test bootstrap order; teardown. 
- **Local Docker was down (`Cannot connect to Docker daemon`); `open -a Docker` + `npx supabase start`; GoTrue `curl` 200; `:64322` separate; not production.** 
- Remaining: `patient_register_replay_test.dart` still **`AuthUnknownException empty 400` on signInWithPassword** despite `gotrue curl` 200 + real `api_register_patient` verified + earlier real supabase-js proof. **NOT GREEN; not counted.** P-12 NOT claimed. no commit; no HIVE; no website; no production; no PHI.

## 2026-11-27 · BOUNDED auth-test-harness fix + demo workflow
- **One bounded diagnostic+fix cycle on `AuthUnknownException`.** Evidence: `MissingPlugin` already resolved; `EmptyLocalStorage`; real `SupabaseClient`; independent `curl` gotrue `/token` **200**; `package:http` gotrue in flutter test **400 bodyLen0 + NO new gotrue container logs**; `curl` again 200; real `api_register_patient` verified + real backend proven. **Not backend auth.** 
- **One minimal evidence-based fix applied:** fallback `package:http` POST local gotrue + `SupabaseClient.auth.setSession(refresh, accessToken)`. **NOT service-role; NOT mocked RPC; NOT bypassing authz/RLS; synthetic.** `package:http` ALSO gotrue 400 in flutter test + no gotrue logs → **bounded rule met → `patient_register_replay_test.dart` `BLOCKED — TEST HARNESS`, not PASS.** P-12 NOT claimed. 
- **Proceeded to demo despite blocked:** `wumi-platform` `npx playwright test reception-registration + schedule-recovery + write-path` **9 passed**; P-08 reception + `patient.register` + schedule + clinical write path + `ok=registered` + duplicate + no-fake. no commit; no production; no HIVE; no website; no protected weakening.

## 2026-11-27 · FINAL November 30 demo rehearsal + stability freeze
- Clean env verified: Docker up; `npx supabase start`; product `:64322`; `supabase :64321` 200; **`:64330` separate**; `wumi-hive-registry` NOT used (left stopped; NOTHING HIVE modified); no stale `:3100`; `wumi-health-launchpad` no; Desktop no; HIVE no; no production; no commits.
- **Rehearsal 9/9** `npx playwright test reception-registration schedule-recovery write-path` **9 passed**. P-08 **31/31**, lint, `web build=0`, `phi logs`,`design tokens`. `flutter analyze` no errors (1 info in blocked test); `flutter test test/core test/features/clinician` **+368**. `patient_register_replay_test.dart` **`BLOCKED — TEST HARNESS`** NOT reopened NOT PASS. 
- **No new demo-blocking defects found; no feature changes; no unrelated refactor; `P-12 NOT COMPLETE`; physical-device NOT VERIFIED; FREEZE.**


================================================================================
=== SOURCE FILE: MEMORY.md ===
================================================================================

# WUMI MEMORY — durable project memory

> Agents: this file holds long-lived facts. Read it BEFORE working.
> Working state lives in `SESSION_STATE.md`; history in `LOGS.md`.

## The two surfaces of this project

1. **Investor materials program** (this root dir, `vault/`) — pitch decks, verified facts, financials, targets. $500K pre-seed SAFE, $6.0M post cap (locked 2026-08-26).
2. **The website** (`wumi-health-launchpad/`) — wumihealth.com on Vercel (React+Vite+Tailwind v3+shadcn, auto-deploy from GitHub `Ayazx/wumi-health-launchpad`). Its deep state: `wumi-health-launchpad/docs/`.

## HIVE engineering runtime (durable facts)
- HIVE-00 is a permanent AI Founder session (`hive-00-founder`, server :4131, identity in `wumi-hive/state/00-founder.tsv`). HIVE-01 Chief = :4111. Specialists :4112–:4120.
- The ONLY durable HIVE registry is the dedicated Postgres container on `127.0.0.1:64330`. `HIVE_DATABASE_URL` must be pinned in every `wumi-hive/workspaces/*/.opencode/opencode.json`; never rely on shell env or on the product DB (:64322), which `npx supabase db reset` wipes.
- Founder-only tools: `hive_founder_instruction` (actually prompts Chief session), `hive_chief_report`, `hive_founder_escalation`, `hive_exec_state_*`, `hive_exec_status`. Reserved human decisions go to an escalation; no restricted action is performed by the AI Founder.
- Acceptance standard unchanged: named tests, independent QA + security, commit hash, registry evidence. An agent claim of "N passing tests" without named tests is not evidence.

## Product (one paragraph, stable)
Wumi Health — Pakistan-origin digital health: clinic OS + patient-held consent-governed
CNIC-anchored records + labs/pharmacy rails. Pakistan first, MENA next. Pre-seed.
Data thesis: captures continuous, real-time real-world clinical data from underrepresented
corridors to solve the global medical AI and pharmacogenomic data bottleneck.

## Verified facts (NEVER fabricate, never drift)
- 6 of 13 build phases closed
- 748 database security assertions passing
- 40 tables under row-level security
- 26 tables with immutable audit
- Free-text PHI encrypted at rest
- Consent: "The patient decides who sees what. Denial always wins."
- Identity: CNIC-anchored records + scannable QR health card
- Labs: results publish straight to the record. Pharmacy: fail-closed drug-interaction checker (In flight)
- Status vocabulary on the site: exactly two labels — "Live" / "In flight"
- Canonical financials: `vault/02_verification/FINANCIALS_VERIFIED.md` §3 ($36K→$1.06M rev, peak need ~$475K, EBITDA+ FY29)
- Claim source of truth: `vault/02_verification/VERIFIED_FACTS.md`
- Dead numbers (never resurrect): $275M PK SOM, $222M/$128M Y5 revenue, "breakeven 2026", 9–12mo runway, LTV:CAC 14.6x/43.5x, "<3%/mo churn"

## Strategic AI & Scientific Data Foundation (Core Thesis)
- Vision: Unifying clinic EMRs, hospital HMISs, and medical literature (PubMed/journals) into an automated, continuous intelligence stream.
- Medical AI bottleneck: 75–80%+ of global clinical trials, genomic datasets, and healthcare AI benchmarks derive exclusively from Western/Caucasian cohorts, ignoring regional genetic and metabolic variations (e.g., CYP450 polymorphisms) and causing variable drug efficacy.
- Research data (THESIS, NOT BUILT): patients would opt in per purpose; de-identification does not exist (G-44/G-47), no clinical data leaves the tenant (PRIVACY.md P-10). NEVER say "cryptographically anonymized" or "anonymous" — see WUMI_ADVISOR_MEMO.md N-01.
- Multi-engine monetization: (1) Hospitals subscribe to intelligence tools to reduce diagnostic times, lower mortality rates, and increase survival rates; (2) Anonymized, region-locked real-world data and literature licensed to global pharma to manufacture population-tailored drugs; (3) Clinic OS & embedded rails.

## Advisor-facing company brief (2026-11-17)
- Final deliverable: root `WUMI_Company_Brief.pdf` (15 pages, typeset from HTML by headless Chrome). Formal plain English, non-technical reader. No financial figures, projections, references, verification labels or "founder says" attributions. Covers purpose, long-term vision, potential, every system/engine and how it works, where we stand, known constraints, longer-term directions, advisor asks.
- Superseded and deleted: `WUMI_ADVISOR_MEMO.md` — it carried the meta-content the founder rejected. Do not recreate that format.
- Underlying facts still stand: delete "national biosecurity surveillance layers" from deck HTML; research/de-identification/AI are design-only; war-zone/humanitarian absent from current material; `vault/04_decks/Wumi_VC_Answer_Bank.md` remains an unreconciled second lineage — keep out of advisor packs.

## Corporate diligence data room (2026-11-18)
- `WUMI_CORPORATE_DUE_DILIGENCE/` holds 36 substantive PDFs + master-control reports. Separate WUMI-DD-HIVE, read-only on sources, one session + independent reviewer per document. Final audit dd-00-final-qa produces 00.7.
- Data room is internal-only: audit restatement, credential rotation, signed LOIs, named clinical officer and de-identification remain open. Never present as legal/clinical/compliance approval.
- Source baseline: 3,284 hashes; no DD agent modified sources; concurrent engineering changed REMAINING.md and OUTBOX-DB-CONCURRENCY.md.

## Founders (site shows basic info only)
- Muhammed Musa — Founder & CEO, Ph.D. CS, leads all engineering. 51%.
- Ayaz Ahmed Awan, MD — Co-founder, practicing physician, 12+ publications, founded MCORP. 49%.
- Bootstrap $20K. Friends 15 yrs.

## User taste (design decisions are judged against this)
- Wants Apple/Google/Oracle/Cerner-class premium; Linear is the reference system he shared.
- Hates: eyebrow chips everywhere, timid type, icon-in-box cards, repeated section grammar,
  "AI slop", white bg leaking into dark variants, fabricated anything.
- Likes: serif display + bold sans mixed type, acid `#c7ff2e` used sparingly, product-UI-first
  (dashboard as the hero visual), editorial rows over card farms, one conversion path.

## Infrastructure facts
- **Site build (current program)**: separate B2B marketing site, two parallel tracks
  (hand-built Vite+vgpu at `wumi-health-launchpad/docs/design-system/site/v2/` AND
  OpenDesign run) — live state in `SESSION_STATE.md`. vgpu 0.4.1 (vercel-labs):
  `init()` → `surface()` → `effect(gpu, wgsl, {set:{params:{...}}})` → `clock()` →
  `frameLoop()`; fullscreen `@fragment` with uv at `@location(0)`; uniform struct
  bound `var<uniform> params: Params` + set keyed by binding name. Docs
  `https://vgpu.sh/llms.txt`; `npx vgpu examples search|show|cat|pull` gallery
  (e.g. `npx vgpu examples cat nextjs-flare renderer.ts`). npm install in site/v2
  needs `--legacy-peer-deps`.
- **52-component library** (grammar authority): `wumi-health-launchpad/docs/design-system/components/` + index.html. Lagoon Ink dark default (canvas #09181b, acid #c7ff2e ≤5% one block, tide #00cec9) + Clinic Paper light; The Seasons serif + Satoshi + JetBrains Mono; outExpo cubic-bezier(0.22,1,0.36,1) 120/180/320/700ms, press .98, radii 10/14/18/pill; exactly two status labels "Live"/"In flight".
- **Variant program (superseded)**: 27 design-system showcase pages; batch driver `.od_batch/od_batch_v2.py`. Working model: `opencode/ling-3.0-flash-fin-free` via OpenDesign MCP (kimi-k3/z-ai-free/codex/claude all dead — reasons in LOGS 09-04).
- **OpenDesign**: app 0.21.1, daemon random port per launch (parse `namespaces/release-stable-intel/logs/daemon/latest.log`); never npm-install inside app (ENOENT tarballs); sqlite shadow-install recipe in SESSION_STATE. OD runs take 5–30 min; poll open-design_get_run every 30–60s; never cancel out of impatience; never write files into the OD project.
- Website: Vercel project `prj_EltNoSdWCAfpLEKtXJ5UbREzqPat` (`wumihealth.com`), Clinic OS & Patient Web Portal: Vercel project `mcorpltc/wumi-workstation` (`app.wumihealth.com`), team `mcorpltc` (`team_6wW1DXj7t6qbHtbLeIUygwlM`). DNS for `wumihealth.com` is on Cloudflare (`bjorn.ns.cloudflare.com`, `nova.ns.cloudflare.com`).
- Permanent UI/UX/Brand/Motion & Parity Constitution: `wumi-engineering-docs/02-engineering-constitution/07-UI-UX-BRAND-MOTION-AND-PARITY-RULES.md` (enforced via `check-brand-and-ui-rules.mjs` and `wumi-health/scripts/check_ui_rules.sh`).
- Instatic CMS: `/Users/mac/instatic-founder-os` (Bun; `bun run dev` → admin
  localhost:5173/admin, site :3001). MCP endpoint `localhost:3001/_instatic/mcp`,
  write PAT `<REDACTED — rotate Instatic PAT and store in local env only>`.
  **Mutations only work while the user has the Site editor tab open + signed in.**
- MCP helper pattern (recreate if /tmp lost): see `wumi-health-launchpad/docs/imcp_helper.py`.


================================================================================
=== SOURCE FILE: PROJECT_MEMORY.md ===
================================================================================

# Project memory (durable facts — read first, every session)

Last updated: 2026-11-05

## What exists

- **Mobile app:** `Ayazx/WUMI-V1.01` — Flutter 3.44.2, Supabase, 9 seeded roles, staff roles require TOTP (`scripts/dev_totp_codes.sh` prints live codes).
- **Local stack:** `npx supabase@3.0.0 start` in that repo; API `127.0.0.1:64321`, Studio `64323`, Mailpit `64324`.
- **Measured baseline:** 132 migrations · 60 tables all under RLS · 102 policies · 27 audited tables · 999 Dart tests · 1218 pgTAP assertions.
- **Gap analysis:** `WUMI-V1.01/docs/PRODUCT_GAP_ANALYSIS.md` — what the deck promises vs what the code does. Billing (Engine 1) now exists in `…0131`; still missing: payment rails take (Engine 2), research consent/de-identification, market adapters, AI.

## This repo

Monorepo for the workstation/web platform. Empty by design except docs — the first
app (`apps/hospital-web`) is being scaffolded.

## Conventions

- Domain endpoints under `/api/v1/<domain>`; clients never write clinical or financial tables directly.
- Patient ID is Wumi-generated; CNIC/passport are attributes.
- Every schema change is a migration; every state transition is audited.
- Architecture decisions get an ADR before code.
- Money and clinical records are never last-write-wins.

## Known gotchas

- **Next 16 workstation, dev mode:** client components do not hydrate under `next dev`
  on this machine (HMR websocket fails, no hydration, forms fall back to native GET).
  Verify UI behaviour against `npm run build && npx next start -p 3001`.
- Pages that read cookies need `export const instant = false;` (`dynamic` is rejected
  when `cacheComponents` is on).
- The workstation API layer must call the `api_*` RPCs; role checks live there.
  A clinic admin calling `api_lookup_patient` correctly returns `not_authorized` —
  use a clinician account to exercise lookup.
- Emulator on this Intel Mac: API 36 image never boots; use AVD `wumi34` (API 34, 4 GB, 6 cores). Debug builds ANR under load — use release/profile for demos.
- Android emulator reaches the host stack at `10.0.2.2:64321`, not `127.0.0.1`.
- Local GoTrue stores TOTP secrets in `auth.mfa_factors.secret` (dev only, never in a hosted project).
- **`public.encounters` and `appointments` are not clinician-readable by table RLS**
  (`p_encounters_select` is patient-self only; appointments select is gated on
  `is_patient_self` / `is_patient_proxy` / `provider_sees_appointment`), and the
  narrative columns are `*_cipher`. Clinician surfaces read through RPCs:
  `api_get_clinician_summary`, `api_list_patient_encounters`, `api_get_provider_schedule`.
- **`api_lookup_patient` returns `{found, patient_id, app_id, given_name, …}`** — not a
  patient row, and `patient_id` (not `id`) is the key. A 13-digit CNIC must be digits
  only (dashes return `found:false`); the `WMH-…` health-card number is a record id,
  while `card_token` is an opaque scanned value.
- Slot grouping by clock time is wrong: availability windows are contiguous blocks
  (09:00–13:00 + 17:00–20:00 here), so render one ordered grid instead of buckets.
- `api_get_provider_schedule` defaults its window to the **facility-local day**, which is
  what a front desk means by "today" — do not compute `from`/`to` in UTC yourself.
- `api_lookup_patient` is clinician-only, so the front desk cannot resolve a patient by
  CNIC. Billing therefore opens from the queue's **Bill** action (patient + appointment
  come from the visit), not from a CNIC box on the billing screen.
- `auth.mfa_factors` is seeded by `supabase/seed.sql` with fixed dev TOTP secrets, so a
  `supabase db reset` no longer leaves staff unable to reach aal2. Codes:
  `wumi-health/scripts/dev_totp_codes.sh` or `apps/hospital-web/scripts/dev-totp.mjs <email>`.
- Billing RPCs gate on `billing.manage`; only `clinic_admin`, `hospital_admin` and
  `super_admin` hold it. A doctor may read a patient's invoice, never the org ledger.
- `api_dispense_medication` requires (a) a step-up password, (b) a unit that matches the
  prescription (`dose_unit` when `dispense_unit` is null) and (c) for blocked
  interactions, the full per-interaction ack payload — a bare note is refused with
  `contraindicated_blocked`. Lab/pharmacy inbox RPCs scope to the caller's own facility,
  so `p_organization_id` on accept is a courtesy, not the gate.

- **Colour literals are a build failure.** `npm run lint` also runs
  `scripts/check-tokens.mjs`, which refuses any Tailwind palette shade (`red-300`) or
  hex colour in `src/` outside `globals.css` (G-75). Use `text-danger`,
  `bg-success-surface`, `bg-warn-surface`, `bg-accent-surface`.
- **Design tokens live in `apps/hospital-web/src/app/globals.css`** as CSS custom
  properties exposed through Tailwind's `@theme inline` (`bg-surface`, `text-ink-3`,
  `border-line`, `bg-warn-surface`, …). No hex literal outside that file. Three
  primitives: `components/ui/button.tsx`, `banner.tsx`, `status-badge.tsx`.
- **Every refusal code the workstation's RPCs can raise has a sentence** in
  `src/lib/errors.ts` — 34 codes from the RPC bodies plus `reauth_required`,
  `step_up_required` and `reason_required` from the authz helpers. The fallback
  still prints the bare code, so a NEW RPC code degrades to "Something went wrong
  (code)". The list was produced by scanning `wumi-health/supabase/migrations` for
  `RAISE EXCEPTION '<code>'` inside each function the workstation calls; it is
  hand-maintained and cross-repo, so nothing enforces it.
- **Refusal codes are rendered as sentences by `src/lib/errors.ts`.** The RPC raises
  `P0001` with a stable snake_case code (`not_authorized`, `invalid_argument`,
  `contraindicated_blocked`, …); the UI shows a human sentence plus the code in
  parentheses. Never print the bare code.
- **Stale chunk = 500 on `/_next/static/chunks/*.js` → `ChunkLoadError` → no hydration.**
  A `next start` left running from an older build makes every client component look
  dead (a form submit silently reloads the page). Fix: `pkill -f "next start"`, delete
  `.next`, rebuild. Symptom seen 2026-11-07: a client form's submit button stayed
  disabled and Playwright timed out clicking it.
- **Client forms must gate their submit until hydrated** (`useEffect` → `ready`), or an
  unhydrated click reloads the page instead of running the handler. Playwright's
  `click()` waits for `enabled`, so the same guard makes the test stable.
- `/reception` lookup is clinician-only (`api_lookup_patient` needs `encounter.write`),
  so `clinic.admin` gets `not_authorized` there — verified in a browser 2026-11-07.
  That is gap G-28, not a bug to paper over.
- **Ciphertext is row-bound for all 18 `*_cipher` columns** (`wumi1.<tag>.` inside the
  plaintext, enforced by `authz.bind_row_cipher(column)`; the tag is
  `<table>|<row id>|<column>`, and `patient_identifiers` keeps its stricter
  patient+type tag). `authz.decrypt_phi` strips the tag, so readers are unchanged; a
  ciphertext copied onto another row raises `ciphertext_context_mismatch`.
  `authz.phi_binding_report()` measures rows, not columns — and counts only non-NULL
  ciphers, because a table with no ciphertext is not "unbound". Legacy rows bind on
  their next write; `wumi-health/scripts/backfill_phi_binding.sql` does it in bulk
  (`mode=dry_run` first).
- **`api_record_payment` now takes `p_idempotency_key`** (5th arg, default null) and the
  4-arg signature was dropped. A replay returns `replayed: true` and writes nothing.
- **A new public table fails `audit_trigger_gate_test`** unless it has the
  `authz.audit_row()` trigger or is added to that test's non-PHI allow-list with a
  written reason. Add the trigger for anything carrying a patient id.
- **`api_get_invoice` returns payments with `received_at`, not `paid_at`.** A receipt
  that read `paid_at` printed a dash where the time of payment belongs (fixed
  2026-11-12). Check the RPC's own key names before binding a new field.
- **A bill starts as an EMPTY draft.** The workflow is add-line → issue (which freezes
  the lines) → take money; the server refuses to skip a step, and `api_issue_invoice`
  refuses an invoice with no lines. The queue's **Bill** action only creates it.
- **The demo has a reset script**: `wumi-health/scripts/demo-reset.sh`. The Playwright
  write-path tests are real writes, so a database used for a demo must be reset after
  them or the patient record shows `CBC panel E2E-<timestamp>`.
- **The demo itself is a script**: `apps/hospital-web/scripts/demo-walkthrough.mjs`
  signs in for five roles, drives the whole loop and writes 15 asserted screenshots.
  It fails loudly rather than screenshotting a wrong screen. See `docs/DEMO.md`.
- **The demo mutates the seed, so order matters**: reset → `npx playwright test` →
  reset → demo. It books the day's open slots and signs the open encounter; after
  signing the chart is closed to the clinician who wrote it (G-84), so the smoke
  test that expects the encounter form fails on a demo-used database.
- **Access to a chart comes from an open treatment relationship.** Signing a visit
  ends it. This is why the patient page renders "nothing on this patient is visible
  to you right now" rather than an empty chart — an empty chart reads as "nothing
  wrong with this patient", which is the dangerous lie.
- **The encounter form carries `encounterId` and `expectedUpdatedAt`.** Without the
  first, every save minted a new encounter; without the second, two clinicians
  silently overwrote each other (G-65).
- **The e2e workflow is inactive by design** until `WUMI_SCHEMA_TOKEN` +
  `WUMI_SCHEMA_REPO` exist; it reports `::notice::` and skips rather than failing.


================================================================================
=== SOURCE FILE: SESSION_STATE.md ===
================================================================================

# SESSION STATE — what's in flight right now

## DONE: Master Brand, Unified Domain, Role Analytics, Patient Web Portal, Flutter 25-Module Parity, Deck v5 & 200/200 E2E Release (`2026-12-01`)
- **All 3 Repos Pushed to `main` & GitHub Actions CI 100% GREEN:**
  - `Ayazx/WUMI-V1.01@2d5f7e3` — **CI GREEN** (`analyze · test`: `check_ui_rules.sh` PASS, `flutter analyze` 0 issues, **1,034 Flutter tests PASS**; `migrations · pgTAP`: **111 files / 1,853 assertions PASS**; `secret scan`: PASS). Includes `20261202000215_role_and_patient_analytics.sql` (`api_get_role_analytics`, `api_get_patient_health_analytics`, `api_get_platform_analytics`), official `WumiLogo.mark`, `WumiMotion` (`outExpo`), new `lib/features/analytics/` interactive `fl_chart` dashboards across all roles, and migrations `0209`–`0214` mobile parity across all 25 Flutter modules.
  - `Ayazx/WUMI-Platform@6284ea6` — **CI GREEN**. Includes official Wumi brand kit (`<WumiLogo variant="full"|"mark" />`, favicons), exact `FRAG_AURORA` WebGL2 hero shader on `/login`, `/login/mfa`, `/login/forgot-password`, `/login/reset-password`, `/register` (strictly locked to website Dark/Light theme pre-login, zero marketing copy, `← wumihealth.com`), Demo Authenticator live rotating 6-digit TOTP card + 30s countdown + Fill & Verify (`GET /api/demo/totp`, strictly gated to `WUMI_DEMO_MODE=true` + `@wumihealth.dev`), top-level `Analytics` (`/dashboard`) role-adaptive multi-chart hub (`7D/14D/30D/90D`), Break-Glass Review Queue (`/operations`), Clinician Provider Badge QR Modal (`/worklist`), complete **11-route Patient Web Portal** (`/patient/*` + dynamic FHIR R4 `/api/patients/me/export` + fail-closed middleware/layout isolation), and automated CI guardrail `scripts/check-brand-and-ui-rules.mjs`.
  - `Ayazx/wumi-health-launchpad@245a462` — Purged all `.vercel.app` links → `https://app.wumihealth.com/login` with live Dark/Light cross-subdomain theme handoff (`?theme=` + `.wumihealth.com` cookie), smooth WebGL theme `lerp`, official Wumi W mark favicons/icons, deployed to Vercel production (`dpl_EtQusDvjrqb4fSs23ag7ZdL3bkcm`, `READY`), and `wumi-hive/config/website-freeze.sha256` cleanly re-sealed (`ALL OK`).
- **Verified Post-Edit Gates (`hospital-web`):** `npm run lint` (**0 errors**, 380 PHI-clean, tokens + brand/UI rules PASS), `npm run test:unit` (**41/41 PASS**), `npx next build --webpack` (**50/50 pages**), `node scripts/client-bundles.mjs` (**0/77 oversized chunks**), `WUMI_DEMO_MODE=true npx playwright test` (**200/200 PASS**, 0 failures, 0 console/hydration errors, 0 `axe-core` WCAG 2.2 AA violations across all routes & all 4 themes).
- **Live Deployments & Local Demo:**
  - `https://wumihealth.com` — **LIVE** (`dpl_EtQusDvjrqb4fSs23ag7ZdL3bkcm`).
  - `https://app.wumihealth.com` (`mcorpltc/wumi-workstation`) — **LIVE WITH HTTPS TLS** (`dpl_CrazWmMWaYXTyNy3EYqxnNgRrVs5`, `READY`, Vercel TLS cert issued & verified `HTTP/2 200` on `https://app.wumihealth.com/login`; `https://wumihealth.com/login` → `307` → `https://app.wumihealth.com/login`).
  - **Remaining Cloud DB Step:** Run `npx supabase db push` from `wumi-health/` when ready to publish migrations `0209`–`0215` to the hosted Supabase project backing `app.wumihealth.com`.
  - **Local Demo Server (`http://localhost:3100`):** **LIVE** (`WUMI_DEMO_MODE=true`) pre-loaded with rich 14-day clinical/lab/pharmacy/rails demo dataset (`scripts/demo-prepare.sh`).
- **Product Screenshots & Deck v5 Synced:**
  - 14+ application-ready 2× Retina product screenshots saved to `/Users/mac/Founder-OS/WUMI/product-screenshots/` (and mirrored in `vault/04_decks/screenshots/`).
  - Updated `vault/04_decks/wumi_global_deck_v5.html` (Slide 8 live 2× Retina Clinic OS + Patient QR Health Card screenshots, `wumihealth.com` / `app.wumihealth.com` links, removed deprecated biosecurity phrasing on Slide 14) and re-exported `vault/04_decks/wumi_global_deck_v5.pdf` (**14 pages** verified).
- **Permanent Governance Installed:** Created `wumi-engineering-docs/02-engineering-constitution/07-UI-UX-BRAND-MOTION-AND-PARITY-RULES.md`, linked in `AGENTS.md` and `MEMORY.md`, and enforced via CI guardrails in both product repos.

## IN FLIGHT: Product Demo Video Rebuild & ElevenLabs Voiceover (`2026-12-01`)
- Saved both production prompts (ElevenLabs timestamped VO script + full high-motion Agent rebuild prompt using real Flutter & Web Workstation captures) at [WUMI_DEMO_VIDEO_PRODUCTION_PROMPTS.md](file:///Users/mac/Founder-OS/WUMI/vault/04_decks/WUMI_DEMO_VIDEO_PRODUCTION_PROMPTS.md). Waiting on ElevenLabs MP3 / go-ahead to execute the `wumi-intro-video/` rebuild.

## DONE: 60fps 1080p Studio Intro Video Produced (`wumi-intro-video/`, `2026-12-01`)
- Built Remotion project `wumi-intro-video/` (`1920x1080`, `60fps`, `60.0s` / `3,600` frames, `Lagoon Ink` + `Clinic Paper` + `Tide` + `Acid Lime` motion graphics) showcasing **both** the Flutter Mobile App (CNIC QR card, longitudinal record with SVG leader lines, consent & access history) and the real 2x Retina Web Clinic Workstation (`screen-ehr-vitals-dark.png`, `screen-pharmacy-dark.png`, `screen-dashboard-dark.png`, `screen-rails-dark.png`), plus verified DB security metrics (`40` RLS tables, `26` audit tables, `1,835+` DB assertions).
- Rendered & verified: [Wumi_Intro_2026.mp4](file:///Users/mac/Founder-OS/WUMI/wumi-intro-video/out/Wumi_Intro_2026.mp4) (`1920x1080`, `60fps`, `h264`, `60.0s`, `13.9 MB`).

## DONE: 90-Second Studio Intro Video AV Script (`2026-12-01`)
- Authored [WUMI_Intro_Video_Script.md](file:///Users/mac/Founder-OS/WUMI/vault/04_decks/WUMI_Intro_Video_Script.md) — a timestamped (`00:00–01:30`) motion-graphics + voiceover + SFX production script covering the problem ("why"), Wumi Mobile App (CNIC QR card, timeline, consent), Web Clinic Workstation (EHR, Vitals Trend Strip, Lab critical alerts, Pharmacy hard-stop, Executive Dashboard & Wumi Rails), verified security posture (40 RLS tables, 26 audit tables, PHI encrypted at rest, 1,835+ DB tests), and regional clinical data vision.

## DONE: Clinic Pilot Program LOI Template (`2026-12-01`)
- Created a 1-page, letterhead-ready, non-binding clinic pilot Letter of Intent template across Markdown ([WUMI_Clinic_Pilot_LOI_Template.md](file:///Users/mac/Founder-OS/WUMI/vault/04_decks/WUMI_Clinic_Pilot_LOI_Template.md)), print-ready A4 HTML ([WUMI_Clinic_Pilot_LOI_Template.html](file:///Users/mac/Founder-OS/WUMI/vault/04_decks/WUMI_Clinic_Pilot_LOI_Template.html)), typeset 1-page PDF ([WUMI_Clinic_Pilot_LOI_Template.pdf](file:///Users/mac/Founder-OS/WUMI/vault/04_decks/WUMI_Clinic_Pilot_LOI_Template.pdf), verified `PDF pages: 1`), and editable Word `.docx` ([WUMI_Clinic_Pilot_LOI_Template.docx](file:///Users/mac/Founder-OS/WUMI/vault/04_decks/WUMI_Clinic_Pilot_LOI_Template.docx)) addressed to **Wumi Health (Private) Limited** (SECP No. 0302633).

## IN FLIGHT / READY FOR EXECUTION: Master Polish, Brand, Unified Domain, Analytics, Web↔Mobile Parity & Audit Prompt (`2026-12-01`)
- **Master Execution Prompt:** Saved at [WUMI_MASTER_POLISH_AND_AUDIT_PROMPT.md](file:///Users/mac/Founder-OS/WUMI/WUMI_MASTER_POLISH_AND_AUDIT_PROMPT.md) (**1,095 lines**).
- **Covers every founder observation & directive:**
  - Pre-flight close of 2 residual Playwright failures (`a11y.spec.ts` `/billing` `<dl>` structure + `golden-path-all-roles.spec.ts` App ID `$` regex) → `140/140`.
  - Unified `wumihealth.com` domain (`https://wumihealth.com` + `https://app.wumihealth.com`, purging all `.vercel.app` links incl. stale `home.html:804` URL) + cross-subdomain Dark/Light theme handoff (`?theme=` + `.wumihealth.com` cookie).
  - Official uploaded Wumi W mark SVG (`#3db597` + `#073651`) vs Full Wumi logo hierarchy (full logo ONLY on headers/footers/auth/print; W mark everywhere else; zero fake polyline `W`s) + unified `Geist` / `Geist Mono` typography across Website, Webapp, and Flutter.
  - Exact `FRAG_AURORA` WebGL2 hero gradient from `wumi-health-launchpad/public/assets/wumi.js` on `/login` & `/login/mfa` (strictly locked to website Dark/Light scheme pre-login; 4-theme switcher unlocked only post-login), operational non-marketing portal copy, Demo Authenticator live rotating 6-digit TOTP card + 1-click Fill & Verify (strictly gated behind `WUMI_DEMO_MODE=true` + `@wumihealth.dev`), Forgot/Reset Password, MFA Account Switch, and `← Back to wumihealth.com`.
  - Top-level `Analytics` (`/dashboard`) navigation + `20261202000215_role_and_patient_analytics.sql` powering interactive multi-charts for Clinic Admin, Doctor, Lab, Pharmacy, Nurse, Super Admin, AND Patient on BOTH Webapp & Flutter.
  - Complete Patient Web Portal (`/patient/*`) + 100% Webapp ↔ Flutter Mobile App feature parity + 25-module Flutter forensic audit & upgrade.
  - Apple/Linear `outExpo` 60fps motion choreography across Website, Clinic OS, and Flutter + `vault/04_decks/wumi_global_deck_v5` brand/screenshot alignment + permanent UI/UX/Parity governance constitution (`07-UI-UX-BRAND-MOTION-AND-PARITY-RULES.md`) and automated CI guardrails (`check-brand-and-ui-rules.mjs`, `check_ui_rules.sh`).

## DONE (LOCAL VERIFIED, UNCOMMITTED): Principal Release Wave — Migration 0214, Rich Seed, 6 pgTAP Suites, Hydration #418 & 4-Theme WCAG Fixes (`2026-12-01`)
- **Backend (`wumi-health/`, uncommitted on `main` above `ce70a82`):**
  - Created `supabase/migrations/20261201000214_longitudinal_timeline.sql` (`api_get_patient_longitudinal_timeline` + `get_patient_longitudinal_timeline` wrapper — `VOLATILE SECURITY DEFINER SET search_path = ''`, direct `authz.rate_limit('clinical_read', 600, 3600)`, 0-leak authority-first, category-scoped consent + break-glass awareness, vault/`record_shares`, AUDIT-02 bracket).
  - Extended `scripts/demo-seed-rich.sql` idempotently (break-glass grants/reviews, critical lab alert, pharmacy safety hold, 2 settlement batches) — verified strictly idempotent across 2x `demo-prepare.sh` + direct re-apply.
  - Added 6 pgTAP suites (`consent_scoping_test.sql`, `break_glass_hardening_test.sql`, `lab_tat_and_critical_escalation_test.sql`, `pharmacy_safety_hold_test.sql`, `settlement_batches_test.sql`, `longitudinal_timeline_test.sql` — **87 new assertions**).
  - Fixed `.github/workflows/ci.yml` `security` (`secret scan`) job missing `pull-requests: read` permission (root cause of PR #1 403 error).
  - **Verified:** `scripts/demo-reset.sh && npx supabase test db` → **`Files=110, Tests=1835, Result: PASS`**; `flutter analyze` → **`No issues found!`**; `flutter test` → **`+1021 ~1: All other tests passed!`**.
- **Frontend (`wumi-platform/apps/hospital-web/`, uncommitted on `main` above `5794f98`):**
  - Fixed React 19 Hydration Error `#418` on `/dashboard` (replaced `<svg><title>` with `<desc>` across all 5 SVG charts).
  - Fixed all `axe-core` WCAG AA contrast violations across all 4 themes (`globals.css` light/sky/navy/dark `--danger`, `--success`, `--accent` tokens + `patient-timeline.tsx` active count badge + `rails/page.tsx` scrollable rollup `tabIndex={0}`).
  - Completed E2E RPC wiring: `patient-timeline.tsx` + `patients/[id]/page.tsx` (`api_get_patient_longitudinal_timeline` + exact filter button accessible names), `consent-breakglass-modal.tsx` + `patients/[id]/actions.ts` (focus restoration, `isLocked` default Break-Glass tab, step-up `<PasswordInput />` + inline error retry keeping dialog open), `notification-bell.tsx` + `shell.tsx` + `src/lib/notification-actions.ts` (persistent critical lab alert Acknowledge), `rails/page.tsx` + `rails-settlement-controls.tsx` (`/rails?view=batches`, `api_list_settlement_batches`, flat invoice-header CSV), `critical-ack-banner.tsx` distinct badge label, and `.github/workflows/ci.yml` `pull-requests: read`.
  - **Verified:** `npm run lint` (0 errors, 330 files PHI-clean, tokens clean), `npm run test:unit` (**41/41**), `npx next build --webpack` (**33/33 routes**), `node scripts/client-bundles.mjs` (**0/53 oversized chunks**), `npx playwright test` → **138/140 passed** (`route-health.spec.ts` **50/50**, `clinical-release.spec.ts` **10/10**, `settlements.spec.ts` **4/4**, zero `#418` hydration errors, zero color-contrast violations; only 2 residual fixes left before commit/push/deploy: `/billing` `<dl>` `definition-list` a11y + `golden-path-all-roles.spec.ts:237` App ID `$` regex).
- `wumi-health-launchpad/` untouched and freeze-verified (`ALL OK`).

## DONE: Neon 100x Clinical Workstation UX Wave (Timeline, Consent/Break-Glass, Critical Lab/Rx Safety & Rails Settlement) (`2026-12-01`)
- **Strict File Ownership (`wumi-platform/apps/hospital-web/src/` only; `wumi-health/`, `wumi-health-launchpad/`, `tests/` untouched):**
  1. **Longitudinal Patient Timeline & Consent / Break-Glass Manager (`/patients/[id]`):**
     - Created `src/components/patient-timeline.tsx` (filterable `All / Encounters / Vitals / Labs / Rx / Consent` rail with live counts, icons, `StatusBadge`, and tabular-nums timestamps) and `src/components/consent-breakglass-modal.tsx` (active consent posture & scopes, `Request Consent` tab wired to `api_request_consent`, `Emergency Break-Glass` tab wired to `api_break_glass_access` with mandatory ≥15-char clinical justification).
     - Wired into both the open `/patients/[id]` banner AND the locked `"This record is not open to you"` screen via `requestPatientConsent` & `triggerBreakGlass` actions in `src/app/(shell)/patients/[id]/actions.ts`.
  2. **Critical Lab Escalation & Pharmacy Safety-Hold Workbench (`/lab`, `/lab/[orderId]`, `/pharmacy`):**
     - Added SLA turnaround-time (`TAT`) column & critical/priority row highlights on `/lab/page.tsx` and `/lab/[orderId]/page.tsx`.
     - Created `src/components/critical-ack-banner.tsx` surfacing Critical (`LL`, `HH`, `CRIT`, `AA`) and Abnormal (`L`, `H`, `A`) analytes with 1-click **Acknowledge critical/abnormal result** persistence before step-up `<PasswordInput />` release.
     - Enhanced `/pharmacy/page.tsx` and `dispense-form.tsx` with top-level Clinical Safety Posture banner, upgraded `CLINICAL HARD-STOP · DISPENSE BLOCKED` cards, 2-step Major Interaction override checklist (`Mandatory override reason` + step-up `<PasswordInput />`), keeping `<DispenseForm />` as the sole `<form>` in claimed rows.
  3. **Wumi Rails Settlement Batches, Revenue Analytics, CSV Export & A4 Print (`/rails`, `/billing`):**
     - Created `src/components/rails-settlement-controls.tsx` and `src/components/billing-export-controls.tsx` (non-PHI RFC-4180 CSV download + `<PrintButton label="Print statement" />`).
     - Added daily **Settlement Batches** (`STL-YYYY-MM-DD`: Gross Collections, 2.5% Wumi Rails Fee, Net Clinic Payout, Reconciliation Status), proportional Settlement Split bar, and `@media print` A4 statement headers on `/rails` and `/billing`.
- **Verified Post-Edit Gates (Local Uncommitted on `wumi-platform` `main`):**
  - `npm run lint`: **0 errors** (design tokens clean across all 4 themes; 313 files PHI-log clean).
  - `npm run test:unit`: **41/41 passed**.
  - `npx next build --webpack`: **33/33 routes compiled cleanly** (0 TypeScript errors).
  - `wumi-health-launchpad/` freeze: **`FREEZE_ALL_OK`**. Local server refreshed on `http://localhost:3100`.

## DONE: Greatest Demo Ever — Official 4-Theme Engine & Micro-UX Polish (`2026-12-01`)
- **Master Prompt:** Saved at [DEMO_FINAL_POLISH_PROMPT.md](file:///Users/mac/Founder-OS/WUMI/DEMO_FINAL_POLISH_PROMPT.md).
- **Shipped (`Ayazx/WUMI-Platform@6a249b7`, `main` + `sprint/demo-and-audit-fixes`):**
  - **Official 4-Theme Engine (`globals.css`, `layout.tsx`, `theme-toggle.tsx`, `command-palette.tsx`):** Full WCAG 2.2 AA support for **Lagoon Ink** (`dark`), **Clinic Paper** (`light`), **Sky Clinical** (`sky` — clinical teal on `#f2fafc`), and **Teal · Navy · Gold** (`navy` — institutional hospital navy `#0a1822` + teal + gold), zero-FOUC persistence, 4-theme sidebar popover picker with dual-tone swatches, and 4 quick-switch theme commands in `Cmd+K`.
  - **Micro-UX Polish ("Little Things That Matter"):** Reusable `<PasswordInput />` (Show/Hide eye toggle + live Caps Lock indicator) wired into `/login` and step-up gates (`/pharmacy`, `/lab/[orderId]`, `/staff/[userId]`); `<CopyButton />` (1.8s `Copied` feedback) on Patient App ID (`/patients/[id]`), Invoice numbers (`/billing/[id]`), and Staff Invite codes (`/staff`); smart numeric 6-digit `<MfaCodeInput />` (`0/6` → `6/6` counter) on `/login/mfa`; collapsible 1-click **Demo accounts** quick-fill drawer on `/login`.
  - **Shell Telemetry & Ergonomics:** `(shell)/loading.tsx` route skeletons, dismissible `<Banner />`, `?` Keyboard Shortcuts modal (`shortcuts-help.tsx`), and live facility-local clock pill (`live-clock.tsx`) in `shell.tsx`.
  - **E2E & WCAG Verification (`tests/demo-polish.spec.ts`):** 4 new Playwright tests verifying password reveal, 4-theme switching + reload persistence + axe WCAG AA in **Sky Clinical** and **Teal · Navy · Gold**, `?` shortcuts modal, and copy button.
- **Verified Post-Edit Gates & Deployments:**
  - `hospital-web`: `npm run lint` (0 errors, 308 PHI-log files clean, zero raw hex/palette leaks), `npm run test:unit` (**41/41 passed**), `npm run build` (**33/33 routes**), `npx playwright test` (**77/77 passed**, 3.2m, incl. axe WCAG AA across all themes).
  - Visually inspected screenshots of `/login` (Show Password + Demo accounts), **Sky Clinical** `/dashboard`, and **Teal · Navy · Gold** `/dashboard`.
  - `wumi-health-launchpad/` freeze: **`FREEZE_ALL_OK`** (strictly read-only).
  - **Vercel Production (`mcorpltc/wumi-workstation`):** **LIVE** at `https://wumi-workstation.vercel.app` (`dpl_AtKsasPQRjCRhoYmnz8Sw4ESbkWt`, `READY`).
  - **Local Demo Server (`http://localhost:3100`):** **LIVE** with the rich 14-day demo dataset (`demo-prepare.sh`) pre-loaded.

## DONE: Demo-Day Dominance Sprint — Rich 14-Day Demo Seed, Vitals Telemetry, Print Reports, Next-Wave E2E & 5-Deck Screenshot Upgrade (`2026-12-01`)
- **Master Execution Prompt:** Saved at [DEMO_DAY_DOMINANCE_PROMPT.md](file:///Users/mac/Founder-OS/WUMI/DEMO_DAY_DOMINANCE_PROMPT.md).
- **Lane A — Rich 14-Day Hospital Demo Seeder (`Ayazx/WUMI-V1.01@2b14401`, `main` + `sprint/demo-and-audit-fixes`):**
  - Created idempotent `wumi-health/scripts/demo-seed-rich.sql` + `wumi-health/scripts/demo-prepare.sh` layered cleanly on top of `demo-reset.sh` (`supabase/seed.sql` untouched → **104/104 pgTAP / 1,748 tests PASS**).
  - Populates 14 days of live clinical activity: 45+ appointments & 38+ encounters, PKR 135.5K–145K collected + PKR 3,625 Wumi Rails 2.5% take (`14` immutable entries), 24/30 lab & 42/54 pharmacy throughput, 9 active consents, 27 audited reads, 30 multi-point vitals on `Dev Patient`, and pending org application *"Smile Center Dental Clinic"* on `/platform`.
- **Lane B & C — Clinical Chart Polish, Print Reports, Dashboard Parser Fix & E2E (`Ayazx/WUMI-Platform@cc0be86`, `main` + `sprint/demo-and-audit-fixes`):**
  - Added pure-SVG `VitalsTrendStrip` (BP, HR, SpO₂, Temp), 1-click `SoapQuickFill` templates (*URTI / Viral Fever*, *Hypertension Follow-up*, *Type 2 Diabetes Review*), `@media print` A4 Clinical Summary & Lab Report (`PrintButton`), `/queue` interactive Today/Tomorrow/date switcher, and fixed `dashboard/page.tsx` (`finance`/`diagnostics`/`audited_reads_window`) + `vitals-trend-strip.tsx` (SpO₂ oximetry precedence) caught via visual QA.
  - Added `tests/next-wave.spec.ts` (4 Playwright E2E tests covering `/dashboard`, `Cmd+K` + Notification Bell, Record Vitals + ICD-10 diagnosis, and `/staff/[userId]` step-up overrides).
- **Lane D — Pitch Deck Product Showcase Upgrade (`vault/04_decks/`):**
  - Captured 2x Retina screenshots (`vault/04_decks/assets/screen-{dashboard,ehr-vitals,rails,pharmacy}-dark.png`), visually verified every screen, embedded 3-up live workstation showcase into Slide 4 of all 5 decks (`master`, `pk`, `mena`, `us-eu`, `africa-seasia`), and re-exported all 5 PDFs at **exact 16 pages each**.
- **Verified Post-Edit Gates & Live Deployments:**
  - `wumi-health`: `npx supabase test db` (**104 files / 1,748 tests PASS**).
  - `hospital-web`: `npm run lint` (0 errors, 302 PHI-log files clean, design tokens clean), `npm run test:unit` (**41/41 passed**), `npm run build` (**33/33 routes**), `npx playwright test` (**73/73 passed**, incl. all axe WCAG AA checks, 7-role golden path & `next-wave.spec.ts`).
  - `wumi-health-launchpad/` freeze: **`FREEZE_ALL_OK`**.
  - **Vercel Production (`mcorpltc/wumi-workstation`):** **LIVE** at `https://wumi-workstation.vercel.app` (`dpl_EeKZP766HU1CuS8VTGHt6CstMv76`, `READY`).
  - **Local Demo Workstation:** Running on `http://localhost:3100` pre-loaded with the rich 14-day demo dataset (`demo-prepare.sh`).

## DONE: Next-Wave Health OS Development & Demo Dominance Sprint (`2026-11-30`)
- **Backend / SQL Analytics (`Ayazx/WUMI-V1.01@bc590e9`, `main` + `sprint/demo-and-audit-fixes`):**
  - Added `supabase/migrations/20261130000208_facility_dashboard_metrics.sql` (`public.api_get_facility_dashboard_metrics(p_organization_id uuid, p_days int DEFAULT 14)`) with `SECURITY DEFINER SET search_path = ''`, fail-closed facility-membership + permission checks, 14-day patient flow/encounters series, billing collected/outstanding, rails volume/take, lab/pharmacy turnaround, active consents, audited reads, incidents, and write circuit-breaker status.
  - Added 6-assertion pgTAP suite `supabase/tests/facility_dashboard_metrics_test.sql`. Verified: `scripts/demo-reset.sh && npx supabase test db` → **`Files=104, Tests=1748, Result: PASS`**.
- **Frontend Next-Wave Suite (`Ayazx/WUMI-Platform@4e277a7`, `main` + `sprint/demo-and-audit-fixes`):**
  - **Executive Dashboard (`/dashboard`):** Pure-SVG 14-day grouped bar chart (appointments vs encounters), circular Laboratory & Pharmacy turnaround gauges, Revenue & Rails Breakdown (2.5% take), and Consent & Audit Governance panel — wired from `AdminWorkspace` and `DoctorWorkspace`.
  - **Global `Cmd+K` Command Palette & Live Notification Bell (`command-palette.tsx`, `notification-bell.tsx`, `shell.tsx`):** Role-scoped keyboard quick-jump (`⌘K`/`Ctrl+K`) + theme switcher + unread clinical alerts popover in the persistent top utility bar.
  - **Doctor EHR & Worklist (`/patients/[id]`, `/worklist`):** Record Vitals (`api_record_observation`), ICD-10 Coded Diagnosis (`api_add_encounter_diagnosis`), Lab & Pharmacy facility routing selectors (`api_list_lab_facilities`, `api_list_pharmacy_facilities`), and Cancel Order on `/worklist` (`api_cancel_service_request`).
  - **Lab & Pharmacy Parity (`/lab`, `/lab/[orderId]`, `/pharmacy`):** Released Lab Results History (`api_get_lab_results`), Lab Hold/Reject (`api_hold_service_request`, `api_reject_service_request`), Pharmacy Hold/Decline (`api_hold_medication_request`, `api_decline_medication_request`).
  - **Workforce Step-Up Overrides & Front Desk (`/staff`, `/staff/[userId]`, `/reception`, `/queue`):** Step-up password-gated per-user permission overrides (`api_verify_password` + `api_admin_set_override`/`api_admin_clear_override`), Role Permission Catalog (`api_get_permission_catalog`), Reception copyable App ID badge, and `?date=YYYY-MM-DD` pass-through between `/schedule` and `/queue` for after-hours/next-day bookings.
- **Verified Post-Edit Gates & Visual QA:**
  - `hospital-web`: `npm run lint` (0 errors, 300 PHI-log files clean, design tokens clean), `npm run test:unit` (**41/41 passed**), `npm run build` (`next build --webpack`, **33/33 routes**), `npx playwright test` (**69/69 passed**, incl. all axe WCAG AA checks and 7-role `golden-path-all-roles.spec.ts`).
  - Visually inspected screenshots of `/dashboard` (Lagoon Ink & Clinic Paper), `Cmd+K` modal, and `/staff/[userId]`.
  - `wumi-health-launchpad/` freeze: **`FREEZE_ALL_OK`**. Local server live on `http://localhost:3100` with freshly reset demo DB.
- **Vercel Production Deployed (`mcorpltc/wumi-workstation`):**
  - Alias: `https://wumi-workstation.vercel.app`
  - Deployment: `https://wumi-workstation-g22tjcm8t-mcorpltc.vercel.app` (`dpl_FB6wvipYbfRFFHBNK1RMYZjE4nv9`, `READY`).
- **Remaining hosted DB step:** Run `cd /Users/mac/Founder-OS/WUMI/wumi-health && npx supabase login && npx supabase link --project-ref gqztkqgqqcboykoimwqv && npx supabase db push` to push migrations `170`–`208` (incl. `api_get_facility_dashboard_metrics`) to hosted Supabase.

## DONE: GitHub Push & Vercel Production Deploy (`2026-11-30`)
- **GitHub Pushed (`main` + `sprint/demo-and-audit-fixes`):**
  - `Ayazx/WUMI-Platform`: `da3c136` (full Lagoon Ink + Clinic Paper Health OS UI Kit, all 25 screens upgraded, `postcss.config.mjs` + `@tailwindcss/postcss`, `build: next build --webpack`).
  - `Ayazx/WUMI-V1.01` (`wumi-health`): `4674390` (all audit fixes + `20261130000207_organizations_and_staff_invites.sql`).
- **Vercel Production Deployed (`mcorpltc/wumi-workstation`):**
  - Alias: `https://wumi-workstation.vercel.app`
  - Deployment: `https://wumi-workstation-i016inwbj-mcorpltc.vercel.app` (`dpl_6RsmdyXfVnMH1Tin1DFyRJZNRN37`, `READY`).
  - `wumi-health-launchpad/` (`wumihealth.com`) untouched and freeze-verified (`ALL OK`).
- **Next step for hosted DB:** Run `supabase db push` against the hosted Supabase project linked to `wumi-workstation.vercel.app` so migrations `20261125000195`–`20261130000207` are live in production.

## DONE: Complete Wumi Health OS Web Suite, Blueprint, PostCSS/Tailwind Fix & Visual QA (`2026-11-30`)
- **Product Blueprint:** Authored [WEB_PRODUCT_BLUEPRINT.md](file:///Users/mac/Founder-OS/WUMI/wumi-engineering-docs/01-architecture/WEB_PRODUCT_BLUEPRINT.md) mapping all 72 Flutter reference screens (`app_router.dart`, `UX-PATTERNS.md`, `Wumi-Health-Stack-Briefing`) to every `hospital-web` route, section, button, destination, and RPC.
- **Root Cause Fix for Unstyled Build:** `next.config.ts` only configured `@tailwindcss/turbopack` with no `postcss.config.mjs` / `@tailwindcss/postcss`, so `next build --webpack` was skipping Tailwind v4 completely. Installed `@tailwindcss/postcss` + `lucide-react` and added `postcss.config.mjs` (compiled CSS bundle jumped from 24KB unstyled to 38KB full Tailwind v4).
- **Full 25-Route UI Kit Upgrade (`wumi-platform` `sprint/demo-and-audit-fixes`):**
  - Built reusable Health OS UI Kit (`PageHeader`, `SectionCard`, `StatGrid`, `EmptyState`, `NavLinks` with `lucide-react` icons & active-route highlight, `SubmitButton` instant-opacity hydration fix).
  - Upgraded ALL 25 routes across all 6 role suites (`/login`, `/login/mfa`, `/` role workspaces, `/reception`, `/reception/register`, `/queue`, `/schedule`, `/worklist` typed tables, `/patients/[id]` 2-col EHR, `/visits/[id]`, `/lab`, `/lab/[orderId]`, `/pharmacy`, `/billing` + status filter pills, `/billing/[id]`, `/rails`, `/merge`, `/operations`, `/staff`, `/platform`, `/onboarding/register-organization`, `/sessions`, `/outbox`).
- **Visual QA & Post-Edit Gates:**
  - Visually inspected 9 rendered Playwright PNG screenshots across roles in BOTH **Lagoon Ink** (dark) and **Clinic Paper** (light) themes (`scratch/ui_audit_screenshots/`).
  - `hospital-web`: `npm run lint` (0 errors, 293 PHI-log files clean, design tokens clean), `npm run test:unit` (**41/41 passed**), `npx next build --webpack` (**31/31 routes**), `npx playwright test` (**69/69 passed**, incl. all axe WCAG AA checks, 2.6m).
  - `wumi-health-launchpad/` freeze: **`WEBSITE FREEZE FILES: ALL OK`**. Production server live at `http://localhost:3100`.

## DONE: Lagoon Ink & Clinic Paper Design System + Sidebar Shell + Clinical UI Overhaul (`2026-11-30`)
- Ported Wumi's website design system (`wumi-health-launchpad/docs/DESIGN_SYSTEM.md` — read-only, freeze untouched) into `wumi-platform/apps/hospital-web` (`sprint/demo-and-audit-fixes`, commit `7f8636c`):
  - **Tokens & Dual Themes (`globals.css`, `layout.tsx`, `theme-toggle.tsx`):** Full **Lagoon Ink** dark default (`#09181b` canvas, `#0c2124` sidebar/band, `#0f2429` cards, `#c7ff2e` acid lime CTA with `#041e23` 14.6:1 contrast ink, `#00cec9` tide data signal) + **Clinic Paper** light theme (`#f7f7f1` paper, `#f1f8dd` band, `#ffffff` cards, `#0a0a0a` solid ink CTA with `#f7f7f1` text, `#1a7b4d` emerald accent) with zero-FOUC theme toggle.
  - **Linear-Class Sidebar Shell (`shell.tsx`, `nav.tsx`):** Sticky 248px left sidebar on desktop with Wumi geometric mark, inline SVG icons, role/facility header, ThemeToggle, and Sign out; mobile-safe top bar at `390x844`.
  - **Redesigned Screens:** Split clinical `/login` & `/login/mfa`, rim-elevated `workspace-ui.tsx` KPI/action/list panels, 2-column Doctor EHR chart on `/patients/[id]` (initials avatar, allergy alert pills, sticky identity banner, encounter/orders left + clinical summary rail right), and upgraded `Banner`/`StatusBadge`/`SubmitButton`.
  - **After-hours E2E resilience:** Updated `tests/golden-path-all-roles.spec.ts` to temporarily extend today's evening availability when run past `20:00` local time and restore it in `finally`.
- **Verified Post-Edit Gates:** `npm run lint` (0 errors, 288 PHI-log files clean, design tokens clean), `npx tsc --noEmit` (0 errors), `npm run test:unit` (**41/41 passed**), `npx next build --webpack` (**31/31 routes**), `npx playwright test` (**69/69 passed**, incl. all axe WCAG AA color-contrast checks, 2.5m), `wumi-health-launchpad/` freeze **`ALL OK`**. Local demo DB freshly reset and server live on `http://localhost:3100`.

## DONE: Role-Based Workspaces, Organization Onboarding & Staff Invite Architecture (`2026-11-30`)
- **Architecture Spec:** Authored [ROLE_WORKSPACES_AND_ORG_ARCHITECTURE.md](file:///Users/mac/Founder-OS/WUMI/wumi-engineering-docs/01-architecture/ROLE_WORKSPACES_AND_ORG_ARCHITECTURE.md) aligning Web and Flutter role shells, `organizations` → `facilities` hierarchy, document verification, and staff invites.
- **Backend / SQL (`wumi-health` `sprint/demo-and-audit-fixes`):**
  - Added `20261130000207_organizations_and_staff_invites.sql` (`public.organizations`, `facilities.organization_id`, `public.staff_invites`, RLS + `audit_row()` + `rate_limit_write()`, and 6 `SECURITY DEFINER SET search_path = ''` RPCs: `api_submit_organization_application`, `api_list_organization_applications`, `api_review_organization_application`, `api_create_staff_invite`, `api_list_staff_invites`, `api_accept_staff_invite`) + 14-assertion pgTAP suite (`organizations_and_staff_invites_test.sql`).
- **Frontend (`wumi-platform/apps/hospital-web` `sprint/demo-and-audit-fixes`):**
  - Replaced the generic 4-tile `/` page with **6 distinct role workspaces** (`NurseWorkspace` — Front Desk & Triage Hub, `DoctorWorkspace` — Clinician Desk, `LabWorkspace` — Lab Workbench, `PharmacistWorkspace` — Dispensary Workbench, `AdminWorkspace` — Facility Command Center, `SuperAdminWorkspace` — Platform Governance Console + `FallbackWorkspace`) with zero `"Not open to this role"` dead tiles and role badge in `shell.tsx`.
  - Built `/onboarding/register-organization` (e.g., *"Smile Center Dental Clinic"* registration + verification doc refs), `/staff` (accept invite + admin create invite + staff directory & pending approvals), `/platform` (Super Admin org verification console), and `tests/role-workspaces-and-org-onboarding.spec.ts`.
- **Verified Post-Edit Gates:**
  - `wumi-health` `scripts/demo-reset.sh && npx supabase test db`: **Files=103, Tests=1742, Result: PASS**.
  - `wumi-health` Flutter: `flutter analyze` (`No issues found!`), `flutter test test/core/ test/features/clinician/clinician_register_test.dart` (**197/197 passed**).
  - `hospital-web`: `npm run lint` (0 errors, 287 PHI-log files clean), `npm run test:unit` (**41/41 passed**), `npx next build --webpack` (**31/31 routes**), `npx playwright test --reporter=list` (**69/69 passed**, 2.5m).
  - `wumi-health-launchpad/` freeze checksums: **`WEBSITE FREEZE FILES: ALL OK`**.

## DONE: Dual-Track Multi-Agent Sprint — 7-Role Demo Golden Path + Track B Worktrees (`2026-11-30`)
- **Checkpointed Baseline:** Committed verified `P-01`–`P-12` + `BATCH-01`–`BATCH-07` onto `sprint/demo-and-audit-fixes` in `wumi-health` (`3e71997`) and `wumi-platform` (`a5b5ef6`). No pushes; `main` untouched.
- **Track A (3-Day Demo & Clinician Readiness — `wumi-platform` `sprint/demo-and-audit-fixes`):**
  - Built and verified `apps/hospital-web/tests/golden-path-all-roles.spec.ts` exercising all 7 roles end-to-end on one brand-new patient (Reception/Nurse registration + schedule + queue arrive → Patient Bot claim + QR card + facility consent → Doctor QR lookup + encounter + CBC order + prescription + sign & close → Lab Tech accept + provisional save + step-up release → Pharmacist accept + safety ack + step-up dispense → Clinic Admin queue billing + invoice + cash payment + printable receipt + `/rails` + `/operations` → Patient Bot post-visit `api_get_my_record` + `api_get_my_timeline` + `api_get_my_access_history`).
  - Implemented `G-18` 20s per-`(userId, orgId)` fail-closed capability cache (`dashboard-nav.ts`, `facility-context.ts`, `facility-actions.ts`, +4 unit tests) and `G-04` A4 + 80mm thermal `@media print` receipt polish (`globals.css`, `billing/[id]/receipt/page.tsx`).
  - **Verified Post-Edit Gates:** `wumi-health` `demo-reset.sh && npx supabase test db` (**Files=102, Tests=1728, Result: PASS**); `hospital-web` `npm run lint` (0 errors, 272 PHI-log files clean), `npm run test:unit` (**41/41 pass**), `npx next build --webpack` (**28/28 routes**), `npx playwright test --reporter=list` (**67/67 pass**, 2.3m); `wumi-health-launchpad/` freeze checksums **`ALL OK`**.
- **Track B (Ongoing Development — Isolated Git Worktrees, Ready for Post-Demo Merge):**
  - `.worktrees/wumi-health-g27-g32-p12` (`feat/g27-g32-p12`, commit `766a8eb`): `G-27` offline conflict detection (removed `baseVersion <= 0` bypass + Drift baseline persistence), `G-32` mandatory payment idempotency migration (`20261130000207`) + pgTAP test, `P-12` `IntegrationTestWidgetsFlutterBinding` verification. Verified `flutter analyze` (0 issues) + `flutter test test/core/` (**192/192 pass**).
  - `.worktrees/wumi-health-g41-e06` (`feat/g41-e06-security`, commit `7da67dd`): `G-41` `super_admin` break-glass + two-person approvals (`20261130000208` + 12 pgTAP assertions) and `E-06..E-10` per-tenant DEK registry (`20261130000209` + 8 pgTAP assertions). (pgTAP tests queued for post-demo merge so `:64322` stays on Track A demo schema.)

## DONE: Fix Sprint Remediation (`BATCH-01`–`BATCH-07`) & Full Verification (`2026-11-30`)
- Executed all 7 Fix Sprint Batches (`BATCH-01`–`BATCH-07`) across `wumi-health` (SQL + Flutter) and `wumi-platform` (`apps/hospital-web`), plus follow-up fixes for `api_update_emergency_contact` (`20261126000205_emergency_contact_rpc.sql`), `api_get_lab_order_detail_unbudgeted` (`20261126000206_lab_order_detail_report_id.sql` preserving the `authz.rate_limit` wrapper), `lab/[orderId]/page.tsx`, and E2E selectors/hydration waits (`tests/facility-context.spec.ts`, `tests/reception-registration.spec.ts`, `tests/smoke.spec.ts`, `tests/operations.spec.ts`, `tests/verification.spec.ts`, `tests/write-path.spec.ts`).
- **Verified Post-Edit Gates:**
  - **DB / pgTAP (`wumi-health`):** `scripts/demo-reset.sh && npx supabase test db` -> **Files=102, Tests=1728, Result: PASS** (exit 0).
  - **Web (`wumi-platform/apps/hospital-web`):** `npm run lint` (0 errors, 0 warnings, 272 PHI-log files clean), `npm run test:unit` (**37/37 pass**), `npx next build --webpack` (**28/28 routes** clean; note default Turbopack `npm run build` panics in `@tailwindcss/turbopack` IPC in this environment), `npx playwright test --reporter=list` (**66/66 pass**, 2.7m).
  - **Flutter (`wumi-health`):** `flutter analyze` (`No issues found!`) and `flutter test test/core/ test/features/clinician/clinician_register_test.dart` (**197/197 pass**, `integration_test/patient_register_replay_test.dart` moved out of `test/integration/`).
  - **Website Freeze (`wumi-health-launchpad/`):** `shasum -a 256 -c ../wumi-hive/config/website-freeze.sha256` -> `WEBSITE FREEZE FILES: ALL OK`.
- **Remaining manual founder actions:** Rotate external tokens/PATs (`imcp_pat_*` scrubbed from `MEMORY.md`, still needs upstream revocation); review & commit local branches in `wumi-health` and `wumi-platform` when ready.

## DONE: Complete Multi-Agent Code-Level Dev Audit & Triage (`task-121`, 2026-11-29)
- Executed 6 parallel specialist code-audit lanes + 1 Principal Adversarial Critic across `wumi-health` and `wumi-platform` (read-only on product code, DB `:64322`, HIVE `:64330`, and `wumi-health-launchpad`).
- Confirmed **35 deduplicated bugs** (**1 S0, 26 S1, 6 S2, 2 S3**) and rejected/corrected **9 false positives/overstatements**; sequenced **7 non-conflicting Fix Sprint Batches (`BATCH-01`–`BATCH-07`)** in `CODE_AUDIT_REPORT.md` (`scratch/code_audit_final.json`).
- **Overall Verdict:** **CONDITIONAL NO-GO FOR RELEASE** — must execute `BATCH-01`–`BATCH-07` (especially `BUG-01` P-10 migration 197 security, `BUG-11` silent encounter overwrite, `BUG-16`/`BUG-17`/`BUG-27` P-12 fixes, `BUG-28` PAT rotation) and run clean-reset verification before committing `P-01`–`P-12` or onboarding any clinic.

## DONE: Read-Only SQL Schema & Live Postgres (:64322) Security Audit (2026-11-29)
- Audited `wumi-health/supabase/migrations/` (198 files through `20261126000201`, incl. local-only `195..201` and modified `169`) and read-only `:64322` metadata against `wumi-engineering-docs/02-engineering-constitution/`. No product files, DB data, git state, or `:64330` HIVE registry modified.
- Verified: all 238 `public.api_*` RPCs have `SECURITY DEFINER SET search_path = ''`, but **14** authenticated RPCs retain `PUBLIC`/`anon` `EXECUTE` grants, `api_ai_prompt_resolve`/`history` have zero auth/authz (`197`), `api_list_unmapped_units` lacks role check (`170`/`185`), and 30+ payment/admin/chart RPCs violate **DB-11** (row `SELECT`/`FOR UPDATE`/existence checks before `has_permission`/`has_patient_access`).
- Confirmed open gaps in live code/DB: `G-41` (`api_revoke_user_sessions` join fixed in `159`, global `super_admin` break-glass/two-person approval unbuilt), `G-85` (`authz.admin_set_override` deny branch unguarded), `G-18` (`rate_limit_coverage_gate()` FAILS on `api_ai_prompt_history`, `api_ai_prompt_resolve`, `api_validate_fhir_export`; 20 audit-inserting READ RPCs evade gate as `writes=t`; `perm_catalog` stays 300/h across 7 RPCs), `G-79`/`E-07` (`patient_registration_requests.claim_code_cipher` unbound, 9 rows unbound in `phi_binding_report()`), stray `observations` `DELETE` grant+policy (`0033`), `facility_memberships` unrevoked `anon`/`authenticated` write grants (`010`/`152`), `ai_prompt_definitions` direct `UPDATE` policy (`197`), and 4 tables missing `audit_row()` triggers (`197`/`200`).
- Settled `G-32` doc contradiction: `api_record_payment` DOES implement optional `p_idempotency_key text` (`134`, `payment_idempotency_test.sql` 9/9) — `RELIABILITY-STANDARDS.md` ("none") is stale, `API-STANDARDS.md` reflects `134` (`G-78` open), and consolidated `API-09` (`05-RELIABILITY-AND-OPERATIONS.md` §1.1: mandatory `uuid` + `payment_idempotency` table) is not yet implemented.

## DONE: Read-Only End-to-End Audit of `wumi-platform/apps/hospital-web/src/` (2026-11-29)
- Audited all 27 routes in `src/app/`, `src/middleware.ts`, `src/components/`, `src/lib/`, `src/lib/errors.ts`, and traced UI -> Server Action -> Supabase SQL RPCs (`wumi-health/supabase/migrations/`) against `wumi-engineering-docs/02-engineering-constitution/`.
- Verified `npm run lint` (0 errors, 2 warnings; tokens & 259-file PHI log hygiene clean) and `npm run test:unit` (31/31 pass). No product files, DB state, HIVE registry, or git commits touched.
- Key confirmed gaps: `G-82` contraindication UI/RPC/error-copy mismatch on `/pharmacy`; silent draft note/assessment wipe on `/patients/[id]` save; ignored claim-race `data` in `/lab` & `/pharmacy` accept actions; ID-keyed PHI/money routes & `api_register_patient`/`api_lookup_patient*` bypassing `wumi_active_org`; `/patients` 404 link on `/` + unreachable `/visits/[id]` & `/reception/register`; `/reception/register` `already_active` false-success & lost `claim_code`; `NoActiveFacilityError` uncaught throws in 11 actions; 20+ unmapped `P0001`/JSON refusal codes; `partialPrefetching` `Date.now()` runtime prerender error (`e2e-p08-reception-register.log`); missing `loading.tsx`/`error.tsx` and dead `mergeDuplicate`/`dupes` code.

## DONE: Consolidated Engineering Constitution (2026-11-29)
- Wrote 7 contradiction-free, authoritative constitutional documents into `wumi-engineering-docs/02-engineering-constitution/` (`00-MISSION-AND-FOUNDATION.md` through `06-QUALITY-AND-AI-CONSTITUTION.md`), synthesizing `wumi-engineering-pack/wumi-platform-docs/constitution/`, `principal_upgrades.json`, and `audit_results.json`.
- Reconciled DB-11 vs SQL-02 (authority-check-FIRST), G-32 payment idempotency, G-18 read-RPC rate limiting + `perm_catalog` cache, G-41 `super_admin` break-glass + `pending_approvals`, G-85 deny-override subset rule, G-82/G-68 contraindication governance, E-06..E-10 + G-79 + G-66, 4-theme orthogonal DTCG design system, G-24/D-22 Urdu RTL/Nastaliq, G-20 `Server-Timing`/`x-request-id`, G-05 PITR + Vault DR, G-52 write-freeze, 7-layer test pyramid, and AI Safety Constitution.

## DONE: Core `01-architecture/` engineering docs (2026-11-29)
- Wrote 5 finalized, engineer-ready architecture documents in `wumi-engineering-docs/01-architecture/`:
  - `SYSTEM-ARCHITECTURE.md`, `PLATFORM-MAP.md`, `OFFLINE-FIRST-ARCHITECTURE.md`, `WORKSTATION-SHELL-AND-READ-MODELS.md`, `CLINICAL-WORKFLOWS-AND-SAFETY.md`.
- Grounded in `principal_upgrades.json`, `audit_results.json`, and `wumi-engineering-pack/` with explicit `[SHIPPED]` / `[IN FLIGHT]` / `[TARGET DESIGN]` / `[BLOCKED]` / `[UNVERIFIED]` tags. No code, DB, or commits touched.

## DONE: Engineering Handbook & Root Index (2026-11-29)
- Wrote 8 consolidated documentation files in `wumi-engineering-docs/`: `README.md` + 7 docs in `04-engineering-handbook/` (`ONBOARDING-AND-STACK.md`, `LOCAL-DEV-AND-DEMO-RUNBOOK.md`, `CAPABILITY-MATRIX.md`, `ARCHITECTURE-DECISIONS.md`, `GAP-REGISTER-AND-BACKLOG.md`, `TEST-REGISTRY-AND-CI.md`, `PRODUCTION-READINESS-AND-LAUNCH-PLAYBOOK.md`).
- Reconciled `P-03`/`P-07`/`P-08`/`P-10` ID collisions, standardized `WUMI_SCHEMA_TOKEN`, tagged Nov 25–26 local sprint items `[LOCAL-ONLY / UNCOMMITTED]`. No product/site/HIVE code modified.

## DONE: Canonical `01-architecture/` engineering docs (2026-11-29)
- Authored 4 finalized architecture specs in `wumi-engineering-docs/01-architecture/`:
  - `IDENTITY-AND-COUNTRY-ADAPTERS.md` (CNIC/UUID, claim-code, `ADR-0012` merge-as-relationship, `G-07` NADRA seam, `CountryAdapter` SPI)
  - `INTEROP-FHIR-AND-TERMINOLOGY.md` (FHIR R4 `Bundle.exported_by` -> `Provenance`, 17-resource mapping, consent-scoped filtering, `FHIR-03` HL7 CI validator, `SNOMED/ICD-10/LOINC/RxNorm/unit_map`)
  - `AI-ARCHITECTURE.md` (11-step AI Gateway, `P-10`/`A-02` Prompt Registry, AI Scribe `draft -> signed`, Evaluation Framework, Research Engine gated on `G-47`)
  - `DESIGN-SYSTEM-AND-UX.md` (4-Theme Unified Design System: Lagoon Ink, Clinic Paper, Sky Clinical, Teal·Navy·Gold + Cyan·Peach note; `G-23` DTCG token pipeline; `G-24` Urdu/Arabic RTL logical CSS; clinical desk ergonomics: `Cmd+K`, `<3`-click flows, HID scanner, `G-12` local drafts, `G-59` inline step-up, `G-04` thermal/A4 print)
- Grounded in `principal_upgrades.json`, `audit_results.json`, `wumi-health-docs/DESIGN-SYSTEM.md`, and `wumi-health-launchpad-docs-readonly/DESIGN_SYSTEM.md`. No code/DB/commit touched.

## DONE: Compliance & Migration Engineering Guides (`wumi-engineering-docs/03-compliance-and-regulations/`, 2026-11-29)
- Wrote 5 regulatory, compliance, and migration guides grounded in `principal_upgrades.json`, `audit_results.json`, `wumi-platform-docs/decisions/*`, and `compliance/*`, honestly separating `[IMPLEMENTED]` vs `[LOCAL-ONLY]` vs `[PENDING ENGINEERING]` vs `[PENDING LEGAL]` vs `[PENDING GOVERNANCE]`:
  - `GDPR-AND-PAKISTAN-PDPB.md`
  - `HIPAA-AND-HITECH-COMPLIANCE.md`
  - `SOC2-TYPE-II-READINESS.md`
  - `DATA-MIGRATION-AND-RETENTION-GUIDE.md`
  - `REGIONAL-HEALTH-REGULATIONS.md`
- No product DB, HIVE registry, website, or product code modified.

## Demo sprint — P-12 in progress (2026-11-26)
- **P-08 complete** (+ P-08 `p_request_id`; P-09; narrow `patient.register`; e2e4/31/lint/build/P-09 11). 
- **P-12 3.1 DONE local-only:** `20261126000200_api_register_patient_idempotency.sql` `p_request_id`, `patient_registration_requests`, `api_register_patient`→`api_register_patient_impl`, pgTAP `patient_registration_idempotency_test` **13/13**; :64322; NOT production/commit. 
- **P-12 3.2 partial:** Flutter `patientRegister`, `requestId`, analyze clean. **P-12 NOT complete.** no HIVE/website/Desktop/production/RLS-weaken/no commit.

## DONE: SESSION 1 P-08 fully verified + narrow P-08 authz (2026-11-26)
- P-08 routing fixed (`src/app/(shell)/reception/register`, literal `'(shell)'` bug); `sp.err`/`sp.ok`; no `validateRegistration({})` noop; no hardcoded Ada P-09; CNIC 13-digit+`normalizeCnic`; `p_cnic` normalized; `p_phone` normalized; success `ok=registered`. unit 31/31, lint 0, build PASS, e2e **4 passed**, P-09 pgTAP 11/11.
- `api_register_patient` required `encounter.write`(doctor/nurse); clinic_admin `not_authorized`; NO receptionist role. **Local-only additive `20261126000199_patient_register_permission.sql`: `patient.register`, `api_register_patient`+P-09 `encounter.write OR patient.register`; encounter.write unchanged; no weakening; applied :64322 only.**
- **P-12 NOT implemented** (prior unsafe experimental removed). Nothing committed; protected boundaries intact.

## DONE: s1-5f0d7608 verified check (2026-11-26)
- State dir `wumi-hive/state/af-real-agent-restart-mwxepxbc/specialist/`: file `agent-work-s1-5f0d7608.txt` = `verified s1-5f0d7608` (20 bytes, no newline), SHA-256 `05e7f890…18b0df5`. No product/site/deck change. Next: restart-check-4 verifier reads the file.

## DONE: s1-8a9f3753 verified check (2026-11-26)
- State dir `wumi-hive/state/af-real-agent-restart-mwxepxbc/specialist/`: file `agent-work-s1-8a9f3753.txt` = `verified s1-8a9f3753` (20 bytes, no newline), SHA-256 `80d260e7…54e2dd`. No product/site/deck change. Next: restart-check-3 verifier reads the file.

## DONE: s1-ec231930 verified check (2026-11-26)
- State dir `wumi-hive/state/af-real-agent-restart-mwxepxbc/specialist/`: file `agent-work-s1-ec231930.txt` = `verified s1-ec231930` (20 bytes, no newline), SHA-256 `dd1972a8…94b530`. No product/site/deck change. Next: restart-check-2 verifier reads the file.

## DONE: s1-0cb0189a verified check (2026-11-26)
- State dir `wumi-hive/state/af-real-agent-restart-mwxepxbc/specialist/`: file `agent-work-s1-0cb0189a.txt` = `verified s1-0cb0189a` (20 bytes, no newline), SHA-256 `fc4842ba…3d09db`. No product/site/deck change. Next: restart-check-1 verifier reads the file.

## IN PROGRESS: HIVE Session 2 real-agent restart recovery + live-readiness (2026-11-26)
- Live HIVE verified untouched read-only (`wumi-hive` main @ 6b88fb5; :64330 `postgres` 3/7/1/11/68; `af_ready:false`; 11 flags false; PID 32772; no AF tables; no commits).
- **OpenCode drift: CLI v2.4.1 (memory said 2.3.2).** Gate-1 checksum pkg partially INVALID in current tree (`tests/restart-boundaries.test.mjs` + several session2 source hashes FAILED; logs OK). `modules/wake-lifecycle.mjs` now drives wake recovery. **`hive_chief_report` NOT idempotent** (no on-conflict; `report.ready` atomic before `per_criterion`) — boundary-B gap; real Founder `hive_record_decision` nondeterministic on v2.4.1.
- **Isolated 80/80 PASS** on fresh disposable clone + disposable `postgres:17` + disposable OpenCode + disposable agents (migrations 001–004 applied to clone only; checksums verified; cleanup done). Deterministic restart 5/5 + recovery + governance PASS.
- **Real-agent 4-boundary restart NOT cleanly reproduced on current v2.4.1** (not claiming Gate 2 / definition-of-done). Stale orphan `node --test` PID 89989 killed; user disposable `opencode -s ses_e0f2dc5cfffeF2eVgXGIzrz6W0` left untouched; my disposable servers/clones cleaned.
- **Nothing activated.** No AF3-A/B/C/D/I; no `af_ready:true`; no Governor bypass; no unattended; no commit/branch/push; live working tree preserved.

## DONE: P-08 cross-platform parity — mobile audit + web receptionist registration (2026-11-25)
- Web: new `apps/hospital-web/src/app/(shell)/reception/register/{page.tsx,actions.ts}`, `src/lib/patient-registration.mjs`. Server action uses existing `api_register_patient` RPC; unit + lint/build pass; browser smoke blocked by local 404.
- Unit 31/31 PASS (`docs/product-development/p08-unit.log`); lint 0 errors (`p08-lint.log`); build PASS (`p08-build.log`).
- Next: FHIR client/path planning or patient register offline UI.

## DONE: P-07 FHIR R4 export validation (2026-11-25)
- Fixed baseline golden drift: export adds `fhirVersion:"4.0.1"`, Encounter `reasonCode` accepted as valid; new `api_validate_fhir_export` RPC returns `{ok, fhirVersion, issues, entry_count}`.
- Local dev DB only: migration 20261117000169_fhir_export.sql applied; new pgTAP `fhir_export_validation_test.sql`. Verified baseline `fhir_export_test` 12/12, related `patient_record_export_test` 8/8, validation 6/6. No production migration, no external calls.
- Docs updated: backlog, execution log, quality, roadmap (next FHIR client/path planning). No commit; boundaries intact.

## DONE: P-10 AI prompt registry foundation (2026-11-25)
- Local-only migration `wumi-health/supabase/migrations/20261125000197_ai_prompt_registry.sql`: `ai_prompt_definitions` (deterministic key+version, draft/published/retired, checks, RLS), `ai_prompt_versions` history, `ai_executions` records (usage optional/estimated, audit). Permissions `ai.manage_prompts`/`ai.record_execution` granted to provider roles. Functions: define/publish/retire/resolve/history/record_execution.
- Local-only pgTAP `ai_prompt_registry_test.sql`: 12/12 PASS (deterministic ids, version increments, publish-immutability, resolve exact, history, audited, no fabricated usage). Platform `src/lib/ai-prompt-registry.mjs` (+types), unit 29/29, lint/build PASS.
- No external AI calls; P-06 external gateway layer blocked on credentials/privacy boundary/eval/auth, reviewed, not integrated. Local dev DB only; no production migration. No production, website, Desktop Wumi, HIVE touch. No commit.
- Next: FHIR export validation (P-07) or patient registration workflow in workstation.

## DONE: agent-loop verified check s1-2459471d (2026-11-26)
- State dir `wumi-hive/state/af-real-agent-loop-mwwlnbdo/06-ai/`: file `agent-work-s1-2459471d.txt` = `verified s1-2459471d` (20 bytes, no newline), SHA-256 `b7d3fe5c…ea4d3e`. No product/site/deck change. Next: loop verifier reads the file.

## DONE: agent-loop verified check s1-b080823a (2026-11-26)
- State dir `wumi-hive/state/af-real-agent-loop-mwwlnbdo/06-ai/`: file `agent-work-s1-b080823a.txt` = `verified s1-b080823a` (20 bytes, no newline), SHA-256 `6b84b9f8…51b2b`. No product/site/deck change. Next: loop verifier reads the file.

## DONE: agent-loop verified check s1-534619cd (2026-11-26)
- State dir `wumi-hive/state/af-real-agent-loop-mwwlnbdo/06-ai/`: file `agent-work-s1-534619cd.txt` = `verified s1-534619cd` (20 bytes, no newline), SHA-256 `e25d1995…1927e`. No product/site/deck change. Next: loop verifier reads the file.

## DONE: agent-loop verified check s1-cde9a76d (2026-11-26)
- State dir `wumi-hive/state/af-real-agent-loop-mwwlnbdo/06-ai/`: file `agent-work-s1-cde9a76d.txt` = `verified s1-cde9a76d` (20 bytes, no newline), SHA-256 `f6335538…196b`. No product/site/deck change. Next: loop verifier reads the file.

## DONE: agent-loop verified check s1-e90c16cd (2026-11-26)
- File `agent-work-s1-e90c16cd.txt` = `verified s1-e90c16cd`, SHA-256 `5bc06259…bab192a`. No product/site/deck change. Next: loop verifier reads the file.

## DONE: agent-loop verified check s1-c13bd014 (2026-11-26)
- File `agent-work-s1-c13bd014.txt` = `verified s1-c13bd014`, SHA-256 `dd6a2b1f…61acad4`. No product/site/deck change. Next: loop verifier reads the file.

## DONE: agent-loop verified check s1-c78dea9d (2026-11-26)
- State dir `wumi-hive/state/af-real-agent-loop-mwwjrbx7/06-ai/`: file `agent-work-s1-c78dea9d.txt` = `verified s1-c78dea9d`, SHA-256 `1b612c7f…64b0a5`. No product/site/deck change. Next: loop verifier reads the file.

## DONE: P-09 patient identity possible-duplicate foundation (2026-11-25)
- Local-only migration `wumi-health/supabase/migrations/20261125000196_patient_possible_duplicate_check.sql` adds `api_find_possible_patient_duplicates`: normalized phone + surname + DOB / name + DOB reasons, no merge, no patient ids, cross-facility invisible via `has_patient_access`, audited `READ` with op, provider-only.
- Local-only pgTAP `patient_possible_duplicate_test.sql` 11/11 PASS; related identity pgTAP 49/49; platform unit 26/26, lint 0 errors, build PASS. Logs in `docs/product-development/p09-*.log`.
- P-06 AI gateway reviewed: no credentials/privacy boundary/eval criteria/authorization → no external AI integration. No production/website/Desktop/HIVE touch. No commit.
- Next: safe local AI prompt-registry foundation (no external calls) or appointment missed-call recovery; patient-safety review first.

## DONE: P-02 database unit safety + signing audit; P-08 rails restyle (2026-11-25/26)
- P-02: added LOCAL-only migration `wumi-health/supabase/migrations/20261125000195_lab_unit_safety.sql` (trigger rejects NULL/blank lab unit when a numeric range exists; D5-11 mismatch rule preserved) and pgTAP `lab_unit_safety_test.sql`. New pgTAP 7/7 PASS, related 58/58, publish_report 17/17 incl Provenance RELEASE audit. E2E provisional/final 2/2. No production migration.
- P-08 `/rails`: shared `formatMoney` + `StatusBadge` (added accrued/invoiced/settled), no fabricated stats when no ledger. Unit 26/26, lint 0 errors, build PASS, rails e2e 2/2, a11y 2/2. Logs in `docs/product-development/`.
- Real Chief dispatch still blocked (AF3-D). No production, website, Desktop Wumi, live HIVE session/registry or patient data touched. No commit. Next: patient duplicate-identity review.

## DONE: Wumi product P-05 billing restyle + P-02a provisional lab display (2026-11-25)
- Canonical repo `wumi-platform` main @ `e088a27`, pre-existing modified/untracked files from P-01/03/04a preserved; no commit.
- P-05: shared `StatusBadge` now owns billing status labels (added `partially_paid`); billing list/detail use shared `formatMoney`; new `tests/billing.spec.ts`. Unit 26/26, lint 0 errors, build PASS, billing e2e 2/2 after stale test server cleared (`docs/product-development/e2e-p05-billing-rerun.log`).
- P-02a product portion: lab result page shows explicit PROVISIONAL state until release; `write-path.spec.ts` asserts provisional before sign and hidden after. Lint/build PASS, targeted e2e 2/2 (`e2e-p02-provisional-rerun.log`).
- P-02 DB bad-unit pgTAP + signing audit + real Chief dispatch remain queued/blocked (AF3-D).
- Protected boundaries intact: no production, website, Desktop Wumi, live HIVE session/registry, patient data or real payments touched.

## DONE: Wumi product P-03 pharmacy ack parity + P-04a money parity (2026-11-25)
- P-03: workstation pharmacy ack now validated server-side with per-kind coded vocabulary (mirrors Flutter), duplicate/stale/blank/invalid reasons rejected. Files `src/lib/pharmacy-ack.mjs` (+types), `pharmacy/actions.ts`, `pharmacy/page.tsx`, `scripts/pharmacy-ack.test.mjs`. Unit 24/24, e2e 58/58 (`docs/product-development/e2e-p03.log`), lint 0 errors, build PASS.
- P-04a: receipt route already existed (roadmap corrected); unified money format to 2 decimals in `src/lib/money.mjs`, billing + receipt pages. Unit 26/26, targeted receipt e2e 2/2 + a11y 2/2 PASS. Full e2e reruns flaky (51–53/58) from local DB facility/auth seed state; not claimed as pass (`e2e-money-parity*.log`).
- Docs updated: backlog/roadmap/quality/execution log. No commit; no production, website, Desktop, live session or HIVE registry change. P-02 still queued for Chief (AF3-D blocked). Next independent task: P-05 `/billing` restyle.

## DONE: Wumi product cycle P-01 — lab result trust boundary (2026-11-25)
- Product development is now primary mission. Reconnaissance of `wumi-platform` / `wumi-health` produced `docs/product-development/00-CURRENT-STATE.md` and living roadmap/backlog/ADR/quality/release/execution docs (01–07).
- Implemented P-01: server-authoritative lab reference ranges + display names; non-numeric values rejected. Files: `apps/hospital-web/src/lib/lab-observations.mjs` (+.d.mts), `lab/[orderId]/actions.ts`, page comment, `scripts/lab-observations.test.mjs`, package.json `test:unit`.
- Verified: unit 20/20 PASS, e2e 58/58 PASS (`docs/product-development/e2e-lab-fix.log`), lint 0 errors (1 pre-existing warning), build PASS. No production, website, Desktop `Wumi`, patient data, DB migration or live session touched. No commit.
- Next task P-02 (G-10 provisional state + bad-unit pgTAP + signing audit) generated; exact Chief dispatch request in `docs/product-development/07-CHIEF-DISPATCH-REQUEST.md`, BLOCKED pending AF3-D. Real sessions still not prompted.

## DONE: HIVE Phase 4 rebaseline + AF3-A final approval package (2026-11-25)
- No approval gate crossed: real registry still 3 instructions / 7 reports / 11 tasks / 68 events, `af_ready:false`; no migrations applied, no supervisor restart, no permission change, no real Chief prompt, no host change, no commit.
- Reverified backup (307 KB, SHA `92797968…`) restorable into disposable clone; 001–003 applied/replayed in clone; rollback drill restored backup into second clone. Checksums/evidence in `docs/af-implementation/evidence/phase4/`.
- Final AF3-A approval package `docs/af-implementation/14A-REGISTRY-ACTIVATION-APPROVAL.md` — explicit STOP. Phase 4 directive does not explicitly grant AF3-A.
- New safe code: `scripts/hive-status.mjs` read-only live status CLI (degrades when AF tables absent). Full suite 38/38 PASS after fixing e2e lease TTL (`evidence/phase4/full-suite.log`).
- Packages 15–19 prepared (activation report, supervisor, permissions, real Chief, live loop) all BLOCKED. Gate 0 PASS · Gate 1 BLOCKED · Gate 2 NOT TESTED · Gate 3 NOT STARTED. Next: explicit AF3-A approval, then AF3-B.

## DONE: HIVE Phase 3 controlled live integration preparation (2026-11-25)
- No approval gate crossed: real registry unchanged (3 instructions / 7 reports / 11 tasks / 68 events), no supervisor restart, no live Founder permissions, no real Chief prompt, no host change. No commit.
- Running supervisor PID 32772 still pre-Phase-2 code, no AF flags. Prepared AF3-A (registry migration), AF3-B (controlled restart), AF3-C (Founder permissions), AF3-D (real Chief synthetic prompt) approval requests in `docs/af-implementation/13-APPROVAL-REQUESTS.md`; none granted.
- Implemented safe capabilities: `modules/observability.mjs`, `modules/taskgen.mjs`, `config/migrations/004_findings_review_queue.sql` (clone only), 3 tests; full suite **38/38 PASS** (`evidence/phase3/full-suite.log`). Real-agent MCP probe = PARTIAL (tool events seen, named tool result not captured).
- Synthetic Chief plan + exact prompt in `docs/af-implementation/14-REAL-CHIEF-SYNTHETIC-PLAN.md`; isolated `state/af-live-synthetic/` created and unit test passes. All disposable sessions deleted + 404 verified.
- Gate 0 PASS · Gate 1 BLOCKED · Gate 2 NOT TESTED · Gate 3 NOT STARTED. Next: present AF3-A only, then proceed sequentially on approval.

## DONE: HIVE Phase 2 integration + supervised synthetic cycle (2026-11-25)
- Provider blocker resolved: global default `orcarouter/orcarouter/auto` is paid; explicit free `opencode/hy4-flash-free` completed a real answer on a disposable session (`docs/af-implementation/evidence/phase2/provider-success.json`). No credits purchased.
- Integrated Phase 1 modules into supervisor via `modules/af-controller.mjs` + 8 `AF_*_ENABLED` flags (default OFF); `modules/lifecycle.mjs` added; `scripts/supervisor.mjs` wired but running process NOT restarted. Matrix in `docs/af-implementation/10-MODULE-INTEGRATION-MATRIX.md`.
- Real registry untouched: backup verified by restore into fresh clone; migrations 001–003 applied only to clones. Checkpoint A report `docs/af-implementation/07-MIGRATION-APPROVAL-REPORT.md` — BLOCKED pending approval.
- 35/35 automated tests PASS (`docs/af-implementation/evidence/phase2/full-suite.log`), covering supervisor flags, lease, gateway, event bus, wake, watchdog, lifecycle, permissions, 9 restart interruption points, and a 15-step synthetic Founder–Chief cycle on disposable sessions (`e2e-synthetic-trace.json`).
- No real session prompted/changed; all throwaway sessions deleted + 404 verified. Website and Desktop `Wumi` untouched. No commit; `scripts/supervisor.mjs` modified but flags off.
- Gates: 0 PASS · 1 PARTIAL · 2 NOT TESTED · 3 NOT STARTED. Checkpoints A/B/C/D/E await explicit approval. Next: A approval → apply migrations → controlled flag rollout → B/C.

## DONE: AF implementation phase 1 — durable loop modules + tests (2026-11-25)
- Implemented in `wumi-hive/`: `modules/{db,failure,lease,gateway,eventbus,governor,conductor,watchdog}.mjs`, `config/migrations/001..003_*.sql`, `config/founder-permissions.proposed.json`, `tests/*.test.mjs` (16 tests, all PASS on isolated clone `wumi_hive_af_clone_20261125`), docs+evidence under `docs/af-implementation/`. No commit.
- T37 on OpenCode **2.3.2** (CLI + all 11 servers): PARTIAL PASS — interface/dedup/interrupt/SSE/delete verified; successful-answer path NOT TESTED (provider quota 402 on every throwaway turn). Evidence: `docs/af-implementation/evidence/t37/`.
- Real registry unchanged (instructions 3, reports 7, tasks 11, events 68); real Founder/Chief/specialist sessions never prompted; throwaway sessions all deleted + 404 verified. Website and Desktop `Wumi` untouched.
- Synthetic loop verified on clone with throwaway sessions: instruction→outbox→gateway→report→`report.ready`→Founder wake→review gating, idempotent after restart reconciliation. NOT wired into `supervisor.mjs`; not run on real sessions.
- Checkpoints A (real registry migration), B (live Founder permissions), C (real Chief prompt), D (unattended), E (production) all closed pending explicit approval. Gate 0 PASS, Gate 1 PARTIAL, Gate 2 NOT TESTED, Gate 3 NOT STARTED.
- Next: resolve provider quota (D-04), obtain checkpoint A approval, apply additive migrations to backed-up real registry, wire modules into supervisor behind flags.

## DONE: HIVE-00 autonomous-founder architecture document set (2026-11-19)
- One-shot architecture/documentation assignment only. Phase 0 complete; bounded throwaway live test on :4131 (one session created, deleted, 404 verified; 9 prompts, 0 unexpected errors). No real session, tmux pane, supervisor, container, migration or repo file touched.
- 18 docs + 6 proposed (NOT APPLIED) DDL under `architecture-run/docs/autonomous-founder/`, copied to `wumi-hive/docs/autonomous-founder/` (untracked, no commit). Ledger, notes, live-test evidence and consistency report remain in `PROBE_OUT/architecture-run/`.
- Verdict: **YES WITH MODIFICATIONS**. Key verified facts: OpenCode 2.2.5 `/api`; HIVE-00 already exists on :4131; existing Founder→Chief path worked (3 instructions, 7 Chief reports); `hive_chief_report` writes a row but wakes nobody; provider-quota failure appears as an idle completed turn; prompt `id` (`msg_*`) deduplicates.
- Consistency pass: 0 findings; 10 Mermaid diagrams structurally linted (mmdc unavailable, not render-checked). Human decisions D-01..D-16 and gated tests T-G1..T-G4 recorded in docs 17/14. Next: human ratification of model/budgets/host changes, then Gate 1 (walking skeleton).

## DONE: MASTER-009 Founder + MASTER-008 acceptance (2026-11-19)
- HIVE-00 permanent Founder session live (`hive-00-founder`, server :4131, `wumi-hive/state/00-founder.tsv`), 21 MCP tools incl. real session-addressed Chief prompt, executive memory in `executive.*` on durable registry :64330.
- Chief produced `wumi-platform/docs/PRODUCT-READINESS-MASTER.md`. Independent QA + security first REJECTED; all findings remediated (service-role claim, 95→94 pgTAP, broken paths, FHIR migration, G-26/G-27 honesty). Founder accepted report, decision `40a3d74b...`; follow-up G-27 instruction `f1b31fe8...` delivered; PENDING escalation for G-82/G-68 safety officer.
- Tracked tasks: `5b0b7d57...` G-27 joined E2E, `d7096f7d...` G-41, `c675e8b4...` G-26. Three-registry reports reconciled; `hive_chief_report` filed.
- Real defect fixed: 18 HIVE MCP processes still used reset-prone product DB :64322. DSN now pinned in all 11 workspace configs; stable port map 4111–4120 + Founder 4131; servers restarted; Chief write landed on :64330; product `db reset` left registry intact.
- Gates from clean reset: **94 pgTAP files / 1,635 assertions PASS; Flutter 1,017 PASS +1 skipped; Playwright 58 PASS**; control room PASS; website freeze untouched. Product repos pushed clean before this cycle; local commits: health `e4ba776`, platform `e088a27`, hive `6b88fb5`.
- Next: G-27 joined Supabase + two-Dart-device E2E (blocked task, S1); final independent re-review of remediated readiness diff; founder-only decisions in escalation queue.


## DONE: WUMI-DD-HIVE corporate diligence data room (2026-11-18)
- Output: /Users/mac/Founder-OS/WUMI/WUMI_CORPORATE_DUE_DILIGENCE/ — 36 document PDFs + 7 master-control reports + control registers, all final deliverables are PDF. Source files untouched by DD agents.
- 43 registered sessions, 15-window detached tmux control room WUMI-DD-HIVE, 3,284-file SHA-256 baseline; independent reviewer on every document; most QA outcomes PASS WITH CONDITIONS (cosmetic nowrap wraps), no REJECT left unresolved.
- Final audit COMPLETE (00.7): internal release PASS WITH CONDITIONS. All 36 substantive PDFs plus dd-15 index built; 49 PDFs pass acceptance sweep; all registers reconciled. Four cross-document contradictions flagged by 00.7 were reconciled in DD output (HealthPlix unit, EHDS dual-date treatment, dated migration counts, gap-status rows). Independent recheck found residual stale gap-status text; that was corrected, affected PDFs rebuilt, and 49 PDFs pass acceptance sweep. Internal release remains PASS WITH CONDITIONS. No external publication; audit restatement, credential rotation, signed LOIs, named clinical officer and de-identification remain open.
- Key unresolved gates: Sep-2025 audit restatement, credential rotation, signed LOIs, named clinical officer, de-identification; data room is internal-only pending these.
- Source baseline note: REMAINING.md and OUTBOX-DB-CONCURRENCY.md changed by the concurrent engineering program; LOGS.md and this file changed by protocol updates. No DD agent modified sources.

## Active: directive 004 COMPLETE — ADR-0016 Phase 2 accepted (2026-11-18)
- Shared shell mounted once in app/(shell)/layout.tsx; 17 pages migrated (ADR said 16, omitted /outbox), local Nav imports gone, receipt nav-free, facility switch clears patient context.
- QA REJECTED twice (tautological refusal assertion, vacuous receipt test, dead multi-org, missing owner/receptionist, docs deleted by rsync). All fixed; QA and security APPROVED.
- Measured from clean reset: 91 pgTAP files / 1617 assertions; 55 Playwright (20 axe routes); lint/build; website freeze; control room PASS. Both repos pushed clean.
- Residual: perm_catalog 300/h exhaustion after repeated local suites; some pages still use facilities.limit(1) for DATA (pre-existing). Next: G-85 decision, p95, or facility data-source fix.

## Active: directive 003 COMPLETE — control room + sync milestone accepted (2026-11-17)
- Visible control room: Ghostty + tmux WUMI-HIVE, 10 panes, correct agents/sessions, health PASS. Scripts in wumi-hive/scripts; docs/CONTROL-ROOM.md.
- Milestone 003 ACCEPTED and pushed: patient-scoped baseVersion capture, same-device rebase, guard application proof (…0189), production-callback + two-device tests. QA and security both APPROVED after one REJECT cycle.
- Measured: clean reset + 90 pgTAP files / 1606 assertions; Flutter 1013, analyze clean; website freeze PASS.
- Residual [UNPROVEN]: real handset/keystore, joined Supabase+Dart E2E, guard/target race R1, multi-patient accounts need explicit p_patient_id.
- HIVE registry now auto-restores after product db reset (hive-healthcheck). Next milestone: ADR-0016 Phase 2 shell migration.

## Active: directive 003 — visible control room + offline sync milestone (2026-11-17)
- Ghostty window running `tmux attach -t WUMI-HIVE`; 10 panes, each attached to an existing OpenCode server/session. `wumi-hive/scripts/launch-control-room.sh` + `control-room-health.sh` PASS. Control room docs at wumi-hive/docs/CONTROL-ROOM.md.
- Milestone 003 assigned to all 10 teams via HIVE bus. Teams 03/04/07 delivered reviewed docs, integrated and pushed on platform (docs only). Team 05 delivered device baseVersion capture + patient-scoped cache + same-device rebasing in hive/05-frontend worktree; chief verified analyze clean + 1008 Dart tests PASS; NOT integrated pending QA/security.
- Teams 08 (security verdict) and 09 (two-device E2E) produced no deliverables after timeboxed assignments; milestone NOT accepted. Control room still PASS.
- Do not schedule ADR-0016 Phase 2 until sync milestone accepted. Public website frozen.

## Active: directive 002 — verified product delivery through HIVE (2026-11-17)
- Status collected from 10 teams; branches inspected directly; independent QA + security reviews run.
- Integrated after review and pushed: health 0186/0187/0188 + 3 pgTAP files + Dart replay fix; platform capability nav + /outbox desk + ADR-0016/0017 + 5 team docs.
- Review fixes applied: restored staff_state_change budget in 0187; deduped super_admin facility rows; skip already_recorded replay; corrected 4 stale doc claims; documented HIVE RLS caveat.
- Gates: clean reset → 90 pgTAP files / 1604 assertions PASS; Flutter 1002 PASS; lint + build PASS; 42 Playwright PASS; website freeze PASS; HIVE healthcheck PASS.
- Remaining: G-85/G-41/G-82/retention decisions; device baseVersion capture; CI secret; p95; team docs on branches already integrated. Main repos clean, no production actions.

## Active: WUMI HIVE established (2026-11-17)
- Backups verified at `_hive_backups/20261117-043358` (3 git mirrors, 3 working trees, website baseline + 6 route hashes). Restore tested. Website freeze gate `wumi-hive/scripts/check-website-freeze.sh` PASS.
- HIVE at `wumi-hive/`: 10 OpenCode servers (:4111-4120), 10 persistent team agents/sessions, 14 isolated worktrees on `hive/<team>` branches, local-only `hive` Postgres schema, `wumi-hive-mcp` with 11 working tools.
- Model split: opencode/beam-free for coordination/triage/infra/security; opencode/hy4-flash-free for engineering lanes.
- Cross-session delivery, subagent-style routing, task delegation, review, blocker, broadcast, decision record, persistence and recovery all verified (`wumi-hive/docs/VALIDATION.md`).
- Stage 8 product tasks assigned to teams 02-07, 09, 10; team 04 baseVersion audit and team 08 security review already assigned. Teams active.
- Main product repos remain clean. Chief roadmap addendum committed on branch `hive/01-chief` only.
- 07-clinical Stage 8 task 05a73ec1 DONE: `wumi-platform/docs/clinical/DASHBOARD-WORKFLOWS.md` on `hive/07-clinical`, no push. Five staff role anchors (clinic_admin, nurse, doctor, lab_technician, pharmacist), permission-labelled; 02-architecture ADR owns nav/route ownership and defines six dashboard archetypes (patient separate). G-82 contraindication override policy is the only clinical-policy blocker surfaced.
- 07-clinical MILESTONE 003 DONE: `wumi-platform/docs/clinical/OFFLINE-CONFLICT-CLINICAL.md` on `hive/07-clinical`, no push. Clinical finding: clinical writes are never queued (OFF-01/02); stale eligible writes are refused and preserved, never auto-retried; live defect is detection (`baseVersion=0`), not overwrite. Human-resolution scenarios documented; real-device proof + reviewer roles [UNVERIFIED].
- 07-clinical ADR-0016 Phase 2 clinical nav review DONE (report only): HIGH — `/visits/[id]` addenda route has no nav/in-page link; zero/multi-facility clinicians get zero nav links (C-8 selector absent). MED — `/worklist` still `p_organization_id: null`; no doctor-specific nav test; `perm_catalog` 300/h charged per nav read unmeasured. No code or push.

## 04-database — Stage 8 blocker A DONE (2026-11-17, UNCOMMITTED, no push)
- `wumi-health/supabase/migrations/20261117000187_outbox_version_bump.sql`: five eligible target RPCs (grant/revoke consent, add/update/delete asserted fact) bump `patients.updated_at = now()` after a successful write. `authz.outbox_current_version` token definition unchanged; no Dart edits. Slot 186 left free for 03-backend C-6.
- `supabase/tests/outbox_version_bump_test.sql` 11 assertions. Local `npx supabase db reset` → `npx supabase test db`: 88 files / 1577 assertions PASS (baseline 1566 + 11). Migration re-run clean.
- ADR-0017 in shared ADR file records the transaction-start-time caveat; ADR-0016 belongs to 02-architecture dashboard shell.
- Still open: Dart capture sites (03-backend/05-frontend) and blocker B (cold-offline cached baseline) → device-to-device conflict detection remains UNPROVEN.

## 05-frontend — Stage 8 /outbox prototype (2026-11-17, UNCOMMITTED)
- Branch `hive/05-frontend` in `wumi-hive/workspaces/05-frontend/wumi-platform`; single new file `apps/hospital-web/src/app/outbox/page.tsx`. G-12 staff desk, admin archetype, server-side `api_get_outbox_status()` read with no payload/PHI. Lint + build green; rendered markup proven against local stub. Left uncommitted for founder review; no push. 01-chief accepted. ADR-0016 shell migration still on hold until `api_get_my_dashboard_capabilities` lands and is tested (C-6 finding, not cleared prerequisite).

## 05-frontend — ADR-0016 Phase 1 nav registry (2026-11-17, UNCOMMITTED)
- Capability-aware Nav wired against 15 keys; active org only from `api_get_my_facilities()` (no facilities.limit(1), no direct membership SELECT). Zero/several orgs or null capabilities -> persistent 'No facility selected' state. Phase 2 shell migration NOT started (route-group layout, 16-page Nav removal, local Shell() removal remain).
- 9 unit tests + lint + build green; rendered clinic/pharmacy/zero/many/null-caps scenarios proven against stub. Backend RPC …0188 uncommitted; DB proof delta-only; merge sequencing with 01-chief pending. All work uncommitted on `hive/05-frontend`, no push.

## 05-frontend — MILESTONE 003 device baseVersion (2026-11-17, UNCOMMITTED)
- Flutter worktree at wumi-hive/workspaces/05-frontend/wumi-health, branch hive/05-frontend. Base version = patients.updated_at scoped by patient id; per-patient cache; six enqueue sites wired; same-device rebasing after accepted replay. flutter analyze clean, full flutter test 1008 pass / 1 skipped. No commit/push. HIVE bus tool missing; cannot deliver status via hive_send_message.

## 05-frontend — MASTER-006 selected facility (2026-11-18, UNCOMMITTED)
- Authoritative selected facility from api_get_my_facilities + cookie through selectFacility/requireActiveFacility; all implicit limit(1) and client-supplied org sources replaced. 16 unit tests, lint, build green. 3 DB-backed Playwright tests written but not run here. No push.

## 05-frontend — MASTER-006 base correction (2026-11-18)
- Active worktree: wumi-hive/workspaces/05-frontend/wumi-platform-m006, branch hive/05-frontend-master006, HEAD 66bc3d40b48886ce5bf8b984af56f96f4fc604c2 (origin/main). Old 1031d41 worktree preserved as backup only. MASTER-006 changes reapplied; 16 unit tests, lint, build green; no commit/push.

## Active: BACKEND COMPLETION PROGRAM — full run (2026-11-17)
- Orchestrating wumi-platform/docs/prompts/BACKEND-COMPLETION-MASTER-PROMPT.md end to end.
- Six isolated builder lanes: P-05 (offline), P-06 read tail, P-09 (FHIR), P-10 (scheduling),
  P-12 archive tier, P-13 policy note. Migration ranges 169–182 assigned centrally; builders may not
  run DB commands or commit. Fresh verifiers on each landed lane; two CIOS critics (security, evidence).
- Central fixes already landed: CI PHI gate now fails closed and self-tests; reception URL-spoof fixed;
  migration 181 closes a critical NULL-facility membership grant + three author-read holes; processor
  verified_at truth, export notice assertion and full lineage coverage.
- P-13 hit its stop condition: policy note written, no code, G-82 BLOCKED on a named clinician.
- **COMPLETE 2026-11-17.** All six lanes landed and were verified by fresh agents. Final gates green
  from clean reset: 183 migrations · 87 pgTAP files / 1566 assertions · 42 Playwright · Dart 1002 (1
  skipped) · 15 demo steps · 20 axe routes. Both repos pushed.
- Remaining is only walls/decisions/frontend polish (see wumi-platform/docs/REMAINING.md): G-85, G-82
  clinical sign-off, G-41, retention family, family-level consent, P-05 device baseVersion wiring,
  CI secret WUMI_SCHEMA_REPO_TOKEN, measured p95 and rate-limit ceilings.
- Docker Desktop had been down; `open -a Docker` then `npx supabase start` restored the local stack.

## DONE: advisor-facing company brief delivered (2026-11-17)
- Final deliverable: root `WUMI_Company_Brief.pdf` — 15-page typeset PDF, plain English for a non-technical reader. No financial figures, projections, references, verification labels or founder attributions. Full engine-by-engine description, how each part works, where we stand, known constraints, longer-term directions, advisor asks. Source HTML kept in temp (`wumi_company_brief_full.html`) for edits; re-export via headless Chrome print-to-pdf.
- Superseded Markdown memo (`WUMI_ADVISOR_MEMO.md`) deleted — wrong format/content per founder. Do not recreate that style.
- Three parallel fact-finding flows ran (component catalogue, founder-statement ledger, vision/potential) plus earlier five-agent verification; all meta-content excluded from the final PDF by founder instruction.
- **Next:** 1) founder reviews the PDF; 2) delete "national biosecurity surveillance layers" from deck HTML v3/v4/v5; 3) keep the second FAQ lineage out of advisor packs; 4) data-room blockers — audit restatement + password rotation.

## Active: PLATFORM TRACK — the workstation closes the clinical loop (2026-11-13)
- Constitution lives in `wumi-platform/docs/constitution/`; gaps G-01…G-84 in
  `13-ROADMAP/ARCHITECTURAL-GAPS.md`. **`wumi-platform/docs/REMAINING.md` is the short
  list of what is left and why it is waiting** — read it before starting anything.
- The demo is genuinely end to end: `apps/hospital-web/scripts/demo-walkthrough.mjs`
  drives five roles through order → result → sign → dispense → bill → receipt → sign the
  visit, 15 asserted screenshots, runbook in `docs/DEMO.md`.
- Closed this session: **G-65** (optimistic lock on encounters), **G-67** (analyte must
  belong to the panel), **G-55** (a dead server no longer looks like a signed-out user),
  **G-75** (colour literals fail `npm run lint`), **G-25** (provenance on release and
  visit create), plus **G-59** and **G-78** corrected — both premises were wrong.
- New this session: a visit can finally be **signed** from the workstation, and the page
  says honestly that the chart is now closed to the clinician (**G-84**, needs a decision).
- Measured: 145 migrations · 59 pgTAP files / 1281 assertions · 29 Playwright tests ·
  999 Dart tests (1 skipped) · 15 demo screenshots.
- **Order matters:** `db reset` → `npx playwright test` → `db reset` → demo. The suite
  reads the seeded rows; the demo books the day's slots and closes the open encounter.
- **Next:** G-06 needs ADR-0012's code (a `patient.merge` permission + a resolver in every
  read RPC); G-12 needs the outbox scoped to a user before any desk can show it.

> Agents: read this second (after MEMORY.md). UPDATE IT when a task completes.
> Last updated: 2026-10-24 (home audit PASS — Lighthouse A11y 98/BP 100/SEO 100/Agentic 100, CWV LCP 501 ms lab/CLS 0.00,
> 2 a11y fixes pending: heading-order "Access scopes" + helloRow label; /security all-100s 49/0. Awaiting [FOUNDER INPUT:]*, §8/CONTENT_PLAN marks, Track B reconnect, Annex IV path.)

## Active: HOME PAGE VISUAL PRODUCTION (2026-09-12 evening →)
- **Prototype EXISTS and is approved-feel:** `~/.unstoppable-code/workspaces/
  cowork-default/home/index.html` (145KB, 9 sections, GSAP+Lenis CDN, WebGL
  shaders, all motion WIRED = locked, visuals-only work now).
- Founder complaints: too dark (want mild contrast lift), font question,
  dual themes missing, "BLOCK NN" stamps questioned. Logo placed in
  `docs/design-system/LOGOS/`.
- **✅ Proposal delivered:** `docs/design-system/HOME_VISUAL_PROPOSAL_v4.1.md`
  — measured audit + CIOS design+red-team passes. Decisions table §8 has
  A1–F1 accept/reject checkboxes. Headline recs: surface lift s1→s4 one rung
  (bg holds), meta demoted decorative, deny→#f0575c; KEEP Space Grotesk/
  Inter/JBM tuned (commercial candidates rejected — Graphik/Suisse/Tiempos
  licensing, Geist generic); stamps stay as `08 · Company` CSS-counter;
  light theme = paper #f7f7f5 derived tokens, acid fill-only/`--acid-text
  #3d6b00`, uTheme shader uniform, QR locked black-on-white; logo SVGO
  currentColor inline SVG + real favicons.
- **NEXT:** founder marks §8 → apply accepted items to prototype file →
  mechanical re-audit both themes + screenshots → port to Instatic.

## Parked: Instatic CMS (fixed, awaiting editor reload)
- Instatic was 95 commits behind upstream; pulled to `3976035` (bridge lease
  fix #482553c included = root cause of "offline"/failed deletes), Bun
  upgraded 1.4.0→1.4.2, servers UP on :3003 (API) / :5175 (editor),
  dev.db intact. **User must hard-reload editor tab + sign in.** Prior
  v4 artifacts (tools/wumi-v4.{html,css,js}) are STALE — prototype at
  unstoppable path is the new base for port.

## Active: HOME PAGE BUILD (2026-09-12 →) — superseded by prototype track above
- Pivot: landing page is CLIENT-facing (clinics/patients/partners), NOT investor.
  No stats/progress/deck numbers on page (748/40/26/6-of-13 all banned there).
- **Master spec delivered:** `wumi-health-launchpad/docs/design-system/HOME_PAGE_SPEC.md`
  — "The Living Ledger" concept (page = append-only chain, visitor = newest entry).
  Full detail: 12-block map, verbatim copy, 3 WGSL shaders (aurora fbm atmosphere,
  gate energy seam event-driven, guilloché security-print one-shot), pinned platform
  scroll scene, 25-entry microinteraction table w/ exact timings, component mapping
  (52-lib + microkit/motion-primitives), build order + 12-item acceptance QA.
- Stack locked: React+Vite+TS+Tailwind at `docs/design-system/site/home/`,
  vgpu 0.4.1 (pattern: site/v2/src/ink.ts), motion + lenis, fonts Space
  Grotesk/Inter/JetBrains Mono (from approved Linear variant).
- Old `prompts/MASTER_PROMPT_HOME_PAGE.md` marked SUPERSEDED (was investor-facing).
- **NEXT:** fire HOME_PAGE_SPEC.md at local agent OR fire
  `prompts/MASTER_PROMPT_OPENDESIGN_HOME.md` at OpenDesign (self-contained
  OD version: raw WebGL2 instead of vgpu — OD sandbox can't npm-install vgpu;
  GSAP+Lenis via CDN; single index.html deliverable; skills/copy/shaders/QA
  all bundled inline, incl. OD-skill routing table + critique gate ≥8).

## Active: GLOBAL DECK PIVOT (2026-09-11 →)
- Founder decision: generalize Pakistan-first pitch → global thesis (one record
  architecture, gov-ID-anchored patient-held records, HMIS/EHR/telehealth/AI).
  ONE global deck replaces the 5 regional decks.
- Doctrine locked via CIOS (3 agents incl. counter-VC): custody framing ("record
  belongs to the clinic"), purpose sentence, "pitch the grid sell one cell" (PK=Cell 1,
  KSA=Cell 2 modeled-unfunded), never "one global health system", moats = "one moat
  (rails), one building (adapters), two named-not-claimed", defensible $8–15B layered-
  cell bottom-up TAM, GlobalData $288B context-footnote only.
- Master prompt (one-shot → detailed deck spec): `vault/04_decks/PROMPT_GLOBAL_DECK_SPEC.md`.
  Produces `vault/04_decks/GLOBAL_DECK_SPEC.md` + `vault/02_verification/UNKNOWN_FACTS_REGISTER.md`
  + mandatory counter-review appendix (IC partner / tech DD / GTM operator).
- **✅ SPEC DELIVERED 2026-09-11:** `vault/04_decks/GLOBAL_DECK_SPEC.md` complete
  (14 slides, paste-ready copy, evidence paths, objections; 3 counter-agent PASS
  memos + accepted-risk log D-1…D-7 + self-QA all-pass appended).
  `vault/02_verification/UNKNOWN_FACTS_REGISTER.md` created (18 items).
  Cover A/B decided in spec §0: primary "The patient is the interoperability layer",
  runner-up "ABDM as a product". Note: $288.55B = Grand View Research (vault truth),
  master prompt's "GlobalData" attribution corrected in spec.
- **NEXT:** fire research prompt (`vault/02_verification/PROMPT_UNKNOWN_FACTS_RESEARCH.md`)
  at a deep-research agent → dossier `UNKNOWN_FACTS_RESOLVED.md` (anti-hallucination
  protocol + estimation ladder built in) → founder spot-check → close REGISTER
  blockers 11/12/15 (LOI docs, PK pricing, ESOP) or defer per Appendix D → build
  the deck from spec (designer+writer pass, Lagoon Ink grammar).

## Active task: New B2B site, TWO parallel tracks (2026-09-09 →)
Goal: separate marketing site (NOT touching deployed React app), grammar from the
52-component library, vgpu WebGPU hero. User: existing wumihealth.com stays as-is;
uncommitted hardening-pass diff deprioritized.

### Track A — hand-built, `wumi-health-launchpad/docs/design-system/site/v2/` ✅ 5/5 DONE
- Vite 5 + TS 5.6 + vgpu 0.4.1. All 5 files on disk + verified:
  `src/ink.ts` (WGSL ink shader + exported `mountInk()` renderer), `src/app.ts`
  (IO reveals, header hide+scrolled, consent demo), `src/site.css` (full Lagoon Ink
  tokens), `index.html` (10 sections), `tsconfig.json`.
- Verified via chrome-devtools MCP (localhost:8092): tsc clean, `vite build` green
  (CSS 9.5kB, JS 151kB), 7/7 reveals fire, header hide/show+scrolled, consent demo
  full cycle (2→deny-all→toggle), ink canvas 1440×900 no fallback, 0 console errors,
  390px mobile no overflow (CTAs 44px+, band 2-col, nav collapses), anchors clear
  81px header (88px scroll-margin).
- Fixes this session: wired dead `.scrolled`; no-JS `html:not(.js)` reveal fallback;
  `scroll-margin-top` for anchors; favicon data-URI + OG/theme-color meta; removed
  hero inline-style hack.
- Gotcha: headless-Chrome `--dump-dom`/virtual-time does NOT fire IntersectionObserver
  reliably (false 0-5/7). Use chrome-devtools MCP `evaluate_script` for real IO checks.
- Font substitution: The Seasons + Satoshi not on Google Fonts → Playfair Display +
  Inter in the `<link>` (CSS var stacks still name the originals first).
- Run/dev: `node ./node_modules/vite/bin/vite.js --port 8092 --strictPort`
  (`npm run dev` via npx can hang on this node; direct node bin is reliable).
- Shots for user review: `/tmp/wumi-v2-shots/_shot-{hero,full}.png` (tmp gets wiped).

### Instatic CMS rework — Home v3 ✅ DRAFT + PUBLISHED LOCALLY (2026-09-11)
- Instatic started at `http://localhost:5173` (editor) + `http://localhost:3001` (API/public).
- Opened editor as `ayaz@wumihealth.com`; MCP bridge became `siteConnected:true` after
  editor chunk Retry + Site editor load. Existing Home was empty HTML with legacy light CSS.
- Installed framework font tokens: Fraunces, Geist, Geist Mono. Installed dark Linear-style
  color tokens: canvas/surf-1/2/3, ink/muted/faint, acid/tide/deny/ok, hairline tokens.
- Home rebuilt via `site_replace_node_html`: product-first consent-ledger hero (no shader),
  proof strip, editorial problem list, rails SVG, Clinic OS encounter UI, audit-chain UI,
  consent demo, thesis dossier, CNIC/QR card, founders, closing CTA/footer. CSS authored as
  183 scoped `.wumi-root` rules. Runtime asset `wumi-runtime.js` adds reveals, header state,
  delegated consent interactions, keyboard support; inline scripts are intentionally stripped
  by Instatic.
- `site_publish` completed 3 pages. Public `http://localhost:3001/` verified: runtime ready,
  consent toggle + deny-all work, 1360px no overflow, mobile 390px no overflow, CTAs 44px,
  Fraunces loaded, root background #08090a, console clean.
- Local helper/runtime files: `/Users/mac/Founder-OS/WUMI/tools/instatic.py`,
  `tools/wumi.css`, `tools/wumi-runtime.js`.

## Master prompts — CIOS-brainstormed (2026-09-11)
- CIOS room produced the "sexiest site, within restraint" direction; full rationale in
  `wumi-health-launchpad/docs/superpowers/specs/2026-09-11-wumi-sexiest-site-direction.md`.
- Two one-shot master prompts live at
  `wumi-health-launchpad/docs/design-system/prompts/`:
  1. `MASTER_PROMPT_DESIGN_SYSTEM.md` — full elite design system (spec + tokens +
     52-component catalog + governance).
  2. `MASTER_PROMPT_HOME_PAGE.md` — the home page, carrying every locked decision.
- Decisions: hero = ledger writes itself; acid = one Seal; guilloché ambient STATIC
  (no fluid shader); exactly ONE WebGPU effect (consent-gate seam, state-change only);
  rotating section-opening grammar; one primary CTA. Next: fire prompts at an agent.

## Instatic runtime ports (2026-09-11)
- Previous instance on `:3001` / `:5173` shut down.
- Current instance started with `PORT=3002 VITE_PORT=5174`:
  public/API `http://localhost:3002`, editor `http://localhost:5174`.
- `tools/instatic.py` MCP endpoint updated to `http://localhost:3002/_instatic/mcp`.
- API/public/editor HTTP endpoints return 200; editor client currently still loading,
  so MCP `siteConnected` remains false until editor finishes hydration/reconnects.

### Track B — OpenDesign (agent opencode, model kiosapi/moonshotai/kimi-k3)
- Run 1 `63f34270-3757-47ab-ab8f-6078a0b3dc9e` (requestId wumi-od-site-2026-09-09-a1):
  **status=succeeded but artifactCount=0** — agent wandered ("No local docs/ found"),
  asked a clarifying question, built nothing. exitCode 0, 830s.
- Run 2 launch **BLOCKED**: open-design_* MCP tools dropped from this session mid-run
  ("Not connected" / not in tool list). Daemon itself healthy: `Open Design.app`
  alive, daemon on **127.0.0.1:54931** (re-discover from
  `.../logs/daemon/latest.log`). **Fix: reconnect/restart open-design MCP in opencode,
  then fire the saved prompt.**
- Relaunch prompt saved: `WUMI/.od_batch/trackB_relaunch_prompt.md` (self-contained,
  explicit deliverable + no-docs-hunting + no-questions).
- Project `wumi-site-opendesign`, workspace `de8pbpyf6h2jb2maqgli8vdl`, conversation
  `619d0ded-284a-44a9-8b4a-e789c77fa4db`.
- Etiquette: runs 5–30 min; poll 30–60s; never cancel from impatience; never write
  files into OD project.

## ⚠️ Infra alert: Supabase project `utvzfqqlznzwbzndpjdf` INACTIVE.
reactivate before shipping `/demo` or demo-request flow to users; edge fn +
migration (`supabase/functions/submit-contact`, `migrations/20260909_*.sql`)
ready to deploy on reactivation.

## Superseded: Website hardening (2026-09-09) — DONE, UNCOMMITTED
ds/ kit (badge/formfield/alert/desc-list/empty), Contact real submit (edge fn +
mailto fallback; supabase INACTIVE — re-check), /demo gated route revived, dead
pages deleted, Index badges + motion cadence fixed. Verified tsc/lint/build green.
Diff sits uncommitted in launchpad working tree (+228/−1070). User said deprioritize —
existing site stays as-is. Do NOT continue unless asked.

## Component library — COMPLETE 52/52 (grammar source for the new site)
40 hand-built + 12 wave-7 completion; `wumi-health-launchpad/docs/design-system/components/`
+ `index.html`. Grammar: flat hairlines, outExpo, press .98, dual-theme. Same wave-7 QA.

WAVE 1 (01-14, reviewed by user, fixes applied):
01 ledger-timeline, 02 cnic-mask, 03 qr-card, 04 button-set (segmented machined-dial),
05 loading-set, 06 dropdown, 07 avatar, 08 carousel (REBUILT transform-based: drag/fling/
edge-creep/arrows/ticks; anchor-unification fix for stuck prev), 09 stat+acid (flat acid),
10 pill-navbar (warm ivory tonal track), 11 queue-table (SUBGRID rebuild — table-layout fixed
bug was unfixable), 12 modal+toast, 13 consent-toggle, 14 marquee (drag+fling).

WAVE 2 (15-28, built 2026-09-08, CIOS-designed, browser-verified):
15 security-proof-strip, 16 phase-roadmap, 17 rails-diagram, 18 consent-scope-picker,
19 audit-chain-viewer, 20 command-palette, 21 tooltip, 22 tabs, 23 accordion,
24 empty-states, 25 badge-set, 26 copy-field, 27 stepper, 28 breadcrumbs.
User complaints fixed: 16 vertical labels → horizontal, 17 rebuilt as SVG rail drawing,
18 ugly squares → editorial rail switches.

WAVE 3 (forms, 2026-09-09): 29 input-set (FormField wrapper, text/email/textarea+meter/
select/search/number-stepper/readonly/disabled, aria-invalid ring — fixed demo to show
invalid value `records.wumi.health`), 30 otp-input (6 cells, per-cell emerald ridge, paste
fill, verify 748402→ok / bad→err, resend 30s cooldown), 31 file-upload (dashed dropzone,
drag-over editorial wash, file rows w/ simulated scan → "encrypted · ledgered", remove).

WAVE 4 (overlays/feedback, 2026-09-09): 32 drawer (right sheet over ink scrim,
drag-to-dismiss handle, Esc, focus trap, scroll lock, masked-CNIC content), 33 popover
(anchored context panel, outside-click, Esc, focus restore), 34 alert-banners (info/warn/
error — 3px tone ridge + glyph, paper body, dismissible), 35 notification-center
(append-only feed, unread emerald ridge, sequential mark-all).

WAVE 5 (data, 2026-09-09): 36 description-list (mono keys, ruled rows, mask chip, verified
tick), 37 pagination (ink thumb, ellipsis collapse, ledger rows), 38 table-sort (aria-sort
cycle idle→asc→desc, ink underline on active col, mono arrows), 39 link-set (emerald
underline-draw, ext arrow slide, quiet hairline links).

WAVE 6 (dual-theme, 2026-09-09): 40 dual-theme-tokens — spec §2 Lagoon Ink + §3 Clinic
Paper as two token blocks on one semantic var set; live proof: CTA flips gradient→solid
ink, chips/text/canvas all swap. Verified ink→paper→ink.

WAVE 7 (inventory completion, 2026-09-09, phase-2 brief): 41 foundations-reference
(tokens rendered per spec §6–§9), 42 layout-primitives (l-* class grammar), 43 split-
button, 44 password-input (reveal + 4-seg strength), 45 combobox (multi-select chips),
46 slider (+range pair), 47 date-picker (monday grid, keyboard), 48 sidebar (rail→
bottom-nav responsive, resize-verified), 49 context-menu (pointer anchor, Shift+F10),
50 lightbox (scans, focus trap), 51 filter-chips (facet counts, predicate line),
52 content-frames (pull-quote/figure/stat callout). All script-verified.

Final consistency sweep 52 files: CLEAN (no hex outside tokens, no springs, no conic,
two-status only, no console errors). Fixed: 07 avatar hexes tokenized, 16 legend trimmed.
Skipped per YAGNI/spec: FAB, tree, color picker, video/audio, cart/checkout, rich text,
time picker, org switcher.

Craft rules (locked): flat hairline meters, NO conic/gradient washes, scroll-wired motion
(IO+rAF), reversible effects, Clinic Editorial tokens only (acid once per page),
outExpo easing, radius tokens, press .98, two status labels only.

Library COMPLETE. Next: user picks final set for wumihealth.com implementation
(site repo React+Tailwind+shadcn port). HeroInkCanvas vgpu still deferred (needs bundler).

## Superseded: variant-batch history (context only)
- v2 clone batch archived `_archive_clone_batch/` — user rejected all tech-brand clones.
- v3 originals: kimi-k3 dead (50 fails/0 landed), z-ai dead in-harness, ling works-but-slop.
  Free-model roulette EXHAUSTED → user pivoted to hand-built components. Codex classics
  01-10 remain in `docs/design-system/` as variant references.

## Website state (wumihealth.com)
- Head `788dcbe` main. Lagoon Ink (#09181b + acid #c7ff2e + tide #00cec9), serif+Satoshi, pill navbar, /security, one CTA. User verdict 5/10 → 27-variant search is the answer.

## Investor program state (vault/)
- 5 decks final at `vault/04_decks/`. Pending: password rotation ⚠️, screenshots, PK pricing, accountant restatement, LOIs, advisors.

## Lessons (don't repeat)
- Instatic pages must hardcode hex (site tokens global/light).
- NEVER npm install inside Open Design.app dirs (ENOENT tarballs + prunes existing).
- Daemon port: always re-discover. /tmp gets wiped — keep drivers/logs in workspace `.od_batch/`.

## Restart check (2026-11-26)
- PLAN-13d7a093ad11 restart objective 1: report persisted, report_id `74deebd2-e4f0-4117-80f6-8a8226c68e6c`.

## Restart check (2026-11-26)
- PLAN-f11f3c7ee01f restart objective 2: report persisted, report_id `14b13467-f5b3-4c33-a35d-98f122a6adc6`.

## Restart check (2026-11-26)
- PLAN-f0e681b66089 restart objective 3: report persisted, report_id `75915c05-4a14-4fa6-b368-45d09e72f4cc`.

## Restart check (2026-11-26)
- PLAN-bc191fac5aee restart objective 4: report persisted, report_id `fc625bec-f7bb-4333-a169-e3385f98e98b`.

