Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · checkout `/workspace/work/r17-1` · branch `r17-1`.

# Round 17 foundation

**NOT READY FOR PRODUCTION because the site cannot take a payment.** The Round 17 opening Netlify deploy read returned `{"state":"ready","context":"production","branch":"main","commit_ref":"57b37be469569b909095172de0cd5bc392a755b8","available_functions":[],"required_functions":[],"required_edge_functions":[]}` for project `ef2fca5e-08b2-4c3d-960e-e5c2c4fad6be` and deploy `6aa23a457443fc00089deafe`. Both GitHub drafts are open and unmerged. [Production deploy][production]

[Verbatim Round 16 source annex][quotes] · [Gate-by-gate crosswalk][crosswalk] · [Round 17 command output][log]

## 1. GitHub opening state and the R16-5 head

`git ls-remote origin refs/heads/main refs/heads/build/adventure-club-app 'refs/heads/r16-*' 'refs/heads/codex/r16-*' '*round16*' refs/pull/2/head refs/pull/3/head` returned:

```text
29301138b40644a9f38973048834c656b497b1a9	refs/heads/build/adventure-club-app
57b37be469569b909095172de0cd5bc392a755b8	refs/heads/main
8cc2e58742d5f4a82d6e6027be0fc9fe9177fd3a	refs/heads/r16-1
75b0dec049b709110b9ef3a6bc900a7aeea9dae8	refs/heads/r16-2
6ffeb688c446b28bf91e27d33d014b217aa427cb	refs/heads/r16-3
41448a4257ec6515f2d4c721b769134fa607720f	refs/heads/r16-4
ad81037f701d3c5c2ba9e2e58591423212f36d88	refs/heads/r16-5
ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2	refs/pull/2/head
e880e9da5fc385eea378bc6c108d10d1fad89d20	refs/pull/3/head
```

GitHub `get_pr_info` selected response fields:

```json
{"number":2,"state":"open","draft":true,"merged":false,"base":"build/adventure-club-app","base_sha":"29301138b40644a9f38973048834c656b497b1a9","head":"handoff/02-club-merge-readiness","head_sha":"ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2"}
{"number":3,"state":"open","draft":true,"merged":false,"base":"main","base_sha":"57b37be469569b909095172de0cd5bc392a755b8","head":"work/dustin-store-preview","head_sha":"e880e9da5fc385eea378bc6c108d10d1fad89d20"}
```

The main and both PR head comparisons match the Round 15 finish. The Club base and five named Round 16 commit IDs match. The targeted Round 16 ref scan found exactly the five named refs. [PR #2][pr2] · [PR #3][pr3] · [Ref output][log]

**R16-5 PUSH RULE finding — historical sweep absence, current delivery verified.** The supplied finish record says the sweep “did NOT find an r16-5 branch”. Current GitHub returned `ad81037f701d3c5c2ba9e2e58591423212f36d88 refs/heads/r16-5`. The direct GitHub `fetch_commit(ad81037)` response returned the [full commit URL][r16-5-commit], and `git for-each-ref --contains ad81037 refs/remotes/origin` returned `refs/remotes/origin/r16-5`. The targeted scan returned no `codex/r16-5` or other Round 16 consolidation ref. The published branch at this SHA contains the inventory, closing statement and complete David list in `docs/launch/2026-11-30-round16-launch-gate-inventory.md` and the supporting evidence in `docs/audits/round16-r16-5/README.md`. Exact publication time relative to the finish sweep is **NOT ESTABLISHED**. [Committed inventory and closing record][r16-5-gates] · [Committed verification][r16-5-audit]

## 2. Round 16 task record and five closes

The supplied bundle's DT finish excerpt records task `6b0dc8d5-3f90-83e9-854a-379358a9403b` as submitted 13:04 CST and finished 13:26 CST, with “worked 20m 56s, 6 subagents done”. It says “The round's verdict was NOT READY FOR PRODUCTION; the site still cannot take a payment” and “provider-backed testing still needs the authorized NMI sandbox inputs.” The task-final transcript was unavailable from the supplied attachment, accessible workspace intake and committed records. **NAMED RECORD GAP — R16-1 through R16-5 original task-final handoff wording and any task-final-only remainders, NOT ESTABLISHED, ENGINEER R17-1 owns historical retrieval when the original transcript is available.** The committed handoff wording and the scope of its evidence follow. [Intake read-back][log] · [Verbatim committed closes][quotes]

| Handoff | Verbatim committed close and scope |
| --- | --- |
| R16-1 | “MODE B — A authorized sandbox account, B approved scenarios and C linked-renewal method are NOT LANDED.” “NOT READY FOR PRODUCTION. The site cannot take a payment.” The pack, ordered status, per-case evidence and the named ENGINEER live-only remainder are quoted in the annex. [Activation close][r16-1-activation] |
| R16-2 | “The site cannot take a payment.” “Executed verification was an isolated loopback rehearsal.” Both risk closes, cross-session reconciliation and the guard landing seam are quoted in the annex. [Idempotency close][r16-2] |
| R16-3 | “PR #2 stands DAVID-TEST-READY at `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2` on the documented exact-checkout route.” “The site cannot take a payment. Club merge HOLD.” Store exact-candidate build, returns, TLC, books and every R15-4 remainder are quoted in the annex. [Club and Store close][r16-3] |
| R16-4 | “STANDING VERIFIED-ARMED for Thursday, December 3, 2026 at 11:59 p.m. Central.” “Book One items not found. Physical count blank.” Q2, checkpoint actions and every listing gap are quoted in the annex. [Canonical checkpoint][checkpoint] |
| R16-5 | “NOT READY FOR PRODUCTION because the site cannot take a payment.” All 72 rows, each unmet gate and its single owner, and the complete David list are quoted in the annex. [Closing statement][r16-5-gates] |

## 3. R16-1 foundation, Activation Input Pack and configuration

The R16-1 foundation was last written at `e590e46cc3fc53014aa67d61d3f713db237a3a97` in `docs/launch/2026-11-30-round16-foundation.md`. The 20-entry pack was last written on `r16-1` at `8cc2e58742d5f4a82d6e6027be0fc9fe9177fd3a` in `docs/launch/2026-11-30-round16-activation-input-pack.md`. The annex quotes the whole foundation and the pack's rows, each David sitting, the ordered actions and expected evidence, merchandise and live-only sections. Exact-field comparison against the R16-5 David list returned `20/20 fields, owners, destinations and landing states match. Additional entries: 0.` [R16-1 foundation][r16-1-foundation] · [R16-1 pack][r16-1-pack] · [Annex][quotes] · [Comparison][log]

| Pack entry or group | Configuration agreement and named boundary |
| --- | --- |
| A · Sale and recurring capability | On `r16-1` and `r16-2`, `scripts/store-functions/store-preview/nmi.mjs:66–91` constructs `/payments/sale` and `/subscriptions`. This establishes the calling code. Merchant authorization remains an operational dependency with no app environment field. |
| A · Merchant ID, private API key, public tokenization key | `r16-1` and `r16-2` `nmi.mjs:27–42` read the three exact sandbox names. On `r16-1` the private key goes to the fixed `https://sandbox.nmi.com/api/v5` adapter. `index.mjs:10–22` filters the gateway out of the GET response, and `scripts/store-preview/store.mjs` reads `payment.tokenizationKey`. All three names agree with the isolated Functions destination. |
| A · Hosted namespace and redemption | The committed pinned SDK source scan reports `secure.nmi.com/token/inline.php`, `secure.nmi.com/token/api/create` and `secure.nmi.com/token/api/lookup`. NMI REST uses the fixed sandbox origin above. Merchant confirmation of same-account test issuance and redemption is **NOT LANDED**. [R16-1 code walk][r16-1-activation] |
| B · SKU, first-charge, renewal, price-validation, decline and duplicate approvals | The normal `/api/store-preview` Function parses `paymentToken`, sets server prices and takes the original order through `order_details.order_id`. The named SKU and scenario approvals, merchant outcome methods and the lookup actor, results and mapping are operational QA-plan and approved account inputs. They use no separate app environment fields. The Gift Box and shirt test quotes have their own already-named fields in `shipping.mjs:13–18`. |
| C · First-Sale fields and original linkage | `nmi.mjs:66–109` supplies the named schedule, amount, token and order correlation, then reads a distinct `transaction_id` and subscription `id`. The code can build this request and inspect those references. Independent renewal operation, returned provider fields, operator access and account-authorized lookup are operational inputs. They have no app environment fields. The local linkage record awaits a first authorized charge. |
| Engineer configuration and production fields | `DC_NMI_SANDBOX_ENABLED` and Netlify's `NETLIFY_DEV` marker are both already named in the pack. `DC_NMI_LIVE` and the three production account field names appear in the live-only pack sequence and dormant helper. At `r16-1`, `git grep -n -F createLiveNmiGateway ...` returned only the definition. Neither the production secret destination nor approved public production caller is wired on the checked line. |
| Branch boundary | GitHub PR #3 and `r16-3` have the live-helper and shipping names, and the sandbox fields appear only on `r16-1` and `r16-2`. PR #2's checked Club runtime and Supabase tree, plus the `r16-4` and `r16-5` roots queried, returned no matching payment field names. The pack applies to its isolated Store successor, and the draft PR #3 sandbox caller landing remains an ENGINEER gate. No extra payment field was found in the checked source. [Names and exit statuses][log] |

The Round 15 deployed-endpoint observation survives in the original qualification carried by R16-1: “no valid payment endpoint (Stripe 400/404, no PayPal on cart, no Stripe webhook on cart)”. Exact endpoint paths, individual status assignments, handoff attribution and task-final remainder wording are **NOT ESTABLISHED**. The Round 17 NMI test path stays under Eagle Vision Payments. [R16-1 foundation §4][r16-1-foundation]

## 4. Mode and per-step closing states

The R16-1 activation close begins: “MODE B — A authorized sandbox account, B approved scenarios and C linked-renewal method are NOT LANDED. The current isolated runtime and the eligible loopback rehearsal passed.” DT's supplied finish excerpt says “provider-backed testing still needs the authorized NMI sandbox inputs.” The two statements agree. The annex quotes the exact states of steps 0, 1, 2, 3, 4, 5, 6a, 6b, 6c and 7 with their evidence, including the code walk and engineer-side build-out. [Activation record][r16-1-activation] · [Verbatim execution record][quotes]

R16-1 wrote “No provider step stands PROVEN IN TEST MODE.” The no-input stock CLI read-back reached `sandbox_unavailable`; the positive configured preflight output used a read-only fixture. Its verification found the guarded production helper dormant and one ENGINEER live-only remainder for caller, durable recovery and reconciliation, fulfillment, Club access and renewal integration and the secure config destination. The R16-1 runtime code walk separately records the ENGINEER seam for reconciling previously held multi-book priority attempts before joining its activation and R16-3 shipping lines. [One-pass close and walk][r16-1-activation]

## 5. Landing and Q2 arrival

The Round 16 presence log and current process field-presence read both returned ABSENT for the three A environment fields. This is a presence-only read at the available local boundary. B and C approvals, merchant authority and the production account depend on the cited operational records. The available workspace intake had one Round 17 bundle and no new supply records. R17-3 owns verification at execution. [Round 16 presence output][r16-1-opening] · [Round 17 read-back][log]

- **A · Authorized NMI sandbox account — NOT LANDED.** All five pack entries remain NOT LANDED in the committed pack and available evidence. The three isolated Functions account field names are `DC_NMI_SANDBOX_MERCHANT_ID`, `DC_NMI_SANDBOX_PRIVATE_API_KEY` and `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY`. Account authority and hosted-namespace compatibility remain MERCHANT SIDE evidence. [Pack sitting A][r16-1-pack]
- **B · Approved payment scenarios — NOT LANDED.** All ten entries remain NOT LANDED. The available record contains no delivered QA-plan approvals, authorized provider methods or permitted lookup evidence. [Pack sitting B][r16-1-pack]
- **C · Linked-renewal method — NOT LANDED.** First Sale contract, renewal operation and lookup, field mapping and any required operator access remain NOT LANDED. The fifth row, original order and subscription linkage, is “PENDING FIRST AUTHORIZED CHARGE”. [Pack sitting C][r16-1-pack]
- **Production merchant account and VAR — NOT LANDED.** The live-only sequence says “**NOT LANDED.** The app exposes no VAR field.” No setup evidence was supplied. The separately gated live credential names are `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY` and `DC_NMI_PUBLIC_TOKENIZATION_KEY`. [Live-only sequence][r16-1-pack]
- **Q2 — no Round 16 arrival in the canonical record.** R16-4 wrote “Round 16 has entered zero Q2 records.” The three pending items are the edition-matched ASIN/Amazon URL, KDP Bookshelf screenshots and 100-copy order/shipment confirmation. [R16-4 intake][checkpoint]

## 6. Duplicate submission

R16-2 wrote “Stock Netlify Dev Blob conditional claim — DIAGNOSED-AND-FIXED for the isolated sandbox caller.” The independent review says “The stock implementation checked record absence and later renamed a new file.” R16-2's `803bb1e` uses an exclusive filesystem link for the normalized checkout ID and binds immutable claim and result using the ETag. The activation equivalent is `b195709`. [R16-2 exact risk and mechanism][r16-2]

R16-2 wrote “Interrupted browser submission — DIAGNOSED-AND-FIXED for the same browser session.” The committed code diagnosis “The former code saved the request ID before dispatch and saved the review hold only after an uncertain network result” is the established source. The exact independent-review wording is **NOT ESTABLISHED**. R16-2's `dd61e66` persists the review and ID before dispatch, stops when persistence fails, and restores the held cart on reload. The activation equivalent is `613a87a`. The cross-session recovery and production ledger remain ENGINEER-owned. [R16-2 exact risk, proof and seam][r16-2]

The supplied DT finish text records “8 identical Club submissions produced one 201 and seven 409s, and a replay returned 200 with the original records” and states “LOCAL FIXTURE ONLY.” The committed R16-2 report records one HTTP 201, seven HTTP 409 `test_payment_pending` responses, HTTP 200 replay with the same order and subscription, and `{"claims":1,"orders":1,"subscriptions":1,"fixtureSubscriptions":1,"dispatches":1}`. It also shows blocked storage `checkout POST=0; adapter calls=0` and `tests 31`, `pass 31`, `fail 0`, `skipped 0`. This is isolated loopback and local fixture rehearsal evidence. Real duplicate proof remains PACK-GATED A/B, with C required to prove independent paid Club renewal. [Executed R16-2 evidence][r16-2] · [Mode B close][r16-1-activation]

Ancestry read-back returned exit 0 for both commits on each respective line and exit 1 for the R16-2 guard commits on the unchanged PR #3 head. R16-3's shipping/held-cart commits likewise live on its isolated successor. R17-2 owns the ENGINEER guard and Store landing plus deployed reconciliation gates. [Ancestry output][log]

## 7. PR #2 closing state

R16-3 closed `DAVID-TEST-READY` on the documented exact-checkout route at `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2`. Its hosted probe reported HTTP 403 from the available environment and its exact local fallback reported HTTP 200. The annex quotes every per-step synthetic walkthrough result, all three authenticated returns placements, Family Settings and unauthenticated signup tiers, the full build, restore and production-preservation check. The R16-5 independent spots and holds are quoted beside them. [Club engineering evidence][r16-3] · [Independent closing evidence][r16-5-audit] · [Verbatim steps and per-item sources][quotes]

- `git log -1 --format=%H` and `git show ... | sha256sum` verified the exact package `docs/audits/round6-r6-2/DAVID_TEST.md`, last change `0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3`, with file SHA-256 `ca45430595337d301280be0d871410b6fe1eb5a52cdbf14d18d3a6160fb44e7b`. [Test package][club-package] · [Read-back][log]
- R16-3 quoted `ℹ tests 348`, `ℹ pass 348`, `ℹ fail 0`, `ℹ skipped 0`, `Edge Function syntax exit 0`, and reported 14 SQL suites, 94 Auth/PostgREST checks and `RESTORE=0`, `AUTH_POSTGREST=0`, `VERIFY=0`, `STOP=0`. The two Netlify configurations reported production ignore exit 0 and production Club build attempt exit 1. [Exact engineering output][r16-3]
- DAVID owns the account-specific signed-in desktop and phone acceptance, including the protected publication. DAVID then owns the separate merge word. Club merge remains HELD. R17-4 owns the two-step Round 17 statement. [R16-5 David list][r16-5-gates]

## 8. PR #3, returns, TLC and books

R16-3's isolated Store code ended at `0fa583e02c2ba841ecbe088e983a7b55a384e3b0` from the authoritative PR #3 head `e880e9da5fc385eea378bc6c108d10d1fad89d20`. The committed Store close quotes `ℹ tests 29`, `ℹ pass 29`, `ℹ fail 0`, `ℹ skipped 0` with eight synthetic gated 201 saves and eight 200 replays, original orders and zero charge. The R16-5 independent record found the exact PR #3 still returned HTTP 201 and 2998 cents for two priority books, and still measured 434 document pixels at a 390px viewport. R16-3's isolated candidate returned HTTP 400 for that priority request and measured 390/390. The remediation scope stays on the isolated R16-3 branch. [Store test and closure][r16-3-store] · [R16-5 evidence][r16-5-gates]

- **Returns and legacy mirror.** R16-3 wrote “Store legacy mirror CLOSED, re-verified.” The landing `02c141852c5d71665feffe0e977dd1546efb9b42` is an ancestor of the exact Store draft. The annex quotes each of the six Club and eight Store insertion points individually, including both root/legacy HTML pairs, the generated policy page, API, review, receipt and saved records. R16-5's independent per-insertion scope is also quoted. [Per-insertion quotations][quotes] · [Legacy landing][legacy] · [Ancestry output][log]
- **TLC 3.** “TLC 3 CLOSED, re-verified.” Shared Club template fix `c06b8f68c7f23d030444ff4aa373dc83b08f8aef` is an ancestor of PR #2. “The seven shared story heroes show ‘NO FEAR HERE!’ in full. Activities Center keeps its distinct approved ‘ADVENTURE AWAITS!’ banner.” The source links both widths' screenshots per surface. [R16-3 screenshots and evidence][r16-3]
- **TLC 4.** “TLC 4 CLOSED for the fixture surfaces.” `docs/audits/round16-r16-3/club/scroll-results.md` at `6ffeb688c446b28bf91e27d33d014b217aa427cb` records “42 measured; zero document overflow, uncaught browser errors or console errors” at each of four widths. Synthetic reader modal coverage was exercised separately. The protected publication and the signed-in account remain in DAVID's walkthrough. [TLC 4 matrix][r16-3-scroll] · [Quoted per-surface results][quotes]
- **Book One and Book Two pages.** “Store Book One CLOSED.” “Store Book Two CLOSED for the release-update surface.” The annex preserves page-by-page copy, prices, schedule, navy styling, update-only scope for Book Two and desktop/phone screenshot references. [Book page evidence][r16-3-store]
- **R15-4 carry.** The annex quotes all nine dispositions: fictional parent checkout and hosted Club, raw/legacy paperback price literals, Gift Box and Gear display and pending quote, single-book priority guard, prior held attempts, home geometry, Main copy, Amazon/KDP and physical inventory, and payment and duplicate proof. The original main CTA copy remains ENGINEER-owned for a separately authorized release. [R16-3 remainder dispositions][r16-3]
- **Book One page count.** R16-3 wrote “CLOSED, re-verified. The submitted print interior contains **39 pages**. The digital reader order contains **40 images**, including a separate front cover.” Source record `2840e83ab26a2fc80cf62675dc9af32c7cc2f838` says “Source PDF: 39 pages” and “Final reader order has 40 pages: cover plus source PDF pages 1 through 39, unchanged.” The older 37-page proof was superseded. The cited go-live list's “interior at 40 pages” conflicts with the authoritative count. The original go-live list itself remains a DAVID supply gap. The annex quotes each historical record and its disposition. [R16-3 page-count closure][page-count] · [Authoritative source record][master]

## 9. December 3 checkpoint and Amazon/KDP

The canonical checkpoint is `docs/launch/2026-11-29-round7-book-one-checkpoint.md` on `r16-4` at `41448a4257ec6515f2d4c721b769134fa607720f`. R16-4 wrote “STANDING VERIFIED-ARMED for Thursday, December 3, 2026 at 11:59 p.m. Central” and “Book One items not found. Physical count blank.” The annex quotes all eight intake fields and all four outcome fields individually, the deadline flags, the inventory trigger, exact verification output and both launch contingencies. It links to the authoritative intake for any eventual update. [Canonical checkpoint and read-back][checkpoint] · [Field-by-field quotation][quotes]

R16-4 states DAVID supplies order/shipment evidence and confirms physical receipt. ENGINEER verifies edition and quantities, files the evidence, updates the eight fields in the canonical intake and records the outcome in its log. The actual count of at least 100 clears the on-hand claim and related fulfillment hold. Below 100 records `Book One inventory shortfall`. Missing evidence or physical count at the deadline records `Book One inventory unconfirmed`. The seven other intake cells can be entered as their ordering, shipment and delivery stages are evidenced. Checkout activation follows its own gates. [Closing actions][checkpoint]

R16-4's listing scan reported no matching Amazon URL or populated ASIN over its accessible refs and intake. Round 17's tracked-text scan across main, both draft heads and the five Round 16 branches returned `exit=1 (no matching tracked text)`, and same-head Store source read back `article.dataset.amazonUrl = ''`. R16-4 quotes “Official submitted print master” and “submitted for final publication”. Actual listing identity, public orderability and KDP publication and print acceptance remain unestablished. [Listing scan and Store field][log] · [R16-4 listing record][checkpoint]

R16-4 names three DAVID supply gaps verbatim in the annex: “listing identity and public URL”, “publication and public orderability”, and “print-configuration acceptance”. Edition-specific supply goes into the existing checkpoint. [Amazon / KDP gaps][checkpoint] · [Exact quotations][quotes]

## 10. Gate count and closing list

R16-5's `ad81037` inventory directly records 72 gates, 28 READY and 44 NOT READY. The closing statement names all 44 unmet gates and their owners. The actionable David list preserves the 20 A/B/C entries, live-only merchant setup and credential route, separate Gift Box rate and isolated quotes, optional multi-book priority if wanted, white sample, adult Club acceptance and separate merge word, all Q2 supply and physical count, and the live-switch word last. The verbatim annex preserves all 72 gates with their verdicts and owners, the full closing statement and the full list. [Inventory and David list][r16-5-gates] · [Verbatim record][quotes]

- **Split, net +1 READY:** `Store and Family Settings monthly prices` became `Store Club tiers` and `Family Settings monthly prices`. `Club signup monthly prices` already existed in Round 15 and matches by name.
- **Split, net +1 READY:** `PR #2 engineer walkthrough and authenticated placements` became `PR #2 engineering walkthrough` and `PR #2 authenticated payment and policy placements`.
- **Added, READY:** `Stock Netlify Dev Blob conditional claim`.
- **Added, READY:** `Interrupted browser submission`.
- **Added, NOT READY · ENGINEER:** `Reviewed guard landing on draft PR #3`.
- **Added, NOT READY · ENGINEER:** `Production and closed-session reconciliation`.

The executed crosswalk showed `66 + 2 split children + 4 additions = 72; no retired, merged, ownerless, verdict or owner changes`. The 44 NOT READY owners are `ENGINEER=11 DAVID=25 MERCHANT SIDE=8`. No count correction is required. The crosswalk contains every original row, exact successor label, disposition, Round 16 verdict and owner, followed by the exact ENGINEER set. [Complete crosswalk][crosswalk] · [Quoted check output][log]

[quotes]: ../audits/round17-r17-1/prior-round-quotations.md
[crosswalk]: ../audits/round17-r17-1/gate-crosswalk.md
[log]: ../audits/round17-r17-1/read-back.log
[production]: https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe
[pr2]: https://github.com/eaglevisiondigital/dustincourageous/pull/2
[pr3]: https://github.com/eaglevisiondigital/dustincourageous/pull/3
[r16-1-foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/e590e46cc3fc53014aa67d61d3f713db237a3a97/docs/launch/2026-11-30-round16-foundation.md
[r16-1-activation]: https://github.com/eaglevisiondigital/dustincourageous/blob/8cc2e58742d5f4a82d6e6027be0fc9fe9177fd3a/docs/launch/2026-11-30-round16-nmi-activation.md
[r16-1-pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/8cc2e58742d5f4a82d6e6027be0fc9fe9177fd3a/docs/launch/2026-11-30-round16-activation-input-pack.md
[r16-1-opening]: https://github.com/eaglevisiondigital/dustincourageous/blob/e590e46cc3fc53014aa67d61d3f713db237a3a97/docs/audits/round16-r16-1/opening.log
[r16-2]: https://github.com/eaglevisiondigital/dustincourageous/blob/75b0dec049b709110b9ef3a6bc900a7aeea9dae8/docs/audits/round16-r16-2/README.md
[r16-3]: https://github.com/eaglevisiondigital/dustincourageous/blob/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/README.md
[r16-3-store]: https://github.com/eaglevisiondigital/dustincourageous/blob/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/store/README.md
[r16-3-scroll]: https://github.com/eaglevisiondigital/dustincourageous/blob/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/club/scroll-results.md
[checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/41448a4257ec6515f2d4c721b769134fa607720f/docs/launch/2026-11-29-round7-book-one-checkpoint.md
[r16-5-commit]: https://github.com/eaglevisiondigital/dustincourageous/commit/ad81037f701d3c5c2ba9e2e58591423212f36d88
[r16-5-gates]: https://github.com/eaglevisiondigital/dustincourageous/blob/ad81037f701d3c5c2ba9e2e58591423212f36d88/docs/launch/2026-11-30-round16-launch-gate-inventory.md
[r16-5-audit]: https://github.com/eaglevisiondigital/dustincourageous/blob/ad81037f701d3c5c2ba9e2e58591423212f36d88/docs/audits/round16-r16-5/README.md
[club-package]: https://github.com/eaglevisiondigital/dustincourageous/blob/ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2/docs/audits/round6-r6-2/DAVID_TEST.md
[legacy]: https://github.com/eaglevisiondigital/dustincourageous/commit/02c141852c5d71665feffe0e977dd1546efb9b42
[page-count]: https://github.com/eaglevisiondigital/dustincourageous/blob/c173cde6e382ff7629c90d8f401264c82b672dbd/docs/audits/round16-r16-3/book-one-page-count.md
[master]: https://github.com/eaglevisiondigital/dustincourageous/blob/2840e83ab26a2fc80cf62675dc9af32c7cc2f838/docs/book1/DIGITAL_EDITION_V04_SOURCE_PREPARATION.md
