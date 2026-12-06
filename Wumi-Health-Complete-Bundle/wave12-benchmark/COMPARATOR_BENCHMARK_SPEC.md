# Wumi Health OS — Comparator Task Benchmark Specification (`ST18`)

## Purpose
Provides a repeatable, zero-PHI benchmark harness (`apps/hospital-web/scripts/benchmark-comparator.mjs`) comparing Wumi Health OS workstation readiness and step counts against industry comparator baselines (Epic Hyperdrive/MyChart, Open Dental, Clinisys).

## How to Run
```sh
cd /Users/mac/Founder-OS/WUMI/wumi-platform/apps/hospital-web
BENCHMARK_BASE_URL=https://app.wumihealth.com BENCHMARK_REPEATS=3 node scripts/benchmark-comparator.mjs
```

## Notes
- Measures unauthenticated/public shell readiness and zero-secret health probes without storing or logging any PHI or session tokens.
- Authenticated signed-in browser timing comparisons (doctor chart open, clinician worklist open) are captured separately via Playwright against a disposable local synthetic Supabase stack.
