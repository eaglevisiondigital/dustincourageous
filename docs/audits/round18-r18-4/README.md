Working repository `eaglevisiondigital/dustincourageous`, remote `https://github.com/eaglevisiondigital/dustincourageous.git`, branch `r18-4`.

# R18-4 Club merge hold

**STEP ONE, THE ENGINEER WALKTHROUGH PASS.** The Club candidate on the PR #2 line stands walked end to end by the engineer (the Club test package executed in full on the final candidate head, every step PASS with its evidence, the Club authenticated placements passing, the Club restore standing, Family Settings showing the three ruled paid tiers at their ruled prices, the full checks passing on the final head, the Netlify preserve-production configuration verified), so the candidate stands DAVID-TEST-READY with nothing engineer-side standing in front of David's own pass.

**STEP TWO, DAVID'S SIGNED-IN ACCEPTANCE.** David signs in himself and runs his own test pass on the PR #2 candidate as the package directs, and accepts it. The merge then executes only on David's separate merge approval word, given after his acceptance stands complete. The merge stays HELD until BOTH steps stand complete, and this round executes neither David's acceptance nor the merge.

## Step One's current state

This handoff initially read the committed owning record while R18-1 was establishing the foundation. R18-1 independently confirmed the same scope and heads. The separate Round 17 task-final text is NOT ESTABLISHED because the automatic review rejected opening the private task page from this repository context. The following evidence is attributed to the verified committed R17-4 record at `4d47e126de6df60f2c0a93f63bbaed18cab6dbd3`. [R17-4 committed record][r17-4] · [R18-1 foundation][r18-1]

R17-4 closed **“STEP ONE, THE ENGINEER WALKTHROUGH PASS — ENGINEER, DAVID-TEST-READY on exact PR #2 candidate `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2`.”** The next sentence records “The Club candidate on the PR #2 line stands walked end to end by the engineer through the package's exact-checkout route in the documented fixture scope.” R17-4 also quotes “The engineering browser walkthrough used synthetic Auth, PIN, and household responses backed by no hosted account.” [R17-4 committed record][r17-4]

| Item | Quoted R17-4 result from `git show 4d47e12:docs/audits/round17-r17-4/README.md` |
| --- | --- |
| Local fallback | **PASS.** “exact local preview HTTP 200.” |
| Sign-in, choose Sally, lock and unlock | **PASS.** “PASS synthetic adult sign-in; Walker Family loaded”, “PASS Sally View Adventure, then Lock Kid View” and “PASS locked Kid View and synthetic PIN unlock restored Family Hub.” |
| Adventure Home | **PASS.** “Sally, QA Comet and QA Nova each displayed personalized headings on the shared template and reached each document scroll limit.” |
| Bible Basecamp | **PASS.** “For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind.” “Memory, Devotionals, Who I Am and Prayer reached their limits.” |
| My Books | **PASS.** “PASS seven Book Adventure steps.” “A separate synthetic two-page digital reader opened, decoded, advanced, saved each position, displayed its page text and closed at all four widths.” |
| Activities Center | **PASS.** “Scripture Scramble, Puzzle, Courage Missions, Coloring and the digital coloring studio opened.” |
| Scripture Scramble | **PASS.** “PASS Scripture Scramble tile, hint and verse; theme linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57)).” |
| Picture Puzzle | **PASS.** “PASS Picture Puzzle 40 pieces; selected 2 pieces to swap; theme linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57)).” |
| Trophy Room | **PASS.** “Selected-child Trophy Room reached each measured document limit.” |
| Family Hub | **PASS.** “Overview, child detail, Family, Groups, Events, Store, Settings, checkout return and the exact locked policy checked in each authenticated placement.” “PASS Club checkout is disabled Checkout coming soon.” |
| Club authenticated placements | **PASS in the fixture.** “Local signed-in fixture confirmed exact returns copy in populated cart, canceled checkout return and Orders & fulfillment. `Checkout coming soon` was disabled.” |
| Family Settings and public signup | **PASS.** “Child $9.99 / month”, “Family $19.99 / month”, “Ministry or homeschool $49.00 / month” and “Paid enrollment is not open yet. Offered by Dustin Courageous LLC, DBA Dustin Courageous.” |
| Full checks | **PASS.** “ℹ tests 348”, “ℹ pass 348”, “ℹ fail 0”, “ℹ skipped 0”, “✓ built in 1.00s” and “Edge Function syntax exit 0”. |
| Restore re-run | **PASS.** “PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification” and “PASS: 94 Auth/PostgREST checks; synthetic data remains only in disposable container for teardown”. Stage exits `RESTORE=0`, `AUTH_POSTGREST=0`, `VERIFY=0`, `STOP=0`. |
| Netlify preserve-production configuration | **PASS.** “Normal production builds skip and build hooks that bypass the ignore guard stop before building Club assets. Deploy-preview and branch-deploy retain the Club build and 200 SPA rewrite.” |

[Round 17 owning record][r17-4] · [Round 16 exact-head walkthrough, screenshots, app checks and restore transcripts][r16-3]

The committed record states “There is no outstanding engineer-side Club walkthrough gate before DAVID-TEST-READY in the committed R16 closing record.” R18-1 found no conflict with this scope. The hosted preview route and signed-in acceptance remain Step Two items owned by DAVID. [R17-4 committed record][r17-4]

## GitHub read-back

GitHub connector `get_pr_info` returned these excerpts at this handoff's verification. `gh pr view` returned `Post "https://api.github.com/graphql": Forbidden` on both PRs (exit 1), and the repository connector supplied the requested metadata. [Draft PR #2][club-pr] · [Draft PR #3][store-pr]

```json
{"number":2,"state":"open","draft":true,"merged":false,"mergeable":true,"head":"handoff/02-club-merge-readiness","head_sha":"ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2","base":"build/adventure-club-app","base_sha":"29301138b40644a9f38973048834c656b497b1a9","merged_at":null}
{"number":3,"state":"open","draft":true,"merged":false,"mergeable":true,"head":"work/dustin-store-preview","head_sha":"e880e9da5fc385eea378bc6c108d10d1fad89d20","base":"main","base_sha":"57b37be469569b909095172de0cd5bc392a755b8","merged_at":null}
```

`git ls-remote origin refs/heads/main refs/heads/build/adventure-club-app refs/heads/r17-4 refs/pull/2/head refs/pull/3/head` returned:

```text
29301138b40644a9f38973048834c656b497b1a9	refs/heads/build/adventure-club-app
57b37be469569b909095172de0cd5bc392a755b8	refs/heads/main
4d47e126de6df60f2c0a93f63bbaed18cab6dbd3	refs/heads/r17-4
ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2	refs/pull/2/head
e880e9da5fc385eea378bc6c108d10d1fad89d20	refs/pull/3/head
```

Both PRs matched the Round 15 finish SHAs supplied by the charter and R18-1's opening read-back. The Club base and `main` matched R18-1's opening. The Round 17 record separately shows both PRs OPEN, DRAFT and unmerged at those exact heads. [R18-1 foundation][r18-1] · [R17-4 committed record][r17-4]

GitHub connector `get_commit_combined_status`, `fetch_commit_workflow_runs`, and `fetch_workflow_run_jobs` returned these excerpts for the exact heads:

| Ref | Combined status entries | PR-triggered workflow checks |
| --- | --- | --- |
| PR #2 | `{"statuses":[]}` | `{"id":46481667495,"name":"Adventure Club CI","status":"completed","conclusion":"success"}`. Jobs `{"id":142070347869,"name":"build","status":"completed","conclusion":"success"}` and `{"id":142070347139,"name":"recovery","status":"completed","conclusion":"success"}`. |
| PR #3 | `{"context":"netlify/dustincourageous/deploy-preview","state":"success","target_url":"https://deploy-preview-3--dustincourageous.netlify.app/store-preview/"}` | `{"id":46482324659,"name":"Store Preview Evidence","status":"completed","conclusion":"success"}`. Job `{"id":142072656264,"name":"synthetic-checkout","status":"completed","conclusion":"success"}`. |
| `build/adventure-club-app` | `{"context":"netlify/dustincourageous/deploy-preview","state":"success","target_url":"https://app.netlify.com/projects/dustincourageous/deploys/6b09935c670f4d798c5c6c83"}` | `{"workflow_runs":[]}` from the PR-triggered run lookup. |

[Club CI][club-ci] · [Store evidence workflow][store-ci] · [Club base status][club-base-status]

## Exact David-test package and route

`git show ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2:docs/audits/round6-r6-2/DAVID_TEST.md` returned the full package beginning “# David’s Adventure Club test” and “Use the Walker Family QA household and Sally’s profile with your existing adult account. Test on desktop and a phone and use the games in practice mode.” It directs David to verify the deployment SHA before sign-in or use the exact checkout, then run the adult sign-in, Kid View and Family PIN route, eight surface checks, and the Membership & Settings, Store cart and Orders & fulfillment checks. Its final instruction says “Give the merge word separately after you’ve reviewed the notes.” [Full package at exact candidate][package]

```text
$ git log -1 --format=%H ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2 -- docs/audits/round6-r6-2/DAVID_TEST.md
0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3
$ git rev-parse ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2:docs/audits/round6-r6-2/DAVID_TEST.md
c5fd14265a9f372db9c57f25caffaba25b2ef92a
$ git show ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2:docs/audits/round6-r6-2/DAVID_TEST.md | sha256sum
ca45430595337d301280be0d871410b6fe1eb5a52cdbf14d18d3a6160fb44e7b  -
```

The path-changing SHA, blob SHA, and digest all matched R17-4. `curl -sS -o /dev/null --max-time 12 -w 'PR #2 preview GET: HTTP %{http_code}\n' https://deploy-preview-2--dustincourageous.netlify.app/` exited 56:

```text
curl: (56) CONNECT tunnel failed, response 403
PR #2 preview GET: HTTP 000
```

**DIAGNOSED-AND-OWNED, DAVID.** The executor proxy declined the HTTPS connection to that preview. GitHub reported no combined status entry for the exact PR #2 head. Use the hosted route only if David's signed-in browser opens it and the shown deploy SHA matches `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2`. Otherwise use the exact-checkout route in the package with his approved QA frontend configuration and record the tested URL and SHA. [Acceptance package][package]

A fresh transport check extracted `club-app` with `git archive ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2 club-app`, installed locked dependencies with `npm ci --ignore-scripts --no-audit --no-fund --fetch-retries=0` (`added 37 packages in 2s`), started `./node_modules/.bin/vite --host 127.0.0.1 --port 55874 --strictPort`, and asserted HTTP 200 and `id="root"` in the loopback entry document with Node `fetch`. The Vite process was stopped. This check covered transport and the entry document.

```text
PASS exact local fallback HTTP 200; Club root element present in the entry document.
VITE v8.3.0  ready in 246 ms
➜  Local:   http://127.0.0.1:55874/
```

## Netlify production safeguards

R18-4 installed `@netlify/config@25.7.0` with `npm install --ignore-scripts --no-audit --no-fund --fetch-retries=0 --cache /workspace/work/r18-4-resolver-cache --prefix /workspace/work/r18-4-resolver @netlify/config@25.7.0` (`added 86 packages in 4s`). The committed R17-4 verifier loaded exact candidate and `main` configs and ran both production guard commands in Bash. [Verifier](../round17-r17-4/verify-netlify.mjs) · [Fresh full output](netlify.log)

```sh
node docs/audits/round17-r17-4/verify-netlify.mjs /workspace/work/r18-4-resolver/node_modules/@netlify/config/lib/main.js ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2 57b37be469569b909095172de0cd5bc392a755b8
```

```text
{"directory":"club-auto","context":"production","configPath":"club-app/netlify.toml","publish":"club-app/dist","command":"exit 1","spa":true,"ignore":"exit 0","guardExit":[0,1]}
{"directory":"club-root-fallback","context":"production","configPath":"netlify.toml","publish":"club-app/dist","command":"exit 1","spa":true,"ignore":"exit 0","guardExit":[0,1]}
{"directory":"marketing","context":"production","configPath":"netlify.toml","publish":".","command":"node scripts/social-preview.cjs"}
PASS both Club production discovery paths preserve the marketing deploy; preview/branch retain Club SPA; main publishes marketing root.
```

Netlify `get_projects` filtered by `dustincourageous` reported `{"state":"current","currentDeploy":{"id":"6aa23a457443fc00089deafe","state":"ready"}}`. Netlify `get_deploy` for that ID returned `{"id":"6aa23a457443fc00089deafe","state":"ready","context":"production","branch":"main","commit_ref":"57b37be469569b909095172de0cd5bc392a755b8","published_at":"2026-09-10T05:04:17.495Z","available_functions":[]}`. Production still serves the marketing site. [Netlify production record][production]

## Closing record

**STEP ONE, THE ENGINEER WALKTHROUGH PASS — ENGINEER, DAVID-TEST-READY** at `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2`. The Club candidate on the PR #2 line stands walked end to end by the engineer in the documented exact-checkout fixture. Every package step passed in the owning record, authenticated placements passed in the fixture, the Club restore passed, Family Settings showed the three ruled paid tiers at their ruled prices, and the full checks passed on the final head. R18-4 re-verified the exact package and Netlify preserve-production configuration. [Owning walkthrough record][r17-4] · [Acceptance package][package] · [Resolver output](netlify.log)

**STEP TWO, DAVID'S SIGNED-IN ACCEPTANCE — DAVID, OPEN.** David signs in himself and runs his own test pass on the PR #2 candidate as the package directs, and accepts it. The merge then executes only on David's separate merge approval word, given after his acceptance stands complete. [Acceptance package][package]

**HOLD.** The merge stays HELD until the engineer walkthrough pass stands complete and David's signed-in acceptance stands complete and David gives his separate merge word. Both PRs remain open drafts at the verified heads. No merge, ready-for-review transition, or production publication was executed. [PR #2][club-pr] · [PR #3][store-pr] · [Production deploy][production]

[r17-4]: https://github.com/eaglevisiondigital/dustincourageous/blob/4d47e126de6df60f2c0a93f63bbaed18cab6dbd3/docs/audits/round17-r17-4/README.md
[r18-1]: https://github.com/eaglevisiondigital/dustincourageous/tree/r18-1
[r16-3]: https://github.com/eaglevisiondigital/dustincourageous/tree/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3
[club-pr]: https://github.com/eaglevisiondigital/dustincourageous/pull/2
[store-pr]: https://github.com/eaglevisiondigital/dustincourageous/pull/3
[club-ci]: https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46481667495
[store-ci]: https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46482324659
[club-base-status]: https://app.netlify.com/projects/dustincourageous/deploys/6b09935c670f4d798c5c6c83
[package]: https://github.com/eaglevisiondigital/dustincourageous/blob/ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2/docs/audits/round6-r6-2/DAVID_TEST.md
[production]: https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe
