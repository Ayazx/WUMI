# WUMI HEALTH — SITE STRUCTURE v2 (CIOS synthesis)

Source: Information-Architect agent, defended in review. Canonical — deviations
need a written reason.

## Site map (final — 5 real pages)

| Route | Status | Job |
|---|---|---|
| `/` | Keep | Prove the product, prove the rigor, one exit |
| `/security` | **ADD** | "The parts you can't see, built first" — diligence page |
| `/about` | Keep | Founder conviction + build philosophy, no padding |
| `/contact` | Keep | One message reaches the founders |
| `/request-demo` | Keep | 20 minutes, your clinic's actual day |
| `/blog`, `/blog/:slug` | **CUT** (restore when post #1 exists) | Empty blog = stalled |
| `/join-waitlist` | **CUT** | Split conversion; absorbed into Contact personas |
| `/see-demo` | **CUT** | Gated demo pre-revenue = friction around nothing |
| `/auth-debug` | **CUT** | Production ship-blocker |
| `/signin` `/signup` `/auth/callback` `/admin/*` | Keep, unlinked | Functional infra, never in nav/footer |

Nav: `Product · Security · About · Contact` + CTA **Request a demo** (4 items).
Footer mirrors nav + "Built in Pakistan" mono line. No social links until
accounts exist. Orphans → NotFound with honest line + link to Contact.

## Home scroll narrative (defended order)

1. **Hero (statement)** — orient in 3 seconds; nothing competes.
2. **Dashboard preview** — kill "is this vaporware?" instantly. Stays slide-2.
3. **How-it-works rail** (moved up) — operators map it onto their Tuesday.
4. **Value rows** (moved down) — the three structural claims a competitor can't fake (investor section).
5. **Acid stats block** — receipts. The one drenched moment.
6. **Modules bento** — honesty as a flex: "not claimed until they ship."
7. **Marquee** — rhythm reset, zero new information.
8. **Closing CTA** — single exit to /request-demo. No waitlist secondary.

Argued: concrete (rail) before abstract (rows) — clinics buy a workflow,
investors buy the moat, the order serves both in sequence.

## Content single-source-of-truth

1. "6 of 13 phases closed" — never "6/13" in prose, never "over half."
2. 748 security assertions passing · 40 tables under RLS · 26 audit tables · free-text PHI encrypted at rest.
3. Consent: "The patient decides who sees what. Denial always wins."
4. Identity: "CNIC-anchored records with a scannable QR health card."
5. Labs: "Results publish straight to the record." Pharmacy: "fail-closed drug-interaction checker" — status always "In flight."
6. "Pakistan first. MENA next." — never "South Asia," no timelines.
7. Founders: exact names/roles/notes as in About.tsx (basic info only per founder).
8. Status vocabulary: exactly two labels — "Live" and "In flight."
9. Contact promise: "reply within two working days, a human reads it" — claimed once, never repeated elsewhere.
10. Forbidden words: "revolutionary," "seamless," "empower," "cutting-edge." Forbidden content: logos, testimonials, metrics, pricing, roadmap dates.

## Kill list

1. `/auth-debug` 2. `/see-demo` flow 3. `/join-waitlist` 4. Blog routes
5. About's duplicated stat quartet (numbers live on Home + /Security)
6. Waitlist secondary CTAs — one exit, always
