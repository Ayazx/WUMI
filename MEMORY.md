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
- **Canonical One-Liner (locked 2026-12-05):** `Wumi Health is developing one connected health system to help healthcare providers and patients remove everyday delays and paperwork with one shared medical record controlled by patient permission.`
- **Positioning Rule:** Frame around **healthcare providers** (doctors, hospitals, labs, pharmacies, clinics) and **patients** — never reduce Wumi to "just clinics" or "only for patients"; Wumi removes friction across healthcare processes on one shared global database so both clinicians and patients benefit.
- Wumi Health — unified global health-record and clinical operating platform + labs/pharmacy rails. Pakistan first, MENA next. Pre-seed.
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
