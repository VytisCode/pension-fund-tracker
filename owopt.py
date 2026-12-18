"""Nukrypimai nuo indekso: paprastas optimizatorius ir grąžos nuokrypis (savininkas 2026-12-07).

Optimizatorius – „ką parduoti ir ką pirkti iš jau turimų fondų / ETF, kad fondas priartėtų prie lyginamojo indekso“.
Taisyklės (savininkas 2026-12-04): alternatyvių investicijų neparduodame, tiesiogiai turimų (Baltijos) obligacijų
nekeičiame, pinigų dalis lieka, perkami tik tie ETF / fondai, kuriuos fondas jau turi; sektorinių ETF (vienas sektorius > 60 %)
nedidiname – tik mažiname.
Metodas – godus porų paieška: kiekviename žingsnyje iš visų porų „parduoti A → pirkti B“ (po 0,5 % fondo turto)
pasirenkama ta, kuri labiausiai sumažina tikslą = turto klasių active share + ½ · (5 regionų grupių + sektorių active share
akcijų dalyje). Sustojama, kai žingsnis tikslą sumažina mažiau nei 0,05 p. p. arba po 30 žingsnių. Tada sandoriai
sudedami pagal priemonę. Rezultatas – aiškūs, nedaug sandorių, ne „matematinis optimumas“ su šimtu smulkių pirkimų.
Priemonių sudėtis – data/etf_profiles.csv (Morningstar, ketvirčio pabaiga), pozicijos – data/portfolios.csv (LB).
"""
import csv
import math
import re
from collections import defaultdict
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent
REG = ["us", "canada", "latam", "uk", "eurozone", "europe_ex_euro", "europe_em", "africa_me", "japan", "australasia", "asia_dev", "asia_em"]
SEC = ["technology", "financial", "healthcare", "industrials", "consumer_cyclical", "communication", "consumer_defensive", "energy",
       "basic_materials", "utilities", "real_estate"]
# regionai – tokios pačios 5 grupės kaip svetainės lentelėje „Regional Allocation“ (site/ow2.js RG)
RG = {"EM": ["latam", "europe_em", "africa_me", "asia_em"], "US": ["us"], "WE": ["uk", "eurozone", "europe_ex_euro"], "Japan": ["japan"],
      "Rest": ["canada", "australasia", "asia_dev"]}
ASSET = ["eq", "gov", "ig", "hy", "em", "cash", "alt"]
BIDX = {"gov": "SOLEUSOV", "ig": "SOLEUSRC", "hy": "SOLEUHYC", "em": "SOLEBLS"}
GOV = re.compile(r"Vyriausyb|Respublik|Federacin|Government|Valstybės investicinis|ALTUM|Treasury", re.I)
STEP, MIN_GAIN, MAX_STEPS = 0.5, 0.05, 30


def fl(x):
    try:
        return float(x)
    except (TypeError, ValueError):
        return None


def bond_bucket(name):
    if re.search(r"Emerging", name, re.I):
        return "em"
    if re.search(r"Govern|Govt", name, re.I):
        return "gov"
    if re.search(r"High Yield|Hybrid", name, re.I):
        return "hy"
    return "ig"


def _vec(eqp, prof, bucket):
    """Priemonės 100 € → kiek % kiekviename krepšelyje (turto klasės, akcijų regionai ir sektoriai – nuo priemonės vertės)."""
    a = dict.fromkeys(ASSET, 0.0)
    r, s = dict.fromkeys(REG, 0.0), dict.fromkeys(SEC, 0.0)
    e = eqp
    a["eq"] = e
    if bucket:
        a[bucket] = 100 - e
    else:
        a["cash"] = 100 - e
    if e and prof:
        rv = {k: fl(prof.get("reg_" + k)) or 0 for k in REG}
        sv = {k: fl(prof.get("sec_" + k)) or 0 for k in SEC}
        rt, stt = sum(rv.values()), sum(sv.values())
        if rt > 50:
            r = {k: e * rv[k] / rt for k in REG}
        if stt > 50:
            s = {k: e * sv[k] / stt for k in SEC}
    return a, r, s


def build(code, q, saa, ebench, attrs=None, kis=None):
    """Grąžina optimizatoriaus rezultatą vienam fondui arba None. saa – {eq, gov, ig, hy, em} (%), ebench – {'region':…, 'sector':…}."""
    pos = [r for r in csv.DictReader(open(ROOT / "data" / "portfolios.csv", encoding="utf-8")) if r["date"] == q and r["fund_code"] == code] \
        if kis is None else kis
    if not pos:
        return None
    prof = {}
    for r in csv.DictReader(open(ROOT / "data" / "etf_profiles.csv", encoding="utf-8")):
        if r["date"] == q:
            prof[r["isin"]] = r
    attrs = attrs or {}
    tot = sum(fl(p["value"]) or 0 for p in pos)
    fixed_a, fixed_r, fixed_s = dict.fromkeys(ASSET, 0.0), dict.fromkeys(REG, 0.0), dict.fromkeys(SEC, 0.0)
    hd, ad = defaultdict(float), defaultdict(float)  # data → % fondo turto (Morningstar duomenų datos)
    inst = []                                     # [isin, pavadinimas, dabartinė dalis %, (a, r, s) vienam %]
    comp = defaultdict(lambda: defaultdict(float))   # turto klasė → pozicija → % fondo turto (svetainės išskleidžiamoms eilutėms)
    for p in pos:
        v = (fl(p["value"]) or 0) / tot * 100
        if not v:
            continue
        t, pid = p["type"], p["pos_id"]
        if t == "equity":
            fixed_a["eq"] += v           # tiesioginės akcijos (Baltijos) – neliečiamos; regionas/sektorius nežinomas → neskaičiuojamas
            comp["eq"][p["name"] + " *"] += v
        elif t == "bond":
            fixed_a["gov" if GOV.search(p["name"]) else "ig"] += v
            comp["gov" if GOV.search(p["name"]) else "ig"][p["name"] + " *"] += v
        elif t == "cash":
            fixed_a["cash"] += v
            comp["cash"][p["name"]] += v
        elif t == "fund":
            ac = (attrs.get(pid) or {}).get("asset_class") or {"1": "bond", "3": "equity", "4": "money_market"}.get(p["kis_type"], "alt")
            pr = prof.get(pid)
            if ac in ("bond", "equity") and pr and fl(pr.get("equity")) is not None:
                e = fl(pr["equity"]) if ac == "equity" else (fl(pr["equity"]) or 0)
                a, r, s = _vec(e, pr, bond_bucket(p["name"]) if ac == "bond" else None)
                # sektorinis ETF (vienas sektorius > 60 % akcijų) – galima tik mažinti, nepirkti: sektorių indekso dalys
                # apytikslės (±1 p. p.), o pirkimas būtų koncentruotas statymas, ne artėjimas prie plataus indekso
                sect = e > 0 and max(s.values()) > 0.6 * e
                inst.append([pid, p["name"], v, (a, r, s), sect])
                hd[pr.get("hold_as_of") or "?"] += v      # Morningstar pozicijų data (svetainės „Duomenys ir datos“)
                ad[pr.get("as_of") or "?"] += v           # Morningstar portfelio statistikos data
                for k in ASSET:
                    if a[k]:
                        comp[k][p["name"]] += v * a[k] / 100
            elif ac == "money_market":
                fixed_a["cash"] += v
                comp["cash"][p["name"]] += v
            else:
                fixed_a["alt"] += v
                comp["alt"][p["name"]] += v
        else:
            fixed_a["alt"] += v
            comp["alt"][p["name"]] += v
    if not inst:
        return None
    # tikslas: indekso svoriai tai daliai, kurią galima keisti (be alternatyvų ir pinigų – jie lieka)
    dist = 100 - fixed_a["alt"] - fixed_a["cash"]
    st = sum(saa.values()) or 100
    tgt_a = {k: dist * saa.get(k, 0) / st for k in ("eq", "gov", "ig", "hy", "em")}
    tgt_a["cash"], tgt_a["alt"] = fixed_a["cash"], fixed_a["alt"]
    breg, bsec = ebench.get("region", {}), ebench.get("sector", {})

    def cuts(x):
        A = dict(fixed_a); R = dict(fixed_r); S_ = dict(fixed_s)
        for (pid, nm, _, (a, r, s), _s), w in zip(inst, x):
            for k in ASSET:
                A[k] += w * a[k] / 100
            for k in REG:
                R[k] += w * r[k] / 100
            for k in SEC:
                S_[k] += w * s[k] / 100
        rt, stt = sum(R.values()) or 1, sum(S_.values()) or 1
        asA = sum(abs(A[k] - (saa.get(k, 0) if k in saa else 0)) for k in ASSET) / 2   # rodomas – prieš grynąjį indeksą
        asA_t = sum(abs(A[k] - tgt_a[k]) for k in ASSET) / 2                               # optimizuojamas – iki pasiekiamo tikslo
        asR = sum(abs(sum(R[k] for k in ks) / rt * 100 - sum(breg.get(k, 0) for k in ks)) for ks in RG.values()) / 2
        asS = sum(abs(S_[k] / stt * 100 - bsec.get(k, 0)) for k in SEC) / 2
        return {"m": asA, "mt": asA_t, "r": asR, "s": asS, "A": A}

    obj = lambda c: c["mt"] + 0.5 * (c["r"] + c["s"])
    x0 = [i[2] for i in inst]
    x = list(x0)
    cur = cuts(x)
    steps = []
    for _ in range(MAX_STEPS):
        best = None
        for i in range(len(x)):
            if x[i] < 1e-9:
                continue
            d = min(STEP, x[i])
            for j in range(len(x)):
                if i == j or inst[j][4]:
                    continue
                y = list(x); y[i] -= d; y[j] += d
                c = cuts(y)
                g = obj(cur) - obj(c)
                if best is None or g > best[0]:
                    best = (g, i, j, d, y, c)
        if not best or best[0] < MIN_GAIN:
            break
        _, i, j, d, x, cur = best
        steps.append((i, j, d))
    before, after = cuts(x0), cur
    tr = []
    for k, (pid, nm, v0, _, _s) in enumerate(inst):
        dv = x[k] - x0[k]
        if abs(dv) > 1e-6:
            tr.append({"isin": pid, "n": nm, "now": round(v0, 3), "new": round(x[k], 3), "d": round(dv, 3), "eur": round(dv / 100 * tot)})
    tr.sort(key=lambda t: t["d"])
    r2 = lambda c: {"m": round(c["m"], 2), "r": round(c["r"], 2), "s": round(c["s"], 2)}
    cp = {k: [[n, round(x, 3)] for n, x in sorted(d.items(), key=lambda kv: -kv[1]) if x >= 0.005] for k, d in comp.items()}
    return {"cp": cp, "tr": tr, "b": r2(before), "a": r2(after), "n": len(steps), "tot": round(tot), "turn": round(sum(t["d"] for t in tr if t["d"] > 0), 2),
            "hd": sorted([d, round(x, 2)] for d, x in hd.items()), "ad": sorted([d, round(x, 2)] for d, x in ad.items()),
            "A0": {k: round(v, 3) for k, v in before["A"].items()}, "A1": {k: round(v, 3) for k, v in after["A"].items()}}


# ---------- grąžos nuokrypis nuo lyginamojo indekso (kaip site/bm.js) ----------
def returns(rows):
    """rows – [(data 'YYYY-MM-DD', vieneto vertė, indeksas)] be netikrų dienų. YTD bazė – paskutinė praėjusių metų diena;
    12 mėn. – paskutinė diena ne vėliau nei prieš metus; sekimo paklaida – 36 pilnų mėnesių skirtumai, std × √12 (≥12 mėn.)."""
    rows = sorted((d, u, b) for d, u, b in rows if u and b)
    if len(rows) < 2:
        return None
    d1, u1, b1 = rows[-1]
    y = int(d1[:4])
    base = [r for r in rows if r[0] < f"{y}-01-01"]
    out = {"d": d1}
    if base:
        d0, u0, b0 = base[-1]
        out.update(ytd_f=round((u1 / u0 - 1) * 100, 3), ytd_b=round((b1 / b0 - 1) * 100, 3), ytd0=d0)
    ago = (date.fromisoformat(d1) - timedelta(days=365)).isoformat()
    prev = [r for r in rows if r[0] <= ago]
    if prev and prev[-1][0] >= (date.fromisoformat(ago) - timedelta(days=10)).isoformat():
        d0, u0, b0 = prev[-1]
        out.update(y1_f=round((u1 / u0 - 1) * 100, 3), y1_b=round((b1 / b0 - 1) * 100, 3), y10=d0)
    me = {}
    for d, u, b in rows:
        me[d[:7]] = (d, u, b)
    ms = sorted(me)
    ms = [m for m in ms if m < d1[:7]]                      # tik pilni mėnesiai
    diffs = []
    for a, b_ in zip(ms[:-1], ms[1:]):
        _, u0, x0 = me[a]; _, u1_, x1 = me[b_]
        diffs.append((u1_ / u0 - x1 / x0))
    diffs = diffs[-36:]
    if len(diffs) >= 12:
        mu = sum(diffs) / len(diffs)
        out["te"] = round(math.sqrt(sum((v - mu) ** 2 for v in diffs) / (len(diffs) - 1)) * math.sqrt(12) * 100, 3)
        out["te_n"] = len(diffs)
        out["te_m"] = [ms[-len(diffs) - 1], ms[-1]]
    return out
