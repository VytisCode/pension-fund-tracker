#!/usr/bin/env python3
"""Patikra (2026-12-04, naujienlaiškis): kur nemokamai gauti STOXX Europe 600 su dividendais (Net Return, SXXR)
ir ar Solactive turi SOLEBLS (DE000SLA8QH7) eurinį variantą. Rezultatas – probe_out/ (šaka probe-results)."""
import json, pathlib, re, urllib.request, urllib.error

UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"}
out = pathlib.Path("probe_out"); out.mkdir(exist_ok=True)
lines = []


def log(s):
    print(s); lines.append(str(s))


def get(u, hdr=None):
    r = urllib.request.Request(u, headers={**UA, **(hdr or {})})
    try:
        with urllib.request.urlopen(r, timeout=40) as f:
            return f.status, f.read()
    except urllib.error.HTTPError as e:
        return e.code, e.read()
    except Exception as e:  # noqa: BLE001
        return 0, str(e).encode()


# 1) CNBC simbolių paieška ir kandidatai
for q in ("STOXX 600", "STOXX Europe 600 Net", "SXXR", "STOXX 600 Net Return"):
    st, b = get("https://symlookup.cnbc.com/symservice/symlookup.do?prefix=" + urllib.request.quote(q) + "&partnerid=20064&pgok=1&pgsize=50")
    log(f"lookup {q!r}: {st} {b[:1500]!r}")
for s in ("SXXR", ".SXXGR", ".STOXX", "MEUD-FR"):
    st, b = get(f"https://ts-api.cnbc.com/harmony/app/bars/{s}/1D/20251220000000/20261105000000/adjusted/EST5EDT.json",
                {"Accept": "application/json", "Referer": "https://www.cnbc.com/"})
    try:
        bars = (json.loads(b).get("barData") or {}).get("priceBars") or []
        sel = {x["tradeTime"][:8]: x["close"] for x in bars if x["tradeTime"][:8] in ("20251230", "20251231", "20260930", "20261030", "20261031")}
        log(f"cnbc {s}: {st} bars={len(bars)} {sel}")
    except Exception:  # noqa: BLE001
        log(f"cnbc {s}: {st} {b[:200]!r}")

# 2) STOXX nemokami istorijos failai
for f in ("h_sxxr.txt", "h_3sxxr.txt", "h_sxxgr.txt", "h_sxxp.txt", "h_3sxxp.txt"):
    st, b = get("https://www.stoxx.com/document/Indices/Current/HistoricalData/" + f)
    log(f"stoxx {f}: {st} len={len(b)} head={b[:200]!r} tail={b[-200:]!r}")
st, b = get("https://www.stoxx.com/index-details?symbol=SXXR")
log(f"stoxx page SXXR: {st} len={len(b)}")
(out / "stoxx_sxxr.html").write_bytes(b[:500000])

# 3) SOLEBLS puslapis: kitos valiutos / ISIN
st, b = get("https://www.solactive.com/index/DE000SLA8QH7/")
t = b.decode("utf-8", "replace")
(out / "solebls.html").write_text(t[:800000], encoding="utf-8")
log(f"solactive SOLEBLS page: {st} len={len(t)}")
log("ISIN: " + ", ".join(sorted(set(re.findall(r"DE000S[A-Z0-9]{6}", t)))))
for m in re.finditer(r".{80}(?:EUR|Currency|currency|CAD).{80}", t):
    log("  ..." + m.group(0).replace("\n", " "))
    if len(lines) > 400:
        break
(out / "probe_sxxr.txt").write_text("\n".join(lines), encoding="utf-8")
