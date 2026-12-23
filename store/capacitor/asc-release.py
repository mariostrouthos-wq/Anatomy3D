#!/usr/bin/env python3
"""Νέα έκδοση στο App Store Connect: τη φτιάχνει αν λείπει και βάζει τα κείμενα (release-<VERSION>.json).
Creates the App Store version VERSION if it is missing and writes its texts from release-<VERSION>.json
(whatsNew, promotionalText, description per locale). Then asc-prepare.py attaches the build and,
with SUBMIT=1, submits for review. Env: as asc-prepare.py, plus VERSION."""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
VERSION = os.environ["VERSION"].strip()
texts = json.load(open(os.path.join(HERE, f"release-{VERSION}.json"), encoding="utf-8"))

# reuse token/call from asc-prepare without running it
src = open(os.path.join(HERE, "asc-prepare.py"), encoding="utf-8").read()
head = src.split('app = call("GET"', 1)[0]
ns = {"__name__": "asc_common"}
exec(compile(head, "asc-prepare-head", "exec"), ns)
call, BUNDLE = ns["call"], ns["BUNDLE"]

app_id = call("GET", f"/v1/apps?filter[bundleId]={BUNDLE}")["data"][0]["id"]
vers = call("GET", f"/v1/apps/{app_id}/appStoreVersions?filter[platform]=IOS&limit=10")["data"]
for v in vers:
    print("VERSION", v["id"], v["attributes"]["versionString"], v["attributes"]["appStoreState"])
ver = next((v for v in vers if v["attributes"]["versionString"] == VERSION), None)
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
