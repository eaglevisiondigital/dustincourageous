# Book One inventory checkpoint and Q2 intake

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `round10/r10-3`. Dates and deadlines use Central time.

## Round 10 checkpoint verification

**VERIFIED-ARMED.** The Round 9 finish summary for task `6b0c9178`, as reproduced in the Round 10 bundle, omits the checkpoint path, commit, and field read-back. GitHub returned `f4dd9a085f250ca33582a3c566ebd1e9bc9467b5` for `refs/heads/round9/r9-3`. The file at `docs/launch/2026-11-29-round7-book-one-checkpoint.md` on that commit supplies the following evidence.

| Requirement | Round 9 record read-back |
| --- | --- |
| On-hand intake fields | Confirmation source, confirmation date and time received (Central), edition or format, count ordered, count shipped, expected or actual delivery date, count physically confirmed, and evidence filing location and reference. All eight entries are blank. |
| Deadline flag | At 11:59 p.m. Central on December 3, the engineer records **Book One inventory unconfirmed** if evidence or physical receipt is missing, or **Book One inventory shortfall** if physical receipt establishes fewer than 100 copies. The log records status, Central check time, missing evidence or the shortfall, and follow-up owner. |
| Effect of the flag | On-hand claims and fulfillment promises remain gated. Checkout activation follows its own sequence. |
| Gift box shipping | `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` is an unset field owned by David. A gift-box cart holds at the shipping quote while the rate is unset. Any book component uses its own configured rate. |
| Merchant and VAR slip | If merchant and VAR setup slips past Wednesday, December 2, gated Store evidence, draft Club testing support, any supplied Q2 intake, and refreshed launch records carry on this week. Live payment activation carries forward. |

The Round 10 intake found only the engineer bundle in the attachment, library, download, and scratch folders. The confirmation fields remain empty. The existing Thursday procedure below meets the requested checkpoint structure. This commit records the Round 10 read-back and fresh gift-box hold check.

The gift-box hold check imported the shipping module from GitHub PR #3 head `9aa30f46883c246e3e45f574a2faff54dadef01c` and ran with no supplied configuration values.

```text
PASS STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS unset -> giftBoxPerBoxCents=null
PASS standard mixed cart -> book=799; box=null; total=null; status=pending_approval
PASS priority mixed cart -> book=1499; box=null; total=null; status=pending_approval
```

## Round 9 state verification

Round 8 task `6b0c8828` closed without itemizing the checkpoint in its finish summary. The Round 8 evidence on GitHub establishes it. The R8-3 audit README at `c18dd64b0bfa2436b9ac07eb09dab9a4179643ef` points to this file, armed by `18da2eeabbb06a7bf66c889a607ac0a4bf996699`. The R8-5 intake at `d25028c1215df9510c14fbe79b2cf6ca5bc79992` points to the same canonical record on the R8-3 branch. The copy inherited by R8-5 is the earlier R7-5 version at `93a572489ca6173c8c4ae00c0f7eddeda729be5d`, based on Store preview head `d44f29f45854418e9a706a7696d85b969cc641d6`.

The read-back at the R8-3 head confirmed empty fields for confirmation source, Central date and time received, edition or format, count ordered, count shipped, expected or actual delivery date, physical count, and evidence filing location and reference. It also confirmed the December 3 deadline, the stock and fulfillment flag, the gift-box rate hold, and the merchant/VAR slip rule. Round 9 retains those fields and makes Thursday's two outcomes explicit below.

## Thursday, December 3 checkpoint

**Current status — Awaiting David's order and shipment evidence and physical receipt confirmation.** David supplies the records and confirms the physical count. Engineering matches the Book One edition and quantities across the records, then records receipt below. The 100-copy checkpoint passes when David confirms physical receipt of at least 100 Book One copies by the end of Thursday, December 3. An order, shipment or estimated delivery is evidence of its own stage only.

| Field | Entry |
| --- | --- |
| Confirmation source | |
| Confirmation date and time received, Central | |
| Edition or format | |
| Count ordered | |
| Count shipped | |
| Expected or actual delivery date | |
| Count physically confirmed | |
| Evidence filing location and reference | |

This checkpoint is armed for Thursday, December 3, 2026 at 11:59 p.m. Central. At that time, enter **Book One inventory unconfirmed** in the checkpoint log if evidence or physical receipt is missing. Enter **Book One inventory shortfall** and the confirmed count and shortage if physical receipt is confirmed below 100 copies. Record which proof is missing, who owns the follow-up and when the count was checked. This flag gates claims that books are on hand and fulfillment promises. David owns physical count confirmation and the source evidence. The engineer records the flag and any follow-up. Checkout activation follows the merchant and gateway sequence independently.

| Checkpoint log | Entry |
| --- | --- |
| Status or flag | |
| Date and time checked, Central | |
| Missing evidence or confirmed shortfall | |
| Follow-up owner | |

## Thursday readiness

- **Confirmation arrives.** David supplies the 100-copy order and shipment evidence and confirms the physical receipt count. The engineer reconciles the edition and quantities, enters the confirmation source, date and time received, edition, order and shipment counts, delivery date, physical count, and evidence filing location and reference in the table above, then logs the outcome. A verified count of at least 100 by the deadline supports the claim that the books are on hand and clears the inventory hold on fulfillment promises. Checkout activation still follows the separate merchant and gateway sequence.
- **Confirmation is missing at 11:59 p.m. Central.** The engineer enters **Book One inventory unconfirmed** in the checkpoint log with the time checked, missing evidence, and David as follow-up owner. The outstanding David supply is the 100-copy order and shipment confirmation together with David's physical receipt confirmation. Claims that copies are on hand and fulfillment promises stay closed. Checkout activation follows its own gates. A verified count below 100 is logged as **Book One inventory shortfall**, with the confirmed count and shortage.

## Q2 intake

The Round 5 plan at `a4fc5abf58a276bc82299978c35582054fec42d2` and the Round 6 execution at `df61edb0fe13cfe3258c554e271d11aeb50c61a4` establish the intake sequence and empty starting slots. The Round 7 file inventory of attachments, library files, shared downloads and scratch returned only `engineer-bundle-dustin-round7-20261129.md`. The inline previews depict Club screens and the Kids Home reference. No supplied Amazon listing, KDP Bookshelf evidence, or order/shipment confirmation was present.

| Q2 item | Arrival | Named entry | Intake when David supplies it |
| --- | --- | --- | --- |
| Book One ASIN and Amazon URL | Awaiting David | ASIN ______ · Amazon URL ______ | Match the supplied target to the ASIN, title, format, cover and orderability. Set the verified link beside the purchase options in the Store's `#book-one` card, then verify the displayed link target and record the evidence. |
| KDP Bookshelf screenshots | Awaiting David | Listing verification ______ | Record the evidence reference, date, ASIN, title, edition, cover, publication status and print setup. Round 1 H4 recorded DT's verification of a 39-page interior. The 39-page master print-configuration flag remains open until the supplied edition-specific KDP evidence establishes setup and acceptance. |
| 100-copy order and shipment confirmation | Awaiting David | Checkpoint confirmation above | Match edition and quantities across the order and shipment records. Record the delivery date and the count David confirms in hand. |

Executed source check at the Store base:

```text
HEAD:scripts/store-preview/store.mjs:51:    if (group === 'Book One') article.dataset.amazonUrl = '';
HEAD:scripts/store-functions/store-preview/shipping.mjs:18:    giftBoxPerBoxCents: centsFromConfig(env('STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS')?.trim()),
```

The tracked Store and documentation scan for Amazon product links or a populated ASIN returned zero matches.

## Shipping and launch timing

`STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` remains **unset** and David owns the rate. A cart containing a gift box holds at the shipping quote if the field is unset when the activation sequence completes. A mixed cart keeps the configured book component and leaves the total pending until the gift box rate is supplied. The book rate never applies to the gift box.

If merchant and VAR setup slips past Wednesday, December 2, the week still delivers gated Store evidence, draft Club testing support, intake of Q2 evidence that arrives, and refreshed listing, inventory and launch gate records. Live payment activation carries forward.

The focused local shipping check with unset configuration returned:

```text
PASS STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS unset -> giftBoxPerBoxCents=null
PASS standard mixed cart {"status":"pending_approval","method":"Standard book shipping + Gift Box shipping and handling","handlingAndShippingCents":null,"components":[{"method":"Standard book shipping","cents":799},{"method":"Gift Box shipping and handling","cents":null}]}
PASS priority mixed cart {"status":"pending_approval","method":"Priority book shipping + Gift Box shipping and handling","handlingAndShippingCents":null,"components":[{"method":"Priority book shipping","cents":1499},{"method":"Gift Box shipping and handling","cents":null}]}
```

Store `npm test` at the same base returned:

```text
✔ shipping fields follow the book ruling and leave the gift box rate unset (0.327449ms)
✔ shipping quotes distinguish book rates from pending box shipping (1.72719ms)
ℹ tests 28
ℹ pass 28
ℹ fail 0
```
