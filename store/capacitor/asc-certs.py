#!/usr/bin/env python3
"""Σβήνει μόνο το παλιό πιστοποιητικό διανομής και τα profiles ΑΥΤΗΣ της εφαρμογής, πριν φτιαχτούν νέα.
Removes this app's App Store profiles and the distribution certificates used by them, so that the build
can create fresh ones. A certificate that a profile of another app also uses is kept.
Env: as asc-prepare.py."""
import os, urllib.error

HERE = os.path.dirname(os.path.abspath(__file__))
# reuse token/call from asc-prepare without running it
path = os.path.join(HERE, "asc-prepare.py")
ns = {"__name__": "asc_common", "__file__": path}
exec(compile(open(path, encoding="utf-8").read().split('app = call("GET"', 1)[0], "asc-prepare-head", "exec"), ns)
call, BUNDLE = ns["call"], ns["BUNDLE"]

res = call("GET", "/v1/profiles?include=bundleId,certificates&limit=200&limit[certificates]=50")
bundle = {i["id"]: i["attributes"]["identifier"] for i in res.get("included", []) if i["type"] == "bundleIds"}
mine, others = [], set()
for p in res["data"]:
    rel = p["relationships"]
    certs = {c["id"] for c in rel["certificates"].get("data") or []}
    app = bundle.get((rel["bundleId"].get("data") or {}).get("id"))
    if app == BUNDLE and p["attributes"]["profileType"] == "IOS_APP_STORE":
        mine.append((p["id"], certs))
    else:
        others |= certs

def delete(kind, id_):
    try:
        call("DELETE", f"/v1/{kind}/{id_}")
        print("DELETED", kind, id_)
    except urllib.error.HTTPError as e:
        if e.code != 404:
            raise

for pid, _ in mine:
    delete("profiles", pid)
for cid in sorted(set().union(*(c for _, c in mine)) - others):
    delete("certificates", cid)
print("KEPT certificates of other apps:", len(others))
