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
