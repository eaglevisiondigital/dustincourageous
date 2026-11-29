# Round 9 Store checkout validation

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `round9/r9-1`, the Store checkout successor to draft PR #3.

**Credential-only activation is unproven. The site cannot take a payment.** The pre-dispatch path reached its authorized-sandbox configuration gate on all eight SKUs. No account-backed token, provider charge, renewal, or live gateway call was executed.

## Landings

- [Foundation at `c9d869f`](./2026-11-29-round9-nmi-foundation.md) records Round 8's quoted step dispositions, owner and input classifications, and the GitHub caller check. `6bef781` from the successor's Round 8 base had already wired the server-side sandbox caller.
- `c3929ff` loads the official NMI Payment Component only after the existing route explicitly returns sandbox mode with the account-matched public test key. The same cart and order review send only SKUs, quantities, shipping selection, request ID and the single-use provider token to `/api/store-preview`. Sandbox mode suppresses the synthetic outcome control and submit action. With the configuration absent, the catalog and cart remain visible, hosted fields stay hidden, and the existing POST rejects the request before opening a ledger or invoking the adapter.
- `64471d2` handles an omitted deploy-context field using the CLI's `NETLIFY_DEV` injection. `b888859` uses the local Netlify Blobs emulator exclusively for that local development context. A hosted deploy preview keeps its existing deploy-scoped synthetic ledger. Neither change opens a production payment route.
- `168f293` carries only the legacy Store mirror returns markup from `8472516`, per R9-2. The draft PR #3 source stays at `9aa30f4` and no production configuration was changed.
- The local account adapter targets the fixed sandbox REST endpoint `https://sandbox.nmi.com/api/v5`. The provider's browser component handles hosted-field tokenization with the sandbox account's public key. [NMI Payment Component](https://docs.nmi.com/docs/payment-component) · [NMI REST authentication](https://docs.nmi.com/reference/authentication)

## Executed against the current checkout

Tested code head `b8888590c7afe8e25ceff4141a4cda5a8685147e`. A clean `npm ci --ignore-scripts --no-audit --no-fund` printed `added 52 packages in 658ms`; `node scripts/build-store-preview.cjs` exited 0 and generated the browser component bundle. Build-only generated changes to source HTML are absent from the committed work.

Netlify CLI 27.20.1 served the Store from its normal development URL and printed `Loaded function store-preview`. Standard offline Dev reported `Could not proxy request.` (HTTP 500) when initializing its Edge proxy. There are no Edge Functions on this checkout line. With `netlify dev --offline --internal-disable-edge-functions --port 48893`, the built site and existing Function served over loopback. `DC_NMI_SANDBOX_ENABLED` was enabled and each of the three credential fields was verified absent without printing values. Chromium used that actual local Dev URL and request handler, with no fixture substitution.

```text
BOOK1-PB: cart and review rendered, standard; Standard book shipping · $7.99; POST HTTP 503 sandbox_configuration_missing; sandbox fields, synthetic submit and receipt hidden
BOOK1-HC: cart and review rendered, priority; Priority book shipping · $14.99; POST HTTP 503 sandbox_configuration_missing; sandbox fields, synthetic submit and receipt hidden
GIFT-BOX: cart and review rendered, standard; Gift Box shipping and handling · Pending approval; POST HTTP 503 sandbox_configuration_missing; sandbox fields, synthetic submit and receipt hidden
SHIRT-KIDS: cart and review rendered, standard; T-shirt shipping and handling · Pending approval; POST HTTP 503 sandbox_configuration_missing; sandbox fields, synthetic submit and receipt hidden
SHIRT-ADULT: cart and review rendered, standard; T-shirt shipping and handling · Pending approval; POST HTTP 503 sandbox_configuration_missing; sandbox fields, synthetic submit and receipt hidden
CLUB-CHILD: cart and review rendered, standard; $9.99 / month; POST HTTP 503 sandbox_configuration_missing; sandbox fields, synthetic submit and receipt hidden
CLUB-FAMILY: cart and review rendered, standard; $19.99 / month; POST HTTP 503 sandbox_configuration_missing; sandbox fields, synthetic submit and receipt hidden
CLUB-MINISTRY: cart and review rendered, standard; $49.00 / month; POST HTTP 503 sandbox_configuration_missing; sandbox fields, synthetic submit and receipt hidden
Browser check complete: 8/8, hosted-field loads 0, provider browser requests 0
```

The Gift Box shows its unset rate and the Family review shows the sandbox configuration hold. [Gift Box screenshot](../evidence/round9-checkout/GIFT-BOX-sandbox-gate.png) · [Club Family screenshot](../evidence/round9-checkout/CLUB-FAMILY-sandbox-gate.png)

Independent context checks over the local CLI returned:

```text
deploy-preview HTTP 200 synthetic
production HTTP 404 Store preview unavailable.
branch-deploy HTTP 404 Store preview unavailable.
```

An independent check of the actual CLI Blobs ledger used the existing synthetic-only route with sandbox mode switched off. The account adapter received no calls. It confirmed conditional claim, commit, strong read and replay against local storage:

```text
Existing synthetic-only path, local Netlify Blob ledger 201 synthetic_confirmed chargeCents 0 clubAccess disabled
Existing synthetic-only path, local Netlify Blob ledger 200 synthetic_confirmed chargeCents 0 clubAccess disabled
Identical saved order and subscription on replay
```

`npm test` executed software regressions with intercepted NMI HTTP, including only temporary in-memory shipping in the eight success cases. Those results do not count toward provider proof:

```text
ℹ Local gate without keys: catalog HTTP 200 sandbox_unavailable, submit HTTP 503 sandbox_configuration_missing
ℹ Unpriced Gift Box: HTTP 422. Raw card, synthetic token and client price: HTTP 400. Outbound dispatches: 0.
ℹ BOOK1-PB: HTTP 201/200, test amount 22.98, one dispatch, one-time sale
ℹ BOOK1-HC: HTTP 201/200, test amount 27.98, one dispatch, one-time sale
ℹ GIFT-BOX: HTTP 201/200, test amount 82.33, one dispatch, one-time sale
ℹ SHIRT-KIDS: HTTP 201/200, test amount 24.55, one dispatch, one-time sale
ℹ SHIRT-ADULT: HTTP 201/200, test amount 29.56, one dispatch, one-time sale
ℹ CLUB-CHILD: HTTP 201/200, test amount 9.99, one dispatch, monthly 9.99 scheduled 20261229
ℹ CLUB-FAMILY: HTTP 201/200, test amount 19.99, one dispatch, monthly 19.99 scheduled 20261229
ℹ CLUB-MINISTRY: HTTP 201/200, test amount 49, one dispatch, monthly 49 scheduled 20261229
ℹ Provider code 2: HTTP 402 test_payment_declined, no order or subscription, one dispatch across replay
ℹ Provider code 3: HTTP 409 test_payment_unknown, no order or subscription, one dispatch across replay
ℹ tests 29
ℹ pass 29
ℹ fail 0
```

## Exact remainder by step

| Step | Disposition on the successor | Next step and owner |
| --- | --- | --- |
| Cart | Executed in Chromium for eight SKUs with the production gate closed and the developer sandbox missing authorized configuration. Server-catalog pricing, book shipping and pending rates displayed. | DAVID supplies the approved Gift Box sandbox rate or the separately approved actual rate in `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`. DAVID supplies authorized test shirt shipping in `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS`. These apply only to the corresponding physical variants. |
| Checkout | Executed through review and submission gate for eight SKUs. Each POST returned HTTP 503 `sandbox_configuration_missing`. | ENGINEER reruns checkout with the account-backed hosted fields after secure fields are available. |
| Activation gate | Executed the normal local route. Browser catalog HTTP 200 `sandbox_unavailable`; backend submit HTTP 503 `sandbox_configuration_missing`. Local CLI context fallback proven. | MERCHANT SIDE supplies an authorized NMI sandbox account and keys. DAVID enters the three named fields through the approved secure local Netlify Dev Functions configuration route. ENGINEER reruns the configured gate with the existing local test switch enabled. |
| Runtime caller | Executed the normal Netlify Dev route up to its sandbox gate. Shared account caller is present behind it. | ENGINEER reruns the normal Store hosted-field callback and POST with that authorized sandbox account. |
| Adapter invocation | No account-backed call. Intercepted software tests exercised the account adapter and never contacted NMI. | ENGINEER invokes the real adapter through the same runtime using the authorized sandbox private key and provider-issued token. |
| NMI endpoint | No provider request executed. Endpoint host, path and auth placement were checked by the software suite. | MERCHANT SIDE enables the NMI sandbox sale and recurring endpoints for its authorized test account. ENGINEER executes the endpoint call after secure configuration. |
| Tokenized payment | Local gate denied checkout before SDK loading. The official component and token callback are wired. Account-backed browser tokenization is open. | MERCHANT SIDE provides the test account's public hosted-field key and approved test card scenarios. DAVID enters the account-matched public key through the secure route. ENGINEER verifies token issuance and forwarding through the browser callback. |
| Order record | Existing synthetic-only path independently verified emulator write/replay as 201/200. No account-backed test order exists. | ENGINEER verifies the account-backed `SANDBOX-` test record, provider test transaction reference, zero actual charge, disabled fulfillment and no Club access. |
| Confirmation | Local missing-config state verified in Chromium. Account-backed success and failure screens are open. | ENGINEER verifies the sandbox test confirmation and decline or uncertainty state through the same checkout. |
| Recurring first charges | Three tier reviews executed at their ruled prices. Intercepted software cases validated first and monthly amounts and provider ID handling. No NMI test charge exists. | MERCHANT SIDE enables recurring on the authorized sandbox account. ENGINEER executes each first charge and verifies the NMI test transaction and subscription references. |
| Renewal | No renewal was executed. The signup request sets monthly frequency and the next run date. | MERCHANT SIDE confirms the authorized sandbox rebill action or scheduled-run mechanism and the authenticated subscription/transaction lookup and event path. ENGINEER executes or observes the NMI-generated renewal and reconciles its result to the first charge and subscription. Production event and entitlement updates are separate ENGINEER work. [NMI subscription lookup](https://docs.nmi.com/reference/get-subscription-v5) |
| Tampered client price | Intercepted account-path software check returned 400 and zero dispatch; the real run is open. | ENGINEER reruns with the authorized account configured and confirms rejection prior to any provider dispatch. |
| Decline and ambiguity | Intercepted cases returned 402 and 409 respectively, with no order or subscription. NMI-backed decline/ambiguity and buyer-facing outcomes are open. | MERCHANT SIDE confirms supported sandbox scenarios. ENGINEER runs them and verifies no paid order or access grant. |
| Duplicate submit | Local emulator replay and intercepted software replay produced one record and one subscription result. The provider-backed test is open. | ENGINEER reruns the same checkout ID against the authorized sandbox account and verifies one test charge, one order and one subscription where applicable. |

## Minimum secure configuration for the test

| Field | What goes in the approved local Netlify Dev Functions environment | Owner and unlock |
| --- | --- | --- |
| `DC_NMI_SANDBOX_MERCHANT_ID` | Authorized NMI sandbox merchant account ID. | MERCHANT SIDE supplies it and DAVID enters it securely. Required by the local sandbox gate. |
| `DC_NMI_SANDBOX_PRIVATE_API_KEY` | The authorized account's test-only Functions API key. | MERCHANT SIDE supplies it and DAVID enters it securely. Authorizes sandbox REST dispatch and supported lookups. |
| `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | The same test account's hosted-field public tokenization key. | MERCHANT SIDE supplies it and DAVID enters it securely. Allows the browser's gated NMI component to tokenize test data. |

ENGINEER sets the existing `DC_NMI_SANDBOX_ENABLED` local test switch when executing this proof. Merchandise-specific test shipping and the merchant enablement/renewal inputs in the preceding table are additional only for those cases. No account values are present in this record.

The production Dustin Courageous LLC merchant account and VAR under Eagle Vision Payments remain MERCHANT SIDE work. DAVID enters production credentials via the separate secure route, owns the shipping rulings and gives the final live-switch word after engineering closes the production runtime, durable checkout and recovery, physical fulfillment and payment-to-Club entitlement/event integration. Production enablement and DAVID's signed-in Club review and merge word are separate from this sandbox proof.
