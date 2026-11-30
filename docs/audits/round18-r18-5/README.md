Repository `/workspace/dustincourageous`, remote `https://github.com/eaglevisiondigital/dustincourageous.git`, isolated worktree `/workspace/work/r18-5`.

# Round 18 final verification

Production serves the marketing site at main `57b37be469569b909095172de0cd5bc392a755b8` with zero Functions. **NOT READY FOR PRODUCTION because the site cannot take a payment.** The launch-gate inventory includes all 72 reconciled rows, the 44 unmet gates with named owners, and the complete David list. [Inventory][inventory]

## GitHub and Netlify

`git ls-remote origin refs/heads/main refs/heads/build/adventure-club-app refs/pull/2/head refs/pull/3/head 'refs/heads/r18-*'` returned the following at consolidation, before this branch's evidence commit. The round's terminal read-back includes r18-5 after its push.

```text
29301138b40644a9f38973048834c656b497b1a9	refs/heads/build/adventure-club-app
57b37be469569b909095172de0cd5bc392a755b8	refs/heads/main
bc8c173405ca0898ebd6962bb0e918310b10b3ff	refs/heads/r18-1
4636f1f3d23b796f868d012dc1cad20495de1179	refs/heads/r18-2
13d3f8e86ef30eadf7f983f2d244b5749624347c	refs/heads/r18-3
3507f05800e108b9bfdf0252f3c2a9e5ada18a05	refs/heads/r18-4
ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2	refs/pull/2/head
e880e9da5fc385eea378bc6c108d10d1fad89d20	refs/pull/3/head
```

GitHub `get_pr_info` reported `"state":"open","draft":true,"merged":false` at both exact PR heads. Netlify `get_deploy_for_site` reported `"id":"6aa23a457443fc00089deafe","state":"ready","branch":"main","commit_ref":"57b37be469569b909095172de0cd5bc392a755b8","context":"production","available_functions":[]`. Main, both PR heads, and the Club base match the opening and R18-4. The four delivered upstream SHA read-backs also match. Round 18 executed no merge, ready-for-review transition, production publish or live activation. [GitHub ref output](remote-heads.log) · [Provider result](provider-readback.json) · [R18-4][merge]

## Rulings ancestry

The shallow checkout initially returned `fatal: Not a valid object name 37aa25f` and similarly for `4e6c73a`. Fetching both complete SHAs from origin restored the ruling objects. The subsequent `git merge-base --is-ancestor` and `git ls-tree` outputs follow. [Executed static read-back](static-readback.log)

| Head | Returns application `37aa25f` | Navy games application `4e6c73a` |
| --- | --- | --- |
| PR #2 `ade4bb8` | Direct ancestry exit 1. Equivalent `f1e6bea` and `9389ba6` both exit 0 and the exact text is present. | Direct ancestry exit 1. `c7d712c` and `d58e6e8` both exit 0 and the navy game treatment is present. |
| PR #3 `e880e9d` | Direct ancestry exit 1. Equivalent `9aa30f4` and legacy mirror application `02c1418` both exit 0 and the exact text is present. | Direct ancestry exit 1. `git ls-tree -d --name-only e880e9d club-app` returned empty. This Store line has no Club game surface. |

## Per-item verification

| Item | Verdict | Executed evidence, scope and remaining owner |
| --- | --- | --- |
| Selling entity | PASS | Exact-head Store API yielded `{"legalName":"Dustin Courageous LLC","tradeName":"Dustin Courageous"}` and footer yielded “Dustin Courageous LLC, DBA Dustin Courageous”. The Club signup and Family Settings fixture asserts the same seller line and the static read-back names `PaidMembershipTiers.tsx`. [Store output](store-spot.log) · [Club output](club-spot.log) · [Static read-back](static-readback.log) |
| Store, Club signup, Family Settings tier prices | PASS | Store browser output showed `"$9.99 / month"`, `"$19.99 / month"` and `"$49.00 / month"`. Club browser repeated the three tiers in both signup and Settings. [Store output](store-spot.log) · [Club output](club-spot.log) |
| Gift Box price and shipping status | PASS for Store preview | Card showed `"$69.99"`. Review had `pending:true`, and API showed `giftBoxPerBoxCents:null`. DAVID owns the independent shipping ruling and sandbox quote. Exact standalone page is a distinct FAIL below. [Store output](store-spot.log) |
| T-shirt prices | PASS for Store preview | Kids `"$19.99"`, adult `"$25.00"`. DAVID owns independent sandbox quote and white sample approval. Exact standalone page is a distinct FAIL below. [Store output](store-spot.log) |
| Book shipping | PASS for ruled rates | Two standard books yielded HTTP 201 and 1,598 cents, one priority book yielded HTTP 201 and 1,499 cents. Two priority books still yielded HTTP 201 and 2,998 cents on PR #3. ENGINEER R18-2 owns the separately authorized adoption of the isolated correction. [Store output](store-spot.log) · [R18-2][gates] |
| Store exact draft open defects | FAIL | `FAIL 390px containment / {"viewport":390,"document":434}`; `FAIL book shipping 2 priority {"http":201,"cents":2998,"status":"configured"}`; Gift Box standalone “Final package pricing and ordering will be announced before the fall launch”; Gear standalone “Retail price and ordering link will be added once production is finalized.” ENGINEER R18-2 owns the recorded draft landing and exact-draft recheck. [Store output](store-spot.log) · [R18-2][gates] |
| PR #3 Book One and Book Two | PASS | `PASS 1440px Book 1 card and story`, `PASS 1440px Book 2 card and story`, `PASS 390px Book 1 card and story`, `PASS 390px Book 2 card and story`. Book Two is updates-only. The historical source list is a DAVID supply record gap documented by R18-1. [Store output](store-spot.log) · [R18-1][foundation] |
| Locked returns and PR #3 legacy mirror | PASS | Exact fourteen points itemized below. All pass, so R18-5 needed no returns-text correction. [Static read-back](static-readback.log) · [Store output](store-spot.log) · [Club output](club-spot.log) |
| TLC 2 Scripture Scramble and Picture Puzzle | PASS | Both at 390px and 1440px returned `linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57))`; gameplay fixtures completed tile, hint and verse and selected and swapped two puzzle pieces. [Club output](club-spot.log) · [Screenshots](#current-screenshots) |
| TLC 3 shared hero crop | PASS | Ancestry of `c06b8f6` exit 0 on exact PR #2. The original full verification covered seven complete “NO FEAR HERE!” signs and the Activities Center “ADVENTURE AWAITS!” banner. Fresh primary hero screenshots preserve the full sign. [Static read-back](static-readback.log) · [Screenshots](#current-screenshots) · [R18-1][foundation] |
| TLC 4 full scroll and mobile shell | PASS in fixture scope | Current 390px and 1440px results each ended “42 measured; zero document overflow, uncaught browser errors or console errors”. Each checked surface reached its full scroll limit. R18-4 carries exact 320/390/430 results and the independent entitled two-page fixture record. DAVID owns his signed-in acceptance. [Club output](club-spot.log) · [R18-4][merge] |
| Design standard and personalization | PASS in fixture scope | Exact-head login fixture reached the approved reference pages, Family Hub and child views through the shared navy styling. There were 28 inline references and the bundle names all 28. The preview transport did not separately expose filename metadata, as recorded by R18-1. [Club output](club-spot.log) · [R18-1][foundation] |
| Content rules | PASS for current frontend and cited published review | `git grep` finds “Dear God,” and no “Dear Jesus,” application content or listed forbidden terms. The unchanged-head owning published review covered 12 records and seven contextual fear mentions. Current browser checks use fixture content. [Static read-back](static-readback.log) · [R18-1][foundation] |
| Stock Netlify Dev Blob conditional claim | PASS in isolated scope | DIAGNOSED-AND-FIXED at `803bb1e` on the Store successor and `b195709` on activation. R18-3 local loopback reproduced `8 identical submissions -> 1 HTTP 201 and 7 HTTP 409 test_payment_pending; replay HTTP 200 same order/subscription; one adapter dispatch, one durable order, one subscription`. R18-2 integrated on `65f1199` and confirmed the same local outcomes. Exact PR #3 and production landing remain ENGINEER R18-2 gates. [R18-1][foundation] · [R18-2][gates] · [R18-3][activation] |
| Interrupted browser submission | PASS in isolated same-session scope | DIAGNOSED-AND-FIXED at `dd61e66` on the Store successor and `613a87a` on activation. R18-3 rehearsal renewed the pending reload hold and zero POSTs on browser storage failure. R18-2 local operator recovery `73c6092` found confirmed/unknown prior records with records unchanged and zero added dispatches. The closure is local, with deployed/closed-session buyer recovery and authoritative reconciliation still ENGINEER R18-2. [R18-1][foundation] · [R18-2][gates] · [R18-3][activation] |
| PR #2 authenticated placements and checkout guard | PASS in fixture scope | The populated cart, canceled return and Orders & Fulfillment display the locked policy. Club checkout output reads “Checkout coming soon”. Current tests use mock Auth/PIN/household and no hosted account. [Club output](club-spot.log) · [R18-4][merge] |
| Club test and merge sequence | PASS for status and HOLD | Step One is DAVID-TEST-READY on exact PR #2 local fallback fixture scope. Fall-back transport HTTP 200. Step Two is open for DAVID's genuine signed-in acceptance and separate merge word. Both drafts are still open and unmerged. The exact two-step text is reproduced in the closing David list. [R18-4][merge] · [Complete David list][inventory] |
| Activation provider proof | FAIL | R18-3 closed FORM AWAITING, MODE B. Zero steps PROVEN IN TEST MODE and zero NMI calls. Its local run had 31/31 byte-identical outcome lines across the activation and combined candidate carriers. Merchant capability, methods and lookup remain MERCHANT SIDE. Approvals, secure entry, necessary access and product quotes remain DAVID. Proof and reconciliation remain ENGINEER. See the inventory for exact step states. [R18-3][activation] · [Inventory][inventory] |
| Activation engineer build-out | PASS in scoped isolated runbook, FAIL for release | R18-3 named zero additional engineering build prerequisites to its pinned one-item runbook. ENGINEER R18-2 owns approved draft landing and production caller, durable order/recovery, provider reconciliation, paid fulfillment, entitlement and renewal integrations and approved secret destination. [R18-2][gates] · [R18-3][activation] |
| Activation Input Pack and landing | PASS for exact carried pack, FAIL for landing | Twenty entries and one-pass script carried byte-identically on `13d3f8e` in `docs/launch/2026-11-30-round18-activation-input-pack.md`, SHA-256 `ad87f18d95d3d5c6ebeba4a75c18d66707af576bb9a38993ac149ca5432bda96`. A, B, C and merchant account/VAR are NOT LANDED. DAVID and MERCHANT SIDE each own their named entries. [R18-3 activation][activation] · [R18-3 pack][pack] |
| December 3 checkpoint and Book One page count | PASS | Canonical checkpoint `41448a4` is STANDING VERIFIED-ARMED for December 3, 2026 at 23:59 CT. All eight intake and four outcome fields are blank, including physical count. Committed submitted interior is 39 pages and the reader has 40 images including its separate front cover. [R18-1][foundation] · [Fields in inventory][inventory] |
| On-hand and Amazon/KDP state | FAIL | DAVID owes edition-matched ASIN or Amazon listing URL, KDP Bookshelf screenshots, order/shipment evidence and physical receipt count. These affect on-hand and dependent fulfillment assertions. Submitted print master recorded. Amazon orderability, KDP publication and print configuration acceptance remain unestablished. [R18-1][foundation] · [Inventory][inventory] |
| Historical deployed endpoints | FAIL for original Round 15 provenance | Recovered scope is “no valid payment endpoint (Stripe 400/404, no PayPal on cart, no Stripe webhook on cart).” Original URL-to-result execution evidence is an ENGINEER R18-1 record gap. R18-2 reported HTTP 404 for the preview endpoint on production. NMI under Eagle Vision Payments is the chartered activation path. [R18-1][foundation] · [R18-2][gates] |
| Payment honesty in both drafts and production copy | PASS on drafts, FAIL for production copy | Store review says “Live payment step is gated”. The synthetic Store response had `status=payment_gated`, `chargeCents=0`, `fulfillment=disabled` and Pay disabled. Club says “Checkout coming soon”. No checked surface demonstrates available payments. Production main still has “Pre-Order Now” on 25 tracked pages. ENGINEER R18-2 owns the separately authorized production-copy landing. [Store output](store-spot.log) · [Club output](club-spot.log) · [Static read-back](static-readback.log) · [R18-2][gates] |
| Production hold and drafts | PASS | Exact provider and GitHub readbacks above. Published deploy has `available_functions=[]`. [Provider result](provider-readback.json) |
| Original Round 17 private task-final text | FAIL for original provenance | ENGINEER R18-1 named the retrieval gap for each of five handoffs. All five contemporaneous committed originals including the 72-gate inventory, 20-entry pack and David list were recovered from GitHub. [R18-1][foundation] |

## Exact returns placements

Round 18 re-ran the exact-head static check, normal gated Store read/write paths and local authenticated Club fixture. The locked text was as follows at each location. The legacy Store mirror is omitted from the preview build and was served directly from its exact tracked path by the loopback fixture.

| PR | Placement | Exact read-back |
| --- | --- | --- |
| PR #2 Club | `shipping-returns.html#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #2 Club | `dustin-courageous-netlify/shipping-returns.html#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #2 Club | `shared/returns-policy.json` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #2 Club | `FamilyStore.tsx` populated cart | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #2 Club | `FamilyStore.tsx` canceled checkout return | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #2 Club | `OrderHistoryCard.tsx` Orders & Fulfillment | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 Store | `shipping-returns.html#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 Store | **Legacy mirror** `dustin-courageous-netlify/shipping-returns.html#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 Store | `scripts/store-functions/store-preview/returns-policy.cjs` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 Store | Built `/store-preview/policy.html#returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 Store | `GET /api/store-preview` → `policy.returns` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 Store | Review `#checkout-policy .store-policy-text` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 Store | Gated receipt `#receipt-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| PR #3 Store | Saved order `returnsPolicy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |

## Current screenshots

| Surface | Desktop 1440 | Phone 390 |
| --- | --- | --- |
| Scripture Scramble | [Desktop](screenshots/desktop-game-scramble.jpg) | [Phone](screenshots/phone-390-game-scramble.jpg) |
| Picture Puzzle | [Desktop](screenshots/desktop-game-puzzle.jpg) | [Phone](screenshots/phone-390-game-puzzle.jpg) |
| Adventure Home hero | [Desktop](screenshots/desktop-kid-home.jpg) | [Phone](screenshots/phone-390-kid-home.jpg) |
| Club signup tiers | [Desktop](screenshots/desktop-signup-tiers.jpg) | [Phone](screenshots/phone-390-signup-tiers.jpg) |
| Family Settings tiers | [Desktop](screenshots/desktop-membership-tiers.jpg) | [Phone](screenshots/phone-390-membership-tiers.jpg) |

The Club used the committed R16-3 browser harness in a detached exact-head worktree with all external requests intercepted and synthetic Auth/PIN/household responses. The Store used the committed R17-5 gated draft harness with in-memory data and measurements scoped to localhost. Command invocations and outputs are in the logs. `npm test` on exact Store returned `tests 28`, `pass 28`, `fail 0`, `skipped 0`. [Club command and output](club-spot.log) · [Club fixture source][club-harness] · [Store command and output](store-spot.log) · [Store fixture source][store-harness] · [Store unit output](store-unit.log)

[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/bc8c173405ca0898ebd6962bb0e918310b10b3ff/docs/launch/2026-11-30-round18-foundation.md
[gates]: https://github.com/eaglevisiondigital/dustincourageous/blob/4636f1f3d23b796f868d012dc1cad20495de1179/docs/audits/round18-r18-2/README.md
[activation]: https://github.com/eaglevisiondigital/dustincourageous/blob/13d3f8e86ef30eadf7f983f2d244b5749624347c/docs/launch/2026-11-30-round18-nmi-activation.md
[pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/13d3f8e86ef30eadf7f983f2d244b5749624347c/docs/launch/2026-11-30-round18-activation-input-pack.md
[merge]: https://github.com/eaglevisiondigital/dustincourageous/blob/3507f05800e108b9bfdf0252f3c2a9e5ada18a05/docs/audits/round18-r18-4/README.md
[club-harness]: https://github.com/eaglevisiondigital/dustincourageous/blob/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/club/club-audit.mjs
[store-harness]: https://github.com/eaglevisiondigital/dustincourageous/blob/581319df9270037e56058382c48ff8331e705046/docs/audits/round17-r17-5/store-books-spot.mjs
[inventory]: ../../launch/2026-11-30-round18-launch-gate-inventory.md
