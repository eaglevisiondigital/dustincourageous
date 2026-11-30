# Round 13 launch gate inventory

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `r13-4/launch-gate-inventory`.

Production serves the marketing site from `main` at `57b37be469569b909095172de0cd5bc392a755b8`. PR #2 and PR #3 remain open drafts and unmerged. Round 13 published no production deploy. **The site cannot take a payment.** [Production deploy][production] · [PR #2][pr2] · [PR #3][pr3]

**NOT READY FOR PRODUCTION.** Netlify reports `state=ready`, `context=production`, `branch=main`, `commit_ref=57b37be469569b909095172de0cd5bc392a755b8`, `available_functions=[]` and “No functions deployed.” GitHub reports `state=open draft=true merged=false` for PR #2 at `0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3` and PR #3 at `02c141852c5d71665feffe0e977dd1546efb9b42`. [Production deploy][production] · [GitHub opening head reconciliation][foundation]

## Activation Input Pack

David can complete sittings A, B and C in one short session after Merchant Side supplies the prerequisites. The isolated Functions process receives the three sandbox inputs through David's approved masked local prompt or local secret store. The internal QA plan receives case names and approvals. **A NOT LANDED · B NOT LANDED · C NOT LANDED.** [Round 13 David package][pack]

| Sitting and gate | Verdict | Owner | Exact next action and destination |
| --- | --- | --- | --- |
| Activation Input Pack prepared | READY | ENGINEER | R13-1 published the three grouped sittings, checks and ordered one-pass evidence requirements. Secure entry follows the sitting rows below. [Round 13 David package][pack] |
| A · Authorized sandbox Sale and recurring capability | NOT READY | MERCHANT SIDE | Confirm authority and both capabilities in the authorized Eagle Vision Payments NMI test account and supply the matched fields through the approved merchant channel. [Pack][pack] |
| A · `DC_NMI_SANDBOX_MERCHANT_ID` | NOT READY | DAVID | Enter through the approved masked local prompt or local secret store into the isolated Netlify Dev Functions process. [Pack][pack] |
| A · `DC_NMI_SANDBOX_PRIVATE_API_KEY` | NOT READY | DAVID | Enter through the same secure route into the isolated Functions process for server-side adapter authorization. [Pack][pack] |
| A · `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | NOT READY | DAVID | Enter through the same secure route into the isolated Functions process for the gated catalog's hosted-field initializer. [Pack][pack] |
| A · Hosted-field token namespace and redemption compatibility | NOT READY | MERCHANT SIDE | Confirm the matched sandbox account and its pinned hosted-fields token namespace work with the authorized sandbox REST adapter. Confirm in the approved merchant channel. [Pack][pack] |
| B · Approval, decline and ambiguous/failure provider methods | NOT READY | MERCHANT SIDE | Confirm permitted mechanisms at official server catalog prices in the authorized sandbox and account-hosted fields. The Store POST receives `paymentToken`. [Pack][pack] |
| B · Authorized reconciliation lookup | NOT READY | MERCHANT SIDE | Name the approved sandbox lookup/report, actor, reference, `order_details.order_id`, outcome, amount and timestamp fields, and indicate where sanitized outcomes belong. [Pack][pack] |
| B · `BOOK1-PB` and `BOOK1-HC` | NOT READY | DAVID | Approve both local Store book checkout cases in the internal QA plan. [Pack][pack] |
| B · `GIFT-BOX` | NOT READY | DAVID | Approve the local Gift Box checkout case in the internal QA plan when the independent test quote is authorized. [Pack][pack] |
| B · `SHIRT-KIDS` and `SHIRT-ADULT` | NOT READY | DAVID | Approve both local Store shirt checkout cases in the internal QA plan when the independent test quote is authorized. [Pack][pack] |
| B · `CLUB-CHILD`, `CLUB-FAMILY` and `CLUB-MINISTRY` first charges | NOT READY | DAVID | Approve the local checkout case per tier in the internal QA plan. [Pack][pack] |
| B · Linked Club renewal per tier | NOT READY | DAVID | Approve each tier for the authorized sandbox renewal case in the internal QA plan. [Pack][pack] |
| B · Tampered client price | NOT READY | DAVID | Approve the normal local Store POST validation case in the internal QA plan. [Pack][pack] |
| B · Decline and ambiguous/failure | NOT READY | DAVID | Approve both supported outcomes in the internal QA plan for the isolated checkout and provider reconciliation. [Pack][pack] |
| B · Duplicate submission | NOT READY | DAVID | Approve the same-checkout Store replay using the same `requestId` in the internal QA plan. [Pack][pack] |
| C · Hosted first Sale and response contract | NOT READY | MERCHANT SIDE | Confirm the authorized sandbox subscription contract for `type`, `amount`, `plan_amount`, `plan_payments`, `month_frequency`, `day_of_month`, `start_date`, `payment_details.payment_token` and `order_details.order_id`, and distinct `transaction_id` and `id` response fields. [Pack][pack] |
| C · Linked-renewal operation or observation plus lookup | NOT READY | MERCHANT SIDE | Name the approved test-only method, authorized actor and authenticated subscription/transaction lookup or report that gives an independent renewal. [Pack][pack] |
| C · Provider renewal result field mappings | NOT READY | MERCHANT SIDE | Identify distinct renewal reference, linked subscription, amount, status and time fields in the authorized lookup/report. [Pack][pack] |
| C · Secure operator access if required | NOT READY | DAVID | Arrange access through the approved NMI test account route once the authorized renewal method identifies the actor and interface. [Pack][pack] |
| C · Original order and subscription linkage | NOT READY | ENGINEER | R13-5 correlates the isolated ledger and approved lookup through `order.id`, `order.payment.reference`, `order.subscription.id`, `order.subscription.monthlyCents`, `order.subscription.nextBillingDate`, `transaction_id`, `id` and `order_details.order_id`. [Rehearsal and code verification][proof] · [Pack][pack] |

## One-pass execution and proof state

**Mode B. NMI test-mode proof is PACK-GATED.** The draft Store head `02c1418` has its synthetic route. R13-5 rehearsed `87b710f`, whose runtime matches its closing branch head `312a71609e64fda353f028b0ce48ac570d8a3cbe`, using substituted transport. It carried the existing field and operational inputs forward without adding a payment-pack field. The run returned `5 account-path variants; 3 sandbox shipping holds with separate synthetic receipts; 3 linked fixture renewals; decline/failure/duplicate covered; actual NMI calls=0` and the candidate unit suite returned `tests 29`, `pass 29`, `fail 0`. [R13-5 run][proof] · [Round 13 David package][pack]

| Order and gate | Verdict | Owner | Exact next action and evidence |
| --- | --- | --- | --- |
| 0 · Pack authority, secure sandbox entry and scenario approval · PACK-GATED A/B/C | NOT READY | DAVID | Use sittings A–C in one secure session after Merchant Side's authorizations. Record only presence, approval and destination by field. [Pack][pack] |
| Isolated runtime wiring · REHEARSED AND CODE-VERIFIED | READY | ENGINEER | Preserve the isolated route, default caller and gate. R13-5 reported `catalog=200 sandbox; live=false; only public component marker returned`, `production=404; branch-deploy=404`, and `503 sandbox_configuration_missing; adapter=0; records=0` with missing account fields. [Rehearsal][proof] |
| 1 · Isolated authorized preflight · PACK-GATED A/B | NOT READY | ENGINEER | R13-5 verifies candidate `87b710fb1292f6fbc2a6f5b9d4c445b069f20395` or a matching R13-5 successor, runs locked `npm ci --ignore-scripts --no-audit --no-fund` and `node scripts/build-store-preview.cjs`, then starts Netlify Dev offline on loopback. Check HTTP 200, `NETLIFY_DEV` context, `DC_NMI_SANDBOX_ENABLED`, sandbox mode, live disabled, designated public tokenization field presence only and isolated ledger `local-store-test-orders`. Confirm account and hosted-token compatibility before entering approved test data. [Pack][pack] · [R13-5 execution][proof] |
| 2 · Paperback and hardcover · REHEARSED, PACK-GATED A/B | NOT READY | ENGINEER | The loopback returned HTTP 201 and 200 replay for each book, using `/payments/sale`, a ledger record and a visible receipt. The totals were `2298` and `3498` cents, `charge=0`, `fulfillment=disabled`. After the pack lands, run both normal hosted-field Sales, correlate each provider reference to order and receipt and quote the result. [Rehearsal][proof] |
| 3a · Gift Box payment · REHEARSED to quote hold, PACK-GATED A/B plus quote | NOT READY | ENGINEER | The account path stopped at `422 sandbox_shipping_unset`. The separate synthetic run produced HTTP 201 and a visible fixture receipt. Adapter dispatches on the account path were zero. R13-5 runs the normal case once the independent Gift Box quote and sandbox inputs land. [Rehearsal][proof] |
| 3b · Kids and adult shirt payments · REHEARSED to quote holds, PACK-GATED A/B plus quote | NOT READY | ENGINEER | Both account-path quotes stopped at `422 sandbox_shipping_unset`. Both synthetic runs produced HTTP 201 and visible fixture receipts. Adapter dispatches on the account path were zero. R13-5 runs both normal cases after the separately approved shirt quote and sandbox inputs land. [Rehearsal][proof] |
| 4 · Three Club first charges · REHEARSED, PACK-GATED A/B/C | NOT READY | ENGINEER | The loopback returned HTTP 201 for each tier through `/subscriptions`, with first and subscription references and recurring amounts of `999`, `1999` and `4900` cents. Then capture each authorized provider first charge and its distinct subscription reference at the ruled monthly tier. [Rehearsal][proof] |
| 5 · Linked renewals · REHEARSED with fixture, PACK-GATED C | NOT READY | ENGINEER | Each loopback tier produced a distinct fixture renewal linked to its first transaction, subscription and original order. The independent NMI renewal operation, retrieval path and response fields await Sitting C. Run or observe the approved operation on each original subscription and reconcile its independent result to the original order. [Rehearsal][proof] · [Pack][pack] |
| 6a · Tampered price other than server price · REHEARSED | NOT READY | ENGINEER | R13-5 reported `total=400` with “Send a preview request ID and a nonempty cart.” and `line=400` with “Choose a valid item and quantity for each cart line.” It reported `adapter added=0` and `records added=0`. R13-5 runs modified total and cart-line prices without a token and records HTTP 400, the rejection copy and zero dispatches or new checkout records. [Rehearsal][proof] |
| 6b · Decline and ambiguous/failure · REHEARSED, PACK-GATED A/B | NOT READY | ENGINEER | R13-5 reported `402 test_payment_declined` and `409 test_payment_unknown` with no paid order, subscription, Club access or receipt. R13-5 runs the two approved mechanisms and reconciles provider and isolated ledger outcomes, keeping access and fulfillment held. [Rehearsal][proof] |
| 6c · Duplicate submission · REHEARSED, PACK-GATED A/B | NOT READY | ENGINEER | R13-5 reported `201 confirmed + 409 processing; replay 200 same order/subscription; one adapter dispatch, one order, one subscription`. R13-5 repeats the concurrent submission and same-checkout replay. Expected evidence is HTTP 201 first, HTTP 409 or 200 overlap, HTTP 200 replay and one provider transaction, order and subscription. [Rehearsal][proof] |
| 7 · Sandbox post-credential verification · PACK-GATED A/B/C | NOT READY | ENGINEER | R13-5 issues the sanitized exact-head reconciliation across browser, Function, ledger and authenticated provider results, quoting counts, linked renewals, safeguards and precise stops. Terminate the isolated process after verification. [Rehearsal][proof] · [Pack][pack] |

## Draft candidates and ruled surfaces

| Gate | Verdict | Owner | Exact next action and evidence |
| --- | --- | --- | --- |
| Production marketing deployment and draft holds | READY | ENGINEER | Keep production on `main` and both open drafts held. Netlify and GitHub returned the published state and draft metadata recorded above. R13-2 resolved Club production guard exits `[0,1]` for automatic base discovery, explicit Club package and root fallback. [Production][production] · [R13-2 candidate records][lines] |
| PR #2 Club candidate and final test package | READY | ENGINEER | Retain `0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3` and the corrected test package. R13-2 closed Case A DAVID-TEST-READY. Fresh equivalent local full checks returned `tests 348`, `pass 348`, `fail 0`, with Vite build and Edge Function syntax checks passing. [R13-2 Club evidence][lines] · [David's test package][club-package] |
| Club restore | READY | ENGINEER | Preserve the isolated restore path. The fresh exact-head run returned `PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification` and `PASS: 94 Auth/PostgREST checks; synthetic data remains only in disposable container for teardown`. [R13-2 restore][lines] |
| Club authenticated placements | READY | ENGINEER | Retain the populated cart, canceled checkout return and Orders & fulfillment. The authenticated Club fixture recorded all three verbatim at 1440, 320, 390 and 430 px. Payment stayed gated. [R13-2 placements][lines] |
| Club mobile shell | READY | ENGINEER | Retain the shared shell. Chromium reported `26 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors` at each of 320, 390 and 430 px. [R13-2 viewport evidence][lines] |
| Club Membership & Settings and Store tier displays | READY | ENGINEER | Retain the shared `shared/club-membership-tiers.json` catalog. R13-2 confirmed matching SHA-256 on both heads, matching desktop and phone labels, the ruled seller, and zero paid-enrollment buttons. Child $9.99, Family $19.99, and Ministry or homeschool $49 monthly. [R13-2 display evidence][lines] |
| David's signed-in Club test | NOT READY | DAVID | Open the preview linked from PR #2, check the exact candidate SHA, sign in with the adult account and Family PIN, and record each package result on desktop and phone after the engineer candidate is ready. [David's test package][club-package] · [PR #2][pr2] |
| David's Club merge word · HELD | NOT READY | DAVID | Give the separate merge word after the Club walkthrough passes and David's signed-in results stand complete. [R13-2 merge hold][lines] |
| PR #3 gated Store preview | READY | ENGINEER | Keep the gated preview on `02c141852c5d71665feffe0e977dd1546efb9b42`. R13-2 recorded `tests 28`, `pass 28`, `fail 0`. All eight synthetic SKU cases returned HTTP 201 then 200 with charge and fulfillment gated. [R13-2 Store evidence][lines] |
| PR #3 legacy mirror returns insertion | READY | ENGINEER | Preserve the verbatim wording in `dustin-courageous-netlify/shipping-returns.html`. The correction landed at `02c1418`. R13-2 and R13-6 re-read the mirror and matched the complete locked string. [R13-2 insertion enumeration][lines] · [R13-6 rulings][rulings] |
| Locked returns at all Store and Club insertions | READY | ENGINEER | Preserve the exact wording below. R13-6 read the Store root, legacy mirror, generated policy, API, review and receipt. The authenticated Club fixture showed the same wording in the populated cart, canceled checkout and Orders & fulfillment at 390 and 1440 px. [R13-2 insertion enumeration][lines] · [R13-6 rulings][rulings] |
| TLC 2 Scripture Scramble and Picture Puzzle surfaces | READY | ENGINEER | Preserve the shared navy game styles and Activities Center. Both game panels rendered `linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57))` in Chromium at 390 and 1440 px. R13-6 captured four screenshots. [R13-6 rulings][rulings] |
| Seller and merchandise | READY | ENGINEER | Retain the ruled seller name and prices. R13-6 verified the Store in Chromium and read both lines’ seller and tier sources. Dustin Courageous LLC, DBA Dustin Courageous. Gift Box $69.99 plus shipping and handling. Kids shirts $19.99 and adult shirts $25. [R13-2 surfaces][lines] · [R13-6 rulings][rulings] |
| Checkout and payment copy | READY | ENGINEER | Keep payment and fulfillment gated. R13-6 recorded `Gift Box confirmation HTTP 201 · Pay disabled` on the draft Store fixture. [R13-2 surfaces][lines] · [R13-5 run][proof] |

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

## Merchandise, inventory and supply

| Gate | Verdict | Owner | Exact next action and evidence |
| --- | --- | --- | --- |
| Thursday, December 3 canonical checkpoint | READY | ENGINEER | **STANDING VERIFIED-ARMED.** R13-3 returned `PASS R13-3: 8 canonical intake fields and 4 checkpoint log fields, all blank`. On confirmation, enter its source, Central receipt time, edition, order and shipment counts, delivery date, physical count and evidence location. At 11:59 p.m. Central, log `Book One inventory unconfirmed` if any required evidence or physical receipt is missing, or `Book One inventory shortfall` if verified receipt is under 100. [R13-3 checkpoint][checkpoint] |
| 100 Book One copies physically on hand | NOT READY | DAVID | Supply actual-receipt evidence and confirm the physical count in hand. Physical count is blank. The hold applies only to claims of stock on hand and dependent fulfillment promises. The checkout activation sequence remains independent. [R13-3 checkpoint][checkpoint] |
| Q2 · Book One ASIN or Amazon URL | NOT READY | DAVID | Supply the Book One ASIN or Amazon listing URL when available. This supply is independent of other work. [R13-3 checkpoint][checkpoint] |
| Q2 · KDP Bookshelf screenshots | NOT READY | DAVID | Supply the edition-specific KDP Bookshelf screenshots when available. This supply is independent of other work. [R13-3 checkpoint][checkpoint] |
| Q2 · 100-copy order and shipment confirmation | NOT READY | DAVID | Supply evidence when available for the engineer to enter in the canonical checkpoint. This supply is independent of checkout activation. [R13-3 checkpoint][checkpoint] |
| Book shipping configuration | READY | ENGINEER | R13-3 returned `PASS book-only quotes -> standard 2 books=1598; priority 1 book=1499`. Preserve $7.99 standard per book and $14.99 priority for one book. [R13-3 shipping checks][checkpoint] |
| Gift Box production shipping rate | NOT READY | DAVID | Rule the independent per-box rate for `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`. Gift Box checkout stays held at the unset shipping field. R13-3 returned `giftBoxPerBoxCents=null` and `status=pending_approval`. Book shipping retains its independent rate. [R13-3 checkpoint][checkpoint] · [R13-5 quote holds][proof] |
| Gift Box isolated test quote | NOT READY | DAVID | Explicitly authorize an independent test-only quote through the same field in the isolated Functions process if the production ruling remains open. [Pack][pack] · [R13-5 quote holds][proof] |
| T-shirt sandbox checkout shipping quote | NOT READY | DAVID | Approve the independent method and cents quote through `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` in the isolated Functions process. [Pack][pack] · [R13-5 quote holds][proof] |
| White T-shirt sample approval | NOT READY | DAVID | Approve the physical white sample. No approval is established in the accessible Round 13 intake. [R13-3 intake][checkpoint] · [Recovered R12 David list][prior-david] |

If merchant account and VAR setup slips past Wednesday, December 2, continue gated Store verification, draft Club testing support and Q2 intake as it arrives. Live payment activation carries forward. [R13-3 checkpoint][checkpoint]

## Production activation sequence

| Order and gate | Verdict | Owner | Exact next action and evidence |
| --- | --- | --- | --- |
| 1 · Dustin Courageous LLC production merchant account and VAR | NOT READY | MERCHANT SIDE | Establish the separate production account and VAR under Eagle Vision Payments. [Pack][pack] |
| 2 · Guarded production runtime and approved secret destination | NOT READY | ENGINEER | Open the next-round production checkout work item for the guarded runtime and caller, durable order and paid-state recovery, provider reconciliation, fulfillment, Club paid entitlements and renewal-event integration. R13-5 confirmed absence of the ordinary production caller and the observed `production=404` boundary. [R13-5 code verification][proof] |
| 3 · Secure production credential entry | NOT READY | DAVID | Enter `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY` and `DC_NMI_PUBLIC_TOKENIZATION_KEY` in the approved production Functions secret route after the account and runtime are ready. [Pack][pack] |
| 4 · Provider test-mode proof | NOT READY | ENGINEER | R13-5 runs the isolated one-pass test sequence above when A–C land. Sandbox proof may proceed independently of the production account and VAR. [Pack][pack] · [R13-5 execution][proof] |
| 5 · Engineer post-credential production verification | NOT READY | ENGINEER | The next-round production checkout work item verifies the guarded runtime, order recovery, provider reconciliation, fulfillment and Club safeguards with secure configuration and provider test proof in place. [Pack][pack] · [R13-5 code verification][proof] |
| 6 · Live-switch word · LAST | NOT READY | DAVID | Give explicit authorization for `DC_NMI_LIVE` after provider-backed test proof, merchant account and VAR setup, secure production credential entry and engineer verification. [Pack][pack] |

## Round 12 carryover

All David-facing gates in the recovered R12-4 inventory and R12-6 list carry forward. Separate merchandise quotes, the white T-shirt sample, the physical Book One receipt, and secure live-only entry retain their owners. This inventory groups the three sandbox sittings into one secure session and retains the production switch as the last action. [R13-1 foundation][foundation] · [Recovered R12 inventory][prior-inventory] · [Recovered R12 David list][prior-david]

[production]: https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe
[pr2]: https://github.com/eaglevisiondigital/dustincourageous/pull/2
[pr3]: https://github.com/eaglevisiondigital/dustincourageous/pull/3
[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/d73544a09ada2266cdf6fc8f3c16a89e7091b178/docs/launch/2026-11-30-round13-foundation.md
[pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/d73544a09ada2266cdf6fc8f3c16a89e7091b178/docs/launch/2026-11-30-round13-activation-input-pack.md
[lines]: https://github.com/eaglevisiondigital/dustincourageous/blob/95a086c61fe0f2b493a08a07eb44c269eca17c89/docs/audits/round13-r13-2/README.md
[club-package]: https://github.com/eaglevisiondigital/dustincourageous/blob/0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3/docs/audits/round6-r6-2/DAVID_TEST.md
[proof]: https://github.com/eaglevisiondigital/dustincourageous/blob/312a71609e64fda353f028b0ce48ac570d8a3cbe/docs/launch/2026-11-30-round13-nmi-rehearsal.md
[checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/0f4252de1bd44b0fa347da6c6b6028624d1c2731/docs/launch/2026-11-29-round7-book-one-checkpoint.md#round-13-checkpoint-verification
[rulings]: https://github.com/eaglevisiondigital/dustincourageous/blob/r13-6/final-verification/docs/audits/round13-r13-6/README.md
[prior-inventory]: https://github.com/eaglevisiondigital/dustincourageous/blob/45f9df2a7b62c5223cbbdb31dd24f638b6b5ce1f/docs/launch/2026-11-29-round12-launch-gate-inventory.md
[prior-david]: https://github.com/eaglevisiondigital/dustincourageous/blob/5eb4b73c5745034d8eadd646e906b0a8b5b829fd/docs/audits/round12-r12-6/FINAL.md#complete-david-list
