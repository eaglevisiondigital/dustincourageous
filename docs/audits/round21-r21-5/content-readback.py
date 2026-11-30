import re
import subprocess
import sys
from pathlib import Path


ref, bundle_name, report_name = sys.argv[1:]
bundle = Path(bundle_name).read_text()
report = Path(report_name).read_text()
rules = {
    'Hard child-safety rule': 'never any direct message between a child and any adult outside the family, ever, and no non-monitored adult-child conversation; child-targeted church content goes to the family thread with the child tagged.',
    'Retention ruling': 'messages visible in the thread for 60 days; moderation and safety records archived 12 months; rewards and trophies permanent in the trophy room; full deletion on account deletion.',
}
for label, rule in rules.items():
    assert rule in bundle and rule in report, label
    print(f'PASS {label} verbatim: {rule}')
assert 'all 25 items closed' in bundle and 'all 25' in report.lower()
print('PASS all 25 app decision-walk items recorded as closed on the separate design line.')


def grep(label, pattern, paths, expected_match):
    argv = ['git', 'grep', '-IinE', pattern, ref, '--', *paths]
    print('$ ' + repr(argv))
    result = subprocess.run(argv, capture_output=True, text=True, check=False)
    assert result.returncode in (0, 1), result.stderr
    rows = result.stdout.splitlines()
    print(f'{"PASS" if bool(rows) == expected_match else "FAIL"} {label} ({len(rows)} matches)')
    for row in rows:
        print(row)
    return rows


paths = ['club-app/src', 'supabase/migrations', ':(exclude)*database.types.ts']
hits = grep('Exact Dear God comma openings and prompts', 'Dear[[:space:]]+God,', paths, True)
assert hits
assert not grep('Dear Jesus and enumerated forbidden themes', 'Dear[[:space:]]+Jesus\\b|\\b(occult|witchcraft|sorcery|horror|haunted|possessed|jump scare|scary|nightmare|devil|satan|demon|lucifer|beelzebub)\\b', paths, False)
fear = grep('Fear wording requires contextual review', 'Fear|afraid', ['club-app/src', ':(exclude)*database.types.ts'], True)
assert all(re.search(r'BookOneActivityZone\.tsx|scriptureScramble\.(tsx|ts)|PicturePuzzle', row, re.IGNORECASE) for row in fear), 'Review source fear matches outside the known book, coloring, scripture and picture fixtures'
assert not grep('No child-facing private-message control or private-thread identifier in tracked Club UI and migrations', '\\b(direct[-_ ]?messag(e|ing)|private[-_ ]?messag(e|ing)|group[-_ ]?chat|child[-_ ]?messag(e|ing)|family[-_ ]?thread)\\b', paths, False)
