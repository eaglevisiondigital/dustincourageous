# R20-5 verification commands

All application runs used detached worktrees. No cloud account or provider operation ran in the browser fixtures. The browser sample used synthetic family data, local intercepts and local order storage.

## Club, exact PR #2

`git worktree add --detach /workspace/work/r20-5-club origin/pr-2` reported `HEAD is now at ade4bb8`. Run these from that checkout's `club-app` directory. The worktree matches `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2`.

```sh
npm ci --cache /workspace/work/r20-5-evidence/npm-cache --no-audit --no-fund
npm test
npm run build
VITE_SUPABASE_URL=https://r21fixture.invalid VITE_SUPABASE_PUBLISHABLE_KEY=synthetic-browser-fixture npm run dev -- --host 127.0.0.1 --port 5295 --strictPort
```

The locked install returned `added 37 packages in 2s`. The listener returned `VITE v8.3.0 ready`, `Local: http://127.0.0.1:5295/`. [Unit](club-unit-summary.log) · [Build](club-build.log)

Extract the committed fixture with `git show 6ffeb688c446b28bf91e27d33d014b217aa427cb:docs/audits/round16-r16-3/club/club-audit.mjs > /workspace/work/r20-5-evidence/club-audit.mjs`. In the detached Club checkout root, run this with `CHECK_WIDTH` equal to `320`, `390`, `430` or `1440`.

```sh
FIXTURE_SITE=http://127.0.0.1:5295 EVIDENCE_DIR=/workspace/work/r20-5-evidence/phone-390 PLAYWRIGHT_MODULE=/opt/codex/cua_node/lib/node_modules/playwright-core/index.mjs CHECK_WIDTH=390 node /workspace/work/r20-5-evidence/club-audit.mjs
```

The separate entitled fixture used `READER_ONLY=1 CHECK_WIDTH=390` with the same script. It returned `PASS two-page synthetic reader opened and saved both pages; modal rect and scroll {"start":0,"end":222,"limit":222,"width":352,"content":352,"viewport":390,"document":390}`. All four main runs returned `42 measured; zero document overflow, uncaught browser errors or console errors`. [320](club-320.log) · [390](club-phone.log) · [430](club-430.log) · [1440](club-desktop.log) · [Reader](club-reader.log)

## Store, exact PR #3

`git worktree add --detach /workspace/work/r20-5-store origin/pr-3` reported `HEAD is now at e880e9d`. Run in that detached checkout. The preview artifact read back `e880e9da5fc385eea378bc6c108d10d1fad89d20`.

```sh
npm ci --cache /workspace/work/r20-5-evidence/npm-cache --no-audit --no-fund
npm test
node scripts/build-store-preview.cjs
git diff --exit-code
```

The locked install returned `added 48 packages in 2s`. The first build also used the checked-in social-metadata step, which rewrote tracked HTML metadata in the disposable checkout. The exact-source verification restored those generated changes, rebuilt with `build-store-preview.cjs` alone, and confirmed `git diff --exit-code` returned `0` before running Chromium. [Unit](store-unit-summary.log)

Extract `git show 581319df9270037e56058382c48ff8331e705046:docs/audits/round17-r17-5/store-books-spot.mjs > /workspace/work/r20-5-evidence/store-books-spot.mjs`. `node /workspace/work/r20-5-evidence/store-books-spot.mjs` returned the committed local Chromium/Function output. The browser checked the Store root, the tracked legacy policy mirror and the 390/1440px book pages. [Store output](store-spot.log)

## Release records and decision text

- `git ls-remote origin refs/heads/main refs/heads/build/adventure-club-app refs/pull/2/head refs/pull/3/head 'refs/heads/r20-*'` returned the closing refs. The push gets its own unabridged terminal read-back after commit. [Closing refs](remote-heads.log)
- `curl -fsSL` against the two public pull request URLs returned HTTP 200. The checked-in parser prints only seven status/head fields from GitHub's embedded PR objects. The official Netlify connector returned the current deploy pointer and available function metadata. [PR parser](github-pr-readback.py) · [Provider output](provider-readback.log)
- The final static and shipping evidence files open with exact invocations of the inherited verification scripts. The shipping script injects no configuration values. [Ancestry and static](static-readback.log) · [Rates](shipping-readback.log)
- `bash targeted-readback.sh <Club SHA> <Store SHA> <supplied engineer bundle> <Round 20 launch-gate inventory>` used the supplied bundle and the closing text for the exact rule comparisons, scoped Git source scans and canonical checkpoint read-back. [Targeted script](targeted-readback.sh) · [Output](targeted-readback.log)
- `python inventory-check.py <Round 19 launch-gate inventory> <Round 20 launch-gate inventory>` checked exact names, both verdicts, both owners, R19 baselines, and owner counts. [Check](inventory-check.py) · [Output](inventory-count.log)
