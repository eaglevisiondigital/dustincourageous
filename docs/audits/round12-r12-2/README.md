# R12-2 Club and Store draft verification

Working repository `eaglevisiondigital/dustincourageous`. Remote `https://github.com/eaglevisiondigital/dustincourageous.git`.

The site cannot take a payment. Production Netlify deploy `6aa23a457443fc00089deafe` reports `state: ready`, `context: production`, `branch: main`, `commit_ref: 57b37be469569b909095172de0cd5bc392a755b8`, and `available_functions: []`. GitHub read-back reports PR #2 and PR #3 both open, draft and unmerged. [Production deploy](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe) · [PR #2](https://github.com/eaglevisiondigital/dustincourageous/pull/2) · [PR #3](https://github.com/eaglevisiondigital/dustincourageous/pull/3)

## Evidence carried into Round 12

R12-1 established the PR #2 opening head `4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5` and resolved PR #3 head `02c141852c5d71665feffe0e977dd1546efb9b42`. The R11-2 record at `3f9dedbee0e9280e0434e8b9ce6a010246689576` called PR #2 “DAVID-TEST-READY at `4a99cb6`” and named the package at `docs/audits/round6-r6-2/DAVID_TEST.md`, last edited by `23cfb325beee94ddb90cc1ded156c73e029ee9c4`. It reported 348 Club checks, a synthetic engineering walk, 14 SQL suites and 94 Auth/PostgREST checks. The same record established that `02c1418` carried the PR #3 mirror correction. Round 12 exercised the cited surfaces afresh. [R12-1 foundation](https://github.com/eaglevisiondigital/dustincourageous/blob/d444bbaa12c2f5cdac2a1c85ad7b0ba45081cbd1/docs/launch/2026-11-30-round12-foundation.md) · [R11-2 record](https://github.com/eaglevisiondigital/dustincourageous/tree/3f9dedbee0e9280e0434e8b9ce6a010246689576/docs/audits/round11-r11-2)

## PR #2 Club candidate

The corrected [David test package](https://github.com/eaglevisiondigital/dustincourageous/blob/0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3/docs/audits/round6-r6-2/DAVID_TEST.md) re-committed to `handoff/02-club-merge-readiness` at `0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3`. Exact GitHub PR ref read-back and content SHA-256 `ca45430595337d301280be0d871410b6fe1eb5a52cdbf14d18d3a6160fb44e7b` confirmed the package. The commit changed only the brief. Club, Supabase, shared configuration and Netlify trees match the opening candidate byte for byte. [Package change](https://github.com/eaglevisiondigital/dustincourageous/commit/0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3)

The hosted alias request received `curl: (56) CONNECT tunnel failed, response 403` from the cloud network. The exact PR checkout opened locally with HTTP 200. The ordered Chromium walk exercised the actual Sign In form and Family PIN dialog with a local synthetic Auth and household fixture. It used desktop 1440 px and a 390 px emulated phone with touch. David’s signed-in acceptance uses his existing QA account and the matching hosted preview or the documented fallback. [Preview access](preview-access.log) · [Exact-ref read-back](candidate.log) · [Ordered walk](ordered-walk.log)

The preliminary 390 px walk exposed a package defect. The separate “Kid View Locked” badge exists in the DOM but is hidden on phones. The corrected package checks the reachable **Unlock Family Hub** button, and describes the badge as desktop-only. The Basecamp instruction now uses the displayed “What it means” spelling. The re-walk confirmed the corrected controls and content at both widths. No runtime or approved template changes were needed. [Package change](https://github.com/eaglevisiondigital/dustincourageous/commit/0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3) · [Ordered walk](ordered-walk.log)

| Package step | Verdict | Observed evidence |
| --- | --- | --- |
| 1. Preview or exact checkout | PASS on documented fallback | GitHub PR ref equals `0ac7028`. Vite returned `HTTP 200`. Hosted route cloud proxy returned 403. |
| 2. Sign in, select Sally and lock | PASS, synthetic fixture | Auth token request returned `HTTP 200`. Sally’s **View Adventure** opened her home. **Unlock Family Hub** remained visible after lock on both widths. |
| 3.1 Adventure Home | PASS | “Hey, Sally!”, Continue Adventure, 2 Timothy 1:7 Power Verse, four activity tiles, five stats, More Courage Challenges and Identity Connection 1 John 4:4. [Desktop](screenshots/club-walk/desktop-adventure-home.jpg) · [Phone](screenshots/club-walk/phone-390-adventure-home.jpg) |
| 3.2 Bible Basecamp | PASS | “Truth for Sally,” the exact KJV verse in the walk log, all four application cards, practice and memorized +75 XP actions. [Desktop](screenshots/club-walk/desktop-basecamp.jpg) · [Phone](screenshots/club-walk/phone-390-basecamp.jpg) |
| 3.3 My Books | PASS | The No-Fear Secret™ and seven required steps. Per-step titles, XP, completion and action results are quoted in the walk log. [Desktop](screenshots/club-walk/desktop-bookshelf.jpg) · [Phone](screenshots/club-walk/phone-390-bookshelf.jpg) |
| 3.4 Activities Center | PASS | Four approved tiles, three scramble difficulties and three puzzle sizes. [Desktop](screenshots/club-walk/desktop-activities.jpg) · [Phone](screenshots/club-walk/phone-390-activities.jpg) |
| 3.5 Scripture Scramble | PASS | Set Medium, opened game, placed one tile and checked the verse. “Keep going! Put every tile in your verse before checking.” The computed gradient was `linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57))`. [Desktop](screenshots/club-walk/desktop-scripture-scramble.jpg) · [Phone](screenshots/club-walk/phone-390-scripture-scramble.jpg) |
| 3.6 Picture Puzzle | PASS | Set 40 pieces, opened game and swapped the first two. The same navy gradient rendered. Phone workbench `panel=334`, `board=640`, `scroll=306`, `document=390`. [Desktop](screenshots/club-walk/desktop-picture-puzzle.jpg) · [Phone](screenshots/club-walk/phone-390-picture-puzzle.jpg) |
| 3.7 Trophy Room | PASS | Courage Starter, Weekly Stars, Permanent Badges, Active Streak Badges, Weekly Streaks, Lifetime Achievements and Next Badges. [Desktop](screenshots/club-walk/desktop-trophy-room.jpg) · [Phone](screenshots/club-walk/phone-390-trophy-room.jpg) |
| 3.8 Family Hub | PASS, synthetic fixture | PIN unlock RPC returned `HTTP 200`. Family Overview showed Walker Family, Sally progress, Unlocked Rewards and Notifications. The parent header showed **Lock Kid View**, **Family Hub** and **Sign Out**. [Desktop](screenshots/club-walk/desktop-family-hub.jpg) · [Phone](screenshots/club-walk/phone-390-family-hub.jpg) |
| 4. Membership & Settings and policy | PASS | Child `$9.99 / month`, Family `$19.99 / month`, Ministry or homeschool `$49.00 / month`. “Paid enrollment is not open yet. Offered by Dustin Courageous LLC, DBA Dustin Courageous.” Cart and Orders & fulfillment showed locked policy. Checkout button was disabled. [Desktop tiers](screenshots/club-walk/desktop-membership-tiers.jpg) · [Phone tiers](screenshots/club-walk/phone-390-membership-tiers.jpg) · [Desktop cart](screenshots/club-walk/desktop-cart.jpg) · [Phone cart](screenshots/club-walk/phone-390-cart.jpg) · [Desktop orders](screenshots/club-walk/desktop-orders.jpg) · [Phone orders](screenshots/club-walk/phone-390-orders.jpg) |

### Authenticated placements, parity and checks

The fresh authenticated fixture rechecked the populated Club cart, canceled checkout return and Orders & fulfillment at all four widths. Each rendered “All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.” The canceled return reported that it could not verify the checkout. The Club checkout button stayed disabled. [Placement output](club-placements.log) · [Desktop return](screenshots/club-placements/desktop-club-return-status.jpg) · [Phone return](screenshots/club-placements/phone-390-club-return-status.jpg) · [Geometry and styles](computed-styles.json)

```text
desktop: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-320: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-390: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-430: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
```

Club `club-app/src/components/FamilySettings.tsx` and Store `scripts/store-functions/store-preview/store.mjs` both use `shared/club-membership-tiers.json`. Both copies have SHA-256 `8dabea2fe220203d9d2bc42b9aa1eea6bca44781746a83055c2bf6ab494d0841`. Both browsers showed the ruled names, prices and month billing interval on desktop and phone. Family Settings kept enrollment closed and contained zero paid enrollment buttons. [Store desktop](screenshots/store/store-1440-tiers.png) · [Store phone](screenshots/store/store-390-tiers.png) · [Store output](store-policy.log)

Node `v24.22.3` ran locked dependency installation, typecheck, Vite `v8.3.0` build, the full app suite and CI Edge syntax validation at the exact candidate. CI output and the executed local equivalent are linked. [Local command output](club-checks.log) · [Exact-head CI](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46347314422)

```text
ℹ tests 348
ℹ pass 348
ℹ fail 0
ℹ skipped 0
Edge Function syntax check exited 0
```

### Isolated Club recovery

Exact-head GitHub Actions passed `supabase` CLI `2.118.0` startup, deterministic generation, all 14 SQL suites, concurrency, the 94 Auth/PostgREST checks, final schema comparison and teardown. The local CLI startup hit a cloud proxy health-check error. The hosted job supplied the fresh isolated restore execution at the final SHA. [Exact-head recovery job](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46347314422/job/141612560469) · [Sanitized quoted output and suite list](restore.log)

```text
Generated 121 tables, 25 views, 219 functions; SHA256 5f6b856a914919fff2d7462edda0f21f6f1453a0ac374541b4ef4336eeb986b5
PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification
PASS: 94 Auth/PostgREST checks; synthetic data remains only in disposable container for teardown
Catalog, security invariants and paused schedule verification passed
Stopped supabase local development setup.
```

### Production preservation

The official Netlify resolver `@netlify/config@25.7.0` resolved automatic Club discovery, the explicit Club package file and the isolated root fallback. Each Club production variant returned `publish: club-app/dist`, `ignore: exit 0`, `command: exit 1`, and both locally executed guards exited `[0,1]`. Every Club preview/branch context resolved `club-app/dist` with the 200 SPA rewrite. Main config resolved production publication to `.` and build command `node scripts/social-preview.cjs`. Netlify independently confirmed the current published marketing deploy from `main` and zero available functions after the PR #2 update. [Resolver and guard output](netlify.log) · [Production deploy](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe)

**PR #2 close.** DAVID-TEST-READY at `0ac7028`. The remaining steps are David’s signed-in walkthrough and his separate merge word. The exact-checkout fallback is available if the matching hosted preview cannot be confirmed. [Acceptance package](https://github.com/eaglevisiondigital/dustincourageous/blob/0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3/docs/audits/round6-r6-2/DAVID_TEST.md)

## PR #3 Store preview

The final PR #3 head remains `02c141852c5d71665feffe0e977dd1546efb9b42`. The stale opening value `9aa30f46883c246e3e45f574a2faff54dadef01c` is the parent, as R12-1 resolved. Netlify deploy `6b0ca60ecc5886b0185499ee` reports `ready`, `deploy-preview`, `work/dustin-store-preview`, and the exact final head. The hosted alias returned the same cloud tunnel error. The exact local production-style Store preview build and normal preview handler were exercised with an isolated in-memory test ledger. [R12-1 foundation](https://github.com/eaglevisiondigital/dustincourageous/blob/d444bbaa12c2f5cdac2a1c85ad7b0ba45081cbd1/docs/launch/2026-11-30-round12-foundation.md) · [Preview deployment](https://app.netlify.com/projects/dustincourageous/deploys/6b0ca60ecc5886b0185499ee) · [Preview access](preview-access.log)

```text
ℹ tests 28
ℹ pass 28
ℹ fail 0
ℹ skipped 0
PASS shipping | {"bookStandardPerBookCents":799,"bookPriorityPerBookCents":1499,"giftBoxPerBoxCents":null,"other":null}
```

Eight SKUs returned `HTTP 201` initially and `HTTP 200` on replay with identical records. Every order reported `payment_gated`, `chargeCents: 0`, and `fulfillment: disabled`. The Gift Box review remained within 390 px and displayed the shipping rate pending. The 29-check result belongs to the isolated activation successor. The Store draft has 28 tests. [Store checks](store-checks.log) · [Walkthrough index](store-walkthrough.json) · [Eight order records](store-orders) · [Gift Box phone](screenshots/store/store-phone-390-gift-review.png) · [Gated receipt](screenshots/store/store-gated-receipt.png)

### Returns policy at every insertion point

A whole-tree phrase search from `02c1418` identified the two static pages and the policy source in the runtime. Following the source through its references identified the built policy copy, catalog API, review, receipt and persisted order. Historical documentation, assertions and test fixtures also quote the text. They do not supply customer-facing policy. [Search and runtime references](store-source.log) · [Executed per-point read-back](store-policy.log)

| Insertion point | Text read back | Result |
| --- | --- | --- |
| `shipping-returns.html:7`, built root page `#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| **Legacy mirror** `dustin-courageous-netlify/shipping-returns.html:6`, `#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| `scripts/store-functions/store-preview/returns-policy.cjs:1` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| `scripts/build-store-preview.cjs:26` → built `/store-preview/policy.html`, `#returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| `scripts/store-functions/store-preview/store.mjs:57` → `GET /api/store-preview`, `policy.returns` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| `scripts/store-preview/store.mjs:187` → Checkout review, `#checkout-policy .store-policy-text` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| `scripts/store-preview/store.mjs:273` → Gated receipt, `#receipt-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| `scripts/store-functions/store-preview/store.mjs:122` → Eight persisted records, `returnsPolicy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS 8/8 |

**Legacy mirror history.** The predecessor `9aa30f4` at `dustin-courageous-netlify/shipping-returns.html:6` read “Shipping and return details will be published before direct website orders open. Until then, book purchases may be fulfilled through third-party retailers or publishing platforms under their applicable shipping and return policies.” `02c1418` landed the replacement before Round 12. Round 12 verified the repository mirror separately from the built root page. [Mirror correction](https://github.com/eaglevisiondigital/dustincourageous/commit/02c141852c5d71665feffe0e977dd1546efb9b42) · [Mirror read-back](store-policy.log)

**Checkout seam.** R12-1’s pack and R12-5’s isolated activation work own the provider path. R12-5 identified `42ad1527f023ad1a0a7d61527d919034b11f4545` as the activation successor of `02c1418` and `87b710fb1292f6fbc2a6f5b9d4c445b069f20395` as its Round 12 runtime candidate. GitHub’s PR #3 head remains the separately gated synthetic draft `02c1418`. [R11-5 predecessor evidence](https://github.com/eaglevisiondigital/dustincourageous/blob/a4b030a4efe955cda803925db7fef792f9a77d03/docs/launch/2026-11-29-round11-nmi-rehearsal.md)

**PR #3 close.** The synthetic Store catalog, cart, review, gated confirmation and all returns placements are verified at `02c1418`. David’s Gift Box shipping amount and the separate account-backed activation proof remain open. The site cannot take a payment.
