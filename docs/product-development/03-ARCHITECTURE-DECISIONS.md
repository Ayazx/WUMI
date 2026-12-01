# Product architecture decisions

Format: id · title · status · context · decision · rejected · consequences · reversal. Canonical platform ADR file is `wumi-platform/docs/constitution/11-RELEASE-AND-GOVERNANCE/ARCHITECTURE-DECISIONS.md` (WUMI-GOV-001); this log records product-execution decisions only and does not supersede it.

**P-ADR-001 · Lab result interpretation is server-authoritative**
Status: accepted (in force). Context: `lab/[orderId]` carried reference range low/high and display name in a hidden form field; the action forwarded them to `api_upsert_result_observation`, so a client edit could make an abnormal haemoglobin appear normal (clinical safety). Decision: re-read range from `analyte_reference_catalog` and display from `codes` in the server action; parse only code/system/unit from the form key; reject non-finite values. Rejected: trusting hidden fields; validating in browser only. Consequences: one extra read per save; range no longer tamperable. Reverse if the RPC is changed to own the range lookup and the client path is removed.

**P-ADR-002 · No production or patient data in engineering cycles**
Status: accepted. Context: autonomous mission with real hospital workflows. Decision: all work on local dev stack; synthetic fixtures only; approval gates for production, website, Desktop `Wumi`, live sessions, migrations and permissions. Rejected: using production as test bed. Consequences: some integrations remain unverified until explicitly authorised.

**P-ADR-003 · Existing stack and gates retained**
Status: accepted. Decision: Next.js workstation, Flutter mobile, Supabase/Postgres RPCs, pgTAP, Playwright; no new framework. Rejected: rewrites. Consequences: work is incremental per route/slice.
