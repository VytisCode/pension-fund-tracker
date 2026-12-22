"""Fondų turto (grynųjų aktyvų, AUM) duomenys svetainės puslapiui „Turtas“ (docs/data_aum.js).

- Kasdieniai grynieji aktyvai: data/nav_history.csv (II pakopa) ir data/pillar3_history.csv (III pakopa).
- Kur kasdienių duomenų dar nėra (pvz. Swedbank ir Luminor II pakopos iki 2026-06), naudojamos
  Lietuvos banko ketvirčio pabaigos portfelių sumos (data/portfolios.csv, žr. portfolios.py).
- Išmokėjimai pagal pensijų reformą: ketvirčio pradžioje (sausio, balandžio, liepos, spalio 1–20 d.)
  ieškoma dienų, kai turtas sumažėjo labiau, nei paaiškina vieneto vertės pokytis:
  srautas_t = turtas_t − turtas_(t−1) × vieneto_vertė_t / vieneto_vertė_(t−1).
"""
import csv
import re
from collections import defaultdict
from datetime import date
from pathlib import Path

ROOT = Path(__file__).parent
PROVIDERS = ["ALLIANZ", "ARTEA", "GOINDEX", "LUMINOR", "SEB", "SWEDBANK"]
LB_PROVIDER = {"Allianz": "ALLIANZ", "Artea": "ARTEA", "Goindex": "GOINDEX", "Luminor": "LUMINOR", "SEB": "SEB", "Swedbank": "SWEDBANK"}
PAYOUT_MONTHS = (1, 4, 7, 10)
PAYOUT_LAST_DAY = 20          # išmokama iki 15 d.; paliekama atsarga dėl vėliau paskelbtų duomenų
PAYOUT_MIN_SHARE = 0.01       # valdytojo dienos srautas < −1 % jo turto laikomas išmokėjimu
REFORM_START = "2026-01-01"   # ketvirčių duomenų įvertis skaičiuojamas tik nuo reformos


def day_number(iso: str) -> int:
    return (date.fromisoformat(iso) - date(1970, 1, 1)).days


def group_of(fund: str):
    years = re.search(r"(\d{4})\s*[-–]\s*(\d{4})", fund)
    if years:
        return f"{years.group(1)}-{years.group(2)}"
    return "turto" if "turto" in fund.lower() else None


def lb_group(code: str):
    m = re.match(r"[A-Z]{3}-(\d\d)/(\d\d)$", code)
    if m:
        a, b = (int(x) + (2000 if int(x) < 30 else 1900) for x in m.groups())
        return f"{a}-{b}"
    return "turto" if code.endswith("-TIPF") else None


def read_daily(path: Path):
    """{(tiekėjas, fondas): [(data, vieneto vertė, turtas | None)]}"""
    out = defaultdict(list)
    if not path.exists():
        return out
    import navdays                                      # tik tikros GAV skelbimo dienos
    for r in navdays.read(path):
            if r["unit_value"]:
                out[(r["provider"], r["fund"])].append(
                    (r["date"], float(r["unit_value"]), float(r["net_assets"]) if r["net_assets"] else None))
    for v in out.values():
        v.sort()
    return out


def read_lb_totals():
    """{LB fondo kodas: {(ketvirčio pabaiga): suma}} ir {kodas: (pakopa, tiekėjas)}"""
    path = ROOT / "data" / "portfolios.csv"
    tot, meta = defaultdict(lambda: defaultdict(float)), {}
    if path.exists():
        with path.open(encoding="utf-8", newline="") as f:
            for r in csv.DictReader(f):
                tot[r["fund_code"]][r["date"]] += float(r["value"])
                meta[r["fund_code"]] = (r["pillar"], LB_PROVIDER[r["provider"]])
    # Grynieji aktyvai iš LB rezultatų lentelių – tikslūs; portfelio pozicijų suma nuo jų skiriasi (Luminor 2025-12-31 835,9 vs 840,7 mln. €;
    # Swedbank 2026-06-30 portfelyje jau be liepos išmokos: 1 922 vs 2 201 mln. €). Portfelio suma lieka tik ten, kur rezultatų nėra.
    res = ROOT / "data" / "lb_results_history.csv"
    if res.exists():
        with res.open(encoding="utf-8", newline="") as f:
            for r in csv.DictReader(f):
                if r["kind"] == "fund" and r["code"] in tot and r["date"] in tot[r["code"]] and float(r["nav_meur"] or 0) > 0:
                    tot[r["code"]][r["date"]] = float(r["nav_meur"]) * 1e6
    return tot, meta


def uv_on(rows, d):
    """Paskutinė vieneto vertė iki datos d (imtinai)."""
    best = None
    for dd, u, _ in rows:
        if dd > d:
            break
        best = u
    return best


def build():
    import pillar3

    daily2 = read_daily(ROOT / "data" / "nav_history.csv")
    daily3 = read_daily(ROOT / "data" / "pillar3_history.csv")
    lb_tot, lb_meta = read_lb_totals()

    # LB kodas kiekvienam fondui
    code_of = {}
    for (prov, fund) in daily2:
        g = group_of(fund)
        for code, (pl, p) in lb_meta.items():
            if pl == "II" and p == prov and lb_group(code) == g:
                code_of[(prov, fund)] = code
    for prov, name, cat, code, risky in pillar3.FUNDS:
        code_of[(prov, name)] = code

    funds = []
    for pillar, daily in (("II", daily2), ("III", daily3)):
        for (prov, fund), rows in sorted(daily.items()):
            group = group_of(fund) if pillar == "II" else next((c for p, n, c, *_ in pillar3.FUNDS if n == fund), None)
            if group is None:
                continue
            pts = [(d, a) for d, _, a in rows if a]
            first_daily = pts[0][0] if pts else "9999"
            code = code_of.get((prov, fund))
            # ketvirčio pabaigos sumos iš LB ten, kur kasdienių duomenų dar nėra
            q = sorted((d, a) for d, a in lb_tot.get(code, {}).items() if d < first_daily) if code else []
            series = q + pts
            if len(series) < 2:
                continue
            funds.append({
                "pl": pillar, "p": prov, "g": group, "n": fund, "code": code or "",
                "d": [day_number(d) for d, _ in series], "a": [round(a / 1e6, 6) for _, a in series],
                "q": len(q),          # kiek pirmųjų taškų – LB ketvirčio duomenys
                "_rows": rows, "_series": series,
            })

    events = payouts(daily2, lb_tot, code_of)
    pay = {(e["p"], d) for e in events if not e["est"] for d in e["dates"]}
    pay_q = {(e["p"], e["q"]) for e in events if e["est"]}
    for f in funds:
        rows, series = f.pop("_rows"), f.pop("_series")
        f["dm"] = decompose(rows, series, f["p"], f["pl"], pay, pay_q)
        # Excel su formulėmis (auditas #53): vieneto vertė kiekviename taške ir taškai, kurių srautas laikomas išmoka
        uv = {d: u for d, u, _ in rows}
        f["u"] = [round(uv.get(d) or uv_on(rows, d) or 0, 6) for d, _ in series]
        f["pi"] = [i for i in range(1, len(series)) if is_payout(series[i][0], f["p"], f["pl"], uv, pay, pay_q)]
    return {"funds": funds, "payouts": events}


def decompose(rows, series, prov, pillar, pay, pay_q):
    """Turto pokyčio išskaidymas pagal mėnesius (auditas #68): [[metai*12+mėn−1, grąža, kiti srautai, išmokos], …] mln. €.
    Tarp dviejų turto taškų: grąža = turtas_0 × (vieneto vertė_1 ÷ vieneto vertė_0 − 1), srautas = turtas_1 − turtas_0 × vv_1 ÷ vv_0.
    Srautas reformos išmokų dieną (arba LB ketvirčio įvertis) – išmokos; kiti srautai – įmokos, perėjimai tarp fondų ir kt."""
    uv = {d: u for d, u, _ in rows}
    out = defaultdict(lambda: [0.0, 0.0, 0.0])
    for (d0, a0), (d1, a1) in zip(series, series[1:]):
        u0, u1 = uv.get(d0) or uv_on(rows, d0), uv.get(d1) or uv_on(rows, d1)
        if not u0 or not u1:
            continue
        y, m = int(d1[:4]), int(d1[5:7])
        k = y * 12 + m - 1
        fl = a1 - a0 * u1 / u0
        out[k][0] += a0 * (u1 / u0 - 1)
        out[k][2 if is_payout(d1, prov, pillar, uv, pay, pay_q) else 1] += fl
    return [[k, round(v[0] / 1e6, 3), round(v[1] / 1e6, 3), round(v[2] / 1e6, 3)] for k, v in sorted(out.items())]


def is_payout(d1, prov, pillar, uv, pay, pay_q):
    """Ar srautas iki dienos d1 – reformos išmoka (kasdienė išmokų diena arba LB ketvirčio įvertis be kasdienių duomenų)."""
    y, m = int(d1[:4]), int(d1[5:7])
    return pillar == "II" and ((prov, d1) in pay or (d1[5:] in ("03-31", "06-30", "09-30", "12-31") and (prov, f"{y}-{(m - 1) // 3 + 1}") in pay_q and d1 not in uv))


def payouts(daily2, lb_tot, code_of):
    """II pakopos išmokėjimai: [{q, p, dates, flow, base, funds: {fondas: [srautas, bazė]}, est}]"""
    flows = defaultdict(lambda: defaultdict(dict))   # (tiekėjas, ketvirtis) -> data -> fondas -> (srautas, turtas prieš)
    for (prov, fund), rows in daily2.items():
        rows = [r for r in rows if r[2]]
        for (d0, u0, a0), (d1, u1, a1) in zip(rows, rows[1:]):
            y, m, dd = map(int, d1.split("-"))
            if m not in PAYOUT_MONTHS or dd > PAYOUT_LAST_DAY or (date.fromisoformat(d1) - date.fromisoformat(d0)).days > 7:
                continue
            # bazė = vakarykštis turtas šios dienos kainomis (be rinkos poveikio), t. y. turtas prieš pat išmokėjimą
            flows[(prov, f"{y}-{(m - 1) // 3 + 1}")][d1][fund] = (a1 - a0 * u1 / u0, a0 * u1 / u0, [d0, u0, a0, d1, u1, a1])
    out = []
    covered = set()
    for (prov, q), by_day in sorted(flows.items()):
        # valdytojo turtas prieš langą: visų fondų turtas pirmą lango dieną prieš srautą
        days = sorted(by_day)
        pay_days = []
        for d in days:
            fl = sum(v[0] for v in by_day[d].values())
            base = sum(v[1] for v in by_day[d].values())
            if base and fl / base < -PAYOUT_MIN_SHARE:
                pay_days.append(d)
        if not pay_days:
            continue
        per_fund = defaultdict(lambda: [0.0, None])
        rows_of = defaultdict(list)          # kasdieniai duomenys Excel patikrai
        for d in pay_days:
            for fund, (fl, b, raw) in by_day[d].items():
                per_fund[fund][0] += fl
                rows_of[fund].append(raw)
                if per_fund[fund][1] is None:
                    per_fund[fund][1] = b
        flow = sum(v[0] for v in per_fund.values())
        base = sum(v[1] for v in per_fund.values())
        covered.add((prov, q))
        out.append({"q": q, "p": prov, "dates": pay_days, "flow": round(flow / 1e6, 3), "base": round(base / 1e6, 3), "est": 0,
                    "funds": {f: [round(v[0] / 1e6, 3), round(v[1] / 1e6, 3)] for f, v in sorted(per_fund.items())},
                    "rows": dict(sorted(rows_of.items()))})
    # Ketvirčiai be kasdienių turto duomenų: įvertis iš LB ketvirčio pabaigos sumų (data nežinoma)
    quarters = sorted({d for t in lb_tot.values() for d in t})
    for prov in PROVIDERS:
        for q0, q1 in zip(quarters, quarters[1:]):
            if q1 < REFORM_START:
                continue
            y, m = int(q1[:4]), int(q1[5:7])
            qid = f"{y}-{(m - 1) // 3 + 1}"
            if (prov, qid) in covered:
                continue
            per_fund, rows_of = {}, {}
            for (p, fund), rows in daily2.items():
                code = code_of.get((p, fund))
                if p != prov or not code or q0 not in lb_tot[code] or q1 not in lb_tot[code]:
                    continue
                u0, u1 = uv_on(rows, q0), uv_on(rows, q1)
                if not u0 or not u1:
                    continue
                # LB suma gali jau neįtraukti kito ketvirčio pradžioje išmokamo turto (pvz. Swedbank 2026-06-30),
                # todėl kur yra kasdieniai grynieji aktyvai, naudojami jie
                a0 = next((a for d, _, a in rows if d == q0 and a), lb_tot[code][q0])
                a1 = next((a for d, _, a in rows if d == q1 and a), lb_tot[code][q1])
                per_fund[fund] = [round((a1 - a0 * u1 / u0) / 1e6, 3), round(a0 * u1 / u0 / 1e6, 3)]
                rows_of[fund] = [[q0, u0, a0, q1, u1, a1]]
            if not per_fund:
                continue
            flow = sum(v[0] for v in per_fund.values())
            base = sum(v[1] for v in per_fund.values())
            if base and flow / base < -0.05:   # tik ryškūs (reformos) išmokėjimai
                out.append({"q": qid, "p": prov, "dates": [], "flow": round(flow, 2), "base": round(base, 2), "est": 1,
                            "funds": dict(sorted(per_fund.items())), "rows": dict(sorted(rows_of.items()))})
    out.sort(key=lambda e: (e["q"], e["p"]))
    return out


if __name__ == "__main__":
    data = build()
    for e in data["payouts"]:
        print(e["q"], e["p"], e["dates"], e["flow"], e["base"], f"{e['flow'] / e['base'] * 100:.1f}%", "≈" if e["est"] else "")
    print(len(data["funds"]), "fondų")
