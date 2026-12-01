-- PROPOSED, NOT APPLIED
-- HIVE-AF-007 / migration 002 — agents extension, turns, leases, evidence, audit log
-- Additive only. Existing hive.agents rows (11) are preserved [VERIFIED-DB].

alter table hive.agents
  add column if not exists session_id text,
  add column if not exists session_epoch int not null default 1,
  add column if not exists state text not null default 'EXISTS',
  add column if not exists last_progress_at timestamptz not null default now(),
  add column if not exists progress_fingerprint text,
  add column if not exists context_pct int not null default 0,
  add column if not exists version int not null default 1;
-- Backfill from the live maps (human-reviewed, no session mutation):
-- update hive.agents a set session_id = s.session_id
--   from hive.sessions s where s.team = a.team and s.status='active';

create table if not exists hive.turns (
  turn_id        text primary key,              -- 'turn_' + uuid
  agent_id       text not null references hive.agents(id),
  session_epoch  int  not null,
  type           text not null,                 -- RECONCILE|REPORT_REVIEW|INCIDENT|PLANNING|...
  status         text not null default 'SCHEDULED'
                   check (status in ('SCHEDULED','IN_FLIGHT','COMPLETED','INTERRUPTED',
                                     'FAILED','TIMED_OUT','CLOSED_NO_DECISION')),
  state_hash     text,
  started_at     timestamptz,
  ended_at       timestamptz,
  tokens_in      int,
  tokens_out     int,
  prompt_id      text,
  created_at     timestamptz not null default now()
);
create unique index if not exists one_turn_in_flight
  on hive.turns (agent_id) where status = 'IN_FLIGHT';
create index if not exists turns_agent_time on hive.turns (agent_id, created_at desc);

create table if not exists hive.leases (
  role        text primary key,                 -- 'supervisor'|'founder'|'migration'
  holder      text not null,
  token       bigint not null,                  -- fencing token, monotonic per role
  expires_at  timestamptz not null,
  acquired_at timestamptz not null default now()
);

create table if not exists hive.evidence (
  evd_id       text primary key,                -- 'evd_' + uuid
  kind         text not null,                   -- test_run|commit|diff|e2e|review|scan
  task_id      uuid references registry.tasks(task_id),
  instruction_id uuid references executive.instructions(id),
  commit_sha   text,
  command      text,
  exit_code    int,
  output_digest text,                           -- sha256 of captured output, not the output
  passed       boolean,
  produced_by  text not null,                   -- trusted tool id, never free agent text
  created_at   timestamptz not null default now()
);
create index if not exists evidence_task on hive.evidence (task_id, created_at desc);

create table if not exists hive.audit_log (
  seq            bigserial primary key,
  actor          text not null,
  action         text not null,
  subject_kind   text,
  subject_id     text,
  authority_level text not null,                -- A|B|C|D overlay (doc 09)
  payload_hash   text not null,
  prev_hash      text not null,
  hash           text not null,
  created_at     timestamptz not null default now()
);
-- hash = sha256(seq || actor || action || subject || authority_level || payload_hash || prev_hash)
-- computed by the MCP tool layer; verified nightly by the consistency checker.
