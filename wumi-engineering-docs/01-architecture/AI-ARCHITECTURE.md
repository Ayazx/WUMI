# Clinical AI & Research Engine Architecture

> **Document Status:** Canonical Architecture Specification (2026-11-29)  
> **Scope:** Unified AI Gateway (11-step pipeline), Prompt Registry (`A-02` / `C4` / `G-69`), AI Scribe (`draft -> edited -> approved -> signed`), Evaluation Framework, and dual-track Research Engine (Literature RAG + `G-47` Option B de-identified cohort snapshots).  
> **Honesty & Verification Boundary:** The external AI execution stack (`AI-GATEWAY.md`, `AI-SCRIBE.md`, `RESEARCH-ENGINE.md`, `MODEL-GOVERNANCE.md`, `EVALUATION-FRAMEWORK.md`) is **unbuilt / design-only** (`C1`–`C5` blocked, `G-69`–`G-74` open). Only the local-only Prompt Registry DB foundation (`20261125000197_ai_prompt_registry.sql`, 12/12 pgTAP) and TypeScript helper (`src/lib/ai-prompt-registry.mjs`, 29/29 unit) exist. Zero external AI calls are active, zero PHI-permitted DPAs (`AG-02`/`C1`) are signed, and de-identification (`G-47`) does not exist yet.

---

## 1. Terminology Disambiguation (`P-10`)

To eliminate cross-document drift, Wumi distinguishes three meanings of `P-10`:
1. **Privacy Rule `P-10` (`CLINICAL-AI.md`, `RESEARCH-ENGINE.md`, `PRIVACY.md`):** The hard rule that **no clinical data leaves the tenant** without `G-47` de-identification (`G-74`).
2. **Product Cycle `P-10` (`SESSION_STATE.md` 2026-11-25):** The local-only **AI Prompt Registry DB foundation** (`20261125000197_ai_prompt_registry.sql`), which implements the persistence layer for `A-02` / `C4` / `G-69` / `G-13`.
3. **Roadmap Item `P-10` (`HOW-TO-SEE.md`):** Scheduling & Inbox Recovery (unrelated to AI).

---

## 2. Prompt Registry (`A-02` / `C4` / `G-69`)

Inline prompts in application code are **strictly forbidden**. Every AI task resolves its system prompt, output schema, and evaluation threshold from the database-backed Prompt Registry.

### 2.1 Schema & Lifecycle
- **Local Foundation (`20261125000197_ai_prompt_registry.sql`):** `ai_prompt_definitions` (deterministic key + version, `draft` / `published` / `retired`, RLS), `ai_prompt_versions` (immutable history), and `ai_executions` (optional/estimated usage, audited). Permissions `ai.manage_prompts` and `ai.record_execution` are granted to authorized provider roles.
- **Target Gateway Contract (`ai.prompt_registry`):**
  ```sql
  CREATE TABLE ai.prompt_registry (
    prompt_id        text NOT NULL,
    version          text NOT NULL, -- semver
    task             text NOT NULL,
    system_template  text NOT NULL,
    output_schema_id text NOT NULL,
    eval_dataset_id  text NOT NULL,
    min_eval_score   numeric NOT NULL,
    approved_by      uuid NOT NULL,
    status           text NOT NULL CHECK (status IN ('draft', 'active', 'deprecated')),
    PRIMARY KEY (prompt_id, version)
  );
  ```
- **Invariants:**
  1. Published/active prompt versions are immutable (`publish-immutability` proven in `ai_prompt_registry_test.sql`).
  2. The AI Gateway loads **only** `status = 'active'` (or `'published'`) prompts that meet `min_eval_score` against `eval_dataset_id` in `EVALUATION-FRAMEWORK.md`.

---

## 3. Unified AI Gateway (`POST /ai/v1/tasks/{task}` — 11-Step Pipeline)

All AI invocations flow through a single, audited gateway enforcing caller-scoped authorization, pre-call redaction, processor DPA gating, schema validation, and cost metering.

| Step | Stage | Mechanism & Invariants |
|---|---|---|
| **1** | **Authenticate Session** | Verify caller JWT and resolve `(actor_uid, facility_id, role)` via `api_get_my_facilities()`. |
| **2** | **Authorize Task** | Check `authz.has_permission` for the requested `{task}` (`A-01`). Fail closed with `P0001: not_authorized`. |
| **3** | **Build Scoped Context** | Fetch clinical context **exclusively** via caller-permitted read RPCs (`A-01`)—never via service-role bypass. |
| **3b** | **Pre-Call PII/PHI & DPA Gate (`AG-01`/`AG-02`)** | **Non-clinical tasks** (`summarize_guideline`, `research_query`): run deterministic PII/PHI scrubber (strip names, CNIC/national IDs, DOB, phone, `app_id`, `card_token`) before leaving the trust boundary.<br>**Clinical tasks** (`summarize_record`, `draft_note`, `suggest_codes`, `translate_patient_instructions`): route *only* to providers in `public.processors` with `phi_permitted = true`, signed DPA (`C1`), and matching `CountryAdapter.dataResidencyPolicy.storageRegion`. Fallback to non-PHI providers is **forbidden (`AG-01`)**. |
| **4** | **Resolve Prompt** | Load `(prompt_id, version)` from Prompt Registry (`status = 'active'`). |
| **5** | **Select Model** | Resolve model endpoint from task policy (latency, capability, residency). |
| **6** | **Execute Provider Call** | Invoke model adapter with strict timeout and circuit breaker. |
| **7** | **Validate Output Schema** | Validate JSON response against `output_schema_id` (`A-03`); reject malformed outputs. |
| **8** | **Sanitize Output** | Strip HTML, scripts, and tool-injection payloads (`AIS-*`). |
| **9** | **Meter & Enforce Budget** | Check and decrement per-facility token/cost budget (`ai.facility_budgets`, `A-05`). |
| **10** | **Write Immutable Audit** | Insert `ai.audit_log` row: `(actor_uid, facility_id, task, model, prompt_id, prompt_version, input_hash, output_hash, latency_ms, cost_micro_usd, approval_state)` (`A-06`). |
| **11** | **Return Draft** | Return `approval_state = 'draft'` for **all** clinical tasks. No clinical AI output is ever auto-committed. |

---

## 4. AI Scribe (`SC-01`–`SC-10`, `C1`–`C5`, `G-72`)

### 4.1 Consent Gate (`SC-01` / `SC-02`)
- Audio recording is **blocked** unless `public.consents` holds an active `scribe_audio` grant for `(patient_id, facility_id)`.
- If audio storage consent is `false`, the raw audio buffer is shredded immediately post-ASR transcription and the discard event is recorded in `authz.audit_log`.

### 4.2 Authoring State Machine (`draft -> edited -> approved -> signed`)
```
[Audio + Scribe Consent] ──▶ draft_note (SOAP JSON + [unclear mm:ss] + suggested_orders[])
                                 │
                                 ▼  (Clinician edits; sentence-level diff SC-09)
                               edited
                                 │
                                 ▼  (Clinician explicitly approves)
                              approved
                                 │
                                 ▼  (Clinician signs encounter; aal2 if required)
                               signed (Immutable; never auto-written SC-03)
```
- **Clinical Safety Invariants:**
  - **Uncertainty & Negation (`SC-05`, `SC-06`):** `draft_note` must preserve clinical negations ("denies chest pain") and mark unintelligible audio segments with `[unclear mm:ss]`.
  - **Provenance (`SC-08`, `SC-09`):** Drafts carry model + audio provenance, and the workstation UI renders a sentence-level model-vs-clinician diff.
  - **Medication Guard (`SC-07`):** Extracted medications and doses remain `suggested_orders[]` on the draft; the clinician must explicitly confirm each order into `api_create_medication_request`, which executes full DDI and contraindication hard-stops (`G-82`).
  - **Zero Auto-Write (`SC-03`):** AI Scribe **never** writes directly to signed `encounters`.

---

## 5. Evaluation Framework (`EVALUATION-FRAMEWORK.md`)

No prompt or model may transition to `status = 'active'` without passing automated and clinician-reviewed evaluation baselines:
- **Bilingual Coverage:** Requires curated Urdu + English clinical evaluation datasets (currently unbuilt; blocking `C4`).
- **Safety Metrics:** Measures negation preservation (`SC-05`), `[unclear]` calibration (`SC-06`), JSON schema adherence (`A-03`), citation accuracy (`RE-02`), and zero hallucinated medication orders (`SC-07`).
- **Governance Gate:** `approved_by` requires sign-off from a named Clinical Safety Officer (`G-68`) / clinical reviewer (`G-69`–`G-74`).

---

## 6. Research Engine (`RESEARCH-ENGINE.md` + `G-47` Option B)

### 6.1 Track A: Literature RAG (`RE-01`–`RE-08`)
- **Source Tiers:**
  - **Tier 1:** PubMed, WHO, Cochrane.
  - **Tier 2:** Europe PMC, ClinicalTrials.gov.
  - **Tier 3:** Preprints (must be explicitly labeled as non-peer-reviewed).
- **Pipeline:** `MeSH expansion -> multi-source search -> DOI/PMID deduplication -> evidence table -> synthesis`.
- **Integrity Invariants:**
  - **100% Citation Resolution (`RE-02`):** Every clinical claim must resolve to a retrieved PMID/DOI; unresolvable claims are stripped before output.
  - **Dissent Preservation (`RE-04`):** Conflicting or dissenting studies must be surfaced alongside consensus findings.

### 6.2 Track B: Consented De-Identified Cohort Queries (Gated on `G-47` Option B)
> **Strict Compliance Gate:** Real-world cohort queries are **blocked** until `G-47` Option B, `G-42` retention, `G-50` legal hold, signed processor DPAs (`G-46`), and a named clinical/research reviewer (`G-47` §6) are in place. Never describe this output as "cryptographically anonymized" or "anonymous."

- **Materialized Frozen Snapshots:**
  - `research_datasets (id, version, salt_secret_ref, created_by, approved_by, created_at)`
  - `research_observations (dataset_id, pseudonym, age_band, sex, code_system, code_code, value_quantity, value_unit, effective_month, interpretation)`
- **Six Hard Invariants:**
  1. **Root Resolution First:** Resolve `public.patient_root(patient_id)` (`ADR-0012`) *prior* to HMAC pseudonymization so merged patients are never double-counted.
  2. **Per-Dataset Salted Pseudonym:** Compute HMAC pseudonym using a dataset-specific `salt_secret_ref` (unjoinable across datasets and strictly distinct from `cnic_blind_index`).
  3. **Zero Narrative Cipher Columns:** `research_observations` contains **no** `*_cipher` free-text columns (enforced by a `hasnt_column` pgTAP gate).
  4. **Consent Predicate:** Filter by explicit `consents` research opt-in/opt-out and `G-50` legal-hold / `G-44` erasure status.
  5. **Coarsened Quasi-Identifiers:** Store `age_band` and month-truncated `effective_month` from day one.
  6. **Governance Sign-Off:** Dataset generation requires dual approval (`created_by`, `approved_by`) and regional HDAB/IRB permit alignment where applicable.
