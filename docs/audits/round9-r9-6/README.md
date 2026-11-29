# Round 9 final pre-launch verification

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git`.

**Production is the public marketing site from `main` at `57b37be469569b909095172de0cd5bc392a755b8`. The site cannot take a payment.** The Netlify project lists deploy `6aa23a457443fc00089deafe` as current. The deploy API returned `state=ready`, `context=production`, `branch=main`, `commit_ref=57b37be469569b909095172de0cd5bc392a755b8`, `published_at=2026-09-10T05:04:17.495Z`, and `available_functions=[]`. [Published marketing deploy](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe)

## Opening rulings ancestry

The fetched opening PR #2 head was `ed055d728c6b6dfd663da86e07d19f35f9f581ad` and PR #3 head was `9aa30f46883c246e3e45f574a2faff54dadef01c`. For both heads, `git merge-base --is-ancestor` returned 1 for `37aa25f` and `4e6c73a`. Those exact commits record evidence. Earlier implementation commits and the actual file trees establish whether their rulings are present:

| Line | Locked returns | Navy games |
| --- | --- | --- |
| Club PR #2 at opening | `f1e6bea` is an ancestor (exit 0) and adds the root marketing copy. The three authenticated placements and the legacy mirror were missing from the opening code. | `c7d712c`, `810f9d6` and `dddf913` are all ancestors (exit 0). The opening browser rendered the navy games. |
| Store PR #3 at opening | `08ce75f` is an ancestor (exit 0) and supplies the standalone Store policy. `9aa30f4` supplies the root marketing copy. The legacy mirror was missing the locked paragraph. | The three Club implementation commits are absent (exit 1). This Store candidate does not build the Club or its games. |

[R9-1 checkout foundation](https://github.com/eaglevisiondigital/dustincourageous/blob/round9/r9-1/docs/launch/2026-11-29-round9-nmi-foundation.md) · [Round 8 placement patch](https://github.com/eaglevisiondigital/dustincourageous/commit/8472516c19dcc8c8bfab91e4c436b6defa67baa4)

## Candidate code and read-back

GitHub shows PR #2 at `f619343c2f549a25a985ccbdf57ae79e1b4b132c` and PR #3 at `9aa30f46883c246e3e45f574a2faff54dadef01c`. The final Round 9 Club candidate is `f619343c2f549a25a985ccbdf57ae79e1b4b132c`; the final named Store successor is `b7fe41930c8759d68288cd5d8fb1c4818477d2f5`. Differences from the independently exercised runtime commits below contain only evidence and documentation. The actual PR #3 is the original synthetic preview and its legacy mirror remains at the opening text. The verification applies to its named Store successor.

- The R9-2 Club code is `9389ba649c6f469aaef296249322b343e2042632`, a carry of `8472516` with all four touched paths. The opening ancestry results for both rulings persist. The four paths supply the Club cart, checkout return status, Orders & Fulfillment, and the legacy marketing mirror. The handling of the three Club positions uses the single string in `shared/returns-policy.json`.
- The R9-1 Store successor code verified here is `b8888590c7afe8e25ceff4141a4cda5a8685147e`. After the isolated legacy mirror carry at `168f293`, `64471d2` supplies the Netlify Dev metadata fallback and `b888859` supplies the isolated Dev ledger. R9-2 reran the complete Store preview walkthrough on the final runtime code and R9-6 separately reran the Store spot and unit checks. Existing Store placements inherit `08ce75f` and `9aa30f4`. The isolated `168f293` carry fixes the legacy marketing mirror. `git merge-base --is-ancestor` still returned 1 for `37aa25f`, `4e6c73a`, and each Club game implementation commit. This line publishes only the standalone Store and its marketing pages.
- The Club browser checks used local fixture authentication and a synthetic household. The checkout status check opened a canceled return without a corresponding provider record and verified the Club's unverified-return screen. The Store checks used the exact preview build, actual preview request handler and isolated in-memory order storage. Neither browser check established provider-backed payment or David's signed-in acceptance.

## Verification

| Item | Verdict | Evidence |
| --- | --- | --- |
| Selling entity | PASS | Store footer and policy page use `Dustin Courageous LLC, DBA Dustin Courageous`. API returned `{"legalName":"Dustin Courageous LLC","tradeName":"Dustin Courageous"}`. Family Settings showed `Paid enrollment is not open yet. Offered by Dustin Courageous LLC, DBA Dustin Courageous.` [Store](store-browser.log) · [Club](club-browser.log) |
| Three monthly tiers on both candidates | PASS | `Child $9.99 / month`, `Family $19.99 / month`, `Ministry or homeschool $49.00 / month` rendered on both. SHA-256 of `shared/club-membership-tiers.json` on each is `8dabea2fe220203d9d2bc42b9aa1eea6bca44781746a83055c2bf6ab494d0841`. [Store](store-browser.log) · [Settings desktop](screenshots/1440-settings.jpg) · [Settings phone](screenshots/390-settings.jpg) |
| Gift Box price and shipping | PASS | The Store rendered `$69.99` and `Plus shipping and handling`. The API reports `giftBoxPerBoxCents=null`. Review shows `Gift Box shipping and handling · Pending approval`. DAVID owns the unset `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` field that holds Gift Box checkout. [Review](screenshots/gift-review.jpg) · [Store](store-browser.log) |
| T-shirt prices | PASS | Store rendered `Kids $19.99` and `Adult $25.00`. [Store](store-browser.log) |
| Book shipping | PASS | API reports `bookStandardPerBookCents=799` and `bookPriorityPerBookCents=1499`. The browser’s standard paperback and one-book priority hardcover synthetic order records report `{"method":"Standard book shipping","cents":799}` and `{"method":"Priority book shipping","cents":1499}`. Store suite also printed `shipping fields follow the book ruling and leave the gift box rate unset` and `shipping quotes distinguish book rates from pending box shipping`. [Store](store-browser.log) · [29 passing Store checks](store-unit.log) |
| Locked returns text | PASS on both Round 9 candidates | Each insertion and exact quote is below. On the opening GitHub drafts, the Club placements and both legacy mirror sources lacked the locked wording. |
| Scripture Scramble and Picture Puzzle on navy | PASS | Opened both games using Activities Center. All measured widths showed `linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57))`, border `rgb(52, 119, 187)`, and text `rgb(244, 248, 255)`. The candidate diff contains only policy copy and placement changes. The Activities Center and both games retain their approved rendering. [Scramble desktop](screenshots/1440-game-scramble.jpg) · [Scramble phone](screenshots/390-game-scramble.jpg) · [Puzzle desktop](screenshots/1440-game-puzzle.jpg) · [Puzzle phone](screenshots/390-game-puzzle.jpg) |
| Mobile shell | PASS | R9-2's Chromium report measured 38 surfaces at each of 320, 390, and 430 px with zero document overflow. Independent Chromium spot check measured 12 surfaces each at those same widths. [R9-2 wide check](https://github.com/eaglevisiondigital/dustincourageous/tree/f619343c2f549a25a985ccbdf57ae79e1b4b132c/docs/audits/round9-r9-2) At each width: zero document overflows and zero uncaught browser or console errors. [Club log](club-browser.log) |
| Three authenticated Club placements | PASS on R9-2 code | Club cart, hosted checkout return status, and Orders & Fulfillment showed the exact policy once at each of 1440, 320, 390 and 430 px. [Club log](club-browser.log) · [Cart at 390](screenshots/390-cart.jpg) · [Checkout return status at 390](screenshots/390-hosted-return-status.jpg) · [Orders & Fulfillment at 390](screenshots/390-order-history.jpg) |
| David's signed-in test brief | PASS | Read back from `f619343c2f549a25a985ccbdf57ae79e1b4b132c`. It gives a SHA-matched preview route and exact-checkout fallback, the existing adult sign-in and Family PIN, the approved page and game walk, and one-line pass or note reporting. DAVID owns the signed-in run and separate merge word. [Test brief](https://github.com/eaglevisiondigital/dustincourageous/blob/f619343c2f549a25a985ccbdf57ae79e1b4b132c/docs/audits/round6-r6-2/DAVID_TEST.md) |
| Club restore | PASS | R9-2 recorded `PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification` and `PASS: 94 Auth/PostgREST checks; synthetic data remains only in disposable container for teardown`. [R9-2 evidence](https://github.com/eaglevisiondigital/dustincourageous/tree/f619343c2f549a25a985ccbdf57ae79e1b4b132c/docs/audits/round9-r9-2) |
| December 3 checkpoint | PASS | Read back the R9-3 record on GitHub at `f4dd9a085f250ca33582a3c566ebd1e9bc9467b5`. Its date is Thursday, December 3, 2026 at 11:59 p.m. Central. All receipt slots are blank. It specifies the stock and fulfillment hold if confirmation is absent. DAVID owns the order and shipment evidence and physical count. [Checkpoint](https://github.com/eaglevisiondigital/dustincourageous/blob/f4dd9a085f250ca33582a3c566ebd1e9bc9467b5/docs/launch/2026-11-29-round7-book-one-checkpoint.md) |
| Payment claims and production gate | PASS on reviewed surfaces | Preview API showed `{"mode":"synthetic","live":false}`, the browser confirmed disabled Pay, and the resulting sample order reported HTTP 201 and `chargeCents=0`. The same handler invoked with production context returned `404 {"error":"Store preview unavailable."}`. Club Settings showed paid enrollment closed and the cart had disabled `Checkout coming soon`. [Store](store-browser.log) · [Receipt](screenshots/receipt.jpg) · [Club](club-browser.log) |
| Draft and production status | PASS | Both GitHub PRs returned `state=open`, `draft=true`, `merged=false`. Production deploy metadata is above. Both Club Netlify configs retain the production skip and failure guards. [PR #2](https://github.com/eaglevisiondigital/dustincourageous/pull/2) · [PR #3](https://github.com/eaglevisiondigital/dustincourageous/pull/3) |

### Returns insertion record

On each opening draft, the legacy page instead read: “Shipping and return details will be published before direct website orders open. Until then, book purchases may be fulfilled through third-party retailers or publishing platforms under their applicable shipping and return policies.” The opening Club check found zero matches at all three authenticated surfaces. R9-2 carried the four-path patch on the Club line and R9-1 carried the legacy mirror change on the Store successor.

Each PASS below means the entire inspected value exactly matched the following text. The Club and Store browser outputs preserve that full line for the corresponding rendered or API placement.

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

| Location | Result |
| --- | --- |
| Club root `shipping-returns.html#direct-order-returns-policy` | PASS, source paragraph exact. |
| Club legacy `dustin-courageous-netlify/shipping-returns.html#direct-order-returns-policy` | PASS, source paragraph exact after the R9-2 carry. |
| Club `shared/returns-policy.json` | PASS, parsed string exact. |
| Club authenticated Family Store cart | PASS, rendered exact. [Desktop](screenshots/1440-cart.jpg) · [Phone](screenshots/390-cart.jpg) |
| Club authenticated hosted checkout return status | PASS, rendered exact. [Desktop](screenshots/1440-hosted-return-status.jpg) · [Phone](screenshots/390-hosted-return-status.jpg) |
| Club authenticated Settings Orders & Fulfillment | PASS, rendered exact. [Desktop](screenshots/1440-order-history.jpg) · [Phone](screenshots/390-order-history.jpg) |
| Store `scripts/store-functions/store-preview/returns-policy.cjs` and GET API `policy.returns` | PASS, exact source and API string. |
| Store review `#checkout-policy .store-policy-text` | PASS, rendered exact. |
| Store static policy `#returns-policy` | PASS, rendered exact with JavaScript disabled. |
| Store POST order `returnsPolicy` | PASS, exact in HTTP 201 order record. |
| Store receipt `#receipt-policy` | PASS, rendered exact. |
| Store root `shipping-returns.html#direct-order-returns-policy` | PASS, source exact and rendered exact with JavaScript disabled. |
| Store legacy `dustin-courageous-netlify/shipping-returns.html#direct-order-returns-policy` | PASS, source paragraph exact after the R9-1 carry. This mirror is outside the Store preview build output. |

## Activation proof — FAIL, per R9-1

Read back the [R9-1 activation close](https://github.com/eaglevisiondigital/dustincourageous/blob/b7fe41930c8759d68288cd5d8fb1c4818477d2f5/docs/launch/2026-11-29-round9-nmi-checkout.md) at `b7fe41930c8759d68288cd5d8fb1c4818477d2f5`. R9-1 ran the eight product carts through browser checkout review on Netlify CLI 27.20.1's local Functions runtime. All eight POSTs returned HTTP 503 `sandbox_configuration_missing`, and printed `Browser check complete: 8/8, hosted-field loads 0, provider browser requests 0`. Software tests and preview-only browser observations prove the operating gate. The account-backed test remains open. The local operator must enable `DC_NMI_SANDBOX_ENABLED` for the authorized sandbox run.

| Step | Executed boundary and remainder |
| --- | --- |
| Cart | All eight current carts rendered. DAVID supplies test shipping cents for Gift Box (`STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`) and approved shirt test method and cents (`STORE_SHIPPING_METHOD`, `STORE_SHIPPING_HANDLING_CENTS`). The Gift Box rate stays visibly unset. |
| Checkout | All eight reached review, then HTTP 503 at the gate. ENGINEER reruns each browser checkout after secure entry and shipping rulings. |
| Activation gate | All eight returned `sandbox_configuration_missing`. MERCHANT SIDE supplies the authorized sandbox account ID and account-matched private API and public hosted-fields keys. DAVID enters these securely into `DC_NMI_SANDBOX_MERCHANT_ID`, `DC_NMI_SANDBOX_PRIVATE_API_KEY`, and `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` in the approved local Netlify Dev Functions environment. |
| Runtime caller | Local Functions handled the requests and enforced the gate. ENGINEER exercises its account-backed branch with authorized inputs. |
| Adapter invocation | ENGINEER submits a provider-issued sandbox token to the normal checkout route. The executed gate run stopped before adapter dispatch. |
| Provider endpoint | MERCHANT SIDE authorizes the test account and endpoint operations. ENGINEER runs account-backed dispatch through the configured route. |
| Tokenization | MERCHANT SIDE supplies supported sandbox tokenization and its matched public key. DAVID enters the key through the approved secure route. ENGINEER reruns the hosted-fields submission. The executed gate run loaded zero hosted fields. |
| Test order record | R9-1 observed HTTP 201 and 200 on the existing synthetic-only path using the isolated Netlify Dev Blobs ledger and logged `Identical saved order and subscription on replay`. ENGINEER verifies the account-backed `SANDBOX-` order record and provider test references with zero actual charge, disabled fulfillment and no Club access. |
| Confirmation | ENGINEER verifies the test confirmation and buyer-facing failure views with the authorized provider. The executed gate run showed the missing-config state. |
| Recurring first charge | MERCHANT SIDE enables sandbox recurring. ENGINEER verifies each tier's first provider test charge and its subscription record. |
| Renewal | MERCHANT SIDE supplies recurring sandbox enablement, the supported test rebill operation and authenticated event and transaction lookup contract. ENGINEER runs and reconciles the provider-generated test rebill. |
| Tampered client price | Intercepted software test returned HTTP 400 and zero dispatch. ENGINEER reruns through the authorized configured runtime and verifies rejection before provider dispatch. |
| Decline and ambiguity | Intercepted tests returned HTTP 402 and 409 with no order or subscription. MERCHANT SIDE confirms the authorized test scenarios. ENGINEER runs them and verifies buyer-facing status, no paid order and no access grant. |
| Duplicate submission | Local emulator and intercepted replay showed one record and one subscription result. ENGINEER reruns the same checkout ID against the authorized account to verify one provider test charge, one order, and one subscription where applicable. |

The production merchant account and VAR under Eagle Vision Payments remain MERCHANT SIDE work. DAVID owns secure production credential entry, the outstanding shipping decisions, the separate Club signed-in test and merge word, and the live-switch word. ENGINEER owns the post-credential verification and production runtime, reconciliation, fulfillment, and entitlement work. The production site cannot take a payment.
