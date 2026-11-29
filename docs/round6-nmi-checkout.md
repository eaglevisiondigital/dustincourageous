# R6-4 checkout and NMI evidence

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `round6/r6-4` · PR #3 base `38591c0d8345d2739942af706e933f43f257db87` · tested checkout `9aecaa99069b60c5bf68b659ee5cca2ba0251176`.

**The local synthetic lifecycle passed for eight product variants. Credential-only activation remains open. The site cannot take a payment.**

## Round 5 state

The bundle supplied task `6b0c6acc`'s R5-4 finish summary, which says tests were never executed and left two launch gates unverified. The standalone task transcript was unavailable in this workspace. GitHub lists `round5/r5-4` at `0ccc4812f733f57619cd5660ff640ae43112867d`. That commit adds the branch's [R5-4 record](https://github.com/eaglevisiondigital/dustincourageous/blob/0ccc4812f733f57619cd5660ff640ae43112867d/docs/round5-nmi-checkout.md) and committed output files and screenshots. The record claims a passing local synthetic run and names **the account-backed test gateway** and **the production checkout flow** as open. The branch evidence and the task summary differ about the prior run. This handoff used fresh execution.

The Round 4 server-price enforcement landed as `9cb6459` on `round4/r4-4-nmi-checkout`. Round 5 carried it as `1500219` on `round5/r5-4` and as equivalent `64ed790` on `work/dustin-store-preview` and `round5/r5-3`, both at verified head `38591c0` at the start of this round. The runtime comparison from `0ccc481` to `38591c0` for the preview runtime, quote, NMI transport, policy and deployment settings returned exit 0 with empty output. R6-4 carries test-only `e86893b` as `9aecaa9` to make explicit tampered-price assertions on that head. Production behavior and activation settings are unchanged.

## Store reconciliation and policy

`9e4a339` and `4c23c6f` originally applied the mixed-cart shipping and numeric JSON amounts on the Round 3 checkout line, respectively. PR #3 carries their equivalents `8ccd052` and `7e5c4b9`. The ancestor checks for those equivalents returned exit 0. Review the mixed quote and transport checks in the [executed unit output](evidence/round6-checkout/unit-tests.txt). The mixed quote retains its configured book shipping, leaves the gift box shipping pending, and tracks the Club charge separately. The NMI adapter fixture asserts numeric initial and recurring amounts and rejects NMI dispatch for incomplete shipping. The R6-3 companion record is `docs/round6-store-checkout-reconciliation.md` on `round6/r6-3`.

The checkout branch inherits policy applying commit `08ce75f` from PR #3. The [R6-1 exact-head insertion record](https://github.com/eaglevisiondigital/dustincourageous/blob/9ccef0f41898746529d8bd76cd14c3d3200e587a/docs/audits/round6-r6-1/README.md#locked-returns-policy) independently confirmed matching checkout-line source and browser policy results on PR #3. The browser checked the exact string in `#checkout-policy` and the stored `order.returnsPolicy` rendered in `#receipt-policy` for every variant. The policy page used the exact string with JavaScript enabled and disabled.

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

## Executed checkout walkthroughs

The loopback server used the built preview, actual `handleStorePreview`, default NMI simulator and a conditional in-memory order ledger. Node v24.22.3 and Chromium 156.0.8078.79 ran the repository's unit suite and browser script. The tests used isolated fixtures and charged $0.00. The browser asserted that the Pay button was disabled and the receipt marked the mode synthetic. The [saved-order check output](evidence/round6-checkout/order-snapshot-checks.txt) confirms fulfillment disabled, zero actual charge, one simulated payment reference per order and disabled Club access for the recurring rows. Each linked order record includes the corresponding simulated payment reference and the monthly variant's first simulated amount and single subscription.

| Product | Simulated initial amount | Monthly | Order record |
| --- | ---: | ---: | --- |
| Paperback, standard book shipping | $22.98 | | [Paperback](evidence/round6-checkout/BOOK1-PB-order.json) |
| Hardcover, one-book priority shipping | $34.98 | | [Hardcover](evidence/round6-checkout/BOOK1-HC-order.json) |
| Gift Box, shipping pending | $69.99 | | [Gift Box](evidence/round6-checkout/GIFT-BOX-order.json) |
| Kids T-shirt, shipping pending | $19.99 | | [Kids T-shirt](evidence/round6-checkout/SHIRT-KIDS-order.json) |
| Adult T-shirt, shipping pending | $25.00 | | [Adult T-shirt](evidence/round6-checkout/SHIRT-ADULT-order.json) |
| Club Child | $9.99 | $9.99 | [Child](evidence/round6-checkout/CLUB-CHILD-order.json) |
| Club Family | $19.99 | $19.99 | [Family](evidence/round6-checkout/CLUB-FAMILY-order.json) |
| Club Ministry or Homeschool | $49.00 | $49.00 | [Ministry or Homeschool](evidence/round6-checkout/CLUB-MINISTRY-order.json) |

The [walkthrough index](evidence/round6-checkout/payment-walkthrough.json) maps each SKU to token-step and confirmation screenshots and the stored order snapshot. The [full browser run](evidence/round6-checkout/browser-run.txt) returned initial HTTP 201 and repeat HTTP 200 for all eight rows. The browser asserted deep equality of each replayed order, including the recurring subscription ID. The [unit suite](evidence/round6-checkout/unit-tests.txt) logged `ℹ tests 28`, `ℹ pass 28`, `ℹ fail 0`. The build commands `node scripts/social-preview.cjs` and `node scripts/build-store-preview.cjs` exited 0. The social script logged `[site-update] Paperback price set to $14.99 across 25 HTML pages.` and `[social-preview] Approved 1200x630 artwork connected to 25 HTML pages.` This build verified the already ruled catalog price and its generated marketing copies.

| Safety case | Executed outcome |
| --- | --- |
| Aggregate and item price tampering | `initialCents` and `items[].unitCents` returned HTTP 400 without orders. The valid use of the same request ID subsequently returned HTTP 201 with server unit price 1499 cents, 2298 cents simulated and zero actual charge. The unit test also asserted zero storage claims and zero simulator dispatches for the tampered payloads. [HTTP output](evidence/round6-checkout/tampered-price-http.json) |
| Declined checkout | Browser logged `"code": "test_payment_declined", "status": 402`, rendered the buyer-facing error and hid the receipt. The unit test confirmed no confirmed or paid order, subscription or Club grant. [Screenshot](evidence/round6-checkout/test_payment_declined.png) |
| Failed checkout | Browser logged `"code": "test_payment_failed", "status": 503`, rendered the buyer-facing error and hid the receipt. The unit test confirmed no confirmed or paid order, subscription or Club grant. [Screenshot](evidence/round6-checkout/test_payment_failed.png) |
| Concurrent duplicate and completed replay | Unit output `only one concurrent payment can dispatch and a completed checkout replays the same order and subscription` passed. The pending duplicate returned 409, completed replay 200, with a single dispatch, record and subscription. |
| Uncertain outcome | Unit output `an uncertain provider outcome is durable and cannot dispatch again` passed. The synthetic attempt stays reserved on a repeat, and the provider adapter fixture preserves uncertainty on general errors. |
| Activation boundary | Unit output `ordinary production and branch contexts cannot open preview order storage` and `the NMI adapter refuses non-production contexts and requires every configuration value` passed. The account-backed gateway remained out of the run. |

Local reproduction uses the [loopback server](evidence/round6-checkout/loopback-server.mjs) from repository root after a preview build. Point `STORE_PREVIEW_URL` to the loopback URL it prints, set `STORE_PREVIEW_COMMIT` to the built revision, and run `node scripts/store-payment-walkthrough.mjs` with Playwright available. The runner validates the served revision before opening the browser.

## Remaining activation checklist

The prior **account-backed test gateway** gate remains open because the authorized account, VAR, test inputs and provider contract have yet to be supplied. The prior **production checkout flow** gate remains open because the checkout handler is preview-only and the production route and lifecycle integrations listed below remain unwired. The preview handler opens `getDeployStore("synthetic-store-orders")` only in local development and Deploy Preview. A source scan for `createLiveNmiGateway` returned its declaration and test references only. It targets `https://secure.nmi.com/api/v5` and requires a production context, explicit live switch and all three merchant fields. The shipped code has no authorized account-backed test mode. The test suite substitutes an injected local transport.

On the Club head `4d19f1a`, `commerce-checkout` accepts a configured webhook adapter. Its `handoff.ts` already persists a conditional provider dispatch claim. `commerce-payment-webhook-v2` checks the provider checkout ID, amount, currency and session state before applying a verified paid event. Those boundaries still need the merchant-specific binding. The Store preview ledger cannot serve as production storage, and the approved buyer, delivery and fulfillment contracts are outstanding.

| Classification | Owner | Carried item and exact state |
| --- | --- | --- |
| CODE | Engineering | Production-facing Store composition preserving the marketing publish root. `netlify.toml` builds Store only in Deploy Preview. |
| CODE | Engineering | Gated production checkout route. `handleStorePreview` returns 404 in production and the separate production adapter has no route call site. |
| CODE | Engineering | Mount the merchant-approved hosted-fields client on the production checkout route. The generic client is tested against a fixture. The actual merchant's client setup is outstanding. |
| CODE | Engineering | Validate and persist production buyer details. Preview requests reject buyer-supplied contact data and use synthetic contact fixtures. |
| CODE | Engineering | Validate and persist production shipping details. Destination and delivery coverage are unruled and the preview uses a synthetic address. |
| CODE | Engineering | Persist priced production orders and provider IDs in a durable order ledger with a conditional claim before dispatch and replay after confirmation. The executed conditional ledger belongs to the isolated preview. |
| CODE | Engineering | Fulfill confirmed physical orders through the approved destination. The destination is unruled and the preview disables fulfillment. |
| CODE | Engineering | Bind authenticated Club enrollment to the NMI checkout route. The authenticated Club route lives on the separate draft Club line. |
| CODE | Engineering | Map authoritative Club product records to the three paid tiers. Seat caps and entitlement mappings are unruled. |
| CODE | Engineering | Bind the verified first recurring charge and paid access atomically to the authenticated household. The exercised records are synthetic and disable Club access. |
| CODE | Engineering | Verify production NMI payment event provenance. The authenticated merchant event contract remains outstanding. |
| CODE | Engineering | Verify production NMI subscription event provenance. The authenticated merchant event contract remains outstanding. |
| CODE | Engineering | Reconcile uncertain production results by verified reference without redispatch. The local fixture reserves the attempt and the merchant lookup contract is outstanding. |
| CODE | Engineering | Apply verified renewals to household subscriptions when the verified event mapping and authenticated integration are available. |
| CODE | Engineering | Apply verified cancellations and update household entitlements when the verified event mapping and authenticated integration are available. |
| CREDENTIAL/MERCHANT | David and Eagle Vision Payments | Establish the Dustin Courageous LLC merchant account and VAR under Eagle Vision Payments. |
| CREDENTIAL/MERCHANT | David and Eagle Vision Payments | Identify the authorized test gateway. |
| CREDENTIAL/MERCHANT | David and Eagle Vision Payments | Supply the approved hosted-fields setup. |
| CREDENTIAL/MERCHANT | David and Eagle Vision Payments | Supply the authenticated merchant payment and subscription event contract. |
| CREDENTIAL/MERCHANT | David and Eagle Vision Payments | Supply the authorized merchant transaction lookup and reconciliation contract. |
| CREDENTIAL/MERCHANT | David | Enter `DC_NMI_MERCHANT_ID` through the secure Functions configuration route. |
| CREDENTIAL/MERCHANT | David | Enter `DC_NMI_PUBLIC_TOKENIZATION_KEY` through the secure Functions configuration route. |
| CREDENTIAL/MERCHANT | David | Enter `DC_NMI_PRIVATE_API_KEY` through the secure Functions configuration route. |
| CREDENTIAL/MERCHANT | Engineering with account owner | After approved merchant setup, secure entry and finished route integration, rerun hosted-fields, one-time and recurring synthetic test transactions plus decline, uncertainty and reconciliation against the authorized test gateway. |
| CONFIGURATION | David | Populate `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` after ruling the value. It is unset, holds the Gift Box and uses no book-rate fallback. |
| CONFIGURATION | David | Populate `STORE_SHIPPING_METHOD` for T-shirts after ruling the method. |
| CONFIGURATION | David | Populate `STORE_SHIPPING_HANDLING_CENTS` for T-shirts after ruling the amount. |
| DAVID WORD | David | Rule the Gift Box shipping and handling amount. |
| DAVID WORD | David | Rule the T-shirt shipping method. |
| DAVID WORD | David | Rule the T-shirt shipping amount. |
| DAVID WORD | David | Confirm the authoritative Club seat caps. |
| DAVID WORD | David | Confirm the authoritative Club entitlements. |
| DAVID WORD | David | Decide the physical order fulfillment destination. |
| DAVID WORD | David | Decide the supported physical order delivery coverage. |
| DAVID WORD | David | Test the draft Club candidate using R6-2's package. |
| DAVID WORD | David | Give the separate Club merge word after the Club test. |
| DAVID WORD | David | Give the live-switch word last, after engineering closes the production code work and the authorized gateway test verification passes. |
