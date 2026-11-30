# Book One page count

**CLOSED, re-verified.** The submitted print interior contains **39 pages**. The digital reader order contains **40 images**, including a separate front cover. The authoritative source is the committed [source preparation checkpoint][master]. It records the print master and its measured page count. The underlying PDF is kept private, and this verification used the source record's stated count.

```text
$ git show 2840e83ab26a2fc80cf62675dc9af32c7cc2f838:docs/book1/DIGITAL_EDITION_V04_SOURCE_PREPARATION.md
- Official submitted print master: `DC_Book1_KDP_Interior_FINAL_39_Pages_v04.pdf`.
- Source PDF: 39 pages, 621 x 630 points per page, 341,983,012 bytes.
- Official separately supplied front cover is reader page 1. Print back cover is book-detail/marketing-only, not a reader page.
- Final reader order has 40 pages: cover plus source PDF pages 1 through 39, unchanged.
```

```text
$ git show 5e5b97b9be7e69abe10f1c9f922bed505a4d9ad0:docs/launch/2026-11-29-round7-book-one-checkpoint.md
**CLOSED — the submitted print interior is 39 pages.**
```

| Record | Quoted wording | Disposition |
| --- | --- | --- |
| November 28 go-live list, as cited in the [Round 15 closure][r15] | “the go-live list claims Book One's interior at 40 pages” | Superseded for the print interior by the committed source record. The original go-live list remains a DAVID supply record gap. |
| [Digital reader plan][reader] | “37 raster pages” and “the 39-page KDP interior submitted for final publication” | The plan explicitly says the final master “supersedes the older 37-page production proof.” |
| [Book One activity source][activity] | “KDP interior PDF page 36 (39-page v04 master)” | Corroborates the final edition and count. |
| [Round 2 Q2 intake][r2], [Round 3 Q2 intake][r3], and [Round 4 Q2 intake][r4] | “The Round 1 H4 baseline is a 39-page interior verified on DT's side.” “Round 1 H4 recorded DT's verification of the 39-page interior.” “DT verified the interior at 39 pages.” | Corroborate the final interior and retain the KDP acceptance gate. |
| [Round 5 Q2 intake][r5], [Round 6 Q2 intake][r6], and [Round 7–14 Q2 intake][r14] | “Round 1 H4 records DT's verification of a 39-page interior.” “Round 1 H4 records DT's verification of the 39-page interior.” “Round 1 H4 recorded DT's verification of a 39-page interior.” | Carry the source count and the KDP evidence gap. |
| [Round 14 checkpoint][r14], [launch-gate inventory][r14inv], and [final record][r14close] | “The digital reader package is 40 images including the separate front cover.” “R14-3 confirmed the final 39-page master supersedes the earlier 37-page proof.” “Its recovered submitted print master is 39 pages.” | Same reconciliation as Round 15. |
| `main`, PR #2 and PR #3 product HTML and catalog sources | The current-head scan below returned no lines. | No page-count copy to correct on these lines. |

```text
$ git grep -n -i -E '(3[79]|40)[ -](interior |raster |PDF |print |reader )?(page|image)|pages.{0,15}(3[79]|40)' origin/main origin/club origin/store -- '*.html' '*catalog*' ':(exclude)docs/**'
(no matches; exit 1)
```

KDP acceptance, Amazon listing identity, Q2 delivery evidence, and physical stock are separate checkpoint fields under R16-4.

[master]: https://github.com/eaglevisiondigital/dustincourageous/blob/2840e83ab26a2fc80cf62675dc9af32c7cc2f838/docs/book1/DIGITAL_EDITION_V04_SOURCE_PREPARATION.md#L5-L11
[r15]: https://github.com/eaglevisiondigital/dustincourageous/blob/5e5b97b9be7e69abe10f1c9f922bed505a4d9ad0/docs/launch/2026-11-29-round7-book-one-checkpoint.md#book-one-page-count-closure
[reader]: https://github.com/eaglevisiondigital/dustincourageous/blob/ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2/club-app/DIGITAL_BOOK_READER.md
[activity]: https://github.com/eaglevisiondigital/dustincourageous/blob/ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2/docs/activity-zone/BOOK1_ACTIVITY_ZONE_FIRST_PLAYABLE.md
[r2]: https://github.com/eaglevisiondigital/dustincourageous/blob/948cf79ce582d8efac39fd20fdf03a8351baa768/docs/launch/2026-11-29-q2-intake-and-launch-gates.md
[r3]: https://github.com/eaglevisiondigital/dustincourageous/blob/ebdcd0c2364c4073ae87ae648d80b3723d8d9965/docs/launch/2026-11-29-q2-intake-and-launch-gates.md
[r4]: https://github.com/eaglevisiondigital/dustincourageous/blob/ab42875820ab618c93f4d6d9fedbb5fdf8e9192a/docs/launch/2026-11-29-round4-q2-intake-and-launch-gates.md
[r5]: https://github.com/eaglevisiondigital/dustincourageous/blob/a4fc5abf58a276bc82299978c35582054fec42d2/docs/launch/2026-11-29-round5-launch-week.md
[r6]: https://github.com/eaglevisiondigital/dustincourageous/blob/df61edb0fe13cfe3258c554e271d11aeb50c61a4/docs/launch/2026-11-29-round6-launch-week.md
[r14]: https://github.com/eaglevisiondigital/dustincourageous/blob/75b015e04e3043c81acbf5e473fd52e54ab6b533/docs/launch/2026-11-29-round7-book-one-checkpoint.md
[r14inv]: https://github.com/eaglevisiondigital/dustincourageous/blob/34f65eaa97c3e7f57784ce55fb983d04447175ed/docs/launch/2026-11-30-round14-launch-gate-inventory.md
[r14close]: https://github.com/eaglevisiondigital/dustincourageous/blob/9aceddb293eb063c7f739d532a2294f35ac4363c/docs/audits/round14-r14-6/README.md
