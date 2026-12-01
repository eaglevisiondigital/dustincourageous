"""Re-issue the immutable Round 25 inventory with explicit Round 26 dispositions."""
from collections import Counter
import json
from pathlib import Path
import re
import sys


baseline, delta, output = map(Path, sys.argv[1:])
prior = baseline.read_text()
record = json.loads(delta.read_text())
prior_head = 'ad4a91de000cd5b16b8d629fb902f99406b5afef'
prior_url = f'https://github.com/eaglevisiondigital/dustincourageous/blob/{prior_head}/docs/audits/round25-r25-5/'


def rows(section, width):
    lines = [line[2:-2].split(' | ') for line in section.splitlines() if line.startswith('| ') and line.endswith(' |')]
    assert all(len(row) == width for row in lines), lines
    return lines[2:]


def table(header, entries):
    def line(row):
        return '| ' + ' | '.join(row) + ' |'
    return '\n'.join([line(header), line(['---'] * len(header)), *map(line, entries)])


prior_table, rest = prior.split('## PR #2 target decision', 1)
prior_rows = rows(prior_table, 6)
assert len(prior_rows) == len({row[0] for row in prior_rows}) == 72
old_owners = Counter(row[4] for row in prior_rows if row[3] == 'NOT READY')
assert old_owners == {'ENGINEER': 7, 'DAVID': 21, 'MERCHANT SIDE': 8}, old_owners
updated = record['rows']
engineer_names = {row[0] for row in prior_rows if row[3:5] == ['NOT READY', 'ENGINEER']}
assert engineer_names <= updated.keys(), engineer_names - updated.keys()
assert updated.keys() <= {row[0] for row in prior_rows}

current = []
changes = []
for name, _, _, verdict, owner, old in prior_rows:
    update = updated.get(name, {})
    new_verdict = update.get('verdict', verdict)
    new_owner = update.get('owner', owner)
    if (verdict, owner) != (new_verdict, new_owner):
        changes.append((name, verdict, owner, new_verdict, new_owner))
        assert update.get('evidence'), name
    if verdict == 'NOT READY' and owner in ('DAVID', 'MERCHANT SIDE'):
        assert (verdict, owner) == (new_verdict, new_owner), name
    if name in engineer_names:
        assert update.get('evidence'), name
    evidence = update.get('evidence', old)
    if verdict == 'NOT READY' and owner in ('DAVID', 'MERCHANT SIDE'):
        evidence = evidence.replace('[Current intake][r25-4]', '[Round 26 intake][r26-4]')
        evidence = evidence.replace('[Current intake][r25-1]', '[Round 26 intake][r26-1]')
    assert evidence
    current.append([name, verdict, owner, new_verdict, new_owner, evidence])

verdicts = Counter(row[3] for row in current)
owners = Counter(row[4] for row in current if row[3] == 'NOT READY')
assert set(verdicts) <= {'READY', 'NOT READY'}
assert set(owners) <= {'ENGINEER', 'DAVID', 'MERCHANT SIDE'}
assert sum(owners.values()) == verdicts['NOT READY']

refs_section = rest.find('\n[activation]:')
assert refs_section > 0
rest, refs_text = rest[:refs_section], rest[refs_section:]
refs = dict(re.findall(r'^\[([^\]]+)\]: (\S+)$', refs_text, re.MULTILINE))
refs = {label: uri if re.match(r'^[a-z][\w+.-]*:', uri) else prior_url + uri for label, uri in refs.items()}
refs.update(record['links'])
decision, david = rest.split('## Complete David list', 1)
assert 'STILL WAITING' in decision and 'FORM A, MERGE AS TARGETED' in decision and 'FORM B, RETARGET FIRST' in decision
assert 'outside the 72 gates' in decision
open_david = rows(david, 3)
david_names = {row[0] for row in open_david}
assert len(open_david) == len(david_names) == 24
assert {row[0] for row in current if row[3:5] == ['NOT READY', 'DAVID']} <= david_names
assert {'PR #2 target ruling', 'Original November 28 go-live list', 'Book One page 37 corrected edition artwork'} <= david_names
assert all(len(row) == 3 and row[1] == 'DAVID' and row[2] for row in open_david)
rest = rest.replace('[Current intake][r25-4]', '[Round 26 intake][r26-4]').replace('[Current intake][r25-1]', '[Round 26 intake][r26-1]')
rest = rest.replace('[R25-1][r25-1]', '[R26-1][r26-1]').replace('[R25-1 intake][r25-1]', '[Round 26 intake][r26-1]')
rest = rest.replace('[R25-4 landing and exact pack][r25-4]', '[R26-4 landing and exact pack][r26-4]')
rest = rest.replace('[Current quoted rates][quotes]', '[Current quoted rates][r26-quotes]')

header = [
    'Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · `codex/r26-5` from `main 57b37be469569b909095172de0cd5bc392a755b8`.',
    '',
    '# Round 26 launch-gate inventory',
    '',
    f'**NOT READY.** {verdicts["READY"]} READY / {verdicts["NOT READY"]} NOT READY of 72. Open gates have {owners["ENGINEER"]} ENGINEER / {owners["DAVID"]} DAVID / {owners["MERCHANT SIDE"]} MERCHANT SIDE owners. {len(changes)} verdict or owner changes from Round 25. The PR #2 decision is outside the 72. [Executed reconciliation](gate-reconciliation.log) · [Round 25 inventory](' + prior_url + 'launch-gate-inventory.md)',
    '',
    record['payment'],
    '',
    '[Consolidation evidence and named gaps](README.md)',
    '',
]

rendered = '\n'.join(header) + '\n' + table(['Gate', 'R25 verdict', 'R25 owner', 'R26 verdict', 'R26 owner', 'R26 evidence and next action'], current)
if changes:
    rendered += '\n\n## Round 25 to Round 26 changes\n\n'
    rendered += table(['Gate', 'R25 verdict', 'R25 owner', 'R26 verdict', 'R26 owner', 'Evidence'], [list(change) + [updated[change[0]]['evidence']] for change in changes])
rendered += '\n\n## PR #2 target decision' + rest.rstrip() + '\n\n'
rendered += '\n'.join(f'[{label}]: {uri}' for label, uri in refs.items()) + '\n'
for label in re.findall(r'\]\[([^\[\]]+)\]', rendered):
    assert label in refs, label
output.write_text(rendered)

print(f'Baseline: {prior_head}')
print(f'Gate identities and order carried: {len(current)}/72')
print(f'R25 verdict and owner baseline: {len(prior_rows)}/72')
for name, old_verdict, old_owner, verdict, owner in changes:
    print(f'CHANGE {name}: {old_verdict} / {old_owner} -> {verdict} / {owner}')
print(f'R26 verdict or owner changes: {len(changes)}')
print(f'R26 verdicts: {verdicts["READY"]} READY / {verdicts["NOT READY"]} NOT READY of {len(current)}')
print(f'Open owners: {owners["ENGINEER"]} ENGINEER / {owners["DAVID"]} DAVID / {owners["MERCHANT SIDE"]} MERCHANT SIDE')
print(f'Engineer closing dispositions updated: {len(engineer_names)}/7')
print(f'Ownerless NOT READY gates: {sum(not row[4] for row in current if row[3] == "NOT READY")}')
print(f'Open David list: {len(open_david)} named steps, including all 21 David gates, the separate target ruling, original go-live list and historical artwork')
print('Separate target decision: STILL WAITING / HELD AT DAVID TARGET RULING; outside the 72 gates')
