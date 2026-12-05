# WUMI — Claude Code Instructions

## MANDATORY MEMORY PROTOCOL

Before doing ANY work in this directory tree:

1. **Read, in order:**
   - `MEMORY.md` — durable facts (product, verified numbers, founders, taste, infra)
   - `SESSION_STATE.md` — active tasks + resume checklists
   - `LOGS.md` — recent task history (skim top entries)
2. If working in `wumi-health-launchpad/`, also read `wumi-health-launchpad/docs/SESSION_STATE.md`.
3. **After completing ANY task, automatically and without being asked:**
   - Update `SESSION_STATE.md` (mark done, promote next steps)
   - Append to `LOGS.md` (date · task · result · commits)
   - Amend `MEMORY.md` only for durable facts/lessons
4. Never fabricate numbers. Claims trace to `vault/02_verification/VERIFIED_FACTS.md` (decks) or `wumi-health-launchpad/docs/BUILD_FACTS.md` (site).

## Project surfaces
- `vault/` — investor deck program (5 regional decks final, verified facts financials).
- `wumi-health-launchpad/` — wumihealth.com (Vercel; React+Vite+Tailwind v3+shadcn;
  push to main auto-deploys; Supabase backend; theme dark-default).

Full context lives in `AGENTS.md` (same protocol) — defer to it for project specifics.
