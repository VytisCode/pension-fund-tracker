"""OECD pensijų statistika visoms šalims -> data/oecd_pensions.csv (tik papildomas).

Savininkas 2026-12-01: „Šalių palyginime“ palyginti Lietuvą, Latviją ir Estiją su Europa ir pasauliu pagal OECD duomenis
(tie patys skaičiai, iš kurių sudaromi OECD „Pensions Outlook“ ir „Pension Markets in Focus“ leidiniai). Šaltinis – OECD
Data Explorer SDMX API (be rakto, licencija CC BY 4.0). Duomenys metiniai (OECD naujus metus skelbia ~lapkritį), todėl
update.yml tikrina kartą per dieną (daily_due bx.oecd), o failas papildomas: nauji metai ar tušti laukai; paskutinių 2 metų
reikšmės, kurias OECD pataiso, atnaujinamos ir registruojamos data/oecd_revisions.csv (savininkas 2026-12-01).

Stulpeliai (viena eilutė – šalis ir metai):
  assets_gdp  – lėšos, skirtos pensijai (visos kaupiamosios pensijos: fondai, draudimo sutartys ir kt.), % BVP (DF_PA 1000)
  inv_cost    – investavimo išlaidos, % turto (DF_OC 4410)
  equity/bonds/cash – pensijų fondų turto dalis akcijose / obligacijose / pinigais, %, įskaitant per investicinius fondus
                (DF_WI: (1245+1276)/1000, (1215+1274)/1000, (1210+1272)/1000); tuščia, jei šalis neskaido investicinių fondų
                (išskaidyta < 90 % 1270) – kitaip dalis būtų per maža
  contrib, benefits – įmokos ir išmokos per metus, mln. nacionalinės valiutos (DF_BC 3100, 4000)
  nrr_m, nrr_mv – grynoji pakeitimo norma vidutinį atlyginimą gaunančiam vyrui: tik privalomos sistemos / su savanoriškomis,
                % atlyginimo prieš pensiją (OECD „Pensions at a Glance“, DF_PRR NPRR100)

Naudojimas: python tools/fetch_oecd.py [aplankas]
"""
import csv
import io
import sys
import time
import urllib.request
from datetime import date
from pathlib import Path

args = [a for a in sys.argv[1:] if not a.startswith("--")]
OUT = Path(args[0]) if args else Path(__file__).resolve().parent.parent / "data"
API = "https://sdmx.oecd.org/public/rest/data/"
FIELDS = ["area", "year", "assets_gdp", "inv_cost", "equity", "bonds", "cash", "contrib", "benefits", "nrr_m", "nrr_mv", "first_seen"]
Q = {
    "pa": ("OECD.DAF.CM,DSD_FP@DF_PA,1.0", ".A.1000.PT_B1GQ._T._T._T"),
    "oc": ("OECD.DAF.CM,DSD_FP@DF_OC,1.0", ".A.4410.PT_AS._T._T._T"),
    "wi": ("OECD.DAF.CM,DSD_FP@DF_WI,1.0", ".A.1000+1245+1270+1272+1274+1276+1277+1278+1215+1210.USD._T._T._T"),
    "bc": ("OECD.DAF.CM,DSD_FP@DF_BC,1.0", ".A.3100+4000.XDC._T._T._T"),
    "pr": ("OECD.ELS.SPD,DSD_PAG@DF_PRR,1.0", ".A.NPRR100..M._Z.M+MV"),
}


def get(flow, key):
    u = f"{API}{flow}/{key}?startPeriod=2001&dimensionAtObservation=AllDimensions&format=csvfile"
    err = None
    for i in range(4):
        try:
            req = urllib.request.Request(u, headers={"User-Agent": "pension-fund-tracker", "Accept": "application/vnd.sdmx.data+csv"})
            with urllib.request.urlopen(req, timeout=90) as r:
                return list(csv.DictReader(io.StringIO(r.read().decode("utf-8-sig"))))
        except Exception as e:                            # OECD API riboja užklausų dažnį – palaukti ir kartoti
            err = e
            time.sleep(10 * (i + 1))
    raise err


def r2(v):
    return "" if v is None else f"{round(v, 2):g}"


def build():
    D = {}
    put = lambda a, y, k, v: D.setdefault((a, y), {}).__setitem__(k, v)
    for k, (flow, key) in Q.items():
        rows = get(flow, key)
        print(f"{k}: {len(rows)} eilučių")
        for r in rows:
            v = r.get("OBS_VALUE")
            if v in (None, ""):
                continue
            a, y, m = r["REF_AREA"], r["TIME_PERIOD"], r["MEASURE"]
            if k == "pa":
                put(a, y, "gdp", float(v))
            elif k == "oc":
                put(a, y, "ic", float(v))
            elif k == "wi":
                put(a, y, "w" + m, float(v))
            elif k == "bc":
                put(a, y, "b" + m, v)
            elif k == "pr":
                put(a, y, "nrr_" + r["OPTIONALITY"].lower(), v)
        time.sleep(2)
    out = {}
    for (a, y), d in D.items():
        eq = bd = cs = None
        T = d.get("w1000")
        if T and T > 0:
            mf = d.get("w1270") or 0
            br = sum(d.get(x) or 0 for x in ("w1272", "w1274", "w1276", "w1277", "w1278"))
            if not mf or br >= 0.9 * mf:
                g = lambda *ks: None if all(d.get(x) is None for x in ks) else sum(d.get(x) or 0 for x in ks) / T * 100
                eq, bd, cs = g("w1245", "w1276"), g("w1215", "w1274"), g("w1210", "w1272")
        row = {"area": a, "year": y, "assets_gdp": r2(d.get("gdp")), "inv_cost": r2(d.get("ic")), "equity": r2(eq), "bonds": r2(bd), "cash": r2(cs),
               "contrib": d.get("b3100", ""), "benefits": d.get("b4000", ""), "nrr_m": d.get("nrr_m", ""), "nrr_mv": d.get("nrr_mv", "")}
        if any(row[f] != "" for f in FIELDS[2:-1]):
            out[(a, y)] = row
    return out


def _diff(a, b):
    try:
        return abs(float(a) - float(b)) > 1e-9
    except ValueError:
        return a != b


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    path = OUT / "oecd_pensions.csv"
    old = {}
    if path.exists():
        with open(path, encoding="utf-8") as f:
            for r in csv.DictReader(f):
                old[(r["area"], r["year"])] = r
    new = build()
    if len(new) < 500:
        raise SystemExit(f"klaida: OECD grąžino per mažai eilučių ({len(new)}) – failas nekeičiamas")
    today, add, fill = date.today().isoformat(), 0, 0
    last = max(int(k[1]) for k in new)
    revs = []
    for k, r in new.items():
        if k not in old:
            old[k] = {**r, "first_seen": today}; add += 1
        else:                                             # istorija neperrašoma – papildomi tik tušti laukai
            for f in FIELDS[2:-1]:
                if not old[k].get(f) and r[f] != "":
                    old[k][f] = r[f]; fill += 1
                elif int(k[1]) >= last - 1 and r[f] != "" and old[k].get(f) and _diff(old[k][f], r[f]):
                    # savininkas 2026-12-01: OECD pataiso naujausius metus – paskutinių 2 metų reikšmės atnaujinamos, kiekvienas pakeitimas -> oecd_revisions.csv
                    revs.append([today, k[0], k[1], f, old[k][f], r[f]]); old[k][f] = r[f]
    if revs:
        rp = OUT / "oecd_revisions.csv"
        new_file = not rp.exists()
        with open(rp, "a", encoding="utf-8", newline="") as f:
            w = csv.writer(f)
            if new_file:
                w.writerow(["date", "area", "year", "field", "old", "new"])
            w.writerows(revs)
    with open(path, "w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=FIELDS)
        w.writeheader()
        for k in sorted(old):
            w.writerow({f: old[k].get(f, "") for f in FIELDS})
    print(f"OECD: {len(old)} eilučių, naujų {add}, papildytų laukų {fill}, OECD pataisytų {len(revs)}; naujausi metai {max(k[1] for k in old)}")


if __name__ == "__main__":
    main()
