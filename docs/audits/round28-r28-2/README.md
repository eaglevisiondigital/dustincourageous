FORM EXECUTE · repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `codex/r28-2` from verified `main 57b37be469569b909095172de0cd5bc392a755b8`.

# Round 28 shield transparency

**FIXED ON EVIDENCE** on `codex/r28-2`. The built Kid Adventure Home rendered the three transparent shield images at `http://127.0.0.1:45283/` from code commit `8c8fb40b234d243f2a1ff3cbde8d5dd9abf2e86b`. The original blue Faith cross, red Courage mountains, gold Victory crown and labels sit directly on the navy hero. Visual inspection at the captured desktop and mobile scales found clean outlines and no visible rectangle, rocky texture or fringe.

| Viewport | Proof |
| --- | --- |
| 1440 × 960 | [Desktop shield section](screenshots/after-1440.png) |
| 390 × 844 | [Mobile shield section](screenshots/after-390.png) |

## Earlier closure and current landing

Round 27 closed “**FIXED ON EVIDENCE** on `codex/r27-2`.” Its report states “The isolated Club preview rendered code commit `3982f831b6d0ce2529060aac1676188be60882c8` at `http://127.0.0.1:44327/`.” The corresponding evidence head is `23e30b21309a8b6eed44bf86a0e49cf56535f396`. [Round 27 report](https://github.com/eaglevisiondigital/dustincourageous/blob/23e30b21309a8b6eed44bf86a0e49cf56535f396/docs/audits/round27-r27-2/README.md) · [Desktop proof](https://github.com/eaglevisiondigital/dustincourageous/blob/23e30b21309a8b6eed44bf86a0e49cf56535f396/docs/audits/round27-r27-2/screenshots/after-1440.png) · [Mobile proof](https://github.com/eaglevisiondigital/dustincourageous/blob/23e30b21309a8b6eed44bf86a0e49cf56535f396/docs/audits/round27-r27-2/screenshots/after-390.png)

The carried-closed verification began in **FORM CARRIED CLOSED** and converted to **FORM EXECUTE** when the merged Club head `5d6bf8c76125f2f46dae7cd15fd0b66e72a0a563` still rendered the original composite. Main has no Club renderer. After branching from main, the isolated worktree advanced with `git reset --keep` to the verified merged Club descendant. `git merge-base 57b37be 5d6bf8c` returned `57b37be469569b909095172de0cd5bc392a755b8`. [Round 28 foundation](https://github.com/eaglevisiondigital/dustincourageous/blob/e86fdc0f5f50287a29f7d35e797200314c3d8cce/docs/audits/round28-r28-1/README.md) · [Executed source checks](source.log)

The source check on the merged baseline found one renderer, `club-app/src/App.tsx:913`, where the shared `FamilyPortal` renders the 324 × 122 composite `club-app/public/assets/approved-ui/faith-courage-victory.webp` on the `dc-global-v1` Kid Adventure Home. That single template serves every profile. The change applies the previously staged hand-traced alpha masks of the original pixel artwork as three separate 108 × 122 RGBA PNGs. The shield-only JSX and CSS grid retain the footprint and position. The code tree matches the staged Round 27 fix exactly, with `git diff --exit-code 3982f83 8c8fb40` returning `0`. The candidate renderer references the Faith, Courage and Victory PNGs in that order, and the query for a composite reference in candidate source exited `1` with no matches. The original asset remains for verification. [Executed source checks and patch scope](source.log)

## Rendered check and regression

The merged comparator rendered at `http://127.0.0.1:45282/`. For both previews, the [Round 27 Chromium harness](https://github.com/eaglevisiondigital/dustincourageous/blob/23e30b21309a8b6eed44bf86a0e49cf56535f396/docs/audits/round27-r27-2/shield-preview.cjs) ran with loopback ports `45282` (before), `45283` (after) and `45121` (intercepted fixture API). It exercised three generated local profiles per session. The only committed screenshots are the two cropped shield sections. The run printed the following and exited `0`. [Full browser run](browser.log)

```text
after 1440x960 HTTP 200 http://127.0.0.1:45283/ template=dc-global-v1 profiles=3 pageErrors=0
PASS 1440px geometry: hero, greeting, intro, shields and next section within 1 CSS pixel.
after 390x844 HTTP 200 http://127.0.0.1:45283/ template=dc-global-v1 profiles=3 pageErrors=0
PASS 390px geometry: hero, greeting, intro, shields and next section within 1 CSS pixel.
```

The [Round 27 pixel verifier](https://github.com/eaglevisiondigital/dustincourageous/blob/23e30b21309a8b6eed44bf86a0e49cf56535f396/docs/audits/round27-r27-2/verify-shields.py) exited `0`. Every visible pixel in each shield matched the original RGB. The complete screenshots compared pixel for pixel outside the measured shield region, allowing two pixels for rounding. The runtime change is confined to the shield assets and placement, with the existing shield regression test updated. [Pixel output](pixels.log) · [Changed paths](source.log)

```text
390px full Kid Adventure Home 390x2845: 1085397 pixels outside shield area identical. Change bounds=(33, 880, 278, 973).
1440px full Kid Adventure Home 1440x1719: 2438160 pixels outside shield area identical. Change bounds=(319, 339, 624, 454).
```

The locked install added 37 packages in each checkout. Both Vite builds transformed 176 modules and succeeded, with the existing chunk-size warning. `npm test` returned `tests 348`, `pass 348`, `fail 0` and `skipped 0`. TypeScript returned `PASS Edge TypeScript syntax check (10 files)`. [Build and test output](build-and-tests.log)

The fix stands on the handoff branch. The merged shared Club head still references the original composite in source. Club engineering owns applying the verified shield commit to the authorized shared target once DT routes that step. The screenshots record the local Vite previews at capture time.
