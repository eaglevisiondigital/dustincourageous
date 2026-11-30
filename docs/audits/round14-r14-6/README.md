Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `r14-6`.

# Round 14 final verification

## GitHub and Netlify read-back

At consolidation, `git ls-remote origin refs/heads/main refs/pull/2/head refs/pull/3/head refs/heads/build/adventure-club-app 'refs/heads/r14-*'` returned the refs in [GitHub read-back](remote-heads.log). GitHub's PR metadata returned `state=open, draft=true, merged=false` on both drafts. The R14-6 evidence commit was pushed, then GitHub returned its exact head in the final engineering report. A committed file cannot include the hash of its own commit. [PR #2][club-pr] · [PR #3][store-pr]

Main and `build/adventure-club-app` match R14-1's opening read-back. R14-1 established PR #2 at `0ac7028`, the package-only successor to `4a99cb6` that predated this round. R14-2 advanced draft PR #2 to `c06b8f6` with the four shared hero template stylesheets. PR #3 opened at R14-1's `02c1418` and advanced to `3b3504d` with the three marketing copy changes visible in the draft. The checkout, lockfile and Netlify config comparison returned `exit=0` with no differences. These are verified R14-2 draft-head transitions. [Foundation][foundation] · [Draft transitions](draft-transitions.log) · [R14-2][lines]

The Netlify project read-back identified production deploy `6aa23a457443fc00089deafe` as current. The deploy details returned `state=ready`, `context=production`, `branch=main`, `commit_ref=57b37be469569b909095172de0cd5bc392a755b8`, `available_functions=[]`, and `required_functions=[]`. The marketing site is still serving from main. The site cannot take a payment. [Production deploy][production] · [Provider read-back](provider-readback.json)

GitHub Actions completed successfully at the exact candidate heads. PR #2's run was `46424066491` and PR #3's run was `46423154251`. Netlify returned Store preview `6b0d7210860a99f5f226e063`, `state=ready`, `context=deploy-preview`, `entry_path=/store-preview/` and the `store-preview` function at `3b3504d`. This establishes deploy metadata. The hosted aliases returned proxy 403 from this workspace, and R14-2 and R14-6 verified the exact code locally. [Club CI](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46424066491) · [Store CI](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46423154251) · [Store preview metadata](https://app.netlify.com/projects/dustincourageous/deploys/6b0d7210860a99f5f226e063) · [R14-2][lines]

## Rulings ancestry at the final draft heads

Each `git merge-base --is-ancestor` invocation returned exit 1, as recorded in [Static checks](static-checks.log). The two Round 3 objects are evidence commits. The active code carries the rulings through the commits below.

| Draft | Round 3 returns evidence `37aa25f` | Round 3 navy games evidence `4e6c73a` | Active implementation |
| --- | --- | --- | --- |
| PR #2 `c06b8f6` | Exit 1 | Exit 1 | `f1e6bea` and `9389ba6` supply the locked returns language and Club placements. `c7d712c` and `d58e6e8` supply the shared navy game styling. |
| PR #3 `3b3504d` | Exit 1 | Exit 1 | `9aa30f4` and `02c1418` supply the Store and legacy mirror returns wording. The Store build contains no Club game components. |

## Per-item verification

The independent Chromium verification used the exact-PR local Store build with the real preview handler and an in-memory order store, and the exact-PR Club code with a synthetic guardian and household. Both fixtures routed locally. The Club spot covered desktop and 390 px. The R14-2 full run supplies broader route and viewport results.

The initial locked installs hit the runner's default npm cache write failure. npm reported `Log files were not written due to an error writing to the directory: /home/agent/.npm/_logs`. With `npm ci --ignore-scripts --cache /workspace/work/r14-2-npm`, the Store returned `added 48 packages in 1s` and Club returned `added 37 packages in 1s`. Store ran `npm test`, `node scripts/build-store-preview.cjs` and the local Chromium spot through the normal browser review and preview handler. Club ran Vite on loopback and the Chromium guardian fixture through the real application components. [Store tests](store-tests.log) · [Store browser](store-spot.log) · [Club browser](club-spot.log)

| Check | Result and evidence |
| --- | --- |
| Seller | **PASS.** The Store merchant object gave `Dustin Courageous LLC, DBA Dustin Courageous`. Its policy and checkout footers name the same seller. Club Family Settings displayed `Paid enrollment is not open yet. Offered by Dustin Courageous LLC, DBA Dustin Courageous.` [Store spot](store-spot.log) · [Club spot](club-spot.log) · [Static checks](static-checks.log) |
| Three Club tiers | **PASS.** Store and Family Settings displayed Child `$9.99 / month`, Family `$19.99 / month`, and ministry or homeschool `$49.00 / month`. The shared tier catalog has the same SHA-256 on both drafts. [Store spot](store-spot.log) · [Club spot](club-spot.log) · [R14-2][lines] |
| Gift Box | **PASS** for the ruled price and visible rate hold. Chromium displayed `$69.99` and `Shipping and handling Pending`. The catalog returned `giftBoxPerBoxCents:null`. The separate `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` rate is a DAVID-owned gate. [Store spot](store-spot.log) · [Checkpoint][checkpoint] |
| T-shirts | **PASS.** Chromium displayed `SHIRT-KIDS $19.99` and `SHIRT-ADULT $25.00`. The separate sandbox shirt quote and white sample approval remain with DAVID. [Store spot](store-spot.log) · [Inventory][inventory] |
| Book shipping | **PASS.** The catalog returned `bookStandardPerBookCents:799` and `bookPriorityPerBookCents:1499`. R14-3 executed a one-book standard quote of 799 cents, two-book standard of 1598 cents, and a one-book priority quote of 1499 cents. [Store spot](store-spot.log) · [Checkpoint][checkpoint] |
| Locked returns policy | **PASS.** Each quoted insertion follows below, including the PR #3 legacy mirror. [R14-2 enumeration][lines] |
| TLC 2 navy games | **PASS.** At 390 and 1440 px both computed `linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57))`, border `rgb(52, 119, 187)` and text `rgb(244, 248, 255)`. [Club spot](club-spot.log) · [Scramble desktop](screenshots/scripture-scramble-1440.jpg) · [Scramble phone](screenshots/scripture-scramble-390.jpg) · [Puzzle desktop](screenshots/picture-puzzle-1440.jpg) · [Puzzle phone](screenshots/picture-puzzle-390.jpg) |
| TLC 3 hero sign | **PASS.** R14-2 closed the shared crop at `c06b8f6`. The separate desktop and 390 px primary hero screenshots show the full “NO FEAR HERE!” lettering on both Family Overview and Adventure Home. R14-2 verified the Sally, QA Comet and QA Nova hero, Bible Basecamp, My Books, Trophy Room, Family Overview and the separate approved Activities sign reading “ADVENTURE AWAITS!” at desktop and phone sizes. [R14-2 banner evidence][lines] · [Family desktop](screenshots/family-primary-hero-1440.jpg) · [Family phone](screenshots/family-primary-hero-390.jpg) · [Kid desktop](screenshots/kid-primary-hero-1440.jpg) · [Kid phone](screenshots/kid-primary-hero-390.jpg) |
| TLC 4 full-scroll | **PASS.** R14-2 reached the full document bottom with zero document overflow, uncaught browser errors or console errors across 42 surfaces at each of 1440, 320, 390 and 430 px. The per-surface results follow. The fixture exercised the published Book One companion. Its gated reader was unavailable, and David’s signed-in test remains the account-specific acceptance gate. [R14-2 full-scroll record][lines] |
| Mobile shell | **PASS.** R14-2 returned zero document overflow at 320, 390 and 430 px. The independent 390 px spot returned `390/390/390` for client width, scroll width, and viewport on Family Overview, Adventure Home, Activities Center and both games. [Club spot](club-spot.log) · [R14-2][lines] |
| Club authenticated placements | **PASS** on the exact-head fixture. The populated cart, canceled checkout return and Orders & fulfillment displayed the policy verbatim at 390 and 1440 px. [Club spot](club-spot.log) · [R14-2][lines] |
| Club test package | **PASS. DAVID-TEST-READY** at `c06b8f6`. The package SHA-256 is `ca45430595337d301280be0d871410b6fe1eb5a52cdbf14d18d3a6160fb44e7b`. The hosted preview alias returned proxy HTTP 403 and the exact local checkout returned HTTP 200. The engineer walkthrough passed on the exact local route. R14-2 also returned 348 app assertions, 14 isolated SQL suites and 94 isolated Auth/PostgREST assertions passing. DAVID's signed-in desktop and phone walkthrough and separate merge word remain. [Package on the final PR #2 head][david-test] · [R14-2][lines] |
| Test-mode activation proof | **FAIL.** Mode B rehearsal executed. The approved NMI account proof and post-credential reconciliation remain open. The activation closure below carries the execution result per stage. [R14-5][activation] · [Inventory][inventory] |
| Activation Input Pack | **PASS** for the committed one-pass package. **FAIL** for readiness to execute provider proof. Sittings A, B and C are **NOT LANDED**. [Foundation][foundation] · [Final pack][pack] · [R14-5][activation] |
| December 3 checkpoint | **PASS. STANDING VERIFIED-ARMED** for Thursday, December 3, 2026 at 11:59 p.m. Central. The itemized intake and log read-back is below. [Checkpoint][checkpoint] |
| Book One inventory and KDP/Amazon | **FAIL** for a physical stock or verified public listing claim. R14-3 states “Book One items not found. Physical count blank.” Its recovered submitted print master is 39 pages. KDP acceptance, a current public listing, the ASIN/Amazon URL, and order/shipment and physical receipt remain unverified. DAVID owns those supply items. The checkpoint flags stock and dependent fulfillment claims independently of payment activation. [Checkpoint][checkpoint] |
| Payment copy and controls | **PASS.** Store displayed `Live payment step is gated` and a disabled `Pay` button. Its in-memory save yielded `HTTP 201 | payment_gated | Pay disabled | chargeCents=0`. Club showed disabled `Checkout coming soon` and paid enrollment closed. The production marketing copy says direct orders are forthcoming. The source and rendered buyer surfaces checked present payment as unavailable. [Store spot](store-spot.log) · [Club spot](club-spot.log) · [Static checks](static-checks.log) |
| Draft and production hold | **PASS.** Both PRs remained open, draft and unmerged. Netlify currently serves main with zero available functions. [Provider read-back](provider-readback.json) · [R14-2][lines] · [Production][production] |

Store `npm test` at the final PR #3 commit returned `tests 28, pass 28, fail 0`. The Chromium log captures the separate scoped browser assertions. [Store test output](store-tests.log)

### Locked returns policy at each insertion

| Draft | Insertion point | Verdict | Text as read back |
| --- | --- | --- | --- |
| Club | Root `shipping-returns.html:7` → `#direct-order-returns-policy` | **PASS, verbatim** | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Club | Marketing legacy mirror `dustin-courageous-netlify/shipping-returns.html:6` → `#direct-order-returns-policy` | **PASS, verbatim** | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Club | `shared/returns-policy.json:1` | **PASS, verbatim** | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Club | Canceled checkout return, `club-app/src/components/FamilyStore.tsx:430` | **PASS, verbatim** | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Club | Populated cart, `club-app/src/components/FamilyStore.tsx:645` | **PASS, verbatim** | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Club | Orders & fulfillment, `club-app/src/components/OrderHistoryCard.tsx:81` | **PASS, verbatim** | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Store | Root `shipping-returns.html:7` → `#direct-order-returns-policy` | **PASS, verbatim** | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Store | **Legacy mirror** `dustin-courageous-netlify/shipping-returns.html:6` → `#direct-order-returns-policy` | **PASS, verbatim** | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Store | `scripts/store-functions/store-preview/returns-policy.cjs:1` | **PASS, verbatim** | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Store | Built policy page `#returns-policy`, `scripts/store-preview/policy.html:24` and `scripts/build-store-preview.cjs:24–26` | **PASS, verbatim** | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Store | Catalog API `policy.returns`, `scripts/store-functions/store-preview/store.mjs:57` | **PASS, verbatim** | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Store | Checkout review `#checkout-policy`, `scripts/store-preview/store.mjs:182–187` | **PASS, verbatim** | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Store | Gated confirmation `#receipt-policy`, `scripts/store-preview/store.mjs:273` | **PASS, verbatim** | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Store | Saved synthetic order `returnsPolicy`, `scripts/store-functions/store-preview/store.mjs:122` | **PASS, verbatim** | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |

The prior wording beginning “Shipping and return details will be published” was absent from the scoped current draft sources. The PR #3 legacy mirror landed on `02c141852c5d71665feffe0e977dd1546efb9b42`. R14-6 found the locked copy present at every enumerated point and made no returns-text change. [R14-2 enumeration][lines] · [Store spot](store-spot.log) · [Club spot](club-spot.log) · [Static checks](static-checks.log)

### TLC 4 per-surface full-scroll results

R14-2 scrolled each measured surface from the top to its full document limit and checked width at the measured stops. The measurements below are the captured bottom scroll offsets. The exact data also records each viewport width, document width, stop count, and browser error result. [R14-2 geometry](https://github.com/eaglevisiondigital/dustincourageous/blob/80be83846eaf974cae7960f21859523924a42bf0/docs/audits/round14-r14-2/club-browser.log)

| Surface | 1440 px | 320 px | 390 px | 430 px |
| --- | --- | --- | --- | --- |
| Family overview | PASS, 2860 px | PASS, 6295 px | PASS, 5751 px | PASS, 5447 px |
| Family progress grid | PASS, 2860 px | PASS, 6295 px | PASS, 5751 px | PASS, 5447 px |
| Child detail progress | PASS, 2860 px | PASS, 6295 px | PASS, 5751 px | PASS, 5447 px |
| Child detail rewards | PASS, 2860 px | PASS, 6295 px | PASS, 5751 px | PASS, 5447 px |
| Child detail notifications | PASS, 2860 px | PASS, 6295 px | PASS, 5751 px | PASS, 5447 px |
| Child detail reading | PASS, 2860 px | PASS, 6295 px | PASS, 5751 px | PASS, 5447 px |
| Membership access | PASS, 2737 px | PASS, 4946 px | PASS, 4300 px | PASS, 4108 px |
| Membership privacy | PASS, 2737 px | PASS, 4946 px | PASS, 4300 px | PASS, 4108 px |
| Membership referral support | PASS, 2737 px | PASS, 4946 px | PASS, 4300 px | PASS, 4108 px |
| Membership settings | PASS, 2737 px | PASS, 4946 px | PASS, 4300 px | PASS, 4108 px |
| Membership order history | PASS, 2737 px | PASS, 4946 px | PASS, 4300 px | PASS, 4108 px |
| Membership plan | PASS, 2737 px | PASS, 4946 px | PASS, 4300 px | PASS, 4108 px |
| Settings notifications | PASS, 2322 px | PASS, 4345 px | PASS, 3844 px | PASS, 3692 px |
| Settings household | PASS, 2561 px | PASS, 4704 px | PASS, 4195 px | PASS, 4029 px |
| Settings pin | PASS, 1995 px | PASS, 3696 px | PASS, 3275 px | PASS, 3135 px |
| Family activities | PASS, 867 px | PASS, 2171 px | PASS, 1724 px | PASS, 1655 px |
| Family faith | PASS, 867 px | PASS, 2171 px | PASS, 1724 px | PASS, 1655 px |
| Family groups | PASS, 4 px | PASS, 185 px | PASS, 107 px | PASS, 107 px |
| Family events | PASS, 4 px | PASS, 88 px | PASS, 37 px | PASS, 37 px |
| Family store | PASS, 86 px | PASS, 872 px | PASS, 780 px | PASS, 805 px |
| Family store catalog | PASS, 86 px | PASS, 872 px | PASS, 780 px | PASS, 805 px |
| Family store cart | PASS, 86 px | PASS, 872 px | PASS, 780 px | PASS, 805 px |
| Kid home | PASS, 819 px | PASS, 2384 px | PASS, 2270 px | PASS, 2147 px |
| Kid personal comet | PASS, 819 px | PASS, 2424 px | PASS, 2270 px | PASS, 2147 px |
| Kid personal nova | PASS, 819 px | PASS, 2384 px | PASS, 2270 px | PASS, 2147 px |
| Kid bible | PASS, 58 px | PASS, 963 px | PASS, 812 px | PASS, 732 px |
| Bible memory | PASS, 0 px | PASS, 673 px | PASS, 526 px | PASS, 526 px |
| Bible devotionals | PASS, 0 px | PASS, 340 px | PASS, 335 px | PASS, 335 px |
| Bible identity | PASS, 0 px | PASS, 340 px | PASS, 335 px | PASS, 335 px |
| Bible prayer | PASS, 0 px | PASS, 340 px | PASS, 335 px | PASS, 335 px |
| Kid books | PASS, 799 px | PASS, 2841 px | PASS, 2550 px | PASS, 2351 px |
| Kid book steps | PASS, 799 px | PASS, 2841 px | PASS, 2550 px | PASS, 2351 px |
| Kid trophies | PASS, 773 px | PASS, 2005 px | PASS, 1868 px | PASS, 1739 px |
| Kid activities | PASS, 1226 px | PASS, 3823 px | PASS, 3489 px | PASS, 3410 px |
| Game scramble | PASS, 1226 px | PASS, 3823 px | PASS, 3521 px | PASS, 3460 px |
| Game puzzle | PASS, 1532 px | PASS, 3534 px | PASS, 3455 px | PASS, 3452 px |
| Game puzzle 40 | PASS, 1834 px | PASS, 3936 px | PASS, 3837 px | PASS, 3834 px |
| Activity missions | PASS, 1340 px | PASS, 4399 px | PASS, 3902 px | PASS, 3842 px |
| Activity missions shield | PASS, 1340 px | PASS, 4399 px | PASS, 3902 px | PASS, 3842 px |
| Activity coloring | PASS, 1370 px | PASS, 4470 px | PASS, 3805 px | PASS, 3815 px |
| Activity coloring shield | PASS, 1370 px | PASS, 4470 px | PASS, 3805 px | PASS, 3815 px |
| Activity coloring studio | PASS, 2544 px | PASS, 5719 px | PASS, 4894 px | PASS, 4903 px |

### December 3 checkpoint read-back

| Canonical field | State |
| --- | --- |
| Confirmation source | Blank |
| Confirmation date and time received, Central | Blank |
| Edition or format | Blank |
| Count ordered | Blank |
| Count shipped | Blank |
| Expected or actual delivery date | Blank |
| Count physically confirmed | Blank by design |
| Evidence filing location and reference | Blank |
| Status or flag | Blank pending the check |
| Date and time checked, Central | Blank pending the check |
| Missing evidence or confirmed shortfall | Blank pending the check |
| Follow-up owner | Blank in the log pending the check. DAVID owns supply and physical count confirmation. |

R14-3 recovered an older “37 raster pages” proof and the later “39-page KDP interior submitted for final publication” with a “Source PDF: 39 pages.” Its source scan returned no populated Book One ASIN or Amazon URL, and the Store's Book One link slot remained empty. The R14-3 opening snapshot found August 31 on main's homepage and legacy Books page, and September 30 on the main Books page. R14-2 aligned the final Store candidate with the September 30 / October 30 Book One and Book Two schedule. The production marketing files still carry the discrepancy. Those marketing dates establish neither KDP acceptance nor orderability. [Checkpoint][checkpoint] · [Store release-date evidence][lines]

ENGINEER enters supplied evidence in this canonical record. At the deadline ENGINEER records `Book One inventory unconfirmed` when evidence or receipt is absent, or `Book One inventory shortfall` when physical confirmation is below 100. A confirmed receipt determines stock and dependent fulfillment claims. Merchant account and VAR delay past Wednesday, December 2 carries the live switch forward while gated verification, Club acceptance support, and Q2 intake continue. [Checkpoint][checkpoint]

### Activation closure by ordered step

| Order | R14-5 closing state and next action |
| --- | --- |
| 0. One secure David entry session | **PACK-GATED A/B/C.** MERCHANT SIDE supplies authorized sandbox scope, compatible hosted namespace, case mechanisms and lookup, and linked-first-Sale/renewal method. DAVID enters the three A fields himself in the approved masked local Dev Functions route, approves B case names in the QA plan and arranges any C access the approved method requires. ENGINEER checks presence by field plus account and permission matches, then runs independently authorized cases if the pack partially lands. An unconfirmed first Sale contract holds first charges. An unconfirmed renewal method holds renewals. |
| 1. Isolated default caller preflight | **CODE-VERIFIED and REHEARSED.** Authorized preflight is **PACK-GATED A/B**. Build the matching runtime, start isolated Netlify Dev offline, enable the local engineer switch, verify exact revision, loopback and local ledger, and quote the HTTP 200 public-only sandbox gate. Run the approved hosted token preflight after A compatibility confirmation and before submitting case data. |
| 2. Book One Sales | **REHEARSED, PACK-GATED A/B.** Run both account-backed Sales through the default caller and match order, provider reference, amount, shipping, status and visible receipt. |
| 3. Gift Box and shirt Sales | **REHEARSED** to the exact three sandbox quote holds and separate synthetic receipts. Account-backed results are **PACK-GATED A/B** with separate DAVID merchandise quotes. Read approved quotes by field, run each eligible normal account Sale, reconcile the provider result and record any still-missing quote per SKU. |
| 4. Club first charges | **REHEARSED, PACK-GATED A/B/C.** Submit all three normal Club checkouts, reconcile the distinct first transaction and subscription, amount, next billed date and confirmation. |
| 5. Linked renewal | **REHEARSED, PACK-GATED C** and dependent on the established first charge. Use the authorized renewal operation or observation, retrieve the distinct provider renewal and reconcile original order, first transaction, subscription, renewal amount, status and time per tier. |
| 6a. Client-price validation | **REHEARSED.** The authorized run remains **PACK-GATED B** and depends on the configured isolated caller in step 1. Send the two separate cardless checks and quote the distinct HTTP 400 messages, zero dispatch and zero ledger additions. |
| 6b. Decline and ambiguous payment | **REHEARSED, PACK-GATED A/B.** Execute approved mechanisms and reconcile the recorded buyer response, no confirmed order, no access and authoritative provider result. Preserve the held checkout reference when uncertain. |
| 6c. Duplicate submission | **REHEARSED, PACK-GATED A/B.** Repeat a concurrent normal routed attempt and identical replay, then reconcile one provider dispatch, transaction, order and subscription. |
| 7. Post-credential verification | **PACK-GATED A/B/C.** ENGINEER reconciles runtime, provider and ledger results, sanitizes the evidence and terminates isolated secret injection. Closure depends on exact executed provider evidence and separate approved merchandise quotes. |

## NOT READY FOR PRODUCTION

The site cannot take a payment. The authorized NMI test-mode proof remains open. R14-5's loopback rehearsal exercised the gated default caller and account adapter on its isolated candidate with zero NMI calls. It produced fixture confirmations for books and the three initial Club charges, three linked fixture renewals, and the safety assertions. Gift Box and shirts reached the intentional quote holds and received separate synthetic receipts. MERCHANT SIDE owns the authorized test-account, lookup and independent renewal methods, and the production account and VAR. DAVID owns secure entry, scenario and shipping approvals, signed-in Club acceptance, the separate merge word and live-switch word. ENGINEER owns the authorized provider execution and verification, and the guarded production caller, ledger, reconciliation, fulfillment, entitlement and verified renewal-event safeguards. [Execution][activation] · [Launch inventory][inventory]

### Unmet gates and owners

The committed inventory contains 69 gates, 22 READY and 47 NOT READY. Each unresolved gate below carries its inventory owner. [Inventory][inventory]

| Gate | Owner |
| --- | --- |
| A · Sandbox Sale and recurring authority | MERCHANT SIDE |
| A · `DC_NMI_SANDBOX_MERCHANT_ID` | DAVID |
| A · `DC_NMI_SANDBOX_PRIVATE_API_KEY` | DAVID |
| A · `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | DAVID |
| A · Hosted-field token namespace and redemption | MERCHANT SIDE |
| B · Authorized approval, decline and ambiguous outcomes | MERCHANT SIDE |
| B · Authorized reconciliation lookup | MERCHANT SIDE |
| B · `BOOK1-PB` and `BOOK1-HC` approvals | DAVID |
| B · `GIFT-BOX` approval | DAVID |
| B · `SHIRT-KIDS` and `SHIRT-ADULT` approvals | DAVID |
| B · `CLUB-CHILD`, `CLUB-FAMILY` and `CLUB-MINISTRY` approvals | DAVID |
| B · Linked renewal scenarios | DAVID |
| B · Client price validation | DAVID |
| B · Decline and ambiguous outcomes | DAVID |
| B · Duplicate submission | DAVID |
| C · Hosted first Sale and response contract | MERCHANT SIDE |
| C · Independent linked renewal operation and lookup | MERCHANT SIDE |
| C · Renewal field mappings | MERCHANT SIDE |
| C · Secure operator access when required | DAVID |
| C · Original order/subscription linkage | ENGINEER |
| 0 · David's secure entry | DAVID |
| 1 · Authorized sandbox preflight | ENGINEER |
| 2 · Paperback and hardcover | ENGINEER |
| 3a · Gift Box | ENGINEER |
| 3b · Kids and adult shirts | ENGINEER |
| 4 · Three Club first charges | ENGINEER |
| 5 · Linked renewal against each same order and subscription | ENGINEER |
| 6a · Client-supplied prices rejected | ENGINEER |
| 6b · Decline and ambiguous outcome guards | ENGINEER |
| 6c · Duplicate submission guard | ENGINEER |
| 7 · Post-credential sandbox verification | ENGINEER |
| Club signed-in acceptance test | DAVID |
| Club merge word · HELD | DAVID |
| 100 Book One copies physically on hand | DAVID |
| Q2 · Book One ASIN or Amazon URL | DAVID |
| Q2 · KDP Bookshelf screenshots | DAVID |
| Q2 · 100-copy order and shipment confirmation | DAVID |
| Gift Box shipping and handling amount | DAVID |
| Gift Box isolated test quote | DAVID |
| T-shirt sandbox shipping method and quote | DAVID |
| White T-shirt sample approval | DAVID |
| 1 · Dustin Courageous LLC merchant account and VAR | MERCHANT SIDE |
| 2 · Guarded production runtime and secret destination | ENGINEER |
| 3 · Production secure credential entry | DAVID |
| 4 · Provider test-mode proof | ENGINEER |
| 5 · Engineer post-credential production verification | ENGINEER |
| 6 · Live-switch word · LAST | DAVID |

## Complete David list

Already decided. Seller Dustin Courageous LLC, DBA Dustin Courageous. The gift box contains the approved pictured contents at $69.99 plus shipping and handling. Club monthly tiers are $9.99 child, $19.99 family, and $49 ministry or homeschool. T-shirts are $19.99 kids and $25 adult. Book shipping is $7.99 standard per book and $14.99 priority for one book. The locked returns decision is below.

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

### A. Activation Input Pack

The authorized merchant channel supplies the account authority, contracts and methods first. David completes A, B, and C in one session through the approved secure local Functions route and internal QA plan. The table names destinations and field status. [Final pack][pack] · [Execution supplements][activation]

| Sitting | Owner | Exact field or operational input | Destination | Landing |
| --- | --- | --- | --- | --- |
| A | MERCHANT SIDE | Authorized sandbox Sale and recurring capability | Authorized NMI sandbox account's Sale and recurring features. | **NOT LANDED** |
| A | DAVID | `DC_NMI_SANDBOX_MERCHANT_ID` | Isolated local Netlify Dev Functions environment, read by `previewPaymentGate` through `Netlify.env.get`. | **NOT LANDED** |
| A | DAVID | `DC_NMI_SANDBOX_PRIVATE_API_KEY` | Same isolated local Functions environment. The server-side adapter uses it for the authorization header at `https://sandbox.nmi.com/api/v5`. | **NOT LANDED** |
| A | DAVID | `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | Same local Functions environment; GET `/api/store-preview` exposes the public field as `payment.tokenizationKey` for the isolated browser component. | **NOT LANDED** |
| A | MERCHANT SIDE | Hosted-field test namespace and sandbox redemption compatibility | Authorized test account, pinned hosted payment component and fixed sandbox REST service. This capability uses no extra environment field. | **NOT LANDED** |
| B | MERCHANT SIDE | Sandbox approval, decline and ambiguous/failure scenario methods | Authorized sandbox account and Store hosted component; local checkout receives the component's `paymentToken`. | **NOT LANDED** |
| B | MERCHANT SIDE | Authorized provider test transaction reconciliation lookup | Authorized NMI sandbox transaction lookup or report, then the isolated verification record with masked references. This uses no extra application environment field. | **NOT LANDED** |
| B | DAVID | `BOOK1-PB`, `BOOK1-HC` | Existing local Store book carts and hosted checkout. | **NOT LANDED** |
| B | DAVID | `GIFT-BOX` | Existing local Store Gift Box cart and hosted checkout. | **NOT LANDED** |
| B | DAVID | `SHIRT-KIDS`, `SHIRT-ADULT` | Existing local Store shirt carts and hosted checkout. | **NOT LANDED** |
| B | DAVID | `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges | Existing local Store tier carts and hosted checkout. | **NOT LANDED** |
| B | DAVID | Linked Club renewal per tier | Internal QA plan and authorized NMI sandbox renewal operation and lookup. | **NOT LANDED** |
| B | DAVID | Tampered client price | Normal local Store POST with a deliberately invalid client price field. | **NOT LANDED** |
| B | DAVID | Decline and ambiguous/failure | Existing Store checkout messages and isolated attempt ledger, reconciled to the authorized provider lookup. | **NOT LANDED** |
| B | DAVID | Duplicate submission | Existing local Store POST and its conditional sandbox ledger key. | **NOT LANDED** |
| C | MERCHANT SIDE | Card-hosted-fields first Sale and response contract | Authorized NMI sandbox `/subscriptions` endpoint and account's card-hosted-field workflow. | **NOT LANDED** |
| C | MERCHANT SIDE | Authorized linked-renewal operation or observation plus lookup | Authorized NMI sandbox account and subscription/transaction lookup or authenticated report. The application has no renewal-method environment field. | **NOT LANDED** |
| C | MERCHANT SIDE | Provider renewal record's distinct reference, subscription link, amount, status and time | Provider subscription/transaction lookup or report and sanitized test case evidence. | **NOT LANDED** |
| C | DAVID | Secure operator access if needed | Authorized NMI test account or lookup interface specified by the method. | **NOT LANDED** |
| C | ENGINEER | Original order and subscription linkage | Isolated local order ledger and permitted provider lookup, with references redacted in the evidence. | **PENDING FIRST AUTHORIZED CHARGE** |

The production-only setup remains open. **MERCHANT SIDE** establishes the Dustin Courageous LLC account and VAR under Eagle Vision Payments. **ENGINEER** prepares the guarded production route and approved Functions secret destination. **DAVID** securely enters the production-only `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY`, and `DC_NMI_PUBLIC_TOKENIZATION_KEY` there after that setup and runtime are ready. [Final pack][pack] · [Inventory][inventory]

### B. Gift Box shipping and merchandise

- **DAVID** · Rule the independent Gift Box shipping and handling amount for `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` and approve its separate isolated sandbox quote. The rate stays unset pending the ruling. [Checkpoint][checkpoint] · [Inventory][inventory]
- **DAVID** · Approve the independent shirt test quote in isolated Functions, `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS`, and approve the white T-shirt sample. [Inventory][inventory] · [Prior David list][prior-david]

### C. Club acceptance and merge

1. **DAVID** · Run the signed-in desktop and phone walkthrough on draft PR #2 at `c06b8f68c7f23d030444ff4aa373dc83b08f8aef` using the approved QA account. Check the exact candidate SHA first, use the package's exact-checkout fallback if the hosted preview cannot be verified, and record the URL, SHA, browser and result per surface. [Candidate package][david-test] · [R14-2][lines]
2. **DAVID** · Give the separate Club merge word once the walkthrough passes and David's signed-in test pass stands complete. The merge is HELD. [PR #2][club-pr] · [Inventory][inventory]

### D. Q2 supply when available

- **DAVID** · Supply Book One's ASIN or Amazon listing URL. [Checkpoint][checkpoint]
- **DAVID** · Supply edition-specific KDP Bookshelf screenshots. [Checkpoint][checkpoint]
- **DAVID** · Supply the 100-copy order and shipment confirmation and the physically confirmed receipt count. ENGINEER records the evidence in the canonical checkpoint. An unconfirmed count holds stock statements and dependent fulfillment promises. Q2 blocks no payment activation step. [Checkpoint][checkpoint]

The recovered Round 13 list was checked line by line. Its separate Gift Box sandbox quote, shirt shipping fields, white sample approval, production credential entry and physical receipt count all carry forward. No David-facing item was dropped. [Recovered David list][prior-david] · [Foundation][foundation]

### E. Live-switch word

**DAVID · LAST.** Give explicit authorization for `DC_NMI_LIVE` after provider-backed test-mode proof, the production account and VAR, secure credential entry, and engineering verification are complete. [Final pack][pack] · [Inventory][inventory]

[club-pr]: https://github.com/eaglevisiondigital/dustincourageous/pull/2
[store-pr]: https://github.com/eaglevisiondigital/dustincourageous/pull/3
[production]: https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe
[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/e534465c15d7e221ae0a143bcee0736eb2689f2b/docs/launch/2026-11-30-round14-foundation.md
[pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/e534465c15d7e221ae0a143bcee0736eb2689f2b/docs/launch/2026-11-30-round14-activation-input-pack.md
[lines]: https://github.com/eaglevisiondigital/dustincourageous/blob/80be83846eaf974cae7960f21859523924a42bf0/docs/audits/round14-r14-2/README.md
[checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/75b015e04e3043c81acbf5e473fd52e54ab6b533/docs/launch/2026-11-29-round7-book-one-checkpoint.md#round-14-checkpoint-verification
[inventory]: https://github.com/eaglevisiondigital/dustincourageous/blob/34f65eaa97c3e7f57784ce55fb983d04447175ed/docs/launch/2026-11-30-round14-launch-gate-inventory.md
[activation]: https://github.com/eaglevisiondigital/dustincourageous/blob/62691049b33d2f59e316a7129c121e34dac6199a/docs/launch/2026-11-30-round14-nmi-rehearsal.md
[david-test]: https://github.com/eaglevisiondigital/dustincourageous/blob/c06b8f68c7f23d030444ff4aa373dc83b08f8aef/docs/audits/round6-r6-2/DAVID_TEST.md
[prior-david]: https://github.com/eaglevisiondigital/dustincourageous/blob/0f8636a6cbc53b43e8be18cf4276749e02d17f77/docs/audits/round13-r13-6/README.md#complete-david-list
