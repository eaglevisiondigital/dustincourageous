# Book One inventory checkpoint and Q2 intake

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `round7/r7-5`. Prepared Sunday, November 29, 2026, from the Store preview head `d44f29f45854418e9a706a7696d85b969cc641d6`. Armed for Round 8 on branch `round8/r8-3` from the original checkpoint at `93a572489ca6173c8c4ae00c0f7eddeda729be5d`. Dates and deadlines use Central time.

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
