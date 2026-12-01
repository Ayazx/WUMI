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
