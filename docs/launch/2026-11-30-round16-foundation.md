# Round 16 foundation

**NOT READY FOR PRODUCTION. The site cannot take a payment.** Production metadata reports the marketing site at `main` revision `57b37be469569b909095172de0cd5bc392a755b8` with no available functions. Both PRs are open drafts and unmerged. [Netlify production deploy](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe)

## 1. Opening read-back and supply

`git ls-remote origin refs/heads/main refs/heads/build/adventure-club-app 'refs/heads/r15-*' refs/pull/2/head refs/pull/3/head` printed:

```text
29301138b40644a9f38973048834c656b497b1a9  refs/heads/build/adventure-club-app
57b37be469569b909095172de0cd5bc392a755b8  refs/heads/main
cc1c64125e08b711938d12836374d484c32f1eb9  refs/heads/r15-1
f330a112c68e38b810b7ae26203acc7a464776ad  refs/heads/r15-2
5e5b97b9be7e69abe10f1c9f922bed505a4d9ad0  refs/heads/r15-3
bc0ae01bad3f7b59d27bfc4bac7669c1b62b7080  refs/heads/r15-4
bff1a5f33dfb67a56f8d81e6b08795e5bab1871a  refs/heads/r15-5
ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2  refs/pull/2/head
e880e9da5fc385eea378bc6c108d10d1fad89d20  refs/pull/3/head
```

All nine expected refs matched. No additional Round 15 head was listed. GitHub `get_pr_info` results and Netlify `deploy_get_deploy_for_site` selected fields read:

```json
{"number":2,"state":"open","draft":true,"merged":false,"base":"build/adventure-club-app","head":"handoff/02-club-merge-readiness","head_sha":"ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2"}
{"number":3,"state":"open","draft":true,"merged":false,"base":"main","head":"work/dustin-store-preview","head_sha":"e880e9da5fc385eea378bc6c108d10d1fad89d20"}
{"id":"6aa23a457443fc00089deafe","state":"ready","context":"production","branch":"main","commit_ref":"57b37be469569b909095172de0cd5bc392a755b8","available_functions":[]}
```

`sha256sum` reports `cc7b6036b431f7c516a9bd793a02fb9af705a01befd2e1b58b1211119a6f1d70` for the Round 16 engineer bundle. The current user turn shows 28 inline images. The document manifest lists 28 unique filenames, one approved standard and 27 references. Individual inline filenames are unavailable for direct receipt matching. No image hashes were requested or used. The workspace intake scan found only the bundle. [Executed opening commands](../audits/round16-r16-1/opening.log)

## 2. Prior task and all five closing records

The supplied Round 15 finish excerpt says the task was submitted at 12:03 p.m. Central and finished at 12:29 p.m. Central, working 26m 31s. It states `NOT READY FOR PRODUCTION` and `the site cannot take a payment`. Direct read-back of historical task `6b0dba57-6624-83ea-8d9e-6b4820143002` returned `HTTP 403`. **NAMED RECORD GAP — exact Round 15 task-final text and any task-final-only remainder.** Each exact task-final close remains **NOT ESTABLISHED**. The corresponding committed records are recovered and quoted with their original files, full SHAs, verdicts and owners in the annex. [Committed quotations](../audits/round16-r16-1/round15-committed-excerpts.md)

| Handoff | Committed closing words and disposition |
| --- | --- |
| R15-1 | “The site cannot take a payment.” “The three payment inputs are NOT LANDED.” “Zero calls reached NMI, zero funds were charged, and the rehearsal produced no fulfillment or Club access.” MODE B at `64b8469`. MERCHANT SIDE supplies authorized capabilities, lookup and renewal method, DAVID owns secure entry, approvals and separate shipping quotes, and ENGINEER owns authorized executions and live-only implementation. |
| R15-2 | “PR #2 stands DAVID-TEST-READY at `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2` on the documented exact-checkout route.” DAVID owns the signed-in desktop and phone test and separate merge word. Store check closed at `e880e9d`, payment separately gated, with Gift Box quote DAVID-owned. |
| R15-3 | “STANDING VERIFIED-ARMED for Thursday, December 3, 2026 at 11:59 p.m. Central.” “Book One items not found. Physical count blank.” DAVID owns all Q2 supply and receipt count. ENGINEER owns logging and deadline action. |
| R15-4 | “The site cannot take a payment.” Its per-surface verdicts and dispositions are quoted in the annex. ENGINEER owns checkout quote/single-book priority, standalone copy and pricing parity, 390px static homepage containment, and later authorized release of corrected marketing copy. DAVID owns the independent Gift Box quote and optional multi-book priority ruling. |
| R15-5 | “NOT READY FOR PRODUCTION because the site cannot take a payment.” Its 66 gates with one owner per gate and the complete David list are recovered in the annex, with 24 READY and 42 NOT READY. The original A/B/C and merchandise dependencies carried across. |

## 3. Activation pack recovery and landing

R15-1's original foundation was last written at `2c768c976fad0f719779d1be856ed2fc7a836ec0`. Its final 20-entry David package and execution script are present at `cc1c64125e08b711938d12836374d484c32f1eb9`. R15-5 repeats the pack with no supplemental field. The annex quotes every entry and the original ordered execution. [Committed quotations](../audits/round16-r16-1/round15-committed-excerpts.md)

- **A · Authorized sandbox account — NOT LANDED.** Presence-only check prints ABSENT for `DC_NMI_SANDBOX_MERCHANT_ID`, `DC_NMI_SANDBOX_PRIVATE_API_KEY` and `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY`. There is no merchant authority or hosted namespace compatibility confirmation in the delivered records. The expected destination is David's approved isolated Netlify Dev Functions process.
- **B · Approved payment scenarios — NOT LANDED.** No approved case matrix, merchant-approved outcome methods or permitted lookup/actor/mapping evidence was delivered. The destination is the internal QA plan and authorized sandbox evidence route. B has no environment field.
- **C · Linked-renewal test method — NOT LANDED.** No authorized first-Sale contract, independent linked-renewal method, provider mapping, or authorized operator access was delivered. First-charge linkage is pending genuine execution. C has no environment field.
- **Production merchant account and VAR — NOT LANDED in the available record.** Standing setup remains MERCHANT SIDE under Eagle Vision Payments. Production keys are live-only. The local presence check covers this runner, with no production secret values or administration read.
- **Q2 · No Round 15 arrival recorded.** R15-3 states “Round 15 entered zero Q2 records.” The current attachment scan found only the Round 16 bundle. The three pending Q2 items are Book One ASIN/Amazon URL, KDP Bookshelf screenshots, and 100-copy order/shipment and physical receipt confirmation.

Configuration reconciliation on the exact lines follows. R15-1 and its R16-1 successor read three account names and local-only `DC_NMI_SANDBOX_ENABLED` at `scripts/store-functions/store-preview/nmi.mjs`. `NETLIFY_DEV` is an engineer-side runtime marker. The production helper reads `DC_NMI_LIVE`, `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY`, and `DC_NMI_PUBLIC_TOKENIZATION_KEY`. `scripts/store-functions/store-preview/shipping.mjs` reads the separate `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`, `STORE_SHIPPING_METHOD`, and `STORE_SHIPPING_HANDLING_CENTS` fields. The Gift Box rate is unset. PR #3 `e880e9d` retains the dormant production helper, but its default checkout runtime is synthetic-only. PR #2's app tree has no NMI account-field matches. The R16-1 candidate carries the isolated scaffold from R15-1 onto the established Store successor. The public Store and Club require separate production integration. [Quoted checks](../audits/round16-r16-1/runtime-source.log)

## 4. Duplicate-submission establishment and deployed endpoint finding

One independent review risk is recovered verbatim from the committed stock CLI audit. Exact independent-review wording for the browser interruption is **NOT ESTABLISHED**. Searching for the bundle's summary phrases in the five Round 15 audit and launch trees returned `search exit=1`; the historical task read was HTTP 403. The committed activation record provides the corresponding engineer diagnosis and the shared executed baseline:

> “201 confirmed + 409 processing; replay 200 same order/subscription; one adapter dispatch, one order, one subscription”.

1. **Interrupted browser submission — established from code and R15-1 committed diagnosis.** “The former code saved the request ID before dispatch and saved the review hold only after an uncertain network result.” PR #3 lacks the browser hold in `scripts/store-preview/store.mjs`. Its former lifecycle does not guarantee that the overlap/replay correlation survives a reload during a pending outcome. This concerns interruption before confirmation, outside an identical uninterrupted POST baseline. R15-1 fixed the same-session boundary at `64b8469`. A fresh or closed browser session after uncertainty still requires approved provider reconciliation before attempting a new checkout.
2. **Stock Netlify Dev Blob conditional claim — independently reviewed.** The record headed “Independent R15-1 payment review · loopback and in-memory fixtures · zero NMI calls” says “two concurrent claims both HTTP 200 with ETag; sequential replay HTTP 412” and “The stock implementation checked record absence and later renamed a new file.” Earlier rehearsals supplied an atomic in-memory gate and did not expose this CLI behavior. PR #3 has no dedicated sandbox filesystem ledger in `scripts/store-functions/store-preview/index.mjs`. This puts exactly-one dispatch under overlap in doubt when a sandbox runtime is wired through legacy local Blob storage. The local atomic filesystem claim was fixed on `r15-1` at `83cefe7`; the fix and proof are R16-2's seam. The established PR #3 head is still synthetic only. [Independent risk evidence](https://github.com/eaglevisiondigital/dustincourageous/blob/cc1c64125e08b711938d12836374d484c32f1eb9/docs/audits/round15-r15-1/stock-cli-concurrency.txt) · [Committed R15-1 diagnosis and output](https://github.com/eaglevisiondigital/dustincourageous/blob/cc1c64125e08b711938d12836374d484c32f1eb9/docs/launch/2026-11-30-round15-nmi-activation.md#L44-L50)

The supplied DT finish summary says **“no valid payment endpoint (Stripe 400/404, no PayPal on cart, no Stripe webhook on cart)”**. Exact Stripe paths, which status applies to each, the endpoint-specific handoff attribution and any named remainder are **NOT ESTABLISHED**. The same source search returned no exact endpoint statement on the accessible Round 15 branches. Netlify's production read independently returned `available_functions: []`. The chartered payment path is NMI under Eagle Vision Payments.

## 5. Club, Store, returns and TLC carries

- **PR #2 at `ade4bb8`**. R15-2 exact fallback reached HTTP 200 after hosted proxy HTTP 403. The committed record quotes the actual per-step synthetic walkthrough, including adult sign-in, Sally, lock/unlock, home, Bible, books, activities, game interactions, trophies, family tabs, Settings and all three authenticated returns placements. The package `docs/audits/round6-r6-2/DAVID_TEST.md` last changed at `0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3` and read back SHA-256 `ca45430595337d301280be0d871410b6fe1eb5a52cdbf14d18d3a6160fb44e7b`. Family Settings displayed the three published monthly tiers and zero purchase buttons. Full app tests “348” passed, syntax exit 0, restore “14 SQL suites” and “94 Auth/PostgREST checks” passed. Netlify preserve-production guards returned `guardExits: [0,1]` for all three candidate resolution paths. DAVID-TEST-READY applies to the documented exact fallback and completed engineering evidence. DAVID's account-specific walkthrough and merge word are held.
- **PR #3 at `e880e9d`**. Store tests “28” passed with zero failures. Eight initial gated synthetic saves returned 201, eight replays returned 200 against the original orders, with zero charge, payment gated and fulfillment disabled. The R15-2 exact closing record and all policy point quotes are copied to the annex. The legacy mirror `dustin-courageous-netlify/shipping-returns.html#direct-order-returns-policy` carries the verbatim locked wording from `02c141852c5d71665feffe0e977dd1546efb9b42`. No Round 15 policy remainder on either draft line was recorded.
- **TLC 3**. R15-2 wrote “TLC 3 CLOSED, re-verified.” The correcting shared-template revision was `c06b8f68c7f23d030444ff4aa373dc83b08f8aef`. The seven story hero surfaces showed “NO FEAR HERE!” on desktop and phone and Activities Center used the complete approved “ADVENTURE AWAITS!” artwork. The committed screenshot index and all named surfaces are copied in the annex. [Round 15 screenshots](https://github.com/eaglevisiondigital/dustincourageous/tree/f330a112c68e38b810b7ae26203acc7a464776ad/docs/audits/round15-r15-2/screenshots)
- **TLC 4**. R15-2 wrote “TLC 4 CLOSED for the exercised Kid View and Family Hub surfaces.” Its `docs/audits/round15-r15-2/scroll-results.md` at `f330a112c68e38b810b7ae26203acc7a464776ad` records 42 measured at each of 1440, 320, 390 and 430px, with “zero document overflow, uncaught browser errors or console errors at each width.” The protected digital reader was outside the entitled-content fixture and remains David's account-specific walkthrough. The annex quotes the full measured route list and outcomes.

## 6. December 3 checkpoint and page-count closure

R15-3 at `5e5b97b9be7e69abe10f1c9f922bed505a4d9ad0:docs/launch/2026-11-29-round7-book-one-checkpoint.md` is the canonical source for the current verified-armed deadline and inventory position. Its prior command output is “PASS R15-3: one canonical intake and log; 8 intake fields and 4 log fields blank; 3 Q2 slots awaiting David.” The annex quotes the checklist, Q2 outcome and related owners.

| Exact field | Round 15 state |
| --- | --- |
| Confirmation source | Blank pending David's evidence |
| Confirmation date and time received, Central | Blank |
| Edition or format | Blank |
| Count ordered | Blank |
| Count shipped | Blank |
| Expected or actual delivery date | Blank |
| Count physically confirmed | Blank by design, awaiting David's confirmed receipt count |
| Evidence filing location and reference | Blank |
| Status or flag | Blank pending confirmation or deadline |
| Date and time checked, Central | Blank |
| Missing evidence or confirmed shortfall | Blank |
| Follow-up owner | Blank in the outcome record; DAVID supplies and ENGINEER logs |

R15-3 wrote “**CLOSED — the submitted print interior is 39 pages.**” Its authoritative committed source at `2840e83ab26a2fc80cf62675dc9af32c7cc2f838` says “Source PDF: 39 pages” and “Final reader order has 40 pages: cover plus source PDF pages 1 through 39, unchanged.” This resolves the quoted claim from the unavailable master go-live list. The old 37-page production proof was superseded. R16-3 owns current re-verification. The separate KDP acceptance and Amazon listing identity gaps remain DAVID supply.

## 7. R15-4 completeness and R15-5 gate owners

R15-4's complete per-surface record is recovered from `bc0ae01bad3f7b59d27bfc4bac7669c1b62b7080:docs/audits/round15-r15-4/README.md`. Its quoted verdicts cover price and policy, design and TLC, content, functional Club and checkout honesty. R16-3 owns the named draft-line remediation and re-verification.

R15-5's full launch inventory and David list are recovered from `bff1a5f33dfb67a56f8d81e6b08795e5bab1871a` at `docs/launch/2026-11-30-round15-launch-gate-inventory.md` and `docs/audits/round15-r15-5/README.md`. Each of the 66 rows (24 READY / 42 NOT READY) and each David action appears in the annex. The activation holds map to A for authorized account and hosted issuance, B for approved scenarios and lookup, C for first-Sale and independent renewal, and A/B/C together for evidence reconciliation. Separate quotes and live-only configuration remain separate from the sandbox pack. R16-5 owns final gate verification. [Committed quotations](../audits/round16-r16-1/round15-committed-excerpts.md)
