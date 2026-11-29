# R5-4 checkout proof and activation record

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `round5/r5-4` · PR #3 base `822836bdc23a0ec2701ec15f126b077ced1a8149` · tested code `e86893bb5aaca957cb5b81f79005c4734ae183b0`.

**Local synthetic payment lifecycle passed. Credential-only activation remains open.** The browser exercised the built Store and actual server handler on loopback with a conditional in-memory order ledger and the repository’s NMI simulator. The adapter and hosted-fields tests used local fixtures. Actual charge was $0.00. The site cannot take payment.

## Code and reconciliation

- Server price and complete shipping enforcement had landed on Round 4 checkout commit `9cb6459`, after its branch split from PR #3. Round 5 carried it to this PR #3-based checkout branch as `1500219`. The server derives merchandise, shipping and recurring amounts from the catalog and shipping configuration. The transport refuses incomplete shipping before sending a request. `e86893b` adds explicit HTTP tests for unexpected client-supplied aggregate and line pricing fields, both returning 400 with no order claim or simulator invocation.
- Round 3 shipping and numeric amount behavior is present through PR #3 equivalents `8ccd052` and `7e5c4b9`. The shared R5-3/R5-4 reconciliation record is `docs/round5-store-checkout-reconciliation.md` on the Store line at `cb29985ff7aa7ff24d81b81a6d8981d4d7fd2c98`. It verifies the carried Store and checkout runtime paths agree. `52fc47f` is a Round 3 evidence commit. The test snapshots the mixed book, gift box and recurring tier quote with known book shipping, unresolved gift-box shipping and separated monthly amounts. The production adapter contract uses numeric initial and plan amounts against an injected local transport.
- The locked checkout copy is sourced from `scripts/store-functions/store-preview/returns-policy.cjs` via `readPolicy`. The checkout UI renders it at `#checkout-policy`; confirmation persists it with the order and renders it at `#receipt-policy`. R5-1 reconciled the Round 3 inventory in `docs/audits/round5-r5-1/README.md` on `round5/r5-1` and identified `08ce75f` as the PR #3 implementation equivalent of `dfa22e5`. Round 3 `37aa25f` contains the verification record. The Round 5 browser asserts the same exact string at both checkout and confirmation for each variant, and on the standalone policy page with and without JavaScript.

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

## Local browser and ledger evidence

The [walkthrough index](evidence/round5-checkout/payment-walkthrough.json) contains the checkout and confirmation screenshots and order evidence for each row. See [browser run output](evidence/round5-checkout/browser-run.txt) and [28 passing unit results](evidence/round5-checkout/unit-tests.txt).

| Product | Simulated first amount | Monthly | Saved confirmation |
| --- | ---: | ---: | --- |
| Book One paperback, $7.99 standard shipping | $22.98 | | [Order](evidence/round5-checkout/BOOK1-PB-order.json) |
| Book One hardcover, $14.99 one-book priority shipping | $34.98 | | [Order](evidence/round5-checkout/BOOK1-HC-order.json) |
| Gift Box, shipping pending | $69.99 | | [Order](evidence/round5-checkout/GIFT-BOX-order.json) |
| Kids T-shirt, shipping pending | $19.99 | | [Order](evidence/round5-checkout/SHIRT-KIDS-order.json) |
| Adult T-shirt, shipping pending | $25.00 | | [Order](evidence/round5-checkout/SHIRT-ADULT-order.json) |
| Club Child | $9.99 | $9.99 | [First synthetic charge record and subscription](evidence/round5-checkout/CLUB-CHILD-order.json) |
| Club Family | $19.99 | $19.99 | [First synthetic charge record and subscription](evidence/round5-checkout/CLUB-FAMILY-order.json) |
| Club Ministry or Homeschool | $49.00 | $49.00 | [First synthetic charge record and subscription](evidence/round5-checkout/CLUB-MINISTRY-order.json) |

Every cart opened the visibly gated test step, submitted a simulator-issued scenario token, returned a stored HTTP 201 confirmation and replayed that same result with HTTP 200. The recurring rows each preserved a synthetic transaction reference, first simulated amount and one synthetic subscription with Club access disabled. Gift and shirt amounts exclude their unresolved shipping. Actual payment and fulfillment stayed disabled.

- [Decline, HTTP 402](evidence/round5-checkout/test_payment_declined.png) and [failure, HTTP 503](evidence/round5-checkout/test_payment_failed.png) each rendered explicit buyer feedback and hid the receipt. Ledger assertions confirmed neither state held a confirmed order or subscription. A simulated transport interruption reserved the same checkout and did not dispatch twice.
- The concurrent family-tier unit test observed HTTP 409 on the duplicate while processing. It asserted one dispatch, one persisted record, replay HTTP 200 and the same subscription ID.
- Local preview and Deploy Preview are the only contexts with simulator tokens. Unit coverage verifies production and hosted branch deploy return 404 before preview order storage opens. The isolated provider adapter requires the production context, explicit activation switch and all merchant inputs, and rejects local synthetic tokens.

## Final activation checklist

The table carries forward the remaining Round 4 items and records their dependencies. The November 30 week remains the target. The account-backed test gateway and the production checkout flow remain open.

| Classification | Owner | Carried item and present state |
| --- | --- | --- |
| CODE | Engineering | Production Store build and gated checkout route. Store build and Functions registration are scoped to Deploy Preview in `netlify.toml`; add a production composition that preserves the marketing site. |
| CODE | Engineering | Mount the provider-approved NMI hosted-fields client in the production checkout session. The token-only adapter exists; its widget and production mount depend on the merchant-specific setup. |
| CODE | Engineering | Validate and persist real buyer and shipping details. The preview only accepts SKU, quantity, shipping method, test token and request ID, with synthetic name/address fixture data. Confirm destination and coverage before defining required order data. |
| CODE | Engineering | Persist and replay priced production orders through a durable order ledger. Implement a checkout claim before any provider call and store verified provider references. Preview proof is isolated to the synthetic ledger. |
| CODE | Engineering | Send approved physical-product orders to the designated fulfillment destination. Preview fulfillment is disabled, and delivery coverage and destination are pending David's decision. |
| CODE | Engineering | Bind authenticated Club enrollment to NMI checkout. The Club commerce route on the draft Club line is separate from the Store’s synthetic membership flow. |
| CODE | Engineering | Map the ruled Club tiers to authoritative product records, seat caps and entitlements once David confirms the authoritative mappings. |
| CODE | Engineering | Atomically associate the verified initial recurring payment and active access with the authorized household; the synthetic record disables access. |
| CODE | Engineering | Authenticate the actual merchant’s payment and subscription events and bind verified IDs to the correct household and order. This requires the merchant-approved event contract. |
| CODE | Engineering | Resolve uncertain outcomes with verified merchant references without a duplicate dispatch. Local proof holds the claim; the account-backed lookup and reconciliation route remain unwired. |
| CODE | Engineering | Apply verified recurring renewals to household subscriptions. |
| CODE | Engineering | Apply verified cancellations and corresponding entitlement changes. |
| CREDENTIAL/MERCHANT | David and Eagle Vision Payments | Set up the Dustin Courageous LLC account and VAR under Eagle Vision Payments. No account or VAR was supplied. |
| CREDENTIAL/MERCHANT | David and Eagle Vision Payments | Identify the authorized test gateway, hosted-fields package/setup and verified events and transaction lookup contract for this merchant. |
| CREDENTIAL/MERCHANT | David | Enter `DC_NMI_MERCHANT_ID`, `DC_NMI_PUBLIC_TOKENIZATION_KEY` and `DC_NMI_PRIVATE_API_KEY` through the secure Functions configuration route. |
| CREDENTIAL/MERCHANT | Engineering with account owner | Re-run authorized merchant sandbox checks against the finished route and actual hosted fields, including one-time sales, first recurring charge, decline, uncertainty and reconciliation. The local synthetic proof records simulator behavior only. |
| CONFIGURATION | David | Populate `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` after ruling the value. The unset field holds Gift Box checkout; it does not inherit the book rate. |
| CONFIGURATION | David | Populate the T-shirt shipping method in `STORE_SHIPPING_METHOD`; it remains unset. |
| CONFIGURATION | David | Populate the T-shirt shipping amount in `STORE_SHIPPING_HANDLING_CENTS`; it remains unset. |
| DAVID WORD | David | Rule the Gift Box shipping and handling amount. |
| DAVID WORD | David | Rule the T-shirt shipping method. |
| DAVID WORD | David | Rule the T-shirt shipping amount. |
| DAVID WORD | David | Confirm the authoritative seat caps for each Club tier. |
| DAVID WORD | David | Confirm the authoritative entitlements for each Club tier. |
| DAVID WORD | David | Decide the physical order fulfillment destination. |
| DAVID WORD | David | Decide the supported physical order delivery coverage. |
| DAVID WORD | David | Test the draft Club candidate as described by R5-2. |
| DAVID WORD | David | Give the separate Club merge word after the Club test. |
| DAVID WORD | David | Give the live-switch word last, after engineering closes the code work and passes account-backed test verification. |

No live switch, production deployment, merchant setup, real order, payment, Club access grant or external contact occurred.
