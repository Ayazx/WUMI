# Quality Assurance and AI Safety Constitution

Doc ID: WUMI-CON-006 · Version: 2.0 (Consolidated) · Status: **In Force** (AI Implementation: **`[DESIGN ONLY — C1..C5 BLOCKED]`**; Usability Sessions: **`[ZERO SESSIONS RUN]`**)  
Supersedes: `constitution/09-QUALITY-ASSURANCE/QUALITY-CONSTITUTION.md`, `TESTING-STRATEGY.md`, `USABILITY-VALIDATION-PROTOCOL.md`, `06-ARTIFICIAL-INTELLIGENCE/AI-CONSTITUTION.md`, `AI-SECURITY.md`

---

## 1. The 7-Layer Test Pyramid & Ownership

> **The Rule That Decides Whether a Test Is Real (`R-12`):**  
> **Deleting the rule must make the test fail.** Every refusal path (`P0001`) must have a negative assertion, not only the happy path.

| Layer | Tool / Harness | Owns & Proves | Blocking CI Gate |
|---|---|---|---|
| **1. Schema, Authz & Rules** | `pgTAP` (`npx supabase test db`) | RLS, `DB-11` authz-first, state machines, money/paisa math, `audit_trigger_gate`, `tenant_rpc_gate`, `read_limits_coverage` | Yes |
| **2. Domain & Unit** | `flutter test`, `node --test` | Widget logic, formatting, `ColumnCipher`, `OutboxDatabase` rebase, token contrast (`wcag_audit.py`) | Yes |
| **3. Surface E2E** | Playwright (`apps/hospital-web`) | Real browser completes workflows per role on `next build && next start` (including `/lab`, `/pharmacy`, `/billing`, `/rails`, `/outbox`) | Yes (`WUMI_SCHEMA_REPO_TOKEN`) |
| **4. RPC Contract & Codegen** | `rpc.generated.ts` / `rpc_contracts.g.dart` diff + shape tests | Two consumers agree on RPC args, `VOLATILE` vs `STABLE`, and `P0001` vocabulary | Yes |
| **5. Accessibility** | `@axe-core/playwright` + `wcag_audit.py` | WCAG 2.2 AA contrast, labels, `role="alert"`, keyboard nav, RTL logical CSS | Yes |
| **6. Performance & Load** | `Server-Timing` + 100k-row synthetic staging DB | Clinical read `<150ms` p95, write `<300ms` p95, zero `perm_catalog` 429s | Perf gate |
| **7. Recovery & Replay** | `rehearse_restore.sh` + unmocked 2-device Supabase E2E + HL7 `validator_cli.jar` | Hosted PITR + Vault key decrypt (`G-05`), `G-27` outbox conflict/cold-start, `P-12` replay, `FHIR-03` R4 validation | Release gate |

---

## 2. Acceptance Gates & Release Blockers

### 2.1 The 5-Part Merge Gate
A change ships ONLY if all five hold:
1. **Rule-level:** The rule it implements has a test that fails without it.
2. **Data-level:** `npx supabase db reset && npx supabase test db` is green.
3. **Surface-level:** The affected screen was exercised against the real local stack (Playwright or emulator).
4. **Failure-level:** The refusal path (`?err=` / banner) was exercised and verified.
5. **Evidence-level:** The PR states exact commands run and observed outputs (no unverified test counts).

### 2.2 Non-Negotiable Release Blockers
- Any wrong-patient association (`H-01`).
- Any unlogged mutation to a clinical or financial fact (`R-02`/`R-03`).
- Any AI suggestion rendered as a confirmed clinical fact (`CS-05`).
- Any medication or allergy check bypassed without a recorded actor, timestamp, and reason (`CS-01`/`G-82`).
- Any PHI table without RLS (`R-01`) or any PHI logged in stdout/telemetry (`G-31`).

### 2.3 Defect Report Minimum
A defect report without **route/RPC, exact input, observed output, expected output, and audit-row status** is a rumour, not a defect.

---

## 3. Clinical Usability Validation Protocol

**Honest Status:** **Zero usability sessions have been run.** No Wumi deck, website, or sales material may claim "clinician-tested", "receptionist-friendly", or "hospital-ready" until recorded sessions pass below.

- **Ground Rules:** Real tasks, zero coaching or facilitator mouse-driving, synthetic patients only (no real PHI), run in both **English and Urdu (RTL)** (`G-24`).
- **Minimum Viable Cohort:** 2 Receptionists, 2 Doctors, 1 Nurse, 1 Lab Tech, 1 Pharmacist, 1 Facility Admin.
- **Core Task Scripts:** Reception (`R1`–`R5`: CNIC walk-in, no-CNIC unverified, cross-facility duplicate detection, slot booking, arrival/queue), Clinician (`C1`–`C5`: worklist, note + sign, lab order, Rx, last 3 results), Nurse (`N1`: vitals), Lab (`L1`–`L3`: claim, abnormal result, sign/release), Pharmacy (`P1`–`P2`: dispense, explain blocked Rx), Admin (`A1`–`A2`: staff role, day's money reconciliation).
- **Measurements:** Completion status, time-on-task, error count, facilitator interventions, screens touched, confidence (1–5), verbatim quotes, and keyboard-only accessibility pass.
- **Proposed Pass Criteria:** `R1`/`R5` 90% completion `<= 90s` (0 interventions); `C1`/`C2` 100% `<= 3 min`; `L1`/`L3` 100% no mis-claim; `P1` 100%; `A2` 100% exact financial match.

---

## 4. AI Safety Constitution

> **The One Law:**  
> **AI drafts. A named clinician signs.**  
> No model output enters a clinical record without an identified human clinician's explicit approval, and the record must preserve provenance showing what was drafted, by which model, from which inputs.

### 4.1 Terminology Clarification (`P-10` vs `A-02` / `C4` / `G-69`)
- **`P-10`** in Privacy/AI governance refers to the **PHI de-identification rule** (`G-74`/`G-47`).
- The **AI Prompt Registry** is **`A-02` / `C4` / `G-69`** (`ai.prompt_registry` / `ai_prompt_definitions`). No inline prompt strings are permitted in product code.

### 4.2 Gateway-Only Architecture (`A-01`..`A-07`)
Direct provider SDK calls from UI or application routes are forbidden. Every AI call MUST traverse `POST /ai/v1/tasks/{task}`:
- **A-01 (Permission-First Context):** Resolve caller facility and permissions **before** building context; never send records the caller cannot read.
- **A-02 (Versioned Prompt Registry):** Load only `status = 'active'` / `'published'` prompts with passing `EVALUATION-FRAMEWORK` baselines.
- **A-03 (Strict Schema Validation):** Validate output against `output_schema_id`; schema failure fails the task.
- **A-04 (Normalized Errors):** Normalize provider errors to `{code, retryable, detail}`.
- **A-05 (Metering & Budgets):** Enforce per-facility token/cost budgets (`ai.facility_budgets`) and meter latency/cost.
- **A-06 (Immutable AI Audit):** Log `(actor_uid, facility_id, task, model, prompt_id, prompt_version, input_hash, output_hash, latency_ms, cost_micro_usd, approval_state)` in `ai.audit_log`.
- **A-07 / `AG-01` (Provider DPA Gate):** Clinical tasks route ONLY to `public.processors` with `phi_permitted = true`, signed DPA (`C1`), and matching `CountryAdapter.dataResidencyPolicy.storageRegion`. Non-clinical tasks (`summarize_guideline`, `research_query`) scrub all PII/PHI before egress.

### 4.3 Draft-Until-Signed State Machine & Clinical AI Rules
- **State Machine (`C5` / `G-72`):** `draft -> edited -> approved -> signed`. Only `signed` content is a clinical fact. Discarded drafts leave an audit row.
- **UI Distinction:** Drafts MUST render with a distinct watermark/surface and sentence-level model-vs-clinician diff (`SC-09`).
- **Clinical Text Rules:** Never invent vitals, findings, diagnoses, or medications; preserve negations (`"no chest pain"`) and uncertainty (`"possible"`); extracted medications/doses remain `suggested_orders[]` requiring explicit clinician confirmation into `api_create_medication_request` (which still executes DDI/allergy hard-stops).
- **AI Scribe Consent (`SC-01`..`SC-02`):** Audio capture is blocked without active `scribe_audio` consent; if audio storage consent is false, shred audio buffer post-ASR and audit the discard.
- **Research Engine (`RE-01`..`RE-08` & `G-47` Option B):** Literature RAG enforces 100% citation resolution (unresolvable claims stripped) and preserves dissenting studies. Real-world cohort research is **blocked** until `G-47` Option B (materialized, per-dataset salted HMAC snapshots resolved via `patient_root()`, zero `*_cipher` columns, `age_band`/month truncation, `consents` opt-in/opt-out, signed DPA + named reviewer).

### 4.4 OWASP LLM Security Controls (`AIS-01`..`AIS-08`)
- **AIS-01 (LLM01/LLM08):** Tool lists are explicit and empty by default; read/summarization tasks have zero write tools.
- **AIS-02 (LLM02):** Model output is rendered strictly as plain text (never `dangerouslySetInnerHTML`, never executed or used to build queries).
- **AIS-03 (LLM06):** Context is permission-filtered in PostgreSQL before leaving the DB.
- **AIS-04 (LLM06):** Output is scanned for cross-patient identifiers not present in the input; a hit fails the task.
- **AIS-05 (LLM04):** Token, cost, and rate limits are enforced per facility.
- **AIS-06 (LLM05):** Provider egress is allow-listed; unknown hosts fail closed.
- **AIS-07:** Prompt-injection probes are mandatory in every task's evaluation suite.
- **AIS-08:** Model outputs are never logged in full; log hashes + audit row only.

### 4.5 Release Blockers (`C1`..`C5` — Currently `BLOCKED`)
No clinical AI feature may ship until: **(C1)** signed PHI-permitted DPA (`AG-02`), **(C2)** Urdu+English held-out evaluation dataset & passing harness (`EVALUATION-FRAMEWORK`), **(C3)** named clinical reviewer, **(C4)** `ai.prompt_registry` + gateway live, and **(C5)** `draft -> signed` UI verified (`G-72`).
