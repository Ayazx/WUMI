#!/usr/bin/env node
/**
 * Safely parses `=== FILE: <relative-path> ===` ... `=== END FILE ===` blocks
 * from /Users/mac/Founder-OS/WUMI/browser-dev-package/inbox/*.{txt,md}
 * and writes them into the exact allowlisted Wumi Health product directories.
 *
 * Usage:
 *   node /Users/mac/Founder-OS/WUMI/browser-dev-package/apply-inbox.mjs --dry-run
 *   node /Users/mac/Founder-OS/WUMI/browser-dev-package/apply-inbox.mjs
 */
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join, normalize, resolve } from "node:path";

const ROOT = "/Users/mac/Founder-OS/WUMI";
const INBOX = join(ROOT, "browser-dev-package", "inbox");
const DRY_RUN = process.argv.includes("--dry-run");

const ALLOWED_PREFIXES = [
  "wumi-health/supabase/migrations/",
  "wumi-health/supabase/tests/",
  "wumi-health/scripts/",
  "wumi-health/lib/",
  "wumi-health/test/",
  "wumi-platform/apps/hospital-web/src/",
  "wumi-platform/apps/hospital-web/tests/",
  "wumi-platform/apps/hospital-web/scripts/",
];

const BLOCKED_PATTERNS = [
  /(^|\/)\.env/i,
  /supabase\/seed\.sql$/i,
  /wumi-health-launchpad\//i,
  /\.\./,
];

function isAllowedPath(relPath) {
  const clean = normalize(relPath).replace(/^\/+/, "");
  if (BLOCKED_PATTERNS.some((rx) => rx.test(clean))) return false;
  return ALLOWED_PREFIXES.some((prefix) => clean.startsWith(prefix));
}

export function extractBlocks(text) {
  const blocks = [];
  const rx = /^===\s*FILE:\s*(.+?)\s*===\r?\n([\s\S]*?)^===\s*END FILE\s*===/gm;
  for (const m of text.matchAll(rx)) {
    const relPath = m[1].trim().replace(/^`+|`+$/g, "");
    let content = m[2];
    // Strip accidental outer markdown fence if a browser AI wrapped the file inside ```lang ... ```
    const fence = content.match(/^```[a-zA-Z0-9_-]*\r?\n([\s\S]*?)\r?\n```\r?\n?$/);
    if (fence) content = fence[1] + "\n";
    blocks.push({ relPath, content });
  }
  return blocks;
}

// Built-in self-test
const sample = [
  "=== FILE: wumi-health/lib/features/test/ok.dart ===",
  "final x = 1;",
  "=== END FILE ===",
  "=== FILE: wumi-health-launchpad/public/home.html ===",
  "blocked",
  "=== END FILE ===",
  "=== FILE: ../../etc/passwd ===",
  "blocked",
  "=== END FILE ===",
].join("\n");
const parsed = extractBlocks(sample);
if (
  parsed.length !== 3 ||
  !isAllowedPath(parsed[0].relPath) ||
  isAllowedPath(parsed[1].relPath) ||
  isAllowedPath(parsed[2].relPath)
) {
  console.error("apply-inbox: SELF-TEST FAILED");
  process.exit(1);
}

if (!existsSync(INBOX)) {
  console.log("apply-inbox: inbox directory empty (self-test PASS)");
  process.exit(0);
}

const inboxFiles = readdirSync(INBOX)
  .filter((f) => /\.(txt|md)$/i.test(f) && !f.startsWith("README"))
  .sort();

if (inboxFiles.length === 0) {
  console.log("apply-inbox: no .txt/.md files in browser-dev-package/inbox/ (self-test PASS)");
  process.exit(0);
}

let written = 0;
let rejected = 0;

for (const file of inboxFiles) {
  const fullInbox = join(INBOX, file);
  const blocks = extractBlocks(readFileSync(fullInbox, "utf8"));
  console.log(`\nReading ${file}: ${blocks.length} file block(s) found`);
  for (const { relPath, content } of blocks) {
    if (!isAllowedPath(relPath)) {
      console.error(`  BLOCKED disallowed target path: ${relPath}`);
      rejected++;
      continue;
    }
    const target = resolve(ROOT, relPath);
    if (!target.startsWith(ROOT + "/")) {
      console.error(`  BLOCKED root escape: ${relPath}`);
      rejected++;
      continue;
    }
    if (DRY_RUN) {
      console.log(`  [DRY-RUN] would write ${relPath} (${content.length} bytes)`);
    } else {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, content, "utf8");
      console.log(`  WROTE ${relPath} (${content.length} bytes)`);
    }
    written++;
  }
}

console.log(`\napply-inbox: ${DRY_RUN ? "dry-run checked" : "applied"} ${written} file(s), rejected ${rejected}.`);
if (rejected > 0) process.exit(1);
