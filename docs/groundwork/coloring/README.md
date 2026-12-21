# Book One digital fill record

The [reader fix](https://github.com/eaglevisiondigital/dustincourageous/commit/5d58efca35765d9e32be79bba1c3e5f98a371b00) starts at [PR #15 head 2fe1b1c](https://github.com/eaglevisiondigital/dustincourageous/tree/2fe1b1c). The change joins 114 separate patches of white paper to 23 details. Each tap now covers all the pieces listed for that shape. No ink, cover, interior, logo, shield, QR code or source artwork changed.

## Results by page

A **pass** here covers the digital reader and the numbered regions. A region is one patch of paper connected along its pixel edges after the approved sheet's contour stops are applied. One shape can have several such patches. A tap should fill them all. Colors differ between targets so a spill cannot hide in a neighboring fill. The white outer margin and invitation panel stay protected.

| Page | Digital fill | Shapes | Regions | Paintable pixels | Missed at 2fe1b1c | Missed now | Outside changes | Tests |
|---|---|---:|---:|---:|---:|---:|---:|---|
| 1. When I Am Afraid, I Choose Faith! | PASS | 222 | 303 | 1,196,120 | 235 | 0 | 0 | [Shapes](01-inventory.csv) · [Regions](01-components.csv) |
| 2. No Fear Here! Climbing Wall | PASS | 526 | 758 | 1,193,384 | 66 | 0 | 0 | [Shapes](02-inventory.csv) · [Regions](02-components.csv) |
| 3. We Always Win in Christ! | PASS | 226 | 411 | 1,215,901 | 214 | 0 | 0 | [Shapes](03-inventory.csv) · [Regions](03-components.csv) |
| 4. God Is in Me! | PASS | 249 | 273 | 1,144,375 | 20 | 0 | 0 | [Shapes](04-inventory.csv) · [Regions](04-components.csv) |

The older pass on PR #15 left 535 pixels white when given the same 1,223 taps. The corrected reader filled all 4,749,780 target pixels in 1,745 regions. No source pixel outside the numbered targets changed. This tests the separation documented here. An independent art review of each edge remains unproven.

## Paired frames

The same tap coordinates and colors were used before and after. Full size means one source pixel per output pixel. At 200% each source pixel occupies a two by two block. Both are lossless PNGs. These bright test colors identify individual regions for review. Keep them separate from store imagery.

| Page | Full size | Before | After | 200% | Before | After |
|---|---|---|---|---|---|---|
| 1 | 1426 × 1102 | [100%](01-before-100.png) | [100%](01-after-100.png) | 2852 × 2204 | [200%](01-before-200.png) | [200%](01-after-200.png) |
| 2 | 1102 × 1426 | [100%](02-before-100.png) | [100%](02-after-100.png) | 2204 × 2852 | [200%](02-before-200.png) | [200%](02-after-200.png) |
| 3 | 1102 × 1426 | [100%](03-before-100.png) | [100%](03-after-100.png) | 2204 × 2852 | [200%](03-before-200.png) | [200%](03-after-200.png) |
| 4 | 1426 × 1102 | [100%](04-before-100.png) | [100%](04-after-100.png) | 2852 × 2204 | [200%](04-before-200.png) | [200%](04-after-200.png) |

## Where the dots were

| Page | Detail | Saved ID | Tap x, y | Regions | Previously missed pixels |
|---|---|---:|---|---:|---:|
| 1 | Right emphasis stroke | 61 | 1170, 130 | 5 | 2 |
| 1 | Left emphasis stroke | 72 | 413, 167 | 2 | 2 |
| 1 | Gap behind pillow | 105 | 1254, 439 | 3 | 1 |
| 1 | Bed rail shading | 148 | 1311, 618 | 10 | 10 |
| 1 | Bedpost shadow | 178 | 1279, 677 | 7 | 99 |
| 1 | Bed shadow hatching | 226 | 786, 770 | 17 | 56 |
| 1 | Boot shadow hatching | 308 | 372, 936 | 5 | 60 |
| 1 | Gap in H of HERE | 348 | 796, 1024 | 4 | 5 |
| 2 | Underline beneath HERE | 161 | 428, 598 | 2 | 1 |
| 2 | Collar highlight below ear | 223 | 235, 787 | 5 | 8 |
| 2 | Wing shading behind ear | 469 | 710, 1145 | 5 | 4 |
| 2 | Rear foot hatching | 530 | 806, 1186 | 9 | 15 |
| 2 | Shading below cheek | 569 | 634, 1205 | 14 | 9 |
| 2 | Hatching beside tongue | 664 | 515, 1243 | 14 | 29 |
| 3 | Gap between W and A | 2 | 652, 767 | 17 | 6 |
| 3 | Raised boot tread | 246 | 567, 968 | 47 | 190 |
| 3 | Hatching at elbow | 397 | 794, 1211 | 5 | 3 |
| 3 | Hatching above cuff | 410 | 630, 1228 | 13 | 15 |
| 4 | Sky between hair spikes | 2 | 713, 367 | 3 | 1 |
| 4 | Foliage around right pine | 65515 | 1075, 701 | 3 | 12 |
| 4 | Shrub by the verse | 65517 | 834, 847 | 2 | 1 |
| 4 | Near bank shrub | 65516 | 858, 896 | 2 | 4 |
| 4 | Rock on near bank and ground between leaves | 65521 | 693, 981 | 3 | 2 |

Each inventory numbers the shapes in tap order. The location describes the area of the picture. Use the saved ID and zero-based x and y from the top left to identify the exact target. The color field is the test color. The edge count includes pixels sharing a side with ink. For every region the components file gives a seed, area, new owner ID and previous PR #15 ID. The [fragment record](../../../scripts/reader-coloring/islands.csv) lists every change. A saved main shape now owns its former fragments. Any separate old color on a joined fragment is superseded, including when the main shape is blank.

## What each original build does

The branches use the same four digital PNGs. The reader and Club use different fill code. These counts include all original Club targets, including areas that the reader protects. A Club target can both cross a boundary and fill only part of one of the shapes it touches.

| Page | PR #13 targets | PR #15 before | Original Club targets | Protected in reader | Incomplete | Cross a boundary | Club verdict |
|---|---:|---:|---:|---:|---:|---:|---|
| 1 | [233](01-reader-original.csv) | 246 | [367](01-club-original.csv) | 78 | 104 | 3 | FAIL |
| 2 | [540](02-reader-original.csv) | 559 | [810](02-club-original.csv) | 74 | 307 | 2 | FAIL |
| 3 | [269](03-reader-original.csv) | 276 | [485](03-club-original.csv) | 81 | 232 | 4 | FAIL |
| 4 | [212](04-reader-original.csv) | 256 | [302](04-club-original.csv) | 73 | 35 | 1 | FAIL |

The original Club engine crosses these boundaries. The Club files list every partial fill and every affected reader ID, including protected ID 0.

1. **When I Am Afraid, I Choose Faith!** Club targets 2, 89 and 126 cross boundaries in the bedroom, window and hood.
2. **No Fear Here! Climbing Wall** Club targets 2 and 196 cross boundaries at the sky, wall and trees.
3. **We Always Win in Christ!** Club targets 106, 158, 199 and 301 cross the sleeve, shorts and boots.
4. **God Is in Me!** Club target 2 crosses the skyline, landscape and lettering.

The [Club engine](https://github.com/eaglevisiondigital/dustincourageous/blob/e3eae48/club-app/src/lib/digitalColoring.ts) ran against a blank copy of each digital original. The test ran the function with its TypeScript annotations removed. It colored each untouched white component once, then compared ownership with the corrected reader. This covers the initial fill behavior. It does not test an authenticated Club session. No Club branch update or deployment was made.

## How to check the record

1. The reference starts with the PR #15 separation at 2fe1b1c. A separate union of horizontally and vertically adjacent white pixels checks the component list against that map, respecting the existing stop edges. The 114 reviewed fragments are the only changes to ownership. The reference shares the earlier contour decisions. It cannot certify that every artistic decision matches David’s intent.
2. The before and after engines ran with the same decoded input in V8 using pixel buffers in place of the canvas. Each new fill was compared with the entire expected frame. The test also checked save restoration, repaint, undo, redo and the two PNG sizes. The frame pairs show the actual fill results with the earlier missed pixels left visible in the before frames.
3. [Chromium verification](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/50720451394) clicked every numbered shape, checked the whole canvas after every click and matched the browser captures at both scales. Run `python -B scripts/reader-coloring/qa.py reader-evidence/coloring --compare-pr13` from the repository root with PR #13 available locally. The [setup instructions](../../../scripts/reader-coloring/README.md) describe the dependencies. The earlier 46 checks remain in place.

## Source resolution

The original reader PNGs match the Club files byte for byte. They have no stated physical density. The supplied complete-set PDF contains four images at about 140 pixels per inch at page size. **Original 300 DPI quality is unproven for all four pages.** The review PNGs carry a 300 DPI print setting. A setting or an enlarged view cannot add source detail. No approved art was redrawn, mirrored or resampled for the app. Print sign-off requires approved full-resolution masters.
