# Dustin Courageous Q2 intake and launch gates

November 29, 2026 (Central time). Repository `eaglevisiondigital/dustincourageous`. This inventory carries forward the Round 2 checklist at `948cf79` and records the state at the start of Round 3. The November 28 master go-live list remains unavailable in this workspace, so coverage is based on the supplied bundles and the repository evidence below.

## Q2 intake

David owns the three Q2 supplies. The workspace attachments contain the Round 3 bundle only. None of the three Q2 items has arrived, and Round 3 proceeds while they are pending.

| Item | Arrival state | Destination | Verification on arrival |
| --- | --- | --- | --- |
| Book One ASIN and Amazon URL | Awaiting David | The Amazon link target in the Book One card, `#book-one`, constructed by `renderCatalog()` in `scripts/store-preview/store.mjs` at PR #3 head `5008071`. That card currently has no Amazon link. Place the verified target in the card's content alongside its purchase options, and record the ASIN and edition in the listing entry below. | Confirm the URL resolves to the supplied ASIN and the title, edition or format, cover, and orderability match David's evidence. Leave the link unset if the URL and ASIN disagree. |
| KDP Bookshelf screenshots | Awaiting David | Book One listing-verification entry below. | Match the title, edition, ASIN, and publication status to the listing. Verify evidence of the 39-page master and its edition-specific KDP print configuration. Keep the print-config flag open until evidence establishes setup and acceptance for the applicable edition. |
| 100-copy order and shipment confirmation | Awaiting David | Book One on-hand inventory entry below. | Match the edition and quantity across order and shipment records. Record expected or actual delivery against Thursday, December 3, 2026. Mark on hand after receipt and a count of 100 copies are confirmed. |

**Book One listing verification** — Awaiting Q2. Record ASIN, Amazon URL, edition, title and cover match, KDP publication status, print configuration evidence, verification date, and evidence reference. Round 1 H4 recorded DT's verification of the 39-page interior. The KDP 39-page master print-config flag remains open.

**Book One on-hand inventory** — Awaiting Q2. Record edition, quantity ordered, quantity shipped, expected or actual delivery date, quantity received, and evidence reference.

## Launch gate inventory

| Gate | State | Evidence or pending decision |
| --- | --- | --- |
| Public marketing site production hold | Done at Round 2 close. R3-2 rechecks. | Main is `57b37be` and serves the public marketing site per the Round 3 bundle. Draft PR #2 holds the Club production safeguard at `1901cf9`. R3-2 verifies the publish directory and deploy contexts. |
| Club merge readiness | In flight under R3-2 | Draft PR #2 was mergeable at Round 2 close with both CI jobs passing, including 348 tests, as recorded in the bundle. R3-2 closes or verifies each readiness item on the current head. |
| Club merge | Waiting on David | David authorizes the merge. PR #2 remains draft during Round 3. |
| Club shared visual template and family uniformity | In flight under R3-1 and R3-5 | Round 2 branch heads `eca794f` and `6822a1a` record the prior browser passes. R3-1 verifies and finishes the Family Hub consistency items. R3-5 follows the R3-1 head and verifies per surface. |
| Q1 design references | Supplied as inline reference evidence | The approved Home standard and Sally and Walker Family Hub references guide R3-1 and R3-5. Round 3 uses the 28-name manifest and count for receipt. Image hashes are outside the receipt requirement. |
| Scripture Scramble and picture puzzle surface | Implemented and verified | David ruled on November 29 that both games use the navy card system. R3-1 applied the shared template at `4e6c73a`, and R3-5 verified both games on desktop and mobile at `fe0931c`. |
| Signed-in two-family desktop/mobile and physical QR acceptance | Waiting on David for external acceptance | The November 27 checkpoint `2930113` recorded these as pending. R3-1 and R3-5 own the Round 3 visual passes. |
| Store catalog prices and selling entity | Done as a ruling. R3-3 verifies the preview. | Dustin Courageous LLC, DBA Dustin Courageous. Gift box $69.99 plus shipping and handling. Club tiers $9.99 child, $19.99 family, and $49 ministry/homeschool monthly. T-shirts $19.99 kids and $25 adult. Round 1 catalog evidence is at `cb69da84`. |
| Store preview, checkout and synthetic order records | In flight under R3-3 | Draft PR #3 is at `5008071` with six unit tests and eight hosted catalog-to-order walkthroughs per the Round 2 close. R3-3 records current gated walkthroughs by product type. |
| Book shipping rates | Done in PR #3 configuration | The November 29 ruling set $7.99 standard per book and $14.99 priority for one book. At `5008071`, `scripts/store-functions/store-preview/shipping.mjs` sets 799 and 1499 cents and multiplies by book quantity. Round 2 records the resulting $14.99 per-book multi-book priority assumption. R3-3 and R3-4 reverify. |
| Gift box shipping and handling rate | Waiting on David | `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` remains unset at the Round 2 close. R3-3 and R3-4 preserve the field while David supplies the rate. |
| Returns policy wording | Locked, inserted and verified on R3-4 | David approved the exact text on November 29. R3-4 verified the literal copy in checkout, the Store policy page, and new synthetic order confirmations at `37aa25f`. |
| NMI checkout and recurring Club path | In flight under R3-4 | Round 2 head `b58f36f` records the tokenized synthetic path and the open credential-only activation gap. R3-4 owns the code-gap inventory, test evidence, and activation checklist. |
| NMI merchant account and VAR under Eagle Vision Payments | Waiting on David | David owns merchant account and VAR setup for Dustin Courageous LLC. |
| Gateway credential entry | Waiting on David | David enters the approved merchant identifier and NMI credentials via the secure route recorded in the R3-4 checklist. |
| Live payment switch | Waiting on David | David owns the activation decision and switch recorded in the R3-4 checklist. Payment stays gated during Round 3. |
| Book One Amazon link | Awaiting David-side Q2 supply | Use the ASIN and URL to verify and populate the Book One card as described in the intake checklist. |
| Book One listing and print configuration | Awaiting David-side Q2 supply | The 39-page interior is verified on DT's side. The KDP print-config flag remains open pending the listing and print configuration evidence. |
| 100 Book One copies on hand | Awaiting David-side Q2 supply | Verify the order and shipment evidence against the December 3 target, then confirm receipt and count. |
| Physical white T-shirt sample approval | Waiting on David | The approval remains pending. Round 1 catalog artwork is present at `cb69da84`. |

Repository evidence. [Production baseline](https://github.com/eaglevisiondigital/dustincourageous/commit/57b37be) · [Club template checkpoint](https://github.com/eaglevisiondigital/dustincourageous/commit/2930113) · [Club draft PR #2](https://github.com/eaglevisiondigital/dustincourageous/pull/2) · [Club safeguard commit](https://github.com/eaglevisiondigital/dustincourageous/commit/1901cf9) · [Store draft PR #3](https://github.com/eaglevisiondigital/dustincourageous/pull/3) · [Store shipping configuration](https://github.com/eaglevisiondigital/dustincourageous/blob/5008071c9785f25c2c2807f32e35d26df84289de/scripts/store-functions/store-preview/shipping.mjs) · [Round 2 checkout evidence](https://github.com/eaglevisiondigital/dustincourageous/blob/b58f36f3c194e1282bc3f336e11a220aac817ee3/docs/round2-nmi-checkout.md)
