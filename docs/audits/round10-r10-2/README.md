# Round 10 Club and Store draft verification

Working repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git`.

## Opening state

GitHub reported both pull requests open, draft and unmerged. The opening PR #2 head was `f619343c2f549a25a985ccbdf57ae79e1b4b132c`. The opening PR #3 head was `9aa30f46883c246e3e45f574a2faff54dadef01c`. The submitted Round 9 finish extract and committed handoff records were available. The separate Round 9 Codex task transcript `6b0c9178` was unavailable in this workspace.

- **David test package present on PR #2.** `git show f619343:docs/audits/round6-r6-2/DAVID_TEST.md` read back the exact-SHA preview route, existing adult sign-in and Family PIN, eight walkthrough surfaces, and one-line pass/note reporting. At opening, the path was last changed by `4ed9c4c59dc8c34deeb3ef55fd2946461d47599b`.
- **Authenticated placements established from the Round 9 branch.** The evidence in [Round 9 R9-2](../round9-r9-2/README.md) records fixture PASS for the populated Club cart, canceled return status, and Orders & fulfillment at four viewport widths. Their Club runtime change was `9389ba649c6f469aaef296249322b343e2042632`, an ancestor of `f619343`. Round 9 used an isolated synthetic adult session, and David's account session remains his acceptance step.
- **Restore and Family Settings established from the branch.** The committed [Round 9 restore](../round9-r9-2/restore.log) records all 14 SQL suites and 94 Auth/PostgREST checks passing. The [Round 9 browser run](../round9-r9-2/browser.log) records the three ruled names, prices and monthly intervals using the shared catalog. [Round 9 R9-6](https://github.com/eaglevisiondigital/dustincourageous/tree/round9/r9-6/docs/audits/round9-r9-6) confirms the Club placement fixes and the PR #3 legacy-mirror defect.
- **PR #3 Store.** The [Round 9 R9-2 evidence](../round9-r9-2/README.md) distinguishes 28/28 on the PR draft from 29/29 on the separately gated R9-1 successor. The Store policy module and root Shipping & Returns page had the locked text. The legacy mirror was the remaining old text. The Store's preview-only handler is synthetic. R10-1 owns the independently gated real NMI runtime on the successor line.

## PR #2 · David test route and executed evidence

The [David test package](../round6-r6-2/DAVID_TEST.md) was clarified at `23cfb325beee94ddb90cc1ded156c73e029ee9c4` and read back from the candidate. It opens PR #2 and its matching Deploy Preview, verifies the preview SHA, uses the existing adult sign-in and Family PIN, and walks Adventure Home, Bible Basecamp, My Books, Activities including both navy games, Trophy Room, Family Hub and Membership & Settings. The final checks cover the populated cart, Orders & fulfillment and tier cards. Its fallback checks out the exact PR head. Return the URL and SHA, desktop and phone details, and one pass/note line per surface. The signed-in hosted route remains part of David's QA. The engineering browser executed the same surfaces using a local synthetic adult and household.

Node 24.22.3 executed the CI build job locally against the same application, shared data, recovery and configuration trees as the final evidence head. This substitutes locally executed commands for a hosted CI run on the evidence-only commit. [Build, app suite and Edge syntax](club.log)

```text
ℹ tests 348
ℹ pass 348
ℹ fail 0
Edge Function syntax check exited 0
```

The existing authenticated Chromium fixture ran against the isolated Vite app. It verified the exact locked policy in the populated cart, unverified canceled-checkout status and Orders & fulfillment at each viewport. Club checkout was disabled. Both game panels rendered on their navy gradient with the expected text and border colors. [Browser output](browser.log) · [Computed styles](computed-styles.json)

```text
desktop: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-320: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-390: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-430: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
```

| Surface | Desktop | 390px |
| --- | --- | --- |
| Populated cart | [Exact](screenshots/desktop-club-cart.jpg) | [Exact](screenshots/phone-390-club-cart.jpg) |
| Checkout return status | [Exact](screenshots/desktop-club-return-status.jpg) | [Exact](screenshots/phone-390-club-return-status.jpg) |
| Orders & fulfillment | [Exact](screenshots/desktop-club-order-history.jpg) | [Exact](screenshots/phone-390-club-order-history.jpg) |
| Scripture Scramble | [Navy](screenshots/desktop-game-scramble.jpg) | [Navy](screenshots/phone-390-game-scramble.jpg) |
| Picture Puzzle | [Navy](screenshots/desktop-game-puzzle.jpg) | [Navy](screenshots/phone-390-game-puzzle.jpg) |
| Membership & Settings | [Tiers](screenshots/desktop-membership-tiers.jpg) | [Tiers](screenshots/phone-390-membership-tiers.jpg) |

Family Settings `club-app/src/components/FamilySettings.tsx` and Store `scripts/store-functions/store-preview/store.mjs` both read `shared/club-membership-tiers.json`. Git returned identical catalog SHA-256 `8dabea2fe220203d9d2bc42b9aa1eea6bca44781746a83055c2bf6ab494d0841` on both lines. The desktop and phone fixtures found no paid-enrollment button. Settings displayed “Paid enrollment is not open yet. Offered by Dustin Courageous LLC, DBA Dustin Courageous.” [Club output](browser.log) · [Store output](store-spot.log)

```text
Child | $9.99 / month
Family | $19.99 / month
Ministry or homeschool | $49.00 / month
```

The official Netlify resolver `@netlify/config@25.7.0` evaluated production, Deploy Preview and branch contexts for automatic, explicit root and explicit package resolution. All three Club production configurations executed the ignore and build guards and returned `[0,1]`. Club preview contexts build `club-app/dist` with the SPA rewrite. Both Club TOMLs are byte-identical to the opening head. The main production config uses marketing root and `node scripts/social-preview.cjs`. The Netlify project API confirmed its current published deploy `6aa23a457443fc00089deafe` as `ready`, `production`, branch `main`, commit `57b37be469569b909095172de0cd5bc392a755b8`, with `available_functions=[]`. [Resolver output](netlify.log) · [Published marketing deploy](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe)

### Isolated Club restore

The deterministic bootstrap regenerated 121 tables, 25 views and 219 functions with zero diff and SHA-256 `5f6b856a914919fff2d7462edda0f21f6f1453a0ac374541b4ef4336eeb986b5`. The pinned CLI 2.118.0 used writable `SUPABASE_HOME` and `DOCKER_CONFIG` directories. Its public ECR pulls returned Forbidden. The official GHCR fallback supplied the pinned images. Restore, concurrency and Auth/PostgREST checks ran only on `dc-recovery-isolated`. Local service credentials were omitted from the evidence. [Restore and teardown output](restore.log)

```text
PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification
PASS: 94 Auth/PostgREST checks; synthetic data remains only in disposable container for teardown
Catalog, security invariants and paused schedule verification passed
{"project_id_filter":"dc-recovery-isolated","backup":false,"message":"Stopped supabase local development setup."}
```

The Club candidate is ready for David's signed-in test on the exact draft SHA and then his explicit merge word.

## PR #3 · Store preview and locked returns

GitHub verified the existing draft source and PR ref fast-forwarded to `02c141852c5d71665feffe0e977dd1546efb9b42`. This is the single-file legacy mirror patch from `168f293a74fee805e4b9fc0f245a2eccaefc502e`, reapplied directly to the PR #3 ancestry. The R10-1 checkout successor already carries the equivalent text via that original commit. The draft remains synthetic and its checkout logic, Netlify configuration and source prices are unchanged. [Landing commit](https://github.com/eaglevisiondigital/dustincourageous/commit/02c141852c5d71665feffe0e977dd1546efb9b42)

**Legacy mirror** · `dustin-courageous-netlify/shipping-returns.html:7`, Shipping & Returns paragraph

- Before · “Shipping and return details will be published before direct website orders open. Until then, book purchases may be fulfilled through third-party retailers or publishing platforms under their applicable shipping and return policies.”
- After · “All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.”

The old sentence was absent across current HTML. Exact text read back in `shipping-returns.html:7`, the legacy mirror at the same line, and `scripts/store-functions/store-preview/returns-policy.cjs:1`. The local build also rendered it on the root policy page and returned it in the Store API. Store checkout review and order records carried the same text via the shared Store module. [Store spot checks](store-spot.log)

```text
ℹ tests 28
ℹ pass 28
ℹ fail 0
[social-preview] Approved 1200x630 artwork connected to 25 HTML pages.
```

The local preview build of the exact SHA and isolated in-memory test order store exercised eight SKU cases and their retries through the normal Store preview handler. Each first save returned HTTP 201 and each replay HTTP 200. All eight had charge zero, fulfillment disabled and Pay disabled. The gift-box review at 390px fit the viewport and showed its pending rate. Book standard and priority rates were 799 and 1499 cents. Gift Box shipping was null. [Store suite](store.log) · [Browser output](store-browser.log) · [Per-SKU records](store-orders) · [Walkthrough results](store-walkthrough.json) · [390px Gift Box review](screenshots/store-phone-390-gift-review.png)

The Store preview shows the synthetic catalog-to-gated-order experience with the approved returns text. GitHub returned Netlify status `success` for `02c1418` at the [Store Deploy Preview](https://deploy-preview-3--dustincourageous.netlify.app/store-preview/). Direct probes of both hosted aliases returned `curl: (56) CONNECT tunnel failed, response 403`, so the browser walkthrough used the exact local build. Verify the served revision matches PR #3 when opening it. The named remainders are provider-backed activation evidence from R10-1 and David's Gift Box shipping ruling. The site cannot take a payment.
