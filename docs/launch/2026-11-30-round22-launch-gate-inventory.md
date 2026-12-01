Production serves the marketing site from `main` at `57b37be469569b909095172de0cd5bc392a755b8`, with `available_functions:[]`. Both PRs remain open drafts. Nothing merged and nothing was published to production in Round 22. **THE SITE CANNOT TAKE A PAYMENT.** [GitHub and Netlify read-back][heads]

# Round 22 launch-gate inventory

**34 READY / 38 NOT READY, of 72 gates.** NOT READY owner split **7 ENGINEER / 23 DAVID / 8 MERCHANT SIDE**. R22-1 reconciled all 72 Round 21 names and their dispositions. No gate was added, removed or reassigned. Five ENGINEER gates moved from NOT READY to READY after the Store changes reached the precise draft PR #3 head and were tested there. [Foundation][foundation] · [Line-by-line comparison][comparison] · [R22-2 closing table][gates]

| Changed gate | Round 21 | Round 22 | New evidence |
| --- | --- | --- | --- |
| Gift Box shipping and handling rate | NOT READY (ENGINEER) | READY (ENGINEER) | Exact deployed preview code carries and locally quotes `1500`, `2299`, and `4500` cents. [Rates][shipping] · [R22-2][gates] |
| Draft Store multi-book priority hold | NOT READY (ENGINEER) | READY (ENGINEER) | Exact PR #3 returned HTTP `400` for two priority books. Standard and single-book priority quotes and original replay passed. [Store fixture][store] · [R22-2][gates] |
| Draft Store standalone pricing and pending-rate labels | NOT READY (ENGINEER) | READY (ENGINEER) | Root and mirror pricing copy displays the ruled Gift Box and shirt figures and states website ordering is held. [Store fixture][store] · [R22-2][gates] |
| Draft Store marketing homepage containment | NOT READY (ENGINEER) | READY (ENGINEER) | Exact PR #3 rendered `390/390` in the fresh check. R22-2 checked both trees at four widths. [Store fixture][store] · [R22-2][gates] |
| Reviewed guard landing on draft PR #3 | NOT READY (ENGINEER) | READY (ENGINEER) | GitHub and the ready hosted deploy preview both identify `512be6123f688b9cb82915f9d20aeadec6311198`. The landed revision's isolated overlap, interruption and replay evidence passed. [R22-2][gates] · [Provider read-back][heads] |

## Launch gates

| Gate | Round 21 verdict | Round 21 owner | Round 22 verdict | Round 22 owner | Round 22 evidence and next action |
| --- | --- | --- | --- | --- | --- |
| Sitting A · Authorized sandbox Sale and recurring capability | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | NOT LANDED. Destination is Authorized NMI sandbox account's Sale and recurring features. [R22-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting A · `DC_NMI_SANDBOX_MERCHANT_ID` | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Destination is Isolated local Netlify Dev Functions environment, read by `previewPaymentGate` through `Netlify.env.get`. [R22-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting A · `DC_NMI_SANDBOX_PRIVATE_API_KEY` | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Destination is Same isolated local Functions environment. The server-side adapter uses it for the authorization header at `https://sandbox.nmi.com/api/v5`. [R22-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting A · `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Destination is Same local Functions environment; GET `/api/store-preview` exposes the public field as `payment.tokenizationKey` for the isolated browser component. [R22-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting A · Hosted-field test namespace and sandbox redemption compatibility | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | NOT LANDED. Destination is Authorized test account, pinned hosted payment component and fixed sandbox REST service. This capability uses no extra environment field. [R22-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · Sandbox approval, decline and ambiguous/failure scenario methods | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | NOT LANDED. Destination is Authorized sandbox account and Store hosted component; local checkout receives the component's `paymentToken`. [R22-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · Authorized provider test transaction reconciliation lookup | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | NOT LANDED. Destination is Authorized NMI sandbox transaction lookup or report, then the isolated verification record with masked references. This uses no extra application environment field. [R22-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · `BOOK1-PB`, `BOOK1-HC` | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Destination is Existing local Store book carts and hosted checkout. [R22-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · `GIFT-BOX` | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Destination is Existing local Store Gift Box cart and hosted checkout. [R22-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · `SHIRT-KIDS`, `SHIRT-ADULT` | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Destination is Existing local Store shirt carts and hosted checkout. [R22-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Destination is Existing local Store tier carts and hosted checkout. [R22-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · Linked Club renewal per tier | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Destination is Internal QA plan and authorized NMI sandbox renewal operation and lookup. [R22-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · Tampered client price | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Destination is Normal local Store POST with a deliberately invalid client price field. [R22-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · Decline and ambiguous/failure | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Destination is Existing Store checkout messages and isolated attempt ledger, reconciled to the authorized provider lookup. [R22-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · Duplicate submission | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Destination is Existing local Store POST and its conditional sandbox ledger key. [R22-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting C · Card-hosted-fields first Sale and response contract | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | NOT LANDED. Destination is Authorized NMI sandbox `/subscriptions` endpoint and account's card-hosted-field workflow. [R22-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting C · Authorized linked-renewal operation or observation plus lookup | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | NOT LANDED. Destination is Authorized NMI sandbox account and subscription/transaction lookup or authenticated report. The application has no renewal-method environment field. [R22-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting C · Provider renewal record's distinct reference, subscription link, amount, status and time | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | NOT LANDED. Destination is Provider subscription/transaction lookup or report and sanitized test case evidence. [R22-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting C · Secure operator access if needed | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Destination is Authorized NMI test account or lookup interface specified by the method. [R22-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting C · Original order and subscription linkage | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED. Execution belongs to activation engineering after the genuinely authorized first charge and renewal method. Correlate the original order, first provider transaction, subscription and distinct linked renewal against authoritative provider lookup. [R22-2][gates] · [R22-3][activation] |
| Production marketing hold and both draft PRs | READY | ENGINEER | READY | ENGINEER | Both GitHub PRs are open drafts and unmerged. Netlify reports production main at `57b37be` with `available_functions:[]`. [GitHub and Netlify][heads] · [R22-4][merge] |
| Approved seller display | READY | ENGINEER | READY | ENGINEER | The exact Store API and footer and exact Club signup and Family Settings display Dustin Courageous LLC, DBA Dustin Courageous. [Store][store] · [Club][club] |
| Store Club tiers | READY | ENGINEER | READY | ENGINEER | Exact Store browser output lists `$9.99 / month`, `$19.99 / month` and `$49.00 / month`. [Store][store] |
| Club signup monthly prices | READY | ENGINEER | READY | ENGINEER | Exact Club signup rendered all three monthly prices and held paid enrollment. [Club][club] |
| Family Settings monthly prices | READY | ENGINEER | READY | ENGINEER | Exact Club guardian fixture rendered all three monthly prices and held paid enrollment. [Club][club] |
| Gift Box price and pending shipping presentation | READY | ENGINEER | READY | ENGINEER | The exact Store catalog and standalone page display $69.99 plus shipping and handling. The separate rate gate is now configured on this draft. Test order controls remain gated. [Store fixture][store] · [R22-2][gates] |
| Gift Box shipping and handling rate | NOT READY | ENGINEER | READY | ENGINEER | RULED AND CONFIGURED on exact PR #3 `512be61` and the isolated activation line. The standard/priority/overnight figures read back as `1500/2299/4500` cents. [Rates][shipping] · [R22-2][gates] |
| Gift Box isolated test quote | READY | DAVID | READY | DAVID | RULED AND CONFIGURED. The three isolated quotes return `1500/2299/4500` cents. The independent Sitting B case approval stays open. [Rates][shipping] · [R22-3][activation] |
| T-shirt regulated prices | READY | ENGINEER | READY | ENGINEER | Exact draft catalog and standalone page show kids $19.99 and adults $25.00. [Store fixture][store] · [R22-2][gates] |
| T-shirt isolated test quote | NOT READY | DAVID | NOT READY | DAVID | Approve the isolated test quote using `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` in isolated Functions. The two approved-shirt Sale cases depend on a complete quote and the applicable pack prerequisites. [R22-3][activation] · [Pack][pack] |
| White T-shirt sample approval | NOT READY | DAVID | NOT READY | DAVID | Approve the physical white T-shirt sample. [Pack][pack] · [R22-1][foundation] |
| Book shipping rates and quotes | READY | ENGINEER | READY | ENGINEER | Exact PR #3 returns `1598` cents for two standard books and `1499` for one priority book. The separate multiple-book priority request is held. [Store fixture][store] |
| Multi-book priority delivery terms | NOT READY | DAVID | NOT READY | DAVID | Provide a separate priority delivery ruling if multi-book priority is wanted. The ruled limit is one book. [R22-1][foundation] · [Pack][pack] |
| Draft Store multi-book priority hold | NOT READY | ENGINEER | READY | ENGINEER | Exact PR #3 `512be61` rejects two priority books with HTTP `400` and retains both approved standard and single-book priority quotes. R22-2 verified historical replay on the landed revision. [Store fixture][store] · [R22-2][gates] |
| Draft Store standalone pricing and pending-rate labels | NOT READY | ENGINEER | READY | ENGINEER | PR #3 `512be61` renders the ruled Gift Box and shirt prices in both root and mirror trees, with website ordering held. [Store fixture][store] · [R22-2][gates] |
| Draft Store marketing homepage containment | NOT READY | ENGINEER | READY | ENGINEER | Exact PR #3 `512be61` fits 390px at `390/390`. R22-2 verified both trees at 320, 390, 430 and 1440px on the landed revision. [Store fixture][store] · [R22-2][gates] |
| Locked returns text | READY | DAVID | READY | DAVID | Exact locked text read back from both drafts and their HTML policy points without variation. [Returns][returns] |
| All returns placements, including PR #3 legacy mirror | READY | ENGINEER | READY | ENGINEER | All 14 scoped wording reads agree, including the exact PR #3 legacy mirror. [Per-point returns output][returns] |
| PR #3 gated Store behavior | READY | ENGINEER | READY | ENGINEER | Exact Store fixture returned HTTP `201 payment_gated`, zero charge, Pay disabled and fulfillment disabled. [Store][store] |
| PR #3 Book One and Book Two product pages | READY | ENGINEER | READY | ENGINEER | Exact PR #3 card and story checks passed at 1440 and 390 pixels. Book Two is release-updates only. [Store][store] · [R22-1][foundation] |
| PR #2 final David test package | READY | ENGINEER | READY | ENGINEER | R22-4 read back the exact committed package and verified the exact-checkout fallback. [R22-4][merge] · [Package][package] |
| PR #2 engineering walkthrough | READY | ENGINEER | READY | ENGINEER | R22-4 establishes Step One DAVID-TEST-READY with its per-step evidence on the exact head. David’s signed-in acceptance is separate. [R22-4][merge] · [Club][club] |
| PR #2 authenticated payment and policy placements | READY | ENGINEER | READY | ENGINEER | Guardian fixture verified Orders & Fulfillment, populated Family Store cart and the canceled checkout return with Checkout coming soon disabled. [Club][club] · [R22-4][merge] |
| PR #2 mobile shell at 320, 390 and 430 pixels | READY | ENGINEER | READY | ENGINEER | The per-width local fixtures record 42 measured surfaces with zero document overflow. [R21 browser outputs][verification] |
| PR #2 full checks, restoration and preserve-production guard | READY | ENGINEER | READY | ENGINEER | R22-4 read back restoration and Netlify production guards. Local exact-head Club checks returned 348 passing tests and a successful build. [R22-4][merge] · [R21 checks][verification] |
| Club signed-in acceptance walkthrough | NOT READY | DAVID | NOT READY | DAVID | Run the exact candidate package with the existing approved adult account and Family PIN on desktop and phone. Record candidate SHA, route and per-surface result. [R22-4][merge] |
| Club merge decision | NOT READY | DAVID | NOT READY | DAVID | Give the separate merge word after the engineer walkthrough and David’s own signed-in acceptance stand complete. Merge remains HELD. [R22-4][merge] |
| TLC 2 navy game panels | READY | ENGINEER | READY | ENGINEER | Both games displayed navy and accepted the expected controls on exact PR #2 at desktop and phone widths. PR #3 contains no Club game component. [Ancestry and screenshots][verification] |
| TLC 3 shared hero text | READY | ENGINEER | READY | ENGINEER | Exact head contains `c06b8f6`. R22-1 established complete shared sign rendering and the separate Activities Center sign. Current desktop and 390px screenshots preserve both. [R22-1][foundation] · [Screenshots][verification] |
| TLC 4 kid and Family Hub full-scroll | READY | ENGINEER | READY | ENGINEER | Local exact-head runs measured 42 surface scroll limits at 320, 390, 430 and 1440 pixels. The separate entitled two-page reader also reached its scroll limit. [R21 checks][verification] · [R22-4][merge] |
| Club visual design standard | READY | ENGINEER | READY | ENGINEER | The exact PR #2 shared template retains the Sally home standard and fixture personalization. Q1 transport limits are in R22-1. [R22-1][foundation] · [Club][club] |
| Published content rules | READY | ENGINEER | READY | ENGINEER | Source scan and representative authenticated page checks passed the scoped content review. The published-record inventory and app decision-text fidelity are accounted for in the verification. [Content][verification] · [R22-1][foundation] |
| Production marketing copy and honesty | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED. Exact production main retains `Pre-Order Now` in 25 tracked HTML paths. Apply the checked marketing copy patch through the authorized release and verify the deployed output. [Exact source][static] · [R22-2][gates] |
| Payment presentation and disabled controls on both drafts | READY | ENGINEER | READY | ENGINEER | Store preview returns zero-charge gated payment with Pay disabled. Club displays Checkout coming soon and retains paid-enrollment hold. [Store][store] · [Club][club] |
| December 3 canonical checkpoint | READY | ENGINEER | READY | ENGINEER | Canonical checkpoint is armed for Thursday, December 3, 2026 at 23:59 CT. Count and evidence intake remain blank. [R21 checkpoint][checkpoint] · [R22-1][foundation] |
| Book One 100-copy physical inventory | NOT READY | DAVID | NOT READY | DAVID | Confirm physical receipt and count. Verified receipt of at least 100 clears the on-hand claim and dependent fulfillment promises. [R22-1][foundation] · [Canonical checkpoint][checkpoint] |
| Book One submitted print interior page count | READY | ENGINEER | READY | ENGINEER | Submitted interior source states 39 pages. Digital reader order is 40 images including the cover. Edition-specific KDP acceptance remains open, separately. [Print source][print] · [R22-1][foundation] |
| Q2 Book One ASIN or Amazon listing URL | NOT READY | DAVID | NOT READY | DAVID | Send Book One’s edition-matched ASIN or Amazon listing URL when available. Checkout activation has its own gates. [R22-1][foundation] · [Canonical checkpoint][checkpoint] |
| Q2 edition-specific KDP Bookshelf screenshots | NOT READY | DAVID | NOT READY | DAVID | Send edition-specific KDP Bookshelf screenshots when available. KDP acceptance remains unestablished. [R22-1][foundation] · [Canonical checkpoint][checkpoint] |
| Q2 100-copy order and shipment evidence | NOT READY | DAVID | NOT READY | DAVID | Send 100-copy order and shipment confirmation for canonical intake and confirm receipt/count separately. [R22-1][foundation] · [Canonical checkpoint][checkpoint] |
| Stock Netlify Dev Blob conditional claim | READY | ENGINEER | READY | ENGINEER | Isolated rehearsal retained one dispatch, one original order and one subscription under concurrent checkouts and original replay. Exact-draft guard landing is tracked separately. [R22-2][gates] · [R22-3][activation] |
| Interrupted browser submission | READY | ENGINEER | READY | ENGINEER | Isolated same-session browser hold and original replay passed. Production and closed-session reconciliation are tracked separately. [R22-2][gates] · [R22-3][activation] |
| Reviewed guard landing on draft PR #3 | NOT READY | ENGINEER | READY | ENGINEER | Confirmed at exact GitHub PR #3 `512be61`. R22-2 verified concurrent claim, browser interruption and replay on the landed code in isolated rehearsal, and GitHub and Netlify verified the exact draft revision. [R22-2][gates] · [R22-3][activation] · [GitHub and Netlify][heads] |
| Production and closed-session reconciliation | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED. The local closed-session worker evidence does not establish deployed buyer ownership or authoritative provider lookup. Establish approved durable records, buyer-bound recovery and verified cross-worker reconciliation. [R22-2][gates] · [Risk evidence][risks] |
| Dustin Courageous merchant account and VAR | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | Set up the Dustin Courageous merchant account and VAR under Eagle Vision Payments and establish the approved production credential route. [R22-3][activation] · [R22-1][foundation] |
| Guarded Store production runtime and secret destination | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED. Establish the approved guarded production Functions destination and durable payment, order, fulfillment, entitlement and renewal paths on an isolated candidate. Production is the marketing deployment. [R22-2][gates] · [Current deployment][heads] |
| Secure production credential entry | NOT READY | DAVID | NOT READY | DAVID | After MERCHANT SIDE completes the account/VAR and ENGINEER verifies runtime and destination, enter `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY` and `DC_NMI_PUBLIC_TOKENIZATION_KEY` directly into approved production Functions secrets. [Pack][pack] · [R22-3][activation] |
| Isolated sandbox startup and rehearsal | READY | ENGINEER | READY | ENGINEER | R22-3 executed the isolated normal caller and loopback. Genuine provider evidence remains separately gated. [R22-3][activation] |
| Authorized provider test-mode proof | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED. Activation engineering runs each eligible case through the normal caller and confirms provider outcomes when the authorized sandbox account and case approvals land. [R22-2][gates] · [R22-3][activation] |
| Post-credential sandbox reconciliation | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED. Once eligible inputs land, reconcile browser, Functions, ledger, provider and linked-renewal results, then close secure injection. [R22-2][gates] · [R22-3][activation] |
| Post-credential production verification | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED. After account and VAR setup and secure credential entry, verify the guarded caller, approved secret destination, production reconciliation, fulfillment, authenticated recovery, entitlement and renewal. [R22-2][gates] · [R22-3][activation] |
| Live-switch word, last | NOT READY | DAVID | NOT READY | DAVID | Issue the separate `DC_NMI_LIVE` word last, after authorized proof, merchant setup, secure entry and engineering checks. [Pack][pack] · [R22-3][activation] |

## December 3 checkpoint, Book One, and KDP

**STANDING VERIFIED-ARMED** for Thursday, December 3, 2026 at **23:59 CT**. **Book One items not found. Physical count blank.** The canonical checkpoint is the only record for intake and the deadline outcome. No intake record shows arrival as established by R22-1’s intake and committed record read-back. [Canonical record][checkpoint] · [R22-1][foundation]

| Canonical field | Current state | Trigger |
| --- | --- | --- |
| Confirmation source | Blank | David’s order and shipment evidence and physical receipt confirmation |
| Confirmation date and time received, Central | Blank | Receipt of evidence |
| Edition or format | Blank | Reconciliation with supplied evidence |
| Count ordered | Blank | Order confirmation |
| Count shipped | Blank | Shipment confirmation |
| Expected or actual delivery date | Blank | Delivery evidence |
| Count physically confirmed | Blank | David’s physical count confirmation |
| Evidence filing location and reference | Blank | Filing the supplied evidence |
| Status or flag | Blank | Intake or deadline outcome |
| Date and time checked, Central | Blank | Intake or deadline check |
| Missing evidence or confirmed shortfall | Blank | Check outcome |
| Follow-up owner | Blank | Outcome entry. DAVID owns receipt and count evidence, ENGINEER owns intake and logging. |

When David supplies shipment evidence or confirms receipt, ENGINEER reconciles edition and quantities and adds the evidence to the canonical intake and log. At least 100 verified physically clears the on-hand claim and dependent fulfillment promises. If no evidence arrives by the armed deadline, ENGINEER logs `Book One inventory unconfirmed`, check time, missing proof and DAVID as follow-up owner. If the verified count falls below 100, ENGINEER logs `Book One inventory shortfall`, the count and shortage. Checkout activation has its own gates. [Canonical intake instructions][checkpoint]

Authoritative committed source verifies the submitted print interior at 39 pages. The digital reader order is 40 images including the separate cover. Edition-specific Amazon identity, public orderability, KDP publication and print-configuration acceptance await Q2. `article.dataset.amazonUrl = ''` on the current Store tracked source. The historical November 28 go-live-list original is a named DAVID supply record gap separate from the established master/reader distinction. [Print source][print] · [R22-1][foundation] · [Current source and checkpoint read-back][targeted]

## Activation position and durable checkout

**FORM AWAITING.** The authorized NMI sandbox account (A), approved payment scenarios (B), linked-renewal method (C), and production merchant account and VAR are each **NOT LANDED**. Original order and subscription linkage is **PENDING FIRST AUTHORIZED CHARGE**. R22-3 records zero NMI calls and zero steps PROVEN IN TEST MODE. The isolated execution pin was `91f436295b71418cff4cf538303a59e437826777`. Eight account-path cases, three linked-renewal fixtures and two shirt holds with separate synthetic receipts were rehearsed. The scoped isolated build has zero engineer-only prerequisites left before genuine inputs land. Provider confirmation about hosted-field compatibility can still identify an integration dependency. [R22-3][activation] · [One-pass pack][pack]

| Order | Current code and rehearsal state | Real test-mode remainder |
| --- | --- | --- |
| 0 · Secure entry | **PACK-GATED.** All three sandbox fields are absent. Account authority, case approvals and linked method are open. | **A/B/C. MERCHANT SIDE** confirms authority and compatibility and supplies matched fields, approved mechanisms, lookups and renewal method. **DAVID** enters the fields through the secure route, approves the case matrix and linked method and arranges authorized operator access. |
| 1 · Isolated normal runtime preflight | **CODE-VERIFIED and REHEARSED.** Stock `HTTP 200 sandbox_unavailable; payment.live=false; public component field=ABSENT`. Required configured-mode assertion exit `1`. Separate read-only fixture `sandbox; payment.live=false; public component field=PRESENT`. | **PACK-GATED** by A's matched fields, capabilities and hosted-field sandbox redemption compatibility, and B's authorized lookup. **ENGINEER** then checks the genuine environment and compatible hosted-field path. |
| 2 · Book One paperback, standard | **REHEARSED.** `cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/payments/sale auth+token only; server cents=2298; shipping cents=799; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch`. [Fixture receipt][activation] | **PACK-GATED** by A and B's paperback approval, Sale method and lookup. **DAVID** approves, **MERCHANT SIDE** authorizes and **ENGINEER** reconciles the original order. |
| 2 · Book One hardcover, priority | **REHEARSED.** Same chain as paperback with `server cents=3498; shipping cents=1499`. | **PACK-GATED** by A and B's hardcover approval, Sale method and lookup. Same owners as paperback. |
| 3 · Gift Box, standard | **REHEARSED.** `cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/payments/sale auth+token only; server cents=8499; shipping cents=1500; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch`. [Fixture receipt][activation] | **PACK-GATED** by A and B's Gift Box approval, Sale method and lookup. **DAVID** approves each case, **MERCHANT SIDE** authorizes and **ENGINEER** reconciles the original orders. |
| 3 · Gift Box, priority | **REHEARSED.** Same chain as standard with `server cents=9298; shipping cents=2299`. [Fixture receipt][activation] | **PACK-GATED** by A and B, same owners as standard. |
| 3 · Gift Box, overnight | **REHEARSED.** Same chain as standard with `server cents=11499; shipping cents=4500`. [Fixture receipt][activation] | **PACK-GATED** by A and B, same owners as standard. |
| 3 · Kids shirt | **REHEARSED.** `cart=1; review=visible; sandbox quote hold; default caller POST=422 sandbox_shipping_unset; token widget=absent; adapter=0; records=0; receipt=absent`. Separate synthetic case `POST=201; adapter=synthetic sale token; record=synthetic_confirmed; merchandise cents=1999; shipping=unset; quote incomplete; synthetic receipt=visible; charge=0; fulfillment=disabled; account adapter=0`. | **PACK-GATED** by A and B's shirt approval, Sale and lookup. Separate quote **DIAGNOSED-AND-OWNED** by **DAVID** for `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS`. The approved quote and **MERCHANT SIDE** Sale and lookup authorization let **ENGINEER** run the case. |
| 3 · Adult shirt | **REHEARSED.** Same `422 sandbox_shipping_unset` hold as kids shirt. Separate synthetic case followed the same chain with `merchandise cents=2500`. | **PACK-GATED** by A/B and the separate DAVID-owned quote as for kids shirt. |
| 4 · Club first charges | **REHEARSED.** Child, family and ministry each returned `cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/subscriptions auth+token only`. Server and monthly cents `999`, `1999`, `4900`, respectively. Each recorded `sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch` with distinct first-charge and subscription references persisted. [Family fixture receipt][activation] | **PACK-GATED** by A, B's tier approvals, and C's first-Sale contract. **MERCHANT SIDE** confirms first Sale and distinct references, **DAVID** approves tiers and **ENGINEER** correlates original orders. |
| 5 · Linked renewal per tier | **REHEARSED.** Each tier at its stated monthly cents returned `loopback HTTP renewal pre-due=none, due=approved; linked order/subscription/first transaction; distinct renewal transaction; replay same renewal; Club access disabled`. | **PACK-GATED** by the genuine first charges and C's independent provider renewal operation or observation, authorized actor, lookup and mappings for the distinct renewal transaction and original subscription, amount, status and time. **MERCHANT SIDE** supplies the method, **DAVID** approves access and **ENGINEER** reconciles provider evidence. |
| 6a · Server-owned pricing | **REHEARSED.** `total=400 "Send a preview request ID and a nonempty cart."; line=400 "Choose a valid item and quantity for each cart line."; adapter added=0; records added=0`. | **PACK-GATED** by eligible preflight and B's cardless case approvals. **DAVID** approves. **ENGINEER** verifies both safe rejections and no ledger or dispatch events. |
| 6b · Decline and ambiguous failure | **REHEARSED.** `402 test_payment_declined` with “The test payment was declined. No test order was confirmed.” `409 test_payment_unknown` with “The test result needs review. Keep this checkout ID and check again.” Zero paid orders, subscriptions, access or receipts and one dispatch each across same-ID replay. Pending reload held the original ID and cart. Unavailable browser storage produced `checkout POST=0; adapter calls=0`. Equal first-charge and subscription references also returned `409 test_payment_unknown`. | **PACK-GATED** by A plus B's distinct approved decline and failure methods and lookup. **MERCHANT SIDE** supplies the methods and lookup, **DAVID** approves and **ENGINEER** keeps the original uncertain attempts and reconciles provider status. |
| 6c · Duplicate submission | **REHEARSED.** `8 identical submissions -> 1 HTTP 201 and 7 HTTP 409 test_payment_pending; replay HTTP 200 same order/subscription; one adapter dispatch, one durable order, one subscription`. Matches [Round 16 baseline][activation] and [Round 21 execution][activation]. Current Store landing has the same runtime implementation as the pin. The carried provider script's two overlaps have a separate proof scope. | **PACK-GATED** by A and B's duplicate/replay approval and lookup. **DAVID** approves. **MERCHANT SIDE** supplies authorized lookup. **ENGINEER** verifies one provider test transaction, order and subscription. |
| 7 · Post-credential verification | **CODE-VERIFIED and REHEARSED.** Built revision, filtered preflight and ledger correlation checked. `recordCount=15; localDispatches=13; linkedRenewals=3; duplicateStatuses=201/409/409/409/409/409/409/409; replay=200; actualNmiCalls=0`. | **PACK-GATED** by applicable A/B/C entries. **ENGINEER** verifies field presence and authority, performs approved provider lookup, matches browser, Function, ledger, first charge, subscription and renewal, and terminates the isolated process. |

The stock conditional claim and interrupted browser hold are **DIAGNOSED-AND-FIXED** for the scoped isolated execution, landed on exact PR #3 `512be61` and present on the activation pin. The local overlap returned one HTTP 201 and seven HTTP 409 `test_payment_pending`. The HTTP 200 replay returned the same original order and subscription. There was one local dispatch, one durable order and one subscription. The interrupted same-session hold retained the original checkout ID and cart. Storage unavailability yielded zero checkout POSTs and zero adapter calls. [R22-2][gates] · [R22-3][activation] · [Risk details][risks]

Production and closed-session recovery stays **DIAGNOSED-AND-OWNED**, ENGINEER. Separate isolated workers returned “200 identical original order, first transaction and subscription; 409 test_payment_unknown; 409 test_payment_pending after writer termination.” Buyer-bound production recovery, approved durable records and authoritative provider lookup across workers remain open. [R22-2][gates] · [Risk details][risks]

**Activation order.** MERCHANT SIDE sets up the production merchant account and VAR under Eagle Vision Payments. ENGINEER establishes the guarded runtime and its approved secure destination before DAVID enters the matched credential fields there. ENGINEER executes the eligible authorized test-mode proof in the isolated sandbox and runs the post-credential checks for each scope. The isolated proof depends on the relevant A/B/C supplies. DAVID’s separate live-switch word is LAST. [R22-2][gates] · [R22-3][activation] · [One-pass pack][pack]

## Round closing statement

**NOT READY FOR PRODUCTION. 34 READY / 38 NOT READY, of 72 gates. NOT READY owner split 7 ENGINEER / 23 DAVID / 8 MERCHANT SIDE. The site cannot take a payment.**

R22-3 closed FORM AWAITING. Local loopback rehearsed named product cases, three linked renewals, checkout safety and original-record replay, with zero NMI calls. The authorized provider preflight, Sales, first charges, renewal, safety outcomes and reconciliation stay unproven in test mode. MERCHANT SIDE owns authorized scope, approved methods and lookup, plus production account and VAR. DAVID owns secure entry, case and method approvals, authorized operator access if needed, and the separate shirt quote. ENGINEER owns eligible provider execution and reconciliation after inputs arrive, along with the guarded production integration and recovery. [R22-3][activation] · [R22-2][gates]

### Unmet gates named by owner

**ENGINEER**

- Sitting C · Original order and subscription linkage
- Production marketing copy and honesty
- Production and closed-session reconciliation
- Guarded Store production runtime and secret destination
- Authorized provider test-mode proof
- Post-credential sandbox reconciliation
- Post-credential production verification

**DAVID**

- Sitting A · `DC_NMI_SANDBOX_MERCHANT_ID`
- Sitting A · `DC_NMI_SANDBOX_PRIVATE_API_KEY`
- Sitting A · `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY`
- Sitting B · `BOOK1-PB`, `BOOK1-HC`
- Sitting B · `GIFT-BOX`
- Sitting B · `SHIRT-KIDS`, `SHIRT-ADULT`
- Sitting B · `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges
- Sitting B · Linked Club renewal per tier
- Sitting B · Tampered client price
- Sitting B · Decline and ambiguous/failure
- Sitting B · Duplicate submission
- Sitting C · Secure operator access if needed
- T-shirt isolated test quote
- White T-shirt sample approval
- Multi-book priority delivery terms
- Club signed-in acceptance walkthrough
- Club merge decision
- Book One 100-copy physical inventory
- Q2 Book One ASIN or Amazon listing URL
- Q2 edition-specific KDP Bookshelf screenshots
- Q2 100-copy order and shipment evidence
- Secure production credential entry
- Live-switch word, last

**MERCHANT SIDE**

- Sitting A · Authorized sandbox Sale and recurring capability
- Sitting A · Hosted-field test namespace and sandbox redemption compatibility
- Sitting B · Sandbox approval, decline and ambiguous/failure scenario methods
- Sitting B · Authorized provider test transaction reconciliation lookup
- Sitting C · Card-hosted-fields first Sale and response contract
- Sitting C · Authorized linked-renewal operation or observation plus lookup
- Sitting C · Provider renewal record's distinct reference, subscription link, amount, status and time
- Dustin Courageous merchant account and VAR

## Complete David list

Dustin Courageous LLC, DBA Dustin Courageous is the seller. The pictured Gift Box contents and $69.99 plus shipping and handling are approved. David ruled the rates on November 30, 2026 at 14:34 CST. Standard is $15, priority is $22.99 and overnight is $45. Club tiers are $9.99 child, $19.99 family and $49 ministry or homeschool monthly. T-shirt prices are kids $19.99 and adults $25. Book shipping is $7.99 standard per book and $14.99 priority for one book. The returns wording is locked. [Foundation][foundation] · [Rate verification][shipping] · [Returns placements][returns]

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

David closed all 25 app decision-walk items on November 30, 2026. This includes no Kids Category at launch, age-band intent 5 to 10, Dustin Courageous LLC as the developer account, no Phase 1 login with generic Family Hub content and paid personalization, and opt-in push. Adventure Club memberships are purchased on the website only. External links are parent-only. Family messaging is one household thread with guardian-controlled child permissions and full parent visibility for verified household members only. Dustin messages are read-only with approved profile personalization and a single David-controlled publishing identity. Church enrollment requires church invitation and guardian approval, and minister access requires an explicit per-group role. The hard child-safety rule is **never any direct message between a child and any adult outside the family, ever, and no non-monitored adult-child conversation; child-targeted church content goes to the family thread with the child tagged.** The retention ruling is **messages visible in the thread for 60 days; moderation and safety records archived 12 months; rewards and trophies permanent in the trophy room; full deletion on account deletion.** [Source and child-safety verification][content] · [Foundation][foundation]

### A. Activation Input Pack and merchant setup

**FORM AWAITING. A, B, C and production merchant account/VAR each NOT LANDED.** R22-3 re-issued the exact carried pack with SHA-256 `743e67c91f2a702022b5d93802bb4655663c9dfab0f7cf989539f7588f9f7e2d`. The current and prior committed blobs match and `cmp` returned `0`. The pack has five A, ten B and five C entries. Use one DAVID secure session after the approved prerequisites arrive. **No new supplement.** The retired Gift Box scalar and separate DAVID-owned shirt quote fields are the carried entries. [R22-3 one-pass package][pack] · [Landing evidence][activation] · [Byte comparison][pack-check]

1. **A, authorized NMI sandbox.** MERCHANT SIDE confirms account authorization for Sale and recurring operations and same-account hosted-field redemption. DAVID enters the three matched fields himself in the approved masked prompt or local secret store for the isolated Netlify Dev Functions process.
2. **B, approved scenarios.** MERCHANT SIDE confirms sanctioned transaction methods and lookup. DAVID adds approvals for both books, all Gift Box methods, both shirts, all tier first charges, linked renewals and safety cases to one internal QA matrix. The shirt quote is independently required.
3. **C, approved linked-renewal method.** MERCHANT SIDE supplies the first-Sale contract, distinct renewal operation or observation, actor, authorized lookup and field mapping. DAVID approves the method and arranges approved operator access if needed. ENGINEER captures the original order and subscription after the first authorized charge. [One-pass package][pack]

#### Sitting A · Authorized sandbox

| Entry | Owner | Destination | Landing |
| --- | --- | --- | --- |
| Authorized sandbox Sale and recurring capability | MERCHANT SIDE | Authorized NMI sandbox account's Sale and recurring features. | **NOT LANDED** |
| `DC_NMI_SANDBOX_MERCHANT_ID` | DAVID | Isolated local Netlify Dev Functions environment, read by `previewPaymentGate` through `Netlify.env.get`. | **NOT LANDED** |
| `DC_NMI_SANDBOX_PRIVATE_API_KEY` | DAVID | Same isolated local Functions environment. The server-side adapter uses it for the authorization header at `https://sandbox.nmi.com/api/v5`. | **NOT LANDED** |
| `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | DAVID | Same local Functions environment; GET `/api/store-preview` exposes the public field as `payment.tokenizationKey` for the isolated browser component. | **NOT LANDED** |
| Hosted-field test namespace and sandbox redemption compatibility | MERCHANT SIDE | Authorized test account, pinned hosted payment component and fixed sandbox REST service. This capability uses no extra environment field. | **NOT LANDED** |

#### Sitting B · Scenario approval

| Entry | Owner | Destination | Landing |
| --- | --- | --- | --- |
| Sandbox approval, decline and ambiguous/failure scenario methods | MERCHANT SIDE | Authorized sandbox account and Store hosted component; local checkout receives the component's `paymentToken`. | **NOT LANDED** |
| Authorized provider test transaction reconciliation lookup | MERCHANT SIDE | Authorized NMI sandbox transaction lookup or report, then the isolated verification record with masked references. This uses no extra application environment field. | **NOT LANDED** |
| `BOOK1-PB`, `BOOK1-HC` | DAVID | Existing local Store book carts and hosted checkout. | **NOT LANDED** |
| `GIFT-BOX` | DAVID | Existing local Store Gift Box cart and hosted checkout. | **NOT LANDED** |
| `SHIRT-KIDS`, `SHIRT-ADULT` | DAVID | Existing local Store shirt carts and hosted checkout. | **NOT LANDED** |
| `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges | DAVID | Existing local Store tier carts and hosted checkout. | **NOT LANDED** |
| Linked Club renewal per tier | DAVID | Internal QA plan and authorized NMI sandbox renewal operation and lookup. | **NOT LANDED** |
| Tampered client price | DAVID | Normal local Store POST with a deliberately invalid client price field. | **NOT LANDED** |
| Decline and ambiguous/failure | DAVID | Existing Store checkout messages and isolated attempt ledger, reconciled to the authorized provider lookup. | **NOT LANDED** |
| Duplicate submission | DAVID | Existing local Store POST and its conditional sandbox ledger key. | **NOT LANDED** |

#### Sitting C · Linked renewal

| Entry | Owner | Destination | Landing |
| --- | --- | --- | --- |
| Card-hosted-fields first Sale and response contract | MERCHANT SIDE | Authorized NMI sandbox `/subscriptions` endpoint and account's card-hosted-field workflow. | **NOT LANDED** |
| Authorized linked-renewal operation or observation plus lookup | MERCHANT SIDE | Authorized NMI sandbox account and subscription/transaction lookup or authenticated report. The application has no renewal-method environment field. | **NOT LANDED** |
| Provider renewal record's distinct reference, subscription link, amount, status and time | MERCHANT SIDE | Provider subscription/transaction lookup or report and sanitized test case evidence. | **NOT LANDED** |
| Secure operator access if needed | DAVID | Authorized NMI test account or lookup interface specified by the method. | **NOT LANDED** |
| Original order and subscription linkage | ENGINEER | Isolated local order ledger and permitted provider lookup, with references redacted in the evidence. | **PENDING FIRST AUTHORIZED CHARGE** |

**One-pass order after landing.** Confirm matching authorized account scope, method compatibility, eligible signed-off cases and lookup actor. Run the exact pinned local preflight. Run paperback and hardcover Sales, all three Gift Box shipping cases, and each eligible shirt Sale after the independent quote is approved. Run the first charges for each eligible monthly tier. Reconcile one independent linked renewal per tier with the original order, first charge and subscription. Verify server-owned pricing, separate decline and ambiguous outcomes, and duplicate/replay protection. Reconcile browser, Function, isolated ledger and provider records, then terminate secret injection. If inputs land partially, perform only independently authorized steps and name each held dependency. [Exact one-pass script and evidence fields][pack] · [Executed rehearsal][activation]

**Separate DAVID items.** Approve the isolated shirt test quote, whose two fields are `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` in isolated Functions. Approve the physical white T-shirt sample. Issue a separate priority-delivery ruling only if multi-book priority is wanted. The existing one-book priority ruling stands. The separate Gift Box rate and isolated quote-field requests are **dropped by November 30 ruling and verified isolated configuration**. The Gift Box case approval in Sitting B remains open. [R22-3][activation] · [Rates][shipping] · [Round 21 David list][prior]

**Production sequence.** MERCHANT SIDE establishes the account and VAR under Eagle Vision Payments through the approved merchant channel. ENGINEER verifies the guarded runtime and approved destination. DAVID enters `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY` and `DC_NMI_PUBLIC_TOKENIZATION_KEY` through the approved production Functions secret route. ENGINEER runs eligible authorized test-mode proof in isolation and post-credential verification for the relevant scopes. David’s live-switch word appears last below. [R22-3][activation] · [R22-2][gates]

### B. Club merge

**STEP ONE, THE ENGINEER WALKTHROUGH PASS — DAVID-TEST-READY, ENGINEER.** The Club candidate on the PR #2 line stands walked end to end by the engineer. The Club test package executed in full on the final candidate head, every step PASS with its evidence, the Club authenticated placements passing, the Club restore standing, Family Settings showing the three ruled paid tiers at their ruled prices, the full checks passing on the final head, and the Netlify preserve-production configuration verified. The candidate stands DAVID-TEST-READY with nothing engineer-side standing in front of David's own pass. The evidence is from the exact-checkout synthetic fixture and the exact-head checks cited below.

**STEP TWO, DAVID'S SIGNED-IN ACCEPTANCE — BRANCH A, NOT YET RUN IN THE ESTABLISHED RECORD, DAVID.** David signs in himself, runs his own test pass on the PR #2 candidate as the package directs, and accepts it. The merge then executes only on David's separate explicit merge approval word, given after his acceptance stands complete. The merge stays HELD until both steps stand complete and David gives that separate word. This round executes neither David's acceptance nor the merge. [R22-4][merge]

The signed-in acceptance steps were delivered to David at 16:24 CST on November 30, 2026. Use the exact package on PR #2 `ade4bb8`. Use its hosted route when the visible SHA can be verified. The package supplies the exact-checkout fallback. DAVID owns the acceptance and separate merge word. [Exact package][package] · [R22-4][merge]

### C. Q2 supply when available

- **DAVID.** Supply Book One’s edition-matched ASIN or Amazon product URL. [Canonical checkpoint][checkpoint]
- **DAVID.** Supply edition-specific KDP Bookshelf screenshots establishing print-configuration acceptance and publication. [Canonical checkpoint][checkpoint]
- **DAVID.** Supply the 100-copy order and shipment confirmation and separately confirm physical receipt and count. ENGINEER enters supplied evidence in the only canonical checkpoint. Verified physical count controls on-hand and dependent fulfillment claims. Q2 is independent of checkout activation. [Canonical checkpoint][checkpoint]

**DAVID.** The original November 28 go-live list remains a named supply gap. The submitted print source and digital reader order settle their distinct counts without establishing edition-specific KDP acceptance. No David-facing action from the recovered Round 21 list was omitted. The historic separate Gift Box rate request and configuration-field request are dropped by the November 30 ruling and verified landed configuration. Sitting B Gift Box scenario approval remains open. [Round 21 list][prior] · [Foundation][foundation] · [Rate verification][shipping]

### D. Live-switch word

**DAVID · LAST.** Give the separate explicit live-switch word only after authorized test-mode proof, the merchant account and VAR setup, secure credential entry and post-credential engineering verification. [Activation record][activation] · [One-pass pack][pack]

[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/13a46c7edc94098e968071bb81f58d634e4f660b/docs/launch/2026-11-30-round22-foundation.md
[gates]: https://github.com/eaglevisiondigital/dustincourageous/blob/fff09476fb650aab09ca670db58df37871453a6c/docs/audits/round22-r22-2/README.md
[activation]: https://github.com/eaglevisiondigital/dustincourageous/blob/372b0ea7196b31d88615ba5e7f5f753f546f6d22/docs/launch/2026-11-30-round22-nmi-activation.md
[pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/372b0ea7196b31d88615ba5e7f5f753f546f6d22/docs/launch/2026-11-30-round22-activation-input-pack.md
[merge]: https://github.com/eaglevisiondigital/dustincourageous/blob/850cf5e65ee9acb57aecc28134aab5b794ec2bb6/docs/audits/round22-r22-4/README.md
[package]: https://github.com/eaglevisiondigital/dustincourageous/blob/ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2/docs/audits/round6-r6-2/DAVID_TEST.md
[checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/41448a4257ec6515f2d4c721b769134fa607720f/docs/launch/2026-11-29-round7-book-one-checkpoint.md
[print]: https://github.com/eaglevisiondigital/dustincourageous/blob/2840e83ab26a2fc80cf62675dc9af32c7cc2f838/docs/book1/DIGITAL_EDITION_V04_SOURCE_PREPARATION.md
[prior]: ./2026-11-30-round21-launch-gate-inventory.md
[production]: https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe
[heads]: ../audits/round22-r22-5/provider-readback.log
[comparison]: ../audits/round22-r22-5/inventory-count.log
[verification]: ../audits/round22-r22-5/README.md
[returns]: ../audits/round22-r22-5/README.md#returns-placements
[risks]: ../audits/round22-r22-5/README.md#duplicate-submission-risks
[static]: ../audits/round22-r22-5/static-readback.log
[shipping]: ../audits/round22-r22-5/shipping-readback.log
[store]: ../audits/round22-r22-5/store-spot.log
[club]: ../audits/round22-r22-5/club-390.log
[content]: ../audits/round22-r22-5/content-readback.log
[targeted]: ../audits/round22-r22-5/targeted-readback.log
[pack-check]: ../audits/round22-r22-5/pack-readback.log
