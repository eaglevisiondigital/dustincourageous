# Round 10 final pre-launch verification

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git`.

**Production serves the public marketing site. The site cannot take a payment.** Netlify returned current published deploy `6aa23a457443fc00089deafe`, `state=ready`, `context=production`, `branch=main`, `commit_ref=57b37be469569b909095172de0cd5bc392a755b8` and `available_functions=[]`. GitHub reported both PRs open with `draft=true` and `merged=false`. [Published deploy](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe) · [PR #2](https://github.com/eaglevisiondigital/dustincourageous/pull/2) · [PR #3](https://github.com/eaglevisiondigital/dustincourageous/pull/3)

## Rulings ancestry and exact code checked

The opening record and its quoted legacy text are in [ancestry.md](ancestry.md), committed before the final verification. The [R10-1 foundation](https://github.com/eaglevisiondigital/dustincourageous/blob/dbe41f59e27b00d8602459b276ede11e71ac592e/docs/launch/2026-11-29-round10-nmi-foundation.md) establishes that the real sandbox caller lives on the Store successor. This audit treats the GitHub Store draft and the checkout successor as separate lines.

| Line | Locked returns | Navy games |
| --- | --- | --- |
| Club candidate `4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5` | Exact evidence commit `37aa25f` returned ancestry exit 1. Root copy commit `f1e6bea` and Club placements and mirror commit `9389ba6` returned exit 0. | Exact evidence commit `4e6c73a` returned exit 1. Club implementation commits `c7d712c`, `810f9d6`, `dddf913` each returned exit 0. |
| Store PR #3 `02c141852c5d71665feffe0e977dd1546efb9b42` | `37aa25f` returned exit 1. `08ce75f` and `9aa30f4` supplied the standalone and root marketing text. `02c1418` applied the locked legacy paragraph. | Exact evidence commit and all three Club implementation commits returned exit 1. This Store draft has no Club game files. |
| Checkout successor `0776495764b77126a65fdf1ac03ec0081103614c` | `37aa25f` returned exit 1. `08ce75f`, `9aa30f4` and standalone legacy landing `168f293` returned exit 0. | Exact ruling and all game implementation commits returned exit 1. |

R10-6 independently ran Chromium against the Club production-mode Vite build using a synthetic local adult account and synthetic household. The build used Club runtime tree from `f619343`. The difference to the closing Club candidate contains only documentation and evidence. The Store used the build at `02c1418` and the actual Deploy Preview request handler with an isolated in-memory synthetic order ledger. [Club browser log](club-browser.log) · [Store browser log](store-browser.log)

## Final verification

| Item | Verdict | Evidence |
| --- | --- | --- |
| Selling entity | PASS | Store preview footer, static policy and GET catalog API use `Dustin Courageous LLC, DBA Dustin Courageous`. Family Settings reads `Paid enrollment is not open yet. Offered by Dustin Courageous LLC, DBA Dustin Courageous.` [Store output](store-browser.log) · [Family Settings](screenshots/desktop-membership-tiers.jpg) |
| Three monthly tiers in Store and Family Settings | PASS | Both showed `Child $9.99 / month`, `Family $19.99 / month`, `Ministry or homeschool $49.00 / month`. Both use `shared/club-membership-tiers.json` at SHA-256 `8dabea2fe220203d9d2bc42b9aa1eea6bca44781746a83055c2bf6ab494d0841`. [Store](store-browser.log) · [Desktop](screenshots/desktop-membership-tiers.jpg) · [Phone](screenshots/phone-390-membership-tiers.jpg) · [R10-2 evidence](https://github.com/eaglevisiondigital/dustincourageous/tree/4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5/docs/audits/round10-r10-2) |
| Gift Box price and shipping | PASS | `$69.99`, `Plus shipping and handling` and review `Gift Box shipping and handling · Pending approval`. API returned `giftBoxPerBoxCents=null`. DAVID owns the separate rate in `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`. [Review](screenshots/store-gift-box-review.jpg) · [Store log](store-browser.log) |
| T-shirt prices | PASS | `Kids $19.99` and `Adult $25.00`. [Store browser output](store-browser.log) |
| Book shipping | PASS | Store GET returned `bookStandardPerBookCents=799`, `bookPriorityPerBookCents=1499`. `npm test` reported `tests 28`, `pass 28`, `fail 0`, including the book and gift box shipping checks. [Store browser output](store-browser.log) · [Store test log](store-test.log) |
| Returns, all placements on closing Store and Club lines | PASS | Every placement is listed and quoted below. |
| Scripture Scramble and Picture Puzzle on navy | PASS | Opened each via Activities Center. Both panels at both widths had `linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57))`, border `rgb(52, 119, 187)`, and text `rgb(244, 248, 255)`. [Computed output](game-computed.log) · [Scramble desktop](screenshots/desktop-game-scramble.jpg) · [Scramble phone](screenshots/phone-390-game-scramble.jpg) · [Puzzle desktop](screenshots/desktop-game-puzzle.jpg) · [Puzzle phone](screenshots/phone-390-game-puzzle.jpg) |
| Mobile shell at 320, 390 and 430 px | PASS | R10-2 measured 38 surfaces at each width with zero document overflows, uncaught browser errors and console errors. Independent 390px check printed `phone-390: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors`. [Independent output](club-browser.log) · [R10-2 evidence](https://github.com/eaglevisiondigital/dustincourageous/tree/4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5/docs/audits/round10-r10-2) |
| Three authenticated Club placements | PASS | Local signed-in fixture cart, unverified checkout return, and Orders & Fulfillment each showed the locked text once per width. The 390px spot check printed PASS on all three. [Independent output](club-browser.log) · [R10-2 evidence](https://github.com/eaglevisiondigital/dustincourageous/tree/4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5/docs/audits/round10-r10-2) |
| Isolated Club restore | PASS | R10-2 printed `PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification` and `PASS: 94 Auth/PostgREST checks; synthetic data remains only in disposable container for teardown`. [R10-2 evidence](https://github.com/eaglevisiondigital/dustincourageous/tree/4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5/docs/audits/round10-r10-2) |
| David's signed-in test brief | PASS | Read back the brief. It includes an exact-SHA preview and local fallback, adult sign-in and Family PIN, the approved route and game walk, and per-surface pass/note reporting. DAVID owns the signed-in walk and separate merge word. [Test brief](https://github.com/eaglevisiondigital/dustincourageous/blob/23cfb325beee94ddb90cc1ded156c73e029ee9c4/docs/audits/round6-r6-2/DAVID_TEST.md) |
| Activation proof | FAIL | R10-1's eight normal submissions stopped with HTTP 503 `sandbox_configuration_missing`; provider browser requests 0. Client-supplied pricing returned HTTP 400. Replay, decline and renewal stopped at the same configuration gate. The complete per-step status is below. [R10-1 closing record](https://github.com/eaglevisiondigital/dustincourageous/blob/0776495764b77126a65fdf1ac03ec0081103614c/docs/launch/2026-11-29-round10-nmi-checkout.md) |
| David input list | PASS | Read back the committed record. It names `DC_NMI_SANDBOX_MERCHANT_ID`, `DC_NMI_SANDBOX_PRIVATE_API_KEY`, and `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` for entry into the secure local Netlify Dev Functions environment, and records MERCHANT SIDE approval, decline, ambiguity and recurring requirements. Product shipping fields and separate production inputs are itemized there. [Secure input list](https://github.com/eaglevisiondigital/dustincourageous/blob/0776495764b77126a65fdf1ac03ec0081103614c/docs/launch/2026-11-29-round10-nmi-inputs.md) |
| December 3 checkpoint | PASS | Read-back says `VERIFIED-ARMED`, names the physical receipt and evidence fields, the Thursday 11:59 p.m. Central flag, the separate unset Gift Box rate and the midweek merchant slip rule. DAVID still owns order and shipment evidence and physical count. [Checkpoint](https://github.com/eaglevisiondigital/dustincourageous/blob/dccf732907f09fe5b402eaf8379a25bf2eb80511/docs/launch/2026-11-29-round7-book-one-checkpoint.md) |
| Checkout claims on reviewed launch surfaces | PASS | Store GET returned `mode=synthetic, live=false`; its synthetic receipt rendered disabled Pay, `chargeCents=0` and disabled fulfillment. Store production handler returned `404 {"error":"Store preview unavailable."}`. Club checkout rendered disabled `Checkout coming soon` and paid enrollment closed. R10-1 recorded the checkout successor configuration hold and kept hosted fields and receipts closed at the current gate. Both marketing shipping and returns pages state direct orders are closed. [Store](store-browser.log) · [Club](club-browser.log) |
| Draft and production state | PASS | Both PRs are open, drafts and unmerged. GitHub reports the Store Deploy Preview ready at `02c1418`. The published production deploy remains the marketing revision above. |

### Locked returns text per placement

Each row with PASS yielded this entire exact value. Store static pages were read with JavaScript disabled. For runtime positions, the linked browser output prints the paragraph as rendered or returned.

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

| Location | Verdict | Evidence |
| --- | --- | --- |
| Club root `shipping-returns.html#direct-order-returns-policy` | PASS | [Parsed source](static.log) |
| Club legacy `dustin-courageous-netlify/shipping-returns.html#direct-order-returns-policy` | PASS | [Parsed source](static.log) |
| Club `shared/returns-policy.json` | PASS | [Parsed source](static.log) |
| Club Family Store populated cart | PASS | [Browser output](club-browser.log) |
| Club hosted checkout return status | PASS | [Browser output](club-browser.log) |
| Club Settings Orders & Fulfillment | PASS | [Browser output](club-browser.log) |
| Store `scripts/store-functions/store-preview/returns-policy.cjs` | PASS | [Source](static.log) |
| Store GET API `policy.returns` | PASS | [HTTP output](store-browser.log) |
| Store review `#checkout-policy .store-policy-text` | PASS | [Browser output](store-browser.log) |
| Store static policy `#returns-policy` | PASS | [Browser output](store-browser.log) |
| Store POST order `returnsPolicy` | PASS | [HTTP output](store-browser.log) |
| Store receipt `#receipt-policy` | PASS | [Browser output](store-browser.log) |
| Store root `shipping-returns.html#direct-order-returns-policy` | PASS | [Browser and source](store-browser.log) |
| Store legacy `dustin-courageous-netlify/shipping-returns.html#direct-order-returns-policy` | PASS | R10-2 landing `02c1418`. [Browser and source](store-browser.log) · [Landing](https://github.com/eaglevisiondigital/dustincourageous/commit/02c141852c5d71665feffe0e977dd1546efb9b42) |

The R10-1 checkout successor also carries the exact locked text at `shipping-returns.html#direct-order-returns-policy`, `dustin-courageous-netlify/shipping-returns.html#direct-order-returns-policy` and `scripts/store-functions/store-preview/returns-policy.cjs`. All three values were read back at its final head.

## Activation per-step close from R10-1

| Step | Closing state | Exact remainder |
| --- | --- | --- |
| Cart | ENGINEER-CLOSED | Eight catalog carts rendered. DAVID supplies the Gift Box and shirt shipping inputs for their own checkout paths. |
| Checkout | ENGINEER-CLOSED | Eight normal reviews and submissions reached the credential gate. |
| Activation gate | ENGINEER-CLOSED | Valid submissions returned HTTP 503 before token processing. Invalid client prices returned HTTP 400. |
| Runtime caller | ENGINEER-CLOSED | Existing caller executed to the gate in the local Netlify Function. |
| Adapter invocation | DAVID-INPUT | Authorized sandbox account fields enable the first adapter call. |
| NMI endpoint | DAVID-INPUT | Same secure fields plus authorized sandbox sale capability. Provider requests observed: zero. |
| Tokenized payment | DAVID-INPUT | Matched public tokenization key enables the existing hosted-field callback. |
| Order record | DAVID-INPUT | ENGINEER verifies the sandbox record and matching provider reference after authorized secure entry. |
| Confirmation | DAVID-INPUT | ENGINEER verifies approved, declined and ambiguous cases after authorized secure entry. |
| Recurring first charge | DAVID-INPUT | MERCHANT SIDE confirms up-front sale support and expected transaction and subscription references for the card-hosted-fields path. |
| Renewal | DAVID-INPUT | MERCHANT SIDE identifies an approved test method yielding an actual linked renewal record. The standard sandbox recurring module does not dispatch scheduled transactions. ENGINEER must scope a documented alternative if the approved account cannot produce that proof. |

## Closing position

The Store runs through review and rejects untrusted pricing before the sandbox gate. Credential-only activation remains unproven. No test transaction reached NMI. MERCHANT SIDE owns the authorized sandbox sale and recurring capabilities, and the separate production merchant account and VAR. DAVID owns secure credential entry, product shipping decisions, the Club signed-in walkthrough and merge word, and the final live-switch word. ENGINEER owns the configured sandbox verification, production caller and order recovery, fulfillment and membership lifecycle wiring. Production remains the public marketing site and cannot take a payment.

[Launch gate inventory](https://github.com/eaglevisiondigital/dustincourageous/blob/round10/r10-4/docs/launch/2026-11-29-round10-launch-gate-inventory.md)
