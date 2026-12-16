"""Estijos finansų ministerijos (Rahandusministeerium) pensijų statistika iš viešos Power BI ataskaitos.

Ataskaita metinė („kõik andmed on seisuga 31.12.<metai>“). Tai vienintelis mūsų šaltinis su TIKRAIS EE pinigų srautais:
II/III pakopos įmokos pagal rūšį, išmokos, fondų keitimas kiekvienam fondui, ankstesnis atsiėmimas, mokesčiai, dalyviai.

  python tools/fetch_ee_mof.py            # parsiunčia, jei ataskaitoje yra naujų metų
  python tools/fetch_ee_mof.py --decode F # (tik testui) iškoduoja išsaugotą querydata atsakymą

Rezultatas: data/ee_mof/<YYYY>/<lentelė>.csv (YYYY = ataskaitos duomenų metai). Jau esamas metų aplankas
NIEKADA neperrašomas (CLAUDE.md 6 taisyklė) – nauji metai = naujas aplankas. Imamos TIK suvestinės lentelės;
asmenų lygio lentelė (RM_STATISTIKA_*) neliečiama.

Kaip veikia: viešas Power BI „publish to web“ API priima semantinę užklausą su vienu antraštės raktu
(X-PowerBI-ResourceKey) – naršyklės nereikia. Iš sandbox powerbi adresai užblokuoti, todėl paleidžiama GitHub Actions.
Ministerija kasmet gali paskelbti ataskaitą nauja nuoroda – tada pakeisti REPORT_URL (žr. sources_list.py ee_mof).
"""
import base64
import gzip
import csv
import json
import os
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = Path(os.getenv("EE_MOF_OUT") or ROOT / "data" / "ee_mof")   # EE_MOF_OUT – tik bandomajam paleidimui
REPORT_URL = ("https://app.powerbi.com/view?r=eyJrIjoiYzZkNzQwYjAtMzE2YS00ZWNiLWFlMmEtNTg4YWExZWI5Y2MwIiwidCI6IjhmZTA5OGQy"
              "LTQyOGQtNGJkNC05ODAzLTcxOTVmZTk2ZjBlMiIsImMiOjl9")
# Power BI lentelė -> mūsų failo vardas (tik suvestinės)
TABLES = {
    "Sissemaksed": "contributions",            # Aasta, Sammas, Liik, Inimeste arv, Summa
    "väljamaksedaastad": "payouts",             # Aasta, Sammas, Liik, Summa, Inimeste arv
    "EelarvesissemaksedPBI": "volume_net",      # Aasta, Sammas, Sissemaksedsum, Mahtsum (+ I pakopos biudžetas)
    "VahetaminePBI": "switch_fund",             # Aasta, Fondivalitseja, Fond, Sisse, Välja, Tootlus
    "VahetaminekoondPBI": "switch_total",       # Aasta, Liik, Inimeste arv, Osakaal liitunutuest
    "RAVAfondPBI": "early_fund",                # Fondivalitseja, Fond, Aasta, Maht, Osakaal
    "FONDIDE_LOIKES_PBI": "funds",              # Aasta, Sammas, Fondivalitseja, Fond, Maht, mokesčiai, grąža
    "LiitunudPBI": "members",                   # Aasta, SAMMAS, Sugu, Liik, Liitunute arv
    "TASissemaksedPBI": "employer_iii",         # Aasta, Töötajate arv, Tööandjate arv, Sissemakse summa
    "Maksemäär(18-60)": "contrib_rate",         # Sammas, Aasta, Maksemäär, Inimeste arv
    "PariminePBI": "inheritance",
    "InvesteeringudPBI": "investments",         # Aasta, Sammas, Instrument, Maht
    "Pensionäridaastad": "pensioners",
    "Tootlus": "returns_avg",
}

# Ankstesnis atsiėmimas (2021 m. reforma) – ataskaitos puslapio „Väljamaksed enne pensioniiga“ grafikai. Lentelė RM_STATISTIKA_* yra
# asmenų lygio, todėl iš jos imamos TIK SUVESTINĖS (skaičius / vidurkis / suma pagal grupę) – tos pačios, kurias rodo viešas puslapis.
# (failas, grupavimo stulpeliai, [(funkcija, stulpelis, vardas)], filtrai). Funkcijos: 0 suma, 1 vidurkis, 5 ne tuščių skaičius.
AGGS = [
    ("early_year", ["Aastad", "Sugu"], [(5, "Sugu", "Inimeste arv"), (0, "Rava+saldo", "Summa"), (1, "Rava+saldo", "Keskmine")], [("notnull", "Aastad")]),
    ("early_amount", ["rahavahemik", "Aastad"], [(5, "Sugu", "Inimeste arv")], [("notnull", "Aastad")]),
    ("early_birth", ["SA", "Aastad"], [(5, "Sugu", "Inimeste arv"), (1, "Rava+saldo", "Keskmine")], [("notnull", "Aastad")]),
    ("early_fund2", ["Valitseja", "fond", "Aastad"], [(5, "Sugu", "Inimeste arv")], [("notnull", "Aastad"), ("notnull", "Valitseja")]),
]


def _where(conds):
    col = lambda c: {"Column": {"Expression": {"SourceRef": {"Source": "t"}}, "Property": c}}
    out = []
    for kind, c in conds:
        if kind == "notnull":
            out.append({"Condition": {"Not": {"Expression": {"In": {"Expressions": [col(c)], "Values": [[{"Literal": {"Value": "null"}}]]}}}}})
    return out


def _get(url, key, body=None):
    req = urllib.request.Request(url, data=json.dumps(body).encode() if body is not None else None,
                                 headers={"X-PowerBI-ResourceKey": key, "Content-Type": "application/json",
                                          "User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=60) as r:
        b = r.read()
    if b[:2] == b"\x1f\x8b":   # atsakymas suspaustas gzip
        b = gzip.decompress(b)
    return json.loads(b.decode("utf-8-sig"))


def report_ids():
    tok = REPORT_URL.split("r=")[1]
    d = json.loads(base64.b64decode(tok + "=" * (-len(tok) % 4)))
    return d["k"], d["t"]


def api_host(tenant):
    """Power BI klasterio adresas (routing). Atsarginis – tas, kurį naudojo naršyklė 2026-12-16."""
    try:
        req = urllib.request.Request(f"https://api.powerbi.com/public/routing/cluster/{tenant}", headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=30) as x:
            r = json.loads(x.read())
        u = r["FixedClusterUri"].rstrip("/")
        return u.replace("-redirect.", "-api.").replace("https://wabi-", "https://wabi-")
    except Exception as e:  # noqa: BLE001
        print(f"routing nepavyko ({e}) – naudoju žinomą adresą")
        return "https://wabi-west-europe-f-primary-api.analysis.windows.net"


def decode_dsr(res):
    """Power BI DSR -> (stulpeliai, eilutės). Palaiko R (kartojasi), Ø (tuščia) bitų kaukes ir ValueDicts."""
    dsr = res["result"]["data"]["dsr"]
    ds = dsr["DS"][0]
    dicts = ds.get("ValueDicts", {})
    rows_in = ds["PH"][0].get("DM0", [])
    schema, out, prev = None, [], None
    for row in rows_in:
        if "S" in row:
            schema = row["S"]
            prev = [None] * len(schema)
        vals, ci = [], 0
        c = row.get("C", [])
        rep, nul = row.get("R", 0), row.get("Ø", 0)
        for i, col in enumerate(schema):
            if rep >> i & 1:
                v = prev[i]
            elif nul >> i & 1:
                v = None
            else:
                v = c[ci]
                ci += 1
                if "DN" in col and isinstance(v, int):
                    v = dicts[col["DN"]][v]
            vals.append(v)
        prev = vals
        out.append(vals)
    return schema, out


def query_table(host, key, model, entity, cols, aggs=(), where=()):
    sel = [{"Column": {"Expression": {"SourceRef": {"Source": "t"}}, "Property": c}, "Name": f"t.{c}"} for c in cols]
    sel += [{"Aggregation": {"Expression": {"Column": {"Expression": {"SourceRef": {"Source": "t"}}, "Property": c}}, "Function": f}, "Name": f"agg{i}"}
            for i, (f, c, _) in enumerate(aggs)]
    q = {"Version": 2, "From": [{"Name": "t", "Entity": entity, "Type": 0}], "Select": sel}
    if where:
        q["Where"] = _where(where)
    cmd = {"SemanticQueryDataShapeCommand": {"Query": q, "Binding": {
        "Primary": {"Groupings": [{"Projections": list(range(len(sel)))}]},
        "DataReduction": {"DataVolume": 4, "Primary": {"Window": {"Count": 30000}}}, "Version": 1},
        "ExecutionMetricsKind": 1}}
    body = {"version": "1.0.0", "queries": [{"Query": {"Commands": [cmd]}, "QueryId": "",
            "ApplicationContext": {"DatasetId": model["dbName"], "Sources": [{"ReportId": model["report"]}]}}],
            "cancelQueries": [], "modelId": model["id"]}
    r = _get(f"{host}/public/reports/querydata?synchronous=true", key, body)
    res = r["results"][0]
    if "error" in json.dumps(res)[:3000].lower() and "dsr" not in json.dumps(res):
        raise RuntimeError(f"{entity}: {json.dumps(res)[:300]}")
    _, rows = decode_dsr(res)
    return rows


def main():
    key, tenant = report_ids()
    host = api_host(tenant)
    me = _get(f"{host}/public/reports/{key}/modelsAndExploration?preferReadOnlySession=true", key)
    m = me["models"][0]
    model = {"id": m["id"], "dbName": m["dbName"], "report": me["exploration"]["report"]["objectId"]}
    sch = _get(f"{host}/public/reports/conceptualschema", key, {"modelIds": [m["id"]], "userPreferredLocale": "et-EE"})
    ents = {e["Name"]: [p["Name"] for p in e["Properties"] if "Column" in p and not p["Name"].startswith("Column")]
            for s in sch["schemas"] for e in s["schema"]["Entities"]}
    data = {}
    for ent, name in TABLES.items():
        if ent not in ents:
            print(f"klaida: lentelės {ent} ataskaitoje nebėra (pasikeitė modelis?)")
            continue
        cols = ents[ent]
        rows = query_table(host, key, model, ent, cols)
        data[name] = (cols, rows)
        print(f"{ent} -> {name}: {len(rows)} eil.")
    pers = next((e for e in ents if e.startswith("RM_STATISTIKA")), None)
    for name, cols, aggs, where in AGGS:
        if not pers or any(c not in ents[pers] for c in cols):
            print(f"klaida: {name} – asmenų lentelė ar stulpeliai pasikeitė ({pers})")
            continue
        try:
            rows = query_table(host, key, model, pers, cols, aggs, where)
        except Exception as e:  # noqa: BLE001
            print(f"klaida: {name}: {e}")
            continue
        data[name] = (cols + [a[2] for a in aggs], rows)
        print(f"{pers} -> {name}: {len(rows)} eil.")
    years = [r[0] for r in data.get("contributions", ([], []))[1] if isinstance(r[0], int)]
    if not years:
        print("nepavyko: neradau duomenų metų (Sissemaksed.Aasta)")
        return 1
    yr = max(years)
    d = OUT / str(yr)
    new = d.exists()
    d.mkdir(parents=True, exist_ok=True)
    for name, (cols, rows) in data.items():
        if (d / f"{name}.csv").exists():      # jau esamas failas niekada neperrašomas – tik papildomos naujos lentelės
            continue
        print(f"naujas failas: {d.name}/{name}.csv")
        with open(d / f"{name}.csv", "w", newline="", encoding="utf-8") as f:
            w = csv.writer(f)
            w.writerow(cols)
            w.writerows(rows)
    if new:
        print(f"{yr} m. aplankas jau buvo – papildyti tik trūkstami failai")
        return 0
    (d / "source.json").write_text(json.dumps({"url": REPORT_URL, "model": m.get("displayName"), "year": yr,
                                               "publisher": "Rahandusministeerium"}, ensure_ascii=False, indent=1))
    print(f"įrašyta {d} ({len(data)} lentelės)")
    return 0


if __name__ == "__main__":
    if len(sys.argv) > 2 and sys.argv[1] == "--decode":
        r = json.load(open(sys.argv[2], encoding="utf-8"))
        for res in r["results"]:
            s, rows = decode_dsr(res)
            print([c["N"] for c in s], rows[:8], len(rows))
        sys.exit(0)
    sys.exit(main())
