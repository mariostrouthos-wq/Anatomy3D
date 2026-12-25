#!/usr/bin/env python3
"""Ετοιμάζει την έκδοση για υποβολή μέσω App Store Connect API (χωρίς να την υποβάλει).
Prepares the App Store version via the App Store Connect API: attaches the newest valid build
to the editable version and prints the state of every in-app purchase / subscription.
It submits for review only with SUBMIT=1.
Env (set by Codemagic's App Store Connect integration): APP_STORE_CONNECT_ISSUER_ID,
APP_STORE_CONNECT_KEY_IDENTIFIER, APP_STORE_CONNECT_PRIVATE_KEY. Optional: BUILD (number; default: "_build" of
release-<version>.json, else the newest),
VERSION (default: package.json), REQUIRE_SUBS (product ids that must be ready, or SUBMIT stops)."""
import json, os, sys, time, urllib.request, urllib.error
import jwt

API = "https://api.appstoreconnect.apple.com"
BUNDLE = os.environ.get("BUNDLE_ID", "com.mariostrouthos.anatomy3d")
PACKAGE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "package.json")
WANT_VERSION = os.environ.get("VERSION", "").strip() or json.load(open(PACKAGE, encoding="utf-8"))["version"]
# "_build" στο release-<έκδοση>.json κλειδώνει το build, ώστε ένα νεότερο δοκιμαστικό του TestFlight να μη μπει κατά λάθος στην έκδοση
RELEASE = os.path.join(os.path.dirname(PACKAGE), f"release-{WANT_VERSION}.json")
WANT_BUILD = os.environ.get("BUILD", "").strip() or (json.load(open(RELEASE, encoding="utf-8")).get("_build", "") if os.path.exists(RELEASE) else "")

def load_key():
    import base64, re, textwrap
    raw = os.environ["APP_STORE_CONNECT_PRIVATE_KEY"].strip().strip('"').strip("'")
    if raw.startswith("@file:"):
        raw = open(os.path.expanduser(raw[6:])).read()
    elif raw.startswith("@env:"):
        raw = os.environ[raw[5:]]
    raw = raw.replace("\\n", "\n").replace("\r", "")
    if "BEGIN" not in raw:
        try:
            dec = base64.b64decode(raw).decode()
            if "BEGIN" in dec:
                raw = dec
        except Exception:
            pass
    body = re.sub(r"-----[^-]+-----", "", raw)
    body = re.sub(r"\s+", "", body)
    print("key info: len", len(raw), "has BEGIN", "BEGIN" in raw, "body len", len(body))
    return "-----BEGIN PRIVATE KEY-----\n" + "\n".join(textwrap.wrap(body, 64)) + "\n-----END PRIVATE KEY-----\n"

def token():
    key = load_key()
    now = int(time.time())
    return jwt.encode({"iss": os.environ["APP_STORE_CONNECT_ISSUER_ID"], "iat": now, "exp": now + 1100,
                       "aud": "appstoreconnect-v1"}, key, algorithm="ES256",
                      headers={"kid": os.environ["APP_STORE_CONNECT_KEY_IDENTIFIER"], "typ": "JWT"})

def call(method, path, body=None):
    req = urllib.request.Request(API + path, method=method,
                                 data=json.dumps(body).encode() if body is not None else None,
                                 headers={"Authorization": "Bearer " + token(), "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req) as r:
            raw = r.read()
            return json.loads(raw) if raw else {}
    except urllib.error.HTTPError as e:
        print(f"!! {method} {path} -> {e.code}: {e.read().decode()[:1500]}")
        raise

app = call("GET", f"/v1/apps?filter[bundleId]={BUNDLE}")["data"][0]
app_id = app["id"]
print("APP", app_id, app["attributes"]["name"])

vers = call("GET", f"/v1/apps/{app_id}/appStoreVersions?filter[platform]=IOS&limit=10")["data"]
for v in vers:
    print("VERSION", v["id"], v["attributes"]["versionString"], v["attributes"]["appStoreState"])
ver = next((v for v in vers if v["attributes"]["versionString"] == WANT_VERSION), None)
if not ver:
    sys.exit(f"Version {WANT_VERSION} not found")

builds = call("GET", f"/v1/builds?filter[app]={app_id}&filter[preReleaseVersion.version]={WANT_VERSION}&sort=-uploadedDate&limit=20")["data"]
for b in builds:
    a = b["attributes"]
    print("BUILD", b["id"], a["version"], a["processingState"], "expired" if a.get("expired") else "",
          "encryption:", a.get("usesNonExemptEncryption"))
valid = [b for b in builds if b["attributes"]["processingState"] == "VALID" and not b["attributes"].get("expired")]
if WANT_BUILD:
    valid = [b for b in valid if b["attributes"]["version"] == WANT_BUILD]
if not valid:
    sys.exit(f"No VALID build {WANT_BUILD} of {WANT_VERSION} to attach yet")
best = max(valid, key=lambda b: int(b["attributes"]["version"]))
cur = call("GET", f"/v1/appStoreVersions/{ver['id']}/relationships/build")
cur_id = (cur.get("data") or {}).get("id")
print("CURRENT BUILD on version:", cur_id)
if cur_id != best["id"]:
    call("PATCH", f"/v1/appStoreVersions/{ver['id']}/relationships/build", {"data": {"type": "builds", "id": best["id"]}})
    print("ATTACHED build", best["attributes"]["version"], "to", WANT_VERSION)
else:
    print("Build", best["attributes"]["version"], "already attached")

try:
    for p in call("GET", f"/v1/apps/{app_id}/inAppPurchasesV2?limit=50")["data"]:
        a = p["attributes"]
        print("IAP", p["id"], a.get("productId"), a.get("inAppPurchaseType"), a.get("state"))
except Exception as e:
    print("IAP list failed", e)
try:
    groups = call("GET", f"/v1/apps/{app_id}/subscriptionGroups?include=subscriptions&limit=20")
    for s in groups.get("included", []):
        a = s["attributes"]
        print("SUB", s["id"], a.get("productId"), a.get("state"), a.get("subscriptionPeriod"))
except Exception as e:
    print("Subscription list failed", e)

def safe(path):
    try:
        return call("GET", path)
    except Exception:
        return {}

try:
    for g in call("GET", f"/v1/apps/{app_id}/subscriptionGroups?limit=20")["data"]:
        print("GROUP", g["id"], g["attributes"].get("referenceName"))
        gl = safe(f"/v1/subscriptionGroups/{g['id']}/subscriptionGroupLocalizations").get("data", [])
        print("  group localizations:", [(x["attributes"].get("locale"), x["attributes"].get("name"), x["attributes"].get("state")) for x in gl])
        if not gl and os.environ.get("FIX") == "1":
            call("POST", "/v1/subscriptionGroupLocalizations", {"data": {"type": "subscriptionGroupLocalizations",
                 "attributes": {"locale": "en-US", "name": "3D Anatomy Pro"},
                 "relationships": {"subscriptionGroup": {"data": {"type": "subscriptionGroups", "id": g["id"]}}}}})
            print("  FIXED: added en-US group localization '3D Anatomy Pro'")
        for sub in safe(f"/v1/subscriptionGroups/{g['id']}/subscriptions").get("data", []):
            sid = sub["id"]; a = sub["attributes"]
            print("  SUB", a.get("productId"), a.get("state"), "familySharable", a.get("familySharable"), "reviewNote", bool(a.get("reviewNote")))
            loc = safe(f"/v1/subscriptions/{sid}/subscriptionLocalizations").get("data", [])
            print("    localizations:", [(x["attributes"].get("locale"), x["attributes"].get("name"), x["attributes"].get("state")) for x in loc])
            pr = safe(f"/v1/subscriptions/{sid}/prices?limit=200&include=territory")
            print("    price territories:", len(pr.get("data", [])))
            av = safe(f"/v1/subscriptions/{sid}/subscriptionAvailability")
            ad = av.get("data") or {}
            print("    availability:", (ad.get("attributes") or {}) if ad else "NONE")
            if ad:
                terr = safe(f"/v1/subscriptionAvailabilities/{ad['id']}/availableTerritories?limit=200")
                print("    available territories:", len(terr.get("data", [])))
            shot = safe(f"/v1/subscriptions/{sid}/appStoreReviewScreenshot")
            sd = shot.get("data") or {}
            print("    review screenshot:", (sd.get("attributes") or {}).get("assetDeliveryState") if sd else "NONE")
            io = safe(f"/v1/subscriptions/{sid}/introductoryOffers?limit=50").get("data", [])
            print("    intro offers:", [(x["attributes"].get("offerMode"), x["attributes"].get("duration")) for x in io][:5], len(io))
except Exception as e:
    print("Subscription diagnose failed", e)

for p in safe(f"/v1/apps/{app_id}/inAppPurchasesV2?limit=50").get("data", []):
    lid = p["id"]
    loc = safe(f"/v2/inAppPurchases/{lid}/inAppPurchaseLocalizations").get("data", [])
    print("IAP", p["attributes"].get("productId"), "localizations:", [(x["attributes"].get("locale"), x["attributes"].get("state")) for x in loc])

subs = call("GET", f"/v1/apps/{app_id}/reviewSubmissions?filter[platform]=IOS&limit=10")
for s in subs.get("data", []):
    print("REVIEW_SUBMISSION", s["id"], s["attributes"].get("state"))
if os.environ.get("SUBMIT") != "1":
    print("DONE (nothing was submitted for review)")
    sys.exit(0)

# ---- SUBMIT=1: app version + new in-app purchases go to App Review together ----
# Κάθε συνδρομή του REQUIRE_SUBS πρέπει να είναι έτοιμη ή ήδη εγκεκριμένη, αλλιώς δεν υποβάλλεται τίποτα.
sub_state = {s["attributes"].get("productId"): s["attributes"].get("state")
             for g in call("GET", f"/v1/apps/{app_id}/subscriptionGroups?limit=20")["data"]
             for s in call("GET", f"/v1/subscriptionGroups/{g['id']}/subscriptions")["data"]}
for pid in os.environ.get("REQUIRE_SUBS", "").replace(",", " ").split():
    if sub_state.get(pid) not in {"READY_TO_SUBMIT", "WAITING_FOR_REVIEW", "IN_REVIEW", "APPROVED"}:
        sys.exit(f"STOP: subscription {pid} is {sub_state.get(pid)}; nothing was submitted")
open_states = {"READY_FOR_REVIEW"}
draft = next((x for x in subs.get("data", []) if x["attributes"].get("state") in open_states), None)
if draft:
    rs_id = draft["id"]; print("Using draft review submission", rs_id)
else:
    rs_id = call("POST", "/v1/reviewSubmissions", {"data": {"type": "reviewSubmissions", "attributes": {"platform": "IOS"},
                 "relationships": {"app": {"data": {"type": "apps", "id": app_id}}}}})["data"]["id"]
    print("Created review submission", rs_id)
items = safe(f"/v1/reviewSubmissions/{rs_id}/items?include=appStoreVersion").get("data", [])
has_ver = any(((i.get("relationships") or {}).get("appStoreVersion") or {}).get("data") for i in items)
if not has_ver:
    call("POST", "/v1/reviewSubmissionItems", {"data": {"type": "reviewSubmissionItems", "relationships": {
        "reviewSubmission": {"data": {"type": "reviewSubmissions", "id": rs_id}},
        "appStoreVersion": {"data": {"type": "appStoreVersions", "id": ver["id"]}}}}})
    print("Added version", WANT_VERSION, "to submission")
for p in safe(f"/v1/apps/{app_id}/inAppPurchasesV2?limit=50").get("data", []):
    if p["attributes"].get("state") == "READY_TO_SUBMIT":
        call("POST", "/v1/inAppPurchaseSubmissions", {"data": {"type": "inAppPurchaseSubmissions", "relationships": {
            "inAppPurchaseV2": {"data": {"type": "inAppPurchases", "id": p["id"]}}}}})
        print("IAP submitted with version:", p["attributes"].get("productId"))
for g in safe(f"/v1/apps/{app_id}/subscriptionGroups?limit=20").get("data", []):
    for sub in safe(f"/v1/subscriptionGroups/{g['id']}/subscriptions").get("data", []):
        if sub["attributes"].get("state") == "READY_TO_SUBMIT":
            call("POST", "/v1/subscriptionSubmissions", {"data": {"type": "subscriptionSubmissions", "relationships": {
                "subscription": {"data": {"type": "subscriptions", "id": sub["id"]}}}}})
            print("Subscription submitted with version:", sub["attributes"].get("productId"))
res = call("PATCH", f"/v1/reviewSubmissions/{rs_id}", {"data": {"type": "reviewSubmissions", "id": rs_id, "attributes": {"submitted": True}}})
print("SUBMITTED FOR REVIEW:", res["data"]["attributes"].get("state"))
ver2 = call("GET", f"/v1/appStoreVersions/{ver['id']}")["data"]["attributes"]["appStoreState"]
print("Version state now:", ver2)
for p in safe(f"/v1/apps/{app_id}/inAppPurchasesV2?limit=50").get("data", []):
    print("IAP", p["attributes"].get("productId"), p["attributes"].get("state"))
for g in safe(f"/v1/apps/{app_id}/subscriptionGroups?include=subscriptions&limit=20").get("included", []):
    print("SUB", g["attributes"].get("productId"), g["attributes"].get("state"))
