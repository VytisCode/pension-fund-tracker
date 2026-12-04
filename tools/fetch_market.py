#!/usr/bin/env python3
"""Naujienlaiškio rinkų indeksai (savininkas 2026-12-04): kasdien → data/market_indexes.csv (date, ticker, value, source).

Šaltiniai (nemokami, vieši):
- Solactive (solactive.com/index/<ISIN>/): puslapio Astro veiksmai POST /_actions/getDayHistoryChartData/
  {isin, indexCreatingTimeStamp: 0, dayDate: dabar ms} – visa dienos istorija; atsakymas „devalue“ formatu.
  Laiko žyma = vidurnaktis Europe/Berlin. SOLEBLS Solactive skelbia Kanados doleriais (CAD) – savininkas 2026-12-04;
  eurais perskaičiuojama naudojant ECB EUR/CAD (EURCAD) – tai daro svetainės generatorius, CSV lieka kaip šaltinyje.
- CNBC (ts-api.cnbc.com, tas pats kaip indexes.py S&P 500): NASDAQ-100, Russell 2000, STOXX Europe 600 (kainų indeksai; SXXGR – STOXX Europe 600 Gross Return EUR, su dividendais – laiške naudojamas šis: 2026-10 MTD +1,98 kaip laiške),
  iShares SNAW ir AYEM ETF (Xetra, EUR), S&P 500 kainų indeksas (USD).
- ECB: EUR/USD ir EUR/CAD kursai.

Ketvirčio pabaigoje (kovo, birželio, rugsėjo, gruodžio paskutinės 3 kalendorinės dienos) įrašoma ir Solactive indeksų sudėtis
(getIndexMembers {isin}) → data/index_members/<YYYY-MM>/<TICKER>.csv (as_of, isin, name, weight %, coupon, maturity, bbg) –
fondų „active share“ skaičiavimui. Tą mėnesį vėlesnis paleidimas perrašo tą patį failą (lieka arčiausia ketvirčio pabaigos).
  python tools/fetch_market.py              – atnaujina istoriją (ir sudėtį, jei ketvirčio pabaiga)
  python tools/fetch_market.py --members    – sudėtį įrašo dabar pat (einamojo mėnesio aplanke)
Istorija tik papildoma: esama (data, tikeris) reikšmė niekada nekeičiama.
"""
import csv
import io
import json
import sys
import time
import urllib.request
from datetime import date, datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parent.parent
STORE = ROOT / "data" / "market_indexes.csv"
MEMBERS = ROOT / "data" / "index_members"
UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"}
BERLIN = ZoneInfo("Europe/Berlin")

# tikeris (Bloomberg) → ISIN; pavadinimai ir valiutos – site/newsletter.js
SOLACTIVE = {"SOLEUSOV": "DE000SLA44D6", "SOLEUSRC": "DE000SLA7S63", "SOLEUHYC": "DE000SLA2W47",
             "SOLEBLS": "DE000SLA8QH7", "SESGGMN": "DE000SLA7XH5", "SCTBGMN": "DE000SL0E3B1"}
CNBC = {"NDX": ".NDX", "RTY": ".RUT", "SXXP": ".STOXX", "SXXGR": ".SXXGR", "SPX": ".SPX", "SNAW": "SNAW-DE", "AYEM": "AYEM-DE"}
ECB = {"EURUSD": "USD", "EURCAD": "CAD"}
CNBC_URL = "https://ts-api.cnbc.com/harmony/app/bars/{s}/1D/{a}000000/{b}000000/adjusted/EST5EDT.json"
ECB_URL = "https://data-api.ecb.europa.eu/service/data/EXR/D.{c}.EUR.SP00.A?format=csvdata&startPeriod={start}"


def _open(url, data=None, hdr=None, timeout=60):
    req = urllib.request.Request(url, data=data, headers={**UA, **(hdr or {})}, method="POST" if data is not None else "GET")
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def devalue(raw):
    """Astro/devalue „flatten“ formatas: masyvas, kurio [0] – šaknis, skaičiai – nuorodos į kitus elementus."""
    a = json.loads(raw)
    memo = {}

    def h(i):
        if not isinstance(i, int) or i < 0:
            return None
        if i in memo:
            return memo[i]
        v = a[i]
        if isinstance(v, list):
            r = v[1] if v and isinstance(v[0], str) else [h(j) for j in v]
        elif isinstance(v, dict):
            r = {k: h(j) for k, j in v.items()}
        else:
            r = v
        memo[i] = r
        return r
    return h(0)


def solactive_action(name, body, isin):
    hdr = {"Content-Type": "application/json", "Accept": "application/json", "Origin": "https://www.solactive.com",
           "Referer": f"https://www.solactive.com/index/{isin}/"}
    return devalue(_open(f"https://www.solactive.com/_actions/{name}/", json.dumps(body).encode(), hdr, 90))


def solactive_history(isin):
    rows = solactive_action("getDayHistoryChartData", {"isin": isin, "indexCreatingTimeStamp": 0,
                                                       "dayDate": int(time.time() * 1000)}, isin) or []
    out = {}
    for r in rows:
        d = datetime.fromtimestamp(r["timestamp"] / 1000, BERLIN).date().isoformat()
        v = float(r["value"])
        if v > 0:
            out[d] = v
    return out


def cnbc(sym, start):
    raw = _open(CNBC_URL.format(s=sym, a=start.strftime("%Y%m%d"), b=(date.today() + timedelta(days=1)).strftime("%Y%m%d")),
                hdr={"Accept": "application/json", "Referer": "https://www.cnbc.com/"}, timeout=40)
    out = {}
    for b in (json.loads(raw).get("barData") or {}).get("priceBars") or []:
        t, c = str(b.get("tradeTime", "")), b.get("close")
        try:
            v = float(str(c).replace(",", ""))
        except (TypeError, ValueError):
            continue
        if len(t) >= 8 and v > 0:
            out[f"{t[:4]}-{t[4:6]}-{t[6:8]}"] = v
    return out


def ecb(cur, start):
    raw = _open(ECB_URL.format(c=cur, start=start.isoformat()))
    return {r["TIME_PERIOD"]: float(r["OBS_VALUE"]) for r in csv.DictReader(io.StringIO(raw.decode("utf-8"))) if r.get("OBS_VALUE")}


def load():
    data = {}
    if STORE.exists():
        for r in csv.DictReader(STORE.open(encoding="utf-8")):
            data[(r["date"], r["ticker"])] = r
    return data


def save(data):
    rows = sorted(data.values(), key=lambda r: (r["ticker"], r["date"]))
    with STORE.open("w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=["date", "ticker", "value", "source"])
        w.writeheader()
        w.writerows(rows)


def merge(data, ticker, series, source):
    last = sorted((d, float(r["value"])) for (d, t), r in data.items() if t == ticker)
    prev = dict(last)
    new = 0
    for d in sorted(series):
        if (d, ticker) in data:
            continue
        v = series[d]
        # neįtikėtinas šuolis (> 25 % per dieną nuo artimiausios ankstesnės reikšmės) – atmetamas
        before = [x for x in prev if x < d]
        if before and abs(v / prev[max(before)] - 1) > 0.25:
            print(f"  {ticker} {d}: atmesta {v} (šuolis nuo {prev[max(before)]})")
            continue
        data[(d, ticker)] = {"date": d, "ticker": ticker, "value": f"{v:.6g}" if v < 1e5 else f"{v:.2f}", "source": source}
        prev[d] = v
        new += 1
    return new


def members(ticker, isin, today):
    res = solactive_action("getIndexMembers", {"isin": isin}, isin) or {}
    rows = res.get("data") or []
    if not rows:
        raise RuntimeError(f"{ticker}: sudėtis tuščia")
    tot = sum(float(r.get("weighting") or 0) for r in rows)
    folder = MEMBERS / today.strftime("%Y-%m")
    folder.mkdir(parents=True, exist_ok=True)
    with (folder / f"{ticker}.csv").open("w", encoding="utf-8", newline="") as f:
        w = csv.writer(f)
        w.writerow(["as_of", "isin", "name", "weight", "coupon", "maturity", "bbg"])
        for r in sorted(rows, key=lambda r: -float(r.get("weighting") or 0)):
            mat = r.get("maturity")
            mat = datetime.fromtimestamp(mat / 1000, BERLIN).date().isoformat() if isinstance(mat, (int, float)) else ""
            w.writerow([today.isoformat(), r.get("isin", ""), r.get("name", ""), f"{float(r.get('weighting') or 0):.6f}",
                        r.get("couponValue", ""), mat, r.get("bloombergTicker", "")])
    print(f"  {ticker}: sudėtis {len(rows)} pozicijų, svorių suma {tot:.2f} % → {folder.name}/{ticker}.csv"
          + (" (atsarginė Solactive sudėtis)" if res.get("isFallback") else ""))


def main(argv):
    data = load()
    have = {t for (_, t) in data}
    errs = []
    for t, isin in SOLACTIVE.items():
        try:
            n = merge(data, t, solactive_history(isin), "Solactive")
            print(f"{t}: +{n}")
        except Exception as e:  # noqa: BLE001
            errs.append(f"{t}: {e.__class__.__name__} {str(e)[:80]}")
    for t, sym in CNBC.items():
        try:
            start = date(2015, 1, 1) if t not in have else date.today() - timedelta(days=40)
            n = merge(data, t, cnbc(sym, start), "CNBC")
            print(f"{t}: +{n}")
        except Exception as e:  # noqa: BLE001
            errs.append(f"{t}: {e.__class__.__name__} {str(e)[:80]}")
    for t, cur in ECB.items():
        try:
            start = date(2009, 1, 1) if t not in have else date.today() - timedelta(days=40)
            n = merge(data, t, ecb(cur, start), "ECB")
            print(f"{t}: +{n}")
        except Exception as e:  # noqa: BLE001
            errs.append(f"{t}: {e.__class__.__name__} {str(e)[:80]}")
    save(data)
    today = date.today()
    nxt = today + timedelta(days=3)
    # IŠJUNGTA 2026-12-04: Solactive „Index Components Disclaimer“ draudžia sudėties duomenis rinkti robotais ir platinti be
    # rašytinio Solactive sutikimo (repo ir svetainė – vieši). Sudėtis gali būti naudojama tik gavus licenciją / iš SEB.
    if False and ("--members" in argv or (today.month in (3, 6, 9, 12) and nxt.month != today.month)):
        for t, isin in SOLACTIVE.items():
            try:
                members(t, isin, today)
            except Exception as e:  # noqa: BLE001
                errs.append(f"{t} sudėtis: {e.__class__.__name__} {str(e)[:80]}")
    if errs:
        print("nepavyko: " + "; ".join(errs))


if __name__ == "__main__":
    main(sys.argv[1:])
