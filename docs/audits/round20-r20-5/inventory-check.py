from collections import Counter
from pathlib import Path
import re
import sys


def read_gate_table(filename, model):
    index = model.index('Gate')
    result = {}
    for line in Path(filename).read_text().splitlines():
        fields = [field.strip() for field in line.strip('|').split('|')]
        if fields[:len(model)] == model:
            continue
        if len(fields) != len(model) + 1 or fields[index + 1] not in {'READY', 'NOT READY'}:
            continue
        name = fields[index]
        assert name not in result, name
        assert fields[-1] and re.search(r'\[[^\]]+\]', fields[-1]), name
        result[name] = tuple(fields[1:-1])
    return result


old = read_gate_table(sys.argv[1], ['Gate', 'Verdict', 'Owner'])
new = read_gate_table(sys.argv[2], ['Gate', 'Round 19 verdict', 'Round 19 owner', 'Round 20 verdict', 'Round 20 owner'])
assert len(old) == len(new) == 72
assert old == {name: values[:2] for name, values in new.items()}
assert new.keys() == old.keys()
verdicts = Counter(values[2] for values in new.values())
owners = Counter(values[3] for values in new.values() if values[2] == 'NOT READY')
assert verdicts == {'READY': 29, 'NOT READY': 43}
assert owners == {'ENGINEER': 12, 'DAVID': 23, 'MERCHANT SIDE': 8}
changed_verdict = [name for name, values in new.items() if values[0] != values[2]]
changed_owner = [name for name, values in new.items() if values[1] != values[3]]
assert changed_verdict == changed_owner == []
verdict_text = Path(sys.argv[2]).read_text().split('### Unmet gates named by owner', 1)[1].split('## Complete David list', 1)[0]
for owner in owners:
    owner_block = re.search(rf'\*\*{owner}\*\*\n\n((?:- .*\n)+)', verdict_text)
    assert owner_block, owner
    confirmed = {line.removeprefix('- ') for line in owner_block.group(1).splitlines()}
    assert confirmed == {name for name, values in new.items() if values[2:] == ('NOT READY', owner)}
print('Round 19 matches the stated baseline on all 72 gate names with zero ownerless gates.')
print('Round 20 29 READY / 43 NOT READY, of 72. NOT READY: 12 ENGINEER / 23 DAVID / 8 MERCHANT SIDE.')
print('Added: 0. Dropped: 0. Verdict changes: 0. Owner changes: 0. Evidence citations: 72.')
print('All 43 unmet gate names appear in the closing statement under their respective owners.')
