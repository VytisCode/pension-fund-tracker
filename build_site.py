#!/usr/bin/env python3
"""
Sugeneruoja statinę svetainę (docs/) iš data/nav_history.csv ir site/ failų (puslapiai + bendras kodas); duomenys – docs/data.js.
Paleidžiama po kiekvieno duomenų atnaujinimo (žr. .github/workflows/update.yml).
"""
import news_tags
import csv
import sys
import json
import re
import hashlib
import shutil
from datetime import date, datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

import riskfree

ROOT = Path(__file__).parent
DATA = ROOT / "data" / "nav_history.csv"
SITE = ROOT / "site"
DOCS = ROOT / "docs"

PROVIDERS = [  # fiksuota tvarka = fiksuota spalva (CSS --series-N)
    ("ALLIANZ", "Allianz"),
    ("ARTEA", "Artea"),
    ("GOINDEX", "Goindex"),
    ("LUMINOR", "Luminor"),
    ("SEB", "SEB"),
    ("SWEDBANK", "Swedbank"),
]
GROUPS = [
    ("2003-2009", "Gimę 2003–2009"),
    ("1996-2002", "Gimę 1996–2002"),
    ("1989-1995", "Gimę 1989–1995"),
    ("1982-1988", "Gimę 1982–1988"),
    ("1975-1981", "Gimę 1975–1981"),
    ("1968-1974", "Gimę 1968–1974"),
    ("1961-1967", "Gimę 1961–1967"),
    ("turto", "Turto išsaugojimo fondai"),
]


def group_of(fund: str):
    years = re.search(r"(\d{4})\s*[-–]\s*(\d{4})", fund)
    if years:
        return f"{years.group(1)}-{years.group(2)}"
    if "turto" in fund.lower():
        return "turto"
    return None


def day_number(iso: str) -> int:
    return (date.fromisoformat(iso) - date(1970, 1, 1)).days


def build_i18n() -> str:
    """LV/ET vertimų žodynas (site/i18n.tsv: en, lv, et) → docs/i18n_lv.js, docs/i18n_et.js; grąžina eilutę `var TR3V` (failų parašai)
    common.js pradžiai. Žodyną galima taisyti Excel'yje (TSV, UTF-8); tuščias langelis – rodoma angliškai."""
    rows, hv = {}, {}
    src = SITE / "i18n.tsv"
    lines = src.read_text(encoding="utf-8").splitlines() if src.exists() else []
    for ln in lines[1:]:
        c = ln.split("\t")
        if len(c) < 2 or not c[0].strip() or c[0].startswith("#"):
            continue
        for i, lg in ((1, "lv"), (2, "et")):
            if len(c) > i and c[i].strip():
                rows.setdefault(lg, {})[" ".join(c[0].split())] = c[i].strip()
    for lg in ("lv", "et"):
        js = "TR3_ADD(" + json.dumps(rows.get(lg, {}), ensure_ascii=False, separators=(",", ":")) + ");\n"
        (DOCS / f"i18n_{lg}.js").write_text(js, encoding="utf-8")
        hv[lg] = hashlib.md5(js.encode("utf-8")).hexdigest()[:8]
    return "var TR3V = " + json.dumps(hv) + ";\n"


def build_irr() -> None:
    """II pakopos fondų IRR istorija (irr.py, LB metodika) → docs/data_irr.js; kraunama tik atidarius skirtuką „IRR“ (site/irr.js)."""
    try:
        import irr
        js = "const IRRD=" + json.dumps(irr.payload(), ensure_ascii=False, separators=(",", ":")) + ";\n"
    except Exception as e:                  # papildomas skirtukas – klaida neturi sustabdyti svetainės; lieka ankstesnis failas
        print("irr: nepavyko:", repr(e)); return
    (DOCS / "data_irr.js").write_text(js, encoding="utf-8")
    print(f"docs/data_irr.js: {len(js) / 1024:.0f} KB")


def main() -> None:
    funds = {}
    import navdays                                      # tik tikros GAV skelbimo dienos (be švenčių kopijų)
    if True:
        for row in navdays.read(DATA):
            group = group_of(row["fund"])
            if group is None or not row["unit_value"]:
                continue
            entry = funds.setdefault(row["fund"], {"provider": row["provider"], "group": group, "rows": []})
            assets = float(row["net_assets"]) if row["net_assets"] else None
            entry["rows"].append((row["date"], float(row["unit_value"]), assets))
            if (row.get("benchmark_index") or "").strip():
                entry.setdefault("bm", []).append((row["date"], float(row["benchmark_index"])))

    assets_js = {name: {"d": [day_number(d) for d, _, a in sorted(e["rows"]) if a], "a": [a for d, _, a in sorted(e["rows"]) if a]} for name, e in funds.items()}
    groups = []
    for gid, label in GROUPS:
        items = []
        for name, entry in sorted(funds.items()):
            if entry["group"] != gid:
                continue
            rows = sorted(entry["rows"])
            last_assets = next(((d, a) for d, _, a in reversed(rows) if a), (None, None))
            items.append({
                "provider": entry["provider"],
                "name": name,
                "d": [day_number(d) for d, _, _ in rows],
                "v": [round(v, 5) for _, v, _ in rows],
                "assets": last_assets[1],
                "assetsDate": day_number(last_assets[0]) if last_assets[0] else None,
            })
        groups.append({"id": gid, "label": label, "funds": items})

    try:
        mkt = market_index(groups)
    except Exception as e:                  # rinkos indeksas – papildomas; jo klaida neturi sustabdyti svetainės
        print("rinkos indeksas: nepavyko:", e); mkt = None
    payload = {
        "generated": datetime.now(ZoneInfo("Europe/Vilnius")).strftime("%Y-%m-%d %H:%M"),
        "providers": [{"id": pid, "label": label} for pid, label in PROVIDERS],
        "groups": groups,
        "mkt": mkt,
        "rf": riskfree.current(),   # €STR Sharpe koeficientui (None, jei ECB nepasiekiamas ir nėra išsaugotos reikšmės)
        "rfm": riskfree.monthly(),  # €STR mėnesių vidurkiai – Sharpe naudoja laikotarpio vidutinę normą (None – tada paskutinė)
    }
    DOCS.mkdir(exist_ok=True)
    data_js = "const DATA=" + json.dumps(payload, ensure_ascii=False, separators=(",", ":")) + ";\n"
    (DOCS / "data.js").write_text(data_js, encoding="utf-8")
    # Grynieji aktyvai pagal dienas – kraunami tik spaudžiant „dienos lentelės“ Excel mygtuką
    (DOCS / "assets.js").write_text("const ASSETS=" + json.dumps(assets_js, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    # Lyginamųjų indeksų vertės pagal dienas (tik valdytojų pateikti; kraunama tik įjungus „Indekso grąža“ Rezultatuose)
    bench = {name: {"d": [day_number(d) for d, _ in sorted(e["bm"])], "b": [round(b, 5) for _, b in sorted(e["bm"])]} for name, e in funds.items() if e.get("bm")}
    p3h = DATA.parent / "pillar3_history.csv"          # III pakopa: lyginamieji indeksai iš valdytojų failų (SEB, Goindex)
    if p3h.exists():
        bm3 = {}
        if True:
            for row in navdays.read(p3h):
                if (row.get("benchmark_index") or "").strip():
                    bm3.setdefault(row["fund"], {})[row["date"]] = float(row["benchmark_index"])
        for name, m in bm3.items():
            if name not in bench:
                ds = sorted(m)
                bench[name] = {"d": [day_number(d) for d in ds], "b": [round(m[d], 5) for d in ds]}
    (DOCS / "bench.js").write_text("const BENCH=" + json.dumps(bench, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    build_fresh(groups, payload["generated"])
    build_indexes()
    build_fees()
    build_cpi()
    # EE finansų ministerijos srautai (Rinkos faktai › Įmokos ir išmokos, Fondų keitimas; baltic.ee_mof) – įkeliama visuose Rinkos faktų puslapiuose
    try:
        import baltic as _bx
        fw = _bx.ee_mof() or {}
    except Exception as e:
        print("ee_mof: nepavyko:", e); fw = {}
    (DOCS / "data_flow.js").write_text("const FLOW=" + json.dumps(fw, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    assets = ("perf.js", "insights.js", "bm.js", "irr.js", "cm.js", "feecalc.js", "flows.js", "events.js", "style.css", "common.js", "methodology.js", "data.js", "data_idx.js", "data_fee.js", "data_cpi.js", "data_flow.js")
    for name in ("index.html", "overview.html", "performance.html", "apie.html") + assets[:-5] + ("favicon.svg",):
        shutil.copyfile(SITE / name, DOCS / name)
    # Excel rašytuvas (site/xl.js) – pridedamas prie common.js, kad veiktų visuose puslapiuose be papildomo failo
    (DOCS / "common.js").write_text(build_i18n() + (SITE / "common.js").read_text(encoding="utf-8") + "\n" + (SITE / "xl.js").read_text(encoding="utf-8"), encoding="utf-8")
    shutil.copytree(SITE / "fonts", DOCS / "fonts", dirs_exist_ok=True)
    shutil.copytree(SITE / "img", DOCS / "img", dirs_exist_ok=True)       # skyrių nuotraukos (savininko sugeneruotos, 2026-10-21)   # šriftai su lietuviškomis raidėmis (Inter, Source Serif 4; OFL licencija)
    # Naršyklės talpykla: prie failų pridedame turinio parašą (?v=...), kad pakeitimai matytųsi iškart
    ver = {n: hashlib.md5((DOCS / n).read_bytes()).hexdigest()[:8] for n in assets}
    for page in ("index.html", "overview.html", "performance.html", "apie.html"):
        text = (DOCS / page).read_text(encoding="utf-8")
        for n in assets:
            text = text.replace(f'src="{n}"', f'src="{n}?v={ver[n]}"').replace(f'href="{n}"', f'href="{n}?v={ver[n]}"')
        if page == "apie.html":
            text = text.replace('src="data_src.js"', f'src="data_src.js?v={hashlib.md5((DOCS / "data_src.js").read_bytes()).hexdigest()[:8]}"')
        (DOCS / page).write_text(text, encoding="utf-8")
    print(f"docs/data.js: {len(data_js) / 1024:.0f} KB, grupių: {len(groups)}, fondų: {sum(len(g['funds']) for g in groups)}")
    build_irr()
    build_market()
    build_pillar3(ver)
    build_perf3(ver)
    build_portfolios(ver)
    build_aum(ver)
    build_reports(ver)
    pf_iii_categories()
    build_search_index()
    build_journey(ver)
    build_manager(ver)
    try:
        build_baltic(ver)
    except Exception as e:              # Baltijos šalių puslapis – papildomas; jo klaida neturi sustabdyti svetainės
        print("baltic: nepavyko:", e)
    try:
        build_newsletter(ver)
    except Exception as e:              # naujienlaiškis – papildomas; jo klaida neturi sustabdyti svetainės
        print("newsletter: nepavyko:", e)
    try:
        build_newsletter_q(ver)
    except Exception as e:              # ketvirtinis komentaras – papildomas
        print("newsletter_q: nepavyko:", e)
    # „Kaip tai veikia“ (savininkas 2026-11-06): duomenų gijų schema – site/how.html + site/how.js
    for n in ("how.html", "how.js"):
        shutil.copyfile(SITE / n, DOCS / n)
    text = (DOCS / "how.html").read_text(encoding="utf-8")
    for n in ("style.css", "common.js", "how.js"):
        v = ver.get(n) or hashlib.md5((DOCS / n).read_bytes()).hexdigest()[:8]
        text = text.replace(f'src="{n}"', f'src="{n}?v={v}"').replace(f'href="{n}"', f'href="{n}?v={v}"')
    (DOCS / "how.html").write_text(text, encoding="utf-8")
    # Pristatymas (savininkas 2026-11-11): skaidrės = tikri puslapiai rėmelyje (?embed=1) + komentarai – site/present.html + present.js
    for n in ("present.html", "present.js"):
        shutil.copyfile(SITE / n, DOCS / n)
    text = (DOCS / "present.html").read_text(encoding="utf-8")
    for n in ("style.css", "common.js", "present.js"):
        v = ver.get(n) or hashlib.md5((DOCS / n).read_bytes()).hexdigest()[:8]
        text = text.replace(f'src="{n}"', f'src="{n}?v={v}"').replace(f'href="{n}"', f'href="{n}?v={v}"')
    (DOCS / "present.html").write_text(text, encoding="utf-8")
    text = (DOCS / "ops.html").read_text(encoding="utf-8")
    for n in ("style.css", "common.js", "data_ops.js", "ops.js"):
        v = ver.get(n) or hashlib.md5((DOCS / n).read_bytes()).hexdigest()[:8]
        text = text.replace(f'src="{n}"', f'src="{n}?v={v}"').replace(f'href="{n}"', f'href="{n}?v={v}"')
    (DOCS / "ops.html").write_text(text, encoding="utf-8")
    build_home_split()
    try:
        build_ctry_home()
        build_ctry_review()
    except Exception as e:              # papildoma dalis – jos klaida neturi sustabdyti svetainės
        print("ctry_home: nepavyko:", e)


def build_home_split() -> None:
    """Meniu pertvarkymas (savininkas 2026-10-21): Pradžios skirtukai rodomi trijuose puslapiuose – index.html (Šiandien, Naujienos),
    facts.html (Rinkos faktai) ir managers.html (Valdytojai). Abu nauji – galutinio index.html kopijos su kitu puslapio vardu;
    kurie skirtukai kur rodomi – site/common.js TAB_HOME."""
    ix = (DOCS / "index.html").read_text(encoding="utf-8")
    for page in ("facts", "managers"):
        t = ix.replace("renderHeader('index',", f"renderHeader('{page}',")
        assert t != ix
        (DOCS / f"{page}.html").write_text(t, encoding="utf-8")





def ctry_mgr_data(funds: list, perf: dict, fl: dict) -> None:
    """„Valdytojas ir fondas“ Latvijai ir Estijai (PERTVARKA-SALYS.md 3 etapas): docs/data_mgr_lv.js, data_mgr_ee.js – Lietuvos mgr.js
    formatu: AUM (fondų turtas mėnesio pabaigoje iš baltic.py flows, mln. €; II – grupė kaip „Rezultatuose“, III – kategorija),
    REP (III pakopos mėnesio pabaigos vieneto vertės iš data_bx_*3 duomenų; II – tik mokestis), TOPS (10 didžiausių investicijų)."""
    from datetime import date as _d
    E = _d(1970, 1, 1).toordinal()
    meom = lambda k: _d.fromordinal(_d(k // 12 + (k % 12 == 11), (k % 12 + 1) % 12 + 1, 1).toordinal() - 1).toordinal() - E
    for c in ("LV", "EE"):
        if c not in fl:
            continue
        gof, meta = {}, {(f["pl"], f["n"]): f for f in funds if f["c"] == c}
        dec = {}
        for pl in ("II", "III"):
            for g in (perf.get((c, pl)) or {}).get("groups", []):
                for x in g["funds"]:
                    gof[(pl, x["name"])] = g["id"]
                    d = [x["d0"]]
                    for y in x["dd"]:
                        d.append(d[-1] + y)
                    dec[(pl, x["name"])] = (d, x["v"], x.get("fee"), x.get("assets"), x.get("assetsDate"))
        aum = []
        for pl in ("II", "III"):
            S = fl[c].get(pl)
            if not S:
                continue
            end = (_d.fromisoformat(S["end"]).toordinal() - E)
            for f in S["f"]:
                d, a = [], []
                for i, x in enumerate(f["a"]):
                    if x is not None:
                        d.append(min(end, meom(f["k0"] + i))); a.append(x)
                aum.append({"pl": pl, "p": f["m"], "g": gof.get((pl, f["n"])), "n": f["n"], "d": d, "a": a})
        last3 = max((v[0][-1] for k, v in dec.items() if k[0] == "III"), default=0)
        first3 = min((v[0][0] for k, v in dec.items() if k[0] == "III"), default=0)
        months = []
        if last3:
            k = (_d.fromordinal(first3 + E).year) * 12 + _d.fromordinal(first3 + E).month - 1
            while meom(k) <= last3 + 31:
                months.append(meom(k)); k += 1
        rep = []
        import bisect
        for (pl, n), (d, v, fee, na, nad) in sorted(dec.items()):
            m = meta.get((pl, n), {})
            r = {"pl": pl, "p": m.get("m"), "n": n, "g": gof.get((pl, n)), "fee": fee}
            if pl == "III":
                mv = []
                for t in months:
                    i = bisect.bisect_right(d, t) - 1
                    mv.append(v[i] if i >= 0 and t - d[i] <= 10 else None)
                r.update({"m": mv, "lv": v[-1], "ld": d[-1], "aum": na, "aumd": nad})
            rep.append(r)
        tops = {f"{f['pl']}|{f['n']}": [f.get("topQ"), f["top"]] for f in funds if f["c"] == c and f.get("top")}
        glbl = {pl: {g["id"]: g.get("lbl") for g in (perf.get((c, pl)) or {}).get("groups", [])} for pl in ("II", "III")}
        js = ("const AUM=" + json.dumps({"funds": aum, "payouts": []}, ensure_ascii=False, separators=(",", ":")) + ";\n"
              + "const REP=" + json.dumps({"months": months, "funds": rep}, ensure_ascii=False, separators=(",", ":")) + ";\n"
              + "const TOPS=" + json.dumps(tops, ensure_ascii=False, separators=(",", ":")) + ";\n"
              + "const GLBL=" + json.dumps(glbl, ensure_ascii=False, separators=(",", ":")) + ";\n")
        (DOCS / f"data_mgr_{c.lower()}.js").write_text(js, encoding="utf-8")
        print(f"docs/data_mgr_{c.lower()}.js: {len(js) / 1024:.0f} KB, AUM {len(aum)}, REP {len(rep)}, TOPS {len(tops)}")


def share_gaps(sh: dict, fl: dict) -> None:
    """„Rinkos dalis laike“ (LV/EE) patikimumas (savininkas 2026-11-10: „atrodo neįtikėtinai“): duomenyse yra tik šaltinio dabar rodomi fondai,
    todėl perimtų / uždarytų fondų istorijos nėra. Kiekvienas sujungimas, kurio atiduodančio fondo duomenyse nėra (baltic.py flows „g“),
    ≥ 1 % rinkos – žyma grafike (S["gap"] = [[mėnuo, valdytojas, mln. €, % rinkos]]); S["cut"] – pirmas mėnuo, kai rinka ne mažesnė nei
    15 % jos dydžio po 24 mėn. (pirmųjų mėnesių kelių fondų dalys – ne rinkos vaizdas)."""
    for c, pls in sh.items():
        for pl, S in pls.items():
            if c not in fl or pl not in fl[c] or not S.get("m"):
                continue
            tot = [sum((x["na"][i] or 0) for x in S["mg"].values()) for i in range(len(S["m"]))]
            mi = {m[:7]: i for i, m in enumerate(S["m"])}
            gaps = []
            for f in fl[c][pl]["f"]:
                for k, v in (f.get("g") or {}).items():
                    k = int(k); m = f"{k // 12}-{k % 12 + 1:02d}"
                    if v <= 0 or m not in mi or not tot[mi[m]]:
                        continue
                    if c == "LV" and pl == "II" and f["n"] == "Luminor plāns 50-60" and S.get("lum") and m >= S["lum"][:7]:
                        continue                     # „Luminor plāns 53-58“ – shares() jau įskaito (ketvirčio ataskaitos)
                    if (f.get("g") or {}).get(str(k + 1), 0) < -0.8 * v:
                        continue                     # tą patį kitą mėnesį išėjo – duomenų šuolis, ne perėmimas
                    p = v / tot[mi[m]] * 100
                    if p >= 1:
                        gaps.append([m, f["m"], round(v, 1), round(p, 1)])
            S["gap"] = sorted(gaps)
            cut = 0
            while cut + 24 < len(tot) and tot[cut] < 0.15 * tot[cut + 24]:
                cut += 1
            S["cut"] = cut


def build_ctry_review() -> None:
    """Mėnesio apžvalga Latvijai ir Estijai (PERTVARKA-SALYS.md 3 etapas): review.html su tos šalies DATA (data_bx_{c}2.js) ir turtu
    (data_bx_flow.js); Lietuvos REP / AUM / PF neįkeliami – rev.js tas skiltis praleidžia."""
    dec = 'DATA.groups.forEach(g => g.funds.forEach(f => { if (!f.d) { const d = [f.d0]; f.dd.forEach(x => d.push(d[d.length - 1] + x)); f.d = d; } }));'
    src = (DOCS / "review.html").read_text(encoding="utf-8")
    ff = DOCS / "data_bx_flow.js"
    for c in ("lv", "ee"):
        fd = DOCS / f"data_bx_{c}2.js"
        if not fd.exists() or not ff.exists():
            continue
        hd, hf = (hashlib.md5(x.read_bytes()).hexdigest()[:8] for x in (fd, ff))
        t = re.sub(r'<script src="data\.js\?v=[0-9a-f]+"></script>', f'<script src="data_bx_{c}2.js?v={hd}"></script><script>{dec}</script><script src="data_bx_flow.js?v={hf}"></script>', src, count=1)
        t = re.sub(r'<script src="data_(rep|aum|pf)\.js\?v=[0-9a-f]+"></script>', '', t)
        t = re.sub(r'<script src="(common\.js\?v=[0-9a-f]+)"></script>', lambda m: f'<script src="{m.group(1)}"></script><script>BXM.c = "{c.upper()}"; BXM.pl = "II"; var CTRY_COPY = "{c.upper()}"; p3Colors();</script>', t, count=1)
        assert f"data_bx_{c}2.js" in t and "CTRY_COPY" in t and "data_aum.js" not in t, c
        (DOCS / f"review_{c}.html").write_text(t, encoding="utf-8")
        # „Valdytojas ir fondas“ (manager.html, mgr.js) – tos šalies DATA ir data_mgr_{c}.js (ctry_mgr_data)
        fm = DOCS / f"data_mgr_{c}.js"
        if not fm.exists():
            continue
        hm = hashlib.md5(fm.read_bytes()).hexdigest()[:8]
        m = (DOCS / "manager.html").read_text(encoding="utf-8")
        m = re.sub(r'<script src="data\.js\?v=[0-9a-f]+"></script>', f'<script src="data_bx_{c}2.js?v={hd}"></script><script>{dec}</script><script src="data_mgr_{c}.js?v={hm}"></script>', m, count=1)
        m = re.sub(r'<script src="data_(rep|aum|pf)\.js\?v=[0-9a-f]+"></script>', '', m)
        m = re.sub(r'<script src="(common\.js\?v=[0-9a-f]+)"></script>', lambda x: f'<script src="{x.group(1)}"></script><script>BXM.c = "{c.upper()}"; BXM.pl = "II"; var CTRY_COPY = "{c.upper()}"; p3Colors();</script>', m, count=1)
        assert f"data_mgr_{c}.js" in m and "CTRY_COPY" in m and "data_pf.js" not in m, c
        (DOCS / f"manager_{c}.html").write_text(m, encoding="utf-8")


def build_ctry_home() -> None:
    """Trys šalys viename dashboard (PERTVARKA-SALYS.md, 2 etapas): Pradžia ir Rinkos faktai Latvijai ir Estijai – tie patys index.html /
    facts.html (mkt.js), tik su tos šalies duomenimis: DATA – data_bx_lv2.js (Rezultatų duomenys), MKT – data_mkt_lv.js (baltic.py mkt).
    Lietuviški duomenų failai (journey, rep, earn, news) lieka įkelti, kad kodas veiktų, o šalies kopijose juos pakeičia šalies duomenys (data_earn_{c}.js ir kt.); pilkinimas – common.js HOME_NA (dabar tuščias)."""
    dec = 'DATA.groups.forEach(g => g.funds.forEach(f => { if (!f.d) { const d = [f.d0]; f.dd.forEach(x => d.push(d[d.length - 1] + x)); f.d = d; } }));'
    for page in ("index", "facts"):
        src = (DOCS / f"{page}.html").read_text(encoding="utf-8")
        for c in ("lv", "ee"):
            fm, fd = DOCS / f"data_mkt_{c}.js", DOCS / f"data_bx_{c}2.js"
            if not fm.exists() or not fd.exists():
                continue
            hm, hd = (hashlib.md5(x.read_bytes()).hexdigest()[:8] for x in (fm, fd))
            t = re.sub(r'<script src="data\.js\?v=[0-9a-f]+"></script>', f'<script src="data_bx_{c}2.js?v={hd}"></script><script>{dec}</script>', src, count=1)
            t = re.sub(r'<script src="data_mkt\.js\?v=[0-9a-f]+"></script>', f'<script src="data_mkt_{c}.js?v={hm}"></script>', t, count=1)
            fe = DOCS / f"data_earn_{c}.js"
            if fe.exists():
                he = hashlib.md5(fe.read_bytes()).hexdigest()[:8]
                t = re.sub(r'<script src="data_earn\.js\?v=[0-9a-f]+"></script>', f'<script src="data_earn_{c}.js?v={he}"></script>', t, count=1)
            t = re.sub(r'<script src="(common\.js\?v=[0-9a-f]+)"></script>', lambda m: f'<script src="{m.group(1)}"></script><script>BXM.c = "{c.upper()}"; BXM.pl = "II"; var CTRY_COPY = "{c.upper()}"; p3Colors();</script>', t, count=1)
            t = re.sub(r'<script src="data_cpi\.js\?v=[0-9a-f]+"></script>', '', t, count=1)   # infliacija – šalies (CPI jau data_bx_*)
            t = t.replace(f"renderHeader('{page}',", f"renderHeader('{page}_{c}',")
            assert f"data_mkt_{c}.js" in t and f"data_bx_{c}2.js" in t and f"'{page}_{c}'" in t and "CTRY_COPY" in t, (page, c)
            (DOCS / f"{page}_{c}.html").write_text(t, encoding="utf-8")


def market_index(groups: list) -> dict:
    """Grupės (ir visos II pakopos gyvenimo ciklo rinkos) vidurkis, svertinis pagal turtą – kaip Estijos pensijų indeksas EPI
    (savininkas 2026-10-16: idėjos iš pensionikeskus.ee). Kiekvieną dieną: r = Σ turtas(i, ankstesnė diena) × r(i) ÷ Σ turtas;
    indeksas = 100 × Π(1 + r). Turtas – paskutinis žinomas (kasdienis arba LB ketvirčio pabaigos, data_aum); dienos, kai vertę
    paskelbė mažiau nei pusė grupės fondų, praleidžiamos (pokytis skaičiuojamas iki kitos bendros dienos). {grupė | "all": {d0, dd, v}}"""
    import aum
    from bisect import bisect_right
    A = {}
    for f in aum.build()["funds"]:
        if f.get("pl") == "II" and f.get("d") and f.get("a"):
            A[(f["p"], f["g"])] = (f["d"], f["a"])
    def at(series, d):                      # paskutinė reikšmė iki d imtinai
        i = bisect_right(series[0], d) - 1
        return series[1][i] if i >= 0 else None
    def build(fs):
        fs = [f for f in fs if len(f["d"]) > 1]
        if len(fs) < 2:
            return None
        days = sorted({d for f in fs for d in f["d"]})
        cnt = {}
        for f in fs:
            for d in f["d"]:
                cnt[d] = cnt.get(d, 0) + 1
        start = min(f["d"][0] for f in fs)
        days = [d for d in days if d >= start and cnt[d] * 2 >= sum(1 for f in fs if f["d"][0] <= d)]
        out_d, out_v, lvl = [days[0]], [100.0], 100.0
        for d0, d1 in zip(days, days[1:]):
            num_, den = 0.0, 0.0
            for f in fs:
                i0, i1 = bisect_right(f["d"], d0) - 1, bisect_right(f["d"], d1) - 1
                if i0 < 0 or i1 <= i0 or d1 - f["d"][i1] > 5:
                    continue
                w = at(A[f["key"]], d0) if f["key"] in A else None
                if not w:
                    continue
                num_ += w * (f["v"][i1] / f["v"][i0] - 1); den += w
            if den:
                lvl *= 1 + num_ / den
            out_d.append(d1); out_v.append(round(lvl, 4))
        return {"d0": out_d[0], "dd": [b - a for a, b in zip(out_d, out_d[1:])], "v": out_v}
    res, allf = {}, []
    for g in groups:
        fs = [{"d": f["d"], "v": f["v"], "key": (f["provider"], g["id"])} for f in g["funds"]]
        res[g["id"]] = build(fs)
        if g["id"] != "turto":
            allf += fs
    res["all"] = build(allf)
    return res

def build_perf3(ver: dict) -> None:
    """III pakopa Rezultatuose (savininkas 2026-10-16): performance.html su data3.js – žr. perf.js PL3."""
    text = (DOCS / "performance.html").read_text(encoding="utf-8")
    v3 = hashlib.md5((DOCS / "data3.js").read_bytes()).hexdigest()[:8]
    shim = ('<script src="data3.js?v=' + v3 + '"></script><script>var PL3 = 1; DATA.groups.forEach(g => g.funds.forEach(f => { if (!f.d) { const d = [f.d0]; '
            'f.dd.forEach(x => d.push(d[d.length - 1] + x)); f.d = d; } }));</script>')
    t3 = text.replace(f'<script src="data.js?v={ver["data.js"]}"></script>', shim).replace("<title>", "<title>III pakopa · ")
    t3 = t3.replace(f'<script src="perf.js?v={ver["perf.js"]}"></script>', f'<script>p3Colors();</script><script src="perf.js?v={ver["perf.js"]}"></script>')
    # III pakopos valdymo mokesčiai (iš data_rep.js) – „Papildomiems rodikliams“ (grąža prieš mokestį)
    try:
        nrm = lambda x: re.sub(r"\s+", " ", x.replace("–", "-").replace("—", "-")).strip().lower()
        js3 = (DOCS / "data3.js").read_text(encoding="utf-8"); d3 = json.loads(js3[js3.index("=") + 1:].strip().rstrip(";").split(";\n")[0])
        jr = (DOCS / "data_rep.js").read_text(encoding="utf-8"); rp = json.loads(jr[jr.index("=") + 1:].strip().rstrip(";").split(";\n")[0])
        fee = {nrm(f["n"]): f["fee"] for f in rp["funds"] if f.get("pl") == "III" and f.get("fee") is not None}
        f3 = {f"{fd['provider']}|{g['id']}": fee[nrm(fd['name'])] for g in d3["groups"] for fd in g["funds"] if nrm(fd["name"]) in fee}
        t3 = t3.replace("<script>p3Colors();</script>", "<script>p3Colors(); if (typeof FEES !== 'undefined') Object.assign(FEES, " + json.dumps(f3) + ");</script>")
    except Exception as e:
        print("perf3: III mokesčių nepavyko pridėti:", e)
    assert "data3.js" in t3 and "p3Colors" in t3
    (DOCS / "performance3.html").write_text(t3, encoding="utf-8")

def build_manager(ver: dict) -> None:
    """Valdytojo ir fondo puslapis (auditas #61 + #64): site/manager.html, site/mgr.js; duomenys – jau sugeneruoti data*.js."""
    # taip pat „Mėnesio apžvalga“ (auditas #59): site/review.html, site/rev.js
    for page, js in (("manager.html", "mgr.js"), ("review.html", "rev.js")):
        shutil.copyfile(SITE / page, DOCS / page)
        shutil.copyfile(SITE / js, DOCS / js)
        names = ("style.css", "common.js", "data.js", "data_rep.js", "data_pf.js", "data_aum.js", js)
        v = {**ver, **{n: hashlib.md5((DOCS / n).read_bytes()).hexdigest()[:8] for n in names if n not in ver}}
        text = (DOCS / page).read_text(encoding="utf-8")
        for n in names:
            text = text.replace(f'src="{n}"', f'src="{n}?v={v[n]}"').replace(f'href="{n}"', f'href="{n}?v={v[n]}"')
        (DOCS / page).write_text(text, encoding="utf-8")


def build_baltic(ver: dict) -> None:
    """„Baltijos šalys“: docs/data_baltic.js (žr. baltic.py) + site/baltic.html, site/baltic.js."""
    import baltic

    payload = baltic.build()
    perf = payload.pop("_perf", {})
    for c, m in (payload.pop("_earn", None) or {}).items():     # LV/EE „Uždarbis eurais“ (baltic.py earn)
        if m:
            (DOCS / f"data_earn_{c.lower()}.js").write_text("const EARN=" + json.dumps(m, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    for c, m in (payload.pop("_mkt", None) or {}).items():      # LV/EE rinkos faktų duomenys (mkt.js formatu) – Pradžia, Rinkos faktai
        if m:
            (DOCS / f"data_mkt_{c.lower()}.js").write_text("const MKT=" + json.dumps(m, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    # turto pokyčio išskaidymas (LV, EE) – atskiras failas, įkeliamas tik atidarius skirtuką „Turto pokytis“ (baltic.js loadFlow)
    fl = baltic._safe(baltic.flows)
    if fl:
        fj = "const BXFLOW=" + json.dumps(fl, ensure_ascii=False, separators=(",", ":")) + ";\n"
        (DOCS / "data_bx_flow.js").write_text(fj, encoding="utf-8")
        payload["flv"] = hashlib.md5(fj.encode()).hexdigest()[:8]
        try:
            share_gaps(payload.get("sh") or {}, fl)
        except Exception as e:
            print("share_gaps: nepavyko:", e)
        print(f"docs/data_bx_flow.js: {len(fj) / 1024:.0f} KB")
        try:
            ctry_mgr_data(payload.get("funds") or [], perf, fl)
        except Exception as e:
            print("ctry_mgr_data: nepavyko:", e)
    # „Baltija ir pasaulis“ (OECD pensijų statistika): atskiri failai, įkeliami tik atidarius skirtuką (baltic.js renderWd)
    try:
        import oecd
        od = oecd.build()
        if od:
            oj = "const OECDD=" + json.dumps(od, ensure_ascii=False, separators=(",", ":")) + ";\n"
            (DOCS / "data_oecd.js").write_text(oj, encoding="utf-8")
            shutil.copyfile(SITE / "oecd.js", DOCS / "oecd.js")
            payload["oev"] = hashlib.md5(oj.encode()).hexdigest()[:8]
            payload["ojv"] = hashlib.md5((DOCS / "oecd.js").read_bytes()).hexdigest()[:8]
            print(f"docs/data_oecd.js: {len(oj) / 1024:.0f} KB, šalių: {len(od['c'])}")
    except Exception as e:
        print("oecd: nepavyko:", e)
    data_js = "const BALTIC=" + json.dumps(payload, ensure_ascii=False, separators=(",", ":")) + ";\n"
    (DOCS / "data_baltic.js").write_text(data_js, encoding="utf-8")
    for n in ("baltic.html", "baltic.js", "bxjr.js"):
        shutil.copyfile(SITE / n, DOCS / n)
    names = ("style.css", "common.js", "data.js", "data_baltic.js", "baltic.js", "bxjr.js")
    v = {**ver, **{n: hashlib.md5((DOCS / n).read_bytes()).hexdigest()[:8] for n in names if n not in ver}}
    text = (DOCS / "baltic.html").read_text(encoding="utf-8")
    for n in names:
        text = text.replace(f'src="{n}"', f'src="{n}?v={v[n]}"').replace(f'href="{n}"', f'href="{n}?v={v[n]}"')
    (DOCS / "baltic.html").write_text(text, encoding="utf-8")
    print(f"docs/data_baltic.js: {len(data_js) / 1024:.0f} KB, fondų: {len(payload['funds'])}")
    build_baltic_perf(ver, perf, payload.get("cpi") or {})
    # Latvijos ir Estijos fondai – ir viršutinėje paieškoje (auditas 2026-10-21): [„b“, pavadinimas, pakopa, šalis, nuoroda, žodžiai, valdytojas]
    from urllib.parse import quote
    sp = DOCS / "data_search.js"
    t = sp.read_text(encoding="utf-8"); idx = json.loads(t[t.index("=") + 1:].rstrip().rstrip(";"))
    idx += [["b", f["n"], f["pl"], f["c"], f"baltic.html#tab=cr&c={f['c']}&pl={f['pl']}&bq={quote(f['n'])}", f"{f['m']} {f.get('isin') or ''} {'latvija latvia' if f['c'] == 'LV' else 'estija estonia'}", f["m"]]
            for f in payload["funds"] if f["c"] in ("LV", "EE")]
    sp.write_text("var QIDX=" + json.dumps(idx, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")


def build_baltic_perf(ver: dict, perf: dict, cpi: dict) -> None:
    """Baltijos šalys – „Rezultatų“ puslapis (perf.js) kiekvienai šaliai ir pakopai (savininkas 2026-10-21: „tokios pačios lentelės
    kaip polapyje Rezultatai“): baltic_lv(3).html, baltic_ee(3).html – su tos šalies duomenimis (baltic.py perf_data) ir infliacija
    (Eurostat SVKI vietoj Lietuvos VKI); baltic_lt(3).html – Lietuvos puslapiai Baltijos skyriaus rėmuose."""
    js = (DOCS / "data.js").read_text(encoding="utf-8"); lt = json.loads(js[js.index("=") + 1:].strip().rstrip(";"))
    base = (DOCS / "performance.html").read_text(encoding="utf-8")
    dec = ('DATA.groups.forEach(g => g.funds.forEach(f => { if (!f.d) { const d = [f.d0]; f.dd.forEach(x => d.push(d[d.length - 1] + x)); f.d = d; } }));')
    cn = {"LT": "Lietuva", "LV": "Latvija", "EE": "Estija"}
    for (c, pl), d in perf.items():
        name = f"baltic_{c.lower()}{'3' if pl == 'III' else ''}"
        C = cpi.get(c)
        months = {}
        if C:
            y, m = map(int, C["s"].split("-"))
            for v in C["v"]:
                if v is not None:
                    months[f"{y:04d}-{m:02d}"] = v
                m += 1
                if m > 12:
                    y, m = y + 1, 1
        dj = ("const DATA=" + json.dumps({"generated": lt["generated"], "providers": d["providers"], "groups": d["groups"], "rf": lt.get("rf"), "rfm": lt.get("rfm")},
                                         ensure_ascii=False, separators=(",", ":")) + ";\n" + ("const CPI=" + json.dumps(months, separators=(",", ":")) + ";\n" if months else ""))
        fn = f"data_bx_{c.lower()}{pl.count('I')}.js"
        (DOCS / fn).write_text(dj, encoding="utf-8")
        h = hashlib.md5(dj.encode()).hexdigest()[:8]
        plx = json.dumps({"c": c, "pl": pl, "page": name, "ppy": d["ppy"], "stale": d["stale"]})
        fees = {f"{f['provider']}|{g['id']}": f["fee"] for g in d["groups"] for f in g["funds"] if f.get("fee") is not None}
        t = base.replace(f'<script src="data.js?v={ver["data.js"]}"></script>', f'<script src="{fn}?v={h}"></script><script>var PL3 = 1, PLX = {plx}; {dec}</script>')
        t = t.replace(f'<script src="data_cpi.js?v={ver["data_cpi.js"]}"></script>', "")
        t = t.replace(f'<script src="perf.js?v={ver["perf.js"]}"></script>', '<script>p3Colors(); if (typeof FEES !== "undefined") { for (const k in FEES) delete FEES[k]; Object.assign(FEES, '
                      + json.dumps(fees) + f'); }}</script><script src="perf.js?v={ver["perf.js"]}"></script>')
        t = t.replace("<title>", f"<title>{cn[c]} · {pl} pakopa · ")
        assert fn in t and "p3Colors" in t and "data_cpi.js" not in t
        (DOCS / f"{name}.html").write_text(t, encoding="utf-8")
        # „Grupių grafikai“ (overview.html) tos šalies duomenimis – baltic_lv_ov.html … (PERTVARKA-SALYS.md, 2 etapas)
        o = (DOCS / "overview.html").read_text(encoding="utf-8")
        o2 = o.replace(f'<script src="data.js?v={ver["data.js"]}"></script>', f'<script src="{fn}?v={h}"></script><script>{dec}</script>')
        o2 = o2.replace(f'<script src="common.js?v={ver["common.js"]}"></script>', f'<script src="common.js?v={ver["common.js"]}"></script><script>BXM.c = "{c}"; BXM.pl = "{pl}"; p3Colors();</script>')
        o2 = o2.replace("renderHeader('overview',", f"renderHeader('{name}_ov',").replace("<title>", f"<title>{cn[c]} · {pl} pakopa · ")
        assert fn in o2 and "p3Colors" in o2 and f"'{name}_ov'" in o2
        (DOCS / f"{name}_ov.html").write_text(o2, encoding="utf-8")
    for pl, src in (("II", "performance.html"), ("III", "performance3.html")):     # Lietuva – tie patys duomenys kaip „Rezultatuose“
        name = f"baltic_lt{'3' if pl == 'III' else ''}"
        t = (DOCS / src).read_text(encoding="utf-8")
        t = t.replace(f'<script src="perf.js?v={ver["perf.js"]}"></script>', f'<script>var PLX = {json.dumps({"c": "LT", "pl": pl, "page": name})};</script><script src="perf.js?v={ver["perf.js"]}"></script>', 1)
        assert "PLX" in t
        (DOCS / f"{name}.html").write_text(t, encoding="utf-8")


def sources() -> list:
    """Šviežumo sąrašas kitiems duomenims (auditas #54): [{k, d (diena), next (diena, kada laukiama naujų; None – nenuspėjama)}].
    Ketvirtiniai LB failai: laukiama per ~100 d. po kito ketvirčio pabaigos (2026-06-30 failai gauti 2026-10-07)."""
    import csv as _csv
    from datetime import date as _date, timedelta
    dn = lambda d: (d - _date(1970, 1, 1)).days
    def qnext(d):            # kito ketvirčio pabaiga + 100 d.
        y, m = (d.year, d.month + 3) if d.month < 10 else (d.year + 1, 3)
        end = _date(y, m, 30 if m in (6, 9) else 31)
        return end + timedelta(days=100)
    out = []
    def add(k, d, nxt):
        if d:
            out.append({"k": k, "d": dn(d), "next": dn(nxt) if nxt else None})
    def last_line(path):
        with open(path, "rb") as f:
            f.seek(max(0, f.seek(0, 2) - 400))
            return f.read().decode("utf-8", "ignore").strip().splitlines()[-1]
    iso_ = lambda t: _date.fromisoformat(t[:10])
    try:
        d = max(iso_(r["date"]) for r in _csv.DictReader((ROOT / "data" / "pillar3_history.csv").open(encoding="utf-8")) if r["date"])
        add("p3", d, d + timedelta(days=4))
    except Exception:
        pass
    try:
        d = iso_(last_line(ROOT / "data" / "portfolios.csv")); add("pf", d, qnext(d))
    except Exception:
        pass
    res = sorted((ROOT / "imports" / "lb_results").glob("2-pakopa-rezultatai-*.xlsx"))
    if res:
        t = re.search(r"(\d{8})", res[-1].name).group(1); d = _date(int(t[:4]), int(t[4:6]), int(t[6:])); add("lbr", d, qnext(d))
    for k, pat in (("fee2", "pf-ii-mokesciai-*.xls"), ("fee3", "PF_III_mokesciai_*.xlsx")):
        fs = sorted((ROOT / "imports" / "lb_fees").glob(pat))
        if fs:
            add(k, iso_(re.search(r"(\d{4}-\d\d-\d\d)", fs[-1].name).group(1)), None)
    try:
        last = {}
        for r in _csv.DictReader((ROOT / "data" / "indexes.csv").open(encoding="utf-8")):
            last[r["index"]] = max(last.get(r["index"], ""), r["date"])
        d = iso_(min(v for k, v in last.items() if k in ("MSCI_WORLD", "MSCI_ACWI", "SP500", "EUR_GOV7Y"))); add("idx", d, d + timedelta(days=6))   # S&P 500 eurais vėluoja keliomis dienomis (ECB kursas)
    except Exception:
        pass
    try:
        d = iso_(json.loads((ROOT / "data" / "risk_free.json").read_text())["date"]); add("estr", d, d + timedelta(days=4))
    except Exception:
        pass
    try:
        t = last_line(ROOT / "imports" / "journey" / "cpi.csv")[:7]; y, m = int(t[:4]), int(t[5:7])
        d = _date(y, m, 1); y2, m2 = (y, m + 2) if m <= 10 else (y + 1, m - 10); add("cpi", d, _date(y2, m2, 15))
    except Exception:
        pass
    return out


def build_fresh(groups: list, generated: str) -> None:
    """Antraštės šviežumo eilutė visuose puslapiuose: docs/data_fresh.js (naujausia diena ir kiekvieno valdytojo paskutinė diena).
    Valdytojo diena – seniausia iš jo fondų paskutinių dienų; fondai, neatnaujinti > 30 d. (uždaryti), neskaičiuojami."""
    lasts = [(f["provider"], f["d"][-1]) for g in groups for f in g["funds"] if f["d"]]
    top = max(d for _, d in lasts)
    prov = []
    for pid, label in PROVIDERS:
        ds = [d for p, d in lasts if p == pid and d >= top - 30]
        if ds:
            prov.append({"id": pid, "label": label, "d": min(ds)})
    import fund_links as FL
    import source_status
    import sources_list
    pages = {"SEB": FL.SEB_II, "SWEDBANK": FL.SWEDBANK_II, "ARTEA": FL.ARTEA_PAGE, "ALLIANZ": FL.ALLIANZ_PAGE,
             "GOINDEX": FL.GOINDEX_PAGE, "LUMINOR": FL.LUMINOR_TABLE_URLS[0]}
    for x in prov:
        x["url"] = pages.get(x["id"], "")
    payload = {"top": top, "generated": generated, "providers": prov, "src": sources()}
    # Pranešimams (common.js notices): šaltinių būsena (kada pavyko / nepavyko ir kodėl), kiekvieno indekso
    # paskutinė diena ir artėjantys ar pavėluoti rankiniai darbai su instrukcijomis
    payload["st"] = source_status.load()
    try:
        import csv as _csv
        last = {}
        for r in _csv.DictReader((ROOT / "data" / "indexes.csv").open(encoding="utf-8")):
            last[r["index"]] = max(last.get(r["index"], ""), r["date"])
        payload["idx"] = {k: day_number(v) for k, v in last.items() if k in ("MSCI_WORLD", "MSCI_ACWI", "SP500", "EUR_GOV7Y")}
        import indexes as _ix
        tail = sp500_tail(_ix.load())
        if tail:
            payload["idxEst"] = {"SP500": [day_number(min(tail)), day_number(max(tail))]}
    except Exception:
        pass
    inv = sources_list.inventory(payload["src"], top)
    today = day_number(datetime.now(ZoneInfo("Europe/Vilnius")).date().isoformat())
    payload["man"] = [{k: s.get(k) for k in ("id", "lt", "en", "how_lt", "how_en", "url", "next", "f_lt", "f_en")}
                      for s in inv if s["mode"] == "manual" and s.get("next") is not None and s["next"] <= today + 21]
    payload["urls"] = {s["id"]: s["url"] for s in inv if s.get("url")}
    # Baltijos automatiniai šaltiniai: pavėlavę (next < šiandien) arba su klaida source_status.json – pranešimai svetainėje
    st_all = payload.get("st") or {}
    payload["bxLate"] = [{k: s.get(k) for k in ("id", "lt", "en", "how_lt", "how_en", "url", "last", "next", "fmt", "st", "src_lt", "src_en", "f_lt", "f_en")}
                         for s in inv if s["id"].startswith("bx_") and s["mode"] == "auto"
                         and ((s.get("next") is not None and s["next"] < today) or (st_all.get(s.get("st") or "", {}).get("err")))]
    try:   # LV ir EE puslapių šviežumo eilutė („Duomenys iki …“ – tos šalies, ne Lietuvos; PERTVARKA-SALYS.md 1 etapas)
        bt = {}
        for c, fn in (("LV", "baltic_lv_daily.csv"), ("EE", "baltic_ee.csv")):
            with (ROOT / "data" / fn).open(encoding="utf-8") as fh:
                fh.seek(0, 2); fh.seek(max(0, fh.tell() - 400000)); tail = fh.read().splitlines()[1:]
            ds = [ln[:10] for ln in tail if re.match(r"\d{4}-\d\d-\d\d,", ln)]
            if ds:
                bt[c] = day_number(max(ds))
        payload["bxTop"] = bt
    except Exception:
        pass
    try:
        payload["attrMiss"] = attr_missing()
    except Exception:
        pass
    try:
        payload["claude"] = claude_tasks(payload.get("attrMiss") or {})
    except Exception:
        pass
    # Nauji Lietuvos banko failai per paskutines 21 d. (iš data/ops_log.csv) – svetainė rodo žalią juostą „LB paskelbė …“
    try:
        import csv as _csv
        cut = (datetime.now(ZoneInfo("Europe/Vilnius")) - timedelta(days=21)).strftime("%Y-%m-%d")
        payload["lbNew"] = [{k: r[k] for k in ("ts", "src", "dd", "msg")}
                            for r in _csv.DictReader((ROOT / "data" / "ops_log.csv").open(encoding="utf-8"))
                            if r["src"].startswith("lb.") and r["ev"] == "new" and r["ts"][:10] >= cut]
    except Exception:
        payload["lbNew"] = []
    (DOCS / "data_fresh.js").write_text("var FRESH=" + json.dumps(payload, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    # visų šaltinių sąrašas puslapiui „Apie“ (sources_list.py)
    (DOCS / "data_src.js").write_text("const SRCINV=" + json.dumps(inv, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    build_ops(inv, prov)


def build_ops(inv: list, prov: list) -> None:
    """„Duomenų kalendorius“ (ops.html + ops.js): docs/data_ops.js – įvykiai iš data/ops_log.csv (paskutiniai 400 d.) ir
    artėjantys / pavėluoti atnaujinimai iš šaltinių sąrašo (sources_list.inventory)."""
    import csv as _csv
    from datetime import timedelta
    ev = []
    log = ROOT / "data" / "ops_log.csv"
    if log.exists():
        cut = (date.today() - timedelta(days=400)).isoformat()
        ev = [[r["ts"], r["src"], r["ev"], r["dd"], r["n"], r["msg"]] for r in _csv.DictReader(log.open(encoding="utf-8")) if r["ts"] >= cut]
    up = [{k: s.get(k) for k in ("id", "lt", "en", "url", "mode", "next", "last", "fmt", "f_lt", "f_en", "how_lt", "how_en", "src_lt", "src_en")} for s in inv]
    payload = {"ev": ev, "up": up, "prov": [{"id": p["id"], "label": p["label"], "url": p.get("url", "")} for p in prov]}
    (DOCS / "data_ops.js").write_text("const OPS=" + json.dumps(payload, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    for n in ("ops.html", "ops.js"):
        shutil.copyfile(SITE / n, DOCS / n)


def build_newsletter(ver: dict) -> None:
    """„Naujienlaiškis“ (savininkas 2026-12-04; newsletter.html + newsletter.js): docs/data_nl.js – rinkų indeksai iš
    data/market_indexes.csv (tools/fetch_market.py) nuo 2021-12-01. SOLEBLS Solactive skelbia CAD – čia SOLEBLS = CAD ÷ ECB EUR/CAD
    tą pačią dieną (be kurso dienos – praleidžiama); pradinė CAD eilutė – SOLEBLS_CAD (Excel įrodymui).
    JAV indeksai (SPX, NDX, RTY) – eurais pagal ECB EUR/USD, pradinės – <T>_USD."""
    import csv as _csv
    ser = {}
    path = ROOT / "data" / "market_indexes.csv"
    if path.exists():
        for r in _csv.DictReader(path.open(encoding="utf-8")):
            if r["date"] >= "2021-12-01":
                ser.setdefault(r["ticker"], {})[r["date"]] = float(r["value"])
    if "SOLEBLS" in ser:
        cad, fx = ser.pop("SOLEBLS"), ser.get("EURCAD", {})
        ser["SOLEBLS_CAD"] = cad
        ser["SOLEBLS"] = {d: v / fx[d] for d, v in cad.items() if d in fx}
    usd_fx = ser.get("EURUSD", {})
    for t in ("SPX", "NDX", "RTY"):      # JAV indeksai eurais (kaip laiške): USD ÷ ECB EUR/USD tą pačią dieną; pradinė – <T>_USD
        if t in ser and usd_fx:
            usd = ser.pop(t)
            ser[t + "_USD"] = usd
            ser[t] = {d: v / usd_fx[d] for d, v in usd.items() if d in usd_fx}
    ix = {t: {"d": [day_number(d) for d in sorted(m)], "v": [round(m[d], 6) for d in sorted(m)]} for t, m in ser.items()}
    txt = {}   # mėnesio komentaras (Claude suplanuota užduotis): data/nl_text/<YYYY-MM>.json – bond/macro/eq/sources/drafted/checked
    for f in sorted((ROOT / "data" / "nl_text").glob("*.json")):
        try:
            txt[f.stem] = json.loads(f.read_text(encoding="utf-8"))
        except ValueError as e:
            print(f"nl_text {f.name}: {e}")
    # SEB strategijos patikra (savininkas 2026-12-04): neutralūs svoriai iš strategijų PDF (data/seb_strategy_saa.csv, lentelė 11)
    # vs faktinė sudėtis pro fondus (data/lookthrough.csv mix_*, ketvirčio pabaiga); rizikingi = akcijos + alternatyvos (PDF 12 p.)
    saa = list(_csv.DictReader((ROOT / "data" / "seb_strategy_saa.csv").open(encoding="utf-8"))) if (ROOT / "data" / "seb_strategy_saa.csv").exists() else []
    codes = {r["fund_code"] for r in saa}
    mix = {}
    lt = ROOT / "data" / "lookthrough.csv"
    if lt.exists():
        for r in _csv.DictReader(lt.open(encoding="utf-8")):
            if r["fund_code"] in codes and r["metric"].startswith("mix_") and r["date"] >= "2024-09-30":
                mix.setdefault((r["date"], r["fund_code"]), {})[r["metric"][4:]] = float(r["value"])
    chk = [dict(d=d, c=c, **m) for (d, c), m in sorted(mix.items())]
    # Portfelių struktūra (savininkas 2026-12-04: „remkis paskutiniais turimais portfelių duomenimis“) – visų II pakopos fondų naujausia
    # ketvirčio pabaiga iš lookthrough.csv: akcijos/obligacijos/pinigai/alternatyvos/kita (% turto), regionai (% akcijų), 10 didžiausių (% turto)
    PFX = {"AVI": "ALLIANZ", "GOX": "GOINDEX", "INV": "ARTEA", "LMN": "LUMINOR", "SBN": "SEB", "SWD": "SWEDBANK"}
    KEEP = {"mix_eq": "eq", "mix_bd": "bd", "mix_cash": "cash", "mix_alt": "alt", "mix_oth": "oth", "reg_us": "us", "reg_eurozone": "ez",
            "reg_europe_ex_euro": "eux", "top10": "top10", "cov_fund": "cov"}
    pfd = {}
    if lt.exists():
        for r in _csv.DictReader(lt.open(encoding="utf-8")):
            pre, _, g = r["fund_code"].partition("-")
            if pre in PFX and r["metric"] in KEEP:
                grp = "turto" if g == "TIPF" else (lambda a, b: f"{1900 + int(a) if int(a) > 30 else 2000 + int(a)}-{1900 + int(b) if int(b) > 30 else 2000 + int(b)}")(*g.split("/"))
                pfd.setdefault(r["date"], {}).setdefault(f"{PFX[pre]}|{grp}", {})[KEEP[r["metric"]]] = round(float(r["value"]), 2)
    pf = [{"d": d, "f": pfd[d]} for d in sorted(pfd)[-2:]]   # dvi paskutinės ketvirčių pabaigos (pokyčiui)
    # Valdytojų išskirtinumai (savininkas 2026-12-04: rašyti tik tai, kuo valdytojas skiriasi nuo kitų) – iš LB II pakopos portfelių
    # (data/portfolios.csv) naujausios ketvirčio pabaigos: tiesioginės akcijos, aktyvūs/indeksiniai fondai (fund_attributes approach),
    # sintetiniai (swap) ETF, aukso sektoriaus fondai; % viso valdytojo II pakopos turto
    pfx = {}
    pp = ROOT / "data" / "portfolios.csv"
    if pp.exists() and pf:
        d0 = pf[-1]["d"]
        attr = {r["isin"]: r for r in _csv.DictReader((ROOT / "data" / "fund_attributes.csv").open(encoding="utf-8"))}
        PRV = {"Allianz": "ALLIANZ", "Artea": "ARTEA", "Goindex": "GOINDEX", "Luminor": "LUMINOR", "SEB": "SEB", "Swedbank": "SWEDBANK"}
        acc, hist = {}, {}
        from liquidity import load_cfg as _liq_cfg, norm as _liq_norm   # alternatyvų sąrašas (data/liq_alternatives.csv)
        amap = _liq_cfg()[2]
        for r in _csv.DictReader(pp.open(encoding="utf-8")):
            if r["pillar"] != "II" or r["provider"] not in PRV:
                continue
            # ketvirčių istorija: II pakopos turtas, tiesioginės akcijos, alternatyvos (mln. €) – „nuo kada“ ir „kodėl išaugo dalis“
            h = hist.setdefault(PRV[r["provider"]], {}).setdefault(r["date"], [0.0, 0.0, 0.0])
            hv = float(r["value"] or 0); h[0] += hv
            if r["type"] == "equity":
                h[1] += hv
            elif r["type"] == "fund" and amap.get(r["pos_id"] if r["pos_id"] in amap else _liq_norm(r["name"])):
                h[2] += hv
            if r["date"] != d0:
                continue
            v = float(r["value"] or 0); a = attr.get(r["pos_id"], {}); m = acc.setdefault(PRV[r["provider"]], {"tot": 0, "deq": 0, "act": 0, "idx": 0, "swap": 0, "gold": 0, "s89": 0, "sna": 0, "gn": {}})
            m["tot"] += v
            nm = (r["name"] + " " + a.get("name", "")).lower()
            if r["type"] == "equity":
                m["deq"] += v
            if r["type"] == "fund":
                m["act"] += v if a.get("approach") == "active" else 0
                m["idx"] += v if a.get("approach") == "index" else 0
                m["swap"] += v if "swap" in nm else 0
                sf = a.get("sfdr", "")   # SFDR klasė (Morningstar, fund_attributes.csv); tuščia – nežinoma (daugiausia privataus kapitalo fondai)
                m["s89"] += v if sf in ("8", "9") else 0
                m["sna"] += v if not sf else 0
                if "gold" in nm or "aukso" in nm:
                    m["gold"] += v; k = a.get("name") or r["name"]; m["gn"][k] = m["gn"].get(k, 0) + v
        for k, m in acc.items():
            t = m["tot"] or 1
            pfx[k] = {x: round(m[x] / t * 100, 2) for x in ("deq", "act", "idx", "swap", "gold", "s89", "sna")}
            if m["gn"]:
                pfx[k]["gn"] = max(m["gn"], key=m["gn"].get)
        pfx = {"d": d0, "m": pfx, "h": {m: [[d, round(t / 1e6, 1), round(e / 1e6, 1), round(a / 1e6, 1)] for d, (t, e, a) in sorted(v.items()) if t > 0] for m, v in hist.items()}}
    (DOCS / "data_nl.js").write_text("const NL=" + json.dumps({"ix": ix, "txt": txt, "saa": saa, "chk": chk, "pf": pf, "pfx": pfx}, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    for n in ("newsletter.html", "newsletter.js"):
        shutil.copyfile(SITE / n, DOCS / n)
    text = (DOCS / "newsletter.html").read_text(encoding="utf-8")
    for n in ("style.css", "common.js", "data.js", "data_nl.js", "newsletter.js"):
        v = ver.get(n) or hashlib.md5((DOCS / n).read_bytes()).hexdigest()[:8]
        text = text.replace(f'src="{n}"', f'src="{n}?v={v}"').replace(f'href="{n}"', f'href="{n}?v={v}"')
    (DOCS / "newsletter.html").write_text(text, encoding="utf-8")


def build_newsletter_q(ver: dict) -> None:
    """Ketvirtinis „Rinkų komentaras“ klientams (savininkas 2026-12-10; newsletter_q.html + nlq.js, LT + EN, tik SEB II pakopos fondai,
    jokio lyginimo su konkurentais). docs/data_nlq.js: rinkų ETF mėnesio grąžos eurais iš Morningstar (data/nlq_instruments.csv,
    data/nlq_monthly.csv – papildo Claude kas ketvirtį), tekstai data/nlq_text/<YYYY-Qn>.json (checked:false, kol Vytis nepatvirtina)."""
    import csv as _csv
    ins = list(_csv.DictReader((ROOT / "data" / "nlq_instruments.csv").open(encoding="utf-8")))
    mon = {}
    for r in _csv.DictReader((ROOT / "data" / "nlq_monthly.csv").open(encoding="utf-8")):
        mon.setdefault(r["key"], {})[r["month"]] = float(r["ret_eur_pct"])
    txt = {}
    for f in sorted((ROOT / "data" / "nlq_text").glob("*.json")):
        try:
            txt[f.stem] = json.loads(f.read_text(encoding="utf-8"))
        except ValueError as e:
            print(f"nlq_text {f.name}: {e}")
    # vieneto vertės (NAV) ketvirčių pabaigose – pagrindinis skaičiavimas, kurį savininkas gali patikrinti ranka (savininkas 2026-12-11):
    # kaupiamieji ETF, grąža = NAV pab. ÷ NAV pradž. − 1; USD fondai perskaičiuojami ECB EUR/USD kursu (market_indexes.csv EURUSD)
    nav = {}
    for r in _csv.DictReader((ROOT / "data" / "nlq_nav.csv").open(encoding="utf-8")):
        nav.setdefault(r["key"], {})[r["date"]] = float(r["nav"])
    usd = {}
    for r in _csv.DictReader((ROOT / "data" / "market_indexes.csv").open(encoding="utf-8")):
        if r["ticker"] == "EURUSD" and r["date"] >= "2024-12-01":
            usd[r["date"]] = float(r["value"])
    need = sorted({d for m in nav.values() for d in m})
    fx = {}
    for d in need:
        ds = [x for x in usd if x <= d]
        if ds:
            fx[d] = [max(ds), usd[max(ds)]]
    (DOCS / "data_nlq.js").write_text("const NLQ=" + json.dumps({"ins": ins, "m": mon, "nav": nav, "fx": fx, "txt": txt}, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    for n in ("newsletter_q.html", "nlq.js"):
        shutil.copyfile(SITE / n, DOCS / n)
    text = (DOCS / "newsletter_q.html").read_text(encoding="utf-8")
    for n in ("style.css", "common.js", "data.js", "data_nl.js", "data_nlq.js", "nlq.js"):
        v = ver.get(n) or hashlib.md5((DOCS / n).read_bytes()).hexdigest()[:8]
        text = text.replace(f'src="{n}"', f'src="{n}?v={v}"').replace(f'href="{n}"', f'href="{n}?v={v}"')
    (DOCS / "newsletter_q.html").write_text(text, encoding="utf-8")


def build_cpi() -> None:
    """Lietuvos vartotojų kainų indeksas (imports/journey/cpi.csv, Valstybės duomenų agentūra) -> docs/data_cpi.js: {"YYYY-MM": indeksas}.
    Naudojama realiajai grąžai (po infliacijos) „Rezultatų“ puslapyje."""
    cpi = {}
    path = ROOT / "imports" / "journey" / "cpi.csv"
    if path.exists():
        with path.open(encoding="utf-8", newline="") as f:
            for r in csv.DictReader(f):
                if r.get("month") and r.get("cpi"):
                    cpi[r["month"]] = round(float(r["cpi"]), 4)
    (DOCS / "data_cpi.js").write_text("const CPI=" + json.dumps(cpi, separators=(",", ":")) + ";\n", encoding="utf-8")


def build_fees() -> None:
    """II pakopos valdymo mokesčiai (data/fees.csv, žr. import_lb_fees.py) -> docs/data_fee.js: {"TIEKĖJAS|grupė": % per metus}.
    Imamas bazinis tarifas (kaip „Ataskaitose“), ne mažesnis didelių bendrovių tarifas."""
    fees = {}
    path = ROOT / "data" / "fees.csv"
    if path.exists():
        with path.open(encoding="utf-8", newline="") as f:
            for r in csv.DictReader(f):
                if r["pillar"] == "II" and r["fee"]:
                    fees[f'{r["provider"]}|{r["group"]}'] = float(r["fee"])
    (DOCS / "data_fee.js").write_text("const FEES=" + json.dumps(fees, separators=(",", ":")) + ";\n", encoding="utf-8")


SP500_DIV_YIELD = 0.013   # S&P 500 dividendų pajamingumas (~1,3 % per metus, 2024–2026) – tik atsarginiam pratęsimui


def sp500_tail(data: dict) -> dict:
    """Kai Yahoo (S&P 500 TR) neveikia: SP500 eurais pratęsiamas pagal S&P 500 kainų indekso (SP500_PR, USD) pokytį,
    pridedant dividendus (SP500_DIV_YIELD) ir perskaičiuojant ECB EUR/USD kursu. Grąžina {data: vertė} tik dienoms po
    paskutinės tikros SP500 vertės; data/indexes.csv nekeičiamas, todėl gavus tikras vertes jos šias pakeičia."""
    import math
    tr, pr, fx = data.get("SP500", {}), data.get("SP500_PR", {}), data.get("EURUSD", {})
    if not tr or not pr or not fx:
        return {}
    last = max(tr)
    base_pr = [d for d in pr if d <= last]
    base_fx = [d for d in fx if d <= last]
    if not base_pr or not base_fx:
        return {}
    p0, x0, v0 = pr[max(base_pr)], fx[max(base_fx)], tr[last]
    d_last = date.fromisoformat(last)
    out, rate = {}, x0
    for d in sorted(k for k in set(pr) | set(fx) if k > last):
        rate = fx.get(d, rate)
        if d in pr:
            days = (date.fromisoformat(d) - d_last).days
            out[d] = v0 * (pr[d] / p0) * (x0 / rate) * math.exp(math.log(1 + SP500_DIV_YIELD) * days / 365.25)
    return out


def build_indexes() -> None:
    """Pasaulio akcijų indeksai (data/indexes.csv, žr. indexes.py) -> docs/data_idx.js: {id: {d0, dd, v}} nuo 2003-12-31.
    SP500 gali turėti apytikslę pabaigą (sp500_tail) – tada {"est": pirmoji apytikslė diena}."""
    import indexes
    data = indexes.load()
    out = {}
    tail = sp500_tail(data)
    for name in ("MSCI_ACWI", "MSCI_WORLD", "SP500"):
        series = dict(data.get(name, {}))
        if name == "SP500" and tail:
            series.update(tail)
        rows = sorted((d, v) for d, v in series.items() if d >= "2003-12-31")
        if not rows:
            continue
        days = [day_number(d) for d, _ in rows]
        out[name] = {"d0": days[0], "dd": [b - a for a, b in zip(days, days[1:])], "v": [round(v, 2) for _, v in rows]}
        if name == "SP500" and tail:
            out[name]["est"] = day_number(min(tail))
    (DOCS / "data_idx.js").write_text("const IDX=" + json.dumps(out, separators=(",", ":")) + ";\n", encoding="utf-8")
    print(f"docs/data_idx.js: {sum(len(x['v']) for x in out.values())} reikšmių")


def p3_facts(codes: set) -> dict:
    """„Kiekvienas fondas pagal kategoriją“ papildomi stulpeliai (savininkas 2026-11-19), naujausio ketvirčio:
    lb – iš LB III pakopos rezultatų failo (data/lb_results_history.csv): [veiklos laikotarpis m., rizikingų aktyvų dalis
    kaip LB rašo (taisyklių riba, pvz. „iki 100“), grynieji aktyvai mln. €, dalyviai];
    eq – faktinė akcijų dalis pro fondus (data/lookthrough.csv mix_eq: LB portfeliai + Morningstar)."""
    out = {}
    path = ROOT / "data" / "lb_results_history.csv"
    if path.exists():
        rows = [r for r in csv.DictReader(path.open(encoding="utf-8", newline=""))
                if r["pillar"] == "III" and r["kind"] == "fund" and r["code"] in codes]
        if rows:
            d = max(r["date"] for r in rows)
            fl = lambda x: float(x) if x not in ("", None) else None
            rk = lambda x: (int(float(x)) if float(x).is_integer() else float(x)) if re.fullmatch(r"[\d.]+", x or "") else (x or None)
            out["lb"] = {"d": d, "f": {r["code"]: [fl(r["years"]), rk(r["risky"]), fl(r["nav_meur"]), fl(r["participants"])]
                                       for r in rows if r["date"] == d}}
    path = ROOT / "data" / "lookthrough.csv"
    if path.exists():
        eq = {}
        for r in csv.DictReader(path.open(encoding="utf-8", newline="")):
            if r["metric"] == "mix_eq" and r["fund_code"] in codes:
                eq.setdefault(r["date"], {})[r["fund_code"]] = float(r["value"])
        if eq:
            d = max(eq)
            out["eq"] = {"d": d, "f": eq[d]}
    return out


def build_pillar3(ver: dict) -> None:
    """III pakopos polapis: docs/data3.js iš data/pillar3_history.csv + site/pillar3.html, site/p3.js."""
    import pillar3

    path = ROOT / "data" / "pillar3_history.csv"
    if not path.exists():
        return
    series = {}
    import navdays
    if True:
        for row in navdays.read(path):
            if row["unit_value"]:
                series.setdefault(row["fund"], []).append(
                    (row["date"], float(row["unit_value"]), float(row["net_assets"]) if row["net_assets"] else None))
    providers, groups = [], {"bond": [], "mixed": [], "equity": []}
    for i, (prov, name, cat, code, risky) in enumerate(pillar3.FUNDS):
        fid = f"f{i}"
        providers.append({"id": fid, "label": name, "brand": prov})
        rows = sorted(series.get(name, []))
        if not rows:
            continue
        last_assets = next(((d, a) for d, _, a in reversed(rows) if a), (None, None))
        d0 = day_number(rows[0][0])
        days = [day_number(d) for d, _, _ in rows]
        groups[cat].append({
            "provider": fid, "brand": prov, "name": name, "code": code, "risky": risky,
            "d0": d0, "dd": [b - a for a, b in zip([d0] + days[:-1], days)][1:],  # dienų skirtumai (mažesnis failas)
            "v": [round(v, 5) for _, v, _ in rows],
            "assets": last_assets[1], "assetsDate": day_number(last_assets[0]) if last_assets[0] else None,
        })
    payload = {
        "generated": datetime.now(ZoneInfo("Europe/Vilnius")).strftime("%Y-%m-%d %H:%M"),
        "providers": providers,
        "groups": [{"id": gid, "funds": funds} for gid, funds in groups.items()],
        **p3_facts({c for _, _, _, c, _ in pillar3.FUNDS}),
    }
    data_js = "const DATA=" + json.dumps(payload, ensure_ascii=False, separators=(",", ":")) + ";\n"
    (DOCS / "data3.js").write_text(data_js, encoding="utf-8")
    shutil.copyfile(SITE / "pillar3.html", DOCS / "pillar3.html")
    shutil.copyfile(SITE / "p3.js", DOCS / "p3.js")
    ver = {**ver, **{n: hashlib.md5((DOCS / n).read_bytes()).hexdigest()[:8] for n in ("data3.js", "p3.js")}}
    text = (DOCS / "pillar3.html").read_text(encoding="utf-8")
    for n in ("style.css", "common.js", "events.js", "data3.js", "p3.js"):
        text = text.replace(f'src="{n}"', f'src="{n}?v={ver[n]}"').replace(f'href="{n}"', f'href="{n}?v={ver[n]}"')
    (DOCS / "pillar3.html").write_text(text, encoding="utf-8")
    print(f"docs/data3.js: {len(data_js) / 1024:.0f} KB, III pakopos fondų: {sum(len(g) for g in groups.values())}")


PF_TYPES = {"equity": "e", "bond": "b", "fund": "f", "cash": "c", "derivative": "d"}
# Pavadinimai, kurie iš tikrųjų yra valdymo bendrovės, o ne vertybinio popieriaus pavadinimas (pvz. Allianz ataskaitose)
COMPANY_NAME = re.compile(r"\b(S\.?A\.?|GmbH|Limited|Ltd|Management|Asset Management|Investors|S\.à r\.l\.|AG|plc|Inc)\b\.?\s*$", re.I)


_ANORM = []


def _anorm(s: str) -> str:
    """Fondo vardas palyginimui: be diakritikų, skliaustų, klasių/serijų žymų (LB tą patį fondą kas ketvirtį vadina šiek tiek kitaip:
    „KŪB“/„KUB“, „(Class A1)“/„(Class A)“, „B2 Series“)."""
    import unicodedata
    s = unicodedata.normalize("NFKD", s.replace("NOISIN:", "")).encode("ascii", "ignore").decode().lower()
    s = re.sub(r"\(.*?\)", " ", s)
    s = re.sub(r"\b(class|series|serija|klase)\b.*$|\b[a-c]\d?\s+series\b.*$", " ", s)
    return re.sub(r"[^a-z0-9]+", " ", s).strip()


def claude_tasks(am: dict, today=None) -> list:
    """Darbai, kuriuos gali atlikti tik Claude sesija (Morningstar ir pan.) – svetainėje savininkui rodomi su paruoštu tekstu
    („Parašykite Claude: …“ + Kopijuoti). Tie patys priminimai – vakariniame laiške (daily_report.py)."""
    today = today or datetime.now(ZoneInfo("Europe/Vilnius")).date()
    out = []
    lt = ROOT / "data" / "lookthrough.csv"
    q = am.get("q")
    if q and (not lt.exists() or f"\n{q}," not in lt.read_text(encoding="utf-8")):
        out.append({"id": f"lt-{q}", "kind": "lt", "q": q,
                    "prompt": f"Atnaujink Morningstar portfelių analizę {q} ketvirčiui (procedūra MORNINGSTAR.md)."})
    if today.month in (1, 4, 7, 10) and today.day <= 10:
        qe = (date(today.year, today.month, 1) - timedelta(days=1)).isoformat()
        out.append({"id": f"hold-{qe}", "kind": "hold", "q": qe,
                    "prompt": f"Surink ETF sudėtis ketvirčio pabaigai {qe} (MORNINGSTAR.md, 0 žingsnis)."})
    return out


def attr_missing(min_eur: float = 500_000) -> dict:
    """Naujausio LB ketvirčio fondai / ETF be požymių (data/fund_attributes.csv) – priminimui svetainėje ir laiške.
    Požymius (regionas, TER, SFDR …) renka Claude iš justETF / fondų puslapių – automatiškai be AI to padaryti nepavyksta."""
    attrs = {r["isin"]: r for r in csv.DictReader((ROOT / "data" / "fund_attributes.csv").open(encoding="utf-8", newline=""))}
    attr_index(attrs)
    last, pos = "", {}
    for r in csv.DictReader((ROOT / "data" / "portfolios.csv").open(encoding="utf-8", newline="")):
        if r["type"] != "fund":
            continue
        if r["date"] > last:
            last, pos = r["date"], {}
        if r["date"] == last:
            v = pos.setdefault(r["pos_id"], [0.0, set()])
            v[0] += float(r["value"] or 0)
            v[1].add(r["name"])
    miss = [(v[0], p) for p, v in pos.items() if p not in attrs and not attr_alias(p, v[1], attrs) and v[0] >= min_eur]
    return {"q": last, "n": len(miss), "eur": round(sum(m[0] for m in miss)), "ids": [p for _, p in sorted(miss, reverse=True)][:10]}


def attr_index(attrs: dict) -> None:
    _ANORM.clear()
    for k, a in attrs.items():
        for n in {_anorm(k) if k.startswith("NOISIN:") else "", _anorm(a.get("name") or "")}:
            if len(n) >= 12:
                _ANORM.append((n, a))


def attr_alias(p: str, pnames, attrs: dict):
    """Fondas be tikslaus požymių įrašo: imami to paties fondo (kito vardo varianto ar kitos klasės) požymiai, jei atitikmuo vienareikšmis."""
    cands = {_anorm(p)} if p.startswith("NOISIN:") else set()
    cands |= {_anorm(x) for x in pnames if x}
    hit = {id(a): a for n, a in _ANORM for c in cands if len(c) >= 12 and (c.startswith(n) or n.startswith(c))}
    a = next(iter(hit.values())) if len(hit) == 1 else None
    # ETF klasės skiriasi mokesčiu ir valiutos apdraudimu – vardo atitikmuo tinka tik privatiems / uždariems fondams
    return a if a and (p.startswith("NOISIN:") or a["asset_class"] in ("private_equity", "real_estate")) else None


def best_name(names, kind):
    """Iš kelių to paties ISIN pavadinimų (skirtingi valdytojai rašo skirtingai) parenkamas aiškiausias."""
    def score(item):
        n, cnt = item
        s = cnt
        if kind == "fund":
            s += 10000 * bool(re.search(r"ETF|UCITS|Fund|Index|fond|Trust|SICAV|Portfolio", n, re.I))
            s -= 20000 * bool(COMPANY_NAME.search(n))
        if kind == "bond":
            s += 10000 * bool(re.search(r"\d", n))       # su kuponu ir terminu
        s += 5000 * (n != n.upper())                      # ne vien didžiosios raidės
        return s
    return max(names.items(), key=score)[0]


# Alternatyvūs (nelikvidūs) fondai: LB KIS tipai 5 (nekilnojamas turtas), 6 (rizikos draudimo) ir 7 (kiti – privatus kapitalas,
# infrastruktūra, privati skola ir pan.), išskyrus biržoje prekiaujamus ETF / UCITS (pvz. NT indeksų ETF).
ALT_LIQUID = re.compile(r"ETF|UCITS|EPRA|NAREIT|FTSE|iShares|Xtrackers|Amundi|BNP P|Carmignac|Vontobel|SEB Asset Management SA", re.I)
ALT_KINDS = [  # (požymis, raktažodžiai pavadinime) – pirmas atitikęs laimi
    ("debt", r"debt|mezzanine|lending|credit|loan|skol|17Capital|BPM|CVI"),
    ("infra", r"infra|energ|renewabl|clean|solar|wind|green|Ignitis"),
    ("forest", r"forest|land|miš|SG Capital"),
    ("re", r"real estate|property|kinnisvara|EfTEN|Prosperus|LORDS|Capitalica|Horizon|residential|EIKA|PREF|NT fond"),
]


def alt_kind(kind, kis, name):
    if kind != "fund" or kis not in ("5", "6", "7") or ALT_LIQUID.search(name):
        return ""
    for tag, rx in ALT_KINDS:
        if re.search(rx, name, re.I):
            return tag
    return "re" if kis == "5" else "hedge" if kis == "6" else "pe"


def pf_fund_label(code, provider, pillar, name):
    m = re.match(r"[A-Z]{3}-(\d\d)/(\d\d)$", code)
    if m:
        a, b = int(m.group(1)), int(m.group(2))
        a += 2000 if a < 30 else 1900
        b += 2000 if b < 30 else 1900
        return f"{provider} {a}–{b}", f"{a}-{b}"
    if code.endswith("-TIPF"):
        return f"{provider} turto išsaugojimo", "turto"
    short = re.sub(r"\s*\(.*?\)", "", name).strip(" „“\"")
    return short, "III"



# SEB III pakopos fondai „Nukrypimai nuo indekso“ skirtuke (savininkas 2026-12-07): kodas → (pavadinimas seb3_bench.csv / pillar3, trumpas)
P3 = {"S018": ("SEB pensija 18+", "18+"), "S049": ("SEB pensija 50+", "50+"), "S017": ("SEB pensija 58+", "58+"), "S051": ("SEB index. Klimato ateitis", "Klimato ateitis")}


def ow_payload() -> dict:
    """Portfeliai › „Nukrypimai nuo indekso“ (savininkas 2026-12-04, SEB II): fondo struktūra (data/lookthrough.csv, Morningstar,
    ketvirčio pabaiga) vs lyginamasis indeksas – SEB strategijos neutralūs svoriai (data/seb_strategy_saa.csv) ir akcijų indekso
    SESGGMN regionai/sektoriai bei obligacijų indeksų duration (data/bench_mix.csv – tik suminės dalys iš privačios Solactive sudėties,
    tools/bench_mix.py). OW/UW ir „active share“ pjūviuose skaičiuoja site/ow.js."""
    bm_p, saa_p, lt_p = ROOT / "data" / "bench_mix.csv", ROOT / "data" / "seb_strategy_saa.csv", ROOT / "data" / "lookthrough.csv"
    if not (bm_p.exists() and saa_p.exists() and lt_p.exists()):
        return {}
    bm = {}
    # indekso sudėtis – artimiausia fondų ketvirčio pabaigai (savininkas 2026-12-07; sudėtys renkamos kas savaitę)
    qd = max((r["date"] for r in csv.DictReader(open(lt_p, encoding="utf-8")) if r["fund_code"].startswith("SBN-")), default="")
    near = {}
    for r in csv.DictReader(open(bm_p, encoding="utf-8")):
        a = r["as_of"]; k = (abs((date.fromisoformat(a) - date.fromisoformat(qd)).days) if qd else 0, -int(a.replace("-", "")))
        if r["index"] not in near or k < near[r["index"]]:
            near[r["index"]] = k
    for r in csv.DictReader(open(bm_p, encoding="utf-8")):
        b = bm.setdefault(r["index"], {})
        k = (abs((date.fromisoformat(r["as_of"]) - date.fromisoformat(qd)).days) if qd else 0, -int(r["as_of"].replace("-", "")))
        if k != near[r["index"]]:
            continue
        b["as_of"] = r["as_of"]
        b.setdefault(r["dim"], {})[r["key"]] = round(float(r["weight"]), 4)
        if r["dim"] == "sector":
            b["cov"] = float(r["cov"])
        if r["dim"] == "bond":
            b["y"] = float(r["cov"])
    lt, qs = {}, set()
    for r in csv.DictReader(open(lt_p, encoding="utf-8")):
        if (r["fund_code"].startswith("SBN-") or r["fund_code"] in P3) and not r["metric"].startswith("top"):
            try:
                lt.setdefault(r["date"], {}).setdefault(r["fund_code"], {})[r["metric"]] = float(r["value"])
                qs.add(r["date"])
            except ValueError:
                pass
    year = int(max(qs)[:4]) if qs else date.today().year
    funds = []
    for r in csv.DictReader(open(saa_p, encoding="utf-8")):
        if not int(r["year_from"]) <= year <= int(r["year_to"]):
            continue
        w = {k: float(r[k]) for k in ("SESGGMN", "SOLEUSOV", "SOLEUSRC", "SOLEUHYC", "SOLEBLS")}
        funds.append({"c": r["fund_code"], "g": r["group"], "saa": w, "src": r["source_url"]})
    qs = sorted(q for q in qs if any(f["c"] in lt[q] for f in funds))
    q = qs[-1] if qs else None
    if not q:
        return {}
    keep = ("tot_eur", "mix_eq", "mix_bd", "mix_cash", "mix_alt", "mix_oth", "bd_dur", "bd_direct", "cov_reg", "cov_sec", "cov_dur")
    for f in funds:
        m = lt[q].get(f["c"], {})
        f["m"] = {k: m[k] for k in keep if k in m}
        f["reg"] = {k[4:]: m[k] for k in m if k.startswith("reg_")}
        f["sec"] = {k[4:]: m[k] for k in m if k.startswith("sec_")}
    try:                                   # tiesioginių akcijų šalis → Morningstar regionas (pozicijų įnašams, site/ow.js)
        sys.path.insert(0, str(ROOT / "tools")); from ms_lookthrough import CTY_REG
    except Exception:
        CTY_REG = {}
    # 2026-12-07 nauja santrauka (site/ow2.js): + „SEB index. Klimato ateitis“ (III, indeksas SCTBGMN), obligacijų klasės ir
    # akcijų lygmens rodikliai (data/ow_extra.csv, tools/ow_extra.py), grąžos nuokrypis ir optimizatorius (owopt.py)
    f3 = []
    sb3 = ROOT / "data" / "seb3_bench.csv"
    if sb3.exists():
        allr = [r for r in csv.DictReader(open(sb3, encoding="utf-8")) if r["valid_from"] <= date.today().isoformat()]
        for code, (nm, g) in P3.items():
            m = lt[q].get(code)
            rows = [r for r in allr if r["fund"] == nm]
            if not m or not rows:
                continue
            vf = max(r["valid_from"] for r in rows)
            saa = {r["ticker"]: float(r["weight_pct"]) for r in rows if r["valid_from"] == vf and r["ticker"]}
            f3.append({"c": code, "g": g, "pl": "III", "saa": saa, "src": rows[0]["source_url"], "e": "SCTBGMN" if "SCTBGMN" in saa else "SESGGMN",
                       "m": {k: m[k] for k in keep if k in m}, "reg": {k[4:]: m[k] for k in m if k.startswith("reg_")},
                       "sec": {k[4:]: m[k] for k in m if k.startswith("sec_")}})
    for f in funds:
        f["e"] = "SESGGMN"
    # 2026-12-16 „Allocation Overview“ (site/ao.js) – pokytis per ketvirtį: ankstesnio ketvirčio fondo struktūra ir tuo metu
    # galioję indekso svoriai (II – strategijos metų svoriai, III – seb3_bench pagal galiojimo datą). Obligacijų klasių
    # (ow_extra.csv) ir indekso regionų ankstesniam ketvirčiui nėra – ao.js rodo tik obligacijas iš viso ir dabartinius indekso regionus.
    pq = max((x for x in qs if x < q), default=None)
    if pq:
        saa_rows = list(csv.DictReader(open(saa_p, encoding="utf-8")))
        b3 = [r for r in csv.DictReader(open(sb3, encoding="utf-8"))] if sb3.exists() else []
        for f in funds + f3:
            m = lt[pq].get(f["c"])
            if not m:
                continue
            if f.get("pl") == "III":
                rows = [r for r in b3 if r["fund"] == P3[f["c"]][0] and r["valid_from"] <= pq]
                vf = max((r["valid_from"] for r in rows), default=None)
                psaa = {r["ticker"]: float(r["weight_pct"]) for r in rows if r["valid_from"] == vf and r["ticker"]}
            else:
                psaa = next(({k: float(r[k]) for k in ("SESGGMN", "SOLEUSOV", "SOLEUSRC", "SOLEUHYC", "SOLEBLS")} for r in saa_rows
                             if r["fund_code"] == f["c"] and int(r["year_from"]) <= int(pq[:4]) <= int(r["year_to"])), None)
            if psaa:
                f["p"] = {"q": pq, "saa": psaa, "m": {k: m[k] for k in keep if k in m}, "reg": {k[4:]: m[k] for k in m if k.startswith("reg_")}}
    ex = {}
    ex_p = ROOT / "data" / "ow_extra.csv"
    if ex_p.exists():
        for r in csv.DictReader(open(ex_p, encoding="utf-8")):
            if r["date"] == q:
                ex.setdefault(r["fund_code"], {})[r["metric"]] = float(r["value"])
    stx = {}
    st_p = ROOT / "data" / "ow_stocks.csv"
    if st_p.exists():
        for r in csv.DictReader(open(st_p, encoding="utf-8")):
            if r["quarter"] == q:
                stx.setdefault(r["fund_code"], []).append([r["company"], float(r["fund_pct_equity"]), float(r["index_pct"])])
    bdx = {}   # obligacijos pagal emitentą (tools/ow_bonds.py): [rūšis, raktas, pavadinimas, fondas % turto, indeksas % turto]
    bd_p = ROOT / "data" / "ow_bonds.csv"
    if bd_p.exists():
        for r in csv.DictReader(open(bd_p, encoding="utf-8")):
            if r["quarter"] == q:
                bdx.setdefault(r["fund_code"], []).append([r["kind"], r["key"], r["label"], float(r["fund_pct"]), float(r["index_pct"])])
    try:
        import owopt, navdays
        names = {"SBN-TIPF": "SEB turto išsaugojimo fondas", **{c: v[0] for c, v in P3.items()}}
        want = {(names.get(f["c"]) or "SEB pensija " + f["g"]): f for f in funds + f3}
        ser = {}
        for path in (ROOT / "data" / "nav_history.csv", ROOT / "data" / "pillar3_history.csv"):
            for r in navdays.read(path):
                if r["fund"] in want and r["provider"].upper().startswith("SEB"):
                    try:
                        ser.setdefault(r["fund"], []).append((r["date"], float(r["unit_value"]), float(r["benchmark_index"])))
                    except ValueError:
                        pass
        attrs = {r["isin"]: r for r in csv.DictReader(open(ROOT / "data" / "fund_attributes.csv", encoding="utf-8"))}
        for n, f in want.items():
            f["x"] = ex.get(f["c"], {})
            f["st"] = stx.get(f["c"], [])
            f["bd"] = bdx.get(f["c"], [])
            f["r"] = owopt.returns(ser.get(n, []))
            saa = {"eq": f["saa"].get(f["e"], 0), **{k: f["saa"].get(t, 0) for k, t in owopt.BIDX.items()}}
            try:
                f["o"] = owopt.build(f["c"], q, saa, bm.get(f["e"], {}), attrs)
            except Exception as e:  # noqa: BLE001
                print("  optimizatorius", f["c"], "nepavyko:", e)
    except Exception as e:  # noqa: BLE001
        print("nukrypimai: papildomi rodikliai nepavyko:", e)
    return {"q": q, "y": year, "bench": bm, "funds": funds, "f3": f3, "cty": CTY_REG}


def build_portfolios(ver: dict) -> None:
    """Portfelių polapis: docs/data_pf.js iš data/portfolios.csv (žr. portfolios.py) + site/portfolios.html, site/pf.js."""
    path = ROOT / "data" / "portfolios.csv"
    if not path.exists():
        return
    rows = list(csv.DictReader(path.open(encoding="utf-8", newline="")))
    quarters = sorted({r["date"] for r in rows})
    qi = {d: i for i, d in enumerate(quarters)}
    names, meta = {}, {}
    for r in rows:
        names.setdefault(r["pos_id"], {}).setdefault(r["name"], 0)
        names[r["pos_id"]][r["name"]] += 1
        meta[r["pos_id"]] = (r["type"], r["country"], r["currency"], r["kis_type"])  # naujausi duomenys
    # tikri pavadinimai pagal ISIN (tools/fetch_isin_names.py, OpenFIGI) – kai ataskaitoje nurodyta tik valdymo bendrovė
    figi_path = ROOT / "data" / "isin_names.csv"
    figi = {r["isin"]: r["name"] for r in csv.DictReader(figi_path.open(encoding="utf-8", newline=""))} if figi_path.exists() else {}
    # fondų ir ETF aprašai (data/fund_attributes.csv, surinkta iš fondų puslapių ir justETF): pilnas pavadinimas ir požymiai
    attr_path = ROOT / "data" / "fund_attributes.csv"
    attrs = {r["isin"]: r for r in csv.DictReader(attr_path.open(encoding="utf-8", newline=""))} if attr_path.exists() else {}
    attr_index(attrs)
    # obligacijų sąlygos (data/security_terms.csv, ESMA FIRDS) – pajamingumui ir trukmei (žr. bonds.py)
    import bonds
    terms = bonds.load_terms()
    sec_ids = sorted(names)
    si = {p: i for i, p in enumerate(sec_ids)}
    secs = []
    for p in sec_ids:
        kind, country, cur, kis = meta[p]
        name = best_name(names[p], kind)
        co = kind == "fund" and bool(COMPANY_NAME.search(name))           # ataskaitoje nurodyta tik valdymo bendrovė
        a = (attrs.get(p) or attrs.get(p.upper()) or attr_alias(p, names[p], attrs)) if kind == "fund" else None
        full = (a or {}).get("name") or (figi.get(p, "") if co else "")   # pilnas oficialus pavadinimas
        ter = (a or {}).get("ter_pct", "")
        secs.append([name, PF_TYPES[kind], country, cur, kis,
                     p if re.match(r"^[A-Z]{2}[A-Z0-9]{9}\d$", p) else "",
                     int(co), alt_kind(kind, kis, " ".join(names[p])), full,
                     # [turto klasė, regionas, EM, indeksinis/aktyvus, SFDR, TER %, valiuta apdrausta, tema, šaltinis]
                     [a["asset_class"], a["region"], a["em"], a["approach"], a["sfdr"], float(ter) if ter else None,
                      a["currency_hedged"], a["theme"], a["source_url"]] if a else 0,
                     # obligacijoms: [išpirkimo data, kuponas %, 1 = kintamos palūkanos]
                     [terms[p]["maturity"], float(terms[p]["coupon"]) if terms[p]["coupon"] else None, int(terms[p]["floating"] == "1")]
                     if kind == "bond" and terms.get(p, {}).get("maturity") else 0])
    # obligacijų YTM ir trukmė kiekvieno ketvirčio pabaigoje: bm[pozicija] = [ketvirtis, YTM %, mod. trukmė, metai iki išpirkimo, ...]
    bm = {}
    seen = set()
    for r in rows:
        key = (r["date"], r["pos_id"])
        if r["type"] != "bond" or key in seen or not r["qty"]:
            continue
        seen.add(key)
        m = bonds.metrics(r["pos_id"], r["date"], float(r["value"]), float(r["qty"]), r["currency"], terms)
        if m:
            bm.setdefault(si[r["pos_id"]], []).extend([qi[r["date"]], None if m[0] is None else round(m[0], 2), round(m[1], 2), round(m[2], 2)])
    funds = {}
    for r in rows:
        f = funds.setdefault(r["fund_code"], {"c": r["fund_code"], "p": r["provider"], "pl": r["pillar"], "r": []})
        f["name"] = r["fund_name"]  # naujausias pavadinimas (eilutės surikiuotos pagal datą)
        qty = float(r["qty"]) if r["qty"] else None
        qty = None if qty is None else (round(qty) if abs(qty) >= 100 else round(qty, 3))
        f["r"].extend([qi[r["date"]], si[r["pos_id"]], qty, round(float(r["value"]))])
    out = []
    for f in sorted(funds.values(), key=lambda f: (f["pl"], f["p"], f["c"])):
        label, group = pf_fund_label(f["c"], f["p"], f["pl"], f["name"])
        out.append({"c": f["c"], "n": label, "full": f["name"], "p": f["p"], "pl": f["pl"], "g": group, "r": f["r"]})
    # tikroji sudėtis „pro fondus“ (tools/ms_lookthrough.py, Morningstar – kas ketvirtį Claude sesijoje): lt[ketvirtis][fondas] = {rodiklis: reikšmė, top: [[bendrovė, %]]}
    lt = {}
    lt_path = ROOT / "data" / "lookthrough.csv"
    if lt_path.exists():
        for r in csv.DictReader(lt_path.open(encoding="utf-8", newline="")):
            d = lt.setdefault(r["date"], {}).setdefault(r["fund_code"], {})
            if r["metric"].startswith("top|"):
                d.setdefault("top", []).append([r["metric"][4:], float(r["value"])])
            else:
                d[r["metric"]] = float(r["value"])
    # kiekvieno ETF / fondo profilis (Morningstar, data/etf_profiles.csv): etf[ketvirtis][isin] = {rodiklis: reikšmė, top: [[pavadinimas, %]]}
    etf = {}
    ep = ROOT / "data" / "etf_profiles.csv"
    if ep.exists():
        for r in csv.DictReader(ep.open(encoding="utf-8", newline="")):
            d = {k: (round(float(v), 1) if k not in ("as_of", "hold_as_of", "proxy", "credit_quality", "top10") else v) for k, v in r.items()
                 if v and k not in ("date", "isin") and (k in ("equity", "bond", "cash") or not k[:4] in ("sec_", "reg_") or float(v) >= 0.05)}
            d["top"] = json.loads(d.pop("top10", "[]") or "[]")
            etf.setdefault(r["date"], {})[r["isin"]] = d
    payload = {"quarters": quarters, "secs": secs, "funds": out, "bm": bm, "lt": lt, "etf": etf}
    data_js = "const PF=" + json.dumps(payload, ensure_ascii=False, separators=(",", ":")) + ";\n"
    (DOCS / "data_pf.js").write_text(data_js, encoding="utf-8")
    shutil.copyfile(SITE / "portfolios.html", DOCS / "portfolios.html")
    shutil.copyfile(SITE / "pf.js", DOCS / "pf.js")
    # SEB likvidumo analizė skiltyje „Alternatyvios“ (savininkas 2026-11-09) – liquidity.py
    try:
        import liquidity
        liq = liquidity.site_payload()
        try:   # Excel failai mygtukui „Atsisiųsti Excel“ – docs/liq/
            liq["xl"] = liquidity.site_xlsx(DOCS / "liq")
        except Exception as e:  # noqa: BLE001
            print("  likvidumo Excel nepavyko:", e)
    except Exception as e:  # noqa: BLE001 – likvidumo dalis neturi sustabdyti portfelių puslapio
        print("likvidumas: nepavyko:", e)
        liq = {}
    (DOCS / "data_liq.js").write_text("const LIQ=" + json.dumps(liq, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    shutil.copyfile(SITE / "liq.js", DOCS / "liq.js")
    (DOCS / "data_ow.js").write_text("const OW=" + json.dumps(ow_payload(), ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    shutil.copyfile(SITE / "ow.js", DOCS / "ow.js")
    shutil.copyfile(SITE / "ow2.js", DOCS / "ow2.js")
    shutil.copyfile(SITE / "ao.js", DOCS / "ao.js")
    ver = {**ver, **{n: hashlib.md5((DOCS / n).read_bytes()).hexdigest()[:8] for n in ("data_pf.js", "pf.js", "data_liq.js", "liq.js", "data_ow.js", "ow.js", "ow2.js", "ao.js")}}
    text = (DOCS / "portfolios.html").read_text(encoding="utf-8")
    # valdymo mokesčiai „Bendroms metinėms išlaidoms“ (mokestis + investicinių fondų TER): II – data_fee.js, III – data_rep.js
    try:
        nrm = lambda x: re.sub(r"\s+\+", "+", re.sub(r"\s+", " ", x.replace("–", "-").replace("—", "-"))).strip().lower()
        lab = dict(PROVIDERS)
        jf = (DOCS / "data_fee.js").read_text(encoding="utf-8"); fees2 = json.loads(jf[jf.index("=") + 1:].strip().rstrip(";").split(";\n")[0])
        pfee = {}
        for f in out:
            if f.get("pl") == "II":
                pid = next((k for k, v in lab.items() if v == f.get("p")), None)
                v = fees2.get(f"{pid}|{f.get('g')}") if pid else None
                if v is not None:
                    pfee[f["c"]] = v
        if (DOCS / "data_rep.js").exists():
            jr = (DOCS / "data_rep.js").read_text(encoding="utf-8"); rp = json.loads(jr[jr.index("=") + 1:].strip().rstrip(";").split(";\n")[0])
            f3 = {nrm(x["n"]): x["fee"] for x in rp["funds"] if x.get("pl") == "III" and x.get("fee") is not None}
            for f in out:
                if f.get("pl") == "III":
                    v = f3.get(nrm(f.get("n", ""))) or f3.get(nrm(f.get("full", ""))) or f3.get(nrm(f"{f.get('p', '')} {f.get('n', '')}"))
                    if v is not None:
                        pfee[f["c"]] = v
        text = text.replace('<script src="pf.js"></script>', '<script>var PFEE = ' + json.dumps(pfee) + ';</script>\n<script src="pf.js"></script>')
    except Exception as e:
        print("portfeliai: mokesčių nepavyko pridėti:", e)
    for n in ("style.css", "common.js", "data_pf.js", "pf.js", "data_liq.js", "liq.js", "data_ow.js", "ow.js", "ow2.js", "ao.js"):
        text = text.replace(f'src="{n}"', f'src="{n}?v={ver[n]}"').replace(f'href="{n}"', f'href="{n}?v={ver[n]}"')
    (DOCS / "portfolios.html").write_text(text, encoding="utf-8")
    print(f"docs/data_pf.js: {len(data_js) / 1024:.0f} KB, ketvirčių: {len(quarters)}, fondų: {len(out)}, pozicijų: {len(secs)}")


def pf_iii_categories() -> None:
    """III pakopos fondams portfelių duomenyse (data_pf.js) – LB kategorija (bond / mixed / equity) iš ataskaitų duomenų
    (data_rep.js), kad „Ketvirčio apžvalga“ lygintų tik tos pačios kategorijos fondus. Sutapatinama pagal pavadinimą."""
    norm = lambda s: re.sub(r"\s+\+", "+", re.sub(r"[\s\u2013\u2014-]+", " ", s.lower())).strip()
    rep_t = (DOCS / "data_rep.js").read_text(encoding="utf-8")
    rep = json.loads(rep_t[rep_t.index("=") + 1:].rstrip().rstrip(";"))
    cat = {norm(f["n"]): f["g"] for f in rep["funds"] if f.get("pl") == "III" and f.get("g")}
    pf_p = DOCS / "data_pf.js"
    pf_t = pf_p.read_text(encoding="utf-8")
    head, body = pf_t[:pf_t.index("=") + 1], pf_t[pf_t.index("=") + 1:].rstrip().rstrip(";")
    pf = json.loads(body)
    n = 0
    for f in pf["funds"]:
        if f.get("pl") != "III":
            continue
        for k in (norm(f["n"]), norm(f["p"] + " " + f["n"])):   # Swedbank fondų vardai portfeliuose – be „Swedbank“
            if k in cat:
                f["cat"] = cat[k]
                n += 1
                break
    pf_p.write_text(head + json.dumps(pf, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    v = hashlib.md5(pf_p.read_bytes()).hexdigest()[:8]                   # naujas talpyklos raktas po pakeitimo
    for page in DOCS.glob("*.html"):
        s = page.read_text(encoding="utf-8")
        s2 = re.sub(r"data_pf\.js\?v=[0-9a-f]+", f"data_pf.js?v={v}", s)
        if s2 != s:
            page.write_text(s2, encoding="utf-8")
    print(f"data_pf.js: III pakopos kategorijos {n} fondams")


def build_search_index() -> None:
    """Paieškos rodyklė (docs/data_search.js, kraunama tik atidarius paiešką): visi fondai (II ir III pakopa) ir visos
    naujausio ketvirčio portfelių investicijos – kad paieška rastų „Amundi“, „Gold“, ISIN ar fondo pavadinimą.
    Įrašas: straipsniui [„n“, antraštė, data, šalis, nuoroda, leidinys, žodžiai]; fondui [„f“, pavadinimas, pakopa, grupė / kategorija, nuoroda, žodžiai]; investicijai [„s“, pavadinimas, rūšis, valdytojai,
    didžiausia dalis fonde %, nuoroda, žodžiai] – tekstas abiem kalbomis sudaromas svetainėje (common.js)."""
    def load(name, var):
        t = (DOCS / name).read_text(encoding="utf-8")
        return json.loads(t[t.index("=") + 1:].rstrip().rstrip(";"))
    pf, rep, data = load("data_pf.js", "PF"), load("data_rep.js", "REP"), load("data.js", "DATA")
    out = []
    for g in data["groups"]:
        for f in g["funds"]:
            pid = f["provider"]
            lab = f["name"]
            out.append(["f", lab, "II", g["id"], f"manager.html#{pid}/II:{g['id']}", f"{pid} {g['id']} fondas fund"])
    for f in rep["funds"]:
        if f.get("pl") == "III":
            out.append(["f", f["n"], "III", f.get("g") or "", f"manager.html#{f['p']}/III:{f['n']}", f"{f['p']} fondas fund iii"])
    last = len(pf["quarters"]) - 1
    held = {}
    for f in pf["funds"]:
        r = f["r"]
        tot = sum(r[i + 3] for i in range(0, len(r), 4) if r[i] == last) or 1
        for i in range(0, len(r), 4):
            if r[i] == last:
                si, w = r[i + 1], r[i + 3] / tot * 100
                h = held.setdefault(si, {"p": set(), "w": 0})
                h["p"].add(f["p"]); h["w"] = max(h["w"], w)
    types = {"e": "akcija stock share", "b": "obligacija bond", "f": "fondas etf fund"}
    for si, h in sorted(held.items(), key=lambda x: -x[1]["w"]):
        s = pf["secs"][si]
        if s[1] in ("c", "d"):
            continue
        name, isin, full, a = s[0], s[5], s[8], s[9]
        theme = a[7] if a else ""
        kw = " ".join(filter(None, [isin, s[0] if full else "", "gold auksas" if theme == "gold" else theme, types.get(s[1], ""), s[2]]))
        out.append(["s", full or name, s[1], sorted(h["p"]), round(h["w"], 1), f"portfolios.html#pos={si}", kw])
    nf = ROOT / "data" / "news.csv"                 # naujienų straipsniai (savininkas 2026-10-21: paieška turi rasti ir straipsnius)
    if nf.exists():
        with nf.open(encoding="utf-8") as fh:
            for r in csv.DictReader(fh):
                au = r.get("article_url") or ""
                out.append(["n", r["title"], r["date"], r["country"], au if au.startswith("http") else r["url"], r["source"], (r["summary"] or "")[:160] + " " + r["topics"].replace(";", " ")])
    (DOCS / "data_search.js").write_text("var QIDX=" + json.dumps(out, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    print(f"docs/data_search.js: {len(out)} įrašų")


def build_market() -> None:
    """Pradžios puslapio rinkos dalis: docs/data_mkt.js (žr. market.py) + site/mkt.js; versijos įrašomos į docs/index.html."""
    import market

    payload = market.build()
    try:                                # „Uždarbis eurais“ (earnings.py); klaida neturi sustabdyti Pradžios puslapio
        import earnings
        (DOCS / "data_earn.js").write_text("const EARN=" + json.dumps(earnings.build(payload), ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    except Exception as e:
        print("earnings: nepavyko:", e)
        (DOCS / "data_earn.js").write_text("const EARN=null;\n", encoding="utf-8")
    data_js = "const MKT=" + json.dumps(payload, ensure_ascii=False, separators=(",", ":")) + ";\n"
    (DOCS / "data_mkt.js").write_text(data_js, encoding="utf-8")
    shutil.copyfile(SITE / "mkt.js", DOCS / "mkt.js")
    shutil.copyfile(SITE / "earn.js", DOCS / "earn.js")
    shutil.copyfile(SITE / "news.js", DOCS / "news.js")
    shutil.copyfile(SITE / "mycards.js", DOCS / "mycards.js")
    shutil.copyfile(SITE / "home.js", DOCS / "home.js")       # Pradžios kortelių tinklelis (2026-11-11)
    sys.path.insert(0, str(ROOT / "tools"))
    import fetch_news                   # temos perskaičiuojamos iš antraštės ir aprašo (CSV nekeičiamas)
    news = []                           # naujienų archyvas (tools/fetch_news.py) – naujausi pirmi
    if (ROOT / "data" / "news.csv").exists():
        with (ROOT / "data" / "news.csv").open(encoding="utf-8") as fh:
            news = [[r["date"], r["country"], r["source"], r["title"], r["summary"], r.get("article_url") if (r.get("article_url") or "").startswith("http") else r["url"],
                     ";".join(dict.fromkeys(filter(None, r["topics"].split(";") + fetch_news.topics(r["title"] + " " + r["summary"]).split(";")))), news_tags.actors(r["title"], r["summary"], r["country"], r["source"]),
                     news_tags.main_topic(r["title"], r["summary"])] for r in csv.DictReader(fh)]   # [8] – viena pagrindinė tema (kortelė „Kiek rašoma apie pensijas?“)
    news.sort(key=lambda r: r[0], reverse=True)
    seimas = []                         # Seimo darbotvarkių pensijų klausimai (tools/fetch_seimas.py)
    if (ROOT / "data" / "seimas.csv").exists():
        with (ROOT / "data" / "seimas.csv").open(encoding="utf-8") as fh:
            seimas = [[r["date"], r["title"], r["stage"], r["project"], r["category"], r["doc_url"], r["speakers"]] for r in csv.DictReader(fh)]
    exits = []                          # LT II pakopos pasitraukimai per „langą“ pagal ketvirtį (vieši LIPFA skaičiai, data/lt_exits.csv, pildoma ranka)
    if (ROOT / "data" / "lt_exits.csv").exists():
        num = lambda s: float(s) if s else None
        with (ROOT / "data" / "lt_exits.csv").open(encoding="utf-8") as fh:
            exits = [[r["quarter"], num(r["window_k"]), int(r["approx"] or 0), num(r["illness_k"]), num(r["near_k"]), num(r["quarter25_k"]), r["quote"], r["url"]] for r in csv.DictReader(fh)]
    (DOCS / "data_news.js").write_text("const NEWS=" + json.dumps(news, ensure_ascii=False, separators=(",", ":")) + ";\nconst NEWS_ACT="
                                        + json.dumps(news_tags.table(), ensure_ascii=False, separators=(",", ":")) + ";\nconst SEIMAS="
                                        + json.dumps(seimas, ensure_ascii=False, separators=(",", ":")) + ";\nconst EXITS="
                                        + json.dumps(exits, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    text = (DOCS / "index.html").read_text(encoding="utf-8")
    for n in ("data_mkt.js", "mkt.js", "data_earn.js", "earn.js", "data_news.js", "news.js", "mycards.js", "home.js"):
        text = text.replace(f'src="{n}"', f'src="{n}?v={hashlib.md5((DOCS / n).read_bytes()).hexdigest()[:8]}"')
    (DOCS / "index.html").write_text(text, encoding="utf-8")
    print(f"docs/data_mkt.js: {len(data_js) / 1024:.0f} KB, II ketv.: {len(payload['II']['dates'])}, III ketv.: {len(payload['III']['dates'])}")


def build_aum(ver: dict) -> None:
    """Turto (AUM) polapis: docs/data_aum.js (žr. aum.py) + site/aum.html, site/aum.js."""
    import aum

    payload = aum.build()
    payload["generated"] = datetime.now(ZoneInfo("Europe/Vilnius")).strftime("%Y-%m-%d %H:%M")
    # greitis (savininkas 2026-10-16: „dashboard sulėtėjo“): dienos – skirtumais nuo ankstesnės, turtas – 100 € tikslumu;
    # naršyklėje atkuriama iškart įkėlus failą, todėl puslapių kodas nesikeičia
    for f in payload["funds"]:
        if isinstance(f.get("d"), list) and f["d"] and isinstance(f.get("a"), list):
            f["dd"] = [f["d"][0]] + [b - a for a, b in zip(f["d"], f["d"][1:])]
            del f["d"]
            # turtas – šimtais €, vieneto vertė – kaip šaltinyje (6 sk. po kablelio); abu – skirtumais (null → 0 pokytis + žymė)
            for k, sc in (("a", 10000), ("u", 1000000)):
                if not isinstance(f.get(k), list):
                    continue
                ints = [round(v * sc) if isinstance(v, (int, float)) else None for v in f[k]]
                if any(v is None for v in ints):
                    f[k + "i"] = ints          # retas atvejis – be skirtumų
                else:
                    f[k + "x"] = [ints[0]] + [b - a for a, b in zip(ints, ints[1:])]
                del f[k]
    data_js = ("const AUM=" + json.dumps(payload, ensure_ascii=False, separators=(",", ":")) + ";\n"
               "AUM.funds.forEach(f=>{if(f.dd){let s=0;f.d=f.dd.map(x=>s+=x);delete f.dd;}for(const k of['a','u']){if(f[k+'x']){let s=0;f[k]=f[k+'x'].map(x=>(s+=x)/(k==='a'?1e4:1e6));delete f[k+'x'];}if(f[k+'i']){f[k]=f[k+'i'].map(x=>x==null?x:x/(k==='a'?1e4:1e6));delete f[k+'i'];}}});\n")
    (DOCS / "data_aum.js").write_text(data_js, encoding="utf-8")
    shutil.copyfile(SITE / "aum.html", DOCS / "aum.html")
    shutil.copyfile(SITE / "aum.js", DOCS / "aum.js")
    ver = {**ver, **{n: hashlib.md5((DOCS / n).read_bytes()).hexdigest()[:8] for n in ("data_aum.js", "aum.js")}}
    text = (DOCS / "aum.html").read_text(encoding="utf-8")
    for n in ("style.css", "common.js", "data_aum.js", "aum.js"):
        text = text.replace(f'src="{n}"', f'src="{n}?v={ver[n]}"').replace(f'href="{n}"', f'href="{n}?v={ver[n]}"')
    (DOCS / "aum.html").write_text(text, encoding="utf-8")
    print(f"docs/data_aum.js: {len(data_js) / 1024:.0f} KB, fondų: {len(payload['funds'])}, išmokėjimų: {len(payload['payouts'])}")


KID_RHP = {}


def build_reports(ver: dict) -> None:
    """Ataskaitų polapis: docs/data_rep.js (žr. reports.py) + site/reports.html, site/rep.js."""
    import reports

    payload = reports.build()
    global KID_RHP
    KID_RHP = {(f"{f['p']}|{f['g']}" if f["pl"] == "II" else f"III|{f['n']}"): [f["kid"]["rhp"]] + f["kid"]["s"][f["kid"]["rhp"]][1:]
               for f in payload["funds"] if f.get("kid") and f["kid"].get("s")}   # RHP: nepalankus, nuosaikus, palankus % – „Kelio į pensiją“ KID variantui
    daily = payload.pop("_daily")
    (DOCS / "rep_daily.js").write_text("var REPD=" + json.dumps(daily, separators=(",", ":")) + ";\n", encoding="utf-8")
    payload["generated"] = datetime.now(ZoneInfo("Europe/Vilnius")).strftime("%Y-%m-%d %H:%M")
    data_js = "const REP=" + json.dumps(payload, ensure_ascii=False, separators=(",", ":")) + ";\n"
    (DOCS / "data_rep.js").write_text(data_js, encoding="utf-8")
    shutil.copyfile(SITE / "reports.html", DOCS / "reports.html")
    shutil.copyfile(SITE / "rep.js", DOCS / "rep.js")
    shutil.copyfile(SITE / "hy.js", DOCS / "hy.js")
    shutil.copyfile(SITE / "kid.js", DOCS / "kid.js")
    ver = {**ver, **{n: hashlib.md5((DOCS / n).read_bytes()).hexdigest()[:8] for n in ("data_rep.js", "rep.js", "hy.js", "kid.js", "rep_daily.js")}}
    text = (DOCS / "reports.html").read_text(encoding="utf-8").replace("rep_daily.js", f"rep_daily.js?v={ver['rep_daily.js']}")
    if (DOCS / "data_pf.js").exists():    # portfelių duomenys pusmečio ataskaitos lentelėms (kraunami tik prireikus)
        text = text.replace('data-pf="data_pf.js"', f'data-pf="data_pf.js?v={hashlib.md5((DOCS / "data_pf.js").read_bytes()).hexdigest()[:8]}"')
    for n in ("style.css", "common.js", "data_rep.js", "hy.js", "kid.js", "rep.js"):
        text = text.replace(f'src="{n}"', f'src="{n}?v={ver[n]}"').replace(f'href="{n}"', f'href="{n}?v={ver[n]}"')
    (DOCS / "reports.html").write_text(text, encoding="utf-8")
    ix = (DOCS / "index.html").read_text(encoding="utf-8")         # Pradžios „Mėnesio faktai“ (mkt.js) naudoja REP
    (DOCS / "index.html").write_text(ix.replace('src="data_rep.js"', f'src="data_rep.js?v={ver["data_rep.js"]}"'), encoding="utf-8")
    print(f"docs/data_rep.js: {len(data_js) / 1024:.0f} KB, fondų: {len(payload['funds'])}")


def build_journey(ver: dict) -> None:
    """„Kelias į pensiją“ polapis: docs/data_journey.js (žr. journey.py) + site/journey.html, site/journey.js; fondų vertės – iš data.js."""
    import journey

    payload = journey.build()
    payload["kid"] = KID_RHP
    payload["generated"] = datetime.now(ZoneInfo("Europe/Vilnius")).strftime("%Y-%m-%d %H:%M")
    data_js = "const JDATA=" + json.dumps(payload, ensure_ascii=False, separators=(",", ":")) + ";\n"
    (DOCS / "data_journey.js").write_text(data_js, encoding="utf-8")
    # III pakopos fondai – tas pats turinys kaip data3.js, bet kitu kintamuoju (data.js jau turi DATA)
    if (DOCS / "data3.js").exists():
        p3 = (DOCS / "data3.js").read_text(encoding="utf-8").replace("const DATA=", "var P3DATA=", 1)
        (DOCS / "data_journey3.js").write_text(p3, encoding="utf-8")
    shutil.copyfile(SITE / "journey.html", DOCS / "journey.html")
    shutil.copyfile(SITE / "journey.js", DOCS / "journey.js")
    shutil.copyfile(SITE / "insights.js", DOCS / "insights.js")
    shutil.copyfile(SITE / "choose.js", DOCS / "choose.js")
    shutil.copyfile(SITE / "future.js", DOCS / "future.js")
    shutil.copyfile(SITE / "feeimp.js", DOCS / "feeimp.js")
    ver = {**ver, **{n: hashlib.md5((DOCS / n).read_bytes()).hexdigest()[:8] for n in ("data_journey.js", "journey.js", "data_journey3.js", "insights.js", "choose.js", "future.js", "feeimp.js")}}
    text = (DOCS / "journey.html").read_text(encoding="utf-8")
    for n in ("style.css", "common.js", "data.js", "data_idx.js", "data_journey.js", "data_journey3.js", "journey.js", "insights.js", "choose.js", "future.js", "feeimp.js", "data_fee.js"):
        text = text.replace(f'src="{n}"', f'src="{n}?v={ver[n]}"').replace(f'href="{n}"', f'href="{n}?v={ver[n]}"')
    (DOCS / "journey.html").write_text(text, encoding="utf-8")
    print(f"docs/data_journey.js: {len(data_js) / 1024:.0f} KB, Sodros datų: {len(payload['dates'])}")


if __name__ == "__main__":
    main()
