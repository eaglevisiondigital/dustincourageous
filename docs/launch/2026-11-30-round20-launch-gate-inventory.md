Production serves the marketing site from `main` at `57b37be469569b909095172de0cd5bc392a755b8`, with `available_functions:[]`. Both PRs remain open drafts. Round 20 merged no PR and published no production deploy. **THE SITE CANNOT TAKE A PAYMENT.** [Production deploy][production] · [Current provider read-back][heads]

# Round 20 launch-gate inventory

**29 READY / 43 NOT READY, of 72 gates.** NOT READY owner split **12 ENGINEER / 23 DAVID / 8 MERCHANT SIDE**. Comparison by exact name gives `0` added, `0` dropped, `0` verdict changes and `0` owner changes from R19-5. The table carries the Round 19 verdict and owner and the corresponding Round 20 verdict and owner per gate. R20-1 verified that Round 19's movement was the Gift Box isolated test quote becoming READY and the separately named Gift Box shipping and handling rate remaining NOT READY with owner changed from DAVID to ENGINEER. Round 20 retains those dispositions. [R20-1][foundation] · [R19-5][prior] · [R20-2][gates] · [Count check](../audits/round20-r20-5/inventory-count.log)

## Launch gates

| Gate | Round 19 verdict | Round 19 owner | Round 20 verdict | Round 20 owner | Round 20 evidence and next action |
| --- | --- | --- | --- | --- | --- |
| Sitting A · Authorized sandbox Sale and recurring capability | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Authorized NMI sandbox account's Sale and recurring features. [R20-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting A · `DC_NMI_SANDBOX_MERCHANT_ID` | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Isolated local Netlify Dev Functions environment, read by `previewPaymentGate` through `Netlify.env.get`. [R20-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting A · `DC_NMI_SANDBOX_PRIVATE_API_KEY` | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Same isolated local Functions environment. The server-side adapter uses it for the authorization header at `https://sandbox.nmi.com/api/v5`. [R20-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting A · `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Same local Functions environment; GET `/api/store-preview` exposes the public field as `payment.tokenizationKey` for the isolated browser component. [R20-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting A · Hosted-field test namespace and sandbox redemption compatibility | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Authorized test account, pinned hosted payment component and fixed sandbox REST service. This capability uses no extra environment field. [R20-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · Sandbox approval, decline and ambiguous/failure scenario methods | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Authorized sandbox account and Store hosted component; local checkout receives the component's `paymentToken`. [R20-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · Authorized provider test transaction reconciliation lookup | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Authorized NMI sandbox transaction lookup or report, then the isolated verification record with masked references. This uses no extra application environment field. [R20-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · `BOOK1-PB`, `BOOK1-HC` | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Existing local Store book carts and hosted checkout. [R20-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · `GIFT-BOX` | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Existing local Store Gift Box cart and hosted checkout. [R20-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · `SHIRT-KIDS`, `SHIRT-ADULT` | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Existing local Store shirt carts and hosted checkout. [R20-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Existing local Store tier carts and hosted checkout. [R20-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · Linked Club renewal per tier | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Internal QA plan and authorized NMI sandbox renewal operation and lookup. [R20-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · Tampered client price | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Normal local Store POST with a deliberately invalid client price field. [R20-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · Decline and ambiguous/failure | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Existing Store checkout messages and isolated attempt ledger, reconciled to the authorized provider lookup. [R20-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · Duplicate submission | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Existing local Store POST and its conditional sandbox ledger key. [R20-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting C · Card-hosted-fields first Sale and response contract | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Authorized NMI sandbox `/subscriptions` endpoint and account's card-hosted-field workflow. [R20-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting C · Authorized linked-renewal operation or observation plus lookup | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Authorized NMI sandbox account and subscription/transaction lookup or authenticated report. The application has no renewal-method environment field. [R20-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting C · Provider renewal record's distinct reference, subscription link, amount, status and time | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Provider subscription/transaction lookup or report and sanitized test case evidence. [R20-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting C · Secure operator access if needed | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Authorized NMI test account or lookup interface specified by the method. [R20-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting C · Original order and subscription linkage | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R20-2, with execution on R20-3. A/B/C remain unlanded. Correlate each genuine first order, first transaction, original subscription and independent renewal through the approved provider lookup. [R20-2][gates] · [R20-3][activation] |
| Production marketing hold and both draft PRs | READY | ENGINEER | READY | ENGINEER | Both public PR pages show DRAFT with merge time null. Netlify returns current main `57b37be` with `available_functions:[]`. [Current heads][heads] |
| Approved seller display | READY | ENGINEER | READY | ENGINEER | Store merchant API and footer and the exact Club signup and Family Settings fixtures passed seller display. [Verification][verification] |
| Store Club tiers | READY | ENGINEER | READY | ENGINEER | Exact Store returned `$9.99 / month`, `$19.99 / month` and `$49.00 / month`. [Store][store] |
| Club signup monthly prices | READY | ENGINEER | READY | ENGINEER | Exact Club signup fixture rendered all three monthly prices with paid enrollment held. [Club][club] |
| Family Settings monthly prices | READY | ENGINEER | READY | ENGINEER | Exact authenticated Club Family Settings fixture rendered all three monthly prices with paid enrollment held. [Club][club] |
| Gift Box price and pending shipping presentation | READY | ENGINEER | READY | ENGINEER | Exact Store catalog shows `$69.99`, with shipping identified as pending on that draft. The standalone copy and three-method landing have their own gates. [Store][store] |
| Gift Box shipping and handling rate | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R20-2. RULED AND CONFIGURED on the isolated Store and activation execution candidates at `1500/2299/4500` cents. Exact PR #3 returns `giftBoxPerBoxCents:null`. Carry the reviewed configuration to the authorized Store draft and read back all three totals there. [Rates][shipping] · [R20-2][gates] · [R20-3][activation] |
| Gift Box isolated test quote | READY | DAVID | READY | DAVID | The separate quote request is retired by the November 30 ruling. Current isolated configuration and loopback report `1500/2299/4500` cents. The independent Sitting B case approval remains outstanding. [Rates][shipping] · [R20-3][activation] |
| T-shirt regulated prices | READY | ENGINEER | READY | ENGINEER | Exact preview catalog returned `$19.99` kids and `$25.00` adult. Standalone labels are tracked separately. [Store][store] |
| T-shirt isolated test quote | NOT READY | DAVID | NOT READY | DAVID | Approve the isolated test quote using `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` in isolated Functions. The two approved-shirt Sale cases depend on a complete quote and the applicable pack prerequisites. [R20-3][activation] · [Pack][pack] |
| White T-shirt sample approval | NOT READY | DAVID | NOT READY | DAVID | Approve the physical white T-shirt sample. [Pack][pack] · [R20-1][foundation] |
| Book shipping rates and quotes | READY | ENGINEER | READY | ENGINEER | Exact PR #3 quotes `1598` cents for two standard books and `1499` for one priority book. [Store][store] |
| Multi-book priority delivery terms | NOT READY | DAVID | NOT READY | DAVID | Provide a separate priority delivery ruling if multi-book priority is wanted. The ruled limit is one book. [R20-1][foundation] · [Pack][pack] |
| Draft Store multi-book priority hold | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R20-2. Exact PR #3 returned `201/2998` for two priority books. The isolated candidate returned `400`, retained `1598` for two standard books and preserved the original attempt on replay. Apply the reviewed fix to the authorized Store draft and rerun both quotes and replay there. [Store][store] · [R20-2][gates] |
| Draft Store standalone pricing and pending-rate labels | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R20-2. Exact draft standalone Gift Box and Gear pages still show stale pricing copy. Apply the reviewed correction to root and mirror on the authorized Store draft and compare checkout labels with standalone and catalog pricing. [Store][store] · [R20-2][gates] |
| Draft Store marketing homepage containment | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R20-2. Exact draft homepage measured `390/434`; isolated root and mirror passed `390/390`. Apply the reviewed containment correction to the authorized draft and remeasure both trees on its resulting head. [Store][store] · [R20-2][gates] |
| Locked returns text | READY | DAVID | READY | DAVID | The exact locked policy passed shared source and HTML checks. [Returns table][returns] · [Static][static] |
| All returns placements, including PR #3 legacy mirror | READY | ENGINEER | READY | ENGINEER | All fourteen placements passed exact text comparison, including the legacy Store mirror. [Returns table][returns] |
| PR #3 gated Store behavior | READY | ENGINEER | READY | ENGINEER | Exact Store local fixture returned `201 payment_gated`, zero charge, fulfillment disabled and Pay disabled. [Store][store] |
| PR #3 Book One and Book Two product pages | READY | ENGINEER | READY | ENGINEER | Both book cards and story dialogs passed on exact PR #3 at 1440 and 390 pixels. Book Two remains updates-only. The historical go-live-list original remains a separate record gap. [Store][store] · [R20-1][foundation] |
| PR #2 final David test package | READY | ENGINEER | READY | ENGINEER | R20-4 re-verified the exact package and the documented exact-checkout fallback with HTTP `200`. Hosted access from this executor was denied at the proxy. [R20-4][merge] |
| PR #2 engineering walkthrough | READY | ENGINEER | READY | ENGINEER | R20-4 closed Step One DAVID-TEST-READY on exact PR #2 in the engineer fixture scope, independently of David’s own acceptance. [R20-4][merge] · [Club][club] |
| PR #2 authenticated payment and policy placements | READY | ENGINEER | READY | ENGINEER | Exact local Club Auth/PIN fixture passed Orders & Fulfillment, populated cart and canceled return. Checkout stayed disabled. [Club][club] · [R20-4][merge] |
| PR #2 mobile shell at 320, 390 and 430 pixels | READY | ENGINEER | READY | ENGINEER | Fresh exact-head authenticated fixtures reported 42 surfaces each at 320, 390 and 430 pixels, with zero document overflow. [Per-width output][verification] |
| PR #2 full checks, restoration and preserve-production guard | READY | ENGINEER | READY | ENGINEER | R20-4 re-verified exact-head GitHub build and recovery and both Netlify preserve-production guards. Fresh Club `348 pass`, build successful. [R20-4][merge] · [Test output][verification] |
| Club signed-in acceptance walkthrough | NOT READY | DAVID | NOT READY | DAVID | Run the exact candidate package with the existing approved adult account and Family PIN on desktop and phone. Record candidate SHA, route and per-surface result. [R20-4][merge] |
| Club merge decision | NOT READY | DAVID | NOT READY | DAVID | Give the separate merge word after the engineer walkthrough and David’s own signed-in acceptance stand complete. Merge remains HELD. [R20-4][merge] |
| TLC 2 navy game panels | READY | ENGINEER | READY | ENGINEER | Both exact Club games rendered the navy gradient and passed their interactions at desktop and phone widths. The Store line has no Club game code. [Screenshots][verification] · [Club][club] |
| TLC 3 shared hero text | READY | ENGINEER | READY | ENGINEER | Exact Club retains `c06b8f6`. Established seven complete `NO FEAR HERE!` signs and separate `ADVENTURE AWAITS!` banner; exact Kid Home screenshots rechecked the shared crop. [R20-1][foundation] · [Screenshots][verification] |
| TLC 4 kid and Family Hub full-scroll | READY | ENGINEER | READY | ENGINEER | The exact 320/390/430/1440px synthetic fixtures scrolled 42 surfaces each to their limits. The separate entitled two-page reader fixture remains in the owning record. [Verification][verification] · [R20-4][merge] |
| Club visual design standard | READY | ENGINEER | READY | ENGINEER | Exact shared navy template and child personalization passed the scoped fixture. The R20-1 foundation records 28 observed inline images; the intake lacks independent image filename metadata. [Club][club] · [R20-1][foundation] |
| Published content rules | READY | ENGINEER | READY | ENGINEER | Fresh scoped source scan found `Dear God,` and zero prohibited-language matches; contextual fear uses and the prior 12 published records are documented. The ruled app decision is preserved below. [Verification][verification] · [R20-1][foundation] |
| Production marketing copy and honesty | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R20-2. Exact main has `Pre-Order Now` in 25 tracked HTML files. R20-2 prepared the 25-page update-only copy patch on a detached main base. Authorized marketing release and deployed copy verification remain due. [Static][static] · [R20-2][gates] |
| Payment presentation and disabled controls on both drafts | READY | ENGINEER | READY | ENGINEER | Store returned gated payment, zero charge and disabled Pay. Club rendered `Checkout coming soon` and held paid enrollment. [Store][store] · [Club][club] |
| December 3 canonical checkpoint | READY | ENGINEER | READY | ENGINEER | The canonical record remains armed for December 3, 23:59 CT; count and intake/outcome fields are blank. [Canonical checkpoint][checkpoint] · [R20-1][foundation] |
| Book One 100-copy physical inventory | NOT READY | DAVID | NOT READY | DAVID | Confirm physical receipt and count. Verified receipt of at least 100 clears the on-hand claim and dependent fulfillment promises. [R20-1][foundation] · [Canonical checkpoint][checkpoint] |
| Book One submitted print interior page count | READY | ENGINEER | READY | ENGINEER | Submitted print interior is 39 pages. Digital reader has 40 images including the separate front cover. KDP acceptance awaits edition-specific evidence. [Print source][print] · [R20-1][foundation] |
| Q2 Book One ASIN or Amazon listing URL | NOT READY | DAVID | NOT READY | DAVID | Send Book One’s edition-matched ASIN or Amazon listing URL when available. Checkout activation has its own gates. [R20-1][foundation] · [Canonical checkpoint][checkpoint] |
| Q2 edition-specific KDP Bookshelf screenshots | NOT READY | DAVID | NOT READY | DAVID | Send edition-specific KDP Bookshelf screenshots when available. KDP acceptance remains unestablished. [R20-1][foundation] · [Canonical checkpoint][checkpoint] |
| Q2 100-copy order and shipment evidence | NOT READY | DAVID | NOT READY | DAVID | Send 100-copy order and shipment confirmation for canonical intake and confirm receipt/count separately. [R20-1][foundation] · [Canonical checkpoint][checkpoint] |
| Stock Netlify Dev Blob conditional claim | READY | ENGINEER | READY | ENGINEER | Current isolated concurrency rehearsals retain one original dispatch and order; exact draft and deployed recovery are tracked separately. [R20-2][gates] · [R20-3][activation] |
| Interrupted browser submission | READY | ENGINEER | READY | ENGINEER | Current isolated checkout keeps the low-risk same-session hold. Closed-session buyer recovery remains a separate gate. [R20-2][gates] · [R20-3][activation] |
| Reviewed guard landing on draft PR #3 | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R20-2. Exact PR #3 lacks the reviewed isolated conditional-claim and interruption changes. Apply them to the authorized exact draft and replay the concurrency and same-order tests there. [R20-2][gates] · [Current risks][risks] |
| Production and closed-session reconciliation | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R20-2. Separate-process local recovery returned confirmed `200`, unknown `409`, interrupted `409`, five unchanged files and zero further dispatch. Durable authenticated production recovery and approved authoritative lookup remain due; verify recovery across workers without redispatch. [R20-2][gates] · [Current risks][risks] |
| Dustin Courageous merchant account and VAR | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | Set up the Dustin Courageous merchant account and VAR under Eagle Vision Payments and establish the approved production credential route. [R20-3][activation] · [R20-1][foundation] |
| Guarded Store production runtime and secret destination | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R20-2. Current production/branch preview rejects provider payment. Establish a reviewed guarded production runtime and secret destination, durable recovery, and reconciled fulfillment, entitlement and renewal handling before release. [R20-2][gates] · [R20-3][activation] |
| Secure production credential entry | NOT READY | DAVID | NOT READY | DAVID | After MERCHANT SIDE completes the account/VAR and ENGINEER verifies runtime and destination, enter `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY` and `DC_NMI_PUBLIC_TOKENIZATION_KEY` directly into approved production Functions secrets. [Pack][pack] · [R20-3][activation] |
| Isolated sandbox startup and rehearsal | READY | ENGINEER | READY | ENGINEER | R20-3 executed the isolated normal caller and localhost loopback; provider proof is separately tracked. [R20-3][activation] |
| Authorized provider test-mode proof | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R20-2; R20-3 owns the execution seam. A/B/C remain unlanded. Run only independently eligible authorized cases through the ordinary runtime and reconcile genuine provider outcomes. [R20-2][gates] · [R20-3][activation] |
| Post-credential sandbox reconciliation | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R20-2; R20-3 owns the execution seam. Once genuine secure entry and lookup land, compare browser, Function, ledger and authorized provider/renewal results, then end secret injection. [R20-2][gates] · [R20-3][activation] |
| Post-credential production verification | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R20-2. After runtime, destination, merchant setup and secure entry, verify field presence, durable paid-state recovery, authoritative reconciliation, fulfillment, entitlements and renewals ahead of the live-switch word. [R20-2][gates] · [R20-3][activation] |
| Live-switch word, last | NOT READY | DAVID | NOT READY | DAVID | Issue the separate `DC_NMI_LIVE` word last, after authorized proof, merchant setup, secure entry and engineering checks. [Pack][pack] · [R20-3][activation] |

## December 3 checkpoint

**STANDING VERIFIED-ARMED** for Thursday, December 3, 2026 at **11:59 p.m. Central (23:59 CT)**. **Book One items not found. Physical count blank.** The Thursday deadline falls in launch week. R20-1 recovered the canonical checkpoint and the committed canonical intake reported zero Q2 entries. The Book One ASIN/Amazon URL, edition-specific KDP Bookshelf evidence, and 100-copy order and shipment confirmation are still awaiting David. [Canonical checkpoint][checkpoint] · [R20-1 foundation][foundation]

| Canonical field | Round 20 canonical read-back | Field trigger |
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

When the order, shipment or receipt evidence arrives, DAVID supplies its source and confirms the physical count. ENGINEER reconciles the edition and the confirmed quantities and enters the evidence in the canonical record fields above. A verified physical count of at least 100 clears the on-hand claim and dependent fulfillment promises. If confirmation has not arrived at the deadline, ENGINEER enters `Book One inventory unconfirmed`, the check time, the missing proof and DAVID as follow-up owner. A verified count below 100 is recorded as `Book One inventory shortfall` with the count and shortage. Checkout activation has separate gates. A delay to merchant/VAR setup past December 2 leaves the gated Store, Club testing and Q2 intake available, with the live switch held. [Canonical checkout and inventory sequence][checkpoint]

The committed submitted Book One print interior is **39 pages**. The separate digital reader order has **40 images**, including its front cover. Public listing, orderability, KDP publication and print configuration acceptance are unestablished until the edition-specific Q2 evidence arrives. The Store Book One Amazon URL remains empty. [Print source][print] · [Canonical listing check][checkpoint]

## Activation sequence and current proof state

**FORM AWAITING.** A, authorized NMI sandbox account, is **NOT LANDED**. B, approved payment scenarios, is **NOT LANDED**. C, linked-renewal test method, is **NOT LANDED**. Production merchant account and VAR are **NOT LANDED**. The original linkage capture is **PENDING FIRST AUTHORIZED CHARGE**. The exact 20-entry pack and execution sequence are below with each sitting’s owner and destination. [R20-3 activation][activation] · [Exact carried pack][pack]

1. **MERCHANT SIDE / DAVID.** Establish the merchant account and VAR under Eagle Vision Payments. MERCHANT SIDE owns the setup. The separately authorized sandbox capability, method and lookup support test mode.
2. **DAVID.** Enter the named fields himself through the approved secure route for the relevant environment. Production entry follows merchant, VAR, engineering and destination readiness.
3. **ENGINEER.** Run eligible test-mode cases through the ordinary runtime once their genuine approved inputs land.
4. **ENGINEER.** Perform the post-credential verification, compare the storefront, Function, durable records and authorized provider results, and verify authorized safeguards.
5. **DAVID.** Give the separate live-switch word last.

### Exact R20-3 case states

The quoted browser and Function outcome log matches R19-3 byte for byte. The following states compare each run to that baseline. The real test-mode column applies to the authorized provider run after the listed inputs land.

| Step | Current rehearsal or code state and R19-3 comparison | Real test-mode remainder |
| --- | --- | --- |
| 0 · Secure entry | **PACK-GATED**, same as R19-3. The three named sandbox fields are absent and there is no landed authorization, case approval or linked-renewal method. | A/B/C. MERCHANT SIDE supplies account scope, matched fields, scenario procedures and lookup, and linked-renewal contract and method. DAVID supplies secure entry, approvals and operator access. |
| 1 · Isolated normal runtime preflight | **CODE-VERIFIED and REHEARSED**, same as R19-3. Stock CLI `HTTP 200 sandbox_unavailable; payment.live=false; public component field=ABSENT`, configured assertion exit `1`. Read-only configured fixture `sandbox; payment.live=false; public component field=PRESENT`. | **PACK-GATED** by A's fields and hosted-field test namespace and redemption compatibility, and by B's authorized lookup. ENGINEER verifies the genuine process and compatible hosted-field path. |
| 2 · Book One paperback, standard | **REHEARSED**, same as R19-3. `cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/payments/sale auth+token only; server cents=2298; shipping cents=799; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch`. [Paperback fixture receipt](https://github.com/eaglevisiondigital/dustincourageous/blob/9e37f7986e61015c26eb2062fa5867b499a93235/docs/audits/round20-r20-3/book1-pb-fixture-receipt.png) | **PACK-GATED** by A and B's paperback approval, Sale method and lookup. DAVID approves and MERCHANT SIDE authorizes. ENGINEER reconciles provider Sale, original order and receipt. |
| 2 · Book One hardcover, priority | **REHEARSED**, same as R19-3. `cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/payments/sale auth+token only; server cents=3498; shipping cents=1499; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch`. | **PACK-GATED** by A and B's hardcover approval, Sale and lookup. Same owners as paperback. |
| 3 · Gift Box, standard | **REHEARSED**, same as R19-3. `cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/payments/sale auth+token only; server cents=8499; shipping cents=1500; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch`. [Standard fixture receipt](https://github.com/eaglevisiondigital/dustincourageous/blob/9e37f7986e61015c26eb2062fa5867b499a93235/docs/audits/round20-r20-3/gift-box-standard-fixture-receipt.png) | **PACK-GATED** by A and B's Gift Box approvals, Sale and lookup. DAVID approves the three cases at the ruled rates, MERCHANT SIDE authorizes, ENGINEER reconciles each original order. |
| 3 · Gift Box, priority | **REHEARSED**, same as R19-3. `cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/payments/sale auth+token only; server cents=9298; shipping cents=2299; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch`. [Priority fixture receipt](https://github.com/eaglevisiondigital/dustincourageous/blob/9e37f7986e61015c26eb2062fa5867b499a93235/docs/audits/round20-r20-3/gift-box-priority-fixture-receipt.png) | **PACK-GATED** by A and B, same as Gift Box standard. |
| 3 · Gift Box, overnight | **REHEARSED**, same as R19-3. `cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/payments/sale auth+token only; server cents=11499; shipping cents=4500; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch`. [Overnight fixture receipt](https://github.com/eaglevisiondigital/dustincourageous/blob/9e37f7986e61015c26eb2062fa5867b499a93235/docs/audits/round20-r20-3/gift-box-overnight-fixture-receipt.png) | **PACK-GATED** by A and B, same as Gift Box standard. |
| 3 · Kids shirt | **REHEARSED** to the same R19-3 quote hold. `cart=1; review=visible; sandbox quote hold; default caller POST=422 sandbox_shipping_unset; token widget=absent; adapter=0; records=0; receipt=absent`. Separate synthetic checkout gave `POST=201; adapter=synthetic sale token; record=synthetic_confirmed; merchandise cents=1999; shipping=unset; quote incomplete; synthetic receipt=visible; charge=0; fulfillment=disabled; account adapter=0`. | **PACK-GATED** by A and B's shirt case approval, Sale and lookup. Separate DAVID quote `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` remains **DIAGNOSED-AND-OWNED**. DAVID supplies the quote and case approval, MERCHANT SIDE authorizes Sale and lookup, ENGINEER runs the approved case with the complete quote. |
| 3 · Adult shirt | **REHEARSED** to the same R19-3 quote hold. `cart=1; review=visible; sandbox quote hold; default caller POST=422 sandbox_shipping_unset; token widget=absent; adapter=0; records=0; receipt=absent`. Separate synthetic checkout gave `POST=201; adapter=synthetic sale token; record=synthetic_confirmed; merchandise cents=2500; shipping=unset; quote incomplete; synthetic receipt=visible; charge=0; fulfillment=disabled; account adapter=0`. | **PACK-GATED** by A and B, with the same separate DAVID quote as kids shirt. |
| 4 · Club first charges, child, family and ministry | **REHEARSED**, same as R19-3 for all three tiers. Each `cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/subscriptions auth+token only`. Server cents `999`, `1999`, `4900` respectively. Each `record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch`. First transaction and subscription references persisted separately. [Family fixture receipt](https://github.com/eaglevisiondigital/dustincourageous/blob/9e37f7986e61015c26eb2062fa5867b499a93235/docs/audits/round20-r20-3/club-family-fixture-receipt.png) | **PACK-GATED** by A, B's first-charge approvals and C's first-Sale response contract. MERCHANT SIDE confirms the first Sale and distinct references, DAVID approves each tier and ENGINEER reconciles each result against its original order. |
| 5 · Linked renewal, child, family and ministry | **REHEARSED**, same as R19-3 for all three original orders and subscriptions. Each `loopback HTTP renewal pre-due=none, due=approved; linked order/subscription/first transaction; distinct renewal transaction; replay same renewal; Club access disabled`. Monthly amounts `999`, `1999`, `4900` cents, due `2026-12-30`. | **PACK-GATED** by genuine first charges and C's independent authorized provider renewal or observation, actor, original subscription link, distinct transaction, amount, status and time mapping. MERCHANT SIDE supplies the method and lookup, DAVID approves and arranges access, ENGINEER correlates provider evidence to the original order and first charge. |
| 6a · Tampered price | **REHEARSED**, same as R19-3. `total=400 "Send a preview request ID and a nonempty cart."; line=400 "Choose a valid item and quantity for each cart line."; adapter added=0; records added=0`. | **PACK-GATED** by the eligible preflight and B's approval of the cardless cases. DAVID approves and ENGINEER verifies the two rejections and empty ledger/dispatch delta. |
| 6b · Decline and ambiguous failure | **REHEARSED**, same as R19-3. `402 test_payment_declined`, buyer “The test payment was declined. No test order was confirmed.” `409 test_payment_unknown`, buyer “The test result needs review. Keep this checkout ID and check again.” Both had zero paid orders, subscriptions, access or receipts and one dispatch each across same-ID replay. Pending reload held the original ID and cart and disabled conflicting controls. Browser storage failure gave `checkout POST=0; adapter calls=0`. | **PACK-GATED** by A and B's separate approved decline and failure methods and lookup. MERCHANT SIDE supplies the methods and named authorized lookup, DAVID approves both, ENGINEER retains any uncertain original and reconciles its provider status. |
| 6c · Duplicate submission | **REHEARSED**, same as R19-3 and Round 16. `8 identical submissions -> 1 HTTP 201 and 7 HTTP 409 test_payment_pending; replay HTTP 200 same order/subscription; one adapter dispatch, one durable order, one subscription`. The carried Round 16 record reports the same status counts and original record replay. The carried pack still calls for two overlapping submissions in the authorized provider run. [Round 16 baseline](https://github.com/eaglevisiondigital/dustincourageous/blob/75b0dec049b709110b9ef3a6bc900a7aeea9dae8/docs/audits/round16-r16-2/rehearsal.txt) | **PACK-GATED** by A and B's duplicate/replay approval and lookup. DAVID approves, MERCHANT SIDE supplies the authorized lookup and ENGINEER verifies one provider test transaction, one order and one subscription. |
| 7 · Post-credential verification | **CODE-VERIFIED and REHEARSED** for build/route revision, filtered preflight and ledger/receipt/fixture reference correlation. Same as R19-3. Sanitized read-back reported `recordCount=15; localDispatches=13; linkedRenewals=3; duplicateStatuses=201/409/409/409/409/409/409/409; replay=200; actualNmiCalls=0`. [Masked fixture records](https://github.com/eaglevisiondigital/dustincourageous/blob/9e37f7986e61015c26eb2062fa5867b499a93235/docs/audits/round20-r20-3/fixture-records.json) | **PACK-GATED** by applicable A/B/C entries. ENGINEER checks genuine field presence and scope, authorized lookup, matching storefront/Function/order/subscription and renewal outcomes, then terminates the isolated entry process. |


## Round closing statement

**NOT READY FOR PRODUCTION — 29 READY / 43 NOT READY, of 72 gates. NOT READY owner split 12 ENGINEER / 23 DAVID / 8 MERCHANT SIDE. The site cannot take a payment.**

R20-3 closed **FORM AWAITING**. Zero steps were proven in test mode. The pinned isolated normal caller at `91f436295b71418cff4cf538303a59e437826777` reached eight account-path cases through loopback, three linked fixture renewals and two shirt quote holds with separate synthetic receipts. It recorded zero NMI calls. MERCHANT SIDE owes authorized sandbox scope, methods and lookup, and separately the production merchant account/VAR. DAVID owes secure field entry, case approvals, approval of the linked method, any operator access and the separate shirt quote. ENGINEER owes the eligible provider run and reconciliation when inputs land, plus the release-side work named below. The scoped isolated run has zero further engineer build prerequisites once the applicable inputs land. [R20-3][activation] · [R20-2][gates]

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

Dustin Courageous LLC, DBA Dustin Courageous is the seller. The pictured Gift Box contents and $69.99 price plus shipping and handling stand decided. David ruled $15 standard, $22.99 priority and $45 overnight on November 30, 2026. Club monthly prices remain $9.99 child, $19.99 family and $49 ministry or homeschool. T-shirts remain $19.99 kids and $25 adult. Book shipping remains $7.99 standard per book and $14.99 priority for one book. The returns policy remains locked. [R20-1][foundation] · [Verified rates][shipping]

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

David closed all 25 app decision-walk items on November 30, 2026. Adventure Club membership purchases occur on the website only. Phase 1 is login-free with generic Family Hub content and paid personalization. External links are parent-only. Messaging is one household thread with guardian-controlled child permissions and full parent visibility for verified household members only. Dustin messages are read-only, personalized from approved profile data, with a single David-controlled publishing identity. Church enrollment is by church invitation and guardian approval; ministers have explicit per-group roles. The hard rule is **never any direct message between a child and any adult outside the family, ever, and no non-monitored adult-child conversation; child-targeted church content goes to the family thread with the child tagged.** The retention ruling is **messages visible in the thread for 60 days; moderation and safety records archived 12 months; rewards and trophies permanent in the trophy room; full deletion on account deletion.** The decided app context governs its separate design line. [R20-1][foundation] · [Verification][verification]


### A. Activation Input Pack and merchant setup

**FORM AWAITING · A NOT LANDED · B NOT LANDED · C NOT LANDED · production merchant account and VAR NOT LANDED.** The exact R20-3 package is the byte-identical 20-entry carried package with five A entries, ten B entries and five C entries. `cmp` exited `0`; SHA-256 `743e67c91f2a702022b5d93802bb4655663c9dfab0f7cf989539f7588f9f7e2d`. R20-3 added no supplements. Once MERCHANT SIDE has supplied the approved scope, use one David session for three masked local field entries, one internal QA approval matrix and any necessary authorized operator access. Record presence and approvals by field. [Exact carried package and script][pack] · [Current per-entry landing][activation]

**A · Authorized NMI sandbox account.** MERCHANT SIDE confirms account scope and compatible test tokenization in its approved channel. DAVID enters all three named matched fields himself, once, in the masked local prompt or approved local secret store for isolated Netlify Dev Functions. [R20-3 pack][pack]

| Entry | Owner | Destination | Landing |
| --- | --- | --- | --- |
| Authorized sandbox Sale and recurring capability | MERCHANT SIDE | Authorized NMI sandbox account’s Sale and recurring features | NOT LANDED |
| `DC_NMI_SANDBOX_MERCHANT_ID` | DAVID | Isolated local Netlify Dev Functions environment | NOT LANDED |
| `DC_NMI_SANDBOX_PRIVATE_API_KEY` | DAVID | Same isolated Functions environment, server adapter | NOT LANDED |
| `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | DAVID | Same isolated Functions environment, designated public tokenization component | NOT LANDED |
| Hosted-field test namespace and sandbox redemption compatibility | MERCHANT SIDE | Approved merchant channel, matched account, hosted payment component and sandbox REST service | NOT LANDED |

**B · Approved payment scenarios.** MERCHANT SIDE records supported scenario methods and the authorized lookup and mappings. In the same session DAVID approves or amends each named case in the internal QA plan and records each as approved or held. [R20-3 pack][pack]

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

**C · Linked-renewal test method.** MERCHANT SIDE identifies the first-Sale response contract, test-only independent renewal operation or observation for the original subscription, the authorized actor and lookup or report, and field mapping. In the same session DAVID approves the identified method in the internal QA plan and arranges the actor’s secure access if required. ENGINEER captures the order, first transaction and subscription after the first independently eligible test charge. [R20-3 pack][pack]

| Entry | Owner | Destination | Landing |
| --- | --- | --- | --- |
| Card-hosted-fields first Sale and response contract | MERCHANT SIDE | Authorized NMI sandbox subscription endpoint and card-hosted-field workflow | NOT LANDED |
| Authorized linked-renewal operation or observation plus lookup | MERCHANT SIDE | Authorized sandbox subscription/transaction lookup or authenticated report | NOT LANDED |
| Provider renewal record’s distinct reference, subscription link, amount, status and time | MERCHANT SIDE | Provider subscription/transaction lookup or report and sanitized verification evidence | NOT LANDED |
| Secure operator access if needed | DAVID | Authorized test account or lookup specified by the approved method | NOT LANDED |
| Original order and subscription linkage | ENGINEER | Isolated order and subscription ledger and approved evidence correlation | PENDING FIRST AUTHORIZED CHARGE |

#### Exact carried one-pass execution

Use the immutable [Round 19 isolated activation successor](https://github.com/eaglevisiondigital/dustincourageous/commit/91f436295b71418cff4cf538303a59e437826777), descended from the established draft PR #3 head `e880e9da5fc385eea378bc6c108d10d1fad89d20` and the Round 16 review hold and atomic local ledger. The draft PR #3 still serves the gated synthetic Store preview. This runbook carries the order and dependencies of the original [Round 15 script](https://github.com/eaglevisiondigital/dustincourageous/blob/cc1c64125e08b711938d12836374d484c32f1eb9/docs/launch/2026-11-30-round15-activation-input-pack.md). Round 19 refreshes the isolated candidate in step 1 and applies the ruled Gift Box shipping in step 3. [R16-2 duplicate rehearsal](https://github.com/eaglevisiondigital/dustincourageous/blob/75b0dec049b709110b9ef3a6bc900a7aeea9dae8/docs/audits/round16-r16-2/rehearsal.txt) · [Round 19 execution](https://github.com/eaglevisiondigital/dustincourageous/blob/9e37f7986e61015c26eb2062fa5867b499a93235/docs/launch/2026-11-30-round19-nmi-activation.md)

Keep browser HARs, request bodies, account values and token material out of the durable record. Use case names, status lines, amounts, affirmative linkage checks and masked references in the proof.

| Order | Action on landing | Required evidence and next step |
| --- | --- | --- |
| 0. Secure entry in one David session | MERCHANT SIDE supplies A's capability and token-namespace confirmations, B's provider methods and lookup, and C's first-charge and linked-renewal method. DAVID enters the three A fields in one secure session, approves the available B cases in one QA plan, and arranges C access if required. ENGINEER checks landed status per required entry, account match, lookup schema and authorized actor before each applicable case. | Record only presence/approval and destination by field, plus who can retrieve provider-side test results. With account and scope authorized, run preflight. In a partial landing, run only independently authorized cases and name each held case, field and owner. If C’s first-charge contract is unresolved, hold the Club first charges. If only the renewal method is unresolved, preserve completed first-charge evidence and hold the linked renewals. If token namespace or account authority is unresolved, hold provider submissions before entering test card data. |
| 1. Isolated normal runtime preflight | On the pinned sandbox candidate in a fresh local checkout, first verify `git rev-parse HEAD` reports `91f436295b71418cff4cf538303a59e437826777`. The Round 19 candidate carries the isolated normal caller onto the GitHub-established Store successor, requires distinct first and subscription references, and includes the protected read-only preflight. Then run locked `npm ci --ignore-scripts --no-audit --no-fund` with a writable cache and `node scripts/build-store-preview.cjs`. Start Netlify Dev offline on the isolated Linux machine using the previously exercised CLI 27.20.1 recipe `netlify dev --offline --internal-disable-edge-functions --port 48893`; use `http://127.0.0.1:48893/store-preview/`. Confirm the isolated machine or container restricts inbound access to the engineering operator. The tested CLI listens on a wildcard interface, so loopback URL use alone does not isolate the listener. Keep public tunnels and forwarded listeners disabled. In that process use the injected `NETLIFY_DEV` and set the engineer-only `DC_NMI_SANDBOX_ENABLED=true` switch. Verify `GET /api/store-preview` against that same loopback origin with `node scripts/store-sandbox-preflight.mjs <full tested SHA> sandbox`. | Quote `Loaded function store-preview`, HTTP 200, `payment.mode=sandbox`, `payment.live=false`, only designated public tokenization field present, correct runtime SHA, and isolated sandbox ledger selection `.netlify/store-sandbox-orders` on the local filesystem. Do not print the GET body. Use a fresh browser context and confirm it mounts authorized test hosted fields in a complete review after the A compatibility approval. A synthetic mode, unexpected origin, absent field, or non-isolated context stops provider submissions. If passed, run books. |
| 2. Book One one-time Sales | Use two one-item normal browser checkouts: `BOOK1-PB` with standard shipping and `BOOK1-HC` with priority, each with a fresh checkout ID. Enter the approved sandbox test scenario only through the hosted fields. The normal POST must invoke the default Store Function, account gateway and `/payments/sale`. | For each, quote HTTP 201, `sandbox_confirmed`, exact test amount 2298 or 3498 cents and respective shipping 799 or 1499 cents, browser receipt, zero actual charge and disabled fulfillment. Match `order.id`, `order.payment.reference` and the provider's sandbox Sale `id`, amount, outcome and time. If the first token redemption cannot be confirmed, stop succeeding provider cases and record the exact owner/dependency. Then run independently quoted merchandise. |
| 3. Gift Box and shirts | Verify the three server-owned Gift Box rates and the separate DAVID-approved shirt quote in the isolated runtime. Use one-unit carts for `GIFT-BOX`, `SHIRT-KIDS` and `SHIRT-ADULT` on the same Store route and approved hosted Sale scenario. The three server merchandise amounts are 6999, 1999 and 2500 cents. Run Gift Box standard at 8499 cents with 1500 shipping, priority at 9298 cents with 2299 shipping, and overnight at 11499 cents with 4500 shipping. Each shirt adds the separate approved shirt quote. | For each eligible case, quote complete quote, server total, HTTP 201, `sandbox_confirmed`, receipt, zero actual charge and disabled fulfillment, and reconcile provider reference/amount/status as for books. For a missing shirt quote, record `422 sandbox_shipping_unset` or the matching browser quote hold, the exact missing field and DAVID as owner. Use the book rate only for books. Then run Club independently. |
| 4. Club first charges | For `CLUB-CHILD`, `CLUB-FAMILY` and `CLUB-MINISTRY`, submit three fresh one-tier checkouts through normal Store hosted fields and the same Function. Verify the authorized card up-front Sale uses `/subscriptions`. | Each passing case shows HTTP 201, `sandbox_confirmed`, first charge and monthly cents 999, 1999 or 4900, paired but distinct first transaction `transaction_id` and subscription `id`, expected next date, receipt, zero actual charge and no Club access/fulfillment. Match the first transaction to `order.payment.reference` and subscription to `order.subscription.id`. If the transaction and subscription references are equal or the response lacks either, retain the same checkout ID in the unknown outcome state and reconcile through the approved lookup. Record exact missing-contract or response stops by tier, then run linked renewal for established first charges. |
| 5. Linked renewal | Use Sitting C's exact method with its authorized actor on each established subscription. Retrieve the independent renewal from the approved lookup/report. Reconcile it using the exact provider field mapping with the initial transaction, subscription, original local order tag, amount, status and time. | Quote the distinct provider test renewal outcome, verified same subscription and original order, amount/time check and access held. If only schedule setup exists or a first charge is unproven, name that exact hold, owner and tier. A method that cannot produce independent evidence stays MERCHANT SIDE-owned. Then run safety. |
| 6a. Tampered price | On the already configured local route, send two fresh same-origin POST requests with a valid one-item cart structure, one with an extra client-supplied total-price field and one with a cart-line price field. Both use the normal route without card or token data. | Quote HTTP 400 and `Send a preview request ID and a nonempty cart.` for the total-price field. Quote HTTP 400 and `Choose a valid item and quantity for each cart line.` for the cart-line price field. Verify zero provider dispatches and zero new checkout records for both. Then run decline/failure. |
| 6b. Decline and ambiguous failure | Using two independent approved provider scenarios and fresh checkout IDs, submit the agreed one-tier Club card cases through the hosted fields. Check the browser result and authoritative sandbox lookup for the same attempts using the approved checkout-reference correlation and authorized actor. For uncertain failure retain the original checkout ID and use only the approved lookup or same-checkout replay. If a tab closes or a new browser session starts, identify the prior attempt in the isolated ledger and approved provider lookup before opening a fresh checkout; the retained review state applies to the original browser session. | Quote decline HTTP 402 `test_payment_declined` and uncertain outcome HTTP 409 `test_payment_unknown` if observed, corresponding buyer messages, no approved local order, no Club access or receipt, and the observed provider transaction/subscription count. If the provider outcome is itself uncertain, preserve the held state and the provider-side reconciliation remainder. Then run duplicate. |
| 6c. Duplicate submission | Use the same authorized one-tier sandbox checkout, request ID, cart and selection for two concurrent normal route submissions and an identical replay. Keep the token transient within the isolated harness. Do not generate a new ID for replay. | Quote the first HTTP 201, overlap HTTP 409 `test_payment_pending` or HTTP 200 for an already-saved result, then HTTP 200 replay with the same order and subscription. Verify exactly one provider dispatch, test transaction, order and subscription using case/ledger/provider amounts and references. Then reconcile. |
| 7. Post-credential verification | ENGINEER compares storefront, Function, isolated ledger and authenticated provider outcomes for every expected case. Remove the secret injection by terminating the isolated process when done. Publish a sanitized report with tested SHA, per-case expected/observed results, mode, source evidence and exact held owner/action. | Quote actual sandbox counts, each safety result, renewal linkage by tier, no production/fulfillment/access change and outstanding dependencies. Declare provider test-mode proof complete only when every required real case has the expected evidence. The live-only sequence below gives the separate release dependencies. |

**Separate DAVID items.** The isolated shirt test quote remains owed at `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` in isolated Functions. Approve the physical white T-shirt sample. Supply revised multi-book priority terms if that option is wanted. The one-book priority ruling stands. [R20-3 pack][pack] · [R19-5][prior]

**Production path.** MERCHANT SIDE owns the production Dustin Courageous LLC merchant account and VAR under Eagle Vision Payments. This is NOT LANDED. After account, VAR, guarded runtime and the approved production credential route are ready, DAVID enters `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY` and `DC_NMI_PUBLIC_TOKENIZATION_KEY` directly into production Functions secrets through that approved route. That entry is NOT LANDED. ENGINEER runs the post-credential engineering verification. The separate live-switch word is item D. [R20-3 activation][activation]


### B. Club merge

**STEP ONE, THE ENGINEER WALKTHROUGH PASS — ENGINEER, DAVID-TEST-READY** on `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2`. The Club candidate on the PR #2 line stands walked end to end by the engineer (the Club test package executed in full on the final candidate head, every step PASS with its evidence, the Club authenticated placements passing, the Club restore standing, Family Settings showing the three ruled paid tiers at their ruled prices, the full checks passing on the final head, the Netlify preserve-production configuration verified), so the candidate stands DAVID-TEST-READY with nothing engineer-side standing in front of David's own pass. The walkthrough and authenticated placements evidence is the documented exact-checkout fixture. R20-4 re-verified the package, local entry transport, GitHub checks and production guards. [Owning walkthrough record][r19-4] [Package][package] [Fresh resolver output](https://github.com/eaglevisiondigital/dustincourageous/blob/563e5d5a193549fd6c90710d8eb9998ebc9fe1ba/docs/audits/round20-r20-4/netlify.log)

**STEP TWO, DAVID'S SIGNED-IN ACCEPTANCE — DAVID, OPEN.** David signs in himself and runs his own test pass on the PR #2 candidate as the package directs, and accepts it. The merge then executes only on David's separate merge approval word, given after his acceptance stands complete. [Package][package]

**HOLD.** The merge stays HELD until the engineer walkthrough pass stands complete AND David's signed-in acceptance stands complete AND David gives his separate merge word. Both PRs remain open drafts at their verified heads. No merge, ready-for-review transition or production publication occurred in this handoff. [PR #2][club-pr] [PR #3][store-pr] [Production deploy][production]

### C. Q2 supply when available

- **DAVID.** Supply the edition-matched Book One ASIN or Amazon listing URL. [Canonical checkpoint][checkpoint]
- **DAVID.** Supply the edition-specific KDP Bookshelf screenshots. [Canonical checkpoint][checkpoint]
- **DAVID.** Supply the 100-copy order and shipment confirmation and separately confirm physical receipt and count. ENGINEER enters verified evidence in the canonical checkpoint. Q2 is independent of checkout activation; verified physical receipt controls the on-hand claim and dependent fulfillment promises. [Canonical checkpoint][checkpoint]

The R19-5 list carries no other unaccounted David item. The separate Gift Box rate ruling and isolated quote-field request were dropped by the November 30 ruling and the verified isolated configuration. The Gift Box case approval remains in Sitting B. Remaining merchandise and secure-entry items are carried in Section A. The historical November 28 go-live-list original remains a DAVID supply record gap, while the submitted master count is settled. [R19-5][prior] · [R20-1][foundation] · [Configured rates][shipping]

### D. Live-switch word

**DAVID · LAST.** Give the separate, explicit `DC_NMI_LIVE` word after authorized test-mode proof, merchant account and VAR setup, secure credential entry and engineering checks all stand complete. [R20-3 pack][pack]

[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/7ca56d708c63f9b594fde0a73ffe44d83471bad2/docs/launch/2026-11-30-round20-foundation.md
[gates]: https://github.com/eaglevisiondigital/dustincourageous/blob/cb44a144a00eb4d197b7359fba4819c190dc6faf/docs/audits/round20-r20-2/README.md
[activation]: https://github.com/eaglevisiondigital/dustincourageous/blob/9e37f7986e61015c26eb2062fa5867b499a93235/docs/launch/2026-11-30-round20-nmi-activation.md
[pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/9e37f7986e61015c26eb2062fa5867b499a93235/docs/launch/2026-11-30-round20-activation-input-pack.md
[merge]: https://github.com/eaglevisiondigital/dustincourageous/blob/563e5d5a193549fd6c90710d8eb9998ebc9fe1ba/docs/audits/round20-r20-4/README.md
[prior]: https://github.com/eaglevisiondigital/dustincourageous/blob/42060ec77c690fad94ac727251ef7b265e2ca3c9/docs/launch/2026-11-30-round19-launch-gate-inventory.md
[production]: https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe
[heads]: ../audits/round20-r20-5/README.md#github-and-netlify
[verification]: ../audits/round20-r20-5/README.md
[returns]: ../audits/round20-r20-5/README.md#exact-returns-placements
[risks]: ../audits/round20-r20-5/README.md#duplicate-submission-risks
[static]: ../audits/round20-r20-5/static-readback.log
[shipping]: ../audits/round20-r20-5/shipping-readback.log
[club]: ../audits/round20-r20-5/club-phone.log
[store]: ../audits/round20-r20-5/store-spot.log
[checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/41448a4257ec6515f2d4c721b769134fa607720f/docs/launch/2026-11-29-round7-book-one-checkpoint.md#round-16-checkpoint-verification
[print]: https://github.com/eaglevisiondigital/dustincourageous/blob/2840e83ab26a2fc80cf62675dc9af32c7cc2f838/docs/book1/DIGITAL_EDITION_V04_SOURCE_PREPARATION.md
[r19-4]: https://github.com/eaglevisiondigital/dustincourageous/blob/fbf897ad2059dfae6d65bd1c9ec70886c818145e/docs/audits/round19-r19-4/README.md
[club-pr]: https://github.com/eaglevisiondigital/dustincourageous/pull/2
[store-pr]: https://github.com/eaglevisiondigital/dustincourageous/pull/3
[package]: https://github.com/eaglevisiondigital/dustincourageous/blob/ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2/docs/audits/round6-r6-2/DAVID_TEST.md
