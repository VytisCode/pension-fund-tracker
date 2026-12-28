#!/usr/bin/env python3
"""Naujienų istorijos patikra savaitėmis (savininkas 2026-12-28: „norisi matyti vaizdą nuo reformos pradžios“).

Mėnesio langais surinkta istorija (2026-10) praleidžia dalį straipsnių, todėl čia tos pačios Google News užklausos kartojamos
KIEKVIENAI savaitei (LT). Į data/ nerašo: rezultatas – darbo eigos žurnale, eilutės „@@NEW {json}“ (nauji straipsniai, su tikru adresu ir aprašu,
kiek spėta) ir „@@OLD id;id“ (archyve jau buvę). Įkėlimas – tools/fetch_news.py --merge-file <csv>.

    python tools/probe_news_weekly.py            # per probe_pillar3.yml: script=probe_news_weekly.py, providers="2025-01-06 2025-06-29"
"""
import json
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from datetime import date, timedelta
from pathlib import Path

ARGS, sys.argv = sys.argv[1:], sys.argv[:1]
sys.path.insert(0, str(Path(__file__).resolve().parent))
import fetch_news as F  # noqa: E402

T0 = time.time()
start = date.fromisoformat(ARGS[0]) if ARGS else date(2025, 1, 6)
end = min(date.today(), date.fromisoformat(ARGS[1])) if len(ARGS) > 1 else date.today()
QS = F.GN["LT"][1] + F.LT_MORE
jobs, d = [], start
while d <= end:
    jobs += [(d, q) for q in QS]
    d += timedelta(days=7)
err, seen, raw, capped, done = [], {}, 0, 0, 0


def one(j):
    w, q = j
    if time.time() - T0 > 600:
        err.append((w.isoformat(), q[:30], "laikas")); return []
    for k in range(2):
        try:
            r = F.gn("LT", q, f" after:{w - timedelta(days=1)} before:{w + timedelta(days=7)}")
            time.sleep(1.5)
            return r
        except Exception as e:
            time.sleep(10)
            if k:
                err.append((w.isoformat(), q[:30], str(e)[:80]))
    return []


with ThreadPoolExecutor(2) as ex:
    for res in ex.map(one, jobs):
        raw += len(res); capped += len(res) >= 100; done += 1
        for r in res:
            if r["title"] and F.KEY.search(r["title"]):
                seen.setdefault(r["id"], r)
        if done % 20 == 0:
            print(done, len(jobs), len(seen), len(err), f"{time.time() - T0:.0f} s", flush=True)
print(f"užklausų {len(jobs)}, klaidų {len(err)}, eilučių {raw}, pasiekta 100 riba {capped}, tinkamų skirtingų {len(seen)}, {time.time() - T0:.0f} s")
print(err[:10])
old = F.load()
new = {k: r for k, r in seen.items() if k not in old}
print("naujų:", len(new), flush=True)
F.enrich(new, 300)
# rezultatas – į žurnalą (kelios dalys gali eiti vienu metu, o šaka probe-results perrašoma)
print("@@OLD " + ";".join(k for k in seen if k in old))
for r in new.values():
    print("@@NEW " + json.dumps(r, ensure_ascii=False))
