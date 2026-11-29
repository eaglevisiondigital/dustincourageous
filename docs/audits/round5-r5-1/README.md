# Round 5 · R5-1 ruling verification

Repository `eaglevisiondigital/dustincourageous`, remote `https://github.com/eaglevisiondigital/dustincourageous.git`. Branch `round5/r5-1` is based on the fetched PR #2 head `dc98b4c7f205f32fe424b4bff7c2fb8888a20f04`. PR #3 was built separately from its fetched head `822836bdc23a0ec2701ec15f126b077ced1a8149`.

## Returns policy

David locked the wording on November 29 at 10:30 a.m. CST.

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

The [R3-4 insertion inventory](https://github.com/eaglevisiondigital/dustincourageous/blob/37aa25f56c94810abaa78fb01e10548f5b2a417b/docs/round3-nmi-checkout.md#returns-policy-insertion-points) identified three Store Preview outputs and their shared text source. The named `37aa25f` commit is an evidence-only descendant of the implementation `dfa22e5`. Neither PR head descends from `37aa25f`. The equivalent implementation `08ce75f` is an ancestor of PR #3. The actual checkout line `b8073db` descends from both `dfa22e5` and `37aa25f`.

| R3-4 location | PR #2 found and left | PR #3 found and left | Checkout line at `b8073db` |
| --- | --- | --- | --- |
| Checkout review, `#checkout-policy` in `scripts/store-preview/store.mjs` | Absent. Named supply gap: the standalone Store Preview checkout is absent from the Club tree. | Verbatim through `renderCart()` reading `policy.returns`. [Screenshot](BOOK1-PB-token-step.png) | Verbatim through the same display. |
| Store policy page, `#returns-policy` in `scripts/store-preview/policy.html` | Absent. Named supply gap: the standalone Store Preview policy route and build script are absent from the Club tree. | Verbatim after `scripts/build-store-preview.cjs` injects the shared source into built HTML. [Screenshot](returns-policy-page.png) | Verbatim in the built static page. |
| Order confirmation, `#receipt-policy` in `scripts/store-preview/index.html` and `scripts/store-preview/store.mjs` | Absent. Named supply gap: the standalone Store Preview order receipt is absent from the Club tree. | Verbatim from the newly saved `receipt.returnsPolicy` record. [Screenshot](BOOK1-PB-confirmation.png) | Verbatim from the newly saved order. |
| Shared text, `scripts/store-functions/store-preview/returns-policy.cjs` | Absent. Named supply gap: the standalone Store Preview shared policy module is absent from the Club tree. | Verbatim. Direct Git diff against `dfa22e5` for the module is empty. | Verbatim. |

The Club app's separate authenticated Family Store and the static marketing site have different routes. All three R3-4 customer-facing insertion points are verifiable on the Store and checkout lines. Neither current PR head needed an implementation change for its applicable surfaces.

Fresh Chromium replay of the Store head used its built assets and original Store handler with an isolated order store and the repository's synthetic gateway. The checkout DOM, saved order and confirmation DOM each matched exactly for Book One paperback and hardcover, the Gift Box, both T-shirts and all three Club tiers. The static policy page matched with JavaScript enabled and disabled. [Eight-case record](store-policy-checks.json)

## TLC closure on the PR heads

| Item | Closure and evidence |
| --- | --- |
| TLC 1 · Family Hub dark-section break | Closed. PR #2 includes `6e545aa` and `fa91223`. Fresh checks show the same navy gradient, border and text for the Family Progress overview, Child Progress, Rewards and Notifications at both widths. [Computed styles](club-computed-styles.json) |
| TLC 2 · Both game surfaces on navy | Closed under David's November 29, 11:08 a.m. CST ruling. The receipt-only `4e6c73a` is off the PR #2 line. PR #2 carries the equivalent implementation and containment in `c7d712c`, `810f9d6` and `dddf913`, all descendants of the earlier `1901cf9` identified in the bundle. The earlier `1901cf9` had the shared cream CSS rule. The current PR #2 head was run locally and captured at the two widths below. PR #3 contains no Club games. |
| TLC 3 · Family Overview banner | Closed for Family Overview in `d64e75c`, an ancestor of PR #2. The Round 3 browser record verifies the fully legible sign at tablet and desktop widths. The founder-approved shared kid banners retain their crop under KEEP AS IS. [Round 3 screenshots](../round3-r3-1/README.md) |
| TLC 4 · Family Overview scroll | Closed. PR #2 includes `6e545aa` and `fa91223` for Family Hub. The Round 3 full scroll reaches bottom notifications in the navy system, and the current head's computed styles verify the matching bottom panels. [Full scroll](../round3-r3-1/family-overview.webp) · [Computed styles](club-computed-styles.json) |

| Current PR #2 surface | Desktop, 1440 × 900 | Phone, 390 × 844 |
| --- | --- | --- |
| Scripture Scramble | [ON NAVY](scripture-scramble-1440.jpg) | [ON NAVY](scripture-scramble-390.jpg) |
| Picture Puzzle | [ON NAVY](picture-puzzle-1440.jpg) | [ON NAVY](picture-puzzle-390.jpg) |

The approved-polish changes after the prior cream Club revision affect selectors scoped to the opened practice-game panels. The Activities Center landing source is unchanged by those changes. R5-5 owns the existing shared mobile shell overflow.

The Club evidence uses a production-mode local Vite build with the repository's synthetic household browser fixture. Both surfaces computed the same navy gradient, blue border and pale foreground at both widths. No Chromium page or console errors were recorded. Club application tests passed 348 of 348, and TypeScript and Vite built successfully with the existing bundle-size warning.
