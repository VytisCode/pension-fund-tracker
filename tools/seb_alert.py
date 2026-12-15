#!/usr/bin/env python3
"""SEB vieneto verčių įspėjimas (savininkas 2026-12-15).

Kiekvieną LT darbo dieną po 16:30 Vilniaus laiku patikrina, ar SEB savo fondų sąraše (e.seb.lt VPFOND –
tas pats puslapis, iš kurio renkami duomenys) jau paskelbė ANKSTESNĖS darbo dienos visų II ir III pakopos
fondų vieneto vertes. Jei ne – vieną kartą per dieną siunčia trumpą laišką.

Kada laiškas NESIUNČIAMAS (kad nebūtų netikrų pavojaus signalų):
  * savaitgalis ar LT šventė (update.is_business_day), dar ne 16:30, šiandien jau tikrinta;
  * mūsų duomenyse (nav_history / pillar3_history, per navdays.read) visi SEB fondai jau turi laukiamą dieną;
  * SEB puslapio nepavyko nuskaityti arba rasta per mažai fondų – tada tai MŪSŲ problema, ne SEB:
    nieko nesiunčiama, kitas paleidimas bando dar kartą.
„Pasenusi diena“ (2026-11-17 atvejis: rodoma nauja data, bet visų pakopos fondų vertės lygiai tokios pat kaip
ankstesnę dieną) laikoma nepaskelbta – laiške tai parašoma atskirai, ne kaip „nepaskelbė“.

Gavėjai – GitHub Secret SEB_ALERT_TO (kableliais). Jei jo nėra – bandomasis laiškas tik savininkui
(RECIPIENT_EMAIL) su žyme [TESTAS]. Siunčiama per tą pačią Gmail dėžutę kaip vakaro laiškas (GMAIL_USER/PASSWORD).

    python tools/seb_alert.py precheck   # 0 = nieko daryti nereikia, 10 = reikia gyvos patikros (naršyklė)
    python tools/seb_alert.py run        # gyva patikra ir laiškas (jei reikia)
    python tools/seb_alert.py preview    # laiško tekstas pagal mūsų duomenis (be naršyklės, be siuntimo)
Būsena – data/seb_alert_state.json (vakaro laiškas parašo, ar šiandien siųsta).
"""
import json
import os
import re
import smtplib
import sys
from datetime import date, datetime
from email.mime.text import MIMEText
from email.utils import formatdate
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

import fund_links  # noqa: E402
import navdays  # noqa: E402
import update as u  # noqa: E402

STATE = ROOT / "data" / "seb_alert_state.json"
DEADLINE = (16, 30)
# Tas pats sąrašas kaip sources/seb_pensions.II_PILLAR_FUNDS (ten importuoti negalima – reikia naršyklės bibliotekos,
# o precheck turi veikti be jos). Keičiant fondus – keisti abu.
II_PILLAR_FUNDS = [
    "SEB pensija 1961-1967", "SEB pensija 1968-1974", "SEB pensija 1975-1981",
    "SEB pensija 1982-1988", "SEB pensija 1989-1995", "SEB pensija 1996-2002",
    "SEB pensija 2003-2009", "SEB turto išsaugojimo fondas",
]
III_FUNDS = ["SEB pensija 18+", "SEB pensija 50+", "SEB pensija 58+", "SEB index. Klimato ateitis"]
PILLAR = {**{f: "II" for f in II_PILLAR_FUNDS}, **{f: "III" for f in III_FUNDS}}
MIN_FUNDS = 10   # iš 12; mažiau – puslapis nuskaitytas nepilnai, nieko nesiunčiame


def now():
    return datetime.now(u.TZ)


def load_state() -> dict:
    try:
        return json.loads(STATE.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {}


def save_state(**kw) -> None:
    STATE.write_text(json.dumps({"date": f"{now():%Y-%m-%d}", "time": f"{now():%H:%M}", **kw},
                                ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


def history() -> dict:
    """{fondas: [(data, vieneto vertė), ...]} – tik tikros skelbimo dienos (navdays.read)."""
    out = {}
    for name in ("nav_history.csv", "pillar3_history.csv"):
        for r in navdays.read(ROOT / "data" / name):
            if r["fund"] in PILLAR and r.get("unit_value"):
                out.setdefault(r["fund"], []).append((r["date"], float(r["unit_value"])))
    return {f: sorted(v) for f, v in out.items()}


def precheck(today: date = None) -> tuple:
    """(reikia_tikrinti, priežastis)."""
    t = now()
    today = today or t.date()
    if not u.is_business_day(today):
        return False, f"{today} – ne darbo diena"
    if (t.hour, t.minute) < DEADLINE:
        return False, f"dar ne {DEADLINE[0]}:{DEADLINE[1]:02d}"
    if load_state().get("date") == today.isoformat():
        return False, "šiandien jau patikrinta"
    expected = u.expected_date(today).isoformat()
    hist = history()
    late = [f for f in PILLAR if not hist.get(f) or hist[f][-1][0] < expected]
    if not late:
        save_state(status="ok", expected=expected, how="mūsų duomenys")
        return False, f"visi SEB fondai jau turi {expected} vertes"
    return True, f"trūksta {len(late)} fondų {expected} verčių – tikrinamas SEB puslapis"


def read_page() -> dict:
    """SEB sąrašas: {fondas: (data, vieneto vertė)}. Ta pati logika kaip pillar3.fetch_seb."""
    import pillar3
    pw, browser, page = pillar3.browser_page()
    try:
        page.goto(fund_links.SEB_II, wait_until="domcontentloaded", timeout=90000)
        page.wait_for_timeout(3000)
        years = re.findall(r"(\d{4})-\d{2}-\d{2}", page.inner_text("body"))
        today = now().date()
        out = {}
        for cells in pillar3.table_rows(page):
            if len(cells) < 7 or not re.match(r"\d{2}\.\d{2}$", cells[5]):
                continue
            name = " ".join(cells[1].split())
            fund = name if name in II_PILLAR_FUNDS else pillar3.fund_for(name)
            if fund not in PILLAR:
                continue
            dd, mm = cells[5].split(".")
            y = int(years[-1]) if years else today.year
            d = date(y, int(mm), int(dd))
            if d > today:
                d = date(y - 1, int(mm), int(dd))
            out[fund] = (d.isoformat(), u.number(cells[6]))
        return out
    finally:
        browser.close()
        pw.stop()


def assess(page: dict, hist: dict, expected: str) -> dict:
    """Kurie fondai neturi laukiamos dienos ir ar „nauja“ diena nėra pasenusi."""
    late = {f: page[f][0] for f in page if page[f][0] < expected}
    stale = {}
    for pil in ("II", "III"):
        fresh = [f for f in page if PILLAR[f] == pil and page[f][0] >= expected]
        same = []
        for f in fresh:
            prev = [x for x in hist.get(f, []) if x[0] < page[f][0]]
            if prev and page[f][1] is not None and abs(prev[-1][1] - page[f][1]) < 1e-9:
                same.append((f, prev[-1][0]))
        if len(fresh) >= 3 and len(same) == len(fresh):   # visi pakopos fondai nepasikeitę (kaip update.stale_batch)
            stale.update({f: (page[f][0], d) for f, d in same})
    return {"late": late, "stale": stale}


def fmt(d: str) -> str:
    return d   # ISO data (2026-12-14) – vienareikšmė ir lietuviškai, ir angliškai


def compose(res: dict, expected: str, checked: datetime, test: bool) -> tuple:
    late, stale = res["late"], res["stale"]
    n = len(late) + len(stale)
    last = max(late.values()) if late else None
    subject = (f"SEB pensijų fondai: {checked:%Y-%m-%d} {checked:%H:%M} dar nepaskelbtos {fmt(expected)} vieneto vertės"
               + (f" ({n} iš {len(PILLAR)} fondų)" if n < len(PILLAR) else ""))
    if test:
        subject = "[TESTAS – tik jums] " + subject
    lines = ["Laba diena,", "",
             f"automatinė patikra {checked:%Y-%m-%d} {checked:%H:%M} (Vilniaus laiku) SEB fondų sąraše "
             f"neranda naujų {fmt(expected)} vieneto verčių."
             f" Tikimasi, kad darbo dieną iki 16:30 būna paskelbtos ankstesnės darbo dienos ({fmt(expected)}) vertės.", ""]
    if late:
        lines.append(f"Paskutinė paskelbta data: {fmt(last)}" if len(set(late.values())) == 1
                     else "Paskutinės paskelbtos datos:")
        for pil in ("II", "III"):
            fs = [f for f in PILLAR if f in late and PILLAR[f] == pil]
            if not fs:
                continue
            if len(set(late.values())) == 1:
                lines.append(f"  {pil} pakopa ({len(fs)}): " + ", ".join(fs))
            else:
                lines += [f"  {pil} pakopa: {f} – {fmt(late[f])}" for f in fs]
    if stale:
        if late:
            lines.append("")
        stale = {f: stale[f] for f in PILLAR if f in stale}
        d_new = next(iter(stale.values()))[0]
        d_old = next(iter(stale.values()))[1]
        pils = sorted({PILLAR[f] for f in stale})
        lines.append(f"{' ir '.join(pils)} pakopos sąraše rodoma data {fmt(d_new)}, bet visų {len(stale)} fondų vieneto vertės "
                     f"lygiai tokios pačios kaip {fmt(d_old)} – panašu, kad vertės neatnaujintos:")
        lines.append("  " + ", ".join(stale))
    lines += ["", f"Tikrintas puslapis: {fund_links.SEB_II}", "",
              "Tai automatinis pranešimas: siunčiamas darbo dienomis vieną kartą, jei po 16:30 sąraše dar nėra "
              "ankstesnės darbo dienos verčių. Jei vertės jau paskelbtos, laišką galima ignoruoti."]
    if test:
        lines += ["", "(Bandomasis laiškas: kol nenustatytas gavėjų sąrašas SEB_ALERT_TO, siunčiama tik jums.)"]
    return subject, "\n".join(lines)


def send(subject: str, body: str, to: list) -> None:
    user, password = os.getenv("GMAIL_USER", "").strip(), os.getenv("GMAIL_PASSWORD", "").strip()
    msg = MIMEText(body, "plain", "utf-8")
    msg["Subject"], msg["From"], msg["To"], msg["Date"] = subject, user, ", ".join(to), formatdate(localtime=True)
    with smtplib.SMTP_SSL("smtp.gmail.com", 465, timeout=60) as smtp:
        smtp.login(user, password)
        smtp.sendmail(user, to, msg.as_string())


def recipients() -> tuple:
    to = [a.strip() for a in os.getenv("SEB_ALERT_TO", "").split(",") if a.strip()]
    if to:
        return to, False
    return [a.strip() for a in os.getenv("RECIPIENT_EMAIL", "").split(",") if a.strip()], True


def run() -> int:
    need, why = precheck()
    print(why)
    if not need:
        return 0
    expected = u.expected_date(now().date()).isoformat()
    try:
        page = read_page()
    except Exception as e:  # noqa: BLE001 – mūsų nesėkmė ≠ SEB nepaskelbė
        print(f"SEB puslapio nuskaityti nepavyko ({e!r}) – laiškas nesiunčiamas, bandysime kitame paleidime.")
        return 0
    if len(page) < MIN_FUNDS:
        print(f"SEB puslapyje rasta tik {len(page)} fondų iš {len(PILLAR)} – laiškas nesiunčiamas, bandysime vėliau.")
        return 0
    res = assess(page, history(), expected)
    if not res["late"] and not res["stale"]:
        save_state(status="ok", expected=expected, how="SEB puslapis")
        print(f"SEB puslapyje visi fondai turi {expected} vertes – laiško nereikia.")
        return 0
    to, test = recipients()
    subject, body = compose(res, expected, now(), test)
    print(subject, "\n", body, sep="\n")
    if not (to and os.getenv("GMAIL_USER") and os.getenv("GMAIL_PASSWORD")):
        print("Gmail nustatymų nėra – laiškas neišsiųstas.")
        save_state(status="not_sent", expected=expected, subject=subject)
        return 0
    send(subject, body, to)
    save_state(status="test" if test else "sent", expected=expected, subject=subject, n_to=len(to))
    print(f"Išsiųsta {len(to)} gavėjams.")
    return 0


def preview() -> int:
    """Laiško pavyzdys pagal mūsų duomenis (paskutinė įrašyta data = „puslapis“)."""
    hist = history()
    expected = u.expected_date(now().date()).isoformat()
    page = {f: v[-1] for f, v in hist.items()}
    res = assess(page, hist, expected)
    s, b = compose(res, expected, now(), test=False) if (res["late"] or res["stale"]) else ("(viskas paskelbta)", "")
    print(s, "\n", b, sep="\n")
    return 0


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "preview"
    if cmd == "precheck":
        need, why = precheck()
        print(why)
        sys.exit(10 if need else 0)
    sys.exit(run() if cmd == "run" else preview())
