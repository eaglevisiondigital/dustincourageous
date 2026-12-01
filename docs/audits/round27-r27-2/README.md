FORM EXECUTE · repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `codex/r27-2` from verified `main 57b37be469569b909095172de0cd5bc392a755b8`.

# Round 27 handoff R27-2

**FIXED ON EVIDENCE** on `codex/r27-2`. The rendered Kid Adventure Home shows the original Faith, Courage and Victory shields and labels directly on its navy background. At normal scale each outline is clean and the rectangle, rocky scene texture and visible fringe are gone. The isolated Club preview rendered code commit `3982f831b6d0ce2529060aac1676188be60882c8` at `http://127.0.0.1:44327/`. The fix is available for integration from this branch. [Desktop shield section](screenshots/after-1440.png) · [Mobile shield section](screenshots/after-390.png)

## Source and landing

Round 26 closed **NOT FIXED** and supplied a portable patch and detached rendered candidate `3ac4939887867106efba3e5d0c57b2f5091f0ae7`, tree `9498044f44f888e9e8900aa4e329963fc15e9ea2`. R27-1 established that `main` has no Club renderer and that exact PR #2 code revision `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2` descends from `main`. The lane was created at `57b37be469569b909095172de0cd5bc392a755b8` and fast-forwarded inside its isolated worktree with `git reset --keep ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2` before applying the staged patch. `git merge-base 57b37be ade4bb83` returned `57b37be469569b909095172de0cd5bc392a755b8`. [Round 27 foundation](https://github.com/eaglevisiondigital/dustincourageous/blob/8d601c54a448cc86037c2f2e92c92f3f41fd9cf4/docs/audits/round27-r27-1/README.md) · [Round 26 handoff](https://github.com/eaglevisiondigital/dustincourageous/blob/910003a73650643826038015011187e84d793a78/docs/audits/round26-r26-2/README.md)

The old asset is `club-app/public/assets/approved-ui/faith-courage-victory.webp`, 324 × 122 native pixels. The source search `git grep -n -F 'faith-courage-victory.webp' <candidate> -- '*.html' '*.ts' '*.tsx' '*.js' '*.css' '*.json'` returned exactly one rendering site on each upstream Club head.

```text
ade4bb83:club-app/src/App.tsx:913:                    <img className="dc-approved-motto" src="/assets/approved-ui/faith-courage-victory.webp" alt="Faith. Courage. Victory." />
29301138:club-app/src/App.tsx:905:                    <img className="dc-approved-motto" src="/assets/approved-ui/faith-courage-victory.webp" alt="Faith. Courage. Victory." />
```

`FamilyPortal` renders this section once in the shared `dc-global-v1` Kid Adventure Home. All child profiles in that template use the same shield strip. The three separate 108 × 122 PNGs use the staged hand-traced alpha masks from the original composite with the existing cross, mountain and crown artwork, colors and labels in the same order. The shared JSX and shield-specific grid preserve the position and footprint. The original source image is retained for verification. [Patch provenance](https://github.com/eaglevisiondigital/dustincourageous/blob/910003a73650643826038015011187e84d793a78/docs/audits/round26-r26-2/shield-icons.patch) · [Source and diff output](source.log)

`sha256sum` returned `e8109a9a7e8a62609e41c22596f2c92bbba5961fb3c6470be3d2e84bbd30b7ce` for the carried patch. `git apply --check` and `git apply --index` succeeded, `git diff --cached --check` exited 0 and `git write-tree` returned `9498044f44f888e9e8900aa4e329963fc15e9ea2`, the staged candidate tree. `git diff-tree --no-commit-id --name-status -r 3982f83` returned three PNGs, `club-app/src/App.tsx`, `club-app/src/approved-skin.css` and the existing `club-app/tests/approvedSkin.test.mjs`. The app changes affect the shared shield section alone. The documentation commit adds evidence and the build-state entry. [Source and diff output](source.log)

## Rendered proof and regression

The browser harness exercised the actual built template at desktop and mobile sizes. Its three synthetic profiles exercised the position, visible art and accessible name order. The comparator preview `http://127.0.0.1:44326/` served exact PR #2 code. The local after preview `http://127.0.0.1:44327/` served the code commit above. The browser route supplied synthetic Auth and household fixtures and local art. Both rendered profile runs reported zero page errors and `external requests blocked=[]`. Screenshots show only the shield region or hero with the synthetic greeting. [Capture harness](shield-preview.cjs) · [Browser action and output](browser.log)

| Viewport | PR #2 original | Fixed detail | Fixed hero context |
| --- | --- | --- | --- |
| 1440 × 960 | [Desktop](screenshots/before-1440.png) | [Desktop](screenshots/after-1440.png) | [Desktop](screenshots/after-1440-hero.png) |
| 390 × 844 | [Mobile](screenshots/before-390.png) | [Mobile](screenshots/after-390.png) | [Mobile](screenshots/after-390-hero.png) |

`NODE_PATH=<scratch>/render-tools/node_modules node docs/audits/round27-r27-2/shield-preview.cjs docs/audits/round27-r27-2/screenshots <scratch>` exited 0 and printed the following for the after preview.

```text
after 1440x960 HTTP 200 http://127.0.0.1:44327/ template=dc-global-v1 profiles=3 pageErrors=0
PASS 1440px geometry: hero, greeting, intro, shields and next section within 1 CSS pixel.
after 390x844 HTTP 200 http://127.0.0.1:44327/ template=dc-global-v1 profiles=3 pageErrors=0
PASS 390px geometry: hero, greeting, intro, shields and next section within 1 CSS pixel.
```

`python docs/audits/round27-r27-2/verify-shields.py <lane> <scratch>` exited 0. Every visible shield RGB value matches the original artwork. The full-page changes stayed inside the shield box at both widths, including the two-pixel allowance for rounding.

```text
faith 108x122 alpha {'clear': 8766, 'partial': 375, 'opaque': 4035} RGB differences {'clear': 0, 'partial': 0, 'opaque': 0}
courage 108x122 alpha {'clear': 8318, 'partial': 419, 'opaque': 4439} RGB differences {'clear': 0, 'partial': 0, 'opaque': 0}
victory 108x122 alpha {'clear': 8476, 'partial': 400, 'opaque': 4300} RGB differences {'clear': 0, 'partial': 0, 'opaque': 0}
390px full Kid Adventure Home 390x2845: 1085397 pixels outside shield area identical. Change bounds=(33, 880, 278, 973).
1440px full Kid Adventure Home 1440x1719: 2438160 pixels outside shield area identical. Change bounds=(319, 339, 624, 454).
```

**DIAGNOSED-AND-FIXED.** The initial baseline source archive omitted `shared/`, and TypeScript returned `TS2307` for the two shared JSON imports. Adding the same pinned shared tree gave the passing baseline build. The initial Chromium comparison reported 22 antialiasing pixel differences on the existing desktop hero's upper-left blue border, all in `(271, 110, 288, 128)` with identical measured geometry. Forcing software rasterization with `--disable-gpu` on both previews removed those differences. The quoted check retains its strict comparison across the entire page. [Initial diagnostics](initial-capture-diagnostics.log) · [Pixel output](pixels.log) · [Pixel verifier](verify-shields.py)

## Build and tests

`npm ci --ignore-scripts` installed 37 packages in each checkout. Both `npm run build` runs transformed 176 modules. The baseline printed `✓ built in 464ms`, and the patched candidate printed `✓ built in 648ms`. Each emitted Vite's chunk-size warning. `npm test` on the patched candidate printed `ℹ tests 348`, `ℹ pass 348`, `ℹ fail 0`, `ℹ cancelled 0`, and `ℹ skipped 0`. The recorded TypeScript syntax command exited 0 with `PASS Edge TypeScript syntax check (10 files)`. [Build and test command output](build-and-tests.log)

The handoff closes with the fix landed and rendered on the isolated lane. Promoting this commit into a shared Club target is a separate integration decision. David owns the pending PR #2 target ruling, and DT owns target reconciliation and routing any subsequent integration. [Foundation decision record](https://github.com/eaglevisiondigital/dustincourageous/blob/8d601c54a448cc86037c2f2e92c92f3f41fd9cf4/docs/audits/round27-r27-1/README.md)
