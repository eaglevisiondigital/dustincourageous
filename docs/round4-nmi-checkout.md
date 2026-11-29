# Round 4 checkout and NMI handoff

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `round4/r4-4-nmi-checkout` · tested code `9cb6459` · starting head `37aa25f`.

**Credential-only activation remains unproven.** The week of November 30 is the checkout target. The Store app remains preview-only, and the preview API returns 404 in production. Chromium used the built Store preview, the repository's actual function handler, an in-memory conditional ledger and the repository's NMI simulator. Transport unit tests used local stubs. The run made zero gateway calls and charged $0.00.

## Closed code and branch reconciliation

| Item | Evidence |
| --- | --- |
| Mixed-cart shipping and numeric NMI amounts | Checkout ancestry contains `9e4a339` and `4c23c6f`. The [shared R4-3/R4-4 reconciliation record](https://github.com/eaglevisiondigital/dustincourageous/blob/822836bdc23a0ec2701ec15f126b077ced1a8149/docs/round4-store-preview.md) identifies Store-side equivalents `8ccd052` and `7e5c4b9`. The synthetic mixed test includes the configured book shipping while showing the Gift Box amount as pending and the Club amount as recurring. |
| Server-side NMI amount and shipping checks | Checkout-only commit `9cb6459` uses the same catalog and quote calculation as preview, rejects client-supplied line pricing and refuses to dispatch an order with missing shipping. The stub test verifies no transport invocation for unset Gift Box and T-shirt shipping. It also verifies a two-book priority shipment plus Family yields a numeric initial $79.95 and monthly $19.99. This change concerns the unused production transport and preserves the Store preview seam. |
| Locked returns text | Applying commit `dfa22e5` and Round 3 verification `37aa25f` were already present. R4-1 and this handoff independently confirmed the exact checkout and confirmation copy in Chromium for all eight variants, including the order response and fixed policy page. |
| Decline, failure, duplicate and uncertain synthetic behavior | Chromium rendered buyer-facing decline HTTP 402 and failure HTTP 503 with no receipt. Unit tests inspected the ledger and confirmed no paid order, subscription or Club access on failure. Concurrent duplicate HTTP 409 sent one simulated request. Replay HTTP 200 returned the original order and the same recurring subscription, where applicable. Unknown outcome reserved the checkout and never dispatched again. |
| Preview activation gate | Unit tests verified the preview endpoint is available only in local development and Deploy Preview, and production and branch deploy return 404 before storage opens. The isolated NMI transport requires production, all three NMI fields and the explicit switch. The hosted-fields adapter is tested with a fixture and sends only a single-use token. |

## Checkout and confirmation policy

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

The checkout rendered the exact text in `#checkout-policy` from the server-displayed policy. The confirmation used the saved `order.returnsPolicy` in `#receipt-policy`. The policy page separately rendered the same locked words with JavaScript enabled and disabled.

## Synthetic walkthrough

The [walkthrough index](evidence/round4-checkout/payment-walkthrough.json) links every case to its test-step screenshot, confirmation screenshot and product-level order record. The [browser run](evidence/round4-checkout/browser-run.txt) and [27 unit results](evidence/round4-checkout/unit-tests.txt) include failure and duplicate checks. Each successful walkthrough recorded 201 on the initial submission and 200 on a replay of the same checkout.

| Product | Checkout quote and recurring amount | Confirmation |
| --- | --- | --- |
| Book One paperback | $7.99 standard shipping | [Order and actual charge](evidence/round4-checkout/BOOK1-PB-order.json) |
| Book One hardcover | $14.99 priority shipping, one book | [Order and actual charge](evidence/round4-checkout/BOOK1-HC-order.json) |
| Gift Box | $69.99 merchandise, shipping pending | [Order and actual charge](evidence/round4-checkout/GIFT-BOX-order.json) |
| Kids T-shirt | $19.99 merchandise, shipping pending | [Order and actual charge](evidence/round4-checkout/SHIRT-KIDS-order.json) |
| Adult T-shirt | $25.00 merchandise, shipping pending | [Order and actual charge](evidence/round4-checkout/SHIRT-ADULT-order.json) |
| Club Child | $9.99 monthly, Club access disabled | [Order and test subscription](evidence/round4-checkout/CLUB-CHILD-order.json) |
| Club Family | $19.99 monthly, Club access disabled | [Order and test subscription](evidence/round4-checkout/CLUB-FAMILY-order.json) |
| Club Ministry or Homeschool | $49.00 monthly, Club access disabled | [Order and test subscription](evidence/round4-checkout/CLUB-MINISTRY-order.json) |

[Decline screenshot](evidence/round4-checkout/test_payment_declined.png) · [Gateway failure screenshot](evidence/round4-checkout/test_payment_failed.png) · [Static policy screenshot](evidence/round4-checkout/returns-policy-page.png)

## Remaining activation checklist

| Classification | Owner | Required item and evidence of present state |
| --- | --- | --- |
| CODE | Engineering | Add a production Store build and gated checkout route. `netlify.toml` builds Store only for Deploy Preview, and `handleStorePreview` returns 404 in other hosted contexts. The production marketing site must retain its own publish root. |
| CODE | Engineering | Mount a pinned NMI hosted-fields client against the production checkout session. The existing tested widget adapter has no production call site or actual NMI script/package mount. |
| CODE | Engineering | Validate and persist customer and shipping details for real orders. The preview intentionally rejects personal data and fills synthetic fixtures in `makeOrder`. Confirm destination and supported fulfillment fields before wiring real data. |
| CODE | Engineering | Wire a durable order ledger to the production Store route. Persist a priced checkout and claim before dispatch, keep uncertain results reserved, persist verified NMI IDs, and make confirmation replay the committed result. The preview ledger uses deploy-specific synthetic storage. |
| CODE | Engineering | Connect a confirmed Store order to fulfillment on the agreed destination. The preview records `fulfillment: disabled` and no production fulfillment destination is defined in this handoff's sources. |
| CODE | Engineering | Connect authenticated Club enrollment to the NMI adapter. The Club line has `commerce-checkout` and a database-backed claim in `handoff.ts`, but lacks a route binding its authenticated checkout to this NMI path. |
| CODE | Engineering | Map ruled plans to authoritative Club products, caps and entitlements. Use the commercial prices in the bundle and wait for the seat and entitlement decisions below before mapping them. |
| CODE | Engineering | Commit a verified initial NMI subscription and its paid Club access atomically to the authorized household. The Club line's `commerce-payment-webhook-v2` can apply a verified paid event, but the NMI delivery and household mapping are unwired. |
| CODE | Engineering | Implement NMI transaction and event provenance verification. The Club line webhook expects an adapter-shared secret and normalized event values, and this checkout branch has no merchant-backed NMI event adapter. |
| CODE | Engineering | Reconcile uncertain NMI outcomes by verified merchant references without a second dispatch. The preview persists an unknown status and the live stub does likewise at the transport boundary, but neither queries verified merchant transactions. |
| CODE | Engineering | Apply verified renewals to the authoritative household subscription. The current Club payment webhook ignores statuses other than paid and this branch has no renewal event adapter or lifecycle mapping. |
| CODE | Engineering | Apply verified cancellations and related entitlement changes. No NMI cancellation mapping reaches the current Club subscription lifecycle from this branch. |
| CREDENTIAL/MERCHANT | David and Eagle Vision Payments | Establish the Dustin Courageous LLC account and VAR under Eagle Vision Payments. |
| CREDENTIAL/MERCHANT | David and Eagle Vision Payments | Identify the approved test gateway, hosted-fields setup and provider event/reconciliation contract for this merchant. Those account-backed inputs are absent. |
| CREDENTIAL/MERCHANT | David | Enter `DC_NMI_MERCHANT_ID`, `DC_NMI_PUBLIC_TOKENIZATION_KEY` and `DC_NMI_PRIVATE_API_KEY` via the secure Functions configuration route. |
| CREDENTIAL/MERCHANT | Engineering with account owner | Verify the approved test gateway's hosted fields, one-time and recurring payments, decline and uncertainty behavior, and event reconciliation without real charges. Local fixtures cover the current adapter contract. |
| CONFIGURATION | David | Set the ruled Gift Box value in `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`. This field is visibly pending and is independent of book shipping. |
| CONFIGURATION | David | Set the T-shirt shipping method in `STORE_SHIPPING_METHOD` for a complete quote. |
| CONFIGURATION | David | Set the T-shirt order-level handling and shipping in `STORE_SHIPPING_HANDLING_CENTS` for a complete quote. |
| DAVID WORD | David | Rule the Gift Box shipping and handling amount. |
| DAVID WORD | David | Rule the T-shirt shipping method and amount. |
| DAVID WORD | David | Confirm authoritative Club plan seat caps. |
| DAVID WORD | David | Confirm authoritative Club plan entitlements. |
| DAVID WORD | David | Confirm the Store fulfillment destination and delivery coverage for checkout. |
| DAVID WORD | David | Give the separate Club merge word when R4-2 is ready. |
| DAVID WORD | David | Give the live-switch word before using `DC_NMI_LIVE=true` in production. |

The activation checklist remains pending. No activation, real payments, production publishing or external contacts occurred.
