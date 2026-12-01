# Wumi Engineering Documentation — Master Index

**Status:** Consolidated Engineering & Operations Handbook (2026-11-29).  
**Scope:** Local development & synthetic demo baseline. **No production deployment is authorized; no real patient/PHI data is used.**

---

## 1. Authority Order

When two documents disagree, resolve conflicts strictly in this order:

1. **Company & Financial Truth:** [`vault/02_verification/VERIFIED_FACTS.md`](file:///Users/mac/Founder-OS/WUMI/vault/02_verification/VERIFIED_FACTS.md) and [`vault/02_verification/FINANCIALS_VERIFIED.md`](file:///Users/mac/Founder-OS/WUMI/vault/02_verification/FINANCIALS_VERIFIED.md) §3 (never fabricate; never resurrect dead numbers).
2. **Engineering Constitution:** [`02-engineering-constitution/`](file:///Users/mac/Founder-OS/WUMI/wumi-engineering-docs/02-engineering-constitution/) (and source `wumi-platform/docs/constitution/`).
3. **Architecture & Decisions:** [`01-architecture/`](file:///Users/mac/Founder-OS/WUMI/wumi-engineering-docs/01-architecture/) and [`ARCHITECTURE-DECISIONS.md`](file:///Users/mac/Founder-OS/WUMI/wumi-engineering-docs/04-engineering-handbook/ARCHITECTURE-DECISIONS.md).
4. **Compliance & Regulations:** [`03-compliance-and-regulations/`](file:///Users/mac/Founder-OS/WUMI/wumi-engineering-docs/03-compliance-and-regulations/).
5. **Engineering Handbook (this folder):** [`04-engineering-handbook/`](file:///Users/mac/Founder-OS/WUMI/wumi-engineering-docs/04-engineering-handbook/).
6. **Living Session Logs:** [`SESSION_STATE.md`](file:///Users/mac/Founder-OS/WUMI/SESSION_STATE.md) and [`LOGS.md`](file:///Users/mac/Founder-OS/WUMI/LOGS.md) (recent sprint state; local-only/uncommitted work is explicitly tagged).

---

## 2. Four-Folder Documentation Map

| Folder | Purpose |
|---|---|
| [`01-architecture/`](file:///Users/mac/Founder-OS/WUMI/wumi-engineering-docs/01-architecture/) | System architecture, offline-first design, platform map, dashboard shell/read models, outbox concurrency, and interoperability specs. |
| [`02-engineering-constitution/`](file:///Users/mac/Founder-OS/WUMI/wumi-engineering-docs/02-engineering-constitution/) | Normative rules (WUMI-ENG-001), database/API/web/reliability standards, design constitution, and quality gates. |
| [`03-compliance-and-regulations/`](file:///Users/mac/Founder-OS/WUMI/wumi-engineering-docs/03-compliance-and-regulations/) | Privacy, security constitution, threat model, clinical safety, processor register, archive/lineage, and regional regulatory mappings (PK/KSA/EU/US). |
| [`04-engineering-handbook/`](file:///Users/mac/Founder-OS/WUMI/wumi-engineering-docs/04-engineering-handbook/) | Practical onboarding, local dev/demo runbook, mobile/web parity matrix, consolidated ADRs, deduplicated backlog, test/CI registry, and launch playbook. |

### Handbook Contents (`04-engineering-handbook/`)

1. [ONBOARDING-AND-STACK.md](file:///Users/mac/Founder-OS/WUMI/wumi-engineering-docs/04-engineering-handbook/ONBOARDING-AND-STACK.md) — Developer setup for Flutter, Next.js workstation, and local Supabase (`:64321`/`:64322`), env vars, and mental model.
2. [LOCAL-DEV-AND-DEMO-RUNBOOK.md](file:///Users/mac/Founder-OS/WUMI/wumi-engineering-docs/04-engineering-handbook/LOCAL-DEV-AND-DEMO-RUNBOOK.md) — Clean `db reset` order, `dev-totp.mjs` 2FA, synthetic test accounts, Playwright demo walkthrough, and `HOW-TO-SEE` per package.
3. [CAPABILITY-MATRIX.md](file:///Users/mac/Founder-OS/WUMI/wumi-engineering-docs/04-engineering-handbook/CAPABILITY-MATRIX.md) — Mobile vs Workstation parity matrix (including Nov 25–26 `[LOCAL-ONLY / UNCOMMITTED]` sprint items).
4. [ARCHITECTURE-DECISIONS.md](file:///Users/mac/Founder-OS/WUMI/wumi-engineering-docs/04-engineering-handbook/ARCHITECTURE-DECISIONS.md) — Consolidated ADR ledger (`ADR-0001..0017`, `P-ADR-001..003`, and proposed `ADR-0018..0020`).
5. [GAP-REGISTER-AND-BACKLOG.md](file:///Users/mac/Founder-OS/WUMI/wumi-engineering-docs/04-engineering-handbook/GAP-REGISTER-AND-BACKLOG.md) — Deduplicated gap & backlog register (`G-01..G-89`, `E-06..E-12`, `P-01..P-12`, `H-01..H-05`) with resolved ID collisions.
6. [TEST-REGISTRY-AND-CI.md](file:///Users/mac/Founder-OS/WUMI/wumi-engineering-docs/04-engineering-handbook/TEST-REGISTRY-AND-CI.md) — All named test suites (pgTAP, Flutter, Playwright, axe, concurrency), exact commands, and CI pipeline spec (`WUMI_SCHEMA_TOKEN`).
7. [PRODUCTION-READINESS-AND-LAUNCH-PLAYBOOK.md](file:///Users/mac/Founder-OS/WUMI/wumi-engineering-docs/04-engineering-handbook/PRODUCTION-READINESS-AND-LAUNCH-PLAYBOOK.md) — Launch blockers, measured p95 baselines, PITR/key-rotation readiness, and deploy checklist.

---

## 3. Repository & Runtime Map

| Repo / Surface | Local Path | Remote / Host | Baseline Commit | Role & Status |
|---|---|---|---|---|
| **Mobile App + Canonical Schema** | `/Users/mac/Founder-OS/WUMI/wumi-health` | `Ayazx/WUMI-V1.01` | `e4ba776` (`1bd7872` at MASTER-008 discovery) | Flutter mobile app (`com.wumihealth.app.dev`) + canonical Supabase migrations & pgTAP tests. Has uncommitted local-only Nov 25–26 migrations (`20261125000195`–`20261126000201`). |
| **Clinic Workstation (Web)** | `/Users/mac/Founder-OS/WUMI/wumi-platform` | `Ayazx/WUMI-Platform` | `e088a27` (`5b3a40d` at MASTER-008 discovery) | Next.js App Router (`apps/hospital-web`) + constitution/architecture docs. Has uncommitted local-only Nov 25–26 sprint changes (`P-01..P-10`). |
| **Public Marketing Site** | `/Users/mac/Founder-OS/WUMI/wumi-health-launchpad` | `Ayazx/wumi-health-launchpad` (`wumihealth.com`, Vercel) | `6ba6982` | **FROZEN / READ-ONLY.** Separate B2B marketing site; not part of product engineering. Do not modify existing pages, nav, or tokens. |
| **HIVE Runtime (Orchestration)** | `/Users/mac/Founder-OS/WUMI/wumi-hive` | Local orchestration | `6b88fb5` | Separate agent orchestration runtime (`wumi-hive-registry` on Postgres `:64330`, `af_ready: false`). **Never mix `:64330` with product DB `:64322`.** |

---

## 4. Non-Negotiable Operational Boundaries

- **Synthetic data only:** Never put real patient PHI or real credentials into local/demo databases.
- **Database separation:** Product Supabase runs on `:64321` (API) / `:64322` (Postgres). HIVE registry runs on `:64330`. `npx supabase db reset` wipes `:64322` only and must never touch `:64330`.
- **No external certification claims:** Structural FHIR export (`fhirVersion: "4.0.1"`) is not external HL7 conformance; `cnic_verification` is `unverified` (NADRA disabled); AI stack has zero live clinical/external integration (`P-06` prohibited).
- **Website freeze:** `wumi-health-launchpad` is read-only.
