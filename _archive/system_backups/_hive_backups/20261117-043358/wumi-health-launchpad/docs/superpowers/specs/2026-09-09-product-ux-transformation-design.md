# 2026-09-09 — Wumi site: surgical product-UX transformation

## Context
wumihealth.com (React+Vite+Tailwind v3+shadcn, Vercel auto-deploy). 52-component design
system verified in HTML at `docs/design-system/components/` (Clinic Editorial; dual-theme
proof). Site currently uses inline `var()` styles + hand classes, no ported component kit.

## Scope (locked by user: approach A)
Surgical transformation of the existing site. No IA rewrite, no new app. Port the
design-system grammar into code, fix real UX debt, kill AI-slop cadence. Include gated
/demo route (revives existing SeeDemoGated/SeeDemo).

## Decisions
1. **Routes unchanged**: `/ /security /about /contact /signin /signup /request-demo`.
   Add `/demo` (existing gated page pair: `SeeDemoGated` wraps `SeeDemo` via
   `get-access-state`).
2. **Header auth fix**: signed-in → "Demo" becomes link to `/demo`; admin link stays.
   Signed-out unchanged.
3. **Contact form real**: new Supabase edge fn `submit-contact` (mirror
   `submit-demo-request`: name/email/type/message inserts to a `contact_messages`
   table). Success → inline confirmation. Error → retry + mailto fallback.
4. **Component port**: `src/components/ds/` — React+Tailwind ports of verified
   components: Buttons (primary/ghost/outline/icon/split), LinkSet, BadgeSet,
   FormField (label+control+helper/error), InputSet (text/textarea/select/OTP/file),
   Tabs, Accordion, AlertBanner, Toast rules, Drawer, Popover, EmptyState,
   Pagination, Stepper, FilterChips, ContentFrames, DescriptionList.
   All paper-grammar tokens from `src/index.css` + `--radius-*`, `--ease` outExpo,
   `prefers-reduced-motion` collapse, press `.98`.
5. **Motion grammar**: one choreography per section (no per-row BlurFade cadence).
   Logo glow removed. `BlurText`/Magnetic stay only where MOTION.md calls for them.
6. **QA**: `npx tsc --noEmit -p tsconfig.app.json && npm run lint` green. Dev-serve
   smoke at 1440/768/375. Keyboard pass on contact + auth + demo gate.

## Out of scope
Clinic OS app, three.js usage removal, react-query scaffolding, tests suite
(no runner exists today).

## Verification notes
CLI-model can't read screenshots — verification via chrome-devtools `evaluate_script`
(DOM/computed-style/interaction asserts) as with the component library pass.
