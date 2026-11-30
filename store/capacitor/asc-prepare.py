#!/usr/bin/env python3
"""Ετοιμάζει την έκδοση για υποβολή μέσω App Store Connect API (χωρίς να την υποβάλει).
Prepares the App Store version via the App Store Connect API: attaches the newest valid build
to the editable version and prints the state of every in-app purchase / subscription.
It never submits anything for review.
Env (set by Codemagic's App Store Connect integration): APP_STORE_CONNECT_ISSUER_ID,
APP_STORE_CONNECT_KEY_IDENTIFIER, APP_STORE_CONNECT_PRIVATE_KEY. Optional: BUILD (number), VERSION."""
import json, os, sys, time, urllib.request, urllib.error
import jwt

API = "https://api.appstoreconnect.apple.com"
BUNDLE = os.environ.get("BUNDLE_ID", "com.mariostrouthos.anatomy3d")
WANT_BUILD = os.environ.get("BUILD", "").strip()
WANT_VERSION = os.environ.get("VERSION", "1.0.0").strip()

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

builds = call("GET", f"/v1/builds?filter[app]={app_id}&sort=-uploadedDate&limit=20&include=preReleaseVersion")["data"]
for b in builds:
    a = b["attributes"]
    print("BUILD", b["id"], a["version"], a["processingState"], "expired" if a.get("expired") else "",
          "encryption:", a.get("usesNonExemptEncryption"))
valid = [b for b in builds if b["attributes"]["processingState"] == "VALID" and not b["attributes"].get("expired")]
if WANT_BUILD:
    valid = [b for b in valid if b["attributes"]["version"] == WANT_BUILD]
if not valid:
    sys.exit("No VALID build to attach yet")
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

subs = call("GET", f"/v1/apps/{app_id}/reviewSubmissions?filter[platform]=IOS&limit=10")
for s in subs.get("data", []):
    print("REVIEW_SUBMISSION", s["id"], s["attributes"].get("state"))
print("DONE (nothing was submitted for review)")
