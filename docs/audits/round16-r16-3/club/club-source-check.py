import hashlib
import json
import re
import subprocess
import tomllib
from pathlib import Path
from html.parser import HTMLParser

repo = Path.cwd()
policy = 'All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.'
policy_paths = ('shipping-returns.html','dustin-courageous-netlify/shipping-returns.html')

class Policy(HTMLParser):
    text = []
    selected = False
    def handle_starttag(self, tag, attrs):
        if dict(attrs).get('id') == 'direct-order-returns-policy':
            self.selected = True
    def handle_endtag(self, tag):
        if self.selected and tag == 'p':
            self.selected = False
    def handle_data(self, value):
        if self.selected:
            self.text.append(value)

def run_git(*args):
    return subprocess.check_output(['git', '-C', repo, *args], text=True)

print('Club candidate', run_git('rev-parse','HEAD').strip())
package = 'docs/audits/round6-r6-2/DAVID_TEST.md'
print('Package path', package)
print('Package commit',run_git('log','-1','--format=%H','--',package).strip())
print('Package SHA-256',hashlib.sha256((repo/package).read_bytes()).hexdigest())
print(run_git('show',f'HEAD:{package}'))

print('Club insertion-content and variants search:')
for file in policy_paths:
    document = Policy()
    document.text = []
    document.feed((repo/file).read_text())
    text = ''.join(document.text).strip()
    assert text == policy, (file, text)
    print(file+'#direct-order-returns-policy',text)
source = json.loads((repo/'shared/returns-policy.json').read_text())
assert source == policy
print('shared/returns-policy.json',source)
for file,count in {'club-app/src/components/FamilyStore.tsx':2, 'club-app/src/components/OrderHistoryCard.tsx':1}.items():
    uses = [(i,line.strip()) for i,line in enumerate((repo/file).read_text().splitlines(),1) if '{returnsPolicy}' in line]
    assert len(uses)==count
    for i,line in uses: print(f'{file}:{i}',line)
print('Club returns variant source paths:', run_git('grep','-IilE','all sales final|damaged|wrong item|replaced or refunded|returnsPolicy','HEAD','--','*.html','club-app/src','shared',':(exclude)docs/**').strip())

sourcefile = 'shared/club-membership-tiers.json'
club = run_git('show',f'HEAD:{sourcefile}').encode()
store = run_git('show',f'origin/store:{sourcefile}').encode()
assert club == store
print(f'Club and Store {sourcefile} exact SHA-256:',hashlib.sha256(club).hexdigest())
for tier in json.loads(club):
    print(tier['option'],tier['cents'],tier['interval'])

for file in ('netlify.toml','club-app/netlify.toml'):
    netlify = tomllib.loads((repo/file).read_text())
    guard = netlify['context']['production']
    assert guard['ignore'] == 'exit 0' and guard['command'] == 'exit 1'
    assert netlify['build']['publish'] == 'dist'
    assert {'from': '/*','to': '/index.html','status': 200} in netlify['redirects']
    exits=[subprocess.run(['bash','-c',guard[field]],check=False).returncode for field in ['ignore','command']]
    assert exits == [0,1]
    print(file, 'production guard exit codes', exits, 'preview publishes dist with SPA route')
marketing=tomllib.loads(run_git('show','origin/main:netlify.toml'))
assert marketing['build']['publish'] == '.' and marketing['build']['command']=='node scripts/social-preview.cjs'
print("main netlify.toml", marketing['build']['publish'], marketing['build']['command'])

club_pathspec=['club-app/src',':(exclude)club-app/src/types/database.ts']
prayers=run_git('grep','-In','-E','Dear (God|Jesus),','HEAD','--',*club_pathspec)
for line in prayers.splitlines(): print(line[:420])
assert 'Dear Jesus,' not in prayers
for pattern in [r'\b(occult|witchcraft|sorcery|horror|haunted|possessed|jump scare|scary|nightmare|devil|satan|demon|lucifer|beelzebub)\b']:
    checked=subprocess.run(['git','-C',repo,'grep','-IinE',pattern,'HEAD','--',*club_pathspec],capture_output=True,text=True)
    assert checked.returncode == 1, checked.stdout
    print('Zero Club frontend matches',pattern)
