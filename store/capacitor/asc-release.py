#!/usr/bin/env python3
"""Νέα έκδοση στο App Store Connect: τη φτιάχνει αν λείπει και βάζει τα κείμενα (release-<VERSION>.json).
Creates the App Store version VERSION if it is missing and writes its texts from release-<VERSION>.json
(whatsNew, promotionalText, description per locale). asc-prepare.py then attaches the build.
This script never submits. If an older version is still waiting for review it stops, unless WITHDRAW=1:
then it takes that version out of review and renames it to VERSION.
Env: as asc-prepare.py."""
import json, os, sys, time

HERE = os.path.dirname(os.path.abspath(__file__))

# reuse token/call from asc-prepare without running it
src = open(os.path.join(HERE, "asc-prepare.py"), encoding="utf-8").read()
head = src.split('app = call("GET"', 1)[0]
ns = {"__name__": "asc_common", "__file__": os.path.join(HERE, "asc-prepare.py")}
exec(compile(head, "asc-prepare-head", "exec"), ns)
call, BUNDLE, VERSION = ns["call"], ns["BUNDLE"], ns["WANT_VERSION"]
texts = json.load(open(os.path.join(HERE, f"release-{VERSION}.json"), encoding="utf-8"))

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
for l in locs:
    loc = l["attributes"]["locale"]
    t = texts.get(loc) or texts.get(loc.split("-")[0]) or {"whatsNew": texts["_default_whatsNew"]}
    attrs = {k: v for k, v in t.items() if v}
    call("PATCH", f"/v1/appStoreVersionLocalizations/{l['id']}", {"data": {"type": "appStoreVersionLocalizations",
         "id": l["id"], "attributes": attrs}})
    print("TEXTS set for", loc, sorted(attrs))
print("TEXTS DONE")
