# Round 5 Store and checkout reconciliation

Repository `eaglevisiondigital/dustincourageous` with remote `https://github.com/eaglevisiondigital/dustincourageous.git`.

The Store handoff `round5/r5-3` started from draft PR #3 at `822836bdc23a0ec2701ec15f126b077ced1a8149`. The reconciled Store code verified here is `64ed7908d69ab84239d42295837401068f7badfb`. R5-3 owns the gated Store walkthroughs. R5-4 owns the payment path and activation gate.

| Behavior | Checkout evidence | Store evidence |
| --- | --- | --- |
| Partial mixed shipping retains configured book shipping and keeps unruled components pending | Original `9e4a339`, included in the Round 3 evidence head `52fc47f` | Equivalent `8ccd052`, ancestor of draft PR #3 |
| NMI encodes initial and monthly dollar amounts as JSON numbers | Original `4c23c6f`, included in `52fc47f` | Equivalent `7e5c4b9`, ancestor of draft PR #3 |
| David's locked returns wording at checkout, the policy page and the confirmation | Original `dfa22e5`, verified in Round 3 at `37aa25f` | Equivalent `08ce75f`, ancestor of draft PR #3 and verified in the [R5-1 exact-head insertion inventory](https://github.com/eaglevisiondigital/dustincourageous/blob/c3468f2066e9f683214b7b9c020dbd2e76a61690/docs/audits/round5-r5-1/README.md#returns-policy) |
| Server-derived amount and complete shipping required before NMI transport | Round 4 checkout commit `9cb6459`, picked by R5-4 as `1500219` | Carried by R5-3 as `64ed790` |

Neither `52fc47f` nor `37aa25f` is an ancestor of the PR #3 base. Their diffs contain evidence and documentation. `git diff --exit-code 37aa25f 822836bd -- scripts/store-functions scripts/store-preview scripts/build-store-preview.cjs` was clean. `git diff --exit-code 1500219 64ed790 -- scripts/store-functions scripts/store-preview scripts/build-store-preview.cjs` confirmed that the reconciled lines have the same checkout and Store code at the paired commits.

## Gated Store walkthrough

Chromium ran the Deploy Preview build tied to `64ed790` against the repository's real preview request handler over localhost with an in-memory order store. The hosted preview revision request was blocked by the environment's CONNECT tunnel with HTTP 403, so hosted exact-head checks remain open. Every walkthrough used sample data and showed Dustin Courageous LLC, DBA Dustin Courageous as the seller. Each generated a synthetic record with HTTP 201, replayed the same order with HTTP 200 and showed a disabled Pay button, zero actual charge and disabled fulfillment.

| Product | Walkthrough records | Shipping shown |
| --- | --- | --- |
| Book One | [Paperback](evidence/round5-store/BOOK1-PB-order.json), [hardcover](evidence/round5-store/BOOK1-HC-order.json) | $7.99 standard for one paperback, $14.99 priority for one hardcover |
| Gift Box | [Gift Box](evidence/round5-store/GIFT-BOX-order.json), [390px review](evidence/round5-store/GIFT-BOX-mobile-review.png) | Dedicated per-box field pending |
| Club tier | [Child](evidence/round5-store/CLUB-CHILD-order.json), [Family](evidence/round5-store/CLUB-FAMILY-order.json), [Ministry/Homeschool](evidence/round5-store/CLUB-MINISTRY-order.json) | No shipping, monthly interval recorded |
| T-shirt | [Kids](evidence/round5-store/SHIRT-KIDS-order.json), [adult](evidence/round5-store/SHIRT-ADULT-order.json) | T-shirt shipping pending |

The [walkthrough index](evidence/round5-store/walkthrough-index.json) identifies the review and payment-gate screenshots and the order record for every variant. [Complete browser output](evidence/round5-store/browser-run.txt) records the eight orders and retries. [Complete unit output](evidence/round5-store/unit-tests.txt) records 27 passing tests, including mixed shipping and numeric amounts. The [Round 4 Store workflow](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46290133603/job/141431638754) completed successfully on `822836bd`. Its [job log excerpt](evidence/round5-store/round4-ci-baseline.txt) records 27 passing unit tests and the same eight SKU walkthroughs. Round 5 reproduced those counts and observed no Store regression in the available checks. The bundle cites a separate 60+18 aggregate. The associated Store workflow contains one successful job, and no 60+18 result appears in its log or the committed Round 4 record.

## Shipping and Q2

Book shipping is configured at $7.99 standard per book and $14.99 priority for one book. The synthetic mixed-quote test confirms the known book charge remains in the pending partial quote, with the recurring amount tracked separately. The production NMI adapter refuses dispatch on an incomplete shipping quote. `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` is visibly pending and is `null` in the tested policy. T-shirts use their separate pending optional shipping configuration. The Book One Amazon URL slot at `#book-one` awaits R5-6 Q2 intake and has no target.
