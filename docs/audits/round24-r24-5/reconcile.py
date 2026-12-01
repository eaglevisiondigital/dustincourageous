from collections import Counter
from pathlib import Path
from subprocess import check_output

BASE = "da663a402e89415213ff95b29bebfd59da3a176a"
DIRECTORY = "docs/audits/round23-r23-5"
GITHUB = "https://github.com/eaglevisiondigital/dustincourageous/blob"
R24 = {
    "r24-1": f"{GITHUB}/f9b13913d1dda74755904a68299c63da6bf7727b/docs/audits/round24-r24-1/README.md",
    "r24-2": f"{GITHUB}/1ccfb6226f1d81287260aa808567face4451f402/docs/audits/round24-r24-2/README.md",
    "r24-3": f"{GITHUB}/3c5f1f5ac8dc9e87c230168d064e9a47f3313780/docs/audits/round24-r24-3/README.md",
    "r24-4": f"{GITHUB}/fbaa3eb6d66d7ce1918f12cac03851547b4c8b84/docs/launch/2026-12-01-round24-nmi-activation.md",
    "r24-4-landing": f"{GITHUB}/fbaa3eb6d66d7ce1918f12cac03851547b4c8b84/docs/launch/2026-12-01-round24-nmi-activation.md#landing-at-execution",
}
DISPOSITIONS = {
    "Sitting C · Original order and subscription linkage": "R24-4 activation: after merchant authorization, C's first Sale and independent renewal contracts and approved lookup, and David's approvals and access, obtain the first authorized charge for each tier. Correlate the original order, first transaction, subscription and distinct renewal using sanctioned records. The draft local duplicate case produced the same synthetic order and subscription.",
    "Production marketing copy and honesty": "Marketing release engineering: 25 staged pages passed HTML/build and local hosted checks, including both Gift Box displays and both verbatim returns insertions. Deploy the corrected source through an authorized production release and verify the hosted revision, every affected CTA and both duplicated placements. Current Netlify production is the previous source.",
    "Production and closed-session reconciliation": "Production order recovery engineering: implement approved transactional claim and result storage and authenticated buyer-bound recovery on an authorized guarded Store candidate. Verify independent deployed workers, closed sessions, cross-buyer denial and sanctioned provider correlation. Current production has zero Store functions. The exact draft's local production and branch probes returned HTTP 404 and zero storage opens.",
    "Guarded Store production runtime and secret destination": "Production integration engineering: establish the approved Functions secret destination and transactional storage, wire the buyer-authenticated fail-closed production entry on a separately authorized Store candidate and verify orders, fulfillment, entitlement and signed renewals. Exact PR #3 is preview-only and its local guard returned HTTP 404 with zero storage opens.",
    "Authorized provider test-mode proof": "R24-4 activation: run the pinned normal caller for each independently authorized A/B case after matched sandbox fields, authority, compatible hosted fields, sanctioned methods, case approvals and lookup land. C adds the first-charge contract and each independent linked renewal. Both shirt Sales need the separately approved shirt quote. R24-4 recorded zero NMI calls and zero proved test-mode steps.",
    "Post-credential sandbox reconciliation": "R24-4 activation: after the eligible provider runs, reconcile browser, Function, isolated ledger, authorized provider lookup and each linked-renewal record. End isolated secure entry afterward. Local fixture receipts and replays are rehearsal evidence.",
    "Post-credential production verification": "Production verification engineering: after guarded integration, approved secret destination, durable recovery, merchant account and VAR and David's secure entry, verify field presence by name, paid-state buyer-bound recovery, provider reconciliation, fulfillment, entitlement and signed renewals. David's separate live-switch word remains last.",
}
ACTIVATION = set(DISPOSITIONS) - {
    "Production marketing copy and honesty",
    "Production and closed-session reconciliation",
    "Guarded Store production runtime and secret destination",
}
FRESH = {
    "Production marketing hold and both draft PRs": "Current GitHub checks show PR #2 and #3 open draft and unmerged. Netlify production main has `available_functions:[]`. [Current read-back][current-heads] · [R24-1][r24-1]",
    "Store Club tiers": "Exact PR #3 local catalog returns `999/1999/4900` cents monthly for child, family and ministry or homeschool. [Executed catalog check][quotes]",
    "Club signup monthly prices": "Exact PR #2 tier source matches `999/1999/4900` monthly cents, agreeing with the exact-head signup render. [Line and render read-back][standing]",
    "Family Settings monthly prices": "Exact PR #2 tier source and the exact-head guardian settings render agree on `999/1999/4900` monthly cents. [Line and render read-back][standing]",
    "Gift Box price and pending shipping presentation": "Exact PR #3 local catalog returns `GIFT-BOX: 6999 cents`. Its root and mirror pages and R24-3 staged pages display the $69.99 price plus shipping and handling. The production marketing gate tracks the two old main display placements. [Line read-back][standing] · [Catalog][quotes]",
    "Gift Box shipping and handling rate": "Exact Store and activation revisions return per-box `1500/2299/4500` cents. R24-3's two staging displays agree. Main has no Store quote configuration. [Standing check][standing] · [Rate-by-rate output][quotes]",
    "Gift Box isolated test quote": "RULED AND CONFIGURED. The three R24-5 quotes return `1500/2299/4500` cents. David's Sitting B test-case approval is a separate open row. [Rate-by-rate output][quotes]",
    "T-shirt regulated prices": "Exact PR #3 local catalog and root and mirror pages show `1999` kids and `2500` adult cents. Main has two open marketing display placements. [Standing source][standing] · [Executed catalog][quotes]",
    "Book shipping rates and quotes": "Exact Store and activation revisions return one and two standard books at `799/1598` cents, and one priority book at `1499` cents. Two priority books are rejected. [Executed quote check][quotes]",
    "Locked returns text": "David's locked wording stands. Current candidate and engineering placement checks are quoted. The production marketing copy gate retains the two main placement gaps. [Standing check][standing]",
    "All returns placements, including PR #3 legacy mirror": "The six Club and eight Store draft placements read back verbatim. The two R24-3 staged marketing placements pass. The two production marketing placements remain with marketing release engineering. [Standing check][standing] · [R24-3][r24-3]",
    "Club signed-in acceptance walkthrough": "David passed the Club candidate walk at 01:55 CST December 1. He raised the kids-home shields separately. The route, device and per-surface transcript remain unestablished. [R24-1][r24-1] · [R24-2][r24-2]",
    "Club merge decision": "David's separate merge word was “Club test passed, merge PR #2” at 01:56 CST December 1. R24-1 closed the execution HELD AT DAVID TARGET RULING. The target decision is tracked below. [R24-1][r24-1] · [Live GitHub read-back][current-heads]",
    "Published content rules": "Round 24 changed-source checks found no introduced child-safety or content-rule violation. The exact Club candidate's pre-existing validation exactness gap is separately owned by ENGINEER. [Ruled form and scoped check][safety]",
    "December 3 canonical checkpoint": "Armed on the sole canonical record. Receipt and physical count are blank. [Current field read-back][checkpoint-evidence] · [Checkpoint][checkpoint]",
    "Reviewed guard landing on draft PR #3": "The exact draft is still open at `512be61`. Current guarded local rehearsal stays isolated. [Current read-back][current-heads] · [R24-4 execution][r24-4]",
    "Isolated sandbox startup and rehearsal": "R24-4 ran the exact-pin offline stock caller and local loopback. Ten checkout cases, two failure scenarios and two cardless rejects were rehearsal. Actual NMI calls and proven provider steps both equal zero. [R24-4 executed evidence][r24-4]",
}

def read():
    return check_output(["git", "show", f"{BASE}:{DIRECTORY}/launch-gate-inventory.md"], text=True)

def rows_from(text):
    rows = {}
    for line in text.splitlines():
        if not line.startswith("| "):
            continue
        cells = [x.strip() for x in line.strip("|").split(" | ", 5)]
        if len(cells) == 6 and cells[3] in {"READY", "NOT READY"}:
            gate, _, _, verdict, owner, evidence = cells
            assert gate not in rows, gate
            rows[gate] = (verdict, owner, evidence)
    return rows

def step(gate, verdict, owner, evidence):
    if gate in DISPOSITIONS:
        sources = "[R24-3 exact gate table][r24-3]"
        if gate in ACTIVATION:
            sources += " · [R24-4 activation dispositions][r24-4]"
        return f"**DIAGNOSED-AND-OWNED.** {DISPOSITIONS[gate]} {sources}"
    if gate in FRESH:
        return FRESH[gate]
    if verdict == "NOT READY" and owner in {"DAVID", "MERCHANT SIDE"}:
        evidence = evidence.split(" [", 1)[0]
        source = "r24-1" if gate.startswith(("Q2 ", "Book One 100")) else "r24-4-landing"
        if gate.startswith(("Q2 ", "Book One 100")):
            return f"{evidence} [Current intake][{source}] · [Canonical checkpoint][checkpoint]"
        return f"{evidence} [Current intake][{source}] · [Round 23 owner row][r23-inventory]"
    return f"{evidence} [Round 23 inventory][r23-inventory]"

def render(prior, original):
    lines = [
        "Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · `codex/r24-5` from `main 57b37be469569b909095172de0cd5bc392a755b8`.",
        "", "# Round 24 launch-gate inventory", "",
        "**NOT READY.** 36 READY / 36 NOT READY of 72. Open owners are 7 ENGINEER / 21 DAVID / 8 MERCHANT SIDE. All 72 verdicts and owners match Round 23. The 7 engineering dispositions have current closing evidence below. The PR #2 target decision has its own row after the 72 gates. [Reconciliation output](gate-reconciliation.log) · [Round 23 inventory][r23-inventory]",
        "",
        "**The site cannot take a payment.** Netlify production `6aa23a457443fc00089deafe` serves main `57b37be469569b909095172de0cd5bc392a755b8` with `available_functions:[]`. [Production read-back][current-heads]",
        "",
        "| Gate | R23 verdict | R23 owner | R24 verdict | R24 owner | R24 evidence and next action |",
        "| --- | --- | --- | --- | --- | --- |",
    ]
    for gate, (verdict, owner, evidence) in prior.items():
        lines.append(f"| {gate} | {verdict} | {owner} | {verdict} | {owner} | {step(gate, verdict, owner, evidence)} |")

    lines += [
        "", "## PR #2 target decision", "",
        "| Decision | State | Owner | Exact awaited word and effect |",
        "| --- | --- | --- | --- |",
        "| PR #2 target reconciliation | **STILL WAITING** · **HELD AT DAVID TARGET RULING** | DAVID | Name FORM A or FORM B in the task inputs, with exact step order under FORM B. R24-1 can execute the named form under the existing merge word after required checks. DT owns reconciling the target and any unspecified FORM B mechanical step. This decision is tracked outside the reconciled 72 gates. [R24-1][r24-1] |", "",
        "**FORM A, MERGE AS TARGETED.** PR #2 merges into `build/adventure-club-app`, its stated base, exactly as the PR stands. Main and production remain at their current revisions under this form. Build-branch-to-main waits for its own later word.",
        "",
        "**FORM B, RETARGET FIRST.** The Club code is sequenced to main before or as part of the merge, in the exact sequence David names. That may mean retargeting PR #2 to main, or landing `build/adventure-club-app` to main first and then PR #2, as stated in his ruling. R24-1 verifies each named step on GitHub before continuing. An unspecified step closes the execution as NOT EXECUTED with DT as owner. [R24-1][r24-1]",
        "", "## Complete David list", "",
        "| Open item | Owner | Exact input or word and what it unblocks |", "| --- | --- | --- |",
    ]
    for gate, (verdict, owner, evidence) in prior.items():
        if verdict == "NOT READY" and owner == "DAVID":
            lines.append(f"| {gate} | DAVID | {step(gate, verdict, owner, evidence)} |")
    lines += [
        "| PR #2 target ruling | DAVID | STILL WAITING. Provide the exact target word in the task inputs. FORM A merges as targeted into `build/adventure-club-app`. FORM B sequences the Club code into `main` through the exact ordered steps David names. Unblocks the R24-1 gated execution, subject to the ruled checks. [R24-1][r24-1] |",
        "| Original November 28 go-live list | DAVID | Historical supply gap. Provide the original list to establish its exact wording and reconcile the historical record. Existing launch gates use the committed inventory. [Round 23 David list][r23-inventory] |",
        "",
        "The authorized NMI sandbox account and authority, approved payment scenarios, and approved linked-renewal method **NOT ARRIVED** in the established record. Merchant Side owns the account, sanctioned methods and lookup. David owns approvals, any protected operator access, and the three matched sandbox fields through the approved secure route after account and compatibility confirmation. Dustin Courageous merchant account and VAR setup **NOT ARRIVED**, with Merchant Side owning setup under Eagle Vision Payments. David's subsequent secure production entry and last live-switch word remain gated. [Intake][r24-1] · [Current field presence and pack][r24-4-landing]",
        "",
        "Book One's edition-matched ASIN or Amazon URL, KDP Bookshelf screenshots, and 100-copy order and shipment confirmation each **NOT ARRIVED**. David owns supply and physical count confirmation. ENGINEER owns reconciliation and the single canonical entry. [Intake][r24-1] · [Canonical checkpoint][checkpoint]",
        "",
        "David closed the Club candidate test at 01:55 CST on December 1, 2026. He separately gave “Club test passed, merge PR #2” at 01:56 CST. David ruled Gift Box shipping and handling on November 30 at 14:34 CST, with standard $15, priority $22.99 and overnight $45 per box. The rate request and configured-rate verification are closed. The corresponding sandbox case approval is listed above. [R24-1][r24-1] · [Current rate evidence][quotes]",
        "",
    ]
    local = {
        "r23-5": f"{GITHUB}/{BASE}/{DIRECTORY}/README.md",
        "current-heads": "provider-and-refs.log",
        "standing": "standing.log",
        "quotes": "store-standing.log",
        "safety": "safety.log",
        "checkpoint-evidence": "checkpoint-and-handoffs.log",
        "r23-inventory": f"{GITHUB}/{BASE}/{DIRECTORY}/launch-gate-inventory.md",
    }
    definitions = {}
    for line in original.splitlines():
        if line.startswith("[") and "]: " in line:
            name, target = line[1:].split("]: ", 1)
            if target.startswith("./"):
                target = f"{GITHUB}/{BASE}/{DIRECTORY}/{target.removeprefix('./')}"
            definitions[name] = target
    definitions.update(local)
    definitions.update(R24)
    lines.extend(f"[{name}]: {target}" for name, target in definitions.items())
    return "\n".join(lines) + "\n"

def main():
    original = read()
    before = rows_from(original)
    assert len(before) == 72
    open_engineer = {g for g, (v, o, _) in before.items() if (v, o) == ("NOT READY", "ENGINEER")}
    assert open_engineer == set(DISPOSITIONS)
    text = render(before, original)
    after = rows_from(text)
    assert set(before) == set(after)
    delta = [g for g in before if before[g][:2] != after[g][:2]]
    assert not delta
    verdicts = dict(Counter(v for v, _, _ in after.values()))
    open_owners = dict(Counter(o for v, o, _ in after.values() if v == "NOT READY"))
    assert verdicts == {"READY": 36, "NOT READY": 36}
    assert open_owners == {"ENGINEER": 7, "DAVID": 21, "MERCHANT SIDE": 8}
    assert len([g for g in after if "DIAGNOSED-AND-OWNED" in after[g][2]]) == 7
    assert text.count("| PR #2 target reconciliation |") == 1
    assert text.count("| PR #2 target ruling |") == 1
    Path(__file__).with_name("launch-gate-inventory.md").write_text(text)
    print(f"PASS exact named gates={len(after)}; verdicts={verdicts}; NOT READY owners={open_owners}")
    print(f"PASS verdict or owner movements={len(delta)}; R24 engineering dispositions={len(open_engineer)}")
    print("PASS 21 open David gates; 8 open Merchant Side gates; separate PR #2 target decision row outside the count")

if __name__ == "__main__":
    main()
