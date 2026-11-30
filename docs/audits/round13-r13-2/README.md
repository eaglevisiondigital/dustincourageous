# R13-2 Club and Store draft verification

Working repository `eaglevisiondigital/dustincourageous`. Remote `https://github.com/eaglevisiondigital/dustincourageous.git`.

The public marketing site serves Netlify production deploy `6aa23a457443fc00089deafe` from main `57b37be469569b909095172de0cd5bc392a755b8`. Netlify returned `state: ready`, `context: production` and `available_functions: []`. The site cannot take a payment. GitHub returned open, draft, unmerged for both pull requests. [Production deploy](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe) · [PR #2](https://github.com/eaglevisiondigital/dustincourageous/pull/2) · [PR #3](https://github.com/eaglevisiondigital/dustincourageous/pull/3)

## Opening heads and Case A

Independent GitHub ref read-back returned PR #2 `0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3`, PR #3 `02c141852c5d71665feffe0e977dd1546efb9b42` and main `57b37be469569b909095172de0cd5bc392a755b8`. PR #2 advanced once from the bundle’s expected `4a99cb6`, with one change to the walkthrough package. R13-1 established the same heads and recovered the Round 12 owner-era Case A record. That record closed PR #2 DAVID-TEST-READY after an ordered desktop and 390 px synthetic walk. It fixed the brief’s mobile lock badge and Basecamp label and re-walked them. Round 12 named David’s signed-in acceptance and separate merge approval as the remaining steps. [R13-1 foundation](https://github.com/eaglevisiondigital/dustincourageous/blob/52c214b24c38445509c93688bdd027befe7e7626/docs/launch/2026-11-30-round13-foundation.md) · [R12-2 Case A evidence](https://github.com/eaglevisiondigital/dustincourageous/blob/fc454fb537e6d876bfde0e8fe5054ddc40dab484/docs/audits/round12-r12-2/README.md) · [R12 ordered walk output](https://github.com/eaglevisiondigital/dustincourageous/blob/fc454fb537e6d876bfde0e8fe5054ddc40dab484/docs/audits/round12-r12-2/ordered-walk.log)

## PR #2 Club

The package `docs/audits/round6-r6-2/DAVID_TEST.md` reads back from the final PR head at last edit `0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3`, SHA-256 `ca45430595337d301280be0d871410b6fe1eb5a52cdbf14d18d3a6160fb44e7b`. It names the exact-SHA Deploy Preview or exact PR checkout, existing adult sign-in, kid lock and Family PIN, all eight named surfaces, all three tiers, the Store cart, and Orders & fulfillment. It asks for one line per surface, the URL and SHA, and separate merge approval after signed-in testing. [Package as read back](https://github.com/eaglevisiondigital/dustincourageous/blob/0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3/docs/audits/round6-r6-2/DAVID_TEST.md) · [Recorded read-back output](heads-and-package.log)

| Walk step | Case A disposition |
| --- | --- |
| Preview or exact checkout | Hosted alias probe returned `HTTP/1.1 403 Forbidden` through the cloud proxy. Exact local Vite route returned `HTTP 200`. |
| Sign-in, child selection and locking | Round 12’s synthetic form and PIN walk stood. Current authenticated fixture rechecked the existing desktop badge and reachable `Unlock Family Hub` at all four widths. |
| Adventure Home | Round 12 walked the hero, book and verse cards, Today's Adventures, five stats, challenges and identity. Current route and Sally, QA Comet and QA Nova switches fit all widths. |
| Bible Basecamp | Round 12 confirmed the full KJV text, application cards, practice and memorization. Current `Truth for Sally` route fit all widths. |
| My Books | Round 12 confirmed the Book One card and seven required steps with XP and actions. Current Bookshelf heading and route fit all widths. |
| Activities Center | Round 12 confirmed four activity tiles and selectors. Current route, Medium selection and 40-piece selection passed. |
| Scripture Scramble | Current navy card, one-tap placement and Check My Verse feedback passed. |
| Picture Puzzle | Current navy card, 40 pieces, two-tap swap and local phone scroll passed. |
| Trophy Room | Round 12 confirmed level, wins, streaks, achievements and badge display. Current Sally Trophy Room route fit all widths. |
| Family Hub | Round 12 confirmed PIN unlock, parent header, progress, rewards and notices. Current synthetic parent overview, Family, Groups and Events fit all widths. |
| Membership & Settings, Store and Orders | Current authenticated fixture passed all three priced tiers and three locked policy placements at all widths. |

Browser coverage used Chromium against the exact PR #2 code with a local, synthetic adult session and household fixture. The fixture populated the cart and checked the canceled checkout return’s unverified status. Its three placements each read the locked text verbatim at 1440, 320, 390 and 430 px. [Execution output](club-browser.log) · [Geometry](computed-geometry.json) · [Hosted access and local fallback](preview-access.log)

```text
desktop: 26 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-320: 26 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-390: 26 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-430: 26 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-390 PASS Scripture Scramble | linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57)) | Keep going! Put every tile in your verse before checking.
phone-390 PASS Picture Puzzle | linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57)) | {"panel":334,"board":640,"scroll":306}
```

| Surface | Desktop | Phone at 390 px |
| --- | --- | --- |
| Membership & Settings | [Tier cards](screenshots/desktop-membership-tiers.jpg) | [Tier cards](screenshots/phone-390-membership-tiers.jpg) |
| Populated cart | [Locked policy](screenshots/desktop-club-cart.jpg) | [Locked policy](screenshots/phone-390-club-cart.jpg) |
| Canceled checkout return | [Locked policy](screenshots/desktop-club-return-status.jpg) | [Locked policy](screenshots/phone-390-club-return-status.jpg) |
| Orders & fulfillment | [Locked policy](screenshots/desktop-club-order-history.jpg) | [Locked policy](screenshots/phone-390-club-order-history.jpg) |
| Scripture Scramble | [Navy practice game](screenshots/desktop-game-scramble.jpg) | [Navy practice game](screenshots/phone-390-game-scramble.jpg) |
| Picture Puzzle | [Navy practice game](screenshots/desktop-game-puzzle.jpg) | [Navy practice game](screenshots/phone-390-game-puzzle.jpg) |

Club `club-app/src/components/FamilySettings.tsx:8` and Store `scripts/store-functions/store-preview/store.mjs:1` each use `shared/club-membership-tiers.json`. Both heads returned SHA-256 `8dabea2fe220203d9d2bc42b9aa1eea6bca44781746a83055c2bf6ab494d0841`. Chromium read the same tier names and billing on each line. The Settings section contained zero paid enrollment buttons. [Club output](club-browser.log) · [Store output](store-policy.log)

```text
Child | $9.99 / month
Family | $19.99 / month
Ministry or homeschool | $49.00 / month
Paid enrollment is not open yet. Offered by Dustin Courageous LLC, DBA Dustin Courageous.
```

The full local equivalent of the CI build job ran `npm ci --ignore-scripts`, TypeScript, Vite build, the complete app regression suite and the equivalent Edge Function syntax command on the final PR head. GitHub also reports the existing exact-head CI result. [Fresh build and suite output](club-full.log) · [Exact-head hosted CI](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46347314422)

```text
ℹ tests 348
ℹ pass 348
ℹ fail 0
ℹ skipped 0
Edge Function syntax exit 0
```

### Isolated Club restore

Supabase CLI `2.118.0` ran the local CI equivalent in `dc-recovery-isolated`. Public ECR returned Forbidden. The CLI fetched the pinned images from the official GHCR fallback. The restored database passed all 14 SQL suites and the concurrency checks. A separate HTTP run passed 94 Auth/PostgREST checks, followed by catalog, ACL and paused-schedule comparison and isolated teardown. [Fresh restore output](restore.log)

```text
Generated 121 tables, 25 views, 219 functions; SHA256 5f6b856a914919fff2d7462edda0f21f6f1453a0ac374541b4ef4336eeb986b5
PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification
PASS: 94 Auth/PostgREST checks; synthetic data remains only in disposable container for teardown
Catalog, security invariants and paused schedule verification passed
```

The official `@netlify/config@25.7.0` resolver rechecked automatic Club base discovery, the explicit Club package and the isolated root fallback. All three production guard executions returned `[0,1]`: `ignore = "exit 0"` skips ordinary builds and `command = "exit 1"` stops a build hook fallback. Each corresponding deploy-preview and branch-deploy context published `club-app/dist` with the 200 SPA rewrite. Main’s production config resolved `publish: "."` and `command: "node scripts/social-preview.cjs"`. [Resolver outputs](netlify.log) · [Published marketing deploy](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe)

**Club close.** DAVID-TEST-READY on `0ac7028`. David’s signed-in desktop and phone walkthrough and separate merge word remain. The checkout fallback is documented if the preview’s head match cannot be confirmed. The PR remains draft and the merge is HELD.

## PR #3 Store

The final draft head is `02c141852c5d71665feffe0e977dd1546efb9b42`. The earlier `9aa30f4` is its parent. Netlify deploy `6b0ca60ecc5886b0185499ee` returned ready, deploy-preview, branch `work/dustin-store-preview` and the exact PR head. The hosted route probe returned the same proxy 403. Browser checks used the local production-style preview build and real preview handler with an isolated in-memory synthetic ledger. [Netlify deploy read-back](https://app.netlify.com/projects/dustincourageous/deploys/6b0ca60ecc5886b0185499ee) · [Store Deploy Preview](https://deploy-preview-3--dustincourageous.netlify.app/store-preview/) · [Access output](preview-access.log)

```text
ℹ tests 28
ℹ pass 28
ℹ fail 0
ℹ skipped 0
PASS shipping | {"bookStandardPerBookCents":799,"bookPriorityPerBookCents":1499,"giftBoxPerBoxCents":null,"other":null}
```

Eight synthetic SKU saves returned HTTP 201. Eight repeat requests returned HTTP 200 with the same record. Each record reported `payment_gated`, `"chargeCents": 0` and `"fulfillment": "disabled"`. The browser verified Gift Box `$69.99` plus pending shipping and handling, shirts `$19.99` kids and `$25.00` adult, all three monthly tiers, and the disabled **Pay** button. [Full Store test output](store-tests.log) · [Per-SKU browser output](store-browser.log) · [Walkthrough index](store-orders/walkthrough-index.json) · [Order records](store-orders) · [Gift Box at 390 px](screenshots/GIFT-BOX-mobile-review.png) · [Desktop tiers](screenshots/store-1440-tiers.png) · [Phone tiers](screenshots/store-390-tiers.png)

### Locked returns policy at every insertion point

A tracked whole-tree phrase search found two static pages and a policy source. Tracing the policy source found the built Store policy page, API catalog, checkout review, gated receipt and persisted order fields. The same search identifies historical records and test assertions quoting the text. [Search and code references](store-source.log) · [Executed per-point output](store-policy.log)

| Insertion point | Text read back | Verdict |
| --- | --- | --- |
| `shipping-returns.html:7` → built root Shipping & Returns `#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| **Legacy mirror** `dustin-courageous-netlify/shipping-returns.html:6`, `#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| `scripts/store-functions/store-preview/returns-policy.cjs:1` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| `scripts/build-store-preview.cjs:26` → built `/store-preview/policy.html`, `#returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| `scripts/store-functions/store-preview/store.mjs:57` → catalog API `GET /api/store-preview`, `policy.returns` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| `scripts/store-preview/store.mjs:187` → checkout review `#checkout-policy .store-policy-text` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| `scripts/store-preview/store.mjs:273` → gated receipt `#receipt-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| `scripts/store-functions/store-preview/store.mjs:122` → all eight persisted orders, `returnsPolicy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS 8/8 |

**Legacy mirror.** The predecessor `9aa30f4` read “Shipping and return details will be published before direct website orders open. Until then, book purchases may be fulfilled through third-party retailers or publishing platforms under their applicable shipping and return policies.” Existing landing `02c1418` changed it to “All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.” This matches R13-1 and was rechecked directly. [Landing commit](https://github.com/eaglevisiondigital/dustincourageous/commit/02c141852c5d71665feffe0e977dd1546efb9b42) · [Fresh read-back](store-policy.log)

**Store close.** On `02c1418`, David sees the preview catalog, cart and checkout review, gated synthetic confirmation and approved returns text. The Gift Box shipping amount awaits David’s ruling. The configurable field `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` remains unset. R13-1 owns the activation pack. R13-5’s Mode B loopback rehearsal ran on its separate activation branch. The account-backed sandbox proof remains gated by the activation inputs. Both draft PR heads remain at the recorded GitHub SHAs. The site cannot take a payment. [R13-5 rehearsal record](https://github.com/eaglevisiondigital/dustincourageous/blob/c6c001f72ce3b4307c23980ecd3da6d3fbe557ff/docs/launch/2026-11-30-round13-nmi-rehearsal.md)
