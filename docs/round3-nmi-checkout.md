# Round 3 checkout and NMI handoff

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `round3/r3-4-nmi-checkout` · base `b58f36f` · tested code `dfa22e5d5130088d2c775b6452b8ab45230d22cc`.

**Credential-only activation remains unproven.** The tested path is a local Deploy Preview build running the actual handler with isolated in-memory conditional storage and the in-process NMI simulator. The one-time and recurring NMI transports and the hosted-fields adapter use local stubs. The live browser route, merchant-specific behavior, and hosted platform storage were outside this run. The checkout worktree stays on the Store line. R3-3 kept its Store surface intact. All sales, order/contact records and payment outcomes in this evidence are synthetic.

## Gap record

| Classification | Item | State and next dependency |
| --- | --- | --- |
| CODE | Server-priced synthetic path for books, Gift Box, shirts, and three monthly Club tiers | Verified through token review, NMI request encoding, test order and UI confirmation. Duplicate and concurrent dispatch safeguards passed. |
| CODE | Mixed carts with a configured book rate and a separate pending component | Closed in `9e4a339`. Previously a pending component omitted every shipping component from the simulated subtotal. Known shipping is now included, the quote stays provisional, and recurring billing is separate. The regression test proves this for two priority books, one Gift Box and one Family tier. |
| CODE | Locked returns text on checkout, policy page and confirmation | Closed in `dfa22e5`. All three surfaces use the exact text David supplied. The static policy page also displays it with JavaScript disabled. |
| CODE | NMI server request format | Closed in `4c23c6f`. The REST sale amount and recurring plan amount are JSON numbers. The recurring transport test verifies the initial sale and monthly amounts, provider order reference, and separation of the returned transaction and subscription IDs. [Sale reference](https://docs.nmi.com/reference/create-sale-v5) · [Subscription guide](https://docs.nmi.com/docs/preparing-subscriptions-using-digital-wallet-data) |
| CODE | NMI hosted-fields adapter | Closed at the isolated boundary in `b34f4f4`. An active server gate and public key are required. The callback forwards only the single-use token and blocks another submission on the same widget during processing and after confirmation or an uncertain result. Tests inject the documented NMI widget interface. The current preview runs the synthetic control and has no production mount or payment API. [NMI frontend guide](https://docs.nmi.com/docs/integration-guide-implement-frontend) |
| CODE | Live Store delivery path | Open. The production context has no Store build/route, the preview handler returns 404 outside preview/dev, and the browser only offers synthetic outcomes. Remaining Store work is to connect the adapter to the pinned NMI browser package and the production payment route after the release topology is set. The server still needs customer/address validation, a durable checkout ledger with server-priced orders and verified provider transaction IDs, and a fulfillment handoff. Engineering can design and test those flows with fixtures once the transactional backend and fulfillment destination are identified. The browser integration cannot be certified against NMI without an approved sandbox and its tokenization key. |
| CODE | Authenticated Club enrollment | Open. The marketing-site sign-up simulates recurring tiers. The Club branch has a paid-enrollment gate and provider handoff. It needs authoritative plans and seat/entitlement mapping for Child, Family, and Ministry or Homeschool, a verified checkout-to-household link, and an idempotent write to the household subscription after a confirmed initial sale. David needs to confirm the seat and entitlement limits before Engineering can map the tiers. Merchant credentials are required for provider certification and the Club merge remains a separate approval. |
| CODE | NMI reconciliation and recurring lifecycle | Open. Add durable provider event/transaction/subscription identifiers, independently verify provider event provenance and reconcile uncertain outcomes without redispatch. Apply verified renewals and cancellations to the existing household subscription and entitlement lifecycle. Engineering can build event processing with local fixtures once the merchant-side event contract and transactional subscription store are defined. Merchant certification requires a test route for hosted fields, one-time and recurring responses, and reconciliation without real charges. |
| CONFIGURATION | Gift Box and T-shirt shipping | Gift Box per-box shipping remains unset. Existing T-shirt method and charge fields are also unset in the inspected checkout fixture. They need configured values if T-shirts are to receive a complete real quote on this path. |
| CREDENTIAL/MERCHANT | NMI account, VAR and secure credential entry | David and Eagle Vision Payments own this setup. The engineering run used only synthetic fixture values with a stub transport. |
| DAVID WORD | Release permissions and commercial decisions | David owns the Club merge, live switch and Gift Box rate. Club seat and entitlement mapping and the Store fulfillment destination need an authoritative source for engineering. |

## End-to-end checkout evidence

[Walkthrough index with order and subscription IDs, screenshots and per-case JSON](evidence/round3-checkout/payment-walkthrough.json) · [27 test results](evidence/round3-checkout/unit-tests.txt)

| Product | Browser path | Initial result | Replayed result | Actual amount |
| --- | --- | --- | --- | --- |
| Book One paperback | Standard, $7.99 shipping | 201 | 200, same order | $0.00 |
| Book One hardcover | Priority, $14.99 shipping | 201 | 200, same order | $0.00 |
| Gift Box | $69.99 simulated merchandise, shipping pending | 201 | 200, same order | $0.00 |
| Kids and adult T-shirts | $19.99 and $25.00 simulated merchandise, shipping pending | 201 each | 200 each, same order | $0.00 |
| Club Child, Family, and Ministry or Homeschool | Marketing signup to simulated monthly subscription at $9.99, $19.99, and $49.00 | 201 each | 200 each, same order and subscription | $0.00 |

- Each review screenshot shows the live payment gate and each synthetic confirmation leaves the Pay control disabled. Recurring receipts state that Club access is disabled.
- [Decline](evidence/round3-checkout/test_payment_declined.png) returned 402 and [gateway failure](evidence/round3-checkout/test_payment_failed.png) returned 503. Each rendered a buyer-facing failure with no order returned. The ledger assertions independently verified no order or subscription record.
- A concurrent duplicate during Club processing returned 409. Only one simulated dispatch and one order/subscription pair were recorded, and replay after success returned that same pair. An altered cart returned 409.
- Uncertain outcome returned 409 and persisted the review state. Replay on the same checkout made no further provider call.
- Production and branch-deploy handler checks returned 404 without opening checkout storage. The live transport rejected preview/dev contexts and accepted only a production fixture containing each configured field and the switch. The transport test used a stub with zero provider network calls.

## Shipping configuration

| Field | Checked value |
| --- | --- |
| `bookStandardPerBookCents` | 799 · $7.99 per book |
| `bookPriorityPerBookCents` | 1499 · $14.99 for one book. The existing configuration applies $14.99 per book on multi-book priority orders. Two books calculated $29.98. |
| `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` | Unset · Gift Box independent of book shipping |
| `STORE_SHIPPING_METHOD`, `STORE_SHIPPING_HANDLING_CENTS` | Existing T-shirt method and order-level charge settings · unset in the evidence run |

[Shared shipping configuration](../scripts/store-functions/store-preview/shipping.mjs)

## Returns policy insertion points

David locked the text and it was inserted in the checkout build at `dfa22e5`.

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

| Surface | File and verification |
| --- | --- |
| Checkout | [store.mjs](../scripts/store-preview/store.mjs#L181), `renderCart()` and `#checkout-policy` · [Review screenshot](evidence/round3-checkout/BOOK1-PB-token-step.png) |
| Store policy page | [policy.html](../scripts/store-preview/policy.html#L24), `#returns-policy` · [build-store-preview.cjs](../scripts/build-store-preview.cjs#L23), static insertion · [Screenshot](evidence/round3-checkout/returns-policy-page.png) |
| Order confirmation | [index.html](../scripts/store-preview/index.html#L61), `#receipt-policy` · [store.mjs](../scripts/store-preview/store.mjs#L272), saved `receipt.returnsPolicy` · [Confirmation screenshot](evidence/round3-checkout/BOOK1-PB-confirmation.png) |
| Shared source | [returns-policy.cjs](../scripts/store-functions/store-preview/returns-policy.cjs) supplies the static page and the server policy copied into new order records. |

Chromium compared the exact string at checkout and confirmation for all eight variants and on the policy page with JavaScript enabled and disabled. The API and saved orders were checked against the same user-supplied wording. The existing production marketing pages and Netlify settings were outside this change.

## Activation checklist

| Owner | Open action |
| --- | --- |
| David with Eagle Vision Payments | Establish the Dustin Courageous LLC merchant account/VAR and confirm which NMI merchant route and approved test environment apply. |
| David | Use the secure Functions configuration route for `DC_NMI_MERCHANT_ID`, `DC_NMI_PUBLIC_TOKENIZATION_KEY` and `DC_NMI_PRIVATE_API_KEY`. The future hosted fields use only the tokenization key. |
| David | Supply Gift Box shipping and handling for `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`. Confirm the T-shirt shipping configuration for complete T-shirt quotes. |
| Engineering | Close and verify the three open code items above, including the hosted preview checks. |
| David | Give the live-switch word after engineering and merchant verification. The switch is `DC_NMI_LIVE=true` in production alongside the three merchant/key values. |

All activation actions remain pending.
