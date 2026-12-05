-- PROPOSED, NOT APPLIED
-- HIVE-AF-007 / migration 001 — event bus, outbox, consumer cursors, dead letters
-- Target DB: wumi-hive-registry (postgres:17), schemas already exist.
-- Never reuse registry.events: it has a task_id FK, an apply_event state-machine trigger and an
-- append-only trigger [VERIFIED-DB: config/registry_schema.sql]. Session signals need their own table.

create table if not exists hive.signals (
  seq           bigserial primary key,
  type          text        not null,
  priority      smallint    not null default 3,   -- 0=P0 ... 3=P3
  subject_kind  text,
  subject_id    text,
  payload       jsonb       not null default '{}'::jsonb,
  correlation_id text,
  causation_seq  bigint      references hive.signals(seq),
  producer      text        not null,
  created_at    timestamptz not null default now()
);
create index if not exists signals_type_seq on hive.signals (type, seq);
create index if not exists signals_subject on hive.signals (subject_kind, subject_id, seq);

create or replace function hive.notify_signal() returns trigger language plpgsql as $$
begin
  perform pg_notify('hive_signal', json_build_object('seq', new.seq, 'type', new.type)::text);
  return new;
end $$;
drop trigger if exists signals_notify on hive.signals;
create trigger signals_notify after insert on hive.signals
  for each row execute function hive.notify_signal();

create table if not exists hive.consumer_cursors (
  consumer  text primary key,
  last_seq  bigint not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists hive.outbox (
  id               bigserial primary key,
  idempotency_key  text   not null unique,
  agent_id         text   not null,             -- hive.agents.id
  kind             text   not null,             -- instruction|report_wake|nudge|rollover
  payload          jsonb  not null,
  prompt_id        text,                        -- 'msg_' + sha256(key)[0:24], set by Gateway
  status           text   not null default 'queued'
                     check (status in ('queued','sending','sent','failed','dead_lettered')),
  attempts         int    not null default 0,
  next_attempt_at  timestamptz not null default now(),
  fencing_token    bigint,
  last_error       text,
  created_at       timestamptz not null default now(),
  sent_at          timestamptz
);
create index if not exists outbox_ready on hive.outbox (status, next_attempt_at, id)
  where status in ('queued','sending');

create table if not exists hive.dead_letters (
  id          bigserial primary key,
  source      text not null,                    -- 'outbox'|'signal'
  source_id   text not null,
  reason      text not null,
  payload     jsonb not null default '{}'::jsonb,
  fencing_token bigint,
  created_at  timestamptz not null default now()
);
