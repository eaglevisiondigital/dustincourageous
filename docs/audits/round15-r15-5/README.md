Working repository `eaglevisiondigital/dustincourageous`, remote `https://github.com/eaglevisiondigital/dustincourageous.git`, branch `r15-5`.

# Round 15 final verification

## GitHub and Netlify read-back

The fresh read-back names the final draft transitions. Main and the Club base remain at the R15-1 opening heads. PR #2 advanced from `c06b8f6` to `ade4bb8` for shared signup prices and accurate update labels. PR #3 advanced from `3b3504d` to `e880e9d` for the draft Book One and Two page treatment, the one-book priority note, and accurate update labels. These are verified fast-forwards of the draft source branches. At consolidation GitHub returned the `r15-5` spot-check commit. A second read-back verifies this report’s own successor before the final handoff is issued. [GitHub command and output](remote-heads.log) · [R15-1 foundation][foundation] · [R15-2 draft evidence][lines] · [R15-4 completeness][complete]

The fresh provider read-back covers the current production deploy ID and its selected fields. Production serves the marketing site. The two candidate PRs remain drafts. [Provider output](provider-readback.json) · [Production deploy][production] · [PR #2][pr2] · [PR #3][pr3]

## Rulings ancestry

| Verified draft | Returns evidence `37aa25f` | Navy game evidence `4e6c73a` | Effective implementation |
| --- | --- | --- | --- |
| PR #2 at `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2` | Exit 1 | Exit 1 | `f1e6bea` and `9389ba6` carry locked returns. `c7d712c` and `d58e6e8` carry navy games. |
| PR #3 at `e880e9da5fc385eea378bc6c108d10d1fad89d20` | Exit 1 | Exit 1 | `9aa30f4` and `02c1418` carry Store and legacy mirror returns. The Store build has no Club game tree. |

The exact Round 3 objects are records of verification. The read-back checked both those objects and the implementation commits. [Ancestry and static output](static-spot.log) · [R15-1 foundation][foundation]

## Per-item verification

I ran the exact Club head with loopback Vite and a synthetic guardian account and household for the signed-in render. I ran Club signup without a prior session. I ran exact Store source using its configured static build and real preview handler with disposable local order storage. Browser routes stayed local. The executed commands and output follow in the linked logs. [Club runner](club-spot.log) · [Signup runner](signup-spot.log) · [Store runner](store-spot.log)

| Item | Verdict | Evidence and owner for any failure |
| --- | --- | --- |
| Selling entity | PASS | The Store API and footer read Dustin Courageous LLC, DBA Dustin Courageous. Club Family Settings shows the same seller with paid enrollment closed. [Store spot](store-spot.log) · [Club spot](club-spot.log) · [R15-4][complete] |
| Monthly tiers in Store and Family Settings | PASS | Store and Family Settings display child $9.99, family $19.99 and ministry or homeschool $49 monthly. Both read the same tier JSON. [Store spot](store-spot.log) · [Club spot](club-spot.log) |
| Monthly tiers at Club signup | PASS | Draft PR #2’s final public /join renders all three governed monthly prices with paid enrollment closed and no paid enrollment buttons. Signup and Family Settings share PaidMembershipTiers and the same tier source as Store. [Independent signup spot](signup-spot.log) · [390 px signup](screenshots/club-signup-390.jpg) · [R15-4][complete] |
| Gift Box price and unset field | PASS | The catalog shows $69.99 and the review shows Shipping and handling Pending. The policy API returned giftBoxPerBoxCents:null. DAVID owns the separate rate gate. [390 px review](screenshots/store-gift-review-390.png) · [Store spot](store-spot.log) |
| Kids and adult T-shirts | PASS | The two preview options displayed $19.99 and $25.00. [Store spot](store-spot.log) |
| Multi-book priority quote | FAIL | ENGINEER owns holding the unsupported quote and updating its selector. The local synthetic POST returned HTTP 201 and 2998 cents for two books. DAVID owns any broader shipping ruling. [Executed quote](store-spot.log) · [R15-4][complete] |
| Book shipping | PASS | Store policy API returned bookStandardPerBookCents:799 and bookPriorityPerBookCents:1499. R15-3 also verified 1598 cents for two standard books. [Store spot](store-spot.log) · [R15-3][checkpoint] |
| Locked returns, all insertions including the PR #3 legacy mirror | PASS | Read verbatim in both drafts at the enumerated source, rendered and saved locations. PR #3's legacy mirror implementation is 02c1418. [Per-insertion text below](#locked-returns-by-insertion) |
| TLC 2 navy Scripture Scramble and Picture Puzzle | PASS | Both practice panels at 1440 and 390 px rendered the shared navy gradient from rgb(14, 49, 95) to rgb(8, 26, 57), border rgb(52, 119, 187) and text rgb(244, 248, 255). [Computed style](club-style-and-shell.json) · [Scramble desktop](screenshots/desktop-game-scramble.jpg) · [Scramble phone](screenshots/phone-390-game-scramble.jpg) · [Puzzle desktop](screenshots/desktop-game-puzzle.jpg) · [Puzzle phone](screenshots/phone-390-game-puzzle.jpg) |
| TLC 3 hero sign | PASS | R15-2 rechecked the shared hero correction at c06b8f6 and the distinct Activities Center sign. The independent primary hero checks show NO FEAR HERE! at desktop and 390 px. [Desktop hero](screenshots/desktop-kid-home.jpg) · [390 px hero](screenshots/phone-390-kid-home.jpg) · [R15-2][lines] |
| TLC 4 full-scroll | PASS | R15-2's documented synthetic kid, personal, game and Family Hub routes reached the document limit without shell overflow. David's account-specific walkthrough remains open. [Per-surface results below](#tlc-4-full-scroll) · [R15-2][scroll] |
| Design standard | PASS | R15-4 recorded conformance for Adventure Home and personalization, Bible Basecamp, My Books, Activities, Trophy Room, opened activities and all audited Family tabs under dc-global-v1. At 390 px the lock status pill is hidden while Unlock Family Hub and all five kid tabs remain. The static Store homepage containment is a separate ENGINEER item. [R15-4][complete] |
| Static Store homepage phone containment | FAIL | ENGINEER. R15-4 observed viewport/document 390/434 on both the candidate and parent. A content-grid track lets .resource-grid reach x=434.359. Contain both the resource and Club grids and repeat the independent static marketing check at 390 px. [R15-4][complete] |
| Content rules | PASS | R15-4 traced five published prayers beginning “Dear God,” reviewed the contextual fear search and reported zero matches for the twelve checked devil/occult term records. [R15-4][complete] |
| Mobile shell at 320/390/430 px | PASS | R15-2's 320/390/430 px fixture and the independent 390 px spot recorded zero document overflow. [Independent geometry](club-style-and-shell.json) · [R15-2][scroll] |
| Authenticated Club placements | PASS | The exact-head local signed-in fixture renders verbatim returns in the populated Club cart, canceled checkout return and Orders & fulfillment. Checkout remains disabled. [Club spot](club-spot.log) · [R15-2][lines] |
| PR #2 David test package | PASS | DAVID-TEST-READY at the final draft head. R15-2 verified the exact package, synthetic signed-in walkthrough and exact local route. Hosted preview access from this environment was proxy-blocked. David owns the account-specific walkthrough and separate merge word. [Exact package][club-package] · [R15-2][lines] |
| NMI test-mode proof | FAIL | ENGINEER runs the ordered authorized provider proof once the relevant DAVID and MERCHANT SIDE pack entries land. R15-1 executed Mode B loopback rehearsal only. Actual NMI calls were zero. [R15-1][activation] |
| Activation Input Pack present | PASS | The immutable R15-1 pack lists 20 entries by owner and destination and carries the authorized one-pass sequence. No payment-pack supplement was required. [R15-1 pack][pack] · [R15-1 supplements][activation] |
| Activation Input Pack landed | FAIL | A authorized sandbox account, B approved scenarios and C linked-renewal method each remain NOT LANDED. DAVID and MERCHANT SIDE actions are listed below. [R15-1 foundation][foundation] · [R15-1 activation][activation] |
| December 3 checkpoint | PASS | STANDING VERIFIED-ARMED for Thursday, December 3, 2026 at 11:59 p.m. Central. [Itemized read-back below](#december-3-checkpoint-and-book-one) · [R15-3][checkpoint] |
| Book One interior page count | PASS | The submitted print interior is 39 pages in committed source preparation, later than the 37-page proof. The 40 digital images include the separate cover. Edition-specific KDP acceptance awaits David. [R15-3][checkpoint] |
| Book One physical inventory, KDP acceptance and Amazon listing | FAIL | DAVID. Supply the ASIN or Amazon listing URL, KDP Bookshelf screenshots, order and shipment confirmation, and David-confirmed physical receipt count. Public orderability and edition-specific print acceptance remain unestablished. The physical count is blank. [R15-3][checkpoint] |
| Payment copy and controls | PASS | Store shows “Live payment step is gated” and disabled Pay, with HTTP 201, payment_gated and chargeCents=0 on the spot. Club shows “Checkout coming soon” disabled and paid enrollment closed. Draft marketing links now describe updates or the product overview. [Store spot](store-spot.log) · [Club spot](club-spot.log) · [R15-4][complete] |
| Production marketing copy | FAIL | ENGINEER. Main still has purchase-implying CTA labels. Draft wording is corrected. Production release remains held. [R15-4][complete] |
| Both PRs held and production marketing deploy | PASS | Provider read-back confirms the continuing draft state, unchanged main and empty production functions. [GitHub heads](remote-heads.log) · [Provider evidence](provider-readback.json) |

## Locked returns by insertion

Each insertion below was re-read through the runtime, built markup or tracked source indicated. The eight Store orders and three authenticated Club placements are corroborated by R15-2. [Static source check](static-spot.log) · [Store browser spot](store-spot.log) · [Club browser spot](club-spot.log) · [R15-2][lines]

| Draft | Location | Verdict | Exact text |
| --- | --- | --- | --- |
| PR #2 | `shipping-returns.html` → `#direct-order-returns-policy` | PASS | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #2 | `dustin-courageous-netlify/shipping-returns.html` → `#direct-order-returns-policy` | PASS | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #2 | `shared/returns-policy.json` | PASS | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #2 | `FamilyStore.tsx` → canceled checkout return | PASS | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #2 | `FamilyStore.tsx` → populated cart | PASS | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #2 | `OrderHistoryCard.tsx` → Orders & fulfillment | PASS | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 | `shipping-returns.html` → `#direct-order-returns-policy` | PASS | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 | **Legacy mirror** `dustin-courageous-netlify/shipping-returns.html` → `#direct-order-returns-policy` | PASS | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 | `scripts/store-functions/store-preview/returns-policy.cjs` | PASS | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 | `scripts/store-preview/policy.html` and build insertion → `#returns-policy` | PASS | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 | `GET /api/store-preview` → `policy.returns` | PASS | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 | `scripts/store-preview/store.mjs` → checkout review `#checkout-policy .store-policy-text` | PASS | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 | `scripts/store-preview/store.mjs` → gated receipt `#receipt-policy` | PASS | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 | `scripts/store-functions/store-preview/store.mjs` → saved order `returnsPolicy` | PASS | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |

No R15-5 policy change was needed. Both draft lines retained the exact text, including the PR #3 legacy landing at `02c141852c5d71665feffe0e977dd1546efb9b42`.

## TLC 4 full-scroll

The R15-2 exact-draft browser log records 42 surfaces at each width, with `42 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors`. Each quoted offset equals the measured document limit. The exercised Book One companion is available under the synthetic session and the gated digital reader remains outside the exercised route. David’s approved-account acceptance is a separate step. [R15-2 geometry][scroll]

| Surface | 1440 px | 320 px | 390 px | 430 px |
| --- | --- | --- | --- | --- |
| family-overview | PASS, 2860 px | PASS, 6295 px | PASS, 5751 px | PASS, 5447 px |
| family-progress-grid | PASS, 2860 px | PASS, 6295 px | PASS, 5751 px | PASS, 5447 px |
| child-detail-progress | PASS, 2860 px | PASS, 6295 px | PASS, 5751 px | PASS, 5447 px |
| child-detail-rewards | PASS, 2860 px | PASS, 6295 px | PASS, 5751 px | PASS, 5447 px |
| child-detail-notifications | PASS, 2860 px | PASS, 6295 px | PASS, 5751 px | PASS, 5447 px |
| child-detail-reading | PASS, 2860 px | PASS, 6295 px | PASS, 5751 px | PASS, 5447 px |
| membership-access | PASS, 2737 px | PASS, 4946 px | PASS, 4300 px | PASS, 4108 px |
| membership-privacy | PASS, 2737 px | PASS, 4946 px | PASS, 4300 px | PASS, 4108 px |
| membership-referral-support | PASS, 2737 px | PASS, 4946 px | PASS, 4300 px | PASS, 4108 px |
| membership-settings | PASS, 2737 px | PASS, 4946 px | PASS, 4300 px | PASS, 4108 px |
| membership-order-history | PASS, 2737 px | PASS, 4946 px | PASS, 4300 px | PASS, 4108 px |
| membership-plan | PASS, 2737 px | PASS, 4946 px | PASS, 4300 px | PASS, 4108 px |
| settings-notifications | PASS, 2322 px | PASS, 4345 px | PASS, 3844 px | PASS, 3692 px |
| settings-household | PASS, 2561 px | PASS, 4704 px | PASS, 4195 px | PASS, 4029 px |
| settings-pin | PASS, 1995 px | PASS, 3696 px | PASS, 3275 px | PASS, 3135 px |
| family-activities | PASS, 867 px | PASS, 2171 px | PASS, 1724 px | PASS, 1655 px |
| family-faith | PASS, 867 px | PASS, 2171 px | PASS, 1724 px | PASS, 1655 px |
| family-groups | PASS, 4 px | PASS, 185 px | PASS, 107 px | PASS, 107 px |
| family-events | PASS, 4 px | PASS, 88 px | PASS, 37 px | PASS, 37 px |
| family-store | PASS, 86 px | PASS, 872 px | PASS, 780 px | PASS, 805 px |
| family-store-catalog | PASS, 86 px | PASS, 872 px | PASS, 780 px | PASS, 805 px |
| family-store-cart | PASS, 86 px | PASS, 872 px | PASS, 780 px | PASS, 805 px |
| kid-home | PASS, 819 px | PASS, 2384 px | PASS, 2270 px | PASS, 2147 px |
| kid-personal-comet | PASS, 819 px | PASS, 2424 px | PASS, 2270 px | PASS, 2147 px |
| kid-personal-nova | PASS, 819 px | PASS, 2384 px | PASS, 2270 px | PASS, 2147 px |
| kid-bible | PASS, 58 px | PASS, 963 px | PASS, 812 px | PASS, 732 px |
| bible-memory | PASS, 0 px | PASS, 673 px | PASS, 526 px | PASS, 526 px |
| bible-devotionals | PASS, 0 px | PASS, 340 px | PASS, 335 px | PASS, 335 px |
| bible-identity | PASS, 0 px | PASS, 340 px | PASS, 335 px | PASS, 335 px |
| bible-prayer | PASS, 0 px | PASS, 340 px | PASS, 335 px | PASS, 335 px |
| kid-books | PASS, 799 px | PASS, 2841 px | PASS, 2550 px | PASS, 2351 px |
| kid-book-steps | PASS, 799 px | PASS, 2841 px | PASS, 2550 px | PASS, 2351 px |
| kid-trophies | PASS, 773 px | PASS, 2005 px | PASS, 1868 px | PASS, 1739 px |
| kid-activities | PASS, 1226 px | PASS, 3823 px | PASS, 3489 px | PASS, 3410 px |
| game-scramble | PASS, 1226 px | PASS, 3823 px | PASS, 3521 px | PASS, 3460 px |
| game-puzzle | PASS, 1532 px | PASS, 3534 px | PASS, 3455 px | PASS, 3452 px |
| game-puzzle-40 | PASS, 1834 px | PASS, 3936 px | PASS, 3837 px | PASS, 3834 px |
| activity-missions | PASS, 1340 px | PASS, 4399 px | PASS, 3902 px | PASS, 3842 px |
| activity-missions-shield | PASS, 1340 px | PASS, 4399 px | PASS, 3902 px | PASS, 3842 px |
| activity-coloring | PASS, 1370 px | PASS, 4470 px | PASS, 3805 px | PASS, 3815 px |
| activity-coloring-shield | PASS, 1370 px | PASS, 4470 px | PASS, 3805 px | PASS, 3815 px |
| activity-coloring-studio | PASS, 2544 px | PASS, 5719 px | PASS, 4894 px | PASS, 4903 px |

## December 3 checkpoint and Book One

R15-3 reported **STANDING VERIFIED-ARMED** for Thursday, December 3, 2026 at 11:59 p.m. Central. Its read-back logged `PASS R15-3: one canonical intake and log; 8 intake fields and 4 log fields blank; 3 Q2 slots awaiting David`. It reads **Book One items not found. Physical count blank.** Submitted print interior is 39 pages, 40 digital images include the separate front cover, and the older 37-page proof was superseded. The original 40-interior go-live list is absent from the committed sources scanned. The authoritative submitted source closes the discrepancy. Public listing, orderability and KDP print acceptance remain DAVID supply gaps. [Canonical checkpoint][checkpoint]

| Canonical field | R15-3 read-back |
| --- | --- |
| Confirmation source | Blank |
| Confirmation date and time received, Central | Blank |
| Edition or format | Blank |
| Count ordered | Blank |
| Count shipped | Blank |
| Expected or actual delivery date | Blank |
| Count physically confirmed | Blank by design. DAVID confirms the count. |
| Evidence filing location and reference | Blank |
| Status or flag | Blank |
| Date and time checked, Central | Blank |
| Missing evidence or confirmed shortfall | Blank |
| Follow-up owner | Blank in the outcome log. DAVID owns the outstanding supply and physical count. |

## Activation Input Pack and ordered execution

Mode B on isolated runtime `64b8469c2f391df655ee9d42e8823285848932fd`. The exact unit summary was `tests 31, pass 31, fail 0, skipped 0`. The closing result was `LOOPBACK REHEARSAL PASS: 5 account-path variants; 3 sandbox shipping holds with separate synthetic receipts; 3 linked fixture renewals; decline/failure/duplicate covered; actual NMI calls=0`. The eligible isolated build-out has zero engineer-side implementation remainder before authentic inputs arrive. R15-1 also closed the atomic sandbox claim and interrupted browser submission defects in the pinned runtime. Read the exact before/after output in its activation evidence. Production-only remainders are in the inventory. [R15-1 activation][activation]

| Order | Close and owner |
| --- | --- |
| 0. One secure session | **PACK-GATED A/B/C**. MERCHANT SIDE supplies authorized account/compatibility, supported methods/lookup and first-Sale/renewal contracts. DAVID enters three A fields, records case approvals and arranges any required C access. ENGINEER verifies presence and actor before separately eligible execution. |
| 1. Isolated normal runtime preflight | **CODE-VERIFIED and REHEARSED**. Actual missing-input CLI gate and fixture-only positive test executed. **PACK-GATED A/B** for authorized mode with genuine account configuration, lookup and approved hosted issuance. |
| 2. Book sales | **REHEARSED, PACK-GATED A/B**. ENGINEER executes two real authorized cases and reconciles cart, approved token, provider result, order and confirmation once eligible. |
| 3. Gift Box and shirt sales | **REHEARSED** to the exact quote holds and separate synthetic receipts. **PACK-GATED A/B** for real outcomes and **DAVID** for three affected test cases' separate merchandise quote configuration. |
| 4. Club first charges | **REHEARSED, PACK-GATED A/B/C**. ENGINEER verifies the actual distinct references, next date, message and disabled access once merchant first-Sale contract and approved method are available. |
| 5. Linked renewals | **REHEARSED, PACK-GATED C** plus original first charges. MERCHANT SIDE identifies independent renewal operation and lookup plus returned field mappings. ENGINEER reconciles distinct renewals to the same subscriptions and original orders. |
| 6a. Price validation | **REHEARSED**. Authorized script still **PACK-GATED B** and requires eligible preflight. Both separate tokenless cases ran and produced the expected 400s without dispatch or record. |
| 6b. Decline and unknown | **REHEARSED, PACK-GATED A/B**. ENGINEER executes approved mechanisms and reconciles unsuccessful/uncertain provider outcomes with no order confirmed or access. |
| 6c. Duplicate | **REHEARSED, PACK-GATED A/B**. ENGINEER reconciles one provider-backed occurrence across concurrent normal checkout and identical replay. The local sandbox ledger and held browser session now prevent re-dispatch under the original ID. A fresh session after an interruption requires reconciliation before another checkout. |
| 7. Post-credential verification | **CODE-VERIFIED** for presence-only gate tool and local rehearsed evidence shape. **PACK-GATED A/B/C** for actual executed provider, storefront and ledger comparison. ENGINEER records sanitized results and terminates the secure process after execution. |

## Round closing verdict

**NOT READY FOR PRODUCTION because the site cannot take a payment.**

R15-1 executed Mode B on isolated revision 64b8469. It rehearsed the normal local caller for two book Sales and three Club first charges and linked fixture renewals, the three merchandise quote holds, and the validation, decline, ambiguity, atomic claim concurrency and interrupted-reload paths. It logged zero actual NMI calls. All provider-backed test steps remain open. MERCHANT SIDE supplies account authority and methods, DAVID supplies the secure entries and approvals, and ENGINEER runs the authorized cases and reconciliation after those inputs land. The isolated engineer build-out is complete for an eligible test; the guarded public production path and the subsequent production verification remain ENGINEER-owned.

Open launch gates carry these owners.

- **MERCHANT SIDE** · Authorized NMI sandbox Sale and recurring scope, compatible hosted test namespace, approved approval/decline/uncertain outcomes and lookup, first-Sale and linked-renewal method and evidence mappings, and separate Dustin Courageous LLC merchant account and VAR under Eagle Vision Payments.
- **DAVID** · The three sandbox field entries, per-case QA approvals and any approved renewal-operator access. Independent Gift Box retail rate and sandbox quote. Isolated shirt method and amount and white T-shirt sample approval. Multi-book priority ruling if that delivery option is required. Club signed-in desktop and phone test, then separate merge word. Q2 ASIN or Amazon URL, edition-specific KDP screenshots, 100-copy order and shipment confirmation and physically verified count. Production-only secure field entry and, last, the separate live-switch word.
- **ENGINEER** · R15-1 authenticated sandbox preflight, real provider test-mode product and safety cases, independently verified linked renewals and post-credential reconciliation. Guarded public checkout, approved production secret route, durable paid-state and ambiguity recovery, provider reconciliation, paid fulfillment, Club entitlement and renewal-event integration, and post-credential production verification. R15-4 follow-ups for the unruled multi-book priority quote and selector, standalone legacy paperback source price, standalone Gift Box and T-shirt price presentations and early pending Gift Box indicator, 390 px static marketing-home containment, and outdated published-main marketing labels awaiting a separately authorized release. R15-3 owns recording canonical Q2 receipt or the December 3 flag and count if applicable. [Gate inventory][inventory]

## Complete David list

The decided seller is Dustin Courageous LLC, DBA Dustin Courageous. The gift box contains the approved pictured contents at $69.99 plus shipping and handling. Monthly Club tiers are $9.99 child, $19.99 family and $49 ministry or homeschool. T-shirts are $19.99 kids and $25 adult. Book shipping is $7.99 standard per book and $14.99 priority for one book. The standing returns policy is locked as printed below.

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

### A. Activation Input Pack

**A NOT LANDED · B NOT LANDED · C NOT LANDED.** After MERCHANT SIDE has supplied the authorization, methods and lookup details, David completes the three actions in one short session. Record field presence and case approval by name. [R15-1 final package][pack]

1. **A · DAVID** confirms through the approved Eagle Vision Payments merchant channel that the authorized NMI sandbox account supports one-time Sales, recurring transactions, and hosted test tokens redeemable in that same account. David enters the three sandbox fields below directly into the approved masked local prompt or local secret store for isolated Netlify Dev Functions.
2. **B · DAVID** approves or amends the named case matrix below in the internal QA plan, including the two distinct book shipping selections, eligible quoted merchandise, each tier's first charge and linked renewal, and the tampered-price, decline/ambiguity and duplicate cases. Record the permitted lookup actor and mechanism. MERCHANT SIDE confirms the approved sandbox methods.
3. **C · DAVID** approves the authorized method in the QA plan and arranges secure operator access when required. MERCHANT SIDE supplies the first-Sale and response contract and the independent linked-renewal operation or observation, evidence lookup and field mappings. The first charge must save the original order and return the first-transaction and subscription references. The independent renewal must show its own tested transaction tied to the same subscription, amount, status and time.

| Sitting | Owner | Field or operational input | Destination | Landing | Gate |
| --- | --- | --- | --- | --- | --- |
| A | MERCHANT SIDE | Authorized sandbox Sale and recurring capability | Authorized NMI sandbox account's Sale and recurring features. | **NOT LANDED** | NOT READY |
| A | DAVID | `DC_NMI_SANDBOX_MERCHANT_ID` | Isolated local Netlify Dev Functions environment, read by `previewPaymentGate` through `Netlify.env.get`. | **NOT LANDED** | NOT READY |
| A | DAVID | `DC_NMI_SANDBOX_PRIVATE_API_KEY` | Same isolated local Functions environment. The server-side adapter uses it for the authorization header at `https://sandbox.nmi.com/api/v5`. | **NOT LANDED** | NOT READY |
| A | DAVID | `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | Same local Functions environment; GET `/api/store-preview` exposes the public field as `payment.tokenizationKey` for the isolated browser component. | **NOT LANDED** | NOT READY |
| A | MERCHANT SIDE | Hosted-field test namespace and sandbox redemption compatibility | Authorized test account, pinned hosted payment component and fixed sandbox REST service. This capability uses no extra environment field. | **NOT LANDED** | NOT READY |
| B | MERCHANT SIDE | Sandbox approval, decline and ambiguous/failure scenario methods | Authorized sandbox account and Store hosted component; local checkout receives the component's `paymentToken`. | **NOT LANDED** | NOT READY |
| B | MERCHANT SIDE | Authorized provider test transaction reconciliation lookup | Authorized NMI sandbox transaction lookup or report, then the isolated verification record with masked references. This uses no extra application environment field. | **NOT LANDED** | NOT READY |
| B | DAVID | `BOOK1-PB`, `BOOK1-HC` | Existing local Store book carts and hosted checkout. | **NOT LANDED** | NOT READY |
| B | DAVID | `GIFT-BOX` | Existing local Store Gift Box cart and hosted checkout. | **NOT LANDED** | NOT READY |
| B | DAVID | `SHIRT-KIDS`, `SHIRT-ADULT` | Existing local Store shirt carts and hosted checkout. | **NOT LANDED** | NOT READY |
| B | DAVID | `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges | Existing local Store tier carts and hosted checkout. | **NOT LANDED** | NOT READY |
| B | DAVID | Linked Club renewal per tier | Internal QA plan and authorized NMI sandbox renewal operation and lookup. | **NOT LANDED** | NOT READY |
| B | DAVID | Tampered client price | Normal local Store POST with a deliberately invalid client price field. | **NOT LANDED** | NOT READY |
| B | DAVID | Decline and ambiguous/failure | Existing Store checkout messages and isolated attempt ledger, reconciled to the authorized provider lookup. | **NOT LANDED** | NOT READY |
| B | DAVID | Duplicate submission | Existing local Store POST and its conditional sandbox ledger key. | **NOT LANDED** | NOT READY |
| C | MERCHANT SIDE | Card-hosted-fields first Sale and response contract | Authorized NMI sandbox `/subscriptions` endpoint and account's card-hosted-field workflow. | **NOT LANDED** | NOT READY |
| C | MERCHANT SIDE | Authorized linked-renewal operation or observation plus lookup | Authorized NMI sandbox account and subscription/transaction lookup or authenticated report. The application has no renewal-method environment field. | **NOT LANDED** | NOT READY |
| C | MERCHANT SIDE | Provider renewal record's distinct reference, subscription link, amount, status and time | Provider subscription/transaction lookup or report and sanitized test case evidence. | **NOT LANDED** | NOT READY |
| C | DAVID | Secure operator access if needed | Authorized NMI test account or lookup interface specified by the method. | **NOT LANDED** | NOT READY |
| C | ENGINEER | Original order and subscription linkage | Isolated local order ledger and permitted provider lookup, with references redacted in the evidence. | **PENDING FIRST AUTHORIZED CHARGE** | NOT READY |

**Production only.** MERCHANT SIDE establishes the Dustin Courageous LLC merchant account and VAR under Eagle Vision Payments. ENGINEER prepares the guarded production runtime and approved Functions secret destination. DAVID enters `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY`, and `DC_NMI_PUBLIC_TOKENIZATION_KEY` there after account, runtime and secure-route readiness. These are NOT LANDED. David's separate authorization for `DC_NMI_LIVE` is last. [R15-1 pack][pack]

### B. Gift Box shipping and merchandise

- **DAVID** · Rule the independent Gift Box shipping and handling amount for `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` and approve the independent isolated sandbox quote. The production amount stays unset pending that ruling.
- **DAVID** · Supply a multi-book priority delivery ruling if that option is required. The currently approved priority price covers one book. ENGINEER owns the checkout quote and label gate.
- **DAVID** · Approve the independent shirt test quote in isolated Functions at `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS`, and approve the white T-shirt sample.

### C. Club acceptance and merge

1. **DAVID** · Run the approved adult-account walkthrough on desktop and phone at draft PR #2's current head `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2`. Use the package's exact-head check and documented fallback. Record route, SHA, browser and result per surface. [Test package][club-package]
2. **DAVID** · Give the separate merge word after the walkthrough passes and the signed-in test stands complete. The merge is HELD. [PR #2][pr2]

### D. Q2 supply when available

- **DAVID** · Supply Book One's ASIN or Amazon listing URL.
- **DAVID** · Supply edition-specific KDP Bookshelf screenshots.
- **DAVID** · Supply the 100-copy order and shipment confirmation and the physically confirmed receipt count. ENGINEER records the evidence in the canonical checkpoint. Unconfirmed count holds stock statements and dependent fulfillment promises. Checkout activation has independent gates. [Checkpoint][checkpoint]

The recovered Round 14 inventory and David list were reconciled item by item. Separate Gift Box and shirt sandbox quotes, the white sample, production secure credential entry, physical receipt count, and the live-switch word all carry forward. No David-facing item was dropped. [R14 inventory][r14inventory] · [R14 David list][r14david] · [Foundation][foundation]

### E. Live-switch word

**DAVID · LAST.** Give explicit authorization for `DC_NMI_LIVE` after test-mode proof, production account and VAR, secure production credential entry and engineering verification stand complete. [Activation Input Pack][pack] · [Launch-gate inventory][inventory]

[production]: https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe
[pr2]: https://github.com/eaglevisiondigital/dustincourageous/pull/2
[pr3]: https://github.com/eaglevisiondigital/dustincourageous/pull/3
[r14inventory]: https://github.com/eaglevisiondigital/dustincourageous/blob/34f65eaa97c3e7f57784ce55fb983d04447175ed/docs/launch/2026-11-30-round14-launch-gate-inventory.md
[r14david]: https://github.com/eaglevisiondigital/dustincourageous/blob/9aceddb293eb063c7f739d532a2294f35ac4363c/docs/audits/round14-r14-6/README.md#complete-david-list
[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/2c768c976fad0f719779d1be856ed2fc7a836ec0/docs/launch/2026-11-30-round15-foundation.md
[checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/5e5b97b9be7e69abe10f1c9f922bed505a4d9ad0/docs/launch/2026-11-29-round7-book-one-checkpoint.md#round-15-checkpoint-verification
[pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/cc1c64125e08b711938d12836374d484c32f1eb9/docs/launch/2026-11-30-round15-activation-input-pack.md
[activation]: https://github.com/eaglevisiondigital/dustincourageous/blob/cc1c64125e08b711938d12836374d484c32f1eb9/docs/launch/2026-11-30-round15-nmi-activation.md
[lines]: https://github.com/eaglevisiondigital/dustincourageous/blob/f330a112c68e38b810b7ae26203acc7a464776ad/docs/audits/round15-r15-2/README.md
[scroll]: https://github.com/eaglevisiondigital/dustincourageous/blob/f330a112c68e38b810b7ae26203acc7a464776ad/docs/audits/round15-r15-2/scroll-results.md
[club-package]: https://github.com/eaglevisiondigital/dustincourageous/blob/ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2/docs/audits/round6-r6-2/DAVID_TEST.md
[complete]: https://github.com/eaglevisiondigital/dustincourageous/blob/bc0ae01bad3f7b59d27bfc4bac7669c1b62b7080/docs/audits/round15-r15-4/README.md
[checks]: ./README.md
[inventory]: ../../launch/2026-11-30-round15-launch-gate-inventory.md
