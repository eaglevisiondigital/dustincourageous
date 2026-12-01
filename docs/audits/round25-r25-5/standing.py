from html import unescape
import json
from pathlib import Path
import re
from subprocess import run
import sys


MAIN = '57b37be469569b909095172de0cd5bc392a755b8'
CLUB = 'ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2'
STORE = '512be6123f688b9cb82915f9d20aeadec6311198'
MARKETING = '5d80e59c2e8411774401bd0292e82f88708c6132'
R22 = 'bc7c7bf2cadc9c485c815b94ee67464a48382446'
PIN = '91f436295b71418cff4cf538303a59e437826777'
LOCKED = 'All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.'
BOX = '$69.99 plus shipping and handling. Per box: standard $15.00, priority $22.99, overnight $45.00. Website ordering is not open yet.'
GEAR = 'Kids’ sizes are $19.99. Adult sizes are $25.00. Website ordering is not open yet.'
SHIPPING = 'Shipping and return details will be published before direct website orders open. Until then, book purchases may be fulfilled through third-party retailers or publishing platforms under their applicable shipping and return policies.'
PENDING_BOX = 'Final package pricing and ordering will be announced before the fall launch.'
POLICY_HTML = re.compile('<p id="direct-order-returns-policy">([^<]*)</p>')
PREFIXES = ('', 'dustin-courageous-netlify/')
TIERS = [('CLUB-CHILD', 999), ('CLUB-FAMILY', 1999), ('CLUB-MINISTRY', 4900)]


def git(*args):
    return run(['git', *args], check=True, capture_output=True, text=True).stdout


def read(ref, path):
    return git('show', f'{ref}:{path}')


def line(ref, path, snippet):
    source = read(ref, path)
    line_numbers = [number for number, entry in enumerate(source.splitlines(), 1) if snippet in entry]
    assert line_numbers, (ref, path, snippet)
    print(f'{ref}:{path}:{",".join(map(str, line_numbers))}: {snippet}')


def report(label, expected, actual):
    assert expected == actual, (label, expected, actual)
    print(f'{label}: {actual}')


def published(ref, label):
    for prefix in PREFIXES:
        path = f'{prefix}shipping-returns.html'
        raw = unescape(read(ref, path))
        result = POLICY_HTML.search(raw)
        if label == 'OPEN':
            assert result is None and SHIPPING in raw
            print(f'OPEN {ref}:{path}: {SHIPPING}')
        else:
            report(f'PASS {ref}:{path}#direct-order-returns-policy', LOCKED, result.group(1))

        path = f'{prefix}gift-box.html'
        raw = read(ref, path)
        present = re.search(r'<p class="muted giftbox-page-note">([^<]*)</p>', raw)
        expected = BOX if ref in (MARKETING, STORE, PIN) else PENDING_BOX
        report(f'{"PASS" if expected == BOX else "OPEN"} {ref}:{path}', expected, present.group(1))
        path = f'{prefix}gear.html'
        raw = unescape(read(ref, path))
        if ref in (STORE, PIN):
            assert GEAR in raw
            print(f'PASS {ref}:{path}: {GEAR}')
        else:
            assert '$19.99' not in raw and '$25.00' not in raw
            print(f'ABSENT {ref}:{path}: zero kids/adult ruled price amounts')


for ref in (MAIN, MARKETING, CLUB, STORE, PIN):
    published(ref, 'OPEN' if ref == MAIN else 'PASS')
    available = git('ls-tree', '-r', '--name-only', ref, 'scripts/store-functions/store-preview/shipping.mjs', 'shared/club-membership-tiers.json').splitlines()
    print(f'{ref} git ls-tree shipping config / Club tier config: {available}')
    if 'shared/club-membership-tiers.json' in available:
        tiers = json.loads(read(ref, 'shared/club-membership-tiers.json'))
        assert [(tier['sku'], tier['cents']) for tier in tiers] == TIERS
        assert {tier['interval'] for tier in tiers} == {'month'}
        for tier in tiers:
            print(f"{ref}:shared/club-membership-tiers.json: {tier['option']} ${tier['cents'] / 100:.2f} / month")

report(f'PASS {CLUB}:shared/returns-policy.json', LOCKED, json.loads(read(CLUB, 'shared/returns-policy.json')))
for path, term in (
    ('club-app/src/components/FamilyStore.tsx', 'import returnsPolicy from "../../../shared/returns-policy.json";'),
    ('club-app/src/components/FamilyStore.tsx', '<p>{returnsPolicy}</p>'),
    ('club-app/src/components/FamilyStore.tsx', '<p className="privacy-note">{returnsPolicy}</p>'),
    ('club-app/src/components/OrderHistoryCard.tsx', '<p className="muted">{returnsPolicy}</p>'),
):
    line(CLUB, path, term)

for ref in (STORE, PIN):
    line(ref, 'scripts/store-functions/store-preview/returns-policy.cjs', f"module.exports = '{LOCKED}';")
    for path, term in (
        ('scripts/store-functions/store-preview/store.mjs', 'returnsPolicy: policy.returns,'),
        ('scripts/store-preview/store.mjs', "policySummary.append(element('p', policy.returns, { class: 'store-policy-text' }));"),
        ('scripts/store-preview/store.mjs', 'receipt.returnsPolicy'),
        ('scripts/store-functions/store-preview/store.mjs', "sku: 'GIFT-BOX', group: 'Gift Box', name: 'No-Fear Gift Box', cents: 6999"),
        ('scripts/store-functions/store-preview/store.mjs', "sku: 'SHIRT-KIDS', option: 'Kids', cents: 1999"),
        ('scripts/store-functions/store-preview/store.mjs', "sku: 'SHIRT-ADULT', option: 'Adult', cents: 2500"),
        ('scripts/store-preview/store.mjs', "money(policy.shipping.bookStandardPerBookCents)"),
        ('scripts/store-preview/store.mjs', "money(policy.shipping.bookPriorityPerBookCents)"),
        ('scripts/store-preview/store.mjs', "const { standard, priority, overnight } = policy.shipping.giftBoxPerBoxCents;"),
    ):
        line(ref, path, term)
    for expected in (
        "{ standard: 1500, priority: 2299, overnight: 4500 }",
        "bookStandardPerBookCents: 799",
        "bookPriorityPerBookCents: 1499",
    ):
        line(ref, 'scripts/store-functions/store-preview/shipping.mjs', expected)

for basename, expected in (('club-390.log', 'PASS'), ('store-spot.log', 'PASS')):
    path = f'docs/audits/round22-r22-5/{basename}'
    lines = read(R22, path).splitlines()
    print(f'Exact-candidate carried runtime read-back via git show {R22}:{path}')
    for entry in lines:
        if expected in entry and (('return' in entry.lower() or 'policy' in entry.lower()) or ('$' in entry and any(token in entry for token in ('tier', 'SHIRT-', 'GIFT-BOX')))):
            print(entry)

if len(sys.argv) > 1:
    built = Path(sys.argv[1]) / 'store-preview/policy.html'
    raw = built.read_text()
    found = re.search(r'<p id="returns-policy"[^>]*>([^<]*)</p>', raw)
    report('PASS exact PR #3 built /store-preview/policy.html#returns-policy', LOCKED, unescape(found.group(1)))
