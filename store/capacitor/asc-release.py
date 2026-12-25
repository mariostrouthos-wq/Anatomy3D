#!/usr/bin/env python3
"""Νέα έκδοση στο App Store Connect: τη φτιάχνει αν λείπει και βάζει τα κείμενα (release-<VERSION>.json).
Creates the App Store version VERSION if it is missing and writes its texts from release-<VERSION>.json
(whatsNew, promotionalText, description per locale; "_review_notes" = notes for App Review). Locales that App Store Connect does not have yet are
created, with the support and marketing links of en-US. asc-prepare.py then attaches the build.
This script never submits. If an older version is still waiting for review it stops, unless WITHDRAW=1:
then it takes that version out of review and renames it to VERSION.
Env: as asc-prepare.py."""
import json, os, sys, time, unicodedata

HERE = os.path.dirname(os.path.abspath(__file__))

# reuse token/call from asc-prepare without running it
src = open(os.path.join(HERE, "asc-prepare.py"), encoding="utf-8").read()
head = src.split('app = call("GET"', 1)[0]
ns = {"__name__": "asc_common", "__file__": os.path.join(HERE, "asc-prepare.py")}
exec(compile(head, "asc-prepare-head", "exec"), ns)
call, BUNDLE, VERSION = ns["call"], ns["BUNDLE"], ns["WANT_VERSION"]
texts = json.load(open(os.path.join(HERE, f"release-{VERSION}.json"), encoding="utf-8"))
# έλεγχος αρχείων πριν αλλάξει οτιδήποτε στο App Store Connect
look_dir = os.path.join(HERE, "..", "appstore", VERSION)
look = json.load(open(os.path.join(look_dir, "look.json"), encoding="utf-8")) if os.path.isdir(look_dir) else {}
LIMITS = {"whatsNew": 4000, "promotionalText": 170, "description": 4000}
new_ok = {l for l, t in texts.items() if not l.startswith("_") and l in look and all(t.get(k) for k in LIMITS)}
if bad := [(l, k) for l, t in texts.items() if not l.startswith("_") for k, n in LIMITS.items() if len(t.get(k) or "") > n]:
    sys.exit(f"STOP: texts too long: {bad}")
# η Apple δεν δέχεται σύμβολα όπως ☆ ή emoji στα κείμενα
if bad := [(l, k, c) for l, t in texts.items() if isinstance(t, dict) for k in LIMITS for c in t.get(k) or "" if unicodedata.category(c) == "So"]:
    sys.exit(f"STOP: symbols Apple rejects: {bad}")
if bad := [l for l in look if l not in texts]:
    sys.exit(f"STOP: locales in look.json without texts: {bad}")
shot_dir = lambda l: os.path.join(look_dir, look[l].get("shots", l), "6.9")
if bad := [l for l in look if not (os.path.isdir(shot_dir(l)) and any(f.endswith(".jpg") for f in os.listdir(shot_dir(l))))]:
    sys.exit(f"STOP: locales without 6.9 screenshots: {bad}")

app_id = call("GET", f"/v1/apps?filter[bundleId]={BUNDLE}")["data"][0]["id"]
vers = call("GET", f"/v1/apps/{app_id}/appStoreVersions?filter[platform]=IOS&limit=10")["data"]
for v in vers:
    print("VERSION", v["id"], v["attributes"]["versionString"], v["attributes"]["appStoreState"])
ver = next((v for v in vers if v["attributes"]["versionString"] == VERSION), None)
IN_QUEUE = {"WAITING_FOR_REVIEW", "IN_REVIEW", "PENDING_DEVELOPER_RELEASE", "PENDING_APPLE_RELEASE", "PROCESSING_FOR_APP_STORE"}
DONE = {"READY_FOR_SALE", "REPLACED_WITH_NEW_VERSION", "REMOVED_FROM_SALE", "DEVELOPER_REMOVED_FROM_SALE"}
if ver and ver["attributes"]["appStoreState"] in IN_QUEUE | DONE:
    sys.exit(f"STOP: {VERSION} is already {ver['attributes']['appStoreState']}; raise the version in package.json")
old = None if ver else next((v for v in vers if v["attributes"]["appStoreState"] not in DONE), None)
if old:  # η Apple δέχεται μόνο μία ανοιχτή έκδοση κάθε φορά
    name, state = old["attributes"]["versionString"], old["attributes"]["appStoreState"]
    if state in IN_QUEUE:
        if os.environ.get("WITHDRAW") != "1" or state != "WAITING_FOR_REVIEW":
            sys.exit(f"STOP: version {name} is {state}. Wait for Apple, or run with WITHDRAW=1 while it is WAITING_FOR_REVIEW")
        for s in call("GET", f"/v1/apps/{app_id}/reviewSubmissions?filter[platform]=IOS&filter[state]=WAITING_FOR_REVIEW")["data"]:
            call("PATCH", f"/v1/reviewSubmissions/{s['id']}", {"data": {"type": "reviewSubmissions", "id": s["id"], "attributes": {"canceled": True}}})
            print("WITHDRAWN review submission", s["id"])
        for _ in range(30):
            state = call("GET", f"/v1/appStoreVersions/{old['id']}")["data"]["attributes"]["appStoreState"]
            if state not in IN_QUEUE:
                break
            time.sleep(10)
        else:
            sys.exit(f"STOP: version {name} is still {state}; run again in a few minutes")
    ver = call("PATCH", f"/v1/appStoreVersions/{old['id']}", {"data": {"type": "appStoreVersions", "id": old["id"],
               "attributes": {"versionString": VERSION}}})["data"]
    print("RENAMED version", name, "->", VERSION)
if not ver:
    ver = call("POST", "/v1/appStoreVersions", {"data": {"type": "appStoreVersions",
               "attributes": {"platform": "IOS", "versionString": VERSION, "releaseType": "AFTER_APPROVAL"},
               "relationships": {"app": {"data": {"type": "apps", "id": app_id}}}}})["data"]
    print("CREATED version", VERSION, ver["id"])

locs = call("GET", f"/v1/appStoreVersions/{ver['id']}/appStoreVersionLocalizations?limit=50")["data"]
main = next(l["attributes"] for l in locs if l["attributes"]["locale"] == "en-US")
have = {l["attributes"]["locale"] for l in locs}
for loc in sorted(new_ok - have):
    attrs = {"locale": loc, **{k: main[k] for k in ("supportUrl", "marketingUrl") if main.get(k)}}
    locs.append(call("POST", "/v1/appStoreVersionLocalizations", {"data": {"type": "appStoreVersionLocalizations", "attributes": attrs,
                "relationships": {"appStoreVersion": {"data": {"type": "appStoreVersions", "id": ver["id"]}}}}})["data"])
    print("LOCALE created:", loc)
for l in locs:
    loc = l["attributes"]["locale"]
    t = texts.get(loc) or texts.get(loc.split("-")[0]) or {"whatsNew": texts["_default_whatsNew"]}
    attrs = {k: v for k, v in t.items() if v}
    call("PATCH", f"/v1/appStoreVersionLocalizations/{l['id']}", {"data": {"type": "appStoreVersionLocalizations",
         "id": l["id"], "attributes": attrs}})
    print("TEXTS set for", loc, sorted(attrs))
print("TEXTS DONE")

# σημειώσεις για τον έλεγχο της Apple· τα στοιχεία επικοινωνίας μένουν όπως είναι στο App Store Connect
if notes := texts.get("_review_notes"):
    detail = call("GET", f"/v1/appStoreVersions/{ver['id']}/appStoreReviewDetail").get("data")
    if detail:
        call("PATCH", f"/v1/appStoreReviewDetails/{detail['id']}", {"data": {"type": "appStoreReviewDetails", "id": detail["id"],
             "attributes": {"notes": notes}}})
    else:
        call("POST", "/v1/appStoreReviewDetails", {"data": {"type": "appStoreReviewDetails", "attributes": {"notes": notes},
             "relationships": {"appStoreVersion": {"data": {"type": "appStoreVersions", "id": ver["id"]}}}}})
        print("!! no App Review contact details on this version: fill them in App Store Connect before submitting")
    print("REVIEW NOTES set")
