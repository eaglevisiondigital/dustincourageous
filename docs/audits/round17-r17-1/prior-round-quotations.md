# Committed Round 16 quotations

Each excerpt below preserves the wording of the cited source, including its stated scope. The original task-final text is a separate source and is unavailable in the supplied records. The historical checkpoint excerpt is evidence from the single canonical record.

## R16-1 foundation

`git show e590e46cc3fc53014aa67d61d3f713db237a3a97:docs/launch/2026-11-30-round16-foundation.md`, lines 1–98. [Original source](https://github.com/eaglevisiondigital/dustincourageous/blob/e590e46cc3fc53014aa67d61d3f713db237a3a97/docs/launch/2026-11-30-round16-foundation.md#L1-L98)

````markdown
# Round 16 foundation

**NOT READY FOR PRODUCTION. The site cannot take a payment.** Production metadata reports the marketing site at `main` revision `57b37be469569b909095172de0cd5bc392a755b8` with no available functions. Both PRs are open drafts and unmerged. [Netlify production deploy](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe)

## 1. Opening read-back and supply

`git ls-remote origin refs/heads/main refs/heads/build/adventure-club-app 'refs/heads/r15-*' refs/pull/2/head refs/pull/3/head` printed:

```text
29301138b40644a9f38973048834c656b497b1a9  refs/heads/build/adventure-club-app
57b37be469569b909095172de0cd5bc392a755b8  refs/heads/main
cc1c64125e08b711938d12836374d484c32f1eb9  refs/heads/r15-1
f330a112c68e38b810b7ae26203acc7a464776ad  refs/heads/r15-2
5e5b97b9be7e69abe10f1c9f922bed505a4d9ad0  refs/heads/r15-3
bc0ae01bad3f7b59d27bfc4bac7669c1b62b7080  refs/heads/r15-4
bff1a5f33dfb67a56f8d81e6b08795e5bab1871a  refs/heads/r15-5
ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2  refs/pull/2/head
e880e9da5fc385eea378bc6c108d10d1fad89d20  refs/pull/3/head
```

All nine expected refs matched. No additional Round 15 head was listed. GitHub `get_pr_info` results and Netlify `deploy_get_deploy_for_site` selected fields read:

```json
{"number":2,"state":"open","draft":true,"merged":false,"base":"build/adventure-club-app","head":"handoff/02-club-merge-readiness","head_sha":"ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2"}
{"number":3,"state":"open","draft":true,"merged":false,"base":"main","head":"work/dustin-store-preview","head_sha":"e880e9da5fc385eea378bc6c108d10d1fad89d20"}
{"id":"6aa23a457443fc00089deafe","state":"ready","context":"production","branch":"main","commit_ref":"57b37be469569b909095172de0cd5bc392a755b8","available_functions":[]}
```

`sha256sum` reports `cc7b6036b431f7c516a9bd793a02fb9af705a01befd2e1b58b1211119a6f1d70` for the Round 16 engineer bundle. The current user turn shows 28 inline images. The document manifest lists 28 unique filenames, one approved standard and 27 references. Individual inline filenames are unavailable for direct receipt matching. No image hashes were requested or used. The workspace intake scan found only the bundle. [Executed opening commands](../audits/round16-r16-1/opening.log)

## 2. Prior task and all five closing records

The supplied Round 15 finish excerpt says the task was submitted at 12:03 p.m. Central and finished at 12:29 p.m. Central, working 26m 31s. It states `NOT READY FOR PRODUCTION` and `the site cannot take a payment`. Direct read-back of historical task `6b0dba57-6624-83ea-8d9e-6b4820143002` returned `HTTP 403`. **NAMED RECORD GAP — exact Round 15 task-final text and any task-final-only remainder.** Each exact task-final close remains **NOT ESTABLISHED**. The corresponding committed records are recovered and quoted with their original files, full SHAs, verdicts and owners in the annex. [Committed quotations](../audits/round16-r16-1/round15-committed-excerpts.md)

| Handoff | Committed closing words and disposition |
| --- | --- |
| R15-1 | “The site cannot take a payment.” “The three payment inputs are NOT LANDED.” “Zero calls reached NMI, zero funds were charged, and the rehearsal produced no fulfillment or Club access.” MODE B at `64b8469`. MERCHANT SIDE supplies authorized capabilities, lookup and renewal method, DAVID owns secure entry, approvals and separate shipping quotes, and ENGINEER owns authorized executions and live-only implementation. |
| R15-2 | “PR #2 stands DAVID-TEST-READY at `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2` on the documented exact-checkout route.” DAVID owns the signed-in desktop and phone test and separate merge word. Store check closed at `e880e9d`, payment separately gated, with Gift Box quote DAVID-owned. |
| R15-3 | “STANDING VERIFIED-ARMED for Thursday, December 3, 2026 at 11:59 p.m. Central.” “Book One items not found. Physical count blank.” DAVID owns all Q2 supply and receipt count. ENGINEER owns logging and deadline action. |
| R15-4 | “The site cannot take a payment.” Its per-surface verdicts and dispositions are quoted in the annex. ENGINEER owns checkout quote/single-book priority, standalone copy and pricing parity, 390px static homepage containment, and later authorized release of corrected marketing copy. DAVID owns the independent Gift Box quote and optional multi-book priority ruling. |
| R15-5 | “NOT READY FOR PRODUCTION because the site cannot take a payment.” Its 66 gates with one owner per gate and the complete David list are recovered in the annex, with 24 READY and 42 NOT READY. The original A/B/C and merchandise dependencies carried across. |

## 3. Activation pack recovery and landing

R15-1's original foundation was last written at `2c768c976fad0f719779d1be856ed2fc7a836ec0`. Its final 20-entry David package and execution script are present at `cc1c64125e08b711938d12836374d484c32f1eb9`. R15-5 repeats the pack with no supplemental field. The annex quotes every entry and the original ordered execution. [Committed quotations](../audits/round16-r16-1/round15-committed-excerpts.md)

- **A · Authorized sandbox account — NOT LANDED.** Presence-only check prints ABSENT for `DC_NMI_SANDBOX_MERCHANT_ID`, `DC_NMI_SANDBOX_PRIVATE_API_KEY` and `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY`. There is no merchant authority or hosted namespace compatibility confirmation in the delivered records. The expected destination is David's approved isolated Netlify Dev Functions process.
- **B · Approved payment scenarios — NOT LANDED.** No approved case matrix, merchant-approved outcome methods or permitted lookup/actor/mapping evidence was delivered. The destination is the internal QA plan and authorized sandbox evidence route. B has no environment field.
- **C · Linked-renewal test method — NOT LANDED.** No authorized first-Sale contract, independent linked-renewal method, provider mapping, or authorized operator access was delivered. First-charge linkage is pending genuine execution. C has no environment field.
- **Production merchant account and VAR — NOT LANDED in the available record.** Standing setup remains MERCHANT SIDE under Eagle Vision Payments. Production keys are live-only. The local presence check covers this runner, with no production secret values or administration read.
- **Q2 · No Round 15 arrival recorded.** R15-3 states “Round 15 entered zero Q2 records.” The current attachment scan found only the Round 16 bundle. The three pending Q2 items are Book One ASIN/Amazon URL, KDP Bookshelf screenshots, and 100-copy order/shipment and physical receipt confirmation.

Configuration reconciliation on the exact lines follows. R15-1 and its R16-1 successor read three account names and local-only `DC_NMI_SANDBOX_ENABLED` at `scripts/store-functions/store-preview/nmi.mjs`. `NETLIFY_DEV` is an engineer-side runtime marker. The production helper reads `DC_NMI_LIVE`, `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY`, and `DC_NMI_PUBLIC_TOKENIZATION_KEY`. `scripts/store-functions/store-preview/shipping.mjs` reads the separate `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`, `STORE_SHIPPING_METHOD`, and `STORE_SHIPPING_HANDLING_CENTS` fields. The Gift Box rate is unset. PR #3 `e880e9d` retains the dormant production helper, but its default checkout runtime is synthetic-only. PR #2's app tree has no NMI account-field matches. The R16-1 candidate carries the isolated scaffold from R15-1 onto the established Store successor. The public Store and Club require separate production integration. [Quoted checks](../audits/round16-r16-1/runtime-source.log)

## 4. Duplicate-submission establishment and deployed endpoint finding

One independent review risk is recovered verbatim from the committed stock CLI audit. Exact independent-review wording for the browser interruption is **NOT ESTABLISHED**. Searching for the bundle's summary phrases in the five Round 15 audit and launch trees returned `search exit=1`; the historical task read was HTTP 403. The committed activation record provides the corresponding engineer diagnosis and the shared executed baseline:

> “201 confirmed + 409 processing; replay 200 same order/subscription; one adapter dispatch, one order, one subscription”.

1. **Interrupted browser submission — established from code and R15-1 committed diagnosis.** “The former code saved the request ID before dispatch and saved the review hold only after an uncertain network result.” PR #3 lacks the browser hold in `scripts/store-preview/store.mjs`. Its former lifecycle does not guarantee that the overlap/replay correlation survives a reload during a pending outcome. This concerns interruption before confirmation, outside an identical uninterrupted POST baseline. R15-1 fixed the same-session boundary at `64b8469`. A fresh or closed browser session after uncertainty still requires approved provider reconciliation before attempting a new checkout.
2. **Stock Netlify Dev Blob conditional claim — independently reviewed.** The record headed “Independent R15-1 payment review · loopback and in-memory fixtures · zero NMI calls” says “two concurrent claims both HTTP 200 with ETag; sequential replay HTTP 412” and “The stock implementation checked record absence and later renamed a new file.” Earlier rehearsals supplied an atomic in-memory gate and did not expose this CLI behavior. PR #3 has no dedicated sandbox filesystem ledger in `scripts/store-functions/store-preview/index.mjs`. This puts exactly-one dispatch under overlap in doubt when a sandbox runtime is wired through legacy local Blob storage. The local atomic filesystem claim was fixed on `r15-1` at `83cefe7`; the fix and proof are R16-2's seam. The established PR #3 head is still synthetic only. [Independent risk evidence](https://github.com/eaglevisiondigital/dustincourageous/blob/cc1c64125e08b711938d12836374d484c32f1eb9/docs/audits/round15-r15-1/stock-cli-concurrency.txt) · [Committed R15-1 diagnosis and output](https://github.com/eaglevisiondigital/dustincourageous/blob/cc1c64125e08b711938d12836374d484c32f1eb9/docs/launch/2026-11-30-round15-nmi-activation.md#L44-L50)

The supplied DT finish summary says **“no valid payment endpoint (Stripe 400/404, no PayPal on cart, no Stripe webhook on cart)”**. Exact Stripe paths, which status applies to each, the endpoint-specific handoff attribution and any named remainder are **NOT ESTABLISHED**. The same source search returned no exact endpoint statement on the accessible Round 15 branches. Netlify's production read independently returned `available_functions: []`. The chartered payment path is NMI under Eagle Vision Payments.

## 5. Club, Store, returns and TLC carries

- **PR #2 at `ade4bb8`**. R15-2 exact fallback reached HTTP 200 after hosted proxy HTTP 403. The committed record quotes the actual per-step synthetic walkthrough, including adult sign-in, Sally, lock/unlock, home, Bible, books, activities, game interactions, trophies, family tabs, Settings and all three authenticated returns placements. The package `docs/audits/round6-r6-2/DAVID_TEST.md` last changed at `0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3` and read back SHA-256 `ca45430595337d301280be0d871410b6fe1eb5a52cdbf14d18d3a6160fb44e7b`. Family Settings displayed the three published monthly tiers and zero purchase buttons. Full app tests “348” passed, syntax exit 0, restore “14 SQL suites” and “94 Auth/PostgREST checks” passed. Netlify preserve-production guards returned `guardExits: [0,1]` for all three candidate resolution paths. DAVID-TEST-READY applies to the documented exact fallback and completed engineering evidence. DAVID's account-specific walkthrough and merge word are held.
- **PR #3 at `e880e9d`**. Store tests “28” passed with zero failures. Eight initial gated synthetic saves returned 201, eight replays returned 200 against the original orders, with zero charge, payment gated and fulfillment disabled. The R15-2 exact closing record and all policy point quotes are copied to the annex. The legacy mirror `dustin-courageous-netlify/shipping-returns.html#direct-order-returns-policy` carries the verbatim locked wording from `02c141852c5d71665feffe0e977dd1546efb9b42`. No Round 15 policy remainder on either draft line was recorded.
- **TLC 3**. R15-2 wrote “TLC 3 CLOSED, re-verified.” The correcting shared-template revision was `c06b8f68c7f23d030444ff4aa373dc83b08f8aef`. The seven story hero surfaces showed “NO FEAR HERE!” on desktop and phone and Activities Center used the complete approved “ADVENTURE AWAITS!” artwork. The committed screenshot index and all named surfaces are copied in the annex. [Round 15 screenshots](https://github.com/eaglevisiondigital/dustincourageous/tree/f330a112c68e38b810b7ae26203acc7a464776ad/docs/audits/round15-r15-2/screenshots)
- **TLC 4**. R15-2 wrote “TLC 4 CLOSED for the exercised Kid View and Family Hub surfaces.” Its `docs/audits/round15-r15-2/scroll-results.md` at `f330a112c68e38b810b7ae26203acc7a464776ad` records 42 measured at each of 1440, 320, 390 and 430px, with “zero document overflow, uncaught browser errors or console errors at each width.” The protected digital reader was outside the entitled-content fixture and remains David's account-specific walkthrough. The annex quotes the full measured route list and outcomes.

## 6. December 3 checkpoint and page-count closure

R15-3 at `5e5b97b9be7e69abe10f1c9f922bed505a4d9ad0:docs/launch/2026-11-29-round7-book-one-checkpoint.md` is the canonical source for the current verified-armed deadline and inventory position. Its prior command output is “PASS R15-3: one canonical intake and log; 8 intake fields and 4 log fields blank; 3 Q2 slots awaiting David.” The annex quotes the checklist, Q2 outcome and related owners.

| Exact field | Round 15 state |
| --- | --- |
| Confirmation source | Blank pending David's evidence |
| Confirmation date and time received, Central | Blank |
| Edition or format | Blank |
| Count ordered | Blank |
| Count shipped | Blank |
| Expected or actual delivery date | Blank |
| Count physically confirmed | Blank by design, awaiting David's confirmed receipt count |
| Evidence filing location and reference | Blank |
| Status or flag | Blank pending confirmation or deadline |
| Date and time checked, Central | Blank |
| Missing evidence or confirmed shortfall | Blank |
| Follow-up owner | Blank in the outcome record; DAVID supplies and ENGINEER logs |

R15-3 wrote “**CLOSED — the submitted print interior is 39 pages.**” Its authoritative committed source at `2840e83ab26a2fc80cf62675dc9af32c7cc2f838` says “Source PDF: 39 pages” and “Final reader order has 40 pages: cover plus source PDF pages 1 through 39, unchanged.” This resolves the quoted claim from the unavailable master go-live list. The old 37-page production proof was superseded. R16-3 owns current re-verification. The separate KDP acceptance and Amazon listing identity gaps remain DAVID supply.

## 7. R15-4 completeness and R15-5 gate owners

R15-4's complete per-surface record is recovered from `bc0ae01bad3f7b59d27bfc4bac7669c1b62b7080:docs/audits/round15-r15-4/README.md`. Its quoted verdicts cover price and policy, design and TLC, content, functional Club and checkout honesty. R16-3 owns the named draft-line remediation and re-verification.

R15-5's full launch inventory and David list are recovered from `bff1a5f33dfb67a56f8d81e6b08795e5bab1871a` at `docs/launch/2026-11-30-round15-launch-gate-inventory.md` and `docs/audits/round15-r15-5/README.md`. Each of the 66 rows (24 READY / 42 NOT READY) and each David action appears in the annex. The activation holds map to A for authorized account and hosted issuance, B for approved scenarios and lookup, C for first-Sale and independent renewal, and A/B/C together for evidence reconciliation. Separate quotes and live-only configuration remain separate from the sandbox pack. R16-5 owns final gate verification. [Committed quotations](../audits/round16-r16-1/round15-committed-excerpts.md)
````

## R16-1 Activation Input Pack, including the ordered execution script and evidence

`git show 8cc2e58742d5f4a82d6e6027be0fc9fe9177fd3a:docs/launch/2026-11-30-round16-activation-input-pack.md`, lines 1–88. [Original source](https://github.com/eaglevisiondigital/dustincourageous/blob/8cc2e58742d5f4a82d6e6027be0fc9fe9177fd3a/docs/launch/2026-11-30-round16-activation-input-pack.md#L1-L88)

````markdown
# David package · Activation Input Pack

Repository `eaglevisiondigital/dustincourageous`. Remote `https://github.com/eaglevisiondigital/dustincourageous.git`. Handoff R16-1, November 30, 2026 Central.

**NOT READY FOR PRODUCTION. The site cannot take a payment.** This pack covers the isolated, authorized NMI test sequence. Once the merchant-side inputs are ready, David completes secure field entry, one QA approval matrix and any operator access in one short session. Account values go directly into the masked local prompt or approved local secret store for the isolated Netlify Dev Functions process. The evidence carries only field names, destinations and presence or approval status. [Round 16 foundation][foundation] · [Round 15 pack, verbatim][prior-pack]

## Landing and the David session

| Sitting | Landing | Exact outstanding input and destination |
| --- | --- | --- |
| A · Authorized sandbox | **NOT LANDED** | MERCHANT SIDE confirmation of sandbox Sale and recurring authority and same-account hosted tokenization compatibility in the approved merchant channel. `DC_NMI_SANDBOX_MERCHANT_ID`, `DC_NMI_SANDBOX_PRIVATE_API_KEY`, `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` all absent from the isolated runner. DAVID makes one masked entry for each after merchant supply. |
| B · Scenario approval | **NOT LANDED** | MERCHANT SIDE approved sandbox approval, decline and ambiguity methods and authorized transaction lookup with actor and mappings. DAVID's approved matrix is outstanding in the internal QA plan for the named eight SKU cases, linked renewal per tier and three safety categories. |
| C · Linked renewal | **NOT LANDED** | MERCHANT SIDE first Sale and response contract and independent renewal operation/observation, actor, authorized lookup and field mapping. DAVID arranges any access required by that approved method. ENGINEER's original order/subscription linkage is generated in the first executed test charge. |

Round 16's presence-only check found all three account fields absent in the isolated Functions process. The accessible intake and committed evidence carried no approvals or merchant setup receipt. This round uses **MODE B**. A, B and C remain **NOT LANDED**. Merchant-side confirmation and secure supply are prerequisites for each affected case. [Configuration read-back and source boundary][foundation]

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

In the internal QA plan, approve or amend this complete named case set in the same session: Book One paperback with standard shipping, hardcover with priority shipping, Gift Box Sale with its separately approved test quote, kids and adult shirt Sales with their separately approved test quote, the first charge for each of the three Club tiers, a distinct linked renewal for each original subscription, two cardless client-price rejection cases, the approved distinct decline and uncertain-failure cases, and the one-checkout concurrent duplicate and replay case. Mark each row approved or held and cite the permitted lookup actor and mechanism where they apply. MERCHANT SIDE supplies the approved provider mechanisms in its secure channel. The browser's provider component handles approved test-card data. It sends a single-use `paymentToken` on the app's local POST. Scenario approvals are operational inputs recorded in the plan. [Successor source][candidate]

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

All 20 Round 15 rows carry forward, including hosted component compatibility and authorized provider lookup. R16-1 identified no additional payment-pack fields or retired entries. The same public field is entered once. ENGINEER sets `DC_NMI_SANDBOX_ENABLED` only in the isolated Functions process. Netlify Dev supplies `NETLIFY_DEV` for context and the isolated ledger. The code fixes the sandbox REST origin. Provider lookup, linked renewal and production VAR use the authorized operational routes named in this pack.

## One-pass execution

Use the immutable [Round 16 sandbox runtime][candidate] on `r16-1`, descended from the established draft PR #3 head `e880e9da5fc385eea378bc6c108d10d1fad89d20`. The draft PR #3 still serves the gated synthetic Store preview. This runbook carries the original [Round 15 script][prior-pack], with two current corrections. Step 1 now pins the Round 16 Store successor and its executed offline preflight. Steps 6b and 6c use the coordinated R16-2 review hold and atomic local sandbox ledger ports. A/B/C, merchandise dependencies and the live-only sequence carry forward. [R16-2 fixture proof][duplicate-proof] · [Mode B evidence][execution]

Keep browser HARs, request bodies, account values and token material out of the durable record. Use case names, status lines, amounts, affirmative linkage checks and masked references in the proof.

| Order | Action on landing | Required evidence and next step |
| --- | --- | --- |
| 0. Secure entry in one David session | MERCHANT SIDE supplies A's capability and token-namespace confirmations, B's provider methods and lookup, and C's first-charge and linked-renewal method. DAVID enters the three A fields in one secure session, approves the available B cases in one QA plan, and arranges C access if required. ENGINEER checks landed status per required entry, account match, lookup schema and authorized actor before each applicable case. | Record only presence/approval and destination by field, plus who can retrieve provider-side test results. With account and scope authorized, run preflight. In a partial landing, run only independently authorized cases and name each held case, field and owner. If C’s first-charge contract is unresolved, hold the Club first charges. If only the renewal method is unresolved, preserve completed first-charge evidence and hold the linked renewals. If token namespace or account authority is unresolved, hold provider submissions before entering test card data. |
| 1. Isolated normal runtime preflight | On the pinned sandbox candidate in a fresh local checkout, first verify `git rev-parse HEAD` reports `613a87a37257c7f93a4a1226c77df5aa5241c0f5`. The Round 16 candidate carries the isolated normal caller onto the GitHub-established Store successor, requires distinct first and subscription references, and includes the protected read-only preflight. Then run locked `npm ci --ignore-scripts --no-audit --no-fund` with a writable cache and `node scripts/build-store-preview.cjs`. Start Netlify Dev offline on the isolated Linux machine using the previously exercised CLI 27.20.1 recipe `netlify dev --offline --internal-disable-edge-functions --port 48893`; use `http://127.0.0.1:48893/store-preview/`. Confirm the isolated machine or container restricts inbound access to the engineering operator. The tested CLI listens on a wildcard interface, so loopback URL use alone does not isolate the listener. Keep public tunnels and forwarded listeners disabled. In that process use the injected `NETLIFY_DEV` and set the engineer-only `DC_NMI_SANDBOX_ENABLED=true` switch. Verify `GET /api/store-preview` against that same loopback origin with `node scripts/store-sandbox-preflight.mjs <full tested SHA> sandbox`. | Quote `Loaded function store-preview`, HTTP 200, `payment.mode=sandbox`, `payment.live=false`, only designated public tokenization field present, correct runtime SHA, and isolated sandbox ledger selection `.netlify/store-sandbox-orders` on the local filesystem. Do not print the GET body. Use a fresh browser context and confirm it mounts authorized test hosted fields in a complete review after the A compatibility approval. A synthetic mode, unexpected origin, absent field, or non-isolated context stops provider submissions. If passed, run books. |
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

````

## R16-1 activation close, mode and per-step evidence

`git show 8cc2e58742d5f4a82d6e6027be0fc9fe9177fd3a:docs/launch/2026-11-30-round16-nmi-activation.md`, lines 1–80. [Original source](https://github.com/eaglevisiondigital/dustincourageous/blob/8cc2e58742d5f4a82d6e6027be0fc9fe9177fd3a/docs/launch/2026-11-30-round16-nmi-activation.md#L1-L80)

````markdown
MODE B — A authorized sandbox account, B approved scenarios and C linked-renewal method are NOT LANDED. The current isolated runtime and the eligible loopback rehearsal passed. [Presence evidence](../audits/round16-r16-1/opening.log)

# R16-1 activation close

**NOT READY FOR PRODUCTION. The site cannot take a payment.** The rehearsal recorded zero NMI calls, zero charge, and no fulfillment or Club access. This report uses the approved Store and Club amounts and the independently unset Gift Box and shirt shipping fields. [Round 16 foundation][foundation] · [David package][pack]

## Exact candidate and executed commands

Draft PR #3 remains at `e880e9da5fc385eea378bc6c108d10d1fad89d20`. The isolated activation candidate tested here is `613a87a37257c7f93a4a1226c77df5aa5241c0f5` on `r16-1`. `git merge-base --is-ancestor e880e9d 613a87a` exited 0. The Store successor retains its release copy and styling. Round 15's infrastructure was carried through `c36f132`, `2cae9bb`, `3682fcc`, and `741e980`. The R16-2-coordinated atomic claim and browser hold landed on this activation branch through `b195709` and `613a87a`. Their independent implementations correspond to `803bb1e` and `dd61e66` on the separately tested R16-2 line. [Source and ancestry output][sources] · [Independent R16-2 proof][r16-2]

- The initial locked install failed with `ENOENT: no such file or directory, mkdir '/home/agent/.npm/_cacache'`. A task-local writable cache fixed the installation. `npm ci --ignore-scripts --no-audit --no-fund --cache /workspace/work/r16-1-scratch/npm-cache` exited 0. `node scripts/build-store-preview.cjs` exited 0. `npm test` reported `tests 31`, `pass 31`, `fail 0`, `skipped 0`. [Dependencies][dependencies] · [Build and full unit transcript][unit]
- Chromium ran `docs/audits/round15-r15-1/rehearsal.mjs` against the normal browser cart/review and default Store Function on the pinned revision. The hosted SDK boundary supplied transient fixture tokens. The normal account gateway took the fixed adapter path up to the transport boundary, where the harness routed it to a private HTTP loopback fixture. The sandbox path wrote its real local filesystem ledger. The separately labeled synthetic path used the isolated Blob fixture. [Command and complete transcript][rehearsal] · [Fixture record read-back][ledger]
- Stock Netlify CLI 27.20.1 ran offline using a disposable archive of the pin. The first version command returned `ENOENT ... mkdir '/home/agent/.config/netlify'`. **DIAGNOSED-AND-FIXED** by setting writable task-local XDG configuration and cache for all CLI commands. The rerun printed `Loaded function store-preview`. The actual no-input preflight returned `HTTP 200; ... payment.mode=sandbox_unavailable; payment.live=false; public component field=ABSENT; no POST or provider calls`, and demanding configured sandbox mode correctly exited 1. `ss -ltn` showed the CLI's wildcard listener during the run and no listener after shutdown. The David package carries the isolated-machine restriction for any future authorized run. [Stock CLI evidence][offline]
- The same configured-mode preflight command was exercised independently against a read-only local HTTP fixture. It printed `public component field=PRESENT` and `Fixture assertions: exact GET count=2; fixture marker omitted; no POST or provider calls`. This checks sanitized output and validation logic for later use. [Configured preflight output fixture][preflight-fixture]

## Product and renewal outcomes

The executed transcript states `LOOPBACK REHEARSAL PASS: 5 account-path variants; 3 sandbox shipping holds with separate synthetic receipts; 3 linked fixture renewals; decline/failure/duplicate covered; actual NMI calls=0`. Every product outcome below matches R15-1's corresponding Round 15 loopback disposition. The tested revision now derives from the final PR #3 Store candidate, and the two payment guard ports ran there without changing the comparison results. Safe fixture screenshots show the [Book One receipt][book-receipt], [Club Family receipt][club-receipt] and [Gift Box quote hold][gift-hold]. [Full executed output][rehearsal] · [R15-1 comparison record][previous]

| Case | Current loopback or synthetic result | Actual authorized test-mode proof |
| --- | --- | --- |
| `BOOK1-PB` | CART 1, review visible, sandbox gate, default caller POST `201`, matched account adapter path `/payments/sale`, token-only fixture submission, server total 2298 cents and shipping 799 cents, durable `sandbox_confirmed`, receipt visible, replay 200 same order, one dispatch. | **PACK-GATED A/B** · authorized account, hosted test namespace, approved method and lookup. |
| `BOOK1-HC` | CART 1, review visible, sandbox gate, default caller POST `201`, `/payments/sale`, token-only fixture submission, total 3498 cents and shipping 1499 cents for one priority book, `sandbox_confirmed` and receipt visible, replay 200 same order, one dispatch. | **PACK-GATED A/B** · same account, scenario and lookup. |
| `GIFT-BOX` | CART 1 and review visible, quote hold, `422 sandbox_shipping_unset`, widget absent, adapter 0, records 0, receipt absent. Separate synthetic case `201 synthetic_confirmed`, 6999 cents, shipping unset, zero charge, fulfillment disabled. | **PACK-GATED A/B** plus separate DAVID approval of the isolated Gift Box quote. The production `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` remains unset. |
| `SHIRT-KIDS` | CART 1 and review visible, quote hold, `422 sandbox_shipping_unset`, widget absent, adapter 0, records 0, receipt absent. Separate synthetic case `201 synthetic_confirmed`, 1999 cents, shipping unset, zero charge, fulfillment disabled. | **PACK-GATED A/B** plus separate DAVID approval of shirt test shipping method and amount. |
| `SHIRT-ADULT` | CART 1 and review visible, quote hold, `422 sandbox_shipping_unset`, widget absent, adapter 0, records 0, receipt absent. Separate synthetic case `201 synthetic_confirmed`, 2500 cents, shipping unset, zero charge, fulfillment disabled. | **PACK-GATED A/B** plus same independent DAVID shirt quote. |
| `CLUB-CHILD` | CART 1, review visible, sandbox gate, token-only fixture adapter `/subscriptions`, `201 sandbox_confirmed`, 999 cents first and monthly, persisted first transaction and original subscription, receipt visible, replay 200 same order. The separate loopback renewal was absent pre-due and approved when due 2026-12-30 with its own transaction tied to the original order and subscription. | **PACK-GATED A/B/C** for first Sale and the independent authorized linked renewal. |
| `CLUB-FAMILY` | Same runtime outcomes at 1999 cents first and monthly. Independent fixture renewal tied to the same original order and subscription with a distinct renewal transaction and replay returning the same renewal. | **PACK-GATED A/B/C** for first Sale and independent renewal. |
| `CLUB-MINISTRY` | Same runtime outcomes at 4900 cents first and monthly. Independent fixture renewal tied to the same original order and subscription with a distinct renewal transaction and replay returning the same renewal. | **PACK-GATED A/B/C** for first Sale and independent renewal. |

All five fixture checkout receipts had zero charged and fulfillment disabled. All three recurring paths showed separate first-transaction, subscription and renewal references with Club access disabled. An actual provider renewal must be produced or observed by Sitting C's authorized mechanism and matched via its authenticated provider evidence, including original checkout and subscription, separate transaction, amount, outcome and time.

## Safety cases

| Case | Output | State |
| --- | --- | --- |
| Client-supplied price in total and in cart line | `total=400 "Send a preview request ID and a nonempty cart."; line=400 "Choose a valid item and quantity for each cart line."; adapter added=0; records added=0`. Both ordinary validation requests omit card and token data. | **REHEARSED, PACK-GATED B**. The same price validation and server pricing controls ran on the exact caller. |
| Definite decline | `402 test_payment_declined`, buyer sees “The test payment was declined. No test order was confirmed.” No paid order, subscription, access or receipt. Same submission dispatches once. | **REHEARSED, PACK-GATED A/B**. |
| Uncertain outcome and interrupted UI | `409 test_payment_unknown`, buyer sees “The test result needs review. Keep this checkout ID and check again.” Original review survives reload, controls remain locked, and no extra dispatch is made. Storage unavailable causes zero POST and zero dispatch. | **REHEARSED, PACK-GATED A/B** for approved uncertain scenario and lookup. Same-session hold on R16-2-coordinated code. |
| Concurrent same submission and completed replay | `201 confirmed + 409 processing; replay 200 same order/subscription; one adapter dispatch, one order, one subscription`. R16-2 additionally demonstrated seven losing overlaps and distinct order controls. | **REHEARSED, PACK-GATED A/B** for provider lookup. Uses both R16-2-coordinated fixes. |
| Defensive recurring response check | Equated first-charge and subscription references returned `409 test_payment_unknown` with zero confirmation or access, and same-ID replay preserved one dispatch. | **REHEARSED, PACK-GATED A/C** for real provider response contract. |

The concurrent and replay outcome matches the R15 loopback baseline verbatim. Book, tier, shipping hold, decline, unknown, interruption and renewal states also match. The tested carrier differs from R15's `64b8469` only by the new PR #3 history and agreed ports as identified above. [R15-1 comparison][previous] · [Current exact output][rehearsal]

## NMI code walk

The inherited endpoint finding covers production's former Stripe/PayPal observations in the supplied Round 15 finish excerpt. This verification follows the NMI account path only. Its static checks and fixture execution distinguish the isolated real runtime caller from the purposefully dormant production helper. [Exact source results][walk]

| Source block | What was read and what executed |
| --- | --- |
| `netlify.toml:27–36`, `scripts/store-functions/store-preview/index.mjs:82–102` | The Store draft path builds its preview and local Functions. The default Function reads trusted deployment context and local `NETLIFY_DEV`. It uses isolated sandbox disk records, separate synthetic local storage, or deploy-preview Blob storage in the corresponding context. Stock CLI loaded the default handler and the browser exercised the local and preview boundaries. |
| `index.mjs:10–28`, `nmi.mjs:26–42` | Production and branch-deploy return 404. The loopback dev gate reads `DC_NMI_SANDBOX_ENABLED`, `DC_NMI_SANDBOX_MERCHANT_ID`, `DC_NMI_SANDBOX_PRIVATE_API_KEY` and `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY`. Only the assigned public tokenization field reaches the browser in sandbox mode. The no-input gate and a configured fixture each executed. |
| `index.mjs:30–75`, `store.mjs:54–125`, `shipping.mjs:12–48` | The caller enforces request format, token shape and server-computed cents. Named merchandise shipping fields gate each affected account checkout. When a shipping quote is pending the sandbox returns 422 before claiming an order or calling a provider. The inherited synthetic suite still prices unruled multi-book priority. R16-3 limits the selector and quote on its Store branch in `e6aa017acfd347b09193bfd8233408e1bd4e3aad`. That change remains separate from this activation pin. Its server validation would reject old priority submissions before reading their records. ENGINEER owns preserving any existing review identity and reconciling its saved attempt before combining the shipping and activation seams. The activation pack covers only one priority book. [Store shipping fix](https://github.com/eaglevisiondigital/dustincourageous/commit/e6aa017acfd347b09193bfd8233408e1bd4e3aad) |
| `scripts/store-preview/store.mjs:211–357`, `scripts/store-preview/nmi-hosted-fields.mjs:3–46` | The browser mounts hosted fields only when the gate and quote are ready, uses the designated public key, and sends a token through the normal checkout with the saved review identity. The SDK scan returned `secure.nmi.com/token/inline.php`, `secure.nmi.com/token/api/create` and `secure.nmi.com/token/api/lookup`. A compatibility confirmation and genuine test key from the same merchant account gate real hosted issuance and sandbox redemption. |
| `synthetic-payment.mjs:47–97`, `local-sandbox-ledger.mjs:55–77`, `nmi.mjs:66–91` | The sandbox claims a checkout once before adapter dispatch. The server builds the request from catalog amounts and one token, and binds result persistence to the saved claim. Sale path is `/payments/sale` and recurring first Sale is `/subscriptions`. The normal browser/Function/loopback path and disk ledger executed for both. |
| `nmi.mjs:4–5,93–109,152–178` | The authorized sandbox adapter constructs a fixed `https://sandbox.nmi.com/api/v5` path and uses the matched private test field server-side. It sends JSON with a timeout, rejects redirects, maps decline, and holds malformed or uncertain results. The normal adapter constructed the intended URLs in rehearsal before transport routed them to the loopback service. Actual account dispatch and response remain PACK-GATED A/B and recurring contract C. |
| `nmi.mjs:15–24,125–150`, `index.mjs:10–17,82–102` | The separate production helper would read `DC_NMI_LIVE`, `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY` and `DC_NMI_PUBLIC_TOKENIZATION_KEY`, with its fixed `https://secure.nmi.com/api/v5` endpoint. `git grep -n createLiveNmiGateway 613a87a -- scripts ':!*.test.mjs'` returned only its definition. Unit tests exercised its transport contract with a stub. Wiring the approved guarded production caller is ENGINEER-owned live-only work. |

## One-pass status at close

The isolated engineer-side pieces for an eligible sandbox case are present and executed: default caller and browser token handoff, environment read and preflight, server price/shipping controls, bounded buyer failure states, durable claims and order/subscription read-back, and the one-pass script's evidence checklist. This branch retains Round 15's read-only preflight and exercises both missing and configured output modes. No new payment-pack field or retired pack entry was discovered. [Reissued 20-entry David package][pack]

| Ordered step | Current close and owner |
| --- | --- |
| 0. Secure session | **PACK-GATED A/B/C.** MERCHANT SIDE confirms account capabilities, exact supported test cases and lookup and the first-Sale/renewal contract. DAVID enters the three A fields through the approved local secret route, approves cases and arranges C access if needed. ENGINEER checks presence and named actor before execution. |
| 1. Isolated runtime preflight | **CODE-VERIFIED and REHEARSED.** Actual no-input stock CLI gate and scrubbed configured-mode output fixture executed. **PACK-GATED A/B** for the authorized gate, test tokenization and lookup. |
| 2. Book Sales | **REHEARSED, PACK-GATED A/B.** ENGINEER runs the two real browser cases and matches each actual provider, order and confirmation record. |
| 3. Gift Box and shirts | **REHEARSED** through the exact quote holds and separately labeled synthetic receipts. **PACK-GATED A/B**, and separate **DAVID** merchandise quote decisions are outstanding. |
| 4. Club first charges | **REHEARSED, PACK-GATED A/B/C.** ENGINEER verifies the genuine first Sale and monthly schedule against distinct order, first transaction and subscription identifiers per tier. |
| 5. Linked renewal | **REHEARSED, PACK-GATED C** plus the eligible original first charge. MERCHANT SIDE supplies the independent operation, actor, lookup and exact field mappings. ENGINEER verifies linkage and timing. |
| 6a. Price validation | **REHEARSED, PACK-GATED B** for the approved provider-mode sequence and independently eligible preflight. No provider dispatch or record on rejection. |
| 6b. Decline and uncertain failure | **REHEARSED, PACK-GATED A/B** for approved methods and authoritative result lookup. A closed browser session after uncertainty requires same-checkout reconciliation before opening a new one. |
| 6c. Duplicate and replay | **REHEARSED, PACK-GATED A/B** for authoritative provider count and linkage. The activation candidate carries both R16-2-coordinated fixes. |
| 7. Post-credential verification | **CODE-VERIFIED** for the sanitized preflight and fixture output structure. **PACK-GATED A/B/C** for actual cross-check of the storefront, Function, ledger and provider records. ENGINEER runs that verification and closes the isolated runtime afterward. |

No provider step stands PROVEN IN TEST MODE. Each unproven authorized test step has its pack entry and owner above. An eligible sandbox case can begin on the pinned isolated runtime when its genuine inputs land. Gift Box and shirts also require their independent approved test quotes. The provider-specific hosted integration remains contingent on the authorized compatibility finding.

**DIAGNOSED-AND-OWNED · live-only ENGINEER.** The prior R15 production integration remainder survives. The approved public buyer checkout must be wired to a guarded NMI caller, durable paid-order recovery and authenticated reconciliation, production fulfillment, and Club entitlement and renewal-event handling. ENGINEER also establishes the approved production secret destination and runs post-credential verification. MERCHANT SIDE supplies the production Dustin account and VAR. DAVID enters the matching production fields through that approved route and retains the live-switch word last. [Prior production-only remainder][previous] · [David package live-only sequence][pack]

[foundation]: ./2026-11-30-round16-foundation.md
````

## R16-2 independent-risk disposition, proof and landings

`git show 75b0dec049b709110b9ef3a6bc900a7aeea9dae8:docs/audits/round16-r16-2/README.md`, lines 1–39. [Original source](https://github.com/eaglevisiondigital/dustincourageous/blob/75b0dec049b709110b9ef3a6bc900a7aeea9dae8/docs/audits/round16-r16-2/README.md#L1-L39)

````markdown
Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · checkout `/workspace/work/r16-2`.

# R16-2 checkout idempotency

**The site cannot take a payment.** Executed verification was an isolated loopback rehearsal. The production integration, provider-backed test results, fulfillment and Club access remain gated. The Store base was draft PR #3 `work/dustin-store-preview` at `e880e9da5fc385eea378bc6c108d10d1fad89d20`. The tested checkout and evidence harness revision is `45a80a66da774b13a181be818a4e0f2afcb821d7`. [Build command and revision](build.txt)

## Round 15 evidence and dispositions

The Round 16 bundle records the executed Round 15 baseline as “concurrent submissions returned 201/409; a replay returned 200 with the same order/subscription; one dispatch.” The committed independent review documents the stock CLI claim issue. The Round 15 activation close documents a separate browser-interruption defect. Independent-review wording for that second defect is **NOT ESTABLISHED**. The source establishes the browser defect and its repair. The R16-1 foundation confirms both dispositions. [Round 16 foundation](https://github.com/eaglevisiondigital/dustincourageous/blob/e590e46cc3fc53014aa67d61d3f713db237a3a97/docs/launch/2026-11-30-round16-foundation.md) · [Round 15 independent review](https://github.com/eaglevisiondigital/dustincourageous/blob/cc1c64125e08b711938d12836374d484c32f1eb9/docs/audits/round15-r15-1/stock-cli-concurrency.txt) · [Round 15 activation close](https://github.com/eaglevisiondigital/dustincourageous/blob/cc1c64125e08b711938d12836374d484c32f1eb9/docs/launch/2026-11-30-round15-nmi-activation.md#checkout-interruption-and-stock-cli-duplicate-diagnosis) · [Source search](source-checks.txt)

1. **Stock Netlify Dev Blob conditional claim — DIAGNOSED-AND-FIXED for the isolated sandbox caller.** The independent review says, “The stock implementation checked record absence and later renamed a new file.” The earlier shimmed test could confirm its own atomicity while stock local Blob storage could accept overlapping first claims. The possible consequences were an extra dispatch and extra order or Club subscription under the same submission. Commit `803bb1e` carries the Round 15 fix onto this Store successor. The server now uses a private local ledger for the sandbox context. The order key is `SANDBOX-` plus the validated, normalized checkout UUID. The claim writes and syncs a complete temporary file, then uses an exclusive filesystem link to publish it under that key. The first process to publish can dispatch. Other callers read the existing claim and return pending or the recorded outcome. An immutable claim binds the result through its ETag, so restarting a Function leaves the existing pending or confirmed state authoritative. The synthetic Deploy Preview storage path remains separately scoped. [Function storage selection](../../../scripts/store-functions/store-preview/index.mjs#L85) · [Atomic publish and result binding](../../../scripts/store-functions/store-preview/local-sandbox-ledger.mjs#L26) · [Dispatch and replay enforcement](../../../scripts/store-functions/store-preview/synthetic-payment.mjs#L46)
2. **Interrupted browser submission — DIAGNOSED-AND-FIXED for the same browser session.** Round 15’s code diagnosis reads, “The former code saved the request ID before dispatch and saved the review hold only after an uncertain network result.” The ordinary same-ID replay did not exercise a reload while the first request was pending, which could leave the buyer able to change the cart and start a fresh submission. Commit `dd61e66` carries the Round 15 fix onto this successor. The browser saves the ID, cart, shipping choice and hold before checkout can dispatch. Failed storage stops the POST. Reload restores the same review and disables the controls that could create another submission. The confirmed response or a definite decline releases the hold. The independent server-side claim continues to enforce one dispatch for the retained ID. A new browser session after interruption still requires ENGINEER reconciliation with the original ledger and the authorized provider record before a new request. [Save before dispatch](../../../scripts/store-preview/store.mjs#L286) · [Restore the held review](../../../scripts/store-preview/store.mjs#L393) · [Dispatch guard](../../../scripts/store-functions/store-preview/synthetic-payment.mjs#L57)

## Executed proof

The harness ran the default Store Function over loopback HTTP, drove the ordinary browser checkout, read back actual isolated claim/result files and counted transport and subscription fixture records. The harness blocked external server requests and browser provider requests. It had no actual NMI calls. `npm test` returned `tests 31`, `pass 31`, `fail 0`, `skipped 0`. The unit suite included eight simultaneous disk-ledger attempts and a new ledger handle reading an interrupted claim with zero additional dispatches. [Browser command and full output](rehearsal.txt) · [Fixture read-back](fixture-records.json) · [Unit command and full output](unit-tests.txt)

| Proof case | Executed result |
| --- | --- |
| Concurrent identical Club submission | One initial request remained pending while seven identical requests overlapped. Winner HTTP `201`. Each of seven losing responses returned HTTP `409`, code `test_payment_pending`, text “This test checkout is still processing. Retry with the same checkout.” Read-back was `{"claims":1,"orders":1,"subscriptions":1,"fixtureSubscriptions":1,"dispatches":1}`. |
| Completed replay | HTTP `200`, identical order object and unchanged subscription ID. Read-back remained `{"claims":1,"orders":1,"subscriptions":1,"fixtureSubscriptions":1,"dispatches":1}`. |
| Distinct cart control | Independent `BOOK1-PB` and `CLUB-CHILD` carts each returned HTTP `201` with different IDs, one claim, one order and one dispatch per cart. The book had zero subscriptions. The Club cart had one persisted subscription and one fixture subscription. |
| Interrupted browser guard | Reload during a pending provider fixture preserved the original cart and ID, locked editing, additions, shipping and token controls. Same-ID replay returned HTTP `200`. Read-back was `{"claims":1,"orders":1,"subscriptions":1,"fixtureSubscriptions":1,"dispatches":1}`. With blocked browser storage, `checkout POST=0; adapter calls=0`. |

The baseline’s `201/409`, `200` replay, same order/subscription and one dispatch all held. R16 increased the overlap from two to eight requests, recorded each pending response, counted the actual ledger and fixture records, and added the distinct-cart control. The disk ledger enforces the stock CLI repair and the retained browser review covers the previously missed interruption. [Exact responses and record IDs](rehearsal.txt) · [Held review screenshot](interrupted-checkout-hold.png)

| Ordinary path and adjacent checks | Executed result and Round 15 comparison |
| --- | --- |
| Paperback `BOOK1-PB` and hardcover `BOOK1-HC` | Both HTTP `201`, `sandbox_confirmed`, receipt visible, `charge=0`, fulfillment disabled and replay HTTP `200`. Server quote totals `2298` and `3498` cents include `799` standard and `1499` priority shipping respectively. Matches R15-1. |
| Gift box and kids/adult shirts | All reached the sandbox quote hold with HTTP `422 sandbox_shipping_unset`, zero dispatch or records and no receipt. Separate synthetic checkout returned HTTP `201` and `synthetic_confirmed` with a visible receipt, shipping unset, and `charge=0` for each (`6999`, `1999`, and `2500` merchandise cents). Matches R15-1. DAVID owns the separate quote settings. |
| Child, family and ministry Club tiers | All three returned HTTP `201` with one persistent simulated order and one linked subscription per signup, receipt visible and `charge=0`. Recorded monthly amounts `999`, `1999`, and `4900` cents. Paid Club access stayed disabled as in Round 15. A real Club entitlement and provider-linked renewal remain activation work. |
| Declined Club payment | HTTP `402 test_payment_declined`, buyer saw “The test payment was declined. No test order was confirmed.” No paid order, subscription, receipt or Club access. Replay left one dispatch. Matches R15-1. |
| Client price validation | The total and line amount cases both returned HTTP `400`: “Send a preview request ID and a nonempty cart.” and “Choose a valid item and quantity for each cart line.” Added adapter calls and added ledger entries both zero. `git diff --exit-code` on tier, product-price and shipping sources exited `0` with no differences from PR #3. Matches R15-1. |

[Paperback fixture receipt](book1-pb-fixture-receipt.png) · [Club fixture receipt](club-family-fixture-receipt.png) · [Gift box quote hold](gift-box-shipping-hold.png) · [Exact browser output](rehearsal.txt) · [Price source check](source-checks.txt)

## Activation seam

The two fixes exist on this pushed `r16-2` Store successor as `803bb1e` and `dd61e66`. R16-1 carried the corresponding fixes on the `r16-1` activation candidate as `b195709` and `613a87a`. Draft PR #3’s base line `work/dustin-store-preview` was untouched by this handoff. The ENGINEER responsible for the Store and activation integration must bring the isolated activation prerequisites and then the two reviewed guards onto the chosen next Store candidate before claiming the same seam there. Paid checkout will require a transactional ledger appropriate to the deployed runtime and authorized reconciliation across interrupted sessions. Provider-backed concurrency and replay remain **PACK-GATED A/B** with merchant-side sandbox authorization and DAVID’s approved test and lookup cases. Club-linked provider verification also needs C. [R16-1 activation branch](https://github.com/eaglevisiondigital/dustincourageous/tree/r16-1) · [Store draft](https://github.com/eaglevisiondigital/dustincourageous/pull/3)
````

## R16-3 Club and Store close, including every R15-4 disposition

`git show 6ffeb688c446b28bf91e27d33d014b217aa427cb:docs/audits/round16-r16-3/README.md`, lines 1–103. [Original source](https://github.com/eaglevisiondigital/dustincourageous/blob/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/README.md#L1-L103)

````markdown
# R16-3 Club and Store verification

Production serves the marketing site from `main` at `57b37be469569b909095172de0cd5bc392a755b8`. Netlify's current deploy `6aa23a457443fc00089deafe` returned `state=ready`, `context=production`, `branch=main`, and `available_functions=[]`. The site cannot take a payment. Club merge HOLD. [Current production deploy][production]

| Line | GitHub opening head | Scope |
| --- | --- | --- |
| Club draft PR #2 | `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2` | Exercised in an isolated exact checkout. No Club application changes were needed for the checked Round 15 remainders. |
| Store draft PR #3 | `e880e9da5fc385eea378bc6c108d10d1fad89d20` | This handoff branch descends from this exact GitHub head. Its Store runtime changes end at `0fa583e02c2ba841ecbe088e983a7b55a384e3b0`. |
| Club base | `29301138b40644a9f38973048834c656b497b1a9` | `build/adventure-club-app` |
| Public `main` | `57b37be469569b909095172de0cd5bc392a755b8` | Published marketing site. |

These are the heads established by R16-1. At read-back, both PRs were open, draft and unmerged. R15-2's committed Club and Store closing record is `f330a112c68e38b810b7ae26203acc7a464776ad`. R15-4's committed completeness record is `bc0ae01bad3f7b59d27bfc4bac7669c1b62b7080`. [R16-1 foundation][foundation] · [Club PR][club-pr] · [Store PR][store-pr] · [R15-2][r15-2] · [R15-4][r15-4]

## Club acceptance package and walkthrough

**PR #2 stands DAVID-TEST-READY at `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2` on the documented exact-checkout route.** The engineering browser walkthrough used synthetic Auth, PIN, and household responses backed by no hosted account. David owns the signed-in desktop and phone walkthrough and then his separate merge word. The merge stays HELD until the walkthrough passes and David's own test pass stands complete. [Test package on PR #2][package]

`git log -1 --format=%H -- docs/audits/round6-r6-2/DAVID_TEST.md` returned `0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3`. Full content read back using `git show HEAD:docs/audits/round6-r6-2/DAVID_TEST.md`, SHA-256 `ca45430595337d301280be0d871410b6fe1eb5a52cdbf14d18d3a6160fb44e7b`. It gives the adult and child route, eight surfaces, the tier and policy checks, the exact checkout fallback and David's report format. [Full source read-back](club/source-and-package.log)

`curl -fsS -o /dev/null -w ... https://deploy-preview-2--dustincourageous.netlify.app/` returned `curl: (22) The requested URL returned error: 403` and `hosted preview HTTP 000`. The same GET against the local Vite URL returned `exact local preview HTTP 200`. The locally verified source was the detached PR #2 SHA named above. This verifies the package's fallback and leaves direct hosted acceptance to David.

| Package step | Round 16 observed result |
| --- | --- |
| Local fallback | **PASS.** “exact local preview HTTP 200.” |
| Sign in, choose Sally, lock and unlock | **PASS.** “PASS synthetic adult sign-in; Walker Family loaded”, “PASS Sally View Adventure, then Lock Kid View” and “PASS locked Kid View and synthetic PIN unlock restored Family Hub.” |
| Adventure Home | **PASS.** Sally, QA Comet and QA Nova each displayed personalized headings on the shared template and reached each document scroll limit. |
| Bible Basecamp | **PASS.** “For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind.” Memory, Devotionals, Who I Am and Prayer reached their limits. |
| My Books | **PASS.** “PASS seven Book Adventure steps.” A separate synthetic two-page digital reader opened, decoded, advanced, saved each position, displayed its page text and closed at all four widths. |
| Activities Center | **PASS.** Scripture Scramble, Puzzle, Courage Missions, Coloring and the digital coloring studio opened. |
| Scripture Scramble | **PASS.** “PASS Scripture Scramble tile, hint and verse; theme linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57)).” |
| Picture Puzzle | **PASS.** “PASS Picture Puzzle 40 pieces; selected 2 pieces to swap; theme linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57)).” The document width stayed within the viewport with the Champion workbench rendered. |
| Trophy Room | **PASS.** Selected-child Trophy Room reached each measured document limit. |
| Family Hub, membership and policies | **PASS.** Overview, child detail, Family, Groups, Events, Store, Settings, checkout return and the exact locked policy checked in each authenticated placement. “PASS Club checkout is disabled Checkout coming soon.” |

[Browser transcript](club/browser.log) · [Reader transcript](club/reader.log) · [Browser screenshots](club/screenshots)

### Membership, returns and content

Family Settings and unauthenticated family signup each rendered “Child $9.99 / month”, “Family $19.99 / month”, “Ministry or homeschool $49.00 / month” and “Paid enrollment is not open yet. Offered by Dustin Courageous LLC, DBA Dustin Courageous.” Tier cards had zero enrollment buttons. Exact bytes for Club and Store `shared/club-membership-tiers.json` matched (SHA-256 `8dabea2fe220203d9d2bc42b9aa1eea6bca44781746a83055c2bf6ab494d0841`). The shared signup fix remains at `4cac35d3eb9264b803676fae1a6e730c1cb58483`. [Source](club/source-and-package.log) · [Desktop Settings](club/screenshots/desktop-membership-tiers.jpg) · [Phone Settings](club/screenshots/phone-390-membership-tiers.jpg) · [Desktop Signup](club/screenshots/desktop-signup-tiers.jpg) · [Phone Signup](club/screenshots/phone-390-signup-tiers.jpg)

Each Club row below was read back from the original source or exact candidate Chromium. The Store insertion-point record, including the legacy mirror, and raw and rendered quotations are in the Store record. [Store returns audit](store/README.md)

| Club placement | Exact read-back |
| --- | --- |
| Root `shipping-returns.html#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Club legacy `dustin-courageous-netlify/shipping-returns.html#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Shared `shared/returns-policy.json` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Populated cart, FamilyStore | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Canceled checkout return, FamilyStore | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Orders & Fulfillment, OrderHistoryCard | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |

The targeted Club frontend search found no `Dear Jesus,` and no matches for `occult|witchcraft|sorcery|horror|haunted|possessed|jump scare|scary|nightmare|devil|satan|demon|lucifer|beelzebub`. Its prayer creation prompts use “Dear God,”. R15-4 lists the exact published-content SELECT output on the unchanged candidate, including `12` records, `0` devil-name hits, `0` occult or horror hits and `7` fear references. Its contextual review describes fear as answered with faith. This round's UI used the fixture and did not independently read hosted published rows. [Current source transcript](club/source-and-package.log) · [Prior published-content evidence][r15-4]

### Club build, recovery, and production guard

```text
$ npm test
ℹ tests 348
ℹ pass 348
ℹ fail 0
ℹ skipped 0
$ npm run build
✓ built in 1.00s
$ ./node_modules/.bin/tsc --ignoreConfig --noEmit --noCheck --noResolve --skipLibCheck --target es2022 --module esnext ../supabase/functions/*/index.ts
Edge Function syntax exit 0
```

The pinned Supabase CLI local rerun passed 14 SQL suites, 94 Auth/PostgREST checks and the post-test catalog, invariants and paused schedule verification. It recorded `RESTORE=0`, `AUTH_POSTGREST=0`, `VERIFY=0` and `STOP=0`. The exact-SHA GitHub recovery job corroborates it. Netlify config was parsed for both candidate selections. For both `netlify.toml` and `club-app/netlify.toml` the exact preview releases `dist` with the SPA rewrite, the production ignore guard exits 0, and an attempted production Club build exits 1. Main resolves to `publish = "."` and `node scripts/social-preview.cjs`. This round only read production metadata. [Checks](club/checks.log) · [Recovery](club/recovery.log) · [Config and guard output](club/source-and-package.log) · [GitHub CI build][club-build] · [GitHub CI recovery][club-recovery]

## TLC 3 and TLC 4

**TLC 3 CLOSED, re-verified.** The shared hero fix `c06b8f68c7f23d030444ff4aa373dc83b08f8aef` is in the exact Club head. Each listed screenshot was visually checked. The seven shared story heroes show “NO FEAR HERE!” in full. Activities Center keeps its distinct approved “ADVENTURE AWAITS!” banner. [Shared template fix][hero-fix]

| Hero | Desktop 1440 | Phone 390 |
| --- | --- | --- |
| Family Overview | [Desktop](club/screenshots/desktop-family-overview.jpg) | [Phone](club/screenshots/phone-390-family-overview.jpg) |
| Sally Adventure Home | [Desktop](club/screenshots/desktop-kid-home.jpg) | [Phone](club/screenshots/phone-390-kid-home.jpg) |
| QA Comet Adventure Home | [Desktop](club/screenshots/desktop-kid-personal-comet.jpg) | [Phone](club/screenshots/phone-390-kid-personal-comet.jpg) |
| QA Nova Adventure Home | [Desktop](club/screenshots/desktop-kid-personal-nova.jpg) | [Phone](club/screenshots/phone-390-kid-personal-nova.jpg) |
| Bible Basecamp | [Desktop](club/screenshots/desktop-kid-bible.jpg) | [Phone](club/screenshots/phone-390-kid-bible.jpg) |
| My Books | [Desktop](club/screenshots/desktop-kid-books.jpg) | [Phone](club/screenshots/phone-390-kid-books.jpg) |
| Trophy Room | [Desktop](club/screenshots/desktop-kid-trophies.jpg) | [Phone](club/screenshots/phone-390-kid-trophies.jpg) |
| Activities Center | [Desktop](club/screenshots/desktop-kid-activities.jpg) | [Phone](club/screenshots/phone-390-kid-activities.jpg) |

**TLC 4 CLOSED for the fixture surfaces.** All four widths reported “42 measured; zero document overflow, uncaught browser errors or console errors.” The separately exercised synthetic reader modal reached its own scroll limit at all four widths. The protected publication and David's live QA account remain outside the fixture. [Per-surface results](club/scroll-results.md) · [Round 15 baseline][r15-scroll]

## Round 15 completeness remainders

| Remainder | Round 16 disposition |
| --- | --- |
| Fictional parent checkout/Auth fixture and published Club preview | Engineering test package and three authenticated returns placements re-verified. **DIAGNOSED-AND-OWNED, DAVID** for exercising the real account; live preview URL is inaccessible from this environment. |
| Raw and legacy paperback literals | **DIAGNOSED-AND-FIXED** at `e033feba67c4e258f619f41312f21ab30e0eebab`. These literals now reflect the configured `$14.99` amount. |
| Standalone Gear and Gift Box, catalog rate display | **DIAGNOSED-AND-FIXED** at `e033feb`. The draft shows already approved prices and pending shipping before checkout. **DIAGNOSED-AND-OWNED, DAVID** for providing the rate field; `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` remains unset. |
| Priority quote and label beyond one book | **DIAGNOSED-AND-FIXED** in the synthetic Store candidate by `e6aa017acfd347b09193bfd8233408e1bd4e3aad` and `0fa583e02c2ba841ecbe088e983a7b55a384e3b0`. Standard shipping remains `$7.99 per book`; priority is `$14.99 for one book`. The server rejects ineligible new priority submissions before the synthetic store is opened. A restored multi-book test attempt with an existing reference stays held until explicit action. |
| Integration of prior held attempts with activation | **DIAGNOSED-AND-OWNED, ENGINEER R16-1** on the activation seam. Coordinate R16-1 and R16-3 changes in an authorized successor. Reconcile the original request against the historical held record before permitting a new charge or quote. The draft's synthetic browser hold does not implement real-attempt reconciliation. |
| 390px homepage horizontal overflow and clipped Club form | **DIAGNOSED-AND-FIXED** at `e033feb` in both Store draft marketing trees. Before `390/434`, after `390/390` and fully contained form. The 320/430/1440px checks also passed. |
| Main marketing copy still says Pre-Order Now, Pre-Order Book #1, Shop Books | **DIAGNOSED-AND-OWNED, ENGINEER R16-3** for a separately authorized marketing release. Both checked drafts already read Get Pre-Order Updates, Get Book #1 Updates, and Explore Books. No production publish was performed. |
| Amazon and KDP listing, Book One physical inventory | R16-4 owns checkpoint and unresolved David supply. The approval does not follow from the release date or page count. |
| Payment-readiness proof and duplicate-submission seam | **DIAGNOSED-AND-OWNED** by R16-1 and R16-2 respectively. No synthetic proof here asserts provider readiness. |

**Store Book One CLOSED.** The No-Fear Secret™, September 30, 2026. Preview displays `$14.99` paperback, `$19.99` hardcover, `$7.99` standard per book and `$14.99` priority for one book. Card and story use the navy palette at both widths. **Store Book Two CLOSED for the release-update surface.** Little Kids Can Do BIG Things Miracle™, October 30, 2026. Navy card and story at both widths, updates-only, no invented price, shipping quote or checkout SKU. The title and date checks use the committed release schedule because the original go-live list was unavailable. [Store and Book evidence](store/README.md)

**Book One print page count CLOSED, re-verified.** The authoritative committed source states 39 print interior pages. The ordered digital reader is 40 images, inclusive of its separate front cover. [Page-count closure](book-one-page-count.md)
````

## R16-3 full Store returns, legacy mirror and Books audit

`git show 6ffeb688c446b28bf91e27d33d014b217aa427cb:docs/audits/round16-r16-3/store/README.md`, lines 1–41. [Original source](https://github.com/eaglevisiondigital/dustincourageous/blob/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/store/README.md#L1-L41)

````markdown
# R16-3 Store verification

The isolated Store candidate was built and run from `0fa583e02c2ba841ecbe088e983a7b55a384e3b0`, based on GitHub PR #3 head `e880e9da5fc385eea378bc6c108d10d1fad89d20`. The previous Store engineering close and completeness findings were read from [R15-2](https://github.com/eaglevisiondigital/dustincourageous/blob/f330a112c68e38b810b7ae26203acc7a464776ad/docs/audits/round15-r15-2/README.md) and [R15-4](https://github.com/eaglevisiondigital/dustincourageous/blob/bc0ae01bad3f7b59d27bfc4bac7669c1b62b7080/docs/audits/round15-r15-4/README.md). The local checkout used the actual Store preview handler with an in-memory synthetic order store and Chromium. The draft code changes and tests are on `r16-3`. The site cannot take a payment.

The exact local Store build reported `{"commit":"0fa583e02c2ba841ecbe088e983a7b55a384e3b0"}`. `npm test` reported `ℹ tests 29`, `ℹ pass 29`, `ℹ fail 0`, and `ℹ skipped 0`. The increment from Round 15's 28 checks is the multi-book priority guard test. The repository Chromium walkthrough returned `201` on each of eight gated synthetic orders and `200` on each exact retry, with the original order, zero charge, disabled fulfillment, and literal policy on all eight records. [Build](build.log) · [Unit checks](unit.log) · [Chromium walkthrough](walkthrough.log) · [Order read-back](records.log)

The initial locked dependency install targeted the environment's default npm cache and returned `ENOENT: no such file or directory, mkdir '/home/agent/.npm/_cacache'`. Re-running `npm ci --ignore-scripts --cache /workspace/work/r16-3-store-run/npm-cache` installed 48 packages. That install and the environment's Chromium/Playwright were reused in the unchanged-lockfile final archive. [Exact candidate build](build.log)

## Returns insertions

The tracked source search checked `all sales final`, `damaged` beside `defective`, `wrong item`, `replaced or refunded`, old storefront wording, and the `returnsPolicy` and `returns-policy` identifiers. The checked-in browser/unit fixtures and the build loader reference the same text and each buyer-facing placement is itemized below. [Source search and literals](source.log) · [Browser text](browser.log) · [Eight persisted orders](records.log)

| Store insertion | Executed source or runtime result |
| --- | --- |
| Root `shipping-returns.html#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Legacy mirror `dustin-courageous-netlify/shipping-returns.html#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Source `scripts/store-functions/store-preview/returns-policy.cjs` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Generated `/store-preview/policy.html#returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| GET `/api/store-preview` `policy.returns` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Store review `#checkout-policy .store-policy-text` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Store gated receipt `#receipt-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Persisted order `returnsPolicy`, eight SKU cases | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |

**Store legacy mirror CLOSED, re-verified.** `02c141852c5d71665feffe0e977dd1546efb9b42` replaced “Shipping and return details will be published before direct website orders open. Until then, book purchases may be fulfilled through third-party retailers or publishing platforms under their applicable shipping and return policies.” with the locked text quoted separately above. The exact source and local legacy route read verbatim at 390 and 1440px. [Landing commit](https://github.com/eaglevisiondigital/dustincourageous/commit/02c141852c5d71665feffe0e977dd1546efb9b42) · [Source output](source.log)

## Book product pages and R15-4 follow-through

- **Book One CLOSED.** The built `/books.html` card reads “The No-Fear Secret™”, “September 30, 2026”, paperback `$14.99`, hardcover `$19.99`, and “Standard Book One shipping is $7.99 per book. Priority shipping for one book is $14.99.” Its card and story use `linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57))` and the card's border is `rgb(52, 119, 187)`. Book One retains its updates link and depicts Dustin standing up to fear through faith. [Desktop card](screenshots/book-1-card-1440.jpg) · [Desktop story](screenshots/book-1-story-1440.jpg) · [Phone card](screenshots/book-1-card-390.jpg) · [Phone story](screenshots/book-1-story-390.jpg)
- **Book Two CLOSED for release updates.** The built `/books.html` card reads “Little Kids Can Do BIG Things Miracle™”, “October 30, 2026” and “Get Release Updates”. It has no displayed book price, shipping quote or checkout SKU. Its card and story passed the same navy checks and its text describes prayer, listening to God, obedience and acting on a big idea. [Desktop card](screenshots/book-2-card-1440.jpg) · [Desktop story](screenshots/book-2-story-1440.jpg) · [Phone card](screenshots/book-2-card-390.jpg) · [Phone story](screenshots/book-2-story-390.jpg)

The prayers and occult/horror term scan for both source Books pages returned exit 1 and “(no matches)”. The stock and fulfillment-promise scan across the checked product routes also returned exit 1 with no matches. The Book One Store catalog `data-amazon-url` remains empty. Main and the draft preserve distinct publishing targets. [Content source checks](source.log) · [Rendered content and price checks](browser.log)

| R15-4 Store remainder | R16-3 disposition and evidence |
| --- | --- |
| Priority shipping beyond the one-book ruling | **DIAGNOSED-AND-FIXED** in `e6aa017a`. Previously the selector said “Priority book shipping · $14.99 per book” and the opening two-paperback priority quote returned `2998`. The selector now reads “Priority book shipping · $14.99 for one book”, disables priority for multiple books, and moves an invalidated selection to standard with a status announcement. Follow-up `0fa583e` preserves the saved order reference and stored state across reloads for a previously submitted multi-book priority cart. The cart hides review and disables additions until the buyer explicitly selects “Start a new test order with standard shipping”. That action prepares a standard cart without the old order ID and sends no POST. The unsent-draft control switches to standard without a POST. The server validates aggregate Book One quantity before storage or synthetic dispatch, and direct quote calculation rejects a multi-book priority request. Chromium at 390 and 1440px recorded “priority option disabled” and a two-book standard quote of `$15.98`. The one-book priority and standard quotes remained `1499` and `799` cents. No multi-book priority rate was introduced. [Browser](browser.log) · [Direct quote before/after](quotes.log) · [Regression output](unit.log) · [Phone](screenshots/two-book-standard-390.jpg) · [Restored order hold](screenshots/saved-test-order-held-390.jpg) |
| Standalone and raw paperback literals | **DIAGNOSED-AND-FIXED** in `e033feb`. `index.html`, `books.html`, and both corresponding legacy files now read the already approved `$14.99` in source, replacing `$12.99`. No catalog amount changed. The assembled Store Books page still reads paperback `$14.99` and hardcover `$19.99`. [Source](source.log) · [Browser](browser.log) |
| Gift Box and Gear standalone copy and early Gift Box shipping status | **DIAGNOSED-AND-FIXED** in `e033feb`. Gift Box “Final package pricing and ordering will be announced before the fall launch.” became “$69.99 plus shipping and handling. The shipping rate is pending approval. Website ordering is not open yet.” Gear “Retail price and ordering link will be added once production is finalized.” became “Kids’ sizes are $19.99. Adult sizes are $25.00. Website ordering is not open yet.” The preview adds “The shipping rate is pending approval.” before selection when `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` is unset. The API returned `giftBoxPerBoxCents:null`. **DIAGNOSED-AND-OWNED — DAVID** to supply the Gift Box rate. [Source](source.log) · [Browser](browser.log) · [Catalog screenshot](screenshots/gift-390.jpg) |
| Marketing phone homepage geometry | **DIAGNOSED-AND-FIXED** in `e033feb`. Root opened at document/view widths `434/390`; club form/content overflowed intrinsic grid sizes on both roots. At 390px, root and legacy both now report document width `390` and form-grid client and scroll widths `312/312`. Both roots passed exact viewport/document matching and section containment at 320, 390, 430 and 1440px. [Opening measurements](geometry-before.log) · [Final measurements](browser.log) · [Root form](screenshots/home-root-form-390.jpg) · [Legacy form](screenshots/home-legacy-form-390.jpg) |
| Main's old marketing CTA text | **DIAGNOSED-AND-OWNED — ENGINEER** for a later authorized marketing release. The static GitHub read still finds “Pre-Order Now”, “Pre-Order Book #1” and “Shop Books” at the existing `main` revision. The draft uses update-only links. [Source read-back](source.log) |

Checkout footer and API identified Dustin Courageous LLC, DBA Dustin Courageous, and the three approved monthly tiers came from the shared JSON. The API also read the Gift Box and T-shirt prices as `6999`, `1999` and `2500` cents. Live payment remained gated, and Chromium saw a disabled `Pay` control for synthetic receipts. The diff against the opening Store head returned `exit 0, no output` across `nmi.mjs`, `synthetic-payment.mjs` and `netlify.toml`. [Store browser](browser.log) · [Source diff](source.log)
````

## R16-3 TLC 4 per-surface results

`git show 6ffeb688c446b28bf91e27d33d014b217aa427cb:docs/audits/round16-r16-3/club/scroll-results.md`, lines 1–59. [Original source](https://github.com/eaglevisiondigital/dustincourageous/blob/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/club/scroll-results.md#L1-L59)

````markdown
# TLC 4 scroll matrix

Exact PR #2 head `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2`. Chromium waited for the route to stabilize, reset the scroll to zero, walked the surface in viewport-sized increments and checked that the final offset equaled the limit. Each document width equaled its viewport. The fixture used no hosted household or protected publication. Browser and console error counts were zero.

| Surface | 1440 | 320 | 390 | 430 | Result |
| --- | ---: | ---: | ---: | ---: | --- |
| family overview | 2860 | 6295 | 5751 | 5447 | PASS |
| family progress grid | 2860 | 6295 | 5751 | 5447 | PASS |
| child detail progress | 2860 | 6295 | 5751 | 5447 | PASS |
| child detail rewards | 2860 | 6295 | 5751 | 5447 | PASS |
| child detail notifications | 2860 | 6295 | 5751 | 5447 | PASS |
| child detail reading | 2860 | 6295 | 5751 | 5447 | PASS |
| membership access | 2737 | 4946 | 4300 | 4108 | PASS |
| membership privacy | 2737 | 4946 | 4300 | 4108 | PASS |
| membership referral support | 2737 | 4946 | 4300 | 4108 | PASS |
| membership settings | 2737 | 4946 | 4300 | 4108 | PASS |
| membership order history | 2737 | 4946 | 4300 | 4108 | PASS |
| membership plan | 2737 | 4946 | 4300 | 4108 | PASS |
| settings notifications | 2322 | 4345 | 3844 | 3692 | PASS |
| settings household | 2561 | 4704 | 4195 | 4029 | PASS |
| settings pin | 1995 | 3696 | 3275 | 3135 | PASS |
| family activities | 867 | 2171 | 1724 | 1655 | PASS |
| family faith | 867 | 2171 | 1724 | 1655 | PASS |
| family groups | 4 | 185 | 107 | 107 | PASS |
| family events | 4 | 88 | 37 | 37 | PASS |
| family store | 86 | 872 | 780 | 805 | PASS |
| family store catalog | 86 | 872 | 780 | 805 | PASS |
| family store cart | 349 | 1603 | 1411 | 1436 | PASS |
| kid home | 819 | 2384 | 2270 | 2147 | PASS |
| kid personal comet | 819 | 2424 | 2270 | 2147 | PASS |
| kid personal nova | 819 | 2384 | 2270 | 2147 | PASS |
| kid bible | 58 | 963 | 812 | 732 | PASS |
| bible memory | 0 | 673 | 526 | 526 | PASS |
| bible devotionals | 0 | 340 | 335 | 335 | PASS |
| bible who i am | 0 | 340 | 335 | 335 | PASS |
| bible prayer | 0 | 340 | 335 | 335 | PASS |
| kid books | 807 | 2810 | 2518 | 2319 | PASS |
| kid trophies | 773 | 2005 | 1868 | 1739 | PASS |
| kid activities | 1226 | 3823 | 3521 | 3517 | PASS |
| game scramble | 1226 | 3823 | 3521 | 3517 | PASS |
| game puzzle | 1532 | 3534 | 3455 | 3452 | PASS |
| game puzzle 40 | 1560 | 3790 | 3656 | 3633 | PASS |
| activity missions | 1340 | 4399 | 3902 | 3842 | PASS |
| activity missions shield | 1340 | 4399 | 3902 | 3842 | PASS |
| activity coloring | 1370 | 4470 | 3805 | 3815 | PASS |
| activity coloring shield | 1370 | 4470 | 3805 | 3815 | PASS |
| activity coloring studio | 2544 | 5719 | 4894 | 4903 | PASS |
| club return status | 547 | 1921 | 1681 | 1706 | PASS |

```text
phone-320 42 measured; zero document overflow, uncaught browser errors or console errors
desktop 42 measured; zero document overflow, uncaught browser errors or console errors
phone-430 42 measured; zero document overflow, uncaught browser errors or console errors
phone-390 42 measured; zero document overflow, uncaught browser errors or console errors
```

Separate reader modal test used the publicly available cover as both placeholder pages. It advanced and saved both positions, reached the modal bottom and closed at all four widths. The picture book page files were unneeded. [Reader output](reader.log)

[Full matrix output](browser.log)
````

## R16-3 Book One page-count record

`git show c173cde6e382ff7629c90d8f401264c82b672dbd:docs/audits/round16-r16-3/book-one-page-count.md`, lines 1–46. [Original source](https://github.com/eaglevisiondigital/dustincourageous/blob/c173cde6e382ff7629c90d8f401264c82b672dbd/docs/audits/round16-r16-3/book-one-page-count.md#L1-L46)

````markdown
# Book One page count

**CLOSED, re-verified.** The submitted print interior contains **39 pages**. The digital reader order contains **40 images**, including a separate front cover. The authoritative source is the committed [source preparation checkpoint][master]. It records the print master and its measured page count. The underlying PDF is kept private, and this verification used the source record's stated count.

```text
$ git show 2840e83ab26a2fc80cf62675dc9af32c7cc2f838:docs/book1/DIGITAL_EDITION_V04_SOURCE_PREPARATION.md
- Official submitted print master: `DC_Book1_KDP_Interior_FINAL_39_Pages_v04.pdf`.
- Source PDF: 39 pages, 621 x 630 points per page, 341,983,012 bytes.
- Official separately supplied front cover is reader page 1. Print back cover is book-detail/marketing-only, not a reader page.
- Final reader order has 40 pages: cover plus source PDF pages 1 through 39, unchanged.
```

```text
$ git show 5e5b97b9be7e69abe10f1c9f922bed505a4d9ad0:docs/launch/2026-11-29-round7-book-one-checkpoint.md
**CLOSED — the submitted print interior is 39 pages.**
```

| Record | Quoted wording | Disposition |
| --- | --- | --- |
| November 28 go-live list, as cited in the [Round 15 closure][r15] | “the go-live list claims Book One's interior at 40 pages” | Superseded for the print interior by the committed source record. The original go-live list remains a DAVID supply record gap. |
| [Digital reader plan][reader] | “37 raster pages” and “the 39-page KDP interior submitted for final publication” | The plan explicitly says the final master “supersedes the older 37-page production proof.” |
| [Book One activity source][activity] | “KDP interior PDF page 36 (39-page v04 master)” | Corroborates the final edition and count. |
| [Round 2 Q2 intake][r2], [Round 3 Q2 intake][r3], and [Round 4 Q2 intake][r4] | “The Round 1 H4 baseline is a 39-page interior verified on DT's side.” “Round 1 H4 recorded DT's verification of the 39-page interior.” “DT verified the interior at 39 pages.” | Corroborate the final interior and retain the KDP acceptance gate. |
| [Round 5 Q2 intake][r5], [Round 6 Q2 intake][r6], and [Round 7–14 Q2 intake][r14] | “Round 1 H4 records DT's verification of a 39-page interior.” “Round 1 H4 records DT's verification of the 39-page interior.” “Round 1 H4 recorded DT's verification of a 39-page interior.” | Carry the source count and the KDP evidence gap. |
| [Round 14 checkpoint][r14], [launch-gate inventory][r14inv], and [final record][r14close] | “The digital reader package is 40 images including the separate front cover.” “R14-3 confirmed the final 39-page master supersedes the earlier 37-page proof.” “Its recovered submitted print master is 39 pages.” | Same reconciliation as Round 15. |
| `main`, PR #2 and PR #3 product HTML and catalog sources | The current-head scan below returned no lines. | No page-count copy to correct on these lines. |

```text
$ git grep -n -i -E '(3[79]|40)[ -](interior |raster |PDF |print |reader )?(page|image)|pages.{0,15}(3[79]|40)' origin/main origin/club origin/store -- '*.html' '*catalog*' ':(exclude)docs/**'
(no matches; exit 1)
```

KDP acceptance, Amazon listing identity, Q2 delivery evidence, and physical stock are separate checkpoint fields under R16-4.

[master]: https://github.com/eaglevisiondigital/dustincourageous/blob/2840e83ab26a2fc80cf62675dc9af32c7cc2f838/docs/book1/DIGITAL_EDITION_V04_SOURCE_PREPARATION.md#L5-L11
[r15]: https://github.com/eaglevisiondigital/dustincourageous/blob/5e5b97b9be7e69abe10f1c9f922bed505a4d9ad0/docs/launch/2026-11-29-round7-book-one-checkpoint.md#book-one-page-count-closure
[reader]: https://github.com/eaglevisiondigital/dustincourageous/blob/ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2/club-app/DIGITAL_BOOK_READER.md
[activity]: https://github.com/eaglevisiondigital/dustincourageous/blob/ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2/docs/activity-zone/BOOK1_ACTIVITY_ZONE_FIRST_PLAYABLE.md
[r2]: https://github.com/eaglevisiondigital/dustincourageous/blob/948cf79ce582d8efac39fd20fdf03a8351baa768/docs/launch/2026-11-29-q2-intake-and-launch-gates.md
[r3]: https://github.com/eaglevisiondigital/dustincourageous/blob/ebdcd0c2364c4073ae87ae648d80b3723d8d9965/docs/launch/2026-11-29-q2-intake-and-launch-gates.md
[r4]: https://github.com/eaglevisiondigital/dustincourageous/blob/ab42875820ab618c93f4d6d9fedbb5fdf8e9192a/docs/launch/2026-11-29-round4-q2-intake-and-launch-gates.md
[r5]: https://github.com/eaglevisiondigital/dustincourageous/blob/a4fc5abf58a276bc82299978c35582054fec42d2/docs/launch/2026-11-29-round5-launch-week.md
[r6]: https://github.com/eaglevisiondigital/dustincourageous/blob/df61edb0fe13cfe3258c554e271d11aeb50c61a4/docs/launch/2026-11-29-round6-launch-week.md
[r14]: https://github.com/eaglevisiondigital/dustincourageous/blob/75b015e04e3043c81acbf5e473fd52e54ab6b533/docs/launch/2026-11-29-round7-book-one-checkpoint.md
[r14inv]: https://github.com/eaglevisiondigital/dustincourageous/blob/34f65eaa97c3e7f57784ce55fb983d04447175ed/docs/launch/2026-11-30-round14-launch-gate-inventory.md
[r14close]: https://github.com/eaglevisiondigital/dustincourageous/blob/9aceddb293eb063c7f739d532a2294f35ac4363c/docs/audits/round14-r14-6/README.md
````

## R16-4 checkpoint, its exact field states and the Amazon / KDP gaps

`git show 41448a4257ec6515f2d4c721b769134fa607720f:docs/launch/2026-11-29-round7-book-one-checkpoint.md`, lines 1–140. [Original source](https://github.com/eaglevisiondigital/dustincourageous/blob/41448a4257ec6515f2d4c721b769134fa607720f/docs/launch/2026-11-29-round7-book-one-checkpoint.md#L1-L140)

````markdown
# Book One inventory checkpoint and Q2 intake

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `r16-4`. Dates and deadlines use Central time.

## Round 16 checkpoint verification

**STANDING VERIFIED-ARMED** for Thursday, December 3, 2026 at 11:59 p.m. Central. The [canonical intake and checkpoint log](#thursday-december-3-checkpoint) below is the record for delivery evidence and the deadline outcome. The Round 16 work refreshed the field-by-field read-back, listing search, Store shipping checks, and mid-round intake instructions.

[Round 15's committed checkpoint][r16-r15] reads “**STANDING VERIFIED-ARMED** for Thursday, December 3, 2026 at 11:59 p.m. Central” and “**Book One items not found. Physical count blank.**” It explicitly says “Round 15 entered zero Q2 records.” Round 15 task `6b0dba57-6624-83ea-8d9e-6b4820143002` is **NOT ESTABLISHED** as a source for original task-final wording. The Round 16 bundle reproduces a finish summary that omits the itemized checkpoint. The [Round 16 foundation][r16-foundation] independently recovered the committed Round 15 results and records “**Q2 · No Round 15 arrival recorded.**” The [Round 13][r16-r13], [Round 14][r16-r14], and [Round 15][r16-r15] versions all use this same file.

The starting heads were read from GitHub with `git ls-remote origin refs/heads/main refs/pull/2/head refs/pull/3/head refs/heads/build/adventure-club-app`:

```text
29301138b40644a9f38973048834c656b497b1a9	refs/heads/build/adventure-club-app
57b37be469569b909095172de0cd5bc392a755b8	refs/heads/main
ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2	refs/pull/2/head
e880e9da5fc385eea378bc6c108d10d1fad89d20	refs/pull/3/head
```

| Canonical field | R13-3 / R14-3 / R15-3 entries | R16-4 entry and trigger |
| --- | --- | --- |
| Confirmation source | Blank | Blank pending David's order and shipment evidence and physical receipt confirmation |
| Confirmation date and time received, Central | Blank | Blank pending receipt of evidence |
| Edition or format | Blank | Blank pending reconciliation with the supplied record |
| Count ordered | Blank | Blank pending the order confirmation |
| Count shipped | Blank | Blank pending the shipment confirmation |
| Expected or actual delivery date | Blank | Blank pending delivery evidence |
| Count physically confirmed | Blank | Blank by design pending David's count in hand |
| Evidence filing location and reference | Blank | Blank pending filing of the supplied record |
| Status or flag | Blank | Blank pending the intake or deadline outcome |
| Date and time checked, Central | Blank | Blank pending the intake or deadline check |
| Missing evidence or confirmed shortfall | Blank | Blank pending the check |
| Follow-up owner | Blank | Blank in the log pending the outcome. DAVID owns supply and physical count confirmation. ENGINEER owns intake and logging. |

The read-back script loaded each historical file with `git show <sha>:docs/launch/2026-11-29-round7-book-one-checkpoint.md` and the edited canonical file. It asserted exact row labels and empty entry cells, one canonical checkpoint and Q2 intake, all three Q2 items awaiting David, both flags, the deadline, fulfillment-only hold, separate Gift Box hold, and merchant/VAR slip rule.

```text
$ python /workspace/work/r16-4-evidence/checkpoint.py worktree
PASS R13-3: 1 canonical checkpoint, 8 blank intake fields, 4 blank log fields, 3 Q2 items awaiting David
PASS R13-3: deadline, unconfirmed and shortfall flags, fulfillment-only hold, separate Gift Box hold, merchant/VAR slip
PASS R14-3: 1 canonical checkpoint, 8 blank intake fields, 4 blank log fields, 3 Q2 items awaiting David
PASS R14-3: deadline, unconfirmed and shortfall flags, fulfillment-only hold, separate Gift Box hold, merchant/VAR slip
PASS R15-3: 1 canonical checkpoint, 8 blank intake fields, 4 blank log fields, 3 Q2 items awaiting David
PASS R15-3: deadline, unconfirmed and shortfall flags, fulfillment-only hold, separate Gift Box hold, merchant/VAR slip
PASS R16-4: 1 canonical checkpoint, 8 blank intake fields, 4 blank log fields, 3 Q2 items awaiting David
PASS R16-4: deadline, unconfirmed and shortfall flags, fulfillment-only hold, separate Gift Box hold, merchant/VAR slip
$ TZ=America/Chicago date --date='2026-12-03 23:59:00' '+%A, %B %d, %Y %I:%M %p %Z'
Thursday, December 03, 2026 11:59 PM CST
```

### Inventory position and Thursday intake

**Book One items not found. Physical count blank.** The Round 16 attachment and intake scan found only the engineer bundle. The 28 inline references are Club design images. The Book One ASIN/Amazon URL, KDP Bookshelf screenshots, and 100-copy order and shipment confirmation all await David. Round 16 has entered zero Q2 records. An order confirmation, dispatch notice, or delivery estimate populates its own stage. The count stays blank until David confirms physical receipt.

```text
$ rg --files --hidden --no-ignore /workspace/attachments /workspace/library-files /workspace/shared/downloads /workspace/scratch
/workspace/attachments/307b23d4-73e9-4ea1-8fa2-92315c3ea3db/engineer-bundle-dustin-round16-20261130.md
```

- **Confirmation arrives.** DAVID supplies the 100-copy order and shipment evidence and confirms the actual physical count. ENGINEER reconciles edition and quantities, files the evidence, and updates confirmation source, date and time received in Central time, edition or format, count ordered, count shipped, expected or actual delivery date, physically confirmed count, and evidence filing location and reference in the canonical intake. ENGINEER records the outcome in its log. A verified physical count of at least 100 opens the on-hand claim and clears the inventory hold on dependent fulfillment promises. Payment activation follows the separate input pack, merchant and VAR setup, test-mode proof, and David's live-switch word.
- **Confirmation is missing at 11:59 p.m. Central on Thursday, December 3.** ENGINEER records **Book One inventory unconfirmed**, the check time, the missing evidence or count, and DAVID as the follow-up owner. DAVID supplies the 100-copy order and shipment confirmation and confirms physical receipt. If the evidence verifies fewer than 100 copies in hand, ENGINEER records **Book One inventory shortfall**, the confirmed count and the shortage. Both flags hold on-hand claims and dependent fulfillment promises. Checkout activation follows its own gates.
- **Q2 evidence arrives during Round 16.** ENGINEER enters it in the canonical intake or Q2 table in this file on `r16-4` and records the intake commit. R16-5 cites that entry from its inventory. The physical count requires David's confirmation in every case.

### Amazon and KDP listing

The committed source record describes the “Official submitted print master.” The Club reader documentation describes the interior as “submitted for final publication.” The prior Q2 record says “**Book One listing verification** — Awaiting Q2” and “The KDP 39-page master print-config flag remains open.” September 30 is the marketing Books page date for Book One. The production homepage also contains the August 31 date. Public orderability and current KDP publication and print acceptance are unestablished. The [R16-3 page-count disposition][r16-page-count] verifies 39 interior print pages and 40 reader images including the separate front cover. [Submitted master][r16-master] · [Reader documentation][r16-reader] · [Prior Q2 record][r15-q2-r3] · [Production Books][r16-main-books] · [Production homepage][r16-main-home]

- **NAMED RECORD GAP — DAVID, listing identity and public URL.** Supply the Book One ASIN and matching Amazon product URL for the intended edition.
- **NAMED RECORD GAP — DAVID, publication and public orderability.** Supply edition-specific KDP Bookshelf screenshots showing publication status and listing identity, with the matching public listing for orderability.
- **NAMED RECORD GAP — DAVID, print-configuration acceptance.** Supply edition-specific KDP Bookshelf screenshots documenting configuration and acceptance of the submitted print master.

The intake and tracked-text scan used Amazon-domain URLs, shortened Amazon URLs, populated ASIN fields and B0-format candidates. It checked the four current GitHub heads and all 17 Round 13–15 branches. Dependency lockfiles and binary PDFs were excluded from the tracked-text scan. No KDP or Amazon request was made. Listing and print evidence remain independently open while other launch work proceeds.

```text
$ python /workspace/work/r16-4-evidence/listing.py
No match refs/heads/build/adventure-club-app 29301138b40644a9f38973048834c656b497b1a9
No match refs/heads/main 57b37be469569b909095172de0cd5bc392a755b8
No match refs/pull/2/head ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2
No match refs/pull/3/head e880e9da5fc385eea378bc6c108d10d1fad89d20
No match refs/heads/r13-1/foundation-activation-pack d73544a09ada2266cdf6fc8f3c16a89e7091b178
No match refs/heads/r13-2/club-store 95a086c61fe0f2b493a08a07eb44c269eca17c89
No match refs/heads/r13-3/book-one-checkpoint 0f4252de1bd44b0fa347da6c6b6028624d1c2731
No match refs/heads/r13-4/launch-gate-inventory 570a49011f71a6625d8c3d4ac364a2c6b44c7706
No match refs/heads/r13-5/activation-rehearsal 312a71609e64fda353f028b0ce48ac570d8a3cbe
No match refs/heads/r13-6/final-verification 0f8636a6cbc53b43e8be18cf4276749e02d17f77
No match refs/heads/r14-1 e534465c15d7e221ae0a143bcee0736eb2689f2b
No match refs/heads/r14-2 80be83846eaf974cae7960f21859523924a42bf0
No match refs/heads/r14-3 75b015e04e3043c81acbf5e473fd52e54ab6b533
No match refs/heads/r14-4 34f65eaa97c3e7f57784ce55fb983d04447175ed
No match refs/heads/r14-5 62691049b33d2f59e316a7129c121e34dac6199a
No match refs/heads/r14-6 9aceddb293eb063c7f739d532a2294f35ac4363c
No match refs/heads/r15-1 cc1c64125e08b711938d12836374d484c32f1eb9
No match refs/heads/r15-2 f330a112c68e38b810b7ae26203acc7a464776ad
No match refs/heads/r15-3 5e5b97b9be7e69abe10f1c9f922bed505a4d9ad0
No match refs/heads/r15-4 bc0ae01bad3f7b59d27bfc4bac7669c1b62b7080
No match refs/heads/r15-5 bff1a5f33dfb67a56f8d81e6b08795e5bab1871a
Intake engineer-bundle-dustin-round16-20261130.md: no listing identifier or URL
$ git grep -n -F "article.dataset.amazonUrl = ''" e880e9d -- scripts/store-preview/store.mjs
e880e9d:scripts/store-preview/store.mjs:51:    if (group === 'Book One') article.dataset.amazonUrl = '';
```

### Gift Box shipping and merchant timing

DAVID owns the rate for the named and unset `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` field. Gift Box checkout holds at the shipping quote. A mixed cart keeps the configured book component and the full shipping total remains pending. The Store source rejects a pending shipping quote before payment. If merchant and VAR setup slips past Wednesday, December 2, gated Store evidence, draft Club testing support, any supplied Q2 intake, and refreshed launch records all proceed this week. Live payment activation carries forward.

Checked the exact [Store head][r16-store] with a focused Node assertion harness using the committed `readShippingConfig` and `quoteShipping` with an empty configuration. `npm test` ran the complete Store suite using local synthetic orders and stub transports. The first install failed with `ENOENT: no such file or directory, mkdir '/home/agent/.npm/_cacache'`. The resulting suite import failed with `ERR_MODULE_NOT_FOUND` for `@netlify/blobs`. **DIAGNOSED-AND-FIXED** by setting the package cache under the writable work directory, then reinstalling from the same committed lockfile and running the suite.

```text
$ git grep -n -F 'Shipping and handling must be configured before payment.' e880e9d -- scripts/store-functions/store-preview/nmi.mjs
e880e9d:scripts/store-functions/store-preview/nmi.mjs:122:        throw new Error('Shipping and handling must be configured before payment.');
$ node /workspace/work/r16-4-evidence/shipping.mjs
PASS STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS unset -> giftBoxPerBoxCents=null
PASS gift box only: [[null],null,"pending_approval"]
PASS standard mixed: [[799,null],null,"pending_approval"]
PASS priority mixed: [[1499,null],null,"pending_approval"]
PASS standard one book: [[799],799,"configured"]
PASS standard two books: [[1598],1598,"configured"]
PASS priority one book: [[1499],1499,"configured"]
$ npm ci --cache /workspace/work/r16-4-evidence/npm-cache --ignore-scripts --no-audit --no-fund
added 48 packages in 1s
$ npm --cache /workspace/work/r16-4-evidence/npm-cache test
> node --test scripts/store-functions/store-preview/*.test.mjs
✔ shipping fields follow the book ruling and leave the gift box rate unset (0.208553ms)
✔ shipping quotes distinguish book rates from pending box shipping (1.263549ms)
ℹ tests 28
ℹ pass 28
ℹ fail 0
```

[r16-r13]: https://github.com/eaglevisiondigital/dustincourageous/blob/0f4252de1bd44b0fa347da6c6b6028624d1c2731/docs/launch/2026-11-29-round7-book-one-checkpoint.md
[r16-r14]: https://github.com/eaglevisiondigital/dustincourageous/blob/75b015e04e3043c81acbf5e473fd52e54ab6b533/docs/launch/2026-11-29-round7-book-one-checkpoint.md
[r16-r15]: https://github.com/eaglevisiondigital/dustincourageous/blob/5e5b97b9be7e69abe10f1c9f922bed505a4d9ad0/docs/launch/2026-11-29-round7-book-one-checkpoint.md
[r16-foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/e590e46cc3fc53014aa67d61d3f713db237a3a97/docs/launch/2026-11-30-round16-foundation.md
[r16-page-count]: https://github.com/eaglevisiondigital/dustincourageous/blob/c173cde6e382ff7629c90d8f401264c82b672dbd/docs/audits/round16-r16-3/book-one-page-count.md
[r16-master]: https://github.com/eaglevisiondigital/dustincourageous/blob/2840e83ab26a2fc80cf62675dc9af32c7cc2f838/docs/book1/DIGITAL_EDITION_V04_SOURCE_PREPARATION.md#L5-L11
[r16-reader]: https://github.com/eaglevisiondigital/dustincourageous/blob/ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2/club-app/DIGITAL_BOOK_READER.md#L138-L145
[r16-main-books]: https://github.com/eaglevisiondigital/dustincourageous/blob/57b37be469569b909095172de0cd5bc392a755b8/books.html#L7
[r16-main-home]: https://github.com/eaglevisiondigital/dustincourageous/blob/57b37be469569b909095172de0cd5bc392a755b8/index.html#L46
[r16-store]: https://github.com/eaglevisiondigital/dustincourageous/commit/e880e9da5fc385eea378bc6c108d10d1fad89d20

````

## R16-5 independent draft checks, returns, TLC 4 and checkpoint

`git show ad81037f701d3c5c2ba9e2e58591423212f36d88:docs/audits/round16-r16-5/README.md`, lines 3–184. [Original source](https://github.com/eaglevisiondigital/dustincourageous/blob/ad81037f701d3c5c2ba9e2e58591423212f36d88/docs/audits/round16-r16-5/README.md#L3-L184)

````markdown
# Round 16 final verification

[Launch-gate inventory, verdict and complete David list][inventory]

## GitHub heads and Netlify preserve-production verification

After R16-1 through R16-4 closed, `git ls-remote origin refs/heads/main refs/heads/build/adventure-club-app refs/pull/2/head refs/pull/3/head 'refs/heads/r16-*'` and GitHub PR metadata showed the active refs below. The full command output is included with the report. The Round 16 branches are separate from existing drafts. The final self-head is read back after publication and quoted in the handoff. [Commands and output][heads] · [Round 16 foundation][foundation]

| GitHub ref | SHA and state |
| --- | --- |
| `main` | `57b37be469569b909095172de0cd5bc392a755b8`, matches the opening foundation |
| `build/adventure-club-app` | `29301138b40644a9f38973048834c656b497b1a9`, matches the opening foundation |
| Draft PR #2 | `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2`, open, draft, unmerged, matches the opening foundation |
| Draft PR #3 | `e880e9da5fc385eea378bc6c108d10d1fad89d20`, open, draft, unmerged, matches the opening foundation |
| `r16-1` | `8cc2e58742d5f4a82d6e6027be0fc9fe9177fd3a` |
| `r16-2` | `75b0dec049b709110b9ef3a6bc900a7aeea9dae8` |
| `r16-3` | `6ffeb688c446b28bf91e27d33d014b217aa427cb` |
| `r16-4` | `41448a4257ec6515f2d4c721b769134fa607720f` |

Netlify project and exact production deploy metadata selected by consequence are in the provider read-back. Deploy `6aa23a457443fc00089deafe` reports `context=production`, `state=ready`, `branch=main`, and `available_functions=[]`. The linked GitHub action checks apply to the exact open drafts. [Netlify and PR metadata][provider] · [Production deploy][production] · [Club jobs][clubci] · [Store jobs][storeci]

## Rulings ancestry

| Draft | Returns record `37aa25f56c94810abaa78fb01e10548f5b2a417b` | Navy games record `4e6c73ae9e98f143261c850ca04e11c994ed7dd5` | Effective implementation verified |
| --- | --- | --- | --- |
| PR #2 | `git merge-base --is-ancestor` exit 1 | Exit 1 | Actual returns commits `f1e6bea` and `9389ba6` and game style commits `c7d712c` and `d58e6e8` all exit 0. |
| PR #3 | Exit 1 | Exit 1 | Actual returns commit `9aa30f4` and legacy mirror `02c1418` exit 0. `git ls-tree -d --name-only <sha> club-app` returns empty. The two games belong to PR #2. |

The two named Round 3 commits are verification records. The application code entered the drafts under the listed implementation commits. [Ancestry output][static]

## Per-item verification

I ran the existing Club UI on loopback with a synthetic guardian and household, and opened public signup in a new browser context. I built the Store at the exact draft head and at the isolated R16-3 candidate, used the real preview handler with disposable storage, and restricted browser traffic to loopback. This exercised the actual rendered app and rule enforcement without provider transactions. [Club command and output][club] · [Store command and output][store] · [R16-3 candidate replay][storecandidate]

| Item | Result | Evidence and next owner |
| --- | --- | --- |
| Seller | PASS | The Club signup and Family Settings say “Offered by Dustin Courageous LLC, DBA Dustin Courageous.” The Store API and footer agree. [Club][club] · [Store][store] · [R16-3][r3] |
| Store monthly tiers | PASS | Three labels are `$9.99 / month`, `$19.99 / month`, `$49.00 / month`. [Store][store] · [Shared tier source][static] |
| Club signup | PASS | The public `/join` showed the same prices and `paid activation buttons=0`. [Club][club] · [Signup screenshot](screenshots/390-club-signup.jpg) |
| Family Settings | PASS | The signed-in test fixture showed the same prices with paid enrollment closed. [Club][club] · [R16-3][r3] |
| Gift Box price and unset quote | PASS | `GIFT-BOX $69.99`, `giftBoxPerBoxCents:null`, and “Shipping and handling Pending.” DAVID owns `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`. [Store][store] · [Review screenshot](screenshots/390-store-gift-review.png) |
| T-shirt prices | PASS | `SHIRT-KIDS $19.99`, `SHIRT-ADULT $25.00`. [Store][store] |
| Book shipping | PASS | `bookStandardPerBookCents:799`, `bookPriorityPerBookCents:1499`, `PASS two-book standard HTTP 201 cents=1598`, `PASS one-book priority HTTP 201 cents=1499`. [Store][store] |
| Multi-book priority hold on PR #3 | FAIL | ENGINEER R16-3 fixed the selector and server validation in e6aa017a, then held restored unsupported test reviews in 0fa583e on the isolated candidate. Exact PR #3 still returned HTTP 201 and 2998 cents for two priority books. Land the corrected quote and reconcile saved activation attempts when combining the Store and sandbox lines. The independent R16-3 recheck returned HTTP 400 with “Priority shipping is available only when the cart contains one book.” [Draft][store] · [R16-3 candidate][storecandidate] |
| Standalone price and pending quote parity on PR #3 | FAIL | ENGINEER R16-3 corrected standalone display parity on the isolated candidate in e033feba. Carry those labels onto the selected Store draft line before launch. [R16-3][r3] |
| Static marketing homepage at 390 pixels on PR #3 | FAIL | ENGINEER R16-3 contained the marketing grid on the isolated candidate in e033feba. The exact PR #3 homepage stayed at 390 viewport and 434 document pixels. Carry the correction to the chosen Store draft line. The independent R16-3 recheck returned 390/390. [Draft][store] · [R16-3 candidate][storecandidate] |
| Locked returns every insertion including the legacy mirror | PASS | Preserve all exact placements across both drafts. The PR #3 legacy mirror retains 02c1418. No Round 16 policy edit was required. [Exact placements below](#locked-returns-by-insertion) |
| Gated Store preview | PASS | `HTTP 201 payment_gated chargeCents=0 fulfillment=disabled Pay disabled`. [Store][store] · [R16-3][r3] |
| Book One and Book Two product pages | PASS | Book One The No-Fear Secret™ (September 30, 2026) and Book Two Little Kids Can Do BIG Things Miracle™ (October 30, 2026) passed navy card and story checks at desktop and phone widths. Book One shows the governed delivery terms. Book Two has an updates route and no checkout SKU. The committed release schedule supplied both dates. The original go-live list remains a named record gap. [R16-3][r3] |
| TLC 2 navy Scripture Scramble and Picture Puzzle | PASS | Each panel at 390 and 1440 pixels had `linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57))`, border `rgb(52, 119, 187)`, text `rgb(244, 248, 255)`. [Club][club] · [390 Scramble](screenshots/390-scripture-scramble.jpg) · [1440 Scramble](screenshots/1440-scripture-scramble.jpg) · [390 Puzzle](screenshots/390-picture-puzzle.jpg) · [1440 Puzzle](screenshots/1440-picture-puzzle.jpg) |
| TLC 3 hero sign | PASS | The shared fix c06b8f6 covers seven story heroes. R16-3 verified each full NO FEAR HERE! sign at desktop and phone widths. Activities Center shows its complete distinct ADVENTURE AWAITS! banner. The independent primary hero spot showed its complete sign at 390 and 1440 pixels. [390 primary hero](screenshots/390-kid-hero.jpg) · [1440 primary hero](screenshots/1440-kid-hero.jpg) · [R16-3][r3] |
| TLC 4 complete scroll | PASS | TLC 4 closed for 42 measured Club surfaces at each width plus the local entitled two-page reader fixture. DAVID’s approved-account acceptance is tracked separately. [Per-surface results below](#tlc-4-full-scroll) · [R16-3][scroll] |
| Club design standard and personal pages | PASS | R16-3 exercised the unchanged navy Club template, all reference pages, Sally/QA Comet/QA Nova personalization, and Family Hub. The owning report gives the tested surfaces and screenshots. [R16-3][r3] |
| Content rules | PASS | R16-3’s current frontend search found no Dear Jesus, or listed occult, horror and devil-name hits. Prayer prompts use Dear God,. The unchanged candidate’s committed prior published-content check reports 12 rows, zero devil-name or occult/horror hits and seven contextual fear references. Round 16 used the fixture for UI checks. [R16-3][r3] |
| PR #2 mobile shell at 320, 390 and 430 pixels | PASS | The exact PR #2 signed-in fixture and R16-3 full-scroll evidence establish mobile containment at 320, 390 and 430 pixels. The independent 390-pixel measurements were 390/390. [390-pixel spot][club] · [R16-3][r3] |
| PR #2 authenticated placements | PASS | Local signed-in fixture confirmed exact returns copy in populated cart, canceled checkout return and Orders & fulfillment. `Checkout coming soon` was disabled. [Club][club] · [390 cart](screenshots/390-populated-cart.jpg) · [390 checkout return](screenshots/390-checkout-return.jpg) · [390 order history](screenshots/390-order-history.jpg) · [R16-3][r3] |
| PR #2 test package | PASS | DAVID-TEST-READY on the documented exact-checkout route. The exact local GET returned 200. The separate hosted preview returned the proxy’s 403. DAVID owns the account-specific desktop and phone test, then the separate merge word. [Exact package][clubpackage] · [Read-back][static] · [R16-3][r3] |
| PR #2 restore and preserve-production guard | PASS | R16-3 ran 348 tests with 348 passed, the build and Edge Function syntax check. Fresh restore ran 14 SQL suites and 94 Auth/PostgREST checks with RESTORE=0, AUTH_POSTGREST=0, VERIFY=0 and STOP=0. Both preview configuration paths held production with ignore exit 0 and production Club build exit 1. [Club jobs][clubci] · [R16-3][r3] |
| Duplicate-submission fixes, isolated runtime | PASS | Both R16-2 controls close **DIAGNOSED-AND-FIXED** at their tested scope. The fixes are `803bb1e` and `dd61e66` on `r16-2` and `b195709` and `613a87a` on `r16-1`. [Exact proof below](#duplicate-submission-and-activation) · [R16-2][r2] |
| Duplicate-submission controls on draft PR #3 | FAIL | ENGINEER must land the guarded activation scaffolding and both reviewed fixes on the selected Store candidate. PR #3 remains at `e880e9da5fc385eea378bc6c108d10d1fad89d20`. [R16-2 seam][r2] |
| Real NMI test-mode activation proof | FAIL | ENGINEER runs authorized cases after DAVID and MERCHANT SIDE supply the applicable A/B/C entries. [R16-1 activation][activation] |
| Activation Input Pack present in final one-pass form | PASS | All 20 entries and the ordered sequence stand at `8cc2e58742d5f4a82d6e6027be0fc9fe9177fd3a`. R16-1 reported zero new or retired pack entries. The complete David list repeats the named fields and destinations only. [Pack][pack] · [Inventory][inventory] |
| Activation Input Pack inputs landed | FAIL | A authorized sandbox, B scenarios and C linked renewal are all NOT LANDED. The inventory gives the per-entry owner and secure action. [Pack][pack] · [Inventory][inventory] |
| December 3 canonical checkpoint | PASS | STANDING VERIFIED-ARMED for Thursday, December 3, 2026 at 11:59 p.m. Central. Eight intake fields, four log fields and three David-side Q2 slots were read back. Book One items not found. Physical count blank. [Canonical record][checkpoint] |
| Book One Amazon listing, KDP acceptance and physical inventory | FAIL | DAVID owns ASIN/Amazon URL, KDP Bookshelf screenshots, 100-copy order and shipment evidence and physically confirmed count. Public orderability and KDP print acceptance are unestablished. [R16-4][checkpoint] |
| Book One submitted interior page count | PASS | Closed from committed records. The submitted print interior has 39 pages. The digital file order has 40 images including the separate front cover. [R16-3][pagecount] |
| Deployed endpoint provenance | FAIL | Historic task exact path-to-response attribution is a named ENGINEER record gap. The supplied Round 15 scope was “no valid payment endpoint (Stripe 400/404, no PayPal on cart, no Stripe webhook on cart).” NMI under Eagle Vision Payments is the chartered activation route. [R16-1 foundation][foundation] |
| Payment presentation on both drafts | PASS | Store says “Live payment step is gated” and shows disabled Pay. Club says “Checkout coming soon” and paid enrollment is closed. [Store][store] · [Club][club] |
| Purchase-implying wording on production | FAIL | ENGINEER owns carrying the approved draft copy into a future authorized marketing release. Exact main source retains “Pre-Order Now.” No production action occurred in this round. [Source output][static] · [R16-3][r3] |
| Provider and draft holds | PASS | Production remains the marketing site with `available_functions=[]`. PR #2 and PR #3 remain open drafts and unmerged. [PR and provider output][provider] |

## Locked returns by insertion

Every enumerated insertion carries the wording printed in its row. No R16-5 landing commit was required. R16-3’s enumeration included the legacy mirror and the preview API, browser and persisted order surfaces. [R16-3][r3] · [Static source][static] · [Club][club] · [Store][store]

| Draft | Placement | Exact wording |
| --- | --- | --- |
| PR #2 | `shipping-returns.html` → `#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #2 | `dustin-courageous-netlify/shipping-returns.html` → `#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #2 | `shared/returns-policy.json` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #2 | `FamilyStore.tsx` → canceled checkout return | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #2 | `FamilyStore.tsx` → populated cart | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #2 | `OrderHistoryCard.tsx` → Orders & fulfillment | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 | `shipping-returns.html` → `#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 | **Legacy mirror** `dustin-courageous-netlify/shipping-returns.html` → `#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 | `scripts/store-functions/store-preview/returns-policy.cjs` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 | `scripts/store-preview/policy.html` and build insertion → `#returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 | `GET /api/store-preview` → `policy.returns` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 | `scripts/store-preview/store.mjs` → checkout review `#checkout-policy .store-policy-text` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 | `scripts/store-preview/store.mjs` → gated receipt `#receipt-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 | `scripts/store-functions/store-preview/store.mjs` → saved order `returnsPolicy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |

The PR #3 legacy mirror reads verbatim and retains the landing `02c141852c5d71665feffe0e977dd1546efb9b42`. [Legacy mirror commit](https://github.com/eaglevisiondigital/dustincourageous/commit/02c141852c5d71665feffe0e977dd1546efb9b42)

## TLC 4 full-scroll

R16-3 reported 42 surfaces at each of 1440, 320, 390 and 430 pixels with zero document overflow or browser errors. The separately entitled two-page reader fixture opened and saved both pages at all four widths. Each number below gives the reached offset and the measured end limit.

| Surface | 1440 px | 320 px | 390 px | 430 px |
| --- | --- | --- | --- | --- |
| family-overview | PASS, 2860/2860 px | PASS, 6295/6295 px | PASS, 5751/5751 px | PASS, 5447/5447 px |
| family-progress-grid | PASS, 2860/2860 px | PASS, 6295/6295 px | PASS, 5751/5751 px | PASS, 5447/5447 px |
| child-detail-progress | PASS, 2860/2860 px | PASS, 6295/6295 px | PASS, 5751/5751 px | PASS, 5447/5447 px |
| child-detail-rewards | PASS, 2860/2860 px | PASS, 6295/6295 px | PASS, 5751/5751 px | PASS, 5447/5447 px |
| child-detail-notifications | PASS, 2860/2860 px | PASS, 6295/6295 px | PASS, 5751/5751 px | PASS, 5447/5447 px |
| child-detail-reading | PASS, 2860/2860 px | PASS, 6295/6295 px | PASS, 5751/5751 px | PASS, 5447/5447 px |
| membership-access | PASS, 2737/2737 px | PASS, 4946/4946 px | PASS, 4300/4300 px | PASS, 4108/4108 px |
| membership-privacy | PASS, 2737/2737 px | PASS, 4946/4946 px | PASS, 4300/4300 px | PASS, 4108/4108 px |
| membership-referral-support | PASS, 2737/2737 px | PASS, 4946/4946 px | PASS, 4300/4300 px | PASS, 4108/4108 px |
| membership-settings | PASS, 2737/2737 px | PASS, 4946/4946 px | PASS, 4300/4300 px | PASS, 4108/4108 px |
| membership-order-history | PASS, 2737/2737 px | PASS, 4946/4946 px | PASS, 4300/4300 px | PASS, 4108/4108 px |
| membership-plan | PASS, 2737/2737 px | PASS, 4946/4946 px | PASS, 4300/4300 px | PASS, 4108/4108 px |
| settings-notifications | PASS, 2322/2322 px | PASS, 4345/4345 px | PASS, 3844/3844 px | PASS, 3692/3692 px |
| settings-household | PASS, 2561/2561 px | PASS, 4704/4704 px | PASS, 4195/4195 px | PASS, 4029/4029 px |
| settings-pin | PASS, 1995/1995 px | PASS, 3696/3696 px | PASS, 3275/3275 px | PASS, 3135/3135 px |
| family-activities | PASS, 867/867 px | PASS, 2171/2171 px | PASS, 1724/1724 px | PASS, 1655/1655 px |
| family-faith | PASS, 867/867 px | PASS, 2171/2171 px | PASS, 1724/1724 px | PASS, 1655/1655 px |
| family-groups | PASS, 4/4 px | PASS, 185/185 px | PASS, 107/107 px | PASS, 107/107 px |
| family-events | PASS, 4/4 px | PASS, 88/88 px | PASS, 37/37 px | PASS, 37/37 px |
| family-store | PASS, 86/86 px | PASS, 872/872 px | PASS, 780/780 px | PASS, 805/805 px |
| family-store-catalog | PASS, 86/86 px | PASS, 872/872 px | PASS, 780/780 px | PASS, 805/805 px |
| family-store-cart | PASS, 349/349 px | PASS, 1603/1603 px | PASS, 1411/1411 px | PASS, 1436/1436 px |
| kid-home | PASS, 819/819 px | PASS, 2384/2384 px | PASS, 2270/2270 px | PASS, 2147/2147 px |
| kid-personal-comet | PASS, 819/819 px | PASS, 2424/2424 px | PASS, 2270/2270 px | PASS, 2147/2147 px |
| kid-personal-nova | PASS, 819/819 px | PASS, 2384/2384 px | PASS, 2270/2270 px | PASS, 2147/2147 px |
| kid-bible | PASS, 58/58 px | PASS, 963/963 px | PASS, 812/812 px | PASS, 732/732 px |
| bible-memory | PASS, 0/0 px | PASS, 673/673 px | PASS, 526/526 px | PASS, 526/526 px |
| bible-devotionals | PASS, 0/0 px | PASS, 340/340 px | PASS, 335/335 px | PASS, 335/335 px |
| bible-who-i-am | PASS, 0/0 px | PASS, 340/340 px | PASS, 335/335 px | PASS, 335/335 px |
| bible-prayer | PASS, 0/0 px | PASS, 340/340 px | PASS, 335/335 px | PASS, 335/335 px |
| kid-books | PASS, 807/807 px | PASS, 2810/2810 px | PASS, 2518/2518 px | PASS, 2319/2319 px |
| kid-trophies | PASS, 773/773 px | PASS, 2005/2005 px | PASS, 1868/1868 px | PASS, 1739/1739 px |
| kid-activities | PASS, 1226/1226 px | PASS, 3823/3823 px | PASS, 3521/3521 px | PASS, 3517/3517 px |
| game-scramble | PASS, 1226/1226 px | PASS, 3823/3823 px | PASS, 3521/3521 px | PASS, 3517/3517 px |
| game-puzzle | PASS, 1532/1532 px | PASS, 3534/3534 px | PASS, 3455/3455 px | PASS, 3452/3452 px |
| game-puzzle-40 | PASS, 1560/1560 px | PASS, 3790/3790 px | PASS, 3656/3656 px | PASS, 3633/3633 px |
| activity-missions | PASS, 1340/1340 px | PASS, 4399/4399 px | PASS, 3902/3902 px | PASS, 3842/3842 px |
| activity-missions-shield | PASS, 1340/1340 px | PASS, 4399/4399 px | PASS, 3902/3902 px | PASS, 3842/3842 px |
| activity-coloring | PASS, 1370/1370 px | PASS, 4470/4470 px | PASS, 3805/3805 px | PASS, 3815/3815 px |
| activity-coloring-shield | PASS, 1370/1370 px | PASS, 4470/4470 px | PASS, 3805/3805 px | PASS, 3815/3815 px |
| activity-coloring-studio | PASS, 2544/2544 px | PASS, 5719/5719 px | PASS, 4894/4894 px | PASS, 4903/4903 px |
| club-return-status | PASS, 547/547 px | PASS, 1921/1921 px | PASS, 1681/1681 px | PASS, 1706/1706 px |
| two-page digital reader, entitled fixture | PASS, 241/241 px | PASS, 262/262 px | PASS, 222/222 px | PASS, 154/154 px |

[Owning handoff's full-scroll log][scroll]

## Duplicate submission and activation

R16-2’s loopback proof used an isolated ledger and ordinary Store caller. Concurrent identical submissions returned one HTTP `201` and seven HTTP `409 test_payment_pending` with “This test checkout is still processing. Retry with the same checkout.” Each read-back was `{"claims":1,"orders":1,"subscriptions":1,"fixtureSubscriptions":1,"dispatches":1}`. A completed replay returned HTTP `200` with the original order and subscription. The two distinct cart controls each returned HTTP `201`. A browser reload while the first review was pending retained the original checkout ID and prevented cart mutations. When storage could not persist, checkout POST and adapter calls were both zero. Decline returned HTTP 402 and both price validation cases returned HTTP 400. The suite reported `tests 31, pass 31, fail 0, skipped 0`. [Exact R16-2 record][r2]

R16-1 closed MODE B. The isolated Store and Club cases exercised the ordinary browser and Function path in a loopback rehearsal, with five account-path variants, three linked fixture renewals, three quote holds and separate synthetic receipts, and zero NMI calls. Actual provider test-mode proof awaits MERCHANT SIDE account and method approval, DAVID’s secure entry, scenarios, renewal approval and separate merchandise quotes, then ENGINEER execution and reconciliation. The exact primary runtime and test evidence are in the activation record. The provider input pack and the proof sequence each carry the current candidate pin. [Pack][pack] · [Activation][activation]

For an eligible isolated sandbox case, the normal Function and browser handoff, gate and preflight, server controls, buyer failure states, durable claim and linkage read-back are built and rehearsed. Stock CLI preflight returned HTTP 200 with sandbox_unavailable, public field ABSENT and expected configured-mode check exit 1. The configured positive output came from a read-only fixture. ENGINEER still owns combined Store shipping and saved-attempt integration, any authorized hosted compatibility change indicated by the eventual merchant evidence, and the live-only guarded public caller, durable reconciliation, fulfillment, entitlement, renewal and secret-route verification.

## Canonical Book One checkpoint and listing

STANDING VERIFIED-ARMED for Thursday, December 3, 2026 at 11:59 p.m. Central. Eight intake fields, four log fields and three David-side Q2 slots were read back. Book One items not found. Physical count blank. The verified interior has 39 pages. The digital reader contains 40 images including its separate front cover. The actual KDP print acceptance and public orderability remain DAVID supply. The attached file inventory and tracked text scan found no edition-specific listing identity or current issue evidence. [Canonical checkpoint][checkpoint] · [R16-3 page-count record][pagecount]

| Canonical entry | State |
| --- | --- |
| Confirmation source | Blank |
| Confirmation date and time received, Central | Blank |
| Edition or format | Blank |
| Count ordered | Blank |
| Count shipped | Blank |
| Expected or actual delivery date | Blank |
| Count physically confirmed | Blank pending David’s physical confirmation |
| Evidence filing location and reference | Blank |
| Status or flag | Blank until evidence intake or deadline |
| Date and time checked, Central | Blank |
| Missing evidence or confirmed shortfall | Blank |
| Follow-up owner | Blank in the outcome log. DAVID supplies the evidence and confirms count. ENGINEER records the outcome. |

The checkpoint logs `PASS R16-4: 1 canonical checkpoint, 8 blank intake fields, 4 blank log fields, 3 Q2 items awaiting David`. No second intake was created. [Exact execution][checkpoint]

## Historical record gaps

The foundation recovered all five committed Round 15 closing records, 66 previous gate rows and the complete David list. Direct read-back of the original task final returned HTTP 403. ENGINEER owns retrieval of the exact task-final responses, the independent review's original browser-risk wording and each named deployed-endpoint path when that source can be read. The executed Round 16 checks and recovered committed evidence remain cited at their verified scope. The intake contains 28 inline images and a matching 28-name bundle manifest. Individual inline filename metadata is unavailable, so only the count and manifest are established. [Foundation][foundation]

## Round 16 closing record

[Open the closing verdict, every unmet gate and its owner, and the complete David list][inventory]
````

## R16-5 launch-gate inventory

`git show ad81037f701d3c5c2ba9e2e58591423212f36d88:docs/launch/2026-11-30-round16-launch-gate-inventory.md`, lines 1–85. [Original source](https://github.com/eaglevisiondigital/dustincourageous/blob/ad81037f701d3c5c2ba9e2e58591423212f36d88/docs/launch/2026-11-30-round16-launch-gate-inventory.md#L1-L85)

````markdown
Production serves the marketing site from `main` at `57b37be469569b909095172de0cd5bc392a755b8`. Both PRs are open drafts. Round 16 merged neither draft and published no production deploy. **THE SITE CANNOT TAKE A PAYMENT.** [Production deploy][production] · [GitHub and Netlify evidence][provider]

# Round 16 launch-gate inventory

Working repository `eaglevisiondigital/dustincourageous`, remote `https://github.com/eaglevisiondigital/dustincourageous.git`, branch `r16-5`.

**72 gates · 28 READY · 44 NOT READY.** Round 15’s committed inventory had 66 gates, 24 READY and 42 NOT READY. This inventory preserves its unsettled decisions and separates signup prices, the duplicate controls, the two PR landing states and Round 16 execution evidence where they concern different surfaces. The owning handoff’s current record supports the engineer status on each row. [Round 15 inventory][r15inv] · [Round 16 verification][verification]

## Launch gates

| Gate | Verdict | Owner | Evidence and action |
| --- | --- | --- | --- |
| Sitting A · Authorized sandbox Sale and recurring capability | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Authorized NMI sandbox account's Sale and recurring features. [Activation Input Pack][pack] |
| Sitting A · `DC_NMI_SANDBOX_MERCHANT_ID` | NOT READY | DAVID | NOT LANDED. Complete the named entry at Isolated local Netlify Dev Functions environment, read by `previewPaymentGate` through `Netlify.env.get`. [Activation Input Pack][pack] |
| Sitting A · `DC_NMI_SANDBOX_PRIVATE_API_KEY` | NOT READY | DAVID | NOT LANDED. Complete the named entry at Same isolated local Functions environment. The server-side adapter uses it for the authorization header at `https://sandbox.nmi.com/api/v5`. [Activation Input Pack][pack] |
| Sitting A · `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | NOT READY | DAVID | NOT LANDED. Complete the named entry at Same local Functions environment; GET `/api/store-preview` exposes the public field as `payment.tokenizationKey` for the isolated browser component. [Activation Input Pack][pack] |
| Sitting A · Hosted-field test namespace and sandbox redemption compatibility | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Authorized test account, pinned hosted payment component and fixed sandbox REST service. This capability uses no extra environment field. [Activation Input Pack][pack] |
| Sitting B · Sandbox approval, decline and ambiguous/failure scenario methods | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Authorized sandbox account and Store hosted component; local checkout receives the component's `paymentToken`. [Activation Input Pack][pack] |
| Sitting B · Authorized provider test transaction reconciliation lookup | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Authorized NMI sandbox transaction lookup or report, then the isolated verification record with masked references. This uses no extra application environment field. [Activation Input Pack][pack] |
| Sitting B · `BOOK1-PB`, `BOOK1-HC` | NOT READY | DAVID | NOT LANDED. Complete the named entry at Existing local Store book carts and hosted checkout. [Activation Input Pack][pack] |
| Sitting B · `GIFT-BOX` | NOT READY | DAVID | NOT LANDED. Complete the named entry at Existing local Store Gift Box cart and hosted checkout. [Activation Input Pack][pack] |
| Sitting B · `SHIRT-KIDS`, `SHIRT-ADULT` | NOT READY | DAVID | NOT LANDED. Complete the named entry at Existing local Store shirt carts and hosted checkout. [Activation Input Pack][pack] |
| Sitting B · `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges | NOT READY | DAVID | NOT LANDED. Complete the named entry at Existing local Store tier carts and hosted checkout. [Activation Input Pack][pack] |
| Sitting B · Linked Club renewal per tier | NOT READY | DAVID | NOT LANDED. Complete the named entry at Internal QA plan and authorized NMI sandbox renewal operation and lookup. [Activation Input Pack][pack] |
| Sitting B · Tampered client price | NOT READY | DAVID | NOT LANDED. Complete the named entry at Normal local Store POST with a deliberately invalid client price field. [Activation Input Pack][pack] |
| Sitting B · Decline and ambiguous/failure | NOT READY | DAVID | NOT LANDED. Complete the named entry at Existing Store checkout messages and isolated attempt ledger, reconciled to the authorized provider lookup. [Activation Input Pack][pack] |
| Sitting B · Duplicate submission | NOT READY | DAVID | NOT LANDED. Complete the named entry at Existing local Store POST and its conditional sandbox ledger key. [Activation Input Pack][pack] |
| Sitting C · Card-hosted-fields first Sale and response contract | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Authorized NMI sandbox `/subscriptions` endpoint and account's card-hosted-field workflow. [Activation Input Pack][pack] |
| Sitting C · Authorized linked-renewal operation or observation plus lookup | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Authorized NMI sandbox account and subscription/transaction lookup or authenticated report. The application has no renewal-method environment field. [Activation Input Pack][pack] |
| Sitting C · Provider renewal record's distinct reference, subscription link, amount, status and time | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Provider subscription/transaction lookup or report and sanitized test case evidence. [Activation Input Pack][pack] |
| Sitting C · Secure operator access if needed | NOT READY | DAVID | NOT LANDED. Complete the named entry at Authorized NMI test account or lookup interface specified by the method. [Activation Input Pack][pack] |
| Sitting C · Original order and subscription linkage | NOT READY | ENGINEER | PENDING FIRST AUTHORIZED CHARGE. Complete the named entry at Isolated local order ledger and permitted provider lookup, with references redacted in the evidence. [Activation Input Pack][pack] |
| Production marketing hold and both draft PRs | READY | ENGINEER | Keep the published production revision and both draft reviews preserved. Netlify reports `main`, `ready`, and `available_functions=[]`. GitHub reports both PRs open and draft. [Provider read-back][provider] · [Draft and ref log][heads] |
| Approved seller display | READY | ENGINEER | Preserve Dustin Courageous LLC, DBA Dustin Courageous on Store, Club enrollment and policy surfaces. [Club browser][club] · [Store browser][store] · [R16-3][r3] |
| Store Club tiers | READY | ENGINEER | Preserve Child $9.99, Family $19.99, Ministry or Homeschool $49 monthly. [Shared source][static] · [Store browser][store] · [R16-3][r3] |
| Club signup monthly prices | READY | ENGINEER | Preserve the monthly tier terms and enrollment hold in the public signup. [Club browser][club] · [R16-3][r3] |
| Family Settings monthly prices | READY | ENGINEER | Preserve the monthly tier terms and enrollment hold in the signed-in candidate. [Club browser][club] · [R16-3][r3] |
| Gift Box price and pending shipping presentation | READY | ENGINEER | Preserve $69.99 plus shipping and handling and a visibly pending quote. [Store browser][store] · [R16-3][r3] |
| Gift Box shipping and handling rate | NOT READY | DAVID | Rule the independent Gift Box amount for `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`. Gift Box remains held at the shipping quote while it is unset. [Canonical checkpoint][checkpoint] · [Store browser][store] |
| Gift Box isolated test quote | NOT READY | DAVID | Approve separately the Gift Box test quote for the isolated Functions environment. The named Gift Box provider case remains gated. [Activation][activation] |
| T-shirt regulated prices | READY | ENGINEER | Preserve Kids $19.99 and Adult $25. [Store browser][store] · [R16-3][r3] |
| T-shirt isolated test quote | NOT READY | DAVID | Approve the shirt quote at `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` in isolated Functions. The two named shirt provider cases remain gated. [Activation][activation] |
| White T-shirt sample approval | NOT READY | DAVID | Approve the physical white T-shirt sample. [Prior committed David list][r15] · [Round 16 checkpoint][checkpoint] |
| Book shipping rates and quotes | READY | ENGINEER | Preserve $7.99 standard per book and $14.99 priority for one book. [Store browser][store] · [R16-3][r3] |
| Multi-book priority delivery terms | NOT READY | DAVID | Supply a separate priority delivery ruling if multi-book priority is wanted. Keep the existing single-book limit. [R16-3][r3] · [Prior committed inventory][r15inv] |
| Draft Store multi-book priority hold | NOT READY | ENGINEER | ENGINEER R16-3 fixed the selector and server validation in e6aa017a, then held restored unsupported test reviews in 0fa583e on the isolated candidate. Exact PR #3 still returned HTTP 201 and 2998 cents for two priority books. Land the corrected quote and reconcile saved activation attempts when combining the Store and sandbox lines. The independent R16-3 recheck returned HTTP 400 with “Priority shipping is available only when the cart contains one book.” [Exact draft spot][store] · [R16-3][r3] |
| Draft Store standalone pricing and pending-rate labels | NOT READY | ENGINEER | ENGINEER R16-3 corrected standalone display parity on the isolated candidate in e033feba. Carry those labels onto the selected Store draft line before launch. [R16-3][r3] |
| Draft Store marketing homepage containment | NOT READY | ENGINEER | ENGINEER R16-3 contained the marketing grid on the isolated candidate in e033feba. The exact PR #3 homepage stayed at 390 viewport and 434 document pixels. Carry the correction to the chosen Store draft line. The independent R16-3 recheck returned 390/390. [Exact draft spot][store] · [R16-3][r3] |
| Locked returns text | READY | DAVID | Preserve the exact approved text quoted below. [Round 16 foundation][foundation] |
| All returns placements, including PR #3 legacy mirror | READY | ENGINEER | Preserve all exact placements across both drafts. The PR #3 legacy mirror retains 02c1418. No Round 16 policy edit was required. [Enumerated exact text][verification] · [R16-3][r3] |
| PR #3 gated Store behavior | READY | ENGINEER | Keep saved test orders gated, with zero charge and fulfillment disabled. [Store browser][store] · [R16-3][r3] |
| PR #3 Book One and Book Two product pages | READY | ENGINEER | Book One The No-Fear Secret™ (September 30, 2026) and Book Two Little Kids Can Do BIG Things Miracle™ (October 30, 2026) passed navy card and story checks at desktop and phone widths. Book One shows the governed delivery terms. Book Two has an updates route and no checkout SKU. The committed release schedule supplied both dates. The original go-live list remains a named record gap. [R16-3][r3] |
| PR #2 final David test package | READY | ENGINEER | DAVID-TEST-READY on the documented exact-checkout route. The exact local GET returned 200. The separate hosted preview returned the proxy’s 403. DAVID owns the account-specific desktop and phone test, then the separate merge word. [Exact package][clubpackage] · [Source read-back][static] · [R16-3][r3] |
| PR #2 engineering walkthrough | READY | ENGINEER | The owning handoff re-walked each package step with the exact PR #2 code and synthetic account. The fixture included Sally, Kid View lock and PIN unlock, the seven book steps, both games, Family Hub and the three policy placements. DAVID owns account-specific acceptance. [R16-3][r3] |
| PR #2 authenticated payment and policy placements | READY | ENGINEER | Preserve the locked policy in the populated Club cart, canceled return and Orders & fulfillment. Keep checkout disabled. [Club browser][club] · [R16-3][r3] |
| PR #2 mobile shell at 320, 390 and 430 pixels | READY | ENGINEER | The exact PR #2 signed-in fixture and R16-3 full-scroll evidence establish mobile containment at 320, 390 and 430 pixels. The independent 390-pixel measurements were 390/390. [390-pixel spot][club] · [R16-3][r3] |
| PR #2 full checks, restoration and preserve-production guard | READY | ENGINEER | R16-3 ran 348 tests with 348 passed, the build and Edge Function syntax check. Fresh restore ran 14 SQL suites and 94 Auth/PostgREST checks with RESTORE=0, AUTH_POSTGREST=0, VERIFY=0 and STOP=0. Both preview configuration paths held production with ignore exit 0 and production Club build exit 1. [R16-3][r3] · [Exact PR #2 job run][clubci] |
| Club signed-in acceptance walkthrough | NOT READY | DAVID | Run the package on desktop and phone with the existing approved adult account and Family PIN. Record exact candidate SHA, route and per-surface result. [Exact package][clubpackage] · [R16-3][r3] |
| Club merge decision | NOT READY | DAVID | Give the separate merge word after the Club walkthrough passes and David’s signed-in test is complete. The Club merge remains HELD. [Draft PR #2][pr2] · [R16-3][r3] |
| TLC 2 navy game panels | READY | ENGINEER | Preserve the shared navy style on Scripture Scramble and Picture Puzzle in the Club tree. [Desktop and phone browser evidence][verification] · [Ancestry][static] |
| TLC 3 shared hero text | READY | ENGINEER | The shared fix c06b8f6 covers seven story heroes. R16-3 verified each full NO FEAR HERE! sign at desktop and phone widths. Activities Center shows its complete distinct ADVENTURE AWAITS! banner. The independent primary hero spot showed its complete sign at 390 and 1440 pixels. [Primary hero images][verification] · [R16-3][r3] |
| TLC 4 kid and Family Hub full-scroll | READY | ENGINEER | TLC 4 closed for 42 measured Club surfaces at each width plus the local entitled two-page reader fixture. DAVID’s approved-account acceptance is tracked separately. [Full-scroll record][scroll] · [R16-3][r3] |
| Club visual design standard | READY | ENGINEER | R16-3 exercised the unchanged navy Club template, all reference pages, Sally/QA Comet/QA Nova personalization, and Family Hub. The owning report gives the tested surfaces and screenshots. [R16-3][r3] |
| Published content rules | READY | ENGINEER | R16-3’s current frontend search found no Dear Jesus, or listed occult, horror and devil-name hits. Prayer prompts use Dear God,. The unchanged candidate’s committed prior published-content check reports 12 rows, zero devil-name or occult/horror hits and seven contextual fear references. Round 16 used the fixture for UI checks. [R16-3][r3] |
| Production marketing copy and honesty | NOT READY | ENGINEER | Carry the corrected draft copy into an authorized marketing release. Main still contains the Pre-Order Now label despite the payment hold. [Production source read-back][static] · [R16-3][r3] |
| Payment presentation and disabled controls on both drafts | READY | ENGINEER | Keep the disabled Store Pay action, no paid Club enrollment and disabled Club checkout. [Club browser][club] · [Store browser][store] · [R16-3][r3] |
| December 3 canonical checkpoint | READY | ENGINEER | STANDING VERIFIED-ARMED for Thursday, December 3, 2026 at 11:59 p.m. Central. Eight intake fields, four log fields and three David-side Q2 slots were read back. Book One items not found. Physical count blank. [Canonical checkpoint][checkpoint] |
| Book One 100-copy physical inventory | NOT READY | DAVID | Confirm physical receipt and count. Verified physical receipt of at least 100 clears on-hand claims and related fulfillment promises. [Canonical checkpoint][checkpoint] |
| Book One submitted print interior page count | READY | ENGINEER | Closed from committed records. The submitted print interior has 39 pages. The digital file order has 40 images including the separate front cover. [R16-3 page-count evidence][pagecount] |
| Q2 Book One ASIN or Amazon listing URL | NOT READY | DAVID | Supply an edition-matched ASIN or Amazon listing URL when available. This does not delay checkout activation. [Canonical checkpoint][checkpoint] |
| Q2 edition-specific KDP Bookshelf screenshots | NOT READY | DAVID | Supply the KDP Bookshelf screenshots when available. Print acceptance stays unestablished. This does not delay checkout activation. [Canonical checkpoint][checkpoint] |
| Q2 100-copy order and shipment evidence | NOT READY | DAVID | Supply the order and shipment evidence when available for canonical checkpoint intake. Confirm physical count separately. This does not delay checkout activation. [Canonical checkpoint][checkpoint] |
| Stock Netlify Dev Blob conditional claim | READY | ENGINEER | DIAGNOSED-AND-FIXED on the isolated sandbox caller. Retain the atomic disk claim in 803bb1e on r16-2 and b195709 on r16-1. [R16-2 proof][r2] · [R16-1 activation][activation] |
| Interrupted browser submission | READY | ENGINEER | DIAGNOSED-AND-FIXED for same-session interruption. Retain the review hold in dd61e66 on r16-2 and 613a87a on r16-1. [R16-2 proof][r2] · [R16-1 activation][activation] |
| Reviewed guard landing on draft PR #3 | NOT READY | ENGINEER | Land the isolated activation prerequisites and both proven guards onto the selected Store candidate after preserving held-review identity and reconciling legacy priority submissions. [R16-2 proof][r2] · [R16-1 activation][activation] |
| Production and closed-session reconciliation | NOT READY | ENGINEER | Establish transactional deployed order storage and authorized same-checkout recovery in future cross-session and ambiguous provider outcomes. [R16-2 proof][r2] · [R16-1 activation][activation] |
| Dustin Courageous merchant account and VAR | NOT READY | MERCHANT SIDE | Establish the account and VAR under Eagle Vision Payments and provide the approved credential entry route. [Activation Input Pack][pack] · [Canonical checkpoint][checkpoint] |
| Guarded Store production runtime and secret destination | NOT READY | ENGINEER | Wire the approved public Store and Club buyer caller to the guarded production NMI helper, durable paid-order recovery, authenticated reconciliation, fulfillment, entitlement and renewal-event integrations. Prepare the approved production Functions secret route. [R16-1 live-path evidence][activation] |
| Secure production credential entry | NOT READY | DAVID | After merchant, VAR, runtime and secure destination readiness, enter `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY`, and `DC_NMI_PUBLIC_TOKENIZATION_KEY` directly through the approved production Functions secret route. [Activation Input Pack][pack] |
| Isolated sandbox startup and rehearsal | READY | ENGINEER | MODE B ran the isolated normal caller at 613a87a. Unit suite 31 passed, five account-path fixtures, three merchandise quote holds and separate synthetic receipts, three linked fixture renewals, zero actual NMI calls. [R16-1 activation][activation] |
| Authorized provider test-mode proof | NOT READY | ENGINEER | Run the approved account and scenarios through the ordinary candidate checkout after the relevant A/B/C entries and product quotes land. Reconcile the actual NMI outcomes. [R16-1 activation][activation] |
| Post-credential sandbox reconciliation | NOT READY | ENGINEER | Compare isolated Functions, browser, ledger, approved provider lookup and linked renewal evidence for each permitted test, then terminate the isolated secret session. [R16-1 activation][activation] |
| Post-credential production verification | NOT READY | ENGINEER | Verify secure field presence, guarded routing, durable order reconciliation, paid fulfillment, Club access and renewal safeguards before David’s live-switch word. [R16-1 live-path evidence][activation] |
| Live-switch word, last | NOT READY | DAVID | Give separate explicit authorization for `DC_NMI_LIVE` after provider proof, merchant setup, secure entry and engineering verification stand complete. [Activation Input Pack][pack] |

````

## R16-5 closing statement and complete David list as issued

`git show ad81037f701d3c5c2ba9e2e58591423212f36d88:docs/launch/2026-11-30-round16-launch-gate-inventory.md`, lines 115–235. [Original source](https://github.com/eaglevisiondigital/dustincourageous/blob/ad81037f701d3c5c2ba9e2e58591423212f36d88/docs/launch/2026-11-30-round16-launch-gate-inventory.md#L115-L235)

````markdown
## Round closing statement

**NOT READY FOR PRODUCTION because the site cannot take a payment.**

R16-1 closed MODE B. The isolated Store and Club cases exercised the ordinary browser and Function path in a loopback rehearsal, with five account-path variants, three linked fixture renewals, three quote holds and separate synthetic receipts, and zero NMI calls. Actual provider test-mode proof awaits MERCHANT SIDE account and method approval, DAVID’s secure entry, scenarios, renewal approval and separate merchandise quotes, then ENGINEER execution and reconciliation. The following entries list each unresolved gate with its owner. [Round 16 activation record][activation] · [Round 16 duplicate proof][r2]

### ENGINEER

- **Sitting C · Original order and subscription linkage.** PENDING FIRST AUTHORIZED CHARGE. Complete the named entry at Isolated local order ledger and permitted provider lookup, with references redacted in the evidence.
- **Draft Store multi-book priority hold.** ENGINEER R16-3 fixed the selector and server validation in e6aa017a, then held restored unsupported test reviews in 0fa583e on the isolated candidate. Exact PR #3 still returned HTTP 201 and 2998 cents for two priority books. Land the corrected quote and reconcile saved activation attempts when combining the Store and sandbox lines. The independent R16-3 recheck returned HTTP 400 with “Priority shipping is available only when the cart contains one book.”
- **Draft Store standalone pricing and pending-rate labels.** ENGINEER R16-3 corrected standalone display parity on the isolated candidate in e033feba. Carry those labels onto the selected Store draft line before launch.
- **Draft Store marketing homepage containment.** ENGINEER R16-3 contained the marketing grid on the isolated candidate in e033feba. The exact PR #3 homepage stayed at 390 viewport and 434 document pixels. Carry the correction to the chosen Store draft line. The independent R16-3 recheck returned 390/390.
- **Production marketing copy and honesty.** Carry the corrected draft copy into an authorized marketing release. Main still contains the Pre-Order Now label despite the payment hold.
- **Reviewed guard landing on draft PR #3.** Land the isolated activation prerequisites and both proven guards onto the selected Store candidate after preserving held-review identity and reconciling legacy priority submissions.
- **Production and closed-session reconciliation.** Establish transactional deployed order storage and authorized same-checkout recovery in future cross-session and ambiguous provider outcomes.
- **Guarded Store production runtime and secret destination.** Wire the approved public Store and Club buyer caller to the guarded production NMI helper, durable paid-order recovery, authenticated reconciliation, fulfillment, entitlement and renewal-event integrations. Prepare the approved production Functions secret route.
- **Authorized provider test-mode proof.** Run the approved account and scenarios through the ordinary candidate checkout after the relevant A/B/C entries and product quotes land. Reconcile the actual NMI outcomes.
- **Post-credential sandbox reconciliation.** Compare isolated Functions, browser, ledger, approved provider lookup and linked renewal evidence for each permitted test, then terminate the isolated secret session.
- **Post-credential production verification.** Verify secure field presence, guarded routing, durable order reconciliation, paid fulfillment, Club access and renewal safeguards before David’s live-switch word.

### DAVID

- **Sitting A · `DC_NMI_SANDBOX_MERCHANT_ID`.** NOT LANDED. Complete the named entry at Isolated local Netlify Dev Functions environment, read by `previewPaymentGate` through `Netlify.env.get`.
- **Sitting A · `DC_NMI_SANDBOX_PRIVATE_API_KEY`.** NOT LANDED. Complete the named entry at Same isolated local Functions environment. The server-side adapter uses it for the authorization header at `https://sandbox.nmi.com/api/v5`.
- **Sitting A · `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY`.** NOT LANDED. Complete the named entry at Same local Functions environment; GET `/api/store-preview` exposes the public field as `payment.tokenizationKey` for the isolated browser component.
- **Sitting B · `BOOK1-PB`, `BOOK1-HC`.** NOT LANDED. Complete the named entry at Existing local Store book carts and hosted checkout.
- **Sitting B · `GIFT-BOX`.** NOT LANDED. Complete the named entry at Existing local Store Gift Box cart and hosted checkout.
- **Sitting B · `SHIRT-KIDS`, `SHIRT-ADULT`.** NOT LANDED. Complete the named entry at Existing local Store shirt carts and hosted checkout.
- **Sitting B · `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges.** NOT LANDED. Complete the named entry at Existing local Store tier carts and hosted checkout.
- **Sitting B · Linked Club renewal per tier.** NOT LANDED. Complete the named entry at Internal QA plan and authorized NMI sandbox renewal operation and lookup.
- **Sitting B · Tampered client price.** NOT LANDED. Complete the named entry at Normal local Store POST with a deliberately invalid client price field.
- **Sitting B · Decline and ambiguous/failure.** NOT LANDED. Complete the named entry at Existing Store checkout messages and isolated attempt ledger, reconciled to the authorized provider lookup.
- **Sitting B · Duplicate submission.** NOT LANDED. Complete the named entry at Existing local Store POST and its conditional sandbox ledger key.
- **Sitting C · Secure operator access if needed.** NOT LANDED. Complete the named entry at Authorized NMI test account or lookup interface specified by the method.
- **Gift Box shipping and handling rate.** Rule the independent Gift Box amount for `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`. Gift Box remains held at the shipping quote while it is unset.
- **Gift Box isolated test quote.** Approve separately the Gift Box test quote for the isolated Functions environment. The named Gift Box provider case remains gated.
- **T-shirt isolated test quote.** Approve the shirt quote at `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` in isolated Functions. The two named shirt provider cases remain gated.
- **White T-shirt sample approval.** Approve the physical white T-shirt sample.
- **Multi-book priority delivery terms.** Supply a separate priority delivery ruling if multi-book priority is wanted. Keep the existing single-book limit.
- **Club signed-in acceptance walkthrough.** Run the package on desktop and phone with the existing approved adult account and Family PIN. Record exact candidate SHA, route and per-surface result.
- **Club merge decision.** Give the separate merge word after the Club walkthrough passes and David’s signed-in test is complete. The Club merge remains HELD.
- **Book One 100-copy physical inventory.** Confirm physical receipt and count. Verified physical receipt of at least 100 clears on-hand claims and related fulfillment promises.
- **Q2 Book One ASIN or Amazon listing URL.** Supply an edition-matched ASIN or Amazon listing URL when available. This does not delay checkout activation.
- **Q2 edition-specific KDP Bookshelf screenshots.** Supply the KDP Bookshelf screenshots when available. Print acceptance stays unestablished. This does not delay checkout activation.
- **Q2 100-copy order and shipment evidence.** Supply the order and shipment evidence when available for canonical checkpoint intake. Confirm physical count separately. This does not delay checkout activation.
- **Secure production credential entry.** After merchant, VAR, runtime and secure destination readiness, enter `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY`, and `DC_NMI_PUBLIC_TOKENIZATION_KEY` directly through the approved production Functions secret route.
- **Live-switch word, last.** Give separate explicit authorization for `DC_NMI_LIVE` after provider proof, merchant setup, secure entry and engineering verification stand complete.

### MERCHANT SIDE

- **Sitting A · Authorized sandbox Sale and recurring capability.** NOT LANDED. Complete the named entry at Authorized NMI sandbox account's Sale and recurring features.
- **Sitting A · Hosted-field test namespace and sandbox redemption compatibility.** NOT LANDED. Complete the named entry at Authorized test account, pinned hosted payment component and fixed sandbox REST service. This capability uses no extra environment field.
- **Sitting B · Sandbox approval, decline and ambiguous/failure scenario methods.** NOT LANDED. Complete the named entry at Authorized sandbox account and Store hosted component; local checkout receives the component's `paymentToken`.
- **Sitting B · Authorized provider test transaction reconciliation lookup.** NOT LANDED. Complete the named entry at Authorized NMI sandbox transaction lookup or report, then the isolated verification record with masked references. This uses no extra application environment field.
- **Sitting C · Card-hosted-fields first Sale and response contract.** NOT LANDED. Complete the named entry at Authorized NMI sandbox `/subscriptions` endpoint and account's card-hosted-field workflow.
- **Sitting C · Authorized linked-renewal operation or observation plus lookup.** NOT LANDED. Complete the named entry at Authorized NMI sandbox account and subscription/transaction lookup or authenticated report. The application has no renewal-method environment field.
- **Sitting C · Provider renewal record's distinct reference, subscription link, amount, status and time.** NOT LANDED. Complete the named entry at Provider subscription/transaction lookup or report and sanitized test case evidence.
- **Dustin Courageous merchant account and VAR.** Establish the account and VAR under Eagle Vision Payments and provide the approved credential entry route.

## Complete David list

Decided items carry forward. The seller is Dustin Courageous LLC, DBA Dustin Courageous. The Gift Box contains the approved pictured contents at $69.99 plus shipping and handling. Club tiers are $9.99 Child, $19.99 Family and $49 Ministry or Homeschool monthly. T-shirts are $19.99 Kids and $25 Adult. Book shipping is $7.99 standard per book and $14.99 priority for one book. The returns wording is locked.

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

### A. Activation Input Pack and merchant setup

**A NOT LANDED · B NOT LANDED · C NOT LANDED.** After MERCHANT SIDE provides the authorized account and methods, David can complete the owner actions in one short session.

1. **A · DAVID.** Confirm the authorized Eagle Vision Payments sandbox account supports one-time Sales, recurring Sales and redeemable hosted test issuance for the same account. Enter the three named sandbox fields directly through the approved masked prompt or secret store for the isolated Netlify Dev Functions process.
2. **B · DAVID.** Approve or amend the named scenarios in the internal QA plan with the permitted lookup actor and method. Approve independent product and tier tests with their governed shipping selections, first and linked-renewal Club charges, and price validation, decline, ambiguity and duplicate safety cases. MERCHANT SIDE establishes the approved provider mechanisms and lookup.
3. **C · DAVID.** Approve the supplied first-charge and linked-renewal operation in the internal QA plan and arrange secure operator access if the method requires it. MERCHANT SIDE supplies the first-Sale reference contract, independent renewal operation or observation, authorized lookup and evidence-field mappings.

| Sitting | Owner | Field or operational input | Destination | Landing |
| --- | --- | --- | --- | --- |
| A | MERCHANT SIDE | Authorized sandbox Sale and recurring capability | Authorized NMI sandbox account's Sale and recurring features. | NOT LANDED |
| A | DAVID | `DC_NMI_SANDBOX_MERCHANT_ID` | Isolated local Netlify Dev Functions environment, read by `previewPaymentGate` through `Netlify.env.get`. | NOT LANDED |
| A | DAVID | `DC_NMI_SANDBOX_PRIVATE_API_KEY` | Same isolated local Functions environment. The server-side adapter uses it for the authorization header at `https://sandbox.nmi.com/api/v5`. | NOT LANDED |
| A | DAVID | `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | Same local Functions environment; GET `/api/store-preview` exposes the public field as `payment.tokenizationKey` for the isolated browser component. | NOT LANDED |
| A | MERCHANT SIDE | Hosted-field test namespace and sandbox redemption compatibility | Authorized test account, pinned hosted payment component and fixed sandbox REST service. This capability uses no extra environment field. | NOT LANDED |
| B | MERCHANT SIDE | Sandbox approval, decline and ambiguous/failure scenario methods | Authorized sandbox account and Store hosted component; local checkout receives the component's `paymentToken`. | NOT LANDED |
| B | MERCHANT SIDE | Authorized provider test transaction reconciliation lookup | Authorized NMI sandbox transaction lookup or report, then the isolated verification record with masked references. This uses no extra application environment field. | NOT LANDED |
| B | DAVID | `BOOK1-PB`, `BOOK1-HC` | Existing local Store book carts and hosted checkout. | NOT LANDED |
| B | DAVID | `GIFT-BOX` | Existing local Store Gift Box cart and hosted checkout. | NOT LANDED |
| B | DAVID | `SHIRT-KIDS`, `SHIRT-ADULT` | Existing local Store shirt carts and hosted checkout. | NOT LANDED |
| B | DAVID | `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges | Existing local Store tier carts and hosted checkout. | NOT LANDED |
| B | DAVID | Linked Club renewal per tier | Internal QA plan and authorized NMI sandbox renewal operation and lookup. | NOT LANDED |
| B | DAVID | Tampered client price | Normal local Store POST with a deliberately invalid client price field. | NOT LANDED |
| B | DAVID | Decline and ambiguous/failure | Existing Store checkout messages and isolated attempt ledger, reconciled to the authorized provider lookup. | NOT LANDED |
| B | DAVID | Duplicate submission | Existing local Store POST and its conditional sandbox ledger key. | NOT LANDED |
| C | MERCHANT SIDE | Card-hosted-fields first Sale and response contract | Authorized NMI sandbox `/subscriptions` endpoint and account's card-hosted-field workflow. | NOT LANDED |
| C | MERCHANT SIDE | Authorized linked-renewal operation or observation plus lookup | Authorized NMI sandbox account and subscription/transaction lookup or authenticated report. The application has no renewal-method environment field. | NOT LANDED |
| C | MERCHANT SIDE | Provider renewal record's distinct reference, subscription link, amount, status and time | Provider subscription/transaction lookup or report and sanitized test case evidence. | NOT LANDED |
| C | DAVID | Secure operator access if needed | Authorized NMI test account or lookup interface specified by the method. | NOT LANDED |
| C | ENGINEER | Original order and subscription linkage | Isolated local order ledger and permitted provider lookup, with references redacted in the evidence. | PENDING FIRST AUTHORIZED CHARGE |

**MERCHANT SIDE** establishes the production account and VAR. **DAVID** enters `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY`, and `DC_NMI_PUBLIC_TOKENIZATION_KEY` through the approved production Functions secret route after account, runtime and route readiness. Only presence and destination are recorded. [Activation Input Pack][pack]

### B. Gift Box shipping and merchandise

- **DAVID.** Rule the separate Gift Box shipping and handling amount for `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` and approve the independent isolated test quote. The rate is visibly unset, so the Gift Box quote remains held.
- **DAVID.** Supply the multi-book priority rate only if the option is needed. The authorized priority rate covers one book.
- **DAVID.** Approve the shirt test quote for `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` and approve the physical white T-shirt sample.

### C. Club signed-in test and merge decision

1. **DAVID.** Use the exact candidate at `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2` and documented route. Complete the account-specific desktop and phone walkthrough on the approved adult account with the existing Family PIN and record the results. [Exact test package][clubpackage]
2. **DAVID.** Issue the separate merge word only after the walkthrough passes and the signed-in test stands complete. The Club merge remains HELD. [Draft PR #2][pr2]

### D. Q2 supply when available

- **DAVID.** Supply Book One’s edition-matched ASIN or Amazon listing URL.
- **DAVID.** Supply edition-specific KDP Bookshelf screenshots.
- **DAVID.** Supply the 100-copy order and shipment confirmation and the verified physical receipt count. ENGINEER records it at the authoritative checkpoint. The Q2 supply is separate from checkout activation. [Canonical intake][checkpoint]

The committed Round 15 list was recovered. Its separately quoted merchandise shipping actions, optional multi-book priority ruling, white T-shirt sample, physical count, production secure entry and each approval carry forward. No David-facing item was dropped. [Round 15 David list][r15] · [Foundation excerpts][foundation]

### E. Live-switch word

**DAVID · LAST.** Give separate explicit authorization for `DC_NMI_LIVE` after the authorized test-mode proof, production account and VAR setup, secure entry, and the engineer’s post-credential verification all stand complete. [Activation Input Pack][pack]

````
