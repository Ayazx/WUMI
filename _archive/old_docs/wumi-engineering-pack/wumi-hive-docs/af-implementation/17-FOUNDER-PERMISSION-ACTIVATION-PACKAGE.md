# Founder permission activation package — AF3-C (not approved)

Doc ID: HIVE-AF-IMPL-021 · v1.0 · Status: PREPARED, NOT EXECUTED

## Current vs proposed
- Current: `workspaces/00-founder/.opencode/opencode.json` has `wumi-hive` MCP only; no `permission` key. Governor allow-list exists in code but no live enforcement config.
- Proposed: ruleset from `config/founder-permissions.proposed.json` (SHA-256 `64c5cf210bd76cc680780341007cffe8723870d0d0a99eb6079b66a172ee3370`) + MCP tool allow-list restricted to 23 `hive-00-founder` tools.

## Permitted operations
Read/grep/glob; read-only `git log/show/diff/status`; `founder_decide`, `founder_end_turn`, `founder_accept/reject_report`, `founder_update_objective`, `founder_approve/park_task`, `founder_request_*`, `founder_record_lesson`, legacy `hive_founder_instruction`/`hive_founder_escalation`, exec status/state reads, task/report/message reads.

## Prohibited operations (technical controls)
edit/write/patch on all paths; arbitrary bash; protected paths (website, Desktop `Wumi`, `.env`, credentials); production deploy, patient-data, migration, self-permission-change, billing tools (Governor DENY); class C/D (ESCALATE, never auto-proceed); scope mismatch (DENY).

## Enforcement assessment
| Control | Enforced by | State |
|---|---|---|
| Repo writes | OpenCode permission ruleset | PROPOSED, isolated-tested, not live |
| Protected paths | permission resource denies + realpath check proposed | PROPOSED |
| MCP tool allow-list | Governor `ALLOW` map | Implemented + unit-tested; live workspace not restricted |
| Class C/D | Governor ESCALATE | Implemented + tested |
| Audit | `hive.audit_log` hash chain | Implemented; real table absent until AF3-A |
| Prompt-only rules | none | NOT a boundary |

## Bypass tests (isolated)
`tests/permissions.test.mjs` + `tests/permissions-phase2.test.mjs` 7/7 PASS: alternate tools denied, self-permission change denied, Chief cannot grant itself Founder tools, dangerous actions require external authorization event, audit decisions recorded.

## Rollback
Remove `permission` key from Founder workspace config; restore original MCP exposure. No registry/session change.

## Approval
AF3-C NOT GRANTED. No active permissions or live MCP config changed.
