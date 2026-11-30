import json
import re
import subprocess
import sys
import tomllib

MAIN, CLUB, STORE = sys.argv[1:4]
LOCKED = (
    "All sales final except damaged, defective, or wrong item. Items that arrive damaged "
    "or defective, or the wrong item shipped, will be replaced or refunded."
)


def run(*args):
    result = subprocess.run(args, capture_output=True, text=True)
    return result.returncode, result.stdout.rstrip()


def show(ref, path):
    code, output = run("git", "show", f"{ref}:{path}")
    if code:
        raise RuntimeError(f"git show {ref}:{path} returned {code}")
    return output


def check(label, observed, expected):
    verdict = "PASS" if observed == expected else "FAIL"
    print(f"{verdict} {label} {json.dumps(observed, ensure_ascii=False)}")


print("# Rulings ancestry")
for ref in (CLUB, STORE):
    for needle in (
        "37aa25f56c94810abaa78fb01e10548f5b2a417b",
        "4e6c73ae9e98f143261c850ca04e11c994ed7dd5",
        "f1e6bea", "9389ba6", "c7d712c", "d58e6e8", "c06b8f6", "9aa30f4", "02c1418",
    ):
        status, _ = run("git", "merge-base", "--is-ancestor", needle, ref)
        print(f"git merge-base --is-ancestor {needle} {ref} -> {status}")
    _, tree = run("git", "ls-tree", "-d", "--name-only", ref, "club-app")
    print(f"git ls-tree -d --name-only {ref} club-app -> {tree or '<empty>'}")

print("# Returns, membership and current copy")
for ref in (CLUB, STORE):
    for path in ("shipping-returns.html", "dustin-courageous-netlify/shipping-returns.html"):
        html = show(ref, path)
        match = re.search(r'<p id="direct-order-returns-policy">(.*?)</p>', html)
        found = match.group(1) if match else None
        check(f"git show {ref}:{path} #direct-order-returns-policy", found, LOCKED)
    tier_path = "shared/club-membership-tiers.json"
    tiers = json.loads(show(ref, tier_path))
    check(
        f"git show {ref}:{tier_path}",
        [(tier["sku"], tier["cents"], tier["interval"]) for tier in tiers],
        [("CLUB-CHILD", 999, "month"), ("CLUB-FAMILY", 1999, "month"), ("CLUB-MINISTRY", 4900, "month")],
    )
check(f"git show {CLUB}:shared/returns-policy.json", json.loads(show(CLUB, "shared/returns-policy.json")), LOCKED)
store_policy_path = "scripts/store-functions/store-preview/returns-policy.cjs"
check(f"git show {STORE}:{store_policy_path}", show(STORE, store_policy_path), f"module.exports = '{LOCKED}';")

for ref in (MAIN, CLUB, STORE):
    code, output = run("git", "grep", "-lFi", "Pre-Order Now", ref, "--", "*.html")
    paths = output.splitlines()
    print(f"git grep -lFi 'Pre-Order Now' {ref} -- '*.html' -> {code}, {len(paths)} matching paths")
    for path in paths:
        print(path)

print("# Club content wording")
for pattern in (r"Dear (God|Jesus),", r"\b(occult|witchcraft|sorcery|horror|haunted|possessed|jump scare|scary|nightmare|devil|satan|demon|lucifer|beelzebub)\b"):
    code, output = run("git", "grep", "-IinE", pattern, CLUB, "--", "club-app/src", ":(exclude)*database.types.ts")
    print(f"git grep -IinE {pattern!r} {CLUB} -- club-app/src ':(exclude)*database.types.ts' -> {code}")
    if output:
        print(output)

print("# Production publish and Club production guard")
for ref, path in ((MAIN, "netlify.toml"), (CLUB, "netlify.toml"), (CLUB, "club-app/netlify.toml")):
    config = tomllib.loads(show(ref, path))
    build = config.get("build", {})
    production = config.get("context", {}).get("production", {})
    print(f"git show {ref}:{path} -> {json.dumps({'publish': build.get('publish'), 'command': build.get('command'), 'production': production})}")

print("# Gift Box and book shipping configuration names")
for ref in (CLUB, STORE, *sys.argv[4:]):
    code, output = run("git", "grep", "-nIE", "STORE_GIFT_BOX_SHIPPING|giftBox(PerBoxCents|Rates)|book(Standard|Priority)PerBookCents", ref,
                       "--", "scripts/store-functions/store-preview/shipping.mjs", "club-app/src", "shared")
    print(f"git grep shipping checkout settings at {ref} -> {code}")
    if output:
        print(output)
