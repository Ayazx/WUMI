

1 — Design brief (single sentence)
Build a calm, confident, modern “enterprise-for-SMB” product site that reads like a premium health-tech OS: clinical trust + fintech credibility + approachable human voice. Use generous whitespace, crisp typography, subtle motion, and a clear path to the waitlist (hero CTA).
2 — Visual &amp; interaction inspirations (what I observed)
Increase — developer-friendly, minimal, lots of whitespace, code examples and simple CTAs (emphasis on clarity + trust). Increase
HealthyTogether — modular patterns, clear solutions grid, tangible product &amp; enterprise positioning. healthytogether.co
UseDrop — modern marketing layout, strong visual product mockups, concise messaging and simple sign-up flows. usedrop.io
I combined those strengths: clarity &amp; trust (Increase), modular product storytelling (HealthyTogether), and powerful hero mockup + conversion design (UseDrop).

3 — Design tokens (single source of truth)
Use CSS variables (or a token system).
Colors (suggested, tuned to Wumi identity — teal primary you prefer):
--color-primary: #2EB597;    /* Teal green — action, trust */
--color-secondary: #0A3B53;  /* Deep navy — headlines, accents */
--color-accent: #FFB13B;     /* Warm accent for micro-CTAs / highlights */
--neutral-900: #0F1720;
--neutral-700: #334155;
--neutral-500: #64748B;
--neutral-300: #CBD5E1;
--neutral-100: #F8FAFC;
--white: #FFFFFF;
Typography (tokens &amp; scale) — pick Inter (variable) as primary; fallbacks: system-ui, -apple-system, "Segoe UI".Sizes (desktop, mobile overrides below):
--font-base: 16px;
--type-family: 'Inter', system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
--h1: 48px / 56px (desktop)  -&gt; weight 700, line-height 1.05
--h2: 34px / 40px -&gt; weight 600
--h3: 24px -&gt; weight 600
--lead / hero-copy: 18px -&gt; weight 400, line-height 1.5
--body: 16px -&gt; weight 400, line-height 1.6
--small: 14px -&gt; for footers, labels
Mobile adjustments: H1 → 32px; H2 → 26px; reduce spacing scale by one step.
Spacing &amp; layout system (8px base):
Spacing scale: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96
Container widths: 1200px max content width; centered; gutters 24px (mobile 16px)
Grid: 12-column / 24px gutter for desktop; responsive collapse on &lt;768px
Border radius: 8px (cards), 12px (modals/hero mockup container)
Shadow (elevations): subtle: 0 6px 18px rgba(12,20,30,0.06)
Breakpoints:
mobile: 0–767px
tablet: 768–1023px
desktop: 1024–1439px
wide: ≥1440px
Iconography: 24px baseline, stroke icons (2px) with rounded corners. Use a single icon family (e.g., Heroicons/Feather).

4 — Component specs (exhaustive essentials)
4.1 Navbar
Layout: left logo, center/left primary nav (Products, Solutions, Developers, Blog), right CTAs (Contact / Sign in / Waitlist).
Behavior: sticky (fades background after scroll), mobile hamburger opens full-screen nav with large touch targets.
Height: 72px desktop, 56px mobile.
Focus: keyboard focus outline: 3px ring using --color-accent 16% alpha.
4.2 Hero (critical)
Structure: left copy column (H1, subcopy/lead, 2 CTAs: Primary = “Join Waitlist”, Secondary = “Watch demo”), right = large product UI mockup inside a soft card with subtle lift &amp; parallax on pointer/scroll.
H1 pattern (formula): [One-line bold promise] + [what it does]. Example H1 and lead below.
Accessibility: Ensure hero CTA is keyboard focusable and visually prominent.
Hero copy (ready-to-use):H1: “The operating system clinics use to run care, claims and payments.”Lead: “Wumi unifies clinical workflows, automates billing, and turns daily operations into predictable revenue — so clinicians spend time with patients, not paperwork.”Primary CTA: “Join the waitlist” — 48px wide-ish pill, filled --color-primary, white text.Secondary CTA: “See product” — outline (1.5px border --color-secondary)
4.3 Buttons
Primary (filled): background --color-primary, border-radius 12px, padding 14px 22px, weight 600. Hover: translateY(-2px) + subtle shadow. Active: translateY(0) + darker shade. Focus: 3px ring --color-accent 18% alpha.
Secondary (outline): border 1.5px --color-secondary, transparent bg, same padding. Hover: --color-secondary background at 6% alpha.
Sizes: small/regular/large (hero uses large).
CSS example:
.btn {
  border-radius: 12px;
  padding: 14px 22px;
  font-weight: 600;
  transition: transform 180ms cubic-bezier(.2,.9,.2,1), box-shadow 180ms;
}
.btn--primary:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(46,181,151,0.12); }
4.4 Forms &amp; Waitlist
Fields: label (12px, weight 600), placeholder lower contrast (neutral-400), input height 48px, border-radius 8px.
Progress &amp; states: success toast + inline validation. Keep form 1 field (email) + optional role (provider, admin). If clinic signup, add company name &amp; phone.
4.5 Cards / Feature blocks
Use 3-column on desktop (icon + heading + 2–3 line copy). Hover lift: translateY(-6px) + shadow. Limit content to one benefit per card. Include micro-CTA inside card only for deep-dive.
4.6 Product mockup / hero image
Use real screenshots inside a 3D-ish card with subtle gradient background and soft shadow. Add tiny micro-animations: onboarding bubble, blinking cursor on search, or small chart pulses. Keep looped animations quiet (&lt;3s) and non-distracting.
4.7 Footer
Two-tier: top — quick links (Products, Pricing, Blog, Docs, Careers), bottom — copyright, social, small legal links. Newsletter inline field with small CTA.

5 — Motion &amp; interactions (concrete rules)
Design motion like a system — short, medium, long:
Micro (hover/press): 120–180ms, ease-out (cubic-bezier(.2,.9,.2,1))
Small (menu open, small reveals): 240ms
Medium (modal, route change): 360–420ms
Parallax/entrance: 600ms–900ms, ease-out
Patterns:
Use transform + opacity (GPU accelerated). Avoid animating layout (width/height) where possible.
Motion hierarchy: hero mockup moves the slowest; buttons/microinteractions move quick.
Reduced motion toggle: respect prefers-reduced-motion.
Example CSS timing tokens:
--motion-fast: 160ms;
--motion-medium: 300ms;
--motion-slow: 600ms;
--easing: cubic-bezier(.2,.9,.2,1);

6 — Accessibility &amp; performance
Contrast: text color on backgrounds must meet WCAG AA (4.5:1 for normal text). Use --neutral-900 on white or white on --color-primary with checked contrast.
Keyboard: all interactive elements reachable by Tab; clear focus state.
Images: use alt text; hero mockup should have simplified alt and an accessible textual description near the CTA for screen readers.
Performance: compress screenshots (WebP), lazy-load below-the-fold images, inline-critical CSS for hero. Aim LCP &lt; 2.5s and TTI minimal.
SEO: semantic HTML, proper H1 per page, structured data on product &amp; organization.

7 — Page-by-page structure + suggested content
HOME (priority)
Sections (order + short content blueprint):
Hero (H1 + subcopy + 2 CTAs + huge product UI mockup) — copy above.
Microcopy for waitlist: “Join the waitlist — early clinics get priority onboarding.”
One-line value pillars (3 inline tiles)
Tile 1: “Save clinicians’ time” — subcopy: “AI scribe + structured notes reduce documentation by up to X%.” 
Wumi Health Concept Synthesis
Tile 2: “Reduce billing leakage” — subcopy: “Claims scrubber and automated coding.” 
Wumi Health Concept Synthesis
Tile 3: “Built for SMB clinics” — subcopy: “Low TCO, quick onboarding, offline-first resilience.” 
Pitch deck Pak and MENA 500K
How it works (3-step flow) — simple icons + short text: “1. Book &amp; intake → 2. Clinic encounter &amp; AI scribe → 3. Billing + payments in one ledger.”
Product screenshots / interactive mockup — horizontal carousel with captions: “Scheduling”, “EMR (Urdu-first)”, “Revenue dashboard”. (Use high-res screenshots.)
Trust &amp; logos — partner clinics, LOIs, press (if any). If not, show early clinic stats / “15 clinics in WEAP” line. 
Pitch deck Pak and MENA 500K
Deep features grid — cards for Clinical OS / Financial OS / Commercial OS (from your docs). Each card: 1-line benefit + 1–2 bullets. 
Wumi Health Concept Synthesis
Use cases / who it’s for — small bullets: Primary care clinics, polyclinics, pharmacies, small hospitals.
Testimonials / LOIs — 1–2 quotes + small attribution.
Footer CTA — short line + join waitlist with email input.
Meta tags (Home):Title: “Wumi Health — Operating System for Modern Healthcare”Description: “Wumi unifies clinical, financial and commercial workflows for SMB clinics. Join the waitlist to reduce admin, accelerate revenue, and restore clinician time.” 
Wumi Health Concept Synthesis

ABOUT
Structure:
Mission statement (short)— use wording from Wumi docs: “The operating system for modern healthcare.” 
Wumi Health Concept Synthesis
Problem / Why now — bullet short form referencing $1T admin waste (one-line, data-backed). 
Pitch deck Pak and MENA 500K
Vision &amp; strategy — summarize 3-layer architecture: Clinical / Financial / Commercial. 
Wumi Health Concept Synthesis
Team — photos + short bios (founders + key hires). Include LinkedIn links.
Investors / Milestones / Timeline — short timeline boxes.
Page meta: Title: “About — Wumi Health | Operating System for Clinics”

CONTACT US
Structure:
Short line: “Talk to our team — pilot / partnership / press.”
Contact form (name, email, org, message, interested-in dropdown: Pilot / Partnership / Press / Job).
Support channels: email, socials, office location (if applicable).
Add simple calendar booking integration for Sales discovery (Calendly link) or “Request demo” CTA.
Privacy note: include link to privacy and data handling.

BLOG (and Resources)
Structure:
Blog landing: hero + list of posts (cards with category, date, read time). Tag filter.
Article template: H1, author, date, hero image (1200×628 OG), TL;DR, headings, related posts, CTA (join waitlist).
SEO: each article should have schema.org Article markup + OG + Twitter card images.
Suggested first posts (titles):
“Why the clinic is the economic unit that will define healthcare’s future”
“How AI scribing restores time to clinicians”
“A founder’s notes: building Wumi’s Clinical OS”Pull facts from your pitch &amp; concept doc for substance.

8 — Tone / microcopy (voice)
Voice: confident, compassionate, data-driven. Use “I” when describing founder stories (you said you prefer I/me). Keep paragraphs short.
Examples:
Primary CTA: “Join the waitlist” (priority + scarcity)
Secondary CTA: “See product”
Micro confirmation: “Thanks — we’ll notify you when slots open.”

9 — Imagery, illustrations &amp; assets
Use real screenshots of the product in local language (Urdu-first EMR) where appropriate.
Use subtle gradients behind mockups (teal → navy) for premium feel.
Photography: clinicians at work, warm light, shallow depth (authentic, not stocky).
Icons: line-style with small fills for active states.

10 — Developer handoff (what to export)
For a smooth dev build handoff produce:
Figma/Sketch file with:
All screens (hero, 3 breakpoints), component library, tokens.
PNG/SVG exports: logo (SVG), icons (SVG), all images in WebP 1x/2x, OG image 1200×630.
Copy deck: final H1/H2/parapgraphs and microcopy as plain text + alt text for images.
Accessibility checklist and performance targets.

11 — Implementation notes (Node.js + AWS Lightsail)
Recommended stack (fast &amp; modern):
Framework: Next.js (React) — best for SEO, fast SSR/SSG, easy image optimization and API routes for waitlist.
Simple alternative: Express + EJS if you prefer minimal server. But Next.js gives better public SEO and developer ergonomics.
Hosting: AWS Lightsail can host a Node server or container; for Next you can deploy a Node app or build static pages and serve via Lightsail or S3+CloudFront. (I can provide exact deployment steps when you want them.)
Data &amp; forms:
Waitlist: simple API route to store in Postgres (RDS / Lightsail DB) or a Google Sheet / Airtable for MVP.
Analytics: Google Analytics + Hotjar for early UX feedback.

12 — Deliverables I just gave you (summary)
Full design token set (colors, type, spacing).
Component rules (nav, hero, buttons, cards, forms).
Motion system with concrete timings.
Full page outlines + ready copy for Home, About, Contact, Blog.
Implementation suggestions (Next.js + Lightsail) and dev handoff list.
All inspired by the three sites you provided. Increase+2healthytogether.co+2
Product &amp; mission text pulled from your Wumi docs.
