from html.parser import HTMLParser
from pathlib import Path
import hashlib
import json
import re
import subprocess
import sys
import tomllib

main, club, store = sys.argv[1:]
policy = 'All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.'
rulings = ('37aa25f56c94810abaa78fb01e10548f5b2a417b', '4e6c73ae9e98f143261c850ca04e11c994ed7dd5')

def git(*args):
    return subprocess.check_output(('git', *args), text=True)

def show(ref, path):
    return git('show', f'{ref}:{path}')

def git_result(*args):
    return subprocess.run(('git', *args), text=True, capture_output=True, check=False)

class ReturnsParagraph(HTMLParser):
    def __init__(self):
        super().__init__()
        self.selected = False
        self.parts = []

    def handle_starttag(self, tag, attrs):
        if tag == 'p' and dict(attrs).get('id') == 'direct-order-returns-policy':
            self.selected = True

    def handle_endtag(self, tag):
        if tag == 'p':
            self.selected = False

    def handle_data(self, data):
        if self.selected:
            self.parts.append(data)

def exact(label, actual, expected):
    print(f'{"PASS" if actual == expected else "FAIL"} {label}: {actual}')
    return actual == expected

print('# Rulings ancestry')
for ref, applications in ((club, ('f1e6bea','9389ba6','c7d712c','d58e6e8','c06b8f6')),
                           (store, ('9aa30f4','02c1418'))):
    for commit in rulings + applications:
        result = git_result('merge-base','--is-ancestor', commit, ref)
        print(f'git merge-base --is-ancestor {commit} {ref} -> exit={result.returncode}')
    result = git_result('ls-tree', '-d', '--name-only', ref, 'club-app')
    print(f'git ls-tree -d --name-only {ref} club-app -> {result.stdout.strip() or "<empty>"}')

for ref in (club, store):
    for name in ('shipping-returns.html', 'dustin-courageous-netlify/shipping-returns.html'):
        doc = ReturnsParagraph()
        doc.feed(show(ref, name))
        exact(f'git show {ref}:{name} #direct-order-returns-policy', ''.join(doc.parts).strip(), policy)
    data = show(ref, 'shared/club-membership-tiers.json')
    tiers = [(e['sku'], e['cents'], e['interval']) for e in json.loads(data)]
    exact(f'git show {ref}:shared/club-membership-tiers.json', tiers,
          [('CLUB-CHILD',999,'month'),('CLUB-FAMILY',1999,'month'),('CLUB-MINISTRY',4900,'month')])
    print('shared tier file sha256', hashlib.sha256(data.encode()).hexdigest())

exact(f'git show {club}:shared/returns-policy.json', json.loads(show(club, 'shared/returns-policy.json')), policy)
store_policy = show(store, 'scripts/store-functions/store-preview/returns-policy.cjs').strip()
exact(f'git show {store}:scripts/store-functions/store-preview/returns-policy.cjs', store_policy, f"module.exports = '{policy}';")
for name in ('club-app/src/components/FamilyStore.tsx', 'club-app/src/components/OrderHistoryCard.tsx', 'club-app/src/components/PaidMembershipTiers.tsx'):
    for number,line in enumerate(show(club, name).splitlines(), 1):
        if '{returnsPolicy}' in line or 'Offered by Dustin Courageous LLC, DBA Dustin Courageous.' in line:
            print(f'{club}:{name}:{number}: {line.strip()}')
for name in ('netlify.toml','club-app/netlify.toml'):
    config = tomllib.loads(show(club, name))
    guard = config['context']['production']
    print(f'{club}:{name} publish={config["build"]["publish"]!r} production ignore={guard["ignore"]!r} production command={guard["command"]!r}')
config = tomllib.loads(show(main, 'netlify.toml'))
print(f'{main}:netlify.toml publish={config["build"]["publish"]!r} command={config["build"]["command"]!r}')
for ref in (main, club, store):
    result = git_result('grep', '-IlE','>(Pre-Order Now|Pre-Order Book #1|Shop Books)<',ref,'--','*.html',':(exclude)docs/**')
    print(f'{ref} immediate-purchase CTA paths -> exit={result.returncode}: {result.stdout.strip().replace(chr(10), ", ") or "<none>"}')
for pattern in (r'Dear (God|Jesus),',r'\b(occult|witchcraft|sorcery|horror|haunted|possessed|jump scare|scary|nightmare|devil|satan|demon|lucifer|beelzebub)\b'):
    result = git_result('grep','-IinE',pattern,club,'--','club-app/src',':(exclude)club-app/src/types/database.ts')
    print(f'git grep -IinE {pattern!r} {club} -- club-app/src (excluding generated database types) -> exit={result.returncode}')
    for line in result.stdout.splitlines():
        print(line[:420])
