# Dustin Courageous Q2 intake and launch gates

November 29, 2026 (Central time). Repository `eaglevisiondigital/dustincourageous`. This records the engineer bundle's rulings and the available Round 1 repository evidence. The named November 28 source, `~/workspace/your_files/dustin-courageous-go-live-list-20261128.md`, was unavailable in the workspace. The inventory covers the gates identified by the available sources. Its completeness against the November 28 list remains unverified.

## Q2 intake

David supplies the three items below. The Round 2 implementation proceeds while they are pending.

| Item | Destination | Verification on arrival |
| --- | --- | --- |
| Book One ASIN and Amazon URL | Amazon link target in the store catalog's Book One card, `#book-one` in `scripts/store-preview/store.mjs` at Round 1 store head `cb69da84`. Record the ASIN and edition in the listing-verification entry below. | Confirm that the URL resolves to the supplied Amazon ASIN and that the listing's title, edition or format, cover, and orderability match David's evidence. If the URL and ASIN disagree, leave the link unset pending reconciliation. |
| KDP Bookshelf screenshots | Book One listing-verification entry below. | Match the title, edition, ASIN and publication status to the listing. Check for evidence of the 39-page master and its edition-specific KDP print configuration. The Round 1 H4 baseline is a 39-page interior verified on DT's side. Keep the KDP print-config flag open if the screenshots do not establish the setup and its acceptance for the applicable edition. |
| 100-copy order and shipment confirmation | Book One on-hand inventory entry below. | Match the edition and quantity across the order and shipment records. Record the expected or actual delivery date against Thursday, December 3, 2026. Mark on hand after receipt and a count of 100 copies are confirmed. |

**Book One listing verification** — Awaiting Q2. Record ASIN, Amazon URL, edition, title and cover match, KDP publication status, print configuration evidence, verification date, and evidence reference.

**Book One on-hand inventory** — Awaiting Q2. Record edition, quantity ordered, quantity shipped, expected or actual delivery date, quantity received, and evidence reference.

## Launch gate inventory

| Gate | State | Evidence or pending decision |
| --- | --- | --- |
| Public site production hold | In flight under R2-2 | The bundle identifies `main` at `57b37be` as serving the marketing site. PR #2's Round 1 hold commit `65f54bbf` is the starting evidence. R2-2 verifies the production and preview contexts at the new head. |
| Club merge readiness | In flight under R2-2 | Close the readiness record on draft PR #2 and retain check output and the new head. |
| Club merge | Waiting on David | David authorizes the merge after R2-2 verification. |
| Club shared visual template and family uniformity | In flight under R2-1 and R2-5 | Round 1 checkpoint `2930113` records a shared template and preview. R2-1 owns the consistency changes. R2-5 starts at the R2-1 head and records per-surface results. |
| Q1 original reference-file verification | Waiting on original image files | The bundle provides 28 expected digests. Receipt requires matching hashes from the original image bytes. |
| Scripture Scramble and picture-puzzle game surface | Waiting on David | The cream-versus-navy decision remains open. R2-1 and R2-5 preserve the game surface. |
| Signed-in two-family desktop/mobile and physical QR acceptance | Open in repository baseline | The November 27 checkpoint `2930113` recorded these as pending external verification. Family screenshot verification is tracked under R2-1 and R2-5. |
| Store catalog prices and selling entity | Done as a ruling | The November 29 bundle identifies the seller as Dustin Courageous LLC, DBA Dustin Courageous, and sets the gift box at $69.99 plus shipping and handling, Club tiers at $9.99 / $19.99 / $49 monthly, and kids/adult shirts at $19.99 / $25. Round 1 store head `cb69da84` records those catalog prices and approved gift box contents. R2-3 owns preview implementation and walkthrough evidence. |
| Store preview, checkout and synthetic order records | In flight under R2-3 | Draft PR #3 starts at `cb69da84`. R2-3 records the gated payment step for Book One, gift box, Club tier, and T-shirt. |
| Book shipping rates | Done as a ruling | November 29 ruling sets $7.99 standard shipping per book and $14.99 priority for one book. Configuration and verification belong to R2-3 and R2-4. |
| Gift box shipping and handling rate | Waiting on David | R2-3 and R2-4 keep the named configuration field unset pending David's rate. |
| Returns policy wording | Waiting on David | David is locking the wording. R2-4 owns the `[RETURNS_POLICY_TEXT]` insertion points in checkout, the policy page and order confirmation. |
| NMI checkout and recurring Club path | In flight under R2-4 | R2-4 owns synthetic tokenized checkout, paid-state failure handling, duplicate prevention, and the activation checklist. |
| NMI merchant account and VAR under Eagle Vision Payments | Waiting on David | The bundle records that the merchant account and VAR are pending. David owns merchant setup before credential entry. |
| Gateway credential entry | Waiting on David | David enters merchant identifiers and credentials through the secure route named by R2-4. |
| Live payment switch | Waiting on David | David owns the activation decision and switch in the R2-4 checklist. The project remains payment-gated during Round 2. |
| Book One Amazon link | Pending David-side Q2 supply | Intake uses the supplied ASIN and URL to verify and populate the store's Book One link target. |
| Book One listing and print configuration | Pending David-side Q2 supply | DT's Round 1 H4 baseline verified the 39-page interior. The KDP 39-page master print-config flag stays open pending listing and configuration evidence. |
| 100 Book One copies on hand | Pending David-side Q2 supply | Intake uses David's order/shipment evidence to verify the target and confirm receipt against December 3. |
| Physical white T-shirt sample approval | Waiting on David | The November 29 bundle carries the approval forward unchanged. Round 1 catalog artwork at `cb69da84` is already present. |

Repository evidence: [production baseline](https://github.com/eaglevisiondigital/dustincourageous/commit/57b37be), [Club template checkpoint](https://github.com/eaglevisiondigital/dustincourageous/commit/2930113), [Club draft PR #2](https://github.com/eaglevisiondigital/dustincourageous/pull/2), [Round 1 production hold](https://github.com/eaglevisiondigital/dustincourageous/commit/65f54bbf), [store draft PR #3](https://github.com/eaglevisiondigital/dustincourageous/pull/3), [Round 1 store catalog](https://github.com/eaglevisiondigital/dustincourageous/commit/cb69da84).
