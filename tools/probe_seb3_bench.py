#!/usr/bin/env python3
"""Patikra (2026-12-04, active share): SEB III pakopos fondų lyginamųjų indeksų sudėtis (Solactive indeksų svoriai).
Išsaugo puslapio HTML/tekstą ir rastus PDF/XLSX – probe_out/ (šaka probe-results)."""
import html, pathlib, re, urllib.request

UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36", "Accept-Language": "lt"}
URL = "https://www.seb.lt/privatiems/taupymas-ir-investavimas/pensija/iii-pakopos-pensiju-fondu-lyginamieji-indeksai"
out = pathlib.Path("probe_out"); out.mkdir(exist_ok=True)
log = []


def get(u):
    with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60) as r:
        return r.read()


def text(b):
    t = b.decode("utf-8", "replace")
    t = re.sub(r"(?is)<(script|style|noscript|svg)\b.*?</\1>", " ", t)
    t = re.sub(r"(?i)<br\s*/?>|</(p|div|li|h[1-6]|tr|section|article)>", "\n", t)
    t = re.sub(r"(?i)</t[dh]>", " | ", t)
    t = html.unescape(re.sub(r"<[^>]+>", " ", t))
    return "\n".join(x for x in (re.sub(r"[ \t\xa0]+", " ", l).strip() for l in t.splitlines()) if x)


b = get(URL)
(out / "seb3_bench.html").write_bytes(b)
(out / "seb3_bench.txt").write_text(text(b), encoding="utf-8")
log.append(f"page {len(b)}")
for u in sorted(set(re.findall(rb'(?:https?://[^"\'\s>]+|/sites/[^"\'\s>]+)\.(?:pdf|xlsx?)', b, re.I))):
    u = u.decode()
    if u.startswith("/"):
        u = "https://www.seb.lt" + u
    try:
        d = get(u); (out / u.rsplit("/", 1)[1]).write_bytes(d); log.append(f"OK {len(d)} {u}")
    except Exception as e:  # noqa: BLE001
        log.append(f"-- {e} {u}")
(out / "probe_seb3_bench.txt").write_text("\n".join(log), encoding="utf-8")
print("\n".join(log))
