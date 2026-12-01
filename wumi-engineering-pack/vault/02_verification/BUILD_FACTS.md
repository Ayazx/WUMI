# BUILD_FACTS.md — Verified Product Truth
**Source:** Wumi-Health-Stack-Briefing.pdf (engineering audit, verified against repository source, as of 16 Jul 2026). This is the ONLY authorized source for build-status claims in any deck.

## What is verifiably true (safe to claim)

### Scale of build (measured directly against repo)
| Fact | Value |
|---|---|
| Dart source files | 321 |
| SQL migrations | 99 |
| Server API functions | 86 |
| Tables with RLS enabled | 40 |
| Access policies | 110 |
| Feature modules | 24 |
| Database security assertions passing | 748 |
| Widget tests at Phase 5 close | 208 |
| Live pgTAP suites | 38 |

### Phases closed: 6 of 13
- **00** Foundations, Secrets & Scaffolding (8 Jun) — Flutter skeleton, design tokens, CI gates, offline outbox
- **01** Identity & Authorization Core (29 Jun) — auth, 9 roles, per-user overrides on RLS, MFA, biometrics
- **02** FHIR Record Core + Identity + Consent + Audit (4 Jul) — CNIC-anchored identity, QR health card, clinical core, consent-in-RLS, immutable audit
- **03** Patient Longitudinal Experience (6 Jul) — timeline, trends, PIN-gated Vault
- **04** Clinician Clinical Loop (10 Jul) — CNIC/QR lookup, encounters, test orders, e-prescribing, uploads
- **05** Labs Vertical (13 Jul) — realtime order inbox, structured results, publish-to-record + notify

### In flight
- **06** Pharmacy Vertical — 1/13 plans done; drug-interaction checker must fail closed; 12 plans remain

### Not built yet (do NOT claim)
Phases 07–12: Scheduling/atomic booking, Facility admin & billing, Hardening/break-glass, Notification center, Clinical messaging, Analytics & AI.

### Security architecture (differentiators)
- Authorization = role defaults + per-user grants/denials; denial always wins; resolver in private `authz` schema not exposed to API
- RLS on every table (40 tables / 110 policies), separate policy per operation
- Immutable append-only audit on 26 tables — actor read server-side from session; TRUNCATE gap found and closed
- 13 free-text PHI columns encrypted at rest with Vault-managed keys; CNIC fingerprint separately keyed from claim-code fingerprint
- Three separated environments; secrets injected via --dart-define, no defaults
- Seven role shells (patient, doctor, nurse, lab, pharmacist, admin, super-admin); MFA checked before role routing

## MUST-CORRECT claims (briefing §8 — fix the slide, not the claim)

1. ~~"AES-GCM-256 application-layer encryption"~~ → **TRUE LINE:** "Free-text PHI encrypted at rest in the database with Vault-managed keys." (pgcrypto pgp_sym_encrypt defaults AES-128; the AES-GCM-256 component exists but is wired to nothing.)
2. ~~"Clinical writes are RPC-only"~~ → **Direction of travel:** true for 3 of 40 tables; 12 clinical tables still allow direct CRUD. Present as hardening trajectory.
3. ~~"Drug names masked pre-claim"~~ → NOT working yet (RLS is row-level, not column-level). Fix scheduled inside Phase 6, no migration exists yet.
4. Teal·Navy·Gold theme renders teal app bar (navy tokens unreferenced) — don't demo as navy.
5. Repo README is still Flutter default stub — fix before any technical DD.

## Blocked integrations (built to seam, awaiting credential — honest framing available)
| Capability | Needs | Phase |
|---|---|---|
| CNIC identity verification | NADRA "Nishan Pakistan" API approval | 2 — seam built |
| SMS OTP | SMS gateway account | 1 — seam built |
| Payments/wallet | RAAST/JazzCash/Easypaisa | 8 |
| Govt insurance claims | State Life/SSP API | 8 |
| AI summaries | LLM/vision API key | 12 |

Identity-verification seam returns "unverified" by design — distinguishes "never checked" from "rejected". Never fabricates verification.

## Known/tracked
- 82-item deferred register, each with target phase, ~half resolved
- Phase 6 review found 2 criticals: pharmacist dispense-fabrication (FIXED, migration 109) + pre-claim drug-name masking (open, see #3 above)

## Deck-safe product narrative (one paragraph)
> Wumi Health is a multi-sided digital health platform for Pakistan — patients, doctors, nurses, labs, pharmacies and admins on one consent-governed record anchored to the patient's CNIC. Six of thirteen build phases are complete: identity and authorization with database-enforced permissions, a FHIR-aligned clinical core with consent built into row-level security, an immutable audit trail across 26 tables, patient longitudinal records, clinician workflows including e-prescribing, and a live labs vertical. The security model — 748 passing database assertions, 110 row-level-security policies across 40 tables — was designed foundation-first, so every subsequent module inherits it. Remaining phases (scheduling, billing, messaging, AI) extend the same core rather than replace it.
