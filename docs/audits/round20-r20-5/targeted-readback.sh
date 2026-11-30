#!/usr/bin/env bash
set -euo pipefail
club=$1
store=$2
bundle=$3
closing=$4
run_grep() {
  local status=0
  printf '$ '; printf '%q ' "$@"; printf '\n'
  "$@" || status=$?
  printf 'exit=%d\n' "$status"
  if (( status > 1 )); then return "$status"; fi
}
run_grep git grep -n -F 'Dustin Courageous LLC' "$club" -- club-app/src shared
run_grep git grep -n -F 'Dustin Courageous LLC' "$store" -- scripts/store-preview scripts/store-functions shared
run_grep git grep -IinE 'Dear[[:space:]]+God[[:punct:]]' "$club" -- club-app/src supabase/migrations ':(exclude)*database.types.ts'
run_grep git grep -IinE 'Dear[[:space:]]+Jesus\b|\b(occult|witchcraft|sorcery|horror|haunted|possessed|jump scare|scary|nightmare|devil|satan|demon|lucifer|beelzebub)\b' "$club" -- club-app/src supabase/migrations ':(exclude)*database.types.ts'
run_grep git grep -IinE 'Fear|afraid' "$club" -- club-app/src ':(exclude)*database.types.ts'
run_grep git grep -F -n "article.dataset.amazonUrl = ''" "$store" -- scripts/store-preview/store.mjs
run_grep git grep -F -n 'Source PDF: 39 pages' 2840e83 -- docs/book1/DIGITAL_EDITION_V04_SOURCE_PREPARATION.md
run_grep git grep -F -n 'Final reader order has 40 pages' 2840e83 -- docs/book1/DIGITAL_EDITION_V04_SOURCE_PREPARATION.md
printf '$ git show 41448a4:docs/launch/2026-11-29-round7-book-one-checkpoint.md; extract Round 16 canonical verification\n'
git show 41448a4:docs/launch/2026-11-29-round7-book-one-checkpoint.md | awk '/^## Round 16 checkpoint verification/ { show=1 } /^## Round 15 checkpoint verification/ { show=0 } show'
printf '$ TZ=America/Chicago date --date=\0472026-12-03 23:59:00\047 \047+%%A, %%B %%d, %%Y %%I:%%M %%p %%Z\047\n'
TZ=America/Chicago date --date='2026-12-03 23:59:00' '+%A, %B %d, %Y %I:%M %p %Z'
printf '$ Python exact child-safety and retention quotation comparison for attachment and Round 20 closing inventory\n'
python - "$bundle" "$closing" <<'PY'
from pathlib import Path
import sys

bundle, closing = (Path(name).read_text() for name in sys.argv[1:])
for label, phrase in {
    'Hard child-safety rule': 'never any direct message between a child and any adult outside the family, ever, and no non-monitored adult-child conversation; child-targeted church content goes to the family thread with the child tagged.',
    'Retention ruling': 'messages visible in the thread for 60 days; moderation and safety records archived 12 months; rewards and trophies permanent in the trophy room; full deletion on account deletion.',
}.items():
    assert phrase in bundle and phrase in closing, label
    print(f'PASS {label}: {phrase}')
assert 'all 25 items closed' in bundle and 'all 25 app decision-walk items' in closing
print('PASS all 25 app decision-walk items carried as closed')
PY
