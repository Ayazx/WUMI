# Mission, Foundation, Engineering Constitution & Governance

Doc ID: WUMI-CON-000 · Version: 2.0 (Consolidated) · Status: **In Force** · Owner: Founder & CEO / CTO Function  
Supersedes: `constitution/00-FOUNDATION/MISSION-AND-PHILOSOPHY.md`, `ENGINEERING-CONSTITUTION.md`, `GOVERNANCE.md`

---

## 1. Mission & Product Philosophy

### 1.1 What Wumi Is
Wumi Health is a clinic operating system paired with a **patient-held, consent-governed, national-ID-anchored longitudinal health record** (CNIC-anchored in Pakistan; country-adapter generalized for MENA, US, and EU), connected to integrated laboratory and pharmacy rails. **One system of record, many surfaces.**

### 1.2 "The Patient Is the Interoperability Layer"
Traditional healthcare software fragments data by facility: Hospital B cannot see Hospital A's notes without bilateral HL7/VPN integrations. Wumi inverts this model:
- **The clinical record is patient-scoped, not facility-scoped; access is facility-scoped.**
- A patient treated across multiple clinics or hospitals accumulates one longitudinal record anchored to their identity.
- What prevents Facility B from reading Facility A's encounters is not database partitioning — it is **explicit, scoped, revocable patient consent** (`consents`, `record_shares`, `vault_grants`) plus active facility membership (`authz.is_active`), evaluated at read time inside PostgreSQL.
- Portability is built in: patients can inspect who accessed their record (`api_get_my_access_history`) and export their longitudinal chart (`api_export_fhir_bundle`).

### 1.3 Who It Serves & The Asymmetry We Accept
Wumi serves receptionists, clinicians, nurses, lab technologists, pharmacists, clinic/hospital administrators, and patients — without requiring technical training.
- **Internal complexity, external simplicity:** Encryption, consent gates, RLS, double-entry ledgers, and drug-interaction checks are Wumi's problem. A receptionist sees a name, a time, and a button.

### 1.4 Product Principles (Ranked; Higher Beats Lower in a Conflict)
1. **Never lose or corrupt a clinical fact.** A slow screen is annoying; a wrong medication record or lost encounter is harm.
2. **The record belongs to the patient.** Access is granted, scoped, revocable, and audited — never implied.
3. **Every action has a receipt.** If it changed a clinical, identity, or financial fact, an immutable `authz.audit_log` row exists.
4. **The next screen is obvious.** If a user has to be taught a workflow twice, the workflow is wrong.
5. **Connectivity resilience without clinical compromise.** Offline capability is explicitly bounded:
   - **Authoritative clinical writes** (encounters, orders, dispenses, payments) are **never** queued offline (`OFF-01`/`OFF-02`), because replaying them against stale allergy, DDI, stock, or invoice state risks patient/financial harm.
   - **Workstation (`hospital-web`)** uses encrypted local draft auto-save (`G-12`) so clinician notes survive Wi-Fi drops without offline clinical replay.
   - **Mobile (`wumi-health`)** restricts offline queuing to the 5 ADR-governed idempotent ops (`OFF-01`: patient identity, consent grant/revoke, patient-asserted facts, and `P-12` unclaimed patient registration), protected by persisted server baseline tokens (`G-27`) and hardware-backed column encryption (`G-26`).
6. **AI drafts; a named clinician signs.** No model output becomes a clinical record without an identified human clinician's explicit approval.

### 1.5 Intellectual Honesty ("What We Do Not Do")
- We do not claim certifications (HIPAA, SOC 2, PDPB), integrations (NADRA, NPHIES, WhatsApp), or clinical/usability outcomes we have not earned with measured evidence.
- Unbuilt or unverified capabilities MUST be tagged `[UNVERIFIED]`, `[DESIGN ONLY]`, `[BLOCKED]`, or `[PENDING LEGAL]`.
- We do not ship a number into an investor deck, website, or customer document that a database query or verified test run cannot reproduce.
- We do not add a provider, database, or framework because it is fashionable.

---

## 2. The Engineering Constitution (`R-01`..`R-20`)

> **The Single Rule That Produces All Others:**  
> **PostgreSQL is the only place where clinical, identity, and money rules are allowed to be true.**  
> Everything else — Flutter, Next.js, edge adapters, future services — is a presentation of rules enforced in PostgreSQL. A UI that hides a button is a courtesy; a policy, constraint, or `SECURITY DEFINER` function is the guarantee.

### 2.1 Data & Authorization (`R-01`..`R-07`)
- **R-01 (RLS Everywhere):** Every table holding patient, clinical, or financial data MUST have Row-Level Security (RLS) enabled and a named policy set (`p_<table>_<action>_<scope>`).
- **R-02 (RPC-Only Mutating Surface):** Writes that carry clinical, identity, or financial meaning MUST execute through a `SECURITY DEFINER` function in `public` that checks authority **first** (DB-11), writes one `authz.audit_log` row, and raises `P0001` with a machine-readable refusal code on failure. Clients MUST NOT write those tables directly.
- **R-03 (Audit Coverage Gate):** Every new table MUST have an audit trigger or an explicit allow-list entry; `supabase/tests/audit_trigger_gate_test.sql` fails the build otherwise.
- **R-04 (Explicit Tenant Scope):** Tenant scope (`p_organization_id`) MUST be an explicit argument on every cross-facility read RPC; a `NULL` organization MUST raise `invalid_argument`, never silently widen across tenants.
- **R-05 (At-Rest PHI Encryption & Row Binding):** Patient narrative and sensitive identifier columns MUST be encrypted at rest (`*_cipher bytea` via `authz.encrypt_phi_bound`), bound to their row/table/column context (`authz.bind_row_cipher`), and read back only through `authz.decrypt_phi` inside an authority-checked function.
- **R-06 (Numbered Migrations Only):** Every schema change MUST be a numbered, monotonically increasing migration in `wumi-health/supabase/migrations/`; ad-hoc DDL against a live database is forbidden.
- **R-07 (Clean-Reset Replayability):** Every migration MUST be replayable from an empty database: `npx supabase db reset && npx supabase test db` green is the minimum acceptance gate for schema work.

### 2.2 Application Code (`R-08`..`R-14`)
- **R-08 (Server-Side Authorization Default):** Authorization is enforced on the server/database. A UI MAY hide a control by role/capability; it MUST NOT rely on hiding UI to protect data.
- **R-09 (Explicit Refusal Surfacing):** Every write action MUST surface its `P0001` refusal reason to the user as readable text (`?err=` or persistent banner), never as an unhandled exception page or silent swallow.
- **R-10 (Zero Secrets in Source):** No secret, key, pepper, or token in source code or migrations. Local values live in gitignored `.env.local` / `config/dev.json`; hosted values live in the platform secret store / KMS.
- **R-11 (Justified Dependencies):** No new dependency without a one-line PR justification: what it replaces, what it costs, and what happens if it disappears. Framework/state/data-layer additions require an ADR.
- **R-12 (Mutation-Testing Mindset):** Every non-trivial branch, loop, or money/security rule ships with at least one test that fails if the rule is removed — including negative/refusal assertions.
- **R-13 (No Silent Shortcuts):** Any known limitation MUST carry a `shortcut:` comment naming the limit and the trigger to fix it. Silent limitations are defects.
- **R-14 (Contract Stability):** Public RPC and HTTP API shapes MUST remain stable; breaking changes require a new version (`api_v2_*` or `/api/v2/...`) or an ADR with a deprecation window.

### 2.3 Frontend Surfaces (`R-15`..`R-17`)
- **R-15 (Server-Authoritative Reads):** Clinical screens MUST render from server-side reads (RSC, Server Action, or authenticated RPC), never from unverified client caches presented as live truth.
- **R-16 (Server-Side Pagination):** Every list that can grow unbounded MUST paginate at the RPC using keyset pagination (`DB-22`), not in the browser.
- **R-17 (Complete UI States):** Loading (skeleton), empty (next action), and error (verbatim refusal message + recovery) states are mandatory parts of every component.

### 2.4 Testing & Release (`R-18`..`R-20`)
- **R-18 (Green Build & Suites):** `npm run build`, `npm run lint` (including `check-phi-logs.mjs` & `check-tokens.mjs`), `flutter analyze`, `flutter test`, and `npx supabase test db` MUST pass before merge.
- **R-19 (Local Stack Exercise):** A UI slice is not done until exercised end-to-end against the real local stack (Playwright browser or Flutter emulator), not merely type-checked.
- **R-20 (Evidence Over Marketing):** Deck numbers, screenshots, and marketing copy are never acceptance criteria. Acceptance is a named test or a measured command output.

---

## 3. Governance & Decision Rights

### 3.1 Decision Rights Matrix
| Decision | Decides | Consulted | Required Record |
|---|---|---|---|
| Clinical data model, consent semantics, safety overrides (`G-82`) | Founder & CEO + Clinical Safety Officer (`G-68`) | Clinician advisor | ADR + CSO sign-off |
| Production schema migration & hosted cutover | Founder & CEO | Engineering | PR + ADR (if breaking) |
| External provider (NADRA, Meta, Payment, Lab, AI DPA) | Founder & CEO | Legal + Security | ADR + `public.processors` row |
| Design system token or theme change | Design owner | Engineering | ADR + DTCG token update |
| Adding a runtime, framework, or database | Founder & CEO | Engineering | ADR (`R-11`) |
| Local dev convention & environment facts | Engineering | — | `SESSION_STATE.md` / `MEMORY.md` |

### 3.2 Document Lifecycle & Source-of-Truth Hierarchy
1. **Lifecycle States:** `Draft` (not enforced) → `In Force` (enforced in PR review & CI) → `Superseded` (archived with link to replacement). Any document unreviewed for >180 days reverts to `Draft` until re-confirmed.
2. **Canonical Consolidation:** All engineering standards live in `wumi-engineering-docs/02-engineering-constitution/` (these 7 documents).
3. **Conflict Resolution:** When documents disagree, **this Constitution wins for normative rules**, `VERIFIED_FACTS.md` / live DB catalog queries win for measured counts, and **live code/DB reality wins over both** — any discrepancy MUST be filed immediately as a gap.
4. **Exceptions:** An exception to a `MUST` rule is valid ONLY via a dated ADR stating: (a) the rule, (b) why it cannot hold, (c) the compensating control, and (d) the hard expiry date. Exceptions without an expiry date are invalid.
