# Round 9 final pre-launch verification

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git`.

**Production is the public marketing site from `main` at `57b37be469569b909095172de0cd5bc392a755b8`. The site cannot take a payment.** The Netlify project lists deploy `6aa23a457443fc00089deafe` as current. The deploy API returned `state=ready`, `context=production`, `branch=main`, `commit_ref=57b37be469569b909095172de0cd5bc392a755b8`, `published_at=2026-09-10T05:04:17.495Z`, and `available_functions=[]`. [Published marketing deploy](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe)

## Opening rulings ancestry

The fetched opening PR #2 head was `ed055d728c6b6dfd663da86e07d19f35f9f581ad` and PR #3 head was `9aa30f46883c246e3e45f574a2faff54dadef01c`. For both heads, `git merge-base --is-ancestor` returned 1 for `37aa25f` and `4e6c73a`. Those exact commits record evidence. Earlier implementation commits and the actual file trees establish whether their rulings are present:

| Line | Locked returns | Navy games |
| --- | --- | --- |
| Club PR #2 at opening | `f1e6bea` is an ancestor (exit 0) and adds the root marketing copy. The three authenticated placements and the legacy mirror were missing from the opening code. | `c7d712c`, `810f9d6` and `dddf913` are all ancestors (exit 0). The opening browser rendered the navy games. |
| Store PR #3 at opening | `08ce75f` is an ancestor (exit 0) and supplies the standalone Store policy. `9aa30f4` supplies the root marketing copy. The legacy mirror was missing the locked paragraph. | The three Club implementation commits are absent (exit 1). This Store candidate does not build the Club or its games. |

[R9-1 checkout foundation](https://github.com/eaglevisiondigital/dustincourageous/blob/round9/r9-1/docs/launch/2026-11-29-round9-nmi-foundation.md) · [Round 8 placement patch](https://github.com/eaglevisiondigital/dustincourageous/commit/8472516c19dcc8c8bfab91e4c436b6defa67baa4)
