Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `r15-1`.

# Round 15 foundation

**NOT READY FOR PRODUCTION. The site cannot take a payment.** Production serves the marketing site at main `57b37be469569b909095172de0cd5bc392a755b8`. Both PRs are open drafts and unmerged. The establishment below uses GitHub read-back, the Round 14 finish excerpt supplied with this task, and immutable Round 14 branch records transcribed in the [committed source excerpts](../audits/round15-r15-1/round14-committed-excerpts.md).

## Source and receipt

`sha256sum` returned `f7fe30396dd3a961c6bbe39fae6b4b74fbf12270dd6d6051abe438818b7b42c0` for `engineer-bundle-dustin-round15-20261130.md`. The bundle enumerates one approved illustration and 27 screenshot filenames. Inline preview filenames are unavailable in the workspace attachment metadata. Filename-by-filename receipt is **NOT ESTABLISHED** and did not block any work.

The supplied finish excerpt reports that Round 14 task `6b0d6fd7-d4f4-83ea-b8ce-467f9f7be020` was “submitted 06:45:26 CST and FINISHED at 07:07 CST (worked 22m 8s).” It states “NOT READY FOR PRODUCTION”, the site cannot take a payment, and the Club candidate stands “DAVID-TEST-READY”. A direct historical task retrieval using `curl -sS --max-time 12 -o <scratch-file> -w 'HTTP %{http_code}\\n' https://chatgpt.com/codex/tasks/6b0d6fd7-d4f4-83ea-b8ce-467f9f7be020` returned `HTTP 403`; the response contained `Domain forbidden`. The same result came from the Codex landing route. **NAMED RECORD GAP — R14-1 through R14-6 exact task-final text.** Each exact task-final closing verdict and any task-final-only condition remains **NOT ESTABLISHED**. The corresponding committed records establish the quoted closes below.

## 1. GitHub opening heads

`git ls-remote origin refs/heads/main refs/heads/build/adventure-club-app 'refs/heads/r14-*' refs/pull/2/head refs/pull/3/head` returned the complete [opening ref read-back](../audits/round15-r15-1/opening-heads.txt). The nine expected heads match the sweep and the additional requested Club branch resolves to `29301138b40644a9f38973048834c656b497b1a9`. There are no extra `r14-*` refs or post-finish head movements in this read-back.

GitHub PR metadata returned the following selected fields.

```json
{"number":2,"state":"open","draft":true,"merged":false,"head":"handoff/02-club-merge-readiness","head_sha":"c06b8f68c7f23d030444ff4aa373dc83b08f8aef","base":"build/adventure-club-app"}
{"number":3,"state":"open","draft":true,"merged":false,"head":"work/dustin-store-preview","head_sha":"3b3504de19719d7b0938a49e8c86ee7dc2a5529c","base":"main"}
```

Netlify `deploy_get_deploy_for_site` for project `ef2fca5e-08b2-4c3d-960e-e5c2c4fad6be` returned the following selected fields for the currently published deploy. [Netlify deploy](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe)

```json
{"id":"6aa23a457443fc00089deafe","state":"ready","branch":"main","commit_ref":"57b37be469569b909095172de0cd5bc392a755b8","context":"production","available_functions":[]}
```

## 2. Round 14 handoff closes

| Handoff | Exact task-final text | Committed closing statement and owner disposition |
| --- | --- | --- |
| R14-1 | **NOT ESTABLISHED** | “NOT READY FOR PRODUCTION. The site cannot take a payment.” The committed foundation and pack establish A/B/C and the production setup as **NOT LANDED**. The annex includes the original field, owner and execution tables. |
| R14-2 | **NOT ESTABLISHED** | “PR #2 stands **DAVID-TEST-READY** at `c06b8f6` on the documented exact-checkout route. David owns the signed-in desktop and phone walkthrough and his separate merge word. The merge is HELD.” “Gift Box shipping stays visibly pending, with `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` unset and David owning the ruling.” The annex includes the Store close, TLC closes and executed outputs. |
| R14-3 | **NOT ESTABLISHED** | “**STANDING VERIFIED-ARMED** for Thursday, December 3, 2026 at 11:59 p.m. Central.” “**Book One items not found. Physical count blank.**” All Q2 awaits DAVID. ENGINEER owns the checkpoint update on receipt or deadline. |
| R14-4 | **NOT ESTABLISHED** | “**NOT READY FOR PRODUCTION.** Authorized provider proof, the production merchant and runtime gates, and David’s acceptance and release decisions remain open.” The complete committed owner-by-gate list is transcribed in the annex. |
| R14-5 | **NOT ESTABLISHED** | “MODE B — A, B and C did not land. Full loopback rehearsal executed.” The annex quotes the exact outputs and ordered REHEARSED / CODE-VERIFIED / PACK-GATED dispositions. MERCHANT SIDE owns capabilities and method, DAVID secure entry, approvals and separate merchandise quotes, ENGINEER the authorized pass and identified code gaps. |
| R14-6 | **NOT ESTABLISHED** | “The site cannot take a payment. The authorized NMI test-mode proof remains open.” The exact final statement, outstanding owners and complete David list appear in the annex. |

## 3. Foundation, pack and configuration reconciliation

R14-1's Foundation and 20-row Activation Input Pack were recovered from `e534465c15d7e221ae0a143bcee0736eb2689f2b`. The annex contains their original text, exact paths, and one-pass script. R14-5 explicitly states “No additional payment-pack field is required.” R14-6 carries the A/B/C pack including the authorized hosted namespace, account lookup, separate renewal method and generated linkage. The isolated Gift Box quote and both shirt shipping fields are DAVID decisions outside the payment pack.

`git grep -nE` read the named activation and shipping keys from the opening PR #3 and R14-5, and `git grep -ilE` against the PR #2 `club-app` tree exited 1 with no matching account field. [Configuration read-back](../audits/round15-r15-1/configuration-presence.txt)

- **R14-5 isolated caller.** Reads the three A fields at `scripts/store-functions/store-preview/nmi.mjs:31–33`. `DC_NMI_SANDBOX_ENABLED` at line 30 is ENGINEER-owned and restricted to local dev. `NETLIFY_DEV` selects the local context/ledger in `index.mjs`. B and C describe operational account evidence, scenario approval and test methods. No additional environment fields exist for them.
- **PR #3 opening head.** Reads the production helper and merchandise fields, while the default Store function only uses synthetic checkout. `git diff --name-status 3b3504d 6269104 -- scripts netlify.toml package.json package-lock.json` lists 11 runtime-file differences. **ENGINEER finding:** carry the isolated R14-5 caller and rehearsal suite onto the current Store-derived R15-1 candidate. This discrepancy changes the engineer checkout pin in the new pack.
- **PR #2 opening head.** Club has no sandbox or production NMI account fields in the application tree. Its authenticated surfaces and payments are separate from the Store-owned approval path.
- **Merchandise and live-only keys.** Both Store trees read `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`, `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` in `shipping.mjs`; the retail Gift Box amount remains unset. Both production helper versions read `DC_NMI_LIVE`, `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY` and `DC_NMI_PUBLIC_TOKENIZATION_KEY`. The production default caller has no link to the helper, matching the R14-5 walk. No production activation or change was authorized.

## 4. Landing and Q2

A presence-only Node check ran in the working isolated environment and reported `ABSENT` per named field in [configuration evidence](../audits/round15-r15-1/configuration-presence.txt). An intake file scan returned the engineer bundle as its only path. The operational statuses below describe available evidence and required configuration in the isolated runner. The exact task-final arrival statements remain unavailable.

- **A · Authorized NMI sandbox account — NOT LANDED.** All three isolated field names returned ABSENT. Merchant proof of test Sale/recurring authority and hosted test namespace and same-account redemption compatibility remains absent from intake.
- **B · Approved payment scenarios — NOT LANDED.** MERCHANT SIDE provider-approved scenario methods, actor and lookup mapping and DAVID's scenario matrix remain outstanding in the internal QA plan.
- **C · Linked-renewal test method — NOT LANDED.** MERCHANT SIDE first-charge and response contract, linked-renewal operation or observation, authorized lookup and field mapping, and any necessary DAVID-arranged operator access remain outstanding. Generated order/subscription linkage awaits the authorized first charges.
- **Production merchant account and VAR — NOT LANDED.** The charter and R14 inventory record the setup as absent. No authorized receipt or new merchant-side evidence was provided. Production credentials are live-only. The approved live switch is held, last.
- **Q2 · Round 14 committed arrival — none.** R14-3 says “The ASIN/Amazon URL, KDP Bookshelf screenshots, and 100-copy order and shipment confirmation all await David. The engineer has entered zero Q2 records.” This round's accessible intake yielded no later Q2 file. Relevant closing state and fields are below.

## 5. PR #2 Club

R14-2 verified Case A's documented exact-head fallback on `c06b8f6`: hosted proxy 403 and local HTTP 200. Its annex table quotes each walkthrough step. The test package `docs/audits/round6-r6-2/DAVID_TEST.md` was last edited at `0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3`, read back from the candidate and hashed to `ca45430595337d301280be0d871410b6fe1eb5a52cdbf14d18d3a6160fb44e7b`. R14-2 recorded all 348 app tests passing and Edge Function syntax exit 0, 14 SQL restore suites and 94 Auth/PostgREST checks passing, authenticated placement checks using the exact local candidate plus disposable Auth/PostgREST, rendered Family Settings tiers at $9.99 / $19.99 / $49 monthly, and a three-path Netlify production guard `guardExits: [0,1]`. Full command evidence is indexed in the annex. Outstanding acceptance is DAVID's signed-in desktop and phone walkthrough on the exact candidate and his separate merge word afterward. The merge is held.

## 6. PR #3 Store and legacy mirror

R14-2 closed on `3b3504de19719d7b0938a49e8c86ee7dc2a5529c`. It records “28 tests, 28 pass, 0 fail, 0 skipped,” eight initial saved orders with HTTP 201 and eight replays with HTTP 200, each `payment_gated` with zero charge and fulfillment disabled. The local revision fallback followed a cloud proxy 403. The annex reproduces the eight per-point exact-text results. The legacy insertion at `dustin-courageous-netlify/shipping-returns.html:6` landed at `02c141852c5d71665feffe0e977dd1546efb9b42` and remained verbatim at the final Store head. Gift Box shipping remains DAVID-owned, with the field unset. The rehearsal-only account caller stayed on its own branch.

## 7. TLC 3 and TLC 4

R14-2 records “**TLC 3 CLOSED.**” at `c06b8f68c7f23d030444ff4aa373dc83b08f8aef`. Before the shared template fix, R14-2 named the Adventure Home crop, Bible/Books/Trophy desktop mark overlap, phone Adventure Home/Family missing sign or Bible/Books copy overlap, and the distinct Activities Center sign. Its annex text includes the complete desktop and phone screenshot inventory. R14-2 records “**TLC 4 CLOSED for the exercised Kid View and Family Hub surfaces.**” The committed `docs/audits/round14-r14-2/scroll-results.md` at `80be83846eaf974cae7960f21859523924a42bf0` itemizes each checked surface and remains bounded to the exact revision and tested fixture. David's account-specific hosted acceptance is still his separate walkthrough. [Scroll geometry](https://github.com/eaglevisiondigital/dustincourageous/blob/80be83846eaf974cae7960f21859523924a42bf0/docs/audits/round14-r14-2/scroll-results.md)

## 8. December 3 checkpoint and page count

`75b015e04e3043c81acbf5e473fd52e54ab6b533:docs/launch/2026-11-29-round7-book-one-checkpoint.md` contains the verified-armed verdict, the canonical checkpoint, explicit Book One inventory position, and the page-count source reconciliation transcribed in the annex. Each of the 12 fields is blank: confirmation source, confirmation date/time (Central), edition/format, ordered count, shipped count, expected/actual delivery date, physically confirmed count, evidence location/reference, status/flag, checked date/time (Central), missing evidence/shortfall, follow-up owner. DAVID owns supply and physical count. The log owner field is reserved for the recorded outcome.

R14-3's committed page count distinguishes older 37-page proof, “the 39-page KDP interior submitted for final publication,” and “40 images including the separate front cover” in the digital reader. The official source prep report says “Source PDF: 39 pages.” It retains the edition-specific KDP acceptance as a named DAVID evidence gap. No accessible R14 task-final wording establishes a separate disposition of the supplied go-live claim of 40 interior pages. R15-3 owns the independent discrepancy disposition and Q2/December 3 close.

## 9. Inventory, activation and David list

R14-4's complete inventory is recovered at `34f65eaa97c3e7f57784ce55fb983d04447175ed`. R14-6 records “69 gates, 22 READY and 47 NOT READY.” R14-5's full Mode B outcomes and step states are recovered at `62691049b33d2f59e316a7129c121e34dac6199a`. The original fixture output was “LOOPBACK REHEARSAL PASS: 5 account-path variants; 3 sandbox shipping holds with separate synthetic receipts; 3 linked fixture renewals; decline/failure/duplicate covered; actual NMI calls=0”. These states agree with the recovered pack gates: A for account and tokenization, B for approval/lookup and safety outcomes, C for actual first-Sale/linked renewal proof, and the separate merchandise approvals. The R14-6 exact committed consolidated verdict and complete David list are recovered at `9aceddb293eb063c7f739d532a2294f35ac4363c`. Its white-shirt sample, independent gift and shirt quotes, physical receipt, and production credential entry remain tracked separately from A/B/C. R15-5 owns any change to the final inventory.

No source from the stopped Round 12 duplicate is included in the evidence set or implementation ancestry.
