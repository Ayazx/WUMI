# Release readiness

Status: NOT RELEASE READY. No deployment is authorized.

## Passed in local development
- `npm run test:unit` 20/20; `npm run test:e2e` 58/58; `npm run lint` 0 errors; `npm run build` PASS.
- Local Supabase schema tests previously reported (91 pgTAP files / 1617 assertions) remain outside this cycle's direct re-run.

## Blocking for release
- G-10 provisional-state and bad-unit acceptance (P-02).
- G-03 pharmacy ack parity (P-03), G-04 receipts (P-04).
- G-08/G-09 CI gate activation; G-76 e2e schema-token secret.
- Real handset/keystore and joined Supabase+Dart E2E remain UNPROVEN in roadmap addendum.
- AI clinical evaluation framework numbers and draft-until-signed UI absent.
- Device, deployment, production data and external integrations require separate approvals.

## Operational boundaries
Public website frozen; Desktop `Wumi` read-only; production DB :64322 untouched; HIVE registry :64330 unchanged; no live HIVE session prompted; unattended execution disabled.
