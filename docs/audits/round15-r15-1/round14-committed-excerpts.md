# Verbatim excerpts from Round 14 GitHub records

These extracts come from the named committed records via `git show <sha>:<path>`. They carry Round 14’s statements and executed results. The historical task-final text could not be obtained.

## R14-1 foundation

[GitHub source at `e534465c15d7e221ae0a143bcee0736eb2689f2b`](https://github.com/eaglevisiondigital/dustincourageous/blob/e534465c15d7e221ae0a143bcee0736eb2689f2b/docs/launch/2026-11-30-round14-foundation.md)

````markdown
# Round 14 foundation

Working repository `/workspace/work/r14-1` · `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · handoff R14-1.

**NOT READY FOR PRODUCTION. The site cannot take a payment.**

## Source and submission receipt

The submitted bundle records Round 13 task `6b0d6679-5180-83ea-919d-cb26440e7025` as created at `06:05:33 CST`, finished at `06:19 CST`, and marked `Worked for 14m 9s`. Its DT excerpt establishes `NOT READY FOR PRODUCTION` and records no payment activation, hosted verification, or merge approval. The direct task-final text is **NOT ESTABLISHED**. The historical task UI at `https://chatgpt.com/codex` returned HTTP 403 with `Domain forbidden` (browser issue `b317133f-3da0-4970-af60-3cdfe329b064`). The workspace file inventory and available connectors supplied no transcript. The evidence annex quotes the owning Round 13 commits separately. The stopped Round 12 duplicate supplies neither evidence nor ancestry for this branch. [Verbatim committed excerpts][excerpts]

`sha256sum` returned `482f6e6e1b643ae7ff298df922966aca22458fd1a0519fe02724d7a5d12cb3df` for `engineer-bundle-dustin-round14-20261130.md`. The submitted task displayed 28 inline previews against 28 expected entries, including the visually recognized approved Kids Home standard. Runtime filename metadata was unavailable for each inline preview, so filename-by-filename receipt is **NOT ESTABLISHED**. The verified count is 28; the bundle's 28 names are its expected manifest. The Q1 visual review can proceed under the bundle's receipt rule.

## 1. GitHub opening heads

`git ls-remote origin refs/heads/main refs/heads/build/adventure-club-app refs/heads/handoff/02-club-merge-readiness refs/heads/work/dustin-store-preview refs/pull/2/head refs/pull/3/head 'refs/heads/*r13*'` returned:

```text
29301138b40644a9f38973048834c656b497b1a9	refs/heads/build/adventure-club-app
0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3	refs/heads/handoff/02-club-merge-readiness
57b37be469569b909095172de0cd5bc392a755b8	refs/heads/main
d73544a09ada2266cdf6fc8f3c16a89e7091b178	refs/heads/r13-1/foundation-activation-pack
95a086c61fe0f2b493a08a07eb44c269eca17c89	refs/heads/r13-2/club-store
0f4252de1bd44b0fa347da6c6b6028624d1c2731	refs/heads/r13-3/book-one-checkpoint
570a49011f71a6625d8c3d4ac364a2c6b44c7706	refs/heads/r13-4/launch-gate-inventory
312a71609e64fda353f028b0ce48ac570d8a3cbe	refs/heads/r13-5/activation-rehearsal
0f8636a6cbc53b43e8be18cf4276749e02d17f77	refs/heads/r13-6/final-verification
02c141852c5d71665feffe0e977dd1546efb9b42	refs/heads/work/dustin-store-preview
0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3	refs/pull/2/head
02c141852c5d71665feffe0e977dd1546efb9b42	refs/pull/3/head
```

GitHub `get_pr_info` returned the following selected fields. The direct shell REST fallback `gh api repos/eaglevisiondigital/dustincourageous/pulls/2` and its PR #3 equivalent each returned `Forbidden`. The GitHub connector resolved the metadata.

```json
{"number":2,"state":"open","draft":true,"merged":false,"head":"handoff/02-club-merge-readiness","head_sha":"0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3","base":"build/adventure-club-app","base_sha":"29301138b40644a9f38973048834c656b497b1a9","merged_at":null}
{"number":3,"state":"open","draft":true,"merged":false,"head":"work/dustin-store-preview","head_sha":"02c141852c5d71665feffe0e977dd1546efb9b42","base":"main","base_sha":"57b37be469569b909095172de0cd5bc392a755b8","merged_at":null}
```

All six Round 13 SHAs match the courier sweep. GitHub expands the labels into the six suffixed refs above and returns no additional Round 13 branch. Main and PR #3 match the expected and Round 13 recorded opening heads. PR #2 differs from the carried expectation `4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5`. Its direct successor is `0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3`, recorded at Round 13's opening and closing. The Git commands below show a package-only change dated November 29, before the Round 13 task opened. All three endpoints match their verified Round 13 opening SHAs at the Round 14 read-back. The sources establish endpoint equality, and GitHub's exact historical ref update timestamp is **NOT ESTABLISHED**. [Round 13 opening record][r13-foundation] · [PR #2](https://github.com/eaglevisiondigital/dustincourageous/pull/2) · [PR #3](https://github.com/eaglevisiondigital/dustincourageous/pull/3)

```text
$ git show -s --format='%H%n%P%n%aI%n%s' 0ac7028
0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3
4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5
2026-11-29T21:28:32-06:00
Clarify the Adventure Club acceptance walkthrough
$ git diff --name-status 4a99cb6 0ac7028
M	docs/audits/round6-r6-2/DAVID_TEST.md
```

The Netlify connector returned `id: 6aa23a457443fc00089deafe`, `state: ready`, `context: production`, `branch: main`, `commit_ref: 57b37be469569b909095172de0cd5bc392a755b8`, `available_functions: []` and `required_functions: []`. [Published marketing deploy](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe)

## 2. Prior handoff verdicts and ownership

The exact **task-final** wording and any task-final-only remainder are **NOT ESTABLISHED** for each handoff below. The owning branch records establish the quoted closes and remainder statements. Their full relevant text is transcribed in the annex. [Verbatim committed excerpts][excerpts]

| Handoff | Task-final verdict | Committed close and remainders |
| --- | --- | --- |
| R13-1 | **NOT ESTABLISHED** | “NOT READY FOR PRODUCTION. The site cannot take a payment.” “A NOT LANDED. B NOT LANDED. C NOT LANDED.” Merchant authority, compatibility, outcome, lookup, first-charge and linked-renewal inputs stayed MERCHANT SIDE-owned. DAVID owned secure entry, the case approvals, and operator access if needed. ENGINEER owned the isolated preflight and run after landing. [Foundation][r13-foundation] · [Pack][r13-pack] |
| R13-2 | **NOT ESTABLISHED** | “DAVID-TEST-READY on `0ac7028`. David’s signed-in desktop and phone walkthrough and separate merge word remain.” “The Gift Box shipping amount awaits David’s ruling.” The hosted alias returned a proxy 403, the exact-head local fallback passed, and the draft merge stayed held. R13-1 owned the pack, and R13-5 owned the gated account-backed proof. [Club and Store][r13-lines] |
| R13-3 | **NOT ESTABLISHED** | “STANDING VERIFIED-ARMED” and “Book One items not found. Physical count blank.” DAVID owned Q2, source records and confirmed receipt, and ENGINEER owned intake and checkpoint outcome. DAVID owned the unset Gift Box field. [Checkpoint][r13-checkpoint] |
| R13-4 | **NOT ESTABLISHED** | “NOT READY FOR PRODUCTION.” Inventory listed one owner and a next action for every gate. Open gates include the merchant-side account, test methods and lookup, David approval and entry gates, and engineer-side production runtime and operational gates. [Per-gate inventory][r13-inventory] |
| R13-5 | **NOT ESTABLISHED** | “Mode B — loopback rehearsal passed, NMI test-mode proof remains open.” The table carries A/B/C and separate DAVID merchandise holds. ENGINEER owned the eventual provider proof and live runtime work, MERCHANT SIDE owned its test contracts and production account and VAR, and DAVID owned secure entry, approvals and live authorization last. [Execution and ownership][r13-rehearsal] |
| R13-6 | **NOT ESTABLISHED** | “NOT READY FOR PRODUCTION.” “The site cannot take a payment.” The committed close explicitly assigns the open sequence to MERCHANT SIDE, DAVID and ENGINEER and supplies the complete David list. [Closing statement and list][r13-close] |

## 3. Foundation, pack and code reconciliation

R13-1's foundation `docs/launch/2026-11-30-round13-foundation.md` last changed at `52c214b24c38445509c93688bdd027befe7e7626`. The pack `docs/launch/2026-11-30-round13-activation-input-pack.md` last changed at `d73544a09ada2266cdf6fc8f3c16a89e7091b178`. Both were recovered on the verified Round 13 branch. R13-5's closing record says “No additional payment-pack field was found.” It retained the merchant-side hosted namespace, transaction lookup and linked-renewal mappings. R13-6 carried them in its final list. The annex preserves the R13-1 establishments, complete pack row wording and the original one-pass procedure with per-step expected evidence. [Foundation excerpt][quote-foundation] · [Pack and one-pass excerpt][quote-pack] · [R13-5][r13-rehearsal] · [R13-6][r13-close]

I ran `git grep` over the Store implementation with tests excluded for `DC_NMI_SANDBOX_(MERCHANT_ID|PRIVATE_API_KEY|PUBLIC_TOKENIZATION_KEY|ENABLED)` and over the Club checkout Function for `DC_COMMERCE_(PROVIDER|CHECKOUT_ADAPTER_URL|CHECKOUT_ADAPTER_SECRET)`. Sorted unique matches by head were:

```text
0ac7028 Store sandbox=[] Club callback=[DC_COMMERCE_CHECKOUT_ADAPTER_SECRET,DC_COMMERCE_CHECKOUT_ADAPTER_URL,DC_COMMERCE_PROVIDER]
02c1418 Store sandbox=[] Club callback=[]
d73544a Store sandbox=[] Club callback=[]
95a086c Store sandbox=[] Club callback=[DC_COMMERCE_CHECKOUT_ADAPTER_SECRET,DC_COMMERCE_CHECKOUT_ADAPTER_URL,DC_COMMERCE_PROVIDER]
0f4252d Store sandbox=[] Club callback=[DC_COMMERCE_CHECKOUT_ADAPTER_SECRET,DC_COMMERCE_CHECKOUT_ADAPTER_URL,DC_COMMERCE_PROVIDER]
570a490 Store sandbox=[] Club callback=[]
312a716 Store sandbox=[DC_NMI_SANDBOX_ENABLED,DC_NMI_SANDBOX_MERCHANT_ID,DC_NMI_SANDBOX_PRIVATE_API_KEY,DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY] Club callback=[]
0f8636a Store sandbox=[] Club callback=[]
```

| Field group | Code compared and disposition |
| --- | --- |
| A · Sandbox account and three entry fields | PR #3's `scripts/store-functions/store-preview/index.mjs:10–16,44–51,60–65` uses the gated/synthetic path. R13-5's Store runtime at `312a716` reads A's three matched fields by name at `nmi.mjs:26–41` behind the local `DC_NMI_SANDBOX_ENABLED` switch. `index.mjs:15–16` exposes only `payment.tokenizationKey` to the browser, and `nmi.mjs:148–173` applies the private key server-side. `git diff --name-only 87b710f 312a716 -- scripts netlify.toml package.json package-lock.json` returned no paths. The pack targets this Store candidate. PR #3 cannot accept those fields on its current head. |
| A · Hosted namespace compatibility | `nmi.mjs:5,30–37` uses sandbox REST. `scripts/store-preview/nmi-hosted-fields.mjs:3–42` uses the pinned hosted module and its public field. R13-5's SDK audit records browser-host `secure.nmi.com` for frame/issue/lookup. The three matched fields alone do not establish sandbox redemption. MERCHANT SIDE supplies the compatible authorized method. ENGINEER owns a compatible component change if one is required. |
| B · Case and reconciliation approvals | The normal Store browser checkout passes `paymentToken` and `requestId` at `scripts/store-preview/store.mjs:283–302`, with cart validation at `index.mjs:30–70` and first-attempt/record correlation at `synthetic-payment.mjs:43–97`. The provider methods, allowed QA plan and authorized lookup are operational inputs. No additional B environment field was found. |
| C · First charge and independent renewal | `nmi.mjs:66–105` constructs the recurring first charge and reads `transaction_id` and `id`. `synthetic-payment.mjs:74–97` retains original order linkage. The current Store runtime has no configured provider renewal-event consumer or engine lookup adapter. The pack correctly treats the test-only method and retrieval mappings as operational merchant approvals. ENGINEER must reconcile a separately observed provider event. |
| Club draft | `supabase/functions/commerce-checkout/index.ts:114–116` reads the three `DC_COMMERCE_…` fields above. They belong to the Club callback path and are outside the Store account proof. The Club app does not take payment. |
| Isolated runtime and non-payment inputs | `index.mjs:80–89` uses Netlify Dev's `NETLIFY_DEV` and selects `local-store-test-orders`. ENGINEER owns `DC_NMI_SANDBOX_ENABLED`. `shipping.mjs:12–20` reads the existing Gift Box and two shirt fields. They remain separate DAVID-owned quote gates. |
| Live only | `nmi.mjs:15–24,121–155` reads `DC_NMI_LIVE`, `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY` and `DC_NMI_PUBLIC_TOKENIZATION_KEY`. The runtime still has a production helper without a normal production caller and no separate VAR field. DAVID owns secure production entry and the last authorization. The MERCHANT SIDE account and VAR and ENGINEER production runtime are separate launch work. |

An initial direct `npm test` on the PR #3 checkout returned `ERR_MODULE_NOT_FOUND` for `@netlify/blobs`. The detached checkout had no dependencies. ENGINEER installed the lock with `npm ci --ignore-scripts --no-audit --no-fund --cache /workspace/work/r14-1-npm-cache`; it returned `added 48 packages in 1s`. The same SHA then returned:

```text
✔ the deployment boundary exposes named test tokens only in preview and local development
✔ ordinary production and branch contexts cannot open preview order storage
✔ shipping fields follow the book ruling and leave the gift box rate unset
ℹ tests 28
ℹ pass 28
ℹ fail 0
ℹ skipped 0
```

## 4. Pack landing and Q2 arrival

The presence-only shell check read stripped field presence through `os.environ.get`, inspected non-template `.env*` filenames and checked for `.netlify/state.json`. It returned:

```text
DC_NMI_SANDBOX_MERCHANT_ID: ABSENT
DC_NMI_SANDBOX_PRIVATE_API_KEY: ABSENT
DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY: ABSENT
DC_NMI_SANDBOX_ENABLED: ABSENT
NETLIFY_DEV: ABSENT
STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS: ABSENT
STORE_SHIPPING_METHOD: ABSENT
STORE_SHIPPING_HANDLING_CENTS: ABSENT
/workspace/work/r14-1: non-template local env files=0 Netlify local link present=False
/workspace/work/r14-1-store: non-template local env files=0 Netlify local link present=False
/workspace/dustincourageous: non-template local env files=0 Netlify local link present=False
```

The separately scoped Netlify site inventory `netlify_project_manage_env_vars(getAllEnvVars=true)` for `ef2fca5e-08b2-4c3d-960e-e5c2c4fad6be` returned `[]`, with zero selected sandbox, live or shipping key names. That check describes the hosted site only. `rg --files -g '!node_modules' -g '!.git' /workspace/attachments /workspace/library-files /workspace/shared /workspace/scratch | sort` returned only the current engineer bundle. The committed Round 13 record states “A NOT LANDED. B NOT LANDED. C NOT LANDED.” No supplied operational approval or merchant-side evidence changed those states. The historical task’s exact arrival language remains **NOT ESTABLISHED**. [R13-1 landing record][r13-foundation] · [Round 14 David package][r14-pack]

- **A · Authorized NMI sandbox account — NOT LANDED.** Merchant Sale and recurring authority and hosted namespace compatibility are outstanding. All three named isolated Functions fields are absent by presence-only inspection.
- **B · Approved payment scenarios — NOT LANDED.** Merchant approval/decline/ambiguity methods, authorized lookup and mappings, and David's approved QA case matrix were absent from the accessible intake.
- **C · Linked-renewal test method — NOT LANDED.** First-charge response contract, independent renewal method, authorized actor, lookup and mappings, and any needed David-arranged access remain outstanding. The original order linkage is generated at the first authorized charge.
- **Production merchant account and VAR — NOT LANDED.** The charter carries the account and VAR as absent, and no later authorized setup evidence was supplied. Production setup is live-only.
- **Q2 during Round 13 — no arrival or entry established by the committed intake.** R13-3 says “Book One items not found. Physical count blank.” ASIN/Amazon URL, KDP Bookshelf screenshots and the 100-copy order/shipment confirmation each stayed awaiting David. R13-3's four log fields and eight intake fields were blank. The current Store source still uses an empty `dataset.amazonUrl`. Q2 does not gate activation. [Checkpoint][r13-checkpoint]

**R14-5 mode selection is MODE B.**

## 5. PR #2 Club closing state

R13-2’s committed Case A close states “DAVID-TEST-READY on `0ac7028`. David’s signed-in desktop and phone walkthrough and separate merge word remain.” It reverified the prior synthetic walk, used the exact-head local fallback after hosted proxy `HTTP/1.1 403 Forbidden`, and got local `HTTP 200`. The per-step table covers sign-in/child selection/Family PIN, Adventure Home, Bible Basecamp, Bookshelf, Activities Center, Scripture Scramble, Picture Puzzle, Trophy Room, Family Hub, membership settings, Store and Orders. Each exact per-step result appears in the annex and linked record. [R13-2 verbatim checklist and close][quote-lines] · [Authenticated screenshots and output][r13-lines]

Fresh read-back `git show 0ac7028:docs/audits/round6-r6-2/DAVID_TEST.md | sha256sum` returned `ca45430595337d301280be0d871410b6fe1eb5a52cdbf14d18d3a6160fb44e7b  -`. The last edit is `0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3`. R13-2's quoted outputs show `348` tests, `348` passed, `0` failed, `0` skipped and `Edge Function syntax exit 0`, with `14 SQL suites` and `94 Auth/PostgREST checks` in isolated restore. Membership & Settings displayed `Child | $9.99 / month`, `Family | $19.99 / month`, `Ministry or homeschool | $49.00 / month` and paid enrollment closed. Authenticated fixture cart, canceled return and Orders & fulfillment showed the exact returns wording at 1440, 320, 390 and 430 px. Each width logged `26 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors`. The official Netlify resolver's three production guard executions each returned `[0,1]`; marketing main resolved `publish: "."` and `command: "node scripts/social-preview.cjs"`. DAVID owns the real signed-in desktop and phone test and separate merge word. [Acceptance package][club-package] · [R13-2 full record][r13-lines]

## 6. PR #3 Store and legacy mirror closing state

R13-2 quoted `tests 28`, `pass 28`, `fail 0`, `skipped 0` at final `02c141852c5d71665feffe0e977dd1546efb9b42`. Eight synthetic SKU saves returned HTTP 201, eight replays HTTP 200 with the same records, and every record was `payment_gated` with zero charge and fulfillment disabled. Round 13's Store close read “On `02c1418`, David sees the preview catalog, cart and checkout review, gated synthetic confirmation and approved returns text.” The hosted Store deploy metadata matched the head, and the hosted walk returned proxy 403. All eight insertion points read the locked text in the quoted table, including 8/8 persisted order values. [Verbatim per-point quotations][quote-lines] · [R13-2 code and browser output][r13-lines]

The mirror `dustin-courageous-netlify/shipping-returns.html:6` already contains “All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.” R13-2 quotes the older wording on predecessor `9aa30f4` as “Shipping and return details will be published before direct website orders open. Until then, book purchases may be fulfilled through third-party retailers or publishing platforms under their applicable shipping and return policies.” The landing is `02c1418`, a one-file mirror patch. Disposition for R14-2 is direct reverification. DAVID owns the visibly unset `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`; R14-5 owns the account-backed proof. [Mirror commit](https://github.com/eaglevisiondigital/dustincourageous/commit/02c141852c5d71665feffe0e977dd1546efb9b42)

## 7. TLC 3 and TLC 4

**TLC 3 — NOT ESTABLISHED in Round 13.** The R13-2 Club record verified routes, game styles and shell widths. Its screenshot inventory has no rendered hero evidence. R13-6 spot-checked navy game panels and shell widths. Neither establishes the text on a rendered hero, its desktop/phone geometry or a correcting commit. Fresh source read-back on `0ac7028` returned `object-fit: cover; object-position: center center;` at `approved-skin.css:144`, then `object-fit: cover;` at line 388. `App.tsx:908` references `home-hero-art.webp` on Adventure Home, and `approved-polish.css:822–832` uses that shared asset on Bible Basecamp, My Books and Trophy Room with `right center/auto 116%`. Those are source leads for verification. The bundle's reported “EAR HERE!” is a chartered defect until desktop and phone observations establish the actual per-surface result. R14-2 owns the rendered check and template repair. [Round 13 screenshots and browser log][r13-lines] · [Club spot results][r13-close]

**TLC 4 — partial route coverage, full-scroll closure NOT ESTABLISHED in Round 13.** The Case A table and 26 measured routes at each width cover Adventure Home, Bible Basecamp, Bookshelf, Activities, games, Trophy, Family Overview, Family, Groups and Events, membership and the commerce placements. `club-browser.log` includes local Picture Puzzle board scroll data. `git ls-tree -r --name-only 95a086c docs/audits/round13-r13-2` showed no hero or full-scroll-named files, and reviewing the committed browser/closure records did not locate a full-scroll test, comprehensive kids personal and Family Hub surface coverage, per-surface scroll findings or defect closures. R14-2 owns executing and recording that full-scroll pass. [R13-2 coverage][quote-lines] · [R13-6 Club spot result][r13-close]

## 8. December 3 checkpoint and Book One position

At `0f4252de1bd44b0fa347da6c6b6028624d1c2731`, path `docs/launch/2026-11-29-round7-book-one-checkpoint.md`, R13-3 says “STANDING VERIFIED-ARMED for Thursday, December 3, 2026 at 11:59 p.m. Central” and “Book One items not found. Physical count blank.” The source quotes `PASS R13-3: 8 canonical intake fields and 4 checkpoint log fields, all blank`. [Exact checkpoint fields and output][quote-checkpoint]

| Field | R13-3 read-back as written |
| --- | --- |
| Confirmation source | Blank pending David’s source evidence and physical receipt confirmation |
| Confirmation date and time received, Central | Blank pending intake |
| Edition or format | Blank pending identification from the supplied evidence |
| Count ordered | Blank pending order confirmation |
| Count shipped | Blank pending shipment confirmation |
| Expected or actual delivery date | Blank pending delivery evidence |
| Count physically confirmed | Blank pending the count David confirms in hand |
| Evidence filing location and reference | Blank pending evidence filing |
| Status or flag | Blank pending the checkpoint outcome |
| Date and time checked, Central | Blank pending the checkpoint check |
| Missing evidence or confirmed shortfall | Blank pending the checkpoint check |
| Follow-up owner | Blank in the log pending the outcome. David owns the outstanding supply and physical count confirmation. |

The engineer logs `Book One inventory unconfirmed` at the deadline if confirmation is missing, or `Book One inventory shortfall` if confirmed physical stock is below 100. The flag holds stock claims and dependent fulfillment promises. R13-3's verified quote shows Gift Box holds with a null rate, standard mixed quotes `[799,null]`, priority `[1499,null]`, and book-only standard two copies `1598` / priority one copy `1499`. The merchant/VAR slip past December 2 carries live activation forward while gated Store, draft Club, Q2 intake and launch records continue. [Canonical checkpoint and Q2 intake][r13-checkpoint]

## 9. Inventory, Mode B execution and David list

- R13-4 `570a49011f71a6625d8c3d4ac364a2c6b44c7706`, `docs/launch/2026-11-30-round13-launch-gate-inventory.md`, recovered with every gate, verdict, owner and action verbatim. R13-6 states “63 gates, 16 READY and 47 NOT READY, with one owner each.” [Complete quoted R13-4 inventory][quote-inventory]
- R13-5 `312a71609e64fda353f028b0ce48ac570d8a3cbe`, `docs/launch/2026-11-30-round13-nmi-rehearsal.md`, ran Mode B. It recorded `LOOPBACK REHEARSAL PASS: 5 account-path variants; 3 sandbox shipping holds with separate synthetic receipts; 3 linked fixture renewals; decline/failure/duplicate covered; actual NMI calls=0`. The per-SKU results, source walk, code verdicts and per-step closure remain in their original wording in the annex. Secure entry and post-credential verification were A/B/C pack-gated. Preflight, books and the provider safety cases were rehearsed with A/B holds. Merchandise additionally requires the separate David quotes. Club first charges were rehearsed with A/B/C holds. Linked renewal was rehearsed on loopback with the provider method under C. Price validation was rehearsed with its two distinct 400 responses. These reconcile to the recovered pack's Steps 0–7. The default public production caller, durable production reconciliation/recovery, fulfillment, entitlement and verified renewal-event handling remain ENGINEER work. [Complete quoted R13-5 execution][quote-rehearsal]
- R13-6 `0f8636a6cbc53b43e8be18cf4276749e02d17f77`, `docs/audits/round13-r13-6/README.md`, closed “NOT READY FOR PRODUCTION” and “The site cannot take a payment.” Its full David list is preserved. It includes independent Gift Box test quote authorization if needed, the shirt quote/method and white sample, signed-in acceptance and separate merge word, all Q2 items including physical receipt, production secure field entry, and live-switch word last. [Complete quoted R13-6 verdict and list][quote-close]

## Record and ancestry checks

`git diff --cached --check` returned no output. A Python Markdown-row comparison and `git merge-base --is-ancestor` checks returned:

```text
PASS R13/R14 pack row names and order identical, all 20 activation entries have a landing state
PASS grouped order and exact safety-case rows copied through the full one-pass script
PASS all four excluded Round 12 revisions outside R14-1 ancestry
PASS Store opening anchor
PASS R13-1 source anchor
```

[excerpts]: ../audits/round14-r14-1/round13-committed-excerpts.md
[quote-foundation]: ../audits/round14-r14-1/round13-committed-excerpts.md#r13-1-foundation
[quote-pack]: ../audits/round14-r14-1/round13-committed-excerpts.md#r13-1-pack
[quote-lines]: ../audits/round14-r14-1/round13-committed-excerpts.md#r13-2
[quote-checkpoint]: ../audits/round14-r14-1/round13-committed-excerpts.md#r13-3
[quote-inventory]: ../audits/round14-r14-1/round13-committed-excerpts.md#r13-4
[quote-rehearsal]: ../audits/round14-r14-1/round13-committed-excerpts.md#r13-5
[quote-close]: ../audits/round14-r14-1/round13-committed-excerpts.md#r13-6
[r14-pack]: 2026-11-30-round14-activation-input-pack.md
[r13-foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/52c214b24c38445509c93688bdd027befe7e7626/docs/launch/2026-11-30-round13-foundation.md
[r13-pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/d73544a09ada2266cdf6fc8f3c16a89e7091b178/docs/launch/2026-11-30-round13-activation-input-pack.md
[r13-lines]: https://github.com/eaglevisiondigital/dustincourageous/blob/95a086c61fe0f2b493a08a07eb44c269eca17c89/docs/audits/round13-r13-2/README.md
[r13-checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/0f4252de1bd44b0fa347da6c6b6028624d1c2731/docs/launch/2026-11-29-round7-book-one-checkpoint.md#round-13-checkpoint-verification
[r13-inventory]: https://github.com/eaglevisiondigital/dustincourageous/blob/570a49011f71a6625d8c3d4ac364a2c6b44c7706/docs/launch/2026-11-30-round13-launch-gate-inventory.md
[r13-rehearsal]: https://github.com/eaglevisiondigital/dustincourageous/blob/312a71609e64fda353f028b0ce48ac570d8a3cbe/docs/launch/2026-11-30-round13-nmi-rehearsal.md
[r13-close]: https://github.com/eaglevisiondigital/dustincourageous/blob/0f8636a6cbc53b43e8be18cf4276749e02d17f77/docs/audits/round13-r13-6/README.md
[club-package]: https://github.com/eaglevisiondigital/dustincourageous/blob/0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3/docs/audits/round6-r6-2/DAVID_TEST.md
````

## R14-1 Activation Input Pack and one-pass script

[GitHub source at `e534465c15d7e221ae0a143bcee0736eb2689f2b`](https://github.com/eaglevisiondigital/dustincourageous/blob/e534465c15d7e221ae0a143bcee0736eb2689f2b/docs/launch/2026-11-30-round14-activation-input-pack.md)

````markdown
# David package · Activation Input Pack

Repository `eaglevisiondigital/dustincourageous`. Remote `https://github.com/eaglevisiondigital/dustincourageous.git`. Handoff R14-1, November 30, 2026 Central.

**NOT READY FOR PRODUCTION. The site cannot take a payment.** This pack covers the isolated, authorized NMI test sequence. Once the merchant-side inputs are ready, David completes secure field entry, one QA approval matrix and any operator access in one short session. Account values go directly into the masked local prompt or approved local secret store for the isolated Netlify Dev Functions process. The evidence carries only field names, destinations and presence or approval status. [Round 14 foundation][foundation] · [Prior pack, verbatim][r13-pack]

## Landing and the David session

| Sitting | Landing | Exact outstanding input and destination |
| --- | --- | --- |
| A · Authorized sandbox | **NOT LANDED** | MERCHANT SIDE confirmation of sandbox Sale and recurring authority and same-account hosted tokenization compatibility in the approved merchant channel. `DC_NMI_SANDBOX_MERCHANT_ID`, `DC_NMI_SANDBOX_PRIVATE_API_KEY`, `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` all absent from the isolated runner. DAVID makes one masked entry for each after merchant supply. |
| B · Scenario approval | **NOT LANDED** | MERCHANT SIDE approved sandbox approval, decline and ambiguity methods and authorized transaction lookup with actor and mappings. DAVID's approved matrix is outstanding in the internal QA plan for the named eight SKU cases, linked renewal per tier and three safety categories. |
| C · Linked renewal | **NOT LANDED** | MERCHANT SIDE first Sale and response contract and independent renewal operation/observation, actor, authorized lookup and field mapping. DAVID arranges any access required by that approved method. ENGINEER's original order/subscription linkage is generated in the first executed test charge. |

The Round 14 presence-only check found all three account fields absent in the isolated destination. The separate hosted site listing returned zero variable records. The accessible intake and committed evidence carried no later approvals or merchant setup receipt. R14-5 uses Mode B. Prepare the secure field route, one internal QA matrix and any required operator access together. Merchant-side confirmation and secure supply are a prerequisite for each affected case. [Configuration read-back and source boundary][foundation]

## A. Authorized sandbox account

| Exact field or operational input | Value kind and source | Owner and secure route | Exact destination | Proof unblocked and engineer's next action | Landing |
| --- | --- | --- | --- | --- | --- |
| Authorized sandbox Sale and recurring capability | Authorization for one-time Sale and recurring operations from MERCHANT SIDE for a single Eagle Vision Payments NMI sandbox account. | MERCHANT SIDE confirms the approved capabilities and status using the merchant channel and account console. | Authorized NMI sandbox account's Sale and recurring features. | Adapter invocation, sandbox endpoint and first charge. ENGINEER checks all three account fields came from the same authorized test account and verifies both provider request paths after the preflight. | **NOT LANDED** |
| `DC_NMI_SANDBOX_MERCHANT_ID` | Sandbox merchant identifier supplied by MERCHANT SIDE for that authorized account. | DAVID enters it himself in the masked prompt or approved local secret store. | Isolated local Netlify Dev Functions environment, read by `previewPaymentGate` through `Netlify.env.get`. | Activation gate. ENGINEER checks field presence by name and verifies `payment.mode=sandbox` on the local GET. Merchant confirmation establishes that the three fields match. | **NOT LANDED** |
| `DC_NMI_SANDBOX_PRIVATE_API_KEY` | Private REST test API security key supplied by MERCHANT SIDE for the same account. | DAVID enters it himself through the same masked local route. | Same isolated local Functions environment. The server-side adapter uses it for the authorization header at `https://sandbox.nmi.com/api/v5`. | Account adapter, test response, order and confirmation. ENGINEER verifies the server-only test request and matches the provider reference with the local ledger. | **NOT LANDED** |
| `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | Matched public NMI Payment Component test key supplied by MERCHANT SIDE from that account's Merchant Keys. | DAVID enters it himself through the same masked local route. | Same local Functions environment; GET `/api/store-preview` exposes the public field as `payment.tokenizationKey` for the isolated browser component. | Token issuance and forwarding. Following the compatibility confirmation below, ENGINEER verifies hosted issuance and same-account sandbox REST redemption via the normal checkout POST. | **NOT LANDED** |
| Hosted-field test namespace and sandbox redemption compatibility | Capability decision for the matched public test key with pinned `@nmipayments/nmi-pay@1.1.1`. The package uses `secure.nmi.com/token/inline.php`, `/token/api/create` and `/token/api/lookup`; the app's REST origin is `sandbox.nmi.com/api/v5`. MERCHANT SIDE confirms the hosted paths use the authorized test namespace and yield a test token the same account's sandbox REST API accepts. | MERCHANT SIDE confirms by capability and method name in the approved merchant channel. DAVID enters the existing public field once as above. | Authorized test account, pinned hosted payment component and fixed sandbox REST service. This capability uses no extra environment field. | Tokenized payment. ENGINEER checks confirmed origin and test namespace before card entry and verifies sandbox token redemption during the first book case. If the provider cannot confirm compatibility, ENGINEER holds all provider submissions and owns any authorized sandbox-specific widget integration. | **NOT LANDED** |

## B. Scenario approval

DAVID approves one case matrix by name and status in the internal QA plan. MERCHANT SIDE supplies the approved provider mechanisms in its secure channel. The browser's provider component handles approved test-card data. It sends a single-use `paymentToken` on the app's local POST. Scenario approvals are operational inputs recorded in the plan. [Successor source][candidate] · [Round 12 rehearsal][r12-rehearsal]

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

| Exact field or operational input | Value kind and source | Owner and secure route | Exact destination | Proof unblocked and engineer's next action | Landing |
| --- | --- | --- | --- | --- | --- |
| Card-hosted-fields first Sale and response contract | MERCHANT SIDE confirms that account and card token support the actual subscription request's immediate first Sale with distinct transaction and subscription references. The code supplies `type`, `amount`, `plan_amount`, `plan_payments`, `month_frequency`, `day_of_month`, `start_date`, `payment_details.payment_token` and `order_details.order_id`. | MERCHANT SIDE confirms capabilities and response field names in the approved merchant channel. | Authorized NMI sandbox `/subscriptions` endpoint and account's card-hosted-field workflow. | Recurring first charge. ENGINEER confirms a genuine first test Sale using `transaction_id` and the separate subscription `id` and verifies both in provider lookup. | **NOT LANDED** |
| Authorized linked-renewal operation or observation plus lookup | MERCHANT SIDE supplies a permitted test-only method that produces or exposes an independent renewal for the original subscription, plus its authorized actor and authenticated retrieval path. | MERCHANT SIDE names operation, actor and lookup/report in the approved merchant channel. | Authorized NMI sandbox account and subscription/transaction lookup or authenticated report. The application has no renewal-method environment field. | Linked renewal. ENGINEER executes or observes the approved operation and reconciles its result. If it supplies schedule creation only, quote that exact stop and leave linked-renewal proof open. | **NOT LANDED** |
| Provider renewal record's distinct reference, subscription link, amount, status and time | Exact field names in the provider lookup or report for the approved method. MERCHANT SIDE supplies the schema once the method is identified. | MERCHANT SIDE names the mappings in the merchant channel. The authorized operator retrieves evidence in the approved test account. | Provider subscription/transaction lookup or report and sanitized test case evidence. | Linked renewal. ENGINEER verifies a distinct renewal reference, same subscription, original order correlation, expected amount, test outcome and time. | **NOT LANDED** |
| Secure operator access if needed | Access authorization for the actor named by the approved renewal method, obtained through the approved account route. | DAVID arranges access through that route if the method requires it. | Authorized NMI test account or lookup interface specified by the method. | Test renewal and evidence retrieval. ENGINEER verifies the authorized actor can run or observe the method before beginning the sequence. | **NOT LANDED** |
| Original order and subscription linkage | Checkout and provider fields generated in the first charge: `order.id`, `order.payment.reference`, `order.subscription.id`, `order.subscription.monthlyCents`, `order.subscription.nextBillingDate`, provider `transaction_id` and `id`, and request `order_details.order_id`. | ENGINEER records sanitized correlations from the authorized test; the authorized operator retrieves provider records through the approved account route. | Isolated local order ledger and permitted provider lookup, with references redacted in the evidence. | Linked renewal. ENGINEER maps each original order and first transaction to its subscription and the independent renewal, with Club access held. | **PENDING FIRST AUTHORIZED CHARGE** |

All 20 Round 13 rows carry forward, including the inherited hosted component compatibility and authorized provider lookup. R14-5 found no additional entry. The same public field is entered once. ENGINEER sets `DC_NMI_SANDBOX_ENABLED` only in the isolated Functions process. Netlify Dev supplies `NETLIFY_DEV` for context and the isolated ledger. The code fixes the sandbox REST origin. Provider lookup, linked renewal and production VAR use the authorized operational routes named in this pack. [Round 13 pack][r13-pack] · [Round 14 execution][r14-rehearsal]

## One-pass execution

Use the immutable [sandbox runtime][candidate] descended from PR #3. Draft PR #3 at `02c1418` serves the gated synthetic Store preview. The order and expected proof carry forward from the Round 13 pack. Step 0 clarifies the branch for partial approvals. Step 1 adds the R14-5 evidence successor with identical runtime files. Step 6a keeps the two corrected HTTP 400 cases and explicitly checks pricing with no payment token. A/B/C, expected evidence and the live-only sequence all carry forward. [Original one-pass script][r13-pack] · [Round 14 reconciliation][r14-rehearsal]

Keep browser HARs, request bodies, account values and token material out of the durable record. Use case names, status lines, amounts, affirmative linkage checks and masked references in the proof.

| Order | Action on landing | Required evidence and next step |
| --- | --- | --- |
| 0. Secure entry in one David session | MERCHANT SIDE supplies A's capability and token-namespace confirmations, B's provider methods and lookup, and C's first-charge and linked-renewal method. DAVID enters the three A fields in one secure session, approves the available B cases in one QA plan, and arranges C access if required. ENGINEER checks landed status per required entry, account match, lookup schema and authorized actor before each applicable case. | Record only presence/approval and destination by field, plus who can retrieve provider-side test results. With account and scope authorized, run preflight. In a partial landing, run only independently authorized cases and name each held case, field and owner. If C’s first-charge contract is unresolved, hold the Club first charges. If only the renewal method is unresolved, preserve completed first-charge evidence and hold the linked renewals. If token namespace or account authority is unresolved, hold provider submissions before entering test card data. |
| 1. Isolated normal runtime preflight | On the pinned sandbox candidate in a fresh local checkout, first verify `git rev-parse HEAD` reports `87b710fb1292f6fbc2a6f5b9d4c445b069f20395` or a matching R13-5/R14-5 evidence successor. R14-5 checked `5b4eea0598c852eecec398e6e2b4787e13ea8e77` with `git diff 87b710f 5b4eea0 -- scripts netlify.toml package.json package-lock.json` and found no runtime differences. Then run locked `npm ci --ignore-scripts --no-audit --no-fund` with a writable cache and `node scripts/build-store-preview.cjs`. Start Netlify Dev offline on the isolated local machine using the previously exercised CLI 27.20.1 recipe `netlify dev --offline --internal-disable-edge-functions --port 48893`; use `http://127.0.0.1:48893/store-preview/` and no public tunnel. In that process use the injected `NETLIFY_DEV` and set the engineer-only `DC_NMI_SANDBOX_ENABLED=true` switch. Verify `GET /api/store-preview` against that same loopback origin using a presence-only check. | Quote `Loaded function store-preview`, HTTP 200, `payment.mode=sandbox`, `payment.live=false`, only designated public tokenization field present, correct runtime SHA, and isolated ledger selection `local-store-test-orders`. Do not print the GET body. Use a fresh browser context and confirm it mounts authorized test hosted fields in a complete review after the A compatibility approval. A synthetic mode, unexpected origin, absent field, or non-isolated context stops provider submissions. If passed, run books. |
| 2. Book One one-time Sales | Use two one-item normal browser checkouts: `BOOK1-PB` with standard shipping and `BOOK1-HC` with priority, each with a fresh checkout ID. Enter the approved sandbox test scenario only through the hosted fields. The normal POST must invoke the default Store Function, account gateway and `/payments/sale`. | For each, quote HTTP 201, `sandbox_confirmed`, exact test amount 2298 or 3498 cents and respective shipping 799 or 1499 cents, browser receipt, zero actual charge and disabled fulfillment. Match `order.id`, `order.payment.reference` and the provider's sandbox Sale `id`, amount, outcome and time. If the first token redemption cannot be confirmed, stop succeeding provider cases and record the exact owner/dependency. Then run independently quoted merchandise. |
| 3. Gift Box and shirts | Check DAVID-approved separate merchandise quotes in the isolated runtime. Use one-unit carts for `GIFT-BOX`, `SHIRT-KIDS` and `SHIRT-ADULT` on the same Store route and approved hosted Sale scenario. The three server merchandise amounts are 6999, 1999 and 2500 cents, each plus its own approved quote. | For each eligible case, quote complete quote, server total, HTTP 201, `sandbox_confirmed`, receipt, zero actual charge and disabled fulfillment, and reconcile provider reference/amount/status as for books. For a missing quote, record `422 sandbox_shipping_unset` or the matching browser quote hold, the exact missing field and DAVID as owner. Use the book rate only for books. Then run Club independently. |
| 4. Club first charges | For `CLUB-CHILD`, `CLUB-FAMILY` and `CLUB-MINISTRY`, submit three fresh one-tier checkouts through normal Store hosted fields and the same Function. Verify the authorized card up-front Sale uses `/subscriptions`. | Each passing case shows HTTP 201, `sandbox_confirmed`, first charge and monthly cents 999, 1999 or 4900, paired but distinct first transaction `transaction_id` and subscription `id`, expected next date, receipt, zero actual charge and no Club access/fulfillment. Match the first transaction to `order.payment.reference` and subscription to `order.subscription.id`. Record exact missing-contract or response stops by tier, then run linked renewal for established first charges. |
| 5. Linked renewal | Use Sitting C's exact method with its authorized actor on each established subscription. Retrieve the independent renewal from the approved lookup/report. Reconcile it using the exact provider field mapping with the initial transaction, subscription, original local order tag, amount, status and time. | Quote the distinct provider test renewal outcome, verified same subscription and original order, amount/time check and access held. If only schedule setup exists or a first charge is unproven, name that exact hold, owner and tier. A method that cannot produce independent evidence stays MERCHANT SIDE-owned. Then run safety. |
| 6a. Tampered price | On the already configured local route, send two fresh same-origin POST requests with a valid one-item cart structure, one with an extra client-supplied total-price field and one with a cart-line price field. Both use the normal route without card or token data. | Quote HTTP 400 and `Send a preview request ID and a nonempty cart.` for the total-price field. Quote HTTP 400 and `Choose a valid item and quantity for each cart line.` for the cart-line price field. Verify zero provider dispatches and zero new checkout records for both. Then run decline/failure. |
| 6b. Decline and ambiguous failure | Using two independent approved provider scenarios and fresh checkout IDs, submit the agreed one-tier Club card cases through the hosted fields. Check the browser result and authoritative sandbox lookup for the same attempts using the approved checkout-reference correlation and authorized actor. For uncertain failure retain the original checkout ID and use only the approved lookup or same-checkout replay. | Quote decline HTTP 402 `test_payment_declined` and uncertain outcome HTTP 409 `test_payment_unknown` if observed, corresponding buyer messages, no approved local order, no Club access or receipt, and the observed provider transaction/subscription count. If the provider outcome is itself uncertain, preserve the held state and the provider-side reconciliation remainder. Then run duplicate. |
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

[foundation]: ./2026-11-30-round14-foundation.md
[r13-pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/d73544a09ada2266cdf6fc8f3c16a89e7091b178/docs/launch/2026-11-30-round13-activation-input-pack.md
[r13-close]: https://github.com/eaglevisiondigital/dustincourageous/blob/0f8636a6cbc53b43e8be18cf4276749e02d17f77/docs/audits/round13-r13-6/README.md#complete-david-list
[r14-rehearsal]: https://github.com/eaglevisiondigital/dustincourageous/blob/r14-5/docs/launch/2026-11-30-round14-nmi-rehearsal.md
[candidate]: https://github.com/eaglevisiondigital/dustincourageous/commit/87b710fb1292f6fbc2a6f5b9d4c445b069f20395
[r12-rehearsal]: https://github.com/eaglevisiondigital/dustincourageous/blob/cf0fbcae609da2b0a5fb9ed7804b63443c4d6673/docs/launch/2026-11-30-round12-nmi-rehearsal.md
[shipping]: https://github.com/eaglevisiondigital/dustincourageous/blob/87b710fb1292f6fbc2a6f5b9d4c445b069f20395/scripts/store-functions/store-preview/shipping.mjs
[live]: https://github.com/eaglevisiondigital/dustincourageous/blob/87b710fb1292f6fbc2a6f5b9d4c445b069f20395/scripts/store-functions/store-preview/nmi.mjs#L121-L146
````

## R14-2 draft verification, TLC and returns

[GitHub source at `80be83846eaf974cae7960f21859523924a42bf0`](https://github.com/eaglevisiondigital/dustincourageous/blob/80be83846eaf974cae7960f21859523924a42bf0/docs/audits/round14-r14-2/README.md)

````markdown
# R14-2 Club and Store draft verification

Working repository `eaglevisiondigital/dustincourageous`, remote `https://github.com/eaglevisiondigital/dustincourageous.git`.

Netlify reports production deploy `6aa23a457443fc00089deafe` ready from main `57b37be469569b909095172de0cd5bc392a755b8` with `available_functions: []`. The site cannot take a payment. Both draft PRs remain held for their stated release gates. [Production deploy](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe) · [PR #2](https://github.com/eaglevisiondigital/dustincourageous/pull/2) · [PR #3](https://github.com/eaglevisiondigital/dustincourageous/pull/3)

## What Round 13 left

The opening GitHub read-back agreed with R14-1. PR #2 opened at `0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3`, ahead of the expected `4a99cb6` only in its acceptance instructions. PR #3 opened at `02c141852c5d71665feffe0e977dd1546efb9b42`. R13-2 recorded Case A for the Club, including the exact local fallback when the hosted Club alias returned proxy 403. R13-2 closed the legacy Store mirror as already verbatim and documented its original landing at `02c1418`. The Round 13 TLC 3 and TLC 4 closure evidence was a named record gap. Round 14 reproduced the hero defect and executed a new full-scroll review. [R14-1 foundation](https://github.com/eaglevisiondigital/dustincourageous/blob/e534465c15d7e221ae0a143bcee0736eb2689f2b/docs/launch/2026-11-30-round14-foundation.md) · [R13-2 record](https://github.com/eaglevisiondigital/dustincourageous/blob/95a086c61fe0f2b493a08a07eb44c269eca17c89/docs/audits/round13-r13-2/README.md)

## Club

PR #2's runtime successor is `c06b8f68c7f23d030444ff4aa373dc83b08f8aef`. The test package is `docs/audits/round6-r6-2/DAVID_TEST.md`, last edited at `0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3`. `git show` read back its full contents from the candidate and the digest was `ca45430595337d301280be0d871410b6fe1eb5a52cdbf14d18d3a6160fb44e7b`. It specifies the same-SHA preview or exact checkout, signed-in desktop and phone, Sally, Kid View and PIN, eight walkthrough surfaces, the tier cards and authenticated Store and Orders checks. [Test package](https://github.com/eaglevisiondigital/dustincourageous/blob/c06b8f68c7f23d030444ff4aa373dc83b08f8aef/docs/audits/round6-r6-2/DAVID_TEST.md) · [Full read-back](package-readback.log)

The hosted alias probe printed `curl: (56) CONNECT tunnel failed, response 403`. Vite's exact candidate checkout returned `HTTP 200`. [Probe and head outputs](heads-and-preview.log) Chromium used an isolated synthetic household, prerecorded application fixtures and actual local UI controls. The fixture requests never reached hosted Auth or family records. The real local Supabase integration was tested separately.

| Walkthrough step | Result |
| --- | --- |
| Preview or exact checkout | PASS on the documented exact local fallback, HTTP 200. Hosted alias blocked by proxy 403. |
| Sign in, select Sally, lock | PASS. Sign In form returned synthetic Auth HTTP 200. Sally's View Adventure opened “Hey, Sally!”. Unlock Family Hub remained reachable in locked view and local PIN RPC returned HTTP 200. |
| Adventure Home | PASS. Three child selections rendered the shared template and correctly personalized copy. See the home row and child rows in the [scroll record](scroll-results.md). |
| Bible Basecamp | PASS. Chromium read the full KJV text of 2 Timothy 1:7. Memory, Devotionals, Who I Am, and Prayer opened and scrolled. |
| My Books | PASS. The No-Fear Secret™ rendered all seven required Book Adventure rows. |
| Activities Center | PASS. The approved Activities sign and four cards render on the existing activity template. Scripture Scramble and Picture Puzzle opened and their controls were exercised. |
| Scripture Scramble | PASS. The card remained navy. A tile could be placed, a hint rendered, and Read the Verse opened the verse. |
| Picture Puzzle | PASS. The card remained navy. The Champion board held 40 pieces, two selections swapped pieces, and the phone workbench scrolled within its panel. |
| Trophy Room | PASS. The selected child's Trophy Room reached document end at each measured width. |
| Family Hub | PASS. Family Overview and child progress/rewards/notification/reading panels, Family, Groups, Events, Store, and four Settings tabs reached document end. |
| Settings and authenticated Store/Orders | PASS. Chromium read three ruled monthly tiers and the exact locked policy in the populated cart, canceled checkout return and Orders & fulfillment. Checkout remained disabled. |

[Ordered browser and full-scroll output](club-browser.log) · [Per-surface geometry](scroll-results.md) · [Desktop tiers](screenshots/desktop-membership-tiers.jpg) · [Phone tiers](screenshots/phone-390-membership-tiers.jpg)

Club and Store both load `shared/club-membership-tiers.json`. `git show …:shared/club-membership-tiers.json | sha256sum` returned `8dabea2fe220203d9d2bc42b9aa1eea6bca44781746a83055c2bf6ab494d0841` on both lines. Chromium read Child `$9.99 / month`, Family `$19.99 / month`, and Ministry or homeschool `$49.00 / month`. Settings showed “Paid enrollment is not open yet. Offered by Dustin Courageous LLC, DBA Dustin Courageous.” The paid section contained zero enrollment buttons. [Club output](club-browser.log) · [Store tier output](store-runtime-verification.log)

After redirecting the default read-only npm cache to the workspace, `npm ci --ignore-scripts` installed the exact lockfile. The fresh local equivalent of the build job ran `npm run build`, `npm test`, and the checked-in CI TypeScript Edge syntax command on `c06b8f6`. GitHub Actions separately reports both exact-head jobs completed successfully. [Output](club-checks.log) · [Exact-head Club CI](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46424066491)

```text
ℹ tests 348
ℹ pass 348
ℹ fail 0
ℹ skipped 0
Edge Function syntax exit 0
```

The first local platform launch stopped during the CLI Auth and Storage container health gate, which interrupted the database checkout concurrency run with “the database system is shutting down”. The recovery used pinned Supabase CLI `2.118.0`, the official GHCR image registry, `--ignore-health-check`, and omitted unused Storage API. The fixed-port local Auth/PostgREST checks themselves then established successful service behavior. In one isolated lifecycle the deterministic generation, 14 named SQL suites, concurrency, 94 Auth/PostgREST tests, post-test catalog/ACL/paused-schedule comparison and teardown all passed. [Restore command output](restore.log)

```text
Generated 121 tables, 25 views, 219 functions; SHA256 5f6b856a914919fff2d7462edda0f21f6f1453a0ac374541b4ef4336eeb986b5
PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification
PASS: 94 Auth/PostgREST checks; synthetic data remains only in disposable container for teardown
Catalog, security invariants and paused schedule verification passed
Stopped supabase local development setup.
```

The official `@netlify/config@25.7.0` resolver checked automatic Club discovery, explicit Club package and root-only fallback. In all three production resolutions `ignore: exit 0` skipped regular builds and `command: exit 1` failed before a build hook could produce Club assets. Both shell commands were actually executed, yielding `guardExits: [0,1]`. Preview and branch contexts resolved to `club-app/dist` with the SPA rewrite. Production on main resolves to `publish: "."` and `node scripts/social-preview.cjs`. [Resolver output](netlify-resolution.log)

**Club close.** PR #2 stands **DAVID-TEST-READY** at `c06b8f6` on the documented exact-checkout route. David owns the signed-in desktop and phone walkthrough and his separate merge word. The merge is HELD.

## TLC 3 and TLC 4

**TLC 3 CLOSED.** On `0ac7028`, desktop Adventure Home clipped the “NO FEAR HERE!” image at the right edge. The Book count, Bible mark and Trophy medallion covered portions of the sign. Phone Adventure Home and Family Overview hid the sign, Bible and Books let text run over it, and the separate Activities artwork cropped its approved “ADVENTURE AWAITS!” sign. Desktop Family Overview and phone Trophy were included for regression coverage. The first candidate showed the complete Family sign source but 320 px Family copy still covered it. `c06b8f6` anchors shared art at the sign edge, reserves the sign area for the responsive heading/copy and the desktop status marks, and adjusts narrow image crop sizing. It preserves both approved images. [Correcting commit](https://github.com/eaglevisiondigital/dustincourageous/commit/c06b8f68c7f23d030444ff4aa373dc83b08f8aef) · [Before desktop](screenshots/before-desktop-heroes.jpg) · [Before phone](screenshots/before-phone-390-heroes.jpg)

| Surface | Desktop | Phone |
| --- | --- | --- |
| Adventure Home, Sally | [1440](screenshots/desktop-kid-home.jpg) | [390](screenshots/phone-390-kid-home.jpg) |
| Adventure Home, QA Comet | [1440](screenshots/desktop-kid-personal-comet.jpg) | [390](screenshots/phone-390-kid-personal-comet.jpg) |
| Adventure Home, QA Nova | [1440](screenshots/desktop-kid-personal-nova.jpg) | [390](screenshots/phone-390-kid-personal-nova.jpg) |
| Bible Basecamp | [1440](screenshots/desktop-kid-bible.jpg) | [390](screenshots/phone-390-kid-bible.jpg) |
| My Books | [1440](screenshots/desktop-kid-books.jpg) | [390](screenshots/phone-390-kid-books.jpg) |
| Trophy Room | [1440](screenshots/desktop-kid-trophies.jpg) | [390](screenshots/phone-390-kid-trophies.jpg) |
| Family Overview | [1440](screenshots/desktop-family-overview.jpg) | [320](screenshots/phone-320-family-overview.jpg) · [390](screenshots/phone-390-family-overview.jpg) |
| Activities Center | [1440](screenshots/desktop-kid-activities.jpg) | [390](screenshots/phone-390-kid-activities.jpg) |

**TLC 4 CLOSED for the exercised Kid View and Family Hub surfaces.** The per-surface log records start, final scroll offset, document limit and viewport width. Screenshots accompany the affected hero surfaces plus key full-length routes. The fixture exercises published UI with synthetic household data and the available, gated Book One shelf. David's authenticated hosted walkthrough still owns account-specific acceptance. [Per-surface checklist and measurements](scroll-results.md) · [Browser log](club-browser.log)

## Store

PR #3 advanced from `02c1418` to `3b3504de19719d7b0938a49e8c86ee7dc2a5529c`. `git diff --exit-code 02c1418 3b3504d -- scripts netlify.toml package.json package-lock.json` exited 0. The successor changes three book-date HTML surfaces. R14-5's activation rehearsal is independently tracked on its handoff branch. [Store successor](https://github.com/eaglevisiondigital/dustincourageous/commit/3b3504de19719d7b0938a49e8c86ee7dc2a5529c) · [Exact-head Store CI](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46423154251) · [Ready exact-head preview metadata](https://app.netlify.com/projects/dustincourageous/deploys/6b0d7210860a99f5f226e063)

Local `npm test` returned 28 tests, 28 pass, 0 fail, 0 skipped. The existing Chromium walkthrough exercised all eight products or variants against the actual preview handler with disposable local storage, saving each once with HTTP 201 and replaying the same order with HTTP 200. Each record kept `payment_gated`, `"chargeCents": 0`, and `"fulfillment": "disabled"`. Netlify metadata reported the exact preview ready. Direct browser access from the cloud returned proxy 403, so the rendered verification used the exact local revision marker. [Quoted tests and browser statuses](store-checks.log) · [Individual orders and index](store-orders) · [Store spot checks](store-runtime-verification.log)

The approved dates are established by `79f042d` and the dated README entries in `06e2a40`. The stale homepage launch cards, series roadmap and collection cards, their legacy mirror, and the legacy Books page progressed from “August 31, 2026” / “September 30, 2026” to “September 30, 2026” / “October 30, 2026”. Chromium rechecked both titles and dates on `/books.html`, the homepage and both mirror pages at 1440 and 390 px. The Book Two card at `/books.html#book2` opened “What Is the Big Things Miracle™ About?” and retained Get Release Updates. The current Store checkout catalog contains the Book One formats and no Book Two SKU. These website dates are the site’s published schedule. [Approval commit](https://github.com/eaglevisiondigital/dustincourageous/commit/79f042d7ce36314f8c2d0cfc25bdec0672690ce9) · [Book One desktop](screenshots/store-book-1-1440.jpg) · [Book One phone](screenshots/store-book-1-390.jpg) · [Book Two desktop](screenshots/store-book-2-1440.jpg) · [Book Two phone](screenshots/store-book-2-390.jpg)

| Returns insertion point | Exact text read back | Result |
| --- | --- | --- |
| `shipping-returns.html:7` → built root Shipping & Returns `#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| **Legacy mirror** `dustin-courageous-netlify/shipping-returns.html:6` → `#direct-order-returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| `scripts/store-functions/store-preview/returns-policy.cjs:1` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| `scripts/build-store-preview.cjs:26` → built `/store-preview/policy.html#returns-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| `scripts/store-functions/store-preview/store.mjs:57` → `GET /api/store-preview` `policy.returns` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| `scripts/store-preview/store.mjs:187` → checkout review `#checkout-policy .store-policy-text` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| `scripts/store-preview/store.mjs:273` → gated receipt `#receipt-policy` | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS |
| `scripts/store-functions/store-preview/store.mjs:122` → persisted `returnsPolicy` in all eight orders | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. | PASS 8/8 |

The tracked whole-tree policy search also matched test assertions. The actual runtime insertions were followed from the source modules and checked against built HTML, browser receipts and saved records. The legacy mirror predecessor `9aa30f4` read “Shipping and return details will be published before direct website orders open. Until then, book purchases may be fulfilled through third-party retailers or publishing platforms under their applicable shipping and return policies.” The earlier landing `02c1418` replaced it with the locked wording shown above, which still renders verbatim at `3b3504d`. [Phrase search and source text](policy-source.log) · [Runtime policy results](store-runtime-verification.log) · [Legacy fix](https://github.com/eaglevisiondigital/dustincourageous/commit/02c141852c5d71665feffe0e977dd1546efb9b42)

**Store close.** David sees the revised book schedule, the preview catalog, cart, checkout review, gated synthetic confirmation and locked policy, including the legacy mirror. Gift Box shipping stays visibly pending, with `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` unset and David owning the ruling. The executed catalog output reads `{"bookStandardPerBookCents":799,"bookPriorityPerBookCents":1499,"giftBoxPerBoxCents":null,"other":null}`. Payment readiness follows R14-1 and R14-5. [Phone Gift Box review](screenshots/store-gift-box-review-390.png) · [Store policy and product verification](store-runtime-verification.log)
````

## R14-3 checkpoint, inventory and page count

[GitHub source at `75b015e04e3043c81acbf5e473fd52e54ab6b533`](https://github.com/eaglevisiondigital/dustincourageous/blob/75b015e04e3043c81acbf5e473fd52e54ab6b533/docs/launch/2026-11-29-round7-book-one-checkpoint.md)

````markdown
# Book One inventory checkpoint and Q2 intake

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `r14-3`. Dates and deadlines use Central time.

## Round 14 checkpoint verification

**STANDING VERIFIED-ARMED** for Thursday, December 3, 2026 at 11:59 p.m. Central. The [canonical intake and checkpoint log](#thursday-december-3-checkpoint) below is the record the engineer updates when David supplies proof or the deadline arrives.

### Round 13 read-back

Round 14 uses the [R14-1 foundation][r14-foundation] and [R13-3's committed checkpoint][r14-r13-checkpoint]. R13-3 wrote “**STANDING VERIFIED-ARMED** for Thursday, December 3, 2026 at 11:59 p.m. Central.” It recorded “**Book One items not found. Physical count blank.**” and said “The Book One ASIN/Amazon URL, KDP Bookshelf screenshots, and 100-copy order and shipment confirmations are all awaiting David.” The original final text of Round 13 task `6b0d6679-5180-83ea-919d-cb26440e7025` is a **NAMED RECORD GAP** for R13-3’s exact task-final wording. The historical task lookup returned HTTP 403 `Domain forbidden`. The committed checkpoint establishes the items quoted here.

```text
$ git ls-remote origin refs/heads/main refs/pull/2/head refs/pull/3/head refs/heads/build/adventure-club-app refs/heads/r13-3/book-one-checkpoint
29301138b40644a9f38973048834c656b497b1a9  refs/heads/build/adventure-club-app
57b37be469569b909095172de0cd5bc392a755b8  refs/heads/main
0f4252de1bd44b0fa347da6c6b6028624d1c2731  refs/heads/r13-3/book-one-checkpoint
0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3  refs/pull/2/head
02c141852c5d71665feffe0e977dd1546efb9b42  refs/pull/3/head
$ git show 0f4252de1bd44b0fa347da6c6b6028624d1c2731:docs/launch/2026-11-29-round7-book-one-checkpoint.md
**STANDING VERIFIED-ARMED** for Thursday, December 3, 2026 at 11:59 p.m. Central.
**Book One items not found. Physical count blank.**
```

| Canonical field | R13-3 | Round 14 |
| --- | --- | --- |
| Confirmation source | Blank | Blank, awaiting David’s order and shipment evidence and physical receipt confirmation |
| Confirmation date and time received, Central | Blank | Blank, awaiting intake |
| Edition or format | Blank | Blank, awaiting identification from the supplied records |
| Count ordered | Blank | Blank, awaiting order confirmation |
| Count shipped | Blank | Blank, awaiting shipment confirmation |
| Expected or actual delivery date | Blank | Blank, awaiting delivery evidence |
| Count physically confirmed | Blank | Blank by design, awaiting David’s count of copies in hand |
| Evidence filing location and reference | Blank | Blank, awaiting evidence filing |
| Status or flag | Blank | Blank, awaiting the checkpoint outcome |
| Date and time checked, Central | Blank | Blank, awaiting the checkpoint check |
| Missing evidence or confirmed shortfall | Blank | Blank, awaiting the checkpoint check |
| Follow-up owner | Blank | Blank in the log pending the outcome. David currently owns the outstanding supply and physical receipt confirmation. |

The original record met the armed standard. This round completed the field-by-field read-back, current Q2 file and source scans, Central deadline check, shipping module assertions, Store suite, and listing assessment below. The same canonical intake and log carry forward.

### Book One inventory position

**Book One items not found. Physical count blank.** The workspace intake contained the Round 14 engineer bundle and this conversation’s inline Club references. The ASIN/Amazon URL, KDP Bookshelf screenshots, and 100-copy order and shipment confirmation all await David. The engineer has entered zero Q2 records. The count field is blank by design. An order quantity, a shipped quantity, and a delivery estimate establish their own stages. David supplies the order and shipment evidence and confirms the physical count.

```text
$ rg --files --hidden --no-ignore /workspace/attachments /workspace/library-files /workspace/shared/downloads /workspace/scratch | sort
/workspace/attachments/9cb1f906-5f5f-4cfa-83a4-ffa68e778315/engineer-bundle-dustin-round14-20261130.md
$ TZ=America/Chicago date --date='2026-12-03 23:59:00' '+%A, %B %d, %Y %I:%M %p %Z'
Thursday, December 03, 2026 11:59 PM CST
```

### Book One Amazon and KDP

| Item | Established from the available records | Remaining evidence |
| --- | --- | --- |
| ASIN and Amazon URL | No Book One listing URL or populated ASIN was found in the scanned workspace text or GitHub trees. The Store target is empty. [Store line][r14-store-listing] | **NAMED RECORD GAP — DAVID** supplies the ASIN and Amazon URL. The engineer records the edition match in [Q2 intake](#q2-intake). |
| Interior page count | The PR #2 reader documentation records the older production proof as “37 raster pages” and the final master as “the 39-page KDP interior submitted for final publication.” It says the 39-page master “supersedes the older 37-page production proof for digital-edition content preparation.” The KDP source checkpoint describes the “Official submitted print master” and states “Source PDF: 39 pages.” The digital reader package is 40 images including the separate front cover. [Earlier proof][r14-older-proof] · [Final reader plan][r14-final-reader] · [Source preparation record][r14-kdp-master] | Edition-specific KDP print-configuration acceptance still awaits evidence. |
| KDP publication and orderability | Submission of the master is recorded. The Q2 record says “**Book One listing verification** — Awaiting Q2” and “The KDP 39-page master print-config flag remains open.” The marketing site also shows conflicting Book One release copy: “The Adventure Begins · August 31, 2026” on the homepage, with “Pre-order purchase link coming soon,” while the Books page says “Book #1 · September 30, 2026” and “Get Pre-Order Updates.” The August date also appears on the legacy Books mirror. These are marketing dates. Current KDP publication, orderability, and edition-specific print-configuration acceptance are unestablished. [Round 3 Q2 record][r14-q2-source] · [Homepage][r14-home] · [Books page][r14-books] · [Legacy mirror][r14-legacy-books] | **NAMED RECORD GAP — DAVID** supplies edition-specific KDP Bookshelf screenshots showing the listing and print setup. The engineer records the evidence in [Q2 intake](#q2-intake). |

The ASIN/URL and KDP screenshots are independent supplies. Their arrival is a listing verification event and does not gate other launch work. The KDP Bookshelf and Amazon account were outside this verification.

The listing scan used `git grep -IlnE` and `rg --count` for Amazon URLs, `amzn.to` links, populated ASIN fields, and B0-form ASIN candidates in the tracked HTML, Markdown, text, JavaScript, TypeScript, JSON, TOML, YAML, and SQL plus the four workspace intake folders above. Exit 1 means no matching line.

```text
origin/main status=1
origin/round14-pr2 status=1
origin/round14-pr3 status=1
origin/build/adventure-club-app status=1
origin/r13-1/foundation-activation-pack status=1
origin/r13-2/club-store status=1
origin/r13-3/book-one-checkpoint status=1
origin/r13-4/launch-gate-inventory status=1
origin/r13-5/activation-rehearsal status=1
origin/r13-6/final-verification status=1
origin/handoff/r2-6-q2-intake-launch-gates status=1
origin/round3/r3-6-q2-launch-gates status=1
workspace content status=1
$ git grep -n -F "article.dataset.amazonUrl = ''" origin/round14-pr3 -- scripts/store-preview/store.mjs
origin/round14-pr3:scripts/store-preview/store.mjs:51:    if (group === 'Book One') article.dataset.amazonUrl = '';
```

### Thursday action and launch scope

1. **Confirmation arrives.** David supplies the 100-copy order and shipment records and confirms physical receipt. The engineer matches the edition and quantities, files the evidence and enters the confirmation source, date and time received in Central time, edition or format, ordered count, shipped count, expected or actual delivery date, physically confirmed count, and evidence filing location/reference. The engineer records the outcome in the checkpoint log. A verified count of at least 100 clears the on-hand claim and dependent fulfillment promises. Checkout activation still requires its own input pack, test-mode proof, merchant setup, and David’s live-switch word.
2. **Confirmation is missing at 11:59 p.m. Central on Thursday, December 3.** The engineer records **Book One inventory unconfirmed**, the Central time checked, the missing evidence or physical count, and David as follow-up owner. David supplies the missing order and shipment confirmation and physical receipt count. The engineer records **Book One inventory shortfall** and the verified count and shortage if physical receipt is confirmed below 100. The 100-copy stock claim and dependent fulfillment promises stay held in either case. Checkout activation follows its own gates.

`STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` is unset under David’s standing shipping ruling. **DAVID** owns the separate shipping and handling rate. The gift box holds checkout at the shipping quote until the rate is supplied. The book rate stays on the book component of any mixed cart and the full quote remains pending. PR #3’s adapter checks `shipping.status === 'pending_approval'` and throws “Shipping and handling must be configured before payment.” before calling the provider. [Store shipping module][r14-store-shipping] · [Adapter hold][r14-store-hold]

If the merchant account and VAR setup slips past Wednesday, December 2, the gated Store evidence, draft Club testing support, Q2 intake and launch records continue this week. Live payment activation carries forward.

### Executed Round 14 checks

The checkpoint read-back used `git show 0f4252d:<path>` and a Python comparison of both versions’ canonical Markdown tables. The check extracts the intake and log fields, compares their labels and entries item by item, and checks the control wording and Q2 slots.

```text
PASS R13-3: 8 canonical intake fields and 4 checkpoint log fields, all blank
PASS R14-3: 8 canonical intake fields and 4 checkpoint log fields, all blank
PASS R14-3: same single canonical checkpoint and three Q2 slots; all Awaiting David
PASS R14-3: Thursday deadline, unconfirmed and shortfall paths, fulfillment-only flag, separate gift-box hold, and Wednesday merchant/VAR slip rule
```

On an archive of Store PR #3 head `02c141852c5d71665feffe0e977dd1546efb9b42`, a focused Node assertion imported `readShippingConfig` and `quoteShipping` directly from the Store module. It passed an empty configuration and asserted component rates, totals and status for `GIFT-BOX` and `BOOK1-PB`.

```text
PASS STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS unset -> giftBoxPerBoxCents=null
PASS gift-box-only -> components=[null]; total=null; status=pending_approval
PASS standard mixed -> components=[799,null]; total=null; status=pending_approval
PASS priority mixed -> components=[1499,null]; total=null; status=pending_approval
PASS standard book-only, two books -> components=[1598]; total=1598; status=configured
PASS priority book-only, one book -> components=[1499]; total=1499; status=configured
```

The first Store dependency install returned `ENOENT: no such file or directory, mkdir '/home/agent/.npm/_cacache'` because the managed environment blocks the default home cache. **DIAGNOSED-AND-FIXED** with a writable scratch cache, using `npm ci --cache /workspace/work/r14-3-verification/npm-cache --no-audit --no-fund` followed by `npm test` from the unmodified Store archive. The checks used local fixtures. The payment activation state remains held.

```text
added 48 packages in 2s
> node --test scripts/store-functions/store-preview/*.test.mjs
✔ shipping fields follow the book ruling and leave the gift box rate unset (0.228915ms)
✔ shipping quotes distinguish book rates from pending box shipping (1.635948ms)
ℹ tests 28
ℹ pass 28
ℹ fail 0
```

[r14-foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/r14-1/docs/launch/2026-11-30-round14-foundation.md
[r14-r13-checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/0f4252de1bd44b0fa347da6c6b6028624d1c2731/docs/launch/2026-11-29-round7-book-one-checkpoint.md#round-13-checkpoint-verification
[r14-store-listing]: https://github.com/eaglevisiondigital/dustincourageous/blob/02c141852c5d71665feffe0e977dd1546efb9b42/scripts/store-preview/store.mjs#L51
[r14-older-proof]: https://github.com/eaglevisiondigital/dustincourageous/blob/0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3/club-app/DIGITAL_BOOK_READER.md#L69
[r14-final-reader]: https://github.com/eaglevisiondigital/dustincourageous/blob/0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3/club-app/DIGITAL_BOOK_READER.md#L140
[r14-kdp-master]: https://github.com/eaglevisiondigital/dustincourageous/blob/2840e83ab26a2fc80cf62675dc9af32c7cc2f838/docs/book1/DIGITAL_EDITION_V04_SOURCE_PREPARATION.md#L7
[r14-q2-source]: https://github.com/eaglevisiondigital/dustincourageous/blob/ebdcd0c2364c4073ae87ae648d80b3723d8d9965/docs/launch/2026-11-29-q2-intake-and-launch-gates.md#L15
[r14-home]: https://github.com/eaglevisiondigital/dustincourageous/blob/57b37be469569b909095172de0cd5bc392a755b8/index.html#L46
[r14-books]: https://github.com/eaglevisiondigital/dustincourageous/blob/57b37be469569b909095172de0cd5bc392a755b8/books.html#L7
[r14-legacy-books]: https://github.com/eaglevisiondigital/dustincourageous/blob/57b37be469569b909095172de0cd5bc392a755b8/dustin-courageous-netlify/books.html#L6
[r14-store-shipping]: https://github.com/eaglevisiondigital/dustincourageous/blob/02c141852c5d71665feffe0e977dd1546efb9b42/scripts/store-functions/store-preview/shipping.mjs#L18
[r14-store-hold]: https://github.com/eaglevisiondigital/dustincourageous/blob/02c141852c5d71665feffe0e977dd1546efb9b42/scripts/store-functions/store-preview/nmi.mjs#L121

## Round 13 checkpoint verification
````

## R14-4 complete launch gate inventory

[GitHub source at `34f65eaa97c3e7f57784ce55fb983d04447175ed`](https://github.com/eaglevisiondigital/dustincourageous/blob/34f65eaa97c3e7f57784ce55fb983d04447175ed/docs/launch/2026-11-30-round14-launch-gate-inventory.md)

````markdown
# Round 14 launch gate inventory

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `r14-4`.

Production serves the marketing site from `main` at `57b37be469569b909095172de0cd5bc392a755b8`. PR #2 and PR #3 are open drafts and unmerged. Round 14 published no production deploy. **The site cannot take a payment.** [Production deploy][production] · [GitHub head record][foundation] · [PR #2][pr2] · [PR #3][pr3]

The R14-6 production readback returned `state=ready`, `context=production`, `branch=main`, `commit_ref=57b37be469569b909095172de0cd5bc392a755b8`, `available_functions=[]` and `required_functions=[]`. GitHub returned `state=open`, `draft=true` and `merged=false` for both PRs. [Production deploy][production] · [GitHub head record][foundation]

**NOT READY FOR PRODUCTION.** Authorized provider proof, the production merchant and runtime gates, and David’s acceptance and release decisions remain open. The exact owner and action for each gate follow.

## Activation Input Pack

[Final input pack][pack]. David can complete A, B and C in one short session after Merchant Side supplies its inputs. David uses the approved masked local prompt or local secret store for the isolated Netlify Dev Functions process and the internal QA plan for case approval. The approved merchant channel carries authority, contracts and methods. The landing record contains field presence and destination only. **A NOT LANDED · B NOT LANDED · C NOT LANDED.** [Foundation][foundation]

| Sitting and gate | Verdict | Owner | Exact action and destination |
| --- | --- | --- | --- |
| One-pass package | READY | ENGINEER | R14-1 reissued sittings A–C, field destinations and the ordered one-pass script. R14-5 reported zero payment-pack supplements. The independent merchandise quotes affect only their matching cases. [Pack][pack] |
| A · Sandbox Sale and recurring authority | NOT READY | MERCHANT SIDE | Confirm sandbox authority and Sale and recurring capabilities with the authorized Eagle Vision Payments NMI test account. [Pack][pack] |
| A · `DC_NMI_SANDBOX_MERCHANT_ID` | NOT READY | DAVID | Enter via the approved secure route into isolated Netlify Dev Functions. [Pack][pack] |
| A · `DC_NMI_SANDBOX_PRIVATE_API_KEY` | NOT READY | DAVID | Enter via the approved secure route into isolated Functions for server-side adapter authorization. [Pack][pack] |
| A · `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | NOT READY | DAVID | Enter via the approved secure route into isolated Functions for the gated catalog's hosted-field initializer. [Pack][pack] |
| A · Hosted-field token namespace and redemption | NOT READY | MERCHANT SIDE | Confirm the pinned hosted-field namespace and same-account sandbox redemption compatibility on the authorized NMI sandbox and hosted component. [Pack][pack] |
| B · Authorized approval, decline and ambiguous outcomes | NOT READY | MERCHANT SIDE | Confirm approved mechanisms in the authorized sandbox and hosted fields supplying `paymentToken` to the normal local checkout. [Pack][pack] |
| B · Authorized reconciliation lookup | NOT READY | MERCHANT SIDE | Identify the permitted provider lookup or report, actor, reference, `order_details.order_id`, outcome, amount and timestamp mapping. [Pack][pack] |
| B · `BOOK1-PB` and `BOOK1-HC` approvals | NOT READY | DAVID | Approve both local book cart scenarios in the internal QA plan. [Pack][pack] |
| B · `GIFT-BOX` approval | NOT READY | DAVID | Approve the local Gift Box cart scenario in the internal QA plan with its independent authorized test quote. [Pack][pack] |
| B · `SHIRT-KIDS` and `SHIRT-ADULT` approvals | NOT READY | DAVID | Approve both local shirt cart scenarios in the internal QA plan with their independent authorized test quote. [Pack][pack] |
| B · `CLUB-CHILD`, `CLUB-FAMILY` and `CLUB-MINISTRY` approvals | NOT READY | DAVID | Approve the first charge on each tier in the internal QA plan for local Store checkout. [Pack][pack] |
| B · Linked renewal scenarios | NOT READY | DAVID | Approve a linked renewal for each tier in the internal QA plan using the authorized sandbox method. [Pack][pack] |
| B · Client price validation | NOT READY | DAVID | Approve the normal local Store checkout validation case in the internal QA plan. [Pack][pack] |
| B · Decline and ambiguous outcomes | NOT READY | DAVID | Approve both supported outcomes in the internal QA plan for isolated checkout and provider reconciliation. [Pack][pack] |
| B · Duplicate submission | NOT READY | DAVID | Approve the same-checkout replay with the same `requestId` in the internal QA plan. [Pack][pack] |
| C · Hosted first Sale and response contract | NOT READY | MERCHANT SIDE | Confirm `type`, `amount`, `plan_amount`, `plan_payments`, `month_frequency`, `day_of_month`, `start_date`, `payment_details.payment_token`, `order_details.order_id`, `transaction_id` and `id` in the authorized sandbox subscription route and hosted fields. [Pack][pack] |
| C · Independent linked renewal operation and lookup | NOT READY | MERCHANT SIDE | Identify the approved sandbox operation or observation method, its authorized actor and the authenticated subscription or transaction lookup. [Pack][pack] |
| C · Renewal field mappings | NOT READY | MERCHANT SIDE | Identify renewal reference, original subscription link, amount, status and timestamp fields in the authorized provider lookup. [Pack][pack] |
| C · Secure operator access when required | NOT READY | DAVID | Arrange access through the approved NMI test account or lookup identified by the authorized renewal method. [Pack][pack] |
| C · Original order/subscription linkage | NOT READY | ENGINEER | With the first authorized charge, match isolated-ledger `order.id`, `order.payment.reference`, `order.subscription.id`, `order.subscription.monthlyCents` and `order.subscription.nextBillingDate` to authenticated provider `transaction_id`, `id` and `order_details.order_id` in the one-pass run. [Pack][pack] · [Execution][proof] |

## One-pass proof and open steps

**Mode B. Production payment remains disabled. NMI test-mode proof is PACK-GATED.** R14-5 ran the Store default caller and its account adapter against loopback at `5b4eea0598c852eecec398e6e2b4787e13ea8e77`, which descends from draft PR #3 at `02c1418`. The suite returned `tests 29`, `pass 29`, `fail 0` and the browser rehearsal recorded zero actual NMI calls. The final PR #3 preview remains synthetic. R14-5 ran `git diff --exit-code 02c1418 3b3504d -- scripts netlify.toml package.json package-lock.json` and recorded exit 0 with no output. [Execution][proof] · [Pack][pack]

Run the proof once the inputs arrive. Use an isolated loopback Netlify Dev Functions process on the authorized sandbox candidate with a locked install and Store build. Check the loaded Store function, isolated ledger, sandbox mode, live disabled and only the expected public field's presence. Then use the normal hosted checkout caller for each approved product and match the sanitized storefront, order and provider results. [Pack][pack] · [Execution][proof]

| Order and gate | Verdict | Owner | Closing state and exact action |
| --- | --- | --- | --- |
| Isolated runtime wiring | READY | ENGINEER | **CODE-VERIFIED AND REHEARSED** for isolated checkout. The default Store caller reached the shared account adapter in loopback. Preserve the isolated gate, default caller and ledger. The public production caller remains a separate open gate. [Execution][proof] |
| 0 · David's secure entry | NOT READY | DAVID | Complete A–C in one session after Merchant Side supplies the inputs. [Pack][pack] |
| 1 · Authorized sandbox preflight | NOT READY | ENGINEER | **REHEARSED locally · PACK-GATED A/B for authorized provider use.** Verify the exact runtime head, authorized test account, hosted-field test namespace, approved methods and lookup before letting test data reach hosted fields. [Execution][proof] |
| 2 · Paperback and hardcover | NOT READY | ENGINEER | **REHEARSED · PACK-GATED A/B.** `201 sandbox_confirmed` and visible receipts at 2298 and 3498 cents. Each identical replay returned `200` for the same order after one dispatch. Run both standard hosted-field Sales and correlate each provider reference to the order and confirmation. [Execution][proof] |
| 3a · Gift Box | NOT READY | ENGINEER | **REHEARSED to quote hold · PACK-GATED A/B and independent Gift Box test quote.** Account-mode checkout returned `422 sandbox_shipping_unset` with zero adapter dispatches or order records. A separate synthetic run returned `201 synthetic_confirmed` and a fixture receipt. Execute the approved Gift Box case after the sandbox inputs and separate quote land. [Execution][proof] |
| 3b · Kids and adult shirts | NOT READY | ENGINEER | **REHEARSED to quote holds · PACK-GATED A/B and independent shirt test quote.** Each account-mode checkout returned `422 sandbox_shipping_unset` with zero adapter dispatches or order records. Separate synthetic runs returned `201 synthetic_confirmed` and fixture receipts. Execute both approved shirt cases after the sandbox inputs and separate quote land. [Execution][proof] |
| 4 · Three Club first charges | NOT READY | ENGINEER | **REHEARSED · PACK-GATED A/B/C.** The three loopback first charges returned `201 sandbox_confirmed` and receipts at 999, 1999 and 4900 cents, with distinct initial and subscription references and replay `200`. Capture each authorized provider first charge and its distinct subscription reference at the ruled monthly tier. [Execution][proof] |
| 5 · Linked renewal against each same order and subscription | NOT READY | ENGINEER | **REHEARSED with three linked fixture renewals · PACK-GATED C with the associated first charges.** Each fixture renewal had a distinct reference tied to its original order, subscription and first charge, with Club access held. Run or observe the approved independent renewal and reconcile it to the original subscription, charge and order. [Execution][proof] |
| 6a · Client-supplied prices rejected | NOT READY | ENGINEER | **REHEARSED · PACK-GATED B and the configured isolated caller for the authorized run.** The cardless total check returned HTTP 400 “Send a preview request ID and a nonempty cart.” The line check returned HTTP 400 “Choose a valid item and quantity for each cart line.” No adapter dispatch or record was added. Rehearsal used one unclaimed request ID, and the authorized run uses two fresh IDs. Run the approved validation and verify prices remain server-controlled, with zero adapter dispatch or orders for rejected requests. [Execution][proof] |
| 6b · Decline and ambiguous outcome guards | NOT READY | ENGINEER | **REHEARSED · PACK-GATED A/B.** `402 test_payment_declined` left no paid order, subscription or access. `409 test_payment_unknown` retained the checkout through reload. Run both approved mechanisms. Reconcile isolated ledger and provider outcomes, then verify no paid order or Club access and clear buyer-facing failure. [Execution][proof] |
| 6c · Duplicate submission guard | NOT READY | ENGINEER | **REHEARSED · PACK-GATED A/B.** Concurrent responses `201` and `409`, then replay `200` with the same order and subscription and one adapter dispatch. Run concurrent submission and replay through the authorized sandbox path. Reconcile one provider transaction, one order and one Club subscription. [Execution][proof] |
| 7 · Post-credential sandbox verification | NOT READY | ENGINEER | **PACK-GATED A/B/C.** Credential-bearing entry and authenticated provider evidence remain open. Reconcile exact source head, authorized account, local browser and Function, isolated ledger, independently looked-up provider transaction and renewal, and safeguard counts. Record field presence only and close the isolated process. [Execution][proof] · [Pack][pack] |

## Draft candidates and ruled surfaces

| Gate | Verdict | Owner | Closing state and exact action |
| --- | --- | --- | --- |
| Production marketing hold | READY | ENGINEER | Preserve main's marketing deploy. Netlify returned `available_functions=[]` on the current production deploy. Keep both PRs as open drafts. [Production][production] · [Club and Store evidence][lines] |
| PR #2 exact-candidate test package | READY | ENGINEER | R14-2 read back `docs/audits/round6-r6-2/DAVID_TEST.md` at official PR #2 `c06b8f68c7f23d030444ff4aa373dc83b08f8aef` and closed **DAVID-TEST-READY** using its documented local fallback. The hosted preview returned HTTP 403 from the execution environment and the exact local fallback returned HTTP 200. [David’s test package][club-package] · [Club and Store evidence][lines] |
| PR #2 engineer walkthrough | READY | ENGINEER | R14-2 verified the signed-in path in a local synthetic household and separate isolated full restore. The engineer evidence leaves David’s own signed-in test and separate merge word open. [Club and Store evidence][lines] |
| PR #2 full checks | READY | ENGINEER | Exact-head GitHub Actions completed successfully. The equivalent local Vite, TypeScript and Edge checks also passed. Unit output reported `tests 348`, `pass 348`, `fail 0`. The Netlify production ignore/build exit pair was `[0,1]` for automatic, explicit Club package and root fallback resolution. [Club and Store evidence][lines] |
| PR #2 isolated restore | READY | ENGINEER | The exact-head isolation run returned `PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification` and `PASS: 94 Auth/PostgREST checks`. [Club and Store evidence][lines] |
| PR #2 authenticated placements | READY | ENGINEER | R14-2 verified verbatim locked returns in the populated cart, canceled checkout return and Orders & fulfillment at 1440, 320, 390 and 430 px. The checkout control was disabled. [Club and Store evidence][lines] |
| PR #2 responsive shell | READY | ENGINEER | R14-2 reported zero document overflow, uncaught browser errors or console errors at 1440, 320, 390 and 430 px in the isolated browser suite. [Club and Store evidence][lines] |
| Club Membership & Settings and Store tier displays | READY | ENGINEER | R14-2 verified shared tier source parity and matching desktop/phone display across the Club fixture and Store, with gated paid actions. Child $9.99, Family $19.99, ministry/homeschool $49 monthly. Seller Dustin Courageous LLC, DBA Dustin Courageous. [Club and Store evidence][lines] |
| Club signed-in acceptance test | NOT READY | DAVID | Open the exact candidate from PR #2 using the package’s preview check or documented local fallback. Sign in with the approved adult account and Family PIN and record each package result on desktop and phone. [PR #2][pr2] · [Club and Store evidence][lines] |
| Club merge word · HELD | NOT READY | DAVID | Give the separate merge word after the Club walkthrough passes and David's signed-in test is complete. [PR #2][pr2] · [Club and Store evidence][lines] |
| PR #3 gated Store checkout preview | READY | ENGINEER | The draft Store source is `3b3504de19719d7b0938a49e8c86ee7dc2a5529c`. R14-2 returned `tests 28`, `pass 28`, `fail 0`, and HTTP `201` then `200` with the original record on each of eight gated synthetic SKUs. Exact-head GitHub Actions passed and the matching Netlify draft preview is ready. Keep the Store preview gated. [PR #3][pr3] · [Club and Store evidence][lines] |
| Store seller and merchandise display | READY | ENGINEER | R14-6 confirmed the Store tier and merchandise prices and API seller in Chromium. R14-2 confirmed the Settings seller and tier parity in the Club fixture. Seller Dustin Courageous LLC, DBA Dustin Courageous. Gift Box $69.99 plus shipping and handling. Kids shirts $19.99 and adult shirts $25. [Club and Store evidence][lines] · [Rulings spot verification][rulings] |
| PR #3 Book One product page and title/date | READY | ENGINEER | At `/books.html`, R14-2 verified “The No-Fear Secret™” with September 30, 2026 on desktop and 390 px. `3b3504de` aligns related root and mirror landing cards with the Books entry. [Club and Store evidence][lines] |
| PR #3 Book Two product page and title/date | READY | ENGINEER | At `/books.html#book2`, R14-2 verified “Little Kids Can Do BIG Things Miracle™” with October 30, 2026 on desktop and 390 px. “Learn More About Book Two” opens the story detail, and the page offers release updates. The current catalog contains Book One purchase SKUs. [Club and Store evidence][lines] |
| Locked returns policy ruling | READY | DAVID | Preserve the exact wording quoted below. [Club and Store evidence][lines] |
| Returns wording at every Club and Store insertion | READY | ENGINEER | R14-2 and the independent R14-6 spot returned verbatim text at all eight enumerated Store source and customer placements, and at the Club cart, canceled return and Orders & fulfillment. Preserve these placements. [Club and Store evidence][lines] · [Rulings spot verification][rulings] |
| PR #3 legacy mirror returns insertion | READY | ENGINEER | `dustin-courageous-netlify/shipping-returns.html` contains the verbatim locked sentence. The legacy correction landed at `02c1418` and R14-2 re-read it on the final Store head. [Club and Store evidence][lines] · [Rulings spot verification][rulings] |
| TLC 2 Scripture Scramble and Picture Puzzle navy cards | READY | ENGINEER | R14-6 ran the Chromium fixture on final PR #2 `c06b8f6`. Both games at 390 and 1440 px returned `linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57))`. Preserve the shared navy game treatment. [Rulings spot verification][rulings] |
| TLC 3 hero banner legibility | READY | ENGINEER | R14-2 corrected shared Club hero framing at `c06b8f6`. Desktop and three phone widths show the full “NO FEAR HERE!” on the affected shared sign art, with the separate “ADVENTURE AWAITS!” artwork readable on Activities Center. [Club and Store evidence][lines] |
| TLC 4 kid and Family Hub full-scroll | READY | ENGINEER | R14-2 closed the exercised Kid View and Family Hub fixture surfaces with 42 checkpoints each at 1440, 320, 390 and 430 px. Each recorded top 0 and reached the full document limit, with zero overflow or uncaught browser or console errors. David’s signed-in acceptance remains the separate account-specific gate. [Club and Store evidence][lines] |

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

R14-6's independent Chromium Store spot after `node scripts/build-store-preview.cjs` returned `HTTP 201 | payment_gated | Pay disabled | chargeCents=0` on the local Gift Box checkout. Its signed-in Chromium household fixture checked the Club returns placements and game panels at 390 and 1440 px. The evidence includes the command contexts, per-placement readbacks, and screenshots. [Rulings spot verification][rulings]

## Merchandise, December 3 checkpoint and supply

| Gate | Verdict | Owner | Closing state and exact action |
| --- | --- | --- | --- |
| Thursday, December 3 canonical checkpoint | READY | ENGINEER | **STANDING VERIFIED-ARMED.** R14-3 returned `PASS R14-3: 8 canonical intake fields and 4 checkpoint log fields, all blank`. On evidence receipt, record the source, Central receipt time, edition, order and shipment counts, delivery date, physically confirmed count and evidence location. At 11:59 p.m. Central log `Book One inventory unconfirmed` if evidence or receipt is missing, or `Book One inventory shortfall` when the verified count is under 100. [Checkpoint][checkpoint] |
| 100 Book One copies physically on hand | NOT READY | DAVID | Supply David-confirmed physical receipt and count. The physical count is blank by design. A verified receipt of at least 100 clears the 100-copy claim. Only on-hand statements and dependent fulfillment promises are held. The checkout activation sequence is independent. [Checkpoint][checkpoint] |
| Q2 · Book One ASIN or Amazon URL | NOT READY | DAVID | R14-3 found no Book One ASIN or listing link in the received materials and scoped sources. Listing and orderability remain unestablished. This supply is independent of other work. Supply the Book One ASIN or Amazon listing URL when available. [Checkpoint][checkpoint] |
| Q2 · KDP Bookshelf screenshots | NOT READY | DAVID | R14-3 confirmed the final 39-page master supersedes the earlier 37-page proof. KDP print acceptance remains unestablished. This supply is independent of other work. Supply edition-specific KDP Bookshelf screenshots when available. [Checkpoint][checkpoint] |
| Q2 · 100-copy order and shipment confirmation | NOT READY | DAVID | R14-3 found the canonical order and shipment intake still awaiting David. Supply confirmation when available so the engineer can enter it in the canonical checkpoint. Checkout activation stays independent of Q2. [Checkpoint][checkpoint] |
| Book shipping configuration | READY | ENGINEER | R14-3 reported two standard books at 1598 cents and one priority book at 1499 cents. The Store suite returned `tests 28`, `pass 28`, `fail 0` on the verified PR #3 opening head. Preserve $7.99 standard per book and $14.99 priority for one book. [Checkpoint][checkpoint] |
| Gift Box shipping and handling amount | NOT READY | DAVID | R14-3 returned `components=[null]`, `total=null` and `status=pending_approval` for a Gift Box cart. A mixed cart carries the book component and holds the total. Rule the independent `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` rate. Gift Box checkout holds at this field. [Checkpoint][checkpoint] |
| Gift Box isolated test quote | NOT READY | DAVID | Authorize a separate test-only quote for the isolated Functions process while the physical Gift Box rate remains pending. [Pack][pack] · [Execution][proof] |
| T-shirt sandbox shipping method and quote | NOT READY | DAVID | Approve `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` independently for the isolated Functions process. [Pack][pack] · [Execution][proof] |
| White T-shirt sample approval | NOT READY | DAVID | Approve the physical white sample. [Round 13 gate inventory][prior-inventory] · [Foundation][foundation] |

If merchant account and VAR setup slips past Wednesday, December 2, continue gated Store verification, draft Club testing support, Q2 intake as it arrives and launch records. Live payment activation carries forward. [Checkpoint][checkpoint]

### Thursday intake

The engineer enters the evidence upon receipt in the canonical record and ties the stock or fulfillment claim to the physically verified count. The manual checkpoint uses the same record for the evidence, flag, owner and next action. Q2 supply can arrive independently of activation. [Checkpoint][checkpoint]

## Production activation sequence

Provider test-mode proof can proceed with the authorized sandbox inputs while Merchant Side prepares the production account. The following gates stay ordered for production activation.

| Order and gate | Verdict | Owner | Exact action |
| --- | --- | --- | --- |
| 1 · Dustin Courageous LLC merchant account and VAR | NOT READY | MERCHANT SIDE | Establish the separate production account and VAR under Eagle Vision Payments and provide the approved account route. [Pack][pack] |
| 2 · Guarded production runtime and secret destination | NOT READY | ENGINEER | **Next-round production checkout.** Provide the guarded public entry and caller, durable paid-order recovery, provider reconciliation, paid fulfillment, Club entitlement and verified renewal-event handling. The production helper has no wired public caller. Prepare the approved production Functions secret route. [Execution][proof] |
| 3 · Production secure credential entry | NOT READY | DAVID | After the account, runtime and approved Functions secret route are ready, enter `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY` and `DC_NMI_PUBLIC_TOKENIZATION_KEY` through that route. [Pack][pack] |
| 4 · Provider test-mode proof | NOT READY | ENGINEER | Execute the isolated provider sequence above after the corresponding inputs land. The current execution returned zero actual NMI calls. [Execution][proof] |
| 5 · Engineer post-credential production verification | NOT READY | ENGINEER | **Next-round production verification.** Verify guarded credential field presence, approved routing, durable paid-order recovery, provider reconciliation, fulfillment, Club entitlement and renewal safeguards with test-mode proof in place. [Pack][pack] · [Execution][proof] |
| 6 · Live-switch word · LAST | NOT READY | DAVID | Give explicit authorization for `DC_NMI_LIVE` only after provider-backed test proof, production account and VAR setup, secure production credential entry and engineer verification. [Pack][pack] |

Every DAVID-facing item in the recovered Round 13 inventory and final list carries forward. The separate merchandise test quotes, white sample, physically confirmed Book One count, secure live-only entry, and last live-switch word retain their owners. No David-facing item was dropped. [Round 13 gate inventory][prior-inventory] · [Round 13 David list][prior-david] · [Foundation][foundation]

[production]: https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe
[pr2]: https://github.com/eaglevisiondigital/dustincourageous/pull/2
[pr3]: https://github.com/eaglevisiondigital/dustincourageous/pull/3
[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/e534465c15d7e221ae0a143bcee0736eb2689f2b/docs/launch/2026-11-30-round14-foundation.md
[pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/e534465c15d7e221ae0a143bcee0736eb2689f2b/docs/launch/2026-11-30-round14-activation-input-pack.md
[lines]: https://github.com/eaglevisiondigital/dustincourageous/blob/80be83846eaf974cae7960f21859523924a42bf0/docs/audits/round14-r14-2/README.md
[proof]: https://github.com/eaglevisiondigital/dustincourageous/blob/62691049b33d2f59e316a7129c121e34dac6199a/docs/launch/2026-11-30-round14-nmi-rehearsal.md
[checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/75b015e04e3043c81acbf5e473fd52e54ab6b533/docs/launch/2026-11-29-round7-book-one-checkpoint.md#round-14-checkpoint-verification
[rulings]: https://github.com/eaglevisiondigital/dustincourageous/blob/r14-6/docs/audits/round14-r14-6/README.md
[prior-inventory]: https://github.com/eaglevisiondigital/dustincourageous/blob/570a49011f71a6625d8c3d4ac364a2c6b44c7706/docs/launch/2026-11-30-round13-launch-gate-inventory.md
[prior-david]: https://github.com/eaglevisiondigital/dustincourageous/blob/0f8636a6cbc53b43e8be18cf4276749e02d17f77/docs/audits/round13-r13-6/README.md#complete-david-list
[club-package]: https://github.com/eaglevisiondigital/dustincourageous/blob/c06b8f68c7f23d030444ff4aa373dc83b08f8aef/docs/audits/round6-r6-2/DAVID_TEST.md
````

## R14-5 mode, executed rehearsal and stepwise dispositions

[GitHub source at `62691049b33d2f59e316a7129c121e34dac6199a`](https://github.com/eaglevisiondigital/dustincourageous/blob/62691049b33d2f59e316a7129c121e34dac6199a/docs/launch/2026-11-30-round14-nmi-rehearsal.md)

````markdown
# MODE B — A, B and C did not land. Full loopback rehearsal executed.

R14-5 worked in `/workspace/work/r14-5` on branch `r14-5` in `eaglevisiondigital/dustincourageous` at `https://github.com/eaglevisiondigital/dustincourageous.git`. The site cannot take a payment. No authorized NMI test-mode proof was executed. Actual NMI calls were zero.

## Source and landing

GitHub `refs/pull/3/head` resolved to `02c141852c5d71665feffe0e977dd1546efb9b42` at opening. GitHub PR metadata reported `state=open`, `draft=true`, `merged=false`. The exact PR head returned `dev: HTTP 200 mode=synthetic; live=false`, `deploy-preview: HTTP 200 mode=synthetic; live=false`, `production: HTTP 404 Store preview unavailable.` and `branch-deploy: HTTP 404 Store preview unavailable.` Its unit run returned `tests 28`, `pass 28`, `fail 0`. This PR head does not contain the default local account caller. [Opening gate output](../evidence/round14-checkout/pr3-baseline-gates.txt) · [Opening test output](../evidence/round14-checkout/pr3-baseline-unit.txt) · [PR head][pr3] · [Draft PR #3](https://github.com/eaglevisiondigital/dustincourageous/pull/3)

The GitHub R13-5 head was `312a71609e64fda353f028b0ce48ac570d8a3cbe`. Its committed Mode B record establishes the local sandbox runtime introduction at `42ad1527f023ad1a0a7d61527d919034b11f4545` and the hardened caller at `87b710fb1292f6fbc2a6f5b9d4c445b069f20395`. These are direct descendants of PR #3's opening head. R14-5 executed `5b4eea0598c852eecec398e6e2b4787e13ea8e77`. `git diff --exit-code 87b710f 5b4eea0 -- scripts netlify.toml package.json package-lock.json` exited 0 with no output. The rehearsal harness now asserts distinct first transaction, subscription and renewal references and runs both pricing checks without a token. [R13-5 record][r13] · [Executed revision][candidate] · [Rehearsal harness](../evidence/round11-checkout/rehearsal.mjs)

At close, GitHub `refs/pull/3/head` resolved to `3b3504de19719d7b0938a49e8c86ee7dc2a5529c`. PR metadata reported `state=open`, `draft=true`, `merged=false`. The only changed paths from `02c1418` were `dustin-courageous-netlify/books.html`, `dustin-courageous-netlify/index.html` and `index.html`. `git diff --exit-code 02c1418 3b3504d -- scripts netlify.toml package.json package-lock.json` exited 0 with no output. This verifies unchanged payment code within the draft Store line. The executed rehearsal revision uses the wired local successor described above. [Closing PR head](https://github.com/eaglevisiondigital/dustincourageous/commit/3b3504de19719d7b0938a49e8c86ee7dc2a5529c)

R14-5 found all three sandbox account fields absent by name from the isolated environment. Hosted Netlify site-variable metadata returned zero matching keys in a separate presence-only check. R14-1 found no landed A, B or C input and no established production account or VAR setup. That agrees with R14-5's initial intake and the R13-5 committed record. The R13 task's full response was inaccessible from this checkout, so the committed evidence supplies our historical comparator. [Presence transcript](../evidence/round14-checkout/configuration-presence.txt) · [Round 14 foundation][r14foundation] · [Carried R13 pack][r13pack]

| Entry group | Current landing and destination |
| --- | --- |
| A · Authorized sandbox | **NOT LANDED.** Isolated local Netlify Dev Functions environment lacks `DC_NMI_SANDBOX_MERCHANT_ID`, `DC_NMI_SANDBOX_PRIVATE_API_KEY`, `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY`. Merchant authorization for Sale and recurring, hosted test namespace and same-account token redemption have no established confirmation in the approved merchant channel. |
| B · Approved scenarios | **NOT LANDED.** DAVID approvals for product and safety scenarios in the internal QA plan have no established record. MERCHANT SIDE's approved acceptance, decline and ambiguous-result mechanisms and authenticated provider transaction lookup have no established record. |
| C · Linked renewal | **NOT LANDED.** MERCHANT SIDE's approved first Sale and reference contract, authorized renewal operator and method, retrieval path and linked provider field mapping have no established record. DAVID's secure operator access arrangement remains conditional on the approved method. |
| Merchandise quotes | **UNSET.** DAVID owns isolated Functions fields `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`, `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS`. The Gift Box and the two shirt cases require their respective quotes. |
| Production merchant account and VAR | **NOT LANDED.** MERCHANT SIDE owns the live-only production setup under Eagle Vision Payments. |

## Executed Mode B results

Locked install returned `added 52 packages in 2s`. Build returned `Store build exit=0; revision=5b4eea0598c852eecec398e6e2b4787e13ea8e77`. Unit run returned `tests 29`, `pass 29`, `fail 0`. Chromium exercised the Store UI, normal hosted token callback with a fixture, default Function, shared account adapter, isolated Netlify Blob client backed by a loopback ledger, and receipt. The fixture redirected the expected two adapter URLs to a loopback listener. A per-browser request guard aborted all external host requests. The browser exercised a replacement component at the provider module boundary. [Install](../evidence/round14-checkout/install.txt) · [Build](../evidence/round14-checkout/build.txt) · [Unit output](../evidence/round14-checkout/unit-tests.txt) · [Full loopback output](../evidence/round14-checkout/rehearsal.txt) · [Fixture ledger](../evidence/round14-checkout/fixture-records.json)

```text
Default caller boundary with local development flag present: production=404; branch-deploy=404
Default caller without deploy metadata, no account inputs: catalog=200 sandbox_unavailable; checkout=503 sandbox_configuration_missing; adapter=0; records=0
Default merchandise quotes: GIFT-BOX, SHIRT-KIDS, SHIRT-ADULT each 422 sandbox_shipping_unset; adapter=0; records=0
Configured fixture gate: catalog=200 sandbox; live=false; only public component marker returned
Account fixtures configured: deploy-preview=synthetic; non-loopback dev=synthetic; no public component key in either
```

| Product | Quoted cart, checkout, gate, caller, adapter, token, order and confirmation | R13-5 comparison and remaining provider proof |
| --- | --- | --- |
| `BOOK1-PB` standard | `cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/payments/sale auth+token only; server cents=2298; shipping cents=799; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch` | Re-proven. Account-backed Sale is PACK-GATED A/B. [Receipt](../evidence/round14-checkout/book1-pb-fixture-receipt.png) |
| `BOOK1-HC` priority | `cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/payments/sale auth+token only; server cents=3498; shipping cents=1499; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch` | Re-proven. Account-backed Sale is PACK-GATED A/B. |
| `GIFT-BOX` | `cart=1; review=visible; sandbox quote hold; default caller POST=422 sandbox_shipping_unset; token widget=absent; adapter=0; records=0; receipt=absent`. Separate synthetic result `cart+review=visible; default caller POST=201; adapter=synthetic sale token; record=synthetic_confirmed; merchandise cents=6999; shipping=unset; quote incomplete; synthetic receipt=visible; charge=0; fulfillment=disabled; account adapter=0`. | Re-proven. Account-backed Sale is PACK-GATED A/B and requires DAVID's separate `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` quote. [Quote hold](../evidence/round14-checkout/gift-box-shipping-hold.png) |
| `SHIRT-KIDS` | `cart=1; review=visible; sandbox quote hold; default caller POST=422 sandbox_shipping_unset; token widget=absent; adapter=0; records=0; receipt=absent`. Separate synthetic result `cart+review=visible; default caller POST=201; adapter=synthetic sale token; record=synthetic_confirmed; merchandise cents=1999; shipping=unset; quote incomplete; synthetic receipt=visible; charge=0; fulfillment=disabled; account adapter=0`. | Re-proven. Account-backed Sale is PACK-GATED A/B and requires DAVID's separate `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS` quote. |
| `SHIRT-ADULT` | `cart=1; review=visible; sandbox quote hold; default caller POST=422 sandbox_shipping_unset; token widget=absent; adapter=0; records=0; receipt=absent`. Separate synthetic result `cart+review=visible; default caller POST=201; adapter=synthetic sale token; record=synthetic_confirmed; merchandise cents=2500; shipping=unset; quote incomplete; synthetic receipt=visible; charge=0; fulfillment=disabled; account adapter=0`. | Re-proven. Account-backed Sale is PACK-GATED A/B and requires the same DAVID shirt fields. |
| `CLUB-CHILD` first charge | `cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/subscriptions auth+token only; server cents=999; shipping cents=n/a; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch` | Re-proven. Account-backed first Sale is PACK-GATED A/B/C. |
| `CLUB-FAMILY` first charge | `cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/subscriptions auth+token only; server cents=1999; shipping cents=n/a; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch` | Re-proven. Account-backed first Sale is PACK-GATED A/B/C. [Receipt](../evidence/round14-checkout/club-family-fixture-receipt.png) |
| `CLUB-MINISTRY` first charge | `cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=/subscriptions auth+token only; server cents=4900; shipping cents=n/a; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch` | Re-proven. Account-backed first Sale is PACK-GATED A/B/C. |

The loopback scheduler used the subscription persisted by each original checkout. Each run returned a distinct renewal record and tied it to the original order, first transaction, subscription, amount and schedule. The application does not initiate provider renewals or consume provider renewal events. MERCHANT SIDE must supply an authorized provider method and independent authenticated result for each established subscription. DAVID must approve each case and arrange operator access if required. ENGINEER must then reconcile each provider renewal to the original sandbox checkout. [Fixture linkage](../evidence/round14-checkout/fixture-records.json)

```text
CLUB-CHILD recurring: first charge + subscription references recorded; monthly cents=999; due 2026-12-30; loopback HTTP renewal pre-due=none, due=approved; linked order/subscription/first transaction; distinct renewal transaction; replay same renewal; Club access disabled
CLUB-FAMILY recurring: first charge + subscription references recorded; monthly cents=1999; due 2026-12-30; loopback HTTP renewal pre-due=none, due=approved; linked order/subscription/first transaction; distinct renewal transaction; replay same renewal; Club access disabled
CLUB-MINISTRY recurring: first charge + subscription references recorded; monthly cents=4900; due 2026-12-30; loopback HTTP renewal pre-due=none, due=approved; linked order/subscription/first transaction; distinct renewal transaction; replay same renewal; Club access disabled
All three Club tiers: persisted order, first transaction, subscription and renewal references matched; first transaction, subscription and renewal references are distinct
Client-price validation: total=400 "Send a preview request ID and a nonempty cart."; line=400 "Choose a valid item and quantity for each cart line."; adapter added=0; records added=0
Both pricing validation requests omitted card and token data
Club declined: 402 test_payment_declined; buyer="The test payment was declined. No test order was confirmed."; no paid order, subscription, Club access or receipt; same submission one adapter dispatch
Club failed: 409 test_payment_unknown; buyer="The test result needs review. Keep this checkout ID and check again."; no paid order, subscription, Club access or receipt; same submission one adapter dispatch
Ambiguous mixed book/Club checkout after reload: same review reference visible; shipping selection locked; token widget absent; no redispatch
Concurrent Club duplicate: 201 confirmed + 409 processing; replay 200 same order/subscription; one adapter dispatch, one order, one subscription
Browser external asset requests aborted (fonts.googleapis.com); browser provider requests=0; external server requests=0
LOOPBACK REHEARSAL PASS: 5 account-path variants; 3 sandbox shipping holds with separate synthetic receipts; 3 linked fixture renewals; decline/failure/duplicate covered; actual NMI calls=0
```

The comparator was the R13-5 committed transcript. `diff -u` showed only the executed revision header and two additional output assertions. Each gate, eight product outcomes, three renewals and all safety outcomes matched verbatim. Stronger evidence came from the two harness changes in `5b4eea0`. The client-price requests excluded card and token data to match the pack, and the renewal checks asserted all three references are distinct. The runtime and observed outcomes matched R13. [Executed comparison](../evidence/round14-checkout/r13-comparison.diff) · [R13 output][r13log]

## Runtime and endpoint walk

`server` paths begin with `scripts/store-functions/store-preview/`. `browser` paths begin with `scripts/store-preview/`. All line numbers refer to the runtime in the executed revision. [Executed source tree][candidate]

| Block | Reads, action, and verification |
| --- | --- |
| `netlify.toml:1–3,27–36`, `server index.mjs:80–96` | Local Dev and Deploy Preview route to `scripts/store-functions`. Default caller reads `NETLIFY_DEV` and deploy context, uses `local-store-test-orders` in CLI Dev, `synthetic-store-orders` in Deploy Preview, and delegates to `handleStorePreview`. Executes as written in the harness with missing deploy metadata, real Blob client and a loopback ledger. The inherited `87b710f` fixed missing `Context.deploy.context`. R14 ran the default Function in the harness. The authorized pack preflight still calls for Netlify Dev offline. |
| `server index.mjs:10–28`, `server nmi.mjs:26–42` | Rejects production and branch contexts, accepts local dev and Deploy Preview. Reads `DC_NMI_SANDBOX_ENABLED` for a loopback dev request, followed by `DC_NMI_SANDBOX_MERCHANT_ID`, `DC_NMI_SANDBOX_PRIVATE_API_KEY` and `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY`. Merchant ID is a presence gate. `gateway` is omitted from GET. The only account field returned is the public component field. Executes as written for the documented absent, configured and closed branches. |
| `server index.mjs:30–71`, `server store.mjs:54–125`, `server shipping.mjs:1–48` | Parses allowlisted cart shape, derives prices server-side and validates the hosted token syntax. Reads `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`, `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS`. Rejects a pending quote before opening the ledger or dispatching. Executes as written for approved-format fixture tokens, price validation and unconfigured merchandise quote holds. Actual provider-issued token shape awaits A. |
| `scripts/build-store-preview.cjs:23–29`, `browser store.mjs:210–249,283–356,359–373`, `browser nmi-hosted-fields.mjs:3–42` | Bundles the pinned hosted component, mounts it with the public field for complete authorized-test checkout, forwards only the returned token alongside the local cart fields and preserves the request reference and shipping selection on uncertain results. Executes as written with the replacement component. `87b710f` already fixed retained review state across reload. Static installed bundle audit again found the hosted tokenization endpoints at `secure.nmi.com`; A owns confirmation of sandbox namespace and same-account REST redemption before using actual hosted test card data. If incompatible, ENGINEER owns integrating the approved test component. [Static SDK audit](../evidence/round14-checkout/sdk-boundary.txt) |
| `server synthetic-payment.mjs:47–72`, `server nmi.mjs:44–91` | Builds positive numeric amounts from server cents, stores the original order reference, claims one conditional ledger key, selects `/payments/sale` or `/subscriptions` and supplies the “first sale” plus monthly plan fields for recurring. No extra environment reads. Both requests executed through the default caller, account adapter and HTTP fixture. The account's actual first Sale and reference response contract remain PACK-GATED A/C. |
| `server nmi.mjs:4–6,26–41,148–174` | Default sandbox caller supplies the fixed sandbox REST origin and server-only `DC_NMI_SANDBOX_PRIVATE_API_KEY` as authorization. Shared account transport builds JSON POST, rejects redirects and uses a ten-second timeout. The fixed sandbox URL was observed at the fetch boundary before loopback redirection in the harness. Executes as written to that boundary. Actual API acceptance, outcomes and correlation are PACK-GATED A/B. |
| `server nmi.mjs:93–105,148–174`, `server synthetic-payment.mjs:3–37,56–97`, `browser store.mjs:302–351` | Classifies response and requires valid transaction and subscription references. Uses an uncertain state for unverified results and commits one ledger outcome. Shows receipt for a confirmed test. No extra environment reads. Executed approved, decline, ambiguous and concurrent replay. An interrupted result save needs the approved authenticated lookup from B before resolving a held checkout. |
| `server nmi.mjs:15–24,121–146`, `server index.mjs:10–15,80–96`, `netlify.toml:1–3,27–36` | Production helper reads `DC_NMI_LIVE`, `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY`, `DC_NMI_PUBLIC_TOKENIZATION_KEY` and the same shipping fields. It rejects test references, then calls the production REST origin through the shared account transport. The live-adapter contract unit test uses a stub. `git grep -n createLiveNmiGateway HEAD -- scripts ':!*.test.mjs'` returned only `HEAD:scripts/store-functions/store-preview/nmi.mjs:121:export function createLiveNmiGateway({ context, env, send = fetch }) {`. The public checkout has no production caller. ENGINEER owns the approved production entry and routing, durable paid-order recovery, provider reconciliation, fulfillment, Club entitlements and renewal-event handling. MERCHANT SIDE owns the live account and VAR. DAVID owns secure production entry and the live-switch word last. |

The approved test caller reaches the sandbox transport as written once the named fields are present. The hosted provider boundary and actual REST contract remain gated by A/B/C. No additional engineer-side wiring defect was found for beginning the authorized test sequence on the pinned runtime. Any provider contract incompatibility must stop the affected case and be diagnosed from the approved output. PR #3's default synthetic runtime remains a separate release-line issue for ENGINEER if an authorized test or production path later needs to land there.

## Pack supplements and one-pass statement

No additional payment-pack field is required. Keep Sitting A's hosted namespace and matched sandbox redemption confirmation, Sitting B's approved provider lookup, and Sitting C's distinct first Sale and linked renewal records. Gift Box and shirt shipping remain separate DAVID-owned merchandise inputs. [Round 14 pack][r14pack] · [Carried R13 pack][r13pack]

Checked against R14-1's published steps 0–7, the sequence agrees on order, gates and expected evidence. Step 0 carries the pack's partial-landing rule, including a separate hold for first-charge contract and renewal method. Step 1 can use the R13 runtime `87b710f` or the verified matching R14 rehearsal revision `5b4eea0`. Both pricing checks exercise the pack's cardless and tokenless shape case. They shared one unclaimed fixture request ID. For the authorized pass use fresh separate requests as the pack specifies. Merchant readiness, credential values and approval materials belong only in their approved destinations. [Round 14 pack][r14pack]

| Order | State and action on landing |
| --- | --- |
| 0. One secure David entry session | **PACK-GATED A/B/C.** MERCHANT SIDE supplies authorized sandbox scope, compatible hosted namespace, case mechanisms and lookup, and linked-first-Sale/renewal method. DAVID enters the three A fields himself in the approved masked local Dev Functions route, approves B case names in the QA plan and arranges any C access the approved method requires. ENGINEER checks presence by field plus account and permission matches, then runs independently authorized cases if the pack partially lands. An unconfirmed first Sale contract holds first charges. An unconfirmed renewal method holds renewals. |
| 1. Isolated default caller preflight | **CODE-VERIFIED and REHEARSED.** Authorized preflight is **PACK-GATED A/B**. Build the matching runtime, start isolated Netlify Dev offline, enable the local engineer switch, verify exact revision, loopback and local ledger, and quote the HTTP 200 public-only sandbox gate. Run the approved hosted token preflight after A compatibility confirmation and before submitting case data. |
| 2. Book One Sales | **REHEARSED, PACK-GATED A/B.** Run both account-backed Sales through the default caller and match order, provider reference, amount, shipping, status and visible receipt. |
| 3. Gift Box and shirt Sales | **REHEARSED** to the exact three sandbox quote holds and separate synthetic receipts. Account-backed results are **PACK-GATED A/B** with separate DAVID merchandise quotes. Read approved quotes by field, run each eligible normal account Sale, reconcile the provider result and record any still-missing quote per SKU. |
| 4. Club first charges | **REHEARSED, PACK-GATED A/B/C.** Submit all three normal Club checkouts, reconcile the distinct first transaction and subscription, amount, next billed date and confirmation. |
| 5. Linked renewal | **REHEARSED, PACK-GATED C** and dependent on the established first charge. Use the authorized renewal operation or observation, retrieve the distinct provider renewal and reconcile original order, first transaction, subscription, renewal amount, status and time per tier. |
| 6a. Client-price validation | **REHEARSED.** The authorized run remains **PACK-GATED B** and depends on the configured isolated caller in step 1. Send the two separate cardless checks and quote the distinct HTTP 400 messages, zero dispatch and zero ledger additions. |
| 6b. Decline and ambiguous payment | **REHEARSED, PACK-GATED A/B.** Execute approved mechanisms and reconcile the recorded buyer response, no confirmed order, no access and authoritative provider result. Preserve the held checkout reference when uncertain. |
| 6c. Duplicate submission | **REHEARSED, PACK-GATED A/B.** Repeat a concurrent normal routed attempt and identical replay, then reconcile one provider dispatch, transaction, order and subscription. |
| 7. Post-credential verification | **PACK-GATED A/B/C.** ENGINEER reconciles runtime, provider and ledger results, sanitizes the evidence and terminates isolated secret injection. Closure depends on exact executed provider evidence and separate approved merchandise quotes. |

The five eligible fixture account paths, three merchandise holds with separate synthetic confirmations, three fixture renewals and all safety cases are **REHEARSED** as quoted above. Real test-mode preflight, hosted token and provider proof for each product, first charges, linked renewals, provider-backed safety and the post-credential pass remain open under their individual pack gates. MERCHANT SIDE owns account authority, supported methods and authenticated lookups. DAVID owns secure entry, approvals and merchandise quotes. ENGINEER owns executing and documenting the approved proof and any integration change an authorized result identifies. Live activation remains held.

[pr3]: https://github.com/eaglevisiondigital/dustincourageous/commit/02c141852c5d71665feffe0e977dd1546efb9b42
[candidate]: https://github.com/eaglevisiondigital/dustincourageous/commit/5b4eea0598c852eecec398e6e2b4787e13ea8e77
[r13]: https://github.com/eaglevisiondigital/dustincourageous/blob/312a71609e64fda353f028b0ce48ac570d8a3cbe/docs/launch/2026-11-30-round13-nmi-rehearsal.md
[r13log]: https://github.com/eaglevisiondigital/dustincourageous/blob/312a71609e64fda353f028b0ce48ac570d8a3cbe/docs/evidence/round13-checkout/rehearsal.txt
[r13pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/d73544a09ada2266cdf6fc8f3c16a89e7091b178/docs/launch/2026-11-30-round13-activation-input-pack.md
[r14foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/e534465c15d7e221ae0a143bcee0736eb2689f2b/docs/launch/2026-11-30-round14-foundation.md
[r14pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/e534465c15d7e221ae0a143bcee0736eb2689f2b/docs/launch/2026-11-30-round14-activation-input-pack.md
````

## R14-6 per-item closing evidence and complete David list

[GitHub source at `9aceddb293eb063c7f739d532a2294f35ac4363c`](https://github.com/eaglevisiondigital/dustincourageous/blob/9aceddb293eb063c7f739d532a2294f35ac4363c/docs/audits/round14-r14-6/README.md)

````markdown
Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `r14-6`.

# Round 14 final verification

## GitHub and Netlify read-back

At consolidation, `git ls-remote origin refs/heads/main refs/pull/2/head refs/pull/3/head refs/heads/build/adventure-club-app 'refs/heads/r14-*'` returned the refs in [GitHub read-back](remote-heads.log). GitHub's PR metadata returned `state=open, draft=true, merged=false` on both drafts. The R14-6 evidence commit was pushed, then GitHub returned its exact head in the final engineering report. A committed file cannot include the hash of its own commit. [PR #2][club-pr] · [PR #3][store-pr]

Main and `build/adventure-club-app` match R14-1's opening read-back. R14-1 established PR #2 at `0ac7028`, the package-only successor to `4a99cb6` that predated this round. R14-2 advanced draft PR #2 to `c06b8f6` with the four shared hero template stylesheets. PR #3 opened at R14-1's `02c1418` and advanced to `3b3504d` with the three marketing copy changes visible in the draft. The checkout, lockfile and Netlify config comparison returned `exit=0` with no differences. These are verified R14-2 draft-head transitions. [Foundation][foundation] · [Draft transitions](draft-transitions.log) · [R14-2][lines]

The Netlify project read-back identified production deploy `6aa23a457443fc00089deafe` as current. The deploy details returned `state=ready`, `context=production`, `branch=main`, `commit_ref=57b37be469569b909095172de0cd5bc392a755b8`, `available_functions=[]`, and `required_functions=[]`. The marketing site is still serving from main. The site cannot take a payment. [Production deploy][production] · [Provider read-back](provider-readback.json)

GitHub Actions completed successfully at the exact candidate heads. PR #2's run was `46424066491` and PR #3's run was `46423154251`. Netlify returned Store preview `6b0d7210860a99f5f226e063`, `state=ready`, `context=deploy-preview`, `entry_path=/store-preview/` and the `store-preview` function at `3b3504d`. This establishes deploy metadata. The hosted aliases returned proxy 403 from this workspace, and R14-2 and R14-6 verified the exact code locally. [Club CI](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46424066491) · [Store CI](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46423154251) · [Store preview metadata](https://app.netlify.com/projects/dustincourageous/deploys/6b0d7210860a99f5f226e063) · [R14-2][lines]

## Rulings ancestry at the final draft heads

Each `git merge-base --is-ancestor` invocation returned exit 1, as recorded in [Static checks](static-checks.log). The two Round 3 objects are evidence commits. The active code carries the rulings through the commits below.

| Draft | Round 3 returns evidence `37aa25f` | Round 3 navy games evidence `4e6c73a` | Active implementation |
| --- | --- | --- | --- |
| PR #2 `c06b8f6` | Exit 1 | Exit 1 | `f1e6bea` and `9389ba6` supply the locked returns language and Club placements. `c7d712c` and `d58e6e8` supply the shared navy game styling. |
| PR #3 `3b3504d` | Exit 1 | Exit 1 | `9aa30f4` and `02c1418` supply the Store and legacy mirror returns wording. The Store build contains no Club game components. |

## Per-item verification

The independent Chromium verification used the exact-PR local Store build with the real preview handler and an in-memory order store, and the exact-PR Club code with a synthetic guardian and household. Both fixtures routed locally. The Club spot covered desktop and 390 px. The R14-2 full run supplies broader route and viewport results.

The initial locked installs hit the runner's default npm cache write failure. npm reported `Log files were not written due to an error writing to the directory: /home/agent/.npm/_logs`. With `npm ci --ignore-scripts --cache /workspace/work/r14-2-npm`, the Store returned `added 48 packages in 1s` and Club returned `added 37 packages in 1s`. Store ran `npm test`, `node scripts/build-store-preview.cjs` and the local Chromium spot through the normal browser review and preview handler. Club ran Vite on loopback and the Chromium guardian fixture through the real application components. [Store tests](store-tests.log) · [Store browser](store-spot.log) · [Club browser](club-spot.log)

| Check | Result and evidence |
| --- | --- |
| Seller | **PASS.** The Store merchant object gave `Dustin Courageous LLC, DBA Dustin Courageous`. Its policy and checkout footers name the same seller. Club Family Settings displayed `Paid enrollment is not open yet. Offered by Dustin Courageous LLC, DBA Dustin Courageous.` [Store spot](store-spot.log) · [Club spot](club-spot.log) · [Static checks](static-checks.log) |
| Three Club tiers | **PASS.** Store and Family Settings displayed Child `$9.99 / month`, Family `$19.99 / month`, and ministry or homeschool `$49.00 / month`. The shared tier catalog has the same SHA-256 on both drafts. [Store spot](store-spot.log) · [Club spot](club-spot.log) · [R14-2][lines] |
| Gift Box | **PASS** for the ruled price and visible rate hold. Chromium displayed `$69.99` and `Shipping and handling Pending`. The catalog returned `giftBoxPerBoxCents:null`. The separate `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` rate is a DAVID-owned gate. [Store spot](store-spot.log) · [Checkpoint][checkpoint] |
| T-shirts | **PASS.** Chromium displayed `SHIRT-KIDS $19.99` and `SHIRT-ADULT $25.00`. The separate sandbox shirt quote and white sample approval remain with DAVID. [Store spot](store-spot.log) · [Inventory][inventory] |
| Book shipping | **PASS.** The catalog returned `bookStandardPerBookCents:799` and `bookPriorityPerBookCents:1499`. R14-3 executed a one-book standard quote of 799 cents, two-book standard of 1598 cents, and a one-book priority quote of 1499 cents. [Store spot](store-spot.log) · [Checkpoint][checkpoint] |
| Locked returns policy | **PASS.** Each quoted insertion follows below, including the PR #3 legacy mirror. [R14-2 enumeration][lines] |
| TLC 2 navy games | **PASS.** At 390 and 1440 px both computed `linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57))`, border `rgb(52, 119, 187)` and text `rgb(244, 248, 255)`. [Club spot](club-spot.log) · [Scramble desktop](screenshots/scripture-scramble-1440.jpg) · [Scramble phone](screenshots/scripture-scramble-390.jpg) · [Puzzle desktop](screenshots/picture-puzzle-1440.jpg) · [Puzzle phone](screenshots/picture-puzzle-390.jpg) |
| TLC 3 hero sign | **PASS.** R14-2 closed the shared crop at `c06b8f6`. The separate desktop and 390 px primary hero screenshots show the full “NO FEAR HERE!” lettering on both Family Overview and Adventure Home. R14-2 verified the Sally, QA Comet and QA Nova hero, Bible Basecamp, My Books, Trophy Room, Family Overview and the separate approved Activities sign reading “ADVENTURE AWAITS!” at desktop and phone sizes. [R14-2 banner evidence][lines] · [Family desktop](screenshots/family-primary-hero-1440.jpg) · [Family phone](screenshots/family-primary-hero-390.jpg) · [Kid desktop](screenshots/kid-primary-hero-1440.jpg) · [Kid phone](screenshots/kid-primary-hero-390.jpg) |
| TLC 4 full-scroll | **PASS.** R14-2 reached the full document bottom with zero document overflow, uncaught browser errors or console errors across 42 surfaces at each of 1440, 320, 390 and 430 px. The per-surface results follow. The fixture exercised the published Book One companion. Its gated reader was unavailable, and David’s signed-in test remains the account-specific acceptance gate. [R14-2 full-scroll record][lines] |
| Mobile shell | **PASS.** R14-2 returned zero document overflow at 320, 390 and 430 px. The independent 390 px spot returned `390/390/390` for client width, scroll width, and viewport on Family Overview, Adventure Home, Activities Center and both games. [Club spot](club-spot.log) · [R14-2][lines] |
| Club authenticated placements | **PASS** on the exact-head fixture. The populated cart, canceled checkout return and Orders & fulfillment displayed the policy verbatim at 390 and 1440 px. [Club spot](club-spot.log) · [R14-2][lines] |
| Club test package | **PASS. DAVID-TEST-READY** at `c06b8f6`. The package SHA-256 is `ca45430595337d301280be0d871410b6fe1eb5a52cdbf14d18d3a6160fb44e7b`. The hosted preview alias returned proxy HTTP 403 and the exact local checkout returned HTTP 200. The engineer walkthrough passed on the exact local route. R14-2 also returned 348 app assertions, 14 isolated SQL suites and 94 isolated Auth/PostgREST assertions passing. DAVID's signed-in desktop and phone walkthrough and separate merge word remain. [Package on the final PR #2 head][david-test] · [R14-2][lines] |
| Test-mode activation proof | **FAIL.** Mode B rehearsal executed. The approved NMI account proof and post-credential reconciliation remain open. The activation closure below carries the execution result per stage. [R14-5][activation] · [Inventory][inventory] |
| Activation Input Pack | **PASS** for the committed one-pass package. **FAIL** for readiness to execute provider proof. Sittings A, B and C are **NOT LANDED**. [Foundation][foundation] · [Final pack][pack] · [R14-5][activation] |
| December 3 checkpoint | **PASS. STANDING VERIFIED-ARMED** for Thursday, December 3, 2026 at 11:59 p.m. Central. The itemized intake and log read-back is below. [Checkpoint][checkpoint] |
| Book One inventory and KDP/Amazon | **FAIL** for a physical stock or verified public listing claim. R14-3 states “Book One items not found. Physical count blank.” Its recovered submitted print master is 39 pages. KDP acceptance, a current public listing, the ASIN/Amazon URL, and order/shipment and physical receipt remain unverified. DAVID owns those supply items. The checkpoint flags stock and dependent fulfillment claims independently of payment activation. [Checkpoint][checkpoint] |
| Payment copy and controls | **PASS.** Store displayed `Live payment step is gated` and a disabled `Pay` button. Its in-memory save yielded `HTTP 201 | payment_gated | Pay disabled | chargeCents=0`. Club showed disabled `Checkout coming soon` and paid enrollment closed. The production marketing copy says direct orders are forthcoming. The source and rendered buyer surfaces checked present payment as unavailable. [Store spot](store-spot.log) · [Club spot](club-spot.log) · [Static checks](static-checks.log) |
| Draft and production hold | **PASS.** Both PRs remained open, draft and unmerged. Netlify currently serves main with zero available functions. [Provider read-back](provider-readback.json) · [R14-2][lines] · [Production][production] |

Store `npm test` at the final PR #3 commit returned `tests 28, pass 28, fail 0`. The Chromium log captures the separate scoped browser assertions. [Store test output](store-tests.log)

### Locked returns policy at each insertion

| Draft | Insertion point | Verdict | Text as read back |
| --- | --- | --- | --- |
| Club | Root `shipping-returns.html:7` → `#direct-order-returns-policy` | **PASS, verbatim** | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Club | Marketing legacy mirror `dustin-courageous-netlify/shipping-returns.html:6` → `#direct-order-returns-policy` | **PASS, verbatim** | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Club | `shared/returns-policy.json:1` | **PASS, verbatim** | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Club | Canceled checkout return, `club-app/src/components/FamilyStore.tsx:430` | **PASS, verbatim** | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Club | Populated cart, `club-app/src/components/FamilyStore.tsx:645` | **PASS, verbatim** | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Club | Orders & fulfillment, `club-app/src/components/OrderHistoryCard.tsx:81` | **PASS, verbatim** | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Store | Root `shipping-returns.html:7` → `#direct-order-returns-policy` | **PASS, verbatim** | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Store | **Legacy mirror** `dustin-courageous-netlify/shipping-returns.html:6` → `#direct-order-returns-policy` | **PASS, verbatim** | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Store | `scripts/store-functions/store-preview/returns-policy.cjs:1` | **PASS, verbatim** | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Store | Built policy page `#returns-policy`, `scripts/store-preview/policy.html:24` and `scripts/build-store-preview.cjs:24–26` | **PASS, verbatim** | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Store | Catalog API `policy.returns`, `scripts/store-functions/store-preview/store.mjs:57` | **PASS, verbatim** | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Store | Checkout review `#checkout-policy`, `scripts/store-preview/store.mjs:182–187` | **PASS, verbatim** | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Store | Gated confirmation `#receipt-policy`, `scripts/store-preview/store.mjs:273` | **PASS, verbatim** | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |
| Store | Saved synthetic order `returnsPolicy`, `scripts/store-functions/store-preview/store.mjs:122` | **PASS, verbatim** | All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. |

The prior wording beginning “Shipping and return details will be published” was absent from the scoped current draft sources. The PR #3 legacy mirror landed on `02c141852c5d71665feffe0e977dd1546efb9b42`. R14-6 found the locked copy present at every enumerated point and made no returns-text change. [R14-2 enumeration][lines] · [Store spot](store-spot.log) · [Club spot](club-spot.log) · [Static checks](static-checks.log)

### TLC 4 per-surface full-scroll results

R14-2 scrolled each measured surface from the top to its full document limit and checked width at the measured stops. The measurements below are the captured bottom scroll offsets. The exact data also records each viewport width, document width, stop count, and browser error result. [R14-2 geometry](https://github.com/eaglevisiondigital/dustincourageous/blob/80be83846eaf974cae7960f21859523924a42bf0/docs/audits/round14-r14-2/club-browser.log)

| Surface | 1440 px | 320 px | 390 px | 430 px |
| --- | --- | --- | --- | --- |
| Family overview | PASS, 2860 px | PASS, 6295 px | PASS, 5751 px | PASS, 5447 px |
| Family progress grid | PASS, 2860 px | PASS, 6295 px | PASS, 5751 px | PASS, 5447 px |
| Child detail progress | PASS, 2860 px | PASS, 6295 px | PASS, 5751 px | PASS, 5447 px |
| Child detail rewards | PASS, 2860 px | PASS, 6295 px | PASS, 5751 px | PASS, 5447 px |
| Child detail notifications | PASS, 2860 px | PASS, 6295 px | PASS, 5751 px | PASS, 5447 px |
| Child detail reading | PASS, 2860 px | PASS, 6295 px | PASS, 5751 px | PASS, 5447 px |
| Membership access | PASS, 2737 px | PASS, 4946 px | PASS, 4300 px | PASS, 4108 px |
| Membership privacy | PASS, 2737 px | PASS, 4946 px | PASS, 4300 px | PASS, 4108 px |
| Membership referral support | PASS, 2737 px | PASS, 4946 px | PASS, 4300 px | PASS, 4108 px |
| Membership settings | PASS, 2737 px | PASS, 4946 px | PASS, 4300 px | PASS, 4108 px |
| Membership order history | PASS, 2737 px | PASS, 4946 px | PASS, 4300 px | PASS, 4108 px |
| Membership plan | PASS, 2737 px | PASS, 4946 px | PASS, 4300 px | PASS, 4108 px |
| Settings notifications | PASS, 2322 px | PASS, 4345 px | PASS, 3844 px | PASS, 3692 px |
| Settings household | PASS, 2561 px | PASS, 4704 px | PASS, 4195 px | PASS, 4029 px |
| Settings pin | PASS, 1995 px | PASS, 3696 px | PASS, 3275 px | PASS, 3135 px |
| Family activities | PASS, 867 px | PASS, 2171 px | PASS, 1724 px | PASS, 1655 px |
| Family faith | PASS, 867 px | PASS, 2171 px | PASS, 1724 px | PASS, 1655 px |
| Family groups | PASS, 4 px | PASS, 185 px | PASS, 107 px | PASS, 107 px |
| Family events | PASS, 4 px | PASS, 88 px | PASS, 37 px | PASS, 37 px |
| Family store | PASS, 86 px | PASS, 872 px | PASS, 780 px | PASS, 805 px |
| Family store catalog | PASS, 86 px | PASS, 872 px | PASS, 780 px | PASS, 805 px |
| Family store cart | PASS, 86 px | PASS, 872 px | PASS, 780 px | PASS, 805 px |
| Kid home | PASS, 819 px | PASS, 2384 px | PASS, 2270 px | PASS, 2147 px |
| Kid personal comet | PASS, 819 px | PASS, 2424 px | PASS, 2270 px | PASS, 2147 px |
| Kid personal nova | PASS, 819 px | PASS, 2384 px | PASS, 2270 px | PASS, 2147 px |
| Kid bible | PASS, 58 px | PASS, 963 px | PASS, 812 px | PASS, 732 px |
| Bible memory | PASS, 0 px | PASS, 673 px | PASS, 526 px | PASS, 526 px |
| Bible devotionals | PASS, 0 px | PASS, 340 px | PASS, 335 px | PASS, 335 px |
| Bible identity | PASS, 0 px | PASS, 340 px | PASS, 335 px | PASS, 335 px |
| Bible prayer | PASS, 0 px | PASS, 340 px | PASS, 335 px | PASS, 335 px |
| Kid books | PASS, 799 px | PASS, 2841 px | PASS, 2550 px | PASS, 2351 px |
| Kid book steps | PASS, 799 px | PASS, 2841 px | PASS, 2550 px | PASS, 2351 px |
| Kid trophies | PASS, 773 px | PASS, 2005 px | PASS, 1868 px | PASS, 1739 px |
| Kid activities | PASS, 1226 px | PASS, 3823 px | PASS, 3489 px | PASS, 3410 px |
| Game scramble | PASS, 1226 px | PASS, 3823 px | PASS, 3521 px | PASS, 3460 px |
| Game puzzle | PASS, 1532 px | PASS, 3534 px | PASS, 3455 px | PASS, 3452 px |
| Game puzzle 40 | PASS, 1834 px | PASS, 3936 px | PASS, 3837 px | PASS, 3834 px |
| Activity missions | PASS, 1340 px | PASS, 4399 px | PASS, 3902 px | PASS, 3842 px |
| Activity missions shield | PASS, 1340 px | PASS, 4399 px | PASS, 3902 px | PASS, 3842 px |
| Activity coloring | PASS, 1370 px | PASS, 4470 px | PASS, 3805 px | PASS, 3815 px |
| Activity coloring shield | PASS, 1370 px | PASS, 4470 px | PASS, 3805 px | PASS, 3815 px |
| Activity coloring studio | PASS, 2544 px | PASS, 5719 px | PASS, 4894 px | PASS, 4903 px |

### December 3 checkpoint read-back

| Canonical field | State |
| --- | --- |
| Confirmation source | Blank |
| Confirmation date and time received, Central | Blank |
| Edition or format | Blank |
| Count ordered | Blank |
| Count shipped | Blank |
| Expected or actual delivery date | Blank |
| Count physically confirmed | Blank by design |
| Evidence filing location and reference | Blank |
| Status or flag | Blank pending the check |
| Date and time checked, Central | Blank pending the check |
| Missing evidence or confirmed shortfall | Blank pending the check |
| Follow-up owner | Blank in the log pending the check. DAVID owns supply and physical count confirmation. |

R14-3 recovered an older “37 raster pages” proof and the later “39-page KDP interior submitted for final publication” with a “Source PDF: 39 pages.” Its source scan returned no populated Book One ASIN or Amazon URL, and the Store's Book One link slot remained empty. The R14-3 opening snapshot found August 31 on main's homepage and legacy Books page, and September 30 on the main Books page. R14-2 aligned the final Store candidate with the September 30 / October 30 Book One and Book Two schedule. The production marketing files still carry the discrepancy. Those marketing dates establish neither KDP acceptance nor orderability. [Checkpoint][checkpoint] · [Store release-date evidence][lines]

ENGINEER enters supplied evidence in this canonical record. At the deadline ENGINEER records `Book One inventory unconfirmed` when evidence or receipt is absent, or `Book One inventory shortfall` when physical confirmation is below 100. A confirmed receipt determines stock and dependent fulfillment claims. Merchant account and VAR delay past Wednesday, December 2 carries the live switch forward while gated verification, Club acceptance support, and Q2 intake continue. [Checkpoint][checkpoint]

### Activation closure by ordered step

| Order | R14-5 closing state and next action |
| --- | --- |
| 0. One secure David entry session | **PACK-GATED A/B/C.** MERCHANT SIDE supplies authorized sandbox scope, compatible hosted namespace, case mechanisms and lookup, and linked-first-Sale/renewal method. DAVID enters the three A fields himself in the approved masked local Dev Functions route, approves B case names in the QA plan and arranges any C access the approved method requires. ENGINEER checks presence by field plus account and permission matches, then runs independently authorized cases if the pack partially lands. An unconfirmed first Sale contract holds first charges. An unconfirmed renewal method holds renewals. |
| 1. Isolated default caller preflight | **CODE-VERIFIED and REHEARSED.** Authorized preflight is **PACK-GATED A/B**. Build the matching runtime, start isolated Netlify Dev offline, enable the local engineer switch, verify exact revision, loopback and local ledger, and quote the HTTP 200 public-only sandbox gate. Run the approved hosted token preflight after A compatibility confirmation and before submitting case data. |
| 2. Book One Sales | **REHEARSED, PACK-GATED A/B.** Run both account-backed Sales through the default caller and match order, provider reference, amount, shipping, status and visible receipt. |
| 3. Gift Box and shirt Sales | **REHEARSED** to the exact three sandbox quote holds and separate synthetic receipts. Account-backed results are **PACK-GATED A/B** with separate DAVID merchandise quotes. Read approved quotes by field, run each eligible normal account Sale, reconcile the provider result and record any still-missing quote per SKU. |
| 4. Club first charges | **REHEARSED, PACK-GATED A/B/C.** Submit all three normal Club checkouts, reconcile the distinct first transaction and subscription, amount, next billed date and confirmation. |
| 5. Linked renewal | **REHEARSED, PACK-GATED C** and dependent on the established first charge. Use the authorized renewal operation or observation, retrieve the distinct provider renewal and reconcile original order, first transaction, subscription, renewal amount, status and time per tier. |
| 6a. Client-price validation | **REHEARSED.** The authorized run remains **PACK-GATED B** and depends on the configured isolated caller in step 1. Send the two separate cardless checks and quote the distinct HTTP 400 messages, zero dispatch and zero ledger additions. |
| 6b. Decline and ambiguous payment | **REHEARSED, PACK-GATED A/B.** Execute approved mechanisms and reconcile the recorded buyer response, no confirmed order, no access and authoritative provider result. Preserve the held checkout reference when uncertain. |
| 6c. Duplicate submission | **REHEARSED, PACK-GATED A/B.** Repeat a concurrent normal routed attempt and identical replay, then reconcile one provider dispatch, transaction, order and subscription. |
| 7. Post-credential verification | **PACK-GATED A/B/C.** ENGINEER reconciles runtime, provider and ledger results, sanitizes the evidence and terminates isolated secret injection. Closure depends on exact executed provider evidence and separate approved merchandise quotes. |

## NOT READY FOR PRODUCTION

The site cannot take a payment. The authorized NMI test-mode proof remains open. R14-5's loopback rehearsal exercised the gated default caller and account adapter on its isolated candidate with zero NMI calls. It produced fixture confirmations for books and the three initial Club charges, three linked fixture renewals, and the safety assertions. Gift Box and shirts reached the intentional quote holds and received separate synthetic receipts. MERCHANT SIDE owns the authorized test-account, lookup and independent renewal methods, and the production account and VAR. DAVID owns secure entry, scenario and shipping approvals, signed-in Club acceptance, the separate merge word and live-switch word. ENGINEER owns the authorized provider execution and verification, and the guarded production caller, ledger, reconciliation, fulfillment, entitlement and verified renewal-event safeguards. [Execution][activation] · [Launch inventory][inventory]

### Unmet gates and owners

The committed inventory contains 69 gates, 22 READY and 47 NOT READY. Each unresolved gate below carries its inventory owner. [Inventory][inventory]

| Gate | Owner |
| --- | --- |
| A · Sandbox Sale and recurring authority | MERCHANT SIDE |
| A · `DC_NMI_SANDBOX_MERCHANT_ID` | DAVID |
| A · `DC_NMI_SANDBOX_PRIVATE_API_KEY` | DAVID |
| A · `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | DAVID |
| A · Hosted-field token namespace and redemption | MERCHANT SIDE |
| B · Authorized approval, decline and ambiguous outcomes | MERCHANT SIDE |
| B · Authorized reconciliation lookup | MERCHANT SIDE |
| B · `BOOK1-PB` and `BOOK1-HC` approvals | DAVID |
| B · `GIFT-BOX` approval | DAVID |
| B · `SHIRT-KIDS` and `SHIRT-ADULT` approvals | DAVID |
| B · `CLUB-CHILD`, `CLUB-FAMILY` and `CLUB-MINISTRY` approvals | DAVID |
| B · Linked renewal scenarios | DAVID |
| B · Client price validation | DAVID |
| B · Decline and ambiguous outcomes | DAVID |
| B · Duplicate submission | DAVID |
| C · Hosted first Sale and response contract | MERCHANT SIDE |
| C · Independent linked renewal operation and lookup | MERCHANT SIDE |
| C · Renewal field mappings | MERCHANT SIDE |
| C · Secure operator access when required | DAVID |
| C · Original order/subscription linkage | ENGINEER |
| 0 · David's secure entry | DAVID |
| 1 · Authorized sandbox preflight | ENGINEER |
| 2 · Paperback and hardcover | ENGINEER |
| 3a · Gift Box | ENGINEER |
| 3b · Kids and adult shirts | ENGINEER |
| 4 · Three Club first charges | ENGINEER |
| 5 · Linked renewal against each same order and subscription | ENGINEER |
| 6a · Client-supplied prices rejected | ENGINEER |
| 6b · Decline and ambiguous outcome guards | ENGINEER |
| 6c · Duplicate submission guard | ENGINEER |
| 7 · Post-credential sandbox verification | ENGINEER |
| Club signed-in acceptance test | DAVID |
| Club merge word · HELD | DAVID |
| 100 Book One copies physically on hand | DAVID |
| Q2 · Book One ASIN or Amazon URL | DAVID |
| Q2 · KDP Bookshelf screenshots | DAVID |
| Q2 · 100-copy order and shipment confirmation | DAVID |
| Gift Box shipping and handling amount | DAVID |
| Gift Box isolated test quote | DAVID |
| T-shirt sandbox shipping method and quote | DAVID |
| White T-shirt sample approval | DAVID |
| 1 · Dustin Courageous LLC merchant account and VAR | MERCHANT SIDE |
| 2 · Guarded production runtime and secret destination | ENGINEER |
| 3 · Production secure credential entry | DAVID |
| 4 · Provider test-mode proof | ENGINEER |
| 5 · Engineer post-credential production verification | ENGINEER |
| 6 · Live-switch word · LAST | DAVID |

## Complete David list

Already decided. Seller Dustin Courageous LLC, DBA Dustin Courageous. The gift box contains the approved pictured contents at $69.99 plus shipping and handling. Club monthly tiers are $9.99 child, $19.99 family, and $49 ministry or homeschool. T-shirts are $19.99 kids and $25 adult. Book shipping is $7.99 standard per book and $14.99 priority for one book. The locked returns decision is below.

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

### A. Activation Input Pack

The authorized merchant channel supplies the account authority, contracts and methods first. David completes A, B, and C in one session through the approved secure local Functions route and internal QA plan. The table names destinations and field status. [Final pack][pack] · [Execution supplements][activation]

| Sitting | Owner | Exact field or operational input | Destination | Landing |
| --- | --- | --- | --- | --- |
| A | MERCHANT SIDE | Authorized sandbox Sale and recurring capability | Authorized NMI sandbox account's Sale and recurring features. | **NOT LANDED** |
| A | DAVID | `DC_NMI_SANDBOX_MERCHANT_ID` | Isolated local Netlify Dev Functions environment, read by `previewPaymentGate` through `Netlify.env.get`. | **NOT LANDED** |
| A | DAVID | `DC_NMI_SANDBOX_PRIVATE_API_KEY` | Same isolated local Functions environment. The server-side adapter uses it for the authorization header at `https://sandbox.nmi.com/api/v5`. | **NOT LANDED** |
| A | DAVID | `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | Same local Functions environment; GET `/api/store-preview` exposes the public field as `payment.tokenizationKey` for the isolated browser component. | **NOT LANDED** |
| A | MERCHANT SIDE | Hosted-field test namespace and sandbox redemption compatibility | Authorized test account, pinned hosted payment component and fixed sandbox REST service. This capability uses no extra environment field. | **NOT LANDED** |
| B | MERCHANT SIDE | Sandbox approval, decline and ambiguous/failure scenario methods | Authorized sandbox account and Store hosted component; local checkout receives the component's `paymentToken`. | **NOT LANDED** |
| B | MERCHANT SIDE | Authorized provider test transaction reconciliation lookup | Authorized NMI sandbox transaction lookup or report, then the isolated verification record with masked references. This uses no extra application environment field. | **NOT LANDED** |
| B | DAVID | `BOOK1-PB`, `BOOK1-HC` | Existing local Store book carts and hosted checkout. | **NOT LANDED** |
| B | DAVID | `GIFT-BOX` | Existing local Store Gift Box cart and hosted checkout. | **NOT LANDED** |
| B | DAVID | `SHIRT-KIDS`, `SHIRT-ADULT` | Existing local Store shirt carts and hosted checkout. | **NOT LANDED** |
| B | DAVID | `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges | Existing local Store tier carts and hosted checkout. | **NOT LANDED** |
| B | DAVID | Linked Club renewal per tier | Internal QA plan and authorized NMI sandbox renewal operation and lookup. | **NOT LANDED** |
| B | DAVID | Tampered client price | Normal local Store POST with a deliberately invalid client price field. | **NOT LANDED** |
| B | DAVID | Decline and ambiguous/failure | Existing Store checkout messages and isolated attempt ledger, reconciled to the authorized provider lookup. | **NOT LANDED** |
| B | DAVID | Duplicate submission | Existing local Store POST and its conditional sandbox ledger key. | **NOT LANDED** |
| C | MERCHANT SIDE | Card-hosted-fields first Sale and response contract | Authorized NMI sandbox `/subscriptions` endpoint and account's card-hosted-field workflow. | **NOT LANDED** |
| C | MERCHANT SIDE | Authorized linked-renewal operation or observation plus lookup | Authorized NMI sandbox account and subscription/transaction lookup or authenticated report. The application has no renewal-method environment field. | **NOT LANDED** |
| C | MERCHANT SIDE | Provider renewal record's distinct reference, subscription link, amount, status and time | Provider subscription/transaction lookup or report and sanitized test case evidence. | **NOT LANDED** |
| C | DAVID | Secure operator access if needed | Authorized NMI test account or lookup interface specified by the method. | **NOT LANDED** |
| C | ENGINEER | Original order and subscription linkage | Isolated local order ledger and permitted provider lookup, with references redacted in the evidence. | **PENDING FIRST AUTHORIZED CHARGE** |

The production-only setup remains open. **MERCHANT SIDE** establishes the Dustin Courageous LLC account and VAR under Eagle Vision Payments. **ENGINEER** prepares the guarded production route and approved Functions secret destination. **DAVID** securely enters the production-only `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY`, and `DC_NMI_PUBLIC_TOKENIZATION_KEY` there after that setup and runtime are ready. [Final pack][pack] · [Inventory][inventory]

### B. Gift Box shipping and merchandise

- **DAVID** · Rule the independent Gift Box shipping and handling amount for `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` and approve its separate isolated sandbox quote. The rate stays unset pending the ruling. [Checkpoint][checkpoint] · [Inventory][inventory]
- **DAVID** · Approve the independent shirt test quote in isolated Functions, `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS`, and approve the white T-shirt sample. [Inventory][inventory] · [Prior David list][prior-david]

### C. Club acceptance and merge

1. **DAVID** · Run the signed-in desktop and phone walkthrough on draft PR #2 at `c06b8f68c7f23d030444ff4aa373dc83b08f8aef` using the approved QA account. Check the exact candidate SHA first, use the package's exact-checkout fallback if the hosted preview cannot be verified, and record the URL, SHA, browser and result per surface. [Candidate package][david-test] · [R14-2][lines]
2. **DAVID** · Give the separate Club merge word once the walkthrough passes and David's signed-in test pass stands complete. The merge is HELD. [PR #2][club-pr] · [Inventory][inventory]

### D. Q2 supply when available

- **DAVID** · Supply Book One's ASIN or Amazon listing URL. [Checkpoint][checkpoint]
- **DAVID** · Supply edition-specific KDP Bookshelf screenshots. [Checkpoint][checkpoint]
- **DAVID** · Supply the 100-copy order and shipment confirmation and the physically confirmed receipt count. ENGINEER records the evidence in the canonical checkpoint. An unconfirmed count holds stock statements and dependent fulfillment promises. Q2 blocks no payment activation step. [Checkpoint][checkpoint]

The recovered Round 13 list was checked line by line. Its separate Gift Box sandbox quote, shirt shipping fields, white sample approval, production credential entry and physical receipt count all carry forward. No David-facing item was dropped. [Recovered David list][prior-david] · [Foundation][foundation]

### E. Live-switch word

**DAVID · LAST.** Give explicit authorization for `DC_NMI_LIVE` after provider-backed test-mode proof, the production account and VAR, secure credential entry, and engineering verification are complete. [Final pack][pack] · [Inventory][inventory]

[club-pr]: https://github.com/eaglevisiondigital/dustincourageous/pull/2
[store-pr]: https://github.com/eaglevisiondigital/dustincourageous/pull/3
[production]: https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe
[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/e534465c15d7e221ae0a143bcee0736eb2689f2b/docs/launch/2026-11-30-round14-foundation.md
[pack]: https://github.com/eaglevisiondigital/dustincourageous/blob/e534465c15d7e221ae0a143bcee0736eb2689f2b/docs/launch/2026-11-30-round14-activation-input-pack.md
[lines]: https://github.com/eaglevisiondigital/dustincourageous/blob/80be83846eaf974cae7960f21859523924a42bf0/docs/audits/round14-r14-2/README.md
[checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/75b015e04e3043c81acbf5e473fd52e54ab6b533/docs/launch/2026-11-29-round7-book-one-checkpoint.md#round-14-checkpoint-verification
[inventory]: https://github.com/eaglevisiondigital/dustincourageous/blob/34f65eaa97c3e7f57784ce55fb983d04447175ed/docs/launch/2026-11-30-round14-launch-gate-inventory.md
[activation]: https://github.com/eaglevisiondigital/dustincourageous/blob/62691049b33d2f59e316a7129c121e34dac6199a/docs/launch/2026-11-30-round14-nmi-rehearsal.md
[david-test]: https://github.com/eaglevisiondigital/dustincourageous/blob/c06b8f68c7f23d030444ff4aa373dc83b08f8aef/docs/audits/round6-r6-2/DAVID_TEST.md
[prior-david]: https://github.com/eaglevisiondigital/dustincourageous/blob/0f8636a6cbc53b43e8be18cf4276749e02d17f77/docs/audits/round13-r13-6/README.md#complete-david-list
````
