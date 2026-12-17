# Book One coloring check

The four PNGs are byte-for-byte copies of `club-app/public/activities/book1/digital-coloring-0{1..4}.png` at `e3eae4809fcd38f3c2d93047b9bf5b14068c307f` on `build/adventure-club-app`. They contain only black and white pixels. The preview serves these four public activity images and `engine.mjs`. It does not need a book file to color.

The original four-way flood fill left white pixels where a line tapers to a diagonal. An unrestricted eight-way fill crosses thin diagonal outlines, including the fir tree by the climbing wall. The engine labels each shape on the original raster and checks diagonal chains of small fragments up to 16 pixels apiece. A chain with one adjoining large shape belongs to that shape. Other large shapes stay independent. Separate enclosed highlights, ink, the outside margin and the invitation panel retain their boundaries. Repainting uses the same labels, even when the previous color was black.

## Open contours and saved work

The four-way search could still flood visually separate shapes through gaps in the artwork. The [new comparisons](../../docs/evidence/reader-spills/README.md) show this against PR #13 itself. `boundaries.mjs` marks only the edges between neighboring pixels along the gaps. The engine also blocks diagonal fragment joins at those edges. Both sides remain paintable. Coordinates belong to these four exact PNGs and must be reviewed if the source changes.

After splitting a region, its largest piece keeps the old ID because the original saves have no tap coordinates. Other pieces receive new IDs. Four tiny highlight fragments now inherit the color of the adjoining highlight.

## Reproduce

Use Python 3 with Playwright, Pillow, NumPy and SciPy, plus Chromium. The command uses system Chromium when available. Run from the repository root.

```sh
python -B scripts/reader-coloring/qa.py ../work/coloring/proof --compare-pr13
```

For a staging build, set `READER_PREVIEW_URL` to its origin and run the following check. The harness loads the deployed module and sheets in a fresh browser context and makes no changes to accounts.

```sh
python -B scripts/reader-coloring/qa.py ../work/coloring/hosted \
  --module-url "$READER_PREVIEW_URL/coloring/engine.mjs"
```

The original 16 tests check the source hashes and click four locations per sheet in Chromium. For these isolated shapes, SciPy computes the expected eight-connected white pixels directly from the original. Every pixel of the canvas must match after each click, including all ink and pixels outside the shape. An edge pixel has at least one of its eight neighbors in black ink. The test also covers a scaled touch, repainting through a formerly missed pixel, a forbidden spill from the tree, clear, undo, redo and restoring saved colors.

With the referenced Git commit available locally and Node 24, the test also runs the original TypeScript in a second canvas and verifies the baseline pixel for pixel. Otherwise it uses the independent four-connected baseline and records `legacyRun: false`.

Review `comparison.png` for matched 10× detail views, `results.json` for click coordinates and counts, and `*-blank.png`, `*-prior.png`, `*-after.png` for full-resolution frames. The numbers cover the 16 tested shapes across all four sheets.

## Read the new spill checks

`spills.py` adds 30 taps. Each color in the reviewed `*-regions.png` frames identifies one expected region. Those frames were prepared independently with SciPy by labeling a doubled grid of white pixels and their unblocked connecting edges, then checking the shapes visually. The test compares the entire Chromium canvas after each tap and checks undo, redo, restoration and erasing. The frames are test data and stay outside the reader build.

With `--compare-pr13`, Git must have commit `77c20db5093504c593425e6260263c59e10d2fe5`. Supply a separate checkout path after the flag if needed. The test runs that exact engine against the same sheets, compares every saved region ID and records before and after PNGs under `spills/`. Omit the flag in shallow clones without the old commit to run the fixed-engine checks alone. See `pages[].contours` in `results.json` for spill measurements. The older four-neighbor comparison is separate.
