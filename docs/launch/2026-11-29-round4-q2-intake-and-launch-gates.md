# Round 4 Q2 intake and launch gates

Week of November 30, 2026, Central time. Repository `eaglevisiondigital/dustincourageous`, remote `https://github.com/eaglevisiondigital/dustincourageous.git`. This refresh uses the Round 2 checklist at `948cf79` and the Round 3 launch branch at `ebdcd0c`, which includes the Round 3 inventory at `4794546` and both follow-up updates.

## Q2 intake

The current attachment directory contains the Round 4 bundle. The shared downloads, library files and scratch directories supplied no Q2 evidence. All three slots remain empty. These supplies can be processed on arrival while Round 4 proceeds. The prior KDP access attempt remains the recorded external-access baseline.

| Item | Arrival and intake | Verification on arrival |
| --- | --- | --- |
| Book One ASIN and Amazon URL | Awaiting David. Book One Amazon link target is empty. The `#book-one` card from `renderCatalog()` in `scripts/store-preview/store.mjs` in the reconciled Store record at `822836b` has no Amazon link. | Match the URL to the supplied ASIN, title, edition or format, cover and orderability. Set the link target after verification. |
| KDP Bookshelf screenshots | Awaiting David. Book One listing verification is empty. | Record screenshot references, verification date, ASIN, title, edition, cover, publication status and print setup. DT verified the 39-page interior in Round 1 H4. Keep the 39-page KDP master print-configuration flag open until the evidence establishes edition-specific setup and acceptance. |
| 100-copy order and shipment confirmation | Awaiting David. Book One on-hand inventory confirmation is empty. | Match edition and quantities across the order and shipment records. Record ordered, shipped and received quantities, delivery date and evidence references. Confirm receipt and count of 100 copies against Thursday, December 3, 2026. |

## Launch gate inventory

| Gate | State | Evidence or pending decision |
| --- | --- | --- |
| Public marketing site production hold | Production baseline verified under R4-2. | Remote main is `57b37be`. R4-2 verified the current marketing deployment in [Netlify](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe). Draft PR #2 final head `dc98b4c` carries the safeguard. |
| Club merge readiness | Done under R4-2 | Draft PR #2 is mergeable at `dc98b4c`, includes the Round 4 Club-line work and carries the final readiness record. Both [final-head CI jobs](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46290266046) passed. David owns the merge decision. |
| Club merge | Waiting on David | David owns the merge decision. PR #2 remains draft during engineering verification. |
| Club shared visual template and family uniformity | Verified desktop reference pages under R4-5. Mobile shell issues remain. | R4-5 verified inherited styling across the child, family and activity surfaces and found all five approved desktop pages pixel-identical to the baseline at `2d6aacc`. Prior trail-sign crop and 441 px document overflow at a 390 px viewport remain. |
| Q1 design references | Supplied inline | The bundle lists 28 filenames, one approved Home standard and 27 reference screenshots. The task shows 28 inline previews. Individual preview filenames are unavailable for matching against the manifest. |
| Scripture Scramble and picture puzzle surfaces | Implemented and verified under R4-5 on desktop and mobile. | David ruled on November 29 that both games use the shared navy card system. Club follow-up head `4e6c73a` contains the implementation. R4-1 closed TLC 2 at `d97c685` and R4-5 confirmed both surfaces at `2d6aacc`. |
| Signed-in two-family desktop/mobile and physical QR acceptance | Waiting on David | The November 27 checkpoint `2930113` records external acceptance as pending. R4-5 owns the engineering visual verification. |
| Store catalog prices and selling entity | Done in the R4-3 gated walkthroughs. | Dustin Courageous LLC, DBA Dustin Courageous. Gift box $69.99 plus shipping and handling. Monthly Club tiers $9.99 child, $19.99 family and $49 ministry/homeschool. T-shirts $19.99 kids and $25 adult. R4-3 verified the selling entity on all eight synthetic order records at `822836b`. Catalog artwork evidence is at `cb69da84`. |
| Store preview, checkout and synthetic order records | Gated verification done under R4-3 | R4-3 reconciled mixed-cart and NMI amount encoding from `52fc47f` and exercised eight catalog-to-order variants with payment gated. The browser screenshots, records and 27 passing tests are at draft PR #3 head `822836b`. Hosted verification is in [GitHub Actions](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46290133603). |
| Book shipping rates | Done in configuration. Reconciled under R4-3. | David ruled $7.99 standard per book and $14.99 priority for one book. At `822836b` and `37aa25f`, `scripts/store-functions/store-preview/shipping.mjs` carries 799 and 1499 cents. The checkout line itemizes mixed-cart shipping and keeps the total pending if a required rate is unset. |
| Gift box shipping and handling rate | Waiting on David | The named field `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` remains visibly unset. |
| Returns policy wording | Locked and verified on all three insertion points under R4-1. | David locked the wording on November 29 at 10:30 a.m. Central. Checkout follow-up `dfa22e5` applied it. R4-1 verified the checkout policy display, Store policy page and checkout confirmation at `d97c685`. See locked copy below. |
| NMI checkout and recurring Club path | Synthetic verification done under R4-4. Production work remains. | The checkout target is the week of November 30. The R4-4 record at `b8073db` has 27 passing tests and eight synthetic variants plus decline, failure and duplicate evidence. Checkout remains gated and credential-only activation is unproven. See remaining checkout dependencies below. |
| NMI merchant account and VAR under Eagle Vision Payments | Waiting on David | The Dustin Courageous LLC merchant account and VAR are pending. |
| Gateway credential entry | Waiting on David | David enters the approved merchant identifier and gateway credentials through the secure route after merchant setup. Account-backed gateway, tokenization and event contracts and test access remain pending. |
| Live payment switch | Waiting on David | David owns the activation decision. The switch remains gated. |
| Book One Amazon link | Waiting on David-side Q2 supply | The ASIN and URL slots are empty. |
| Book One listing and print configuration | Waiting on David-side Q2 supply | The KDP Bookshelf screenshots slot is empty. DT verified the interior at 39 pages. The KDP 39-page master print-configuration flag remains open. |
| 100 Book One copies on hand | Waiting on David-side Q2 supply | The 100-copy order and shipment confirmation slot is empty. The target is confirmed receipt by Thursday, December 3, 2026. |
| Physical white T-shirt sample approval | Waiting on David | Physical sample approval is pending. The catalog artwork is at `cb69da84`. |

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

## Checkout dependencies

R4-4 classified the remaining production code at `b8073db`. Engineering still needs the gated production Store route and build, production hosted fields, customer and shipping persistence, a durable order ledger, fulfillment integration, authenticated Club enrollment and plan mapping, atomic paid access, event provenance, reconciliation, renewals and cancellations. R4-4 added server-priced shipping validation at `9cb6459`. The production code work depends on David's fulfillment coverage and destination decisions, Club seat caps and entitlements, and the merchant-backed event and reconciliation contract.

T-shirt shipping remains unset. David supplies the shipping method and amount for `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS`. The gift box has its own pending field.

## David-only queue

- Supply the Book One ASIN and Amazon URL, KDP Bookshelf screenshots and the 100-copy order and shipment confirmation.
- Complete external signed-in and physical QR acceptance.
- Rule on the gift box shipping and handling rate and the T-shirt shipping method and amount.
- Confirm Store fulfillment destination and coverage and the Club plan seat caps and entitlements.
- Approve the physical white T-shirt sample.
- Give the Club merge decision after final readiness.
- Set up the Dustin Courageous LLC NMI merchant account and VAR under Eagle Vision Payments and enter the credentials through the secure route.
- Give the live payment switch decision after checkout readiness.
