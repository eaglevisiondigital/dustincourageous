Working repository `eaglevisiondigital/dustincourageous`, remote `https://github.com/eaglevisiondigital/dustincourageous.git`, branch `r17-5`.

# R17-5 final verification and consolidation

**NOT READY FOR PRODUCTION because the site cannot take a payment.** Netlify production serves the marketing site from `main` at `57b37be469569b909095172de0cd5bc392a755b8` with `available_functions=[]`. Both PRs remain open drafts. [Production][production] · [Closing inventory and complete David list][inventory]

## GitHub and Netlify

```text
$ git ls-remote origin refs/heads/main refs/heads/build/adventure-club-app refs/pull/2/head refs/pull/3/head refs/heads/r17-1 refs/heads/r17-2 refs/heads/r17-3 refs/heads/r17-4 refs/heads/r17-5
29301138b40644a9f38973048834c656b497b1a9	refs/heads/build/adventure-club-app
57b37be469569b909095172de0cd5bc392a755b8	refs/heads/main
bebe6bb813fde23782d4a65fdfd5a8c3221a82a0	refs/heads/r17-1
dd7febaac3d5f3e185cc13a98ad42a519a31922e	refs/heads/r17-2
0112948b6f390a7e965661c83fb1c3f9a3139e08	refs/heads/r17-3
4d47e126de6df60f2c0a93f63bbaed18cab6dbd3	refs/heads/r17-4
ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2	refs/pull/2/head
e880e9da5fc385eea378bc6c108d10d1fad89d20	refs/pull/3/head
```

GitHub PR metadata was read again by pull number and exact SHA. PR #2 is open, draft, unmerged, head `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2`, base `build/adventure-club-app`. PR #3 is open, draft, unmerged, head `e880e9da5fc385eea378bc6c108d10d1fad89d20`, base `main`. Exact-head Actions returned `Adventure Club CI 46481667495 completed success` and `Store Preview Evidence 46482324659 completed success`. No discrepancy from R17-1's opening refs or R17-4's exact read-back. R17-5's own delivered ref is checked with `git ls-remote --heads origin refs/heads/r17-5` after pushing this record and is quoted with the immutable result in the handoff report. [Provider JSON output](provider-readback.json) · [R17-4 check and state details][merge]

Netlify `netlify_deploy_get_deploy_for_site` for project `ef2fca5e-08b2-4c3d-960e-e5c2c4fad6be` and deploy `6aa23a457443fc00089deafe` returned state `ready`, context `production`, branch `main`, commit `57b37be469569b909095172de0cd5bc392a755b8`, `available_functions=[]`, `required_functions=[]` and `required_edge_functions=[]`. The active production deploy ID agrees with the opening project lookup. [Read-back](provider-readback.json) · [Production][production]

## Rulings ancestry

The original Round 3 evidence commits `37aa25f` and `4e6c73a` resolve from their owning branches. For each of PR #2 and PR #3, `git merge-base --is-ancestor <ruling> <head>` exited `1` for both original commits. PR #2 carries the returns ruling through `f1e6bea` and `9389ba6`, and the games application through `c7d712c` and `d58e6e8` (exits `0`). PR #3 carries the returns ruling through `9aa30f4` and legacy `02c1418` (exits `0`), and `git ls-tree -d --name-only e880e9da5fc385eea378bc6c108d10d1fad89d20 club-app` was empty. Both games are exercised on the Club tree. [Exact ancestry and source output](static-readback.log) · [Foundation][foundation]

## Per-item verification

| Item | Result | Evidence and scope |
| --- | --- | --- |
| Seller display | PASS | Store API `{"legalName":"Dustin Courageous LLC","tradeName":"Dustin Courageous"}` and footer matched. Club public signup and signed-in Settings rendered “Offered by Dustin Courageous LLC, DBA Dustin Courageous.” [Store spot](store-spot.log) · [Club spot](club-spot.log) |
| Club tiers in Store, signup and Family Settings | PASS | Every surface rendered Child `$9.99 / month`, Family `$19.99 / month` and Ministry or homeschool `$49.00 / month`. [Store spot](store-spot.log) · [Club spot](club-spot.log) |
| Gift Box $69.99 and unset shipping | PASS | Exact Store card, review and configuration gave `$69.99`, pending shipping and `giftBoxPerBoxCents=null`. DAVID owns the rate. Standalone label disparity is separately named below. [Store spot](store-spot.log) |
| T-shirts | PASS | Exact Store prices kids `$19.99` and adult `$25.00`. White sample and isolated test quote stay DAVID gates. [Store spot](store-spot.log) |
| Governing book shipping configuration | PASS | `bookStandardPerBookCents:799` and `bookPriorityPerBookCents:1499`. Two standard books quote `1598` cents and one priority book quotes `1499` cents. [Store spot](store-spot.log) |
| Multi-book priority on exact PR #3 | FAIL | Exact PR #3 returns HTTP `201` with `2998` cents for two books. R17-2 proved the isolated successor rejects this with HTTP `400`. ENGINEER owns selected-draft landing and recheck. [Store spot](store-spot.log) · [R17-2][gates] |
| 390px Store marketing containment and standalone Gear/Gift Box labels | FAIL | Exact PR #3 homepage measured 390/434. The standalone prices retain older pending language. R17-2 proved candidate parity and 390/390. ENGINEER owns landing. [Store spot](store-spot.log) · [R17-2][gates] |
| PR #3 Book One and Two product pages | PASS | Book One and Two rendered the committed release dates, story and navy treatment at desktop and phone sizes. Book One has governed single-book delivery terms. Book Two is updates-only. The original historical go-live list is an evidence gap. [Store spot](store-spot.log) · [Owning evidence][r16-3] |
| Locked returns copy and all insertions on both drafts | PASS | Fourteen exact placements below, including PR #3 legacy mirror. No correction or landing commit required. [Static read-back](static-readback.log) · [Store spot](store-spot.log) · [Club spot](club-spot.log) |
| TLC 2 game surfaces | PASS | `linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57))` rendered on both game panels at 390 and 1440px. Screenshots below. [Club spot](club-spot.log) · [Computed styles](club-computed-styles.json) |
| TLC 3 hero sign | PASS | The fix `c06b8f6` remains in the Club head. The current desktop and phone primary hero screenshots both visibly read “NO FEAR HERE!”. The unchanged-head seven-surface record supports the same closure. Activities Center has its separate “ADVENTURE AWAITS!” banner. [TLC 3 screenshots][r16-3] |
| TLC 4 full-scroll | PASS | Fresh 390px and 1440px fixtures each reached all 42 measured surfaces without overflow or browser/console errors. Exact-head R16-3 covered 1440/320/390/430 and an entitled synthetic two-page reader. David's signed-in acceptance is separate. [Club spot](club-spot.log) · [R16-3][r16-3] |
| Club design standard | PASS | Shared navy theme, reference pages, Family Hub and fixture personalization re-exercised on the exact head. Inline receipt count was 28. Individual filename metadata was unavailable. [Club spot](club-spot.log) · [Foundation][foundation] |
| Content rules | PASS | Exact frontend spot found “Dear God,” and zero listed forbidden-term matches. For published rows, cite the unchanged-head owning review of 12 records, zero devil-name or occult/horror hits and seven contextual fear references. Hosted content records were outside this fixture. [Static output](static-readback.log) · [R16-3][r16-3] |
| R16 duplicate-submission proof, isolated scope | PASS | “Stock Netlify Dev Blob conditional claim” and “Interrupted browser submission” close DIAGNOSED-AND-FIXED on their isolated scopes. r16-2 `803bb1e` / `dd61e66` and activation `b195709` / `613a87a`. R16-2 ran a LOCAL FIXTURE ONLY: eight identical Club submissions produced one `201`, seven `409`s and a replay `200` with the original records. R17-2 and R17-3 report the same 1/7/200 shape with one dispatch in respective local runs. [Foundation][foundation] · [R17-2][gates] · [R17-3][activation] |
| Duplicate-submission landing and deployed reconciliation | FAIL | Candidate integrated and proven in isolation. ENGINEER still owns the selected Store line landing and the wider durable deployed and closed-session recovery, with approved lookup for any uncertain provider attempt. The activation pin carries the scoped local guard commits. [R17-2][gates] · [R17-3][activation] |
| PR #2 mobile shell | PASS | Exact 390px measurements show document=viewport across 42 surfaces. R17-4 and R16-3 cite 320/390/430 results. [Club spot](club-spot.log) · [R17-4][merge] |
| PR #2 authenticated placements | PASS | Populated cart, canceled return, Orders & Fulfillment rendered the locked policy. Checkout disabled. Exact synthetic test account scope. [Club spot](club-spot.log) · [R17-4][merge] |
| Club merge statement and hold | PASS for HOLD | Step one is DAVID-TEST-READY on the exact checkout fixture route. Step two is OPEN, DAVID, for his own signed-in acceptance and his separate merge word. Both drafts remain open and unmerged. The two steps are reproduced in the closing inventory. [R17-4][merge] · [Inventory][inventory] |
| Provider-backed activation | FAIL | FORM AWAITING · MODE B · zero NMI calls. R17-3 supplied per-case loopback rehearsal, all genuine cases are still PACK-GATED. ENGINEER executes after the applicable authorized DAVID and MERCHANT SIDE inputs land. [Activation][activation] · [Exact per-step states][inventory] |
| Engineer-side activation build-out | PASS within isolated pack scope · FAIL wider release | R17-3 reports zero further isolated one-item case prerequisites beyond authorized inputs and quotes. ENGINEER owns combined Store/activation landing, production buyer caller, durable recovery, authentic reconciliation, fulfillment, Club access and renewal handling, and production secret-route verification. [Activation][activation] · [Engineering gate record][gates] |
| Activation Input Pack presence | PASS | R17-3 pack byte-compares equal to R16-1 carried pack; all 20 entries and full ordered script. [R17-3 pack][pack] |
| Activation Input Pack landing | FAIL | A authorized account, B scenarios and C linked renewal each NOT LANDED. Production merchant/VAR also NOT LANDED. DAVID and MERCHANT SIDE are assigned by field/group in the inventory. [R17-3 activation][activation] · [Named owner actions][inventory] |
| December 3 checkpoint and Book One page count | PASS | STANDING VERIFIED-ARMED at 23:59 CT Thursday, December 3, 2026. Eight intake and four outcome fields are blank, including physical count. Submitted interior 39 pages. Digital reader 40 images including separate cover. [Canonical intake][checkpoint] · [Page count][foundation] |
| Book One physical inventory and Amazon/KDP establishment | FAIL | Q2 awaits DAVID and affects on-hand and fulfillment assertions. No ASIN/Amazon URL was established, public orderability and publication/print acceptance remain unestablished. Await actual physical count supplied by DAVID. [Checkpoint][checkpoint] · [Inventory][inventory] |
| Historic deployed endpoint provenance | FAIL | Round 15 supplied finish scope was “no valid payment endpoint (Stripe 400/404, no PayPal on cart, no Stripe webhook on cart).” The original task's exact path-to-response records are an ENGINEER retrieval gap. The production read reports no Functions. NMI under Eagle Vision Payments is the only chartered activation path. [Foundation][foundation] · [Provider read-back](provider-readback.json) |
| Draft payment presentation and disabled controls | PASS | Store “Live payment step is gated” and Pay disabled. Club “Checkout coming soon” and paid enrollment closed. Synthetic receipt charge=0, fulfillment disabled. [Store spot](store-spot.log) · [Club spot](club-spot.log) |
| Production copy honesty | FAIL | Main retains “Pre-Order Now” in 25 tracked HTML paths. ENGINEER owns a separately authorized marketing release of the corrected update-only copy. [Static output](static-readback.log) · [R17-2][gates] |
| Production marketing and draft hold | PASS | Active deploy `6aa23a457443fc00089deafe` is the marketing main head with zero functions. Both PRs are open drafts, no merge or production deploy occurred in the round. [Provider and PR outputs](provider-readback.json) · [GitHub refs](remote-heads.log) |

## Exact returns placements

The root and legacy draft pages and each Club/Store rendering or persisted order read back the locked text. The Store preview build omits the legacy subtree. The local Store spot served the checked-out legacy file directly for its rendered verification. The Store legacy mirror retains `02c141852c5d71665feffe0e977dd1546efb9b42`. [Source and ancestry](static-readback.log) · [Store runtime](store-spot.log) · [Club runtime](club-spot.log)

| PR | Placement | Exact read-back |
| --- | --- | --- |
| PR #2 Club | `shipping-returns.html#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #2 Club | `dustin-courageous-netlify/shipping-returns.html#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #2 Club | `shared/returns-policy.json` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #2 Club | `FamilyStore.tsx` populated cart | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #2 Club | `FamilyStore.tsx` canceled checkout return | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #2 Club | `OrderHistoryCard.tsx` Orders & Fulfillment | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 Store | `shipping-returns.html#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 Store | **Legacy mirror** `dustin-courageous-netlify/shipping-returns.html#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 Store | `scripts/store-functions/store-preview/returns-policy.cjs` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 Store | Built `/store-preview/policy.html#returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 Store | `GET /api/store-preview` → `policy.returns` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 Store | Review `#checkout-policy .store-policy-text` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 Store | Gated receipt `#receipt-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 Store | Saved order `returnsPolicy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |

## Current screenshots

| Surface | Desktop 1440 | Phone 390 |
| --- | --- | --- |
| Scripture Scramble | [Desktop](screenshots/desktop-game-scramble.jpg) | [Phone](screenshots/phone-390-game-scramble.jpg) |
| Picture Puzzle | [Desktop](screenshots/desktop-game-puzzle.jpg) | [Phone](screenshots/phone-390-game-puzzle.jpg) |
| Adventure Home hero | [Desktop](screenshots/desktop-kid-home.jpg) | [Phone](screenshots/phone-390-kid-home.jpg) |
| Club signup tiers and seller | [Desktop](screenshots/desktop-signup-tiers.jpg) | [Phone](screenshots/phone-390-signup-tiers.jpg) |
| Family Settings tiers and seller | [Desktop](screenshots/desktop-membership-tiers.jpg) | [Phone](screenshots/phone-390-membership-tiers.jpg) |

[Full executed output](club-spot.log) · [Prior per-surface results on the unchanged Club head][r16-3]

## Verification commands and scope

The Club browser recheck used the exact R16-3 fixture harness on detached PR #2 and intercepted the fixture Auth, tenant and catalog responses inside Chromium. The locally appended fixture transcripts and screenshots are from the final PR #2 head. The exact Store proof used the normal gated handler and in-memory records on loopback. The final book verifier diagnosed its first mismatch as a test comparison of CSS-transformed text to mixed-case source wording. It queried the specific title, date and update selectors, then both cards and stories returned PASS at both widths. The actual Store priority, homepage and standalone label failures remained reproducible. [Store command and results](store-spot.log) · [Store verifier](store-books-spot.mjs) · [28/28 exact Store unit output](store-unit.log) · [Club command and results](club-spot.log) · [Static verifier](static-readback.py)

## Final record

[Launch inventory, every unmet gate and owner, and complete David list][inventory]

[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/bebe6bb813fde23782d4a65fdfd5a8c3221a82a0/docs/launch/2026-11-30-round17-foundation.md
[gates]: https://github.com/eaglevisiondigital/dustincourageous/blob/dd7febaac3d5f3e185cc13a98ad42a519a31922e/docs/audits/round17-r17-2/README.md
[activation]: https://github.com/eaglevisiondigital/dustincourageous/blob/0112948b6f390a7e965661c83fb1c3f9a3139e08/docs/launch/2026-11-30-round17-nmi-activation.md
[pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/0112948b6f390a7e965661c83fb1c3f9a3139e08/docs/launch/2026-11-30-round17-activation-input-pack.md
[merge]: https://github.com/eaglevisiondigital/dustincourageous/blob/4d47e126de6df60f2c0a93f63bbaed18cab6dbd3/docs/audits/round17-r17-4/README.md
[r16-3]: https://github.com/eaglevisiondigital/dustincourageous/blob/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/README.md
[r16-5]: https://github.com/eaglevisiondigital/dustincourageous/blob/ad81037f701d3c5c2ba9e2e58591423212f36d88/docs/audits/round16-r16-5/README.md
[checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/41448a4257ec6515f2d4c721b769134fa607720f/docs/launch/2026-11-29-round7-book-one-checkpoint.md#round-16-checkpoint-verification
[production]: https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe
[inventory]: ../../launch/2026-11-30-round17-launch-gate-inventory.md
