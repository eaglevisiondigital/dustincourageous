# Book One inventory checkpoint and Q2 intake

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `r16-4`. Dates and deadlines use Central time.

## Round 16 checkpoint verification

**STANDING VERIFIED-ARMED** for Thursday, December 3, 2026 at 11:59 p.m. Central. The [canonical intake and checkpoint log](#thursday-december-3-checkpoint) below is the record for delivery evidence and the deadline outcome. The Round 16 work refreshed the field-by-field read-back, listing search, Store shipping checks, and mid-round intake instructions.

[Round 15's committed checkpoint][r16-r15] reads “**STANDING VERIFIED-ARMED** for Thursday, December 3, 2026 at 11:59 p.m. Central” and “**Book One items not found. Physical count blank.**” It explicitly says “Round 15 entered zero Q2 records.” Round 15 task `6b0dba57-6624-83ea-8d9e-6b4820143002` is **NOT ESTABLISHED** as a source for original task-final wording. The Round 16 bundle reproduces a finish summary that omits the itemized checkpoint. The [Round 16 foundation][r16-foundation] independently recovered the committed Round 15 results and records “**Q2 · No Round 15 arrival recorded.**” The [Round 13][r16-r13], [Round 14][r16-r14], and [Round 15][r16-r15] versions all use this same file.

The starting heads were read from GitHub with `git ls-remote origin refs/heads/main refs/pull/2/head refs/pull/3/head refs/heads/build/adventure-club-app`:

```text
29301138b40644a9f38973048834c656b497b1a9	refs/heads/build/adventure-club-app
57b37be469569b909095172de0cd5bc392a755b8	refs/heads/main
ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2	refs/pull/2/head
e880e9da5fc385eea378bc6c108d10d1fad89d20	refs/pull/3/head
```

| Canonical field | R13-3 / R14-3 / R15-3 entries | R16-4 entry and trigger |
| --- | --- | --- |
| Confirmation source | Blank | Blank pending David's order and shipment evidence and physical receipt confirmation |
| Confirmation date and time received, Central | Blank | Blank pending receipt of evidence |
| Edition or format | Blank | Blank pending reconciliation with the supplied record |
| Count ordered | Blank | Blank pending the order confirmation |
| Count shipped | Blank | Blank pending the shipment confirmation |
| Expected or actual delivery date | Blank | Blank pending delivery evidence |
| Count physically confirmed | Blank | Blank by design pending David's count in hand |
| Evidence filing location and reference | Blank | Blank pending filing of the supplied record |
| Status or flag | Blank | Blank pending the intake or deadline outcome |
| Date and time checked, Central | Blank | Blank pending the intake or deadline check |
| Missing evidence or confirmed shortfall | Blank | Blank pending the check |
| Follow-up owner | Blank | Blank in the log pending the outcome. DAVID owns supply and physical count confirmation. ENGINEER owns intake and logging. |

The read-back script loaded each historical file with `git show <sha>:docs/launch/2026-11-29-round7-book-one-checkpoint.md` and the edited canonical file. It asserted exact row labels and empty entry cells, one canonical checkpoint and Q2 intake, all three Q2 items awaiting David, both flags, the deadline, fulfillment-only hold, separate Gift Box hold, and merchant/VAR slip rule.

```text
$ python /workspace/work/r16-4-evidence/checkpoint.py worktree
PASS R13-3: 1 canonical checkpoint, 8 blank intake fields, 4 blank log fields, 3 Q2 items awaiting David
PASS R13-3: deadline, unconfirmed and shortfall flags, fulfillment-only hold, separate Gift Box hold, merchant/VAR slip
PASS R14-3: 1 canonical checkpoint, 8 blank intake fields, 4 blank log fields, 3 Q2 items awaiting David
PASS R14-3: deadline, unconfirmed and shortfall flags, fulfillment-only hold, separate Gift Box hold, merchant/VAR slip
PASS R15-3: 1 canonical checkpoint, 8 blank intake fields, 4 blank log fields, 3 Q2 items awaiting David
PASS R15-3: deadline, unconfirmed and shortfall flags, fulfillment-only hold, separate Gift Box hold, merchant/VAR slip
PASS R16-4: 1 canonical checkpoint, 8 blank intake fields, 4 blank log fields, 3 Q2 items awaiting David
PASS R16-4: deadline, unconfirmed and shortfall flags, fulfillment-only hold, separate Gift Box hold, merchant/VAR slip
$ TZ=America/Chicago date --date='2026-12-03 23:59:00' '+%A, %B %d, %Y %I:%M %p %Z'
Thursday, December 03, 2026 11:59 PM CST
```

### Inventory position and Thursday intake

**Book One items not found. Physical count blank.** The Round 16 attachment and intake scan found only the engineer bundle. The 28 inline references are Club design images. The Book One ASIN/Amazon URL, KDP Bookshelf screenshots, and 100-copy order and shipment confirmation all await David. Round 16 has entered zero Q2 records. An order confirmation, dispatch notice, or delivery estimate populates its own stage. The count stays blank until David confirms physical receipt.

```text
$ rg --files --hidden --no-ignore /workspace/attachments /workspace/library-files /workspace/shared/downloads /workspace/scratch
/workspace/attachments/307b23d4-73e9-4ea1-8fa2-92315c3ea3db/engineer-bundle-dustin-round16-20261130.md
```

- **Confirmation arrives.** DAVID supplies the 100-copy order and shipment evidence and confirms the actual physical count. ENGINEER reconciles edition and quantities, files the evidence, and updates confirmation source, date and time received in Central time, edition or format, count ordered, count shipped, expected or actual delivery date, physically confirmed count, and evidence filing location and reference in the canonical intake. ENGINEER records the outcome in its log. A verified physical count of at least 100 opens the on-hand claim and clears the inventory hold on dependent fulfillment promises. Payment activation follows the separate input pack, merchant and VAR setup, test-mode proof, and David's live-switch word.
- **Confirmation is missing at 11:59 p.m. Central on Thursday, December 3.** ENGINEER records **Book One inventory unconfirmed**, the check time, the missing evidence or count, and DAVID as the follow-up owner. DAVID supplies the 100-copy order and shipment confirmation and confirms physical receipt. If the evidence verifies fewer than 100 copies in hand, ENGINEER records **Book One inventory shortfall**, the confirmed count and the shortage. Both flags hold on-hand claims and dependent fulfillment promises. Checkout activation follows its own gates.
- **Q2 evidence arrives during Round 16.** ENGINEER enters it in the canonical intake or Q2 table in this file on `r16-4` and records the intake commit. R16-5 cites that entry from its inventory. The physical count requires David's confirmation in every case.

### Amazon and KDP listing

The committed source record describes the “Official submitted print master.” The Club reader documentation describes the interior as “submitted for final publication.” The prior Q2 record says “**Book One listing verification** — Awaiting Q2” and “The KDP 39-page master print-config flag remains open.” September 30 is the marketing Books page date for Book One. The production homepage also contains the August 31 date. Public orderability and current KDP publication and print acceptance are unestablished. The [R16-3 page-count disposition][r16-page-count] verifies 39 interior print pages and 40 reader images including the separate front cover. [Submitted master][r16-master] · [Reader documentation][r16-reader] · [Prior Q2 record][r15-q2-r3] · [Production Books][r16-main-books] · [Production homepage][r16-main-home]

- **NAMED RECORD GAP — DAVID, listing identity and public URL.** Supply the Book One ASIN and matching Amazon product URL for the intended edition.
- **NAMED RECORD GAP — DAVID, publication and public orderability.** Supply edition-specific KDP Bookshelf screenshots showing publication status and listing identity, with the matching public listing for orderability.
- **NAMED RECORD GAP — DAVID, print-configuration acceptance.** Supply edition-specific KDP Bookshelf screenshots documenting configuration and acceptance of the submitted print master.

The intake and tracked-text scan used Amazon-domain URLs, shortened Amazon URLs, populated ASIN fields and B0-format candidates. It checked the four current GitHub heads and all 17 Round 13–15 branches. Dependency lockfiles and binary PDFs were excluded from the tracked-text scan. No KDP or Amazon request was made. Listing and print evidence remain independently open while other launch work proceeds.

```text
$ python /workspace/work/r16-4-evidence/listing.py
No match refs/heads/build/adventure-club-app 29301138b40644a9f38973048834c656b497b1a9
No match refs/heads/main 57b37be469569b909095172de0cd5bc392a755b8
No match refs/pull/2/head ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2
No match refs/pull/3/head e880e9da5fc385eea378bc6c108d10d1fad89d20
No match refs/heads/r13-1/foundation-activation-pack d73544a09ada2266cdf6fc8f3c16a89e7091b178
No match refs/heads/r13-2/club-store 95a086c61fe0f2b493a08a07eb44c269eca17c89
No match refs/heads/r13-3/book-one-checkpoint 0f4252de1bd44b0fa347da6c6b6028624d1c2731
No match refs/heads/r13-4/launch-gate-inventory 570a49011f71a6625d8c3d4ac364a2c6b44c7706
No match refs/heads/r13-5/activation-rehearsal 312a71609e64fda353f028b0ce48ac570d8a3cbe
No match refs/heads/r13-6/final-verification 0f8636a6cbc53b43e8be18cf4276749e02d17f77
No match refs/heads/r14-1 e534465c15d7e221ae0a143bcee0736eb2689f2b
No match refs/heads/r14-2 80be83846eaf974cae7960f21859523924a42bf0
No match refs/heads/r14-3 75b015e04e3043c81acbf5e473fd52e54ab6b533
No match refs/heads/r14-4 34f65eaa97c3e7f57784ce55fb983d04447175ed
No match refs/heads/r14-5 62691049b33d2f59e316a7129c121e34dac6199a
No match refs/heads/r14-6 9aceddb293eb063c7f739d532a2294f35ac4363c
No match refs/heads/r15-1 cc1c64125e08b711938d12836374d484c32f1eb9
No match refs/heads/r15-2 f330a112c68e38b810b7ae26203acc7a464776ad
No match refs/heads/r15-3 5e5b97b9be7e69abe10f1c9f922bed505a4d9ad0
No match refs/heads/r15-4 bc0ae01bad3f7b59d27bfc4bac7669c1b62b7080
No match refs/heads/r15-5 bff1a5f33dfb67a56f8d81e6b08795e5bab1871a
Intake engineer-bundle-dustin-round16-20261130.md: no listing identifier or URL
$ git grep -n -F "article.dataset.amazonUrl = ''" e880e9d -- scripts/store-preview/store.mjs
e880e9d:scripts/store-preview/store.mjs:51:    if (group === 'Book One') article.dataset.amazonUrl = '';
```

### Gift Box shipping and merchant timing

DAVID owns the rate for the named and unset `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` field. Gift Box checkout holds at the shipping quote. A mixed cart keeps the configured book component and the full shipping total remains pending. The Store source rejects a pending shipping quote before payment. If merchant and VAR setup slips past Wednesday, December 2, gated Store evidence, draft Club testing support, any supplied Q2 intake, and refreshed launch records all proceed this week. Live payment activation carries forward.

Checked the exact [Store head][r16-store] with a focused Node assertion harness using the committed `readShippingConfig` and `quoteShipping` with an empty configuration. `npm test` ran the complete Store suite using local synthetic orders and stub transports. The first install failed with `ENOENT: no such file or directory, mkdir '/home/agent/.npm/_cacache'`. The resulting suite import failed with `ERR_MODULE_NOT_FOUND` for `@netlify/blobs`. **DIAGNOSED-AND-FIXED** by setting the package cache under the writable work directory, then reinstalling from the same committed lockfile and running the suite.

```text
$ git grep -n -F 'Shipping and handling must be configured before payment.' e880e9d -- scripts/store-functions/store-preview/nmi.mjs
e880e9d:scripts/store-functions/store-preview/nmi.mjs:122:        throw new Error('Shipping and handling must be configured before payment.');
$ node /workspace/work/r16-4-evidence/shipping.mjs
PASS STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS unset -> giftBoxPerBoxCents=null
PASS gift box only: [[null],null,"pending_approval"]
PASS standard mixed: [[799,null],null,"pending_approval"]
PASS priority mixed: [[1499,null],null,"pending_approval"]
PASS standard one book: [[799],799,"configured"]
PASS standard two books: [[1598],1598,"configured"]
PASS priority one book: [[1499],1499,"configured"]
$ npm ci --cache /workspace/work/r16-4-evidence/npm-cache --ignore-scripts --no-audit --no-fund
added 48 packages in 1s
$ npm --cache /workspace/work/r16-4-evidence/npm-cache test
> node --test scripts/store-functions/store-preview/*.test.mjs
✔ shipping fields follow the book ruling and leave the gift box rate unset (0.208553ms)
✔ shipping quotes distinguish book rates from pending box shipping (1.263549ms)
ℹ tests 28
ℹ pass 28
ℹ fail 0
```

[r16-r13]: https://github.com/eaglevisiondigital/dustincourageous/blob/0f4252de1bd44b0fa347da6c6b6028624d1c2731/docs/launch/2026-11-29-round7-book-one-checkpoint.md
[r16-r14]: https://github.com/eaglevisiondigital/dustincourageous/blob/75b015e04e3043c81acbf5e473fd52e54ab6b533/docs/launch/2026-11-29-round7-book-one-checkpoint.md
[r16-r15]: https://github.com/eaglevisiondigital/dustincourageous/blob/5e5b97b9be7e69abe10f1c9f922bed505a4d9ad0/docs/launch/2026-11-29-round7-book-one-checkpoint.md
[r16-foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/e590e46cc3fc53014aa67d61d3f713db237a3a97/docs/launch/2026-11-30-round16-foundation.md
[r16-page-count]: https://github.com/eaglevisiondigital/dustincourageous/blob/c173cde6e382ff7629c90d8f401264c82b672dbd/docs/audits/round16-r16-3/book-one-page-count.md
[r16-master]: https://github.com/eaglevisiondigital/dustincourageous/blob/2840e83ab26a2fc80cf62675dc9af32c7cc2f838/docs/book1/DIGITAL_EDITION_V04_SOURCE_PREPARATION.md#L5-L11
[r16-reader]: https://github.com/eaglevisiondigital/dustincourageous/blob/ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2/club-app/DIGITAL_BOOK_READER.md#L138-L145
[r16-main-books]: https://github.com/eaglevisiondigital/dustincourageous/blob/57b37be469569b909095172de0cd5bc392a755b8/books.html#L7
[r16-main-home]: https://github.com/eaglevisiondigital/dustincourageous/blob/57b37be469569b909095172de0cd5bc392a755b8/index.html#L46
[r16-store]: https://github.com/eaglevisiondigital/dustincourageous/commit/e880e9da5fc385eea378bc6c108d10d1fad89d20

## Round 15 checkpoint verification

**STANDING VERIFIED-ARMED** for Thursday, December 3, 2026 at 11:59 p.m. Central. The [canonical intake and checkpoint log](#thursday-december-3-checkpoint) in this file is the record to update. The eight intake fields and four log fields are intact. This round added the read-back and decision record below.

The [Round 15 foundation][r15-foundation] recovered the committed R14-3 verdict: “**STANDING VERIFIED-ARMED** for Thursday, December 3, 2026 at 11:59 p.m. Central.” Its second statement was “**Book One items not found. Physical count blank.**” The original task-final wording from Round 14 task `6b0d6fd7-d4f4-83ea-b8ce-467f9f7be020` is **NOT ESTABLISHED**. The foundation's lookup returned HTTP 403 `Domain forbidden`. The verdict and fields below were read directly from the committed records, including [R14-3 at `75b015e04e3043c81acbf5e473fd52e54ab6b533`][r15-r14-checkpoint] and [R13-3 at `0f4252de1bd44b0fa347da6c6b6028624d1c2731`][r15-r13-checkpoint]. All three versions use `docs/launch/2026-11-29-round7-book-one-checkpoint.md`.

```text
$ git ls-remote origin refs/heads/main refs/pull/2/head refs/pull/3/head refs/heads/build/adventure-club-app refs/heads/r14-3 refs/heads/r13-3/book-one-checkpoint
29301138b40644a9f38973048834c656b497b1a9  refs/heads/build/adventure-club-app
57b37be469569b909095172de0cd5bc392a755b8  refs/heads/main
0f4252de1bd44b0fa347da6c6b6028624d1c2731  refs/heads/r13-3/book-one-checkpoint
75b015e04e3043c81acbf5e473fd52e54ab6b533  refs/heads/r14-3
c06b8f68c7f23d030444ff4aa373dc83b08f8aef  refs/pull/2/head
3b3504de19719d7b0938a49e8c86ee7dc2a5529c  refs/pull/3/head
```

| Canonical field | Round 13 and Round 14 committed entries | Round 15 entry and trigger |
| --- | --- | --- |
| Confirmation source | Blank | Blank pending David's order and shipment evidence and physical receipt confirmation |
| Confirmation date and time received, Central | Blank | Blank pending receipt of evidence |
| Edition or format | Blank | Blank pending match to the supplied evidence |
| Count ordered | Blank | Blank pending order confirmation |
| Count shipped | Blank | Blank pending shipment confirmation |
| Expected or actual delivery date | Blank | Blank pending delivery evidence |
| Count physically confirmed | Blank | Blank by design pending David's confirmed physical count |
| Evidence filing location and reference | Blank | Blank pending filing of supplied evidence |
| Status or flag | Blank | Blank pending confirmation or the deadline outcome |
| Date and time checked, Central | Blank | Blank pending the intake or deadline check |
| Missing evidence or confirmed shortfall | Blank | Blank pending the check |
| Follow-up owner | Blank | Blank in the log pending the outcome. DAVID owns the outstanding evidence and confirmation. ENGINEER owns intake and logging. |

The Python read-back used `git show <commit>:docs/launch/2026-11-29-round7-book-one-checkpoint.md` for both prior versions and read the current file. It asserted each canonical row label and exact empty cell, the three Q2 rows' arrival state, the deadline and both flags, the scope of the hold, the gift-box field and the merchant/VAR slip rule.

```text
$ python /workspace/work/r15-3-evidence/checkpoint.py
PASS R13-3: one canonical intake and log; 8 intake fields and 4 log fields blank; 3 Q2 slots awaiting David
PASS R13-3: Central deadline, two stock flags, fulfillment-only hold, separate gift box hold, merchant/VAR slip rule
PASS R14-3: one canonical intake and log; 8 intake fields and 4 log fields blank; 3 Q2 slots awaiting David
PASS R14-3: Central deadline, two stock flags, fulfillment-only hold, separate gift box hold, merchant/VAR slip rule
PASS R15-3: one canonical intake and log; 8 intake fields and 4 log fields blank; 3 Q2 slots awaiting David
PASS R15-3: Central deadline, two stock flags, fulfillment-only hold, separate gift box hold, merchant/VAR slip rule
$ TZ=America/Chicago date --date='2026-12-03 23:59:00' '+%A, %B %d, %Y %I:%M %p %Z'
Thursday, December 03, 2026 11:59 PM CST
```

### Inventory position and Thursday execution

**Book One items not found. Physical count blank.** Round 14 reported all three Q2 items awaiting David and zero entries. The Round 15 scan returned the engineer bundle as the only intake file. The inline references show Club screens. The Book One ASIN/Amazon URL, KDP Bookshelf screenshots, and 100-copy order and shipment confirmation all await David. Round 15 entered zero Q2 records. An order, dispatch notice or estimated delivery provides evidence for its own field. The physical count requires David's receipt confirmation.

```text
$ rg --files --hidden --no-ignore /workspace/attachments /workspace/library-files /workspace/shared/downloads /workspace/scratch
/workspace/attachments/9cdd38b6-c961-4f9e-a91a-8dd60eeac2c9/engineer-bundle-dustin-round15-20261130.md
```

- **Confirmation arrives.** DAVID provides the order and shipment evidence and the physical receipt count. ENGINEER matches the supplied edition and quantities, files the evidence, and enters confirmation source, date and time received in Central time, edition or format, ordered count, shipped count, expected or actual delivery date, physical count, and evidence filing location and reference. ENGINEER records the outcome. A verified physical count of at least 100 unlocks the on-hand claim and dependent fulfillment promises. Payment activation follows the separate pack and merchant setup, test-mode proof, and David's live-switch word.
- **Confirmation is missing at the deadline.** At 11:59 p.m. Central on Thursday, December 3, ENGINEER records **Book One inventory unconfirmed**, the Central check time, which order, shipment or receipt evidence is missing, and DAVID as follow-up owner. DAVID supplies the 100-copy order and shipment confirmation and the physical receipt count. If a confirmed count is below 100, ENGINEER records **Book One inventory shortfall**, the verified count and the shortage. Both flags hold the on-hand claim and dependent fulfillment promises. Checkout activation follows its separate gates.

### Book One page-count closure

**CLOSED — the submitted print interior is 39 pages.** The committed [source preparation checkpoint][r15-source] identifies “Official submitted print master: `DC_Book1_KDP_Interior_FINAL_39_Pages_v04.pdf`” and states “Source PDF: 39 pages, 621 x 630 points per page, 341,983,012 bytes.” It also states “Final reader order has 40 pages: cover plus source PDF pages 1 through 39, unchanged.” The verification used the authoritative source record's stated count. The underlying PDF remains private as the same record documents.

| Record and location | Quoted count or claim | Disposition |
| --- | --- | --- |
| November 28 master go-live list, as cited in the Round 15 bundle, R15-3(4) | “the go-live list claims Book One's interior at 40 pages” | Superseded for the submitted interior by the committed source record above. **NAMED RECORD GAP — DAVID** holds the original list, which the [Round 3 Q2 record][r15-q2-r3] already reported as unavailable. The cited claim is the wording available to reconcile. |
| [Reader plan, prior proof and final master][r15-reader] | “37 raster pages” and “the 39-page KDP interior submitted for final publication” | The reader plan explicitly states that the final master “supersedes the older 37-page production proof.” Historical proof retained as evidence of the prior file. |
| [Book One activity art source][r15-activity-source] | “KDP interior PDF page 36 (39-page v04 master)” | Corroborates the source edition and count. |
| [Round 2 Q2 intake][r15-q2-r2], [Round 3 Q2 intake][r15-q2-r3], [Round 4 Q2 intake][r15-q2-r4] | “The Round 1 H4 baseline is a 39-page interior verified on DT's side.” “Round 1 H4 recorded DT's verification of the 39-page interior.” “DT verified the interior at 39 pages.” | Corroborate the count and preserve the open print-acceptance check. |
| [Round 5 launch week][r15-q2-r5], [Round 6 launch week][r15-q2-r6], and [Round 7–14 canonical Q2 intake][r15-r14-checkpoint] | “Round 1 H4 records DT's verification of a 39-page interior.” “Round 1 H4 records DT's verification of the 39-page interior.” “Round 1 H4 recorded DT's verification of a 39-page interior.” | Carry the same count and pending KDP evidence across the recorded rounds. |
| [Round 14 checkpoint][r15-r14-checkpoint], [Round 14 inventory][r15-r14-inventory], [Round 14 close][r15-r14-final] | “The digital reader package is 40 images including the separate front cover.” “R14-3 confirmed the final 39-page master supersedes the earlier 37-page proof.” “Its recovered submitted print master is 39 pages.” | Reconcile the older proof and the cover-inclusive reader count. |
| Main, PR #2, and PR #3 product pages and metadata | The numeric page-count scan returned no product-page or catalog declaration for the submitted print interior. | No product copy changed. The canonical checkpoint above records the corrected interior description for future use. |

The file-and-line search used `git grep -IlinE '(3[79]|40)[ -](interior |raster |PDF |print |reader )?(page|image)|pages.{0,15}(3[79]|40)'` across the same 25 named GitHub refs used for the listing scan, then read the source files for scope. It found 47 ref/file matches, representing the paths below. The R14-2 match concerns publishing dates and is excluded from interior-count evidence.

```text
47 page-count ref/file matches
club-app/DIGITAL_BOOK_READER.md
docs/activity-zone/BOOK1_ACTIVITY_ZONE_FIRST_PLAYABLE.md
docs/audits/round14-r14-2/README.md
docs/audits/round14-r14-6/README.md
docs/book1/DIGITAL_EDITION_V04_SOURCE_PREPARATION.md
docs/launch/2026-11-29-q2-intake-and-launch-gates.md
docs/launch/2026-11-29-round4-q2-intake-and-launch-gates.md
docs/launch/2026-11-29-round5-launch-week.md
docs/launch/2026-11-29-round6-launch-week.md
docs/launch/2026-11-29-round7-book-one-checkpoint.md
docs/launch/2026-11-30-round14-launch-gate-inventory.md
$ git log --oneline origin/pr-2 -- docs/book1/DIGITAL_EDITION_V04_SOURCE_PREPARATION.md
2840e83 Document final KDP Book 1 private digital source preparation checkpoint
```

### Amazon and KDP state

The [source preparation checkpoint][r15-source] identifies an official submitted KDP print master. The [reader plan][r15-reader] calls it “submitted for final publication.” The [Round 3 Q2 record][r15-q2-r3] states “**Book One listing verification** — Awaiting Q2” and “The KDP 39-page master print-config flag remains open.” Main's homepage and legacy Books page retain August 31 marketing dates while main's Books page shows September 30. The [PR #3 Store candidate][r15-open-store] shows the September 30 Book One date and October 30 Book Two date. These are marketing dates. KDP acceptance and public orderability remain unestablished.

- **NAMED RECORD GAP — DAVID, listing identity and public URL.** Supply the Book One ASIN or matching Amazon product URL for the intended edition. The Store's `#book-one` link target is empty.
- **NAMED RECORD GAP — DAVID, current KDP publication status and orderability.** Supply edition-specific KDP Bookshelf screenshots that show publication status and listing identity, with the matching public listing for orderability.
- **NAMED RECORD GAP — DAVID, KDP print-configuration acceptance.** Supply the edition-specific KDP Bookshelf setup and acceptance evidence for the submitted print master.

The listing work awaits its evidence. The inventory flag governs stock claims and dependent fulfillment promises. Both are independent of checkout activation. Verification stayed in the workspace and GitHub records.

The URL and identifier scan used `git grep -IlnE` for Amazon and shortened Amazon links, populated ten-character ASIN fields and B0-format ASIN candidates across tracked text, then `rg --files-with-matches` for the same pattern in intake folders. Exit 1 means no matched line. The 25 refs were main, the Club build, both PR heads, the Round 2–11 Q2/checkpoint branches listed below, and all Round 13 and Round 14 handoff branches.

```text
origin/build/adventure-club-app search exit=1
origin/handoff/r2-6-q2-intake-launch-gates search exit=1
origin/main search exit=1
origin/pr-2 search exit=1
origin/pr-3 search exit=1
origin/r13-1/foundation-activation-pack search exit=1
origin/r13-2/club-store search exit=1
origin/r13-3/book-one-checkpoint search exit=1
origin/r13-4/launch-gate-inventory search exit=1
origin/r13-5/activation-rehearsal search exit=1
origin/r13-6/final-verification search exit=1
origin/r14-1 search exit=1
origin/r14-2 search exit=1
origin/r14-3 search exit=1
origin/r14-4 search exit=1
origin/r14-5 search exit=1
origin/r14-6 search exit=1
origin/round3/r3-6-q2-launch-gates search exit=1
origin/round4/r4-6-q2-launch-gates search exit=1
origin/round5/r5-6 search exit=1
origin/round6/r6-6 search exit=1
origin/round7/r7-5 search exit=1
origin/round8/r8-3 search exit=1
origin/round9/r9-3 search exit=1
origin/round10/r10-3 search exit=1
origin/round11/r11-3 search exit=1
workspace intake content search exit=1
$ git grep -n -F "article.dataset.amazonUrl = ''" origin/pr-3 -- scripts/store-preview/store.mjs
origin/pr-3:scripts/store-preview/store.mjs:51:    if (group === 'Book One') article.dataset.amazonUrl = '';
```

### Gift-box hold and merchant timing

DAVID owns `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS`, which remains unset. The Gift Box holds at the shipping quote. A mixed cart keeps the applicable book component and the full shipping total stays pending. The [Store adapter][r15-shipping-adapter] throws “Shipping and handling must be configured before payment.” while `shipping.status === 'pending_approval'`.

The focused Node check imported `readShippingConfig` and `quoteShipping` from an unchanged archive of PR #3 at `3b3504de19719d7b0938a49e8c86ee7dc2a5529c`. It passed empty configuration and asserted the component cents, total cents, and quote status per cart.

```text
$ node /workspace/work/r15-3-evidence/shipping.mjs
PASS STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS unset -> giftBoxPerBoxCents=null
PASS gift box only: [[null],null,"pending_approval"]
PASS standard mixed: [[799,null],null,"pending_approval"]
PASS priority mixed: [[1499,null],null,"pending_approval"]
PASS standard one book: [[799],799,"configured"]
PASS standard two books: [[1598],1598,"configured"]
PASS priority one book: [[1499],1499,"configured"]
```

The first isolated Store test run exited with two `ERR_MODULE_NOT_FOUND` errors because the partial archive omitted `scripts/store-preview/nmi-hosted-fields.mjs` and `shared/club-membership-tiers.json`. **DIAGNOSED-AND-FIXED** by adding both committed directories from the same SHA to the test archive. The rerun used local synthetic orders and stub transports.

```text
$ git archive origin/pr-3 scripts/store-preview shared | tar -x -C /workspace/work/r15-3-evidence/store
$ npm --prefix /workspace/work/r15-3-evidence/store --cache /workspace/work/r15-3-evidence/npm-cache test
> node --test scripts/store-functions/store-preview/*.test.mjs
✔ shipping fields follow the book ruling and leave the gift box rate unset (0.354592ms)
✔ shipping quotes distinguish book rates from pending box shipping (1.85348ms)
ℹ tests 28
ℹ pass 28
ℹ fail 0
```

If merchant account and VAR setup slips past Wednesday, December 2, gated Store evidence, draft Club test support, any Q2 intake, and refreshed launch records still proceed this week. Live payment activation carries forward.

[r15-foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/2c768c976fad0f719779d1be856ed2fc7a836ec0/docs/launch/2026-11-30-round15-foundation.md
[r15-r14-checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/75b015e04e3043c81acbf5e473fd52e54ab6b533/docs/launch/2026-11-29-round7-book-one-checkpoint.md
[r15-r13-checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/0f4252de1bd44b0fa347da6c6b6028624d1c2731/docs/launch/2026-11-29-round7-book-one-checkpoint.md
[r15-source]: https://github.com/eaglevisiondigital/dustincourageous/blob/2840e83ab26a2fc80cf62675dc9af32c7cc2f838/docs/book1/DIGITAL_EDITION_V04_SOURCE_PREPARATION.md#L5-L11
[r15-reader]: https://github.com/eaglevisiondigital/dustincourageous/blob/c06b8f68c7f23d030444ff4aa373dc83b08f8aef/club-app/DIGITAL_BOOK_READER.md
[r15-activity-source]: https://github.com/eaglevisiondigital/dustincourageous/blob/c06b8f68c7f23d030444ff4aa373dc83b08f8aef/docs/activity-zone/BOOK1_ACTIVITY_ZONE_FIRST_PLAYABLE.md#L7
[r15-q2-r2]: https://github.com/eaglevisiondigital/dustincourageous/blob/948cf79ce582d8efac39fd20fdf03a8351baa768/docs/launch/2026-11-29-q2-intake-and-launch-gates.md
[r15-q2-r3]: https://github.com/eaglevisiondigital/dustincourageous/blob/ebdcd0c2364c4073ae87ae648d80b3723d8d9965/docs/launch/2026-11-29-q2-intake-and-launch-gates.md
[r15-q2-r4]: https://github.com/eaglevisiondigital/dustincourageous/blob/ab42875820ab618c93f4d6d9fedbb5fdf8e9192a/docs/launch/2026-11-29-round4-q2-intake-and-launch-gates.md
[r15-q2-r5]: https://github.com/eaglevisiondigital/dustincourageous/blob/a4fc5abf58a276bc82299978c35582054fec42d2/docs/launch/2026-11-29-round5-launch-week.md
[r15-q2-r6]: https://github.com/eaglevisiondigital/dustincourageous/blob/df61edb0fe13cfe3258c554e271d11aeb50c61a4/docs/launch/2026-11-29-round6-launch-week.md
[r15-r14-inventory]: https://github.com/eaglevisiondigital/dustincourageous/blob/34f65eaa97c3e7f57784ce55fb983d04447175ed/docs/launch/2026-11-30-round14-launch-gate-inventory.md
[r15-r14-final]: https://github.com/eaglevisiondigital/dustincourageous/blob/9aceddb293eb063c7f739d532a2294f35ac4363c/docs/audits/round14-r14-6/README.md
[r15-open-store]: https://github.com/eaglevisiondigital/dustincourageous/blob/3b3504de19719d7b0938a49e8c86ee7dc2a5529c/books.html#L98-L99
[r15-shipping-adapter]: https://github.com/eaglevisiondigital/dustincourageous/blob/3b3504de19719d7b0938a49e8c86ee7dc2a5529c/scripts/store-functions/store-preview/nmi.mjs#L121-L122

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

**STANDING VERIFIED-ARMED** for Thursday, December 3, 2026 at 11:59 p.m. Central. The engineer records the outcome in the [canonical intake and checkpoint log](#thursday-december-3-checkpoint) in this file.

### Round 12 read-back

R13-1 identified the owner-era R12-3 checkpoint in this same file at `5398813ec97aa0a005aa4fb5aadbbb91cb2cc506`. The Round 12 consolidation captured this ref before task `6b0ceb2f` closed. R12-3 stated “**STANDING VERIFIED-ARMED.**” and “**Book One items not found. Physical count blank.**” Its intake scan recorded no Q2 arrivals. The owner task’s original final text was unavailable, so the Q2 arrival state from that text is **NOT ESTABLISHED**. [R12-3 checkpoint][r13-r12-checkpoint] · [R12-6 GitHub ref capture][r13-r12-refs] · [R12-6 closing record][r13-r12-final]

```text
5398813ec97aa0a005aa4fb5aadbbb91cb2cc506  refs/heads/round12/r12-3
```

| Canonical field | Round 12 read-back | Round 13 read-back |
| --- | --- | --- |
| Confirmation source | Blank | Blank pending David’s source evidence and physical receipt confirmation |
| Confirmation date and time received, Central | Blank | Blank pending intake |
| Edition or format | Blank | Blank pending identification from the supplied evidence |
| Count ordered | Blank | Blank pending order confirmation |
| Count shipped | Blank | Blank pending shipment confirmation |
| Expected or actual delivery date | Blank | Blank pending delivery evidence |
| Count physically confirmed | Blank | Blank pending the count David confirms in hand |
| Evidence filing location and reference | Blank | Blank pending evidence filing |
| Status or flag | Blank | Blank pending the checkpoint outcome |
| Date and time checked, Central | Blank | Blank pending the checkpoint check |
| Missing evidence or confirmed shortfall | Blank | Blank pending the checkpoint check |
| Follow-up owner | Blank | Blank in the log pending the outcome. David owns the outstanding supply and physical count confirmation. |

### Book One position and Thursday outcomes

**Book One items not found. Physical count blank.** The current workspace intake has the engineer bundle and the submission’s inline Club references. The Book One ASIN/Amazon URL, KDP Bookshelf screenshots, and 100-copy order and shipment confirmations are all awaiting David. The physical count remains blank by design until David confirms receipt and the number of copies in hand. The order and shipment quantities and delivery estimate each establish their own stage. Any Q2 item that arrives is entered in this checkpoint’s [Q2 intake](#q2-intake) or [delivery fields](#thursday-december-3-checkpoint) as applicable.

- **Confirmation arrives.** David supplies the 100-copy order and shipment evidence and confirms actual physical receipt. The engineer reconciles edition and quantities, files the evidence, and enters confirmation source, Central date and time received, edition or format, count ordered, count shipped, expected or actual delivery date, count physically confirmed, and evidence filing location and reference. The engineer records the outcome in the checkpoint log. A verified physical count of at least 100 clears the hold on the on-hand claim and dependent fulfillment promises.
- **Confirmation is missing at 11:59 p.m. Central on Thursday, December 3.** The engineer records **Book One inventory unconfirmed**, the Central check time, the missing evidence or missing physical count, and David as follow-up owner. David supplies the outstanding 100-copy order and shipment evidence and physical receipt confirmation. With a verified count below 100, the engineer instead records **Book One inventory shortfall** and the confirmed count and shortfall. The 100-copy on-hand claim and dependent fulfillment promises remain held in either case.

The Dec 3 flag gates on-hand claims and dependent fulfillment promises only. Test-mode proof depends on the authorized activation input pack. Live activation separately requires merchant account and VAR setup, secure production credential entry, completed test-mode proof, and David’s live-switch word last.

`STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` is unset pending David’s shipping and handling rate ruling. Gift-box checkout holds at the shipping quote. Book shipping applies only to books. A mixed cart retains the configured book shipping component and leaves the complete quote pending until David supplies the gift-box rate.

If merchant and VAR setup slips past Wednesday, December 2, the rest of the week’s gated Store evidence, draft Club testing support, intake of supplied Q2 evidence, and the launch records continue. Live payment activation carries forward.

The Round 13 read-back confirms the prior canonical intake and log already meet the armed standard. This round records the refreshed checks and keeps the canonical intake fields blank pending evidence.

### Executed Round 13 checks

The workspace intake scan, Central deadline check and canonical table comparison returned:

```text
engineer-bundle-dustin-round13-20261129.md
Thursday, December 03, 2026 11:59 PM CST
PASS owner-era R12-3: 8 canonical intake fields and 4 checkpoint log fields, all blank
PASS R13-3: 8 canonical intake fields and 4 checkpoint log fields, all blank
PASS R13-3: single canonical checkpoint and Q2 intake carried forward
PASS R13-3: deadline, reached/unconfirmed/shortfall paths, fulfillment-only effect, gift-box hold, and merchant/VAR slip rule
```

GitHub returned `02c141852c5d71665feffe0e977dd1546efb9b42` for `refs/pull/3/head`. At that Store head the Book One listing slot is empty at `scripts/store-preview/store.mjs:51`, `if (group === 'Book One') article.dataset.amazonUrl = '';`. The focused shipping check imported `scripts/store-functions/store-preview/shipping.mjs` from that exact commit and ran with empty shipping configuration. [Store listing source][r13-store-listing] · [Store shipping source][r13-store-shipping]

```text
PASS STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS unset -> giftBoxPerBoxCents=null
PASS gift-box-only cart -> components=[null]; total=null; status=pending_approval
PASS standard mixed cart -> components=[799,null]; total=null; status=pending_approval
PASS priority mixed cart -> components=[1499,null]; total=null; status=pending_approval
PASS book-only quotes -> standard 2 books=1598; priority 1 book=1499
```

Store `npm test` on that same commit returned:

```text
✔ shipping fields follow the book ruling and leave the gift box rate unset (0.412048ms)
✔ shipping quotes distinguish book rates from pending box shipping (2.135387ms)
ℹ tests 28
ℹ pass 28
ℹ fail 0
```

[r13-r12-checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/5398813ec97aa0a005aa4fb5aadbbb91cb2cc506/docs/launch/2026-11-29-round7-book-one-checkpoint.md
[r13-r12-refs]: https://github.com/eaglevisiondigital/dustincourageous/blob/5eb4b73c5745034d8eadd646e906b0a8b5b829fd/docs/audits/round12-r12-6/github-refs.log
[r13-r12-final]: https://github.com/eaglevisiondigital/dustincourageous/blob/5eb4b73c5745034d8eadd646e906b0a8b5b829fd/docs/audits/round12-r12-6/FINAL.md
[r13-store-listing]: https://github.com/eaglevisiondigital/dustincourageous/blob/02c141852c5d71665feffe0e977dd1546efb9b42/scripts/store-preview/store.mjs#L51
[r13-store-shipping]: https://github.com/eaglevisiondigital/dustincourageous/blob/02c141852c5d71665feffe0e977dd1546efb9b42/scripts/store-functions/store-preview/shipping.mjs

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

[r12-r11-checkpoint]: https://github.com/eaglevisiondigital/dustincourageous/blob/24bebec8d06ba6a219f8f4b33890420a8c30dd3e/docs/launch/2026-11-29-round7-book-one-checkpoint.md
[r12-r11-foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/ad78566640e138f39024a417f14883fa6b38c4cb/docs/launch/2026-11-29-round11-foundation.md#december-3-checkpoint-state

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

## Round 10 checkpoint verification

**VERIFIED-ARMED.** The Round 9 finish summary for task `6b0c9178`, as reproduced in the Round 10 bundle, omits the checkpoint path, commit, and field read-back. GitHub returned `f4dd9a085f250ca33582a3c566ebd1e9bc9467b5` for `refs/heads/round9/r9-3`. The file at `docs/launch/2026-11-29-round7-book-one-checkpoint.md` on that commit supplies the following evidence.

| Requirement | Round 9 record read-back |
| --- | --- |
| On-hand intake fields | Confirmation source, confirmation date and time received (Central), edition or format, count ordered, count shipped, expected or actual delivery date, count physically confirmed, and evidence filing location and reference. All eight entries are blank. |
| Deadline flag | At 11:59 p.m. Central on December 3, the engineer records **Book One inventory unconfirmed** if evidence or physical receipt is missing, or **Book One inventory shortfall** if physical receipt establishes fewer than 100 copies. The log records status, Central check time, missing evidence or the shortfall, and follow-up owner. |
| Effect of the flag | On-hand claims and fulfillment promises remain gated. Checkout activation follows its own sequence. |
| Gift box shipping | `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` is an unset field owned by David. A gift-box cart holds at the shipping quote while the rate is unset. Any book component uses its own configured rate. |
| Merchant and VAR slip | If merchant and VAR setup slips past Wednesday, December 2, gated Store evidence, draft Club testing support, any supplied Q2 intake, and refreshed launch records carry on this week. Live payment activation carries forward. |

The Round 10 intake found only the engineer bundle in the attachment, library, download, and scratch folders. The confirmation fields remain empty. The existing Thursday procedure below meets the requested checkpoint structure. This commit records the Round 10 read-back and fresh gift-box hold check.

The gift-box hold check imported the shipping module from GitHub PR #3 head `9aa30f46883c246e3e45f574a2faff54dadef01c` and ran with no supplied configuration values.

```text
PASS STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS unset -> giftBoxPerBoxCents=null
PASS standard mixed cart -> book=799; box=null; total=null; status=pending_approval
PASS priority mixed cart -> book=1499; box=null; total=null; status=pending_approval
```

## Round 9 state verification

Round 8 task `6b0c8828` closed without itemizing the checkpoint in its finish summary. The Round 8 evidence on GitHub establishes it. The R8-3 audit README at `c18dd64b0bfa2436b9ac07eb09dab9a4179643ef` points to this file, armed by `18da2eeabbb06a7bf66c889a607ac0a4bf996699`. The R8-5 intake at `d25028c1215df9510c14fbe79b2cf6ca5bc79992` points to the same canonical record on the R8-3 branch. The copy inherited by R8-5 is the earlier R7-5 version at `93a572489ca6173c8c4ae00c0f7eddeda729be5d`, based on Store preview head `d44f29f45854418e9a706a7696d85b969cc641d6`.

The read-back at the R8-3 head confirmed empty fields for confirmation source, Central date and time received, edition or format, count ordered, count shipped, expected or actual delivery date, physical count, and evidence filing location and reference. It also confirmed the December 3 deadline, the stock and fulfillment flag, the gift-box rate hold, and the merchant/VAR slip rule. Round 9 retains those fields and makes Thursday's two outcomes explicit below.

## Thursday, December 3 checkpoint

**Current status — Awaiting David's order and shipment evidence and physical receipt confirmation.** David supplies the records and confirms the physical count. Engineering matches the Book One edition and quantities across the records, then records receipt below. The 100-copy checkpoint passes when David confirms physical receipt of at least 100 Book One copies by the end of Thursday, December 3. An order, shipment or estimated delivery is evidence of its own stage only.

| Field | Entry |
| --- | --- |
| Confirmation source | |
| Confirmation date and time received, Central | |
| Edition or format | |
| Count ordered | |
| Count shipped | |
| Expected or actual delivery date | |
| Count physically confirmed | |
| Evidence filing location and reference | |

This checkpoint is armed for Thursday, December 3, 2026 at 11:59 p.m. Central. At that time, enter **Book One inventory unconfirmed** in the checkpoint log if evidence or physical receipt is missing. Enter **Book One inventory shortfall** and the confirmed count and shortage if physical receipt is confirmed below 100 copies. Record which proof is missing, who owns the follow-up and when the count was checked. This flag gates claims that books are on hand and fulfillment promises. David owns physical count confirmation and the source evidence. The engineer records the flag and any follow-up. Checkout activation follows the merchant and gateway sequence independently.

| Checkpoint log | Entry |
| --- | --- |
| Status or flag | |
| Date and time checked, Central | |
| Missing evidence or confirmed shortfall | |
| Follow-up owner | |

## Thursday readiness

- **Confirmation arrives.** David supplies the 100-copy order and shipment evidence and confirms the physical receipt count. The engineer reconciles the edition and quantities, enters the confirmation source, date and time received, edition, order and shipment counts, delivery date, physical count, and evidence filing location and reference in the table above, then logs the outcome. A verified count of at least 100 by the deadline supports the claim that the books are on hand and clears the inventory hold on fulfillment promises. Checkout activation still follows the separate merchant and gateway sequence.
- **Confirmation is missing at 11:59 p.m. Central.** The engineer enters **Book One inventory unconfirmed** in the checkpoint log with the time checked, missing evidence, and David as follow-up owner. The outstanding David supply is the 100-copy order and shipment confirmation together with David's physical receipt confirmation. Claims that copies are on hand and fulfillment promises stay closed. Checkout activation follows its own gates. A verified count below 100 is logged as **Book One inventory shortfall**, with the confirmed count and shortage.

## Q2 intake

The Round 5 plan at `a4fc5abf58a276bc82299978c35582054fec42d2` and the Round 6 execution at `df61edb0fe13cfe3258c554e271d11aeb50c61a4` establish the intake sequence and empty starting slots. The Round 7 file inventory of attachments, library files, shared downloads and scratch returned only `engineer-bundle-dustin-round7-20261129.md`. The inline previews depict Club screens and the Kids Home reference. No supplied Amazon listing, KDP Bookshelf evidence, or order/shipment confirmation was present.

| Q2 item | Arrival | Named entry | Intake when David supplies it |
| --- | --- | --- | --- |
| Book One ASIN and Amazon URL | Awaiting David | ASIN ______ · Amazon URL ______ | Match the supplied target to the ASIN, title, format, cover and orderability. Set the verified link beside the purchase options in the Store's `#book-one` card, then verify the displayed link target and record the evidence. |
| KDP Bookshelf screenshots | Awaiting David | Listing verification ______ | Record the evidence reference, date, ASIN, title, edition, cover, publication status and print setup. Round 1 H4 recorded DT's verification of a 39-page interior. The 39-page master print-configuration flag remains open until the supplied edition-specific KDP evidence establishes setup and acceptance. |
| 100-copy order and shipment confirmation | Awaiting David | Checkpoint confirmation above | Match edition and quantities across the order and shipment records. Record the delivery date and the count David confirms in hand. |

Executed source check at the Store base:

```text
HEAD:scripts/store-preview/store.mjs:51:    if (group === 'Book One') article.dataset.amazonUrl = '';
HEAD:scripts/store-functions/store-preview/shipping.mjs:18:    giftBoxPerBoxCents: centsFromConfig(env('STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS')?.trim()),
```

The tracked Store and documentation scan for Amazon product links or a populated ASIN returned zero matches.

## Shipping and launch timing

`STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` remains **unset** and David owns the rate. A cart containing a gift box holds at the shipping quote if the field is unset when the activation sequence completes. A mixed cart keeps the configured book component and leaves the total pending until the gift box rate is supplied. The book rate never applies to the gift box.

If merchant and VAR setup slips past Wednesday, December 2, the week still delivers gated Store evidence, draft Club testing support, intake of Q2 evidence that arrives, and refreshed listing, inventory and launch gate records. Live payment activation carries forward.

The focused local shipping check with unset configuration returned:

```text
PASS STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS unset -> giftBoxPerBoxCents=null
PASS standard mixed cart {"status":"pending_approval","method":"Standard book shipping + Gift Box shipping and handling","handlingAndShippingCents":null,"components":[{"method":"Standard book shipping","cents":799},{"method":"Gift Box shipping and handling","cents":null}]}
PASS priority mixed cart {"status":"pending_approval","method":"Priority book shipping + Gift Box shipping and handling","handlingAndShippingCents":null,"components":[{"method":"Priority book shipping","cents":1499},{"method":"Gift Box shipping and handling","cents":null}]}
```

Store `npm test` at the same base returned:

```text
✔ shipping fields follow the book ruling and leave the gift box rate unset (0.327449ms)
✔ shipping quotes distinguish book rates from pending box shipping (1.72719ms)
ℹ tests 28
ℹ pass 28
ℹ fail 0
```
