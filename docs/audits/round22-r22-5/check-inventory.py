import re
import sys
from collections import Counter
from pathlib import Path


OWNERS = ('ENGINEER', 'DAVID', 'MERCHANT SIDE')
VERDICTS = ('READY', 'NOT READY')


def read_inventory(path):
    text = Path(path).read_text()
    gate_table = text.split('## Launch gates\n\n', 1)[1].split('\n## ', 1)[0]
    gates = {}
    for line in gate_table.splitlines()[2:]:
        if not line.startswith('|'):
            continue
        name, prior, prior_owner, current, owner, evidence = [
            field.strip() for field in line[1:-1].split('|')
        ]
        assert name not in gates, name
        assert prior in VERDICTS and current in VERDICTS, name
        assert prior_owner in OWNERS and owner in OWNERS, name
        assert re.search(r'\[[^\]]+\]\[[\w-]+\]', evidence), name
        gates[name] = (prior, prior_owner, current, owner)
    return text, gates


def summarize(label, gates):
    verdicts = Counter(row[2] for row in gates.values())
    owners = Counter(row[3] for row in gates.values() if row[2] == 'NOT READY')
    print(f'{label}: {verdicts["READY"]} READY / {verdicts["NOT READY"]} NOT READY, of {len(gates)}. '
          f'NOT READY: {" / ".join(f"{owners[owner]} {owner}" for owner in OWNERS)}.')
    return verdicts, owners


_, previous = read_inventory(sys.argv[1])
text, current = read_inventory(sys.argv[2])
assert len(previous) == len(current) == 72
assert previous.keys() == current.keys()
assert all(previous[name][2:] == current[name][:2] for name in previous)
assert sum(row[2] == 'READY' for row in previous.values()) == 29
assert Counter(row[3] for row in previous.values() if row[2] == 'NOT READY') == {
    'ENGINEER': 12, 'DAVID': 23, 'MERCHANT SIDE': 8
}
summarize('Round 21 reconciled baseline', previous)
verdicts, owners = summarize('Round 22', current)

verdict_changes = [name for name, row in current.items() if row[0] != row[2]]
owner_changes = [name for name, row in current.items() if row[1] != row[3]]
for name in dict.fromkeys(verdict_changes + owner_changes):
    prior, prior_owner, now, owner = current[name]
    print(f'Changed gate: {name}. {prior} ({prior_owner}) -> {now} ({owner}).')
print(f'0 added, 0 dropped, {len(verdict_changes)} verdict changes, {len(owner_changes)} owner changes, '
      f'0 ownerless, {len(current)} cited dispositions.')

unmet = text.split('### Unmet gates named by owner\n\n', 1)[1].split('## Complete David list', 1)[0]
for owner in OWNERS:
    actual = re.search(rf'\*\*{owner}\*\*\n\n((?:- .*\n)+)', unmet)
    if not owners[owner]:
        assert actual is None, owner
        continue
    assert actual, owner
    names = [line.removeprefix('- ') for line in actual[1].splitlines()]
    assert len(names) == len(set(names)) == owners[owner], owner
    assert set(names) == {name for name, row in current.items() if row[2:] == ('NOT READY', owner)}, owner
print(f'All {verdicts["NOT READY"]} NOT READY gates appear once under their assigned owner in the closing statement.')
