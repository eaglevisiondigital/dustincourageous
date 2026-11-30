# Round 12 launch gate inventory

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `round12/r12-4`.

Production serves the marketing site from `main` at `57b37be469569b909095172de0cd5bc392a755b8`. Both candidates remain open drafts, unmerged and unpublished to production. **The site cannot take a payment.** [Netlify production deploy][production] · [PR #2][pr2] · [PR #3][pr3]

**NOT READY FOR PRODUCTION.**

## Payment proof and launch gates

**NMI test-mode proof remains PACK-GATED.** R12-5 executed the isolated default Store Function and account adapter at `87b710fb1292f6fbc2a6f5b9d4c445b069f20395`. That activation candidate stays on R12-5. The GitHub draft PR #3 Store preview is a separate candidate at `02c141852c5d71665feffe0e977dd1546efb9b42`. The loopback run covered two book checkouts, three Club first charges, three linked fixture renewals and the safety cases. Gift Box and both shirt quotes stopped with HTTP 422 before adapter dispatch. The separate synthetic cases confirmed gated records and receipts for those three variants. The rehearsal reported `5 account-path variants`, `3 sandbox shipping holds with separate synthetic receipts`, `3 linked fixture renewals` and `actual NMI calls=0`. The runtime unit suite returned `tests 29`, `pass 29`, `fail 0`. [R12-1 foundation][foundation] · [R12-5 proof][rehearsal]

| Gate | Verdict | Owner | Exact next action and evidence |
| --- | --- | --- | --- |
| Server-priced cart · REHEARSED | READY | ENGINEER | Preserve server catalog pricing. The R12-5 total and line-price checks returned HTTP 400 with zero dispatches. [R12-5 proof][rehearsal] |
| Checkout review and submit · REHEARSED | READY | ENGINEER | Retain the normal Store form and `/api/store-preview` route. R12-5 exercised five loopback checkouts and recorded the three account-path quote holds. Netlify Dev reported `GET 200 sandbox; live=false; public marker only` on the account fixture. [R12-5 proof][rehearsal] |
| Isolated sandbox gate · CODE-VERIFIED AND REHEARSED | READY | ENGINEER | Preserve the isolated runtime and production denial. Verify the configured sandbox gate after secure input entry before using an approved test method. [R12-5 caller walk][rehearsal] |
| Sandbox runtime caller · REHEARSED | READY | ENGINEER | Use the R12-5 activation candidate's normal runtime after account setup. Its loopback invocation reached the account adapter from the default Store Function. [R12-5 caller walk][rehearsal] |
| Authorized adapter invocation | NOT READY | DAVID | Enter the three matched sandbox fields after MERCHANT SIDE confirms the account. The engineer exercises the normal configured runtime after entry. [R12-1 pack][pack] · [R12-5 caller walk][rehearsal] |
| Fixed NMI sandbox endpoint and response | NOT READY | ENGINEER | Once the three sittings are complete, verify the test request, authentication and response on the normal Store caller. [R12-1 pack][pack] · [R12-5 caller walk][rehearsal] |
| Hosted-field token issuance and forwarding | NOT READY | DAVID | Enter `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` through the approved route. The engineer then verifies issuance and forwarding through the normal checkout. [R12-1 pack][pack] · [R12-5 caller walk][rehearsal] |
| Provider-backed order record | NOT READY | ENGINEER | Correlate each provider-backed approval to one matching test ledger order. Save sanitized results. [R12-5 proof][rehearsal] |
| Provider-backed buyer confirmation | NOT READY | ENGINEER | Verify the checkout result for each authorized approval, decline or ambiguous outcome once the methods are available. [R12-5 proof][rehearsal] |
| Books · REHEARSED → PACK-GATED | NOT READY | ENGINEER | Run the configured one-time paperback and hardcover cases with approved provider data and reconcile each test transaction, order and receipt. [R12-5 proof][rehearsal] |
| Gift Box · PACK-GATED + DAVID SHIPPING | NOT READY | DAVID | Approve the independent Gift Box shipping quote before the engineer can run the provider-backed Gift Box case. [R12-1 pack][pack] · [R12-5 proof][rehearsal] |
| T-shirts · PACK-GATED + DAVID SHIPPING | NOT READY | DAVID | Approve the separate shirt sandbox quote before the engineer can run the provider-backed kids and adult shirt cases. [R12-1 pack][pack] · [R12-5 proof][rehearsal] |
| Club first charges · REHEARSED → PACK-GATED | NOT READY | ENGINEER | After account capability and scenario approval, run each tier through the configured provider and capture distinct initial test transactions and subscription references. [R12-5 proof][rehearsal] |
| Linked renewals · REHEARSED → PACK-GATED | NOT READY | MERCHANT SIDE | Supply the approved test-only operation or observation that produces a distinct provider renewal record linked to the original subscription. The engineer then verifies the matching original checkout per tier. [R12-1 pack][pack] · [R12-5 proof][rehearsal] |
| Provider safety cases · REHEARSED → PACK-GATED | NOT READY | ENGINEER | Run and record the server-price, decline, ambiguous/failure, and duplicate cases against the authorized test methods and verify the ledger, buyer state and entitlement outcomes. [R12-5 proof][rehearsal] |
| Reconciled test-mode position · PACK-GATED | NOT READY | ENGINEER | Publish sanitized evidence for each authorized request, response, ledger order, confirmation and subscription or renewal, including any exact remaining provider stop. [R12-1 pack][pack] · [R12-5 proof][rehearsal] |

## Activation Input Pack

David can complete the three sittings in one short session after MERCHANT SIDE supplies the prerequisites. The isolated Store caller reads the sandbox fields from the local Netlify Dev Functions process. David enters them through the approved masked local prompt or local secret store. Keep only field names, destinations and approvals in the QA record. [R12-1 pack][pack]

| Sitting and field or operational input | Verdict | Owner | Destination and next action |
| --- | --- | --- | --- |
| Activation Input Pack re-issued | READY | ENGINEER | Use the Round 12 pack and the rehearsal supplement record for the next authorized test pass. [R12-1 pack][pack] · [R12-5 proof][rehearsal] |
| A · Sandbox Sale and recurring capability | NOT READY | MERCHANT SIDE | Confirm both capabilities in the authorized Eagle Vision Payments NMI test account and make its three matched fields available through the approved merchant channel. [R12-1 pack][pack] |
| A · `DC_NMI_SANDBOX_MERCHANT_ID` | NOT READY | DAVID | Use the approved masked local prompt or local secret store for the isolated Netlify Dev Functions process. [R12-1 pack][pack] |
| A · `DC_NMI_SANDBOX_PRIVATE_API_KEY` | NOT READY | DAVID | Enter it into the same isolated Functions process for server-side adapter authentication. [R12-1 pack][pack] |
| A · `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | NOT READY | DAVID | Enter it into the same isolated Functions process for the Store catalog response and the authorized NMI-hosted fields. [R12-1 pack][pack] |
| A · Hosted-field sandbox token compatibility | NOT READY | MERCHANT SIDE | Through the approved merchant channel, confirm that the matched public test key is authorized for the pinned hosted-field tokenization namespace and that the same account’s sandbox REST route accepts its token. This capability confirmation has no environment field. ENGINEER stops before card entry when confirmation is unavailable and owns the approved compatible route if needed. [R12-1 pack][pack] · [R12-5 code verification][rehearsal] |
| B · Approval, decline and ambiguous/failure methods | NOT READY | MERCHANT SIDE | Confirm the permitted methods at server catalog prices for the sandbox account and NMI-hosted checkout fields. The normal Store POST receives `paymentToken`. [R12-1 pack][pack] |
| B · Authorized test transaction reconciliation lookup | NOT READY | MERCHANT SIDE | Identify the permitted sandbox transaction lookup or report, authorized actor, and returned reference, `order_details.order_id` correlation, outcome, amount and timestamp fields for Sales and safety cases. Record sanitized evidence in the isolated verification record. This operational requirement has no environment field. [R12-1 pack][pack] |
| B · `BOOK1-PB` and `BOOK1-HC` | NOT READY | DAVID | Approve both local book checkout cases by name in the internal QA plan. [R12-1 pack][pack] |
| B · `GIFT-BOX` | NOT READY | DAVID | Approve the local Gift Box checkout case in the internal QA plan after the independent Gift Box quote is authorized. [R12-1 pack][pack] |
| B · `SHIRT-KIDS` and `SHIRT-ADULT` | NOT READY | DAVID | Approve both local shirt checkout cases in the internal QA plan after the separate quote is authorized. [R12-1 pack][pack] |
| B · `CLUB-CHILD`, `CLUB-FAMILY` and `CLUB-MINISTRY` first charges | NOT READY | DAVID | Approve the initial cases by tier for the local checkout in the internal QA plan. [R12-1 pack][pack] |
| B · Linked Club renewal by tier | NOT READY | DAVID | Approve each tier in the internal QA plan for the authorized sandbox renewal operation and lookup. [R12-1 pack][pack] |
| B · Tampered client price | NOT READY | DAVID | Approve the local Store price-validation case in the internal QA plan. [R12-1 pack][pack] |
| B · Decline and ambiguous/failure | NOT READY | DAVID | Approve each supported outcome in the internal QA plan for the checkout and isolated ledger. [R12-1 pack][pack] |
| B · Duplicate submission | NOT READY | DAVID | Approve the same-checkout Store POST replay in the internal QA plan. Replay uses the original `requestId`. [R12-1 pack][pack] |
| C · Up-front subscription sale and response contract | NOT READY | MERCHANT SIDE | Confirm `type`, `amount`, `plan_amount`, `plan_payments`, `month_frequency`, `day_of_month`, `start_date`, `payment_details.payment_token` and `order_details.order_id` for the authorized NMI sandbox subscription endpoint and hosted-field workflow. Confirm distinct first-transaction and subscription reference fields. [R12-1 pack][pack] |
| C · Linked-renewal operation or observation and lookup | NOT READY | MERCHANT SIDE | Name the permitted test-only method, authorized actor, and authenticated report or lookup in the sandbox account. [R12-1 pack][pack] |
| C · Provider renewal result fields | NOT READY | MERCHANT SIDE | Identify the exact lookup or report fields for renewal reference, linked subscription, amount, status and time. [R12-1 pack][pack] |
| C · Secure operator access, if required | NOT READY | DAVID | Use the approved NMI account route for access to the authorized test operation or observation method. [R12-1 pack][pack] |
| C · Original order correlation | NOT READY | ENGINEER | Record `order.id`, `order.payment.reference`, `order.subscription.id`, `order.subscription.monthlyCents`, `order.subscription.nextBillingDate`, `transaction_id`, `id`, and `order_details.order_id` in the isolated ledger and sanitized verification evidence. [R12-1 pack][pack] · [R12-5 proof][rehearsal] |

1. DAVID completes sittings A, B and C above once MERCHANT SIDE supplies the authorization, methods and lookup contract. ENGINEER starts the pinned candidate in isolated Netlify Dev, sets `DC_NMI_SANDBOX_ENABLED`, and verifies the same-origin `GET /api/store-preview`, sandbox mode, live disabled, only the public tokenization field present, isolated ledger and the account’s hosted-field token compatibility. Missing account authorization or token compatibility holds provider submissions before card entry.
2. ENGINEER runs the approved one-time book scenarios, followed by the Gift Box and both shirts after their independent shipping quotes are approved. Use the normal `/api/store-preview` runtime and authorized hosted fields. Record HTTP 201, sandbox confirmation, server price and shipping, zero actual charge, disabled fulfillment, and reconcile each authorized Sale reference to its ledger order and receipt. Keep unquoted merchandise cases held and continue the other authorized cases.
3. ENGINEER runs each Club first charge and records the order, first-transaction and subscription identifiers. Run or observe each approved linked test renewal against that original order and subscription and reconcile the distinct provider references, expected amount, status and time. Log the exact hold if only schedule creation is available or the first charge is unproven.
4. ENGINEER verifies rejection of a client-supplied price before dispatch, checks that decline and ambiguous outcomes cannot yield a paid order or Club access, and checks that replay yields one transaction, order and subscription where applicable. Capture the normal route and authorized lookup evidence. For ambiguous results keep the original checkout ID for approved lookup or same-checkout replay.
5. ENGINEER issues the post-credential report with the exact head, sanitized executed results and any precise remaining provider stop. Terminate the isolated process after verification. The production sequence remains separate. [R12-1 one-pass script][pack] · [R12-5 proof][rehearsal]

## Club and Store candidates

| Gate | Verdict | Owner | Exact next action and evidence |
| --- | --- | --- | --- |
| Production marketing deploy and draft holds | READY | ENGINEER | Keep the marketing deploy current and both candidates in draft. R12-2 verified the Club production skip and hard-fail safeguards. Netlify returned `state=ready`, `context=production`, `branch=main`, `commit_ref=57b37be469569b909095172de0cd5bc392a755b8` and `available_functions=[]`. [Production][production] · [PR #2][pr2] · [PR #3][pr3] · [R12-2 safeguards][club-store] |
| PR #2 Club candidate and test package · DAVID-TEST-READY | READY | ENGINEER | Keep draft `0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3` and the corrected package. R12-2 walked the complete ordered package on desktop and at 390 px through the exact-head local fixture, the documented fallback after the hosted preview probe returned proxy HTTP 403. The ordered fixture gave 22 passing step results across the two viewports. The local Club suite returned `tests 348`, `pass 348`, `fail 0`. David's actual signed-in session remains separate. [R12-2 walkthrough][club-store] · [Exact package][david-test] |
| Club isolated restore | READY | ENGINEER | Preserve the pinned restore workflow and production holds. The fresh exact-head CI returned `PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification` and `PASS: 94 Auth/PostgREST checks; synthetic data remains only in disposable container for teardown`. [R12-2 fresh restore][club-store] · [GitHub Actions restore job][restore-ci] |
| Club authenticated placements | READY | ENGINEER | Retain the populated cart, canceled-checkout return and Orders & fulfillment placements. Each matched the locked wording at desktop and 320, 390 and 430 px in the isolated authenticated fixture. Checkout remained disabled. [R12-2 authenticated run][club-store] · [R12-6 independent spot checks][rulings] |
| Club mobile shell | READY | ENGINEER | Retain the verified layout. R12-2 measured 38 surfaces at each of 320, 390 and 430 px with zero document overflow. [R12-2 mobile run][club-store] |
| Family Settings and Store tier displays | READY | ENGINEER | Retain the shared catalog with Child $9.99, Family $19.99 and Ministry or homeschool $49 monthly in both lines. The Family Settings view kept paid enrollment closed. [R12-2 displays][club-store] · [R12-6 independent spot checks][rulings] |
| David's signed-in Club test | NOT READY | DAVID | Open the preview URL from PR #2, verify the full head SHA, sign in with the existing adult account and Family PIN, and record each walkthrough result for desktop and phone. [David's test package][david-test] · [PR #2][pr2] |
| David's merge word | NOT READY | DAVID | After accepting the signed-in results, give the separate Club merge word. [David's test package][david-test] |
| PR #3 gated Store preview | READY | ENGINEER | Preserve draft `02c141852c5d71665feffe0e977dd1546efb9b42`. The exact-head Store suite returned `tests 28`, `pass 28`, `fail 0`, and each of eight isolated fixture cases returned HTTP 201 then HTTP 200 with payment and fulfillment gated. Provider proof and merchandise quotes remain separate gates. [R12-2 Store run][club-store] |
| PR #3 legacy mirror | READY | ENGINEER | Retain the locked wording in `dustin-courageous-netlify/shipping-returns.html`. R12-2 and R12-6 verified the exact current text introduced at `02c1418`. [R12-2 Store run][club-store] · [R12-6 insertion read-back][rulings] |
| Selling entity and ruled merchandise displays | READY | ENGINEER | Retain Dustin Courageous LLC, DBA Dustin Courageous, the $69.99 Gift Box plus shipping and handling, and T-shirts at $19.99 kids and $25 adult. R12-6 read the seller across Store and Club and the current prices on the Store. [R12-6 rulings][rulings] |
| Locked returns at every Store and Club insertion | READY | ENGINEER | Retain the exact text below. R12-6 verified all code and browser insertion points, including the separate Store legacy mirror and three authenticated Club fixture placements. The final PR #2 commit changes only the test package, and its browser checks passed again. [R12-2 lines][club-store] · [R12-6 rulings][rulings] |
| TLC 2 game surfaces | READY | ENGINEER | Retain the navy Scripture Scramble and Picture Puzzle templates and the approved Activities Center. Both game panels rendered `linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57))` on desktop and at 390 px. [R12-6 computed styles and screenshots][rulings] |
| Payment copy and controls | READY | ENGINEER | Keep payment and fulfillment gated. R12-6 recorded `Payment is disabled`, disabled Pay, `charge=0` and `fulfillment=disabled`. [R12-6 rulings][rulings] |

Locked direct-order returns policy

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

## Merchandise, inventory and supply

| Gate | Verdict | Owner | Exact next action and evidence |
| --- | --- | --- | --- |
| December 3 canonical checkpoint · STANDING VERIFIED-ARMED | READY | ENGINEER | At 11:59 p.m. Central on Thursday, December 3, check the evidence and physical count, then log the outcome, Central check time, missing evidence or confirmed shortfall, and follow-up owner. Log **Book One inventory unconfirmed** if evidence or physical receipt is missing, or **Book One inventory shortfall** if verified receipt is below 100. R12-3 returned `PASS Round 12 canonical checkpoint: 8 intake fields and 4 log fields present, all blank`. [R12-3 checkpoint][checkpoint] |
| 100 Book One copies physically on hand | NOT READY | DAVID | Supply the order and shipment evidence and confirm the physical count in hand. **Book One items not found. Physical count blank.** The hold applies only to on-hand claims and dependent fulfillment promises. Checkout activation follows the independent activation sequence below. [R12-3 checkpoint][checkpoint] |
| Q2 Book One ASIN or Amazon URL | NOT READY | DAVID | Supply the Book One ASIN or Amazon listing URL when available. This supply is independent of checkout activation and the other work. [R12-3 Q2 intake][checkpoint] |
| Q2 KDP Bookshelf screenshots | NOT READY | DAVID | Supply the edition-specific KDP Bookshelf screenshots when available. This supply is independent of checkout activation and the other work. [R12-3 Q2 intake][checkpoint] |
| Q2 100-copy order and shipment confirmation | NOT READY | DAVID | Supply the order and shipment confirmation when available for the canonical checkpoint. The engineer records this in that checkpoint. This supply is independent of checkout activation. [R12-3 Q2 intake][checkpoint] |
| Book shipping configuration | READY | ENGINEER | Retain $7.99 standard per book and $14.99 priority for one book. The R12-3 mixed-cart checks returned `book=799` and `book=1499`, respectively. [R12-3 shipping checks][checkpoint] |
| Gift Box shipping rate | NOT READY | DAVID | Rule the independent per-box rate for `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`. Gift Box checkout and mixed-cart totals stay on hold while the field is unset. Book shipping remains priced independently. R12-3 returned `giftBoxPerBoxCents=null` and `status=pending_approval`. [R12-3 shipping checks][checkpoint] · [R12-5 replay evidence][rehearsal] |
| Gift Box isolated test quote | NOT READY | DAVID | When the production rate remains open, explicitly approve an independent test-only Gift Box quote for the isolated Functions process before its provider test. Use the separate Gift Box shipping field on the isolated candidate. [R12-1 merchandise inputs][pack] · [R12-5 shipping holds][rehearsal] |
| T-shirt shipping quote for sandbox checkout | NOT READY | DAVID | Approve the separate method and cents quote for `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` in the isolated Store runtime. This merchandise decision is outside the payment pack. [R12-1 pack][pack] · [R12-5 proof][rehearsal] |
| White T-shirt sample approval | NOT READY | DAVID | Approve the white T-shirt sample. This decision carries forward from R11-4 and R11-6, and R12-3's attachment scan returned only the engineer bundle. [R11-4 inventory][r11-inventory] · [R11-6 David list][r11-list] · [R12-3 scan][checkpoint] |

If merchant account and VAR setup slips past Wednesday, December 2, continue gated Store verification, draft Club testing support and Q2 intake as it arrives. Live activation carries forward. [R12-3 checkpoint][checkpoint]

## Production activation sequence

| Sequence | Verdict | Owner | Exact next action and evidence |
| --- | --- | --- | --- |
| 1. Dustin Courageous LLC merchant account and VAR | NOT READY | MERCHANT SIDE | Establish the separate Dustin Courageous LLC account and VAR under Eagle Vision Payments. [R12-1 pack][pack] |
| 2. Secure production credential entry | NOT READY | DAVID | After account setup, enter `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY` and `DC_NMI_PUBLIC_TOKENIZATION_KEY` through the approved production Functions secret mechanism when the guarded production runtime is ready. [R12-1 pack][pack] |
| 3. Engineer post-credential verification | NOT READY | ENGINEER | Complete the named production checkout work item for the guarded production route and caller, durable order and paid-state recovery, provider reconciliation, fulfillment and paid Club entitlements and renewal-event handling. With secure configuration and the provider-backed test proof in place, verify each safeguard and record the release evidence. R12-5 found these production integration steps open. [R12-1 pack][pack] · [R12-5 code verification][rehearsal] |
| 4. Live-switch word | NOT READY | DAVID | Give the explicit word for `DC_NMI_LIVE` after provider-backed test proof, merchant account and VAR setup, secure credential entry and the engineer's verified production safeguards. This is the last step. [R12-1 pack][pack] · [R12-5 proof][rehearsal] |

## Round 11 carryover and current read-back

All David-facing items in the committed R11-4 inventory and R11-6 closing list carry forward. This includes the independent Gift Box and T-shirt shipping decisions, the white T-shirt sample, physical Book One count confirmation and the secure production credentials. No prior decision was dropped. [R11-4 inventory][r11-inventory] · [R11-6 David list][r11-list] · [R12-1 foundation][foundation]

```text
57b37be469569b909095172de0cd5bc392a755b8  refs/heads/main
Netlify current deploy 6aa23a457443fc00089deafe
Netlify deploy state=ready context=production branch=main commit_ref=57b37be469569b909095172de0cd5bc392a755b8 available_functions=[]
GitHub PR #2 state=open draft=true merged=false head=handoff/02-club-merge-readiness head_sha=0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3
GitHub PR #3 state=open draft=true merged=false head=work/dustin-store-preview head_sha=02c141852c5d71665feffe0e977dd1546efb9b42
```

[production]: https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe
[pr2]: https://github.com/eaglevisiondigital/dustincourageous/pull/2
[pr3]: https://github.com/eaglevisiondigital/dustincourageous/pull/3
[r11-inventory]: https://github.com/eaglevisiondigital/dustincourageous/blob/4ca7da8ec5bbac072ab672baa05195cfce354c04/docs/launch/2026-11-29-round11-launch-gate-inventory.md
[r11-list]: https://github.com/eaglevisiondigital/dustincourageous/blob/81415b0e2d52ecbd30f469fe30b148e839de8a6a/docs/audits/round11-r11-6/FINAL.md#complete-david-list
[checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/5398813ec97aa0a005aa4fb5aadbbb91cb2cc506/docs/launch/2026-11-29-round7-book-one-checkpoint.md
[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/d444bbaa12c2f5cdac2a1c85ad7b0ba45081cbd1/docs/launch/2026-11-30-round12-foundation.md
[david-test]: https://github.com/eaglevisiondigital/dustincourageous/blob/0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3/docs/audits/round6-r6-2/DAVID_TEST.md
[rulings]: https://github.com/eaglevisiondigital/dustincourageous/blob/f15d393a5c0a1e410e0b7b45833dad0a8fd6d567/docs/audits/round12-r12-6/RULINGS.md
[pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/5efb0e17f836daf2f500d85334300598f93d279e/docs/launch/2026-11-30-round12-activation-input-pack.md
[restore-ci]: https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46347314422/job/141612560469
[rehearsal]: https://github.com/eaglevisiondigital/dustincourageous/blob/cf0fbcae609da2b0a5fb9ed7804b63443c4d6673/docs/launch/2026-11-30-round12-nmi-rehearsal.md
[club-store]: https://github.com/eaglevisiondigital/dustincourageous/blob/fc454fb537e6d876bfde0e8fe5054ddc40dab484/docs/audits/round12-r12-2/README.md
