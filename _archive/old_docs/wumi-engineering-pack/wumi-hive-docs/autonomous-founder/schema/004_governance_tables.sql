-- PROPOSED, NOT APPLIED
-- HIVE-AF-009 / migration 004 — Governor budgets, scope leases and human-owned memory
-- Every table traces to directive requirement 7/8 or a failure mode in doc 10.

create table if not exists hive.budgets (
  key         text primary key,                 -- e.g. 'spend/day_usd','founder_turns/day'
  window      text not null,                    -- 'day'|'week'|'rolling_1h'
  limit_value numeric not null,
  warn_pct    int   not null default 70,
  owner       text not null default 'human',    -- only human may raise a cap
  review_by   date,
  updated_at  timestamptz not null default now()
);
-- Seeded in doc 09 §5: spend/day, spend/week, founder_turns/day, turns_per_objective/day,
-- in_flight_per_lane, interrupts/day, supersedes/day, min_gap_nonincident_min, token/instruction.

create table if not exists hive.scope_leases (
  lease_id   text primary key,
  task_id    uuid references registry.tasks(task_id),
  path_globs text[] not null,
  resource   text,                              -- e.g. 'migration_lane','integration_branch'
  holder     text not null,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);
create index if not exists scope_leases_active on hive.scope_leases (expires_at);

create table if not exists hive.lessons (
  id         text primary key,
  text       text not null,
  source_ref text,
  active     boolean not null default true,
  review_by  date,
  created_at timestamptz not null default now()
);

create table if not exists hive.risks (
  id         text primary key,
  text       text not null,
  severity   text not null check (severity in ('low','medium','high','critical')),
  owner      text,
  state      text not null default 'open',
  review_by  date,
  created_at timestamptz not null default now()
);

create table if not exists hive.open_questions (
  id         text primary key,
  question   text not null,
  context    text,
  owner      text not null default 'human',
  answer     text,
  decided_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists hive.milestones (
  id          text primary key,
  title       text not null,
  source_ref  text,                             -- WUMI-RM-002 phase / ADR id
  accepted_at timestamptz,
  evidence_ids jsonb not null default '[]'::jsonb,
  created_at  timestamptz not null default now()
);

create table if not exists hive.agent_scorecards (
  agent_id    text not null references hive.agents(id),
  window_days int  not null default 30,
  tasks_accepted int not null default 0,
  tasks_rejected int not null default 0,
  rework_cycles  int not null default 0,
  evidence_pass_rate numeric not null default 0,
  updated_at  timestamptz not null default now(),
  primary key (agent_id, window_days)
);
