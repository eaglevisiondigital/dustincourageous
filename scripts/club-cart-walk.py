"""Check synthetic mixed carts on the PR preview, or on the local fixture.
Local use after node scripts/build-store-preview.cjs:
    python scripts/club-cart-walk.py OUTPUT
"""
from pathlib import Path
import json
import os
import re
import shutil
import subprocess
import sys

from playwright.sync_api import sync_playwright


CASES = [
    ("book-two", ["BOOK2-PB"], "", 1998, 0),
    ("both-paperbacks", ["BOOK1-PB", "BOOK2-PB"], "", 4496, 0),
    ("single", ["BOOK1-PB"], "", 2498, 0),
    ("multiple", ["BOOK1-PB", "BOOK1-HC"], "", 5796, 0),
    ("gift", ["BOOK1-PB", "BOOK1-HC", "GIFT-BOX"], "", 14295, 0),
    ("membership", ["BOOK1-PB"], "CLUB-CHILD", 3493, 995),
    ("family", ["BOOK1-PB", "BOOK1-HC"], "CLUB-FAMILY", 7795, 1999),
    ("large", ["BOOK1-PB", "BOOK1-HC", "GIFT-BOX"], "CLUB-FAMILY-7", 17294, 2999),
    ("church", ["BOOK1-PB", "BOOK1-HC", "GIFT-BOX"], "CLUB-MINISTRY&coveredKids=8", 25292, 10997),
]


def walk(browser, origin, sha, proof, width):
    page = browser.new_page(viewport={"width": width, "height": 860}, service_workers="block")
    page.set_default_timeout(15000)
    endpoint = origin + "/api/store-preview"
    store = origin + "/store-preview/"
    errors, records = [], []
    page.on("pageerror", lambda _: errors.append("browser error"))
    page.route("**/*", lambda route: route.continue_() if route.request.url.startswith(origin + "/") and
               (route.request.method == "GET" or route.request.url == endpoint) else route.abort())

    def check_revision():
        response = page.request.get(store + "revision.json?ref=" + sha, max_redirects=0)
        assert response.status == 200 and response.json()["commit"] == sha, "Unexpected store build"

    check_revision()
    response = page.request.get(endpoint, max_redirects=0)
    assert response.status == 200, response.status
    config = response.json()
    if config["payment"]["mode"] != "synthetic" or config["payment"]["live"] is not False:
        raise SystemExit("Only the synthetic store may be tested.")
    assert [row["cents"] for row in config["catalog"] if row.get("interval") == "month"] == [995, 1999, 2999, 4999]
    print("Verified synthetic store", origin, sha, flush=True)
    books = {"BOOK1-PB": 1699, "BOOK1-HC": 2499, "BOOK2-PB": 1199}
    assert {row["sku"]: row["cents"] for row in config["catalog"] if row["sku"].startswith("BOOK")} == books
    page.goto(origin + "/books.html#book2")
    product = page.locator("#book2")
    assert product.locator(".price-row strong").first.inner_text() == "$11.99"
    preview = product.get_by_role("link", name="Preview Book Two paperback")
    assert preview.get_attribute("href") == "/store-preview/#book-two"
    preview.click()
    page.locator("#store-layout").wait_for()
    assert page.url == store + "#book-two"
    for sku, cents in books.items():
        assert page.locator(f'[data-sku="{sku}"] strong').inner_text() == f"${cents / 100:.2f}"
    card = page.locator("#book-two")
    assert "Paperback" in card.inner_text()
    card.locator("img").evaluate("image => image.decode()")
    card.screenshot(path=proof / f"book-two-{width}-card.png")
    print("Verified Book Two paperback $11.99, Book One paperback $16.99 and hardcover $24.99", width, flush=True)
    for label, skus, plan, first, monthly in CASES:
        page.goto(store)
        for sku in skus:
            page.locator(f'[data-sku="{sku}"] button').click()
        if plan:
            page.goto(store + "?plan=" + plan)
        page.locator("#store-layout").wait_for()
        assert page.locator("#cart-count").inner_text() == str(len(skus) + bool(plan)), label
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"), label
        if plan.startswith("CLUB-MINISTRY"):
            assert page.get_by_label("Kids covered by the church").input_value() == "8"
            page.reload()
            assert page.get_by_label("Kids covered by the church").input_value() == "8"
        page.locator("#review").click()
        page.locator("#payment-token").select_option(label="Simulate approval")
        totals = page.locator("#totals").inner_text()
        assert f"${first / 100:.2f}" in totals, label
        if monthly:
            assert f"${monthly / 100:.2f} / month" in totals, label
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"), label
        review = f"{label}-{width}-review.png"
        receipt = f"{label}-{width}-receipt.png"
        page.locator("#cart").screenshot(path=proof / review)
        with page.expect_response(lambda r: r.url == endpoint and r.request.method == "POST") as event:
            page.locator("#save-synthetic").click()
        resp = event.value
        assert resp.status == 201, (label, resp.status)
        order = resp.json()["order"]
        if "BOOK2-PB" in skus:
            assert {line["sku"]: line["unitCents"] for line in order["items"]} == {sku: books[sku] for sku in skus}
        assert order["payment"]["mode"] == "synthetic" and order["status"] == "synthetic_confirmed"
        assert order["payment"]["chargeCents"] == 0 and order["payment"]["simulatedAmountCents"] == first
        assert order["totals"]["monthlyCents"] == monthly and order["fulfillment"] == "disabled"
        if monthly:
            assert order["subscription"]["clubAccess"] == "disabled"
            assert order["subscription"]["sku"] == plan.split("&")[0]
        page.locator("#receipt").wait_for()
        page.locator("#cart").screenshot(path=proof / receipt)
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"), label
        replay = page.request.post(endpoint, data=resp.request.post_data_json, max_redirects=0)
        assert replay.status == 200 and replay.json()["order"] == order
        records.append(dict(case=label, viewport=width, items=order["items"], initialCents=first,
                            monthlyCents=monthly, chargedCents=0, fulfillment=order["fulfillment"],
                            first=resp.status, replay=replay.status, mode="synthetic", review=review, receipt=receipt))
        print(f"Verified {label} at {width}px: {first} cents initial, {monthly} recurring, 0 charged, 201/200", flush=True)
    assert not errors
    check_revision()
    page.close()
    return records


def main():
    hosted = sys.argv[2:] == ["--preview"]
    if len(sys.argv) != 2 and not hosted:
        raise SystemExit("Usage: python scripts/club-cart-walk.py OUTPUT_DIR [--preview]")
    proof = Path(sys.argv[1])
    proof.mkdir(parents=True, exist_ok=True)
    server = None
    try:
        if hosted:
            pr, sha = os.environ["CLUB_PR"], os.environ["CLUB_RELEASE_COMMIT"]
            if not re.fullmatch("[0-9]+", pr) or not re.fullmatch("[a-f0-9]{40}", sha):
                raise SystemExit("Expected a numbered deployment preview and a full commit.")
            origin = f"https://deploy-preview-{pr}--dustincourageous.netlify.app"
            widths = [390]  # One hosted walk stays within the store's 40 request limit.
        else:
            sha = subprocess.check_output(["git", "rev-parse", "HEAD"], text=True).strip()
            server = subprocess.Popen(["node", "docs/evidence/round7-checkout/loopback-server.mjs"],
                                      stdout=subprocess.PIPE, text=True)
            origin = server.stdout.readline().strip()
            if not re.fullmatch(r"http://127\.0\.0\.1:[0-9]+", origin):
                raise SystemExit("Expected the local fixture.")
            widths = [390, 1366]
        with sync_playwright() as p:
            browser = p.chromium.launch(executable_path=shutil.which("chromium"))
            records = [row for width in widths for row in walk(browser, origin, sha, proof, width)]
            browser.close()
        (proof / "results.json").write_text(json.dumps(records, indent=2) + "\n")
    finally:
        if server:
            server.terminate()
            server.wait()


if __name__ == "__main__":
    main()
