# Book One coloring check

The four PNGs are byte-for-byte copies of `club-app/public/activities/book1/digital-coloring-0{1..4}.png` at `e3eae4809fcd38f3c2d93047b9bf5b14068c307f` on `build/adventure-club-app`. They contain only black and white pixels. The preview serves these four public activity images and `engine.mjs`. It does not need a book file to color.

The original four-way flood fill left white pixels where a line tapers to a diagonal. An unrestricted eight-way fill crosses thin diagonal outlines, including the fir tree by the climbing wall. The engine labels each shape on the original raster and checks diagonal chains of small fragments up to 16 pixels apiece. A chain with one adjoining large shape belongs to that shape. Other large shapes stay independent. Separate enclosed highlights, ink, the outside margin and the invitation panel retain their boundaries. Repainting uses the same labels, even when the previous color was black.

## Reproduce

Use Python 3 with Playwright, Pillow, NumPy and SciPy, plus Chromium. The command uses system Chromium when available. Run from the repository root.

```sh
python scripts/reader-coloring/qa.py ../work/coloring/proof
```

For a staging build, set `READER_PREVIEW_URL` to its origin and run the following check. The harness loads the deployed module and sheets in a fresh browser context and makes no changes to accounts.

```sh
python scripts/reader-coloring/qa.py ../work/coloring/hosted \
  --module-url "$READER_PREVIEW_URL/coloring/engine.mjs"
```

The test checks the source hashes and clicks four locations per sheet in Chromium. For these isolated shapes, SciPy computes the expected eight-connected white pixels directly from the original. Every pixel of the canvas must match after each click, including all ink and pixels outside the shape. An edge pixel has at least one of its eight neighbors in black ink. The test also covers a scaled touch, repainting through a formerly missed pixel, a forbidden spill from the tree, clear, undo, redo and restoring saved colors.

With the referenced Git commit available locally and Node 24, the test also runs the original TypeScript in a second canvas and verifies the baseline pixel for pixel. Otherwise it uses the independent four-connected baseline and records `legacyRun: false`.

Review `comparison.png` for matched 10× detail views, `results.json` for click coordinates and counts, and `*-blank.png`, `*-prior.png`, `*-after.png` for full-resolution frames. The numbers cover the 16 tested shapes across all four sheets.
