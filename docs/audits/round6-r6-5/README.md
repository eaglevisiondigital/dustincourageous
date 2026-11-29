# Round 6 template uniformity

Working repository `eaglevisiondigital/dustincourageous`. Remote `https://github.com/eaglevisiondigital/dustincourageous.git`. Branch `round6/r6-5` started at draft PR #2 head `4d19f1a7bc8cc38b32769c490a2d8aad0eb91d5a`, the Club runtime revision established by R6-1.

## Round 5 opening state

The standalone Codex task record `6b0c6acc` was unavailable here. The supplied bundle cites the 3/3 result without defining the count. The [committed R5-5 record at e77da47](https://github.com/eaglevisiondigital/dustincourageous/blob/e77da4781703f01b386f9364880386c768d72e07/docs/audits/round5-r5-5/README.md) documents three phone widths (320, 390 and 430 px), 35 measurements per width, both practice games and five protected desktop comparisons. It records both reproduction and correction of the shared shell overflow. The Round 5 implementation commits `c992e44` and `a1a330c` are ancestors of `e77da47`. `git merge-base --is-ancestor` returned 1 for both commits against PR #2 head `4d19f1a`. `git diff --exit-code dc98b4c 4d19f1a -- club-app/src` returned 0.

Q1 contains 28 inline previews, including the approved Kids Home standard. The bundle manifest identifies 28 filenames. Inline attachment metadata is absent, so matching the preview filenames independently remains unverified. The visual check used the illustrated shell, hero and rail, personalized names, navy panels, blue borders, and red and gold accents in the supplied references. All renders use the app with a local synthetic household and seven synthetic book steps. Hosted account data and David's acceptance remain unverified.

## Shared shell and activity template

Round 6 reproduced the Round 4 finding with the same Chromium DOM width measurement. The PR #2 baseline at 390 px had a 441.25 px grid track even though the shell and header measured 390 px. Kid rail, main panel and document expanded to 441 px. Sixteen of 38 measurements exceeded 390 px, across the kid shell; the family shell did fit. The intrinsic minimum of the narrow shell's single `1fr` track caused it. Commit `471d3ff` carries the change to `minmax(0,1fr)` at the existing shared shell breakpoint. The fixed document, grid track, rail and main measure 390 px. [Before](screenshots/baseline-phone-390-kid-home.jpg) · [After](screenshots/phone-390-kid-home.jpg) · [Baseline measurements](baseline-computed-styles.json) · [Final measurements](computed-styles.json)

Courage Missions and Coloring Headquarters had `mix-blend-mode: multiply` on the shield under test on the original PR head. Commit `d99e09c` carries the shared CSS silhouette clip onto all activity header shields. Playwright asserted the polygon clip and normal blending at all four viewport widths. [Missions before](screenshots/baseline-desktop-activity-missions.jpg) · [Missions after](screenshots/desktop-activity-missions.jpg) · [Coloring after](screenshots/desktop-activity-coloring.jpg)

Both games use the TLC 2 navy gradient (`#0e315f` to `#081a39`), `#3477bb` border and `#f4f8ff` foreground. The harness asserted all three computed styles at every width. It also exercised Scripture Scramble tile placement, hints and verse reveal, and 40-piece Picture Puzzle swaps and reference-image reveal. The 390 px workbench measures 334 px and the entire 640 px board is reachable through 306 px of internal scrolling. The 320 and 430 px workbenches reach 376 and 266 px of internal scroll respectively.

The five protected desktop pages were pixel-identical after JPEG decode in the baseline and final runs. The intentional phone change is shell containment. The fixes are delivered on `round6/r6-5`. PR #2's original runtime baseline still exhibits the measured shell overflow. [Desktop comparison](desktop-comparison.json)

## Executed evidence

Baseline Chromium output on `4d19f1a`

```text
desktop: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-390: 38 measured, 16 document overflow, 0 uncaught browser errors, 0 console errors
```

Final Chromium output on `d99e09c`

```text
desktop: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-320: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-390: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-430: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
```

`npm test` and `npm run build` completed on the fixed runtime.

```text
ℹ tests 348
ℹ pass 348
ℹ fail 0
✓ built in 1.06s
```

Vite emitted the existing warning for chunks larger than 500 kB after minification. [Full test output](club-test.txt) · [Full build output](club-build.txt)

## Per-surface verdicts

Each PASS covers the shared template in the synthetic desktop and phone captures. The 38 measurements include two additional computed-style entries for the Missions and Coloring shields.

| Surface | Verdict | Desktop 1440 | Phone 320 | Phone 390 | Phone 430 |
| --- | --- | --- | --- | --- | --- |
| Kid Adventure Home · Sally | PASS | [View](screenshots/desktop-kid-home.jpg) | [View](screenshots/phone-320-kid-home.jpg) | [View](screenshots/phone-390-kid-home.jpg) | [View](screenshots/phone-430-kid-home.jpg) |
| Personal Kid Home · QA Comet | PASS | [View](screenshots/desktop-kid-personal-comet.jpg) | [View](screenshots/phone-320-kid-personal-comet.jpg) | [View](screenshots/phone-390-kid-personal-comet.jpg) | [View](screenshots/phone-430-kid-personal-comet.jpg) |
| Personal Kid Home · QA Nova | PASS | [View](screenshots/desktop-kid-personal-nova.jpg) | [View](screenshots/phone-320-kid-personal-nova.jpg) | [View](screenshots/phone-390-kid-personal-nova.jpg) | [View](screenshots/phone-430-kid-personal-nova.jpg) |
| Bible Basecamp · Power Verse | PASS | [View](screenshots/desktop-kid-bible.jpg) | [View](screenshots/phone-320-kid-bible.jpg) | [View](screenshots/phone-390-kid-bible.jpg) | [View](screenshots/phone-430-kid-bible.jpg) |
| My Books · Adventure Bookshelf | PASS | [View](screenshots/desktop-kid-books.jpg) | [View](screenshots/phone-320-kid-books.jpg) | [View](screenshots/phone-390-kid-books.jpg) | [View](screenshots/phone-430-kid-books.jpg) |
| My Books · all seven required steps | PASS | [View](screenshots/desktop-kid-book-steps.jpg) | [View](screenshots/phone-320-kid-book-steps.jpg) | [View](screenshots/phone-390-kid-book-steps.jpg) | [View](screenshots/phone-430-kid-book-steps.jpg) |
| Activities Center · four launchers | PASS | [View](screenshots/desktop-kid-activities.jpg) | [View](screenshots/phone-320-kid-activities.jpg) | [View](screenshots/phone-390-kid-activities.jpg) | [View](screenshots/phone-430-kid-activities.jpg) |
| Kid Trophy Room | PASS | [View](screenshots/desktop-kid-trophies.jpg) | [View](screenshots/phone-320-kid-trophies.jpg) | [View](screenshots/phone-390-kid-trophies.jpg) | [View](screenshots/phone-430-kid-trophies.jpg) |
| Family Hub · Overview | PASS | [View](screenshots/desktop-family-overview.jpg) | [View](screenshots/phone-320-family-overview.jpg) | [View](screenshots/phone-390-family-overview.jpg) | [View](screenshots/phone-430-family-overview.jpg) |
| Family Hub · progress overview | PASS | [View](screenshots/desktop-family-progress-grid.jpg) | [View](screenshots/phone-320-family-progress-grid.jpg) | [View](screenshots/phone-390-family-progress-grid.jpg) | [View](screenshots/phone-430-family-progress-grid.jpg) |
| Family Hub · child progress detail | PASS | [View](screenshots/desktop-child-detail-progress.jpg) | [View](screenshots/phone-320-child-detail-progress.jpg) | [View](screenshots/phone-390-child-detail-progress.jpg) | [View](screenshots/phone-430-child-detail-progress.jpg) |
| Family Hub · child digital reading places | PASS | [View](screenshots/desktop-child-detail-reading.jpg) | [View](screenshots/phone-320-child-detail-reading.jpg) | [View](screenshots/phone-390-child-detail-reading.jpg) | [View](screenshots/phone-430-child-detail-reading.jpg) |
| Family Hub · child rewards detail | PASS | [View](screenshots/desktop-child-detail-rewards.jpg) | [View](screenshots/phone-320-child-detail-rewards.jpg) | [View](screenshots/phone-390-child-detail-rewards.jpg) | [View](screenshots/phone-430-child-detail-rewards.jpg) |
| Family Hub · notifications detail | PASS | [View](screenshots/desktop-child-detail-notifications.jpg) | [View](screenshots/phone-320-child-detail-notifications.jpg) | [View](screenshots/phone-390-child-detail-notifications.jpg) | [View](screenshots/phone-430-child-detail-notifications.jpg) |
| Membership · access | PASS | [View](screenshots/desktop-membership-access.jpg) | [View](screenshots/phone-320-membership-access.jpg) | [View](screenshots/phone-390-membership-access.jpg) | [View](screenshots/phone-430-membership-access.jpg) |
| Membership · plan | PASS | [View](screenshots/desktop-membership-plan.jpg) | [View](screenshots/phone-320-membership-plan.jpg) | [View](screenshots/phone-390-membership-plan.jpg) | [View](screenshots/phone-430-membership-plan.jpg) |
| Membership · privacy | PASS | [View](screenshots/desktop-membership-privacy.jpg) | [View](screenshots/phone-320-membership-privacy.jpg) | [View](screenshots/phone-390-membership-privacy.jpg) | [View](screenshots/phone-430-membership-privacy.jpg) |
| Membership · settings | PASS | [View](screenshots/desktop-membership-settings.jpg) | [View](screenshots/phone-320-membership-settings.jpg) | [View](screenshots/phone-390-membership-settings.jpg) | [View](screenshots/phone-430-membership-settings.jpg) |
| Membership · referral and support | PASS | [View](screenshots/desktop-membership-referral-support.jpg) | [View](screenshots/phone-320-membership-referral-support.jpg) | [View](screenshots/phone-390-membership-referral-support.jpg) | [View](screenshots/phone-430-membership-referral-support.jpg) |
| Membership · order history | PASS | [View](screenshots/desktop-membership-order-history.jpg) | [View](screenshots/phone-320-membership-order-history.jpg) | [View](screenshots/phone-390-membership-order-history.jpg) | [View](screenshots/phone-430-membership-order-history.jpg) |
| Settings · notifications | PASS | [View](screenshots/desktop-settings-notifications.jpg) | [View](screenshots/phone-320-settings-notifications.jpg) | [View](screenshots/phone-390-settings-notifications.jpg) | [View](screenshots/phone-430-settings-notifications.jpg) |
| Settings · household | PASS | [View](screenshots/desktop-settings-household.jpg) | [View](screenshots/phone-320-settings-household.jpg) | [View](screenshots/phone-390-settings-household.jpg) | [View](screenshots/phone-430-settings-household.jpg) |
| Settings · PIN | PASS | [View](screenshots/desktop-settings-pin.jpg) | [View](screenshots/phone-320-settings-pin.jpg) | [View](screenshots/phone-390-settings-pin.jpg) | [View](screenshots/phone-430-settings-pin.jpg) |
| Family · assignments and activities | PASS | [View](screenshots/desktop-family-activities.jpg) | [View](screenshots/phone-320-family-activities.jpg) | [View](screenshots/phone-390-family-activities.jpg) | [View](screenshots/phone-430-family-activities.jpg) |
| Family · Faith at Home | PASS | [View](screenshots/desktop-family-faith.jpg) | [View](screenshots/phone-320-family-faith.jpg) | [View](screenshots/phone-390-family-faith.jpg) | [View](screenshots/phone-430-family-faith.jpg) |
| Family · Groups | PASS | [View](screenshots/desktop-family-groups.jpg) | [View](screenshots/phone-320-family-groups.jpg) | [View](screenshots/phone-390-family-groups.jpg) | [View](screenshots/phone-430-family-groups.jpg) |
| Family · Events | PASS | [View](screenshots/desktop-family-events.jpg) | [View](screenshots/phone-320-family-events.jpg) | [View](screenshots/phone-390-family-events.jpg) | [View](screenshots/phone-430-family-events.jpg) |
| Family · Store hero | PASS | [View](screenshots/desktop-family-store.jpg) | [View](screenshots/phone-320-family-store.jpg) | [View](screenshots/phone-390-family-store.jpg) | [View](screenshots/phone-430-family-store.jpg) |
| Family · Store catalog state | PASS | [View](screenshots/desktop-family-store-catalog.jpg) | [View](screenshots/phone-320-family-store-catalog.jpg) | [View](screenshots/phone-390-family-store-catalog.jpg) | [View](screenshots/phone-430-family-store-catalog.jpg) |
| Family · Store cart | PASS | [View](screenshots/desktop-family-store-cart.jpg) | [View](screenshots/phone-320-family-store-cart.jpg) | [View](screenshots/phone-390-family-store-cart.jpg) | [View](screenshots/phone-430-family-store-cart.jpg) |
| Scripture Scramble | PASS | [View](screenshots/desktop-game-scramble.jpg) | [View](screenshots/phone-320-game-scramble.jpg) | [View](screenshots/phone-390-game-scramble.jpg) | [View](screenshots/phone-430-game-scramble.jpg) |
| Picture Puzzle · launch board | PASS | [View](screenshots/desktop-game-puzzle.jpg) | [View](screenshots/phone-320-game-puzzle.jpg) | [View](screenshots/phone-390-game-puzzle.jpg) | [View](screenshots/phone-430-game-puzzle.jpg) |
| Picture Puzzle · 40-piece board | PASS | [View](screenshots/desktop-game-puzzle-40.jpg) | [View](screenshots/phone-320-game-puzzle-40.jpg) | [View](screenshots/phone-390-game-puzzle-40.jpg) | [View](screenshots/phone-430-game-puzzle-40.jpg) |
| Courage Missions | PASS | [View](screenshots/desktop-activity-missions.jpg) | [View](screenshots/phone-320-activity-missions.jpg) | [View](screenshots/phone-390-activity-missions.jpg) | [View](screenshots/phone-430-activity-missions.jpg) |
| Coloring Headquarters | PASS | [View](screenshots/desktop-activity-coloring.jpg) | [View](screenshots/phone-320-activity-coloring.jpg) | [View](screenshots/phone-390-activity-coloring.jpg) | [View](screenshots/phone-430-activity-coloring.jpg) |
| Digital coloring studio | PASS | [View](screenshots/desktop-activity-coloring-studio.jpg) | [View](screenshots/phone-320-activity-coloring-studio.jpg) | [View](screenshots/phone-390-activity-coloring-studio.jpg) | [View](screenshots/phone-430-activity-coloring-studio.jpg) |

To rerun from the repository root, start Vite from `club-app` with `VITE_SUPABASE_URL=https://r21fixture.invalid` and `VITE_SUPABASE_ANON_KEY=fixture-local-only`. Run the [capture harness](capture.mjs) with `FIXTURE_SITE` set to the local Vite origin, `CAPTURE_WIDTHS=1440,320,390,430`, and `EVIDENCE_DIR` set to a writable screenshot directory. The fixture routes intercept synthetic responses locally.
