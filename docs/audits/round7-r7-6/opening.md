# R7-6 opening record

Repository `eaglevisiondigital/dustincourageous`, remote `https://github.com/eaglevisiondigital/dustincourageous.git`, worktree `/workspace/work/r7-6`.

The standalone Codex task transcript `6b0c7259` was unavailable in the workspace. I used the R6-1 team's own committed audit at `9ccef0f41898746529d8bd76cd14c3d3200e587a:docs/audits/round6-r6-1/README.md`. It records the R6-1 verification on the then-current heads, `4d19f1a` and `38591c0`, including review, receipt and static policy captures and four game captures. It reports “All eight synthetic products returned HTTP \`201\` then \`200\` on replay and the Club decline/failure fixtures returned \`402\` and \`503\`.” Both opened games reported the navy gradient `linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57))` on desktop and phone. Those are predecessor checks. Round 7 records its own executions separately.

At opening, GitHub reported PR #2 open, draft, unmerged, head `0ba9e43d8a450eb2eb6652d320f94db7c23bed47` from `handoff/02-club-merge-readiness` and base `build/adventure-club-app` at `29301138b40644a9f38973048834c656b497b1a9`. PR #3 was open, draft, unmerged, head `d44f29f45854418e9a706a7696d85b969cc641d6` from `work/dustin-store-preview` and base `main` at `57b37be469569b909095172de0cd5bc392a755b8`.

`git merge-base --is-ancestor <commit> <opening head>` returned the following statuses. Both named Round 3 commits carry evidence. The equivalent implementation commit statuses distinguish whether the applicable surfaces are in each tree.

| Commit | PR #2 | PR #3 |
| --- | ---: | ---: |
| `37aa25f` returns evidence | 1 | 1 |
| `4e6c73a` navy games evidence | 1 | 1 |
| `08ce75f` returns implementation | 1 | 0 |
| `c7d712c` games implementation | 0 | 1 |
| `810f9d6` game scope | 0 | 1 |
| `dddf913` game containment | 0 | 1 |

R6-1 identified four standalone Store insertions on PR #3 and their absence on PR #2, whose authenticated Family Store is a separate route. The equivalent navy game implementation applies to PR #2. PR #3 has no Club app tree. The public marketing shipping and returns page is a separate route from the standalone Store preview policy page.
