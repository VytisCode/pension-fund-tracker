"""Patikra (2026-12-22): kokiai DATAI Swedbank II pakopos fondo puslapis rodo „Fondo dydis (data)“ ir GAV. Nieko neįrašo į data/."""
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
import pillar3  # noqa: E402
from sources.swedbank_pensions import SwedBankPerformanceScraper  # noqa: E402

pw, browser, page = pillar3.browser_page()
out = {"ts": datetime.now(timezone.utc).isoformat(), "funds": []}
s = SwedBankPerformanceScraper()
try:
    page.goto(s.get_url(), wait_until="networkidle", timeout=90000)
    s.dismiss_cookie_modal(page)
    page.wait_for_selector("tbody tr", timeout=60000)
    n = len(page.query_selector_all("tbody tr"))
    out["list"] = [" | ".join(tr.inner_text().split()) for tr in page.query_selector_all("tbody tr")]
    for i in range(n):
        try:
            page.wait_for_selector("tbody tr", timeout=60000)
            page.query_selector_all("tbody tr")[i].query_selector("a").click(force=True, timeout=15000)
            page.wait_for_url("**/details", timeout=30000)
            page.wait_for_load_state("networkidle", timeout=30000)
            body = page.inner_text("body")
            out["funds"].append({"name": out["list"][i][:60], "size": re.findall(r"Fondo\s+dydis[^\n]*\n?[^\n]*", body)[:3], "gav": re.findall(r"GAV[^\n]*\n?[^\n]*", body)[:3]})
        except Exception as exc:  # noqa: BLE001
            out["funds"].append({"i": i, "err": str(exc)[:200]})
        page.goto(s.get_url(), wait_until="networkidle", timeout=90000)
finally:
    browser.close()
    pw.stop()
d = ROOT / "probe_out"
d.mkdir(exist_ok=True)
(d / "swedbank2.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
print(json.dumps(out, ensure_ascii=False, indent=1))
