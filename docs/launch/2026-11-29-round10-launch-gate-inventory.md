# Round 10 launch gate inventory

Week of November 30, 2026 · `eaglevisiondigital/dustincourageous` · `https://github.com/eaglevisiondigital/dustincourageous.git`

Production serves the marketing site on `main` at `57b37be469569b909095172de0cd5bc392a755b8`. The site cannot take a payment. No Round 10 work was merged or published to production. Netlify returned `state=ready`, `context=production`, `branch=main`, and `available_functions=[]` for the current published deploy. GitHub returned `state=open`, `draft=true`, and `merged=false` for both pull requests. The final GitHub heads are `4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5` for PR #2 and `02c141852c5d71665feffe0e977dd1546efb9b42` for PR #3. [Production deploy][production] · [PR #2][pr2] · [PR #3][pr3]

## Sandbox checkout

**Credential-only activation remains unproven.** The Store sandbox successor is `round10/r10-1` at `0776495764b77126a65fdf1ac03ec0081103614c`. Draft PR #3 remains the preview source. The normal Store runtime pre-credential run is evidence only through its recorded stop points. [Recovered foundation][foundation] · [Round 10 executed checkout][checkout]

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

David enters the three account fields in one secure local session after the merchant side issues and approves them. Use David’s approved masked prompt or approved local secrets store to inject the fields into the local Functions process through `Netlify.env.get`. The engineer enables `DC_NMI_SANDBOX_ENABLED` in the isolated local Functions environment and runs one-time products, Club first charges, renewals, then the safety cases, in that order. The Gift Box rate in the shipping section is a separate merchandise hold. Production account, credentials, and the live-switch word follow the separate sequence at the end of this record. [Round 10 input record][inputs]

## Club and Store candidates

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

Use this policy verbatim for direct website orders.

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

## Shipping, physical inventory and product approvals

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

If merchant and VAR setup slips past Wednesday, December 2, continue gated Store verification, draft Club review support, and intake of any supplied Q2 evidence. Live payment activation carries forward. [Verified-armed checkpoint][book]

## Production activation sequence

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
