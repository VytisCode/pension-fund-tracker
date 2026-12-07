"""Patikra: ar Swedbank III pakopos fondų puslapiuose skelbiamas „Fondo dydis“ (grynieji aktyvai), kaip II pakopoje.
Nieko neįrašo į data/; rezultatai – probe_out/ (paleidžiama per probe_pillar3.yml, script=probe_swedbank3_size.py)."""
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import fund_links  # noqa: E402
from playwright.sync_api import sync_playwright  # noqa: E402

OUT = Path("probe_out")
OUT.mkdir(exist_ok=True)
PAT = re.compile(r"Fondo\s+dydis\s*\(([^)]+)\):?\s*([0-9\s .,]+)\s*EUR", re.I)


def dismiss(page):
    for _ in range(3):
        for b in page.query_selector_all("ui-cookie-consent button"):
            try:
                b.click(force=True)
            except Exception:
                pass
        page.wait_for_timeout(300)


def main():
    res, log = [], []
    with sync_playwright() as pw:
        br = pw.chromium.launch()
        page = br.new_page()
        page.goto(fund_links.SWEDBANK_III, wait_until="networkidle", timeout=90000)
        page.wait_for_timeout(2000)
        dismiss(page)
        page.wait_for_selector("tbody tr", timeout=60000)
        names = []
        for tr in page.query_selector_all("tbody tr"):
            c = tr.query_selector_all("td")
            if len(c) >= 2:
                names.append(" ".join(c[1].inner_text().split()))
        log.append(f"rows: {names}")
        for i, name in enumerate(names):
            try:
                page.wait_for_selector("tbody tr", timeout=60000)
                tr = page.query_selector_all("tbody tr")[i]
                a = tr.query_selector("a")
                if not a:
                    log.append(f"{name}: no link")
                    continue
                a.click(force=True, timeout=15000)
                page.wait_for_url("**/details", timeout=30000)
                page.wait_for_load_state("networkidle", timeout=30000)
                body = page.inner_text("body")
                m = PAT.search(body)
                idx = body.lower().find("dydis")
                res.append({"fund": name, "url": page.url, "match": m.groups() if m else None,
                            "ctx": body[max(0, idx - 200): idx + 300] if idx >= 0 else body[:800]})
                page.go_back(timeout=30000)
                page.wait_for_load_state("networkidle", timeout=30000)
                dismiss(page)
            except Exception as e:  # noqa: BLE001
                log.append(f"{name}: ERR {str(e)[:200]}")
                page.goto(fund_links.SWEDBANK_III, wait_until="networkidle", timeout=90000)
                dismiss(page)
        br.close()
    (OUT / "swedbank3_size.json").write_text(json.dumps({"res": res, "log": log}, ensure_ascii=False, indent=1), encoding="utf-8")
    print(json.dumps({"res": res, "log": log}, ensure_ascii=False, indent=1)[:6000])


def via_pillar3():
    """Antra patikra: tikrasis rinkiklis pillar3.fetch_swedbank (vieneto vertės + grynieji aktyvai)."""
    import pillar3
    rows = pillar3.fetch_swedbank()
    txt = json.dumps({"rows": rows, "diag": pillar3.DIAG}, ensure_ascii=False, indent=1, default=str)
    (OUT / "swedbank3_fetch.json").write_text(txt, encoding="utf-8")
    print(txt[:6000])


if __name__ == "__main__":
    via_pillar3() if "fetch" in sys.argv[1:] else main()
