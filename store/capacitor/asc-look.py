#!/usr/bin/env python3
"""Εμφάνιση στο App Store: υπότιτλος, λέξεις-κλειδιά, στιγμιότυπα, χωρίς βίντεο (store/appstore/<έκδοση>/).
Store look of an unreleased version: subtitle and keywords from look.json, screenshots from
<locale>/6.9 and <locale>/6.3 in file-name order (they replace all current ones), app previews removed.
6.3 is optional: without it Apple scales the 6.9 ones. "shots": "<locale>" in look.json reuses another locale's folder.
A locale missing from the app info is created with the en-US name and privacy link (asc-release.py creates it in the version).
Does nothing if the folder is missing; can be run again. Never submits. Env: as asc-prepare.py."""
import hashlib, json, os, sys, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
# reuse token/call from asc-prepare without running it
path = os.path.join(HERE, "asc-prepare.py")
ns = {"__name__": "asc_common", "__file__": path}
exec(compile(open(path, encoding="utf-8").read().split('app = call("GET"', 1)[0], "asc-prepare-head", "exec"), ns)
call, BUNDLE, VERSION = ns["call"], ns["BUNDLE"], ns["WANT_VERSION"]
DISPLAY = {"6.9": "APP_IPHONE_67", "6.3": "APP_IPHONE_61"}  # το API δεν έχει ξεχωριστό τύπο για 6,9" και 6,3"
EDITABLE = {"PREPARE_FOR_SUBMISSION", "DEVELOPER_REJECTED", "REJECTED", "METADATA_REJECTED", "INVALID_BINARY"}

folder = os.path.join(HERE, "..", "appstore", VERSION)
if not os.path.isdir(folder):
    print("No store look for", VERSION)
    sys.exit(0)
look = json.load(open(os.path.join(folder, "look.json"), encoding="utf-8"))
shots = {}
for loc, t in look.items():
    for size in DISPLAY:
        d = os.path.join(folder, t.get("shots", loc), size)
        if size == "6.9" or os.path.isdir(d):
            shots[loc, size] = sorted(os.path.join(d, f) for f in os.listdir(d) if f.endswith(".jpg")) if os.path.isdir(d) else []
if not all(0 < len(f) <= 10 for f in shots.values()):
    sys.exit(f"STOP: every locale and size needs 1 to 10 screenshots: {[k for k, f in shots.items() if not 0 < len(f) <= 10]}")
if bad := [l for l, t in look.items() if not 0 < len(t["subtitle"]) <= 30 or not 0 < len(t["keywords"]) <= 100]:
    sys.exit(f"STOP: subtitle over 30 or keywords over 100 characters: {bad}")

app_id = call("GET", f"/v1/apps?filter[bundleId]={BUNDLE}")["data"][0]["id"]
vers = call("GET", f"/v1/apps/{app_id}/appStoreVersions?filter[platform]=IOS&limit=10")["data"]
ver = next((v for v in vers if v["attributes"]["versionString"] == VERSION), None)
if not ver or ver["attributes"]["appStoreState"] not in EDITABLE:
    sys.exit(f"STOP: version {VERSION} is {ver['attributes']['appStoreState'] if ver else 'missing'}")
info = next((i for i in call("GET", f"/v1/apps/{app_id}/appInfos")["data"]
             if (i["attributes"].get("state") or i["attributes"].get("appStoreState")) in EDITABLE), None)
if not info:
    sys.exit("STOP: no editable app info")
infos = {l["attributes"]["locale"]: l for l in call("GET", f"/v1/appInfos/{info['id']}/appInfoLocalizations?limit=50")["data"]}
info_locs = {k: l["id"] for k, l in infos.items()}
ver_locs = {l["attributes"]["locale"]: l["id"] for l in call("GET", f"/v1/appStoreVersions/{ver['id']}/appStoreVersionLocalizations?limit=50")["data"]}
if missing := [l for l in look if l not in ver_locs]:
    sys.exit(f"STOP: locales missing in App Store Connect: {missing}")

def patch(kind, id_, attrs):
    return call("PATCH", f"/v1/{kind}/{id_}", {"data": {"type": kind, "id": id_, "attributes": attrs}})

def create(kind, attrs, rel, rel_kind, rel_id):
    return call("POST", f"/v1/{kind}", {"data": {"type": kind, "attributes": attrs,
                "relationships": {rel: {"data": {"type": rel_kind, "id": rel_id}}}}})["data"]

common = {k: v for k in ("name", "privacyPolicyUrl") if (v := infos["en-US"]["attributes"].get(k))}
for loc in look:
    if loc not in info_locs:
        info_locs[loc] = create("appInfoLocalizations", {"locale": loc, **common}, "appInfo", "appInfos", info["id"])["id"]
        print(loc, "app info created")
    elif not infos[loc]["attributes"].get("name"):  # φτιαγμένη αυτόματα από την Apple, χωρίς όνομα
        patch("appInfoLocalizations", info_locs[loc], common)

def upload(set_id, file):
    data = open(file, "rb").read()
    shot = create("appScreenshots", {"fileName": os.path.basename(file), "fileSize": len(data)},
                  "appScreenshotSet", "appScreenshotSets", set_id)
    for op in shot["attributes"]["uploadOperations"]:
        part = data[op["offset"]:op["offset"] + op["length"]]
        req = urllib.request.Request(op["url"], data=part, method=op["method"],
                                     headers={h["name"]: h["value"] for h in op["requestHeaders"]})
        urllib.request.urlopen(req).close()
    patch("appScreenshots", shot["id"], {"uploaded": True, "sourceFileChecksum": hashlib.md5(data).hexdigest()})
    return shot["id"]

def wait_ready(id_):
    for _ in range(60):
        st = call("GET", f"/v1/appScreenshots/{id_}")["data"]["attributes"]["assetDeliveryState"]
        if st["state"] == "COMPLETE":
            return
        if st["state"] == "FAILED":
            sys.exit(f"STOP: Apple refused a screenshot: {st.get('errors')}")
        time.sleep(5)
    sys.exit("STOP: a screenshot is still processing; check App Store Connect")

for loc, t in look.items():
    patch("appInfoLocalizations", info_locs[loc], {"subtitle": t["subtitle"]})
    patch("appStoreVersionLocalizations", ver_locs[loc], {"keywords": t["keywords"]})
    base = f"/v1/appStoreVersionLocalizations/{ver_locs[loc]}"
    for s in call("GET", f"{base}/appPreviewSets?limit=50")["data"]:
        call("DELETE", f"/v1/appPreviewSets/{s['id']}")
        print(loc, "previews removed:", s["attributes"].get("previewType"))
    for s in call("GET", f"{base}/appScreenshotSets?limit=50")["data"]:
        call("DELETE", f"/v1/appScreenshotSets/{s['id']}")
    for size, kind in DISPLAY.items():
        if (loc, size) not in shots:
            continue
        set_id = create("appScreenshotSets", {"screenshotDisplayType": kind}, "appStoreVersionLocalization",
                        "appStoreVersionLocalizations", ver_locs[loc])["id"]
        ids = [upload(set_id, f) for f in shots[loc, size]]
        for i in ids:
            wait_ready(i)
        call("PATCH", f"/v1/appScreenshotSets/{set_id}/relationships/appScreenshots",
             {"data": [{"type": "appScreenshots", "id": i} for i in ids]})
        print(loc, size, "screenshots:", len(ids))
print("LOOK DONE")
