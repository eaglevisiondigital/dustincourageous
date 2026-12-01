from html import unescape
import json
import re
from subprocess import check_output

LOCKED = 'All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.'
MAIN = '57b37be469569b909095172de0cd5bc392a755b8'
MARKETING = '5d80e59c2e8411774401bd0292e82f88708c6132'
CLUB = 'ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2'
STORE = '512be6123f688b9cb82915f9d20aeadec6311198'
PIN = '91f436295b71418cff4cf538303a59e437826777'
PREVIOUS_SHIPPING = 'Shipping and return details will be published before direct website orders open. Until then, book purchases may be fulfilled through third-party retailers or publishing platforms under their applicable shipping and return policies.'
SHIPPING = 'Direct website orders are currently closed. The following policy applies to future direct website orders. Book purchases through third-party retailers or publishing platforms follow their applicable shipping and return policies.'
PREVIOUS_GIFT = 'Final package pricing and ordering will be announced before the fall launch.'
GIFT = '$69.99 plus shipping and handling. Per box: standard $15.00, priority $22.99, overnight $45.00. Website ordering is not open yet.'


def git_read(revision, file):
    return check_output(['git', 'show', f'{revision}:{file}'], text=True)


def lines(revision, file, text, count=1):
    matches = [number for number, row in enumerate(git_read(revision, file).splitlines(), 1) if text in row]
    assert len(matches) == count, (revision, file, text, matches)
    for number in matches:
        print(f'{revision}:{file}:{number}: {text}')


for revision in (MAIN, MARKETING, CLUB, STORE, PIN):
    for prefix in ('', 'dustin-courageous-netlify/'):
        path = f'{prefix}shipping-returns.html'
        raw = unescape(git_read(revision, path))
        match = re.search('<p id="direct-order-returns-policy">([^<]*)</p>', raw)
        if revision == MAIN:
            assert match is None
            lines(revision, path, PREVIOUS_SHIPPING)
        else:
            assert match and match.group(1) == LOCKED, (revision, path, match)
            if revision == MARKETING:
                lines(revision, path, SHIPPING)
            lines(revision, path, LOCKED)
        gift = PREVIOUS_GIFT if revision in (MAIN, CLUB) else GIFT
        lines(revision, f'{prefix}gift-box.html', gift)

raw_shared = json.loads(git_read(CLUB, 'shared/returns-policy.json'))
assert raw_shared == LOCKED, raw_shared
lines(CLUB, 'shared/returns-policy.json', LOCKED)
for path, insertions in {
    'club-app/src/components/FamilyStore.tsx': (
        '<p>{returnsPolicy}</p>', '<p className="privacy-note">{returnsPolicy}</p>'),
    'club-app/src/components/OrderHistoryCard.tsx': ('<p className="muted">{returnsPolicy}</p>',),
}.items():
    lines(CLUB, path, 'shared/returns-policy.json')
    for insertion in insertions:
        lines(CLUB, path, insertion)

for revision in (STORE, PIN):
    lines(revision, 'scripts/store-functions/store-preview/returns-policy.cjs', LOCKED)
    lines(revision, 'scripts/store-functions/store-preview/store.mjs', 'returns: returnsPolicy,')
    lines(revision, 'scripts/store-functions/store-preview/store.mjs', 'returnsPolicy: policy.returns,')
    lines(revision, 'scripts/store-preview/store.mjs', "policySummary.append(element('p', policy.returns, { class: 'store-policy-text' }));")
    lines(revision, 'scripts/store-preview/store.mjs', "select('receipt-policy').textContent = receipt.returnsPolicy ?? '';")
    lines(revision, 'scripts/build-store-preview.cjs', "const policyPage = path.join(output, 'store-preview', 'policy.html');")
    lines(revision, 'scripts/build-store-preview.cjs', "policyTemplate.replace('<!-- Returns policy is inserted by the preview build. -->', () => policyText)")
print('All scoped returns sources and bindings passed; old marketing paragraphs identified on the serving main source.')
