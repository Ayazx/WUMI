# 26 — Real MCP named-tool execution report

Doc ID: HIVE-AF-026 · v2.0 · Status: NAMED TOOL EXECUTED ON DISPOSABLE SESSION (2026-11-26)

## Provider diagnosis

Global default model `orcarouter/orcarouter/auto` is quota-exhausted (HTTP 402 observed earlier). Real Founder and Chief sessions are configured on `opencode/hy4-flash-free` (verified via `GET /api/session/<id>`), and `config/teams.json` uses the same free model for most teams. No billing change, no live session model change and no production configuration was made. The disposable probe explicitly selected `opencode/hy4-flash-free`, which completed a real turn.

## Evidence (live server, disposable session)

Evidence: `docs/af-implementation/evidence/autonomy-completion/mcp-real-execution.json`; run log `evidence/session2-mcp-probe.log`.

| State | Result | Proof |
|---|---|---|
| Available | YES | SSE subscription 200, server 2.3.2 |
| Discoverable | PARTIAL | Code Mode `search()` only indexes harness tools, not MCP tools; exact path had to be supplied |
| Callable | YES | `session.tool.called` with `input.code = return await tools["wumi-hive"].hive_exec_status({})` |
| Authorized | POLICY YES | Founder read-only allow-list + Governor deny-by-default; no live Founder session used |
| Executed (named) | YES | named invocation expression recorded in SSE event, tool call id `chatcmpl-tool-88d685c7594dcfdb` |
| Result returned | YES | `session.tool.success` for the same call id, content is the JSON instruction list |
| Completed | YES | follow-up assistant turn `finish:"stop"`, no error, final text `3` |
| Verified | YES | independent read-only query of `executive.instructions` returned 3; final text equals 3 |

Session identity: `ses_debedcbd3ffeKD7Hj1nwDmlwGy`, title `af-mcp-exec-DELETE-ME`, agent `disposable-hive-probe`, location `workspaces/00-founder`. Guard confirmed it is not a registered real session. Cleanup: DELETE 204, GET 404.

## Strictness notes

- An earlier probe run produced `executed_named:true` falsely because the tool name appeared in a `search()` snippet. Detection was tightened to require the actual invocation expression `tools["wumi-hive"].hive_exec_status(...)` and a matching `session.tool.success` call id.
- An earlier run ended `finish:"tool-calls"`; that was not counted as completed. The final answer turn was added and required for `completed`/`verified`.
- No harness-generated event was used as evidence. SSE events came from the live OpenCode server. The harness only provisioned the disposable session and recorded the stream.

## Scope of the claim

This proves a **real disposable agent** can invoke a named MCP tool and return an independently verified value. It does **not** prove the real Founder or Chief session did so. Real-session proof requires AF3-C and AF3-D; Gate 1 remains NOT_PASSED.
