"""Read the ruled shipping, price and policy placements in exact Git trees."""
from html import unescape
import json
from pathlib import Path
import re
from subprocess import check_output
import sys


main, club, target, store, pin, marketing, club_marketing, store_build = sys.argv[1:]
locked = 'All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.'
box = '$69.99 plus shipping and handling. Per box: standard $15.00, priority $22.99, overnight $45.00.'
gear = 'Kids’ sizes are $19.99. Adult sizes are $25.00.'
book = 'Standard Book One shipping is $7.99 per book. Priority shipping for one book is $14.99.'
old_policy = 'Shipping and return details will be published before direct website orders open. Until then, book purchases may be fulfilled through third-party retailers or publishing platforms under their applicable shipping and return policies.'
policy_pattern = re.compile(r'<p id="direct-order-returns-policy">([^<]*)</p>')
box_pattern = re.compile(r'<p class="muted giftbox-page-note">([^<]*)</p>')
shipping_path = 'scripts/store-functions/store-preview/shipping.mjs'
source_api = 'scripts/store-functions/store-preview/store.mjs'
source_ui = 'scripts/store-preview/store.mjs'


def git(*args):
    return check_output(['git', *args], text=True)


def read(ref, path):
    return git('show', f'{ref}:{path}')


def quote(ref, path, snippet, label=None):
    entries = [n for n, line in enumerate(read(ref, path).splitlines(), 1) if snippet in unescape(line)]
    assert entries, (ref, path, snippet)
    print(f'{label or "PASS"} {ref}:{path}:{",".join(map(str, entries))}: {snippet}')


def static_placements(ref, origin):
    print(f'Checking {origin} {ref}')
    for prefix in ('', 'dustin-courageous-netlify/'):
        path = f'{prefix}shipping-returns.html'
        raw = unescape(read(ref, path))
        inserted = policy_pattern.search(raw)
        if inserted:
            assert inserted.group(1) == locked, (ref, path, inserted.group(1))
            quote(ref, path, locked)
        else:
            assert origin in ('serving main', 'Club build target'), (origin, ref, path)
            quote(ref, path, old_policy, 'OPEN — marketing release engineering')

        path = f'{prefix}gift-box.html'
        note = box_pattern.search(unescape(read(ref, path)))
        assert note, (ref, path)
        if box in note.group(1):
            quote(ref, path, note.group(1))
        else:
            assert origin in ('serving main', 'Club PR #2', 'Club build target'), (origin, ref, path, note.group(1))
            quote(ref, path, note.group(1), 'OPEN — marketing release engineering')

        path = f'{prefix}gear.html'
        raw = unescape(read(ref, path))
        if gear in raw:
            quote(ref, path, gear)
        else:
            assert '$19.99' not in raw and '$25.00' not in raw, (ref, path)
            print(f'OPEN — marketing release engineering {ref}:{path}: zero kids/adult ruled price amounts')

for ref, origin in (
    (main, 'serving main'),
    (club, 'Club PR #2'),
    (target, 'Club build target'),
    (store, 'Store PR #3'),
    (pin, 'isolated activation pin'),
    (marketing, 'staged R26-3 marketing'),
    (club_marketing, 'staged R26-3 Club legacy marketing'),
):
    static_placements(ref, origin)

target_shared = git('ls-tree', '-r', '--name-only', target, 'shared/club-membership-tiers.json', 'shared/returns-policy.json').splitlines()
assert not target_shared, target_shared
print(f'OPEN — Club engineering {target}: shared paid tier and returns policy configuration absent on the unmerged build target')

for ref in (club,):
    entries = json.loads(read(ref, 'shared/club-membership-tiers.json'))
    prices = [(row['sku'], row['cents'], row['interval']) for row in entries]
    assert prices == [('CLUB-CHILD', 999, 'month'), ('CLUB-FAMILY', 1999, 'month'), ('CLUB-MINISTRY', 4900, 'month')]
    for sku, cents, interval in prices:
        print(f'PASS {ref}:shared/club-membership-tiers.json {sku}: ${cents / 100:.2f}/{interval}')
    quote(ref, 'shared/club-membership-tiers.json', '"cents": 999')
    quote(ref, 'shared/club-membership-tiers.json', '"cents": 1999')
    quote(ref, 'shared/club-membership-tiers.json', '"cents": 4900')
    quote(ref, 'club-app/src/components/PaidMembershipTiers.tsx', 'import paidTiers from "../../../shared/club-membership-tiers.json";')
    quote(ref, 'club-app/src/App.tsx', '<PaidMembershipTiers />')
    quote(ref, 'club-app/src/components/FamilySettings.tsx', '<PaidMembershipTiers />')
    assert json.loads(read(ref, 'shared/returns-policy.json')) == locked
    quote(ref, 'shared/returns-policy.json', locked)
    for path, snippet in (
        ('club-app/src/components/FamilyStore.tsx', 'import returnsPolicy from "../../../shared/returns-policy.json";'),
        ('club-app/src/components/FamilyStore.tsx', '<p>{returnsPolicy}</p>'),
        ('club-app/src/components/FamilyStore.tsx', '<p className="privacy-note">{returnsPolicy}</p>'),
        ('club-app/src/components/OrderHistoryCard.tsx', '<p className="muted">{returnsPolicy}</p>'),
    ):
        quote(ref, path, snippet)

for ref in (store, pin):
    for rate in ('standard: 1500', 'priority: 2299', 'overnight: 4500', 'bookStandardPerBookCents: 799', 'bookPriorityPerBookCents: 1499'):
        quote(ref, shipping_path, rate)
    quote(ref, 'scripts/store-functions/store-preview/returns-policy.cjs', f"module.exports = '{locked}';")
    for path, text in (
        (source_api, 'returns: returnsPolicy,'),
        (source_api, 'returnsPolicy: policy.returns,'),
        (source_api, "sku: 'GIFT-BOX', group: 'Gift Box', name: 'No-Fear Gift Box', cents: 6999"),
        (source_api, "sku: 'SHIRT-KIDS', option: 'Kids', cents: 1999"),
        (source_api, "sku: 'SHIRT-ADULT', option: 'Adult', cents: 2500"),
        (source_ui, "policySummary.append(element('p', policy.returns, { class: 'store-policy-text' }));"),
        (source_ui, 'receipt.returnsPolicy'),
        (source_ui, 'money(policy.shipping.bookStandardPerBookCents)'),
        (source_ui, 'money(policy.shipping.bookPriorityPerBookCents)'),
        (source_ui, 'const { standard, priority, overnight } = policy.shipping.giftBoxPerBoxCents;'),
        ('scripts/build-store-preview.cjs', 'policyTemplate.replace('),
    ):
        quote(ref, path, text)

out = Path(store_build)
marker = json.loads((out / 'store-preview/revision.json').read_text())
assert marker == {'commit': store}, marker
print(f'Store build marker: {json.dumps(marker)}')
built = unescape((out / 'store-preview/policy.html').read_text())
assert re.search(r'<p id="returns-policy"[^>]*>([^<]*)</p>', built).group(1) == locked
print(f'PASS built /store-preview/policy.html#returns-policy: {locked}')
assert book in (out / 'books.html').read_text()
print(f'PASS built /books.html: {book}')
