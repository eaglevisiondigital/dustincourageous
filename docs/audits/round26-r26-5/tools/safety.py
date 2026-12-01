"""Read the exact changed application surfaces for child safety and content rules."""
from collections import Counter
from html import unescape
import re
from subprocess import check_output
import sys


main, club, shield, prayer, club_marketing, *lanes = sys.argv[1:]
safety = re.compile(r'\b(?:direct[-_ ]?messag(?:e|ing)|private[-_ ]?messag(?:e|ing)|group[-_ ]?chat|child[-_ ]?messag(?:e|ing)|family[-_ ]?thread|moderation records|60.days|12.months|child.tagged|account deletion)\b', re.I)
content = re.compile(r'\b(?:dear\s+jesus|occult|witchcraft|sorcery|horror|haunted|possessed|jump scare|scary|nightmare|devil|satan|demons?|lucifer|beelzebub|fear.as.entertainment)\b', re.I)


def git(*args):
    return check_output(['git', *args], text=True)


def diff(before, after, *paths):
    return git('diff', '--name-only', before, after, '--', *paths).splitlines()


def check(text, label, pattern):
    hits = pattern.findall(text)
    print(f'{label}: {len(hits)} matches' + (f' {hits}' if hits else ''))
    assert not hits, (label, hits)


def additions(before, after, *paths):
    patch = git('diff', '--no-color', '--unified=0', before, after, '--', *paths)
    return '\n'.join(line[1:] for line in patch.splitlines() if line.startswith('+') and not line.startswith('+++'))


changed = []
for lane, head in enumerate(lanes, 1):
    paths = diff(main, head)
    source = [path for path in paths if not path.startswith('docs/')]
    print(f'git diff --name-only {main} {head}: R26-{lane}, {len(paths)} total paths, {len(source)} source paths')
    if source:
        print('\n'.join(source))
    changed.append(source)

assert len(lanes) == 4
assert not changed[0] and not changed[1] and not changed[3]
marketing = lanes[2]
assert len(changed[2]) == 25 and all(path.endswith('.html') for path in changed[2])
added = Counter()
for path in changed[2]:
    visible = {sign: Counter() for sign in ('+', '-')}
    for line in git('diff', '--no-color', '--unified=0', main, marketing, '--', path).splitlines():
        if line.startswith(('+', '-')) and not line.startswith(('+++', '---')):
            visible[line[0]].update(text.strip() for text in re.findall(r'>([^<>]+)<', unescape(line)) if text.strip())
    added.update(visible['+'] - visible['-'])
for text, count in sorted(added.items()):
    print(f'Marketing changed visible copy x{count}: {text}')
check('\n'.join(added), 'Marketing visible copy child-safety and retention check', safety)
check('\n'.join(added), 'Marketing visible copy prohibited-theme check', content)

club_boxes = diff(club, club_marketing)
assert sorted(club_boxes) == ['dustin-courageous-netlify/gift-box.html', 'gift-box.html'], club_boxes
club_box_delta = additions(club, club_marketing, *club_boxes)
for path in sorted(club_boxes):
    print(f'Club legacy candidate changed only {path}')
check(club_box_delta, 'Club legacy Gift Box copy child-safety and retention check', safety)
check(club_box_delta, 'Club legacy Gift Box copy prohibited-theme check', content)

print(f'git diff --name-status {club} {shield}\n' + git('diff', '--name-status', club, shield))
shield_paths = diff(club, shield)
assert set(shield_paths) == {
    'club-app/src/App.tsx', 'club-app/src/approved-skin.css', 'club-app/tests/approvedSkin.test.mjs',
    'club-app/public/assets/approved-ui/faith-courage-victory-faith.png',
    'club-app/public/assets/approved-ui/faith-courage-victory-courage.png',
    'club-app/public/assets/approved-ui/faith-courage-victory-victory.png',
}
shield_delta = additions(club, shield, 'club-app/src')
labels = re.findall(r'alt="([^"]+)"', shield_delta)
assert labels == ['Faith.', 'Courage.', 'Victory.'], labels
print(f'Shield accessibility labels in render order: {labels}')
check(shield_delta, 'Shield app source child-safety and retention check', safety)
check(shield_delta, 'Shield app source prohibited-theme check', content)

print(f'git diff --name-status {club} {prayer}\n' + git('diff', '--name-status', club, prayer))
prayer_paths = diff(club, prayer)
assert len(prayer_paths) == 4
migration, = [path for path in prayer_paths if path.startswith('supabase/migrations/')]
sql = git('show', f'{prayer}:{migration}')
exact = [(line, value.strip()) for line, value in enumerate(sql.splitlines(), 1) if 'starts_with(' in value and "'Dear God,'" in value]
assert len(exact) == 7, exact
for line, value in exact:
    print(f'{migration}:{line}: {value}')
check(sql, 'Prayer migration child-safety and retention check', safety)
form = 'club-app/src/components/FamilyFaithAdmin.tsx'
form_diff = additions(club, prayer, form)
print(f'Prayer admin form addition {form}:\n{form_diff}')
check(form_diff, 'Prayer admin form child-safety and retention check', safety)
check(form_diff, 'Prayer admin form prohibited-theme check', content)
assert not diff(club, prayer, 'club-app/public', 'supabase/seed.sql', 'supabase/seed')
print('Prayer candidate public artwork and seed paths: 0 changed files')
for value in git('show', f'{club}:club-app/DIGITAL_BOOK_READER.md').splitlines():
    if 'page 37' in value.lower():
        print(f'Historical Book One evidence: {value.strip()}')
proof = 'Dustin_Courageous_Book1_KDP_Production_Proof.pdf'
assert not [line for line in git('ls-tree', '-r', '--name-only', club).splitlines() if line.endswith(proof)]
print(f'Exact Club Git tree: 0 copies of {proof}')
print('The scoped application deltas add no child/adult messaging, child tagging, moderation, retention, trophy or account deletion paths.')
