# Round 4 Store preview and checkout reconciliation

The working repository is `eaglevisiondigital/dustincourageous` at `https://github.com/eaglevisiondigital/dustincourageous.git`. The Store handoff branch is `round4/r4-3-store`, based on draft PR #3 at `e6c9569abfee04c3b3f55f08ee334cc63dbeecd7`.

## Shared Store and checkout record

PR #3 and the Round 3 checkout branch shared ancestor `5008071`. `git log --left-right e6c9569...52fc47f` placed both fixes on the checkout side. The Store base had neither the synthetic payment module that calculates the partial mixed quote nor the NMI adapter that encodes its amount.

| Source commit on checkout line | Store handoff commit | Scope |
| --- | --- | --- |
| `dcd9484` | `295eb3b` | Gated checkout lifecycle and adapter prerequisite |
| `3654710` | `b7cd056` | Synthetic checkout UI prerequisite and verification |
| `9e4a339` | `8ccd052` | Mixed-cart calculation includes known shipping even on a partial quote |
| `4c23c6f` | `7e5c4b9` | NMI amount encoded as a JSON number, including recurring transport tests |
| `b34f4f4` | `5bc2a92` | Token-only hosted-fields boundary from the same checkout line |
| `dfa22e5` | `08ce75f` | Round 3 follow-up for locked returns across checkout, policy page and confirmation |

The checkout line `origin/round3/r3-4-nmi-checkout` at `37aa25f` contains `52fc47f` and all six source commits. The Store runtime and build paths are byte-identical to that checkout revision after the cherry-picks, verified with `git diff --exit-code 37aa25f 08ce75f -- scripts/store-functions scripts/store-preview scripts/build-store-preview.cjs`. R4-4 owns any later payment-path changes and the activation gate.

## Gated purchase walkthroughs

Chromium drove the Deploy Preview build at code revision `08ce75f` through catalog, cart, review, order creation, and the disabled Pay action. The local test server used the real Store request handler with an in-memory order store. Every row verified the footer and recorded merchant as Dustin Courageous LLC, DBA Dustin Courageous. Each order returned HTTP 201, replayed with HTTP 200, recorded zero actual charge and disabled fulfillment, and contained the locked returns text.

| Product type | Variant evidence | Shipping shown |
| --- | --- | --- |
| Book | Paperback `BOOK1-PB`, hardcover `BOOK1-HC` | $7.99 standard for one paperback and $14.99 priority for one hardcover |
| Gift box | `GIFT-BOX` | Pending approval, named dedicated field unset |
| Club tier | `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` | No shipping, each tier recorded with a monthly interval |
| T-shirt | `SHIRT-KIDS`, `SHIRT-ADULT` | Pending approval with the optional T-shirt shipping configuration unset in this walkthrough |

The [walkthrough index](evidence/round4-store/walkthrough-index.json) lists each synthetic record and links by filename to its review and payment-gate screenshots. The [unit test output](evidence/round4-store/unit-tests.txt) records all 27 passing tests, including the mixed quote and recurring JSON amount assertions.

## Shipping and Amazon configuration

Standard book shipping is $7.99 per book. The priority quote was verified at $14.99 for one book. A mixed cart keeps configured book shipping in its known subtotal and tracks each unresolved shipping component independently. A mixed quote with unresolved components remains pending. The separate `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` field is visibly pending in the Store and was null in the API. The Book One Amazon link target in `#book-one` remains an empty slot awaiting David's Q2 evidence.
