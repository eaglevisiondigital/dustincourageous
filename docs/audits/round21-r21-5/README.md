# R21-5 final verification

Repository `eaglevisiondigital/dustincourageous`. [Round 21 launch-gate inventory](../../launch/2026-11-30-round21-launch-gate-inventory.md)

## GitHub and production

The [GitHub read-back](remote-heads.log) records the exact `main`, Club base, PR #2, PR #3 and R21-1 through R21-4 refs after the owners reported. A commit cannot contain its own SHA. R21-5’s own final ref is quoted in the handoff report from a separate `git ls-remote` after push. The two public draft records and Netlify current deploy read-back are in [provider output](provider-readback.log). The eight pre-push refs matched the contributing reports and pinned source; GitHub initially had no r21-5 ref. R21-4 verified both PRs’ GitHub checks, recorded the unmerged draft status and established the Club hold. [R21-4][merge]

## Rulings ancestry

`git merge-base --is-ancestor` on both exact PR tips returned exit `1` for `37aa25f` (locked returns) and `4e6c73a` (navy games). The exact Club head returned exit `0` for returns equivalents `f1e6bea` and `9389ba6`, navy equivalents `c7d712c` and `d58e6e8`, and hero correction `c06b8f6`. The exact Store head returned exit `0` for returns equivalence `9aa30f4` and legacy mirror `02c1418`. `git ls-tree -d --name-only <head> club-app` returned `club-app` on PR #2 and an empty result on PR #3. The navy ruling’s two game surfaces are on PR #2. [Fresh Git output, before surface verification](static-readback.log) · [R21-1][foundation]

## Per-item verification

| Item | Verdict on the stated scope | Executed output and owner where open |
| --- | --- | --- |
| Seller | **PASS** | Store API `{"legalName":"Dustin Courageous LLC","tradeName":"Dustin Courageous"}` and footer `Dustin Courageous LLC, DBA Dustin Courageous`. Club signup and Family Settings both show `Paid enrollment is not open yet. Offered by Dustin Courageous LLC, DBA Dustin Courageous.` [Store](store-spot.log) · [Club 390](club-390.log) |
| Club monthly prices | **PASS** | Store, public Club signup and guardian-authenticated Family Settings report `$9.99 / month`, `$19.99 / month`, `$49.00 / month`. Paid enrollment is held. [Store](store-spot.log) · [Club 390](club-390.log) |
| Gift Box price | **PASS** in the catalog, **FAIL** for exact draft standalone placement | Catalog `$69.99`, pending shipping and payment gated. `/gift-box.html` reads `Final package pricing and ordering will be announced before the fall launch.` ENGINEER R21-2 owns landing the reviewed pricing copy on the authorized Store draft. [Store](store-spot.log) · [R21-2][gates] |
| Gift Box shipping | **PASS** on both isolated execution candidates, **FAIL** for exact Store draft and no configuration on exact Club draft | The approved rates are RULED AND CONFIGURED on the isolated candidates. [Per-rate outputs](#gift-box-shipping-read-back) quote each line. Store exact-draft landing remains ENGINEER R21-2, and PR #2 carries no Store shipping module. |
| T-shirt prices | **PASS** in the catalog, **FAIL** for exact draft standalone placement | Catalog `SHIRT-KIDS "$19.99"`, `SHIRT-ADULT "$25.00"`. `/gear.html` reads `Retail price and ordering link will be added once production is finalized.` Exact-draft landing remains ENGINEER R21-2. DAVID owns the isolated shirt quote and white sample approval. [Store](store-spot.log) · [R21-2][gates] · [Activation pack][pack] |
| Book shipping | **PASS** for the two ruled quotes, **FAIL** for the exact-draft two-book priority hold | Standard two books `HTTP 201 / 1598 cents`, priority one book `HTTP 201 / 1499 cents`. Exact draft priority for two books returned `HTTP 201 / 2998 cents`. ENGINEER R21-2 owns the authorized exact-draft landing of the candidate’s single-book hold. [Store](store-spot.log) · [R21-2][gates] |
| Locked returns wording | **PASS** all 14 placements | [Verbatim point-by-point read-back](#exact-returns-placements) includes the Store legacy mirror. No returns-text edit was warranted. |
| PR #3 Book One and Book Two | **PASS** | 390 and 1440px card and story checks returned `linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57))`; Book Two shows `Get Release Updates`. Amazon destination remains unset. [Store](store-spot.log) · [Checkpoint and source](targeted-readback.log) |
| PR #3 Store homepage | **FAIL** on exact draft | `FAIL 390px containment / {"viewport":390,"document":434}`. ENGINEER R21-2’s candidate passed containment. Exact-draft landing remains with Store release engineering. [Store](store-spot.log) · [R21-2][gates] |
| TLC 2 navy games | **PASS** | Scripture Scramble and Picture Puzzle rendered `linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57))` on desktop and phone. Tiles, hint and verse were exercised in Scripture Scramble. Picture Puzzle presented 40 pieces and accepted a two-piece swap. [Desktop](club-1440.log) · [390](club-390.log) · [Screenshots](#screenshots) |
| TLC 3 shared hero text | **PASS** in the established template scope | Exact PR #2 retains `c06b8f6`. The seven shared stories’ complete `NO FEAR HERE!` signs and the distinct Activities Center `ADVENTURE AWAITS!` sign are established by R21-1 and all eight signs are legible in the current 1440px and 390px captures. [R21-1][foundation] · [Screenshots](#screenshots) |
| TLC 4 scroll and Club mobile shell | **PASS** in the authenticated local fixture | Each 320/390/430/1440px log records `42 measured; zero document overflow, uncaught browser errors or console errors` and per-surface scroll start, end and limit. Entitled two-page reader separately showed width/content `352/352`, no document overflow and both saved pages. [320](club-320.log) · [390](club-390.log) · [430](club-430.log) · [1440](club-1440.log) · [Reader run](club-reader.log) · [Reader capture](screenshots/phone-390-digital-reader-fixture.jpg) |
| Club authenticated placements | **PASS** in the guardian fixture | Three `PASS policy` placements cover populated cart, canceled return and Orders & Fulfillment. `PASS Club checkout is disabled Checkout coming soon` recorded the gated state. [Club 390](club-390.log) · [R21-4][merge] |
| Design standard | **PASS** in scoped exact-head verification | Sally, QA Comet and QA Nova each loaded on the shared template. The fixture checked kid navigation, parent hub, navy hero and cards, and the lock and unlock workflow. Q1 image receipt and filename limits are in the foundation. [Club 390](club-390.log) · [R21-1][foundation] |
| Content rules | **PASS** for the source and sampled Club surfaces | Exact `Dear God,` source and prompt matches are quoted. The forbidden-language/theme scan returns zero matches. Contextual fear references are confined to Book One/coloring titles, cover description and the Scripture Scramble verse and phrases. Prior published verification covers 12 records. [Current scan](content-readback.log) · [Owning published review][prior-content] · [R21-1][foundation] |
| Hard child-safety and retention decisions | **PASS** for recorded fidelity and sampled website group/kid UI | The exact hard rule and retention rule are quoted in the [current scan](content-readback.log). Current Family Groups shows a guardian group-preview control. The Family Groups and Kid View fixtures expose no chat or direct-send control. The app decision line remains separate and no app messaging/retention implementation is certified by this website spot check. [Club 390](club-390.log) · [R21-1][foundation] |
| Duplicate-submission fixes | **PASS** in isolated rehearsal, **FAIL** for exact draft landing | Closure, modes, landing and worker-recovery limits are itemized below. [Duplicate-submission risks](#duplicate-submission-risks) · [R21-2][gates] · [R21-3][activation] |
| Club walkthrough and merge hold | **PASS** for verified package, walkthrough evidence and release hold, **FAIL** for David acceptance or merge clearance | R21-4 gives Step One DAVID-TEST-READY and the exact Step Two branch and evidence. GitHub still shows open drafts. No merge or ready transition occurred. [R21-4][merge] · [Production and PR outputs](provider-readback.log) |
| Activation and Input Pack | **PASS** for loopback rehearsal and exact pack reissue, **FAIL** for genuine input landing and provider proof | R21-3 closes FORM AWAITING with A/B/C and merchant setup NOT LANDED. Zero steps are PROVEN IN TEST MODE. The carried 20-entry pack is byte-identical, SHA-256 `743e67c91f2a702022b5d93802bb4655663c9dfab0f7cf989539f7588f9f7e2d`. [R21-3 status by group, case and owner][activation] · [Exact reissued pack][pack] |
| Dec 3 and Book One | **PASS** for armed checkpoint and submitted interior proof, **FAIL** for receipt and KDP/Amazon establishment | Thursday, December 3, 2026 at 23:59 CT, all evidence-intake fields and physical count still blank. Submitted print interior is 39 pages. Digital image order has 40 images including its separate cover. DAVID owes receipt/count and edition-specific Q2. [Canonical checkpoint][checkpoint] · [Source and field read-back](targeted-readback.log) · [R21-1][foundation] |
| Payment endpoint, control wording and production hold | **PASS** for disabled drafts and unchanged published revision, **FAIL** for exact deployed marketing wording | Round 15’s carried scope reads `no valid payment endpoint (Stripe 400/404, no PayPal on cart, no Stripe webhook on cart)`. Original endpoint-by-endpoint command output is an ENGINEER record gap. Round 18 separately returned `production=404; branch-deploy=404`. R16–R21 fixture and loopback records supply zero executions against NMI test mode. NMI is the chartered path. Store returned HTTP `201 payment_gated`, `chargeCents:0`, `fulfillment:"disabled"`, Pay disabled. Club read `Checkout coming soon`, disabled. Exact production source has `Pre-Order Now` in 25 HTML files. ENGINEER R21-2 owns authorized marketing copy landing. Netlify showed `available_functions:[]`. [R21-1][foundation] · [Store](store-spot.log) · [Club](club-390.log) · [Static](static-readback.log) · [Netlify](provider-readback.log) |

## Gift Box shipping read-back

The no-input configuration read-back loads each exact revision’s Store shipping module. Values are cents as shown in [the exact command and quote output](shipping-readback.log).

| Line | Standard $15 | Priority $22.99 | Overnight $45 |
| --- | --- | --- | --- |
| Exact PR #2 Club `ade4bb8` | **FAIL** `configuredCents:null`, Store shipping module absent | **FAIL** `configuredCents:null`, module absent | **FAIL** `configuredCents:null`, module absent |
| Exact PR #3 Store `e880e9d` | **FAIL** `null/null pending_approval` | **FAIL** `null/null pending_approval` | **FAIL** `null/null pending_approval` |
| R21-2 isolated Store candidate `512be61` | **PASS** `1500/1500 configured` | **PASS** `2299/2299 configured` | **PASS** `4500/4500 configured` |
| R21-3 activation execution pin `91f4362` | **PASS** `1500/1500 configured` | **PASS** `2299/2299 configured` | **PASS** `4500/4500 configured` |

The isolated Store and activation browser fixtures return Gift Box server totals `8499/9298/11499` cents with zero charge and disabled fulfillment. Rates are decided. The exact Store draft needs the authorized code landing, assigned to ENGINEER R21-2. [R21-2][gates] · [R21-3][activation]

## Duplicate-submission risks

| Risk | Closure and landing | Quoted execution result |
| --- | --- | --- |
| Stock Netlify Dev Blob conditional claim | **DIAGNOSED-AND-FIXED** on the isolated Store candidate and activation pin. The exact PR #3 landing remains **NOT READY**, ENGINEER R21-2. Historical Store fix `803bb1e`, activation equivalent `b195709`. | R21-2 and R21-3 loopback: `1 HTTP 201 and 7 HTTP 409 test_payment_pending; replay HTTP 200 same order/subscription; one adapter dispatch, one durable order, one subscription`. Round 16 local fixture baseline: one 201, seven 409s, replay 200 with originals. [R21-2][gates] · [R21-3][activation] |
| Interrupted same-ID browser submission | **DIAGNOSED-AND-FIXED** for isolated same-session behavior. Exact draft and production remainder stay with ENGINEER. Historical Store fix `dd61e66`, activation equivalent `613a87a`. | Isolated hold retained original ID and cart, kept edit/add/shipping/token controls unavailable and returned original receipt HTTP 200 with one dispatch. Browser storage unavailable case logged zero checkout POST and zero adapter calls. [R21-2][gates] · [R21-3][activation] |
| Production and closed-session reconciliation | **DIAGNOSED-AND-OWNED**, ENGINEER R21-2. Private local operator inspection `73c6092` and the isolated worker proof do not establish authorized production buyer recovery. | The independent local Node worker fixture returned confirmed original via `200`, unknown via `409`, and interrupted writer pending via `409`. Five files stayed byte-identical with zero further dispatch. Verify authenticated owner binding and authoritative provider lookup across workers while preserving the original outcome. [R21-2][gates] |

R21-3 used `91f436295b71418cff4cf538303a59e437826777` for loopback, including eight gateway cases, three linked fixture renewals, two held shirt scenarios with separate synthetic receipts, decline, ambiguity, and original replay. R21-3 reports zero prerequisites for the scoped test-mode build once the applicable inputs land, and carries the independently gated shirt quote. Production release work, approved merchant setup and secure entry remain in the inventory. [R21-3][activation] · [R21-2][gates]

## Exact returns placements

All fourteen entries passed exact wording comparison in the fresh head and fixture reads. The root and legacy Store policies were checked against source and the rendered text. [Static source](static-readback.log) · [Store fixture](store-spot.log) · [Club 390 fixture](club-390.log)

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

| Exact PR #2 local fixture | 1440px | 390px |
| --- | --- | --- |
| Scripture Scramble | [Desktop](screenshots/desktop-game-scramble.jpg) | [Phone](screenshots/phone-390-game-scramble.jpg) |
| Picture Puzzle | [Desktop](screenshots/desktop-game-puzzle.jpg) | [Phone](screenshots/phone-390-game-puzzle.jpg) |
| Kid Home hero | [Desktop](screenshots/desktop-kid-home.jpg) | [Phone](screenshots/phone-390-kid-home.jpg) |
| Activities Center hero | [Desktop](screenshots/desktop-kid-activities.jpg) | [Phone](screenshots/phone-390-kid-activities.jpg) |
| Family Overview hero | [Desktop](screenshots/desktop-family-overview.jpg) | [Phone](screenshots/phone-390-family-overview.jpg) |
| Bible Basecamp | [Desktop](screenshots/desktop-kid-bible.jpg) | [Phone](screenshots/phone-390-kid-bible.jpg) |
| Adventure Bookshelf | [Desktop](screenshots/desktop-kid-books.jpg) | [Phone](screenshots/phone-390-kid-books.jpg) |
| Trophy Room | [Desktop](screenshots/desktop-kid-trophies.jpg) | [Phone](screenshots/phone-390-kid-trophies.jpg) |
| QA Comet Kid Home | [Desktop](screenshots/desktop-kid-personal-comet.jpg) | [Phone](screenshots/phone-390-kid-personal-comet.jpg) |
| QA Nova Kid Home | [Desktop](screenshots/desktop-kid-personal-nova.jpg) | [Phone](screenshots/phone-390-kid-personal-nova.jpg) |
| Picture Puzzle, 40 pieces | [Desktop](screenshots/desktop-game-puzzle-40.jpg) | [Phone](screenshots/phone-390-game-puzzle-40.jpg) |

[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/0ac8ce607f7e2dd173eab2dcf292d98cc91a7718/docs/launch/2026-11-30-round21-foundation.md
[gates]: https://github.com/eaglevisiondigital/dustincourageous/blob/5d7b28ac113c4b9c470a72f7e28bd26f875d3044/docs/audits/round21-r21-2/README.md
[activation]: https://github.com/eaglevisiondigital/dustincourageous/blob/2ee7bf0b20637bc3eedb00de6b92d8d0680bdac3/docs/launch/2026-11-30-round21-nmi-activation.md
[pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/2ee7bf0b20637bc3eedb00de6b92d8d0680bdac3/docs/launch/2026-11-30-round21-activation-input-pack.md
[merge]: https://github.com/eaglevisiondigital/dustincourageous/blob/d9d8fa2b443e0c1a68c252de0178768e8c1f779e/docs/audits/round21-r21-4/README.md
[checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/41448a4257ec6515f2d4c721b769134fa607720f/docs/launch/2026-11-29-round7-book-one-checkpoint.md#round-16-checkpoint-verification
[prior-content]: https://github.com/eaglevisiondigital/dustincourageous/blob/581319df9270037e56058382c48ff8331e705046/docs/audits/round17-r17-5/README.md#per-item-verification

## Reproduction and fresh output

The detached Club and Store worktrees exactly matched the GitHub PR heads. `npm ci --ignore-scripts --cache <work-cache> --no-audit --no-fund` installed 37 Club and 48 Store packages. Exact Club `npm test` returned `348 pass / 0 fail / 0 skipped` and `npm run build` succeeded with the existing Vite chunk warning. Exact Store `npm test` returned `28 pass / 0 fail / 0 skipped`. `COMMIT_REF=$(git rev-parse HEAD) node scripts/build-store-preview.cjs` built the exact Store artifact. `git diff --exit-code` returned zero. [Club tests](club-unit-summary.log) · [Club build](club-build.log) · [Store tests](store-unit-summary.log) · [Store output](store-spot.log)

The Club Vite server used a local-only listener and synthetic browser credentials. The established Club fixture `docs/audits/round16-r16-3/club/club-audit.mjs` at `6ffeb688c446b28bf91e27d33d014b217aa427cb` supplied redirects to local mock fixtures and denied real provider/network requests. `git apply --unidiff-zero club-audit.patch` to the extracted fixture adds the seller and visible messaging-control checks. [Audit-only patch](club-audit.patch) Each width log gives the node invocation, exact scope, interactions and results. The first shell’s aggregate code was `1` even though each browser reported all 42 checks. The isolated 390px command recorded both the complete app result and Node exit `0`. Browser captures are shown above. The separate entitled reader run exited `0`.

The Store browser used the committed `docs/audits/round17-r17-5/store-books-spot.mjs` at `581319df9270037e56058382c48ff8331e705046`. Its local Function fixture used in-memory order storage and intercepted browser requests. It confirmed the four named exact-draft discrepancies, whose causes and release owners R21-2 records. [Store probe](store-spot.log) · [Diagnoses and candidate evidence][gates]

`python content-readback.py <Club SHA> <supplied bundle> <Round 21 inventory>` shows the exact decision quotations, tracked-source rules and a scoped naming scan. The first naming probe matched only two sign-in notice identifiers and was narrowed by delimiters before accepting the zero result. `bash ../round20-r20-5/targeted-readback.sh <Club SHA> <Store SHA> <supplied bundle> <Round 21 inventory>` produced current source, canonical checkpoint and requirement read-back. The checked-in [inventory comparison](inventory-count.log) accounts for all 72 gate dispositions and 43 open items.
