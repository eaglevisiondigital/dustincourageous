FORM EXECUTE · repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `codex/r26-2` from `main 57b37be469569b909095172de0cd5bc392a755b8`.

# Round 26 handoff R26-2

**NOT FIXED.** The standing Kid Adventure Home on PR #2 and `build/adventure-club-app` still renders the rectangular scene behind all three shields. The required delivery base `main` has no Club renderer. The [portable patch](shield-icons.patch) and desktop and mobile screenshots establish the corrected rendering in a local preview of the Club candidate. David owns the PR #2 target ruling, and DT owns the target reconciliation. The engineer owns applying the patch to the authorized Club-bearing head and capturing its preview after landing. [R26-1 foundation](https://github.com/eaglevisiondigital/dustincourageous/blob/72f98de88583c6c95f6ed7b14db2ceeef4f1b1b5/docs/audits/round26-r26-1/README.md)

## Source and scope

R26-1 established the R25-2 close as **NOT FIXED**. `git ls-tree -d --name-only 57b37be club-app` returned exit 0 and no path. `git grep -n -F 'faith-courage-victory.webp' 57b37be -- '*.html' '*.ts' '*.tsx' '*.js' '*.css' '*.json'` returned exit 1 and no hits. The same source search at the Club-bearing refs returned one result each.

```text
29301138:club-app/src/App.tsx:905:                    <img className="dc-approved-motto" src="/assets/approved-ui/faith-courage-victory.webp" alt="Faith. Courage. Victory." />
ade4bb83:club-app/src/App.tsx:913:                    <img className="dc-approved-motto" src="/assets/approved-ui/faith-courage-victory.webp" alt="Faith. Courage. Victory." />
```

`FamilyPortal` renders this single section inside the shared `dc-global-v1` Kid Adventure Home. Every child selected in that view uses the same section. The source artwork is `club-app/public/assets/approved-ui/faith-courage-victory.webp` at 324 × 122 native pixels. [Source and ref read-back](source.log)

## Transparent artwork and patch

The three separate PNGs reuse the hand-traced alpha masks carried by R25-2. Each occupies one 108 × 122-pixel slot of the original, with Faith, Courage and Victory in order. The PNGs preserve the original visible RGB pixels in the shields and labels, including the antialiased edges. Pixels outside the traced artwork are fully transparent. The shared template places the three PNGs in a grid at the existing coordinates and size.

The detached Club candidate commit is `3ac4939887867106efba3e5d0c57b2f5091f0ae7`, with tree `9498044f44f888e9e8900aa4e329963fc15e9ea2` and parent `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2`. `git diff-tree --stat -r ade4bb83 3ac4939` reported six files, 30 insertions and 14 deletions. The files are the three shield assets, `club-app/src/App.tsx`, `club-app/src/approved-skin.css` and `club-app/tests/approvedSkin.test.mjs`. `git diff --check ade4bb83 3ac4939` exited 0.

**DIAGNOSED-AND-FIXED on the portable patch.** The first check of the R25-2 patch against `build/adventure-club-app` returned `error: patch failed: club-app/src/approved-skin.css:472`. Its three-line context included a mobile hero positioning line that differs across the Club branches. Exporting the identical candidate changes with one unaffected context line gives a single patch for both bases. Git applied it in separate temporary indexes and returned the following. The rebuilt PR #2 tree matches the rendered candidate tree.

```text
Base ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2
9498044f44f888e9e8900aa4e329963fc15e9ea2
PASS git apply --cached --check, git apply --cached and git diff --cached --check
Base 29301138b40644a9f38973048834c656b497b1a9
551924e4f5850fd444d4db1deef670de642d9a92
PASS git apply --cached --check, git apply --cached and git diff --cached --check
```

`sha256sum shield-icons.patch` returned `e8109a9a7e8a62609e41c22596f2c92bbba5961fb3c6470be3d2e84bbd30b7ce`. [R25-2 mask provenance](https://github.com/eaglevisiondigital/dustincourageous/blob/2737ee941484f7df4eaa525648643dad7015820f/docs/audits/round25-r25-2/README.md) · [Complete patch checks](source.log)

## Rendered screenshots and keep-as-is checks

Chromium rendered the actual Club route at `http://127.0.0.1:43327/` from the patched candidate above. The comparator at `http://127.0.0.1:43326/` rendered the original Club head. The two Vite previews used synthetic sign-in and household data supplied by the browser harness, the included local Club assets, and the public brand shield from the pinned marketing files. All browser traffic stayed local to the harness and previews. Each screenshot crop contains just the shield section and its surrounding background. At native scale the patch removes the rectangle and rocky texture, with no visible outline halo or fringe on any of the three shields.

| Viewport | Original | Patched |
| --- | --- | --- |
| 1440 × 960 | [Desktop before](screenshots/before-1440.png) | [Desktop after](screenshots/after-1440.png) |
| 390 × 844 | [Mobile before](screenshots/before-390.png) | [Mobile after](screenshots/after-390.png) |

`npm run preview -- --host 127.0.0.1 --port 43327 --strictPort` returned `Local: http://127.0.0.1:43327/`. The same action with `--port 43326` returned `Local: http://127.0.0.1:43326/`. `NODE_PATH=render-tools/node_modules node shield-preview.cjs <screenshots> <scratch>` returned the following for the patched route. All three profiles at both widths loaded the three expected assets in the same label order, with each asset's native dimensions matching 108 × 122.

```text
after 1440x960 HTTP 200 http://127.0.0.1:43327/ template=dc-global-v1 profiles=3 pageErrors=0
PASS 1440px geometry: hero, greeting, intro, shields and next section within 1 CSS pixel.
after 390x844 HTTP 200 http://127.0.0.1:43327/ template=dc-global-v1 profiles=3 pageErrors=0
PASS 390px geometry: hero, greeting, intro, shields and next section within 1 CSS pixel.
```

The capture harness initially hit `page.screenshot: Clipped area is either empty or outside the resulting image` because the mobile shield starts below the viewport. Capturing the full page and cropping the native pixels fixed the viewport limit. The first implementation of that crop hit `TypeError: frame.bitblt is not a function` because the synchronous PNG decoder returns plain pixel data. Using the PNG library's static bit-block transfer function fixed that error and produced all four captures in the run quoted above. [Browser command output](browser.log) · [Capture harness](shield-preview.cjs)

`python verify-shields.py <candidate> <scratch>` compared the original WebP and the three replacement PNGs. It also compared complete page captures outside a two-pixel rounding allowance around the shield section. The entire rest of each page remained pixel-identical.

```text
faith 108x122 alpha {'clear': 8766, 'partial': 375, 'opaque': 4035} RGB differences {'clear': 0, 'partial': 0, 'opaque': 0}
courage 108x122 alpha {'clear': 8318, 'partial': 419, 'opaque': 4439} RGB differences {'clear': 0, 'partial': 0, 'opaque': 0}
victory 108x122 alpha {'clear': 8476, 'partial': 400, 'opaque': 4300} RGB differences {'clear': 0, 'partial': 0, 'opaque': 0}
390px full Kid Adventure Home 390x2845: 1085397 pixels outside shield area identical. Change bounds=(33, 880, 278, 973).
1440px full Kid Adventure Home 1440x1719: 2438160 pixels outside shield area identical. Change bounds=(319, 379, 624, 484).
```

[Pixel verification output](pixels.log) · [Pixel verification command](verify-shields.py)

## Build and tests

`npm ci --ignore-scripts --cache /workspace/work/r26-2-scratch/npm-cache` returned `added 37 packages in 2s` for each Club checkout. `npm run build` with the local fixture route and dummy browser configuration exited 0 for each checkout. Both Vite runs returned `✓ 176 modules transformed.` and the existing chunk-size warning. The original returned `✓ built in 462ms` and the patched candidate returned `✓ built in 513ms`.

`npm test` on the patched candidate exited 0.

```text
✔ approved hero remains personalized and never embeds static test names or mock progress (0.379381ms)
✔ only exact approved screenshot crops, not full screen pictures, are reused for artwork (1.867379ms)
✔ approved three-shield hero art keeps its landscape ratio and cannot push greeting off-screen (0.304648ms)
ℹ tests 348
ℹ pass 348
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
```

[Build and test command output](build-and-tests.log)
