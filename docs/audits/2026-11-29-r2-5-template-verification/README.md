# R2-5 Family Hub template verification

Repository **eaglevisiondigital/dustincourageous**. Implementation commit `3f0aea7a059110a42e163e2145c532890b60ab1a` follows R2-1's `217774d724b94a37619fe9bacd939f0770779637` hero and card work. The verified change is shared CSS under `data-template="dc-global-v1"`. The activity selectors apply inside the two opened activity panels and the coloring studio, independently of the KEEP AS IS Activities Center launcher. The case for keeping both cream game surfaces remains open with David.

The original 28 Q1 images were unavailable as files in this workspace. Inline Q1 images guided the visual criteria. The results below describe the local Chromium fixture, so the exact transported side-by-side acceptance remains open. The fixture uses only synthetic household, child, notification and reading records. Supabase requests were intercepted and the shield/Book One cover were served from checked-in artwork. The captures cover 1440 × 900 and 390 × 844. The full Family Overview image starts at the top and records the page through the child detail sections. Element-only captures temporarily unstick the header during image capture.

| Surface | R2-1 baseline | R2-5 verification | Desktop evidence |
| --- | --- | --- | --- |
| Family Overview and progress grid | PASS | PASS | [Overview including full scroll](screenshots/after-family-overview.jpg), [progress grid](screenshots/after-family-progress-grid.jpg) |
| Child detail, Progress Snapshot, Digital Reading Places, rewards and notifications | PASS | PASS with shared navy card/border | [Snapshot and reading](screenshots/after-child-detail-progress.jpg), [rewards](screenshots/after-child-detail-rewards.jpg), [notifications](screenshots/after-child-detail-notifications.jpg) |
| Membership access | PASS | PASS | [Access card](screenshots/after-membership-access.jpg) |
| Membership settings and plan card | FAIL, charcoal surfaces | PASS, navy with gold accent for the active plan | [Before](screenshots/before-membership-settings.jpg), [settings](screenshots/after-membership-settings.jpg), [plan](screenshots/after-membership-plan.jpg) |
| Order history, referral/support, privacy controls, notifications, household and PIN | FAIL, charcoal surfaces | PASS, shared navy surfaces | [Privacy](screenshots/after-membership-privacy.jpg), [notifications](screenshots/after-settings-notifications.jpg), [household](screenshots/after-settings-household.jpg), [PIN](screenshots/after-settings-pin.jpg), [computed styles](computed-styles.json) |
| Family Activities and Faith At Home | FAIL, charcoal surfaces | PASS, shared navy surfaces | [Family activities](screenshots/after-family-activities.jpg), [Faith At Home](screenshots/after-family-faith.jpg) |
| Groups and Events | FAIL, charcoal surfaces | PASS, shared navy surfaces | [Groups](screenshots/after-family-groups.jpg), [Events](screenshots/after-family-events.jpg) |
| Family Store tab | FAIL, charcoal hero, catalog and cart | PASS, Family Hub card treatment | [Before](screenshots/before-family-store.jpg), [Store tab](screenshots/after-family-store.jpg), [computed styles](computed-styles.json) |
| Kid Adventure Home and personalized second and third child | PASS, shared shell | PASS, shared shell and changing child name | [Home](screenshots/after-kid-home.jpg), [Ranger](screenshots/after-kid-personal-ranger.jpg), [Explorer](screenshots/after-kid-personal-explorer.jpg) |
| Bible Basecamp | PASS | PASS, local KEEP AS IS regression | [Basecamp](screenshots/after-kid-bible.jpg) |
| My Books | PASS | PASS, local KEEP AS IS regression | [Bookshelf](screenshots/after-kid-books.jpg) |
| Activities Center launcher | PASS | PASS, local KEEP AS IS regression | [Activities](screenshots/after-kid-activities.jpg) |
| Trophy Room | PASS | PASS, local KEEP AS IS regression | [Trophy Room](screenshots/after-kid-trophies.jpg) |
| Scripture Scramble and Picture Puzzle | PASS against each other | PASS against each other, identical cream gradient, red border and text color | [Scramble](screenshots/after-game-scramble.jpg), [Puzzle](screenshots/after-game-puzzle.jpg) |
| Courage Missions | FAIL, cream surface | PASS, shared navy panel and card styles | [Before](screenshots/before-activity-missions.jpg), [Missions](screenshots/after-activity-missions.jpg) |
| Coloring Headquarters and opened digital studio | FAIL, cream and pale activity surfaces | PASS, shared navy chrome around the original printable/canvas | [Before](screenshots/before-activity-coloring.jpg), [Headquarters](screenshots/after-activity-coloring.jpg), [open studio](screenshots/after-activity-coloring-studio.jpg) |

[Mobile verification captures](screenshots/) use the `mobile-` prefix. [Computed styles](computed-styles.json) record the rendered fills, borders and text colors at each sampled surface. The browser reproduced React's duplicate-key console warnings in the Membership & Settings and Family Store trees at both revisions. These are outside the styling change. The app build and all 348 app tests passed. The live signed-in and transported Q1 comparison remain open. The shared kid crop remains an R2-1 visual-lock conflict wherever changing it would alter a KEEP AS IS reference.

## Desktop regression hashes

These before and after Chromium captures were byte-identical at 1440 × 900.

| Captured surface | SHA-256 |
| --- | --- |
| kid-home | `9fd12b4ad5ac4c9ed6ac3ef9d89bf848623fff28e081577894733c19f7ea10a5` |
| kid-bible | `132419a4e14fbf9417a47dcc8372768f9dd386a30b505c672e5eee8c2c075b18` |
| kid-books | `bfbdc72f71d12cbf9fad2c114124ef3d8c9c50d3031190d877587365e0514aae` |
| kid-activities | `757e2d05cdd69f6fa749ac1eef0602b448627e550e02b23662ecd0aca9a08216` |
| kid-trophies | `2fcece78bd6bfd1fa1806464ebd00c90b6e02782ab577dc5dc9553af8b0faae1` |
| kid-personal-ranger | `8c534651e8567d11d5c7d3a0dcbd9742fb01baf735ae3e3a2fd6318c704901d9` |
| kid-personal-explorer | `82dbe1236e5ad15dd10371763806df5fe8bb2a018e2cd296c60d6461a7624235` |
| game-scramble | `ccd90f1fae1629172c1f4b5f70a3f6f64828c490d4800fbf9f55211814ae269c` |
| game-puzzle | `b6c4fc977d3f96bf099b4bb506976d55f9f6374196f0c3c30fd33c6574ba35d8` |

The [fixture script](capture.mjs) can be run from the repository root with Chromium, Playwright Core and a local Vite process. Set `VITE_SUPABASE_URL=https://r21fixture.invalid` and `VITE_SUPABASE_PUBLISHABLE_KEY=fixture` in the Vite process on port 5185. Set `PLAYWRIGHT_MODULE` to the Playwright Core `index.mjs` path when running the script. `FIXTURE_SITE`, `CHROMIUM_PATH` and `EVIDENCE_DIR` override the defaults.
