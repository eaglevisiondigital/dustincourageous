# Round 17 committed quotations

Complete source text follows each original GitHub link, except the canonical checkpoint excerpt is limited to its Round 16 verification. Each quoted command or test in these blocks belongs to the handoff that wrote it.

## foundation

[docs/launch/2026-11-30-round17-foundation.md](https://github.com/eaglevisiondigital/dustincourageous/blob/bebe6bb813fde23782d4a65fdfd5a8c3221a82a0/docs/launch/2026-11-30-round17-foundation.md) at `bebe6bb813fde23782d4a65fdfd5a8c3221a82a0`.

````text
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
````

## crosswalk

[docs/audits/round17-r17-1/gate-crosswalk.md](https://github.com/eaglevisiondigital/dustincourageous/blob/bebe6bb813fde23782d4a65fdfd5a8c3221a82a0/docs/audits/round17-r17-1/gate-crosswalk.md) at `bebe6bb813fde23782d4a65fdfd5a8c3221a82a0`.

````text
# Round 15 to Round 16 gate crosswalk

Round 15 names and owners come from the recovered R15-5 inventory at `bff1a5f33dfb67a56f8d81e6b08795e5bab1871a` as established by R16-1. The 20 A/B/C rows use the prior sitting and exact field name as their key. Round 16 names and row evidence come from the R16-5 inventory at `ad81037f701d3c5c2ba9e2e58591423212f36d88`.

| Round 15 gate | Round 16 gate | Disposition | R16 verdict | R16 owner |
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

The two splits each add one READY row. The four added gates contribute two READY and two NOT READY rows. No rows retired or merged. Every original row mapped, its carried verdict and owner matched, and every Round 16 owner is named.

| Round | Total | READY | NOT READY |
| --- | --- | --- | --- |
| 15 | 66 | 24 | 42 |
| 16 | 72 | 28 | 44 |

### Engineer-owned NOT READY gates

- Sitting C · Original order and subscription linkage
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
````

## engineer

[docs/audits/round17-r17-2/README.md](https://github.com/eaglevisiondigital/dustincourageous/blob/dd7febaac3d5f3e185cc13a98ad42a519a31922e/docs/audits/round17-r17-2/README.md) at `dd7febaac3d5f3e185cc13a98ad42a519a31922e`.

````text
Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · checkout `/workspace/work/r17-2`.

# R17-2 engineer-owned launch gates

**The site cannot take a payment.** R17-2 executed the Store candidate in an isolated browser/Function loopback with zero NMI calls. The isolated Function returned HTTP 404 when given the production context. Production still points to the marketing `main` head `57b37be469569b909095172de0cd5bc392a755b8`, and PR #3 remains open, draft and unmerged at `e880e9da5fc385eea378bc6c108d10d1fad89d20`. [Execution](rehearsal.log) · [GitHub read-back](source.log)

## Gate set and closing forms

I independently enumerated `NOT READY | ENGINEER` rows from the committed R16-5 inventory at `ad81037f701d3c5c2ba9e2e58591423212f36d88`. R17-1's verified foundation reconciles 66 to 72 and yields the same 11 gates with zero ownerless rows. The R16 states and cited evidence below are carried in the original words. [R16 inventory][r16] · [R17-1 foundation][r17f] · [Gate crosswalk][cross]

**11 gates in set · 0 READY · 11 DIAGNOSED-AND-OWNED · 0 NAMED RECORD GAPS.** Four Store gates have candidate proof and a remaining engineer landing step on the selected draft PR #3 line. The three provider execution or linkage gates retain the original ENGINEER owner and depend on existing named David and merchant entries in R17-3's pack. R17-2 found no additional pack entry. [R17-3 pack][r17pack]

| Exact R16 inventory gate | R16 closing state and evidence | R17 closing form, evidence and landing |
| --- | --- | --- |
| Sitting C · Original order and subscription linkage | **NOT READY · ENGINEER.** PENDING FIRST AUTHORIZED CHARGE. Complete the named entry at Isolated local order ledger and permitted provider lookup, with references redacted in the evidence. [Activation Input Pack][pack] | **DIAGNOSED-AND-OWNED.** The rehearsal persisted distinct first-transaction, subscription and linked fixture-renewal references for each tier. Actual first-Sale and renewal linkage remains PACK-GATED A/B/C. ENGINEER R17-3 owns the comparison after the authorized first charge and independent lookup become available. Match original order and subscription IDs to the actual first transaction and distinct renewal reference, amount, outcome and time in the isolated evidence. [Rehearsal](rehearsal.log) · [Activation close][r17a] |
| Draft Store multi-book priority hold | **NOT READY · ENGINEER.** ENGINEER R16-3 fixed the selector and server validation in e6aa017a, then held restored unsupported test reviews in 0fa583e on the isolated candidate. Exact PR #3 still returned HTTP 201 and 2998 cents for two priority books. Land the corrected quote and reconcile saved activation attempts when combining the Store and sandbox lines. The independent R16-3 recheck returned HTTP 400 with “Priority shipping is available only when the cart contains one book.” [Exact draft spot][store] · [R16-3][r3] | **DIAGNOSED-AND-OWNED.** The old server priced two priority books and the old selector allowed it. The combined candidate rejects new multi-book priority at validation, keeps $15.98 standard for two, and reads a historic multi-book result by original ID without a dispatch or a record change. ENGINEER Store landing must bring the verified combined candidate onto the chosen draft PR #3 line and repeat these checks there. [Legacy and parity evidence](rehearsal.log) · [Exact PR #3 baseline](priority-baseline.log) |
| Draft Store standalone pricing and pending-rate labels | **NOT READY · ENGINEER.** ENGINEER R16-3 corrected standalone display parity on the isolated candidate in e033feba. Carry those labels onto the selected Store draft line before launch. [R16-3][r3] | **DIAGNOSED-AND-OWNED.** Standalone pages omitted the approved amounts and pending quote state. The Store build and legacy mirror now show the approved amounts and quote hold. ENGINEER Store landing must carry the combined candidate and recheck both page trees on the chosen draft PR #3 line. DAVID owns the independent Gift Box rate in its original gate. [Rendered labels](rehearsal.log) |
| Draft Store marketing homepage containment | **NOT READY · ENGINEER.** ENGINEER R16-3 contained the marketing grid on the isolated candidate in e033feba. The exact PR #3 homepage stayed at 390 viewport and 434 document pixels. Carry the correction to the chosen Store draft line. The independent R16-3 recheck returned 390/390. [Exact draft spot][store] · [R16-3][r3] | **DIAGNOSED-AND-OWNED.** The homepage grid and form could overflow the 390-pixel viewport. The ported CSS contains both page trees at all four tested widths. ENGINEER Store landing must carry the combined candidate to the chosen draft PR #3 line and run the width and form checks on its new exact head. [Root phone screenshot](screenshots/root-home-form-390.png) · [Legacy mirror phone screenshot](screenshots/legacy-home-form-390.png) · [Width output](rehearsal.log) |
| Production marketing copy and honesty | **NOT READY · ENGINEER.** Carry the corrected draft copy into an authorized marketing release. Main still contains the Pre-Order Now label despite the payment hold. [Production source read-back][static] · [R16-3][r3] | **DIAGNOSED-AND-OWNED.** The existing production source still has “Pre-Order Now” in 25 HTML files. The candidate homepage and mirror show “Get Pre-Order Updates”; the source check found zero old exact labels on this branch. ENGINEER marketing release owns landing the corrected marketing copy into an authorized marketing release and reading back its deployed page text. [Source](source.log) · [Browser](rehearsal.log) |
| Reviewed guard landing on draft PR #3 | **NOT READY · ENGINEER.** Land the isolated activation prerequisites and both proven guards onto the selected Store candidate after preserving held-review identity and reconciling legacy priority submissions. [R16-2 proof][r2] · [R16-1 activation][activation] | **DIAGNOSED-AND-OWNED.** The selected PR #3 draft still precedes the reviewed atomic claim and browser hold. R17-2 has the Store-based duplicate safeguards, single-book priority, read-only historic reconciliation and preserved held identity in one tested candidate. ENGINEER Store and activation integration owns landing this combined change on the selected draft PR #3 line and carrying the equivalent R17-2 change to the activation candidate. Run duplicate, same-ID replay, restored priority and record read-back on the resulting exact heads. [R16-2 risk evidence][r2] · [R17 combined execution](rehearsal.log) · [Draft state](source.log) |
| Production and closed-session reconciliation | **NOT READY · ENGINEER.** Establish transactional deployed order storage and authorized same-checkout recovery in future cross-session and ambiguous provider outcomes. [R16-2 proof][r2] · [R16-1 activation][activation] | **DIAGNOSED-AND-OWNED.** The atomic filesystem ledger is private to an isolated sandbox runtime and sessionStorage holds only the same browser session. A persisted historic sandbox record remains held for reconciliation. ENGINEER production reconciliation owns implementing transactional deployed claims and authoritative same-checkout recovery across fresh browser sessions, then proving that a deployed worker and an authenticated operator resolve the same original ID against the authorized provider lookup without a second dispatch. The authorized lookup is already a pack entry. [R16-2 boundary][r2] · [R17 held read](rehearsal.log) |
| Guarded Store production runtime and secret destination | **NOT READY · ENGINEER.** Wire the approved public Store and Club buyer caller to the guarded production NMI helper, durable paid-order recovery, authenticated reconciliation, fulfillment, entitlement and renewal-event integrations. Prepare the approved production Functions secret route. [R16-1 live-path evidence][activation] | **DIAGNOSED-AND-OWNED.** The real production helper has one non-test source match (its definition) and the default caller returned production HTTP 404. There is no approved production caller or Functions secret destination established on this line. ENGINEER production integration owns establishing the approved buyer route and Functions destination with the production release design and then wiring server-owned checkout amounts through the guarded helper, transactional recovery and authenticated reconciliation. Connect confirmed paid fulfillment, Club entitlement and approved verified renewal events. Preserve production holds through the verified test sequence and subsequent authorization. [Source](source.log) · [HTTP boundaries](rehearsal.log) · [Activation close][r17a] |
| Authorized provider test-mode proof | **NOT READY · ENGINEER.** Run the approved account and scenarios through the ordinary candidate checkout after the relevant A/B/C entries and product quotes land. Reconcile the actual NMI outcomes. [R16-1 activation][activation] | **DIAGNOSED-AND-OWNED.** The ordinary isolated caller completed the loopback rehearsal with `actual NMI calls=0`. ENGINEER R17-3 owns the actual authorized sandbox browser and Function run with ledger/provider reconciliation once A/B/C and the applicable merchandise quotes land. [Activation close][r17a] · [Combined loopback](rehearsal.log) |
| Post-credential sandbox reconciliation | **NOT READY · ENGINEER.** Compare isolated Functions, browser, ledger, approved provider lookup and linked renewal evidence for each permitted test, then terminate the isolated secret session. [R16-1 activation][activation] | **DIAGNOSED-AND-OWNED.** Genuine external account, approved methods and authoritative test lookup are pending. ENGINEER R17-3 owns reconciling each tested browser, Function, local ledger, authorized provider result and applicable linked renewal after secure entry, then ending the isolated session. [Activation close][r17a] · [Combined loopback](rehearsal.log) |
| Post-credential production verification | **NOT READY · ENGINEER.** Verify secure field presence, guarded routing, durable order reconciliation, paid fulfillment, Club access and renewal safeguards before David’s live-switch word. [R16-1 live-path evidence][activation] | **DIAGNOSED-AND-OWNED.** The production buyer path is held and the sequence is awaiting production runtime, approved secret destination, merchant setup and DAVID secure entry. ENGINEER production activation owns verifying secure field presence, guarded routing, order reconciliation, paid-fulfillment safeguards, Club access and renewal safeguards after those prerequisites. DAVID retains the live-switch authorization at the end of the sequence. [Source](source.log) · [Activation close][r17a] |

## Store commits and execution evidence

The executed code pin is `0843ea4e5c0915d8c6c849d4d1df38d4d7f33f04`. It descends from true PR #3 via the Store-based Round 16 candidate at `75b0dec049b709110b9ef3a6bc900a7aeea9dae8`. The original Store-successor safeguards remain at `803bb1e` (atomic disk claim) and `dd61e66` (persist browser hold before dispatch). The activation candidate carried their equivalents as `b195709` and `613a87a`; R17-3 independently verified its activation line. [Source and GitHub read-back](source.log) · [R16-2 risk proof][r2] · [R17-3 activation close][r17a]

- `58fb69a4b71fff2fedad4f77bbdf3f9a53066c95` brings the standalone labels and responsive CSS onto the combined Store candidate from `e033feb`. The root and legacy versions are in `index.html`, `gear.html`, `gift-box.html`, `books.html`, `assets/css/styles.css` and the respective mirror paths. At 390px the R16 exact draft log says `FAIL marketing homepage containment {"viewport":390,"document":434}`. The combined candidate returned `320/320`, `390/390`, `430/430` and `1440/1440` for each homepage with the Club form contained. The browser returned the exact approved merchandise copy “$69.99 plus shipping and handling. The shipping rate is pending approval. Website ordering is not open yet.” and “Kids’ sizes are $19.99. Adult sizes are $25.00. Website ordering is not open yet.” [Exact draft browser baseline][store] · [Phone screenshots and execution](rehearsal.log)
- `8392d17b8c4e63416395af64f3e2f38c1c9801e7` and `09606d7898bba6aaa51d20cabccf5586927c1011` port `e6aa017` and `0fa583e`. The browser had allowed selection for two books and the server multiplied the single-book amount. The exact PR #3 verification returned `HTTP 201 payment_gated; persisted shipping selection=priority; shipping cents=2998; charge=0`. On the combined candidate `shipping.mjs:27` and `store.mjs:90` enforce one book at quote and parsing, and the browser disables the priority option for two. The ordinary Function returned `priority HTTP 400 "Priority shipping is available only when the cart contains one book."; standard quote HTTP 200, 1598 cents; checkout records added=0; fixture dispatches added=0; charge=0`. The one-book hardcover replay preserved the priority shipping amount of 1499 cents, and single paperback standard remained 799 cents. The Gift Box and both shirts preserved their independent HTTP 422 unset shipping holds in the sandbox fixture. [Exact PR #3 baseline](priority-baseline.log) · [Combined execution](rehearsal.log)
- `4769f63580baa0cd17c6025302bf829e603e207f` and `0843ea4e5c0915d8c6c849d4d1df38d4d7f33f04` connect historic hold preservation to a read-only original-ID check. The lookup validates UUID, exact cart and scope, carries no token or price, and rejects zero- or one-book requests for this legacy path. Exact PR #3 already returned zero-book priority HTTP 400. Order start, dispatch and record settlement remain outside the lookup. `scripts/store-functions/store-preview/index.mjs:36`, `synthetic-payment.mjs:40` and `scripts/store-preview/store.mjs:300` show the server and browser seams. The sandbox case returned `HTTP 200 processing` with original ID and priority preserved, checkout locked, no result file created and claim content unchanged. The synthetic case returned `HTTP 200 payment_gated` and permitted an explicit new standard cart, with its previous record unchanged. The log reports `checkout writes by lookup=0; fixture dispatches by lookup=0`. [Historical hold screenshot](screenshots/legacy-sandbox-review-held.png) · [Execution](rehearsal.log)

`npm test` reported **33 tests, 33 passed, 0 failed, 0 skipped**. The locked install added 52 packages in a writable task cache after checkout. `node scripts/build-store-preview.cjs` returned the exact tested code pin. The Chromium loopback used the normal Store browser and default Function. The adapter transport pointed to a private fixture, and external browser provider and server requests were blocked. The run reported `actual NMI calls=0`. [Build](build.log) · [Unit results](unit.log) · [Rehearsal](rehearsal.log) · [Fixture records with no credentials](fixture-records.json)

The Round 16 local-fixture duplicate baseline was eight identical Club submissions, one 201 and seven 409s, then a 200 replay with the original records. The tested combined code matched all eight results. The seven 409s reported `test_payment_pending`. The winner and replay both read back `{"claims":1,"orders":1,"subscriptions":1,"fixtureSubscriptions":1,"dispatches":1}`. The same-session interruption retained the original review, locked cart and shipping, hid token submission, and returned a 200 same-ID replay with the one existing order and subscription. If browser storage becomes unavailable, `checkout POST=0; adapter calls=0`. The separate paperback and child-tier checkouts each received a 201 with distinct order IDs and one dispatch per order. This is isolated loopback evidence. [Rehearsal](rehearsal.log) · [Interrupted browser screen](screenshots/interrupted-checkout-hold.png) · [Fixture records](fixture-records.json)

The client total and line-price cases both returned HTTP 400 with `adapter added=0; records added=0`. Approved amount sources were preserved. Book display copy now carries the already-approved paperback amount. The book, Club, Gift Box and shirt amounts were read back from the fixture ledger and browser. Returns, the legacy mirror's returns placement, TLC 3, TLC 4 and the Book One submitted print interior already stood READY in the authoritative input and were outside the engineer-owned remainder. The policy module and tier source matched their R16-2 bytes, and the exact locked returns policy unit check passed. [Unit results](unit.log) · [Source](source.log) · [R17-1 foundation][r17f]

## Landing seam

This handoff's `r17-2` carries the tested Store code pin and this closing record. The Store draft PR #3 and the isolated R17-3 activation line have their own heads. ENGINEER Store and activation integration owns landing the combined changes on the selected PR #3 line and carrying the equivalent reconciled shipping work to the separate activation line. The production marketing release and guarded production checkout remain distinct ENGINEER gates. Main still serves marketing and the site cannot take a payment. [Exact branch ancestry and GitHub](source.log) · [R17-3 activation close][r17a]

[r16]: https://github.com/eaglevisiondigital/dustincourageous/blob/ad81037f701d3c5c2ba9e2e58591423212f36d88/docs/launch/2026-11-30-round16-launch-gate-inventory.md
[r17f]: https://github.com/eaglevisiondigital/dustincourageous/blob/bebe6bb813fde23782d4a65fdfd5a8c3221a82a0/docs/launch/2026-11-30-round17-foundation.md
[cross]: https://github.com/eaglevisiondigital/dustincourageous/blob/bebe6bb813fde23782d4a65fdfd5a8c3221a82a0/docs/audits/round17-r17-1/gate-crosswalk.md
[r17a]: https://github.com/eaglevisiondigital/dustincourageous/blob/0112948b6f390a7e965661c83fb1c3f9a3139e08/docs/launch/2026-11-30-round17-nmi-activation.md
[r17pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/0112948b6f390a7e965661c83fb1c3f9a3139e08/docs/launch/2026-11-30-round17-activation-input-pack.md
[store]: https://github.com/eaglevisiondigital/dustincourageous/blob/ad81037f701d3c5c2ba9e2e58591423212f36d88/docs/audits/round16-r16-5/store-spot.log
[static]: https://github.com/eaglevisiondigital/dustincourageous/blob/ad81037f701d3c5c2ba9e2e58591423212f36d88/docs/audits/round16-r16-5/static-spot.log
[pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/8cc2e58742d5f4a82d6e6027be0fc9fe9177fd3a/docs/launch/2026-11-30-round16-activation-input-pack.md
[r2]: https://github.com/eaglevisiondigital/dustincourageous/blob/75b0dec049b709110b9ef3a6bc900a7aeea9dae8/docs/audits/round16-r16-2/README.md
[r3]: https://github.com/eaglevisiondigital/dustincourageous/blob/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/README.md
[activation]: https://github.com/eaglevisiondigital/dustincourageous/blob/8cc2e58742d5f4a82d6e6027be0fc9fe9177fd3a/docs/launch/2026-11-30-round16-nmi-activation.md
````

## activation

[docs/launch/2026-11-30-round17-nmi-activation.md](https://github.com/eaglevisiondigital/dustincourageous/blob/0112948b6f390a7e965661c83fb1c3f9a3139e08/docs/launch/2026-11-30-round17-nmi-activation.md) at `0112948b6f390a7e965661c83fb1c3f9a3139e08`.

````text
FORM AWAITING · R17-3 · `/workspace/dustincourageous` · `origin` `https://github.com/eaglevisiondigital/dustincourageous.git`

- **A · Authorized NMI sandbox account — NOT LANDED.**
- **B · Approved payment scenarios — NOT LANDED.**
- **C · Authorized linked-renewal test method — NOT LANDED.**
- **Production merchant account and VAR — NOT LANDED · live-only.**

**NOT READY FOR PRODUCTION. The site cannot take a payment.** Round 16 used **MODE B**. Round 17 executed the checkout only as a loopback and synthetic rehearsal. Actual NMI calls, actual charges, fulfillment, and Club access grants were all zero. [Exact execution transcript][loopback]

# Activation path and David package

## Run-time landing and sources

R17-1 recovered the original R16-1 pack and the activation close “MODE B — A authorized sandbox account, B approved scenarios and C linked-renewal method are NOT LANDED.” Its comparison to the R16-5 David list returned `20/20 fields, owners, destinations and landing states match. Additional entries: 0.` R17-3 read both committed reports directly, confirmed the Round 16 heads via `git ls-remote`, and performed the run-time field check below. The attached DT finish summary for task `6b0dc8d5` states that provider-backed testing still needs the authorized NMI sandbox inputs. The R17-1 foundation and the run-time landing check agree. [R17-1 foundation][round17-foundation] · [R16-1 pack][r16-pack] · [R16-5 inventory][r16-inventory] · [Run-time field and ref output][sources]

| Group | Destination and current check | Landing and owner |
| --- | --- | --- |
| A. Authorized account | In the isolated Netlify Dev Functions environment, the presence-only process check returned `ABSENT` for `DC_NMI_SANDBOX_MERCHANT_ID`, `DC_NMI_SANDBOX_PRIVATE_API_KEY`, `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY`. Stock Netlify Dev loaded the Function and returned `HTTP 200; payment.mode=sandbox_unavailable; payment.live=false; public component field=ABSENT`. Requiring configured mode exited `1`. The delivered record and intake contain no authorization for Sale, recurring, or hosted token namespace and same-account redemption. | **NOT LANDED**. MERCHANT SIDE confirms account authority and supplies the matching fields. DAVID enters them in the approved masked local route. |
| B. Approved payment scenarios | The internal QA plan is the operational destination. The delivered record and intake contain no David-approved matrix or merchant-approved outcome methods, authorized actor, lookup, and mappings. There is no scenario environment field. | **NOT LANDED**. DAVID approves the named cases in the carried pack. MERCHANT SIDE confirms the supported outcome methods and authoritative lookup. |
| C. Linked renewal | The operational destinations are the approved sandbox account workflow, internal QA plan, and authorized lookup. The delivered record and intake contain no first-Sale contract, independent renewal method, response mapping, or approved operator access. There is no renewal-method environment field. The original order and subscription linkage stays **PENDING FIRST AUTHORIZED CHARGE**. | **NOT LANDED**. MERCHANT SIDE supplies the first-Sale contract and authorized linked method and lookup. DAVID approves the method and arranges any required access. ENGINEER captures the correlation generated by the first genuine case. |
| Production merchant account and VAR | The bundle states that there is no Dustin account or VAR under Eagle Vision Payments. The available record contains no merchant-side completion. VAR has no application field. The dormant helper names production fields in source. | **NOT LANDED · live-only**. MERCHANT SIDE sets up the production account and VAR. DAVID owns subsequent secure production entry and the live-switch word, last. |

The isolated check found `ABSENT` for `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`, `STORE_SHIPPING_METHOD`, and `STORE_SHIPPING_HANDLING_CENTS`. The carried pack puts merchandise decisions in its own section. DAVID owns the Gift Box quote and the separate shirt test quote. [David package][pack] · [Source and landing output][sources] · [Offline preflight output][offline]

**The activation path stands AWAITING INPUTS.** The outstanding input owners are MERCHANT SIDE for account authorization, compatible tokenization, provider scenario methods and lookup, the first-Sale contract and the independent linked renewal. DAVID owns secure entry, approval of the named cases and renewal method, and operator access if required. MERCHANT SIDE owns the separate live-only account and VAR. The scoped one-pass cases have zero additional engineer build-out prerequisites. The wider integration and live-only remainders are named below.

## Carrier and executed commands

The Round 17 harness ran on `r17-3` checkout `88792404e4b3b5ccd74430bd374d2e2915993d2c`, descended from R16-1 `8cc2e58742d5f4a82d6e6027be0fc9fe9177fd3a` and draft PR #3's `e880e9da5fc385eea378bc6c108d10d1fad89d20`. `git merge-base --is-ancestor e880e9d HEAD` exited `0`. `git diff --exit-code 613a87a..HEAD -- scripts netlify.toml package.json package-lock.json` exited `0` with no difference. The real activation runtime is source-identical to the immutable `613a87a37257c7f93a4a1226c77df5aa5241c0f5` pinned in the carried script. The Round 17 harness increased duplicate concurrency and masked fixture references. Both R16-2-coordinated fixes, atomic checkout claim `b195709` and interrupted browser review hold `613a87a`, are on this activation line. The round's separate Store line is owned by R17-2. [Ref and source output][sources] · [R16-1 activation report][r16-activation] · [R16-2 local-fixture run][r16-duplicate]

- `npm ci --ignore-scripts --no-audit --no-fund --cache /workspace/work/r17-3-scratch/npm-cache` exited `0`. `node scripts/build-store-preview.cjs` exited `0`. `npm test` reported `tests 31`, `pass 31`, `fail 0`, `skipped 0`, matching R16-1. [Unit output][unit] · [Build and browser output][loopback]
- Chromium exercised the normal Store cart, review, browser checkout, default Function and exact authenticated adapter with the hosted component stubbed at its boundary and the adapter transport routed to private HTTP loopback. The account-path rehearsal used the app's actual isolated filesystem ledger. The separate synthetic path used a local Blob fixture. `Browser external asset requests aborted (fonts.googleapis.com); browser provider requests=0; external server requests=0`. [Browser output][loopback] · [Masked ledger, dispatch and renewal read-back][records]
- Stock Netlify CLI `27.20.1` ran the default Function offline in a disposable archive with no account fields. The read-only fixture independently ran the configured preflight output checks and printed `exact GET count=2; fixture marker omitted; no POST or provider calls`. Like Round 16, the CLI listener bound a wildcard address. The after-shutdown check showed no listener. The carried runbook requires a network-isolated operator machine or container before any authorized credentials enter this process. [Stock CLI output][offline] · [Configured output rehearsal][configured] · [Configured fixture helper][configured-source]

## Product and renewal rehearsal compared to R16-1

These are executed local outcomes. `sandbox_confirmed` below is the application's state name for the local fixture response. No provider test cases executed. [Round 17 output][loopback] · [Round 16 comparison][r16-activation]

| Product | Round 17 executed path and result | Comparison and test-mode remainder |
| --- | --- | --- |
| `BOOK1-PB` | `cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/payments/sale auth+token only; server cents=2298; shipping cents=799; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch`. | Matches R16-1. **PACK-GATED A/B** for genuine hosted token and Sale with authorized transaction lookup. |
| `BOOK1-HC` | `cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/payments/sale auth+token only; server cents=3498; shipping cents=1499; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch`. | Matches R16-1 single priority book. **PACK-GATED A/B**. |
| `GIFT-BOX` | `cart=1; review=visible; sandbox quote hold; default caller POST=422 sandbox_shipping_unset; token widget=absent; adapter=0; records=0; receipt=absent`. Separate synthetic `201 synthetic_confirmed; merchandise cents=6999; shipping=unset; quote incomplete; synthetic receipt=visible; charge=0; fulfillment=disabled; account adapter=0`. | Matches both R16-1 hold and synthetic receipt. **PACK-GATED A/B** plus DAVID-approved Gift Box quote. |
| `SHIRT-KIDS` | Same runtime quote hold, `422 sandbox_shipping_unset; token widget=absent; adapter=0; records=0; receipt=absent`. Separate synthetic `201 synthetic_confirmed; merchandise cents=1999; shipping=unset; quote incomplete; synthetic receipt=visible; charge=0; fulfillment=disabled; account adapter=0`. | Matches R16-1. **PACK-GATED A/B** plus DAVID-approved shirt method and quote. |
| `SHIRT-ADULT` | Same runtime quote hold, `422 sandbox_shipping_unset; token widget=absent; adapter=0; records=0; receipt=absent`. Separate synthetic `201 synthetic_confirmed; merchandise cents=2500; shipping=unset; quote incomplete; synthetic receipt=visible; charge=0; fulfillment=disabled; account adapter=0`. | Matches R16-1. **PACK-GATED A/B** plus DAVID-approved shirt method and quote. |
| `CLUB-CHILD` | `cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/subscriptions auth+token only; server cents=999; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch`. Monthly `999` cents and due `2026-12-30`. | Matches R16-1 first charge and linked renewal. **PACK-GATED A/B/C**. |
| `CLUB-FAMILY` | Same first-charge execution and persisted receipt at `1999` cents first and monthly with due `2026-12-30`. | Matches R16-1. **PACK-GATED A/B/C**. |
| `CLUB-MINISTRY` | Same first-charge execution and persisted receipt at `4900` cents first and monthly with due `2026-12-30`. | Matches R16-1. **PACK-GATED A/B/C**. |

For each of the three tiers the rehearsal read back the original saved order, its first payment reference and its distinct subscription ID, then invoked a separate loopback renewal operation. Its output was `loopback HTTP renewal pre-due=none, due=approved; linked order/subscription/first transaction; distinct renewal transaction; replay same renewal; Club access disabled`. R16-1 recorded the same outcome on all three tiers. Sitting C's authorized provider operation or observation, actor and lookup field mapping remain due, as do genuine first-charge records. [Masked ledger and independent fixture renewal records][records] · [Paperback receipt][book-image] · [Family receipt][club-image] · [Gift Box quote hold][gift-image]

## Safety rehearsal compared to R16-1 and R16-2

| Case | Current executed output | Comparison and test-mode remainder |
| --- | --- | --- |
| Tampered price, total and cart line | `total=400 "Send a preview request ID and a nonempty cart."; line=400 "Choose a valid item and quantity for each cart line."; adapter added=0; records added=0`. Separate request IDs, cardless requests and no token fields. | Matches R16-1. **PACK-GATED B** for the approved run and eligible configured preflight. |
| Definite decline | `402 test_payment_declined`; buyer message `The test payment was declined. No test order was confirmed.` No approved order, subscription, access or receipt. One adapter dispatch across original and same-ID replay. | Matches R16-1. **PACK-GATED A/B** for authorized decline and lookup. |
| Unknown outcome, pending reload and missing browser storage | `409 test_payment_unknown`; buyer message `The test result needs review. Keep this checkout ID and check again.` No approved order, subscription, access or receipt and one dispatch across replay. During the separate pending case the browser retained original checkout ID and cart across reload, edit/shipping/token controls stayed locked, and replay returned `200` after the original fixture response. The browser storage failure made `0` POSTs and `0` adapter calls. | Matches R16-1. **PACK-GATED A/B** for actual provider uncertainty and authoritative recovery. A new session after an uncertain real attempt requires original-checkout reconciliation before a fresh checkout. |
| Duplicate and replay | `8 identical submissions -> 1 HTTP 201 and 7 HTTP 409 test_payment_pending; replay HTTP 200 same order/subscription; one adapter dispatch, one durable order, one subscription`. | R16-1 ran one winner and one overlapped request. The expanded R17-3 harness held seven overlapping requests while the first dispatch was pending and read the original disk record back before closing. This matches the R16-2 local-fixture result of one `201`, seven `409`s and original-record `200` replay. The larger overlap count is a harness change. The runtime source is unchanged relative to the R16-1 pin. **PACK-GATED A/B** for authorized same-checkout case and authoritative provider count. |
| Invalid recurring response linkage | `HTTP 409 test_payment_unknown; no confirmation or access; same ID replay one dispatch` when first-transaction and subscription references are equal. | Matches R16-1. **PACK-GATED A/C** for the provider first-Sale response contract. |

[Exact safety lines][loopback] · [Durable case and dispatch counts][records] · [Fixture evidence read-back][read-back] · [R16-1 comparison][r16-activation] · [R16-2 eight-way baseline][r16-duplicate]

## One-pass statement in carried order

The re-issued David package byte-compares equal to the R16-1 original with `cmp` exit `0`. It preserves all 20 entries, their grouping and wording, each matching landing status and the complete one-pass script. No supplement or retirement was required. Step 1 in that pack pins the verified Round 16 runtime, and the current source-equivalent Round 17 rehearsal checkout is recorded above. Step 6c in the carried authorized script uses two overlapping requests. The Round 17 safety rehearsal uses eight to compare directly to R16-2. [Re-issued David package][pack] · [R16-1 original][r16-pack] · [Exact byte and source check][sources]

| Carried step | Current closing state and owner |
| --- | --- |
| 0. Secure entry in one David session | **PACK-GATED A/B/C.** MERCHANT SIDE supplies authorization, exact supported methods, lookup and linkage details. DAVID enters the three A fields through the approved masked route, records the B approvals by case, approves C's method and arranges C access if needed. ENGINEER confirms presence, authorization, account match, named actor and applicable scope. |
| 1. Isolated normal runtime preflight | **CODE-VERIFIED, REHEARSED** using stock CLI without inputs and configured read-only output fixture. **PACK-GATED A/B** for authorized configured gate, actual hosted issuance, and lookup. ENGINEER uses the pinned runtime and preflight on an isolated machine after entry. |
| 2. Book One one-time Sales | **REHEARSED, PACK-GATED A/B.** ENGINEER runs the two ordered normal Store checkouts and reconciles each authorized provider Sale. |
| 3. Gift Box and shirts | **REHEARSED** as the quote hold and separate synthetic receipts. **PACK-GATED A/B** and DAVID's independent merchandise quotes. ENGINEER checks each approved quote before its applicable case. |
| 4. Club first charges | **REHEARSED, PACK-GATED A/B/C.** ENGINEER runs the three new one-tier cases and matches first transaction, original order and distinct subscription for each. |
| 5. Linked renewal | **REHEARSED, PACK-GATED C** and each eligible original first charge. MERCHANT SIDE supplies method, actor, lookup and field mapping. ENGINEER verifies each provider renewal against the original records, amount, outcome and time. |
| 6a. Tampered price | **REHEARSED, PACK-GATED B** for scenario approval and an independently eligible configured preflight. ENGINEER checks both cardless rejection responses and no checkout claim or dispatch. |
| 6b. Decline and ambiguous failure | **REHEARSED, PACK-GATED A/B.** After provider methods are authorized, ENGINEER verifies the buyer messages, ledger and result correlation, then uses the original checkout for any uncertain result. |
| 6c. Duplicate submission | **REHEARSED, PACK-GATED A/B.** ENGINEER runs the authorized same-checkout overlap, matches replay to original order and subscription and verifies exactly one provider transaction via the approved lookup. |
| 7. Post-credential verification | **CODE-VERIFIED, REHEARSED** for configuration checks, sanitized preflight output, buyer responses and correlation in the local fixture. **PACK-GATED A/B/C** for actual per-case provider, storefront, order and subscription reconciliation. ENGINEER records the sanitized evidence and terminates the isolated process afterward. |

Zero steps stand **PROVEN IN TEST MODE**. For each product or safety case, the table identifies the governing pack group and the owner of the prerequisite. The group tables and carried pack specify the exact outstanding entries by name.

## Engineer-side remainder

The eligible one-item cases in the carried runbook have zero unbuilt engineer-side prerequisites within the isolated runtime. The `31` unit passes, product and safety rehearsal, disk read-back, stock preflight, and read-only configured fixture cover the established code, configuration scaffold, failure messages, durable order/subscription handling, and the operator procedure. The authorized hosted component and NMI result contract still depend on A, B and C. If the authorized account cannot issue a sandbox-redeemable token through the pinned component, ENGINEER owns sandbox-specific widget integration after the merchant confirms the compatibility finding. [Unit output][unit] · [Exact runtime rehearsal][loopback] · [Carried compatibility entry][pack]

- **DIAGNOSED-AND-OWNED · ENGINEER, combined Store and activation release.** The immutable activation pin still accepts priority for multiple books as demonstrated by the executed unit line `synthetic token → NMI request contract → stored confirmation for BOOK1-PB × 2 (priority)`. The carried activation runbook uses one priority book. R17-2 reported `33/33` on its separate Store convergence code at `4769f63580baa0cd17c6025302bf829e603e207f`, with a read-only check of the previous multi-book priority checkout by original ID preserving a pending sandbox hold. The convergence was tested on the separate R17-2 line. Before a release that combines these lines, ENGINEER must select and verify the release carrier and exercise held and finalized checkouts against their original ledger IDs. An uncertain provider outcome requires authorized reconciliation before clearing the hold. [Current exact unit output][unit] · [R17-2 convergence code](https://github.com/eaglevisiondigital/dustincourageous/commit/4769f63580baa0cd17c6025302bf829e603e207f) · [R16-3 Store shipping fix](https://github.com/eaglevisiondigital/dustincourageous/commit/e6aa017acfd347b09193bfd8233408e1bd4e3aad)
- **DIAGNOSED-AND-OWNED · ENGINEER, live-only.** The source grep returns only `createLiveNmiGateway`'s declaration outside tests. The future release requires the guarded production buyer caller, durable paid-order recovery and authenticated reconciliation, fulfillment and Club entitlement/renewal-event handling, an approved production Functions secret destination and post-entry verification. MERCHANT SIDE owns the production account and VAR. DAVID owns secure production field entry and the separate live-switch word, last. [Executed source check][sources] · [Carried live-only sequence][pack]

[pack]: ./2026-11-30-round17-activation-input-pack.md
[round17-foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/bebe6bb813fde23782d4a65fdfd5a8c3221a82a0/docs/launch/2026-11-30-round17-foundation.md
[r16-pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/8cc2e58742d5f4a82d6e6027be0fc9fe9177fd3a/docs/launch/2026-11-30-round16-activation-input-pack.md
[r16-activation]: https://github.com/eaglevisiondigital/dustincourageous/blob/8cc2e58742d5f4a82d6e6027be0fc9fe9177fd3a/docs/launch/2026-11-30-round16-nmi-activation.md
[r16-duplicate]: https://github.com/eaglevisiondigital/dustincourageous/blob/75b0dec049b709110b9ef3a6bc900a7aeea9dae8/docs/audits/round16-r16-2/rehearsal.txt
[r16-inventory]: https://github.com/eaglevisiondigital/dustincourageous/blob/ad81037f701d3c5c2ba9e2e58591423212f36d88/docs/launch/2026-11-30-round16-launch-gate-inventory.md
[sources]: ../audits/round17-r17-3/source-and-landing.log
[loopback]: ../audits/round17-r17-3/loopback-rehearsal.log
[records]: ../audits/round17-r17-3/fixture-records.json
[read-back]: ../audits/round17-r17-3/fixture-record-check.log
[unit]: ../audits/round17-r17-3/unit.log
[offline]: ../audits/round17-r17-3/offline-preflight.log
[configured]: ../audits/round17-r17-3/preflight-output-fixture.log
[configured-source]: ../audits/round17-r17-3/preflight-fixture.mjs
[book-image]: ../audits/round17-r17-3/book1-pb-fixture-receipt.png
[club-image]: ../audits/round17-r17-3/club-family-fixture-receipt.png
[gift-image]: ../audits/round17-r17-3/gift-box-shipping-hold.png
````

## pack

[docs/launch/2026-11-30-round17-activation-input-pack.md](https://github.com/eaglevisiondigital/dustincourageous/blob/0112948b6f390a7e965661c83fb1c3f9a3139e08/docs/launch/2026-11-30-round17-activation-input-pack.md) at `0112948b6f390a7e965661c83fb1c3f9a3139e08`.

````text
# David package · Activation Input Pack

Repository `eaglevisiondigital/dustincourageous`. Remote `https://github.com/eaglevisiondigital/dustincourageous.git`. Handoff R16-1, November 30, 2026 Central.

**NOT READY FOR PRODUCTION. The site cannot take a payment.** This pack covers the isolated, authorized NMI test sequence. Once the merchant-side inputs are ready, David completes secure field entry, one QA approval matrix and any operator access in one short session. Account values go directly into the masked local prompt or approved local secret store for the isolated Netlify Dev Functions process. The evidence carries only field names, destinations and presence or approval status. [Round 16 foundation][foundation] · [Round 15 pack, verbatim][prior-pack]

## Landing and the David session

| Sitting | Landing | Exact outstanding input and destination |
| --- | --- | --- |
| A · Authorized sandbox | **NOT LANDED** | MERCHANT SIDE confirmation of sandbox Sale and recurring authority and same-account hosted tokenization compatibility in the approved merchant channel. `DC_NMI_SANDBOX_MERCHANT_ID`, `DC_NMI_SANDBOX_PRIVATE_API_KEY`, `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` all absent from the isolated runner. DAVID makes one masked entry for each after merchant supply. |
| B · Scenario approval | **NOT LANDED** | MERCHANT SIDE approved sandbox approval, decline and ambiguity methods and authorized transaction lookup with actor and mappings. DAVID's approved matrix is outstanding in the internal QA plan for the named eight SKU cases, linked renewal per tier and three safety categories. |
| C · Linked renewal | **NOT LANDED** | MERCHANT SIDE first Sale and response contract and independent renewal operation/observation, actor, authorized lookup and field mapping. DAVID arranges any access required by that approved method. ENGINEER's original order/subscription linkage is generated in the first executed test charge. |

Round 16's presence-only check found all three account fields absent in the isolated Functions process. The accessible intake and committed evidence carried no approvals or merchant setup receipt. This round uses **MODE B**. A, B and C remain **NOT LANDED**. Merchant-side confirmation and secure supply are prerequisites for each affected case. [Configuration read-back and source boundary][foundation]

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

In the internal QA plan, approve or amend this complete named case set in the same session: Book One paperback with standard shipping, hardcover with priority shipping, Gift Box Sale with its separately approved test quote, kids and adult shirt Sales with their separately approved test quote, the first charge for each of the three Club tiers, a distinct linked renewal for each original subscription, two cardless client-price rejection cases, the approved distinct decline and uncertain-failure cases, and the one-checkout concurrent duplicate and replay case. Mark each row approved or held and cite the permitted lookup actor and mechanism where they apply. MERCHANT SIDE supplies the approved provider mechanisms in its secure channel. The browser's provider component handles approved test-card data. It sends a single-use `paymentToken` on the app's local POST. Scenario approvals are operational inputs recorded in the plan. [Successor source][candidate]

| Exact field or scenario | Value kind and source | Owner and secure route | Exact destination | Proof unblocked and engineer's next action | Landing |
| --- | --- | --- | --- | --- | --- |
| Sandbox approval, decline and ambiguous/failure scenario methods | Permitted account-specific methods for the three provider outcomes at the server-priced totals, from MERCHANT SIDE. | MERCHANT SIDE confirms the methods in the approved merchant channel. The authorized operator uses approved test data directly in NMI-hosted fields and uses sandbox account controls for provider triggers. | Authorized sandbox account and Store hosted component; local checkout receives the component's `paymentToken`. | Approval, decline and failed-result safety. ENGINEER verifies each case reaches the provider and identifies the stopping point if a case fails in widget validation. | **NOT LANDED** |
| Authorized provider test transaction reconciliation lookup | MERCHANT SIDE identifies the approved test lookup or report, authorized actor and returned reference, order correlation, outcome, amount and timestamp fields for Sales and safety outcomes. The checkout sends the original order's `order_details.order_id`. | MERCHANT SIDE confirms the permitted lookup and mappings in the merchant channel. The authorized actor retrieves the observed evidence through the account route. | Authorized NMI sandbox transaction lookup or report, then the isolated verification record with masked references. This uses no extra application environment field. | Order, confirmation and decline/ambiguity/duplicate verification. ENGINEER checks the lookup is available before cases and uses it to reconcile each result and the single-dispatch duplicate evidence. | **NOT LANDED** |
| `BOOK1-PB`, `BOOK1-HC` | DAVID's approval of paperback with standard shipping and hardcover with priority shipping at current server totals. MERCHANT SIDE supplies the approved provider mechanism above. | DAVID records the two case names and approvals in the internal QA plan. | Existing local Store book carts and hosted checkout. | Cart through confirmation. ENGINEER starts with the two book cases for independent one-time Sale results. | **NOT LANDED** |
| `GIFT-BOX` | DAVID's approval of the sandbox Sale case at the ruled item price and independently approved shipping quote. | DAVID records the case approval in the internal QA plan during the same sitting. | Existing local Store Gift Box cart and hosted checkout. | Real test result and receipt. ENGINEER verifies the separate shipping dependency before running the approved case. | **NOT LANDED** |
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

All 20 Round 15 rows carry forward, including hosted component compatibility and authorized provider lookup. R16-1 identified no additional payment-pack fields or retired entries. The same public field is entered once. ENGINEER sets `DC_NMI_SANDBOX_ENABLED` only in the isolated Functions process. Netlify Dev supplies `NETLIFY_DEV` for context and the isolated ledger. The code fixes the sandbox REST origin. Provider lookup, linked renewal and production VAR use the authorized operational routes named in this pack.

## One-pass execution

Use the immutable [Round 16 sandbox runtime][candidate] on `r16-1`, descended from the established draft PR #3 head `e880e9da5fc385eea378bc6c108d10d1fad89d20`. The draft PR #3 still serves the gated synthetic Store preview. This runbook carries the original [Round 15 script][prior-pack], with two current corrections. Step 1 now pins the Round 16 Store successor and its executed offline preflight. Steps 6b and 6c use the coordinated R16-2 review hold and atomic local sandbox ledger ports. A/B/C, merchandise dependencies and the live-only sequence carry forward. [R16-2 fixture proof][duplicate-proof] · [Mode B evidence][execution]

Keep browser HARs, request bodies, account values and token material out of the durable record. Use case names, status lines, amounts, affirmative linkage checks and masked references in the proof.

| Order | Action on landing | Required evidence and next step |
| --- | --- | --- |
| 0. Secure entry in one David session | MERCHANT SIDE supplies A's capability and token-namespace confirmations, B's provider methods and lookup, and C's first-charge and linked-renewal method. DAVID enters the three A fields in one secure session, approves the available B cases in one QA plan, and arranges C access if required. ENGINEER checks landed status per required entry, account match, lookup schema and authorized actor before each applicable case. | Record only presence/approval and destination by field, plus who can retrieve provider-side test results. With account and scope authorized, run preflight. In a partial landing, run only independently authorized cases and name each held case, field and owner. If C’s first-charge contract is unresolved, hold the Club first charges. If only the renewal method is unresolved, preserve completed first-charge evidence and hold the linked renewals. If token namespace or account authority is unresolved, hold provider submissions before entering test card data. |
| 1. Isolated normal runtime preflight | On the pinned sandbox candidate in a fresh local checkout, first verify `git rev-parse HEAD` reports `613a87a37257c7f93a4a1226c77df5aa5241c0f5`. The Round 16 candidate carries the isolated normal caller onto the GitHub-established Store successor, requires distinct first and subscription references, and includes the protected read-only preflight. Then run locked `npm ci --ignore-scripts --no-audit --no-fund` with a writable cache and `node scripts/build-store-preview.cjs`. Start Netlify Dev offline on the isolated Linux machine using the previously exercised CLI 27.20.1 recipe `netlify dev --offline --internal-disable-edge-functions --port 48893`; use `http://127.0.0.1:48893/store-preview/`. Confirm the isolated machine or container restricts inbound access to the engineering operator. The tested CLI listens on a wildcard interface, so loopback URL use alone does not isolate the listener. Keep public tunnels and forwarded listeners disabled. In that process use the injected `NETLIFY_DEV` and set the engineer-only `DC_NMI_SANDBOX_ENABLED=true` switch. Verify `GET /api/store-preview` against that same loopback origin with `node scripts/store-sandbox-preflight.mjs <full tested SHA> sandbox`. | Quote `Loaded function store-preview`, HTTP 200, `payment.mode=sandbox`, `payment.live=false`, only designated public tokenization field present, correct runtime SHA, and isolated sandbox ledger selection `.netlify/store-sandbox-orders` on the local filesystem. Do not print the GET body. Use a fresh browser context and confirm it mounts authorized test hosted fields in a complete review after the A compatibility approval. A synthetic mode, unexpected origin, absent field, or non-isolated context stops provider submissions. If passed, run books. |
| 2. Book One one-time Sales | Use two one-item normal browser checkouts: `BOOK1-PB` with standard shipping and `BOOK1-HC` with priority, each with a fresh checkout ID. Enter the approved sandbox test scenario only through the hosted fields. The normal POST must invoke the default Store Function, account gateway and `/payments/sale`. | For each, quote HTTP 201, `sandbox_confirmed`, exact test amount 2298 or 3498 cents and respective shipping 799 or 1499 cents, browser receipt, zero actual charge and disabled fulfillment. Match `order.id`, `order.payment.reference` and the provider's sandbox Sale `id`, amount, outcome and time. If the first token redemption cannot be confirmed, stop succeeding provider cases and record the exact owner/dependency. Then run independently quoted merchandise. |
| 3. Gift Box and shirts | Check DAVID-approved separate merchandise quotes in the isolated runtime. Use one-unit carts for `GIFT-BOX`, `SHIRT-KIDS` and `SHIRT-ADULT` on the same Store route and approved hosted Sale scenario. The three server merchandise amounts are 6999, 1999 and 2500 cents, each plus its own approved quote. | For each eligible case, quote complete quote, server total, HTTP 201, `sandbox_confirmed`, receipt, zero actual charge and disabled fulfillment, and reconcile provider reference/amount/status as for books. For a missing quote, record `422 sandbox_shipping_unset` or the matching browser quote hold, the exact missing field and DAVID as owner. Use the book rate only for books. Then run Club independently. |
| 4. Club first charges | For `CLUB-CHILD`, `CLUB-FAMILY` and `CLUB-MINISTRY`, submit three fresh one-tier checkouts through normal Store hosted fields and the same Function. Verify the authorized card up-front Sale uses `/subscriptions`. | Each passing case shows HTTP 201, `sandbox_confirmed`, first charge and monthly cents 999, 1999 or 4900, paired but distinct first transaction `transaction_id` and subscription `id`, expected next date, receipt, zero actual charge and no Club access/fulfillment. Match the first transaction to `order.payment.reference` and subscription to `order.subscription.id`. If the transaction and subscription references are equal or the response lacks either, retain the same checkout ID in the unknown outcome state and reconcile through the approved lookup. Record exact missing-contract or response stops by tier, then run linked renewal for established first charges. |
| 5. Linked renewal | Use Sitting C's exact method with its authorized actor on each established subscription. Retrieve the independent renewal from the approved lookup/report. Reconcile it using the exact provider field mapping with the initial transaction, subscription, original local order tag, amount, status and time. | Quote the distinct provider test renewal outcome, verified same subscription and original order, amount/time check and access held. If only schedule setup exists or a first charge is unproven, name that exact hold, owner and tier. A method that cannot produce independent evidence stays MERCHANT SIDE-owned. Then run safety. |
| 6a. Tampered price | On the already configured local route, send two fresh same-origin POST requests with a valid one-item cart structure, one with an extra client-supplied total-price field and one with a cart-line price field. Both use the normal route without card or token data. | Quote HTTP 400 and `Send a preview request ID and a nonempty cart.` for the total-price field. Quote HTTP 400 and `Choose a valid item and quantity for each cart line.` for the cart-line price field. Verify zero provider dispatches and zero new checkout records for both. Then run decline/failure. |
| 6b. Decline and ambiguous failure | Using two independent approved provider scenarios and fresh checkout IDs, submit the agreed one-tier Club card cases through the hosted fields. Check the browser result and authoritative sandbox lookup for the same attempts using the approved checkout-reference correlation and authorized actor. For uncertain failure retain the original checkout ID and use only the approved lookup or same-checkout replay. If a tab closes or a new browser session starts, identify the prior attempt in the isolated ledger and approved provider lookup before opening a fresh checkout; the retained review state applies to the original browser session. | Quote decline HTTP 402 `test_payment_declined` and uncertain outcome HTTP 409 `test_payment_unknown` if observed, corresponding buyer messages, no approved local order, no Club access or receipt, and the observed provider transaction/subscription count. If the provider outcome is itself uncertain, preserve the held state and the provider-side reconciliation remainder. Then run duplicate. |
| 6c. Duplicate submission | Use the same authorized one-tier sandbox checkout, request ID, cart and selection for two concurrent normal route submissions and an identical replay. Keep the token transient within the isolated harness. Do not generate a new ID for replay. | Quote the first HTTP 201, overlap HTTP 409 `test_payment_pending` or HTTP 200 for an already-saved result, then HTTP 200 replay with the same order and subscription. Verify exactly one provider dispatch, test transaction, order and subscription using case/ledger/provider amounts and references. Then reconcile. |
| 7. Post-credential verification | ENGINEER compares storefront, Function, isolated ledger and authenticated provider outcomes for every expected case. Remove the secret injection by terminating the isolated process when done. Publish a sanitized report with tested SHA, per-case expected/observed results, mode, source evidence and exact held owner/action. | Quote actual sandbox counts, each safety result, renewal linkage by tier, no production/fulfillment/access change and outstanding dependencies. Declare provider test-mode proof complete only when every required real case has the expected evidence. The live-only sequence below gives the separate release dependencies. |

## Merchandise decisions outside the payment pack

- **DAVID** supplies the unset production `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` or authorizes a separate isolated Gift Box quote for the sandbox case. The affected sandbox case stays at its shipping gate until the appropriate quote is approved. The Store's book shipping configuration is $7.99 standard per book and $14.99 priority for one book. [Shipping source][shipping]
- **DAVID** owns the independent shirt sandbox quote inputs `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` and the white T-shirt sample approval. The quotes remain **NOT LANDED**. The sample is a separate merchandise decision. [Round 13 David list][r13-close]

## Live-only sequence

1. **MERCHANT SIDE** sets up the Dustin Courageous LLC production merchant account and VAR under Eagle Vision Payments. **NOT LANDED.** The app exposes no VAR field. The authorized sandbox proof has its own account and inputs above.
2. **ENGINEER** supplies the guarded production caller and checkout entry, durable order and paid-state recovery, provider reconciliation, paid physical fulfillment, and Club entitlement and renewal-event integration. ENGINEER prepares the approved production Functions secret route.
3. **DAVID** enters matched `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY`, and `DC_NMI_PUBLIC_TOKENIZATION_KEY` himself through that approved production Functions mechanism after account and runtime readiness. **NOT LANDED.** ENGINEER verifies guarded configuration and operational safeguards.
4. **DAVID · LAST.** Give explicit `DC_NMI_LIVE` authorization after complete authorized test-mode proof, merchant setup and VAR, production credential entry and engineer verification. **HELD.** [Live helper][live]

[foundation]: ./2026-11-30-round16-foundation.md
[r13-close]: https://github.com/eaglevisiondigital/dustincourageous/blob/0f8636a6cbc53b43e8be18cf4276749e02d17f77/docs/audits/round13-r13-6/README.md#complete-david-list
[candidate]: https://github.com/eaglevisiondigital/dustincourageous/commit/613a87a37257c7f93a4a1226c77df5aa5241c0f5
[shipping]: https://github.com/eaglevisiondigital/dustincourageous/blob/613a87a37257c7f93a4a1226c77df5aa5241c0f5/scripts/store-functions/store-preview/shipping.mjs
[live]: https://github.com/eaglevisiondigital/dustincourageous/blob/613a87a37257c7f93a4a1226c77df5aa5241c0f5/scripts/store-functions/store-preview/nmi.mjs#L125-L150

[execution]: ./2026-11-30-round16-nmi-activation.md
[prior-pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/cc1c64125e08b711938d12836374d484c32f1eb9/docs/launch/2026-11-30-round15-activation-input-pack.md
[duplicate-proof]: https://github.com/eaglevisiondigital/dustincourageous/blob/75b0dec049b709110b9ef3a6bc900a7aeea9dae8/docs/audits/round16-r16-2/rehearsal.txt
````

## club

[docs/audits/round17-r17-4/README.md](https://github.com/eaglevisiondigital/dustincourageous/blob/4d47e126de6df60f2c0a93f63bbaed18cab6dbd3/docs/audits/round17-r17-4/README.md) at `4d47e126de6df60f2c0a93f63bbaed18cab6dbd3`.

````text
Working repository `eaglevisiondigital/dustincourageous`, remote `https://github.com/eaglevisiondigital/dustincourageous.git`, branch `r17-4`.

# R17-4 Club merge hold

## Standing two-step sequence

**STEP ONE, THE ENGINEER WALKTHROUGH PASS.** The Club candidate on the PR #2 line stands walked end to end by the engineer. The Club test package is executed in full on the final candidate head, every step PASS with its evidence, the Club authenticated placements passing, the Club restore standing, Family Settings showing the three ruled paid tiers at their ruled prices, the full checks passing on the final head, and the Netlify preserve-production configuration verified. The candidate then stands DAVID-TEST-READY with nothing engineer-side standing in front of David's own pass.

**STEP TWO, DAVID'S SIGNED-IN ACCEPTANCE.** David signs in himself and runs his own test pass on the PR #2 candidate as the package directs, and accepts it. The merge then executes only on David's separate merge approval word, given after his acceptance stands complete. The merge stays HELD until BOTH steps stand complete and David gives that word. This round executes neither David's acceptance nor the merge.

## Step one as Round 16 left it

R17-4 initially read the two committed Round 16 records directly while R17-1 worked. R17-1 independently confirmed the same scope and heads. The R16-3 closing line reads “**PR #2 stands DAVID-TEST-READY at `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2` on the documented exact-checkout route.**” R16-3 further states “The engineering browser walkthrough used synthetic Auth, PIN, and household responses backed by no hosted account.” R16-5 also records “DAVID-TEST-READY on the documented exact-checkout route. The exact local GET returned 200. The separate hosted preview returned the proxy’s 403.” [R16-3 committed record][r16-3] · [R16-5 committed record][r16-5] · [R17-1 foundation][r17-1]

| Package step | R16-3 observation on the exact candidate |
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

[R16-3 walkthrough table and screenshots][r16-3] · [R16-3 browser output][r16-browser] · [R16-3 separate reader output][r16-reader]

- **Authenticated Club placements PASS in the fixture.** R16-5 states “Local signed-in fixture confirmed exact returns copy in populated cart, canceled checkout return and Orders & fulfillment. `Checkout coming soon` was disabled.” The R16-3 table records the exact locked wording in all three placements. Signed-in hosted acceptance with David's account is Step Two. [R16-5 Club spot check][r16-5] · [R16-3 copy and scope][r16-3]
- **Family Settings tiers PASS.** R16-3 says Family Settings and public signup each rendered “Child $9.99 / month”, “Family $19.99 / month”, “Ministry or homeschool $49.00 / month” and “Paid enrollment is not open yet. Offered by Dustin Courageous LLC, DBA Dustin Courageous.” The tier cards had zero enrollment buttons. [R16-3 tier read-back and screenshots][r16-3]
- **Full Club checks PASS on the candidate.** The committed `npm test` output is “ℹ tests 348”, “ℹ pass 348”, “ℹ fail 0”, “ℹ skipped 0”. The `npm run build` output is “✓ built in 1.00s”. The CI Edge Function syntax command ended “Edge Function syntax exit 0”. GitHub still reports both jobs successful on the exact head. [R16-3 checks][r16-checks] · [Exact-head Actions run][club-ci]
- **Restore re-run PASS.** R16-3's pinned Supabase local transcript says “PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification” and “PASS: 94 Auth/PostgREST checks; synthetic data remains only in disposable container for teardown”. Its recorded stage exits are `RESTORE=0`, `AUTH_POSTGREST=0`, `VERIFY=0` and `STOP=0`. [R16-3 recovery transcript][r16-recovery] · [Exact-head GitHub recovery job][club-recovery]
- **Netlify preserve-production PASS.** R16-3 recorded that both Club config selections enable preview `dist` and a 200 SPA rewrite, with production ignore exit 0 and forced Club build exit 1. Fresh execution below agrees. [R16-3 config output][r16-package] · [R17-4 resolver output](netlify.log)

R16-3 named the hosted preview access limit as **DIAGNOSED-AND-OWNED, DAVID** for his real-account walkthrough. R17-4 confirms it can reach the exact-checkout fallback and cannot directly reach the hosted preview from this environment. There is no outstanding engineer-side Club walkthrough gate before DAVID-TEST-READY in the committed R16 closing record. The hosted access issue and signed-in acceptance remain scoped to Step Two. [R16-3 disposition][r16-3] · [R16-5 gate inventory][r16-gates]

## GitHub read-back

GitHub `get_pr_info` returned the selected fields below. `git ls-remote origin refs/heads/main refs/heads/build/adventure-club-app refs/pull/2/head refs/pull/3/head` independently returned the same four full SHAs. Both PR heads match the Round 15 finish and R17-1 opening. The Club base and public main also match the opening. GitHub shows both PRs OPEN, DRAFT and unmerged. [PR #2][club-pr] · [PR #3][store-pr] · [R17-1 foundation][r17-1]

```json
{"number":2,"state":"open","draft":true,"merged":false,"mergeable":true,"head":"handoff/02-club-merge-readiness","head_sha":"ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2","base":"build/adventure-club-app","base_sha":"29301138b40644a9f38973048834c656b497b1a9"}
{"number":3,"state":"open","draft":true,"merged":false,"mergeable":true,"head":"work/dustin-store-preview","head_sha":"e880e9da5fc385eea378bc6c108d10d1fad89d20","base":"main","base_sha":"57b37be469569b909095172de0cd5bc392a755b8"}
```

```text
29301138b40644a9f38973048834c656b497b1a9	refs/heads/build/adventure-club-app
57b37be469569b909095172de0cd5bc392a755b8	refs/heads/main
ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2	refs/pull/2/head
e880e9da5fc385eea378bc6c108d10d1fad89d20	refs/pull/3/head
```

GitHub actions `get_commit_combined_status`, `fetch_commit_workflow_runs`, and `fetch_workflow_run_jobs` returned these status and workflow fields for the exact heads. [Club Actions][club-ci] · [Store Actions][store-ci] · [Club base status][club-base-status]

| Ref | Combined status entries | PR-triggered workflow checks |
| --- | --- | --- |
| PR #2 | `{"statuses":[]}` | `{"id":46481667495,"name":"Adventure Club CI","status":"completed","conclusion":"success"}`. Jobs `{"id":142070347869,"name":"build","status":"completed","conclusion":"success"}` and `{"id":142070347139,"name":"recovery","status":"completed","conclusion":"success"}`. |
| PR #3 | `{"context":"netlify/dustincourageous/deploy-preview","state":"success","target_url":"https://deploy-preview-3--dustincourageous.netlify.app/store-preview/"}` | `{"id":46482324659,"name":"Store Preview Evidence","status":"completed","conclusion":"success"}`. Job `{"id":142072656264,"name":"synthetic-checkout","status":"completed","conclusion":"success"}`. |
| `build/adventure-club-app` | `{"context":"netlify/dustincourageous/deploy-preview","state":"success","target_url":"https://app.netlify.com/projects/dustincourageous/deploys/6b09935c670f4d798c5c6c83"}` | `{"workflow_runs":[]}`. This lookup returns PR-triggered runs only. |

## Final package present at the PR #2 head

The complete package was read with `git show HEAD:docs/audits/round6-r6-2/DAVID_TEST.md` while `r17-4` pointed at the exact PR #2 candidate. Output starts “# David’s Adventure Club test” and “Use the Walker Family QA household and Sally’s profile with your existing adult account. Test on desktop and a phone and use the games in practice mode.” The numbered instructions include exact-head preview matching, the approved adult/Kid View/PIN route, eight surfaces, tier and policy checks, a local exact-checkout fallback, and a report format separating acceptance from the merge word. [Full package at exact head][package]

```text
$ git rev-parse HEAD
ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2
$ git log -1 --format=%H HEAD -- docs/audits/round6-r6-2/DAVID_TEST.md
0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3
$ git rev-parse HEAD:docs/audits/round6-r6-2/DAVID_TEST.md
c5fd14265a9f372db9c57f25caffaba25b2ef92a
$ git show HEAD:docs/audits/round6-r6-2/DAVID_TEST.md | sha256sum
ca45430595337d301280be0d871410b6fe1eb5a52cdbf14d18d3a6160fb44e7b  -
```

The path-changing SHA and content digest match the R16-3 closing record. The hosted exact-head route remains unverified. `curl -fsS -o /dev/null -w 'PR #2 preview exact GET: HTTP %{http_code}\n' https://deploy-preview-2--dustincourageous.netlify.app/` returned “PR #2 preview exact GET: HTTP 000”, “curl: (22) The requested URL returned error: 403”, and exit 22. GitHub reports zero combined status entries for this head. **DIAGNOSED-AND-OWNED, DAVID.** Use the hosted preview only if your signed-in browser opens it and its displayed commit matches the exact PR head. Otherwise run the package's exact-checkout route with the approved QA frontend configuration, record the tested route and SHA, and carry the signed-in results into Step Two. No package change was needed for that route. [Exact package fallback][package] · [Round 16 hosted disposition][r16-3]

The fresh fallback transport check in `club-app` used Node `v24.22.3`, npm `11.19.1`, and `npm ci --ignore-scripts --no-audit --no-fund --fetch-retries=0 --cache /workspace/work/r17-4-resolver-cache` (“added 37 packages in 2s”), then `npm run dev -- --host 127.0.0.1 --port 55865 --strictPort`. A loopback GET confirmed HTTP 200 and the Club entry document's `id="root"` element. The Vite process was stopped. This fresh transport check complements the Round 16 authenticated engineer walkthrough. [R16 authenticated walkthrough][r16-browser]

```text
PASS exact local fallback HTTP 200, Club root mounted by entry document
Candidate: ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2
> vite --host 127.0.0.1 --port 55865 --strictPort
VITE v8.3.0  ready in 279 ms
```

## Netlify preserve-production verification

Local official resolver command, with exact committed configs and no deploy operation. [Verifier](verify-netlify.mjs) · [Complete output](netlify.log)

```sh
npm install --ignore-scripts --no-audit --no-fund --fetch-retries=0 --cache /workspace/work/r17-4-resolver-cache --prefix /workspace/work/r17-4-resolver @netlify/config@25.7.0
node docs/audits/round17-r17-4/verify-netlify.mjs /workspace/work/r17-4-resolver/node_modules/@netlify/config/lib/main.js ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2 57b37be469569b909095172de0cd5bc392a755b8
```

```json
{"directory":"club-auto","context":"production","configPath":"club-app/netlify.toml","publish":"club-app/dist","command":"exit 1","spa":true,"ignore":"exit 0","guardExit":[0,1]}
{"directory":"club-root-fallback","context":"production","configPath":"netlify.toml","publish":"club-app/dist","command":"exit 1","spa":true,"ignore":"exit 0","guardExit":[0,1]}
{"directory":"marketing","context":"production","configPath":"netlify.toml","publish":".","command":"node scripts/social-preview.cjs"}
```

The resolver ran both Bash guard commands for each Club config selection. Normal production builds skip and build hooks that bypass the ignore guard stop before building Club assets. Deploy-preview and branch-deploy retain the Club build and 200 SPA rewrite. No change to the Club Netlify configuration was needed.

Netlify `get_projects` by project name returned the published deploy fields `{"state":"current","currentDeploy":{"id":"6aa23a457443fc00089deafe","state":"ready"}}`. Netlify `get_deploy` for that ID returned `{"id":"6aa23a457443fc00089deafe","state":"ready","context":"production","branch":"main","commit_ref":"57b37be469569b909095172de0cd5bc392a755b8","available_functions":[]}`. The published site serves the marketing site from main. Round 16 and Round 17 both record open drafts. [Published deployment][production] · [R16 production read-back][r16-5]

## Closing record

**STEP ONE, THE ENGINEER WALKTHROUGH PASS — ENGINEER, DAVID-TEST-READY on exact PR #2 candidate `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2`.** The Club candidate on the PR #2 line stands walked end to end by the engineer through the package's exact-checkout route in the documented fixture scope. Every engineer walkthrough step passed in the R16-3 record, the Club authenticated placements passed in the fixture, the Club restore stands, Family Settings showed the three ruled paid tiers at their ruled prices, and the full checks passed on the final head. The exact package and Netlify preserve-production configuration are re-verified. [Walkthrough][r16-3] · [Package][package] · [Netlify result](netlify.log)

**STEP TWO, DAVID'S SIGNED-IN ACCEPTANCE — DAVID, OPEN.** David signs in himself and runs his own test pass on the PR #2 candidate as the package directs, and accepts it. The merge then executes only on David's separate merge approval word, given after his acceptance stands complete. [Exact acceptance package][package]

**HOLD.** The merge is HELD until Step One and David's signed-in acceptance both stand complete and David gives his separate merge word. GitHub still shows both PRs open and draft at the heads above. Neither PR was merged or marked ready for review in this round. The production marketing deploy stays in place. [PR #2][club-pr] · [PR #3][store-pr] · [Production deploy][production]

[r17-1]: https://github.com/eaglevisiondigital/dustincourageous/blob/r17-1/docs/launch/2026-11-30-round17-foundation.md
[r16-3]: https://github.com/eaglevisiondigital/dustincourageous/blob/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/README.md
[r16-5]: https://github.com/eaglevisiondigital/dustincourageous/blob/ad81037f701d3c5c2ba9e2e58591423212f36d88/docs/audits/round16-r16-5/README.md
[r16-gates]: https://github.com/eaglevisiondigital/dustincourageous/blob/ad81037f701d3c5c2ba9e2e58591423212f36d88/docs/launch/2026-11-30-round16-launch-gate-inventory.md
[r16-browser]: https://github.com/eaglevisiondigital/dustincourageous/blob/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/club/browser.log
[r16-reader]: https://github.com/eaglevisiondigital/dustincourageous/blob/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/club/reader.log
[r16-checks]: https://github.com/eaglevisiondigital/dustincourageous/blob/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/club/checks.log
[r16-recovery]: https://github.com/eaglevisiondigital/dustincourageous/blob/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/club/recovery.log
[r16-package]: https://github.com/eaglevisiondigital/dustincourageous/blob/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/club/source-and-package.log
[club-pr]: https://github.com/eaglevisiondigital/dustincourageous/pull/2
[store-pr]: https://github.com/eaglevisiondigital/dustincourageous/pull/3
[club-ci]: https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46481667495
[club-recovery]: https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46481667495/job/142070347139
[store-ci]: https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46482324659
[club-base-status]: https://app.netlify.com/projects/dustincourageous/deploys/6b09935c670f4d798c5c6c83
[package]: https://github.com/eaglevisiondigital/dustincourageous/blob/ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2/docs/audits/round6-r6-2/DAVID_TEST.md
[production]: https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe
````

## inventory

[docs/launch/2026-11-30-round17-launch-gate-inventory.md](https://github.com/eaglevisiondigital/dustincourageous/blob/581319df9270037e56058382c48ff8331e705046/docs/launch/2026-11-30-round17-launch-gate-inventory.md) at `581319df9270037e56058382c48ff8331e705046`.

````text
Production serves the marketing site from `main` at `57b37be469569b909095172de0cd5bc392a755b8`. GitHub PR #2 and PR #3 remain open drafts. Round 17 merged neither draft and published no production deploy. **THE SITE CANNOT TAKE A PAYMENT.** [Production deploy][production] · [GitHub and Netlify read-back][heads]

# Round 17 launch-gate inventory

Working repository `eaglevisiondigital/dustincourageous`, remote `https://github.com/eaglevisiondigital/dustincourageous.git`, branch `r17-5`.

**72 gates · 28 READY · 44 NOT READY.** Coverage follows R17-1's reconciled inventory of 66 Round 15 gates and 72 Round 16 gates. No reconciled gate or previously named David action was dropped. The closed isolated-candidate work has separate evidence from its open exact-draft or production landing. Unmet gates are assigned to ENGINEER (11), DAVID (25) and MERCHANT SIDE (8). [Round 17 foundation and reconciliation][foundation] · [Round 16 inventory][prior] · [R17-2 per-gate evidence][gates]

## Launch gates

| Gate | Verdict | Owner | Round 17 evidence and remaining action |
| --- | --- | --- | --- |
| Sitting A · Authorized sandbox Sale and recurring capability | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Authorized NMI sandbox account's Sale and recurring features. [R17-3 re-issued pack][pack] |
| Sitting A · `DC_NMI_SANDBOX_MERCHANT_ID` | NOT READY | DAVID | NOT LANDED. Complete the named entry at Isolated local Netlify Dev Functions environment, read by `previewPaymentGate` through `Netlify.env.get`. [R17-3 re-issued pack][pack] |
| Sitting A · `DC_NMI_SANDBOX_PRIVATE_API_KEY` | NOT READY | DAVID | NOT LANDED. Complete the named entry at Same isolated local Functions environment. The server-side adapter uses it for the authorization header at `https://sandbox.nmi.com/api/v5`. [R17-3 re-issued pack][pack] |
| Sitting A · `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | NOT READY | DAVID | NOT LANDED. Complete the named entry at Same local Functions environment; GET `/api/store-preview` exposes the public field as `payment.tokenizationKey` for the isolated browser component. [R17-3 re-issued pack][pack] |
| Sitting A · Hosted-field test namespace and sandbox redemption compatibility | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Authorized test account, pinned hosted payment component and fixed sandbox REST service. This capability uses no extra environment field. [R17-3 re-issued pack][pack] |
| Sitting B · Sandbox approval, decline and ambiguous/failure scenario methods | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Authorized sandbox account and Store hosted component; local checkout receives the component's `paymentToken`. [R17-3 re-issued pack][pack] |
| Sitting B · Authorized provider test transaction reconciliation lookup | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Authorized NMI sandbox transaction lookup or report, then the isolated verification record with masked references. This uses no extra application environment field. [R17-3 re-issued pack][pack] |
| Sitting B · `BOOK1-PB`, `BOOK1-HC` | NOT READY | DAVID | NOT LANDED. Complete the named entry at Existing local Store book carts and hosted checkout. [R17-3 re-issued pack][pack] |
| Sitting B · `GIFT-BOX` | NOT READY | DAVID | NOT LANDED. Complete the named entry at Existing local Store Gift Box cart and hosted checkout. [R17-3 re-issued pack][pack] |
| Sitting B · `SHIRT-KIDS`, `SHIRT-ADULT` | NOT READY | DAVID | NOT LANDED. Complete the named entry at Existing local Store shirt carts and hosted checkout. [R17-3 re-issued pack][pack] |
| Sitting B · `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges | NOT READY | DAVID | NOT LANDED. Complete the named entry at Existing local Store tier carts and hosted checkout. [R17-3 re-issued pack][pack] |
| Sitting B · Linked Club renewal per tier | NOT READY | DAVID | NOT LANDED. Complete the named entry at Internal QA plan and authorized NMI sandbox renewal operation and lookup. [R17-3 re-issued pack][pack] |
| Sitting B · Tampered client price | NOT READY | DAVID | NOT LANDED. Complete the named entry at Normal local Store POST with a deliberately invalid client price field. [R17-3 re-issued pack][pack] |
| Sitting B · Decline and ambiguous/failure | NOT READY | DAVID | NOT LANDED. Complete the named entry at Existing Store checkout messages and isolated attempt ledger, reconciled to the authorized provider lookup. [R17-3 re-issued pack][pack] |
| Sitting B · Duplicate submission | NOT READY | DAVID | NOT LANDED. Complete the named entry at Existing local Store POST and its conditional sandbox ledger key. [R17-3 re-issued pack][pack] |
| Sitting C · Card-hosted-fields first Sale and response contract | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Authorized NMI sandbox `/subscriptions` endpoint and account's card-hosted-field workflow. [R17-3 re-issued pack][pack] |
| Sitting C · Authorized linked-renewal operation or observation plus lookup | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Authorized NMI sandbox account and subscription/transaction lookup or authenticated report. The application has no renewal-method environment field. [R17-3 re-issued pack][pack] |
| Sitting C · Provider renewal record's distinct reference, subscription link, amount, status and time | NOT READY | MERCHANT SIDE | NOT LANDED. Complete the named entry at Provider subscription/transaction lookup or report and sanitized test case evidence. [R17-3 re-issued pack][pack] |
| Sitting C · Secure operator access if needed | NOT READY | DAVID | NOT LANDED. Complete the named entry at Authorized NMI test account or lookup interface specified by the method. [R17-3 re-issued pack][pack] |
| Sitting C · Original order and subscription linkage | NOT READY | ENGINEER | Capture the authorized first-charge order and subscription records, then reconcile to the permitted provider lookup. [R17-2 gate record][gates] · [R17-3 pack][pack] |
| Production marketing hold and both draft PRs | READY | ENGINEER | Netlify production read-back names marketing `main`, `ready` and `available_functions=[]`. GitHub reports both draft PRs open and unmerged. Preserve those gates. [Provider and heads][heads] |
| Approved seller display | READY | ENGINEER | Store API seller and footer matched the LLC and trade name. Club signup and Settings displayed “Offered by Dustin Courageous LLC, DBA Dustin Courageous.” [Store spot][store] · [Club spot][club] |
| Store Club tiers | READY | ENGINEER | Exact Store rendered `"$9.99 / month"`, `"$19.99 / month"`, `"$49.00 / month"`. [Store spot][store] |
| Club signup monthly prices | READY | ENGINEER | Exact Club public signup displayed the three locked monthly rates and the paid-enrollment hold. [Club spot][club] |
| Family Settings monthly prices | READY | ENGINEER | Exact Club authenticated fixture Settings displayed the three locked monthly rates and the paid-enrollment hold. [Club spot][club] |
| Gift Box price and pending shipping presentation | READY | ENGINEER | The Store card displays $69.99 and review shows Shipping and handling pending. `giftBoxPerBoxCents=null` in the unset configuration. Standalone marketing label parity has its own gate below. [Store spot][store] |
| Gift Box shipping and handling rate | NOT READY | DAVID | Rule the independent Gift Box amount for `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`. Gift Box remains held at the shipping quote while it is unset. [R17-1 foundation][foundation] · [R17-3 pack][pack] |
| Gift Box isolated test quote | NOT READY | DAVID | Approve separately the Gift Box test quote for the isolated Functions environment. The named Gift Box provider case remains gated. [R17-1 foundation][foundation] · [R17-3 pack][pack] |
| T-shirt regulated prices | READY | ENGINEER | Store renders kids $19.99 and adult $25.00. [Store spot][store] |
| T-shirt isolated test quote | NOT READY | DAVID | Approve the shirt quote at `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` in isolated Functions. The two named shirt provider cases remain gated. [R17-1 foundation][foundation] · [R17-3 pack][pack] |
| White T-shirt sample approval | NOT READY | DAVID | Approve the physical white T-shirt sample. [R17-1 foundation][foundation] · [R17-3 pack][pack] |
| Book shipping rates and quotes | READY | ENGINEER | Exact PR #3 standard two-book quote returned 1,598 cents and single-book priority returned 1,499 cents. Multi-book priority rejection has its own gate. [Store spot][store] |
| Multi-book priority delivery terms | NOT READY | DAVID | Supply a separate priority delivery ruling if multi-book priority is wanted. Keep the existing single-book limit. [R17-1 foundation][foundation] · [R17-3 pack][pack] |
| Draft Store multi-book priority hold | NOT READY | ENGINEER | Carry the isolated Store correction to the selected Store draft in a separately authorized landing and rerun rejection of a multi-book priority checkout. The exact PR #3 returned HTTP 201 and 2,998 cents for two priority books. [R17-2 gate record][gates] · [Exact Store spot][store] |
| Draft Store standalone pricing and pending-rate labels | NOT READY | ENGINEER | Carry the isolated standalone Gear and Gift Box parity changes onto the selected Store draft and prove catalog, standalone and checkout text agree. [R17-2 gate record][gates] |
| Draft Store marketing homepage containment | NOT READY | ENGINEER | Carry the isolated marketing layout correction onto the selected Store draft and measure 390/390. Exact PR #3 returned 390/434. [R17-2 gate record][gates] · [Exact Store spot][store] |
| Locked returns text | READY | DAVID | David’s ruling stands byte-for-byte as quoted below. [R17-1 foundation][foundation] · [Static read-back][static] |
| All returns placements, including PR #3 legacy mirror | READY | ENGINEER | Every enumerated point matched the locked text. The Store legacy source retains `02c1418`; no R17-5 returns edit was required. [Placement enumeration][verification] |
| PR #3 gated Store behavior | READY | ENGINEER | The memory-only receipt returned HTTP 201, status `payment_gated`, zero charge, fulfillment disabled and Pay disabled. [Store spot][store] |
| PR #3 Book One and Book Two product pages | READY | ENGINEER | Current exact PR #3 checks passed on desktop and phone. Book One presents the configured one-book shipping terms. Book Two remains updates-only with no checkout SKU. The historical go-live list remains a named record gap. [Foundation][foundation] · [Current exact product evidence][store] |
| PR #2 final David test package | READY | ENGINEER | DAVID-TEST-READY on the documented exact-checkout route, local HTTP 200. Package bytes match the established checksum. Hosted preview returned 403 from this environment. [R17-4][merge] |
| PR #2 engineering walkthrough | READY | ENGINEER | STEP ONE established complete within the exact-checkout synthetic Auth/PIN/household scope. [R17-4][merge] · [Club spot][club] |
| PR #2 authenticated payment and policy placements | READY | ENGINEER | Orders & Fulfillment, populated cart and canceled return each rendered the locked policy in the synthetic signed-in spot. Checkout came back disabled. [Club spot][club] |
| PR #2 mobile shell at 320, 390 and 430 pixels | READY | ENGINEER | R17-4 cites prior exact-head 320/390/430 results. Fresh 390px measurement on the exact head found no overflow across 42 surfaces. [Club spot][club] · [R17-4][merge] |
| PR #2 full checks, restoration and preserve-production guard | READY | ENGINEER | R17-4 re-verified exact-head GitHub CI, both preserve-production guards exit 0/1 and the unchanged candidate. Engineering’s pinned R16-3 check reported 348/348 tests, 14 fresh restore SQL suites and 94 Auth/PostgREST checks. [R17-4][merge] · [Owning R16-3 proof][r16_3] |
| Club signed-in acceptance walkthrough | NOT READY | DAVID | Run the package on desktop and phone with the existing approved adult account and Family PIN. Record exact candidate SHA, route and per-surface result. [R17-4][merge] |
| Club merge decision | NOT READY | DAVID | Give the separate merge word after the Club walkthrough passes and David’s signed-in test is complete. The Club merge remains HELD. [R17-4][merge] |
| TLC 2 navy game panels | READY | ENGINEER | Fresh Chromium screenshots and computed styles show the shared navy gradient at desktop and phone widths on the Club head. Store PR has no Club game tree. [Screenshots and executed evidence][verification] |
| TLC 3 shared hero text | READY | ENGINEER | Shared fix `c06b8f6` remains on exact PR #2. Prior owning handoff verified seven full NO FEAR HERE! signs and the distinct Activities Center banner. R17-5 spot checked the primary hero and cites the complete unchanged-head result. [Verification][verification] · [R16-3 evidence][r16_3] |
| TLC 4 kid and Family Hub full-scroll | READY | ENGINEER | Fresh exact-head 390px recheck measured 42 surfaces with no scroll or width error. Unchanged-head owning evidence covers 1440/320/390/430 and the separate entitled two-page fixture. [Club spot][club] · [R16-3 evidence][r16_3] |
| Club visual design standard | READY | ENGINEER | Exact candidate exercises the reference pages, shared navy template and Sally, QA Comet and QA Nova personalization using synthetic data. [Club spot][club] · [R17-1 foundation][foundation] |
| Published content rules | READY | ENGINEER | Exact Club frontend scan found the prayer starter “Dear God,” and no covered forbidden terms. Unchanged-head owning record cites prior 12 published rows and its contextual review. Hosted rows were not reread in this round. [Static read-back][static] · [Owning record][r16_3] |
| Production marketing copy and honesty | NOT READY | ENGINEER | Carry the approved draft update-only wording onto an authorized marketing release. The published main tree retains “Pre-Order Now.” [R17-2 gate record][gates] · [Static read-back][static] |
| Payment presentation and disabled controls on both drafts | READY | ENGINEER | Store review says “Live payment step is gated” and Pay stayed disabled. Club checkout says “Checkout coming soon” and paid enrollment is closed. [Store spot][store] · [Club spot][club] |
| December 3 canonical checkpoint | READY | ENGINEER | STANDING VERIFIED-ARMED for Thursday, December 3, 2026 at 11:59 p.m. Central. Eight empty intake fields and four empty log fields. [Fields and intake][checkpoint] |
| Book One 100-copy physical inventory | NOT READY | DAVID | Confirm physical receipt and count. Verified physical receipt of at least 100 clears on-hand claims and related fulfillment promises. [Canonical checkpoint][checkpoint] · [R17-1 foundation][foundation] |
| Book One submitted print interior page count | READY | ENGINEER | Authoritative committed print interior is 39 pages. The digital reader has 40 images including the separate front cover. KDP acceptance has a distinct David supply gate. [R17-1 foundation][foundation] · [Page-count disposition][pagecount] |
| Q2 Book One ASIN or Amazon listing URL | NOT READY | DAVID | Supply an edition-matched ASIN or Amazon listing URL when available. This does not delay checkout activation. [Canonical checkpoint][checkpoint] · [R17-1 foundation][foundation] |
| Q2 edition-specific KDP Bookshelf screenshots | NOT READY | DAVID | Supply the KDP Bookshelf screenshots when available. Print acceptance stays unestablished. This does not delay checkout activation. [Canonical checkpoint][checkpoint] · [R17-1 foundation][foundation] |
| Q2 100-copy order and shipment evidence | NOT READY | DAVID | Supply the order and shipment evidence when available for canonical checkpoint intake. Confirm physical count separately. This does not delay checkout activation. [Canonical checkpoint][checkpoint] · [R17-1 foundation][foundation] |
| Stock Netlify Dev Blob conditional claim | READY | ENGINEER | DIAGNOSED-AND-FIXED in the isolated sandbox runtime, at `803bb1e` on r16-2 and `b195709` on r16-1. R17-2 owns candidate integration and the separate deployment-scope gate. [R17-2][gates] · [R16 proof][r16_2] |
| Interrupted browser submission | READY | ENGINEER | DIAGNOSED-AND-FIXED in the isolated same-session scope at `dd61e66` on r16-2 and `613a87a` on r16-1. R17-2 owns candidate integration and the separate deployment-scope gate. [R17-2][gates] · [R16 proof][r16_2] |
| Reviewed guard landing on draft PR #3 | NOT READY | ENGINEER | Land the reviewed combined checkout and its guarded activation prerequisites on the selected Store draft with an authorized change. Exact PR #3 still lacks the guard landings. [R17-2 gate record][gates] · [R17-3 activation][activation] |
| Production and closed-session reconciliation | NOT READY | ENGINEER | Implement durable production order storage and authenticated same-checkout recovery for closed-session and ambiguous provider outcomes. [R17-2 gate record][gates] |
| Dustin Courageous merchant account and VAR | NOT READY | MERCHANT SIDE | Establish the account and VAR under Eagle Vision Payments and provide the approved credential entry route. [R17-1 foundation][foundation] · [R17-3 pack][pack] |
| Guarded Store production runtime and secret destination | NOT READY | ENGINEER | Implement the guarded public Store and Club buyer caller, paid-order recovery, authenticated reconciliation, fulfillment, entitlement, renewal-event integrations and approved production Functions secret destination. [R17-2 gate record][gates] · [R17-3 activation][activation] |
| Secure production credential entry | NOT READY | DAVID | After merchant, VAR, runtime and secure destination readiness, enter `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY`, and `DC_NMI_PUBLIC_TOKENIZATION_KEY` directly through the approved production Functions secret route. [R17-1 foundation][foundation] · [R17-3 pack][pack] |
| Isolated sandbox startup and rehearsal | READY | ENGINEER | FORM AWAITING, MODE B. R17-3 executed loopback with 5 book/Club account-path cases, 3 merchandise holds and separate synthetic receipts, 3 fixture renewals, one dispatch across eight duplicate submissions, and zero NMI calls. [R17-3 execution][activation] |
| Authorized provider test-mode proof | NOT READY | ENGINEER | Run the approved cases through the ordinary caller as relevant authorized A/B/C inputs and product test quotes land. Reconcile actual sandbox outcomes. [R17-2 gate record][gates] · [R17-3 activation][activation] |
| Post-credential sandbox reconciliation | NOT READY | ENGINEER | Compare isolated Functions, browser, ledger, approved provider lookup and linked renewal evidence per eligible case, then close the isolated credential session. [R17-2 gate record][gates] · [R17-3 activation][activation] |
| Post-credential production verification | NOT READY | ENGINEER | Verify the guarded caller and field presence by name, durable reconciliation, paid fulfillment and entitlements, and renewal safeguards before David’s live-switch word. [R17-2 gate record][gates] · [R17-3 activation][activation] |
| Live-switch word, last | NOT READY | DAVID | Give separate explicit authorization for `DC_NMI_LIVE` after provider proof, merchant setup, secure entry and engineering verification stand complete. [R17-1 foundation][foundation] · [R17-3 pack][pack] |

## December 3 checkpoint

**STANDING VERIFIED-ARMED** for Thursday, December 3, 2026 at **11:59 p.m. Central (23:59 CT)**. **Book One items not found. Physical count blank.** R17-1 recovered the canonical checkpoint and the committed Round 16 intake reported zero Q2 entries. The Book One ASIN/Amazon URL, edition-specific KDP Bookshelf evidence, and 100-copy order and shipment confirmation are still awaiting David. [Canonical checkpoint][checkpoint] · [R17-1 foundation][foundation]

| Canonical field |R13-3 / R14-3 / R15-3 entries | R16-4 entry and trigger |
| --- | --- | --- |
| Confirmation source | Blank | Blank pending David's order and shipment evidence and physical receipt confirmation |
| Confirmation date and time received, Central | Blank | Blank pending receipt of evidence |
| Edition or format | Blank | Blank pending reconciliation with the supplied record |
| Count ordered | Blank | Blank pending the order confirmation |
| Count shipped | Blank | Blank pending the shipment confirmation |
| Expected or actual delivery date | Blank | Blank pending delivery evidence |
| Count physically confirmed | Blank | Blank by design pending David's count in hand |
| Evidence filing location and reference | Blank | Blank pending filing of the supplied record |
| Status or flag | Blank | Blank pending the intake or deadline outcome |
| Date and time checked, Central | Blank | Blank pending the intake or deadline check |
| Missing evidence or confirmed shortfall | Blank | Blank pending the check |
| Follow-up owner | Blank | Blank in the log pending the outcome. DAVID owns supply and physical count confirmation. ENGINEER owns intake and logging. |

When the order, shipment or receipt evidence arrives, DAVID supplies its source and confirms the physical count. ENGINEER reconciles the edition and the confirmed quantities and enters the evidence in the canonical record fields above. A verified physical count of at least 100 clears the on-hand claim and dependent fulfillment promises. If confirmation has not arrived at the deadline, ENGINEER enters `Book One inventory unconfirmed`, the check time, the missing proof and DAVID as follow-up owner. A verified count below 100 is recorded as `Book One inventory shortfall` with the count and shortage. Checkout activation has separate gates. A delay to merchant/VAR setup past December 2 leaves the gated Store, Club testing and Q2 intake available, with the live switch held. [Canonical checkout and inventory sequence][checkpoint]

The committed Book One print interior is **39 pages**. The separate digital reader order has **40 images**, including its front cover. Public listing, orderability, KDP publication and print configuration acceptance are unestablished until the edition-specific Q2 evidence arrives. The Store Book One Amazon URL remains empty. [Page-count disposition][pagecount] · [Canonical listing check][checkpoint]

## Activation sequence

FORM AWAITING · MODE B · A NOT LANDED · B NOT LANDED · C NOT LANDED · merchant account/VAR NOT LANDED.

1. **MERCHANT SIDE** establishes the Dustin Courageous LLC merchant account and VAR under Eagle Vision Payments, and confirms the separate authorized sandbox capability, scenarios and lookup method.
2. **DAVID** supplies the authorized sandbox pack and uses the secure route for his own credential entry. Secure production entry follows the approved production runtime and secret destination.
3. **ENGINEER** executes the genuine test-mode proof through the ordinary candidate runtime as its independent prerequisites arrive.
4. **ENGINEER** carries out the post-credential verification in the isolated runtime and the separate production safeguards verification in its authorized context. Record field names and destinations only.
5. **DAVID** gives the separate live-switch word last.

R17-3's exact per-step closing states are reproduced below. Zero steps stand **PROVEN IN TEST MODE**. The carried one-item activation scope has zero extra engineer build-out prerequisites after the identified inputs and quotes. The combined Store and activation release still needs R17-2's validated shipping and replay work on the selected draft, while production still lacks the guarded buyer caller, reconciliation, fulfillment, Club access and renewal handling, and the approved secret route and post-entry verification.

| Carried step |Current closing state and owner |
| --- | --- |
| 0. Secure entry in one David session | **PACK-GATED A/B/C.** MERCHANT SIDE supplies authorization, exact supported methods, lookup and linkage details. DAVID enters the three A fields through the approved masked route, records the B approvals by case, approves C's method and arranges C access if needed. ENGINEER confirms presence, authorization, account match, named actor and applicable scope. |
| 1. Isolated normal runtime preflight | **CODE-VERIFIED, REHEARSED** using stock CLI without inputs and configured read-only output fixture. **PACK-GATED A/B** for authorized configured gate, actual hosted issuance, and lookup. ENGINEER uses the pinned runtime and preflight on an isolated machine after entry. |
| 2. Book One one-time Sales | **REHEARSED, PACK-GATED A/B.** ENGINEER runs the two ordered normal Store checkouts and reconciles each authorized provider Sale. |
| 3. Gift Box and shirts | **REHEARSED** as the quote hold and separate synthetic receipts. **PACK-GATED A/B** and DAVID's independent merchandise quotes. ENGINEER checks each approved quote before its applicable case. |
| 4. Club first charges | **REHEARSED, PACK-GATED A/B/C.** ENGINEER runs the three new one-tier cases and matches first transaction, original order and distinct subscription for each. |
| 5. Linked renewal | **REHEARSED, PACK-GATED C** and each eligible original first charge. MERCHANT SIDE supplies method, actor, lookup and field mapping. ENGINEER verifies each provider renewal against the original records, amount, outcome and time. |
| 6a. Tampered price | **REHEARSED, PACK-GATED B** for scenario approval and an independently eligible configured preflight. ENGINEER checks both cardless rejection responses and no checkout claim or dispatch. |
| 6b. Decline and ambiguous failure | **REHEARSED, PACK-GATED A/B.** After provider methods are authorized, ENGINEER verifies the buyer messages, ledger and result correlation, then uses the original checkout for any uncertain result. |
| 6c. Duplicate submission | **REHEARSED, PACK-GATED A/B.** ENGINEER runs the authorized same-checkout overlap, matches replay to original order and subscription and verifies exactly one provider transaction via the approved lookup. |
| 7. Post-credential verification | **CODE-VERIFIED, REHEARSED** for configuration checks, sanitized preflight output, buyer responses and correlation in the local fixture. **PACK-GATED A/B/C** for actual per-case provider, storefront, order and subscription reconciliation. ENGINEER records the sanitized evidence and terminates the isolated process afterward. |

The pack's single-session framing, exact named entries, and ordered proof script are reproduced in item A of the David list below. [R17-3 executed scope and held steps][activation] · [Exact activation pack][pack]

## Round closing statement

**NOT READY FOR PRODUCTION because the site cannot take a payment.**

R17-3 closed FORM AWAITING under the carried MODE B. The current isolated activation caller completed local loopback rehearsal with five account-path cases, three merchandise holds and separate synthetic receipts, three linked fixture renewals and one dispatch across eight identical submissions. The provider call count was zero. The genuine provider proof and post-credential reconciliation remain ENGINEER-owned after the authorized sandbox account, scenario approvals and independent renewal method land. MERCHANT SIDE supplies the account and methods, and DAVID supplies approvals, applicable merchandise quotes and secure credential entry. The guarded production path, deployed order reconciliation and production verification remain ENGINEER gates. [R17-3 execution][activation] · [R17-2 gate evidence][gates]

### ENGINEER

- **Sitting C · Original order and subscription linkage.** Capture the authorized first-charge order and subscription records, then reconcile to the permitted provider lookup. [R17-2 gate record][gates] · [R17-3 pack][pack]
- **Draft Store multi-book priority hold.** Carry the isolated Store correction to the selected Store draft in a separately authorized landing and rerun rejection of a multi-book priority checkout. The exact PR #3 returned HTTP 201 and 2,998 cents for two priority books. [R17-2 gate record][gates] · [Exact Store spot][store]
- **Draft Store standalone pricing and pending-rate labels.** Carry the isolated standalone Gear and Gift Box parity changes onto the selected Store draft and prove catalog, standalone and checkout text agree. [R17-2 gate record][gates]
- **Draft Store marketing homepage containment.** Carry the isolated marketing layout correction onto the selected Store draft and measure 390/390. Exact PR #3 returned 390/434. [R17-2 gate record][gates] · [Exact Store spot][store]
- **Production marketing copy and honesty.** Carry the approved draft update-only wording onto an authorized marketing release. The published main tree retains “Pre-Order Now.” [R17-2 gate record][gates] · [Static read-back][static]
- **Reviewed guard landing on draft PR #3.** Land the reviewed combined checkout and its guarded activation prerequisites on the selected Store draft with an authorized change. Exact PR #3 still lacks the guard landings. [R17-2 gate record][gates] · [R17-3 activation][activation]
- **Production and closed-session reconciliation.** Implement durable production order storage and authenticated same-checkout recovery for closed-session and ambiguous provider outcomes. [R17-2 gate record][gates]
- **Guarded Store production runtime and secret destination.** Implement the guarded public Store and Club buyer caller, paid-order recovery, authenticated reconciliation, fulfillment, entitlement, renewal-event integrations and approved production Functions secret destination. [R17-2 gate record][gates] · [R17-3 activation][activation]
- **Authorized provider test-mode proof.** Run the approved cases through the ordinary caller as relevant authorized A/B/C inputs and product test quotes land. Reconcile actual sandbox outcomes. [R17-2 gate record][gates] · [R17-3 activation][activation]
- **Post-credential sandbox reconciliation.** Compare isolated Functions, browser, ledger, approved provider lookup and linked renewal evidence per eligible case, then close the isolated credential session. [R17-2 gate record][gates] · [R17-3 activation][activation]
- **Post-credential production verification.** Verify the guarded caller and field presence by name, durable reconciliation, paid fulfillment and entitlements, and renewal safeguards before David’s live-switch word. [R17-2 gate record][gates] · [R17-3 activation][activation]

### DAVID

- **Sitting A · `DC_NMI_SANDBOX_MERCHANT_ID`.** NOT LANDED. Complete the named entry at Isolated local Netlify Dev Functions environment, read by `previewPaymentGate` through `Netlify.env.get`. [R17-3 re-issued pack][pack]
- **Sitting A · `DC_NMI_SANDBOX_PRIVATE_API_KEY`.** NOT LANDED. Complete the named entry at Same isolated local Functions environment. The server-side adapter uses it for the authorization header at `https://sandbox.nmi.com/api/v5`. [R17-3 re-issued pack][pack]
- **Sitting A · `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY`.** NOT LANDED. Complete the named entry at Same local Functions environment; GET `/api/store-preview` exposes the public field as `payment.tokenizationKey` for the isolated browser component. [R17-3 re-issued pack][pack]
- **Sitting B · `BOOK1-PB`, `BOOK1-HC`.** NOT LANDED. Complete the named entry at Existing local Store book carts and hosted checkout. [R17-3 re-issued pack][pack]
- **Sitting B · `GIFT-BOX`.** NOT LANDED. Complete the named entry at Existing local Store Gift Box cart and hosted checkout. [R17-3 re-issued pack][pack]
- **Sitting B · `SHIRT-KIDS`, `SHIRT-ADULT`.** NOT LANDED. Complete the named entry at Existing local Store shirt carts and hosted checkout. [R17-3 re-issued pack][pack]
- **Sitting B · `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges.** NOT LANDED. Complete the named entry at Existing local Store tier carts and hosted checkout. [R17-3 re-issued pack][pack]
- **Sitting B · Linked Club renewal per tier.** NOT LANDED. Complete the named entry at Internal QA plan and authorized NMI sandbox renewal operation and lookup. [R17-3 re-issued pack][pack]
- **Sitting B · Tampered client price.** NOT LANDED. Complete the named entry at Normal local Store POST with a deliberately invalid client price field. [R17-3 re-issued pack][pack]
- **Sitting B · Decline and ambiguous/failure.** NOT LANDED. Complete the named entry at Existing Store checkout messages and isolated attempt ledger, reconciled to the authorized provider lookup. [R17-3 re-issued pack][pack]
- **Sitting B · Duplicate submission.** NOT LANDED. Complete the named entry at Existing local Store POST and its conditional sandbox ledger key. [R17-3 re-issued pack][pack]
- **Sitting C · Secure operator access if needed.** NOT LANDED. Complete the named entry at Authorized NMI test account or lookup interface specified by the method. [R17-3 re-issued pack][pack]
- **Gift Box shipping and handling rate.** Rule the independent Gift Box amount for `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`. Gift Box remains held at the shipping quote while it is unset. [R17-1 foundation][foundation] · [R17-3 pack][pack]
- **Gift Box isolated test quote.** Approve separately the Gift Box test quote for the isolated Functions environment. The named Gift Box provider case remains gated. [R17-1 foundation][foundation] · [R17-3 pack][pack]
- **T-shirt isolated test quote.** Approve the shirt quote at `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` in isolated Functions. The two named shirt provider cases remain gated. [R17-1 foundation][foundation] · [R17-3 pack][pack]
- **White T-shirt sample approval.** Approve the physical white T-shirt sample. [R17-1 foundation][foundation] · [R17-3 pack][pack]
- **Multi-book priority delivery terms.** Supply a separate priority delivery ruling if multi-book priority is wanted. Keep the existing single-book limit. [R17-1 foundation][foundation] · [R17-3 pack][pack]
- **Club signed-in acceptance walkthrough.** Run the package on desktop and phone with the existing approved adult account and Family PIN. Record exact candidate SHA, route and per-surface result. [R17-4][merge]
- **Club merge decision.** Give the separate merge word after the Club walkthrough passes and David’s signed-in test is complete. The Club merge remains HELD. [R17-4][merge]
- **Book One 100-copy physical inventory.** Confirm physical receipt and count. Verified physical receipt of at least 100 clears on-hand claims and related fulfillment promises. [Canonical checkpoint][checkpoint] · [R17-1 foundation][foundation]
- **Q2 Book One ASIN or Amazon listing URL.** Supply an edition-matched ASIN or Amazon listing URL when available. This does not delay checkout activation. [Canonical checkpoint][checkpoint] · [R17-1 foundation][foundation]
- **Q2 edition-specific KDP Bookshelf screenshots.** Supply the KDP Bookshelf screenshots when available. Print acceptance stays unestablished. This does not delay checkout activation. [Canonical checkpoint][checkpoint] · [R17-1 foundation][foundation]
- **Q2 100-copy order and shipment evidence.** Supply the order and shipment evidence when available for canonical checkpoint intake. Confirm physical count separately. This does not delay checkout activation. [Canonical checkpoint][checkpoint] · [R17-1 foundation][foundation]
- **Secure production credential entry.** After merchant, VAR, runtime and secure destination readiness, enter `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY`, and `DC_NMI_PUBLIC_TOKENIZATION_KEY` directly through the approved production Functions secret route. [R17-1 foundation][foundation] · [R17-3 pack][pack]
- **Live-switch word, last.** Give separate explicit authorization for `DC_NMI_LIVE` after provider proof, merchant setup, secure entry and engineering verification stand complete. [R17-1 foundation][foundation] · [R17-3 pack][pack]

### MERCHANT SIDE

- **Sitting A · Authorized sandbox Sale and recurring capability.** NOT LANDED. Complete the named entry at Authorized NMI sandbox account's Sale and recurring features. [R17-3 re-issued pack][pack]
- **Sitting A · Hosted-field test namespace and sandbox redemption compatibility.** NOT LANDED. Complete the named entry at Authorized test account, pinned hosted payment component and fixed sandbox REST service. This capability uses no extra environment field. [R17-3 re-issued pack][pack]
- **Sitting B · Sandbox approval, decline and ambiguous/failure scenario methods.** NOT LANDED. Complete the named entry at Authorized sandbox account and Store hosted component; local checkout receives the component's `paymentToken`. [R17-3 re-issued pack][pack]
- **Sitting B · Authorized provider test transaction reconciliation lookup.** NOT LANDED. Complete the named entry at Authorized NMI sandbox transaction lookup or report, then the isolated verification record with masked references. This uses no extra application environment field. [R17-3 re-issued pack][pack]
- **Sitting C · Card-hosted-fields first Sale and response contract.** NOT LANDED. Complete the named entry at Authorized NMI sandbox `/subscriptions` endpoint and account's card-hosted-field workflow. [R17-3 re-issued pack][pack]
- **Sitting C · Authorized linked-renewal operation or observation plus lookup.** NOT LANDED. Complete the named entry at Authorized NMI sandbox account and subscription/transaction lookup or authenticated report. The application has no renewal-method environment field. [R17-3 re-issued pack][pack]
- **Sitting C · Provider renewal record's distinct reference, subscription link, amount, status and time.** NOT LANDED. Complete the named entry at Provider subscription/transaction lookup or report and sanitized test case evidence. [R17-3 re-issued pack][pack]
- **Dustin Courageous merchant account and VAR.** Establish the account and VAR under Eagle Vision Payments and provide the approved credential entry route. [R17-1 foundation][foundation] · [R17-3 pack][pack]

## Complete David list

Decided items carry forward. The seller is Dustin Courageous LLC, DBA Dustin Courageous. The approved pictured Gift Box contents and price are $69.99 plus shipping and handling. Club tiers are $9.99 child, $19.99 family and $49 ministry or homeschool monthly. T-shirts are $19.99 kids and $25 adult. Book shipping is $7.99 standard per book and $14.99 priority for one book. The returns policy is locked. [R17-1 foundation][foundation]

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

### A. Activation Input Pack and merchant setup

**A NOT LANDED · B NOT LANDED · C NOT LANDED.** After MERCHANT SIDE supplies authorized account, methods and lookup, DAVID can complete the three standing inputs in one secure session:

1. **A · DAVID.** Confirm the authorized sandbox account supports one-time Sales, recurring Sales and same-account test token redemption. Enter the three named account fields once through the approved masked prompt or approved secret store for the isolated Functions process.
2. **B · DAVID.** Approve or amend the case matrix and authorized lookup actor and method in the internal QA plan, including each independently eligible product and Club tier, linked renewal and the safety cases. MERCHANT SIDE confirms the approved mechanisms and lookup.
3. **C · DAVID.** Approve the supplied first-charge and independent linked-renewal method and arrange secure operator access if the method requires it. MERCHANT SIDE supplies the approved operation or observation, actor, reference contract and reconciliation fields.

The following standing entries and ordered execution script are from R17-3's carried one-pass pack. All 20 entries were preserved and no supplement or retirement was required. [Exact R17-3 pack][pack]

#### A. Authorized sandbox account

Confirm through the approved Eagle Vision Payments merchant channel that the account authorizes one-time Sales and recurring transactions and that its hosted component uses that account’s test namespace and can issue tokens redeemable in the account’s REST sandbox. Once merchant supply and compatibility are established, open the approved masked local prompt or secret store for the isolated Netlify Dev Functions process. Enter `DC_NMI_SANDBOX_MERCHANT_ID`, `DC_NMI_SANDBOX_PRIVATE_API_KEY` and `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` there once. The operator keeps account values in that process and records only presence by field.
| Exact field or operational input | Value kind and source | Owner and secure route | Exact destination | Proof unblocked and engineer's next action | Landing |
| --- | --- | --- | --- | --- | --- |
| Authorized sandbox Sale and recurring capability | Authorization for one-time Sale and recurring operations from MERCHANT SIDE for a single Eagle Vision Payments NMI sandbox account. | MERCHANT SIDE confirms the approved capabilities and status using the merchant channel and account console. | Authorized NMI sandbox account's Sale and recurring features. | Adapter invocation, sandbox endpoint and first charge. ENGINEER checks all three account fields came from the same authorized test account and verifies both provider request paths after the preflight. | **NOT LANDED** |
| `DC_NMI_SANDBOX_MERCHANT_ID` | Sandbox merchant identifier supplied by MERCHANT SIDE for that authorized account. | DAVID enters it himself in the masked prompt or approved local secret store. | Isolated local Netlify Dev Functions environment, read by `previewPaymentGate` through `Netlify.env.get`. | Activation gate. ENGINEER checks field presence by name and verifies `payment.mode=sandbox` on the local GET. Merchant confirmation establishes that the three fields match. | **NOT LANDED** |
| `DC_NMI_SANDBOX_PRIVATE_API_KEY` | Private REST test API security key supplied by MERCHANT SIDE for the same account. | DAVID enters it himself through the same masked local route. | Same isolated local Functions environment. The server-side adapter uses it for the authorization header at `https://sandbox.nmi.com/api/v5`. | Account adapter, test response, order and confirmation. ENGINEER verifies the server-only test request and matches the provider reference with the local ledger. | **NOT LANDED** |
| `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | Matched public NMI Payment Component test key supplied by MERCHANT SIDE from that account's Merchant Keys. | DAVID enters it himself through the same masked local route. | Same local Functions environment; GET `/api/store-preview` exposes the public field as `payment.tokenizationKey` for the isolated browser component. | Token issuance and forwarding. Following the compatibility confirmation below, ENGINEER verifies hosted issuance and same-account sandbox REST redemption via the normal checkout POST. | **NOT LANDED** |
| Hosted-field test namespace and sandbox redemption compatibility | Capability decision for the matched public test key with pinned `@nmipayments/nmi-pay@1.1.1`. The package uses `secure.nmi.com/token/inline.php`, `/token/api/create` and `/token/api/lookup`; the app's REST origin is `sandbox.nmi.com/api/v5`. MERCHANT SIDE confirms the hosted paths use the authorized test namespace and yield a test token the same account's sandbox REST API accepts. | MERCHANT SIDE confirms by capability and method name in the approved merchant channel. DAVID enters the existing public field once as above. | Authorized test account, pinned hosted payment component and fixed sandbox REST service. This capability uses no extra environment field. | Tokenized payment. ENGINEER checks confirmed origin and test namespace before card entry and verifies sandbox token redemption during the first book case. If the provider cannot confirm compatibility, ENGINEER holds all provider submissions and owns any authorized sandbox-specific widget integration. | **NOT LANDED** |

#### B. Scenario approval

In the internal QA plan, approve or amend this complete named case set in the same session: Book One paperback with standard shipping, hardcover with priority shipping, Gift Box Sale with its separately approved test quote, kids and adult shirt Sales with their separately approved test quote, the first charge for each of the three Club tiers, a distinct linked renewal for each original subscription, two cardless client-price rejection cases, the approved distinct decline and uncertain-failure cases, and the one-checkout concurrent duplicate and replay case. Mark each row approved or held and cite the permitted lookup actor and mechanism where they apply. MERCHANT SIDE supplies the approved provider mechanisms in its secure channel. The browser's provider component handles approved test-card data. It sends a single-use `paymentToken` on the app's local POST. Scenario approvals are operational inputs recorded in the plan. [Successor source][pack_candidate]

| Exact field or scenario | Value kind and source | Owner and secure route | Exact destination | Proof unblocked and engineer's next action | Landing |
| --- | --- | --- | --- | --- | --- |
| Sandbox approval, decline and ambiguous/failure scenario methods | Permitted account-specific methods for the three provider outcomes at the server-priced totals, from MERCHANT SIDE. | MERCHANT SIDE confirms the methods in the approved merchant channel. The authorized operator uses approved test data directly in NMI-hosted fields and uses sandbox account controls for provider triggers. | Authorized sandbox account and Store hosted component; local checkout receives the component's `paymentToken`. | Approval, decline and failed-result safety. ENGINEER verifies each case reaches the provider and identifies the stopping point if a case fails in widget validation. | **NOT LANDED** |
| Authorized provider test transaction reconciliation lookup | MERCHANT SIDE identifies the approved test lookup or report, authorized actor and returned reference, order correlation, outcome, amount and timestamp fields for Sales and safety outcomes. The checkout sends the original order's `order_details.order_id`. | MERCHANT SIDE confirms the permitted lookup and mappings in the merchant channel. The authorized actor retrieves the observed evidence through the account route. | Authorized NMI sandbox transaction lookup or report, then the isolated verification record with masked references. This uses no extra application environment field. | Order, confirmation and decline/ambiguity/duplicate verification. ENGINEER checks the lookup is available before cases and uses it to reconcile each result and the single-dispatch duplicate evidence. | **NOT LANDED** |
| `BOOK1-PB`, `BOOK1-HC` | DAVID's approval of paperback with standard shipping and hardcover with priority shipping at current server totals. MERCHANT SIDE supplies the approved provider mechanism above. | DAVID records the two case names and approvals in the internal QA plan. | Existing local Store book carts and hosted checkout. | Cart through confirmation. ENGINEER starts with the two book cases for independent one-time Sale results. | **NOT LANDED** |
| `GIFT-BOX` | DAVID's approval of the sandbox Sale case at the ruled item price and independently approved shipping quote. | DAVID records the case approval in the internal QA plan during the same sitting. | Existing local Store Gift Box cart and hosted checkout. | Real test result and receipt. ENGINEER verifies the separate shipping dependency before running the approved case. | **NOT LANDED** |
| `SHIRT-KIDS`, `SHIRT-ADULT` | DAVID's approvals of two sandbox Sale cases at the ruled prices with their separately approved test quote. | DAVID records both case approvals in the internal QA plan. | Existing local Store shirt carts and hosted checkout. | Real test results and receipts. ENGINEER verifies the separate shirt quote and runs both. | **NOT LANDED** |
| `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges | DAVID's approvals of the three distinct initial-charge and monthly registration cases. MERCHANT SIDE confirms the supported first-sale contract in Sitting C. | DAVID records approvals by tier in the internal QA plan. | Existing local Store tier carts and hosted checkout. | Club first charge. ENGINEER captures the first transaction and subscription reference for each tier, with its expected amount and billing interval. | **NOT LANDED** |
| Linked Club renewal per tier | DAVID's approval to exercise the supported test-only renewal method identified in Sitting C for each of the three original Club subscriptions. | DAVID records approval by case name. The authorized operator uses the merchant-approved account route. | Internal QA plan and authorized NMI sandbox renewal operation and lookup. | Linked renewal. ENGINEER matches each independently returned test renewal against the original order and subscription. | **NOT LANDED** |
| Tampered client price | DAVID's approval of the existing server-priced validation case. | DAVID records approval in the QA plan. The engineer's isolated request uses only case data. | Normal local Store POST with a deliberately invalid client price field. | Pricing safety. ENGINEER asserts HTTP 400 before token or provider work and verifies no recorded attempt or dispatch. | **NOT LANDED** |
| Decline and ambiguous/failure | DAVID's two approvals for the separate definite decline and uncertain failure mechanisms supplied in this sitting. | DAVID records approvals by scenario name. The authorized operator uses only the supported provider method and hosted input route. | Existing Store checkout messages and isolated attempt ledger, reconciled to the authorized provider lookup. | Failure safety. ENGINEER checks no approved order, subscription or access and preserves the same checkout for an uncertain result. | **NOT LANDED** |
| Duplicate submission | DAVID's approval for a same-checkout concurrent submission and replay in the approved sandbox, using the original `requestId`, cart and shipping selection. | DAVID records the named case approval. ENGINEER uses the approved hosted payment route and keeps any transient token in process memory. | Existing local Store POST and its conditional sandbox ledger key. | Idempotency. ENGINEER verifies one provider test transaction, one order and one subscription where applicable across the duplicate and replay. | **NOT LANDED** |

#### C. Test-only linked renewal

Have the merchant channel identify the authorized first Sale contract, a test-only operation or observation that produces an independent renewal for each original subscription, the lookup/report, the retrieval actor and the exact returned field mapping. In the same session, arrange that actor’s secure access if required and approve the method in the QA plan. The first charge must return both the first transaction and subscription references and save the original order; the renewal lookup must show its own transaction linked to that same subscription, its amount, outcome and time. The engineer reconciles all three references per tier.
| Exact field or operational input | Value kind and source | Owner and secure route | Exact destination | Proof unblocked and engineer's next action | Landing |
| --- | --- | --- | --- | --- | --- |
| Card-hosted-fields first Sale and response contract | MERCHANT SIDE confirms that account and card token support the actual subscription request's immediate first Sale with distinct transaction and subscription references. The code supplies `type`, `amount`, `plan_amount`, `plan_payments`, `month_frequency`, `day_of_month`, `start_date`, `payment_details.payment_token` and `order_details.order_id`. | MERCHANT SIDE confirms capabilities and response field names in the approved merchant channel. | Authorized NMI sandbox `/subscriptions` endpoint and account's card-hosted-field workflow. | Recurring first charge. ENGINEER confirms a genuine first test Sale using `transaction_id` and the separate subscription `id` and verifies both in provider lookup. | **NOT LANDED** |
| Authorized linked-renewal operation or observation plus lookup | MERCHANT SIDE supplies a permitted test-only method that produces or exposes an independent renewal for the original subscription, plus its authorized actor and authenticated retrieval path. | MERCHANT SIDE names operation, actor and lookup/report in the approved merchant channel. | Authorized NMI sandbox account and subscription/transaction lookup or authenticated report. The application has no renewal-method environment field. | Linked renewal. ENGINEER executes or observes the approved operation and reconciles its result. If it supplies schedule creation only, quote that exact stop and leave linked-renewal proof open. | **NOT LANDED** |
| Provider renewal record's distinct reference, subscription link, amount, status and time | Exact field names in the provider lookup or report for the approved method. MERCHANT SIDE supplies the schema once the method is identified. | MERCHANT SIDE names the mappings in the merchant channel. The authorized operator retrieves evidence in the approved test account. | Provider subscription/transaction lookup or report and sanitized test case evidence. | Linked renewal. ENGINEER verifies a distinct renewal reference, same subscription, original order correlation, expected amount, test outcome and time. | **NOT LANDED** |
| Secure operator access if needed | Access authorization for the actor named by the approved renewal method, obtained through the approved account route. | DAVID arranges access through that route if the method requires it. | Authorized NMI test account or lookup interface specified by the method. | Test renewal and evidence retrieval. ENGINEER verifies the authorized actor can run or observe the method before beginning the sequence. | **NOT LANDED** |
| Original order and subscription linkage | Checkout and provider fields generated in the first charge: `order.id`, `order.payment.reference`, `order.subscription.id`, `order.subscription.monthlyCents`, `order.subscription.nextBillingDate`, provider `transaction_id` and `id`, and request `order_details.order_id`. | ENGINEER records sanitized correlations from the authorized test; the authorized operator retrieves provider records through the approved account route. | Isolated local order ledger and permitted provider lookup, with references redacted in the evidence. | Linked renewal. ENGINEER maps each original order and first transaction to its subscription and the independent renewal, with Club access held. | **PENDING FIRST AUTHORIZED CHARGE** |

All 20 Round 15 rows carry forward, including hosted component compatibility and authorized provider lookup. R16-1 identified no additional payment-pack fields or retired entries. The same public field is entered once. ENGINEER sets `DC_NMI_SANDBOX_ENABLED` only in the isolated Functions process. Netlify Dev supplies `NETLIFY_DEV` for context and the isolated ledger. The code fixes the sandbox REST origin. Provider lookup, linked renewal and production VAR use the authorized operational routes named in this pack.

#### One-pass execution

Use the immutable [Round 16 sandbox runtime][pack_candidate] on `r16-1`, descended from the established draft PR #3 head `e880e9da5fc385eea378bc6c108d10d1fad89d20`. The draft PR #3 still serves the gated synthetic Store preview. This runbook carries the original [Round 15 script][pack_prior-pack], with two current corrections. Step 1 now pins the Round 16 Store successor and its executed offline preflight. Steps 6b and 6c use the coordinated R16-2 review hold and atomic local sandbox ledger ports. A/B/C, merchandise dependencies and the live-only sequence carry forward. [R16-2 fixture proof][pack_duplicate-proof] · [Mode B evidence][pack_execution]

Keep browser HARs, request bodies, account values and token material out of the durable record. Use case names, status lines, amounts, affirmative linkage checks and masked references in the proof.

| Order | Action on landing | Required evidence and next step |
| --- | --- | --- |
| 0. Secure entry in one David session | MERCHANT SIDE supplies A's capability and token-namespace confirmations, B's provider methods and lookup, and C's first-charge and linked-renewal method. DAVID enters the three A fields in one secure session, approves the available B cases in one QA plan, and arranges C access if required. ENGINEER checks landed status per required entry, account match, lookup schema and authorized actor before each applicable case. | Record only presence/approval and destination by field, plus who can retrieve provider-side test results. With account and scope authorized, run preflight. In a partial landing, run only independently authorized cases and name each held case, field and owner. If C’s first-charge contract is unresolved, hold the Club first charges. If only the renewal method is unresolved, preserve completed first-charge evidence and hold the linked renewals. If token namespace or account authority is unresolved, hold provider submissions before entering test card data. |
| 1. Isolated normal runtime preflight | On the pinned sandbox candidate in a fresh local checkout, first verify `git rev-parse HEAD` reports `613a87a37257c7f93a4a1226c77df5aa5241c0f5`. The Round 16 candidate carries the isolated normal caller onto the GitHub-established Store successor, requires distinct first and subscription references, and includes the protected read-only preflight. Then run locked `npm ci --ignore-scripts --no-audit --no-fund` with a writable cache and `node scripts/build-store-preview.cjs`. Start Netlify Dev offline on the isolated Linux machine using the previously exercised CLI 27.20.1 recipe `netlify dev --offline --internal-disable-edge-functions --port 48893`; use `http://127.0.0.1:48893/store-preview/`. Confirm the isolated machine or container restricts inbound access to the engineering operator. The tested CLI listens on a wildcard interface, so loopback URL use alone does not isolate the listener. Keep public tunnels and forwarded listeners disabled. In that process use the injected `NETLIFY_DEV` and set the engineer-only `DC_NMI_SANDBOX_ENABLED=true` switch. Verify `GET /api/store-preview` against that same loopback origin with `node scripts/store-sandbox-preflight.mjs <full tested SHA> sandbox`. | Quote `Loaded function store-preview`, HTTP 200, `payment.mode=sandbox`, `payment.live=false`, only designated public tokenization field present, correct runtime SHA, and isolated sandbox ledger selection `.netlify/store-sandbox-orders` on the local filesystem. Do not print the GET body. Use a fresh browser context and confirm it mounts authorized test hosted fields in a complete review after the A compatibility approval. A synthetic mode, unexpected origin, absent field, or non-isolated context stops provider submissions. If passed, run books. |
| 2. Book One one-time Sales | Use two one-item normal browser checkouts: `BOOK1-PB` with standard shipping and `BOOK1-HC` with priority, each with a fresh checkout ID. Enter the approved sandbox test scenario only through the hosted fields. The normal POST must invoke the default Store Function, account gateway and `/payments/sale`. | For each, quote HTTP 201, `sandbox_confirmed`, exact test amount 2298 or 3498 cents and respective shipping 799 or 1499 cents, browser receipt, zero actual charge and disabled fulfillment. Match `order.id`, `order.payment.reference` and the provider's sandbox Sale `id`, amount, outcome and time. If the first token redemption cannot be confirmed, stop succeeding provider cases and record the exact owner/dependency. Then run independently quoted merchandise. |
| 3. Gift Box and shirts | Check DAVID-approved separate merchandise quotes in the isolated runtime. Use one-unit carts for `GIFT-BOX`, `SHIRT-KIDS` and `SHIRT-ADULT` on the same Store route and approved hosted Sale scenario. The three server merchandise amounts are 6999, 1999 and 2500 cents, each plus its own approved quote. | For each eligible case, quote complete quote, server total, HTTP 201, `sandbox_confirmed`, receipt, zero actual charge and disabled fulfillment, and reconcile provider reference/amount/status as for books. For a missing quote, record `422 sandbox_shipping_unset` or the matching browser quote hold, the exact missing field and DAVID as owner. Use the book rate only for books. Then run Club independently. |
| 4. Club first charges | For `CLUB-CHILD`, `CLUB-FAMILY` and `CLUB-MINISTRY`, submit three fresh one-tier checkouts through normal Store hosted fields and the same Function. Verify the authorized card up-front Sale uses `/subscriptions`. | Each passing case shows HTTP 201, `sandbox_confirmed`, first charge and monthly cents 999, 1999 or 4900, paired but distinct first transaction `transaction_id` and subscription `id`, expected next date, receipt, zero actual charge and no Club access/fulfillment. Match the first transaction to `order.payment.reference` and subscription to `order.subscription.id`. If the transaction and subscription references are equal or the response lacks either, retain the same checkout ID in the unknown outcome state and reconcile through the approved lookup. Record exact missing-contract or response stops by tier, then run linked renewal for established first charges. |
| 5. Linked renewal | Use Sitting C's exact method with its authorized actor on each established subscription. Retrieve the independent renewal from the approved lookup/report. Reconcile it using the exact provider field mapping with the initial transaction, subscription, original local order tag, amount, status and time. | Quote the distinct provider test renewal outcome, verified same subscription and original order, amount/time check and access held. If only schedule setup exists or a first charge is unproven, name that exact hold, owner and tier. A method that cannot produce independent evidence stays MERCHANT SIDE-owned. Then run safety. |
| 6a. Tampered price | On the already configured local route, send two fresh same-origin POST requests with a valid one-item cart structure, one with an extra client-supplied total-price field and one with a cart-line price field. Both use the normal route without card or token data. | Quote HTTP 400 and `Send a preview request ID and a nonempty cart.` for the total-price field. Quote HTTP 400 and `Choose a valid item and quantity for each cart line.` for the cart-line price field. Verify zero provider dispatches and zero new checkout records for both. Then run decline/failure. |
| 6b. Decline and ambiguous failure | Using two independent approved provider scenarios and fresh checkout IDs, submit the agreed one-tier Club card cases through the hosted fields. Check the browser result and authoritative sandbox lookup for the same attempts using the approved checkout-reference correlation and authorized actor. For uncertain failure retain the original checkout ID and use only the approved lookup or same-checkout replay. If a tab closes or a new browser session starts, identify the prior attempt in the isolated ledger and approved provider lookup before opening a fresh checkout; the retained review state applies to the original browser session. | Quote decline HTTP 402 `test_payment_declined` and uncertain outcome HTTP 409 `test_payment_unknown` if observed, corresponding buyer messages, no approved local order, no Club access or receipt, and the observed provider transaction/subscription count. If the provider outcome is itself uncertain, preserve the held state and the provider-side reconciliation remainder. Then run duplicate. |
| 6c. Duplicate submission | Use the same authorized one-tier sandbox checkout, request ID, cart and selection for two concurrent normal route submissions and an identical replay. Keep the token transient within the isolated harness. Do not generate a new ID for replay. | Quote the first HTTP 201, overlap HTTP 409 `test_payment_pending` or HTTP 200 for an already-saved result, then HTTP 200 replay with the same order and subscription. Verify exactly one provider dispatch, test transaction, order and subscription using case/ledger/provider amounts and references. Then reconcile. |
| 7. Post-credential verification | ENGINEER compares storefront, Function, isolated ledger and authenticated provider outcomes for every expected case. Remove the secret injection by terminating the isolated process when done. Publish a sanitized report with tested SHA, per-case expected/observed results, mode, source evidence and exact held owner/action. | Quote actual sandbox counts, each safety result, renewal linkage by tier, no production/fulfillment/access change and outstanding dependencies. Declare provider test-mode proof complete only when every required real case has the expected evidence. The live-only sequence below gives the separate release dependencies. |

**MERCHANT SIDE** establishes the production account and VAR under Eagle Vision Payments. **DAVID** enters `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY`, and `DC_NMI_PUBLIC_TOKENIZATION_KEY` via the approved production Functions secret route after account, VAR, guarded runtime and secret destination readiness. The evidence records only named fields, destinations and presence. [R17-3 pack][pack]

### B. Gift Box shipping and preserved merchandise decisions

- **DAVID.** Rule the separate shipping and handling amount for `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` and approve the independent isolated Gift Box test quote. The unset field holds the Gift Box's shipping quote.
- **DAVID.** Approve the independent T-shirt test quote at `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` and separately approve the physical white T-shirt sample.
- **DAVID.** Supply a multi-book priority ruling only if the option is wanted. The authorized priority price covers one book.

### C. Club merge

**STEP ONE, THE ENGINEER WALKTHROUGH PASS.** The Club candidate on the PR #2 line stands walked end to end by the engineer. The Club test package is executed in full on the final candidate head, every step PASS with its evidence, the Club authenticated placements passing, the Club restore standing, Family Settings showing the three ruled paid tiers at their ruled prices, the full checks passing on the final head, and the Netlify preserve-production configuration verified. The candidate then stands DAVID-TEST-READY with nothing engineer-side standing in front of David's own pass.

**STEP TWO, DAVID'S SIGNED-IN ACCEPTANCE.** David signs in himself and runs his own test pass on the PR #2 candidate as the package directs, and accepts it. The merge then executes only on David's separate merge approval word, given after his acceptance stands complete. The merge stays HELD until BOTH steps stand complete and David gives that word. This round executes neither David's acceptance nor the merge.

**STEP ONE, THE ENGINEER WALKTHROUGH PASS — ENGINEER, DAVID-TEST-READY on exact PR #2 candidate `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2`.** The Club candidate on the PR #2 line stands walked end to end by the engineer through the package's exact-checkout route in the documented fixture scope. Every engineer walkthrough step passed in the R16-3 record, the Club authenticated placements passed in the fixture, the Club restore stands, Family Settings showed the three ruled paid tiers at their ruled prices, and the full checks passed on the final head. The exact package and Netlify preserve-production configuration are re-verified.

**STEP TWO, DAVID'S SIGNED-IN ACCEPTANCE — DAVID, OPEN.** David signs in himself and runs his own test pass on the PR #2 candidate as the package directs, and accepts it. The merge then executes only on David's separate merge approval word, given after his acceptance stands complete. The Club merge remains **HELD**. [Exact steps and ownership in R17-4][merge]

### D. Q2 supply when available

- **DAVID.** Supply the Book One ASIN and matching Amazon listing URL when available.
- **DAVID.** Supply edition-specific KDP Bookshelf screenshots of publication and print setup or acceptance.
- **DAVID.** Supply the 100-copy order and shipment confirmation and separately confirm physical receipt. ENGINEER enters the evidence and counts in the canonical checkpoint. These Q2 items do not gate checkout activation. [Canonical intake][checkpoint]

Round 16's recovered David list stands covered, including separate merchandise decisions, secure production entry and the physical count. No David action was dropped. [Round 16 David list][prior] · [R17-1 foundation][foundation]

### E. Live-switch word

**DAVID · LAST.** Give separate explicit authorization for `DC_NMI_LIVE` after the required provider test-mode proof, merchant account and VAR setup, secure entry and ENGINEER verification all stand complete. [R17-3 pack][pack]

[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/bebe6bb813fde23782d4a65fdfd5a8c3221a82a0/docs/launch/2026-11-30-round17-foundation.md
[gates]: https://github.com/eaglevisiondigital/dustincourageous/blob/dd7febaac3d5f3e185cc13a98ad42a519a31922e/docs/audits/round17-r17-2/README.md
[activation]: https://github.com/eaglevisiondigital/dustincourageous/blob/0112948b6f390a7e965661c83fb1c3f9a3139e08/docs/launch/2026-11-30-round17-nmi-activation.md
[pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/0112948b6f390a7e965661c83fb1c3f9a3139e08/docs/launch/2026-11-30-round17-activation-input-pack.md
[merge]: https://github.com/eaglevisiondigital/dustincourageous/blob/4d47e126de6df60f2c0a93f63bbaed18cab6dbd3/docs/audits/round17-r17-4/README.md
[prior]: https://github.com/eaglevisiondigital/dustincourageous/blob/ad81037f701d3c5c2ba9e2e58591423212f36d88/docs/launch/2026-11-30-round16-launch-gate-inventory.md
[r16_3]: https://github.com/eaglevisiondigital/dustincourageous/blob/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/README.md
[r16_2]: https://github.com/eaglevisiondigital/dustincourageous/blob/75b0dec049b709110b9ef3a6bc900a7aeea9dae8/docs/audits/round16-r16-2/README.md
[checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/41448a4257ec6515f2d4c721b769134fa607720f/docs/launch/2026-11-29-round7-book-one-checkpoint.md#round-16-checkpoint-verification
[pagecount]: https://github.com/eaglevisiondigital/dustincourageous/blob/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/book-one-page-count.md
[production]: https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe
[heads]: ../audits/round17-r17-5/README.md#github-and-netlify
[static]: ../audits/round17-r17-5/static-readback.log
[club]: ../audits/round17-r17-5/club-spot.log
[store]: ../audits/round17-r17-5/store-spot.log
[verification]: ../audits/round17-r17-5/README.md
[pack_foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/0112948b6f390a7e965661c83fb1c3f9a3139e08/docs/launch/2026-11-30-round16-foundation.md
[pack_r13-close]: https://github.com/eaglevisiondigital/dustincourageous/blob/0f8636a6cbc53b43e8be18cf4276749e02d17f77/docs/audits/round13-r13-6/README.md#complete-david-list
[pack_candidate]: https://github.com/eaglevisiondigital/dustincourageous/commit/613a87a37257c7f93a4a1226c77df5aa5241c0f5
[pack_shipping]: https://github.com/eaglevisiondigital/dustincourageous/blob/613a87a37257c7f93a4a1226c77df5aa5241c0f5/scripts/store-functions/store-preview/shipping.mjs
[pack_live]: https://github.com/eaglevisiondigital/dustincourageous/blob/613a87a37257c7f93a4a1226c77df5aa5241c0f5/scripts/store-functions/store-preview/nmi.mjs#L125-L150
[pack_execution]: https://github.com/eaglevisiondigital/dustincourageous/blob/0112948b6f390a7e965661c83fb1c3f9a3139e08/docs/launch/2026-11-30-round16-nmi-activation.md
[pack_prior-pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/cc1c64125e08b711938d12836374d484c32f1eb9/docs/launch/2026-11-30-round15-activation-input-pack.md
[pack_duplicate-proof]: https://github.com/eaglevisiondigital/dustincourageous/blob/75b0dec049b709110b9ef3a6bc900a7aeea9dae8/docs/audits/round16-r16-2/rehearsal.txt
````

## spot

[docs/audits/round17-r17-5/README.md](https://github.com/eaglevisiondigital/dustincourageous/blob/581319df9270037e56058382c48ff8331e705046/docs/audits/round17-r17-5/README.md) at `581319df9270037e56058382c48ff8331e705046`.

````text
Working repository `eaglevisiondigital/dustincourageous`, remote `https://github.com/eaglevisiondigital/dustincourageous.git`, branch `r17-5`.

# R17-5 final verification and consolidation

**NOT READY FOR PRODUCTION because the site cannot take a payment.** Netlify production serves the marketing site from `main` at `57b37be469569b909095172de0cd5bc392a755b8` with `available_functions=[]`. Both PRs remain open drafts. [Production][production] · [Closing inventory and complete David list][inventory]

## GitHub and Netlify

```text
$ git ls-remote origin refs/heads/main refs/heads/build/adventure-club-app refs/pull/2/head refs/pull/3/head refs/heads/r17-1 refs/heads/r17-2 refs/heads/r17-3 refs/heads/r17-4 refs/heads/r17-5
29301138b40644a9f38973048834c656b497b1a9	refs/heads/build/adventure-club-app
57b37be469569b909095172de0cd5bc392a755b8	refs/heads/main
bebe6bb813fde23782d4a65fdfd5a8c3221a82a0	refs/heads/r17-1
dd7febaac3d5f3e185cc13a98ad42a519a31922e	refs/heads/r17-2
0112948b6f390a7e965661c83fb1c3f9a3139e08	refs/heads/r17-3
4d47e126de6df60f2c0a93f63bbaed18cab6dbd3	refs/heads/r17-4
ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2	refs/pull/2/head
e880e9da5fc385eea378bc6c108d10d1fad89d20	refs/pull/3/head
```

GitHub PR metadata was read again by pull number and exact SHA. PR #2 is open, draft, unmerged, head `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2`, base `build/adventure-club-app`. PR #3 is open, draft, unmerged, head `e880e9da5fc385eea378bc6c108d10d1fad89d20`, base `main`. Exact-head Actions returned `Adventure Club CI 46481667495 completed success` and `Store Preview Evidence 46482324659 completed success`. No discrepancy from R17-1's opening refs or R17-4's exact read-back. R17-5's own delivered ref is checked with `git ls-remote --heads origin refs/heads/r17-5` after pushing this record and is quoted with the immutable result in the handoff report. [Provider JSON output](provider-readback.json) · [R17-4 check and state details][merge]

Netlify `netlify_deploy_get_deploy_for_site` for project `ef2fca5e-08b2-4c3d-960e-e5c2c4fad6be` and deploy `6aa23a457443fc00089deafe` returned state `ready`, context `production`, branch `main`, commit `57b37be469569b909095172de0cd5bc392a755b8`, `available_functions=[]`, `required_functions=[]` and `required_edge_functions=[]`. The active production deploy ID agrees with the opening project lookup. [Read-back](provider-readback.json) · [Production][production]

## Rulings ancestry

The original Round 3 evidence commits `37aa25f` and `4e6c73a` resolve from their owning branches. For each of PR #2 and PR #3, `git merge-base --is-ancestor <ruling> <head>` exited `1` for both original commits. PR #2 carries the returns ruling through `f1e6bea` and `9389ba6`, and the games application through `c7d712c` and `d58e6e8` (exits `0`). PR #3 carries the returns ruling through `9aa30f4` and legacy `02c1418` (exits `0`), and `git ls-tree -d --name-only e880e9da5fc385eea378bc6c108d10d1fad89d20 club-app` was empty. Both games are exercised on the Club tree. [Exact ancestry and source output](static-readback.log) · [Foundation][foundation]

## Per-item verification

| Item | Result | Evidence and scope |
| --- | --- | --- |
| Seller display | PASS | Store API `{"legalName":"Dustin Courageous LLC","tradeName":"Dustin Courageous"}` and footer matched. Club public signup and signed-in Settings rendered “Offered by Dustin Courageous LLC, DBA Dustin Courageous.” [Store spot](store-spot.log) · [Club spot](club-spot.log) |
| Club tiers in Store, signup and Family Settings | PASS | Every surface rendered Child `$9.99 / month`, Family `$19.99 / month` and Ministry or homeschool `$49.00 / month`. [Store spot](store-spot.log) · [Club spot](club-spot.log) |
| Gift Box $69.99 and unset shipping | PASS | Exact Store card, review and configuration gave `$69.99`, pending shipping and `giftBoxPerBoxCents=null`. DAVID owns the rate. Standalone label disparity is separately named below. [Store spot](store-spot.log) |
| T-shirts | PASS | Exact Store prices kids `$19.99` and adult `$25.00`. White sample and isolated test quote stay DAVID gates. [Store spot](store-spot.log) |
| Governing book shipping configuration | PASS | `bookStandardPerBookCents:799` and `bookPriorityPerBookCents:1499`. Two standard books quote `1598` cents and one priority book quotes `1499` cents. [Store spot](store-spot.log) |
| Multi-book priority on exact PR #3 | FAIL | Exact PR #3 returns HTTP `201` with `2998` cents for two books. R17-2 proved the isolated successor rejects this with HTTP `400`. ENGINEER owns selected-draft landing and recheck. [Store spot](store-spot.log) · [R17-2][gates] |
| 390px Store marketing containment and standalone Gear/Gift Box labels | FAIL | Exact PR #3 homepage measured 390/434. The standalone prices retain older pending language. R17-2 proved candidate parity and 390/390. ENGINEER owns landing. [Store spot](store-spot.log) · [R17-2][gates] |
| PR #3 Book One and Two product pages | PASS | Book One and Two rendered the committed release dates, story and navy treatment at desktop and phone sizes. Book One has governed single-book delivery terms. Book Two is updates-only. The original historical go-live list is an evidence gap. [Store spot](store-spot.log) · [Owning evidence][r16-3] |
| Locked returns copy and all insertions on both drafts | PASS | Fourteen exact placements below, including PR #3 legacy mirror. No correction or landing commit required. [Static read-back](static-readback.log) · [Store spot](store-spot.log) · [Club spot](club-spot.log) |
| TLC 2 game surfaces | PASS | `linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57))` rendered on both game panels at 390 and 1440px. Screenshots below. [Club spot](club-spot.log) · [Computed styles](club-computed-styles.json) |
| TLC 3 hero sign | PASS | The fix `c06b8f6` remains in the Club head. The current desktop and phone primary hero screenshots both visibly read “NO FEAR HERE!”. The unchanged-head seven-surface record supports the same closure. Activities Center has its separate “ADVENTURE AWAITS!” banner. [TLC 3 screenshots][r16-3] |
| TLC 4 full-scroll | PASS | Fresh 390px and 1440px fixtures each reached all 42 measured surfaces without overflow or browser/console errors. Exact-head R16-3 covered 1440/320/390/430 and an entitled synthetic two-page reader. David's signed-in acceptance is separate. [Club spot](club-spot.log) · [R16-3][r16-3] |
| Club design standard | PASS | Shared navy theme, reference pages, Family Hub and fixture personalization re-exercised on the exact head. Inline receipt count was 28. Individual filename metadata was unavailable. [Club spot](club-spot.log) · [Foundation][foundation] |
| Content rules | PASS | Exact frontend spot found “Dear God,” and zero listed forbidden-term matches. For published rows, cite the unchanged-head owning review of 12 records, zero devil-name or occult/horror hits and seven contextual fear references. Hosted content records were outside this fixture. [Static output](static-readback.log) · [R16-3][r16-3] |
| R16 duplicate-submission proof, isolated scope | PASS | “Stock Netlify Dev Blob conditional claim” and “Interrupted browser submission” close DIAGNOSED-AND-FIXED on their isolated scopes. r16-2 `803bb1e` / `dd61e66` and activation `b195709` / `613a87a`. R16-2 ran a LOCAL FIXTURE ONLY: eight identical Club submissions produced one `201`, seven `409`s and a replay `200` with the original records. R17-2 and R17-3 report the same 1/7/200 shape with one dispatch in respective local runs. [Foundation][foundation] · [R17-2][gates] · [R17-3][activation] |
| Duplicate-submission landing and deployed reconciliation | FAIL | Candidate integrated and proven in isolation. ENGINEER still owns the selected Store line landing and the wider durable deployed and closed-session recovery, with approved lookup for any uncertain provider attempt. The activation pin carries the scoped local guard commits. [R17-2][gates] · [R17-3][activation] |
| PR #2 mobile shell | PASS | Exact 390px measurements show document=viewport across 42 surfaces. R17-4 and R16-3 cite 320/390/430 results. [Club spot](club-spot.log) · [R17-4][merge] |
| PR #2 authenticated placements | PASS | Populated cart, canceled return, Orders & Fulfillment rendered the locked policy. Checkout disabled. Exact synthetic test account scope. [Club spot](club-spot.log) · [R17-4][merge] |
| Club merge statement and hold | PASS for HOLD | Step one is DAVID-TEST-READY on the exact checkout fixture route. Step two is OPEN, DAVID, for his own signed-in acceptance and his separate merge word. Both drafts remain open and unmerged. The two steps are reproduced in the closing inventory. [R17-4][merge] · [Inventory][inventory] |
| Provider-backed activation | FAIL | FORM AWAITING · MODE B · zero NMI calls. R17-3 supplied per-case loopback rehearsal, all genuine cases are still PACK-GATED. ENGINEER executes after the applicable authorized DAVID and MERCHANT SIDE inputs land. [Activation][activation] · [Exact per-step states][inventory] |
| Engineer-side activation build-out | PASS within isolated pack scope · FAIL wider release | R17-3 reports zero further isolated one-item case prerequisites beyond authorized inputs and quotes. ENGINEER owns combined Store/activation landing, production buyer caller, durable recovery, authentic reconciliation, fulfillment, Club access and renewal handling, and production secret-route verification. [Activation][activation] · [Engineering gate record][gates] |
| Activation Input Pack presence | PASS | R17-3 pack byte-compares equal to R16-1 carried pack; all 20 entries and full ordered script. [R17-3 pack][pack] |
| Activation Input Pack landing | FAIL | A authorized account, B scenarios and C linked renewal each NOT LANDED. Production merchant/VAR also NOT LANDED. DAVID and MERCHANT SIDE are assigned by field/group in the inventory. [R17-3 activation][activation] · [Named owner actions][inventory] |
| December 3 checkpoint and Book One page count | PASS | STANDING VERIFIED-ARMED at 23:59 CT Thursday, December 3, 2026. Eight intake and four outcome fields are blank, including physical count. Submitted interior 39 pages. Digital reader 40 images including separate cover. [Canonical intake][checkpoint] · [Page count][foundation] |
| Book One physical inventory and Amazon/KDP establishment | FAIL | Q2 awaits DAVID and affects on-hand and fulfillment assertions. No ASIN/Amazon URL was established, public orderability and publication/print acceptance remain unestablished. Await actual physical count supplied by DAVID. [Checkpoint][checkpoint] · [Inventory][inventory] |
| Historic deployed endpoint provenance | FAIL | Round 15 supplied finish scope was “no valid payment endpoint (Stripe 400/404, no PayPal on cart, no Stripe webhook on cart).” The original task's exact path-to-response records are an ENGINEER retrieval gap. The production read reports no Functions. NMI under Eagle Vision Payments is the only chartered activation path. [Foundation][foundation] · [Provider read-back](provider-readback.json) |
| Draft payment presentation and disabled controls | PASS | Store “Live payment step is gated” and Pay disabled. Club “Checkout coming soon” and paid enrollment closed. Synthetic receipt charge=0, fulfillment disabled. [Store spot](store-spot.log) · [Club spot](club-spot.log) |
| Production copy honesty | FAIL | Main retains “Pre-Order Now” in 25 tracked HTML paths. ENGINEER owns a separately authorized marketing release of the corrected update-only copy. [Static output](static-readback.log) · [R17-2][gates] |
| Production marketing and draft hold | PASS | Active deploy `6aa23a457443fc00089deafe` is the marketing main head with zero functions. Both PRs are open drafts, no merge or production deploy occurred in the round. [Provider and PR outputs](provider-readback.json) · [GitHub refs](remote-heads.log) |

## Exact returns placements

The root and legacy draft pages and each Club/Store rendering or persisted order read back the locked text. The Store preview build omits the legacy subtree. The local Store spot served the checked-out legacy file directly for its rendered verification. The Store legacy mirror retains `02c141852c5d71665feffe0e977dd1546efb9b42`. [Source and ancestry](static-readback.log) · [Store runtime](store-spot.log) · [Club runtime](club-spot.log)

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
| Club signup tiers and seller | [Desktop](screenshots/desktop-signup-tiers.jpg) | [Phone](screenshots/phone-390-signup-tiers.jpg) |
| Family Settings tiers and seller | [Desktop](screenshots/desktop-membership-tiers.jpg) | [Phone](screenshots/phone-390-membership-tiers.jpg) |

[Full executed output](club-spot.log) · [Prior per-surface results on the unchanged Club head][r16-3]

## Verification commands and scope

The Club browser recheck used the exact R16-3 fixture harness on detached PR #2 and intercepted the fixture Auth, tenant and catalog responses inside Chromium. The locally appended fixture transcripts and screenshots are from the final PR #2 head. The exact Store proof used the normal gated handler and in-memory records on loopback. The final book verifier diagnosed its first mismatch as a test comparison of CSS-transformed text to mixed-case source wording. It queried the specific title, date and update selectors, then both cards and stories returned PASS at both widths. The actual Store priority, homepage and standalone label failures remained reproducible. [Store command and results](store-spot.log) · [Store verifier](store-books-spot.mjs) · [28/28 exact Store unit output](store-unit.log) · [Club command and results](club-spot.log) · [Static verifier](static-readback.py)

## Final record

[Launch inventory, every unmet gate and owner, and complete David list][inventory]

[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/bebe6bb813fde23782d4a65fdfd5a8c3221a82a0/docs/launch/2026-11-30-round17-foundation.md
[gates]: https://github.com/eaglevisiondigital/dustincourageous/blob/dd7febaac3d5f3e185cc13a98ad42a519a31922e/docs/audits/round17-r17-2/README.md
[activation]: https://github.com/eaglevisiondigital/dustincourageous/blob/0112948b6f390a7e965661c83fb1c3f9a3139e08/docs/launch/2026-11-30-round17-nmi-activation.md
[pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/0112948b6f390a7e965661c83fb1c3f9a3139e08/docs/launch/2026-11-30-round17-activation-input-pack.md
[merge]: https://github.com/eaglevisiondigital/dustincourageous/blob/4d47e126de6df60f2c0a93f63bbaed18cab6dbd3/docs/audits/round17-r17-4/README.md
[r16-3]: https://github.com/eaglevisiondigital/dustincourageous/blob/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/README.md
[r16-5]: https://github.com/eaglevisiondigital/dustincourageous/blob/ad81037f701d3c5c2ba9e2e58591423212f36d88/docs/audits/round16-r16-5/README.md
[checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/41448a4257ec6515f2d4c721b769134fa607720f/docs/launch/2026-11-29-round7-book-one-checkpoint.md#round-16-checkpoint-verification
[production]: https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe
[inventory]: ../../launch/2026-11-30-round17-launch-gate-inventory.md
````

## checkpoint

[docs/launch/2026-11-29-round7-book-one-checkpoint.md](https://github.com/eaglevisiondigital/dustincourageous/blob/41448a4257ec6515f2d4c721b769134fa607720f/docs/launch/2026-11-29-round7-book-one-checkpoint.md) at `41448a4257ec6515f2d4c721b769134fa607720f`.

````text
# Book One inventory checkpoint and Q2 intake

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `r16-4`. Dates and deadlines use Central time.

## Round 16 checkpoint verification

**STANDING VERIFIED-ARMED** for Thursday, December 3, 2026 at 11:59 p.m. Central. The [canonical intake and checkpoint log](#thursday-december-3-checkpoint) below is the record for delivery evidence and the deadline outcome. The Round 16 work refreshed the field-by-field read-back, listing search, Store shipping checks, and mid-round intake instructions.

[Round 15's committed checkpoint][r16-r15] reads “**STANDING VERIFIED-ARMED** for Thursday, December 3, 2026 at 11:59 p.m. Central” and “**Book One items not found. Physical count blank.**” It explicitly says “Round 15 entered zero Q2 records.” Round 15 task `6b0dba57-6624-83ea-8d9e-6b4820143002` is **NOT ESTABLISHED** as a source for original task-final wording. The Round 16 bundle reproduces a finish summary that omits the itemized checkpoint. The [Round 16 foundation][r16-foundation] independently recovered the committed Round 15 results and records “**Q2 · No Round 15 arrival recorded.**” The [Round 13][r16-r13], [Round 14][r16-r14], and [Round 15][r16-r15] versions all use this same file.

The starting heads were read from GitHub with `git ls-remote origin refs/heads/main refs/pull/2/head refs/pull/3/head refs/heads/build/adventure-club-app`:

```text
29301138b40644a9f38973048834c656b497b1a9	refs/heads/build/adventure-club-app
57b37be469569b909095172de0cd5bc392a755b8	refs/heads/main
ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2	refs/pull/2/head
e880e9da5fc385eea378bc6c108d10d1fad89d20	refs/pull/3/head
```

| Canonical field | R13-3 / R14-3 / R15-3 entries | R16-4 entry and trigger |
| --- | --- | --- |
| Confirmation source | Blank | Blank pending David's order and shipment evidence and physical receipt confirmation |
| Confirmation date and time received, Central | Blank | Blank pending receipt of evidence |
| Edition or format | Blank | Blank pending reconciliation with the supplied record |
| Count ordered | Blank | Blank pending the order confirmation |
| Count shipped | Blank | Blank pending the shipment confirmation |
| Expected or actual delivery date | Blank | Blank pending delivery evidence |
| Count physically confirmed | Blank | Blank by design pending David's count in hand |
| Evidence filing location and reference | Blank | Blank pending filing of the supplied record |
| Status or flag | Blank | Blank pending the intake or deadline outcome |
| Date and time checked, Central | Blank | Blank pending the intake or deadline check |
| Missing evidence or confirmed shortfall | Blank | Blank pending the check |
| Follow-up owner | Blank | Blank in the log pending the outcome. DAVID owns supply and physical count confirmation. ENGINEER owns intake and logging. |

The read-back script loaded each historical file with `git show <sha>:docs/launch/2026-11-29-round7-book-one-checkpoint.md` and the edited canonical file. It asserted exact row labels and empty entry cells, one canonical checkpoint and Q2 intake, all three Q2 items awaiting David, both flags, the deadline, fulfillment-only hold, separate Gift Box hold, and merchant/VAR slip rule.

```text
$ python /workspace/work/r16-4-evidence/checkpoint.py worktree
PASS R13-3: 1 canonical checkpoint, 8 blank intake fields, 4 blank log fields, 3 Q2 items awaiting David
PASS R13-3: deadline, unconfirmed and shortfall flags, fulfillment-only hold, separate Gift Box hold, merchant/VAR slip
PASS R14-3: 1 canonical checkpoint, 8 blank intake fields, 4 blank log fields, 3 Q2 items awaiting David
PASS R14-3: deadline, unconfirmed and shortfall flags, fulfillment-only hold, separate Gift Box hold, merchant/VAR slip
PASS R15-3: 1 canonical checkpoint, 8 blank intake fields, 4 blank log fields, 3 Q2 items awaiting David
PASS R15-3: deadline, unconfirmed and shortfall flags, fulfillment-only hold, separate Gift Box hold, merchant/VAR slip
PASS R16-4: 1 canonical checkpoint, 8 blank intake fields, 4 blank log fields, 3 Q2 items awaiting David
PASS R16-4: deadline, unconfirmed and shortfall flags, fulfillment-only hold, separate Gift Box hold, merchant/VAR slip
$ TZ=America/Chicago date --date='2026-12-03 23:59:00' '+%A, %B %d, %Y %I:%M %p %Z'
Thursday, December 03, 2026 11:59 PM CST
```

### Inventory position and Thursday intake

**Book One items not found. Physical count blank.** The Round 16 attachment and intake scan found only the engineer bundle. The 28 inline references are Club design images. The Book One ASIN/Amazon URL, KDP Bookshelf screenshots, and 100-copy order and shipment confirmation all await David. Round 16 has entered zero Q2 records. An order confirmation, dispatch notice, or delivery estimate populates its own stage. The count stays blank until David confirms physical receipt.

```text
$ rg --files --hidden --no-ignore /workspace/attachments /workspace/library-files /workspace/shared/downloads /workspace/scratch
/workspace/attachments/307b23d4-73e9-4ea1-8fa2-92315c3ea3db/engineer-bundle-dustin-round16-20261130.md
```

- **Confirmation arrives.** DAVID supplies the 100-copy order and shipment evidence and confirms the actual physical count. ENGINEER reconciles edition and quantities, files the evidence, and updates confirmation source, date and time received in Central time, edition or format, count ordered, count shipped, expected or actual delivery date, physically confirmed count, and evidence filing location and reference in the canonical intake. ENGINEER records the outcome in its log. A verified physical count of at least 100 opens the on-hand claim and clears the inventory hold on dependent fulfillment promises. Payment activation follows the separate input pack, merchant and VAR setup, test-mode proof, and David's live-switch word.
- **Confirmation is missing at 11:59 p.m. Central on Thursday, December 3.** ENGINEER records **Book One inventory unconfirmed**, the check time, the missing evidence or count, and DAVID as the follow-up owner. DAVID supplies the 100-copy order and shipment confirmation and confirms physical receipt. If the evidence verifies fewer than 100 copies in hand, ENGINEER records **Book One inventory shortfall**, the confirmed count and the shortage. Both flags hold on-hand claims and dependent fulfillment promises. Checkout activation follows its own gates.
- **Q2 evidence arrives during Round 16.** ENGINEER enters it in the canonical intake or Q2 table in this file on `r16-4` and records the intake commit. R16-5 cites that entry from its inventory. The physical count requires David's confirmation in every case.

### Amazon and KDP listing

The committed source record describes the “Official submitted print master.” The Club reader documentation describes the interior as “submitted for final publication.” The prior Q2 record says “**Book One listing verification** — Awaiting Q2” and “The KDP 39-page master print-config flag remains open.” September 30 is the marketing Books page date for Book One. The production homepage also contains the August 31 date. Public orderability and current KDP publication and print acceptance are unestablished. The [R16-3 page-count disposition][r16-page-count] verifies 39 interior print pages and 40 reader images including the separate front cover. [Submitted master][r16-master] · [Reader documentation][r16-reader] · [Prior Q2 record][r15-q2-r3] · [Production Books][r16-main-books] · [Production homepage][r16-main-home]

- **NAMED RECORD GAP — DAVID, listing identity and public URL.** Supply the Book One ASIN and matching Amazon product URL for the intended edition.
- **NAMED RECORD GAP — DAVID, publication and public orderability.** Supply edition-specific KDP Bookshelf screenshots showing publication status and listing identity, with the matching public listing for orderability.
- **NAMED RECORD GAP — DAVID, print-configuration acceptance.** Supply edition-specific KDP Bookshelf screenshots documenting configuration and acceptance of the submitted print master.

The intake and tracked-text scan used Amazon-domain URLs, shortened Amazon URLs, populated ASIN fields and B0-format candidates. It checked the four current GitHub heads and all 17 Round 13–15 branches. Dependency lockfiles and binary PDFs were excluded from the tracked-text scan. No KDP or Amazon request was made. Listing and print evidence remain independently open while other launch work proceeds.

```text
$ python /workspace/work/r16-4-evidence/listing.py
No match refs/heads/build/adventure-club-app 29301138b40644a9f38973048834c656b497b1a9
No match refs/heads/main 57b37be469569b909095172de0cd5bc392a755b8
No match refs/pull/2/head ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2
No match refs/pull/3/head e880e9da5fc385eea378bc6c108d10d1fad89d20
No match refs/heads/r13-1/foundation-activation-pack d73544a09ada2266cdf6fc8f3c16a89e7091b178
No match refs/heads/r13-2/club-store 95a086c61fe0f2b493a08a07eb44c269eca17c89
No match refs/heads/r13-3/book-one-checkpoint 0f4252de1bd44b0fa347da6c6b6028624d1c2731
No match refs/heads/r13-4/launch-gate-inventory 570a49011f71a6625d8c3d4ac364a2c6b44c7706
No match refs/heads/r13-5/activation-rehearsal 312a71609e64fda353f028b0ce48ac570d8a3cbe
No match refs/heads/r13-6/final-verification 0f8636a6cbc53b43e8be18cf4276749e02d17f77
No match refs/heads/r14-1 e534465c15d7e221ae0a143bcee0736eb2689f2b
No match refs/heads/r14-2 80be83846eaf974cae7960f21859523924a42bf0
No match refs/heads/r14-3 75b015e04e3043c81acbf5e473fd52e54ab6b533
No match refs/heads/r14-4 34f65eaa97c3e7f57784ce55fb983d04447175ed
No match refs/heads/r14-5 62691049b33d2f59e316a7129c121e34dac6199a
No match refs/heads/r14-6 9aceddb293eb063c7f739d532a2294f35ac4363c
No match refs/heads/r15-1 cc1c64125e08b711938d12836374d484c32f1eb9
No match refs/heads/r15-2 f330a112c68e38b810b7ae26203acc7a464776ad
No match refs/heads/r15-3 5e5b97b9be7e69abe10f1c9f922bed505a4d9ad0
No match refs/heads/r15-4 bc0ae01bad3f7b59d27bfc4bac7669c1b62b7080
No match refs/heads/r15-5 bff1a5f33dfb67a56f8d81e6b08795e5bab1871a
Intake engineer-bundle-dustin-round16-20261130.md: no listing identifier or URL
$ git grep -n -F "article.dataset.amazonUrl = ''" e880e9d -- scripts/store-preview/store.mjs
e880e9d:scripts/store-preview/store.mjs:51:    if (group === 'Book One') article.dataset.amazonUrl = '';
```

### Gift Box shipping and merchant timing

DAVID owns the rate for the named and unset `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` field. Gift Box checkout holds at the shipping quote. A mixed cart keeps the configured book component and the full shipping total remains pending. The Store source rejects a pending shipping quote before payment. If merchant and VAR setup slips past Wednesday, December 2, gated Store evidence, draft Club testing support, any supplied Q2 intake, and refreshed launch records all proceed this week. Live payment activation carries forward.

Checked the exact [Store head][r16-store] with a focused Node assertion harness using the committed `readShippingConfig` and `quoteShipping` with an empty configuration. `npm test` ran the complete Store suite using local synthetic orders and stub transports. The first install failed with `ENOENT: no such file or directory, mkdir '/home/agent/.npm/_cacache'`. The resulting suite import failed with `ERR_MODULE_NOT_FOUND` for `@netlify/blobs`. **DIAGNOSED-AND-FIXED** by setting the package cache under the writable work directory, then reinstalling from the same committed lockfile and running the suite.

```text
$ git grep -n -F 'Shipping and handling must be configured before payment.' e880e9d -- scripts/store-functions/store-preview/nmi.mjs
e880e9d:scripts/store-functions/store-preview/nmi.mjs:122:        throw new Error('Shipping and handling must be configured before payment.');
$ node /workspace/work/r16-4-evidence/shipping.mjs
PASS STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS unset -> giftBoxPerBoxCents=null
PASS gift box only: [[null],null,"pending_approval"]
PASS standard mixed: [[799,null],null,"pending_approval"]
PASS priority mixed: [[1499,null],null,"pending_approval"]
PASS standard one book: [[799],799,"configured"]
PASS standard two books: [[1598],1598,"configured"]
PASS priority one book: [[1499],1499,"configured"]
$ npm ci --cache /workspace/work/r16-4-evidence/npm-cache --ignore-scripts --no-audit --no-fund
added 48 packages in 1s
$ npm --cache /workspace/work/r16-4-evidence/npm-cache test
> node --test scripts/store-functions/store-preview/*.test.mjs
✔ shipping fields follow the book ruling and leave the gift box rate unset (0.208553ms)
✔ shipping quotes distinguish book rates from pending box shipping (1.263549ms)
ℹ tests 28
ℹ pass 28
ℹ fail 0
```

[r16-r13]: https://github.com/eaglevisiondigital/dustincourageous/blob/0f4252de1bd44b0fa347da6c6b6028624d1c2731/docs/launch/2026-11-29-round7-book-one-checkpoint.md
[r16-r14]: https://github.com/eaglevisiondigital/dustincourageous/blob/75b015e04e3043c81acbf5e473fd52e54ab6b533/docs/launch/2026-11-29-round7-book-one-checkpoint.md
[r16-r15]: https://github.com/eaglevisiondigital/dustincourageous/blob/5e5b97b9be7e69abe10f1c9f922bed505a4d9ad0/docs/launch/2026-11-29-round7-book-one-checkpoint.md
[r16-foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/e590e46cc3fc53014aa67d61d3f713db237a3a97/docs/launch/2026-11-30-round16-foundation.md
[r16-page-count]: https://github.com/eaglevisiondigital/dustincourageous/blob/c173cde6e382ff7629c90d8f401264c82b672dbd/docs/audits/round16-r16-3/book-one-page-count.md
[r16-master]: https://github.com/eaglevisiondigital/dustincourageous/blob/2840e83ab26a2fc80cf62675dc9af32c7cc2f838/docs/book1/DIGITAL_EDITION_V04_SOURCE_PREPARATION.md#L5-L11
[r16-reader]: https://github.com/eaglevisiondigital/dustincourageous/blob/ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2/club-app/DIGITAL_BOOK_READER.md#L138-L145
[r16-main-books]: https://github.com/eaglevisiondigital/dustincourageous/blob/57b37be469569b909095172de0cd5bc392a755b8/books.html#L7
[r16-main-home]: https://github.com/eaglevisiondigital/dustincourageous/blob/57b37be469569b909095172de0cd5bc392a755b8/index.html#L46
[r16-store]: https://github.com/eaglevisiondigital/dustincourageous/commit/e880e9da5fc385eea378bc6c108d10d1fad89d20
````

## R17-3 duplicate and replay

[docs/audits/round17-r17-3/loopback-rehearsal.log](https://github.com/eaglevisiondigital/dustincourageous/blob/0112948b6f390a7e965661c83fb1c3f9a3139e08/docs/audits/round17-r17-3/loopback-rehearsal.log) at `0112948b6f390a7e965661c83fb1c3f9a3139e08`.

````text
$ node scripts/build-store-preview.cjs
Store build exit=0
$ STORE_REHEARSAL_PLAYWRIGHT=<installed playwright> STORE_REHEARSAL_CHROMIUM=/usr/bin/chromium STORE_REHEARSAL_EVIDENCE_DIR=<scratch evidence> node docs/audits/round15-r15-1/rehearsal.mjs
LOOPBACK REHEARSAL commit=88792404e4b3b5ccd74430bd374d2e2915993d2c
Default caller boundary with local development flag present: production=404; branch-deploy=404
Default caller without deploy metadata, no account inputs: catalog=200 sandbox_unavailable; checkout=503 sandbox_configuration_missing; adapter=0; records=0
Default merchandise quotes: GIFT-BOX, SHIRT-KIDS, SHIRT-ADULT each 422 sandbox_shipping_unset; adapter=0; records=0
Configured fixture gate: catalog=200 sandbox; live=false; only public component marker returned
Account fixtures configured: deploy-preview=synthetic; non-loopback dev=synthetic; no public component key in either
GIFT-BOX: cart=1; review=visible; sandbox quote hold; default caller POST=422 sandbox_shipping_unset; token widget=absent; adapter=0; records=0; receipt=absent
SHIRT-KIDS: cart=1; review=visible; sandbox quote hold; default caller POST=422 sandbox_shipping_unset; token widget=absent; adapter=0; records=0; receipt=absent
SHIRT-ADULT: cart=1; review=visible; sandbox quote hold; default caller POST=422 sandbox_shipping_unset; token widget=absent; adapter=0; records=0; receipt=absent
BOOK1-PB: cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/payments/sale auth+token only; server cents=2298; shipping cents=799; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch
BOOK1-HC: cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/payments/sale auth+token only; server cents=3498; shipping cents=1499; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch
CLUB-CHILD: cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/subscriptions auth+token only; server cents=999; shipping cents=n/a; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch
CLUB-CHILD recurring: first charge + subscription references recorded; monthly cents=999; due 2026-12-30; loopback HTTP renewal pre-due=none, due=approved; linked order/subscription/first transaction; distinct renewal transaction; replay same renewal; Club access disabled
CLUB-FAMILY: cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/subscriptions auth+token only; server cents=1999; shipping cents=n/a; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch
CLUB-FAMILY recurring: first charge + subscription references recorded; monthly cents=1999; due 2026-12-30; loopback HTTP renewal pre-due=none, due=approved; linked order/subscription/first transaction; distinct renewal transaction; replay same renewal; Club access disabled
CLUB-MINISTRY: cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/subscriptions auth+token only; server cents=4900; shipping cents=n/a; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch
CLUB-MINISTRY recurring: first charge + subscription references recorded; monthly cents=4900; due 2026-12-30; loopback HTTP renewal pre-due=none, due=approved; linked order/subscription/first transaction; distinct renewal transaction; replay same renewal; Club access disabled
All three Club tiers: persisted order, first transaction, subscription and renewal references matched; first transaction, subscription and renewal references are distinct
Client-price validation: total=400 "Send a preview request ID and a nonempty cart."; line=400 "Choose a valid item and quantity for each cart line."; adapter added=0; records added=0
Both pricing validation requests used separate checkout IDs and omitted card and token data
Club declined: 402 test_payment_declined; buyer="The test payment was declined. No test order was confirmed."; no paid order, subscription, Club access or receipt; same submission one adapter dispatch
Club failed: 409 test_payment_unknown; buyer="The test result needs review. Keep this checkout ID and check again."; no paid order, subscription, Club access or receipt; same submission one adapter dispatch
Ambiguous mixed book/Club checkout after reload: same review reference visible; shipping selection locked; token widget absent; no redispatch
Concurrent Club duplicate: 8 identical submissions -> 1 HTTP 201 and 7 HTTP 409 test_payment_pending; replay HTTP 200 same order/subscription; one adapter dispatch, one durable order, one subscription
Overlapping first-charge and subscription references: HTTP 409 test_payment_unknown; no confirmation or access; same ID replay one dispatch
Reload while provider result was pending: held original checkout ID and cart; edit, add, shipping and token controls unavailable; same-ID replay HTTP 200; one dispatch
Browser storage unavailable: buyer sees hold message; checkout POST=0; adapter calls=0
GIFT-BOX separate synthetic mode: cart+review=visible; default caller POST=201; adapter=synthetic sale token; record=synthetic_confirmed; merchandise cents=6999; shipping=unset; quote incomplete; synthetic receipt=visible; charge=0; fulfillment=disabled; account adapter=0
SHIRT-KIDS separate synthetic mode: cart+review=visible; default caller POST=201; adapter=synthetic sale token; record=synthetic_confirmed; merchandise cents=1999; shipping=unset; quote incomplete; synthetic receipt=visible; charge=0; fulfillment=disabled; account adapter=0
SHIRT-ADULT separate synthetic mode: cart+review=visible; default caller POST=201; adapter=synthetic sale token; record=synthetic_confirmed; merchandise cents=2500; shipping=unset; quote incomplete; synthetic receipt=visible; charge=0; fulfillment=disabled; account adapter=0
Browser external asset requests aborted (fonts.googleapis.com); browser provider requests=0; external server requests=0
LOOPBACK REHEARSAL PASS: 5 account-path variants; 3 sandbox shipping holds with separate synthetic receipts; 3 linked fixture renewals; decline/failure/duplicate covered; actual NMI calls=0
````

## R17-2 duplicate and replay

[docs/audits/round17-r17-2/rehearsal.log](https://github.com/eaglevisiondigital/dustincourageous/blob/dd7febaac3d5f3e185cc13a98ad42a519a31922e/docs/audits/round17-r17-2/rehearsal.log) at `dd7febaac3d5f3e185cc13a98ad42a519a31922e`.

````text
$ STORE_REHEARSAL_CHROMIUM=/usr/bin/chromium STORE_REHEARSAL_PLAYWRIGHT=/workspace/work/r17-2-browser/node_modules/playwright/index.mjs STORE_REHEARSAL_EVIDENCE_DIR=/workspace/work/r17-2-evidence node docs/audits/round16-r16-2/rehearsal.mjs
LOOPBACK REHEARSAL commit=0843ea4e5c0915d8c6c849d4d1df38d4d7f33f04
Default caller boundary with local development flag present: production=404; branch-deploy=404
Default caller without deploy metadata, no account inputs: catalog=200 sandbox_unavailable; checkout=503 sandbox_configuration_missing; adapter=0; records=0
Default merchandise quotes: GIFT-BOX, SHIRT-KIDS, SHIRT-ADULT each 422 sandbox_shipping_unset; adapter=0; records=0
Configured fixture gate: catalog=200 sandbox; live=false; only public component marker returned
Account fixtures configured: deploy-preview=synthetic; non-loopback dev=synthetic; no public component key in either
GIFT-BOX: cart=1; review=visible; sandbox quote hold; default caller POST=422 sandbox_shipping_unset; token widget=absent; adapter=0; records=0; receipt=absent
SHIRT-KIDS: cart=1; review=visible; sandbox quote hold; default caller POST=422 sandbox_shipping_unset; token widget=absent; adapter=0; records=0; receipt=absent
SHIRT-ADULT: cart=1; review=visible; sandbox quote hold; default caller POST=422 sandbox_shipping_unset; token widget=absent; adapter=0; records=0; receipt=absent
BOOK1-PB: cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/payments/sale auth+token only; server cents=2298; shipping cents=799; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch
BOOK1-HC: cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/payments/sale auth+token only; server cents=3498; shipping cents=1499; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch
CLUB-CHILD: cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/subscriptions auth+token only; server cents=999; shipping cents=n/a; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch
CLUB-CHILD recurring: first charge + subscription references recorded; monthly cents=999; due 2026-12-30; loopback HTTP renewal pre-due=none, due=approved; linked order/subscription/first transaction; distinct renewal transaction; replay same renewal; Club access disabled
CLUB-FAMILY: cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/subscriptions auth+token only; server cents=1999; shipping cents=n/a; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch
CLUB-FAMILY recurring: first charge + subscription references recorded; monthly cents=1999; due 2026-12-30; loopback HTTP renewal pre-due=none, due=approved; linked order/subscription/first transaction; distinct renewal transaction; replay same renewal; Club access disabled
CLUB-MINISTRY: cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/subscriptions auth+token only; server cents=4900; shipping cents=n/a; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch
CLUB-MINISTRY recurring: first charge + subscription references recorded; monthly cents=4900; due 2026-12-30; loopback HTTP renewal pre-due=none, due=approved; linked order/subscription/first transaction; distinct renewal transaction; replay same renewal; Club access disabled
All three Club tiers: persisted order, first transaction, subscription and renewal references matched; first transaction, subscription and renewal references are distinct
Client-price validation: total=400 "Send a preview request ID and a nonempty cart."; line=400 "Choose a valid item and quantity for each cart line."; adapter added=0; records added=0
Both pricing validation requests used separate checkout IDs and omitted card and token data
Club declined: 402 test_payment_declined; buyer="The test payment was declined. No test order was confirmed."; no paid order, subscription, Club access or receipt; same submission one adapter dispatch
Club failed: 409 test_payment_unknown; buyer="The test result needs review. Keep this checkout ID and check again."; no paid order, subscription, Club access or receipt; same submission one adapter dispatch
Ambiguous mixed book/Club checkout after reload: same review reference visible; shipping selection locked; token widget absent; no redispatch
Concurrent Club duplicate: eight identical submissions; winner HTTP 201 order=SANDBOX-669dd1ea-1bf9-4ec9-9c41-1e40249f9d76 subscription=fixture-sub-SANDBOX-669dd1ea-1bf9-4ec9-9c41-1e40249f9d76; losing responses=[{"status":409,"body":{"code":"test_payment_pending","error":"This test checkout is still processing. Retry with the same checkout."}},{"status":409,"body":{"code":"test_payment_pending","error":"This test checkout is still processing. Retry with the same checkout."}},{"status":409,"body":{"code":"test_payment_pending","error":"This test checkout is still processing. Retry with the same checkout."}},{"status":409,"body":{"code":"test_payment_pending","error":"This test checkout is still processing. Retry with the same checkout."}},{"status":409,"body":{"code":"test_payment_pending","error":"This test checkout is still processing. Retry with the same checkout."}},{"status":409,"body":{"code":"test_payment_pending","error":"This test checkout is still processing. Retry with the same checkout."}},{"status":409,"body":{"code":"test_payment_pending","error":"This test checkout is still processing. Retry with the same checkout."}}]; ledger and fixture read-back={"claims":1,"orders":1,"subscriptions":1,"fixtureSubscriptions":1,"dispatches":1}
Completed replay: HTTP 200 order=SANDBOX-669dd1ea-1bf9-4ec9-9c41-1e40249f9d76 subscription=fixture-sub-SANDBOX-669dd1ea-1bf9-4ec9-9c41-1e40249f9d76; response order equals original; ledger and fixture read-back={"claims":1,"orders":1,"subscriptions":1,"fixtureSubscriptions":1,"dispatches":1}
Overlapping first-charge and subscription references: HTTP 409 test_payment_unknown; no confirmation or access; same ID replay one dispatch
Reload while provider fixture was pending: held original checkout ID and cart; edit, add, shipping and token controls unavailable; same-ID replay HTTP 200 order=SANDBOX-1a260167-9b78-4405-95d0-a272c22f0b5d subscription=fixture-sub-SANDBOX-1a260167-9b78-4405-95d0-a272c22f0b5d; ledger and fixture read-back={"claims":1,"orders":1,"subscriptions":1,"fixtureSubscriptions":1,"dispatches":1}
Browser storage unavailable: buyer sees hold message; checkout POST=0; adapter calls=0
GIFT-BOX separate synthetic mode: cart+review=visible; default caller POST=201; adapter=synthetic sale token; record=synthetic_confirmed; merchandise cents=6999; shipping=unset; quote incomplete; synthetic receipt=visible; charge=0; fulfillment=disabled; account adapter=0
SHIRT-KIDS separate synthetic mode: cart+review=visible; default caller POST=201; adapter=synthetic sale token; record=synthetic_confirmed; merchandise cents=1999; shipping=unset; quote incomplete; synthetic receipt=visible; charge=0; fulfillment=disabled; account adapter=0
SHIRT-ADULT separate synthetic mode: cart+review=visible; default caller POST=201; adapter=synthetic sale token; record=synthetic_confirmed; merchandise cents=2500; shipping=unset; quote incomplete; synthetic receipt=visible; charge=0; fulfillment=disabled; account adapter=0
Distinct cart BOOK1-PB: HTTP 201 order=SANDBOX-4ada1923-2359-4967-8bc7-e7c7256deeb4; ledger and fixture read-back={"claims":1,"orders":1,"subscriptions":0,"fixtureSubscriptions":0,"dispatches":1}
Distinct cart CLUB-CHILD: HTTP 201 order=SANDBOX-9bfc3821-3c37-41e1-8eea-2e7dddfafbc8; ledger and fixture read-back={"claims":1,"orders":1,"subscriptions":1,"fixtureSubscriptions":1,"dispatches":1}
Combined sandbox shipping: priority HTTP 400 "Priority shipping is available only when the cart contains one book."; standard quote HTTP 200, 1598 cents; checkout records added=0; fixture dispatches added=0; charge=0
Combined browser shipping: two distinct books show $15.98 standard shipping and an unavailable priority option
Historic sandbox test cart: matched original SANDBOX reference; read-only HTTP 200 processing; original ID/priority preserved and checkout locked; zero token submission
Historic synthetic test cart: matched original TEST reference; read-only HTTP 200 payment_gated; standard cart available after explicit restart; zero token submission
Historic checkout read-back: two seeded fixture records; checkout writes by lookup=0; fixture dispatches by lookup=0
Store build homepage: viewport/document 320/320; Club email form contained
Store build homepage: viewport/document 390/390; Club email form contained
Store build homepage: viewport/document 430/430; Club email form contained
Store build homepage: viewport/document 1440/1440; Club email form contained
Store build labels: "$69.99 plus shipping and handling. The shipping rate is pending approval. Website ordering is not open yet." and "Kids’ sizes are $19.99. Adult sizes are $25.00. Website ordering is not open yet."; Get Pre-Order Updates present; Pre-Order Now absent
Legacy mirror homepage: viewport/document 320/320; Club email form contained
Legacy mirror homepage: viewport/document 390/390; Club email form contained
Legacy mirror homepage: viewport/document 430/430; Club email form contained
Legacy mirror homepage: viewport/document 1440/1440; Club email form contained
Legacy mirror labels: "$69.99 plus shipping and handling. The shipping rate is pending approval. Website ordering is not open yet." and "Kids’ sizes are $19.99. Adult sizes are $25.00. Website ordering is not open yet."; Get Pre-Order Updates present; Pre-Order Now absent
Browser external asset requests aborted (fonts.googleapis.com); browser provider requests=0; external server requests=0
LOOPBACK REHEARSAL PASS: 5 account-path variants; 3 sandbox shipping holds with separate synthetic receipts; 3 linked fixture renewals; decline/failure/duplicate covered; actual NMI calls=0
````
