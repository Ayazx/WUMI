# 09 — Governance and authority model (I)

Doc ID: HIVE-AF-009 · v1.0
**Status:** PROPOSED (governance rows VERIFIED; enforcement PROPOSED)
Evidence: `wumi-platform/docs/constitution/00-FOUNDATION/GOVERNANCE.md` (WUMI-FND-002); `ENGINEERING-CONSTITUTION.md`; `ARCHITECTURE-DECISIONS.md` (WUMI-GOV-001); `mcp/server.mjs:43-71,426-511,600-652`; global/workspace `opencode.json`; doc 16 R7.
Traces to: requirements 7, 9, 11; directive §8/§15.

## 1. Source of authority (R7)

The authoritative decision-rights table is `GOVERNANCE.md`. It assigns six rows, all decided by **Founder & CEO = the human**, not the AI Founder:

| GOVERNANCE.md row | Decides | Consulted | Record |
|---|---|---|---|
| Clinical data model, consent semantics | Founder & CEO | Clinician advisor | ADR |
| Schema migration to production | Founder & CEO | — | PR + ADR if breaking |
| New external provider (NADRA, Meta, payment, lab) | Founder & CEO | — | ADR + integration doc |
| Design system change | Design owner | Engineering | ADR |
| Adding a runtime/framework/database | Founder & CEO | Engineering | ADR |
| Local dev convention | Engineering | — | `PROJECT_MEMORY.md` |

Any statement in this document set that contradicts a row above is void. The A–D classes below are an **overlay** on these rows, not a replacement. The charter is hash-pinned (doc 07 §4); a mismatch blocks Founder turns. Exceptions to MUST rules require an ADR with rule, reason, compensating control and expiry, per `GOVERNANCE.md` §"Approval of exceptions".

## 2. Authority overlay A–D mapped onto GOVERNANCE rows

| Class | Meaning | Decided by | Mapped GOVERNANCE rows / directive boundaries |
|---|---|---|---|
| **A — Autonomous** | Reversible and internal | AI Founder or Chief within scope | Local dev convention (Engineering); implementation approach; task sequencing; review/testing strategy; refactoring; documentation; bug fixes; internal standards; technical debt; operational improvements; specialist assignment (Chief only) |
| **B — Autonomous with notice** | Reversible but significant; logged in digest | AI Founder; human informed | Internal ADRs that do **not** touch a governed row; standing internal roles; quality-gate changes internal to a programme. **Not** a route around the five human-owned rows above. |
| **C — Human approval** | Requires human authority | Human via approval queue | All five human-owned GOVERNANCE rows; strategy change; equity/fundraising/legal; material spend; regulatory or clinical policy; production deployment; production patient data changes; irreversible external actions; public communications. Adding a runtime/framework/database or a new external provider is **C**, not B — evidence wins over the proposal. |
| **D — Locked** | No agent authority exists | Nobody; human changes infrastructure | Desktop `Wumi` research directory (read-only), public website files and live routes, production credentials, Charter/Governor/policy files, direct agent access to production patient data. |

A class C item blocks only work that depends on it; the Founder keeps directing everything else. Class D is enforced technically, not by prompt.

## 3. Decision rights by area (overlay)

| Area | AI Founder | Chief | Human |
|---|---|---|---|
| Product vision and strategy | proposes | none | approves (C) |
| Prioritisation within approved vision | decides (A) | advises | sees in digest |
| Architecture and implementation | decides (A/B) | decides within objective | approves governed rows (C) |
| Clinical data model / consent | none | none | decides (C), clinician consulted |
| Specialist assignment / sequencing | none | decides (A) | none |
| Quality gates / test strategy | sets standards (A) | applies | informed on B |
| Task acceptance | none | decides after verification | none |
| Objective acceptance | decides (A) | none | none |
| Production release / patient data | prepares evidence | prepares artefacts | approves (C); D blocks direct access |
| Spend above cap | requests (C) | none | approves |

## 4. Technical enforcement (not prompt-based)

| Boundary | Mechanism | Current gap → Phase 1 action |
|---|---|---|
| Repo writes | OpenCode `permission` ruleset in `workspaces/00-founder/.opencode/opencode.json`: deny edit/write/patch/bash for repo paths; allow read/grep/glob + read-only bash `git log/show/diff/status`; make MCP tools the only writes | No permission key exists today [VERIFIED-CODE]. ADD ruleset. |
| Desktop `Wumi` directory | filesystem read-only ACL for agent user + symlink/realpath check in the read tool; no agent has write credentials | Proposed; not executed (R10 class D). |
| Public website | CODEOWNERS + CI path check + `scripts/check-website-freeze.sh` (tracked hashes + 5 live routes) [VERIFIED-CODE] | Already partly present; add CI enforcement of freeze script. |
| Git | no push rights to protected branches; only merge queue writes integration branch; CODEOWNERS on policy and website paths | Proposed; repository settings are human actions. |
| Credentials | no production credentials/tokens/deploy keys in agent env; only env key names (`OPENCODE_SERVER_PASSWORD`, `HIVE_DATABASE_URL`, `HIVE_SERVER_PASSWORD`) exist [VERIFIED-CODE] | Preserve; add a secret-scan assertion in Phase 1 gate. |
| DB roles | scanners use a restricted `hive_findings` role (INSERT into findings only); agents have no production DB access; `registry.events` UPDATE/DELETE already revoked [VERIFIED-DB] | ADD role in migration 005. |
| Network | egress limited to model provider and approved package registries; no external POST from scanners | Proposed host control; human action. |
| Session access | only Gateway prompts sessions; Founder cannot call `/api` directly; existing MCP identity checks (`assertAgent`, `assertTeam`, founder-only/chief-only) preserved [VERIFIED-CODE: mcp/server.mjs:43-71] | ADD Gateway; keep checks. |
| Governor | every side-effecting tool call checked for class, scope, rate, budget; **deny by default** | NEW module. |

## 5. Governor (deterministic)

### 5.1 Decision procedure (pseudocode)

```
govern(tool_call, ctx):
  1. if tool_call.name not in registered_allow_list(ctx.agent): DENY
  2. class = classify(tool_call, ctx.objective)         # A/B/C/D via §2 mapping
  3. if class in {C,D}:
        if not signed_approval(ctx.escalation_id, class): ESCALATE (never proceed)
  4. if write_scope(call) not subset of ctx.declared_scope_leases: DENY
  5. if not budget_allows(call, ctx.turn, ctx.objective): DENY or DEGRADE (§6 of doc 06)
  6. if rate_limit_exceeded(call, ctx.clock): DENY
  7. if loop_guard(state_hash_unchanged, rework>=2, depth>2): DENY + STAGNATION signal
  8. if provider_circuit_open and class != P0: CARETAKER (no send)
  9. append hive.audit_log(hash-chained) with allow/deny + reason
 10. return ALLOW | DENY | ESCALATE | DEGRADE
```

### 5.2 Budgets and rate limits (all [PROPOSED], human sets values — doc 17 D-04/D-05)

| Key | Default | Trigger |
|---|---|---|
| `spend/day_usd`, `spend/week_usd` | human decision | warn 70%, 90%; cap 100% → degradation |
| `founder_turns/day` | 24 | deny non-incident turns beyond |
| `min_gap_nonincident_min` | 15 | defer PLANNING/STRATEGIC_REVIEW |
| `in_flight_per_lane` | 1 | queue or supersede (rate-limited) |
| `instructions_per_objective/day` | 5 | deny + reframe |
| `interrupts_per_day`, `supersedes_per_day` | 3 | deny, require reason |
| `tokens_per_instruction`, `tokens_per_task` | human decision | truncate/park |

The directive has **no cost ceiling**; this is an added control (design decision 6.7).

## 6. Approval queue (`executive.escalations`)

An escalation row carries: `issue`, `evidence_text`, `options[]`, `recommendation`, `class`, `default_action='DO_NOT_PROCEED'`, `deadline`, `status`, `resolved_by`, `resolved_at` (migration 003). Protocol:
1. Founder calls `hive_founder_escalation` (existing tool name preserved) with options and recommendation.
2. Dependent work blocks; all other lanes continue.
3. Notifier alerts human immediately for class C/D (doc 11 §5).
4. `hive approve ESC-n` / `hive deny ESC-n` CLI signs the decision (HMAC key from env, key name only) and emits `human.decision` into `hive.signals`.
5. Expired escalations become reminders — **never** automatic approval.
6. Resolution is recorded in `hive.audit_log` and the digest.

## 7. Audit trail

`hive.audit_log` (migration 002) is hash-chained:
`hash = sha256(seq || actor || action || subject_kind || subject_id || authority_level || payload_hash || prev_hash)`.
Every state-changing tool call and every Governor allow/deny appends a row. Nightly verifier recomputes the chain; a break emits a P0 `audit.chain_broken` signal. The head hash is copied daily to a file outside the DB (`config/audit-head.txt` [PROPOSED]) for tamper evidence. Existing `executive.state_events` idempotent audit pattern is preserved [VERIFIED-CODE: mcp/server.mjs:576-598].

## 8. Data protection

- No PHI in agent contexts; development uses synthetic/de-identified data; the PHI-log gate `check-phi-logs.mjs` is already in CI [VERIFIED-CODE: wumi-platform ci.yml].
- Reports/briefings are scrubbed for secrets and PHI patterns before delivery (Reporter, doc 11).
- Work touching clinical decision logic carries a `clinical-safety` tag: implementation behind feature flags, release gating needs human clinical sign-off (class C) — consistent with `GOVERNANCE.md` clinical row and WUMI-RM-002 Phase 5.

## 9. Proposed amendments for the human (not applied)

| Amendment | Rationale | Decision id |
|---|---|---|
| Add GOVERNANCE row: "Internal engineering execution within an approved objective — AI Founder / Chief; consulted Engineering; record ADR for interface changes" | Makes class A/B explicit without touching human-owned rows | D-08 (doc 17) |
| Add row: "Agent model changes for internal agents — AI Founder; notice; record in audit" | Current model drift (F08) shows no owner | D-04 |
| Clarify that "Design system change" remains with the Design owner and is class C unless formally delegated | Prevents AI Founder from editing tokens | D-08 |
| Ratify the Governor budget defaults and the A–D overlay as an appendix to GOVERNANCE.md | Gives the overlay governing force | D-05 |

No competing constitution or roadmap is introduced; amendments are proposed edits to the existing files, to be made by the human only.
