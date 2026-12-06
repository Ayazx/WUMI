# Verification

## Implementation seams

The Operations hub checks the existing hospital workstation and bed-board RPCs. Communications checks its scoped handoff permission. Quality uses the existing Operations capability. Pharmacy and Laboratory check the permissions required by the destination read RPCs.

The palette reads a shortcut-only view rendered by the authenticated Operations page. The server resolves the selected facility from the existing HttpOnly cookie and verifies it against live facility access. The shortcut manifest includes only authorized route keys. The palette fetches this view when opened and treats errors and missing permissions as unavailable. Destination RPCs continue to enforce their own authorizations.

The ten explicitly listed hub routes are covered. Contextual screens with visit or patient identifiers remain outside the registry and file ownership for this track.

## Seed integrity

The seed uses deterministic IDs and a transaction-scoped lock across the full seed. The pharmacy seed checks for an existing stock movement before inserting it because its balance trigger runs before PostgreSQL resolves an insert conflict. The initial lot balance therefore posts once. Existing demo data stays in place on repeat runs.

The seeded checks project data through existing user-facing RPCs. They cover emergency identity, occupied and available beds, administration outcomes, two-nurse handover, quarantined stock, unowned prescriptions, specimen lineage, the amendment, quality suppression and communication tasks.

## Verification commands

From the Hospital Web app directory:

```sh
WUMI_MIGRATIONS_DIR=/path/to/WUMI-V1.01/supabase/migrations npm run lint
npm run test:unit
npx next build --webpack
```

## Results

| Check | Result |
| --- | --- |
| Rich demo projections | 17 passed through the existing SQL-backed workstation RPCs |
| Idempotence | Two parallel reruns completed. Row counts and content fingerprints matched across 190 tables. |
| Lint | Zero errors. Token, PHI-log and brand rules passed. |
| Unit tests | 112 passed |
| Production build | Next.js webpack build passed |
| Browser smoke test | Six roles passed in Chromium. Verified hub links, keyboard search, permitted destination navigation, hidden unrelated destinations and hospital-to-clinic switching. One scoped ED axe smoke check also passed. |
| Patch replay | Both patches applied cleanly to their pinned baseline revisions and reproduced the committed trees. |
