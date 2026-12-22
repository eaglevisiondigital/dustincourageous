# Round 7 Club merge readiness

Working repository `eaglevisiondigital/dustincourageous`, remote `https://github.com/eaglevisiondigital/dustincourageous.git`.

## Starting point and David’s brief

GitHub advertised draft [PR #2](https://github.com/eaglevisiondigital/dustincourageous/pull/2) at `0ba9e43d8a450eb2eb6652d320f94db7c23bed47` from `handoff/02-club-merge-readiness`. The base, `build/adventure-club-app` at `29301138b40644a9f38973048834c656b497b1a9`, is also the source for PR #1. The independent Round 6 task transcript `6b0c7259` was unavailable. I used the committed [R6-2 readiness record](../round6-r6-2/README.md) and [R6-5 browser record](https://github.com/eaglevisiondigital/dustincourageous/blob/15c8c6c54e0255ebb38e0b893eb161518ffe5a67/docs/audits/round6-r6-5/README.md).

`git show 0ba9e43:docs/audits/round6-r6-2/DAVID_TEST.md` read back [David’s committed brief](../round6-r6-2/DAVID_TEST.md). It covers the exact PR preview or local head, signing in with the existing adult account, selecting Sally, locking Kid View, all five kid tabs, the two navy games, returning to Family Hub with the PIN, and the one-line pass/note format. The hostname for PR #2 returned `curl: (56) CONNECT tunnel failed, response 403` here. David’s signed-in GitHub and Netlify session supplies the matching hosted route and commit metadata. The brief has the exact local checkout fallback.

## Overflow and template evidence

R6-5’s branch tip `15c8c6c` contained implementation commits `471d3ff` and `d99e09c`. Neither implementation commit was an ancestor of `0ba9e43` at the start. The earlier count in the R6-5 committed record was `phone-390: 38 measured, 16 document overflow, 0 uncaught browser errors, 0 console errors`.

The candidate now carries `ad2a8c1`, the cherry-pick of `471d3ff` that contains the shared mobile shell track with `minmax(0,1fr)`, and `d58e6e8`, the companion `d99e09c` cherry-pick that uses one shield clip across open navy activity panels. The protected page components were left intact.

The [R6-5 Playwright harness](https://github.com/eaglevisiondigital/dustincourageous/blob/15c8c6c54e0255ebb38e0b893eb161518ffe5a67/docs/audits/round6-r6-5/capture.mjs) ran against this candidate with synthetic household, book, and progress fixtures. [Browser output](browser.log) · [Computed styles and widths](computed-styles.json) · [All surface captures](screenshots)

```text
desktop: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-320: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-390: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-430: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
```

The harness asserted navy fills, blue borders and light text on both games, plus the shared activity shield clip and normal blending. It exercised the Scramble actions and the Picture Puzzle board including its internal scrolling. [390px Home](screenshots/phone-390-kid-home.jpg) · [Desktop Scramble](screenshots/desktop-game-scramble.jpg) · [390px Scramble](screenshots/phone-390-game-scramble.jpg) · [Desktop Puzzle](screenshots/desktop-game-puzzle.jpg) · [390px Puzzle](screenshots/phone-390-game-puzzle.jpg)

## Branch contents

The candidate retains the PR preparation and Netlify guards (`64c60d3`, `65f54bb`, `1901cf9`), the shared Family Hub and activity template (`6e545aa`, `d64e75c`, `0681f46`, `fa91223`, `ad6bdd3`), the navy game panels and containment (`c7d712c`, `810f9d6`, `dddf913`), and the successive readiness records (`dc98b4c`, `4d19f1a`, `0ba9e43`). R7-6’s locked marketing returns patch `55413f9` landed on the Club candidate as `f1e6bea`. The navy application on this line is `c7d712c`; the original side-branch application `4e6c73a` is outside its ancestry. The R7-6 reconciliation record owns the final per-insertion-point policy verdict. The R7-4 membership-tier and pinned CLI runner changes landed as `bf67ec2` from `60a566c`. The local app and browser checks ran again with all four implementation commits in the candidate.

## App and production checks

Node `v24.22.3` ran the build job equivalents locally. The default npm cache is inaccessible in this workspace. Locked install completed after setting a writable cache path. [Test output](test.log) · [Build output](build.log)

```text
added 37 packages in 2s
ℹ tests 348
ℹ pass 348
ℹ fail 0
ℹ skipped 0
✓ built in 2.16s
Edge Function syntax check exited 0
```

TypeScript and Vite completed. Edge Function syntax check exited 0. Vite emitted its existing warning about large generated chunks.

Official `@netlify/config@25.7.0` resolved both the automatically selected Club app config and the root fallback. Both production guards executed as `[0,1]` for `ignore="exit 0"` and `command="exit 1"`. Both deploy-preview and branch-deploy contexts resolved `club-app/dist` and the SPA rewrite. Marketing main publishes the repository root via `node scripts/social-preview.cjs`. Neither candidate configuration differs from `1901cf9`. [Resolver output](netlify.log)

The Netlify project API identified deploy `6aa23a457443fc00089deafe` as current and ready, and the deploy API returned `context=production`, `branch=main`, `commit_ref=57b37be469569b909095172de0cd5bc392a755b8`. [Marketing deploy](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe)

## Hold

PR #2 stays open and draft. The remaining approval steps are David’s signed-in desktop and phone test and explicit merge word.
