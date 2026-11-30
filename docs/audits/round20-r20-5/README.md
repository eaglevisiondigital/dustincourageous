Repository `eaglevisiondigital/dustincourageous`, remote `https://github.com/eaglevisiondigital/dustincourageous.git`, isolated worktree `/workspace/work/r20-5`.

# Round 20 final verification

The [launch-gate inventory](../../launch/2026-11-30-round20-launch-gate-inventory.md) carries the verdict, all reconciled gates and the complete David list. The final ref read-back, provider observations and committed verification output are linked below.

## GitHub and Netlify

`git ls-remote origin refs/heads/main refs/heads/build/adventure-club-app refs/pull/2/head refs/pull/3/head 'refs/heads/r20-*'` read the closing refs after the four contributing handoffs reported. The evidence commit cannot contain its own SHA. The closing handoff uses a separate GitHub read-back after its push. [GitHub output](remote-heads.log)

| Ref | GitHub closing SHA |
| --- | --- |
| main | `57b37be469569b909095172de0cd5bc392a755b8` |
| build/adventure-club-app | `29301138b40644a9f38973048834c656b497b1a9` |
| r20-1 | `7ca56d708c63f9b594fde0a73ffe44d83471bad2` |
| r20-2 | `cb44a144a00eb4d197b7359fba4819c190dc6faf` |
| r20-3 | `9e37f7986e61015c26eb2062fa5867b499a93235` |
| r20-4 | `563e5d5a193549fd6c90710d8eb9998ebc9fe1ba` |
| PR #2 | `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2` |
| PR #3 | `e880e9da5fc385eea378bc6c108d10d1fad89d20` |

All eight values match the corresponding opening or delivered handoff read-backs. GitHub had no `r20-5` ref before the closing evidence commit.

GitHub’s two public PR pages returned HTTP 200. The embedded PR objects showed `state:"DRAFT"`, `mergeCommitSha:null` and `mergedTime:null` at the heads above. The `gh pr view` and `gh api` commands returned `Forbidden` in this environment. Public GitHub HTML supplied the status read-back. Netlify returned the current production deploy as ready at main `57b37be469569b909095172de0cd5bc392a755b8`, `available_functions:[]`. The round performed no PR merge, draft status change, production publication or payment activation. [GitHub state and deployment evidence](provider-readback.log)

## Ancestry of David's rulings

`git merge-base --is-ancestor` returned the following on both exact closing draft heads after fetching the original commits. Exit `0` means ancestor, and exit `1` means the given commit is outside that line's ancestry. [Executed ancestry and static checks](static-readback.log)

| Line | Locked returns `37aa25f` | Navy games `4e6c73a` |
| --- | --- | --- |
| PR #2 Club | Original exit `1`. Equivalent `f1e6bea` and `9389ba6` each exit `0`. | Original exit `1`. Equivalent `c7d712c` and `d58e6e8` each exit `0`. Club source and both games render with that treatment. |
| PR #3 Store | Original exit `1`. Equivalent `9aa30f4` and legacy mirror `02c1418` each exit `0`. | Original exit `1`. `git ls-tree -d --name-only … club-app` returned empty. This line has no Club games. |

## Per-item verification

| Item | Verdict | Quoted verification and owner where open |
| --- | --- | --- |
| Seller display | PASS | Store API `{"legalName":"Dustin Courageous LLC","tradeName":"Dustin Courageous"}` and rendered footer `Dustin Courageous LLC, DBA Dustin Courageous`. The exact seller wording passed the authenticated-fixture signup and Family Settings assertions. [Store](store-spot.log) · [Club harness][club-harness] · [Source](targeted-readback.log) |
| Monthly prices in Store, signup and Family Settings | PASS | `"$9.99 / month"`, `"$19.99 / month"`, `"$49.00 / month"` on each named surface. Club's paid enrollment panel remained held. [Store](store-spot.log) · [Club 390](club-phone.log) |
| Gift Box $69.99 plus shipping and handling | PASS in the preview catalog, FAIL for the standalone exact PR #3 placement | Catalog `$69.99` and gated pending shipping. Standalone `/gift-box.html` rendered `Final package pricing and ordering will be announced before the fall launch.` ENGINEER R20-2 owns exact-draft landing of the reviewed standalone correction. [Store](store-spot.log) · [R20-2][gates] |
| Gift Box shipping and handling | PASS on the isolated Store and activation execution candidates, FAIL on the exact Store draft | The three approved rates are RULED AND CONFIGURED on the isolated candidates. The three rates, configuration and per-rate quotes are below. ENGINEER R20-2 owns authorized release-line landing. [Rate quotes](shipping-readback.log) · [R20-2][gates] · [R20-3][activation] |
| T-shirt kids $19.99 / adult $25 | PASS in the preview catalog, FAIL for the standalone exact PR #3 placement | Store `$19.99` and `$25.00`; standalone `/gear.html` `Retail price and ordering link will be added once production is finalized.` ENGINEER R20-2 owns exact-draft landing. DAVID owns the separately approved isolated test quote and white sample approval. [Store](store-spot.log) · [R20-2][gates] · [One-pass pack][pack] |
| Books $7.99 standard per book and $14.99 priority for one | PASS for the two ruled rates; FAIL for the exact-draft multi-book priority hold | Two standard `{"http":201,"cents":1598,"status":"configured"}`; one priority `{"http":201,"cents":1499,"status":"configured"}`; two priority `{"http":201,"cents":2998,"status":"configured"}`. ENGINEER R20-2 owns the authorized landing of the candidate's single-book priority check. [Store](store-spot.log) · [R20-2][gates] |
| PR #3 Book One and Book Two | PASS in exact Store fixture | Both cards and story dialogs passed at 1440 and 390 pixels with `linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57))`. Book One shows its September 30, 2026 card and single-book priority price. Book Two shows its October 30, 2026 card and `Get Release Updates`. [Store](store-spot.log) |
| Store homepage width | FAIL on exact PR #3 | `390px containment / {"viewport":390,"document":434}`. The isolated correction passed; ENGINEER R20-2 owns the authorized landing. [Store](store-spot.log) · [R20-2][gates] |
| Locked Returns | PASS at all fourteen placements | Exact words are quoted for every insertion below, including the PR #3 legacy mirror. The checks found zero wording corrections to land. [Static](static-readback.log) · [Store](store-spot.log) · [Club](club-phone.log) · [R20-1][foundation] |
| TLC 2 navy game panels | PASS on the Club line | The phone and desktop runs returned `linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57))` for both game panels. Scripture Scramble exercised tile, hint and verse. Picture Puzzle showed 40 pieces and exercised selecting two to swap. The Store line has no game surface. [Club 390](club-phone.log) · [Club 1440](club-desktop.log) · [Screenshots](#screenshots) |
| TLC 3 shared hero text | PASS in the established template scope | Exact PR #2 retains `c06b8f6`; the established seven shared story heroes show `NO FEAR HERE!` and Activities Center uses the distinct `ADVENTURE AWAITS!`. Fresh Kid Home screenshots at both widths show the complete `NO FEAR HERE!` sign. [Ancestry](static-readback.log) · [R20-1][foundation] · [Screenshots](#screenshots) |
| TLC 4 and 320/390/430px Club shell | PASS in authenticated fixture | Each width reported `42 measured; zero document overflow, uncaught browser errors or console errors`. Each measured surface reached its scroll limit. The separate 390px entitled fixture reported `PASS two-page synthetic reader opened and saved both pages` and reader width/content `352/352`. DAVID's real signed-in acceptance remains open. [320](club-320.log) · [390](club-phone.log) · [430](club-430.log) · [Reader](club-reader.log) · [R20-4][merge] |
| Club visual design standard and personalization | PASS in the exact-head fixture scope | The approved Sally shared-template treatment, synthetic child switch and Family Hub surfaces rendered. The R20-1 foundation records the lead’s count of 28 inline Q1 images, including the approved look. The intake did not expose filename metadata for independent image-to-name matching. [Club 390](club-phone.log) · [R20-1][foundation] · [Kid Home](screenshots/phone-390-kid-home.jpg) |
| Published and source content rules | PASS in scoped Club source and prior published-record verification | The fresh source scan printed nine `Dear God,` opening or prompt matches and zero `Dear Jesus` or enumerated prohibited-theme matches. The five fear-related hits are book/coloring titles, a cover alt label and the Scripture Scramble verse and phrases, all about choosing faith or quoting scripture. Prior published review covered 12 records and their fear references. No violation was found in the scope reviewed. [Content evidence](targeted-readback.log) · [Owning published evidence][content] · [R20-1][foundation] |
| Decided app child safety and retention | PASS for decision-record fidelity | The design ruling is “never any direct message between a child and any adult outside the family, ever, and no non-monitored adult-child conversation; child-targeted church content goes to the family thread with the child tagged.” Retention is “messages visible in the thread for 60 days; moderation and safety records archived 12 months; rewards and trophies permanent in the trophy room; full deletion on account deletion.” The app build is a separate line. The decision text was checked against the supplied bundle and the committed closing inventory. [Checked requirements](targeted-readback.log) · [Decided items](../../launch/2026-11-30-round20-launch-gate-inventory.md#complete-david-list) |
| Club authenticated placements, Membership and Settings | PASS in exact-head fixture | The synthetic household sign-in and PIN path reached Membership and Settings, populated Store cart, canceled checkout return and Orders & Fulfillment. All three exact policy strings passed and `Checkout coming soon` stayed disabled. [Club 390](club-phone.log) · [R20-4][merge] |
| Club merge and draft statuses | PASS for exact two-step record; David's step OPEN | PR #2 and PR #3 remain open drafts at their verified heads. Step One remains `DAVID-TEST-READY` in the exact engineer walkthrough scope. Step Two consists of David's signed-in acceptance and his separate merge word afterward. The merge is HELD. [Provider read-back](provider-readback.log) · [R20-4][merge] |
| December 3 checkpoint and submitted Book One page count | PASS for the documented checkpoint and print-master disposition | `STANDING VERIFIED-ARMED` for Thursday, December 3, 2026 at `23:59 CT`. All intake/outcome fields, including physical count, are blank. The submitted print interior source says `39 pages`; the digital reader has 40 images including the separately added front cover. [Source read-back](targeted-readback.log) · [R20-1][foundation] · [Checkpoint][checkpoint] |
| Book One on-hand, Amazon and KDP | FAIL for supply and listing establishment | Exact PR #3 contains `if (group === 'Book One') article.dataset.amazonUrl = '';`. DAVID owes edition-matched Amazon URL/ASIN, KDP Bookshelf screenshots, order/shipment evidence and physical count. No new evidence filled the canonical checkpoint. The committed submission is established; KDP acceptance, orderability and physical receipt remain open. [Source read-back](targeted-readback.log) · [R20-1][foundation] |
| Historical payment endpoint provenance | FAIL for original run recovery | Historical Round 15 wording remains `no valid payment endpoint (Stripe 400/404, no PayPal on cart, no Stripe webhook on cart)`. The original path-to-status command/output was unavailable, ENGINEER R20-1 record gap. The recovered Round 16 and 17 evidence covers isolated local fixtures and preflight, and adds no deployed endpoint evidence. The Round 18 preview Function check returned `production=404; branch-deploy=404`. Round 19 reported zero NMI calls and Netlify production Functions `[]`. NMI under Eagle Vision Payments is the only chartered payment path. Current Netlify still shows zero deployed Functions. [R20-1][foundation] · [Provider read-back](provider-readback.log) |
| Payment presentation and production hold | PASS on both drafts and for the production hold; FAIL for exact production copy | Store `payment_gated`, `chargeCents:0`, `fulfillment:"disabled"`, Pay disabled. Club `Checkout coming soon` and paid enrollment held. Exact main retains `Pre-Order Now` across 25 tracked HTML files. ENGINEER R20-2 owns authorized marketing release of the corrected update-only copy. Netlify read-back shows `available_functions:[]`. [Store](store-spot.log) · [Club](club-phone.log) · [Static](static-readback.log) · [Provider](provider-readback.log) · [R20-2][gates] |

## Duplicate-submission risks

| Risk | Verdict and landing | Executed evidence |
| --- | --- | --- |
| Stock Netlify Dev Blob conditional claim | PASS in isolated rehearsal, DIAGNOSED-AND-FIXED there. Store fix `803bb1e`; activation equivalent `b195709`. Both isolated Store and pinned activation execution have the fix. FAIL for exact PR #3 landing, ENGINEER R20-2. | Round 20 loopback: `8 identical submissions -> 1 HTTP 201 and 7 HTTP 409 test_payment_pending; replay HTTP 200 same order/subscription; one adapter dispatch, one durable order, one subscription`. R20-2 recorded `{"claims":1,"orders":1,"subscriptions":1,"fixtureSubscriptions":1,"dispatches":1}`. R20-3's result matches the R19-3 loopback and R16 eight-way local fixture. [R20-2][gates] · [R20-3][activation] |
| Interrupted same-ID browser submission | PASS in isolated same-session rehearsal, DIAGNOSED-AND-FIXED there. Store fix `dd61e66`; activation equivalent `613a87a`. Both isolated Store and pinned activation execution have the fix. FAIL for exact PR #3 landing, ENGINEER R20-2. | R20-2 loopback: `Reload while provider fixture was pending: held original checkout ID and cart; edit, add, shipping and token controls unavailable`. `HTTP 200` same-ID replay retained one dispatch. R20-3 browser storage failure records `checkout POST=0; adapter calls=0`. [R20-2][gates] · [R20-3][activation] |
| Production and closed-session reconciliation | FAIL, DIAGNOSED-AND-OWNED by ENGINEER R20-2 for production. `73c6092` adds private local inspection and is present on the two isolated execution lines. Production buyer-bound recovery and authorized provider lookup remain due. | R20-2's separate-process local fixture: `Three fresh workers: 200 identical original order, first transaction and subscription; 409 test_payment_unknown; 409 test_payment_pending after writer termination.` Five files remained byte-identical and recorded zero further dispatch. The prior local operator output reported `providerVerified=false`. Verify authorized original-ID recovery across workers with authenticated owner binding and no redispatch. [R20-2][gates] · [R20-3][activation] |

## Activation and pack

| Item | Verdict | Current evidence |
| --- | --- | --- |
| R20-3 execution | FAIL for test-mode proof | **FORM AWAITING.** A, B, C and production account/VAR are **NOT LANDED**. Zero steps stand **PROVEN IN TEST MODE**. The R20-3 run on exact pinned `91f4362` returned `LOOPBACK REHEARSAL PASS: 8 account-path cases including 3 Gift Box shipping rates; 2 shirt shipping holds with separate synthetic receipts; 3 linked fixture renewals; decline/failure/duplicate covered; actual NMI calls=0`. The original order and subscription capture is **PENDING FIRST AUTHORIZED CHARGE**. [R20-3][activation] |
| No-input engineer build-out | PASS in the pinned isolated scope; FAIL for production release | R20-3 states `Zero engineer-side build prerequisites stand between the applicable inputs and the scoped isolated test-mode run.` Missing genuine inputs and separate shirt quote hold their named steps. R20-2 owns the exact-draft and production release gates, including guarded caller, storage, paid fulfillment, entitlement and renewal processing. [R20-3][activation] · [R20-2][gates] |
| Activation Input Pack | PASS for exact reissue; FAIL for landing | R20-3 reissued 20 entries unchanged. `cmp` returned `0`; SHA-256 `743e67c91f2a702022b5d93802bb4655663c9dfab0f7cf989539f7588f9f7e2d`. A/B/C and account/VAR are NOT LANDED. MERCHANT SIDE owns approved account and methods/lookup; DAVID owns secure presence, case and method approvals and authorized operator access; ENGINEER owns original linkage and provider proof when eligible. [Exact pack][pack] · [R20-3 per-step record][activation] |

## Per-rate source and quote read-back

`node docs/audits/round19-r19-5/shipping-readback.mjs <exact heads and execution pins>` loaded the shipped configuration with no environment values and quoted one Gift Box for each selection. The figures are cents. HEAD is the owning branch snapshot and “execution pin” is the code the owning activation record actually executed. [Full command and output](shipping-readback.log)

| Read-back line | Standard, $15 | Priority, $22.99 | Overnight, $45 | Scope and ownership |
| --- | --- | --- | --- | --- |
| Exact PR #2 `ade4bb8` | FAIL `configuredCents:null` | FAIL `configuredCents:null` | FAIL `configuredCents:null` | The Club line has no Store shipping module. Store rate landing is ENGINEER R20-2. |
| Exact PR #3 `e880e9d` | FAIL `null/null pending_approval` | FAIL `null/null pending_approval` | FAIL `null/null pending_approval` | The draft has the retired scalar at null. ENGINEER R20-2 owns authorized draft landing and recheck. |
| Isolated Store `cb44a14` | PASS `1500/1500 configured` | PASS `2299/2299 configured` | PASS `4500/4500 configured` | Configured and quoted on the current Store successor. |
| R20-3 execution pin `91f4362` | PASS `1500/1500 configured` | PASS `2299/2299 configured` | PASS `4500/4500 configured` | Configured and quoted on the pin used in the activation rehearsal. |
| R20-3 evidence branch tree `9e37f79` | FAIL `null/null pending_approval` | FAIL `null/null pending_approval` | FAIL `null/null pending_approval` | The evidence branch carries the prior tracked scalar. Its activation evidence referenced the separate, configured execution pin. ENGINEER R20-2 owns release-line code landing. |

## Exact returns placements

All fourteen entries passed the exact UTF-8 wording check. [Static source](static-readback.log) · [Store fixture](store-spot.log) · [Club 390 fixture](club-phone.log)

| Line | Placement | Verdict and verbatim read-back |
| --- | --- | --- |
| PR #2 Club | `shipping-returns.html#direct-order-returns-policy` | PASS. All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #2 Club | `dustin-courageous-netlify/shipping-returns.html#direct-order-returns-policy` | PASS. All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #2 Club | `shared/returns-policy.json` | PASS. All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #2 Club | `FamilyStore.tsx` populated cart | PASS. All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #2 Club | `FamilyStore.tsx` canceled checkout return | PASS. All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #2 Club | `OrderHistoryCard.tsx` Orders & Fulfillment | PASS. All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 Store | `shipping-returns.html#direct-order-returns-policy` | PASS. All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 Store | **Legacy mirror** `dustin-courageous-netlify/shipping-returns.html#direct-order-returns-policy` | PASS. All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 Store | `scripts/store-functions/store-preview/returns-policy.cjs` | PASS. All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 Store | Built `/store-preview/policy.html#returns-policy` | PASS. All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 Store | `GET /api/store-preview` → `policy.returns` | PASS. All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 Store | Review `#checkout-policy .store-policy-text` | PASS. All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 Store | Gated receipt `#receipt-policy` | PASS. All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 Store | Saved order `returnsPolicy` | PASS. All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |

## Screenshots

| Exact PR #2 fixture | 1440px | 390px |
| --- | --- | --- |
| Scripture Scramble | [Desktop](screenshots/desktop-game-scramble.jpg) | [Phone](screenshots/phone-390-game-scramble.jpg) |
| Picture Puzzle | [Desktop](screenshots/desktop-game-puzzle.jpg) | [Phone](screenshots/phone-390-game-puzzle.jpg) |
| Shared Kid Home hero | [Desktop](screenshots/desktop-kid-home.jpg) | [Phone](screenshots/phone-390-kid-home.jpg) |

## Executed commands and test totals

Club used the committed local Chromium harness with synthetic household and guardian authentication responses. Store used the committed local Chromium/Function harness with intercepted browser traffic and in-memory order storage. [Club harness][club-harness] · [Store harness][store-harness] · [Reproduction commands](commands.md)

| Check | Exact output |
| --- | --- |
| Club `npm test` | `ℹ tests 348`, `ℹ pass 348`, `ℹ fail 0`, `ℹ skipped 0`. [Output](club-unit-summary.log) |
| Store `npm test` | `ℹ tests 28`, `ℹ pass 28`, `ℹ fail 0`, `ℹ skipped 0`. [Output](store-unit-summary.log) |
| Club `npm run build` | `✓ built in 385ms`; Vite warned `Some chunks are larger than 500 kB after minification`. [Output](club-build.log) |
| Browser fixture | Club recorded 42 measured surfaces per reported run. Store browser output kept the exact draft’s known width, two-priority-book and standalone-copy failures. [Club 390](club-phone.log) · [Store](store-spot.log) |

[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/7ca56d708c63f9b594fde0a73ffe44d83471bad2/docs/launch/2026-11-30-round20-foundation.md
[gates]: https://github.com/eaglevisiondigital/dustincourageous/blob/cb44a144a00eb4d197b7359fba4819c190dc6faf/docs/audits/round20-r20-2/README.md
[activation]: https://github.com/eaglevisiondigital/dustincourageous/blob/9e37f7986e61015c26eb2062fa5867b499a93235/docs/launch/2026-11-30-round20-nmi-activation.md
[pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/9e37f7986e61015c26eb2062fa5867b499a93235/docs/launch/2026-11-30-round20-activation-input-pack.md
[merge]: https://github.com/eaglevisiondigital/dustincourageous/blob/563e5d5a193549fd6c90710d8eb9998ebc9fe1ba/docs/audits/round20-r20-4/README.md
[content]: https://github.com/eaglevisiondigital/dustincourageous/blob/581319df9270037e56058382c48ff8331e705046/docs/audits/round17-r17-5/README.md#per-item-verification
[checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/41448a4257ec6515f2d4c721b769134fa607720f/docs/launch/2026-11-29-round7-book-one-checkpoint.md#round-16-checkpoint-verification
[club-harness]: https://github.com/eaglevisiondigital/dustincourageous/blob/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/club/club-audit.mjs
[store-harness]: https://github.com/eaglevisiondigital/dustincourageous/blob/581319df9270037e56058382c48ff8331e705046/docs/audits/round17-r17-5/store-books-spot.mjs
