#!/usr/bin/env python3
"""Nukrypimai nuo indekso (savininkas 2026-12-07): papildomi išvestiniai rodikliai SEB II fondams ir „SEB index. Klimato ateitis“.

1) Obligacijų dalis pagal indekso klases (Gov / IG / HY / EM) – iš LB portfelio (data/portfolios.csv) ketvirčio pabaigai:
   tiesioginės obligacijos – pagal emitentą (vyriausybės, valstybės agentūros → Gov; kitos įmonės → IG, nes Baltijos
   įmonių obligacijos dažniausiai be reitingo – prielaida); obligacijų fondai – pagal pavadinimą (Emerging → EM,
   Government → Gov, High Yield / Hybrid → HY, kitos → IG). Dalys proporcingai pritaikomos prie lookthrough.csv mix_bd.
2) Akcijų lygmens palyginimas su akcijų indeksu (SESGGMN – SEB II, SCTBGMN – Klimato ateitis): fondo akcijos pro ETF
   (Morningstar 100 didžiausių kiekvieno ETF pozicijų, privatu) vs indekso sudėtis (Solactive, privatu), sujungta per
   Morningstar ID. Rodiklis – „active share“ tik didžiausiose pozicijose (indekso ir fondo pozicijos, kurios kartu sudaro
   po 50 % akcijų dalies): ½·Σ|fondo − indekso svoris|. Tai APATINĖ riba – likusios smulkios akcijos skirtumą tik didina.
Į viešą repo: suminiai skaičiai (data/ow_extra.csv) ir tik DIDŽIAUSIŲ pozicijų palyginimas (data/ow_stocks.csv – savininko
sprendimas 2026-12-07, SEB–Solactive sutartis; visos indekso sudėties neskelbti). Kopija ir Excel – /mnt/project-files/active-share/akcijos/.
  python tools/ow_extra.py [ketvirtis YYYY-MM-DD]
"""
import csv
import re
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
from ms_lookthrough import company, ALT, KIS_CLASS  # noqa: E402

OUT = ROOT / "data" / "ow_extra.csv"
OUT_ST = ROOT / "data" / "ow_stocks.csv"     # tik didžiausios pozicijos (≈ pusė indekso ir pusė fondo akcijų)
MS = Path("/mnt/project-files/morningstar")
SOL = Path("/mnt/project-files/solactive")
PRIV_OUT = Path("/mnt/project-files/active-share/akcijos")
FUNDS = {"SBN-61/67": "SESGGMN", "SBN-68/74": "SESGGMN", "SBN-75/81": "SESGGMN", "SBN-82/88": "SESGGMN",
         "SBN-89/95": "SESGGMN", "SBN-96/02": "SESGGMN", "SBN-03/09": "SESGGMN", "SBN-TIPF": "SESGGMN", "S051": "SCTBGMN",
         "S018": "SESGGMN", "S049": "SESGGMN", "S017": "SESGGMN"}   # III pakopa: 18+, 50+, 58+ (savininkas 2026-12-07)
GOV = re.compile(r"Vyriausyb|Respublik|Federacin|Government|Valstybės investicinis|ALTUM|Treasury", re.I)
TOP = 50.0      # % akcijų dalies, kurią turi sudaryti didžiausios pozicijos (kiekvienoje pusėje)


def fl(x):
    try:
        return float(x)
    except (TypeError, ValueError):
        return 0.0


def bond_bucket_fund(name: str) -> str:
    if re.search(r"Emerging", name, re.I):
        return "em"
    if re.search(r"Govern|Govt", name, re.I):
        return "gov"
    if re.search(r"High Yield|Hybrid", name, re.I):
        return "hy"
    return "ig"


def main(q=None):
    lt = defaultdict(dict)
    for r in csv.DictReader(open(ROOT / "data" / "lookthrough.csv", encoding="utf-8")):
        if r["fund_code"] in FUNDS:
            lt[r["date"]].setdefault(r["fund_code"], {})[r["metric"]] = r["value"]
    q = q or max(d for d in lt if (MS / d / "ms_holdings.csv").exists())
    attrs = {r["isin"]: r for r in csv.DictReader(open(ROOT / "data" / "fund_attributes.csv", encoding="utf-8"))}
    pos = defaultdict(list)
    for r in csv.DictReader(open(ROOT / "data" / "portfolios.csv", encoding="utf-8")):
        if r["date"] == q and r["fund_code"] in FUNDS:
            pos[r["fund_code"]].append(r)
    raw = MS / q
    prof = {r["isin"]: r for r in csv.DictReader(open(raw / "ms_profiles.csv", encoding="utf-8"))}
    hold = defaultdict(list)
    for r in csv.DictReader(open(raw / "ms_holdings.csv", encoding="utf-8")):
        hold[r["fund_ms_id"]].append(r)
    stocks = {r["isin"]: r for r in csv.DictReader(open(raw / "ms_stocks.csv", encoding="utf-8"))}
    ms_name = {h["holding_ms_id"]: company(h["holding_name"]) for hs in hold.values() for h in hs if h["holding_ms_id"]}
    # indeksų sudėtis (naujausias mėnuo) → svoris pagal bendrovę (per Morningstar ID)
    ids = {r["isin"]: r["ms_id"] for r in csv.DictReader(open(SOL / "ms" / "ids.csv", encoding="utf-8"))}
    month = sorted(p.name for p in (SOL / "sudetis").glob("20??-??"))[-1]
    idx, idx_cov, idx_asof = {}, {}, {}
    for t in set(FUNDS.values()):
        rows = list(csv.DictReader(open(SOL / "sudetis" / month / f"{t}.csv", encoding="utf-8")))
        tot = sum(fl(r["weight"]) for r in rows)
        w, mapped = defaultdict(float), 0.0
        for r in rows:
            x = fl(r["weight"]) / tot * 100
            m = ids.get(r["isin"])
            k = ms_name.get(m) or (r["name"].title() if not m else m)
            if m:
                mapped += x
            w[k if m else "isin:" + r["isin"] + "|" + r["name"].title()] += x
        idx[t], idx_cov[t], idx_asof[t] = w, mapped, rows[0]["as_of"]

    out, priv = [], []
    for code, ps in sorted(pos.items()):
        m = lt[q].get(code, {})
        # 1) obligacijos pagal klasę
        b = defaultdict(float)
        for p in ps:
            v = fl(p["value"])
            if p["type"] == "bond":
                b["gov" if GOV.search(p["name"]) else "ig"] += v
            elif p["type"] == "fund":
                ac = (attrs.get(p["pos_id"]) or {}).get("asset_class") or KIS_CLASS.get(p["kis_type"], "")
                if ac == "bond":
                    pr = prof.get(p["pos_id"]) or {}
                    e = fl(pr.get("equity"))
                    b[bond_bucket_fund(p["name"] + " " + (pr.get("name") or ""))] += v * (100 - e) / 100
        bs, mix_bd = sum(b.values()), fl(m.get("mix_bd"))
        for k in ("gov", "ig", "hy", "em"):
            out.append((q, code, "bd_" + k, round(b[k] / bs * mix_bd, 3) if bs else 0))
        # 2) akcijos pagal bendrovę (% fondo akcijų dalies)
        comp, eq_all, named = defaultdict(float), 0.0, 0.0
        for p in ps:
            v = fl(p["value"])
            if p["type"] == "equity":
                s = stocks.get(p["pos_id"], {})
                comp[ms_name.get(s.get("ms_id")) or company(p["name"])] += v
                eq_all += v; named += v
            elif p["type"] == "fund":
                ac = (attrs.get(p["pos_id"]) or {}).get("asset_class") or KIS_CLASS.get(p["kis_type"], "")
                pr = prof.get(p["pos_id"])
                if ac in ALT or not pr:
                    continue
                ev = v * fl(pr["equity"]) / 100
                eq_all += ev
                for h in hold.get(pr.get("holdings_from") or pr["ms_id"], []):
                    w = fl(h["weight"])
                    if h["holding_ms_id"].startswith("0P") and w > 0:
                        comp[ms_name[h["holding_ms_id"]]] += v * w / 100
                        named += v * w / 100
        if not eq_all:
            continue
        fw = {k: x / eq_all * 100 for k, x in comp.items()}
        bw = idx[FUNDS[code]]
        top = set()
        for src in (bw, fw):
            cum = 0.0
            for k, x in sorted(src.items(), key=lambda kv: -kv[1]):
                if cum >= TOP:
                    break
                top.add(k); cum += x
        a_top = 0.5 * sum(abs(fw.get(k, 0) - bw.get(k, 0)) for k in top)
        ov = sum(min(fw.get(k, 0), bw.get(k, 0)) for k in top)
        out += [(q, code, "st_as_top", round(a_top, 2)), (q, code, "st_ov_top", round(ov, 2)), (q, code, "st_n_top", len(top)),
                (q, code, "st_fund_top", round(sum(fw.get(k, 0) for k in top), 2)),
                (q, code, "st_bench_top", round(sum(bw.get(k, 0) for k in top), 2)),
                (q, code, "st_cov_f", round(min(named, eq_all) / eq_all * 100, 1)),
                (q, code, "st_cov_b", round(idx_cov[FUNDS[code]], 1))]
        for k in sorted(top, key=lambda k: -(bw.get(k, 0) + fw.get(k, 0))):
            nm = k.split("|", 1)[1] if k.startswith("isin:") else (k if not k.startswith("0P") else k)
            priv.append([q, code, FUNDS[code], idx_asof[FUNDS[code]], nm, round(fw.get(k, 0), 4), round(bw.get(k, 0), 4),
                         round(fw.get(k, 0) - bw.get(k, 0), 4)])
        print(f"{code}: obligacijos gov/ig/hy/em = " + "/".join(f"{b[k] / bs * mix_bd:.1f}" if bs else "0" for k in ("gov", "ig", "hy", "em"))
              + f" (mix_bd {mix_bd:.1f}); akcijų AS didžiausiose {a_top:.1f} % ({len(top)} poz.), fondo padengimas {named / eq_all * 100:.0f} %")

    keep = [r for r in csv.DictReader(open(OUT, encoding="utf-8"))] if OUT.exists() else []
    keep = [r for r in keep if r["date"] != q]
    with open(OUT, "w", encoding="utf-8", newline="") as f:
        w = csv.writer(f)
        w.writerow(["date", "fund_code", "metric", "value"])
        for r in keep:
            w.writerow([r["date"], r["fund_code"], r["metric"], r["value"]])
        w.writerows(out)
    # savininkas 2026-12-07 pasirinko rodyti akcijų palyginimą ir svetainėje (tik didžiausios pozicijos, ne visa sudėtis)
    with open(OUT_ST, "w", encoding="utf-8", newline="") as f:
        w = csv.writer(f)
        w.writerow(["quarter", "fund_code", "index", "index_as_of", "company", "fund_pct_equity", "index_pct"])
        w.writerows([r[:7] for r in priv])
    PRIV_OUT.mkdir(parents=True, exist_ok=True)
    with open(PRIV_OUT / f"{q}.csv", "w", encoding="utf-8", newline="") as f:
        w = csv.writer(f)
        w.writerow(["quarter", "fund_code", "index", "index_as_of", "company", "fund_pct_equity", "index_pct", "diff_pp"])
        w.writerows(priv)
    print(f"→ {OUT.relative_to(ROOT)} ({len(out)} eil.), privatu: {PRIV_OUT / (q + '.csv')} ({len(priv)} eil.)")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else None)
