"""Kuri privati Solactive sudėtis artimiausia ketvirčio pabaigai (savininkas 2026-12-07: rinkti kas savaitę, imti artimiausią).
Sudėtys: /mnt/project-files/solactive/sudetis/<aplankas>/<TICKER>.csv, pirmas stulpelis as_of = sudėties data
(akcijų indeksams Solactive momentinė sudėtis = rinkimo diena − 20 d., kaip rašo solactive.com; obligacijų – rinkimo diena).
Repo saugomas tik šis parinkimas – sudėties duomenys niekada."""
import csv
from datetime import date
from pathlib import Path

SUD = Path("/mnt/project-files/solactive/sudetis")


def candidates(ticker):
    out = []
    for d in sorted(SUD.glob("20??-??*")):
        f = d / f"{ticker}.csv"
        if f.exists():
            with open(f, encoding="utf-8") as fh:
                r = next(csv.DictReader(fh), None)
            if r and r.get("as_of"):
                out.append((r["as_of"], f))
    return out


def pick(ticker, target=None):
    """Grąžina (as_of, kelias): artimiausia target datai (jei target nėra – naujausia). Lygiomis – vėlesnė."""
    c = candidates(ticker)
    if not c:
        return None
    if not target:
        return max(c)
    t = date.fromisoformat(target)
    return min(c, key=lambda x: (abs((date.fromisoformat(x[0]) - t).days), -date.fromisoformat(x[0]).toordinal()))


def last_quarter():
    """Naujausia ketvirčio pabaiga, kuriai turime fondų sudėtį (data/lookthrough.csv)."""
    p = Path(__file__).resolve().parent.parent / "data" / "lookthrough.csv"
    qs = {r["date"] for r in csv.DictReader(open(p, encoding="utf-8")) if r["fund_code"].startswith("SBN-")}
    return max(qs) if qs else None


if __name__ == "__main__":
    q = last_quarter()
    for t in ("SESGGMN", "SCTBGMN", "SOLEUSOV", "SOLEUSRC", "SOLEUHYC", "SOLEBLS"):
        p = pick(t, q)
        print(t, q, "→", p and p[0], p and p[1].parent.name, f"({len(candidates(t))} sudėčių)")
