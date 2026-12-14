"""Patikra (2026-12-14): ar Artea API turi INVL Apdairus (S039) ir kitų III pakopos fondų kainas.

Kolega pastebėjo, kad Artea svetainėje III pakopos sąraše yra „INVL Apdairus“, o LB ketvirčių
lentelėse jis paskutinį kartą – 2025-03-31. Skriptas nieko neįrašo į data/; rezultatai –
probe_out/ (šaka probe-results).
"""
import json
import os
import sys
import urllib.parse
import urllib.request

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import fund_links  # noqa: E402

OUT = "probe_out"
os.makedirs(OUT, exist_ok=True)
summary = {}
for n in range(1, 80):
    code = f"S{n:03d}"
    url = fund_links.ARTEA_HISTORY_API + "?" + urllib.parse.urlencode({"fundCode": code})
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0", "Accept": "application/json"})
        with urllib.request.urlopen(req, timeout=40) as r:
            data = json.load(r)
    except Exception as e:  # noqa: BLE001
        summary[code] = {"error": str(e)[:120]}
        continue
    recs = data if isinstance(data, list) else data.get("data") or data.get("items") or []
    if not recs:
        summary[code] = {"n": 0}
        continue
    recs = [x for x in recs if x.get("d")]
    recs.sort(key=lambda x: x["d"])
    summary[code] = {"n": len(recs), "first": recs[0], "last": recs[-1]}
    if code == "S039":
        with open(f"{OUT}/S039.json", "w") as f:
            json.dump(recs, f)
with open(f"{OUT}/summary.json", "w") as f:
    json.dump(summary, f, indent=1, ensure_ascii=False)
print(json.dumps({k: v for k, v in summary.items() if v.get("n")}, indent=1, ensure_ascii=False))
