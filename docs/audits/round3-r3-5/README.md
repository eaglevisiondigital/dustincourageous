# Round 3 shared-template verification

Repository `eaglevisiondigital/dustincourageous`. Branch `round3/r3-5-template-verification` starts at R3-1 head `b594a145a04c5a1cc2da08bb6b5e397e6bea71eb`. The Q1 references and approved Kids Home image were available as inline previews. The linked screenshots are fresh Chromium renders with synthetic data for Walker Family, Sally, QA Comet and QA Nova. Desktop is 1440 × 900 and mobile is 390 × 844. The fixture covers the shared layouts and available states. Authenticated preview behavior with live household data and literal image-file comparison to Q1 remain unverified.

## Surface verdicts

| Surface | R3-1 base | R3-5 recheck | Desktop evidence |
| --- | --- | --- | --- |
| Adventure Home | PASS | PASS. Shared header, sidebar, hero and activity cards. | [Sally](screenshots/after-kid-home.jpg) |
| Kid personal pages | PASS | PASS. Same shell and Home template across child switches, with each name rendered in the hero. | [QA Comet](screenshots/after-kid-personal-comet.jpg), [QA Nova](screenshots/after-kid-personal-nova.jpg) |
| Bible Basecamp | PASS | PASS for the shared shell and Power Verse layout. The kid trail-sign crop is the R3-1 conflict. | [Basecamp](screenshots/after-kid-bible.jpg) |
| My Books | PASS | PASS for the shared shell and Bookshelf layout. The kid trail-sign crop is the R3-1 conflict. Fixture data omits the seven individual Book One steps. | [Bookshelf](screenshots/after-kid-books.jpg) |
| Activities Center launcher | PASS | PASS. Five kid tabs, hero and four launcher cards match the inherited visual system. | [Activities Center](screenshots/after-kid-activities.jpg) |
| Trophy Room | PASS | PASS for the shared shell, level and badge panels. The kid trail-sign crop is the R3-1 conflict. | [Trophy Room](screenshots/after-kid-trophies.jpg) |
| Family Overview and parent header | PASS | PASS. Family hero, tabs, overview cards and navy progress grid form a continuous system at their respective viewport sizes. | [Full overview](screenshots/after-family-overview.jpg), [progress grid](screenshots/after-family-progress-grid.jpg) |
| Child detail and Digital Reading Places | PASS | PASS. Navy Progress Snapshot, Reading Places divider and detail cards. | [Snapshot and reading place](screenshots/after-child-detail-progress.jpg), [rewards](screenshots/after-child-detail-rewards.jpg), [notifications](screenshots/after-child-detail-notifications.jpg) |
| Membership access | PASS | PASS. Shared navy gradient and border. | [Access](screenshots/after-membership-access.jpg) |
| Membership, order history, referral, privacy, PIN and household settings | FAIL. Charcoal panels and duplicate React sibling identity. | PASS. Shared navy outer panels, navy inset cards, gold current-plan border and distinct component keys. | [Before](screenshots/before-membership-settings.jpg), [settings](screenshots/after-membership-settings.jpg), [plan](screenshots/after-membership-plan.jpg), [privacy](screenshots/after-membership-privacy.jpg), [notifications](screenshots/after-settings-notifications.jpg), [household](screenshots/after-settings-household.jpg), [PIN](screenshots/after-settings-pin.jpg) |
| Family Activities and Faith at Home | FAIL. Charcoal panels and duplicate React sibling identity. | PASS. Shared navy panel and inset styles. | [Family Activities](screenshots/after-family-activities.jpg), [Faith at Home](screenshots/after-family-faith.jpg) |
| Family Groups and Events | FAIL. Charcoal panels. | PASS. Shared navy gradient and blue border. | [Groups](screenshots/after-family-groups.jpg), [Events before](screenshots/before-family-events.jpg), [Events after](screenshots/after-family-events.jpg) |
| Family Store tab | FAIL. Charcoal hero, catalog and cart. | PASS. Shared navy panels on the checked Club surface. | [Store](screenshots/after-family-store.jpg), [computed card styles](computed-styles.json) |
| Scripture Scramble and Picture Puzzle | PASS against each other | PASS against each other. David approved navy for both games. They share the navy panel, blue border and light text at desktop and mobile widths. | [Scramble](navy-recheck/screenshots/after-game-scramble.jpg), [Puzzle](navy-recheck/screenshots/after-game-puzzle.jpg) |
| Courage Missions | FAIL. Cream panel. | PASS. Shared navy outer panel and inset mission cards. | [Before](screenshots/before-activity-missions.jpg), [after](screenshots/after-activity-missions.jpg) |
| Coloring Headquarters and digital coloring studio | FAIL. Cream and pale panels. | PASS. Shared navy chrome around the activity surfaces. | [Before](screenshots/before-activity-coloring.jpg), [after](screenshots/after-activity-coloring.jpg), [open studio](screenshots/after-activity-coloring-studio.jpg) |

[Mobile captures](screenshots/) use the `mobile-` prefix. [Computed styles and browser messages](computed-styles.json) include both exact branch revisions and mobile verification.

## Fixes and re-verification

- `49ca238cc974527b89ac1451141f548bad63174e` brings the earlier shared navy style selectors into this branch. The R3-1 ancestry lacks sibling Round 2 template commit `3f0aea7`. The port changes the shared stylesheet and applies its activity styles only inside the opened Missions and Coloring surfaces.
- `f3f98c5e20844cf68ad7344d7dee5058030224af` brings in the existing distinct keys for the settings referral and privacy cards. `f9226f69f2009fc57f2d6ce7bd2cb64e25a8d08e` sets distinct keys on the Family tab's Approvals, Faith at Home and Activity History cards.
- The builds use local Vite and synthetic browser fixtures. To reproduce the [capture](capture.mjs), start each revision's Vite process with `VITE_SUPABASE_URL=https://r21fixture.invalid` and `VITE_SUPABASE_PUBLISHABLE_KEY=fixture`. Set `BASELINE_SITE` to the R3-1 process and `FIXTURE_SITE` to the R3-5 process. Run the script from the repository root with Chromium and Playwright Core. `PLAYWRIGHT_MODULE` can point to the Playwright Core `index.mjs`, and `EVIDENCE_DIR` overrides the screenshot directory.

All 34 selectors were checked at desktop baseline, desktop recheck and mobile recheck. No uncaught browser errors occurred. The baseline logged 11 duplicate-key console warnings. The updated desktop and mobile both logged zero. Before David’s TLC 2 ruling, decoded desktop screenshot pixels matched exactly between revisions for all five KEEP AS IS pages, both additional child Home views and both cream games. The final TypeScript and Vite build and all 348 app tests passed.

## TLC 2 navy ruling

David approved navy for Scripture Scramble and Picture Puzzle. Commit `2694419` ports the R3-1 CSS change from `4826aee`. The shared selector styles both game panels and their controls. The change leaves the approved Activities Center launcher and the other KEEP AS IS surfaces outside its selectors.

| Game | Desktop at 1440 px | Mobile at 390 px |
| --- | --- | --- |
| Scripture Scramble | [Navy panel and controls](navy-recheck/screenshots/after-game-scramble.jpg) | [Navy panel and controls](navy-recheck/screenshots/mobile-game-scramble.jpg) |
| Picture Puzzle | [Navy panel and controls](navy-recheck/screenshots/after-game-puzzle.jpg) | [Navy panel and controls](navy-recheck/screenshots/mobile-game-puzzle.jpg) |

[Navy recheck browser styles](navy-recheck/computed-styles.json) were generated with the capture script using `NAVY_RECHECK=1` and the linked screenshot directory as `EVIDENCE_DIR`.

Both games computed the same navy gradient, blue border and light foreground at 1440 and 390 px. The post-ruling desktop renders matched the earlier R3-5 screenshots pixel for pixel on all five KEEP AS IS pages and both additional child Home views. Six of the seven mobile screenshots were also pixel-identical. The mobile Basecamp capture had no size difference and had 261 pixels with minor color variation. The Activities Center launcher matched exactly at both sizes. Both browser runs recorded zero errors or console warnings. The build and all 348 app tests passed on the navy revision.

### Mobile puzzle containment

Commit `e69e734` ports R3-1's game-only sizing fix from `d0c1c4f`. At a 390 px viewport the 40-piece puzzle panel measured 366 px. Its 334 px workbench could scroll to the far edge of the 640 px board. At 1440 px the 20-piece board fit within its 920 px workbench. Both cases passed tile selection and swapping, showing the reference picture, and changing scenes. Scripture Scramble passed tile selection, hint and verse reveal at both widths. Commit `271c2cb` ports the shield contrast update from `2549ba9`. The desktop and mobile captures confirm the Scripture Scramble shield retains its artwork colors and uses a CSS polygon clip against navy. The existing document width of 441 px at the 390 px viewport remains outside this game-panel fix. The build and all 348 app tests passed.

- [40-piece puzzle at 390 px](mobile-containment/picture-puzzle-390.png) and [20-piece puzzle at 1440 px](mobile-containment/picture-puzzle-1440.png)
- [Scripture Scramble at 390 px](mobile-containment/scripture-scramble-390.png) and [at 1440 px](mobile-containment/scripture-scramble-1440.png)
- [Measured widths, game styles and interactions](mobile-containment/game-checks.json)
