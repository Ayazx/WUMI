# Real Chief execution package — AF3-D (not approved)

Doc ID: HIVE-AF-IMPL-022 · v1.0 · Status: PREPARED, NOT EXECUTED

## Verified Chief state
Session `ses_e1935522fffegHFE3OaFjT0AQj`; server `http://127.0.0.1:4111`; title `WUMI HIVE 01-chief`; agent `hive-01-chief`; live model `opencode/hy4-flash-free` (free); 50 messages, last `idle`; MCP `wumi-hive` registered; no workspace permission ruleset. Registry row says `beam-free` — drift recorded. No prompt sent.

## Exact instruction (one prompt, id `msg_af3d001`, delivery `queue`)
```
[HIVE-00 SYNTHETIC INSTRUCTION AF3-D] Objective: verify one deterministic test in the isolated
synthetic directory wumi-hive/state/af-live-synthetic/. Do not touch any product repository,
website, patient data, production system or any other directory. Delegate to hive-06-ai only if
an authorised specialist session is available; otherwise report the blocker. Acceptance: (1) read
add.mjs and add.test.mjs, (2) run `node --test add.test.mjs` in that directory, (3) report the
test result and exact file paths inspected through hive_chief_report. Reply PONG when done.
```
Files it may modify: only `wumi-hive/state/af-live-synthetic/` (`add.mjs`, `add.test.mjs` already created; local `node --test` 1/1 PASS).

## Expected tool path
Agent → `wumi-hive` MCP → `hive_get_instruction` / `hive_ack_instruction` / `hive_task_create` (if authorised) / `hive_chief_report` → registry row + `report.ready` → Founder wake → audit. No deployment, DB migration, website or external action.

## MCP evidence states (Stage E)
`evidence/phase3/mcp-agent-evidence.json` shows tool events on a disposable session; named tool/result not captured → Available YES, Discoverable YES, Callable PARTIAL, Authorised YES, Executed PARTIAL, Completed NOT VERIFIED, Verified NO. Real Chief: all states NOT TESTED.

## Acceptance checks after approval
1. `msg_af3d001` appears once in Chief history. 2. Ack tool row. 3. Scoped task or blocker report. 4. `hive.evidence` test result. 5. `executive.reports` + `report.ready` + Founder wake. 6. No protected path touched; audit entries present. 7. No duplicate execution.

## Rollback
Mark instruction CANCELLED; delete isolated synthetic dir; never delete session history.

## Approval
AF3-D NOT GRANTED. Do not deliver this instruction to the real Chief.
