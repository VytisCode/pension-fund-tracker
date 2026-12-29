"""Patikra (2026-12-29): ar e.seb.lt atsidaro iš GitHub serverių – tiesiogiai ir per esamą Luminor proxy.
Nieko neįrašo į data/. Paleidžiama probe_pillar3.yml (script=probe_seb_access.py)."""
import os
import re
import socket
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
sys.path.insert(0, str(ROOT / "sources"))
import fund_links  # noqa: E402
from luminor_pensions import LuminorPensionsScraper  # noqa: E402

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
OUT = ROOT / "probe_out"
OUT.mkdir(exist_ok=True)
lines = []


def log(*a):
    s = " ".join(str(x) for x in a)
    print(s, flush=True)
    lines.append(s)


try:
    log("DNS", sorted({i[4][0] for i in socket.getaddrinfo("e.seb.lt", 443)}))
except OSError as e:
    log("DNS klaida", e)
s = LuminorPensionsScraper()
srv, usr, pwd = s.resolve_playwright_proxy_server(), s.resolve_proxy_username(), s.resolve_proxy_password()


def curl(tag, url, extra):
    f = OUT / "body.tmp"
    r = subprocess.run(["curl", "-sS", "-L", "-m", "45", "--connect-timeout", "20", "-A", UA, "-o", str(f), "-w",
                        "http=%{http_code} connect=%{time_connect} tls=%{time_appconnect} total=%{time_total} size=%{size_download}",
                        *extra, url], capture_output=True, text=True)
    body = f.read_bytes().decode("utf-8", "replace") if f.exists() else ""
    f.unlink(missing_ok=True)
    err = r.stderr.strip()[:200]
    for secret in (usr, pwd, srv):
        if secret:
            err = err.replace(secret, "***")
    log(tag, "rc", r.returncode, r.stdout, err)
    text = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", body))
    log("  fondai:", re.findall(r"SEB pensija [\d\-+]+.{0,60}", text)[:3] or text[:200])


curl("tiesiogiai", fund_links.SEB_II, [])
curl("tiesiogiai www.seb.lt", "https://www.seb.lt/", [])
if srv:
    curl("per proxy", fund_links.SEB_II, ["-x", srv] + (["-U", f"{usr}:{pwd}"] if usr else []))
else:
    log("proxy nenustatytas")
(OUT / "seb_access.txt").write_text("\n".join(lines), encoding="utf-8")

# Visas kelias, kaip rinkime ir 16:30 patikroje (tik skaitymas)
sys.path.insert(0, str(ROOT / "tools"))
import pillar3  # noqa: E402
import seb_alert  # noqa: E402
import fetch_seb_bench  # noqa: E402
for name, fn in (("16:30 patikra", lambda: seb_alert.read_page()),
                 ("III pakopa", lambda: [(r["date"], r["fund"], r["unit_value"]) for r in pillar3.fetch_seb()][-4:])):
    try:
        log(name, fn())
    except Exception as e:  # noqa: BLE001
        log(name, "KLAIDA", type(e).__name__)
r = subprocess.run([sys.executable, "sources/seb_pensions.py"], cwd=ROOT, capture_output=True, text=True, timeout=400)
log("II pakopa rc", r.returncode, r.stdout[-900:])
(OUT / "seb_access.txt").write_text("\n".join(lines), encoding="utf-8")
