# R15-2 Club and Store verification

Working repository `eaglevisiondigital/dustincourageous`, remote `https://github.com/eaglevisiondigital/dustincourageous.git`.

Production serves the marketing site on `main` at `57b37be469569b909095172de0cd5bc392a755b8`. Netlify's current published deploy `6aa23a457443fc00089deafe` is `ready`, `context: production`, `branch: main`, and `available_functions: []`. The site cannot take a payment. [Production deploy](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe)

## Opening and closing heads

| Line | Opened | GitHub read-back at verification |
| --- | --- | --- |
| Club draft PR #2 | `c06b8f68c7f23d030444ff4aa373dc83b08f8aef` | `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2` |
| Store draft PR #3 | `3b3504de19719d7b0938a49e8c86ee7dc2a5529c` | `e880e9da5fc385eea378bc6c108d10d1fad89d20` |
| Club base | `29301138b40644a9f38973048834c656b497b1a9` | `29301138b40644a9f38973048834c656b497b1a9` |
| Public `main` | `57b37be469569b909095172de0cd5bc392a755b8` | `57b37be469569b909095172de0cd5bc392a755b8` |

R15-1's foundation agreed with the opening GitHub reads. R14-2 closed its engineering walkthrough on the documented exact local fallback, TLC 3 with a shared hero fix, TLC 4 for the exercised surfaces, and the legacy Store policy mirror as already verbatim. The signed-in David acceptance and merge word remained held. The final Club successor carries R15-4's shared Signup and Family Settings tier component and release-update copy. The final Store successor carries the R15-2 book presentation fix and R15-4's release-update copy. Both PRs are open, draft and unmerged. [R15-1 foundation](https://github.com/eaglevisiondigital/dustincourageous/blob/2c768c976fad0f719779d1be856ed2fc7a836ec0/docs/launch/2026-11-30-round15-foundation.md) · [R14-2 closing record](https://github.com/eaglevisiondigital/dustincourageous/blob/80be83846eaf974cae7960f21859523924a42bf0/docs/audits/round14-r14-2/README.md) · [GitHub refs and probes](heads-and-hosted.log)

## Club acceptance package

CLOSED for the engineering package and exercised walkthrough. `git show` read back `docs/audits/round6-r6-2/DAVID_TEST.md` from the final Club head. Its last change was `0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3`, with SHA-256 `ca45430595337d301280be0d871410b6fe1eb5a52cdbf14d18d3a6160fb44e7b`. It identifies the same-SHA hosted route and the exact-checkout fallback, the adult and child route, the eight user-facing surfaces, the tier and policy checks, and the report format. The exact hosted alias probe reached a cloud CONNECT proxy 403, and the exact Vite checkout returned HTTP 200. The local Chromium run used intercepted synthetic Auth and household data. David’s account was outside that fixture. [Full package read-back](package-readback.log) · [Package on final PR](https://github.com/eaglevisiondigital/dustincourageous/blob/ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2/docs/audits/round6-r6-2/DAVID_TEST.md)

| Walk step | Final observed result |
| --- | --- |
| Preview revision and fallback | PASS. GitHub gave the candidate SHA. Local fallback HTTP 200. Hosted Connect proxy 403. |
| Sign in, Sally, lock and unlock | PASS at 1440px and 390px. `synthetic Sign In HTTP 200; Family Hub Walker Family` and `Sally View Adventure; Lock Kid View; synthetic PIN unlock HTTP 200; Family Hub restored`. |
| Adventure Home | PASS. Sally, QA Comet and QA Nova loaded personalized home headings. Each reached top-to-bottom scroll limits on the same shared template. |
| Bible Basecamp | PASS. The complete KJV verse was asserted in Chromium. Memory, Devotionals, Who I Am and Prayer each loaded and scrolled. |
| My Books | PASS. The No-Fear Secret™ showed exactly seven Book Adventure steps. The published-subset fixture exercised the shelf. |
| Activities Center | PASS. Scripture Scramble, Picture Puzzle, Courage Missions and Coloring opened and the app entered the digital coloring studio. |
| Scripture Scramble | PASS. Navy computed text/background/border, one tile placed, hint visible and Read the Verse opened. |
| Picture Puzzle | PASS. Navy computed text/background/border, 40 Champion pieces, two selected pieces swapped, picture reveal visible and wide board scrolling constrained to its workbench. |
| Trophy Room | PASS. Selected-child layout rendered and reached document end at all four widths. |
| Family Hub | PASS. Overview, child detail, Family, Groups, Events, Store and all exercised Settings tabs rendered and reached their bottom. |
| Settings and authenticated order policy | PASS. Three ruled monthly tiers and seller text matched, and Chromium read the verbatim policy in populated cart, canceled return status and Orders & fulfillment. Checkout button was disabled. |

[Login and PIN output](club-login-check.log) · [Browser output](club-final-browser.log) · [Geometry and gameplay interactions](computed-styles.json)

CLOSED for the tier and seller display. Both final lines returned identical `shared/club-membership-tiers.json` SHA-256 `8dabea2fe220203d9d2bc42b9aa1eea6bca44781746a83055c2bf6ab494d0841`. At all widths Chromium observed Child `$9.99 / month`, Family `$19.99 / month`, Ministry or homeschool `$49.00 / month`, “Paid enrollment is not open yet. Offered by Dustin Courageous LLC, DBA Dustin Courageous.” and zero paid enrollment buttons. [Tier source digests](tier-source.log) · [Desktop tier cards](screenshots/desktop-membership-tiers.jpg) · [Phone tier cards](screenshots/phone-390-membership-tiers.jpg)

CLOSED for the build and app checks. With Node `24.22.3`, the locked dependencies were installed using `npm ci --ignore-scripts`. `npm run build`, `npm test` and the exact CI TypeScript Edge Function syntax command ran on the final Club SHA. The local suite recorded the following. [Full local command output](club-final-checks.log) · [Hosted build output](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46481667495/job/142070347869)

```text
ℹ tests 348
ℹ pass 348
ℹ fail 0
ℹ skipped 0
Edge Function syntax exit 0
```

CLOSED for isolated restoration. The final Club candidate ran the pinned Supabase CLI `2.118.0`. The first default public ECR pull returned `Forbidden`. Images were pulled from Supabase's official GHCR mirror, then the disposable platform was started with the recorded options. The generator reported `Generated 121 tables, 25 views, 219 functions`; the bootstrap diff exited zero. The 14 named SQL suites, concurrency, 94 Auth/PostgREST checks, catalog/ACL/schedule recheck and teardown passed independently in hosted CI and locally. The hosted test-merge tree and the final Club tree both resolved to `8c0191d75f7309ee40e39aaeeca2a3dbd0d55283`, and their whole-tree diff exited zero. [Local restore output](club-local-restore.log) · [Hosted excerpts](club-hosted-recovery.log) · [Hosted job](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46481667495/job/142070347139)

```text
PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification
PASS: 94 Auth/PostgREST checks; synthetic data remains only in disposable container for teardown
Catalog, security invariants and paused schedule verification passed
START=0 RESTORE=0 AUTH_POSTGREST=0 VERIFY=0 STOP=0
```

**Club close. PR #2 stands DAVID-TEST-READY at `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2` on the documented exact-checkout route.** The only remaining steps are David’s signed-in desktop and phone test, then his separate merge word. The merge stays HELD until the walkthrough passes and David’s own test pass stands complete.

CLOSED for Netlify production hold. `@netlify/config@25.7.0` was executed for Club automatic selection, explicit app package selection and a scratch root-only fallback, plus `main` independently. Club preview and branch contexts publish `club-app/dist` with valid SPA routing. Club production `ignore: exit 0` and `command: exit 1` executed with `guardExits: [0,1]` for all three selections. Main resolves to `publish: "."` and `node scripts/social-preview.cjs`. The first explicit local resolution used the repository root as its working directory together with `packagePath` and resolved `dist` relative to root. Setting the working directory to the app package and explicitly naming its config verified `club-app/dist`; automatic and root-only controls independently verified the same exact final production guards. [Resolver output](netlify-config.log)

## TLC 3 and TLC 4

**TLC 3 CLOSED, re-verified.** Round 14 applied the shared template fix at `c06b8f68c7f23d030444ff4aa373dc83b08f8aef`. Each final screenshot pair was visually read. The seven surfaces using that art show the complete “NO FEAR HERE!” sign. Activities Center retains its own approved “ADVENTURE AWAITS!” sign, also completely legible. [Original template fix](https://github.com/eaglevisiondigital/dustincourageous/commit/c06b8f68c7f23d030444ff4aa373dc83b08f8aef)

| Hero checked | 1440px | 390px |
| --- | --- | --- |
| Adventure Home, Sally | [Desktop](screenshots/desktop-kid-home.jpg) | [Phone](screenshots/phone-390-kid-home.jpg) |
| Adventure Home, QA Comet | [Desktop](screenshots/desktop-kid-personal-comet.jpg) | [Phone](screenshots/phone-390-kid-personal-comet.jpg) |
| Adventure Home, QA Nova | [Desktop](screenshots/desktop-kid-personal-nova.jpg) | [Phone](screenshots/phone-390-kid-personal-nova.jpg) |
| Bible Basecamp | [Desktop](screenshots/desktop-kid-bible.jpg) | [Phone](screenshots/phone-390-kid-bible.jpg) |
| My Books | [Desktop](screenshots/desktop-kid-books.jpg) | [Phone](screenshots/phone-390-kid-books.jpg) |
| Trophy Room | [Desktop](screenshots/desktop-kid-trophies.jpg) | [Phone](screenshots/phone-390-kid-trophies.jpg) |
| Family Overview | [Desktop](screenshots/desktop-family-overview.jpg) | [Phone](screenshots/phone-390-family-overview.jpg) |
| Activities Center | [Desktop](screenshots/desktop-kid-activities.jpg) | [Phone](screenshots/phone-390-kid-activities.jpg) |

**TLC 4 CLOSED for the exercised Kid View and Family Hub surfaces.** The complete Round 14 exercised set was rerun at 1440, 320, 390 and 430px. The browser reached the measured bottom for all 42 surfaces at each width and reported zero document overflow, uncaught browser errors or console errors at each width. The protected digital reader was outside the exercised entitled-content fixture and David owns his account-specific walkthrough. [Full scroll results](scroll-results.md) · [Scripture Scramble desktop](screenshots/desktop-game-scramble.jpg) · [Scripture Scramble phone](screenshots/phone-390-game-scramble.jpg) · [Puzzle desktop](screenshots/desktop-game-puzzle-40.jpg) · [Puzzle phone](screenshots/phone-390-game-puzzle-40.jpg)

## Returns policy on both final lines

CLOSED. Searched both final candidate trees for variants of “all sales final”, “damaged”, “wrong item”, “replaced or refunded”, and insertion identifiers. The two static Club HTML files were read in source because the Club SPA does not deploy those marketing routes. The Club placements and the Store review and gated receipt were exercised in a browser. Runtime policy and record fields were read back. [Source search](policy-source.log) · [Club browser results](club-final-browser.log) · [Store browser and API results](store-product-check.log) · [Individual persisted fixtures](store-orders)

| Line and insertion | Exact text read from source or rendered | Result |
| --- | --- | --- |
| Club root `shipping-returns.html` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| Club legacy `dustin-courageous-netlify/shipping-returns.html` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| Club shared `shared/returns-policy.json` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| Club populated cart `FamilyStore.tsx` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS 4/4 widths |
| Club canceled checkout return `FamilyStore.tsx` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS 4/4 widths |
| Club Orders & fulfillment `OrderHistoryCard.tsx` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS 4/4 widths |
| Store root `shipping-returns.html#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| **Store legacy mirror** `dustin-courageous-netlify/shipping-returns.html#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS, present since `02c1418` |
| Store source `scripts/store-functions/store-preview/returns-policy.cjs` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| Store rendered `/store-preview/policy.html#returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| Store API `/api/store-preview` `policy.returns` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| Store review `#checkout-policy .store-policy-text` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS desktop and phone |
| Store gated receipt `#receipt-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS desktop and phone |
| Store persisted `returnsPolicy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS 8/8 SKU records |

**Legacy Store mirror CLOSED, re-verified.** `02c141852c5d71665feffe0e977dd1546efb9b42` replaced “Shipping and return details will be published before direct website orders open. Until then, book purchases may be fulfilled through third-party retailers or publishing platforms under their applicable shipping and return policies.” The final Store branch and the mirror's locally served source both carry the exact locked wording quoted in its own row. [Original landing](https://github.com/eaglevisiondigital/dustincourageous/commit/02c141852c5d71665feffe0e977dd1546efb9b42) · [Final browser read-back](store-product-check.log)

## Book product pages and Store checkout

The built Store preview inherited white product cards and story dialogs. `11f015d54e814d08e93522f834295b20b1fead85` corrected the two surfaces through the generated `/books.html` stylesheet. It also adds Book One shipping text sourced from the exact checkout configuration. The published marketing build, existing page layout, approved titles and dates, and configured amounts are preserved. Chromium recorded `linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57))` with `rgb(52, 119, 187)` soft borders on both cards and navy backgrounds in both stories. [Fix commit](https://github.com/eaglevisiondigital/dustincourageous/commit/11f015d54e814d08e93522f834295b20b1fead85) · [Prior white card](https://github.com/eaglevisiondigital/dustincourageous/blob/80be83846eaf974cae7960f21859523924a42bf0/docs/audits/round14-r14-2/screenshots/store-book-1-1440.jpg)

- **Book One CLOSED.** The No-Fear Secret™. September 30, 2026. `$14.99` paperback and `$19.99` hardcover. The card displays “Standard Book One shipping is $7.99 per book. Priority shipping for one book is $14.99.” Story and product card passed the preview navy check at desktop and phone sizes. No prayers appear in the product copy. The story presents fear as something Dustin overcomes through faith and depicts the antagonist defeated. [Desktop](screenshots/store-book-1-1440.jpg) · [Phone](screenshots/store-book-1-390.jpg)
- **Book Two CLOSED for its release-update surface.** Little Kids Can Do BIG Things Miracle™. October 30, 2026. The book card and story are navy at both widths. The card exposes “Get Release Updates”. The catalog has zero Book Two checkout SKUs, and the card displays no price or shipping quote. Its copy describes prayer, listening to God, obedience and action on a big idea. [Desktop](screenshots/store-book-2-1440.jpg) · [Phone](screenshots/store-book-2-390.jpg)

CLOSED for Store final-head checks. The exact local revision `e880e9da5fc385eea378bc6c108d10d1fad89d20` ran `node scripts/social-preview.cjs && node scripts/build-store-preview.cjs` and `npm test`. Chromium then ran `node scripts/store-preview-walkthrough.mjs` against the exact revision marker, the checked-in Store handler, and isolated synthetic records. Each SKU saved at `201` and replayed at `200` with the same order ID, `payment_gated`, `chargeCents: 0`, and `fulfillment: disabled`. The Store button remained disabled. The configured fields show `{"bookStandardPerBookCents":799,"bookPriorityPerBookCents":1499,"giftBoxPerBoxCents":null,"other":null}`. Gift Box shipping is visibly pending and David owns the ruling. The test used no payment dispatch. [Full Store unit output](store-final-checks.log) · [Eight browser IDs and status pairs](store-walkthrough.log) · [Per-order records](store-orders/walkthrough-index.json) · [Phone Gift Box review](screenshots/store-gift-box-review-390.png)

```text
ℹ tests 28
ℹ pass 28
ℹ fail 0
ℹ skipped 0
```

The hosted Store run on the exact SHA also reported 28 passing tests and eight `201`/`200` observations. Netlify metadata read back `{"id":"6b0dbd4aba8d6a3f48b6ba5d","state":"ready","context":"deploy-preview","commit_ref":"e880e9da5fc385eea378bc6c108d10d1fad89d20","review_id":3}`. Direct alias access from the cloud independently returned a CONNECT proxy `403`, so the exact local run also provided direct visual evidence. [Hosted test excerpt](store-hosted.log) · [Hosted job](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46482324659/job/142072656264) · [Exact Netlify preview metadata](https://app.netlify.com/projects/dustincourageous/deploys/6b0dbd4aba8d6a3f48b6ba5d)

Store payment activation remains separately gated under R15-1. `git diff --exit-code 3b3504d e880e9d -- scripts/store-functions scripts/store-preview/store.mjs scripts/store-preview/nmi-hosted-fields.mjs netlify.toml` returned zero with no output. The Store draft retains its opening checkout/payment runtime. The PR #3 successor extends the existing draft, and its production context still publishes the marketing root. No merges or production deployments were conducted in this handoff.
