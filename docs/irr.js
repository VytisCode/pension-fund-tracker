/* ---------- IRR istorija (savininkas 2026-12-29): LB skelbia tik paskutinio ketvirčio II pakopos fondų IRR, čia – visi ketvirčiai ----------
   Skaičiuoja irr.py (LB metodika atkartota iš LB failo, patikra – `python irr.py check`) → docs/data_irr.js (IRRD), kraunama atidarius skirtuką.
   IRRD.funds[].x[kaupimas][laikotarpis][i] = [IRR %, sukaupta €, įmokėta €, pirmos įmokos nr., įmokų skaičius] arba 0; i – IRRD.ends dienos.
   Spalva ir vieta – tik tarp tos pačios grupės fondų, pradėjusių tuo pačiu metu (kitaip lyginami skirtingi rinkos laikotarpiai).
   Excel – įrodymų failas: „Įmokos“ (DU ir tarifai – mėlyni), „Vieneto vertės“, kiekvienam laikotarpiui lapas su pinigų srautais ir XIRR formule. */
const IRT = {
  lt: { tab: 'IRR (įmokų grąža)', lead: 'Kiek per metus vidutiniškai uždirbo žmogaus, kas mėnesį mokančio įmokas nuo vidutinio atlyginimo, pinigai. Lietuvos bankas skelbia tik paskutinį ketvirtį, todėl visa istorija suskaičiuota pagal jo metodiką iš fondų vienetų verčių.',
    cols: { y: 'Metų pabaigos', q8: 'Paskutiniai 8 ketv.', q: 'Visi ketvirčiai' }, sv: { max: 'Visa įmoka (3 % + 1,5 %)', min: 'Laipsniškas kaupimas' },
    win: { 0: 'Nuo fondo pradžios (LB)', 3: 'Paskutinių 3 m. įmokos', 5: 'Paskutinių 5 m. įmokos' }, m: { 0: 'IRR, %', 1: 'Sukaupta, €', 3: 'Uždirbta, €' },
    fund: 'Fondas', rank: 'Vieta', rankT: 'Vieta grupėje pagal paskutinio stulpelio IRR; lyginami tik tuo pačiu metu pradėję fondai', wa: 'Svertinis vidurkis', avg: 'Vidurkis', from: d => `nuo ${d}`, pres: 'Turto išsaugojimo fondai', born: g => `Gimę ${g} m.`, all: 'Visi fondai, svertinis vidurkis',
    cap: 'Spalva – skirtumas nuo tos pačios grupės fondų paprasto vidurkio: žalia – daugiau, raudona – mažiau. Fondai, pradėję vėliau už kitus, nespalvinami ir į vietas neįtraukiami, nes jų įmokos dirbo kitu rinkos laikotarpiu; palyginti su visais galima pasirinkus 3 metų įmokas. „–“ – fondas dar neveikė viso laikotarpio arba veikė trumpiau nei metus.',
    ok: (q, a, b, k, n, m, w) => `Patikra su ${q} Lietuvos banko ketvirčių lentelėmis (${a} – ${b}): ${k} iš ${n} fondų IRR skiriasi mažiau nei 0,05 p. p.; didžiausias skirtumas ${m} p. p. (${w})`,
    fxH: 'Kaip skaičiuojama', fx: ['Įmoka per mėnesį = 3 % vidutinio atlyginimo prieš mokesčius (buvusio prieš 2 mėn.) + 1,5 % paskata nuo užpraeitų metų vidutinio atlyginimo.', 'Pervedimo dieną už įmoką „perkami“ fondo vienetai tos dienos verte. Sukaupta = visi vienetai × vieneto vertė laikotarpio pabaigoje.', 'IRR – tokia metinė norma, su kuria visos įmokos, kiekviena nuo savo dienos, užauga iki sukauptos sumos (Excel funkcija XIRR).'],
    ex: (f, d, n, p, v, r) => `Pavyzdys, ${f}, ${d}: įmokų – ${n}, iš viso ${p} → sukaupta ${v}. Tiek būtų, jei kiekviena įmoka augtų po ${r} per metus.`,
    lim: 'Tai skaičiavimas pavyzdiniam dalyviui, kuris visą laiką buvo tame pačiame fonde ir gavo vidutinį atlyginimą. Tikro žmogaus rezultatas priklauso nuo jo įmokų ir fondų keitimo. Pirmųjų metų IRR labai svyruoja, nes pinigai investuoti trumpai. 1954–1960 m. gimusiųjų fondų (veikė iki 2025 m.) vienetų verčių neturime, todėl istorijoje jų nėra; LB skaičiai matomi LB lentelėje.',
    tip: (n, p, v, g, r) => `Įmokų – ${n}, iš viso ${p} → ${v} (uždirbta ${g}). IRR ${r} per metus`, diff: (x, a) => `Vidurkis ${a}, skirtumas ${x} p. p.`,
    lbH: 'Lietuvos banko lentelė ir mūsų patikra', lbCap: 'Kairėje – Lietuvos banko paskelbti skaičiai, dešinėje – mūsų to paties laikotarpio IRR. 2020–2021 m. ir 2023 m. pabaigos – 2024 m. pirmo pusmečio lentelėse LB naudojo kiek kitokias įmokų sumas nei vėliau, todėl skirtumai didesni. Allianz turto išsaugojimo fondo IRR nuo 2022-12-31 iki 2025-06-30 LB lentelėse nesutampa ir su paties LB skelbiama to fondo grąža, tad tikėtina klaida LB faile.', lbTh: ['Fondas', 'Veikia', 'Dalyviai', 'Turtas, mln. €', 'Sukaupta, €', 'Įmokėta, €', 'Uždirbta, €', 'LB IRR', 'Mūsų IRR', 'Skirtumas, p. p.'], date: 'Data',
    oldH: 'Iki 2019 m. veikę fondai (Lietuvos bankas, 2018-12-31)', oldCap: 'Lietuvos banko skaičiai fondams, kurie veikė iki gyvenimo ciklo fondų atsiradimo. Naujesnių duomenų nebus, nes fondai pertvarkyti.', oldTh: ['Fondas', 'Veikė, m.', 'Sukaupta, €', 'Pervesta, €', 'IRR'],
    oldS: { 'Nuo veiklos pradžios': 'Nuo pradžios', 'Per 5 m.': 'Per 5 m.', 'Per 3 m.': 'Per 3 m.' }, oldP: 'su papildoma dalyvio įmoka',
    src: 'Šaltiniai: Lietuvos bankas (IRR failai, grynieji aktyvai), valdytojų vieneto vertės, Valstybės duomenų agentūra (atlyginimai), Sodros pervedimo dienos.', est: 'Naujausio ketvirčio atlyginimas dar nepaskelbtas, todėl paskutinėms įmokoms naudojamas paskutinis žinomas.',
    load: 'Kraunama…', none: 'IRR duomenų nepavyko įkelti.', xl: 'Excel (formulės)', xlName: 'II_pakopos_IRR_istorija' },
  en: { tab: 'IRR (return on contributions)', lead: 'The average yearly return on the money of a person who contributes every month from the average wage. The Bank of Lithuania publishes only the latest quarter, so the full history is calculated by its method from fund unit values.',
    cols: { y: 'Year ends', q8: 'Last 8 quarters', q: 'All quarters' }, sv: { max: 'Full contribution (3% + 1.5%)', min: 'Gradual saving' },
    win: { 0: 'Since fund start (BoL)', 3: 'Contributions of last 3 y', 5: 'Contributions of last 5 y' }, m: { 0: 'IRR, %', 1: 'Accumulated, €', 3: 'Earned, €' },
    fund: 'Fund', rank: 'Rank', rankT: 'Rank in the group by IRR in the last column; only funds that started at the same time are compared', wa: 'Weighted average', avg: 'Average', from: d => `since ${d}`, pres: 'Asset preservation funds', born: g => `Born ${g}`, all: 'All funds, weighted average',
    cap: 'Colour – difference from the simple average of the same group: green – above, red – below. Funds that started later than the others are not coloured or ranked, because their contributions worked in a different market period; choose the 3-year contributions to compare all. “–” – the fund did not operate for the whole period or operated for less than a year.',
    ok: (q, a, b, k, n, m, w) => `Check against ${q} quarterly Bank of Lithuania tables (${a} – ${b}): ${k} of ${n} fund IRRs differ by less than 0.05 pp; the largest difference is ${m} pp (${w})`,
    fxH: 'How it is calculated', fx: ['Monthly contribution = 3% of the average gross wage (of 2 months earlier) + 1.5% incentive on the average wage of the year before last.', 'On the transfer day the contribution “buys” fund units at that day’s value. Accumulated = all units × unit value at the end of the period.', 'IRR is the yearly rate at which all contributions, each from its own day, grow to the accumulated amount (Excel function XIRR).'],
    ex: (f, d, n, p, v, r) => `Example, ${f}, ${d}: ${n} contributions, ${p} in total → ${v} accumulated. The same as if every contribution grew by ${r} a year.`,
    lim: 'This is a calculation for a model participant who stayed in the same fund and earned the average wage. A real person’s result depends on their contributions and fund switches. IRR of the first years swings a lot because the money has been invested briefly. We have no unit values for the funds of people born 1954–1960 (operated until 2025), so they are not in the history; the Bank’s figures are in the table below.',
    tip: (n, p, v, g, r) => `${n} contributions: ${p} → ${v} (earned ${g}). IRR ${r} a year`, diff: (x, a) => `Average ${a}, difference ${x} pp`,
    lbH: 'Bank of Lithuania table and our check', lbCap: 'On the left – figures published by the Bank of Lithuania, on the right – our IRR for the same period. In the tables of 2020–2021 and of end-2023 to mid-2024 the Bank used slightly different contribution amounts than later, so the differences are larger. For the Allianz asset preservation fund, the IRR in the tables from 2022-12-31 to 2025-06-30 does not fit the Bank’s own published return of that fund, so an error in the Bank’s file is likely.', lbTh: ['Fund', 'Operating', 'Participants', 'Assets, € m', 'Accumulated, €', 'Paid in, €', 'Earned, €', 'BoL IRR', 'Our IRR', 'Difference, pp'], date: 'Date',
    oldH: 'Funds that operated until 2019 (Bank of Lithuania, 2018-12-31)', oldCap: 'Bank of Lithuania figures for the funds that existed before the life-cycle funds. There will be no newer data because the funds were reorganised.', oldTh: ['Fund', 'Operated, y', 'Accumulated, €', 'Transferred, €', 'IRR'],
    oldS: { 'Nuo veiklos pradžios': 'Since start', 'Per 5 m.': 'Over 5 y', 'Per 3 m.': 'Over 3 y' }, oldP: 'with additional participant contribution',
    src: 'Sources: Bank of Lithuania (IRR files, net assets), unit values of the managers, State Data Agency (wages), Sodra transfer days.', est: 'The wage of the latest quarter is not published yet, so the last known one is used for the latest contributions.',
    load: 'Loading…', none: 'IRR data could not be loaded.', xl: 'Excel (formulas)', xlName: 'Pillar_II_IRR_history' } };
IRT.lv = { ...IRT.en, tab: 'IRR (iemaksu ienesīgums)', lead: 'Vidējais gada ienesīgums cilvēkam, kurš katru mēnesi veic iemaksas no vidējās algas. Lietuvas Banka publicē tikai pēdējo ceturksni, tāpēc visa vēsture aprēķināta pēc tās metodikas no fondu daļu vērtībām.',
  cols: { y: 'Gadu beigas', q8: 'Pēdējie 8 ceturkšņi', q: 'Visi ceturkšņi' }, sv: { max: 'Pilna iemaksa (3 % + 1,5 %)', min: 'Pakāpeniska uzkrāšana' }, win: { 0: 'Kopš fonda sākuma (LB)', 3: 'Pēdējo 3 g. iemaksas', 5: 'Pēdējo 5 g. iemaksas' }, m: { 0: 'IRR, %', 1: 'Uzkrāts, €', 3: 'Nopelnīts, €' },
  fund: 'Fonds', rank: 'Vieta', wa: 'Vidējais svērtais', avg: 'Vidēji', from: d => `kopš ${d}`, pres: 'Aktīvu saglabāšanas fondi', born: g => `Dzimuši ${g}`, all: 'Visi fondi, vidējais svērtais', fxH: 'Kā aprēķina',
  lbH: 'Lietuvas Bankas tabula un mūsu pārbaude', oldH: 'Fondi, kas darbojās līdz 2019. gadam (Lietuvas Banka, 2018-12-31)', date: 'Datums', load: 'Ielādē…', xl: 'Excel (formulas)',
  lbTh: ['Fonds', 'Darbojas', 'Dalībnieki', 'Aktīvi, milj. €', 'Uzkrāts, €', 'Iemaksāts, €', 'Nopelnīts, €', 'LB IRR', 'Mūsu IRR', 'Starpība, p. p.'], oldTh: ['Fonds', 'Darbojās, g.', 'Uzkrāts, €', 'Pārskaitīts, €', 'IRR'],
  oldS: { 'Nuo veiklos pradžios': 'Kopš sākuma', 'Per 5 m.': '5 gados', 'Per 3 m.': '3 gados' }, oldP: 'ar dalībnieka papildu iemaksu',
  cap: 'Krāsa – starpība no tās pašas grupas fondu vidējā: zaļa – vairāk, sarkana – mazāk. Fondi, kas sāka vēlāk, netiek krāsoti un ranžēti, jo to iemaksas strādāja citā tirgus periodā; visus var salīdzināt, izvēloties 3 gadu iemaksas. “–” – fonds nav darbojies visu periodu vai darbojies mazāk nekā gadu.',
  ok: (q, a, b, k, n, m, w) => `Pārbaude ar ${q} Lietuvas Bankas ceturkšņa tabulām (${a} – ${b}): ${k} no ${n} fondu IRR atšķiras mazāk nekā par 0,05 p. p.; lielākā starpība ${m} p. p. (${w})` };
Object.assign(IRT.lv, { rankT: 'Vieta grupā pēc pēdējās kolonnas IRR; salīdzina tikai vienlaikus sākušus fondus',
  fx: ['Mēneša iemaksa = 3 % no vidējās bruto algas (pirms 2 mēnešiem) + 1,5 % stimuls no aizpagājušā gada vidējās algas.', 'Pārskaitījuma dienā par iemaksu “pērk” fonda daļas pēc tās dienas vērtības. Uzkrāts = visas daļas × daļas vērtība perioda beigās.', 'IRR ir gada likme, ar kuru visas iemaksas, katra no savas dienas, izaug līdz uzkrātajai summai (Excel funkcija XIRR).'],
  ex: (f, d, n, p, v, r) => `Piemērs, ${f}, ${d}: iemaksu skaits ${n}, kopā ${p} → uzkrāts ${v}. Tikpat, ja katra iemaksa augtu par ${r} gadā.`,
  lim: 'Tas ir aprēķins parauga dalībniekam, kurš visu laiku bija vienā fondā un saņēma vidējo algu. Īsta cilvēka rezultāts ir atkarīgs no viņa iemaksām un fondu maiņas. Pirmo gadu IRR ļoti svārstās, jo nauda ieguldīta neilgi. 1954.–1960. gadā dzimušo fondu (darbojās līdz 2025. gadam) daļu vērtību mums nav, tāpēc tie nav parādīti.',
  tip: (n, p, v, g, r) => `Iemaksas: ${n}, kopā ${p} → ${v} (nopelnīts ${g}). IRR ${r} gadā`, diff: (x, a) => `Vidēji ${a}, starpība ${x} p. p.`, lbCap: 'Kreisajā pusē – Lietuvas Bankas publicētie skaitļi, labajā – mūsu IRR tam pašam periodam. 2020.–2021. gada un 2023. gada beigu – 2024. gada vidus tabulās banka izmantoja nedaudz citas iemaksu summas nekā vēlāk. Allianz aktīvu saglabāšanas fonda IRR no 2022-12-31 līdz 2025-06-30 neatbilst pašas bankas publicētajam šī fonda ienesīgumam, tāpēc iespējama kļūda bankas failā.',
  oldCap: 'Lietuvas Bankas skaitļi fondiem, kas pastāvēja pirms dzīves cikla fondiem. Jaunāku datu nebūs, jo fondi ir pārveidoti.', none: 'IRR datus neizdevās ielādēt.', est: 'Pēdējā ceturkšņa alga vēl nav publicēta, tāpēc pēdējām iemaksām izmantota pēdējā zināmā.',
  src: 'Avoti: Lietuvas Banka (IRR faili, neto aktīvi), pārvaldītāju daļu vērtības, Valsts datu aģentūra (algas), Sodra pārskaitījumu dienas.' });
IRT.et = { ...IRT.en, tab: 'IRR (sissemaksete tootlus)', lead: 'Keskmine aastane tootlus inimesele, kes teeb iga kuu sissemakseid keskmiselt palgalt. Leedu Pank avaldab ainult viimase kvartali, seetõttu on kogu ajalugu arvutatud tema metoodika järgi fondiosakute väärtustest.',
  cols: { y: 'Aastate lõpud', q8: 'Viimased 8 kvartalit', q: 'Kõik kvartalid' }, sv: { max: 'Täississemakse (3% + 1,5%)', min: 'Järkjärguline kogumine' }, win: { 0: 'Fondi algusest (LB)', 3: 'Viimase 3 a sissemaksed', 5: 'Viimase 5 a sissemaksed' }, m: { 0: 'IRR, %', 1: 'Kogutud, €', 3: 'Teenitud, €' },
  fund: 'Fond', rank: 'Koht', wa: 'Kaalutud keskmine', avg: 'Keskmine', from: d => `alates ${d}`, pres: 'Vara säilitamise fondid', born: g => `Sündinud ${g}`, all: 'Kõik fondid, kaalutud keskmine', fxH: 'Kuidas arvutatakse',
  lbH: 'Leedu Panga tabel ja meie kontroll', oldH: 'Enne 2019. aastat tegutsenud fondid (Leedu Pank, 2018-12-31)', date: 'Kuupäev', load: 'Laadimine…', xl: 'Excel (valemid)',
  lbTh: ['Fond', 'Tegutseb', 'Osalejad', 'Varad, mln €', 'Kogutud, €', 'Sisse makstud, €', 'Teenitud, €', 'LB IRR', 'Meie IRR', 'Vahe, pp'], oldTh: ['Fond', 'Tegutses, a', 'Kogutud, €', 'Üle kantud, €', 'IRR'],
  oldS: { 'Nuo veiklos pradžios': 'Algusest', 'Per 5 m.': '5 aastat', 'Per 3 m.': '3 aastat' }, oldP: 'osaleja lisamaksega',
  cap: 'Värv – erinevus sama grupi fondide keskmisest: roheline – üle, punane – alla. Hiljem alustanud fonde ei värvita ega järjestata, sest nende sissemaksed töötasid teisel turuperioodil; kõiki saab võrrelda, valides 3 aasta sissemaksed. “–” – fond ei tegutsenud kogu perioodi või tegutses alla aasta.',
  ok: (q, a, b, k, n, m, w) => `Kontroll ${q} Leedu Panga kvartalitabeliga (${a} – ${b}): ${n} fondi IRR-ist erineb ${k} alla 0,05 pp; suurim erinevus ${m} pp (${w})` };
Object.assign(IRT.et, { rankT: 'Koht grupis viimase veeru IRR järgi; võrreldakse ainult samal ajal alustanud fonde',
  fx: ['Kuumakse = 3% keskmisest brutopalgast (2 kuud varem) + 1,5% toetus üle-eelmise aasta keskmiselt palgalt.', 'Ülekande päeval “ostetakse” makse eest fondiosakuid selle päeva väärtusega. Kogutud = kõik osakud × osaku väärtus perioodi lõpus.', 'IRR on aastane määr, millega kõik maksed, igaüks oma päevast, kasvavad kogutud summani (Exceli funktsioon XIRR).'],
  ex: (f, d, n, p, v, r) => `Näide, ${f}, ${d}: makseid ${n}, kokku ${p} → kogutud ${v}. Sama, kui iga makse kasvaks ${r} aastas.`,
  lim: 'See on arvutus näidisosalejale, kes oli kogu aeg samas fondis ja sai keskmist palka. Tegeliku inimese tulemus sõltub tema maksetest ja fondivahetustest. Esimeste aastate IRR kõigub palju, sest raha on olnud investeeritud lühikest aega. 1954–1960 sündinute fondide (tegutsesid 2025. aastani) osakuväärtusi meil ei ole, seetõttu neid ei näidata.',
  tip: (n, p, v, g, r) => `Makseid ${n}, kokku ${p} → ${v} (teenitud ${g}). IRR ${r} aastas`, diff: (x, a) => `Keskmine ${a}, vahe ${x} pp`, lbCap: 'Vasakul – Leedu Panga avaldatud arvud, paremal – meie IRR samal perioodil. 2020.–2021. aasta ning 2023. aasta lõpu – 2024. aasta keskpaiga tabelites kasutas pank veidi teisi maksesummasid kui hiljem. Allianzi vara säilitamise fondi IRR ei sobi 2022-12-31 kuni 2025-06-30 panga enda avaldatud selle fondi tootlusega, seega on panga failis tõenäoliselt viga.',
  oldCap: 'Leedu Panga arvud fondide kohta, mis tegutsesid enne elutsüklifonde. Uuemaid andmeid ei tule, sest fondid korraldati ümber.', none: 'IRR andmeid ei õnnestunud laadida.', est: 'Viimase kvartali palk ei ole veel avaldatud, seetõttu kasutatakse viimaste maksete puhul viimast teadaolevat.',
  src: 'Allikad: Leedu Pank (IRR failid, netovarad), fondivalitsejate osakuväärtused, Riigi andmeagentuur (palgad), Sodra ülekandepäevad.' });
const irT = () => IRT[ulang] || IRT[lang] || IRT.en;
const IR = { c: 'y', k: 'max', w: 0, m: 0, d: null, os: 'Nuo veiklos pradžios', op: 0, open: false, done: false };
const irE = (v, p = 0) => v == null ? '–' : num(v, p) + ' €', irP = v => v == null ? '–' : num(v, 2) + pctSfx(), irS = (v, p = 2) => { const r = +v.toFixed(p); return (r > 0 ? '+' : r < 0 ? '−' : '') + num(Math.abs(r), p); };
const irName = f => `<span class="sw" style="background:${colorOf(f.p)}"></span>${hEsc(labelOf(f.p))}`;
const irGrp = g => g === 'turto' ? irT().pres : irT().born(g.replace('-', '–'));
const irGroups = () => [...new Set(IRRD.funds.map(f => f.g))];
const irVal = (c, m) => !c ? null : m === 3 ? c[1] - c[2] : c[m];
const irPer = x => lang === 'lt' ? x : String(x).replace(/m\./, ulang === 'lv' ? 'g.' : ulang === 'et' ? 'a' : 'y').replace(/mėn\./, ulang === 'lv' ? 'mēn.' : ulang === 'et' ? 'k' : 'm');   // „7 m. 6 mėn.“
const IR_OG = [[/^KONS/, 'Conservative funds', 'Konservatīvie fondi', 'Konservatiivsed fondid'], [/^MAŽ/, 'Up to 30% equities', 'Akcijas līdz 30 %', 'Aktsiaid kuni 30%'], [/^VID/, '30–70% equities', 'Akcijas 30–70 %', 'Aktsiaid 30–70%'], [/^AKC/, '70–100% equities', 'Akcijas 70–100 %', 'Aktsiaid 70–100%'], [/^GYV/, 'Life-cycle funds', 'Dzīves cikla fondi', 'Elutsüklifondid']];
const irOg = g => { const r = IR_OG.find(x => x[0].test(g)); return lang === 'lt' || !r ? (g.charAt(0) + g.slice(1).toLowerCase()).replace('fonai', 'fondai') : r[ulang === 'lv' ? 2 : ulang === 'et' ? 3 : 1]; };
function irCols() {                                        // rodomų laikotarpių numeriai (IRRD.ends)
  const E = IRRD.ends, n = E.length, yr = E.map((d, i) => i).filter(i => i === n - 1 || iso(E[i]).endsWith('-12-31'));
  const lq = E.length - (iso(E[n - 1]).match(/-(03-31|06-30|09-30|12-31)$/) ? 1 : 2);   // paskutinis pilnas ketvirtis
  return IR.c === 'y' ? [...new Set([...yr, lq])].sort((a, b) => a - b) : IR.c === 'q8' ? E.map((d, i) => i).slice(-9) : E.map((d, i) => i);
}
/* palyginami fondai: tos pačios grupės, turintys skaičių ir pradėję tuo pačiu metu (dauguma), kai skaičiuojama nuo fondo pradžios */
function irPeers(fs, i) {
  const h = fs.filter(f => f.x[IR.k][IR.w][i]); if (IR.w) return h;
  const s0 = Math.min(...h.map(f => f.s)); return h.filter(f => f.s - s0 < 60);
}
function irWavg(fs, i) { const h = fs.filter(f => f.x[IR.k][IR.w][i]); return h.length && h.every(f => f.na[i]) ? h.reduce((a, f) => a + f.x[IR.k][IR.w][i][0] * f.na[i], 0) / h.reduce((a, f) => a + f.na[i], 0) : null; }
const irAvg = (P, i) => P.length ? P.reduce((a, f) => a + irVal(f.x[IR.k][IR.w][i], IR.m), 0) / P.length : null;
const irSeg = (k, o, cur) => `<div class="seg" role="group" data-ir="${k}">${Object.entries(o).map(([v, l]) => `<button type="button" data-v="${v}" aria-pressed="${String(cur) === v}">${hEsc(l)}</button>`).join('')}</div>`;

function irLbCheck() {                                     // naujausias LB failas ir mūsų to paties laikotarpio skaičiai
  const L = IRRD.lb.find(x => x.d === IR.d) || IRRD.lb[IRRD.lb.length - 1]; if (!L) return null;
  const i = IRRD.ends.indexOf(L.d), rows = (L.x[IR.k] || { r: [] }).r.map(r => { const f = IRRD.funds.find(x => x.p === r[0] && x.g === r[1]), c = f && i >= 0 ? f.x[IR.k][0][i] : null; return { r, f, our: c ? c[0] : null }; });
  const v = rows.filter(x => x.our != null); return { L, i, rows, n: v.length, mx: v.length ? Math.max(...v.map(x => Math.abs(x.our - x.r[4]))) : null };
}
function irAll() {                                          // visi LB failai prieš mūsų skaičius (pasirinktas kaupimo variantas)
  let n = 0, ok = 0, mx = 0, mw = ''; const D = [];
  IRRD.lb.forEach(L => { const i = IRRD.ends.indexOf(L.d); if (i < 0) return; let k = 0;
    (L.x[IR.k] || { r: [] }).r.forEach(r => { const f = IRRD.funds.find(x => x.p === r[0] && x.g === r[1]), c = f && f.x[IR.k][0][i]; if (!c) return; const df = Math.abs(c[0] - r[4]); n++; k++; if (df < 0.05) ok++; if (df > mx) { mx = df; mw = `${labelOf(f.p)}, ${irGrp(f.g)}, ${iso(L.d)}`; } });
    if (k) D.push(L.d); });
  return { n, ok, mx, mw, q: D.length, a: Math.min(...D), b: Math.max(...D) };
}
function renderIrr() {
  const sec = document.getElementById('irrSec'); if (!sec) return; const t = irT(), B = document.getElementById('irrBody');
  document.getElementById('irrTitle').textContent = t.tab; document.getElementById('irrLead').textContent = t.lead;
  if (typeof IRRD === 'undefined') { B.innerHTML = `<p class="lead">${IR.err ? t.none : t.load}</p>`; return; }
  const C = irCols(), last = C[C.length - 1], F = IRRD.funds, pcm = IR.m === 0;
  const hd = i => { const s = iso(IRRD.ends[i]); return IR.c === 'y' && s.endsWith('-12-31') ? s.slice(0, 4) : s.replace(/-/g, '.'); };
  const head = `<thead><tr><th class="l">${t.fund}</th>${C.map(i => `<th title="${iso(IRRD.ends[i])}">${hd(i)}</th>`).join('')}<th title="${hEsc(t.rankT)}">${t.rank}</th></tr></thead>`;
  let tb = '';
  irGroups().forEach(g => {
    const fs = F.filter(f => f.g === g), P = C.map(i => irPeers(fs, i)), A = C.map((i, j) => irAvg(P[j], i));
    if (!fs.some(f => C.some(i => f.x[IR.k][IR.w][i]))) return;
    tb += `<tr class="irg"><td class="l"><b>${hEsc(irGrp(g))}</b><small>${pcm ? t.wa : t.avg}</small></td>${C.map((i, j) => { const v = pcm ? irWavg(fs, i) : A[j]; return `<td>${v == null ? '–' : pcm ? num(v, 2) : num(v, 0)}</td>`; }).join('')}<td></td></tr>`;
    const lp = P[P.length - 1], rk = lp.slice().sort((a, b) => b.x[IR.k][IR.w][last][0] - a.x[IR.k][IR.w][last][0]);
    fs.forEach(f => { const late = !IR.w && f.s - Math.min(...fs.map(x => x.s)) > 60;
      tb += `<tr class="${f.p === 'SEB' ? 'irs' : ''}"><td class="l">${irName(f)}${late ? `<small>${t.from(iso(f.s).slice(0, 7))}</small>` : ''}</td>` + C.map((i, j) => {
        const c = f.x[IR.k][IR.w][i], v = irVal(c, IR.m); if (v == null) return '<td class="na">–</td>';
        const pe = P[j].includes(f) && P[j].length > 1, d = pe ? v - A[j] : null, h = d == null ? '' : ` style="background:${heatColor(pcm ? d * 2.5 : d / A[j] * 100 * (IR.m === 1 ? 1 : .3))}"`;
        const tp = t.tip(c[4], irE(c[2], 2), irE(c[1], 2), irE(c[1] - c[2], 2), irP(c[0])) + (pe && pcm ? '\n' + t.diff(irS(d), irP(A[j])) : '');
        return `<td${h} title="${hEsc(tp)}">${pcm ? num(v, 2) : num(v, 0)}</td>`; }).join('') + `<td class="irk">${rk.includes(f) && rk.length > 1 ? `${rk.indexOf(f) + 1}<small>/${rk.length}</small>` : '–'}</td></tr>`; });
  });
  if (pcm) tb += `<tr class="irg"><td class="l"><b>${t.all}</b></td>${C.map(i => { const v = irWavg(F, i); return `<td>${v == null ? '–' : num(v, 2)}</td>`; }).join('')}<td></td></tr>`;
  const K = irLbCheck(), xf = F.find(f => f.p === 'SEB' && f.g === '1982-1988'), xc = xf && xf.x[IR.k][IR.w][last];
  const Z = IRRD.lb.length ? irAll() : null, chk = Z && Z.n ? t.ok(Z.q, iso(Z.a), iso(Z.b), num(Z.ok, 0), num(Z.n, 0), num(Z.mx, 2), Z.mw) : '';
  // LB lentelė
  let lbT = '';
  if (K) { let g0 = null; K.rows.forEach(({ r, f, our }) => {
    if (r[1] !== g0) { g0 = r[1]; const a = K.L.x[IR.k].avg[g0]; lbT += `<tr class="irg"><td class="l" colspan="7"><b>${hEsc(irGrp(g0))}</b><small>${t.wa}</small></td><td>${irP(a)}</td><td>${irP(K.i >= 0 ? (x => { const h = F.filter(q => q.g === g0 && q.x[IR.k][0][K.i]); return h.length && h.every(q => q.na[K.i]) ? h.reduce((s, q) => s + q.x[IR.k][0][K.i][0] * q.na[K.i], 0) / h.reduce((s, q) => s + q.na[K.i], 0) : null; })() : null)}</td><td></td></tr>`; }
    lbT += `<tr class="${r[0] === 'SEB' ? 'irs' : ''}"><td class="l">${irName({ p: r[0] })}</td><td>${hEsc(irPer(r[7]))}</td><td>${num(r[6], 0)}</td><td>${num(r[5], 1)}</td><td>${num(r[2], 0)}</td><td>${num(r[3], 0)}</td><td>${num(r[2] - r[3], 0)}</td><td><b>${irP(r[4])}</b></td><td>${irP(our)}</td><td>${our == null ? '–' : irS(our - r[4], 3)}</td></tr>`; }); }
  // iki 2019 m. veikę fondai
  const ok = Object.keys(IRRD.old || {}), oname = IR.os + (IR.op ? ' primokant' : ''), O = (IRRD.old || {})[oname] || []; let oT = '', og = null;
  O.forEach(r => { if (r[0] !== og) { og = r[0]; oT += `<tr class="irg"><td class="l" colspan="5"><b>${hEsc(irOg(og))}</b></td></tr>`; }
    oT += `<tr class="${/SEB/.test(r[2]) ? 'irs' : ''}"><td class="l">${hEsc(r[2])}</td><td>${num(r[3], 1)}</td><td>${num(r[4], 0)}</td><td>${num(r[5], 0)}</td><td><b>${irP(r[6])}</b></td></tr>`; });
  const sl = B.querySelector('.irsc') && B.querySelector('.irsc').dataset.c === IR.c ? B.querySelector('.irsc').scrollLeft : null;
  B.innerHTML = `<div class="irctl">${irSeg('m', t.m, IR.m)}${irSeg('w', t.win, IR.w)}${irSeg('k', t.sv, IR.k)}${irSeg('c', t.cols, IR.c)}<button type="button" class="btn xls" id="irXls">⤓ ${t.xl}</button></div>`
    + (chk ? `<p class="irchk">${Z.ok / Z.n > 0.9 ? '✓ ' : ''}${hEsc(chk)}</p>` : '')
    + `<div class="card scroll irsc" data-c="${IR.c}"><table class="irt" id="tIrr">${head}<tbody>${tb}</tbody></table></div><p class="cap">${hEsc(t.cap)}</p>`
    + `<div class="aumsum"><details class="fxd"${IR.open ? ' open' : ''}><summary><b>${t.fxH}</b></summary><ol>${t.fx.map(x => `<li>${hEsc(x)}</li>`).join('')}</ol>${xc ? `<p>${hEsc(t.ex(xf.n, iso(IRRD.ends[last]), xc[4], irE(xc[2], 2), irE(xc[1], 2), irP(xc[0])))}</p>` : ''}<p>${hEsc(t.lim)}${IRRD.flows.some(f => f[11]) ? ' ' + hEsc(t.est) : ''}</p></details></div>`
    + (K ? `<div class="group-h"><span>${t.lbH}</span> <label class="field">${t.date} <select id="irD">${IRRD.lb.map(x => `<option value="${x.d}"${x === K.L ? ' selected' : ''}>${iso(x.d)}</option>`).reverse().join('')}</select></label></div><div class="cap">${hEsc(t.lbCap)}</div><div class="card scroll"><table class="irt" id="tIrrLb"><thead><tr>${t.lbTh.map((x, i) => `<th${i ? '' : ' class="l"'}>${x}</th>`).join('')}</tr></thead><tbody>${lbT}</tbody></table></div>` : '')
    + (ok.length ? `<div class="group-h"><span>${t.oldH}</span></div><div class="cap">${hEsc(t.oldCap)}</div><div class="irctl">${irSeg('os', t.oldS, IR.os)}<label class="field"><input type="checkbox" id="irOp"${IR.op ? ' checked' : ''}> ${t.oldP}</label></div><div class="card scroll"><table class="irt irold" id="tIrrOld"><thead><tr>${t.oldTh.map((x, i) => `<th${i ? '' : ' class="l"'}>${x}</th>`).join('')}</tr></thead><tbody>${oT}</tbody></table></div>` : '')
    + `<p class="cap">${hEsc(t.src)}</p>`;
  B.querySelectorAll('[data-ir] button').forEach(b => b.onclick = () => { const k = b.parentNode.dataset.ir, v = b.dataset.v; IR[k] = k === 'm' || k === 'w' ? +v : v; renderIrr(); });
  const s = B.querySelector('.irsc'); s.scrollLeft = sl == null ? s.scrollWidth : sl;
  B.querySelector('details.fxd').ontoggle = e => { IR.open = e.target.open; };
  if (document.getElementById('irD')) document.getElementById('irD').onchange = e => { IR.d = +e.target.value; renderIrr(); };
  if (document.getElementById('irOp')) document.getElementById('irOp').onchange = e => { IR.op = e.target.checked ? 1 : 0; renderIrr(); };
  document.getElementById('irXls').onclick = () => irXl();
}

/* Excel: IRR lapo langeliai → laikotarpio lapas (pinigų srautai, XIRR) → „Įmokos“ ir „Vieneto vertės“ (mėlyni pradiniai duomenys) */
async function irXl() {
  if (typeof IRRD === 'undefined') return;
  const L = lang === 'lt', t = irT(), wb = XL.book(), C = irCols(), F = IRRD.funds, W = IR.w, K = IR.k, FL = IRRD.flows, mn = K === 'min';
  const SI = L ? 'Įmokos' : 'Contributions', SU = L ? 'Vieneto vertės' : 'Unit values', SN = L ? 'Grynieji aktyvai' : 'Net assets', R0 = 5, dt = (d, s) => ({ v: d + 25569, z: 'yyyy-mm-dd', s });
  const uc = j => XL.col(2 + j), sheetOf = i => iso(IRRD.ends[i]), sub = `${t.win[W]}; ${t.sv[K]}`;
  // Įmokos: suma – formulė iš DU, 2018 m. perskaičiavimo koeficiento, tarifo ir paskatos
  const inp = [[{ v: SI + ' – ' + t.sv[K], s: 'title' }], [{ v: t.fx[0] + (L ? ' 2018 m. atlyginimai × 1,289 (2019 m. mokesčių reforma). Šaltinis: Valstybės duomenų agentūra, Sodros pervedimo dienos.' : ' 2018 wages × 1.289 (2019 tax reform). Source: State Data Agency, Sodra transfer days.'), s: 'note' }], [],
    (L ? ['Pervesta', 'Atlyginimo ketvirtis', 'Vid. atlyginimas, €', 'Koeficientas', 'Dalyvio įmoka, %', 'Užpraeitų metų atlyginimas, €', 'Paskata, %', 'Įmoka, €'] : ['Transferred', 'Wage quarter', 'Average wage, €', 'Coefficient', 'Participant, %', 'Wage of year before last, €', 'Incentive, %', 'Contribution, €']).map(v => ({ v, s: 'hdr' }))];
  FL.forEach((x, k) => { const r = R0 + k; inp.push([dt(x[0], 'in'), x[1] + (x[11] ? ' *' : ''), { v: x[2], z: '0.00', s: 'in' }, { v: x[3], z: '0.000', s: 'in' }, { v: x[mn ? 7 : 5], z: '0.0', s: 'in' }, { v: x[4], z: '0.00', s: 'in' }, { v: x[mn ? 8 : 6], z: '0.0', s: 'in' }, { f: `(C${r}*D${r}*E${r}+F${r}*G${r})/100`, v: x[mn ? 10 : 9], z: '0.00', s: 'calc' }]); });
  if (FL.some(x => x[11])) inp.push([{ v: '* ' + t.est, s: 'note' }]);
  // Vieneto vertės pervedimo dienomis ir laikotarpių pabaigose
  const uv = [[{ v: SU, s: 'title' }], [{ v: (L ? 'Pervedimo dienos (arba artimiausios vėlesnės) ir laikotarpių pabaigų vertės. Šaltinis: valdytojų skelbiamos vieneto vertės.' : 'Values on transfer days (or the nearest later day) and at period ends. Source: unit values published by the managers.'), s: 'note' }], [], [L ? 'Data' : 'Date', L ? 'Kas' : 'What', ...F.map(f => f.n)].map(v => ({ v, s: 'hdr' }))];
  FL.forEach((x, k) => uv.push([dt(x[0], 'in'), L ? 'įmoka' : 'contribution', ...F.map(f => f.u[k] ? { v: f.u[k], z: '0.0000', s: 'in' } : null)]));
  const er = new Map(); C.forEach(i => { er.set(i, uv.length + 1); uv.push([dt(IRRD.ends[i], 'in'), L ? 'pabaiga' : 'end', ...F.map(f => f.ue[i] ? { v: f.ue[i], z: '0.0000', s: 'in' } : null)]); });
  // grynieji aktyvai svertiniam vidurkiui
  const na = [[{ v: SN + ', €', s: 'title' }], [{ v: L ? 'Šaltinis: Lietuvos banko ketvirčio rezultatai; paskutinei dienai – valdytojų skelbiami.' : 'Source: Bank of Lithuania quarterly results; for the latest day – published by the managers.', s: 'note' }], [], [t.fund, ...C.map(sheetOf)].map(v => ({ v, s: 'hdr' })),
    ...F.map(f => [f.n, ...C.map(i => f.na[i] ? { v: f.na[i], z: '#,##0', s: 'in' } : null)])];
  // laikotarpių lapai
  const per = C.map(i => { const cs = F.map(f => f.x[K][W][i]), any = cs.filter(Boolean); if (!any.length) return null;
    const a = Math.min(...any.map(c => c[3])), z = Math.max(...any.map(c => c[3] + c[4])) - 1, r1 = 8, rz = r1 + z - a + 1, row = k => r1 + k - a;   // rz – sukauptos sumos eilutė
    const q = [[{ v: `${sheetOf(i)} – ${sub}`, s: 'title' }], [{ v: L ? 'Įmokos – su minusu, paskutinė eilutė – sukaupta suma. IRR = XIRR.' : 'Contributions are negative, the last row is the accumulated amount. IRR = XIRR.', s: 'note' }], [null, ...F.map(f => ({ v: f.n, s: 'hdr' }))]];
    q.push([{ v: 'IRR', s: 'b' }, ...cs.map((c, j) => c ? { f: `XIRR(${XL.col(1 + j)}${row(c[3])}:${XL.col(1 + j)}${rz},$A$${row(c[3])}:$A$${rz})`, v: c[0] / 100, z: '0.00%', s: 'res' } : null)]);
    q.push([{ v: t.m[1], s: 'b' }, ...cs.map((c, j) => c ? { f: `SUMPRODUCT('${SI}'!$H$${R0 + c[3]}:$H$${R0 + c[3] + c[4] - 1}/'${SU}'!${uc(j)}$${R0 + c[3]}:${uc(j)}$${R0 + c[3] + c[4] - 1})*'${SU}'!${uc(j)}$${er.get(i)}`, v: c[1], z: '0.00', s: 'calc' } : null)]);
    q.push([{ v: t.lbTh[5], s: 'b' }, ...cs.map((c, j) => c ? { f: `-SUM(${XL.col(1 + j)}${row(c[3])}:${XL.col(1 + j)}${rz - 1})`, v: c[2], z: '0.00', s: 'calc' } : null)], []);
    for (let k = a; k <= z; k++) q.push([{ f: `'${SI}'!A${R0 + k}`, v: FL[k][0] + 25569, z: 'yyyy-mm-dd' }, ...cs.map(c => c && k >= c[3] ? (k < c[3] + c[4] ? { f: `-'${SI}'!$H$${R0 + k}`, v: -FL[k][mn ? 10 : 9], z: '0.00' } : { v: 0, z: '0.00' }) : null)]);
    q.push([{ f: `'${SU}'!A${er.get(i)}`, v: IRRD.ends[i] + 25569, z: 'yyyy-mm-dd', s: 'b' }, ...cs.map((c, j) => c ? { f: `${XL.col(1 + j)}5`, v: c[1], z: '0.00', s: 'b' } : null)]);
    return q; });
  // pagrindinis lapas: IRR, sukaupta, uždirbta – nuorodos į laikotarpių lapus
  const mainS = (m, name) => { const o = [[{ v: `${name} – ${sub}`, s: 'title' }], [{ v: (m ? '' : t.wa + (L ? ' – pagal grynuosius aktyvus. ' : ' – by net assets. ')) + t.src, s: 'note' }], [], [t.fund, ...C.map(sheetOf)].map(v => ({ v, s: 'hdr' }))];
    irGroups().forEach(g => { const gi = o.length; o.push([]); const js = []; F.forEach((f, j) => { if (f.g !== g) return; js.push(j);
      o.push([f.n, ...C.map((i, p) => { const c = f.x[K][W][i], s = `'${sheetOf(i)}'!${XL.col(1 + j)}`; return !c ? '–' : m === 0 ? { f: s + '4', v: c[0] / 100, z: '0.00%' } : m === 1 ? { f: s + '5', v: c[1], z: '#,##0.00' } : { f: `${s}5-${s}6`, v: c[1] - c[2], z: '#,##0.00' }; })]); });
      o[gi] = [{ v: irGrp(g), s: 'sum' }, ...C.map((i, p) => { if (m) return { v: null, s: 'sum' }; const v = irWavg(js.map(j => F[j]), i); if (v == null) return { v: '–', s: 'sum' };
        const cl = XL.col(1 + p), h = js.filter(j => F[j].x[K][W][i]), a = gi + 2 + js.indexOf(h[0]), z = gi + 2 + js.indexOf(h[h.length - 1]), rg = `${cl}${a}:${cl}${z}`, ng = `'${SN}'!${cl}${R0 + h[0]}:${cl}${R0 + h[h.length - 1]}`;
        return { f: `SUMPRODUCT(${rg},${ng})/SUM(${ng})`, v: v / 100, z: '0.00%', s: 'sum' }; })]; });
    return o; };
  const w0 = { cols: [46, ...C.map(() => 12)], freeze: { r: 4, c: 1 } };
  XL.sheet(wb, 'IRR', mainS(0, 'IRR'), w0); XL.sheet(wb, L ? 'Sukaupta' : 'Accumulated', mainS(1, t.m[1]), w0); XL.sheet(wb, L ? 'Uždirbta' : 'Earned', mainS(3, t.m[3]), w0);
  // palyginimas su LB
  const Q = irLbCheck();
  if (Q && Q.rows.length) { const has = !W && C.includes(Q.i);
    XL.sheet(wb, L ? 'LB palyginimas' : 'BoL comparison', [[{ v: `${t.lbH}, ${iso(Q.L.d)}`, s: 'title' }], [{ v: (L ? 'Šaltinis: Lietuvos bankas, ' : 'Source: Bank of Lithuania, ') + Q.L.file, s: 'note' }], [], t.lbTh.map(v => ({ v, s: 'hdr' })),
      ...Q.rows.map(({ r, f, our }, k) => { const n = R0 + k, j = F.indexOf(f); return [f ? f.n : r[0], irPer(r[7]), { v: r[6], z: '#,##0', s: 'in' }, { v: r[5], z: '0.00', s: 'in' }, { v: r[2], z: '0.00', s: 'in' }, { v: r[3], z: '0.00', s: 'in' }, { f: `E${n}-F${n}`, v: r[2] - r[3], z: '0.00' }, { v: r[4] / 100, z: '0.000%', s: 'in' },
        our == null ? '–' : has ? { f: `'${iso(Q.L.d)}'!${XL.col(1 + j)}4`, v: our / 100, z: '0.000%' } : { v: our / 100, z: '0.000%' }, our == null ? null : { f: `(I${n}-H${n})*100`, v: our - r[4], z: '0.000' }]; })], { cols: [46, 14, 11, 13, 12, 12, 12, 10, 10, 14], freeze: { r: 4, c: 1 } }); }
  XL.sheet(wb, SI, inp, { cols: [12, 12, 14, 12, 14, 16, 11, 12], freeze: { r: 4, c: 1 } });
  XL.sheet(wb, SU, uv, { cols: [12, 12, ...F.map(() => 13)], freeze: { r: 4, c: 2 } });
  XL.sheet(wb, SN, na, { cols: [46, ...C.map(() => 14)], freeze: { r: 4, c: 1 } });
  C.forEach((i, p) => { if (per[p]) XL.sheet(wb, sheetOf(i), per[p], { cols: [14, ...F.map(() => 13)], freeze: { r: 7, c: 1 } }); });
  await XL.save(wb, `${t.xlName}_${iso(IRRD.last)}.xlsx`);
}
window.irXl = irXl;
(function irInit() {
  const sec = document.getElementById('irrSec'); if (!sec) return;
  const go = () => { if (IR.done || sec.hidden) return; IR.done = true; renderIrr();
    const s = document.createElement('script'); s.src = 'data_irr.js?v=' + (DATA.generated || '').replace(/\D/g, ''); s.onload = renderIrr; s.onerror = () => { IR.err = 1; renderIrr(); }; document.head.appendChild(s); };
  new MutationObserver(go).observe(document.body, { attributes: true, attributeFilter: ['data-ptab'] });
  go();
})();
