# WUMI HEALTH — CONTENT PLAN v1 (CIOS content room)

Room: SEO/Content-Strategist + Copywriter (dual-audience) + adversarial pass. Canon: the built pages in `Final-Prototype/`. Copy pool: `docs/CONTENT.md`. Voice: declarative, concrete, ≤3 clauses, mechanisms over outcomes. Every page speaks to **both audiences** — clinics (workflow, compliance, onboarding) and patients (ownership, privacy, access) — marked per section. Nothing repeated across pages: each sentence has exactly one home.

**Legend:** [keep] = current copy stays · **bold** = replace with this · apply = edit listed.

---

## 1 · SEO spec (titles, metas, schema)

| Page | `<title>` | Meta description |
|---|---|---|
| `/` | Wumi Health — Clinic OS on a Patient-Held Record | Clinic management software for Pakistan on one patient-held, CNIC-anchored record. Consent enforced in the database. Request a demo. |
| `/security` | Consent & Record Security — Wumi Health | Consent enforced in the database: row-level security on 40 tables, 26 audit tables, PHI encrypted at rest. Numbers measured against the repository. |
| `/about` | About — Wumi Health, Built in Pakistan | Wumi Health is built in Pakistan by an engineer and a physician — building the patient-held medical record the current system loses. |
| `/contact` | Contact — Wumi Health | Run a clinic, lab or pharmacy in Pakistan? Tell us what you run. A human reads it and replies within two working days. |
| `/request-demo` | Request a Demo — Wumi Health | A 20-minute walkthrough of a clinic day on Wumi: patient timeline, encounter workspace, lab inbox. |

Schema (JSON-LD): `Organization` + `SoftwareApplication` (HealthApplication, no offers — no pricing exists) on `/`; `FAQPage` on `/` (the six rendered Q&As, answer text must match DOM exactly); `WebPage` on `/security`; `Person` ×2 on `/about`; `ContactPage` (contactPoint: hello@wumihealth.com only) on `/contact`. No `BreadcrumbList` anywhere until a visible breadcrumb trail ships. OG images: og-{home,security,request-demo,contact,about,404}.png exist in `public/` — `/` meta currently points at a nonexistent `/og.png` (fix before ship); add an OG row per page in each head.

Keyword map (Pakistan-first, long-tail — must survive a declarative sentence): `/` clinic management software Pakistan (+ patient-held medical record Pakistan, EMR for clinics in Pakistan); `/security` patient data consent Pakistan (+ row-level security healthcare, medical record audit trail); `/about` health records system Pakistan (+ Pakistani health-tech startup, physician-led medical software); `/contact` brand + clinic software inquiry Pakistan; `/request-demo` clinic software demo Pakistan. H1s stay human — keywords ride titles/metas/H2s.

---

## 2 · Per-page copy (final)

### `/` — Home
1. **Hero** — Both · **H1 line 2: "Every read is a consent event."** (was "Denial always wins." — that rule's one home becomes /security). Lead: **"Wumi is a clinic operating system built on a patient-held, CNIC-anchored record. Every entry is written to a ledger no one can edit."** CTAs + status meta [keep]. CTA label: **"Request a demo"** site-wide (critique: "access" is what patients grant, not what clinics request — resolves DS §7.2).
2. Marquee — Both [keep].
3. **Problem "The record was never yours."** — Both · Row 01 body: **"Records live in files the clinic keeps. The patient leaves with nothing — no version of the truth to reconcile against."** (the travel story's one home is /about) · Rows 02–03 [keep].
4. **Platform "Three rails, one loop."** — Both [keep].
5. **Product "Real software, not promises."** — Surface 0 [keep, Clinician] · Surface 1 body: **"Every read and write appends to the ledger."** (hash-chain sentence's one home is /security; break-glass stays only in the spec row + FAQ) · Surface 2 [keep, Patient].
6. **Audience split "For your clinic. For your patients."** — Both (BUILT). Two-column benefit panel after the platform pin: clinic column (EHR-grade clinical core / labs on rails / access that can't leak / fewer moving parts) + patient column (own your record / one source of truth / you decide who sees what / history in your pocket). Next-strip: scheduling · billing & coding · revenue-cycle tooling · AI-assisted workflows · messaging · analytics · patient app. Founder-directed benefit framing (v1.1).
7. **Thesis tenets** — Both · Tenet 02 body: **"Access is granted scope by scope and revocable at any time."** · **[delete the pull-quote block]** — the ownership claim would appear 4× in one section (H2 + tenet 01 + quote + FAQ2); tenets close the section.
8. **Bento "What's live today."** — Both · Lead: **"The clinic operating system today — six of thirteen phases closed. Each card below is a rail, labeled live or in flight."** · Cards [keep].
9. **FAQ "What clinics ask."** — Both · Q3: **"The read fails closed and the refusal is written to the ledger. Break-glass exists for emergencies — logged and reviewed."** · Q4: **"We read your existing paper records in during onboarding. Ask us about yours."** · Q6: **"Pricing is per clinic — the demo call scopes yours."** · Q1/Q2/Q5 [keep].
10. **Closing "Run one clinic on Wumi."** — Both · **[delete the lead]** — H1 + CTA + email row is the deliverable.

### `/security` — Security
All [keep] — this page solely owns: "Denial always wins", "No fallback, no override, no silent default-open", the hash-chain sentence, "denial is a first-class state", the stats quartet, and the site's one What's-next block: **"What's next: scheduling · billing · messaging · analytics · patient app. Not shipped — nothing on this page promises dates."**

### `/about` — About
1. **Hero lead**: **"We know each other because we grew up together. We built Wumi because the system we grew up around still loses people's histories."** (so row 01 doesn't repeat it) · H1 [keep].
2. Problem rows — Both [keep, the one home for the human stories].
3. Founders [keep].
4. Philosophy rows — Row 01 [keep] · Row 02: **"Build the refusal first — every feature is written around it."** ("denial is a first-class state" one home = /security playground) · Row 03: **"Nothing is claimed until it ships. Two labels: live, and in flight."** (this phrase's one home).
5. Close — "Pakistan first. MENA next." [keep] · secondary link: read-more-swap **"Or write to us"** (the human-reads promise is /contact's, claimed once).

### `/contact` — Contact
Hero [keep] · persona dropdown [keep — relabel last option: **"I'm a patient — ask about the record."** (the patient app is unshipped; "early access" promised it)] · What happens next: 01 [keep, sole owner] · 02: **"A call with a founder — on your schedule."** ("20 minutes / walked through" is /request-demo's) · 03: **"A scoped pilot proposal. One clinic, one waiting room."** ("what changes on day one" stays in the hero) · reply chip [keep].

### `/request-demo` — Request a demo
Hero, demo window, "You won't see", form, mono-notes [keep] — solely owns: the pricing stance, the paper-migration line, "You'll see / You won't see". Add one mono line under the You'll-see window: **"All three surfaces write to the record your patient holds."** (the page's patient-directed line). "Those are next." stays here.

---

## 3 · Repetition kills (one home each — apply on the named page)

| Sentence/idea | One home | Removed from |
|---|---|---|
| "Denial always wins" | /security row 02 | home hero, pull-quote, closing lead, FAQ3 |
| Hash-chain sentence | /security row 03 | home surface B |
| "No fallback, no override…" | /security row 02 | home FAQ3 |
| "denial is a first-class state" | /security playground | home tenet 02 |
| "Nothing is claimed until it ships" | /about philosophy 03 | home bento lead, /security opener, /request-demo tail |
| Stats quartet | /security#posture | home (never built there) + Index.tsx acid block |
| Pricing stance / "shelf by shelf" / "what changes on day one" | /request-demo + /contact hero | home FAQ, /contact 02/03 (the /request-demo meta drops the pricing sentence too) |
| Paper-travel story | /about row 01 | home row 01 |

---

## 4 · Internal-link map
`/` → `/security#posture` ("See what's live") · `/` → `/security` ("Try refusing") · `/` → `/request-demo` · `/` → `/contact` · `/` FAQ2 → `/about` ("why we built it this way") · `/security` → `/request-demo` ("Ask us anything") · `/security` → `/about` ("why security shipped first") · `/about` → `/security#posture` · `/about` → `/contact` ("Or write to us") · `/request-demo` → `/security` ("how the consent gate works").

---

## 5 · Canon sync
Apply every §2 replacement to `docs/CONTENT.md` (it still carries the home stats block, the old hero H1/telemetry, the old closing H2, and the X handle) — single-source rule. Home meta: point `og:image` at `og-home.png`.

## 6 · React (TSX) deltas — when the React pages are ported
- `Index.tsx`: remove the acid stats block; hero per §2.1; FAQ answers per §2.9.
- `About.tsx`: delete "7 of 13 phases open" framing + acid-trio lines duplicating /security rows; keep "The invisible parts ship before the visible ones."
- `Security.tsx` / `RequestDemo.tsx` / `Contact.tsx`: match §2.

## 7 · Open decision (founder)
- **Home H1** — SEO strategist proposed CONTENT.md's product-scope H1 ("Every clinic, lab, and pharmacy writes to one record the patient *owns*.") for keyword coverage; Copywriter + this plan keep your hero ("The patient decides who sees what." / "Every read is a consent event.") and carry SEO in title/meta/H2s. Keep as-is unless you want the keyword-led hero.
