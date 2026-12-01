-- PROPOSED, NOT APPLIED
-- HIVE-AF-007 / migration 003 — extend existing executive objects; add objectives
-- The existing Founder->Chief path (hive_founder_instruction / hive_chief_report) keeps working.
-- Current data: 3 instructions (all REPORTED), 7 reports [VERIFIED-DB] — backfill must preserve them.

alter table executive.instructions
  add column if not exists state text,
  add column if not exists objective_id text,
  add column if not exists turn_id text,
  add column if not exists criteria jsonb not null default '[]'::jsonb,
  add column if not exists scope jsonb not null default '{}'::jsonb,
  add column if not exists authority_class text not null default 'A',
  add column if not exists deadline timestamptz,
  add column if not exists token_budget int,
  add column if not exists supersedes uuid references executive.instructions(id),
  add column if not exists fencing_token bigint,
  add column if not exists version int not null default 1;
-- Backfill: DELIVERED -> SENT; CREATED -> QUEUED; REPORTED -> REPORTED.
-- update executive.instructions set state =
--   case status when 'DELIVERED' then 'SENT' when 'CREATED' then 'QUEUED'
--                else status end where state is null;
-- create view executive.instruction_current as select *, coalesce(state,status) as effective_state ...

alter table executive.reports
  add column if not exists state text not null default 'SUBMITTED',
  add column if not exists per_criterion jsonb not null default '[]'::jsonb,
  add column if not exists evidence_ids jsonb not null default '[]'::jsonb,
  add column if not exists verifier_result jsonb,
  add column if not exists accepted_at timestamptz,
  add column if not exists version int not null default 1;
-- Tool guard to add in mcp/server.mjs::hive_chief_report:
-- if state='done' and any per_criterion.passed is not true -> reject with isError.

alter table executive.decisions
  add column if not exists class text not null default 'A',
  add column if not exists alternatives jsonb not null default '[]'::jsonb,
  add column if not exists evidence_ids jsonb not null default '[]'::jsonb,
  add column if not exists reversible boolean not null default true,
  add column if not exists review_by timestamptz,
  add column if not exists turn_id text,
  add column if not exists audit_hash text;

alter table executive.escalations
  add column if not exists class text not null default 'C',
  add column if not exists default_action text not null default 'DO_NOT_PROCEED',
  add column if not exists deadline timestamptz,
  add column if not exists resolved_by text,
  add column if not exists resolved_at timestamptz;

create table if not exists executive.objectives (
  obj_id      text primary key,                 -- 'OBJ-' || lpad(nextval,4,'0')
  parent_id   text references executive.objectives(obj_id),
  kind        text not null default 'objective', -- strategic|programme|objective
  title       text not null,
  kr_metric   text,
  target      text,
  state       text not null default 'DRAFT'
                check (state in ('DRAFT','APPROVED','ACTIVE','AT_RISK','COMPLETED',
                                 'ARCHIVED','SUPERSEDED','PARKED')),
  source_ref  text,                             -- WUMI-RM-002 phase / G-id
  version     int  not null default 1,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
