# Established decisions

## December 28 evening pricing decision

DT assigned the recorded $11.99 price to the Book Two paperback in the draft catalog. Keep draft #17 open and leave live checkout and distribution unchanged. The remaining enrollment acceptance requires a real Eagle Vision Payments TEST charge, confirmation and a signed-in member with the resulting access.

## December 28 web launch boundary

The completion request limits new work to draft PRs, TEST money and web features. No distribution or live payment changes are authorized. The public launch grade and [component verdicts](docs/launch-dec28/README.md) record the current evidence. Treat the browser-profile device model, lost-device recovery, digital purchase qualification, sponsored seat quantity, TEST provider binding and edition approval as review items. Live enrollment remains closed.

Recorded September 26, 2026 from the user's supplied handoff, existing repository handoff/milestone documents and verified implementation. This records prior decisions; it does not invent approvals.

| Decision | Authority / evidence |
| --- | --- |
| Chat owns strategy/approval; Codex engineering; Work external research/live validation | User operating instructions and September 26 audit assignment |
| Keep development on build/adventure-club-app; no unapproved main merge | User handoff and club-app/BUILD_HANDOFF.md |
| Dustin must be independently sellable and operable | User handoff; dedicated Supabase project |
| Guardian -> household -> child; minimize child data and prevent cross-family exposure | User handoff; deployed RLS/helper model |
| DC Bible v2026.1 controls creative work; Production Manual v2026.1 technical production | User handoff; database governance registry |
| Preserve approved character/artwork/shield, biblical/Word-of-Faith direction; prayers begin Dear God | User handoff and existing locked decisions |
| Human governance approval is required; proof/source files are not automatically approved release assets | Existing BUILD_HANDOFF and DIGITAL_BOOK_READER |
| Free book companions do not grant full digital books; bookmarks do not award completion XP | Existing docs and deployed reader/progress implementation |
| Do not invent paid plan names/prices or activate providers without approved configuration | Existing BUILD_HANDOFF and milestones |
| Supabase owns authorization and progress, including future GoodBarber integration | Existing function architecture and handoff |
| September 26 is a baseline audit, not permission for the next major package | Current user assignment |

## September 26 approved security repair

The user subsequently authorized the focused PIN/RPC repair package. Its persistent failure contract is NULL/no token, not an exception that rolls back the PIN counter. Public decision/Book/admin RPCs retain invoker/RLS behavior; only guarded private helpers receive the necessary EXECUTE permissions. Book awards use a narrow trusted completion wrapper, and the existing revoke RPC uses explicit user/household checks inside a definer boundary. These are security implementation decisions within that approved package, not new product rules.

Evidence: [security repair report](docs/audits/2026-09-26-security-repair.md).

## September 26 authorized recovery package

The user subsequently authorized database/Edge source recovery, migration-history
forensics, an isolated restoration test and SQL CI. The original 40 live records
and 24 root migration files remain unchanged. Exact historical SQL is archived
outside the executable migration path; a separate current-state catalog/bootstrap
recovers definitions missing from history without pretending to recreate original
change records. All ten Edge sources are preserved exactly, including legacy
versions; nothing is deployed or retired in this package.

Recovery fidelity includes explicit legacy ACL inventory, not a new product
permission policy. The isolated runner alone restores that evidence; provider
jobs remain inactive and no live secret/data values are copied. Native PostgreSQL
tests and full local Supabase CI are distinguished from live Auth/Storage/provider
acceptance. These choices implement the authorized recovery scope, not launch
approval or permission for the next major package.

See [the recovery runbook](docs/recovery/RECOVERY_RUNBOOK.md) and
[migration mapping](docs/recovery/MIGRATION_HISTORY_MAP.md).

## Unresolved decisions and inputs

- Exact approved paid membership pricing/provider and launch scope.
- Authoritative full Founder’s Edition v2026.1 Bible and Master Production Manual files: not found in repository or accessible attachment filename search. Database registry descriptions are not full copies.
- Corrected original Book 1 art, accessible text, reading order and human release approval.
- Authorized signed-in/device acceptance arrangements.
- Chat review of the completed ACL implementation, outstanding platform/Auth actions, verified checkout blocker, and Work-led acceptance scope.

Technical defects and missing source/history are tracked in SECURITY_MODEL.md and the baseline report, not treated as new product decisions.

## September 26 approved dependency-aware hardening

The user authorized a bounded least-privilege/Auth package after recovery: map
actual dependencies first, remove excessive current/default client permissions,
preserve repaired boundaries and isolated recovery, and enable leaked-password
protection without unrelated Auth/provider changes. Migration `20260927013941`
implements the available database scope. The matrix is explicit about caller
versus owner execution and narrow column permissions. Three inspection helpers
use invoker RLS; no new privileged mutation boundary was introduced.

Two actions are not silently marked complete: internal supabase_admin defaults
need supported platform help; leaked-password protection needs an authorized
configuration connection or dashboard session. Exact handoffs are in docs/security.
The existing checkout SQL error was reproduced before/after ACL changes; its repair
requires Chat-scoped follow-up. No broad Edge/provider redesign or legacy endpoint
retirement was included. The user directs Work-led signed-in/browser/device
acceptance next, after Chat reviews this report.

## September 26 approved targeted checkout repair

The user authorized repair of the existing create_checkout_order ambiguity and
its identity/write boundary, preserving pricing rules, prior security work and
recovery. A public invoker plus one explicitly guarded private checkout operation
implements that authorization. The public API and every pre-existing ACL/policy
remain unchanged. A reproduced same-function inventory race requires exclusive
product/variant row locks; SQL NULL carts obey the existing nonempty-cart rule.

This is neither provider selection/activation nor payment acceptance. The separate
provider-handoff authorization defect is returned to Chat for a subsequent scoped
package. Existing separate-draft repeated-request semantics and payment-counted
promo redemptions are retained, not new product decisions. See the
[checkout report](docs/audits/2026-09-26-checkout-repair.md).

## September 26 approved bounded provider-handoff repair

PRIMARY CHAT authorized correcting the handoff permission boundary and the unsafe
adapter-before-persistence sequence, including only the minimal claim/retry state
needed for a recoverable external handoff. The implementation keeps public order
and checkout states and the existing finalization signature. A private one-attempt
record, guardian claim/finalization and service-only receipt attestation provide
that boundary without generic client updates.

After uncertainty, the same checkout must not automatically dispatch the adapter
again. Operators reconcile using the durable attempt/checkout correlation key;
a recorded successful receipt supports local finalization retry. No automatic
refund, cancellation, provider selection or global payment semantics are invented.
Provider contract/sandbox acceptance and live activation remain separate approvals.

PRIMARY CHAT also supplies external September 26 Work verification that leaked-
password protection is enabled and its warning cleared. Supabase Support's default-
ACL question remains pending and does not block Work's acceptance pass. These facts
supersede the earlier unresolved Auth configuration notes, not historical evidence.


## September 27 relationship-aware family terminology

The adult account's saved `family_relationship` choice is the presentation source
for Parent versus Guardian wording throughout the signed-in family experience.
When the account chooses Parent, visible family/child copy uses Parent/parent
(for example Parent PIN, Parent Approvals, Parent Privacy and parent-facing child
prompts). When the account chooses Guardian, those same surfaces use
Guardian/guardian.

Before a relationship is selected, public/signup copy may use the generic
"Parent or Guardian" wording. Staff/admin surfaces that describe many families
should use neutral terms such as family adult instead of assuming either
relationship. Internal identifiers, database roles, RPC names, CSS classes and
security helpers may retain existing guardian/parent technical names; the
relationship preference is presentation-only and must never grant authorization.


## October 11 digital-book ownership and membership access

Digital book access inside Adventure Club is independent from the household's
current membership tier. Membership can bundle temporary access to books, but a
household-level permanent digital-book grant from an individual purchase, gift,
physical+digital bundle or approved redemption remains usable inside Adventure
Club even when the household is on Free or no paid recurring plan.

The access rule is effectively: active membership book entitlement OR permanent
household book entitlement. Individual children do not separately own purchased
books; approved child profiles in the household share the household's book access
while keeping their own reading positions, progress and Book Adventure state.

Premium may include all current/future digital books only while that Premium
membership remains active. When Premium ends, subscription-only books relock,
while individually owned/granted books remain available. Full digital books are
delivered through the protected Adventure Club reader, not as member-downloadable
raw PDFs. Free Book Companion access remains separate from full digital-book
access.


## October 11 approved in-Christ Kid Home identity and Scripture Scramble practice

Dave approved the exact first-person Kid Home declaration:
"Because Jesus is my Savior, God now lives in me!" Its identity connection
uses 1 John 4:4 and reinforces "The Greater One lives in me." Do not
silently weaken this to generic "God is with me" wording. Do not presume
unconverted children have already received Jesus; child-facing teaching
distinguishes receiving Christ from living out one's identity in Him.

Book 1 Scripture Scramble's first playable iteration is a signed-in,
client-only learning exercise using 2 Timothy 1:7 and 1 John 4:4 (KJV).
It deliberately has no authoritative XP awards, saved progress, or
entitlement changes until a separate, server-validated reward model is
approved and regression-tested. It does not change the household, payment,
or private digital-book access systems.


## October 15: FINAL sole approved Adventure Club visual designs (LOCKED)

Founder approval is limited exclusively to these three exact screenshots: Adventure Home,
Activities Center, and Family Hub, all dated October 15, 2026. **No other variants,
redesigns, alternatives, or approximations are approved.** The exact files and
SHA-256 identities are recorded in
`docs/design/APPROVED_ADVENTURE_CLUB_VISUAL_CONTRACT_2026-10-15.md` and preserved
under the user's Library folder `/Dustin Courageous/APPROVED Adventure Club UI - 2026-10-15/`.

The screenshots control the exact desired desktop appearance, visual elements, composition,
layout, palette and hierarchy. Implementation should reproduce those references as a
fully functional UI with actual approved brand imagery, connected application state,
security and data. Sample screenshot activity histories/awards are **not** production
records. Responsive changes must preserve the same design rather than introducing
a different skin. No additional visual direction is authorized by any prior blueprint
or by a developer's aesthetic judgment. Only explicit later founder approval can
amend this lock. `main` remains untouched.

## October 16 limited approved refinement to Adventure Home

The only new visual approval is the **left text-background atmosphere** in the
Adventure Home hero, documented in
`docs/design/APPROVED_ADVENTURE_CLUB_VISUAL_CONTRACT_2026-10-15.md`.
It does not replace the three approved screenshots or authorize any other layout
or character changes. The approved screenshot is **not** to be embedded as a
flat banner because `Hey, {child}!` must remain dynamically personalized.


## November 27 global standard, not Sally-only

Approved requirement: Dustin Courageous Kid View and Family Hub are one
globally versioned app and stylesheet. All past and future families receive
the same approved design/components; their data remains isolated behind Auth
and RLS. No per-account copies, feature forks or hardcoded Sally values.
Production deployment and physical-QR redirect remain separately gated
pending verified signed-in desktop/mobile acceptance.

## December 22 web prices

Dustin Courageous LLC offers monthly plans for one kid ($9.95), up to three ($19.99), up to seven ($29.99), and churches ($49.99). Family Hub is available to a parent on the one-kid walk and included on both family plans. The church base has no sponsored seats. Families may use a tag without transferring account control. There is no new annual price.
