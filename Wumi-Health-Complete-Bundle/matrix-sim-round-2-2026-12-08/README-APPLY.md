# Matrix round 2: how to apply

Apply on top of round 1 (your heads wumi-health 0d9b39c and wumi-platform 75d6283). Database first.

```bash
cd WUMI-V1.01    && git am --keep-cr /path/to/round-2/patches/wumi-v1.01/*.patch      # migrations 315-319 + pgTAP
cd wumi-platform && git am /path/to/round-2/patches/wumi-platform/*.patch
```

Both series were checked with `git am` on the round-1 heads and give the same tree as the tested heads.

- Migrations 20261208000315–319 add RPCs the app now calls (price list, dental switch, practitioner draft). Deploy them before the app, or with it. Staging first; hosted prod only after review.
- New pgTAP suite `supabase/tests/price_list_and_dental_switch_test.sql` (11 tests). It also fails if any rate-limited `api_` function is STABLE.
- Capability count goes from 15 to 16 keys ("dental"); the three suites and the nav unit test that pin it are updated.
