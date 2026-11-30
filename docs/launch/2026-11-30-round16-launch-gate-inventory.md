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

## December 3 checkpoint

**STANDING VERIFIED-ARMED for Thursday, December 3, 2026 at 11:59 p.m. Central. Book One items not found. Physical count blank.** If evidence arrives, ENGINEER records its source and Central receipt time, edition, ordered and shipped counts, delivery date and filing reference in the canonical record. DAVID supplies the physical receipt count. A verified count of at least 100 clears the 100-copy on-hand claim and dependent fulfillment promises. If evidence or a physical confirmation is absent at the deadline, ENGINEER records `Book One inventory unconfirmed`. A verified count below 100 is logged as `Book One inventory shortfall` with the actual count. Checkout activation uses separate gates. If merchant account and VAR setup slips past December 2, the gated Store and Club verification and Q2 intake continue and the live switch carries forward. [Canonical fields and deadline procedure][checkpoint]

## Activation sequence

1. **MERCHANT SIDE** establishes the Dustin Courageous LLC production merchant account and VAR under Eagle Vision Payments. The authorized sandbox capability, provider approval/decline methods and linked-renewal operations belong to the three sittings in the David list.
2. **DAVID** completes the authorized isolated sandbox entry through the secure route. For production separately, use the approved Functions secret route after the runtime, account and VAR are established.
3. **ENGINEER** executes the authorized test-mode proof in the order below as independently eligible entries land.
4. **ENGINEER** compares test and production configuration guard behavior and runs the post-credential verification pass. Record destination and presence by field name. Preserve the supplied merchant, order and renewal evidence in its approved locations.
5. **DAVID** issues the separate live-switch word last, following provider proof and all production prerequisites.

[Activation Input Pack][pack] · [Executed rehearsal and production gaps][activation]

## Ordered test run after the pack lands

| Step | Owner | Action and evidence |
| --- | --- | --- |
| 0. One secure session | DAVID | After MERCHANT SIDE provides A/B/C authority and approved workflow, enter A fields, approve B scenarios, and record approved C method and access in the QA plan. ENGINEER checks each eligible field and exact approved account, namespace and actor before continuing. |
| 1. Ordinary runtime preflight | ENGINEER | Use the isolated candidate at `613a87a37257c7f93a4a1226c77df5aa5241c0f5`. Run locked install, Store preview build and the pack’s local Netlify Dev startup. Bind access to the isolated operator and verify the ordinary Function route provides only the public browser field, fixed sandbox context, guarded local order store and matching Git SHA. |
| 2. Book payment tests | ENGINEER | Open a fresh checkout for paperback standard and hardcover priority with approved sandbox hosted fields. Record server shipping, total, mode, test result, order and buyer confirmation. Match amount and transaction reference to authorized sandbox evidence. |
| 3. Merchandise tests | ENGINEER | Run gift box and kids’ and adult shirts on fresh orders once each separate approved quote and hosted scenario is available. The Gift Box and shirt fields use their separate quotes. Record holds where input is still pending. |
| 4. Club first charges | ENGINEER | Run Child, Family and Ministry first charges on fresh checkouts. Verify first transaction and subscription references are distinct and linked to the original local order, correct monthly amount and next date. Record no actual charge or entitlement change in the sandbox. |
| 5. Linked renewals | ENGINEER | Use the exact approved independent renewal operation or observation. Match distinct renewal transaction, original subscription/order, amount, status and time. Mark any tier held if first-charge linkage or the method is unavailable. |
| 6. Safety cases | ENGINEER | Run the approved client-price validation, separate decline and uncertain outcome cases, and concurrent and replay checks through the ordinary runtime. Verify the held identity, expected response and no duplicate provider dispatch or paid order. |
| 7. Post-credential proof | ENGINEER | Compare storefront, runtime gate, order and subscription evidence, and authorized provider results per case. Quote sanitized results and exact held owners. Remove secret injection by terminating the isolated runtime and retain references only through the approved evidence route. |

[Immutable R16-1 script and evidence criteria][pack]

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

[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/e590e46cc3fc53014aa67d61d3f713db237a3a97/docs/launch/2026-11-30-round16-foundation.md
[pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/8cc2e58742d5f4a82d6e6027be0fc9fe9177fd3a/docs/launch/2026-11-30-round16-activation-input-pack.md
[activation]: https://github.com/eaglevisiondigital/dustincourageous/blob/8cc2e58742d5f4a82d6e6027be0fc9fe9177fd3a/docs/launch/2026-11-30-round16-nmi-activation.md
[r2]: https://github.com/eaglevisiondigital/dustincourageous/blob/75b0dec049b709110b9ef3a6bc900a7aeea9dae8/docs/audits/round16-r16-2/README.md
[r3]: https://github.com/eaglevisiondigital/dustincourageous/blob/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/README.md
[scroll]: https://github.com/eaglevisiondigital/dustincourageous/blob/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/club/scroll-results.md
[pagecount]: https://github.com/eaglevisiondigital/dustincourageous/blob/c173cde6e382ff7629c90d8f401264c82b672dbd/docs/audits/round16-r16-3/book-one-page-count.md
[checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/41448a4257ec6515f2d4c721b769134fa607720f/docs/launch/2026-11-29-round7-book-one-checkpoint.md#round-16-checkpoint-verification
[clubpackage]: https://github.com/eaglevisiondigital/dustincourageous/blob/ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2/docs/audits/round6-r6-2/DAVID_TEST.md
[r15inv]: https://github.com/eaglevisiondigital/dustincourageous/blob/bff1a5f33dfb67a56f8d81e6b08795e5bab1871a/docs/launch/2026-11-30-round15-launch-gate-inventory.md
[r15]: https://github.com/eaglevisiondigital/dustincourageous/blob/bff1a5f33dfb67a56f8d81e6b08795e5bab1871a/docs/audits/round15-r15-5/README.md#complete-david-list
[pr2]: https://github.com/eaglevisiondigital/dustincourageous/pull/2
[clubci]: https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46481667495
[production]: https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe
[provider]: ../audits/round16-r16-5/provider-readback.json
[heads]: ../audits/round16-r16-5/remote-heads.log
[static]: ../audits/round16-r16-5/static-spot.log
[club]: ../audits/round16-r16-5/club-spot.log
[store]: ../audits/round16-r16-5/store-spot.log
[verification]: ../audits/round16-r16-5/README.md
