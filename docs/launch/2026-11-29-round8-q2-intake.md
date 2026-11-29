# Round 8 Q2 intake

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `round8/r8-5`.

On November 29, 2026, all three supply items were still outstanding. David owns their supply. The existing physical-receipt checkpoint is due by end of day Thursday, December 3, Central time. Q2 does not block checkout activation. Physical receipt confirmation governs claims that copies are on hand and fulfillment promises.

| Item | Arrival | ASIN / URL / evidence reference | Intake when supplied |
| --- | --- | --- | --- |
| Book One ASIN and Amazon URL | Not arrived | | Verify the supplied title, edition and ASIN against the target, then set and verify the Store's Book One link. |
| KDP Bookshelf screenshots | Not arrived | | Record edition, listing status, evidence reference and print settings. DT verified a 39-page interior in Round 1 H4. The 39-page master print-configuration flag remains open pending edition-specific KDP evidence. |
| 100-copy order and shipment confirmation | Not arrived | | Reconcile edition and counts, then record David's physical receipt confirmation in the canonical checkpoint when it arrives. |

## Executed evidence

The file inventory in the attachment, library, shared download and scratch directories returned one file:

```text
$ find /workspace/attachments /workspace/library-files /workspace/shared/downloads /workspace/scratch -type f -printf '%f\n'
engineer-bundle-dustin-round8-20261129.md
```

The inline previews in the request show Club screens and the Kids Home design reference. The Store source check at PR #3 head `9aa30f46883c246e3e45f574a2faff54dadef01c` returned this implementation match:

```text
9aa30f4:scripts/store-preview/store.mjs:51:    if (group === 'Book One') article.dataset.amazonUrl = '';
```

R8-3 owns the canonical checkpoint at `docs/launch/2026-11-29-round7-book-one-checkpoint.md`, inherited from R7-5 commit `93a572489ca6173c8c4ae00c0f7eddeda729be5d`. That record holds confirmation source, Central date/time received, physical count and evidence filing location. There is no new confirmation to enter.
