# R3-1 Family Hub consistency

Repository `eaglevisiondigital/dustincourageous`, remote `https://github.com/eaglevisiondigital/dustincourageous.git`. Branch `round3/r3-1-consistency` starts at Round 2 consistency head `eca794f1103afc53cd31415e6cb952500256259f`, which is based on the Club line at `29301138b40644a9f38973048834c656b497b1a9`.

| Item | Verdict | Evidence |
| --- | --- | --- |
| TLC 1 — Family Hub dark-section break | DONE | Progress Snapshot, Unlocked Rewards and Notifications use the same navy gradient, border and text color as the Family Progress overview. Digital Reading Places inherits the snapshot's fill and has a blue divider. Unread notifications are inset navy. [Browser styles](computed-styles.json), [Snapshot and Reading Places](family-child-progress.webp), [Rewards and Notifications](family-rewards-notifications.webp). |
| TLC 3 — Family Overview banner | DONE | “NO FEAR HERE!” is fully readable at [761](family-hero-761.webp), [768](family-hero-768.webp), [1024](family-hero-1024.webp), [1280](family-hero-1280.webp) and [1440 px](family-hero-1440.webp). At [390](family-hero-390.webp) and [760 px](family-hero-760.webp) the crop ends before the lettering. |
| TLC 3 — Shared kid banners | CONFLICT | The inline Bookshelf, Basecamp and Trophy Room references show the incomplete sign or an overlapping hero badge. Their shared art treatment is part of the KEEP AS IS rendering. Changing the crop on these pages would change the approved reference rendering. [Bookshelf](kid-books.webp), [Basecamp](kid-basecamp.webp), [Trophy Room](kid-trophies.webp). |
| TLC 4 — Overview scroll | DONE | The overview maintains the navy card system through Parent Approvals, the Family Progress stat grid, child detail and the bottom notification history. [Full scroll](family-overview.webp), [Stat grid](family-progress-grid.webp), [Bottom detail](family-rewards-notifications.webp). |
| TLC 2 — Game surfaces | FINISHED THIS ROUND | David ruled that Scripture Scramble and Picture Puzzle use the navy card system. The shared game selectors, mobile containment and shield contrast are committed at `4826aeee603b6cc58af70bde84e80a4ce232d9fb`, `d0c1c4f91792e2f1259d6ad99c87acfef0aece5a` and `2549ba9671cddbd745ee5cb026c79d2dc448f5d9`. [Desktop and phone game verification](#tlc-2-game-reverification). |
| KEEP AS IS | DONE | The TLC 2 implementation is scoped to the two game panels. The Activities Center hero and four activity cards were checked against the pre-ruling build. Round 2 measured zero changed pixels against the Club base for all five kid pages before the TLC 2 ruling. [Round 2 browser record](../round2-r2-1/README.md). |

## Q1 reference comparison

Q1 references were visually inspected inline. The source image bytes and individual filename metadata were unavailable for compiling literal paired Q1 image files. The comparison below aligns each fresh browser capture with its visible Q1 counterpart by content. The checked-in Round 2 evidence also includes [paired renders from the Club base and branch](../round2-r2-1/README.md). These pairs use the local base and do not include the uploaded images.

| Visible Q1 counterpart | Current Round 3 capture | Comparison |
| --- | --- | --- |
| Walker Family banner and access panels | [Family Overview](family-overview.webp) | Navy system and outline colors align. Parent controls sit left of the fully visible trail sign on desktop. |
| See what they are building and Progress Snapshot | [Family Progress](family-progress-grid.webp), [Child Snapshot](family-child-progress.webp) | Former charcoal snapshot area uses the same navy gradient and blue border as the grid's wrapper. |
| Digital Reading Places, Unlocked Rewards and Notifications | [Reading Places](family-child-progress.webp), [Rewards and Notifications](family-rewards-notifications.webp) | Reading Places is inside the navy wrapper. Rewards and Notifications retain their paired layout with navy panels and unread rows. |
| Adventure Club Free and its benefits | [Membership & Settings](family-membership.webp), [Overview placement](family-overview.webp) | The membership access card uses the same navy fill and inset benefit tiles on both tabs. Verification of the other settings cards belongs to R3-5. |
| Hey, Sally!, Today’s Adventures and lower home sections | [Adventure Home](kid-home.webp) | Checked the shared header, scenic sidebar, hero, continuation and daily cards. |
| Truth for Sally | [Bible Basecamp](kid-basecamp.webp) | Checked the banner, Power Verse tabs and four explanation cards. |
| Sally’s Adventure Bookshelf | [My Books](kid-books.webp) | Checked the banner and book card. The current synthetic fixture does not populate all seven step rows. |
| Activities Center, Scripture Scramble, Picture Puzzle and resources | [Pre-ruling Activities capture](kid-activities.webp), [current game captures](#tlc-2-game-reverification) | The four activity cards retain the approved landing design. The two game panels now use navy under David's TLC 2 ruling. |
| Sally’s Trophy Room and its lower sections | [Trophy Room](kid-trophies.webp) | Checked the banner, level progress, three summary cards and empty states. Earned/next badge data is synthetic. |

Chromium re-screenshots used the local app and a mocked API with a synthetic family. Vendor browser calls and production data were outside this verification. Test results were 348 passing application tests and a successful local TypeScript and Vite build, with the existing bundle-size warning. `git diff --check` passed. Settings emitted the pre-existing duplicate React key warning on this base. The established fix `c9d7e4a` is on the prior template-verification line and belongs in R3-5's broader settings verification.

## TLC 2 game reverification

| View | Scripture Scramble | Picture Puzzle |
| --- | --- | --- |
| 1440 px desktop | [Navy panel with selected tile, hint and verse](scripture-scramble-1440.webp) | [Navy panel with 20-piece game](picture-puzzle-1440.webp) |
| 390 px phone | [Navy panel with wrapped controls and selected tile](scripture-scramble-390.webp) | [Navy panel with scrollable 40-piece game](picture-puzzle-390.webp) |

Local Chromium with the synthetic Sally fixture returned an identical navy gradient, border and foreground for both games at both widths. Scramble tile placement, hints and the verse reveal worked. The puzzle accepted selection and swapping, scene changes and the preview toggle. The 390 px puzzle showed a 334 px workbench viewport containing the 640 px board, so the puzzle scroll stays inside the workbench. [Computed styles and interaction checks](game-checks.json)

The Activities Center hero and four activity cards had zero changed pixels at 1440 px. Their 390 px captures had identical dimensions and card content. The background and shadow pixels between cards shifted with the changed game panel height. The pre-existing narrow child-switcher overflow still expands the app shell on this Club base. The game panels fit within the viewport. [Phone hero comparison, baseline on left](landing-hero-390-comparison.webp), [phone card comparison, baseline on left](landing-cards-390-comparison.webp)

The final TLC 2 CSS passed all 348 application tests, the local TypeScript and Vite build, and `git diff --check`. The pre-existing Vite bundle-size warning remained.
