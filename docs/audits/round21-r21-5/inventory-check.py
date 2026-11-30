from collections import Counter
from pathlib import Path
import re
import sys


def read_inventory(path):
    text = Path(path).read_text()
    table = text.split('## Launch gates\n\n', 1)[1].split('\n## December 3', 1)[0]
    gates = {}
    for line in table.splitlines()[2:]:
        if not line.startswith('|'):
            continue
        name, prior, prior_owner, now, owner, evidence = [field.strip() for field in line[1:-1].split('|')]
        assert name not in gates, name
        assert now in {'READY', 'NOT READY'} and owner in {'ENGINEER', 'DAVID', 'MERCHANT SIDE'}, name
        assert evidence and re.search(r'\[[^\]]+\]\[\w+\]', evidence), name
        gates[name] = (prior, prior_owner, now, owner)
    return gates, text


prior, _ = read_inventory(sys.argv[1])
current, text = read_inventory(sys.argv[2])
assert len(prior) == len(current) == 72
assert prior.keys() == current.keys()
assert all(prior[name][2:] == current[name][:2] for name in current)
assert all(row[:2] == row[2:] for row in current.values())
verdicts = Counter(row[2] for row in current.values())
owners = Counter(row[3] for row in current.values() if row[2] == 'NOT READY')
assert verdicts == {'READY': 29, 'NOT READY': 43}
assert owners == {'ENGINEER': 12, 'DAVID': 23, 'MERCHANT SIDE': 8}
unmet = text.split('### Unmet gates named by owner\n\n', 1)[1].split('## Complete David list', 1)[0]
for owner in owners:
    block = re.search(rf'\*\*{owner}\*\*\n\n((?:- .*\n)+)', unmet)
    assert block, owner
    names = [line.removeprefix('- ') for line in block[1].splitlines()]
    assert len(names) == len(set(names)) == owners[owner]
    assert set(names) == {name for name, row in current.items() if row[2:] == ('NOT READY', owner)}
print('Round 20 baseline: 29 READY / 43 NOT READY, of 72. NOT READY owners: 12 ENGINEER / 23 DAVID / 8 MERCHANT SIDE.')
print('Round 21: 29 READY / 43 NOT READY, of 72. NOT READY owners: 12 ENGINEER / 23 DAVID / 8 MERCHANT SIDE.')
print('0 added, 0 dropped, 0 verdict changes, 0 owner changes, 0 ownerless, 72 cited dispositions.')
print('All 43 NOT READY gates appear once under their assigned owner in the closing statement.')
