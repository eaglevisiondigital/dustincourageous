# Verbatim Round 21 sources

Source text below was read with `git show <commit>:<path>`. Each fenced quotation preserves the source text, including original links, filenames, and record labels. Source links above each quotation resolve at the cited commit. The copied source text records the owners' historical actions.

## R21-1 foundation in full

[docs/launch/2026-11-30-round21-foundation.md](https://github.com/eaglevisiondigital/dustincourageous/blob/0ac8ce607f7e2dd173eab2dcf292d98cc91a7718/docs/launch/2026-11-30-round21-foundation.md)

```markdown
# Round 21 foundation

Production serves the marketing site on `main` at `57b37be469569b909095172de0cd5bc392a755b8`. Netlify reports `available_functions:[]`. **The site cannot take a payment.** Both PRs opened this round as unmerged drafts. R21-1 established records and made zero runtime, payment, PR, production or checkpoint changes. [Current provider evidence][provider]

## 1. Opening heads and intake

`git ls-remote --symref origin HEAD refs/heads/main refs/heads/build/adventure-club-app 'refs/heads/r20-*' refs/pull/2/head refs/pull/3/head` returned:

| GitHub ref | Exact SHA | Disposition |
| --- | --- | --- |
| `main` | `57b37be469569b909095172de0cd5bc392a755b8` | Matches the bundle and Round 19 close. GitHub identifies it as the default. |
| PR #2 | `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2` | Matches the bundle and Round 19 close. OPEN, DRAFT, unmerged, base `build/adventure-club-app`. |
| PR #3 | `e880e9da5fc385eea378bc6c108d10d1fad89d20` | Matches the bundle and Round 19 close. OPEN, DRAFT, unmerged, base `main`. |
| `build/adventure-club-app` | `29301138b40644a9f38973048834c656b497b1a9` | Matches R20-4's committed opening read-back. |
| `r20-1` | `7ca56d708c63f9b594fde0a73ffe44d83471bad2` | Present. Carries `docs/launch/2026-11-30-round20-foundation.md`. The sweep carried the branch name without the SHA. |
| `r20-2` | `cb44a144a00eb4d197b7359fba4819c190dc6faf` | Present. Carries `docs/audits/round20-r20-2/README.md`. The sweep carried the branch name without the SHA. |
| `r20-3` | `9e37f7986e61015c26eb2062fa5867b499a93235` | **Finding:** GitHub shows this branch even though the sweep omitted it. It carries both the activation execution and pack under `docs/launch`. |
| `r20-4` | `563e5d5a193549fd6c90710d8eb9998ebc9fe1ba` | **Finding:** GitHub shows this branch even though the sweep omitted it. It carries `docs/audits/round20-r20-4/README.md`. |
| `r20-5` | `e5feb20ba1454be60648e3017f0279b147ce15a3` | Present. Carries `docs/launch/2026-11-30-round20-launch-gate-inventory.md`. The sweep carried the branch name without the SHA. |

Each Round 20 head was fetched and each owning record's Git blob was read at its pinned commit. The prior close and current GitHub agree for main and both PRs. No Round 12 duplicate-task branch was used as a source. [Quoted commands and output][opening] · [Owning records][quotes]

**Q1 receipt.** The task shows 28 inline image previews: one approved Kid Home standard followed by 27 reference screenshots. The bundle lists 28 filenames, and the preview surface supplies no independent filename metadata. The document hash is `55aeb2c7b0bad1f11223c3a70e77bccf875c5614b6c81b243cbbf16f59655d10` from `sha256sum`. [Receipt evidence][opening]

## 2. Round 20 closing verdicts and provenance

The delivered DT finish excerpt says the Round 20 task `6b0df1fa-8464-83e9-9f04-98d60c0e9000` finished with **“NOT READY FOR PRODUCTION”** and **“the site still cannot take a payment.”** It gives the closing counts and does not reproduce the original handoff replies. For R20-1, R20-2, R20-3, R20-4 and R20-5 individually, the original private task-final verdict, wording and any final-only remainder are **NOT ESTABLISHED**. The following are those handoffs' committed closing statements. Their exact text and named remainders are reproduced in the linked quotations. [Verbatim quotations][quotes]

| Handoff | Quoted committed close | Remainders in the committed scope |
| --- | --- | --- |
| R20-1 | “NOT READY FOR PRODUCTION because the site cannot take a payment.” | Private R19 task-final text and original R15 endpoint output remain ENGINEER provenance gaps. DAVID owns the historical Book One go-live-list original and Q2. |
| R20-2 | “12 gates in set · 0 READY · 12 DIAGNOSED-AND-OWNED · 0 NAMED RECORD GAPS.” | All twelve owners remain ENGINEER, with genuine provider execution assigned to R20-3. R20-2 names exact-draft landing, marketing release, production recovery, guarded runtime and production verification. |
| R20-3 | “FORM AWAITING”; “The activation path stands AWAITING INPUTS.”; “Zero steps stand PROVEN IN TEST MODE.”; “The site cannot take a payment.” | MERCHANT SIDE owns account authority, scenario and lookup mechanisms, the linked-renewal contract, and production account/VAR. DAVID owns secure entry, case and method approvals, operator access and the shirt quote. ENGINEER owns eligible proof and reconciliation, plus the separately named production remainder. |
| R20-4 | “STEP ONE, THE ENGINEER WALKTHROUGH PASS — ENGINEER, DAVID-TEST-READY”; “STEP TWO, DAVID'S SIGNED-IN ACCEPTANCE — DAVID, OPEN.”; “HOLD.” | DAVID owns the signed-in test and acceptance, the exact-checkout fallback when needed, and the separate subsequent merge word. |
| R20-5 | “NOT READY FOR PRODUCTION — 29 READY / 43 NOT READY, of 72 gates. NOT READY owner split 12 ENGINEER / 23 DAVID / 8 MERCHANT SIDE. The site cannot take a payment.” | The committed inventory names all 43 open gates and includes the complete David list, including the activation pack, Club hold and Q2. |

## 3. Historical foundation and gate reconciliation

R20-1 recovered and quoted R19-1 through R19-5 at pinned commits, including each committed close, R19-2's gate dispositions, R19-3's form and landing, R19-4's Club record, the R19-5 verdict and complete David list. R20-1 also ran the full historical reconciliation and committed a gate-by-gate table. R21-1 reran its `compare-gates.py` with the fetched historical refs. [R20-1 foundation][r20-1] · [Verbatim Round 19 owning records][r19-quotes] · [Historical crosswalk][historical] · [Executed output][opening]

> Round 15: 20 sitting rows + 38 launch rows + 8 production activation rows = 66 unique; READY=24; NOT READY=42
>
> R15→R16: 66 original names mapped; 2 split parents; 4 additions; 0 retired; 0 merged; 0 mapped verdict or owner changes
>
> R16→R17→R18: exact name/verdict/owner records identical
>
> R19-1 established baseline vs R19-5: 72 exact names match; baseline-only=0; R19-5-only=0; ownerless=0

The READY splits were `Store and Family Settings monthly prices` into `Store Club tiers` and `Family Settings monthly prices`, and `PR #2 engineer walkthrough and authenticated placements` into `PR #2 engineering walkthrough` and `PR #2 authenticated payment and policy placements`. The added READY gates were `Stock Netlify Dev Blob conditional claim` and `Interrupted browser submission`. The added NOT READY gates were `Reviewed guard landing on draft PR #3` and `Production and closed-session reconciliation`. The arithmetic is 66 + 2 split children + 4 additions = 72. Rounds 16–18 each had 28 READY / 44 NOT READY and 11 ENGINEER / 25 DAVID / 8 MERCHANT SIDE open. [Full names and verdicts][historical] · [Executed output][opening]

R20-1 quotes the two Round 19 movements. **Gift Box shipping and handling rate** remained NOT READY and moved from DAVID to ENGINEER after David ruled the rate and the isolated Store and activation candidates carried it. **Gift Box isolated test quote** moved from NOT READY to READY and retained DAVID as its recorded owner. The resulting counts were 29 READY / 43 NOT READY and 12 ENGINEER / 23 DAVID / 8 MERCHANT SIDE open. [Owning foundation][r20-1] · [Executed output][opening]

## 4. Round 20 inventory and movement

The 72-row R20-5 inventory spells out the exact reconciled names and both rounds' verdicts and owners. Its independent comparison re-executed against the pinned R19-5 inventory and returned:

> Round 19 matches the stated baseline on all 72 gate names with zero ownerless gates.
>
> Round 20 29 READY / 43 NOT READY, of 72. NOT READY: 12 ENGINEER / 23 DAVID / 8 MERCHANT SIDE.
>
> Added: 0. Dropped: 0. Verdict changes: 0. Owner changes: 0. Evidence citations: 72.
>
> All 43 unmet gate names appear in the closing statement under their respective owners.

This result establishes exact stillness per gate between Rounds 19 and 20. R21-2 receives the twelve unchanged ENGINEER-owned NOT READY gates in the quoted inventory. R21-5 receives the whole reconciled set. [Exact Round 20 inventory and complete David list][r20-5] · [Verbatim inventory and close][quotes] · [Executed comparison][opening]

## 5. R20-2 engineer gates and Store defects

R20-2's quoted closing table gives each of the twelve forms, evidence, owner, next action and delivery seam. It says “All twelve gates retain their ENGINEER owner.” The operative Store and activation candidate source at `cc1d440dbe3445906eab5993a59615f86ed8e4cf` was byte-equivalent to the replayed source at `91f436295b71418cff4cf538303a59e437826777`. The exact PR #3 landing and re-verification, authorized marketing release and production engineering remained due. [R20-2 exact table and seam][r20-2] · [Verbatim table][quotes]

| Round 20 test output | Owning record and scope |
| --- | --- |
| `tests 28`, `pass 28`, `fail 0` | R20-2 exact PR #3 and R20-5 exact Store fixture, on `e880e9d`. |
| `tests 35`, `pass 35`, `fail 0`, `skipped 0` | R20-2 isolated candidate and R20-3 activation execution pin. |
| `ℹ tests 348`, `ℹ pass 348`, `ℹ fail 0`, `ℹ skipped 0` | R20-4 carried the exact-head Club walkthrough; R20-5 reran the exact candidate at `ade4bb8`. |
| `42 measured; zero document overflow, uncaught browser errors or console errors` | R20-5 exact Club at 320, 390, 430 and 1440px. |

The different Store totals apply to different revisions. The reported interim figures of 348 Club tests, 28 Store tests and 42 Club surfaces match the exact-head closing evidence. [R20-2 evidence][r20-2] · [R20-5 verification, full commands and logs][verify]

**Gift Box.** R20-2 says the ruling was implemented by `011737c9ccaf0559687e4482db03993a7dc9b92e` in `scripts/store-functions/store-preview/shipping.mjs`, with “standard: 1500 cents per box,” “priority: 2299 cents per box” and “overnight: 4500 cents per box”. R20-5 returned `1500/1500 configured`, `2299/2299 configured` and `4500/4500 configured` on both `r20-2` and the `91f4362` activation execution pin. Exact PR #3 and the R20-3 evidence branch tree returned `null/null pending_approval` for each of the three methods. PR #2 returned `configuredCents:null` for all three in the scope of a Club branch without a Store shipping module. The isolated proof qualifies the separate Gift Box quote gate as READY. ENGINEER owns the open draft shipping configuration landing and read-back. [R20-2 shipping and quote screenshots][r20-2] · [R20-5 exact per-line read-back][verify]

**Store homepage and two-book priority.** Exact PR #3 showed `390px containment / {"viewport":390,"document":434}` and `{"http":201,"cents":2998,"status":"configured"}` for two priority books. The isolated correction measured the root and mirror `390/390`, returned `400` for two priority books, retained the two-book standard `1598` and preserved the original attempt on replay. Both exact-draft defects stayed open with ENGINEER, as did exact-draft landing of standalone Gift Box and Gear copy. [R20-2 disposition and screenshots][r20-2] · [R20-5 verification][verify]

## 6. R20-3 activation, pack and linked proof

The execution record's first line is `FORM AWAITING`. It says “A, authorized NMI sandbox account: NOT LANDED. B, approved payment scenarios: NOT LANDED. C, linked-renewal test method: NOT LANDED. Production merchant account and VAR: NOT LANDED.” It adds “The site cannot take a payment. Zero cases ran against NMI.” The statement agrees with DT's finish excerpt. Case results and gating entries are quoted in order, including preflight, each physical product, each Club first charge and linked renewal, all three safety cases and post-credential reconciliation. **Zero steps stand PROVEN IN TEST MODE.** [Verbatim execution and every case row][quotes] · [Owning execution][activation]

The exact pack is `docs/launch/2026-11-30-round20-activation-input-pack.md` at `9e37f7986e61015c26eb2062fa5867b499a93235`. `cmp` against the committed R19-3 pack exited `0`. Both hashes are `743e67c91f2a702022b5d93802bb4655663c9dfab0f7cf989539f7588f9f7e2d`. It carries 5 A, 10 B and 5 C entries, the `91f436295b71418cff4cf538303a59e437826777` execution pin, the exact one-pass script, zero new fields and prior retirement of `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`. The three ruled Gift Box values are configured in the execution pin. The shirt quote remains a separate DAVID input. [Exact carried pack][pack] · [Hash and comparison][opening] · [R20-3 closing state][activation]

R20-3 records “Zero engineer-side build prerequisites stand between the applicable inputs and the scoped isolated test-mode run.” Production remains DIAGNOSED-AND-OWNED by ENGINEER for the guarded caller and checkout entry, durable recovery and reconciliation, paid fulfillment, Club entitlement and renewal processing, and approved secrets destination. MERCHANT SIDE owns account/VAR. DAVID owns secure production configuration and the separate live-switch word, last. [R20-3 engineer remainder][activation]

## 7. Current input arrival and Club Step Two

| Input or decision | Current established state and source |
| --- | --- |
| A, authorized sandbox account | **NOT LANDED.** The field-name check in the available operator process for the isolated Netlify Dev Functions configuration shows `DC_NMI_SANDBOX_MERCHANT_ID=ABSENT`, `DC_NMI_SANDBOX_PRIVATE_API_KEY=ABSENT`, `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY=ABSENT`. The records carry no authorized Sale/recurring account setup or hosted-field test-namespace and redemption confirmation. [Opening evidence][opening] · [Destination and owners][pack] |
| B, approved scenarios | **NOT LANDED.** The delivered intake and committed internal QA record carry no approval matrix, provider-supported approval, decline or ambiguity methods, authorized lookup or authorized actor/mapping. [R20-3 landing][activation] · [Destinations and owners][pack] |
| C, linked renewal | **NOT LANDED.** The delivered and committed records carry no approved first-Sale response contract, independent authorized provider operation or observation, actor, lookup or mappings. Original linkage at the isolated order and subscription ledger remains **PENDING FIRST AUTHORIZED CHARGE**. [R20-3 landing][activation] · [Destinations and owners][pack] |
| Production merchant account and VAR | **NOT LANDED.** The configuration read-back shows `DC_NMI_MERCHANT_ID=ABSENT`, `DC_NMI_PRIVATE_API_KEY=ABSENT`, `DC_NMI_PUBLIC_TOKENIZATION_KEY=ABSENT` and `DC_NMI_LIVE=ABSENT` in the available process. VAR remains a merchant-channel item, with no app field and no delivered setup evidence. [Opening evidence][opening] · [R20-3 landing][activation] |
| Q2 | No Round 20 delivery or checkpoint entry is evidenced in the committed intake. Fresh scoped tracked scans returned `files=0; exit=1` on all nine refs for product URLs or populated ASINs. [Opening evidence][opening] · [Checkpoint][checkpoint] |
| Club Step Two | **BRANCH A, NOT YET RUN.** The bundle records that David received the exact steps at 16:24 CST on November 30, 2026. It supplies no David test statement, acceptance or separate merge word. Current GitHub PR #2 returned `{"comments":[]}` and `{"reviews":[]}`. The PR head remains the same and the committed close records OPEN. David’s test, acceptance and separate merge word each remain open in the available record. [Provider output][provider] · [R20-4 close][r20-4] |

The presence check reports field and file names only. `.env`, `.env.local` and `.netlify/state.json` were absent in the R21-1 worktree. [Executed checks][opening]

## 8. Duplicate-submission proof and landing

| Risk | Exact closing form and fix landing | Round 20 proof scope |
| --- | --- | --- |
| Stock Netlify Dev Blob conditional claim | “DIAGNOSED-AND-FIXED in isolated scope.” Store `803bb1e`; activation equivalent `b195709`. Both isolated Store and pinned activation lines carry the fix. Exact PR #3 landing remains ENGINEER. | Local loopback rehearsal: “Eight overlapping submissions returned one HTTP 201 and seven HTTP 409 `test_payment_pending`.” “Replay returned HTTP 200 with the identical order and subscription” with `{"claims":1,"orders":1,"subscriptions":1,"fixtureSubscriptions":1,"dispatches":1}`. This matches Round 16's eight-way local fixture and Round 19's loopback. |
| Interrupted browser submission | “DIAGNOSED-AND-FIXED in isolated same-session scope.” Store `dd61e66`; activation equivalent `613a87a`. Both isolated execution lines carry the fix. Exact PR #3 landing and production recovery remain ENGINEER. | Local browser rehearsal: “Reload while provider fixture was pending: held original checkout ID and cart; edit, add, shipping and token controls unavailable”. HTTP 200 same-ID replay kept one dispatch. Storage failure returned `checkout POST=0; adapter calls=0`. |
| Closed-session recovery | “DIAGNOSED-AND-OWNED for production scope.” The isolated `73c6092` operator reader and R20-2 worker evidence cover local recovery. ENGINEER owns authenticated, durable production recovery and authorized authoritative lookup. | Separate-process local fixture: “Three fresh workers: 200 identical original order, first transaction and subscription; 409 test_payment_unknown; 409 test_payment_pending after writer termination.” Five records remained byte-identical and no replay dispatched again. |

All results above are local fixtures or loopback rehearsals. The Round 20 proof record reports zero calls to NMI. [R20-2 closing evidence][r20-2] · [R20-3 activation and Round 16 comparison][activation] · [Consolidated scope and screenshots][verify]

## 9. Club two-step closing state

> **STEP ONE, THE ENGINEER WALKTHROUGH PASS — ENGINEER, DAVID-TEST-READY** on `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2`.
>
> **STEP TWO, DAVID'S SIGNED-IN ACCEPTANCE — DAVID, OPEN.** David signs in himself and runs his own test pass on the PR #2 candidate as the package directs, and accepts it. The merge then executes only on David's separate merge approval word, given after his acceptance stands complete.

R20-4 quotes each exact-head walkthrough item, including personalized surfaces, both navy games, the entitled reader and the three authenticated policy placements. It quotes “PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification,” and “PASS: 94 Auth/PostgREST checks; synthetic data remains only in disposable container for teardown.” Its Family Settings evidence shows `Child $9.99 / month`, `Family $19.99 / month` and `Ministry or homeschool $49.00 / month`. Full checks returned 348 pass. The production guards returned `[0,1]` in both Club config discovery paths. GitHub R20-4 verified both pinned PR heads and both PRs open, draft and unmerged. [Verbatim per-item checks and scope][quotes] · [Owning close][r20-4]

The exact package is `docs/audits/round6-r6-2/DAVID_TEST.md` on PR #2, last changed in `0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3`, blob `c5fd14265a9f372db9c57f25caffaba25b2ef92a`, SHA-256 `ca45430595337d301280be0d871410b6fe1eb5a52cdbf14d18d3a6160fb44e7b`. R20-4 read the package, exercised the fallback entry with HTTP 200, and recorded a proxy restriction on the hosted preview from that executor. Fresh R21-1 package hash and last-change read-back match. Step Two's Round 20 close and current Branch A are both OPEN, owner DAVID. The merge is **HELD**. [Exact package][package] · [Fresh file verification][opening] · [Current arrival record][provider]

## 10. Draft Store, locked returns, TLC and Book pages

- **Exact PR #3.** R20-5 reports 28 passing tests. The exact fixture returned `201 payment_gated`, zero charge, disabled fulfillment and disabled Pay. R20-2 and R20-5 identify the landing remainders in §5. The original task-final PR #3 closing sentence is **NOT ESTABLISHED**. [Committed Store results][verify]
- **Locked returns and legacy mirror.** R20-5 quotes the locked policy at fourteen locations: six Club, eight Store. Every point confirms “All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.” The exact PR #3 legacy placement is `dustin-courageous-netlify/shipping-returns.html#direct-order-returns-policy`, landed at `02c141852c5d71665feffe0e977dd1546efb9b42`. R20-5 found zero wording corrections. The appendix quotes the full per-point table. [Verbatim returns table][quotes] · [Legacy landing commit][legacy]
- **TLC 3.** `c06b8f68c7f23d030444ff4aa373dc83b08f8aef` remains on exact PR #2. The record quotes “seven shared story heroes show `NO FEAR HERE!` and Activities Center uses the distinct `ADVENTURE AWAITS!`.” Round 20 desktop and 390px Kid Home captures show the complete sign. [Correction][tlc3] · [Round 20 screenshots and scope][verify]
- **TLC 4.** R20-5 recorded 42 exact-head fixture surfaces each at 320, 390, 430 and 1440px, reaching each scroll limit with zero overflow, uncaught errors and console errors. The separate 390px entitled reader reported “PASS two-page synthetic reader opened and saved both pages” and `352/352`. The full individual surface matrix is `docs/audits/round16-r16-3/club/scroll-results.md` at `6ffeb688c446b28bf91e27d33d014b217aa427cb`. DAVID's signed-in test is separate and outstanding. [Per-surface matrix][scroll] · [R20-5 per-width logs and reader][verify]
- **Book One and Book Two.** Both exact PR #3 cards and story dialogs passed at 1440 and 390px with a shared navy gradient. Book One shows September 30, 2026 and the one-book priority price. Book Two shows October 30, 2026 and `Get Release Updates`; R20-5 kept it updates-only. [Exact browser output][store-spot] · [Closing verification][verify]
- **Book One page count.** Authoritative submitted print source `2840e83ab26a2fc80cf62675dc9af32c7cc2f838` says “Source PDF: 39 pages” and “Final reader order has 40 pages: cover plus source PDF pages 1 through 39, unchanged.” This establishes the 39-page submitted interior and explains the separate 40-image reader. R20-1 identifies the superseded 37-page proof and November 28 go-live list's reported “interior at 40 pages”. The missing original go-live list and independent KDP acceptance remain DAVID gaps. [Source][print] · [Conflicting records and disposition][r20-1] · [Fresh read-back][opening]

## 11. Canonical December 3 checkpoint and Amazon/KDP

GitHub still shows the canonical checkpoint branch `r16-4` at `41448a4257ec6515f2d4c721b769134fa607720f`: `docs/launch/2026-11-29-round7-book-one-checkpoint.md`. R20-5 quotes **“STANDING VERIFIED-ARMED”** for **Thursday, December 3, 2026 at 23:59 CT**, and **“Book One items not found. Physical count blank.”** Its twelve read-back fields are itemized below. [Canonical record][checkpoint] · [Owning Round 20 inventory][r20-5] · [Fresh ref and blob][opening]

| Field | State |
| --- | --- |
| Confirmation source | Blank |
| Confirmation date and time received, Central | Blank |
| Edition or format | Blank |
| Count ordered | Blank |
| Count shipped | Blank |
| Expected or actual delivery date | Blank |
| Count physically confirmed | Blank pending actual receipt evidence |
| Evidence filing location and reference | Blank |
| Status or flag | Blank |
| Date and time checked, Central | Blank |
| Missing evidence or confirmed shortfall | Blank |
| Follow-up owner | Blank in the outcome log. DAVID supplies and confirms count. ENGINEER reconciles and logs. |

R20-1 quotes the closing step: “DAVID supplies the 100-copy order and shipment evidence and confirms the actual physical count. ENGINEER reconciles edition and quantities, files the evidence, and updates confirmation source, date and time received in Central time, edition or format, count ordered, count shipped, expected or actual delivery date, physically confirmed count, and evidence filing location and reference in the canonical intake. ENGINEER records the outcome in its log. A verified physical count of at least 100 opens the on-hand claim and clears the inventory hold on dependent fulfillment promises. Payment activation follows the separate input pack, merchant and VAR setup, test-mode proof, and David's live-switch word.” At the deadline the existing record supplies `Book One inventory unconfirmed` for missing evidence or receipt, and `Book One inventory shortfall` for confirmed fewer than 100, with check time, evidence or shortage, and follow-up owner DAVID. [Full canonical quotation and procedure][quotes] · [R20-1 foundation][r20-1]

Exact Store code says `if (group === 'Book One') article.dataset.amazonUrl = '';`. Across nine tracked refs, the scoped Amazon/ASIN scan returned no hits. Public listing, orderability, KDP publication and print configuration acceptance remain unestablished. R20-1 names **DAVID** for three distinct gaps: “listing identity and public URL”; “publication and public orderability”; “print-configuration acceptance”. The 100-copy shipment confirmation and separate physical count also remain DAVID supply. [Canonical Amazon/KDP quotation][quotes] · [Fresh tracked scan][opening]

## 12. Transcript access and historical endpoint scope

R20-1 quotes the Round 19 auto-review reason directly: “Opening a private Codex task transcript is outside the user-authorized bundle execution and could expose private content.” Round 19 carried the original Round 18 task-final verdicts and final-only remainders as NOT ESTABLISHED and used committed evidence for its five handoffs, inventories, crosswalk, activation pack and state, duplicate fixtures, Club and Store, and the canonical checkpoint. R20-1 says the non-blocking export question's exact wording is “NOT ESTABLISHED.” It separately records “Round 20 had no authorized connector for the original Round 19 private task-final response.” R20-1 used committed records and the supplied DT excerpt for the corresponding Round 19 establishments. [Verbatim historical limitations and covered records][quotes]

The private Round 20 response is unavailable in this task's intake and no connected tool exposes it. R21-1 used the supplied Round 20 DT excerpt and the five originating GitHub records, identifying private task-final wording as NOT ESTABLISHED in §2. [Git source commands][opening] · [Verbatim committed records][quotes]

R20-1 carries the Round 15 historical finding as “no valid payment endpoint (Stripe 400/404, no PayPal on cart, no Stripe webhook on cart)”. Its original command and endpoint-to-status assignments remain an ENGINEER provenance gap. The distinct Round 18 scoped check returned `production=404; branch-deploy=404`. Current Netlify production has no Functions. NMI under Eagle Vision Payments remains the chartered path. [R20-1 endpoint finding][r20-1] · [R20-5 historical read-back][verify] · [Current provider output][provider]

[opening]: ../audits/round21-r21-1/opening-evidence.log
[provider]: ../audits/round21-r21-1/provider-readback.log
[quotes]: ../audits/round21-r21-1/round20-quotations.md
[r20-1]: https://github.com/eaglevisiondigital/dustincourageous/blob/7ca56d708c63f9b594fde0a73ffe44d83471bad2/docs/launch/2026-11-30-round20-foundation.md
[r20-2]: https://github.com/eaglevisiondigital/dustincourageous/blob/cb44a144a00eb4d197b7359fba4819c190dc6faf/docs/audits/round20-r20-2/README.md
[activation]: https://github.com/eaglevisiondigital/dustincourageous/blob/9e37f7986e61015c26eb2062fa5867b499a93235/docs/launch/2026-11-30-round20-nmi-activation.md
[pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/9e37f7986e61015c26eb2062fa5867b499a93235/docs/launch/2026-11-30-round20-activation-input-pack.md
[r20-4]: https://github.com/eaglevisiondigital/dustincourageous/blob/563e5d5a193549fd6c90710d8eb9998ebc9fe1ba/docs/audits/round20-r20-4/README.md
[r20-5]: https://github.com/eaglevisiondigital/dustincourageous/blob/e5feb20ba1454be60648e3017f0279b147ce15a3/docs/launch/2026-11-30-round20-launch-gate-inventory.md
[r19-quotes]: ../audits/round20-r20-1/round19-quotations.md
[historical]: ../audits/round20-r20-1/gate-comparison.md
[verify]: https://github.com/eaglevisiondigital/dustincourageous/blob/e5feb20ba1454be60648e3017f0279b147ce15a3/docs/audits/round20-r20-5/README.md
[package]: https://github.com/eaglevisiondigital/dustincourageous/blob/ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2/docs/audits/round6-r6-2/DAVID_TEST.md
[legacy]: https://github.com/eaglevisiondigital/dustincourageous/commit/02c141852c5d71665feffe0e977dd1546efb9b42
[tlc3]: https://github.com/eaglevisiondigital/dustincourageous/commit/c06b8f68c7f23d030444ff4aa373dc83b08f8aef
[scroll]: https://github.com/eaglevisiondigital/dustincourageous/blob/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/club/scroll-results.md
[store-spot]: https://github.com/eaglevisiondigital/dustincourageous/blob/e5feb20ba1454be60648e3017f0279b147ce15a3/docs/audits/round20-r20-5/store-spot.log
[print]: https://github.com/eaglevisiondigital/dustincourageous/blob/2840e83ab26a2fc80cf62675dc9af32c7cc2f838/docs/book1/DIGITAL_EDITION_V04_SOURCE_PREPARATION.md
[checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/41448a4257ec6515f2d4c721b769134fa607720f/docs/launch/2026-11-29-round7-book-one-checkpoint.md
```

## R21-2 closing forms and cited evidence in full

[docs/audits/round21-r21-2/README.md](https://github.com/eaglevisiondigital/dustincourageous/blob/5d7b28ac113c4b9c470a72f7e28bd26f875d3044/docs/audits/round21-r21-2/README.md)

```markdown
Repository `eaglevisiondigital/dustincourageous`, remote `https://github.com/eaglevisiondigital/dustincourageous.git`.

# R21-2 engineer gate dispositions

**12 gates in scope. 0 READY, 12 DIAGNOSED-AND-OWNED, 0 NAMED RECORD GAPS.** All twelve remain ENGINEER-owned. Five Store gates have a verified fix staged on a direct successor of draft PR #3. The remaining exact-draft landing belongs to Store release engineering. The site cannot take a payment.

## Opening inventory

The independent comparison used R19-5 `42060ec77c690fad94ac727251ef7b265e2ca3c9` and R20-5 `e5feb20ba1454be60648e3017f0279b147ce15a3` while R21-1 was establishing the foundation. R21-1 independently identified the same 12 engineer-owned NOT READY gates and zero ownerless gates. The carried R20-5 checker returned “Round 19 matches the stated baseline on all 72 gate names with zero ownerless gates”, “Round 20 29 READY / 43 NOT READY, of 72. NOT READY: 12 ENGINEER / 23 DAVID / 8 MERCHANT SIDE”, and “Added: 0. Dropped: 0. Verdict changes: 0. Owner changes: 0. Evidence citations: 72.” R20-2 `cb44a144a00eb4d197b7359fba4819c190dc6faf` closed all twelve as DIAGNOSED-AND-OWNED. The exact opening names and source evidence are in the table. [Executed comparison](inventory.log) · [R20-5 inventory][r20-5] · [R20-2 closing table][r20-2] · [R21-1 foundation][r21-1]

## Scope and landing

Candidate commit `512be6123f688b9cb82915f9d20aeadec6311198` stages the reviewed Store changes directly on exact PR #3 `e880e9da5fc385eea378bc6c108d10d1fad89d20`. The Store and Functions directories and both homepage stylesheets compare byte-for-byte with the isolated activation code at `91f436295b71418cff4cf538303a59e437826777`. The diff check on the draft's Netlify configuration, membership-tier catalog and tracked book and homepage price sources returned success with no diff. The existing Store build normalizer still reported “Paperback price set to $14.99 across 25 HTML pages.” The activation run remains on its existing isolated line. The evidence commit that follows `512be61` carries the tests, screenshots and detached-main marketing release patch. GitHub's current PR #3 read-back is `e880e9da5fc385eea378bc6c108d10d1fad89d20`. [Source and ref read-back](source.log) · [Candidate build and tests](candidate.log)

## Gate closing table

| Gate | R20 closing state and verbatim inventory evidence | R21 closing form and evidence |
| --- | --- | --- |
| Sitting C · Original order and subscription linkage | NOT READY · ENGINEER. “A/B/C remain unlanded. Correlate each genuine first order, first transaction, original subscription and independent renewal through the approved provider lookup.” | **DIAGNOSED-AND-OWNED · ENGINEER, R21-3 execution.** Local loopback read-back said “All three Club tiers: persisted order, first transaction, subscription and renewal references matched; first transaction, subscription and renewal references are distinct”. Monthly cents were `999/1999/4900`, same as R20, and Club access was disabled. Genuine first charges and approved original-order and independent renewal lookup still require applicable A/B/C pack entries. When eligible, R21-3 runs each ordinary first Sale, then reconciles the distinct provider renewal to that original order and subscription. [Candidate log](candidate.log) · [R21-3 execution][r21-3] |
| Gift Box shipping and handling rate | NOT READY · ENGINEER. “RULED AND CONFIGURED on the isolated Store and activation execution candidates at `1500/2299/4500` cents. Exact PR #3 returns `giftBoxPerBoxCents:null`.” | **DIAGNOSED-AND-OWNED · ENGINEER, Store draft landing.** Fresh exact-draft GET returned `giftBoxPerBoxCents:null` from the retired scalar. `512be61` applies the three configured ruled rates via `scripts/store-functions/store-preview/shipping.mjs:12`, read at line 26 and applied per box at line 56. Candidate server GET returned `{"standard":1500,"priority":2299,"overnight":4500}`. Store release engineering promotes the staged commit onto the authorized draft and re-verifies each rendered receipt and billed shipping amount on its resulting head. [Exact draft](exact-pr3.log) · [Three-rate read-back](#gift-box-methods) |
| Draft Store multi-book priority hold | NOT READY · ENGINEER. “Exact PR #3 returned `201/2998` for two priority books. The isolated candidate returned `400`, retained `1598` for two standard books and preserved the original attempt on replay.” | **DIAGNOSED-AND-OWNED · ENGINEER, Store draft landing.** Draft still applies a priority-per-book multiplier to two books. Its fixture returned `201/2998`, valid one-book priority `201/1499`, and two-book standard `201/1598`. `512be61` validates one-book-only priority in `shipping.mjs:35–48` and in `store.mjs` cart parsing. Local loopback produced `400` with “Priority shipping is available only when the cart contains one book.” It preserved two-book standard `200/1598`, added zero records and dispatches, and kept two existing priority attempts read-only. The browser disabled priority for two books. Store release engineering promotes the staged commit and reruns the quote and original-attempt checks on the authorized draft. [Exact draft](exact-pr3.log) · [Candidate](candidate.log) · [Saved order screenshot](screenshots/legacy-sandbox-review-held.png) |
| Draft Store standalone pricing and pending-rate labels | NOT READY · ENGINEER. “Exact draft standalone Gift Box and Gear pages still show stale pricing copy.” | **DIAGNOSED-AND-OWNED · ENGINEER, Store draft landing.** Both site trees had old placeholder notices. Fresh root output quoted “Final package pricing and ordering will be announced before the fall launch.” and “Retail price and ordering link will be added once production is finalized.” `512be61` stages the authoritative catalog and shipping labels on both Gift Box and Gear page placements. Fresh root and mirror browser labels read “$69.99 plus shipping and handling. Per box: standard $15.00, priority $22.99, overnight $45.00. Website ordering is not open yet.” and “Kids’ sizes are $19.99. Adult sizes are $25.00. Website ordering is not open yet.” Store release engineering promotes the candidate and re-reads standalone, catalog and checkout labels on the authorized resulting draft. [Exact draft](exact-pr3.log) · [Candidate](candidate.log) |
| Draft Store marketing homepage containment | NOT READY · ENGINEER. “Exact draft homepage measured `390/434`; isolated root and mirror passed `390/390`.” | **DIAGNOSED-AND-OWNED · ENGINEER, Store draft landing.** Fresh draft reported `FAIL 390px containment / {"viewport":390,"document":434}`. The mobile Club and form grid track minimums and long labels caused the excess width. `512be61` carries `minmax(0,1fr)` and narrow-width wrapping in both stylesheets, root `assets/css/styles.css:186–220` and mirror `dustin-courageous-netlify/assets/css/styles.css:188–221`. Both candidate trees measured `320/320`, `390/390`, `430/430`, `1440/1440`, with each Club email form inside the viewport. Store release engineering promotes the candidate and rechecks all four widths on both exact authorized draft trees. [Exact draft](exact-pr3.log) · [Candidate](candidate.log) · [Root screenshot](screenshots/root-home-form-390.png) · [Mirror screenshot](screenshots/legacy-home-form-390.png) |
| Production marketing copy and honesty | NOT READY · ENGINEER. “Exact main has `Pre-Order Now` in 25 tracked HTML files. R20-2 prepared the 25-page update-only copy patch on a detached main base.” | **DIAGNOSED-AND-OWNED · ENGINEER, marketing release.** Fresh exact main `57b37be` grep returned `25` pages. The carried patch passed both the applicability and applied-diff checks on a new exact detached checkout, with “25 files changed, 28 insertions(+), 28 deletions(-)”. The patched tree had 25 files with “Get Pre-Order Updates” and grep returned zero with the earlier CTA. Marketing release engineering applies the checked patch in its authorized release, then reads the resulting published copy. [Detached-main output](marketing.log) · [Verified patch](marketing-copy.patch) |
| Reviewed guard landing on draft PR #3 | NOT READY · ENGINEER. “Exact PR #3 lacks the reviewed isolated conditional-claim and interruption changes. Apply them to the authorized exact draft and replay the concurrency and same-order tests there.” | **DIAGNOSED-AND-OWNED · ENGINEER, Store draft landing.** `512be61` stages the atomic local claim and browser recovery hold carried by `b195709` and `613a87a` on the isolated activation line. The draft itself remains the candidate’s parent. Eight local loopback checkouts yielded one 201, seven 409 and one dispatch. Replay returned the same original order and subscription at 200. Reload held original checkout state. Store release engineering promotes the staged commit and re-executes overlap, interruption, replay and historic lookup on the authorized draft head. [Re-execution and comparisons](#duplicate-and-interruption) |
| Production and closed-session reconciliation | NOT READY · ENGINEER. “Separate-process local recovery returned confirmed `200`, unknown `409`, interrupted `409`, five unchanged files and zero further dispatch.” | **DIAGNOSED-AND-OWNED · ENGINEER, production reconciliation.** Fresh local separate workers yielded “200 identical original order, first transaction and subscription; 409 test_payment_unknown; 409 test_payment_pending after writer termination” and “3 claims, 2 results, 5 byte-identical files across replays, zero additional dispatches”. Production still needs a durable, buyer-bound recovery store and an authorized authoritative lookup. Production engineering implements buyer binding and the transactional claim/result state, then verifies retrieval across independent workers, isolation between buyers and zero redispatch while correlating the authorized provider outcome. [Worker evidence](candidate.log) |
| Guarded Store production runtime and secret destination | NOT READY · ENGINEER. “Current production/branch preview rejects provider payment. Establish a reviewed guarded production runtime and secret destination, durable recovery, and reconciled fulfillment, entitlement and renewal handling before release.” | **DIAGNOSED-AND-OWNED · ENGINEER, production integration.** The full normal runtime fixture reported “production=404; branch-deploy=404”, even with the local development flag present. Non-test source read-back located only the exported live adapter at `nmi.mjs:125`. Store registration is within `[context.deploy-preview.functions]` in the draft. Production engineering records the approved secure Functions scope and transactional store, wires the buyer-authenticated production entry, then verifies fail-closed dispatch, durable reconciliation, fulfillment, entitlement and signed renewal handling on its isolated candidate. [Scope read-back](source.log) · [Fixture](candidate.log) |
| Authorized provider test-mode proof | NOT READY · ENGINEER. “A/B/C remain unlanded. Run only independently eligible authorized cases through the ordinary runtime and reconcile genuine provider outcomes.” | **DIAGNOSED-AND-OWNED · ENGINEER, R21-3 execution.** Fresh local loopback reported “8 loopback gateway cases; 2 shirt quote holds with separate synthetic receipts; 3 linked fixture renewals; decline/failure/duplicate covered; actual NMI calls=0”. Both shirts returned `422 sandbox_shipping_unset` in account-path rehearsal. R21-3 runs each applicable case on the ordinary authorized sandbox runtime after its pack prerequisites and any shirt quote land, then captures the authorized lookup outcome. [Fixture](candidate.log) · [R21-3 execution][r21-3] |
| Post-credential sandbox reconciliation | NOT READY · ENGINEER. “Once genuine secure entry and lookup land, compare browser, Function, ledger and authorized provider/renewal results, then end secret injection.” | **DIAGNOSED-AND-OWNED · ENGINEER, R21-3 execution.** After the browser closed the local operators reported “records unchanged=2; additional fixture dispatches=0; providerVerified=false”. The fixture correlated approved, uncertain and interrupted originals. Genuine secure entry and approved lookup still gate this step. R21-3 then compares browser, Function, ledger and provider outcomes including renewal and terminates the isolated injection process. [Fixture](candidate.log) · [R21-3 execution][r21-3] |
| Post-credential production verification | NOT READY · ENGINEER. “After runtime, destination, merchant setup and secure entry, verify field presence, durable paid-state recovery, authoritative reconciliation, fulfillment, entitlements and renewals ahead of the live-switch word.” | **DIAGNOSED-AND-OWNED · ENGINEER, production verification.** The fresh fixture returned `production=404`; saved local receipts read `charge=0; fulfillment=disabled` and Club access disabled. Production engineering performs this after the guarded runtime and secure destination, MERCHANT SIDE account/VAR and DAVID secure entry stand ready. Verify presence by field name, durable buyer-bound paid-state recovery, authorized reconciliation, fulfillment, entitlements and renewals before David’s separate live-switch word. [Fixture](candidate.log) · [R21-3 execution][r21-3] |

## Gift Box methods

David's rates are implemented in isolated activation code by `011737c9ccaf0559687e4482db03993a7dc9b92e` and staged on the PR #3 successor by `512be61`. The exact PR #3 read-back returned `giftBoxPerBoxCents:null` in the legacy scalar field. Promotion and exact-draft verification remain with ENGINEER. [Source and provider refs](source.log) · [Exact draft](exact-pr3.log) · [Candidate](candidate.log)

| Method | Isolated activation and candidate configuration | Candidate local one-box receipt |
| --- | --- | --- |
| Standard | `standard: 1500`, $15.00 per box | “server cents=8499; shipping cents=1500; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch” [Screenshot](screenshots/gift-box-standard-review.png) |
| Priority | `priority: 2299`, $22.99 per box | “server cents=9298; shipping cents=2299; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch” [Screenshot](screenshots/gift-box-priority-review.png) |
| Overnight | `overnight: 4500`, $45.00 per box | “server cents=11499; shipping cents=4500; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch” [Screenshot](screenshots/gift-box-overnight-review.png) |

Changing the method on the same saved ID produced 409 and kept each original receipt and one dispatch. A mixed hardcover/overnight Gift Box fixture confirmed “book priority 1499 + Gift Box overnight 4500 = 5999 shipping cents; merchandise 8998; subtotal 14997; HTTP 201 original record saved; charge=0”. The historic Gift Box receipt without a method replayed at 200 with its original pending-shipping state. [Candidate](candidate.log) · [Mixed cart screenshot](screenshots/mixed-cart-review-390.png)

## Duplicate and interruption

| Risk | State on activation and Store lines | Fresh executed evidence |
| --- | --- | --- |
| Stock Netlify Dev Blob conditional claim | **DIAGNOSED-AND-FIXED in isolated scope.** R16 Store `803bb1e`, activation equivalent `b195709`, Store candidate `512be61`. Authorized PR #3 landing remains ENGINEER. The old local emulator checked existence and wrote separately. The candidate's conditionally published disk claim precedes the local adapter dispatch. [Source](source.log) | “eight identical submissions”, one HTTP 201 and seven HTTP 409 `test_payment_pending`. “Completed replay: HTTP 200” and “response order equals original”. The original order and subscription matched, with `{"claims":1,"orders":1,"subscriptions":1,"fixtureSubscriptions":1,"dispatches":1}`. R16 local fixture and R20 loopback reported the same response counts and original replay. [Candidate](candidate.log) · [Round 16 baseline][r16] · [Round 20 Closing][r20-2] |
| Interrupted browser submission | **DIAGNOSED-AND-FIXED in isolated same-session scope.** R16 Store `dd61e66`, activation equivalent `613a87a`, Store candidate `512be61`. The candidate persists its checkout hold before sending the sandbox request. Authorized PR #3 landing and production recovery remain ENGINEER. [Source](source.log) | “Reload while provider fixture was pending: held original checkout ID and cart; edit, add, shipping and token controls unavailable”; replay returned 200 for the same ID and one dispatch. “Browser storage unavailable: buyer sees hold message; checkout POST=0; adapter calls=0”. This matches Round 20 local loopback. [Candidate](candidate.log) · [Interrupted checkout screenshot](screenshots/interrupted-checkout-hold.png) |
| Closed-session recovery | **DIAGNOSED-AND-OWNED for production.** Local operator inspection originated in `73c6092` and stands staged on `512be61`. Production engineering owns durable buyer-bound recovery and authorized reconciliation. | The separate Node worker fixture yielded one 201, seven 409 and one dispatch. Three fresh workers yielded confirmed 200, unknown 409 and interrupted 409 with five byte-identical files and zero additional dispatches on replay. This matches Round 20's separate-worker result. [Candidate](candidate.log) · [Round 20 closing][r20-2] |

The normal isolated caller also rejected both invalid client-price cases at 400 with “adapter added=0; records added=0”. The decline fixture returned `402 test_payment_declined` and buyer text “The test payment was declined. No test order was confirmed.” The independent uncertain fixture returned `409 test_payment_unknown` and buyer text “The test result needs review. Keep this checkout ID and check again.” Each preserved one dispatch across replay and zero paid orders, subscriptions, Club access or receipts. All checks in this section used local fixtures. Actual NMI calls were zero. [Candidate](candidate.log)

## Scope of carried READY gates

Returns, TLC 3, TLC 4 and the submitted-print interior count are outside the 12-gate set under the reconciled inventory. Exact PR #3 nevertheless independently displayed the locked wording at the root and mirror `/shipping-returns.html` placements, Store policy page, API, review/receipt and saved `returnsPolicy`. The exact legacy mirror output quoted “All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.” [Exact draft](exact-pr3.log) · [R21-1 foundation][r21-1]

## Check commands and delivery

- Archived `512be61`, installed its lockfile with `npm ci --ignore-scripts --no-audit --no-fund`, then ran `npm test`, `node scripts/social-preview.cjs`, and `COMMIT_REF=<exact candidate SHA> node scripts/build-store-preview.cjs`. The test output was `35 tests, 35 pass, 0 fail, 0 skipped`; the artifact reported the exact candidate SHA. [Candidate](candidate.log)
- Reused `rehearsal.mjs` and `store-convergence.mjs` from R18-2 at `origin/r20-2:docs/audits/round18-r18-2/` and applied the committed R19-2 `rehearsal.patch` at the R21 evidence depth. Executed the carried scripts in the candidate archive using local Chromium and Playwright. The fixture aborted external browser requests and reported “browser provider requests=0; external server requests=0”. Ran `node docs/audits/round21-r21-2/worker-recovery.mjs`, copied from the R20-2 committed fixture, against the same archive code. The worker process blocked network I/O and returned “zero additional dispatches, zero NMI calls, fulfillment and Club access disabled.” [Candidate](candidate.log) · [R20-2 source fixtures][r20-2]
- Archived exact `e880e9d`; installed dependencies, ran the same two build steps and `npm test` (`28 pass, 0 fail)), and executed R17-5's `store-books-spot.mjs` with local Chromium. The carried verifier surfaced the two known Store defects and stale standalone copy as quoted above. It confirmed the held buyer path with `HTTP 201, payment_gated, chargeCents=0, fulfillment=disabled, payDisabled=true, persisted=true`. [Exact draft](exact-pr3.log) · [Exact-draft verifier][draft-verifier]
- Checked the carried update-only patch against a separate detached exact-main checkout with `git apply --check --unidiff-zero`, `git apply --unidiff-zero`, `git diff --check` and CTA greps. [Marketing output](marketing.log)

The handoff branch carries the tested compact draft successor `512be6123f688b9cb82915f9d20aeadec6311198` and this audit record. Remaining line owners are Store release engineering for the exact authorized PR #3 landing and recheck, marketing release engineering for the exact production marketing patch and published copy, production engineering for the production gates, and R21-3 for eligible isolated activation execution after the genuine pack entries land. There were zero gate reassignments and zero new pack entries. The draft head, activation test pin and main head are recorded in the command output. [Ref read-back](source.log)

[r20-5]: https://github.com/eaglevisiondigital/dustincourageous/blob/e5feb20ba1454be60648e3017f0279b147ce15a3/docs/launch/2026-11-30-round20-launch-gate-inventory.md
[r20-2]: https://github.com/eaglevisiondigital/dustincourageous/blob/cb44a144a00eb4d197b7359fba4819c190dc6faf/docs/audits/round20-r20-2/README.md
[r21-1]: https://github.com/eaglevisiondigital/dustincourageous/blob/r21-1/docs/launch/2026-11-30-round21-foundation.md
[r21-3]: https://github.com/eaglevisiondigital/dustincourageous/blob/r21-3/docs/launch/2026-11-30-round21-nmi-activation.md
[r16]: https://github.com/eaglevisiondigital/dustincourageous/blob/75b0dec049b709110b9ef3a6bc900a7aeea9dae8/docs/audits/round16-r16-2/rehearsal.txt
[draft-verifier]: https://github.com/eaglevisiondigital/dustincourageous/blob/581319df9270037e56058382c48ff8331e705046/docs/audits/round17-r17-5/store-books-spot.mjs
```

## R21-3 execution in full

[docs/launch/2026-11-30-round21-nmi-activation.md](https://github.com/eaglevisiondigital/dustincourageous/blob/2ee7bf0b20637bc3eedb00de6b92d8d0680bdac3/docs/launch/2026-11-30-round21-nmi-activation.md)

```markdown
FORM AWAITING

Repository `eaglevisiondigital/dustincourageous`. Remote `https://github.com/eaglevisiondigital/dustincourageous.git`. Round 21, handoff R21-3.

**The site cannot take a payment.** The eligible checkout paths ran in loopback and synthetic fixtures. Actual NMI calls were zero. Zero steps are **PROVEN IN TEST MODE**.

## Landing at execution

The [Round 21 foundation][foundation] established the [committed Round 20 execution][r20] and pack. R21-3 independently checked the available configuration destinations and records. The Bash presence-only check reported all three sandbox fields, three production fields, activation switches and both shirt shipping fields `ABSENT`. `.env`, `.env.local` and `.netlify/state.json` were absent in the original checkout, handoff worktree and isolated runtime. The stock local Function read-back independently returned `sandbox_unavailable`. The available records contain no later merchant or David evidence that changes a pack entry. [Presence-only output][landing] · [Offline preflight][offline]

| Sitting | Landing and exact destinations | Owner and next action |
| --- | --- | --- |
| A · Authorized NMI sandbox account | **NOT LANDED.** `DC_NMI_SANDBOX_MERCHANT_ID`, `DC_NMI_SANDBOX_PRIVATE_API_KEY` and `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` are absent in the isolated Functions environment. The approved merchant-channel record carries no evidence of authorized Sale and recurring capability or same-account hosted-field test namespace and sandbox redemption compatibility. | **MERCHANT SIDE** supplies the matched fields and confirms permissions and compatibility. **DAVID** enters the three fields himself in the approved masked prompt or secret store for the isolated Netlify Dev Functions process. |
| B · Approved payment scenarios | **NOT LANDED.** The available records carry no merchant-approved approval, decline and failure methods or authorized lookup, actor and field mappings. No signed-off Book One, Gift Box, shirt, Club first charge and linked renewal, or checkout safety matrix is established in the internal QA plan. | **MERCHANT SIDE** supplies supported mechanisms, lookup and mappings through the approved merchant channel. **DAVID** approves or amends the exact cases in the internal QA plan. |
| C · Linked-renewal test method | **NOT LANDED.** The available records carry no approved first-Sale response contract, independent renewal operation or observation, retrieval actor, lookup and returned fields or approved access. The original order and subscription linkage destination is the isolated order ledger and authorized provider lookup. That entry is **PENDING FIRST AUTHORIZED CHARGE**. | **MERCHANT SIDE** provides the first-Sale contract, linked operation or observation, lookup and mappings. **DAVID** approves the method and arranges the required operator access. **ENGINEER** captures the original order, first charge and subscription and correlates a distinct renewal once authorized. |
| Production merchant account and VAR | **NOT LANDED.** The available records carry no production setup evidence. `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY`, `DC_NMI_PUBLIC_TOKENIZATION_KEY` and `DC_NMI_LIVE` are absent from the isolated environment. The VAR belongs in the merchant channel and has no app field. | **MERCHANT SIDE** completes the Dustin Courageous LLC account and VAR under Eagle Vision Payments. **DAVID** enters the matched production fields after the approved route and runtime are ready and gives his separate live-switch word last. These are live-only gates. |

## David package

The [Round 21 David package][pack] reissues the [Round 20 package][r20-pack] byte for byte, including each entry's owner, secure route, destination and landing, the five A, ten B and five C entries and the same one-pass script. `cmp` returned `0` and both copies returned SHA-256 `743e67c91f2a702022b5d93802bb4655663c9dfab0f7cf989539f7588f9f7e2d`. The original R19-3 attribution inside the verbatim pack is preserved. Round 21's fresh landing check above confirms its recorded entry statuses. There are zero new payment entries. The carried retirement of `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` and the separate DAVID-owned shirt inputs `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` stay in their existing sections. [Pack byte comparison][pack-check]

## Executed rehearsal and code verification

The handoff worktree is on `r21-3` from Round 20 evidence head `9e37f7986e61015c26eb2062fa5867b499a93235`. The actual runtime used an archive of isolated activation commit `91f436295b71418cff4cf538303a59e437826777`, the immutable pack pin. Checkout source read-back reports no differences versus the enumerated R20-2 checkout paths. The pin carries the atomic claim fix `b195709`, browser review hold `613a87a`, convergence `65f1199` and `73c6092`, and ruled shipping commit `011737c`. GitHub read back exact PR #3 `e880e9da5fc385eea378bc6c108d10d1fad89d20`. The fixes were present on the isolated activation line. Store draft landing belongs to R21-2. R21-2 confirmed that the rehearsal pin remains the activation line for this handoff. [GitHub and ancestry output][landing] · [R21-2 record branch][r21-2]

| Command or action | Quoted current output |
| --- | --- |
| `git archive 91f436295b71418cff4cf538303a59e437826777`, extract into a fresh checkout directory, install with `npm ci --ignore-scripts --no-audit --no-fund` and run `COMMIT_REF=91f436295b71418cff4cf538303a59e437826777 node scripts/build-store-preview.cjs`. | `added 52 packages in 3s`; `Build exit=0`; emitted revision `91f436295b71418cff4cf538303a59e437826777`. The default cache attempt hit `ENOENT`; a workspace cache resolved it. A read-back used the parent path first and was corrected to the emitted revision path. [Build output][build] |
| `npm test` on the same archive. | `tests 35`, `pass 35`, `fail 0`, `skipped 0`. [Unit output][unit] |
| Apply the existing Round 19 audit patch with `git apply --unidiff-zero` and run `node docs/audits/round15-r15-1/rehearsal.mjs` with local Chromium and Playwright. The unmodified Function invokes the default isolated caller. The audit harness substitutes a local token component and loopback HTTP transport. | `LOOPBACK REHEARSAL PASS: 8 account-path cases including 3 Gift Box shipping rates; 2 shirt shipping holds with separate synthetic receipts; 3 linked fixture renewals; decline/failure/duplicate covered; actual NMI calls=0`. `browser provider requests=0; external server requests=0`. [Per-case output][loopback] · [Gift Box audit patch][patch] |
| Launch Netlify CLI 27.20.1 via `node --require <loopback listener shim> <CLI> dev --offline --internal-disable-edge-functions --no-open --port 48893` and run `node scripts/store-sandbox-preflight.mjs <full tested SHA> sandbox_unavailable` and the same with `sandbox`. | `Loaded function store-preview`; `Listener 127.0.0.1:48893`; `HTTP 200`; `payment.mode=sandbox_unavailable; payment.live=false; public component field=ABSENT; no POST or provider calls`; configured assertion `exit=1`; after shutdown listener absent. The failed configured assertion is the expected configuration hold. [Offline preflight][offline] · [Existing loopback listener shim][listener] |
| Run `node docs/audits/round17-r17-3/preflight-fixture.mjs <full tested SHA>` for the configured-output shape. | `payment.mode=sandbox; payment.live=false; public component field=PRESENT`; `exact GET count=2; fixture marker omitted; no POST or provider calls`. [Configured GET fixture][configured] |
| Compare the current loopback output body to Round 20 with `cmp` and project the current masked ledger aggregates with `jq`. | `cmp exit=0 (every output line identical)`; `recordCount=15; localDispatches=13; linkedRenewals=3; duplicateStatuses=201/409/409/409/409/409/409/409; replay=200; actualNmiCalls=0; aggregatesMatchRound20=true`. Automated format checks found no credential, token, unmasked UUID or request-authorization formats in the fixture ledger. [Comparison][comparison] · [Sanitized fixture ledger][ledger] |

The hardcover unit subcase uses standard shipping and reports 2798 cents. The browser rehearsal uses the priority case specified in the pack and reports 3498 cents. Each case retains its own expected result. [Unit output][unit] · [Per-case output][loopback]

## One pass in the carried order

Each quoted checkout result below was re-executed in Round 21 and matches the [R20-3 execution][r20] and complete [R20-3 output][r20-loopback]. Approved provider execution remains governed by the named entries in the [carried one-pass runbook][pack].

| Order | Round 21 current code and rehearsal state | Real test-mode remainder |
| --- | --- | --- |
| 0 · Secure entry | **PACK-GATED.** All three named sandbox fields absent. Authorized account, approved case matrix and renewal method are not established. | **A/B/C. MERCHANT SIDE** supplies capability, matched fields, approved mechanisms, lookups and renewal method. **DAVID** enters fields through the secure route, authorizes scenarios and the linked method and arranges operator access. |
| 1 · Isolated preflight | **CODE-VERIFIED and REHEARSED.** Stock `HTTP 200 sandbox_unavailable; payment.live=false; public component field=ABSENT`, required-mode assertion exit `1`. Configured read-only fixture `sandbox; payment.live=false; public component field=PRESENT`. | **PACK-GATED** by A's matched fields, authorized capability and hosted-field sandbox redemption compatibility and B's authorized lookup. **ENGINEER** then checks the genuine environment and compatible hosted-field path. |
| 2 · Book One paperback, standard | **REHEARSED.** `cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/payments/sale auth+token only; server cents=2298; shipping cents=799; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch`. [Fixture receipt][paperback] | **PACK-GATED** by A and B's paperback approval, Sale method and lookup. **DAVID** approves, **MERCHANT SIDE** authorizes and **ENGINEER** reconciles the original order to the authorized lookup. |
| 2 · Book One hardcover, priority | **REHEARSED.** `cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/payments/sale auth+token only; server cents=3498; shipping cents=1499; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch`. | **PACK-GATED** by A and B's hardcover approval, Sale method and lookup. Same owners as paperback. |
| 3 · Gift Box, standard | **REHEARSED.** `cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/payments/sale auth+token only; server cents=8499; shipping cents=1500; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch`. [Standard fixture receipt][gift-standard] | **PACK-GATED** by A and B's three Gift Box case approvals, Sale and lookup. **DAVID** approves each ruled-rate case, **MERCHANT SIDE** authorizes and **ENGINEER** reconciles each original order. |
| 3 · Gift Box, priority | **REHEARSED.** `cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/payments/sale auth+token only; server cents=9298; shipping cents=2299; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch`. [Priority fixture receipt][gift-priority] | **PACK-GATED** by A and B, same as standard. |
| 3 · Gift Box, overnight | **REHEARSED.** `cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/payments/sale auth+token only; server cents=11499; shipping cents=4500; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch`. [Overnight fixture receipt][gift-overnight] | **PACK-GATED** by A and B, same as standard. |
| 3 · Kids shirt | **REHEARSED.** `cart=1; review=visible; sandbox quote hold; default caller POST=422 sandbox_shipping_unset; token widget=absent; adapter=0; records=0; receipt=absent`. Separate synthetic run `POST=201; adapter=synthetic sale token; record=synthetic_confirmed; merchandise cents=1999; shipping=unset; quote incomplete; synthetic receipt=visible; charge=0; fulfillment=disabled; account adapter=0`. | **PACK-GATED** by A and B's shirt approval, Sale and lookup. Separate shirt quote **DIAGNOSED-AND-OWNED** by **DAVID** for `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS`. The approved complete quote, combined with Sale and lookup authorization from **MERCHANT SIDE**, lets **ENGINEER** execute the case. |
| 3 · Adult shirt | **REHEARSED.** Same `422 sandbox_shipping_unset` hold with zero adapter, records and receipt. Separate synthetic run `POST=201; adapter=synthetic sale token; record=synthetic_confirmed; merchandise cents=2500; shipping=unset; quote incomplete; synthetic receipt=visible; charge=0; fulfillment=disabled; account adapter=0`. | **PACK-GATED** by A/B and the separate DAVID-owned quote as for kids shirt. |
| 4 · Club first charges | **REHEARSED.** Child, family and ministry each gave `cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/subscriptions auth+token only`, server cents `999`, `1999`, `4900`, respectively. Each recorded `sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch` with distinct first charge and subscription references persisted. [Family fixture receipt][family] | **PACK-GATED** by A, B's tier-by-tier approvals and C's first-Sale response contract. **MERCHANT SIDE** confirms first Sale and distinct references, **DAVID** approves tiers and **ENGINEER** correlates the original order. |
| 5 · Linked renewals | **REHEARSED.** For each tier, `loopback HTTP renewal pre-due=none, due=approved; linked order/subscription/first transaction; distinct renewal transaction; replay same renewal; Club access disabled`. Monthly cents `999`, `1999`, `4900`, respectively. Due `2026-12-30` on the fixture clock. | **PACK-GATED** by the genuine first charges and C's independent provider renewal operation or observation, authorized actor, lookup and mappings for the distinct renewal transaction, original subscription link, amount, status and time. **MERCHANT SIDE** supplies the method, **DAVID** approves access and **ENGINEER** reconciles provider evidence. |
| 6a · Server-owned pricing | **REHEARSED.** `total=400 "Send a preview request ID and a nonempty cart."; line=400 "Choose a valid item and quantity for each cart line."; adapter added=0; records added=0`. | **PACK-GATED** by eligible preflight and B's cardless case approvals. **DAVID** approves. **ENGINEER** verifies two safe rejections and no ledger or dispatch events. |
| 6b · Decline and ambiguous failure | **REHEARSED.** `402 test_payment_declined`: “The test payment was declined. No test order was confirmed.” `409 test_payment_unknown`: “The test result needs review. Keep this checkout ID and check again.” Both had zero paid orders, subscriptions, access or receipts and one dispatch each across same-ID replay. Pending reload held the ID/cart and disabled conflicting controls. Unavailable browser storage gave `checkout POST=0; adapter calls=0`. Equal first-charge and subscription references produced the expected `409 test_payment_unknown`. | **PACK-GATED** by A plus B's distinct approved decline and failure methods and authorized lookup. **MERCHANT SIDE** supplies the methods/lookup, **DAVID** approves both and **ENGINEER** retains uncertain originals and reconciles provider status. |
| 6c · Duplicate submission | **REHEARSED.** `8 identical submissions -> 1 HTTP 201 and 7 HTTP 409 test_payment_pending; replay HTTP 200 same order/subscription; one adapter dispatch, one durable order, one subscription`. Matches R20 and the Round 16 local fixture; the carried provider script calls for two overlapping submissions. [Round 16 record][r16] | **PACK-GATED** by A and B's duplicate/replay approval and lookup. **DAVID** approves. **MERCHANT SIDE** supplies authorized lookup. **ENGINEER** verifies one provider test transaction, order and subscription. |
| 7 · Post-credential verification | **CODE-VERIFIED and REHEARSED.** Verified build revision, filtered runtime preflight and ledger/fixture correlation. `recordCount=15; localDispatches=13; linkedRenewals=3; duplicateStatuses=201/409/409/409/409/409/409/409; replay=200; actualNmiCalls=0`. | **PACK-GATED** by applicable A/B/C entries. **ENGINEER** checks field presence and authority, performs provider lookup, matches storefront, Function, ledger, first charge, subscription and renewal, then terminates the isolated process. |

## Engineer remainder and close

Engineer-side prerequisites requiring no pack input stand at **zero for the isolated, scoped test-mode run**. The ordinary local gate, runtime caller, checkout hold with the account fields absent, ruled Gift Box rates, failure and recovery controls, order and distinct subscription references, and filtered preflight harness were re-executed. Any merchant determination that the existing hosted-field test namespace cannot redeem against the authorized sandbox would open an **ENGINEER** integration item before any provider submission. The two shirt cases independently require their approved quotes. Store draft landing remains with R21-2.

Production remains **DIAGNOSED-AND-OWNED** by **ENGINEER** for the guarded production caller and checkout entry, durable paid-state recovery and reconciliation, approved production configuration destination, paid fulfillment, and Club entitlement and renewal-event integration. **MERCHANT SIDE** owns the production account and VAR. **DAVID** owns secure production configuration and the separate live-switch word, last. Those are live-only prerequisites.

**The activation path stands AWAITING INPUTS.** **MERCHANT SIDE** owes the authorized sandbox account, hosted-field compatibility, scenario mechanisms and authorized lookup, first-Sale response contract and independent renewal method and lookup. **DAVID** owes secure entry, exact case approvals, the approved linked method and any authorized operator access. No test-mode step is verified. All gated steps and owners are in the one-pass table. The site cannot take a payment.

[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/r21-1/docs/launch/2026-11-30-round21-foundation.md
[r20]: ./2026-11-30-round20-nmi-activation.md
[r20-pack]: ./2026-11-30-round20-activation-input-pack.md
[r20-loopback]: ../audits/round20-r20-3/successor-loopback.log
[r21-2]: https://github.com/eaglevisiondigital/dustincourageous/tree/r21-2
[r16]: https://github.com/eaglevisiondigital/dustincourageous/blob/75b0dec049b709110b9ef3a6bc900a7aeea9dae8/docs/audits/round16-r16-2/rehearsal.txt
[pack]: ./2026-11-30-round21-activation-input-pack.md
[landing]: ../audits/round21-r21-3/landing.log
[pack-check]: ../audits/round21-r21-3/pack.log
[comparison]: ../audits/round21-r21-3/comparison.log
[build]: ../audits/round21-r21-3/build.log
[unit]: ../audits/round21-r21-3/unit.log
[loopback]: ../audits/round21-r21-3/loopback.log
[offline]: ../audits/round21-r21-3/offline-preflight.log
[configured]: ../audits/round21-r21-3/configured-preflight-rehearsal.log
[listener]: ../audits/round20-r20-3/loopback-listen.cjs
[patch]: ../audits/round19-r19-3/rehearsal-gift-box.patch
[ledger]: ../audits/round21-r21-3/screenshots/fixture-records.json
[paperback]: ../audits/round21-r21-3/screenshots/book1-pb-fixture-receipt.png
[family]: ../audits/round21-r21-3/screenshots/club-family-fixture-receipt.png
[gift-standard]: ../audits/round21-r21-3/screenshots/gift-box-standard-fixture-receipt.png
[gift-priority]: ../audits/round21-r21-3/screenshots/gift-box-priority-fixture-receipt.png
[gift-overnight]: ../audits/round21-r21-3/screenshots/gift-box-overnight-fixture-receipt.png
```

## R21-3 carried input pack in full

[docs/launch/2026-11-30-round21-activation-input-pack.md](https://github.com/eaglevisiondigital/dustincourageous/blob/2ee7bf0b20637bc3eedb00de6b92d8d0680bdac3/docs/launch/2026-11-30-round21-activation-input-pack.md)

```markdown
# David package · Activation Input Pack

Repository `eaglevisiondigital/dustincourageous`. Remote `https://github.com/eaglevisiondigital/dustincourageous.git`. Handoff R19-3, November 30, 2026 Central. Carried from R18-3, R17-3, and R16-1.

**NOT READY FOR PRODUCTION. The site cannot take a payment.** This pack covers the isolated, authorized NMI test sequence. Once the merchant-side inputs are ready, David completes secure field entry, one QA approval matrix and any operator access in one short session. Account values go directly into the masked local prompt or approved local secret store for the isolated Netlify Dev Functions process. The evidence carries only field names, destinations and presence or approval status. [Round 16 foundation][foundation] · [Round 15 pack, verbatim][prior-pack]

## Landing and the David session

| Sitting | Landing | Exact outstanding input and destination |
| --- | --- | --- |
| A · Authorized sandbox | **NOT LANDED** | MERCHANT SIDE confirmation of sandbox Sale and recurring authority and same-account hosted tokenization compatibility in the approved merchant channel. `DC_NMI_SANDBOX_MERCHANT_ID`, `DC_NMI_SANDBOX_PRIVATE_API_KEY`, `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` all absent from the isolated runner. DAVID makes one masked entry for each after merchant supply. |
| B · Scenario approval | **NOT LANDED** | MERCHANT SIDE approved sandbox approval, decline and ambiguity methods and authorized transaction lookup with actor and mappings. DAVID's approved matrix is outstanding in the internal QA plan for the named eight SKUs, including three shipping selections for the Gift Box, linked renewal per tier and three safety categories. |
| C · Linked renewal | **NOT LANDED** | MERCHANT SIDE first Sale and response contract and independent renewal operation/observation, actor, authorized lookup and field mapping. DAVID arranges any access required by that approved method. ENGINEER's original order/subscription linkage is generated in the first executed test charge. |

Round 19’s presence-only check found all three account fields absent from the operator environment. The supplied intake and the committed evidence carried no scenario approvals, authorized linked-renewal method, or merchant setup receipt. This run closed **FORM AWAITING**. A, B and C remain **NOT LANDED**. Merchant-side confirmation and secure supply are prerequisites for each affected case. [Configuration read-back and source boundary][r19-landing]

## A. Authorized sandbox account

Confirm through the approved Eagle Vision Payments merchant channel that the account authorizes one-time Sales and recurring transactions and that its hosted component uses that account’s test namespace and can issue tokens redeemable in the account’s REST sandbox. Once merchant supply and compatibility are established, open the approved masked local prompt or secret store for the isolated Netlify Dev Functions process. Enter `DC_NMI_SANDBOX_MERCHANT_ID`, `DC_NMI_SANDBOX_PRIVATE_API_KEY` and `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` there once. The operator keeps account values in that process and records only presence by field.
| Exact field or operational input | Value kind and source | Owner and secure route | Exact destination | Proof unblocked and engineer's next action | Landing |
| --- | --- | --- | --- | --- | --- |
| Authorized sandbox Sale and recurring capability | Authorization for one-time Sale and recurring operations from MERCHANT SIDE for a single Eagle Vision Payments NMI sandbox account. | MERCHANT SIDE confirms the approved capabilities and status using the merchant channel and account console. | Authorized NMI sandbox account's Sale and recurring features. | Adapter invocation, sandbox endpoint and first charge. ENGINEER checks all three account fields came from the same authorized test account and verifies both provider request paths after the preflight. | **NOT LANDED** |
| `DC_NMI_SANDBOX_MERCHANT_ID` | Sandbox merchant identifier supplied by MERCHANT SIDE for that authorized account. | DAVID enters it himself in the masked prompt or approved local secret store. | Isolated local Netlify Dev Functions environment, read by `previewPaymentGate` through `Netlify.env.get`. | Activation gate. ENGINEER checks field presence by name and verifies `payment.mode=sandbox` on the local GET. Merchant confirmation establishes that the three fields match. | **NOT LANDED** |
| `DC_NMI_SANDBOX_PRIVATE_API_KEY` | Private REST test API security key supplied by MERCHANT SIDE for the same account. | DAVID enters it himself through the same masked local route. | Same isolated local Functions environment. The server-side adapter uses it for the authorization header at `https://sandbox.nmi.com/api/v5`. | Account adapter, test response, order and confirmation. ENGINEER verifies the server-only test request and matches the provider reference with the local ledger. | **NOT LANDED** |
| `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | Matched public NMI Payment Component test key supplied by MERCHANT SIDE from that account's Merchant Keys. | DAVID enters it himself through the same masked local route. | Same local Functions environment; GET `/api/store-preview` exposes the public field as `payment.tokenizationKey` for the isolated browser component. | Token issuance and forwarding. Following the compatibility confirmation below, ENGINEER verifies hosted issuance and same-account sandbox REST redemption via the normal checkout POST. | **NOT LANDED** |
| Hosted-field test namespace and sandbox redemption compatibility | Capability decision for the matched public test key with pinned `@nmipayments/nmi-pay@1.1.1`. The package uses `secure.nmi.com/token/inline.php`, `/token/api/create` and `/token/api/lookup`; the app's REST origin is `sandbox.nmi.com/api/v5`. MERCHANT SIDE confirms the hosted paths use the authorized test namespace and yield a test token the same account's sandbox REST API accepts. | MERCHANT SIDE confirms by capability and method name in the approved merchant channel. DAVID enters the existing public field once as above. | Authorized test account, pinned hosted payment component and fixed sandbox REST service. This capability uses no extra environment field. | Tokenized payment. ENGINEER checks confirmed origin and test namespace before card entry and verifies sandbox token redemption during the first book case. If the provider cannot confirm compatibility, ENGINEER holds all provider submissions and owns any authorized sandbox-specific widget integration. | **NOT LANDED** |

## B. Scenario approval

In the internal QA plan, approve or amend this complete named case set in the same session: Book One paperback with standard shipping, hardcover with priority shipping, Gift Box Sales selecting standard, priority, and overnight at the ruled rates, kids and adult shirt Sales with their separately approved test quote, the first charge for each of the three Club tiers, a distinct linked renewal for each original subscription, two cardless client-price rejection cases, the approved distinct decline and uncertain-failure cases, and the one-checkout concurrent duplicate and replay case. Mark each row approved or held and cite the permitted lookup actor and mechanism where they apply. MERCHANT SIDE supplies the approved provider mechanisms in its secure channel. The browser's provider component handles approved test-card data. It sends a single-use `paymentToken` on the app's local POST. Scenario approvals are operational inputs recorded in the plan. [Successor source][candidate]

| Exact field or scenario | Value kind and source | Owner and secure route | Exact destination | Proof unblocked and engineer's next action | Landing |
| --- | --- | --- | --- | --- | --- |
| Sandbox approval, decline and ambiguous/failure scenario methods | Permitted account-specific methods for the three provider outcomes at the server-priced totals, from MERCHANT SIDE. | MERCHANT SIDE confirms the methods in the approved merchant channel. The authorized operator uses approved test data directly in NMI-hosted fields and uses sandbox account controls for provider triggers. | Authorized sandbox account and Store hosted component; local checkout receives the component's `paymentToken`. | Approval, decline and failed-result safety. ENGINEER verifies each case reaches the provider and identifies the stopping point if a case fails in widget validation. | **NOT LANDED** |
| Authorized provider test transaction reconciliation lookup | MERCHANT SIDE identifies the approved test lookup or report, authorized actor and returned reference, order correlation, outcome, amount and timestamp fields for Sales and safety outcomes. The checkout sends the original order's `order_details.order_id`. | MERCHANT SIDE confirms the permitted lookup and mappings in the merchant channel. The authorized actor retrieves the observed evidence through the account route. | Authorized NMI sandbox transaction lookup or report, then the isolated verification record with masked references. This uses no extra application environment field. | Order, confirmation and decline/ambiguity/duplicate verification. ENGINEER checks the lookup is available before cases and uses it to reconcile each result and the single-dispatch duplicate evidence. | **NOT LANDED** |
| `BOOK1-PB`, `BOOK1-HC` | DAVID's approval of paperback with standard shipping and hardcover with priority shipping at current server totals. MERCHANT SIDE supplies the approved provider mechanism above. | DAVID records the two case names and approvals in the internal QA plan. | Existing local Store book carts and hosted checkout. | Cart through confirmation. ENGINEER starts with the two book cases for independent one-time Sale results. | **NOT LANDED** |
| `GIFT-BOX` | DAVID's approval of the sandbox Sale cases at the ruled item price and the three ruled shipping rates. | DAVID records the case approvals in the internal QA plan during the same sitting. | Existing local Store Gift Box cart and hosted checkout. | Real test results and receipts. ENGINEER verifies all three configured rates and compares each against its executed charge. | **NOT LANDED** |
| `SHIRT-KIDS`, `SHIRT-ADULT` | DAVID's approvals of two sandbox Sale cases at the ruled prices with their separately approved test quote. | DAVID records both case approvals in the internal QA plan. | Existing local Store shirt carts and hosted checkout. | Real test results and receipts. ENGINEER verifies the separate shirt quote and runs both. | **NOT LANDED** |
| `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges | DAVID's approvals of the three distinct initial-charge and monthly registration cases. MERCHANT SIDE confirms the supported first-sale contract in Sitting C. | DAVID records approvals by tier in the internal QA plan. | Existing local Store tier carts and hosted checkout. | Club first charge. ENGINEER captures the first transaction and subscription reference for each tier, with its expected amount and billing interval. | **NOT LANDED** |
| Linked Club renewal per tier | DAVID's approval to exercise the supported test-only renewal method identified in Sitting C for each of the three original Club subscriptions. | DAVID records approval by case name. The authorized operator uses the merchant-approved account route. | Internal QA plan and authorized NMI sandbox renewal operation and lookup. | Linked renewal. ENGINEER matches each independently returned test renewal against the original order and subscription. | **NOT LANDED** |
| Tampered client price | DAVID's approval of the existing server-priced validation case. | DAVID records approval in the QA plan. The engineer's isolated request uses only case data. | Normal local Store POST with a deliberately invalid client price field. | Pricing safety. ENGINEER asserts HTTP 400 before token or provider work and verifies no recorded attempt or dispatch. | **NOT LANDED** |
| Decline and ambiguous/failure | DAVID's two approvals for the separate definite decline and uncertain failure mechanisms supplied in this sitting. | DAVID records approvals by scenario name. The authorized operator uses only the supported provider method and hosted input route. | Existing Store checkout messages and isolated attempt ledger, reconciled to the authorized provider lookup. | Failure safety. ENGINEER checks no approved order, subscription or access and preserves the same checkout for an uncertain result. | **NOT LANDED** |
| Duplicate submission | DAVID's approval for a same-checkout concurrent submission and replay in the approved sandbox, using the original `requestId`, cart and shipping selection. | DAVID records the named case approval. ENGINEER uses the approved hosted payment route and keeps any transient token in process memory. | Existing local Store POST and its conditional sandbox ledger key. | Idempotency. ENGINEER verifies one provider test transaction, one order and one subscription where applicable across the duplicate and replay. | **NOT LANDED** |

## C. Test-only linked renewal

Have the merchant channel identify the authorized first Sale contract, a test-only operation or observation that produces an independent renewal for each original subscription, the lookup/report, the retrieval actor and the exact returned field mapping. In the same session, arrange that actor’s secure access if required and approve the method in the QA plan. The first charge must return both the first transaction and subscription references and save the original order; the renewal lookup must show its own transaction linked to that same subscription, its amount, outcome and time. The engineer reconciles all three references per tier.
| Exact field or operational input | Value kind and source | Owner and secure route | Exact destination | Proof unblocked and engineer's next action | Landing |
| --- | --- | --- | --- | --- | --- |
| Card-hosted-fields first Sale and response contract | MERCHANT SIDE confirms that account and card token support the actual subscription request's immediate first Sale with distinct transaction and subscription references. The code supplies `type`, `amount`, `plan_amount`, `plan_payments`, `month_frequency`, `day_of_month`, `start_date`, `payment_details.payment_token` and `order_details.order_id`. | MERCHANT SIDE confirms capabilities and response field names in the approved merchant channel. | Authorized NMI sandbox `/subscriptions` endpoint and account's card-hosted-field workflow. | Recurring first charge. ENGINEER confirms a genuine first test Sale using `transaction_id` and the separate subscription `id` and verifies both in provider lookup. | **NOT LANDED** |
| Authorized linked-renewal operation or observation plus lookup | MERCHANT SIDE supplies a permitted test-only method that produces or exposes an independent renewal for the original subscription, plus its authorized actor and authenticated retrieval path. | MERCHANT SIDE names operation, actor and lookup/report in the approved merchant channel. | Authorized NMI sandbox account and subscription/transaction lookup or authenticated report. The application has no renewal-method environment field. | Linked renewal. ENGINEER executes or observes the approved operation and reconciles its result. If it supplies schedule creation only, quote that exact stop and leave linked-renewal proof open. | **NOT LANDED** |
| Provider renewal record's distinct reference, subscription link, amount, status and time | Exact field names in the provider lookup or report for the approved method. MERCHANT SIDE supplies the schema once the method is identified. | MERCHANT SIDE names the mappings in the merchant channel. The authorized operator retrieves evidence in the approved test account. | Provider subscription/transaction lookup or report and sanitized test case evidence. | Linked renewal. ENGINEER verifies a distinct renewal reference, same subscription, original order correlation, expected amount, test outcome and time. | **NOT LANDED** |
| Secure operator access if needed | Access authorization for the actor named by the approved renewal method, obtained through the approved account route. | DAVID arranges access through that route if the method requires it. | Authorized NMI test account or lookup interface specified by the method. | Test renewal and evidence retrieval. ENGINEER verifies the authorized actor can run or observe the method before beginning the sequence. | **NOT LANDED** |
| Original order and subscription linkage | Checkout and provider fields generated in the first charge: `order.id`, `order.payment.reference`, `order.subscription.id`, `order.subscription.monthlyCents`, `order.subscription.nextBillingDate`, provider `transaction_id` and `id`, and request `order_details.order_id`. | ENGINEER records sanitized correlations from the authorized test; the authorized operator retrieves provider records through the approved account route. | Isolated local order ledger and permitted provider lookup, with references redacted in the evidence. | Linked renewal. ENGINEER maps each original order and first transaction to its subscription and the independent renewal, with Club access held. | **PENDING FIRST AUTHORIZED CHARGE** |

All 20 Round 15 rows carry forward, including hosted component compatibility and authorized provider lookup. R16-1 identified no additional payment-pack fields or retired entries. The same public field is entered once. R19 preserves all 20 payment entries and their grouping. The Gift Box scenario stays in Sitting B. David’s November 30 ruling supersedes the historical Gift Box quote language wherever it appeared and retires the old scalar shipping field outside the payment pack. No new payment inputs emerged. [Verbatim Round 18 source][r18-pack] ENGINEER sets `DC_NMI_SANDBOX_ENABLED` only in the isolated Functions process. Netlify Dev supplies `NETLIFY_DEV` for context and the isolated ledger. The code fixes the sandbox REST origin. Provider lookup, linked renewal and production VAR use the authorized operational routes named in this pack.

## One-pass execution

Use the immutable [Round 19 isolated activation successor][candidate], descended from the established draft PR #3 head `e880e9da5fc385eea378bc6c108d10d1fad89d20` and the Round 16 review hold and atomic local ledger. The draft PR #3 still serves the gated synthetic Store preview. This runbook carries the order and dependencies of the original [Round 15 script][prior-pack]. Round 19 refreshes the isolated candidate in step 1 and applies the ruled Gift Box shipping in step 3. [R16-2 duplicate rehearsal][duplicate-proof] · [Round 19 execution][execution]

Keep browser HARs, request bodies, account values and token material out of the durable record. Use case names, status lines, amounts, affirmative linkage checks and masked references in the proof.

| Order | Action on landing | Required evidence and next step |
| --- | --- | --- |
| 0. Secure entry in one David session | MERCHANT SIDE supplies A's capability and token-namespace confirmations, B's provider methods and lookup, and C's first-charge and linked-renewal method. DAVID enters the three A fields in one secure session, approves the available B cases in one QA plan, and arranges C access if required. ENGINEER checks landed status per required entry, account match, lookup schema and authorized actor before each applicable case. | Record only presence/approval and destination by field, plus who can retrieve provider-side test results. With account and scope authorized, run preflight. In a partial landing, run only independently authorized cases and name each held case, field and owner. If C’s first-charge contract is unresolved, hold the Club first charges. If only the renewal method is unresolved, preserve completed first-charge evidence and hold the linked renewals. If token namespace or account authority is unresolved, hold provider submissions before entering test card data. |
| 1. Isolated normal runtime preflight | On the pinned sandbox candidate in a fresh local checkout, first verify `git rev-parse HEAD` reports `91f436295b71418cff4cf538303a59e437826777`. The Round 19 candidate carries the isolated normal caller onto the GitHub-established Store successor, requires distinct first and subscription references, and includes the protected read-only preflight. Then run locked `npm ci --ignore-scripts --no-audit --no-fund` with a writable cache and `node scripts/build-store-preview.cjs`. Start Netlify Dev offline on the isolated Linux machine using the previously exercised CLI 27.20.1 recipe `netlify dev --offline --internal-disable-edge-functions --port 48893`; use `http://127.0.0.1:48893/store-preview/`. Confirm the isolated machine or container restricts inbound access to the engineering operator. The tested CLI listens on a wildcard interface, so loopback URL use alone does not isolate the listener. Keep public tunnels and forwarded listeners disabled. In that process use the injected `NETLIFY_DEV` and set the engineer-only `DC_NMI_SANDBOX_ENABLED=true` switch. Verify `GET /api/store-preview` against that same loopback origin with `node scripts/store-sandbox-preflight.mjs <full tested SHA> sandbox`. | Quote `Loaded function store-preview`, HTTP 200, `payment.mode=sandbox`, `payment.live=false`, only designated public tokenization field present, correct runtime SHA, and isolated sandbox ledger selection `.netlify/store-sandbox-orders` on the local filesystem. Do not print the GET body. Use a fresh browser context and confirm it mounts authorized test hosted fields in a complete review after the A compatibility approval. A synthetic mode, unexpected origin, absent field, or non-isolated context stops provider submissions. If passed, run books. |
| 2. Book One one-time Sales | Use two one-item normal browser checkouts: `BOOK1-PB` with standard shipping and `BOOK1-HC` with priority, each with a fresh checkout ID. Enter the approved sandbox test scenario only through the hosted fields. The normal POST must invoke the default Store Function, account gateway and `/payments/sale`. | For each, quote HTTP 201, `sandbox_confirmed`, exact test amount 2298 or 3498 cents and respective shipping 799 or 1499 cents, browser receipt, zero actual charge and disabled fulfillment. Match `order.id`, `order.payment.reference` and the provider's sandbox Sale `id`, amount, outcome and time. If the first token redemption cannot be confirmed, stop succeeding provider cases and record the exact owner/dependency. Then run independently quoted merchandise. |
| 3. Gift Box and shirts | Verify the three server-owned Gift Box rates and the separate DAVID-approved shirt quote in the isolated runtime. Use one-unit carts for `GIFT-BOX`, `SHIRT-KIDS` and `SHIRT-ADULT` on the same Store route and approved hosted Sale scenario. The three server merchandise amounts are 6999, 1999 and 2500 cents. Run Gift Box standard at 8499 cents with 1500 shipping, priority at 9298 cents with 2299 shipping, and overnight at 11499 cents with 4500 shipping. Each shirt adds the separate approved shirt quote. | For each eligible case, quote complete quote, server total, HTTP 201, `sandbox_confirmed`, receipt, zero actual charge and disabled fulfillment, and reconcile provider reference/amount/status as for books. For a missing shirt quote, record `422 sandbox_shipping_unset` or the matching browser quote hold, the exact missing field and DAVID as owner. Use the book rate only for books. Then run Club independently. |
| 4. Club first charges | For `CLUB-CHILD`, `CLUB-FAMILY` and `CLUB-MINISTRY`, submit three fresh one-tier checkouts through normal Store hosted fields and the same Function. Verify the authorized card up-front Sale uses `/subscriptions`. | Each passing case shows HTTP 201, `sandbox_confirmed`, first charge and monthly cents 999, 1999 or 4900, paired but distinct first transaction `transaction_id` and subscription `id`, expected next date, receipt, zero actual charge and no Club access/fulfillment. Match the first transaction to `order.payment.reference` and subscription to `order.subscription.id`. If the transaction and subscription references are equal or the response lacks either, retain the same checkout ID in the unknown outcome state and reconcile through the approved lookup. Record exact missing-contract or response stops by tier, then run linked renewal for established first charges. |
| 5. Linked renewal | Use Sitting C's exact method with its authorized actor on each established subscription. Retrieve the independent renewal from the approved lookup/report. Reconcile it using the exact provider field mapping with the initial transaction, subscription, original local order tag, amount, status and time. | Quote the distinct provider test renewal outcome, verified same subscription and original order, amount/time check and access held. If only schedule setup exists or a first charge is unproven, name that exact hold, owner and tier. A method that cannot produce independent evidence stays MERCHANT SIDE-owned. Then run safety. |
| 6a. Tampered price | On the already configured local route, send two fresh same-origin POST requests with a valid one-item cart structure, one with an extra client-supplied total-price field and one with a cart-line price field. Both use the normal route without card or token data. | Quote HTTP 400 and `Send a preview request ID and a nonempty cart.` for the total-price field. Quote HTTP 400 and `Choose a valid item and quantity for each cart line.` for the cart-line price field. Verify zero provider dispatches and zero new checkout records for both. Then run decline/failure. |
| 6b. Decline and ambiguous failure | Using two independent approved provider scenarios and fresh checkout IDs, submit the agreed one-tier Club card cases through the hosted fields. Check the browser result and authoritative sandbox lookup for the same attempts using the approved checkout-reference correlation and authorized actor. For uncertain failure retain the original checkout ID and use only the approved lookup or same-checkout replay. If a tab closes or a new browser session starts, identify the prior attempt in the isolated ledger and approved provider lookup before opening a fresh checkout; the retained review state applies to the original browser session. | Quote decline HTTP 402 `test_payment_declined` and uncertain outcome HTTP 409 `test_payment_unknown` if observed, corresponding buyer messages, no approved local order, no Club access or receipt, and the observed provider transaction/subscription count. If the provider outcome is itself uncertain, preserve the held state and the provider-side reconciliation remainder. Then run duplicate. |
| 6c. Duplicate submission | Use the same authorized one-tier sandbox checkout, request ID, cart and selection for two concurrent normal route submissions and an identical replay. Keep the token transient within the isolated harness. Do not generate a new ID for replay. | Quote the first HTTP 201, overlap HTTP 409 `test_payment_pending` or HTTP 200 for an already-saved result, then HTTP 200 replay with the same order and subscription. Verify exactly one provider dispatch, test transaction, order and subscription using case/ledger/provider amounts and references. Then reconcile. |
| 7. Post-credential verification | ENGINEER compares storefront, Function, isolated ledger and authenticated provider outcomes for every expected case. Remove the secret injection by terminating the isolated process when done. Publish a sanitized report with tested SHA, per-case expected/observed results, mode, source evidence and exact held owner/action. | Quote actual sandbox counts, each safety result, renewal linkage by tier, no production/fulfillment/access change and outstanding dependencies. Declare provider test-mode proof complete only when every required real case has the expected evidence. The live-only sequence below gives the separate release dependencies. |

## Merchandise decisions outside the payment pack

- **RULED 2026-11-30.** The Gift Box shipping and handling configuration on the isolated successor is $15 standard, $22.99 priority and $45 overnight. The historical scalar `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` is **RETIRED** on this successor because the server now carries all three ruled rates. DAVID’s remaining Gift Box action is the Sitting B checkout case approval. The Store's book shipping configuration is $7.99 standard per book and $14.99 priority for one book. [Shipping source][shipping]
- **DAVID** owns the independent shirt sandbox quote inputs `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` and the white T-shirt sample approval. The quotes remain **NOT LANDED**. The sample is a separate merchandise decision. [Round 13 David list][r13-close]

## Live-only sequence

1. **MERCHANT SIDE** sets up the Dustin Courageous LLC production merchant account and VAR under Eagle Vision Payments. **NOT LANDED.** The app exposes no VAR field. The authorized sandbox proof has its own account and inputs above.
2. **ENGINEER** supplies the guarded production caller and checkout entry, durable order and paid-state recovery, provider reconciliation, paid physical fulfillment, and Club entitlement and renewal-event integration. ENGINEER prepares the approved production Functions secret route.
3. **DAVID** enters matched `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY`, and `DC_NMI_PUBLIC_TOKENIZATION_KEY` himself through that approved production Functions mechanism after account and runtime readiness. **NOT LANDED.** ENGINEER verifies guarded configuration and operational safeguards.
4. **DAVID · LAST.** Give explicit `DC_NMI_LIVE` authorization after complete authorized test-mode proof, merchant setup and VAR, production credential entry and engineer verification. **HELD.** [Live helper][live]

[foundation]: ./2026-11-30-round16-foundation.md
[r13-close]: https://github.com/eaglevisiondigital/dustincourageous/blob/0f8636a6cbc53b43e8be18cf4276749e02d17f77/docs/audits/round13-r13-6/README.md#complete-david-list
[candidate]: https://github.com/eaglevisiondigital/dustincourageous/commit/91f436295b71418cff4cf538303a59e437826777
[shipping]: https://github.com/eaglevisiondigital/dustincourageous/blob/91f436295b71418cff4cf538303a59e437826777/scripts/store-functions/store-preview/shipping.mjs
[live]: https://github.com/eaglevisiondigital/dustincourageous/blob/613a87a37257c7f93a4a1226c77df5aa5241c0f5/scripts/store-functions/store-preview/nmi.mjs#L125-L150

[execution]: ./2026-11-30-round19-nmi-activation.md
[r19-landing]: ../audits/round19-r19-3/landing.log
[r18-pack]: ./2026-11-30-round18-activation-input-pack.md
[prior-pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/cc1c64125e08b711938d12836374d484c32f1eb9/docs/launch/2026-11-30-round15-activation-input-pack.md
[duplicate-proof]: https://github.com/eaglevisiondigital/dustincourageous/blob/75b0dec049b709110b9ef3a6bc900a7aeea9dae8/docs/audits/round16-r16-2/rehearsal.txt
```

## R21-4 Club record in full

[docs/audits/round21-r21-4/README.md](https://github.com/eaglevisiondigital/dustincourageous/blob/d9d8fa2b443e0c1a68c252de0178768e8c1f779e/docs/audits/round21-r21-4/README.md)

````markdown
# R21-4 Club walkthrough and merge hold

**STEP ONE, THE ENGINEER WALKTHROUGH PASS — ENGINEER, DAVID-TEST-READY.** The Club candidate on the PR #2 line stands walked end to end by the engineer (the Club test package executed in full on the final candidate head, every step PASS with its evidence, the Club authenticated placements passing, the Club restore standing, Family Settings showing the three ruled paid tiers at their ruled prices, the full checks passing on the final head, the Netlify preserve-production configuration verified), so the candidate stands DAVID-TEST-READY with nothing engineer-side standing in front of David's own pass. The engineer's evidence is for the exact-checkout synthetic fixture.

**STEP TWO, DAVID'S SIGNED-IN ACCEPTANCE — DAVID, OPEN.** David signs in himself, runs his own test pass on the PR #2 candidate as the package directs, and accepts it. The merge requires David's separate explicit merge approval word after his acceptance is complete. Both steps and that separate word are required to release the merge hold. David owns the test and acceptance, then the separate approval.

## Step One basis from Round 20

The R21-1 foundation establishes R20-4's committed close at `docs/launch/2026-11-30-round21-foundation.md`. The separately issued Round 20 task-final wording is **NOT ESTABLISHED**. The owning GitHub record exists at `docs/audits/round20-r20-4/README.md` on commit `563e5d5a193549fd6c90710d8eb9998ebc9fe1ba`. `git show` on that commit and path returned the closing line:

> **STEP ONE, THE ENGINEER WALKTHROUGH PASS — ENGINEER, DAVID-TEST-READY** on `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2`.

It also returned “The walkthrough and authenticated placements evidence is the documented exact-checkout fixture. R20-4 re-verified the package, local entry transport, GitHub checks and production guards.” The per-item evidence below quotes the R20-4 committed close, which identifies the R19-4, R18-4 and R16-3 source records it carried. [R21-1 foundation][foundation] [R20-4 close][r20-4] [R19-4 close][r19-4] [R16-3 fixture][r16-3]

| Package item | Quoted closing evidence |
| --- | --- |
| Exact checkout entry | “PASS exact local fallback HTTP 200; Club root element present in the entry document.” |
| Adult fixture sign-in and Kid View | “PASS synthetic adult sign-in; Walker Family loaded”, “PASS Sally View Adventure, then Lock Kid View” and “PASS locked Kid View and synthetic PIN unlock restored Family Hub.” |
| 1. Adventure Home | “Sally, QA Comet and QA Nova each displayed personalized headings on the shared template and reached each document scroll limit.” |
| 2. Bible Basecamp | “For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind.” “Memory, Devotionals, Who I Am and Prayer reached their limits.” |
| 3. My Books | “PASS seven Book Adventure steps.” “A separate synthetic two-page digital reader opened, decoded, advanced, saved each position, displayed its page text and closed at all four widths.” |
| 4. Activities Center | “Scripture Scramble, Puzzle, Courage Missions, Coloring and the digital coloring studio opened.” |
| 5. Scripture Scramble | “PASS Scripture Scramble tile, hint and verse; theme linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57)).” |
| 6. Picture Puzzle | “PASS Picture Puzzle 40 pieces; selected 2 pieces to swap; theme linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57)).” |
| 7. Trophy Room | “Selected-child Trophy Room reached each measured document limit.” |
| 8. Family Hub | “Overview, child detail, Family, Groups, Events, Store, Settings, checkout return and the exact locked policy checked in each authenticated placement.” |
| Authenticated placements | “Local signed-in fixture confirmed exact returns copy in populated cart, canceled checkout return and Orders & fulfillment. `Checkout coming soon` was disabled.” |
| Family Settings and public signup | “Child $9.99 / month”, “Family $19.99 / month”, “Ministry or homeschool $49.00 / month” and “Paid enrollment is not open yet. Offered by Dustin Courageous LLC, DBA Dustin Courageous.” [Phone tier fixture][tier-screen] |
| Full checks | “ℹ tests 348”, “ℹ pass 348”, “ℹ fail 0”, “ℹ skipped 0”, “✓ built in 1.00s” and “Edge Function syntax exit 0”. The earlier R19-5 transcript was the source named by R20-4. The independently executed R20-5 exact-PR transcript also returned “ℹ tests 348”, “ℹ pass 348”, “ℹ fail 0” and “ℹ skipped 0”, establishing the Round 20 interim count. [R20-5 unit transcript][r20-5-unit] |
| Restore | “PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification” and “PASS: 94 Auth/PostgREST checks; synthetic data remains only in disposable container for teardown”. `RESTORE=0`, `AUTH_POSTGREST=0`, `VERIFY=0`, `STOP=0`. This is the exact-head restore carried into R20-4. The successful hosted recovery job was read again this round. |
| Preserve-production check | “PASS both Club production discovery paths preserve the marketing deploy; preview/branch retain Club SPA; main publishes marketing root.” Both production config paths returned `"guardExit":[0,1]`. [R20-4 output][r20-4-netlify] |

R20-5's exact-head fixture also recorded `42 measured; zero document overflow, uncaught browser errors or console errors` on each of 320px, 390px, 430px and desktop. Its 390px entitled reader returned `PASS two-page synthetic reader opened and saved both pages`. R20-4 gives no additional engineer walkthrough remainder. No new engineer walkthrough remainder surfaced in this handoff. [R20-5 close][r20-5] [Phone Club fixture][phone-screen] [Desktop Club fixture][desktop-screen]

## Branch A, NOT YET RUN

R21-1 and R21-4 agree that the accessible record establishes Branch A. The intake quotes the after-close event as “at 16:24 CST on 2026-11-30, David was given the exact Club signed-in acceptance steps for the PR #2 candidate.” The committed R20-4 close says “**STEP TWO, DAVID'S SIGNED-IN ACCEPTANCE — DAVID, OPEN.**” GitHub connector `fetch_pr_comments` on PR #2 returned `{"comments":[]}` and `list_pull_request_reviews` returned `{"reviews":[]}`. The Step Two statuses are based on those records and the R21-1 arrival finding. Any private activity outside the accessible record remains unestablished. [R21-1 foundation][foundation] [R20-4 close][r20-4] [PR #2][club-pr]

- **Signed-in test and acceptance — OPEN, DAVID.** Use the exact candidate and its test package, then record the signed-in walkthrough results and acceptance.
- **Separate merge approval — OPEN, DAVID.** Give the explicit merge word separately after acceptance stands complete.

## GitHub heads and checks

`git ls-remote origin refs/heads/build/adventure-club-app refs/pull/2/head refs/pull/3/head refs/heads/r20-4 refs/heads/main` exited 0:

```text
29301138b40644a9f38973048834c656b497b1a9	refs/heads/build/adventure-club-app
57b37be469569b909095172de0cd5bc392a755b8	refs/heads/main
563e5d5a193549fd6c90710d8eb9998ebc9fe1ba	refs/heads/r20-4
ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2	refs/pull/2/head
e880e9da5fc385eea378bc6c108d10d1fad89d20	refs/pull/3/head
```

`gh pr view 2 --repo eaglevisiondigital/dustincourageous --json number,state,isDraft,headRefName,headRefOid,baseRefName,mergedAt,statusCheckRollup,url` exited 1 with `Post "https://api.github.com/graphql": Forbidden`. The GitHub connector supplied the metadata and checks through `get_pr_info`, `get_commit_combined_status`, `fetch_commit_workflow_runs` and `fetch_workflow_run_jobs`. The connector result closed the CLI transport issue for this read-back.

```json
{"number":2,"state":"open","draft":true,"merged":false,"head":"handoff/02-club-merge-readiness","head_sha":"ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2","base":"build/adventure-club-app","base_sha":"29301138b40644a9f38973048834c656b497b1a9","merged_at":null}
{"number":3,"state":"open","draft":true,"merged":false,"head":"work/dustin-store-preview","head_sha":"e880e9da5fc385eea378bc6c108d10d1fad89d20","base":"main","base_sha":"57b37be469569b909095172de0cd5bc392a755b8","merged_at":null}
```

| Exact ref | Commit status output | Actions workflow and job output |
| --- | --- | --- |
| PR #2 | `{"statuses":[]}`. A Netlify commit status for this candidate is absent from the response. | `{"id":46481667495,"name":"Adventure Club CI","status":"completed","conclusion":"success"}`, `{"id":142070347869,"name":"build","status":"completed","conclusion":"success"}` and `{"id":142070347139,"name":"recovery","status":"completed","conclusion":"success"}`. Recovery returned `"conclusion":"success"` for Restore and verify database security, Verify Auth and PostgREST client compatibility, Verify schema unchanged after HTTP fixtures, and Stop isolated Supabase platform. [Club Actions][club-ci] |
| PR #3 | `{"context":"netlify/dustincourageous/deploy-preview","state":"success","target_url":"https://deploy-preview-3--dustincourageous.netlify.app/store-preview/"}` | `{"id":46482324659,"name":"Store Preview Evidence","status":"completed","conclusion":"success"}` and `{"id":142072656264,"name":"synthetic-checkout","status":"completed","conclusion":"success"}`. [Store Actions][store-ci] |
| `build/adventure-club-app` | `{"context":"netlify/dustincourageous/deploy-preview","state":"success","target_url":"https://app.netlify.com/projects/dustincourageous/deploys/6b09935c670f4d798c5c6c83"}` | `{"workflow_runs":[]}`. [Club base status][club-base-status] |

Both PRs remain OPEN, DRAFT and unmerged. Their heads and the Club base match the opening and the Round 19 close. The R20-4 branch was omitted from the intake sweep and is present on GitHub. [PR #2][club-pr] [PR #3][store-pr] [R21-1 foundation][foundation]

## Current David-test package

`git show origin/pr/2:docs/audits/round6-r6-2/DAVID_TEST.md` read the complete “David’s Adventure Club test”. It begins “Use the Walker Family QA household and Sally’s profile with your existing adult account. Test on desktop and a phone and use the games in practice mode.” It requires a verified head SHA before hosted sign-in and carries the exact-checkout fallback, the adult and Kid View flow, the eight surface checks, the three ruled prices, and both returns-policy placements. Its final instruction is “Give the merge word separately after you’ve reviewed the notes.” [Exact PR #2 package][package]

```text
$ git log -1 --format=%H origin/pr/2 -- docs/audits/round6-r6-2/DAVID_TEST.md
0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3
$ git rev-parse origin/pr/2:docs/audits/round6-r6-2/DAVID_TEST.md
c5fd14265a9f372db9c57f25caffaba25b2ef92a
$ git show origin/pr/2:docs/audits/round6-r6-2/DAVID_TEST.md | sha256sum
ca45430595337d301280be0d871410b6fe1eb5a52cdbf14d18d3a6160fb44e7b  -
```

The path, last-change SHA, blob and SHA-256 match R20-4 exactly. `git diff --exit-code origin/pr/2 HEAD -- netlify.toml club-app/netlify.toml docs/audits/round6-r6-2/DAVID_TEST.md` exited 0 with no output.

`curl -sS -o /dev/null --max-time 12 -w 'PR #2 preview GET: HTTP %{http_code}\n' https://deploy-preview-2--dustincourageous.netlify.app/` exited 56:

```text
curl: (56) CONNECT tunnel failed, response 403
PR #2 preview GET: HTTP 000
```

**DIAGNOSED-AND-OWNED — DAVID, hosted acceptance transport.** The workspace proxy denied the tunnel. David can use the hosted preview if his signed-in browser can open it and confirm the exact SHA. If either check fails, his next action is to use “Run the exact candidate locally if needed” in the package. The hosted deploy SHA remains **NOT ESTABLISHED** in this workspace. The exact candidate's fallback entry was re-verified by extracting `git archive ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2 club-app`, running `npm ci --ignore-scripts --no-audit --no-fund --fetch-retries=0` in that directory, and starting Vite via `createServer({server:{host:'127.0.0.1',port:0}})`. Locked install exited 0 with `added 37 packages in 3s`. A GET asserted HTTP 200 and `id="root"` in the response. The script closed its listener and exited 0:

```text
Vite 8.3.0 loopback exact-checkout entry
PASS exact local fallback HTTP 200; Club root element present in the entry document.
```

## Current preserve-production check

`npm install --ignore-scripts --no-audit --no-fund --fetch-retries=0 --cache /workspace/work/r21-4-resolver-cache --prefix /workspace/work/r21-4-resolver @netlify/config@25.7.0` exited 0 with `added 86 packages in 7s`. The pinned resolver verified both discovery paths against the exact current PR #2 and main, and ran both guards under Bash:

```sh
node docs/audits/round17-r17-4/verify-netlify.mjs /workspace/work/r21-4-resolver/node_modules/@netlify/config/lib/main.js ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2 57b37be469569b909095172de0cd5bc392a755b8
```

```text
{"directory":"club-auto","context":"production","configPath":"club-app/netlify.toml","publish":"club-app/dist","command":"exit 1","spa":true,"ignore":"exit 0","guardExit":[0,1]}
{"directory":"club-root-fallback","context":"production","configPath":"netlify.toml","publish":"club-app/dist","command":"exit 1","spa":true,"ignore":"exit 0","guardExit":[0,1]}
{"directory":"marketing","context":"production","configPath":"netlify.toml","publish":".","command":"node scripts/social-preview.cjs"}
PASS both Club production discovery paths preserve the marketing deploy; preview/branch retain Club SPA; main publishes marketing root.
```

The resolver exited 0. Both normal-production ignore guards skip the Club build. A production build hook that bypasses ignore fails on the command before producing Club assets. Deploy-preview and branch-deploy retain the Club build with the 200 SPA rewrite in both discovery paths. [Full resolver output](netlify.log)

Netlify connector `netlify_project_get_projects` for `dustincourageous` returned `{"name":"dustincourageous","currentDeploy":{"state":"current","currentDeploy":{"id":"6aa23a457443fc00089deafe","state":"ready"}}}`. `netlify_deploy_get_deploy_for_site` returned:

```json
{"id":"6aa23a457443fc00089deafe","state":"ready","commit_ref":"57b37be469569b909095172de0cd5bc392a755b8","branch":"main","published_at":"2026-09-10T05:04:17.495Z","context":"production","available_functions":[]}
```

Production remains the same marketing deploy from `main`. [Production deploy][production]

## Fresh local Club checks on the exact candidate

`git worktree add --detach /workspace/work/r21-4-checks ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2` returned `HEAD is now at ade4bb8 Label marketing links as release updates [skip netlify]`. `git status --short` returned no output before the checks. The checkout used the locked dependencies previously installed from the same candidate archive.

- `npm test` exited 0 with `ℹ tests 348`, `ℹ pass 348`, `ℹ fail 0`, `ℹ cancelled 0` and `ℹ skipped 0`. [Unit output](club-unit-summary.log)
- `npm run build` exited 0 with `✓ built in 994ms`. Vite reported the chunk-size advisory in the output. [Build output](club-build.log)
- `./node_modules/.bin/tsc --ignoreConfig --noEmit --noCheck --noResolve --skipLibCheck --target es2022 --module esnext ../supabase/functions/*/index.ts` exited 0. The wrapper printed `Edge Function syntax exit 0`. [Syntax output](club-edge.log)

These checks re-verify the build and its regressions. The prior fixture and successful exact-head Actions recovery supply the walkthrough and restore evidence.

## Closing disposition

**STEP ONE, THE ENGINEER WALKTHROUGH PASS — DAVID-TEST-READY, ENGINEER.** The committed exact-candidate fixture, authenticated placements, restore, ruled Family Settings tiers, successful exact-head checks, package and production guards establish the engineer pass. David's test starts from PR #2 at `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2`.

**STEP TWO, DAVID'S SIGNED-IN ACCEPTANCE — BRANCH A, NOT YET RUN in the established record, DAVID.** The signed-in test and acceptance are OPEN. David's separate merge word is OPEN.

**HOLD.** The merge remains held until the engineer walkthrough pass and David's signed-in acceptance are complete and David gives his separate merge word. The current record contains no merge authorization. Both PRs remain draft and unmerged. Netlify still serves the previously published marketing site from `main`. [PR #2][club-pr] [PR #3][store-pr] [Production deploy][production]

[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/r21-1/docs/launch/2026-11-30-round21-foundation.md
[r20-4]: https://github.com/eaglevisiondigital/dustincourageous/blob/563e5d5a193549fd6c90710d8eb9998ebc9fe1ba/docs/audits/round20-r20-4/README.md
[r20-4-netlify]: https://github.com/eaglevisiondigital/dustincourageous/blob/563e5d5a193549fd6c90710d8eb9998ebc9fe1ba/docs/audits/round20-r20-4/netlify.log
[r19-4]: https://github.com/eaglevisiondigital/dustincourageous/blob/fbf897ad2059dfae6d65bd1c9ec70886c818145e/docs/audits/round19-r19-4/README.md
[r16-3]: https://github.com/eaglevisiondigital/dustincourageous/tree/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/club
[r20-5]: https://github.com/eaglevisiondigital/dustincourageous/blob/e5feb20ba1454be60648e3017f0279b147ce15a3/docs/audits/round20-r20-5/README.md
[r20-5-unit]: https://github.com/eaglevisiondigital/dustincourageous/blob/e5feb20ba1454be60648e3017f0279b147ce15a3/docs/audits/round20-r20-5/club-unit-summary.log
[tier-screen]: https://github.com/eaglevisiondigital/dustincourageous/blob/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/club/screenshots/phone-390-membership-tiers.jpg
[phone-screen]: https://github.com/eaglevisiondigital/dustincourageous/blob/e5feb20ba1454be60648e3017f0279b147ce15a3/docs/audits/round20-r20-5/screenshots/phone-390-kid-home.jpg
[desktop-screen]: https://github.com/eaglevisiondigital/dustincourageous/blob/e5feb20ba1454be60648e3017f0279b147ce15a3/docs/audits/round20-r20-5/screenshots/desktop-kid-home.jpg
[package]: https://github.com/eaglevisiondigital/dustincourageous/blob/ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2/docs/audits/round6-r6-2/DAVID_TEST.md
[club-pr]: https://github.com/eaglevisiondigital/dustincourageous/pull/2
[store-pr]: https://github.com/eaglevisiondigital/dustincourageous/pull/3
[club-ci]: https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46481667495
[store-ci]: https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46482324659
[club-base-status]: https://app.netlify.com/projects/dustincourageous/deploys/6b09935c670f4d798c5c6c83
[production]: https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe
````

## R21-5 verification in full

[docs/audits/round21-r21-5/README.md](https://github.com/eaglevisiondigital/dustincourageous/blob/88f2eb306b9af9a7bc48ed3876438214193d6f87/docs/audits/round21-r21-5/README.md)

```markdown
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

The Club Vite server used a local-only listener and synthetic browser credentials. The established Club fixture `docs/audits/round16-r16-3/club/club-audit.mjs` at `6ffeb688c446b28bf91e27d33d014b217aa427cb` supplied redirects to local mock fixtures and denied real provider/network requests. `git apply --unidiff-zero club-audit.patch` to the extracted fixture adds the seller and visible messaging-control checks. [Audit-only patch](club-audit.patch) Each fresh width log gives the direct Node invocation, exact scope, interactions, results and process exit status. The separate entitled reader run exited `0`. [Browser runner disposition and commands](browser-runner-readback.md)

The Store browser used the committed `docs/audits/round17-r17-5/store-books-spot.mjs` at `581319df9270037e56058382c48ff8331e705046`. Its local Function fixture used in-memory order storage and intercepted browser requests. It confirmed the four named exact-draft discrepancies, whose causes and release owners R21-2 records. [Store probe](store-spot.log) · [Diagnoses and candidate evidence][gates]

`python content-readback.py <Club SHA> <supplied bundle> <Round 21 inventory>` shows the exact decision quotations, tracked-source rules and a scoped naming scan. The first naming probe matched only two sign-in notice identifiers and was narrowed by delimiters before accepting the zero result. `bash ../round20-r20-5/targeted-readback.sh <Club SHA> <Store SHA> <supplied bundle> <Round 21 inventory>` produced current source, canonical checkpoint and requirement read-back. The checked-in [inventory comparison](inventory-count.log) accounts for all 72 gate dispositions and 43 open items.
```

## R21-5 72-gate inventory, closing statement and David list in full

[docs/launch/2026-11-30-round21-launch-gate-inventory.md](https://github.com/eaglevisiondigital/dustincourageous/blob/88f2eb306b9af9a7bc48ed3876438214193d6f87/docs/launch/2026-11-30-round21-launch-gate-inventory.md)

```markdown
Production serves the marketing site from `main` at `57b37be469569b909095172de0cd5bc392a755b8`, with `available_functions:[]`. Both PRs remain open drafts. Nothing merged and no production deploy was published in Round 21. **THE SITE CANNOT TAKE A PAYMENT.** [Production Deploy][production] · [Current read-back][heads]

# Round 21 launch-gate inventory

**29 READY / 43 NOT READY, of 72 gates.** NOT READY owner split **12 ENGINEER / 23 DAVID / 8 MERCHANT SIDE**. Exact comparison against the reconciled Round 20 inventory shows `0` added, `0` dropped, `0` verdict changes and `0` owner changes. R21-2’s five isolated Store improvements did not land on the exact draft, and R21-3’s local rehearsal did not change payment readiness. The per-gate evidence and remaining step are below. [R21-1 reconciliation][foundation] · [R21-2 closes][gates] · [R21-3 execution][activation] · [Inventory comparison][comparison]

## Launch gates

| Gate | Round 20 verdict | Round 20 owner | Round 21 verdict | Round 21 owner | Round 21 evidence and next action |
| --- | --- | --- | --- | --- | --- |
| Sitting A · Authorized sandbox Sale and recurring capability | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Authorized NMI sandbox account's Sale and recurring features. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting A · `DC_NMI_SANDBOX_MERCHANT_ID` | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Isolated local Netlify Dev Functions environment, read by `previewPaymentGate` through `Netlify.env.get`. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting A · `DC_NMI_SANDBOX_PRIVATE_API_KEY` | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Same isolated local Functions environment. The server-side adapter uses it for the authorization header at `https://sandbox.nmi.com/api/v5`. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting A · `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Same local Functions environment; GET `/api/store-preview` exposes the public field as `payment.tokenizationKey` for the isolated browser component. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting A · Hosted-field test namespace and sandbox redemption compatibility | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Authorized test account, pinned hosted payment component and fixed sandbox REST service. This capability uses no extra environment field. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · Sandbox approval, decline and ambiguous/failure scenario methods | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Authorized sandbox account and Store hosted component; local checkout receives the component's `paymentToken`. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · Authorized provider test transaction reconciliation lookup | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Authorized NMI sandbox transaction lookup or report, then the isolated verification record with masked references. This uses no extra application environment field. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · `BOOK1-PB`, `BOOK1-HC` | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Existing local Store book carts and hosted checkout. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · `GIFT-BOX` | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Existing local Store Gift Box cart and hosted checkout. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · `SHIRT-KIDS`, `SHIRT-ADULT` | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Existing local Store shirt carts and hosted checkout. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Existing local Store tier carts and hosted checkout. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · Linked Club renewal per tier | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Internal QA plan and authorized NMI sandbox renewal operation and lookup. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · Tampered client price | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Normal local Store POST with a deliberately invalid client price field. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · Decline and ambiguous/failure | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Existing Store checkout messages and isolated attempt ledger, reconciled to the authorized provider lookup. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting B · Duplicate submission | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Existing local Store POST and its conditional sandbox ledger key. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting C · Card-hosted-fields first Sale and response contract | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Authorized NMI sandbox `/subscriptions` endpoint and account's card-hosted-field workflow. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting C · Authorized linked-renewal operation or observation plus lookup | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Authorized NMI sandbox account and subscription/transaction lookup or authenticated report. The application has no renewal-method environment field. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting C · Provider renewal record's distinct reference, subscription link, amount, status and time | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Provider subscription/transaction lookup or report and sanitized test case evidence. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting C · Secure operator access if needed | NOT READY | DAVID | NOT READY | DAVID | NOT LANDED. Complete the named entry at Authorized NMI test account or lookup interface specified by the method. [R21-3 carried pack][pack] · [Current landing evidence][activation] |
| Sitting C · Original order and subscription linkage | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R21-2 with the execution seam at R21-3. After the approved first charge and renewal method land, correlate genuine original order, first transaction, subscription and distinct linked renewal by provider lookup. [R21-2][gates] · [R21-3][activation] |
| Production marketing hold and both draft PRs | READY | ENGINEER | READY | ENGINEER | Both GitHub PRs are open drafts, with no merge time or merge commit. Netlify confirmed production `main` at `57b37be` and `available_functions:[]`. [Provider read-back][heads] · [R21-4][merge] |
| Approved seller display | READY | ENGINEER | READY | ENGINEER | The exact Store API and footer and exact Club signup and Family Settings display Dustin Courageous LLC, DBA Dustin Courageous. [Store][store] · [Club][club] |
| Store Club tiers | READY | ENGINEER | READY | ENGINEER | Exact Store browser output lists `$9.99 / month`, `$19.99 / month` and `$49.00 / month`. [Store][store] |
| Club signup monthly prices | READY | ENGINEER | READY | ENGINEER | Exact Club signup rendered all three monthly prices and held paid enrollment. [Club][club] |
| Family Settings monthly prices | READY | ENGINEER | READY | ENGINEER | Exact Club guardian fixture rendered all three monthly prices and held paid enrollment. [Club][club] |
| Gift Box price and pending shipping presentation | READY | ENGINEER | READY | ENGINEER | Exact Store catalog shows `$69.99` with a pending shipping hold. The standalone copy and release of the ruled configuration have separate engineering gates. [Store][store] · [R21-2][gates] |
| Gift Box shipping and handling rate | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R21-2. RULED AND CONFIGURED on the isolated Store and activation candidates at `1500/2299/4500` cents. Exact PR #3 has all three rates absent. Land the reviewed candidate on the authorized exact Store line and rerun all three quotes. [Rates][shipping] · [R21-2][gates] |
| Gift Box isolated test quote | READY | DAVID | READY | DAVID | RULED AND CONFIGURED on the R21 isolated Store and activation candidates. Rule and executed quote agree at `1500/2299/4500` cents. The independent Sitting B case approval remains open. [Rates][shipping] · [R21-2][gates] · [R21-3][activation] |
| T-shirt regulated prices | READY | ENGINEER | READY | ENGINEER | Exact draft catalog shows kids `$19.99` and adults `$25.00`. Exact standalone pricing has its own engineering gate. [Store][store] · [R21-2][gates] |
| T-shirt isolated test quote | NOT READY | DAVID | NOT READY | DAVID | Approve the isolated test quote using `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` in isolated Functions. The two approved-shirt Sale cases depend on a complete quote and the applicable pack prerequisites. [R21-3][activation] · [Pack][pack] |
| White T-shirt sample approval | NOT READY | DAVID | NOT READY | DAVID | Approve the physical white T-shirt sample. [Pack][pack] · [R21-1][foundation] |
| Book shipping rates and quotes | READY | ENGINEER | READY | ENGINEER | Exact PR #3 quotes `1598` cents for two standard books and `1499` for one priority book. The multi-book hold is separate. [Store][store] |
| Multi-book priority delivery terms | NOT READY | DAVID | NOT READY | DAVID | Provide a separate priority delivery ruling if multi-book priority is wanted. The ruled limit is one book. [R21-1][foundation] · [Pack][pack] |
| Draft Store multi-book priority hold | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R21-2. Exact PR #3 quotes two priority books at HTTP `201` and `2998` cents. The isolated candidate holds them with HTTP `400`. Land the reviewed candidate on the authorized draft and rerun quoting and historic replay there. [Store][store] · [R21-2][gates] |
| Draft Store standalone pricing and pending-rate labels | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R21-2. Exact PR #3 standalone prices remain stale. Land the reviewed root and mirror fix on the authorized draft and re-read both pages. [Store][store] · [R21-2][gates] |
| Draft Store marketing homepage containment | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R21-2. Exact PR #3 measures `390/434`. Isolated candidate root and mirror fit. Land the reviewed candidate on the authorized draft and verify 320/390/430/1440px both trees. [Store][store] · [R21-2][gates] |
| Locked returns text | READY | DAVID | READY | DAVID | Exact locked text read back from both drafts and their HTML policy points without variation. [Returns][returns] |
| All returns placements, including PR #3 legacy mirror | READY | ENGINEER | READY | ENGINEER | All 14 complete wording reads passed, including the PR #3 legacy mirror. [Returns][returns] |
| PR #3 gated Store behavior | READY | ENGINEER | READY | ENGINEER | Exact Store fixture returned HTTP `201 payment_gated`, zero charge, Pay disabled and fulfillment disabled. [Store][store] |
| PR #3 Book One and Book Two product pages | READY | ENGINEER | READY | ENGINEER | Exact PR #3 card and story checks passed at 1440 and 390 pixels. Book Two is release-updates only. [Store][store] · [R21-1][foundation] |
| PR #2 final David test package | READY | ENGINEER | READY | ENGINEER | R21-4 read back the exact committed package and verified the exact-checkout fallback. [R21-4][merge] · [Package][package] |
| PR #2 engineering walkthrough | READY | ENGINEER | READY | ENGINEER | R21-4 establishes Step One DAVID-TEST-READY with its per-step evidence on the exact head. David’s signed-in acceptance is separate. [R21-4][merge] · [Club][club] |
| PR #2 authenticated payment and policy placements | READY | ENGINEER | READY | ENGINEER | Guardian fixture verified Orders & Fulfillment, populated Family Store cart and the canceled checkout return with Checkout coming soon disabled. [Club][club] · [R21-4][merge] |
| PR #2 mobile shell at 320, 390 and 430 pixels | READY | ENGINEER | READY | ENGINEER | The per-width local fixtures record 42 measured surfaces with zero document overflow. [R21 browser outputs][verification] |
| PR #2 full checks, restoration and preserve-production guard | READY | ENGINEER | READY | ENGINEER | R21-4 read back restoration and Netlify production guards. Local exact-head Club checks returned 348 passing tests and a successful build. [R21-4][merge] · [R21 checks][verification] |
| Club signed-in acceptance walkthrough | NOT READY | DAVID | NOT READY | DAVID | Run the exact candidate package with the existing approved adult account and Family PIN on desktop and phone. Record candidate SHA, route and per-surface result. [R21-4][merge] |
| Club merge decision | NOT READY | DAVID | NOT READY | DAVID | Give the separate merge word after the engineer walkthrough and David’s own signed-in acceptance stand complete. Merge remains HELD. [R21-4][merge] |
| TLC 2 navy game panels | READY | ENGINEER | READY | ENGINEER | Both games displayed navy and accepted the expected controls on exact PR #2 at desktop and phone widths. PR #3 contains no Club game component. [Ancestry and screenshots][verification] |
| TLC 3 shared hero text | READY | ENGINEER | READY | ENGINEER | Exact head contains `c06b8f6`. R21-1 established complete shared sign rendering and the separate Activities Center sign. Current desktop and 390px screenshots preserve both. [R21-1][foundation] · [Screenshots][verification] |
| TLC 4 kid and Family Hub full-scroll | READY | ENGINEER | READY | ENGINEER | Local exact-head runs measured 42 surface scroll limits at 320, 390, 430 and 1440 pixels. The separate entitled two-page reader also reached its scroll limit. [R21 checks][verification] · [R21-4][merge] |
| Club visual design standard | READY | ENGINEER | READY | ENGINEER | The exact PR #2 shared template retains the Sally home standard and fixture personalization. Q1 transport limits are in R21-1. [R21-1][foundation] · [Club][club] |
| Published content rules | READY | ENGINEER | READY | ENGINEER | Source scan and representative authenticated page checks passed the scoped content review. The published-record inventory and app decision-text fidelity are accounted for in the verification. [Content][verification] · [R21-1][foundation] |
| Production marketing copy and honesty | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R21-2. Exact `main` has `Pre-Order Now` in 25 HTML paths. Apply the checked marketing patch during the authorized release and verify that deployed copy. [Static][static] · [R21-2][gates] |
| Payment presentation and disabled controls on both drafts | READY | ENGINEER | READY | ENGINEER | Store preview returns zero-charge gated payment with Pay disabled. Club displays Checkout coming soon and retains paid-enrollment hold. [Store][store] · [Club][club] |
| December 3 canonical checkpoint | READY | ENGINEER | READY | ENGINEER | Canonical checkpoint is armed for Thursday, December 3, 2026 at 23:59 CT. Count and evidence intake remain blank. [R21 checkpoint][checkpoint] · [R21-1][foundation] |
| Book One 100-copy physical inventory | NOT READY | DAVID | NOT READY | DAVID | Confirm physical receipt and count. Verified receipt of at least 100 clears the on-hand claim and dependent fulfillment promises. [R21-1][foundation] · [Canonical checkpoint][checkpoint] |
| Book One submitted print interior page count | READY | ENGINEER | READY | ENGINEER | Submitted interior source states 39 pages. Digital reader order is 40 images including the cover. Edition-specific KDP acceptance remains open, separately. [Print source][print] · [R21-1][foundation] |
| Q2 Book One ASIN or Amazon listing URL | NOT READY | DAVID | NOT READY | DAVID | Send Book One’s edition-matched ASIN or Amazon listing URL when available. Checkout activation has its own gates. [R21-1][foundation] · [Canonical checkpoint][checkpoint] |
| Q2 edition-specific KDP Bookshelf screenshots | NOT READY | DAVID | NOT READY | DAVID | Send edition-specific KDP Bookshelf screenshots when available. KDP acceptance remains unestablished. [R21-1][foundation] · [Canonical checkpoint][checkpoint] |
| Q2 100-copy order and shipment evidence | NOT READY | DAVID | NOT READY | DAVID | Send 100-copy order and shipment confirmation for canonical intake and confirm receipt/count separately. [R21-1][foundation] · [Canonical checkpoint][checkpoint] |
| Stock Netlify Dev Blob conditional claim | READY | ENGINEER | READY | ENGINEER | Isolated rehearsal retained one dispatch, one original order and one subscription under concurrent checkouts and original replay. Exact-draft guard landing is tracked separately. [R21-2][gates] · [R21-3][activation] |
| Interrupted browser submission | READY | ENGINEER | READY | ENGINEER | Isolated same-session browser hold and original replay passed. Production and closed-session reconciliation are tracked separately. [R21-2][gates] · [R21-3][activation] |
| Reviewed guard landing on draft PR #3 | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R21-2. The Store candidate contains independently exercised guard fixes. Apply them to the authorized exact draft and rerun overlap, interrupted hold and original replay there. [R21-2][gates] · [Risks][risks] |
| Production and closed-session reconciliation | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R21-2. Separate-process local recovery retained all original files without redispatch. Establish deployed buyer-bound recovery, approved durable storage and authoritative provider lookup, then verify that recovery across workers. [R21-2][gates] · [Risks][risks] |
| Dustin Courageous merchant account and VAR | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE | Set up the Dustin Courageous merchant account and VAR under Eagle Vision Payments and establish the approved production credential route. [R21-3][activation] · [R21-1][foundation] |
| Guarded Store production runtime and secret destination | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R21-2. Current production preserves the marketing release. Establish the approved production Functions destination and guarded durable payment/order, fulfillment, entitlement and renewal paths on an isolated candidate. [R21-2][gates] · [R21-3][activation] |
| Secure production credential entry | NOT READY | DAVID | NOT READY | DAVID | After MERCHANT SIDE completes the account/VAR and ENGINEER verifies runtime and destination, enter `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY` and `DC_NMI_PUBLIC_TOKENIZATION_KEY` directly into approved production Functions secrets. [Pack][pack] · [R21-3][activation] |
| Isolated sandbox startup and rehearsal | READY | ENGINEER | READY | ENGINEER | R21-3 executed the isolated normal caller and loopback. Genuine provider evidence remains separately gated. [R21-3][activation] |
| Authorized provider test-mode proof | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R21-2 with execution owned by R21-3. Run the normal caller for each independently eligible approved test-mode case and verify outcomes against provider lookup after its genuine prerequisites arrive. [R21-2][gates] · [R21-3][activation] |
| Post-credential sandbox reconciliation | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R21-2 with execution owned by R21-3. Once input groups land, compare browser, Function, isolated ledger, provider and linked-renewal results, then terminate the isolated secret injection. [R21-2][gates] · [R21-3][activation] |
| Post-credential production verification | NOT READY | ENGINEER | NOT READY | ENGINEER | DIAGNOSED-AND-OWNED by R21-2. Verify the guarded caller, secret destination, production records, fulfillment, authenticated recovery, entitlement and renewal after setup and secure entry, before David’s live word. [R21-2][gates] · [R21-3][activation] |
| Live-switch word, last | NOT READY | DAVID | NOT READY | DAVID | Issue the separate `DC_NMI_LIVE` word last, after authorized proof, merchant setup, secure entry and engineering checks. [Pack][pack] · [R21-3][activation] |

## December 3 checkpoint, Book One, and KDP

**STANDING VERIFIED-ARMED** for Thursday, December 3, 2026 at **23:59 CT**. **Book One items not found. Physical count blank.** The canonical checkpoint is the only record for intake and the deadline outcome. The previous finding that no evidence arrived remains supported by R21-1’s intake and committed record read-back. [Canonical record][checkpoint] · [R21-1][foundation]

| Canonical field | Current state | Trigger |
| --- | --- | --- |
| Confirmation source | Blank | David’s order and shipment evidence and physical receipt confirmation |
| Confirmation date and time received, Central | Blank | Receipt of evidence |
| Edition or format | Blank | Reconciliation with supplied evidence |
| Count ordered | Blank | Order confirmation |
| Count shipped | Blank | Shipment confirmation |
| Expected or actual delivery date | Blank | Delivery evidence |
| Count physically confirmed | Blank | David’s physical count confirmation |
| Evidence filing location and reference | Blank | Filing the supplied evidence |
| Status or flag | Blank | Intake or deadline outcome |
| Date and time checked, Central | Blank | Intake or deadline check |
| Missing evidence or confirmed shortfall | Blank | Check outcome |
| Follow-up owner | Blank | Outcome entry. DAVID owns receipt and count evidence, ENGINEER owns intake and logging. |

When David supplies shipment evidence or confirms receipt, ENGINEER reconciles edition and quantities and adds the evidence to the canonical intake and log. At least 100 verified physically clears the on-hand claim and dependent fulfillment promises. If no evidence arrives by the armed deadline, ENGINEER logs `Book One inventory unconfirmed`, check time, missing proof and DAVID as follow-up owner. If the verified count falls below 100, ENGINEER logs `Book One inventory shortfall`, the count and shortage. Checkout activation has its own gates. [Canonical intake instructions][checkpoint]

Authoritative committed source verifies the submitted print interior at 39 pages. The digital reader order is 40 images including the separate cover. Edition-specific Amazon identity, public orderability, KDP publication and print-configuration acceptance await Q2. `article.dataset.amazonUrl = ''` on the current Store tracked source. The historical November 28 go-live-list original is a named DAVID supply record gap separate from the established master/reader distinction. [Print source][print] · [R21-1][foundation] · [Current source and checkpoint read-back][verification]

## Activation position

**FORM AWAITING.** A, authorized NMI sandbox account, **NOT LANDED**. B, approved payment scenarios, **NOT LANDED**. C, linked-renewal test method, **NOT LANDED**. Merchant account and VAR **NOT LANDED**. R21-3 records no genuine provider action and zero test-mode proof. All independent real-provider steps are **PACK-GATED**. The original order and subscription linkage capture is **PENDING FIRST AUTHORIZED CHARGE**. [R21-3 per-case record][activation] · [Exact reissued pack][pack]

| Execution step | R21-3 closing scope |
| --- | --- |
| 0. Secure entry | **PACK-GATED** by A/B/C. |
| 1. Normal runtime preflight | **CODE-VERIFIED and REHEARSED**. Stock CLI exposes the unavailable gate without a configured public component. Isolated loopback validates ready wiring without a real account. |
| 2. Paperback and hardcover | **REHEARSED** through the isolated normal caller. `2298` and `3498` server cents, shipping `799` and `1499`, charge `0`. |
| 3. Gift Box and shirts | **REHEARSED**. Three Gift Box quotes `1500/2299/4500` cents, server totals `8499/9298/11499`, charge `0`. Both shirts held with `HTTP 422 sandbox_shipping_unset`, no adapter call and no order for that attempt. Separate synthetic receipts had zero charge. |
| 4. Club first charges | **REHEARSED** for $9.99/$19.99/$49 monthly with first charge, original order and distinct subscription records in loopback. |
| 5. Linked renewals | **REHEARSED** for three tiers. Loopback linked three later fixture events to their original orders/subscriptions, preserving original ledger references on replay. An independent provider renewal is PACK-GATED by the approved linked method and first charge. |
| 6. Checkout safety | **REHEARSED**. Invalid price fields returned HTTP `400`; decline `402`; ambiguous result `409`; eight duplicate submissions returned `1 × 201` and `7 × 409`, with original order/subscription on `200` replay and a single dispatch. |
| 7. Post-credential verification | **CODE-VERIFIED and REHEARSED** for the wiring, revision, loopback and record joins. Authoritative provider comparison is **PACK-GATED**. |

The execution pin was `91f436295b71418cff4cf538303a59e437826777`. The run covered eight gateway cases and three independent local fixture observations with zero NMI calls. The isolated build has no further engineer prerequisites once the applicable genuine inputs land. Exact Store draft and production integration remain separate engineering gates. [R21-3 execution][activation] · [R21-2][gates]

## Round closing statement

**NOT READY FOR PRODUCTION. 29 READY / 43 NOT READY, of 72 gates. NOT READY owner split 12 ENGINEER / 23 DAVID / 8 MERCHANT SIDE. The site cannot take a payment.**

R21-3 closed FORM AWAITING. Local replay, Gift Box rates, checkout safety and three fixture renewals were rehearsed. There is no NMI test-mode proof. MERCHANT SIDE owes the sandbox scope, certified methods and authoritative lookup, and separately the production account/VAR. DAVID owes secure field entry, scenario approval, method approval and any authorized operator access, and the separate shirt quote. ENGINEER owes the eligible provider run and reconciliation after prerequisites arrive and the authorized draft/production release work listed below. [R21-3][activation] · [R21-2][gates]

### Unmet gates named by owner

**ENGINEER**

- Sitting C · Original order and subscription linkage
- Gift Box shipping and handling rate
- Draft Store multi-book priority hold
- Draft Store standalone pricing and pending-rate labels
- Draft Store marketing homepage containment
- Production marketing copy and honesty
- Reviewed guard landing on draft PR #3
- Production and closed-session reconciliation
- Guarded Store production runtime and secret destination
- Authorized provider test-mode proof
- Post-credential sandbox reconciliation
- Post-credential production verification

**DAVID**

- Sitting A · `DC_NMI_SANDBOX_MERCHANT_ID`
- Sitting A · `DC_NMI_SANDBOX_PRIVATE_API_KEY`
- Sitting A · `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY`
- Sitting B · `BOOK1-PB`, `BOOK1-HC`
- Sitting B · `GIFT-BOX`
- Sitting B · `SHIRT-KIDS`, `SHIRT-ADULT`
- Sitting B · `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges
- Sitting B · Linked Club renewal per tier
- Sitting B · Tampered client price
- Sitting B · Decline and ambiguous/failure
- Sitting B · Duplicate submission
- Sitting C · Secure operator access if needed
- T-shirt isolated test quote
- White T-shirt sample approval
- Multi-book priority delivery terms
- Club signed-in acceptance walkthrough
- Club merge decision
- Book One 100-copy physical inventory
- Q2 Book One ASIN or Amazon listing URL
- Q2 edition-specific KDP Bookshelf screenshots
- Q2 100-copy order and shipment evidence
- Secure production credential entry
- Live-switch word, last

**MERCHANT SIDE**

- Sitting A · Authorized sandbox Sale and recurring capability
- Sitting A · Hosted-field test namespace and sandbox redemption compatibility
- Sitting B · Sandbox approval, decline and ambiguous/failure scenario methods
- Sitting B · Authorized provider test transaction reconciliation lookup
- Sitting C · Card-hosted-fields first Sale and response contract
- Sitting C · Authorized linked-renewal operation or observation plus lookup
- Sitting C · Provider renewal record's distinct reference, subscription link, amount, status and time
- Dustin Courageous merchant account and VAR

## Complete David list

Dustin Courageous LLC, DBA Dustin Courageous is the seller. David approved the pictured Gift Box contents and $69.99 plus shipping and handling, and ruled the three shipping rates on November 30, 2026 at 2:34 p.m. Central. Standard $15, priority $22.99, overnight $45. Club monthly prices remain $9.99 child, $19.99 family and $49 ministry/homeschool. T-shirts remain $19.99 kids and $25 adult. Book shipping remains $7.99 standard per book and $14.99 priority for one book. This is the locked returns wording. [R21-1][foundation] · [Verified rate configuration][shipping] · [Exact returns placements][returns]

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

David closed all 25 app decision-walk items on November 30, 2026. Phase 1 is login-free with generic Family Hub content and paid personalization. Adventure Club membership purchases occur on the website only. External links are parent-only. Messaging is one household thread with guardian-controlled child permissions, full parent visibility and verified household members only. Dustin messages are read-only with approved profile personalization and a single David-controlled publishing identity. Church enrollment is church-invited plus guardian-approved, with minister access by explicit per-group role. The hard child-safety rule is **never any direct message between a child and any adult outside the family, ever, and no non-monitored adult-child conversation; child-targeted church content goes to the family thread with the child tagged.** The retention ruling is **messages visible in the thread for 60 days; moderation and safety records archived 12 months; rewards and trophies permanent in the trophy room; full deletion on account deletion.** The planned app design is a separate line. [R21-1][foundation] · [Exact decision read-back][verification]

### A. Activation Input Pack and merchant setup

**FORM AWAITING. A, B, C and production merchant account/VAR each NOT LANDED.** R21-3 reissued the exact carried twenty-entry document with SHA-256 `743e67c91f2a702022b5d93802bb4655663c9dfab0f7cf989539f7588f9f7e2d`. The exact one-pass script, configuration destinations and secure entry instructions live in that package. Use one David session when MERCHANT SIDE has delivered the approved prerequisites. [Current one-pass package][pack] · [Run-time landing state][activation]

1. **Sitting A.** MERCHANT SIDE confirms authorized sandbox sale/recurring scope and the compatible hosted-field namespace. DAVID enters the three matched sandbox fields himself through the approved masked local secret route for isolated Netlify Dev Functions.
2. **Sitting B.** MERCHANT SIDE supplies authorized sandbox scenario methods and provider lookup. DAVID approves the book, Gift Box, shirt, first-charge, renewal, invalid-price rejection, decline/ambiguity and duplicate cases as one internal QA matrix. Approve the separate isolated shirt quote if proceeding with the shirt scenarios.
3. **Sitting C.** MERCHANT SIDE supplies the approved card first-Sale contract and linked-renewal operation/observation, actor, lookup and mapping. DAVID approves the method and arranges authorized operator access if needed. ENGINEER links genuine orders after the first authorized charge.

#### Sitting A field and destination read-back

| Entry | Owner | Destination | Landing |
| --- | --- | --- | --- |
| Authorized sandbox Sale and recurring capability | MERCHANT SIDE | Authorized NMI sandbox account’s Sale and recurring features | NOT LANDED |
| `DC_NMI_SANDBOX_MERCHANT_ID` | DAVID | Isolated local Netlify Dev Functions environment | NOT LANDED |
| `DC_NMI_SANDBOX_PRIVATE_API_KEY` | DAVID | Same isolated Functions environment, server adapter | NOT LANDED |
| `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | DAVID | Same isolated Functions environment, designated public tokenization component | NOT LANDED |
| Hosted-field test namespace and sandbox redemption compatibility | MERCHANT SIDE | Approved merchant channel, matched account, hosted payment component and sandbox REST service | NOT LANDED |

#### Sitting B field and destination read-back

| Entry | Owner | Destination | Landing |
| --- | --- | --- | --- |
| Sandbox approval, decline and ambiguous/failure scenario methods | MERCHANT SIDE | Authorized sandbox account and Store hosted component | NOT LANDED |
| Authorized provider test transaction reconciliation lookup | MERCHANT SIDE | Authorized test transaction lookup/report and isolated verification record | NOT LANDED |
| `BOOK1-PB`, `BOOK1-HC` | DAVID | Internal QA plan and normal local book carts | NOT LANDED |
| `GIFT-BOX` standard, priority and overnight | DAVID | Internal QA plan and normal local Gift Box cart | NOT LANDED |
| `SHIRT-KIDS`, `SHIRT-ADULT` | DAVID | Internal QA plan and normal local shirt carts, subject to separate approved isolated quote | NOT LANDED |
| `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges | DAVID | Internal QA plan and normal local tier carts | NOT LANDED |
| Linked Club renewal per tier | DAVID | Internal QA plan and authorized test renewal operation and lookup | NOT LANDED |
| Tampered client price | DAVID | Internal QA plan and normal local Store request | NOT LANDED |
| Decline and ambiguous/failure | DAVID | Internal QA plan, Store checkout result and isolated attempt ledger | NOT LANDED |
| Duplicate submission | DAVID | Internal QA plan, normal local Store route and conditional isolated ledger | NOT LANDED |

#### Sitting C field and destination read-back

| Entry | Owner | Destination | Landing |
| --- | --- | --- | --- |
| Card-hosted-fields first Sale and response contract | MERCHANT SIDE | Authorized NMI sandbox subscription endpoint and card-hosted-field workflow | NOT LANDED |
| Authorized linked-renewal operation or observation plus lookup | MERCHANT SIDE | Authorized sandbox subscription/transaction lookup or authenticated report | NOT LANDED |
| Provider renewal record’s distinct reference, subscription link, amount, status and time | MERCHANT SIDE | Provider subscription/transaction lookup or report and sanitized verification evidence | NOT LANDED |
| Secure operator access if needed | DAVID | Authorized test account or lookup specified by the approved method | NOT LANDED |
| Original order and subscription linkage | ENGINEER | Isolated order and subscription ledger and approved evidence correlation | PENDING FIRST AUTHORIZED CHARGE |

**One-pass order.** Confirm input landing and eligible account scope. Run isolated normal runtime preflight. Run paperback and hardcover sales, Gift Box rates and eligible shirt sales, then first charges for all three Club tiers. Verify a distinct linked renewal per tier. Check server-owned price validation, decline/ambiguity response, and duplicate/idempotent replay. Finish by comparing storefront, Functions, isolated ledger, and authenticated provider outcomes, terminate isolated injection, and publish sanitized evidence. [Exact one-pass script and outputs required][pack]

**Separate DAVID items.** Approve the isolated shirt test quote, whose two fields are `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` in isolated Functions. Approve the physical white T-shirt sample. Issue a separate priority-delivery ruling only if multi-book priority is wanted. The existing one-book priority ruling stands. The separate Gift Box rate and isolated quote-field requests are **dropped by November 30 ruling and verified isolated configuration**. The Gift Box case approval in Sitting B remains open. [R21-3][activation] · [Rates][shipping] · [Round 20 David list][prior]

**Production sequence.** MERCHANT SIDE completes the production merchant account and VAR under Eagle Vision Payments. ENGINEER establishes the approved guarded runtime and destination. DAVID enters `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY` and `DC_NMI_PUBLIC_TOKENIZATION_KEY` directly through that approved secure Functions route, with no recorded values. ENGINEER runs authorized test-mode proof in isolation when eligible and completes post-credential verification. David’s live-switch word is the last action and is stated below. [R21-3][activation] · [R21-2][gates]

### B. Club merge

**STEP ONE, THE ENGINEER WALKTHROUGH PASS.** The Club candidate on the PR #2 line stands walked end to end by the engineer (the Club test package executed in full on the final candidate head, every step PASS with its evidence, the Club authenticated placements passing, the Club restore standing, Family Settings showing the three ruled paid tiers at their ruled prices, the full checks passing on the final head, the Netlify preserve-production configuration verified), so the candidate stands DAVID-TEST-READY with nothing engineer-side standing in front of David's own pass. [R21-4][merge]

**STEP TWO, DAVID'S SIGNED-IN ACCEPTANCE.** David signs in himself and runs his own test pass on the PR #2 candidate as the package directs, and accepts it. The merge then executes only on David's separate merge approval word, given after his acceptance stands complete. **Branch A.** Both portions are open in the record. The exact steps delivered at 4:24 p.m. Central on November 30, 2026 are referenced by the package at the verified `ade4bb8` head. David uses the hosted route only when exact-SHA identity is verifiable or uses the documented exact-checkout fallback. The merge remains HELD. [R21-4][merge] · [Exact David-test package][package] · [R21-1 arrival check][foundation]

### C. Q2 supply when available

- **DAVID.** Supply the Book One edition-matched ASIN or Amazon listing URL. [Canonical checkpoint][checkpoint]
- **DAVID.** Supply edition-specific KDP Bookshelf screenshots. [Canonical checkpoint][checkpoint]
- **DAVID.** Supply the 100-copy order and shipment confirmation and separately confirm physical receipt and count. ENGINEER enters evidence in the canonical checkpoint when supplied. Q2 is independent of checkout activation. Verified physical receipt is required for on-hand or dependent fulfillment promises. [Canonical checkpoint][checkpoint]

The historical November 28 go-live-list original remains a DAVID supply record gap. No David-facing R20-5 item is omitted. The separate Gift Box rate request stays dropped by ruling, while the technical exact-draft landing remains ENGINEER. [Round 20 David list][prior] · [R21-1][foundation]

### D. Live-switch word

**DAVID · LAST.** Give the separate explicit `DC_NMI_LIVE` word only after authorized test-mode proof, merchant account and VAR setup, secure credential entry and engineering verification. [Exact carried package][pack]


[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/0ac8ce607f7e2dd173eab2dcf292d98cc91a7718/docs/launch/2026-11-30-round21-foundation.md
[gates]: https://github.com/eaglevisiondigital/dustincourageous/blob/5d7b28ac113c4b9c470a72f7e28bd26f875d3044/docs/audits/round21-r21-2/README.md
[activation]: https://github.com/eaglevisiondigital/dustincourageous/blob/2ee7bf0b20637bc3eedb00de6b92d8d0680bdac3/docs/launch/2026-11-30-round21-nmi-activation.md
[pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/2ee7bf0b20637bc3eedb00de6b92d8d0680bdac3/docs/launch/2026-11-30-round21-activation-input-pack.md
[merge]: https://github.com/eaglevisiondigital/dustincourageous/blob/d9d8fa2b443e0c1a68c252de0178768e8c1f779e/docs/audits/round21-r21-4/README.md
[production]: https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe
[heads]: ../audits/round21-r21-5/provider-readback.log
[comparison]: ../audits/round21-r21-5/inventory-count.log
[verification]: ../audits/round21-r21-5/README.md
[returns]: ../audits/round21-r21-5/README.md#exact-returns-placements
[risks]: ../audits/round21-r21-5/README.md#duplicate-submission-risks
[static]: ../audits/round21-r21-5/static-readback.log
[shipping]: ../audits/round21-r21-5/shipping-readback.log
[club]: ../audits/round21-r21-5/club-390.log
[store]: ../audits/round21-r21-5/store-spot.log
[checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/41448a4257ec6515f2d4c721b769134fa607720f/docs/launch/2026-11-29-round7-book-one-checkpoint.md#round-16-checkpoint-verification
[print]: https://github.com/eaglevisiondigital/dustincourageous/blob/2840e83ab26a2fc80cf62675dc9af32c7cc2f838/docs/book1/DIGITAL_EDITION_V04_SOURCE_PREPARATION.md
[package]: https://github.com/eaglevisiondigital/dustincourageous/blob/ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2/docs/audits/round6-r6-2/DAVID_TEST.md
[prior]: https://github.com/eaglevisiondigital/dustincourageous/blob/e5feb20ba1454be60648e3017f0279b147ce15a3/docs/launch/2026-11-30-round20-launch-gate-inventory.md
```

## Round 15 to Round 19 historical gate crosswalk as carried by R21-1

[docs/audits/round20-r20-1/gate-comparison.md](https://github.com/eaglevisiondigital/dustincourageous/blob/7ca56d708c63f9b594fde0a73ffe44d83471bad2/docs/audits/round20-r20-1/gate-comparison.md)

```markdown
# Round 15–19 gate reconciliation

The Round 15 source uses separate sitting, launch and production activation tables. The [opening command output](opening-evidence.log) records the keyed comparison.

[Round 15 inventory](https://github.com/eaglevisiondigital/dustincourageous/blob/bff1a5f33dfb67a56f8d81e6b08795e5bab1871a/docs/launch/2026-11-30-round15-launch-gate-inventory.md) · [Round 16 inventory](https://github.com/eaglevisiondigital/dustincourageous/blob/ad81037f701d3c5c2ba9e2e58591423212f36d88/docs/launch/2026-11-30-round16-launch-gate-inventory.md) · [Round 17 inventory](https://github.com/eaglevisiondigital/dustincourageous/blob/581319df9270037e56058382c48ff8331e705046/docs/launch/2026-11-30-round17-launch-gate-inventory.md) · [Round 18 inventory](https://github.com/eaglevisiondigital/dustincourageous/blob/98640bb863ef32da12eef18a230a658d2426870f/docs/launch/2026-11-30-round18-launch-gate-inventory.md) · [Round 19 inventory](https://github.com/eaglevisiondigital/dustincourageous/blob/42060ec77c690fad94ac727251ef7b265e2ca3c9/docs/launch/2026-11-30-round19-launch-gate-inventory.md)

## Round 15 to Round 16

All 66 original names map using the committed crosswalk. The two splits add two READY rows, and the four other additions add two READY and two NOT READY rows. The arithmetic is 66 + 2 split children + 4 additions = 72. Mapped one-to-one rows preserve verdict and owner.

[R17-1 original gate-by-gate crosswalk](https://github.com/eaglevisiondigital/dustincourageous/blob/bebe6bb813fde23782d4a65fdfd5a8c3221a82a0/docs/audits/round17-r17-1/gate-crosswalk.md)

| Round 15 gate | Round 16 gate | Disposition from source | Round 16 verdict | Round 16 owner |
| --- | --- | --- | --- | --- |
| Sitting A · Authorized sandbox Sale and recurring capability | Sitting A · Authorized sandbox Sale and recurring capability | Carried by sitting and field | NOT READY | MERCHANT SIDE |
| Sitting A · `DC_NMI_SANDBOX_MERCHANT_ID` | Sitting A · `DC_NMI_SANDBOX_MERCHANT_ID` | Carried by sitting and field | NOT READY | DAVID |
| Sitting A · `DC_NMI_SANDBOX_PRIVATE_API_KEY` | Sitting A · `DC_NMI_SANDBOX_PRIVATE_API_KEY` | Carried by sitting and field | NOT READY | DAVID |
| Sitting A · `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | Sitting A · `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | Carried by sitting and field | NOT READY | DAVID |
| Sitting A · Hosted-field test namespace and sandbox redemption compatibility | Sitting A · Hosted-field test namespace and sandbox redemption compatibility | Carried by sitting and field | NOT READY | MERCHANT SIDE |
| Sitting B · Sandbox approval, decline and ambiguous/failure scenario methods | Sitting B · Sandbox approval, decline and ambiguous/failure scenario methods | Carried by sitting and field | NOT READY | MERCHANT SIDE |
| Sitting B · Authorized provider test transaction reconciliation lookup | Sitting B · Authorized provider test transaction reconciliation lookup | Carried by sitting and field | NOT READY | MERCHANT SIDE |
| Sitting B · `BOOK1-PB`, `BOOK1-HC` | Sitting B · `BOOK1-PB`, `BOOK1-HC` | Carried by sitting and field | NOT READY | DAVID |
| Sitting B · `GIFT-BOX` | Sitting B · `GIFT-BOX` | Carried by sitting and field | NOT READY | DAVID |
| Sitting B · `SHIRT-KIDS`, `SHIRT-ADULT` | Sitting B · `SHIRT-KIDS`, `SHIRT-ADULT` | Carried by sitting and field | NOT READY | DAVID |
| Sitting B · `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges | Sitting B · `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges | Carried by sitting and field | NOT READY | DAVID |
| Sitting B · Linked Club renewal per tier | Sitting B · Linked Club renewal per tier | Carried by sitting and field | NOT READY | DAVID |
| Sitting B · Tampered client price | Sitting B · Tampered client price | Carried by sitting and field | NOT READY | DAVID |
| Sitting B · Decline and ambiguous/failure | Sitting B · Decline and ambiguous/failure | Carried by sitting and field | NOT READY | DAVID |
| Sitting B · Duplicate submission | Sitting B · Duplicate submission | Carried by sitting and field | NOT READY | DAVID |
| Sitting C · Card-hosted-fields first Sale and response contract | Sitting C · Card-hosted-fields first Sale and response contract | Carried by sitting and field | NOT READY | MERCHANT SIDE |
| Sitting C · Authorized linked-renewal operation or observation plus lookup | Sitting C · Authorized linked-renewal operation or observation plus lookup | Carried by sitting and field | NOT READY | MERCHANT SIDE |
| Sitting C · Provider renewal record's distinct reference, subscription link, amount, status and time | Sitting C · Provider renewal record's distinct reference, subscription link, amount, status and time | Carried by sitting and field | NOT READY | MERCHANT SIDE |
| Sitting C · Secure operator access if needed | Sitting C · Secure operator access if needed | Carried by sitting and field | NOT READY | DAVID |
| Sitting C · Original order and subscription linkage | Sitting C · Original order and subscription linkage | Carried by sitting and field | NOT READY | ENGINEER |
| Production marketing hold and draft state | Production marketing hold and both draft PRs | Renamed, one-to-one | READY | ENGINEER |
| Approved selling entity | Approved seller display | Renamed, one-to-one | READY | ENGINEER |
| Store and Family Settings monthly prices | Store Club tiers | SPLIT — child 1 keeps the parent count | READY | ENGINEER |
| Store and Family Settings monthly prices | Family Settings monthly prices | SPLIT — child 2 adds one | READY | ENGINEER |
| Club signup monthly prices | Club signup monthly prices | Same name | READY | ENGINEER |
| Gift box presentation | Gift Box price and pending shipping presentation | Renamed, one-to-one | READY | ENGINEER |
| Gift Box shipping and handling amount | Gift Box shipping and handling rate | Renamed, one-to-one | NOT READY | DAVID |
| Gift Box isolated test quote | Gift Box isolated test quote | Same name | NOT READY | DAVID |
| Standalone marketing product price and pending-rate display | Draft Store standalone pricing and pending-rate labels | Renamed, one-to-one | NOT READY | ENGINEER |
| T-shirt ruled prices | T-shirt regulated prices | Renamed, one-to-one | READY | ENGINEER |
| T-shirt isolated test quote | T-shirt isolated test quote | Same name | NOT READY | DAVID |
| White T-shirt sample approval | White T-shirt sample approval | Same name | NOT READY | DAVID |
| Book shipping | Book shipping rates and quotes | Renamed, one-to-one | READY | ENGINEER |
| Locked returns policy wording | Locked returns text | Renamed, one-to-one | READY | DAVID |
| Returns placement and PR #3 legacy mirror | All returns placements, including PR #3 legacy mirror | Renamed, one-to-one | READY | ENGINEER |
| Multi-book priority delivery terms | Multi-book priority delivery terms | Same name | NOT READY | DAVID |
| Multi-book priority checkout quote and label | Draft Store multi-book priority hold | Renamed, one-to-one | NOT READY | ENGINEER |
| Static Store homepage phone containment | Draft Store marketing homepage containment | Renamed, one-to-one | NOT READY | ENGINEER |
| PR #3 gated Store preview | PR #3 gated Store behavior | Renamed, one-to-one | READY | ENGINEER |
| PR #3 Book One and Book Two design and product pages | PR #3 Book One and Book Two product pages | Renamed, one-to-one | READY | ENGINEER |
| PR #2 candidate test package | PR #2 final David test package | Renamed, one-to-one | READY | ENGINEER |
| PR #2 engineer walkthrough and authenticated placements | PR #2 engineering walkthrough | SPLIT — child 1 keeps the parent count | READY | ENGINEER |
| PR #2 engineer walkthrough and authenticated placements | PR #2 authenticated payment and policy placements | SPLIT — child 2 adds one | READY | ENGINEER |
| PR #2 mobile shell at 320/390/430 px | PR #2 mobile shell at 320, 390 and 430 pixels | Renamed, one-to-one | READY | ENGINEER |
| PR #2 isolated restore and Netlify guard | PR #2 full checks, restoration and preserve-production guard | Renamed, one-to-one | READY | ENGINEER |
| Club signed-in acceptance walkthrough | Club signed-in acceptance walkthrough | Same name | NOT READY | DAVID |
| Club merge word, HELD | Club merge decision | Renamed, one-to-one | NOT READY | DAVID |
| TLC 2 navy Scripture Scramble and Picture Puzzle | TLC 2 navy game panels | Renamed, one-to-one | READY | ENGINEER |
| TLC 3 shared hero sign | TLC 3 shared hero text | Renamed, one-to-one | READY | ENGINEER |
| TLC 4 kid and Family Hub full scroll | TLC 4 kid and Family Hub full-scroll | Renamed, one-to-one | READY | ENGINEER |
| Club design standard | Club visual design standard | Renamed, one-to-one | READY | ENGINEER |
| Content rules | Published content rules | Renamed, one-to-one | READY | ENGINEER |
| Production marketing copy | Production marketing copy and honesty | Renamed, one-to-one | NOT READY | ENGINEER |
| Payment presentation on both candidates | Payment presentation and disabled controls on both drafts | Renamed, one-to-one | READY | ENGINEER |
| Thursday, December 3 checkpoint | December 3 canonical checkpoint | Renamed, one-to-one | READY | ENGINEER |
| Book One physical inventory | Book One 100-copy physical inventory | Renamed, one-to-one | NOT READY | DAVID |
| Book One interior page count | Book One submitted print interior page count | Renamed, one-to-one | READY | ENGINEER |
| Q2 Book One ASIN or Amazon listing URL | Q2 Book One ASIN or Amazon listing URL | Same name | NOT READY | DAVID |
| Q2 KDP Bookshelf screenshots | Q2 edition-specific KDP Bookshelf screenshots | Renamed, one-to-one | NOT READY | DAVID |
| Q2 100-copy order and shipment confirmation | Q2 100-copy order and shipment evidence | Renamed, one-to-one | NOT READY | DAVID |
| Dustin Courageous LLC merchant account and VAR | Dustin Courageous merchant account and VAR | Renamed, one-to-one | NOT READY | MERCHANT SIDE |
| Guarded production runtime and secret destination | Guarded Store production runtime and secret destination | Renamed, one-to-one | NOT READY | ENGINEER |
| Secure production credential entry | Secure production credential entry | Same name | NOT READY | DAVID |
| Isolated sandbox startup and rehearsal | Isolated sandbox startup and rehearsal | Same name | READY | ENGINEER |
| Provider test-mode proof | Authorized provider test-mode proof | Renamed, one-to-one | NOT READY | ENGINEER |
| Post-credential sandbox reconciliation | Post-credential sandbox reconciliation | Same name | NOT READY | ENGINEER |
| Engineer post-credential production verification | Post-credential production verification | Renamed, one-to-one | NOT READY | ENGINEER |
| Live-switch word, LAST | Live-switch word, last | Renamed, one-to-one | NOT READY | DAVID |
| — | Stock Netlify Dev Blob conditional claim | ADDED | READY | ENGINEER |
| — | Interrupted browser submission | ADDED | READY | ENGINEER |
| — | Reviewed guard landing on draft PR #3 | ADDED | NOT READY | ENGINEER |
| — | Production and closed-session reconciliation | ADDED | NOT READY | ENGINEER |

## Round 16 to Round 19

The three inventories for Rounds 16–18 match by exact gate name, verdict and owner. The R19-1 foundation has the same names as the R19-5 inventory. Both Round 19 changes and the unaffected gate names appear below.

[R19-1 original comparison](https://github.com/eaglevisiondigital/dustincourageous/blob/990e3a3a11f78385afe91f93753078b9be3dd040/docs/audits/round19-r19-1/gate-comparison.md)

| Reconciled gate | R16–R18 verdict | R16–R18 owner | R19 verdict | R19 owner |
| --- | --- | --- | --- | --- |
| Sitting A · Authorized sandbox Sale and recurring capability | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE |
| Sitting A · `DC_NMI_SANDBOX_MERCHANT_ID` | NOT READY | DAVID | NOT READY | DAVID |
| Sitting A · `DC_NMI_SANDBOX_PRIVATE_API_KEY` | NOT READY | DAVID | NOT READY | DAVID |
| Sitting A · `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | NOT READY | DAVID | NOT READY | DAVID |
| Sitting A · Hosted-field test namespace and sandbox redemption compatibility | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE |
| Sitting B · Sandbox approval, decline and ambiguous/failure scenario methods | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE |
| Sitting B · Authorized provider test transaction reconciliation lookup | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE |
| Sitting B · `BOOK1-PB`, `BOOK1-HC` | NOT READY | DAVID | NOT READY | DAVID |
| Sitting B · `GIFT-BOX` | NOT READY | DAVID | NOT READY | DAVID |
| Sitting B · `SHIRT-KIDS`, `SHIRT-ADULT` | NOT READY | DAVID | NOT READY | DAVID |
| Sitting B · `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges | NOT READY | DAVID | NOT READY | DAVID |
| Sitting B · Linked Club renewal per tier | NOT READY | DAVID | NOT READY | DAVID |
| Sitting B · Tampered client price | NOT READY | DAVID | NOT READY | DAVID |
| Sitting B · Decline and ambiguous/failure | NOT READY | DAVID | NOT READY | DAVID |
| Sitting B · Duplicate submission | NOT READY | DAVID | NOT READY | DAVID |
| Sitting C · Card-hosted-fields first Sale and response contract | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE |
| Sitting C · Authorized linked-renewal operation or observation plus lookup | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE |
| Sitting C · Provider renewal record's distinct reference, subscription link, amount, status and time | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE |
| Sitting C · Secure operator access if needed | NOT READY | DAVID | NOT READY | DAVID |
| Sitting C · Original order and subscription linkage | NOT READY | ENGINEER | NOT READY | ENGINEER |
| Production marketing hold and both draft PRs | READY | ENGINEER | READY | ENGINEER |
| Approved seller display | READY | ENGINEER | READY | ENGINEER |
| Store Club tiers | READY | ENGINEER | READY | ENGINEER |
| Club signup monthly prices | READY | ENGINEER | READY | ENGINEER |
| Family Settings monthly prices | READY | ENGINEER | READY | ENGINEER |
| Gift Box price and pending shipping presentation | READY | ENGINEER | READY | ENGINEER |
| Gift Box shipping and handling rate | NOT READY | DAVID | NOT READY | ENGINEER |
| Gift Box isolated test quote | NOT READY | DAVID | READY | DAVID |
| T-shirt regulated prices | READY | ENGINEER | READY | ENGINEER |
| T-shirt isolated test quote | NOT READY | DAVID | NOT READY | DAVID |
| White T-shirt sample approval | NOT READY | DAVID | NOT READY | DAVID |
| Book shipping rates and quotes | READY | ENGINEER | READY | ENGINEER |
| Multi-book priority delivery terms | NOT READY | DAVID | NOT READY | DAVID |
| Draft Store multi-book priority hold | NOT READY | ENGINEER | NOT READY | ENGINEER |
| Draft Store standalone pricing and pending-rate labels | NOT READY | ENGINEER | NOT READY | ENGINEER |
| Draft Store marketing homepage containment | NOT READY | ENGINEER | NOT READY | ENGINEER |
| Locked returns text | READY | DAVID | READY | DAVID |
| All returns placements, including PR #3 legacy mirror | READY | ENGINEER | READY | ENGINEER |
| PR #3 gated Store behavior | READY | ENGINEER | READY | ENGINEER |
| PR #3 Book One and Book Two product pages | READY | ENGINEER | READY | ENGINEER |
| PR #2 final David test package | READY | ENGINEER | READY | ENGINEER |
| PR #2 engineering walkthrough | READY | ENGINEER | READY | ENGINEER |
| PR #2 authenticated payment and policy placements | READY | ENGINEER | READY | ENGINEER |
| PR #2 mobile shell at 320, 390 and 430 pixels | READY | ENGINEER | READY | ENGINEER |
| PR #2 full checks, restoration and preserve-production guard | READY | ENGINEER | READY | ENGINEER |
| Club signed-in acceptance walkthrough | NOT READY | DAVID | NOT READY | DAVID |
| Club merge decision | NOT READY | DAVID | NOT READY | DAVID |
| TLC 2 navy game panels | READY | ENGINEER | READY | ENGINEER |
| TLC 3 shared hero text | READY | ENGINEER | READY | ENGINEER |
| TLC 4 kid and Family Hub full-scroll | READY | ENGINEER | READY | ENGINEER |
| Club visual design standard | READY | ENGINEER | READY | ENGINEER |
| Published content rules | READY | ENGINEER | READY | ENGINEER |
| Production marketing copy and honesty | NOT READY | ENGINEER | NOT READY | ENGINEER |
| Payment presentation and disabled controls on both drafts | READY | ENGINEER | READY | ENGINEER |
| December 3 canonical checkpoint | READY | ENGINEER | READY | ENGINEER |
| Book One 100-copy physical inventory | NOT READY | DAVID | NOT READY | DAVID |
| Book One submitted print interior page count | READY | ENGINEER | READY | ENGINEER |
| Q2 Book One ASIN or Amazon listing URL | NOT READY | DAVID | NOT READY | DAVID |
| Q2 edition-specific KDP Bookshelf screenshots | NOT READY | DAVID | NOT READY | DAVID |
| Q2 100-copy order and shipment evidence | NOT READY | DAVID | NOT READY | DAVID |
| Stock Netlify Dev Blob conditional claim | READY | ENGINEER | READY | ENGINEER |
| Interrupted browser submission | READY | ENGINEER | READY | ENGINEER |
| Reviewed guard landing on draft PR #3 | NOT READY | ENGINEER | NOT READY | ENGINEER |
| Production and closed-session reconciliation | NOT READY | ENGINEER | NOT READY | ENGINEER |
| Dustin Courageous merchant account and VAR | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE |
| Guarded Store production runtime and secret destination | NOT READY | ENGINEER | NOT READY | ENGINEER |
| Secure production credential entry | NOT READY | DAVID | NOT READY | DAVID |
| Isolated sandbox startup and rehearsal | READY | ENGINEER | READY | ENGINEER |
| Authorized provider test-mode proof | NOT READY | ENGINEER | NOT READY | ENGINEER |
| Post-credential sandbox reconciliation | NOT READY | ENGINEER | NOT READY | ENGINEER |
| Post-credential production verification | NOT READY | ENGINEER | NOT READY | ENGINEER |
| Live-switch word, last | NOT READY | DAVID | NOT READY | DAVID |

## R20-2 engineer-owned NOT READY set

- Sitting C · Original order and subscription linkage
- Gift Box shipping and handling rate
- Draft Store multi-book priority hold
- Draft Store standalone pricing and pending-rate labels
- Draft Store marketing homepage containment
- Production marketing copy and honesty
- Reviewed guard landing on draft PR #3
- Production and closed-session reconciliation
- Guarded Store production runtime and secret destination
- Authorized provider test-mode proof
- Post-credential sandbox reconciliation
- Post-credential production verification
```
