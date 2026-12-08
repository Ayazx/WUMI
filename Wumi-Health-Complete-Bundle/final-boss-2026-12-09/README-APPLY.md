# Applying the Final Boss fixes

1. wumi-platform, on `aea15a9`:
   `git checkout -b final-boss-20261208 aea15a9 && git am patches/wumi-platform/*.patch`
2. WUMI-V1.01, on `362d3f5`:
   `git checkout -b final-boss-20261208 362d3f5 && git am --keep-cr patches/wumi-v1.01/*.patch`
3. Check locally: `supabase db reset && supabase test db` (expect one known failure, `family_dependents_and_proxy_care_test` #37, which also fails on `362d3f5`), then in `apps/hospital-web`: `npm run lint`, `WUMI_MIGRATIONS_DIR=<WUMI-V1.01>/supabase/migrations npm run test:unit`, `npm run build`.
4. Deploy the migrations (`supabase db push`) before the web build, because the new pages call the new RPCs.

Both patches were applied with `git am` on fresh clones of those bases before packaging.

Files here: FINAL_BOSS_SIGN_OFF_REPORT.md (verdict, ledgers), FINAL_BOSS_DEFECTS.md (65 defects with BEFORE → AFTER shots), OBSERVATIONS.md, LOGS.md, SESSION_STATE.md, shot-index.jsonl (audit of every screenshot), events.jsonl (console and network events), harness/ (Playwright driver), and final-boss-screenshots.zip (2,057 PNGs, named FB-XX-NNNN-<persona>-<action>.png).
