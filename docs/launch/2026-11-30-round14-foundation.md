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
