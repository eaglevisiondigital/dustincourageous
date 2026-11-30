# Round 15 committed evidence transcribed for R16-1

Each block is an immutable GitHub read-back. Paths and commands within quotation blocks belong to Round 15. The named Round 15 task-final text was unavailable.

## R15-1 foundation

`git show 2c768c976fad0f719779d1be856ed2fc7a836ec0:docs/launch/2026-11-30-round15-foundation.md`

[Committed source](https://github.com/eaglevisiondigital/dustincourageous/blob/2c768c976fad0f719779d1be856ed2fc7a836ec0/docs/launch/2026-11-30-round15-foundation.md)

````text
Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `r15-1`.

# Round 15 foundation

**NOT READY FOR PRODUCTION. The site cannot take a payment.** Production serves the marketing site at main `57b37be469569b909095172de0cd5bc392a755b8`. Both PRs are open drafts and unmerged. The establishment below uses GitHub read-back, the Round 14 finish excerpt supplied with this task, and immutable Round 14 branch records transcribed in the [committed source excerpts](../audits/round15-r15-1/round14-committed-excerpts.md).

## Source and receipt

`sha256sum` returned `f7fe30396dd3a961c6bbe39fae6b4b74fbf12270dd6d6051abe438818b7b42c0` for `engineer-bundle-dustin-round15-20261130.md`. The bundle enumerates one approved illustration and 27 screenshot filenames. Inline preview filenames are unavailable in the workspace attachment metadata. Filename-by-filename receipt is **NOT ESTABLISHED** and did not block any work.

The supplied finish excerpt reports that Round 14 task `6b0d6fd7-d4f4-83ea-b8ce-467f9f7be020` was “submitted 06:45:26 CST and FINISHED at 07:07 CST (worked 22m 8s).” It states “NOT READY FOR PRODUCTION”, the site cannot take a payment, and the Club candidate stands “DAVID-TEST-READY”. A direct historical task retrieval using `curl -sS --max-time 12 -o <scratch-file> -w 'HTTP %{http_code}\\n' https://chatgpt.com/codex/tasks/6b0d6fd7-d4f4-83ea-b8ce-467f9f7be020` returned `HTTP 403`; the response contained `Domain forbidden`. The same result came from the Codex landing route. **NAMED RECORD GAP — R14-1 through R14-6 exact task-final text.** Each exact task-final closing verdict and any task-final-only condition remains **NOT ESTABLISHED**. The corresponding committed records establish the quoted closes below.

## 1. GitHub opening heads

`git ls-remote origin refs/heads/main refs/heads/build/adventure-club-app 'refs/heads/r14-*' refs/pull/2/head refs/pull/3/head` returned the complete [opening ref read-back](../audits/round15-r15-1/opening-heads.txt). The nine expected heads match the sweep and the additional requested Club branch resolves to `29301138b40644a9f38973048834c656b497b1a9`. There are no extra `r14-*` refs or post-finish head movements in this read-back.

GitHub PR metadata returned the following selected fields.

```json
{"number":2,"state":"open","draft":true,"merged":false,"head":"handoff/02-club-merge-readiness","head_sha":"c06b8f68c7f23d030444ff4aa373dc83b08f8aef","base":"build/adventure-club-app"}
{"number":3,"state":"open","draft":true,"merged":false,"head":"work/dustin-store-preview","head_sha":"3b3504de19719d7b0938a49e8c86ee7dc2a5529c","base":"main"}
```

Netlify `deploy_get_deploy_for_site` for project `ef2fca5e-08b2-4c3d-960e-e5c2c4fad6be` returned the following selected fields for the currently published deploy. [Netlify deploy](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe)

```json
{"id":"6aa23a457443fc00089deafe","state":"ready","branch":"main","commit_ref":"57b37be469569b909095172de0cd5bc392a755b8","context":"production","available_functions":[]}
```

## 2. Round 14 handoff closes

| Handoff | Exact task-final text | Committed closing statement and owner disposition |
| --- | --- | --- |
| R14-1 | **NOT ESTABLISHED** | “NOT READY FOR PRODUCTION. The site cannot take a payment.” The committed foundation and pack establish A/B/C and the production setup as **NOT LANDED**. The annex includes the original field, owner and execution tables. |
| R14-2 | **NOT ESTABLISHED** | “PR #2 stands **DAVID-TEST-READY** at `c06b8f6` on the documented exact-checkout route. David owns the signed-in desktop and phone walkthrough and his separate merge word. The merge is HELD.” “Gift Box shipping stays visibly pending, with `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` unset and David owning the ruling.” The annex includes the Store close, TLC closes and executed outputs. |
| R14-3 | **NOT ESTABLISHED** | “**STANDING VERIFIED-ARMED** for Thursday, December 3, 2026 at 11:59 p.m. Central.” “**Book One items not found. Physical count blank.**” All Q2 awaits DAVID. ENGINEER owns the checkpoint update on receipt or deadline. |
| R14-4 | **NOT ESTABLISHED** | “**NOT READY FOR PRODUCTION.** Authorized provider proof, the production merchant and runtime gates, and David’s acceptance and release decisions remain open.” The complete committed owner-by-gate list is transcribed in the annex. |
| R14-5 | **NOT ESTABLISHED** | “MODE B — A, B and C did not land. Full loopback rehearsal executed.” The annex quotes the exact outputs and ordered REHEARSED / CODE-VERIFIED / PACK-GATED dispositions. MERCHANT SIDE owns capabilities and method, DAVID secure entry, approvals and separate merchandise quotes, ENGINEER the authorized pass and identified code gaps. |
| R14-6 | **NOT ESTABLISHED** | “The site cannot take a payment. The authorized NMI test-mode proof remains open.” The exact final statement, outstanding owners and complete David list appear in the annex. |

## 3. Foundation, pack and configuration reconciliation

R14-1's Foundation and 20-row Activation Input Pack were recovered from `e534465c15d7e221ae0a143bcee0736eb2689f2b`. The annex contains their original text, exact paths, and one-pass script. R14-5 explicitly states “No additional payment-pack field is required.” R14-6 carries the A/B/C pack including the authorized hosted namespace, account lookup, separate renewal method and generated linkage. The isolated Gift Box quote and both shirt shipping fields are DAVID decisions outside the payment pack.

`git grep -nE` read the named activation and shipping keys from the opening PR #3 and R14-5, and `git grep -ilE` against the PR #2 `club-app` tree exited 1 with no matching account field. [Configuration read-back](../audits/round15-r15-1/configuration-presence.txt)

- **R14-5 isolated caller.** Reads the three A fields at `scripts/store-functions/store-preview/nmi.mjs:31–33`. `DC_NMI_SANDBOX_ENABLED` at line 30 is ENGINEER-owned and restricted to local dev. `NETLIFY_DEV` selects the local context/ledger in `index.mjs`. B and C describe operational account evidence, scenario approval and test methods. No additional environment fields exist for them.
- **PR #3 opening head.** Reads the production helper and merchandise fields, while the default Store function only uses synthetic checkout. `git diff --name-status 3b3504d 6269104 -- scripts netlify.toml package.json package-lock.json` lists 11 runtime-file differences. **ENGINEER finding:** carry the isolated R14-5 caller and rehearsal suite onto the current Store-derived R15-1 candidate. This discrepancy changes the engineer checkout pin in the new pack.
- **PR #2 opening head.** Club has no sandbox or production NMI account fields in the application tree. Its authenticated surfaces and payments are separate from the Store-owned approval path.
- **Merchandise and live-only keys.** Both Store trees read `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`, `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` in `shipping.mjs`; the retail Gift Box amount remains unset. Both production helper versions read `DC_NMI_LIVE`, `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY` and `DC_NMI_PUBLIC_TOKENIZATION_KEY`. The production default caller has no link to the helper, matching the R14-5 walk. No production activation or change was authorized.

## 4. Landing and Q2

A presence-only Node check ran in the working isolated environment and reported `ABSENT` per named field in [configuration evidence](../audits/round15-r15-1/configuration-presence.txt). An intake file scan returned the engineer bundle as its only path. The operational statuses below describe available evidence and required configuration in the isolated runner. The exact task-final arrival statements remain unavailable.

- **A · Authorized NMI sandbox account — NOT LANDED.** All three isolated field names returned ABSENT. Merchant proof of test Sale/recurring authority and hosted test namespace and same-account redemption compatibility remains absent from intake.
- **B · Approved payment scenarios — NOT LANDED.** MERCHANT SIDE provider-approved scenario methods, actor and lookup mapping and DAVID's scenario matrix remain outstanding in the internal QA plan.
- **C · Linked-renewal test method — NOT LANDED.** MERCHANT SIDE first-charge and response contract, linked-renewal operation or observation, authorized lookup and field mapping, and any necessary DAVID-arranged operator access remain outstanding. Generated order/subscription linkage awaits the authorized first charges.
- **Production merchant account and VAR — NOT LANDED.** The charter and R14 inventory record the setup as absent. No authorized receipt or new merchant-side evidence was provided. Production credentials are live-only. The approved live switch is held, last.
- **Q2 · Round 14 committed arrival — none.** R14-3 says “The ASIN/Amazon URL, KDP Bookshelf screenshots, and 100-copy order and shipment confirmation all await David. The engineer has entered zero Q2 records.” This round's accessible intake yielded no later Q2 file. Relevant closing state and fields are below.

## 5. PR #2 Club

R14-2 verified Case A's documented exact-head fallback on `c06b8f6`: hosted proxy 403 and local HTTP 200. Its annex table quotes each walkthrough step. The test package `docs/audits/round6-r6-2/DAVID_TEST.md` was last edited at `0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3`, read back from the candidate and hashed to `ca45430595337d301280be0d871410b6fe1eb5a52cdbf14d18d3a6160fb44e7b`. R14-2 recorded all 348 app tests passing and Edge Function syntax exit 0, 14 SQL restore suites and 94 Auth/PostgREST checks passing, authenticated placement checks using the exact local candidate plus disposable Auth/PostgREST, rendered Family Settings tiers at $9.99 / $19.99 / $49 monthly, and a three-path Netlify production guard `guardExits: [0,1]`. Full command evidence is indexed in the annex. Outstanding acceptance is DAVID's signed-in desktop and phone walkthrough on the exact candidate and his separate merge word afterward. The merge is held.

## 6. PR #3 Store and legacy mirror

R14-2 closed on `3b3504de19719d7b0938a49e8c86ee7dc2a5529c`. It records “28 tests, 28 pass, 0 fail, 0 skipped,” eight initial saved orders with HTTP 201 and eight replays with HTTP 200, each `payment_gated` with zero charge and fulfillment disabled. The local revision fallback followed a cloud proxy 403. The annex reproduces the eight per-point exact-text results. The legacy insertion at `dustin-courageous-netlify/shipping-returns.html:6` landed at `02c141852c5d71665feffe0e977dd1546efb9b42` and remained verbatim at the final Store head. Gift Box shipping remains DAVID-owned, with the field unset. The rehearsal-only account caller stayed on its own branch.

## 7. TLC 3 and TLC 4

R14-2 records “**TLC 3 CLOSED.**” at `c06b8f68c7f23d030444ff4aa373dc83b08f8aef`. Before the shared template fix, R14-2 named the Adventure Home crop, Bible/Books/Trophy desktop mark overlap, phone Adventure Home/Family missing sign or Bible/Books copy overlap, and the distinct Activities Center sign. Its annex text includes the complete desktop and phone screenshot inventory. R14-2 records “**TLC 4 CLOSED for the exercised Kid View and Family Hub surfaces.**” The committed `docs/audits/round14-r14-2/scroll-results.md` at `80be83846eaf974cae7960f21859523924a42bf0` itemizes each checked surface and remains bounded to the exact revision and tested fixture. David's account-specific hosted acceptance is still his separate walkthrough. [Scroll geometry](https://github.com/eaglevisiondigital/dustincourageous/blob/80be83846eaf974cae7960f21859523924a42bf0/docs/audits/round14-r14-2/scroll-results.md)

## 8. December 3 checkpoint and page count

`75b015e04e3043c81acbf5e473fd52e54ab6b533:docs/launch/2026-11-29-round7-book-one-checkpoint.md` contains the verified-armed verdict, the canonical checkpoint, explicit Book One inventory position, and the page-count source reconciliation transcribed in the annex. Each of the 12 fields is blank: confirmation source, confirmation date/time (Central), edition/format, ordered count, shipped count, expected/actual delivery date, physically confirmed count, evidence location/reference, status/flag, checked date/time (Central), missing evidence/shortfall, follow-up owner. DAVID owns supply and physical count. The log owner field is reserved for the recorded outcome.

R14-3's committed page count distinguishes older 37-page proof, “the 39-page KDP interior submitted for final publication,” and “40 images including the separate front cover” in the digital reader. The official source prep report says “Source PDF: 39 pages.” It retains the edition-specific KDP acceptance as a named DAVID evidence gap. No accessible R14 task-final wording establishes a separate disposition of the supplied go-live claim of 40 interior pages. R15-3 owns the independent discrepancy disposition and Q2/December 3 close.

## 9. Inventory, activation and David list

R14-4's complete inventory is recovered at `34f65eaa97c3e7f57784ce55fb983d04447175ed`. R14-6 records “69 gates, 22 READY and 47 NOT READY.” R14-5's full Mode B outcomes and step states are recovered at `62691049b33d2f59e316a7129c121e34dac6199a`. The original fixture output was “LOOPBACK REHEARSAL PASS: 5 account-path variants; 3 sandbox shipping holds with separate synthetic receipts; 3 linked fixture renewals; decline/failure/duplicate covered; actual NMI calls=0”. These states agree with the recovered pack gates: A for account and tokenization, B for approval/lookup and safety outcomes, C for actual first-Sale/linked renewal proof, and the separate merchandise approvals. The R14-6 exact committed consolidated verdict and complete David list are recovered at `9aceddb293eb063c7f739d532a2294f35ac4363c`. Its white-shirt sample, independent gift and shirt quotes, physical receipt, and production credential entry remain tracked separately from A/B/C. R15-5 owns any change to the final inventory.

No source from the stopped Round 12 duplicate is included in the evidence set or implementation ancestry.
````

## R15-1 Activation Input Pack and ordered script

`git show cc1c64125e08b711938d12836374d484c32f1eb9:docs/launch/2026-11-30-round15-activation-input-pack.md`

[Committed source](https://github.com/eaglevisiondigital/dustincourageous/blob/cc1c64125e08b711938d12836374d484c32f1eb9/docs/launch/2026-11-30-round15-activation-input-pack.md)

````text
# David package · Activation Input Pack

Repository `eaglevisiondigital/dustincourageous`. Remote `https://github.com/eaglevisiondigital/dustincourageous.git`. Handoff R15-1, November 30, 2026 Central.

**NOT READY FOR PRODUCTION. The site cannot take a payment.** This pack covers the isolated, authorized NMI test sequence. Once the merchant-side inputs are ready, David completes secure field entry, one QA approval matrix and any operator access in one short session. Account values go directly into the masked local prompt or approved local secret store for the isolated Netlify Dev Functions process. The evidence carries only field names, destinations and presence or approval status. [Round 14 foundation][foundation] · [Round 14 pack, verbatim][r14-pack]

## Landing and the David session

| Sitting | Landing | Exact outstanding input and destination |
| --- | --- | --- |
| A · Authorized sandbox | **NOT LANDED** | MERCHANT SIDE confirmation of sandbox Sale and recurring authority and same-account hosted tokenization compatibility in the approved merchant channel. `DC_NMI_SANDBOX_MERCHANT_ID`, `DC_NMI_SANDBOX_PRIVATE_API_KEY`, `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` all absent from the isolated runner. DAVID makes one masked entry for each after merchant supply. |
| B · Scenario approval | **NOT LANDED** | MERCHANT SIDE approved sandbox approval, decline and ambiguity methods and authorized transaction lookup with actor and mappings. DAVID's approved matrix is outstanding in the internal QA plan for the named eight SKU cases, linked renewal per tier and three safety categories. |
| C · Linked renewal | **NOT LANDED** | MERCHANT SIDE first Sale and response contract and independent renewal operation/observation, actor, authorized lookup and field mapping. DAVID arranges any access required by that approved method. ENGINEER's original order/subscription linkage is generated in the first executed test charge. |

Round 15's presence-only check found all three account fields absent in the isolated Functions process. The accessible intake and committed evidence carried no approvals or merchant setup receipt. This round uses **MODE B**. A, B and C remain **NOT LANDED**. Merchant-side confirmation and secure supply are prerequisites for each affected case. [Configuration read-back and source boundary][foundation]

## A. Authorized sandbox account

Confirm through the approved Eagle Vision Payments merchant channel that the account authorizes one-time Sales and recurring transactions and that its hosted component uses that account’s test namespace and can issue tokens redeemable in the account’s REST sandbox. Once merchant supply and compatibility are established, open the approved masked local prompt or secret store for the isolated Netlify Dev Functions process. Enter `DC_NMI_SANDBOX_MERCHANT_ID`, `DC_NMI_SANDBOX_PRIVATE_API_KEY` and `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` there once. The operator keeps account values in that process and records only presence by field.
| Exact field or operational input | Value kind and source | Owner and secure route | Exact destination | Proof unblocked and engineer's next action | Landing |
| --- | --- | --- | --- | --- | --- |
| Authorized sandbox Sale and recurring capability | Authorization for one-time Sale and recurring operations from MERCHANT SIDE for a single Eagle Vision Payments NMI sandbox account. | MERCHANT SIDE confirms the approved capabilities and status using the merchant channel and account console. | Authorized NMI sandbox account's Sale and recurring features. | Adapter invocation, sandbox endpoint and first charge. ENGINEER checks all three account fields came from the same authorized test account and verifies both provider request paths after the preflight. | **NOT LANDED** |
| `DC_NMI_SANDBOX_MERCHANT_ID` | Sandbox merchant identifier supplied by MERCHANT SIDE for that authorized account. | DAVID enters it himself in the masked prompt or approved local secret store. | Isolated local Netlify Dev Functions environment, read by `previewPaymentGate` through `Netlify.env.get`. | Activation gate. ENGINEER checks field presence by name and verifies `payment.mode=sandbox` on the local GET. Merchant confirmation establishes that the three fields match. | **NOT LANDED** |
| `DC_NMI_SANDBOX_PRIVATE_API_KEY` | Private REST test API security key supplied by MERCHANT SIDE for the same account. | DAVID enters it himself through the same masked local route. | Same isolated local Functions environment. The server-side adapter uses it for the authorization header at `https://sandbox.nmi.com/api/v5`. | Account adapter, test response, order and confirmation. ENGINEER verifies the server-only test request and matches the provider reference with the local ledger. | **NOT LANDED** |
| `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | Matched public NMI Payment Component test key supplied by MERCHANT SIDE from that account's Merchant Keys. | DAVID enters it himself through the same masked local route. | Same local Functions environment; GET `/api/store-preview` exposes the public field as `payment.tokenizationKey` for the isolated browser component. | Token issuance and forwarding. Following the compatibility confirmation below, ENGINEER verifies hosted issuance and same-account sandbox REST redemption via the normal checkout POST. | **NOT LANDED** |
| Hosted-field test namespace and sandbox redemption compatibility | Capability decision for the matched public test key with pinned `@nmipayments/nmi-pay@1.1.1`. The package uses `secure.nmi.com/token/inline.php`, `/token/api/create` and `/token/api/lookup`; the app's REST origin is `sandbox.nmi.com/api/v5`. MERCHANT SIDE confirms the hosted paths use the authorized test namespace and yield a test token the same account's sandbox REST API accepts. | MERCHANT SIDE confirms by capability and method name in the approved merchant channel. DAVID enters the existing public field once as above. | Authorized test account, pinned hosted payment component and fixed sandbox REST service. This capability uses no extra environment field. | Tokenized payment. ENGINEER checks confirmed origin and test namespace before card entry and verifies sandbox token redemption during the first book case. If the provider cannot confirm compatibility, ENGINEER holds all provider submissions and owns any authorized sandbox-specific widget integration. | **NOT LANDED** |

## B. Scenario approval

In the internal QA plan, approve or amend this complete named case set in the same session: Book One paperback with standard shipping, hardcover with priority shipping, Gift Box Sale with its separately approved test quote, kids and adult shirt Sales with their separately approved test quote, the first charge for each of the three Club tiers, a distinct linked renewal for each original subscription, two cardless client-price rejection cases, the approved distinct decline and uncertain-failure cases, and the one-checkout concurrent duplicate and replay case. Mark each row approved or held and cite the permitted lookup actor and mechanism where they apply. MERCHANT SIDE supplies the approved provider mechanisms in its secure channel. The browser's provider component handles approved test-card data. It sends a single-use `paymentToken` on the app's local POST. Scenario approvals are operational inputs recorded in the plan. [Successor source][candidate] · [Round 12 rehearsal][r12-rehearsal]

| Exact field or scenario | Value kind and source | Owner and secure route | Exact destination | Proof unblocked and engineer's next action | Landing |
| --- | --- | --- | --- | --- | --- |
| Sandbox approval, decline and ambiguous/failure scenario methods | Permitted account-specific methods for the three provider outcomes at the server-priced totals, from MERCHANT SIDE. | MERCHANT SIDE confirms the methods in the approved merchant channel. The authorized operator uses approved test data directly in NMI-hosted fields and uses sandbox account controls for provider triggers. | Authorized sandbox account and Store hosted component; local checkout receives the component's `paymentToken`. | Approval, decline and failed-result safety. ENGINEER verifies each case reaches the provider and identifies the stopping point if a case fails in widget validation. | **NOT LANDED** |
| Authorized provider test transaction reconciliation lookup | MERCHANT SIDE identifies the approved test lookup or report, authorized actor and returned reference, order correlation, outcome, amount and timestamp fields for Sales and safety outcomes. The checkout sends the original order's `order_details.order_id`. | MERCHANT SIDE confirms the permitted lookup and mappings in the merchant channel. The authorized actor retrieves the observed evidence through the account route. | Authorized NMI sandbox transaction lookup or report, then the isolated verification record with masked references. This uses no extra application environment field. | Order, confirmation and decline/ambiguity/duplicate verification. ENGINEER checks the lookup is available before cases and uses it to reconcile each result and the single-dispatch duplicate evidence. | **NOT LANDED** |
| `BOOK1-PB`, `BOOK1-HC` | DAVID's approval of paperback with standard shipping and hardcover with priority shipping at current server totals. MERCHANT SIDE supplies the approved provider mechanism above. | DAVID records the two case names and approvals in the internal QA plan. | Existing local Store book carts and hosted checkout. | Cart through confirmation. ENGINEER starts with the two book cases for independent one-time Sale results. | **NOT LANDED** |
| `GIFT-BOX` | DAVID's approval of the sandbox Sale case at the ruled item price and independently approved shipping quote. | DAVID records the case approval in the internal QA plan during the same sitting. | Existing local Store Gift Box cart and hosted checkout. | Real test result and receipt. ENGINEER verifies the separate shipping dependency before running the approved case. | **NOT LANDED** |
| `SHIRT-KIDS`, `SHIRT-ADULT` | DAVID's approvals of two sandbox Sale cases at the ruled prices with their separately approved test quote. | DAVID records both case approvals in the internal QA plan. | Existing local Store shirt carts and hosted checkout. | Real test results and receipts. ENGINEER verifies the separate shirt quote and runs both. | **NOT LANDED** |
| `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges | DAVID's approvals of the three distinct initial-charge and monthly registration cases. MERCHANT SIDE confirms the supported first-sale contract in Sitting C. | DAVID records approvals by tier in the internal QA plan. | Existing local Store tier carts and hosted checkout. | Club first charge. ENGINEER captures the first transaction and subscription reference for each tier, with its expected amount and billing interval. | **NOT LANDED** |
| Linked Club renewal per tier | DAVID's approval to exercise the supported test-only renewal method identified in Sitting C for each of the three original Club subscriptions. | DAVID records approval by case name. The authorized operator uses the merchant-approved account route. | Internal QA plan and authorized NMI sandbox renewal operation and lookup. | Linked renewal. ENGINEER matches each independently returned test renewal against the original order and subscription. | **NOT LANDED** |
| Tampered client price | DAVID's approval of the existing server-priced validation case. | DAVID records approval in the QA plan. The engineer's isolated request uses only case data. | Normal local Store POST with a deliberately invalid client price field. | Pricing safety. ENGINEER asserts HTTP 400 before token or provider work and verifies no recorded attempt or dispatch. | **NOT LANDED** |
| Decline and ambiguous/failure | DAVID's two approvals for the separate definite decline and uncertain failure mechanisms supplied in this sitting. | DAVID records approvals by scenario name. The authorized operator uses only the supported provider method and hosted input route. | Existing Store checkout messages and isolated attempt ledger, reconciled to the authorized provider lookup. | Failure safety. ENGINEER checks no approved order, subscription or access and preserves the same checkout for an uncertain result. | **NOT LANDED** |
| Duplicate submission | DAVID's approval for a same-checkout concurrent submission and replay in the approved sandbox, using the original `requestId`, cart and shipping selection. | DAVID records the named case approval. ENGINEER uses the approved hosted payment route and keeps any transient token in process memory. | Existing local Store POST and its conditional sandbox ledger key. | Idempotency. ENGINEER verifies one provider test transaction, one order and one subscription where applicable across the duplicate and replay. | **NOT LANDED** |

## C. Test-only linked renewal

Have the merchant channel identify the authorized first Sale contract, a test-only operation or observation that produces an independent renewal for each original subscription, the lookup/report, the retrieval actor and the exact returned field mapping. In the same session, arrange that actor’s secure access if required and approve the method in the QA plan. The first charge must return both the first transaction and subscription references and save the original order; the renewal lookup must show its own transaction linked to that same subscription, its amount, outcome and time. The engineer reconciles all three references per tier.
| Exact field or operational input | Value kind and source | Owner and secure route | Exact destination | Proof unblocked and engineer's next action | Landing |
| --- | --- | --- | --- | --- | --- |
| Card-hosted-fields first Sale and response contract | MERCHANT SIDE confirms that account and card token support the actual subscription request's immediate first Sale with distinct transaction and subscription references. The code supplies `type`, `amount`, `plan_amount`, `plan_payments`, `month_frequency`, `day_of_month`, `start_date`, `payment_details.payment_token` and `order_details.order_id`. | MERCHANT SIDE confirms capabilities and response field names in the approved merchant channel. | Authorized NMI sandbox `/subscriptions` endpoint and account's card-hosted-field workflow. | Recurring first charge. ENGINEER confirms a genuine first test Sale using `transaction_id` and the separate subscription `id` and verifies both in provider lookup. | **NOT LANDED** |
| Authorized linked-renewal operation or observation plus lookup | MERCHANT SIDE supplies a permitted test-only method that produces or exposes an independent renewal for the original subscription, plus its authorized actor and authenticated retrieval path. | MERCHANT SIDE names operation, actor and lookup/report in the approved merchant channel. | Authorized NMI sandbox account and subscription/transaction lookup or authenticated report. The application has no renewal-method environment field. | Linked renewal. ENGINEER executes or observes the approved operation and reconciles its result. If it supplies schedule creation only, quote that exact stop and leave linked-renewal proof open. | **NOT LANDED** |
| Provider renewal record's distinct reference, subscription link, amount, status and time | Exact field names in the provider lookup or report for the approved method. MERCHANT SIDE supplies the schema once the method is identified. | MERCHANT SIDE names the mappings in the merchant channel. The authorized operator retrieves evidence in the approved test account. | Provider subscription/transaction lookup or report and sanitized test case evidence. | Linked renewal. ENGINEER verifies a distinct renewal reference, same subscription, original order correlation, expected amount, test outcome and time. | **NOT LANDED** |
| Secure operator access if needed | Access authorization for the actor named by the approved renewal method, obtained through the approved account route. | DAVID arranges access through that route if the method requires it. | Authorized NMI test account or lookup interface specified by the method. | Test renewal and evidence retrieval. ENGINEER verifies the authorized actor can run or observe the method before beginning the sequence. | **NOT LANDED** |
| Original order and subscription linkage | Checkout and provider fields generated in the first charge: `order.id`, `order.payment.reference`, `order.subscription.id`, `order.subscription.monthlyCents`, `order.subscription.nextBillingDate`, provider `transaction_id` and `id`, and request `order_details.order_id`. | ENGINEER records sanitized correlations from the authorized test; the authorized operator retrieves provider records through the approved account route. | Isolated local order ledger and permitted provider lookup, with references redacted in the evidence. | Linked renewal. ENGINEER maps each original order and first transaction to its subscription and the independent renewal, with Club access held. | **PENDING FIRST AUTHORIZED CHARGE** |

All 20 Round 14 rows carry forward, including hosted component compatibility and authorized provider lookup. R14-5 found no additional entry and Round 15 identified no additional payment-pack fields. The same public field is entered once. ENGINEER sets `DC_NMI_SANDBOX_ENABLED` only in the isolated Functions process. Netlify Dev supplies `NETLIFY_DEV` for context and the isolated ledger. The code fixes the sandbox REST origin. Provider lookup, linked renewal and production VAR use the authorized operational routes named in this pack. [Round 13 pack][r13-pack] · [Round 14 execution][r14-rehearsal]

## One-pass execution

Use the immutable [Round 15 sandbox runtime][candidate] on `r15-1`, descended from the established draft PR #3 head `3b3504d`. The draft serves the gated synthetic Store preview. The one-pass sequence and expected outputs carry forward from Round 14. Step 1 replaces the old checkout pin with the new revision and a read-only, presence-only GET gate check. Step 4 holds ambiguous recurring references on the original checkout ID. Step 6a uses two distinct cardless checkout IDs. Steps 6b and 6c preserve a same-tab held review and use an atomic local sandbox ledger instead of the stock CLI’s non-atomic conditional Blob write. A/B/C, merchandise dependencies and the live-only sequence carry forward. [Original one-pass script][r13-pack] · [Round 14 reconciliation][r14-rehearsal]

Keep browser HARs, request bodies, account values and token material out of the durable record. Use case names, status lines, amounts, affirmative linkage checks and masked references in the proof.

| Order | Action on landing | Required evidence and next step |
| --- | --- | --- |
| 0. Secure entry in one David session | MERCHANT SIDE supplies A's capability and token-namespace confirmations, B's provider methods and lookup, and C's first-charge and linked-renewal method. DAVID enters the three A fields in one secure session, approves the available B cases in one QA plan, and arranges C access if required. ENGINEER checks landed status per required entry, account match, lookup schema and authorized actor before each applicable case. | Record only presence/approval and destination by field, plus who can retrieve provider-side test results. With account and scope authorized, run preflight. In a partial landing, run only independently authorized cases and name each held case, field and owner. If C’s first-charge contract is unresolved, hold the Club first charges. If only the renewal method is unresolved, preserve completed first-charge evidence and hold the linked renewals. If token namespace or account authority is unresolved, hold provider submissions before entering test card data. |
| 1. Isolated normal runtime preflight | On the pinned sandbox candidate in a fresh local checkout, first verify `git rev-parse HEAD` reports `64b8469c2f391df655ee9d42e8823285848932fd`. The Round 15 candidate carries the isolated normal caller onto the GitHub-established Store successor, requires distinct first and subscription references, and includes the protected read-only preflight. Then run locked `npm ci --ignore-scripts --no-audit --no-fund` with a writable cache and `node scripts/build-store-preview.cjs`. Start Netlify Dev offline on the isolated Linux machine using the previously exercised CLI 27.20.1 recipe `netlify dev --offline --internal-disable-edge-functions --port 48893`; use `http://127.0.0.1:48893/store-preview/`. Confirm the isolated machine or container restricts inbound access to the engineering operator. The tested CLI listens on a wildcard interface, so loopback URL use alone does not isolate the listener. Keep public tunnels and forwarded listeners disabled. In that process use the injected `NETLIFY_DEV` and set the engineer-only `DC_NMI_SANDBOX_ENABLED=true` switch. Verify `GET /api/store-preview` against that same loopback origin with `node scripts/store-sandbox-preflight.mjs <full tested SHA> sandbox`. | Quote `Loaded function store-preview`, HTTP 200, `payment.mode=sandbox`, `payment.live=false`, only designated public tokenization field present, correct runtime SHA, and isolated sandbox ledger selection `.netlify/store-sandbox-orders` on the local filesystem. Do not print the GET body. Use a fresh browser context and confirm it mounts authorized test hosted fields in a complete review after the A compatibility approval. A synthetic mode, unexpected origin, absent field, or non-isolated context stops provider submissions. If passed, run books. |
| 2. Book One one-time Sales | Use two one-item normal browser checkouts: `BOOK1-PB` with standard shipping and `BOOK1-HC` with priority, each with a fresh checkout ID. Enter the approved sandbox test scenario only through the hosted fields. The normal POST must invoke the default Store Function, account gateway and `/payments/sale`. | For each, quote HTTP 201, `sandbox_confirmed`, exact test amount 2298 or 3498 cents and respective shipping 799 or 1499 cents, browser receipt, zero actual charge and disabled fulfillment. Match `order.id`, `order.payment.reference` and the provider's sandbox Sale `id`, amount, outcome and time. If the first token redemption cannot be confirmed, stop succeeding provider cases and record the exact owner/dependency. Then run independently quoted merchandise. |
| 3. Gift Box and shirts | Check DAVID-approved separate merchandise quotes in the isolated runtime. Use one-unit carts for `GIFT-BOX`, `SHIRT-KIDS` and `SHIRT-ADULT` on the same Store route and approved hosted Sale scenario. The three server merchandise amounts are 6999, 1999 and 2500 cents, each plus its own approved quote. | For each eligible case, quote complete quote, server total, HTTP 201, `sandbox_confirmed`, receipt, zero actual charge and disabled fulfillment, and reconcile provider reference/amount/status as for books. For a missing quote, record `422 sandbox_shipping_unset` or the matching browser quote hold, the exact missing field and DAVID as owner. Use the book rate only for books. Then run Club independently. |
| 4. Club first charges | For `CLUB-CHILD`, `CLUB-FAMILY` and `CLUB-MINISTRY`, submit three fresh one-tier checkouts through normal Store hosted fields and the same Function. Verify the authorized card up-front Sale uses `/subscriptions`. | Each passing case shows HTTP 201, `sandbox_confirmed`, first charge and monthly cents 999, 1999 or 4900, paired but distinct first transaction `transaction_id` and subscription `id`, expected next date, receipt, zero actual charge and no Club access/fulfillment. Match the first transaction to `order.payment.reference` and subscription to `order.subscription.id`. If the transaction and subscription references are equal or the response lacks either, retain the same checkout ID in the unknown outcome state and reconcile through the approved lookup. Record exact missing-contract or response stops by tier, then run linked renewal for established first charges. |
| 5. Linked renewal | Use Sitting C's exact method with its authorized actor on each established subscription. Retrieve the independent renewal from the approved lookup/report. Reconcile it using the exact provider field mapping with the initial transaction, subscription, original local order tag, amount, status and time. | Quote the distinct provider test renewal outcome, verified same subscription and original order, amount/time check and access held. If only schedule setup exists or a first charge is unproven, name that exact hold, owner and tier. A method that cannot produce independent evidence stays MERCHANT SIDE-owned. Then run safety. |
| 6a. Tampered price | On the already configured local route, send two fresh same-origin POST requests with a valid one-item cart structure, one with an extra client-supplied total-price field and one with a cart-line price field. Both use the normal route without card or token data. | Quote HTTP 400 and `Send a preview request ID and a nonempty cart.` for the total-price field. Quote HTTP 400 and `Choose a valid item and quantity for each cart line.` for the cart-line price field. Verify zero provider dispatches and zero new checkout records for both. Then run decline/failure. |
| 6b. Decline and ambiguous failure | Using two independent approved provider scenarios and fresh checkout IDs, submit the agreed one-tier Club card cases through the hosted fields. Check the browser result and authoritative sandbox lookup for the same attempts using the approved checkout-reference correlation and authorized actor. For uncertain failure retain the original checkout ID and use only the approved lookup or same-checkout replay. If a tab closes or a new browser session starts, identify the prior attempt in the isolated ledger and approved provider lookup before opening a fresh checkout; the retained review state applies to the original browser session. | Quote decline HTTP 402 `test_payment_declined` and uncertain outcome HTTP 409 `test_payment_unknown` if observed, corresponding buyer messages, no approved local order, no Club access or receipt, and the observed provider transaction/subscription count. If the provider outcome is itself uncertain, preserve the held state and the provider-side reconciliation remainder. Then run duplicate. |
| 6c. Duplicate submission | Use the same authorized one-tier sandbox checkout, request ID, cart and selection for two concurrent normal route submissions and an identical replay. Keep the token transient within the isolated harness. Do not generate a new ID for replay. | Quote the first HTTP 201, overlap HTTP 409 `test_payment_pending` or HTTP 200 for an already-saved result, then HTTP 200 replay with the same order and subscription. Verify exactly one provider dispatch, test transaction, order and subscription using case/ledger/provider amounts and references. Then reconcile. |
| 7. Post-credential verification | ENGINEER compares storefront, Function, isolated ledger and authenticated provider outcomes for every expected case. Remove the secret injection by terminating the isolated process when done. Publish a sanitized report with tested SHA, per-case expected/observed results, mode, source evidence and exact held owner/action. | Quote actual sandbox counts, each safety result, renewal linkage by tier, no production/fulfillment/access change and outstanding dependencies. Declare provider test-mode proof complete only when every required real case has the expected evidence. The live-only sequence below gives the separate release dependencies. |

## Merchandise decisions outside the payment pack

- **DAVID** supplies the unset production `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` or authorizes a separate isolated Gift Box quote for the sandbox case. The affected sandbox case stays at its shipping gate until the appropriate quote is approved. The Store's book shipping configuration is $7.99 standard per book and $14.99 priority for one book. [Shipping source][shipping]
- **DAVID** owns the independent shirt sandbox quote inputs `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` and the white T-shirt sample approval. The quotes remain **NOT LANDED**. The sample is a separate merchandise decision. [Round 13 David list][r13-close]

## Live-only sequence

1. **MERCHANT SIDE** sets up the Dustin Courageous LLC production merchant account and VAR under Eagle Vision Payments. **NOT LANDED.** The app exposes no VAR field. The authorized sandbox proof has its own account and inputs above.
2. **ENGINEER** supplies the guarded production caller and checkout entry, durable order and paid-state recovery, provider reconciliation, paid physical fulfillment, and Club entitlement and renewal-event integration. ENGINEER prepares the approved production Functions secret route.
3. **DAVID** enters matched `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY`, and `DC_NMI_PUBLIC_TOKENIZATION_KEY` himself through that approved production Functions mechanism after account and runtime readiness. **NOT LANDED.** ENGINEER verifies guarded configuration and operational safeguards.
4. **DAVID · LAST.** Give explicit `DC_NMI_LIVE` authorization after complete authorized test-mode proof, merchant setup and VAR, production credential entry and engineer verification. **HELD.** [Live helper][live]

[foundation]: ./2026-11-30-round15-foundation.md
[r14-pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/e534465c15d7e221ae0a143bcee0736eb2689f2b/docs/launch/2026-11-30-round14-activation-input-pack.md
[r13-pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/d73544a09ada2266cdf6fc8f3c16a89e7091b178/docs/launch/2026-11-30-round13-activation-input-pack.md
[r13-close]: https://github.com/eaglevisiondigital/dustincourageous/blob/0f8636a6cbc53b43e8be18cf4276749e02d17f77/docs/audits/round13-r13-6/README.md#complete-david-list
[r14-rehearsal]: https://github.com/eaglevisiondigital/dustincourageous/blob/r14-5/docs/launch/2026-11-30-round14-nmi-rehearsal.md
[candidate]: https://github.com/eaglevisiondigital/dustincourageous/commit/64b8469c2f391df655ee9d42e8823285848932fd
[shipping]: https://github.com/eaglevisiondigital/dustincourageous/blob/64b8469c2f391df655ee9d42e8823285848932fd/scripts/store-functions/store-preview/shipping.mjs
[live]: https://github.com/eaglevisiondigital/dustincourageous/blob/64b8469c2f391df655ee9d42e8823285848932fd/scripts/store-functions/store-preview/nmi.mjs#L121-L146
````

## R15-1 Mode B closing report and code walk

`git show cc1c64125e08b711938d12836374d484c32f1eb9:docs/launch/2026-11-30-round15-nmi-activation.md`

[Committed source](https://github.com/eaglevisiondigital/dustincourageous/blob/cc1c64125e08b711938d12836374d484c32f1eb9/docs/launch/2026-11-30-round15-nmi-activation.md)

````text
MODE B (no input has landed: the full rehearsal, and everything engineer-side that does not need an input is built and proven so the ONLY things standing between the pack landing and a proven test-mode activation are the inputs themselves).

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · worktree `/workspace/work/r15-1`.

# R15-1 activation close

**The site cannot take a payment.** The three payment inputs are **NOT LANDED**. The independent merchandise quotes are unset. Zero calls reached NMI, zero funds were charged, and the rehearsal produced no fulfillment or Club access. The [foundation][foundation] records A/B/C and the historical evidence source. The [David package][pack] carries all 20 input-pack rows with owners, presence, secure destinations and a one-pass script.

## Exact executed revision

The Store PR #3 opening commit is `3b3504de19719d7b0938a49e8c86ee7dc2a5529c`. The working isolated activation successor is `64b8469c2f391df655ee9d42e8823285848932fd`, on `r15-1`. `git merge-base --is-ancestor 3b3504d 64b8469` exited 0. For the authorized run once the pack lands:

```sh
git fetch origin refs/heads/r15-1
git switch --detach 64b8469c2f391df655ee9d42e8823285848932fd
npm ci --ignore-scripts --no-audit --no-fund --cache /path/to/writable/isolated/npm-cache
node scripts/build-store-preview.cjs
```

Follow the offline Netlify Dev and secure-injection steps in the [David package][pack] from that checkout. The 11 inherited runtime differences from PR #3 wire the dev-only caller, component and isolated ledger into the current Store base, while preserving the draft's synthetic path. The additional [read-only preflight][preflight-code] and the [atomic sandbox ledger][disk-ledger] are local test tooling. The draft PR #3 line lacks the dev-only sandbox gate and wiring, account transport invocation, hosted field path, isolated test ledger selection and preflight. GitHub later returned PR #3 successor `e880e9da5fc385eea378bc6c108d10d1fad89d20`. The payment-only diff against the opening PR returned exit 0 with no output. Its presentation changes include the preview Books stylesheet and book-shipping copy from the existing configuration. The isolated payment rehearsal uses the pinned candidate’s normal cart, checkout and Function. [Exact file and source read-back][runtime]

The inherited R14 runtime is present via `f9ea3ce` and `8a51892`. A file-level comparison to the previously executed R14 runtime `5b4eea0` reports the recurring response safeguard, local ledger and its tests, browser hold and read-only preflight under the runtime paths. During the carry, Git reported a `CONFLICT (modify/delete)` on the old rehearsal script because PR #3 did not contain it. **DIAGNOSED-AND-FIXED** by retaining the final R14 script in this handoff’s evidence directory. The unchanged deliberate presentation separation is visible in the named file comparison. [Runtime changes][runtime]

## Exact rehearsal output and comparison

Locked `npm ci --ignore-scripts --cache /workspace/work/r15-1-npm-cache --no-audit --no-fund` returned `added 52 packages in 2s`. The isolated Store build exited 0. `npm test` returned `tests 31`, `pass 31`, `fail 0`, `skipped 0`. The browser process used `STORE_REHEARSAL_PLAYWRIGHT=/opt/codex/runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs`, `STORE_REHEARSAL_CHROMIUM=/usr/bin/chromium` and the committed `rehearsal.mjs`. [Build][build] · [Unit output][units] · [Rehearsal command and output][rehearsal]

The default Store Function ran in Node. Chromium exercised normal cart and review controls. The harness replaces the hosted component at its module boundary, intercepts both intended sandbox account transport URLs and maps them to the HTTP fixture on loopback. The fixture supplies transport responses and simulates renewal independently of the storefront. The default Function wrote sandbox claims and outcomes to an actual isolated filesystem ledger; the separate synthetic checkout still used the existing loopback Blob fixture. External browser and server calls were blocked. The per-case ledger and three screenshots below are fixture evidence. [Rehearsal source][harness] · [Fixture ledger][ledger] · [Paperback receipt][book-receipt] · [Club receipt][club-receipt] · [Gift Box hold][gift-hold]

| Case | Output and R14-5 comparison | Real test-mode gate |
| --- | --- | --- |
| Paperback `BOOK1-PB` | **REHEARSED.** `POST=201; adapter=/payments/sale auth+token only; server cents=2298; shipping cents=799; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch`. Matches R14-5. | **PACK-GATED A/B**, merchant account authority and compatibility, approvals, outcome and lookup. |
| Hardcover `BOOK1-HC` | **REHEARSED.** `POST=201; adapter=/payments/sale auth+token only; server cents=3498; shipping cents=1499; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch`. Matches R14-5. | **PACK-GATED A/B**. |
| `GIFT-BOX` | **REHEARSED.** `cart=1; review=visible; sandbox quote hold; default caller POST=422 sandbox_shipping_unset; token widget=absent; adapter=0; records=0; receipt=absent`. Separate synthetic checkout returned `POST=201; record=synthetic_confirmed; merchandise cents=6999; shipping=unset; quote incomplete; charge=0; fulfillment=disabled`. Matches R14-5. | **PACK-GATED A/B**, plus DAVID’s separate isolated Gift Box quote. |
| `SHIRT-KIDS` | **REHEARSED.** `POST=422 sandbox_shipping_unset; token widget=absent; adapter=0; records=0; receipt=absent`. Separate synthetic receipt returned `POST=201; merchandise cents=1999; shipping=unset; quote incomplete; charge=0; fulfillment=disabled`. Matches R14-5. | **PACK-GATED A/B**, plus DAVID’s separate shirt quote. |
| `SHIRT-ADULT` | **REHEARSED.** `POST=422 sandbox_shipping_unset; token widget=absent; adapter=0; records=0; receipt=absent`. Separate synthetic receipt returned `POST=201; merchandise cents=2500; shipping=unset; quote incomplete; charge=0; fulfillment=disabled`. Matches R14-5. | **PACK-GATED A/B**, plus DAVID’s separate shirt quote. |
| Club child, family, ministry | **REHEARSED** all first charges. The three rows show `POST=201; adapter=/subscriptions auth+token only`, monthly totals `999`, `1999`, `4900` cents, zero actual charge, receipt, disabled fulfillment and identical-record replay. Matches R14-5. | **PACK-GATED A/B/C** for the three first charges. |
| Linked Club renewals | **REHEARSED** on all three original records. `loopback HTTP renewal pre-due=none, due=approved; linked order/subscription/first transaction; distinct renewal transaction; replay same renewal; Club access disabled`. Matches R14-5. | **PACK-GATED C** and dependent on the first authorized charge. The provider must independently produce or expose the renewal, which the fixture cannot establish. |
| Customer price tampering | **REHEARSED.** `total=400 "Send a preview request ID and a nonempty cart."; line=400 "Choose a valid item and quantity for each cart line."; adapter added=0; records added=0`. Expected outcomes match R14-5. The harness now uses separate checkout IDs, both cardless and tokenless, matching the pack's case instructions. | **PACK-GATED B** for the authorized run and dependent on sandbox preflight. |
| Decline and uncertain outcome | **REHEARSED.** `402 test_payment_declined` and `409 test_payment_unknown`. No confirmed order, subscription/access or receipt. Same-ID replay makes one dispatch. The mixed cart preserves checkout and shipping selection on reload. Matches R14-5. | **PACK-GATED A/B** for provider-backed outcomes and merchant reconciliation. |
| Duplicate | **REHEARSED.** `201 confirmed + 409 processing; replay 200 same order/subscription; one adapter dispatch, one order, one subscription`. Matches the R14-5 user-visible outcomes. The disk ledger now guarantees a single claim with the same request ID. Stock CLI Blob concurrency was independently diagnosed. | **PACK-GATED A/B** to reconcile one authorized provider transaction. |
| Equal first-charge and subscription references | **DIAGNOSED-AND-FIXED.** Direct fixture returned `Recurring same-reference response: expected=unknown observed=approved` on `8a51892`. The prior adapter validated each string and accepted equality. `828e956` requires distinct references. Direct rerun returned `expected=unknown observed=unknown`; default caller returned `HTTP 409 test_payment_unknown; no confirmation or access; same ID replay one dispatch`. This adversarial response-contract coverage is additional to R14-5. | **PACK-GATED C** for actual authorized first-Sale response and distinct-link retrieval. |

### Checkout interruption and stock CLI duplicate diagnosis

- **DIAGNOSED-AND-FIXED — interrupted browser submission.** Running the extended browser harness with the old browser assets at `381b9cf` reproduced `AssertionError [ERR_ASSERTION]: An interrupted checkout must reload directly into held review.` and `false !== true`. The former code saved the request ID before dispatch and saved the review hold only after an uncertain network result. `64b8469` durably saves the held review in session storage before dispatch, fails before POST when browser storage cannot hold that ID, and releases the hold on a definite decline or confirmed result. The rerun reloaded while the provider fixture was pending, displayed the original ID, locked edit/add/shipping/token controls, and returned the same confirmed order with HTTP 200 on replay and one dispatch. The stored review applies within the same browser session. If the tab closes or a new session begins, ENGINEER must reconcile the prior ledger and authorized provider record before opening a new request.
- **DIAGNOSED-AND-FIXED — stock Netlify Dev Blob conditional claim.** An independent reproduction invoked the installed CLI’s Blob implementation with an in-memory filesystem. Two concurrent first claims both returned HTTP 200 with ETags and sequential retry returned HTTP 412. Its conditional path checked absence, then wrote and renamed later. Earlier rehearsals supplied an atomic in-memory gate and did not expose this CLI behavior. `83cefe7` routes configured local sandbox requests to a private filesystem ledger. It fully writes and syncs a temporary file before an exclusive atomic link creates the durable claim, then publishes a separate result bound to the claimant. Readers can check pending or confirmed status across a restart. The targeted suite exercised eight simultaneous attempts for one order, one dispatch, one confirmation and a restart path with HTTP 409 and zero dispatches. The default-Function browser fixture re-proved concurrent POST and repeat on the disk ledger. An independent stock Netlify CLI check loaded the Function, returned a fixture-configured catalog HTTP 200 `sandbox live=false` and tokenless checkout HTTP 200 `payment_gated` with zero ledger writes and zero provider calls. A second disposable stock CLI run redirected only the adapter origin to a loopback fixture and returned `concurrent same-ID POST statuses=[201,409]; replay=200 same order and subscription; fixture dispatches=1; disk claims=1; disk results=1; Club access/fulfillment disabled; actual NMI calls=0`. [Stock CLI reproduction and command output][stock-cli]
- **DIAGNOSED-AND-FIXED — rehearsal-only setup.** The first new interruption fixture logged `19.99 !== 49.97` because the fixture had assumed the recurring amount equaled the initial total. The mixed book and Club case has distinct amounts. The fixture now verifies both. During the switch to disk storage, a transitional harness still read the old Blob map and returned `TypeError: Cannot read properties of undefined (reading 'value')`. The final harness reads the temporary disk ledger. Both fixture corrections are in `64b8469`.

Final output: `LOOPBACK REHEARSAL PASS: 5 account-path variants; 3 sandbox shipping holds with separate synthetic receipts; 3 linked fixture renewals; decline/failure/duplicate covered; actual NMI calls=0`.

## Runtime and endpoint walk

Source anchors and actual command output are in the [runtime read-back][runtime]. Real runtime transport below means the default checkout-to-account adapter code used by the isolated Store. The account-backed run itself remains gated by authorized inputs.

| Block | What executes and what remains |
| --- | --- |
| `netlify.toml:27–36`, `server index.mjs:82–102` | Preview/development configure `scripts/store-functions`; default caller reads trusted Netlify deployment context with the `NETLIFY_DEV` local fallback, opens the isolated disk ledger for configured CLI sandbox, `local-store-test-orders` for synthetic CLI dev and `synthetic-store-orders` for Deploy Preview. Both contexts exercised by harness. CLI 27.20.1 loaded the stock Function offline and returned the no-input gate on the pinned revision. |
| `server index.mjs:10–28`, `server nmi.mjs:26–42` | Production and branch contexts return 404 before store access. Deploy Preview remains synthetic. Local loopback dev with `DC_NMI_SANDBOX_ENABLED` checks `DC_NMI_SANDBOX_MERCHANT_ID`, `DC_NMI_SANDBOX_PRIVATE_API_KEY` and `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY`; only the public component field can reach the authorized browser. No inputs returned `catalog=200 sandbox_unavailable; checkout=503 sandbox_configuration_missing; adapter=0; records=0`. Configured behavior was executed against loopback fixtures. Actual preflight remains PACK-GATED A/B. |
| `server index.mjs:30–73`, `server store.mjs:54–125`, `server shipping.mjs:12–48` | Normal submission validates same origin, size, content and shape, requires provider-token syntax and calculates server prices. It reads `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`, `STORE_SHIPPING_METHOD`, and `STORE_SHIPPING_HANDLING_CENTS`; missing quotes fail before ledger and provider work. The two quoted HTTP 400 cases and three HTTP 422 merchandise gates executed. |
| `scripts/build-store-preview.cjs:23–29`, `browser store.mjs:210–249,283–356`, `browser nmi-hosted-fields.mjs:3–42` | The browser renders the test-only component after the local gate and completed quote, reads the public field, submits only its returned token with existing cart inputs and retains original checkout correlation during an uncertain result. The fixture exercised all branches. Static SDK scan returned `secure.nmi.com/token/inline.php`, `secure.nmi.com/token/api/create`, and `secure.nmi.com/token/api/lookup`. Merchant compatibility of those hosted paths with test-only token redemption on the fixed REST origin is PACK-GATED A. ENGINEER owns integration if the authorized service requires a different sandbox widget. |
| `server synthetic-payment.mjs:47–72`, `server nmi.mjs:44–91` | The ledger claims a single checkout ID, derives positive numeric dollars from catalog cents, correlates order ID, and chooses `/payments/sale` or `/subscriptions` with first Sale and the monthly plan. Both executed through the default caller, shared transport and loopback HTTP. Actual account first Sale semantics remain PACK-GATED A/C. |
| `server nmi.mjs:4–6,26–41,152–178` | The default sandbox gateway constructs fixed `https://sandbox.nmi.com/api/v5` URLs. It reads the private test field server-side, sends JSON with a timeout and refuses redirects. The harness asserted path, authorization and token-only request at the local boundary before substituting the HTTP fixture. Actual endpoint processing is PACK-GATED A/B. |
| `server nmi.mjs:93–109,152–178`, `server synthetic-payment.mjs:56–97`, `browser store.mjs:302–351` | Response mapping safely rejects missing, malformed and now equal recurring references. A held attempt maintains the original checkout key. The local sandbox ledger publishes one durable claim and one conditional result under its existing ID, with paid-book and Club fulfillment disabled. Rerun quoted above. Interrupted paid-state reconciliation requires B's authorized provider lookup and C's mapping when recurring. |
| `server nmi.mjs:15–24,125–150` and `server index.mjs:12–17,82–102` | Live-only helper reads `DC_NMI_LIVE`, `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY`, `DC_NMI_PUBLIC_TOKENIZATION_KEY` and the same shipping fields. It rejects test references and uses `https://secure.nmi.com/api/v5` under its production context. Unit assertions exercised a stub only. `git grep -n createLiveNmiGateway 64b8469 -- scripts ':!*.test.mjs'` returned only the definition at `nmi.mjs:125`. No production runtime caller is wired. |

Netlify CLI installation initially stopped with `ENOENT: no such file or directory, mkdir '/home/agent/.config/netlify'`. **DIAGNOSED-AND-FIXED** by setting task-local XDG config/cache and npm cache. The version check returned `netlify-cli/27.20.1 linux-x64 node-v24.22.3`. Offline preflight returned `Loaded function store-preview`, then `HTTP 200 ... payment.mode=sandbox_unavailable; payment.live=false; public component field=ABSENT; no POST or provider calls`. The same executable in required sandbox mode correctly exited 1 on the actual unconfigured runner. The fixture-only positive preflight logged presence without the marker and checked two exact GET requests. The CLI listens on a wildcard network interface in this version. The secure runbook now requires operator-only inbound access for the isolated environment, with no forwarded listeners. [Preflight execution, setup and teardown][offline]

## Engineer build-out and remaining ordered steps

The pinned test-only caller, account configuration scaffolding, local shipping gates, recognizable failure states, isolated order/subscription handling, read-only preflight and ordered runbook are delivered and executed as above. There is no remaining engineer build-out before starting an eligible authorized sandbox case when its inputs land. No pack supplement fields were discovered. Certain positive paths require external inputs, and the production integration is a live-only remainder.

| Order | Close and owner |
| --- | --- |
| 0. One secure session | **PACK-GATED A/B/C**. MERCHANT SIDE supplies authorized account/compatibility, supported methods/lookup and first-Sale/renewal contracts. DAVID enters three A fields, records case approvals and arranges any required C access. ENGINEER verifies presence and actor before separately eligible execution. |
| 1. Isolated normal runtime preflight | **CODE-VERIFIED and REHEARSED**. Actual missing-input CLI gate and fixture-only positive test executed. **PACK-GATED A/B** for authorized mode with genuine account configuration, lookup and approved hosted issuance. |
| 2. Book sales | **REHEARSED, PACK-GATED A/B**. ENGINEER executes two real authorized cases and reconciles cart, approved token, provider result, order and confirmation once eligible. |
| 3. Gift Box and shirt sales | **REHEARSED** to the exact quote holds and separate synthetic receipts. **PACK-GATED A/B** for real outcomes and **DAVID** for three affected test cases' separate merchandise quote configuration. |
| 4. Club first charges | **REHEARSED, PACK-GATED A/B/C**. ENGINEER verifies the actual distinct references, next date, message and disabled access once merchant first-Sale contract and approved method are available. |
| 5. Linked renewals | **REHEARSED, PACK-GATED C** plus original first charges. MERCHANT SIDE identifies independent renewal operation and lookup plus returned field mappings. ENGINEER reconciles distinct renewals to the same subscriptions and original orders. |
| 6a. Price validation | **REHEARSED**. Authorized script still **PACK-GATED B** and requires eligible preflight. Both separate tokenless cases ran and produced the expected 400s without dispatch or record. |
| 6b. Decline and unknown | **REHEARSED, PACK-GATED A/B**. ENGINEER executes approved mechanisms and reconciles unsuccessful/uncertain provider outcomes with no order confirmed or access. |
| 6c. Duplicate | **REHEARSED, PACK-GATED A/B**. ENGINEER reconciles one provider-backed occurrence across concurrent normal checkout and identical replay. The local sandbox ledger and held browser session now prevent re-dispatch under the original ID. A fresh session after an interruption requires reconciliation before another checkout. |
| 7. Post-credential verification | **CODE-VERIFIED** for presence-only gate tool and local rehearsed evidence shape. **PACK-GATED A/B/C** for actual executed provider, storefront and ledger comparison. ENGINEER records sanitized results and terminates the secure process after execution. |

**DIAGNOSED-AND-OWNED · live-only ENGINEER remainders.** Wire approved production buyer checkout and its guarded caller after the isolated proof and production release design agree. The currently published production site has no functions and the Store default caller deliberately excludes production. Establish the secret destination on the approved production Functions site after the route is chosen and the merchant account/VAR exists. Wire a durable paid-order recovery ledger and authenticated reconciliation with the approved provider lookup, then implement confirmed paid fulfillment against the agreed release and fulfillment rules. Wire Club entitlement changes and verified provider renewal events to the authorized first-Sale/renewal evidence and approved production event contract. Current fixture-only records and disabled fulfillment/Club access establish these paths' test separation. MERCHANT SIDE owns the production Dustin account/VAR. DAVID owns secure production field entry and the live-switch word last. The live sequence stays held.

[foundation]: ./2026-11-30-round15-foundation.md
[pack]: ./2026-11-30-round15-activation-input-pack.md
[build]: ../audits/round15-r15-1/build.txt
[units]: ../audits/round15-r15-1/unit-tests.txt
[rehearsal]: ../audits/round15-r15-1/rehearsal.txt
[harness]: ../audits/round15-r15-1/rehearsal.mjs
[ledger]: ../audits/round15-r15-1/fixture-records.json
[runtime]: ../audits/round15-r15-1/runtime-sources.txt
[stock-cli]: ../audits/round15-r15-1/stock-cli-concurrency.txt
[offline]: ../audits/round15-r15-1/offline-preflight.txt
[preflight-code]: ../../scripts/store-sandbox-preflight.mjs
[disk-ledger]: ../../scripts/store-functions/store-preview/local-sandbox-ledger.mjs
[book-receipt]: ../audits/round15-r15-1/book1-pb-fixture-receipt.png
[club-receipt]: ../audits/round15-r15-1/club-family-fixture-receipt.png
[gift-hold]: ../audits/round15-r15-1/gift-box-shipping-hold.png
````

## R15-2 closing statement, walkthrough and insertion-point quotes

`git show f330a112c68e38b810b7ae26203acc7a464776ad:docs/audits/round15-r15-2/README.md`

[Committed source](https://github.com/eaglevisiondigital/dustincourageous/blob/f330a112c68e38b810b7ae26203acc7a464776ad/docs/audits/round15-r15-2/README.md)

````text
# R15-2 Club and Store verification

Working repository `eaglevisiondigital/dustincourageous`, remote `https://github.com/eaglevisiondigital/dustincourageous.git`.

Production serves the marketing site on `main` at `57b37be469569b909095172de0cd5bc392a755b8`. Netlify's current published deploy `6aa23a457443fc00089deafe` is `ready`, `context: production`, `branch: main`, and `available_functions: []`. The site cannot take a payment. [Production deploy](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe)

## Opening and closing heads

| Line | Opened | GitHub read-back at verification |
| --- | --- | --- |
| Club draft PR #2 | `c06b8f68c7f23d030444ff4aa373dc83b08f8aef` | `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2` |
| Store draft PR #3 | `3b3504de19719d7b0938a49e8c86ee7dc2a5529c` | `e880e9da5fc385eea378bc6c108d10d1fad89d20` |
| Club base | `29301138b40644a9f38973048834c656b497b1a9` | `29301138b40644a9f38973048834c656b497b1a9` |
| Public `main` | `57b37be469569b909095172de0cd5bc392a755b8` | `57b37be469569b909095172de0cd5bc392a755b8` |

R15-1's foundation agreed with the opening GitHub reads. R14-2 closed its engineering walkthrough on the documented exact local fallback, TLC 3 with a shared hero fix, TLC 4 for the exercised surfaces, and the legacy Store policy mirror as already verbatim. The signed-in David acceptance and merge word remained held. The final Club successor carries R15-4's shared Signup and Family Settings tier component and release-update copy. The final Store successor carries the R15-2 book presentation fix and R15-4's release-update copy. Both PRs are open, draft and unmerged. [R15-1 foundation](https://github.com/eaglevisiondigital/dustincourageous/blob/2c768c976fad0f719779d1be856ed2fc7a836ec0/docs/launch/2026-11-30-round15-foundation.md) · [R14-2 closing record](https://github.com/eaglevisiondigital/dustincourageous/blob/80be83846eaf974cae7960f21859523924a42bf0/docs/audits/round14-r14-2/README.md) · [GitHub refs and probes](heads-and-hosted.log)

## Club acceptance package

CLOSED for the engineering package and exercised walkthrough. `git show` read back `docs/audits/round6-r6-2/DAVID_TEST.md` from the final Club head. Its last change was `0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3`, with SHA-256 `ca45430595337d301280be0d871410b6fe1eb5a52cdbf14d18d3a6160fb44e7b`. It identifies the same-SHA hosted route and the exact-checkout fallback, the adult and child route, the eight user-facing surfaces, the tier and policy checks, and the report format. The exact hosted alias probe reached a cloud CONNECT proxy 403, and the exact Vite checkout returned HTTP 200. The local Chromium run used intercepted synthetic Auth and household data. David’s account was outside that fixture. [Full package read-back](package-readback.log) · [Package on final PR](https://github.com/eaglevisiondigital/dustincourageous/blob/ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2/docs/audits/round6-r6-2/DAVID_TEST.md)

| Walk step | Final observed result |
| --- | --- |
| Preview revision and fallback | PASS. GitHub gave the candidate SHA. Local fallback HTTP 200. Hosted Connect proxy 403. |
| Sign in, Sally, lock and unlock | PASS at 1440px and 390px. `synthetic Sign In HTTP 200; Family Hub Walker Family` and `Sally View Adventure; Lock Kid View; synthetic PIN unlock HTTP 200; Family Hub restored`. |
| Adventure Home | PASS. Sally, QA Comet and QA Nova loaded personalized home headings. Each reached top-to-bottom scroll limits on the same shared template. |
| Bible Basecamp | PASS. The complete KJV verse was asserted in Chromium. Memory, Devotionals, Who I Am and Prayer each loaded and scrolled. |
| My Books | PASS. The No-Fear Secret™ showed exactly seven Book Adventure steps. The published-subset fixture exercised the shelf. |
| Activities Center | PASS. Scripture Scramble, Picture Puzzle, Courage Missions and Coloring opened and the app entered the digital coloring studio. |
| Scripture Scramble | PASS. Navy computed text/background/border, one tile placed, hint visible and Read the Verse opened. |
| Picture Puzzle | PASS. Navy computed text/background/border, 40 Champion pieces, two selected pieces swapped, picture reveal visible and wide board scrolling constrained to its workbench. |
| Trophy Room | PASS. Selected-child layout rendered and reached document end at all four widths. |
| Family Hub | PASS. Overview, child detail, Family, Groups, Events, Store and all exercised Settings tabs rendered and reached their bottom. |
| Settings and authenticated order policy | PASS. Three ruled monthly tiers and seller text matched, and Chromium read the verbatim policy in populated cart, canceled return status and Orders & fulfillment. Checkout button was disabled. |

[Login and PIN output](club-login-check.log) · [Browser output](club-final-browser.log) · [Geometry and gameplay interactions](computed-styles.json)

CLOSED for the tier and seller display. Both final lines returned identical `shared/club-membership-tiers.json` SHA-256 `8dabea2fe220203d9d2bc42b9aa1eea6bca44781746a83055c2bf6ab494d0841`. At all widths Chromium observed Child `$9.99 / month`, Family `$19.99 / month`, Ministry or homeschool `$49.00 / month`, “Paid enrollment is not open yet. Offered by Dustin Courageous LLC, DBA Dustin Courageous.” and zero paid enrollment buttons. [Tier source digests](tier-source.log) · [Desktop tier cards](screenshots/desktop-membership-tiers.jpg) · [Phone tier cards](screenshots/phone-390-membership-tiers.jpg)

CLOSED for the build and app checks. With Node `24.22.3`, the locked dependencies were installed using `npm ci --ignore-scripts`. `npm run build`, `npm test` and the exact CI TypeScript Edge Function syntax command ran on the final Club SHA. The local suite recorded the following. [Full local command output](club-final-checks.log) · [Hosted build output](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46481667495/job/142070347869)

```text
ℹ tests 348
ℹ pass 348
ℹ fail 0
ℹ skipped 0
Edge Function syntax exit 0
```

CLOSED for isolated restoration. The final Club candidate ran the pinned Supabase CLI `2.118.0`. The first default public ECR pull returned `Forbidden`. Images were pulled from Supabase's official GHCR mirror, then the disposable platform was started with the recorded options. The generator reported `Generated 121 tables, 25 views, 219 functions`; the bootstrap diff exited zero. The 14 named SQL suites, concurrency, 94 Auth/PostgREST checks, catalog/ACL/schedule recheck and teardown passed independently in hosted CI and locally. The hosted test-merge tree and the final Club tree both resolved to `8c0191d75f7309ee40e39aaeeca2a3dbd0d55283`, and their whole-tree diff exited zero. [Local restore output](club-local-restore.log) · [Hosted excerpts](club-hosted-recovery.log) · [Hosted job](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46481667495/job/142070347139)

```text
PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification
PASS: 94 Auth/PostgREST checks; synthetic data remains only in disposable container for teardown
Catalog, security invariants and paused schedule verification passed
START=0 RESTORE=0 AUTH_POSTGREST=0 VERIFY=0 STOP=0
```

**Club close. PR #2 stands DAVID-TEST-READY at `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2` on the documented exact-checkout route.** The only remaining steps are David’s signed-in desktop and phone test, then his separate merge word. The merge stays HELD until the walkthrough passes and David’s own test pass stands complete.

CLOSED for Netlify production hold. `@netlify/config@25.7.0` was executed for Club automatic selection, explicit app package selection and a scratch root-only fallback, plus `main` independently. Club preview and branch contexts publish `club-app/dist` with valid SPA routing. Club production `ignore: exit 0` and `command: exit 1` executed with `guardExits: [0,1]` for all three selections. Main resolves to `publish: "."` and `node scripts/social-preview.cjs`. The first explicit local resolution used the repository root as its working directory together with `packagePath` and resolved `dist` relative to root. Setting the working directory to the app package and explicitly naming its config verified `club-app/dist`; automatic and root-only controls independently verified the same exact final production guards. [Resolver output](netlify-config.log)

## TLC 3 and TLC 4

**TLC 3 CLOSED, re-verified.** Round 14 applied the shared template fix at `c06b8f68c7f23d030444ff4aa373dc83b08f8aef`. Each final screenshot pair was visually read. The seven surfaces using that art show the complete “NO FEAR HERE!” sign. Activities Center retains its own approved “ADVENTURE AWAITS!” sign, also completely legible. [Original template fix](https://github.com/eaglevisiondigital/dustincourageous/commit/c06b8f68c7f23d030444ff4aa373dc83b08f8aef)

| Hero checked | 1440px | 390px |
| --- | --- | --- |
| Adventure Home, Sally | [Desktop](screenshots/desktop-kid-home.jpg) | [Phone](screenshots/phone-390-kid-home.jpg) |
| Adventure Home, QA Comet | [Desktop](screenshots/desktop-kid-personal-comet.jpg) | [Phone](screenshots/phone-390-kid-personal-comet.jpg) |
| Adventure Home, QA Nova | [Desktop](screenshots/desktop-kid-personal-nova.jpg) | [Phone](screenshots/phone-390-kid-personal-nova.jpg) |
| Bible Basecamp | [Desktop](screenshots/desktop-kid-bible.jpg) | [Phone](screenshots/phone-390-kid-bible.jpg) |
| My Books | [Desktop](screenshots/desktop-kid-books.jpg) | [Phone](screenshots/phone-390-kid-books.jpg) |
| Trophy Room | [Desktop](screenshots/desktop-kid-trophies.jpg) | [Phone](screenshots/phone-390-kid-trophies.jpg) |
| Family Overview | [Desktop](screenshots/desktop-family-overview.jpg) | [Phone](screenshots/phone-390-family-overview.jpg) |
| Activities Center | [Desktop](screenshots/desktop-kid-activities.jpg) | [Phone](screenshots/phone-390-kid-activities.jpg) |

**TLC 4 CLOSED for the exercised Kid View and Family Hub surfaces.** The complete Round 14 exercised set was rerun at 1440, 320, 390 and 430px. The browser reached the measured bottom for all 42 surfaces at each width and reported zero document overflow, uncaught browser errors or console errors at each width. The protected digital reader was outside the exercised entitled-content fixture and David owns his account-specific walkthrough. [Full scroll results](scroll-results.md) · [Scripture Scramble desktop](screenshots/desktop-game-scramble.jpg) · [Scripture Scramble phone](screenshots/phone-390-game-scramble.jpg) · [Puzzle desktop](screenshots/desktop-game-puzzle-40.jpg) · [Puzzle phone](screenshots/phone-390-game-puzzle-40.jpg)

## Returns policy on both final lines

CLOSED. Searched both final candidate trees for variants of “all sales final”, “damaged”, “wrong item”, “replaced or refunded”, and insertion identifiers. The two static Club HTML files were read in source because the Club SPA does not deploy those marketing routes. The Club placements and the Store review and gated receipt were exercised in a browser. Runtime policy and record fields were read back. [Source search](policy-source.log) · [Club browser results](club-final-browser.log) · [Store browser and API results](store-product-check.log) · [Individual persisted fixtures](store-orders)

| Line and insertion | Exact text read from source or rendered | Result |
| --- | --- | --- |
| Club root `shipping-returns.html` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| Club legacy `dustin-courageous-netlify/shipping-returns.html` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| Club shared `shared/returns-policy.json` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| Club populated cart `FamilyStore.tsx` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS 4/4 widths |
| Club canceled checkout return `FamilyStore.tsx` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS 4/4 widths |
| Club Orders & fulfillment `OrderHistoryCard.tsx` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS 4/4 widths |
| Store root `shipping-returns.html#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| **Store legacy mirror** `dustin-courageous-netlify/shipping-returns.html#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS, present since `02c1418` |
| Store source `scripts/store-functions/store-preview/returns-policy.cjs` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| Store rendered `/store-preview/policy.html#returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| Store API `/api/store-preview` `policy.returns` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| Store review `#checkout-policy .store-policy-text` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS desktop and phone |
| Store gated receipt `#receipt-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS desktop and phone |
| Store persisted `returnsPolicy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS 8/8 SKU records |

**Legacy Store mirror CLOSED, re-verified.** `02c141852c5d71665feffe0e977dd1546efb9b42` replaced “Shipping and return details will be published before direct website orders open. Until then, book purchases may be fulfilled through third-party retailers or publishing platforms under their applicable shipping and return policies.” The final Store branch and the mirror's locally served source both carry the exact locked wording quoted in its own row. [Original landing](https://github.com/eaglevisiondigital/dustincourageous/commit/02c141852c5d71665feffe0e977dd1546efb9b42) · [Final browser read-back](store-product-check.log)

## Book product pages and Store checkout

The built Store preview inherited white product cards and story dialogs. `11f015d54e814d08e93522f834295b20b1fead85` corrected the two surfaces through the generated `/books.html` stylesheet. It also adds Book One shipping text sourced from the exact checkout configuration. The published marketing build, existing page layout, approved titles and dates, and configured amounts are preserved. Chromium recorded `linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57))` with `rgb(52, 119, 187)` soft borders on both cards and navy backgrounds in both stories. [Fix commit](https://github.com/eaglevisiondigital/dustincourageous/commit/11f015d54e814d08e93522f834295b20b1fead85) · [Prior white card](https://github.com/eaglevisiondigital/dustincourageous/blob/80be83846eaf974cae7960f21859523924a42bf0/docs/audits/round14-r14-2/screenshots/store-book-1-1440.jpg)

- **Book One CLOSED.** The No-Fear Secret™. September 30, 2026. `$14.99` paperback and `$19.99` hardcover. The card displays “Standard Book One shipping is $7.99 per book. Priority shipping for one book is $14.99.” Story and product card passed the preview navy check at desktop and phone sizes. No prayers appear in the product copy. The story presents fear as something Dustin overcomes through faith and depicts the antagonist defeated. [Desktop](screenshots/store-book-1-1440.jpg) · [Phone](screenshots/store-book-1-390.jpg)
- **Book Two CLOSED for its release-update surface.** Little Kids Can Do BIG Things Miracle™. October 30, 2026. The book card and story are navy at both widths. The card exposes “Get Release Updates”. The catalog has zero Book Two checkout SKUs, and the card displays no price or shipping quote. Its copy describes prayer, listening to God, obedience and action on a big idea. [Desktop](screenshots/store-book-2-1440.jpg) · [Phone](screenshots/store-book-2-390.jpg)

CLOSED for Store final-head checks. The exact local revision `e880e9da5fc385eea378bc6c108d10d1fad89d20` ran `node scripts/social-preview.cjs && node scripts/build-store-preview.cjs` and `npm test`. Chromium then ran `node scripts/store-preview-walkthrough.mjs` against the exact revision marker, the checked-in Store handler, and isolated synthetic records. Each SKU saved at `201` and replayed at `200` with the same order ID, `payment_gated`, `chargeCents: 0`, and `fulfillment: disabled`. The Store button remained disabled. The configured fields show `{"bookStandardPerBookCents":799,"bookPriorityPerBookCents":1499,"giftBoxPerBoxCents":null,"other":null}`. Gift Box shipping is visibly pending and David owns the ruling. The test used no payment dispatch. [Full Store unit output](store-final-checks.log) · [Eight browser IDs and status pairs](store-walkthrough.log) · [Per-order records](store-orders/walkthrough-index.json) · [Phone Gift Box review](screenshots/store-gift-box-review-390.png)

```text
ℹ tests 28
ℹ pass 28
ℹ fail 0
ℹ skipped 0
```

The hosted Store run on the exact SHA also reported 28 passing tests and eight `201`/`200` observations. Netlify metadata read back `{"id":"6b0dbd4aba8d6a3f48b6ba5d","state":"ready","context":"deploy-preview","commit_ref":"e880e9da5fc385eea378bc6c108d10d1fad89d20","review_id":3}`. Direct alias access from the cloud independently returned a CONNECT proxy `403`, so the exact local run also provided direct visual evidence. [Hosted test excerpt](store-hosted.log) · [Hosted job](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46482324659/job/142072656264) · [Exact Netlify preview metadata](https://app.netlify.com/projects/dustincourageous/deploys/6b0dbd4aba8d6a3f48b6ba5d)

Store payment activation remains separately gated under R15-1. `git diff --exit-code 3b3504d e880e9d -- scripts/store-functions scripts/store-preview/store.mjs scripts/store-preview/nmi-hosted-fields.mjs netlify.toml` returned zero with no output. The Store draft retains its opening checkout/payment runtime. The PR #3 successor extends the existing draft, and its production context still publishes the marketing root. No merges or production deployments were conducted in this handoff.
````

## R15-2 full-scroll result

`git show f330a112c68e38b810b7ae26203acc7a464776ad:docs/audits/round15-r15-2/scroll-results.md`

[Committed source](https://github.com/eaglevisiondigital/dustincourageous/blob/f330a112c68e38b810b7ae26203acc7a464776ad/docs/audits/round15-r15-2/scroll-results.md)

````text
# Club full-scroll recheck

Chromium exercised isolated family data on exact PR #2 `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2`. The exact commit is logged in [the browser output](club-final-browser.log). The fixture uses the local QA application and intercepted synthetic data. The protected digital reader requires published entitled content and was outside the earlier exercised Book One shelf sample. David owns acceptance in the actual QA account.

Each value records the bottom scroll offset in pixels after starting at offset zero and moving through viewport-height increments. The harness asserted each bottom equals the browser limit and each document width equals its viewport. The intentionally horizontally scrolling puzzle remains inside its workbench. [Computed geometry and game interaction output](computed-styles.json)

| Exercised surface | 1440px | 320px | 390px | 430px | Result |
| --- | ---: | ---: | ---: | ---: | --- |
| Family overview | 2860 | 6295 | 5751 | 5447 | PASS |
| Family progress grid | 2860 | 6295 | 5751 | 5447 | PASS |
| Child detail progress | 2860 | 6295 | 5751 | 5447 | PASS |
| Child detail rewards | 2860 | 6295 | 5751 | 5447 | PASS |
| Child detail notifications | 2860 | 6295 | 5751 | 5447 | PASS |
| Child detail reading | 2860 | 6295 | 5751 | 5447 | PASS |
| Membership access | 2737 | 4946 | 4300 | 4108 | PASS |
| Membership privacy | 2737 | 4946 | 4300 | 4108 | PASS |
| Membership referral support | 2737 | 4946 | 4300 | 4108 | PASS |
| Membership settings | 2737 | 4946 | 4300 | 4108 | PASS |
| Membership order history | 2737 | 4946 | 4300 | 4108 | PASS |
| Membership plan | 2737 | 4946 | 4300 | 4108 | PASS |
| Settings notifications | 2322 | 4345 | 3844 | 3692 | PASS |
| Settings household | 2561 | 4704 | 4195 | 4029 | PASS |
| Settings pin | 1995 | 3696 | 3275 | 3135 | PASS |
| Family activities | 867 | 2171 | 1724 | 1655 | PASS |
| Family faith | 867 | 2171 | 1724 | 1655 | PASS |
| Family groups | 4 | 185 | 107 | 107 | PASS |
| Family events | 4 | 88 | 37 | 37 | PASS |
| Family store | 86 | 872 | 780 | 805 | PASS |
| Family store catalog | 86 | 872 | 780 | 805 | PASS |
| Family store cart | 86 | 872 | 780 | 805 | PASS |
| Kid home | 819 | 2384 | 2270 | 2147 | PASS |
| Kid personal comet | 819 | 2424 | 2270 | 2147 | PASS |
| Kid personal nova | 819 | 2384 | 2270 | 2147 | PASS |
| Kid bible | 58 | 963 | 812 | 732 | PASS |
| Bible memory | 0 | 673 | 526 | 526 | PASS |
| Bible devotionals | 0 | 340 | 335 | 335 | PASS |
| Bible identity | 0 | 340 | 335 | 335 | PASS |
| Bible prayer | 0 | 340 | 335 | 335 | PASS |
| Kid books | 799 | 2841 | 2550 | 2351 | PASS |
| Kid book steps | 799 | 2841 | 2550 | 2351 | PASS |
| Kid trophies | 773 | 2005 | 1868 | 1739 | PASS |
| Kid activities | 1226 | 3823 | 3489 | 3410 | PASS |
| Game scramble | 1226 | 3823 | 3521 | 3460 | PASS |
| Game puzzle | 1532 | 3534 | 3455 | 3452 | PASS |
| Game puzzle 40 | 1834 | 3936 | 3837 | 3834 | PASS |
| Activity missions | 1340 | 4399 | 3902 | 3842 | PASS |
| Activity missions shield | 1340 | 4399 | 3902 | 3842 | PASS |
| Activity coloring | 1370 | 4470 | 3805 | 3815 | PASS |
| Activity coloring shield | 1370 | 4470 | 3805 | 3815 | PASS |
| Activity coloring studio | 2544 | 5719 | 4894 | 4903 | PASS |

```text
desktop: 42 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-320: 42 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-390: 42 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-430: 42 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
```
````

## R15-3 checkpoint, Q2, and page reconciliation

`git show 5e5b97b9be7e69abe10f1c9f922bed505a4d9ad0:docs/launch/2026-11-29-round7-book-one-checkpoint.md`

[Committed source](https://github.com/eaglevisiondigital/dustincourageous/blob/5e5b97b9be7e69abe10f1c9f922bed505a4d9ad0/docs/launch/2026-11-29-round7-book-one-checkpoint.md)

````text
# Book One inventory checkpoint and Q2 intake

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `r15-3`. Dates and deadlines use Central time.

## Round 15 checkpoint verification

**STANDING VERIFIED-ARMED** for Thursday, December 3, 2026 at 11:59 p.m. Central. The [canonical intake and checkpoint log](#thursday-december-3-checkpoint) in this file is the record to update. The eight intake fields and four log fields are intact. This round added the read-back and decision record below.

The [Round 15 foundation][r15-foundation] recovered the committed R14-3 verdict: “**STANDING VERIFIED-ARMED** for Thursday, December 3, 2026 at 11:59 p.m. Central.” Its second statement was “**Book One items not found. Physical count blank.**” The original task-final wording from Round 14 task `6b0d6fd7-d4f4-83ea-b8ce-467f9f7be020` is **NOT ESTABLISHED**. The foundation's lookup returned HTTP 403 `Domain forbidden`. The verdict and fields below were read directly from the committed records, including [R14-3 at `75b015e04e3043c81acbf5e473fd52e54ab6b533`][r15-r14-checkpoint] and [R13-3 at `0f4252de1bd44b0fa347da6c6b6028624d1c2731`][r15-r13-checkpoint]. All three versions use `docs/launch/2026-11-29-round7-book-one-checkpoint.md`.

```text
$ git ls-remote origin refs/heads/main refs/pull/2/head refs/pull/3/head refs/heads/build/adventure-club-app refs/heads/r14-3 refs/heads/r13-3/book-one-checkpoint
29301138b40644a9f38973048834c656b497b1a9  refs/heads/build/adventure-club-app
57b37be469569b909095172de0cd5bc392a755b8  refs/heads/main
0f4252de1bd44b0fa347da6c6b6028624d1c2731  refs/heads/r13-3/book-one-checkpoint
75b015e04e3043c81acbf5e473fd52e54ab6b533  refs/heads/r14-3
c06b8f68c7f23d030444ff4aa373dc83b08f8aef  refs/pull/2/head
3b3504de19719d7b0938a49e8c86ee7dc2a5529c  refs/pull/3/head
```

| Canonical field | Round 13 and Round 14 committed entries | Round 15 entry and trigger |
| --- | --- | --- |
| Confirmation source | Blank | Blank pending David's order and shipment evidence and physical receipt confirmation |
| Confirmation date and time received, Central | Blank | Blank pending receipt of evidence |
| Edition or format | Blank | Blank pending match to the supplied evidence |
| Count ordered | Blank | Blank pending order confirmation |
| Count shipped | Blank | Blank pending shipment confirmation |
| Expected or actual delivery date | Blank | Blank pending delivery evidence |
| Count physically confirmed | Blank | Blank by design pending David's confirmed physical count |
| Evidence filing location and reference | Blank | Blank pending filing of supplied evidence |
| Status or flag | Blank | Blank pending confirmation or the deadline outcome |
| Date and time checked, Central | Blank | Blank pending the intake or deadline check |
| Missing evidence or confirmed shortfall | Blank | Blank pending the check |
| Follow-up owner | Blank | Blank in the log pending the outcome. DAVID owns the outstanding evidence and confirmation. ENGINEER owns intake and logging. |

The Python read-back used `git show <commit>:docs/launch/2026-11-29-round7-book-one-checkpoint.md` for both prior versions and read the current file. It asserted each canonical row label and exact empty cell, the three Q2 rows' arrival state, the deadline and both flags, the scope of the hold, the gift-box field and the merchant/VAR slip rule.

```text
$ python /workspace/work/r15-3-evidence/checkpoint.py
PASS R13-3: one canonical intake and log; 8 intake fields and 4 log fields blank; 3 Q2 slots awaiting David
PASS R13-3: Central deadline, two stock flags, fulfillment-only hold, separate gift box hold, merchant/VAR slip rule
PASS R14-3: one canonical intake and log; 8 intake fields and 4 log fields blank; 3 Q2 slots awaiting David
PASS R14-3: Central deadline, two stock flags, fulfillment-only hold, separate gift box hold, merchant/VAR slip rule
PASS R15-3: one canonical intake and log; 8 intake fields and 4 log fields blank; 3 Q2 slots awaiting David
PASS R15-3: Central deadline, two stock flags, fulfillment-only hold, separate gift box hold, merchant/VAR slip rule
$ TZ=America/Chicago date --date='2026-12-03 23:59:00' '+%A, %B %d, %Y %I:%M %p %Z'
Thursday, December 03, 2026 11:59 PM CST
```

### Inventory position and Thursday execution

**Book One items not found. Physical count blank.** Round 14 reported all three Q2 items awaiting David and zero entries. The Round 15 scan returned the engineer bundle as the only intake file. The inline references show Club screens. The Book One ASIN/Amazon URL, KDP Bookshelf screenshots, and 100-copy order and shipment confirmation all await David. Round 15 entered zero Q2 records. An order, dispatch notice or estimated delivery provides evidence for its own field. The physical count requires David's receipt confirmation.

```text
$ rg --files --hidden --no-ignore /workspace/attachments /workspace/library-files /workspace/shared/downloads /workspace/scratch
/workspace/attachments/9cdd38b6-c961-4f9e-a91a-8dd60eeac2c9/engineer-bundle-dustin-round15-20261130.md
```

- **Confirmation arrives.** DAVID provides the order and shipment evidence and the physical receipt count. ENGINEER matches the supplied edition and quantities, files the evidence, and enters confirmation source, date and time received in Central time, edition or format, ordered count, shipped count, expected or actual delivery date, physical count, and evidence filing location and reference. ENGINEER records the outcome. A verified physical count of at least 100 unlocks the on-hand claim and dependent fulfillment promises. Payment activation follows the separate pack and merchant setup, test-mode proof, and David's live-switch word.
- **Confirmation is missing at the deadline.** At 11:59 p.m. Central on Thursday, December 3, ENGINEER records **Book One inventory unconfirmed**, the Central check time, which order, shipment or receipt evidence is missing, and DAVID as follow-up owner. DAVID supplies the 100-copy order and shipment confirmation and the physical receipt count. If a confirmed count is below 100, ENGINEER records **Book One inventory shortfall**, the verified count and the shortage. Both flags hold the on-hand claim and dependent fulfillment promises. Checkout activation follows its separate gates.

### Book One page-count closure

**CLOSED — the submitted print interior is 39 pages.** The committed [source preparation checkpoint][r15-source] identifies “Official submitted print master: `DC_Book1_KDP_Interior_FINAL_39_Pages_v04.pdf`” and states “Source PDF: 39 pages, 621 x 630 points per page, 341,983,012 bytes.” It also states “Final reader order has 40 pages: cover plus source PDF pages 1 through 39, unchanged.” The verification used the authoritative source record's stated count. The underlying PDF remains private as the same record documents.

| Record and location | Quoted count or claim | Disposition |
| --- | --- | --- |
| November 28 master go-live list, as cited in the Round 15 bundle, R15-3(4) | “the go-live list claims Book One's interior at 40 pages” | Superseded for the submitted interior by the committed source record above. **NAMED RECORD GAP — DAVID** holds the original list, which the [Round 3 Q2 record][r15-q2-r3] already reported as unavailable. The cited claim is the wording available to reconcile. |
| [Reader plan, prior proof and final master][r15-reader] | “37 raster pages” and “the 39-page KDP interior submitted for final publication” | The reader plan explicitly states that the final master “supersedes the older 37-page production proof.” Historical proof retained as evidence of the prior file. |
| [Book One activity art source][r15-activity-source] | “KDP interior PDF page 36 (39-page v04 master)” | Corroborates the source edition and count. |
| [Round 2 Q2 intake][r15-q2-r2], [Round 3 Q2 intake][r15-q2-r3], [Round 4 Q2 intake][r15-q2-r4] | “The Round 1 H4 baseline is a 39-page interior verified on DT's side.” “Round 1 H4 recorded DT's verification of the 39-page interior.” “DT verified the interior at 39 pages.” | Corroborate the count and preserve the open print-acceptance check. |
| [Round 5 launch week][r15-q2-r5], [Round 6 launch week][r15-q2-r6], and [Round 7–14 canonical Q2 intake][r15-r14-checkpoint] | “Round 1 H4 records DT's verification of a 39-page interior.” “Round 1 H4 records DT's verification of the 39-page interior.” “Round 1 H4 recorded DT's verification of a 39-page interior.” | Carry the same count and pending KDP evidence across the recorded rounds. |
| [Round 14 checkpoint][r15-r14-checkpoint], [Round 14 inventory][r15-r14-inventory], [Round 14 close][r15-r14-final] | “The digital reader package is 40 images including the separate front cover.” “R14-3 confirmed the final 39-page master supersedes the earlier 37-page proof.” “Its recovered submitted print master is 39 pages.” | Reconcile the older proof and the cover-inclusive reader count. |
| Main, PR #2, and PR #3 product pages and metadata | The numeric page-count scan returned no product-page or catalog declaration for the submitted print interior. | No product copy changed. The canonical checkpoint above records the corrected interior description for future use. |

The file-and-line search used `git grep -IlinE '(3[79]|40)[ -](interior |raster |PDF |print |reader )?(page|image)|pages.{0,15}(3[79]|40)'` across the same 25 named GitHub refs used for the listing scan, then read the source files for scope. It found 47 ref/file matches, representing the paths below. The R14-2 match concerns publishing dates and is excluded from interior-count evidence.

```text
47 page-count ref/file matches
club-app/DIGITAL_BOOK_READER.md
docs/activity-zone/BOOK1_ACTIVITY_ZONE_FIRST_PLAYABLE.md
docs/audits/round14-r14-2/README.md
docs/audits/round14-r14-6/README.md
docs/book1/DIGITAL_EDITION_V04_SOURCE_PREPARATION.md
docs/launch/2026-11-29-q2-intake-and-launch-gates.md
docs/launch/2026-11-29-round4-q2-intake-and-launch-gates.md
docs/launch/2026-11-29-round5-launch-week.md
docs/launch/2026-11-29-round6-launch-week.md
docs/launch/2026-11-29-round7-book-one-checkpoint.md
docs/launch/2026-11-30-round14-launch-gate-inventory.md
$ git log --oneline origin/pr-2 -- docs/book1/DIGITAL_EDITION_V04_SOURCE_PREPARATION.md
2840e83 Document final KDP Book 1 private digital source preparation checkpoint
```

### Amazon and KDP state

The [source preparation checkpoint][r15-source] identifies an official submitted KDP print master. The [reader plan][r15-reader] calls it “submitted for final publication.” The [Round 3 Q2 record][r15-q2-r3] states “**Book One listing verification** — Awaiting Q2” and “The KDP 39-page master print-config flag remains open.” Main's homepage and legacy Books page retain August 31 marketing dates while main's Books page shows September 30. The [PR #3 Store candidate][r15-open-store] shows the September 30 Book One date and October 30 Book Two date. These are marketing dates. KDP acceptance and public orderability remain unestablished.

- **NAMED RECORD GAP — DAVID, listing identity and public URL.** Supply the Book One ASIN or matching Amazon product URL for the intended edition. The Store's `#book-one` link target is empty.
- **NAMED RECORD GAP — DAVID, current KDP publication status and orderability.** Supply edition-specific KDP Bookshelf screenshots that show publication status and listing identity, with the matching public listing for orderability.
- **NAMED RECORD GAP — DAVID, KDP print-configuration acceptance.** Supply the edition-specific KDP Bookshelf setup and acceptance evidence for the submitted print master.

The listing work awaits its evidence. The inventory flag governs stock claims and dependent fulfillment promises. Both are independent of checkout activation. Verification stayed in the workspace and GitHub records.

The URL and identifier scan used `git grep -IlnE` for Amazon and shortened Amazon links, populated ten-character ASIN fields and B0-format ASIN candidates across tracked text, then `rg --files-with-matches` for the same pattern in intake folders. Exit 1 means no matched line. The 25 refs were main, the Club build, both PR heads, the Round 2–11 Q2/checkpoint branches listed below, and all Round 13 and Round 14 handoff branches.

```text
origin/build/adventure-club-app search exit=1
origin/handoff/r2-6-q2-intake-launch-gates search exit=1
origin/main search exit=1
origin/pr-2 search exit=1
origin/pr-3 search exit=1
origin/r13-1/foundation-activation-pack search exit=1
origin/r13-2/club-store search exit=1
origin/r13-3/book-one-checkpoint search exit=1
origin/r13-4/launch-gate-inventory search exit=1
origin/r13-5/activation-rehearsal search exit=1
origin/r13-6/final-verification search exit=1
origin/r14-1 search exit=1
origin/r14-2 search exit=1
origin/r14-3 search exit=1
origin/r14-4 search exit=1
origin/r14-5 search exit=1
origin/r14-6 search exit=1
origin/round3/r3-6-q2-launch-gates search exit=1
origin/round4/r4-6-q2-launch-gates search exit=1
origin/round5/r5-6 search exit=1
origin/round6/r6-6 search exit=1
origin/round7/r7-5 search exit=1
origin/round8/r8-3 search exit=1
origin/round9/r9-3 search exit=1
origin/round10/r10-3 search exit=1
origin/round11/r11-3 search exit=1
workspace intake content search exit=1
$ git grep -n -F "article.dataset.amazonUrl = ''" origin/pr-3 -- scripts/store-preview/store.mjs
origin/pr-3:scripts/store-preview/store.mjs:51:    if (group === 'Book One') article.dataset.amazonUrl = '';
```

### Gift-box hold and merchant timing

DAVID owns `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`, which remains unset. The Gift Box holds at the shipping quote. A mixed cart keeps the applicable book component and the full shipping total stays pending. The [Store adapter][r15-shipping-adapter] throws “Shipping and handling must be configured before payment.” while `shipping.status === 'pending_approval'`.

The focused Node check imported `readShippingConfig` and `quoteShipping` from an unchanged archive of PR #3 at `3b3504de19719d7b0938a49e8c86ee7dc2a5529c`. It passed empty configuration and asserted the component cents, total cents, and quote status per cart.

```text
$ node /workspace/work/r15-3-evidence/shipping.mjs
PASS STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS unset -> giftBoxPerBoxCents=null
PASS gift box only: [[null],null,"pending_approval"]
PASS standard mixed: [[799,null],null,"pending_approval"]
PASS priority mixed: [[1499,null],null,"pending_approval"]
PASS standard one book: [[799],799,"configured"]
PASS standard two books: [[1598],1598,"configured"]
PASS priority one book: [[1499],1499,"configured"]
```

The first isolated Store test run exited with two `ERR_MODULE_NOT_FOUND` errors because the partial archive omitted `scripts/store-preview/nmi-hosted-fields.mjs` and `shared/club-membership-tiers.json`. **DIAGNOSED-AND-FIXED** by adding both committed directories from the same SHA to the test archive. The rerun used local synthetic orders and stub transports.

```text
$ git archive origin/pr-3 scripts/store-preview shared | tar -x -C /workspace/work/r15-3-evidence/store
$ npm --prefix /workspace/work/r15-3-evidence/store --cache /workspace/work/r15-3-evidence/npm-cache test
> node --test scripts/store-functions/store-preview/*.test.mjs
✔ shipping fields follow the book ruling and leave the gift box rate unset (0.354592ms)
✔ shipping quotes distinguish book rates from pending box shipping (1.85348ms)
ℹ tests 28
ℹ pass 28
ℹ fail 0
```

If merchant account and VAR setup slips past Wednesday, December 2, gated Store evidence, draft Club test support, any Q2 intake, and refreshed launch records still proceed this week. Live payment activation carries forward.

[r15-foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/2c768c976fad0f719779d1be856ed2fc7a836ec0/docs/launch/2026-11-30-round15-foundation.md
[r15-r14-checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/75b015e04e3043c81acbf5e473fd52e54ab6b533/docs/launch/2026-11-29-round7-book-one-checkpoint.md
[r15-r13-checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/0f4252de1bd44b0fa347da6c6b6028624d1c2731/docs/launch/2026-11-29-round7-book-one-checkpoint.md
[r15-source]: https://github.com/eaglevisiondigital/dustincourageous/blob/2840e83ab26a2fc80cf62675dc9af32c7cc2f838/docs/book1/DIGITAL_EDITION_V04_SOURCE_PREPARATION.md#L5-L11
[r15-reader]: https://github.com/eaglevisiondigital/dustincourageous/blob/c06b8f68c7f23d030444ff4aa373dc83b08f8aef/club-app/DIGITAL_BOOK_READER.md
[r15-activity-source]: https://github.com/eaglevisiondigital/dustincourageous/blob/c06b8f68c7f23d030444ff4aa373dc83b08f8aef/docs/activity-zone/BOOK1_ACTIVITY_ZONE_FIRST_PLAYABLE.md#L7
[r15-q2-r2]: https://github.com/eaglevisiondigital/dustincourageous/blob/948cf79ce582d8efac39fd20fdf03a8351baa768/docs/launch/2026-11-29-q2-intake-and-launch-gates.md
[r15-q2-r3]: https://github.com/eaglevisiondigital/dustincourageous/blob/ebdcd0c2364c4073ae87ae648d80b3723d8d9965/docs/launch/2026-11-29-q2-intake-and-launch-gates.md
[r15-q2-r4]: https://github.com/eaglevisiondigital/dustincourageous/blob/ab42875820ab618c93f4d6d9fedbb5fdf8e9192a/docs/launch/2026-11-29-round4-q2-intake-and-launch-gates.md
[r15-q2-r5]: https://github.com/eaglevisiondigital/dustincourageous/blob/a4fc5abf58a276bc82299978c35582054fec42d2/docs/launch/2026-11-29-round5-launch-week.md
[r15-q2-r6]: https://github.com/eaglevisiondigital/dustincourageous/blob/df61edb0fe13cfe3258c554e271d11aeb50c61a4/docs/launch/2026-11-29-round6-launch-week.md
[r15-r14-inventory]: https://github.com/eaglevisiondigital/dustincourageous/blob/34f65eaa97c3e7f57784ce55fb983d04447175ed/docs/launch/2026-11-30-round14-launch-gate-inventory.md
[r15-r14-final]: https://github.com/eaglevisiondigital/dustincourageous/blob/9aceddb293eb063c7f739d532a2294f35ac4363c/docs/audits/round14-r14-6/README.md
[r15-open-store]: https://github.com/eaglevisiondigital/dustincourageous/blob/3b3504de19719d7b0938a49e8c86ee7dc2a5529c/books.html#L98-L99
[r15-shipping-adapter]: https://github.com/eaglevisiondigital/dustincourageous/blob/3b3504de19719d7b0938a49e8c86ee7dc2a5529c/scripts/store-functions/store-preview/nmi.mjs#L121-L122
````

## R15-4 completeness verdicts and dispositions

`git show bc0ae01bad3f7b59d27bfc4bac7669c1b62b7080:docs/audits/round15-r15-4/README.md`

[Committed source](https://github.com/eaglevisiondigital/dustincourageous/blob/bc0ae01bad3f7b59d27bfc4bac7669c1b62b7080/docs/audits/round15-r15-4/README.md)

````text
Working repository `/workspace/work/r15-4/checkout`, `eaglevisiondigital/dustincourageous`, remote `https://github.com/eaglevisiondigital/dustincourageous.git`.

# R15-4 Store and Club completeness

**The site cannot take a payment.** Netlify identifies ready production deploy `6aa23a457443fc00089deafe` as current, on marketing `main` at `57b37be469569b909095172de0cd5bc392a755b8`, with `available_functions=[]`. All order evidence is from a local synthetic Store. The Club browser evidence uses an isolated synthetic household and no hosted account. The supplemental Supabase checks were SELECT-only and returned published content and catalog metadata. [Netlify production](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe)

## Candidates and own changes

`git ls-remote origin refs/pull/2/head refs/pull/3/head` initially returned `c06b8f68c7f23d030444ff4aa373dc83b08f8aef` and `3b3504de19719d7b0938a49e8c86ee7dc2a5529c`. Those are the independent audit starting points. The Club browser used exact successor `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2`. GitHub returned `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2` on both `refs/heads/handoff/02-club-merge-readiness` and `refs/pull/2/head` after the draft update. The Store browser used exact successor `e880e9da5fc385eea378bc6c108d10d1fad89d20`, whose parent is the R15-2 product-page candidate `11f015d54e814d08e93522f834295b20b1fead85`. GitHub read-back returned the same SHA on `refs/pull/3/head`. Netlify reported ready deploy-preview `6b0dbd4aba8d6a3f48b6ba5d` at that exact SHA. GitHub `get_pr_info` independently returned `state=open, draft=true, merged=false` for both PRs on those heads. [PR #2](https://github.com/eaglevisiondigital/dustincourageous/pull/2) · [PR #3](https://github.com/eaglevisiondigital/dustincourageous/pull/3)

| Finding | Exact before and after | Disposition |
| --- | --- | --- |
| Family account signup omitted paid tier information | Before, “Create your family account” flowed straight to the adult details form without a tier section. After, “Adventure Club paid membership,” “Child $9.99 / month,” “Family $19.99 / month,” “Ministry or homeschool $49.00 / month,” and “Paid enrollment is not open yet. Offered by Dustin Courageous LLC, DBA Dustin Courageous.” | **DIAGNOSED-AND-FIXED** in `4cac35d3eb9264b803676fae1a6e730c1cb58483`. Family Settings and signup render one `PaidMembershipTiers` component. The `/join` and normal family signup browser routes show all three amounts. Sign-in and invited adult signup exercise their existing behaviors. The paid section has zero enrollment buttons. [Signup proof](signup-browser.log) · [Phone](screenshots/signup-tiers-390.jpg) · [Desktop](screenshots/signup-tiers-1440.jpg) |
| Marketing links to update-only sections implied current purchase | “Pre-Order Now” → “Get Pre-Order Updates”; “Pre-Order Book #1” → “Get Book #1 Updates”; “Shop Books” → “Explore Books.” The destination still reads “Pre-order purchase link coming soon.” | **DIAGNOSED-AND-FIXED** on the draft candidates in `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2` and `e880e9da5fc385eea378bc6c108d10d1fad89d20`. The byte comparison returned `PASS unchanged byte-for-byte outside permitted CTA labels on 25 files` with 25, one and two replacements respectively. During Store application, three conflicts were resolved from the exact Store parent, retaining all content except those labels. Browser verified the actual unchanged destinations on six built routes at 390 and 1440px. [Rendered copy and geometry](store-marketing-browser.log) |
| Published marketing source still contains the old labels | `57b37be:index.html:6` contains “Pre-Order Now”, line 17 “Pre-Order Book #1”, line 37 “Shop Books”. Hosted public GET from this environment returned `curl: (22) The requested URL returned error: 403`. | **DIAGNOSED-AND-OWNED** by ENGINEER for the marketing-main copy to land in a later authorized marketing release. The draft source correction is complete and production stays held. |

`npm ci --ignore-scripts --cache /workspace/work/r15-4/npm-cache`, `npm test`, `npm run build` and the repository CI TypeScript Edge syntax command ran in `club-app` with the locked dependencies. Selected output `added 37 packages in 2s`, `ℹ tests 348`, `ℹ pass 348`, `ℹ fail 0`, `✓ built in 398ms`, and `Edge syntax exit 0`. [Club command output](local-club-checks.log)

## Prices, seller and policies

`git diff ade4bb8 e880e9d -- shared/club-membership-tiers.json` returned empty output. Both `git show <head>:shared/club-membership-tiers.json | sha256sum` commands returned `8dabea2fe220203d9d2bc42b9aa1eea6bca44781746a83055c2bf6ab494d0841`. Each line uses the same committed `shared/club-membership-tiers.json` for the three amounts. PR #2 `PaidMembershipTiers.tsx` imports it for signup and Family Settings. PR #3 `scripts/store-functions/store-preview/store.mjs` imports it for catalog and server-side order pricing. The paid Family Settings section showed the same seller sentence as signup and zero enrollment controls. The Supabase plan read returned `Adventure Club Free / free / 0 / 0` and `Adventure Club Premium / premium / <unset>` without an additional presented paid amount. The marketing Adventure Club waitlist says “Something Big Is Coming...” and “Reserve My Child's Spot.” That updates form omits pricing and a seller offer. The browser verified the real family-account signup and the distinct waitlist route independently. [Signup](signup-browser.log) · [Family Settings](club-browser.log) · [Store](store-browser.json)

| Buyer-facing surface | Exact value in rendered candidate | Result |
| --- | --- | --- |
| Store catalog, checkout footer and persisted merchant | “Dustin Courageous LLC, DBA Dustin Courageous”; structured `legalName=Dustin Courageous LLC` and `tradeName=Dustin Courageous` | PASS |
| Club signup and Family Settings | “Child $9.99 / month”; “Family $19.99 / month”; “Ministry or homeschool $49.00 / month”; “Paid enrollment is not open yet. Offered by Dustin Courageous LLC, DBA Dustin Courageous.” | PASS |
| Store membership and checkout | “Child $9.99 / month”; “Family $19.99 / month”; “Ministry or homeschool $49.00 / month” | PASS |
| Store paperback and hardcover, and built marketing Books | “Paperback $14.99”; “Hardcover $19.99” | PASS on built output |
| Book One product shipping note | “Standard Book One shipping is $7.99 per book. Priority shipping for one book is $14.99.” | PASS at 390/1440px |
| Checkout Book One shipping selector | “Standard book shipping · $7.99 per book”; “Priority book shipping · $14.99 per book” | PASS for standard and one priority book. The priority selector’s broader promise is a defect as detailed below. |
| Preview Gift Box | “No-Fear Gift Box $69.99”; “Plus shipping and handling”; checkout “Gift Box shipping and handling · Pending approval” | PASS for approved price, contents and visibly pending checkout rate. There is no catalog-level pending message before selecting the item. |
| Preview T-shirts | “Kids $19.99”; “Adult $25.00” | PASS |
| Club authenticated Family Store | Current `public.products` read returned zero `active` rows. The placement browser used one isolated fixture product and rendered “Checkout coming soon” disabled. | PASS for present configuration and the actual gated UI state. The synthetic product price has no catalog authority. |

`STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` is the named Gift Box rate. The candidate API returned `{"bookStandardPerBookCents":799,"bookPriorityPerBookCents":1499,"giftBoxPerBoxCents":null,"other":null}`. Both T-shirt sample receipts kept generic shipping pending under `STORE_SHIPPING_METHOD` / `STORE_SHIPPING_HANDLING_CENTS`. The local default fixture assigned no shipping value for that category. Gift Box checkout also kept fulfillment disabled, and no checked product showed a delivery promise. [Rendered Store values](store-browser.json) · [Store order replay](store-synthetic-orders.json)

The same locked text rendered in the Store checkout review, preview receipt, preview policy and primary root policy, and was read directly in the nested legacy HTML. It also rendered in the Club's populated cart, return-status panel and Orders & Fulfillment. `git show 02c1418 --stat --format='%H %s'` returned `02c141852c5d71665feffe0e977dd1546efb9b42 Carry the locked returns policy into the Store mirror [skip netlify]`; the nested file was changed by that commit. The read-back matched the literal including both punctuation marks.

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

The root and legacy placement is `#direct-order-returns-policy` in `shipping-returns.html` and `dustin-courageous-netlify/shipping-returns.html`. Other Store placements derive from `scripts/store-functions/store-preview/returns-policy.cjs` in the build, API `policy.returns`, checkout review, persisted `returnsPolicy` and receipt. The Club source is `shared/returns-policy.json`, read by `FamilyStore.tsx` and `OrderHistoryCard.tsx`. [Store read-back](store-browser.json) · [Club read-back](club-browser.log)

### Price and shipping dispositions

| Remaining surface | Exact difference | Owner and next action |
| --- | --- | --- |
| Store checkout multi-book priority | Selector “Priority book shipping · $14.99 per book”; executed synthetic test `BOOK1-PB × 2 (priority)` expects `2998`. The ruling supplied `$14.99 for one book`. | **DIAGNOSED-AND-OWNED** by ENGINEER for keeping the buyer quote within the approved single-book scope. A multi-book priority price requires a DAVID ruling before presenting one. The book product-page note is already correct. |
| Standalone legacy marketing price | `$12.99` at `dustin-courageous-netlify/index.html:28` and `dustin-courageous-netlify/books.html:6`, as well as raw root `index.html:46` and `books.html:7`. `node scripts/social-preview.cjs` returned `[site-update] Paperback price set to $14.99 across 25 HTML pages.` Built root pages read `$14.99`. `ls store-preview-dist/dustin-courageous-netlify` returned `No such file or directory`, and nested TOML only publishes `.` without a build command. | **DIAGNOSED-AND-OWNED** by ENGINEER for normalizing standalone legacy literals if that tree is distributed. The configured draft build publishes the correctly priced root and omits the nested mirror. |
| Gift Box rate and catalog presentation | Gift Box checkout says “Pending approval”. Its preview card says “Plus shipping and handling”. The standalone gift page says “Final package pricing and ordering will be announced before the fall launch.” | Rate **DIAGNOSED-AND-OWNED** by DAVID. Separate standalone/catalog copy **DIAGNOSED-AND-OWNED** by ENGINEER for displaying the already approved price and pending status before cart selection if those standalone pages are used as priced surfaces. Keep the approved amount and leave the rate unset. |
| Standalone Gear page | “Retail price and ordering link will be added once production is finalized.” The linked preview shows `Kids $19.99` and `Adult $25.00`. | **DIAGNOSED-AND-OWNED** by ENGINEER if standalone Gear is used as a priced sales surface. Surface can draw the established prices from the catalog and keep ordering gated. |

## Shared design and TLC

The common `App.tsx` wrapper returned `data-template=dc-global-v1`. `global-template.css` names navy, royal blue, red and gold, styles the Family shell and points to `adventure-sidebar-path.webp`. `approved-skin.css` provides the child shell and signpost, and `approved-polish.css` supplies approved hero art and the two game surfaces. The 1440px child header rendered “Adventure Home”, “Bible Basecamp”, “My Books”, “Activities”, “Trophy Room”, “KID VIEW LOCKED”, and “Unlock Family Hub”. At 390px the lock-status pill is hidden for space and the unlock control and five tabs remain. The Family header read “Lock Kid View”, “Family Hub”, “Sign Out”. [Computed screens and content](club-browser.log) · [Per-surface dimensions](club-surfaces.log)

| Surface | Disposition and audit coverage |
| --- | --- |
| Kid Adventure Home | **CONFORMS**. Approved artwork, heading and three faith/courage/victory marks belong to the shared kid template. Reviewed the greeting, five tabs, lock control, full sign, the stat/verse regions and Identity banner. |
| Kids personal pages | **CONFORMS**. Sally, QA Comet and QA Nova passed heading personalization on the same shared shell. |
| Bible Basecamp | **CONFORMS**. Shared child hero, panel and nav; audited Power Verse and based the lesson and prayer content checks on current published records. |
| My Books | **CONFORMS**. Shared child layout and seven exercise rows in the fixture. The digital edition stayed gated. |
| Activities Center and Trophy Room | **CONFORMS**. Shared header and art, activity tabs and four core activity areas, Trophy progress and badge areas. |
| Courage Missions, Coloring Headquarters, digital coloring | **CONFORMS**. Activity routes remain in the global kid template and shared dark surface/approved shield styles. Checked each nested panel at 390 and 1440px. |
| Scripture Scramble and Picture Puzzle, TLC 2 | **CONFORMS**. `approved-polish.css` applies shared game selectors. In both widths Chromium reported `linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57)) / rgb(52, 119, 187) / rgb(244, 248, 255)`. Scramble tile, hint and verse reveal worked. Puzzle 40 pieces, swap, reveal and internally scrollable workbench worked. [Desktop Scramble](screenshots/desktop-game-scramble.jpg) · [Phone Scramble](screenshots/phone-390-game-scramble.jpg) · [Desktop Puzzle](screenshots/desktop-game-puzzle.jpg) · [Phone Puzzle](screenshots/phone-390-game-puzzle.jpg) |
| Family Overview, Family, Groups, Events, Store, Membership & Settings | **CONFORMS**. Each audited internal Family destination uses the mirrored parent shell, header and tabs. Profile progress, readings, rewards, notifications, Faith at Home, Store placement, membership, settings and privacy rows all measured within the viewport. [Per-surface measurements](club-surfaces.log) |
| Primary kid and Family heroes, TLC 3 | **CONFORMS** on fresh spot checks. Visual read of both 390px heroes and the 1440px child hero showed the complete text “NO FEAR HERE!” on the same approved artwork. [Kid phone](screenshots/phone-390-adventure-home-hero.jpg) · [Kid desktop](screenshots/desktop-adventure-home-hero.jpg) · [Family phone](screenshots/phone-390-family-overview-hero.jpg) · [Family desktop](screenshots/desktop-family-overview-hero.jpg) |
| Full scroll, TLC 4 | **CONFORMS** on fresh spot checks. At 390px, Family Overview scrolled `start=0,end=5751,limit=5751`, and Adventure Home `start=0,end=2270,limit=2270`. Both were `viewport=390,document=390`. Community subviews and every checked panel retained the shared shell. See R15-2 for the full pass. [Quoted run](club-browser.log) |
| Store Book One and Two detail | **CONFORMS** to the R15-2 Store candidate's applied navy product panels and unchanged Book Two availability framing. R15-4 rendered the build at 390/1440px and read the shipping note reproduced above. The Book Two page retains update messaging and the eight-SKU checkout catalog contains no Book Two checkout SKU. An independent Chromium spot check on `e880e9d` opened both story dialogs, read the exact title and date and confirmed the navy gradient and soft blue borders at both widths. [Book page output](store-book-spot.log) |

`git merge-base --is-ancestor 4e6c73a <head>` returned exit `1` for both `ade4bb8` and `e880e9d`. `git merge-base --is-ancestor 37aa25f <head>` also returned exit `1` for both. The game style selectors and four images above establish game styling on the Club line. The literal read-backs establish the policy on both lines. R15-5 owns the final two-line ancestry replay.

The initial marketing check expected the 390px viewport and document widths to match and printed `actual: [390, 434]`. Comparison with the exact Store parent showed `candidate=390/434; baseline=390/434` on the homepage. Computed `.container.content-grid` had `width=364` and `grid="421.359px"`, placing `.resource-grid` at `right=434.359375`. The separate `.club-copy` box reached x=468 within its clipping `.club-grid`. A temporary one-track style brought the resource box inside the viewport while overall document scroll width still read 434. All other audited marketing routes matched `390/390` and both builds matched `1440/1440`. **DIAGNOSED-AND-OWNED** by ENGINEER to contain the existing marketing grids and retest 390px document geometry and form clipping in a separate marketing change. The unchanged overflow concerns the static marketing homepage. Club shell measurements remained within the viewport. [12 rendered route checks](store-marketing-browser.log) · [Computed grid positions](store-overflow.log)

## Content rules

The dedicated Supabase project read only published prayers through `prayer_prompts`, joined `devotional_days`/`devotional_series`, and `family_faith_guides`. `starts_with(body,'Dear God,')` returned `true` for all five rows. A separate join to `book_prayer_prompts` confirmed that My Books renders the same “Choose Faith Prayer” mapped to The No-Fear Secret™. Exact openings returned by the SELECT are quoted below to the end of complete clauses.

| Surface | Published item | Opening |
| --- | --- | --- |
| Bible Basecamp / Prayer and My Books | Choose Faith Prayer | “Dear God, thank You that You are with me. I choose to trust Your Word instead of fear today.” |
| Bible Basecamp / Devotionals | Choose Faith | “Dear God, thank You that You are with me. I choose to trust You and Your Word instead of fear.” |
| Bible Basecamp / Devotionals | Fear Does Not Come From God | “Dear God, thank You that You have given me power, love, and a sound mind.” |
| Bible Basecamp / Devotionals | The Greater One Is In You | “Dear God, thank You that You are with me and that the Greater One lives in me.” |
| Family Hub / Faith at Home | Choose Faith Together | “Dear God, thank You for giving our family power, love, and a sound mind.” |

Repository search `git grep -n -i -E '\b(occult|witchcraft|sorcery|horror|haunted|possessed|jump scare|scary|nightmare|devil|satan|demon|lucifer|beelzebub)\b' -- club-app/src ':!club-app/src/types/database.ts'` returned no lines. The related `fear|afraid|fright|scared` search returned “When I Am Afraid, I Choose Faith!”, “Faith over fear”, “No Fear Here! Climbing Wall”, the No-Fear Secret cover label and the 2 Timothy 1:7 verse/phrase fragments. The linked public merchandise wording “Not Today, Devil!” is a refusal and depicts no victory or admiration. No approved copy was rewritten.

The published-content SELECT combined eight source groups and returned `[{"published_records":12,"devil_name_hits":0,"occult_horror_hits":0,"fear_context_hits":7}]`. It searched `devil|satan|demon|lucifer|beelzebub`, `occult|witchcraft|sorcery|horror|haunted|possessed|jump scare|scare for fun|scary|nightmare`, and `fear|afraid|fright|scared`. The per-group sentence review found fear used as something to answer with faith in “Choose Faith,” “Fear Does Not Come From God,” “God Gave Me Power, Love, and a Sound Mind,” “Choose Faith Prayer,” “Alpha Demo: Choose Faith,” and “Choose Faith Together.” The seventh match is the challenge step “Say it out loud” with “Say: When I am afraid, I choose faith.” The passages treat fear as something to overcome through faith. [Published record outputs](published-content-readback.json) · [Seven contextual matches](published-fear-context.json)

The exact Bible Basecamp verse rendered in Chromium and matched the published KJV row. The Adventure Home banner browser output rendered “IDENTITY CONNECTION • 1 JOHN 4:4 | Because Jesus is my Savior, God now lives in me! | The Greater One lives in me. Learn it. Say it. Live it. Give it away.” The published 1 John entry read separately from the scripture table, as below. [Browser text](club-browser.log)

> 2 Timothy 1:7 (KJV) — For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind.

> 1 John 4:4 (KJV) — Ye are of God, little children, and have overcome them: because greater is he that is in you, than he that is in the world.

## Functional and checkout honesty

The isolated Club browser re-rendered all three policy placements at both widths. `phone-390 PASS Club checkout disabled` and `desktop PASS Club checkout disabled` accompanied “Checkout coming soon” and the note “The catalog and cart are ready. Live payment stays disabled until the approved hosted checkout provider is connected.” Direct return without a remembered checkout said “We could not verify this checkout in this browser.” The order-history placement is historical activity. Phone and desktop each logged `38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors`. [Browser transcript](club-browser.log) · [Phone cart](screenshots/phone-390-club-cart.jpg) · [Desktop cart](screenshots/desktop-club-cart.jpg)

The Store preview heading read “Preview checkout uses sample orders. Payments are disabled.” The review panel read “Review test order”, “Checkout uses sample contact details and a sample address for physical items.”, “Live payment step is gated.”, and “Save synthetic order.” Receipt read “Payment is disabled” and “Synthetic order <test id> recorded. Actual amount charged $0.00.” The Pay control was disabled. All eight local synthetic creates returned `201`, all eight identical retries returned `200`, and orders carried zero actual charge and disabled fulfillment. Store `npm test` returned `ℹ tests 28`, `ℹ pass 28`, `ℹ fail 0`, and `ℹ skipped 0`. Payment activation evidence comes from R15-1. [Exact browser output](store-browser.json) · [Eight local order records](store-synthetic-orders.json)

The Store and Club root policy language reads “Direct website orders are currently closed. The following policy applies to future direct website orders. Book purchases through third-party retailers or publishing platforms follow their applicable shipping and return policies.” The checked marketing product pages give updates only. The built preview and raw legacy copy search for an inventory or delivery promise returned zero matches. The Book One catalog `data-amazon-url` read empty. The Store preview and Club return states make no fulfillment promise.

`git diff c06b8f6 ade4bb8 -- netlify.toml club-app/netlify.toml` returned empty output. Reading each TOML and executing the already-configured guards printed `netlify.toml: production ignore='exit 0' (exit 0), build='exit 1' (exit 1)` and `club-app/netlify.toml: production ignore='exit 0' (exit 0), build='exit 1' (exit 1)`. `git show 57b37be:netlify.toml` printed `command = "node scripts/social-preview.cjs"` and `publish = "."`. The Netlify project readback returned `{"state":"current","currentDeploy":{"id":"6aa23a457443fc00089deafe","state":"ready"}}`; the deploy readback returned `context=production, branch=main, commit_ref=57b37be469569b909095172de0cd5bc392a755b8, available_functions=[]`. [Production deployment](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe)

The final-head GitHub Actions recovery job for Club passed. Its outputs record “PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification”, “PASS: 94 Auth/PostgREST checks” and “Catalog, security invariants and paused schedule verification passed”. `ade4bb8` is the unchanged runtime tree used by the spot check. [Exact-head recovery job](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46501929245/job/142070347139)

R15-3's committed checkpoint closes **STANDING VERIFIED-ARMED** for Thursday, Dec 3 at 11:59 p.m. Central and records “Book One items not found. Physical count blank.” The verification ran the checkpoint structural check with `PASS R15-3: one canonical intake and log; 8 intake fields and 4 log fields blank; 3 Q2 slots awaiting David`. The approved submitted print master is 39 interior pages. The 40-image reader includes the cover. The fulfillment copy audit kept the stock claim gated. [R15-3 checkpoint at `5e5b97b`](https://github.com/eaglevisiondigital/dustincourageous/blob/5e5b97b9be7e69abe10f1c9f922bed505a4d9ad0/docs/launch/2026-11-29-round7-book-one-checkpoint.md)

R15-2 closed the authenticated placements, returns enumeration, and TLC 3 and 4 on the exact final Club and Store heads. Its full browser run reports 42 exercised surfaces across 1440/320/390/430px, zero document overflow and browser errors on every width, and all three policy placements. It records the preserved Activities Center “ADVENTURE AWAITS!” art and the complete “NO FEAR HERE!” sign on the seven surfaces using the shared story hero. The corresponding final Store and Club reports close their engineering preview and placement checks. The David signed-in walkthrough and separate merge word stay held. [R15-2 final record at `f330a11`](https://github.com/eaglevisiondigital/dustincourageous/blob/f330a112c68e38b810b7ae26203acc7a464776ad/docs/audits/round15-r15-2/README.md)

R15-1’s foundation establishes the opening heads and the activation record states “The three payment inputs are NOT LANDED.” and “Zero calls reached NMI, zero funds were charged, and the rehearsal produced no fulfillment or Club access.” The engineer checkout copy on this handoff's final candidates reports the current blocked state consistently. [R15-1 foundation](https://github.com/eaglevisiondigital/dustincourageous/blob/2c768c976fad0f719779d1be856ed2fc7a836ec0/docs/launch/2026-11-30-round15-foundation.md) · [R15-1 closing record](https://github.com/eaglevisiondigital/dustincourageous/blob/cc1c64125e08b711938d12836374d484c32f1eb9/docs/launch/2026-11-30-round15-nmi-activation.md)

### Verification harness corrections

The audit environment resolved `ERR_MODULE_NOT_FOUND` for Playwright by linking the environment’s installed test runtime into the scratch `node_modules`. This applied only to the isolated audit. The comparison script reported `Please use browser.newContext()` when opening a second page implicitly. Using an explicit Chromium context restored the paired route check. A content assertion initially compared CSS-transformed `IDENTITY CONNECTION • 1 JOHN 4:4` and `GET RELEASE UPDATES` to title case. Case-insensitive assertions on rendered copy and exact assertions on source text closed the harness mismatch. The full synthetic and book checks then passed. [Browser transcript](club-browser.log) · [Book proof](store-book-spot.log)
````

## R15-5 gate inventory and individual owners

`git show bff1a5f33dfb67a56f8d81e6b08795e5bab1871a:docs/launch/2026-11-30-round15-launch-gate-inventory.md`

[Committed source](https://github.com/eaglevisiondigital/dustincourageous/blob/bff1a5f33dfb67a56f8d81e6b08795e5bab1871a/docs/launch/2026-11-30-round15-launch-gate-inventory.md)

````text
Production serves the marketing site from `main` at `57b37be469569b909095172de0cd5bc392a755b8`. PR #2 and PR #3 remain open drafts. Round 15 merged neither draft and published no production deploy. **THE SITE CANNOT TAKE A PAYMENT.** [Production deploy][production] · [GitHub and provider read-back][checks]

# Round 15 launch-gate inventory

Working repository `eaglevisiondigital/dustincourageous`, remote `https://github.com/eaglevisiondigital/dustincourageous.git`, branch `r15-5`.

The [final verification][checks] records the GitHub refs, the ruling-commit ancestry, the independent exact-head checks and the closing evidence from the four owning handoffs. The following gates state the action and single owner for each hold.

## Activation Input Pack

**A NOT LANDED · B NOT LANDED · C NOT LANDED.** After MERCHANT SIDE has supplied the authorization, methods and lookup details, David completes the three actions in one short session. Record field presence and case approval by name. [R15-1 final package][pack]

1. **A · DAVID** confirms through the approved Eagle Vision Payments merchant channel that the authorized NMI sandbox account supports one-time Sales, recurring transactions, and hosted test tokens redeemable in that same account. David enters the three sandbox fields below directly into the approved masked local prompt or local secret store for isolated Netlify Dev Functions.
2. **B · DAVID** approves or amends the named case matrix below in the internal QA plan, including the two distinct book shipping selections, eligible quoted merchandise, each tier's first charge and linked renewal, and the tampered-price, decline/ambiguity and duplicate cases. Record the permitted lookup actor and mechanism. MERCHANT SIDE confirms the approved sandbox methods.
3. **C · DAVID** approves the authorized method in the QA plan and arranges secure operator access when required. MERCHANT SIDE supplies the first-Sale and response contract and the independent linked-renewal operation or observation, evidence lookup and field mappings. The first charge must save the original order and return the first-transaction and subscription references. The independent renewal must show its own tested transaction tied to the same subscription, amount, status and time.

| Sitting | Owner | Field or operational input | Destination | Landing | Gate |
| --- | --- | --- | --- | --- | --- |
| A | MERCHANT SIDE | Authorized sandbox Sale and recurring capability | Authorized NMI sandbox account's Sale and recurring features. | **NOT LANDED** | NOT READY |
| A | DAVID | `DC_NMI_SANDBOX_MERCHANT_ID` | Isolated local Netlify Dev Functions environment, read by `previewPaymentGate` through `Netlify.env.get`. | **NOT LANDED** | NOT READY |
| A | DAVID | `DC_NMI_SANDBOX_PRIVATE_API_KEY` | Same isolated local Functions environment. The server-side adapter uses it for the authorization header at `https://sandbox.nmi.com/api/v5`. | **NOT LANDED** | NOT READY |
| A | DAVID | `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | Same local Functions environment; GET `/api/store-preview` exposes the public field as `payment.tokenizationKey` for the isolated browser component. | **NOT LANDED** | NOT READY |
| A | MERCHANT SIDE | Hosted-field test namespace and sandbox redemption compatibility | Authorized test account, pinned hosted payment component and fixed sandbox REST service. This capability uses no extra environment field. | **NOT LANDED** | NOT READY |
| B | MERCHANT SIDE | Sandbox approval, decline and ambiguous/failure scenario methods | Authorized sandbox account and Store hosted component; local checkout receives the component's `paymentToken`. | **NOT LANDED** | NOT READY |
| B | MERCHANT SIDE | Authorized provider test transaction reconciliation lookup | Authorized NMI sandbox transaction lookup or report, then the isolated verification record with masked references. This uses no extra application environment field. | **NOT LANDED** | NOT READY |
| B | DAVID | `BOOK1-PB`, `BOOK1-HC` | Existing local Store book carts and hosted checkout. | **NOT LANDED** | NOT READY |
| B | DAVID | `GIFT-BOX` | Existing local Store Gift Box cart and hosted checkout. | **NOT LANDED** | NOT READY |
| B | DAVID | `SHIRT-KIDS`, `SHIRT-ADULT` | Existing local Store shirt carts and hosted checkout. | **NOT LANDED** | NOT READY |
| B | DAVID | `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges | Existing local Store tier carts and hosted checkout. | **NOT LANDED** | NOT READY |
| B | DAVID | Linked Club renewal per tier | Internal QA plan and authorized NMI sandbox renewal operation and lookup. | **NOT LANDED** | NOT READY |
| B | DAVID | Tampered client price | Normal local Store POST with a deliberately invalid client price field. | **NOT LANDED** | NOT READY |
| B | DAVID | Decline and ambiguous/failure | Existing Store checkout messages and isolated attempt ledger, reconciled to the authorized provider lookup. | **NOT LANDED** | NOT READY |
| B | DAVID | Duplicate submission | Existing local Store POST and its conditional sandbox ledger key. | **NOT LANDED** | NOT READY |
| C | MERCHANT SIDE | Card-hosted-fields first Sale and response contract | Authorized NMI sandbox `/subscriptions` endpoint and account's card-hosted-field workflow. | **NOT LANDED** | NOT READY |
| C | MERCHANT SIDE | Authorized linked-renewal operation or observation plus lookup | Authorized NMI sandbox account and subscription/transaction lookup or authenticated report. The application has no renewal-method environment field. | **NOT LANDED** | NOT READY |
| C | MERCHANT SIDE | Provider renewal record's distinct reference, subscription link, amount, status and time | Provider subscription/transaction lookup or report and sanitized test case evidence. | **NOT LANDED** | NOT READY |
| C | DAVID | Secure operator access if needed | Authorized NMI test account or lookup interface specified by the method. | **NOT LANDED** | NOT READY |
| C | ENGINEER | Original order and subscription linkage | Isolated local order ledger and permitted provider lookup, with references redacted in the evidence. | **PENDING FIRST AUTHORIZED CHARGE** | NOT READY |

**Production only.** MERCHANT SIDE establishes the Dustin Courageous LLC merchant account and VAR under Eagle Vision Payments. ENGINEER prepares the guarded production runtime and approved Functions secret destination. DAVID enters `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY`, and `DC_NMI_PUBLIC_TOKENIZATION_KEY` there after account, runtime and secure-route readiness. These are NOT LANDED. David's separate authorization for `DC_NMI_LIVE` is last. [R15-1 pack][pack]

## Ordered engineering run when the pack lands

Use the immutable sandbox runtime at commit `64b8469c2f391df655ee9d42e8823285848932fd` on `r15-1`, descended from the established draft PR #3 head `3b3504d`. The draft serves the gated synthetic Store preview. The one-pass sequence and expected outputs carry forward from Round 14. Step 1 replaces the old checkout pin with the new revision and a read-only, presence-only GET gate check. Step 4 holds ambiguous recurring references on the original checkout ID. Step 6a uses two distinct cardless checkout IDs. Steps 6b and 6c preserve a same-tab held review and use an atomic local sandbox ledger instead of the stock CLI’s non-atomic conditional Blob write. A/B/C, merchandise dependencies and the live-only sequence carry forward. [Approved one-pass script][pack]

Keep browser HARs, request bodies, account values and token material out of the durable record. Use case names, status lines, amounts, affirmative linkage checks and masked references in the proof.

| Order | Action on landing | Required evidence and next step |
| --- | --- | --- |
| 0. Secure entry in one David session | MERCHANT SIDE supplies A's capability and token-namespace confirmations, B's provider methods and lookup, and C's first-charge and linked-renewal method. DAVID enters the three A fields in one secure session, approves the available B cases in one QA plan, and arranges C access if required. ENGINEER checks landed status per required entry, account match, lookup schema and authorized actor before each applicable case. | Record only presence/approval and destination by field, plus who can retrieve provider-side test results. With account and scope authorized, run preflight. In a partial landing, run only independently authorized cases and name each held case, field and owner. If C’s first-charge contract is unresolved, hold the Club first charges. If only the renewal method is unresolved, preserve completed first-charge evidence and hold the linked renewals. If token namespace or account authority is unresolved, hold provider submissions before entering test card data. |
| 1. Isolated normal runtime preflight | On the pinned sandbox candidate in a fresh local checkout, first verify `git rev-parse HEAD` reports `64b8469c2f391df655ee9d42e8823285848932fd`. The Round 15 candidate carries the isolated normal caller onto the GitHub-established Store successor, requires distinct first and subscription references, and includes the protected read-only preflight. Then run locked `npm ci --ignore-scripts --no-audit --no-fund` with a writable cache and `node scripts/build-store-preview.cjs`. Start Netlify Dev offline on the isolated Linux machine using the previously exercised CLI 27.20.1 recipe `netlify dev --offline --internal-disable-edge-functions --port 48893`; use `http://127.0.0.1:48893/store-preview/`. Confirm the isolated machine or container restricts inbound access to the engineering operator. The tested CLI listens on a wildcard interface, so loopback URL use alone does not isolate the listener. Keep public tunnels and forwarded listeners disabled. In that process use the injected `NETLIFY_DEV` and set the engineer-only `DC_NMI_SANDBOX_ENABLED=true` switch. Verify `GET /api/store-preview` against that same loopback origin with `node scripts/store-sandbox-preflight.mjs <full tested SHA> sandbox`. | Quote `Loaded function store-preview`, HTTP 200, `payment.mode=sandbox`, `payment.live=false`, only designated public tokenization field present, correct runtime SHA, and isolated sandbox ledger selection `.netlify/store-sandbox-orders` on the local filesystem. Do not print the GET body. Use a fresh browser context and confirm it mounts authorized test hosted fields in a complete review after the A compatibility approval. A synthetic mode, unexpected origin, absent field, or non-isolated context stops provider submissions. If passed, run books. |
| 2. Book One one-time Sales | Use two one-item normal browser checkouts: `BOOK1-PB` with standard shipping and `BOOK1-HC` with priority, each with a fresh checkout ID. Enter the approved sandbox test scenario only through the hosted fields. The normal POST must invoke the default Store Function, account gateway and `/payments/sale`. | For each, quote HTTP 201, `sandbox_confirmed`, exact test amount 2298 or 3498 cents and respective shipping 799 or 1499 cents, browser receipt, zero actual charge and disabled fulfillment. Match `order.id`, `order.payment.reference` and the provider's sandbox Sale `id`, amount, outcome and time. If the first token redemption cannot be confirmed, stop succeeding provider cases and record the exact owner/dependency. Then run independently quoted merchandise. |
| 3. Gift Box and shirts | Check DAVID-approved separate merchandise quotes in the isolated runtime. Use one-unit carts for `GIFT-BOX`, `SHIRT-KIDS` and `SHIRT-ADULT` on the same Store route and approved hosted Sale scenario. The three server merchandise amounts are 6999, 1999 and 2500 cents, each plus its own approved quote. | For each eligible case, quote complete quote, server total, HTTP 201, `sandbox_confirmed`, receipt, zero actual charge and disabled fulfillment, and reconcile provider reference/amount/status as for books. For a missing quote, record `422 sandbox_shipping_unset` or the matching browser quote hold, the exact missing field and DAVID as owner. Use the book rate only for books. Then run Club independently. |
| 4. Club first charges | For `CLUB-CHILD`, `CLUB-FAMILY` and `CLUB-MINISTRY`, submit three fresh one-tier checkouts through normal Store hosted fields and the same Function. Verify the authorized card up-front Sale uses `/subscriptions`. | Each passing case shows HTTP 201, `sandbox_confirmed`, first charge and monthly cents 999, 1999 or 4900, paired but distinct first transaction `transaction_id` and subscription `id`, expected next date, receipt, zero actual charge and no Club access/fulfillment. Match the first transaction to `order.payment.reference` and subscription to `order.subscription.id`. If the transaction and subscription references are equal or the response lacks either, retain the same checkout ID in the unknown outcome state and reconcile through the approved lookup. Record exact missing-contract or response stops by tier, then run linked renewal for established first charges. |
| 5. Linked renewal | Use Sitting C's exact method with its authorized actor on each established subscription. Retrieve the independent renewal from the approved lookup/report. Reconcile it using the exact provider field mapping with the initial transaction, subscription, original local order tag, amount, status and time. | Quote the distinct provider test renewal outcome, verified same subscription and original order, amount/time check and access held. If only schedule setup exists or a first charge is unproven, name that exact hold, owner and tier. A method that cannot produce independent evidence stays MERCHANT SIDE-owned. Then run safety. |
| 6a. Tampered price | On the already configured local route, send two fresh same-origin POST requests with a valid one-item cart structure, one with an extra client-supplied total-price field and one with a cart-line price field. Both use the normal route without card or token data. | Quote HTTP 400 and `Send a preview request ID and a nonempty cart.` for the total-price field. Quote HTTP 400 and `Choose a valid item and quantity for each cart line.` for the cart-line price field. Verify zero provider dispatches and zero new checkout records for both. Then run decline/failure. |
| 6b. Decline and ambiguous failure | Using two independent approved provider scenarios and fresh checkout IDs, submit the agreed one-tier Club card cases through the hosted fields. Check the browser result and authoritative sandbox lookup for the same attempts using the approved checkout-reference correlation and authorized actor. For uncertain failure retain the original checkout ID and use only the approved lookup or same-checkout replay. If a tab closes or a new browser session starts, identify the prior attempt in the isolated ledger and approved provider lookup before opening a fresh checkout; the retained review state applies to the original browser session. | Quote decline HTTP 402 `test_payment_declined` and uncertain outcome HTTP 409 `test_payment_unknown` if observed, corresponding buyer messages, no approved local order, no Club access or receipt, and the observed provider transaction/subscription count. If the provider outcome is itself uncertain, preserve the held state and the provider-side reconciliation remainder. Then run duplicate. |
| 6c. Duplicate submission | Use the same authorized one-tier sandbox checkout, request ID, cart and selection for two concurrent normal route submissions and an identical replay. Keep the token transient within the isolated harness. Do not generate a new ID for replay. | Quote the first HTTP 201, overlap HTTP 409 `test_payment_pending` or HTTP 200 for an already-saved result, then HTTP 200 replay with the same order and subscription. Verify exactly one provider dispatch, test transaction, order and subscription using case/ledger/provider amounts and references. Then reconcile. |
| 7. Post-credential verification | ENGINEER compares storefront, Function, isolated ledger and authenticated provider outcomes for every expected case. Remove the secret injection by terminating the isolated process when done. Publish a sanitized report with tested SHA, per-case expected/observed results, mode, source evidence and exact held owner/action. | Quote actual sandbox counts, each safety result, renewal linkage by tier, no production/fulfillment/access change and outstanding dependencies. Declare provider test-mode proof complete only when every required real case has the expected evidence. The live-only sequence below gives the separate release dependencies. |

## Launch gates

| Gate | Verdict | Owner | Action and evidence |
| --- | --- | --- | --- |
| Production marketing hold and draft state | READY | ENGINEER | Netlify production reports `main` and `available_functions=[]`. GitHub reports both PRs open, draft and unmerged. Preserve the current production configuration and draft status. [Read-back][checks] |
| Approved selling entity | READY | ENGINEER | Dustin Courageous LLC, DBA Dustin Courageous. [Seller evidence][checks] · [R15-4][complete] |
| Store and Family Settings monthly prices | READY | ENGINEER | Child $9.99, family $19.99, ministry or homeschool $49 monthly. [Tier evidence][checks] · [R15-4][complete] |
| Club signup monthly prices | READY | ENGINEER | Draft PR #2’s final public /join renders all three governed monthly prices with paid enrollment closed and no paid enrollment buttons. Signup and Family Settings share PaidMembershipTiers and the same tier source as Store. [R15-4][complete] · [Independent spot][checks] |
| Gift box presentation | READY | ENGINEER | $69.99 plus shipping and handling, with the independent rate unset. [Store evidence][checks] |
| Gift Box shipping and handling amount | NOT READY | DAVID | Set `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` through the approved configuration route. Gift Box checkout stops at the quote until the field is supplied. [R15-3][checkpoint] |
| Gift Box isolated test quote | NOT READY | DAVID | Approve the Gift Box's independent quote for the isolated Functions process. It affects the approved Gift Box sandbox scenario only. [R15-1][activation] |
| Standalone marketing product price and pending-rate display | NOT READY | ENGINEER | ENGINEER R15-4 follow-up. Align the separately distributable legacy HTML paperback literal with the approved build-time price and expose the already ruled Gift Box and T-shirt prices and pending Gift Box quote on standalone marketing product summaries as recorded by R15-4. The preview catalog displays the ruled prices. [R15-4][complete] |
| T-shirt ruled prices | READY | ENGINEER | Kids $19.99 and adult $25. [Store evidence][checks] |
| T-shirt isolated test quote | NOT READY | DAVID | Approve the independent `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` for the isolated shirt scenarios. [R15-1][activation] |
| White T-shirt sample approval | NOT READY | DAVID | Approve the physical white T-shirt sample. [Recovered inventory][r14inventory] |
| Book shipping | READY | ENGINEER | $7.99 standard per book and $14.99 priority for one book. [R15-3 quotes][checkpoint] · [Store API][checks] |
| Locked returns policy wording | READY | DAVID | Preserve the exact wording in the quotation below. |
| Returns placement and PR #3 legacy mirror | READY | ENGINEER | Read verbatim in both drafts at the enumerated source, rendered and saved locations. PR #3's legacy mirror implementation is 02c1418. [Enumeration][checks] · [R15-2][lines] |
| Multi-book priority delivery terms | NOT READY | DAVID | DAVID establishes any priority rate above one book if that delivery option is required. The draft checkout still computes the single-book priority amount per book when quantity exceeds one. ENGINEER owns removing the broader checkout implication and holding the unsupported quote. The authorized single-book and standard cases pass. [R15-4][complete] · [R15-2][lines] |
| Multi-book priority checkout quote and label | NOT READY | ENGINEER | Remove the unsupported wider priority rate implication and hold multi-book priority quote pending authorization. Preserve $7.99 standard per book and $14.99 priority for one book. [R15-4][complete] |
| Static Store homepage phone containment | NOT READY | ENGINEER | On root marketing homepage at 390 px, document width is 434 px because the pre-existing .container.content-grid track lets .resource-grid reach x=434.359. Contain the resource and Club grids in the separate marketing template and recheck at 390 px. The selective resource-grid change left the total document width at 434 px. [R15-4][complete] |
| PR #3 gated Store preview | READY | ENGINEER | R15-2’s exact-head gated Store run reported 28 assertions passing and HTTP 201 / 200 for each of eight product variants. Charges were zero and fulfillment disabled. Preserve the synthetic draft checkout. [R15-2][lines] · [Independent spot][checks] |
| PR #3 Book One and Book Two design and product pages | READY | ENGINEER | R15-2 verified the Book One and Book Two draft detail cards in the navy template at desktop and 390 px, correct title and schedule, accessible story details and gated actions. Book Two has an updates route and no checkout SKU. [R15-2][lines] · [R15-4][complete] |
| PR #2 candidate test package | READY | ENGINEER | DAVID-TEST-READY at the final draft head. R15-2 verified the exact package, synthetic signed-in walkthrough and exact local route. Hosted preview access from this environment was proxy-blocked. David owns the account-specific walkthrough and separate merge word. [R15-2][lines] · [Exact draft package][club-package] |
| PR #2 engineer walkthrough and authenticated placements | READY | ENGINEER | The exact-head local signed-in fixture renders verbatim returns in the populated Club cart, canceled checkout return and Orders & fulfillment. Checkout remains disabled. [R15-2][lines] · [Independent 390 px spot][checks] |
| PR #2 mobile shell at 320/390/430 px | READY | ENGINEER | R15-2's 320/390/430 px fixture and the independent 390 px spot recorded zero document overflow. [R15-2][lines] · [Independent 390 px spot][checks] |
| PR #2 isolated restore and Netlify guard | READY | ENGINEER | R15-2 cites the exact candidate tree CI output, 14 isolated SQL suites, 94 Auth/PostgREST checks, PostgreSQL 17.6 catalog and ACL equivalence and teardown. The preview config production guard returns ignore 0 / build 1. [R15-2][lines] · [R15-4][complete] |
| Club signed-in acceptance walkthrough | NOT READY | DAVID | Use the exact-draft package on desktop and phone with approved adult account and Family PIN. Record the candidate SHA, route, browser and per-surface results. [PR #2][pr2] · [Exact draft package][club-package] |
| Club merge word, HELD | NOT READY | DAVID | Give the separate merge word after the walkthrough passes and David's signed-in test stands complete. [PR #2][pr2] |
| TLC 2 navy Scripture Scramble and Picture Puzzle | READY | ENGINEER | Both practice panels at 1440 and 390 px rendered the shared navy gradient from rgb(14, 49, 95) to rgb(8, 26, 57), border rgb(52, 119, 187) and text rgb(244, 248, 255). [Independent screenshots and computed colors][checks] |
| TLC 3 shared hero sign | READY | ENGINEER | R15-2 rechecked the shared hero correction at c06b8f6 and the distinct Activities Center sign. The independent primary hero checks show NO FEAR HERE! at desktop and 390 px. [R15-2][lines] · [Independent primary hero][checks] |
| TLC 4 kid and Family Hub full scroll | READY | ENGINEER | R15-2's documented synthetic kid, personal, game and Family Hub routes reached the document limit without shell overflow. David's account-specific walkthrough remains open. [R15-2][lines] · [Per-surface results][scroll] |
| Club design standard | READY | ENGINEER | R15-4 recorded conformance for Adventure Home and personalization, Bible Basecamp, My Books, Activities, Trophy Room, opened activities and all audited Family tabs under dc-global-v1. At 390 px the lock status pill is hidden while Unlock Family Hub and all five kid tabs remain. The static Store homepage containment is a separate ENGINEER item. [R15-4][complete] |
| Content rules | READY | ENGINEER | R15-4 traced five published prayers beginning “Dear God,” reviewed the contextual fear search and reported zero matches for the twelve checked devil/occult term records. [R15-4][complete] |
| Production marketing copy | NOT READY | ENGINEER | Main still contains purchase-implying calls to action. Copy corrections are verified on drafts. Production publication is held. Confirm the accepted authorized release on main after release authorization. [R15-4][complete] |
| Payment presentation on both candidates | READY | ENGINEER | Store shows “Live payment step is gated” and disabled Pay, with HTTP 201, payment_gated and chargeCents=0 on the spot. Club shows “Checkout coming soon” disabled and paid enrollment closed. Draft marketing links now describe updates or the product overview. [R15-4][complete] · [Independent checkout spots][checks] |
| Thursday, December 3 checkpoint | READY | ENGINEER | STANDING VERIFIED-ARMED for Thursday, December 3, 2026 at 11:59 p.m. Central. [R15-3][checkpoint] |
| Book One physical inventory | NOT READY | DAVID | Confirm physical receipt and count. A verified count of at least 100 clears the 100-copy on-hand claim. Pending stock affects on-hand statements and dependent fulfillment promises. [R15-3][checkpoint] |
| Book One interior page count | READY | ENGINEER | The submitted print interior is 39 pages in committed source preparation, later than the 37-page proof. The 40 digital images include the separate cover. Edition-specific KDP acceptance awaits David. [R15-3][checkpoint] |
| Q2 Book One ASIN or Amazon listing URL | NOT READY | DAVID | Supply the edition-matched ASIN or Amazon listing URL when available. Public listing and orderability remain unestablished. Q2 is independent of checkout activation. [R15-3][checkpoint] |
| Q2 KDP Bookshelf screenshots | NOT READY | DAVID | Supply edition-specific KDP Bookshelf screenshots when available. KDP submission is recorded. Print acceptance remains unestablished. Q2 is independent of checkout activation. [R15-3][checkpoint] |
| Q2 100-copy order and shipment confirmation | NOT READY | DAVID | Supply the order and shipment evidence when available. R15-3's canonical checkpoint receives it. Physical receipt is confirmed separately. Q2 is independent of checkout activation. [R15-3][checkpoint] |

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

## December 3 intake and contingency

If confirmation arrives, ENGINEER matches the edition and ordered and shipped quantities, files the evidence and updates the canonical intake in Central time. DAVID confirms physical quantity. Verified receipt of at least 100 clears the on-hand claim and dependent fulfillment promises. At Thursday, December 3, 2026, 11:59 p.m. Central, ENGINEER records `Book One inventory unconfirmed` if evidence or physical confirmation is missing. If the verified physical count is below 100, ENGINEER records `Book One inventory shortfall` and the verified count. DAVID owns missing supply or count. This record links to the single canonical checkpoint. [R15-3][checkpoint]

If merchant account and VAR setup slips past Wednesday, December 2, the gated Store verification, Club draft test support, Q2 intake and launch records continue. The live switch carries forward. [R15-3][checkpoint]

## Production activation sequence

| Order | Gate | Verdict | Owner | Exact next action |
| --- | --- | --- | --- | --- |
| 1 | Dustin Courageous LLC merchant account and VAR | NOT READY | MERCHANT SIDE | Establish the production account and VAR under Eagle Vision Payments and provide the approved account route. [R15-1][pack] |
| 2 | Guarded production runtime and secret destination | NOT READY | ENGINEER | ENGINEER next-round production checkout. Wire the guarded public entry and caller, prepare the approved production secret route, and verify durable paid-order and ambiguous outcome recovery, provider reconciliation, paid fulfillment and Club entitlement and renewal-event integration. [R15-1][activation] |
| 3 | Secure production credential entry | NOT READY | DAVID | Enter `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY`, and `DC_NMI_PUBLIC_TOKENIZATION_KEY` directly through the approved production Functions secret route after the account, VAR, runtime and route are verified. [R15-1][pack] |
| 3a | Isolated sandbox startup and rehearsal | READY | ENGINEER | R15-1 delivered and ran the pinned loopback caller, safer recurring reference validation, isolated ledger and read-only preflight. Zero calls reached NMI. [R15-1][activation] |
| 4 | Provider test-mode proof | NOT READY | ENGINEER | ENGINEER runs the ordered authorized provider proof once the relevant DAVID and MERCHANT SIDE pack entries land. R15-1 executed Mode B loopback rehearsal only. Actual NMI calls were zero. [R15-1][activation] |
| 4a | Post-credential sandbox reconciliation | NOT READY | ENGINEER | Run the ordered presence, storefront, ledger and provider comparison after the required A/B/C entries and authorized cases land. [R15-1][activation] |
| 5 | Engineer post-credential production verification | NOT READY | ENGINEER | ENGINEER next-round production verification. After secure field entry, verify field presence, guarded routing, durable recovery and reconciliation, paid fulfillment, entitlement and renewal safeguards before David’s final live-switch word. [R15-1][activation] |
| 6 | Live-switch word, LAST | NOT READY | DAVID | Give separate explicit authorization for `DC_NMI_LIVE` after provider-backed test proof, production merchant/VAR setup, secure entry, and engineering verification stand complete. [R15-1][pack] |

The recovered Round 14 inventory and David list were reconciled item by item. Separate Gift Box and shirt sandbox quotes, the white sample, production secure credential entry, physical receipt count, and the live-switch word all carry forward. No David-facing item was dropped. [R14 inventory][r14inventory] · [R14 David list][r14david] · [Foundation][foundation]

See the [closing verdict and complete David list][checks].

[production]: https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe
[pr2]: https://github.com/eaglevisiondigital/dustincourageous/pull/2
[pr3]: https://github.com/eaglevisiondigital/dustincourageous/pull/3
[r14inventory]: https://github.com/eaglevisiondigital/dustincourageous/blob/34f65eaa97c3e7f57784ce55fb983d04447175ed/docs/launch/2026-11-30-round14-launch-gate-inventory.md
[r14david]: https://github.com/eaglevisiondigital/dustincourageous/blob/9aceddb293eb063c7f739d532a2294f35ac4363c/docs/audits/round14-r14-6/README.md#complete-david-list
[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/2c768c976fad0f719779d1be856ed2fc7a836ec0/docs/launch/2026-11-30-round15-foundation.md
[checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/5e5b97b9be7e69abe10f1c9f922bed505a4d9ad0/docs/launch/2026-11-29-round7-book-one-checkpoint.md#round-15-checkpoint-verification
[pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/cc1c64125e08b711938d12836374d484c32f1eb9/docs/launch/2026-11-30-round15-activation-input-pack.md
[activation]: https://github.com/eaglevisiondigital/dustincourageous/blob/cc1c64125e08b711938d12836374d484c32f1eb9/docs/launch/2026-11-30-round15-nmi-activation.md
[lines]: https://github.com/eaglevisiondigital/dustincourageous/blob/f330a112c68e38b810b7ae26203acc7a464776ad/docs/audits/round15-r15-2/README.md
[scroll]: https://github.com/eaglevisiondigital/dustincourageous/blob/f330a112c68e38b810b7ae26203acc7a464776ad/docs/audits/round15-r15-2/scroll-results.md
[club-package]: https://github.com/eaglevisiondigital/dustincourageous/blob/ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2/docs/audits/round6-r6-2/DAVID_TEST.md
[complete]: https://github.com/eaglevisiondigital/dustincourageous/blob/bc0ae01bad3f7b59d27bfc4bac7669c1b62b7080/docs/audits/round15-r15-4/README.md
[checks]: ../audits/round15-r15-5/README.md
[inventory]: ./2026-11-30-round15-launch-gate-inventory.md
````

## R15-5 closing verdict and complete David list

`git show bff1a5f33dfb67a56f8d81e6b08795e5bab1871a:docs/audits/round15-r15-5/README.md`

[Committed source](https://github.com/eaglevisiondigital/dustincourageous/blob/bff1a5f33dfb67a56f8d81e6b08795e5bab1871a/docs/audits/round15-r15-5/README.md)

````text
## Round closing verdict

**NOT READY FOR PRODUCTION because the site cannot take a payment.**

R15-1 executed Mode B on isolated revision 64b8469. It rehearsed the normal local caller for two book Sales and three Club first charges and linked fixture renewals, the three merchandise quote holds, and the validation, decline, ambiguity, atomic claim concurrency and interrupted-reload paths. It logged zero actual NMI calls. All provider-backed test steps remain open. MERCHANT SIDE supplies account authority and methods, DAVID supplies the secure entries and approvals, and ENGINEER runs the authorized cases and reconciliation after those inputs land. The isolated engineer build-out is complete for an eligible test; the guarded public production path and the subsequent production verification remain ENGINEER-owned.

Open launch gates carry these owners.

- **MERCHANT SIDE** · Authorized NMI sandbox Sale and recurring scope, compatible hosted test namespace, approved approval/decline/uncertain outcomes and lookup, first-Sale and linked-renewal method and evidence mappings, and separate Dustin Courageous LLC merchant account and VAR under Eagle Vision Payments.
- **DAVID** · The three sandbox field entries, per-case QA approvals and any approved renewal-operator access. Independent Gift Box retail rate and sandbox quote. Isolated shirt method and amount and white T-shirt sample approval. Multi-book priority ruling if that delivery option is required. Club signed-in desktop and phone test, then separate merge word. Q2 ASIN or Amazon URL, edition-specific KDP screenshots, 100-copy order and shipment confirmation and physically verified count. Production-only secure field entry and, last, the separate live-switch word.
- **ENGINEER** · R15-1 authenticated sandbox preflight, real provider test-mode product and safety cases, independently verified linked renewals and post-credential reconciliation. Guarded public checkout, approved production secret route, durable paid-state and ambiguity recovery, provider reconciliation, paid fulfillment, Club entitlement and renewal-event integration, and post-credential production verification. R15-4 follow-ups for the unruled multi-book priority quote and selector, standalone legacy paperback source price, standalone Gift Box and T-shirt price presentations and early pending Gift Box indicator, 390 px static marketing-home containment, and outdated published-main marketing labels awaiting a separately authorized release. R15-3 owns recording canonical Q2 receipt or the December 3 flag and count if applicable. [Gate inventory][inventory]

## Complete David list

The decided seller is Dustin Courageous LLC, DBA Dustin Courageous. The gift box contains the approved pictured contents at $69.99 plus shipping and handling. Monthly Club tiers are $9.99 child, $19.99 family and $49 ministry or homeschool. T-shirts are $19.99 kids and $25 adult. Book shipping is $7.99 standard per book and $14.99 priority for one book. The standing returns policy is locked as printed below.

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

### A. Activation Input Pack

**A NOT LANDED · B NOT LANDED · C NOT LANDED.** After MERCHANT SIDE has supplied the authorization, methods and lookup details, David completes the three actions in one short session. Record field presence and case approval by name. [R15-1 final package][pack]

1. **A · DAVID** confirms through the approved Eagle Vision Payments merchant channel that the authorized NMI sandbox account supports one-time Sales, recurring transactions, and hosted test tokens redeemable in that same account. David enters the three sandbox fields below directly into the approved masked local prompt or local secret store for isolated Netlify Dev Functions.
2. **B · DAVID** approves or amends the named case matrix below in the internal QA plan, including the two distinct book shipping selections, eligible quoted merchandise, each tier's first charge and linked renewal, and the tampered-price, decline/ambiguity and duplicate cases. Record the permitted lookup actor and mechanism. MERCHANT SIDE confirms the approved sandbox methods.
3. **C · DAVID** approves the authorized method in the QA plan and arranges secure operator access when required. MERCHANT SIDE supplies the first-Sale and response contract and the independent linked-renewal operation or observation, evidence lookup and field mappings. The first charge must save the original order and return the first-transaction and subscription references. The independent renewal must show its own tested transaction tied to the same subscription, amount, status and time.

| Sitting | Owner | Field or operational input | Destination | Landing | Gate |
| --- | --- | --- | --- | --- | --- |
| A | MERCHANT SIDE | Authorized sandbox Sale and recurring capability | Authorized NMI sandbox account's Sale and recurring features. | **NOT LANDED** | NOT READY |
| A | DAVID | `DC_NMI_SANDBOX_MERCHANT_ID` | Isolated local Netlify Dev Functions environment, read by `previewPaymentGate` through `Netlify.env.get`. | **NOT LANDED** | NOT READY |
| A | DAVID | `DC_NMI_SANDBOX_PRIVATE_API_KEY` | Same isolated local Functions environment. The server-side adapter uses it for the authorization header at `https://sandbox.nmi.com/api/v5`. | **NOT LANDED** | NOT READY |
| A | DAVID | `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | Same local Functions environment; GET `/api/store-preview` exposes the public field as `payment.tokenizationKey` for the isolated browser component. | **NOT LANDED** | NOT READY |
| A | MERCHANT SIDE | Hosted-field test namespace and sandbox redemption compatibility | Authorized test account, pinned hosted payment component and fixed sandbox REST service. This capability uses no extra environment field. | **NOT LANDED** | NOT READY |
| B | MERCHANT SIDE | Sandbox approval, decline and ambiguous/failure scenario methods | Authorized sandbox account and Store hosted component; local checkout receives the component's `paymentToken`. | **NOT LANDED** | NOT READY |
| B | MERCHANT SIDE | Authorized provider test transaction reconciliation lookup | Authorized NMI sandbox transaction lookup or report, then the isolated verification record with masked references. This uses no extra application environment field. | **NOT LANDED** | NOT READY |
| B | DAVID | `BOOK1-PB`, `BOOK1-HC` | Existing local Store book carts and hosted checkout. | **NOT LANDED** | NOT READY |
| B | DAVID | `GIFT-BOX` | Existing local Store Gift Box cart and hosted checkout. | **NOT LANDED** | NOT READY |
| B | DAVID | `SHIRT-KIDS`, `SHIRT-ADULT` | Existing local Store shirt carts and hosted checkout. | **NOT LANDED** | NOT READY |
| B | DAVID | `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges | Existing local Store tier carts and hosted checkout. | **NOT LANDED** | NOT READY |
| B | DAVID | Linked Club renewal per tier | Internal QA plan and authorized NMI sandbox renewal operation and lookup. | **NOT LANDED** | NOT READY |
| B | DAVID | Tampered client price | Normal local Store POST with a deliberately invalid client price field. | **NOT LANDED** | NOT READY |
| B | DAVID | Decline and ambiguous/failure | Existing Store checkout messages and isolated attempt ledger, reconciled to the authorized provider lookup. | **NOT LANDED** | NOT READY |
| B | DAVID | Duplicate submission | Existing local Store POST and its conditional sandbox ledger key. | **NOT LANDED** | NOT READY |
| C | MERCHANT SIDE | Card-hosted-fields first Sale and response contract | Authorized NMI sandbox `/subscriptions` endpoint and account's card-hosted-field workflow. | **NOT LANDED** | NOT READY |
| C | MERCHANT SIDE | Authorized linked-renewal operation or observation plus lookup | Authorized NMI sandbox account and subscription/transaction lookup or authenticated report. The application has no renewal-method environment field. | **NOT LANDED** | NOT READY |
| C | MERCHANT SIDE | Provider renewal record's distinct reference, subscription link, amount, status and time | Provider subscription/transaction lookup or report and sanitized test case evidence. | **NOT LANDED** | NOT READY |
| C | DAVID | Secure operator access if needed | Authorized NMI test account or lookup interface specified by the method. | **NOT LANDED** | NOT READY |
| C | ENGINEER | Original order and subscription linkage | Isolated local order ledger and permitted provider lookup, with references redacted in the evidence. | **PENDING FIRST AUTHORIZED CHARGE** | NOT READY |

**Production only.** MERCHANT SIDE establishes the Dustin Courageous LLC merchant account and VAR under Eagle Vision Payments. ENGINEER prepares the guarded production runtime and approved Functions secret destination. DAVID enters `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY`, and `DC_NMI_PUBLIC_TOKENIZATION_KEY` there after account, runtime and secure-route readiness. These are NOT LANDED. David's separate authorization for `DC_NMI_LIVE` is last. [R15-1 pack][pack]

### B. Gift Box shipping and merchandise

- **DAVID** · Rule the independent Gift Box shipping and handling amount for `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` and approve the independent isolated sandbox quote. The production amount stays unset pending that ruling.
- **DAVID** · Supply a multi-book priority delivery ruling if that option is required. The currently approved priority price covers one book. ENGINEER owns the checkout quote and label gate.
- **DAVID** · Approve the independent shirt test quote in isolated Functions at `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS`, and approve the white T-shirt sample.

### C. Club acceptance and merge

1. **DAVID** · Run the approved adult-account walkthrough on desktop and phone at draft PR #2's current head `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2`. Use the package's exact-head check and documented fallback. Record route, SHA, browser and result per surface. [Test package][club-package]
2. **DAVID** · Give the separate merge word after the walkthrough passes and the signed-in test stands complete. The merge is HELD. [PR #2][pr2]

### D. Q2 supply when available

- **DAVID** · Supply Book One's ASIN or Amazon listing URL.
- **DAVID** · Supply edition-specific KDP Bookshelf screenshots.
- **DAVID** · Supply the 100-copy order and shipment confirmation and the physically confirmed receipt count. ENGINEER records the evidence in the canonical checkpoint. Unconfirmed count holds stock statements and dependent fulfillment promises. Checkout activation has independent gates. [Checkpoint][checkpoint]

The recovered Round 14 inventory and David list were reconciled item by item. Separate Gift Box and shirt sandbox quotes, the white sample, production secure credential entry, physical receipt count, and the live-switch word all carry forward. No David-facing item was dropped. [R14 inventory][r14inventory] · [R14 David list][r14david] · [Foundation][foundation]

### E. Live-switch word

**DAVID · LAST.** Give explicit authorization for `DC_NMI_LIVE` after test-mode proof, production account and VAR, secure production credential entry and engineering verification stand complete. [Activation Input Pack][pack] · [Launch-gate inventory][inventory]

[production]: https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe
[pr2]: https://github.com/eaglevisiondigital/dustincourageous/pull/2
[pr3]: https://github.com/eaglevisiondigital/dustincourageous/pull/3
[r14inventory]: https://github.com/eaglevisiondigital/dustincourageous/blob/34f65eaa97c3e7f57784ce55fb983d04447175ed/docs/launch/2026-11-30-round14-launch-gate-inventory.md
[r14david]: https://github.com/eaglevisiondigital/dustincourageous/blob/9aceddb293eb063c7f739d532a2294f35ac4363c/docs/audits/round14-r14-6/README.md#complete-david-list
[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/2c768c976fad0f719779d1be856ed2fc7a836ec0/docs/launch/2026-11-30-round15-foundation.md
[checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/5e5b97b9be7e69abe10f1c9f922bed505a4d9ad0/docs/launch/2026-11-29-round7-book-one-checkpoint.md#round-15-checkpoint-verification
[pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/cc1c64125e08b711938d12836374d484c32f1eb9/docs/launch/2026-11-30-round15-activation-input-pack.md
[activation]: https://github.com/eaglevisiondigital/dustincourageous/blob/cc1c64125e08b711938d12836374d484c32f1eb9/docs/launch/2026-11-30-round15-nmi-activation.md
[lines]: https://github.com/eaglevisiondigital/dustincourageous/blob/f330a112c68e38b810b7ae26203acc7a464776ad/docs/audits/round15-r15-2/README.md
[scroll]: https://github.com/eaglevisiondigital/dustincourageous/blob/f330a112c68e38b810b7ae26203acc7a464776ad/docs/audits/round15-r15-2/scroll-results.md
[club-package]: https://github.com/eaglevisiondigital/dustincourageous/blob/ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2/docs/audits/round6-r6-2/DAVID_TEST.md
[complete]: https://github.com/eaglevisiondigital/dustincourageous/blob/bc0ae01bad3f7b59d27bfc4bac7669c1b62b7080/docs/audits/round15-r15-4/README.md
[checks]: ./README.md
[inventory]: ../../launch/2026-11-30-round15-launch-gate-inventory.md
````
