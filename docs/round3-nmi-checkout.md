# Round 3 checkout and NMI handoff

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `round3/r3-4-nmi-checkout` · base `b58f36f` · tested code `9e4a33921279c8834cf9b63a8ade01cde62fd761`.

**Credential-only activation remains unproven.** The tested path is a local Deploy Preview build running the actual handler with isolated in-memory conditional storage and the in-process NMI simulator. The live NMI transport has a local stub test. The live browser route, merchant-specific behavior, and hosted platform storage were outside this run. The checkout worktree stays on the Store line. R3-3 kept its Store surface intact. All sales, order/contact records and payment outcomes in this evidence are synthetic.

## Gap record

| Classification | Item | State and next dependency |
| --- | --- | --- |
| CODE | Server-priced synthetic path for books, Gift Box, shirts, and three monthly Club tiers | Verified through token review, NMI request encoding, test order and UI confirmation. Duplicate and concurrent dispatch safeguards passed. |
| CODE | Mixed carts with a configured book rate and a separate pending component | Closed at the tested commit. Previously a pending component omitted every shipping component from the simulated subtotal. Known shipping is now included, the quote stays provisional, and recurring billing is separate. The regression test proves this for two priority books, one Gift Box and one Family tier. |
| CODE | Configured returns text on checkout, policy page and confirmation | Closed at the tested commit. The shared policy preserves the supplied value including surrounding whitespace and falls back to the named token for an unset or blank value. |
| CODE | Live Store delivery path | Open. The production context has no Store build/route, the preview handler returns 404 outside preview/dev, and the browser only offers synthetic outcomes. An approved Store release needs the hosted NMI card fields, the server-owned order and pricing path with customer/address validation, and durable transactional orders with verified provider transaction IDs and a fulfillment handoff. Confirm the Store release and fulfillment destination before connecting this flow. |
| CODE | Authenticated Club enrollment | Open. The marketing-site sign-up simulates recurring tiers. The Club branch has a paid-enrollment gate and provider handoff. It needs authoritative plans and seat/entitlement mapping for Child, Family, and Ministry or Homeschool, a verified checkout-to-household link, and an idempotent write to the household subscription after a confirmed initial sale. Tier prices alone supply no seat/entitlement limits. |
| CODE | NMI reconciliation and recurring lifecycle | Open. Add durable provider event/transaction/subscription identifiers, independently verify provider event provenance and reconcile uncertain outcomes without redispatch. Apply verified renewals and cancellations to the existing household subscription and entitlement lifecycle. Certification requires a merchant-approved test route confirming the hosted fields, one-time and recurring responses, and reconciliation without real charges. |
| CONFIGURATION | Gift Box, T-shirt shipping, returns text | Gift Box per-box shipping and exact returns wording remain unset. Existing T-shirt method and charge fields are also unset in the inspected checkout fixture. They need configured values if T-shirts are to receive a complete real quote on this path. |
| CREDENTIAL/MERCHANT | NMI account, VAR and secure credential entry | David and Eagle Vision Payments own this setup. The engineering run used only synthetic fixture values with a stub transport. |
| DAVID WORD | Release permissions and commercial decisions | David owns the Club merge, live switch, Gift Box rate and exact returns policy. Club seat and entitlement mapping and the Store fulfillment destination need an authoritative source for engineering. |

## End-to-end checkout evidence

[Walkthrough index with order and subscription IDs, screenshots and per-case JSON](evidence/round3-checkout/payment-walkthrough.json) · [25 test results](evidence/round3-checkout/unit-tests.txt)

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

Set `STORE_RETURNS_POLICY` in Functions configuration and verify the three surfaces. The shared fallback is exactly `[RETURNS_POLICY_TEXT]`. The environment supplies one value for the entire checkout, and the confirmation uses the policy captured with the order.

| Surface | File and location |
| --- | --- |
| Checkout | [store.mjs](../scripts/store-preview/store.mjs#L181), `renderCart()` and `#checkout-policy` |
| Store policy page | [policy.html](../scripts/store-preview/policy.html#L25), `#returns-policy` · [policy.mjs](../scripts/store-preview/policy.mjs#L5), configured GET response · [Screenshot](evidence/round3-checkout/returns-policy-page.png) |
| Order confirmation | [index.html](../scripts/store-preview/index.html#L61), `#receipt-policy` · [store.mjs](../scripts/store-preview/store.mjs#L272), saved `receipt.returnsPolicy` |
| Shared source | [index.mjs](../scripts/store-functions/store-preview/index.mjs#L9), fallback and policy handler · [store.mjs](../scripts/store-functions/store-preview/store.mjs#L54), configuration reader |

## Activation checklist

| Owner | Open action |
| --- | --- |
| David with Eagle Vision Payments | Establish the Dustin Courageous LLC merchant account/VAR and confirm which NMI merchant route and approved test environment apply. |
| David | Use the secure Functions configuration route for `DC_NMI_MERCHANT_ID`, `DC_NMI_PUBLIC_TOKENIZATION_KEY` and `DC_NMI_PRIVATE_API_KEY`. The future hosted fields use only the tokenization key. |
| David | Supply Gift Box shipping and handling for `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`. Confirm the T-shirt shipping configuration for complete T-shirt quotes. |
| David and DT | David supplies the exact returns wording. DT sets `STORE_RETURNS_POLICY` and checks the three surfaces. |
| Engineering | Close and verify the three open code items above, including the hosted preview checks. |
| David | Give the live-switch word after engineering and merchant verification. The switch is `DC_NMI_LIVE=true` in production alongside the three merchant/key values. |

All activation actions remain pending.
