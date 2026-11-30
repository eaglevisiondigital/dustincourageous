# Round 12 closing verification

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `round12/r12-6`.

## GitHub and Netlify read-back

[GitHub ref read-back](github-refs.log) lists the exact heads of main, both PRs, and all six Round 12 branches at consolidation. R12-6's preliminary ruling commit was the branch head before this closing commit. The closing commit is verified by a subsequent GitHub ref read-back.

R12-1 resolved the recorded PR #3 discrepancy from GitHub. The older `9aa30f46883c246e3e45f574a2faff54dadef01c` is the direct parent of `02c141852c5d71665feffe0e977dd1546efb9b42`. GitHub still lists the latter on PR #3. PR #2 moved to the package-only successor `0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3`. Both pull requests are open, draft, and unmerged. Their description bodies retain earlier round heads. GitHub's ref fields establish the current heads. The five completed handoff heads in the ref output match the owning reports. R12-1 recovered the committed Round 11 records and named the separately unavailable full task transcript for `6b0cdbb9`. [Foundation][foundation] · [PR #2][club-pr] · [PR #3][store-pr]

Netlify's published deploy `6aa23a457443fc00089deafe` read `state=ready`, `context=production`, `branch=main`, `commit_ref=57b37be469569b909095172de0cd5bc392a755b8`, `available_functions=[]`. PR #2's root and Club Netlify files both keep the production hold `ignore=exit 0` and `command=exit 1`. The marketing deploy remains published. [Production deploy][production] · [Source checks](source-spot.log)

## Rulings ancestry on the final candidates

`git merge-base --is-ancestor` returned exit 1 for each pair of `37aa25f` and `4e6c73a` with both final PR heads. On the Club line, the returns ruling is present through `f1e6bea` and `9389ba6` and the navy game ruling through the shared treatment at `club-app/src/approved-polish.css:191–256`. On the Store line, the returns ruling is present through `9aa30f4` and the legacy mirror correction `02c1418`. The Store tree has no Club game surfaces. The only Club change from the preliminary exact-head evidence was `docs/audits/round6-r6-2/DAVID_TEST.md`. The scoped source diff verified the runtime, policy and Netlify configuration bytes match the baseline. [Executed final source checks](final-source.log) · [Rulings and rendered insertions](RULINGS.md)

## Final item verification

| Item | Verdict | Executed evidence and remaining owner |
| --- | --- | --- |
| Seller | PASS | Store API, catalog and policy footer and the Club Family Settings enrollment panel show Dustin Courageous LLC, DBA Dustin Courageous. [Store browser](store-browser.log) · [Club final browser](club-final-browser.log) · [Club screens](RULINGS.md#club-fixture-evidence) |
| Monthly Club tiers | PASS | Child $9.99, Family $19.99 and Ministry or homeschool $49.00 per month rendered on both candidates. `shared/club-membership-tiers.json` is byte-identical, SHA-256 `8dabea2fe220203d9d2bc42b9aa1eea6bca44781746a83055c2bf6ab494d0841`. [Source](source-spot.log) · [Store browser](store-browser.log) · [Club final browser](club-final-browser.log) · [Club walk][club-walk] |
| Gift Box price and shipping hold | PASS | `$69.99`, `Plus shipping and handling`, `Gift Box shipping and handling · Pending approval`. `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` resolves to `giftBoxPerBoxCents=null`. DAVID owns the rate. [Store browser](store-browser.log) · [Phone review](screenshots/store-phone-390-gift-review.png) |
| T-shirt prices | PASS | Kids $19.99 and adult $25.00. White sample and isolated sandbox shipping quote are DAVID decisions. [Store browser](store-browser.log) · [Inventory][inventory] |
| Book shipping | PASS | `bookStandardPerBookCents=799` and `bookPriorityPerBookCents=1499`. R12-3 independently confirmed standard two books = 1598 cents and priority one book = 1499 cents. [Store browser](store-browser.log) · [Checkpoint][checkpoint] |
| Locked returns text and PR #3 legacy mirror | PASS | The 14 individually enumerated source and rendered insertions quote the locked wording verbatim. The Store legacy mirror is separately named and its existing `02c1418` correction is verified. No Round 12 returns-text landing was needed. [Insertion evidence](RULINGS.md#returns-insertion-audit) · [Store enumeration][club-walk] |
| TLC 2 navy game surfaces | PASS | Both panels computed `linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57))`, `rgb(244, 248, 255)` text and `rgb(52, 119, 187)` border on desktop and phone. The final Club head's game code matched the preliminary head byte-for-byte and the final-head fixture re-executed the same computed-style assertions. [Computed output](game-style.log) · [Desktop and phone screenshots](RULINGS.md#club-fixture-evidence) · [Final Club run](club-final-browser.log) |
| Club mobile shell | PASS | R12-2 measured 38 surfaces at each of 320, 390 and 430 px with zero overflow. The independent final check returned `phone-390: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors`. Internal puzzle scroll stayed reachable. [Club walk][club-walk] · [Final independent check](club-final-browser.log) |
| Club authenticated placements | PASS | Exact text rendered in populated Cart, canceled checkout return and Orders & fulfillment on the local authenticated fixture. Hosted acceptance is David's separate signed-in walkthrough. [Club walk][club-walk] · [Final independent check](club-final-browser.log) |
| Club walkthrough and package | PASS | DAVID-TEST-READY at `0ac7028`. R12-2 completed the ordered 1,440/390 px local fixture walk, including Sign In and Family PIN with synthetic Auth HTTP 200. The hosted alias returned `curl: (56) CONNECT tunnel failed, response 403` and the documented exact-head local fallback returned HTTP 200. The corrected package was the sole candidate change and read back with SHA-256 `ca45430595337d301280be0d871410b6fe1eb5a52cdbf14d18d3a6160fb44e7b`. DAVID owns the hosted or exact-head fallback signed-in test and separate merge word. [Corrected exact-head package][david-test] · [Walk and checks][club-walk] |
| Club final-head checks and recovery | PASS | `tests 348`, `pass 348`, `fail 0`. Exact-head CI reported `PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification` and `PASS: 94 Auth/PostgREST checks`. [Walk and checks][club-walk] · [Build CI][club-build] · [Recovery CI][club-recovery] |
| Draft PR #3 Store preview | PASS | On `02c1418` the locked returns text is exact everywhere, including the legacy mirror. R12-2 reran 28/28 tests and eight catalog-to-gated-order cases. Independent Gift Box execution returned `HTTP 201 | Payment is disabled | Pay disabled | charge=0 | fulfillment=disabled`. [Store browser](store-browser.log) · [Handoff R12-2][club-walk] |
| NMI test-mode proof | FAIL | Provider proof remains open. R12-5 exercised the loopback account caller and independently checked the safety cases. Test account/capabilities, matched fields, approved provider cases and linked renewal remain pack-gated. [Activation pack][pack] · [Rehearsal][rehearsal] |
| Activation Input Pack | PASS | R12-1 re-issued the pack with the R12-5 pinned hosted-field compatibility input. Sitting B also identifies the approved provider reconciliation lookup. [Activation pack][pack] · [Rehearsal][rehearsal] |
| December 3 checkpoint | PASS | R12-3 field read-back returned `8 intake fields and 4 log fields present, all blank` and confirmed the deadline and stock/fulfillment-only effect. STANDING VERIFIED-ARMED. [Canonical checkpoint][checkpoint] |
| Book One on hand | FAIL | `Book One items not found. Physical count blank.` DAVID supplies Q2 when available and confirms the physical count. [Checkpoint][checkpoint] |
| Payment copy and controls | PASS | Store review said `Live payment step is gated` and the confirmation said `Payment is disabled`. Club cart said `Checkout coming soon`, the control was disabled, and Family Settings said `Paid enrollment is not open yet`. Production reports zero functions. [Store browser](store-browser.log) · [Club final browser](club-final-browser.log) · [Production][production] |
| Draft and production holds | PASS | Both PRs remain open, draft, and unmerged. The Netlify read-back matches main at `57b37be` and confirms the marketing site remains published. [PR #2][club-pr] · [PR #3][store-pr] · [Production][production] |

### December 3 field read-back

| Canonical field | Verified state |
| --- | --- |
| Confirmation source | Blank pending supplied evidence |
| Confirmation date and time received, Central | Blank pending receipt |
| Edition or format | Blank pending edition evidence |
| Count ordered | Blank pending order evidence |
| Count shipped | Blank pending shipment evidence |
| Expected or actual delivery date | Blank pending delivery evidence |
| Count physically confirmed | Blank pending David's physical count |
| Evidence filing location and reference | Blank pending filing |
| Status or flag | Blank pending the checkpoint outcome |
| Date and time checked, Central | Blank pending the checkpoint |
| Missing evidence or confirmed shortfall | Blank pending the checkpoint |
| Follow-up owner | Blank in the log. David owns missing evidence and the confirmed count. |

At 11:59 p.m. Central on Thursday, December 3, ENGINEER records `Book One inventory unconfirmed` if the evidence or physical count is missing, or `Book One inventory shortfall` if the confirmed count is below 100. The checkpoint governs stock and dependent fulfillment statements. Checkout activation follows its separate sequence. [Canonical checkpoint][checkpoint]

The intake had 28 inline previews and a manifest listing 28 names. The inline interface supplied no independent per-image filename metadata. The engineer-bundle document SHA-256 was `af6d4080d5569a0abae579fc1d4f914495c0db4f85173649fd89484912933d3a`. The four game screenshots in this record are fresh browser evidence from the final Club code.

## NOT READY FOR PRODUCTION

The site cannot take a payment. PR #3 carries the gated synthetic Store. R12-5's separate candidate uses the normal Store Function and account gateway with a loopback transport. Its books, Club first charges, linked fixture renewals and safety cases passed to that rehearsal limit. Gift Box and both shirt variants hit the deliberate unset-shipping stop and have only separate synthetic receipts. Actual NMI calls were zero. MERCHANT SIDE supplies the authorized sandbox and provider methods. DAVID approves named cases, supplies the separate merchandise quotes and enters approved fields through the secure route. ENGINEER executes the real test-mode proof and reconciles provider evidence after the pack lands. A guarded production caller and entry, durable recovery and reconciliation, physical fulfillment, and Club entitlement and renewal-event integration remain ENGINEER work. [Foundation][foundation] · [Rehearsal][rehearsal] · [Launch inventory][inventory]

The recovered stop table recorded four ENGINEER-CLOSED steps, cart, checkout, activation gate, and runtime caller. Adapter invocation, NMI endpoint, tokenized payment, order record, confirmation, recurring first charge and renewal were the seven DAVID-INPUT stops. R12-5 successfully exercised the later local rehearsal and code path. The provider-backed checks remain open at the named inputs. [Foundation][foundation] · [Rehearsal][rehearsal]

R12-4 verified `PASS inventory rows=65 READY=19 NOT_READY=46 owners=3` and `PASS cited evidence labels=13 production sequence steps=4 live-switch word last`. The outstanding gates keep the production verdict in force. [Launch inventory][inventory]

```text
LOOPBACK REHEARSAL PASS: 5 account-path variants; 3 sandbox shipping holds with separate synthetic receipts; 3 linked fixture renewals; decline/failure/duplicate covered; actual NMI calls=0
```

| Activation sequence | Closing state | Exact next action |
| --- | --- | --- |
| 0. Account and provider authorization, case approvals and account field entry | PACK-GATED A/B/C | MERCHANT SIDE confirms A/B/C account capabilities, methods, and evidence access. DAVID enters the three isolated account fields and approves each named case in one session. |
| 1. Isolated normal gate, default Function, account adapter and public-hosted-field exposure | CODE-VERIFIED and REHEARSED, authorized mode PACK-GATED A/B | ENGINEER verifies the delivered configuration and compatibility before any approved test-card entry. |
| 2. Book One paperback and hardcover | REHEARSED, provider proof PACK-GATED A/B | ENGINEER executes approved browser Sales on the authorized account and reconciles provider records. |
| 3. Gift Box and each shirt size | REHEARSED to account shipping hold and separate synthetic receipts, provider proof PACK-GATED A/B and separate DAVID shipping | DAVID confirms the three cases and the separately authorized Gift Box and shirt quotes. The account caller returned `422 sandbox_shipping_unset` for all three unquoted cases. ENGINEER repeats these through the approved provider after each shipping dependency clears. |
| 4. Three Club first charges | REHEARSED, provider proof PACK-GATED A/B/C | ENGINEER verifies authorized card first-sale and recurring registration, with distinct transaction and subscription references by tier. |
| 5. Linked Club renewal per tier | REHEARSED as loopback, provider proof PACK-GATED C | ENGINEER uses MERCHANT SIDE's authorized independent renewal method and lookup, verifies linkage to the same original subscription and order. A schedule-only result leaves the proof open. |
| 6a. Tampered price | REHEARSED | ENGINEER repeats total- and line-price rejection before dispatch in the authorized environment. The local assertions returned HTTP 400 for both with zero dispatch and records. |
| 6b. Decline and ambiguous failure | REHEARSED, provider outcome proof PACK-GATED A/B | ENGINEER runs both approved provider outcomes and reconciles the isolated ledger. Local decline returned `402 test_payment_declined`, unknown returned `409 test_payment_unknown`. Neither produced a paid order, access, subscription or receipt. |
| 6c. Duplicate submission | REHEARSED, provider outcome proof PACK-GATED A/B | ENGINEER checks concurrency plus same-checkout replays. Local results were HTTP 201 and 409, then HTTP 200 on replay, with one upstream dispatch, order and subscription. |
| 7. Reconciled post-credential test-mode record | PACK-GATED A/B/C | ENGINEER publishes sanitized per-case evidence and records exact stops and owners. |

## Complete David list

### A. Activation Input Pack

The first three sittings group the approvals and entry into one short DAVID session after the merchant inputs arrive. The pack gives the exact isolated one-pass engineering steps and evidence. Fields and destinations only follow. [Activation Input Pack][pack]

| Sitting | Owner | Field or decision | Destination |
| --- | --- | --- | --- |
| A · Authorized sandbox | MERCHANT SIDE | Authorized sandbox Sale and recurring capability | Authorized NMI sandbox account's Sale and recurring features |
| A · Authorized sandbox | DAVID | `DC_NMI_SANDBOX_MERCHANT_ID` | Isolated local Netlify Dev Functions secret route |
| A · Authorized sandbox | DAVID | `DC_NMI_SANDBOX_PRIVATE_API_KEY` | Isolated local Netlify Dev Functions secret route and server authorization field |
| A · Authorized sandbox | DAVID | `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | Isolated local Netlify Dev Functions secret route and the approved public hosted-field initialization |
| A · Authorized sandbox | MERCHANT SIDE | Hosted-field test namespace and sandbox redemption compatibility for the existing public tokenization field. R12-5 supplement, no separate field. | Pinned hosted payment component, authorized account and fixed sandbox REST service |
| B · Scenario approval | MERCHANT SIDE | Approved sandbox approval, decline and ambiguous/failure scenario methods | Authorized sandbox account and Store hosted input, with `paymentToken` on the normal local POST |
| B · Scenario approval | MERCHANT SIDE | Authorized provider test transaction reconciliation lookup, actor and reference, order correlation `order_details.order_id`, outcome, amount, timestamp field mappings | Authorized test transaction lookup/report and sanitized evidence |
| B · Scenario approval | DAVID | `BOOK1-PB` and `BOOK1-HC` | Internal QA plan and local Store book carts |
| B · Scenario approval | DAVID | `GIFT-BOX` | Internal QA plan and local Gift Box cart |
| B · Scenario approval | DAVID | `SHIRT-KIDS` and `SHIRT-ADULT` | Internal QA plan and local shirt carts |
| B · Scenario approval | DAVID | `CLUB-CHILD`, `CLUB-FAMILY`, and `CLUB-MINISTRY` first charges | Internal QA plan and local Club tier carts |
| B · Scenario approval | DAVID | Linked Club renewal per tier | Internal QA plan and approved sandbox renewal route |
| B · Scenario approval | DAVID | Tampered client price | Internal QA plan and normal local Store POST validation |
| B · Scenario approval | DAVID | Decline and ambiguous/failure | Internal QA plan, isolated checkout and authorized test lookup |
| B · Scenario approval | DAVID | Duplicate submission | Internal QA plan and same-checkout `requestId` on the local Store route |
| C · Linked renewal | MERCHANT SIDE | Card-hosted-fields first Sale and response contract. Request fields `type`, `amount`, `plan_amount`, `plan_payments`, `month_frequency`, `day_of_month`, `start_date`, `payment_details.payment_token`, `order_details.order_id`, response `transaction_id` and `id`. | Authorized sandbox subscription endpoint and account's hosted fields |
| C · Linked renewal | MERCHANT SIDE | Authorized linked-renewal operation or observation and lookup, including named actor | Authorized NMI test account and authenticated subscription/transaction lookup or report |
| C · Linked renewal | MERCHANT SIDE | Provider field mappings for distinct renewal reference, subscription link, amount, status and time | Approved provider lookup/report and sanitized results |
| C · Linked renewal | DAVID | Secure operator access if required by the method | Authorized NMI test account or lookup |
| C · Linked renewal | ENGINEER | `order.id`, `order.payment.reference`, `order.subscription.id`, `order.subscription.monthlyCents`, `order.subscription.nextBillingDate`, provider `transaction_id` and `id`, and request `order_details.order_id` | Isolated order ledger and authorized provider lookup |

ENGINEER operates `DC_NMI_SANDBOX_ENABLED` in the isolated Functions process and verifies the one-pass results. MERCHANT SIDE then establishes the separate Dustin Courageous LLC production merchant account and VAR. ENGINEER prepares the guarded production runtime and secret route. DAVID enters `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY`, and `DC_NMI_PUBLIC_TOKENIZATION_KEY` through that approved production Functions mechanism after the account and runtime are ready. The merchant setup and these credential fields carry forward from the R11 list. [Activation Input Pack][pack] · [Inventory][inventory]

### B. Merchandise

- **DAVID** · Rule the production Gift Box rate for `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`. Approve the isolated Gift Box quote separately if needed for the authorized sandbox case. The Gift Box quote currently shows pending.
- **DAVID** · Supply the independent shirt sandbox quote through `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS`, and approve the white T-shirt sample. Both R11 decisions carry forward. [Inventory][inventory]

### C. Club approval

1. **DAVID** · Run the signed-in exact-head PR #2 walkthrough on desktop and phone and record the candidate URL, SHA and each result. [Corrected package][david-test]
2. **DAVID** · Give the separate Club merge word after accepting the walkthrough.

### D. Q2 supply when available

- **DAVID** · Supply the Book One ASIN or Amazon listing URL.
- **DAVID** · Supply KDP Bookshelf screenshots.
- **DAVID** · Supply the 100-copy order and shipment confirmation and confirm the physical count. The shipment evidence feeds the Dec 3 checkpoint. [Checkpoint][checkpoint]

### E. Live-switch word

**DAVID · LAST.** Give explicit `DC_NMI_LIVE` authorization after complete provider test-mode proof, merchant account and VAR, secure production credential entry and engineering verification. All David-facing items from the recovered R11 list carry forward. [Round 11 list][r11-list] · [Activation Input Pack][pack] · [Inventory][inventory]

[club-pr]: https://github.com/eaglevisiondigital/dustincourageous/pull/2
[store-pr]: https://github.com/eaglevisiondigital/dustincourageous/pull/3
[production]: https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe
[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/d444bbaa12c2f5cdac2a1c85ad7b0ba45081cbd1/docs/launch/2026-11-30-round12-foundation.md
[pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/5efb0e17f836daf2f500d85334300598f93d279e/docs/launch/2026-11-30-round12-activation-input-pack.md
[david-test]: https://github.com/eaglevisiondigital/dustincourageous/blob/0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3/docs/audits/round6-r6-2/DAVID_TEST.md
[club-build]: https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46347314422/job/141612560743
[club-recovery]: https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46347314422/job/141612560469
[club-walk]: https://github.com/eaglevisiondigital/dustincourageous/blob/fc454fb537e6d876bfde0e8fe5054ddc40dab484/docs/audits/round12-r12-2/README.md
[checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/5398813ec97aa0a005aa4fb5aadbbb91cb2cc506/docs/launch/2026-11-29-round7-book-one-checkpoint.md
[inventory]: https://github.com/eaglevisiondigital/dustincourageous/blob/45f9df2a7b62c5223cbbdb31dd24f638b6b5ce1f/docs/launch/2026-11-29-round12-launch-gate-inventory.md
[rehearsal]: https://github.com/eaglevisiondigital/dustincourageous/blob/cf0fbcae609da2b0a5fb9ed7804b63443c4d6673/docs/launch/2026-11-30-round12-nmi-rehearsal.md
[r11-list]: https://github.com/eaglevisiondigital/dustincourageous/blob/81415b0e2d52ecbd30f469fe30b148e839de8a6a/docs/audits/round11-r11-6/FINAL.md#complete-david-list
