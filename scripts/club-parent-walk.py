"""Offline Club UI regression. Run python scripts/club-parent-walk.py OUTPUT_DIR
with Python Playwright, Chromium and locked club-app dependencies installed.
The default uses synthetic responses. In GitHub recovery CI append --recovery
after the isolated CI fixtures for local Auth/PostgREST. Never uses hosted services.
"""
import json
import os
from pathlib import Path
import re
import secrets
import shutil
import socket
import subprocess
import sys
from urllib.parse import parse_qs, urlsplit
from uuid import uuid4

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / "club-app"
CATALOG = json.loads((ROOT / "shared/reader-catalog.json").read_text())["titles"]


class FamilyFixture:
    """One new isolated family per browser context. Nothing ever leaves memory."""

    def __init__(self, origin, label):
        self.origin = origin
        self.email = f"club-{uuid4()}@example.test"
        self.user = self.household = self.child = self.pin = None
        self.label = label
        self.calls = []
        self.failures = []
        self.unlock = None
        self.books = [dict(id=str(uuid4()), book_number=i, title=book["title"],
                           status="published", cover_asset_key="book1-front.jpeg" if i == 1 else None)
                      for i, book in enumerate(CATALOG, 1)]

    def route(self, route):
        req = route.request
        parsed = urlsplit(req.url)
        path = parsed.path
        if req.url.startswith(self.origin + "/"):
            if path.startswith(("/rest/v1/", "/auth/v1/")):
                try:
                    self.calls.append(path)
                    result = self.respond(req, path, parse_qs(parsed.query))
                    if req.method == "HEAD":
                        return route.fulfill(status=200, headers={"content-range": "*/0"})
                    return route.fulfill(status=200, content_type="application/json", body=json.dumps(result))
                except Exception as exc:
                    self.failures.append((path, type(exc).__name__))
                    return route.fulfill(status=400, json={"message": "Unsupported fixture operation"})
            if req.method == "GET" and not path.startswith(("/functions/", "/api/", "/storage/")):
                return route.continue_()
        # The app also references the approved shared artwork by absolute URL.
        if parsed.hostname == "dustincourageous.com" and path.startswith("/assets/images/"):
            asset = APP / "public/assets/images" / Path(path).name
            if asset.is_file():
                return route.fulfill(path=asset)
        if req.resource_type not in ("font", "stylesheet", "image"):
            self.failures.append(("Blocked non-local request", req.resource_type))
        return route.abort()

    def respond(self, req, path, query):
        body = req.post_data_json if req.post_data else {}
        if path == "/auth/v1/signup":
            assert self.user is None and req.method == "POST"
            assert body["email"] == self.email and body["data"]["family_relationship"] == "parent"
            assert "adult_contact_phone" not in body["data"]
            self.user = dict(id=str(uuid4()), email=self.email, user_metadata=body["data"],
                             app_metadata={}, role="authenticated", aud="authenticated")
            return dict(access_token=secrets.token_hex(32), refresh_token=secrets.token_hex(32),
                        token_type="bearer", expires_in=3600, user=self.user)
        assert self.user
        if path == "/auth/v1/user":
            return self.user
        if path.startswith("/rest/v1/rpc/"):
            return self.rpc(path.split("/")[-1], body)
        assert req.method in ["GET", "HEAD"]
        name = path.split("/")[-1]
        data = self.read(name)
        if "limit" in query:
            data = data[:int(query["limit"][0])]
        if "vnd.pgrst.object" in req.headers.get("accept", ""):
            return data[0] if data else None
        return data

    def rpc(self, name, body):
        if "p_household_id" in body:
            assert self.household and body["p_household_id"] == self.household["id"]
        if "p_child_profile_id" in body:
            assert self.child and body["p_child_profile_id"] == self.child["id"]
        if name == "create_household_with_consent":
            assert not self.household and body["p_name"] == self.label + " Family"
            self.household = dict(id=str(uuid4()), name=body["p_name"], timezone=body["p_timezone"], status="active")
            return self.household["id"]
        if name == "create_child_with_consent":
            assert not self.child and body["p_display_name"] == self.label and "p_birth_year" not in body
            self.child = dict(id=str(uuid4()), display_name=self.label, household_id=self.household["id"], status="active")
            return self.child["id"]
        if name == "set_guardian_pin":
            assert self.child and not self.pin
            self.pin = body["p_pin"]
            return None
        if name == "guardian_pin_status":
            return [{"configured": bool(self.pin)}]
        if name == "revoke_guardian_unlock_sessions":
            self.unlock = None
            return None
        if name == "create_guardian_unlock_session":
            assert self.pin and self.pin == body["p_pin"]
            self.unlock = secrets.token_hex(32)
            return self.unlock
        if name == "get_digital_book":
            assert body["p_book_id"] in {book["id"] for book in self.books}
            return {"availability": "locked"}
        if name == "has_book_access":
            return False
        if name == "reader_devices":
            assert body["p_guardian_session_token"] == self.unlock and body["p_action"] == "list"
            return {"devices": []}
        if name == "club_church":
            assert body["p_tag"] is None and body["p_code"] is None
            return {"tag": None, "seats": 0, "paidUntil": None}
        if name in {"register_app_installation", "claim_marketing_leads_for_household",
                    "get_child_book_adventure_summary", "get_child_book_adventure_steps", "get_household_adults"}:
            return []
        raise ValueError("Unexpected fixture RPC")

    def read(self, name):
        if name == "household_members" and self.household:
            return [dict(household_id=self.household["id"], households=self.household, role="owner")]
        if name == "child_profiles" and self.child:
            return [self.child]
        if name == "profiles":
            return [dict(id=self.user["id"], first_name="Test", last_name=self.label)]
        if name == "household_membership_summary":
            return [dict(household_id=self.household["id"], plan_name="Free membership", plan_key="free",
                         plan_entitlements=["club_access"], granted_entitlements=[])]
        if name == "books":
            return self.books
        if name == "challenges":
            return [dict(id="echo", slug="verse-echo", title="The Echo Game", challenge_type="scripture",
                         description="Can your family remember a verse together?", xp_reward=0, access_level="free")]
        if name == "challenge_steps":
            return [dict(id="listen", title="Listen and repeat", instructions="Echo each part."),
                    dict(id="switch", title="Switch places", instructions="Let your grown-up echo you.")]
        if name == "power_verses":
            return [dict(id="trust", title="My First Try", memorize_xp=0,
                         kid_explanation="You can tell God how you feel, too.", say_it="God, I trust You when I feel afraid.",
                         live_it="Try the first step together.", give_it_away="Tell someone about a time you trusted God.",
                         scripture_passages=dict(reference="Psalm 56:3", translation="KJV",
                                                  verse_text="What time I am afraid, I will trust in thee."))]
        if name == "prayer_prompts":
            return [dict(id="room", category="love", title="Room for One More", xp_reward=0,
                         prompt_text="Dear God, thank You that I belong to You. Help me notice when someone feels left out. Give me the courage to ask them to play. In Jesus' name, amen.")]
        return []


RECOVERY_API = "http://127.0.0.1:55431"


def recovery_anon():
    if os.getenv("GITHUB_ACTIONS") != "true" or os.getenv("CI") != "true":
        raise SystemExit("Recovery walk runs only inside GitHub Actions.")
    # Use the CLI pinned in Adventure Club CI. Status output includes private
    # values, so never forward it or copy any key except the local anonymous key.
    result = subprocess.run(["supabase", "status", "--workdir", str(ROOT / "supabase/recovery/local"),
                             "--output", "json"], text=True, capture_output=True, timeout=60, check=True)
    status = json.loads(result.stdout)
    if status["API_URL"].rstrip("/") != RECOVERY_API or not status["ANON_KEY"]:
        raise SystemExit("Refusing non-isolated Supabase configuration.")
    return status["ANON_KEY"]


def walk(browser, origin, output, width, label, recovery=False):
    fixture = FamilyFixture(origin, label)
    context = browser.new_context(viewport={"width": width, "height": 900}, service_workers="block")
    if recovery:
        # Forward real traffic only to our Vite and the isolated API. No fixture
        # responses, hosted artwork, Edge functions or provider requests.
        def local_only(route):
            url = route.request.url
            if url.startswith((origin + "/", RECOVERY_API + "/auth/v1/", RECOVERY_API + "/rest/v1/")):
                return route.continue_()
            return route.abort()

        def record(response):
            if response.url.startswith(RECOVERY_API + "/") and response.ok and response.request.method == "POST":
                fixture.calls.append(urlsplit(response.url).path)

        context.route("**/*", local_only)
        context.on("response", record)
    else:
        context.route("**/*", fixture.route)
    context.route_web_socket("**/*", lambda ws: None)
    page = context.new_page()
    page.set_default_timeout(15000 if recovery else 6000)
    page.on("pageerror", lambda _: fixture.failures.append(("Browser exception", "pageerror")))
    button = lambda name: page.get_by_role("button", name=name, exact=True)
    steps = []

    def capture(step, locator=None):
        name = f"{width}-{step}.png"
        if locator is None:
            page.evaluate("window.scrollTo(0,0)")
            locator = page
        # A sticky header overlaps tall element crops in Chromium. Keep the
        # header in flow during those screenshots only, preserving full views.
        crop_style = ".app-header {position: static !important}" if locator is not page else ""
        locator.screenshot(path=output / name, animations="disabled", style=crop_style)
        steps.append(name)
        print(name, flush=True)

    try:
        print("Opening local join",flush=True)
        page.goto(origin + "/join", wait_until="domcontentloaded", timeout=25000)
        expect(page.locator(".membership-plan-card")).to_have_count(4)
        prices = page.locator(".membership-plan-card strong").all_text_contents()
        assert prices == [f"${amount} / month" for amount in ("9.95", "19.99", "29.99", "49.99")], prices
        choose = button("Choose Up to 3 kids")
        choose.click()
        expect(choose).to_have_attribute("aria-pressed", "true")
        capture("plans", page.locator(".membership-plan-grid"))
        page.get_by_label("Adult First Name").fill("Test")
        page.get_by_label("Adult Last Name").fill(label)
        page.get_by_role("combobox").first.select_option("parent")
        page.locator("input[type=email]").fill(fixture.email)
        page.locator("input[type=password]").fill(secrets.token_urlsafe(24))
        button("Create Family Account").click()
        expect(page.get_by_label("Family hub name")).to_have_value(label + " Family")
        capture("household")
        page.get_by_role("checkbox").check()
        button("Create family hub").click()
        page.get_by_label("Child's first name or nickname").fill(label)
        page.get_by_role("checkbox").check()
        capture("child")
        button("Add child profile").click()
        expect(page.get_by_label("Confirm PIN")).to_be_visible()
        capture("pin")
        pin = str(100000 + secrets.randbelow(900000))
        for field in page.locator("input[type=password]").all():
            field.fill(pin)
        button("Set parent PIN").click()
        expect(page.locator('[data-template="dc-global-v1"] .dc-approved-name')).to_have_text(label + "!")
        expect(button("Open Challenge")).to_be_visible()
        assert page.evaluate("""() => {
            const box = selector => document.querySelector(selector).getBoundingClientRect();
            const brand = box('.app-header .brand strong');
            const actions = box('.app-header .header-actions');
            const nav = box('.app-header .kid-subnav');
            return (brand.right <= actions.left || brand.bottom <= actions.top) &&
                nav.height < 100 && document.documentElement.scrollWidth <= window.innerWidth + 1;
        }"""), "Kid View header controls must not overlap the brand or stack the navigation"
        capture("home")
        button("Open Challenge").click()
        expect(page.locator(".step-row")).to_have_count(2)
        capture("challenge", page.get_by_role("dialog"))
        button("Close challenge").click()
        button("Bible Basecamp").click()
        expect(page.locator(".power-verse-card blockquote")).to_contain_text("I will trust in thee")
        capture("verse", page.locator(".power-verse-card"))
        button("Prayer").click()
        expect(page.locator(".prayer-card p")).to_have_text(re.compile("^Dear God,"))
        capture("prayer", page.locator(".prayer-card"))
        button("Activities").click()
        button("Start Scrambling").click()
        for phrase in ["For God hath not given us", "the spirit of fear;", "but of power,", "and of love,", "and of a sound mind."]:
            button(phrase).click()
        button("Check My Verse").click()
        expect(page.locator(".dc-scramble-feedback")).to_contain_text("You got it!")
        capture("scramble", page.locator(".dc-scripture-scramble"))
        button("Start Puzzle").click()
        pieces = page.locator(".dc-puzzle-piece")
        expect(pieces).to_have_count(6)
        for position in range(6):
            targets = [int(re.search(r"piece (\d+)", item.get_attribute("aria-label"))[1]) for item in pieces.all()]
            other = targets.index(position + 1)
            if position != other:
                pieces.nth(position).click()
                pieces.nth(other).click()
        expect(page.locator(".dc-puzzle-foot")).to_contain_text("Puzzle complete!")
        capture("puzzle", page.locator(".dc-picture-puzzle"))
        if not recovery:
            button("My Books").click()
            for index, book in enumerate(CATALOG):
                page.locator(".book-spine-card").nth(index).click()
                expect(page.locator(".book-companion h2").first).to_have_text(book["title"])
                expect(page.locator(".digital-book-entry")).to_contain_text("digital book access")
                capture(f"book-{index + 1}", page.locator(".book-companion-content"))
        button("Lock Kid View").click()
        button("Unlock Family Hub").click()
        dialog = page.get_by_role("dialog")
        capture("unlock", dialog)
        dialog.locator("input").fill(pin)
        dialog.get_by_role("button", name="Unlock Family Hub").click()
        expect(page.locator('[data-template="dc-global-v1"] .dc-family-hero h1')).to_have_text(label + " Family")
        expect(page.locator(".family-child-card h3")).to_have_text(label)
        if recovery:
            required = {"/auth/v1/signup"} | {"/rest/v1/rpc/" + name for name in (
                "create_household_with_consent", "create_child_with_consent", "set_guardian_pin",
                "guardian_pin_status", "revoke_guardian_unlock_sessions", "create_guardian_unlock_session")}
            assert required <= set(fixture.calls), "Expected isolated Auth and PIN operations did not complete"
        else:
            assert fixture.unlock
        capture("family")
        if recovery:
            button("Reader devices").click()
            button("Register this browser").click()
            devices = page.locator(".reader-devices")
            expect(devices).to_contain_text("1 of 3 devices registered")
            capture("registered", devices)
            button("Remove device 1").click()
            button("Confirm removal of device 1").click()
            expect(devices).to_contain_text("0 of 3 devices registered")
        button("Membership & Settings").click()
        paid = page.locator(".family-settings .settings-card").filter(has_text="Adventure Club paid membership")
        expect(paid.locator(".membership-plan-card")).to_have_count(4)
        if recovery:
            tag = page.get_by_label("Church tag", exact=True)
            tag.fill("ci-church")
            button("Connect church").click()
            connection = page.locator("section.settings-card").filter(has=page.get_by_role("heading", name="Church connection"))
            expect(connection).to_contain_text("Your family manages its own plan.")
            capture("connected", connection)
            button("Disconnect church").click()
            button("Confirm disconnect").click()
            expect(connection).to_contain_text("No church connected.")
            button("Check my eligibility").click()
            expect(page.get_by_text("A print book or membership alone does not qualify.", exact=False)).to_be_visible()
            print("Verified device add and removal, self-pay tag and unqualified buyer", width, flush=True)
        else:
            expect(page.locator(".membership-access-card")).to_contain_text("Free membership")
        link = page.get_by_role("link", name="Review test cart")
        expect(link).to_have_attribute("href", "/store-preview/?plan=CLUB-FAMILY")
        expect(choose).to_have_attribute("aria-pressed", "true")
        capture("settings", paid)
        assert not fixture.failures, fixture.failures
        return dict(width=width, steps=steps, choseFamilyPlan=True, confirmedParentUnlock=True,
                    paidAccess=False, books="Not tested" if recovery else "Both titles locked",
                    **({"successfulPosts": sorted(set(fixture.calls))} if recovery else {"requests": len(fixture.calls)}))
    except Exception as exc:
        if recovery:
            # Do not print account data, page text, request bodies or session details.
            print("Failed step", exc.__traceback__.tb_lineno, type(exc).__name__)
            print("Completed local operations", sorted(set(fixture.calls)), "Screenshots", steps)
            raise SystemExit("Isolated Club parent walk failed.") from None
        print("Fixture failures", fixture.failures, "routes", sorted(set(fixture.calls)))
        raise
    finally:
        context.close()


def main():
    recovery = sys.argv[2:] == ["--recovery"]
    if len(sys.argv) != 2 and not recovery:
        raise SystemExit("Usage: python scripts/club-parent-walk.py OUTPUT_DIR [--recovery]")
    key = recovery_anon() if recovery else "offline-only"
    output = Path(sys.argv[1]).resolve()
    output.mkdir(parents=True, exist_ok=True)
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        port = sock.getsockname()[1]
    origin = f"http://127.0.0.1:{port}"
    env = dict(os.environ, CLUB_UI_PORT=str(port), VITE_CLUB_TEST_STORE="true",
               VITE_SUPABASE_URL=RECOVERY_API if recovery else origin, VITE_SUPABASE_PUBLISHABLE_KEY=key)
    with subprocess.Popen(["node", "--input-type=module", "-e", """
        import {createServer} from 'vite';
        const port = Number(process.env.CLUB_UI_PORT);
        const server = await createServer({server:{host:'127.0.0.1',port,strictPort:true,hmr:false}});
        await server.listen();
        console.log('Ready');
    """], cwd=APP, env=env, stdout=subprocess.PIPE, text=True) as server:
        try:
            assert any(line.strip() == "Ready" for line in server.stdout), "Vite failed to start"
            with sync_playwright() as p:
                browser = p.chromium.launch(executable_path=shutil.which("chromium"), headless=True)
                results = [walk(browser, origin, output, width, name, recovery) for width, name in [(1366, "Explorer"), (390, "Scout"), (320, "Pioneer")]]
                browser.close()
            mode = "Isolated local Auth and PostgREST" if recovery else "Local UI only with synthetic Supabase responses"
            report = {"mode": mode + " and no provider", "walks": results}
            (output / "walk.json").write_text(json.dumps(report, indent=2) + "\n")
        finally:
            server.terminate()


if __name__ == "__main__":
    main()
