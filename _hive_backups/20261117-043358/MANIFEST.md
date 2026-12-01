# WUMI HIVE — preservation manifest

Created 2026-11-17 before any HIVE modification. Timestamped, never overwritten.

| Repo | Working HEAD | Backup | Verification |
|---|---|---|---|
| wumi-health | 75c8592 | mirror + working tree | `git fsck` 0 errors, 8827/8827 files, restore clone OK |
| wumi-platform | 1031d41 | mirror + working tree | `git fsck` 0 errors, 197/197 files |
| wumi-health-launchpad | 6ba6982 | mirror + working tree incl. 17 uncommitted changes and untracked files | `git fsck` 0 errors, 422/422 files, sha256 of `src/pages/Index.tsx` matches |

Production website: `wumihealth.com` → Vercel `wumi-health-launchpad-kgzfgt0eb-mcorpltc.vercel.app`, status Ready, created 2026-11-17 03:01 PKT.
Route baseline (`website-baseline/*.html`, sha256 first 12): home 5f4b5b38d0e4 · security 652c69020380 · about 763e0799abb5 · contact 3b66e043da72 · request-demo b0db8f5b124b. `/signin` returns 404 and is not a public page.
Visual baseline: desktop home/security/about/contact and mobile home/security PNGs in `website-baseline/`.

Restore: `git clone <repo>.git <target>` for history; copy `<repo>/` working tree over it to recover uncommitted/untracked state. No secrets are stored in this backup.

Freeze rule: existing public pages are the visual reference. Any change to them requires explicit human approval; new product pages must be separately scoped.
