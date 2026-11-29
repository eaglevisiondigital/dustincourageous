# R8-2 NMI checkout activation proof

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `round8/r8-2` · direct successor of Store PR #3 at `9aa30f46883c246e3e45f574a2faff54dadef01c`.

**Credential-only activation is UNPROVEN. The site cannot take a payment.**

## Starting state

The [R8-1 GitHub foundation](https://github.com/eaglevisiondigital/dustincourageous/blob/b06b33d46fb909a821040c2ab3d352b2a6a248af/docs/launch/2026-11-29-round8-r7-foundation.md) establishes R7-2 at `7f652dedf49dd955f1d0560917579c2d9edadef6` and preview wiring at `9afe9b3`. Both were already in the PR #3 ancestor chain. The [R7-2 classification](../round7-nmi-checkout.md) establishes the carried work list.

At `9aa30f4`, the normal `/api/store-preview` POST in `scripts/store-functions/store-preview/index.mjs` parsed the server-side cart and entered a conditional claim via `recordSyntheticPayment`. It then passed a token from the synthetic allowlist to `createPreviewNmiGateway` in `nmi.mjs`. The gateway used synthetic transport unless a local fixture transport was injected during development. `createLiveNmiGateway` had unit-test callers only. It required a production deployment, `DC_NMI_LIVE=true`, merchant ID, private API key and public tokenization key. The normal preview handler rejected production and ordinary branch contexts before reaching payment dispatch.

## Test-mode wiring

The same `/api/store-preview` handler now selects the authenticated NMI adapter for loopback requests in the `dev` deploy context when `DC_NMI_SANDBOX_ENABLED=true`. Both the live wrapper and the local sandbox caller use `createAccountNmiGateway`. The local mode can target only `https://sandbox.nmi.com/api/v5` with redirect rejection. The production endpoint remains outside the runtime route. The sandbox path ignores the production credentials and uses separate secure configuration. The explicit sandbox gate returns 503 before order storage or network dispatch if any of its account values are absent:

- `DC_NMI_SANDBOX_MERCHANT_ID`: authorized **test** merchant account ID.
- `DC_NMI_SANDBOX_PRIVATE_API_KEY`: authorized **test** Functions API key.
- `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY`: account-matched **test** public key for NMI hosted fields.

The browser receives only the public tokenization key and `live:false`. The POST uses a provider token, server catalog prices, configured shipping and the existing checkout ledger's conditional claim and replay. Test records use a `SANDBOX-` prefix, have zero actual charge, keep fulfillment disabled, and never grant Club access. An uncertain result retains the claim and requires reconciliation. The Gift Box is held until `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` is supplied. The existing Store contract keeps that field unset and book rates are never substituted. Shirt checkout similarly requires its approved shipping inputs. Unit coverage provisions temporary in-memory test shipping values only, with no change to the deployed rates.

The `[dev]` configuration points Netlify Dev at the existing Store build and Functions directory. To reach the gate locally, run `node scripts/social-preview.cjs && node scripts/build-store-preview.cjs` followed by `netlify dev` with **test-only** environment values from the authorized account. Store engineering owns the visible integration seam. It must mount the NMI Payment Component using the returned public sandbox key only in this local test checkout, send the hosted-field token to the existing POST, and render the returned sandbox confirmation and errors. The current Store surface offers only its existing synthetic preview. NMI's documented endpoints and credential requirements are in the [v5 sale reference](https://docs.nmi.com/reference/create-sale-v5), [v5 subscription reference](https://docs.nmi.com/reference/create-subscription-v5), [up-front subscription sale and later billing guide](https://docs.nmi.com/docs/preparing-subscriptions-using-digital-wallet-data), and [sandbox testing reference](https://docs.nmi.com/reference/testing-methods).

## Executed results

The default exported Functions handler was invoked with a loopback URL and explicit test-mode enablement, reading the three named keys from this environment without printing their values. It returned:

```text
DC_NMI_SANDBOX_MERCHANT_ID: missing
DC_NMI_SANDBOX_PRIVATE_API_KEY: missing
DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY: missing
dev: HTTP 503 sandbox_configuration_missing
deploy-preview: HTTP 200 synthetic
production: HTTP 404 Store preview unavailable.
branch-deploy: HTTP 404 Store preview unavailable.
```

Netlify CLI 27.20.1 detected the local publish directory and reported `Loaded function store-preview`. Its Edge bootstrap in `netlify dev --offline` failed with `Failed to handle request to /api/store-preview Error: fetch failed` from `prepareServer` in the CLI's Edge proxy. The standalone Functions server avoided that bootstrap and served the custom route over loopback. With the same local deploy context metadata that the Dev proxy supplies, it returned:

```text
netlify functions:serve --offline --functions scripts/store-functions --port 48829
⬥ Loaded function store-preview
GET /api/store-preview, local dev context → HTTP 503 sandbox_configuration_missing
GET /api/store-preview, simulated production context → HTTP 404 Store preview unavailable.
```

`npm test` exercised the current normal runtime caller with intercepted HTTP and isolated test storage. The test asserted that a private key remained server-only, NMI traffic targeted only the fixed sandbox origin, tokens were not persisted, prices came from the catalog, no access or fulfillment was granted, and duplicates reused the same order and subscription. These are software regression results. Provider HTTP was intercepted and no provider transaction or renewal ran.

```text
ℹ Local gate without keys: HTTP 503 sandbox_configuration_missing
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

Temporary unit-test shipping only: Gift Box `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS=1234`, shirts `STORE_SHIPPING_METHOD=Test shirt shipping` and `STORE_SHIPPING_HANDLING_CENTS=456`. This fixture uses authorized book shipping configuration, including the separate priority case in the baseline tests. A temporary test-only stub merchant, private key and public key were injected solely in the process that intercepted all fetch calls.

## Proof stops by step

| Step | Executed result | Exact remaining step and owner |
| --- | --- | --- |
| Runtime caller and activation gate | Wired on this PR #3 successor. Default handler produced local 503 without test keys, preview 200 synthetic, production 404. Intercepted HTTP reached account adapter through the normal route. | ENGINEER, Store owner, mounts the existing hosted-field component in the gated local checkout, submits its provider token and renders sandbox receipt and failures. |
| Books, both variants | Provider walkthrough NOT DONE. Local gate returned `503 sandbox_configuration_missing`; intercepted HTTP tested both variants, server pricing, receipt and replay. | MERCHANT SIDE, provide sandbox account with test private and public keys. DAVID, enter them securely. ENGINEER, run hosted-fields and provider checkout with both book shipping methods. |
| Gift Box | Provider walkthrough NOT DONE. Local gate returned `503 sandbox_configuration_missing`; pending quote returned `422 sandbox_shipping_unset` with no dispatch. Intercepted HTTP succeeded with explicitly test-only shipping. | MERCHANT SIDE, sandbox account and keys. DAVID, secure test configuration and rule the actual Gift Box shipping rate. ENGINEER, run with authorized sandbox-only test shipping. |
| Shirts, both variants | Provider walkthrough NOT DONE. Local gate returned `503 sandbox_configuration_missing`; intercepted HTTP succeeded with explicitly test-only shirt shipping. | MERCHANT SIDE, sandbox account and keys. DAVID, secure test configuration and rule the shipping method and cost. ENGINEER, run both provider cases with authorized sandbox-only test shipping. |
| Club Child, Family and Ministry/Homeschool first charges | Provider walkthroughs NOT DONE. Local gate returned `503 sandbox_configuration_missing`; intercepted HTTP tested first-amount, plan amount and distinct checkout/subscription references. | MERCHANT SIDE, sandbox account and keys with recurring module enabled. DAVID, enter them securely. ENGINEER, execute merchant-backed tokenization, sign-up, first-charge record and replay. |
| Club renewal | NOT DONE. Local gate returned `503 sandbox_configuration_missing`; local software checked the scheduled date only. No NMI-generated test renewal record was produced. | MERCHANT SIDE, sandbox recurring setup plus authenticated subscription event and lookup contracts. ENGINEER, observe a provider-generated rebill through the verified NMI result and reconcile it to the test subscription. |
| Tampered price | Executed through the configured runtime gate with HTTP intercepted. Both cart and line price tampering returned 400 before order claim or HTTP. | ENGINEER, rerun with authorized sandbox configuration as part of final walkthrough. |
| Decline and provider failure | Sandbox provider scenarios NOT DONE. Local gate returned `503 sandbox_configuration_missing`. Software cases independently returned 402 decline and 409 ambiguous error, with no order, subscription or Club access. | MERCHANT SIDE, authorized sandbox account and test decline/uncertainty case data. ENGINEER, execute in provider test mode and confirm buyer-facing state. |
| Repeat or duplicate submission | Provider scenario NOT DONE. Local gate returned `503 sandbox_configuration_missing`. Intercepted run returned 201 then 200 for all eight cases, one dispatch per order and the same subscription when applicable. | ENGINEER, rerun against the authorized sandbox ledger and provider charge/subscription records with account-backed keys. |

## Carried activation classification

The [R7-2 classification](../round7-nmi-checkout.md#carried-classifications-and-exact-remainder) remains open except for addition of the local test-mode authenticated adapter caller. The full carried items are restated here so no production obligation is treated as credential-only:

| Classification | Owner | Carried next action |
| --- | --- | --- |
| CODE | ENGINEER, Store | Compose the production Store while preserving the marketing publish root. Wire the test-capable hosted-fields surface first. |
| CODE | ENGINEER, Checkout | Connect an approved production runtime route and production ledger after approved merchant configuration. |
| CODE | ENGINEER, Checkout | Mount merchant-approved hosted fields for the authorized route. |
| CODE | ENGINEER, Checkout | Validate and persist buyer details. |
| CODE | ENGINEER, Checkout | Validate and persist shipping details once requirements and coverage are approved. |
| CODE | ENGINEER, Checkout | Implement durable order ledger, conditional dispatch, replay, provider IDs and recovery independent of deploy. |
| CODE | ENGINEER, Store | Connect paid physical orders to David's approved fulfillment destination. |
| CODE | ENGINEER, Club and Checkout | Bind authenticated household enrollment to the approved NMI route. |
| CODE | ENGINEER, Club | Map tier products to approved seat caps and entitlements. |
| CODE | ENGINEER, Club | Atomically connect verified first charge to household access. |
| CODE | ENGINEER, Checkout | Verify payment events after NMI provides the authentication agreement. |
| CODE | ENGINEER, Checkout | Verify subscription events after NMI provides the authentication agreement. |
| CODE | ENGINEER, Checkout | Reconcile uncertainty using authorized payment lookup and prevent redispatch. |
| CODE | ENGINEER, Club and Checkout | Apply authenticated renewal to household subscription records. |
| CODE | ENGINEER, Club and Checkout | Apply authenticated cancellation and entitlement updates. |
| CREDENTIAL/MERCHANT | MERCHANT SIDE | Establish Dustin Courageous LLC merchant account and VAR under Eagle Vision Payments. |
| CREDENTIAL/MERCHANT | MERCHANT SIDE | Authorize the sandbox test account, keys and hosted fields. |
| CREDENTIAL/MERCHANT | MERCHANT SIDE | Supply authenticated payment/subscription event contract. |
| CREDENTIAL/MERCHANT | MERCHANT SIDE | Supply the authorized transaction lookup and reconciliation contract. |
| CREDENTIAL/MERCHANT | DAVID | Enter sandbox and, separately after approval, production merchant IDs through secure Functions configuration. |
| CREDENTIAL/MERCHANT | DAVID | Enter sandbox and, separately after approval, production public tokenization keys through secure Functions configuration. |
| CREDENTIAL/MERCHANT | DAVID | Enter sandbox and, separately after approval, production private API keys through secure Functions configuration. |
| CODE | ENGINEER, Checkout | Re-run authorized account-backed cases for hosted fields, one-time and first recurring charge, decline, uncertainty, duplicate/replay, renewal, and reconciliation after secure credential entry. |
| CONFIGURATION | DAVID | Populate `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` after rate ruling. The unset value holds Gift Box checkout. |
| CONFIGURATION | DAVID | Populate `STORE_SHIPPING_METHOD` after shirt method ruling. |
| CONFIGURATION | DAVID | Populate `STORE_SHIPPING_HANDLING_CENTS` after shirt cost ruling. |
| DAVID WORD | DAVID | Rule Gift Box shipping and handling. |
| DAVID WORD | DAVID | Rule shirt shipping method. |
| DAVID WORD | DAVID | Rule shirt shipping amount. |
| DAVID WORD | DAVID | Confirm Club seat caps. |
| DAVID WORD | DAVID | Confirm Club entitlements. |
| DAVID WORD | DAVID | Decide physical fulfillment destination. |
| DAVID WORD | DAVID | Decide supported delivery coverage. |
| DAVID WORD | DAVID | Test the draft Club candidate. |
| DAVID WORD | DAVID | Give the separate Club merge word after testing. |
| DAVID WORD | DAVID | Give the live-switch word last after the production path and provider verification are complete. |
