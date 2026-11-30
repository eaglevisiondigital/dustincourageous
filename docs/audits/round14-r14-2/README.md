# R14-2 Club and Store draft verification

Working repository `eaglevisiondigital/dustincourageous`, remote `https://github.com/eaglevisiondigital/dustincourageous.git`.

Netlify reports production deploy `6aa23a457443fc00089deafe` ready from main `57b37be469569b909095172de0cd5bc392a755b8` with `available_functions: []`. The site cannot take a payment. Both draft PRs remain held for their stated release gates. [Production deploy](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe) · [PR #2](https://github.com/eaglevisiondigital/dustincourageous/pull/2) · [PR #3](https://github.com/eaglevisiondigital/dustincourageous/pull/3)

## What Round 13 left

The opening GitHub read-back agreed with R14-1. PR #2 opened at `0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3`, ahead of the expected `4a99cb6` only in its acceptance instructions. PR #3 opened at `02c141852c5d71665feffe0e977dd1546efb9b42`. R13-2 recorded Case A for the Club, including the exact local fallback when the hosted Club alias returned proxy 403. R13-2 closed the legacy Store mirror as already verbatim and documented its original landing at `02c1418`. The Round 13 TLC 3 and TLC 4 closure evidence was a named record gap. Round 14 reproduced the hero defect and executed a new full-scroll review. [R14-1 foundation](https://github.com/eaglevisiondigital/dustincourageous/blob/e534465c15d7e221ae0a143bcee0736eb2689f2b/docs/launch/2026-11-30-round14-foundation.md) · [R13-2 record](https://github.com/eaglevisiondigital/dustincourageous/blob/95a086c61fe0f2b493a08a07eb44c269eca17c89/docs/audits/round13-r13-2/README.md)

## Club

PR #2's runtime successor is `c06b8f68c7f23d030444ff4aa373dc83b08f8aef`. The test package is `docs/audits/round6-r6-2/DAVID_TEST.md`, last edited at `0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3`. `git show` read back its full contents from the candidate and the digest was `ca45430595337d301280be0d871410b6fe1eb5a52cdbf14d18d3a6160fb44e7b`. It specifies the same-SHA preview or exact checkout, signed-in desktop and phone, Sally, Kid View and PIN, eight walkthrough surfaces, the tier cards and authenticated Store and Orders checks. [Test package](https://github.com/eaglevisiondigital/dustincourageous/blob/c06b8f68c7f23d030444ff4aa373dc83b08f8aef/docs/audits/round6-r6-2/DAVID_TEST.md) · [Full read-back](package-readback.log)

The hosted alias probe printed `curl: (56) CONNECT tunnel failed, response 403`. Vite's exact candidate checkout returned `HTTP 200`. [Probe and head outputs](heads-and-preview.log) Chromium used an isolated synthetic household, prerecorded application fixtures and actual local UI controls. The fixture requests never reached hosted Auth or family records. The real local Supabase integration was tested separately.

| Walkthrough step | Result |
| --- | --- |
| Preview or exact checkout | PASS on the documented exact local fallback, HTTP 200. Hosted alias blocked by proxy 403. |
| Sign in, select Sally, lock | PASS. Sign In form returned synthetic Auth HTTP 200. Sally's View Adventure opened “Hey, Sally!”. Unlock Family Hub remained reachable in locked view and local PIN RPC returned HTTP 200. |
| Adventure Home | PASS. Three child selections rendered the shared template and correctly personalized copy. See the home row and child rows in the [scroll record](scroll-results.md). |
| Bible Basecamp | PASS. Chromium read the full KJV text of 2 Timothy 1:7. Memory, Devotionals, Who I Am, and Prayer opened and scrolled. |
| My Books | PASS. The No-Fear Secret™ rendered all seven required Book Adventure rows. |
| Activities Center | PASS. The approved Activities sign and four cards render on the existing activity template. Scripture Scramble and Picture Puzzle opened and their controls were exercised. |
| Scripture Scramble | PASS. The card remained navy. A tile could be placed, a hint rendered, and Read the Verse opened the verse. |
| Picture Puzzle | PASS. The card remained navy. The Champion board held 40 pieces, two selections swapped pieces, and the phone workbench scrolled within its panel. |
| Trophy Room | PASS. The selected child's Trophy Room reached document end at each measured width. |
| Family Hub | PASS. Family Overview and child progress/rewards/notification/reading panels, Family, Groups, Events, Store, and four Settings tabs reached document end. |
| Settings and authenticated Store/Orders | PASS. Chromium read three ruled monthly tiers and the exact locked policy in the populated cart, canceled checkout return and Orders & fulfillment. Checkout remained disabled. |

[Ordered browser and full-scroll output](club-browser.log) · [Per-surface geometry](scroll-results.md) · [Desktop tiers](screenshots/desktop-membership-tiers.jpg) · [Phone tiers](screenshots/phone-390-membership-tiers.jpg)

Club and Store both load `shared/club-membership-tiers.json`. `git show …:shared/club-membership-tiers.json | sha256sum` returned `8dabea2fe220203d9d2bc42b9aa1eea6bca44781746a83055c2bf6ab494d0841` on both lines. Chromium read Child `$9.99 / month`, Family `$19.99 / month`, and Ministry or homeschool `$49.00 / month`. Settings showed “Paid enrollment is not open yet. Offered by Dustin Courageous LLC, DBA Dustin Courageous.” The paid section contained zero enrollment buttons. [Club output](club-browser.log) · [Store tier output](store-runtime-verification.log)

After redirecting the default read-only npm cache to the workspace, `npm ci --ignore-scripts` installed the exact lockfile. The fresh local equivalent of the build job ran `npm run build`, `npm test`, and the checked-in CI TypeScript Edge syntax command on `c06b8f6`. GitHub Actions separately reports both exact-head jobs completed successfully. [Output](club-checks.log) · [Exact-head Club CI](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46424066491)

```text
ℹ tests 348
ℹ pass 348
ℹ fail 0
ℹ skipped 0
Edge Function syntax exit 0
```

The first local platform launch stopped during the CLI Auth and Storage container health gate, which interrupted the database checkout concurrency run with “the database system is shutting down”. The recovery used pinned Supabase CLI `2.118.0`, the official GHCR image registry, `--ignore-health-check`, and omitted unused Storage API. The fixed-port local Auth/PostgREST checks themselves then established successful service behavior. In one isolated lifecycle the deterministic generation, 14 named SQL suites, concurrency, 94 Auth/PostgREST tests, post-test catalog/ACL/paused-schedule comparison and teardown all passed. [Restore command output](restore.log)

```text
Generated 121 tables, 25 views, 219 functions; SHA256 5f6b856a914919fff2d7462edda0f21f6f1453a0ac374541b4ef4336eeb986b5
PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification
PASS: 94 Auth/PostgREST checks; synthetic data remains only in disposable container for teardown
Catalog, security invariants and paused schedule verification passed
Stopped supabase local development setup.
```

The official `@netlify/config@25.7.0` resolver checked automatic Club discovery, explicit Club package and root-only fallback. In all three production resolutions `ignore: exit 0` skipped regular builds and `command: exit 1` failed before a build hook could produce Club assets. Both shell commands were actually executed, yielding `guardExits: [0,1]`. Preview and branch contexts resolved to `club-app/dist` with the SPA rewrite. Production on main resolves to `publish: "."` and `node scripts/social-preview.cjs`. [Resolver output](netlify-resolution.log)

**Club close.** PR #2 stands **DAVID-TEST-READY** at `c06b8f6` on the documented exact-checkout route. David owns the signed-in desktop and phone walkthrough and his separate merge word. The merge is HELD.

## TLC 3 and TLC 4

**TLC 3 CLOSED.** On `0ac7028`, desktop Adventure Home clipped the “NO FEAR HERE!” image at the right edge. The Book count, Bible mark and Trophy medallion covered portions of the sign. Phone Adventure Home and Family Overview hid the sign, Bible and Books let text run over it, and the separate Activities artwork cropped its approved “ADVENTURE AWAITS!” sign. Desktop Family Overview and phone Trophy were included for regression coverage. The first candidate showed the complete Family sign source but 320 px Family copy still covered it. `c06b8f6` anchors shared art at the sign edge, reserves the sign area for the responsive heading/copy and the desktop status marks, and adjusts narrow image crop sizing. It preserves both approved images. [Correcting commit](https://github.com/eaglevisiondigital/dustincourageous/commit/c06b8f68c7f23d030444ff4aa373dc83b08f8aef) · [Before desktop](screenshots/before-desktop-heroes.jpg) · [Before phone](screenshots/before-phone-390-heroes.jpg)

| Surface | Desktop | Phone |
| --- | --- | --- |
| Adventure Home, Sally | [1440](screenshots/desktop-kid-home.jpg) | [390](screenshots/phone-390-kid-home.jpg) |
| Adventure Home, QA Comet | [1440](screenshots/desktop-kid-personal-comet.jpg) | [390](screenshots/phone-390-kid-personal-comet.jpg) |
| Adventure Home, QA Nova | [1440](screenshots/desktop-kid-personal-nova.jpg) | [390](screenshots/phone-390-kid-personal-nova.jpg) |
| Bible Basecamp | [1440](screenshots/desktop-kid-bible.jpg) | [390](screenshots/phone-390-kid-bible.jpg) |
| My Books | [1440](screenshots/desktop-kid-books.jpg) | [390](screenshots/phone-390-kid-books.jpg) |
| Trophy Room | [1440](screenshots/desktop-kid-trophies.jpg) | [390](screenshots/phone-390-kid-trophies.jpg) |
| Family Overview | [1440](screenshots/desktop-family-overview.jpg) | [320](screenshots/phone-320-family-overview.jpg) · [390](screenshots/phone-390-family-overview.jpg) |
| Activities Center | [1440](screenshots/desktop-kid-activities.jpg) | [390](screenshots/phone-390-kid-activities.jpg) |

**TLC 4 CLOSED for the exercised Kid View and Family Hub surfaces.** The per-surface log records start, final scroll offset, document limit and viewport width. Screenshots accompany the affected hero surfaces plus key full-length routes. The fixture exercises published UI with synthetic household data and the available, gated Book One shelf. David's authenticated hosted walkthrough still owns account-specific acceptance. [Per-surface checklist and measurements](scroll-results.md) · [Browser log](club-browser.log)

## Store

PR #3 advanced from `02c1418` to `3b3504de19719d7b0938a49e8c86ee7dc2a5529c`. `git diff --exit-code 02c1418 3b3504d -- scripts netlify.toml package.json package-lock.json` exited 0. The successor changes three book-date HTML surfaces. R14-5's activation rehearsal is independently tracked on its handoff branch. [Store successor](https://github.com/eaglevisiondigital/dustincourageous/commit/3b3504de19719d7b0938a49e8c86ee7dc2a5529c) · [Exact-head Store CI](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46423154251) · [Ready exact-head preview metadata](https://app.netlify.com/projects/dustincourageous/deploys/6b0d7210860a99f5f226e063)

Local `npm test` returned 28 tests, 28 pass, 0 fail, 0 skipped. The existing Chromium walkthrough exercised all eight products or variants against the actual preview handler with disposable local storage, saving each once with HTTP 201 and replaying the same order with HTTP 200. Each record kept `payment_gated`, `"chargeCents": 0`, and `"fulfillment": "disabled"`. Netlify metadata reported the exact preview ready. Direct browser access from the cloud returned proxy 403, so the rendered verification used the exact local revision marker. [Quoted tests and browser statuses](store-checks.log) · [Individual orders and index](store-orders) · [Store spot checks](store-runtime-verification.log)

The approved dates are established by `79f042d` and the dated README entries in `06e2a40`. The stale homepage launch cards, series roadmap and collection cards, their legacy mirror, and the legacy Books page progressed from “August 31, 2026” / “September 30, 2026” to “September 30, 2026” / “October 30, 2026”. Chromium rechecked both titles and dates on `/books.html`, the homepage and both mirror pages at 1440 and 390 px. The Book Two card at `/books.html#book2` opened “What Is the Big Things Miracle™ About?” and retained Get Release Updates. The current Store checkout catalog contains the Book One formats and no Book Two SKU. These website dates are the site’s published schedule. [Approval commit](https://github.com/eaglevisiondigital/dustincourageous/commit/79f042d7ce36314f8c2d0cfc25bdec0672690ce9) · [Book One desktop](screenshots/store-book-1-1440.jpg) · [Book One phone](screenshots/store-book-1-390.jpg) · [Book Two desktop](screenshots/store-book-2-1440.jpg) · [Book Two phone](screenshots/store-book-2-390.jpg)

| Returns insertion point | Exact text read back | Result |
| --- | --- | --- |
| `shipping-returns.html:7` → built root Shipping & Returns `#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| **Legacy mirror** `dustin-courageous-netlify/shipping-returns.html:6` → `#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| `scripts/store-functions/store-preview/returns-policy.cjs:1` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| `scripts/build-store-preview.cjs:26` → built `/store-preview/policy.html#returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| `scripts/store-functions/store-preview/store.mjs:57` → `GET /api/store-preview` `policy.returns` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| `scripts/store-preview/store.mjs:187` → checkout review `#checkout-policy .store-policy-text` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| `scripts/store-preview/store.mjs:273` → gated receipt `#receipt-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| `scripts/store-functions/store-preview/store.mjs:122` → persisted `returnsPolicy` in all eight orders | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS 8/8 |

The tracked whole-tree policy search also matched test assertions. The actual runtime insertions were followed from the source modules and checked against built HTML, browser receipts and saved records. The legacy mirror predecessor `9aa30f4` read “Shipping and return details will be published before direct website orders open. Until then, book purchases may be fulfilled through third-party retailers or publishing platforms under their applicable shipping and return policies.” The earlier landing `02c1418` replaced it with the locked wording shown above, which still renders verbatim at `3b3504d`. [Phrase search and source text](policy-source.log) · [Runtime policy results](store-runtime-verification.log) · [Legacy fix](https://github.com/eaglevisiondigital/dustincourageous/commit/02c141852c5d71665feffe0e977dd1546efb9b42)

**Store close.** David sees the revised book schedule, the preview catalog, cart, checkout review, gated synthetic confirmation and locked policy, including the legacy mirror. Gift Box shipping stays visibly pending, with `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` unset and David owning the ruling. The executed catalog output reads `{"bookStandardPerBookCents":799,"bookPriorityPerBookCents":1499,"giftBoxPerBoxCents":null,"other":null}`. Payment readiness follows R14-1 and R14-5. [Phone Gift Box review](screenshots/store-gift-box-review-390.png) · [Store policy and product verification](store-runtime-verification.log)
