FORM EXECUTE · repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `codex/r24-2` · base `main 57b37be469569b909095172de0cd5bc392a755b8`.

# Round 24 handoff R24-2

**NOT FIXED.** The rectangular rocky scene around the original Faith, Courage and Victory shields remains on the unmodified PR #2 candidate, in the shared Kid Adventure Home for all personalized child profiles. The prescribed main base contains no app template or composite to which the asset fix can land. David owns the target ruling and DT owns its reconciliation. Once an authorized base carries the Club, the engineer can apply the scoped patch and capture the rendered proof from the landing head. The screenshots below show a locally rendered candidate rehearsal. The delivered branch carries the patch and evidence as files under this audit folder.

## 1 · Surface and source

R24-1 established R23-2 as **NOT FIXED** and the merge as **HELD AT DAVID TARGET RULING**. The current remote read-back returned:

```text
57b37be469569b909095172de0cd5bc392a755b8  refs/heads/main
ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2  refs/pull/2/head
```

`git ls-tree -d --name-only HEAD club-app` on the prescribed branch returned no paths. `git grep -n -F 'faith-courage-victory.webp' HEAD -- '*.html' '*.tsx' '*.ts' '*.js' '*.css' '*.json'` returned no lines and exit 1. The same grep on the exact PR #2 revision returned one rendering site:

```text
ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2:club-app/src/App.tsx:913:                    <img className="dc-approved-motto" src="/assets/approved-ui/faith-courage-victory.webp" alt="Faith. Courage. Victory." />
```

The file is `club-app/public/assets/approved-ui/faith-courage-victory.webp`, 324 × 122 pixels, SHA-256 `4fbaff02c695457a12c1e8c755a85ef1d482726b49d6783c8b0eddbcc4051f3e`. The single renderer belongs to the global `dc-global-v1` template in Kid Adventure Home and renders for each selected child. No other template or public page references the same asset. [R23-2 source and first rehearsal](https://github.com/eaglevisiondigital/dustincourageous/blob/89c342894529a94d0676a2c464e6c1982533e57e/docs/audits/round23-r23-2/README.md)

## 2–3 · Asset and placement

The [updated portable patch](shield-icons.patch) uses the earlier hand-traced antialiased alpha masks for the three shield outlines and original labels. Its 108 × 122 RGBA tiles keep the composite's three original slots and the same render caps. They preserve the original decoded RGB at every visible pixel, including fractional alpha on the outline and lettering. The Round 24 pixel audit identified 8 Faith, 11 Courage and 9 Victory pixels with zero alpha and residual hidden RGB. The normalization tool set those RGB values to zero and verified that all other bytes in the decoded RGBA remained identical.

```text
node verify-art.cjs --strict
faith {"zeroAlpha":8766,"fractionalAlpha":375,"opaqueAlpha":4035,"hiddenNonzeroRgb":0,"opaqueDifference":0,"fractionalDifference":0} inspected
courage {"zeroAlpha":8318,"fractionalAlpha":419,"opaqueAlpha":4439,"hiddenNonzeroRgb":0,"opaqueDifference":0,"fractionalDifference":0} inspected
victory {"zeroAlpha":8476,"fractionalAlpha":400,"opaqueAlpha":4300,"hiddenNonzeroRgb":0,"opaqueDifference":0,"fractionalDifference":0} inspected
```

The repository's original composite remains the source file in the candidate. The candidate patch updates the single `App.tsx` renderer to a row with three images in the order Faith, Courage, Victory. The `approved-skin.css` changes reproduce the composite's footprint using the existing width caps and neutralize inherited image aspect rules. The associated test now checks native asset dimensions, order and overall layout. No app copy changes.

```text
sha256sum new-shield-icons.patch
f11c46c346412ce88d03215de7f3a3b17e3812d4536b47d632f07188342d090f
git apply --check new-shield-icons.patch
Candidate patch apply check exit=0
git apply --stat new-shield-icons.patch
 .../approved-ui/faith-courage-victory-courage.png  |  Bin
 .../approved-ui/faith-courage-victory-faith.png    |  Bin
 .../approved-ui/faith-courage-victory-victory.png  |  Bin
 club-app/src/App.tsx                               |    6 +++++
 club-app/src/approved-skin.css                     |   22 ++++++++++----------
 club-app/tests/approvedSkin.test.mjs               |   16 +++++++++++++--
 6 files changed, 30 insertions(+), 14 deletions(-)
```

## 4–6 · Build, screenshots and regression

The candidate rehearsal uses archived PR #2 commit `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2` plus the checked patch above. The before build is the same archive revision with the original composite. The local screenshot route is `http://127.0.0.1:43225/` for the patched candidate and `http://127.0.0.1:43224/` for the unpatched comparator. All application data in the browser was intercepted and synthetic. Published captures show only the shield region with its surrounding artwork.

| Viewport | Unpatched comparator | Patched rehearsal |
| --- | --- | --- |
| 1440 px | [Before](screenshots/before-1440.png) | [After](screenshots/after-1440.png) |
| 390 px | [Before](screenshots/before-390.png) | [After](screenshots/after-390.png) |

The post-patch captures show the three original colored shields directly over the page background, with no composite rectangle, rocky scene texture from the source file or visible fringe along the shield outlines. The 390 px screenshot preserves the mobile placement. The [browser log](browser.log) records actual URLs and geometry and the [verification log](verification.log) records the adjacent layout comparison and commands. The browser used the same root for all three synthetic children at both widths. No Club-bearing branch or deploy carrying this fix exists in Round 24. Consequently these captures cannot close the named screenshot proof requirement.

```text
npm run build
> tsc --noEmit && vite build
vite v8.3.0 building client environment for production...
✓ 176 modules transformed.
✓ built in 419ms

npm test
✔ only exact approved screenshot crops, not full screen pictures, are reused for artwork (2.453606ms)
✔ approved three-shield hero art keeps its landscape ratio and cannot push greeting off-screen (0.333923ms)
ℹ tests 348
ℹ pass 348
ℹ fail 0

node scripts/social-preview.cjs
[site-update] Paperback price set to $14.99 across 25 HTML pages.
[social-preview] Approved 1200x630 artwork connected to 25 HTML pages.
```

The marketing build ran against an isolated archive. Generated marketing pages were excluded from the handoff. The candidate diff covers the six listed paths, and the handoff branch contains only the audit folder. The copy, greeting, image frame, comparison row and next section geometry were compared for desktop and mobile. The pixel comparison masks only the shield footprint plus two pixels for rounding.

## Diagnoses

- **DIAGNOSED-AND-FIXED.** The first dependency install encountered `ENOENT` creating the default npm cache under the home directory, causing an initial test attempt to encounter `ERR_MODULE_NOT_FOUND`. A workspace-local cache installed the exact lockfile dependencies. The rebuilt patched archive passed all 348 tests.
- **DIAGNOSED-AND-FIXED.** The first browser harness looked for nested images inside the earlier single-element `img` and got `actual []`. Querying the shared motto parent handles both renderers. The mobile harness initially awaited visible `Kid View Locked` text, which the narrow layout intentionally hides. The corrected harness checks lock state and the attached unlock control. The first short viewport capture returned `Clipped area is either empty or outside the resulting image`; a document-relative clip with Playwright full-page bounds captures the row beyond the initial viewport. Final browser runs executed the same steps for the 1440 px and 390 px widths.
- **DIAGNOSED-AND-OWNED.** An initial longer synthetic greeting wrapped and the existing fixed-height desktop hero cropped part of the motto in both before and after. The baseline and patched geometry matched. The screenshot comparison uses a shorter synthetic profile so the complete three-shield row is visible. The shared hero's long-name fit is an existing layout issue owned by the engineer on a Club-bearing base, outside this patch's approved scope.
- **DIAGNOSED-AND-OWNED.** The main base does not contain the targeted renderer. David's target word and DT's reconciliation are the dependencies for an authorized Club-bearing base. The engineer's next action is applying the checked patch there and capturing the desktop and mobile page screenshots with the landing head identified.
