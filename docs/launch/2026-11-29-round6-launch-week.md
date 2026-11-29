# R6-6 launch week execution and gate inventory

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `round6/r6-6`. Dates and checkpoints use Central time.

## Opening record

Read `docs/launch/2026-11-29-round5-launch-week.md` from the verified `round5/r5-6` tip `a4fc5abf58a276bc82299978c35582054fec42d2`. The plan's first two days are quoted below. The source has an owner column and supplies classifications through its narrative and gate records, without a classification column on the daily table. The classifications below apply the Round 6 categories item by item.

| Day | Owner | Plan wording verbatim | Classification |
| --- | --- | --- | --- |
| Mon Nov 30 | David | Start merchant account and VAR setup. Open the draft PR #2 test brief when available. | CREDENTIAL/MERCHANT for setup. DAVID WORD for Club test participation. |
| Mon Nov 30 | Engineering | Review the R5-4 checklist against the checkout candidate, refresh the gated PR #3 book and gift box walkthroughs, and prepare the Book One listing and inventory entries for Q2. | CODE for candidate and walkthrough verification. CONFIGURATION for listing and inventory preparation. |
| Tue Dec 1 | David | Continue setup and use the PR #2 brief to test the child and parent surfaces. Supply Q2 evidence as it becomes available. | CREDENTIAL/MERCHANT for setup. DAVID WORD for Club test and Q2 release. |
| Tue Dec 1 | Engineering | Support the Club walkthrough and record David's pass or note for each surface. Refresh gated PR #3 Club tier and T-shirt walkthroughs. Match supplied Q2 items to the intake checklist as they arrive. | CODE for engineering test support and walkthrough refresh. CONFIGURATION for Q2 intake. |

Read the committed checkout checklist in `docs/round5-nmi-checkout.md` at `0ccc4812f733f57619cd5660ff640ae43112867d`. It contains prior local simulator output and calls out the production route, NMI hosted fields, buyer/shipping details, durable orders, fulfillment, authenticated Club mapping and paid access, verified merchant events, ambiguous outcomes, renewals, and cancellation handling. These Round 5 local results are historical. R6-4 owns current code and proof for these items.

## Dec 3 inventory checkpoint

**Book One on-hand confirmation** is recorded in this section. David supplies the order and shipment evidence and confirms physical receipt and count. Engineering matches the edition and quantities across the evidence and records the fields below. The completion threshold is 100 copies received and physically confirmed.

| Field | Entry |
| --- | --- |
| Confirmation source | |
| Date and time received, Central | |
| Edition | |
| Count ordered | |
| Count shipped | |
| Expected or actual delivery date | |
| Count physically confirmed | |
| Evidence filing location and reference | |

At end of day Thursday, December 3, record **Book One inventory unconfirmed** with the missing evidence, unconfirmed count, or exact shortfall if the gate remains open. This gates stock claims and fulfillment promises. Checkout activation follows its own sequence.

`STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` is visibly unset in the launch record. Any cart containing a gift box stays on hold at its shipping quote while that field is unset. A mixed cart retains known book shipping and keeps the total pending while any required rate is missing.

If merchant and VAR setup slips past Wednesday, carry forward live activation. That week's independent deliverables remain the gated Store evidence, draft Club test support, intake for Q2 supplies received, and refreshed listing, inventory and gate records.

## Q2 intake

The only file under `/workspace/attachments`, `/workspace/shared`, `/workspace/library-files` and `/workspace/scratch` was the Round 6 engineer bundle. A depth-four workspace filename scan for ASIN, KDP, Q2, shipment and 100-copy artifacts outside Git and dependency directories yielded no intake files. The committed R2-6 and R3-6 checklist was read from `948cf79` and `ebdcd0c` in `docs/launch/2026-11-29-q2-intake-and-launch-gates.md`.

| Item | Arrival | Named slot | Intake on arrival |
| --- | --- | --- | --- |
| Book One ASIN and Amazon URL | Awaiting David | ASIN: ______ · Amazon URL: ______ | Match ASIN and URL to title, edition or format, cover and orderability, then enter the verified target beside the purchase options in the `#book-one` Store card. |
| KDP Bookshelf screenshots | Awaiting David | Listing verification: ______ | Record date, edition, title and cover match, ASIN, publication status, evidence reference and print configuration. Round 1 H4 records DT's verification of a 39-page interior. KDP acceptance of the 39-page master print configuration remains open. |
| 100-copy order and shipment confirmation | Awaiting David | Dec 3 inventory checkpoint above | Match edition and quantities and record delivery and confirmed physical count. |

## Activation sequence

1. **David · CREDENTIAL/MERCHANT.** Set up the Dustin Courageous LLC NMI merchant account and VAR under Eagle Vision Payments. Obtain the approved test gateway, hosted fields and merchant event and reconciliation specifications.
2. **David · CREDENTIAL/MERCHANT.** Enter merchant ID and gateway credentials through secure Functions configuration.
3. **Engineering · configured-gateway verification.** After configuration and applicable code are ready, rerun R6-4's proof against the configured gateway in test mode. Record the code SHA, account-backed tokenization, one-time and first recurring charge, decline, failure, replay and reconciliation evidence. Report readiness after applicable checks pass.
4. **David · DAVID WORD.** Give the live-switch word after recorded readiness. Checkout remains gated. The Club test and merge word are separate David decisions.

## Carry forward December 2 through 4

- **Wednesday, December 2.** David checks merchant and VAR status by end of day and enters credentials through the secure route if ready. Engineering runs configured-gateway test verification when its prerequisites are met. Otherwise, it refreshes the gated Store mixed-cart checks and prepares the test evidence package.
- **Thursday, December 3.** David supplies order and shipment evidence and confirms receipt and physical count. Engineering updates the checkpoint above and continues gateway verification or independent Store and Club work.
- **Friday, December 4.** Engineering records the gated Store run, Club test notes, gateway results or exact remaining prerequisites, and late Q2 or inventory evidence. David gives the live-switch word after recorded readiness and the separate Club merge word after accepting the Club test.

## Engineering execution, Nov 30 and Dec 1

| Work | Result |
| --- | --- |
| Review the current checkout checklist | Read the predecessor's committed checklist at `0ccc481` and compared its open gates with the Store preview and Club sources. At the Club runtime's `FamilyStore.tsx:625`, checkout is disabled when `provider_configured` is false. In the Store handler, ordinary production and branch contexts cannot open preview order storage, with the assertion rerun on the Store candidate. The local checkout rehearsal and account-backed verification have separate evidence in R6-4. |
| Gated book and Gift Box walkthroughs | Executed local Chromium against the exact Store source candidate and real preview request handler with an in-memory ledger. Both book formats and Gift Box returned HTTP 201 with a payment-gated order and HTTP 200 on replay. |
| Gated Club and T-shirt walkthroughs | The same run covers Child, Family and Ministry/Homeschool and both T-shirt sizes. All had a disabled payment control, a synthetic payment-gated order, zero actual charge and disabled fulfillment. |
| Prepare listing and inventory entries | Prepared the three named entries and checkpoint above. The Store candidate exposes an empty `data-amazon-url` on `#book-one` with no Amazon link. |
| Support the Club walkthrough | Read the predecessor brief and coordinated the exact candidate route and revised test brief with R6-2. Hosted preview requests for PR #1, PR #2 and PR #3 in this workspace returned `curl: (56) CONNECT tunnel failed, response 403`. David's signed-in route is the PR's preview link and its deploy detail SHA, with the exact local fallback in the brief. [David’s Club test brief](https://github.com/eaglevisiondigital/dustincourageous/blob/0ba9e43d8a450eb2eb6652d320f94db7c23bed47/docs/audits/round6-r6-2/DAVID_TEST.md) |
| Record David's results | Awaiting David's signed-in report. Adventure Home: ______ · Bible Basecamp: ______ · My Books: ______ · Activities Center: ______ · Scripture Scramble: ______ · Picture Puzzle: ______ · Trophy Room: ______ · Family Hub Overview: ______ · child detail: ______ · Membership: ______. |
| Match Q2 evidence | Checked available files against the checklist. All three slots await David. |

The Store unit log ends with `ℹ tests 28`, `ℹ pass 28` and `ℹ fail 0`. For each of the eight SKUs, the browser output quotes `"status": 201` and `"retryStatus": 200`. The tests reran pricing, configured book shipping, unresolved gift shipping and the checkout gate. The separate Chromium spot check records the exact seller and locked returns text on the standalone Store policy, displayed prices, and the Amazon slot.

## Final pre-launch verification

Club line: **draft PR #2 at `0ba9e43d8a450eb2eb6652d320f94db7c23bed47`**. Its runtime is identical to `4d19f1a7bc8cc38b32769c490a2d8aad0eb91d5a`. An independent `git diff --exit-code 4d19f1a 0ba9e43 -- club-app supabase netlify.toml` exited 0 with no output. Store line: **draft PR #3 at `d44f29f45854418e9a706a7696d85b969cc641d6`, exact revision verified in the test build**. The runtime scopes and associated evidence SHAs are below. Local fixtures check rendering and synthetic orders. Direct preview requests were blocked locally. The final Store GitHub Actions workflow passed both the unit step and exact hosted preview walkthrough. David's signed-in Club acceptance remains open.

| Locked requirement | Verdict | Evidence and owner |
| --- | --- | --- |
| Selling entity wherever named | PASS on Store. No seller label in the Club runtime source. | The Store footer, policy footer and eight browser order records show Dustin Courageous LLC, DBA Dustin Courageous. The originally expanded wording in the policy footer was aligned by R6-3 in `e2391a7`. Marketing copyright notices name the rights holder. |
| Club tiers are $9.99, $19.99 and $49 monthly | PASS on Store. FAIL on Club Membership & Settings. | The Store shows all three ruled monthly tiers. Club `club-app/src/components/FamilySettings.tsx:388` says “There are two membership levels: Free and a planned paid monthly membership. Final public names, pricing, and checkout remain pending approval.” David owns Club acceptance, and R6-2 owns Club readiness. The locked prices are unchanged and the outdated Club copy is carried as a separate candidate finding. |
| Gift Box is $69.99 plus shipping and handling, rate visibly unset | PASS | Chromium shows the $69.99 catalog price and checkout shipping and handling pending. The API reports `giftBoxPerBoxCents: null` and the saved order carries a null Gift Box shipping component. David owns the rate. |
| Kids T-shirt $19.99, adult $25 | PASS on Store | Both shown in Chromium. Checkout remained gated and shipping stayed pending for both. |
| Book shipping $7.99 standard per book and $14.99 priority for one book | PASS | API returns 799 and 1499 cents. Browser records show 799 cents for one standard book and 1499 cents for one priority book. The Store tests exercise quantity and a partial mixed quote. |
| Locked return text verbatim at each insertion point on both lines | PASS at PR #3 inventory points. PR #2 inventory points absent. | R6-1 names all four standalone Store Preview points and their PR #2 absence. The Store checks spot-verified the exact checkout and standalone policy copy and saved receipt string. The Club Family Store and marketing shipping information are outside the Round 3 inventory. [R6-1 policy inventory](https://github.com/eaglevisiondigital/dustincourageous/blob/9ccef0f41898746529d8bd76cd14c3d3200e587a/docs/audits/round6-r6-1/README.md#locked-returns-policy) |
| Scripture Scramble and Picture Puzzle render on navy | PASS on Club | The rendered opened panels on Club commit `4d19f1a` measured the shared navy gradient, border and foreground at desktop and phone sizes, with an evidence-only Club follow-up. [R6-1 screenshot and computed-style audit](https://github.com/eaglevisiondigital/dustincourageous/blob/9ccef0f41898746529d8bd76cd14c3d3200e587a/docs/audits/round6-r6-1/README.md#consistency-closure-on-the-exact-club-head) |
| Payment stays gated | PASS for visible Store preview and reviewed Club source | Eight Store Chromium cases show “Payment is disabled” with disabled Pay controls and zero actual charges. Club Membership states paid enrollment is closed and Family Store disables checkout without provider configuration. Account-backed gateway and production integrations remain open under R6-4. |
| Draft PR #2 remains draft, no merge, no Club production publish | PASS | Draft status verified through GitHub. Main remains `57b37be469569b909095172de0cd5bc392a755b8`. Netlify reported published production deploy `6aa23a457443fc00089deafe` as ready on main, with marketing pages and zero functions. [Netlify production deploy](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe) |

The locked policy wording, adopted November 29 at 10:30 a.m. Central, is:

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

## Launch gate inventory

| Gate | Round 6 state | Owner and evidence |
| --- | --- | --- |
| Checkout, target week of Nov 30 | Open. Local synthetic lifecycle passed. Credential-only activation remains unproven. | R6-4. No configured NMI test gateway and no production checkout path calling the NMI adapter. [R6-4 itemized prerequisites](https://github.com/eaglevisiondigital/dustincourageous/blob/01abc812408d19dc6da4df6d05818d4aac61b4c7/docs/round6-nmi-checkout.md#remaining-activation-checklist) |
| Main serves public marketing production | Verified | Main SHA and published Netlify deploy above. |
| Draft PR #2 engineering readiness and support | R6-2 exact-head record. Hosted candidate remains unverified here. | R6-2 ran 348 app tests, 14 recovery SQL suites and 94 isolated Auth/PostgREST checks. [R6-2 exact-head evidence](https://github.com/eaglevisiondigital/dustincourageous/blob/0ba9e43d8a450eb2eb6652d320f94db7c23bed47/docs/audits/round6-r6-2/README.md) |
| Signed-in Club acceptance, physical QR and merge | Waiting on David | David tests first and gives the merge word separately. Two-family signed-in desktop and phone and physical QR acceptance remain with David. |
| TLC 1–4 and navy game ruling | Verified on PR #2 runtime in R6-1 | R6-1 desktop and phone screenshots. R6-5 independently verified both games in its full surface sweep. [R6-5 browser record](https://github.com/eaglevisiondigital/dustincourageous/blob/15c8c6c54e0255ebb38e0b893eb161518ffe5a67/docs/audits/round6-r6-5/README.md) |
| Club mobile shell follow-up | FAIL on PR #2 runtime. Fixed and verified on the R6-5 branch. | R6-5 measured 16 document overflows across 38 checks at 390 px before the fix and zero afterward. The template fix remains on the handoff branch. [R6-5 mobile evidence](https://github.com/eaglevisiondigital/dustincourageous/blob/15c8c6c54e0255ebb38e0b893eb161518ffe5a67/docs/audits/round6-r6-5/README.md) |
| Store product and shipping check | Executed on Store source | Independent Chromium and unit output below. Book rates verified. [Exact-head GitHub Actions](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46297355778/job/141454238631) · [R6-3 Store evidence](https://github.com/eaglevisiondigital/dustincourageous/blob/d44f29f45854418e9a706a7696d85b969cc641d6/docs/round6-store-checkout-reconciliation.md) |
| Gift Box shipping rate | Waiting on David | `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` unset. Holds Gift Box checkout at shipping. |
| T-shirt shipping method and amount | Waiting on David | `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` unset. |
| Physical fulfillment destination and coverage | Waiting on David | David confirms where orders go and supported destinations. Engineering wiring remains tracked by R6-4. |
| Club seat caps and entitlements | Waiting on David | David confirms authoritative mappings. Engineering wiring remains tracked by R6-4. |
| Locked returns policy | Verified on the applicable Store Preview and checkout lines | R6-1 per-point inventory and R6-4 checkout-side evidence. PR #2 standalone inventory gaps are recorded above. |
| Merchant account and VAR | Waiting on David | Dustin Courageous LLC under Eagle Vision Payments. |
| Approved test gateway, hosted fields and merchant event specifications | Waiting on merchant setup with David | Required to exercise account-backed checkout. |
| Gateway credentials | Waiting on David | Enter through secure Functions configuration after setup. |
| Configured NMI test verification | Waiting on account setup and integration | Engineering reruns the checkout proof in test mode. |
| Live payment switch | Waiting on David | Final word after verified readiness. Checkout remains gated. |
| Book One ASIN and Amazon URL | Awaiting Q2 from David | Empty named target, verified on Store candidate. |
| KDP listing and 39-page master print configuration | Awaiting Q2 from David | Empty listing evidence entry. |
| 100 Book One copies on hand by Thursday, December 3 | Awaiting Q2 from David | On-hand record and end-of-day flag prepared above. |
| White T-shirt sample | Waiting on David | Physical sample approval remains pending. |

## Executed evidence

- [Store unit output](../evidence/round6-launch/store-unit.txt)
- [Store Chromium output, eight gated walk-throughs](../evidence/round6-launch/store-browser.txt)
- [Store per-SKU payment and shipping record](../evidence/round6-launch/store-walkthrough-index.json)
- [Store Chromium policy, prices, configuration and Amazon slot spot checks](../evidence/round6-launch/store-spotcheck.txt)
