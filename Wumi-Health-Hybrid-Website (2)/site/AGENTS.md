# wumi-health-launchpad (wumihealth.com)

## MANDATORY — read before working here
1. Root project memory: `../MEMORY.md`, `../SESSION_STATE.md`, `../LOGS.md`
2. This repo's deep state: `docs/SESSION_STATE.md`
3. Design system: `docs/DESIGN_SPEC.md` + `docs/DESIGN_SYSTEM.md` (tokens, bans, voice)
4. Content single-source: `docs/CONTENT.md` · Motion: `docs/MOTION.md`
5. After ANY task: update `docs/SESSION_STATE.md`, append `../LOGS.md`, push.

## Rules
- Numbers only from `docs/BUILD_FACTS.md` / `../vault/02_verification/VERIFIED_FACTS.md`
- Status labels: exactly "Live" / "In flight" — nothing else
- Banned: gradient text, eyebrow chips per section, icon-in-box cards, fabricated
  logos/metrics/emails, serif fake-bold
- Build check: `npx tsc --noEmit -p tsconfig.app.json && npm run build`
- Deploy: push main → Vercel auto-deploys to wumihealth.com
