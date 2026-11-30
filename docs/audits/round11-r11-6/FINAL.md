# Round 11 final verification

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `round11/r11-6`.

## GitHub and Netlify read-back

GitHub ref output immediately before the closing record

```text
4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5  refs/heads/handoff/02-club-merge-readiness
57b37be469569b909095172de0cd5bc392a755b8  refs/heads/main
ad78566640e138f39024a417f14883fa6b38c4cb  refs/heads/round11/r11-1
3f9dedbee0e9280e0434e8b9ce6a010246689576  refs/heads/round11/r11-2
24bebec8d06ba6a219f8f4b33890420a8c30dd3e  refs/heads/round11/r11-3
4ca7da8ec5bbac072ab672baa05195cfce354c04  refs/heads/round11/r11-4
a4b030a4efe955cda803925db7fef792f9a77d03  refs/heads/round11/r11-5
63d2253e4a18f82f73bb1fb8bbbb9931aec6fc68  refs/heads/round11/r11-6
02c141852c5d71665feffe0e977dd1546efb9b42  refs/heads/work/dustin-store-preview
```

`63d2253e4a18f82f73bb1fb8bbbb9931aec6fc68` was the preliminary R11-6 rulings evidence used by R11-4. The closing commit follows it on the same ref. Each of the other five returned branch heads matches the owning handoff's report.

GitHub reported both pull requests open, draft and unmerged. R11-1 resolved the recorded Store baseline `9aa30f46883c246e3e45f574a2faff54dadef01c` as a stale recording. It is the direct parent of the GitHub PR #3 head `02c141852c5d71665feffe0e977dd1546efb9b42`. GitHub still returned the same full Store SHA at consolidation. The R11-5 account caller successor `42ad1527f023ad1a0a7d61527d919034b11f4545` was held on its handoff branch. [PR #2][club-pr] · [PR #3][store-pr] · [Foundation][foundation]

Netlify's project read-back named current deploy `6aa23a457443fc00089deafe`. Its deploy record returned `state=ready`, `context=production`, `branch=main`, `commit_ref=57b37be469569b909095172de0cd5bc392a755b8`, and `available_functions=[]`. The main configuration builds the marketing root through `node scripts/social-preview.cjs`. The two Club production configurations retain `ignore=exit 0` and `command=exit 1`. [Netlify deploy][production] · [Executed source read-back](source-spot.log)

## Rulings ancestry

```text
4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5 37aa25f git merge-base --is-ancestor exit=1
4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5 4e6c73a git merge-base --is-ancestor exit=1
02c141852c5d71665feffe0e977dd1546efb9b42 37aa25f git merge-base --is-ancestor exit=1
02c141852c5d71665feffe0e977dd1546efb9b42 4e6c73a git merge-base --is-ancestor exit=1
```

Both PR lines carry the returns wording by independent changes. The Club line's `f1e6bea` and `9389ba6` protect the policy pages and authenticated placements. The Store line's `9aa30f4` supplies the policy and its direct successor `02c1418` fixes the legacy mirror. Only the Club line contains the game surfaces. Its independent navy treatment is shared by `club-app/src/approved-polish.css:191–256`. [Rulings record](RULINGS.md)

## Final item verification

| Item | Verdict | Executed result and exact remainder |
| --- | --- | --- |
| Selling entity | PASS | Store catalog footer, Store policy footer and API merchant legal/trade names establish Dustin Courageous LLC, DBA Dustin Courageous. Club Family Settings displays the same entity alongside its enrollment hold. [Store browser](store-browser.log) · [Club evidence][club-closure] |
| Monthly Club tiers in both lines | PASS | Store and Family Settings each display Child $9.99, Family $19.99 and Ministry or homeschool $49.00 per month. `shared/club-membership-tiers.json` is byte-identical on the two lines. It read back with SHA-256 `8dabea2fe220203d9d2bc42b9aa1eea6bca44781746a83055c2bf6ab494d0841`. [Store browser](store-browser.log) · [Club browser](club-browser.log) · [Source](source-spot.log) |
| Gift box price and shipping hold | PASS | `PASS Store GIFT-BOX \| $69.99`, `Plus shipping and handling`, `Gift Box shipping and handling · Pending approval`. `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` resolves to `giftBoxPerBoxCents=null`. DAVID owns the separate rate ruling. [Store browser](store-browser.log) · [390 px review](screenshots/store-phone-390-gift-review.png) |
| T-shirt prices | PASS | Kids $19.99 and adult $25.00. DAVID owns white-sample approval and the separate authorized shirt quote required for the sandbox scenarios. [Store browser](store-browser.log) · [Inventory][inventory] |
| Book shipping | PASS | `bookStandardPerBookCents=799` and `bookPriorityPerBookCents=1499`. R11-3 confirmed both mixed quotes carry the separate null Gift Box field. [Store browser](store-browser.log) · [Checkpoint][checkpoint] |
| Locked returns wording | PASS | Exact quoted read-back at all points in the table below. No returns-text landing was needed in R11-6. [Source](source-spot.log) · [Store browser](store-browser.log) · [Club browser](club-browser.log) |
| TLC 2 navy game panels | PASS | Both game panels computed `linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57))`, text `rgb(244, 248, 255)`, border `rgb(52, 119, 187)` on desktop and 390 px. The Activities Center remained unedited. [Computed output](game-style.log) · [Four screenshots](RULINGS.md#executed-evidence) |
| Mobile Club shell | PASS | R11-2 measured 38 surfaces across desktop and each phone width at 320, 390 and 430 px with zero document overflow per viewport. The independent output was `phone-390: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors`. [390 px independent spot check](club-browser.log) · [R11-2][club-closure] |
| Club authenticated placements | PASS | Populated cart, canceled-checkout return status and Orders & fulfillment each showed the locked sentence in the local authenticated fixture. The hosted account walkthrough is David's acceptance step. [Independent spot check](club-browser.log) · [R11-2][club-closure] |
| David's Club walkthrough package | PASS | `docs/audits/round6-r6-2/DAVID_TEST.md` landed in `23cfb325beee94ddb90cc1ded156c73e029ee9c4` and read back on exact PR #2. Its engineering fallback and fixture checks passed. Hosted preview probes returned `curl: (56) CONNECT tunnel failed, response 403`, so the check used the exact local candidate. PR #2 is DAVID-TEST-READY and still awaits David's separate signed-in review and merge word. [Exact walkthrough][david-test] · [R11-2][club-closure] |
| Club build and isolated restore | PASS | R11-2 App suite: 348/348, build and Edge syntax passed. The fresh disposable run confirmed `PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification` and `PASS: 94 Auth/PostgREST checks`. [R11-2][club-closure] |
| Draft PR #3 Store preview | PASS | R11-2 reran 28/28 Store tests and all eight fixture catalog-to-gated-order cases. Each case returned HTTP 201, HTTP 200 on retry, and charge zero while payment stayed gated. The exact legacy mirror landed at `02c1418` before Round 11. [R11-2][club-closure] · [Store browser](store-browser.log) |
| NMI test-mode proof | FAIL | Loopback rehearsal passed. Authorized provider-backed test proof awaits the three input sittings and the engineering rerun described below. [Foundation][foundation] · [R11-5][rehearsal] |
| Activation input pack | PASS | R11-1 committed the field-level pack and R11-5 reported no pack supplements. Destination and owner details appear below. [Input pack][pack] · [R11-5][rehearsal] |
| December 3 checkpoint | PASS | R11-3 read back the 8 intake and 4 log fields and their deadline actions. Verified-armed. [Checkpoint][checkpoint] |
| Book One physically on hand | FAIL | Book One items not found. Physical count blank. DAVID supplies Q2 evidence and the physical count. Stock and dependent fulfillment claims stay gated. [Checkpoint][checkpoint] |
| Payment copy and controls | PASS | The Store confirmation read `Payment is disabled`. The button was disabled, actual charge was zero and fulfillment was disabled. The Club cart said `Checkout coming soon` with checkout disabled and membership said `Paid enrollment is not open yet`. The production marketing deploy had no available functions. Round 11 records explicitly hold checkout. [Store browser](store-browser.log) · [Club browser](club-browser.log) · [Netlify deploy][production] |
| PR and production holds | PASS | Both PRs open/draft/unmerged. Main and Netlify production remain at `57b37be`. [PR #2][club-pr] · [PR #3][store-pr] · [Netlify deploy][production] |

### Verbatim returns insertions

Each listed point read back this exact locked text.

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

| Line | Point | Exact evidence |
| --- | --- | --- |
| Club | Marketing policy `shipping-returns.html:7` | PASS · [Source extraction](source-spot.log) |
| Club | Legacy mirror `dustin-courageous-netlify/shipping-returns.html:6` | PASS · [Source extraction](source-spot.log) |
| Club | Shared policy `shared/returns-policy.json:1` | PASS · [Source extraction](source-spot.log) |
| Club | Populated cart `FamilyStore.tsx:645` | PASS · [Chromium](club-browser.log) |
| Club | Canceled return status `FamilyStore.tsx:430` | PASS · [Chromium](club-browser.log) |
| Club | Orders & fulfillment `OrderHistoryCard.tsx:81` | PASS · [Chromium](club-browser.log) |
| Store | Root policy `shipping-returns.html:7` | PASS · [Chromium](store-browser.log) |
| Store | Legacy mirror `dustin-courageous-netlify/shipping-returns.html:6` | PASS · [Chromium](store-browser.log) |
| Store | Policy module `scripts/store-functions/store-preview/returns-policy.cjs:1` | PASS · [Source extraction](source-spot.log) |
| Store | Built policy page `/store-preview/policy.html` | PASS · [Chromium](store-browser.log) |
| Store | Store API `policy.returns` and checkout review `scripts/store-preview/store.mjs:187` | PASS · [API and Chromium](store-browser.log) |
| Store | Saved order `returnsPolicy` and receipt `scripts/store-preview/store.mjs:273–274` | PASS · [API and Chromium](store-browser.log) |

### Checkpoint field read-back

| Canonical field | Verified state |
| --- | --- |
| Confirmation source | Blank pending the supplied evidence |
| Central date and time received | Blank pending receipt |
| Edition or format | Blank pending matching evidence |
| Count ordered | Blank pending order confirmation |
| Count shipped | Blank pending shipment confirmation |
| Expected or actual delivery date | Blank pending delivery evidence |
| Count physically confirmed | Blank pending David's confirmation of the number in hand |
| Evidence filing location and reference | Blank pending filing |
| Status or flag | Blank pending the checkpoint result |
| Central date and time checked | Blank pending the checkpoint result |
| Missing evidence or confirmed shortfall | Blank pending the checkpoint result |
| Follow-up owner | Blank pending the result. David owns evidence and physical count confirmation |

At 11:59 p.m. Central on Thursday, December 3, the engineer logs **Book One inventory unconfirmed** if evidence or the physical count is missing, or **Book One inventory shortfall** if the confirmed count is below 100. The checkpoint governs stock and dependent fulfillment claims. [Canonical checkpoint][checkpoint]

The submission contained 28 visible inline previews and a manifest of 28 filenames. The approved reference image was visually identifiable. Individual filename metadata was unavailable for independent read-back. The browser screenshots above are new captures from the code. After R11-4 landed, the final browser reruns on the same exact PR heads reproduced the cited assertions.

## NOT READY FOR PRODUCTION

R11-1 recovered four **ENGINEER-CLOSED** steps (cart, checkout, activation gate, runtime caller) and seven **DAVID-INPUT** steps (adapter invocation, NMI endpoint, tokenized payment, order record, confirmation, recurring first charge, renewal). R11-5 locally rehearsed both book formats and all three Club tiers through the default Store Function and loopback account adapter. The gift box and both shirt variants stopped with `422 sandbox_shipping_unset` before adapter dispatch or a sandbox order or receipt. Separate synthetic receipts showed shipping pending. Its executed conclusion was `LOOPBACK REHEARSAL PASS: 5 account-path variants; 3 sandbox shipping holds with separate synthetic receipts; 3 linked fixture renewals; decline/failure/duplicate covered; actual NMI calls=0`. R11-5 code-verified the local sandbox gate and adapter, while the seven provider-dependent stops remain pack-gated. MERCHANT SIDE supplies account authorization, permitted scenarios and a method yielding independent linked test renewal evidence. DAVID enters the fields and approves the cases. ENGINEER runs and reconciles the provider-backed test pass afterwards. The production runtime caller, durable recovery and reconciliation, physical fulfillment and paid Club entitlement integration remain ENGINEER work. The site cannot take a payment. [Foundation][foundation] · [Loopback rehearsal][rehearsal] · [Inventory][inventory]

| R11-5 execution position | Closing state | Exact next action |
| --- | --- | --- |
| Account authorization, method setup and field entry | PACK-GATED | MERCHANT SIDE supplies the account, approved methods and linked-renewal lookup. DAVID enters the three sandbox fields and approves the scenario matrix. |
| Local gate, caller, endpoint construction and public field exposure | CODE-VERIFIED | ENGINEER checks the configured temporary local Functions process before provider execution. |
| Both books | REHEARSED → PACK-GATED | ENGINEER runs the approved scenarios through the authorized sandbox hosted fields after entry. |
| Gift Box and two shirt sizes | PACK-GATED + DAVID SHIPPING | DAVID approves the independent shipping configurations, then ENGINEER runs the approved sandbox scenarios. |
| Club first charges and monthly subscription setup | REHEARSED → PACK-GATED | ENGINEER verifies the authorized account's first-sale contract for each tier and captures distinct test transaction and subscription references. |
| Linked renewal | REHEARSED → PACK-GATED | ENGINEER uses the approved method and reconciles the actual provider renewal record to the original subscription and order. A schedule-only result leaves the proof open. |
| Provider safety cases | REHEARSED → PACK-GATED | ENGINEER runs approved declines, ambiguous failures, server-priced validation and same-checkout retries. |
| Reconciled post-credential report | PACK-GATED | ENGINEER publishes sanitized results and names any exact provider stop. |

## Complete David list

### A. Activation input pack

The three sittings below group David's work in a single session once MERCHANT SIDE supplies the prerequisites. Field names and destinations only. [Input pack][pack]

| Sitting | Owner | Field or decision | Destination |
| --- | --- | --- | --- |
| A · Authorized sandbox account | MERCHANT SIDE | Confirm account authorization for one-time Sale and recurring test operations and issue the three account-matched fields. | Authorized NMI sandbox account and approved merchant channel |
| A · Authorized sandbox account | DAVID | `DC_NMI_SANDBOX_MERCHANT_ID` | Isolated local Netlify Dev Functions environment through the approved masked local prompt or local secret store |
| A · Authorized sandbox account | DAVID | `DC_NMI_SANDBOX_PRIVATE_API_KEY` | Same isolated Functions secret route |
| A · Authorized sandbox account | DAVID | `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | Same isolated Functions secret route. The configured catalog response supplies that public test field to hosted fields. |
| B · Scenario approval | MERCHANT SIDE | Confirm permitted sandbox approval, decline and ambiguous/failure methods at catalog prices. | Authorized sandbox account controls and NMI-hosted checkout fields. The normal local POST receives `paymentToken`. |
| B · Scenario approval | DAVID | Approve `BOOK1-PB`, `BOOK1-HC`, `GIFT-BOX`, `SHIRT-KIDS`, `SHIRT-ADULT`, and `CLUB-CHILD`, `CLUB-FAMILY` and `CLUB-MINISTRY` first charges. | Internal QA plan by case name and the isolated Store checkout |
| B · Scenario approval | DAVID | Approve linked renewal per Club tier, server-priced validation, decline, ambiguous/failure and duplicate submission. | Internal QA plan and existing isolated checkout observations. Duplicate replay retains `requestId`. |
| C · Linked renewal | MERCHANT SIDE | Confirm card-hosted-fields support for up-front card sale at subscription registration and separate first transaction and subscription references. Relevant request fields `type`, `amount`, `plan_amount`, `month_frequency`, `day_of_month`, `start_date`. | Authorized sandbox subscription endpoint and approved hosted-field workflow |
| C · Linked renewal | MERCHANT SIDE | Provide the permitted renewal operation or observation, authorized actor, authenticated lookup or report, and provider fields for distinct renewal reference, subscription link, amount, status and time. | Authorized NMI test account and provider record or lookup |
| C · Linked renewal | DAVID | Arrange any needed secure operator access for the approved method. | Approved NMI account route |
| C · Linked renewal | ENGINEER | Record correlation with `order.id`, `order.payment.reference`, `order.subscription.id`, `order.subscription.monthlyCents`, `order.subscription.nextBillingDate`, provider `transaction_id` and `id`, and `order_details.order_id`. | Isolated test ledger and sanitized verification evidence |

ENGINEER operates `DC_NMI_SANDBOX_ENABLED` in the isolated Functions process and runs the authorized sandbox sequence. R11-5 reported no pack supplements. The separate production sequence begins when MERCHANT SIDE establishes the Dustin Courageous LLC account and VAR under Eagle Vision Payments. DAVID then enters `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY` and `DC_NMI_PUBLIC_TOKENIZATION_KEY` through the approved production Functions secret mechanism when the runtime is ready. ENGINEER verifies the production route and operational safeguards before the live-switch decision. [Input pack][pack] · [Rehearsal][rehearsal] · [Inventory][inventory]

### B. Merchandise decisions

- **DAVID** · Rule the gift box shipping rate for `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`. The checkout quote for a cart containing the gift box remains on hold while the field is unset.
- **DAVID** · Approve the separate shirt sandbox quote for `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS`, and approve the white T-shirt sample.

### C. Club approval

1. **DAVID** · Run the exact-head signed-in walkthrough on draft PR #2 on desktop and phone and return the URL, full SHA and per-surface results. [Walkthrough][david-test]
2. **DAVID** · Give the Club merge word separately after accepting those results.

### D. Q2 book supply when available

- **DAVID** · Supply the Book One ASIN or Amazon listing URL.
- **DAVID** · Supply the KDP Bookshelf screenshots.
- **DAVID** · Supply the 100-copy order and shipment confirmation and confirm the physical count for the December 3 record. Q2 intake is independent of checkout activation. [Checkpoint][checkpoint]

### E. Live-switch word

**DAVID · LAST.** Give the separate `DC_NMI_LIVE` authorization after the provider-backed test-mode proof, merchant account and VAR, approved credential entry and engineering verification all stand complete. [Inventory][inventory]

[club-pr]: https://github.com/eaglevisiondigital/dustincourageous/pull/2
[store-pr]: https://github.com/eaglevisiondigital/dustincourageous/pull/3
[production]: https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe
[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/cfccc9e6b36c3cd189533b5c4f5edeb596219651/docs/launch/2026-11-29-round11-foundation.md
[pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/ad78566640e138f39024a417f14883fa6b38c4cb/docs/launch/2026-11-29-round11-activation-input-pack.md
[club-closure]: https://github.com/eaglevisiondigital/dustincourageous/blob/3f9dedbee0e9280e0434e8b9ce6a010246689576/docs/audits/round11-r11-2/README.md
[david-test]: https://github.com/eaglevisiondigital/dustincourageous/blob/4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5/docs/audits/round6-r6-2/DAVID_TEST.md
[checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/24bebec8d06ba6a219f8f4b33890420a8c30dd3e/docs/launch/2026-11-29-round7-book-one-checkpoint.md
[inventory]: https://github.com/eaglevisiondigital/dustincourageous/blob/4ca7da8ec5bbac072ab672baa05195cfce354c04/docs/launch/2026-11-29-round11-launch-gate-inventory.md
[rehearsal]: https://github.com/eaglevisiondigital/dustincourageous/blob/a4b030a4efe955cda803925db7fef792f9a77d03/docs/launch/2026-11-29-round11-nmi-rehearsal.md
