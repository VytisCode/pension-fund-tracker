#!/usr/bin/env python3
"""Patikra (2026-12-04): Solactive akcijų indeksų pilna sudėtis („Show Index Weights“ mygtukas index puslapyje).
Ieško Astro veiksmų pavadinimų puslapio JS failuose ir bando kandidatus; rezultatai – probe_out/ (šaka probe-results)."""
import json, pathlib, re, sys, urllib.request

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from fetch_market import solactive_action, _open  # noqa: E402

out = pathlib.Path("probe_out"); out.mkdir(exist_ok=True)
ISIN = "DE000SL0E3B1"   # SCTBGMN
log = []

html = _open(f"https://www.solactive.com/index/{ISIN}/").decode("utf-8", "replace")
(out / "solactive_index.html").write_text(html, encoding="utf-8")
scripts = sorted(set(re.findall(r'(?:src|href|component-url|renderer-url|before-hydration-url)="(/_astro/[^"]+\.js)"', html)))
log.append(f"scripts {len(scripts)}")
names = set(re.findall(r"_actions/([A-Za-z0-9_]+)", html))
seen, queue = set(), list(scripts)
while queue and len(seen) < 120:
    s = queue.pop(0)
    if s in seen:
        continue
    seen.add(s)
    try:
        js = _open("https://www.solactive.com" + s).decode("utf-8", "replace")
    except Exception as e:  # noqa: BLE001
        log.append(f"-- {s} {e}"); continue
    names |= set(re.findall(r"_actions/([A-Za-z0-9_]+)", js))
    names |= set(re.findall(r'["\'](get[A-Z][A-Za-z0-9]+)["\']', js))
    for m in re.finditer(r".{120}(?:Weights|indexWeights|getIndexMembers|weighting|_actions|isclaimer|redistribut|icens|personal use|terms).{600}", js):
        log.append(f"ctx {s}: {m.group(0)}")
    queue += ["/_astro/" + x.split("/")[-1] for x in re.findall(r'["\'](?:\./|/_astro/|\.\./)?([A-Za-z0-9_.-]+\.js)["\']', js)]
log.append("names: " + ", ".join(sorted(names)))

tries = [("getIndexMembersSnapshots", {"isin": ISIN}), ("getIndexMembersSnapshots", {"isin": "DE000SLA7XH5"}), ("getIndexMembersSnapshots", {"isin": "DE000SLA44D6"}), ("getIndexMembers", {"isin": ISIN}), ("getIndexMembers", {"isin": ISIN, "showAll": True}), ("getIndexMembers", {"isin": ISIN, "all": True}),
         ("getIndexMembers", {"isin": ISIN, "limit": 10000}), ("getIndexMembers", {"isin": ISIN, "full": True})]
tries += [(n, {"isin": ISIN}) for n in sorted(names) if re.search(r"(?i)weight|member|compos|constit", n) and n != "getIndexMembers"]
for n, body in tries:
    try:
        r = solactive_action(n, body, ISIN)
        d = r.get("data") if isinstance(r, dict) else r
        cnt = len(d) if isinstance(d, list) else None
        tot = sum(float(x.get("weighting") or x.get("weight") or 0) for x in d) if isinstance(d, list) and d and isinstance(d[0], dict) else None
        log.append(f"OK {n} {json.dumps(body)} rows={cnt} sum={tot} keys={list(r)[:10] if isinstance(r, dict) else type(r).__name__}")
        (out / f"sol_{n}_{len(log)}.json").write_text(json.dumps(r, ensure_ascii=False)[:3000000], encoding="utf-8")
    except Exception as e:  # noqa: BLE001
        log.append(f"-- {n} {json.dumps(body)} {e}")
(out / "probe_solactive_weights.txt").write_text("\n".join(log), encoding="utf-8")
print("\n".join(log)[-6000:])
