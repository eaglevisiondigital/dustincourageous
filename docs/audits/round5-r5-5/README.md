# Round 5 Adventure Club template verification

Repository `eaglevisiondigital/dustincourageous` at `https://github.com/eaglevisiondigital/dustincourageous.git`. Branch `round5/r5-5` started from PR #2 head `dc98b4c`, the Club code head reported by R5-1. The shell fix is `c992e44` and the activity shield contrast fix is `a1a330c`.

The Q1 manifest lists 28 filenames and the submission contains 28 inline previews. The previews omit individual filename metadata, so the manifest names could be inventoried but could not be matched independently to the inline attachments. The approved Kids Home image and Sally and Walker Family Hub references were used for the branded shell, illustrated rail and heroes, navy panels, borders, and red and gold accents. Captures use a synthetic local household with deterministic fixture data. The fixture does not exercise live accounts or render the seven individual Book One step records.

## Mobile shell

At the baseline head and a 390 px viewport, the kid shell's `.app-body` box was 390 px but its single grid track was 441.25 px. The rail and main boxes and the document expanded to 441 px while the header stayed 390 px. This reproduced the Round 4 finding on all kid surfaces. Family Hub's document was already 390 px. [Baseline measurements](baseline-390.json) · [Before](screenshots/baseline-phone-390-kid-home.jpg) · [After](screenshots/phone-390-kid-home.jpg)

The shared kid grid set its narrow track to `1fr`, whose automatic minimum let the rail and main content's intrinsic sizing enlarge the column. The shared shell now uses `minmax(0,1fr)` at the existing 1100 px breakpoint. The track, rail, main, and document now match the 390 px viewport. At each of 320, 390, and 430 px, the document scroll width equals the viewport for all 35 checks. At 390 px, the 40-piece puzzle retains a 640 px board and reaches its full 306 px internal scroll range inside a 334 px workbench. [Browser measurements and interactions](computed-styles.json) · [320 and 430 px measurements](phone-edges.json)

The Courage Missions and Coloring Headquarters shield images were near-black because a previous cream-panel style multiplied the artwork against the navy background. The shared activity header shield rule now uses the same silhouette clip as Scripture Scramble, preserving the red and silver artwork. The rule targets the open activity headings. [Missions before](screenshots/baseline-desktop-activity-missions.jpg) · [Missions after](screenshots/desktop-activity-missions.jpg) · [Coloring after](screenshots/desktop-activity-coloring.jpg)

## Surface results

| Surface | Result | Desktop | Phone |
| --- | --- | --- | --- |
| Kid Adventure Home | PASS. Illustrated hero, continue and verse cards, four activity links, stats, and shared rail. | [Screenshot](screenshots/desktop-kid-home.jpg) | [Screenshot](screenshots/phone-390-kid-home.jpg) |
| Kid personal home for QA Comet | PASS. Personalized name and selected rail entry inherit the same template. | [Screenshot](screenshots/desktop-kid-personal-comet.jpg) | [Screenshot](screenshots/phone-390-kid-personal-comet.jpg) |
| Kid personal home for QA Nova | PASS. Personalized name and selected rail entry inherit the same template. | [Screenshot](screenshots/desktop-kid-personal-nova.jpg) | [Screenshot](screenshots/phone-390-kid-personal-nova.jpg) |
| Bible Basecamp | PASS. Shared shell and navy Power Verse content with four inset guidance cards. | [Screenshot](screenshots/desktop-kid-bible.jpg) | [Screenshot](screenshots/phone-390-kid-bible.jpg) |
| My Books | PASS for the template. The Book One card and progress surround use the same navy styling. Individual step rows are outside this fixture. | [Screenshot](screenshots/desktop-kid-books.jpg) | [Screenshot](screenshots/phone-390-kid-books.jpg) |
| Activities Center | PASS. Four illustrated launcher cards and existing selectors. | [Screenshot](screenshots/desktop-kid-activities.jpg) | [Screenshot](screenshots/phone-390-kid-activities.jpg) |
| Trophy Room | PASS. Shared hero, level card, streak and badge panels. | [Screenshot](screenshots/desktop-kid-trophies.jpg) | [Screenshot](screenshots/phone-390-kid-trophies.jpg) |
| Family Overview | PASS. Parent controls, illustrated hero, navy child cards, access and progress. | [Screenshot](screenshots/desktop-family-overview.jpg) | [Screenshot](screenshots/phone-390-family-overview.jpg) |
| Family child detail | PASS. Navy progress, reading position, reward, and notification cards. | [Progress](screenshots/desktop-child-detail-progress.jpg), [rewards](screenshots/desktop-child-detail-rewards.jpg), [notifications](screenshots/desktop-child-detail-notifications.jpg) | [Progress](screenshots/phone-390-child-detail-progress.jpg), [rewards](screenshots/phone-390-child-detail-rewards.jpg), [notifications](screenshots/phone-390-child-detail-notifications.jpg) |
| Membership and settings | PASS. Matching plan, access, privacy and settings chrome with gold current-plan accent. | [Plan](screenshots/desktop-membership-plan.jpg), [access](screenshots/desktop-membership-access.jpg), [settings](screenshots/desktop-membership-settings.jpg) | [Plan](screenshots/phone-390-membership-plan.jpg), [access](screenshots/phone-390-membership-access.jpg), [settings](screenshots/phone-390-membership-settings.jpg) |
| Family Activities and Faith at Home | PASS. Navy card system. | [Activities](screenshots/desktop-family-activities.jpg), [Faith](screenshots/desktop-family-faith.jpg) | [Activities](screenshots/phone-390-family-activities.jpg), [Faith](screenshots/phone-390-family-faith.jpg) |
| Family Groups, Events, and Store | PASS. Navy cards, soft blue borders, shared parent shell. | [Groups](screenshots/desktop-family-groups.jpg), [Events](screenshots/desktop-family-events.jpg), [Store](screenshots/desktop-family-store.jpg) | [Groups](screenshots/phone-390-family-groups.jpg), [Events](screenshots/phone-390-family-events.jpg), [Store](screenshots/phone-390-family-store.jpg) |
| Scripture Scramble | PASS. Navy panel under TLC 2. Tile placement, hint, and verse reveal exercised. | [Screenshot](screenshots/desktop-game-scramble.jpg) | [Screenshot](screenshots/phone-390-game-scramble.jpg) |
| Picture Puzzle | PASS. Navy panel under TLC 2. Piece swapping and picture reveal exercised on the 40-piece board. | [Screenshot](screenshots/desktop-game-puzzle.jpg) | [Screenshot](screenshots/phone-390-game-puzzle.jpg) |
| Courage Missions | PASS after the activity shield fix. Navy outer and inset cards with restored shield contrast. | [Screenshot](screenshots/desktop-activity-missions.jpg) | [Screenshot](screenshots/phone-390-activity-missions.jpg) |
| Coloring Headquarters and studio | PASS after the activity shield fix. Navy panels and tool controls around the coloring workspace. | [Coloring](screenshots/desktop-activity-coloring.jpg), [studio](screenshots/desktop-activity-coloring-studio.jpg) | [Coloring](screenshots/phone-390-activity-coloring.jpg), [studio](screenshots/phone-390-activity-coloring-studio.jpg) |

David's November 29, 2026, 11:08 a.m. CST TLC 2 ruling is reflected in both games' navy gradient from `#0e315f` to `#081a39`, blue `#3477bb` border, and light `#f4f8ff` text.

All five KEEP AS IS desktop captures were pixel-identical between the baseline and the final candidate after JPEG decode. [Pixel comparison](desktop-comparison.json)

The only source change affecting those pages is the intended narrow-shell containment fix. There were no uncaught browser errors or console errors.

The [fixture harness](../round3-r3-5/capture.mjs) ran Chromium at 1440 × 900 and 390 × 844 for screenshots and at 320 and 430 px for additional geometry checks. Run it from the repository root against a local Vite server configured with `VITE_SUPABASE_URL=https://r21fixture.invalid` and `VITE_SUPABASE_ANON_KEY=fixture-local-only`. Set `FIXTURE_SITE` to the Vite URL, `CAPTURE_WIDTHS=1440,390` and `EVIDENCE_DIR=docs/audits/round5-r5-5/screenshots`. The harness intercepts fixture traffic locally.

The Club suite passed 348 of 348 tests, and the Vite production build and TypeScript check passed. Vite emitted its chunk-size warning. [Test output](club-test.txt) · [Build output](club-build.txt)
