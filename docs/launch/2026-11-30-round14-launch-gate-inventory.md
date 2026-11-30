# Round 14 launch gate inventory

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `r14-4`.

Production serves the marketing site from `main` at `57b37be469569b909095172de0cd5bc392a755b8`. PR #2 and PR #3 are open drafts and unmerged. Round 14 published no production deploy. **The site cannot take a payment.** [Production deploy][production] · [GitHub head record][foundation] · [PR #2][pr2] · [PR #3][pr3]

The R14-6 production readback returned `state=ready`, `context=production`, `branch=main`, `commit_ref=57b37be469569b909095172de0cd5bc392a755b8`, `available_functions=[]` and `required_functions=[]`. GitHub returned `state=open`, `draft=true` and `merged=false` for both PRs. [Production deploy][production] · [GitHub head record][foundation]

**NOT READY FOR PRODUCTION.** Authorized provider proof, the production merchant and runtime gates, and David’s acceptance and release decisions remain open. The exact owner and action for each gate follow.

## Activation Input Pack

[Final input pack][pack]. David can complete A, B and C in one short session after Merchant Side supplies its inputs. David uses the approved masked local prompt or local secret store for the isolated Netlify Dev Functions process and the internal QA plan for case approval. The approved merchant channel carries authority, contracts and methods. The landing record contains field presence and destination only. **A NOT LANDED · B NOT LANDED · C NOT LANDED.** [Foundation][foundation]

| Sitting and gate | Verdict | Owner | Exact action and destination |
| --- | --- | --- | --- |
| One-pass package | READY | ENGINEER | R14-1 reissued sittings A–C, field destinations and the ordered one-pass script. R14-5 reported zero payment-pack supplements. The independent merchandise quotes affect only their matching cases. [Pack][pack] |
| A · Sandbox Sale and recurring authority | NOT READY | MERCHANT SIDE | Confirm sandbox authority and Sale and recurring capabilities with the authorized Eagle Vision Payments NMI test account. [Pack][pack] |
| A · `DC_NMI_SANDBOX_MERCHANT_ID` | NOT READY | DAVID | Enter via the approved secure route into isolated Netlify Dev Functions. [Pack][pack] |
| A · `DC_NMI_SANDBOX_PRIVATE_API_KEY` | NOT READY | DAVID | Enter via the approved secure route into isolated Functions for server-side adapter authorization. [Pack][pack] |
| A · `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | NOT READY | DAVID | Enter via the approved secure route into isolated Functions for the gated catalog's hosted-field initializer. [Pack][pack] |
| A · Hosted-field token namespace and redemption | NOT READY | MERCHANT SIDE | Confirm the pinned hosted-field namespace and same-account sandbox redemption compatibility on the authorized NMI sandbox and hosted component. [Pack][pack] |
| B · Authorized approval, decline and ambiguous outcomes | NOT READY | MERCHANT SIDE | Confirm approved mechanisms in the authorized sandbox and hosted fields supplying `paymentToken` to the normal local checkout. [Pack][pack] |
| B · Authorized reconciliation lookup | NOT READY | MERCHANT SIDE | Identify the permitted provider lookup or report, actor, reference, `order_details.order_id`, outcome, amount and timestamp mapping. [Pack][pack] |
| B · `BOOK1-PB` and `BOOK1-HC` approvals | NOT READY | DAVID | Approve both local book cart scenarios in the internal QA plan. [Pack][pack] |
| B · `GIFT-BOX` approval | NOT READY | DAVID | Approve the local Gift Box cart scenario in the internal QA plan with its independent authorized test quote. [Pack][pack] |
| B · `SHIRT-KIDS` and `SHIRT-ADULT` approvals | NOT READY | DAVID | Approve both local shirt cart scenarios in the internal QA plan with their independent authorized test quote. [Pack][pack] |
| B · `CLUB-CHILD`, `CLUB-FAMILY` and `CLUB-MINISTRY` approvals | NOT READY | DAVID | Approve the first charge on each tier in the internal QA plan for local Store checkout. [Pack][pack] |
| B · Linked renewal scenarios | NOT READY | DAVID | Approve a linked renewal for each tier in the internal QA plan using the authorized sandbox method. [Pack][pack] |
| B · Client price validation | NOT READY | DAVID | Approve the normal local Store checkout validation case in the internal QA plan. [Pack][pack] |
| B · Decline and ambiguous outcomes | NOT READY | DAVID | Approve both supported outcomes in the internal QA plan for isolated checkout and provider reconciliation. [Pack][pack] |
| B · Duplicate submission | NOT READY | DAVID | Approve the same-checkout replay with the same `requestId` in the internal QA plan. [Pack][pack] |
| C · Hosted first Sale and response contract | NOT READY | MERCHANT SIDE | Confirm `type`, `amount`, `plan_amount`, `plan_payments`, `month_frequency`, `day_of_month`, `start_date`, `payment_details.payment_token`, `order_details.order_id`, `transaction_id` and `id` in the authorized sandbox subscription route and hosted fields. [Pack][pack] |
| C · Independent linked renewal operation and lookup | NOT READY | MERCHANT SIDE | Identify the approved sandbox operation or observation method, its authorized actor and the authenticated subscription or transaction lookup. [Pack][pack] |
| C · Renewal field mappings | NOT READY | MERCHANT SIDE | Identify renewal reference, original subscription link, amount, status and timestamp fields in the authorized provider lookup. [Pack][pack] |
| C · Secure operator access when required | NOT READY | DAVID | Arrange access through the approved NMI test account or lookup identified by the authorized renewal method. [Pack][pack] |
| C · Original order/subscription linkage | NOT READY | ENGINEER | With the first authorized charge, match isolated-ledger `order.id`, `order.payment.reference`, `order.subscription.id`, `order.subscription.monthlyCents` and `order.subscription.nextBillingDate` to authenticated provider `transaction_id`, `id` and `order_details.order_id` in the one-pass run. [Pack][pack] · [Execution][proof] |

## One-pass proof and open steps

**Mode B. Production payment remains disabled. NMI test-mode proof is PACK-GATED.** R14-5 ran the Store default caller and its account adapter against loopback at `5b4eea0598c852eecec398e6e2b4787e13ea8e77`, which descends from draft PR #3 at `02c1418`. The suite returned `tests 29`, `pass 29`, `fail 0` and the browser rehearsal recorded zero actual NMI calls. The final PR #3 preview remains synthetic. R14-5 ran `git diff --exit-code 02c1418 3b3504d -- scripts netlify.toml package.json package-lock.json` and recorded exit 0 with no output. [Execution][proof] · [Pack][pack]

Run the proof once the inputs arrive. Use an isolated loopback Netlify Dev Functions process on the authorized sandbox candidate with a locked install and Store build. Check the loaded Store function, isolated ledger, sandbox mode, live disabled and only the expected public field's presence. Then use the normal hosted checkout caller for each approved product and match the sanitized storefront, order and provider results. [Pack][pack] · [Execution][proof]

| Order and gate | Verdict | Owner | Closing state and exact action |
| --- | --- | --- | --- |
| Isolated runtime wiring | READY | ENGINEER | **CODE-VERIFIED AND REHEARSED** for isolated checkout. The default Store caller reached the shared account adapter in loopback. Preserve the isolated gate, default caller and ledger. The public production caller remains a separate open gate. [Execution][proof] |
| 0 · David's secure entry | NOT READY | DAVID | Complete A–C in one session after Merchant Side supplies the inputs. [Pack][pack] |
| 1 · Authorized sandbox preflight | NOT READY | ENGINEER | **REHEARSED locally · PACK-GATED A/B for authorized provider use.** Verify the exact runtime head, authorized test account, hosted-field test namespace, approved methods and lookup before letting test data reach hosted fields. [Execution][proof] |
| 2 · Paperback and hardcover | NOT READY | ENGINEER | **REHEARSED · PACK-GATED A/B.** `201 sandbox_confirmed` and visible receipts at 2298 and 3498 cents. Each identical replay returned `200` for the same order after one dispatch. Run both standard hosted-field Sales and correlate each provider reference to the order and confirmation. [Execution][proof] |
| 3a · Gift Box | NOT READY | ENGINEER | **REHEARSED to quote hold · PACK-GATED A/B and independent Gift Box test quote.** Account-mode checkout returned `422 sandbox_shipping_unset` with zero adapter dispatches or order records. A separate synthetic run returned `201 synthetic_confirmed` and a fixture receipt. Execute the approved Gift Box case after the sandbox inputs and separate quote land. [Execution][proof] |
| 3b · Kids and adult shirts | NOT READY | ENGINEER | **REHEARSED to quote holds · PACK-GATED A/B and independent shirt test quote.** Each account-mode checkout returned `422 sandbox_shipping_unset` with zero adapter dispatches or order records. Separate synthetic runs returned `201 synthetic_confirmed` and fixture receipts. Execute both approved shirt cases after the sandbox inputs and separate quote land. [Execution][proof] |
| 4 · Three Club first charges | NOT READY | ENGINEER | **REHEARSED · PACK-GATED A/B/C.** The three loopback first charges returned `201 sandbox_confirmed` and receipts at 999, 1999 and 4900 cents, with distinct initial and subscription references and replay `200`. Capture each authorized provider first charge and its distinct subscription reference at the ruled monthly tier. [Execution][proof] |
| 5 · Linked renewal against each same order and subscription | NOT READY | ENGINEER | **REHEARSED with three linked fixture renewals · PACK-GATED C with the associated first charges.** Each fixture renewal had a distinct reference tied to its original order, subscription and first charge, with Club access held. Run or observe the approved independent renewal and reconcile it to the original subscription, charge and order. [Execution][proof] |
| 6a · Client-supplied prices rejected | NOT READY | ENGINEER | **REHEARSED · PACK-GATED B and the configured isolated caller for the authorized run.** The cardless total check returned HTTP 400 “Send a preview request ID and a nonempty cart.” The line check returned HTTP 400 “Choose a valid item and quantity for each cart line.” No adapter dispatch or record was added. Rehearsal used one unclaimed request ID, and the authorized run uses two fresh IDs. Run the approved validation and verify prices remain server-controlled, with zero adapter dispatch or orders for rejected requests. [Execution][proof] |
| 6b · Decline and ambiguous outcome guards | NOT READY | ENGINEER | **REHEARSED · PACK-GATED A/B.** `402 test_payment_declined` left no paid order, subscription or access. `409 test_payment_unknown` retained the checkout through reload. Run both approved mechanisms. Reconcile isolated ledger and provider outcomes, then verify no paid order or Club access and clear buyer-facing failure. [Execution][proof] |
| 6c · Duplicate submission guard | NOT READY | ENGINEER | **REHEARSED · PACK-GATED A/B.** Concurrent responses `201` and `409`, then replay `200` with the same order and subscription and one adapter dispatch. Run concurrent submission and replay through the authorized sandbox path. Reconcile one provider transaction, one order and one Club subscription. [Execution][proof] |
| 7 · Post-credential sandbox verification | NOT READY | ENGINEER | **PACK-GATED A/B/C.** Credential-bearing entry and authenticated provider evidence remain open. Reconcile exact source head, authorized account, local browser and Function, isolated ledger, independently looked-up provider transaction and renewal, and safeguard counts. Record field presence only and close the isolated process. [Execution][proof] · [Pack][pack] |

## Draft candidates and ruled surfaces

| Gate | Verdict | Owner | Closing state and exact action |
| --- | --- | --- | --- |
| Production marketing hold | READY | ENGINEER | Preserve main's marketing deploy. Netlify returned `available_functions=[]` on the current production deploy. Keep both PRs as open drafts. [Production][production] · [Club and Store evidence][lines] |
| PR #2 exact-candidate test package | READY | ENGINEER | R14-2 read back `docs/audits/round6-r6-2/DAVID_TEST.md` at official PR #2 `c06b8f68c7f23d030444ff4aa373dc83b08f8aef` and closed **DAVID-TEST-READY** using its documented local fallback. The hosted preview returned HTTP 403 from the execution environment and the exact local fallback returned HTTP 200. [David’s test package][club-package] · [Club and Store evidence][lines] |
| PR #2 engineer walkthrough | READY | ENGINEER | R14-2 verified the signed-in path in a local synthetic household and separate isolated full restore. The engineer evidence leaves David’s own signed-in test and separate merge word open. [Club and Store evidence][lines] |
| PR #2 full checks | READY | ENGINEER | Exact-head GitHub Actions completed successfully. The equivalent local Vite, TypeScript and Edge checks also passed. Unit output reported `tests 348`, `pass 348`, `fail 0`. The Netlify production ignore/build exit pair was `[0,1]` for automatic, explicit Club package and root fallback resolution. [Club and Store evidence][lines] |
| PR #2 isolated restore | READY | ENGINEER | The exact-head isolation run returned `PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification` and `PASS: 94 Auth/PostgREST checks`. [Club and Store evidence][lines] |
| PR #2 authenticated placements | READY | ENGINEER | R14-2 verified verbatim locked returns in the populated cart, canceled checkout return and Orders & fulfillment at 1440, 320, 390 and 430 px. The checkout control was disabled. [Club and Store evidence][lines] |
| PR #2 responsive shell | READY | ENGINEER | R14-2 reported zero document overflow, uncaught browser errors or console errors at 1440, 320, 390 and 430 px in the isolated browser suite. [Club and Store evidence][lines] |
| Club Membership & Settings and Store tier displays | READY | ENGINEER | R14-2 verified shared tier source parity and matching desktop/phone display across the Club fixture and Store, with gated paid actions. Child $9.99, Family $19.99, ministry/homeschool $49 monthly. Seller Dustin Courageous LLC, DBA Dustin Courageous. [Club and Store evidence][lines] |
| Club signed-in acceptance test | NOT READY | DAVID | Open the exact candidate from PR #2 using the package’s preview check or documented local fallback. Sign in with the approved adult account and Family PIN and record each package result on desktop and phone. [PR #2][pr2] · [Club and Store evidence][lines] |
| Club merge word · HELD | NOT READY | DAVID | Give the separate merge word after the Club walkthrough passes and David's signed-in test is complete. [PR #2][pr2] · [Club and Store evidence][lines] |
| PR #3 gated Store checkout preview | READY | ENGINEER | The draft Store source is `3b3504de19719d7b0938a49e8c86ee7dc2a5529c`. R14-2 returned `tests 28`, `pass 28`, `fail 0`, and HTTP `201` then `200` with the original record on each of eight gated synthetic SKUs. Exact-head GitHub Actions passed and the matching Netlify draft preview is ready. Keep the Store preview gated. [PR #3][pr3] · [Club and Store evidence][lines] |
| Store seller and merchandise display | READY | ENGINEER | R14-6 confirmed the Store tier and merchandise prices and API seller in Chromium. R14-2 confirmed the Settings seller and tier parity in the Club fixture. Seller Dustin Courageous LLC, DBA Dustin Courageous. Gift Box $69.99 plus shipping and handling. Kids shirts $19.99 and adult shirts $25. [Club and Store evidence][lines] · [Rulings spot verification][rulings] |
| PR #3 Book One product page and title/date | READY | ENGINEER | At `/books.html`, R14-2 verified “The No-Fear Secret™” with September 30, 2026 on desktop and 390 px. `3b3504de` aligns related root and mirror landing cards with the Books entry. [Club and Store evidence][lines] |
| PR #3 Book Two product page and title/date | READY | ENGINEER | At `/books.html#book2`, R14-2 verified “Little Kids Can Do BIG Things Miracle™” with October 30, 2026 on desktop and 390 px. “Learn More About Book Two” opens the story detail, and the page offers release updates. The current catalog contains Book One purchase SKUs. [Club and Store evidence][lines] |
| Locked returns policy ruling | READY | DAVID | Preserve the exact wording quoted below. [Club and Store evidence][lines] |
| Returns wording at every Club and Store insertion | READY | ENGINEER | R14-2 and the independent R14-6 spot returned verbatim text at all eight enumerated Store source and customer placements, and at the Club cart, canceled return and Orders & fulfillment. Preserve these placements. [Club and Store evidence][lines] · [Rulings spot verification][rulings] |
| PR #3 legacy mirror returns insertion | READY | ENGINEER | `dustin-courageous-netlify/shipping-returns.html` contains the verbatim locked sentence. The legacy correction landed at `02c1418` and R14-2 re-read it on the final Store head. [Club and Store evidence][lines] · [Rulings spot verification][rulings] |
| TLC 2 Scripture Scramble and Picture Puzzle navy cards | READY | ENGINEER | R14-6 ran the Chromium fixture on final PR #2 `c06b8f6`. Both games at 390 and 1440 px returned `linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57))`. Preserve the shared navy game treatment. [Rulings spot verification][rulings] |
| TLC 3 hero banner legibility | READY | ENGINEER | R14-2 corrected shared Club hero framing at `c06b8f6`. Desktop and three phone widths show the full “NO FEAR HERE!” on the affected shared sign art, with the separate “ADVENTURE AWAITS!” artwork readable on Activities Center. [Club and Store evidence][lines] |
| TLC 4 kid and Family Hub full-scroll | READY | ENGINEER | R14-2 closed the exercised Kid View and Family Hub fixture surfaces with 42 checkpoints each at 1440, 320, 390 and 430 px. Each recorded top 0 and reached the full document limit, with zero overflow or uncaught browser or console errors. David’s signed-in acceptance remains the separate account-specific gate. [Club and Store evidence][lines] |

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

R14-6's independent Chromium Store spot after `node scripts/build-store-preview.cjs` returned `HTTP 201 | payment_gated | Pay disabled | chargeCents=0` on the local Gift Box checkout. Its signed-in Chromium household fixture checked the Club returns placements and game panels at 390 and 1440 px. The evidence includes the command contexts, per-placement readbacks, and screenshots. [Rulings spot verification][rulings]

## Merchandise, December 3 checkpoint and supply

| Gate | Verdict | Owner | Closing state and exact action |
| --- | --- | --- | --- |
| Thursday, December 3 canonical checkpoint | READY | ENGINEER | **STANDING VERIFIED-ARMED.** R14-3 returned `PASS R14-3: 8 canonical intake fields and 4 checkpoint log fields, all blank`. On evidence receipt, record the source, Central receipt time, edition, order and shipment counts, delivery date, physically confirmed count and evidence location. At 11:59 p.m. Central log `Book One inventory unconfirmed` if evidence or receipt is missing, or `Book One inventory shortfall` when the verified count is under 100. [Checkpoint][checkpoint] |
| 100 Book One copies physically on hand | NOT READY | DAVID | Supply David-confirmed physical receipt and count. The physical count is blank by design. A verified receipt of at least 100 clears the 100-copy claim. Only on-hand statements and dependent fulfillment promises are held. The checkout activation sequence is independent. [Checkpoint][checkpoint] |
| Q2 · Book One ASIN or Amazon URL | NOT READY | DAVID | R14-3 found no Book One ASIN or listing link in the received materials and scoped sources. Listing and orderability remain unestablished. This supply is independent of other work. Supply the Book One ASIN or Amazon listing URL when available. [Checkpoint][checkpoint] |
| Q2 · KDP Bookshelf screenshots | NOT READY | DAVID | R14-3 confirmed the final 39-page master supersedes the earlier 37-page proof. KDP print acceptance remains unestablished. This supply is independent of other work. Supply edition-specific KDP Bookshelf screenshots when available. [Checkpoint][checkpoint] |
| Q2 · 100-copy order and shipment confirmation | NOT READY | DAVID | R14-3 found the canonical order and shipment intake still awaiting David. Supply confirmation when available so the engineer can enter it in the canonical checkpoint. Checkout activation stays independent of Q2. [Checkpoint][checkpoint] |
| Book shipping configuration | READY | ENGINEER | R14-3 reported two standard books at 1598 cents and one priority book at 1499 cents. The Store suite returned `tests 28`, `pass 28`, `fail 0` on the verified PR #3 opening head. Preserve $7.99 standard per book and $14.99 priority for one book. [Checkpoint][checkpoint] |
| Gift Box shipping and handling amount | NOT READY | DAVID | R14-3 returned `components=[null]`, `total=null` and `status=pending_approval` for a Gift Box cart. A mixed cart carries the book component and holds the total. Rule the independent `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` rate. Gift Box checkout holds at this field. [Checkpoint][checkpoint] |
| Gift Box isolated test quote | NOT READY | DAVID | Authorize a separate test-only quote for the isolated Functions process while the physical Gift Box rate remains pending. [Pack][pack] · [Execution][proof] |
| T-shirt sandbox shipping method and quote | NOT READY | DAVID | Approve `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` independently for the isolated Functions process. [Pack][pack] · [Execution][proof] |
| White T-shirt sample approval | NOT READY | DAVID | Approve the physical white sample. [Round 13 gate inventory][prior-inventory] · [Foundation][foundation] |

If merchant account and VAR setup slips past Wednesday, December 2, continue gated Store verification, draft Club testing support, Q2 intake as it arrives and launch records. Live payment activation carries forward. [Checkpoint][checkpoint]

### Thursday intake

The engineer enters the evidence upon receipt in the canonical record and ties the stock or fulfillment claim to the physically verified count. The manual checkpoint uses the same record for the evidence, flag, owner and next action. Q2 supply can arrive independently of activation. [Checkpoint][checkpoint]

## Production activation sequence

Provider test-mode proof can proceed with the authorized sandbox inputs while Merchant Side prepares the production account. The following gates stay ordered for production activation.

| Order and gate | Verdict | Owner | Exact action |
| --- | --- | --- | --- |
| 1 · Dustin Courageous LLC merchant account and VAR | NOT READY | MERCHANT SIDE | Establish the separate production account and VAR under Eagle Vision Payments and provide the approved account route. [Pack][pack] |
| 2 · Guarded production runtime and secret destination | NOT READY | ENGINEER | **Next-round production checkout.** Provide the guarded public entry and caller, durable paid-order recovery, provider reconciliation, paid fulfillment, Club entitlement and verified renewal-event handling. The production helper has no wired public caller. Prepare the approved production Functions secret route. [Execution][proof] |
| 3 · Production secure credential entry | NOT READY | DAVID | After the account, runtime and approved Functions secret route are ready, enter `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY` and `DC_NMI_PUBLIC_TOKENIZATION_KEY` through that route. [Pack][pack] |
| 4 · Provider test-mode proof | NOT READY | ENGINEER | Execute the isolated provider sequence above after the corresponding inputs land. The current execution returned zero actual NMI calls. [Execution][proof] |
| 5 · Engineer post-credential production verification | NOT READY | ENGINEER | **Next-round production verification.** Verify guarded credential field presence, approved routing, durable paid-order recovery, provider reconciliation, fulfillment, Club entitlement and renewal safeguards with test-mode proof in place. [Pack][pack] · [Execution][proof] |
| 6 · Live-switch word · LAST | NOT READY | DAVID | Give explicit authorization for `DC_NMI_LIVE` only after provider-backed test proof, production account and VAR setup, secure production credential entry and engineer verification. [Pack][pack] |

Every DAVID-facing item in the recovered Round 13 inventory and final list carries forward. The separate merchandise test quotes, white sample, physically confirmed Book One count, secure live-only entry, and last live-switch word retain their owners. No David-facing item was dropped. [Round 13 gate inventory][prior-inventory] · [Round 13 David list][prior-david] · [Foundation][foundation]

[production]: https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe
[pr2]: https://github.com/eaglevisiondigital/dustincourageous/pull/2
[pr3]: https://github.com/eaglevisiondigital/dustincourageous/pull/3
[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/e534465c15d7e221ae0a143bcee0736eb2689f2b/docs/launch/2026-11-30-round14-foundation.md
[pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/e534465c15d7e221ae0a143bcee0736eb2689f2b/docs/launch/2026-11-30-round14-activation-input-pack.md
[lines]: https://github.com/eaglevisiondigital/dustincourageous/blob/80be83846eaf974cae7960f21859523924a42bf0/docs/audits/round14-r14-2/README.md
[proof]: https://github.com/eaglevisiondigital/dustincourageous/blob/62691049b33d2f59e316a7129c121e34dac6199a/docs/launch/2026-11-30-round14-nmi-rehearsal.md
[checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/75b015e04e3043c81acbf5e473fd52e54ab6b533/docs/launch/2026-11-29-round7-book-one-checkpoint.md#round-14-checkpoint-verification
[rulings]: https://github.com/eaglevisiondigital/dustincourageous/blob/r14-6/docs/audits/round14-r14-6/README.md
[prior-inventory]: https://github.com/eaglevisiondigital/dustincourageous/blob/570a49011f71a6625d8c3d4ac364a2c6b44c7706/docs/launch/2026-11-30-round13-launch-gate-inventory.md
[prior-david]: https://github.com/eaglevisiondigital/dustincourageous/blob/0f8636a6cbc53b43e8be18cf4276749e02d17f77/docs/audits/round13-r13-6/README.md#complete-david-list
[club-package]: https://github.com/eaglevisiondigital/dustincourageous/blob/c06b8f68c7f23d030444ff4aa373dc83b08f8aef/docs/audits/round6-r6-2/DAVID_TEST.md
