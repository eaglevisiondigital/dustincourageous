# Round 4 · R4-1 ruling verification

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `round4/r4-1-rulings`.

The Club worktree starts at `4e6c73ae9e98f143261c850ca04e11c994ed7dd5` on `round3/r3-1-consistency`, descended from the Club line at `29301138b40644a9f38973048834c656b497b1a9`. The separate checkout verification used `37aa25f56c94810abaa78fb01e10548f5b2a417b` on `round3/r3-4-nmi-checkout`. The follow-ups were already present at those heads.

## Locked returns wording

David locked the wording on November 29 at 10:30 a.m. CST.

> All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.

The R3-4 inventory at `52fc47f` names three insertion points. `dfa22e5d5130088d2c775b6452b8ab45230d22cc` installed the locked wording in one shared source, `scripts/store-functions/store-preview/returns-policy.cjs`, and removed the configurable override.

| Location | At R3-4 inventory head | Found and left on the checkout follow-up head | Evidence |
| --- | --- | --- | --- |
| Checkout review, `#checkout-policy` in `scripts/store-preview/store.mjs` | Fallback placeholder | Verbatim. The cart renders the server's policy text. | [Checkout review](BOOK1-PB-token-step.png) |
| Store policy page, `#returns-policy` in `scripts/store-preview/policy.html` | Literal placeholder | Verbatim in the built HTML. `scripts/build-store-preview.cjs` inserts the shared text into the static slot. | [Policy page](returns-policy-page.png) |
| Order confirmation, `#receipt-policy` in `scripts/store-preview/index.html` and `store.mjs` | Reported the value saved with the order, including the fallback placeholder | Verbatim for newly created orders. The confirmation displays the policy saved with the order. | [Order confirmation](BOOK1-PB-confirmation.png) |

Fresh Chromium verification compared the exact text on checkout review, persisted order, and confirmation for all eight synthetic SKUs. It also verified the static policy page with JavaScript enabled and disabled. Checkout passed all 27 unit tests. The storefront and its policy surfaces live on the checkout and Store lines. PR #3 reconciliation of the returns change belongs to R4-3. This handoff left historical synthetic order snapshots intact.

## Game surfaces

David ruled on November 29 at 11:08 a.m. CST that both games use the navy card system. `4826aeee603b6cc58af70bde84e80a4ce232d9fb` applies the shared styles in `club-app/src/approved-polish.css`. `d0c1c4f91792e2f1259d6ad99c87acfef0aece5a` contains the mobile puzzle board within the workbench and `2549ba9671cddbd745ee5cb026c79d2dc448f5d9` preserves shield contrast.

| Surface | Round 4 verdict | Fresh screenshots |
| --- | --- | --- |
| Scripture Scramble | ON NAVY. Tile placement, hint and verse reveal worked. | [1440 px](scripture-scramble-1440.webp) · [390 px](scripture-scramble-390.webp) |
| Picture Puzzle | ON NAVY. Piece swap worked. The 640 px board scrolls inside the 334 px workbench on the 390 px viewport. | [1440 px](picture-puzzle-1440.webp) · [390 px](picture-puzzle-390.webp) |

Both panels computed the same navy gradient, blue border and pale foreground at both widths. A local build and intercepted synthetic household API produced the captures. [Computed styles and interactions](game-checks.json)

Activities Center hero and four-card screenshots had zero pixel differences at 1440 px against pre-ruling `b594a145`. The 390 px screenshots had matching dimensions and card content, with edge, background and shadow pixel differences. The pre-existing narrow shell overflow remains reproducible in both builds. The games fit inside the 390 px viewport. [Phone hero comparison](landing-hero-390-comparison.webp) · [Phone card comparison](landing-cards-390-comparison.webp)

Club passed all 348 application tests and the local TypeScript and Vite build. Vite reported its bundle-size warning.

## TLC closure

| Item | Status |
| --- | --- |
| TLC 1 | Closed in Round 3. Family Hub progress and child detail use the shared navy treatment. |
| TLC 3 | Closed in Round 3 for Family Overview. The fixed KEEP AS IS treatment on the kid banners retains the approved art crop. |
| TLC 4 | Closed in Round 3. Family Overview uses the navy card system through the bottom of the page. |
| TLC 2 | Closed in Round 4 under David's November 29 ruling. Both games freshly verified on navy. |

[Round 3 consistency evidence](../round3-r3-1/README.md)
