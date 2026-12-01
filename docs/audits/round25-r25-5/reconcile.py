"""Compare the current inventory to the exact Round 24 record."""
from collections import Counter
from pathlib import Path
from subprocess import check_output

BASE = 'c95b26e91291096c9794abb98e464a1fa19f2a7b'
FOLDER = Path(__file__).parent
prior = check_output(['git', 'show', f'{BASE}:docs/audits/round24-r24-5/launch-gate-inventory.md'], text=True)
current = (FOLDER / 'launch-gate-inventory.md').read_text()


def rows(text, fields):
    data = []
    for line in text.splitlines():
        if line.startswith('| ') and line.endswith(' |'):
            row = line[2:-2].split(' | ')
            assert len(row) == fields, row
            data.append(row)
    return data[2:]


past = rows(prior.split('## PR #2 target decision')[0], 6)
now = rows(current.split('## PR #2 target decision')[0], 6)
assert len(past) == len(now) == 72
assert len({row[0] for row in now}) == 72
assert [(r[0], r[3], r[4]) for r in past] == [(r[0], r[1], r[2]) for r in now]
changes = [(r[0], r[1:3], r[3:5]) for r in now if r[1:3] != r[3:5]]
for name, old_state, new_state in changes:
    print(f'CHANGE {name}: {old_state} -> {new_state}')
assert not changes
verdicts = Counter(row[3] for row in now)
owners = Counter(row[4] for row in now if row[3] == 'NOT READY')
assert verdicts == {'READY': 36, 'NOT READY': 36}
assert owners == {'ENGINEER': 7, 'DAVID': 21, 'MERCHANT SIDE': 8}
assert all(row[5] and '](' not in row[0] for row in now)
engineers = [row for row in now if row[3:5] == ['NOT READY', 'ENGINEER']]
assert all('DIAGNOSED-AND-OWNED' in r[5] and '[engineering]' in r[5] for r in engineers)
assert all('[r25-4]' in row[5] for row in now if row[3:5] == ['NOT READY', 'MERCHANT SIDE'])
old_david = rows(prior.split('## Complete David list')[1].split('[r23-5]:')[0], 3)
new_david = rows(current.split('## Complete David list')[1].split('[activation]:')[0], 3)
david_items = {r[0] for r in new_david}
assert {r[0] for r in old_david} <= david_items
assert {r[0] for r in now if r[3:5] == ['NOT READY', 'DAVID']} <= david_items
assert all(row[1] == 'DAVID' and row[2] for row in new_david)
assert len(new_david) == len(david_items) == 24
decision = rows(current.split('## PR #2 target decision')[1].split('## Complete David list')[0], 4)
assert len(decision) == 1 and decision[0][2] == 'DAVID'
assert 'STILL WAITING' in decision[0][1] and 'HELD AT DAVID TARGET RULING' in decision[0][1]
print(f'Baseline: {BASE}')
print(f'Gate names and order identical: {len(now)}/72')
print(f'R24 verdict and owner matched: {len(past)}/72')
print(f'R25 verdict or owner changes: {len(changes)}')
print(f'R25 verdicts: {verdicts["READY"]} READY / {verdicts["NOT READY"]} NOT READY of {len(now)}')
print(f'Open owners: {owners["ENGINEER"]} ENGINEER / {owners["DAVID"]} DAVID / {owners["MERCHANT SIDE"]} MERCHANT SIDE')
print(f'Engineer closing dispositions cited: {len(engineers)}/7')
print(f'Open David list: {len(new_david)} named steps, including all 21 David gates, the separate target ruling, original go-live list and historical artwork')
print('Separate target decision: STILL WAITING / HELD AT DAVID TARGET RULING; outside the 72 gates')
