# Round 15–19 gate reconciliation

The Round 15 source uses separate sitting, launch and production activation tables. The [opening command output](opening-evidence.log) records the keyed comparison.

[Round 15 inventory](https://github.com/eaglevisiondigital/dustincourageous/blob/bff1a5f33dfb67a56f8d81e6b08795e5bab1871a/docs/launch/2026-11-30-round15-launch-gate-inventory.md) · [Round 16 inventory](https://github.com/eaglevisiondigital/dustincourageous/blob/ad81037f701d3c5c2ba9e2e58591423212f36d88/docs/launch/2026-11-30-round16-launch-gate-inventory.md) · [Round 17 inventory](https://github.com/eaglevisiondigital/dustincourageous/blob/581319df9270037e56058382c48ff8331e705046/docs/launch/2026-11-30-round17-launch-gate-inventory.md) · [Round 18 inventory](https://github.com/eaglevisiondigital/dustincourageous/blob/98640bb863ef32da12eef18a230a658d2426870f/docs/launch/2026-11-30-round18-launch-gate-inventory.md) · [Round 19 inventory](https://github.com/eaglevisiondigital/dustincourageous/blob/42060ec77c690fad94ac727251ef7b265e2ca3c9/docs/launch/2026-11-30-round19-launch-gate-inventory.md)

## Round 15 to Round 16

All 66 original names map using the committed crosswalk. The two splits add two READY rows, and the four other additions add two READY and two NOT READY rows. The arithmetic is 66 + 2 split children + 4 additions = 72. Mapped one-to-one rows preserve verdict and owner.

[R17-1 original gate-by-gate crosswalk](https://github.com/eaglevisiondigital/dustincourageous/blob/bebe6bb813fde23782d4a65fdfd5a8c3221a82a0/docs/audits/round17-r17-1/gate-crosswalk.md)

| Round 15 gate | Round 16 gate | Disposition from source | Round 16 verdict | Round 16 owner |
| --- | --- | --- | --- | --- |
| Sitting A · Authorized sandbox Sale and recurring capability | Sitting A · Authorized sandbox Sale and recurring capability | Carried by sitting and field | NOT READY | MERCHANT SIDE |
| Sitting A · `DC_NMI_SANDBOX_MERCHANT_ID` | Sitting A · `DC_NMI_SANDBOX_MERCHANT_ID` | Carried by sitting and field | NOT READY | DAVID |
| Sitting A · `DC_NMI_SANDBOX_PRIVATE_API_KEY` | Sitting A · `DC_NMI_SANDBOX_PRIVATE_API_KEY` | Carried by sitting and field | NOT READY | DAVID |
| Sitting A · `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | Sitting A · `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | Carried by sitting and field | NOT READY | DAVID |
| Sitting A · Hosted-field test namespace and sandbox redemption compatibility | Sitting A · Hosted-field test namespace and sandbox redemption compatibility | Carried by sitting and field | NOT READY | MERCHANT SIDE |
| Sitting B · Sandbox approval, decline and ambiguous/failure scenario methods | Sitting B · Sandbox approval, decline and ambiguous/failure scenario methods | Carried by sitting and field | NOT READY | MERCHANT SIDE |
| Sitting B · Authorized provider test transaction reconciliation lookup | Sitting B · Authorized provider test transaction reconciliation lookup | Carried by sitting and field | NOT READY | MERCHANT SIDE |
| Sitting B · `BOOK1-PB`, `BOOK1-HC` | Sitting B · `BOOK1-PB`, `BOOK1-HC` | Carried by sitting and field | NOT READY | DAVID |
| Sitting B · `GIFT-BOX` | Sitting B · `GIFT-BOX` | Carried by sitting and field | NOT READY | DAVID |
| Sitting B · `SHIRT-KIDS`, `SHIRT-ADULT` | Sitting B · `SHIRT-KIDS`, `SHIRT-ADULT` | Carried by sitting and field | NOT READY | DAVID |
| Sitting B · `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges | Sitting B · `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges | Carried by sitting and field | NOT READY | DAVID |
| Sitting B · Linked Club renewal per tier | Sitting B · Linked Club renewal per tier | Carried by sitting and field | NOT READY | DAVID |
| Sitting B · Tampered client price | Sitting B · Tampered client price | Carried by sitting and field | NOT READY | DAVID |
| Sitting B · Decline and ambiguous/failure | Sitting B · Decline and ambiguous/failure | Carried by sitting and field | NOT READY | DAVID |
| Sitting B · Duplicate submission | Sitting B · Duplicate submission | Carried by sitting and field | NOT READY | DAVID |
| Sitting C · Card-hosted-fields first Sale and response contract | Sitting C · Card-hosted-fields first Sale and response contract | Carried by sitting and field | NOT READY | MERCHANT SIDE |
| Sitting C · Authorized linked-renewal operation or observation plus lookup | Sitting C · Authorized linked-renewal operation or observation plus lookup | Carried by sitting and field | NOT READY | MERCHANT SIDE |
| Sitting C · Provider renewal record's distinct reference, subscription link, amount, status and time | Sitting C · Provider renewal record's distinct reference, subscription link, amount, status and time | Carried by sitting and field | NOT READY | MERCHANT SIDE |
| Sitting C · Secure operator access if needed | Sitting C · Secure operator access if needed | Carried by sitting and field | NOT READY | DAVID |
| Sitting C · Original order and subscription linkage | Sitting C · Original order and subscription linkage | Carried by sitting and field | NOT READY | ENGINEER |
| Production marketing hold and draft state | Production marketing hold and both draft PRs | Renamed, one-to-one | READY | ENGINEER |
| Approved selling entity | Approved seller display | Renamed, one-to-one | READY | ENGINEER |
| Store and Family Settings monthly prices | Store Club tiers | SPLIT — child 1 keeps the parent count | READY | ENGINEER |
| Store and Family Settings monthly prices | Family Settings monthly prices | SPLIT — child 2 adds one | READY | ENGINEER |
| Club signup monthly prices | Club signup monthly prices | Same name | READY | ENGINEER |
| Gift box presentation | Gift Box price and pending shipping presentation | Renamed, one-to-one | READY | ENGINEER |
| Gift Box shipping and handling amount | Gift Box shipping and handling rate | Renamed, one-to-one | NOT READY | DAVID |
| Gift Box isolated test quote | Gift Box isolated test quote | Same name | NOT READY | DAVID |
| Standalone marketing product price and pending-rate display | Draft Store standalone pricing and pending-rate labels | Renamed, one-to-one | NOT READY | ENGINEER |
| T-shirt ruled prices | T-shirt regulated prices | Renamed, one-to-one | READY | ENGINEER |
| T-shirt isolated test quote | T-shirt isolated test quote | Same name | NOT READY | DAVID |
| White T-shirt sample approval | White T-shirt sample approval | Same name | NOT READY | DAVID |
| Book shipping | Book shipping rates and quotes | Renamed, one-to-one | READY | ENGINEER |
| Locked returns policy wording | Locked returns text | Renamed, one-to-one | READY | DAVID |
| Returns placement and PR #3 legacy mirror | All returns placements, including PR #3 legacy mirror | Renamed, one-to-one | READY | ENGINEER |
| Multi-book priority delivery terms | Multi-book priority delivery terms | Same name | NOT READY | DAVID |
| Multi-book priority checkout quote and label | Draft Store multi-book priority hold | Renamed, one-to-one | NOT READY | ENGINEER |
| Static Store homepage phone containment | Draft Store marketing homepage containment | Renamed, one-to-one | NOT READY | ENGINEER |
| PR #3 gated Store preview | PR #3 gated Store behavior | Renamed, one-to-one | READY | ENGINEER |
| PR #3 Book One and Book Two design and product pages | PR #3 Book One and Book Two product pages | Renamed, one-to-one | READY | ENGINEER |
| PR #2 candidate test package | PR #2 final David test package | Renamed, one-to-one | READY | ENGINEER |
| PR #2 engineer walkthrough and authenticated placements | PR #2 engineering walkthrough | SPLIT — child 1 keeps the parent count | READY | ENGINEER |
| PR #2 engineer walkthrough and authenticated placements | PR #2 authenticated payment and policy placements | SPLIT — child 2 adds one | READY | ENGINEER |
| PR #2 mobile shell at 320/390/430 px | PR #2 mobile shell at 320, 390 and 430 pixels | Renamed, one-to-one | READY | ENGINEER |
| PR #2 isolated restore and Netlify guard | PR #2 full checks, restoration and preserve-production guard | Renamed, one-to-one | READY | ENGINEER |
| Club signed-in acceptance walkthrough | Club signed-in acceptance walkthrough | Same name | NOT READY | DAVID |
| Club merge word, HELD | Club merge decision | Renamed, one-to-one | NOT READY | DAVID |
| TLC 2 navy Scripture Scramble and Picture Puzzle | TLC 2 navy game panels | Renamed, one-to-one | READY | ENGINEER |
| TLC 3 shared hero sign | TLC 3 shared hero text | Renamed, one-to-one | READY | ENGINEER |
| TLC 4 kid and Family Hub full scroll | TLC 4 kid and Family Hub full-scroll | Renamed, one-to-one | READY | ENGINEER |
| Club design standard | Club visual design standard | Renamed, one-to-one | READY | ENGINEER |
| Content rules | Published content rules | Renamed, one-to-one | READY | ENGINEER |
| Production marketing copy | Production marketing copy and honesty | Renamed, one-to-one | NOT READY | ENGINEER |
| Payment presentation on both candidates | Payment presentation and disabled controls on both drafts | Renamed, one-to-one | READY | ENGINEER |
| Thursday, December 3 checkpoint | December 3 canonical checkpoint | Renamed, one-to-one | READY | ENGINEER |
| Book One physical inventory | Book One 100-copy physical inventory | Renamed, one-to-one | NOT READY | DAVID |
| Book One interior page count | Book One submitted print interior page count | Renamed, one-to-one | READY | ENGINEER |
| Q2 Book One ASIN or Amazon listing URL | Q2 Book One ASIN or Amazon listing URL | Same name | NOT READY | DAVID |
| Q2 KDP Bookshelf screenshots | Q2 edition-specific KDP Bookshelf screenshots | Renamed, one-to-one | NOT READY | DAVID |
| Q2 100-copy order and shipment confirmation | Q2 100-copy order and shipment evidence | Renamed, one-to-one | NOT READY | DAVID |
| Dustin Courageous LLC merchant account and VAR | Dustin Courageous merchant account and VAR | Renamed, one-to-one | NOT READY | MERCHANT SIDE |
| Guarded production runtime and secret destination | Guarded Store production runtime and secret destination | Renamed, one-to-one | NOT READY | ENGINEER |
| Secure production credential entry | Secure production credential entry | Same name | NOT READY | DAVID |
| Isolated sandbox startup and rehearsal | Isolated sandbox startup and rehearsal | Same name | READY | ENGINEER |
| Provider test-mode proof | Authorized provider test-mode proof | Renamed, one-to-one | NOT READY | ENGINEER |
| Post-credential sandbox reconciliation | Post-credential sandbox reconciliation | Same name | NOT READY | ENGINEER |
| Engineer post-credential production verification | Post-credential production verification | Renamed, one-to-one | NOT READY | ENGINEER |
| Live-switch word, LAST | Live-switch word, last | Renamed, one-to-one | NOT READY | DAVID |
| — | Stock Netlify Dev Blob conditional claim | ADDED | READY | ENGINEER |
| — | Interrupted browser submission | ADDED | READY | ENGINEER |
| — | Reviewed guard landing on draft PR #3 | ADDED | NOT READY | ENGINEER |
| — | Production and closed-session reconciliation | ADDED | NOT READY | ENGINEER |

## Round 16 to Round 19

The three inventories for Rounds 16–18 match by exact gate name, verdict and owner. The R19-1 foundation has the same names as the R19-5 inventory. Both Round 19 changes and the unaffected gate names appear below.

[R19-1 original comparison](https://github.com/eaglevisiondigital/dustincourageous/blob/990e3a3a11f78385afe91f93753078b9be3dd040/docs/audits/round19-r19-1/gate-comparison.md)

| Reconciled gate | R16–R18 verdict | R16–R18 owner | R19 verdict | R19 owner |
| --- | --- | --- | --- | --- |
| Sitting A · Authorized sandbox Sale and recurring capability | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE |
| Sitting A · `DC_NMI_SANDBOX_MERCHANT_ID` | NOT READY | DAVID | NOT READY | DAVID |
| Sitting A · `DC_NMI_SANDBOX_PRIVATE_API_KEY` | NOT READY | DAVID | NOT READY | DAVID |
| Sitting A · `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY` | NOT READY | DAVID | NOT READY | DAVID |
| Sitting A · Hosted-field test namespace and sandbox redemption compatibility | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE |
| Sitting B · Sandbox approval, decline and ambiguous/failure scenario methods | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE |
| Sitting B · Authorized provider test transaction reconciliation lookup | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE |
| Sitting B · `BOOK1-PB`, `BOOK1-HC` | NOT READY | DAVID | NOT READY | DAVID |
| Sitting B · `GIFT-BOX` | NOT READY | DAVID | NOT READY | DAVID |
| Sitting B · `SHIRT-KIDS`, `SHIRT-ADULT` | NOT READY | DAVID | NOT READY | DAVID |
| Sitting B · `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges | NOT READY | DAVID | NOT READY | DAVID |
| Sitting B · Linked Club renewal per tier | NOT READY | DAVID | NOT READY | DAVID |
| Sitting B · Tampered client price | NOT READY | DAVID | NOT READY | DAVID |
| Sitting B · Decline and ambiguous/failure | NOT READY | DAVID | NOT READY | DAVID |
| Sitting B · Duplicate submission | NOT READY | DAVID | NOT READY | DAVID |
| Sitting C · Card-hosted-fields first Sale and response contract | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE |
| Sitting C · Authorized linked-renewal operation or observation plus lookup | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE |
| Sitting C · Provider renewal record's distinct reference, subscription link, amount, status and time | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE |
| Sitting C · Secure operator access if needed | NOT READY | DAVID | NOT READY | DAVID |
| Sitting C · Original order and subscription linkage | NOT READY | ENGINEER | NOT READY | ENGINEER |
| Production marketing hold and both draft PRs | READY | ENGINEER | READY | ENGINEER |
| Approved seller display | READY | ENGINEER | READY | ENGINEER |
| Store Club tiers | READY | ENGINEER | READY | ENGINEER |
| Club signup monthly prices | READY | ENGINEER | READY | ENGINEER |
| Family Settings monthly prices | READY | ENGINEER | READY | ENGINEER |
| Gift Box price and pending shipping presentation | READY | ENGINEER | READY | ENGINEER |
| Gift Box shipping and handling rate | NOT READY | DAVID | NOT READY | ENGINEER |
| Gift Box isolated test quote | NOT READY | DAVID | READY | DAVID |
| T-shirt regulated prices | READY | ENGINEER | READY | ENGINEER |
| T-shirt isolated test quote | NOT READY | DAVID | NOT READY | DAVID |
| White T-shirt sample approval | NOT READY | DAVID | NOT READY | DAVID |
| Book shipping rates and quotes | READY | ENGINEER | READY | ENGINEER |
| Multi-book priority delivery terms | NOT READY | DAVID | NOT READY | DAVID |
| Draft Store multi-book priority hold | NOT READY | ENGINEER | NOT READY | ENGINEER |
| Draft Store standalone pricing and pending-rate labels | NOT READY | ENGINEER | NOT READY | ENGINEER |
| Draft Store marketing homepage containment | NOT READY | ENGINEER | NOT READY | ENGINEER |
| Locked returns text | READY | DAVID | READY | DAVID |
| All returns placements, including PR #3 legacy mirror | READY | ENGINEER | READY | ENGINEER |
| PR #3 gated Store behavior | READY | ENGINEER | READY | ENGINEER |
| PR #3 Book One and Book Two product pages | READY | ENGINEER | READY | ENGINEER |
| PR #2 final David test package | READY | ENGINEER | READY | ENGINEER |
| PR #2 engineering walkthrough | READY | ENGINEER | READY | ENGINEER |
| PR #2 authenticated payment and policy placements | READY | ENGINEER | READY | ENGINEER |
| PR #2 mobile shell at 320, 390 and 430 pixels | READY | ENGINEER | READY | ENGINEER |
| PR #2 full checks, restoration and preserve-production guard | READY | ENGINEER | READY | ENGINEER |
| Club signed-in acceptance walkthrough | NOT READY | DAVID | NOT READY | DAVID |
| Club merge decision | NOT READY | DAVID | NOT READY | DAVID |
| TLC 2 navy game panels | READY | ENGINEER | READY | ENGINEER |
| TLC 3 shared hero text | READY | ENGINEER | READY | ENGINEER |
| TLC 4 kid and Family Hub full-scroll | READY | ENGINEER | READY | ENGINEER |
| Club visual design standard | READY | ENGINEER | READY | ENGINEER |
| Published content rules | READY | ENGINEER | READY | ENGINEER |
| Production marketing copy and honesty | NOT READY | ENGINEER | NOT READY | ENGINEER |
| Payment presentation and disabled controls on both drafts | READY | ENGINEER | READY | ENGINEER |
| December 3 canonical checkpoint | READY | ENGINEER | READY | ENGINEER |
| Book One 100-copy physical inventory | NOT READY | DAVID | NOT READY | DAVID |
| Book One submitted print interior page count | READY | ENGINEER | READY | ENGINEER |
| Q2 Book One ASIN or Amazon listing URL | NOT READY | DAVID | NOT READY | DAVID |
| Q2 edition-specific KDP Bookshelf screenshots | NOT READY | DAVID | NOT READY | DAVID |
| Q2 100-copy order and shipment evidence | NOT READY | DAVID | NOT READY | DAVID |
| Stock Netlify Dev Blob conditional claim | READY | ENGINEER | READY | ENGINEER |
| Interrupted browser submission | READY | ENGINEER | READY | ENGINEER |
| Reviewed guard landing on draft PR #3 | NOT READY | ENGINEER | NOT READY | ENGINEER |
| Production and closed-session reconciliation | NOT READY | ENGINEER | NOT READY | ENGINEER |
| Dustin Courageous merchant account and VAR | NOT READY | MERCHANT SIDE | NOT READY | MERCHANT SIDE |
| Guarded Store production runtime and secret destination | NOT READY | ENGINEER | NOT READY | ENGINEER |
| Secure production credential entry | NOT READY | DAVID | NOT READY | DAVID |
| Isolated sandbox startup and rehearsal | READY | ENGINEER | READY | ENGINEER |
| Authorized provider test-mode proof | NOT READY | ENGINEER | NOT READY | ENGINEER |
| Post-credential sandbox reconciliation | NOT READY | ENGINEER | NOT READY | ENGINEER |
| Post-credential production verification | NOT READY | ENGINEER | NOT READY | ENGINEER |
| Live-switch word, last | NOT READY | DAVID | NOT READY | DAVID |

## R20-2 engineer-owned NOT READY set

- Sitting C · Original order and subscription linkage
- Gift Box shipping and handling rate
- Draft Store multi-book priority hold
- Draft Store standalone pricing and pending-rate labels
- Draft Store marketing homepage containment
- Production marketing copy and honesty
- Reviewed guard landing on draft PR #3
- Production and closed-session reconciliation
- Guarded Store production runtime and secret destination
- Authorized provider test-mode proof
- Post-credential sandbox reconciliation
- Post-credential production verification
