# WUMI HEALTH — SITE STRUCTURE & PAGE SPEC v3 "LIVING LEDGER"

Companion to `DESIGN_SYSTEM_V3.md`. CIOS synthesis, 2026-09-14. Sources: STRUCTURE.md v2 sitemap, CONTENT.md copy, the built prototype (visual canon), specialist room briefs. Sitemap deviations from STRUCTURE.md need a written reason.

**Global media rule:** zero raster marketing assets. Every product visual is a live HTML window (prototype `.window` grammar) or inline SVG — theme-aware by construction. Every preview window carries the caption: *"Product preview — interface in active development. Names and values shown are illustrative."* Banned in every asset: real patient data, real clinic/lab names or logos (only the disclaimed fictional "City General" inside windows), stock photos of people, third-party marks, testimonials, client logos. Proof strips use Wumi's own UI fragments.

---

## 1 · Sitemap

| Route | Status | Job | Nav | Exit |
|---|---|---|---|---|
| `/` | Built (prototype) | Prove the product, prove the rigor | "Product" | Closing → `/request-demo` |
| `/security` | **BUILD** | The parts you can't see, built first — diligence | "Security" | "Ask us anything" → `/request-demo` |
| `/about` | **BUILD** | Founder conviction + build philosophy | "About" | "Request a demo" → `/request-demo` |
| `/contact` | **BUILD** | One message reaches the founders | "Contact" | Form submit |
| `/request-demo` | **BUILD** | 20 minutes, your clinic's actual day | Nav CTA | Form submit |
| `/404` | BUILD | Honest orphan catch | unlinked | → `/` + `/contact` |
| `/signin` `/signup` `/auth/callback` `/admin/*` | keep, unlinked, noindex | functional infra | never | — |
| `/blog/*` `/join-waitlist` `/see-demo` `/auth-debug` | CUT | blog returns with post #1 | — | — |

Nav: logo · Product · Security · About · Contact · CTA. Footer mirrors nav + mono provenance line "Pre-seed build · 6 of 13 phases closed · Built in Pakistan" + © year. Single-sourced here; CONTENT.md's X handle (@WumiHealth) stays cut until the account is verified live. No socials.

**One exit rule:** every page's primary conversion is `/request-demo` (its own form is `/contact`'s and `/request-demo`'s exit). No waitlist, no second channel. The contact promise — *"reply within two working days, a human reads it"* — is claimed once, on `/contact` only.

---

## 2 · Asset registry (build once, reuse)

All windows are live DOM (not screenshots) so they inherit themes. Caption rule above applies to every window.

- **A1 · Favicons** — existing set (`favicon.ico`, 64, apple-touch 180, 512). Done.
- **A2 · `og.png` 1200×630 (per-page variants later)** — canvas `--s0`, guilloché wash, consent-ledger window (M3) in lower third at 960w, single-color wordmark top-left, mono line "6 of 13 phases closed". Production method: headless-Chrome screenshot of the real DOM at 2× — never a re-draw.
- **A3 · Consent-ledger window** (exists, hero) — min-h 380; scopes: Diagnostics & labs / Pharmacy & prescriptions / Specialist referrals (grant) + Mental health / Reproductive health (deny) + a NON-toggle row "Emergency override · break-glass, logged & reviewed" (an override the patient can grant would contradict "denial always wins" — prototype demo rename pending founder, it is copy-locked today); audit rows mono `hh:mm:ss scope by actor → GRANTED/DENIED`; foot "4 scopes granted · 2 denied · ledger appended".
- **A4 · Encounter window** (exists) — tabs Encounter/Orders/Notes/History; header "Ayesha S. · CNIC 42201-******7-1 · 41 · F · MRN WU-88214"; vitals BP 118/76 · HR 82 · Temp 37.1 · SpO₂ 98 (tabular mono); SOAP note-box; foot "saved · 14:02:19 · phi encrypted at rest". Orders: CBC, Lipid profile, HbA1c (Lab · City General · Live) + Amoxicillin 500 mg (Pharmacy · interaction check · In flight).
- **A5 · Record timeline** (**BUILD**, P2) — dot-and-spine rows: 2026-02-11 Annual physical · 2025-11-03 Lipid panel · 2025-08-19 Blood pressure check · Community clinic · 2025-05-30 Record anchored · CNIC match.
- **A6 · Health card** (exists) — 380px, tilt+flip; 108px white QR tile with W mark; MRN WU-88214 · holder: patient / CNIC 42201-******7-1 (tide) / DOB 1985-03-14; foot "scan to route · CNIC-anchored" (text only; prototype foot says "NADRA-anchored" — rename pending founder confirmation, no government-agency naming until verified); back: 160px QR + "verify at any clinic" over guilloché.
- **A7 · Audit-chain window** (exists) — hash-linked mono rows, per-row tooltips, foot "5 entries · append-only", ghost "Verify chain" with scanline sweep.
- **A8 · Lab-inbox window** (**BUILD**, P1) — rows "CBC — Ayesha S. · received 13:58 · [Publish to record]" (acid text-button), one row "Published · patient notified" (tide); foot "3 results · 1 published".
- **A9 · How-it-works rail SVG** (exists; content update pending decision #4) — three source nodes → consent gate → patient record; labels stacked above nodes; dashed tide flow animates on scroll; return path "audit line on every entry".

---

## 3 · Page specs

### 3.1 `/` — Home (PARTIAL BUILD; per-section disposition)
Built scroll order: Hero+window (A3) → Marquee → Problem → Platform pin → Product → Playground → Thesis tenets → FAQ → Closing. Target order per STRUCTURE.md: Hero → preview → how-it-works → value rows → stats* → bento → marquee → closing (*stats live on /security per decision #3). Section map:
- KEEP: Hero+window, Marquee, Platform pin (retitle "Three rails, one loop"), Product ("Real software, not promises"), Thesis tenets (= value rows), FAQ (approved answers; feeds cost/migration lines per fix 11), Closing (retarget).
- RETARGET: Playground → moves to `/security` §3.2 at build time (home keeps a text link "Try refusing" → /security).
- BUILD: modules bento via hover-feature-cards (six cards, Live/In flight pills, pharmacy card gets whats-new-glow); value-row meta lines ("Identity core — live" etc.) onto tenet cards.
- CUT: none (Problem rows stay — founder-owned copy).
Deltas:
1. Hero secondary CTA retargets: "See the platform" → "See what's live" → `/security#posture`.
2. How-it-works retitle: "Three rails, one loop" (decision #4); steps copy from CONTENT.md (CNIC/QR check-in → document & prescribe → labs publish).
3. Modules bento: swap to `hover-feature-cards` grammar — six cards (Identity & Authorization / FHIR-aligned Clinical Core / Patient Longitudinal Record / Clinician Workflow / Labs Vertical = Live; Pharmacy Rail = In flight with `whats-new-glow`), description reveals on hover, status pill per card. Lead: "Six of thirteen phases closed… not claimed until they ship."
4. Closing CTA routes to `/request-demo` (label per decision #2); secondary text link "Or write to the founders" → `/contact`.
Motion: per DS §5 — boot, hero masks, platform pin (only pin), marquee velocity, magnetic closing CTA.

### 3.2 `/security` — BUILD (the diligence page)
1. **Hero** (720 narrow, no aurora; bg `--s0` + faint spotlight wash): H1 mask-reveal "Consent is enforced in the database, not an app *setting*." Lead: "Names, roles and read-paths are database rules. No checkbox UI can weaken what the database refuses." Breadcrumb optional.
2. **Consent model rows** — three split rows (5/7, gap 56, alternating): "The patient grants access" + A3 scopes pane; "Denial always wins" + A3 ledger pane (2 DENY rows); "Every read is audited" + A7. Copy sticky left per row.
3. **Consent playground** (relocated from home) — "Try refusing." + rswitch board + live chain + "interactive · no data leaves this page".
4. **Refusal walkthrough** — the one new pinned moment (P1): ~250vh scrub — request arrives → gate closes → deny ink writes the ledger line. Reduced motion: stacked static beats.
5. **Posture stats** (`#posture` anchor) — 4-col mono strip with hairlines: 748 · 40 · 26 · PHI encrypted at rest; sliding-number; provenance suffix once per band: "measured against the repository" (covers all four). Home stays clean — decision #3 settled.
6. **Unshipped list** — mono-label "Not shipped" + dashed In-flight pills: scheduling · billing · messaging · analytics · patient app.
7. **Close** — magnetic acid "Ask us anything" → `/request-demo`; mono line "Your patient data never touches this page."
Motion: border-trail on the chain card only; one seam flash in the walkthrough; ≤1 canvas.

### 3.3 `/about` — BUILD
1. **Hero** (720 editorial): H1 "An engineer and a physician, building the record that *follows* the patient." Lead from CONTENT.md ("We know each other because we grew up together…").
2. **Problem rows** — prow grammar 01/02/03: shopping bags / every visit starts from zero / lab results never reach the record.
3. **Founders** — 2-col hairline grid: 64px initials tiles (MM / AAA) — no photographs; name `.d3`, role mono, one line each (exact names/roles from CONTENT.md).
4. **Build philosophy** — three belief rows (mono idx + display line), border-trail hover; `gradient-underline-button` "See the security posture" → `/security`.
5. **Close** — "Pakistan first. MENA next." + magnetic acid "Request a demo"; link "write to us" → `/contact`.
Motion: text-effect on hero statement; read-more-swap on bios; no ambient.

### 3.4 `/contact` — BUILD
1. **Hero** (720): "Tell us what you run." + "We'll show you what Wumi changes on day one."
2. **Split 5/7** — left: form = dropdown #06 persona (I run a clinic / a lab / a pharmacy / patient — early access) + focus-input fields (name, organization, email, message) + acid "Send request" (state machine idle→processing→done). Right sticky: "What happens next" 01/02/03 — **"reply within two working days, a human reads it"** (sole appearance) / a 20-minute call / a scoped pilot proposal.
3. No phone/address rendered. hello@wumihealth.com is a verified address and appears only as the reply-identity note ("replies come from hello@wumihealth.com") and the footer contact — it is a fallback identity, not a second conversion path.
Exit: submit → toast "request drafted" → mailto compose fallback until a backend lands.

### 3.5 `/request-demo` — BUILD
1. **Hero** (720): "20 minutes." + "Your clinic's day, walked through Wumi."
2. **You'll see** — 1040 window with expanding-icon-tabs (Encounter / Timeline / Lab inbox): A4 / A5 / A8. min-h 420.
3. **You won't see** — muted dashed pills: billing · messaging · analytics — those are next.
4. **Form** — 420 focus-input set (name / clinic / email) + magnetic acid "Request a demo" submit (state machine).
5. **Buyer questions, answered in place** — mono line under the form: "Pricing is set per clinic at onboarding — no list prices." and migration row: "We onboard from your existing paper records, shelf by shelf." (from FAQ #4; no pricing, no roadmap dates.)
Exit: form submit.

### 3.6 `/404` — BUILD
Full-viewport centered: mono-label "404 · record not found"; huge mono "404" outline-stroked clamp(120–280px); "This page isn't in the record."; gradient-underline "Back to the record" → `/`. Nav CTA remains the demo exit. One mask reveal, no ambient.

---

## 4 · Cross-page consistency
- Repeat verbatim everywhere: nav, footer, closing-CTA pattern (d2 + acid primary), status pills, window grammar + caption, provenance suffix wherever a count appears.
- Once only site-wide: the two-working-days promise (/contact); the stats quartet (/security); the boot screen (/); text-loop word (one per page).
- Founder-set adoption rule: a founder component ships on a real page only after porting out of its iframe into themed DOM (iframes are showcase-only).

## 5 · Build order
1. `_template.html` (done alongside this spec) → 2. `/security` (playground relocation + posture band; refusal walkthrough = static beats first, scrub later) → 3. `/request-demo` (tabs reuse A4 + A4-History pane for Timeline; A8 lab-inbox build; A5 timeline deferred) + form → 4. `/contact` (native styled select for persona — #06 port only if the native select can't hit the bar) + form → 5. `/about` (rows + founders + philosophy) → 6. `/404` → 7. OG images (A2) → 8. founder-component ports (#29 inputs first, then #06/#10) as pages demand.
Motion caps: boot ≤1.1s session-gated; platform pin + refusal walkthrough render as stacked static beats ≤767px (no scrub on mobile).
