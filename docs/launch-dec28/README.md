# Adventure Club web launch review | December 28, 2026

**Hold paid launch.** The public site is up. The four monthly plans are listings. Paid enrollment, buyer access and final content acceptance remain open. [Draft PR #17](https://github.com/eaglevisiondigital/dustincourageous/pull/17) contains the new work. Do not promote the frontend separately from the reviewed backend.

## December 28 evening follow-up

DT graded #17 PARTIAL and narrowed the follow-up to two items. Earlier results below describe the original review.

1. **Enrollment unproven.** The local one-child cart showed $9.95 per month. With sandbox mode requested on loopback, the readiness check returned `sandbox_unavailable` with live payments off. The local checkout handler returned HTTP 503 `sandbox_configuration_missing` before any provider call. No transaction, subscription, confirmation or paid access was issued. The shared preview always uses synthetic orders. The [sandbox ledger](../../scripts/store-functions/store-preview/synthetic-payment.mjs) also keeps Club access disabled after a sandbox approval. Use a designated TEST parent, secure Eagle Vision Payments sandbox configuration and a verified event bound to the same household before checking access after a fresh sign-in. A local receipt or a manual grant cannot prove enrollment.
2. **Catalog verified.** [Book Two](https://deploy-preview-17--dustincourageous.netlify.app/books#book2) links to its [preview paperback](https://deploy-preview-17--dustincourageous.netlify.app/store-preview/#book-two). The [hosted browser run](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/52440029165/job/162220527089) at `2547323` checked $11.99, $16.99 and $24.99. Book Two alone came to $19.98 with $7.99 standard shipping. Both paperbacks came to $44.96 including $15.98 shipping. Both synthetic orders returned 201 and replayed with 200, with $0 charged. All 71 local root tests passed. Production checkout and distribution were unchanged.

## First review | PR #16

**PASS for the stated public access and listing scope.** [PR #16](https://github.com/eaglevisiondigital/dustincourageous/pull/16) was already merged at 2026-12-22 22:29:56 UTC. GitHub returned zero formal PR reviews. This engineering grade does not represent a recorded DT decision. No additional merge was performed.

- The head was `73c984a8fff5acb9e86b5a40e6f23ebf04499cf1` and the first parent was `7028616bf823cc97c61f33bd73cd4a3bfee2924e`. The head and merge share tree `f4e839539849e594b677f0910d88eb0c59200dc7`.
- [Build and recovery](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/51185967544), [public routes](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/51185967455), Netlify preview, redirects and headers passed. Netlify page changes were neutral. The branch-specific reader preview and synthetic checkout jobs skipped. Rechecking the merged source locally passed 349 Club and 64 root tests.
- [Production revision](https://dustincourageous.com/club/revision.json) returned `28a84f9c3ba823cc66fd98bd82e3453b53c9eabc`, the merge of #16. [Netlify deployment](https://app.netlify.com/projects/dustincourageous/deploys/6b2af9e601353a63c8082b2a) was published December 22 at 22:30:23 UTC. The two earlier PRs, [#13](https://github.com/eaglevisiondigital/dustincourageous/pull/13) and [#15](https://github.com/eaglevisiondigital/dustincourageous/pull/15), were merged.

## December 31 checklist

Verdicts refer to the requested production experience. The last row identifies the release actually served. The table distinguishes production, the synthetic Netlify checkout and disposable authentication tests.

| # | Component | Verdict | Evidence and missing proof |
| --- | --- | --- | --- |
| 1 | Four subscriptions | **NOT DONE** | [Join](https://dustincourageous.com/join) and [Club plans](https://dustincourageous.com/adventure-club) list all four. Enrollment is closed. The branch lets a tester carry a selection into the preview cart. |
| 2 | Consistent pricing | **UNPROVEN** | The public pages showed $9.95 for one child, $19.99 for up to three, $29.99 for up to seven and $49.99 for a church, all monthly. Both family bands include Family Hub. The reader, checkout and Club share [one catalog](../../shared/club-membership-tiers.json). [Parity tests](../../scripts/reader-server/launch-copy.test.mjs) passed. No live paid checkout or buyer reader was available for a full comparison. |
| 3 | Church access | **NOT DONE** | The live calculator works. Isolated tests passed for family-paid tagging, capacity, allocations, code claims and revocation. Church seats and settlement have no deployed service. |
| 4 | Parent signup through Family Hub | **UNPROVEN** | [Isolated Auth walk](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/52343018838/job/161890938485) passed at 320, 390 and 1366 pixels. Three distinct families chose the three-child plan, supplied consent, added a child, set a PIN, entered Kid View, unlocked Family Hub and saw the selection in Settings. The production selector and designated test login are missing. Founder visual acceptance remains open. |
| 5 | NMI TEST and benefits | **UNPROVEN** | No merchant request or transaction ID. [Isolated entitlement checks](access.md) used synthetic receipts. A digital purchase opened only the purchased title with the free tier. A qualified buyer redeemed a fixture code, retained lifetime benefits after reload and could not reuse it for a different buyer. No designated merchant configuration or issued TEST code was available. |
| 6 | Books One and Two | **NOT DONE** | [Reader review](reader.md) covers two synthetic titles. Five concurrent requests obtained three slots. A fourth browser was refused. After removing a device, its replacement resumed page 2. Both reviewed private editions, real grants and the matching page service are missing from the live proof. |
| 7 | All coloring pages | **DONE** | [Production browser run](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/52318784501/job/161807864140) checked every shape on all four published sheets against the approved artwork. No missed pixels or leaks. See the breakdown below. |
| 8 | Combined cart | **NOT DONE** | [Hosted synthetic preview](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/52342309617/job/161888535118) passed all seven cases with zero charge. The public print order route and Club paid checkout are still separate. |
| 9 | Launch content | **NOT DONE** | Isolated sessions exercised a challenge, scripture, prayer and both games. The [December 22 record](../launch-dec22/README.md) identifies seven drafts. Complete editions and approved launch content visible to a real member remain unverified. |
| 10 | Serving release | **DONE** | [Production readback](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/52318784501/job/161807864140) confirmed the #16 merge before and after the coloring run. The draft has not shipped. |

## Production evidence

Chromium returned HTTP 200 for [home](https://dustincourageous.com/), [Adventure Club](https://dustincourageous.com/adventure-club), [books](https://dustincourageous.com/books), [join](https://dustincourageous.com/join) and [sign in](https://dustincourageous.com/club/) at widths 390 and 1366. The [coloring archive](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/52318784501/artifacts/18058969088) includes 100% and 200% views, spill checks and comparisons. The published engine opened the approved sheets. Independent pixel checks covered the following areas.

| Sheet | Targets | Pixels | Missed | Outside |
| --- | ---: | ---: | ---: | ---: |
| When I Am Afraid, I Choose Faith! | 222 | 1,196,120 | 0 | 0 |
| No Fear Here! Climbing Wall | 526 | 1,193,384 | 0 | 0 |
| We Always Win in Christ! | 226 | 1,215,901 | 0 | 0 |
| God Is in Me! | 249 | 1,144,375 | 0 | 0 |
| Total | 1,223 | 4,749,780 | 0 | 0 |

Supabase table metadata for the dedicated Club project reported two membership plans, four products, one book, zero household book access rows, zero product-to-book and product-to-entitlement rules, zero payment webhook events and zero organization members. It also reported four challenges, nine steps, three scripture passages, three verses and three prayer prompts. Metadata counts can be estimates. They do not establish release status, approval, content quality or what a family can open. The listed Edge functions included commerce-checkout v4 and no reader-page. No production records were written.

## Changes and tests

[The expanded signed-in check](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/52343018838/job/161890938485) passed 102 Auth and PostgREST checks. The free and entitled accounts saw different challenge, verse and prayer sets. Neither could read drafts. With all four proposals in the disposable container, each new parent opened both steps of the Echo Game, read Psalm 56:3 and a prayer beginning with “Dear God,” then solved Scripture Scramble and the picture puzzle, registered and removed a reader browser, connected and disconnected a self-paid church tag and saw the purchase requirement for King's Kids. See [45 isolated screenshots and the walk records](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/52343018838/artifacts/18071430277). The test used synthetic content and no provider. The desktop and phone widths refer to Chromium viewports.

The local candidate passed 371 Club tests, 68 root tests, TypeScript and Vite builds, Edge syntax checks and assembly of production and preview outputs. The test cart was absent from the production output. Vite warned that the main bundle was larger than 500 kB. Hosted Deno behavior remains to be checked.

- Plan choice uses a per-tab hint and no price, authorization or receipt. The selector is enabled only for test builds. Signup, Home, Family Hub and settings retain the shared family template and original art. The small-screen header has separate brand and action rows. Family controls and PIN checks stay active. The draft also corrects return and referral routes, checks exact prayer openings and removes em dashes from public copy.
- The one-time adapter refuses recurring Club SKUs. Test carts reprice every line on the server. The synthetic endpoint explicitly disables fulfillment and access. Returns never grant paid access. No provider, distribution, publication, native app or store account settings changed.
- In [combined database verification](database-review.md), 40 church assertions passed. After all four proposals were installed together, 51 billing assertions and the reader and lifetime tests passed. Rollback restored zero test users, orders and plans. One church paying for eight children totals $109.97 with two repeated $29.99 bands on top of $49.99. A family-paid tag grants no paid rights.
- The cart test used Book One in paperback and hardcover. No new Book Two print SKU or price was invented. Initial totals include test shipping. Each first request returned 201, and replay returned 200 for the identical order. All amounts below are simulated USD.

| Items | Initial | Monthly |
| --- | ---: | ---: |
| Paperback | $24.98 | $0 |
| Paperback and hardcover | $57.96 | $0 |
| Both formats and Gift Box | $142.95 | $0 |
| Paperback and one-child plan | $34.93 | $9.95 |
| Both formats and three-child plan | $77.95 | $19.99 |
| Both formats, Gift Box and seven-child plan | $172.94 | $29.99 |
| Both formats, Gift Box and church with eight children | $252.92 | $109.97 |

## Reproduction and limits

Run the following from the repository root with Node 24, Python Playwright and Chromium. The cart and parent scripts default to disposable test data. Build outputs go to ignored directories. Use an empty target for the screenshots.

```sh
npm ci --ignore-scripts
npm --prefix club-app ci --ignore-scripts
npm test
npm --prefix club-app test
npm --prefix club-app run build
node scripts/build-store-preview.cjs
python3 -B scripts/club-cart-walk.py /tmp/club-cart-proof
python3 -B scripts/club-parent-walk.py /tmp/club-parent-proof
```

The draft adds separate CI checks for the published revision, the exact Netlify draft revision and disposable Auth. The recovery job first restores the pinned baseline and checks its schema. Only the disposable CLI container receives the Club proposals before teardown. Never point fixtures or these proposals at a hosted project. No root migrations or historic grants have been changed. Coordinated SQL, Edge, content and client acceptance is required before any rollout. Keep enrollment closed while reviewing. If the candidate fails, discard the isolated environment and keep the published build in place.

## Chat handoff

RECOMMENDED THINKING LEVEL: HIGH
CHAT DECISION NEEDED

David, please confirm the approved private files and descriptions for Books One and Two, review the seven content drafts and six steps, and review the shared family screens. Confirm the reader recovery procedure when all registered browser profiles have been lost. Confirm the proposed purchase qualification for King's Kids, the code batch and whether funded church seats equal the selected count or the whole price band. Review the candidate schema and merchant reconciliation approach before any hosted change. Authorize any release separately. Distribution stays off.

RECOMMENDED THINKING LEVEL: MEDIUM
WORK TASK NEEDED

Identify the designated TEST parent and secure location of the Eagle Vision Payments NMI sandbox setup. Keep keys, credentials, raw payment details and redemption codes out of chat, source and evidence. Supply the approved TEST code through the secure channel. With the integrated test merchant, record a $9.95 initial transaction and renewal against the same subscription, verify the household grant and check expiry. Do not retry a transaction of uncertain status. Complete the public-domain parent walk, test both approved books and the fourth device, verify every content type and confirm the serving revision again.
