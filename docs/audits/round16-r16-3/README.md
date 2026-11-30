# R16-3 Club and Store verification

Production serves the marketing site from `main` at `57b37be469569b909095172de0cd5bc392a755b8`. Netlify's current deploy `6aa23a457443fc00089deafe` returned `state=ready`, `context=production`, `branch=main`, and `available_functions=[]`. The site cannot take a payment. Club merge HOLD. [Current production deploy][production]

| Line | GitHub opening head | Scope |
| --- | --- | --- |
| Club draft PR #2 | `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2` | Exercised in an isolated exact checkout. No Club application changes were needed for the checked Round 15 remainders. |
| Store draft PR #3 | `e880e9da5fc385eea378bc6c108d10d1fad89d20` | This handoff branch descends from this exact GitHub head. Its Store runtime changes end at `0fa583e02c2ba841ecbe088e983a7b55a384e3b0`. |
| Club base | `29301138b40644a9f38973048834c656b497b1a9` | `build/adventure-club-app` |
| Public `main` | `57b37be469569b909095172de0cd5bc392a755b8` | Published marketing site. |

These are the heads established by R16-1. At read-back, both PRs were open, draft and unmerged. R15-2's committed Club and Store closing record is `f330a112c68e38b810b7ae26203acc7a464776ad`. R15-4's committed completeness record is `bc0ae01bad3f7b59d27bfc4bac7669c1b62b7080`. [R16-1 foundation][foundation] · [Club PR][club-pr] · [Store PR][store-pr] · [R15-2][r15-2] · [R15-4][r15-4]

## Club acceptance package and walkthrough

**PR #2 stands DAVID-TEST-READY at `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2` on the documented exact-checkout route.** The engineering browser walkthrough used synthetic Auth, PIN, and household responses backed by no hosted account. David owns the signed-in desktop and phone walkthrough and then his separate merge word. The merge stays HELD until the walkthrough passes and David's own test pass stands complete. [Test package on PR #2][package]

`git log -1 --format=%H -- docs/audits/round6-r6-2/DAVID_TEST.md` returned `0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3`. Full content read back using `git show HEAD:docs/audits/round6-r6-2/DAVID_TEST.md`, SHA-256 `ca45430595337d301280be0d871410b6fe1eb5a52cdbf14d18d3a6160fb44e7b`. It gives the adult and child route, eight surfaces, the tier and policy checks, the exact checkout fallback and David's report format. [Full source read-back](club/source-and-package.log)

`curl -fsS -o /dev/null -w ... https://deploy-preview-2--dustincourageous.netlify.app/` returned `curl: (22) The requested URL returned error: 403` and `hosted preview HTTP 000`. The same GET against the local Vite URL returned `exact local preview HTTP 200`. The locally verified source was the detached PR #2 SHA named above. This verifies the package's fallback and leaves direct hosted acceptance to David.

| Package step | Round 16 observed result |
| --- | --- |
| Local fallback | **PASS.** “exact local preview HTTP 200.” |
| Sign in, choose Sally, lock and unlock | **PASS.** “PASS synthetic adult sign-in; Walker Family loaded”, “PASS Sally View Adventure, then Lock Kid View” and “PASS locked Kid View and synthetic PIN unlock restored Family Hub.” |
| Adventure Home | **PASS.** Sally, QA Comet and QA Nova each displayed personalized headings on the shared template and reached each document scroll limit. |
| Bible Basecamp | **PASS.** “For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind.” Memory, Devotionals, Who I Am and Prayer reached their limits. |
| My Books | **PASS.** “PASS seven Book Adventure steps.” A separate synthetic two-page digital reader opened, decoded, advanced, saved each position, displayed its page text and closed at all four widths. |
| Activities Center | **PASS.** Scripture Scramble, Puzzle, Courage Missions, Coloring and the digital coloring studio opened. |
| Scripture Scramble | **PASS.** “PASS Scripture Scramble tile, hint and verse; theme linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57)).” |
| Picture Puzzle | **PASS.** “PASS Picture Puzzle 40 pieces; selected 2 pieces to swap; theme linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57)).” The document width stayed within the viewport with the Champion workbench rendered. |
| Trophy Room | **PASS.** Selected-child Trophy Room reached each measured document limit. |
| Family Hub, membership and policies | **PASS.** Overview, child detail, Family, Groups, Events, Store, Settings, checkout return and the exact locked policy checked in each authenticated placement. “PASS Club checkout is disabled Checkout coming soon.” |

[Browser transcript](club/browser.log) · [Reader transcript](club/reader.log) · [Browser screenshots](club/screenshots)

### Membership, returns and content

Family Settings and unauthenticated family signup each rendered “Child $9.99 / month”, “Family $19.99 / month”, “Ministry or homeschool $49.00 / month” and “Paid enrollment is not open yet. Offered by Dustin Courageous LLC, DBA Dustin Courageous.” Tier cards had zero enrollment buttons. Exact bytes for Club and Store `shared/club-membership-tiers.json` matched (SHA-256 `8dabea2fe220203d9d2bc42b9aa1eea6bca44781746a83055c2bf6ab494d0841`). The shared signup fix remains at `4cac35d3eb9264b803676fae1a6e730c1cb58483`. [Source](club/source-and-package.log) · [Desktop Settings](club/screenshots/desktop-membership-tiers.jpg) · [Phone Settings](club/screenshots/phone-390-membership-tiers.jpg) · [Desktop Signup](club/screenshots/desktop-signup-tiers.jpg) · [Phone Signup](club/screenshots/phone-390-signup-tiers.jpg)

Each Club row below was read back from the original source or exact candidate Chromium. The Store insertion-point record, including the legacy mirror, and raw and rendered quotations are in the Store record. [Store returns audit](store/README.md)

| Club placement | Exact read-back |
| --- | --- |
| Root `shipping-returns.html#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Club legacy `dustin-courageous-netlify/shipping-returns.html#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Shared `shared/returns-policy.json` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Populated cart, FamilyStore | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Canceled checkout return, FamilyStore | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Orders & Fulfillment, OrderHistoryCard | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |

The targeted Club frontend search found no `Dear Jesus,` and no matches for `occult|witchcraft|sorcery|horror|haunted|possessed|jump scare|scary|nightmare|devil|satan|demon|lucifer|beelzebub`. Its prayer creation prompts use “Dear God,”. R15-4 lists the exact published-content SELECT output on the unchanged candidate, including `12` records, `0` devil-name hits, `0` occult or horror hits and `7` fear references. Its contextual review describes fear as answered with faith. This round's UI used the fixture and did not independently read hosted published rows. [Current source transcript](club/source-and-package.log) · [Prior published-content evidence][r15-4]

### Club build, recovery, and production guard

```text
$ npm test
ℹ tests 348
ℹ pass 348
ℹ fail 0
ℹ skipped 0
$ npm run build
✓ built in 1.00s
$ ./node_modules/.bin/tsc --ignoreConfig --noEmit --noCheck --noResolve --skipLibCheck --target es2022 --module esnext ../supabase/functions/*/index.ts
Edge Function syntax exit 0
```

The pinned Supabase CLI local rerun passed 14 SQL suites, 94 Auth/PostgREST checks and the post-test catalog, invariants and paused schedule verification. It recorded `RESTORE=0`, `AUTH_POSTGREST=0`, `VERIFY=0` and `STOP=0`. The exact-SHA GitHub recovery job corroborates it. Netlify config was parsed for both candidate selections. For both `netlify.toml` and `club-app/netlify.toml` the exact preview releases `dist` with the SPA rewrite, the production ignore guard exits 0, and an attempted production Club build exits 1. Main resolves to `publish = "."` and `node scripts/social-preview.cjs`. This round only read production metadata. [Checks](club/checks.log) · [Recovery](club/recovery.log) · [Config and guard output](club/source-and-package.log) · [GitHub CI build][club-build] · [GitHub CI recovery][club-recovery]

## TLC 3 and TLC 4

**TLC 3 CLOSED, re-verified.** The shared hero fix `c06b8f68c7f23d030444ff4aa373dc83b08f8aef` is in the exact Club head. Each listed screenshot was visually checked. The seven shared story heroes show “NO FEAR HERE!” in full. Activities Center keeps its distinct approved “ADVENTURE AWAITS!” banner. [Shared template fix][hero-fix]

| Hero | Desktop 1440 | Phone 390 |
| --- | --- | --- |
| Family Overview | [Desktop](club/screenshots/desktop-family-overview.jpg) | [Phone](club/screenshots/phone-390-family-overview.jpg) |
| Sally Adventure Home | [Desktop](club/screenshots/desktop-kid-home.jpg) | [Phone](club/screenshots/phone-390-kid-home.jpg) |
| QA Comet Adventure Home | [Desktop](club/screenshots/desktop-kid-personal-comet.jpg) | [Phone](club/screenshots/phone-390-kid-personal-comet.jpg) |
| QA Nova Adventure Home | [Desktop](club/screenshots/desktop-kid-personal-nova.jpg) | [Phone](club/screenshots/phone-390-kid-personal-nova.jpg) |
| Bible Basecamp | [Desktop](club/screenshots/desktop-kid-bible.jpg) | [Phone](club/screenshots/phone-390-kid-bible.jpg) |
| My Books | [Desktop](club/screenshots/desktop-kid-books.jpg) | [Phone](club/screenshots/phone-390-kid-books.jpg) |
| Trophy Room | [Desktop](club/screenshots/desktop-kid-trophies.jpg) | [Phone](club/screenshots/phone-390-kid-trophies.jpg) |
| Activities Center | [Desktop](club/screenshots/desktop-kid-activities.jpg) | [Phone](club/screenshots/phone-390-kid-activities.jpg) |

**TLC 4 CLOSED for the fixture surfaces.** All four widths reported “42 measured; zero document overflow, uncaught browser errors or console errors.” The separately exercised synthetic reader modal reached its own scroll limit at all four widths. The protected publication and David's live QA account remain outside the fixture. [Per-surface results](club/scroll-results.md) · [Round 15 baseline][r15-scroll]

## Round 15 completeness remainders

| Remainder | Round 16 disposition |
| --- | --- |
| Fictional parent checkout/Auth fixture and published Club preview | Engineering test package and three authenticated returns placements re-verified. **DIAGNOSED-AND-OWNED, DAVID** for exercising the real account; live preview URL is inaccessible from this environment. |
| Raw and legacy paperback literals | **DIAGNOSED-AND-FIXED** at `e033feba67c4e258f619f41312f21ab30e0eebab`. These literals now reflect the configured `$14.99` amount. |
| Standalone Gear and Gift Box, catalog rate display | **DIAGNOSED-AND-FIXED** at `e033feb`. The draft shows already approved prices and pending shipping before checkout. **DIAGNOSED-AND-OWNED, DAVID** for providing the rate field; `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` remains unset. |
| Priority quote and label beyond one book | **DIAGNOSED-AND-FIXED** in the synthetic Store candidate by `e6aa017acfd347b09193bfd8233408e1bd4e3aad` and `0fa583e02c2ba841ecbe088e983a7b55a384e3b0`. Standard shipping remains `$7.99 per book`; priority is `$14.99 for one book`. The server rejects ineligible new priority submissions before the synthetic store is opened. A restored multi-book test attempt with an existing reference stays held until explicit action. |
| Integration of prior held attempts with activation | **DIAGNOSED-AND-OWNED, ENGINEER R16-1** on the activation seam. Coordinate R16-1 and R16-3 changes in an authorized successor. Reconcile the original request against the historical held record before permitting a new charge or quote. The draft's synthetic browser hold does not implement real-attempt reconciliation. |
| 390px homepage horizontal overflow and clipped Club form | **DIAGNOSED-AND-FIXED** at `e033feb` in both Store draft marketing trees. Before `390/434`, after `390/390` and fully contained form. The 320/430/1440px checks also passed. |
| Main marketing copy still says Pre-Order Now, Pre-Order Book #1, Shop Books | **DIAGNOSED-AND-OWNED, ENGINEER R16-3** for a separately authorized marketing release. Both checked drafts already read Get Pre-Order Updates, Get Book #1 Updates, and Explore Books. No production publish was performed. |
| Amazon and KDP listing, Book One physical inventory | R16-4 owns checkpoint and unresolved David supply. The approval does not follow from the release date or page count. |
| Payment-readiness proof and duplicate-submission seam | **DIAGNOSED-AND-OWNED** by R16-1 and R16-2 respectively. No synthetic proof here asserts provider readiness. |

**Store Book One CLOSED.** The No-Fear Secret™, September 30, 2026. Preview displays `$14.99` paperback, `$19.99` hardcover, `$7.99` standard per book and `$14.99` priority for one book. Card and story use the navy palette at both widths. **Store Book Two CLOSED for the release-update surface.** Little Kids Can Do BIG Things Miracle™, October 30, 2026. Navy card and story at both widths, updates-only, no invented price, shipping quote or checkout SKU. The title and date checks use the committed release schedule because the original go-live list was unavailable. [Store and Book evidence](store/README.md)

**Book One print page count CLOSED, re-verified.** The authoritative committed source states 39 print interior pages. The ordered digital reader is 40 images, inclusive of its separate front cover. [Page-count closure](book-one-page-count.md)

[production]: https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe
[club-pr]: https://github.com/eaglevisiondigital/dustincourageous/pull/2
[store-pr]: https://github.com/eaglevisiondigital/dustincourageous/pull/3
[package]: https://github.com/eaglevisiondigital/dustincourageous/blob/ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2/docs/audits/round6-r6-2/DAVID_TEST.md
[r15-2]: https://github.com/eaglevisiondigital/dustincourageous/blob/f330a112c68e38b810b7ae26203acc7a464776ad/docs/audits/round15-r15-2/README.md
[r15-4]: https://github.com/eaglevisiondigital/dustincourageous/blob/bc0ae01bad3f7b59d27bfc4bac7669c1b62b7080/docs/audits/round15-r15-4/README.md
[r15-scroll]: https://github.com/eaglevisiondigital/dustincourageous/blob/f330a112c68e38b810b7ae26203acc7a464776ad/docs/audits/round15-r15-2/scroll-results.md
[club-build]: https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46481667495/job/142070347869
[club-recovery]: https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46481667495/job/142070347139
[hero-fix]: https://github.com/eaglevisiondigital/dustincourageous/commit/c06b8f68c7f23d030444ff4aa373dc83b08f8aef
[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/e590e46cc3fc53014aa67d61d3f713db237a3a97/docs/launch/2026-11-30-round16-foundation.md
