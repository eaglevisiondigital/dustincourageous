from pathlib import Path
import re
from subprocess import run
import sys


BASE = '57b37be469569b909095172de0cd5bc392a755b8'
CLUB = 'ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2'
R23_1 = '790f2c893cf3c0db22da1f6fc5ddc03718d1f0f6'
R23_2 = '89c342894529a94d0676a2c464e6c1982533e57e'
R23_3 = 'a1b3146fdb07f3b08a9c6c8293fb6f1a4704ec8c'
R23_4 = '8708e897d3ecffbfb676df0e2920f4ccdc1bf8bd'
HARD = 'never any direct message between a child and any adult outside the family, ever, and no non-monitored adult-child conversation; child-targeted church content goes to the family thread with the child tagged.'
RETENTION = 'messages visible in the thread for 60 days; moderation and safety records archived 12 months; rewards and trophies permanent in the trophy room; full deletion on account deletion.'


def git(*args):
    return run(['git', *args], capture_output=True, text=True, check=True).stdout


bundle = Path(sys.argv[1]).read_text()
for name, phrase in [('Hard child-safety rule', HARD), ('Retention ruling', RETENTION)]:
    assert phrase in bundle
    print(f'{name} (verbatim from Round 23 bundle): {phrase}')

for revision in (R23_1, R23_2, R23_3, R23_4):
    paths = git('diff', '--name-only', BASE, revision).splitlines()
    runtime = [path for path in paths if not path.startswith('docs/')]
    expected = 25 if revision == R23_3 else 0
    assert len(runtime) == expected and all(path.endswith('.html') for path in runtime)
    print(f'git diff --name-only {BASE} {revision}: {len(paths)} paths, {len(runtime)} served source paths, remainder under docs/.')

diff = git('diff', BASE, R23_3, '--', '*.html')
added = [line[1:] for line in diff.splitlines() if line.startswith('+') and not line.startswith('+++')]
removed = [line[1:] for line in diff.splitlines() if line.startswith('-') and not line.startswith('---')]
updated_text = {
    'Get Book #1 Updates', 'Get Pre-Order Updates', 'Explore Books Meet Dustin',
    '$69.99 plus shipping and handling. Per box: standard $15.00, priority $22.99, overnight $45.00. Website ordering is not open yet.',
    'Shipping & Returns Direct website orders are currently closed. The following policy applies to future direct website orders. Book purchases through third-party retailers or publishing platforms follow their applicable shipping and return policies. All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded. For questions, email info@dustincourageous.com .',
}
actual_text = {' '.join(re.sub('<[^>]*>', ' ', line).split()) for line in added}
assert actual_text == updated_text, actual_text
assert not any(re.search(r'prayer|Dear\s+(?:God|Jesus)|occult|horror|nightmare|devil|demon|child[-_ ]?(?:chat|messag)|retention', line, re.I) for line in added)
print(f'git diff {BASE} {R23_3} -- "*.html": {len(removed)} removed lines, {len(added)} added lines; exact visible text groups:')
for copy in sorted(actual_text):
    print(f'  {copy}')

patch = git('show', f'{R23_2}:docs/audits/round23-r23-2/shield-icons.patch')
paths = [line.split(' b/', 1)[1] for line in patch.splitlines() if line.startswith('diff --git')]
assert sorted(paths) == sorted([
    'club-app/public/assets/approved-ui/faith-courage-victory-faith.png',
    'club-app/public/assets/approved-ui/faith-courage-victory-courage.png',
    'club-app/public/assets/approved-ui/faith-courage-victory-victory.png',
    'club-app/src/App.tsx', 'club-app/src/approved-skin.css', 'club-app/tests/approvedSkin.test.mjs',
])
app = patch.split('diff --git a/club-app/src/App.tsx', 1)[1].split('diff --git', 1)[0]
labels = re.findall(r'^\+\s*<img[^\n]+alt="([^"]+)"', app, re.M)
old = re.findall(r'^-\s*<img[^\n]+alt="([^"]+)"', app, re.M)
assert old == ['Faith. Courage. Victory.'] and labels == ['Faith.', 'Courage.', 'Victory.']
assert all(not re.search(r'prayer|Dear\s+(?:God|Jesus)|occult|horror|nightmare|devil|demon|chat|messag|retention', line, re.I)
           for line in app.splitlines() if line.startswith('+') and not line.startswith('+++'))
print(f'git show {R23_2}:docs/audits/round23-r23-2/shield-icons.patch:')
for path in paths:
    print(f'  {path}')
print(f'Shield accessibility labels: {old[0]} -> {" ".join(labels)}; no prayer, messaging, retention or forbidden-theme source addition.')

for pattern, quantity in (
    ('Dear[[:space:]]+God,', 9),
    ('Dear[[:space:]]+Jesus|occult|witchcraft|sorcery|horror|haunted|possessed|jump scare|scary|nightmare|devil|satan|demon|lucifer|beelzebub', 0),
    (r'\b(direct[-_ ]?messag(e|ing)|private[-_ ]?messag(e|ing)|group[-_ ]?chat|child[-_ ]?messag(e|ing)|family[-_ ]?thread)\b', 0),
):
    args = ['git', 'grep', '-IinE', pattern, CLUB, '--', 'club-app/src', 'supabase/migrations', ':(exclude)*database.types.ts']
    outcome = run(args, capture_output=True, text=True)
    matches = outcome.stdout.splitlines()
    assert len(matches) == quantity, (pattern, matches)
    assert outcome.returncode == (0 if quantity else 1)
    print(f'$ {args!r}\nexit={outcome.returncode}; matches={len(matches)}')
    for match in matches:
        print(match)
