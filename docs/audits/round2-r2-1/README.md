# R2-1 — Family Hub consistency

Repository `eaglevisiondigital/dustincourageous`, remote `https://github.com/eaglevisiondigital/dustincourageous.git`. Branch `round2/r2-1-consistency` starts at Club line `29301138b40644a9f38973048834c656b497b1a9`. Implementation commits are `1d83caa13c4f792f521238d0cf26e279a71a70a7` and `217774d724b94a37619fe9bacd939f0770779637`.

| Item | Observation | Evidence |
| --- | --- | --- |
| TLC 1 — Family Hub cards | Progress Snapshot, Unlocked Rewards, and Notifications share the Family Progress card's navy gradient and blue border. Digital Reading Places has a blue divider and navy inset row. The rewards list styles use the same inset colors as saved reading places and unread notifications. | [Progress Snapshot and Reading Places](compare-family-progress-reading.webp), [Rewards and Notifications](compare-family-rewards-notifications.webp), [browser computed styles](computed-styles.json) |
| TLC 3 — Family hero | The full “NO FEAR HERE!” lettering is clear of the parent controls at 768, 1024, 1280, and 1440 px. At 390 px, the image crops before the sign. The shared kid hero rules render on KEEP AS IS pages, so their crop question remains a reference-page conflict. | [390 px](family-hero-390.webp), [768 px](family-hero-768.webp), [1024 px](family-hero-1024.webp), [1280 px](family-hero-1280.webp), [1440 px comparison](compare-family-hero.webp) |
| TLC 4 — Overview scroll | Inspected the whole overview from hero through reading history and notification history. Its Parent Approvals card joins the Family Progress and detail card gradient. Membership & Settings was captured as a separate tab. | [Desktop Overview](family-overview.webp), [Phone Overview](family-overview-390.webp), [Membership & Settings tab](family-membership.webp) |
| TLC 2 — Game surface | David's cream-versus-navy decision remains open for Scripture Scramble and Picture Puzzle. | [Activities capture](kid-activities.webp) |

The paired images show the local Club base on the left and the branch candidate on the right. Chromium rendered the app with a synthetic family and a mocked API. The baseline loaded the base revision of the changed stylesheet. The app served the existing checked-in art. The screenshots embedded in the conversation provided visual context. The original Q1 file bytes were unavailable, so exact Q1 side-by-side comparisons and source-file hash verification remain open.

## KEEP AS IS comparison

All five 1440 px kid captures had zero changed pixels against the Club baseline with matching fixture data and viewport. Scripture Scramble used a fixed randomized tile order in both captures. Hashes below are for the original local browser PNGs used to compare renders. The linked WebP exports are for viewing.

| Surface | Changed pixels | Shared render SHA-256 | Screenshot |
| --- | ---: | --- | --- |
| Adventure Home | 0 | `35abbb9dfa3088f784858bb876734bf42cdcf80fe44b652f0ff3a1ec0b6ef224` | [Home](kid-adventure-home.webp) |
| Bible Basecamp | 0 | `2f2c70488465847d1d1e59f5a0b71691e4092f2a548b02189d24eb89074bb156` | [Basecamp](kid-bible-basecamp.webp) |
| My Books | 0 | `18d5bc8e9bee4d7b4c0219c3a0b004fcaacaf11068f435e64565d89ba53cdffd` | [Books](kid-my-books.webp) |
| Activities | 0 | `5144e51d883a5b0dcc88306d0df1328263a8e3c973c385de72135e1b25299880` | [Activities](kid-activities.webp) |
| Trophy Room | 0 | `82c8aad0aae48873cd41ef2c23c9e3c636d17d237aa86b6b3539cc43f835493a` | [Trophies](kid-trophy-room.webp) |

Checks at the implementation head included `git diff --check`, 348 passing application tests and a successful production-mode Vite build. The build reported an existing bundle-size warning.
