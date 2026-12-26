#!/usr/bin/env python3
"""Αλλάζει την τιμή μιας εφάπαξ αγοράς στο App Store Connect, αμέσως. Μόνο με το OK του Mario.
Sets the price of a one-time in-app purchase, effective at once: the same euro amount in every euro country,
and Apple's equivalent of it everywhere else. Run only with the owner's OK.
Env: PRODUCT (default pro_lifetime), PRICE_EUR (required), DRY=1 (print only); keys as asc-prepare.py."""
import os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
head = open(os.path.join(HERE, "asc-prepare.py"), encoding="utf-8").read().split('\napp = call("GET"')[0]
ns = {"__name__": "asc_common", "__file__": os.path.join(HERE, "asc-prepare.py")}
exec(compile(head, "asc-prepare-head", "exec"), ns)
call = ns["call"]
PRODUCT = os.environ.get("PRODUCT", "pro_lifetime")
PRICE = float(os.environ["PRICE_EUR"])
DRY = os.environ.get("DRY") == "1"
BASE = "CYP"
EURO = [BASE] + "GRC DEU FRA ITA ESP PRT NLD BEL AUT IRL FIN EST LVA LTU SVK SVN LUX MLT HRV BGR".split()

app_id = call("GET", f"/v1/apps?filter[bundleId]={ns['BUNDLE']}")["data"][0]["id"]
found = call("GET", f"/v1/apps/{app_id}/inAppPurchasesV2?filter[productId]={PRODUCT}").get("data", [])
if len(found) != 1:
    sys.exit(f"{PRODUCT} not found")
iap = found[0]["id"]
print("IAP", iap, PRODUCT, found[0]["attributes"].get("state"))

def point(territory):
    """Το σημείο τιμής PRICE σε αυτή τη χώρα, αν η χώρα τιμολογείται σε ευρώ."""
    path = f"/v2/inAppPurchases/{iap}/pricePoints?filter[territory]={territory}&include=territory&limit=8000"
    while path:
        r = call("GET", path)
        if any(i["type"] == "territories" and i["attributes"].get("currency") != "EUR" for i in r.get("included", [])):
            return None
        for p in r["data"]:
            if float(p["attributes"]["customerPrice"]) == PRICE:
                return p["id"]
        path = r.get("links", {}).get("next", "").replace(ns["API"], "")
    return None

points = {t: point(t) for t in EURO}
print("EURO COUNTRIES", len([1 for p in points.values() if p]), "without this price point:", [t for t, p in points.items() if not p])
if not points[BASE]:
    sys.exit(f"No price point {PRICE} EUR in {BASE}")

if DRY:
    print("DRY: nothing was changed")
    sys.exit()
points = {t: p for t, p in points.items() if p}
call("POST", "/v1/inAppPurchasePriceSchedules", {
    "data": {"type": "inAppPurchasePriceSchedules", "relationships": {
        "inAppPurchase": {"data": {"type": "inAppPurchases", "id": iap}},
        "baseTerritory": {"data": {"type": "territories", "id": BASE}},
        "manualPrices": {"data": [{"type": "inAppPurchasePrices", "id": "${%s}" % t} for t in points]}}},
    "included": [{"type": "inAppPurchasePrices", "id": "${%s}" % t, "attributes": {"startDate": None, "endDate": None},
                  "relationships": {"inAppPurchaseV2": {"data": {"type": "inAppPurchases", "id": iap}},
                                    "inAppPurchasePricePoint": {"data": {"type": "inAppPurchasePricePoints", "id": p}}}}
                 for t, p in points.items()]})

for kind, where in (("manualPrices", "CYP,GRC,DEU"), ("automaticPrices", "USA,GBR,AUS,CAN")):
    r = call("GET", f"/v1/inAppPurchasePriceSchedules/{iap}/{kind}?filter[territory]={where}&include=inAppPurchasePricePoint,territory&limit=50")
    inc = {(i["type"], i["id"]): i["attributes"] for i in r.get("included", [])}
    for p in r["data"]:
        rel = p["relationships"]
        t = (rel["territory"].get("data") or {}).get("id")
        pp = (rel["inAppPurchasePricePoint"].get("data") or {}).get("id")
        print("NOW", kind, t, inc.get(("inAppPurchasePricePoints", pp), {}).get("customerPrice"),
              inc.get(("territories", t), {}).get("currency"), "from", p["attributes"].get("startDate"))
print("PRICE DONE")
