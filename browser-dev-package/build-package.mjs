#!/usr/bin/env node
/**
 * Generates /Users/mac/Founder-OS/WUMI/browser-dev-package/upload/
 * Fresh, self-contained, zero-secret engineering context files for uploading to
 * Claude (browser), ChatGPT (browser), and Google AI Pro / Gemini (browser)
 * with zero GitHub connection required.
 *
 * Re-run anytime after new commits:
 *   node /Users/mac/Founder-OS/WUMI/browser-dev-package/build-package.mjs
 */
import { readFileSync, writeFileSync, readdirSync, mkdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = "/Users/mac/Founder-OS/WUMI";
const OUT = join(ROOT, "browser-dev-package", "upload");
const INBOX = join(ROOT, "browser-dev-package", "inbox");
const HEALTH = join(ROOT, "wumi-health");
const WEB = join(ROOT, "wumi-platform", "apps", "hospital-web");

mkdirSync(OUT, { recursive: true });
mkdirSync(INBOX, { recursive: true });

function readSafe(p, maxLines = null) {
  const txt = readFileSync(p, "utf8");
  if (!maxLines) return txt;
  const lines = txt.split("\n");
  if (lines.length <= maxLines) return txt;
  return lines.slice(0, maxLines).join("\n") + `\n... [truncated at ${maxLines} lines; full file has ${lines.length} lines]\n`;
}

function listFiles(dir, extFilter = null) {
  const results = [];
  function walk(d) {
    for (const entry of readdirSync(d, { withFileTypes: true })) {
      if (entry.name.startsWith(".") || entry.name === "node_modules" || entry.name === ".next") continue;
      const full = join(d, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (!extFilter || extFilter.test(entry.name)) results.push(full);
    }
  }
  walk(dir);
  return results.sort();
}

// ---------------------------------------------------------------------------
// 00_MASTER_ENGINEERING_RULES.md
// ---------------------------------------------------------------------------
const constitution = readSafe(
  join(ROOT, "wumi-engineering-docs", "02-engineering-constitution", "07-UI-UX-BRAND-MOTION-AND-PARITY-RULES.md"),
);

const masterRules = `# WUMI HEALTH — MASTER ENGINEERING RULES & OUTPUT FORMAT (UPLOAD TO ALL 3 BROWSER AIs)

> Upload this file to **Claude**, **ChatGPT**, and **Google AI Pro (Gemini)** as permanent project knowledge (or paste into System / Custom Instructions).
> Generated directly from live Wumi Health repositories on ${new Date().toISOString().slice(0, 10)}.

---

## 1. STRICT MULTI-FILE OUTPUT FORMAT (MANDATORY FOR AUTO-APPLY)

Every time you produce code, emit **COMPLETE, DROP-IN FILES** (never partial ellipses like \`// ... rest of file\`) wrapped in this exact delimiter so our local \`apply-inbox.mjs\` script writes every file automatically in 1 second:

\`\`\`text
=== FILE: wumi-health/supabase/migrations/20261202000217_example.sql ===
-- full file content here
=== END FILE ===

=== FILE: wumi-platform/apps/hospital-web/src/components/example.tsx ===
// full file content here
=== END FILE ===
\`\`\`

**Allowed Path Prefixes ONLY:**
- \`wumi-health/supabase/migrations/...\`
- \`wumi-health/supabase/tests/...\`
- \`wumi-health/scripts/...\`
- \`wumi-health/lib/...\`
- \`wumi-health/test/...\`
- \`wumi-platform/apps/hospital-web/src/...\`
- \`wumi-platform/apps/hospital-web/tests/...\`
- \`wumi-platform/apps/hospital-web/scripts/...\`

**NEVER** output edits to \`.env*\`, \`wumi-health/supabase/seed.sql\`, or \`wumi-health-launchpad/\`.

---

## 2. NON-NEGOTIABLE SECURITY & ARCHITECTURE INVARIANTS

### Postgres / Supabase Backend (\`wumi-health/supabase/\`)
1. Every new table MUST have:
   - \`ENABLE ROW LEVEL SECURITY;\` and \`FORCE ROW LEVEL SECURITY;\`
   - \`REVOKE ALL ON TABLE public.<tbl> FROM PUBLIC, anon, authenticated;\` + minimal \`GRANT SELECT\` to \`authenticated\` (mutations ONLY via \`SECURITY DEFINER\` RPCs).
   - Immutable audit trigger: \`AFTER INSERT OR UPDATE OR DELETE ON public.<tbl> FOR EACH ROW EXECUTE FUNCTION authz.audit_row();\`
   - Write rate-limit trigger: \`BEFORE INSERT OR UPDATE ON public.<tbl> FOR EACH ROW EXECUTE FUNCTION authz.rate_limit_write();\`
2. Every \`public.api_*\` RPC MUST have:
   - \`LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = ''\`
   - \`PERFORM authz.rate_limit('clinical_read', 600, 3600);\` (or \`'clinical_write', 120, 3600\`) **directly in the function body** (required by \`read_limits_coverage_test.sql\`!).
   - \`REVOKE ALL ON FUNCTION ... FROM PUBLIC, anon; GRANT EXECUTE ON FUNCTION ... TO authenticated;\`
   - Zero-leak authority-first checks: check \`v_uid := (SELECT auth.uid())\` (\`'not_authenticated'\`), \`authz.is_active(v_uid)\` (\`'not_authorized'\`), and facility/patient authorization BEFORE existence checks!
   - Always resolve patient IDs through \`public.patient_root(p_patient_id)\`.
   - Note: \`authz.has_patient_access(p_patient_id, p_category)\` takes a category text such as \`'encounters'\`, \`'labs'\`, \`'prescriptions'\`, or \`NULL\`.

### Next.js 16 / React 19 Webapp (\`wumi-platform/apps/hospital-web/\`)
1. **Zero raw hex colors (\`#...\`) or hardcoded Tailwind palette utilities** (\`bg-emerald-500\`, \`text-white\`, \`bg-black\`, etc.) anywhere outside \`src/app/globals.css\`. Use semantic tokens ONLY (\`bg-canvas\`, \`bg-raised\`, \`bg-surface\`, \`text-ink\`, \`text-ink-2\`, \`text-ink-3\`, \`border-line\`, \`border-line-strong\`, \`bg-accent\`, \`text-accent\`, \`text-accent-fg\`, \`bg-accent-surface\`, \`text-danger\`, \`bg-danger-surface\`, \`text-warn\`, \`bg-warn-surface\`, \`text-success\`, \`bg-success-surface\`).
2. **Zero \`<title>\` inside inline \`<svg>\`** (triggers React 19 hydration error \`#418\`). Always use \`aria-label\` / \`aria-hidden="true"\` or \`<desc>\`.
3. **Every modal backdrop/dialog MUST mount via \`createPortal(..., document.body)\`** so \`<MotionEnter>\` CSS transforms never trap \`position: fixed\`.
4. **Zero PHI in \`console.*\`** (enforced by \`check-phi-logs.mjs\`).
5. **Zero \`.vercel.app\` URLs**, zero legacy polyline \`W\` logos (use \`<WumiLogo variant="mark" | "full" />\`), zero 4-theme \`ThemeToggle\` on \`/login*\` or \`/register*\`.
6. **Every client chunk MUST stay \`<= 250,000\` raw bytes** (prefer zero-dependency pure SVG + Tailwind over heavy packages).
7. **Every screen MUST pass \`axe-core\` WCAG 2.2 AA across ALL 4 themes** (\`dark\`, \`light\`, \`sky\`, \`navy\`).

### Flutter Mobile App (\`wumi-health/lib/\`)
1. **Zero \`Color(0x...)\` raw hex literals in \`lib/features/\`** — pull exclusively from \`Theme.of(context).colorScheme\` and \`Theme.of(context).extension<WumiColors>()\`.
2. **Zero \`print(\` calls** anywhere in \`lib/\`.
3. **Zero \`.vercel.app\` URLs** anywhere in \`lib/\`.
4. Wrap cards/sections in \`WumiAnimatedEntrance\` (\`lib/core/motion/wumi_motion.dart\`) which honors \`MediaQuery.disableAnimationsOf(context)\`.
5. Every new panel wired into existing home/worklist screens MUST accept \`bool silentOnError = false\` (defaulting to \`true\` on home screens) so existing isolated widget tests stay 100% green, and MUST pass \`360×640\` overflow widget tests in both light and dark themes.

---

## 3. FULL CONSTITUTION 07 (VERBATIM)

${constitution}
`;

writeFileSync(join(OUT, "00_MASTER_ENGINEERING_RULES.md"), masterRules, "utf8");

// ---------------------------------------------------------------------------
// 01_BACKEND_SQL_AND_RPC_CONTRACT.md
// ---------------------------------------------------------------------------
const migDir = join(HEALTH, "supabase", "migrations");
const migFiles = readdirSync(migDir).filter((f) => f.endsWith(".sql")).sort();

// Extract all public.api_* and authz.* function signatures across all migrations (latest definition wins)
const rpcMap = new Map();
const authzMap = new Map();
const tableSet = new Set();

for (const f of migFiles) {
  const txt = readFileSync(join(migDir, f), "utf8");
  for (const m of txt.matchAll(/CREATE\s+(?:OR\s+REPLACE\s+)?FUNCTION\s+(public\.api_[a-z0-9_]+\s*\([^)]*\)\s*RETURNS\s+[^\n;]+)/gi)) {
    const sig = m[1].replace(/\s+/g, " ").trim();
    const fnName = sig.split("(")[0].trim();
    rpcMap.set(fnName, `${sig}  -- (${f})`);
  }
  for (const m of txt.matchAll(/CREATE\s+(?:OR\s+REPLACE\s+)?FUNCTION\s+(authz\.[a-z0-9_]+\s*\([^)]*\)\s*RETURNS\s+[^\n;]+)/gi)) {
    const sig = m[1].replace(/\s+/g, " ").trim();
    const fnName = sig.split("(")[0].trim();
    authzMap.set(fnName, `${sig}  -- (${f})`);
  }
  for (const m of txt.matchAll(/CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?(public\.[a-z0-9_]+)/gi)) {
    tableSet.add(m[1].toLowerCase());
  }
}

const refMig0216 = readSafe(join(migDir, "20261202000216_clinical_referrals.sql"));
const refTest0216 = readSafe(join(HEALTH, "supabase", "tests", "clinical_referrals_test.sql"));

const backendDoc = `# WUMI HEALTH — LIVE BACKEND SQL, SCHEMA & RPC CONTRACT

> Upload to **ChatGPT**, **Claude**, and **Gemini** when writing SQL migrations, pgTAP tests, Webapp RPC calls, or Flutter repositories.
> Extracted live from \`wumi-health/supabase/migrations/\` (**${migFiles.length}** migrations, **${rpcMap.size}** \`public.api_*\` RPCs, **${tableSet.size}** public tables).

---

## 1. SEEDED DEV PERSONAS & DETERMINISTIC IDS (FOR pgTAP & DEMO SEEDS)

| Persona | Email | \`auth.users.id\` | Facility / Patient ID |
|---|---|---|---|
| Dev Patient | \`patient@wumihealth.dev\` | \`d0000000-0000-0000-0000-000000000001\` | Patient \`e0000000-0000-0000-0000-0000000000d1\` |
| Doctor | \`doctor@wumihealth.dev\` | \`d0000000-0000-0000-0000-000000000002\` | Clinic \`00000000-0000-0000-0000-0000000000c1\` |
| Nurse | \`nurse@wumihealth.dev\` | \`d0000000-0000-0000-0000-000000000003\` | Clinic \`00000000-0000-0000-0000-0000000000c1\` |
| Lab Tech | \`lab.tech@wumihealth.dev\` | \`d0000000-0000-0000-0000-000000000004\` | Lab \`00000000-0000-0000-0000-0000000000fa\` |
| Pharmacist | \`pharmacist@wumihealth.dev\` | \`d0000000-0000-0000-0000-000000000006\` | Pharmacy \`00000000-0000-0000-0000-0000000000fb\` |
| Clinic Admin | \`clinic.admin@wumihealth.dev\` | \`d0000000-0000-0000-0000-000000000007\` | Clinic \`00000000-0000-0000-0000-0000000000c1\` |
| Hospital Admin | \`hospital.admin@wumihealth.dev\` | \`d0000000-0000-0000-0000-000000000008\` | Clinic \`00000000-0000-0000-0000-0000000000c1\` |
| Super Admin | \`superadmin@wumihealth.dev\` | \`d0000000-0000-0000-0000-000000000009\` | Platform (\`facility_id IS NULL\`) |

Next migration timestamp prefix: \`20261202000220_<snake_case>.sql\` (increment from latest migration).

---

## 1B. CORE TABLE COLUMN QUICK-REFERENCE (EXACT LIVE POSTGRES SCHEMA)
- **\`public.consents\`**: \`id, patient_id, grantee_type ('provider'|'facility'), grantee_user_id, grantee_facility_id, scope ('whole'|'category'), category ('labs'|'prescriptions'|'encounters'|'imaging'), status ('draft'|'proposed'|'active'|'rejected'|'inactive'|'entered-in-error'), expires_at, granted_by, created_at, fhir_extensions, purpose ('records.share'|'identity.verify'), access_level ('read_only'|'read_write'), revoked_at, revoked_by, revocation_reason\`
  - Active facility consent check: \`c.patient_id = v_root AND c.grantee_type = 'facility' AND c.grantee_facility_id = p_facility_id AND c.status = 'active' AND c.revoked_at IS NULL AND (c.expires_at IS NULL OR c.expires_at > now())\`
- **\`public.patient_relationships\`** (backed by \`authz.is_patient_proxy(p_patient_id)\`, RLS + audit + write-rate triggers ALREADY attached!): \`id, patient_id, proxy_user_id, relationship text, status ('active'|'inactive'), created_at\`.
  - \`authz.is_patient_proxy(p_patient_id)\` returns \`EXISTS (SELECT 1 FROM public.patient_relationships r WHERE r.patient_id = p_patient_id AND r.proxy_user_id = (SELECT auth.uid()) AND r.status = 'active')\`.
  - \`public.api_get_patient_health_analytics(p_patient_id, p_days)\` checks \`v_is_self OR v_is_proxy OR authz.has_patient_access(v_root, NULL)\`, emits AUDIT-02 \`READ\` on \`('patients', v_root)\` when \`NOT v_is_self\`, and returns \`{ patient_id, window_days, summary, vitals, lab_trends, privacy_pulse }\`.
- **\`public.encounters\`**: facility column is \`organization_id\` (uuid REFERENCES \`public.facilities(id)\`); exclude \`status = 'entered-in-error'\`.
- **\`public.facility_memberships\`**: \`id, user_id, facility_id, role, created_at, valid_from, valid_until\` (active: \`valid_from <= now() AND (valid_until IS NULL OR valid_until > now())\`; roles: \`doctor, nurse, lab_technician, lab_admin, pharmacist, clinic_admin, hospital_admin, super_admin\`).
- **\`public.patients\`**: \`id, user_id, app_id, card_token, given_name, family_name, gender, birth_date, managing_organization, merged_into, merged_at, merged_by, record_sharing_posture ('private'|'open')\`. (Note: \`patients_merge_shape_check\` requires \`merged_into\`, \`merged_at\`, AND \`merged_by\` to be all NULL or all NOT NULL!)
- **\`public.facilities\`**: \`id, name, type, status, timezone, organization_id\`.

---

## 2. ALL PUBLIC TABLES (${tableSet.size})

\`\`\`text
${Array.from(tableSet).sort().join("\n")}
\`\`\`

---

## 3. ALL \`authz.*\` SECURITY HELPERS (${authzMap.size})

\`\`\`sql
${Array.from(authzMap.values()).sort().join("\n")}
\`\`\`

---

## 4. ALL \`public.api_*\` RPC SIGNATURES (${rpcMap.size})

\`\`\`sql
${Array.from(rpcMap.values()).sort().join("\n")}
\`\`\`

---

## 5. GOLDEN REFERENCE MIGRATION (\`20261202000216_clinical_referrals.sql\`)
Follow this EXACT pattern for every new migration (RLS, audit trigger, rate-limit trigger, 0-leak authority-first RPCs):

\`\`\`sql
${refMig0216}
\`\`\`

---

## 6. GOLDEN REFERENCE pgTAP TEST SUITE (\`clinical_referrals_test.sql\`)

\`\`\`sql
${refTest0216}
\`\`\`
`;

writeFileSync(join(OUT, "01_BACKEND_SQL_AND_RPC_CONTRACT.md"), backendDoc, "utf8");

// ---------------------------------------------------------------------------
// 02_WEB_CLINIC_OS_AND_PATIENT_PORTAL_KIT.md
// ---------------------------------------------------------------------------
const webFiles = listFiles(join(WEB, "src"), /\.(ts|tsx|css)$/).map((p) => relative(WEB, p));
const webRoutes = webFiles.filter((f) => f.endsWith("page.tsx") || f.endsWith("route.ts"));
const webComponents = webFiles.filter((f) => f.startsWith("src/components/"));
const webLibs = webFiles.filter((f) => f.startsWith("src/lib/"));

const pkgJson = readSafe(join(WEB, "package.json"));
const globalsCss = readSafe(join(WEB, "src", "app", "globals.css"), 240);
const middlewareTs = readSafe(join(WEB, "src", "middleware.ts"));
const supabaseServerTs = readSafe(join(WEB, "src", "lib", "supabase", "server.ts"));
const errorsTs = readSafe(join(WEB, "src", "lib", "errors.ts"), 120);
const chartsIndex = readSafe(join(WEB, "src", "components", "charts", "index.ts"));
const wumiLogoTsx = readSafe(join(WEB, "src", "components", "brand", "wumi-logo.tsx"));
const motionEnterTsx = readSafe(join(WEB, "src", "components", "motion", "motion-enter.tsx"));
const statusBadgeTsx = readSafe(join(WEB, "src", "components", "ui", "status-badge.tsx"));
const referralModalTsx = readSafe(join(WEB, "src", "components", "clinical-referral-modal.tsx"));

const webDoc = `# WUMI HEALTH — WEBAPP ARCHITECTURE, SEMANTIC TOKENS & COMPONENT KIT

> Upload to **Claude** and **ChatGPT** when building Next.js 16 / React 19 UI features, Server Actions, API routes, or Playwright E2E specs inside \`wumi-platform/apps/hospital-web/\`.

---

## 1. \`package.json\`

\`\`\`json
${pkgJson}
\`\`\`

---

## 2. ALL LIVE ROUTES (${webRoutes.length})

\`\`\`text
${webRoutes.join("\n")}
\`\`\`

---

## 3. SHARED COMPONENTS (${webComponents.length}) & LIB UTILITIES (${webLibs.length})

### Components
\`\`\`text
${webComponents.join("\n")}
\`\`\`

### Lib Utilities
\`\`\`text
${webLibs.join("\n")}
\`\`\`

---

## 4. SEMANTIC CSS DESIGN TOKENS (\`src/app/globals.css\` — ALL 4 THEMES)
**NEVER use raw hex or Tailwind palette colors outside \`globals.css\`. Use ONLY these semantic classes!**

\`\`\`css
${globalsCss}
\`\`\`

---

## 5. CORE SERVER & AUTH PATTERNS

### \`src/lib/supabase/server.ts\`
\`\`\`ts
${supabaseServerTs}
\`\`\`

### \`src/middleware.ts\`
\`\`\`ts
${middlewareTs}
\`\`\`

### \`src/lib/errors.ts\` (excerpt)
\`\`\`ts
${errorsTs}
\`\`\`

---

## 6. REUSABLE BRAND, MOTION, CHART & UI PRIMITIVES

### \`src/components/charts/index.ts\`
\`\`\`ts
${chartsIndex}
\`\`\`

### \`src/components/brand/wumi-logo.tsx\`
\`\`\`tsx
${wumiLogoTsx}
\`\`\`

### \`src/components/motion/motion-enter.tsx\`
\`\`\`tsx
${motionEnterTsx}
\`\`\`

### \`src/components/ui/status-badge.tsx\`
\`\`\`tsx
${statusBadgeTsx}
\`\`\`

---

## 7. GOLDEN REFERENCE PORTAL MODAL + SERVER ACTION COMPONENT (\`src/components/clinical-referral-modal.tsx\`)
Follow this exact \`createPortal(..., document.body)\` + semantic-token + accessibility pattern for modals:

\`\`\`tsx
${referralModalTsx}
\`\`\`
`;

writeFileSync(join(OUT, "02_WEB_CLINIC_OS_AND_PATIENT_PORTAL_KIT.md"), webDoc, "utf8");

// ---------------------------------------------------------------------------
// 03_FLUTTER_MOBILE_ARCHITECTURE_KIT.md
// ---------------------------------------------------------------------------
const flutterFeatures = readdirSync(join(HEALTH, "lib", "features"), { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

const pubspecYaml = readSafe(join(HEALTH, "pubspec.yaml"), 120);
const wumiLogoDart = readSafe(join(HEALTH, "lib", "core", "widgets", "wumi_logo.dart"));
const wumiMotionDart = readSafe(join(HEALTH, "lib", "core", "motion", "wumi_motion.dart"));
const appThemeExtDart = readSafe(join(HEALTH, "lib", "core", "theme", "app_theme_extension.dart"), 140);
const refModelsDart = readSafe(join(HEALTH, "lib", "features", "referrals", "referral_models.dart"));
const refRepoDart = readSafe(join(HEALTH, "lib", "features", "referrals", "referral_repository.dart"));
const refProvidersDart = readSafe(join(HEALTH, "lib", "features", "referrals", "referral_providers.dart"));
const refPanelDart = readSafe(join(HEALTH, "lib", "features", "referrals", "widgets", "referrals_panel.dart"), 180);
const refTestDart = readSafe(join(HEALTH, "test", "features", "referrals", "referrals_test.dart"), 140);

const flutterDoc = `# WUMI HEALTH — FLUTTER MOBILE ARCHITECTURE & PARITY KIT

> Upload to **Google AI Pro (Gemini 2.5 Pro)** and **Claude** when building Flutter mobile features, Riverpod providers, theme-token widgets, or unit/widget tests inside \`wumi-health/lib/\` and \`wumi-health/test/\`.

---

## 1. \`pubspec.yaml\` (Key Dependencies)

\`\`\`yaml
${pubspecYaml}
\`\`\`

---

## 2. ALL 26 FLUTTER FEATURE MODULES (\`lib/features/\`)

\`\`\`text
${flutterFeatures.join("\n")}
\`\`\`

---

## 3. THEME, BRAND & MOTION PRIMITIVES

### \`lib/core/theme/app_theme_extension.dart\` (excerpt)
\`\`\`dart
${appThemeExtDart}
\`\`\`

### \`lib/core/widgets/wumi_logo.dart\`
\`\`\`dart
${wumiLogoDart}
\`\`\`

### \`lib/core/motion/wumi_motion.dart\`
\`\`\`dart
${wumiMotionDart}
\`\`\`

---

## 4. GOLDEN REFERENCE FEATURE MODULE (\`lib/features/referrals/\`)
Match this EXACT Riverpod + \`SupabaseClient\` + zero-hex + \`WumiAnimatedEntrance\` + \`silentOnError\` + \`360×640\` test pattern!

### \`lib/features/referrals/referral_models.dart\`
\`\`\`dart
${refModelsDart}
\`\`\`

### \`lib/features/referrals/referral_repository.dart\`
\`\`\`dart
${refRepoDart}
\`\`\`

### \`lib/features/referrals/referral_providers.dart\`
\`\`\`dart
${refProvidersDart}
\`\`\`

### \`lib/features/referrals/widgets/referrals_panel.dart\` (excerpt)
\`\`\`dart
${refPanelDart}
\`\`\`

### \`test/features/referrals/referrals_test.dart\` (excerpt)
\`\`\`dart
${refTestDart}
\`\`\`
`;

writeFileSync(join(OUT, "03_FLUTTER_MOBILE_ARCHITECTURE_KIT.md"), flutterDoc, "utf8");

// ---------------------------------------------------------------------------
// 04_WAVE5_PARALLEL_TASK_PROMPTS.md (Ready to paste into all 3 browser AIs NOW!)
// ---------------------------------------------------------------------------
const wave5Prompts = `# WAVE 5 — 3 PARALLEL BROWSER DEV PROMPTS (LOCKED SHARED CONTRACT FOR MIGRATION \`0217\`)

> All 3 browser AIs (**ChatGPT**, **Claude**, **Gemini**) share the **EXACT SAME \`0217\` SQL/JSON contract below**, so you can paste all 3 prompts at the exact same moment and get 3× parallel engineering output!
> When each finishes, copy its full response into:
> - \`browser-dev-package/inbox/chatgpt.txt\`
> - \`browser-dev-package/inbox/claude.txt\`
> - \`browser-dev-package/inbox/gemini.txt\`
> Then tell Antigravity: **"apply browser inbox & verify"**!

---

## SHARED LOCKED CONTRACT — MIGRATION \`20261202000217_chronic_care_plans.sql\`

**Table:** \`public.chronic_care_plans\`
- \`id uuid PRIMARY KEY DEFAULT gen_random_uuid()\`
- \`patient_id uuid NOT NULL REFERENCES public.patients(id)\`
- \`facility_id uuid NOT NULL REFERENCES public.facilities(id)\`
- \`authored_by uuid NOT NULL REFERENCES auth.users(id)\`
- \`title text NOT NULL\` (e.g. \`"Type 2 Diabetes Glycemic Control"\`, \`"Hypertension Blood Pressure Target"\`)
- \`condition_code text\` (ICD-10 e.g. \`'E11.9'\`, \`'I10'\`)
- \`category text NOT NULL CHECK (category IN ('diabetes', 'hypertension', 'cardiac', 'respiratory', 'renal', 'maternal', 'general'))\`
- \`status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'on_hold', 'completed', 'cancelled'))\`
- \`target_metric text NOT NULL\` (e.g. \`'HbA1c'\`, \`'Systolic BP'\`, \`'Fasting Glucose'\`, \`'Weight'\`)
- \`target_value text NOT NULL\` (e.g. \`'< 7.0 %'\`, \`'< 130/80 mmHg'\`)
- \`current_value text\` (latest clinician/patient logged progress e.g. \`'6.7 %'\`, \`'124/79 mmHg'\`)
- \`review_interval_days integer NOT NULL DEFAULT 30 CHECK (review_interval_days BETWEEN 7 AND 365)\`
- \`next_review_date date NOT NULL\`
- \`care_instructions text NOT NULL\` (≥10 chars)
- \`created_at timestamptz NOT NULL DEFAULT now()\`, \`updated_at timestamptz NOT NULL DEFAULT now()\`

**4 Exact RPCs:**
1. \`public.api_create_care_plan(p_patient_id uuid, p_facility_id uuid, p_title text, p_category text, p_target_metric text, p_target_value text, p_care_instructions text, p_condition_code text DEFAULT NULL, p_current_value text DEFAULT NULL, p_review_interval_days integer DEFAULT 30, p_next_review_date date DEFAULT NULL) RETURNS uuid\`
2. \`public.api_list_patient_care_plans(p_patient_id uuid, p_facility_id uuid DEFAULT NULL) RETURNS jsonb\` — returns JSONB array of plan objects with keys: \`id, patient_id, facility_id, facility_name, authored_by_name, title, condition_code, category, status, target_metric, target_value, current_value, review_interval_days, next_review_date, care_instructions, is_overdue, created_at, updated_at\`.
3. \`public.api_list_my_care_plans() RETURNS jsonb\` — patient self-read returning the exact same JSONB object array shape for caller's own patient row (or \`'[]'::jsonb\`).
4. \`public.api_update_care_plan(p_plan_id uuid, p_facility_id uuid, p_status text DEFAULT NULL, p_current_value text DEFAULT NULL, p_next_review_date date DEFAULT NULL, p_care_instructions text DEFAULT NULL) RETURNS jsonb\` — returns updated JSONB plan object.

---

## TAB 1 — PASTE INTO CHATGPT (SQL Migration \`0217\` + Demo Seed + 20+ pgTAP Tests)
**Upload files:** \`00_MASTER_ENGINEERING_RULES.md\` + \`01_BACKEND_SQL_AND_RPC_CONTRACT.md\`

\`\`\`text
You are the Principal Postgres & Security Engineer for Wumi Health.
Follow every rule in 00_MASTER_ENGINEERING_RULES.md and match the exact style of 20261202000216_clinical_referrals.sql in 01_BACKEND_SQL_AND_RPC_CONTRACT.md.

Build the Chronic Care Plans backend (Migration 0217) using the EXACT locked table & 4-RPC contract:
1. wumi-health/supabase/migrations/20261202000217_chronic_care_plans.sql
   - Table public.chronic_care_plans with RLS + FORCE RLS + REVOKE ALL + SELECT policy (patient self via authz.is_patient_self(patient_id) OR authorized facility staff via authz.has_facility_access(facility_id))
   - Attach BOTH authz.audit_row() AFTER trigger AND authz.rate_limit_write() BEFORE trigger
   - Implement all 4 VOLATILE SECURITY DEFINER SET search_path = '' RPCs:
     * api_create_care_plan(p_patient_id, p_facility_id, p_title, p_category, p_target_metric, p_target_value, p_care_instructions, p_condition_code, p_current_value, p_review_interval_days, p_next_review_date) RETURNS uuid
     * api_list_patient_care_plans(p_patient_id, p_facility_id) RETURNS jsonb (includes computed boolean is_overdue: status = 'active' AND next_review_date < CURRENT_DATE; supports treating clinicians via authz.has_patient_access(v_root, 'encounters') OR patient self!)
     * api_list_my_care_plans() RETURNS jsonb
     * api_update_care_plan(p_plan_id, p_facility_id, p_status, p_current_value, p_next_review_date, p_care_instructions) RETURNS jsonb
   - Each RPC MUST call PERFORM authz.rate_limit(...) directly in its body and REVOKE ALL FROM PUBLIC, anon; GRANT EXECUTE TO authenticated.
2. wumi-health/supabase/tests/chronic_care_plans_test.sql
   - Complete pgTAP suite (20+ assertions) testing schema, unauthenticated refusal, cross-tenant refusal, invalid category/status/interval refusal, create -> list -> update -> complete lifecycle, overdue flag, and patient self-read via api_list_my_care_plans().

Emit COMPLETE files using the exact === FILE: path === ... === END FILE === format. Zero ellipses, zero placeholders.
\`\`\`

---

## TAB 2 — PASTE INTO CLAUDE (Next.js 16 Web Clinic OS + Patient Portal Care Plans UI + E2E)
**Upload files:** \`00_MASTER_ENGINEERING_RULES.md\` + \`01_BACKEND_SQL_AND_RPC_CONTRACT.md\` + \`02_WEB_CLINIC_OS_AND_PATIENT_PORTAL_KIT.md\`

\`\`\`text
You are the Principal Frontend & Clinical UX Engineer for Wumi Health (Next.js 16, React 19, Tailwind v4).
Strictly obey ALL rules in 00_MASTER_ENGINEERING_RULES.md (zero raw hex/palette literals outside globals.css, zero <svg><title>, createPortal(..., document.body) for modals, zero PHI console logs, 4-theme WCAG 2.2 AA contrast).

Using the EXACT locked Migration 0217 RPC signatures (api_create_care_plan, api_list_patient_care_plans, api_list_my_care_plans, api_update_care_plan), create these 4 standalone, drop-in files:

1. wumi-platform/apps/hospital-web/src/components/care-plan-modal.tsx
   - Client modal ("New Care Plan" trigger + createPortal dialog with role="dialog", aria-modal="true", Escape close, focus restore).
   - Fields: Title, Category (diabetes/hypertension/cardiac/respiratory/renal/maternal/general), Condition ICD-10 (optional), Target Metric (e.g. HbA1c, Systolic BP), Target Value, Current Value, Review Interval Days (7-365), Next Review Date, Care Instructions (>=10 chars).
   - Calls an onSubmit Server Action passed via props; shows inline semantic error banner on failure.

2. wumi-platform/apps/hospital-web/src/components/care-plans-panel.tsx
   - Displays a patient's active & completed Chronic Care Plans for clinicians (with category badge, Target vs Current metric display in tabular-nums, Overdue warning badge when is_overdue=true, Next Review Date, quick status actions: Update Progress / Complete / Put On Hold wired via Server Action callback props).
   - 100% semantic tokens, crisp empty state, <MotionEnter> animation.

3. wumi-platform/apps/hospital-web/src/components/patient/patient-care-plans-card.tsx
   - Patient-facing read-only Care Plans & Goals tracker card for /patient and /patient/records (shows active goals, current vs target progress pill, next review countdown, clinician care instructions, facility attribution).

4. wumi-platform/apps/hospital-web/tests/care-plans.spec.ts
   - Playwright E2E spec testing clinician creating a Diabetes Care Plan on Dev Patient (/patients/e0000000-0000-0000-0000-0000000000d1), updating current value, verifying it appears in patient@wumihealth.dev's Patient Portal (/patient), and verifying 0 axe-core WCAG 2.2 AA violations.

Emit COMPLETE files using the exact === FILE: path === ... === END FILE === format. Zero ellipses, zero raw hex, zero <svg><title>.
\`\`\`

---

## TAB 3 — PASTE INTO GOOGLE AI PRO / GEMINI (Flutter Mobile Care Plans + Allergy Guard Parity)
**Upload files:** \`00_MASTER_ENGINEERING_RULES.md\` + \`01_BACKEND_SQL_AND_RPC_CONTRACT.md\` + \`03_FLUTTER_MOBILE_ARCHITECTURE_KIT.md\`

\`\`\`text
You are the Principal Flutter Mobile Engineer for Wumi Health (Flutter 3.44 / Dart 3.11 / Riverpod 3).
Strictly obey ALL rules in 00_MASTER_ENGINEERING_RULES.md and match lib/features/referrals/ in 03_FLUTTER_MOBILE_ARCHITECTURE_KIT.md:
- ZERO Color(0x...) raw hex literals in lib/features/ (use Theme.of(context).colorScheme & WumiColors).
- ZERO print() calls.
- Wrap panels in WumiAnimatedEntrance (lib/core/motion/wumi_motion.dart).
- Support silentOnError: true on home/worklist panels and verify 360x640 mobile viewport overflow-free rendering.

Build COMPLETE, analyzer-clean Flutter mobile parity for BOTH Chronic Care Plans (Migration 0217) AND Real-Time Prescribing Allergy Cross-Reactivity Safety:

1. wumi-health/lib/features/care_plans/care_plan_models.dart
   - Typed null-safe ClinicalCarePlan model matching the exact 0217 JSONB envelope (id, patientId, facilityId, facilityName, authoredByName, title, conditionCode, category, status, targetMetric, targetValue, currentValue, reviewIntervalDays, nextReviewDate, careInstructions, isOverdue, createdAt, updatedAt) + CarePlanCategory & CarePlanStatus enums.
2. wumi-health/lib/features/care_plans/care_plan_repository.dart
   - Wraps api_create_care_plan, api_list_patient_care_plans, api_list_my_care_plans, api_update_care_plan via SupabaseClient.
3. wumi-health/lib/features/care_plans/care_plan_providers.dart
   - Riverpod providers: carePlanRepositoryProvider, myCarePlansProvider, patientCarePlansProvider.
4. wumi-health/lib/features/care_plans/widgets/care_plans_card.dart
   - PatientCarePlansCard (for PatientHomeScreen, with silentOnError: true, target vs current goal chips, overdue warning badge, WumiAnimatedEntrance) + CreateCarePlanSheet modal bottom sheet for clinicians.
5. wumi-health/lib/features/clinician/data/prescription_safety_checker.dart
   - Pure Dart clinical prescribing safety engine matching our web engine: detects direct allergy matches + 5 cross-reactivity classes (beta-lactam/Penicillin, Sulfa/Sulfonamide, NSAID/Aspirin, Cephalosporin, Macrolide) + duplicate generic active therapy!
6. wumi-health/test/features/care_plans/care_plans_and_safety_test.dart
   - Comprehensive unit + 360x640 light/dark widget tests covering CarePlan JSON parsing, PatientCarePlansCard rendering with zero overflow, and all 5 allergy cross-reactivity + duplicate therapy test cases.

Emit COMPLETE files using the exact === FILE: path === ... === END FILE === format. Zero ellipses, zero raw hex, zero print().
\`\`\`
`;

writeFileSync(join(OUT, "04_WAVE5_PARALLEL_TASK_PROMPTS.md"), wave5Prompts, "utf8");

// ---------------------------------------------------------------------------
// 05_HOW_TO_UPLOAD_AND_APPLY.md
// ---------------------------------------------------------------------------
const guide = `# Wumi Health — 3-Browser Dev Package Quickstart

## Step 1 — Upload Once to Each Browser AI (Zero GitHub Required)

| Browser AI | Where to Upload | Files to Upload from \`browser-dev-package/upload/\` |
|---|---|---|
| **Claude (Browser)** | Create Project **"Wumi Web & Architecture"** | \`00_MASTER_ENGINEERING_RULES.md\`, \`01_BACKEND_SQL_AND_RPC_CONTRACT.md\`, \`02_WEB_CLINIC_OS_AND_PATIENT_PORTAL_KIT.md\` |
| **ChatGPT (Browser)** | Create Project / Custom GPT **"Wumi Backend & SQL"** | \`00_MASTER_ENGINEERING_RULES.md\`, \`01_BACKEND_SQL_AND_RPC_CONTRACT.md\`, \`02_WEB_CLINIC_OS_AND_PATIENT_PORTAL_KIT.md\` |
| **Google AI Pro / Gemini** | Create Gem **"Wumi Flutter & Parity"** | \`00_MASTER_ENGINEERING_RULES.md\`, \`01_BACKEND_SQL_AND_RPC_CONTRACT.md\`, \`03_FLUTTER_MOBILE_ARCHITECTURE_KIT.md\` |

*(Upload all 4 files to any of them if you want full cross-stack awareness — total combined size is tiny!)*

---

## Step 2 — Run All 3 in Parallel
Open \`04_WAVE5_PARALLEL_TASK_PROMPTS.md\` and paste:
- **Tab 1 prompt** → ChatGPT
- **Tab 2 prompt** → Claude
- **Tab 3 prompt** → Gemini

All 3 share the exact locked \`0217\` contract, so they generate compatible SQL, Web UI, and Flutter code **at the same time**.

---

## Step 3 — Drop Responses & Let Antigravity Apply + Wire + Verify + Ship
Save or paste each browser AI's output into:
- \`browser-dev-package/inbox/chatgpt.txt\`
- \`browser-dev-package/inbox/claude.txt\`
- \`browser-dev-package/inbox/gemini.txt\`

*(Or just paste them directly into chat here!)* Then say: **"apply browser inbox & verify"** — I will:
1. Run \`node browser-dev-package/apply-inbox.mjs\` (writes all \`=== FILE: ... ===\` blocks safely).
2. Wire any new panels into existing pages/actions.
3. Run ALL CI verification gates (\`pgTAP\`, \`flutter analyze/test\`, \`npm run lint\`, \`next build\`, \`client-bundles\`, \`playwright\` 4-theme WCAG 2.2 AA).
4. Auto-fix any edge cases, commit, push to \`main\`, deploy \`app.wumihealth.com\`, and refresh \`browser-dev-package/upload/\` with \`node browser-dev-package/build-package.mjs\`!
`;

writeFileSync(join(OUT, "05_HOW_TO_UPLOAD_AND_APPLY.md"), guide, "utf8");

// Print summary
const outFiles = readdirSync(OUT).sort();
let totalBytes = 0;
console.log("Generated browser-dev-package/upload/:");
for (const f of outFiles) {
  const sz = statSync(join(OUT, f)).size;
  totalBytes += sz;
  console.log(`  ${f.padEnd(44)} ${(sz / 1024).toFixed(1).padStart(7)} KB`);
}
console.log(`TOTAL: ${(totalBytes / 1024).toFixed(1)} KB (${outFiles.length} files)`);
