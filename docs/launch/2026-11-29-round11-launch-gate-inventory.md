# Round 11 launch gate inventory

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git`.

Production serves the marketing site from `main` at `57b37be469569b909095172de0cd5bc392a755b8`. Both pull requests remain open drafts. The Round 11 candidates remain unmerged and unpublished to production. **The site cannot take a payment.** [Current Netlify production deploy][production] · [PR #2][pr2] · [PR #3][pr3]

**NOT READY FOR PRODUCTION.**

## Sandbox proof and inputs

The Round 10 stop table closed four steps as ENGINEER-CLOSED and left seven as DAVID-INPUT. R11-5's final successor at `42ad1527f023ad1a0a7d61527d919034b11f4545` ran the default Store caller and account adapter against loopback for two book and three Club variants. The Gift Box and both shirt variants stopped before the adapter because their quotes are unset. Their separate synthetic receipts left shipping pending. R11-5 recorded `29` tests, `29` pass, `0` fail, three linked fixture renewals, and `actual NMI calls=0`. **NMI test-mode proof remains PACK-GATED.** [R11-1 foundation][foundation] · [R11-5 activation evidence][rehearsal]

| Gate | Verdict | Owner | Next action and evidence |
| --- | --- | --- | --- |
| Server-priced cart · ENGINEER-CLOSED and REHEARSED | READY | ENGINEER | Retain server catalog pricing and the eight reviewed SKU variants. [R11-1 stop table][foundation] · [R11-5 rehearsal][rehearsal] |
| Checkout review and submit · ENGINEER-CLOSED and REHEARSED | READY | ENGINEER | Retain the regular Store checkout review and POST route. Chromium reached the default Store Function, received 201 on each of five eligible initial submissions and 422 on the three unset quote variants. [R11-5 rehearsal][rehearsal] |
| Isolated test-account gate · ENGINEER-CLOSED and CODE-VERIFIED | READY | ENGINEER | Retain the hard account configuration gate, fixture isolation and separate production guard. After secure account entry, enable `DC_NMI_SANDBOX_ENABLED` in the same isolated local process and verify the dev context and loopback hostname guard. The pre-input run returned 503 `sandbox_configuration_missing`. [R11-1 stop table][foundation] · [R11-5 rehearsal][rehearsal] |
| Sandbox runtime caller · ENGINEER-CLOSED and REHEARSED | READY | ENGINEER | Preserve the Store successor's default Function path through the authenticated adapter seam. Run the provider-backed test from that candidate after the inputs land. [R11-5 caller walk and rehearsal][rehearsal] |
| Account adapter invocation against NMI · DAVID-INPUT / PACK-GATED | NOT READY | DAVID | Securely enter the three account-matched sandbox fields in the pack so engineering can execute the configured invocation. [R11-1 activation pack][pack] · [R11-5 caller walk][rehearsal] |
| Real NMI test endpoint · DAVID-INPUT / PACK-GATED | NOT READY | ENGINEER | Verify the fixed sandbox endpoint, authentication and returned status on the normal caller after account setup, secure entry and scenario approval. The endpoint construction and response path were code-checked. [R11-5 caller walk][rehearsal] |
| Hosted-field token issuance and forwarding · DAVID-INPUT / PACK-GATED | NOT READY | DAVID | Enter the account-matched `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` with the sandbox account fields. Engineering then verifies the hosted-field callback and checkout token forwarding. [R11-1 activation pack][pack] · [R11-5 rehearsal][rehearsal] |
| Order record · DAVID-INPUT / PACK-GATED | NOT READY | ENGINEER | Verify an approved NMI test transaction yields a matching sandbox order record. Each eligible loopback replay preserved one order. [R11-5 rehearsal][rehearsal] |
| Buyer confirmation · DAVID-INPUT / PACK-GATED | NOT READY | ENGINEER | Verify the buyer-facing success and failure states against authorized provider outcomes. The loopback check yielded a sandbox receipt for each approved account-path fixture. [R11-5 rehearsal][rehearsal] |
| Club recurring first charge · DAVID-INPUT / PACK-GATED | NOT READY | ENGINEER | After merchant-side capability confirmation, run the account-backed first charge for each tier and record its distinct test transaction and subscription linkage. The three initial-charge fixture paths were rehearsed. [R11-1 activation pack][pack] · [R11-5 rehearsal][rehearsal] |
| Club linked test renewal · DAVID-INPUT / PACK-GATED | NOT READY | MERCHANT SIDE | Supply a permitted, non-live way to produce or observe a real renewal tied to the original subscription. R11-5 linked three fixture renewals to their original subscription and checkout. [R11-1 activation pack][pack] · [R11-5 rehearsal][rehearsal] |
| Client-supplied price rejection · REHEARSED | READY | ENGINEER | Preserve rejection before dispatch and rerun on the configured test path. The default Function returned HTTP 400. [R11-5 safety output][rehearsal] |
| Decline, ambiguous result and duplicate submission · PACK-GATED | NOT READY | ENGINEER | Run the authorized provider-backed safety cases. R11-5 rehearsed HTTP 402 decline, HTTP 409 ambiguous failure, zero paid or access grants on failure, and replay HTTP 200 with one dispatch. [R11-5 safety output][rehearsal] |

### Activation Input Pack · one short session for David

Each sitting takes minutes once its source provides the required inputs. DAVID enters account fields himself through the approved masked prompt or local secrets store into the isolated Netlify Dev Functions process for the sandbox Store caller. The merchant side supplies account capability and case methods through the authorized account channel. [R11-1 field-level pack][pack]

| Sitting and input | Verdict | Owner | Secure destination and next action |
| --- | --- | --- | --- |
| A. Authorized sandbox Sale and recurring capability | NOT READY | MERCHANT SIDE | Supply the authorized NMI test account and its matched sandbox fields. Confirm Sale and recurring capability in the authorized NMI account and merchant portal. [R11-1 pack][pack] |
| A. `DC_NMI_SANDBOX_MERCHANT_ID` | NOT READY | DAVID | Enter it in the isolated Netlify Dev Functions environment for the gated Store caller. [R11-1 pack][pack] |
| A. `DC_NMI_SANDBOX_PRIVATE_API_KEY` | NOT READY | DAVID | Enter it in the same Functions environment for server-side adapter authentication. [R11-1 pack][pack] |
| A. `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | NOT READY | DAVID | Enter it in the same Functions environment for the gateway's test hosted-field configuration. [R11-1 pack][pack] |
| B. Sandbox approval, decline and ambiguous/failure scenario methods | NOT READY | MERCHANT SIDE | Confirm the supported methods at the server-set prices for the authorized sandbox account controls and Store Checkout hosted fields. The Store POST receives `paymentToken`. [R11-1 pack][pack] |
| B. `BOOK1-PB`, `BOOK1-HC` | NOT READY | DAVID | Record both book approvals in the internal QA plan for the existing local book checkout. [R11-1 pack][pack] |
| B. `GIFT-BOX` | NOT READY | DAVID | Record the Gift Box case approval in the internal QA plan for the existing local Gift Box checkout, once its separate quote is authorized. [R11-1 pack][pack] |
| B. `SHIRT-KIDS`, `SHIRT-ADULT` | NOT READY | DAVID | Record both shirt case approvals in the internal QA plan for the existing local shirt checkouts, once their separate quote is authorized. [R11-1 pack][pack] |
| B. `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges | NOT READY | DAVID | Record initial-charge approvals by tier in the internal QA plan for the local membership checkout cases. [R11-1 pack][pack] |
| B. Linked Club renewal | NOT READY | DAVID | Record the case approval in the internal QA plan for the authorized NMI sandbox renewal operation and lookup. [R11-1 pack][pack] |
| B. Client price validation | NOT READY | DAVID | Record case approval in the internal QA plan for the existing local Store validation regression. [R11-1 pack][pack] |
| B. Decline and ambiguous/failure | NOT READY | DAVID | Record the two case approvals in the internal QA plan for local checkout failure and ledger outcomes. [R11-1 pack][pack] |
| B. Duplicate submission | NOT READY | DAVID | Record case approval in the internal QA plan for the local Store POST replay. [R11-1 pack][pack] |
| C. Card-hosted-fields initial sale and response contract | NOT READY | MERCHANT SIDE | Confirm the supported contract for `type`, `amount`, `plan_amount`, `month_frequency`, `day_of_month` and `start_date` at the authorized NMI sandbox subscription endpoint. [R11-1 pack][pack] |
| C. Authorized linked-renewal operation or observation and lookup | NOT READY | MERCHANT SIDE | Name the permitted test-only operation, authorized actor and report or lookup destination within the authorized sandbox. [R11-1 pack][pack] |
| C. Provider renewal record fields | NOT READY | MERCHANT SIDE | Identify the exact distinct renewal reference, subscription linkage, amount, status and time fields in the authorized subscription/transaction lookup or authenticated account report. Field names depend on the supported method. [R11-1 pack][pack] |
| C. Secure access for authorized renewal operation, if required | NOT READY | DAVID | If the approved method requires secure access, handle it through the authorized NMI account route and keep it within the approved method's destination. [R11-1 pack][pack] |
| C. Original order and subscription linkage | NOT READY | ENGINEER | Reconcile `order.id`, `order.payment.reference`, `order.subscription.id`, `order.subscription.monthlyCents` and `order.subscription.nextBillingDate` in the isolated ledger, and `transaction_id`, `id` and `order_details.order_id` in the authorized test correlation. [R11-1 pack][pack] · [R11-5 linked-renewal evidence][rehearsal] |

When these inputs are in place, engineering verifies the configured route, executes the one-time product cases and the three Club first charges, reconciles the linked renewals, and runs the safety cases and post-credential verification. The two book cases are REHEARSED → PACK-GATED. Gift Box and the two shirts are PACK-GATED + DAVID SHIPPING. R11-5 reported zero payment-pack supplements. [R11-1 pack][pack] · [R11-5 one-pass record][rehearsal]

## Club and Store drafts

| Gate | Verdict | Owner | Next action and evidence |
| --- | --- | --- | --- |
| Production marketing publish and draft protections | READY | ENGINEER | Keep production on the marketing site and keep the Club and Store candidates in draft. [Production deploy][production] · [PR #2][pr2] · [PR #3][pr3] |
| PR #2 Club candidate and David test package | READY | ENGINEER | Keep exact draft head `4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5` DAVID-TEST-READY. R11-2 read the package back on that head and ran the app suite with `348` tests and `0` failures. Its exact-head hosted build succeeded. The engineer's direct preview probe returned tunnel HTTP 403, so the browser walkthrough used the package's exact-head local route. [R11-2 Club proof][club] · [David's test package][david] |
| Club isolated restore | READY | ENGINEER | Retain the confirmed recovery configuration and pinned images. R11-2's fresh local rerun passed 14 SQL suites, 94 Auth/PostgREST checks, post-test catalog, security and paused-schedule verification, and disposable-instance teardown. The exact-head hosted restore succeeded. [R11-2 restore proof][club] |
| David's signed-in Club test | NOT READY | DAVID | Open PR #2 and its exact-head Deploy Preview. Check the candidate SHA, sign in with the existing adult account and Family PIN, and return a pass or note for each walkthrough surface. [David's test package][david] · [PR #2][pr2] |
| David's Club merge word | NOT READY | DAVID | Give the merge word after accepting the signed-in test results. [David's test package][david] · [PR #2][pr2] |
| Club authenticated placements | READY | ENGINEER | Retain populated cart, Orders & fulfillment, and checkout return-status placements. R11-2's isolated signed-in fixture verified the exact policy and the disabled checkout control on desktop and 320, 390 and 430 px. [R11-2 browser proof][club] |
| Club mobile shell | READY | ENGINEER | Retain the verified shell. R11-2 measured 38 surfaces at each viewport with zero document overflow at 320, 390 and 430 px. [R11-2 browser proof][club] |
| Family Settings and Store membership tiers | READY | ENGINEER | Retain `shared/club-membership-tiers.json` for Child $9.99, Family $19.99 and Ministry or homeschool $49.00 per month. R11-2 checked the Club on desktop and three phone widths, and the Store on desktop and 390 px. Paid Club enrollment remains unavailable. [R11-2 screenshots and Store proof][club] |
| PR #3 Store preview | READY | ENGINEER | Keep the synthetic, gated preview at `02c141852c5d71665feffe0e977dd1546efb9b42`. R11-2 reported `28` tests, `28` pass, `0` fail and eight isolated browser saves returning 201 then 200 with zero charge, Pay disabled and fulfillment disabled. The hosted status was success. The Gift Box rate and provider-backed proof remain separately gated. [R11-2 Store proof][club] |
| PR #3 legacy returns mirror | READY | ENGINEER | Retain the one-file landing at `02c141852c5d71665feffe0e977dd1546efb9b42`. R11-2 read the exact locked text back in `dustin-courageous-netlify/shipping-returns.html`. [Legacy mirror commit][mirror] · [R11-2 Store proof][club] |
| Seller and launch merchandise price displays | READY | ENGINEER | Retain Dustin Courageous LLC, DBA Dustin Courageous, the $69.99 Gift Box plus shipping and handling, and T-shirts at $19.99 kids and $25 adult. R11-6 passed the seller and ruled Store displays. [R11-6 Store read-back][rulings] |
| Locked returns policy and insertion points | READY | ENGINEER | Keep the locked text at every current Store and Club insertion point, including the legacy mirror. [R11-6 per-item read-back][rulings] |
| TLC 2 navy game surfaces | READY | ENGINEER | Retain the approved navy Scripture Scramble and Picture Puzzle template and Activities Center layout. R11-6 asserted `linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57))` on both games at desktop and 390 px. [R11-6 screenshots and computed styles][rulings] |

The locked direct-order returns text is:

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

## Product and December 3 gates

| Gate | Verdict | Owner | Next action and evidence |
| --- | --- | --- | --- |
| December 3 checkpoint record | READY | ENGINEER | R11-3 returned `PASS checkpoint read-back: 8 blank intake fields and 4 blank checkpoint-log fields`. At 11:59 p.m. Central on Thursday, December 3, log the result and Central check time. Log **Book One inventory unconfirmed** if evidence or physical receipt is still missing, or **Book One inventory shortfall** with the confirmed count and shortage if the count is below 100. Enter the missing evidence and the follow-up owner. [R11-3 checkpoint][books] |
| 100 Book One copies physically on hand | NOT READY | DAVID | Supply the order and shipment evidence and confirm physical receipt and count. The checkpoint's physical count is blank. The hold applies only to on-hand claims and fulfillment promises. Checkout activation follows its separate sequence. [R11-3 checkpoint][books] |
| Book shipping configuration | READY | ENGINEER | Retain $7.99 standard per book and $14.99 priority for one book. The local shipping read returned `book=799` for standard and `book=1499` for priority. [R11-3 shipping check][books] |
| Gift Box shipping rate | NOT READY | DAVID | Rule the per-box rate for `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`. Gift Box checkout holds at the quote while this field is unset. A mixed cart retains configured book shipping and keeps the total pending. R11-3 returned `giftBoxPerBoxCents=null` and `status=pending_approval`. R11-5 observed HTTP 422 before adapter dispatch. [R11-3 shipping check][books] · [R11-5 rehearsal][rehearsal] |
| T-shirt shipping quote for checkout test | NOT READY | DAVID | Approve the shipping method and cents quote for `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` in the isolated Store runtime. These are merchandise settings. Without the fields both shirt variants stop at HTTP 422 before adapter dispatch. [R11-1 activation pack][pack] · [R11-5 rehearsal][rehearsal] |
| White T-shirt sample approval | NOT READY | DAVID | Approve the white T-shirt sample. The Round 11 charter carries the approval forward and the supplied-file scan found only the engineer bundle. [Sample approval carryover][shirt] · [Round 11 file scan][books] |
| Q2 Book One ASIN or Amazon URL | NOT READY | DAVID | Supply the verified Book One ASIN or Amazon listing URL when available. Q2 supply leaves checkout and the other launch work on their existing schedules. [R11-3 intake][books] |
| Q2 KDP Bookshelf screenshots | NOT READY | DAVID | Supply the Bookshelf screenshots when available for listing and print-configuration intake. Q2 supply leaves checkout and the other launch work on their existing schedules. [R11-3 intake][books] |
| Q2 100-copy order or shipment confirmation | NOT READY | DAVID | Supply the 100-copy confirmation when available for the canonical checkpoint. Physical receipt and count determine stock and fulfillment claims. Checkout activation can proceed through its separate gates. [R11-3 intake][books] |

If merchant account and VAR setup slips past Wednesday, December 2, continue gated Store verification, draft Club testing support and any available Q2 intake. Live activation carries forward. [R11-3 checkpoint][books]

## Production activation sequence

| Sequence | Verdict | Owner | Next action and evidence |
| --- | --- | --- | --- |
| 1. Dustin Courageous LLC merchant account and VAR | NOT READY | MERCHANT SIDE | Establish the merchant account and VAR under Eagle Vision Payments. [R11-1 activation pack][pack] |
| 2. Secure production credential entry | NOT READY | DAVID | When the guarded production runtime is ready and the merchant account is established, enter `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY` and `DC_NMI_PUBLIC_TOKENIZATION_KEY` through the approved production Functions secret mechanism. [R11-1 activation pack][pack] |
| 3. Engineer post-credential verification | NOT READY | ENGINEER | The next production checkout work item must implement and verify the missing production route, gate and entry point, durable order persistence and paid-state recovery, transaction reconciliation, physical fulfillment, and Club entitlement and renewal-event integration. R11-5 found the live adapter helper with no production runtime caller. Record configured sandbox proof and production integration evidence before requesting the release decision. [R11-1 activation pack][pack] · [R11-5 code verification][rehearsal] |
| 4. Live-switch word | NOT READY | DAVID | Give the explicit word for `DC_NMI_LIVE` after test-mode proof, merchant account and VAR setup, secure credential entry, and the engineer's verification. This is the last step. [R11-1 activation pack][pack] |

## Current production and pull request evidence

```text
57b37be469569b909095172de0cd5bc392a755b8    refs/heads/main
Netlify project current deploy 6aa23a457443fc00089deafe
Netlify deploy state=ready context=production branch=main commit_ref=57b37be469569b909095172de0cd5bc392a755b8 available_functions=[]
GitHub PR #2 state=open draft=true merged=false head=handoff/02-club-merge-readiness head_sha=4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5
GitHub PR #3 state=open draft=true merged=false head=work/dustin-store-preview head_sha=02c141852c5d71665feffe0e977dd1546efb9b42
```

[production]: https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe
[pr2]: https://github.com/eaglevisiondigital/dustincourageous/pull/2
[pr3]: https://github.com/eaglevisiondigital/dustincourageous/pull/3
[david]: https://github.com/eaglevisiondigital/dustincourageous/blob/4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5/docs/audits/round6-r6-2/DAVID_TEST.md
[mirror]: https://github.com/eaglevisiondigital/dustincourageous/commit/02c141852c5d71665feffe0e977dd1546efb9b42
[shirt]: https://github.com/eaglevisiondigital/dustincourageous/blob/92090cf360ed97d3236659b2f2f6b4adb35f6593/docs/audits/round7-r7-6/README.md#launch-gate-inventory
[books]: https://github.com/eaglevisiondigital/dustincourageous/blob/24bebec8d06ba6a219f8f4b33890420a8c30dd3e/docs/launch/2026-11-29-round7-book-one-checkpoint.md
[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/cfccc9e6b36c3cd189533b5c4f5edeb596219651/docs/launch/2026-11-29-round11-foundation.md
[pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/ad78566640e138f39024a417f14883fa6b38c4cb/docs/launch/2026-11-29-round11-activation-input-pack.md
[club]: https://github.com/eaglevisiondigital/dustincourageous/blob/3f9dedbee0e9280e0434e8b9ce6a010246689576/docs/audits/round11-r11-2/README.md
[rulings]: https://github.com/eaglevisiondigital/dustincourageous/blob/63d2253e4a18f82f73bb1fb8bbbb9931aec6fc68/docs/audits/round11-r11-6/RULINGS.md
[rehearsal]: https://github.com/eaglevisiondigital/dustincourageous/blob/a4b030a4efe955cda803925db7fef792f9a77d03/docs/launch/2026-11-29-round11-nmi-rehearsal.md
