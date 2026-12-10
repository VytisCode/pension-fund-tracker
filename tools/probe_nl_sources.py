#!/usr/bin/env python3
"""Patikra (2026-12-04, naujienlaiškis): parsisiunčia data/nl_text/*.json šaltinių puslapius ir išsaugo jų tekstą
(probe_out/nl_src_<nr>.txt), kad citatos būtų pilni sakiniai su skaičiumi. Rezultatas – šaka probe-results."""
import html, json, pathlib, re, urllib.request

UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36",
      "Accept-Language": "lt,en;q=0.8"}
out = pathlib.Path("probe_out"); out.mkdir(exist_ok=True)
log = []


def text(b):
    t = b.decode("utf-8", "replace")
    t = re.sub(r"(?is)<(script|style|noscript|svg)\b.*?</\1>", " ", t)
    t = re.sub(r"(?i)<br\s*/?>|</(p|div|li|h[1-6]|tr|section|article)>", "\n", t)
    t = html.unescape(re.sub(r"<[^>]+>", " ", t))
    return "\n".join(x for x in (re.sub(r"[ \t\xa0]+", " ", l).strip() for l in t.splitlines()) if x)


for f in sorted(pathlib.Path("data/nl_text").glob("*.json")) + sorted(pathlib.Path("data/nlq_text").glob("*.json")):   # + ketvirtinis komentaras (2026-12-10)
    d = json.loads(f.read_text(encoding="utf-8"))
    for i, s in enumerate(d.get("sources", []), 1):
        u = s.get("url")
        if not u:
            continue
        try:
            with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60) as r:
                t = text(r.read())
            (out / f"nl_src_{f.stem}_{i}.txt").write_text(u + "\n\n" + t, encoding="utf-8")
            log.append(f"OK {f.stem} {i} {len(t)} {u}")
        except Exception as e:  # noqa: BLE001
            log.append(f"-- {f.stem} {i} {e} {u}")
(out / "probe_nl_sources.txt").write_text("\n".join(log), encoding="utf-8")
print("\n".join(log))
