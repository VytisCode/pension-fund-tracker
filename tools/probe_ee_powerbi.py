"""Vienkartinė patikra: Estijos Rahandusministeerium pensijų statistikos Power BI ataskaita.

Atidaro viešą ataskaitą (app.powerbi.com/view?r=...), pereina visus puslapius ir išsaugo:
  probe_out/pages.txt          – kiekvieno puslapio matomas tekstas
  probe_out/p<NN>.png          – kiekvieno puslapio vaizdas
  probe_out/resp_<NN>_<kas>.json – Power BI API atsakymai (modelis, schema, užklausos ir jų duomenys)
  probe_out/requests.jsonl     – querydata užklausų turinys (ar galima kartoti be naršyklės)
Nieko neįrašo į data/ ir nekeičia svetainės. Paleidžiama per probe_pillar3.yml (script=probe_ee_powerbi.py).
"""
import json
import os
import time

from playwright.sync_api import sync_playwright

KEY = "eyJrIjoiYzZkNzQwYjAtMzE2YS00ZWNiLWFlMmEtNTg4YWExZWI5Y2MwIiwidCI6IjhmZTA5OGQyLTQyOGQtNGJkNC05ODAzLTcxOTVmZTk2ZjBlMiIsImMiOjl9"
URL = "https://app.powerbi.com/view?r=" + KEY
OUT = "probe_out"
os.makedirs(OUT, exist_ok=True)

n = {"i": 0}
reqlog = open(os.path.join(OUT, "requests.jsonl"), "w", encoding="utf-8")


def on_response(resp):
    u = resp.url
    if "/public/" not in u and "routing" not in u:
        return
    n["i"] += 1
    kind = u.split("?")[0].rstrip("/").split("/")[-1][:40]
    try:
        body = resp.body()
    except Exception as e:  # noqa: BLE001
        body = str(e).encode()
    with open(os.path.join(OUT, f"resp_{n['i']:03d}_{kind}.json"), "wb") as f:
        f.write(body)
    try:
        req = resp.request
        reqlog.write(json.dumps({"i": n["i"], "url": u, "method": req.method,
                                 "headers": {k: v for k, v in req.headers.items() if k.lower().startswith("x-")},
                                 "post": req.post_data, "status": resp.status}, ensure_ascii=False) + "\n")
        reqlog.flush()
    except Exception:  # noqa: BLE001
        pass


NEXT = ['button[aria-label="Next Page"]', 'button[title="Next Page"]', '[aria-label*="Next"]',
        '.pbi-glyph-chevronrightmedium', 'button.navigation-wrapper >> nth=1']

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1600, "height": 1000})
    pg.on("response", on_response)
    pg.goto(URL, wait_until="networkidle", timeout=120000)
    time.sleep(12)
    texts = []
    for i in range(1, 17):
        time.sleep(6)
        try:
            t = pg.inner_text("body", timeout=20000)
        except Exception as e:  # noqa: BLE001
            t = f"ERR {e}"
        texts.append(f"===== PAGE {i} =====\n{t}\n")
        pg.screenshot(path=os.path.join(OUT, f"p{i:02d}.png"))
        moved = False
        for s in NEXT:
            try:
                el = pg.locator(s).first
                if el.count() and el.is_enabled():
                    el.click(timeout=5000)
                    moved = True
                    break
            except Exception:  # noqa: BLE001
                continue
        if not moved:
            texts.append("(no next button)\n")
            break
    with open(os.path.join(OUT, "pages.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(texts))
    b.close()
print("responses:", n["i"])
