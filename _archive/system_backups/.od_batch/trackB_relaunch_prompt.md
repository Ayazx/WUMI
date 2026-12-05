# Track B relaunch prompt (2026-09-10, ready to fire after open-design MCP reconnect)

Run 1 (63f34270) SUCCEEDED but 0 artifacts — agent wandered looking for docs, asked
instead of building. Prompt below is the sharpened v2: self-contained, explicit
deliverable, no-docs-hunting.

---

Build a single-file B2B marketing site for Wumi Health: a standalone `index.html`
with inline `<style>` and inline `<script>` — no build step, no imports, no external
assets except Google Fonts. Create the file directly in this project; do NOT search
for docs, do NOT ask clarifying questions, just create the artifact named `site.html`
(or `index.html`) in this project root. Start writing the file immediately.

PRODUCT: Wumi Health — Pakistan-origin digital health infrastructure. Clinic OS +
patient-held consent-governed CNIC-anchored records + labs/pharmacy rails. The
patient decides who sees what. Denial always wins.

VERIFIED FACTS (use exactly, no others, never fabricate): 6 of 13 build phases
closed · 748 database security assertions passing · 40 tables under row-level
security · 26 tables with immutable audit · free-text PHI encrypted at rest ·
CNIC-anchored identity with scannable QR health card · labs results publish
straight to the record (Live) · pharmacy fail-closed drug-interaction checker
(In flight) · status vocabulary exactly "Live" / "In flight". Founders: Muhammed
Musa (Founder & CEO, Ph.D. CS, leads all engineering); Ayaz Ahmed Awan, MD
(Co-founder, practicing physician, 12+ publications). Masked CNIC display:
42201-******7-1.

DESIGN SYSTEM — Lagoon Ink dark (mandatory): canvas #09181b, band #0c2124, deep
#061114, surface #0f2429, surface2 #132c31, hairline rgba(245,246,250,.10),
text #f5f6fa, muted #93a9ac, brand-700 #447868, brand-500 #25c77a, acid #c7ff2e
(ONE block on the page only — a stats band), tide #00cec9 (kickers/accents),
alert #e1272e (deny action only). Serif display (Playfair Display via Google
Fonts) + Satoshi or Inter + JetBrains Mono for numerals/nav. Easing outExpo
cubic-bezier(0.22,1,0.36,1), durations 120/180/320/700ms, press scale .98,
radii 10/14/18/pill, CTA targets ≥44px. Responsive 360/768/1440.

SECTIONS (in order): (1) fixed header, serif wordmark "Wumi.", mono nav,
hide-on-scroll-down; (2) hero — serif headline "Healthcare records the patient
owns — infrastructure Pakistan trusts." acid underline on "patient owns", two
CTAs (acid "Request a demo" + ghost "See the platform"); (3) acid stats band —
mono 6/13 · 40 · 748 · 26 with labels; (4) problem — 3 editorial hairline rows:
"Paper dies in folders" / "Denial doesn't exist in legacy HMIS" / "Consent is a
checkbox"; (5) platform — inline SVG: 3 rails (Clinic OS, Consent Ledger, Labs +
Pharmacy) converging through a fail-closed CONSENT GATE box (acid outline) to a
PATIENT RECORD box; (6) consent demo — 4 scope rows (Encounter notes, Lab
chemistry, Imaging, Private notes) with toggles, "Deny all" button (alert
color), status line "N scopes granted · ledger appended" / "all denied —
denial always wins"; wire the JS; (7) thesis — description list (patient-held /
consent-governed / rails-not-features / Pakistan first, MENA next); (8) trust —
masked CNIC 42201-******7-1 card, verified ticks, security numbers, founder
bios; (9) closing — one serif line + single acid CTA; (10) mono footer,
hairline top border.

BANS (hard): no gradient text, no glassmorphism, no glow, no icon-in-box cards,
no uniform 3-card grids, no eyebrow chips except one mono kicker per section,
no "Transform/Revolutionize/Empower", no spring easings, no orbs, no doctor
stock imagery, no fabricated metrics or logos. Scroll reveals: IO adds .in,
transition 700ms outExpo, translateY(24px)→0, unobserve after. Reduced-motion
collapses all transitions.

Deliver exactly one self-contained HTML file.
