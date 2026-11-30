# Round 13 foundation

Repository `eaglevisiondigital/dustincourageous`. Remote `https://github.com/eaglevisiondigital/dustincourageous.git`. Handoff R13-1.

**NOT READY FOR PRODUCTION. The site cannot take a payment.**

## Source boundary

The bundle identifies OWNER task `6b0ceb2f` and reports its finish as November 29 at 9:37:18 p.m. Central. The separate duplicate `6b0ceea9` began at 9:34:12 p.m. Central and was stopped at about 9:40 p.m. Central. Direct access to the owner final transcript returned no record. The workspace intake contained only the Round 13 bundle and inline references, the connected tools exposed no prior Codex task transcript, and the browser did not expose an earlier task. The owner's exact final text, its explicit branch list and any assertions available only there are **NOT ESTABLISHED**. This record uses corroborated committed material and independently read GitHub refs. The six owner-era source revisions are pinned to immutable SHAs below. The stopped duplicate's task output supplies no evidence.

Document receipt `sha256sum` returned `962c23e154e32245a0034cb14158edd9f3d5816afb71845cf8146109f5474d76` for `engineer-bundle-dustin-round13-20261129.md`. Q1 supplied 28 inline images and a 28-name manifest. The interface supplied no independent filename metadata for the inline previews. The receipt establishes visual count and the manifest's names, with per-preview filename mapping **NOT ESTABLISHED**.

## Opening GitHub heads

`git ls-remote origin 'refs/heads/main' 'refs/pull/2/head' 'refs/pull/3/head' 'refs/heads/*12*'` returned the three refs below and the Round 12 refs itemized immediately after. The GitHub PR connector independently returned `state=open`, `draft=true`, `merged=false` for both PRs.

```text
57b37be469569b909095172de0cd5bc392a755b8  refs/heads/main
0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3  refs/pull/2/head
02c141852c5d71665feffe0e977dd1546efb9b42  refs/pull/3/head
```

PR #2 differs from the bundle's opening expectation `4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5`. GitHub commit `0ac7028` was committed November 29 at 9:28:32 p.m. Central and `git diff --name-only 4a99cb6 0ac7028` returned only `docs/audits/round6-r6-2/DAVID_TEST.md`. R12-2 and R12-6 both cite this package-only successor. PR #3 matches `02c1418`; Git shows parent `9aa30f46883c246e3e45f574a2faff54dadef01c`, a one-file legacy mirror change and the cherry-pick origin `168f293a74fee805e4b9fc0f245a2eccaefc502e`. [PR #2](https://github.com/eaglevisiondigital/dustincourageous/pull/2) · [PR #3](https://github.com/eaglevisiondigital/dustincourageous/pull/3) · [Club package update](https://github.com/eaglevisiondigital/dustincourageous/commit/0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3) · [Store mirror update](https://github.com/eaglevisiondigital/dustincourageous/commit/02c141852c5d71665feffe0e977dd1546efb9b42)

### Round 12 provenance and exclusions

The closing commit `5eb4b73c5745034d8eadd646e906b0a8b5b829fd` is timestamped 9:36:04 p.m. Central. Its `github-refs.log` captures each previous handoff ref and its `FINAL.md` cross-references the exact evidence. Before the duplicate's recorded start, the R12-1 foundation and pack, R12-2 walk, R12-3 checkpoint and R12-5 rehearsal were already committed. The closing record corroborates R12-4's overlapping-window inventory and R12-6's own closing artifact. Direct owner transcript attribution remains **NOT ESTABLISHED**. SHA changes and times came from `git ls-remote`, `git show -s --format='%H %cI %s'`, and `git log`.

| GitHub ref | Observed at Round 13 open | Corroborated Round 12 evidence | Disposition |
| --- | --- | --- | --- |
| `refs/heads/round12/r12-1` | `395c828687d418b8b60dcbc665f1fe67617bcb68` | Foundation `d444bbaa12c2f5cdac2a1c85ad7b0ba45081cbd1`, pack `5efb0e17f836daf2f500d85334300598f93d279e` | The observed tip was committed at 9:39:32 p.m., after the owner finish. Attribution is ambiguous. Excluded. |
| `refs/heads/round12/r12-2` | `fc454fb537e6d876bfde0e8fe5054ddc40dab484` | Same, 9:33:32 p.m. | Pre-duplicate commit corroborated by R12-6. |
| `refs/heads/round12/r12-3` | `746f87dcc8c3488f3ee0f885d88743152bbcd709` | `5398813ec97aa0a005aa4fb5aadbbb91cb2cc506`, 9:23:44 p.m. | The observed tip was committed at 9:37:25 p.m., after the owner finish. Attribution is ambiguous. Excluded. |
| `refs/heads/round12/r12-4` | `45f9df2a7b62c5223cbbdb31dd24f638b6b5ce1f` | Same, 9:34:48 p.m. | Within both task windows. R12-6 captured this exact ref, quotes its verification and links the inventory. Committed evidence corroborated, exact task attribution unestablished. |
| `refs/heads/round12/r12-5` | `87c3af83bae675e4e68006dbaa48e3f9ed809826` | `cf0fbcae609da2b0a5fb9ed7804b63443c4d6673`, 9:33:29 p.m., runtime `87b710fb1292f6fbc2a6f5b9d4c445b069f20395` | The observed tip at 9:40:37 p.m. and intermediate `ad186ea` at 9:39:51 p.m. both postdate the owner finish. Attribution is ambiguous. Both excluded. |
| `refs/heads/round12/r12-6` | `5eb4b73c5745034d8eadd646e906b0a8b5b829fd` | Same, preliminary ref `f15d393a5c0a1e410e0b7b45833dad0a8fd6d567` captured before closing | The closing commit preserves the inter-handoff ref read-back and exact linked records. Its 9:36:04 p.m. timestamp is within both task windows. Exact task attribution unestablished. |

The GitHub ref inventory showed no separately named duplicate branch. No accessible primary record identified which task made the later updates. The three rolled-forward branch tips and the R12-5 intermediate revision are identified here solely for exclusion. [R12-6 captured GitHub refs](https://github.com/eaglevisiondigital/dustincourageous/blob/5eb4b73c5745034d8eadd646e906b0a8b5b829fd/docs/audits/round12-r12-6/github-refs.log) · [R12-6 closing record](https://github.com/eaglevisiondigital/dustincourageous/blob/5eb4b73c5745034d8eadd646e906b0a8b5b829fd/docs/audits/round12-r12-6/FINAL.md)

## Round 12 closing determinations

| Handoff | Corroborated closing state |
| --- | --- |
| R12-1 foundation and pack | Both recovered. The foundation's quoted table records the Round 11 foundation and pack, Club acceptance, Store mirror correction, December 3 checkpoint, inventory, rehearsal and David list, including four ENGINEER-CLOSED and seven DAVID-INPUT stops. The original one-pass script and all three sittings are quoted below. The pinned hosted-field compatibility entry from R12-5 appears in Sitting A. Sitting B includes the approved reconciliation lookup. No rebuild needed for those records. |
| R12-2 Club | `DAVID-TEST-READY at 0ac7028` in the committed closure. The hosted alias returned `curl: (56) CONNECT tunnel failed, response 403`. The exact-head local fallback returned HTTP 200 and completed the package's 1,440 and 390 px engineered fixture walk, including the actual Sign In and Family PIN interfaces. The revised package `docs/audits/round6-r6-2/DAVID_TEST.md` at `0ac7028` read back at SHA-256 `ca45430595337d301280be0d871410b6fe1eb5a52cdbf14d18d3a6160fb44e7b`. Authenticated Cart, canceled return and Orders & fulfillment placements passed at all four widths. Family Settings showed all three ruled monthly tiers and seller. CI reported 348/348 Club checks, 14 SQL suites and 94 Auth/PostgREST checks. Netlify guards exited `[0,1]`. David's signed-in test and merge word remain open. |
| R12-2 Store | Final PR #3 `02c1418`. The committed source and browser checks quote the locked returns wording at eight enumerated positions, with the eighth checked across eight persisted records. The legacy mirror at `dustin-courageous-netlify/shipping-returns.html:6` was corrected by `02c1418` before Round 12. The old text and landing are quoted in its evidence below. Store asserted `tests 28`, `pass 28`, `fail 0` and all eight records gated. |
| R12-3 checkpoint and Q2 | `STANDING VERIFIED-ARMED`. `Book One items not found. Physical count blank.` The checkpoint and its owner-era blank fields, deadline, outcomes and scope are quoted below. “No Q2 evidence was supplied” comes from the committed R12-3 intake and is corroborated by the R12-6 close. The owner task transcript and any external evidence not supplied there remain unavailable. |
| R12-4 inventory | Recovered from the committed inventory. The R12-6 evidence quotes `PASS inventory rows=65 READY=19 NOT_READY=46 owners=3` and `PASS cited evidence labels=13 production sequence steps=4 live-switch word last`. Every gate and owner is quoted below. |
| R12-5 execution | Rehearsal only. The prior record quotes `LOOPBACK REHEARSAL PASS: 5 account-path variants; 3 sandbox shipping holds with separate synthetic receipts; 3 linked fixture renewals; decline/failure/duplicate covered; actual NMI calls=0`. Books and initial charges passed locally, merchandise stopped at the named shipping gates, and renewals were independent fixture observations. It identifies pinned hosted-field namespace compatibility, provider outcome lookup, first-charge response contract and independent renewal as provider-dependent. The production live adapter has no runtime caller and durable production reconciliation, fulfillment and entitlements remain open. Its per-product, code-verification and one-pass states are quoted below. |
| R12-6 close and David list | `NOT READY FOR PRODUCTION`. `The site cannot take a payment.` The committed closing statement and complete David list are quoted below, including the separate Gift Box and shirt shipping decisions, white T-shirt sample, and physical count confirmation. |

## Round 13 configuration reconciliation

| Scope | Executed comparison and finding |
| --- | --- |
| PR #3 `02c1418` | `scripts/store-functions/store-preview/index.mjs:10–16,44–51,60–65` restricts the route and uses only the default gated/synthetic paths. `nmi.mjs:14–30` reads the production activation fields in production only and has no sandbox field reader. The real test-mode proof targets the separate immutable sandbox runtime `87b710f`, descended from this draft. |
| PR #2 `0ac7028` | The Club has its own `DC_COMMERCE_PROVIDER`, `DC_COMMERCE_CHECKOUT_ADAPTER_URL`, and `DC_COMMERCE_CHECKOUT_ADAPTER_SECRET` in `supabase/functions/commerce-checkout/index.ts:114–142`. They belong to the separate Club webhook handoff. There is no `DC_NMI_SANDBOX_*` reader on this line. The Store proof places none of the three account inputs in the Club Functions configuration. A production Club payment integration remains engineering work. |
| Round 12 source revisions | The Store sandbox switch is present on the corroborated `5efb0e1` and `cf0fbca` trees. `fc454fb`, `5398813`, `45f9df2` and `5eb4b73` contain no matching Store sandbox reader. The tested runtime `87b710f` belongs to the `cf0fbca` lineage; PR #3 is its ancestor. The original R12-1 pack predates the R12-5 rehearsal record and explicitly pins that tested application revision. |
| A. Account authorization and three sandbox inputs | `87b710f` `nmi.mjs:26–41` reads `DC_NMI_SANDBOX_MERCHANT_ID`, `DC_NMI_SANDBOX_PRIVATE_API_KEY` and `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` via `index.mjs:8,15`. The first is a presence check, the second reaches only the server authorization header at `nmi.mjs:148–173`, and the third is the designated public field. `index.mjs:15–16` excludes the gateway object, preserving the server-only field. The approved account proves the three fields match. |
| A. Pinned hosted-field compatibility | `nmi.mjs:5,30–37` fixes sandbox REST at `sandbox.nmi.com/api/v5`. The pinned SDK uses `secure.nmi.com` for iframe, token creation and lookup and exposes no selectable host. `scripts/store-preview/nmi-hosted-fields.mjs:3–42` consumes the public account key and passes the token callback. Merchant confirmation of authorized account namespace and sandbox redemption remains required. This uses the same public field once. |
| B. Case approvals and provider lookup | `scripts/store-preview/store.mjs:283–302` maps the approved token to the local `paymentToken` POST with `requestId`. `index.mjs:30–70` validates the cart before dispatch. `synthetic-payment.mjs:43–97` keeps a local claim and correlation. External scenario authorization and transaction field mapping live in the approved QA/account workflow. No scenario or provider-lookup environment reader was found. |
| C. First charge and linked renewal | `nmi.mjs:66–105` builds card Sale or subscription requests and reads the separate first-charge `transaction_id` and subscription `id`. `synthetic-payment.mjs:74–97` stores the original correlation. The Store caller has no configured renewal event route or lookup schema. An authorized renewal method and field mapping remain merchant inputs. David supplies secure operator access if required. |
| Engineer context and storage | `nmi.mjs:26–41` scopes `DC_NMI_SANDBOX_ENABLED` to local Dev and loopback. `index.mjs:80–89` uses Netlify Dev's `NETLIFY_DEV` to establish local context and choose `local-store-test-orders`. These are runtime fields, with the switch ENGINEER-owned and context provided by Netlify Dev. |
| Separate shipping | `shipping.mjs:12–20` reads `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`, `STORE_SHIPPING_METHOD`, and `STORE_SHIPPING_HANDLING_CENTS`. `index.mjs:57–64` holds the affected sandbox order if the quote is incomplete. These remain outside the payment pack. |
| Live-only | Standalone `nmi.mjs:15–24,121–155` consumes `DC_NMI_LIVE`, `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY` and `DC_NMI_PUBLIC_TOKENIZATION_KEY`. Search for `createLiveNmiGateway` outside tests and docs returned only the export. The normal handler blocks production. Production account and VAR, guarded production route, durable recovery/reconciliation, paid fulfillment and Club access/renewal events remain open. The code expects no separate VAR environment field. |

[Store draft handler](https://github.com/eaglevisiondigital/dustincourageous/blob/02c141852c5d71665feffe0e977dd1546efb9b42/scripts/store-functions/store-preview/index.mjs) · [Sandbox runtime](https://github.com/eaglevisiondigital/dustincourageous/commit/87b710fb1292f6fbc2a6f5b9d4c445b069f20395) · [Club checkout handoff](https://github.com/eaglevisiondigital/dustincourageous/blob/0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3/supabase/functions/commerce-checkout/index.ts)

The configuration assertions deliberately used missing fields and made zero network calls. Run of the locked PR #3 suite and explicit gate comparison returned:

```text
ℹ tests 28
ℹ pass 28
ℹ fail 0
ℹ skipped 0
PASS PR #3 02c1418 dev gate: mode=synthetic, sandbox environment fields read=0
PASS sandbox candidate 87b710f: missing three account fields -> mode=sandbox_unavailable, live=false
PASS sandbox candidate context guard: hosted preview and non-loopback dev synthetic, production closed
PASS Store shipping defaults: standard=799, priority=1499, giftBoxPerBoxCents=null, other=null
```

## Pack landing before re-issue

**A NOT LANDED. B NOT LANDED. C NOT LANDED.** The isolated local runner had no three account fields and no local secret file or linked site state in the inspected checkouts. R13-5's separate read of the Netlify `dustincourageous` project (`ef2fca5e-08b2-4c3d-960e-e5c2c4fad6be`) returned `[]` with zero matching NMI or merchandise key names. The local isolated Functions environment remains the authorized credential destination. Merchant sandbox authority, hosted component compatibility, approved outcome methods and transaction lookup, David's approved QA matrix, first-charge contract, linked-renewal operation and lookup, response mappings and optional operator access were absent from the supplied record. R13-5 was handed Mode B. [Re-issued activation pack](2026-11-30-round13-activation-input-pack.md)

## Verbatim corroborated Round 12 evidence

The following excerpts preserve the prior records’ wording and their original references. Internal paths in the quotations resolve against the linked immutable source.

<details>
<summary>R12-1 foundation establishments and Round 11 recovery states</summary>

[Immutable source](https://github.com/eaglevisiondigital/dustincourageous/blob/d444bbaa12c2f5cdac2a1c85ad7b0ba45081cbd1/docs/launch/2026-11-30-round12-foundation.md#L1-L91)

`````text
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

The GitHub PR connector returned `state=open`, `draft=true` and `merged=false` for both drafts. For #2, it returned `head=handoff/02-club-merge-readiness` and `head_sha=4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5`. For #3, it returned `head=work/dustin-store-preview`, `head_sha=02c141852c5d71665feffe0e977dd1546efb9b42`, and `base=main` at `57b37be469569b909095172de0cd5bc392a755b8`. The Netlify comment on PR #3 reports “Latest commit | 02c141852c5d71665feffe0e977dd1546efb9b42”. [PR #2][pr2] · [PR #3][pr3] · [PR #3 Netlify comment][store-comment]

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
`````

</details>

<details>
<summary>R12-1 original entries, R12-5 supplement and ordered script</summary>

[Immutable source](https://github.com/eaglevisiondigital/dustincourageous/blob/5efb0e17f836daf2f500d85334300598f93d279e/docs/launch/2026-11-30-round12-activation-input-pack.md#L7-L63)

`````text
## A. Authorized sandbox account

| Exact field or operational input | Value kind and source | Owner and secure route | Exact destination | Proof unblocked and engineer's next action |
| --- | --- | --- | --- | --- |
| Authorized sandbox Sale and recurring capability | Authorization for one-time Sale and recurring operations from MERCHANT SIDE for a single Eagle Vision Payments NMI sandbox account. | MERCHANT SIDE confirms the approved capabilities and status using the merchant channel and account console. | Authorized NMI sandbox account's Sale and recurring features. | Adapter invocation, sandbox endpoint and first charge. ENGINEER checks all three account fields came from the same authorized test account and verifies both provider request paths after the preflight. |
| `DC_NMI_SANDBOX_MERCHANT_ID` | Sandbox merchant identifier supplied by MERCHANT SIDE for that authorized account. | DAVID enters it himself in the masked prompt or approved local secret store. | Isolated local Netlify Dev Functions environment, read by `previewPaymentGate` through `Netlify.env.get`. | Activation gate. ENGINEER checks field presence by name and verifies `payment.mode=sandbox` on the local GET. Merchant confirmation establishes that the three fields match. |
| `DC_NMI_SANDBOX_PRIVATE_API_KEY` | Private REST test API security key supplied by MERCHANT SIDE for the same account. | DAVID enters it himself through the same masked local route. | Same isolated local Functions environment. The server-side adapter uses it for the authorization header at `https://sandbox.nmi.com/api/v5`. | Account adapter, test response, order and confirmation. ENGINEER verifies the server-only test request and matches the provider reference with the local ledger. |
| `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | Matched public NMI Payment Component test key supplied by MERCHANT SIDE from that account's Merchant Keys. | DAVID enters it himself through the same masked local route. | Same local Functions environment; GET `/api/store-preview` exposes the public field as `payment.tokenizationKey` for the isolated browser component. | Token issuance and forwarding. Following the compatibility confirmation below, ENGINEER verifies hosted issuance and same-account sandbox REST redemption via the normal checkout POST. |
| Hosted-field test namespace and sandbox redemption compatibility | Capability decision for the matched public test key with pinned `@nmipayments/nmi-pay@1.1.1`. The package uses `secure.nmi.com/token/inline.php`, `/token/api/create` and `/token/api/lookup`; the app's REST origin is `sandbox.nmi.com/api/v5`. MERCHANT SIDE confirms the hosted paths use the authorized test namespace and yield a test token the same account's sandbox REST API accepts. | MERCHANT SIDE confirms by capability and method name in the approved merchant channel. DAVID enters the existing public field once as above. | Authorized test account, pinned hosted payment component and fixed sandbox REST service. This capability uses no extra environment field. | Tokenized payment. ENGINEER checks confirmed origin and test namespace before card entry and verifies sandbox token redemption during the first book case. If the provider cannot confirm compatibility, ENGINEER holds all provider submissions and owns any authorized sandbox-specific widget integration. |

## B. Scenario approval

DAVID approves one case matrix by name and status in the internal QA plan. MERCHANT SIDE supplies the approved provider mechanisms in its secure channel. The browser's provider component handles approved test-card data. It sends a single-use `paymentToken` on the app's local POST. Scenario approvals are operational inputs recorded in the plan. [Successor source][candidate] · [Round 12 rehearsal][r12-rehearsal]

| Exact field or scenario | Value kind and source | Owner and secure route | Exact destination | Proof unblocked and engineer's next action |
| --- | --- | --- | --- | --- |
| Sandbox approval, decline and ambiguous/failure scenario methods | Permitted account-specific methods for the three provider outcomes at the server-priced totals, from MERCHANT SIDE. | MERCHANT SIDE confirms the methods in the approved merchant channel. The authorized operator uses approved test data directly in NMI-hosted fields and uses sandbox account controls for provider triggers. | Authorized sandbox account and Store hosted component; local checkout receives the component's `paymentToken`. | Approval, decline and failed-result safety. ENGINEER verifies each case reaches the provider and identifies the stopping point if a case fails in widget validation. |
| Authorized provider test transaction reconciliation lookup | MERCHANT SIDE identifies the approved test lookup or report, authorized actor and returned reference, order correlation, outcome, amount and timestamp fields for Sales and safety outcomes. The checkout sends the original order's `order_details.order_id`. | MERCHANT SIDE confirms the permitted lookup and mappings in the merchant channel. The authorized actor retrieves the observed evidence through the account route. | Authorized NMI sandbox transaction lookup or report, then the isolated verification record with masked references. This uses no extra application environment field. | Order, confirmation and decline/ambiguity/duplicate verification. ENGINEER checks the lookup is available before cases and uses it to reconcile each result and the single-dispatch duplicate evidence. |
| `BOOK1-PB`, `BOOK1-HC` | DAVID's approval of paperback with standard shipping and hardcover with priority shipping at current server totals. MERCHANT SIDE supplies the approved provider mechanism above. | DAVID records the two case names and approvals in the internal QA plan. | Existing local Store book carts and hosted checkout. | Cart through confirmation. ENGINEER starts with the two book cases for independent one-time Sale results. |
| `GIFT-BOX` | DAVID's approval of the sandbox Sale case at the ruled item price and independently approved shipping quote. | DAVID records the case approval in the internal QA plan during the same sitting. | Existing local Store Gift Box cart and hosted checkout. | Real test result and receipt. ENGINEER verifies the separate shipping dependency before running the approved case. |
| `SHIRT-KIDS`, `SHIRT-ADULT` | DAVID's approvals of two sandbox Sale cases at the ruled prices with their separately approved test quote. | DAVID records both case approvals in the internal QA plan. | Existing local Store shirt carts and hosted checkout. | Real test results and receipts. ENGINEER verifies the separate shirt quote and runs both. |
| `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges | DAVID's approvals of the three distinct initial-charge and monthly registration cases. MERCHANT SIDE confirms the supported first-sale contract in Sitting C. | DAVID records approvals by tier in the internal QA plan. | Existing local Store tier carts and hosted checkout. | Club first charge. ENGINEER captures the first transaction and subscription reference for each tier, with its expected amount and billing interval. |
| Linked Club renewal per tier | DAVID's approval to exercise the supported test-only renewal method identified in Sitting C for each of the three original Club subscriptions. | DAVID records approval by case name. The authorized operator uses the merchant-approved account route. | Internal QA plan and authorized NMI sandbox renewal operation and lookup. | Linked renewal. ENGINEER matches each independently returned test renewal against the original order and subscription. |
| Tampered client price | DAVID's approval of the existing server-priced validation case. | DAVID records approval in the QA plan. The engineer's isolated request uses only case data. | Normal local Store POST with a deliberately invalid client price field. | Pricing safety. ENGINEER asserts HTTP 400 before token or provider work and verifies no recorded attempt or dispatch. |
| Decline and ambiguous/failure | DAVID's two approvals for the separate definite decline and uncertain failure mechanisms supplied in this sitting. | DAVID records approvals by scenario name. The authorized operator uses only the supported provider method and hosted input route. | Existing Store checkout messages and isolated attempt ledger, reconciled to the authorized provider lookup. | Failure safety. ENGINEER checks no approved order, subscription or access and preserves the same checkout for an uncertain result. |
| Duplicate submission | DAVID's approval for a same-checkout concurrent submission and replay in the approved sandbox, using the original `requestId`, cart and shipping selection. | DAVID records the named case approval. ENGINEER uses the approved hosted payment route and keeps any transient token in process memory. | Existing local Store POST and its conditional sandbox ledger key. | Idempotency. ENGINEER verifies one provider test transaction, one order and one subscription where applicable across the duplicate and replay. |

## C. Test-only linked renewal

| Exact field or operational input | Value kind and source | Owner and secure route | Exact destination | Proof unblocked and engineer's next action |
| --- | --- | --- | --- | --- |
| Card-hosted-fields first Sale and response contract | MERCHANT SIDE confirms that account and card token support the actual subscription request's immediate first Sale with distinct transaction and subscription references. The code supplies `type`, `amount`, `plan_amount`, `plan_payments`, `month_frequency`, `day_of_month`, `start_date`, `payment_details.payment_token` and `order_details.order_id`. | MERCHANT SIDE confirms capabilities and response field names in the approved merchant channel. | Authorized NMI sandbox `/subscriptions` endpoint and account's card-hosted-field workflow. | Recurring first charge. ENGINEER confirms a genuine first test Sale using `transaction_id` and the separate subscription `id` and verifies both in provider lookup. |
| Authorized linked-renewal operation or observation plus lookup | MERCHANT SIDE supplies a permitted test-only method that produces or exposes an independent renewal for the original subscription, plus its authorized actor and authenticated retrieval path. | MERCHANT SIDE names operation, actor and lookup/report in the approved merchant channel. | Authorized NMI sandbox account and subscription/transaction lookup or authenticated report. The application has no renewal-method environment field. | Linked renewal. ENGINEER executes or observes the approved operation and reconciles its result. If it supplies schedule creation only, quote that exact stop and leave linked-renewal proof open. |
| Provider renewal record's distinct reference, subscription link, amount, status and time | Exact field names in the provider lookup or report for the approved method. MERCHANT SIDE supplies the schema once the method is identified. | MERCHANT SIDE names the mappings in the merchant channel. The authorized operator retrieves evidence in the approved test account. | Provider subscription/transaction lookup or report and sanitized test case evidence. | Linked renewal. ENGINEER verifies a distinct renewal reference, same subscription, original order correlation, expected amount, test outcome and time. |
| Secure operator access if needed | Access authorization for the actor named by the approved renewal method, obtained through the approved account route. | DAVID arranges access through that route if the method requires it. | Authorized NMI test account or lookup interface specified by the method. | Test renewal and evidence retrieval. ENGINEER verifies the authorized actor can run or observe the method before beginning the sequence. |
| Original order and subscription linkage | Checkout and provider fields generated in the first charge: `order.id`, `order.payment.reference`, `order.subscription.id`, `order.subscription.monthlyCents`, `order.subscription.nextBillingDate`, provider `transaction_id` and `id`, and request `order_details.order_id`. | ENGINEER records sanitized correlations from the authorized test; the authorized operator retrieves provider records through the approved account route. | Isolated local order ledger and permitted provider lookup, with references redacted in the evidence. | Linked renewal. ENGINEER maps each original order and first transaction to its subscription and the independent renewal, with Club access held. |

R11-1's entries all carry forward. R11-5 reported no supplements. Sitting A's added compatibility decision comes from R12-5's pinned SDK audit. Sitting B makes the existing transaction-reconciliation evidence requirement explicit as a merchant-side lookup input. `DC_NMI_SANDBOX_ENABLED` belongs to ENGINEER, who enables it only in the isolated Functions process. Netlify Dev supplies `NETLIFY_DEV` for context and isolated Blob storage. The code fixes the sandbox REST endpoint and expects no extra endpoint credential, VAR or scheduler switch. [Round 11 pack][r11-pack] · [Round 12 rehearsal][r12-rehearsal]

## One-pass execution

Run on the [R12-5 sandbox runtime candidate][candidate], descended from the resolved PR #3 source and carrying the account caller on its separate handoff branch. The direct PR #3 route is synthetic. The following sequence is for the point at which the authorized test inputs land. Keep browser HARs, request bodies, account values and token material out of the durable record. Evidence includes non-sensitive case names, status/output lines, amounts, affirmative linkage checks and masked references.

| Order | Action on landing | Required evidence and next step |
| --- | --- | --- |
| 0. Secure entry in one David session | Once MERCHANT SIDE's A capability and token-namespace confirmations, B provider methods and C first-charge/renewal method are recorded as decisions, DAVID enters the three A fields into the isolated Functions secret route, approves B in one QA plan, and arranges C access if required. ENGINEER verifies all named prerequisites, the account match, lookup schema and authorized actor. | Record only presence/approval and destination by field, plus who can retrieve provider-side test results. With account and scope authorized, run preflight. If C renewal is unresolved, label the exact C hold and continue other authorized cases. If token namespace or account authority is unresolved, hold provider submissions before entering test card data. |
| 1. Isolated normal runtime preflight | On the pinned sandbox candidate in a fresh local checkout, run locked `npm ci --ignore-scripts --no-audit --no-fund` with a writable cache and `node scripts/build-store-preview.cjs`. Start Netlify Dev offline on the isolated local machine using the previously exercised CLI 27.20.1 recipe `netlify dev --offline --internal-disable-edge-functions --port 48893`; use `http://127.0.0.1:48893/store-preview/` and no public tunnel. In that process use the injected `NETLIFY_DEV` and set the engineer-only `DC_NMI_SANDBOX_ENABLED=true` switch. Verify `GET /api/store-preview` against that same loopback origin using a presence-only check. | Quote `Loaded function store-preview`, HTTP 200, `payment.mode=sandbox`, `payment.live=false`, only designated public tokenization field present, correct runtime SHA, and isolated ledger selection `local-store-test-orders`. Do not print the GET body. Use a fresh browser context and confirm it mounts authorized test hosted fields in a complete review after the A compatibility approval. A synthetic mode, unexpected origin, absent field, or non-isolated context stops provider submissions. If passed, run books. |
| 2. Book One one-time Sales | Use two one-item normal browser checkouts: `BOOK1-PB` with standard shipping and `BOOK1-HC` with priority, each with a fresh checkout ID. Enter the approved sandbox test scenario only through the hosted fields. The normal POST must invoke the default Store Function, account gateway and `/payments/sale`. | For each, quote HTTP 201, `sandbox_confirmed`, exact test amount 2298 or 3498 cents and respective shipping 799 or 1499 cents, browser receipt, zero actual charge and disabled fulfillment. Match `order.id`, `order.payment.reference` and the provider's sandbox Sale `id`, amount, outcome and time. If the first token redemption cannot be confirmed, stop succeeding provider cases and record the exact owner/dependency. Then run independently quoted merchandise. |
| 3. Gift Box and shirts | Check approved non-payment quotes in the isolated runtime. Use one-unit carts for `GIFT-BOX`, `SHIRT-KIDS` and `SHIRT-ADULT` on the same Store route and approved hosted Sale scenario. The three server merchandise amounts are 6999, 1999 and 2500 cents, each plus its own approved quote. | For each eligible case, quote complete quote, server total, HTTP 201, `sandbox_confirmed`, receipt, zero actual charge and disabled fulfillment, and reconcile provider reference/amount/status as for books. For a missing quote, record `422 sandbox_shipping_unset` or the matching browser quote hold, the exact missing field and DAVID as owner. Do not substitute the book rate. Then run Club independently. |
| 4. Club first charges | For `CLUB-CHILD`, `CLUB-FAMILY` and `CLUB-MINISTRY`, submit three fresh one-tier checkouts through normal Store hosted fields and the same Function. Verify the authorized card up-front Sale uses `/subscriptions`. | Each passing case shows HTTP 201, `sandbox_confirmed`, first charge and monthly cents 999, 1999 or 4900, paired but distinct first transaction `transaction_id` and subscription `id`, expected next date, receipt, zero actual charge and no Club access/fulfillment. Match the first transaction to `order.payment.reference` and subscription to `order.subscription.id`. Record exact missing-contract or response stops by tier, then run linked renewal for established first charges. |
| 5. Linked renewal | Use Sitting C's exact method with its authorized actor on each established subscription. Retrieve the independent renewal from the approved lookup/report. Reconcile it using the exact provider field mapping with the initial transaction, subscription, original local order tag, amount, status and time. | Quote the distinct provider test renewal outcome, verified same subscription and original order, amount/time check and access held. If only schedule setup exists or a first charge is unproven, name that exact hold, owner and tier. A method that cannot produce independent evidence stays MERCHANT SIDE-owned. Then run safety. |
| 6a. Tampered price | On the already configured local route, send a fresh same-origin POST with a valid one-item cart structure and an extra client-supplied price field, without card or token data. | Quote HTTP 400 and `Send a preview request ID and a nonempty cart.`, zero provider dispatch and zero new checkout records. Then run decline/failure. |
| 6b. Decline and ambiguous failure | Using two independent approved provider scenarios and fresh checkout IDs, submit the agreed one-tier Club card cases through the hosted fields. Check the browser result and authoritative sandbox lookup for the same attempts using the approved checkout-reference correlation and authorized actor. For uncertain failure retain the original checkout ID and use only the approved lookup or same-checkout replay. | Quote decline HTTP 402 `test_payment_declined` and uncertain outcome HTTP 409 `test_payment_unknown` if observed, corresponding buyer messages, no approved local order, no Club access or receipt, and the observed provider transaction/subscription count. If the provider outcome is itself uncertain, preserve the held state and the provider-side reconciliation remainder. Then run duplicate. |
| 6c. Duplicate submission | Use the same authorized one-tier sandbox checkout, request ID, cart and selection for two concurrent normal route submissions and an identical replay. Keep the token transient within the isolated harness. Do not generate a new ID for replay. | Quote the first HTTP 201, overlap HTTP 409 `test_payment_pending` or HTTP 200 for an already-saved result, then HTTP 200 replay with the same order and subscription. Verify exactly one provider dispatch, test transaction, order and subscription using case/ledger/provider amounts and references. Then reconcile. |
| 7. Post-credential verification | ENGINEER compares storefront, Function, isolated ledger and authenticated provider outcomes for every expected case. Remove the secret injection by terminating the isolated process when done. Publish a sanitized report with tested SHA, per-case expected/observed results, mode, source evidence and exact held owner/action. | Quote actual sandbox counts, each safety result, renewal linkage by tier, no production/fulfillment/access change and outstanding dependencies. Declare provider test-mode proof complete only when every required real case has the expected evidence. The live-only sequence below is a separate release decision. |

The CLI startup recipe above is adopted from the committed Round 10 run, which quoted “Loaded function store-preview.” R12-5's current local rehearsal exercised the candidate Function and the isolated store with substituted provider transport. Real credentialed startup and provider steps remain to be executed when authorized. [Executed Round 10 CLI record][r10-cli] · [Round 12 rehearsal][r12-rehearsal]
`````

</details>

<details>
<summary>R12-2 Club walk, exact output and Store insertion-by-insertion read-back</summary>

[Immutable source](https://github.com/eaglevisiondigital/dustincourageous/blob/fc454fb537e6d876bfde0e8fe5054ddc40dab484/docs/audits/round12-r12-2/README.md#L11-L107)

`````text
## PR #2 Club candidate

The corrected [David test package](https://github.com/eaglevisiondigital/dustincourageous/blob/0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3/docs/audits/round6-r6-2/DAVID_TEST.md) re-committed to `handoff/02-club-merge-readiness` at `0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3`. Exact GitHub PR ref read-back and content SHA-256 `ca45430595337d301280be0d871410b6fe1eb5a52cdbf14d18d3a6160fb44e7b` confirmed the package. The commit changed only the brief. Club, Supabase, shared configuration and Netlify trees match the opening candidate byte for byte. [Package change](https://github.com/eaglevisiondigital/dustincourageous/commit/0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3)

The hosted alias request received `curl: (56) CONNECT tunnel failed, response 403` from the cloud network. The exact PR checkout opened locally with HTTP 200. The ordered Chromium walk exercised the actual Sign In form and Family PIN dialog with a local synthetic Auth and household fixture. It used desktop 1440 px and a 390 px emulated phone with touch. David’s signed-in acceptance uses his existing QA account and the matching hosted preview or the documented fallback. [Preview access](preview-access.log) · [Exact-ref read-back](candidate.log) · [Ordered walk](ordered-walk.log)

The preliminary 390 px walk exposed a package defect. The separate “Kid View Locked” badge exists in the DOM but is hidden on phones. The corrected package checks the reachable **Unlock Family Hub** button, and describes the badge as desktop-only. The Basecamp instruction now uses the displayed “What it means” spelling. The re-walk confirmed the corrected controls and content at both widths. No runtime or approved template changes were needed. [Package change](https://github.com/eaglevisiondigital/dustincourageous/commit/0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3) · [Ordered walk](ordered-walk.log)

| Package step | Verdict | Observed evidence |
| --- | --- | --- |
| 1. Preview or exact checkout | PASS on documented fallback | GitHub PR ref equals `0ac7028`. Vite returned `HTTP 200`. Hosted route cloud proxy returned 403. |
| 2. Sign in, select Sally and lock | PASS, synthetic fixture | Auth token request returned `HTTP 200`. Sally’s **View Adventure** opened her home. **Unlock Family Hub** remained visible after lock on both widths. |
| 3.1 Adventure Home | PASS | “Hey, Sally!”, Continue Adventure, 2 Timothy 1:7 Power Verse, four activity tiles, five stats, More Courage Challenges and Identity Connection 1 John 4:4. [Desktop](screenshots/club-walk/desktop-adventure-home.jpg) · [Phone](screenshots/club-walk/phone-390-adventure-home.jpg) |
| 3.2 Bible Basecamp | PASS | “Truth for Sally,” the exact KJV verse in the walk log, all four application cards, practice and memorized +75 XP actions. [Desktop](screenshots/club-walk/desktop-basecamp.jpg) · [Phone](screenshots/club-walk/phone-390-basecamp.jpg) |
| 3.3 My Books | PASS | The No-Fear Secret™ and seven required steps. Per-step titles, XP, completion and action results are quoted in the walk log. [Desktop](screenshots/club-walk/desktop-bookshelf.jpg) · [Phone](screenshots/club-walk/phone-390-bookshelf.jpg) |
| 3.4 Activities Center | PASS | Four approved tiles, three scramble difficulties and three puzzle sizes. [Desktop](screenshots/club-walk/desktop-activities.jpg) · [Phone](screenshots/club-walk/phone-390-activities.jpg) |
| 3.5 Scripture Scramble | PASS | Set Medium, opened game, placed one tile and checked the verse. “Keep going! Put every tile in your verse before checking.” The computed gradient was `linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57))`. [Desktop](screenshots/club-walk/desktop-scripture-scramble.jpg) · [Phone](screenshots/club-walk/phone-390-scripture-scramble.jpg) |
| 3.6 Picture Puzzle | PASS | Set 40 pieces, opened game and swapped the first two. The same navy gradient rendered. Phone workbench `panel=334`, `board=640`, `scroll=306`, `document=390`. [Desktop](screenshots/club-walk/desktop-picture-puzzle.jpg) · [Phone](screenshots/club-walk/phone-390-picture-puzzle.jpg) |
| 3.7 Trophy Room | PASS | Courage Starter, Weekly Stars, Permanent Badges, Active Streak Badges, Weekly Streaks, Lifetime Achievements and Next Badges. [Desktop](screenshots/club-walk/desktop-trophy-room.jpg) · [Phone](screenshots/club-walk/phone-390-trophy-room.jpg) |
| 3.8 Family Hub | PASS, synthetic fixture | PIN unlock RPC returned `HTTP 200`. Family Overview showed Walker Family, Sally progress, Unlocked Rewards and Notifications. The parent header showed **Lock Kid View**, **Family Hub** and **Sign Out**. [Desktop](screenshots/club-walk/desktop-family-hub.jpg) · [Phone](screenshots/club-walk/phone-390-family-hub.jpg) |
| 4. Membership & Settings and policy | PASS | Child `$9.99 / month`, Family `$19.99 / month`, Ministry or homeschool `$49.00 / month`. “Paid enrollment is not open yet. Offered by Dustin Courageous LLC, DBA Dustin Courageous.” Cart and Orders & fulfillment showed locked policy. Checkout button was disabled. [Desktop tiers](screenshots/club-walk/desktop-membership-tiers.jpg) · [Phone tiers](screenshots/club-walk/phone-390-membership-tiers.jpg) · [Desktop cart](screenshots/club-walk/desktop-cart.jpg) · [Phone cart](screenshots/club-walk/phone-390-cart.jpg) · [Desktop orders](screenshots/club-walk/desktop-orders.jpg) · [Phone orders](screenshots/club-walk/phone-390-orders.jpg) |

### Authenticated placements, parity and checks

The fresh authenticated fixture rechecked the populated Club cart, canceled checkout return and Orders & fulfillment at all four widths. Each rendered “All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.” The canceled return reported that it could not verify the checkout. The Club checkout button stayed disabled. [Placement output](club-placements.log) · [Desktop return](screenshots/club-placements/desktop-club-return-status.jpg) · [Phone return](screenshots/club-placements/phone-390-club-return-status.jpg) · [Geometry and styles](computed-styles.json)

```text
desktop: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-320: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-390: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-430: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
```

Club `club-app/src/components/FamilySettings.tsx` and Store `scripts/store-functions/store-preview/store.mjs` both use `shared/club-membership-tiers.json`. Both copies have SHA-256 `8dabea2fe220203d9d2bc42b9aa1eea6bca44781746a83055c2bf6ab494d0841`. Both browsers showed the ruled names, prices and month billing interval on desktop and phone. Family Settings kept enrollment closed and contained zero paid enrollment buttons. [Store desktop](screenshots/store/store-1440-tiers.png) · [Store phone](screenshots/store/store-390-tiers.png) · [Store output](store-policy.log)

Node `v24.22.3` ran locked dependency installation, typecheck, Vite `v8.3.0` build, the full app suite and CI Edge syntax validation at the exact candidate. CI output and the executed local equivalent are linked. [Local command output](club-checks.log) · [Exact-head CI](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46347314422)

```text
ℹ tests 348
ℹ pass 348
ℹ fail 0
ℹ skipped 0
Edge Function syntax check exited 0
```

### Isolated Club recovery

Exact-head GitHub Actions passed `supabase` CLI `2.118.0` startup, deterministic generation, all 14 SQL suites, concurrency, the 94 Auth/PostgREST checks, final schema comparison and teardown. The local CLI startup hit a cloud proxy health-check error. The hosted job supplied the fresh isolated restore execution at the final SHA. [Exact-head recovery job](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46347314422/job/141612560469) · [Sanitized quoted output and suite list](restore.log)

```text
Generated 121 tables, 25 views, 219 functions; SHA256 5f6b856a914919fff2d7462edda0f21f6f1453a0ac374541b4ef4336eeb986b5
PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification
PASS: 94 Auth/PostgREST checks; synthetic data remains only in disposable container for teardown
Catalog, security invariants and paused schedule verification passed
Stopped supabase local development setup.
```

### Production preservation

The official Netlify resolver `@netlify/config@25.7.0` resolved automatic Club discovery, the explicit Club package file and the isolated root fallback. Each Club production variant returned `publish: club-app/dist`, `ignore: exit 0`, `command: exit 1`, and both locally executed guards exited `[0,1]`. Every Club preview/branch context resolved `club-app/dist` with the 200 SPA rewrite. Main config resolved production publication to `.` and build command `node scripts/social-preview.cjs`. Netlify independently confirmed the current published marketing deploy from `main` and zero available functions after the PR #2 update. [Resolver and guard output](netlify.log) · [Production deploy](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe)

**PR #2 close.** DAVID-TEST-READY at `0ac7028`. The remaining steps are David’s signed-in walkthrough and his separate merge word. The exact-checkout fallback is available if the matching hosted preview cannot be confirmed. [Acceptance package](https://github.com/eaglevisiondigital/dustincourageous/blob/0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3/docs/audits/round6-r6-2/DAVID_TEST.md)

## PR #3 Store preview

The final PR #3 head remains `02c141852c5d71665feffe0e977dd1546efb9b42`. The stale opening value `9aa30f46883c246e3e45f574a2faff54dadef01c` is the parent, as R12-1 resolved. Netlify deploy `6b0ca60ecc5886b0185499ee` reports `ready`, `deploy-preview`, `work/dustin-store-preview`, and the exact final head. The hosted alias returned the same cloud tunnel error. The exact local production-style Store preview build and normal preview handler were exercised with an isolated in-memory test ledger. [R12-1 foundation](https://github.com/eaglevisiondigital/dustincourageous/blob/d444bbaa12c2f5cdac2a1c85ad7b0ba45081cbd1/docs/launch/2026-11-30-round12-foundation.md) · [Preview deployment](https://app.netlify.com/projects/dustincourageous/deploys/6b0ca60ecc5886b0185499ee) · [Preview access](preview-access.log)

```text
ℹ tests 28
ℹ pass 28
ℹ fail 0
ℹ skipped 0
PASS shipping | {"bookStandardPerBookCents":799,"bookPriorityPerBookCents":1499,"giftBoxPerBoxCents":null,"other":null}
```

Eight SKUs returned `HTTP 201` initially and `HTTP 200` on replay with identical records. Every order reported `payment_gated`, `chargeCents: 0`, and `fulfillment: disabled`. The Gift Box review remained within 390 px and displayed the shipping rate pending. The 29-check result belongs to the isolated activation successor. The Store draft has 28 tests. [Store checks](store-checks.log) · [Walkthrough index](store-walkthrough.json) · [Eight order records](store-orders) · [Gift Box phone](screenshots/store/store-phone-390-gift-review.png) · [Gated receipt](screenshots/store/store-gated-receipt.png)

### Returns policy at every insertion point

A whole-tree phrase search from `02c1418` identified the two static pages and the policy source in the runtime. Following the source through its references identified the built policy copy, catalog API, review, receipt and persisted order. Historical documentation, assertions and test fixtures also quote the text. They do not supply customer-facing policy. [Search and runtime references](store-source.log) · [Executed per-point read-back](store-policy.log)

| Insertion point | Text read back | Result |
| --- | --- | --- |
| `shipping-returns.html:7`, built root page `#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| **Legacy mirror** `dustin-courageous-netlify/shipping-returns.html:6`, `#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| `scripts/store-functions/store-preview/returns-policy.cjs:1` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| `scripts/build-store-preview.cjs:26` → built `/store-preview/policy.html`, `#returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| `scripts/store-functions/store-preview/store.mjs:57` → `GET /api/store-preview`, `policy.returns` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| `scripts/store-preview/store.mjs:187` → Checkout review, `#checkout-policy .store-policy-text` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| `scripts/store-preview/store.mjs:273` → Gated receipt, `#receipt-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| `scripts/store-functions/store-preview/store.mjs:122` → Eight persisted records, `returnsPolicy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS 8/8 |

**Legacy mirror history.** The predecessor `9aa30f4` at `dustin-courageous-netlify/shipping-returns.html:6` read “Shipping and return details will be published before direct website orders open. Until then, book purchases may be fulfilled through third-party retailers or publishing platforms under their applicable shipping and return policies.” `02c1418` landed the replacement before Round 12. Round 12 verified the repository mirror separately from the built root page. [Mirror correction](https://github.com/eaglevisiondigital/dustincourageous/commit/02c141852c5d71665feffe0e977dd1546efb9b42) · [Mirror read-back](store-policy.log)

**Checkout seam.** R12-1’s pack and R12-5’s isolated activation work own the provider path. R12-5 identified `42ad1527f023ad1a0a7d61527d919034b11f4545` as the activation successor of `02c1418` and `87b710fb1292f6fbc2a6f5b9d4c445b069f20395` as its Round 12 runtime candidate. GitHub’s PR #3 head remains the separately gated synthetic draft `02c1418`. [R11-5 predecessor evidence](https://github.com/eaglevisiondigital/dustincourageous/blob/a4b030a4efe955cda803925db7fef792f9a77d03/docs/launch/2026-11-29-round11-nmi-rehearsal.md)

**PR #3 close.** The synthetic Store catalog, cart, review, gated confirmation and all returns placements are verified at `02c1418`. David’s Gift Box shipping amount and the separate account-backed activation proof remain open. The site cannot take a payment.
`````

</details>

<details>
<summary>R12-3 checkpoint, field states, Book One, Q2 and deadline</summary>

[Immutable source](https://github.com/eaglevisiondigital/dustincourageous/blob/5398813ec97aa0a005aa4fb5aadbbb91cb2cc506/docs/launch/2026-11-29-round7-book-one-checkpoint.md#L5-L87)

`````text
## Round 12 checkpoint verification

**STANDING VERIFIED-ARMED.** The active intake and checkpoint log remain under [Thursday, December 3 checkpoint](#thursday-december-3-checkpoint) in this file. The checkpoint is at 11:59 p.m. Central on Thursday, December 3, 2026. The engineer owns that check and records its outcome manually in the checkpoint log.

The Round 11 close excerpt from task `6b0cdbb9` in the bundle omits the checkpoint verdict, path, SHA and field read-back. The original task transcript was unavailable. GitHub read-back resolves the omission. The Round 11 version of this file says “**VERIFIED-ARMED.**” and “**Book One items not found. Physical count blank.**” R11-1's foundation also identifies the same canonical file at the Round 10 commit `dccf732907f09fe5b402eaf8379a25bf2eb80511`, with the flag, scope, gift-box hold and merchant/VAR slip rule. [Round 11 checkpoint][r12-r11-checkpoint] · [R11-1 foundation][r12-r11-foundation]

```text
$ git ls-remote --heads origin refs/heads/round11/r11-3 refs/heads/work/dustin-store-preview
24bebec8d06ba6a219f8f4b33890420a8c30dd3e	refs/heads/round11/r11-3
02c141852c5d71665feffe0e977dd1546efb9b42	refs/heads/work/dustin-store-preview
```

| Canonical field read back | State at the Round 11 head | State at the Round 12 close |
| --- | --- | --- |
| Confirmation source | Blank | Blank, awaiting David's order and shipment evidence and physical receipt confirmation |
| Confirmation date and time received, Central | Blank | Blank, awaiting receipt |
| Edition or format | Blank | Blank, awaiting evidence for the supplied edition |
| Count ordered | Blank | Blank, awaiting order evidence |
| Count shipped | Blank | Blank, awaiting shipment evidence |
| Expected or actual delivery date | Blank | Blank, awaiting supplied delivery evidence |
| Count physically confirmed | Blank | Blank, awaiting David's physical count |
| Evidence filing location and reference | Blank | Blank, awaiting filed evidence |
| Status or flag | Blank | Blank, awaiting recorded checkpoint outcome |
| Date and time checked, Central | Blank | Blank, awaiting the checkpoint check |
| Missing evidence or confirmed shortfall | Blank | Blank, awaiting the checkpoint check |
| Follow-up owner | Blank | Blank in the log. David owns the outstanding evidence and confirmed count. |

**Book One items not found. Physical count blank.** The Round 12 intake check found the engineer bundle. The inline references show the Club and Family Hub, and no Q2 evidence was supplied. The three entries remain with David as available: the Book One ASIN/Amazon URL, KDP Bookshelf screenshots, and 100-copy order and shipment confirmation. A blank physical count is the standing state until David confirms the count in hand. The Store catalog source also has the Amazon URL empty for Book One on the reviewed Store head.

```text
$ rg --files --hidden /workspace/attachments /workspace/library-files /workspace/shared/downloads /workspace/scratch | xargs -r -n 1 basename | sort
engineer-bundle-dustin-round12-20261129.md
$ git grep -n -F "article.dataset.amazonUrl = ''" 02c1418 -- scripts/store-preview/store.mjs
02c1418:scripts/store-preview/store.mjs:51:    if (group === 'Book One') article.dataset.amazonUrl = '';
$ TZ=America/Chicago date --date='2026-12-03 23:59:00' '+%A, %B %d, %Y %I:%M %p %Z'
Thursday, December 03, 2026 11:59 PM CST
```

The checkpoint field and deadline assertions returned:

```text
PASS Round 11 canonical checkpoint: 8 intake fields and 4 log fields present, all blank
PASS Round 11 checkpoint: deadline, unconfirmed flag, shortfall flag, and stock/fulfillment-only effect
PASS Round 12 canonical checkpoint: 8 intake fields and 4 log fields present, all blank
PASS Round 12 checkpoint: deadline, unconfirmed flag, shortfall flag, and stock/fulfillment-only effect
PASS Round 12 canonical intake and checkpoint log match the Round 11 definitions
```

### Thursday outcomes

- **Evidence and confirmation arrive.** David supplies the order and shipment evidence and confirms the physical count. The engineer reconciles the Book One edition and quantities and files the evidence. The engineer records the confirmation source, Central date and time received, edition or format, order count, shipment count, expected or actual delivery date, count physically confirmed, and evidence filing location and reference in the canonical intake fields, then records the outcome in the checkpoint log. An order, shipment, or delivery estimate supports its own stage. A verified physical count of at least 100 supports the on-hand claim and clears the inventory hold on dependent fulfillment promises.
- **Evidence or physical confirmation is missing at the deadline.** The engineer records **Book One inventory unconfirmed**, date and time checked in Central time, the missing evidence or count, and David as follow-up owner. If the confirmed physical count is below 100, record the count and shortage as **Book One inventory shortfall**. David supplies the outstanding 100-copy order and shipment confirmation and physical receipt confirmation. The stock claim and dependent fulfillment promises stay gated until verified.

The Dec 3 flag gates stock claims and dependent fulfillment promises only. Checkout activation follows the separate merchant/VAR, secure credential entry, test-mode proof and live-switch sequence, with David's live-switch word last.

### Shipping and launch timing read-back

The focused Node assertion check imported the shipping module from Store PR #3 head `02c141852c5d71665feffe0e977dd1546efb9b42` and used an empty configuration.

```text
PASS STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS unset -> giftBoxPerBoxCents=null
PASS gift-box-only cart -> box=null; total=null; status=pending_approval
PASS standard mixed cart -> book=799; box=null; total=null; status=pending_approval
PASS priority mixed cart -> book=1499; box=null; total=null; status=pending_approval
PASS book-only quotes -> standard 2 books=1598; priority 1 book=1499
```

Store `npm test` on the same tree returned:

```text
✔ shipping fields follow the book ruling and leave the gift box rate unset (0.1674ms)
✔ shipping quotes distinguish book rates from pending box shipping (1.182501ms)
ℹ tests 28
ℹ pass 28
ℹ fail 0
```

David owns the unset `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` rate. Gift-box checkout holds at the shipping quote. A mixed cart keeps the $7.99 per book standard or $14.99 one-book priority component separately and leaves its shipping total pending until the box rate is set.

If merchant and VAR setup slips past Wednesday, December 2, the rest of the week's gated Store evidence, draft Club testing support, intake of delivered Q2 evidence, and refreshed launch records proceed. Live payment activation carries forward.

Round 12 completed the field-by-field read-back, Q2 intake scan, deadline check, shipping runtime assertions, and Thursday procedure read-back. The existing intake and log meet the armed standard.
`````

</details>

<details>
<summary>R12-4 complete launch gate inventory and owners</summary>

[Immutable source](https://github.com/eaglevisiondigital/dustincourageous/blob/45f9df2a7b62c5223cbbdb31dd24f638b6b5ce1f/docs/launch/2026-11-29-round12-launch-gate-inventory.md#L1-L125)

`````text
# Round 12 launch gate inventory

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `round12/r12-4`.

Production serves the marketing site from `main` at `57b37be469569b909095172de0cd5bc392a755b8`. Both candidates remain open drafts, unmerged and unpublished to production. **The site cannot take a payment.** [Netlify production deploy][production] · [PR #2][pr2] · [PR #3][pr3]

**NOT READY FOR PRODUCTION.**

## Payment proof and launch gates

**NMI test-mode proof remains PACK-GATED.** R12-5 executed the isolated default Store Function and account adapter at `87b710fb1292f6fbc2a6f5b9d4c445b069f20395`. That activation candidate stays on R12-5. The GitHub draft PR #3 Store preview is a separate candidate at `02c141852c5d71665feffe0e977dd1546efb9b42`. The loopback run covered two book checkouts, three Club first charges, three linked fixture renewals and the safety cases. Gift Box and both shirt quotes stopped with HTTP 422 before adapter dispatch. The separate synthetic cases confirmed gated records and receipts for those three variants. The rehearsal reported `5 account-path variants`, `3 sandbox shipping holds with separate synthetic receipts`, `3 linked fixture renewals` and `actual NMI calls=0`. The runtime unit suite returned `tests 29`, `pass 29`, `fail 0`. [R12-1 foundation][foundation] · [R12-5 proof][rehearsal]

| Gate | Verdict | Owner | Exact next action and evidence |
| --- | --- | --- | --- |
| Server-priced cart · REHEARSED | READY | ENGINEER | Preserve server catalog pricing. The R12-5 total and line-price checks returned HTTP 400 with zero dispatches. [R12-5 proof][rehearsal] |
| Checkout review and submit · REHEARSED | READY | ENGINEER | Retain the normal Store form and `/api/store-preview` route. R12-5 exercised five loopback checkouts and recorded the three account-path quote holds. Netlify Dev reported `GET 200 sandbox; live=false; public marker only` on the account fixture. [R12-5 proof][rehearsal] |
| Isolated sandbox gate · CODE-VERIFIED AND REHEARSED | READY | ENGINEER | Preserve the isolated runtime and production denial. Verify the configured sandbox gate after secure input entry before using an approved test method. [R12-5 caller walk][rehearsal] |
| Sandbox runtime caller · REHEARSED | READY | ENGINEER | Use the R12-5 activation candidate's normal runtime after account setup. Its loopback invocation reached the account adapter from the default Store Function. [R12-5 caller walk][rehearsal] |
| Authorized adapter invocation | NOT READY | DAVID | Enter the three matched sandbox fields after MERCHANT SIDE confirms the account. The engineer exercises the normal configured runtime after entry. [R12-1 pack][pack] · [R12-5 caller walk][rehearsal] |
| Fixed NMI sandbox endpoint and response | NOT READY | ENGINEER | Once the three sittings are complete, verify the test request, authentication and response on the normal Store caller. [R12-1 pack][pack] · [R12-5 caller walk][rehearsal] |
| Hosted-field token issuance and forwarding | NOT READY | DAVID | Enter `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` through the approved route. The engineer then verifies issuance and forwarding through the normal checkout. [R12-1 pack][pack] · [R12-5 caller walk][rehearsal] |
| Provider-backed order record | NOT READY | ENGINEER | Correlate each provider-backed approval to one matching test ledger order. Save sanitized results. [R12-5 proof][rehearsal] |
| Provider-backed buyer confirmation | NOT READY | ENGINEER | Verify the checkout result for each authorized approval, decline or ambiguous outcome once the methods are available. [R12-5 proof][rehearsal] |
| Books · REHEARSED → PACK-GATED | NOT READY | ENGINEER | Run the configured one-time paperback and hardcover cases with approved provider data and reconcile each test transaction, order and receipt. [R12-5 proof][rehearsal] |
| Gift Box · PACK-GATED + DAVID SHIPPING | NOT READY | DAVID | Approve the independent Gift Box shipping quote before the engineer can run the provider-backed Gift Box case. [R12-1 pack][pack] · [R12-5 proof][rehearsal] |
| T-shirts · PACK-GATED + DAVID SHIPPING | NOT READY | DAVID | Approve the separate shirt sandbox quote before the engineer can run the provider-backed kids and adult shirt cases. [R12-1 pack][pack] · [R12-5 proof][rehearsal] |
| Club first charges · REHEARSED → PACK-GATED | NOT READY | ENGINEER | After account capability and scenario approval, run each tier through the configured provider and capture distinct initial test transactions and subscription references. [R12-5 proof][rehearsal] |
| Linked renewals · REHEARSED → PACK-GATED | NOT READY | MERCHANT SIDE | Supply the approved test-only operation or observation that produces a distinct provider renewal record linked to the original subscription. The engineer then verifies the matching original checkout per tier. [R12-1 pack][pack] · [R12-5 proof][rehearsal] |
| Provider safety cases · REHEARSED → PACK-GATED | NOT READY | ENGINEER | Run and record the server-price, decline, ambiguous/failure, and duplicate cases against the authorized test methods and verify the ledger, buyer state and entitlement outcomes. [R12-5 proof][rehearsal] |
| Reconciled test-mode position · PACK-GATED | NOT READY | ENGINEER | Publish sanitized evidence for each authorized request, response, ledger order, confirmation and subscription or renewal, including any exact remaining provider stop. [R12-1 pack][pack] · [R12-5 proof][rehearsal] |

## Activation Input Pack

David can complete the three sittings in one short session after MERCHANT SIDE supplies the prerequisites. The isolated Store caller reads the sandbox fields from the local Netlify Dev Functions process. David enters them through the approved masked local prompt or local secret store. Keep only field names, destinations and approvals in the QA record. [R12-1 pack][pack]

| Sitting and field or operational input | Verdict | Owner | Destination and next action |
| --- | --- | --- | --- |
| Activation Input Pack re-issued | READY | ENGINEER | Use the Round 12 pack and the rehearsal supplement record for the next authorized test pass. [R12-1 pack][pack] · [R12-5 proof][rehearsal] |
| A · Sandbox Sale and recurring capability | NOT READY | MERCHANT SIDE | Confirm both capabilities in the authorized Eagle Vision Payments NMI test account and make its three matched fields available through the approved merchant channel. [R12-1 pack][pack] |
| A · `DC_NMI_SANDBOX_MERCHANT_ID` | NOT READY | DAVID | Use the approved masked local prompt or local secret store for the isolated Netlify Dev Functions process. [R12-1 pack][pack] |
| A · `DC_NMI_SANDBOX_PRIVATE_API_KEY` | NOT READY | DAVID | Enter it into the same isolated Functions process for server-side adapter authentication. [R12-1 pack][pack] |
| A · `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | NOT READY | DAVID | Enter it into the same isolated Functions process for the Store catalog response and the authorized NMI-hosted fields. [R12-1 pack][pack] |
| A · Hosted-field sandbox token compatibility | NOT READY | MERCHANT SIDE | Through the approved merchant channel, confirm that the matched public test key is authorized for the pinned hosted-field tokenization namespace and that the same account’s sandbox REST route accepts its token. This capability confirmation has no environment field. ENGINEER stops before card entry when confirmation is unavailable and owns the approved compatible route if needed. [R12-1 pack][pack] · [R12-5 code verification][rehearsal] |
| B · Approval, decline and ambiguous/failure methods | NOT READY | MERCHANT SIDE | Confirm the permitted methods at server catalog prices for the sandbox account and NMI-hosted checkout fields. The normal Store POST receives `paymentToken`. [R12-1 pack][pack] |
| B · Authorized test transaction reconciliation lookup | NOT READY | MERCHANT SIDE | Identify the permitted sandbox transaction lookup or report, authorized actor, and returned reference, `order_details.order_id` correlation, outcome, amount and timestamp fields for Sales and safety cases. Record sanitized evidence in the isolated verification record. This operational requirement has no environment field. [R12-1 pack][pack] |
| B · `BOOK1-PB` and `BOOK1-HC` | NOT READY | DAVID | Approve both local book checkout cases by name in the internal QA plan. [R12-1 pack][pack] |
| B · `GIFT-BOX` | NOT READY | DAVID | Approve the local Gift Box checkout case in the internal QA plan after the independent Gift Box quote is authorized. [R12-1 pack][pack] |
| B · `SHIRT-KIDS` and `SHIRT-ADULT` | NOT READY | DAVID | Approve both local shirt checkout cases in the internal QA plan after the separate quote is authorized. [R12-1 pack][pack] |
| B · `CLUB-CHILD`, `CLUB-FAMILY` and `CLUB-MINISTRY` first charges | NOT READY | DAVID | Approve the initial cases by tier for the local checkout in the internal QA plan. [R12-1 pack][pack] |
| B · Linked Club renewal by tier | NOT READY | DAVID | Approve each tier in the internal QA plan for the authorized sandbox renewal operation and lookup. [R12-1 pack][pack] |
| B · Tampered client price | NOT READY | DAVID | Approve the local Store price-validation case in the internal QA plan. [R12-1 pack][pack] |
| B · Decline and ambiguous/failure | NOT READY | DAVID | Approve each supported outcome in the internal QA plan for the checkout and isolated ledger. [R12-1 pack][pack] |
| B · Duplicate submission | NOT READY | DAVID | Approve the same-checkout Store POST replay in the internal QA plan. Replay uses the original `requestId`. [R12-1 pack][pack] |
| C · Up-front subscription sale and response contract | NOT READY | MERCHANT SIDE | Confirm `type`, `amount`, `plan_amount`, `plan_payments`, `month_frequency`, `day_of_month`, `start_date`, `payment_details.payment_token` and `order_details.order_id` for the authorized NMI sandbox subscription endpoint and hosted-field workflow. Confirm distinct first-transaction and subscription reference fields. [R12-1 pack][pack] |
| C · Linked-renewal operation or observation and lookup | NOT READY | MERCHANT SIDE | Name the permitted test-only method, authorized actor, and authenticated report or lookup in the sandbox account. [R12-1 pack][pack] |
| C · Provider renewal result fields | NOT READY | MERCHANT SIDE | Identify the exact lookup or report fields for renewal reference, linked subscription, amount, status and time. [R12-1 pack][pack] |
| C · Secure operator access, if required | NOT READY | DAVID | Use the approved NMI account route for access to the authorized test operation or observation method. [R12-1 pack][pack] |
| C · Original order correlation | NOT READY | ENGINEER | Record `order.id`, `order.payment.reference`, `order.subscription.id`, `order.subscription.monthlyCents`, `order.subscription.nextBillingDate`, `transaction_id`, `id`, and `order_details.order_id` in the isolated ledger and sanitized verification evidence. [R12-1 pack][pack] · [R12-5 proof][rehearsal] |

1. DAVID completes sittings A, B and C above once MERCHANT SIDE supplies the authorization, methods and lookup contract. ENGINEER starts the pinned candidate in isolated Netlify Dev, sets `DC_NMI_SANDBOX_ENABLED`, and verifies the same-origin `GET /api/store-preview`, sandbox mode, live disabled, only the public tokenization field present, isolated ledger and the account’s hosted-field token compatibility. Missing account authorization or token compatibility holds provider submissions before card entry.
2. ENGINEER runs the approved one-time book scenarios, followed by the Gift Box and both shirts after their independent shipping quotes are approved. Use the normal `/api/store-preview` runtime and authorized hosted fields. Record HTTP 201, sandbox confirmation, server price and shipping, zero actual charge, disabled fulfillment, and reconcile each authorized Sale reference to its ledger order and receipt. Keep unquoted merchandise cases held and continue the other authorized cases.
3. ENGINEER runs each Club first charge and records the order, first-transaction and subscription identifiers. Run or observe each approved linked test renewal against that original order and subscription and reconcile the distinct provider references, expected amount, status and time. Log the exact hold if only schedule creation is available or the first charge is unproven.
4. ENGINEER verifies rejection of a client-supplied price before dispatch, checks that decline and ambiguous outcomes cannot yield a paid order or Club access, and checks that replay yields one transaction, order and subscription where applicable. Capture the normal route and authorized lookup evidence. For ambiguous results keep the original checkout ID for approved lookup or same-checkout replay.
5. ENGINEER issues the post-credential report with the exact head, sanitized executed results and any precise remaining provider stop. Terminate the isolated process after verification. The production sequence remains separate. [R12-1 one-pass script][pack] · [R12-5 proof][rehearsal]

## Club and Store candidates

| Gate | Verdict | Owner | Exact next action and evidence |
| --- | --- | --- | --- |
| Production marketing deploy and draft holds | READY | ENGINEER | Keep the marketing deploy current and both candidates in draft. R12-2 verified the Club production skip and hard-fail safeguards. Netlify returned `state=ready`, `context=production`, `branch=main`, `commit_ref=57b37be469569b909095172de0cd5bc392a755b8` and `available_functions=[]`. [Production][production] · [PR #2][pr2] · [PR #3][pr3] · [R12-2 safeguards][club-store] |
| PR #2 Club candidate and test package · DAVID-TEST-READY | READY | ENGINEER | Keep draft `0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3` and the corrected package. R12-2 walked the complete ordered package on desktop and at 390 px through the exact-head local fixture, the documented fallback after the hosted preview probe returned proxy HTTP 403. The ordered fixture gave 22 passing step results across the two viewports. The local Club suite returned `tests 348`, `pass 348`, `fail 0`. David's actual signed-in session remains separate. [R12-2 walkthrough][club-store] · [Exact package][david-test] |
| Club isolated restore | READY | ENGINEER | Preserve the pinned restore workflow and production holds. The fresh exact-head CI returned `PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification` and `PASS: 94 Auth/PostgREST checks; synthetic data remains only in disposable container for teardown`. [R12-2 fresh restore][club-store] · [GitHub Actions restore job][restore-ci] |
| Club authenticated placements | READY | ENGINEER | Retain the populated cart, canceled-checkout return and Orders & fulfillment placements. Each matched the locked wording at desktop and 320, 390 and 430 px in the isolated authenticated fixture. Checkout remained disabled. [R12-2 authenticated run][club-store] · [R12-6 independent spot checks][rulings] |
| Club mobile shell | READY | ENGINEER | Retain the verified layout. R12-2 measured 38 surfaces at each of 320, 390 and 430 px with zero document overflow. [R12-2 mobile run][club-store] |
| Family Settings and Store tier displays | READY | ENGINEER | Retain the shared catalog with Child $9.99, Family $19.99 and Ministry or homeschool $49 monthly in both lines. The Family Settings view kept paid enrollment closed. [R12-2 displays][club-store] · [R12-6 independent spot checks][rulings] |
| David's signed-in Club test | NOT READY | DAVID | Open the preview URL from PR #2, verify the full head SHA, sign in with the existing adult account and Family PIN, and record each walkthrough result for desktop and phone. [David's test package][david-test] · [PR #2][pr2] |
| David's merge word | NOT READY | DAVID | After accepting the signed-in results, give the separate Club merge word. [David's test package][david-test] |
| PR #3 gated Store preview | READY | ENGINEER | Preserve draft `02c141852c5d71665feffe0e977dd1546efb9b42`. The exact-head Store suite returned `tests 28`, `pass 28`, `fail 0`, and each of eight isolated fixture cases returned HTTP 201 then HTTP 200 with payment and fulfillment gated. Provider proof and merchandise quotes remain separate gates. [R12-2 Store run][club-store] |
| PR #3 legacy mirror | READY | ENGINEER | Retain the locked wording in `dustin-courageous-netlify/shipping-returns.html`. R12-2 and R12-6 verified the exact current text introduced at `02c1418`. [R12-2 Store run][club-store] · [R12-6 insertion read-back][rulings] |
| Selling entity and ruled merchandise displays | READY | ENGINEER | Retain Dustin Courageous LLC, DBA Dustin Courageous, the $69.99 Gift Box plus shipping and handling, and T-shirts at $19.99 kids and $25 adult. R12-6 read the seller across Store and Club and the current prices on the Store. [R12-6 rulings][rulings] |
| Locked returns at every Store and Club insertion | READY | ENGINEER | Retain the exact text below. R12-6 verified all code and browser insertion points, including the separate Store legacy mirror and three authenticated Club fixture placements. The final PR #2 commit changes only the test package, and its browser checks passed again. [R12-2 lines][club-store] · [R12-6 rulings][rulings] |
| TLC 2 game surfaces | READY | ENGINEER | Retain the navy Scripture Scramble and Picture Puzzle templates and the approved Activities Center. Both game panels rendered `linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57))` on desktop and at 390 px. [R12-6 computed styles and screenshots][rulings] |
| Payment copy and controls | READY | ENGINEER | Keep payment and fulfillment gated. R12-6 recorded `Payment is disabled`, disabled Pay, `charge=0` and `fulfillment=disabled`. [R12-6 rulings][rulings] |

Locked direct-order returns policy

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

## Merchandise, inventory and supply

| Gate | Verdict | Owner | Exact next action and evidence |
| --- | --- | --- | --- |
| December 3 canonical checkpoint · STANDING VERIFIED-ARMED | READY | ENGINEER | At 11:59 p.m. Central on Thursday, December 3, check the evidence and physical count, then log the outcome, Central check time, missing evidence or confirmed shortfall, and follow-up owner. Log **Book One inventory unconfirmed** if evidence or physical receipt is missing, or **Book One inventory shortfall** if verified receipt is below 100. R12-3 returned `PASS Round 12 canonical checkpoint: 8 intake fields and 4 log fields present, all blank`. [R12-3 checkpoint][checkpoint] |
| 100 Book One copies physically on hand | NOT READY | DAVID | Supply the order and shipment evidence and confirm the physical count in hand. **Book One items not found. Physical count blank.** The hold applies only to on-hand claims and dependent fulfillment promises. Checkout activation follows the independent activation sequence below. [R12-3 checkpoint][checkpoint] |
| Q2 Book One ASIN or Amazon URL | NOT READY | DAVID | Supply the Book One ASIN or Amazon listing URL when available. This supply is independent of checkout activation and the other work. [R12-3 Q2 intake][checkpoint] |
| Q2 KDP Bookshelf screenshots | NOT READY | DAVID | Supply the edition-specific KDP Bookshelf screenshots when available. This supply is independent of checkout activation and the other work. [R12-3 Q2 intake][checkpoint] |
| Q2 100-copy order and shipment confirmation | NOT READY | DAVID | Supply the order and shipment confirmation when available for the canonical checkpoint. The engineer records this in that checkpoint. This supply is independent of checkout activation. [R12-3 Q2 intake][checkpoint] |
| Book shipping configuration | READY | ENGINEER | Retain $7.99 standard per book and $14.99 priority for one book. The R12-3 mixed-cart checks returned `book=799` and `book=1499`, respectively. [R12-3 shipping checks][checkpoint] |
| Gift Box shipping rate | NOT READY | DAVID | Rule the independent per-box rate for `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`. Gift Box checkout and mixed-cart totals stay on hold while the field is unset. Book shipping remains priced independently. R12-3 returned `giftBoxPerBoxCents=null` and `status=pending_approval`. [R12-3 shipping checks][checkpoint] · [R12-5 replay evidence][rehearsal] |
| Gift Box isolated test quote | NOT READY | DAVID | When the production rate remains open, explicitly approve an independent test-only Gift Box quote for the isolated Functions process before its provider test. Use the separate Gift Box shipping field on the isolated candidate. [R12-1 merchandise inputs][pack] · [R12-5 shipping holds][rehearsal] |
| T-shirt shipping quote for sandbox checkout | NOT READY | DAVID | Approve the separate method and cents quote for `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` in the isolated Store runtime. This merchandise decision is outside the payment pack. [R12-1 pack][pack] · [R12-5 proof][rehearsal] |
| White T-shirt sample approval | NOT READY | DAVID | Approve the white T-shirt sample. This decision carries forward from R11-4 and R11-6, and R12-3's attachment scan returned only the engineer bundle. [R11-4 inventory][r11-inventory] · [R11-6 David list][r11-list] · [R12-3 scan][checkpoint] |

If merchant account and VAR setup slips past Wednesday, December 2, continue gated Store verification, draft Club testing support and Q2 intake as it arrives. Live activation carries forward. [R12-3 checkpoint][checkpoint]

## Production activation sequence

| Sequence | Verdict | Owner | Exact next action and evidence |
| --- | --- | --- | --- |
| 1. Dustin Courageous LLC merchant account and VAR | NOT READY | MERCHANT SIDE | Establish the separate Dustin Courageous LLC account and VAR under Eagle Vision Payments. [R12-1 pack][pack] |
| 2. Secure production credential entry | NOT READY | DAVID | After account setup, enter `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY` and `DC_NMI_PUBLIC_TOKENIZATION_KEY` through the approved production Functions secret mechanism when the guarded production runtime is ready. [R12-1 pack][pack] |
| 3. Engineer post-credential verification | NOT READY | ENGINEER | Complete the named production checkout work item for the guarded production route and caller, durable order and paid-state recovery, provider reconciliation, fulfillment and paid Club entitlements and renewal-event handling. With secure configuration and the provider-backed test proof in place, verify each safeguard and record the release evidence. R12-5 found these production integration steps open. [R12-1 pack][pack] · [R12-5 code verification][rehearsal] |
| 4. Live-switch word | NOT READY | DAVID | Give the explicit word for `DC_NMI_LIVE` after provider-backed test proof, merchant account and VAR setup, secure credential entry and the engineer's verified production safeguards. This is the last step. [R12-1 pack][pack] · [R12-5 proof][rehearsal] |

## Round 11 carryover and current read-back

All David-facing items in the committed R11-4 inventory and R11-6 closing list carry forward. This includes the independent Gift Box and T-shirt shipping decisions, the white T-shirt sample, physical Book One count confirmation and the secure production credentials. No prior decision was dropped. [R11-4 inventory][r11-inventory] · [R11-6 David list][r11-list] · [R12-1 foundation][foundation]

```text
57b37be469569b909095172de0cd5bc392a755b8  refs/heads/main
Netlify current deploy 6aa23a457443fc00089deafe
Netlify deploy state=ready context=production branch=main commit_ref=57b37be469569b909095172de0cd5bc392a755b8 available_functions=[]
GitHub PR #2 state=open draft=true merged=false head=handoff/02-club-merge-readiness head_sha=0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3
GitHub PR #3 state=open draft=true merged=false head=work/dustin-store-preview head_sha=02c141852c5d71665feffe0e977dd1546efb9b42
```
`````

</details>

<details>
<summary>R12-5 per-product execution, live-path review and ordered closing states</summary>

[Immutable source](https://github.com/eaglevisiondigital/dustincourageous/blob/cf0fbcae609da2b0a5fb9ed7804b63443c4d6673/docs/launch/2026-11-30-round12-nmi-rehearsal.md#L7-L137)

`````text
## Source heads and Round 11 establishment

Draft PR #3's Store baseline was `02c141852c5d71665feffe0e977dd1546efb9b42`. At that exact revision, the default export on a loopback URL with the sandbox enable flag replied `HTTP 200; payment mode=synthetic`. In production context it replied `HTTP 404`. The PR #3 unit run reported `tests 28`, `pass 28`, `fail 0`. [PR #3 revision][pr3] · [Executed PR #3 tests](../evidence/round12-checkout/pr3-baseline-unit-tests.txt)

R11-5's committed close is `docs/launch/2026-11-29-round11-nmi-rehearsal.md` at `a4b030a4efe955cda803925db7fef792f9a77d03` (blob `66b613a73508ff1d73fedaf70daa7524de93c8e2`). I established it before executing this rehearsal from that GitHub record, the charter's Round 11 task excerpt, and source. R11-5 says, “Its runtime calls only the synthetic adapter” of the PR #3 baseline and “The runtime has no renewal event consumer.” Its local payment code at `42ad1527f023ad1a0a7d61527d919034b11f4545` is a direct successor of PR #3. The commits from `42ad1527` through `a4b030a` changed only the Round 11 record and evidence. I reran the inherited unit suite (29/29) and rehearsal on `a4b030a`. Its closing line was `LOOPBACK REHEARSAL PASS: 5 account-path variants; 3 sandbox shipping holds with separate synthetic receipts; 3 linked fixture renewals; decline/failure/duplicate covered; actual NMI calls=0`. [R11-5 record][r11] · [R11 executable evidence][r11-trace] · [R11 runtime successor][r11-code]

The Round 12 candidate was built and executed at `87b710fb1292f6fbc2a6f5b9d4c445b069f20395`, retaining that ancestry. Its runtime fix makes the existing local fallback reach the handler when the whole deploy context object is absent. The exact inherited error from the default export with `{}` and the local flag was `TypeError: Cannot read properties of undefined (reading 'context')`. The candidate also presents and preserves the sandbox checkout reference after an uncertain result and locks the book shipping selection on reload, so a buyer retains the attempt to review. Both changes were exercised using the actual storefront and default Function export. [Round 12 runtime candidate][r12-code]

## Executed rehearsal

The command `npm ci --ignore-scripts --no-audit --no-fund` installed `52 packages in 2s`. `node scripts/build-store-preview.cjs` exited 0. The candidate `npm test` reported `tests 29`, `pass 29`, `fail 0`. The [Playwright rehearsal](../evidence/round11-checkout/rehearsal.mjs) serves the actual built Store, calls the default Function export on its normal route, invokes the existing account adapter and Netlify Blob client, and substitutes local HTTP receivers at the provider and Blob boundaries. It intercepts the hosted SDK at the browser module boundary and exercises the application's real token callback with fixture data. The captured output contains no payment data, credential values, or test key markers. [Full unit output](../evidence/round12-checkout/unit-tests.txt) · [Full browser and gateway output](../evidence/round12-checkout/rehearsal.txt)

Netlify CLI 27.20.1 also ran the candidate using `netlify dev --offline --internal-disable-edge-functions --geo mock --no-open --skip-gitignore --port 48895` with no account fields and a verified loopback-only listener. A second CLI run used transient fixture markers, a fetch guard that redirected the fixed Sale destination to loopback and denied other external fetches, and the CLI's actual local Blob server. For isolated preflight, keep the listener local by host controls. The CLI starts its proxy by port, and `--offline` controls the CLI's network features. It does not change the application's fetch settings. [Netlify Dev smoke output](../evidence/round12-checkout/netlify-dev-smoke.txt)

```text
Netlify Dev 27.20.1 built Store route: HTTP 200, revision=87b710fb1292f6fbc2a6f5b9d4c445b069f20395
Netlify Dev 27.20.1 normal function route: GET 200 sandbox_unavailable; live=false; no public tokenization field
Netlify Dev 27.20.1 normal function route: key-free valid cart POST 503 sandbox_configuration_missing; no order
Netlify Dev 27.20.1 normal function route: key-free client amount POST 400 Send a preview request ID and a nonempty cart.; no order
Netlify Dev account fixture: Loaded function store-preview.
Netlify Dev account fixture: GET 200 sandbox; live=false; public marker only.
Netlify Dev account fixture: BOOK1-PB POST 201 sandbox_confirmed, actual charge 0, replay 200 same order; one loopback Sale dispatch using CLI local Blob ledger.
```

```text
LOOPBACK REHEARSAL commit=87b710fb1292f6fbc2a6f5b9d4c445b069f20395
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
Client-price validation: total=400 "Send a preview request ID and a nonempty cart."; line=400 "Choose a valid item and quantity for each cart line."; adapter added=0; records added=0
Club declined: 402 test_payment_declined; buyer="The test payment was declined. No test order was confirmed."; no paid order, subscription, Club access or receipt; same submission one adapter dispatch
Club failed: 409 test_payment_unknown; buyer="The test result needs review. Keep this checkout ID and check again."; no paid order, subscription, Club access or receipt; same submission one adapter dispatch
Ambiguous mixed book/Club checkout after reload: same review reference visible; shipping selection locked; token widget absent; no redispatch
Concurrent Club duplicate: 201 confirmed + 409 processing; replay 200 same order/subscription; one adapter dispatch, one order, one subscription
GIFT-BOX separate synthetic mode: cart+review=visible; default caller POST=201; adapter=synthetic sale token; record=synthetic_confirmed; merchandise cents=6999; shipping=unset; quote incomplete; synthetic receipt=visible; charge=0; fulfillment=disabled; account adapter=0
SHIRT-KIDS separate synthetic mode: cart+review=visible; default caller POST=201; adapter=synthetic sale token; record=synthetic_confirmed; merchandise cents=1999; shipping=unset; quote incomplete; synthetic receipt=visible; charge=0; fulfillment=disabled; account adapter=0
SHIRT-ADULT separate synthetic mode: cart+review=visible; default caller POST=201; adapter=synthetic sale token; record=synthetic_confirmed; merchandise cents=2500; shipping=unset; quote incomplete; synthetic receipt=visible; charge=0; fulfillment=disabled; account adapter=0
Browser external asset requests aborted (fonts.googleapis.com); browser provider requests=0; external server requests=0
LOOPBACK REHEARSAL PASS: 5 account-path variants; 3 sandbox shipping holds with separate synthetic receipts; 3 linked fixture renewals; decline/failure/duplicate covered; actual NMI calls=0
```

| Path | Comparison with the committed R11-5 close |
| --- | --- |
| Paperback and hardcover | Re-proven at the same checkout amounts with two different ruled book shipping selections. Each reached the account adapter, saved one test order, and replayed without a second dispatch. |
| Gift Box | Re-proven at the `sandbox_shipping_unset` hold. The separate built synthetic path executed its sale fixture and displayed the same pending-quote receipt. The account path remains held by `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`. |
| Kids and adult shirts | Re-proven individually at the same `sandbox_shipping_unset` hold and with separate synthetic sale and receipt. Both account paths remain held by `STORE_SHIPPING_METHOD` with `STORE_SHIPPING_HANDLING_CENTS`. |
| Club Child, Family, Ministry/Homeschool first charges | Re-proven independently at monthly cents 999, 1999, and 4900. Each stored an initial transaction and its subscription, displayed a confirmation, and replayed without a second dispatch. |
| Club Child, Family, Ministry/Homeschool renewals | Re-proven with stronger evidence. The candidate rehearsal invokes the isolated scheduler fixture over HTTP using each subscription ID from the persisted order. The fixture recorded no approval the day before the due date and later reported one renewal at the same amount, with approved status, a distinct transaction, and explicit linkage to the order, subscription, and first transaction. Replay returned the same renewal. This is a rehearsal of the merchant-side observation. It uses no new application renewal route. |
| Client price input | Re-proven. The candidate's wider rehearsal exercised both the cart-level total and the cart-line amount through the configured default handler. Each returned 400 with zero adapter dispatches and zero added records. Initial amounts in the successful paths came from the server-side catalog and shipping quote. |
| Declined and failed payments | Re-proven. The candidate additionally exercised a failed mixed book and Club checkout, exposing the same review reference before and after reload with the shipping choice locked. `scripts/store-preview/store.mjs` holds the reference and prevents the shipping control from resetting it. No paid order, Club access, subscription, receipt or retry dispatch resulted. |
| Concurrent duplicate | Re-proven. The same-attempt claim blocked the second request while the first was in flight. After success, the replay returned the same record, and the fixture reported one dispatch, one order and one subscription. |
| Activation and caller boundary | The missing-deploy-object fallback in `scripts/store-functions/store-preview/index.mjs` fixed the reproduced TypeError. With the local switch present, production and branch deploy each remained 404. With fixture inputs present, a non-loopback dev URL and deploy preview each remained synthetic and returned no account tokenization field. |

In the provider-backed run, a real linked renewal needs a merchant-approved method that generates or observes an independent NMI sandbox transaction tied to the original sandbox order, subscription and first transaction, with date, amount and approval status. A schedule record alone leaves the renewal step open. The current application has no provider renewal event consumer and no scheduled renewal trigger of its own. For sandbox verification, the engineer correlates the authorized provider evidence with the stored checkout. Production event processing and entitlement changes remain separate engineering work.

## Account-backed path, verified on the candidate

Source paths with a server prefix below are under `scripts/store-functions/store-preview/`. Browser paths are under `scripts/store-preview/`.

| Source block | What executes and configuration fields |
| --- | --- |
| `netlify.toml:1–3,27–36` and server `index.mjs:80–96` | The custom route is `/api/store-preview`. The deploy preview serves the built Store and mounts the Functions directory. The candidate also configures local Dev. The default export gets `NETLIFY_DEV` from `Netlify.env.get` and chooses the isolated `local-store-test-orders` Blob store for the local CLI context. The browser rehearsal executed the handler under emulated local context with no deploy metadata. The CLI smoke exercised discovery and routing, and one fixture sale and replay used the actual CLI Blob server. |
| Server `index.mjs:10–38` and `nmi.mjs:26–46` | Rejects production and branch-deploy, then reads `DC_NMI_SANDBOX_ENABLED` only for a dev context and loopback hostname. Reads `DC_NMI_SANDBOX_MERCHANT_ID` for presence, `DC_NMI_SANDBOX_PRIVATE_API_KEY` for the account adapter and `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` for the browser. A valid test gate exposes the public field only. POST parses same-origin JSON and validates the cart shape before any provider dispatch. These guards executed in rehearsal. |
| Server `index.mjs:41–72`, `store.mjs:26–45,54–125`, `shipping.mjs:12–45` | Missing sandbox inputs stop at 503. A posted sandbox token must have the implemented UUID shape. The server derives prices from its catalog and shipping from the quote. Books use the ruled rates. The configuration reads `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`, `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS`. An incomplete quote cannot reach the account adapter. The server hands an eligible token and draft to `recordTestPayment`. All named gates executed locally. |
| Browser `store.mjs:210–249,283–311,359–373`, `nmi-hosted-fields.mjs:3–42`, `scripts/build-store-preview.cjs:23–29` | The Store loads the pinned card component in sandbox mode, mounts it with the public field and passes token only to the normal POST, with item/quantity, checkout ID and shipping selection. No private field reaches the browser. The application wrapper and callback executed with a fixture component. Provider-issued token format, account association and the authorized hosted tokenization origin are PACK-GATED. |
| Server `synthetic-payment.mjs:47–72` and `nmi.mjs:48–91` | Calculates the numeric amount on the server, passes the token under `payment_details` and claims one ledger key before dispatch. One-time defaults route to `/payments/sale`. Membership routes to `/subscriptions` with a card sale request and monthly amount/schedule. Both requests ran through the fixture without further environment fields. The actual provider's acceptance of the card first-charge contract remains PACK-GATED. |
| Server `nmi.mjs:4–6,26–41,148–173` | The account adapter uses the configured private field in its authorization header and appends the REST path to the fixed `https://sandbox.nmi.com/api/v5` endpoint. It sends JSON, rejects redirects and maps non-OK status, body parse failure or timeout to an uncertain outcome. The fetch boundary asserted the origin and REST paths, redirected those requests to the loopback receiver and blocked other outbound requests. An actual authorized response from that endpoint remains PACK-GATED. |
| Server `nmi.mjs:93–105,148–155`, `synthetic-payment.mjs:3–37,56–97`; browser `store.mjs:302–351` | Requires a valid transaction reference, and also a subscription reference for recurring approval. A decline records no paid order or access. An ambiguous outcome retains the claim. Approval conditionally persists a single test order with zero actual charge, disabled fulfillment and disabled Club access. Replays return the saved result and the UI confirms only a successful test. No further runtime configuration fields. Approval, failure, matching replay and concurrent replay executed locally. An interrupted conditional write can still leave a processing claim and needs operator reconciliation. |

## Production helper and runtime

```text
$ git grep -n createLiveNmiGateway HEAD -- ':!*.test.mjs' ':!docs'
HEAD:scripts/store-functions/store-preview/nmi.mjs:121:export function createLiveNmiGateway({ context, env, send = fetch }) {
```

| Source block | Executability and owner |
| --- | --- |
| `netlify.toml:1–3,27–36`, server `index.mjs:10–15,80–96` | Production publishes the marketing root under its default config. The Store handler denies production and the checkout browser uses the preview route. The production helper has no runtime caller. R11's absence remains. ENGINEER owns a separately authorized production checkout entry point, Function route and gate. |
| Server `nmi.mjs:15–24,121–146` | The standalone live helper requires the production context, `DC_NMI_LIVE`, `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY`, and `DC_NMI_PUBLIC_TOKENIZATION_KEY`. It rejects test order prefixes and named synthetic tokens, validates the reference and server cart, and rereads the same merchandise shipping fields. It constructs a transport against the fixed `https://secure.nmi.com/api/v5`. The unit contract runs with a stub transport and there is no executable production route. MERCHANT SIDE owns the production account and VAR, and DAVID owns secure entry and the final live-switch word. |
| Server `nmi.mjs:93–105,148–173`, `synthetic-payment.mjs:47–97` | The transport and response parsing are shared. The current wired ledger writes test outcomes and stops fulfillment and Club access. R11's durable production payment recovery and reconciliation, paid physical fulfillment, Club entitlement grant, and renewal event processing remain ENGINEER-owned production gaps. Test-mode proof uses the local ledger and merchant-side renewal evidence. |

## Pack supplement and merchandise decisions

An executed local inspection of the built component and its type interface reported:

```text
Pinned NMI Pay bundle: iframe, token create and token lookup use secure.nmi.com; sandbox.nmi.com absent; PaymentWidgetProps has no host, endpoint or environment option.
```

The card component bundled from `@nmipayments/nmi-pay@1.1.1` has fixed URLs for the card iframe, token creation and lookup. The server's account-backed test adapter uses `sandbox.nmi.com/api/v5`. There is no UI option to select a tokenization host. This difference needs account-specific confirmation before the engineer opens the hosted fields for card entry. The absence of a host option establishes the software boundary. The compatibility check remains a provider-dependent prerequisite.

| Existing field or operational input | Value kind and source | Owner and secure route | Exact destination | Proof unblocked and next action |
| --- | --- | --- | --- | --- |
| Hosted tokenization and same-account sandbox REST compatibility for `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` (R12-5 supplement to Sitting A) | Account-specific confirmation from MERCHANT SIDE that the matched test key uses an authorized test namespace through the pinned card tokenization origin and issues tokens eligible for the same account's sandbox REST endpoint. | MERCHANT SIDE confirms in the approved merchant channel by capability name and status. DAVID enters the existing key himself using the approved masked local route. | Compatibility status in the approved internal test plan. The existing field enters the isolated local Functions environment, then the public component field of the normal catalog response. There is no separate compatibility environment variable. | Browser token issuance and its redemption in the authorized sandbox account. ENGINEER verifies both after confirmation. If incompatible, keep card entry and the proof held while ENGINEER obtains and integrates the merchant-approved sandbox component route. |

There are no additional credential or environment keys for the payment pack. DAVID supplies the Gift Box shipping ruling or authorizes an isolated test quote for `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`, and supplies the approved T-shirt test quote for `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS`. Each goes through approved test configuration to the isolated local Functions process. These are separate merchandise decisions outside the payment input pack. A missing quote holds only the affected sandbox cases. [R11 input pack][r11-pack]

## One-pass execution

The following orders and gates match the re-issued R12-1 script at `5efb0e17f836daf2f500d85334300598f93d279e`. Sitting A includes R12-5's hosted tokenization compatibility supplement. R12-1 also names the existing evidence dependency in Sitting B as the merchant-authorized reconciliation lookup, actor and reference, original order, outcome, amount and timestamp fields. This closes the earlier lack of a named lookup in the rehearsal record, with no new application field. [R12-1 final input pack][r12-pack]

| Pack step | Closing state | Exact next action |
| --- | --- | --- |
| 0. Secure entry in one David session | PACK-GATED A/B/C | MERCHANT SIDE supplies authorized Sale and recurring capability, the matched sandbox fields and test tokenization namespace compatibility (A), approved account-specific outcome methods and lookup (B), and the linked-renewal method (C). DAVID enters the three sandbox fields himself through the approved masked local prompt or local secret store and records approvals by case in the internal QA record. |
| 1. Isolated normal runtime preflight | CODE-VERIFIED and REHEARSED, authorized mode PACK-GATED A/B | ENGINEER builds the tested activation candidate and starts isolated Netlify Dev. Set `DC_NMI_SANDBOX_ENABLED`, verify the runtime SHA, normal route, listener isolation, loopback/context restrictions, isolated Blob ledger, and public-only field exposure. Check the authorized lookup and complete the approved hosted tokenization preflight before any card entry. |
| 2. Book One one-time Sales | REHEARSED, provider proof PACK-GATED A/B | ENGINEER executes paperback standard and hardcover priority through the authorized local sandbox caller and reconciles approval and transaction references with the ledger and visible receipts. |
| 3. Gift Box and shirts | REHEARSED to account shipping hold and separate synthetic receipts, provider proof PACK-GATED A/B and separate DAVID shipping | ENGINEER runs Gift Box and both shirt variants once their separate quotes are approved. Keep the affected case at its exact shipping stop if the quote is still absent. |
| 4. Club first charges | REHEARSED, provider proof PACK-GATED A/B/C | ENGINEER executes Child, Family and Ministry/Homeschool first charges. Correlate original order, first approved sandbox transaction, date, tier amount and subscription reference and confirm access remains disabled. |
| 5. Linked renewal | REHEARSED as loopback, provider proof PACK-GATED C | ENGINEER executes or observes the authorized linked renewal. For each tier, match the independent provider transaction to the original order, subscription and first transaction, including date, amount and status. A schedule-only result leaves this step open. |
| 6a. Tampered price | REHEARSED | ENGINEER repeats total and cart-line price rejection before dispatch in the authorized environment. |
| 6b. Decline and ambiguous failure | REHEARSED, provider outcome proof PACK-GATED A/B | ENGINEER runs the approved decline and ambiguous outcome with no paid order or access and preserves the same checkout for uncertainty. Reconcile the returned local state through the approved account lookup. |
| 6c. Duplicate submission | REHEARSED, provider outcome proof PACK-GATED A/B | ENGINEER checks concurrent submission and identical replay against the authorized provider and checkout ledger for one transaction, one order and one subscription where applicable. |
| 7. Post-credential verification | PACK-GATED A/B/C | ENGINEER issues the post-credential test evidence with sanitized outputs, reconciles real provider evidence, local order and attempt records and buyer-visible confirmation, and records any exact provider or merchandise stop. Production remains gated separately. |

The test candidate's software path passed to the loopback boundary. The remaining proof depends on an authorized account, hosted tokenization compatibility, approved scenarios, a provider-backed linked-renewal method, the separate merchandise quotes, and execution against authorized NMI test mode. If the provider cannot issue the same-account token, complete a card first charge, or produce a linked renewal, record the first failing block and the required merchant or engineering fix. The production path additionally needs the named runtime and operational work, the separate merchant account/VAR, production credential entry, engineer verification, and DAVID's live-switch word last.

Candidate proposal for the Store owner: use the R12-5 tested revision for the isolated proof. If the sandbox code is later accepted onto the Store PR line, the runtime changes are the carried `42ad1527` delta plus the two application-file changes in `87b710f`. R12-5 submits those changes on its handoff branch for review. [Store baseline][pr3] · [Round 12 runtime candidate][r12-code]
`````

</details>

<details>
<summary>R12-6 closing verdict, activation states and complete David list</summary>

[Immutable source](https://github.com/eaglevisiondigital/dustincourageous/blob/5eb4b73c5745034d8eadd646e906b0a8b5b829fd/docs/audits/round12-r12-6/FINAL.md#L61-L135)

`````text
## NOT READY FOR PRODUCTION

The site cannot take a payment. PR #3 carries the gated synthetic Store. R12-5's separate candidate uses the normal Store Function and account gateway with a loopback transport. Its books, Club first charges, linked fixture renewals and safety cases passed to that rehearsal limit. Gift Box and both shirt variants hit the deliberate unset-shipping stop and have only separate synthetic receipts. Actual NMI calls were zero. MERCHANT SIDE supplies the authorized sandbox and provider methods. DAVID approves named cases, supplies the separate merchandise quotes and enters approved fields through the secure route. ENGINEER executes the real test-mode proof and reconciles provider evidence after the pack lands. A guarded production caller and entry, durable recovery and reconciliation, physical fulfillment, and Club entitlement and renewal-event integration remain ENGINEER work. [Foundation][foundation] · [Rehearsal][rehearsal] · [Launch inventory][inventory]

The recovered stop table recorded four ENGINEER-CLOSED steps, cart, checkout, activation gate, and runtime caller. Adapter invocation, NMI endpoint, tokenized payment, order record, confirmation, recurring first charge and renewal were the seven DAVID-INPUT stops. R12-5 successfully exercised the later local rehearsal and code path. The provider-backed checks remain open at the named inputs. [Foundation][foundation] · [Rehearsal][rehearsal]

R12-4 verified `PASS inventory rows=65 READY=19 NOT_READY=46 owners=3` and `PASS cited evidence labels=13 production sequence steps=4 live-switch word last`. The outstanding gates keep the production verdict in force. [Launch inventory][inventory]

```text
LOOPBACK REHEARSAL PASS: 5 account-path variants; 3 sandbox shipping holds with separate synthetic receipts; 3 linked fixture renewals; decline/failure/duplicate covered; actual NMI calls=0
```

| Activation sequence | Closing state | Exact next action |
| --- | --- | --- |
| 0. Account and provider authorization, case approvals and account field entry | PACK-GATED A/B/C | MERCHANT SIDE confirms A/B/C account capabilities, methods, and evidence access. DAVID enters the three isolated account fields and approves each named case in one session. |
| 1. Isolated normal gate, default Function, account adapter and public-hosted-field exposure | CODE-VERIFIED and REHEARSED, authorized mode PACK-GATED A/B | ENGINEER verifies the delivered configuration and compatibility before any approved test-card entry. |
| 2. Book One paperback and hardcover | REHEARSED, provider proof PACK-GATED A/B | ENGINEER executes approved browser Sales on the authorized account and reconciles provider records. |
| 3. Gift Box and each shirt size | REHEARSED to account shipping hold and separate synthetic receipts, provider proof PACK-GATED A/B and separate DAVID shipping | DAVID confirms the three cases and the separately authorized Gift Box and shirt quotes. The account caller returned `422 sandbox_shipping_unset` for all three unquoted cases. ENGINEER repeats these through the approved provider after each shipping dependency clears. |
| 4. Three Club first charges | REHEARSED, provider proof PACK-GATED A/B/C | ENGINEER verifies authorized card first-sale and recurring registration, with distinct transaction and subscription references by tier. |
| 5. Linked Club renewal per tier | REHEARSED as loopback, provider proof PACK-GATED C | ENGINEER uses MERCHANT SIDE's authorized independent renewal method and lookup, verifies linkage to the same original subscription and order. A schedule-only result leaves the proof open. |
| 6a. Tampered price | REHEARSED | ENGINEER repeats total- and line-price rejection before dispatch in the authorized environment. The local assertions returned HTTP 400 for both with zero dispatch and records. |
| 6b. Decline and ambiguous failure | REHEARSED, provider outcome proof PACK-GATED A/B | ENGINEER runs both approved provider outcomes and reconciles the isolated ledger. Local decline returned `402 test_payment_declined`, unknown returned `409 test_payment_unknown`. Neither produced a paid order, access, subscription or receipt. |
| 6c. Duplicate submission | REHEARSED, provider outcome proof PACK-GATED A/B | ENGINEER checks concurrency plus same-checkout replays. Local results were HTTP 201 and 409, then HTTP 200 on replay, with one upstream dispatch, order and subscription. |
| 7. Reconciled post-credential test-mode record | PACK-GATED A/B/C | ENGINEER publishes sanitized per-case evidence and records exact stops and owners. |

## Complete David list

### A. Activation Input Pack

The first three sittings group the approvals and entry into one short DAVID session after the merchant inputs arrive. The pack gives the exact isolated one-pass engineering steps and evidence. Fields and destinations only follow. [Activation Input Pack][pack]

| Sitting | Owner | Field or decision | Destination |
| --- | --- | --- | --- |
| A · Authorized sandbox | MERCHANT SIDE | Authorized sandbox Sale and recurring capability | Authorized NMI sandbox account's Sale and recurring features |
| A · Authorized sandbox | DAVID | `DC_NMI_SANDBOX_MERCHANT_ID` | Isolated local Netlify Dev Functions secret route |
| A · Authorized sandbox | DAVID | `DC_NMI_SANDBOX_PRIVATE_API_KEY` | Isolated local Netlify Dev Functions secret route and server authorization field |
| A · Authorized sandbox | DAVID | `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | Isolated local Netlify Dev Functions secret route and the approved public hosted-field initialization |
| A · Authorized sandbox | MERCHANT SIDE | Hosted-field test namespace and sandbox redemption compatibility for the existing public tokenization field. R12-5 supplement, no separate field. | Pinned hosted payment component, authorized account and fixed sandbox REST service |
| B · Scenario approval | MERCHANT SIDE | Approved sandbox approval, decline and ambiguous/failure scenario methods | Authorized sandbox account and Store hosted input, with `paymentToken` on the normal local POST |
| B · Scenario approval | MERCHANT SIDE | Authorized provider test transaction reconciliation lookup, actor and reference, order correlation `order_details.order_id`, outcome, amount, timestamp field mappings | Authorized test transaction lookup/report and sanitized evidence |
| B · Scenario approval | DAVID | `BOOK1-PB` and `BOOK1-HC` | Internal QA plan and local Store book carts |
| B · Scenario approval | DAVID | `GIFT-BOX` | Internal QA plan and local Gift Box cart |
| B · Scenario approval | DAVID | `SHIRT-KIDS` and `SHIRT-ADULT` | Internal QA plan and local shirt carts |
| B · Scenario approval | DAVID | `CLUB-CHILD`, `CLUB-FAMILY`, and `CLUB-MINISTRY` first charges | Internal QA plan and local Club tier carts |
| B · Scenario approval | DAVID | Linked Club renewal per tier | Internal QA plan and approved sandbox renewal route |
| B · Scenario approval | DAVID | Tampered client price | Internal QA plan and normal local Store POST validation |
| B · Scenario approval | DAVID | Decline and ambiguous/failure | Internal QA plan, isolated checkout and authorized test lookup |
| B · Scenario approval | DAVID | Duplicate submission | Internal QA plan and same-checkout `requestId` on the local Store route |
| C · Linked renewal | MERCHANT SIDE | Card-hosted-fields first Sale and response contract. Request fields `type`, `amount`, `plan_amount`, `plan_payments`, `month_frequency`, `day_of_month`, `start_date`, `payment_details.payment_token`, `order_details.order_id`, response `transaction_id` and `id`. | Authorized sandbox subscription endpoint and account's hosted fields |
| C · Linked renewal | MERCHANT SIDE | Authorized linked-renewal operation or observation and lookup, including named actor | Authorized NMI test account and authenticated subscription/transaction lookup or report |
| C · Linked renewal | MERCHANT SIDE | Provider field mappings for distinct renewal reference, subscription link, amount, status and time | Approved provider lookup/report and sanitized results |
| C · Linked renewal | DAVID | Secure operator access if required by the method | Authorized NMI test account or lookup |
| C · Linked renewal | ENGINEER | `order.id`, `order.payment.reference`, `order.subscription.id`, `order.subscription.monthlyCents`, `order.subscription.nextBillingDate`, provider `transaction_id` and `id`, and request `order_details.order_id` | Isolated order ledger and authorized provider lookup |

ENGINEER operates `DC_NMI_SANDBOX_ENABLED` in the isolated Functions process and verifies the one-pass results. MERCHANT SIDE then establishes the separate Dustin Courageous LLC production merchant account and VAR. ENGINEER prepares the guarded production runtime and secret route. DAVID enters `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY`, and `DC_NMI_PUBLIC_TOKENIZATION_KEY` through that approved production Functions mechanism after the account and runtime are ready. The merchant setup and these credential fields carry forward from the R11 list. [Activation Input Pack][pack] · [Inventory][inventory]

### B. Merchandise

- **DAVID** · Rule the production Gift Box rate for `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`. Approve the isolated Gift Box quote separately if needed for the authorized sandbox case. The Gift Box quote currently shows pending.
- **DAVID** · Supply the independent shirt sandbox quote through `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS`, and approve the white T-shirt sample. Both R11 decisions carry forward. [Inventory][inventory]

### C. Club approval

1. **DAVID** · Run the signed-in exact-head PR #2 walkthrough on desktop and phone and record the candidate URL, SHA and each result. [Corrected package][david-test]
2. **DAVID** · Give the separate Club merge word after accepting the walkthrough.

### D. Q2 supply when available

- **DAVID** · Supply the Book One ASIN or Amazon listing URL.
- **DAVID** · Supply KDP Bookshelf screenshots.
- **DAVID** · Supply the 100-copy order and shipment confirmation and confirm the physical count. The shipment evidence feeds the Dec 3 checkpoint. [Checkpoint][checkpoint]

### E. Live-switch word

**DAVID · LAST.** Give explicit `DC_NMI_LIVE` authorization after complete provider test-mode proof, merchant account and VAR, secure production credential entry and engineering verification. All David-facing items from the recovered R11 list carry forward. [Round 11 list][r11-list] · [Activation Input Pack][pack] · [Inventory][inventory]
`````

</details>
