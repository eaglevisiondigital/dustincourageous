# Book One coloring comparisons

**46 fills passed on four original sheets.** Chromium checked 1,102,533 target pixels. No target pixels were missed and no pixels outside a target changed.

![Matched details of the pillow, first E in HERE, cuff and F in FEAR](comparison.png)

## Full-resolution captures

For each pair we started with the same blank sheet and tapped the same point with the same color. **Before** runs the engine at [PR #13’s head](https://github.com/eaglevisiondigital/dustincourageous/commit/77c20db5093504c593425e6260263c59e10d2fe5). **After** runs the corrected engine. The counts below measure paint outside the intended shape for that one tap. **More fills** shows adjacent regions painted separately.

| Sheet and test point | Outside before | Outside after | Native PNGs |
|---|---:|---:|---|
| 1 · When I Am Afraid, I Choose Faith! · Pillow (1066, 380) | 665,083 | 0 | [Before](01-when-i-am-afraid-i-choose-faith-before.png) · [After](01-when-i-am-afraid-i-choose-faith-after.png) · [More fills](01-when-i-am-afraid-i-choose-faith-regions.png) |
| 2 · No Fear Here! Climbing Wall · First E in HERE (230, 515) | 732,469 | 0 | [Before](02-no-fear-here-climbing-wall-before.png) · [After](02-no-fear-here-climbing-wall-after.png) · [More fills](02-no-fear-here-climbing-wall-regions.png) |
| 3 · We Always Win in Christ! · Sleeve cuff (250, 611) | 23,326 | 0 | [Before](03-we-always-win-in-christ-before.png) · [After](03-we-always-win-in-christ-after.png) · [More fills](03-we-always-win-in-christ-regions.png) |
| 4 · God Is in Me! · F in FEAR (566, 1005) | 771,563 | 0 | [Before](04-god-is-in-me-before.png) · [After](04-god-is-in-me-after.png) · [More fills](04-god-is-in-me-regions.png) |

Sheets 1 and 4 measure 1426 × 1102. Sheets 2 and 3 measure 1102 × 1426. The four original PNGs, ink, outside margins and invitation panels are unchanged.

The outlines had gaps through which a fill could enter adjacent shapes. The fill now stops at invisible boundaries between pixels. Four isolated tips totaling eight pixels follow their adjoining highlights. Old saves recorded one color per region without the tap location. The largest piece of a split region keeps its previous color. The buyer can recolor the smaller pieces independently.

[Reproduce the checks](../../../scripts/reader-coloring/README.md) · [Reader and device verification](../../reader-preview.md)
