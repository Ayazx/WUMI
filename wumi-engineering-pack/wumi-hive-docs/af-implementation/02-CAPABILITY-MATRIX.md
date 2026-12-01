# Capability matrix — proposed tool access

Doc ID: HIVE-AF-IMPL-002 · v1.0 · Status: PROPOSED / unit-tested only

Generated from `modules/governor.mjs` ALLOW list. Live MCP workspace config NOT changed (Checkpoint B).
"NOT TESTED live" means no real session was prompted with these tools in this phase.

| Tool | Allowed session | Operation | Capability | Approval | Test result |
|---|---|---|---|---|---|
| founder_decide | hive-00-founder | invoke | read/act | none | NOT TESTED |
| founder_end_turn | hive-00-founder | invoke | read/act | none | NOT TESTED |
| founder_accept_report | hive-00-founder | invoke | read/act | none | NOT TESTED |
| founder_reject_report | hive-00-founder | invoke | read/act | none | NOT TESTED |
| founder_update_objective | hive-00-founder | invoke | read/act | none | NOT TESTED |
| founder_approve_task | hive-00-founder | invoke | read/act | none | NOT TESTED |
| founder_park_task | hive-00-founder | invoke | read/act | none | NOT TESTED |
| founder_request_evidence | hive-00-founder | invoke | read/act | none | NOT TESTED |
| founder_request_discovery_sweep | hive-00-founder | invoke | read/act | none | NOT TESTED |
| founder_request_session_action | hive-00-founder | invoke | read/act | none | NOT TESTED |
| founder_record_lesson | hive-00-founder | invoke | read/act | none | NOT TESTED |
| hive_founder_instruction | hive-00-founder | invoke | read/act | none | NOT TESTED |
| hive_founder_escalation | hive-00-founder | invoke | read/act | human | NOT TESTED |
| hive_exec_status | hive-00-founder | invoke | read/act | none | NOT TESTED |
| hive_exec_state_get | hive-00-founder | invoke | read/act | none | NOT TESTED |
| hive_task_get | hive-00-founder | invoke | read/act | none | NOT TESTED |
| hive_task_report | hive-00-founder | invoke | read/act | none | NOT TESTED |
| hive_get_messages | hive-00-founder | invoke | read/act | none | NOT TESTED |
| hive_get_task_status | hive-00-founder | invoke | read/act | none | NOT TESTED |
| hive_list_agents | hive-00-founder | invoke | read/act | none | NOT TESTED |
| hive_get_instruction | hive-00-founder | invoke | read/act | none | NOT TESTED |
| hive_get_report | hive-00-founder | invoke | read/act | none | NOT TESTED |
| hive_get_evidence | hive-00-founder | invoke | read/act | none | NOT TESTED |
| hive_get_metrics | hive-00-founder | invoke | read/act | none | NOT TESTED |
| hive_get_journey_matrix | hive-00-founder | invoke | read/act | none | NOT TESTED |
| hive_register_agent | hive-01-chief | invoke | read/act | none | NOT TESTED |
| hive_register_session | hive-01-chief | invoke | read/act | none | NOT TESTED |
| hive_send_message | hive-01-chief | invoke | read/act | none | NOT TESTED |
| hive_broadcast | hive-01-chief | invoke | read/act | none | NOT TESTED |
| hive_assign_task | hive-01-chief | invoke | read/act | none | NOT TESTED |
| hive_get_messages | hive-01-chief | invoke | read/act | none | NOT TESTED |
| hive_get_task_status | hive-01-chief | invoke | read/act | none | NOT TESTED |
| hive_request_review | hive-01-chief | invoke | read/act | none | NOT TESTED |
| hive_report_blocker | hive-01-chief | invoke | read/act | none | NOT TESTED |
| hive_record_decision | hive-01-chief | invoke | read/act | none | NOT TESTED |
| hive_list_agents | hive-01-chief | invoke | read/act | none | NOT TESTED |
| hive_task_create | hive-01-chief | invoke | read/act | none | NOT TESTED |
| hive_task_event | hive-01-chief | invoke | read/act | none | NOT TESTED |
| hive_task_get | hive-01-chief | invoke | read/act | none | NOT TESTED |
| hive_task_report | hive-01-chief | invoke | read/act | none | NOT TESTED |
| hive_exec_state_get | hive-01-chief | invoke | read/act | none | NOT TESTED |
| hive_exec_state_set | hive-01-chief | invoke | write | none | NOT TESTED |
| hive_get_instruction | hive-01-chief | invoke | read/act | none | NOT TESTED |
| hive_ack_instruction | hive-01-chief | invoke | read/act | none | NOT TESTED |
| hive_submit_plan | hive-01-chief | invoke | read/act | none | NOT TESTED |
| hive_report_progress | hive-01-chief | invoke | read/act | none | NOT TESTED |
| hive_chief_report | hive-01-chief | invoke | read/act | none | NOT TESTED |
| hive_file_finding | hive-01-chief | invoke | read/act | none | NOT TESTED |

Checks: `tests/permissions.test.mjs` PASS (3/3) — deny-by-default, no deploy tool, no cross-role write.
