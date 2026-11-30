# Round 11 foundation

Repository `eaglevisiondigital/dustincourageous`. Remote `https://github.com/eaglevisiondigital/dustincourageous.git`. Handoff `round11/r11-1`.

**NOT READY FOR PRODUCTION. The site cannot take a payment.**

## Round 10 source record

The adopted Round 11 bundle supplies the DT finish-record extract for task `6b0ca546`, finished November 29, 2026 at 16:31:28 Central. It names the three remaining activation inputs as “a merchant-provided authorized NMI sandbox account, approved payment scenarios, and a test method producing a linked renewal” and records “Book One items not found, physical count stays blank.” The standalone task transcript was unavailable. The workspace attachment, shared, library and scratch file search returned the Round 11 engineer bundle. A repository search for the task ID in documentation on all six Round 10 tips returned zero matches. The cited branch records supply the details missing from DT's extract.

GitHub was queried through the PR connector and `git ls-remote origin refs/heads/main refs/pull/2/head refs/pull/3/head 'refs/heads/round10/*'`.

```text
57b37be469569b909095172de0cd5bc392a755b8	refs/heads/main
0776495764b77126a65fdf1ac03ec0081103614c	refs/heads/round10/r10-1
4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5	refs/heads/round10/r10-2
dccf732907f09fe5b402eaf8379a25bf2eb80511	refs/heads/round10/r10-3
560a53e7006edca3c458e16f8f677f0e766d9ef7	refs/heads/round10/r10-4
8dab810632bf5dfda17f29478198002527c24a84	refs/heads/round10/r10-5
340809fbda9a68b384287ba6478873bdb4c28f88	refs/heads/round10/r10-6
4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5	refs/pull/2/head
02c141852c5d71665feffe0e977dd1546efb9b42	refs/pull/3/head
```

## R10-1 stop table and runtime caller

R10-1's own final stop table is at `docs/launch/2026-11-29-round10-nmi-checkout.md` at `0776495764b77126a65fdf1ac03ec0081103614c`. The earlier R10-1 foundation at `docs/launch/2026-11-29-round10-nmi-foundation.md` landed at `dbe41f59e27b00d8602459b276ede11e71ac592e` and read back the preceding round. The final Round 10 checkout record gives four ENGINEER-CLOSED steps and seven DAVID-INPUT steps. It assigns zero steps PROVEN against NMI test mode. [R10-1 closing checkout][checkout] · [R10-1 foundation][foundation]

### Round 10 stop table, verbatim from the closing record

| Step | Closing state | Evidence and exact next dependency |
| --- | --- | --- |
| Cart | ENGINEER-CLOSED | All eight carts rendered from the server catalog. At submission, Gift Box also requires `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`. Shirts also require `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS`. DAVID owns these quote inputs. |
| Checkout | ENGINEER-CLOSED | Eight normal reviews and submissions reached HTTP 503 `sandbox_configuration_missing`. |
| Activation gate | ENGINEER-CLOSED | The actual local Function denied valid submissions before token processing. Invalid client pricing received 400 at request validation. |
| Runtime caller | ENGINEER-CLOSED | The default `storePreview` handler is wired and executed to its gate. `6bef781` supplies the normal account adapter seam behind it. |
| Adapter invocation | DAVID-INPUT | The first actual invocation requires `DC_NMI_SANDBOX_PRIVATE_API_KEY` and the other authorized local account fields. |
| NMI endpoint | DAVID-INPUT | Same authorized test fields and sandbox sale capability. Expected server endpoint is the fixed `sandbox.nmi.com/api/v5` host. Calls in this round: zero. |
| Tokenized payment | DAVID-INPUT | Official widget stayed unloaded at the gate. The authorized account-matched `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` enables widget initialization and the existing callback. |
| Order record | DAVID-INPUT | The 503s returned no order. ENGINEER verifies the sandbox record and provider test reference once the same account is configured. |
| Confirmation | DAVID-INPUT | Browser gate copy verified, receipts hidden. ENGINEER verifies approval and decline/ambiguity in the same control after the configured run. |
| Recurring first charge | DAVID-INPUT | All three tier reviews reached the gate. MERCHANT SIDE must also confirm whether its card-hosted-fields flow supports the request's immediate sale and returns both transaction and subscription references. NMI's public subscription API calls `start_date` the first scheduled charge. Its digital-wallet guide documents the up-front sale option on the endpoint. The account-specific card contract still needs verification. [Creation reference](https://docs.nmi.com/reference/create-subscription-v5) · [Up-front sale reference](https://docs.nmi.com/docs/preparing-subscriptions-using-digital-wallet-data#4-real-time-transaction) |
| Renewal | DAVID-INPUT | The executed first-charge precondition returned no subscription reference. Code supplies the recurring interval and schedule to NMI. NMI's standard sandbox Recurring Module does not dispatch scheduled transactions. MERCHANT SIDE must identify an authorized non-live method that can provide a renewal record linked to the same subscription. If it cannot, credential-only renewal proof is unavailable on this path and ENGINEER must scope a documented alternative before promising the same proof. [NMI recurring guide](https://docs.nmi.com/docs/recurring-transactions#overview) |

The browser evidence was a normal local Function run through the pre-credential gate. R10-1 recorded “Browser check complete: 8/8, hosted fields not mounted, provider browser requests 0.” Below are the executed output lines for the preconditions and the distinct intercepted software regression. [Round 10 browser output][browser] · [Round 10 unit output][unit]

```text
Safety, client-supplied price: HTTP 400; Send a preview request ID and a nonempty cart.
Safety, repeated request ID before configuration: HTTP 503/503; no order or subscription returned
Safety, decline/ambiguous case precondition: HTTP 503 sandbox_configuration_missing; browser showed configuration hold, provider result unavailable
Renewal precondition: HTTP 503 sandbox_configuration_missing; neither initial transaction nor subscription ID returned for reconciliation
```

```text
ℹ Client-supplied price without keys: HTTP 400, no ledger entry or outbound dispatch
ℹ Provider code 2: HTTP 402 test_payment_declined, no order or subscription, one dispatch across replay
ℹ Provider code 3: HTTP 409 test_payment_unknown, no order or subscription, one dispatch across replay
ℹ tests 29
ℹ pass 29
ℹ fail 0
```

A fresh `npm test` on the R10-1 source used the checked-in local regression fixture and reported:

```text
ℹ Local gate without keys: catalog HTTP 200 sandbox_unavailable, submit HTTP 503 sandbox_configuration_missing
ℹ Client-supplied price without keys: HTTP 400, no ledger entry or outbound dispatch
ℹ tests 29
ℹ pass 29
ℹ fail 0
```

The closing checkout record states “Production caller, payment-state recovery, physical fulfillment and membership lifecycle are separately owned engineering gaps.” [R10-1 closing checkout][checkout]

### Caller answer, verbatim from the R10-1 foundation

| GitHub line | Caller and landing |
| --- | --- |
| PR #3 `work/dustin-store-preview` `9aa30f46883c246e3e45f574a2faff54dadef01c` | `/api/store-preview` invokes default `storePreview` → `handleStorePreview` → `recordSyntheticPayment` → `createPreviewNmiGateway`. `9afe9b3` landed the synthetic runtime seam. No account-backed caller on this head. |
| `round8/r8-2` `a93b81406806ecc1d3e164923ead6ee835f741eb` | `6bef781` wired `handleStorePreview` → `previewPaymentGate` → `recordTestPayment` → `createAccountNmiGateway` for explicitly enabled local sandbox only. |
| `round9/r9-1` `b7fe41930c8759d68288cd5d8fb1c4818477d2f5` | Carries `6bef781`. `c3929ff` added the hosted-field browser callback on the same cart and checkout. `64471d2` and `b888859` enable the local CLI context and its isolated ledger. |
| Other fetched GitHub lines | 50 distinct remote tips searched. Only `round8/r8-2` and `round9/r9-1` contain `6bef781`. Excluding tests and docs, the search for `createLiveNmiGateway` yielded only its declaration across versions. No production caller found. |

Round 10 continues on the sandbox successor of PR #3, on `round10/r10-1`. The base also carries the legacy mirror policy from `168f293`. The R10-2 Store branch owns the separate PR #3 mirror markup.

The final R10-1 checkout record also states “The branch carries the sandbox adapter caller from `6bef781` and the gated hosted-fields handoff from `c3929ff`. Its legacy mirror markup came in through `168f293`. R10-2 owns that markup on PR #3's separate line.” [R10-1 closing checkout][checkout]

### Caller verification at Round 11 opening

Ran `git grep -nE 'createLiveNmiGateway|createAccountNmiGateway|createPreviewNmiGateway|^export default function storePreview|^export async function handleStorePreview' <SHA> -- scripts/store-functions ':(exclude,glob)**/*.test.mjs'` against both PR heads and all Round 10 tips. Reviewed line references for call direction and execution context.

| Line | Executed result and caller disposition |
| --- | --- |
| PR #3 `work/dustin-store-preview` `02c1418` | `index.mjs:60` default `storePreview` enters `handleStorePreview` at line 10. Line 49 invokes `recordSyntheticPayment` with `createPreviewNmiGateway`. The grep match for `createLiveNmiGateway` at `nmi.mjs:105` is its declaration. The checkout uses the synthetic seam described by R10-1. The new head changes the legacy policy page only. [Handler][store-handler] · [Adapter][store-adapter] |
| PR #2 and `round10/r10-2` `4a99cb6` | The Store Functions path returned zero matches. There is no caller of either NMI adapter on this Club line. [PR #2 head][club-head] |
| `round10/r10-1` `0776495` | `index.mjs:80–89` delegates to `handleStorePreview`, line 15 reads `previewPaymentGate`, and line 69 dispatches `recordTestPayment` through the selected gateway. `nmi.mjs:29–37` selects `createAccountNmiGateway` only for the enabled local sandbox with the three account fields. Line 121 declares the separate production export with zero call sites. This matches R10-1's successor account-seam statement. [Handler][checkout-handler] · [Gate and adapter][checkout-adapter] |
| `round10/r10-3` `dccf732` | The Store Functions path returned zero matches. [Head][books] |
| `round10/r10-4` `560a53e` | The Store Functions path returned zero matches. [Head][gates] |
| `round10/r10-5` `8dab810` | An older preview handler at `index.mjs:10,49,58` calls `recordSyntheticPayment` with the fixture simulator. `nmi.mjs:104` declares the production factory. The local sandbox account factory has zero matches. [Handler][intake-handler] |
| `round10/r10-6` `340809f` | The Store Functions path returned zero matches. [Head][final-r10] |

The expanded symbol search used all 56 distinct fetched remote tips and restricted matches to source extensions `.mjs`, `.js`, `.ts`, `.tsx` and `.cjs` outside tests and evidence. It printed:

```text
56 distinct GitHub remote tips searched, createLiveNmiGateway: 22 code matches
22 declarations; 0 non-declaration matches
56 distinct GitHub remote tips searched, createAccountNmiGateway: 9 code matches
scripts/store-functions/store-preview/nmi.mjs:125:  const gateway = createAccountNmiGateway(productionEndpoint, activation.privateKey, send);
scripts/store-functions/store-preview/nmi.mjs:148:function createAccountNmiGateway(endpoint, privateKey, send) {
scripts/store-functions/store-preview/nmi.mjs:37:      gateway: createAccountNmiGateway(sandboxEndpoint, privateKey, fetch),
56 distinct GitHub remote tips searched, secure.nmi.com: 22 code matches
```

The current source agrees with R10-1 on the absence of a production runtime caller. The current PR #3 ref differs from the SHA quoted in the earlier foundation, with identical runtime code. The additional sandbox-successor tip includes the R10-1 line itself. [GitHub comparison][compare]

## PR #3 head and legacy mirror resolution

GitHub PR #3 metadata read back `"state":"open","merged":false,"draft":true,"base":"main","head":"work/dustin-store-preview","head_sha":"02c141852c5d71665feffe0e977dd1546efb9b42"`. PR #3's Netlify comment lists the same latest commit and was updated at `2026-11-29T22:24:28Z` (16:24:28 Central). GitHub Compare returned `"status":"ahead","ahead_by":1,"behind_by":0,"total_commits":1` with base and merge base `9aa30f46883c246e3e45f574a2faff54dadef01c`, and the sole file `dustin-courageous-netlify/shipping-returns.html` modified by one addition and one deletion. [PR #3][pr3] · [PR comment][pr3-comment] · [GitHub Compare][compare]

| Candidate | Git verified identity and content |
| --- | --- |
| `9aa30f4` | `2026-11-29T13:40:50-06:00` authored and `2026-11-29T13:43:02-06:00` committed. “Show the locked returns policy on the Store preview” added it to root `shipping-returns.html`. Direct parent of `02c1418`, with zero unique commits against that head. [Commit][stale] |
| `02c1418` | `2026-11-29T15:02:53-06:00` authored and `2026-11-29T16:23:35-06:00` committed. “Carry the locked returns policy into the Store mirror [skip netlify]” records the cherry-pick from `168f293a74fee805e4b9fc0f245a2eccaefc502e`. This is the one unique commit. [Commit][store] · [Original][mirror-origin] |

**Store baseline for Round 11 and the current PR #3 preview line is `02c141852c5d71665feffe0e977dd1546efb9b42`.** The DT record carried an obsolete closing baseline, `9aa30f4`, a DT baseline-recording defect. R10-2's committed opening record explicitly names `9aa30f4` and its closing record names the fast-forward to `02c1418`. The claim that the unique commit belongs to a pre-baseline 12:45 Central push group is **NOT ESTABLISHED**. The available Git commit timestamp puts the cherry-pick after the 16:12 baseline, and the PR comment shows the new head at 16:24:28 Central. The exact push wall-clock time is **NOT ESTABLISHED**. [R10-2 read-back][club-record] · [PR comment][pr3-comment] · [GitHub Compare][compare]

**Legacy mirror fixed in Round 10.** The sole legacy insertion is the Shipping & Returns page at `dustin-courageous-netlify/shipping-returns.html:7`, now `p#direct-order-returns-policy`.

- Before at `9aa30f4`: “Shipping and return details will be published before direct website orders open. Until then, book purchases may be fulfilled through third-party retailers or publishing platforms under their applicable shipping and return policies.” [Before][mirror-before]
- After at `02c1418`: “All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.” The adjacent explanatory copy now begins “Direct website orders are currently closed.” [After][mirror-after]

R10-2's Store read-back also quoted the exact policy in the root policy page and API. Its exact-head checkout outputs reported `28` tests, `28` passes and `0` failures, plus eight synthetic orders with HTTP 201 and 200 on replay, $0 actual charge, fulfillment disabled and Pay disabled. The preview's direct browser probe reported an HTTP 403 tunnel error and engineering used the exact local build. [R10-2 Store output][store-spot] · [R10-2 verification record][club-record]

## PR #2 test package and authenticated placements

GitHub PR #2 metadata and ref read back `handoff/02-club-merge-readiness` at `4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5`, open, draft and unmerged. The David test package at `docs/audits/round6-r6-2/DAVID_TEST.md` was last changed by `23cfb325beee94ddb90cc1ded156c73e029ee9c4`. It was read back directly from `4a99cb6`. [PR #2][pr2] · [Package at candidate head][david-head] · [Package landing commit][david-commit]

The package's opening instruction and report form, verbatim:

> Use the Walker Family QA household and Sally’s profile with your existing adult account. Test on desktop and a phone and use the games in practice mode.

> Include the URL and SHA tested, desktop and phone browser, and one line per surface such as `Picture Puzzle — Pass` or `Family Hub — Note: [what happened and how to reproduce it]`. If access blocks a check, record where it stopped. Attach screenshots for notes where they help. Include a line for the Store cart, Orders & fulfillment and the tier cards. Give the merge word separately after you’ve reviewed the notes.

The package requires the exact Deploy Preview SHA or its exact PR-head local fallback, existing adult sign-in and Family PIN, desktop and phone, eight named walkthrough surfaces, Membership & Settings tier checks, the populated Cart and Orders & fulfillment. The first-party signed-in test and separate merge word remain David's actions. R10-2 used a local synthetic authenticated adult and household for engineering verification. [Package at candidate head][david-head] · [R10-2 verification record][club-record]

Executed authenticated placement output from `docs/audits/round10-r10-2/browser.log`, verbatim:

```text
desktop PASS club-order-history | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.
desktop PASS club-cart | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.
desktop PASS Club checkout disabled
desktop PASS club-return-status | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.
desktop: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-320 PASS club-order-history | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.
phone-320 PASS club-cart | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.
phone-320 PASS Club checkout disabled
phone-320 PASS club-return-status | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.
phone-320: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-390 PASS club-order-history | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.
phone-390 PASS club-cart | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.
phone-390 PASS Club checkout disabled
phone-390 PASS club-return-status | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.
phone-390: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-430 PASS club-order-history | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.
phone-430 PASS club-cart | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.
phone-430 PASS Club checkout disabled
phone-430 PASS club-return-status | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.
phone-430: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
```

R10-2 also measured `348` tests, `348` pass, `0` fail and “Edge Function syntax check exited 0” in the Club build job. This establishes the Round 10 David-test-ready package and authenticated fixture result at the named head. [Browser log][club-browser] · [R10-2 verification record][club-record]

## December 3 checkpoint state

R10-3 at `dccf732907f09fe5b402eaf8379a25bf2eb80511` committed `docs/launch/2026-11-29-round7-book-one-checkpoint.md`. Its disposition is “**VERIFIED-ARMED.**” R10-3 read back the following fields and rules. [Checkpoint][checkpoint]

| Requirement | Round 9 record read-back |
| --- | --- |
| On-hand intake fields | Confirmation source, confirmation date and time received (Central), edition or format, count ordered, count shipped, expected or actual delivery date, count physically confirmed, and evidence filing location and reference. All eight entries are blank. |
| Deadline flag | At 11:59 p.m. Central on December 3, the engineer records **Book One inventory unconfirmed** if evidence or physical receipt is missing, or **Book One inventory shortfall** if physical receipt establishes fewer than 100 copies. The log records status, Central check time, missing evidence or the shortfall, and follow-up owner. |
| Effect of the flag | On-hand claims and fulfillment promises remain gated. Checkout activation follows its own sequence. |
| Gift box shipping | `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` is an unset field owned by David. A gift-box cart holds at the shipping quote while the rate is unset. Any book component uses its own configured rate. |
| Merchant and VAR slip | If merchant and VAR setup slips past Wednesday, December 2, gated Store evidence, draft Club testing support, any supplied Q2 intake, and refreshed launch records carry on this week. Live payment activation carries forward. |

The existing checkpoint log fields are quoted from the same file.

| Checkpoint log | Entry |
| --- | --- |
| Status or flag | |
| Date and time checked, Central | |
| Missing evidence or confirmed shortfall | |
| Follow-up owner | |

R10-3 executed the local Store shipping check and printed:

```text
PASS STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS unset -> giftBoxPerBoxCents=null
PASS standard mixed cart -> book=799; box=null; total=null; status=pending_approval
PASS priority mixed cart -> book=1499; box=null; total=null; status=pending_approval
```

R10-5's intake record at `8dab810632bf5dfda17f29478198002527c24a84` established the empty Q2 rows. R11-3 owns fresh checkpoint verification. [Q2 intake][intake] · [Checkpoint][checkpoint]

## R10-4 launch-gate inventory

R10-4 committed `docs/launch/2026-11-29-round10-launch-gate-inventory.md` at `560a53e7006edca3c458e16f8f677f0e766d9ef7`. Its launch position in its own words:

> Production serves the marketing site on `main` at `57b37be469569b909095172de0cd5bc392a755b8`. The site cannot take a payment. No Round 10 work was merged or published to production. Netlify returned `state=ready`, `context=production`, `branch=main`, and `available_functions=[]` for the current published deploy. GitHub returned `state=open`, `draft=true`, and `merged=false` for both pull requests. The final GitHub heads are `4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5` for PR #2 and `02c141852c5d71665feffe0e977dd1546efb9b42` for PR #3. [Production deploy][production] · [PR #2][pr2] · [PR #3][pr3]

All per-gate rows from the record are reproduced below. Evidence link labels retain their original wording and link to the historical section's original destinations. R11-4 issues fresh Round 11 verdicts. [R10-4 inventory][inventory]

### Sandbox checkout

| Gate | Verdict | Owner and exact next action | Evidence |
| --- | --- | --- | --- |
| Cart · ENGINEER-CLOSED | READY | ENGINEER · Preserve the server-priced cart. David's separate merchandise shipping inputs below govern the applicable carts. | Chromium rendered all eight server-catalog carts. [Round 10 executed checkout][checkout] |
| Checkout · ENGINEER-CLOSED | READY | ENGINEER · Preserve the existing checkout review and submission path up to the account gate. | Each of eight valid checkout POSTs stopped at `HTTP 503 sandbox_configuration_missing`. [Round 10 executed checkout][checkout] |
| Activation gate · ENGINEER-CLOSED | READY | ENGINEER · Keep the existing test-only switch and hard account-configuration gate. | Valid requests stopped before token processing. Client pricing returned HTTP 400. [Round 10 executed checkout][checkout] |
| Runtime caller · ENGINEER-CLOSED | READY | ENGINEER · Preserve the normal Store Function and its account adapter seam behind the gate. | Netlify Dev loaded `store-preview`. Chromium reached its normal handler and the gate. It made zero provider browser requests. [Round 10 executed checkout][checkout] |
| Adapter invocation · DAVID-INPUT | NOT READY | DAVID · Enter the sandbox account fields in one secure session, including `DC_NMI_SANDBOX_PRIVATE_API_KEY`. | Adapter dispatch was unavailable at the account gate. [Round 10 executed checkout][checkout] |
| NMI endpoint · DAVID-INPUT | NOT READY | DAVID · Enter the same authorized sandbox fields after merchant-side sandbox Sale enablement so the engineer can exercise the real caller. | Zero calls reached the NMI test endpoint. [Round 10 executed checkout][checkout] |
| Tokenized payment · DAVID-INPUT | NOT READY | DAVID · Enter the account-matched `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` so the engineer can verify token issuance and forwarding. | Hosted fields did not mount. [Round 10 executed checkout][checkout] |
| Order record · DAVID-INPUT | NOT READY | DAVID · Complete the same secure sandbox entry so the engineer can verify returned test order and provider references, with zero actual charge and fulfillment and Club access disabled. | The eight HTTP 503s yielded no orders. [Round 10 executed checkout][checkout] |
| Confirmation · DAVID-INPUT | NOT READY | DAVID · Complete the same secure sandbox entry so the engineer can verify test success and failure states. | Chromium verified the configuration hold and saw no receipt. [Round 10 executed checkout][checkout] |
| Recurring first charge · DAVID-INPUT | NOT READY | DAVID · Complete secure sandbox entry after merchant-side confirmation of the first-sale capability. | All three tier reviews reached the account gate. No first transaction or subscription reference returned. [Round 10 executed checkout][checkout] |
| Renewal · DAVID-INPUT | NOT READY | DAVID · Complete secure sandbox entry after the merchant side identifies a permitted way to obtain a linked test renewal. | The attempted first-charge precondition stopped at HTTP 503 with no subscription to reconcile. [Round 10 executed checkout][checkout] |
| Authority to run NMI sandbox sales and recurring charges | NOT READY | MERCHANT SIDE · Authorize the test account for one-time sales and recurring and issue the three account-matched settings below. | [Round 10 input record][inputs] |
| Secure sandbox merchant identification | NOT READY | DAVID · Enter the authorized NMI sandbox merchant account ID in `DC_NMI_SANDBOX_MERCHANT_ID` in the approved local Netlify Dev Functions environment. This opens the configured gate as part of the single session. | [Round 10 input record][inputs] |
| Secure sandbox REST authentication | NOT READY | DAVID · Enter the test-only Functions API key issued for the sandbox account in `DC_NMI_SANDBOX_PRIVATE_API_KEY` in the same secure destination. This authorizes sandbox adapter dispatch and supported lookups. | [Round 10 input record][inputs] |
| Secure hosted-field tokenization | NOT READY | DAVID · Enter the public hosted-field key issued for the same sandbox account in `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` in the same secure destination. This enables test token issuance in the existing checkout. | [Round 10 input record][inputs] |
| Authorized provider payment scenarios | NOT READY | MERCHANT SIDE · Confirm permitted approval, decline and uncertain-outcome scenarios for the sandbox account and provide the supported sandbox inputs through the approved route. | [Round 10 input record][inputs] |
| Sandbox T-shirt shipping quote | NOT READY | DAVID · Approve and enter the sandbox shipping method and cents in `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` for both sizes. These are product-specific fields. | [Round 10 input record][inputs] |
| Recurring card first-sale capability | NOT READY | MERCHANT SIDE · Confirm that card hosted fields support the immediate sale on subscription registration and that the response includes distinct transaction and subscription references. | [Round 10 input record][inputs] |
| Authorized recurring test renewal | NOT READY | MERCHANT SIDE · Identify an authorized test-only method to execute or observe a provider renewal and retrieve its authenticated transaction record linked to the first subscription. Standard NMI sandbox scheduled renewals do not run. | [Round 10 input record][inputs] |
| Linked renewal engineering verification | NOT READY | ENGINEER · Reconcile the provider's independently referenced renewal to the original subscription. If the merchant side confirms schedule creation is the only test capability, report that exact stop and scope an authorized alternative before promising equivalent proof. | [Round 10 executed checkout][checkout] · [Round 10 input record][inputs] |
| Client-supplied price rejection before dispatch | READY | ENGINEER · Preserve server catalog pricing and repeat the rejection with the authorized sandbox configured as part of the final safety rerun. | Normal Store route returned HTTP 400 at request validation with the account fields absent. [Round 10 executed checkout][checkout] |
| Decline, ambiguous result, and duplicate submission | NOT READY | ENGINEER · Run authorized sandbox safety cases through the same Store caller. Capture the buyer failure message and absence of paid orders, subscriptions, or Club access on failure. Confirm replay preserves one provider test charge, one order, and one recurring subscription where applicable. | Pre-credential decline stopped at HTTP 503, while two duplicate attempts returned HTTP 503/503 with no order or subscription. [Round 10 executed checkout][checkout] |

### Club and Store candidates

| Gate | Verdict | Owner and exact next action | Evidence |
| --- | --- | --- | --- |
| Marketing publish and PR draft protections | READY | ENGINEER · Keep production on the marketing site and hold both drafts for David. | [Production deploy][production] · [PR #2][pr2] · [PR #3][pr3] |
| Draft PR #2 Club app checks and signed-in test package | READY | ENGINEER · Retain the tested candidate and the committed walkthrough. | The local CI-equivalent run passed 348/348 app checks, build and Edge syntax. The browser check measured 38 at desktop and at each phone width of 320, 390 and 430 px with zero document overflow or browser errors per viewport. [Club verification][club] · [David's test package][david] |
| Club isolated restore | READY | ENGINEER · Preserve the verified restore configuration and pinned images. | Restore passed 14 SQL suites and 94 Auth/PostgREST checks. Catalog, security and paused-schedule verification passed and the disposable instance stopped. [Club restore log][restore] |
| David's signed-in Club review | NOT READY | DAVID · Open PR #2 and its exact-head Deploy Preview. Use the existing adult sign-in and Family PIN, then return a pass or note line for each surface in the walkthrough. | [David's test package][david] · [PR #2][pr2] |
| David's Club merge word | NOT READY | DAVID · Give the Club merge word after accepting the signed-in results. | [David's test package][david] · [PR #2][pr2] |
| Club authenticated placements | READY | ENGINEER · Preserve order history, cart and return-status policy placements and gated checkout. | The authenticated browser fixture passed exact text checks for all three placements at desktop and each phone width. [Club verification][club] · [Final verification evidence][verification] |
| Club Family Settings | READY | ENGINEER · Keep the shared Store tier catalog for Child $9.99, Family $19.99, and Ministry or homeschool $49.00 per month. | R10-2 browser rerun confirmed all three tiers at desktop, 320, 390 and 430 px. [Club verification][club] · [Final verification evidence][verification] |
| Draft PR #3 Store preview | READY | ENGINEER · Preserve the preview catalog, checkout review and gated Pay control. | Store suite passed `28/28` on `02c141852c5d71665feffe0e977dd1546efb9b42`. The hosted Netlify status was success. Direct browser access from the engineering environment returned HTTP 403 at the tunnel, so the checks used the exact local build. R10-6 spot check reported synthetic order API HTTP 201, Pay disabled and production handler HTTP 404. [Mirror commit][mirror] · [Final verification evidence][verification] |
| Draft PR #3 legacy returns mirror | READY | ENGINEER · Preserve the exact policy in `dustin-courageous-netlify/shipping-returns.html`. | Mirror fix advanced PR #3 to `02c141852c5d71665feffe0e977dd1546efb9b42`. [Mirror commit][mirror] |
| Locked returns wording | READY | ENGINEER · Preserve the verbatim policy at both marketing routes and in the Store policy page, checkout review, order and receipt, and Club order history, cart and return status. | R10-6 reports exact text across Store page, API, review and receipt and Club order history, cart and return status. [Final verification evidence][verification] |
| TLC 2 navy games | READY | ENGINEER · Preserve navy Scripture Scramble and Picture Puzzle templates and the approved Activities Center layout. | R10-6 spot-verified both navy games in desktop and 390 px browser captures. [Final verification evidence][verification] |

### Shipping, physical inventory and product approvals

| Gate | Verdict | Owner and exact next action | Evidence |
| --- | --- | --- | --- |
| December 3 checkpoint record | READY | ENGINEER · At 11:59 p.m. Central Thursday, December 3, record receipt or flag **Book One inventory unconfirmed**. If the confirmed count is below 100, record **Book One inventory shortfall**, the count, and the shortage. Record the check time, evidence or gap, and follow-up owner. | [Verified-armed checkpoint][book] |
| 100 copies physically on hand | NOT READY | DAVID · Supply order and shipment evidence and confirm physical receipt and count. The open gate holds stock claims and fulfillment promises. Checkout activation follows its own sequence. | [Verified-armed checkpoint][book] · [Round 10 Q2 intake][q2] |
| Book shipping configuration | READY | ENGINEER · Preserve $7.99 standard per book and $14.99 priority for one book. | Current Round 10 shipping reads returned `book=799` standard and `book=1499` priority. [Checkpoint test][book] |
| Gift Box shipping rate | NOT READY | DAVID · Rule the per-box shipping and handling rate for `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`. For the isolated sandbox walkthrough, David may authorize a test-only quote in the same local Functions destination. The Gift Box shipping quote and checkout hold at the unset field. | Current Round 10 shipping output `giftBoxPerBoxCents=null`, `box=null; total=null; status=pending_approval`. [Checkpoint test][book] |
| White T-shirt sample approval | NOT READY | DAVID · Approve the white T-shirt sample before treating it as approved. | [White T-shirt sample approval record][shirt] |
| Book One ASIN or Amazon URL | NOT READY | DAVID · Supply the Book One ASIN or listing URL so the Store can point to the verified listing. This intake is independent of launch work. | [Round 10 Q2 intake][q2] |
| KDP Bookshelf screenshots | NOT READY | DAVID · Supply the Bookshelf screenshots for the listing verification and the 39-page master print configuration check. This intake is independent of launch work. | [Round 10 Q2 intake][q2] |
| 100-copy order or shipment confirmation | NOT READY | DAVID · Supply the order or shipment record for checkpoint intake. Physical receipt and count determine stock claims and fulfillment promises. This intake is independent of checkout activation. | [Round 10 Q2 intake][q2] |

### Production activation sequence

| Gate | Verdict | Owner and exact next action | Evidence |
| --- | --- | --- | --- |
| 1. Production merchant account and VAR | NOT READY | MERCHANT SIDE · Establish the Dustin Courageous LLC production merchant account and VAR under Eagle Vision Payments. | [Round 10 checkout input record][inputs] |
| 2. Secure production credential entry | NOT READY | DAVID · Enter authorized production values for `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY`, and `DC_NMI_PUBLIC_TOKENIZATION_KEY` through the approved production Functions secret mechanism after merchant setup. | [Round 10 checkout input record][inputs] |
| 3. Engineer post-credential verification | NOT READY | ENGINEER · Complete and verify the guarded production Store route, durable checkout and recovery, physical fulfillment, and Club entitlement integration. Record post-credential results before asking for the live-switch word. The sandbox run does not resolve these release gaps. | [Round 10 checkout input record][inputs] |
| 4. Live-switch word | NOT READY | DAVID · Give the live-switch word for `DC_NMI_LIVE` after reviewing the engineer's verification. | [Round 10 checkout input record][inputs] |

[book]: https://github.com/eaglevisiondigital/dustincourageous/blob/dccf732907f09fe5b402eaf8379a25bf2eb80511/docs/launch/2026-11-29-round7-book-one-checkpoint.md
[mirror]: https://github.com/eaglevisiondigital/dustincourageous/commit/02c141852c5d71665feffe0e977dd1546efb9b42
[production]: https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe
[pr2]: https://github.com/eaglevisiondigital/dustincourageous/pull/2
[pr3]: https://github.com/eaglevisiondigital/dustincourageous/pull/3
[q2]: https://github.com/eaglevisiondigital/dustincourageous/blob/8dab810632bf5dfda17f29478198002527c24a84/docs/launch/2026-11-29-round10-q2-intake.md
[shirt]: https://github.com/eaglevisiondigital/dustincourageous/blob/92090cf360ed97d3236659b2f2f6b4adb35f6593/docs/audits/round7-r7-6/README.md#launch-gate-inventory
[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/dbe41f59e27b00d8602459b276ede11e71ac592e/docs/launch/2026-11-29-round10-nmi-foundation.md
[david]: https://github.com/eaglevisiondigital/dustincourageous/blob/23cfb325beee94ddb90cc1ded156c73e029ee9c4/docs/audits/round6-r6-2/DAVID_TEST.md
[verification]: https://github.com/eaglevisiondigital/dustincourageous/blob/340809fbda9a68b384287ba6478873bdb4c28f88/docs/audits/round10-r10-6/README.md
[checkout]: https://github.com/eaglevisiondigital/dustincourageous/blob/0776495764b77126a65fdf1ac03ec0081103614c/docs/launch/2026-11-29-round10-nmi-checkout.md
[inputs]: https://github.com/eaglevisiondigital/dustincourageous/blob/0776495764b77126a65fdf1ac03ec0081103614c/docs/launch/2026-11-29-round10-nmi-inputs.md
[club]: https://github.com/eaglevisiondigital/dustincourageous/blob/4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5/docs/audits/round10-r10-2/README.md
[restore]: https://github.com/eaglevisiondigital/dustincourageous/blob/4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5/docs/audits/round10-r10-2/restore.log
[browser]: https://github.com/eaglevisiondigital/dustincourageous/blob/0776495764b77126a65fdf1ac03ec0081103614c/docs/evidence/round10-checkout/browser-run.txt
[unit]: https://github.com/eaglevisiondigital/dustincourageous/blob/0776495764b77126a65fdf1ac03ec0081103614c/docs/evidence/round10-checkout/unit-tests.txt
[store-handler]: https://github.com/eaglevisiondigital/dustincourageous/blob/02c141852c5d71665feffe0e977dd1546efb9b42/scripts/store-functions/store-preview/index.mjs#L49
[store-adapter]: https://github.com/eaglevisiondigital/dustincourageous/blob/02c141852c5d71665feffe0e977dd1546efb9b42/scripts/store-functions/store-preview/nmi.mjs#L105
[checkout-handler]: https://github.com/eaglevisiondigital/dustincourageous/blob/0776495764b77126a65fdf1ac03ec0081103614c/scripts/store-functions/store-preview/index.mjs#L69
[checkout-adapter]: https://github.com/eaglevisiondigital/dustincourageous/blob/0776495764b77126a65fdf1ac03ec0081103614c/scripts/store-functions/store-preview/nmi.mjs#L26-L38
[intake-handler]: https://github.com/eaglevisiondigital/dustincourageous/blob/8dab810632bf5dfda17f29478198002527c24a84/scripts/store-functions/store-preview/index.mjs#L49
[books]: https://github.com/eaglevisiondigital/dustincourageous/commit/dccf732907f09fe5b402eaf8379a25bf2eb80511
[gates]: https://github.com/eaglevisiondigital/dustincourageous/commit/560a53e7006edca3c458e16f8f677f0e766d9ef7
[final-r10]: https://github.com/eaglevisiondigital/dustincourageous/commit/340809fbda9a68b384287ba6478873bdb4c28f88
[compare]: https://github.com/eaglevisiondigital/dustincourageous/compare/9aa30f46883c246e3e45f574a2faff54dadef01c...02c141852c5d71665feffe0e977dd1546efb9b42
[pr3-comment]: https://github.com/eaglevisiondigital/dustincourageous/pull/3#issuecomment-7256461661
[stale]: https://github.com/eaglevisiondigital/dustincourageous/commit/9aa30f46883c246e3e45f574a2faff54dadef01c
[store]: https://github.com/eaglevisiondigital/dustincourageous/commit/02c141852c5d71665feffe0e977dd1546efb9b42
[mirror-origin]: https://github.com/eaglevisiondigital/dustincourageous/commit/168f293a74fee805e4b9fc0f245a2eccaefc502e
[mirror-before]: https://github.com/eaglevisiondigital/dustincourageous/blob/9aa30f46883c246e3e45f574a2faff54dadef01c/dustin-courageous-netlify/shipping-returns.html#L7
[mirror-after]: https://github.com/eaglevisiondigital/dustincourageous/blob/02c141852c5d71665feffe0e977dd1546efb9b42/dustin-courageous-netlify/shipping-returns.html#L7
[store-spot]: https://github.com/eaglevisiondigital/dustincourageous/blob/4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5/docs/audits/round10-r10-2/store-spot.log
[club-record]: https://github.com/eaglevisiondigital/dustincourageous/blob/4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5/docs/audits/round10-r10-2/README.md
[david-commit]: https://github.com/eaglevisiondigital/dustincourageous/commit/23cfb325beee94ddb90cc1ded156c73e029ee9c4
[club-browser]: https://github.com/eaglevisiondigital/dustincourageous/blob/4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5/docs/audits/round10-r10-2/browser.log
[checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/dccf732907f09fe5b402eaf8379a25bf2eb80511/docs/launch/2026-11-29-round7-book-one-checkpoint.md
[inventory]: https://github.com/eaglevisiondigital/dustincourageous/blob/560a53e7006edca3c458e16f8f677f0e766d9ef7/docs/launch/2026-11-29-round10-launch-gate-inventory.md
[club-head]: https://github.com/eaglevisiondigital/dustincourageous/commit/4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5
[david-head]: https://github.com/eaglevisiondigital/dustincourageous/blob/4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5/docs/audits/round6-r6-2/DAVID_TEST.md
[intake]: https://github.com/eaglevisiondigital/dustincourageous/blob/8dab810632bf5dfda17f29478198002527c24a84/docs/launch/2026-11-29-round10-q2-intake.md
