# Round 5 launch week plan and gate inventory

Repository `eaglevisiondigital/dustincourageous`, remote `https://github.com/eaglevisiondigital/dustincourageous.git`. R5-6 starts from draft PR #3 at `822836bdc23a0ec2701ec15f126b077ced1a8149`. Dates and checkpoints use Central time.

## Checkout sequence

1. David sets up the Dustin Courageous LLC merchant account and VAR for NMI under Eagle Vision Payments. David obtains the approved test gateway, hosted-fields setup and merchant event and reconciliation specifications through that process.
2. David enters the merchant ID and gateway credentials through the secure Functions configuration route. Credential entry stays with David and takes place outside chat.
3. Engineering checks the R5-4 activation checklist, resolves any remaining code and configuration dependencies with their owners, then re-runs the R5-4 test-mode walkthrough against the configured NMI test gateway. Record the code SHA and account-backed tokenization, one-time charge, first recurring charge, decline, failure, replay and reconciliation evidence. Report readiness only after the applicable checks pass. Checkout remains gated during verification.
4. David gives the live-switch word after readiness is recorded. Live activation remains pending unless David gives that word. Club acceptance and merge are a separate David decision.

`STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` remains visibly unset. A cart containing a gift box stays on hold at the shipping quote while that field is unset, even if the other activation steps are complete. Mixed carts retain known book shipping and leave the total pending when required shipping is missing.

## November 30 through December 4

| Day | Owner | Work and checkpoint |
| --- | --- | --- |
| Monday, Nov 30 | David | Start merchant account and VAR setup. Open the draft PR #2 test brief when available. |
| Monday, Nov 30 | Engineering | Review the R5-4 checklist against the checkout candidate, refresh the gated PR #3 book and gift box walkthroughs, and prepare the Book One listing and inventory entries for Q2. |
| Tuesday, Dec 1 | David | Continue setup and use the PR #2 brief to test the child and parent surfaces. Supply Q2 evidence as it becomes available. |
| Tuesday, Dec 1 | Engineering | Support the Club walkthrough and record David's pass or note for each surface. Refresh gated PR #3 Club tier and T-shirt walkthroughs. Match supplied Q2 items to the intake checklist as they arrive. |
| Wednesday, Dec 2 | David | Confirm merchant and VAR status by end of day. Enter credentials through the secure route if setup is complete. |
| Wednesday, Dec 2 | Engineering | Run configured-gateway test verification if the prerequisites are met. Otherwise, refresh the PR #3 mixed-cart and gate checks and prepare the test evidence package. If merchant and VAR setup slips past Wednesday, carry forward live activation and deliver the gated PR #3 evidence, draft PR #2 test support, Q2 intake for supplies received, and refreshed listing, inventory and gate records that week. |
| Thursday, Dec 3 | David | Supply the 100-copy order and shipment records and confirm receipt and physical count. |
| Thursday, Dec 3 | Engineering | Record edition, ordered and shipped quantities, expected or actual delivery date, count received and evidence references. Mark the on-hand gate complete only upon confirmed receipt of 100 copies. At end of day, flag any missing evidence, unconfirmed count or shortfall explicitly. Continue configured-gateway test verification or independent Store and Club work. |
| Friday, Dec 4 | Engineering | Summarize the gated Store run, Club test notes and remaining David approvals. Record the configured-gateway result or the specific prerequisites still outstanding. Update Q2 and inventory with any late supply. |
| Friday, Dec 4 | David | Give the live-switch word only after recorded readiness. Give the separate Club merge word after the Club test outcome is accepted. |

## Q2 intake

The Round 2 and 3 checklists are at `948cf79` and `ebdcd0c`. The Round 4 intake is at `ab42875`. The Round 5 attachment directory contained the engineer bundle. The shared downloads, library files and scratch directories contained no files, and no Q2 materials accompanied the bundle. A filename scan of the workspace for KDP, ASIN, Q2, shipment and 100-copy evidence yielded no intake files. These three slots remain empty and can be filled on arrival.

| Item | Arrival and intake | Destination and verification |
| --- | --- | --- |
| Book One ASIN and Amazon URL | Awaiting David. ASIN slot and URL slot empty. | Match the supplied ASIN and URL to the title, edition or format, cover and orderability. Set the verified target beside the purchase options in the `#book-one` Store card in `scripts/store-preview/store.mjs`. The inspected PR #3 base has no Amazon link on that card. |
| KDP Bookshelf screenshots | Awaiting David. Book One listing verification slot empty. | Record evidence references, date, ASIN, title, edition, cover, publication status and edition-specific print configuration. Round 1 H4 records DT's verification of a 39-page interior. The KDP 39-page master print-configuration flag stays open until the supplied evidence establishes setup and acceptance. |
| 100-copy order and shipment confirmation | Awaiting David. Book One on-hand confirmation slot empty. | Match the edition and ordered and shipped quantities across the documents, then record delivery date and confirmed receipt and count against the Thursday, Dec 3 checkpoint. |

## Launch gate inventory

| Gate | State | Evidence and owner |
| --- | --- | --- |
| Public marketing production baseline | Done at the repository level | GitHub remote HEAD is `57b37be469569b909095172de0cd5bc392a755b8`. Round 4 recorded the marketing deploy. R5-2 verified the candidate configuration at `dc98b4c`: preview and branch contexts build `club-app/dist`, while production ignores deploys and fails the build if the ignore is bypassed. [Round 4 marketing deploy](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe) |
| Draft PR #2 readiness and David test brief | Local and CI checks pass under R5-2, hosted verification open | The fetched PR head `dc98b4c7f205f32fe424b4bff7c2fb8888a20f04` passed 348 local checks and both CI jobs. The environment returned HTTP 403 for the historical preview at `e44c16d`. That preview is stale and the hosted exact-head candidate remains unverified. The committed brief and local fallback are on draft PR #2 at `4d19f1a`. Both prior CI jobs passed on the runtime head `dc98b4c`. On `4d19f1a`, the build job passed, and recovery was still running at this record’s last check. [Final candidate CI](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46294293648) · [Draft PR #2](https://github.com/eaglevisiondigital/dustincourageous/pull/2) |
| Club acceptance and merge | Waiting on David | David tests the draft Club preview, records a pass or note for each surface and gives the merge word only after acceptance. The two-family signed-in desktop and phone acceptance and physical QR check remain in David's queue per `2930113`. |
| Shared kid and Family Hub template | Mobile overflow fixed under R5-5 | The shared mobile grid track used an automatic minimum and produced a 441 px document at a 390 px viewport. The shared shell fix `c992e44` contained the document across 35 fixture measurements at each of 320, 390 and 430 px. A shared shield contrast fix for opened navy activities followed at `a1a330c`. All five approved desktop pages matched the baseline pixel for pixel, both games passed interaction checks, and the Club build and 348 tests passed. The fixture lacked seven individual book-step records and a live account. See the surface audit and screenshots at `e77da47`. |
| Q1 visual references | Supplied inline | Twenty-eight inline previews are visible, matching the 28-entry manifest for the approved kids Home and 27 references. The preview filename metadata is unavailable for per-image matching. |
| TLC 2 game surfaces | Done on the game-serving PR head under R5-1 | David ruled November 29 at 11:08 a.m. Central that Scripture Scramble and picture puzzle use the shared navy card system. R5-1 verified both games on `dc98b4c` at desktop and phone widths. The game screenshots, head ancestry and closed TLC 1–4 are in `c3468f2`. |
| Store selling entity and catalog prices | Done as rulings | Dustin Courageous LLC, DBA Dustin Courageous. Gift box $69.99 plus shipping and handling. Monthly Club tiers $9.99 child, $19.99 family and $49 ministry or homeschool. T-shirts $19.99 kids and $25 adult. The Round 4 gated walkthroughs at `822836bd` recorded the seller for each synthetic order. |
| Draft PR #3 Store readiness | Local and hosted evidence done under R5-3 | The initial head was `822836bdc23a0ec2701ec15f126b077ced1a8149`. Candidate `64ed790` passed eight gated Chromium walkthroughs and all 27 local Store tests. The evidence and code are now on draft PR #3 at `38591c0`. GitHub reports successful Netlify Deploy Preview status, 27 unit tests and eight hosted SKU walkthroughs on `38591c0`. Direct browser access from this workspace returned HTTP 403. [Exact-head Store workflow](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46294277259/job/141444591163) The available workflow on the earlier `822836bd` head documents the same 27 tests and eight walkthroughs. The 60+18 aggregate is uncorroborated. [Draft PR #3](https://github.com/eaglevisiondigital/dustincourageous/pull/3) |
| Book shipping | Done in PR #3 configuration | `scripts/store-functions/store-preview/shipping.mjs` sets $7.99 standard per book and $14.99 priority for one book. The Round 4 mixed-cart tests retained known shipping with a pending total when another rate was missing. |
| Gift box shipping and handling | Waiting on David | `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` is visibly unset. David owns the ruling. Gift box checkout holds here while it remains unset. |
| T-shirt shipping | Waiting on David | `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` are pending per the carried R4-4 checklist. |
| Returns policy | Locked and verified on the Store and checkout lines | Locked November 29 at 10:30 a.m. Central. R5-1 verified checkout display, policy page and confirmation on PR #3 via `08ce75f` and recorded each location in `c3468f2`. PR #2 lacks those Store Preview surfaces. R5-4 confirmed the checkout-side wording in `0ccc481`. |
| Credential-only checkout activation and recurring Club path | Local proof recorded under R5-4, activation open | Target is the week of Nov 30. Credential-only activation remains unproven. R5-4 carried server-side price and shipping enforcement at `1500219` and added a tampered-price HTTP check at `e86893b`. Its record `0ccc481` contains 28 passing unit checks and eight local synthetic Chromium token-to-confirmation walkthroughs, including three first recurring records, plus decline, failure and duplicate evidence. The run used the local simulator. Account-backed test verification is pending. The production checkout route and build, mounted NMI hosted fields, customer and shipping persistence, durable order ledger, fulfillment, authenticated Club enrollment and plan mapping, atomic paid access, event provenance, reconciliation, renewals and cancellations remain open in the current checkout record. Checkout remains gated. |
| Fulfillment destination and coverage | Waiting on David | Carried from R4-4. David confirms the fulfillment destination and supported destinations before production fulfillment wiring can be verified. |
| Club plan seat caps and entitlements | Waiting on David | Carried from R4-4. David confirms plan caps and entitlements for authenticated subscription mapping. |
| NMI merchant account and VAR under Eagle Vision Payments | Waiting on David | David owns setup for Dustin Courageous LLC and obtains approved merchant specifications and test access. |
| Gateway credential entry | Waiting on David | David uses the secure Functions configuration route after setup. |
| Configured gateway verification | Waiting on merchant test setup | Engineering owns the account-backed test-mode verification once David has configured the gateway and the required code is ready. |
| Live payment switch | Waiting on David | David's live-switch word is the final activation decision. |
| Book One Amazon link | Waiting on David-side Q2 supply | ASIN and URL slots empty. |
| Book One listing and print configuration | Waiting on David-side Q2 supply | KDP Bookshelf evidence slot empty. The 39-page master print-configuration flag remains open. |
| 100 Book One copies on hand | Waiting on David-side Q2 supply | Confirmation slot empty. Count checkpoint is Thursday, Dec 3. |
| White T-shirt sample | Waiting on David | Physical sample approval remains pending. The catalog ruling and artwork are separate from physical sample approval. |

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

## David-only queue

- Establish the Dustin Courageous LLC NMI merchant account and VAR under Eagle Vision Payments. Enter credentials through the secure route.
- Supply the Book One ASIN and Amazon URL, KDP Bookshelf screenshots and the 100-copy order and shipment confirmation.
- Rule on gift box shipping and handling, and on the T-shirt shipping method and amount.
- Confirm Store fulfillment destination and coverage along with Club plan seat caps and entitlements.
- Approve the white T-shirt sample.
- Complete Club acceptance and give the Club merge word afterward.
- Give the live-switch word after account-backed checkout readiness is recorded.
