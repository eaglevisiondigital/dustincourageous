# Round 9 Club and Store draft verification

Working repository `eaglevisiondigital/dustincourageous` at `https://github.com/eaglevisiondigital/dustincourageous.git`.

## Opening evidence

GitHub returned PR #2 open, draft and unmerged at `ed055d728c6b6dfd663da86e07d19f35f9f581ad` and PR #3 open, draft and unmerged at `9aa30f46883c246e3e45f574a2faff54dadef01c`. R9-2 established the Store seam from the branch before R9-1 finished. The standalone task transcript for `6b0c8828` was unavailable in this workspace. The submitted excerpt and the evidence committed on the Round 8 branches were available.

- The Round 8 R8-3 record at `c18dd64` showed that PR #2 already carried the David test brief last changed by `0ba9e43d8a450eb2eb6652d320f94db7c23bed47`. Read-back: `git show ed055d7:docs/audits/round6-r6-2/DAVID_TEST.md`. The brief provides the exact preview SHA check, the existing adult sign-in and Family PIN, the eight walk-through surfaces and pass/note reporting. Its hosted preview could not be checked from that engineering shell. [Round 8 draft evidence](https://github.com/eaglevisiondigital/dustincourageous/tree/c18dd64b0bfa2436b9ac07eb09dab9a4179643ef/docs/audits/round8-r8-3)
- R8-3 recorded Family Settings tier PASS on desktop and 390px and the full disposable restore with 14 SQL suites and 94 Auth/PostgREST checks. The equivalent source on its recovery checkout and PR #2 includes the shared tier catalog and pinned restore runner from `bf67ec2` on PR #2. The Round 9 executions are below. [Round 8 restore log](https://github.com/eaglevisiondigital/dustincourageous/blob/c18dd64b0bfa2436b9ac07eb09dab9a4179643ef/docs/audits/round8-r8-3/restore.log)
- R8-6's `32a830c` record named three failures on the authenticated Club draft: populated cart, checkout return status and order history. Patch `8472516` changes `FamilyStore.tsx` at two render points, `OrderHistoryCard.tsx` at one render point and adds their shared `shared/returns-policy.json`. It also fixes `dustin-courageous-netlify/shipping-returns.html`. The actual PR #3 had 28/28 Store checks and the locked text at its Store and root marketing surfaces. Its nested legacy mirror still held the old placeholder, and it has no Club app tree. [Round 8 placement record](https://github.com/eaglevisiondigital/dustincourageous/blob/32a830c2c7162fada448abf899b20ce10b7466e8/docs/audits/round8-r8-6/README.md)

## Club draft carry and verification

Cherry-picked the full patch `8472516c19dcc8c8bfab91e4c436b6defa67baa4` with `git cherry-pick -x` onto the PR #2-based branch, producing runtime commit `9389ba649c6f469aaef296249322b343e2042632`. The final evidence commit updates the David brief and evidence only. The test brief read-back is [DAVID_TEST.md](../round6-r6-2/DAVID_TEST.md). It adds the populated Club cart, Orders & fulfillment and the three tier cards to David's reporting list.

Node 24.22.3 executed the CI build-job equivalent locally. The existing hosted CI is evidence for the opening draft only. The locked dependency install succeeded once npm used a writable cache. [App tests](club-test.log) · [Build and Edge syntax](club-build.log)

```text
ℹ tests 348
ℹ pass 348
ℹ fail 0
✓ built in 772ms
Edge Function syntax check exited 0
```

The existing Chromium harness used a synthetic adult session and synthetic household data at an isolated Vite preview, plus a single book fixture to populate the Club cart. The return placement went through the normal `?checkout=canceled` route with no remembered session, which rendered the safe unverified-checkout state. This was an authenticated UI fixture. David's actual account and hosted candidate still require his signed-in check. The [browser log](browser.log) prints the exact full text at all three Club placements in all four viewports and confirms Club checkout disabled. The [harness additions](browser-harness.patch) apply to [R8-3's captured harness](https://github.com/eaglevisiondigital/dustincourageous/blob/c18dd64b0bfa2436b9ac07eb09dab9a4179643ef/docs/audits/round8-r8-3/capture.mjs).

```text
desktop: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-320: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-390: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-430: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
```

| Club placement | Desktop | 390px |
| --- | --- | --- |
| Populated cart | [Exact](screenshots/desktop-club-cart.jpg) | [Exact](screenshots/phone-390-club-cart.jpg) |
| Unverified checkout return | [Exact](screenshots/desktop-club-return-status.jpg) | [Exact](screenshots/phone-390-club-return-status.jpg) |
| Orders & fulfillment | [Exact](screenshots/desktop-club-order-history.jpg) | [Exact](screenshots/phone-390-club-order-history.jpg) |
| Scripture Scramble | [Navy](screenshots/desktop-game-scramble.jpg) | [Navy](screenshots/phone-390-game-scramble.jpg) |
| Picture Puzzle | [Navy](screenshots/desktop-game-puzzle.jpg) | [Navy](screenshots/phone-390-game-puzzle.jpg) |

The official `@netlify/config@25.7.0` resolver selected the Club package configuration. Auto, explicit root and explicit package resolution each ran production ignore/build guards with exit statuses `[0,1]`. Preview and branch contexts resolve `club-app/dist` and the SPA rewrite. Main production resolves marketing root and `node scripts/social-preview.cjs`. Both Club TOMLs are byte-identical to the opening head. Netlify returned active deploy `6aa23a457443fc00089deafe`, `ready`, `production`, branch `main`, commit `57b37be469569b909095172de0cd5bc392a755b8` and `available_functions=[]`. [Resolver output](netlify.log) · [Published marketing deploy](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe)

The Club integration candidate is ready for David's signed-in walkthrough on the exact draft SHA, followed by his explicit merge decision.

## Family Settings and restore

Chromium checked the same three tier names, prices and intervals in Family Settings and the Store. Both lines read [the shared catalog](../../../shared/club-membership-tiers.json), SHA-256 `8dabea2fe220203d9d2bc42b9aa1eea6bca44781746a83055c2bf6ab494d0841` on the Club, Store draft and Store successor. Family Settings displayed `Paid enrollment is not open yet. Offered by Dustin Courageous LLC, DBA Dustin Courageous.` and rendered zero buttons in the paid tiers card. [Desktop tiers](screenshots/desktop-membership-tiers.jpg) · [390px tiers](screenshots/phone-390-membership-tiers.jpg) · [Club execution](browser.log) · [Store execution](store-spot.log)

```text
Child | $9.99 / month
Family | $19.99 / month
Ministry or homeschool | $49.00 / month
```

The deterministic bootstrap regenerated 121 tables, 25 views and 219 functions with SHA-256 `5f6b856a914919fff2d7462edda0f21f6f1453a0ac374541b4ef4336eeb986b5` and no Git diff. Pinned Supabase CLI 2.118.0 used writable `SUPABASE_HOME` and `DOCKER_CONFIG` paths. Its default public ECR image pulls returned `Forbidden`, and the CLI resolved the same pinned images through the official GHCR mirror. The checks ran against `dc-recovery-isolated` only. [Restore assertions and teardown](restore.log)

```text
PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification
PASS: 94 Auth/PostgREST checks; synthetic data remains only in disposable container for teardown
Catalog, security invariants and paused schedule verification passed
{"project_id_filter":"dc-recovery-isolated","backup":false,"message":"Stopped supabase local development setup."}
```

## Store line

PR #3 itself remains the original draft. The named Store successor is `round9/r9-1`, with code head `b8888590c7afe8e25ceff4141a4cda5a8685147e`, including R9-1's checkout carry at `c3929ff` and the targeted re-application of the legacy mirror diff from `8472516` at `168f293a74fee805e4b9fc0f245a2eccaefc502e`. The two Club React components and shared Club policy module have no place in the standalone Store line. R9-1 owns the sandbox checkout seam. The successor default Deploy Preview remains synthetic and has the same production configuration as the original Store draft. The additional Netlify configuration is in the local `[dev]` section. The final successor also routes Netlify CLI development to an isolated local ledger. Hosted Deploy Preview keeps its deploy-specific ledger.

Node 24.22.3 built both previews and ran the Store baseline and successor suites. Chromium independently used each exact build and the normal Deploy Preview request handler with isolated in-memory synthetic order storage. Both walked eight SKU cases, with HTTP 201 first save and 200 on replay, zero charged, and fulfillment disabled. The gift-box phone review at 390px measured zero overflow and a pending shipping rate. The API returned standard book shipping 799 cents, priority book shipping 1499 cents and gift-box shipping null. The receipt, review, API, order object and static policy page contained the locked text verbatim. [Draft tests](store-draft-test.log) · [Successor tests](store-successor-test.log) · [Draft walkthrough](store-draft-walkthrough.json) · [Successor walkthrough](store-successor-walkthrough.json) · [Exact policy and tier output](store-spot.log) · [Gift Box review](screenshots/store-successor-gift-review.png) · [Gated confirmation](screenshots/store-successor-gift-confirmation.png)

```text
PR #3 draft: ℹ tests 28, ℹ pass 28, ℹ fail 0
Store successor: ℹ tests 29, ℹ pass 29, ℹ fail 0
shipping {"bookStandardPerBookCents":799,"bookPriorityPerBookCents":1499,"giftBoxPerBoxCents":null,"other":null}
```

David can open the existing Store preview to see the synthetic catalog-to-gated-order experience, locked returns text and disabled Pay action. The named successor carries the legacy mirror correction and R9-1's separately gated local sandbox changes. Provider-backed test-mode execution and David's Gift Box shipping rate remain open. The site cannot take a payment.
