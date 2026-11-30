# Round 11 independent ruling checks

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `round11/r11-6`.

## Exact revisions and ancestry

GitHub's opening draft PR #2 head was `4a99cb6cf3ee9d96990f6781f45ec7063f51eaf5` on `handoff/02-club-merge-readiness`. R11-1 established opening draft PR #3 as `02c141852c5d71665feffe0e977dd1546efb9b42` on `work/dustin-store-preview`. Its predecessor `9aa30f46883c246e3e45f574a2faff54dadef01c` was the stale recorded baseline. This evidence records the exact checked-out revisions.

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

The Club has the locked policy independently at `f1e6bea` and `9389ba6` and both game surfaces share `club-app/src/approved-polish.css:191–256`. The Store has the locked policy independently at `9aa30f4` and `02c1418` and carries no Adventure Club game source.

## Executed evidence

The Club browser uses the repository Chromium fixture from `c18dd64:docs/audits/round8-r8-3/capture.mjs` and the Round 9 browser harness adaptation. It exercised the normal app with a local synthetic household and checked the return policy text inside the populated cart, unverified canceled return and Orders & fulfillment. The membership cards showed Child $9.99, Family $19.99 and Ministry or homeschool $49.00 per month. Club checkout was disabled. The browser measured 38 surfaces per viewport with zero document overflow or browser errors. [Club browser output](club-browser.log)

The game panels independently computed the same navy gradient on desktop and 390 px. The browser navigated from Activities and made no layout or source edits. [Computed assertions](game-style.log)

| Game | Desktop, 1440 px | Phone, 390 px |
| --- | --- | --- |
| Scripture Scramble | [Screenshot](screenshots/desktop-game-scramble.jpg) | [Screenshot](screenshots/phone-390-game-scramble.jpg) |
| Picture Puzzle | [Screenshot](screenshots/desktop-game-puzzle.jpg) | [Screenshot](screenshots/phone-390-game-puzzle.jpg) |

The local Store build returned its exact revision and used the committed preview HTTP handler with a disposable in-memory order store. The browser read the root and legacy policy HTML, the built Store policy page, checkout review and the confirmation, and checked the saved order policy plus the Store API policy. The seller and all ruled prices passed. The gift box price was $69.99 plus shipping and handling, its shipping configuration was null, and the review showed Pending approval. Book shipping was 799 cents standard per book and 1499 cents priority for one book. The gift-box confirmation displayed Payment is disabled and the Pay button was disabled with charge zero and fulfillment disabled. [Store browser output](store-browser.log) · [Gift-box review](screenshots/store-phone-390-gift-review.png) · [Gift-box confirmation](screenshots/store-phone-390-gift-confirmation.png)
