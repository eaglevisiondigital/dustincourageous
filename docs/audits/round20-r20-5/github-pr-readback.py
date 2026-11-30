import json
import re
import sys
from pathlib import Path


def objects(item):
    if isinstance(item, dict):
        yield item
        for child in item.values():
            yield from objects(child)
    elif isinstance(item, list):
        for child in item:
            yield from objects(child)


for number, filename in zip((2, 3), sys.argv[1:]):
    content = Path(filename).read_text()
    candidates = []
    for block in re.findall(r'<script\b[^>]*type="application/json"[^>]*>(.*?)</script>', content, re.S):
        if f'"number":{number}' not in block:
            continue
        for item in objects(json.loads(block)):
            if item.get('number') == number and {'state', 'headSha', 'baseSha', 'mergedTime', 'mergeCommitSha'} <= item.keys():
                candidates.append(item)
    (item,) = candidates
    fields = ('number', 'state', 'headSha', 'headBranch', 'baseSha', 'mergedTime', 'mergeCommitSha')
    print(json.dumps({field: item[field] for field in fields}, separators=(',', ':')))
