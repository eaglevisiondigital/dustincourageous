# R7-2 checkout and NMI evidence

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `round7/r7-2` · Store PR #3 base `d44f29f45854418e9a706a7696d85b969cc641d6` · executed runtime `9afe9b3e83522dfcf694ea56279f7c573fa4913a`.

**The test-only runtime caller dispatched the full checkout through the shared NMI transport to a local HTTP provider fixture. Credential-only activation remains UNPROVEN. The site cannot take a payment.**

## Starting state

GitHub listed `round6/r6-4` at `01abc812408d19dc6da4df6d05818d4aac61b4c7`. Its [classification record](https://github.com/eaglevisiondigital/dustincourageous/blob/01abc812408d19dc6da4df6d05818d4aac61b4c7/docs/round6-nmi-checkout.md) was available. The separate Codex task transcript `6b0c7259` was unavailable. This round uses the committed record and executed current-head checks.

The adapter in `scripts/store-functions/store-preview/nmi.mjs` had a production configuration wrapper with no runtime caller. `scripts/store-functions/store-preview/index.mjs` routed token-bearing POSTs to `recordSyntheticPayment`, where the handler invoked a simulator after a conditional order claim. The simulator was called with a JavaScript object and bypassed the production adapter's HTTP serialization, response boundary and transport-error handling. The seam is the conditional claim in `recordSyntheticPayment`, immediately before dispatch and before confirmation is persisted. The line-specific classifications and dependencies are below.

## Checkout wiring and executed proofs

The preview runtime now calls the same NMI HTTP adapter function as the production wrapper for serialization and response handling. Only the preview/test activation result enables this caller. The default preview transport resolves named synthetic tokens in memory and has no outbound network path. Local development accepts an injected fixture transport through server dependencies. The evidence runner mapped the reserved fixture host `https://nmi-checkout.test/api/v5` to a separate server bound to `127.0.0.1`. The fixture checked the actual HTTP method, content type, JSON numeric amounts, token-only payment details, order references and absence of an authorization header. The actual NMI host and production credentials were unused.

Only the evidence runner supplied test values for `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS=1234`, `STORE_SHIPPING_METHOD=Test shirt shipping` and `STORE_SHIPPING_HANDLING_CENTS=456`. These test values let all physical variants execute the full quote and prove that they include shipping. The Store contract and deployment configuration still leave the unspecified rates unset. The named synthetic approval, decline and failure tokens came from the server's existing preview gate. The production route remains closed and all orders, fulfillment and Club access are test-only.

Local verification ran with Node v24.22.3 and system Chromium. The first dependency install reported corrupted tarballs and produced `Error [ERR_MODULE_NOT_FOUND]: Cannot find package '@netlify/blobs'`. The rerun used the isolated dependency installation from the adjacent R7-1 Store worktree, with `@netlify/blobs@11.1.12` and Playwright. Executed commands and outputs include:

- `npm test` returned `ℹ tests 28`, `ℹ pass 28`, `ℹ fail 0`. [Full unit output](evidence/round7-checkout/unit-tests.txt)
- `node scripts/social-preview.cjs` returned `[site-update] Paperback price set to $14.99 across 25 HTML pages.` and `[social-preview] Approved 1200x630 artwork connected to 25 HTML pages.` The subsequent `node scripts/build-store-preview.cjs` exited 0 and the browser validated the embedded revision against the executed commit.
- The [browser run](evidence/round7-checkout/browser-run.txt) exercised the built Store and each catalog SKU via cart, review, synthetic token submission and confirmation, with the payment button disabled and `Actual amount charged $0.00` on each receipt. It returned `"initialStatus": 201, "duplicateStatus": 200` for every row. Each replay returned the same saved order and subscription reference. The [walkthrough index](evidence/round7-checkout/payment-walkthrough.json) maps the results to token-step and receipt screenshots.
- The [HTTP transport record](evidence/round7-checkout/transport.json) logged five approved `/payments/sale` requests and three approved `/subscriptions` requests. The $19.99 Club Family plan recorded its first synthetic charge and a distinct $19.99 renewal with `"scheduledDate": "20261229", "simulatedAmountCents": 1999, "actualChargeCents": 0, "clubAccess": "disabled"`. The loopback provider fixture advanced its simulated schedule. It checked that the renewal was absent before the scheduled date and returned exactly one renewal on repeat, without dispatching another checkout. The account-backed provider renewal and a verified Club event handler remain open.
- The same browser run logged `"code": "test_payment_declined", "status": 402` and `"code": "test_payment_failed", "status": 503`, saw the buyer-facing failures and asserted a hidden receipt. The HTTP fixture asserted two failure dispatches and both ledger records carried `"order": null, "subscription": null`. The unit suite logged `only one concurrent payment can dispatch and a completed checkout replays the same order and subscription`. The fixture recorded ten attempts and ten dispatches after all eight duplicate replays, with three distinct subscriptions.
- Checkout requests that injected `initialCents` and `items[].unitCents` both returned HTTP 400, with errors `Send a preview request ID and a nonempty cart.` and `Choose a valid item and quantity for each cart line.` respectively. The fixture asserted no additional order claims or dispatches. The existing unit suite also asserts uncertainty reserves an attempt, production and ordinary branch contexts return 404, and production NMI rejects incomplete shipping or fixture tokens.

| SKU | Initial test quote | Monthly test amount | Saved record |
| --- | ---: | ---: | --- |
| Paperback, standard $7.99 | $22.98 | | [BOOK1-PB](evidence/round7-checkout/BOOK1-PB-order.json) |
| Hardcover, priority $14.99 | $34.98 | | [BOOK1-HC](evidence/round7-checkout/BOOK1-HC-order.json) |
| Gift Box, fixture shipping $12.34 | $82.33 | | [GIFT-BOX](evidence/round7-checkout/GIFT-BOX-order.json) |
| Kids T-shirt, fixture shipping $4.56 | $24.55 | | [SHIRT-KIDS](evidence/round7-checkout/SHIRT-KIDS-order.json) |
| Adult T-shirt, fixture shipping $4.56 | $29.56 | | [SHIRT-ADULT](evidence/round7-checkout/SHIRT-ADULT-order.json) |
| Club Child | $9.99 | $9.99 | [CLUB-CHILD](evidence/round7-checkout/CLUB-CHILD-order.json) |
| Club Family | $19.99 | $19.99 | [CLUB-FAMILY](evidence/round7-checkout/CLUB-FAMILY-order.json) |
| Club Ministry or Homeschool | $49.00 | $49.00 | [CLUB-MINISTRY](evidence/round7-checkout/CLUB-MINISTRY-order.json) |

Reproduce with the [loopback runner](evidence/round7-checkout/loopback-server.mjs) from the repo root after the build. Set `STORE_PREVIEW_URL` to the loopback URL printed by the runner, `STORE_PREVIEW_COMMIT` to the built revision, `STORE_PREVIEW_FIXTURE_SHIPPING=true` and `STORE_PREVIEW_CHROMIUM` to the local Chromium binary if needed. Run `node scripts/store-payment-walkthrough.mjs`. Read `/fixture-evidence` on that loopback URL to execute the tamper and renewal assertions and obtain the transport record.

## Carried classifications and exact remainder

The only route that was exercised is the existing preview checkout. The authorized, account-backed test gateway remains unavailable. The preview cannot establish credential-only production activation. Production Store UI composition, operation of the production wrapper through an approved runtime route, hosted fields with a merchant-issued test token, account-backed declines and uncertain results, renewal callbacks and checkout-to-entitlement processing all remain gated.

| Classification | Owner | Carried item and condition |
| --- | --- | --- |
| CODE | Store engineering | Production Store composition with the marketing publish root preserved. The Store still builds only in Deploy Preview. This surface change belongs to the Store line owner. |
| CODE | Checkout engineering | Gated production route. The adapter transport is now exercised by the test caller, and the production wrapper still lacks a runtime endpoint. Complete this with the authorized route, production ledger and merchant configuration. |
| CODE | Checkout engineering | Mount merchant-approved hosted fields on that route. The generic adapter only ran against a local token fixture and depends on approved hosted-fields setup. |
| CODE | Checkout engineering | Validate and persist the production buyer details. The preview continues rejecting buyer-supplied contact data. |
| CODE | Checkout engineering | Validate and persist production shipping details after coverage and delivery requirements are supplied. |
| CODE | Checkout engineering | Durable order ledger with conditional dispatch, replay, provider IDs and recovery independent of a deploy. The preview used isolated storage and the proof used its in-memory conditional test ledger. |
| CODE | Store engineering | Connect paid physical orders to David's fulfillment destination when approved. |
| CODE | Club and checkout engineering | Bind authenticated Club enrollment to the NMI route once Club provider integration is approved. |
| CODE | Club engineering | Map authoritative tier products to seat caps and entitlements once David confirms them. |
| CODE | Club engineering | Atomically bind the verified initial charge and access to the authenticated household. The fixture kept access disabled. |
| CODE | Checkout engineering | Verify production NMI payment events once the merchant authentication contract is supplied. |
| CODE | Checkout engineering | Verify production NMI subscription events once the merchant authentication contract is supplied. |
| CODE | Checkout engineering | Reconcile uncertain production results with the merchant lookup contract and prevent redispatch. The preview reserved the attempt on uncertainty. |
| CODE | Club and checkout engineering | Apply verified renewal to household subscriptions once the authenticated event agreement and mapping are supplied. The loopback schedule exercised only the provider fixture's renewal. |
| CODE | Club and checkout engineering | Apply verified cancellations and entitlement updates once the authenticated event agreement and mapping are supplied. |
| CREDENTIAL/MERCHANT | David and Eagle Vision Payments | Set up the Dustin Courageous LLC merchant account and VAR under Eagle Vision Payments. |
| CREDENTIAL/MERCHANT | David and Eagle Vision Payments | Identify the authorized test gateway and approved hosted-fields setup. |
| CREDENTIAL/MERCHANT | David and Eagle Vision Payments | Supply the authenticated payment and subscription event contract. |
| CREDENTIAL/MERCHANT | David and Eagle Vision Payments | Supply the authorized transaction lookup and reconciliation contract. |
| CREDENTIAL/MERCHANT | David | Enter `DC_NMI_MERCHANT_ID` through the secure Functions configuration route. |
| CREDENTIAL/MERCHANT | David | Enter `DC_NMI_PUBLIC_TOKENIZATION_KEY` through the secure Functions configuration route. |
| CREDENTIAL/MERCHANT | David | Enter `DC_NMI_PRIVATE_API_KEY` through the secure Functions configuration route. |
| CREDENTIAL/MERCHANT | Checkout engineering with account owner | Rerun approved account-backed test mode after secure configuration and remaining route integration. Cover merchant-hosted fields, one-time and recurring charge, decline, uncertainty, duplicate replay, renewal, and reconciliation. |
| CONFIGURATION | David | Populate `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` after the rate ruling. Gift Box checkout holds here while the rate is unset. |
| CONFIGURATION | David | Populate `STORE_SHIPPING_METHOD` after the T-shirt delivery method ruling. |
| CONFIGURATION | David | Populate `STORE_SHIPPING_HANDLING_CENTS` after the T-shirt shipping cost ruling. |
| DAVID WORD | David | Rule the Gift Box shipping and handling amount. |
| DAVID WORD | David | Rule the T-shirt shipping method. |
| DAVID WORD | David | Rule the T-shirt shipping amount. |
| DAVID WORD | David | Confirm authoritative Club seat caps. |
| DAVID WORD | David | Confirm authoritative Club entitlements. |
| DAVID WORD | David | Decide the physical order fulfillment destination. |
| DAVID WORD | David | Decide supported physical order delivery coverage. |
| DAVID WORD | David | Test the draft Club candidate using the R7-3 package. |
| DAVID WORD | David | Give the separate Club merge word after the Club test. |
| DAVID WORD | David | Give the live-switch word last after production code and authorized gateway verification pass. |
