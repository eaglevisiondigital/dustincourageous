FORM EXECUTE · repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `codex/r25-2` · base `main 57b37be469569b909095172de0cd5bc392a755b8`.

# Round 25 handoff R25-2

**NOT FIXED.** The shared Kid Adventure Home still renders the rectangular rocky scene around Faith, Courage and Victory on PR #2 and on `build/adventure-club-app`. The required `main` base has no Club renderer to receive the patch. David owns the PR #2 target ruling. DT owns the target reconciliation. The engineer can apply the tested patch to an authorized Club-bearing branch and capture desktop and mobile screenshots from that branch's preview. The captures in this record come from a local build of the immutable PR #2 candidate with the patch applied.

## Source and scope

R25-1 established R24-2 as `NOT FIXED` and the PR #2 merge as `HELD AT DAVID TARGET RULING`. GitHub ref output from `git ls-remote origin refs/heads/main refs/heads/build/adventure-club-app refs/pull/2/head refs/heads/codex/r24-2` follows.

```text
29301138b40644a9f38973048834c656b497b1a9  refs/heads/build/adventure-club-app
1ccfb6226f1d81287260aa808567face4451f402  refs/heads/codex/r24-2
57b37be469569b909095172de0cd5bc392a755b8  refs/heads/main
ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2  refs/pull/2/head
```

`git ls-tree -d --name-only origin/main club-app` returned no paths. `git grep -n -F 'faith-courage-victory.webp' origin/main -- '*.html' '*.tsx' '*.ts' '*.js' '*.css' '*.json'` returned no matches. The same grep on the two Club-bearing refs returned one match per tree.

```text
origin/build/adventure-club-app:club-app/src/App.tsx:905:                    <img className="dc-approved-motto" src="/assets/approved-ui/faith-courage-victory.webp" alt="Faith. Courage. Victory." />
origin/pr/2:club-app/src/App.tsx:913:                    <img className="dc-approved-motto" src="/assets/approved-ui/faith-courage-victory.webp" alt="Faith. Courage. Victory." />
```

This is the single renderer in Kid Adventure Home under `data-template="dc-global-v1"`. Every selected child sees the same renderer. The artwork source is `club-app/public/assets/approved-ui/faith-courage-victory.webp`, 324 × 122 pixels. `sha256sum` returned `4fbaff02c695457a12c1e8c755a85ef1d482726b49d6783c8b0eddbcc4051f3e` for that original WebP.

## Artwork and placement

The [portable patch](shield-icons.patch) carries the existing hand-traced alpha masks from R24-2. The masks retain the original artwork and labels in the three original 108 × 122-pixel slots, in the order Faith, Courage, Victory. The separately transparent PNGs use the source pixel colors throughout the opaque and antialiased art. The existing template displays them as a single row in the original footprint. [R24-2 patch provenance](https://github.com/eaglevisiondigital/dustincourageous/blob/1ccfb6226f1d81287260aa808567face4451f402/docs/audits/round24-r24-2/README.md)

`node tools/verify-art.cjs --strict` decoded the original WebP and each replacement PNG and returned the following pixel counts and RGB differences.

```text
faith {"zeroAlpha":8766,"fractionalAlpha":375,"opaqueAlpha":4035,"hiddenNonzeroRgb":0,"opaqueDifference":0,"fractionalDifference":0} inspected
courage {"zeroAlpha":8318,"fractionalAlpha":419,"opaqueAlpha":4439,"hiddenNonzeroRgb":0,"opaqueDifference":0,"fractionalDifference":0} inspected
victory {"zeroAlpha":8476,"fractionalAlpha":400,"opaqueAlpha":4300,"hiddenNonzeroRgb":0,"opaqueDifference":0,"fractionalDifference":0} inspected
```

`git apply --check` on the archived PR #2 revision exited 0 with no output, and `git apply` succeeded. `sha256sum shield-icons.patch` returned `f11c46c346412ce88d03215de7f3a3b17e3812d4536b47d632f07188342d090f`. `git apply --stat` printed the complete candidate change set.

```text
 .../approved-ui/faith-courage-victory-courage.png  |  Bin
 .../approved-ui/faith-courage-victory-faith.png    |  Bin
 .../approved-ui/faith-courage-victory-victory.png  |  Bin
 club-app/src/App.tsx                               |    6 +++++
 club-app/src/approved-skin.css                     |   22 ++++++++++----------
 club-app/tests/approvedSkin.test.mjs               |   16 +++++++++++++--
 6 files changed, 30 insertions(+), 14 deletions(-)
```

## Rendered screenshots

The Vite preview at `http://127.0.0.1:43225/` served PR #2 revision `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2` with the portable patch. The comparator at `http://127.0.0.1:43224/` served the same revision with the original WebP. Chromium exercised the real Kid Adventure Home through a local synthetic household with all application data supplied by browser fixtures. The published captures contain the hero section artwork and a synthetic child name.

| Viewport | Original shield region | Patched shield region | Patched hero section |
| --- | --- | --- | --- |
| 1440 × 960 | [Before](screenshots/before-1440.png) | [After](screenshots/after-1440.png) | [Desktop](screenshots/after-hero-1440.png) |
| 390 × 844 | [Before](screenshots/before-390.png) | [After](screenshots/after-390.png) | [Mobile](screenshots/after-hero-390.png) |

Visual inspection of the two after captures at native image size showed all three shields directly on the navy page background. The old rectangle, rocky scene texture and visible outline fringe were absent. The [browser run](browser.log) recorded order, source URL, native image dimensions, template identity, layout and the three profile switches.

```text
after 1440px HTTP 200 http://127.0.0.1:43225/ template=dc-global-v1 profileCount=3 pageErrors=0
PASS 1440px: three profiles per render use the shared Adventure Home; label order, native dimensions, and layout within 1 CSS pixel.
after 390px HTTP 200 http://127.0.0.1:43225/ template=dc-global-v1 profileCount=3 pageErrors=0
PASS 390px: three profiles per render use the shared Adventure Home; label order, native dimensions, and layout within 1 CSS pixel.
```

`node tools/compare-frame.cjs render` compared before and after hero screenshots outside a two-pixel rounding allowance around the shield row. The hero, copy, greeting, description, row and following section retained their measured layout at both widths.

```text
1440px: 396744 hero pixels outside shield box with 2px rounding allowance, maximum RGB channel difference 0
390px: 142860 hero pixels outside shield box with 2px rounding allowance, maximum RGB channel difference 0
```

## Build and tests

`npm ci --ignore-scripts --cache /workspace/work/r25-2-scratch/npm-cache` installed the locked dependencies in each Club archive and printed `added 37 packages in 2s` in each. `npm run build` exited 0 in both Club archives. Vite rendered the existing chunk-size warning in both builds.

```text
> tsc --noEmit && vite build
vite v8.3.0 building client environment for production...
✓ 176 modules transformed.
✓ built in 703ms
```

```text
> tsc --noEmit && vite build
vite v8.3.0 building client environment for production...
✓ 176 modules transformed.
✓ built in 615ms
```

`npm test` on the patched Club archive exited 0.

```text
✔ approved hero remains personalized and never embeds static test names or mock progress (0.343818ms)
✔ only exact approved screenshot crops, not full screen pictures, are reused for artwork (9.959241ms)
✔ approved three-shield hero art keeps its landscape ratio and cannot push greeting off-screen (0.253382ms)
ℹ tests 348
ℹ pass 348
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
```

The existing `main` marketing build ran separately in a scratch archive and exited 0. Its generated output stayed in that archive.

```text
$ node scripts/social-preview.cjs
[site-update] Paperback price set to $14.99 across 25 HTML pages.
[social-preview] Approved 1200x630 artwork connected to 25 HTML pages.
```

**DIAGNOSED-AND-OWNED.** The authorized lane carries the patch and evidence. The defect remains in the runtime templates as identified above. David's target ruling and DT's reconciliation are the named dependencies for applying the patch to an authorized Club-bearing branch. The engineer owns that application and the resulting landing-head screenshots.
