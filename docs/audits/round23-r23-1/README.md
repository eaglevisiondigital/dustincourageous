Repository `eaglevisiondigital/dustincourageous`, remote `https://github.com/eaglevisiondigital/dustincourageous.git`, branch `codex/r23-1` from `main` at `57b37be469569b909095172de0cd5bc392a755b8`.

# R23-1 merge verification

**NOT EXECUTED.** PR #2's GitHub base is `build/adventure-club-app`. The handoff requires the merge into the PR base and verification of that same merge on `main`. R22-1 and R22-4 both document the existing base. PR #1 is the separate draft with `main` as its base. DT owns reconciliation of the required destination with David. Both PRs keep their existing targets and states. The base for the other Round 23 handoffs is `main` at `57b37be469569b909095172de0cd5bc392a755b8`.

## Round 22 source records

The following committed sources establish the Round 22 handoffs. The original standalone private task-final wording and any task-final-only items are **NOT ESTABLISHED**. Round 22's foundation records the transcript-access chain and its use of the earlier committed records and the supplied finish excerpt. The transcript provenance gap remains with DT.

| GitHub branch and exact head | Established source |
| --- | --- |
| `r22-1` `13a46c7edc94098e968071bb81f58d634e4f660b` | [Foundation and transcript-access chain](https://github.com/eaglevisiondigital/dustincourageous/blob/13a46c7edc94098e968071bb81f58d634e4f660b/docs/launch/2026-11-30-round22-foundation.md) |
| `r22-2` `fff09476fb650aab09ca670db58df37871453a6c` | [Engineer gate closing table and landing evidence](https://github.com/eaglevisiondigital/dustincourageous/blob/fff09476fb650aab09ca670db58df37871453a6c/docs/audits/round22-r22-2/README.md) |
| `r22-3` `372b0ea7196b31d88615ba5e7f5f753f546f6d22` | [Activation execution](https://github.com/eaglevisiondigital/dustincourageous/blob/372b0ea7196b31d88615ba5e7f5f753f546f6d22/docs/launch/2026-11-30-round22-nmi-activation.md) · [Landing record](https://github.com/eaglevisiondigital/dustincourageous/blob/372b0ea7196b31d88615ba5e7f5f753f546f6d22/docs/audits/round22-r22-3/landing.log) · [Carried input pack](https://github.com/eaglevisiondigital/dustincourageous/blob/372b0ea7196b31d88615ba5e7f5f753f546f6d22/docs/launch/2026-11-30-round22-activation-input-pack.md) |
| `r22-4` `850cf5e65ee9acb57aecc28134aab5b794ec2bb6` | [Per-surface Club record and merge statement](https://github.com/eaglevisiondigital/dustincourageous/blob/850cf5e65ee9acb57aecc28134aab5b794ec2bb6/docs/audits/round22-r22-4/README.md) |
| `r22-5` `bc7c7bf2cadc9c485c815b94ee67464a48382446` | [72-gate inventory and complete David list](https://github.com/eaglevisiondigital/dustincourageous/blob/bc7c7bf2cadc9c485c815b94ee67464a48382446/docs/launch/2026-11-30-round22-launch-gate-inventory.md) |

`git ls-remote --symref origin HEAD refs/heads/main 'refs/heads/r22-*' 'refs/heads/codex/r22-*' 'refs/pull/*/head'` resolved all five `r22-*` SHAs above and returned zero `codex/r22-*` refs. The committed R22-5 read-back predates its own commit and its exact head above is resolved directly. The GitHub all-state pull request list returned PR #3 from `work/dustin-store-preview`, PR #2 from `handoff/02-club-merge-readiness`, and PR #1 from `build/adventure-club-app`. No PR stands on one of the five Round 22 branches. `git merge-base --is-ancestor <head> origin/main` returned exit `1` for each of the six named `round12/r12-*` refs, and no stopped-round branch was used as a source.

The Round 22 inventory script was rerun against the committed Round 21 and Round 22 inventories.

```text
Round 21 reconciled baseline: 29 READY / 43 NOT READY, of 72. NOT READY: 12 ENGINEER / 23 DAVID / 8 MERCHANT SIDE.
Round 22: 34 READY / 38 NOT READY, of 72. NOT READY: 7 ENGINEER / 23 DAVID / 8 MERCHANT SIDE.
Changed gate: Gift Box shipping and handling rate. NOT READY (ENGINEER) -> READY (ENGINEER).
Changed gate: Draft Store multi-book priority hold. NOT READY (ENGINEER) -> READY (ENGINEER).
Changed gate: Draft Store standalone pricing and pending-rate labels. NOT READY (ENGINEER) -> READY (ENGINEER).
Changed gate: Draft Store marketing homepage containment. NOT READY (ENGINEER) -> READY (ENGINEER).
Changed gate: Reviewed guard landing on draft PR #3. NOT READY (ENGINEER) -> READY (ENGINEER).
0 added, 0 dropped, 5 verdict changes, 0 owner changes, 0 ownerless, 72 cited dispositions.
All 38 NOT READY gates appear once under their assigned owner in the closing statement.
```

The R22-3 execution opened `FORM AWAITING`. The authorized NMI sandbox account, approved payment scenarios, linked-renewal test method, and merchant account and VAR are **NOT ARRIVED** in the available records. The independent linked order and subscription record awaits an authorized first charge. The Book One ASIN/Amazon listing URL, edition-specific KDP Bookshelf screenshots, and 100-copy order/shipment evidence are also **NOT ARRIVED** in the available records. The physical count in the [canonical checkpoint](https://github.com/eaglevisiondigital/dustincourageous/blob/41448a4257ec6515f2d4c721b769134fa607720f/docs/launch/2026-11-29-round7-book-one-checkpoint.md) reads “Blank pending David’s actual receipt count” in the foundation’s field-by-field disposition. David supplies evidence and confirms the count. ENGINEER reconciles and enters the evidence in that checkpoint. The Round 23 intake exposed one document and zero of the 28 named Q1 previews. David’s separate shield-defect screenshot was also unavailable in this intake.

## GitHub merge decision evidence

1. GitHub REST `GET /pulls/2` returned `number: 2`, `state: "open"`, `draft: true`, `merged: false`, head `handoff/02-club-merge-readiness` at `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2`, base `build/adventure-club-app` at `29301138b40644a9f38973048834c656b497b1a9`.
2. GitHub REST `GET /commits/<head>/check-runs` returned `total_count: 2`, `build: completed/success`, and `recovery: completed/success`. The separate legacy `GET /commits/<head>/status` returned `state: "pending", statuses: []`. No individual legacy status context was present. [Build](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46481667495/job/142070347869) · [Recovery](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46481667495/job/142070347139)
3. GitHub REST `GET /pulls/2` returned `mergeable: true, mergeable_state: "clean"` for its existing build-branch base.
4. GitHub REST `GET /branches/main` returned `name: "main", commit.sha: "57b37be469569b909095172de0cd5bc392a755b8"`. `git merge-base --is-ancestor origin/handoff/02-club-merge-readiness origin/main` exited `1`. `git ls-tree --name-only origin/main club-app/ supabase/` returned no paths.
5. The Round 23 authorization records David's Club test pass at 01:55 CST on December 1, 2026. His sole exception was the kids-page shield background tracked separately. David separately said “Club test passed, merge PR #2” at 01:56 CST.

The base mismatch stopped the merge before any GitHub mutation to the PRs. GitHub's all-state pull request list returned PR #3 open, draft, `merged_at: null`, at `512be6123f688b9cb82915f9d20aeadec6311198` into `main`. [PR #2](https://github.com/eaglevisiondigital/dustincourageous/pull/2) · [PR #3](https://github.com/eaglevisiondigital/dustincourageous/pull/3) · [PR #1](https://github.com/eaglevisiondigital/dustincourageous/pull/1)

Netlify's current production deploy read-back returned `id: "6aa23a457443fc00089deafe", context: "production", state: "ready", branch: "main", commit_ref: "57b37be469569b909095172de0cd5bc392a755b8", available_functions: []`. The deployed revision is the marketing source. Public HTTP route checks from this workspace returned `curl: (56) CONNECT tunnel failed, response 403`, so production Club route reachability is a named observation gap, owned by DT. **The site cannot take a payment.** [Netlify deploy](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe)
