/* Turto (AUM) polapis: fondų grynųjų aktyvų kitimas, turto pokytis per laikotarpius ir pensijų reformos išmokėjimai. */
/* išmokėjimo ketvirtis (pvz. 2026-2 = balandis) -> prašymų ketvirtis, kaip savininko lentelėse („2026 Q1“) */
const appQ = q => { let [y, n] = q.split('-').map(Number); n -= 1; if (!n) { y -= 1; n = 4; } return `${y} Q${n}`; };
const PAY_QS = ['2026-2', '2026-3', '2026-4', '2027-1', '2027-2', '2027-3', '2027-4', '2028-1'];   // 8 reformos išmokėjimai
addStrings({
  dcTitle: 'What changed the assets: return, reform payouts and other change', dcLead: 'The change in net assets over the chosen period (same funds and dates as the chart above) split into the investment return, pension reform payouts and other change – the remainder, which mixes contributions, other payouts and switches between funds and managers (these are not published separately in Lithuania). Calendar months.', dcShort: 'The period is shorter than one calendar month.',
  dc_ret: 'Return', dc_fl: 'Other change (excl. investment)', dc_pay: 'Reform payouts', dcNet: 'Total change', dcA0: 'Assets at start', dcA1: 'Assets at end', dcNote: 'Return = assets × change in unit value; flow = the rest of the daily change in assets. Flows on reform payout days are payouts (for quarters without daily data – estimated from the Bank of Lithuania quarter-end totals). Start + return + flows + payouts = end, within rounding and gaps in data.',
  chTitle: 'Net assets (AUM)',
  chLead: 'How much money the funds manage. Daily net assets from the providers; where daily figures are not yet collected, quarter-end values from the Bank of Lithuania fund results tables are used.',
  gtTitle: 'Change in net assets',
  qtTitle: 'Net assets at quarter end, by fund', qtNow: 'Latest',
  qtNote: 'Net assets (€ m) of each fund on the last day of each quarter (the latest value on or before that day); the small figure is the change from the previous quarter. Pillar and age group follow the choice above the chart. Older quarters use Bank of Lithuania quarter-end data where daily figures are not available; “–” = no data for that fund.',
  poTitle: 'Payouts under the pension reform',
  poLead: 'Since 2026 participants who chose to leave the II pillar are paid out at the start of each quarter (by the 15th). A payout shows up as a sudden fall in net assets that the unit value does not explain. The table shows when each manager paid out and how much the funds lost.',
  pillar: 'Pillar', view: 'Show', vMgr: 'Managers (all funds)', vFundsOf: m => `All ${m} funds`, vSel: 'Selected funds…', selPick: n => `Funds: ${n} selected`, selNone: 'Tick funds in the list', from: 'From', to: 'To', custom: 'Custom', vGrp: 'Group', show: 'Values', sEur: '€ m', sPct: 'Change, %',
  cpf: 'Capital preservation funds', cats: { bond: 'Bond funds', mixed: 'Mixed funds', equity: 'Equity funds' }, allGroups: 'All funds',
  lgTip: 'Click to hide or show this line; double-click to show only it', lgAll: 'Show all',
  chMeta: u => u === 'pct' ? 'Change in net assets since the start of the period, %' : 'Net assets, € m',
  chNote: q => q ? `Quarter-end values from the Bank of Lithuania (no daily data yet): ${q}.` : '',
  thMgr: 'Manager', thFund: 'Fund', thAum: 'Net assets, € m', thDate: 'Date', thPaid: 'Paid out, € m', thShare: 'Of assets', thWhen: 'Date',
  per: { '3m': '3 months', ytd: 'This year', '1y': '1 year', '3y': '3 years' }, total: 'Total',
  gtNote: 'Change = net assets at the latest date minus net assets at the period start (each manager from its own latest date). It includes contributions, payouts and investment returns. A total is shown only when all managers have data for the whole period.',
  byMgr: 'By manager', byFund: 'By fund', bySum: 'Summary', est: '≈ quarter', pu: 'Values', puPct: 'Share of assets', puEur: '€ m',
  thQ: 'Quarter', cum: 'Total so far', rankTip: 'Place among managers this quarter (1 = lost the smallest share of assets)',
  sumNote: 'Quarter = the quarter in which participants applied; the money is paid out at the start of the next quarter. The reform runs until the end of 2027, so there will be 8 payout quarters in total. Colour: green = the smallest share of assets lost, red = the largest (one scale for all cells); the small number = place among managers that quarter.',
  poNote: 'Payout = sum of daily outflows (change in net assets beyond the unit value change) on days in the first 20 days of the quarter when a manager lost more than 1 % of its assets. Share = payout ÷ net assets just before the payout, valued at the payout day’s unit value (so the market move of that day is removed from both the payout and the base). “≈ quarter”: no daily data for that quarter yet, so the figure is estimated from Bank of Lithuania quarter-end reports (it also includes the quarter’s regular contributions and returns are removed using unit values).',
  xls: 'Excel', xlsTip: 'Download the payouts as Excel: tables by manager and by fund, every daily input value and the formulas used',
  xSheets: ['By manager', 'By fund', 'Calculations'],
  xCalcH: ['Quarter (applications)', 'Manager', 'Fund', 'First payout day (1 = yes)', 'Previous date', 'Unit value', 'Net assets, €', 'Payout date', 'Unit value', 'Net assets, €', 'Base: previous assets at today’s unit value, € = G×I/F', 'Flow, € = J−K', 'Flow share = L/K', 'Estimate'],
  xTabH: ['Paid out, €', 'Base, €', 'Share'], xGroup: 'Group',
  xNote: 'Flow = net assets − previous net assets × (unit value ÷ previous unit value): the part of the change in net assets not explained by the unit value (the market). Paid out = sum of flows on payout days; base = net assets just before the payout at the payout day’s unit value (first payout day); share = paid out ÷ base. “≈”: estimate from Bank of Lithuania quarter-end data.',
  quarter: q => appQ(q),
  foot: 'Sources: providers’ daily net asset values (collected automatically), Bank of Lithuania quarterly fund results tables. For information only, not investment advice.',
}, {
  dcTitle: 'Kas keitė turtą: grąža, reformos išmokos ir kitas pokytis', dcLead: 'Grynųjų aktyvų pokytis pasirinktu laikotarpiu (tie patys fondai ir datos kaip grafike viršuje), išskaidytas į investicijų grąžą, reformos išmokas ir kitą pokytį – likutį, kuriame kartu yra įmokos, kitos išmokos ir perėjimai tarp fondų bei valdytojų (Lietuvoje jie atskirai neskelbiami). Kalendoriniai mėnesiai.', dcShort: 'Laikotarpis trumpesnis nei vienas kalendorinis mėnuo.',
  dc_ret: 'Grąža', dc_fl: 'Kitas pokytis (be investicijų)', dc_pay: 'Reformos išmokos', dcNet: 'Pokytis iš viso', dcA0: 'Turtas pradžioje', dcA1: 'Turtas pabaigoje', dcNote: 'Grąža = turtas × vieneto vertės pokytis; srautas = likusi kasdienio turto pokyčio dalis. Srautai reformos išmokų dienomis – išmokos (ketvirčiams be kasdienių duomenų – įvertis iš LB ketvirčio pabaigos sumų). Pradžia + grąža + srautai + išmokos = pabaiga, paklaida – dėl apvalinimo ir duomenų spragų.',
  chTitle: 'Fondų turtas (AUM)',
  chLead: 'Kiek pinigų valdo fondai. Kasdieniai grynieji aktyvai – iš bendrovių; kur kasdienių duomenų dar nerenkame, naudojamos ketvirčio pabaigos grynieji aktyvai iš Lietuvos banko fondų rezultatų lentelių.',
  gtTitle: 'Turto pokytis',
  qtTitle: 'Turtas ketvirčių pabaigose pagal fondą', qtNow: 'Naujausia',
  qtNote: 'Kiekvieno fondo turtas (mln. €) paskutinę ketvirčio dieną (paskutinė žinoma reikšmė iki tos dienos); mažas skaičius – pokytis nuo ankstesnio ketvirčio. Pakopa ir amžiaus grupė – kaip pasirinkta virš grafiko. Senesniems ketvirčiams, kur kasdienių duomenų nėra, naudojami Lietuvos banko ketvirčio pabaigos duomenys; „–“ = to fondo duomenų nėra.',
  poTitle: 'Išmokėjimai pagal pensijų reformą',
  poLead: 'Nuo 2026 m. iš II pakopos pasitraukti nusprendusiems dalyviams lėšos išmokamos kiekvieno ketvirčio pradžioje (iki 15 d.). Išmokėjimas matyti kaip staigus turto sumažėjimas, kurio nepaaiškina vieneto vertės pokytis. Lentelėje – kada kiekvienas valdytojas išmokėjo ir kiek fondai neteko turto.',
  pillar: 'Pakopa', view: 'Rodyti', vMgr: 'Valdytojus (visi fondai)', vFundsOf: m => `Visi ${m} fondai`, vSel: 'Pasirinktus fondus…', selPick: n => `Fondai: pasirinkta ${n}`, selNone: 'Pažymėkite fondus sąraše', from: 'Nuo', to: 'Iki', custom: 'Pasirinktas', vGrp: 'Grupę', show: 'Reikšmės', sEur: 'mln. €', sPct: 'Pokytis, %',
  cpf: 'Turto išsaugojimo fondai', cats: { bond: 'Obligacijų fondai', mixed: 'Mišraus investavimo fondai', equity: 'Akcijų fondai' }, allGroups: 'Visi fondai',
  lgTip: 'Paspausk, kad paslėptum ar parodytum šią liniją; paspausk dukart, kad liktų tik ji', lgAll: 'Rodyti visas',
  chMeta: u => u === 'pct' ? 'Turto pokytis nuo laikotarpio pradžios, %' : 'Grynieji aktyvai, mln. €',
  chNote: q => q ? `Ketvirčio pabaigos sumos iš Lietuvos banko (kasdienių duomenų dar nėra): ${q}.` : '',
  thMgr: 'Valdytojas', thFund: 'Fondas', thAum: 'Turtas, mln. €', thDate: 'Data', thPaid: 'Išmokėta, mln. €', thShare: 'Turto dalis', thWhen: 'Data',
  per: { '3m': '3 mėn.', ytd: 'Šie metai', '1y': '1 metai', '3y': '3 metai' }, total: 'Iš viso',
  gtNote: 'Pokytis = turtas paskutinę dieną atėmus turtą laikotarpio pradžioje (kiekvienam valdytojui – nuo jo paskutinės datos). Į jį įeina įmokos, išmokos ir investicijų grąža. Bendra suma rodoma tik tada, kai visų valdytojų duomenys apima visą laikotarpį.',
  byMgr: 'Pagal valdytoją', byFund: 'Pagal fondą', bySum: 'Suvestinė', est: '≈ ketv.', pu: 'Reikšmės', puPct: 'Turto dalis', puEur: 'mln. €',
  thQ: 'Ketvirtis', cum: 'Iš viso iki šiol', rankTip: 'Vieta tarp valdytojų tą ketvirtį (1 = neteko mažiausios turto dalies)',
  sumNote: 'Ketvirtis = ketvirtis, kurį dalyviai pateikė prašymus; lėšos išmokamos kito ketvirčio pradžioje. Reforma tęsis iki 2027 m. pabaigos, todėl iš viso bus 8 išmokėjimų ketvirčiai. Spalva: žalia = neteko mažiausios turto dalies, raudona = didžiausios (viena skalė visiems langeliams); mažas skaičius = vieta tarp valdytojų tą ketvirtį.',
  poNote: 'Išmokėjimas = dienos srautų suma (turto pokytis, kurio nepaaiškina vieneto vertė) tomis pirmųjų 20 ketvirčio dienų dienomis, kai valdytojas neteko daugiau nei 1 % turto. Dalis = išmokėta suma ÷ turtas prieš pat išmokėjimą, perskaičiuotas išmokėjimo dienos vieneto verte (taip tos dienos rinkos pokytis atimamas ir iš sumos, ir iš bazės). „≈ ketv.“: to ketvirčio kasdienių duomenų dar nėra, todėl suma įvertinta iš Lietuvos banko ketvirčio pabaigos ataskaitų (į ją įeina ir ketvirčio įprastos įmokos; grąža atimta pagal vieneto vertę).',
  xls: 'Excel', xlsTip: 'Atsisiųsti išmokėjimus Excel faile: lentelės pagal valdytoją ir fondą, visi kasdieniai duomenys ir formulės',
  xSheets: ['Pagal valdytoją', 'Pagal fondą', 'Skaičiavimai'],
  xCalcH: ['Ketvirtis (prašymai)', 'Valdytojas', 'Fondas', 'Pirma išmokėjimo diena (1 = taip)', 'Ankstesnė data', 'Vieneto vertė', 'Grynieji aktyvai, €', 'Išmokėjimo data', 'Vieneto vertė', 'Grynieji aktyvai, €', 'Bazė: ankstesnis turtas šios dienos vieneto verte, € = G×I/F', 'Srautas, € = J−K', 'Srauto dalis = L/K', 'Įvertis'],
  xTabH: ['Išmokėta, €', 'Bazė, €', 'Dalis'], xGroup: 'Grupė',
  xNote: 'Srautas = grynieji aktyvai − ankstesni grynieji aktyvai × (vieneto vertė ÷ ankstesnė vieneto vertė): turto pokyčio dalis, kurios nepaaiškina vieneto vertės (rinkos) pokytis. Išmokėta = srautų suma išmokėjimo dienomis; bazė = turtas prieš pat išmokėjimą, perskaičiuotas išmokėjimo dienos vieneto verte (pirmą išmokėjimo dieną); dalis = išmokėta ÷ bazė. „≈“: įvertis iš Lietuvos banko ketvirčio pabaigos duomenų.',
  quarter: q => appQ(q),
  foot: 'Šaltiniai: bendrovių skelbiami kasdieniai grynieji aktyvai (renkami automatiškai), Lietuvos banko ketvirtinės fondų rezultatų lentelės. Informacinė medžiaga, ne investavimo rekomendacija.',
});

addStrings({
  riTitle: 'Pension reform impact on assets by manager', riWhen: 'Payout', riCum: 'Cumulative', riAvg: 'Market avg.', riAvgX: 'Simple average of managers',
  riCumWhen: m => `all payouts since ${m}; % of assets before the first payout`,
  riSub: (p, b, when, w) => `≈ ${p} bn € paid out of ${b} bn € (${when}). Whole market (weighted): −${w}.`,
  riNote: 'Share = amount paid out ÷ the manager’s II pillar assets just before that payout (so the shares of different payouts are measured against different bases and are not additive). Paid out is an estimate from daily net assets and unit values: the fall in assets on payout days that the unit value does not explain; it may include that day’s contributions and switches (small). It is not official withdrawal statistics. Market avg. = simple average of the managers; the weighted figure (all paid out ÷ all assets) is in the subtitle. The quarter label is the application quarter, as in the table below.',
}, {
  riTitle: 'Pensijų reformos poveikis turtui pagal valdytoją', riWhen: 'Išmokėjimas', riCum: 'Kaupiamai', riAvg: 'Rinkos vidurkis', riAvgX: 'Paprastas valdytojų vidurkis',
  riCumWhen: m => `visi išmokėjimai, pirmasis – ${m}; % nuo turto prieš pirmą išmokėjimą`,
  riSub: (p, b, when, w) => `≈ ${p} mlrd. € išmokėta iš ${b} mlrd. € (${when}). Visa rinka (svertinis): −${w}.`,
  riNote: 'Dalis = išmokėta suma ÷ valdytojo II pakopos turtas prieš pat tą išmokėjimą (todėl skirtingų išmokėjimų dalys skaičiuojamos nuo skirtingos bazės ir nesumuojamos). Išmokėta – įvertis iš kasdienių grynųjų aktyvų ir vieneto verčių: turto sumažėjimas išmokėjimo dienomis, kurio nepaaiškina vieneto vertės pokytis; į jį gali patekti ir tos dienos įmokos bei perėjimai (maži). Tai ne oficiali atsiėmimų statistika. Rinkos vidurkis = paprastas valdytojų vidurkis; svertinis (visa išmokėta ÷ visas turtas) – paantraštėje. Ketvirtis – prašymų ketvirtis, kaip lentelėje žemiau.',
});
/* Visa rinka ir II vs III pakopa (savininkas 2026-11-24) */
addStrings({
  ogMgr: 'By manager', ogMkt: 'Whole market', ogFunds: 'Funds of one manager', ogPP: 'Pillar II vs III',
  vMkt: 'Whole market – all managers in one line', mktName: 'Whole market', vPP: m => `${m}: Pillar II vs III`, plName: pl => `Pillar ${pl}`,
  sumH: 'Change in net assets:', sumLim: 'The change in net assets includes both the investment return and money flows (contributions, payouts, switches); the split is in the tab “Asset change”.',
  fxH: 'How it is calculated:', fxBr: 'of which', fxRet: 'return', fxPay: 'reform payouts', fxOth: 'other change',
  fxNote: 'Change, % = assets at end ÷ assets at start − 1. It includes the return, reform payouts and other change together (contributions, switches and the like are not published separately).',
  riFxH: 'How it is calculated:', riFxEst: 'quarter estimate, date unknown', riFxAll: 'Whole market (weighted)',
  riFxNote: (d) => `Share = paid out ÷ assets just before the first payout${d ? ` (${d})` : ''}, at that day’s unit values. The investment return and other flows are not included, so this is not the same as the change in assets in the chart “Net assets”; “Cumulative” covers every payout so far, also those after the quarter end.`,
  mktFrom: (d) => `The whole-market sum starts on ${d}: earlier we do not have data for all managers.`,
  mktLag: (l, d, w) => `${l}: up to ${d} – later data not yet available for ${w}.`,
}, {
  ogMgr: 'Pagal valdytoją', ogMkt: 'Visa rinka', ogFunds: 'Vieno valdytojo fondai', ogPP: 'II ir III pakopa',
  vMkt: 'Visa rinka – visi valdytojai viena linija', mktName: 'Visa rinka', vPP: m => `${m}: II ir III pakopa`, plName: pl => `${pl} pakopa`,
  sumH: 'Turto pokytis:', sumLim: 'Grynųjų aktyvų pokytis apima ir investicijų grąžą, ir pinigų srautus (įmokas, išmokas, perėjimus); jų išskaidymas – skirtuke „Turto pokytis“.',
  fxH: 'Kaip skaičiuojama:', fxBr: 'iš jo', fxRet: 'grąža', fxPay: 'reformos išmokos', fxOth: 'kitas pokytis',
  fxNote: 'Pokytis, % = turtas pabaigoje ÷ turtas pradžioje − 1. Jis apima kartu grąžą, reformos išmokas ir kitą pokytį (įmokos, perėjimai ir pan. atskirai neskelbiami).',
  riFxH: 'Kaip skaičiuojama:', riFxEst: 'ketvirčio įvertis, data nežinoma', riFxAll: 'Visa rinka (svertinis)',
  riFxNote: (d) => `Dalis = išmokėta ÷ turtas prieš pat pirmą išmoką${d ? ` (${d})` : ''}, tos dienos vieneto vertėmis. Investicijų grąža ir kiti srautai neįskaičiuoti, todėl tai nėra tas pats, kas turto pokytis grafike „Grynieji aktyvai“; „Kaupiamai“ apima visas iki šiol įvykusias išmokas, ir po ketvirčio pabaigos.`,
  mktFrom: (d) => `Visos rinkos suma skaičiuojama nuo ${d}: anksčiau neturime visų valdytojų duomenų.`,
  mktLag: (l, d, w) => `${l}: iki ${d} – naujesnių duomenų dar nėra (${w}).`,
});
addStrings3({
  ogMgr: 'Pa pārvaldītājiem', ogMkt: 'Viss tirgus', ogFunds: 'Viena pārvaldītāja plāni', ogPP: 'II un III līmenis',
  vMkt: 'Viss tirgus – visi pārvaldītāji vienā līnijā', mktName: 'Viss tirgus', vPP: m => `${m}: II un III līmenis`, plName: pl => `${pl} līmenis`,
  sumH: 'Aktīvu izmaiņa:', sumLim: 'Neto aktīvu izmaiņa ietver gan ieguldījumu ienesīgumu, gan naudas plūsmas (iemaksas, izmaksas, pārejas); to sadalījums – cilnē “Aktīvu izmaiņa”.',
  fxH: 'Kā aprēķināts:', fxBr: 'no tā', fxRet: 'ienesīgums', fxPay: 'reformas izmaksas', fxOth: 'cita izmaiņa',
  fxNote: 'Izmaiņa, % = aktīvi beigās ÷ aktīvi sākumā − 1. Tā kopā ietver ienesīgumu, reformas izmaksas un citu izmaiņu (iemaksas, pārejas u. c. atsevišķi netiek publicētas).',
  riFxH: 'Kā aprēķināts:', riFxEst: 'ceturkšņa novērtējums, datums nav zināms', riFxAll: 'Viss tirgus (svērtais)',
  riFxNote: (d) => `Daļa = izmaksāts ÷ aktīvi tieši pirms pirmās izmaksas${d ? ` (${d})` : ''}, tās dienas daļas vērtībās. Ieguldījumu ienesīgums un citas plūsmas nav iekļautas, tāpēc tas nav tas pats, kas aktīvu izmaiņa grafikā “Neto aktīvi”; “Kopā” ietver visas līdz šim veiktās izmaksas, arī pēc ceturkšņa beigām.`,
  mktFrom: (d) => `Visa tirgus summa tiek rēķināta no ${d}: agrāk mums nav visu pārvaldītāju datu.`,
  mktLag: (l, d, w) => `${l}: līdz ${d} – jaunāku datu vēl nav (${w}).`,
}, {
  ogMgr: 'Fondivalitsejate kaupa', ogMkt: 'Kogu turg', ogFunds: 'Ühe fondivalitseja fondid', ogPP: 'II ja III sammas',
  vMkt: 'Kogu turg – kõik fondivalitsejad ühe joonena', mktName: 'Kogu turg', vPP: m => `${m}: II ja III sammas`, plName: pl => `${pl} sammas`,
  sumH: 'Varade muutus:', sumLim: 'Puhasvara muutus sisaldab nii investeeringute tootlust kui ka rahavooge (sissemaksed, väljamaksed, vahetused); nende jaotus – vahelehel „Varade muutus“.',
  fxH: 'Kuidas arvutatud:', fxBr: 'sellest', fxRet: 'tootlus', fxPay: 'reformi väljamaksed', fxOth: 'muu muutus',
  fxNote: 'Muutus, % = varad lõpus ÷ varad alguses − 1. See sisaldab koos tootlust, reformi väljamakseid ja muud muutust (sissemakseid, vahetusi jms eraldi ei avaldata).',
  riFxH: 'Kuidas arvutatud:', riFxEst: 'kvartali hinnang, kuupäev teadmata', riFxAll: 'Kogu turg (kaalutud)',
  riFxNote: (d) => `Osa = välja makstud ÷ varad vahetult enne esimest väljamakset${d ? ` (${d})` : ''}, selle päeva osakuväärtustes. Investeeringute tootlus ja muud rahavood pole arvestatud, seega pole see sama mis varade muutus graafikul „Puhasvara“; „Kokku“ hõlmab kõiki seniseid väljamakseid, ka pärast kvartali lõppu.`,
  mktFrom: (d) => `Kogu turu summa arvutatakse alates ${d}: varem pole meil kõigi fondivalitsejate andmeid.`,
  mktLag: (l, d, w) => `${l}: kuni ${d} – uuemaid andmeid veel pole (${w}).`,
});
addStrings3({
  riTitle: 'Pensiju reformas ietekme uz aktīviem pa pārvaldītājiem', riWhen: 'Izmaksa', riCum: 'Kopā', riAvg: 'Tirgus vidējais', riAvgX: 'Pārvaldītāju vienkāršais vidējais',
  riCumWhen: m => `visas izmaksas kopš ${m}; % no aktīviem pirms pirmās izmaksas`,
  riSub: (p, b, when, w) => `≈ ${p} mljrd. € izmaksāti no ${b} mljrd. € (${when}). Viss tirgus (svērtais): −${w}.`,
}, {
  riTitle: 'Pensionireformi mõju varadele fondivalitsejate kaupa', riWhen: 'Väljamakse', riCum: 'Kokku', riAvg: 'Turu keskmine', riAvgX: 'Fondivalitsejate lihtkeskmine',
  riCumWhen: m => `kõik väljamaksed alates ${m}; % varadest enne esimest väljamakset`,
  riSub: (p, b, when, w) => `≈ ${p} mld € välja makstud ${b} mld €-st (${when}). Kogu turg (kaalutud): −${w}.`,
});

const MGRS = ['ALLIANZ', 'ARTEA', 'GOINDEX', 'LUMINOR', 'SEB', 'SWEDBANK'];       // tvarka = spalvos --s1..--s6
const MLABEL = { ALLIANZ: 'Allianz', ARTEA: 'Artea', GOINDEX: 'Goindex', LUMINOR: 'Luminor', SEB: 'SEB', SWEDBANK: 'Swedbank' };
var DATA = { providers: MGRS.map(m => ({ id: m, label: MLABEL[m] })) };
const GROUPS2 = ['turto', '1961-1967', '1968-1974', '1975-1981', '1982-1988', '1989-1995', '1996-2002', '2003-2009'];   // vienoda tvarka visur (auditas #32)
const sw = m => `<span class="sw" style="background:${colorOf(m)}"></span>`;
const mEur = v => num(v, Math.abs(v) < 10 ? 2 : Math.abs(v) < 100 ? 1 : 0);
const signed = (v, f) => (v > 0 ? '+' : v < 0 ? '−' : '') + f(Math.abs(v));
const cls = v => v > 0 ? 'up' : v < 0 ? 'down' : '';
const grpLabel = (pl, g) => pl === 'III' ? T().cats[g] : g === 'turto' ? T().cpf : `${T().born} ${g.replace('-', '–')}`;

const PO_MGRS = ['SEB', 'SWEDBANK', 'ARTEA', 'ALLIANZ', 'LUMINOR', 'GOINDEX'];   // tvarka kaip savininko lentelėse
const ST = Object.assign({ pl: 'II', g: 'all', per: '1y', unit: 'eur', po: 'sum', pu: 'pct', ri: '', off: [], mode: 'grp', mgr: 'SEB', ppm: 'ALL', sel: [], from: '', to: '' },
  (() => { try { return JSON.parse(localStorage.getItem('aumstate')) || {}; } catch (e) { return {}; } })());
const save = () => { try { localStorage.setItem('aumstate', JSON.stringify(ST)); } catch (e) {} };

/* Fondo turtas dienai: paskutinis taškas iki dienos; po paskutinio taško – tik 7 d. (kad uždaryti fondai nebūtų skaičiuojami) */
function valueAt(f, day) {
  const i = lastOnOrBefore(f, day);
  if (i < 0 || (i === f.d.length - 1 && day - f.d[i] > 7)) return null;
  return f.a[i];
}
/* Kelių fondų suma: dienos – visų fondų dienų sąjunga */
function sumSeries(fs) {
  const days = [...new Set(fs.flatMap(f => f.d))].sort((a, b) => a - b), d = [], a = [];
  days.forEach(day => { let s = 0, any = false; fs.forEach(f => { const v = valueAt(f, day); if (v != null) { s += v; any = true; } }); if (any) { d.push(day); a.push(s); } });
  return { d, a };
}
/* Visos rinkos (ar valdytojo) suma be dirbtinių šuolių (savininkas 2026-11-24):
   – kol kuris nors fondas turi tik LB ketvirčio sumas, suma skaičiuojama tik ketvirčio pabaigose (kitaip maišytųsi kasdienės ir pasenusios ketvirtinės reikšmės);
   – pradžia – kai jau turime kiekvieno valdytojo duomenis (naujas valdytojas, pradėjęs nuo mažo turto (< 2 % rinkos), – tikras rinkos pokytis, laukti nereikia);
   – pabaiga – paskutinė diena, kurią turime visų veikiančių fondų duomenis (kitaip vėluojančio valdytojo turtas „dingtų“ iš sumos). */
function mktSeries(fs) {
  fs = fs.filter(f => f.d.length > 1);
  if (!fs.length) return { d: [], a: [] };
  const lastOf = f => f.d[f.d.length - 1], gLast = Math.max(...fs.map(lastOf));
  const act = fs.filter(f => lastOf(f) >= gLast - 120), endC = Math.min(...act.map(lastOf));
  const tot = (xs, d) => xs.reduce((s, f) => s + (valueAt(f, d) || 0), 0);
  const provs = [...new Set(fs.map(f => f.p))], pFirst = p => Math.min(...fs.filter(f => f.p === p).map(f => f.d[0]));
  let start = Math.min(...provs.map(pFirst));
  provs.forEach(p => { const d = pFirst(p); if (d > start && tot(fs.filter(f => f.p === p), d) > 0.02 * tot(fs.filter(f => f.p !== p), d)) start = d; });
  provs.forEach(p => { const d = pFirst(p); if (d > start && tot(fs.filter(f => f.p === p), d) > 0.02 * tot(fs.filter(f => f.p !== p), d)) start = d; });
  const qEnd = Math.max(-Infinity, ...fs.filter(f => f.q > 0).map(f => f.d[Math.min(f.q, f.d.length - 1)]));   // pirmoji kasdienė diena (tarp jos ir paskutinio ketvirčio – duomenų nėra)
  const qDays = new Set(fs.filter(f => f.q > 0).flatMap(f => f.d.slice(0, f.q)));
  const days = [...new Set(fs.flatMap(f => f.d))].filter(d => d >= start && d <= endC && (d >= qEnd || qDays.has(d))).sort((a, b) => a - b);
  const d = [], a = [];
  days.forEach(day => { let s = 0, any = false; fs.forEach(f => { const v = valueAt(f, day); if (v != null) { s += v; any = true; } }); if (any) { d.push(day); a.push(s); } });
  const lag = endC < gLast - 7 ? [...new Set(act.filter(f => lastOf(f) <= endC).map(f => MLABEL[f.p] || f.p))] : [];
  return { d, a, lag, dash: qEnd > -Infinity ? qEnd : null };
}
const fundsOf = (pl, g, m) => AUM.funds.filter(f => f.pl === pl && (g === 'all' || f.g === g) && (!m || f.p === m));

/* ---------- valdikliai ---------- */
function seg(id, opts, cur) {
  return `<div class="seg" role="group" data-seg="${id}">` + opts.map(([v, t]) => `<button type="button" data-v="${v}" aria-pressed="${v === cur}">${t}</button>`).join('') + '</div>';
}
function wire(root, handlers) {
  root.querySelectorAll('[data-seg]').forEach(g => g.querySelectorAll('button').forEach(b => b.addEventListener('click', () => handlers[g.dataset.seg](b.dataset.v))));
}
const field = (label, html) => `<label class="field">${label} ${html}</label>`;
const PERIODS = ['3m', '6m', 'ytd', '1y', '3y', 'max'];
function periodStart(per, end, first) {
  if (per === 'max') return first;
  if (per === 'ytd') return Math.round(Date.UTC(new Date(end * DAY).getUTCFullYear() - 1, 11, 31) / DAY);
  return shiftMonths(end, { '3m': 3, '6m': 6, '1y': 12, '3y': 36 }[per]);
}

/* ---------- 1. grafikas ---------- */
/* Rodyti: valdytojų sumos (visi fondai arba viena grupė), visi vieno valdytojo fondai, arba pasirinkti fondai (savininko užduotis 2026-10-14).
   Laikotarpis: mygtukai arba bet kokios datos „Nuo“ / „Iki“. */
const FUND_COLORS = ['#2f6f4f', '#d9822b', '#3b5bdb', '#c2255c', '#0c8599', '#7048e8', '#8d6e2f', '#e8590c', '#5c940d', '#495057', '#1098ad', '#a61e4d'];
const fundKey = f => `${f.pl}|${f.p}|${f.n}`;
const fundShort = f => f.n.replace(' tikslinės grupės pensijų fondas', '').replace(' gimusiems', '').replace(/ m\.$/, '').replace('–', '-');
// formulių blokai suskleisti (savininkas 2026-12-09: „kad neužimtų ekrano vietos“); atidarytas lieka atidarytas perpiešiant
const FX_OPEN = {};
const fxFold = (id, head, body) => `<details class="fxd"${FX_OPEN[id] ? ' open' : ''} ontoggle="FX_OPEN['${id}']=this.open"><summary>${head}</summary>${body}</details>`;
let hc = null;
function renderChart() {
  const bar = document.getElementById('chBar');
  const groups = ST.pl === 'II' ? GROUPS2 : ['bond', 'mixed', 'equity'];
  if (ST.g !== 'all' && !groups.includes(ST.g)) ST.g = 'all';
  if (!['grp', 'mgr', 'sel', 'mkt', 'pp'].includes(ST.mode)) ST.mode = 'grp';
  if (!Array.isArray(ST.sel)) ST.sel = [];
  const ppMgrs = MGRS.filter(m => ['II', 'III'].every(pl => AUM.funds.some(f => f.p === m && f.pl === pl && f.d.length > 1)));
  if (ST.mode === 'pp' && ST.ppm !== 'ALL' && !ppMgrs.includes(ST.ppm)) ST.ppm = 'ALL';
  const viewVal = ST.mode === 'mgr' ? 'mgr:' + ST.mgr : ST.mode === 'sel' ? 'sel' : ST.mode === 'mkt' ? 'mkt' : ST.mode === 'pp' ? 'pp:' + ST.ppm : ST.g;
  const plFunds = AUM.funds.filter(f => f.pl === ST.pl && f.d.length > 1);
  const selSet = new Set(ST.sel.filter(k => plFunds.some(f => fundKey(f) === k)));
  const pick = ST.mode !== 'sel' ? '' : `<details class="fpick"><summary>${selSet.size ? T().selPick(selSet.size) : T().selNone}</summary><div class="fplist">`
    + MGRS.map(m => { const fs = plFunds.filter(f => f.p === m); return fs.length ? `<div class="fpm">${sw(m)}<b>${MLABEL[m]}</b></div>` + fs.map(f => `<label><input type="checkbox" value="${fundKey(f)}"${selSet.has(fundKey(f)) ? ' checked' : ''}> ${fundShort(f)}</label>`).join('') : ''; }).join('') + '</div></details>';
  const og = (l, h) => `<optgroup label="${l}">${h}</optgroup>`;
  bar.innerHTML = (ST.mode === 'pp' ? '' : field(T().pillar, seg('pl', [['II', 'II'], ['III', 'III']], ST.pl)))
    + field(T().view, `<select id="chG">` + og(T().ogMgr, `<option value="all">${T().vMgr}</option>${groups.map(g => `<option value="${g}">${grpLabel(ST.pl, g)}</option>`).join('')}`)
      + og(T().ogMkt, `<option value="mkt">${T().vMkt}</option><option value="pp:ALL">${T().vPP(T().mktName)}</option>`)
      + og(T().ogFunds, MGRS.map(m => `<option value="mgr:${m}">${T().vFundsOf(MLABEL[m])}</option>`).join('') + `<option value="sel">${T().vSel}</option>`)
      + og(T().ogPP, ppMgrs.map(m => `<option value="pp:${m}">${T().vPP(MLABEL[m])}</option>`).join('')) + '</select>') + pick
    + field(T().period, seg('per', PERIODS.map(p => [p, T().periods[p] || p]), ST.per))
    + `<label class="field">${T().from} <input type="date" id="chFrom" value="${ST.per === 'custom' ? ST.from : ''}"></label><label class="field">${T().to} <input type="date" id="chTo" value="${ST.per === 'custom' ? ST.to : ''}"></label>`
    + field(T().show, seg('unit', [['eur', T().sEur], ['pct', T().sPct]], ST.unit));
  bar.querySelector('#chG').value = viewVal;
  wire(bar, { pl: v => { ST.pl = v; save(); renderAllParts(); }, per: v => { ST.per = v; save(); renderChart(); }, unit: v => { ST.unit = v; save(); renderChart(); } });
  bar.querySelector('#chG').addEventListener('change', e => {
    const v = e.target.value;
    if (v.startsWith('mgr:')) { ST.mode = 'mgr'; ST.mgr = v.slice(4); ST.g = 'all'; }
    else if (v === 'mkt') { ST.mode = 'mkt'; ST.g = 'all'; }
    else if (v.startsWith('pp:')) { if (ST.mode !== 'pp') ST.unit = 'pct'; ST.mode = 'pp'; ST.ppm = v.slice(3); ST.g = 'all'; }   // skirtingo dydžio pakopos – palyginama procentais (vienetus galima perjungti)
    else if (v === 'sel') { ST.mode = 'sel'; ST.g = 'all'; }
    else { ST.mode = 'grp'; ST.g = v; }
    ST.off = []; save(); renderAllParts();
    if (ST.mode === 'sel') { const d = document.querySelector('.fpick'); if (d) d.open = true; }
  });
  const dch = () => { ST.from = bar.querySelector('#chFrom').value; ST.to = bar.querySelector('#chTo').value; ST.per = ST.from || ST.to ? 'custom' : '1y'; save(); renderChart(); };
  bar.querySelector('#chFrom').addEventListener('change', dch); bar.querySelector('#chTo').addEventListener('change', dch); if (typeof spanAttach === 'function') spanAttach(bar.querySelector('#chFrom'), bar.querySelector('#chTo'), Math.max(...AUM.funds.map(f => f.d[f.d.length - 1])));   // „Trukmė iki pabaigos“
  const fp = bar.querySelector('.fpick');
  if (fp) fp.addEventListener('change', () => { ST.sel = [...fp.querySelectorAll('input:checked')].map(i => i.value); save(); renderChart(); const d = document.querySelector('.fpick'); if (d) d.open = true; });

  let raw;
  if (ST.mode === 'mkt') { const fs = AUM.funds.filter(f => f.pl === ST.pl && f.d.length > 1); raw = [{ m: 'MKT', fs, s: mktSeries(fs), color: 'var(--accent)', label: T().mktName }].filter(x => x.s.d.length > 1); }
  else if (ST.mode === 'pp') raw = ['II', 'III'].map(pl => { const fs = AUM.funds.filter(f => f.pl === pl && f.d.length > 1 && (ST.ppm === 'ALL' || f.p === ST.ppm)); return fs.length ? { m: 'P' + pl, fs, s: mktSeries(fs), color: ST.ppm === 'ALL' ? (pl === 'II' ? 'var(--accent)' : '#d9822b') : colorOf(ST.ppm), dash: pl === 'III' && ST.ppm !== 'ALL' ? '6 3' : null, label: (ST.ppm === 'ALL' ? '' : MLABEL[ST.ppm] + ' ') + T().plName(pl) } : null; }).filter(x => x && x.s.d.length > 1);
  else if (ST.mode === 'grp') raw = MGRS.map(m => { const fs = fundsOf(ST.pl, ST.g, m); return fs.length ? { m, fs, s: sumSeries(fs) } : null; }).filter(x => x && x.s.d.length > 1);
  else {
    const fs = ST.mode === 'mgr' ? plFunds.filter(f => f.p === ST.mgr) : plFunds.filter(f => selSet.has(fundKey(f)));
    raw = fs.map((f, i) => ({ m: 'F' + i, fs: [f], s: { d: f.d, a: f.a }, color: ST.mode === 'mgr' ? FUND_COLORS[i % FUND_COLORS.length] : colorOf(f.p), dash: ST.mode === 'sel' && fs.filter(x => x.p === f.p).indexOf(f) % 2 ? '6 3' : null, label: (ST.mode === 'sel' ? MLABEL[f.p] + ' ' : '') + fundShort(f).replace(/^(Allianz|Artea|Goindex|Luminor|SEB|Swedbank)\s+/, '') }));
  }
  if (!raw.length) { document.getElementById('chart').innerHTML = `<p class="na">${T().selNone}</p>`; document.getElementById('chLegend').innerHTML = ''; return; }
  const dataEnd = Math.max(...raw.map(r => r.s.d[r.s.d.length - 1])), first = Math.min(...raw.map(r => r.s.d[0]));
  const end = ST.per === 'custom' && ST.to ? Math.max(first + 1, Math.min(dataEnd, dayOf(ST.to))) : dataEnd;
  let x0 = Math.max(first, ST.per === 'custom' ? (ST.from ? dayOf(ST.from) : first) : periodStart(ST.per, end, first));
  const sumMode = ST.mode === 'mkt' || ST.mode === 'pp', xs = Math.max(...raw.map(r => r.s.d[0])), clamped = sumMode && xs > x0;
  if (clamped) x0 = xs;                                     // visos linijos – nuo tos pačios dienos, kad % būtų palyginami
  renderDecomp(raw, x0, end);
  const series = raw.map(r => {
    const i0 = Math.max(0, lastOnOrBefore(r.s, x0)), i1 = lastOnOrBefore(r.s, end);
    if (i1 < i0) return null;
    const base = r.s.a[i0], pts = [];
    for (let i = i0; i <= i1; i++) {
      const day = Math.max(r.s.d[i], x0);
      pts.push([day, ST.unit === 'pct' ? (r.s.a[i] / base - 1) * 100 : r.s.a[i]]);
    }
    if (ST.unit === 'pct' && r.s.d[0] > x0) return null;     // pradėjo vėliau – procentinis pokytis neteisingas
    const qEnd = Math.max(-Infinity, ...r.fs.filter(f => f.q > 0).map(f => f.d[f.q - 1]));   // iki šios dienos – tik ketvirčio sumos (auditas #14)
    const qE = r.s.dash != null ? r.s.dash : qEnd;
    return { provider: r.m, points: pts, dashUntil: qE > x0 ? qE : null, color: r.color, label: r.label, dash: r.dash };
  }).filter(Boolean);
  if (!Array.isArray(ST.off)) ST.off = [];
  const shown = series.filter(r => !ST.off.includes(r.provider));
  const fmt = ST.unit === 'pct' ? v => pct(v, 2) : v => mEur(v) + (lang === 'lt' ? ' mln. €' : ' m €');
  const el = document.getElementById('chart');
  const paint = mr => drawLineChart(el, shown.length ? shown : series, x0, end, { fmt, axisUnit: ST.unit === 'pct' ? '%' : '', mr });
  hc = hc || hoverCompress(el, mr => renderChart.paint(mr));
  renderChart.paint = paint; paint(hc.mr);
  document.getElementById('chMeta').textContent = T().chMeta(ST.unit);
  // legenda = mygtukai: paspaudus linija paslepiama / parodoma, dukart paspaudus – rodoma tik ji
  const lg = document.getElementById('chLegend');
  lg.innerHTML = series.map(r => `<button type="button" class="chip" data-m="${r.provider}" aria-pressed="${!ST.off.includes(r.provider)}" title="${T().lgTip}"><i style="background:${r.color || colorOf(r.provider)}"></i>${r.label || MLABEL[r.provider]} <b>${fmt(r.points[r.points.length - 1][1])}</b></button>`).join('')
    + (ST.off.length ? `<button type="button" class="chip" data-m="*">${T().lgAll}</button>` : '');
  let clickT = null;
  lg.onclick = e => {
    const b = e.target.closest('.chip'); if (!b) return;
    const m = b.dataset.m;
    clearTimeout(clickT);
    clickT = setTimeout(() => {
      if (m === '*') ST.off = [];
      else if (ST.off.includes(m)) ST.off = ST.off.filter(x => x !== m);
      else if (series.filter(r => !ST.off.includes(r.provider)).length > 1) ST.off = [...ST.off, m];
      save(); renderChart();
    }, 220);
  };
  lg.ondblclick = e => {
    const b = e.target.closest('.chip'); if (!b || b.dataset.m === '*') return;
    clearTimeout(clickT);
    ST.off = series.map(r => r.provider).filter(x => x !== b.dataset.m); save(); renderChart();
  };
  const qOnly = [...new Set(raw.flatMap(r => r.fs).filter(f => f.q > 0 && f.d[f.q - 1] >= x0).map(f => `${MLABEL[f.p]}${ST.mode === 'pp' ? ' ' + f.pl : ''} ${lang === 'lt' ? 'iki' : 'until'} ${iso(f.d[f.q - 1])}`))];
  const ex = sumMode ? [clamped ? T().mktFrom(iso(x0)) : '', ...raw.filter(r => r.s.lag && r.s.lag.length).map(r => T().mktLag(r.label, iso(r.s.d[r.s.d.length - 1]), r.s.lag.join(', '))), T().sumLim] : [];
  document.getElementById('chNote').textContent = [T().chNote(qOnly.join(', ')), ...ex].filter(Boolean).join(' ');
  // Visa rinka / II ir III pakopa: pokytis mln. € ir % per pasirinktą laikotarpį (kiekvienai linijai – jos pirmoji ir paskutinė diena)
  const U = lang === 'lt' ? 'mln. €' : '€ m', sm = document.getElementById('chSum');
  // savininkas 2026-12-09: prie kiekvieno skaičiaus – formulė su tikrais skaičiais (turtas pabaigoje ÷ pradžioje − 1 = grąža + išmokos + kita)
  const f1 = v => num(v, 1), mEnd = d => { const x = new Date((d + 1) * DAY); return x.getUTCDate() === 1; };
  const dc = renderDecomp.rows && (mEnd(x0) && (mEnd(end) || end === dataEnd)) ? renderDecomp.rows : null;
  const fx = raw.map((r, k) => { const i0 = Math.max(0, lastOnOrBefore(r.s, x0)), i1 = lastOnOrBefore(r.s, end); if (i1 <= i0) return '';
    const a0 = r.s.a[i0], a1 = r.s.a[i1], ch = a1 - a0, pc = (a1 / a0 - 1) * 100, b = dc && dc[k], t = T();
    const br = b && b.a0 != null && Math.abs(b.a0 - a0) < 1e-6 && Math.abs(b.ret + b.fl + b.pay - ch) < 0.05
      ? ` = ${t.fxRet} ${signed(b.ret, f1)}${b.pay ? ` · ${t.fxPay} ${signed(b.pay, f1)}` : ''} · ${t.fxOth} ${signed(b.fl, f1)}` : '';
    return `<span><span class="sw" style="background:${r.color || colorOf(r.m)}"></span><b>${r.label || MLABEL[r.m]}</b>: ${f1(a1)} ÷ ${f1(a0)} − 1 = <b class="${pc >= 0 ? 'pos' : 'neg'}">${signed(pc, x => num(x, 2))}${pctSfx()}</b> (${signed(ch, f1)} ${U}${br})<small>${iso(r.s.d[i0])} – ${iso(r.s.d[i1])}</small></span>`; }).filter(Boolean);
  const rg = fx.map(x => x.match(/<small>([^<]*)<\/small><\/span>$/)[1]), one = rg.every(x => x === rg[0]);   // vienodas laikotarpis – rodomas vieną kartą antraštėje
  const fxs = fx.map(x => one ? x.replace(/<small>[^<]*<\/small><\/span>$/, '</span>') : x.replace(/<small>/, ' <small>'));
  sm.innerHTML = fx.length ? fxFold('chSum', `<b>${sumMode ? T().sumH : T().fxH}</b>${one ? ` <small>${rg[0]}</small>` : ''}`, `${fxs.join('<br>')}<br><small>${T().fxNote}</small>`) : '';
  el._pngCtx = () => { const o = bar.querySelector('#chG'); return [ST.mode === 'pp' ? '' : T().plName(ST.pl), o ? o.options[o.selectedIndex].textContent.replace('…', '') : '', ST.mode === 'sel' ? raw.map(r => r.label).join(', ') : ''].filter(Boolean).join(' · '); };
}

/* ---------- 2. turto pokyčio lentelė ---------- */
/* Turto pokyčio išskaidymas (auditas #68): grąža, įmokos ir kiti srautai, reformos išmokos – pagal kalendorinius mėnesius (aum.py decompose) */
function renderDecomp(raw, x0, end) {
  renderDecomp.last = { raw, x0, end };
  const t = T(), mk = d => { const x = new Date(d * DAY); return x.getUTCFullYear() * 12 + x.getUTCMonth(); };
  const k0 = mk(x0) + 1, k1 = mk(end), mName = k => `${Math.floor(k / 12)}-${String(k % 12 + 1).padStart(2, '0')}`;
  document.getElementById('dcTitle').textContent = t.dcTitle; document.getElementById('dcLead').textContent = t.dcLead;
  const box = document.getElementById('dcChart'), tbl = document.getElementById('dcTable');
  renderDecomp.rows = null;
  if (k1 < k0) { box.innerHTML = `<p class="na">${t.dcShort}</p>`; tbl.innerHTML = ''; document.getElementById('dcMeta').textContent = ''; return; }
  const monthEnd = k => Math.round(Date.UTC(Math.floor(k / 12), k % 12 + 1, 0) / DAY);
  const rows = raw.map(r => {
    const s = [0, 0, 0]; r.fs.forEach(f => (f.dm || []).forEach(v => { if (v[0] >= k0 && v[0] <= k1) { s[0] += v[1]; s[1] += v[2]; s[2] += v[3]; } }));
    const i0 = lastOnOrBefore(r.s, monthEnd(k0 - 1)), i1 = lastOnOrBefore(r.s, end);
    return { l: r.label || MLABEL[r.m] || r.m, c: r.color || colorOf(r.m), ret: s[0], fl: s[1], pay: s[2], a0: i0 >= 0 ? r.s.a[i0] : null, a1: i1 >= 0 ? r.s.a[i1] : null };
  });
  renderDecomp.rows = rows;
  document.getElementById('dcMeta').textContent = `${mName(k0)} – ${mName(k1)} · ${lang === 'lt' ? 'mln. €' : '€ m'}`;
  const COL = { ret: 'var(--accent)', fl: 'var(--text-3)', pay: 'var(--dneg)' };
  const W = box.clientWidth || 800, lw = Math.min(240, Math.max(90, W * 0.22)), rh = 30, H = rows.length * rh + 30;
  const neg = r => Math.min(0, r.ret) + Math.min(0, r.fl) + Math.min(0, r.pay), pos = r => Math.max(0, r.ret) + Math.max(0, r.fl) + Math.max(0, r.pay);
  const lo = Math.min(0, ...rows.map(neg)), hi = Math.max(0, ...rows.map(pos)), sp = (hi - lo) || 1, X = v => lw + (v - lo) / sp * (W - lw - 10);
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(t.dcTitle)}">`;
  rows.forEach((r, i) => {
    const y = 4 + i * rh; let p = 0, n = 0;
    svg += `<text x="${lw - 8}" y="${y + rh / 2 + 4}" text-anchor="end" font-size="13" fill="var(--text)">${esc(r.l)}</text>`;
    ['ret', 'fl', 'pay'].forEach(k => { const v = r[k]; if (!v) return; const a = v > 0 ? p : n, b = a + v; if (v > 0) p = b; else n = b;
      svg += `<rect x="${X(Math.min(a, b))}" y="${y + 6}" width="${Math.max(1, Math.abs(X(b) - X(a)))}" height="${rh - 12}" fill="${COL[k]}"><title>${esc(r.l)} · ${t['dc_' + k]}: ${mEur(v)}</title></rect>`; });
    const net = r.ret + r.fl + r.pay;
    svg += `<line x1="${X(net)}" x2="${X(net)}" y1="${y + 2}" y2="${y + rh - 2}" stroke="var(--text)" stroke-width="2.5"><title>${t.dcNet}: ${mEur(net)}</title></line>`;
  });
  svg += `<line x1="${X(0)}" x2="${X(0)}" y1="0" y2="${H - 24}" stroke="var(--axis)"/>`;
  [[t.dc_ret, COL.ret], [t.dc_fl, COL.fl], [t.dc_pay, COL.pay]].forEach(([l, c], i) => { const x = lw + i * 190; svg += `<rect x="${x}" y="${H - 16}" width="12" height="10" fill="${c}"/><text x="${x + 17}" y="${H - 7}" font-size="12" fill="var(--text-2)">${esc(l)}</text>`; });
  svg += `<line x1="${lw + 570}" x2="${lw + 570}" y1="${H - 18}" y2="${H - 4}" stroke="var(--text)" stroke-width="2.5"/><text x="${lw + 577}" y="${H - 7}" font-size="12" fill="var(--text-2)">${esc(t.dcNet)}</text></svg>`;
  box.querySelectorAll('svg, p.na').forEach(n => n.remove()); box._legend = []; box.insertAdjacentHTML('afterbegin', svg);
  const f = v => v == null ? '–' : mEur(v), sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + mEur(Math.abs(v));
  tbl.innerHTML = `<thead><tr><th class="l">${ST.mode === 'grp' ? t.thMgr : t.thFund}</th><th>${t.dcA0}</th><th>${t.dc_ret}</th><th>${t.dc_fl}</th><th>${t.dc_pay}</th><th>${t.dcNet}</th><th>${t.dcA1}</th></tr></thead><tbody>`
    + rows.map(r => `<tr><td class="l">${esc(r.l)}</td><td>${f(r.a0)}</td><td>${sg(r.ret)}</td><td>${sg(r.fl)}</td><td>${sg(r.pay)}</td><td><b>${sg(r.ret + r.fl + r.pay)}</b></td><td>${f(r.a1)}</td></tr>`).join('') + '</tbody>';
  cardify(tbl);
  document.getElementById('dcNote').textContent = t.dcNote;
  const xb = document.getElementById('dcXls'); xb.textContent = '⤓ ' + (lang === 'lt' ? 'Excel su formulėmis' : 'Excel with formulas'); xb.onclick = () => decompXls().catch(err => alert('Excel: ' + err));
}
function renderGrowth() {
  const pers = ['3m', 'ytd', '1y', '3y'];
  const rows = MGRS.map(m => { const fs = fundsOf(ST.pl, ST.g, m); return fs.length ? { m, s: sumSeries(fs) } : null; }).filter(x => x && x.s.d.length);
  // eilutės reikšmės: [turtas dabar, data, {laikotarpis: turtas pradžioje}]; „Iš viso“ = valdytojų sumos
  const calc = sr => {
    const n = sr.d.length - 1, end = sr.d[n], base = {};
    pers.forEach(p => { const a = periodStart(p, end, sr.d[0]), i = lastOnOrBefore(sr, a); base[p] = i < 0 || sr.d[0] > a ? null : sr.a[i]; });
    return { v: sr.a[n], end, base };
  };
  const vals = rows.map(r => calc(r.s));
  const tot = { v: vals.reduce((x, c) => x + c.v, 0), end: null, base: {} };
  pers.forEach(p => { tot.base[p] = vals.some(c => c.base[p] == null) ? null : vals.reduce((x, c) => x + c.base[p], 0); });
  const gMx = {}; pers.forEach(p => { gMx[p] = Math.max(0, ...vals.map(c => c.base[p] == null ? 0 : Math.abs(c.v - c.base[p]))); });
  const line = (label, c, isTot) => `<tr class="${isTot ? 'tot' : ''}"><td class="l">${label}</td><td>${mEur(c.v)}</td><td class="pfsub">${c.end == null ? '' : iso(c.end)}</td>` + pers.map(p => {
    const b = c.base[p], v = c.v;
    if (b == null) return '<td class="bl">–</td><td>–</td>';
    // abipusė juosta mln. € langelyje (savininkas 2026-12-03, Power BI principu): ilgis – lyginant su didžiausiu pokyčiu tame stulpelyje; „Iš viso“ – be juostos
    const w = isTot || !gMx[p] ? 0 : Math.min(1, Math.abs(v - b) / gMx[p]) * 40;
    const bar = isTot ? '<span class="gtw"></span>' : `<span class="gtw"><span class="gtz"></span>${w ? `<span class="gtb ${v - b < 0 ? 'neg' : 'pos'}" style="width:${w.toFixed(1)}px"></span>` : ''}</span>`;
    return `<td class="bl gtc ${cls(v - b)}"><span class="gtv">${signed(v - b, mEur)}</span>${bar}</td><td class="${cls(v - b)}">${signed((v / b - 1) * 100, x => num(x, 2))}${pctSfx()}</td>`;
  }).join('') + '</tr>';
  document.getElementById('gtTitle').textContent = `${T().gtTitle} · ${ST.pl === 'II' ? 'II' : 'III'} ${lang === 'lt' ? 'pakopa' : 'pillar'}${ST.g === 'all' ? '' : ' · ' + grpLabel(ST.pl, ST.g)}`;
  document.getElementById('gtTable').innerHTML = `<thead><tr><th class="l" rowspan="2">${T().thMgr}</th><th rowspan="2">${T().thAum}</th><th rowspan="2">${T().thDate}</th>${pers.map(p => `<th class="grp bl" colspan="2">${T().per[p]}</th>`).join('')}</tr>
    <tr>${pers.map(() => `<th class="bl">${lang === 'lt' ? 'mln. €' : '€ m'}</th><th>%</th>`).join('')}</tr></thead><tbody>`
    + rows.map((r, i) => line(sw(r.m) + MLABEL[r.m], vals[i])).join('') + (rows.length > 1 ? line(T().total, tot, true) : '') + '</tbody>';
  renderGrowth.last = { pers, rows, vals };
  document.getElementById('gtNote').textContent = T().gtNote;
  cardify(document.getElementById('gtTable'));
}

/* ---------- 2b. turtas ketvirčių pabaigose pagal fondą ---------- */
function renderQuarters() {
  const fs = fundsOf(ST.pl, ST.g).slice();
  const gOrder = ST.pl === 'II' ? GROUPS2 : ['bond', 'mixed', 'equity'];
  fs.sort((a, b) => gOrder.indexOf(a.g) - gOrder.indexOf(b.g) || PO_MGRS.indexOf(a.p) - PO_MGRS.indexOf(b.p));
  const last = Math.max(...fs.map(f => f.d[f.d.length - 1]));
  const ends = []; const e = new Date(last * DAY);
  for (let y = e.getUTCFullYear(), q = Math.floor(e.getUTCMonth() / 3) - 1; ends.length < 8; q--) {   // paskutiniai 8 pilni ketvirčiai
    if (q < 0) { q = 3; y--; }
    ends.unshift({ d: Math.round(Date.UTC(y, (q + 1) * 3, 0) / DAY), lbl: `${y} Q${q + 1}` });
  }
  const cols = ends.concat([{ d: last, lbl: iso(last), now: true }]);
  const cell = (v, prev) => v == null ? '<td class="bl">–</td>'
    : `<td class="bl">${mEur(v)}${prev ? `<div class="pfsub ${cls(v - prev)}">${signed((v / prev - 1) * 100, x => num(x, 2))}${pctSfx()}</div>` : ''}</td>`;
  const row = (label, vals, isTot) => `<tr class="${isTot ? 'tot' : ''}"><td class="l">${label}</td>${vals.map((v, i) => cell(v, i ? vals[i - 1] : null)).join('')}</tr>`;
  const valsOf = f => cols.map(c => valueAt(f, c.d));
  let body = '', curG = null;
  const all = fs.map(f => ({ f, v: valsOf(f) }));
  all.forEach(({ f, v }) => {
    if (ST.g === 'all' && f.g !== curG) { curG = f.g; body += `<tr class="sep"><td class="l" colspan="${cols.length + 1}">${grpLabel(ST.pl, f.g)}</td></tr>`; }
    body += row(sw(f.p) + MLABEL[f.p], v);
  });
  const tot = cols.map((_, i) => { const xs = all.map(r => r.v[i]); return xs.some(x => x == null) ? null : xs.reduce((s, x) => s + x, 0); });
  document.getElementById('qtTitle').textContent = `${T().qtTitle} · ${ST.pl === 'II' ? 'II' : 'III'} ${lang === 'lt' ? 'pakopa' : 'pillar'}${ST.g === 'all' ? '' : ' · ' + grpLabel(ST.pl, ST.g)}`;
  document.getElementById('qtTable').innerHTML = `<thead><tr><th class="l">${T().thFund}</th>${cols.map(c => `<th class="bl">${c.now ? T().qtNow + '<br>' + c.lbl : c.lbl}</th>`).join('')}</tr></thead><tbody>`
    + body + (all.length > 1 ? row(T().total, tot, true) : '') + '</tbody>';
  renderQuarters.last = { cols, all };
  document.getElementById('qtNote').textContent = T().qtNote;
}

/* ---------- 3. išmokėjimai ---------- */
function payHeat(v, lo, hi) {        // žalia (mažiausia dalis) -> geltona -> raudona (didžiausia)
  const t = hi > lo ? (v - lo) / (hi - lo) : 0.5;
  return `hsl(${Math.round(142 - 127 * t)},${t < 0.5 ? 30 : 45}%,${t < 0.5 ? 80 - 10 * t : 75 - 18 * (t - 0.5)}%)`;   // šalavijo žalia → molio raudona (auditas #39)
}
function renderPaySummary() {
  const ev = (m, q) => AUM.payouts.find(e => e.p === m && e.q === q);
  const shares = AUM.payouts.map(e => -e.flow / e.base * 100), lo = Math.min(...shares), hi = Math.max(...shares);
  const pctMode = ST.pu === 'pct';
  const rows = PAY_QS.map(q => {
    const es = PO_MGRS.map(m => ev(m, q));
    const rank = es.map(e => e ? 1 + es.filter(o => o && -o.flow / o.base < -e.flow / e.base).length : null);
    const tf = es.reduce((a, e) => a + (e ? e.flow : 0), 0), tb = es.reduce((a, e) => a + (e ? e.base : 0), 0);
    const cells = es.map((e, i) => {
      if (!e) return '<td class="bl empty"></td>';
      const sh = -e.flow / e.base * 100, est = e.est ? `<span class="est"> ≈</span>` : '';
      return pctMode
        ? `<td class="bl heat" style="background:${payHeat(sh, lo, hi)}">${num(sh, 2)}${pctSfx()}${est} <sup title="${T().rankTip}">${rank[i]}</sup></td>`
        : `<td class="bl">${mEur(-e.flow)}${est}</td>`;
    }).join('');
    const tot = es.some(Boolean) ? (pctMode ? `${num(-tf / tb * 100, 2)}${pctSfx()}` : mEur(-tf)) : '';
    return `<tr><td class="l">${appQ(q)}</td>${cells}<td class="bl tt">${tot}</td></tr>`;
  }).join('');
  const cum = PO_MGRS.map(m => AUM.payouts.filter(e => e.p === m).reduce((a, e) => a - e.flow, 0));
  const foot = `<tr class="tot"><td class="l">${T().cum}, ${T().puEur}</td>${cum.map(v => `<td class="bl">${mEur(v)}</td>`).join('')}<td class="bl">${mEur(cum.reduce((a, b) => a + b, 0))}</td></tr>`;
  document.getElementById('poTable').innerHTML = `<thead><tr><th class="l">${T().thQ}</th>${PO_MGRS.map(m => `<th class="bl">${sw(m)}${MLABEL[m]}</th>`).join('')}<th class="bl">${T().total}</th></tr></thead><tbody>${rows}${foot}</tbody>`;
  document.getElementById('poNote').textContent = T().sumNote + ' ' + T().poNote;
}

function renderPayouts() {
  const bar = document.getElementById('poBar');
  bar.innerHTML = seg('po', [['sum', T().bySum], ['mgr', T().byMgr], ['fund', T().byFund]], ST.po)
    + (ST.po === 'sum' ? field(T().pu, seg('pu', [['pct', T().puPct], ['eur', T().puEur]], ST.pu)) : '')
    + `<button type="button" class="btn xls" id="poXls" title="${T().xlsTip}">⤓ ${T().xls}</button>`;
  wire(bar, { po: v => { ST.po = v; save(); renderPayouts(); }, pu: v => { ST.pu = v; save(); renderPayouts(); } });
  bar.querySelector('#poXls').addEventListener('click', () => payXls().catch(err => alert('Excel: ' + err)));
  renderImpact();
  if (ST.po === 'sum') return renderPaySummary();
  const qs = [...new Set(AUM.payouts.map(e => e.q))].sort();
  const ev = (m, q) => AUM.payouts.find(e => e.p === m && e.q === q);
  const dates = e => e.est ? `<span class="est">${T().est}</span>` : e.dates.map(d => d.slice(5).replace('-', '.')).join(', ');
  const cells = (e, flow, base) => e && base ? `<td class="bl pfsub">${dates(e)}</td><td class="down">${signed(flow, mEur)}</td><td class="down">${signed(flow / base * 100, x => num(x, 2))}${pctSfx()}</td>` : '<td class="bl">–</td><td>–</td><td>–</td>';
  let body = '';
  if (ST.po === 'mgr') {
    body = PO_MGRS.map(m => `<tr><td class="l">${sw(m)}${MLABEL[m]}</td>${qs.map(q => { const e = ev(m, q); return cells(e, e && e.flow, e && e.base); }).join('')}</tr>`).join('')
      + `<tr class="tot"><td class="l">${T().total}</td>${qs.map(q => { const es = AUM.payouts.filter(e => e.q === q), f = es.reduce((a, e) => a + e.flow, 0), b = es.reduce((a, e) => a + e.base, 0); return `<td class="bl"></td><td class="down">${signed(f, mEur)}</td><td class="down">${signed(f / b * 100, x => num(x, 2))}${pctSfx()}</td>`; }).join('')}</tr>`;
  } else {
    GROUPS2.forEach(g => {
      body += `<tr class="sep"><td colspan="${1 + qs.length * 3}">${grpLabel('II', g)}</td></tr>`;
      PO_MGRS.forEach(m => {
        const name = qs.map(q => ev(m, q)).filter(Boolean).flatMap(e => Object.keys(e.funds)).find(n => fundsOf('II', g, m).some(f => f.n === n));
        if (!name) return;
        body += `<tr><td class="l">${sw(m)}${MLABEL[m]}</td>${qs.map(q => { const e = ev(m, q), x = e && e.funds[name]; return cells(x && e, x && x[0], x && x[1]); }).join('')}</tr>`;
      });
    });
  }
  document.getElementById('poTable').innerHTML = `<thead><tr><th class="l" rowspan="2">${ST.po === 'mgr' ? T().thMgr : T().thFund}</th>${qs.map(q => `<th class="grp bl" colspan="3">${T().quarter(q)}</th>`).join('')}</tr>
    <tr>${qs.map(() => `<th class="bl">${T().thWhen}</th><th>${T().thPaid}</th><th>${T().thShare}</th>`).join('')}</tr></thead><tbody>${body}</tbody>`;
  document.getElementById('poNote').textContent = T().sumNote.split('. ')[0] + '. ' + T().poNote;
}

/* ---------- 3b. reformos poveikis turtui pagal valdytoją (savininkas 2026-11-12: vadovybės skaidrė „Pillar II reform impact on assets“) ----------
   Stulpeliai žemyn nuo 0: išmokėta dalis = išmokėta ÷ turtas prieš pat tą išmokėjimą; „Kaupiamai“ = visų išmokėjimų suma ÷ turtas prieš pirmą.
   Rinkos vidurkis – paprastas valdytojų vidurkis (kaip senojoje skaidrėje), svertinis – paantraštėje. */
const payMonth = q => { const [y, n] = q.split('-').map(Number), m = new Date(Date.UTC(y, (n - 1) * 3, 1)).toLocaleString(T().locale, { month: 'long', timeZone: 'UTC' }); return lang === 'lt' ? `${y} m. ${m}` : `${m} ${y}`; };
function riData(q) {
  const ev = m => AUM.payouts.filter(e => e.p === m && (q === 'cum' || e.q === q));
  const qs = [...new Set(AUM.payouts.map(e => e.q))].sort();
  const rows = PO_MGRS.map(m => { const es = ev(m); if (!es.length) return null;
    const paid = -es.reduce((a, e) => a + e.flow, 0), base = q === 'cum' ? (AUM.payouts.find(e => e.p === m && e.q === qs[0]) || {}).base : es[0].base;
    return base ? { m, paid, base, v: paid / base * 100, est: es.some(e => e.est) } : null; }).filter(Boolean);
  const P = rows.reduce((a, r) => a + r.paid, 0), B = rows.reduce((a, r) => a + r.base, 0);
  return { rows, P, B, avg: rows.length ? rows.reduce((a, r) => a + r.v, 0) / rows.length : 0, w: B ? P / B * 100 : 0 };
}
function renderImpact() {
  const box = document.getElementById('riChart'); if (!box) return;
  const S = T(), qs = [...new Set(AUM.payouts.map(e => e.q))].sort();
  if (!qs.length) { box.closest('section').hidden = true; return; }
  if (ST.ri !== 'cum' && !qs.includes(ST.ri)) ST.ri = qs[qs.length - 1];
  document.getElementById('riTitle').textContent = S.riTitle;
  const bar = document.getElementById('riBar');
  bar.innerHTML = field(S.riWhen, seg('ri', [...qs.map(q => [q, `${appQ(q)} · ${payMonth(q)}`]), ['cum', S.riCum]], ST.ri));
  wire(bar, { ri: v => { ST.ri = v; save(); renderImpact(); } });
  const d = riData(ST.ri), bn = v => num(v / 1000, 2);
  const items = d.rows.slice().sort((a, b) => a.v - b.v).map(r => ({ lab: MLABEL[r.m], v: r.v, seb: r.m === 'SEB', est: r.est }))
    .concat([{ lab: S.riAvg, v: d.avg, avg: true }]);
  const W = 760, H = 345, top = 62, hMax = 220, n = items.length, gap = W / n, bw = Math.min(64, gap * 0.62), mx = Math.max(...items.map(i => i.v), 1);
  const svg = `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${S.riTitle}" style="max-width:${W}px;display:block;margin:0 auto">`
    + items.map((it, i) => { const x = gap * i + gap / 2, h = hMax * it.v / mx, fill = it.seb ? colorOf('SEB') : it.avg ? 'var(--dneg)' : 'var(--axis)';
      return `<text x="${x}" y="${top - 12}" text-anchor="middle" font-size="13" fill="var(--text)"${it.seb ? ' font-weight="700"' : ''}>${it.lab}</text>`
        + `<rect x="${x - bw / 2}" y="${top}" width="${bw}" height="${h}" rx="3" fill="${fill}"${it.avg ? ' fill-opacity=".7"' : ''}><title>${it.lab}: −${num(it.v, 1)}${pctSfx()}</title></rect>`
        + `<text x="${x}" y="${top + h + 18}" text-anchor="middle" font-size="13" fill="var(--text)"${it.seb ? ' font-weight="700"' : ''}>−${num(it.v, 1)}${pctSfx()}${it.est ? ' ≈' : ''}</text>`; }).join('')
    + `<line x1="0" x2="${W}" y1="${top}" y2="${top}" stroke="var(--axis)" stroke-width="1"/></svg>`;
  box.innerHTML = svg; box._xl = () => payXls();
  document.getElementById('riCap').textContent = S.riSub(bn(d.P), bn(d.B), ST.ri === 'cum' ? S.riCumWhen(payMonth(qs[0])) : payMonth(ST.ri), num(d.w, 1) + pctSfx());
  document.getElementById('riNote').textContent = S.riNote;
  // savininkas 2026-12-09: formulė su tikrais skaičiais kiekvienam valdytojui (SEB pirmas), išmokų datos – kad būtų aišku, kas įskaičiuota
  const fx = document.getElementById('riFx'); if (!fx) return;
  const f1 = v => num(v, 1), evOf = m => AUM.payouts.filter(e => e.p === m && (ST.ri === 'cum' || e.q === ST.ri));
  const first = m => (ST.ri === 'cum' ? AUM.payouts.find(e => e.p === m && e.q === qs[0]) : evOf(m)[0]) || {};
  const line = r => { const es = evOf(r.m), ds = es.map(e => e.dates.length ? e.dates.join(', ') : S.riFxEst).join('; ');
    return `<span>${r.m === 'SEB' ? '<b>' : ''}${MLABEL[r.m]}${r.m === 'SEB' ? '</b>' : ''}: ${es.length > 1 ? '(' : ''}${es.map(e => f1(-e.flow)).join(' + ')}${es.length > 1 ? ')' : ''} ÷ ${f1(r.base)} = <b class="neg">−${num(r.v, 1)}${pctSfx()}</b> <small>${ds}</small></span>`; };
  const rs = d.rows.slice().sort((a, b) => (b.m === 'SEB') - (a.m === 'SEB') || a.v - b.v);
  const d0 = (first('SEB').dates || [])[0] || '';
  fx.innerHTML = fxFold('riFx', `<b>${S.riFxH}</b>`, `${rs.map(line).join('<br>')}<br>${S.riFxAll}: ${f1(d.P)} ÷ ${f1(d.B)} = <b class="neg">−${num(d.w, 1)}${pctSfx()}</b><br><small>${S.riFxNote(d0 ? 'SEB – ' + d0 : '')}</small>`);
}

/* ---------- išmokėjimų Excel: langeliai – formulės, kad būtų galima patikrinti ---------- */
function loadXlsx() { return new Promise((ok, no) => { if (window.XLSX) return ok(); const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
const xDate = d => ({ t: 'n', v: Date.parse(d + 'T00:00:00Z') / 864e5 + 25569, z: 'yyyy-mm-dd' });
function payBook() {
  const S = T(), [shM, shF, shC] = S.xSheets, C = `'${shC}'`, EUR = '#,##0', P = '0.00%';
  const evs = AUM.payouts.slice().sort((a, b) => a.q < b.q ? -1 : a.q > b.q ? 1 : PO_MGRS.indexOf(a.p) - PO_MGRS.indexOf(b.p));
  const calc = [S.xCalcH];
  evs.forEach(e => Object.entries(e.rows || {}).forEach(([fund, rows]) => rows.forEach(([d0, u0, a0, d1, u1, a1], k) => {
    const n = calc.length + 1, base = a0 * u1 / u0, fl = a1 - base;
    calc.push([appQ(e.q), MLABEL[e.p], fund, k ? 0 : 1, xDate(d0), u0, { t: 'n', v: a0, z: EUR }, xDate(d1), u1, { t: 'n', v: a1, z: EUR },
      { t: 'n', v: base, f: `G${n}*I${n}/F${n}`, z: EUR }, { t: 'n', v: fl, f: `J${n}-K${n}`, z: EUR }, { t: 'n', v: fl / base, f: `L${n}/K${n}`, z: P }, e.est ? '≈' : null]);
  })));
  const N = calc.length, rng = c => `${C}!$${c}$2:$${c}$${N}`;
  calc.push([], [S.xNote]);
  const qs = [...new Set(evs.map(e => e.q))];
  const head = first => [[...first, ...qs.flatMap(q => [appQ(q), null, null])], [...first.map(() => null), ...qs.flatMap(() => S.xTabH)]];
  const headM = first => { const h = head(first); h[0].push(S.riCum, null, null); h[1].push(...S.xTabH); return h; };   // + kaupiamai (reformos poveikio grafikas)
  // vienas ketvirčio blokas: išmokėta, bazė, dalis (formulės SUMIFS iš „Skaičiavimai“)
  const block = (q, crit, paid, base, r) => {
    const cond = `${rng('A')},"${appQ(q)}"${crit}`;
    const L = c => XLSX.utils.encode_col(c);
    return [{ t: 'n', v: -paid, f: `-SUMIFS(${rng('L')},${cond})`, z: EUR }, { t: 'n', v: base, f: `SUMIFS(${rng('K')},${cond},${rng('D')},1)`, z: EUR },
      base ? { t: 'n', v: -paid / base, f: `${L(r.c)}${r.n}/${L(r.c + 1)}${r.n}`, z: P } : null];
  };
  const sumOf = (es, pick) => es.reduce((a, e) => { const v = pick(e); return v ? [a[0] + v[0], a[1] + v[1]] : a; }, [0, 0]);
  const mgrRows = headM([S.thMgr]);
  [...PO_MGRS, null].forEach(m => {
    const n = mgrRows.length + 1, row = [m ? MLABEL[m] : S.total];
    qs.forEach(q => {
      const es = evs.filter(e => e.q === q && (!m || e.p === m));
      const [fl, b] = sumOf(es, e => [e.rows ? Object.values(e.rows).flat().reduce((a, r) => a + r[5] - r[2] * r[4] / r[1], 0) : 0, Object.values(e.rows || {}).reduce((a, r) => a + r[0][2] * r[0][4] / r[0][1], 0)]);
      row.push(...(es.length ? block(q, m ? `,${rng('B')},"${MLABEL[m]}"` : '', fl, b, { c: row.length, n }) : [null, null, null]));
    });
    // kaupiamai: visų išmokėjimų suma ÷ turtas prieš pirmą išmokėjimą
    const L = c => XLSX.utils.encode_col(c), paidC = qs.map((_, i) => `${L(1 + 3 * i)}${n}`), c0 = row.length;
    const cp = qs.reduce((a, _, i) => a + ((row[1 + 3 * i] || {}).v || 0), 0), cb = (row[2] || {}).v || 0;
    row.push({ t: 'n', v: cp, f: `SUM(${paidC.join(',')})`, z: EUR }, { t: 'n', v: cb, f: `${L(2)}${n}`, z: EUR }, cb ? { t: 'n', v: cp / cb, f: `${L(c0)}${n}/${L(c0 + 1)}${n}`, z: P } : null);
    mgrRows.push(row);
  });
  { // paprastas valdytojų vidurkis (kaip grafike „Rinkos vidurkis“)
    const L = c => XLSX.utils.encode_col(c), r0 = 3, r1 = 2 + PO_MGRS.length, avg = [S.riAvgX];
    for (let i = 0; i <= qs.length; i++) { const c = 3 + 3 * i, vs = mgrRows.slice(2, 2 + PO_MGRS.length).map(r => r[c] && r[c].v).filter(v => v != null);
      avg.push(null, null, vs.length ? { t: 'n', v: vs.reduce((a, b) => a + b, 0) / vs.length, f: `AVERAGE(${L(c)}${r0}:${L(c)}${r1})`, z: P } : null); }
    mgrRows.push(avg);
  }
  const fundRows = head([S.xGroup, S.thMgr, S.thFund]);
  GROUPS2.forEach(g => PO_MGRS.forEach(m => {
    const names = [...new Set(evs.filter(e => e.p === m).flatMap(e => Object.keys(e.rows || {})))].filter(nm => fundsOf('II', g, m).some(f => f.n === nm));
    names.forEach(nm => {
      const n = fundRows.length + 1, row = [grpLabel('II', g), MLABEL[m], nm];
      qs.forEach(q => {
        const e = evs.find(x => x.q === q && x.p === m), r = e && e.rows && e.rows[nm];
        row.push(...(r ? block(q, `,${rng('C')},"${nm.replace(/"/g, '""')}"`, r.reduce((a, x) => a + x[5] - x[2] * x[4] / x[1], 0), r[0][2] * r[0][4] / r[0][1], { c: row.length, n }) : [null, null, null]));
      });
      fundRows.push(row);
    });
  }));
  const wb = XLSX.utils.book_new(), add = (rows, name, cols) => { const ws = XLSX.utils.aoa_to_sheet(rows); ws['!cols'] = cols; XLSX.utils.book_append_sheet(wb, ws, name); };
  add(mgrRows, shM, [{ wch: 22 }, ...Array((qs.length + 1) * 3).fill({ wch: 15 })]);
  add(fundRows, shF, [{ wch: 26 }, { wch: 11 }, { wch: 36 }, ...Array(qs.length * 3).fill({ wch: 15 })]);
  add(calc, shC, [{ wch: 11 }, { wch: 10 }, { wch: 36 }, { wch: 10 }, { wch: 11 }, { wch: 10 }, { wch: 15 }, { wch: 11 }, { wch: 10 }, { wch: 15 }, { wch: 17 }, { wch: 15 }, { wch: 10 }, { wch: 7 }]);
  return wb;
}
async function payXls() { await loadXlsx(); XLSX.writeFile(payBook(), `${lang === 'lt' ? 'Ismokejimai' : 'Payouts'}_${String(AUM.generated).slice(0, 10)}.xlsx`); }

/* ---------- turto pokyčio Excel su formulėmis (auditas #53) ----------
   Lapas „Taškai“: kiekviena pora iš eilės einančių turto taškų – turtas ir vieneto vertė, grąža = turtas₀ × (vv₁ ÷ vv₀ − 1),
   srautas = turtas₁ − turtas₀ × vv₁ ÷ vv₀; „Suvestinė“ sumuoja SUMIFS. Tas pats kaip svetainės lentelėje (aum.py decompose). */
function decompBook() {
  const { raw, x0, end } = renderDecomp.last, L = lang === 'lt', mk = d => { const x = new Date(d * DAY); return x.getUTCFullYear() * 12 + x.getUTCMonth(); };
  const k0 = mk(x0) + 1, k1 = mk(end), M = '#,##0.000', yes = L ? 'taip' : 'yes', no = L ? 'ne' : 'no';
  const sh = L ? ['Suvestinė', 'Taškai', 'Metodika'] : ['Summary', 'Points', 'Methodology'], C = `'${sh[1]}'`;
  const pts = [L ? ['Eilutė', 'Fondas', 'Pradžios data', 'Turtas pradžioje, mln. €', 'Vieneto vertė pradžioje', 'Pabaigos data', 'Turtas pabaigoje, mln. €', 'Vieneto vertė pabaigoje', 'Grąža, mln. €', 'Srautas, mln. €', 'Reformos išmoka', 'Mėnuo']
    : ['Row', 'Fund', 'Start date', 'Assets at start, € m', 'Unit value at start', 'End date', 'Assets at end, € m', 'Unit value at end', 'Return, € m', 'Flow, € m', 'Reform payout', 'Month']];
  const lab = r => r.label || MLABEL[r.m] || r.m;
  raw.forEach(r => r.fs.forEach(f => { const pi = new Set(f.pi || []);
    for (let i = 1; i < f.d.length; i++) { const k = mk(f.d[i]); if (k < k0 || k > k1 || !f.u || !f.u[i] || !f.u[i - 1]) continue;
      const n = pts.length + 1, a0 = f.a[i - 1], u0 = f.u[i - 1], a1 = f.a[i], u1 = f.u[i];
      pts.push([lab(r), f.n, xDate(f.d[i - 1]), { t: 'n', v: a0, z: M }, u0, xDate(f.d[i]), { t: 'n', v: a1, z: M }, u1,
        { t: 'n', v: a0 * (u1 / u0 - 1), f: `D${n}*(H${n}/E${n}-1)`, z: M }, { t: 'n', v: a1 - a0 * u1 / u0, f: `G${n}-D${n}*H${n}/E${n}`, z: M }, pi.has(i) ? yes : no, `${Math.floor(k / 12)}-${String(k % 12 + 1).padStart(2, '0')}`]); } }));
  const N = Math.max(2, pts.length), rg = c => `${C}!$${c}$2:$${c}$${N}`;
  const sum = [[L ? 'Eilutė' : 'Row', T().dc_ret, T().dc_fl, T().dc_pay, T().dcNet]];
  raw.forEach(r => { const n = sum.length + 1, l = lab(r), q = `${rg('A')},"${String(l).replace(/"/g, '""')}"`;
    const v = (col, flag) => pts.slice(1).filter(p => p[0] === l && (flag == null || p[10] === flag)).reduce((s, p) => s + p[col].v, 0);
    sum.push([l, { t: 'n', v: v(8), f: `SUMIFS(${rg('I')},${q})`, z: M }, { t: 'n', v: v(9, no), f: `SUMIFS(${rg('J')},${q},${rg('K')},"${no}")`, z: M },
      { t: 'n', v: v(9, yes), f: `SUMIFS(${rg('J')},${q},${rg('K')},"${yes}")`, z: M }, { t: 'n', v: v(8) + v(9), f: `B${n}+C${n}+D${n}`, z: M }]); });
  const meth = L ? [['Metodika ir šaltiniai'], [], ['Laikotarpis', `${Math.floor(k0 / 12)}-${String(k0 % 12 + 1).padStart(2, '0')} – ${Math.floor(k1 / 12)}-${String(k1 % 12 + 1).padStart(2, '0')} (pagal taško pabaigos datos mėnesį)`], ['Atsisiųsta', String(AUM.generated)],
    ['Šaltinis', 'Valdytojų skelbiami grynieji aktyvai ir vieneto vertės; kol nebuvo kasdienių duomenų – Lietuvos banko ketvirčio pabaigos grynieji aktyvai.'], [],
    ['Grąža', 'Turtas pradžioje × (vieneto vertė pabaigoje ÷ vieneto vertė pradžioje − 1) – kiek turtas būtų pasikeitęs be jokių srautų.'],
    ['Srautas', 'Turtas pabaigoje − turtas pradžioje × vieneto vertės pokytis: įmokos, perėjimai tarp fondų ir valdytojų, išmokos.'],
    ['Reformos išmoka', '„taip“ – srautas reformos išmokų dieną (ar LB ketvirčio įvertis tame ketvirtyje), žr. puslapio skyrių „Išmokėjimai“.'],
    ['Suvestinė', 'SUMIFS iš lapo „Taškai“ pagal eilutę; pokytis iš viso = grąža + srautai + išmokos.']]
    : [['Methodology and sources'], [], ['Period', `${Math.floor(k0 / 12)}-${String(k0 % 12 + 1).padStart(2, '0')} – ${Math.floor(k1 / 12)}-${String(k1 % 12 + 1).padStart(2, '0')} (by the month of each point's end date)`], ['Downloaded', String(AUM.generated)],
    ['Source', 'Net assets and unit values published by the managers; before daily data – Bank of Lithuania quarter-end net assets.'], [],
    ['Return', 'Assets at start × (unit value at end ÷ unit value at start − 1) – how assets would have changed with no flows.'],
    ['Flow', 'Assets at end − assets at start × unit value change: contributions, switches between funds and managers, payouts.'],
    ['Reform payout', '“yes” – the flow on a reform payout day (or the LB quarterly estimate in that quarter), see the “Payouts” section.'],
    ['Summary', 'SUMIFS from the “Points” sheet by row; total change = return + flows + payouts.']];
  const wb = XLSX.utils.book_new(), add = (rows, name, cols) => { const ws = XLSX.utils.aoa_to_sheet(rows); ws['!cols'] = cols; XLSX.utils.book_append_sheet(wb, ws, name); };
  add(sum, sh[0], [{ wch: 30 }, ...Array(4).fill({ wch: 18 })]); add(pts, sh[1], [{ wch: 22 }, { wch: 40 }, { wch: 11 }, { wch: 14 }, { wch: 12 }, { wch: 11 }, { wch: 14 }, { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 9 }, { wch: 8 }]); add(meth, sh[2], [{ wch: 18 }, { wch: 110 }]);
  return wb;
}
/* ---------- Excel su skaičiavimais (auditui): „Turto pokytis“ ir „Ketvirčių pabaigose“ ----------
   Lapas „Fondų turtas“ – kiekvieno fondo paskelbti grynieji aktyvai (mln. €) naudojamomis datomis (mėlyni);
   „Rezultatas“ – valdytojo suma = SUMIFS pagal valdytoją, pokytis = dabar − pradžia, % = dabar ÷ pradžia − 1. */
const noteTxt = id => document.getElementById(id).textContent.replace(/\s*(Kaip skaityti|How to read)\?.*$/s, '');
function assetsBook(kind) {
  const L = lang === 'lt', SF = L ? 'Fondų turtas' : 'Fund assets', q = `'${SF}'`, M = '#,##0.00', fs = fundsOf(ST.pl, ST.g);
  const days = new Set(), G = renderGrowth.last, Q = renderQuarters.last;
  const startOf = (sr, p, end) => { const a = periodStart(p, end, sr.d[0]), i = lastOnOrBefore(sr, a); return i < 0 || sr.d[0] > a ? null : sr.d[i]; };
  if (kind === 'gt') G.rows.forEach((r, k) => { days.add(G.vals[k].end); G.pers.forEach(p => { const d = startOf(r.s, p, G.vals[k].end); if (d != null) days.add(d); }); });
  else Q.cols.forEach(c => days.add(c.d));
  const ds = [...days].sort((a, b) => a - b), colOf = d => xlCol(3 + ds.indexOf(d)), N = fs.length + 2;
  const src = [[L ? 'Valdytojas' : 'Manager', L ? 'Grupė' : 'Group', L ? 'Fondas' : 'Fund', ...ds.map(iso)],
    [{ v: L ? 'Paskutinė paskelbta grynųjų aktyvų reikšmė, mln. €, tą dieną ar prieš ją (ne senesnė kaip 7 d. paskutiniam taškui)' : 'Last published net assets, € m, on or before the day (max 7 days old for the last point)', s: 'step' }]];
  fs.forEach(f => src.push([MLABEL[f.p], grpLabel(ST.pl, f.g), f.n, ...ds.map(d => { const v = valueAt(f, d); return v == null ? null : { t: 'n', v, z: M }; })]));
  const sumIf = (lab, d, v) => xlF(`SUMIFS(${q}!$${colOf(d)}$3:$${colOf(d)}$${N},${q}!$A$3:$A$${N},"${lab}")`, v, M);
  const title = kind === 'gt' ? document.getElementById('gtTitle').textContent : document.getElementById('qtTitle').textContent;
  let res, meth;
  if (kind === 'gt') {
    const hdr = [L ? 'Valdytojas' : 'Manager', L ? 'Turtas dabar, mln. €' : 'Assets now, € m', L ? 'Data' : 'Date'];
    G.pers.forEach(p => hdr.push(`${T().per[p]}: ${L ? 'pradžios data' : 'start date'}`, `${T().per[p]}: ${L ? 'turtas pradžioje, mln. €' : 'assets at start, € m'}`, `${T().per[p]}: ${L ? 'pokytis, mln. €' : 'change, € m'}`, `${T().per[p]}: ${L ? 'pokytis, %' : 'change, %'}`));
    res = [[title], [noteTxt('gtNote')], hdr];
    G.rows.forEach((r, k) => { const c = G.vals[k], lab = MLABEL[r.m], n = res.length + 1, row = [lab, sumIf(lab, c.end, c.v), xlDate(c.end)];
      G.pers.forEach((p, j) => { const d = startOf(r.s, p, c.end), b = c.base[p], cc = 3 + j * 4;
        if (b == null || d == null) { row.push(null, null, null, null); return; }
        const sc = xlCol(cc + 1); row.push(xlDate(d), sumIf(lab, d, b), xlF(`B${n}-${sc}${n}`, c.v - b, M), xlF(`B${n}/${sc}${n}-1`, c.v / b - 1, '0.00%')); });
      res.push(row); });
    if (G.rows.length > 1) { const a = 4, z = res.length, n = z + 1, tot = [T().total, xlF(`SUM(B${a}:B${z})`, G.vals.reduce((x, c) => x + c.v, 0), M), null];
      G.pers.forEach((p, j) => { const cc = 3 + j * 4, sc = xlCol(cc + 1), all = G.vals.every(c => c.base[p] != null), b = all ? G.vals.reduce((x, c) => x + c.base[p], 0) : null, v = G.vals.reduce((x, c) => x + c.v, 0);
        tot.push(null, all ? xlF(`SUM(${sc}${a}:${sc}${z})`, b, M) : null, all ? xlF(`B${n}-${sc}${n}`, v - b, M) : null, all ? xlF(`B${n}/${sc}${n}-1`, v / b - 1, '0.00%') : null); });
      res.push(tot); }
    meth = [[L ? 'Turtas dabar' : 'Assets now', L ? `SUMIFS: valdytojo fondų grynųjų aktyvų suma lape „${SF}“ paskutinę valdytojo duomenų dieną.` : `SUMIFS: sum of the manager’s fund net assets in “${SF}” on the manager’s latest day.`],
      [L ? 'Pradžia' : 'Start', L ? 'Paskutinė diena su duomenimis laikotarpio pradžioje ar prieš ją (3 mėn., metų pradžia, 1 ir 3 metai atgal).' : 'Last day with data on or before the period start (3 months, year start, 1 and 3 years back).'],
      [L ? 'Pokytis' : 'Change', L ? 'Dabar − pradžia (mln. €) ir dabar ÷ pradžia − 1 (%). Tai viso turto pokytis: grąža + įmokos − išmokos ± perėjimai.' : 'Now − start (€ m) and now ÷ start − 1 (%). Total asset change: return + contributions − payouts ± switches.'],
      [L ? 'Iš viso' : 'Total', L ? 'SUM per valdytojus; tuščia, jei bent vienas valdytojas neturi duomenų laikotarpio pradžioje.' : 'SUM over managers; empty if any manager has no data at the period start.']];
  } else {
    const hdr = [L ? 'Fondas' : 'Fund'];
    Q.cols.forEach((c, i) => hdr.push(`${c.now ? T().qtNow + ' ' : ''}${c.lbl}, ${L ? 'mln. €' : '€ m'}`, ...(i ? [`${c.lbl}: ${L ? 'pokytis, %' : 'change, %'}`] : [])));
    res = [[title], [noteTxt('qtNote')], hdr];
    const line = (lab, vals, ref) => { const n = res.length + 1, row = [lab]; vals.forEach((v, i) => { const cc = i === 0 ? 1 : 2 * i, me = xlCol(cc), pv = i ? xlCol(i === 1 ? 1 : cc - 2) : null;
      row.push(v == null ? null : xlF(ref(i, n), v, M)); if (i) row.push(v == null || vals[i - 1] == null ? null : xlF(`${me}${n}/${pv}${n}-1`, v / vals[i - 1] - 1, '0.00%')); }); res.push(row); };
    Q.all.forEach(({ f, v }) => { const r = fs.indexOf(f) + 3; line(`${MLABEL[f.p]} · ${grpLabel(ST.pl, f.g)}`, v, i => `${q}!${colOf(Q.cols[i].d)}${r}`); });
    if (Q.all.length > 1) { const a = 4, z = res.length; line(T().total, Q.cols.map((_, i) => { const xs = Q.all.map(x => x.v[i]); return xs.some(x => x == null) ? null : xs.reduce((s, x) => s + x, 0); }), i => { const c = xlCol(i === 0 ? 1 : 2 * i); return `SUM(${c}${a}:${c}${z})`; }); }
    meth = [[L ? 'Ketvirčio pabaiga' : 'Quarter end', L ? `Kiekvieno fondo grynieji aktyvai paskutinę ketvirčio dieną (paskutinė paskelbta reikšmė tą dieną ar prieš ją) – nuoroda į lapą „${SF}“.` : `Each fund’s net assets on the last day of the quarter (last published value on or before) – a reference to “${SF}”.`],
      [L ? 'Pokytis, %' : 'Change, %', L ? 'Šio ketvirčio turtas ÷ ankstesnio ketvirčio turtas − 1.' : 'This quarter’s assets ÷ previous quarter’s assets − 1.']];
  }
  meth = [[L ? 'Metodika ir šaltiniai' : 'Methodology and sources'], [L ? 'Šaltinis' : 'Source', L ? 'Valdytojų skelbiami fondų grynieji aktyvai (mln. €); kol nebuvo kasdienių duomenų – Lietuvos banko ketvirčio duomenys.' : 'Fund net assets published by the managers (€ m); before daily data – Bank of Lithuania quarterly data.'], ...meth];
  const wb = XLSX_SHIM.utils.book_new(), add = (rows, name, w) => { const ws = XLSX_SHIM.utils.aoa_to_sheet(rows); ws['!cols'] = w; XLSX_SHIM.utils.book_append_sheet(wb, ws, name); };
  add(res, L ? 'Rezultatas' : 'Result', [{ wch: 26 }, ...res[2].slice(1).map(() => ({ wch: 15 }))]);
  add(src, SF, [{ wch: 12 }, { wch: 14 }, { wch: 44 }, ...ds.map(() => ({ wch: 12 }))]);
  add(meth, L ? 'Metodika' : 'Methodology', [{ wch: 16 }, { wch: 110 }]);
  return { sheets: XLSX_SHIM.toXL(wb), own: true };
}
XLB.set('gtTable', async () => renderGrowth.last ? assetsBook('gt') : null);
XLB.set('qtTable', async () => renderQuarters.last ? assetsBook('qt') : null);
async function decompXls() { await loadXlsx(); XLSX.writeFile(decompBook(), `${lang === 'lt' ? 'Turto_pokytis' : 'Asset_change'}_${String(AUM.generated).slice(0, 10)}.xlsx`); }

function aumTabs() {                      // skirtukai (savininkas 2026-10-16: „per daug painus“)
  const L = lang === 'lt';
  addSubnav([['chTitle', L ? 'Turtas' : 'Assets'], ['dcTitle', L ? 'Grąža ir kitas turto pokytis' : 'Return and other asset change'], ['gtTitle', L ? 'Metų pokytis pagal valdytoją' : 'Change this year by manager'],
    ['qtTitle', L ? 'Ketvirčių pabaigose' : 'Quarter ends'], ['poTitle', L ? 'Reformos išmokos' : 'Reform payouts']].map(([id, label]) => ({ id, label })));
}
/* Edge kortelės viršuje (vietoj skaičių juostos): turtas, pokytis nuo metų pradžios, reformos išmokos ir III pakopos dydis – pagal valdytojus. Pokytis = turto skirtumas (apima investicijų rezultatą, išmokas ir kitą pokytį). */
const AUC = {
  q: { lt: ['Kiek turto valdo II pakopos fondai?', 'Kaip pasikeitė II pakopos turtas nuo metų pradžios?', 'Kiek išmokėta pagal pensijų reformą?', 'Kokio dydžio III pakopa, palyginti su II?'],
    en: ['How much do pillar II funds manage?', 'How did pillar II assets change since the start of the year?', 'How much has been paid out under the pension reform?', 'How big is pillar III compared with pillar II?'],
    lv: ['Cik aktīvu pārvalda II līmeņa fondi?', 'Kā mainījās II līmeņa aktīvi kopš gada sākuma?', 'Cik izmaksāts saskaņā ar pensiju reformu?', 'Cik liels ir III līmenis salīdzinājumā ar II?'],
    et: ['Kui palju vara haldavad II samba fondid?', 'Kuidas muutus II samba vara aasta algusest?', 'Kui palju on pensionireformi alusel välja makstud?', 'Kui suur on III sammas võrreldes II-ga?'] },
  m23: { lt: [m => `Kaip keitėsi ${m} II ir III pakopos turtas?`, 'Visi valdytojai', 'II ir III pakopos turtas, indeksas (pradžia = 100)', 'linijos – indeksas, pradžia = 100', 'Valdytojo (arba visos rinkos) II ir III pakopos fondų grynųjų aktyvų suma mėnesių pabaigose (kai dienos duomenų nėra – ketvirčių pabaigose); abi linijos perskaičiuotos į indeksą (pasirinkta pradžios data = 100), kad matytųsi kryptis nepaisant dydžių skirtumo. Pokytis apima investicijų rezultatą, išmokas ir kitus pinigų judėjimus – atskirai jie neskelbiami.', 'Valdytojas', 'Pradžios data', 'Indeksas', 'linijos – turtas eurais', 'indeksas'],
    en: [m => `How did ${m} pillar II and III assets change?`, 'All managers', 'Pillar II and III assets, index (start = 100)', 'lines – index, start = 100', 'Sum of net assets of the manager’s (or the whole market’s) pillar II and III funds at month ends (quarter ends where daily data are missing); both lines rebased to an index (chosen start date = 100) so the direction is visible despite the size difference. The change includes investment results, payouts and other money movements – these are not published separately.', 'Manager', 'Start date', 'Index', 'lines – assets in euros', 'index'],
    lv: [m => `Kā mainījās ${m} II un III līmeņa aktīvi?`, 'Visi pārvaldītāji', 'II un III līmeņa aktīvi, indekss (sākums = 100)', 'līnijas – indekss, sākums = 100', 'Pārvaldītāja (vai visa tirgus) II un III līmeņa fondu neto aktīvu summa mēnešu beigās (kur nav dienas datu – ceturkšņu beigās); abas līnijas pārrēķinātas indeksā (izvēlētais sākuma datums = 100). Izmaiņa ietver ieguldījumu rezultātu, izmaksas un citas naudas plūsmas – tās atsevišķi netiek publicētas.', 'Pārvaldītājs', 'Sākuma datums', 'Indekss', 'līnijas – aktīvi eiro', 'indekss'],
    et: [m => `Kuidas muutus ${m} II ja III samba vara?`, 'Kõik fondivalitsejad', 'II ja III samba vara, indeks (algus = 100)', 'jooned – indeks, algus = 100', 'Fondivalitseja (või kogu turu) II ja III samba fondide puhasvara summa kuude lõpus (kus päevaandmed puuduvad – kvartalite lõpus); mõlemad jooned on viidud indeksile (valitud alguskuupäev = 100). Muutus sisaldab investeerimistulemust, väljamakseid ja muid rahaliikumisi – neid eraldi ei avaldata.', 'Fondivalitseja', 'Alguskuupäev', 'Indeks', 'jooned – vara eurodes', 'indeks'] },
  ey: { lt: 'Turtas', en: 'Assets', lv: 'Aktīvi', et: 'Varad' },
  i: { lt: ['Valdytojų II pakopos fondų grynųjų aktyvų suma slankikliu pasirinktą dieną (valdytojų skelbiami fondų aktyvai; kai dienos duomenų nėra – LB ketvirčio pabaigos sumos). Excel – tikslios sumos eurais.',
      'Turtas dabar − turtas praėjusių metų pabaigoje. Pokytis apima investicijų rezultatą, reformos išmokas ir kitą pokytį (įmokos, kitos išmokos, perėjimai kartu – atskirai neskelbiami). Kas kiek prisidėjo – skirtukas „Kas keitė turtą“.',
      'Pensijų reformos išmokos (vienkartinis turto išsiėmimas) iš valdytojų fondų šiais metais, pagal ketvirčius; dalis – įvertis iš turto pokyčio išmokų dieną.',
      'II ir III pakopos fondų grynieji aktyvai paskutinę dieną.'],
    en: ['Sum of net assets of the managers’ pillar II funds on the day chosen with the slider (fund assets published by managers; where daily data are missing – Bank of Lithuania quarter-end totals). Excel – exact amounts in euros.',
      'Assets now − assets at the end of last year. The change includes investment results, reform payouts and other change (contributions, other payouts and switches together – not published separately). Who contributed how much – tab “What changed assets”.',
      'Pension-reform payouts (one-off withdrawal of savings) from the managers’ funds this year, by quarter; partly estimated from the asset change on payout days.',
      'Net assets of pillar II and III funds on the latest day.'] },
  of2: { lt: 'II pakopos dydžio', en: 'of pillar II', lv: 'no II līmeņa', et: 'II sambast' },
  now: { lt: 'iki šiandien', en: 'to today', lv: 'līdz šodienai', et: 'tänaseni' }, sl: { lt: 'Pasirinkite datą', en: 'Choose a date', lv: 'Izvēlieties datumu', et: 'Valige kuupäev' },
};
const aucT = k => AUC[k][ulang] || AUC[k].en;
function aumCards(last, y0, yr) {
  let el = document.getElementById('kpis');
  if (!el) { el = document.createElement('div'); el.id = 'kpis'; (document.getElementById('snav') || document.getElementById('top')).after(el); }
  try {
    const at = (pl, m, day) => AUM.funds.filter(f => f.pl === pl && (!m || f.p === m)).reduce((s, f) => { const i = lastOnOrBefore(f, day); return s + (i >= 0 && day - f.d[i] <= 10 ? f.a[i] : 0); }, 0);
    const Q = aucT('q'), I = aucT('i'), ey = aucT('ey'), M = Object.keys(MLABEL), mn = v => kpMoney(Math.abs(v) * 1e6), sg = v => (v >= 0 ? '+' : '−') + mn(v), out = [];
    const a2 = M.map(m => ({ m, v: at('II', m, last), v0: at('II', m, y0) })).filter(x => x.v > 0).sort((a, b) => b.v - a.v), t2 = a2.reduce((s, x) => s + x.v, 0), t20 = a2.reduce((s, x) => s + x.v0, 0);
    if (!t2) { el.innerHTML = ''; return false; }
    const d0 = Math.min(...AUM.funds.filter(f => f.pl === 'II').map(f => f.d[0])), stops = [last];   // slankiklis: šiandien ir kiekvieno mėnesio pabaiga atgal (iki 10 metų)
    for (let k = 1; k <= 120; k++) { const t = new Date(last * DAY), e = Math.round(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() - k + 1, 0) / DAY); if (e < d0) break; if (e < last) stops.unshift(e); }
    const full = (pl, day) => M.every(m => { const fs = AUM.funds.filter(f => f.pl === pl && f.p === m); return !fs.length || Math.min(...fs.map(f => f.d[0])) > day || at(pl, m, day) > 0; });   // tik datos, kai yra visų valdytojų duomenys (Swedbank, Luminor anksčiau – tik ketvirčių pabaigos)
    const f0 = M.map(m => Math.min(...AUM.funds.filter(f => f.pl === 'II' && f.p === m).map(f => f.d[0]))).filter(isFinite), dS = Math.max(...f0.filter(d => d - Math.min(...f0) < 366));   // pradžia – kai jau yra visų tuomet veikusių valdytojų duomenys
    for (let i = stops.length - 2; i >= 0; i--) if (stops[i] < dS || !full('II', stops[i])) stops.splice(i, 1);
    const shareAt = day => { const r = M.map(m => ({ m, v: at('II', m, day) })).filter(x => x.v > 0).sort((a, b) => b.v - a.v), t = r.reduce((s, x) => s + x.v, 0);
      return { big: mn(t), sub: iso(day) + (day < last && t ? ` · ${aucT('now')} ${sg(t2 - t)}` : ''), vis: ecBars(r.map(x => [MLABEL[x.m], colorOf(x.m), x.v, `${mn(x.v)} · ${num(x.v / t * 100, 1)} %`, false, Math.round(x.v * 1e8) / 100])) }; };
    const s0 = shareAt(last);
    out.push(ecCard({ k: 'au0', xu: '€', sz: 'w', img: 'sec2-aum.jpg', ic: 'building-bank', ey, q: Q[0], big: s0.big, sub: s0.sub, info: I[0], vis: s0.vis,
      sl: stops.length > 2 ? { n: stops.length, v: stops.length - 1, aria: aucT('sl'), lab: i => iso(stops[i]), on: i => ecUpd('au0', shareAt(stops[i])) } : null }));
    if (t20) { const ch = a2.filter(x => x.v0 > 0).map(x => ({ m: x.m, d: x.v - x.v0, r: (x.v / x.v0 - 1) * 100 })).sort((a, b) => a.d - b.d);
      out.push(ecCard({ k: 'au1', xu: '€', sz: 'w', ic: 'arrow-trending', ey, q: Q[1], big: sg(t2 - t20), cls: t2 >= t20 ? 'up' : 'down', sub: `${pct((t2 / t20 - 1) * 100)} · ${iso(y0)} → ${iso(last)}`, info: I[1], xt: 'gtTable',
        vis: ecBars(ch.map(x => [MLABEL[x.m], x.d >= 0 ? 'var(--dpos)' : 'var(--dneg)', x.d, `${sg(x.d)} · ${pct(x.r)}`, false, Math.round(x.d * 1e8) / 100])) })); }
    const po = M.map(m => ({ m, v: -AUM.payouts.filter(p => p.p === m && p.q.startsWith(String(yr))).reduce((s, p) => s + p.flow, 0) })).filter(x => x.v > 0).sort((a, b) => b.v - a.v), tp = po.reduce((s, x) => s + x.v, 0);
    if (tp) out.push(ecCard({ k: 'au2', xu: '€', sz: 'w', ic: 'money-hand', ey, q: Q[2], big: '−' + mn(tp), sub: T().kpPay(yr), info: I[2], xt: 'poTable',
      vis: ecBars(po.map(x => [MLABEL[x.m], colorOf(x.m), x.v, '−' + mn(x.v), false, -Math.round(x.v * 1e8) / 100])) }));
    const t3 = at('III', null, last);
    { const ms3 = M.filter(m => AUM.funds.some(f => f.pl === 'III' && f.p === m) && AUM.funds.some(f => f.pl === 'II' && f.p === m)), m = ms3.includes(AU3M) ? AU3M : '';
      const fx = (pl, day) => at(pl, m || null, day), A = aucT('m23'), nm = m ? MLABEL[m] : A[1];
      const st = stops.filter(d => fx('II', d) > 0 && fx('III', d) > 10 && (d === last || !m || full('III', d)));
      const y1 = st.findIndex(d => d >= last - 365), v0 = y1 < 0 ? 0 : y1;
      const draw = k => { const ds = st.slice(k), dE = ds[ds.length - 1], b2 = fx('II', ds[0]), b3 = fx('III', ds[0]), e2 = fx('II', dE), e3 = fx('III', dE);
        AU3X = { m: nm, ds, s2: ds.map(d => fx('II', d)), s3: ds.map(d => fx('III', d)) };
        const EU = AU3V === 'e', P2 = ds.map(d => EU ? fx('II', d) : fx('II', d) / b2 * 100), P3 = ds.map(d => EU ? fx('III', d) : fx('III', d) / b3 * 100), lo = EU ? 0 : Math.min(...P2, ...P3), hi = Math.max(...P2, ...P3), W = 300, H = 84, n1 = Math.max(1, ds.length - 1);
        const X = i => (i / n1 * W).toFixed(1), Y = v => (H - 6 - (v - lo) / ((hi - lo) || 1) * (H - 12)).toFixed(1), path = P => P.map((v, i) => `${i ? 'L' : 'M'}${X(i)},${Y(v)}`).join(''), y100 = Y(100);
        const svg = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" style="width:100%;height:84px" role="img" aria-label="${hEsc(A[2])}">${EU ? '' : `<line x1="0" x2="${W}" y1="${y100}" y2="${y100}" stroke="var(--line)" stroke-dasharray="3 3"/>`}<path d="${path(P2)}" fill="none" stroke="var(--s1)" stroke-width="2"/><path d="${path(P3)}" fill="none" stroke="var(--s4)" stroke-width="2"/></svg>`;
        const pc0 = v => (v >= 0 ? '+' : '−') + num(Math.abs(v), 0) + ' %', r2 = (e2 / b2 - 1) * 100, r3 = (e3 / b3 - 1) * 100;
        return { big: `II ${pc0(r2)} · III ${pc0(r3)}`, sub: `${nm} · ${iso(ds[0])} → ${iso(dE)} · ${EU ? A[8] : A[3]}`,
          vis: svg + `<div class="fgle"><span><i style="background:var(--s1)"></i>${T().kpII}: ${mn(b2)} → <b>${mn(e2)}</b>${EU ? '' : ` (${A[9]} ${num(e2 / b2 * 100, 0)})`}</span><span><i style="background:var(--s4)"></i>${T().kpIII}: ${mn(b3)} → <b>${mn(e3)}</b>${EU ? '' : ` (${A[9]} ${num(e3 / b3 * 100, 0)})`}</span></div>` }; };
      if (st.length > 1) { const s3 = draw(v0), q3 = A[0](nm);
        out.push(ecCard({ k: 'au3', sz: 'w', ic: 'savings', ey, q: q3, big: s3.big, sub: s3.sub, info: A[4], vis: s3.vis, xf: 'au3Xl',
          ctl: `<span class="seg sm" role="group">${[['i', A[7]], ['e', '€']].map(([k, l]) => `<button type="button" data-au3v="${k}" aria-pressed="${AU3V === k}">${hEsc(l)}</button>`).join('')}</span> <select data-au3 aria-label="${hEsc(A[5])}"><option value="">${hEsc(A[1])}</option>${ms3.map(x => `<option value="${x}"${x === m ? ' selected' : ''}>${hEsc(MLABEL[x])}</option>`).join('')}</select>`,
          sl: st.length > 2 ? { n: st.length - 1, v: Math.min(v0, st.length - 2), aria: A[6], lab: i => iso(st[i]), on: i => ecUpd('au3', draw(i)) } : null })); } }
    el.className = 'hg jg'; el.style.margin = '6px 0 18px'; el.innerHTML = out.join(''); ecFold(el); return true;
  } catch (e) { console.warn(e); return false; }
}
let AU3M = 'SEB', AU3X = null, AU_ARGS = null, AU3V = 'i';
document.addEventListener('click', e => { const b = e.target.closest('[data-au3v]'); if (!b) return; AU3V = b.dataset.au3v; if (AU_ARGS) aumCards(...AU_ARGS); });   // II vs III kortelė: valdytojas ir rodomi duomenys (Excel)
document.addEventListener('change', e => { const s = e.target.closest('select[data-au3]'); if (!s) return; AU3M = s.value; if (AU_ARGS) aumCards(...AU_ARGS); });
async function au3Xl() {   // įrodymų failas: mėnesių pabaigų turtas (mėlyni) → indeksas ir pokytis (formulės)
  const L = lang === 'lt', x = AU3X; if (!x) return; const wb = XL.book(), A = aucT('m23'), r0 = 5, r1 = r0 + x.ds.length - 1, z = '#,##0.0';
  const rows = [[{ v: A[0](x.m), s: 'title' }], [{ v: A[4], s: 'note' }], [],
    [{ v: L ? 'Data' : 'Date', s: 'hdr' }, { v: `${T().kpII}, mln. €`, s: 'hdr' }, { v: `${T().kpIII}, mln. €`, s: 'hdr' }, { v: `${T().kpII}, ${L ? 'indeksas' : 'index'}`, s: 'hdr' }, { v: `${T().kpIII}, ${L ? 'indeksas' : 'index'}`, s: 'hdr' }]];
  x.ds.forEach((d, i) => { const r = r0 + i; rows.push([{ v: iso(d) }, { t: 'n', v: x.s2[i], z, s: 'in' }, { t: 'n', v: x.s3[i], z, s: 'in' },
    { t: 'n', f: `B${r}/B$${r0}*100`, v: x.s2[i] / x.s2[0] * 100, z: '0.0', s: 'calc' }, { t: 'n', f: `C${r}/C$${r0}*100`, v: x.s3[i] / x.s3[0] * 100, z: '0.0', s: 'calc' }]); });
  rows.push([], [{ v: L ? 'Pokytis' : 'Change', s: 'b' }, { t: 'n', f: `B${r1}/B${r0}-1`, v: x.s2[x.s2.length - 1] / x.s2[0] - 1, z: '0.0%', s: 'calc' }, { t: 'n', f: `C${r1}/C${r0}-1`, v: x.s3[x.s3.length - 1] / x.s3[0] - 1, z: '0.0%', s: 'calc' }],
    [{ v: L ? 'III dydis, % II' : 'III size, % of II', s: 'b' }, { t: 'n', f: `C${r1}/B${r1}`, v: x.s3[x.s3.length - 1] / x.s2[x.s2.length - 1], z: '0.0%', s: 'calc' }], [],
    [{ v: L ? 'Mėlyni skaičiai – valdytojų skelbiami fondų grynieji aktyvai (prieš dienos duomenis – LB ketvirčių pabaigų sumos); juodi – Excel formulės.' : 'Blue numbers – net fund assets published by managers (before daily data – Bank of Lithuania quarter-end totals); black – Excel formulas.', s: 'note' }],
    [{ v: location.href, l: location.href, s: 'link' }]);
  XL.sheet(wb, L ? 'II ir III' : 'II and III', rows, { cols: [14, 16, 16, 14, 14] });
  await XL.save(wb, `II_III_${x.m.replace(/[^\p{L}\p{N}]+/gu, '_')}_${iso(Math.floor(Date.now() / DAY))}.xlsx`);
}
/* ---------- Didžioji kortelė „Turtas“ viršuje (savininkas 2026-12-01: analitiniai puslapiai kaip OECD kortelė – teiginys su atsakymu, didelis skaičius,
   valdytojų dalių juosta, mėnesių pabaigų slankiklis). Turtas – valdytojų skelbiami fondų grynieji aktyvai (kaip grafike); tik datos, kai yra visų valdytojų duomenys.
   Teiginyje – tik turto dydis ir pokytis (be priežasčių: įmokų / išmokų duomenų Lietuvoje nėra). Excel – įrodymų failas (mėlyni duomenys → formulės). ---------- */
const AUH = { pl: 'II', i: null }, AUHT = {
  lt: { qo: (m, d) => `${m} šios pakopos fondų kasdienio turto neturime – tik Lietuvos banko ketvirčių pabaigų sumas, todėl rodoma paskutinė diena su visų valdytojų duomenimis (${d}).`, ey: 'Turtas', pl: p => `${p} pakopa`, t: (d, p, v, ch, d0, up) => `${d} Lietuvos ${p} pakopos pensijų fonduose buvo ${v}${ch ? `; nuo ${d0} turtas ${up ? 'padidėjo' : 'sumažėjo'} ${ch}` : ''}`, fr: d => `Pokytis nuo ${d}`,
    st: ['Pokytis per 12 mėn.', 'Nuo metų pradžios', 'Didžiausia dalis', 'Valdytojų'], sl: 'Mėnesio pabaiga',
    say: 'Juosta – valdytojų dalys pagal grynuosius aktyvus. Turto pokytis apima ir investicijų grąžą, ir pinigų srautus (įmokas, išmokas, perėjimus) – jų atskirai Lietuvoje neskelbiama.',
    info: 'Šaltinis: valdytojų kasdien skelbiami fondų grynieji aktyvai (iki kasdienių duomenų – Lietuvos banko ketvirčių pabaigų sumos); neapdoroti duomenys – „Įrankiai“ › „Duomenys“. Rodomos tik dienos, kai turime visų valdytojų duomenis. Pokytis – turto skirtumas tarp dviejų datų; jis neparodo, kiek lėmė grąža, o kiek įmokos, išmokos ar fondų keitimas. Excel – visi skaičiai formulėmis iš mėlynų pradinių duomenų.' },
  en: { qo: (m, d) => `We have no daily fund assets for ${m} in this pillar – only Bank of Lithuania quarter-end totals, so the latest day with data from all managers is shown (${d}).`, ey: 'Assets', pl: p => `pillar ${p}`, t: (d, p, v, ch, d0, up) => `On ${d}, Lithuanian pillar ${p} pension funds held ${v}${ch ? `; assets ${up ? 'grew' : 'fell'} by ${ch} since ${d0}` : ''}`, fr: d => `Change since ${d}`,
    st: ['Change over 12 months', 'Year to date', 'Largest share', 'Managers'], sl: 'Month end',
    say: 'The bar shows managers’ shares of net assets. The change in assets includes both investment returns and money flows (contributions, payouts, switches) – these are not published separately in Lithuania.',
    info: 'Source: net fund assets published daily by managers (before daily data – Bank of Lithuania quarter-end totals); raw data – “Tools” › “Data”. Only days with data from all managers are shown. Change – difference in assets between two dates; it does not show how much came from returns versus contributions, payouts or switches. Excel – every number is a formula from blue inputs.' },
  lv: { qo: (m, d) => `${m} šī līmeņa fondu ikdienas aktīvu mums nav – ir tikai Lietuvas Bankas ceturkšņu beigu summas, tāpēc rādīta pēdējā diena ar visu pārvaldītāju datiem (${d}).`, ey: 'Aktīvi', pl: p => `${p} līmenis`, t: (d, p, v, ch, d0, up) => `${d} Lietuvas ${p} līmeņa pensiju fondos bija ${v}${ch ? `; kopš ${d0} aktīvi ${up ? 'pieauga' : 'samazinājās'} par ${ch}` : ''}`, fr: d => `Izmaiņa kopš ${d}`,
    st: ['Izmaiņa 12 mēnešos', 'Kopš gada sākuma', 'Lielākā daļa', 'Pārvaldītāji'], sl: 'Mēneša beigas',
    say: 'Josla – pārvaldītāju daļas pēc neto aktīviem. Aktīvu izmaiņa ietver gan ienesīgumu, gan naudas plūsmas (iemaksas, izmaksas, pārejas) – Lietuvā tās atsevišķi netiek publicētas.',
    info: 'Avots: pārvaldītāju katru dienu publicētie fondu neto aktīvi (pirms tam – Lietuvas Bankas ceturkšņu beigu summas). Rādītas tikai dienas ar visu pārvaldītāju datiem. Izmaiņa neparāda, cik nāk no ienesīguma un cik no iemaksām, izmaksām vai pārejām. Excel – visi skaitļi ar formulām.' },
  et: { qo: (m, d) => `${m} selle samba fondide igapäevaseid varasid meil ei ole – on ainult Leedu Panga kvartali lõpu summad, seega näidatakse viimast päeva, mil on kõigi fondivalitsejate andmed (${d}).`, ey: 'Varad', pl: p => `${p} sammas`, t: (d, p, v, ch, d0, up) => `${d} oli Leedu ${p} samba pensionifondides ${v}${ch ? `; alates ${d0} ${up ? 'kasvasid' : 'vähenesid'} varad ${ch}` : ''}`, fr: d => `Muutus alates ${d}`,
    st: ['Muutus 12 kuuga', 'Aasta algusest', 'Suurim osa', 'Fondivalitsejaid'], sl: 'Kuu lõpp',
    say: 'Riba – fondivalitsejate osad puhasvara järgi. Varade muutus sisaldab nii tootlust kui ka rahavoogusid (sissemaksed, väljamaksed, vahetused) – Leedus neid eraldi ei avaldata.',
    info: 'Allikas: fondivalitsejate iga päev avaldatud fondide puhasvara (enne seda – Leedu Panga kvartali lõpu summad). Näidatakse ainult päevi, mil on kõigi fondivalitsejate andmed. Muutus ei näita, kui palju tuli tootlusest ja kui palju sissemaksetest, väljamaksetest või vahetustest. Excel – kõik arvud valemitega.' } };
let AUHX = null;
function auHero(last) {
  const host = document.getElementById('chLead'); if (!host) return;   // tik pirmame skirtuke „Turtas“ (kortelė ne visuose skirtukuose)
  const H = AUHT[ulang] || AUHT[lang] || AUHT.en, M = Object.keys(MLABEL), pl = AUH.pl;
  const at = (m, day) => AUM.funds.filter(f => f.pl === pl && (!m || f.p === m)).reduce((s, f) => { const i = lastOnOrBefore(f, day); return s + (i >= 0 && day - f.d[i] <= 10 ? f.a[i] : 0); }, 0);
  const ms = M.filter(m => AUM.funds.some(f => f.pl === pl && f.p === m)); if (!ms.length) return;
  const full = day => ms.every(m => { const fs = AUM.funds.filter(f => f.pl === pl && f.p === m); return Math.min(...fs.map(f => f.d[0])) > day || at(m, day) > 0; });
  const stops = [last];
  for (let k = 1; k <= 180; k++) { const t = new Date(last * DAY), e = Math.round(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() - k + 1, 0) / DAY); if (e < last && at(null, e) > 0 && full(e)) stops.unshift(e); }
  // savininkas 2026-12-07: kai kuris valdytojas turtą skelbia tik ketvirčiais (Swedbank III pakopa – tik LB ketvirčių pabaigos),
  // šiandienos dienos nerodome: be jo suma būtų per maža, o kitų dalys – išpūstos. Rodoma paskutinė diena su visų valdytojų duomenimis.
  const qOnly = ms.filter(m => AUM.funds.some(f => f.pl === pl && f.p === m && f.q > 0 && f.q === f.d.length));
  if (!full(last) && stops.length > 1) stops.pop();
  const i = AUH.i == null || AUH.i >= stops.length ? stops.length - 1 : AUH.i, d = stops[i];
  const rows = ms.map(m => ({ m, v: at(m, d) })).filter(x => x.v > 0).sort((a, b) => b.v - a.v), tot = rows.reduce((s, x) => s + x.v, 0); if (!tot) return;
  const D0 = new Date(d * DAY), dy = Math.round(Date.UTC(D0.getUTCFullYear() - 1, D0.getUTCMonth(), D0.getUTCDate()) / DAY), y0 = Math.round(Date.UTC(D0.getUTCFullYear() - 1, 11, 31) / DAY);
  const near = x => { const c = stops.filter(z => z <= x && z >= x - 100); return c.length ? c[c.length - 1] : null; }, b1 = near(dy), b0 = near(y0), v1 = b1 && at(null, b1), v0 = b0 && at(null, b0), mn = v => kpMoney(Math.abs(v) * 1e6), sg = v => (v >= 0 ? '+' : '−') + mn(v);
  const chT = (a, b) => b ? `${pct((a / b - 1) * 100)} (${sg(a - b)})` : '–', top = rows[0], sh = x => `${num(x.v / tot * 100, 1)} %`;
  AUHX = { pl, d, rows, dy: v1 ? b1 : null, v1, y0: v0 ? b0 : null, v0 };
  const bn = tot >= 1000;
  heroMount(host, { id: 'au', tone: 'dusk', ey: `${H.ey} · ${H.pl(pl)} · ${iso(d)}`, title: H.t(dLong3(iso(d)), pl, mn(tot), v1 ? `${num(Math.abs((tot / v1 - 1) * 100), 1)} %` : '', b1 && dLong3(iso(b1)), v1 && tot >= v1), big: bn ? tot / 1000 : tot, dec: bn ? 2 : 1, unit: bn ? T().kpBn : T().kpMn,
    badge: `${MLABEL[top.m]}: ${sh(top)}`, say: H.say + (qOnly.length ? ' ' + H.qo(qOnly.map(m => MLABEL[m]).join(', '), iso(d)) : ''),
    stack: rows.map(x => [MLABEL[x.m], colorOf(x.m), x.v, sh(x)]),
    stats: [[b1 ? H.fr(iso(b1)) : H.st[0], chT(tot, v1)], [H.st[1], chT(tot, v0)], [H.st[2], `${MLABEL[top.m]} ${sh(top)}`], [H.st[3], String(rows.length)]],
    segs: [['pl', [['II', H.pl('II')], ['III', H.pl('III')]], pl]], on: (n, v) => { AUH.pl = v; AUH.i = null; auHero(last); },
    sl: { min: 0, max: stops.length - 1, v: i, aria: H.sl, lab: k => iso(stops[k]), on: k => { AUH.i = k; auHero(last); } },
    info: H.info, xl: auHeroXl }, 'after');
}
async function auHeroXl() {   // įrodymų failas: valdytojų grynieji aktyvai (mėlyni) → suma, dalys ir pokyčiai (formulės)
  const x = AUHX; if (!x) return; const L = lang === 'lt', H = AUHT[ulang] || AUHT[lang] || AUHT.en, wb = XL.book(), z = '#,##0.00', r0 = 5, r1 = r0 + x.rows.length - 1, rt = r1 + 1;
  const tot = x.rows.reduce((s, y) => s + y.v, 0);
  const rows = [[{ v: H.t(iso(x.d), x.pl, kpMoney(tot * 1e6), ''), s: 'title' }], [{ v: H.info, s: 'note' }], [],
    [{ v: L ? 'Valdytojas' : 'Manager', s: 'hdr' }, { v: `${L ? 'Grynieji aktyvai' : 'Net assets'} ${iso(x.d)}, mln. €`, s: 'hdr' }, { v: L ? 'Dalis' : 'Share', s: 'hdr' }, { v: L ? 'Skirtumas, mln. €' : 'Difference, € m', s: 'hdr' }]];
  x.rows.forEach((y, k) => { const r = r0 + k; rows.push([{ v: MLABEL[y.m] }, { t: 'n', v: y.v, z, s: 'in' }, { t: 'n', f: `B${r}/B$${rt}`, v: y.v / tot, z: '0.0%', s: 'calc' }]); });
  rows.push([{ v: L ? 'Iš viso' : 'Total', s: 'b' }, { t: 'n', f: `SUM(B${r0}:B${r1})`, v: tot, z, s: 'calc' }, { t: 'n', f: `SUM(C${r0}:C${r1})`, v: 1, z: '0.0%', s: 'calc' }], []);
  let r = rt + 2; const cmp = (lab, d, v) => { if (!d) return; rows.push([{ v: `${lab}: ${L ? 'turtas' : 'assets'} ${iso(d)}, mln. €` }, { t: 'n', v, z, s: 'in' }, { t: 'n', f: `B${rt}/B${r}-1`, v: tot / v - 1, z: '0.0%', s: 'calc' }, { t: 'n', f: `B${rt}-B${r}`, v: tot - v, z, s: 'calc' }]); r++; };
  cmp(x.dy ? H.fr(iso(x.dy)) : H.st[0], x.dy, x.v1); cmp(H.st[1], x.y0, x.v0);
  rows.push([], [{ v: L ? 'Mėlyni skaičiai – valdytojų skelbiami fondų grynieji aktyvai (sumuoti pagal valdytoją); juodi – Excel formulės.' : 'Blue numbers – net fund assets published by managers (summed by manager); black – Excel formulas.', s: 'note' }], [{ v: location.href, l: location.href, s: 'link' }]);
  XL.sheet(wb, L ? 'Turtas' : 'Assets', rows, { cols: [34, 22, 12, 16] });
  await XL.save(wb, `Turtas_${x.pl}_${iso(x.d)}.xlsx`);
}
function renderAllParts() {
  const last = Math.max(...AUM.funds.map(f => f.d[f.d.length - 1])), y0 = Math.round(Date.UTC(new Date(last * DAY).getUTCFullYear() - 1, 11, 31) / DAY);
  const tot = (pl, day) => AUM.funds.filter(f => f.pl === pl).reduce((s, f) => { const i = lastOnOrBefore(f, day); return s + (i >= 0 && day - f.d[i] <= 10 ? f.a[i] : 0); }, 0);
  const t2 = tot('II', last), t2y = tot('II', y0), t3 = tot('III', last), yr = new Date(last * DAY).getUTCFullYear();
  const pay = AUM.payouts.filter(p => p.q.startsWith(String(yr))).reduce((s, p) => s + p.flow, 0);
  AU_ARGS = [last, y0, yr];
  const okC = aumCards(last, y0, yr); try { auHero(last); if (document.getElementById('hb_au')) { const c0 = document.querySelector('#kpis [data-k="au0"]'); if (c0) c0.remove(); } } catch (e) { console.warn(e); }   // „Kiek turto…“ kortelė – tie patys skaičiai kaip didžiojoje
  if (!okC) kpiRow([[T().kpII, kpMoney(t2 * 1e6), iso(last)], t3 ? [T().kpIII, kpMoney(t3 * 1e6), iso(last)] : null,
    t2y ? [T().kpYtd, kpMoney(Math.abs(t2 - t2y) * 1e6).replace(/^/, t2 >= t2y ? '+' : '−'), pct((t2 / t2y - 1) * 100)] : null,
    pay ? [T().kpPay(yr), kpMoney(Math.abs(pay) * 1e6).replace(/^/, '−')] : null]);
  document.getElementById('sub').textContent = `${T().navAum} · ${T().updated} ${AUM.generated}`;
  ['chTitle', 'chLead', 'poTitle', 'poLead', 'foot'].forEach(id => { document.getElementById(id).textContent = T()[id]; });
  renderChart(); renderGrowth(); renderQuarters(); renderPayouts();
}
renderHeader('aum', () => { renderAllParts(); aumTabs(); });
renderAllParts(); aumTabs();
let resizeTimer; addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => renderChart.paint && renderChart.paint(hc.mr), 120); });
