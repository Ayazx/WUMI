# MCP capability matrix — Phase 3 evidence

Doc ID: HIVE-AF-IMPL-015 · v1.0 · Status: PARTIAL (no real-agent MCP side effect conclusively verified)

States: visible / callable / authorised / executed / verified are DISTINCT.

| Agent | Tool | Visible | Callable | Authorised | Actually executed | Result verified | Evidence |
|---|---|---|---|---|---|---|---|
| Founder (:4131) | `wumi-hive` server | YES (`GET /api/mcp` connected) | YES | YES (workspace config) | PARTIAL — disposable session emitted `session.tool.called`/`success` events; specific tool identity not captured | NO | `evidence/phase3/mcp-agent-evidence.json`, `mcp-agent-probe.json` |
| Founder (:4131) | `hive_exec_status` | YES (catalog) | PARTIAL — agent attempted call; `finish:tool-calls` | YES (read-only, Founder allow-list) | PARTIAL | NO | `mcp-agent-probe.json` |
| Chief (:4111) | `wumi-hive` server | YES (connected) | NOT TESTED live | YES (workspace config) | NO — real Chief not prompted (AF3-D pending) | NO | Phase 2 `api_mcp` capture |
| Chief (:4111) | `hive_chief_report` | YES (tool inventory) | NOT TESTED live | YES (Chief allow-list) | NO | NO | `mcp/server.mjs:624-637` |
| Specialist (:4112–4120) | repo tools | PRESUMED (workspace config not re-inspected per team) | NOT TESTED | scope not yet assigned | NO | NO | — |
| Any | `hive_founder_instruction` | YES | seen in historical instructions | Founder-only enforced in code | historically YES (3 instructions) | historical rows present | registry counts |

## Why not PASS
- The disposable MCP probe ran on the real :4131 server, so the tool catalog was visible and tool events were observed, but the captured message did not conclusively show a named `hive_exec_status` invocation and returned value. No durable audit row is written by this read-only tool.
- Real Chief/Founder sessions were not prompted; Checkpoints C and B are pending.
- Tool visible ≠ callable ≠ authorised ≠ executed ≠ verified.

## Required next evidence
After AF3-C and AF3-D approvals: prompt the real Chief with the exact synthetic instruction, capture `session.tool.called/success` payloads with tool names, verify `executive.reports` + `hive.audit_log` rows and the returned value in the session history.
