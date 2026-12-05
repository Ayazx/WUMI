# T37 verdict — 2.3.2 re-baseline

Status: **PARTIAL PASS** (interface contract verified; successful-turn path NOT TESTED — provider out of credits)

| Check | Status | Evidence |
|---|---|---|
| L1 version | PASS — 2.3.2, no health field | results.json L1 |
| Session create / identity / guard | PASS — id recorded, no collision with real sessions | CREATE, GUARD |
| L2 prompt non-blocking, 200 | PASS — queue 5,857 ms return / 9,613 ms completion; steer 16 ms | L2_* |
| L3 SSE types repeated params | PASS — 20 events incl. started/failed/interrupted/inbox | L3 |
| L4 active map running | PASS | L4 |
| L5 completed message fields + error | PASS — `provider.quota`, `finish:error`, `time.completed` set | L5 |
| L6 mid-turn second prompt | PASS — 200, new message id, no 409 | L6_midturn |
| L7 interrupt + follow-up | PASS — 200 `{"interrupted":true}`, follow-up 200 | L7 |
| L8 wait idle | PASS — 204 | L8_idle |
| L8 wait running | **NOT TESTED** — long turn failed on quota in 385 ms, wait returned 204 immediately | L8_running |
| L9 SSE reconnect + history recovery | PASS — reconnect 200, events differ, 20 message rows after | L9 |
| L10 `msg_*` dedup | PASS — same id twice, message count unchanged (20) | L10 |
| Error classification | PASS — `error.type=provider.quota`, `status=402` observed on 4 turns | ERROR_CLASS |
| L11 delete + 404 | PASS — 204 then 404 | L11 |
| Successful answer completion | **NOT TESTED** — provider quota stopped every turn | L5, L2_* |

Runtime version verified: **2.3.2**. ADR-012 pin to 2.2.5 is superseded; use supported-range check `{2.2.5, 2.3.2}` with tested behaviour as above. No real session prompted. Throwaway deleted.
