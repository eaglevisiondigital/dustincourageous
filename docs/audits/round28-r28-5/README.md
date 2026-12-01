Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · `codex/r28-5` from verified `main 57b37be469569b909095172de0cd5bc392a755b8`.

# Round 28 final verification

**NOT READY.** 36 READY / 36 NOT READY of 72. The open gates have 7 ENGINEER, 21 DAVID and 8 MERCHANT SIDE owners. Zero gate verdict or owner changes from Round 27. Club, Storefront and Payments remain **NOT READY**. The inventory preserves all 72 gate names and includes all owner actions. [Re-issued inventory](launch-gate-inventory.md) · [Executed reconciliation](gate-reconciliation.log)

**The site cannot take a payment.** Fresh Netlify read-back identified the current ready deploy as `6aa23a457443fc00089deafe`. Its response returned `"context":"production","branch":"main","commit_ref":"57b37be469569b909095172de0cd5bc392a755b8","available_functions":[]`. The summary reported “No functions deployed” and “No edge functions deployed.” [Netlify production](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe) · [Provider output](provider.log)

## GitHub delivery and PR state

At consolidation, `git ls-remote origin` and GitHub's PR metadata matched every reported head. The build contains the exact PR #2 head as an ancestor, and its merge has the pre-merge build and PR head as its parents. R28-2 and R28-3 started from main and worked on its verified merged Club descendant in isolated worktrees. Their ranges from that descendant contain zero additional merges. The R28-1, R28-4 and R28-5 worktrees start from main. The ancestry check returned zero excluded historical tip identities. The checkout lacked a local `origin/HEAD` symref, so the local command was corrected to resolve `origin/main` and the remote default was read from GitHub. [Initial ancestry](ancestry.log) · [Consolidation refs](consolidation-refs.log) · [PR metadata](provider.log)

| Ref | Verified revision and standing state |
| --- | --- |
| `main` | `57b37be469569b909095172de0cd5bc392a755b8`. The current Netlify production revision. |
| `build/adventure-club-app` | `5d6bf8c76125f2f46dae7cd15fd0b66e72a0a563`. PR #2 merge commit. [Commit](https://github.com/eaglevisiondigital/dustincourageous/commit/5d6bf8c76125f2f46dae7cd15fd0b66e72a0a563) |
| PR #2 | Candidate `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2`. GitHub returned `"state":"closed","draft":false,"merged":true,"base":"build/adventure-club-app","merge_commit_sha":"5d6bf8c76125f2f46dae7cd15fd0b66e72a0a563"`. [PR #2](https://github.com/eaglevisiondigital/dustincourageous/pull/2) |
| PR #3 | `512be6123f688b9cb82915f9d20aeadec6311198`. GitHub returned `"state":"open","draft":true,"merged":false,"base":"main"`. [PR #3](https://github.com/eaglevisiondigital/dustincourageous/pull/3) |
| `codex/r28-1` | `e86fdc0f5f50287a29f7d35e797200314c3d8cce`. **MERGED AND VERIFIED · FORM A**. [Foundation][r28-1] |
| `codex/r28-2` | `28975882a994837d956e84366d64f3a05e8794be`. **FIXED ON EVIDENCE** on the handoff branch. [Shield report][r28-2] |
| `codex/r28-3` | `cd2f4160625866f48831dd98ff25f238aa46e883`. Seven ENGINEER gates **DIAGNOSED-AND-OWNED**. Prayer validator **FIXED ON EVIDENCE** on the handoff branch. [Engineering report][r28-3] |
| `codex/r28-4` | `ced38883f47bf2a11b6df45c4a7eb28e053ad92b`. **FORM AWAITING**. [Activation report][r28-4] |

David passed the Club walkthrough at 01:55 CST on December 1, 2026, naming the separate kids-page icon defect. He gave the merge word at 01:56 CST, “Club test passed, merge PR #2”. His separate target ruling reads “FORM A: merge PR #2 into build/adventure-club-app, exactly as targeted.” The merge closed **MERGED AND VERIFIED · FORM A**. GitHub required the draft lift as a merge mechanic. The Club build-to-main step awaits its own later authorization. [Verbatim addendum and merge execution][r28-1] · [Target decision row](launch-gate-inventory.md#pr-2-target-decision)

Netlify reports the exact Store PR #3 preview deploy `6b0e27bdd909d2287fbd374d` as `"state":"ready","context":"deploy-preview","review_id":3,"published_at":null`, with one named `store-preview` function at `/api/store-preview`. The provider establishes the preview artifact. **DIAGNOSED-AND-OWNED · DT.** The hosted production shipping-and-returns and Club routes and the Store preview route each returned `curl: (56) CONNECT tunnel failed, response 403` and `HTTP 000`. DT owns direct route read-back from a permitted network. [Preview metadata](provider.log) · [Hosted command output](hosted.log) · [Netlify preview](https://app.netlify.com/projects/dustincourageous/deploys/6b0e27bdd909d2287fbd374d)

## Ruled prices, shipping and returns

**Gift Box shipping CONFIGURED.** R28-1 reconciled Round 26's “unset” statement as a stale record discrepancy. David's ruling at 14:34 CST on November 30, 2026 is **RULED AND CLOSED**. The independent build and runtime check on exact Store PR #3 `512be61` and activation pin `91f4362` returned `scripts/store-functions/store-preview/shipping.mjs:12` with `const giftBoxPerBoxCents = Object.freeze({ standard: 1500, priority: 2299, overnight: 4500 });`. [R28-1 item (9)][r28-1] · [Fresh commands and results](rates-runtime.log)

| Ruled rate | Read-back on both Store revisions | One box | Two boxes |
| --- | --- | --- | --- |
| Standard $15 per box | `standard: 1500` | 1500 cents | 3000 cents |
| Priority $22.99 per box | `priority: 2299` | 2299 cents | 4598 cents |
| Overnight $45 per box | `overnight: 4500` | 4500 cents | 9000 cents |

| Ruling | Current result and placement owner |
| --- | --- |
| Book shipping $7.99 standard per book and $14.99 priority for one book | Each exact Store runtime returned `standard one=799, two=1598; priority one=1499; priority two rejected`. Each generated `books.html` says “Standard Book One shipping is $7.99 per book. Priority shipping for one book is $14.99.” A separate multiple-book priority ruling rests with David if requested. [Runtime and built copy](rates-runtime.log) |
| Club tiers $9.99 child, $19.99 family, $49 ministry or homeschool monthly | Both Store catalog modules, the shared merged Club target and both isolated Club lanes returned monthly cents `999/1999/4900`. Club signup and Family Settings both bind `PaidMembershipTiers`. [Runtime](rates-runtime.log) · [Exact placements](scope.log) |
| T-shirts $19.99 kids and $25 adult | Each Store catalog returned `SHIRT-KIDS: 1999` and `SHIRT-ADULT: 2500` cents. The exact Store preview root and mirror show both. Serving main and the Club legacy gear pages omit the amounts. Marketing release engineering owns authorized placement. David owns the separate isolated shipping quote and Sale case approvals. [Runtime](rates-runtime.log) · [Exact placements](scope.log) |
| Gift Box $69.99 plus shipping and handling | Both exact Store modules returned `GIFT-BOX: 6999 cents`. The Store preview, activation pin, reviewed marketing stage and R28-3's two corrected Club pages say “$69.99 plus shipping and handling. Per box: standard $15.00, priority $22.99, overnight $45.00. Website ordering is not open yet.” Serving main and the shared Club target still have old placeholders. Marketing release and Club engineering own their authorized placement and read-back. [Runtime](rates-runtime.log) · [Exact placements](scope.log) · [Scoped display correction][r28-3] |

The locked text is **“All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.”** [David's ruling and scope][r28-1]

| Intended insertion | Verified result or open owner |
| --- | --- |
| Serving main root and mirrored marketing policy | The `shipping-returns.html` copies each returned `exact insertions=0`. The marketing release engineer owns authorized insertion and hosted read-back. [Placement output](scope.log) · [R28-3 gate][r28-3] |
| Reviewed marketing, merged Club, both Club lanes, Store PR #3 and activation-pin root and mirror | Each root `shipping-returns.html:7` and `dustin-courageous-netlify/shipping-returns.html:6` returned `exact insertions=1` and the verbatim text. R28-3 additionally read back the reviewed marketing and Club candidate copies with local HTTP 200. [Per-file and per-line output](scope.log) · [R28-3][r28-3] |
| Club shared policy, Family Store's standalone and checkout policy, and Order History | `shared/returns-policy.json` matched exactly on merged and both lane revisions. Each renderer binds that value at `FamilyStore.tsx:430`, `FamilyStore.tsx:645` and `OrderHistoryCard.tsx:81`. [Exact source bindings](scope.log) |
| Store policy module, built policy HTML, catalog, checkout, order and receipt | Both exact Store roots returned the literal from `returns-policy.cjs:1`, a single exact generated policy insertion, and an exact catalog and synthetic order match. Checkout and receipt use the same returned field. The synthetic orders reported `chargeCents=0; fulfillment=disabled`. [Source bindings](scope.log) · [Runtime and built output](rates-runtime.log) |

## Kid Adventure Home shields

R28-2 closed **FIXED ON EVIDENCE** following conversion from **FORM CARRIED CLOSED** to **FORM EXECUTE**. The built candidate code `8c8fb40b234d243f2a1ff3cbde8d5dd9abf2e86b` rendered the shared template at `http://127.0.0.1:45283/`. Its desktop and mobile captures show the original Faith, Courage and Victory shields without the old rectangle, rocky texture or fringe. R28-5 re-resolved both committed PNGs at `28975882a994837d956e84366d64f3a05e8794be` and compared the delivered `club-app` subtree to the captured code with `git diff --exit-code` returning 0. The shared Club build still references `faith-courage-victory.webp`. DT owns routing, and Club engineering owns authorized shared-target integration and render read-back. [R28-2 close][r28-2] · [Desktop, 1440 × 960][desktop] · [Mobile, 390 × 844][mobile] · [Fresh artifact checks](artifact-checks.log)

The R28-2 browser log returned `after 1440x960 HTTP 200 http://127.0.0.1:45283/ template=dc-global-v1 profiles=3 pageErrors=0` and `after 390x844 HTTP 200 http://127.0.0.1:45283/ template=dc-global-v1 profiles=3 pageErrors=0`. It reported geometry within one CSS pixel on both widths. Pixel comparison found `2438160` desktop and `1085397` mobile pixels outside the shield area identical. [Browser output][shield-browser] · [Pixel comparison][shield-pixels]

## Child safety, retention and content

The standing rule forbids any direct message between a child and an adult outside the family and any unmonitored adult-child conversation. Child-targeted church content goes to the family thread with the child tagged. Household messaging uses one thread for verified household members only, with guardian-controlled child permissions and full parent visibility. Church enrollment requires a church invitation and guardian approval. Minister access requires an explicit per-group role. Messages remain visible for 60 days. Moderation and safety records are archived for 12 months. Rewards and trophies are permanent in the trophy room. Account deletion requires full deletion. Prayers begin exactly `Dear God,`. Content excludes occult, horror and fear as entertainment. The devil is never presented as admirable or victorious. [Standing rules and prior record][r27-5]

The fresh established child-safety set ran 19 existing files across the exact merged Club target and both isolated Club lanes after locked dependency installation. The set covers parent and guardian approval, household and group membership boundaries, sessions, child activity and reading history privacy, invitation paths, family participation, template visibility and parent and admin controls. `node --experimental-strip-types --test` returned `tests 142`, `pass 142`, `fail 0`, `skipped 0` on each of the three revisions, for **426 passing executions**. The scope is the web surfaces touched in Round 28. App messaging and retention implementation and acceptance remain with the separate app build. [Merged Club output](safety-tests-merged.log) · [Shield lane output](safety-tests-shield.log) · [Prayer lane output](safety-tests-prayer.log)

| Touched surface | Executed review |
| --- | --- |
| Form A merged target | Comparison to exact PR #2 returned `Club, shared and Supabase paths relative to exact draft: 0`. [Scope output](content.log) |
| R28-1 and R28-4 | Each diff contained zero product source changes. R28-4 used isolated Store rehearsals on exact pinned code. [Scope output](content.log) · [R28-4][r28-4] |
| R28-2 shields | Changed JSX/CSS returned `child-safety or retention wording changes=0; content-rule keywords=0`. The added image descriptions read Faith, Courage and Victory in order. [Scope output](content.log) · [Rendered proof][r28-2] |
| R28-3 Gift Box copy and Family Faith form | The two changed visible notes state the ruled price, rates and ordering hold. That copy returned `child-safety or retention wording changes=0; content-rule keywords=0`. The form uses `prayer.trimEnd()` so leading whitespace reaches validation. The diff changed zero approved artwork or recovery source paths. [Scope output](content.log) · [R28-3][r28-3] |
| R28-3 prayer enforcement | Seven literal `starts_with` predicates match the required `Dear God,` prefix. The forward migration and scoped fixture installation left the checked owners, grants, security settings and trigger rows unchanged. [Predicates](content.log) · [R28-3 exact SQL output][prayer-sql] |

The scoped code, visual and copy review found zero Round 28 changes introducing a child-safety, retention or content-rule violation. The R28-3 validator closed **FORM VERIFY STANDING → FORM EXECUTE · FIXED ON EVIDENCE** on code `6225e06165c0fa46b32498cb69af6bc10cb246b7`. The three write paths accepted the literal `Dear God,` and the literal followed by a body. Each rejected lowercase, uppercase, double spaces, space before the comma, leading space, embedded tab, leading tab, leading newline, nonbreaking space and missing comma with `rejected exact opening`. Each rejected `Dear Jesus,` with `rejected Jesus address`. The three stored variant checks returned `prayer_opening (error)`, `devotional_prayer_opening (error)` and `family_prayer_opening (error)`. The isolated PostgreSQL run returned `Fixed SQL exit=0, focused PASS cases=47`, `checks_passed 16` and `Metadata diff exit=0, functions and trigger rows=9`. R28-5's tree comparison returned 0 for `club-app` and `supabase` against that code. Club engineering owns applying and verifying the forward migration on the authorized shared target, whose baseline retains the flexible validator. [R28-3 close][r28-3] · [Case-by-case output][prayer-sql] · [Fresh artifact comparisons](artifact-checks.log)

**NAMED RECORD GAP · Club database owner.** The isolated recovery database returned zero stored prayer records in the three checked fields. The owner conducts the approved read-only deployed content check and records any noncompliant prayer by record and field. **NAMED RECORD GAP · David and content production.** The historical Book One source at `club-app/DIGITAL_BOOK_READER.md:80` states PDF page 37 opened `Jesus,`. The currently approved edition's prayer page still requires evidence. Club engineering verifies the superseding page begins `Dear God,` before release. The staged validator changed no approved prayer text. [R28-3 records and next actions][r28-3] · [Historical source][historical-book]

## Activation and the December 3 checkpoint

R28-4 closed **FORM AWAITING**. The 20-input pack matches the foundation copy at blob `69e4811de520b014cf1f4ea7fb59e1948fb0607f` and the fresh `cmp` exited 0. The exact Store PR and activation pin suites each returned `tests 35, pass 35, fail 0`. The normal isolated caller returned `HTTP 200 sandbox_unavailable`, `payment.live=false`, and a valid cardless POST returned `503 sandbox_configuration_missing` with no order or ledger. The separate REHEARSAL recorded ten successful local fixture cases and a duplicate result of `1 HTTP 201`, `7 HTTP 409 test_payment_pending`, replay `HTTP 200 same order/subscription`, one fixture dispatch, one durable claim and result, one subscription, zero cents charged, fulfillment disabled and Club access disabled. It recorded zero NMI calls, zero provider transactions, zero independent provider renewals and zero genuine test-mode steps. The inventory preserves each David and Merchant Side prerequisite and the next engineering action. [Exact pack and command output](artifact-checks.log) · [R28-4 landing and rehearsal][r28-4] · [Current owner rows](launch-gate-inventory.md)

The canonical checkpoint is for 100 Book One copies due on hand Thursday, December 3, 2026 at 11:59 p.m. Central. Fresh `git grep` returned `| Confirmation source | |` and `| Count physically confirmed | |`. The edition-matched ASIN or Amazon URL, KDP Bookshelf screenshots, 100-copy order and shipment confirmation, and actual receipt and count remain **NOT ARRIVED**. David supplies the source and confirms physical receipt and actual count. Engineering owns reconciliation and entry in the canonical record. [Checkpoint output](checkpoint.log) · [Canonical checkpoint][checkpoint] · [Established intake][r28-1]

[r28-1]: https://github.com/eaglevisiondigital/dustincourageous/blob/e86fdc0f5f50287a29f7d35e797200314c3d8cce/docs/audits/round28-r28-1/README.md
[r28-2]: https://github.com/eaglevisiondigital/dustincourageous/blob/28975882a994837d956e84366d64f3a05e8794be/docs/audits/round28-r28-2/README.md
[r28-3]: https://github.com/eaglevisiondigital/dustincourageous/blob/cd2f4160625866f48831dd98ff25f238aa46e883/docs/audits/round28-r28-3/README.md
[r28-4]: https://github.com/eaglevisiondigital/dustincourageous/blob/ced38883f47bf2a11b6df45c4a7eb28e053ad92b/docs/audits/round28-r28-4/README.md
[r27-5]: https://github.com/eaglevisiondigital/dustincourageous/blob/cdf56a0c75e54f8970411bc42bffcfd731aec193/docs/audits/round27-r27-5/README.md#child-safety-retention-and-content
[desktop]: https://github.com/eaglevisiondigital/dustincourageous/blob/28975882a994837d956e84366d64f3a05e8794be/docs/audits/round28-r28-2/screenshots/after-1440.png
[mobile]: https://github.com/eaglevisiondigital/dustincourageous/blob/28975882a994837d956e84366d64f3a05e8794be/docs/audits/round28-r28-2/screenshots/after-390.png
[shield-browser]: https://github.com/eaglevisiondigital/dustincourageous/blob/28975882a994837d956e84366d64f3a05e8794be/docs/audits/round28-r28-2/browser.log
[shield-pixels]: https://github.com/eaglevisiondigital/dustincourageous/blob/28975882a994837d956e84366d64f3a05e8794be/docs/audits/round28-r28-2/pixels.log
[prayer-sql]: https://github.com/eaglevisiondigital/dustincourageous/blob/cd2f4160625866f48831dd98ff25f238aa46e883/docs/audits/round28-r28-3/prayer-sql.log
[historical-book]: https://github.com/eaglevisiondigital/dustincourageous/blob/5d6bf8c76125f2f46dae7cd15fd0b66e72a0a563/club-app/DIGITAL_BOOK_READER.md#L80
[checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/41448a4257ec6515f2d4c721b769134fa607720f/docs/launch/2026-11-29-round7-book-one-checkpoint.md#thursday-december-3-checkpoint

## December 1, 07:25 CST hero and shield addendum

**FIXED ON EVIDENCE** on R28-2 at `a8797ce3c468ad1aa3136657da853661fdd573fb`, carrying hero code `94687ef0ca2dd4b23f1a1ff7acbd9b627c5322ab`. The current candidate at `http://127.0.0.1:45327/` returned HTTP 200, zero page and hero horizontal overflow, zero clipping of the greeting, intro and shields, and zero cropped artwork pixels at 390 × 844 and 1440 × 960. Each width exercised three synthetic profiles, including an 80-character name. The desktop and mobile shields retain the original artwork and label order. [Addendum report][hero-report] · [Browser measurements][hero-browser] · [Fresh read-back](hero-addendum-readback.log)

| Viewport | Before | After |
| --- | --- | --- |
| 390 × 844 | [Mobile baseline][hero-before-mobile] | [Mobile candidate][hero-after-mobile] |
| 1440 × 960 | [Desktop baseline][hero-before-desktop] | [Desktop candidate][hero-after-desktop] |
| 1440 × 960, 80-character name | [Clipped baseline][hero-before-long] | [Complete candidate][hero-after-long] |

The baseline at `http://127.0.0.1:45326/` used the exact hosted Club commit. It cropped 175 horizontal source pixels at 390px and 122 at 1440px. Its fixed-height desktop card clipped the long-name greeting, intro and shield row. The final diff names only `club-app/src/App.tsx`, `club-app/src/approved-skin.css` and `club-app/tests/approvedSkin.test.mjs`, covering the Adventure Home hero and existing regression. The artwork, shared code and Supabase paths diff exited 0. The existing 19-file child-safety set on the exact delivered tree returned `tests 142`, `pass 142`, `fail 0`, `skipped 0`. [Baseline browser output][hero-baseline] · [Scope and refs](hero-addendum-readback.log) · [Fresh child-safety output](safety-tests-hero-addendum.log)

GitHub read-back confirms shared Club `5d6bf8c76125f2f46dae7cd15fd0b66e72a0a563` and main `57b37be469569b909095172de0cd5bc392a755b8`. Netlify identifies Club preview `6b0ec54853d9456d896ba5ed` at that shared Club revision. Direct hosted verification returned proxy HTTP 403, so the captures show local builds of the exact baseline and candidate. The fix awaits separate shared Club integration. Netlify production still serves main from `6aa23a457443fc00089deafe` with `available_functions:[]`. **The site cannot take a payment.** The addendum changed zero inventory verdicts or owners. The verdict remains **NOT READY**, 36 READY / 36 NOT READY of 72, with 7 ENGINEER, 21 DAVID and 8 MERCHANT SIDE owning the open gates. [GitHub, Netlify and inventory checks](hero-addendum-readback.log) · [Unchanged inventory](launch-gate-inventory.md)

[hero-report]: https://github.com/eaglevisiondigital/dustincourageous/blob/a8797ce3c468ad1aa3136657da853661fdd573fb/docs/audits/round28-r28-2/hero-addendum/README.md
[hero-browser]: https://github.com/eaglevisiondigital/dustincourageous/blob/a8797ce3c468ad1aa3136657da853661fdd573fb/docs/audits/round28-r28-2/hero-addendum/browser-after.log
[hero-baseline]: https://github.com/eaglevisiondigital/dustincourageous/blob/a8797ce3c468ad1aa3136657da853661fdd573fb/docs/audits/round28-r28-2/hero-addendum/browser-before.log
[hero-before-mobile]: https://github.com/eaglevisiondigital/dustincourageous/blob/a8797ce3c468ad1aa3136657da853661fdd573fb/docs/audits/round28-r28-2/hero-addendum/screenshots/before-390-avery.png
[hero-after-mobile]: https://github.com/eaglevisiondigital/dustincourageous/blob/a8797ce3c468ad1aa3136657da853661fdd573fb/docs/audits/round28-r28-2/hero-addendum/screenshots/after-390-avery.png
[hero-before-desktop]: https://github.com/eaglevisiondigital/dustincourageous/blob/a8797ce3c468ad1aa3136657da853661fdd573fb/docs/audits/round28-r28-2/hero-addendum/screenshots/before-1440-avery.png
[hero-after-desktop]: https://github.com/eaglevisiondigital/dustincourageous/blob/a8797ce3c468ad1aa3136657da853661fdd573fb/docs/audits/round28-r28-2/hero-addendum/screenshots/after-1440-avery.png
[hero-before-long]: https://github.com/eaglevisiondigital/dustincourageous/blob/a8797ce3c468ad1aa3136657da853661fdd573fb/docs/audits/round28-r28-2/hero-addendum/screenshots/before-1440-long-name.png
[hero-after-long]: https://github.com/eaglevisiondigital/dustincourageous/blob/a8797ce3c468ad1aa3136657da853661fdd573fb/docs/audits/round28-r28-2/hero-addendum/screenshots/after-1440-long-name.png
