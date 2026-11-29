# R7-1 launch week execution, November 30 and December 1

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `round7/r7-1` from `df61edb0fe13cfe3258c554e271d11aeb50c61a4`. Dates and checkpoints use Central time.

## Opening record

The Round 5 plan was read from `docs/launch/2026-11-29-round5-launch-week.md` at `a4fc5abf58a276bc82299978c35582054fec42d2`. Task `6b0c7259`'s standalone transcript was unavailable in the workspace. The Round 7 bundle's summary was checked against the R6-6 committed record at `df61edb`, with executed Store and Q2 details at `ff9a2f2`, `8cd24cd` and `7a9e8b4`. The plan's daily table assigns owners and describes the work. Classifications below are from R6-6's item-by-item mapping, since the Round 5 table has no classification column. The opening ref check returned `0ba9e43d8a450eb2eb6652d320f94db7c23bed47` for draft PR #2 and `d44f29f45854418e9a706a7696d85b969cc641d6` for draft PR #3. [Opening ref and source output](../evidence/round7-launch/state-and-q2.txt)

| Day | Owner | Plan wording verbatim | Classification | R6-6 executed evidence |
| --- | --- | --- | --- | --- |
| Mon Nov 30 | David | Start merchant account and VAR setup. Open the draft PR #2 test brief when available. | CREDENTIAL/MERCHANT for setup. DAVID WORD for opening and testing the Club candidate. | Both David-side. |
| Mon Nov 30 | Engineering | Review the R5-4 checklist against the checkout candidate, refresh the gated PR #3 book and gift box walkthroughs, and prepare the Book One listing and inventory entries for Q2. | CODE for candidate and walkthrough verification. CONFIGURATION for listing and inventory slots. | Gated Store unit output quoted `ℹ tests 28`, `ℹ pass 28`, `ℹ fail 0`; paperback, hardcover and Gift Box logs quote `"status": 201` and `"retryStatus": 200` per SKU. The spot check quotes `PASS Book One: named empty Amazon URL slot and zero Amazon links`. The inventory template was present at `7a9e8b4`; confirmation fields were empty. The checklist review is repeated below with source output. |
| Tue Dec 1 | David | Continue setup and use the PR #2 brief to test the child and parent surfaces. Supply Q2 evidence as it becomes available. | CREDENTIAL/MERCHANT for setup. DAVID WORD for Club test and Q2 supply. | David-side. No signed-in acceptance results or Q2 materials are recorded as received. |
| Tue Dec 1 | Engineering | Support the Club walkthrough and record David's pass or note for each surface. Refresh gated PR #3 Club tier and T-shirt walkthroughs. Match supplied Q2 items to the intake checklist as they arrive. | CODE for Club test support and Store walkthrough refresh. CONFIGURATION for Q2 intake. | The Club preview probe quoted `curl: (56) CONNECT tunnel failed, response 403`. A committed test brief and empty result slots exist. All three Club and both shirt records quote `"status": 201` and `"retryStatus": 200`. No intake occurred because there was no Q2 supply. |

[Round 5 plan](https://github.com/eaglevisiondigital/dustincourageous/blob/a4fc5abf58a276bc82299978c35582054fec42d2/docs/launch/2026-11-29-round5-launch-week.md) · [Round 6 branch record](../launch/2026-11-29-round6-launch-week.md) · [Round 6 unit log](../evidence/round6-launch/store-unit.txt) · [Round 6 browser log](../evidence/round6-launch/store-browser.txt) · [Round 6 Store and Amazon spot check](../evidence/round6-launch/store-spotcheck.txt)

## Executed Round 7 work

| Plan item | Execution, output and remaining dependency |
| --- | --- |
| Review checkout checklist | Read `docs/round5-nmi-checkout.md` at `0ccc481` and the itemized successor `docs/round6-nmi-checkout.md` at `01abc81`. Compared with the exact Store head. The source scan for `createLiveNmiGateway` shows the declaration in `nmi.mjs:104` and tests only. `index.mjs:11` reads `if (deployContext !== 'deploy-preview' && deployContext !== 'dev')` and uses `getDeployStore('synthetic-store-orders')` at line 61. In the Club candidate `FamilyStore.tsx:625` reads `disabled={working \|\| checkoutUncertain \|\| !checkoutReadiness?.provider_configured}`. All 28 unit checks ran. The executed log includes `ordinary production and branch contexts cannot open preview order storage` and `the NMI adapter refuses non-production contexts and requires every configuration value`. R7-2 owns runtime caller and test-mode checkout integration. |
| Refresh gated Book One and Gift Box walkthroughs | Ran existing Chromium walkthrough against PR #3 `d44f29f` using the built revision marker, real preview request handler and an isolated in-memory ledger. Paperback, hardcover and Gift Box returned `"status": 201` and `"retryStatus": 200`, with the payment button disabled, charge cents 0 and fulfillment disabled. Book standard and one-book priority were 799 and 1499 cents. Gift Box remained pending at its separately named shipping field. |
| Prepare Book One listing and inventory records | Re-verified the rendered `#book-one` Store card with `"amazonUrl": ""` and `"amazonLinks": 0`. Refreshed the intake and count record below. |
| Support Club walkthrough | Read back `docs/audits/round6-r6-2/DAVID_TEST.md` from `0ba9e43` and checked the route. The new probe returned `curl: (22) The requested URL returned error: 403`. The brief points David to the draft PR #2 Deploy Preview in his signed-in session, with the Netlify deploy SHA matched to the PR, an exact-head local fallback, and instructions for Walker Family and Sally's desktop and phone checks. R7-3 owns the brief and exact route on the final Club candidate. |
| Record David's Club result per surface | Open with David. No signed-in result was supplied, so the result slots below await his report. |
| Refresh gated Club tier and T-shirt walkthroughs | The same exact-head Chromium run checked Child ($9.99/month), Family ($19.99/month), Ministry/Homeschool ($49/month), kids shirt ($19.99) and adult shirt ($25). All five quote `"status": 201` and `"retryStatus": 200` and the saved orders record `"chargeCents": 0` and `"fulfillment": "disabled"`. The Club tiers have no shipping and both shirts retain unruled shipping. |
| Match Q2 supplies to the intake checklist | Scanned the attachment, shared download, library and scratch directories. Output was `engineer-bundle-dustin-round7-20261129.md` only. All three slots remain open with David for supply. R7-5 owns intake on receipt. |

```text
ℹ tests 28
ℹ pass 28
ℹ fail 0
```

| Day | SKU | Browser order and replay | Gated screen and order |
| --- | --- | --- | --- |
| Monday | BOOK1-PB | 201 / 200 | [Screen](../evidence/round7-launch/BOOK1-PB-3-payment-gated.png) · [Order](../evidence/round7-launch/BOOK1-PB-order.json) |
| Monday | BOOK1-HC | 201 / 200 | [Screen](../evidence/round7-launch/BOOK1-HC-3-payment-gated.png) · [Order](../evidence/round7-launch/BOOK1-HC-order.json) |
| Monday | GIFT-BOX | 201 / 200 | [Screen](../evidence/round7-launch/GIFT-BOX-3-payment-gated.png) · [Order](../evidence/round7-launch/GIFT-BOX-order.json) |
| Tuesday | CLUB-CHILD | 201 / 200 | [Screen](../evidence/round7-launch/CLUB-CHILD-3-payment-gated.png) · [Order](../evidence/round7-launch/CLUB-CHILD-order.json) |
| Tuesday | CLUB-FAMILY | 201 / 200 | [Screen](../evidence/round7-launch/CLUB-FAMILY-3-payment-gated.png) · [Order](../evidence/round7-launch/CLUB-FAMILY-order.json) |
| Tuesday | CLUB-MINISTRY | 201 / 200 | [Screen](../evidence/round7-launch/CLUB-MINISTRY-3-payment-gated.png) · [Order](../evidence/round7-launch/CLUB-MINISTRY-order.json) |
| Tuesday | SHIRT-KIDS | 201 / 200 | [Screen](../evidence/round7-launch/SHIRT-KIDS-3-payment-gated.png) · [Order](../evidence/round7-launch/SHIRT-KIDS-order.json) |
| Tuesday | SHIRT-ADULT | 201 / 200 | [Screen](../evidence/round7-launch/SHIRT-ADULT-3-payment-gated.png) · [Order](../evidence/round7-launch/SHIRT-ADULT-order.json) |

[Round 7 full unit output](../evidence/round7-launch/store-unit.txt) · [Round 7 full Chromium output](../evidence/round7-launch/store-browser.txt) · [Round 7 Store config and empty Amazon slot](../evidence/round7-launch/store-configuration.txt) · [Club preview probe](../evidence/round7-launch/club-preview-probe.txt) · [Opening Club brief](https://github.com/eaglevisiondigital/dustincourageous/blob/0ba9e43d8a450eb2eb6652d320f94db7c23bed47/docs/audits/round6-r6-2/DAVID_TEST.md)

### David's Club test record

URL and SHA: ______ · Desktop browser: ______ · Phone browser: ______

Adventure Home: ______ · Bible Basecamp: ______ · My Books: ______ · Activities Center: ______ · Scripture Scramble: ______ · Picture Puzzle: ______ · Trophy Room: ______ · Family Hub Overview: ______ · Child detail: ______ · Membership & Settings: ______.

### Q2 configuration and inventory

| David-side supply | Slot | Engineering intake on receipt |
| --- | --- | --- |
| Book One ASIN and Amazon URL | ASIN ______ · Amazon URL ______ | Match title, cover, edition/format and orderability before entering the verified target beside options in `#book-one` in `scripts/store-preview/store.mjs`. |
| KDP Bookshelf screenshots | Listing verification ______ | Record source, date, edition, title, cover, ASIN, publication status and print configuration. DT verified the 39-page interior in Round 1 H4. The KDP 39-page master print configuration stays open. |
| 100-copy order and shipment confirmation | Confirmation source ______ · Date and time received, Central ______ · Edition ______ · Count ordered ______ · Count shipped ______ · Delivery date ______ · Count physically confirmed ______ · Evidence location and reference ______ | Match edition and quantities. Record receipt and physical count before marking the December 3 checkpoint complete. R7-5 owns the checkpoint and intake at `93a5724`. [R7-5 checkpoint](https://github.com/eaglevisiondigital/dustincourageous/blob/93a572489ca6173c8c4ae00c0f7eddeda729be5d/docs/launch/2026-11-29-round7-book-one-checkpoint.md) |

At end of day Thursday, December 3, record **Book One inventory unconfirmed** with any missing evidence, unconfirmed count or exact shortfall. Stock claims and fulfillment promises require confirmed receipt of 100 copies. Checkout activation follows its own sequence.

## Activation sequence

1. **David · CREDENTIAL/MERCHANT.** Establish the Dustin Courageous LLC merchant account and VAR for NMI under Eagle Vision Payments. Obtain the approved test gateway, hosted-fields setup and authenticated merchant event and reconciliation specifications. Pending.
2. **David · CREDENTIAL/MERCHANT.** After setup, enter the merchant ID and gateway credentials via secure Functions configuration. The engineer and chat are outside that credential route. Pending.
3. **Engineering.** Once the account is configured and applicable R7-2 integration work is ready, rerun its proof against the configured gateway in test mode. Record the code SHA and evidence for account-backed tokenization, one-time and first recurring charges, renewal path, decline, failure, replay and reconciliation. Record readiness after applicable checks pass. Pending merchant setup, secure credentials and integration. The gated Store walkthroughs above establish the preview gate and isolated order records.
4. **David · DAVID WORD.** Give the live-switch word last, after recorded readiness. Pending. Club signed-in testing and the separate Club merge word remain with David.

`STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` remains visibly unset. Gift Box checkout stays on hold at its shipping quote while the field is unset, even after other activation steps complete. In a mixed cart the known book shipping is retained and the total remains pending. David owns the shipping amount. If merchant and VAR setup slips past Wednesday, December 2, the gated Store evidence, draft Club test support, intake for received Q2 supplies and refreshed listing, inventory and gate records still ship this week. Live payment activation carries forward.
