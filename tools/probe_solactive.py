#!/usr/bin/env python3
"""Patikra (2026-12-04, naujienlaiškis): ar galima automatiškai parsisiųsti Solactive indeksų istoriją ir sudėtį,
ir akcijų indeksus/ETF (NASDAQ-100, Russell 2000, STOXX 600, SNAW, AYEM) iš Yahoo/CNBC.
Rezultatas – probe_out/ (probe_pillar3.yml įrašo į šaką probe-results). Nieko neįrašo į data/."""
import json, pathlib, sys, time, urllib.request

ISIN = {"SOLEUSOV": "DE000SLA44D6", "SOLEUSRC": "DE000SLA7S63", "SOLEUHYC": "DE000SLA2W47",
        "SOLEBLS": "DE000SLA8QH7", "SESGGMN": "DE000SLA7XH5", "SCTBGMN": "DE000SL0E3B1"}
UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36",
      "Accept": "application/json, text/html;q=0.9, */*;q=0.8"}
out = pathlib.Path("probe_out"); out.mkdir(exist_ok=True)
lines = []


def log(s):
    print(s); lines.append(str(s))


def get(u, hdr=None):
    req = urllib.request.Request(u, headers={**UA, **(hdr or {})})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.status, r.headers.get("content-type", ""), r.read()


def try_url(tag, u, hdr=None, save=None):
    try:
        st, ct, raw = get(u, hdr)
        log(f"[{tag}] {st} {ct} {len(raw)} B  {u}")
        log("   " + raw[:300].decode("utf-8", "replace").replace("\n", " "))
        if save:
            (out / save).write_bytes(raw)
        return raw
    except Exception as e:  # noqa: BLE001
        log(f"[{tag}] FAIL {e.__class__.__name__} {str(e)[:120]}  {u}")


isin = ISIN["SOLEUSOV"]
# 1) Žinomi Solactive istorijos adresai (viešo puslapio grafikas)
for t in ("max", "ytd"):
    try_url("hist-" + t, f"https://www.solactive.com/indices/?indexhistory={isin}&indexhistorytype={t}",
            {"X-Requested-With": "XMLHttpRequest", "Referer": f"https://www.solactive.com/index/{isin}/"}, save=f"hist_{t}.json")
try_url("index-page", f"https://www.solactive.com/index/{isin}/", save="index_page.html")
try_url("indices-page", f"https://www.solactive.com/indices/?se=1&index={isin}", save="indices_page.html")

# 2) Playwright: kokius XHR/JSON užklausimus puslapis daro (istorija, sudėtis)
try:
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(user_agent=UA["User-Agent"])
        seen = []

        def on_resp(r):
            ct = r.headers.get("content-type", "")
            if r.request.resource_type in ("xhr", "fetch") or "json" in ct or "csv" in ct:
                try:
                    body = r.body()
                except Exception:  # noqa: BLE001
                    body = b""
                seen.append((r.status, ct, r.url, len(body)))
                n = len(seen)
                if body and len(body) < 3_000_000:
                    (out / f"xhr_{n:02d}.bin").write_bytes(body)
        pg.on("response", on_resp)
        pg.goto(f"https://www.solactive.com/index/{isin}/", wait_until="networkidle", timeout=90000)
        time.sleep(5)
        for txt in ("Accept", "Agree", "OK", "Composition", "Constituents", "Index performance"):
            try:
                pg.get_by_text(txt, exact=False).first.click(timeout=3000)
                time.sleep(3)
            except Exception:  # noqa: BLE001
                pass
        (out / "page_rendered.html").write_text(pg.content())
        pg.screenshot(path=str(out / "page.png"), full_page=True)
        for i, s in enumerate(seen, 1):
            log(f"XHR {i:02d} {s[0]} {s[1]} {s[3]} B {s[2]}")
        b.close()
except Exception as e:  # noqa: BLE001
    log(f"playwright FAIL {e}")

# 3) Kiti indeksai ir ETF: Yahoo ir CNBC
p2 = int(time.time()); p1 = p2 - 400 * 86400
for sym in ("SNAW.DE", "AYEM.DE", "^NDX", "^RUT", "^STOXX", "^SPX"):
    try_url("yahoo " + sym, f"https://query1.finance.yahoo.com/v8/finance/chart/{sym}?period1={p1}&period2={p2}&interval=1d")
for sym in (".NDX", ".RUT", ".STOXX", "SNAW-DE", "AYEM-DE"):
    try_url("cnbc " + sym, f"https://ts-api.cnbc.com/harmony/app/bars/{sym}/1D/20260101000000/20261205000000/adjusted/EST5EDT.json",
            {"Referer": "https://www.cnbc.com/"})
(out / "solactive.txt").write_text("\n".join(lines))
