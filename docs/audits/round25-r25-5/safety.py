"""Verify Round 25 changed surfaces and the two isolated Club patches."""
from collections import Counter
from html import unescape
from pathlib import Path
import re
from subprocess import run
import sys

MAIN = '57b37be469569b909095172de0cd5bc392a755b8'
CLUB = 'ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2'
FIX = 'c9487688007089334910d9d37ddf19e170526c48'
MARKETING = '5d80e59c2e8411774401bd0292e82f88708c6132'
LANES = [
    '74e824b7f40296ee4789e47c36d012b1c1a5571a',
    '2737ee941484f7df4eaa525648643dad7015820f',
    '1a6d150061879c4782f9432b91793be9daabf097',
    '8d635c7590a2affa61368f41a272afe43f53dc25',
]
APP_TERMS = re.compile(r'\b(?:direct[-_ ]?messag(?:e|ing)|private[-_ ]?messag(?:e|ing)|group[-_ ]?chat|child[-_ ]?messag(?:e|ing)|family[-_ ]?thread|moderation records|60.days|12.months|child.tagged|account deletion)\b', re.I)
CONTENT_TERMS = re.compile(r'\b(?:dear\s+jesus|occult|witchcraft|sorcery|horror|haunted|possessed|jump scare|scary|nightmare|devil|satan|demons?|lucifer|beelzebub|fear.as.entertainment)\b', re.I)


def git(*args):
    return run(['git', *args], check=True, capture_output=True).stdout


def delta(before, after, *paths):
    return git('diff', '--name-only', before, after, '--', *paths).decode().splitlines()


def inspect(text, label, pattern):
    hits = pattern.findall(text)
    assert not hits, (label, hits)
    print(f'{label}: 0 matches')


for number, head in enumerate(LANES, 1):
    paths = delta(MAIN, head)
    source = [path for path in paths if not path.startswith('docs/')]
    print(f'git diff --name-only {MAIN} {head}: R25-{number}: {len(paths)} total; {len(source)} source paths')
    expected = delta(MAIN, MARKETING) if number == 3 else []
    assert source == expected

print(f'git diff --shortstat {MAIN} {MARKETING}: {git("diff", "--shortstat", MAIN, MARKETING).decode().strip()}')
assert len(delta(MAIN, MARKETING)) == 25
added = Counter()
for path in delta(MAIN, MARKETING):
    changes = {sign: Counter() for sign in ('+', '-')}
    diff = git('diff', '--no-color', '--unified=0', MAIN, MARKETING, '--', path)
    for entry in diff.decode().splitlines():
        if entry.startswith(('+', '-')) and not entry.startswith(('+++', '---')):
            changes[entry[0]].update(t.strip() for t in re.findall(r'>([^<>]+)<', unescape(entry)) if t.strip())
    added.update(changes['+'] - changes['-'])
for item, count in sorted(added.items()):
    print(f'Added source HTML text, {count} occurrences: {item}')
inspect('\n'.join(added), 'Marketing added visible text prohibited-theme check', CONTENT_TERMS)
inspect('\n'.join(added), 'Marketing added visible text child-safety and retention check', APP_TERMS)

shield_patch = git('show', f'{LANES[1]}:docs/audits/round25-r25-2/shield-icons.patch')
print(run(['git', 'apply', '--numstat'], input=shield_patch, check=True, capture_output=True).stdout.decode().strip())
shield_added = []
scoped = False
for line in shield_patch.decode().splitlines():
    if line.startswith('diff --git'):
        scoped = '/src/' in line
    if scoped and line.startswith('+') and not line.startswith('+++'):
        shield_added.append(line)
shield_change = '\n'.join(shield_added)
labels = re.findall(r'alt="([^"]+)"', shield_change)
assert labels == ['Faith.', 'Courage.', 'Victory.'], labels
print(f'Shield patch accessibility labels: {labels}')
inspect(shield_change, 'Shield patch changed lines prohibited-theme check', CONTENT_TERMS)
inspect(shield_change, 'Shield patch changed lines child-safety and retention check', APP_TERMS)

patched_root = Path(sys.argv[1])
patch = git('show', f'{LANES[2]}:docs/audits/round25-r25-3/prayer-validator.patch')
print(run(['git', 'apply', '--numstat'], input=patch, check=True, capture_output=True).stdout.decode().strip())
paths = delta(CLUB, FIX)
for path in paths:
    assert (patched_root / path).read_bytes() == git('show', f'{FIX}:{path}'), path
    print(f'Prayer patch reproduction matches tested Git blob {FIX}:{path}')
assert len(paths) == 4
migration = next(path for path in paths if path.startswith('supabase/migrations/'))
sql = (patched_root / migration).read_text()
exact = [f'{i}: {line.strip()}' for i, line in enumerate(sql.splitlines(), 1) if "starts_with(" in line and "'Dear God,'" in line]
assert len(exact) == 7
print(f'Exact prefix checks in {migration}\n' + '\n'.join(exact))
inspect(sql, 'Prayer migration child-safety and retention check', APP_TERMS)
form_path = 'club-app/src/components/FamilyFaithAdmin.tsx'
form_diff = git('diff', '--unified=0', CLUB, FIX, '--', form_path).decode()
print(f'git diff --unified=0 {CLUB} {FIX} -- {form_path}\n{form_diff}')
inspect(form_diff, 'Family Faith form child-safety and retention check', APP_TERMS)
inspect(form_diff, 'Family Faith form prohibited-theme check', CONTENT_TERMS)
assert delta(CLUB, FIX, 'club-app/public', 'supabase/seed.sql', 'supabase/seed') == []
print('git diff --name-only on Club public artwork and seed paths: 0 changed files')
for line in git('show', f'{CLUB}:club-app/DIGITAL_BOOK_READER.md').decode().splitlines():
    if 'page 37' in line.lower() or 'Jesus,' in line:
        print(f'Historical reader proof record: {line.strip()}')
pdf = 'Dustin_Courageous_Book1_KDP_Production_Proof.pdf'
copies = [path for path in git('ls-tree', '-r', '--name-only', CLUB).decode().splitlines() if path.endswith(pdf)]
assert not copies
print(f'git ls-tree exact PR #2: {len(copies)} tracked copies of {pdf}')
print('Reviewed production-source delta, shield art-only patch and exact validator patch. No new child/adult chat, tagging, retention, trophy or deletion surface. App runtime acceptance is a separate work line.')
