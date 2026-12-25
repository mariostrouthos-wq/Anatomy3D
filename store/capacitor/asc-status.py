#!/usr/bin/env python3
"""Κατάσταση στο App Store Connect, μόνο ανάγνωση: εκδόσεις, συνδρομές, τιμές, διαθεσιμότητα στην ΕΕ, ερωτήσεις ηλικίας.
Read-only status: versions, subscriptions, prices in a few countries, availability per territory, age rating answers.
Every request is a GET. Env: as asc-prepare.py."""
import collections, os

HERE = os.path.dirname(os.path.abspath(__file__))
head = open(os.path.join(HERE, "asc-prepare.py"), encoding="utf-8").read().split('\napp = call("GET"')[0]
ns = {"__name__": "asc_common", "__file__": os.path.join(HERE, "asc-prepare.py")}
exec(compile(head, "asc-prepare-head", "exec"), ns)
COUNTRIES = ["GBR", "USA", "CYP", "GRC", "DEU"]

def get(path):
    try:
        return ns["call"]("GET", path)
    except Exception:
        return {}

app_id = get(f"/v1/apps?filter[bundleId]={ns['BUNDLE']}")["data"][0]["id"]
for v in get(f"/v1/apps/{app_id}/appStoreVersions?filter[platform]=IOS&limit=10").get("data", []):
    print("VERSION", v["attributes"]["versionString"], v["attributes"]["appStoreState"])
for b in get(f"/v1/builds?filter[app]={app_id}&sort=-uploadedDate&limit=5&include=preReleaseVersion").get("data", []):
    print("BUILD", b["attributes"]["version"], b["attributes"]["processingState"], b["attributes"]["uploadedDate"])

for g in get(f"/v1/apps/{app_id}/subscriptionGroups?limit=20").get("data", []):
    for s in get(f"/v1/subscriptionGroups/{g['id']}/subscriptions").get("data", []):
        print("SUB", s["attributes"].get("productId"), s["attributes"].get("state"))
        for c in COUNTRIES:
            r = get(f"/v1/subscriptions/{s['id']}/prices?filter[territory]={c}&include=subscriptionPricePoint,territory&limit=20")
            inc = {(i["type"], i["id"]): i["attributes"] for i in r.get("included", [])}
            cur = inc.get(("territories", c), {}).get("currency", "")
            for p in r.get("data", []):
                point = (p["relationships"]["subscriptionPricePoint"].get("data") or {}).get("id")
                a = p["attributes"]
                print("  PRICE", c, inc.get(("subscriptionPricePoints", point), {}).get("customerPrice"), cur,
                      "from", a.get("startDate"), "preserved" if a.get("preserved") else "")

av = get(f"/v1/apps/{app_id}/appAvailabilityV2").get("data")
if av:
    groups = collections.defaultdict(list)
    for t in get(f"/v2/appAvailabilities/{av['id']}/territoryAvailabilities?include=territory&limit=200").get("data", []):
        a = t["attributes"]
        groups[a.get("available"), tuple(a.get("contentStatuses") or [])].append((t["relationships"]["territory"].get("data") or {}).get("id"))
    for (ok, status), where in groups.items():
        print("AVAILABILITY", ok, list(status), len(where), sorted(filter(None, where)) if len(where) < 40 else "")

for i in get(f"/v1/apps/{app_id}/appInfos").get("data", []):
    age = get(f"/v1/appInfos/{i['id']}/ageRatingDeclaration").get("data") or {}
    print("APP INFO", i["attributes"].get("state") or i["attributes"].get("appStoreState"), "AGE RATING", age.get("attributes"))
print("STATUS DONE (read only)")
