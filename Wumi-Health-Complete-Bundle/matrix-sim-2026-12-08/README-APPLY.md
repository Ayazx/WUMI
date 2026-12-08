# The Matrix fixes: how to apply

GitHub was not connected, so the fixes ship as `git am` patch series. DEFECTS.md has each defect, its fix and the shots that prove it. SESSION_STATE.md lists the open decisions.

## Apply: database first, then the app
```bash
cd WUMI-V1.01    && git checkout 909d81c -b matrix-sim && git am --keep-cr /path/to/patches/wumi-v1.01/*.patch
cd wumi-platform && git checkout ea959a7 -b matrix-sim && git am /path/to/patches/wumi-platform/*.patch
```
`--keep-cr` is needed because `supabase/tests/pharmacy_claim_test.sql` has CRLF endings. Both series were checked: each applies to its base and gives the same tree as the tested head.

Then run `git push -u origin matrix-sim` in each repo and open the PRs.

## Database
- Migrations 20261208000270–314 change RPCs that the app patches call, so deploy them before the app, or together with it.
- Run `npx supabase db push` against **staging first**. Do not apply to hosted prod (gqztkqgqqcboykoimwqv) without review.
- Run `supabase db reset && supabase test db` in CI. The full pgTAP run here used the simulation's database, where feature flags had been switched on. See SESSION_STATE.md.

## Contents
- `patches/`
- `DEFECTS.md`: D1–D151.
- `SESSION_STATE.md`, `LOGS.md`.
- `shot-index.jsonl`: every screenshot, with its audit result.
- `screenshots.zip`: all 1,401 PNGs, numbered as in DEFECTS.md.
