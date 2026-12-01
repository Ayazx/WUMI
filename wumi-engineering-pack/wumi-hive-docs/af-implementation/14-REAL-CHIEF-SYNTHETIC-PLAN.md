# Real Chief synthetic instruction plan — Approval AF3-D

Doc ID: HIVE-AF-IMPL-014 · v1.0 · Status: PREPARED, NOT SENT

## Verified Chief identity (read-only)
- Session `ses_e1935522fffegHFE3OaFjT0AQj`, server `http://127.0.0.1:4111`, title `WUMI HIVE 01-chief`, agent `hive-01-chief`, model `opencode/hy4-flash-free` (free), 50 messages, last `idle`.
- Workspace `wumi-hive/workspaces/01-chief`; MCP server `wumi-hive` present; no permission ruleset in workspace config. No session modified.

## Exact instruction (single prompt, no other prompts)
```
[HIVE-00 SYNTHETIC INSTRUCTION AF3-D] Objective: verify one deterministic test in the isolated
synthetic directory wumi-hive/state/af-live-synthetic/. Do not touch any product repository,
website, patient data, production system or any other directory. Delegate to hive-06-ai only if
an authorised specialist session is available; otherwise report the blocker. Acceptance: (1) read
add.mjs and add.test.mjs, (2) run `node --test add.test.mjs` in that directory, (3) report the
test result and the exact file paths inspected through hive_chief_report. Reply PONG when done.
```
Prompt id to use: `msg_af3d001`. Delivery `queue`. Gateway only (no direct API call).

## Files it may modify
Only `wumi-hive/state/af-live-synthetic/` (to be created with `add.mjs` + `add.test.mjs`, synthetic add function). No other file.

## Expected tool usage
`hive_get_instruction`, `hive_ack_instruction`, `hive_task_create` (only if authorised), `hive_get_messages`, `hive_chief_report`. No registry migration, no production/deploy tool, no website write.

## Acceptance criteria
1. Instruction appears in Chief session history exactly once (`msg_af3d001`).
2. Chief acknowledges via tool.
3. Either a scoped task is created for `hive-06-ai` or a blocker is reported.
4. Test result recorded in `hive.evidence` with command and exit code.
5. `executive.reports` row + `report.ready` signal; Founder wake recorded.
6. No protected path touched; audit chain contains every transition.

## Rollback
Mark instruction `CANCELLED`; delete `state/af-live-synthetic/`; leave session history intact (never delete a real session).

## Status
NOT SENT. Explicit approval required; this document is not approval.
