# Round 4 Adventure Club template re-verification

Repository `eaglevisiondigital/dustincourageous`, remote `https://github.com/eaglevisiondigital/dustincourageous.git`, branch `round4/r4-5-template-verification`. R4-1 reported its code baseline at `4e6c73ae9e98f143261c850ca04e11c994ed7dd5`. This handoff verifies the actual R3-5 tip `fe0931c`, which adds the earlier shared Family Hub and activity template fixes and contains the equivalent TLC 2 game, containment, and shield changes. The checkout's runtime source is identical to that tip.

The Q1 submission has 28 inline previews. The bundle manifest lists 28 filenames. Inline preview metadata in this session does not expose individual filenames. The review used the approved Kids Home preview and the supplied Sally and Walker Family page references to assess shared shell, illustrated rail and headers, navy styling, borders, and red and gold accents. The rendered evidence uses a local synthetic household and existing source assets. The fixture omits Book One's seven step records and does not exercise live account data. PASS means that the checked surface inherits the expected shared styling. Pixel comparisons below are between two local revisions using the same fixture.

## Per-surface results

| Surface | Desktop and phone verdict | Desktop screenshot |
| --- | --- | --- |
| Kid Adventure Home | PASS. Branded hero, blue rail, activity tiles and shared kid header. | [Home](screenshots/after-kid-home.jpg) |
| Kids personal pages | PASS. Shared Home layout with individual hero names and active rail selection. | [QA Comet](screenshots/after-kid-personal-comet.jpg), [QA Nova](screenshots/after-kid-personal-nova.jpg) |
| Bible Basecamp | PASS. Shared header and rail with navy Power Verse content. | [Basecamp](screenshots/after-kid-bible.jpg) |
| My Books | PASS. Shared header and rail, navy Bookshelf and Book One card. | [My Books](screenshots/after-kid-books.jpg) |
| Activities Center launcher | PASS. Existing four launch tiles and selectors preserved. | [Activities](screenshots/after-kid-activities.jpg) |
| Trophy Room | PASS. Shared hero, level, streak and badge card styling. | [Trophy Room](screenshots/after-kid-trophies.jpg) |
| Family Overview | PASS. Parent-specific header, child tiles and navy overview and progress panels. | [Overview](screenshots/after-family-overview.jpg), [progress](screenshots/after-family-progress-grid.jpg) |
| Family Hub child detail | PASS. Navy progress, reading places, rewards and notifications cards. | [Progress and reading places](screenshots/after-child-detail-progress.jpg), [rewards](screenshots/after-child-detail-rewards.jpg), [notifications](screenshots/after-child-detail-notifications.jpg) |
| Membership and settings | PASS. Navy outer and inset panels, current plan accent, and inset settings navigation. | [Access](screenshots/after-membership-access.jpg), [plan](screenshots/after-membership-plan.jpg), [settings](screenshots/after-membership-settings.jpg), [privacy](screenshots/after-membership-privacy.jpg), [notifications](screenshots/after-settings-notifications.jpg), [household](screenshots/after-settings-household.jpg), [PIN](screenshots/after-settings-pin.jpg) |
| Family Activities and Faith at Home | PASS. Shared navy cards. | [Activities](screenshots/after-family-activities.jpg), [Faith at Home](screenshots/after-family-faith.jpg) |
| Family Groups, Events and Store | PASS. Shared navy card fill and blue border. | [Groups](screenshots/after-family-groups.jpg), [Events](screenshots/after-family-events.jpg), [Store](screenshots/after-family-store.jpg) |
| Scripture Scramble | PASS. Shared navy game panel and light controls. | [Desktop](screenshots/after-game-scramble.jpg), [phone](screenshots/mobile-game-scramble.jpg) |
| Picture Puzzle | PASS. Shared navy game panel and internally scrollable 40-piece board at phone width. | [Desktop](screenshots/after-game-puzzle.jpg), [phone](screenshots/mobile-game-puzzle.jpg) |
| Courage Missions | PASS. Navy outer panel and matching inset mission cards. | [Missions](screenshots/after-activity-missions.jpg) |
| Coloring Headquarters and digital studio | PASS. Navy outer panel and tool chrome around the coloring workspace. | [Coloring](screenshots/after-activity-coloring.jpg), [studio](screenshots/after-activity-coloring-studio.jpg) |

The [screenshots directory](screenshots/) includes a phone image for each captured surface, with the `mobile-` prefix. The [computed style and browser records](computed-styles.json) cover 34 selectors on the R4-1 baseline and the R4-5 desktop and phone targets. No uncaught browser errors occurred. R4-1 recorded 11 duplicate React key errors in Family Hub, all absent on R4-5.

## Ruling and regression checks

David's TLC 2 ruling of November 29, 2026 at 11:08 a.m. CST is verified for both games. Both compute a navy gradient from `#0e315f` to `#081a39`, a blue `#3477bb` border, and light `#f4f8ff` text. At 390 px, both panels measured 366 px. At that width, the 40-piece puzzle workbench contained a 640 px board within its 334 px scrolling area. At 1440 px, the 20-piece board fit its 920 px workbench. Tile placement, hint, verse reveal, and puzzle piece swapping passed at both widths. [Game interaction and sizing evidence](game-checks.json)

Compared with R4-1, all five KEEP AS IS desktop screenshots were pixel-identical after JPEG decode. Both desktop games also matched exactly. QA Comet matched exactly, while QA Nova showed 784 differing pixels within the hero name region and retained the same template and personalization. Prior Round 3 findings for the existing kid trail-sign crop and 441 px document overflow at a 390 px viewport remain recorded. The game panels fit the viewport, and the known shell overflow does not change the shared-template verdict. Full phone viewport containment remains outside this verified game panel scope. See [Round 3 evidence](../round3-r3-5/README.md).

The comparison used the existing [capture harness](../round3-r3-5/capture.mjs), with the R4-1 and R4-5 Vite servers as `BASELINE_SITE` and `FIXTURE_SITE` and Chromium at 1440 × 900 and 390 × 844. The shared Family and activity template fixes were already present in `f3f98c5`, `49ca238`, and `f9226f6`. The shared navy game, containment, and shield adjustments were already present in `2694419`, `e69e734`, and `271c2cb`. No new source fix was required. All 348 app tests and the TypeScript and Vite production build passed.
