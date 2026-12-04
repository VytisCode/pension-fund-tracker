#!/usr/bin/env python3
"""SEB III pakopos fondų lyginamųjų indeksų sudėtis (visa istorija) -> data/seb3_bench.csv (active share ateičiai).

Šaltinis: https://www.seb.lt/privatiems/taupymas-ir-investavimas/pensija/iii-pakopos-pensiju-fondu-lyginamieji-indeksai
Puslapio tekstą parsiunčia tools/probe_seb3_bench.py (GitHub Actions, šaka probe-results, failas seb3_bench.txt), nes seb.lt
iš debesų sesijos nepasiekiamas. Naudojimas: python tools/parse_seb3_bench.py <seb3_bench.txt>
"""
import csv, pathlib, re, sys

URL = "https://www.seb.lt/privatiems/taupymas-ir-investavimas/pensija/iii-pakopos-pensiju-fondu-lyginamieji-indeksai"
MON = {"sausio": 1, "vasario": 2, "kovo": 3, "balandžio": 4, "gegužės": 5, "birželio": 6, "liepos": 7, "rugpjūčio": 8,
       "rugsėjo": 9, "spalio": 10, "lapkričio": 11, "gruodžio": 12}
TICK = {  # Solactive indeksai, kuriuos jau renkame (data/market_indexes.csv)
    "Solactive Eurozone Government Bond Index TR": "SOLEUSOV",
    "Solactive ISS ESG Screened Euro IG Corporate Bond TR Index": "SOLEUSRC",
    "Solactive Euro HY Corporate Index": "SOLEUHYC",
    "Solactive EM Local Currency Government Bond Select NTR Index": "SOLEBLS",
    "Solactive ISS ESG Screened Global Markets Index NTR": "SESGGMN",
    "Solactive ISS ESG Global Markets Climate Transition Benchmark Index": "SCTBGMN",
}


def parse(text):
    rows, fund, frm, w = [], None, None, None
    for ln in (x.strip().rstrip("|").strip() for x in text.splitlines()):
        m = re.match(r"Fondo (.+?) lyginamojo indekso sudėtis", ln)
        if m:
            fund, frm, w = m.group(1).strip(), None, None
            continue
        m = re.match(r"Nuo (\d{4}) m\. (\w+) (\d{1,2}) d\.\s*:?", ln)
        if m and fund:
            frm = f"{m.group(1)}-{MON[m.group(2)]:02d}-{int(m.group(3)):02d}"
            continue
        m = re.fullmatch(r"(\d+(?:,\d+)?) proc\.", ln)
        if m and frm:
            w = float(m.group(1).replace(",", "."))
            continue
        if w is not None and frm:
            name = re.sub(r"^indeksas\s+", "", ln)
            rows.append({"fund": fund, "valid_from": frm, "weight_pct": w, "index_name": name, "ticker": TICK.get(name, ""), "source_url": URL})
            w = None
        if ln.startswith(("Svarbi informacija", "Susiję")):
            fund = None
    return rows


if __name__ == "__main__":
    rows = parse(pathlib.Path(sys.argv[1]).read_text(encoding="utf-8"))
    out = pathlib.Path(__file__).resolve().parent.parent / "data" / "seb3_bench.csv"
    with out.open("w", newline="", encoding="utf-8") as f:
        wr = csv.DictWriter(f, fieldnames=list(rows[0]))
        wr.writeheader(); wr.writerows(rows)
    bad = {}
    for r in rows:
        bad[(r["fund"], r["valid_from"])] = bad.get((r["fund"], r["valid_from"]), 0) + r["weight_pct"]
    print(f"{len(rows)} eilučių, {len({r['fund'] for r in rows})} fondų -> {out}")
    for k, v in sorted(bad.items()):
        if abs(v - 100) > 0.01:
            print("svorių suma ne 100:", k, v)
