-- PROPOSED, NOT APPLIED
-- HIVE-AF-011 / migration 006 — rollup views and bounded-growth helpers
-- Read-only views for the status/digest; no trigger writes to registry.*.

create or replace view hive.v_executive_status as
select
  (select count(*) from executive.instructions where coalesce(state,status) in ('QUEUED','SENT','ACKED','IN_PROGRESS')) as instructions_in_flight,
  (select count(*) from executive.instructions where coalesce(state,status)='REPORTED') as instructions_reported,
  (select count(*) from executive.reports) as reports_total,
  (select count(*) from executive.escalations where status='PENDING') as escalations_pending,
  (select max(occurred_at) from registry.events) as last_registry_event_at;

create or replace view hive.v_agent_states as
select a.id, a.team, a.session_id, a.session_epoch, a.state,
       a.last_progress_at, a.progress_fingerprint, a.context_pct,
       s.endpoint, s.status as registration_status
from hive.agents a
left join hive.sessions s on s.team = a.team and s.status='active';

create or replace view hive.v_journey_readiness as
select j.journey_id, j.title, j.weight,
       count(st.stage_id) as stages,
       sum(case when st.rung in ('e2e_green_ci','ai_evals_passing','security_review_passed','operations_ready')
                then 1 else 0 end) as rungs_met,
       round(sum(case when st.rung in ('e2e_green_ci','ai_evals_passing','security_review_passed','operations_ready')
                      then j.weight else 0 end) / nullif(sum(j.weight),0), 3) as readiness
from hive.journeys j
left join hive.journey_stages st on st.journey_id = j.journey_id
group by j.journey_id, j.title, j.weight;

create or replace view hive.v_rediscovery_rate as
select
  (select count(*) from hive.finding_fingerprints where occurrence_count > 1) as repeat_fingerprints,
  (select count(*) from hive.finding_fingerprints) as total_fingerprints,
  (select count(*) from hive.findings where state='REGRESSED') as regressions;

-- Retention helpers are scheduled by the Supervisor, never triggered automatically:
--   delete from hive.signals where created_at < now() - interval '90 days' and type not in (...);
--   delete from hive.evidence where created_at < now() - interval '30 days' and passed is not true;
--   (fingerprints are NEVER deleted.)
