# Round 10 checkout foundation

Repository `eaglevisiondigital/dustincourageous`. Remote `https://github.com/eaglevisiondigital/dustincourageous.git`.

**Credential-only activation is unproven. The site cannot take a payment.**

## Round 9 recovery

The bundle includes task `6b0c9178`'s finish excerpt. The standalone transcript was unavailable. Both missing records exist on GitHub at the recorded Round 9 head `b7fe41930c8759d68288cd5d8fb1c4818477d2f5`.

- [Round 9 foundation](https://github.com/eaglevisiondigital/dustincourageous/blob/c9d869fa8cd8b1723f20de35257cfe75a14a6dd3/docs/launch/2026-11-29-round9-nmi-foundation.md), landed in `c9d869f`, contains the original stop table, evidence, per-step remainder and caller sweep for Round 8.
- [Round 9 executed checkout and exact remainder](https://github.com/eaglevisiondigital/dustincourageous/blob/b7fe41930c8759d68288cd5d8fb1c4818477d2f5/docs/launch/2026-11-29-round9-nmi-checkout.md), landed in `b7fe419`, contains the subsequent browser run, intercepted provider HTTP, tier data, per-step remainder and minimum secure configuration.

## Stop table

The Round 9 browser check used the normal local Netlify Dev Function without a provider account. The regression run intercepted provider HTTP. Both are classified as local/synthetic execution. In particular, there were no NMI endpoint calls.

| Step | Round 9 disposition and evidence quoted from the checkout record | Exact remainder |
| --- | --- | --- |
| 1. Cart | EXECUTED ONLY AGAINST LOOPBACK/SYNTHETIC. “cart and review rendered” for each of the eight catalog SKUs. | DAVID supplies authorized shirt shipping inputs and the separate Gift Box rate or authorized sandbox-only quote. |
| 2. Checkout | EXECUTED ONLY AGAINST LOOPBACK/SYNTHETIC. “POST HTTP 503 sandbox_configuration_missing” for all eight browser submissions. | ENGINEER walks the same checkout with the authorized sandbox configuration. |
| 3. Activation gate | EXECUTED ONLY AGAINST LOOPBACK/SYNTHETIC. “catalog HTTP 200 sandbox_unavailable, submit HTTP 503 sandbox_configuration_missing”. | MERCHANT SIDE supplies an authorized sandbox account with keys. DAVID enters the three fields securely. ENGINEER enables the existing local switch and reruns. |
| 4. Runtime caller | EXECUTED ONLY AGAINST LOOPBACK/SYNTHETIC. “Loaded function store-preview”. Tests used intercepted provider HTTP. | ENGINEER drives the same caller through the normal hosted fields and POST on the configured sandbox. |
| 5. Adapter invocation | EXECUTED ONLY AGAINST LOOPBACK/SYNTHETIC. Regression cases reported “one dispatch” with HTTP interception. | ENGINEER submits a token from the authorized sandbox using the private API key. |
| 6. NMI endpoint | NEVER EXECUTED. “provider browser requests 0” and “No account-backed token, provider charge, renewal, or live gateway call was executed.” | MERCHANT SIDE enables authorized sandbox sale and recurring. ENGINEER verifies actual test responses. |
| 7. Tokenized payment | EXECUTED ONLY AGAINST LOOPBACK/SYNTHETIC for stub token forwarding. Actual browser issuance NEVER EXECUTED. “hosted-field loads 0”. | DAVID enters the matched public key. MERCHANT SIDE supplies the approved tokenization scenarios. ENGINEER verifies issuance and forwarding. |
| 8. Order record | EXECUTED ONLY AGAINST LOOPBACK/SYNTHETIC. “Existing synthetic-only path, local Netlify Blob ledger 201 synthetic_confirmed chargeCents 0 clubAccess disabled”. | ENGINEER verifies the sandbox order ID and matching provider test transaction, with fulfillment and Club access disabled. |
| 9. Confirmation | EXECUTED ONLY AGAINST LOOPBACK/SYNTHETIC. “sandbox fields, synthetic submit and receipt hidden” at the local gate. Synthetic records were read back. | ENGINEER exercises the browser's test confirmation and failure copy after account configuration. |
| 10. Recurring first charge | EXECUTED ONLY AGAINST LOOPBACK/SYNTHETIC. Recorded monthly test amounts “9.99”, “19.99” and “49” via intercepted dispatch. | MERCHANT SIDE supplies recurring enablement. ENGINEER records the sandbox first transaction and subscription references. |
| 11. Renewal | NEVER EXECUTED. “No renewal was executed. The signup request sets monthly frequency and the next run date.” | MERCHANT SIDE confirms sandbox scheduled-run or rebill capability and where to retrieve the linked test transaction/event. ENGINEER verifies the renewal against the same subscription. |

The Round 9 regression run reported “Raw card, synthetic token and client price: HTTP 400. Outbound dispatches: 0”, “Provider code 2: HTTP 402 test_payment_declined, no order or subscription, one dispatch across replay”, and “Provider code 3: HTTP 409 test_payment_unknown, no order or subscription, one dispatch across replay”. ENGINEER still owes the provider-backed safety cases. MERCHANT SIDE confirms the authorized test decline and ambiguous response scenarios.

## Runtime caller sweep

| GitHub line | Caller and landing |
| --- | --- |
| PR #3 `work/dustin-store-preview` `9aa30f46883c246e3e45f574a2faff54dadef01c` | `/api/store-preview` invokes default `storePreview` → `handleStorePreview` → `recordSyntheticPayment` → `createPreviewNmiGateway`. `9afe9b3` landed the synthetic runtime seam. No account-backed caller on this head. |
| `round8/r8-2` `a93b81406806ecc1d3e164923ead6ee835f741eb` | `6bef781` wired `handleStorePreview` → `previewPaymentGate` → `recordTestPayment` → `createAccountNmiGateway` for explicitly enabled local sandbox only. |
| `round9/r9-1` `b7fe41930c8759d68288cd5d8fb1c4818477d2f5` | Carries `6bef781`. `c3929ff` added the hosted-field browser callback on the same cart and checkout. `64471d2` and `b888859` enable the local CLI context and its isolated ledger. |
| Other fetched GitHub lines | 50 distinct remote tips searched. Only `round8/r8-2` and `round9/r9-1` contain `6bef781`. Excluding tests and docs, the search for `createLiveNmiGateway` yielded only its declaration across versions. No production caller found. |

Round 10 continues on the sandbox successor of PR #3, on `round10/r10-1`. The base also carries the legacy mirror policy from `168f293`. The R10-2 Store branch owns the separate PR #3 mirror markup.

## Ownership split

- **Sandbox test inputs** — MERCHANT SIDE supplies the authorized account, recurring capability, permitted test scenarios and renewal evidence mechanism. DAVID enters the three test settings in the secure local Functions environment. ENGINEER owns the local switch, configured reruns and reconciliation. Product shipping inputs only gate the applicable merchandise.
- **Production activation** — MERCHANT SIDE owns the separate production Dustin Courageous LLC merchant account and VAR. DAVID enters production credentials through the separate secure Functions route and owns the final live-switch word. ENGINEER owns the production caller, durable order recovery, fulfillment and payment-to-Club entitlement wiring. Production activation does not gate sandbox proof.
- **Club release** — DAVID's signed-in test and merge word are tracked by R10-2.
