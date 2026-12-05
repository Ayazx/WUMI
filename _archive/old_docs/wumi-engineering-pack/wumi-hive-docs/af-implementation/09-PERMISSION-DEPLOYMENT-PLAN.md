# Permission deployment plan — Checkpoint B

Doc ID: HIVE-AF-IMPL-009 · v1.0 · Status: PROPOSED, NOT APPLIED

## Current vs proposed
- Current: global `~/.config/opencode/opencode.json` has no `permission` key; Founder workspace has no ruleset; MCP exposes all tools to every workspace that runs the shared server. No permission enforcement today.
- Proposed: `config/founder-permissions.proposed.json` (array of `{action,resource,effect}` rules matching 2.3.2 `Permission.Ruleset`) + Governor allow-list in `modules/governor.mjs`.

## Exact proposed changes (when approved)
1. Insert the ruleset array from `config/founder-permissions.proposed.json` into `workspaces/00-founder/.opencode/opencode.json` under `permission`.
2. Restrict the Founder's `wumi-hive` MCP tool exposure to the `hive-00-founder` allow-list in `modules/governor.mjs` (23 tools).
3. Leave all other workspace configs unchanged.
4. Keep the real session id and history unchanged; no server restart without a separate change window.

## Enforcement tests (isolated, already run)
`tests/permissions.test.mjs` and `tests/permissions-phase2.test.mjs`:
- ruleset shape conforms to `Permission.Ruleset` schema — PASS;
- edit/write/patch denied; generic bash denied; protected paths (website, Desktop Wumi, `.env`, credentials) denied — PASS;
- Founder deploy/prod-DB/migration/self-permission tools denied by Governor — PASS;
- class C/D escalates; unknown actions DENY; scope mismatch DENY; Chief cross-role tool DENY — PASS.

## Rollback
- Remove the `permission` key from the Founder workspace config; restore prior MCP tool exposure. No registry or session state is changed by rollback.

## Expected impact
Founder loses direct repo writes and arbitrary bash; all state changes must go through MCP tool calls validated by the Governor. Chief and specialists unaffected until their own rulesets are separately approved.

## Status
Checkpoint B: BLOCKED. Active Founder workspace permissions and live MCP config were NOT modified.
