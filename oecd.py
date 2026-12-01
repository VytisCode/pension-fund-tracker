"""OECD pensijų statistika „Šalių palyginimo“ skirtukui „Baltija ir pasaulis“ (site/oecd.js) -> docs/data_oecd.js.

Šaltinis – data/oecd_pensions.csv (tools/fetch_oecd.py, OECD Data Explorer, CC BY 4.0). Čia tik perrašoma į kompaktišką
formą: šalis (ISO2, kad naršyklė pavadinimus parodytų 4 kalbomis – Intl.DisplayNames), metų eilutės, grupės (Europa, pasaulis).
Skaičiai nekeičiami; išvestinis tik „išmokos / įmokos, %“ (abu tos pačios šalies valiuta, tie patys metai).
"""
import csv
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "data" / "oecd_pensions.csv"

# ISO 3166 alpha-3 -> alpha-2 (tik OECD rinkinyje esančios jurisdikcijos); XKV – Kosovas (XK)
ISO2 = dict(AGO="AO", ALB="AL", ARG="AR", ARM="AM", AUS="AU", AUT="AT", BEL="BE", BGR="BG", BOL="BO", BRA="BR", BWA="BW", CAN="CA", CHE="CH",
            CHL="CL", CHN="CN", COL="CO", CRI="CR", CYP="CY", CZE="CZ", DEU="DE", DNK="DK", DOM="DO", EGY="EG", ESP="ES", EST="EE", FIN="FI",
            FRA="FR", GBR="GB", GEO="GE", GHA="GH", GRC="GR", GUY="GY", HKG="HK", HND="HN", HRV="HR", HUN="HU", IDN="ID", IND="IN", IRL="IE",
            ISL="IS", ISR="IL", ITA="IT", JAM="JM", JOR="JO", JPN="JP", KAZ="KZ", KEN="KE", KOR="KR", LIE="LI", LSO="LS", LTU="LT", LUX="LU",
            LVA="LV", MAC="MO", MAR="MA", MDV="MV", MEX="MX", MKD="MK", MLT="MT", MOZ="MZ", MUS="MU", MWI="MW", MYS="MY", NAM="NA", NGA="NG",
            NLD="NL", NOR="NO", NZL="NZ", PAK="PK", PAN="PA", PER="PE", PHL="PH", PNG="PG", POL="PL", PRT="PT", PRY="PY", ROU="RO", RWA="RW",
            SAU="SA", SGP="SG", SLV="SV", SRB="RS", SUR="SR", SVK="SK", SVN="SI", SWE="SE", SWZ="SZ", THA="TH", TTO="TT", TUR="TR", TZA="TZ",
            UGA="UG", UKR="UA", URY="UY", USA="US", XKV="XK", ZAF="ZA", ZMB="ZM", ZWE="ZW")
# Nerodomos: agregatai ir mažos priklausomos teritorijos (Gibraltaras, Meno sala, Gernsis – jų santykiai su BVP iškreiptų palyginimą)
SKIP = {"OECD_REP", "EU27", "GIB", "IMN", "GGY", "JEY"}
EU27 = {"AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE"}
EUROPE = EU27 | {"GB", "NO", "IS", "CH", "LI", "AL", "MK", "RS", "XK", "UA"}
COLS = [("a", "assets_gdp"), ("ic", "inv_cost"), ("eq", "equity"), ("bd", "bonds"), ("cs", "cash")]


def build():
    if not SRC.exists():
        return None
    rows = list(csv.DictReader(open(SRC, encoding="utf-8")))
    y0, y1 = 2001, max(int(r["year"]) for r in rows if r["assets_gdp"])
    years = list(range(y0, y1 + 1))
    c, eu_nrr = {}, None
    for r in rows:
        if r["area"] == "EU27" and r["nrr_m"]:
            eu_nrr = [float(r["nrr_m"]), float(r["nrr_mv"] or r["nrr_m"]), int(r["year"])]
        if r["area"] in SKIP or r["area"] not in ISO2:
            continue
        y = int(r["year"])
        if y < y0 or y > y1:
            continue
        k = ISO2[r["area"]]
        d = c.setdefault(k, {s: [None] * len(years) for s, _ in COLS + [("br", "")]})
        i = y - y0
        for s, f in COLS:
            if r[f] != "":
                d[s][i] = float(r[f])
        try:                                              # išmokos / įmokos, % (tos pačios valiutos, tų pačių metų sumos)
            ct, bn = float(r["contrib"]), float(r["benefits"])
            if ct > 0:
                d["br"][i] = round(bn / ct * 100, 1)
        except ValueError:
            pass
        if r["nrr_m"]:
            d["nrr"] = [float(r["nrr_m"]), float(r["nrr_mv"] or r["nrr_m"]), y]
    for k, d in c.items():                                # tuščias eilutes – išmesti (mažina failą)
        for s, _ in COLS + [("br", "")]:
            if all(v is None for v in d[s]):
                del d[s]
    return {"y": years, "c": c, "eu": sorted(k for k in c if k in EU27), "europe": sorted(k for k in c if k in EUROPE), "eu_nrr": eu_nrr,
            "upd": max((r["first_seen"] for r in rows), default="")}


if __name__ == "__main__":
    d = build()
    print(len(d["c"]), "šalių,", d["y"][0], "–", d["y"][-1], "; LT:", {k: v for k, v in d["c"]["LT"].items() if k != "br"})
