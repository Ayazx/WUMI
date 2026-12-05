# Wumi Health — 3-Browser Dev Package Quickstart

## Step 1 — Upload Once to Each Browser AI (Zero GitHub Required)

| Browser AI | Where to Upload | Files to Upload from `browser-dev-package/upload/` |
|---|---|---|
| **Claude (Browser)** | Create Project **"Wumi Web & Architecture"** | `00_MASTER_ENGINEERING_RULES.md`, `01_BACKEND_SQL_AND_RPC_CONTRACT.md`, `02_WEB_CLINIC_OS_AND_PATIENT_PORTAL_KIT.md` |
| **ChatGPT (Browser)** | Create Project / Custom GPT **"Wumi Backend & SQL"** | `00_MASTER_ENGINEERING_RULES.md`, `01_BACKEND_SQL_AND_RPC_CONTRACT.md`, `02_WEB_CLINIC_OS_AND_PATIENT_PORTAL_KIT.md` |
| **Google AI Pro / Gemini** | Create Gem **"Wumi Flutter & Parity"** | `00_MASTER_ENGINEERING_RULES.md`, `01_BACKEND_SQL_AND_RPC_CONTRACT.md`, `03_FLUTTER_MOBILE_ARCHITECTURE_KIT.md` |

*(Upload all 4 files to any of them if you want full cross-stack awareness — total combined size is tiny!)*

---

## Step 2 — Run All 3 in Parallel
Open `04_WAVE5_PARALLEL_TASK_PROMPTS.md` and paste:
- **Tab 1 prompt** → ChatGPT
- **Tab 2 prompt** → Claude
- **Tab 3 prompt** → Gemini

All 3 share the exact locked `0217` contract, so they generate compatible SQL, Web UI, and Flutter code **at the same time**.

---

## Step 3 — Drop Responses & Let Antigravity Apply + Wire + Verify + Ship
Save or paste each browser AI's output into:
- `browser-dev-package/inbox/chatgpt.txt`
- `browser-dev-package/inbox/claude.txt`
- `browser-dev-package/inbox/gemini.txt`

*(Or just paste them directly into chat here!)* Then say: **"apply browser inbox & verify"** — I will:
1. Run `node browser-dev-package/apply-inbox.mjs` (writes all `=== FILE: ... ===` blocks safely).
2. Wire any new panels into existing pages/actions.
3. Run ALL CI verification gates (`pgTAP`, `flutter analyze/test`, `npm run lint`, `next build`, `client-bundles`, `playwright` 4-theme WCAG 2.2 AA).
4. Auto-fix any edge cases, commit, push to `main`, deploy `app.wumihealth.com`, and refresh `browser-dev-package/upload/` with `node browser-dev-package/build-package.mjs`!
