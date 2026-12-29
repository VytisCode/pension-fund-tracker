#!/usr/bin/env python3
"""
II pakopos fondų vidinė grąžos norma (IRR) – Rezultatai › skirtukas „IRR“ (savininkas 2026-12-29).

Lietuvos bankas skelbia tik paskutinio ketvirčio IRR, todėl LB skaičiavimas atkartojamas iš mūsų vieneto verčių ir gaunama visa istorija.
LB metodika (failo IRR_*.xlsx išnašos): dalyvis nuo fondo veiklos pradžios be pertraukos moka įmokas nuo vidutinio šalies darbo užmokesčio
(VDA), įmoka į fondą patenka po 2 mėn., už ją perkami vienetai tos dienos vieneto verte; IRR – metinė norma, su kuria visos įmokos užauga
iki sukauptos sumos (XIRR, metai = 365 d.). Du variantai: „max“ – 3 % + 1,5 % paskata, „min“ – laipsniškas kaupimas (2019 m. 1,8 % + 0,3 % … 2023 m. 3 % + 1,5 %).

Duomenys: data/nav_history.csv (navdays.read), imports/journey/sodra_dates.csv (Sodros pervedimo dienos), wages_q.csv (ketvirčių bruto DU, VDA,
tools/fetch_wages.py), imports/lb_archive/ (LB IRR failai) -> docs/data_irr.js (build_site.build_irr) -> site/irr.js.
Paleidimas: python irr.py check – palygina mūsų skaičius su visais turimais LB failais.
"""
import bisect
import csv
import re
import sys
from datetime import date, datetime, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent
JR = ROOT / "imports" / "journey"
ARCH = ROOT / "imports" / "lb_archive"
RATE_MIN = {2019: 1.8, 2020: 2.1, 2021: 2.4, 2022: 2.7}      # laipsniškas kaupimas, % nuo DU (nuo 2023 m. – 3 %)
INC_MIN = {2019: 0.3, 2020: 0.6, 2021: 0.9, 2022: 1.2}      # paskata laipsniškai kaupiantiems, % nuo užpraeitų metų DU
CONV = 1.289                                                 # 2019 m. darbdavio Sodros įmokos perkeltos į bruto DU: × 1,289
LB_PROV = {"LMN": "LUMINOR", "INV": "ARTEA", "SBN": "SEB", "SWD": "SWEDBANK", "AVI": "ALLIANZ", "GOX": "GOINDEX"}
LB_GRP = {"03/09": "2003-2009", "96/02": "1996-2002", "89/95": "1989-1995", "82/88": "1982-1988", "75/81": "1975-1981",
          "68/74": "1968-1974", "61/67": "1961-1967", "TIPF": "turto"}
GROUPS = list(LB_GRP.values())
LB_GRP_OLD = {"54/60": "1954-1960"}                          # veikė iki 2025 m.; vieneto verčių neturime – rodomi tik LB skaičiai
START = date(2019, 1, 1)
# LB skaičiavime ši įmoka pervesta kitą dieną nei Sodros grafike (nustatyta iš LB failo: vienintelis pakeitimas, su kuriuo visų 48 fondų
# IRR sutampa ±0,001 p. p.); imports/journey/sodra_dates.csv nekeičiama
LB_DATES = {date(2020, 6, 8): date(2020, 6, 11)}
MIN_DAYS = 360                                               # trumpesnio nei metų laikotarpio IRR nerodome (metinė norma klaidintų)


def _csv(p):
    with p.open(encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f))


# ---------- LB failai ----------
def lb_files() -> list:
    """Gyvenimo ciklo fondų IRR failai: [(data, kelias)] – data iš failo vardo (2021-03-31 failo viduje LB
    paliko 2020-03-31), jei varde jos nėra – iš pirmos eilutės."""
    import openpyxl
    out = {}
    for p in sorted(ARCH.glob("*IRR*.xls*")) + sorted(ARCH.glob("*irr*.xls*")):
        if "galutinis" in p.name:
            continue
        ws = openpyxl.load_workbook(p, data_only=True).worksheets[0]
        d = ws["B1"].value
        m = re.search(r"(20\d\d)[-_]?(\d\d)[-_]?(\d\d)", p.name)
        if m:
            out[date(*map(int, m.groups()))] = p
        elif isinstance(d, datetime):
            out[d.date()] = p
    return sorted(out.items())


def read_lb(path: Path) -> dict:
    """{'max'|'min': {'rows': {(provider, group): {...}}, 'avg': {group|'all': irr}}}"""
    import openpyxl
    wb, res = openpyxl.load_workbook(path, data_only=True), {}
    for ws in wb.worksheets:
        k = "max" if "maks" in ws.title.lower() else "min" if "palaips" in ws.title.lower() else None
        if not k:
            continue
        rows, avg, g = {}, {}, None
        for r in ws.iter_rows(values_only=True):
            a, code = str(r[0] or ""), str(r[1] or "")
            if a.startswith("Tikslinės") or a.startswith("Pensijų turto"):
                m = re.search(r"(\d{4})\D(\d{4})", a)
                g = f"{m[1]}-{m[2]}" if m else "turto"
                avg[g] = r[11]
            elif any(isinstance(x, str) and x.startswith("Visų pensijų fondų svertinis") for x in r):
                avg["all"] = next(x for x in reversed(r) if isinstance(x, (int, float)))
            elif code[:3] in LB_PROV and code[4:] in {**LB_GRP, **LB_GRP_OLD} and isinstance(r[11], (int, float)):
                rows[(LB_PROV[code[:3]], {**LB_GRP, **LB_GRP_OLD}[code[4:]])] = {"name": " ".join(r[2].split()), "per": r[3], "risky": r[4], "nav": r[5], "n": r[6],
                                                                "val": r[8], "paid": r[9], "irr": r[11]}
        res[k] = {"rows": rows, "avg": avg}
    return res


# ---------- Įmokos ----------
def flows(until: date) -> list:
    """Vidutinio darbo užmokesčio dalyvio įmokos, atkartotos pagal LB failą (2026-06-30: 7064,88 / 6052,52 / 4302,01 / 4242,85 / 1884,91 € –
    sutampa ±0,03 €):
    – DU: ketvirčio bruto (VDA, be individualių įmonių) to mėnesio, kuris buvo 2 mėn. prieš pervedimą; 2018 m. DU × 1,289 (mokesčių reforma);
    – dalyvio įmoka: 3 % (max) arba laipsniška pagal DU mėnesio metus (min);
    – paskata: 1,5 % (min – 0,3…1,5 %) nuo užpraeitų metų vidutinio DU; metai – DU mėnesio metai iki 2023 m., nuo 2024 m. – pervedimo metai
      (taip skaičiuoja LB; Sodros tvarka – visada pervedimo metai, skirtumas IRR < 0,01 p. p.)."""
    import journey
    wq = {r["quarter"]: float(r["gross"]) for r in _csv(JR / "wages_q.csv")}
    lastq = max(wq)
    k = lambda y: CONV if y <= 2018 else 1
    ann = lambda y: sum(wq[f"{y}K{q}"] for q in range(1, 5)) / 4 * k(y)
    out = []
    for x in journey.sodra_dates(0):
        d = date.fromisoformat(x[0])
        d = LB_DATES.get(d, d)
        if d < START or d > until:
            continue
        m = d.year * 12 + d.month - 1 - 2
        y, q = m // 12, f"{m // 12}K{m % 12 // 3 + 1}"
        w = wq.get(q) or wq[lastq]                            # paskutinio ketvirčio DU dar nepaskelbtas – paskutinis žinomas (est)
        wy = max(y, 2019)
        b = ann((wy if d.year <= 2023 else d.year) - 2)
        r2, i2 = RATE_MIN.get(wy, 3.0), INC_MIN.get(wy, 1.5)
        out.append({"d": d, "q": q, "w": w, "k": k(y), "est": q not in wq, "b": b, "r": 3.0, "i": 1.5, "r2": r2, "i2": i2,
                    "a": (w * k(y) * 3 + b * 1.5) / 100, "a2": (w * k(y) * r2 + b * i2) / 100})
    return out


# ---------- Skaičiavimas ----------
def series() -> dict:
    """{(valdytojas, grupė): {name, d[], v[], na[(data, turtas)]}}"""
    import build_site
    import navdays
    out = {}
    for r in navdays.read(ROOT / "data" / "nav_history.csv"):
        g = build_site.group_of(r["fund"])
        if g and r["unit_value"]:
            out.setdefault((r["provider"], g), {"name": r["fund"], "rows": []})["rows"].append(
                (date.fromisoformat(r["date"]), float(r["unit_value"]), float(r["net_assets"]) if r["net_assets"] else None))
    for s in out.values():
        s["rows"].sort()
        s["d"], s["v"] = [x[0] for x in s["rows"]], [x[1] for x in s["rows"]]
    return out


def xirr(cf: list, end: date, val: float):
    """Metinė norma r: Σ įmoka × (1 + r)^((pabaiga − data) / 365) = sukaupta suma (kaip Excel XIRR). Niutono metodas, atsarginis – dalijimas pusiau."""
    if not cf:
        return None
    T, r = [((end - d).days / 365, a) for d, a in cf], 0.05
    for _ in range(30):
        p = [(a * (1 + r) ** t, t) for t, a in T]
        step = (sum(x for x, _ in p) - val) / (sum(x * t for x, t in p) / (1 + r) or 1e-9)
        r = max(r - step, -0.9)
        if abs(step) < 1e-10:
            return r
    lo, hi = -0.95, 5.0
    f = lambda r: sum(a * (1 + r) ** t for t, a in T) - val
    if f(lo) > 0 or f(hi) < 0:
        return None
    for _ in range(60):
        mid = (lo + hi) / 2
        lo, hi = (mid, hi) if f(mid) < 0 else (lo, mid)
    return (lo + hi) / 2


def back(d: date, years: int) -> date:
    try:
        return d.replace(year=d.year - years)
    except ValueError:
        return d.replace(year=d.year - years, day=28)


def calc(s: dict, F: list, end: date, key: str = "a", years: int = 0):
    """(IRR, sukaupta €, įmokėta €, pirmos įmokos nr., įmokų skaičius) fondui iki `end`; years – tik paskutinių N metų įmokos (0 – nuo veiklos pradžios)."""
    ie = bisect.bisect_right(s["d"], end) - 1
    start = s["d"][0]
    if ie < 0 or (end - s["d"][ie]).days > 10 or (end - start).days < MIN_DAYS:
        return None
    if years:
        a = back(end, years)
        if start > a + timedelta(days=5):
            return None
        start = a
    cf, units, i0 = [], 0.0, None
    for j, x in enumerate(F):
        if start <= x["d"] <= end and not (years and x["d"] == start):
            i = bisect.bisect_left(s["d"], x["d"])
            if i > ie:
                continue
            i0 = j if i0 is None else i0
            cf.append((x["d"], x[key]))
            units += x[key] / s["v"][i]
    val = units * s["v"][ie]
    r = xirr(cf, end, val)
    return None if r is None else (r, val, sum(a for _, a in cf), i0, len(cf))


def lb_nav() -> dict:
    """Fondų grynieji aktyvai (€) ketvirčio pabaigoje iš LB rezultatų failų – svertiniams vidurkiams (kaip LB išnašoje [3])."""
    return {(LB_PROV[r["code"][:3]], LB_GRP[r["code"][4:]], date.fromisoformat(r["date"])): round(float(r["nav_meur"]) * 1e6)
            for r in _csv(ROOT / "data" / "lb_results_history.csv")
            if r["pillar"] == "II" and r["kind"] == "fund" and r["nav_meur"] and r["code"][:3] in LB_PROV and r["code"][4:] in LB_GRP}


def nav_at(s: dict, end: date):
    return next((x[2] for x in reversed(s["rows"][:bisect.bisect_right(s["d"], end)][-12:]) if x[2] and (end - x[0]).days <= 14), None)


def wavg(pairs: list):
    """Σ(IRR × GA) ÷ Σ GA; None, jei kurio nors fondo turto nėra (dalinis vidurkis klaidintų)."""
    return sum(i * n for i, n in pairs) / sum(n for _, n in pairs) if pairs and all(n for _, n in pairs) else None


def payload() -> dict:
    """docs/data_irr.js: ends – ketvirčių pabaigos ir paskutinė bendra diena; funds[].x[kaupimas][laikotarpis][i] = [IRR %, sukaupta, įmokėta, pirmos įmokos nr., įmokų sk.] | 0."""
    S = series()
    last = min(max(s["d"][-1] for (p, _), s in S.items() if p == pr) for pr in LB_PROV.values())
    ends, y = [], 2019
    while date(y, 1, 1) <= last:
        ends += [e for e in (date(y, 3, 31), date(y, 6, 30), date(y, 9, 30), date(y, 12, 31)) if date(2019, 12, 31) <= e <= last]
        y += 1
    if last not in ends:
        ends.append(last)
    LN = lb_nav()
    F, day = flows(last), lambda d: (d - date(1970, 1, 1)).days
    funds = []
    for g in GROUPS:
        for p in LB_PROV.values():
            s = S.get((p, g))
            if not s:
                continue
            x = {k: {n: [(lambda c: [round(c[0] * 100, 4), round(c[1], 2), round(c[2], 2), c[3], c[4]] if c else 0)(calc(s, F, e, a, n)) for e in ends] for n in (0, 3, 5)}
                 for k, a in (("max", "a"), ("min", "a2"))}
            idx = [bisect.bisect_left(s["d"], f["d"]) for f in F]
            ie = [bisect.bisect_right(s["d"], e) - 1 for e in ends]
            funds.append({"p": p, "g": g, "n": s["name"], "s": day(s["d"][0]), "x": x, "na": [LN.get((p, g, e)) or nav_at(s, e) or 0 for e in ends],
                          "u": [s["v"][i] if f["d"] >= s["d"][0] and i < len(s["d"]) else 0 for f, i in zip(F, idx)],
                          "ue": [s["v"][i] if i >= 0 else 0 for i in ie], "de": [day(s["d"][i]) if i >= 0 else 0 for i in ie]})
    lb = []
    for d, path in lb_files():
        L = read_lb(path)
        lb.append({"d": day(d), "file": path.name, "x": {k: {"r": [[p, g, r["val"], r["paid"], round(r["irr"] * 100, 4), r["nav"], r["n"], r["per"], r["risky"]]
                   for (p, g), r in v["rows"].items()], "avg": {g: round(a * 100, 4) for g, a in v["avg"].items() if a is not None}} for k, v in L.items()}})
    return {"ends": [day(e) for e in ends], "last": day(last), "funds": funds, "lb": lb, "old": read_old(), "conv": CONV,
            "flows": [[day(f["d"]), f["q"], f["w"], f["k"], round(f["b"], 4), f["r"], f["i"], f["r2"], f["i2"], round(f["a"], 4), round(f["a2"], 4), int(f["est"])] for f in F]}


def read_old() -> dict:
    """„Iki 2019 m. veikusių fondų IRR“ (LB, 2018-12-31): {lapas: [[grupė, valdytojas, fondas, metai, sukaupta, pervesta, IRR %] …]}"""
    import openpyxl
    p = ARCH / "20181230_irr_galutinis.xlsx"
    if not p.exists():
        return {}
    out, num = {}, lambda v: isinstance(v, (int, float))
    for ws in openpyxl.load_workbook(p, data_only=True).worksheets:
        rows, g = [], ""
        for r in ws.iter_rows(min_row=7, max_row=37, values_only=True):
            if r[0] and not r[1]:
                g = str(r[0])
            elif r[1] and num(r[2]) and num(r[10]):
                rows.append([g, " ".join(str(r[0]).split()), " ".join(r[1].split()), round(r[2], 2), round(r[3], 2), round(r[4], 2), round(r[10] * 100, 4), round(r[9] * 100, 4)])
        out[ws.title] = rows
    return out


def check() -> int:
    """Visi LB failai prieš mūsų skaičius. Klaida (1) – tik jei naujausio failo skirtumas > 0,02 p. p.: senesniuose failuose LB naudojo kiek kitas
    įmokų sumas (2020-12…2021-12, 2023-12…2024-06), o Allianz turto išsaugojimo fondo IRR 2022-12…2025-06 failuose nesutampa su pačių LB grąžomis."""
    S, LN, files, bad = series(), lb_nav(), lb_files(), 0
    n = ok = 0
    for d, p in files:
        F, L = flows(d), read_lb(p)
        for k, key in (("max", "a"), ("min", "a2")):
            C = {kk: c for kk in L[k]["rows"] if kk in S and (c := calc(S[kk], F, d, key))}
            df = sorted(((c[0] - L[k]["rows"][kk]["irr"]) * 100, kk) for kk, c in C.items())
            if not df:
                continue
            w = max(df, key=lambda x: abs(x[0]))
            n, ok = n + len(df), ok + sum(abs(x) < 0.05 for x, _ in df)
            avg = []
            for g, lb in L[k]["avg"].items():
                if g != "1954-1960" and not (g == "all" and "1954-1960" in L[k]["avg"]):
                    m = wavg([(c[0], LN.get((*kk, d))) for kk, c in C.items() if g in (kk[1], "all")])
                    avg.append(abs(m - lb) * 100 if m is not None else 9)
            print(f"{d} {k}: fondų {len(df)}, vid. {sum(abs(x) for x, _ in df) / len(df):.3f}, didž. {w[0]:+.3f} p. p. {w[1]}; vidurkiai iki {max(avg):.3f} p. p.; "
                  f"LB įmokos {sorted({round(r['paid'], 2) for kk, r in L[k]['rows'].items() if kk in S})}, mūsų {sum(x[key] for x in F):.2f}")
            bad = abs(w[0]) > 0.02 or max(avg) > 0.02 if (d, p) == files[-1] and k == "max" else bad or (d == files[-1][0] and abs(w[0]) > 0.02)
    print(f"Iš viso {n} palyginimų, {ok} ({ok / n:.1%}) skiriasi mažiau nei 0,05 p. p.")
    return int(bad)


if __name__ == "__main__":
    if "check" in sys.argv:
        sys.exit(check())
