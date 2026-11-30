Repository `eaglevisiondigital/dustincourageous`. Remote `https://github.com/eaglevisiondigital/dustincourageous.git`. Handoff `round12/r12-5`.

# Round 12 checkout rehearsal and activation remainder

**NOT READY FOR PRODUCTION. The site cannot take a payment. NMI test-mode proof remains open.**

## Source heads and Round 11 establishment

Draft PR #3's Store baseline was `02c141852c5d71665feffe0e977dd1546efb9b42`. At that exact revision, the default export on a loopback URL with the sandbox enable flag replied `HTTP 200; payment mode=synthetic`. In production context it replied `HTTP 404`. The PR #3 unit run reported `tests 28`, `pass 28`, `fail 0`. [PR #3 revision][pr3] · [Executed PR #3 tests](../evidence/round12-checkout/pr3-baseline-unit-tests.txt)

R11-5's committed close is `docs/launch/2026-11-29-round11-nmi-rehearsal.md` at `a4b030a4efe955cda803925db7fef792f9a77d03` (blob `66b613a73508ff1d73fedaf70daa7524de93c8e2`). I established it before executing this rehearsal from that GitHub record, the charter's Round 11 task excerpt, and source. R11-5 says, “Its runtime calls only the synthetic adapter” of the PR #3 baseline and “The runtime has no renewal event consumer.” Its local payment code at `42ad1527f023ad1a0a7d61527d919034b11f4545` is a direct successor of PR #3. The commits from `42ad1527` through `a4b030a` changed only the Round 11 record and evidence. I reran the inherited unit suite (29/29) and rehearsal on `a4b030a`. Its closing line was `LOOPBACK REHEARSAL PASS: 5 account-path variants; 3 sandbox shipping holds with separate synthetic receipts; 3 linked fixture renewals; decline/failure/duplicate covered; actual NMI calls=0`. [R11-5 record][r11] · [R11 executable evidence][r11-trace] · [R11 runtime successor][r11-code]

The Round 12 candidate was built and executed at `87b710fb1292f6fbc2a6f5b9d4c445b069f20395`, retaining that ancestry. Its runtime fix makes the existing local fallback reach the handler when the whole deploy context object is absent. The exact inherited error from the default export with `{}` and the local flag was `TypeError: Cannot read properties of undefined (reading 'context')`. The candidate also presents and preserves the sandbox checkout reference after an uncertain result and locks the book shipping selection on reload, so a buyer retains the attempt to review. Both changes were exercised using the actual storefront and default Function export. [Round 12 runtime candidate][r12-code]

## Executed rehearsal

The command `npm ci --ignore-scripts --no-audit --no-fund` installed `52 packages in 2s`. `node scripts/build-store-preview.cjs` exited 0. The candidate `npm test` reported `tests 29`, `pass 29`, `fail 0`. The [Playwright rehearsal](../evidence/round11-checkout/rehearsal.mjs) serves the actual built Store, calls the default Function export on its normal route, invokes the existing account adapter and Netlify Blob client, and substitutes local HTTP receivers at the provider and Blob boundaries. It intercepts the hosted SDK at the browser module boundary and exercises the application's real token callback with fixture data. The captured output contains no payment data, credential values, or test key markers. [Full unit output](../evidence/round12-checkout/unit-tests.txt) · [Full browser and gateway output](../evidence/round12-checkout/rehearsal.txt)

Netlify CLI 27.20.1 also ran the candidate using `netlify dev --offline --internal-disable-edge-functions --geo mock --no-open --skip-gitignore --port 48895` with no account fields and a verified loopback-only listener. A second CLI run used transient fixture markers, a fetch guard that redirected the fixed Sale destination to loopback and denied other external fetches, and the CLI's actual local Blob server. For isolated preflight, keep the listener local by host controls. The CLI starts its proxy by port, and `--offline` controls the CLI's network features. It does not change the application's fetch settings. [Netlify Dev smoke output](../evidence/round12-checkout/netlify-dev-smoke.txt)

```text
Netlify Dev 27.20.1 built Store route: HTTP 200, revision=87b710fb1292f6fbc2a6f5b9d4c445b069f20395
Netlify Dev 27.20.1 normal function route: GET 200 sandbox_unavailable; live=false; no public tokenization field
Netlify Dev 27.20.1 normal function route: key-free valid cart POST 503 sandbox_configuration_missing; no order
Netlify Dev 27.20.1 normal function route: key-free client amount POST 400 Send a preview request ID and a nonempty cart.; no order
Netlify Dev account fixture: Loaded function store-preview.
Netlify Dev account fixture: GET 200 sandbox; live=false; public marker only.
Netlify Dev account fixture: BOOK1-PB POST 201 sandbox_confirmed, actual charge 0, replay 200 same order; one loopback Sale dispatch using CLI local Blob ledger.
```

```text
LOOPBACK REHEARSAL commit=87b710fb1292f6fbc2a6f5b9d4c445b069f20395
Default caller boundary with local development flag present: production=404; branch-deploy=404
Default caller without deploy metadata, no account inputs: catalog=200 sandbox_unavailable; checkout=503 sandbox_configuration_missing; adapter=0; records=0
Default merchandise quotes: GIFT-BOX, SHIRT-KIDS, SHIRT-ADULT each 422 sandbox_shipping_unset; adapter=0; records=0
Configured fixture gate: catalog=200 sandbox; live=false; only public component marker returned
Account fixtures configured: deploy-preview=synthetic; non-loopback dev=synthetic; no public component key in either
GIFT-BOX: cart=1; review=visible; sandbox quote hold; default caller POST=422 sandbox_shipping_unset; token widget=absent; adapter=0; records=0; receipt=absent
SHIRT-KIDS: cart=1; review=visible; sandbox quote hold; default caller POST=422 sandbox_shipping_unset; token widget=absent; adapter=0; records=0; receipt=absent
SHIRT-ADULT: cart=1; review=visible; sandbox quote hold; default caller POST=422 sandbox_shipping_unset; token widget=absent; adapter=0; records=0; receipt=absent
BOOK1-PB: cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/payments/sale auth+token only; server cents=2298; shipping cents=799; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch
BOOK1-HC: cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/payments/sale auth+token only; server cents=3498; shipping cents=1499; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch
CLUB-CHILD: cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/subscriptions auth+token only; server cents=999; shipping cents=n/a; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch
CLUB-CHILD recurring: first charge + subscription references recorded; monthly cents=999; due 2026-12-30; loopback HTTP renewal pre-due=none, due=approved; linked order/subscription/first transaction; distinct renewal transaction; replay same renewal; Club access disabled
CLUB-FAMILY: cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/subscriptions auth+token only; server cents=1999; shipping cents=n/a; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch
CLUB-FAMILY recurring: first charge + subscription references recorded; monthly cents=1999; due 2026-12-30; loopback HTTP renewal pre-due=none, due=approved; linked order/subscription/first transaction; distinct renewal transaction; replay same renewal; Club access disabled
CLUB-MINISTRY: cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/subscriptions auth+token only; server cents=4900; shipping cents=n/a; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch
CLUB-MINISTRY recurring: first charge + subscription references recorded; monthly cents=4900; due 2026-12-30; loopback HTTP renewal pre-due=none, due=approved; linked order/subscription/first transaction; distinct renewal transaction; replay same renewal; Club access disabled
Client-price validation: total=400 "Send a preview request ID and a nonempty cart."; line=400 "Choose a valid item and quantity for each cart line."; adapter added=0; records added=0
Club declined: 402 test_payment_declined; buyer="The test payment was declined. No test order was confirmed."; no paid order, subscription, Club access or receipt; same submission one adapter dispatch
Club failed: 409 test_payment_unknown; buyer="The test result needs review. Keep this checkout ID and check again."; no paid order, subscription, Club access or receipt; same submission one adapter dispatch
Ambiguous mixed book/Club checkout after reload: same review reference visible; shipping selection locked; token widget absent; no redispatch
Concurrent Club duplicate: 201 confirmed + 409 processing; replay 200 same order/subscription; one adapter dispatch, one order, one subscription
GIFT-BOX separate synthetic mode: cart+review=visible; default caller POST=201; adapter=synthetic sale token; record=synthetic_confirmed; merchandise cents=6999; shipping=unset; quote incomplete; synthetic receipt=visible; charge=0; fulfillment=disabled; account adapter=0
SHIRT-KIDS separate synthetic mode: cart+review=visible; default caller POST=201; adapter=synthetic sale token; record=synthetic_confirmed; merchandise cents=1999; shipping=unset; quote incomplete; synthetic receipt=visible; charge=0; fulfillment=disabled; account adapter=0
SHIRT-ADULT separate synthetic mode: cart+review=visible; default caller POST=201; adapter=synthetic sale token; record=synthetic_confirmed; merchandise cents=2500; shipping=unset; quote incomplete; synthetic receipt=visible; charge=0; fulfillment=disabled; account adapter=0
Browser external asset requests aborted (fonts.googleapis.com); browser provider requests=0; external server requests=0
LOOPBACK REHEARSAL PASS: 5 account-path variants; 3 sandbox shipping holds with separate synthetic receipts; 3 linked fixture renewals; decline/failure/duplicate covered; actual NMI calls=0
```

| Path | Comparison with the committed R11-5 close |
| --- | --- |
| Paperback and hardcover | Re-proven at the same checkout amounts with two different ruled book shipping selections. Each reached the account adapter, saved one test order, and replayed without a second dispatch. |
| Gift Box | Re-proven at the `sandbox_shipping_unset` hold. The separate built synthetic path executed its sale fixture and displayed the same pending-quote receipt. The account path remains held by `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`. |
| Kids and adult shirts | Re-proven individually at the same `sandbox_shipping_unset` hold and with separate synthetic sale and receipt. Both account paths remain held by `STORE_SHIPPING_METHOD` with `STORE_SHIPPING_HANDLING_CENTS`. |
| Club Child, Family, Ministry/Homeschool first charges | Re-proven independently at monthly cents 999, 1999, and 4900. Each stored an initial transaction and its subscription, displayed a confirmation, and replayed without a second dispatch. |
| Club Child, Family, Ministry/Homeschool renewals | Re-proven with stronger evidence. The candidate rehearsal invokes the isolated scheduler fixture over HTTP using each subscription ID from the persisted order. The fixture recorded no approval the day before the due date and later reported one renewal at the same amount, with approved status, a distinct transaction, and explicit linkage to the order, subscription, and first transaction. Replay returned the same renewal. This is a rehearsal of the merchant-side observation. It uses no new application renewal route. |
| Client price input | Re-proven. The candidate's wider rehearsal exercised both the cart-level total and the cart-line amount through the configured default handler. Each returned 400 with zero adapter dispatches and zero added records. Initial amounts in the successful paths came from the server-side catalog and shipping quote. |
| Declined and failed payments | Re-proven. The candidate additionally exercised a failed mixed book and Club checkout, exposing the same review reference before and after reload with the shipping choice locked. `scripts/store-preview/store.mjs` holds the reference and prevents the shipping control from resetting it. No paid order, Club access, subscription, receipt or retry dispatch resulted. |
| Concurrent duplicate | Re-proven. The same-attempt claim blocked the second request while the first was in flight. After success, the replay returned the same record, and the fixture reported one dispatch, one order and one subscription. |
| Activation and caller boundary | The missing-deploy-object fallback in `scripts/store-functions/store-preview/index.mjs` fixed the reproduced TypeError. With the local switch present, production and branch deploy each remained 404. With fixture inputs present, a non-loopback dev URL and deploy preview each remained synthetic and returned no account tokenization field. |

In the provider-backed run, a real linked renewal needs a merchant-approved method that generates or observes an independent NMI sandbox transaction tied to the original sandbox order, subscription and first transaction, with date, amount and approval status. A schedule record alone leaves the renewal step open. The current application has no provider renewal event consumer and no scheduled renewal trigger of its own. For sandbox verification, the engineer correlates the authorized provider evidence with the stored checkout. Production event processing and entitlement changes remain separate engineering work.

## Account-backed path, verified on the candidate

Source paths with a server prefix below are under `scripts/store-functions/store-preview/`. Browser paths are under `scripts/store-preview/`.

| Source block | What executes and configuration fields |
| --- | --- |
| `netlify.toml:1–3,27–36` and server `index.mjs:80–96` | The custom route is `/api/store-preview`. The deploy preview serves the built Store and mounts the Functions directory. The candidate also configures local Dev. The default export gets `NETLIFY_DEV` from `Netlify.env.get` and chooses the isolated `local-store-test-orders` Blob store for the local CLI context. The browser rehearsal executed the handler under emulated local context with no deploy metadata. The CLI smoke exercised discovery and routing, and one fixture sale and replay used the actual CLI Blob server. |
| Server `index.mjs:10–38` and `nmi.mjs:26–46` | Rejects production and branch-deploy, then reads `DC_NMI_SANDBOX_ENABLED` only for a dev context and loopback hostname. Reads `DC_NMI_SANDBOX_MERCHANT_ID` for presence, `DC_NMI_SANDBOX_PRIVATE_API_KEY` for the account adapter and `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` for the browser. A valid test gate exposes the public field only. POST parses same-origin JSON and validates the cart shape before any provider dispatch. These guards executed in rehearsal. |
| Server `index.mjs:41–72`, `store.mjs:26–45,54–125`, `shipping.mjs:12–45` | Missing sandbox inputs stop at 503. A posted sandbox token must have the implemented UUID shape. The server derives prices from its catalog and shipping from the quote. Books use the ruled rates. The configuration reads `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`, `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS`. An incomplete quote cannot reach the account adapter. The server hands an eligible token and draft to `recordTestPayment`. All named gates executed locally. |
| Browser `store.mjs:210–249,283–311,359–373`, `nmi-hosted-fields.mjs:3–42`, `scripts/build-store-preview.cjs:23–29` | The Store loads the pinned card component in sandbox mode, mounts it with the public field and passes token only to the normal POST, with item/quantity, checkout ID and shipping selection. No private field reaches the browser. The application wrapper and callback executed with a fixture component. Provider-issued token format, account association and the authorized hosted tokenization origin are PACK-GATED. |
| Server `synthetic-payment.mjs:47–72` and `nmi.mjs:48–91` | Calculates the numeric amount on the server, passes the token under `payment_details` and claims one ledger key before dispatch. One-time defaults route to `/payments/sale`. Membership routes to `/subscriptions` with a card sale request and monthly amount/schedule. Both requests ran through the fixture without further environment fields. The actual provider's acceptance of the card first-charge contract remains PACK-GATED. |
| Server `nmi.mjs:4–6,26–41,148–173` | The account adapter uses the configured private field in its authorization header and appends the REST path to the fixed `https://sandbox.nmi.com/api/v5` endpoint. It sends JSON, rejects redirects and maps non-OK status, body parse failure or timeout to an uncertain outcome. The fetch boundary asserted the origin and REST paths, redirected those requests to the loopback receiver and blocked other outbound requests. An actual authorized response from that endpoint remains PACK-GATED. |
| Server `nmi.mjs:93–105,148–155`, `synthetic-payment.mjs:3–37,56–97`; browser `store.mjs:302–351` | Requires a valid transaction reference, and also a subscription reference for recurring approval. A decline records no paid order or access. An ambiguous outcome retains the claim. Approval conditionally persists a single test order with zero actual charge, disabled fulfillment and disabled Club access. Replays return the saved result and the UI confirms only a successful test. No further runtime configuration fields. Approval, failure, matching replay and concurrent replay executed locally. An interrupted conditional write can still leave a processing claim and needs operator reconciliation. |

## Production helper and runtime

```text
$ git grep -n createLiveNmiGateway HEAD -- ':!*.test.mjs' ':!docs'
HEAD:scripts/store-functions/store-preview/nmi.mjs:121:export function createLiveNmiGateway({ context, env, send = fetch }) {
```

| Source block | Executability and owner |
| --- | --- |
| `netlify.toml:1–3,27–36`, server `index.mjs:10–15,80–96` | Production publishes the marketing root under its default config. The Store handler denies production and the checkout browser uses the preview route. The production helper has no runtime caller. R11's absence remains. ENGINEER owns a separately authorized production checkout entry point, Function route and gate. |
| Server `nmi.mjs:15–24,121–146` | The standalone live helper requires the production context, `DC_NMI_LIVE`, `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY`, and `DC_NMI_PUBLIC_TOKENIZATION_KEY`. It rejects test order prefixes and named synthetic tokens, validates the reference and server cart, and rereads the same merchandise shipping fields. It constructs a transport against the fixed `https://secure.nmi.com/api/v5`. The unit contract runs with a stub transport and there is no executable production route. MERCHANT SIDE owns the production account and VAR, and DAVID owns secure entry and the final live-switch word. |
| Server `nmi.mjs:93–105,148–173`, `synthetic-payment.mjs:47–97` | The transport and response parsing are shared. The current wired ledger writes test outcomes and stops fulfillment and Club access. R11's durable production payment recovery and reconciliation, paid physical fulfillment, Club entitlement grant, and renewal event processing remain ENGINEER-owned production gaps. Test-mode proof uses the local ledger and merchant-side renewal evidence. |

## Pack supplement and merchandise decisions

An executed local inspection of the built component and its type interface reported:

```text
Pinned NMI Pay bundle: iframe, token create and token lookup use secure.nmi.com; sandbox.nmi.com absent; PaymentWidgetProps has no host, endpoint or environment option.
```

The card component bundled from `@nmipayments/nmi-pay@1.1.1` has fixed URLs for the card iframe, token creation and lookup. The server's account-backed test adapter uses `sandbox.nmi.com/api/v5`. There is no UI option to select a tokenization host. This difference needs account-specific confirmation before the engineer opens the hosted fields for card entry. The absence of a host option establishes the software boundary. The compatibility check remains a provider-dependent prerequisite.

| Existing field or operational input | Value kind and source | Owner and secure route | Exact destination | Proof unblocked and next action |
| --- | --- | --- | --- | --- |
| Hosted tokenization and same-account sandbox REST compatibility for `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` (R12-5 supplement to Sitting A) | Account-specific confirmation from MERCHANT SIDE that the matched test key uses an authorized test namespace through the pinned card tokenization origin and issues tokens eligible for the same account's sandbox REST endpoint. | MERCHANT SIDE confirms in the approved merchant channel by capability name and status. DAVID enters the existing key himself using the approved masked local route. | Compatibility status in the approved internal test plan. The existing field enters the isolated local Functions environment, then the public component field of the normal catalog response. There is no separate compatibility environment variable. | Browser token issuance and its redemption in the authorized sandbox account. ENGINEER verifies both after confirmation. If incompatible, keep card entry and the proof held while ENGINEER obtains and integrates the merchant-approved sandbox component route. |

There are no additional credential or environment keys for the payment pack. DAVID supplies the Gift Box shipping ruling or authorizes an isolated test quote for `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`, and supplies the approved T-shirt test quote for `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS`. Each goes through approved test configuration to the isolated local Functions process. These are separate merchandise decisions outside the payment input pack. A missing quote holds only the affected sandbox cases. [R11 input pack][r11-pack]

## One-pass execution

The following orders and gates match the re-issued R12-1 script at `395c828687d418b8b60dcbc665f1fe67617bcb68`. Sitting A includes R12-5's hosted tokenization compatibility supplement. Sitting B names the merchant-authorized reconciliation lookup, actor and reference, original order, outcome, amount and timestamp fields. The updated pack records the independently exercised CLI preflight and both exact price checks. The payment input field list stays the same. [R12-1 final input pack][r12-pack]

| Pack step | Closing state | Exact next action |
| --- | --- | --- |
| 0. Secure entry in one David session | PACK-GATED A/B/C | MERCHANT SIDE supplies authorized Sale and recurring capability, the matched sandbox fields and test tokenization namespace compatibility (A), approved account-specific outcome methods and lookup (B), and the linked-renewal method (C). DAVID enters the three sandbox fields himself through the approved masked local prompt or local secret store and records approvals by case in the internal QA record. A missing linked-renewal method holds those cases. The remaining authorized cases can proceed. |
| 1. Isolated normal runtime preflight | CODE-VERIFIED and REHEARSED, authorized mode PACK-GATED A/B | ENGINEER builds the tested activation candidate and starts isolated Netlify Dev with the 27.20.1 recipe above. Set `DC_NMI_SANDBOX_ENABLED`, verify the runtime SHA, Store route `/store-preview/`, Function route `/api/store-preview`, listener isolation, loopback/context restrictions, isolated Blob ledger and public-only field exposure. Check the authorized lookup and complete the approved hosted tokenization preflight before any card entry. |
| 2. Book One one-time Sales | REHEARSED, provider proof PACK-GATED A/B | ENGINEER executes paperback standard and hardcover priority through the authorized local sandbox caller and reconciles approval and transaction references with the ledger and visible receipts. |
| 3. Gift Box and shirts | REHEARSED to account shipping hold and separate synthetic receipts, provider proof PACK-GATED A/B and separate DAVID shipping | ENGINEER runs Gift Box and both shirt variants once their separate quotes are approved. Keep the affected case at its exact shipping stop if the quote is still absent. |
| 4. Club first charges | REHEARSED, provider proof PACK-GATED A/B/C | ENGINEER executes Child, Family and Ministry/Homeschool first charges. Correlate original order, first approved sandbox transaction, date, tier amount and subscription reference and confirm access remains disabled. |
| 5. Linked renewal | REHEARSED as loopback, provider proof PACK-GATED C | ENGINEER executes or observes the authorized linked renewal. For each tier, match the independent provider transaction to the original order, subscription and first transaction, including date, amount and status. A schedule-only result leaves this step open. |
| 6a. Tampered price | REHEARSED, approved rerun PACK-GATED B | ENGINEER repeats price validation using `initialCents` on the cart and `unitCents` on the line. Verify HTTP 400 with `Send a preview request ID and a nonempty cart.` and `Choose a valid item and quantity for each cart line.` respectively, with zero added dispatches and records. |
| 6b. Decline and ambiguous failure | REHEARSED, provider outcome proof PACK-GATED A/B | ENGINEER runs the approved decline and ambiguous outcome with no paid order or access and preserves the same checkout for uncertainty. Reconcile the returned local state through the approved account lookup. |
| 6c. Duplicate submission | REHEARSED, provider outcome proof PACK-GATED A/B | ENGINEER checks concurrent submission and identical replay against the authorized provider and checkout ledger for one transaction, one order and one subscription where applicable. |
| 7. Post-credential verification | PACK-GATED A/B/C | ENGINEER issues the post-credential test evidence with sanitized outputs, reconciles real provider evidence, local order and attempt records and buyer-visible confirmation, and records any exact provider or merchandise stop. End the isolated process to remove its secret injection. Production remains gated separately. |

The test candidate's software path passed to the loopback boundary. The remaining proof depends on an authorized account, hosted tokenization compatibility, approved scenarios, a provider-backed linked-renewal method, the separate merchandise quotes, and execution against authorized NMI test mode. If the provider cannot issue the same-account token, complete a card first charge, or produce a linked renewal, record the first failing block and the required merchant or engineering fix. The production path additionally needs the named runtime and operational work, the separate merchant account/VAR, production credential entry, engineer verification, and DAVID's live-switch word last.

Candidate proposal for the Store owner: use the R12-5 tested revision for the isolated proof. If the sandbox code is later accepted onto the Store PR line, the runtime changes are the carried `42ad1527` delta plus the two application-file changes in `87b710f`. R12-5 submits those changes on its handoff branch for review. [Store baseline][pr3] · [Round 12 runtime candidate][r12-code]

## Independent read-back and rerun

GitHub exposed Store PR #3 at `02c141852c5d71665feffe0e977dd1546efb9b42`, Round 11 checkout at `a4b030a4efe955cda803925db7fef792f9a77d03`, and the published Round 12 checkout record at `cf0fbcae609da2b0a5fb9ed7804b63443c4d6673`. The latter revision has the same runtime, build configuration, and rehearsal source as `87b710fb1292f6fbc2a6f5b9d4c445b069f20395`. Each checkout installed its locked dependencies. Node 24.22.3, Playwright 1.62.1, and Chromium 156.0.8078.79 ran the fresh verification.

| Checkout | Executed output |
| --- | --- |
| PR #3 baseline | `tests 28`, `pass 28`, `fail 0`. Default caller in Dev `HTTP 200; payment mode=synthetic`. Production `HTTP 404`. |
| Round 11 | `tests 29`, `pass 29`, `fail 0`. Store build exit 0. `LOOPBACK REHEARSAL PASS: 5 account-path variants; 3 sandbox shipping holds with separate synthetic receipts; 3 linked fixture renewals; decline/failure/duplicate covered; actual NMI calls=0`. Missing deploy metadata reproduced `TypeError: Cannot read properties of undefined (reading 'context')`. |
| Round 12 | `tests 29`, `pass 29`, `fail 0`. Store build exit 0. The fresh browser output repeats all per-product checks and shows the fixed missing-context fallback, both price validation checks, and the retained reference and shipping choice after ambiguous checkout. [Fresh browser output](../evidence/round12-checkout/independent-rerun.txt) |

Netlify Dev 27.20.1 also served the candidate in offline mode. The process used a local-only listener verified from the kernel socket table. The bare-account case reproduced the configuration stop without opening any provider path. The compiled NMI SDK inspection independently confirmed that `secure.nmi.com` serves the iframe and token endpoints, `sandbox.nmi.com` is absent from that bundle, and `PaymentWidgetProps` has no host, endpoint, or environment option.

```text
Netlify Dev listener: 127.0.0.1 only
Netlify Dev Store page: HTTP 200
Netlify Dev Function catalog: HTTP 200 sandbox_unavailable; live=false; public tokenization field absent
Netlify Dev valid cart: HTTP 503 sandbox_configuration_missing; no order
Netlify Dev client-total validation: HTTP 400; Send a preview request ID and a nonempty cart.; no order
```

The results preserve the pack gates and expose no new payment input fields. Before card entry, ENGINEER must verify the compatible merchant-approved hosted tokenization route and reconciliation lookup. The loopback scheduler remains fixture evidence for each tier. The authorized linked-renewal method still must yield an independent provider transaction for each original subscription. The three merchandise sandbox cases remain at the documented separate shipping decisions.

[pr3]: https://github.com/eaglevisiondigital/dustincourageous/commit/02c141852c5d71665feffe0e977dd1546efb9b42
[r11]: https://github.com/eaglevisiondigital/dustincourageous/blob/a4b030a4efe955cda803925db7fef792f9a77d03/docs/launch/2026-11-29-round11-nmi-rehearsal.md
[r11-trace]: https://github.com/eaglevisiondigital/dustincourageous/blob/a4b030a4efe955cda803925db7fef792f9a77d03/docs/evidence/round11-checkout/rehearsal.txt
[r11-code]: https://github.com/eaglevisiondigital/dustincourageous/commit/42ad1527f023ad1a0a7d61527d919034b11f4545
[r11-pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/ad78566640e138f39024a417f14883fa6b38c4cb/docs/launch/2026-11-29-round11-activation-input-pack.md
[r12-pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/395c828687d418b8b60dcbc665f1fe67617bcb68/docs/launch/2026-11-30-round12-activation-input-pack.md
[r12-code]: https://github.com/eaglevisiondigital/dustincourageous/commit/87b710fb1292f6fbc2a6f5b9d4c445b069f20395
