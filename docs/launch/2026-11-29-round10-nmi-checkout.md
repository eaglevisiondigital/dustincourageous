# Round 10 Store checkout validation

Repository `eaglevisiondigital/dustincourageous`. Remote `https://github.com/eaglevisiondigital/dustincourageous.git`.

**Credential-only activation is unproven. The site cannot take a payment.**

The checkout line is `round10/r10-1`, the sandbox successor to draft PR #3. The [foundation record](./2026-11-29-round10-nmi-foundation.md) landed at `dbe41f59e27b00d8602459b276ede11e71ac592e`. The branch carries the sandbox adapter caller from `6bef781` and the gated hosted-fields handoff from `c3929ff`. Its legacy mirror markup came in through `168f293`. R10-2 owns that markup on PR #3's separate line.

## Change and executed checks

`6ec031636e9330a23babd6f7642005f7836f8ed7` validates request shape and rejects client pricing before the credential gate in the current Function. A valid request still stops before token handling, a Blob ledger open, or adapter invocation when account fields are absent. Tests cover the no-account rejection without a ledger entry or dispatch. This uses the same checkout endpoint and also preserves the hosted preview's existing synthetic path.

`npm ci --ignore-scripts --no-audit --no-fund` reported `added 52 packages in 2s`. `node scripts/build-store-preview.cjs` exited 0. Netlify CLI 27.20.1 started with `netlify dev --offline --internal-disable-edge-functions --port 48893` and printed `Loaded function store-preview`. A presence-only check in the execution process confirmed all three account field names were absent. Chromium exercised the built Store and the real local Function. This run used no payment fixture, key, or token.

```text
BOOK1-PB: cart and review rendered, Standard book shipping · $7.99; POST HTTP 503 sandbox_configuration_missing; hosted fields, synthetic action and receipt closed
BOOK1-HC: cart and review rendered, Priority book shipping · $14.99; POST HTTP 503 sandbox_configuration_missing; hosted fields, synthetic action and receipt closed
GIFT-BOX: cart and review rendered, Gift Box shipping and handling · Pending approval; POST HTTP 503 sandbox_configuration_missing; hosted fields, synthetic action and receipt closed
SHIRT-KIDS: cart and review rendered, T-shirt shipping and handling · Pending approval; POST HTTP 503 sandbox_configuration_missing; hosted fields, synthetic action and receipt closed
SHIRT-ADULT: cart and review rendered, T-shirt shipping and handling · Pending approval; POST HTTP 503 sandbox_configuration_missing; hosted fields, synthetic action and receipt closed
CLUB-CHILD: cart and review rendered, $9.99 / month; POST HTTP 503 sandbox_configuration_missing; hosted fields, synthetic action and receipt closed
CLUB-FAMILY: cart and review rendered, $19.99 / month; POST HTTP 503 sandbox_configuration_missing; hosted fields, synthetic action and receipt closed
CLUB-MINISTRY: cart and review rendered, $49.00 / month; POST HTTP 503 sandbox_configuration_missing; hosted fields, synthetic action and receipt closed
Browser check complete: 8/8, hosted fields not mounted, provider browser requests 0
```

[Full browser output](../evidence/round10-checkout/browser-run.txt) · [Book review](../evidence/round10-checkout/BOOK1-PB-sandbox-gate.png) · [Gift Box review](../evidence/round10-checkout/GIFT-BOX-sandbox-gate.png) · [Family tier review](../evidence/round10-checkout/CLUB-FAMILY-sandbox-gate.png)

```text
Safety, client-supplied price: HTTP 400; Send a preview request ID and a nonempty cart.
Safety, repeated request ID before configuration: HTTP 503/503; no order or subscription returned
Safety, decline/ambiguous case precondition: HTTP 503 sandbox_configuration_missing; browser showed configuration hold, provider result unavailable
Renewal precondition: HTTP 503 sandbox_configuration_missing; neither initial transaction nor subscription ID returned for reconciliation
```

The price case finished at the normal handler. Decline and ambiguity stopped at configuration before a provider outcome could be induced. Duplicate submissions stopped at configuration before opening a ledger. The configured, provider-backed decline/failure and idempotency cases remain open.

`npm test` also ran the software regression suite. The provider-response diagnostics below used intercepted HTTP and isolated memory. They verify software behavior and do not count as provider execution.

```text
ℹ Client-supplied price without keys: HTTP 400, no ledger entry or outbound dispatch
ℹ Provider code 2: HTTP 402 test_payment_declined, no order or subscription, one dispatch across replay
ℹ Provider code 3: HTTP 409 test_payment_unknown, no order or subscription, one dispatch across replay
ℹ tests 29
ℹ pass 29
ℹ fail 0
```

## Current disposition per step

| Step | Closing state | Evidence and exact next dependency |
| --- | --- | --- |
| Cart | ENGINEER-CLOSED | All eight carts rendered from the server catalog. At submission, Gift Box also requires `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`. Shirts also require `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS`. DAVID owns these quote inputs. |
| Checkout | ENGINEER-CLOSED | Eight normal reviews and submissions reached HTTP 503 `sandbox_configuration_missing`. |
| Activation gate | ENGINEER-CLOSED | The actual local Function denied valid submissions before token processing. Invalid client pricing received 400 at request validation. |
| Runtime caller | ENGINEER-CLOSED | The default `storePreview` handler is wired and executed to its gate. `6bef781` supplies the normal account adapter seam behind it. |
| Adapter invocation | DAVID-INPUT | The first actual invocation requires `DC_NMI_SANDBOX_PRIVATE_API_KEY` and the other authorized local account fields. |
| NMI endpoint | DAVID-INPUT | Same authorized test fields and sandbox sale capability. Expected server endpoint is the fixed `sandbox.nmi.com/api/v5` host. Calls in this round: zero. |
| Tokenized payment | DAVID-INPUT | Official widget stayed unloaded at the gate. The authorized account-matched `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` enables widget initialization and the existing callback. |
| Order record | DAVID-INPUT | The 503s returned no order. ENGINEER verifies the sandbox record and provider test reference once the same account is configured. |
| Confirmation | DAVID-INPUT | Browser gate copy verified, receipts hidden. ENGINEER verifies approval and decline/ambiguity in the same control after the configured run. |
| Recurring first charge | DAVID-INPUT | All three tier reviews reached the gate. MERCHANT SIDE must also confirm whether its card-hosted-fields flow supports the request's immediate sale and returns both transaction and subscription references. NMI's public subscription API calls `start_date` the first scheduled charge. Its digital-wallet guide documents the up-front sale option on the endpoint. The account-specific card contract still needs verification. [Creation reference](https://docs.nmi.com/reference/create-subscription-v5) · [Up-front sale reference](https://docs.nmi.com/docs/preparing-subscriptions-using-digital-wallet-data#4-real-time-transaction) |
| Renewal | DAVID-INPUT | The executed first-charge precondition returned no subscription reference. Code supplies the recurring interval and schedule to NMI. NMI's standard sandbox Recurring Module does not dispatch scheduled transactions. MERCHANT SIDE must identify an authorized non-live method that can provide a renewal record linked to the same subscription. If it cannot, credential-only renewal proof is unavailable on this path and ENGINEER must scope a documented alternative before promising the same proof. [NMI recurring guide](https://docs.nmi.com/docs/recurring-transactions#overview) |

The [secure session record](./2026-11-29-round10-nmi-inputs.md) names the fields and exact test sequence. No account-backed first charge, renewal, local payment receipt or provider response was produced in the real checkout walkthrough. Production caller, payment-state recovery, physical fulfillment and membership lifecycle are separately owned engineering gaps.
