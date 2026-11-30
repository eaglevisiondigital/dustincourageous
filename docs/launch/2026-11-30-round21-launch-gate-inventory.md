Production serves the marketing site from `main` at `57b37be469569b909095172de0cd5bc392a755b8`, with `available_functions:[]`. Both PRs remain open drafts. Nothing merged and no production deploy was published in Round 21. **THE SITE CANNOT TAKE A PAYMENT.** [Production Deploy][production] · [Current read-back][heads]

# Round 21 launch-gate inventory

**29 READY / 43 NOT READY, of 72 gates.** NOT READY owner split **12 ENGINEER / 23 DAVID / 8 MERCHANT SIDE**. Exact comparison against the reconciled Round 20 inventory shows `0` added, `0` dropped, `0` verdict changes and `0` owner changes. R21-2’s five isolated Store improvements did not land on the exact draft, and R21-3’s local rehearsal did not change payment readiness. The per-gate evidence and remaining step are below. [R21-1 reconciliation][foundation] · [R21-2 closes][gates] · [R21-3 execution][activation] · [Inventory comparison][comparison]

## Launch gates

| Gate | Round 20 verdict | Round 20 owner | Round 21 verdict | Round 21 owner | Round 21 evidence and next action |
| --- | --- | --- | --- | --- | --- |
| Sitting A · Authorized sandbox Sale and recurring capability | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Authorized NMI sandbox account's Sale and recurring features. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting A · `DC_NMI_SANDBOX_MERCHANT_ID` | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Isolated local Netlify Dev Functions environment, read by `previewPaymentGate` through `Netlify.env.get`. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting A · `DC_NMI_SANDBOX_PRIVATE_API_KEY` | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Same isolated local Functions environment. The server-side adapter uses it for the authorization header at `https://sandbox.nmi.com/api/v5`. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting A · `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Same local Functions environment; GET `/api/store-preview` exposes the public field as `payment.tokenizationKey` for the isolated browser component. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting A · Hosted-field test namespace and sandbox redemption compatibility | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Authorized test account, pinned hosted payment component and fixed sandbox REST service. This capability uses no extra environment field. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · Sandbox approval, decline and ambiguous/failure scenario methods | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Authorized sandbox account and Store hosted component; local checkout receives the component's `paymentToken`. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · Authorized provider test transaction reconciliation lookup | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Authorized NMI sandbox transaction lookup or report, then the isolated verification record with masked references. This uses no extra application environment field. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · `BOOK1-PB`, `BOOK1-HC` | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Existing local Store book carts and hosted checkout. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · `GIFT-BOX` | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Existing local Store Gift Box cart and hosted checkout. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · `SHIRT-KIDS`, `SHIRT-ADULT` | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Existing local Store shirt carts and hosted checkout. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Existing local Store tier carts and hosted checkout. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · Linked Club renewal per tier | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Internal QA plan and authorized NMI sandbox renewal operation and lookup. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · Tampered client price | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Normal local Store POST with a deliberately invalid client price field. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · Decline and ambiguous/failure | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Existing Store checkout messages and isolated attempt ledger, reconciled to the authorized provider lookup. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · Duplicate submission | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Existing local Store POST and its conditional sandbox ledger key. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting C · Card-hosted-fields first Sale and response contract | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Authorized NMI sandbox `/subscriptions` endpoint and account's card-hosted-field workflow. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting C · Authorized linked-renewal operation or observation plus lookup | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Authorized NMI sandbox account and subscription/transaction lookup or authenticated report. The application has no renewal-method environment field. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting C · Provider renewal record's distinct reference, subscription link, amount, status and time | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Provider subscription/transaction lookup or report and sanitized test case evidence. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting C · Secure operator access if needed | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Authorized NMI test account or lookup interface specified by the method. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting C · Original order and subscription linkage | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R21-2 with the execution seam at R21-3. After the approved first charge and renewal method land, correlate genuine original order, first transaction, subscription and distinct linked renewal by provider lookup. [R21-2][gates] · [R21-3][activation] |
| Production marketing hold and both draft PRs | READY | ENGINEER | READY | ENGINEER | Both GitHub PRs are open drafts, with no merge time or merge commit. Netlify confirmed production `main` at `57b37be` and `available_functions:[]`. [Provider read-back][heads] · [R21-4][merge] |
| Approved seller display | READY | ENGINEER | READY | ENGINEER | The exact Store API and footer and exact Club signup and Family Settings display Dustin Courageous LLC, DBA Dustin Courageous. [Store][store] · [Club][club] |
| Store Club tiers | READY | ENGINEER | READY | ENGINEER | Exact Store browser output lists `$9.99 / month`, `$19.99 / month` and `$49.00 / month`. [Store][store] |
| Club signup monthly prices | READY | ENGINEER | READY | ENGINEER | Exact Club signup rendered all three monthly prices and held paid enrollment. [Club][club] |
| Family Settings monthly prices | READY | ENGINEER | READY | ENGINEER | Exact Club guardian fixture rendered all three monthly prices and held paid enrollment. [Club][club] |
| Gift Box price and pending shipping presentation | READY | ENGINEER | READY | ENGINEER | Exact Store catalog shows `$69.99` with a pending shipping hold. The standalone copy and release of the ruled configuration have separate engineering gates. [Store][store] · [R21-2][gates] |
| Gift Box shipping and handling rate | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R21-2. RULED AND CONFIGURED on the isolated Store and activation candidates at `1500/2299/4500` cents. Exact PR #3 has all three rates absent. Land the reviewed candidate on the authorized exact Store line and rerun all three quotes. [Rates][shipping] · [R21-2][gates] |
| Gift Box isolated test quote | READY | DAVID | READY | DAVID | RULED AND CONFIGURED on the R21 isolated Store and activation candidates. Rule and executed quote agree at `1500/2299/4500` cents. The independent Sitting B case approval remains open. [Rates][shipping] · [R21-2][gates] · [R21-3][activation] |
| T-shirt regulated prices | READY | ENGINEER | READY | ENGINEER | Exact draft catalog shows kids `$19.99` and adults `$25.00`. Exact standalone pricing has its own engineering gate. [Store][store] · [R21-2][gates] |
| T-shirt isolated test quote | NOT READY | DAVID | NOT READY | DAVID | Approve the isolated test quote using `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` in isolated Functions. The two approved-shirt Sale cases depend on a complete quote and the applicable pack prerequisites. [R21-3][activation] · [Pack][pack] |
| White T-shirt sample approval | NOT READY | DAVID | NOT READY | DAVID | Approve the physical white T-shirt sample. [Pack][pack] · [R21-1][foundation] |
| Book shipping rates and quotes | READY | ENGINEER | READY | ENGINEER | Exact PR #3 quotes `1598` cents for two standard books and `1499` for one priority book. The multi-book hold is separate. [Store][store] |
| Multi-book priority delivery terms | NOT READY | DAVID | NOT READY | DAVID | Provide a separate priority delivery ruling if multi-book priority is wanted. The ruled limit is one book. [R21-1][foundation] · [Pack][pack] |
| Draft Store multi-book priority hold | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R21-2. Exact PR #3 quotes two priority books at HTTP `201` and `2998` cents. The isolated candidate holds them with HTTP `400`. Land the reviewed candidate on the authorized draft and rerun quoting and historic replay there. [Store][store] · [R21-2][gates] |
| Draft Store standalone pricing and pending-rate labels | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R21-2. Exact PR #3 standalone prices remain stale. Land the reviewed root and mirror fix on the authorized draft and re-read both pages. [Store][store] · [R21-2][gates] |
| Draft Store marketing homepage containment | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R21-2. Exact PR #3 measures `390/434`. Isolated candidate root and mirror fit. Land the reviewed candidate on the authorized draft and verify 320/390/430/1440px both trees. [Store][store] · [R21-2][gates] |
| Locked returns text | READY | DAVID | READY | DAVID | Exact locked text read back from both drafts and their HTML policy points without variation. [Returns][returns] |
| All returns placements, including PR #3 legacy mirror | READY | ENGINEER | READY | ENGINEER | All 14 complete wording reads passed, including the PR #3 legacy mirror. [Returns][returns] |
| PR #3 gated Store behavior | READY | ENGINEER | READY | ENGINEER | Exact Store fixture returned HTTP `201 payment_gated`, zero charge, Pay disabled and fulfillment disabled. [Store][store] |
| PR #3 Book One and Book Two product pages | READY | ENGINEER | READY | ENGINEER | Exact PR #3 card and story checks passed at 1440 and 390 pixels. Book Two is release-updates only. [Store][store] · [R21-1][foundation] |
| PR #2 final David test package | READY | ENGINEER | READY | ENGINEER | R21-4 read back the exact committed package and verified the exact-checkout fallback. [R21-4][merge] · [Package][package] |
| PR #2 engineering walkthrough | READY | ENGINEER | READY | ENGINEER | R21-4 establishes Step One DAVID-TEST-READY with its per-step evidence on the exact head. David’s signed-in acceptance is separate. [R21-4][merge] · [Club][club] |
| PR #2 authenticated payment and policy placements | READY | ENGINEER | READY | ENGINEER | Guardian fixture verified Orders & Fulfillment, populated Family Store cart and the canceled checkout return with Checkout coming soon disabled. [Club][club] · [R21-4][merge] |
| PR #2 mobile shell at 320, 390 and 430 pixels | READY | ENGINEER | READY | ENGINEER | The per-width local fixtures record 42 measured surfaces with zero document overflow. [R21 browser outputs][verification] |
| PR #2 full checks, restoration and preserve-production guard | READY | ENGINEER | READY | ENGINEER | R21-4 read back restoration and Netlify production guards. Local exact-head Club checks returned 348 passing tests and a successful build. [R21-4][merge] · [R21 checks][verification] |
| Club signed-in acceptance walkthrough | NOT READY | DAVID | NOT READY | DAVID | Run the exact candidate package with the existing approved adult account and Family PIN on desktop and phone. Record candidate SHA, route and per-surface result. [R21-4][merge] |
| Club merge decision | NOT READY | DAVID | NOT READY | DAVID | Give the separate merge word after the engineer walkthrough and David’s own signed-in acceptance stand complete. Merge remains HELD. [R21-4][merge] |
| TLC 2 navy game panels | READY | ENGINEER | READY | ENGINEER | Both games displayed navy and accepted the expected controls on exact PR #2 at desktop and phone widths. PR #3 contains no Club game component. [Ancestry and screenshots][verification] |
| TLC 3 shared hero text | READY | ENGINEER | READY | ENGINEER | Exact head contains `c06b8f6`. R21-1 established complete shared sign rendering and the separate Activities Center sign. Current desktop and 390px screenshots preserve both. [R21-1][foundation] · [Screenshots][verification] |
| TLC 4 kid and Family Hub full-scroll | READY | ENGINEER | READY | ENGINEER | Local exact-head runs measured 42 surface scroll limits at 320, 390, 430 and 1440 pixels. The separate entitled two-page reader also reached its scroll limit. [R21 checks][verification] · [R21-4][merge] |
| Club visual design standard | READY | ENGINEER | READY | ENGINEER | The exact PR #2 shared template retains the Sally home standard and fixture personalization. Q1 transport limits are in R21-1. [R21-1][foundation] · [Club][club] |
| Published content rules | READY | ENGINEER | READY | ENGINEER | Source scan and representative authenticated page checks passed the scoped content review. The published-record inventory and app decision-text fidelity are accounted for in the verification. [Content][verification] · [R21-1][foundation] |
| Production marketing copy and honesty | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R21-2. Exact `main` has `Pre-Order Now` in 25 HTML paths. Apply the checked marketing patch during the authorized release and verify that deployed copy. [Static][static] · [R21-2][gates] |
| Payment presentation and disabled controls on both drafts | READY | ENGINEER | READY | ENGINEER | Store preview returns zero-charge gated payment with Pay disabled. Club displays Checkout coming soon and retains paid-enrollment hold. [Store][store] · [Club][club] |
| December 3 canonical checkpoint | READY | ENGINEER | READY | ENGINEER | Canonical checkpoint is armed for Thursday, December 3, 2026 at 23:59 CT. Count and evidence intake remain blank. [R21 checkpoint][checkpoint] · [R21-1][foundation] |
| Book One 100-copy physical inventory | NOT READY | DAVID | NOT READY | DAVID | Confirm physical receipt and count. Verified receipt of at least 100 clears the on-hand claim and dependent fulfillment promises. [R21-1][foundation] · [Canonical checkpoint][checkpoint] |
| Book One submitted print interior page count | READY | ENGINEER | READY | ENGINEER | Submitted interior source states 39 pages. Digital reader order is 40 images including the cover. Edition-specific KDP acceptance remains open, separately. [Print source][print] · [R21-1][foundation] |
| Q2 Book One ASIN or Amazon listing URL | NOT READY | DAVID | NOT READY | DAVID | Send Book One’s edition-matched ASIN or Amazon listing URL when available. Checkout activation has its own gates. [R21-1][foundation] · [Canonical checkpoint][checkpoint] |
| Q2 edition-specific KDP Bookshelf screenshots | NOT READY | DAVID | NOT READY | DAVID | Send edition-specific KDP Bookshelf screenshots when available. KDP acceptance remains unestablished. [R21-1][foundation] · [Canonical checkpoint][checkpoint] |
| Q2 100-copy order and shipment evidence | NOT READY | DAVID | NOT READY | DAVID | Send 100-copy order and shipment confirmation for canonical intake and confirm receipt/count separately. [R21-1][foundation] · [Canonical checkpoint][checkpoint] |
| Stock Netlify Dev Blob conditional claim | READY | ENGINEER | READY | ENGINEER | Isolated rehearsal retained one dispatch, one original order and one subscription under concurrent checkouts and original replay. Exact-draft guard landing is tracked separately. [R21-2][gates] · [R21-3][activation] |
| Interrupted browser submission | READY | ENGINEER | READY | ENGINEER | Isolated same-session browser hold and original replay passed. Production and closed-session reconciliation are tracked separately. [R21-2][gates] · [R21-3][activation] |
| Reviewed guard landing on draft PR #3 | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R21-2. The Store candidate contains independently exercised guard fixes. Apply them to the authorized exact draft and rerun overlap, interrupted hold and original replay there. [R21-2][gates] · [Risks][risks] |
| Production and closed-session reconciliation | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R21-2. Separate-process local recovery retained all original files without redispatch. Establish deployed buyer-bound recovery, approved durable storage and authoritative provider lookup, then verify that recovery across workers. [R21-2][gates] · [Risks][risks] |
| Dustin Courageous merchant account and VAR | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | Set up the Dustin Courageous merchant account and VAR under Eagle Vision Payments and establish the approved production credential route. [R21-3][activation] · [R21-1][foundation] |
| Guarded Store production runtime and secret destination | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R21-2. Current production preserves the marketing release. Establish the approved production Functions destination and guarded durable payment/order, fulfillment, entitlement and renewal paths on an isolated candidate. [R21-2][gates] · [R21-3][activation] |
| Secure production credential entry | NOT READY | DAVID | NOT READY | DAVID | After MERCHANT SIDE completes the account/VAR and ENGINEER verifies runtime and destination, enter `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY` and `DC_NMI_PUBLIC_TOKENIZATION_KEY` directly into approved production Functions secrets. [Pack][pack] · [R21-3][activation] |
| Isolated sandbox startup and rehearsal | READY | ENGINEER | READY | ENGINEER | R21-3 executed the isolated normal caller and loopback. Genuine provider evidence remains separately gated. [R21-3][activation] |
| Authorized provider test-mode proof | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R21-2 with execution owned by R21-3. Run the normal caller for each independently eligible approved test-mode case and verify outcomes against provider lookup after its genuine prerequisites arrive. [R21-2][gates] · [R21-3][activation] |
| Post-credential sandbox reconciliation | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R21-2 with execution owned by R21-3. Once input groups land, compare browser, Function, isolated ledger, provider and linked-renewal results, then terminate the isolated secret injection. [R21-2][gates] · [R21-3][activation] |
| Post-credential production verification | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R21-2. Verify the guarded caller, secret destination, production records, fulfillment, authenticated recovery, entitlement and renewal after setup and secure entry, before David’s live word. [R21-2][gates] · [R21-3][activation] |
| Live-switch word, last | NOT READY | DAVID | NOT READY | DAVID | Issue the separate `DC_NMI_LIVE` word last, after authorized proof, merchant setup, secure entry and engineering checks. [Pack][pack] · [R21-3][activation] |

## December 3 checkpoint, Book One, and KDP

**STANDING VERIFIED-ARMED** for Thursday, December 3, 2026 at **23:59 CT**. **Book One items not found. Physical count blank.** The canonical checkpoint is the only record for intake and the deadline outcome. The previous finding that no evidence arrived remains supported by R21-1’s intake and committed record read-back. [Canonical record][checkpoint] · [R21-1][foundation]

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

Authoritative committed source verifies the submitted print interior at 39 pages. The digital reader order is 40 images including the separate cover. Edition-specific Amazon identity, public orderability, KDP publication and print-configuration acceptance await Q2. `article.dataset.amazonUrl = ''` on the current Store tracked source. The historical November 28 go-live-list original is a named DAVID supply record gap separate from the established master/reader distinction. [Print source][print] · [R21-1][foundation] · [Current source and checkpoint read-back][verification]

## Activation position

**FORM AWAITING.** A, authorized NMI sandbox account, **NOT LANDED**. B, approved payment scenarios, **NOT LANDED**. C, linked-renewal test method, **NOT LANDED**. Merchant account and VAR **NOT LANDED**. R21-3 records no genuine provider action and zero test-mode proof. All independent real-provider steps are **PACK-GATED**. The original order and subscription linkage capture is **PENDING FIRST AUTHORIZED CHARGE**. [R21-3 per-case record][activation] · [Exact reissued pack][pack]

| Execution step | R21-3 closing scope |
| --- | --- |
| 0. Secure entry | **PACK-GATED** by A/B/C. |
| 1. Normal runtime preflight | **CODE-VERIFIED and REHEARSED**. Stock CLI exposes the unavailable gate without a configured public component. Isolated loopback validates ready wiring without a real account. |
| 2. Paperback and hardcover | **REHEARSED** through the isolated normal caller. `2298` and `3498` server cents, shipping `799` and `1499`, charge `0`. |
| 3. Gift Box and shirts | **REHEARSED**. Three Gift Box quotes `1500/2299/4500` cents, server totals `8499/9298/11499`, charge `0`. Both shirts held with `HTTP 422 sandbox_shipping_unset`, no adapter call and no order for that attempt. Separate synthetic receipts had zero charge. |
| 4. Club first charges | **REHEARSED** for $9.99/$19.99/$49 monthly with first charge, original order and distinct subscription records in loopback. |
| 5. Linked renewals | **REHEARSED** for three tiers. Loopback linked three later fixture events to their original orders/subscriptions, preserving original ledger references on replay. An independent provider renewal is PACK-GATED by the approved linked method and first charge. |
| 6. Checkout safety | **REHEARSED**. Invalid price fields returned HTTP `400`; decline `402`; ambiguous result `409`; eight duplicate submissions returned `1 × 201` and `7 × 409`, with original order/subscription on `200` replay and a single dispatch. |
| 7. Post-credential verification | **CODE-VERIFIED and REHEARSED** for the wiring, revision, loopback and record joins. Authoritative provider comparison is **PACK-GATED**. |

The execution pin was `91f436295b71418cff4cf538303a59e437826777`. The run covered eight gateway cases and three independent local fixture observations with zero NMI calls. The isolated build has no further engineer prerequisites once the applicable genuine inputs land. Exact Store draft and production integration remain separate engineering gates. [R21-3 execution][activation] · [R21-2][gates]

## Round closing statement

**NOT READY FOR PRODUCTION. 29 READY / 43 NOT READY, of 72 gates. NOT READY owner split 12 ENGINEER / 23 DAVID / 8 MERCHANT SIDE. The site cannot take a payment.**

R21-3 closed FORM AWAITING. Local replay, Gift Box rates, checkout safety and three fixture renewals were rehearsed. There is no NMI test-mode proof. MERCHANT SIDE owes the sandbox scope, certified methods and authoritative lookup, and separately the production account/VAR. DAVID owes secure field entry, scenario approval, method approval and any authorized operator access, and the separate shirt quote. ENGINEER owes the eligible provider run and reconciliation after prerequisites arrive and the authorized draft/production release work listed below. [R21-3][activation] · [R21-2][gates]

### Unmet gates named by owner

**ENGINEER**

- Sitting C · Original order and subscription linkage
- Gift Box shipping and handling rate
- Draft Store multi-book priority hold
- Draft Store standalone pricing and pending-rate labels
- Draft Store marketing homepage containment
- Production marketing copy and honesty
- Reviewed guard landing on draft PR #3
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

Dustin Courageous LLC, DBA Dustin Courageous is the seller. David approved the pictured Gift Box contents and $69.99 plus shipping and handling, and ruled the three shipping rates on November 30, 2026 at 2:34 p.m. Central. Standard $15, priority $22.99, overnight $45. Club monthly prices remain $9.99 child, $19.99 family and $49 ministry/homeschool. T-shirts remain $19.99 kids and $25 adult. Book shipping remains $7.99 standard per book and $14.99 priority for one book. This is the locked returns wording. [R21-1][foundation] · [Verified rate configuration][shipping] · [Exact returns placements][returns]

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

David closed all 25 app decision-walk items on November 30, 2026. Phase 1 is login-free with generic Family Hub content and paid personalization. Adventure Club membership purchases occur on the website only. External links are parent-only. Messaging is one household thread with guardian-controlled child permissions, full parent visibility and verified household members only. Dustin messages are read-only with approved profile personalization and a single David-controlled publishing identity. Church enrollment is church-invited plus guardian-approved, with minister access by explicit per-group role. The hard child-safety rule is **never any direct message between a child and any adult outside the family, ever, and no non-monitored adult-child conversation; child-targeted church content goes to the family thread with the child tagged.** The retention ruling is **messages visible in the thread for 60 days; moderation and safety records archived 12 months; rewards and trophies permanent in the trophy room; full deletion on account deletion.** The planned app design is a separate line. [R21-1][foundation] · [Exact decision read-back][verification]

### A. Activation Input Pack and merchant setup

**FORM AWAITING. A, B, C and production merchant account/VAR each NOT LANDED.** R21-3 reissued the exact carried twenty-entry document with SHA-256 `743e67c91f2a702022b5d93802bb4655663c9dfab0f7cf989539f7588f9f7e2d`. The exact one-pass script, configuration destinations and secure entry instructions live in that package. Use one David session when MERCHANT SIDE has delivered the approved prerequisites. [Current one-pass package][pack] · [Run-time landing state][activation]

1. **Sitting A.** MERCHANT SIDE confirms authorized sandbox sale/recurring scope and the compatible hosted-field namespace. DAVID enters the three matched sandbox fields himself through the approved masked local secret route for isolated Netlify Dev Functions.
2. **Sitting B.** MERCHANT SIDE supplies authorized sandbox scenario methods and provider lookup. DAVID approves the book, Gift Box, shirt, first-charge, renewal, invalid-price rejection, decline/ambiguity and duplicate cases as one internal QA matrix. Approve the separate isolated shirt quote if proceeding with the shirt scenarios.
3. **Sitting C.** MERCHANT SIDE supplies the approved card first-Sale contract and linked-renewal operation/observation, actor, lookup and mapping. DAVID approves the method and arranges authorized operator access if needed. ENGINEER links genuine orders after the first authorized charge.

#### Sitting A field and destination read-back

| Entry | Owner | Destination | Landing |
| --- | --- | --- | --- |
| Authorized sandbox Sale and recurring capability | MERCHANT SIDE | Authorized NMI sandbox account’s Sale and recurring features | NOT LANDED |
| `DC_NMI_SANDBOX_MERCHANT_ID` | DAVID | Isolated local Netlify Dev Functions environment | NOT LANDED |
| `DC_NMI_SANDBOX_PRIVATE_API_KEY` | DAVID | Same isolated Functions environment, server adapter | NOT LANDED |
| `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | DAVID | Same isolated Functions environment, designated public tokenization component | NOT LANDED |
| Hosted-field test namespace and sandbox redemption compatibility | MERCHANT SIDE | Approved merchant channel, matched account, hosted payment component and sandbox REST service | NOT LANDED |

#### Sitting B field and destination read-back

| Entry | Owner | Destination | Landing |
| --- | --- | --- | --- |
| Sandbox approval, decline and ambiguous/failure scenario methods | MERCHANT SIDE | Authorized sandbox account and Store hosted component | NOT LANDED |
| Authorized provider test transaction reconciliation lookup | MERCHANT SIDE | Authorized test transaction lookup/report and isolated verification record | NOT LANDED |
| `BOOK1-PB`, `BOOK1-HC` | DAVID | Internal QA plan and normal local book carts | NOT LANDED |
| `GIFT-BOX` standard, priority and overnight | DAVID | Internal QA plan and normal local Gift Box cart | NOT LANDED |
| `SHIRT-KIDS`, `SHIRT-ADULT` | DAVID | Internal QA plan and normal local shirt carts, subject to separate approved isolated quote | NOT LANDED |
| `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges | DAVID | Internal QA plan and normal local tier carts | NOT LANDED |
| Linked Club renewal per tier | DAVID | Internal QA plan and authorized test renewal operation and lookup | NOT LANDED |
| Tampered client price | DAVID | Internal QA plan and normal local Store request | NOT LANDED |
| Decline and ambiguous/failure | DAVID | Internal QA plan, Store checkout result and isolated attempt ledger | NOT LANDED |
| Duplicate submission | DAVID | Internal QA plan, normal local Store route and conditional isolated ledger | NOT LANDED |

#### Sitting C field and destination read-back

| Entry | Owner | Destination | Landing |
| --- | --- | --- | --- |
| Card-hosted-fields first Sale and response contract | MERCHANT SIDE | Authorized NMI sandbox subscription endpoint and card-hosted-field workflow | NOT LANDED |
| Authorized linked-renewal operation or observation plus lookup | MERCHANT SIDE | Authorized sandbox subscription/transaction lookup or authenticated report | NOT LANDED |
| Provider renewal record’s distinct reference, subscription link, amount, status and time | MERCHANT SIDE | Provider subscription/transaction lookup or report and sanitized verification evidence | NOT LANDED |
| Secure operator access if needed | DAVID | Authorized test account or lookup specified by the approved method | NOT LANDED |
| Original order and subscription linkage | ENGINEER | Isolated order and subscription ledger and approved evidence correlation | PENDING FIRST AUTHORIZED CHARGE |

**One-pass order.** Confirm input landing and eligible account scope. Run isolated normal runtime preflight. Run paperback and hardcover sales, Gift Box rates and eligible shirt sales, then first charges for all three Club tiers. Verify a distinct linked renewal per tier. Check server-owned price validation, decline/ambiguity response, and duplicate/idempotent replay. Finish by comparing storefront, Functions, isolated ledger, and authenticated provider outcomes, terminate isolated injection, and publish sanitized evidence. [Exact one-pass script and outputs required][pack]

**Separate DAVID items.** Approve the isolated shirt test quote, whose two fields are `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` in isolated Functions. Approve the physical white T-shirt sample. Issue a separate priority-delivery ruling only if multi-book priority is wanted. The existing one-book priority ruling stands. The separate Gift Box rate and isolated quote-field requests are **dropped by November 30 ruling and verified isolated configuration**. The Gift Box case approval in Sitting B remains open. [R21-3][activation] · [Rates][shipping] · [Round 20 David list][prior]

**Production sequence.** MERCHANT SIDE completes the production merchant account and VAR under Eagle Vision Payments. ENGINEER establishes the approved guarded runtime and destination. DAVID enters `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY` and `DC_NMI_PUBLIC_TOKENIZATION_KEY` directly through that approved secure Functions route, with no recorded values. ENGINEER runs authorized test-mode proof in isolation when eligible and completes post-credential verification. David’s live-switch word is the last action and is stated below. [R21-3][activation] · [R21-2][gates]

### B. Club merge

**STEP ONE, THE ENGINEER WALKTHROUGH PASS.** The Club candidate on the PR #2 line stands walked end to end by the engineer (the Club test package executed in full on the final candidate head, every step PASS with its evidence, the Club authenticated placements passing, the Club restore standing, Family Settings showing the three ruled paid tiers at their ruled prices, the full checks passing on the final head, the Netlify preserve-production configuration verified), so the candidate stands DAVID-TEST-READY with nothing engineer-side standing in front of David's own pass. [R21-4][merge]

**STEP TWO, DAVID'S SIGNED-IN ACCEPTANCE.** David signs in himself and runs his own test pass on the PR #2 candidate as the package directs, and accepts it. The merge then executes only on David's separate merge approval word, given after his acceptance stands complete. **Branch A.** Both portions are open in the record. The exact steps delivered at 4:24 p.m. Central on November 30, 2026 are referenced by the package at the verified `ade4bb8` head. David uses the hosted route only when exact-SHA identity is verifiable or uses the documented exact-checkout fallback. The merge remains HELD. [R21-4][merge] · [Exact David-test package][package] · [R21-1 arrival check][foundation]

### C. Q2 supply when available

- **DAVID.** Supply the Book One edition-matched ASIN or Amazon listing URL. [Canonical checkpoint][checkpoint]
- **DAVID.** Supply edition-specific KDP Bookshelf screenshots. [Canonical checkpoint][checkpoint]
- **DAVID.** Supply the 100-copy order and shipment confirmation and separately confirm physical receipt and count. ENGINEER enters evidence in the canonical checkpoint when supplied. Q2 is independent of checkout activation. Verified physical receipt is required for on-hand or dependent fulfillment promises. [Canonical checkpoint][checkpoint]

The historical November 28 go-live-list original remains a DAVID supply record gap. No David-facing R20-5 item is omitted. The separate Gift Box rate request stays dropped by ruling, while the technical exact-draft landing remains ENGINEER. [Round 20 David list][prior] · [R21-1][foundation]

### D. Live-switch word

**DAVID · LAST.** Give the separate explicit `DC_NMI_LIVE` word only after authorized test-mode proof, merchant account and VAR setup, secure credential entry and engineering verification. [Exact carried package][pack]


[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/0ac8ce607f7e2dd173eab2dcf292d98cc91a7718/docs/launch/2026-11-30-round21-foundation.md
[gates]: https://github.com/eaglevisiondigital/dustincourageous/blob/5d7b28ac113c4b9c470a72f7e28bd26f875d3044/docs/audits/round21-r21-2/README.md
[activation]: https://github.com/eaglevisiondigital/dustincourageous/blob/2ee7bf0b20637bc3eedb00de6b92d8d0680bdac3/docs/launch/2026-11-30-round21-nmi-activation.md
[pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/2ee7bf0b20637bc3eedb00de6b92d8d0680bdac3/docs/launch/2026-11-30-round21-activation-input-pack.md
[merge]: https://github.com/eaglevisiondigital/dustincourageous/blob/d9d8fa2b443e0c1a68c252de0178768e8c1f779e/docs/audits/round21-r21-4/README.md
[production]: https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe
[heads]: ../audits/round21-r21-5/provider-readback.log
[comparison]: ../audits/round21-r21-5/inventory-count.log
[verification]: ../audits/round21-r21-5/README.md
[returns]: ../audits/round21-r21-5/README.md#exact-returns-placements
[risks]: ../audits/round21-r21-5/README.md#duplicate-submission-risks
[static]: ../audits/round21-r21-5/static-readback.log
[shipping]: ../audits/round21-r21-5/shipping-readback.log
[club]: ../audits/round21-r21-5/club-390.log
[store]: ../audits/round21-r21-5/store-spot.log
[checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/41448a4257ec6515f2d4c721b769134fa607720f/docs/launch/2026-11-29-round7-book-one-checkpoint.md#round-16-checkpoint-verification
[print]: https://github.com/eaglevisiondigital/dustincourageous/blob/2840e83ab26a2fc80cf62675dc9af32c7cc2f838/docs/book1/DIGITAL_EDITION_V04_SOURCE_PREPARATION.md
[package]: https://github.com/eaglevisiondigital/dustincourageous/blob/ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2/docs/audits/round6-r6-2/DAVID_TEST.md
[prior]: https://github.com/eaglevisiondigital/dustincourageous/blob/e5feb20ba1454be60648e3017f0279b147ce15a3/docs/launch/2026-11-30-round20-launch-gate-inventory.md
