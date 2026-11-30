from collections import Counter
from subprocess import check_output

verdicts = {'READY', 'NOT READY'}
owners = {'ENGINEER', 'DAVID', 'MERCHANT SIDE'}

def git(*args):
    return check_output(['git', *args], text=True)

def cells(line):
    return [part.strip() for part in line.split('|')[1:-1]]

def rows(content, begin='', end=''):
    if begin:
        content = content.split(begin, 1)[1]
    if end:
        content = content.split(end, 1)[0]
    return [cells(line) for line in content.splitlines() if line.startswith('|')]

def keyed(pairs):
    result = {}
    for name, states in pairs:
        assert name not in result, name
        for verdict, owner in states:
            assert verdict in verdicts and owner in owners
        result[name] = tuple(states)
    return result

def inventory(round_number):
    ref = f'origin/r{round_number}-5'
    path = f'docs/launch/2026-11-30-round{round_number}-launch-gate-inventory.md'
    return ref, path, git('show', f'{ref}:{path}')

sources = {round_number: inventory(round_number) for round_number in range(15, 20)}
r15 = sources[15][2]
prior_sitting = [
    (f'Sitting {row[0]} · {row[2]}', [(row[5], row[1])])
    for row in rows(r15, '## Activation Input Pack', '## Ordered engineering run')
    if len(row) == 6 and row[5] in verdicts
]
prior_launch = [
    (row[0], [(row[1], row[2])])
    for row in rows(r15, '## Launch gates', '## December 3')
    if len(row) == 4 and row[1] in verdicts
]
prior_production = [
    (row[1], [(row[2], row[3])])
    for row in rows(r15, '## Production activation sequence')
    if len(row) == 5 and row[2] in verdicts
]
prior = keyed(prior_sitting + prior_launch + prior_production)
assert (len(prior_sitting), len(prior_launch), len(prior_production)) == (20, 38, 8)
rounds = {
    n: keyed(
        (row[0], [(row[1], row[2])])
        for row in rows(sources[n][2], '## Launch gates')
        if len(row) >= 4 and row[1] in verdicts
    )
    for n in range(16, 20)
}
crosswalk_ref = 'origin/r17-1'
crosswalk_path = 'docs/audits/round17-r17-1/gate-crosswalk.md'
crosswalk = git('show', f'{crosswalk_ref}:{crosswalk_path}')
mapping = [row for row in rows(crosswalk, '# Round 15 to Round 16 gate crosswalk', '### Engineer-owned') if len(row) == 5 and row[3] in verdicts]
assert len(mapping) == 72
assert set(prior) == {old for old, _, disposition, _, _ in mapping if disposition != 'ADDED'}
assert keyed((new, [(verdict, owner)]) for _, new, _, verdict, owner in mapping) == rounds[16]
for old, new, disposition, verdict, owner in mapping:
    if disposition != 'ADDED':
        assert prior[old] == ((verdict, owner),), (old, new, disposition, prior[old])

foundation_ref = 'origin/r19-1'
foundation_path = 'docs/audits/round19-r19-1/gate-comparison.md'
foundation = git('show', f'{foundation_ref}:{foundation_path}')
baseline = keyed(
    (row[0], [(row[1], row[2]), (row[3], row[4])])
    for row in rows(foundation) if len(row) == 5 and row[1] in verdicts
)
assert set(baseline) == set(rounds[19])
assert rounds[16] == rounds[17] == rounds[18]
for name, (r17, r18) in baseline.items():
    assert rounds[17][name] == (r17,)
    assert rounds[18][name] == (r18,)
changes = {
    name: (rounds[18][name][0], rounds[19][name][0])
    for name in rounds[19] if rounds[18][name] != rounds[19][name]
}
assert changes == {
    'Gift Box shipping and handling rate': (('NOT READY', 'DAVID'), ('NOT READY', 'ENGINEER')),
    'Gift Box isolated test quote': (('NOT READY', 'DAVID'), ('READY', 'DAVID')),
}
original_counts = Counter(row[0][0] for row in prior.values())
assert original_counts == {'READY': 24, 'NOT READY': 42}
print(f'Round 15: 20 sitting rows + 38 launch rows + 8 production activation rows = {len(prior)} unique; READY={original_counts["READY"]}; NOT READY={original_counts["NOT READY"]}')
for n, data in rounds.items():
    verdict_counts = Counter(row[0][0] for row in data.values())
    unmet_owners = Counter(owner for ((verdict, owner),) in data.values() if verdict == 'NOT READY')
    print(f'Round {n}: {len(data)} unique; READY={verdict_counts["READY"]}; NOT READY={verdict_counts["NOT READY"]}; ' + '; '.join(f'{owner}={unmet_owners[owner]}' for owner in ('ENGINEER', 'DAVID', 'MERCHANT SIDE')))
print('R15→R16: 66 original names mapped; 2 split parents; 4 additions; 0 retired; 0 merged; 0 mapped verdict or owner changes')
print('R16→R17→R18: exact name/verdict/owner records identical')
print(f'R19-1 established baseline vs R19-5: {len(baseline)} exact names match; baseline-only=0; R19-5-only=0; ownerless=0')
for name, (old, new) in changes.items():
    print(f'{name}: {" / ".join(old)} → {" / ".join(new)}')
print('Other R18→R19 movements: verdict=0; owner=0; name=0')
engineer = [name for name, (state,) in rounds[19].items() if state == ('NOT READY', 'ENGINEER')]
assert len(engineer) == 12
