#!/usr/bin/env python3
"""Naujienų istorijos patikra savaitėmis (savininkas 2026-12-28: „norisi matyti vaizdą nuo reformos pradžios“).

Mėnesio langais surinkta istorija (2026-10) praleidžia dalį straipsnių, todėl čia tos pačios Google News užklausos kartojamos
KIEKVIENAI savaitei (LT). Į data/ nerašo: rezultatas – probe_out/news_weekly.csv (visi rasti, atitinkantys KEY) ir
probe_out/news_new.csv (nauji, su tikru adresu ir aprašu, kiek spėta). Įkėlimas – tools/fetch_news.py --merge-file <csv>.

    python tools/probe_news_weekly.py            # per probe_pillar3.yml: script=probe_news_weekly.py, providers="2025-01-06"
"""
import csv
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from datetime import date, timedelta
from pathlib import Path

ARGS, sys.argv = sys.argv[1:], sys.argv[:1]
sys.path.insert(0, str(Path(__file__).resolve().parent))
import fetch_news as F  # noqa: E402

T0, OUTD = time.time(), Path("probe_out")
start = date.fromisoformat(ARGS[0]) if ARGS else date(2025, 1, 6)
QS = F.GN["LT"][1] + F.BFQ["LT"]
jobs, d = [], start
while d <= date.today():
    jobs += [(d, q) for q in QS]
    d += timedelta(days=7)
err = []


def one(j):
    w, q = j
    ex = f" after:{w - timedelta(days=1)} before:{w + timedelta(days=7)}"
    for k in range(2):
        try:
            r = F.gn("LT", q, ex)
            time.sleep(1)
            return [(w.isoformat(), q, x) for x in r]
        except Exception as e:
            time.sleep(5)
            if k:
                err.append((w.isoformat(), q[:30], str(e)[:80]))
    return []


OUTD.mkdir(exist_ok=True)
seen, raw, capped = {}, 0, 0
with ThreadPoolExecutor(3) as ex:
    for res in ex.map(one, jobs):
        raw += len(res)
        capped += len(res) >= 100
        for w, q, r in res:
            if r["title"] and F.KEY.search(r["title"]):
                seen.setdefault(r["id"], r)
print(f"užklausų {len(jobs)}, klaidų {len(err)}, eilučių {raw}, pasiekta 100 riba {capped}, tinkamų skirtingų {len(seen)}, {time.time() - T0:.0f} s")
print(err[:10])


def dump(name, rows):
    with (OUTD / name).open("w", encoding="utf-8", newline="") as fh:
        wr = csv.DictWriter(fh, F.FIELDS)
        wr.writeheader()
        for r in sorted(rows, key=lambda r: r["date"], reverse=True):
            wr.writerow({f: r.get(f, "") for f in F.FIELDS})


dump("news_weekly.csv", seen.values())
old = F.load()
new = {k: r for k, r in seen.items() if k not in old}
print("naujų:", len(new))
F.enrich(new, max(60, 15 * 60 - (time.time() - T0)))
dump("news_new.csv", new.values())
