# T37 — 2.3.2 runtime re-baseline

Prompts: 8. Unexpected errors: 0. Session deleted + 404 verified: true.

| ID | Result |
|---|---|
| L1 | {"status":200,"version":"2.3.2","fields":["version","pid","hostname","urls","paths","capabilities"],"health_field":false} |
| CREATE | {"status":200,"id_recorded":true,"fields":["id","projectID","cost","tokens","time","title","location"]} |
| GUARD | {"collision":0} |
| L2_queue | {"status":200,"return_ms":5857,"completion_after_ms":9613,"response_fields":["id","sessionID","time","type","payload","delivery"]} |
| L4 | {"active_during_turn":{"ses_dee18c3bdffeEb1tUgvfoRFFM9":{"type":"running"}}} |
| L5 | {"completed_fields":["id","time","type","agent","model","content","finish","error"],"time_completed":true,"error":{"type":"provider.quota","message":"You're out of credits — this request needs $0.03. Add credits to keep going: https://www.orcarouter.ai/console/billing?ref=err_credit_gate#add-credits (request id: 202611250851479827537708268d9d6fLhDwP3K)","status":402,"response":{"body":"{\"error\":{\"message\":\"You're out of credits — this request needs $0.03. Add credits to keep going: https://www.orcarouter.ai/console/billing?ref=err_credit_gate#add-credits (request id: 202611250851479827537 |
| L2_steer | {"status":200,"return_ms":16,"error":{"type":"provider.quota","message":"You're out of credits — this request needs $0.03. Add credits to keep going: https://www.orcarouter.ai/console/billing?ref=err_credit_gate#add-credits (request id: 202611250851479827537708268d9d6fLhDwP3K)","status":402,"response":{"body":"{\"error\":{\"message\":\"You're out of credits — this request needs $0.03. Add credits to keep going: https://www.orcarouter.ai/console/billing?ref=err_credit_gate#add-credits (request id: 202611250851479827537708268d9d6fLhDwP3K)\",\"type\":\"insufficient_quota\",\"param\":\"\",\"code\" |
| L8_idle | {"status":204,"ms":1229,"body":""} |
| L6_midturn | {"first_status":200,"second_status":200,"second_id":"msg_211e774f3001SSiBHiZr7a8O6Z","collision":null} |
| L8_running | {"status":204,"ms":385,"body":""} |
| L7 | {"interrupt_status":200,"interrupt_body":"{\"interrupted\":true}","followup_status":200,"followup_error":{"type":"provider.quota","message":"You're out of credits — this request needs $0.03. Add credits to keep going: https://www.orcarouter.ai/console/billing?ref=err_credit_gate#add-credits (request id: 202611250851479827537708268d9d6fLhDwP3K)","status":402,"response":{"body":"{\"error\":{\"message\":\"You're out of credits — this request needs $0.03. Add credits to keep going: https://www.orcarouter.ai/console/billing?ref=err_credit_gate#add-credits (request id: 202611250851479827537708268d9d |
| L9 | {"events_before":20,"reconnect_status":200,"reconnect_events":["server.connected","session.inbox.enqueued","session.execution.failed","session.execution.started","session.inbox.delivered"],"fields_by_type":{"server.connected":["id","type","data"],"session.inbox.enqueued":["id","created","type","location","data","durable"],"session.execution.failed":["id","created","type","data","durable"],"session.execution.started":["id","created","type","data","durable"],"session.inbox.delivered":["id","created","type","location","data","durable"]},"messages_recovered":19} |
| L10 | {"first_status":200,"second_status":200,"rows_after_first":20,"rows_after_second":20,"deduplicated":true,"second_id":"msg_t37idem001"} |
| L3 | {"primary_status":200,"events":["server.connected","session.inbox.enqueued","session.execution.started","session.inbox.delivered","session.execution.failed","session.inbox.enqueued","session.execution.started","session.inbox.delivered","session.execution.failed","session.inbox.enqueued","session.execution.started","session.inbox.delivered","session.execution.failed","session.inbox.enqueued","session.execution.started","session.inbox.delivered","session.execution.interrupted","session.inbox.enqueued","session.execution.started","session.inbox.delivered"],"fields_by_type":{"server.connected":["i |
| ERROR_CLASS | [{"type":"provider.quota","completed":false},{"type":"provider.quota","finish":"error","completed":true},{"type":"provider.quota","completed":false},{"type":"provider.quota","finish":"error","completed":true}] |
| L11 | {"delete_status":204,"verify_status":404,"verified_404":true} |

Raw responses: `requests.jsonl` (secrets redacted). Machine results: `results.json`.
