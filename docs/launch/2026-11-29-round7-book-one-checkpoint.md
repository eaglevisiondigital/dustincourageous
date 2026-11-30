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
