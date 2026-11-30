# Round 12 foundation

Repository `eaglevisiondigital/dustincourageous`. Remote `https://github.com/eaglevisiondigital/dustincourageous.git`. Handoff `round12/r12-1`.

**NOT READY FOR PRODUCTION. The site cannot take a payment.**

## Source boundary and GitHub read-back

The supplied Round 12 charter carries the sweep's compressed finish extraction for task `6b0cdbb9`: “the round's verdict was NOT READY FOR PRODUCTION (the standing verdict across rounds), and its complete closing statement on the payment position is this: the site cannot take a payment.” The charter dates that finish to November 29, 2026 at 20:28 Central. The separate task transcript and its full in-task output are **NOT ESTABLISHED**. The attachment scan yielded `engineer-bundle-dustin-round12-20261129.md` alone, and Git search for `6b0cdbb9` across all six Round 11 trees under `docs` yielded no matches. The charter's omitted deliverables were recovered from the owning GitHub records below. The evidence in the annexes retains those records' wording and ownership.

`git ls-remote origin refs/heads/main refs/pull/2/head refs/pull/3/head 'refs/heads/round11/*'` returned:

```text
57b37be469569b909095172de0cd5bc392a755b8	refs/heads/main
ad78566640e138f39024a417f14883fa6b38c4cb	refs/heads/round11/r11-1
3f9dedbee0e9280e0434e8b9ce6a010246689576	refs/heads/round11/r11-2
24bebec8d06ba6a219f8f4b33890420a8c30dd3e	refs/heads/round11/r11-3
4ca7da8ec5bbac072ab672baa05195cfce354c04	refs/heads/round11/r11-4
a4b030a4efe955cda803925db7fef792f9a77d03	refs/heads/round11/r11-5
81415b0e2d52ecbd30f469fe30b148e839de8a6a	refs/heads/round11/r11-6
4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5	refs/pull/2/head
02c141852c5d71665feffe0e977dd1546efb9b42	refs/pull/3/head
```

At the original Round 12 intake, the GitHub PR connector returned `state=open`, `draft=true` and `merged=false` for both drafts. For #2, it returned `head=handoff/02-club-merge-readiness` and `head_sha=4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5`. For #3, it returned `head=work/dustin-store-preview`, `head_sha=02c141852c5d71665feffe0e977dd1546efb9b42`, and `base=main` at `57b37be469569b909095172de0cd5bc392a755b8`. The Netlify comment on PR #3 reports “Latest commit | 02c141852c5d71665feffe0e977dd1546efb9b42”. [PR #2][pr2] · [PR #3][pr3] · [PR #3 Netlify comment][store-comment]

The repeat read returned `state=open`, `draft=true` and `merged=false` for both drafts, `head_sha=0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3` for PR #2 and the same `head_sha=02c141852c5d71665feffe0e977dd1546efb9b42` for PR #3. Git confirms one descendant commit on the Club draft after the intake head. The only changed file is the signed-in walkthrough. The Round 11 determination below applies to its recorded head. R12-2 owns the walk on the successor. The full `6b0cdbb9` transcript remains **NOT ESTABLISHED** after a connected Pages search. [Club walkthrough commit][club-successor] · [PR #3][pr3]

```text
PASS 0ac7028 parent=4a99cb6; sole path docs/audits/round6-r6-2/DAVID_TEST.md
PASS 0ac7028 has no Store checkout function destination
```

`git show -s --format='%H%n%P%n%cI%n%B' 02c1418` and `git diff --name-status 9aa30f4 02c1418` returned:

```text
02c141852c5d71665feffe0e977dd1546efb9b42
9aa30f46883c246e3e45f574a2faff54dadef01c
2026-11-29T16:23:35-06:00
Carry the locked returns policy into the Store mirror [skip netlify]

(cherry picked from commit 168f293a74fee805e4b9fc0f245a2eccaefc502e)
M	dustin-courageous-netlify/shipping-returns.html
```

This confirms the resolved baseline `02c1418` and R11-1's “DT baseline-recording defect” at `9aa30f4`. The exact push wall-clock time is **NOT ESTABLISHED**. [R11-1 foundation][r11-foundation] · [Store landing][pr3-head]

## Owning handoff determinations

| Item | Established from the Round 11 record |
| --- | --- |
| R11-1 foundation and pack | `docs/launch/2026-11-29-round11-foundation.md` last changed at `cfccc9e6b36c3cd189533b5c4f5edeb596219651`, read on `ad78566640e138f39024a417f14883fa6b38c4cb`. Verbatim recovery includes the four ENGINEER-CLOSED and seven DAVID-INPUT Round 10 stops, caller answer, PRs, checkpoint and R10-4 inventory. `docs/launch/2026-11-29-round11-activation-input-pack.md` landed at `ad78566640e138f39024a417f14883fa6b38c4cb`. Both exist in full. [R11-1 foundation][r11-foundation] · [R11-1 pack][r11-pack] |
| PR #2 DAVID-TEST-READY | R11-2 said “**PR #2 close.** DAVID-TEST-READY at `4a99cb6`. David runs his signed-in test on that candidate and gives his merge word separately. The draft stays held.” R11-2 read `docs/audits/round6-r6-2/DAVID_TEST.md` back from exact `4a99cb6`, last edit `23cfb325beee94ddb90cc1ded156c73e029ee9c4`. Its fresh browser, restore, tier, 348-check and preserve-production results are quoted below. Its direct deployed preview probe returned HTTP 403 through the tunnel. The exact-head local fixture supplied engineering acceptance evidence. David's signed-in result and merge word remain outstanding. [R11-2 record][r11-club] · [David walkthrough][r11-david] |
| PR #3 legacy mirror | R11-2 said “The mirror correction already landed at `02c1418`, carried from `168f293a74fee805e4b9fc0f245a2eccaefc502e`.” This is the one-file landing in the main read-back above. The per-insertion quotations and independent read-back appear below. [R11-2 record][r11-club] · [Store landing][pr3-head] |
| December 3 and Book One | `docs/launch/2026-11-29-round7-book-one-checkpoint.md` at `24bebec8d06ba6a219f8f4b33890420a8c30dd3e` said “**VERIFIED-ARMED.**” and “**Book One items not found. Physical count blank.**” The twelve fields, what blank means and both deadline outcomes are quoted below. The armed deadline is Thursday, December 3, 2026, 11:59 p.m. Central. [R11-3 checkpoint][r11-books] |
| R11-4 launch-gate inventory | `docs/launch/2026-11-29-round11-launch-gate-inventory.md` at `4ca7da8ec5bbac072ab672baa05195cfce354c04`, including one owner and verdict per gate, is recovered below. [R11-4 inventory][r11-inventory] |
| R11-5 executions | `docs/launch/2026-11-29-round11-nmi-rehearsal.md` at `a4b030a4efe955cda803925db7fef792f9a77d03`, tested successor `42ad1527f023ad1a0a7d61527d919034b11f4545`. Its result was “LOOPBACK REHEARSAL PASS: 5 account-path variants; 3 sandbox shipping holds with separate synthetic receipts; 3 linked fixture renewals; decline/failure/duplicate covered; actual NMI calls=0”. The per-product, code verification and one-pass states are quoted below. [R11-5 record][r11-rehearsal] |
| R11-6 verdict and David list | `docs/audits/round11-r11-6/FINAL.md` at `81415b0e2d52ecbd30f469fe30b148e839de8a6a` said “NOT READY FOR PRODUCTION” and “The site cannot take a payment.” The complete issued list appears below. It explicitly preserved the independent shirt quote and white T-shirt sample approval and required David's physical count confirmation. [R11-6 close][r11-close] |

## PR #3 insertion checks run on read-back

A dependency-free Node assertion checked the three current Git blobs, the historical legacy blob and each committed Round 11 output. Git points at source and R11-2 quotes establish the policy state for this foundation. Runtime re-execution on the exact draft is R12-2's handoff.

```text
PASS 02c1418 shipping-returns.html exact policy count=1, stale policy count=0
PASS 02c1418 dustin-courageous-netlify/shipping-returns.html exact policy count=1, stale policy count=0
PASS 02c1418 scripts/store-functions/store-preview/returns-policy.cjs exact policy count=1, stale policy count=0
PASS 9aa30f4 legacy mirror has prior wording
PASS Round 11 evidence read-back store-preview-dist/store-preview/policy.html exact
PASS Round 11 evidence read-back GET /api/store-preview policy.returns exact
PASS Round 11 evidence read-back Store checkout review exact
PASS Round 11 evidence read-back Store gated receipt exact
PASS Round 11 evidence read-back returnsPolicy=exact on 8/8 isolated orders
PASS shipping defaults: {"bookStandardPerBookCents":799,"bookPriorityPerBookCents":1499,"giftBoxPerBoxCents":null,"other":null}
Shipping env reads: STORE_SHIPPING_METHOD, STORE_SHIPPING_HANDLING_CENTS, STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS
```

## Configuration reconciliation

The comparison ran `git grep -nE 'DC_NMI_SANDBOX_ENABLED|createLiveNmiGateway|createPreviewNmiGateway' <SHA> -- scripts/store-functions/store-preview/index.mjs scripts/store-functions/store-preview/nmi.mjs` on both PR heads and the six Round 11 heads. The runtime-only diff across `42ad1527`, `ad78566` and `a4b030a` was empty for `scripts/store-functions`, `scripts/store-preview` and `netlify.toml`.

| Ref or dependency | Pack agreement, gap or ownership |
| --- | --- |
| PR #3 `02c1418` | Store runtime search returned `index.mjs:49` `recordSyntheticPayment(...createPreviewNmiGateway(...))` and `nmi.mjs:105` the live factory declaration. No sandbox switch reader. The pack applies to the separate account-backed successor of PR #3. Credentials entered against the draft's synthetic runtime cannot establish provider proof. [Draft handler][draft-handler] |
| PR #2 `4a99cb6`; R11-2 `3f9dedb`, R11-3 `24bebec`, R11-4 `4ca7da8`, R11-6 `81415b0` | All five returned zero Store runtime matches. The Club pricing catalog and signed-in QA live here. The pack has no Club Functions secret destination. |
| R11-1 `ad78566`, R11-5 `a4b030a`, tested runtime `42ad1527` | All returned `index.mjs:69` `recordTestPayment(... gateway ?? createPreviewNmiGateway(...))`, and `nmi.mjs:30` `env('DC_NMI_SANDBOX_ENABLED') === 'true'`. Runtime source agrees across these refs. [Successor handler][sandbox-handler] · [Sandbox gate][sandbox-gate] |
| A. Authorized Sale and recurring capability | An account feature decision. The code builds one-time `/payments/sale` and card recurring `/subscriptions` requests. Both provider operations still need account authorization and actual sandbox execution. [Provider request source][sandbox-request] |
| A. `DC_NMI_SANDBOX_MERCHANT_ID` | Agrees with the isolated Functions reader at `nmi.mjs:31`. The ID checks presence, so the merchant side must establish account match among all three fields. |
| A. `DC_NMI_SANDBOX_PRIVATE_API_KEY` | Agrees with reader at `nmi.mjs:32,37` and server authorization at `nmi.mjs:148–170`. The fixed endpoint originates at `nmi.mjs:5`. |
| A. `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | Agrees with `nmi.mjs:33–37` and `index.mjs:15–16`, which excludes the gateway object and returns the designated public key as `payment.tokenizationKey`. Hosted fields forwards generated `paymentToken` via `scripts/store-preview/store.mjs:235–238,276–294`. |
| Engineer configuration | `DC_NMI_SANDBOX_ENABLED` is already named in R11-1 prose, with the engineer as owner. `NETLIFY_DEV` appears in `index.mjs:80–89` and is supplied by Netlify Dev as a context and isolated storage signal. The R11 pack described Netlify Dev but omitted this name. Round 12 explicitly checks it as runtime infrastructure. No additional account input field was found in the checked sandbox callers. |
| B. Scenarios | Merchant permitted-method and David approval fields belong to the internal QA plan or authorized sandbox account, with no scenario environment key. The browser and server agree on a `paymentToken` and a same-checkout `requestId`. `parseCart` rejects price fields before dispatch. `synthetic-payment.mjs:56–65,74–97` claims and saves one checkout record. |
| C. Card Sale and first charge | R11-1 correctly names the card Sale contract fields. The code also generates `plan_payments`, `payment_details.payment_token` and `order_details.order_id` at `nmi.mjs:66–89`. Round 12 names these application-generated fields explicitly. The recurring response uses `transaction_id` for the first charge and `id` for the subscription. For one-time Sale, `id` is the transaction reference. [Request and response source][sandbox-request] |
| C. Renewal operation, lookup and returned fields | The app writes the original `order.id`, `order.payment.reference`, `order.subscription.id`, `monthlyCents` and `nextBillingDate` in `synthetic-payment.mjs:74–97`. The code defines neither a renewal scheduler nor the merchant lookup schema. The merchant side owes the exact permitted method, actor and independent provider reference/link/amount/status/time field names. David handles operator access if required. A scheduled date alone leaves the proof open. |
| R11-5 supplements | R11-5 explicitly wrote “There are no R11-5 supplements to [R11-1's activation input pack]”. Its final order 3b identifies separate merchandise configuration. The R11-6 list agrees on the payment inputs and surfaces potential secure operator access in its own row. |
| Independent shipping gate | `shipping.mjs:12–20` reads the visibly unset Gift Box field `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` and the independent shirt fields `STORE_SHIPPING_METHOD`, `STORE_SHIPPING_HANDLING_CENTS`. David owns those merchandise decisions. `index.mjs:57–64` returns `422 sandbox_shipping_unset` before tokenized adapter dispatch when quotes are incomplete. The book rates already exist. [Shipping source][shipping] |
| Live-only | `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY`, `DC_NMI_PUBLIC_TOKENIZATION_KEY` and `DC_NMI_LIVE` agree with `nmi.mjs:15–24`. The helper lacks a runtime call site. The account and VAR are merchant-side setup with no VAR environment field in this code. Production caller, durable payment recovery/reconciliation, fulfillment and Club entitlement/renewal integration remain engineer-owned. [Live helper][live] |

The repeated comparison checked the verbatim annexes against all seven source excerpts, plus 30 lines from the two R11-2 logs. It also checked the exact locked policy in the three PR #3 Git blobs, the locally generated policy page, and the independent pending Gift Box quote. The R12-5 runtime candidate keeps the same sandbox and production field readers. The configured sandbox handler stays on the separate activation line. Its candidate read-back returned the following outputs. [Candidate Function][r12-sandbox-handler] · [Candidate adapter][r12-sandbox-adapter]

```text
PASS 42ad1527 and 87b710fb sandbox fields unchanged; 02c1418 has zero sandbox reads
87b710fb:scripts/store-functions/store-preview/nmi.mjs:121:export function createLiveNmiGateway({ context, env, send = fetch }) {
PASS shipping standard=799; priority=1499; gift box=null; mixed quote=pending_approval
PASS 3f9dedb R11-2 per-insertion and authenticated placement excerpts, 30 source lines
```

[pr2]: https://github.com/eaglevisiondigital/dustincourageous/pull/2
[club-successor]: https://github.com/eaglevisiondigital/dustincourageous/commit/0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3
[pr3]: https://github.com/eaglevisiondigital/dustincourageous/pull/3
[store-comment]: https://github.com/eaglevisiondigital/dustincourageous/pull/3#issuecomment-7256461661
[pr3-head]: https://github.com/eaglevisiondigital/dustincourageous/commit/02c141852c5d71665feffe0e977dd1546efb9b42
[r11-foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/cfccc9e6b36c3cd189533b5c4f5edeb596219651/docs/launch/2026-11-29-round11-foundation.md
[r11-pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/ad78566640e138f39024a417f14883fa6b38c4cb/docs/launch/2026-11-29-round11-activation-input-pack.md
[r11-club]: https://github.com/eaglevisiondigital/dustincourageous/blob/3f9dedbee0e9280e0434e8b9ce6a010246689576/docs/audits/round11-r11-2/README.md
[r11-david]: https://github.com/eaglevisiondigital/dustincourageous/blob/4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5/docs/audits/round6-r6-2/DAVID_TEST.md
[r11-books]: https://github.com/eaglevisiondigital/dustincourageous/blob/24bebec8d06ba6a219f8f4b33890420a8c30dd3e/docs/launch/2026-11-29-round7-book-one-checkpoint.md
[r11-inventory]: https://github.com/eaglevisiondigital/dustincourageous/blob/4ca7da8ec5bbac072ab672baa05195cfce354c04/docs/launch/2026-11-29-round11-launch-gate-inventory.md
[r11-rehearsal]: https://github.com/eaglevisiondigital/dustincourageous/blob/a4b030a4efe955cda803925db7fef792f9a77d03/docs/launch/2026-11-29-round11-nmi-rehearsal.md
[r11-close]: https://github.com/eaglevisiondigital/dustincourageous/blob/81415b0e2d52ecbd30f469fe30b148e839de8a6a/docs/audits/round11-r11-6/FINAL.md
[draft-handler]: https://github.com/eaglevisiondigital/dustincourageous/blob/02c141852c5d71665feffe0e977dd1546efb9b42/scripts/store-functions/store-preview/index.mjs#L42-L56
[sandbox-handler]: https://github.com/eaglevisiondigital/dustincourageous/blob/42ad1527f023ad1a0a7d61527d919034b11f4545/scripts/store-functions/store-preview/index.mjs
[sandbox-gate]: https://github.com/eaglevisiondigital/dustincourageous/blob/42ad1527f023ad1a0a7d61527d919034b11f4545/scripts/store-functions/store-preview/nmi.mjs#L26-L46
[sandbox-request]: https://github.com/eaglevisiondigital/dustincourageous/blob/42ad1527f023ad1a0a7d61527d919034b11f4545/scripts/store-functions/store-preview/nmi.mjs#L53-L106
[shipping]: https://github.com/eaglevisiondigital/dustincourageous/blob/42ad1527f023ad1a0a7d61527d919034b11f4545/scripts/store-functions/store-preview/shipping.mjs
[live]: https://github.com/eaglevisiondigital/dustincourageous/blob/42ad1527f023ad1a0a7d61527d919034b11f4545/scripts/store-functions/store-preview/nmi.mjs#L121-L146
[r12-sandbox-handler]: https://github.com/eaglevisiondigital/dustincourageous/blob/87b710fb1292f6fbc2a6f5b9d4c445b069f20395/scripts/store-functions/store-preview/index.mjs
[r12-sandbox-adapter]: https://github.com/eaglevisiondigital/dustincourageous/blob/87b710fb1292f6fbc2a6f5b9d4c445b069f20395/scripts/store-functions/store-preview/nmi.mjs

## Verbatim evidence from the owning records

<details>
<summary>R11-1 foundation, including the Round 10 stop table, caller answer and R10-4 inventory</summary>

````text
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
````

</details>

<details>
<summary>R11-1 activation input pack, every entry and sitting as issued</summary>

````text
# Round 11 activation input pack

Repository `eaglevisiondigital/dustincourageous`. Remote `https://github.com/eaglevisiondigital/dustincourageous.git`. Handoff `round11/r11-1`.

**NOT READY FOR PRODUCTION. The site cannot take a payment.** The three sittings below prepare an authorized NMI test-mode run. David can complete his part in one short session once the merchant-side materials are available. Only field names, approval decisions, method names and destinations belong in the handoff record. The sandbox rehearsal and the earlier software tests leave the provider-backed proof open.

Use the isolated local Netlify Dev Functions instance serving the Store's `/api/store-preview` on the approved sandbox successor of draft PR #3. The Round 11 Store baseline is `02c141852c5d71665feffe0e977dd1546efb9b42`. The first account-backed caller behind the development-only gate is on R10-1 at `0776495764b77126a65fdf1ac03ec0081103614c`, and R11-5 owns the activation successor and engineer-side rehearsal. The proof uses the same storefront and normal handler on that activation line. [R11-1 foundation][foundation] · [R10-1 input record][r10-inputs] · [R10-1 closing checkout][r10-checkout]

## A. Authorized sandbox account

The merchant side supplies the same Eagle Vision Payments NMI sandbox account's three matched fields and confirms it is authorized for one-time Sale and recurring test operations. David enters the matched fields himself in a masked local prompt or approved local secret store. The approved mechanism injects the fields into the isolated local Netlify Dev Functions process. Keep all credential values in that route. The browser receives the designated public test field only through the configured GET response for NMI's hosted component. [R10-1 input record][r10-inputs] · [Gate source][nmi-gate] · [Handler source][handler]

| Exact field or operational input | Value kind and source | Owner and route | Exact destination | Stop-table proof unblocked and engineer's next action |
| --- | --- | --- | --- | --- |
| Authorized sandbox Sale and recurring capability | Account authorization and feature confirmation, issued by MERCHANT SIDE for the Eagle Vision Payments NMI sandbox account. | MERCHANT SIDE confirms in the approved merchant channel and account console, by capability name and status. | The authorized NMI test account's enabled Sale and recurring features. The code defines zero capability environment fields. | Adapter invocation, NMI endpoint and recurring first charge. ENGINEER verifies test context and exercises the configured Sale and subscription routes. |
| `DC_NMI_SANDBOX_MERCHANT_ID` | The designated sandbox merchant account identifier, issued by MERCHANT SIDE for that authorized NMI account. | DAVID enters it through the approved masked local prompt or local secret store. | Isolated local Netlify Dev Functions environment, read by `Netlify.env.get('DC_NMI_SANDBOX_MERCHANT_ID')` for `previewPaymentGate`. | Activation gate and runtime caller. ENGINEER verifies sandbox mode at the normal route with all three names configured. The current code checks identity presence at this gate. |
| `DC_NMI_SANDBOX_PRIVATE_API_KEY` | The account's private NMI sandbox REST API security key, issued by MERCHANT SIDE. The runtime has one field for that key. | DAVID enters it through the same approved secure route. | Isolated local Netlify Dev Functions environment, read by `Netlify.env.get('DC_NMI_SANDBOX_PRIVATE_API_KEY')` for the authenticated account adapter behind `previewPaymentGate`. | Adapter invocation, NMI endpoint, order record and confirmation. ENGINEER verifies the normal caller dispatches to the fixed sandbox host and correctly records the test response. |
| `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | Account-matched public NMI Payment Component test key from the Merchant Keys area, supplied by MERCHANT SIDE. | DAVID enters it through the same approved secure route. | Isolated local Netlify Dev Functions environment, read by `Netlify.env.get('DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY')` and passed by the normal catalog gate to the hosted fields. | Tokenized payment. ENGINEER verifies issuance and forwards the single-use token through the existing Store checkout POST. |

ENGINEER sets the existing local switch `DC_NMI_SANDBOX_ENABLED` in that same isolated Functions process and verifies the `dev` context and loopback hostname guard. The sandbox REST destination is fixed in code as `sandbox.nmi.com/api/v5`. The R10 record and sandbox source define no separate API-key alias, endpoint credential, gateway ID, VAR input or scheduler switch for this session. [Gate source][nmi-gate] · [R10-1 input record][r10-inputs]

## B. Scenario approval

MERCHANT SIDE confirms the approved non-production test data and allowed account-specific mechanisms for the server catalog's ruled prices. DAVID approves the matrix below by case name in the approved internal QA channel. Record the case name, approved or held status and applicable non-sensitive method name in the test plan. Use the NMI-hosted fields directly for payment test data and the authorized sandbox account controls for any provider-side trigger. There is no application scenario environment field. The matrix is R11-1's proposed approval format. The provider response scenarios and review sequence come from R10-1's committed inputs and checkout record. [R10-1 input record][r10-inputs] · [R10-1 closing checkout][r10-checkout]

| Exact existing scenario name or runtime field | Value kind and source | Owner and route | Exact destination | Stop-table proof unblocked and engineer's next action |
| --- | --- | --- | --- | --- |
| Sandbox approval, decline and ambiguous/failure scenario methods | Authorized account-specific methods for obtaining each response at the normal server prices, from MERCHANT SIDE. | MERCHANT SIDE confirms through the approved merchant channel. Enter payment data only in the authorized NMI-hosted UI. | Authorized sandbox account controls and the Store Checkout hosted fields. The application's input is a single-use `paymentToken` on the existing local POST. | Checkout, tokenized payment and confirmation, plus failure safety. ENGINEER verifies the chosen methods exercise the actual provider response path. If a method stops in widget validation, record the resulting stop. |
| `BOOK1-PB`, `BOOK1-HC` | Approval of paperback with standard shipping and hardcover with priority shipping at server prices, from DAVID. MERCHANT SIDE supplies the authorized approval scenario. | DAVID records approval by name in the internal QA channel. Payment data enters the hosted fields directly. | Internal test plan and the existing local Store product cart and checkout. | Cart through confirmation. ENGINEER starts with the two configured book cases and correlates their approved test responses and order records. |
| `GIFT-BOX` | Approval of the Gift Box sandbox sale case at the server price once its separate quote is authorized, from DAVID. MERCHANT SIDE supplies the authorized approval scenario. | DAVID records approval by name in the internal QA channel. Payment data enters the hosted fields directly. | Internal test plan and the existing local Store Gift Box checkout. | Cart through confirmation. ENGINEER first verifies the independently authorized Gift Box shipping quote and then executes the case. |
| `SHIRT-KIDS`, `SHIRT-ADULT` | Approval of both shirt variants at server prices with their separate approved quote, from DAVID. MERCHANT SIDE supplies the authorized approval scenario. | DAVID records approval by name in the internal QA channel. Payment data enters the hosted fields directly. | Internal test plan and the existing local Store shirt checkout cases. | Cart through confirmation. ENGINEER verifies the authorized shirt quote and then executes both variants. |
| `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges | Approval for the three independent Club initial-charge and monthly-subscription cases, from DAVID. MERCHANT SIDE supplies authorized approval and confirms the card contract in Sitting C. | DAVID records approval by tier in the internal QA channel. Payment data enters the hosted fields directly. | Internal test plan and the existing local Store membership checkout cases. | Recurring first charge. ENGINEER verifies distinct first-transaction and subscription references, tier amounts, due dates and disabled Club access. |
| Linked Club renewal | Approval for the test-only linked renewal across the three rehearsed Club tiers, from DAVID, using the permitted merchant-side method in Sitting C. | DAVID records the case name and approval in the internal QA channel. Authorized account operator uses the merchant-approved route. | Internal test plan and authorized NMI sandbox renewal operation and record lookup. | Renewal. ENGINEER executes or observes the method and reconciles the returned event or record to the initial checkout and subscription for each tested tier. |
| Tampered client price | Approval for the existing server-priced validation regression, from DAVID. | DAVID records case approval in the internal QA channel. No payment data is required for this check. | The existing local Store transaction test harness sends the malformed request to `handleStorePreview` and observes request validation. | Activation gate. ENGINEER repeats the rejection with sandbox configured and verifies no dispatch and no order claim. |
| Decline and ambiguous/failure | Approval for the separate account-supported provider decline and uncertain or failure cases, from DAVID. MERCHANT SIDE supplies the accepted methods from the first row. | DAVID records approval by case name in the internal QA channel. The authorized operator applies the approved account mechanism and uses hosted fields directly. | Existing local checkout failure message and ledger outcome observation. | Confirmation and orders. ENGINEER verifies the buyer-facing failure or reconciliation state, no paid order, no subscription and no Club access. |
| Duplicate submission | Approval for the existing same-checkout replay case, from DAVID. | DAVID records approval in the internal QA channel. The engineer uses the approved sandbox case in the isolated harness. | Existing local Store POST, using the original `requestId` and ledger key. | Orders and recurring first charge. ENGINEER verifies one provider test transaction, one order and one subscription where applicable across same-checkout replay. |

## C. Linked renewal method

The provider's standard sandbox Recurring Module does not dispatch scheduled charges, per the Round 10 input record. The merchant side supplies an authorized test-only operation or observation method that yields an independently referenced renewal record. Record the method name, authorized actor, retrieval mechanism and expected linkage fields. The engineer captures correlation from the genuine test run and verifies the same original order and subscription, a distinct provider renewal reference, the expected amount and resulting status. Schedule creation alone proves schedule setup. A rehearsal produces fixture evidence only. [R10-1 input record][r10-inputs] · [Round 9 executed checkout][r9-checkout] · [NMI recurring guide][recurring]

| Exact field or operational input | Value kind and source | Owner and route | Exact destination | Stop-table proof unblocked and engineer's next action |
| --- | --- | --- | --- | --- |
| Card-hosted-fields support for the subscription registration up-front sale and response contract | Account-specific support decision for the current subscription request using `type`, `amount`, `plan_amount`, `month_frequency`, `day_of_month` and `start_date`. The contract must support separate first transaction and subscription references. MERCHANT SIDE confirms. | MERCHANT SIDE confirms through the approved merchant channel. Retain a capability/method decision only. | Authorized NMI sandbox subscription endpoint and the account's supported card-hosted-field workflow. These request fields are supplied by the engineer's code from the priced cart and schedule. | Recurring first charge. ENGINEER verifies the current contract with all three tiers and captures the returned test references. |
| Authorized linked-renewal operation or observation plus lookup | Test-only operation that can cause or expose a provider renewal and an authenticated subscription/transaction retrieval path, supplied by MERCHANT SIDE. | MERCHANT SIDE names the supported operation, the actor authorized to do it, and the lookup/report feature. DAVID handles any secure access through the approved account route. | Authorized NMI sandbox account and authenticated subscription/transaction report or lookup. The current application has no dashboard field or environment field for a recurring scheduler or renewal method. | Renewal. ENGINEER executes or observes the approved operation, then reconciles the returned test record. If the merchant-side method supports schedule creation only, ENGINEER records the exact stop and scopes an authorized alternative. |
| Original order and subscription linkage | Runtime data generated by the application's initial test checkout and the provider. Exact application fields are `order.id`, `order.payment.reference`, `order.subscription.id`, `order.subscription.monthlyCents` and `order.subscription.nextBillingDate`. The initial provider response references are `transaction_id` and `id` for the recurring response. | ENGINEER records sanitized correlations from the authorized test run. The authorized operator retrieves provider-side test records using the approved account route. | The isolated local order ledger and the authorized merchant-side lookup path. The request tag for the original order is `order_details.order_id`. | Renewal. ENGINEER matches the provider's linked renewal subscription to the original subscription and local order, compares the distinct provider renewal transaction reference, test status, amount and timing, and verifies Club access stays disabled. |
| Provider renewal record's distinct reference, subscription link, amount, status and time | Fields returned by the authorized operation from MERCHANT SIDE. The exact provider field names depend on that operation. R10 documentation and R10-1 code establish no response schema or recurring event endpoint for this renewal. | MERCHANT SIDE identifies the applicable lookup contract. ENGINEER uses the authorized retrieval route and stores sanitized evidence. | Authorized subscription/transaction lookup or authenticated account report plus the test run's reconciliation evidence. | Renewal. ENGINEER records the evidence and the observed lookup field names, and verifies that the reference differs from the first charge and maps to the same subscription and original local order. |

R11-5 owns exercising the engineer-side chain and the linked-renewal mechanics within the loopback fixture. The remaining merchant-side requirement is the approved real NMI **test-only** method that gives independent renewal evidence for the original subscription and order. Provider-backed confirmation remains gated pending the three sittings. [Subscription request and response contract][nmi-request] · [Local ledger fields][ledger] · [R11-1 foundation][foundation]

## Reconciliation and rerun order

Round 9's authorized sandbox account and keys map to Sitting A's authorization and three `DC_NMI_SANDBOX_*` fields. Its approval/decline/failure scenario remainder maps to Sitting B. Recurring test capability maps to Sitting A's authorization and Sitting C's card first-charge capability and linked renewal operation with retrieval. One merchant-supplied account and one secure entry cover every provider-backed test case. [Round 9 executed checkout][r9-checkout] · [R10-1 input record][r10-inputs]

The gift-box shipping field `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` is DAVID-owned, separate and visibly unset. A Gift Box quote remains pending until David supplies an independent rate or authorizes an isolated test quote. The shirt fields `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` also require a separate authorized quote for those two test variants. These R10-listed merchandise prerequisites stay outside this payment pack. The book quotes are already configured. David's signed-in Club test and his merge word are PR #2 release decisions. [R10-1 input record][r10-inputs] · [R11-1 foundation][foundation]

1. ENGINEER verifies configured `sandbox` catalogue mode on the same normal local Store route, loads the hosted fields and runs the test-only one-time purchases. Start with the two book formats and then run Gift Box and both shirts once their independent quotes are approved. Record sanitized browser, order and authorized provider evidence.
2. ENGINEER runs each Club first charge and records the original order, first transaction and monthly subscription references. Execute or observe the approved provider renewal method and reconcile the returned distinct tests to the original order and subscription. Carry any exact stop forward.
3. ENGINEER runs the configured sandbox safety cases in order, including client price rejection before dispatch, the approved decline and uncertain outcome with no paid order or Club access, and duplicate submission with one transaction, one order and one subscription where applicable. Quote the executed results.
4. ENGINEER compiles the post-credential test-mode verification. Keep the production sequence below separate.

## Production sequence

1. MERCHANT SIDE establishes the separate production Dustin Courageous LLC merchant account and VAR under Eagle Vision Payments. The sandbox record identifies no production VAR field.
2. DAVID enters `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY` and `DC_NMI_PUBLIC_TOKENIZATION_KEY` through the approved production Functions secret mechanism when that runtime is ready.
3. ENGINEER verifies the production caller, durable order recovery and reconciliation, physical fulfillment and payment-to-Club entitlements. The Round 10 foundation identifies those as engineering remainders. Authorized sandbox proof follows its independent sequence above.
4. DAVID gives the separate live-switch word for `DC_NMI_LIVE` **last**, after reviewing the test-mode proof, production merchant setup, secure entry and engineer's verification. [R10-1 input record][r10-inputs] · [R11-1 foundation][foundation]

[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/cfccc9e6b36c3cd189533b5c4f5edeb596219651/docs/launch/2026-11-29-round11-foundation.md
[r9-checkout]: https://github.com/eaglevisiondigital/dustincourageous/blob/b7fe41930c8759d68288cd5d8fb1c4818477d2f5/docs/launch/2026-11-29-round9-nmi-checkout.md
[r10-inputs]: https://github.com/eaglevisiondigital/dustincourageous/blob/0776495764b77126a65fdf1ac03ec0081103614c/docs/launch/2026-11-29-round10-nmi-inputs.md
[r10-checkout]: https://github.com/eaglevisiondigital/dustincourageous/blob/0776495764b77126a65fdf1ac03ec0081103614c/docs/launch/2026-11-29-round10-nmi-checkout.md
[nmi-gate]: https://github.com/eaglevisiondigital/dustincourageous/blob/0776495764b77126a65fdf1ac03ec0081103614c/scripts/store-functions/store-preview/nmi.mjs#L26-L42
[nmi-request]: https://github.com/eaglevisiondigital/dustincourageous/blob/0776495764b77126a65fdf1ac03ec0081103614c/scripts/store-functions/store-preview/nmi.mjs#L53-L106
[handler]: https://github.com/eaglevisiondigital/dustincourageous/blob/0776495764b77126a65fdf1ac03ec0081103614c/scripts/store-functions/store-preview/index.mjs#L8-L16
[ledger]: https://github.com/eaglevisiondigital/dustincourageous/blob/0776495764b77126a65fdf1ac03ec0081103614c/scripts/store-functions/store-preview/synthetic-payment.mjs#L74-L97
[recurring]: https://docs.nmi.com/docs/recurring-transactions#overview
````

</details>

<details>
<summary>R11-2 Club and Store report, including engineering reruns, old and current mirror text and exact outcomes</summary>

````text
# R11-2 Club and Store draft close

Working repository `eaglevisiondigital/dustincourageous`. Remote `https://github.com/eaglevisiondigital/dustincourageous.git`.

## Exact candidates and foundation

GitHub returned PR #2 open, draft and unmerged, with `handoff/02-club-merge-readiness` at `4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5`. PR #3 was open, draft and unmerged, with `work/dustin-store-preview` at `02c141852c5d71665feffe0e977dd1546efb9b42`. The Round 10 source tested for each draft is the exact head above. Round 10 R10-2 evidence at `4a99cb6` includes the previously shipped David test package and authenticated placement results. R11-1's foundation resolves `9aa30f4` as the stale Store baseline and `02c1418` as its one-commit successor and the actual PR #3 head. Both drafts retain their opening heads. The handoff branch carries the new verification evidence. [PR #2](https://github.com/eaglevisiondigital/dustincourageous/pull/2) · [PR #3](https://github.com/eaglevisiondigital/dustincourageous/pull/3) · [R11-1 foundation](https://github.com/eaglevisiondigital/dustincourageous/blob/cfccc9e6b36c3cd189533b5c4f5edeb596219651/docs/launch/2026-11-29-round11-foundation.md) · [R10-2](../round10-r10-2/README.md)

## PR #2 Club candidate

**David test package.** `git show 4a99cb6:docs/audits/round6-r6-2/DAVID_TEST.md` read back the already-committed brief. Its last edit is `23cfb325beee94ddb90cc1ded156c73e029ee9c4`. The package starts with “Open draft PR #2 in your signed-in browser and note the full head SHA from its latest commit.” It checks the deploy identity before entry, gives the existing adult-account and Family PIN path, and supplies an exact-PR-head local fallback. The numbered walk covers Adventure Home, Bible Basecamp, My Books, Activities Center, Scripture Scramble, Picture Puzzle, Trophy Room and Family Hub. The final step covers the monthly tier cards, populated cart and Orders & fulfillment. It asks for the tested URL/SHA, browsers and one pass/note line per surface. The fresh local synthetic fixture exercised the walkthrough's engineering checks. [Test package on the draft](https://github.com/eaglevisiondigital/dustincourageous/blob/4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5/docs/audits/round6-r6-2/DAVID_TEST.md)

**Build and app suite.** Node `v24.22.3` ran locked `npm ci --ignore-scripts`, typecheck and Vite production build, the full app suite, and the CI Edge Function syntax command. The exact-head GitHub Actions build also completed successfully. [Build output](club-build.log) · [App tests](club-test.log) · [GitHub build job](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46318139084/job/141519746888)

```text
ℹ tests 348
ℹ pass 348
ℹ fail 0
ℹ skipped 0
Edge Function syntax check exited 0
```

**Authenticated placements and shell.** The committed R8-3 Chromium harness and Round 9 placement patch ran afresh against a local production Vite build and a synthetic adult and household. They exercised the normal Club cart, unverified canceled-checkout return and Orders & fulfillment and confirmed that Club checkout was disabled. Each placement rendered the verbatim locked text. The navy game checks asserted both computed gradients, border and text colors, tile interactions and picture swapping. The fixture also confirmed the selected child, book steps and adjacent Club surfaces. This evidence uses a synthetic browser session. David's signed-in acceptance uses his own account. [Browser output](browser.log) · [Styles and geometry](browser-summary.json)

```text
desktop: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-320: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-390: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-430: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
```

| Club surface | Desktop | 390 px |
| --- | --- | --- |
| Membership & Settings | [Tier cards](screenshots/desktop-membership-tiers.jpg) | [Tier cards](screenshots/phone-390-membership-tiers.jpg) |
| Populated cart | [Policy](screenshots/desktop-club-cart.jpg) | [Policy](screenshots/phone-390-club-cart.jpg) |
| Canceled checkout return | [Policy](screenshots/desktop-club-return-status.jpg) | [Policy](screenshots/phone-390-club-return-status.jpg) |
| Orders & fulfillment | [Policy](screenshots/desktop-club-order-history.jpg) | [Policy](screenshots/phone-390-club-order-history.jpg) |
| Scripture Scramble | [Navy panel](screenshots/desktop-game-scramble.jpg) | [Navy panel](screenshots/phone-390-game-scramble.jpg) |
| Picture Puzzle | [Navy panel](screenshots/desktop-game-puzzle.jpg) | [Navy panel](screenshots/phone-390-game-puzzle.jpg) |
| Adventure Home | [Desktop](screenshots/desktop-kid-home.jpg) | [Phone](screenshots/phone-390-kid-home.jpg) |

**Family Settings tiers and seller.** `club-app/src/components/FamilySettings.tsx:8` and Store's `scripts/store-functions/store-preview/store.mjs:1` load `shared/club-membership-tiers.json`. The shared catalog in both checkouts returned SHA-256 `8dabea2fe220203d9d2bc42b9aa1eea6bca44781746a83055c2bf6ab494d0841` for the catalog. Both surfaces showed the same names, prices and monthly terms on desktop and at 390 px. The Club card showed “Paid enrollment is not open yet. Offered by Dustin Courageous LLC, DBA Dustin Courageous.” and contained no paid enrollment button. [Club capture output](browser.log) · [Store capture output](store-spot.log) · [Desktop Store tiers](screenshots/store-1440-tiers.png) · [Phone Store tiers](screenshots/store-390-tiers.png)

```text
Child | $9.99 / month
Family | $19.99 / month
Ministry or homeschool | $49.00 / month
```

**Netlify production hold.** The official `@netlify/config@25.7.0` resolver selected the package configuration and independently verified the package path and the isolated root fallback. The two production commands ran on all Club resolution paths. Every run returned the skip/build exit pair `[0,1]` (`exit 0` skips normal builds, `exit 1` stops builds triggered by hooks). Deploy Preview and branch-deploy resolve `club-app/dist` with a 200 SPA fallback. The exact marketing main `57b37be469569b909095172de0cd5bc392a755b8` resolves publication to `.` with `node scripts/social-preview.cjs`. Netlify confirms the production deploy `6aa23a457443fc00089deafe` is ready on that main commit with `available_functions=[]`. Direct requests to both deployed preview aliases received `curl: (56) CONNECT tunnel failed, response 403` from this environment. The Club package has the exact Git fallback for that condition. [Resolver output](netlify.log) · [Production deploy](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe)

**Isolated restore.** The deterministic recovery source generated 121 tables, 25 views and 219 functions with no Git diff. Pinned Supabase CLI `2.118.0` ran against the disposable `dc-recovery-isolated` project. Public ECR pulls returned `Forbidden`. The CLI’s official GHCR fallback supplied the pinned images. The local SQL suites, concurrency checks, Auth/PostgREST checks and post-fixture catalog verification then passed. GitHub Actions corroborates these results on the same PR head. The quoted recovery record excludes local service credentials and connection strings. [Executed restore and teardown](restore.log) · [Exact-head CI recovery job](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46318139084/job/141519747193)

```text
PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification
PASS: 94 Auth/PostgREST checks; synthetic data remains only in disposable container for teardown
Catalog, security invariants and paused schedule verification passed
```

**PR #2 close.** DAVID-TEST-READY at `4a99cb6`. David runs his signed-in test on that candidate and gives his merge word separately. The draft stays held.

## PR #3 Store preview

**Locked returns.** The mirror correction already landed at `02c1418`, carried from `168f293a74fee805e4b9fc0f245a2eccaefc502e`. In `dustin-courageous-netlify/shipping-returns.html:6`, the predecessor `9aa30f4` read “Shipping and return details will be published before direct website orders open. Until then, book purchases may be fulfilled through third-party retailers or publishing platforms under their applicable shipping and return policies.” The actual PR #3 head reads “All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.” The same text was verified at the root `shipping-returns.html:7`, policy source `scripts/store-functions/store-preview/returns-policy.cjs:1`, built Store policy page, API `policy.returns`, checkout review and gated receipt. The saved order records carry it in `returnsPolicy`. The quoted per-point readback and a fresh local browser run are linked. [Mirror commit](https://github.com/eaglevisiondigital/dustincourageous/commit/02c141852c5d71665feffe0e977dd1546efb9b42) · [Verbatim output by point](store-spot.log) · [Browser run](store-browser.log) · [Synthetic order records](store-orders)

**Executed checks.** Node `v24.22.3` installed locked dependencies and ran the official Store preview build and the entire draft suite. The separately gated Store successor carried the historical 29/29 suite. PR #3's actual head carries 28 tests, all passing. The same-head GitHub Actions Store evidence workflow completed successfully and the Netlify commit status returned `success` for the [Store preview](https://deploy-preview-3--dustincourageous.netlify.app/store-preview/). The fresh browser run used the exact local build, the normal preview handler and an isolated in-memory order store. All eight SKUs returned HTTP 201 then HTTP 200 on replay with the same record, disabled fulfillment, a disabled Pay action and zero charge. The 390 px Gift Box review fit at 390 px and showed its shipping rate pending. The API returned 799 and 1499 cents for standard and priority Book One shipping and null for the Gift Box. [Store suite](store-test.log) · [Build](store-build.log) · [GitHub job](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46317589762/job/141517941062) · [Per-SKU index](store-walkthrough.json) · [390 px Gift Box review](screenshots/store-phone-390-gift-review.png) · [Gift Box gated receipt](screenshots/store-gift-gated.png)

```text
ℹ tests 28
ℹ pass 28
ℹ fail 0
ℹ skipped 0
Shipping | {"bookStandardPerBookCents":799,"bookPriorityPerBookCents":1499,"giftBoxPerBoxCents":null,"other":null}
```

**Checkout seam.** R11-1’s pack and R11-5’s local sandbox work own provider activation. R11-5 identified `42ad1527f023ad1a0a7d61527d919034b11f4545` as its tested successor of `02c1418` and reported 29/29 there. The Club session fixture and original Store preview runs used their official draft heads. [R11-1 foundation](https://github.com/eaglevisiondigital/dustincourageous/blob/cfccc9e6b36c3cd189533b5c4f5edeb596219651/docs/launch/2026-11-29-round11-foundation.md) · [R11-5 rehearsal record](https://github.com/eaglevisiondigital/dustincourageous/blob/a4b030a4efe955cda803925db7fef792f9a77d03/docs/launch/2026-11-29-round11-nmi-rehearsal.md)

**PR #3 close.** David can open the Store preview to walk the synthetic catalog, cart, review and gated confirmation with the approved policy. The named remaining steps are David's Gift Box shipping ruling and the provider-backed activation proof on the activation line. The site cannot take a payment.
````

</details>

<details>
<summary>R11-2 per-insertion Store read-back and authenticated Club output excerpts</summary>

````text
shipping-returns.html | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.
dustin-courageous-netlify/shipping-returns.html | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.
scripts/store-functions/store-preview/returns-policy.cjs | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.
store-preview-dist/store-preview/policy.html | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.
GET /api/store-preview policy.returns | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.
Shipping | {"bookStandardPerBookCents":799,"bookPriorityPerBookCents":1499,"giftBoxPerBoxCents":null,"other":null}
Store 1440px | Child | $9.99 / month
Store 1440px | Family | $19.99 / month
Store 1440px | Ministry or homeschool | $49.00 / month
Store 1440px seller | Dustin Courageous LLC, DBA Dustin Courageous
Store checkout review | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.
Store gated receipt | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.
Store 390px | Child | $9.99 / month
Store 390px | Family | $19.99 / month
Store 390px | Ministry or homeschool | $49.00 / month
Store 390px seller | Dustin Courageous LLC, DBA Dustin Courageous

desktop PASS Family Settings | Child | $9.99 / month
desktop PASS Family Settings | Family | $19.99 / month
desktop PASS Family Settings | Ministry or homeschool | $49.00 / month
desktop PASS club-order-history | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.
desktop PASS club-cart | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.
desktop PASS Club checkout disabled
desktop PASS club-return-status | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.
phone-390 PASS Family Settings | Child | $9.99 / month
phone-390 PASS Family Settings | Family | $19.99 / month
phone-390 PASS Family Settings | Ministry or homeschool | $49.00 / month
phone-390 PASS club-order-history | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.
phone-390 PASS club-cart | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.
phone-390 PASS Club checkout disabled
phone-390 PASS club-return-status | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.
````

</details>

<details>
<summary>R11-3 checkpoint field read-back, inventory and deadline actions</summary>

````text
## Round 11 checkpoint verification

**VERIFIED-ARMED.** The Round 10 task `6b0ca546` finish excerpt in the Round 11 bundle says Book One items were not found and the physical count remained blank. GitHub established the checkpoint in this same file at commit `dccf732907f09fe5b402eaf8379a25bf2eb80511` on `round10/r10-3`. R10-5's Q2 intake independently identifies this path at commit `8dab810632bf5dfda17f29478198002527c24a84`. The read-back from `git ls-remote --heads origin` was:

```text
dccf732907f09fe5b402eaf8379a25bf2eb80511	refs/heads/round10/r10-3
```

| Canonical intake or checkpoint field | State on Round 10 head | State verified for Round 11 |
| --- | --- | --- |
| Confirmation source | Blank | Blank pending David's evidence |
| Confirmation date and time received, Central | Blank | Blank pending receipt |
| Edition or format | Blank | Blank pending match against supplied evidence |
| Count ordered | Blank | Blank pending confirmed order |
| Count shipped | Blank | Blank pending confirmed shipment |
| Expected or actual delivery date | Blank | Blank pending supplied delivery evidence |
| Count physically confirmed | Blank | Blank pending David's physical receipt confirmation |
| Evidence filing location and reference | Blank | Blank pending filing of supplied evidence |
| Status or flag | Blank | Blank pending the checkpoint outcome |
| Date and time checked, Central | Blank | Blank pending the end-of-day check |
| Missing evidence or confirmed shortfall | Blank | Blank pending the end-of-day check |
| Follow-up owner | Blank | Blank pending the outcome. David owns missing Q2 evidence and physical count confirmation. |

**Book One items not found. Physical count blank.** The Round 11 scan of attachments, library files, downloads and scratch found only the engineer bundle. All three Q2 items await David as supply becomes available: the Book One ASIN/Amazon URL, KDP Bookshelf screenshots, and the 100-copy order and shipment confirmation. The physical count stays blank by design until David confirms the number in hand. An order, a dispatch notice or an estimated delivery date establishes only that stage.

```text
$ find /workspace/attachments /workspace/library-files /workspace/shared/downloads /workspace/scratch -type f -printf '%f\n' | sort
engineer-bundle-dustin-round11-20261129.md
```

R11-1 established PR #3 as `work/dustin-store-preview` at `02c141852c5d71665feffe0e977dd1546efb9b42` at intake and showed `9aa30f4` as its direct ancestor. The shipping module is byte-identical across those commits. The current Store source still reads `51:    if (group === 'Book One') article.dataset.amazonUrl = '';`. A Node assertion check on the resolved head's `scripts/store-functions/store-preview/shipping.mjs` with an empty shipping configuration returned:

```text
PASS STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS unset -> giftBoxPerBoxCents=null
PASS gift-box-only cart -> box=null; total=null; status=pending_approval
PASS standard mixed cart -> book=799; box=null; total=null; status=pending_approval
PASS priority mixed cart -> book=1499; box=null; total=null; status=pending_approval
```

`STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` remains visibly unset in the shipping quote. David owns the rate. Gift-box checkout holds at the shipping quote until that field is set. Book shipping retains its own $7.99 standard per book and $14.99 priority for one book, with the gift-box amount and the mixed-cart total pending.

- **If confirmation arrives by 11:59 p.m. Central on Thursday, December 3, 2026**, David provides the 100-copy order and shipment evidence and confirms physical receipt. The engineer reconciles the edition and counts, files the supplied evidence and enters the confirmation source, Central date and time received, edition or format, order count, shipment count, delivery date, physically confirmed count and evidence filing reference in the canonical table below. A confirmed physical count of at least 100 clears the stock claim and the inventory hold on dependent fulfillment promises.
- **If confirmation is still missing at the deadline**, the engineer logs **Book One inventory unconfirmed**, the check's Central date and time, the missing evidence and David as follow-up owner. David still owes the order and shipment confirmation and physical receipt confirmation. If evidence instead verifies receipt of fewer than 100 books, the engineer logs **Book One inventory shortfall** with the confirmed count and shortfall. The 100-copy on-hand claim and dependent fulfillment promises stay gated in either case.

Checkout activation follows its separate sequence of merchant account and VAR setup, secure credential entry from the activation input pack, engineer test-mode verification and David's live-switch word last. If merchant and VAR setup slips past Wednesday, December 2, the rest of the week's gated Store evidence, draft Club testing support, intake of supplied Q2 evidence and launch records continue. Live payment activation carries forward.
````

</details>

<details>
<summary>R11-4 launch-gate inventory, every verdict and owner</summary>

````text
# Round 11 launch gate inventory

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git`.

Production serves the marketing site from `main` at `57b37be469569b909095172de0cd5bc392a755b8`. Both pull requests remain open drafts. The Round 11 candidates remain unmerged and unpublished to production. **The site cannot take a payment.** [Current Netlify production deploy][production] · [PR #2][pr2] · [PR #3][pr3]

**NOT READY FOR PRODUCTION.**

## Sandbox proof and inputs

The Round 10 stop table closed four steps as ENGINEER-CLOSED and left seven as DAVID-INPUT. R11-5's final successor at `42ad1527f023ad1a0a7d61527d919034b11f4545` ran the default Store caller and account adapter against loopback for two book and three Club variants. The Gift Box and both shirt variants stopped before the adapter because their quotes are unset. Their separate synthetic receipts left shipping pending. R11-5 recorded `29` tests, `29` pass, `0` fail, three linked fixture renewals, and `actual NMI calls=0`. **NMI test-mode proof remains PACK-GATED.** [R11-1 foundation][foundation] · [R11-5 activation evidence][rehearsal]

| Gate | Verdict | Owner | Next action and evidence |
| --- | --- | --- | --- |
| Server-priced cart · ENGINEER-CLOSED and REHEARSED | READY | ENGINEER | Retain server catalog pricing and the eight reviewed SKU variants. [R11-1 stop table][foundation] · [R11-5 rehearsal][rehearsal] |
| Checkout review and submit · ENGINEER-CLOSED and REHEARSED | READY | ENGINEER | Retain the regular Store checkout review and POST route. Chromium reached the default Store Function, received 201 on each of five eligible initial submissions and 422 on the three unset quote variants. [R11-5 rehearsal][rehearsal] |
| Isolated test-account gate · ENGINEER-CLOSED and CODE-VERIFIED | READY | ENGINEER | Retain the hard account configuration gate, fixture isolation and separate production guard. After secure account entry, enable `DC_NMI_SANDBOX_ENABLED` in the same isolated local process and verify the dev context and loopback hostname guard. The pre-input run returned 503 `sandbox_configuration_missing`. [R11-1 stop table][foundation] · [R11-5 rehearsal][rehearsal] |
| Sandbox runtime caller · ENGINEER-CLOSED and REHEARSED | READY | ENGINEER | Preserve the Store successor's default Function path through the authenticated adapter seam. Run the provider-backed test from that candidate after the inputs land. [R11-5 caller walk and rehearsal][rehearsal] |
| Account adapter invocation against NMI · DAVID-INPUT / PACK-GATED | NOT READY | DAVID | Securely enter the three account-matched sandbox fields in the pack so engineering can execute the configured invocation. [R11-1 activation pack][pack] · [R11-5 caller walk][rehearsal] |
| Real NMI test endpoint · DAVID-INPUT / PACK-GATED | NOT READY | ENGINEER | Verify the fixed sandbox endpoint, authentication and returned status on the normal caller after account setup, secure entry and scenario approval. The endpoint construction and response path were code-checked. [R11-5 caller walk][rehearsal] |
| Hosted-field token issuance and forwarding · DAVID-INPUT / PACK-GATED | NOT READY | DAVID | Enter the account-matched `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` with the sandbox account fields. Engineering then verifies the hosted-field callback and checkout token forwarding. [R11-1 activation pack][pack] · [R11-5 rehearsal][rehearsal] |
| Order record · DAVID-INPUT / PACK-GATED | NOT READY | ENGINEER | Verify an approved NMI test transaction yields a matching sandbox order record. Each eligible loopback replay preserved one order. [R11-5 rehearsal][rehearsal] |
| Buyer confirmation · DAVID-INPUT / PACK-GATED | NOT READY | ENGINEER | Verify the buyer-facing success and failure states against authorized provider outcomes. The loopback check yielded a sandbox receipt for each approved account-path fixture. [R11-5 rehearsal][rehearsal] |
| Club recurring first charge · DAVID-INPUT / PACK-GATED | NOT READY | ENGINEER | After merchant-side capability confirmation, run the account-backed first charge for each tier and record its distinct test transaction and subscription linkage. The three initial-charge fixture paths were rehearsed. [R11-1 activation pack][pack] · [R11-5 rehearsal][rehearsal] |
| Club linked test renewal · DAVID-INPUT / PACK-GATED | NOT READY | MERCHANT SIDE | Supply a permitted, non-live way to produce or observe a real renewal tied to the original subscription. R11-5 linked three fixture renewals to their original subscription and checkout. [R11-1 activation pack][pack] · [R11-5 rehearsal][rehearsal] |
| Client-supplied price rejection · REHEARSED | READY | ENGINEER | Preserve rejection before dispatch and rerun on the configured test path. The default Function returned HTTP 400. [R11-5 safety output][rehearsal] |
| Decline, ambiguous result and duplicate submission · PACK-GATED | NOT READY | ENGINEER | Run the authorized provider-backed safety cases. R11-5 rehearsed HTTP 402 decline, HTTP 409 ambiguous failure, zero paid or access grants on failure, and replay HTTP 200 with one dispatch. [R11-5 safety output][rehearsal] |

### Activation Input Pack · one short session for David

Each sitting takes minutes once its source provides the required inputs. DAVID enters account fields himself through the approved masked prompt or local secrets store into the isolated Netlify Dev Functions process for the sandbox Store caller. The merchant side supplies account capability and case methods through the authorized account channel. [R11-1 field-level pack][pack]

| Sitting and input | Verdict | Owner | Secure destination and next action |
| --- | --- | --- | --- |
| A. Authorized sandbox Sale and recurring capability | NOT READY | MERCHANT SIDE | Supply the authorized NMI test account and its matched sandbox fields. Confirm Sale and recurring capability in the authorized NMI account and merchant portal. [R11-1 pack][pack] |
| A. `DC_NMI_SANDBOX_MERCHANT_ID` | NOT READY | DAVID | Enter it in the isolated Netlify Dev Functions environment for the gated Store caller. [R11-1 pack][pack] |
| A. `DC_NMI_SANDBOX_PRIVATE_API_KEY` | NOT READY | DAVID | Enter it in the same Functions environment for server-side adapter authentication. [R11-1 pack][pack] |
| A. `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | NOT READY | DAVID | Enter it in the same Functions environment for the gateway's test hosted-field configuration. [R11-1 pack][pack] |
| B. Sandbox approval, decline and ambiguous/failure scenario methods | NOT READY | MERCHANT SIDE | Confirm the supported methods at the server-set prices for the authorized sandbox account controls and Store Checkout hosted fields. The Store POST receives `paymentToken`. [R11-1 pack][pack] |
| B. `BOOK1-PB`, `BOOK1-HC` | NOT READY | DAVID | Record both book approvals in the internal QA plan for the existing local book checkout. [R11-1 pack][pack] |
| B. `GIFT-BOX` | NOT READY | DAVID | Record the Gift Box case approval in the internal QA plan for the existing local Gift Box checkout, once its separate quote is authorized. [R11-1 pack][pack] |
| B. `SHIRT-KIDS`, `SHIRT-ADULT` | NOT READY | DAVID | Record both shirt case approvals in the internal QA plan for the existing local shirt checkouts, once their separate quote is authorized. [R11-1 pack][pack] |
| B. `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges | NOT READY | DAVID | Record initial-charge approvals by tier in the internal QA plan for the local membership checkout cases. [R11-1 pack][pack] |
| B. Linked Club renewal | NOT READY | DAVID | Record the case approval in the internal QA plan for the authorized NMI sandbox renewal operation and lookup. [R11-1 pack][pack] |
| B. Client price validation | NOT READY | DAVID | Record case approval in the internal QA plan for the existing local Store validation regression. [R11-1 pack][pack] |
| B. Decline and ambiguous/failure | NOT READY | DAVID | Record the two case approvals in the internal QA plan for local checkout failure and ledger outcomes. [R11-1 pack][pack] |
| B. Duplicate submission | NOT READY | DAVID | Record case approval in the internal QA plan for the local Store POST replay. [R11-1 pack][pack] |
| C. Card-hosted-fields initial sale and response contract | NOT READY | MERCHANT SIDE | Confirm the supported contract for `type`, `amount`, `plan_amount`, `month_frequency`, `day_of_month` and `start_date` at the authorized NMI sandbox subscription endpoint. [R11-1 pack][pack] |
| C. Authorized linked-renewal operation or observation and lookup | NOT READY | MERCHANT SIDE | Name the permitted test-only operation, authorized actor and report or lookup destination within the authorized sandbox. [R11-1 pack][pack] |
| C. Provider renewal record fields | NOT READY | MERCHANT SIDE | Identify the exact distinct renewal reference, subscription linkage, amount, status and time fields in the authorized subscription/transaction lookup or authenticated account report. Field names depend on the supported method. [R11-1 pack][pack] |
| C. Secure access for authorized renewal operation, if required | NOT READY | DAVID | If the approved method requires secure access, handle it through the authorized NMI account route and keep it within the approved method's destination. [R11-1 pack][pack] |
| C. Original order and subscription linkage | NOT READY | ENGINEER | Reconcile `order.id`, `order.payment.reference`, `order.subscription.id`, `order.subscription.monthlyCents` and `order.subscription.nextBillingDate` in the isolated ledger, and `transaction_id`, `id` and `order_details.order_id` in the authorized test correlation. [R11-1 pack][pack] · [R11-5 linked-renewal evidence][rehearsal] |

When these inputs are in place, engineering verifies the configured route, executes the one-time product cases and the three Club first charges, reconciles the linked renewals, and runs the safety cases and post-credential verification. The two book cases are REHEARSED → PACK-GATED. Gift Box and the two shirts are PACK-GATED + DAVID SHIPPING. R11-5 reported zero payment-pack supplements. [R11-1 pack][pack] · [R11-5 one-pass record][rehearsal]

## Club and Store drafts

| Gate | Verdict | Owner | Next action and evidence |
| --- | --- | --- | --- |
| Production marketing publish and draft protections | READY | ENGINEER | Keep production on the marketing site and keep the Club and Store candidates in draft. [Production deploy][production] · [PR #2][pr2] · [PR #3][pr3] |
| PR #2 Club candidate and David test package | READY | ENGINEER | Keep exact draft head `4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5` DAVID-TEST-READY. R11-2 read the package back on that head and ran the app suite with `348` tests and `0` failures. Its exact-head hosted build succeeded. The engineer's direct preview probe returned tunnel HTTP 403, so the browser walkthrough used the package's exact-head local route. [R11-2 Club proof][club] · [David's test package][david] |
| Club isolated restore | READY | ENGINEER | Retain the confirmed recovery configuration and pinned images. R11-2's fresh local rerun passed 14 SQL suites, 94 Auth/PostgREST checks, post-test catalog, security and paused-schedule verification, and disposable-instance teardown. The exact-head hosted restore succeeded. [R11-2 restore proof][club] |
| David's signed-in Club test | NOT READY | DAVID | Open PR #2 and its exact-head Deploy Preview. Check the candidate SHA, sign in with the existing adult account and Family PIN, and return a pass or note for each walkthrough surface. [David's test package][david] · [PR #2][pr2] |
| David's Club merge word | NOT READY | DAVID | Give the merge word after accepting the signed-in test results. [David's test package][david] · [PR #2][pr2] |
| Club authenticated placements | READY | ENGINEER | Retain populated cart, Orders & fulfillment, and checkout return-status placements. R11-2's isolated signed-in fixture verified the exact policy and the disabled checkout control on desktop and 320, 390 and 430 px. [R11-2 browser proof][club] |
| Club mobile shell | READY | ENGINEER | Retain the verified shell. R11-2 measured 38 surfaces at each viewport with zero document overflow at 320, 390 and 430 px. [R11-2 browser proof][club] |
| Family Settings and Store membership tiers | READY | ENGINEER | Retain `shared/club-membership-tiers.json` for Child $9.99, Family $19.99 and Ministry or homeschool $49.00 per month. R11-2 checked the Club on desktop and three phone widths, and the Store on desktop and 390 px. Paid Club enrollment remains unavailable. [R11-2 screenshots and Store proof][club] |
| PR #3 Store preview | READY | ENGINEER | Keep the synthetic, gated preview at `02c141852c5d71665feffe0e977dd1546efb9b42`. R11-2 reported `28` tests, `28` pass, `0` fail and eight isolated browser saves returning 201 then 200 with zero charge, Pay disabled and fulfillment disabled. The hosted status was success. The Gift Box rate and provider-backed proof remain separately gated. [R11-2 Store proof][club] |
| PR #3 legacy returns mirror | READY | ENGINEER | Retain the one-file landing at `02c141852c5d71665feffe0e977dd1546efb9b42`. R11-2 read the exact locked text back in `dustin-courageous-netlify/shipping-returns.html`. [Legacy mirror commit][mirror] · [R11-2 Store proof][club] |
| Seller and launch merchandise price displays | READY | ENGINEER | Retain Dustin Courageous LLC, DBA Dustin Courageous, the $69.99 Gift Box plus shipping and handling, and T-shirts at $19.99 kids and $25 adult. R11-6 passed the seller and ruled Store displays. [R11-6 Store read-back][rulings] |
| Locked returns policy and insertion points | READY | ENGINEER | Keep the locked text at every current Store and Club insertion point, including the legacy mirror. [R11-6 per-item read-back][rulings] |
| TLC 2 navy game surfaces | READY | ENGINEER | Retain the approved navy Scripture Scramble and Picture Puzzle template and Activities Center layout. R11-6 asserted `linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57))` on both games at desktop and 390 px. [R11-6 screenshots and computed styles][rulings] |

The locked direct-order returns text is:

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

## Product and December 3 gates

| Gate | Verdict | Owner | Next action and evidence |
| --- | --- | --- | --- |
| December 3 checkpoint record | READY | ENGINEER | R11-3 returned `PASS checkpoint read-back: 8 blank intake fields and 4 blank checkpoint-log fields`. At 11:59 p.m. Central on Thursday, December 3, log the result and Central check time. Log **Book One inventory unconfirmed** if evidence or physical receipt is still missing, or **Book One inventory shortfall** with the confirmed count and shortage if the count is below 100. Enter the missing evidence and the follow-up owner. [R11-3 checkpoint][books] |
| 100 Book One copies physically on hand | NOT READY | DAVID | Supply the order and shipment evidence and confirm physical receipt and count. The checkpoint's physical count is blank. The hold applies only to on-hand claims and fulfillment promises. Checkout activation follows its separate sequence. [R11-3 checkpoint][books] |
| Book shipping configuration | READY | ENGINEER | Retain $7.99 standard per book and $14.99 priority for one book. The local shipping read returned `book=799` for standard and `book=1499` for priority. [R11-3 shipping check][books] |
| Gift Box shipping rate | NOT READY | DAVID | Rule the per-box rate for `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`. Gift Box checkout holds at the quote while this field is unset. A mixed cart retains configured book shipping and keeps the total pending. R11-3 returned `giftBoxPerBoxCents=null` and `status=pending_approval`. R11-5 observed HTTP 422 before adapter dispatch. [R11-3 shipping check][books] · [R11-5 rehearsal][rehearsal] |
| T-shirt shipping quote for checkout test | NOT READY | DAVID | Approve the shipping method and cents quote for `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` in the isolated Store runtime. These are merchandise settings. Without the fields both shirt variants stop at HTTP 422 before adapter dispatch. [R11-1 activation pack][pack] · [R11-5 rehearsal][rehearsal] |
| White T-shirt sample approval | NOT READY | DAVID | Approve the white T-shirt sample. The Round 11 charter carries the approval forward and the supplied-file scan found only the engineer bundle. [Sample approval carryover][shirt] · [Round 11 file scan][books] |
| Q2 Book One ASIN or Amazon URL | NOT READY | DAVID | Supply the verified Book One ASIN or Amazon listing URL when available. Q2 supply leaves checkout and the other launch work on their existing schedules. [R11-3 intake][books] |
| Q2 KDP Bookshelf screenshots | NOT READY | DAVID | Supply the Bookshelf screenshots when available for listing and print-configuration intake. Q2 supply leaves checkout and the other launch work on their existing schedules. [R11-3 intake][books] |
| Q2 100-copy order or shipment confirmation | NOT READY | DAVID | Supply the 100-copy confirmation when available for the canonical checkpoint. Physical receipt and count determine stock and fulfillment claims. Checkout activation can proceed through its separate gates. [R11-3 intake][books] |

If merchant account and VAR setup slips past Wednesday, December 2, continue gated Store verification, draft Club testing support and any available Q2 intake. Live activation carries forward. [R11-3 checkpoint][books]

## Production activation sequence

| Sequence | Verdict | Owner | Next action and evidence |
| --- | --- | --- | --- |
| 1. Dustin Courageous LLC merchant account and VAR | NOT READY | MERCHANT SIDE | Establish the merchant account and VAR under Eagle Vision Payments. [R11-1 activation pack][pack] |
| 2. Secure production credential entry | NOT READY | DAVID | When the guarded production runtime is ready and the merchant account is established, enter `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY` and `DC_NMI_PUBLIC_TOKENIZATION_KEY` through the approved production Functions secret mechanism. [R11-1 activation pack][pack] |
| 3. Engineer post-credential verification | NOT READY | ENGINEER | The next production checkout work item must implement and verify the missing production route, gate and entry point, durable order persistence and paid-state recovery, transaction reconciliation, physical fulfillment, and Club entitlement and renewal-event integration. R11-5 found the live adapter helper with no production runtime caller. Record configured sandbox proof and production integration evidence before requesting the release decision. [R11-1 activation pack][pack] · [R11-5 code verification][rehearsal] |
| 4. Live-switch word | NOT READY | DAVID | Give the explicit word for `DC_NMI_LIVE` after test-mode proof, merchant account and VAR setup, secure credential entry, and the engineer's verification. This is the last step. [R11-1 activation pack][pack] |

## Current production and pull request evidence

```text
57b37be469569b909095172de0cd5bc392a755b8    refs/heads/main
Netlify project current deploy 6aa23a457443fc00089deafe
Netlify deploy state=ready context=production branch=main commit_ref=57b37be469569b909095172de0cd5bc392a755b8 available_functions=[]
GitHub PR #2 state=open draft=true merged=false head=handoff/02-club-merge-readiness head_sha=4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5
GitHub PR #3 state=open draft=true merged=false head=work/dustin-store-preview head_sha=02c141852c5d71665feffe0e977dd1546efb9b42
```

[production]: https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe
[pr2]: https://github.com/eaglevisiondigital/dustincourageous/pull/2
[pr3]: https://github.com/eaglevisiondigital/dustincourageous/pull/3
[david]: https://github.com/eaglevisiondigital/dustincourageous/blob/4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5/docs/audits/round6-r6-2/DAVID_TEST.md
[mirror]: https://github.com/eaglevisiondigital/dustincourageous/commit/02c141852c5d71665feffe0e977dd1546efb9b42
[shirt]: https://github.com/eaglevisiondigital/dustincourageous/blob/92090cf360ed97d3236659b2f2f6b4adb35f6593/docs/audits/round7-r7-6/README.md#launch-gate-inventory
[books]: https://github.com/eaglevisiondigital/dustincourageous/blob/24bebec8d06ba6a219f8f4b33890420a8c30dd3e/docs/launch/2026-11-29-round7-book-one-checkpoint.md
[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/cfccc9e6b36c3cd189533b5c4f5edeb596219651/docs/launch/2026-11-29-round11-foundation.md
[pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/ad78566640e138f39024a417f14883fa6b38c4cb/docs/launch/2026-11-29-round11-activation-input-pack.md
[club]: https://github.com/eaglevisiondigital/dustincourageous/blob/3f9dedbee0e9280e0434e8b9ce6a010246689576/docs/audits/round11-r11-2/README.md
[rulings]: https://github.com/eaglevisiondigital/dustincourageous/blob/63d2253e4a18f82f73bb1fb8bbbb9931aec6fc68/docs/audits/round11-r11-6/RULINGS.md
[rehearsal]: https://github.com/eaglevisiondigital/dustincourageous/blob/a4b030a4efe955cda803925db7fef792f9a77d03/docs/launch/2026-11-29-round11-nmi-rehearsal.md
````

</details>

<details>
<summary>R11-5 per-product rehearsal, code verification and one-pass stop table</summary>

````text
# Round 11 checkout rehearsal and activation remainder

Repository `eaglevisiondigital/dustincourageous`. Remote `https://github.com/eaglevisiondigital/dustincourageous.git`.

**The site cannot take a payment. NMI test-mode proof remains open.**

Draft PR #3 starts at `02c141852c5d71665feffe0e977dd1546efb9b42` on `work/dustin-store-preview`. Its runtime calls only the synthetic adapter. R11-5 starts on that exact head, preserves its locked legacy mirror wording, and carries the existing R10-1 local sandbox code from `0776495764b77126a65fdf1ac03ec0081103614c` into successor `42ad1527f023ad1a0a7d61527d919034b11f4545` on `round11/r11-5`. The carried code includes the R10 server-side price validation, local-only account caller, hosted field callback and isolated Blob ledger. The Netlify configuration delta adds a local `[dev]` section. R11-5 leaves the PR #3 branch itself at the established baseline and reports its checkout landings for R11-2. No production route or live switch was added.

The starting steps came from [R10-1's current disposition](https://github.com/eaglevisiondigital/dustincourageous/blob/0776495764b77126a65fdf1ac03ec0081103614c/docs/launch/2026-11-29-round10-nmi-checkout.md#current-disposition-per-step). The first four rows were ENGINEER-CLOSED and the other seven were DAVID-INPUT. The later [R11-1 establishment](https://github.com/eaglevisiondigital/dustincourageous/blob/cfccc9e6b36c3cd189533b5c4f5edeb596219651/docs/launch/2026-11-29-round11-foundation.md) agrees on both caller boundaries. Cart, checkout, the gate and runtime caller are locally exercised. The following rehearsal adds local execution across the account adapter, mock endpoint, token callback, order, receipt, first charge and renewal. Those provider-dependent proof steps remain DAVID-INPUT.

## Executed loopback rehearsal

`npm ci --ignore-scripts --no-audit --no-fund` reported `added 52 packages in 1s` with its cache routed to the workspace. `npm test` reported `tests 29`, `pass 29`, `fail 0`. `node scripts/build-store-preview.cjs` exited 0. [Full unit output](../evidence/round11-checkout/unit-tests.txt)

Run the [rehearsal](../evidence/round11-checkout/rehearsal.mjs) from the repository root after building. Use a locally installed Playwright and Chromium, or set `STORE_REHEARSAL_PLAYWRIGHT` to an installed Playwright entry and `STORE_REHEARSAL_CHROMIUM` to a Chromium executable. The program serves the actual Store build and invokes the Function's default export. It exercises the real account adapter and Blob client. It emulates Netlify Dev context and conditional Blob storage locally, replaces the external hosted fields bundle with a browser fixture, and routes the fixed sandbox URL to the loopback HTTP adapter fixture at the fetch boundary. Fixture input markers are generated per run and never logged. The Gift Box and shirt quotes remained unset. The separate synthetic checkout ran those items at their merchandise subtotal and visibly left shipping pending. No issued credentials, card data, or external endpoint connections were used. [Full executed rehearsal output](../evidence/round11-checkout/rehearsal.txt)

```text
LOOPBACK REHEARSAL commit=42ad1527f023ad1a0a7d61527d919034b11f4545
Gate without inputs: catalog=200 sandbox_unavailable; checkout=503 sandbox_configuration_missing; adapter=0; records=0
Default merchandise quotes: GIFT-BOX, SHIRT-KIDS, SHIRT-ADULT each 422 sandbox_shipping_unset; adapter=0; records=0
Configured fixture gate: catalog=200 sandbox; live=false; only public component marker returned
GIFT-BOX: cart=1; review=visible; sandbox quote hold; default caller POST=422 sandbox_shipping_unset; token widget=absent; adapter=0; records=0; receipt=absent
SHIRT-KIDS: cart=1; review=visible; sandbox quote hold; default caller POST=422 sandbox_shipping_unset; token widget=absent; adapter=0; records=0; receipt=absent
SHIRT-ADULT: cart=1; review=visible; sandbox quote hold; default caller POST=422 sandbox_shipping_unset; token widget=absent; adapter=0; records=0; receipt=absent
BOOK1-PB: cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/payments/sale auth+token only; server cents=2298; shipping cents=799; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch
BOOK1-HC: cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/payments/sale auth+token only; server cents=3498; shipping cents=1499; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch
CLUB-CHILD: cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/subscriptions auth+token only; server cents=999; shipping cents=n/a; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch
CLUB-CHILD recurring: first charge + subscription references recorded; monthly cents=999; due 2026-12-30; fixture renewal links original order/subscription, has distinct transaction; replay same renewal; Club access disabled
CLUB-FAMILY: cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/subscriptions auth+token only; server cents=1999; shipping cents=n/a; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch
CLUB-FAMILY recurring: first charge + subscription references recorded; monthly cents=1999; due 2026-12-30; fixture renewal links original order/subscription, has distinct transaction; replay same renewal; Club access disabled
CLUB-MINISTRY: cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/subscriptions auth+token only; server cents=4900; shipping cents=n/a; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch
CLUB-MINISTRY recurring: first charge + subscription references recorded; monthly cents=4900; due 2026-12-30; fixture renewal links original order/subscription, has distinct transaction; replay same renewal; Club access disabled
Client-price validation: 400 Send a preview request ID and a nonempty cart.; adapter added=0; records added=0
Club declined: 402 test_payment_declined; buyer="The test payment was declined. No test order was confirmed."; no paid order, subscription, Club access or receipt; same submission one adapter dispatch
Club failed: 409 test_payment_unknown; buyer="The test result needs review. Keep this checkout ID and check again."; no paid order, subscription, Club access or receipt; same submission one adapter dispatch
Concurrent Club duplicate: 201 confirmed + 409 processing; replay 200 same order/subscription; one adapter dispatch, one order, one subscription
GIFT-BOX separate synthetic mode: cart+review=visible; POST=201 synthetic_confirmed; merchandise cents=6999; shipping=unset; quote incomplete; synthetic receipt=visible; charge=0; fulfillment=disabled; account adapter=0
SHIRT-KIDS separate synthetic mode: cart+review=visible; POST=201 synthetic_confirmed; merchandise cents=1999; shipping=unset; quote incomplete; synthetic receipt=visible; charge=0; fulfillment=disabled; account adapter=0
SHIRT-ADULT separate synthetic mode: cart+review=visible; POST=201 synthetic_confirmed; merchandise cents=2500; shipping=unset; quote incomplete; synthetic receipt=visible; charge=0; fulfillment=disabled; account adapter=0
Browser external asset requests aborted (fonts.googleapis.com); browser provider requests=0; external server requests=0
LOOPBACK REHEARSAL PASS: 5 account-path variants; 3 sandbox shipping holds with separate synthetic receipts; 3 linked fixture renewals; decline/failure/duplicate covered; actual NMI calls=0
```

Each fixture renewal was generated from the schedule captured by the loopback gateway when the normal checkout created that tier's subscription. The fixture returned no renewal before the due date. At the due date it linked the generated renewal to the same subscription, first transaction and originating order. Replaying the fixture returned the same renewal. Actual NMI card token issuance, acceptance of the requested up-front card sale, distinct transaction and subscription references, any real test scheduler or authorized renewal method, and the resulting independent provider renewal record remain open. The runtime has no renewal event consumer. R11-1's linked-renewal method must identify how MERCHANT SIDE can supply evidence from the provider against the original subscription. If standard sandbox can only create the schedule, record that exact stop and leave linked-renewal proof open.

## Code verification on the successor

### Account-backed test path

| Source block | Function and fields read | Executes as written |
| --- | --- | --- |
| `netlify.toml:1–3,27–36`, `index.mjs:80–95` | `/api/store-preview` is the Function binding for the compiled deploy preview and local Store. The default export reads `NETLIFY_DEV` as a fallback for missing deploy context, calls the handler and chooses its isolated local Blob store. | Default export executed with an omitted deploy context and emulated local environment. Existing production build still publishes the marketing root. |
| `index.mjs:8–19,30–55`, `nmi.mjs:26–46` | The preview/dev-only handler asks for payment state. An account gateway requires dev context, a loopback hostname, `DC_NMI_SANDBOX_ENABLED`, `DC_NMI_SANDBOX_MERCHANT_ID`, `DC_NMI_SANDBOX_PRIVATE_API_KEY` and `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY`. The merchant ID gates configuration presence. The private key goes to the adapter. The browser receives only public payment state and the public key. The handler parses cart shape before checking availability and validates the sandbox token shape before work. | Executed locally in both unavailable and configured fixture modes. The missing-input POST returned 503. Hosted deploy preview continues using its synthetic mode. |
| `store.mjs:54–104`, `shipping.mjs:12–44`, `index.mjs:57–71` under `scripts/store-functions/store-preview` | The server catalog prices the cart. The quote reads `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`, `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS`. The tokenless sandbox quote can be read without opening the ledger. A tokenized order with an incomplete quote stops at 422. | Executed for server-owned prices and both ruled book shipping methods. The Gift Box and both shirt variants reached the 422 quote hold with no account adapter call. Their separate synthetic preview receipts showed the merchandise subtotal and shipping pending. |
| `scripts/store-preview/store.mjs:209–242,276–302,352–362`, `nmi-hosted-fields.mjs:3–40` | The browser mounts hosted fields during eligible sandbox review using the server's public tokenization key. Its callback forwards the token together with checkout ID, item and quantity, and shipping selection. The wrapper gates repeats and preserves review state. | Actual browser wrapper and checkout ran with a fixture component. The built SDK was verified by build. Authorized browser-to-NMI token issuance remains PACK-GATED. |
| `synthetic-payment.mjs:47–72`, `nmi.mjs:48–91` | Builds numeric amount and token-only payment details, chooses `/payments/sale` for one-time orders and `/subscriptions` with monthly schedule and up-front sale request for membership, and atomically claims the order key before processing. No further environment fields read. | Executed through the account loopback adapter for both book variants and all three Club tiers. Account-specific card up-front sale semantics remain PACK-GATED. |
| `nmi.mjs:4–6,26–38,148–173` | Account transport appends the request path to the fixed sandbox endpoint `https://sandbox.nmi.com/api/v5`. It sets the authorization header with `DC_NMI_SANDBOX_PRIVATE_API_KEY`, posts JSON with redirects disabled, and turns timeout, non-OK and parse errors into an unknown result. | Executes to the supplied fetch boundary. The rehearsal asserted the sandbox origin and exact REST paths and routed them to a loopback receiver. An authorized request to the actual fixed endpoint remains PACK-GATED. |
| `nmi.mjs:93–105,148–155`, `synthetic-payment.mjs:3–36,66–97`, `scripts/store-preview/store.mjs:302–348` | Parses the outcome and requires both references for a recurring approval. Ambiguous failure is persisted as unknown before returning the buyer-facing review state. Approval conditionally saves one order and one subscription with fulfillment and Club access disabled. Matching replay returns the saved result. Browser creates the test confirmation. No further environment fields read. | Exercised approval, exact replay, decline and ambiguous failure with provider-shaped data. Direct inspection finds no operator status resolution path for an interrupted or ambiguous attempt. The repeat remains safe. ENGINEER owns any reconciliation and recovery required for production. |

### Separate live path

| Source block | Code finding and owner |
| --- | --- |
| `index.mjs:10–15,80–95`, `netlify.toml:1–3,27–36` | The route excludes production. Repo search `git grep -n createLiveNmiGateway HEAD -- ':!*.test.mjs' ':!docs'` returned only `scripts/store-functions/store-preview/nmi.mjs:121:export function createLiveNmiGateway({ context, env, send = fetch }) {`. The live adapter is callable code without a runtime caller. ENGINEER owns a separately authorized production route, gate and checkout entry point. |
| `nmi.mjs:15–24,121–146` | The live helper would require production context and `DC_NMI_LIVE`, `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY` and `DC_NMI_PUBLIC_TOKENIZATION_KEY`. It rejects preview order references and synthetic tokens, prices the parsed cart, and requires approved shipping. It guards an adapter constructed with `https://secure.nmi.com/api/v5`. The existing direct unit contract only uses a stub transport. MERCHANT SIDE owns the production account and VAR. DAVID owns secure production credential entry and the release word last. |
| `nmi.mjs:93–105,148–173`, `synthetic-payment.mjs:47–97` | Live would share transport and status parsing. The only wired persistence function records test approvals and deliberately disables fulfillment/access. There is no production ledger committing the recovered paid status and provider references if dispatch succeeds and persistence is interrupted. ENGINEER owns durable payment recovery and reconciliation, physical fulfillment and Club entitlement/renewal event integration. Those fixes require a separately authorized production work item. |

## Inputs and execution order

There are no R11-5 supplements to [R11-1's activation input pack](https://github.com/eaglevisiondigital/dustincourageous/blob/ad78566640e138f39024a417f14883fa6b38c4cb/docs/launch/2026-11-29-round11-activation-input-pack.md). Real Gift Box and shirt sandbox scenarios remain dependent on separate merchandise configuration. DAVID owns the Gift Box shipping ruling or authorization of an isolated test quote for `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`, and the approved test quote for `STORE_SHIPPING_METHOD` plus `STORE_SHIPPING_HANDLING_CENTS`. Those fields never enter the payment input pack.

| Order | Closing state | Exact action |
| --- | --- | --- |
| 1 | PACK-GATED | MERCHANT SIDE supplies the authorized sandbox merchant ID, private API key and matched public tokenization key. DAVID enters `DC_NMI_SANDBOX_MERCHANT_ID`, `DC_NMI_SANDBOX_PRIVATE_API_KEY` and `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` in the isolated Functions secret route. DAVID approves the scenario list and MERCHANT SIDE confirms approved means to induce the named outcomes and observe a linked renewal. |
| 2 | CODE-VERIFIED | ENGINEER enables `DC_NMI_SANDBOX_ENABLED` in that local process and verifies the existing loopback-only hostname/context boundary switches from unavailable to sandbox. The caller, endpoint construction, and public-only exposure of the component key were exercised in rehearsal. |
| 3a | REHEARSED → PACK-GATED | ENGINEER uses the approved card scenario and real hosted fields to run both books through the sandbox caller. Check order, confirmation and NMI test transaction reference. Both books passed the loopback account path. |
| 3b | PACK-GATED + DAVID SHIPPING | DAVID approves the Gift Box shipping ruling or an isolated test quote and the shirt test quote. ENGINEER then runs Gift Box and both shirts through the same sandbox caller using the approved card scenario. Each variant reached its shipping gate in rehearsal and received a separate synthetic preview receipt with shipping pending. |
| 4 | REHEARSED → PACK-GATED | ENGINEER runs each Club tier's first charge and validates the account's card up-front sale result against amount, transaction ID and subscription ID. |
| 5 | REHEARSED → PACK-GATED | ENGINEER uses the authorized linked-renewal method. Match an independent NMI test transaction to the same subscription, original order, amount, status and date. The fixture linked all three tiers. A schedule-only result leaves linked renewal open. |
| 6 | REHEARSED → PACK-GATED | ENGINEER runs provider-backed decline/ambiguous failure and same-checkout retries with the approved scenarios. Verify neither failure records a paid order or grants access, and replay produces one provider transaction/order/subscription as applicable. Verify server-owned pricing continues to reject checkout pricing fields before any transport. |
| 7 | PACK-GATED | ENGINEER reconciles the authorized sandbox records, relevant backend outcomes and buyer-facing statuses. Record only sanitized results and the exact provider stop if any. If the provider first-charge contract differs from the rehearsed contract, record the observed response and required engineering change before claiming the proof. |

Every sandbox approval, failure and renewal in this record was exercised with loopback data. Production activation has its own merchant account and VAR, secure production credential entry, engineer verification of the missing runtime and operational steps, then DAVID's explicit live-switch word.
````

</details>

<details>
<summary>R11-6 verdict, one-pass closing states and complete David list</summary>

````text
## NOT READY FOR PRODUCTION

R11-1 recovered four **ENGINEER-CLOSED** steps (cart, checkout, activation gate, runtime caller) and seven **DAVID-INPUT** steps (adapter invocation, NMI endpoint, tokenized payment, order record, confirmation, recurring first charge, renewal). R11-5 locally rehearsed both book formats and all three Club tiers through the default Store Function and loopback account adapter. The gift box and both shirt variants stopped with `422 sandbox_shipping_unset` before adapter dispatch or a sandbox order or receipt. Separate synthetic receipts showed shipping pending. Its executed conclusion was `LOOPBACK REHEARSAL PASS: 5 account-path variants; 3 sandbox shipping holds with separate synthetic receipts; 3 linked fixture renewals; decline/failure/duplicate covered; actual NMI calls=0`. R11-5 code-verified the local sandbox gate and adapter, while the seven provider-dependent stops remain pack-gated. MERCHANT SIDE supplies account authorization, permitted scenarios and a method yielding independent linked test renewal evidence. DAVID enters the fields and approves the cases. ENGINEER runs and reconciles the provider-backed test pass afterwards. The production runtime caller, durable recovery and reconciliation, physical fulfillment and paid Club entitlement integration remain ENGINEER work. The site cannot take a payment. [Foundation][foundation] · [Loopback rehearsal][rehearsal] · [Inventory][inventory]

| R11-5 execution position | Closing state | Exact next action |
| --- | --- | --- |
| Account authorization, method setup and field entry | PACK-GATED | MERCHANT SIDE supplies the account, approved methods and linked-renewal lookup. DAVID enters the three sandbox fields and approves the scenario matrix. |
| Local gate, caller, endpoint construction and public field exposure | CODE-VERIFIED | ENGINEER checks the configured temporary local Functions process before provider execution. |
| Both books | REHEARSED → PACK-GATED | ENGINEER runs the approved scenarios through the authorized sandbox hosted fields after entry. |
| Gift Box and two shirt sizes | PACK-GATED + DAVID SHIPPING | DAVID approves the independent shipping configurations, then ENGINEER runs the approved sandbox scenarios. |
| Club first charges and monthly subscription setup | REHEARSED → PACK-GATED | ENGINEER verifies the authorized account's first-sale contract for each tier and captures distinct test transaction and subscription references. |
| Linked renewal | REHEARSED → PACK-GATED | ENGINEER uses the approved method and reconciles the actual provider renewal record to the original subscription and order. A schedule-only result leaves the proof open. |
| Provider safety cases | REHEARSED → PACK-GATED | ENGINEER runs approved declines, ambiguous failures, server-priced validation and same-checkout retries. |
| Reconciled post-credential report | PACK-GATED | ENGINEER publishes sanitized results and names any exact provider stop. |

## Complete David list

### A. Activation input pack

The three sittings below group David's work in a single session once MERCHANT SIDE supplies the prerequisites. Field names and destinations only. [Input pack][pack]

| Sitting | Owner | Field or decision | Destination |
| --- | --- | --- | --- |
| A · Authorized sandbox account | MERCHANT SIDE | Confirm account authorization for one-time Sale and recurring test operations and issue the three account-matched fields. | Authorized NMI sandbox account and approved merchant channel |
| A · Authorized sandbox account | DAVID | `DC_NMI_SANDBOX_MERCHANT_ID` | Isolated local Netlify Dev Functions environment through the approved masked local prompt or local secret store |
| A · Authorized sandbox account | DAVID | `DC_NMI_SANDBOX_PRIVATE_API_KEY` | Same isolated Functions secret route |
| A · Authorized sandbox account | DAVID | `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | Same isolated Functions secret route. The configured catalog response supplies that public test field to hosted fields. |
| B · Scenario approval | MERCHANT SIDE | Confirm permitted sandbox approval, decline and ambiguous/failure methods at catalog prices. | Authorized sandbox account controls and NMI-hosted checkout fields. The normal local POST receives `paymentToken`. |
| B · Scenario approval | DAVID | Approve `BOOK1-PB`, `BOOK1-HC`, `GIFT-BOX`, `SHIRT-KIDS`, `SHIRT-ADULT`, and `CLUB-CHILD`, `CLUB-FAMILY` and `CLUB-MINISTRY` first charges. | Internal QA plan by case name and the isolated Store checkout |
| B · Scenario approval | DAVID | Approve linked renewal per Club tier, server-priced validation, decline, ambiguous/failure and duplicate submission. | Internal QA plan and existing isolated checkout observations. Duplicate replay retains `requestId`. |
| C · Linked renewal | MERCHANT SIDE | Confirm card-hosted-fields support for up-front card sale at subscription registration and separate first transaction and subscription references. Relevant request fields `type`, `amount`, `plan_amount`, `month_frequency`, `day_of_month`, `start_date`. | Authorized sandbox subscription endpoint and approved hosted-field workflow |
| C · Linked renewal | MERCHANT SIDE | Provide the permitted renewal operation or observation, authorized actor, authenticated lookup or report, and provider fields for distinct renewal reference, subscription link, amount, status and time. | Authorized NMI test account and provider record or lookup |
| C · Linked renewal | DAVID | Arrange any needed secure operator access for the approved method. | Approved NMI account route |
| C · Linked renewal | ENGINEER | Record correlation with `order.id`, `order.payment.reference`, `order.subscription.id`, `order.subscription.monthlyCents`, `order.subscription.nextBillingDate`, provider `transaction_id` and `id`, and `order_details.order_id`. | Isolated test ledger and sanitized verification evidence |

ENGINEER operates `DC_NMI_SANDBOX_ENABLED` in the isolated Functions process and runs the authorized sandbox sequence. R11-5 reported no pack supplements. The separate production sequence begins when MERCHANT SIDE establishes the Dustin Courageous LLC account and VAR under Eagle Vision Payments. DAVID then enters `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY` and `DC_NMI_PUBLIC_TOKENIZATION_KEY` through the approved production Functions secret mechanism when the runtime is ready. ENGINEER verifies the production route and operational safeguards before the live-switch decision. [Input pack][pack] · [Rehearsal][rehearsal] · [Inventory][inventory]

### B. Merchandise decisions

- **DAVID** · Rule the gift box shipping rate for `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`. The checkout quote for a cart containing the gift box remains on hold while the field is unset.
- **DAVID** · Approve the separate shirt sandbox quote for `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS`, and approve the white T-shirt sample.

### C. Club approval

1. **DAVID** · Run the exact-head signed-in walkthrough on draft PR #2 on desktop and phone and return the URL, full SHA and per-surface results. [Walkthrough][david-test]
2. **DAVID** · Give the Club merge word separately after accepting those results.

### D. Q2 book supply when available

- **DAVID** · Supply the Book One ASIN or Amazon listing URL.
- **DAVID** · Supply the KDP Bookshelf screenshots.
- **DAVID** · Supply the 100-copy order and shipment confirmation and confirm the physical count for the December 3 record. Q2 intake is independent of checkout activation. [Checkpoint][checkpoint]

### E. Live-switch word

**DAVID · LAST.** Give the separate `DC_NMI_LIVE` authorization after the provider-backed test-mode proof, merchant account and VAR, approved credential entry and engineering verification all stand complete. [Inventory][inventory]

[club-pr]: https://github.com/eaglevisiondigital/dustincourageous/pull/2
[store-pr]: https://github.com/eaglevisiondigital/dustincourageous/pull/3
[production]: https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe
[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/cfccc9e6b36c3cd189533b5c4f5edeb596219651/docs/launch/2026-11-29-round11-foundation.md
[pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/ad78566640e138f39024a417f14883fa6b38c4cb/docs/launch/2026-11-29-round11-activation-input-pack.md
[club-closure]: https://github.com/eaglevisiondigital/dustincourageous/blob/3f9dedbee0e9280e0434e8b9ce6a010246689576/docs/audits/round11-r11-2/README.md
[david-test]: https://github.com/eaglevisiondigital/dustincourageous/blob/4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5/docs/audits/round6-r6-2/DAVID_TEST.md
[checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/24bebec8d06ba6a219f8f4b33890420a8c30dd3e/docs/launch/2026-11-29-round7-book-one-checkpoint.md
[inventory]: https://github.com/eaglevisiondigital/dustincourageous/blob/4ca7da8ec5bbac072ab672baa05195cfce354c04/docs/launch/2026-11-29-round11-launch-gate-inventory.md
[rehearsal]: https://github.com/eaglevisiondigital/dustincourageous/blob/a4b030a4efe955cda803925db7fef792f9a77d03/docs/launch/2026-11-29-round11-nmi-rehearsal.md
````

</details>
