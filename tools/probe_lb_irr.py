#!/usr/bin/env python3
"""Ankstesnių ketvirčių LB II pakopos IRR failai (2019 m. → dabar): bandomi tiesioginiai lb.lt adresai ir interneto archyvas
(web.archive.org). Radiniai -> probe_out/irr/ (šaka probe-results), paskui ranka į imports/lb_archive/. Nieko nekeičia data/."""
import json
import re
import urllib.parse
import urllib.request
from pathlib import Path
import fetch_lb as F

OUT = Path("probe_out/irr")
OUT.mkdir(parents=True, exist_ok=True)


def get(url, t=60):
    with urllib.request.urlopen(urllib.request.Request(url, headers=F.UA), timeout=t) as r:
        return r.read()


def save(name, body):
    if body[:4] in (b"PK\x03\x04", b"\xd0\xcf\x11\xe0"):
        (OUT / name).write_bytes(body)
        print("RASTA", name, len(body), flush=True)
        return True
    return False


codes = {}
for d in F.qends("20181231", "20261231"):
    y, m, dd = d[:4], d[4:6], d[6:]
    stems = [f"{p}{s}{q}" for p in ("IRR", "irr") for s in ("_", "-") for q in (f"{y}-{m}-{dd}", f"{y}_{m}_{dd}", d)] + [f"{d}_irr", f"{d}_IRR", f"{d}_irr_galutinis"]
    for st in stems:
        for x in ("", "_1", "_"):
            for e in (".xlsx",) + ((".xls",) if x == "" else ()):
                try:
                    save(st + x + e, get(F.B + st + x + e, 30))
                except Exception as ex:
                    c = getattr(ex, "code", type(ex).__name__)
                    codes[c] = codes.get(c, 0) + 1
print("atsakymai be failo:", codes, flush=True)
seen = set()
for pat in ("lb.lt/uploads/documents/*", "lb.lt/*"):
    u = "https://web.archive.org/cdx/search/cdx?" + urllib.parse.urlencode(
        {"url": pat, "output": "json", "filter": "urlkey:.*irr.*", "collapse": "digest", "limit": "3000"})
    try:
        rows = json.loads(get(u, 280) or b"[]")[1:]
    except Exception as ex:
        print("CDX", pat, ex, flush=True)
        continue
    print("CDX", pat, len(rows), flush=True)
    for r in rows:
        ts, orig, mime, st = r[1], r[2], r[3], r[4]
        if not re.search(r"\.xlsx?", orig, re.I) or (ts, orig) in seen:
            continue
        seen.add((ts, orig))
        print(ts, st, mime, orig, flush=True)
        if st == "200":
            name = "wb_" + ts + "_" + re.sub(r"[^\w.-]+", "_", urllib.parse.unquote(orig).rsplit("/", 1)[-1])
            try:
                save(name, get(f"https://web.archive.org/web/{ts}id_/{orig}", 90))
            except Exception as ex:
                print("  nepavyko", ex, flush=True)
