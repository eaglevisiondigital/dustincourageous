# R11-2 Club and Store draft close

Working repository `eaglevisiondigital/dustincourageous`. Remote `https://github.com/eaglevisiondigital/dustincourageous.git`.

## Exact candidates and foundation

GitHub returned PR #2 open, draft and unmerged, with `handoff/02-club-merge-readiness` at `4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5`. PR #3 was open, draft and unmerged, with `work/dustin-store-preview` at `02c141852c5d71665feffe0e977dd1546efb9b42`. The Round 10 source tested for each draft is the exact head above. Round 10 R10-2 evidence at `4a99cb6` includes the previously shipped David test package and authenticated placement results. R11-1's foundation resolves `9aa30f4` as the stale Store baseline and `02c1418` as its one-commit successor and the actual PR #3 head. Both drafts retain their opening heads. The handoff branch carries the new verification evidence. [PR #2](https://github.com/eaglevisiondigital/dustincourageous/pull/2) · [PR #3](https://github.com/eaglevisiondigital/dustincourageous/pull/3) · [R11-1 foundation](https://github.com/eaglevisiondigital/dustincourageous/blob/cfccc9e6b36c3cd189533b5c4f5edeb596219651/docs/launch/2026-11-29-round11-foundation.md) · [R10-2](../round10-r10-2/README.md)

## PR #2 Club candidate

**David test package.** `git show 4a99cb6:docs/audits/round6-r6-2/DAVID_TEST.md` read back the already-committed brief. Its last edit is `23cfb325beee94ddb90cc1ded156c73e029ee9c4`. The package starts with “Open draft PR #2 in your signed-in browser and note the full head SHA from its latest commit.” It checks the deploy identity before entry, gives the existing adult-account and Family PIN path, and supplies an exact-PR-head local fallback. The numbered walk covers Adventure Home, Bible Basecamp, My Books, Activities Center, Scripture Scramble, Picture Puzzle, Trophy Room and Family Hub. The final step covers the monthly tier cards, populated cart and Orders & fulfillment. It asks for the tested URL/SHA, browsers and one pass/note line per surface. The fresh local synthetic fixture exercised the walkthrough's engineering checks. [Test package on the draft](https://github.com/eaglevisiondigital/dustincourageous/blob/4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5/docs/audits/round6-r6-2/DAVID_TEST.md)

**Build and app suite.** Node `v24.22.3` ran locked `npm ci --ignore-scripts`, typecheck and Vite production build, the full app suite, and the CI Edge Function syntax command. The exact-head GitHub Actions build also completed successfully. [Build output](club-build.log) · [App tests](club-test.log) · [GitHub build job](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46318139084/job/141519746888)

```text
ℹ tests 348
ℹ pass 348
ℹ fail 0
ℹ skipped 0
Edge Function syntax check exited 0
```

**Authenticated placements and shell.** The committed R8-3 Chromium harness and Round 9 placement patch ran afresh against a local production Vite build and a synthetic adult and household. They exercised the normal Club cart, unverified canceled-checkout return and Orders & fulfillment and confirmed that Club checkout was disabled. Each placement rendered the verbatim locked text. The navy game checks asserted both computed gradients, border and text colors, tile interactions and picture swapping. The fixture also confirmed the selected child, book steps and adjacent Club surfaces. This evidence uses a synthetic browser session. David's signed-in acceptance uses his own account. [Browser output](browser.log) · [Styles and geometry](browser-summary.json)

```text
desktop: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-320: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-390: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-430: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
```

| Club surface | Desktop | 390 px |
| --- | --- | --- |
| Membership & Settings | [Tier cards](screenshots/desktop-membership-tiers.jpg) | [Tier cards](screenshots/phone-390-membership-tiers.jpg) |
| Populated cart | [Policy](screenshots/desktop-club-cart.jpg) | [Policy](screenshots/phone-390-club-cart.jpg) |
| Canceled checkout return | [Policy](screenshots/desktop-club-return-status.jpg) | [Policy](screenshots/phone-390-club-return-status.jpg) |
| Orders & fulfillment | [Policy](screenshots/desktop-club-order-history.jpg) | [Policy](screenshots/phone-390-club-order-history.jpg) |
| Scripture Scramble | [Navy panel](screenshots/desktop-game-scramble.jpg) | [Navy panel](screenshots/phone-390-game-scramble.jpg) |
| Picture Puzzle | [Navy panel](screenshots/desktop-game-puzzle.jpg) | [Navy panel](screenshots/phone-390-game-puzzle.jpg) |
| Adventure Home | [Desktop](screenshots/desktop-kid-home.jpg) | [Phone](screenshots/phone-390-kid-home.jpg) |

**Family Settings tiers and seller.** `club-app/src/components/FamilySettings.tsx:8` and Store's `scripts/store-functions/store-preview/store.mjs:1` load `shared/club-membership-tiers.json`. The shared catalog in both checkouts returned SHA-256 `8dabea2fe220203d9d2bc42b9aa1eea6bca44781746a83055c2bf6ab494d0841` for the catalog. Both surfaces showed the same names, prices and monthly terms on desktop and at 390 px. The Club card showed “Paid enrollment is not open yet. Offered by Dustin Courageous LLC, DBA Dustin Courageous.” and contained no paid enrollment button. [Club capture output](browser.log) · [Store capture output](store-spot.log) · [Desktop Store tiers](screenshots/store-1440-tiers.png) · [Phone Store tiers](screenshots/store-390-tiers.png)

```text
Child | $9.99 / month
Family | $19.99 / month
Ministry or homeschool | $49.00 / month
```

**Netlify production hold.** The official `@netlify/config@25.7.0` resolver selected the package configuration and independently verified the package path and the isolated root fallback. The two production commands ran on all Club resolution paths. Every run returned the skip/build exit pair `[0,1]` (`exit 0` skips normal builds, `exit 1` stops builds triggered by hooks). Deploy Preview and branch-deploy resolve `club-app/dist` with a 200 SPA fallback. The exact marketing main `57b37be469569b909095172de0cd5bc392a755b8` resolves publication to `.` with `node scripts/social-preview.cjs`. Netlify confirms the production deploy `6aa23a457443fc00089deafe` is ready on that main commit with `available_functions=[]`. Direct requests to both deployed preview aliases received `curl: (56) CONNECT tunnel failed, response 403` from this environment. The Club package has the exact Git fallback for that condition. [Resolver output](netlify.log) · [Production deploy](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe)

**Isolated restore.** The deterministic recovery source generated 121 tables, 25 views and 219 functions with no Git diff. Pinned Supabase CLI `2.118.0` ran against the disposable `dc-recovery-isolated` project. Public ECR pulls returned `Forbidden`. The CLI’s official GHCR fallback supplied the pinned images. The local SQL suites, concurrency checks, Auth/PostgREST checks and post-fixture catalog verification then passed. GitHub Actions corroborates these results on the same PR head. The quoted recovery record excludes local service credentials and connection strings. [Executed restore and teardown](restore.log) · [Exact-head CI recovery job](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46318139084/job/141519747193)

```text
PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification
PASS: 94 Auth/PostgREST checks; synthetic data remains only in disposable container for teardown
Catalog, security invariants and paused schedule verification passed
```

**PR #2 close.** DAVID-TEST-READY at `4a99cb6`. David runs his signed-in test on that candidate and gives his merge word separately. The draft stays held.

## PR #3 Store preview

**Locked returns.** The mirror correction already landed at `02c1418`, carried from `168f293a74fee805e4b9fc0f245a2eccaefc502e`. In `dustin-courageous-netlify/shipping-returns.html:6`, the predecessor `9aa30f4` read “Shipping and return details will be published before direct website orders open. Until then, book purchases may be fulfilled through third-party retailers or publishing platforms under their applicable shipping and return policies.” The actual PR #3 head reads “All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.” The same text was verified at the root `shipping-returns.html:7`, policy source `scripts/store-functions/store-preview/returns-policy.cjs:1`, built Store policy page, API `policy.returns`, checkout review and gated receipt. The saved order records carry it in `returnsPolicy`. The quoted per-point readback and a fresh local browser run are linked. [Mirror commit](https://github.com/eaglevisiondigital/dustincourageous/commit/02c141852c5d71665feffe0e977dd1546efb9b42) · [Verbatim output by point](store-spot.log) · [Browser run](store-browser.log) · [Synthetic order records](store-orders)

**Executed checks.** Node `v24.22.3` installed locked dependencies and ran the official Store preview build and the entire draft suite. The separately gated Store successor carried the historical 29/29 suite. PR #3's actual head carries 28 tests, all passing. The same-head GitHub Actions Store evidence workflow completed successfully and the Netlify commit status returned `success` for the [Store preview](https://deploy-preview-3--dustincourageous.netlify.app/store-preview/). The fresh browser run used the exact local build, the normal preview handler and an isolated in-memory order store. All eight SKUs returned HTTP 201 then HTTP 200 on replay with the same record, disabled fulfillment, a disabled Pay action and zero charge. The 390 px Gift Box review fit at 390 px and showed its shipping rate pending. The API returned 799 and 1499 cents for standard and priority Book One shipping and null for the Gift Box. [Store suite](store-test.log) · [Build](store-build.log) · [GitHub job](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46317589762/job/141517941062) · [Per-SKU index](store-walkthrough.json) · [390 px Gift Box review](screenshots/store-phone-390-gift-review.png) · [Gift Box gated receipt](screenshots/store-gift-gated.png)

```text
ℹ tests 28
ℹ pass 28
ℹ fail 0
ℹ skipped 0
Shipping | {"bookStandardPerBookCents":799,"bookPriorityPerBookCents":1499,"giftBoxPerBoxCents":null,"other":null}
```

**Checkout seam.** R11-1’s pack and R11-5’s local sandbox work own provider activation. R11-5 identified `42ad1527f023ad1a0a7d61527d919034b11f4545` as its tested successor of `02c1418` and reported 29/29 there. The Club session fixture and original Store preview runs used their official draft heads. [R11-1 foundation](https://github.com/eaglevisiondigital/dustincourageous/blob/cfccc9e6b36c3cd189533b5c4f5edeb596219651/docs/launch/2026-11-29-round11-foundation.md) · [R11-5 rehearsal record](https://github.com/eaglevisiondigital/dustincourageous/blob/a4b030a4efe955cda803925db7fef792f9a77d03/docs/launch/2026-11-29-round11-nmi-rehearsal.md)

**PR #3 close.** David can open the Store preview to walk the synthetic catalog, cart, review and gated confirmation with the approved policy. The named remaining steps are David's Gift Box shipping ruling and the provider-backed activation proof on the activation line. The site cannot take a payment.
