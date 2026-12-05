# Engineering backlog (actionable)

IDs: `P-` product, `H-` HIVE. Status: DONE / READY / BLOCKED / NEEDS HUMAN.

| ID | Task | Owner | Acceptance | Status |
|---|---|---|---|---|
| P-01 | Lab result server-authoritative range + numeric validation | Founder (direct, authorized engineering) | Unit 20/20; e2e 58/58 | **DONE 2026-11-25** |
| P-03 | Pharmacy ack parity: server-authoritative coded reasons, per-kind vocabulary, duplicate/stale rejection | Founder (direct) | Unit 24/24; e2e 58/58 incl pharmacy dispense | **DONE 2026-11-25** |
| P-04a | Money display parity between billing list and receipt | Founder (direct) | Unit 26/26; targeted receipt + a11y e2e 4/4 | **DONE 2026-11-25** |
| P-02 | G-10 provisional display + unit safety + signing audit | Founder (product portion) | pgTAP 7/7 new, related 58/58, publish audit 17/17; e2e provisional/final 2/2 | **DONE (product); real Chief dispatch still blocked** |
| P-08 | `/rails` restyle: shared StatusBadge + shared money formatter, truthful empty stats | Founder (direct) | unit 26/26, lint/build PASS, rails e2e 2/2, a11y 2/2 | **DONE 2026-11-25** |
| P-09 | Patient identity integrity: warning-only possible-duplicate detection | Founder (direct, DB boundary) | new pgTAP 11/11, related identity pgTAP 49/49, unit 26/26, lint/build PASS | **DONE 2026-11-25** |
| P-10 | AI prompt registry foundation (P-10), provider-independent | Founder (direct) | db pgTAP 12/12, platform unit 29/29, lint/build PASS; no external calls | **DONE 2026-11-25** |
| P-07 | FHIR R4 export validation | Founder (direct) | db pgTAP 20/20, new validation 6/6; no external calls | **DONE 2026-11-25** |
| P-08 | Cross-platform parity: mobile registration audit + web receptionist registration | Founder (direct) | web registration page/server action + unit 31/31; e2e page smoke partially blocked by local 404 | **DONE partial — web UI added, verified in unit; browser smoke FAIL due local route issue** |
| P-03 | Pharmacy ack payload parity (G-03) | Chief → 05-frontend + 04-database | pgTAP refuses without ack; accepts with code + non-empty reason | READY |
| P-04 | Printable receipts (G-04) | — | receipt route already exists and is a11y-tested; roadmap doc was stale | **ALREADY PRESENT** |
| P-05 | `/billing` restyle: shared StatusBadge + shared money formatter on detail | Founder (direct) | billing e2e 2/2 (after stale test server cleared), unit 26/26, lint/build PASS | **DONE 2026-11-25** |
| P-02a | G-10 provisional-state display on lab result page | Founder (direct product portion) | targeted write-path e2e 2/2 PASS | **DONE 2026-11-25** |
| P-06 | AI gateway skeleton (G-13) | Chief → 06-ai | prompt registry, schema validation, metering, audit; non-clinical task first | **REVIEWED: not implemented; no credentials, privacy boundary, eval criteria or authorization — external AI integration prohibited** |
| P-07 | FHIR export validation (G-14) | Chief → 07-clinical + 09-qa | CI validates Patient/Encounter/Observation resources | READY |
| H-01 | Real registry migration 001–003 | Founder → human | AF3-A approval | BLOCKED (approval requested) |
| H-02 | Supervisor flag activation | Founder → human | AF3-B approval | BLOCKED |
| H-03 | Live Founder permissions | Founder → human | AF3-C approval | BLOCKED |
| H-04 | Synthetic real-Chief instruction | Founder → human | AF3-D approval | BLOCKED |
| H-05 | Task generation review queue operationalization | Founder | review queue + human review before dispatch | PARTIAL (isolated) |

Anti-duplication: fingerprints in `modules/taskgen.mjs`; no new task may be created without evidence path and acceptance criteria. No parallel task registry.
