#!/usr/bin/env python3
"""Patikra (2026-12-04, naujienlaiškis), 2 dalis: Solactive puslapis duomenis ima per Astro veiksmus
POST https://www.solactive.com/_actions/<vardas>/ (getDayHistoryChartData, getIndexMembers, getIndexPerformance).
Ieškoma, kokio įvesties formato jie laukia (JS paketai + bandymai). Rezultatas – probe_out/ (šaka probe-results)."""
import json, pathlib, re, urllib.parse, urllib.request, urllib.error

ISIN = "DE000SLA44D6"
UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36",
      "Referer": f"https://www.solactive.com/index/{ISIN}/", "Origin": "https://www.solactive.com"}
out = pathlib.Path("probe_out"); out.mkdir(exist_ok=True)
lines = []


def log(s):
    print(s); lines.append(str(s))


def req(u, data=None, hdr=None):
    r = urllib.request.Request(u, data=data, headers={**UA, **(hdr or {})}, method="POST" if data is not None else "GET")
    try:
        with urllib.request.urlopen(r, timeout=60) as f:
            return f.status, f.headers.get("content-type", ""), f.read()
    except urllib.error.HTTPError as e:
        return e.code, e.headers.get("content-type", ""), e.read()


# 1) JS paketai: kaip kviečiami veiksmai
st, ct, html = req(f"https://www.solactive.com/index/{ISIN}/")
js = sorted(set(re.findall(rb'/_astro/[A-Za-z0-9_.\-]+\.js', html)))
seen, queue = set(), [j.decode() for j in js]
while queue and len(seen) < 60:
    j = queue.pop(0)
    if j in seen:
        continue
    seen.add(j)
    s, c, body = req("https://www.solactive.com" + j)
    txt = body.decode("utf-8", "replace")
    for m in re.findall(r'(?:\./|/_astro/)([A-Za-z0-9_.\-]+\.js)', txt):
        queue.append("/_astro/" + m)
    for name in ("getDayHistoryChartData", "getIndexMembers", "getIndexPerformance", "_actions"):
        for m in re.finditer(name, txt):
            log(f"{j} …{txt[max(0, m.start() - 300):m.end() + 300]}…")
    if "_actions" in txt or "getDayHistory" in txt:
        (out / ("js_" + pathlib.Path(j).name)).write_text(txt)
log(f"JS files scanned: {len(seen)}")

# 2) Bandymai su skirtingais įvesties formatais (klaidos atsakymas paprastai pasako, ko trūksta)
for act in ("getDayHistoryChartData", "getIndexMembers", "getIndexPerformance"):
    for body in ({"isin": ISIN}, {"indexId": ISIN}, {"id": ISIN}, {"isin": ISIN, "range": "max"}, ISIN, {}):
        for kind in ("json", "form"):
            if kind == "json":
                data, h = json.dumps(body).encode(), {"Content-Type": "application/json", "Accept": "application/json"}
            else:
                if not isinstance(body, dict):
                    continue
                data, h = urllib.parse.urlencode(body).encode(), {"Content-Type": "application/x-www-form-urlencoded"}
            s, c, raw = req(f"https://www.solactive.com/_actions/{act}/", data, h)
            log(f"[{act} {kind} {json.dumps(body)}] {s} {c} {len(raw)} B: {raw[:400].decode('utf-8', 'replace')}")
            if s == 200 and len(raw) > 100:
                (out / f"ok_{act}_{kind}.bin").write_bytes(raw)
(out / "solactive2.txt").write_text("\n".join(lines))
