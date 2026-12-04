#!/usr/bin/env python3
"""Patikra (2026-12-04, naujienlaiškis): SEB II pakopos fondų strategijų aprašymų PDF (lentelė „11. … turto klasių proporcijos“ –
neutralūs svoriai pagal metus). Ieško PDF nuorodų fondų puslapiuose ir bando žinomą adreso šabloną; PDF ir tekstas – probe_out/
(šaka probe-results)."""
import pathlib, re, subprocess, urllib.request, urllib.error

UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"}
out = pathlib.Path("probe_out"); out.mkdir(exist_ok=True)
lines = []
BASE = "https://e.seb.lt/web/ipank.p"
FUNDS = {"1961-67": "FOVIS61XXXXX", "1968-74": "FOVIS68XXXXX", "1975-81": "FOVIS75XXXXX", "1982-88": "FOVIS82XXXXX",
         "1989-95": "FOVIS89XXXXX", "1996-02": "FOVIS96XXXXX", "2003-09": "FOVIS09XXXXX", "turto": "FOVIS516XXXX"}


def log(s):
    print(s); lines.append(str(s))


def get(u):
    try:
        with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60) as f:
            return f.status, f.read()
    except urllib.error.HTTPError as e:
        return e.code, b""
    except Exception as e:  # noqa: BLE001
        return 0, str(e).encode()


links = set()
st, b = get(f"{BASE}?sesskey=&act=VPFOND&filterCode=P&lang=lit&frnam=X&unetmenuhigh=")
log(f"list: {st} {len(b)}")
links |= set(re.findall(rb'https?://[^"\'\s>]+\.pdf', b))
for g, isin in FUNDS.items():
    st, b = get(f"{BASE}?sesskey=&lang=LIT&act=FUND_DETAILS&isin={isin}&frnam=X&unetmenuhigh=")
    found = set(re.findall(rb'https?://[^"\'\s>]+\.pdf', b)) | set(re.findall(rb'/sites/default/files/[^"\'\s>]+\.pdf', b))
    log(f"{g}: {st} {len(b)} pdf={sorted(x.decode() for x in found)}")
    links |= found
# šablonas
for y in ("2026", "2025", "2024"):
    for g in ("1961-67", "1968-74", "1975-81", "1982-88", "1989-95", "1996-02", "1996-2002", "2003-09", "2003-2009", "turto-issaugojimo", "turto_issaugojimo", "TIF"):
        links.add(f"https://www.seb.lt/sites/default/files/invest_reviews/{y}_strategijos-aprasymas_{g}.pdf".encode())
for u in sorted(links):
    u = u.decode()
    if u.startswith("/"):
        u = "https://www.seb.lt" + u
    if "strateg" not in u.lower() and "aprasym" not in u.lower():
        log(f"  praleista (ne strategija?): {u}")
        continue
    st, b = get(u)
    if st == 200 and b[:4] == b"%PDF":
        name = u.rsplit("/", 1)[1]
        (out / name).write_bytes(b)
        txt = out / (name[:-4] + ".txt")
        subprocess.run(["pdftotext", "-layout", str(out / name), str(txt)], check=False)
        log(f"OK {u} {len(b)}")
    else:
        log(f"-- {st} {u}")
(out / "probe_seb_strategy.txt").write_text("\n".join(lines), encoding="utf-8")
