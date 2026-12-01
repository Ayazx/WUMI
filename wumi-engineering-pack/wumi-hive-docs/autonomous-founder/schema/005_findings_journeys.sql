-- PROPOSED, NOT APPLIED
-- HIVE-AF-008 / migration 005 — findings, permanent fingerprint index, journey matrix
-- Seeded from real product evidence (WUMI-RM-002), NOT from the proposal's invented J1-J8.

create table if not exists hive.finding_fingerprints (
  fingerprint   text primary key,               -- sha256(scanner|rule|normalized_subject|normalized_claim)
  first_seen    timestamptz not null default now(),
  last_seen     timestamptz not null default now(),
  state         text not null default 'SUSPECTED'
                  check (state in ('SUSPECTED','VERIFIED','INTENTIONAL','ACCEPTED_LIMITATION',
                                   'DUPLICATE','TASKED','RESOLVED','REGRESSED','NEEDS_APPROVAL')),
  canonical_fnd text,
  suppression_reason text,
  review_by     date,
  occurrence_count int not null default 1
);

create table if not exists hive.findings (
  fnd_id       text primary key,                -- 'FND-' || uuid
  fingerprint  text not null references hive.finding_fingerprints(fingerprint),
  scanner      text not null,
  rule         text not null,
  subject      text not null,                   -- path / symbol / route
  claim        text not null,
  evidence_ids jsonb not null default '[]'::jsonb,
  evidence_path text,                           -- repo-relative path to supporting evidence
  state        text not null default 'SUSPECTED',
  priority     int  not null default 3,
  value_link   text,                            -- journey stage / key result / constitution rule
  task_id      uuid references registry.tasks(task_id),
  produced_by  text not null,                   -- 'deterministic:<scanner>' or agent id via Chief
  created_at   timestamptz not null default now()
);
create index if not exists findings_state_time on hive.findings (state, created_at desc);

create table if not exists hive.journeys (
  journey_id   text primary key,                -- seeded from WUMI-RM-002 phases, e.g. 'RM2-P1-CLINICAL'
  title        text not null,
  source_ref   text not null default 'WUMI-RM-002',
  weight       numeric not null default 1,
  owner        text,
  created_at   timestamptz not null default now()
);

create table if not exists hive.journey_stages (
  stage_id     text primary key,
  journey_id   text not null references hive.journeys(journey_id),
  stage_order  int  not null,
  surface      text not null,                   -- mobile|web|desktop|backend|ai
  rung         text not null default 'specified'
                 check (rung in ('specified','api_present','ui_present','integrated',
                                 'e2e_green_ci','ai_evals_passing','security_review_passed',
                                 'operations_ready')),
  e2e_ref      text,                            -- executable check id, never agent prose
  evidence_ids jsonb not null default '[]'::jsonb,
  updated_at   timestamptz not null default now()
);
create index if not exists journey_stages_journey on hive.journey_stages (journey_id, stage_order, surface);
