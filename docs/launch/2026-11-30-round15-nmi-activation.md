MODE B (no input has landed: the full rehearsal, and everything engineer-side that does not need an input is built and proven so the ONLY things standing between the pack landing and a proven test-mode activation are the inputs themselves).

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · worktree `/workspace/work/r15-1`.

# R15-1 activation close

**The site cannot take a payment.** The three payment inputs are **NOT LANDED**. The independent merchandise quotes are unset. Zero calls reached NMI, zero funds were charged, and the rehearsal produced no fulfillment or Club access. The [foundation][foundation] records A/B/C and the historical evidence source. The [David package][pack] carries all 20 input-pack rows with owners, presence, secure destinations and a one-pass script.

## Exact executed revision

The Store PR #3 opening commit is `3b3504de19719d7b0938a49e8c86ee7dc2a5529c`. The working isolated activation successor is `381b9cfde0e38d497ae9757526144a4bce89c643`, on `r15-1`. `git merge-base --is-ancestor 3b3504d 381b9cf` exited 0. For the authorized run once the pack lands:

```sh
git fetch origin refs/heads/r15-1
git switch --detach 381b9cfde0e38d497ae9757526144a4bce89c643
npm ci --ignore-scripts --no-audit --no-fund --cache /path/to/writable/isolated/npm-cache
node scripts/build-store-preview.cjs
```

Follow the offline Netlify Dev and secure-injection steps in the [David package][pack] from that checkout. The 11 inherited runtime differences from PR #3 wire the dev-only caller, component and isolated ledger into the current Store base, while preserving the draft's synthetic path. The additional [read-only preflight][preflight-code] is local test tooling. The draft PR #3 line lacks the dev-only sandbox gate and wiring, account transport invocation, hosted field path, isolated test ledger selection and preflight. Buyer-facing book presentation work on the draft remains separate. It does not feed the isolated payment proof, which uses the pinned candidate's normal cart, checkout and Function. [Exact file and source read-back][runtime]

The inherited R14 runtime is present via `f9ea3ce` and `8a51892`. A file-level comparison to the previously executed R14 runtime `5b4eea0` reports only `scripts/store-functions/store-preview/nmi.mjs` and the added `scripts/store-sandbox-preflight.mjs` under the runtime paths. During the carry, Git reported a `CONFLICT (modify/delete)` on the old rehearsal script because PR #3 did not contain it. **DIAGNOSED-AND-FIXED** by retaining the final R14 script in this handoff’s evidence directory. The unchanged deliberate presentation separation is visible in the named file comparison. [Runtime changes][runtime]

## Exact rehearsal output and comparison

Locked `npm ci --ignore-scripts --cache /workspace/work/r15-1-npm-cache --no-audit --no-fund` returned `added 52 packages in 2s`. The isolated Store build exited 0. `npm test` returned `tests 29`, `pass 29`, `fail 0`, `skipped 0`. The browser process used `STORE_REHEARSAL_PLAYWRIGHT=/opt/codex/runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs`, `STORE_REHEARSAL_CHROMIUM=/usr/bin/chromium` and the committed `rehearsal.mjs`. [Build][build] · [Unit output][units] · [Rehearsal command and output][rehearsal]

The default Store Function ran in Node. Chromium exercised normal cart and review controls. The harness replaces the hosted component at its module boundary, intercepts both intended sandbox account transport URLs and maps them to the HTTP fixture on loopback. The fixture supplies transport responses and simulates renewal independently of the storefront. Netlify Blobs ran against loopback backing storage with conditional writes enabled. External browser and server calls were blocked. The per-case ledger and three screenshots below are fixture evidence. [Rehearsal source][harness] · [Fixture ledger][ledger] · [Paperback receipt][book-receipt] · [Club receipt][club-receipt] · [Gift Box hold][gift-hold]

| Case | Output and R14-5 comparison | Real test-mode gate |
| --- | --- | --- |
| Paperback `BOOK1-PB` | **REHEARSED.** `POST=201; adapter=/payments/sale auth+token only; server cents=2298; shipping cents=799; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch`. Matches R14-5. | **PACK-GATED A/B**, merchant account authority and compatibility, approvals, outcome and lookup. |
| Hardcover `BOOK1-HC` | **REHEARSED.** `POST=201; adapter=/payments/sale auth+token only; server cents=3498; shipping cents=1499; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch`. Matches R14-5. | **PACK-GATED A/B**. |
| `GIFT-BOX` | **REHEARSED.** `cart=1; review=visible; sandbox quote hold; default caller POST=422 sandbox_shipping_unset; token widget=absent; adapter=0; records=0; receipt=absent`. Separate synthetic checkout returned `POST=201; record=synthetic_confirmed; merchandise cents=6999; shipping=unset; quote incomplete; charge=0; fulfillment=disabled`. Matches R14-5. | **PACK-GATED A/B**, plus DAVID’s separate isolated Gift Box quote. |
| `SHIRT-KIDS` | **REHEARSED.** `POST=422 sandbox_shipping_unset; token widget=absent; adapter=0; records=0; receipt=absent`. Separate synthetic receipt returned `POST=201; merchandise cents=1999; shipping=unset; quote incomplete; charge=0; fulfillment=disabled`. Matches R14-5. | **PACK-GATED A/B**, plus DAVID’s separate shirt quote. |
| `SHIRT-ADULT` | **REHEARSED.** `POST=422 sandbox_shipping_unset; token widget=absent; adapter=0; records=0; receipt=absent`. Separate synthetic receipt returned `POST=201; merchandise cents=2500; shipping=unset; quote incomplete; charge=0; fulfillment=disabled`. Matches R14-5. | **PACK-GATED A/B**, plus DAVID’s separate shirt quote. |
| Club child, family, ministry | **REHEARSED** all first charges. The three rows show `POST=201; adapter=/subscriptions auth+token only`, monthly totals `999`, `1999`, `4900` cents, zero actual charge, receipt, disabled fulfillment and identical-record replay. Matches R14-5. | **PACK-GATED A/B/C** for the three first charges. |
| Linked Club renewals | **REHEARSED** on all three original records. `loopback HTTP renewal pre-due=none, due=approved; linked order/subscription/first transaction; distinct renewal transaction; replay same renewal; Club access disabled`. Matches R14-5. | **PACK-GATED C** and dependent on the first authorized charge. The provider must independently produce or expose the renewal, which the fixture cannot establish. |
| Customer price tampering | **REHEARSED.** `total=400 "Send a preview request ID and a nonempty cart."; line=400 "Choose a valid item and quantity for each cart line."; adapter added=0; records added=0`. Expected outcomes match R14-5. The harness now uses separate checkout IDs, both cardless and tokenless, matching the pack's case instructions. | **PACK-GATED B** for the authorized run and dependent on sandbox preflight. |
| Decline and uncertain outcome | **REHEARSED.** `402 test_payment_declined` and `409 test_payment_unknown`. No confirmed order, subscription/access or receipt. Same-ID replay makes one dispatch. The mixed cart preserves checkout and shipping selection on reload. Matches R14-5. | **PACK-GATED A/B** for provider-backed outcomes and merchant reconciliation. |
| Duplicate | **REHEARSED.** `201 confirmed + 409 processing; replay 200 same order/subscription; one adapter dispatch, one order, one subscription`. Matches R14-5. | **PACK-GATED A/B** to reconcile one authorized provider transaction. |
| Equal first-charge and subscription references | **DIAGNOSED-AND-FIXED.** Direct fixture returned `Recurring same-reference response: expected=unknown observed=approved` on `8a51892`. The prior adapter validated each string and accepted equality. `828e956` requires distinct references. Direct rerun returned `expected=unknown observed=unknown`; default caller returned `HTTP 409 test_payment_unknown; no confirmation or access; same ID replay one dispatch`. This adversarial response-contract coverage is additional to R14-5. | **PACK-GATED C** for actual authorized first-Sale response and distinct-link retrieval. |

Final output: `LOOPBACK REHEARSAL PASS: 5 account-path variants; 3 sandbox shipping holds with separate synthetic receipts; 3 linked fixture renewals; decline/failure/duplicate covered; actual NMI calls=0`.

## Runtime and endpoint walk

Source anchors and actual command output are in the [runtime read-back][runtime]. Real runtime transport below means the default checkout-to-account adapter code used by the isolated Store. The account-backed run itself remains gated by authorized inputs.

| Block | What executes and what remains |
| --- | --- |
| `netlify.toml:27–36`, `server index.mjs:80–96` | Preview/development configure `scripts/store-functions`; default caller reads trusted Netlify deployment context with the `NETLIFY_DEV` local fallback, opens `local-store-test-orders` for CLI dev and `synthetic-store-orders` for Deploy Preview. Both contexts exercised by harness. CLI 27.20.1 loaded the stock Function offline and returned the no-input gate on the pinned revision. |
| `server index.mjs:10–28`, `server nmi.mjs:26–42` | Production and branch contexts return 404 before store access. Deploy Preview remains synthetic. Local loopback dev with `DC_NMI_SANDBOX_ENABLED` checks `DC_NMI_SANDBOX_MERCHANT_ID`, `DC_NMI_SANDBOX_PRIVATE_API_KEY` and `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY`; only the public component field can reach the authorized browser. No inputs returned `catalog=200 sandbox_unavailable; checkout=503 sandbox_configuration_missing; adapter=0; records=0`. Configured behavior was executed against loopback fixtures. Actual preflight remains PACK-GATED A/B. |
| `server index.mjs:30–73`, `server store.mjs:54–125`, `server shipping.mjs:12–48` | Normal submission validates same origin, size, content and shape, requires provider-token syntax and calculates server prices. It reads `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`, `STORE_SHIPPING_METHOD`, and `STORE_SHIPPING_HANDLING_CENTS`; missing quotes fail before ledger and provider work. The two quoted HTTP 400 cases and three HTTP 422 merchandise gates executed. |
| `scripts/build-store-preview.cjs:23–29`, `browser store.mjs:210–249,283–356`, `browser nmi-hosted-fields.mjs:3–42` | The browser renders the test-only component after the local gate and completed quote, reads the public field, submits only its returned token with existing cart inputs and retains original checkout correlation during an uncertain result. The fixture exercised all branches. Static SDK scan returned `secure.nmi.com/token/inline.php`, `secure.nmi.com/token/api/create`, and `secure.nmi.com/token/api/lookup`. Merchant compatibility of those hosted paths with test-only token redemption on the fixed REST origin is PACK-GATED A. ENGINEER owns integration if the authorized service requires a different sandbox widget. |
| `server synthetic-payment.mjs:47–72`, `server nmi.mjs:44–91` | The ledger claims a single checkout ID, derives positive numeric dollars from catalog cents, correlates order ID, and chooses `/payments/sale` or `/subscriptions` with first Sale and the monthly plan. Both executed through the default caller, shared transport and loopback HTTP. Actual account first Sale semantics remain PACK-GATED A/C. |
| `server nmi.mjs:4–6,26–41,152–178` | The default sandbox gateway constructs fixed `https://sandbox.nmi.com/api/v5` URLs. It reads the private test field server-side, sends JSON with a timeout and refuses redirects. The harness asserted path, authorization and token-only request at the local boundary before substituting the HTTP fixture. Actual endpoint processing is PACK-GATED A/B. |
| `server nmi.mjs:93–109,152–178`, `server synthetic-payment.mjs:56–97`, `browser store.mjs:302–351` | Response mapping safely rejects missing, malformed and now equal recurring references. A held attempt maintains the original checkout key. One conditional result is saved, with paid-book and Club fulfillment disabled. Rerun quoted above. Interrupted paid-state reconciliation requires B's authorized provider lookup and C's mapping when recurring. |
| `server nmi.mjs:15–24,125–150` and `server index.mjs:10–15,80–96` | Live-only helper reads `DC_NMI_LIVE`, `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY`, `DC_NMI_PUBLIC_TOKENIZATION_KEY` and the same shipping fields. It rejects test references and uses `https://secure.nmi.com/api/v5` under its production context. Unit assertions exercised a stub only. `git grep -n createLiveNmiGateway 381b9cf -- scripts ':!*.test.mjs'` returned only the definition at `nmi.mjs:125`. No production runtime caller is wired. |

Netlify CLI installation initially stopped with `ENOENT: no such file or directory, mkdir '/home/agent/.config/netlify'`. **DIAGNOSED-AND-FIXED** by setting task-local XDG config/cache and npm cache. The version check returned `netlify-cli/27.20.1 linux-x64 node-v24.22.3`. Offline preflight returned `Loaded function store-preview`, then `HTTP 200 ... payment.mode=sandbox_unavailable; payment.live=false; public component field=ABSENT; no POST or provider calls`. The same executable in required sandbox mode correctly exited 1 on the actual unconfigured runner. The fixture-only positive preflight logged presence without the marker and checked two exact GET requests. The CLI listens on a wildcard network interface in this version. The secure runbook now requires operator-only inbound access for the isolated environment, with no forwarded listeners. [Preflight execution, setup and teardown][offline]

## Engineer build-out and remaining ordered steps

The pinned test-only caller, account configuration scaffolding, local shipping gates, recognizable failure states, isolated order/subscription handling, read-only preflight and ordered runbook are delivered and executed as above. There is no remaining engineer build-out before starting an eligible authorized sandbox case when its inputs land. No pack supplement fields were discovered. Certain positive paths require external inputs, and the production integration is a live-only remainder.

| Order | Close and owner |
| --- | --- |
| 0. One secure session | **PACK-GATED A/B/C**. MERCHANT SIDE supplies authorized account/compatibility, supported methods/lookup and first-Sale/renewal contracts. DAVID enters three A fields, records case approvals and arranges any required C access. ENGINEER verifies presence and actor before separately eligible execution. |
| 1. Isolated normal runtime preflight | **CODE-VERIFIED and REHEARSED**. Actual missing-input CLI gate and fixture-only positive test executed. **PACK-GATED A/B** for authorized mode with genuine account configuration, lookup and approved hosted issuance. |
| 2. Book sales | **REHEARSED, PACK-GATED A/B**. ENGINEER executes two real authorized cases and reconciles cart, approved token, provider result, order and confirmation once eligible. |
| 3. Gift Box and shirt sales | **REHEARSED** to the exact quote holds and separate synthetic receipts. **PACK-GATED A/B** for real outcomes and **DAVID** for three affected test cases' separate merchandise quote configuration. |
| 4. Club first charges | **REHEARSED, PACK-GATED A/B/C**. ENGINEER verifies the actual distinct references, next date, message and disabled access once merchant first-Sale contract and approved method are available. |
| 5. Linked renewals | **REHEARSED, PACK-GATED C** plus original first charges. MERCHANT SIDE identifies independent renewal operation and lookup plus returned field mappings. ENGINEER reconciles distinct renewals to the same subscriptions and original orders. |
| 6a. Price validation | **REHEARSED**. Authorized script still **PACK-GATED B** and requires eligible preflight. Both separate tokenless cases ran and produced the expected 400s without dispatch or record. |
| 6b. Decline and unknown | **REHEARSED, PACK-GATED A/B**. ENGINEER executes approved mechanisms and reconciles unsuccessful/uncertain provider outcomes with no order confirmed or access. |
| 6c. Duplicate | **REHEARSED, PACK-GATED A/B**. ENGINEER reconciles one provider-backed occurrence across concurrent normal checkout and identical replay. |
| 7. Post-credential verification | **CODE-VERIFIED** for presence-only gate tool and local rehearsed evidence shape. **PACK-GATED A/B/C** for actual executed provider, storefront and ledger comparison. ENGINEER records sanitized results and terminates the secure process after execution. |

**DIAGNOSED-AND-OWNED · live-only ENGINEER remainders.** Wire approved production buyer checkout and its guarded caller after the isolated proof and production release design agree. The currently published production site has no functions and the Store default caller deliberately excludes production. Establish the secret destination on the approved production Functions site after the route is chosen and the merchant account/VAR exists. Wire a durable paid-order recovery ledger and authenticated reconciliation with the approved provider lookup, then implement confirmed paid fulfillment against the agreed release and fulfillment rules. Wire Club entitlement changes and verified provider renewal events to the authorized first-Sale/renewal evidence and approved production event contract. Current fixture-only records and disabled fulfillment/Club access establish these paths' test separation. MERCHANT SIDE owns the production Dustin account/VAR. DAVID owns secure production field entry and the live-switch word last. The live sequence stays held.

[foundation]: ./2026-11-30-round15-foundation.md
[pack]: ./2026-11-30-round15-activation-input-pack.md
[build]: ../audits/round15-r15-1/build.txt
[units]: ../audits/round15-r15-1/unit-tests.txt
[rehearsal]: ../audits/round15-r15-1/rehearsal.txt
[harness]: ../audits/round15-r15-1/rehearsal.mjs
[ledger]: ../audits/round15-r15-1/fixture-records.json
[runtime]: ../audits/round15-r15-1/runtime-sources.txt
[offline]: ../audits/round15-r15-1/offline-preflight.txt
[preflight-code]: ../../scripts/store-sandbox-preflight.mjs
[book-receipt]: ../audits/round15-r15-1/book1-pb-fixture-receipt.png
[club-receipt]: ../audits/round15-r15-1/club-family-fixture-receipt.png
[gift-hold]: ../audits/round15-r15-1/gift-box-shipping-hold.png
