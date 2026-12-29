# Verified build state

## December 28 evening follow-up

DT graded draft #17 PARTIAL. The [Book Two preview](https://deploy-preview-17--dustincourageous.netlify.app/store-preview/#book-two) now lists the $11.99 paperback beside the $16.99 and $24.99 Book One formats. [Preview checks](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/52440029165/job/162220527089) verified all three prices. The $9.95 Club checkout stopped locally before reaching Eagle Vision Payments. There is no merchant receipt or paid member access proof. See the [two follow-up results](docs/launch-dec28/README.md#december-28-evening-follow-up).

## December 28 web launch verification

[PR #16](https://github.com/eaglevisiondigital/dustincourageous/pull/16) passed its public access and pricing scope. Netlify and the published revision agree on `28a84f9c3ba823cc66fd98bd82e3453b53c9eabc`. The four public coloring sheets passed all 1,223 targets. Paid enrollment is closed. [Draft #17](https://github.com/eaglevisiondigital/dustincourageous/pull/17) adds isolated parent, checkout, reader and church workflows. The [ten-item record](docs/launch-dec28/README.md) lists evidence, limitations and the approvals still needed. No hosted schema or provider was changed.

## December 22 web launch work

The combined build keeps the public site at /, serves the Club at /club/ and routes /join, invite and admin entry to the same React app. The reader and payment previews remain isolated. The approved coloring engine and all four original sheets come from the merged reader work.

The monthly plan catalog is shared by the site, Club, preview checkout and reader. The two family rows also set the church add-on bands. A new build picks up data changes. A church covering eight kids pays the base plus two full seven-kid bands. No charge or enrollment is made by the calculator.

The dedicated database contains seven launch drafts and four monthly listing drafts. Existing review requirements still apply. Do not process these as one-time products. No provider activation, new household access rights, production reader device limit, private editions, verified code batch, signed-in walk or NMI receipt is claimed. The unapproved church link and plan migration is kept out of the migration path for review. See docs/launch-dec22.

## December 1 Round 28 Adventure Home shields

[Round 28 shield evidence](docs/audits/round28-r28-2/README.md) records the
three original Faith, Courage and Victory shields with transparent
backgrounds on isolated candidate `8c8fb40b234d243f2a1ff3cbde8d5dd9abf2e86b`.
The desktop and mobile previews verified the shared template and unchanged
pixels outside the shield region. All 348 Club tests, the Vite build and
the Edge syntax check passed. Integration into the shared Club build is pending.

## November 29 Round 9 Club candidate

[Round 9 Club and Store evidence](docs/audits/round9-r9-2/README.md) records
the locked returns policy across the populated Club cart, checkout return
and order history. The app suite passed 348 checks, and the isolated restore
passed 14 SQL suites and 94 Auth/PostgREST checks. Chromium observed no
document overflow at 320, 390 or 430 px. The three Family Settings tiers match
the Store's shared catalog. David's signed-in review and merge decision
remain open. Production serves the marketing deploy from main `57b37be`.

## November 29 Round 7 Club candidate

[Round 7 Club evidence](docs/audits/round7-r7-3/README.md) records the shared
mobile overflow fix and the committed David test brief. Browser coverage spans
320, 390 and 430 px phones and a 1440 px desktop. Production stays on the
marketing deploy at main `57b37be`.

## November 29 Round 6 Club candidate

[Round 6 evidence and David’s test brief](docs/audits/round6-r6-2/README.md)
use draft PR #2 runtime `4d19f1a7bc8cc38b32769c490a2d8aad0eb91d5a`.
The locked build and Edge syntax check passed, with all 348 application tests
passing. Isolated recovery passed 14 SQL suites, concurrency, 94 Auth/PostgREST
checks and post-fixture catalog verification. Both Club Netlify configurations skip normal production builds and fail
before building Club assets on a hook bypass. Netlify still identifies production
as the ready marketing deploy on main `57b37be`. The known PR #1 preview is
older than the candidate. The brief includes an exact local PR checkout.

R6-1 verified both opened practice games on navy. R6-5 reproduced document
overflow at 390px on this runtime and carried the correction on its dedicated
branch. David’s signed-in desktop and phone acceptance and his merge decision
remain pending. No Club production deploy or merge occurred.

## October 15 locked visual rollout: Activities Center implementation

The exact founder-approved Adventure Home / Activities Center / Family Hub screenshots remain the ONLY authorized visual contracts. Following the verified Adventure Home first implementation, the Activities Center's four illustrated functioning activity cards, approved source-art crops and activity selection state were implemented on `build/adventure-club-app`.

Verified at `8537f51763134b880c9b2b76d849e576e37fdc55`: 331 application tests, full isolated Supabase recovery, unchanged kid/household security and Netlify preview ready. 6/20/40-piece puzzles and Scripture Scramble Easy/Medium/Hard are connected to real playable controls; published activities retain existing protected completion. Exact desktop/mobile screenshot comparison and founder acceptance of the *working interface* are still pending. Family Hub exact-skin rollout is next. No `main` merge, payment launch, or digital-book publication.

## Relationship-aware Parent / Guardian terminology

Verified code checkpoint: `cc26d9b789f825a28dac3779c3008dca86408823`.
The adult account's saved `family_relationship` now drives user-facing family
terminology across onboarding, PIN setup/unlock, approvals, privacy, rewards,
digital books, activities, challenge submission and family settings. Parent
accounts see Parent/parent wording; Guardian accounts see Guardian/guardian.
Before selection, signup may use Parent or Guardian. Multi-family staff/admin
copy uses neutral family/adult terminology.

This remains presentation-only: existing database roles, RPC names, internal
guardian/parent identifiers and authorization logic are unchanged. Changing the
relationship in Adult Account settings updates Auth metadata and the existing
same-user `USER_UPDATED` session path refreshes visible wording without replacing
the family workspace.

Regression coverage adds three family-display vocabulary tests; application test
count is now 299. Typecheck/build, regression tests, Edge syntax checks and the
full isolated recovery/Auth/PostgREST CI passed. Netlify reported the deploy
preview ready for the tested commit. No schema, RLS, payment/provider, content,
main-branch or production-data change is part of this UX batch.

## Completed provider-handoff repair

Starting at `29b3d29`, tested implementation `fabf9b1` is deployed to the dedicated
Dustin project: migration `20260927030254_secure_checkout_provider_handoff.sql`
and commerce-checkout Edge version 4 (JWT verification enabled, source byte-exact).
Verified: 50 new actual-role checks, independent claim/finalization/expiry
contention, 14 SQL suites, 94 real local Auth/PostgREST checks, 296 app tests,
production build, Edge syntax, fresh native and full Supabase CI recovery.
[Implementation CI](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/36290092180).
Live metadata matches the tested baseline: 121 tables, 219 functions; all existing
table/function/default ACLs and RLS policies are preserved. Private schema USAGE
is added only for the service receipt helper. Live/root migration counts are 43/27
with three exact forward records and 40 immutable historical records.

The fresh-owned-session handoff defect is fixed. Durable claim -> service receipt
-> guarded finalization prevents repeated external dispatch; uncertain outcomes
require reconciliation. Provider configuration and paid checkout stay disabled.
No real payment, production fixture or main change occurred. Chat review should
authorize Work-led signed-in/browser/device acceptance through the safe pre-provider
boundary. See [handoff report](docs/audits/2026-09-26-provider-handoff-repair.md).

**Hosted leaked-password protection is enabled**, attributed to September 26,
2026 Work verification supplied by PRIMARY CHAT. Its advisor warning cleared.
No Auth setting is changed here. The supabase_admin default-ACL support question
remains pending with Supabase Support and does not block this package or Work
acceptance. Earlier disabled/unverified descriptions below are historical.


## Historical checkpoint: completed checkout creation repair

Starting at `bbd0b13`, tested implementation `22d9394` repairs checkout creation.
Migration `20260927022208_secure_checkout_order_creation.sql` is applied to
`vrixketvinzhsfwwcqiu`. Full live metadata equals the isolated/CI-tested baseline;
every pre-existing ACL/default/policy and all other function definitions are
unchanged. One guarded private helper is added; 214 functions are now captured.

Verified: 42 new checkout checks, ten retained payment-lock checks, 13 SQL suites,
PIN and product/variant checkout concurrency, 75 real Auth/PostgREST checks,
282 app tests, production build and all ten Edge syntax checks. Fresh native and
Supabase CI restoration pass. [Implementation CI](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/36288178737).
The 40 historical records and earlier ACL forward are unchanged; live/root counts
are 42/26, with two exact forward records and the original 12 timestamp mismatches.

See [checkout repair report](docs/audits/2026-09-26-checkout-repair.md).
**Checkout creation is repaired; paid checkout remains unavailable.** The separate
provider-handoff invoker/write-policy defect requires a Chat-scoped follow-up
before provider integration. No provider activation, real charge, Edge deployment,
production fixture or main merge occurred. Platform-default and Auth configuration
actions from the preceding package remain unresolved and unchanged by this work.

## Completed preceding baseline

Updated September 26, 2026 (Chicago) after the approved least-privilege package.
Starting checkpoint `60e151c`; tested implementation `8ec568f`; live forward
migration `20260927013941_dependency_aware_client_privileges.sql`.
[Current hardening report](docs/audits/2026-09-26-privilege-hardening.md) records the
verified changes and remaining actions. **Database ACL hardening is deployed;
platform-owner defaults and hosted leaked-password protection remain unresolved.**
The earlier [security repair](docs/audits/2026-09-26-security-repair.md) and
[recovery](docs/audits/2026-09-26-recovery.md) are completed historical packages.
Do not rebuild them.

## Identity and history

- Repository: https://github.com/eaglevisiondigital/dustincourageous
- Development branch: build/adventure-club-app. Main remains 57b37be469569b909095172de0cd5bc392a755b8; this package does not merge or promote development.
- Supabase: Dustin Courageous Adventure Club, vrixketvinzhsfwwcqiu, PostgreSQL 17.6.1.166.
- Earlier checkpoints: 89e8416; audited application 80565df; baseline documentation 786a89a.
- Prior preview: https://deploy-preview-1--dustincourageous.netlify.app . Its current artifact and signed-in behavior were not reverified by this package.

## Implemented inventory

| System | Verified implementation | Remaining acceptance or dependency |
| --- | --- | --- |
| Adult authentication | Signup/sign-in, confirmation/resend, recovery, stable refresh, account contact editing/export | Real email-link/session/device walkthrough |
| Family/children | Household onboarding/consent, child profiles, invitations, privacy controls; repaired persistent guardian PIN lockout and revocation | Signed-in/device acceptance |
| Adventure Club | Adventures, challenges/steps, participation, assignments, Family Faith, history, parent approvals, XP/badges/streaks/rewards | Broader signed-in and concurrency acceptance; actual-role guardian approve/return now pass |
| Digital Book 1 | Bookshelf, protected reader, Read together, per-child resume, private manifests/images, admin preparation/review, privacy exports | No prepared manifest at baseline; corrected artwork/text/order, human approval and Storage HTTP/device acceptance |
| Book Companion | Steps/progress and completion; repaired real XP/badge award path with duplicate protection | Live approved-content/user-journey acceptance |
| Membership | Plans, subscriptions, grants, household-specific child access | Paid pricing/provider/recurring lifecycle acceptance |
| Commerce | Server-priced orders, checkout handoff, webhook/replay protection, locks/expiry | Provider configuration and sandbox lifecycle/fulfillment/reconciliation |
| Admin | Content, books, governance, media, organizations, events, communications, commerce, support, analytics/privacy; complete launch gate now works for established admin roles | Role/device acceptance; existing launch blockers remain blockers |
| Communications/support | Inbox, preferences/queues/cron/worker, original support request/status | Email/push configuration; two-way support conversation not implemented |
| GoodBarber | Installation and integration foundation | Provider configuration and shell/device acceptance |

## Security repair verified

- Wrong unlock PIN returns NULL, commits its attempt count, issues no token and preserves five-attempt/15-minute cooldown.
- The existing household PIN row lock serializes requests; time is evaluated after acquiring the lock.
- Six independent authenticated transactions were observed waiting on that mutex. All six completed with denial; lockout persisted, no sessions existed, and a correct PIN during cooldown was denied.
- Guardian approve/return and revocation pass real-role own-household success and unauthorized/cross-household denial checks.
- Book completion keeps the public invoker/RLS path and uses a narrow private award wrapper. Raw XP/badge helpers remain unavailable to authenticated clients.
- Admin gate keeps its public invoker wrapper and checks server-side app_admins. Editable metadata and client INSERT cannot establish admin status.
- Existing UI already handles a NULL unlock result; the TypeScript RPC return type now documents it.

## Database and recovery

112 public tables with RLS, 298 public policies, eight private tables without
client table grants, 25 security-invoker views, and 213 public/private functions.
The prior security repair added private.award_completed_book_adventure and applied
`20260926212852_guardian_pin_and_rpc_security_repair.sql`. **No new live migration,
production test fixture, Edge deployment or history change occurred in recovery.**

The original 40 migration SQL records are archived and mapped against the 24
unchanged historical root files: 12 same-version matches, 12 timestamp differences, 16
previously untracked records. Twenty-one related SQL bodies are byte-exact; three
have equal parsed SQL with only comment/whitespace differences. Current definitions
for 70 tables and 131 functions absent from recorded CREATE history are recovered
in the separate catalog/bootstrap. Historical chronology remains incomplete;
clean restoration no longer depends on inventing that history.

All ten deployed Edge sources are tracked and match the captured bundles. Six
missing directories and two import maps were restored. Legacy endpoints remain
unchanged. See [migration map](docs/recovery/MIGRATION_HISTORY_MAP.md),
[Edge audit](docs/recovery/EDGE_FUNCTION_AUDIT.md) and
[legacy ACL inventory](docs/recovery/LEGACY_GRANTS.md).

The new ACL migration adds one exact forward record: live history is now 41,
root migrations 25. The original 40 hashes and 12 timestamp differences are
unchanged. `supabase/recovery/forward-migrations.json` maps the new record.
The current bootstrap uses the new approved client ACLs, including explicit global
function defaults. The legacy capture remains available in Git and the labeled
security inventory. Three inaccessible platform-owner defaults remain captured.

## Verification

- Pre-deployment Supabase CI passes at `8ec568f`:
  [run 36286074438](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/36286074438).
- Eleven SQL suites pass: PIN 29, guardian RPC 21, Book Adventure 19, admin 16,
  household RLS 15, privilege 28, onboarding and four older regressions.
- Six independent authenticated PIN attempts serialize, persist cooldown, issue
  zero tokens and deny the correct PIN during lockout; fixtures are cleaned.
- 51 actual isolated Auth/PostgREST checks pass, including approved table/view
  reads, embeddings, onboarding, invitations, PIN, privacy, admin, digital reader,
  activity/Book completion, identity inserts, duplicate XP and password/recovery.
- 282 application tests, production build and all ten Edge syntax checks pass.
  The existing large main-chunk warning remains; syntax is not full Deno validation.
- Fresh native PostgreSQL 17.11 and local Supabase 17.6 restore the new ACL model.
  Full catalog comparison passes before/after SQL and HTTP tests. A read-only
  post-deployment capture matches the tested new baseline exactly.
- Production received only ACL/default changes, three invoker-flag reductions,
  schema-cache notification and one new migration record. No family/Auth/commerce/
  Storage rows, jobs, providers, historical records or Auth settings were written.

## Current authorization policy

No client TRUNCATE/REFERENCES/TRIGGER/MAINTAIN on application tables; no anonymous
application table/view/function access; no client view writes or sequence grants.
Authenticated table SELECT/INSERT/UPDATE/DELETE counts are 104/58/51/1, plus narrow
column-only updates for group withdrawal and checkout row locking. Twenty invoker
views retain client SELECT. Function EXECUTE is 151 authenticated, eleven service,
zero anon/PUBLIC. All private tables and raw award helpers remain protected.
See [the dependency matrix](docs/security/CLIENT_PRIVILEGE_MATRIX.md).

## Remaining issues and next step

- Leaked-password protection is enabled per September 26, 2026 Work verification
  supplied by PRIMARY CHAT. [Attributed evidence](docs/security/AUTH_HARDENING.md).
- Three supabase_admin-owned public default ACLs need a supported platform action;
  the hosted postgres connection cannot act as that internal role.
  [Chat handoff](docs/security/PLATFORM_DEFAULTS_HANDOFF.md).
- Checkout creation and provider handoff are repaired. Provider configuration,
  sandbox contract acceptance and reconciliation remain separate commerce work;
  no real payment acceptance is claimed.
- The intentionally guarded revoke-session definer still triggers an advisor warning.
- Existing unrelated Edge/CORS/worker-race/provider-test concerns, real email/Storage/browser/device/provider
  acceptance, protected data/file/Auth backups, full creative authority files and
  Book 1 assets/human approval remain outstanding.

Next: Chat review of the handoff report, then **Work-led real signed-in/browser/device
acceptance**, including checkout through the safe pre-provider boundary. The pending
Supabase Support default-ACL answer does not block this acceptance.
No broad Edge/provider, launch or new major Codex package is authorized by this
recommendation.


## October 16 approved child-interface visual polish package

Founder-approved scope: preserve the three exact October 15 approved screen references,
add only already approved UI refinements, and correct the white shield tile, sidebar
mountain transition, oversized/generic Bible/Books/Trophy headers, empty card areas,
color contrast, worksheet cream/tan balance, and inconsistent controls.

The latest visual candidate uses `club-app/src/approved-polish.css` imported after the
locked `approved-skin.css`. The CSS header shield treatment masks the exterior backing
at display time without modifying the original image file. The Bookshelf uses a
desktop book-selector/detail layout when a selection exists, with responsive stacking.
The Bible and Trophy modules reuse the existing approved Adventure Club artwork
and palette. Verified progress, XP and badges continue to be read from existing
services, with no fabricated records to fill empty states.

The Book #1 Coloring Sheets download remains a real published content item with
its existing completion path. It is now displayed with an approved four-page
coloring preview in a compact additional-resources section; no award or
entitlement logic was removed. The Coloring Headquarters copy now accurately
describes existing digital tap-to-color and device-only PNG saving.

Application build and **337 tests passed** for code commit `ebd3ce9` via
[CI run 38941219645](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/38941219645)
at the last inspection. Isolated recovery was still running at that
moment, and the final visual/documentation HEAD may have no separate run.
Do not call the whole package accepted until the latest CI completes
and actual signed-in desktop/mobile screenshots are reviewed.

All changes remain on `build/adventure-club-app`. `main` is untouched.
No database migration, payment-provider activation, private book publication
or production-release authorization occurred.


## November 27: Shared global Dustin UI template candidate

One global app class `dc-global-v1` powers both approved kid skin and
matching Family Hub skin. Added guarded /join entry intents and Family Hub
membership/book-companion access visibility using existing authorized RPC
(no family copied; no RLS/SQL change). See
`docs/design/GLOBAL_SHARED_FAMILY_TEMPLATE_2026-11-27.md`.
Current status: implementation awaiting CI, signed-in browser and QR physical
acceptance. Public main/production untouched.


## November 27 global UI rollout verification checkpoint

DRAFT READY on preview (application e44c16d; CI repair af6cbe2): 348 app tests,
94 local JWT/Auth/PostgREST checks and full isolated recovery all PASS
[CI 46015561732](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46015561732).
Netlify deployment 6b0992346e6d9ac6ad1af8d3 READY, preview
https://deploy-preview-1--dustincourageous.netlify.app.
Shared global Kid View/Family Hub visual version and household book-access
summary are implemented. Production public main remains unchanged; physical
QR, real desktop/mobile two-family journey and full Family Hub screenshot
acceptance BLOCKED pending external verification. Full report:
docs/audits/2026-11-27-global-family-template-report.md.

## November 29 Club merge preparation

At the start of this handoff, PR #1 was open, draft and conflict-free at
`29301138b40644a9f38973048834c656b497b1a9`. The active Netlify production
deploy `6aa23a457443fc00089deafe` serves the static marketing site from
`main` at `57b37be469569b909095172de0cd5bc392a755b8`. The ready November 27
Club preview `6b0992346e6d9ac6ad1af8d3` is from `e44c16d`. Netlify canceled
the exact `2930113` preview build because there was no change to the
publishable app. The Club source and deployment configuration are identical
between those two checkpoints.

The merge-preparation branch enables Club checks on pull requests and adds
a production-only Netlify build hold. If merged, this hold skips every
automatic production build from that config, including marketing changes,
until it is replaced or removed from both `netlify.toml` files in a separately
approved release. The
previously published production deploy stays in use. Club Deploy Previews
keep their existing build. The hold guards against replacing the public
marketing site with the Club SPA during merge; the actual hosting and printed
QR cutover, and the founder's merge decision, are still pending.


### Round 2 production hold verification

Draft PR #2 targets `build/adventure-club-app`. Netlify still reports active
production deploy `6aa23a457443fc00089deafe`, `main` at
`57b37be469569b909095172de0cd5bc392a755b8`, and a separate ready Club deploy
`6b0992346e6d9ac6ad1af8d3` in the deploy-preview context. The current
production marketing config publishes `.`. The Club candidate publishes
`club-app/dist` under the root config (`base = "club-app"`, `publish = "dist"`)
and under the Club base config (`publish = "dist"` from that base).

Round 1's `ignore = "exit 0"` skips ordinary production builds. Build hooks
bypass that ignore step, so both Club configs now override the production build
command with `exit 1`. A hook or rebuild that reaches the candidate's production
build fails before generating Club assets, preserving the published marketing
deploy. Deploy-preview and branch-deploy inherit the existing Club build and SPA
routing. The two guards cover Netlify builds that resolve either checked-in
configuration. The production hold continues to pause new marketing deploys if
this candidate eventually reaches `main`. David owns the merge and the separate
production cutover.

## November 29 Round 2 Family Hub consistency

The Family Overview progress, approval, rewards, and notification cards share the Family Hub navy surface. Saved reading places, reward rows, and notification controls use the same inset navy cards as the Family Overview stat grid. The Family Overview hero uses the complete vertical extent of the existing artwork on desktop. The child hero is shared by KEEP AS IS references and remains under the existing visual lock. At that handoff, the cream Scripture Scramble and Picture Puzzle surfaces were awaiting David's decision.

## November 29 Round 4 Club readiness

Draft PR #2 integrates the Round 3 navy Family Hub and opened activities from
`round3/r3-5-template-verification` at `fe0931c`. The two navy game panels,
mobile puzzle containment and shield-contrast changes from the Round 3
consistency line are included through the equivalent commits on that template
line. Round 4's game ruling and broader template verification are recorded
in R4-1 and R4-5. The locked returns text is tracked on the separate Store
and checkout lines.

The local build, all 348 app tests and Edge Function syntax check passed.
Deterministic recovery regeneration reproduced 121 tables, 25 views and
219 functions without changing the tracked bootstrap. The draft PR records
the hosted job results for its current head.

Netlify's configuration resolver confirmed both checked-in configuration
paths resolve the Club build to `club-app/dist`. Each production context
skips ordinary builds and fails closed if a build hook bypasses the skip.
Deploy previews and branch deploys build the Club and keep SPA routing.
The published marketing deploy `6aa23a457443fc00089deafe` remains on static
`main` at `57b37be`. David owns the merge and production cutover.

## November 29 Round 5 Club readiness

Draft [PR #2](https://github.com/eaglevisiondigital/dustincourageous/pull/2)
remains open and mergeable at the tested Club runtime `dc98b4c`. Both
exact-head GitHub Actions jobs passed. The local build and Edge syntax checks
passed with 348 of 348 tests. R5-1 confirmed both navy game surfaces are already
on this head. Both Netlify configuration paths skip routine production builds
and fail closed when a build hook reaches the production command. Netlify
still reports static marketing `main` at `57b37be` as the current production
deploy.

The ready hosted Club preview is from `e44c16d`, before the candidate’s
navy game changes. The [readiness record](docs/audits/round5-r5-2/README.md)
documents the preview revision and both CI jobs. [David’s test brief](docs/audits/round5-r5-2/DAVID_TEST.md)
includes an exact-checkout route when the preview does not match. The only
remaining PR decision steps are David’s test and David’s merge word.
