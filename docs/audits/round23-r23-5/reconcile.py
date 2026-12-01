from collections import Counter
from pathlib import Path
import re
from subprocess import run
import sys


BASE = 'bc7c7bf2cadc9c485c815b94ee67464a48382446'
R22_PATH = 'docs/launch/2026-11-30-round22-launch-gate-inventory.md'
GITHUB = 'https://github.com/eaglevisiondigital/dustincourageous/blob'

DELTA = {
    'Club signed-in acceptance walkthrough': (
        'READY', 'DAVID',
        'Owner accepted the PR #2 candidate on Dec 1 at 01:55 CST, with the shared kids-home shields raised separately. The exact tested route, device-by-device record and per-surface transcript are unestablished. [Owner ruling and merge stop][r23-1] · [Shield closure][r23-2]'),
    'Club merge decision': (
        'READY', 'DAVID',
        'Owner gave “Club test passed, merge PR #2” on Dec 1 at 01:56 CST. R23-1 closed NOT EXECUTED because the actual PR #2 target is the Club build branch and the same merge could not be verified on main. DT owns that destination reconciliation with David. [Merge stop][r23-1] · [Current read-back][current-heads]'),
}

ENGINEER = {
    'Sitting C · Original order and subscription linkage':
        'After the first genuinely authorized sandbox charge and linked-renewal method, correlate the original ledger order, first transaction and subscription with sanctioned provider records and capture an independent renewal. Looped-back IDs are rehearsal evidence. [R23-3][r23-3] · [R23-4][r23-4]',
    'Production marketing copy and honesty':
        'The CTA, Gift Box display and returns corrections reached the engineering branch and passed local verification. Marketing release engineering owns the authorized production release and hosted read-back on every affected path. The current production revision retains old copy, including both direct returns placements. [R23-3][r23-3] · [Current read-back][current-heads] · [Placement evidence][standing]',
    'Production and closed-session reconciliation':
        'Deploy buyer-bound durable order access and recovery with approved provider lookup on the authorized isolated Store candidate, then run independent workers and closed-session recovery before hosted verification. Exact current production lacks the Store runtime. [R23-3][r23-3]',
    'Guarded Store production runtime and secret destination':
        'Establish approved Functions secret scope and durable storage, wire the buyer-authenticated fail-closed production entry on a separately authorized Store candidate, then verify orders, fulfillment, entitlement and signed renewals. Draft guard is deployed in preview scope, and the local production/branch guard returned HTTP 404 with zero storage opens. [R23-3][r23-3]',
    'Authorized provider test-mode proof':
        'Run each independently authorized A/B/C case through the pinned normal caller and reconcile actual sandbox outcomes when applicable inputs land. R23-4 recorded zero actual NMI calls and zero proven cases. [R23-3][r23-3] · [R23-4][r23-4]',
    'Post-credential sandbox reconciliation':
        'After an eligible authorized run, reconcile browser, Functions, isolated ledger, provider and linked-renewal records and close secure injection. Rehearsal supplies no provider reconciliation. [R23-3][r23-3] · [R23-4][r23-4]',
    'Post-credential production verification':
        'After approved guarded runtime and destination, merchant account/VAR and David’s secure entry, verify secret presence by field name, paid-state buyer-bound recovery, provider reconciliation, fulfillment, entitlement and renewals before David’s separate last live-switch word. [R23-3][r23-3] · [R23-4][r23-4]',
}

DAVID = {
    'Sitting A · `DC_NMI_SANDBOX_MERCHANT_ID`':
        'NOT LANDED. Enter the matched merchant ID through the approved private entry route in the isolated local Netlify Dev Functions environment. Unblocks same-account preflight.',
    'Sitting A · `DC_NMI_SANDBOX_PRIVATE_API_KEY`':
        'NOT LANDED. Enter the matched server-only test key through the approved private route in the same isolated Functions environment. Unblocks the authorized sandbox adapter.',
    'Sitting A · `DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY`':
        'NOT LANDED. Enter the same account’s approved public hosted-field key in the isolated Functions environment through the approved route. Unblocks the authorized browser test component after the merchant compatibility decision.',
    'Sitting B · `BOOK1-PB`, `BOOK1-HC`':
        'NOT LANDED. Approve both sandbox Sales in the internal QA plan, paperback standard and hardcover priority. Unblocks the first independent Sale cases.',
    'Sitting B · `GIFT-BOX`':
        'NOT LANDED. Approve the three sandbox Sale cases in the QA plan with the ruled item price and standard, priority and overnight shipping. Unblocks those three Sales. The rate ruling and configuration already closed.',
    'Sitting B · `SHIRT-KIDS`, `SHIRT-ADULT`':
        'NOT LANDED. Approve both sandbox Sales in the QA plan at the ruled merchandise prices and separately approved test quote. Unblocks the two shirt Sales.',
    'Sitting B · `CLUB-CHILD`, `CLUB-FAMILY`, `CLUB-MINISTRY` first charges':
        'NOT LANDED. Approve all three recurring first-charge cases under the supported merchant-approved first-Sale contract. Unblocks authorized first payments and subscriptions.',
    'Sitting B · Linked Club renewal per tier':
        'NOT LANDED. Approve in the QA plan the sanctioned test-only linked-renewal method for each of the three original subscriptions after the merchant supplies Sitting C. Unblocks independent renewal linkage and verification.',
    'Sitting B · Tampered client price':
        'NOT LANDED. Approve the server-priced validation case in the QA plan. Unblocks the approved price-safety check.',
    'Sitting B · Decline and ambiguous/failure':
        'NOT LANDED. Approve distinct declined and ambiguous/failure cases and expected buyer/ledger handling in the QA plan, with the merchant-authorized methods and lookup. Unblocks provider failure outcome reconciliation.',
    'Sitting B · Duplicate submission':
        'NOT LANDED. Approve same-checkout overlap and replay in the sandbox QA plan. Unblocks genuine sandbox duplicate protection and reconciliation.',
    'Sitting C · Secure operator access if needed':
        'NOT LANDED. Arrange authorized operator access for the actor named by the approved renewal method through the approved account or lookup route, if required. Unblocks protected renewal execution or observation and retrieval.',
    'T-shirt isolated test quote':
        'NOT LANDED. Approve the isolated shipping method and handling amount for `STORE_SHIPPING_METHOD` and `STORE_SHIPPING_HANDLING_CENTS`. Both fields were absent in R23-4. Unblocks both approved shirt Sales.',
    'White T-shirt sample approval':
        'OPEN. Approve the physical white T-shirt sample. Unblocks product/sample sign-off.',
    'Multi-book priority delivery terms':
        'OPEN IF WANTED. Issue a separate priority-delivery ruling for carts containing multiple books. The current priority ruling covers one book.',
    'Book One 100-copy physical inventory':
        'AWAITING RECEIPT. Supply actual physical receipt and count. ENGINEER reconciles and enters verified evidence in the sole checkpoint. At least 100 verified copies unlock the on-hand claim and dependent fulfillment promises.',
    'Q2 Book One ASIN or Amazon listing URL':
        'NOT ARRIVED. Supply Book One’s edition-matched ASIN or Amazon listing URL. Unblocks listing identity and destination verification.',
    'Q2 edition-specific KDP Bookshelf screenshots':
        'NOT ARRIVED. Supply edition-specific KDP Bookshelf screenshots. Unblocks verification of the edition’s acceptance, print configuration and publication.',
    'Q2 100-copy order and shipment evidence':
        'NOT ARRIVED. Supply the 100-copy order and shipment confirmation for canonical checkpoint intake. Confirm physical receipt and count separately.',
    'Secure production credential entry':
        'NOT LANDED. After merchant account/VAR setup and approved guarded destination, privately enter `DC_NMI_MERCHANT_ID`, `DC_NMI_PRIVATE_API_KEY` and `DC_NMI_PUBLIC_TOKENIZATION_KEY` through the approved production Functions secret route. Unblocks post-credential production verification.',
    'Live-switch word, last':
        'HELD. Give the separate explicit `DC_NMI_LIVE` word last, after authorized provider proof, merchant setup, secure entry and post-credential engineering verification. Unblocks only the authorized last live switch.',
}

MERCHANT = {
    'Sitting A · Authorized sandbox Sale and recurring capability':
        'NOT LANDED. Confirm one authorized Eagle Vision Payments NMI sandbox account and its one-time Sale and recurring capabilities via the approved merchant channel. Unblocks matching the sandbox fields and Sale/first-charge preflight.',
    'Sitting A · Hosted-field test namespace and sandbox redemption compatibility':
        'NOT LANDED. Confirm that the pinned hosted component uses the authorized test namespace and creates tokens redeemable by the same authorized sandbox REST account. Unblocks hosted tokenization and redemption.',
    'Sitting B · Sandbox approval, decline and ambiguous/failure scenario methods':
        'NOT LANDED. Supply supported approval, decline, and distinct ambiguous/failure methods for the authorized sandbox and hosted component. Unblocks approved scenario execution.',
    'Sitting B · Authorized provider test transaction reconciliation lookup':
        'NOT LANDED. Supply the sanctioned test transaction lookup or report and permitted operator evidence path. Unblocks provider-side result correlation.',
    'Sitting C · Card-hosted-fields first Sale and response contract':
        'NOT LANDED. Confirm the authorized sandbox hosted-token first Sale plus recurring contract and response mapping for the subscription path. Unblocks first Club charge and subscription evidence.',
    'Sitting C · Authorized linked-renewal operation or observation plus lookup':
        'NOT LANDED. Supply supported test-only operation or observation, authorized actor, and lookup or report access. Unblocks observing a distinct renewal linked to the original subscription.',
    'Sitting C · Provider renewal record\'s distinct reference, subscription link, amount, status and time':
        'NOT LANDED. Confirm the provider report mapping for the independent reference, original subscription link, amount, outcome and time. Unblocks renewal reconciliation.',
    'Dustin Courageous merchant account and VAR':
        'NOT LANDED. Set up the Dustin Courageous account and VAR under Eagle Vision Payments and establish the approved production credential channel. Unblocks guarded credential entry once engineering verifies destination.',
}

CURRENT_READY = {
    'Production marketing hold and both draft PRs': 'Fresh snapshot still gives both PRs open draft and unmerged. Netlify production main has `available_functions:[]`. [Current read-back][current-heads] · [R23-1][r23-1]',
    'Gift Box shipping and handling rate': 'Rates remain ruled and quote at the exact Store and activation revisions. Production source has no checkout configuration and R23-3 standalone correction awaits release. [Current price and policy read-back][standing] · [Quote execution][quotes]',
    'Book shipping rates and quotes': 'Exact Store and activation revisions return one/two standard books at 799/1598 cents and one priority book at 1499 cents. Two priority books are rejected. [Quote execution][quotes]',
    'Locked returns text': 'David’s locked ruling stands. Exact draft placement scope is tracked in the following gate. The separate production marketing copy gate owns the deployed source gap. [Current placement read-back][standing]',
    'All returns placements, including PR #3 legacy mirror': 'All 14 exact draft locations retain the locked wording. Separate production marketing copy gate carries the two deployed marketing gaps and the verified engineering-branch corrections. [Current placement read-back][standing]',
    'Published content rules': 'Changed-source review found no introduced violation. Exact Club candidate opening and messaging checks were rerun. [Current child-safety and content check][safety]',
    'December 3 canonical checkpoint': 'Still armed on the same canonical record. Receipt and count fields blank. [Current checkpoint read-back][checkpoint-evidence]',
    'Reviewed guard landing on draft PR #3': 'Exact draft still at 512be61. Local verification and R23-4 rehearsal preserve the scoped gate. [Current read-back][current-heads] · [R23-3][r23-3] · [R23-4][r23-4]',
}

ROOTED_REFERENCES = {
    'prior': 'docs/launch/2026-11-30-round21-launch-gate-inventory.md',
}

def baseline():
    data = run(['git', 'show', f'{BASE}:{R22_PATH}'], capture_output=True, check=True, text=True).stdout
    table = data.split('## Launch gates\n', 1)[1].split('\n## ', 1)[0]
    references = []
    for definition in data.splitlines():
        if link := re.fullmatch(r'\[([^]]+)\]: (.+)', definition):
            name, target = link.groups()
            if target.startswith('../audits/'):
                target = f'{GITHUB}/{BASE}/docs/{target.removeprefix("../")}'
            elif target.startswith('./'):
                target = f'{GITHUB}/{BASE}/{ROOTED_REFERENCES[name]}'
            references.append(f'[{name}]: {target}')
    rows = {}
    for row in table.splitlines()[3:]:
        if not row.startswith('| '):
            continue
        name, _, _, verdict, owner, evidence = row.strip('|').split(' | ')
        rows[name.strip()] = (verdict, owner, evidence.strip())
    return rows, references


def render(rows, references):
    title = 'Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · `codex/r23-5` from fallback `main 57b37be469569b909095172de0cd5bc392a755b8`.'
    lines = [title, '', '# Round 23 reconciled launch-gate inventory', '',
             'Each gate below is one exact source row from the Round 22 inventory. Round 23 decisions, evidence and next actions replace the prior row descriptions where the record moved or the evidence was rerun. The full [Round 22 inventory][r22] and [verified closing report][r23-5] retain the source and scope. The David list includes every historically open David gate, including both owner closures, and the eight merchant prerequisites retain their original named rows.', '',
             '| Gate | R22 verdict | R22 owner | R23 verdict | R23 owner | Evidence and next action |',
             '| --- | --- | --- | --- | --- | --- |']
    for gate, (old, owner, evidence) in rows.items():
        hence = old
        if gate in DELTA:
            hence, _, evidence = DELTA[gate]
        elif gate in ENGINEER:
            evidence = f'DIAGNOSED-AND-OWNED. {ENGINEER[gate]}'
        elif gate in DAVID:
            sources = '[R23-4 carried pack and landing][r23-4] · [Round 22 owner list][r22]'
            if gate.startswith('Q2 ') or gate.startswith('Book One 100'):
                sources = '[R23-1 intake][r23-1] · [Canonical checkpoint][checkpoint]'
            evidence = f'{DAVID[gate]} {sources}'
        elif gate in MERCHANT:
            evidence = f'{MERCHANT[gate]} [R23-4 carried pack and landing][r23-4]'
        elif gate in CURRENT_READY:
            evidence = CURRENT_READY[gate]
        else:
            evidence = f'Round 22 scoped proof carried. {evidence}'
        lines.append(f'| {gate} | {old} | {owner} | {hence} | {owner} | {evidence} |')
    lines.extend(['', '## Complete David list', '',
        'The 23 named David gates above remain individually traceable. David closed the Club candidate test at 01:55 CST on December 1, 2026, and gave the separate merge word at 01:56 CST. The other 21 rows state the exact awaited input and what it unblocks. One secure David session covers the three matched isolated sandbox fields after merchant authority and test namespace confirmation. The sanctioned test scenarios, linked-renewal method, operator access if needed, and authorized sandbox account are all awaiting inputs as recorded in R23-1 and freshly checked in R23-4. Merchant account and VAR setup remains with the merchant side via the approved Eagle Vision Payments channel. David’s subsequent secure production entry and last live-switch word stay gated by that setup and engineering verification. [R23-1][r23-1] · [R23-4][r23-4] · [Original complete list][r22]', '',
        'David ruled Gift Box shipping and handling on November 30, 2026 at 14:34 CST: standard $15, priority $22.99 and overnight $45 per box. The separate rate and configuration requests are closed. The corresponding Sitting B sandbox Sales still await case approval. The locked returns policy and existing merchandise and tier prices remain ruled. [Quote execution][quotes] · [Exact wording and prices][standing]', '',
        'Book One’s ASIN or Amazon URL, edition-specific KDP screenshots and 100-copy order and shipment confirmation have each **NOT ARRIVED**. The physical count awaits David’s actual receipt confirmation. The separately missing original November 28 go-live list is a historical David-side supply gap from the Round 22 record. The reconciliation adds no launch gate for that document. [R23-1][r23-1] · [Canonical checkpoint][checkpoint] · [Round 22 complete David list][r22]', '',
        '[r23-5]: ./README.md',
        '[current-heads]: ./provider-and-refs.log',
        '[standing]: ./standing.log',
        '[quotes]: ./store-standing.log',
        '[safety]: ./safety.log',
        '[checkpoint-evidence]: ./checkpoint-and-handoff.log',
        f'[r22]: {GITHUB}/{BASE}/{R22_PATH}',
        f'[r23-1]: {GITHUB}/790f2c893cf3c0db22da1f6fc5ddc03718d1f0f6/docs/audits/round23-r23-1/README.md',
        f'[r23-2]: {GITHUB}/89c342894529a94d0676a2c464e6c1982533e57e/docs/audits/round23-r23-2/README.md',
        f'[r23-3]: {GITHUB}/a1b3146fdb07f3b08a9c6c8293fb6f1a4704ec8c/docs/audits/round23-r23-3/README.md#gate-set-and-disposition',
        f'[r23-4]: {GITHUB}/8708e897d3ecffbfb676df0e2920f4ccdc1bf8bd/docs/launch/2026-12-01-round23-nmi-activation.md',
        *references, '',
    ])
    return '\n'.join(lines)


rows, references = baseline()
expected_owners = {'ENGINEER': 7, 'DAVID': 23, 'MERCHANT SIDE': 8}
assert len(rows) == 72 and Counter(record[0] for record in rows.values()) == {'READY': 34, 'NOT READY': 38}
assert Counter(owner for verdict, owner, _ in rows.values() if verdict == 'NOT READY') == expected_owners
assert {name for name, state in rows.items() if state[:2] == ('NOT READY', 'ENGINEER')} == ENGINEER.keys()
assert {name for name, state in rows.items() if state[:2] == ('NOT READY', 'DAVID')} == DAVID.keys() | DELTA.keys()
assert {name for name, state in rows.items() if state[:2] == ('NOT READY', 'MERCHANT SIDE')} == MERCHANT.keys()
assert all(rows[name][:2] == ('NOT READY', owner) for name, (_, owner, _) in DELTA.items())
outcome = render(rows, references)
destination = Path(sys.argv[1])
if '--verify' in sys.argv:
    assert destination.read_text() == outcome
else:
    destination.write_text(outcome)
actual = {}
table = outcome.split('| Gate |', 1)[1].split('\n## ', 1)[0]
for row in table.splitlines()[2:]:
    if not row.startswith('| '):
        continue
    name, old, prior_owner, current, owner, evidence = row.strip('|').split(' | ')
    assert name.strip() not in actual and evidence.strip()
    actual[name.strip()] = (old, prior_owner, current, owner)
assert actual.keys() == rows.keys()
assert all(actual[name][:2] == row[:2] for name, row in rows.items())
counts = Counter(result[2] for result in actual.values())
open_owners = Counter(result[3] for result in actual.values() if result[2] == 'NOT READY')
assert counts == {'READY': 36, 'NOT READY': 36}
assert open_owners == {'ENGINEER': 7, 'DAVID': 21, 'MERCHANT SIDE': 8}
changes = [name for name, (old, prior_owner, current, owner) in actual.items() if old != current or prior_owner != owner]
assert changes == list(DELTA)
print('Round 22: 72 unique gates, 34 READY / 38 NOT READY; 7 ENGINEER / 23 DAVID / 8 MERCHANT SIDE.')
print('Round 23: 72 unique gates, 36 READY / 36 NOT READY; 7 ENGINEER / 21 DAVID / 8 MERCHANT SIDE.')
for name in changes:
    old, prior_owner, current, owner = actual[name]
    print(f'{name}: {old} ({prior_owner}) -> {current} ({owner}); owner-supplied closure.')
print('0 added, 0 dropped, 2 verdict changes, 0 owner changes, 0 ownerless. 7 ENGINEER dispositions, 23 historical DAVID rows (21 open, 2 closed), 8 MERCHANT SIDE rows.')
