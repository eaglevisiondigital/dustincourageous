# R6-3 Store evidence and checkout reconciliation

Repository `eaglevisiondigital/dustincourageous`. Remote `https://github.com/eaglevisiondigital/dustincourageous.git`. Handoff branch `round6/r6-3`, based on draft PR #3 at `38591c0d8345d2739942af706e933f43f257db87`. Tested source `f743c2cf982271f58efced4bddf054461ac315a7`. The evidence commit contains only this report and run artifacts.

## Opening state and shared checkout record

The submitted Round 6 bundle quotes task `6b0c6acc` as OPEN, with a claimed conflict-free reconciliation and unquoted tests. The original task transcript was unavailable in the workspace. The committed [R5-3 record](round5-store-checkout-reconciliation.md) supplies the branch account. `git ls-remote origin refs/pull/3/head refs/heads/round5/r5-3` independently returned `38591c0d8345d2739942af706e933f43f257db87` for both refs at the start.

| Behavior | Original checkout commit | PR #3 result |
| --- | --- | --- |
| Preserve known book shipping in partial mixed quotes and separate recurring totals | `9e4a339` on `52fc47f` | Equivalent `8ccd052`, ancestor |
| Encode initial and recurring NMI amounts as JSON numbers | `4c23c6f` on `52fc47f` | Equivalent `7e5c4b9`, ancestor |
| Insert approved returns text in checkout, confirmation and the Store policy page | `dfa22e5`; evidence refreshed at `37aa25f` | Equivalent `08ce75f`, ancestor. See [R6-1 insertion audit](https://github.com/eaglevisiondigital/dustincourageous/blob/9ccef0f41898746529d8bd76cd14c3d3200e587a/docs/audits/round6-r6-1/README.md#locked-returns-policy). |
| Require server-derived prices and complete shipping before dispatch | Round 4 `9cb6459`; checkout equivalent `1500219` | `64ed790`, ancestor |
| Execute a dedicated buyer-price rejection regression test | Round 5 checkout `e86893b` | Carried as `f743c2c`, executed below |

`git merge-base --is-ancestor` returned 1 for the evidence commits `52fc47f` and `37aa25f`, and 0 for the four Store ancestors listed above. `git diff --exit-code 1500219 38591c0 -- scripts/store-functions scripts/store-preview scripts/build-store-preview.cjs` exited 0 with no output. After carrying the test, `git diff --exit-code 0ccc481 f743c2c -- scripts/store-functions` also exited 0 with no output. R6-4 owns the payment path and activation gate.

The Store candidate adds the explicit empty Book One Amazon target as `20b82b4` and aligns the Store policy footer with the exact approved seller name as `e2391a7`. The footer edit preserves the approved policy wording. The Amazon target is present as `data-amazon-url=""`, and the Book One panel has zero links while Q2 is outstanding.

## Checkout walkthroughs

The hosted preview revision request returned `curl: (56) CONNECT tunnel failed, response 403` and `HTTP 000` in this workspace. GitHub recorded [successful preview evidence on the starting PR revision](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46294277259). The Round 6 checks used the local Deploy Preview build, the repository's real request handler, an in-memory synthetic order store, and Chromium. The walkthrough script checked the build revision before any tests. The local transport substitutes for hosted revision and Blob access.

| Product | Gated Chromium walkthroughs | Shipping observation |
| --- | --- | --- |
| Book One | [Paperback](evidence/round6-store/BOOK1-PB-3-payment-gated.png), [hardcover](evidence/round6-store/BOOK1-HC-3-payment-gated.png) | $7.99 standard for one paperback, $14.99 priority for one hardcover |
| Gift Box | [Gated desktop](evidence/round6-store/GIFT-BOX-3-payment-gated.png), [390px review](evidence/round6-store/GIFT-BOX-mobile-review.png) | $69.99 plus shipping and handling, with the dedicated per-box rate visibly pending |
| Club tier | [Child](evidence/round6-store/CLUB-CHILD-3-payment-gated.png), [Family](evidence/round6-store/CLUB-FAMILY-3-payment-gated.png), [Ministry/Homeschool](evidence/round6-store/CLUB-MINISTRY-3-payment-gated.png) | No shipping. Monthly prices $9.99 / $19.99 / $49. |
| T-shirt | [Kids](evidence/round6-store/SHIRT-KIDS-3-payment-gated.png), [Adult](evidence/round6-store/SHIRT-ADULT-3-payment-gated.png) | Separate pending T-shirt shipping. Prices $19.99 kids and $25 adult. |

The [walkthrough index](evidence/round6-store/walkthrough-index.json) links each SKU to its screenshots and synthetic order record. Every product produced HTTP 201 followed by HTTP 200 for the same order, showed a disabled Pay button and recorded zero charge with fulfillment disabled. The API and storefront consistently identified the seller as Dustin Courageous LLC, DBA Dustin Courageous. The [policy and Amazon-slot browser output](evidence/round6-store/policy-and-slot.txt) also records the two exact footer checks, the rendered locked wording and the empty slot.

## Shipping configuration

`bookStandardPerBookCents` is 799 and `bookPriorityPerBookCents` is 1499. The priority rate was verified on one book. Mixed carts retain the configured book amount in the known subtotal, keep each unresolved shipping charge pending and show the recurring amount separately. The NMI adapter requires complete shipping before dispatch. `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` remains null and visibly pending, using a separately named field. The unrelated T-shirt shipping field also remains pending.

## Executed checks

- [Complete build output](evidence/round6-store/build.txt) from the command in the Deploy Preview context, with revision marker.
- [Complete Node test output](evidence/round6-store/unit-tests.txt) from `npm test`, including the carried tampered-price test, mixed quote and numeric NMI transport tests.
- [Complete Chromium output](evidence/round6-store/browser-run.txt) from `node scripts/store-preview-walkthrough.mjs`, including IDs and both HTTP statuses for all eight SKUs.
- [Additional browser output](evidence/round6-store/policy-and-slot.txt) for the Store and policy-page footers, approved returns text and empty Amazon slot.

```text
✔ a partial mixed quote includes configured shipping and separates the recurring amount
✔ preview rejects buyer-supplied prices before any order claim or payment dispatch
✔ the NMI recurring transport sends JSON numbers and preserves both provider references
ℹ tests 28
ℹ pass 28
ℹ fail 0
```

The full test log preserves the timings. The [committed Round 4 Store CI excerpt](evidence/round5-store/round4-ci-baseline.txt) records 27 passing tests, zero failures and all eight SKU walkthroughs on `822836b`. The Round 6 run retained those checks and added the dedicated price test. The bundle's separate 60+18 baseline is unverified for the Store. The Store-specific evidence and workflow have one job and record 27 unit cases plus eight browser SKU records, so a regression comparison to 60+18 remains open.
