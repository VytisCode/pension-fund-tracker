#!/usr/bin/env python3
"""SEB vieneto verčių įspėjimas (savininkas 2026-12-15).

Atskira darbo eiga .github/workflows/seb_alert.yml (duomenų rinkimas nekeičiamas): paleidžiama anksčiau,
palaukia iki 16:30 Vilniaus laiku ir patikrina, ar SEB savo fondų sąraše (e.seb.lt VPFOND –
tas pats puslapis, iš kurio renkami duomenys) jau paskelbė ANKSTESNĖS darbo dienos visų II ir III pakopos
fondų vieneto vertes. Jei ne – siunčia vieną savininko suformuluotą sakinį (savininkas 2026-12-15: tik tiek, kitomis dienomis nieko).

Kada laiškas NESIUNČIAMAS (kad nebūtų netikrų pavojaus signalų):
  * savaitgalis ar LT šventė (update.is_business_day), dar ne 16:30, šiandien jau tikrinta;
  * mūsų duomenyse (nav_history / pillar3_history, per navdays.read) visi SEB fondai jau turi laukiamą dieną;
  * SEB puslapio nepavyko nuskaityti (bandoma 2 kartus) arba rasta per mažai fondų – nežinome, ar SEB paskelbė:
    kolegoms nieko nesiunčiama, bet TIK savininkui (RECIPIENT_EMAIL) – vienas laiškas „patikrinkite ranka“
    (savininkas 2026-12-29, po 12-29, kai e.seb.lt visą dieną neatsidarė GitHub serveriams). Paleidimas baigiasi
    sėkmingai, todėl tą dieną kiti paleidimai laiško nebekartoja.
„Pasenusi diena“ (2026-11-17 atvejis: rodoma nauja data, bet visų pakopos fondų vertės lygiai tokios pat kaip
ankstesnę dieną) taip pat laikoma nepaskelbta.

Gavėjai – GitHub Secret SEB_ALERT_TO (kableliais). Jei jo nėra – bandomasis laiškas tik savininkui
(RECIPIENT_EMAIL) su žyme [TESTAS]. Siunčiama per tą pačią Gmail dėžutę kaip vakaro laiškas (GMAIL_USER/PASSWORD).

    python tools/seb_alert.py precheck   # 0 = nieko daryti nereikia, 10 = reikia gyvos patikros (naršyklė)
    python tools/seb_alert.py run        # gyva patikra ir laiškas (jei reikia)
    python tools/seb_alert.py test       # bandomasis laiškas dabar visiems gavėjams (Actions → SEB 16:30 alert → test)
    python tools/seb_alert.py preview    # laiško tekstas pagal mūsų duomenis (be naršyklės, be siuntimo)
„Šiandien jau tikrinta“ – pagal sėkmingus šios darbo eigos paleidimus (GitHub API), ne failą saugykloje.
    python tools/seb_alert.py wait       # laukia iki 16:30 Vilniaus laiku
"""
import os
import re
import smtplib
import sys
import time
from datetime import date, datetime
from email.mime.text import MIMEText
from email.utils import formatdate
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

import fund_links  # noqa: E402
import navdays  # noqa: E402
import update as u  # noqa: E402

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
LATE = ROOT / "data" / "seb_late.csv"   # visi atvejai, kai 16:30 SEB duomenys dar nebuvo paskelbti (laiške – sąrašas)
MIN_FUNDS = 10   # iš 12; mažiau – puslapis nuskaitytas nepilnai, nieko nesiunčiame


def now():
    return datetime.now(u.TZ)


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
    expected = u.expected_date(today).isoformat()
    hist = history()
    late = [f for f in PILLAR if not hist.get(f) or hist[f][-1][0] < expected]
    if not late:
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
    """Savininko tekstas (2026-12-15) – trumpas ir aiškus, be papildomų detalių."""
    subject = "SEB duomenys 16:30 dar nepaskelbti"
    body = "Sveiki,\n\ninformuoju, kad 16:30 SEB duomenys dar nepaskelbti."
    days = late_days()
    if not test and checked.strftime("%Y-%m-%d") not in days:
        days.append(checked.strftime("%Y-%m-%d"))
    if days:   # savininkas 2026-12-15: „for fun“ – visi vėlavimo atvejai
        body += (f"\n\nVisi atvejai, kai 16:30 SEB duomenys dar nebuvo paskelbti (iš viso {len(days)}):\n"
                 + "\n".join(f"  {d}" for d in sorted(days)))
    if test:
        subject = "[TESTAS] " + subject
    return subject, body


def late_days() -> list:
    try:
        import csv
        return [r["date"] for r in csv.DictReader(LATE.open(encoding="utf-8")) if r.get("date")]
    except OSError:
        return []


def log_late(checked: datetime) -> None:
    d = checked.strftime("%Y-%m-%d")
    if d not in late_days():
        with LATE.open("a", encoding="utf-8") as f:
            f.write(f"{d},{checked:%H:%M},automatinė patikra\n")


def send(subject: str, body: str, to: list) -> None:
    user, password = os.getenv("GMAIL_USER", "").strip(), os.getenv("GMAIL_PASSWORD", "").strip()
    msg = MIMEText(body, "plain", "utf-8")
    msg["Subject"], msg["From"], msg["To"], msg["Date"] = subject, user, ", ".join(to), formatdate(localtime=True)
    # Svarbumo žyma (savininkas 2026-12-15): Outlook rodo raudoną „!“ (Importance: High)
    msg["Importance"], msg["X-Priority"], msg["X-MSMail-Priority"], msg["Priority"] = "High", "1 (Highest)", "High", "urgent"
    with smtplib.SMTP_SSL("smtp.gmail.com", 465, timeout=60) as smtp:
        smtp.login(user, password)
        smtp.sendmail(user, to, msg.as_string())


def recipients() -> tuple:
    to = [a.strip() for a in os.getenv("SEB_ALERT_TO", "").split(",") if a.strip()]
    if to:
        return to, False
    return [a.strip() for a in os.getenv("RECIPIENT_EMAIL", "").split(",") if a.strip()], True


def unreadable() -> int:
    """Puslapis neatsidarė – laiškas tik savininkui (ne kolegoms), kad patikrintų ranka."""
    to = [a.strip() for a in os.getenv("RECIPIENT_EMAIL", "").split(",") if a.strip()]
    if not (to and os.getenv("GMAIL_USER") and os.getenv("GMAIL_PASSWORD")):
        print("Gmail nustatymų nėra – savininkui neparašyta.")
        return 1
    send("SEB 16:30: puslapio patikrinti nepavyko",
         "Sveiki,\n\n16:30 SEB fondų puslapio (e.seb.lt) atidaryti nepavyko, todėl nežinome, ar SEB duomenys paskelbti. "
         "Kolegoms laiškas nesiųstas. Patikrinkite ranka.", to)
    print("Puslapis neatsidarė – parašyta tik savininkui.")
    return 0


def run() -> int:
    need, why = precheck()
    print(why)
    if not need:
        return 0
    expected = u.expected_date(now().date()).isoformat()
    page, err = {}, ""
    for attempt in (1, 2):
        try:
            page = read_page()
            err = "" if len(page) >= MIN_FUNDS else f"rasta tik {len(page)} fondų iš {len(PILLAR)}"
        except Exception as e:  # noqa: BLE001 – mūsų nesėkmė ≠ SEB nepaskelbė
            err = repr(e)
        if not err:
            break
        print(f"SEB puslapio nuskaityti nepavyko ({err}), bandymas {attempt}.")
        if attempt == 1:
            time.sleep(60)
    if err:
        return unreadable()
    res = assess(page, history(), expected)
    if not res["late"] and not res["stale"]:
        print(f"SEB puslapyje visi fondai turi {expected} vertes – laiško nereikia.")
        return 0
    to, test = recipients()
    subject, body = compose(res, expected, now(), test)
    print(subject, "\n", body, sep="\n")
    if not (to and os.getenv("GMAIL_USER") and os.getenv("GMAIL_PASSWORD")):
        print("Gmail nustatymų nėra – laiškas neišsiųstas.")
        return 1
    send(subject, body, to)
    log_late(now())
    print(f"Išsiųsta {len(to)} gavėjams.")
    return 0


def test() -> int:
    """Bandomasis laiškas dabar (be laukimo ir patikrų) visiems SEB_ALERT_TO gavėjams (savininkas 2026-12-15:
    testą gauna ir amoperations); jei SEB_ALERT_TO nėra – RECIPIENT_EMAIL."""
    to = recipients()[0]
    subject, body = compose({}, "", now(), test=True)
    body += "\n\n(Bandomasis laiškas – tikrinama, ar laiškas pasiekia gavėją. Tikras laiškas be žymės [TESTAS].)"
    send(subject, body, to)
    print(f"Bandomasis laiškas išsiųstas {len(to)} gavėjui(-ams).")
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
    if cmd == "wait":
        import time
        t = now()
        left = (t.replace(hour=DEADLINE[0], minute=DEADLINE[1], second=0, microsecond=0) - t).total_seconds()
        print(f"Vilnius {t:%H:%M} – laukiama {max(0, int(left)) // 60} min.")
        time.sleep(max(0, left) + 5)
        sys.exit(0)
    if cmd == "precheck":
        need, why = precheck()
        print(why)
        sys.exit(10 if need else 0)
    sys.exit(run() if cmd == "run" else test() if cmd == "test" else preview())
