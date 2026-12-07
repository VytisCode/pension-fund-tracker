#!/usr/bin/env python3
"""Lyginamųjų akcijų indeksų struktūra (regionai, šalys, sektoriai) → data/bench_mix.csv (tik išvestiniai sumos).

Indeksų sudėtis – PRIVATI (SEB–Solactive sutartis, savininkas 2026-12-04): /mnt/project-files/solactive/sudetis/<YYYY-MM>/<TICKER>.csv
(renka Claude sesija, ne viešas robotas). Į viešą repo rašomos tik suminės dalys pagal regioną / šalį / sektorių
(kaip Solactive faktų lapuose), ne pozicijos.

Šalis – iš Bloomberg biržos kodo (Honkonge listinguojamos CN/KY/BM įmonės → Kinija). Regionai – tokie patys kaip
tools/ms_lookthrough.py (Morningstar), kad sutaptų su fondų pjūviais. Sektoriai – Morningstar sektorius (LA03Z) didžiausioms
akcijoms (/mnt/project-files/solactive/ms/ids.csv + sector.csv); likusioms – to paties regiono klasifikuotų akcijų sektorių
pasiskirstymas (pažymima `cov` – klasifikuota svorio dalis).
  python tools/bench_mix.py [YYYY-MM]
"""
import csv
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
from ms_lookthrough import CTY_REG, REGIONS, SECTORS  # noqa: E402

PRIV = Path("/mnt/project-files/solactive")
OUT = ROOT / "data" / "bench_mix.csv"
EQ_INDEXES = ("SESGGMN", "SCTBGMN")
# obligacijų indeksai → pajamingumo prielaida (Solactive YTM neskelbia; tokios pat numatytosios kaip privačiame Excel)
BD_INDEXES = {"SOLEUSOV": 0.03, "SOLEUSRC": 0.035, "SOLEUHYC": 0.055, "SOLEBLS": 0.06}
EXCH = {**{k: "US" for k in ("UW", "UN", "UQ", "UF", "UP", "UA", "US")}, "JT": "JP", "TT": "TW", "CT": "CA", "HK": "HK",
        "LN": "GB", "KP": "KR", "KQ": "KR", "SE": "CH", "SW": "CH", "GY": "DE", "IS": "IN", "IN": "IN", "FP": "FR", "AT": "AU",
        "AU": "AU", "NA": "NL", "SS": "SE", "SQ": "ES", "SM": "ES", "IM": "IT", "SP": "SG", "DC": "DK", "SJ": "ZA", "IT": "IL",
        "C1": "CN", "C2": "CN", "CG": "CN", "CS": "CN", "CH": "CN", "AB": "SA", "BS": "BR", "FH": "FI", "MF": "MX", "MM": "MX",
        "BB": "BE", "PW": "PL", "NO": "NO", "MK": "MY", "TB": "TH", "ID": "IE", "DH": "AE", "DB": "AE", "UH": "AE", "AV": "AT",
        "KK": "KW", "IJ": "ID", "GA": "GR", "QD": "QA", "CC": "CL", "CI": "CL", "NZ": "NZ", "TI": "TR", "HB": "HU", "PM": "PH",
        "CX": "CO", "CB": "CO", "EC": "EG", "PL": "PT", "CK": "CZ", "PE": "PE", "LI": "LU", "BZ": "BR"}
SEC_CODE = {"101": "basic_materials", "102": "consumer_cyclical", "103": "financial", "104": "real_estate",
            "205": "consumer_defensive", "206": "healthcare", "207": "utilities", "308": "communication",
            "309": "energy", "310": "industrials", "311": "technology"}


def country(row):
    ex = row["bbg"].split()[-2] if row.get("bbg") else ""
    c = EXCH.get(ex) or row["isin"][:2]
    if c == "HK" and row["isin"][:2] in ("CN", "KY", "BM"):
        c = "CN"
    return c


def _add_years(d, n):
    try:
        return d.replace(year=d.year + n)
    except ValueError:            # vasario 29 d.
        return d.replace(year=d.year + n, day=28)


def mduration(settle, mat, cpn, yld):
    """Kaip Excel MDURATION(settle, mat, cpn, yld, 1, 1): kuponai kartą per metus, act/act."""
    if mat <= settle:
        return 0.0
    n = 0
    nxt = mat
    while _add_years(nxt, -1) > settle:
        nxt = _add_years(nxt, -1)
        n += 1
    prev = _add_years(nxt, -1)
    e = (nxt - prev).days
    dsc = (nxt - settle).days / e
    num = den = 0.0
    for k in range(n + 1):
        t = dsc + k
        cf = cpn * 100 + (100 if k == n else 0)
        pv = cf / (1 + yld) ** t
        num += t * pv
        den += pv
    return num / den / (1 + yld)


def bond_rows(month):
    from datetime import date
    out = []
    for t, y in BD_INDEXES.items():
        f = _file(month, t)
        if not f:
            continue
        rows = list(csv.DictReader(open(f, encoding="utf-8")))
        tot = sum(float(r["weight"]) for r in rows)
        s = date.fromisoformat(rows[0]["as_of"])
        md = sum(float(r["weight"]) * mduration(s, date.fromisoformat(r["maturity"]), float(r["coupon"] or 0) / 100, y)
                 for r in rows) / tot
        out.append([t, rows[0]["as_of"], "bond", "mod_dur", f"{md:.4f}", f"{y * 100:.2f}"])
        print(f"{t} {rows[0]['as_of']}: {len(rows)} obligacijų, modifikuota duration {md:.2f} m. (pajamingumas {y:.1%})")
    return out


def _file(month, t):
    """month = aplanko vardas (YYYY-MM) arba „q:YYYY-MM-DD“ – tada kiekvienam indeksui artimiausia tai datai sudėtis (tools/sol_pick.py)."""
    if month.startswith("q:"):
        import sol_pick
        p = sol_pick.pick(t, month[2:])
        return p[1] if p else None
    f = PRIV / "sudetis" / month / f"{t}.csv"
    return f if f.exists() else None


def latest_month():
    ms = sorted(p.name for p in (PRIV / "sudetis").glob("20??-??") if any((p / f"{t}.csv").exists() for t in EQ_INDEXES))
    return ms[-1] if ms else None


def build(month):
    ids = {r["isin"]: r["ms_id"] for r in csv.DictReader(open(PRIV / "ms" / "ids.csv", encoding="utf-8"))}
    sec = {r["ms_id"]: SEC_CODE.get(r["code"]) for r in csv.DictReader(open(PRIV / "ms" / "sector.csv", encoding="utf-8"))}
    out = []
    for t in EQ_INDEXES:
        f = _file(month, t)
        if not f:
            continue
        rows = list(csv.DictReader(open(f, encoding="utf-8")))
        as_of = rows[0]["as_of"]
        tot = sum(float(r["weight"]) for r in rows)
        cty, reg = defaultdict(float), defaultdict(float)
        head = defaultdict(lambda: defaultdict(float))   # regionas → sektorius → svoris (klasifikuotos)
        tail = defaultdict(float)                        # regionas → neklasifikuotų svoris
        unk_cty = 0.0
        for r in rows:
            w = float(r["weight"]) / tot * 100
            c = country(r)
            g = CTY_REG.get(c)
            if g is None:
                unk_cty += w
                g = "other"
            cty[c] += w
            reg[g] += w
            s = sec.get(ids.get(r["isin"], ""))
            if s:
                head[g][s] += w
            else:
                tail[g] += w
        secw = defaultdict(float)
        for g in set(head) | set(tail):
            for s, w in head[g].items():
                secw[s] += w
            hs = sum(head[g].values())
            pool = head[g] if hs > 0 else {s: sum(head[x][s] for x in head) for s in SECTORS}
            ps = sum(pool.values()) or 1
            for s, w in pool.items():
                secw[s] += tail[g] * w / ps
        cov = 100 - sum(tail.values())
        for k in REGIONS + (["other"] if reg.get("other") else []):
            out.append([t, as_of, "region", k, f"{reg.get(k, 0):.4f}", "100.0"])
        for k in SECTORS:
            out.append([t, as_of, "sector", k, f"{secw.get(k, 0):.4f}", f"{cov:.1f}"])
        for c, w in sorted(cty.items(), key=lambda x: -x[1]):
            out.append([t, as_of, "country", c, f"{w:.4f}", "100.0"])
        print(f"{t} {as_of}: {len(rows)} akcijų, sektoriai klasifikuoti {cov:.1f} % svorio, šalis nežinoma {unk_cty:.2f} %")
    return out


def main(argv):
    month = argv[1] if len(argv) > 1 else None
    if not month:
        try:
            import sol_pick
            q = sol_pick.last_quarter()
            month = "q:" + q if q else latest_month()
        except Exception:
            month = latest_month()
    if not month:
        print("Privačios indeksų sudėties nėra – data/bench_mix.csv nekeičiamas")
        return 0
    new = build(month) + bond_rows(month)
    keep = []
    if OUT.exists():
        done = {(r[0], r[1]) for r in new}
        keep = [r for r in csv.reader(open(OUT, encoding="utf-8"))][1:]
        keep = [r for r in keep if (r[0], r[1]) not in done]
    with open(OUT, "w", encoding="utf-8", newline="") as f:
        w = csv.writer(f)
        w.writerow(["index", "as_of", "dim", "key", "weight", "cov"])
        w.writerows(sorted(keep + new, key=lambda r: (r[0], r[1])))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
