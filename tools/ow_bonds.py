"""Obligacijos pagal emitentą: fondas vs lyginamasis indeksas, % VISO fondo turto (savininkas 2026-12-07:
„obligacijų fondams logiška lyginti ir kitus exposures“).

Fondas (ketvirčio pabaiga):
- tiesioginės obligacijos – LB portfelis (data/portfolios.csv): valstybės (GOV regex) → šalis iš stulpelio country; kitos – emitentas;
- obligacijų fondai/ETF – Morningstar 100 didžiausių pozicijų (privatu). Valstybių obligacijos sugrupuojamos pagal šalį ir
  PERSKAIČIUOJAMOS į visą ETF obligacijų dalį (prielaida: šalių pasiskirstymas ETF uodegoje toks pat kaip didžiausiose pozicijose);
  įmonių – NEPERSKAIČIUOJAMOS (tik matomos pozicijos → apatinė riba). Išvestinės, valiutos ir pinigų pozicijos praleidžiamos.
Indeksas: Solactive obligacijų indeksų sudėtis artimiausia ketvirčio pabaigai (tools/sol_pick.py, privatu) × indekso svoris
SEB strategijoje (II – data/seb_strategy_saa.csv, III – data/seb3_bench.csv). SOLEUSOV ir SOLEBLS – valstybės (šalis iš ISIN),
SOLEUSRC ir SOLEUHYC – įmonės (emitento pavadinimas).
Į repo (data/ow_bonds.csv) – tik suminės dalys: valstybės pagal šalį ir didžiausi emitentai, ne visa sudėtis."""
import csv
import re
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
import sol_pick  # noqa: E402
from ow_extra import FUNDS, GOV, KIS_CLASS, MS, fl  # noqa: E402

OUT = ROOT / "data" / "ow_bonds.csv"
GOV_IDX, CORP_IDX = ("SOLEUSOV", "SOLEBLS"), ("SOLEUSRC", "SOLEUHYC")
P3 = {"S018": "SEB pensija 18+", "S049": "SEB pensija 50+", "S017": "SEB pensija 58+"}
CTY = {"France": "FR", "Germany": "DE", "Italy": "IT", "Spain": "ES", "Netherlands": "NL", "Belgium": "BE", "Austria": "AT",
       "Finland": "FI", "Ireland": "IE", "Portugal": "PT", "Greece": "GR", "Slovakia": "SK", "Slovenia": "SI", "Lithuania": "LT",
       "Latvia": "LV", "Estonia": "EE", "Luxembourg": "LU", "Croatia": "HR", "Cyprus": "CY", "Malta": "MT", "Poland": "PL",
       "Romania": "RO", "Hungary": "HU", "Czech": "CZ", "China": "CN", "Korea": "KR", "Indonesia": "ID", "Malaysia": "MY",
       "Thailand": "TH", "Philippines": "PH", "India": "IN", "Mexico": "MX", "Brazil": "BR", "South Africa": "ZA",
       "Colombia": "CO", "Chile": "CL", "Peru": "PE", "Turkey": "TR", "Türkiye": "TR", "United States": "US", "United Kingdom": "GB",
       "Japan": "JP", "Uruguay": "UY", "Dominican": "DO", "Serbia": "RS", "Egypt": "EG", "Nigeria": "NG", "Saudi": "SA",
       "Israel": "IL", "Kazakhstan": "KZ", "Uzbekistan": "UZ", "Vietnam": "VN", "Argentina": "AR"}
GOVWORD = re.compile(r"\((Republic|Kingdom|Federal|Government|Commonwealth|State|United Mexican|Grand Duchy)|^(Bundesrepublik|Government of|Republic of)|Treasur|Bonos|Obligaciones del Estado|BTP|Bund\b", re.I)
SKIP = re.compile(r"CDX|iTraxx|\bCDS\b|\bIRS\b|Future|Purchased|Sold|Swap|Cash|Liq|Money Market|Forward|Option|Usd/|Eur/|Collateral|Margin", re.I)
SUFFIX = re.compile(r"\b(INC|CORP|CORPORATION|CO|COMPANY|SA|S\.A|AG|NV|N\.V|PLC|SE|SPA|S\.P\.A|LTD|LIMITED|LLC|GMBH|AB|AS|OYJ|BV|B\.V|SAS|SRL|HOLDINGS?|GROUP|GRUPE|UAB|THE|FINANCE|INTERNATIONAL|INTL)\b\.?", re.I)


def issuer(name):
    n = re.sub(r"\s+[\d.,]+%.*$", "", name)            # be kupono
    n = re.sub(r"[„“\"'().,&-]", " ", n.upper())
    n = SUFFIX.sub(" ", n)
    return re.sub(r"\s+", " ", n).strip()


def gov_country(name):
    if not GOVWORD.search(name):
        return None
    for k, v in CTY.items():
        if k.lower() in name.lower():
            return v
    return None


def main(q=None):
    lt = defaultdict(dict)
    for r in csv.DictReader(open(ROOT / "data" / "lookthrough.csv", encoding="utf-8")):
        if r["fund_code"] in FUNDS:
            lt[r["date"]].setdefault(r["fund_code"], {})[r["metric"]] = r["value"]
    q = q or max(d for d in lt if (MS / d / "ms_holdings.csv").exists())
    attrs = {r["isin"]: r for r in csv.DictReader(open(ROOT / "data" / "fund_attributes.csv", encoding="utf-8"))}
    raw = MS / q
    prof = {r["isin"]: r for r in csv.DictReader(open(raw / "ms_profiles.csv", encoding="utf-8"))}
    hold = defaultdict(list)
    for r in csv.DictReader(open(raw / "ms_holdings.csv", encoding="utf-8")):
        hold[r["fund_ms_id"]].append(r)
    # indekso svoriai (lyginamojo indekso derinyje): II – strategija pagal metus, III – seb3_bench
    year = int(q[:4])
    saa = {}
    for r in csv.DictReader(open(ROOT / "data" / "seb_strategy_saa.csv", encoding="utf-8")):
        if int(r["year_from"]) <= year <= int(r["year_to"]):
            saa[r["fund_code"]] = {k: float(r[k]) for k in GOV_IDX + CORP_IDX}
    b3 = [r for r in csv.DictReader(open(ROOT / "data" / "seb3_bench.csv", encoding="utf-8")) if r["valid_from"] <= q]
    for code, nm in P3.items():
        rows = [r for r in b3 if r["fund"] == nm]
        if rows:
            vf = max(r["valid_from"] for r in rows)
            saa[code] = {r["ticker"]: float(r["weight_pct"]) for r in rows if r["valid_from"] == vf and r["ticker"] in GOV_IDX + CORP_IDX}
    idx, idx_asof = {}, {}
    for t in GOV_IDX + CORP_IDX:
        p = sol_pick.pick(t, q)
        rows = list(csv.DictReader(open(p[1], encoding="utf-8")))
        tot = sum(fl(r["weight"]) for r in rows) or 1
        w = defaultdict(float)
        for r in rows:
            k = ("gov", r["isin"][:2]) if t in GOV_IDX else ("corp", issuer(r["name"]))
            w[k] += fl(r["weight"]) / tot * 100
        idx[t], idx_asof[t] = w, p[0]
    pos = defaultdict(list)
    for r in csv.DictReader(open(ROOT / "data" / "portfolios.csv", encoding="utf-8")):
        if r["date"] == q and r["fund_code"] in saa:
            pos[r["fund_code"]].append(r)
    out, cov_rows = [], []
    for code, ps in sorted(pos.items()):
        tot = fl(lt[q].get(code, {}).get("tot_eur")) or sum(fl(p["value"]) for p in ps)
        fw, label = defaultdict(float), {}
        bond_all = named_gov = named_corp = 0.0
        for p in ps:
            v = fl(p["value"])
            if p["type"] == "bond":
                bond_all += v
                if GOV.search(p["name"]) and p["country"]:
                    k = ("gov", p["country"])
                else:
                    k = ("corp", issuer(p["name"])); label.setdefault(k, p["name"])
                fw[k] += v
                named_gov += v if k[0] == "gov" else 0
                named_corp += v if k[0] == "corp" else 0
            elif p["type"] == "fund":
                ac = (attrs.get(p["pos_id"]) or {}).get("asset_class") or KIS_CLASS.get(p["kis_type"], "")
                pr = prof.get(p["pos_id"])
                if ac != "bond" or not pr:
                    continue
                bv = v * (100 - fl(pr.get("equity"))) / 100
                bond_all += bv
                hs = [(h, fl(h["weight"])) for h in hold.get(pr.get("holdings_from") or pr["ms_id"], []) if fl(h["weight"]) > 0 and not SKIP.search(h["holding_name"])]
                gov = defaultdict(float)
                hs_sum = sum(w for _, w in hs)
                for h, w in hs:
                    c = gov_country(h["holding_name"])
                    if c:
                        gov[c] += w
                    else:
                        k = ("corp", issuer(h["holding_name"])); label.setdefault(k, re.sub(r"\s+[\d.,]+%.*$", "", h["holding_name"]))
                        fw[k] += v * w / 100
                        named_corp += v * w / 100
                gs = sum(gov.values())
                if gs and hs_sum:
                    # valstybių dalis ETF = matoma valstybių dalis tarp matomų pozicijų × visa ETF obligacijų vertė
                    share = gs / hs_sum
                    for c, w in gov.items():
                        fw[("gov", c)] += bv * share * w / gs
                        named_gov += bv * share * w / gs
        if not bond_all:
            continue
        f_pct = {k: x / tot * 100 for k, x in fw.items()}
        b_pct = defaultdict(float)
        for t, sw in saa[code].items():
            for k, x in idx.get(t, {}).items():
                b_pct[k] += sw * x / 100
        keys = {k for k in set(f_pct) | set(b_pct) if k[0] == "gov" and (f_pct.get(k, 0) >= 0.1 or b_pct.get(k, 0) >= 0.1)}
        for src in (f_pct, b_pct):
            keys |= {k for k, _ in sorted(((k, x) for k, x in src.items() if k[0] == "corp"), key=lambda kv: -kv[1])[:12]}
        for k in sorted(keys, key=lambda k: -(f_pct.get(k, 0) + b_pct.get(k, 0))):
            nm = k[1] if k[0] == "gov" else label.get(k, k[1].title())
            out.append([q, code, k[0], k[1], nm, round(f_pct.get(k, 0), 4), round(b_pct.get(k, 0), 4)])
        bd_f = bond_all / tot * 100
        cov_rows += [[q, code, "meta", "bond_pct", "", round(bd_f, 3), round(sum(saa[code].values()), 3)],
                     [q, code, "meta", "gov_pct", "", round(sum(x for k, x in f_pct.items() if k[0] == "gov"), 3), round(sum(x for k, x in b_pct.items() if k[0] == "gov"), 3)],
                     [q, code, "meta", "corp_seen_pct", "", round(named_corp / tot * 100, 3), round(sum(x for k, x in b_pct.items() if k[0] == "corp"), 3)],
                     [q, code, "meta", "index_as_of", min(idx_asof.values()), 0, 0]]
        print(f"{code}: obligacijos {bd_f:.1f} %, valstybių {sum(x for k, x in f_pct.items() if k[0] == 'gov'):.1f} % "
              f"(indekse {sum(x for k, x in b_pct.items() if k[0] == 'gov'):.1f} %), matomos įmonių {named_corp / tot * 100:.1f} %, eil. {len(keys)}")
    with open(OUT, "w", encoding="utf-8", newline="") as f:
        w = csv.writer(f)
        w.writerow(["quarter", "fund_code", "kind", "key", "label", "fund_pct", "index_pct"])
        w.writerows(cov_rows + out)
    print(f"→ {OUT.relative_to(ROOT)} ({len(out)} eil.)")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else None)
