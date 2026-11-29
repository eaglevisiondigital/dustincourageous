# Round 2 checkout and NMI handoff

Repository `eaglevisiondigital/dustincourageous`. Remote `https://github.com/eaglevisiondigital/dustincourageous.git`. Branch `round2/r2-4-nmi-checkout`, based on R2-3 Store code at `5008071c9785f25c2c2807f32e35d26df84289de`.

## Verified checkout

The Store preview sends server-priced carts through the NMI REST v5 request encoder using named synthetic tokens and an in-process gateway simulator. The marketing Adventure Club page links to the same checkout for all three recurring tiers. The browser offers synthetic approval, decline and failure outcomes. Its review and confirmation keep the live payment control gated and show an actual charge of $0.00. A synthetic recurring confirmation cannot change a household subscription or unlock Club access.

| Checkout | Simulated initial amount | Shipping on this order | Simulated monthly amount |
| --- | ---: | ---: | ---: |
| Book One paperback, standard | $22.98 | $7.99 | — |
| Book One hardcover, priority | $34.98 | $14.99 | — |
| Gift Box | $69.99 merchandise only | Pending | — |
| Kids T-shirt | $19.99 merchandise only | Pending | — |
| Adult T-shirt | $25.00 merchandise only | Pending | — |
| Adventure Club Child | $9.99 | — | $9.99 |
| Adventure Club Family | $19.99 | — | $19.99 |
| Adventure Club Ministry or Homeschool | $49.00 | — | $49.00 |

[Browser walkthrough index](evidence/round2-checkout/payment-walkthrough.json) identifies the tested source SHA, each unique synthetic order/subscription record, and the screenshots of the token step and confirmation. The browser ran against a locally generated Deploy Preview build with an isolated file-backed fixture for Netlify Blobs and a simulated NMI provider. The hosted R2-4 branch, platform storage and NMI sandbox/live processing remain unverified.

| Safety case | Observed result |
| --- | --- |
| Approved synthetic checkout | HTTP 201, one stored test confirmation per variant, no actual charge or fulfillment |
| Duplicate request after success | HTTP 200 and the original order and subscription, for all eight variants |
| Concurrent duplicate during a Club test payment | One simulated dispatch, one test order, one test subscription. Second request during processing returned HTTP 409 and later replay returned the original result. |
| Altered cart or shipping selection on the same ID | HTTP 409. Existing checkout state stays authoritative. |
| Club test decline | HTTP 402 and buyer-facing decline message. Only the failed attempt state is retained. [Screenshot](evidence/round2-checkout/test_payment_declined.png) |
| Club test gateway error | HTTP 503 and buyer-facing failure message. Only the failed attempt state is retained. [Screenshot](evidence/round2-checkout/test_payment_failed.png) |
| Uncertain provider outcome | HTTP 409 and durable review state. Retrying the same checkout never redispatches the payment. |
| Production or branch-deploy Store endpoint invocation | HTTP 404 both before initialization and when a synthetic token is supplied. |

The provider contract uses `POST /api/v5/payments/sale` for one-time products and `POST /api/v5/subscriptions` for a monthly plan with the initial sale. The encoder uses a stable order ID, a single-use token field and server-authoritative integer cents. The recurring simulation sets the next bill for the same calendar day in the following month, using the last day of that month when necessary. The date calculation uses UTC. The real adapter route remains disconnected, and its transport was exercised only through a local test double. [NMI Payment Component](https://docs.nmi.com/docs/payment-component) · [Sale](https://docs.nmi.com/reference/create-sale-v5) · [Create Subscription](https://docs.nmi.com/reference/create-subscription-v5) · [Initial subscription transaction](https://docs.nmi.com/docs/preparing-subscriptions-using-digital-wallet-data)

## Shipping configuration

| Setting | Value |
| --- | --- |
| `bookStandardPerBookCents` | `799` |
| `bookPriorityPerBookCents` | `1499`. R2-3 and R2-4 assume $14.99 per book on multi-book priority orders. The two-book test calculates $29.98 in priority shipping. |
| `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` | Unset. A Gift Box has $69.99 in merchandise and an incomplete shipping quote. |
| `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` | Existing configurable T-shirt order-level shipping. Both were unset in this test run. |

The shared source is [shipping.mjs](../scripts/store-functions/store-preview/shipping.mjs). If a quote is incomplete, the simulator tests only known merchandise and membership amounts and labels the confirmation subtotal as provisional. Shipping remains unset in the order record. The gift box never uses a book rate.

## Returns policy insertion points

Set `STORE_RETURNS_POLICY` to the approved text through Netlify configuration with Functions scope. The preview handler returns the exact fallback `[RETURNS_POLICY_TEXT]` while the setting is empty. Checkout and the policy page load the configured text, and new confirmations show the policy captured on their order.

| Surface | File and location |
| --- | --- |
| Checkout | [store.mjs](../scripts/store-preview/store.mjs), the policy paragraph appended to `#checkout-policy` in `renderCart()`. |
| Store policy page | [policy.html](../scripts/store-preview/policy.html), the literal `#returns-policy` insertion point. [policy.mjs](../scripts/store-preview/policy.mjs) reads the configured text from `GET /api/store-preview`. [Screenshot](evidence/round2-checkout/returns-policy-page.png) |
| Order confirmation | [index.html](../scripts/store-preview/index.html), `#receipt-policy`. [store.mjs](../scripts/store-preview/store.mjs) renders `receipt.returnsPolicy` from the saved order. |
| Shared configured fallback | [index.mjs](../scripts/store-functions/store-preview/index.mjs), `readPreviewPolicy()`. |

## Activation checklist

| Owner | Remaining item |
| --- | --- |
| David, working with Eagle Vision Payments | Establish the Dustin Courageous LLC merchant account and VAR for NMI. Confirm the account and routing supplied for Dustin Courageous. |
| David | Enter `DC_NMI_MERCHANT_ID`, `DC_NMI_PUBLIC_TOKENIZATION_KEY` and `DC_NMI_PRIVATE_API_KEY` via the approved deployment secret route, scoped to server Functions. Only the public tokenization key will be used by hosted card fields. |
| David | Supply the gift box shipping and handling rate for `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`. |
| David and DT | David locks the exact returns policy. DT inserts it via `STORE_RETURNS_POLICY` and verifies all three surfaces. |
| David | Authorize the live switch after remaining engineering and merchant verification. The configured activation gate requires production runtime, exact `DC_NMI_LIVE=true` and all three merchant/key values. |

No checklist item was executed.

## Remaining engineering and verification

- **Store checkout.** [netlify.toml](../netlify.toml) registers the Store function only for Deploy Preview. [index.mjs](../scripts/store-functions/store-preview/index.mjs) accepts only static synthetic tokens and preview/dev contexts. [nmi.mjs](../scripts/store-functions/store-preview/nmi.mjs) implements the guarded live provider transport and response parser. A production checkout needs NMI hosted fields and a real-order workflow that records verified results, customer and shipping details, and a fulfillment handoff. The synthetic storage and disabled browser form cannot serve that role.
- **Authenticated Club enrollment.** On the Club line, `club-app/src/components/FamilySettings.tsx` has disabled enrollment for its current Free and planned Premium plan cards. The source does not map the three approved Store tiers to authoritative Club plans, seats, or entitlement scopes. The secure handoff in `supabase/functions/commerce-checkout/index.ts` prices and owns an existing order, then asks a trusted adapter for a hosted URL. `supabase/functions/commerce-payment-webhook-v2/index.ts` verifies a paid checkout against that order. It does not create, renew or cancel a provider-linked `household_subscriptions` row. Engineering must connect hosted tokenization and verified paid events to the authenticated household, approved tier mapping, and recurring lifecycle. The browser walkthrough above proves the marketing sign-up path through a simulated subscription.
- **Reconciliation.** The Club's existing callback checks provider checkout ID, amount, currency and state. The production NMI integration still needs durable payment and subscription references, verified provider events, and replay-safe reconciliation for uncertain or expired checkouts, renewals and cancellations. A failed or uncertain payment must never trigger a new charge or grant access. The preview verifies this through the synthetic attempt store. The separate live path remains unverified.

Ran `npm test` with 24 passing tests, `node scripts/build-store-preview.cjs`, and `scripts/store-payment-walkthrough.mjs` in Chromium. No merchant data, real payment details, external provider requests, customer records or live transactions entered this run.
