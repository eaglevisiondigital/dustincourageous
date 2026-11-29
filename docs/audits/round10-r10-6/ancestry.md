# Round 10 opening rulings ancestry

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git`.

GitHub returned PR #2 open, draft and unmerged at `f619343c2f549a25a985ccbdf57ae79e1b4b132c` and PR #3 open, draft and unmerged at `9aa30f46883c246e3e45f574a2faff54dadef01c`. Main was `57b37be469569b909095172de0cd5bc392a755b8`.

| Opening line | Returns | Navy games |
| --- | --- | --- |
| PR #2 Club | `git merge-base --is-ancestor 37aa25f` exit 1. Root copy implementation `f1e6bea` and three-placements plus legacy mirror implementation `9389ba6` each exit 0. | Exact evidence commit `4e6c73a` exit 1. Actual implementation commits `c7d712c`, `810f9d6`, `dddf913` each exit 0. |
| PR #3 Store | `37aa25f` exit 1. Store implementation `08ce75f` exit 0. Root copy present on head `9aa30f4`. Legacy copy still reads “Shipping and return details will be published before direct website orders open. Until then, book purchases may be fulfilled through third-party retailers or publishing platforms under their applicable shipping and return policies.” | `4e6c73a`, `c7d712c`, `810f9d6`, `dddf913` each exit 1. Standalone Store tree has no Club game files. |
