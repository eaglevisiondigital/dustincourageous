# Round 12 exact-head ruling verification

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `round12/r12-6`.

## Candidate revisions and ancestry

GitHub returned `4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5` for draft PR #2 and `02c141852c5d71665feffe0e977dd1546efb9b42` for draft PR #3. The Store head's direct parent is `9aa30f46883c246e3e45f574a2faff54dadef01c`.

```text
$ git merge-base --is-ancestor 37aa25f 4a99cb6
exit 1
$ git merge-base --is-ancestor 4e6c73a 4a99cb6
exit 1
$ git merge-base --is-ancestor 37aa25f 02c1418
exit 1
$ git merge-base --is-ancestor 4e6c73a 02c1418
exit 1
```

The Club line carries the returns ruling through `f1e6bea903a2d2a9f0493be5024dae3cd4ba4281` and `9389ba649c6f469aaef296249322b343e2042632`. Both games share the navy treatment in `club-app/src/approved-polish.css:191–256`. The Store line carries the returns ruling through `9aa30f46883c246e3e45f574a2faff54dadef01c` and the legacy mirror correction `02c141852c5d71665feffe0e977dd1546efb9b42`. The Store tree contains zero Club game surfaces. [Executed source assertions](source-spot.log)

## Club fixture evidence

The exact Club candidate served locally. The Round 8 Chromium fixture from `c18dd64:docs/audits/round8-r8-3/capture.mjs` and the Round 9 candidate's `docs/audits/round9-r9-2/browser-harness.patch` modeled an authenticated parent with a local fixture household. At 1,440 and 390 px the independent check measured 38 surfaces with zero document overflow, uncaught browser errors, and console errors. The phone puzzle's deliberate workbench scroll remained reachable inside the game. Family Settings rendered Child $9.99, Family $19.99 and Ministry or homeschool $49.00 per month under Dustin Courageous LLC, DBA Dustin Courageous and the closed paid-enrollment notice. The fixture assertions covered the exact returns wording in populated cart, canceled-checkout return, and Orders & fulfillment. Club checkout was disabled. [Club browser log](club-browser.log) · [Desktop Settings](screenshots/desktop-membership-tiers.jpg) · [Phone Settings](screenshots/phone-390-membership-tiers.jpg)

Both game surfaces used `linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57))`, text `rgb(244, 248, 255)`, and border `rgb(52, 119, 187)` at both widths. The independent fixture opened both from Activities and exercised Scripture Scramble tile, hint and reveal and Picture Puzzle's 40-piece, swap and reveal controls. The closing rerun captured both games on the package-only successor `0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3`. [Game assertions](game-style.log) · [Closing run](club-final-browser.log)

| Game | Desktop 1,440 px | Phone 390 px |
| --- | --- | --- |
| Scripture Scramble | [Screenshot](screenshots/desktop-game-scramble.jpg) | [Screenshot](screenshots/phone-390-game-scramble.jpg) |
| Picture Puzzle | [Screenshot](screenshots/desktop-game-puzzle.jpg) | [Screenshot](screenshots/phone-390-game-puzzle.jpg) |

## Store fixture evidence

The exact built Store emitted PR #3's full revision. A local handler with an in-memory order store served the browser. The legacy policy mirror was served directly from the exact source tree. The catalog and policy named Dustin Courageous LLC, DBA Dustin Courageous. The Store and Club tier configuration bytes matched. The browser displayed the ruled Gift Box at $69.99 plus shipping and handling, the kids shirt at $19.99 and adult shirt at $25.00, and the same three monthly tiers as Club Settings. The Store API used `bookStandardPerBookCents=799`, `bookPriorityPerBookCents=1499`, and `giftBoxPerBoxCents=null`. Gift Box cart review displayed `Gift Box shipping and handling · Pending approval`. The local synthetic receipt kept Pay disabled, actual charge zero and fulfillment disabled. [Store browser log](store-browser.log) · [Gift Box review](screenshots/store-phone-390-gift-review.png) · [Gift Box confirmation](screenshots/store-phone-390-gift-confirmation.png)

## Returns insertion audit

Each source and rendered insertion quoted below matched the locked returns sentence exactly. The logs quote every actual value individually.

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

| Line | Insertion | Result |
| --- | --- | --- |
| Club | Root `shipping-returns.html:7` | PASS · [Source](source-spot.log) |
| Club | Legacy `dustin-courageous-netlify/shipping-returns.html:6` | PASS · [Source](source-spot.log) |
| Club | Shared `shared/returns-policy.json:1` | PASS · [Source](source-spot.log) |
| Club | Canceled return `FamilyStore.tsx:430` | PASS · [Browser](club-browser.log) |
| Club | Populated cart `FamilyStore.tsx:645` | PASS · [Browser](club-browser.log) |
| Club | Orders & fulfillment `OrderHistoryCard.tsx:81` | PASS · [Browser](club-browser.log) |
| Store | Root `shipping-returns.html:7` | PASS · [Source](source-spot.log) · [Browser](store-browser.log) |
| Store | **Legacy mirror** `dustin-courageous-netlify/shipping-returns.html:6` | PASS · [Source](source-spot.log) · [Browser](store-browser.log) |
| Store | Shared `scripts/store-functions/store-preview/returns-policy.cjs:1` | PASS · [Source](source-spot.log) |
| Store | Built `/store-preview/policy.html` via `scripts/build-store-preview.cjs:26` | PASS · [Browser](store-browser.log) |
| Store | API `policy.returns` via `scripts/store-functions/store-preview/store.mjs:57` | PASS · [API](store-browser.log) |
| Store | Checkout review `scripts/store-preview/store.mjs:187` | PASS · [Browser](store-browser.log) |
| Store | Saved order `returnsPolicy` via `scripts/store-functions/store-preview/store.mjs:122` | PASS · [API](store-browser.log) |
| Store | Confirmation receipt `scripts/store-preview/store.mjs:273` | PASS · [Browser](store-browser.log) |

The Store legacy mirror's quoted text is already in `02c1418`. No returns landing was needed in these checks.

## Production source

The root and Club app Netlify files on PR #2 each have `ignore=exit 0` and `command=exit 1` in their production context. Main builds the root marketing site with `node scripts/social-preview.cjs`. Netlify's production deploy read-back identified `6aa23a457443fc00089deafe` as ready, branch `main`, commit `57b37be469569b909095172de0cd5bc392a755b8`, `available_functions=[]`. The site cannot take a payment. [Source](source-spot.log) · [Netlify deploy](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe)
