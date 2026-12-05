# 15 — Architecture diagrams (O)

Doc ID: HIVE-AF-015 · v1.0
**Status:** PROPOSED (real component names, ports, tables and files)
Evidence: docs 02–11; `state/sessions.tsv`; `state/00-founder.tsv`; `config/*.sql`; `live-test/RESULTS.md`.
Ten Mermaid diagrams. Lint-checked structurally; render-checked only if `mmdc` is available (see consistency report).

## 1. Complete organisational hierarchy

```mermaid
flowchart TD
  HUM["Human founder / CEO — class C approvals, class D unlocks"]
  F["HIVE-00 Founder — ses_e125f68d0ffe87djV0Men74Pth — :4131 — read-only"]
  C["HIVE-01 Chief — ses_e1935522fffegHFE3OaFjT0AQj — :4111 — owns delegation"]
  S2["02-architecture :4112"]
  S3["03-backend :4113"]
  S4["04-database :4114"]
  S5["05-frontend :4115"]
  S6["06-ai :4116"]
  S7["07-clinical :4117"]
  S8["08-security :4118"]
  S9["09-qa :4119"]
  S10["10-infra :4120"]
  EPH["Ephemeral task agents and independent reviewers"]
  HUM -->|"charter hash pin, GOVERNANCE.md, approvals"| F
  F -->|"executive.instructions + hive.outbox -> Gateway prompt"| C
  C -.->|"hive_chief_report -> executive.reports + report.ready"| F
  C --> S2 & S3 & S4 & S5 & S6
  C --> S7 & S8 & S9 & S10
  C --> EPH
  S6 -.->|"AI capability, eval framework gate"| F
  S7 -.->|"clinical-safety tag, class C"| HUM
```

## 2. Founder → Chief → specialist communication

```mermaid
sequenceDiagram
  autonumber
  participant F as HIVE-00 Founder :4131
  participant T as HIVE MCP + Governor
  participant R as Postgres wumi-hive-registry
  participant G as Session Gateway modules/gateway.mjs
  participant C as HIVE-01 Chief :4111
  participant V as Evidence Verifier
  participant K as Conductor modules/conductor.mjs
  F->>T: hive_founder_instruction turn_id + idempotency_key
  T->>R: INSERT executive.instructions + hive.outbox in one txn
  T-->>F: accepted INS id
  F->>T: founder_end_turn
  R-->>G: NOTIFY hive_signal
  G->>R: claim outbox row with fencing token
  G->>C: GET /api/session/{id}; check history for msg_ id
  G->>C: POST /api/session/{id}/prompt delivery=queue
  C->>T: hive_get_instruction + hive_ack_instruction
  T->>R: instruction state ACKED
  C->>T: hive_task_create + hive_report_progress
  C->>T: hive_chief_report with evidence ids
  T->>V: verify commits, diff scope, test runs
  V->>R: hive.evidence + report.ready in hive.signals
  R-->>K: NOTIFY report.ready
  K->>F: REPORT_REVIEW briefing via Gateway
  F->>T: accept_report or reject_report or next instruction
```

## 3. Executive autonomous operating loop

```mermaid
flowchart TD
  W["Wake: hive.signals, timer, or idle capacity"] --> K{"state_hash changed and budget allows"}
  K -->|no| Z["Stay idle; deterministic watchers continue"]
  K -->|yes| B["Conductor builds 8k briefing + 4k Core Memory"]
  B --> E["Founder turn: hive.turns IN_FLIGHT"]
  E --> D{"Decision by MCP tool call"}
  D -->|instruct| I["executive.instructions + hive.outbox -> Chief"]
  D -->|accept or reject report| A["update objectives, registry.tasks, journey stages"]
  D -->|escalate| H["executive.escalations, class C or D"]
  D -->|park or no-op| N["record decision + reason; no progress claim"]
  I --> X["Chief plans, delegates, verifies, reports"]
  X --> R["structured report + hive.evidence"]
  R --> W
  A --> W
  H -->|human.decision via hive CLI| W
  N --> Z
  S["Backlog Engine workers: hive.findings"] -->|candidate tasks| B
  GV["Governor: authority, scope, rate, budget, loop guards"] -.-> E
  GV -.-> I
```

## 4. Event-driven supervisor

```mermaid
flowchart LR
  subgraph SRC["Event sources"]
    GH["git hooks + 60s ref poller"]
    CI["real CI commands: flutter, npm, supabase, playwright"]
    SC["workers/scanner-*.mjs"]
    CLI["scripts/hive-cli.mjs"]
    MCP["mcp/server.mjs tools"]
    SSE["GET /api/event — advisory"]
  end
  subgraph REG["wumi-hive-registry :64330"]
    EV[("hive.signals")]
    OB[("hive.outbox")]
    ST[("executive.* + hive.* + registry.*")]
  end
  subgraph SUP["supervisor.mjs + modules, holds hive.leases token"]
    BUS["eventbus.mjs + consumer_cursors"]
    CON["conductor.mjs"]
    GOV["governor.mjs"]
    GW["gateway.mjs"]
    WD["watchdog.mjs"]
    CORE["Supervisor Core: dispatch, cycles, stall, rollover"]
    REP["reporter.mjs"]
    VER["verifier.mjs + merge-queue.mjs"]
  end
  subgraph SES["OpenCode servers"]
    F["HIVE-00 :4131"]
    C["HIVE-01 :4111"]
    SP["02-10 :4112-4120"]
  end
  GH --> EV
  CI --> EV
  SC --> EV
  CLI --> EV
  MCP --> GOV
  GOV --> ST
  GOV --> OB
  GOV --> EV
  SSE --> GW
  EV -->|LISTEN/NOTIFY| BUS
  BUS --> CON
  BUS --> WD
  BUS --> REP
  BUS --> VER
  CON --> GW
  OB --> GW
  CORE --> GW
  WD --> GW
  GW <--> F
  GW <--> C
  GW <--> SP
```

## 5. Session lifecycle and recovery

```mermaid
stateDiagram-v2
  [*] --> EXISTS: registered + GET /api/session/{id} 200
  EXISTS --> EXECUTING: inbox.enqueued + execution.started + active map
  EXECUTING --> AWAITING_INPUT: turn ends, no report, or permission.asked
  AWAITING_INPUT --> EXECUTING: next Gateway send
  EXECUTING --> COMPLETED: report row + verifier pass + error null + finish ok
  COMPLETED --> EXISTS: idle, ready
  EXECUTING --> STALLED: running + fingerprint unchanged beyond STALL_MS
  STALLED --> EXECUTING: nudge or resume succeeds
  STALLED --> FAILED_OR_MISSING: abort fails
  EXECUTING --> FAILED_OR_MISSING: error object or provider.quota or crash
  AWAITING_INPUT --> FAILED_OR_MISSING: GET 404
  FAILED_OR_MISSING --> EXISTS: reattach same session id, RECONCILE
  FAILED_OR_MISSING --> [*]: human alert and retirement
  note right of FAILED_OR_MISSING
    L5: idle with time.completed set can still be failed
  end note
```

## 6. Task lifecycle

```mermaid
stateDiagram-v2
  [*] --> PROPOSED: hive.findings + evidence_path
  PROPOSED --> TRIAGED: fingerprint + dedup + classify
  PROPOSED --> CANCELLED
  TRIAGED --> APPROVED: value gate passed
  TRIAGED --> PARKED: no journey or KR link
  PARKED --> TRIAGED: review_by reached
  APPROVED --> READY: dependencies done, scope lease free
  APPROVED --> NEEDS_HUMAN: class C or D
  NEEDS_HUMAN --> APPROVED: signed human decision
  READY --> ASSIGNED: hive_task_create via registry.events
  READY --> SUPERSEDED
  ASSIGNED --> IN_PROGRESS: supervisor dispatch TASK_STARTED
  IN_PROGRESS --> BLOCKED: TASK_BLOCKED
  BLOCKED --> READY: unblocked
  IN_PROGRESS --> IN_REVIEW: TASK_SUBMITTED
  IN_REVIEW --> VERIFYING: independent reviewer approved
  IN_REVIEW --> REJECTED: reviewer rejected
  VERIFYING --> ACCEPTED: hive.evidence verified + diff in scope
  VERIFYING --> REJECTED: criteria unmet
  REJECTED --> READY: rework, at most two
  REJECTED --> NEEDS_HUMAN: rework cap reached
  ACCEPTED --> [*]
  CANCELLED --> [*]
  SUPERSEDED --> [*]
```

## 7. Executive memory and persistence

```mermaid
flowchart TD
  subgraph GIT["Git: human-owned, read-only to agents"]
    CH["GOVERNANCE.md WUMI-FND-002, ENGINEERING-CONSTITUTION.md, ADRs WUMI-GOV-001, WUMI-RM-002"]
  end
  subgraph PG["wumi-hive-registry :64330"]
    OBJ["executive.objectives, executive.state"]
    DEC["executive.decisions, executive.escalations, hive.lessons"]
    EVT["hive.signals, hive.evidence, executive.reports"]
    AUD["hive.audit_log hash chain"]
  end
  subgraph GEN["Generated each turn"]
    CM["Core Memory, max 4k tokens"]
    BR["Briefing, max 8k tokens"]
  end
  FS["HIVE-00 session context: disposable cache"]
  FS2["Same session id, epoch increment on approved rollover"]
  SUM["90-day rollup views, migration 006"]
  CH -->|"charter-hashes.sha256"| PG
  PG --> CM
  PG --> BR
  CM --> FS
  BR --> FS
  FS -->|"MCP tool calls validated by Governor"| PG
  EVT --> SUM
  PG -->|"continuity packet"| FS2
  AUD -->|"nightly hash verify + head hash to config/audit-head.txt"| PG
```

## 8. Authority and approval boundaries

```mermaid
flowchart TD
  A["Class A autonomous: priorities in vision, implementation, assignment, sequencing, refactor, bugfix"]
  B["Class B with notice: internal ADRs not on a governed row"]
  C["Class C human approval: GOVERNANCE five rows, strategy, legal, spend, clinical policy, production, patient data, public comms"]
  D["Class D locked: Desktop Wumi dir, frozen website, production credentials, charter and Governor policy"]
  GOV["modules/governor.mjs: class, scope, rate, budget, loop guards, provider breaker"]
  ENF["Infrastructure: opencode permission ruleset, filesystem ACL, git protection, credential isolation, DB roles, egress"]
  AQ["executive.escalations + hive approve or deny CLI"]
  AU["hive.audit_log hash chain"]
  A --> GOV
  B --> GOV
  B -->|digest notice| AU
  GOV --> ENF
  GOV --> AU
  C --> AQ
  AQ -->|signed human.decision| GOV
  D -.->|blocked, human unlock only| ENF
  H["Human founder / CEO"] --> AQ
```

## 9. Deployment and runtime topology

```mermaid
flowchart TB
  subgraph HOST["macOS host"]
    subgraph LCH["launchd user agents, PROPOSED not executed"]
      SUP["com.wumi.hive.supervisor -> node scripts/supervisor.mjs --interval-ms 60000, holds lease"]
      SVR["com.wumi.hive.servers -> scripts/start-servers.sh"]
      REG["com.wumi.hive.registry -> docker start wumi-hive-registry"]
    end
    subgraph TMX["tmux WUMI-HIVE — cosmetic"]
      EXW["exec window: status, decisions, ledger, escalations"]
      AW["agent windows: TUIs attached to servers"]
    end
    subgraph DK["Docker"]
      PGC[("wumi-hive-registry postgres:17 — restart unless-stopped")]
    end
    WT["Git worktrees: one per task + read-only Founder checkout"]
    RO["Desktop Wumi research dir — read-only, class D"]
  end
  PROV["Model provider — free-tier quota risk"]
  HUMAN["Human founder: hive CLI + notifier"]
  SUP --> PGC
  SUP --> AW
  SVR --> AW
  REG --> PGC
  AW --> WT
  AW --> PROV
  EXW --> SUP
  HUMAN --> SUP
  RO -.->|read-only reference| WT
```

## 10. Failure detection and recovery

```mermaid
flowchart TD
  SIG["Signals: heartbeat, progress fingerprint, ack timer, message error, provider errors, MCP status"] --> DET{"Detected condition"}
  DET -->|no ack or silent stop| L1["1. Nudge with INS id"]
  DET -->|running but no progress| L1
  DET -->|supervisor restart or lease change| REC["RECONCILE: outbox, instructions, turns, scope leases"]
  DET -->|provider quota or outage| CB["Circuit breaker and caretaker mode"]
  DET -->|registry down| HOLD["Hold state, no sends, backoff"]
  DET -->|SSE gap| MSG["Reconcile GET /session/{id}/message"]
  L1 -->|still failing| L2["2. Interrupt turn and resume with continuation"]
  L2 -->|still failing| L3["3. Restart server or pane, reattach same session id"]
  L3 -->|still failing| L4["4. Rollover with continuity packet and new epoch"]
  L4 -->|still failing| L5["5. Human alert, default do not proceed"]
  L1 --> VER["Verify status, history, evidence and error fields, log event"]
  L2 --> VER
  L3 --> VER
  L4 --> VER
  REC --> VER
  CB -->|provider back| REC
  HOLD -->|registry back| REC
  MSG --> VER
  VER -->|healthy| OK["Resume normal operation"]
  VER -->|not healthy| L5
```
