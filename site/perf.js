/* III pakopa (savininkas 2026-10-16: „tie patys įrankiai abiem pakopoms su jungikliu“): performance3.html – tas pats puslapis su data3.js
   (kiekvienas fondas – atskiras „tiekėjas“, grupės – LB kategorijos). Valdytojų lentelės (visa rinka, bendras reitingas) slepiamos:
   III pakopoje lyginami fondai tik savo kategorijoje, ne valdytojai. II ir III pakopos tarpusavyje nelyginamos. */
const IS3 = typeof window.PL3 !== 'undefined', PX = typeof window.PLX !== 'undefined' ? window.PLX : null, STKEY = PX && PX.c !== 'LT' ? `perfStateX${PX.c}${PX.pl}` : IS3 ? 'perfState3' : 'perfState';
if (PX) { BXM.c = PX.c; BXM.pl = PX.pl; }   // Baltijos šalys: tas pats puslapis kitos šalies fondams (build_site.py build_baltic)
/* Rezultatų ir palyginimo puslapis. Priklauso nuo: data.js (DATA), events.js (EVENTS), common.js. */
addStrings({
  idxLbl: 'Compare with',
  from: 'From', to: 'To', group: 'Group', ret: 'Return', rank: 'Rank (1 = best)', avg: 'Average', avgW: 'Weighted', avgWt: 'Average weighted by the funds’ net assets (larger funds count more)',
  hSum: 'Automatic summary', winsel: p => `Selected period (${p})`, win1w: 'Last 7 days', win1m: 'Last month', qPlace: 'Quarter', yPlace: 'Year',
  hMarket: 'Whole market: return and rank by age group', hFund: 'Compare funds',
  hRet: 'Return over the period, %', hRank: 'Rank within the age group (1 = best return)',
  cpiBtn: 'Inflation line', cpiLine: 'Inflation (HICP, Lithuania)',
  hRelM: 'Relative to the peers, pp', hAnnM: 'Annualized return, %', mrefNone: 'each vs. median of the other five', mrefPick: r => `${r} minus each peer`,
  peerMed: r => r ? `Median ex ${r}` : 'Median', peerAvg: 'Peers’ avg.',
  hOv: 'Overall ranking across all groups and periods', ovAll: 'All periods', realOff: 'Nominal', realOn: 'Real (after inflation)', realTip: m => `Real return = nominal return adjusted for Lithuanian inflation (consumer price index, State Data Agency; latest month ${m}). Applies only to the return line charts and their tables; the return tables (heatmap), risk and year tables stay nominal. Switched off again on each visit.`, ovCommonOff: 'All comparisons', ovCommonOn: 'Only where all 6 take part', ovCommonNote: 'Younger funds (e.g. Goindex) take part in fewer comparisons than the others, so their shares are based on a different set. “Only where all 6 take part” keeps just the comparisons in which every manager has a result, so all are compared on the same basis.', ovLong: '1 yr and longer', ovPick: 'Periods included:',
  hBar: 'Return over the period', mxlTip2: 'The metrics with the daily unit values used and Excel formulas', mxl: 'Excel with formulas', mxlTip: 'The four tables with the unit values used and Excel formulas, so every number can be checked', gxBtn: 'Since Goindex start', gxNote: d => `“Since Goindex start” is on: in each age group every fund is measured from the start of the Goindex fund (${d}) or from the period start, whichever is later, so all six providers are compared over the same dates.`,
  nOv: (pers, ng) => `How to read: for each of the ${ng} age groups and each selected period (${pers}) the providers are ranked by return – each such ranking is one comparison. “Comparisons” = how many rankings the provider took part in (it is left out where its fund did not exist at the period start or has no fresh data; rankings with fewer than 3 providers are skipped), so the maximum is ${ng} × the number of periods. “1st places” = how many of them it won; “% 1st” and “% 1st–2nd” = share of its comparisons; “Avg. rank” = average position (1 = best). Each period ends on its group’s latest date.`,
  mMarket: p => `Period: ${p}. Colours show the rank within each row (green = best, red = worst).`,
  nMarket: 'Return = change in unit value between the period start and the latest common date in each group. “–” = the fund did not exist at the start of the period or has no fresh data. Average row: simple average across the age groups where the fund has a value. Asset-weighted row: the same groups, each weighted by the fund’s latest net assets – closer to how the provider’s members’ money as a whole did.',
  thCmp: 'Comparisons', thFirst: '1st places', thFirstPct: '% 1st', thTop2: '% 1st–2nd', thAvgRank: 'Avg. rank',
  rmBest: 'Best ratio', rmAvgRank: 'Average place', rmTip: (r, v, k, n) => `Return ${r}, volatility ${v} % · place ${k} of ${n}`,
  nRmT: (rf, auto) => `Return-to-risk ratio (Sharpe) = (annualised return − ${auto ? `average €STR over the period, ≈ ${rf} %` : `risk-free rate ${rf} %`}) ÷ annualised volatility, for the period, age groups and providers chosen above. Higher = more return per unit of risk. Colour = place within the age group (green = best); funds are compared only with the same age group. “Average place” = the provider’s average place across the chosen groups. On periods shorter than a year the annualised figures are less reliable.`,
  hDd: 'Run-up and drawdown',
  hFee: 'Fee impact over time', feeLife: 'Life-cycle funds', feeM: 'Monthly contribution', feeR: 'Assumed return before fees, % p.a.', feeYrs: y => `${y} yr`,
  feeRate: 'Fee, % p.a.', feeContrib: 'Paid in', feeGross: 'Final sum without fees', feeNet: 'Final sum with fees', feePaid: 'Fees paid', feeLoss: 'Lower final sum, €', feeLossPct: 'Lower final sum, %',
  capFee: (m, y, r) => `${num(m, 0)} € every month for ${y} years at ${num(r, 1)} % a year before fees. The only difference between providers is the asset-based management fee (Bank of Lithuania list); contribution fees and the real future return are not included.`,
  hRisk: 'Return-to-risk ratio (Sharpe) by group', hRel: 'Return vs. age-group average', relAvg: 'average', pp: 'pp',
  capRel: t => `${t}. Each bar = the fund’s return minus the simple average of all funds in its age group, in percentage points; right of the centre line = better than average. Same scale for all groups.`, axVol: 'Volatility, % p.a.', axRet: 'Return over the period, %',
  capRisk: (t, n) => `${t}. Each dot is one fund (${n}); colour = provider. Choose the period, age groups and providers above the chart.`, rmGroups: 'Age groups:', rmProvs: 'Providers:', rmAll: 'All',
  cMetrics: (a, ra, z, rz, v, rv) => `<b>${a}</b> earned the most (${ra}), <b>${z}</b> the least (${rz}); <b>${v}</b> was the least volatile (${rv}).`,
  cCal: (y, a, ra, z, rz) => `In ${y} the best was <b>${a}</b> (${ra}), the weakest <b>${z}</b> (${rz}).`,
  cFee: (y, lo, hi, d) => `Over ${y} years savings in the lowest-fee (${lo}) and highest-fee (${hi}) funds differ by <b>${d}</b>.`,
  pnav: ['Return tables (heatmap)', 'Leaders & laggards', 'Return line charts', 'Risk & drawdowns', 'Returns by year & month', 'Market insights'],
  hMetrics: 'Performance metrics', hCal: 'Calendar-year returns', hRoll: 'Rolling returns (to the latest date)',
  hQP: 'Rank by period (this group; 1 = best)', hHm: 'Monthly returns heat map –',
  thRank: '#', thFund: 'Manager', thPeriodRet: 'Return, period', thVol: 'Volatility p.a., period', thMdd: 'Max drawdown, period',
  thInception: 'Inception', thCagr: 'Return p.a. since inception', thVolAll: 'Volatility p.a. since inception', thMddAll: 'Max drawdown since inception',
  thRet1m: '1 mo', thRet3m: '3 mo', thRet6m: '6 mo', thRet1y: '1 yr', thRet3y: '3 yr p.a.', thRet5y: '5 yr p.a.',
  thR1avg: 'Rolling 1-yr: average', thR1min: 'min', thR1max: 'max', thR1pos: '% positive', thYear: 'Year',
  csLbl: 'Chart start', csPeriod: 'Start of the period', csYoung: 'Since the youngest fund’s start', csFrom: p => `Since ${p} start`,
  ytd: 'YTD', mChart: (g, p) => `${g} · ${p}. Returns rebased to 0 % at the start of the period.`,
  mZoom: (g, a, b) => `${g} · zoomed ${a} → ${b}. Returns rebased to 0 % at the start of the zoomed range.`,
  nFund: 'Volatility = standard deviation of daily returns × √252 (days with no price change are excluded; days when only one manager published a value – e.g. SEB on public holidays – are skipped in daily statistics, the change is measured to the next common day). Annualised return = compound annual growth between the first and last available price (shown only for histories of at least one year). Max drawdown = largest peak-to-trough fall. * = fund started during that year (return since inception). Rolling returns longer than one year are annualised. Unit values are already net of fees and taxes. Past performance is not a guide to future returns.',
  foot: 'Data is collected automatically from the providers\' websites and APIs; for information only, not investment advice.',
  share: 'Copy link', copied: 'Link copied', xlsx: 'Excel', xlsxBusy: 'Preparing…', allFunds: 'All funds', allNote: 'The chart is drawn for one age group at a time – pick a group above to see it. The tables below show all funds; ranks and highlighted best values are within each age group.', capMetrics2: '“Since inception” columns: each fund’s first date → end date.', xlsxDay: 'Daily table (.xlsx)', xlsxDayTip: 'Same layout as the old daily file (fund, date, unit value, net assets): one row per fund for the chosen date; default = latest. If a fund has no value on that day, its last earlier value is used.', xlsxFail: 'Could not load the Excel library (no internet?).', print: 'Print / PDF',
  viewret: 'Return', viewdiff: 'Difference', diffFrom: 'from', diffAvg: 'Group average', mDiff: r => `Lines show each fund’s cumulative return minus ${r ? r + '’s' : 'the group average'}, in % (0 = ${r || 'group average'}).`,
  eventsBtn: 'Market events', resetZoom: 'Reset zoom', png: 'Download PNG', zoomHint: 'Tip: drag across the chart to zoom; hover a provider to highlight it; click a name at the chart’s right edge (or double-click a chip) to pin it.',
  advBtn: 'Advanced metrics: Sharpe, best and worst month', rf: 'Risk-free rate, % p.a.', rfAvg: 'average €STR over the period', rfAutoBtn: 'Use €STR',
  hAdv: 'Advanced metrics', thAnn: 'Return p.a., period', thSharpe: 'Sharpe ratio', thBestD: 'Best day', thWorstD: 'Worst day', thBestM: 'Best month', thWorstM: 'Worst month',
  thBestY: 'Best year', thWorstY: 'Worst year', thPosM: '% positive months',
  nAdv: 'For the selected period. Sharpe = (annualised return − risk-free rate) ÷ annualised volatility; default rate – average €STR over the same period. Higher Sharpe – more return for the same risk. Bold – best value in the group (volatility – lowest). Month date – on hover. Annualised figures are unreliable for periods shorter than a year.',
  notShown: l => `Not shown on the chart (started later than the period start): ${l}. Pick a shorter period to see them.`,
  capSpan: (l, a, e) => `${l}: ${a} → ${e}`, byGroup: 'start differs by group', capByRow: l => `${l}: each group’s period (from → to) is shown under its name`, endByGroup: 'end differs by group',
  capOv: (h, d) => `${h}; every period ends on its group’s latest date (up to ${d})`,
  capMetrics: (a, e) => `Period columns: ${a} → ${e}. “Since inception” columns: each fund’s first date → ${e}.`,
  capCal: (y0, y1, e) => `Calendar years ${y0}–${y1}; the last column is year to date (to ${e}).`,
  capRoll: e => `Rolling windows ending ${e}; “Rolling 1-yr” statistics use every 12-month window in the fund’s history.`,
  capQP: (e, a) => `Periods ending ${e}; “All history” starts ${a}.`,
  capHm: (p, a, e) => `${p}: monthly returns ${a} → ${e}; the first and last months may be partial.`,
  capAdv: (a, e) => `Period ${a} → ${e}; best / worst calendar year: whole history.`,
  covTitle: 'Data coverage', covLater: (p, d) => `${p}: data starts ${d} – later than the other funds in this group (the fund is newer or earlier history is not available), so long periods and “since inception” figures cover a shorter history.`,
  covSeb: 'Earlier history has not been loaded yet (only data from the date above is available).',
  sumNoData: 'Not enough data.', sumLatest: d => `Latest data: <b>${d}</b>.`,
  sumLead: (p, k, n) => `<b>${p}</b> led in ${k} of ${n} age groups.`, sumLag: (p, k, n) => `<b>${p}</b> lagged in ${k} of ${n} age groups.`,
  sumMove: (p, g, v, d) => `Largest one-day move: <b>${p}</b> (${g}) <b>${v}</b> on ${d}.`,
  thGroup: 'Group', thLeader: 'Leader', thLagger: 'Laggard', thSpread: 'Spread, %', thMove: 'Largest 1-day move', thUp1: 'Largest 1-day rise', thDn1: 'Largest 1-day fall',
  nSum: 'Computed automatically from the latest data in each age group; leader / laggard by return over the window.',
  info: {
    fee: 'Every month the contribution is added, the money grows at the assumed return, and the management fee (annual % ÷ 12) is deducted from the accumulated assets – the way II pillar fees are charged (daily, already included in unit values). “Fees paid” = all fees deducted; “Lower final sum” also includes the return those fees would have earned. Fees: base asset-based fee from the Bank of Lithuania list (life-cycle funds of a manager share one fee).',
    dd: 'Run-up = the largest rise of the unit value from its lowest point within a month, quarter or year; drawdown = the largest fall from its highest point within that period. Together they show how widely the fund swung inside each period, not only where it ended. “Line” shows the cumulative return and how far the fund was below its previous high on every day – the deepest dip is the maximum drawdown.',
    rel: 'Shows how far each fund is above or below its peers: return over the selected period minus the simple (unweighted) average return of all funds in the same age group. Provider chips only hide bars; the average always uses all funds with fresh data.',
    rf: () => DATA.rf ? `Default: the average €STR (euro short-term rate, published daily by the European Central Bank) over each fund’s period – the rate a risk-free deposit would actually have earned over the same days (before October 2019: EONIA − 0.085 pp, the ECB’s official link between the two). The field shows the average for the selected period; latest value ${num(DATA.rf.value, 2)} % p.a. on ${DATA.rf.date}. If the history is unavailable, the latest value is used. It is the standard risk-free rate for euro investors (all Lithuanian pension fund members invest in EUR) and is updated automatically with the site data. Source: ${DATA.rf.source}. A value you type is used for all periods; “Use €STR” returns to the automatic average.` : 'The automatic €STR rate (European Central Bank) is not available yet, so 2 % p.a. is used. You can type your own value.',
    riskmap: 'Horizontally: volatility (annualised standard deviation of daily returns over the selected period). Vertically: return over the same period. Up and to the left is better: more return for less risk. Only funds with fresh data and at least 20 days of returns are shown.',
    ret: 'Change in unit value between the start and end of the period. Unit values are already net of fees and taxes, so no further deduction is needed.',
    rank: 'Position of each provider within its age group by return over the selected period; 1 = best.',
    relm: 'Without a selected provider: each provider’s return minus the median return of the other five in the same age group. With a selected provider: that provider’s return minus each peer’s return; the last column is minus the simple average of the peers. Green = the first one is ahead, red = behind. pp = percentage points.',
    annm: 'Return over the period converted to a yearly rate: (1 + return)^(365.25 ÷ days) − 1. For periods shorter than a year this extrapolates, so read it with care.',
    overall: 'Every age group × every period is one comparison. Counts how often a provider is first, in the top two, and its average rank. Short periods are noisy, so the “1 yr and longer” view is usually fairer.',
    vol: 'Volatility = standard deviation of daily returns × √252 – how much the unit value fluctuates; higher = more risk. Days with no price change are excluded.',
    mdd: 'Maximum drawdown = the largest fall from a peak to a later trough. Shows the worst loss an investor could have suffered.',
    cagr: 'Compound annual growth rate between the first and last available unit value (shown only when the history is at least one year).',
    cal: 'Return for each calendar year. * = the fund started during that year, so the figure covers only part of it. The last column is the current year to date.',
    roll: 'Return over the last 1, 3, 6, 12, 36, 60 months (longer than a year – annualised). Rolling 1-yr = every possible 12-month window in history: average, worst, best and share that were positive.',
    heat: 'Return in each calendar month (rows = years). Green = gain, red = loss; the last column is the year.',
    sharpe: 'Sharpe ratio = (annualised return − risk-free rate) ÷ annualised volatility. Higher = better return per unit of risk. By default the risk-free rate is the average €STR over the same period; you can type your own (e.g. a deposit rate).',
    bestworst: 'Best / worst single day and calendar month inside the selected period, and best / worst full calendar year over the whole history.',
    posm: 'Share of full calendar months with a positive return, within the selected period.',
    idx: 'Dashed lines and grey rows = world equity indexes for comparison: MSCI ACWI (all world stocks) and MSCI World (developed markets) – Net Return in EUR, published by MSCI; S&P 500 – Total Return in USD (dividends reinvested) converted to EUR at the ECB rate. Index values have no fees, while fund unit values are already net of management fees. Pension funds also hold bonds (especially for older age groups), so they are expected to lag equities in rising markets and fall less in crises. In the tables “since inception” for an index = since the earliest fund in the group started.',
    events: 'Shows key market and pension-system events on the chart. Hover (or see the list below the chart) for what happened and the source. Off by default.',
    summary: 'Generated automatically from the latest data: who leads and lags over the last 7 days or month in each age group, and the largest one-day move.',
    coverage: 'Some funds have a shorter history than their peers.',
  },
}, {
  idxLbl: 'Palyginti su',
  from: 'Nuo', to: 'Iki', group: 'Grupė', ret: 'Grąža', rank: 'Vieta (1 = geriausia)', avg: 'Vidurkis', avgW: 'Svertinis', avgWt: 'Svertinis vidurkis pagal fondų grynuosius aktyvus (didesni fondai sveria daugiau)',
  hSum: 'Automatinė santrauka', winsel: p => `Pasirinktas laikotarpis (${p})`, win1w: 'Paskutinės 7 dienos', win1m: 'Paskutinis mėnuo', qPlace: 'Ketvirtis', yPlace: 'Metai',
  hMarket: 'Visa rinka: grąža ir vieta pagal amžiaus grupes', hFund: 'Fondų palyginimas',
  hRet: 'Grąža laikotarpyje, %', hRank: 'Vieta amžiaus grupėje (1 = geriausia grąža)',
  cpiBtn: 'Infliacijos linija', cpiLine: 'Infliacija (SVKI, Lietuva)',
  hRelM: 'Palyginimas su konkurentais, p. p.', hAnnM: 'Metinė grąža, %', mrefNone: 'kiekvienas – su kitų penkių mediana', mrefPick: r => `${r} minus kiekvienas konkurentas`,
  peerMed: r => r ? `Mediana be ${r}` : 'Mediana', peerAvg: 'Konkurentų vid.',
  hOv: 'Bendra reitingų lentelė (visos grupės ir laikotarpiai)', ovAll: 'Visi laikotarpiai', realOff: 'Nominali', realOn: 'Reali (po infliacijos)', realTip: m => `Reali grąža = nominali grąža, atėmus Lietuvos infliaciją (vartotojų kainų indeksas, Valstybės duomenų agentūra; paskutinis mėnuo ${m}). Taikoma tik linijinėms grąžų diagramoms ir jų lentelėms; grąžų lentelės (heatmap), rizika ir metų lentelės lieka nominalios. Kiekvieną apsilankymą vėl išjungiama.`, ovCommonOff: 'Visi palyginimai', ovCommonOn: 'Tik kur dalyvauja visi 6', ovCommonNote: 'Jaunesni fondai (pvz. Goindex) dalyvauja mažiau palyginimų nei kiti, todėl jų dalys skaičiuojamos iš kitokio rinkinio. „Tik kur dalyvauja visi 6“ palieka tik tuos palyginimus, kuriuose rezultatą turi visi valdytojai – tada visi lyginami vienodai.', ovLong: '1 metai ir ilgesni', ovPick: 'Įtraukti laikotarpiai:',
  hBar: 'Laikotarpio grąža', mxlTip2: 'Rodikliai su naudotomis dienų vieneto vertėmis ir Excel formulėmis', mxl: 'Excel su formulėmis', mxlTip: 'Keturios lentelės su naudotomis vieneto vertėmis ir Excel formulėmis – kiekvieną skaičių galima patikrinti', gxBtn: 'Nuo Goindex pradžios', gxNote: d => `Įjungta „Nuo Goindex pradžios“: kiekvienoje amžiaus grupėje visi fondai skaičiuojami nuo Goindex fondo pradžios (${d}) arba nuo laikotarpio pradžios, jei ji vėlesnė, todėl visi šeši tiekėjai lyginami per tas pačias datas.`,
  nOv: (pers, ng) => `Kaip skaityti: kiekvienoje iš ${ng} amžiaus grupių ir kiekvienu pažymėtu laikotarpiu (${pers}) tiekėjai surikiuojami pagal grąžą – kiekvienas toks rikiavimas yra vienas palyginimas. „Palyginimų“ = kiek rikiavimų tiekėjas dalyvavo (jis neįtraukiamas, jei laikotarpio pradžioje jo fondo dar nebuvo arba nėra naujų duomenų; rikiavimai, kuriuose mažiau nei 3 tiekėjai, praleidžiami), todėl daugiausia gali būti ${ng} × laikotarpių skaičius. „1 vietų“ = kiek kartų buvo pirmas; „% 1 vietų“ ir „% 1–2 vietų“ = dalis nuo jo palyginimų; „Vid. vieta“ = vidutinė vieta (1 = geriausia). Kiekvienas laikotarpis baigiasi savo grupės paskutine diena.`,
  mMarket: p => `Laikotarpis: ${p}. Spalvos rodo vietą kiekvienoje eilutėje (žalia – geriausia, raudona – prasčiausia).`,
  nMarket: 'Grąža = vieneto vertės pokytis tarp laikotarpio pradžios ir paskutinės bendros dienos grupėje. „–“ = fondo laikotarpio pradžioje dar nebuvo arba nėra naujų duomenų. Vidurkio eilutė: paprastas vidurkis tarp amžiaus grupių, kuriose fondas turi reikšmę. Svertinio vidurkio eilutė: tos pačios grupės, kiekviena pasverta pagal fondo paskutinius grynuosius aktyvus – artimiau tam, kaip sekėsi visiems valdytojo dalyvių pinigams.',
  thCmp: 'Palyginimų', thFirst: '1 vietų', thFirstPct: '% 1 vietų', thTop2: '% 1–2 vietų', thAvgRank: 'Vid. vieta',
  rmBest: 'Geriausias santykis', rmAvgRank: 'Vidutinė vieta', rmTip: (r, v, k, n) => `Grąža ${r}, svyravimas ${v} % · vieta ${k} iš ${n}`,
  nRmT: (rf, auto) => `Grąžos ir rizikos santykis (Sharpe) = (metinė grąža − ${auto ? `vidutinė laikotarpio €STR, ≈ ${rf} %` : `be rizikos palūkanų norma ${rf} %`}) ÷ metinis svyravimas, pagal virš grafiko pasirinktą laikotarpį, amžiaus grupes ir tiekėjus. Didesnis = daugiau grąžos vienam rizikos vienetui. Spalva – vieta amžiaus grupėje (žalia = geriausia); fondai lyginami tik su tos pačios grupės fondais. „Vidutinė vieta“ – tiekėjo vidutinė vieta pasirinktose grupėse. Trumpesniais nei metų laikotarpiais metiniai skaičiai mažiau patikimi.`,
  hDd: 'Kilimas ir kritimas',
  hFee: 'Mokesčių poveikis laike', feeLife: 'Gyvenimo ciklo fondai', feeM: 'Įmoka per mėnesį', feeR: 'Prielaidinė grąža prieš mokesčius, % per metus', feeYrs: y => `${y} ${y >= 10 ? 'metų' : 'metai'}`,
  feeRate: 'Mokestis, % per metus', feeContrib: 'Įmokėta', feeGross: 'Sukaupta be mokesčių', feeNet: 'Sukaupta su mokesčiais', feePaid: 'Sumokėta mokesčių', feeLoss: 'Mažesnė suma, €', feeLossPct: 'Mažesnė suma, %',
  capFee: (m, y, r) => `${num(m, 0)} € kas mėnesį per ${y} ${y >= 10 ? 'metų' : 'metus'}, kai grąža prieš mokesčius – ${num(r, 1)} % per metus. Valdytojai skiriasi tik valdymo mokesčiu nuo turto (Lietuvos banko sąrašas); atskaitymai nuo įmokų ir tikroji ateities grąža neįskaičiuoti.`,
  hRisk: 'Grąžos ir rizikos santykis (Sharpe) pagal grupes', hRel: 'Grąža palyginti su amžiaus grupės vidurkiu', relAvg: 'vidurkis', pp: 'p. p.',
  capRel: t => `${t}. Kiekviena juosta – fondo grąža minus visų tos amžiaus grupės fondų paprastas vidurkis, procentiniais punktais; dešiniau vidurio linijos – geriau už vidurkį. Visoms grupėms ta pati skalė.`, axVol: 'Svyravimas, % per metus', axRet: 'Grąža per laikotarpį, %',
  capRisk: (t, n) => `${t}. Kiekvienas taškas – vienas fondas (${n}); spalva – tiekėjas. Laikotarpį, amžiaus grupes ir tiekėjus pasirinkite virš grafiko.`, rmGroups: 'Amžiaus grupės:', rmProvs: 'Tiekėjai:', rmAll: 'Visos',
  cMetrics: (a, ra, z, rz, v, rv) => `Daugiausia uždirbo <b>${a}</b> (${ra}), mažiausiai – <b>${z}</b> (${rz}); mažiausiai svyravo <b>${v}</b> (${rv}).`,
  cCal: (y, a, ra, z, rz) => `${y} m. geriausias – <b>${a}</b> (${ra}), silpniausias – <b>${z}</b> (${rz}).`,
  cFee: (y, lo, hi, d) => `Per ${y} ${y >= 10 ? 'metų' : 'metus'} mažiausio (${lo}) ir didžiausio (${hi}) mokesčio fonduose sukauptos sumos skiriasi <b>${d}</b>.`,
  pnav: ['Grąžų lentelės (heatmap)', 'Lyderiai ir atsilikėliai', 'Linijinės grąžų diagramos', 'Rizika ir kritimai (drawdown)', 'Grąža pagal metus ir mėnesius', 'Rinkos įžvalgos'],
  hMetrics: 'Rezultatų rodikliai', hCal: 'Kalendorinių metų grąža', hRoll: 'Slenkanti grąža (iki paskutinės dienos)',
  hQP: 'Vieta pagal laikotarpį (ši grupė; 1 = geriausia)', hHm: 'Mėnesių grąžos šilumos žemėlapis –',
  thRank: '#', thFund: 'Valdytojas', thPeriodRet: 'Grąža laikotarpyje', thVol: 'Svyravimas per metus, laikotarpyje', thMdd: 'Didžiausias kritimas, laikotarpyje',
  thInception: 'Pradžia', thCagr: 'Metinė grąža nuo įsteigimo', thVolAll: 'Svyravimas per metus nuo įsteigimo', thMddAll: 'Didžiausias kritimas nuo įsteigimo',
  thRet1m: '1 mėn.', thRet3m: '3 mėn.', thRet6m: '6 mėn.', thRet1y: '1 metai', thRet3y: '3 metai, metinė', thRet5y: '5 metai, metinė',
  thR1avg: 'Slenkantys 1 metai: vidurkis', thR1min: 'min.', thR1max: 'maks.', thR1pos: '% teigiamų', thYear: 'Metai',
  csLbl: 'Grafiko pradžia', csPeriod: 'Laikotarpio pradžia', csYoung: 'Nuo jauniausio fondo pradžios', csFrom: p => `Nuo ${p} pradžios`,
  ytd: 'Šie metai', mChart: (g, p) => `${g} · ${p}. Grąža perskaičiuota į 0 % laikotarpio pradžioje.`,
  mZoom: (g, a, b) => `${g} · priartinta ${a} → ${b}. Grąža perskaičiuota į 0 % priartinto laikotarpio pradžioje.`,
  nFund: 'Svyravimas = dienos grąžų standartinis nuokrypis × √252 (dienos be kainos pokyčio neįtraukiamos; dienos, kai vertę paskelbė tik vienas valdytojas – pvz. SEB per šventes – dienos statistikoje praleidžiamos, pokytis skaičiuojamas iki kitos bendros dienos). Metinė grąža = sudėtinis metinis augimas tarp pirmos ir paskutinės turimos kainos (rodoma tik bent vienerių metų istorijai). Didžiausias kritimas = didžiausias nuosmukis nuo viršūnės iki dugno. * = fondas pradėjo veikti tais metais (grąža nuo įsteigimo). Ilgesnė nei metų slenkanti grąža perskaičiuota metine. Vieneto vertė jau yra po mokesčių ir mokesčių fondui. Praeities rezultatai negarantuoja ateities grąžos.',
  foot: 'Duomenys renkami automatiškai iš tiekėjų svetainių ir API; tai informacinė medžiaga, ne investavimo rekomendacija.',
  share: 'Kopijuoti nuorodą', copied: 'Nuoroda nukopijuota', xlsx: 'Excel', xlsxBusy: 'Ruošiama…', allFunds: 'Visi fondai', allNote: 'Grafikas braižomas vienai amžiaus grupei – pasirinkite grupę aukščiau, kad jį pamatytumėte. Lentelėse žemiau rodomi visi fondai; vietos ir paryškintos geriausios reikšmės skaičiuojamos kiekvienoje amžiaus grupėje.', capMetrics2: 'Stulpeliai „nuo įsteigimo“: kiekvieno fondo pirma diena → pabaigos data.', xlsxDay: 'Dienos lentelė (.xlsx)', xlsxDayTip: 'Toks pat išdėstymas kaip senajame dienos faile (fondas, data, vieneto vertė, grynieji aktyvai): po eilutę kiekvienam fondui pasirinktai dienai; pagal nutylėjimą – naujausia. Jei fondas tą dieną vertės neturi, imama paskutinė ankstesnė.', xlsxFail: 'Nepavyko įkelti Excel bibliotekos (nėra interneto?).', print: 'Spausdinti / PDF',
  viewret: 'Grąža', viewdiff: 'Skirtumas', diffFrom: 'nuo', diffAvg: 'Grupės vidurkio', mDiff: r => `Linijos rodo kiekvieno fondo sukauptą grąžą minus ${r ? r + ' grąža' : 'grupės vidurkis'}, procentais (0 = ${r || 'grupės vidurkis'}).`,
  eventsBtn: 'Rinkų įvykiai', resetZoom: 'Atstatyti mastelį', png: 'Atsisiųsti PNG', zoomHint: 'Patarimas: pele pažymėkite sritį grafike, kad priartintumėte; užveskite pelę ant tiekėjo, kad jį paryškintumėte; paspauskite pavadinimą grafiko dešinėje (arba dukart paspauskite mygtuką), kad jį prisegtumėte.',
  advBtn: 'Papildomi rodikliai: Sharpe, geriausias ir blogiausias mėnuo', rf: 'Be rizikos palūkanų norma, % per metus', rfAvg: 'vidutinė laikotarpio €STR', rfAutoBtn: 'Grąžinti €STR',
  hAdv: 'Papildomi rodikliai', thAnn: 'Metinė grąža, laikotarpyje', thSharpe: 'Sharpe koeficientas', thBestD: 'Geriausia diena', thWorstD: 'Blogiausia diena', thBestM: 'Geriausias mėnuo', thWorstM: 'Blogiausias mėnuo',
  thBestY: 'Geriausi metai', thWorstY: 'Blogiausi metai', thPosM: '% teigiamų mėnesių',
  nAdv: 'Pasirinktam laikotarpiui. Sharpe = (metinė grąža − be rizikos palūkanų norma) ÷ metinis svyravimas; numatyta norma – vidutinė €STR per tą patį laikotarpį. Didesnis Sharpe – daugiau grąžos už tą pačią riziką. Paryškinta – geriausia reikšmė grupėje (svyravimo – mažiausia). Mėnesio data – užvedus pelę. Trumpesniems nei metų laikotarpiams metiniai skaičiai nepatikimi.',
  notShown: l => `Grafike nerodoma (pradėjo vėliau nei laikotarpio pradžia): ${l}. Pasirinkite trumpesnį laikotarpį, kad juos matytumėte.`,
  capSpan: (l, a, e) => `${l}: ${a} → ${e}`, byGroup: 'pradžia skiriasi pagal grupę', capByRow: l => `${l}: kiekvienos grupės laikotarpis (nuo → iki) nurodytas eilutėje po jos pavadinimu`, endByGroup: 'pabaiga skiriasi pagal grupę',
  capOv: (h, d) => `${h}; kiekvienas laikotarpis baigiasi savo grupės paskutine diena (iki ${d})`,
  capMetrics: (a, e) => `Laikotarpio stulpeliai: ${a} → ${e}. Stulpeliai „nuo įsteigimo“: kiekvieno fondo pirma diena → ${e}.`,
  capCal: (y0, y1, e) => `Kalendoriniai metai ${y0}–${y1}; paskutinis stulpelis – šie metai iki šiol (iki ${e}).`,
  capRoll: e => `Slenkantys langai, baigiantys ${e}; „Slenkantys 1 metai“ rodikliai naudoja visus 12 mėn. langus fondo istorijoje.`,
  capQP: (e, a) => `Laikotarpiai baigiasi ${e}; „Visa istorija“ prasideda ${a}.`,
  capHm: (p, a, e) => `${p}: mėnesių grąža ${a} → ${e}; pirmas ir paskutinis mėnuo gali būti nepilni.`,
  capAdv: (a, e) => `Laikotarpis ${a} → ${e}; geriausi / blogiausi kalendoriniai metai – visa istorija.`,
  covTitle: 'Duomenų aprėptis', covLater: (p, d) => `${p}: duomenys prasideda ${d} – vėliau nei kitų šios grupės fondų (fondas naujesnis arba ankstesnės istorijos nėra), todėl ilgi laikotarpiai ir rodikliai „nuo įsteigimo“ apima trumpesnę istoriją.`,
  covSeb: 'Ankstesnė istorija dar neįkelta (turimi tik duomenys nuo nurodytos dienos).',
  sumNoData: 'Duomenų nepakanka.', sumLatest: d => `Naujausi duomenys: <b>${d}</b>.`,
  sumLead: (p, k, n) => `<b>${p}</b> pirmavo ${k} iš ${n} amžiaus grupių.`, sumLag: (p, k, n) => `<b>${p}</b> atsiliko ${k} iš ${n} amžiaus grupių.`,
  sumMove: (p, g, v, d) => `Didžiausias vienos dienos pokytis: <b>${p}</b> (${g}) <b>${v}</b>, ${d}.`,
  thGroup: 'Grupė', thLeader: 'Lyderis', thLagger: 'Atsiliekantis', thSpread: 'Skirtumas, %', thMove: 'Didžiausias 1 d. pokytis', thUp1: 'Didžiausias 1 d. kilimas', thDn1: 'Didžiausias 1 d. kritimas',
  nSum: 'Skaičiuojama automatiškai iš naujausių kiekvienos amžiaus grupės duomenų; lyderis / atsiliekantis – pagal grąžą pasirinktame lange.',
  info: {
    fee: 'Kiekvieną mėnesį pridedama įmoka, pinigai auga prielaidine grąža, o valdymo mokestis (metinis % ÷ 12) atskaitomas nuo sukaupto turto – taip, kaip II pakopoje (kasdien, jau įskaičiuota į vieneto vertę). „Sumokėta mokesčių“ = visi atskaityti mokesčiai; „Mažesnė suma“ apima ir grąžą, kurią tie pinigai būtų uždirbę. Mokesčiai – bazinis mokestis nuo turto iš Lietuvos banko sąrašo (vieno valdytojo gyvenimo ciklo fondų mokestis vienodas).',
    dd: 'Kilimas = didžiausias vieneto vertės pakilimas nuo žemiausio taško per mėnesį, ketvirtį ar metus; kritimas = didžiausias nuosmukis nuo aukščiausio taško per tą laikotarpį. Kartu jie parodo, kaip plačiai fondas svyravo kiekvieno laikotarpio viduje, o ne tik kuo jis baigėsi. „Linija“ rodo sukauptą grąžą ir kiek kiekvieną dieną fondas buvo žemiau ankstesnės viršūnės – giliausia duobė ir yra didžiausias kritimas.',
    rel: 'Parodo, kiek kiekvienas fondas lenkia savo konkurentus arba atsilieka nuo jų: grąža per pasirinktą laikotarpį minus paprastas (nesvertinis) visų tos pačios amžiaus grupės fondų grąžos vidurkis. Tiekėjų mygtukai tik paslepia juostas – vidurkis visada skaičiuojamas iš visų fondų su šviežiais duomenimis.',
    rf: () => DATA.rf ? `Numatyta: vidutinė €STR (euro trumpalaikių palūkanų norma, kurią kasdien skelbia Europos centrinis bankas) per kiekvieno fondo laikotarpį – tiek, kiek per tas pačias dienas iš tikrųjų būtų uždirbęs nerizikingas indėlis (iki 2019 m. spalio – EONIA − 0,085 p. p., oficialus ECB ryšys tarp jų). Laukelyje rodomas pasirinkto laikotarpio vidurkis; paskutinė reikšmė ${num(DATA.rf.value, 2)} % per metus (${DATA.rf.date}). Jei istorijos nėra, naudojama paskutinė reikšmė. Tai standartinė nerizikinga norma EUR investuotojams (visi Lietuvos pensijų fondų dalyviai investuoja eurais); ji atnaujinama automatiškai kartu su svetainės duomenimis. Šaltinis: ${DATA.rf.source}. Įrašytas savas skaičius taikomas visiems laikotarpiams; „Grąžinti €STR“ grąžina automatinį vidurkį.` : 'Automatinė €STR norma (Europos centrinis bankas) dar negauta, todėl naudojama 2 % per metus. Galite įrašyti savo skaičių.',
    riskmap: 'Horizontaliai – svyravimas (dienos grąžų standartinis nuokrypis, perskaičiuotas metams) pasirinktu laikotarpiu. Vertikaliai – grąža per tą patį laikotarpį. Aukščiau ir kairiau – geriau: daugiau grąžos už mažesnę riziką. Rodomi tik fondai su šviežiais duomenimis ir bent 20 dienų grąžų.',
    ret: 'Vieneto vertės pokytis tarp laikotarpio pradžios ir pabaigos. Vieneto vertė jau yra po mokesčių ir sąnaudų, todėl papildomai nieko atimti nereikia.',
    rank: 'Kiekvieno tiekėjo vieta savo amžiaus grupėje pagal grąžą pasirinktu laikotarpiu; 1 = geriausia.',
    relm: 'Nepasirinkus valdytojo: kiekvieno valdytojo grąža minus kitų penkių tos pačios amžiaus grupės fondų grąžos mediana. Pasirinkus valdytoją: jo grąža minus kiekvieno konkurento grąža; paskutinis stulpelis – minus paprastas konkurentų vidurkis. Žalia – pirmasis lenkia, raudona – atsilieka. p. p. = procentiniai punktai.',
    annm: 'Laikotarpio grąža, perskaičiuota metams: (1 + grąža)^(365,25 ÷ dienos) − 1. Trumpesniam nei metai laikotarpiui tai ekstrapoliacija – vertinti atsargiai.',
    overall: 'Kiekviena amžiaus grupė × kiekvienas laikotarpis yra vienas palyginimas. Skaičiuojama, kaip dažnai tiekėjas yra pirmas, 1–2 vietoje ir jo vidutinė vieta. Trumpi laikotarpiai triukšmingi, todėl „1 m. ir ilgesni“ dažniausiai teisingesnis.',
    vol: 'Svyravimas = dienos grąžų standartinis nuokrypis × √252 – kiek svyruoja vieneto vertė; didesnis = didesnė rizika. Dienos be kainos pokyčio neįtraukiamos.',
    mdd: 'Didžiausias kritimas = didžiausias nuosmukis nuo viršūnės iki vėlesnio dugno. Rodo blogiausią galimą investuotojo nuostolį.',
    cagr: 'Sudėtinis metinis augimas tarp pirmos ir paskutinės turimos vieneto vertės (rodoma tik bent vienerių metų istorijai).',
    cal: 'Grąža už kiekvienus kalendorinius metus. * = fondas pradėjo veikti tais metais, todėl rodoma tik dalis metų. Paskutinis stulpelis – šie metai iki šiol.',
    roll: 'Grąža per paskutinius 1, 3, 6, 12, 36, 60 mėn. (ilgesnė nei metų – perskaičiuota metine). Slenkantys 1 metai = visi galimi 12 mėn. langai istorijoje: vidurkis, blogiausias, geriausias ir teigiamų dalis.',
    heat: 'Grąža kiekvieną kalendorinį mėnesį (eilutės = metai). Žalia = pelnas, raudona = nuostolis; paskutinis stulpelis – metai.',
    sharpe: 'Sharpe koeficientas = (metinė grąža − be rizikos palūkanų norma) ÷ metinis svyravimas. Didesnis = geresnė grąža vienam rizikos vienetui. Numatyta be rizikos norma – vidutinė €STR per tą patį laikotarpį; galite įrašyti savo (pvz., indėlių palūkanas).',
    bestworst: 'Geriausia / blogiausia viena diena ir kalendorinis mėnuo pasirinktu laikotarpiu bei geriausi / blogiausi pilni kalendoriniai metai per visą istoriją.',
    posm: 'Pilnų kalendorinių mėnesių su teigiama grąža dalis pasirinktame laikotarpyje.',
    idx: 'Punktyrinės linijos ir pilkos eilutės – pasaulio akcijų indeksai palyginimui: MSCI ACWI (viso pasaulio akcijos) ir MSCI World (išsivysčiusios rinkos) – grynosios grąžos (Net Return) indeksai eurais, skelbia MSCI; S&P 500 – su reinvestuotais dividendais (Total Return) doleriais, perskaičiuotas į eurus pagal ECB kursą. Indeksai be jokių mokesčių, o fondų vieneto vertės jau po valdymo mokesčių. Pensijų fondai turi ir obligacijų (ypač vyresnių grupių), todėl kylant rinkoms paprastai atsilieka nuo akcijų, o krizėse krenta mažiau. Lentelėse indekso „nuo pradžios“ = nuo anksčiausio grupės fondo pradžios.',
    events: 'Grafike pažymi svarbius rinkų ir pensijų sistemos įvykius. Užveskite pelę (arba žiūrėkite sąrašą po grafiku), kad pamatytumėte, kas įvyko, ir šaltinį. Pagal nutylėjimą išjungta.',
    summary: 'Sugeneruota automatiškai iš naujausių duomenų: kas pirmauja ir atsilieka per paskutines 7 dienas arba mėnesį kiekvienoje amžiaus grupėje, bei didžiausias vienos dienos pokytis.',
    coverage: 'Kai kurių fondų istorija trumpesnė nei konkurentų.',
  },
});
addStrings3({ idxLbl: "Salīdzināt ar", from: "No", to: "Līdz", group: "Grupa", ret: "Ienesīgums", rank: "Vieta (1 = labākais)", avg: "Vidējais", avgW: "Svērtais", avgWt: "Vidējais, svērts ar fondu neto aktīviem (lielāki fondi sver vairāk)", hSum: "Automātisks kopsavilkums", win1w: "Pēdējās 7 dienas", win1m: "Pēdējais mēnesis", hMarket: "Viss tirgus: ienesīgums un vieta pa grupām", hFund: "Salīdzināt fondus", hRet: "Ienesīgums periodā, %", hRank: "Vieta grupā (1 = labākais ienesīgums)", cpiBtn: "Inflācijas līnija", hRelM: "Salīdzinājumā ar konkurentiem, pp", hAnnM: "Gada ienesīgums, %", peerAvg: "Konkurentu vid.", hOv: "Kopējais reitings visās grupās un periodos", ovAll: "Visi periodi", realOff: "Nominālais", realOn: "Reālais (pēc inflācijas)", ovCommonOff: "Visi salīdzinājumi", ovLong: "1 gads un ilgāk", ovPick: "Iekļautie periodi:", hBar: "Ienesīgums periodā", mxlTip2: "Rādītāji ar izmantotajām dienas daļu vērtībām un Excel formulām", mxl: "Excel ar formulām", thCmp: "Salīdzinājumi", thFirst: "1. vietas", thFirstPct: "% 1.", thTop2: "% 1.–2.", thAvgRank: "Vid. vieta", rmBest: "Labākā attiecība", rmAvgRank: "Vidējā vieta", hDd: "Kāpums un kritums", hRisk: "Ienesīguma un riska attiecība (Sharpe) pa grupām", hRel: "Ienesīgums pret grupas vidējo", relAvg: "vidējais", axVol: "Svārstīgums, % gadā", axRet: "Ienesīgums periodā, %", rmGroups: "Grupas:", rmProvs: "Pārvaldītāji:", rmAll: "Visi", hMetrics: "Rezultātu rādītāji", hCal: "Kalendāro gadu ienesīgums", hRoll: "Slīdošais ienesīgums (līdz jaunākajam datumam)", hQP: "Vieta pa periodiem (šī grupa; 1 = labākais)", hHm: "Mēnešu ienesīguma siltuma karte –", thPeriodRet: "Ienesīgums, periods", thVol: "Svārstīgums gadā, periods", thMdd: "Maks. kritums, periods", thInception: "Sākums", thCagr: "Ienesīgums gadā kopš sākuma", thVolAll: "Svārstīgums gadā kopš sākuma", thMddAll: "Maks. kritums kopš sākuma", thRet1m: "1 mēn.", thRet3m: "3 mēn.", thRet6m: "6 mēn.", thRet1y: "1 g.", thRet3y: "3 g. gadā", thRet5y: "5 g. gadā", thR1avg: "Slīdošais 1 g.: vidējais", thR1pos: "% pozitīvi", thYear: "Gads", csLbl: "Grafika sākums", csPeriod: "Perioda sākums", csYoung: "Kopš jaunākā fonda sākuma", ytd: "Šogad", share: "Kopēt saiti", xlsxBusy: "Sagatavo…", allFunds: "Visi fondi", capMetrics2: "Kolonnas “kopš sākuma”: katra fonda pirmais datums → beigu datums.", xlsxDay: "Dienas tabula (.xlsx)", xlsxFail: "Neizdevās ielādēt Excel bibliotēku (nav interneta?).", print: "Drukāt / PDF", viewret: "Ienesīgums", viewdiff: "Starpība", diffFrom: "no", diffAvg: "Grupas vidējais", eventsBtn: "Tirgus notikumi", resetZoom: "Atiestatīt tālummaiņu", png: "Lejupielādēt PNG", advBtn: "Papildu rādītāji: Sharpe, labākais un sliktākais mēnesis", rf: "Bezriska likme, % gadā", rfAvg: "vidējā €STR periodā", rfAutoBtn: "Izmantot €STR", hAdv: "Papildu rādītāji", thAnn: "Ienesīgums gadā, periods", thSharpe: "Sharpe koeficients", thBestD: "Labākā diena", thWorstD: "Sliktākā diena", thBestM: "Labākais mēnesis", thWorstM: "Sliktākais mēnesis", thBestY: "Labākais gads", thWorstY: "Sliktākais gads", thPosM: "% pozitīvo mēnešu", byGroup: "sākums atšķiras pa grupām", endByGroup: "beigas atšķiras pa grupām", covTitle: "Datu pārklājums", sumNoData: "Nepietiek datu.", thLeader: "Līderis", thLagger: "Atpalicējs", thSpread: "Starpība, %", thMove: "Lielākā 1 dienas izmaiņa", thUp1: "Lielākais 1 dienas kāpums", thDn1: "Lielākais 1 dienas kritums", ovG: "Grupa:", ovGAll: "Visas grupas (kopsavilkums)", ymH: "Gadi un mēneši", monH: "Mēnešu ienesīgums", monY: "Gads" },
  { idxLbl: "Võrdle", from: "Alates", to: "Kuni", group: "Grupp", ret: "Tootlus", rank: "Koht (1 = parim)", avg: "Keskmine", avgW: "Kaalutud", avgWt: "Fondide puhasvaraga kaalutud keskmine (suuremad fondid kaaluvad rohkem)", hSum: "Automaatne kokkuvõte", win1w: "Viimased 7 päeva", win1m: "Viimane kuu", hMarket: "Kogu turg: tootlus ja koht gruppide kaupa", hFund: "Võrdle fonde", hRet: "Tootlus perioodil, %", hRank: "Koht grupis (1 = parim tootlus)", cpiBtn: "Inflatsiooni joon", hRelM: "Võrreldes konkurentidega, pp", hAnnM: "Aastane tootlus, %", peerAvg: "Konkurentide kesk.", hOv: "Üldine pingerida kõigis gruppides ja perioodidel", ovAll: "Kõik perioodid", realOff: "Nominaalne", realOn: "Reaalne (pärast inflatsiooni)", ovCommonOff: "Kõik võrdlused", ovLong: "1 aasta ja pikem", ovPick: "Kaasatud perioodid:", hBar: "Tootlus perioodil", mxlTip2: "Näitajad koos kasutatud päevaste osakuväärtuste ja Exceli valemitega", mxl: "Excel valemitega", thCmp: "Võrdlusi", thFirst: "1. kohad", thFirstPct: "% 1.", thTop2: "% 1.–2.", thAvgRank: "Kesk. koht", rmBest: "Parim suhe", rmAvgRank: "Keskmine koht", hDd: "Tõus ja langus", hRisk: "Tootluse ja riski suhe (Sharpe) gruppide kaupa", hRel: "Tootlus vs grupi keskmine", relAvg: "keskmine", axVol: "Volatiilsus, % aastas", axRet: "Tootlus perioodil, %", rmGroups: "Grupid:", rmProvs: "Fondivalitsejad:", rmAll: "Kõik", hMetrics: "Tulemusnäitajad", hCal: "Kalendriaastate tootlus", hRoll: "Libisev tootlus (viimase kuupäevani)", hQP: "Koht perioodide kaupa (see grupp; 1 = parim)", hHm: "Kuutootluste soojuskaart –", thPeriodRet: "Tootlus, periood", thVol: "Volatiilsus aastas, periood", thMdd: "Maks. langus, periood", thInception: "Algus", thCagr: "Tootlus aastas algusest", thVolAll: "Volatiilsus aastas algusest", thMddAll: "Maks. langus algusest", thRet1m: "1 kuu", thRet3m: "3 kuud", thRet6m: "6 kuud", thRet1y: "1 a", thRet3y: "3 a aastas", thRet5y: "5 a aastas", thR1avg: "Libisev 1 a: keskmine", thR1pos: "% positiivsed", thYear: "Aasta", csLbl: "Graafiku algus", csPeriod: "Perioodi algus", csYoung: "Noorima fondi algusest", ytd: "Tänavu", share: "Kopeeri link", xlsxBusy: "Valmistan ette…", allFunds: "Kõik fondid", capMetrics2: "Veerud “algusest”: iga fondi esimene kuupäev → lõppkuupäev.", xlsxDay: "Päevane tabel (.xlsx)", xlsxFail: "Exceli teeki ei õnnestunud laadida (internet puudub?).", print: "Prindi / PDF", viewret: "Tootlus", viewdiff: "Vahe", diffFrom: "vs", diffAvg: "Grupi keskmine", eventsBtn: "Turusündmused", resetZoom: "Lähtesta suurendus", png: "Laadi alla PNG", advBtn: "Lisanäitajad: Sharpe, parim ja halvim kuu", rf: "Riskivaba määr, % aastas", rfAvg: "keskmine €STR perioodil", rfAutoBtn: "Kasuta €STR-i", hAdv: "Lisanäitajad", thAnn: "Tootlus aastas, periood", thSharpe: "Sharpe'i suhe", thBestD: "Parim päev", thWorstD: "Halvim päev", thBestM: "Parim kuu", thWorstM: "Halvim kuu", thBestY: "Parim aasta", thWorstY: "Halvim aasta", thPosM: "% positiivseid kuid", byGroup: "algus erineb gruppide kaupa", endByGroup: "lõpp erineb gruppide kaupa", covTitle: "Andmete katvus", sumNoData: "Andmeid pole piisavalt.", thLeader: "Liider", thLagger: "Mahajääja", thSpread: "Vahe, %", thMove: "Suurim 1 päeva muutus", thUp1: "Suurim 1 päeva tõus", thDn1: "Suurim 1 päeva langus", ovG: "Grupp:", ovGAll: "Kõik grupid (kokkuvõte)", ymH: "Aastad ja kuud", monH: "Kuutootlused", monY: "Aasta" });   // 4 etapas: LV/ET antraštės ir stulpeliai (ilgesni tekstai – kol kas angliškai)

const PERIOD_IDS = ['1d', '1w', '1m', '3m', '6m', 'ytd', '1y', '3y', '5y', 'max'];            // lentelėms „pagal laikotarpį“ ir bendram reitingui
const OV_PRESETS = { ovAll: PERIOD_IDS, ovLong: ['1y', '3y', '5y', 'max'] };
const presetRange = (per, end, group, sel) => presetRangeF(per, end, group.funds, per === 'max' ? maxAnchor(group, sel) : 0);
// amžiaus grupių tvarka visur vienoda: turto išsaugojimo, 1961–1967 … 2003–2009 (auditas #32)
{ const R3 = { bond: '0', mixed: '1', equity: '2', e30: '1a', e75: '1b', e100: '1c', zz: 'z' };   // III pakopa – pagal riziką (obligacijų, mišraus, akcijų), kaip „Kategorijų grafikuose“; LV – nuo mažiausios akcijų dalies, EE r1…r4, „kiti“ – gale
  DATA.groups.sort((a, b) => (a.id === 'turto' ? '0' : R3[a.id] || a.id).localeCompare(b.id === 'turto' ? '0' : R3[b.id] || b.id)); }
const P = { fgv: 'all', period: 'ytd', from: '', to: '', incTo: '', group: DATA.groups[DATA.groups.length - 1].id, provs: new Set(DATA.providers.map(p => p.id)),
  hmGroup: DATA.groups[DATA.groups.length - 1].id, hl: null, pin: null, view: 'ret', diffRef: 'avg', zoom: null, events: false, adv: false, cs: null, rf: null, hmProv: null, sumWin: 'sel', ovP: new Set(['1y', '3y', '5y', 'max']), gx: false, idx: new Set(['MSCI_ACWI', 'SP500']) };
const $ = id => document.getElementById(id);
const byId = id => DATA.groups.find(g => g.id === id);

/* ---------- būsenos išsaugojimas (naršyklėje) ir dalijimosi nuoroda ---------- */
function saveState() {
  try { localStorage.setItem(STKEY, JSON.stringify({ fgv: P.fgv, period: P.period, from: P.from, to: P.to, group: P.group, provs: [...P.provs], adv: P.adv, rfUser: P.rf, view: P.view, diffRef: P.diffRef, hmProv: P.hmProv, hmGroup: P.hmGroup, mref: P.mref, cpi: !!P.cpi, sumWin: P.sumWin, ovP: [...P.ovP], gx: P.gx, idx: [...P.idx] })); } catch (e) {}
}
function applyState(s) {
  if (!s) return;
  if (PRESET_IDS.includes(s.period) || s.period === 'custom' || isCalPeriod(s.period)) P.period = s.period;
  // reali grąža NEatkuriama iš išsaugotos būsenos (savininkas 2026-12-09: likęs įjungtas „Reali“ rodė −3,02 % vietoj +3,55 % ir atrodė kaip klaida) – kiekvienas apsilankymas prasideda nominalia
  if (s.fromUrl && s.real === true && typeof CPI !== 'undefined') P.real = true;
  if (typeof s.from === 'string') P.from = s.from; if (typeof s.to === 'string') P.to = s.to;
  if (s.group === 'all' || byId(s.group)) P.group = s.group;
  if (s.fgv === 'one' || s.fgv === 'all') P.fgv = s.fgv;
  if (byId(s.hmGroup)) P.hmGroup = s.hmGroup;
  if (Array.isArray(s.provs)) { const v = s.provs.filter(id => DATA.providers.some(p => p.id === id)); if (v.length) P.provs = new Set(v); }
  if (s.view === 'ret' || s.view === 'diff') P.view = s.view;
  if (s.diffRef === 'avg' || DATA.providers.some(p => p.id === s.diffRef)) P.diffRef = s.diffRef;
  if (typeof s.adv === 'boolean') P.adv = s.adv;
  if (typeof s.rfUser === 'number' && isFinite(s.rfUser)) P.rf = s.rfUser;   // tik paties įrašyta norma; kitaip – €STR
  if (typeof s.rf === 'number' && isFinite(s.rf) && s.fromUrl) P.rf = s.rf;
  if (s.hmProv && DATA.providers.some(p => p.id === s.hmProv)) P.hmProv = s.hmProv;
  if (s.sumWin === 'sel' || s.sumWin === '1w' || s.sumWin === '1m') P.sumWin = s.sumWin;
  if (s.ovH === 'all') P.ovP = new Set(PERIOD_IDS);                                   // senos nuorodos / išsaugota būsena
  if (Array.isArray(s.ovP)) { const v = s.ovP.filter(x => PERIOD_IDS.includes(x)); if (v.length) P.ovP = new Set(v); }
  if (typeof s.gx === 'boolean') P.gx = s.gx;
  if (typeof s.cpi === 'boolean') P.cpi = s.cpi;
  if (s.mref === '' || DATA.providers.some(p => p.id === s.mref)) P.mref = s.mref;
  if (Array.isArray(s.idx)) P.idx = new Set(s.idx.filter(x => IDX_META[x] || x === 'GAVG'));
}
function loadHash() {
  const q = new URLSearchParams(location.hash.slice(1)); if (![...q.keys()].length) return;
  const s = {};
  if (q.get('p')) s.period = q.get('p'); if (q.get('f')) s.from = q.get('f'); if (q.get('t')) s.to = q.get('t'); if (q.get('g')) s.group = q.get('g');
  if (q.get('v')) s.provs = q.get('v').split(','); if (q.get('rf')) { s.rf = parseFloat(q.get('rf')); s.fromUrl = true; } if (q.get('adv')) s.adv = q.get('adv') === '1';
  if (q.get('vw')) s.view = q.get('vw'); if (q.get('dr')) s.diffRef = q.get('dr'); if (q.get('hm')) s.hmProv = q.get('hm'); if (q.get('sw')) s.sumWin = q.get('sw'); if (q.get('oh')) s.ovH = q.get('oh'); if (q.get('op')) s.ovP = q.get('op').split(','); if (q.get('gx')) s.gx = q.get('gx') === '1'; if (q.has('ix')) s.idx = q.get('ix') ? q.get('ix').split(',') : []; if (q.get('rl') === '1') { s.real = true; s.fromUrl = true; }
  applyState(s);
  if (q.get('l') === 'en' || q.get('l') === 'lt') lang = q.get('l');
  if (q.get('ev') === '1') P.events = true;
  if (q.get('z')) { const z = q.get('z').split('_').map(dayOf); if (z.length === 2 && z[0] < z[1]) P.zoom = z; }
}
function shareUrl() {
  const q = new URLSearchParams();
  q.set('p', P.period); if (P.period === 'custom') { q.set('f', P.from); q.set('t', P.to); }
  q.set('g', P.group); q.set('v', [...P.provs].join(',')); q.set('l', lang);
  if (P.events) q.set('ev', '1'); if (P.real) q.set('rl', '1'); if (P.zoom) q.set('z', iso(P.zoom[0]) + '_' + iso(P.zoom[1]));
  if (P.adv) { q.set('adv', '1'); if (P.rf !== null) q.set('rf', P.rf); }
  if (P.view !== 'ret') { q.set('vw', P.view); q.set('dr', P.diffRef); }
  q.set('sw', P.sumWin); q.set('op', [...P.ovP].join(',')); if (P.gx) q.set('gx', '1'); if (P.hmProv) q.set('hm', P.hmProv); q.set('ix', [...P.idx].join(','));
  return location.origin === 'null' ? location.href.split('#')[0] + '#' + q : location.origin + location.pathname + '#' + q;
}
/* Datos negalima rinkti vėliau nei naujausi turimi duomenys (fondai skelbia ankstesnės darbo dienos vertę, šiandienos nebūna) */
const LATEST = Math.max(...DATA.groups.map(g => groupEnd(g).end)), EARLIEST = Math.min(...DATA.groups.flatMap(g => g.funds.map(f => f.d[0])));
function normalizeDates(changed) {
  const fix = v => { if (!v) return ''; const d = dayOf(v); return isNaN(d) ? '' : iso(Math.min(Math.max(d, EARLIEST), LATEST)); };
  P.from = fix(P.from); P.to = fix(P.to);
  if (P.from && P.to && P.from > P.to) { if (changed === 'to') P.from = P.to; else P.to = P.from; }
}
try { applyState(JSON.parse(localStorage.getItem(STKEY))); } catch (e) {}
loadHash(); normalizeDates();

/* ---------- laikotarpis ---------- */
/* „Visa istorija“ = nuo ankstyviausio fondo pradžios (vėliau pradėję fondai rodomi „–“ / negrafikuojami).
   sel = true: skaičiuojama tik iš pasirinktų tiekėjų (grafikui ir lentelėms po juo). */
const maxAnchor = (group, sel) => maxAnchorOf(group.funds.filter(f => !sel || P.provs.has(f.provider)));
function rangeFor(group, sel) {
  const { end: commonEnd, overallLast } = groupEnd(group);
  if (P.period === 'max' && P.incTo) return { ...presetRange('max', Math.min(commonEnd, dayOf(P.incTo)), group, sel), overallLast };   // „Visa istorija“ iki pasirinktos datos (savininkas 2026-12-11)
  if (P.period === 'custom') {
    const anchor = P.from ? dayOf(P.from) : maxAnchor(group, sel);
    const end = P.to ? Math.min(dayOf(P.to), commonEnd) : commonEnd;
    return { anchor, end, overallLast };
  }
  return { ...presetRange(P.period, commonEnd, group, sel), overallLast };
}
const rangeAt = (group, per) => { const { end, overallLast } = groupEnd(group); return { ...presetRange(per, end, group, false), overallLast }; };
const setCap = (id, t) => { const e = $('c_' + id); if (e) e.textContent = t; };
function spanText(label, rngs) {                         // laikotarpio datos per visas grupes
  const A = rngs.map(r => r.anchor), E = rngs.map(r => r.end), a0 = Math.min(...A), a1 = Math.max(...A), e0 = Math.min(...E), e1 = Math.max(...E);
  const a = a0 === a1 ? iso(a0) : `${iso(a0)}…${iso(a1)} (${T().byGroup})`, e = e0 === e1 ? iso(e0) : `${iso(e0)}…${iso(e1)}`;
  return T().capSpan(label, a, e);
}
const periodText = () => P.period === 'custom' ? `${P.from || '…'} → ${P.to || '…'}` : periodLabel(P.period);
const isStale = (f, overallLast) => f.d[f.d.length - 1] < overallLast - (PX && PX.stale || 5);   // Latvijos taškai – kas 9–13 d.
const ik = k => `<button type="button" class="info" data-k="${k}" aria-label="info">i</button>`;
const th = (label, k, style = '') => `<th${style ? ` style="${style}"` : ''}>${label}${k ? ik(k) : ''}</th>`;

/* ---------- skaičiavimai ---------- */
function stdev(a) { const n = a.length; if (n < 2) return null; const m = a.reduce((s, x) => s + x, 0) / n; return Math.sqrt(a.reduce((s, x) => s + (x - m) * (x - m), 0) / (n - 1)); }
function riskStats(f, ia, ie) {            // svyravimas ir didžiausias kritimas tarp indeksų
  const r = []; let peak = f.v[ia], mdd = 0;
  const ix = statIdx(f, ia, ie);
  for (let k = 1; k < ix.length; k++) {
    const i = ix[k], x = f.v[i] / f.v[ix[k - 1]] - 1; if (x !== 0) r.push(x);
    if (f.v[i] > peak) peak = f.v[i];
    mdd = Math.min(mdd, f.v[i] / peak - 1);
  }
  const sd = r.length >= 20 ? stdev(r) : null;
  return { vol: sd === null ? null : sd * Math.sqrt(PX && PX.ppy || 252) * 100, mdd: mdd * 100 };   // ppy – taškų per metus (Latvijoje ~28)
}
function fundStats(f, rng) {
  if (isStale(f, rng.overallLast)) return null;
  const s = seriesOf(f, rng.anchor, rng.end);
  const ie = lastOnOrBefore(f, rng.end);
  const out = { f, ret: null, points: [], vol: null, mdd: null, cagr: null, volAll: null, mddAll: null, inception: f.d[0] };
  if (s) { out.ret = s.ret; out.points = s.points; const rs = riskStats(f, s.ia, s.ie); out.vol = rs.vol; out.mdd = rs.mdd; }
  if (ie > 0) {
    const days = f.d[ie] - f.d[0];
    if (days >= 365) out.cagr = (Math.pow(f.v[ie] / f.v[0], 365.25 / days) - 1) * 100;
    const ra = riskStats(f, 0, ie); out.volAll = ra.vol; out.mddAll = ra.mdd;
  }
  return out;
}
function calendarReturns(f, endDay) {
  const last = new Date(endDay * DAY).getUTCFullYear(), first = new Date(f.d[0] * DAY).getUTCFullYear(), out = {};
  for (let y = first; y <= last; y++) {
    const yEnd = y === last ? endDay : Math.round(Date.UTC(y, 11, 31) / DAY);
    const ie = lastOnOrBefore(f, yEnd);
    let ia = lastOnOrBefore(f, Math.round(Date.UTC(y - 1, 11, 31) / DAY)), partial = false;
    if (ia < 0) { ia = 0; partial = f.d[0] > Math.round(Date.UTC(y, 0, 7) / DAY); }
    if (ie > ia) out[y] = { ret: (f.v[ie] / f.v[ia] - 1) * 100, partial, ia, ie };
  }
  return out;
}
function rolling(f, endDay) {
  const ie = lastOnOrBefore(f, endDay), out = {};
  [1, 3, 6, 12, 36, 60].forEach(h => {
    const ia = lastOnOrBefore(f, shiftMonths(endDay, h));
    if (ia < 0 || f.d[0] > shiftMonths(endDay, h) || ie <= ia) { out[h] = null; return; }
    const r = f.v[ie] / f.v[ia] - 1;
    out[h] = (h > 12 ? Math.pow(1 + r, 12 / h) - 1 : r) * 100;
  });
  const wins = [];
  for (let i = 0; i <= ie; i++) {
    if (f.d[i] - 365 < f.d[0]) continue;
    const ja = lastOnOrBefore(f, f.d[i] - 365); if (ja < 0) continue;
    wins.push((f.v[i] / f.v[ja] - 1) * 100);
  }
  if (wins.length > 20) out.r1 = { avg: wins.reduce((s, x) => s + x, 0) / wins.length, min: Math.min(...wins), max: Math.max(...wins), pos: wins.filter(x => x > 0).length / wins.length * 100 };
  return out;
}
const monthEnd = (y, m) => Math.round(Date.UTC(y, m + 1, 0) / DAY);
function monthlyReturns(f, endDay, idx) {          // {metai: {mėn. 0-11: grąža %}}; idx – [pradžios, pabaigos indeksai] Excel skaičiavimams
  const out = {}, d0 = new Date(f.d[0] * DAY), dE = new Date(endDay * DAY);
  let y = d0.getUTCFullYear(), m = d0.getUTCMonth(), prev = -1;
  while (y < dE.getUTCFullYear() || (y === dE.getUTCFullYear() && m <= dE.getUTCMonth())) {
    const me = Math.min(monthEnd(y, m), endDay), ie = lastOnOrBefore(f, me);
    const base = prev >= 0 ? prev : 0;
    if (ie > base) { (out[y] = out[y] || {})[m] = idx ? [base, ie] : (f.v[ie] / f.v[base] - 1) * 100; }
    if (ie >= 0) prev = ie;
    m++; if (m > 11) { m = 0; y++; }
  }
  return out;
}
function advStats(f, rng, rf) {
  const s = seriesOf(f, rng.anchor, rng.end); if (!s) return null;
  const { ia, ie } = s, days = f.d[ie] - f.d[ia];
  let bestD = null, worstD = null;
  const ix = statIdx(f, ia, ie);
  for (let k = 1; k < ix.length; k++) {
    const i = ix[k], x = (f.v[i] / f.v[ix[k - 1]] - 1) * 100;
    if (!bestD || x > bestD.v) bestD = { v: x, d: f.d[i] };
    if (!worstD || x < worstD.v) worstD = { v: x, d: f.d[i] };
  }
  const months = []; let cur = new Date(rng.anchor * DAY), y = cur.getUTCFullYear(), m = cur.getUTCMonth();
  if (monthEnd(y, m) < rng.anchor) { m++; }
  const bounds = [];
  for (let k = 0; k < 2000; k++) { const yy = y + Math.floor((m + k) / 12), mm = (m + k) % 12, b = monthEnd(yy, mm); if (b > rng.end) break; if (b >= rng.anchor && f.d[0] <= b) bounds.push(b); }
  for (let i = 1; i < bounds.length; i++) { const a = lastOnOrBefore(f, bounds[i - 1]), b = lastOnOrBefore(f, bounds[i]); if (a >= 0 && b > a) months.push({ v: (f.v[b] / f.v[a] - 1) * 100, d: bounds[i] }); }
  const bestM = months.length ? months.reduce((a, b) => b.v > a.v ? b : a) : null, worstM = months.length ? months.reduce((a, b) => b.v < a.v ? b : a) : null;
  const cal = calendarReturns(f, groupEnd({ funds: [f] }).end), lastY = new Date(f.d[f.d.length - 1] * DAY).getUTCFullYear();
  const full = Object.entries(cal).filter(([yr, c]) => !c.partial && !(Number(yr) === lastY && f.d[f.d.length - 1] < Math.round(Date.UTC(lastY, 11, 28) / DAY))).map(([yr, c]) => ({ y: Number(yr), v: c.ret }));
  const bestY = full.length ? full.reduce((a, b) => b.v > a.v ? b : a) : null, worstY = full.length ? full.reduce((a, b) => b.v < a.v ? b : a) : null;
  const ann = days >= 30 ? (Math.pow(1 + s.ret / 100, 365.25 / days) - 1) * 100 : null, vol = riskStats(f, ia, ie).vol;
  const rfx = rf ?? rfAuto(f.d[ia], f.d[ie]);
  return { ann, vol, sharpe: ann !== null && vol ? (ann - rfx) / vol : null, bestD, worstD, bestM, worstM, bestY, worstY, posM: months.length ? months.filter(x => x.v > 0).length / months.length * 100 : null };
}
function rankOf(values) {                   // values: [{key, v}] -> Map key -> vieta (didesnė reikšmė = geresnė)
  const ok = values.filter(o => o.v !== null && o.v !== undefined).sort((a, b) => b.v - a.v), map = new Map();
  ok.forEach((o, i) => map.set(o.key, i + 1)); return { map, n: ok.length };
}
const rkClass = (rank, n) => (!rank || n < 2) ? '' : 'rk' + (Math.round((rank - 1) / (n - 1) * 5) + 1);
const MARKET_ORDER = ['SEB', 'SWEDBANK', 'ARTEA', 'ALLIANZ', 'LUMINOR', 'GOINDEX'];   // lentelių stulpelių tvarka
const marketProvs = () => MK_ON ? MK.reps : IS3 ? DATA.providers : MARKET_ORDER.map(id => DATA.providers.find(p => p.id === id));
/* Latvija ir Estija (savininkas 2026-10-21: „tokių pačių keturių lentelių, kaip turime Lietuvoje“): vienas valdytojas grupėje turi kelis fondus,
   todėl „Visos rinkos“ lentelėse stulpelis = valdytojas, langelis = jo didžiausias (pagal grynuosius aktyvus) veikiantis fondas toje grupėje.
   Lentelių kodas tas pats: kol jos piešiamos, DATA.groups laikinai pakeičiamos valdytojų vaizdu (withMk). */
let MK = null, MK_ON = false;
const MKT = true;   // „Visa rinka“ – visur (2026-11-06: ir Lietuvos III pakopai, valdytojų vaizdu kaip LV/EE)
function mkBuild() {
  const last = Math.max(...DATA.groups.flatMap(g => g.funds.map(f => f.d[f.d.length - 1])));
  const brandOf = id => DATA.providers.find(p => p.id === id), first = {}, reps = [];
  DATA.providers.forEach(p => { const k = p.m || p.brand; if (!first[k]) { first[k] = p; reps.push(p); } });
  const keyOf = f => { const pr = brandOf(f.provider); return pr.m || pr.brand; };
  const big = DATA.groups.map(g => {                    // „Didžiausias fondas“: vienas valdytojo fondas grupėje
    const pick = {};
    g.funds.forEach(f => { const k = keyOf(f), alive = !isStale(f, last), sc = (alive ? 1e15 : 0) + (f.assets || 0);
      if (!pick[k] || sc > pick[k].sc) pick[k] = { f, sc }; });
    return { ...g, funds: Object.entries(pick).map(([k, x]) => ({ ...x.f, provider: first[k].id })) };
  });
  const all = DATA.groups.map(g => {                    // „Visi fondai“: visi valdytojo fondai grupėje (retOf – svertinis vidurkis pagal turtą)
    const by = {};
    g.funds.forEach(f => { (by[keyOf(f)] = by[keyOf(f)] || []).push(f); });
    return { ...g, funds: Object.entries(by).flatMap(([k, fs]) => {
      const live = fs.filter(f => !isStale(f, last)), tot = live.reduce((s, f) => s + (f.assets || 0), 0);
      return fs.slice().sort((a, b) => a.d[0] - b.d[0]).map((f, i) => ({ ...f, provider: first[k].id, _a: f.assets, assets: i ? f.assets : tot || f.assets })); }) };
  });
  return { reps: reps.filter(p => big.some(g => g.funds.some(f => f.provider === p.id))), big, all, mode: 'fund' };   // savininkas 2026-11-18: numatytasis – kiekvienas fondas atskirai
}
function mkStartOf(g, pid, rng) {                     // pasirinkto valdytojo pirmojo (veikiančio) fondo grupėje pradžia; neturi fondo – grupė be pakeitimų
  const d = g.funds.filter(f => f.provider === pid && !isStale(f, rng.overallLast)).map(f => f.d[0]);
  return d.length ? Math.min(...d) : null;
}
function mkStart(g, rng) {                             // bendra pradžia: vėliausia iš valdytojų pirmųjų (veikiančių) fondų pradžių grupėje
  const st = {};
  g.funds.forEach(f => { if (isStale(f, rng.overallLast)) return; st[f.provider] = Math.min(st[f.provider] ?? Infinity, f.d[0]); });
  const v = Object.values(st); return v.length ? Math.max(...v) : null;
}
function mkSwap(on) {                                 // valdytojų vaizdas: grupės ir stulpelių pavadinimai
  if (on) { MK.G = DATA.groups; MK.L = MK.reps.map(p => p.label); DATA.groups = MK.mode === 'all' ? MK.all : MK.big; MK.reps.forEach(p => { p.label = p.m || p.label; }); }
  else { DATA.groups = MK.G; MK.reps.forEach((p, i) => { p.label = MK.L[i]; }); }
  MK_ON = on;
}
function withMk(fn) { if (!MK || MK_ON || MK.mode === 'fund') return fn(); mkSwap(true); try { return fn(); } finally { mkSwap(false); } }
async function withMkA(fn) { if (!MK || MK_ON || MK.mode === 'fund') return fn(); mkSwap(true); try { return await fn(); } finally { mkSwap(false); } }
const retOf = (g, pid, rng) => {
  if (MK_ON && MK.mode === 'all') {                     // LV/EE „Visi fondai“: valdytojo veikiančių fondų grąžų vidurkis, svoriai – grynieji aktyvai (jų nėra – lygūs)
    const xs = g.funds.filter(x => x.provider === pid && !isStale(x, rng.overallLast)).map(x => { const s = seriesOf(x, rng.anchor, rng.end); return s ? [s.ret, x._a] : null; }).filter(Boolean);
    if (!xs.length) return null;
    const w = xs.every(x => x[1] > 0) ? xs.map(x => x[1]) : xs.map(() => 1), W = w.reduce((a, b) => a + b, 0);
    return xs.reduce((a, x, i) => a + x[0] * w[i], 0) / W;
  }
  const f = g.funds.find(x => x.provider === pid); if (!f || isStale(f, rng.overallLast)) return null; const s = seriesOf(f, rng.anchor, rng.end); return s ? s.ret : null; };
const fmtP = (v, p = 1) => pct(v, p);

/* ---------- 0. automatinė santrauka ---------- */
function renderSummary() {
  syncSumWin();
  $('hSum').innerHTML = T().hSum + ik('summary'); $('nSum').textContent = T().nSum;
  const rows = []; const lead = {}, lag = {}; let move = null, latest = 0, ng = 0;
  DATA.groups.forEach(g => {
    const { end: gEnd, overallLast } = groupEnd(g); latest = Math.max(latest, gEnd);
    let anchor, end = gEnd;
    if (P.sumWin === 'sel') { const r = rangeFor(g, false); anchor = r.anchor; end = r.end; }
    else anchor = P.sumWin === '1w' ? gEnd - 7 : shiftMonths(gEnd, 1);
    const items = [];
    g.funds.forEach(f => {
      if (isStale(f, overallLast)) return;
      const s = seriesOf(f, anchor, end); if (!s) return;
      items.push({ p: f.provider, r: s.ret });
      const ix = statIdx(f, s.ia, s.ie); for (let k = 1; k < ix.length; k++) { const i = ix[k], x = (f.v[i] / f.v[ix[k - 1]] - 1) * 100; if (!move || Math.abs(x) > Math.abs(move.v)) move = { p: f.provider, g, v: x, d: f.d[i] }; }
    });
    if (items.length < 2) return;
    items.sort((a, b) => b.r - a.r); ng++;
    const a = items[0], b = items[items.length - 1];
    lead[a.p] = (lead[a.p] || 0) + 1; lag[b.p] = (lag[b.p] || 0) + 1;
    rows.push({ g, a, b, anchor, end });
  });
  const top = o => Object.entries(o).sort((x, y) => y[1] - x[1])[0];
  const parts = [T().sumLatest(iso(latest))];
  if (!IS3 && top(lead)) { const [p, k] = top(lead); parts.push(T().sumLead(labelOf(p), k, ng)); }
  if (!IS3 && top(lag)) { const [p, k] = top(lag); parts.push(T().sumLag(labelOf(p), k, ng)); }
  if (move) parts.push(T().sumMove(labelOf(move.p), groupLabel(move.g), fmtP(move.v, 2), iso(move.d)));
  $('sumText').innerHTML = ng ? `<p class="sumline">${parts.join(' ')}</p>` : `<p class="na">${T().sumNoData}</p>`;
  const cellMove = (g, anchor, end, dir) => {   // dir > 0 – didžiausias kilimas, dir < 0 – didžiausias kritimas (auditas #6)
    let best = null; g.funds.forEach(f => { if (isStale(f, groupEnd(g).overallLast)) return; const s = seriesOf(f, anchor, end); if (!s) return; const ix = statIdx(f, s.ia, s.ie); for (let k = 1; k < ix.length; k++) { const i = ix[k], x = (f.v[i] / f.v[ix[k - 1]] - 1) * 100; if (x * dir > 0 && (!best || x * dir > best.v * dir)) best = { p: f.provider, v: x, d: f.d[i] }; } });
    return best ? `${labelOf(best.p)} ${fmtP(best.v, 2)} <span class="na">${iso(best.d)}</span>` : '–';
  };
  const sw = p => `<span class="sw" style="background:${colorOf(p)}"></span>`;
  if (rows.length) setCap('tSum', spanText(winLabel(P.sumWin), rows));
  $('tSum').innerHTML = `<thead><tr><th style="text-align:left">${T().thGroup}</th><th>${T().thLeader}</th><th>${T().thLagger}</th><th>${T().thSpread}</th><th>${T().thUp1}</th><th>${T().thDn1}</th></tr></thead><tbody>`
    + rows.map(r => `<tr><td style="text-align:left">${groupLabel(r.g)}</td><td>${sw(r.a.p)}${labelOf(r.a.p)} ${fmtP(r.a.r, 2)}</td><td>${sw(r.b.p)}${labelOf(r.b.p)} ${fmtP(r.b.r, 2)}</td><td>${num(r.a.r - r.b.r, 2)}</td><td>${cellMove(r.g, r.anchor, r.end, 1)}</td><td>${cellMove(r.g, r.anchor, r.end, -1)}</td></tr>`).join('') + '</tbody>';
  cardify($('tSum'));
}

/* ---------- 1. visos rinkos lentelės ---------- */
/* Keturios heat map lentelės kaip savininko Excel: grąža (+ konkurentų mediana), palyginimas su konkurentais, vieta, metinė grąža.
   Lyginamasis valdytojas (P.mref) pasirenkamas; nepasirinkus – kiekvienas lyginamas su kitų penkių mediana (savininko sprendimas 2026-10-14). */
const medianOf = xs => { const a = xs.filter(x => x !== null && x !== undefined).sort((x, y) => x - y); if (!a.length) return null; const k = a.length >> 1; return a.length % 2 ? a[k] : (a[k - 1] + a[k]) / 2; };
const meanOf = xs => { const a = xs.filter(x => x !== null && x !== undefined); return a.length ? a.reduce((s, x) => s + x, 0) / a.length : null; };
const relStyle = v => `background:${heatColor(v * 1.5)}`;
/* Žemiau „Fondų palyginimo“ – lentelės, kurios priklauso nuo pasirinktos grupės: prie antraštės – grupės ženkliukas,
   kad nebūtų painiojama su viršutinėmis visos rinkos lentelėmis (savininkas 2026-10-16) */
function markGroup() {
  const g = P.group === 'all' ? T().allFunds : groupName(P.group);
  ['hMetrics', 'hDd', 'hCal', 'hMon', 'hRoll', 'hQP', 'hAdv'].forEach(id => { const h = $(id); if (!h) return; let b = h.querySelector(':scope > .gbadge');
    if (!b) { b = document.createElement('a'); b.className = 'gbadge'; b.href = '#'; b.onclick = e => { e.preventDefault(); $('group').scrollIntoView({ block: 'center' }); $('group').focus(); }; h.append(b); }
    b.textContent = g; b.title = lang === 'lt' ? 'Grupė – keisti „Fondų palyginimo“ viršuje' : 'Group – change at the top of “Fund comparison”'; });
}
/* „Grąža laikotarpyje“: fondų grąža / lyginamojo indekso grąža / fondas − indeksas (savininkas 2026-11-12: bent SEB būtina).
   Indeksai – tik valdytojų pateikti (data/nav_history.csv benchmark_index), kraunami atskirai (docs/bench.js). */
const RMS = { f: { lt: 'Fondų grąža', en: 'Fund return', lv: 'Fondu ienesīgums', et: 'Fondide tootlus' }, b: { lt: 'Indekso grąža', en: 'Benchmark return', lv: 'Indeksa ienesīgums', et: 'Indeksi tootlus' },
  d: { lt: 'Fondas − indeksas, p. p.', en: 'Fund − benchmark, pp', lv: 'Fonds − indekss, p. p.', et: 'Fond − indeks, pp' },
  n: { lt: (w, d) => `Lyginamieji indeksai – tik valdytojų pateikti (${w}); indekso duomenys iki ${d}, todėl tos eilutės skaičiuojamos iki šios dienos (fondo grąža stulpelyje „Fondas − indeksas“ – tam pačiam laikotarpiui). „–“ – indekso nėra.`,
    en: (w, d) => `Benchmarks – only those provided by managers (${w}); benchmark data up to ${d}, so those cells run to that day (in “Fund − benchmark” the fund return covers the same period). “–” – no benchmark.`,
    lv: (w, d) => `Salīdzināmie indeksi – tikai pārvaldītāju sniegtie (${w}); indeksa dati līdz ${d}, tāpēc šīs šūnas aprēķinātas līdz šai dienai. „–“ – indeksa nav.`,
    et: (w, d) => `Võrdlusindeksid – ainult fondivalitsejate esitatud (${w}); indeksi andmed kuni ${d}, seega need lahtrid on arvutatud selle päevani. „–“ – indeks puudub.` } };
const rmT = k => RMS[k][ulang] || RMS[k].en;
let BENCH_P = null;
const loadBench = () => BENCH_P || (BENCH_P = new Promise(ok => { const sc = document.createElement('script'); sc.src = 'bench.js?v=' + (DATA.generated || '').replace(/\D/g, ''); sc.onload = ok; sc.onerror = ok; document.head.appendChild(sc); }));
function benchRet(g, pid, rng) {     // [indekso grąža, fondo grąža tam pačiam laikotarpiui, pabaigos diena]
  if (typeof BENCH === 'undefined') return null; const f = g.funds.find(x => x.provider === pid), b = f && BENCH[f.name]; if (!b || !b.d.length) return null;
  const at = day => { let lo = 0, hi = b.d.length - 1, r = -1; while (lo <= hi) { const m = (lo + hi) >> 1; if (b.d[m] <= day) { r = m; lo = m + 1; } else hi = m - 1; } return r; };
  const ia = at(rng.anchor), ie = at(rng.end); if (ia < 0 || ie <= ia || rng.anchor - b.d[ia] > 7 || rng.end - b.d[ie] > 60) return null;
  const s = seriesOf(f, rng.anchor, b.d[ie]); return [(b.b[ie] / b.b[ia] - 1) * 100, s ? s.ret : null, b.d[ie]];
}
document.addEventListener('click', e => { const x = e.target.closest('[data-rm]'); if (!x) return; P.rm = x.dataset.rm; if (P.rm === 'f') renderMarket(); else loadBench().then(renderMarket); });
function renderMarket() {
  pcRender();
  const RM_ON = !IS3 && !MK_ON, RMd = RM_ON && (P.rm === 'b' || P.rm === 'd') ? P.rm : 'f';
  $('hMarket').textContent = T().hMarket; $('hRet').innerHTML = T().hRet + ik('ret') + (!RM_ON ? '' : ` <span class="seg sm rmseg" role="group">${['f', 'b', 'd'].map(k => `<button type="button" data-rm="${k}" aria-pressed="${RMd === k}">${hEsc(rmT(k))}</button>`).join('')}</span>`); $('hRank').innerHTML = T().hRank + ik('rank');
  $('hRelM').innerHTML = T().hRelM + ik('relm'); $('hAnnM').innerHTML = T().hAnnM + ik('annm');
  $('mMarket').textContent = T().mMarket(periodText()); $('nMarket').textContent = T().nMarket;
  const provs = marketProvs(), ref = provs.some(p => p.id === P.mref) ? P.mref : '', refLabel = ref ? labelOf(ref) : '';
  const ms = $('mref');
  ms.innerHTML = `<option value="">${T().mrefNone}</option>` + provs.map(p => `<option value="${p.id}">${T().mrefPick(p.label)}</option>`).join(''); ms.value = ref;
  const hcell = p => `<th><span class="sw-top" style="background:${colorOf(p.id)}"></span>${p.label}</th>`;
  const head = `<thead><tr><th></th>${provs.map(hcell).join('')}</tr></thead>`;
  const headRet = `<thead><tr><th></th>${provs.map(hcell).join('')}<th class="pm">${T().peerMed(refLabel)}</th></tr></thead>`;
  const peers = provs.filter(p => p.id !== ref);
  const headRel = `<thead><tr><th></th>${(ref ? peers : provs).map(hcell).join('')}${ref ? `<th class="pm">${T().peerAvg}</th>` : ''}</tr></thead>`;
  // eilutės pagal riziką: viršuje turto išsaugojimo, toliau vyresni, jauniausi (2003–2009) apačioje
  const gxStarts = [];
  const rows = DATA.groups.map(g => {
    const rng = rangeFor(g), vals = {}, ann = {};
    if (P.gx) {                                   // visi nuo Goindex fondo pradžios (arba nuo vėlesnės laikotarpio pradžios)
      const gs = MK_ON ? (MK.gxD || {})[MK.gxm] ?? null : (g.funds.find(f => f.provider === 'GOINDEX') || { d: [null] }).d[0];   // LV/EE – kai visi grupės valdytojai jau turi fondą
      if (gs != null) { rng.anchor = Math.max(rng.anchor, gs); gxStarts.push(gs); }
    }
    g.rngM = rng;
    provs.forEach(p => {
      vals[p.id] = retOf(g, p.id, rng);
      const f = g.funds.find(x => x.provider === p.id), days = f ? rng.end - Math.max(rng.anchor, f.d[0]) : 0;
      ann[p.id] = vals[p.id] === null || days < 1 ? null : (Math.pow(1 + vals[p.id] / 100, 365.25 / days) - 1) * 100;
    });
    const disp = {}; let bEnd = 0;
    if (RMd !== 'f') provs.forEach(p => { const x = benchRet(g, p.id, rng); if (x) bEnd = Math.max(bEnd, x[2]); disp[p.id] = !x ? null : RMd === 'b' ? x[0] : x[1] == null ? null : x[1] - x[0]; });
    else provs.forEach(p => { disp[p.id] = vals[p.id]; });
    const med = medianOf(peers.map(p => vals[p.id]));
    const rel = {};
    if (ref) { peers.forEach(p => { rel[p.id] = vals[ref] === null || vals[p.id] === null ? null : vals[ref] - vals[p.id]; }); const pa = meanOf(peers.map(p => vals[p.id])); rel.avg = vals[ref] === null || pa === null ? null : vals[ref] - pa; }
    else provs.forEach(p => { const m = medianOf(provs.filter(q => q.id !== p.id).map(q => vals[q.id])); rel[p.id] = vals[p.id] === null || m === null ? null : vals[p.id] - m; });
    const { map, n } = rankOf(provs.map(p => ({ key: p.id, v: vals[p.id] })));
    const dr = rankOf(provs.map(p => ({ key: p.id, v: disp[p.id] }))), dmed = medianOf(peers.map(p => disp[p.id]));
    return { g, vals, ann, med, rel, ranks: map, n, disp, dr, dmed, bEnd };
  });
  const dGrp = new Set(rows.map(r => `${r.g.rngM.anchor}-${r.g.rngM.end}`)).size > 1;   // datos skiriasi pagal grupę – rodomos prie kiekvienos eilutės
  const gLbl = r => groupShort(r.g) + (dGrp ? `<small class="rd">${iso(r.g.rngM.anchor)} → ${iso(r.g.rngM.end)}</small>` : '');
  const avgOf = (fn) => meanOf(rows.map(fn));
  const avgRet = {}, avgRank = {}, avgAnn = {}, avgRel = {};
  provs.forEach(p => {
    avgRet[p.id] = avgOf(x => x.vals[p.id]); avgAnn[p.id] = avgOf(x => x.ann[p.id]);
    avgRank[p.id] = avgOf(x => x.ranks.get(p.id) || null);
  });
  (ref ? [...peers.map(p => p.id), 'avg'] : provs.map(p => p.id)).forEach(k => { avgRel[k] = avgOf(x => x.rel[k]); });
  const avgMed = avgOf(x => x.med);
  const avgW = {};                                // svertinis pagal fondo paskutinius grynuosius aktyvus (tos pačios grupės kaip vidurkio eilutėje)
  provs.forEach(p => {
    let s = 0, w = 0;
    rows.forEach(r => { const v = r.vals[p.id], f = r.g.funds.find(x => x.provider === p.id); if (v !== null && v !== undefined && f && f.assets > 0) { s += v * f.assets; w += f.assets; } });
    avgW[p.id] = w > 0 ? s / w : null;
  });
  const awRank = rankOf(provs.map(p => ({ key: p.id, v: avgW[p.id] })));
  const arRank = rankOf(provs.map(p => ({ key: p.id, v: avgRet[p.id] }))), akRank = rankOf(provs.map(p => ({ key: p.id, v: avgRank[p.id] === null ? null : -avgRank[p.id] }))), aaRank = rankOf(provs.map(p => ({ key: p.id, v: avgAnn[p.id] })));
  const pc2 = v => num(v, 2) + pctSfx();
  const na = '<td class="na">–</td>', gap = c => `<tr class="gap"><td colspan="${c}"></td></tr>`;
  const pmCell = v => v === null ? na : `<td class="pm">${pc2(v)}</td>`;
  const relCell = v => v === null || v === undefined ? na : `<td style="${relStyle(v)}">${num(v, 2)}</td>`;
  const rkCell = (v, rank, n, f, tip) => v === null ? na : `<td class="${rkClass(rank, n)}"${rtAttr(tip)}>${f(v)}</td>`;
  const hmTip = (g, pid) => MK_ON && MK.mode === 'all' ? '' : retTip(g.funds.find(x => x.provider === pid), g.rngM.anchor, g.rngM.end);
  const dF = RMd === 'd' ? v => num(v, 2) : pc2, avgD = {}; provs.forEach(p => { avgD[p.id] = avgOf(x => x.disp[p.id]); }); const adRank = rankOf(provs.map(p => ({ key: p.id, v: avgD[p.id] })));
  const retBody = RMd !== 'f' ? rows.map(r => `<tr><td>${gLbl(r)}</td>${provs.map(p => rkCell(r.disp[p.id], r.dr.map.get(p.id), r.dr.n, dF)).join('')}${r.dmed == null ? na : `<td class="pm">${dF(r.dmed)}</td>`}</tr>`).join('')
    + gap(provs.length + 2) + `<tr class="avg"><td>${T().avg}</td>${provs.map(p => rkCell(avgD[p.id], adRank.map.get(p.id), adRank.n, dF)).join('')}${na}</tr>`
    : rows.map(r => `<tr><td>${gLbl(r)}</td>${provs.map(p => rkCell(r.vals[p.id], r.ranks.get(p.id), r.n, pc2, hmTip(r.g, p.id))).join('')}${pmCell(r.med)}</tr>`).join('')
    + gap(provs.length + 2) + `<tr class="avg"><td>${T().avg}</td>${provs.map(p => rkCell(avgRet[p.id], arRank.map.get(p.id), arRank.n, pc2)).join('')}${pmCell(avgMed)}</tr>`
    + `<tr class="avg"><td title="${T().avgWt}">${T().avgW} <span class="info" aria-hidden="true">i</span></td>${provs.map(p => rkCell(avgW[p.id], awRank.map.get(p.id), awRank.n, pc2)).join('')}${na}</tr>`;
  const relKeys = ref ? [...peers.map(p => p.id), 'avg'] : provs.map(p => p.id);
  const relBody = rows.map(r => `<tr><td>${gLbl(r)}</td>${relKeys.map(k => relCell(r.rel[k])).join('')}</tr>`).join('')
    + gap(relKeys.length + 1) + `<tr class="avg"><td>${T().avg}</td>${relKeys.map(k => relCell(avgRel[k])).join('')}</tr>`;
  const rankBody = rows.map(r => `<tr><td>${gLbl(r)}</td>${provs.map(p => { const k = r.ranks.get(p.id); return k ? `<td class="${rkClass(k, r.n)}">${k}</td>` : na; }).join('')}</tr>`).join('')
    + gap(provs.length + 1) + `<tr class="avg"><td>${T().avg}</td>${provs.map(p => rkCell(avgRank[p.id], akRank.map.get(p.id), akRank.n, v => num(v, 1))).join('')}</tr>`;
  const annBody = rows.map(r => { const rk = rankOf(provs.map(p => ({ key: p.id, v: r.ann[p.id] }))); return `<tr><td>${gLbl(r)}</td>${provs.map(p => rkCell(r.ann[p.id], rk.map.get(p.id), rk.n, pc2)).join('')}</tr>`; }).join('')
    + gap(provs.length + 1) + `<tr class="avg"><td>${T().avg}</td>${provs.map(p => rkCell(avgAnn[p.id], aaRank.map.get(p.id), aaRank.n, pc2)).join('')}</tr>`;
  const spanAll = dGrp ? T().capByRow(periodText() + (P.gx ? ' · ' + T().gxBtn : '')) : spanText(periodText() + (P.gx ? ' · ' + T().gxBtn : ''), rows.map(r => r.g.rngM));
  $('btnGx').textContent = T().gxBtn; $('btnGx').setAttribute('aria-pressed', P.gx); $('btnMxl').textContent = '⤓ ' + T().mxl; $('btnMxl').title = T().mxlTip;
  const gxa = Math.min(...gxStarts), gxb = Math.max(...gxStarts);
  $('nGx').hidden = !P.gx; $('nGx').textContent = P.gx && gxStarts.length ? T().gxNote(gxa === gxb ? iso(gxa) : `${iso(gxa)}…${iso(gxb)}`) : '';
  ['tRet', 'tRank', 'tRelM', 'tAnnM'].forEach(id => setCap(id, spanAll));
  $('tRet').innerHTML = headRet + `<tbody>${retBody}</tbody>`;
  { let nb = $('nRm'); if (!nb) { nb = document.createElement('p'); nb.id = 'nRm'; nb.className = 'note'; $('tRet').closest('.scroll').after(nb); }
    const be = Math.max(0, ...rows.map(r => r.bEnd || 0)), who = provs.filter(p => rows.some(r => r.disp[p.id] != null)).map(p => p.label).join(', ');
    nb.hidden = RMd === 'f'; nb.textContent = RMd === 'f' ? '' : typeof BENCH === 'undefined' ? '…' : rmT('n')(who || '–', be ? iso(be) : '–'); }
  $('tRelM').innerHTML = headRel + `<tbody>${relBody}</tbody>`;
  $('tRank').innerHTML = head + `<tbody>${rankBody}</tbody>`;
  $('tAnnM').innerHTML = head + `<tbody>${annBody}</tbody>`;
  renderOverall();
}

/* „Kiekvienas fondas pagal kategoriją“ (savininkas 2026-11-18): kiekvienai grupei (III pakopoje – kategorijai) – tos pačios keturios heat map
   lentelės kaip II pakopos „Visa rinka“: eilutės – visi grupės fondai, stulpeliai – visi valdytojai, laikotarpis – viršutinės juostos.
   Fondas lyginamas su visais savo grupės fondais (vieta, kitų mediana); vidurkio eilutės – valdytojo fondų toje grupėje vidurkis.
   Fondų nekerpama: be duomenų – „–“. Excel – formulės iš vieneto verčių (fsBook). */
const fsShort = t => String(t).replace(/Pensijos fondas /, '').replace(/\(apriboto nutraukimo\)/, '(apr. nutr.)');
const fsMgr = pid => { const pr = DATA.providers.find(p => p.id === pid); return pr ? pr.m || pr.brand : ''; };
const fsCols = () => MK.reps.map(r => ({ id: r.id, k: r.m || r.brand, label: r.m || labelOfMgr(r.brand) }));
function mgrColor(pid) {                                 // fondo valdytojo spalva (tokia pati kaip valdytojų vaizde)
  const k = fsMgr(pid), r = MK && MK.reps.find(p => (p.m || p.brand) === k);
  return colorOf(r ? r.id : pid);
}
function fsData(g) {
  const cols = fsCols(), ord = k => cols.findIndex(c => c.k === k);
  const fs = g.funds.slice().sort((a, b) => ord(fsMgr(a.provider)) - ord(fsMgr(b.provider)));
  const rng = rangeFor(g);
  if (P.gx && !fsInc()) { const gs = (MK.gxD || {})[MK.gxm]; if (gs != null) rng.anchor = Math.max(rng.anchor, gs); }
  g.rngM = rng;
  // „Visa istorija“ šiame vaizde = „Nuo įsteigimo“ (savininkas 2026-11-19): kiekvienas fondas nuo savo pirmos vertės, vieta – pagal vidutinę metinę grąžą
  const INC = fsInc(), anc = {};
  const v = {}, ann = {}, rel = {}, med = {};
  fs.forEach(f => { anc[f.provider] = INC ? f.d[0] : rng.anchor; v[f.provider] = retOf(g, f.provider, { ...rng, anchor: anc[f.provider] }); const days = rng.end - Math.max(anc[f.provider], f.d[0]);
    ann[f.provider] = v[f.provider] === null || days < 1 ? null : (Math.pow(1 + v[f.provider] / 100, 365.25 / days) - 1) * 100; });
  const rv = INC ? ann : v;                             // nuo įsteigimo palyginama metinė grąža (bendra – nuo skirtingų datų)
  fs.forEach(f => { med[f.provider] = medianOf(fs.filter(x => x !== f).map(x => v[x.provider])); const m2 = medianOf(fs.filter(x => x !== f).map(x => rv[x.provider])); rel[f.provider] = rv[f.provider] === null || m2 === null ? null : rv[f.provider] - m2; });
  const rk = rankOf(fs.map(f => ({ key: f.provider, v: rv[f.provider] }))), ra = rankOf(fs.map(f => ({ key: f.provider, v: ann[f.provider] })));
  const of = c => fs.filter(f => fsMgr(f.provider) === c.k), avg = {}, avgW = {}, avgRel = {}, avgRk = {}, avgAnn = {};
  cols.forEach(c => { const xs = of(c); avg[c.id] = meanOf(xs.map(f => v[f.provider])); avgRel[c.id] = meanOf(xs.map(f => rel[f.provider]));
    avgRk[c.id] = meanOf(xs.map(f => rk.map.get(f.provider) || null)); avgAnn[c.id] = meanOf(xs.map(f => ann[f.provider]));
    const w = xs.filter(f => v[f.provider] !== null && f.assets > 0), W = w.reduce((a, f) => a + f.assets, 0); avgW[c.id] = W > 0 ? w.reduce((a, f) => a + v[f.provider] * f.assets, 0) / W : null; });
  const rr = o => rankOf(cols.map(c => ({ key: c.id, v: o[c.id] })));
  return { g, rng, INC, anc, cols, fs, v, ann, rel, med, rk, ra, avg, avgW, avgRel, avgRk, avgAnn, rAvg: rr(avg), rAvgW: rr(avgW), rAvgAnn: rr(avgAnn), rAvgRk: rankOf(cols.map(c => ({ key: c.id, v: avgRk[c.id] === null ? null : -avgRk[c.id] }))) };
}
/* Lyginamasis indeksas „Kiekvienas fondas“ vaizde (savininkas 2026-11-18: „jungiklio, kad perjungtų į lyginamojo indekso grąžą“) – tik Grąžos lentelėje,
   kaip II pakopos „Visa rinka“. Indeksai – tik valdytojų pateikti (III pakopa: SEB, Goindex). Laikotarpio pabaiga – paskutinė indekso diena (≤ laikotarpio pabaigos). */
let FS_LAY = (() => { try { return localStorage.getItem('fsLay') || 'c'; } catch (e) { return 'c'; } })();   // c – kompaktiška (savininkas 2026-11-18), m – valdytojai stulpeliuose
const fsInc = () => P.period === 'max';   // „Visa istorija“ – visada nuo kiekvieno fondo įsteigimo; „Pradžia“ šiam laikotarpiui netaikoma (savininkas 2026-11-19)
const fsAnnL = rng => { if (fsInc()) return T().fsAnnInc;                                 // „Metinė grąža“ – pavadinimas pagal laikotarpį; < 1 metų – nerodoma (savininkas 2026-11-19)
  const days = rng.end - rng.anchor; if (days < 360) return null;
  const m = /^([135])y$/.exec(P.period); return m ? T().fsAnnN(+m[1]) : T().fsAnnY(num(days / 365.25, 1));
};
const fsOrd = (D, X) => D.fs.slice().sort((a, b) => (X.rk.map.get(a.provider) || 1e9) - (X.rk.map.get(b.provider) || 1e9));   // kompaktiška: nuo geriausio
const fsRbOn = () => (!PX || PX.c === 'LT') && !REAL;
const fsRm = () => fsRbOn() && (P.rm === 'b' || P.rm === 'd') && typeof BENCH !== 'undefined' ? P.rm : 'f';
function fsDisp(D, RMd) {                                // grąžos lentelės reikšmės: fondo / indekso / fondas − indeksas
  if (RMd === 'f') return { v: D.v, med: D.med, rk: D.rk, avg: D.avg, avgW: D.avgW, rAvg: D.rAvg, rAvgW: D.rAvgW, bx: {}, ann: D.ann, ra: D.ra, avgAnn: D.avgAnn, rAvgAnn: D.rAvgAnn, bd: {} };
  const v = {}, bx = {}, med = {}, cols = D.cols;
  D.fs.forEach(f => { const x = benchRet(D.g, f.provider, { ...D.rng, anchor: D.anc[f.provider] }); bx[f.provider] = x; v[f.provider] = !x ? null : RMd === 'b' ? x[0] : x[1] == null ? null : x[1] - x[0]; });
  D.fs.forEach(f => { med[f.provider] = v[f.provider] === null ? null : medianOf(D.fs.filter(x => x !== f).map(x => v[x.provider])); });
  // metinė grąža (savininkas 2026-12-11: „Indekso grąža“ rodė fondo metinę): tas pats laikotarpis kaip indekso grąžos – nuo pradžios iki paskutinės indekso dienos;
  // „Fondas − indeksas“ – fondo metinė minus indekso metinė (p. p.), abi tam pačiam laikotarpiui
  const ann = {}, bd = {}, an = (r, d) => r === null || r === undefined || d < 1 ? null : (Math.pow(1 + r / 100, 365.25 / d) - 1) * 100;
  D.fs.forEach(f => { const x = bx[f.provider]; if (!x) { ann[f.provider] = null; return; } const d = bd[f.provider] = x[2] - D.anc[f.provider], ab = an(x[0], d), af = an(x[1], d);
    ann[f.provider] = RMd === 'b' ? ab : ab === null || af === null ? null : af - ab; });
  const of = c => D.fs.filter(f => fsMgr(f.provider) === c.k), avg = {}, avgW = {}, avgAnn = {};
  cols.forEach(c => { const xs = of(c); avg[c.id] = meanOf(xs.map(f => v[f.provider])); avgAnn[c.id] = meanOf(xs.map(f => ann[f.provider]));
    const w = xs.filter(f => v[f.provider] !== null && f.assets > 0), W = w.reduce((a, f) => a + f.assets, 0); avgW[c.id] = W > 0 ? w.reduce((a, f) => a + v[f.provider] * f.assets, 0) / W : null; });
  const rr = o => rankOf(cols.map(c => ({ key: c.id, v: o[c.id] })));
  return { v, med, bx, rk: rankOf(D.fs.map(f => ({ key: f.provider, v: v[f.provider] }))), avg, avgW, rAvg: rr(avg), rAvgW: rr(avgW), ann, bd, ra: rankOf(D.fs.map(f => ({ key: f.provider, v: ann[f.provider] }))), avgAnn, rAvgAnn: rr(avgAnn) };
}
/* „Kiekvienas fondas“ kompaktiškoje lentelėje – papildomi stulpeliai (savininkas 2026-11-19): iš naujausio LB III pakopos rezultatų failo
   (veiklos laikotarpis, rizikingų aktyvų dalis – kaip LB skelbia, t. y. taisyklių riba „iki 100“, grynieji aktyvai, dalyviai) ir faktinė akcijų dalis
   pro fondus (LB portfeliai + Morningstar, data_pf lt mix_eq). Tik Lietuvos III pakopa (build_site p3_facts); LV/EE šių duomenų čia nėra – nerodoma. */
addStrings({ fxYrs: 'Operating period', fxRisky: 'Risky assets share (LB), %', fxNav: 'Net assets, € m', fxPart: 'Participants', fxEq: 'Actual equity share, %',
  fxRiskyT: 'Bank of Lithuania column “Share of risky assets in the fund (share of investments in equities), %”: the limit set in the fund rules (e.g. “up to 100”), not the actual share.',
  fxEqT: 'Actual share of equities at quarter end: directly held shares plus equities inside the funds and ETFs held (Bank of Lithuania portfolios, Morningstar fund composition).',
  fxY: (y, m) => (y ? y + ' y' : '') + (y && m ? ' ' : '') + (m ? m + ' m' : ''), fxUpTo: 'up to',
  fxNote: (a, b) => `Operating period, risky assets share, net assets and participants – Bank of Lithuania III pillar results ${a}; the risky assets share is the limit in the fund rules as published by the Bank of Lithuania, not the actual share. Actual equity share – Bank of Lithuania portfolios ${b} looked through the funds and ETFs held (© Morningstar).` },
{ fxYrs: 'Veiklos laikotarpis', fxRisky: 'Rizikingų aktyvų dalis (LB), %', fxNav: 'Grynieji aktyvai, mln. €', fxPart: 'Dalyviai', fxEq: 'Faktinė akcijų dalis, %',
  fxRiskyT: 'Lietuvos banko stulpelis „Rizikingų aktyvų dalis fonde (investicijų į akcijas dalis), proc.“: fondo taisyklėse nustatyta riba (pvz. „iki 100“), ne faktinė dalis.',
  fxEqT: 'Faktinė akcijų dalis ketvirčio pabaigoje: tiesiogiai turimos akcijos ir akcijos turimų fondų bei ETF viduje (Lietuvos banko portfeliai, fondų sudėtis – Morningstar).',
  fxY: (y, m) => (y ? y + ' m.' : '') + (y && m ? ' ' : '') + (m ? m + ' mėn.' : ''), fxUpTo: 'iki',
  fxNote: (a, b) => `Veiklos laikotarpis, rizikingų aktyvų dalis, grynieji aktyvai ir dalyviai – Lietuvos banko III pakopos rezultatai ${a}; rizikingų aktyvų dalis – fondo taisyklėse nustatyta riba, kaip ją skelbia Lietuvos bankas, ne faktinė dalis. Faktinė akcijų dalis – Lietuvos banko portfeliai ${b}, išskaidžius turimus fondus ir ETF (© Morningstar).` });
addStrings3({ fsAnnInc: 'Vidējais gada ienesīgums kopš dibināšanas', fsRetInc: 'Ienesīgums kopš dibināšanas', fsRankInc: 'Vieta pēc gada ienesīguma', fsFrom: d => `no ${d}`, fxTo: d => `līdz ${d}`, fxAt: d => `ceturkšņa beigas ${d}`, fxSum: 'Kopā', fxYrs: 'Darbības periods', fxRisky: 'Riskanto aktīvu daļa (LB), %', fxNav: 'Neto aktīvi, milj. €', fxPart: 'Dalībnieki', fxEq: 'Faktiskā akciju daļa, %', fxY: (y, m) => (y ? y + ' g.' : '') + (y && m ? ' ' : '') + (m ? m + ' mēn.' : ''), fxUpTo: 'līdz' },
  { fsAnnInc: 'Keskmine aastane tootlus algusest', fsRetInc: 'Tootlus algusest', fsRankInc: 'Koht aastase tootluse järgi', fsFrom: d => `alates ${d}`, fxTo: d => `kuni ${d}`, fxAt: d => `kvartali lõpp ${d}`, fxSum: 'Kokku', fxYrs: 'Tegevusaeg', fxRisky: 'Riskantsete varade osa (LB), %', fxNav: 'Puhasvara, mln €', fxPart: 'Osalejad', fxEq: 'Tegelik aktsiate osa, %', fxY: (y, m) => (y ? y + ' a' : '') + (y && m ? ' ' : '') + (m ? m + ' k' : ''), fxUpTo: 'kuni' });
const FX = () => !DATA.lb && !DATA.eq ? [] : [
  ...(DATA.lb ? [
    { dt: 'lb', bar: 'max', h: () => T().fxYrs, xh: () => T().fxYrs + (lang === 'lt' ? ', metai' : ', years'), v: f => (DATA.lb.f[f.code] || [])[0] ?? null, d: v => { const m = Math.round(v * 12); return T().fxY(Math.floor(m / 12), m % 12); }, z: '0.00' },
    { dt: 'lb', h: () => T().fxRisky, t: () => T().fxRiskyT, v: f => (DATA.lb.f[f.code] || [])[1] ?? null, d: v => typeof v === 'number' ? num(v, 0) : String(v).replace(/^iki\b/, T().fxUpTo) },
    { dt: 'lb', bar: 'max', sum: 1, h: () => T().fxNav, v: f => (DATA.lb.f[f.code] || [])[2] ?? null, d: v => num(v, 1), z: '#,##0.000000' },
    { dt: 'lb', bar: 'max', sum: 1, h: () => T().fxPart, v: f => (DATA.lb.f[f.code] || [])[3] ?? null, d: v => num(v, 0), z: '#,##0' }] : []),
  ...(DATA.eq ? [{ dt: 'eq', bar: 'eq', h: () => T().fxEq, t: () => T().fxEqT, v: f => DATA.eq.f[f.code] ?? null, d: v => num(v, 1), x: v => v / 100, z: '0.0%' }] : [])];
const fxRaw = f => DATA.lb && DATA.lb.f[f.code] ? DATA.lb.f[f.code][1] : null;
const fxLim = f => { const r = fxRaw(f); if (r === null || r === undefined) return null; if (typeof r === 'number') return [0, r];   // LB riba → [nuo, iki] %
  let m = /^iki\s*([\d.,]+)/i.exec(r); if (m) return [0, +m[1].replace(',', '.')]; m = /^([\d.,]+)\s*[-–]\s*([\d.,]+)/.exec(r); return m ? [+m[1].replace(',', '.'), +m[2].replace(',', '.')] : null; };
addStrings({ fsDvH: 'From median', fsDvH2: 'Fund return minus the category median (same period): ▲ above, ▼ below.', mMarketC: p => `Period: ${p}. Return colours show the distance from the category median (green = above, red = below; pale = close to the median).`, fsDvT: (d, c) => `${d} p.p. from the category median; full colour = ±${c} p.p.`, fsDvN: 'Colour of the return cells shows the distance from the category median (not the rank): close results stay pale, full colour = about ±3 p.p. per year of the period.' },
  { fsDvH: 'Nuo medianos', fsDvH2: 'Fondo grąža minus kategorijos mediana (tas pats laikotarpis): ▲ virš, ▼ žemiau.', mMarketC: p => `Laikotarpis: ${p}. Grąžos spalva rodo atstumą nuo kategorijos medianos (žalia – virš, raudona – žemiau; blyški – arti medianos).`, fsDvT: (d, c) => `${d} p. p. nuo kategorijos medianos; pilna spalva – ±${c} p. p.`, fsDvN: 'Grąžos langelių spalva rodo atstumą nuo kategorijos medianos (ne vietą): kai fondų rezultatai arti, spalvos blyškios; pilna spalva – apie ±3 p. p. per laikotarpio metus.' });
addStrings3({ fsDvH: 'No mediānas, p.p.', mMarketC: p => `Periods: ${p}. Ienesīguma krāsa rāda attālumu no kategorijas mediānas (zaļa – virs, sarkana – zem; gaiša – tuvu mediānai).`, fsDvT: (d, c) => `${d} p.p. no kategorijas mediānas; pilna krāsa – ±${c} p.p.`, fsDvN: 'Ienesīguma šūnu krāsa rāda attālumu no kategorijas mediānas (nevis vietu): ja rezultāti ir tuvi, krāsas ir gaišas; pilna krāsa – aptuveni ±3 p.p. uz perioda gadu.' },
  { fsDvH: 'Mediaanist, p.p.', mMarketC: p => `Periood: ${p}. Tootluse värv näitab kaugust kategooria mediaanist (roheline – üle, punane – alla; kahvatu – mediaani lähedal).`, fsDvT: (d, c) => `${d} p.p. kategooria mediaanist; täisvärv – ±${c} p.p.`, fsDvN: 'Tootluse lahtrite värv näitab kaugust kategooria mediaanist (mitte kohta): kui tulemused on lähedased, on värvid kahvatud; täisvärv – umbes ±3 p.p. perioodi aasta kohta.' });
addStrings({ gxInc: '“Full history” always counts each fund from its own inception, so “Start” does not apply. To compare from one date, choose “Custom” and set the start date.', fsAnnInc: 'Average annual return since inception', fsRetInc: 'Return since inception', fsRankInc: 'Rank by annual return', fsFrom: d => `since ${d}`, fsIncCap: e => `Full history = each fund since its own inception → ${e}. Funds started at different times, so the rank is by average annual return.`, fxTo: d => `until ${d}`, fxAt: d => `quarter end ${d}`, fxSum: 'Total', fxSumT: 'Sum over the category’s funds. Participants are summed by fund: a person in several III pillar funds is counted in each of them.', fxBarN: 'Bars in the cells: operating period, net assets and participants – length compared with the largest value in that category; actual equity share – scale 0–100 %, light band – range allowed by the fund rules, line – upper limit, orange bar – share outside the allowed range.',
  fxLimT: (v, r) => `Actual equity share ${v} %; limit in the fund rules (Bank of Lithuania): ${r} %. Light band – allowed range, line – upper limit.` },
  { gxInc: '„Visa istorija“ visada skaičiuojama nuo kiekvieno fondo įsteigimo, todėl „Pradžia“ netaikoma. Norint lyginti nuo vienos datos – pasirinkite „Pasirinktas“ ir nurodykite pradžios datą.', fsAnnInc: 'Vidutinė metinė grąža nuo įsteigimo', fsRetInc: 'Grąža nuo įsteigimo', fsRankInc: 'Vieta pagal metinę grąžą', fsFrom: d => `nuo ${d}`, fsIncCap: e => `Visa istorija = kiekvienas fondas nuo savo įsteigimo → ${e}. Fondai pradėjo skirtingu metu, todėl vieta – pagal vidutinę metinę grąžą.`, fxTo: d => `iki ${d}`, fxAt: d => `ketvirčio pab. ${d}`, fxSum: 'Iš viso', fxSumT: 'Kategorijos fondų suma. Dalyviai sumuojami pagal fondus: žmogus, turintis kelis III pakopos fondus, skaičiuojamas kiekviename iš jų.', fxBarN: 'Juostos langeliuose: veiklos laikotarpio, grynųjų aktyvų ir dalyvių – ilgis lyginant su didžiausia reikšme toje kategorijoje; faktinės akcijų dalies – skalė 0–100 %, šviesus fonas – fondo taisyklėse leidžiamas intervalas, brūkšnys – viršutinė riba, oranžinė juosta – dalis už leidžiamo intervalo.',
    fxLimT: (v, r) => `Faktinė akcijų dalis ${v} %; riba fondo taisyklėse (Lietuvos bankas): ${r} %. Šviesi juosta – leidžiamas intervalas, brūkšnys – viršutinė riba.` });
const fxD = c => T().fxAt(DATA[c.dt] ? DATA[c.dt].d : '–');   // stulpelio duomenų data – ketvirčio pabaiga, ne laikotarpio pabaiga (savininkas 2026-11-19)
const fxNote = () => DATA.lb || DATA.eq ? T().fxNote(DATA.lb ? DATA.lb.d : '–', DATA.eq ? DATA.eq.d : '–') : '';
/* „▸ Kaip skaičiuojama“ (savininkas 2026-12-11: kiekvienas rezultatas su formule ir tikrais skaičiais, suskleista) – „Kiekvienas fondas pagal kategoriją“.
   Tie patys indeksai ir dienų skaičius kaip fsData/seriesOf, todėl formulės rezultatas = langelio reikšmė. Vieneto vertės – tik tikros GAV dienos (navdays.read). */
addStrings({ fsFxH: 'How it is calculated', fsFxRet: 'Return = unit value at the end ÷ unit value before the period − 1', fsFxAnn: 'Annual return = (end value ÷ start value)^(365.25 ÷ days) − 1',
  fsFxRank: inc => `Rank – by ${inc ? 'annual return' : 'return'}, highest = 1.`, fsFxMed: n => `Category median – the middle of ${n} returns sorted from lowest to highest`, fsFxMed2: 'average of the two middle values',
  fsFxSum: 'Total', fsFxLb: 'Operating period, risky assets share, net assets and participants are copied from the Bank of Lithuania file without calculation.',
  fsFxReal: 'Real return = (1 + nominal return) ÷ (CPI end ÷ CPI start) − 1', fsFxDays: 'days', fsFxDn: 'Days', fsFxStale: 'no new unit value – not shown' },
{ fsFxH: 'Kaip skaičiuojama', fsFxRet: 'Grąža = vieneto vertė pabaigoje ÷ vieneto vertė prieš laikotarpį − 1', fsFxAnn: 'Metinė grąža = (pabaigos vertė ÷ pradžios vertė)^(365,25 ÷ dienos) − 1',
  fsFxRank: inc => `Vieta – pagal ${inc ? 'metinę grąžą' : 'grąžą'}, didžiausia = 1.`, fsFxMed: n => `Kategorijos mediana – vidurinė iš ${n} grąžų, surikiuotų nuo mažiausios`, fsFxMed2: 'dviejų vidurinių vidurkis',
  fsFxSum: 'Iš viso', fsFxLb: 'Veiklos laikotarpis, rizikingų aktyvų dalis, grynieji aktyvai ir dalyviai perkelti iš Lietuvos banko failo be skaičiavimų.',
  fsFxReal: 'Reali grąža = (1 + nominali grąža) ÷ (VKI pabaigoje ÷ VKI pradžioje) − 1', fsFxDays: 'd.', fsFxDn: 'Dienos', fsFxStale: 'naujos vieneto vertės nėra – nerodoma' });
addStrings3({ fsFxH: 'Kā tiek aprēķināts', fsFxRet: 'Ienesīgums = daļas vērtība beigās ÷ daļas vērtība pirms perioda − 1', fsFxAnn: 'Gada ienesīgums = (beigu vērtība ÷ sākuma vērtība)^(365,25 ÷ dienas) − 1',
  fsFxRank: inc => `Vieta – pēc ${inc ? 'gada ienesīguma' : 'ienesīguma'}, augstākais = 1.`, fsFxMed: n => `Kategorijas mediāna – vidējā no ${n} ienesīgumiem, sakārtotiem no mazākā`, fsFxMed2: 'divu vidējo vērtību vidējais',
  fsFxSum: 'Kopā', fsFxLb: 'Darbības periods, riskanto aktīvu daļa, neto aktīvi un dalībnieki ņemti no Lietuvas Bankas faila bez aprēķiniem.',
  fsFxReal: 'Reālais ienesīgums = (1 + nominālais ienesīgums) ÷ (PCI beigās ÷ PCI sākumā) − 1', fsFxDays: 'd.', fsFxDn: 'Dienas', fsFxStale: 'nav jaunas daļas vērtības – nerāda' },
  { fsFxH: 'Kuidas arvutatakse', fsFxRet: 'Tootlus = osakuväärtus lõpus ÷ osakuväärtus enne perioodi − 1', fsFxAnn: 'Aastane tootlus = (lõppväärtus ÷ algväärtus)^(365,25 ÷ päevad) − 1',
  fsFxRank: inc => `Koht – ${inc ? 'aastase tootluse' : 'tootluse'} järgi, suurim = 1.`, fsFxMed: n => `Kategooria mediaan – ${n} tootluse keskmine, järjestatud väikseimast`, fsFxMed2: 'kahe keskmise väärtuse keskmine',
  fsFxSum: 'Kokku', fsFxLb: 'Tegevusaeg, riskantsete varade osa, puhasvara ja osalejad on võetud Leedu Panga failist ilma arvutusteta.',
  fsFxReal: 'Reaaltootlus = (1 + nominaaltootlus) ÷ (THI lõpus ÷ THI alguses) − 1', fsFxDays: 'p', fsFxDn: 'Päevad', fsFxStale: 'uut osakuväärtust pole – ei näidata' });
const FS_FX_OPEN = {};
const uvDp = (...vs) => Math.max(4, ...vs.map(v => (String(v).split('.')[1] || '').length));
function fsParts(D, f) {                                 // vieneto vertės, datos ir dienos – tiksliai kaip fsData (anc, rng.end, seriesOf)
  const anc = D.anc[f.provider], R = REAL; REAL = false;
  try { const s = seriesOf(f, anc, D.rng.end); if (!s) return null;
    const v0 = f.v[s.ia], v1 = f.v[s.ie], dp = uvDp(v0, v1), days = D.rng.end - Math.max(anc, f.d[0]);
    return { v0, v1, d0: f.d[s.ia], d1: f.d[s.ie], dp, days, nom: s.ret, anc };
  } finally { REAL = R; }
}
function fsAnnTip(D, f) {
  const p = fsParts(D, f), a = D.ann[f.provider]; if (!p || a === null || a === undefined) return '';
  return `${T().fsFxAnn}\n(${num(p.v1, p.dp)} ÷ ${num(p.v0, p.dp)})^(${num(365.25, 2)} ÷ ${p.days}) − 1 = ${pct(a, 2)}\n${T().fsFxDn}: ${iso(D.rng.end)} − ${iso(Math.max(p.anc, f.d[0]))} = ${p.days}`;
}
function fsFold(D, X, ord, AL, fx, gid) {
  const L = [], pc = v => pct(v, 2), rl = x => `<span class="nw">${x}</span>`;
  L.push(`<i>${hEsc(T().fsFxRet)}</i>` + (AL ? `<br><i>${hEsc(T().fsFxAnn)}</i>` : '') + (REAL ? `<br><i>${hEsc(T().fsFxReal)}</i>` : ''));
  ord.forEach(f => {
    const nm = `<b>${hEsc(fsShort(labelOf(f.provider)))}</b>`, v = X.v[f.provider];
    if (v === null || v === undefined) { L.push(`${nm}: ${hEsc(T().fsFxStale)}`); return; }
    const p = fsParts(D, f); if (!p) return;
    let t = `${nm} (${D.rk.map.get(f.provider) || '–'}): ${rl(`${num(p.v1, p.dp)} (${iso(p.d1)}) ÷ ${num(p.v0, p.dp)} (${iso(p.d0)}) − 1 = ${REAL ? pc(p.nom) : `<b>${pc(v)}</b>`}`)}`;
    if (REAL) { const c0 = cpiAt(p.anc), c1 = cpiAt(p.d1); if (c0 && c1) t += `; ${rl(`(1 + ${pc(p.nom)}) ÷ (${num(c1, 2)} ÷ ${num(c0, 2)}) − 1 = <b>${pc(v)}</b>`)}`; }
    const a = D.ann[f.provider];
    if (AL && a !== null && a !== undefined) t += `; ${rl(`(${num(p.v1, p.dp)} ÷ ${num(p.v0, p.dp)})^(${num(365.25, 2)} ÷ ${p.days}) − 1 = <b>${pc(a)}</b>`)}`;
    L.push(t);
  });
  L.push(hEsc(T().fsFxRank(D.INC)));
  const med = (vals, lbl) => { const a = vals.filter(x => x !== null && x !== undefined).sort((x, y) => x - y); if (!a.length) return;
    const k = a.length >> 1, odd = a.length % 2, m = odd ? a[k] : (a[k - 1] + a[k]) / 2;
    const ls = a.map((x, i) => i === k || (!odd && i === k - 1) ? `<b>${pc(x)}</b>` : pc(x)).join('; ');
    L.push(`${hEsc(lbl(a.length))}: ${ls}${odd ? '' : ` → ${hEsc(T().fsFxMed2)} (${pc(a[k - 1])} + ${pc(a[k])}) ÷ 2`} = <b>${pc(m)}</b>`); };
  med(D.fs.map(f => X.v[f.provider]), T().fsFxMed);
  if (AL) med(D.fs.map(f => D.ann[f.provider]), n => T().fsFxMed(n) + ` (${fsAnnL(D.rng)})`);
  fx.filter(c => c.sum).forEach(c => { const xs = ord.map(f => c.v(f)).filter(v => typeof v === 'number'); if (!xs.length) return;
    const dd = /0\.0/.test(c.z || '') ? x => num(x, 3) : c.d, S = xs.reduce((a, b) => a + b, 0);   // GA – 3 skaitm., kad suma sutaptų (langelyje – 1)
    L.push(`${hEsc(T().fsFxSum)} – ${hEsc(c.h())}: ${xs.map(x => hEsc(dd(x))).join(' + ')} = <b>${hEsc(dd(S))}</b>${dd === c.d ? '' : ` ≈ ${hEsc(c.d(S))}`}`); });
  if (fx.length) L.push(hEsc(T().fsFxLb));
  const k = 'fs_' + gid;
  return `<div class="aumsum"><details class="fxd"${FS_FX_OPEN[k] ? ' open' : ''} ontoggle="FS_FX_OPEN['${k}']=this.open"><summary><b>${hEsc(T().fsFxH)}</b></summary>${L.join('<br>')}</details></div>`;
}
/* Indekso režimai („Indekso grąža“ / „Fondas − indeksas“): ta pati formulė su indekso vertėmis; laikotarpis – nuo pradžios iki paskutinės indekso dienos (benchRet) */
addStrings({ fsBxRet: 'Benchmark return = benchmark value at the end ÷ value at the start − 1', fsBxDif: 'Fund − benchmark = fund return − benchmark return (same dates, p.p.)',
  fsBxAnn: 'Annual: (1 + return)^(365.25 ÷ days) − 1; days = last benchmark day − period start', fsBxNo: 'no benchmark data' },
{ fsBxRet: 'Indekso grąža = indekso vertė pabaigoje ÷ vertė pradžioje − 1', fsBxDif: 'Fondas − indeksas = fondo grąža − indekso grąža (tos pačios datos, p. p.)',
  fsBxAnn: 'Metinė: (1 + grąža)^(365,25 ÷ dienos) − 1; dienos = paskutinė indekso diena − laikotarpio pradžia', fsBxNo: 'indekso duomenų nėra' });
addStrings3({ fsBxRet: 'Indeksa ienesīgums = indeksa vērtība beigās ÷ vērtība sākumā − 1', fsBxDif: 'Fonds − indekss = fonda ienesīgums − indeksa ienesīgums (tie paši datumi, p.p.)', fsBxAnn: 'Gada: (1 + ienesīgums)^(365,25 ÷ dienas) − 1; dienas = pēdējā indeksa diena − perioda sākums', fsBxNo: 'nav indeksa datu' },
  { fsBxRet: 'Indeksi tootlus = indeksi väärtus lõpus ÷ väärtus alguses − 1', fsBxDif: 'Fond − indeks = fondi tootlus − indeksi tootlus (samad kuupäevad, p.p.)', fsBxAnn: 'Aastane: (1 + tootlus)^(365,25 ÷ päevad) − 1; päevad = viimane indeksi päev − perioodi algus', fsBxNo: 'indeksi andmed puuduvad' });
function bxParts(D, f) {                                 // tie patys indeksai kaip benchRet
  const b = typeof BENCH !== 'undefined' && BENCH[f.name]; if (!b) return null;
  const at = day => { let r = -1; for (let i = 0; i < b.d.length && b.d[i] <= day; i++) r = i; return r; }, A = D.anc[f.provider], ia = at(A), ie = at(D.rng.end);
  if (ia < 0 || ie <= ia) return null;
  const R = REAL; REAL = false; let s; try { s = seriesOf(f, A, b.d[ie]); } finally { REAL = R; }
  return { b0: b.b[ia], b1: b.b[ie], db0: b.d[ia], db1: b.d[ie], bdp: uvDp(b.b[ia], b.b[ie]), s, v0: s ? f.v[s.ia] : null, v1: s ? f.v[s.ie] : null, d0: s ? f.d[s.ia] : null, d1: s ? f.d[s.ie] : null, dp: s ? uvDp(f.v[s.ia], f.v[s.ie]) : 4 };
}
function fsBxLines(D, X, f, RMd, AL, html) {
  const x = X.bx[f.provider], p = x && bxParts(D, f); if (!p) return null;
  const b = v => html ? `<b>${v}</b>` : v, pc = v => pct(v, 2), days = X.bd[f.provider], e = n => num(365.25, 2);
  const L = [`${num(p.b1, p.bdp)} (${iso(p.db1)}) ÷ ${num(p.b0, p.bdp)} (${iso(p.db0)}) − 1 = ${RMd === 'b' ? b(pc(x[0])) : pc(x[0])}`];
  if (RMd === 'd' && p.s) L.push(`${num(p.v1, p.dp)} (${iso(p.d1)}) ÷ ${num(p.v0, p.dp)} (${iso(p.d0)}) − 1 = ${pc(x[1])}`, `${pc(x[1])} − ${pc(x[0])} = ${b(num(x[1] - x[0], 2) + ' p. p.')}`);
  const a = X.ann[f.provider];
  if (AL && a !== null && a !== undefined) {
    const ab = (Math.pow(1 + x[0] / 100, 365.25 / days) - 1) * 100, pn = v => num(v, 2) + ' %';
    L.push(`${T().fsFxDn}: ${iso(p.db1)} − ${iso(D.anc[f.provider])} = ${days}`, `(1 + ${pn(x[0])})^(${e()} ÷ ${days}) − 1 = ${RMd === 'b' ? b(pc(a)) : pc(ab)}`);
    if (RMd === 'd') { const af = ab + a; L.push(`(1 + ${pn(x[1])})^(${e()} ÷ ${days}) − 1 = ${pc(af)}`, `${pc(af)} − ${pc(ab)} = ${b(num(a, 2) + ' p. p.')}`); }
  }
  return L;
}
function fsBxTip(D, X, f, RMd) { const L = fsBxLines(D, X, f, RMd, true, false); return L ? `${T().fsBxAnn}\n${L.join('\n')}` : ''; }
function fsBxFold(D, X, ord, AL, RMd, gid) {
  const H = [`<i>${hEsc(T().fsBxRet)}</i>` + (RMd === 'd' ? `<br><i>${hEsc(T().fsBxDif)}</i>` : '') + (AL ? `<br><i>${hEsc(T().fsBxAnn)}</i>` : '')];
  ord.forEach(f => { const nm = `<b>${hEsc(fsShort(labelOf(f.provider)))}</b>`, L = fsBxLines(D, X, f, RMd, AL, true);
    H.push(L ? `${nm}: ${L.map(x => `<span class="nw">${x}</span>`).join('; ')}` : `${nm}: ${hEsc(T().fsBxNo)}`); });
  const k = 'fsb_' + gid;
  return `<div class="aumsum"><details class="fxd"${FS_FX_OPEN[k] ? ' open' : ''} ontoggle="FS_FX_OPEN['${k}']=this.open"><summary><b>${hEsc(T().fsFxH)}</b></summary>${H.join('<br>')}</details></div>`;
}
/* Fondo ir lyginamojo indekso grąža komunikacijai (savininkas 2026-12-11): kiekvienam fondui, turinčiam indeksą – pasirinktas laikotarpis ir nuo veiklos pradžios
   iki tos pačios pabaigos; tos pačios taisyklės kaip lentelėse (fsData/fsDisp): fondo dienos = pabaiga − pradžia, indekso – paskutinė indekso diena − pradžia. */
addStrings({ cmH: 'Fund and benchmark return for communication', cmSub: e => `Each fund with a benchmark: the chosen period and since inception, both ending ${e}. Values – unit values and benchmark values on real publication days; Excel – formulas.`,
  cmLoad: 'Calculate fund and benchmark returns', cmFund: 'Fund', cmInd: 'Indicator', cmSel: 'chosen period', cmInc: 'since inception', cmF: 'Fund', cmB: 'Benchmark',
  cmCols: ['Period from', 'to', 'Start value date', 'Start value', 'End value date', 'End value', 'Days', 'Return for the period', 'Average annual return'],
  cmNone: 'no benchmark data', cmNo: 'No fund on this page has benchmark data.', cmShort: 'Average annual return is shown only for periods of at least 360 days.',
  cmSrc: 'Source: unit values and benchmark values published by the managers.' },
{ cmH: 'Fondo ir lyginamojo indekso grąža komunikacijai', cmSub: e => `Kiekvienas fondas, turintis lyginamąjį indeksą: pasirinktas laikotarpis ir nuo veiklos pradžios, abu iki ${e}. Reikšmės – vieneto ir indekso vertės tikromis skelbimo dienomis; Excel – formulės.`,
  cmLoad: 'Skaičiuoti fondo ir indekso grąžas', cmFund: 'Fondas', cmInd: 'Rodiklis', cmSel: 'pasirinktas laikotarpis', cmInc: 'nuo veiklos pradžios', cmF: 'Fondas', cmB: 'Indeksas',
  cmCols: ['Laikotarpis nuo', 'iki', 'Pradžios vertės data', 'Pradžios reikšmė', 'Pabaigos vertės data', 'Pabaigos reikšmė', 'Dienos', 'Grąža per laikotarpį', 'Vid. metinė grąža'],
  cmNone: 'indekso duomenų nėra', cmNo: 'Šiame puslapyje nė vienas fondas neturi indekso duomenų.', cmShort: 'Vidutinė metinė grąža rodoma tik ne trumpesniam nei 360 dienų laikotarpiui.',
  cmSrc: 'Šaltinis: valdytojų skelbiamos vieneto vertės ir lyginamojo indekso vertės.' });
addStrings3({ cmH: 'Fonda un etalonindeksa ienesīgums komunikācijai', cmSub: e => `Katrs fonds ar etalonindeksu: izvēlētais periods un kopš darbības sākuma, abi līdz ${e}. Vērtības – daļu un indeksa vērtības faktiskajās publicēšanas dienās; Excel – formulas.`,
  cmLoad: 'Aprēķināt fonda un indeksa ienesīgumu', cmFund: 'Fonds', cmInd: 'Rādītājs', cmSel: 'izvēlētais periods', cmInc: 'kopš darbības sākuma', cmF: 'Fonds', cmB: 'Indekss',
  cmCols: ['Periods no', 'līdz', 'Sākuma vērtības datums', 'Sākuma vērtība', 'Beigu vērtības datums', 'Beigu vērtība', 'Dienas', 'Ienesīgums periodā', 'Vidējais gada ienesīgums'],
  cmNone: 'nav indeksa datu', cmNo: 'Nevienam fondam šajā lapā nav indeksa datu.', cmShort: 'Vidējais gada ienesīgums tiek rādīts tikai vismaz 360 dienu periodam.', cmSrc: 'Avots: pārvaldītāju publicētās daļu un etalonindeksa vērtības.' },
  { cmH: 'Fondi ja võrdlusindeksi tootlus kommunikatsiooniks', cmSub: e => `Iga võrdlusindeksiga fond: valitud periood ja algusest, mõlemad kuni ${e}. Väärtused – osakuväärtused ja indeksi väärtused tegelikel avaldamispäevadel; Excel – valemid.`,
  cmLoad: 'Arvuta fondi ja indeksi tootlus', cmFund: 'Fond', cmInd: 'Näitaja', cmSel: 'valitud periood', cmInc: 'algusest', cmF: 'Fond', cmB: 'Indeks',
  cmCols: ['Periood alates', 'kuni', 'Algväärtuse kuupäev', 'Algväärtus', 'Lõppväärtuse kuupäev', 'Lõppväärtus', 'Päevad', 'Perioodi tootlus', 'Keskmine aastane tootlus'],
  cmNone: 'indeksi andmed puuduvad', cmNo: 'Ühelgi selle lehe fondil pole indeksi andmeid.', cmShort: 'Keskmist aastast tootlust näidatakse ainult vähemalt 360-päevase perioodi kohta.', cmSrc: 'Allikas: fondivalitsejate avaldatud osakuväärtused ja võrdlusindeksi väärtused.' });
function cmFundRow(f, A, E) {                            // fondas: kaip fsData (seriesOf, dienos = pabaiga − max(pradžia, 1-a vertė))
  const R = REAL; REAL = false; let s; try { s = seriesOf(f, A, E); } finally { REAL = R; } if (!s) return null;
  const a0 = Math.max(A, f.d[0]); return { p0: a0, p1: E, d0: f.d[s.ia], v0: f.v[s.ia], d1: f.d[s.ie], v1: f.v[s.ie], dp: uvDp(f.v[s.ia], f.v[s.ie]) };
}
function cmBenchRow(f, A, E) {                           // indeksas: kaip benchRet (pradžia ≤ 7 d. iki A, pabaiga ≤ 60 d. iki E), dienos = paskutinė indekso diena − pradžia
  const b = typeof BENCH !== 'undefined' && BENCH[f.name]; if (!b || !b.d.length) return null;
  const at = day => { let lo = 0, hi = b.d.length - 1, r = -1; while (lo <= hi) { const m = (lo + hi) >> 1; if (b.d[m] <= day) { r = m; lo = m + 1; } else hi = m - 1; } return r; };
  const ia = at(A), ie = at(E); if (ia < 0 || ie <= ia || A - b.d[ia] > 7 || E - b.d[ie] > 60) return null;
  return { p0: A, p1: b.d[ie], d0: b.d[ia], v0: b.b[ia], d1: b.d[ie], v1: b.b[ie], dp: uvDp(b.b[ia], b.b[ie]) };
}
let CM_ROWS = [];
function cmBlock() {
  if (typeof BENCH === 'undefined') return `<div class="cmwrap"><div class="group-h"><span class="fsh">${hEsc(T().cmH)}</span></div><p><button type="button" class="btn" id="cmLoad">${hEsc(T().cmLoad)}</button></p></div>`;
  const rows = []; let endD = null;
  DATA.groups.filter(g => g.id !== 'zz').forEach(g => { const D = fsData(g); endD = D.rng.end;
    D.fs.filter(f => BENCH[f.name]).forEach(f => {
      const nm = labelOf(f.provider), per = [];
      if (!D.INC) per.push([T().cmSel, D.rng.anchor]);
      per.push([T().cmInc, f.d[0]]);
      per.forEach(([pl, A]) => { rows.push({ nm, ind: `${T().cmF} · ${pl}`, o: cmFundRow(f, A, D.rng.end) }); rows.push({ nm, ind: `${T().cmB} · ${pl}`, o: cmBenchRow(f, A, D.rng.end), b: 1 }); });
    }); });
  CM_ROWS = rows;
  if (!rows.length) return `<div class="cmwrap"><div class="group-h"><span class="fsh">${hEsc(T().cmH)}</span></div><p class="note">${hEsc(T().cmNo)}</p></div>`;
  const c = T().cmCols, pc = v => pct(v, 2), dash = '<td class="na">–</td>';
  const body = rows.map((r, i) => { const o = r.o, sep = i && rows[i - 1].nm !== r.nm ? ' class="cmsep"' : '';
    if (!o) return `<tr${sep}><td>${hEsc(r.nm)}</td><td>${hEsc(r.ind)}</td><td colspan="9" class="na">${hEsc(T().cmNone)}</td></tr>`;
    const days = o.p1 - o.p0, ret = (o.v1 / o.v0 - 1) * 100, ann = days >= 360 ? (Math.pow(o.v1 / o.v0, 365.25 / days) - 1) * 100 : null;
    const tip = `${num(o.v1, o.dp)} ÷ ${num(o.v0, o.dp)} − 1 = ${pc(ret)}` + (ann === null ? '' : `\n(${num(o.v1, o.dp)} ÷ ${num(o.v0, o.dp)})^(${num(365.25, 2)} ÷ ${days}) − 1 = ${pc(ann)}\n${T().fsFxDn}: ${iso(o.p1)} − ${iso(o.p0)} = ${days}`);
    return `<tr${sep}><td>${hEsc(r.nm)}</td><td>${hEsc(r.ind)}</td><td>${iso(o.p0)}</td><td>${iso(o.p1)}</td><td>${iso(o.d0)}</td><td class="num">${num(o.v0, o.dp)}</td><td>${iso(o.d1)}</td><td class="num">${num(o.v1, o.dp)}</td><td class="num">${days}</td>`
      + `<td class="num"${rtAttr(tip)}>${pc(ret)}</td>${ann === null ? dash : `<td class="num"${rtAttr(tip)}><b>${pc(ann)}</b></td>`}</tr>`; }).join('');
  return `<div class="cmwrap"><div class="group-h"><span class="fsh">${hEsc(T().cmH)}</span></div><div class="cap">${hEsc(T().cmSub(endD ? iso(endD) : '–'))}</div>`
    + `<div class="scroll"><table class="mx cmt" id="tFS_cmp"><thead><tr><th>${hEsc(T().cmFund)}</th><th>${hEsc(T().cmInd)}</th>${c.map(x => `<th>${hEsc(x)}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table></div>`
    + `<p class="note">${hEsc(T().cmShort)} ${hEsc(T().cmSrc)}</p></div>`;
}
document.addEventListener('click', e => { if (e.target.closest('#cmLoad')) loadBench().then(renderMarket); });
XLB.set('tFS_cmp', async () => {                          // Excel: mėlynos pradinės reikšmės, juodos formulės (dienos, grąža, metinė)
  const L = lang === 'lt', c = T().cmCols, rows = [[{ v: T().cmH, s: 'title' }], [{ v: T().cmSrc, s: 'sub' }], [T().cmFund, T().cmInd, ...c].map(v => ({ v, s: 'hdr' }))];
  CM_ROWS.forEach(r => { const o = r.o, R = rows.length + 1;
    if (!o) { rows.push([r.nm, r.ind, { v: T().cmNone, s: 'note' }]); return; }
    rows.push([r.nm, r.ind, { v: xlDate(o.p0).v, z: 'yyyy-mm-dd', s: 'in' }, { v: xlDate(o.p1).v, z: 'yyyy-mm-dd', s: 'in' }, { v: xlDate(o.d0).v, z: 'yyyy-mm-dd', s: 'in' }, { v: o.v0, z: '0.0000', s: 'in' },
      { v: xlDate(o.d1).v, z: 'yyyy-mm-dd', s: 'in' }, { v: o.v1, z: '0.0000', s: 'in' }, { f: `D${R}-C${R}`, v: o.p1 - o.p0, z: '0', s: 'calc' }, { f: `H${R}/F${R}-1`, v: o.v1 / o.v0 - 1, z: '0.00%', s: 'res' },
      { f: `IF(I${R}>=360,(H${R}/F${R})^(365.25/I${R})-1,"–")`, v: o.p1 - o.p0 >= 360 ? Math.pow(o.v1 / o.v0, 365.25 / (o.p1 - o.p0)) - 1 : '–', z: '0.00%', s: 'res' }]); });
  rows.push([], [{ v: L ? 'Dienos = iki − nuo; grąža = pabaigos reikšmė ÷ pradžios reikšmė − 1; vid. metinė = (pabaigos ÷ pradžios)^(365,25 ÷ dienos) − 1 (tik ≥ 360 d.).' : 'Days = to − from; return = end value ÷ start value − 1; average annual = (end ÷ start)^(365.25 ÷ days) − 1 (only ≥ 360 days).', s: 'note' }]);
  return { own: true, sheets: [{ name: L ? 'Rezultatas' : 'Result', rows, o: { cols: [36, 34, 12, 12, 14, 12, 14, 12, 8, 14, 16], freeze: { r: 3, c: 2 } } }] };
});
function renderFundM() {
  pcRender();
  const RMd = fsRm(), rmSeg = !fsRbOn() ? '' : ` <span class="seg sm rmseg" role="group">${['f', 'b', 'd'].map(k => `<button type="button" data-rm="${k}" aria-pressed="${(fsRbOn() && (P.rm === 'b' || P.rm === 'd') ? P.rm : 'f') === k}">${hEsc(rmT(k))}</button>`).join('')}</span>`;
  $('hMarket').textContent = T().hMarket; $('mMarket').textContent = FS_LAY === 'c' ? T().mMarketC(periodText()) : T().mMarket(periodText());
  const pc2 = v => num(v, 2) + pctSfx(), na = '<td class="na">–</td>', box = $('mFund'), per = periodText() + (P.gx ? ' · ' + T().gxBtn : '');
  const rkCell = (v, rank, n, f, tip) => v === null || v === undefined ? na : `<td class="${rkClass(rank, n)}"${rtAttr(tip)}>${f(v)}</td>`;
  box.innerHTML = DATA.groups.filter(g => g.id !== 'zz').map(g => {
    const D = fsData(g), id = k => `tFS_${g.id}_${k}`, nC = D.cols.length;
    const head = (x = '') => `<thead><tr><th></th>${D.cols.map(c => `<th><span class="sw-top" style="background:${colorOf(c.id)}"></span>${hEsc(c.label)}</th>`).join('')}${x}</tr></thead>`;
    const nm = f => `<td title="${hEsc(labelOf(f.provider))}">${hEsc(fsShort(labelOf(f.provider)))}</td>`;
    const row = (f, cell) => `<tr>${nm(f)}${D.cols.map(c => fsMgr(f.provider) === c.k ? cell(f) : '<td class="na"></td>').join('')}`;
    const gap = n => `<tr class="gap"><td colspan="${n}"></td></tr>`;
    const avgRow = (lbl, o, r, f, extra = '') => `<tr class="avg"><td>${lbl}</td>${D.cols.map(c => rkCell(o[c.id], r ? r.map.get(c.id) : null, r ? r.n : 0, f)).join('')}${extra}</tr>`;
    const X = fsDisp(D, RMd), xf = RMd === 'd' ? v => num(v, 2) : pc2;
    const fTip = f => RMd === 'f' ? retTip(f, D.anc[f.provider], D.rng.end) : '';
    const ret = D.fs.map(f => row(f, f => rkCell(X.v[f.provider], X.rk.map.get(f.provider), X.rk.n, xf, fTip(f))) + (X.med[f.provider] === null ? na : `<td class="pm">${xf(X.med[f.provider])}</td>`) + '</tr>').join('')
      + gap(nC + 2) + avgRow(T().avg, X.avg, X.rAvg, xf, na)
      + `<tr class="avg"><td title="${T().avgWt}">${T().avgW} <span class="info" aria-hidden="true">i</span></td>${D.cols.map(c => rkCell(X.avgW[c.id], X.rAvgW.map.get(c.id), X.rAvgW.n, xf)).join('')}${na}</tr>`;
    const bEnd = Math.max(0, ...Object.values(X.bx).filter(Boolean).map(x => x[2])), who = [...new Set(D.fs.filter(f => X.bx[f.provider]).map(f => D.cols.find(c => c.k === fsMgr(f.provider)).label))].join(', ');
    const rmNote = RMd === 'f' ? '' : `<p class="note">${hEsc(rmT('n')(who || '–', bEnd ? iso(bEnd) : '–'))}</p>`;
    const relC = x => x === null || x === undefined ? na : `<td style="${relStyle(x)}">${num(x, 2)}</td>`;
    const rel = D.fs.map(f => row(f, f => relC(D.rel[f.provider])) + '</tr>').join('') + gap(nC + 1) + `<tr class="avg"><td>${T().avg}</td>${D.cols.map(c => relC(D.avgRel[c.id])).join('')}</tr>`;
    const rank = D.fs.map(f => row(f, f => { const k = D.rk.map.get(f.provider); return k ? `<td class="${rkClass(k, D.rk.n)}">${k}</td>` : na; }) + '</tr>').join('')
      + gap(nC + 1) + avgRow(T().avg, D.avgRk, D.rAvgRk, v => num(v, 1));
    const ann = D.fs.map(f => row(f, f => rkCell(X.ann[f.provider], X.ra.map.get(f.provider), X.ra.n, xf)) + '</tr>').join('') + gap(nC + 1) + avgRow(T().avg, X.avgAnn, X.rAvgAnn, xf);
    const cap = D.INC ? T().fsIncCap(iso(D.rng.end)) : spanText(per, [D.rng]);
    if (FS_LAY === 'c') {                                // kompaktiška: eilutė – fondas, stulpeliai – rodikliai; apačioje valdytojų vidurkiai
      const mc = f => { const c = D.cols.find(x => x.k === fsMgr(f.provider)); return `<td class="mg"><span class="sw" style="background:${colorOf(c.id)}"></span>${hEsc(c.label)}</td>`; };
      const AL = fsAnnL(D.rng), fx = FX();
      // juostos langelyje (savininkas 2026-11-19: „Data Bars, ne heat map“): ilgis – lyginant su didžiausia reikšme šioje lentelėje;
      // akcijų dalis – skalė 0–100 %, šviesus fonas – taisyklėse leidžiamas intervalas (LB „iki X“ / „A-B“), brūkšnys – viršutinė riba
      const fxMax = fx.map(c => Math.max(0, ...D.fs.map(f => c.v(f)).filter(v => typeof v === 'number')));
      const fxC = f => fx.map((c, i) => { const v = c.v(f), cls = `fx${i ? '' : ' fx1'}`;
        if (v === null) return `<td class="${cls}">–</td>`;
        if (!c.bar || typeof v !== 'number') return `<td class="${cls}">${hEsc(c.d(v))}</td>`;
        let w = c.bar === 'eq' ? v : fxMax[i] > 0 ? v / fxMax[i] * 100 : 0, lim = '', out = false;
        if (c.bar === 'eq') { const r = fxLim(f); if (r) { out = v > r[1] + 0.05 || v < r[0] - 0.05;
          lim = `<span class="dbl" style="left:${r[0]}%;width:${r[1] - r[0]}%"></span><span class="dbm" style="left:${r[1]}%"></span>`; } }
        return `<td class="${cls} dbc"${c.bar === 'eq' && fxLim(f) ? ` title="${hEsc(T().fxLimT(c.d(v), fxRaw(f)))}"` : ''}><div class="dbw">${lim}<span class="db${out ? ' out' : ''}" style="width:${Math.max(0, Math.min(100, w)).toFixed(1)}%${c.bar === 'max' ? `;background:color-mix(in srgb, ${mgrColor(f.provider)} 50%, transparent)` : ''}"></span><span class="dv">${hEsc(c.d(v))}</span></div></td>`; }).join('');
      const xmed = medianOf(D.fs.map(f => X.v[f.provider])), amed = medianOf(D.fs.map(f => X.ann[f.provider]));
      // spalva – pagal skirtumą nuo kategorijos medianos, ne pagal vietą (savininkas 2026-12-03, Power BI variantas D): kai fondų grąžos arti, spalvos blyškios;
      // pilna spalva – ±dvCap p. p. (3 p. p. per metus, didėja su √trukmės; metinei grąžai – 3 p. p.)
      const yrs = Math.max(1 / 52, (D.rng.end - D.rng.anchor) / 365.25), hcap = Math.max(0.5, 3 * Math.sqrt(yrs));   // ne „cap“ – tai antraštės tekstas (2026-12-11 klaida: virš lentelės rodė 5.196745150983551)
      const dvCell = (v, m, cp, fm, cls = '', tip = '') => v === null || v === undefined ? na : m === null ? `<td class="${cls}"${rtAttr(tip)}>${fm(v)}</td>`
        : `<td class="${cls}" style="background:${heatColor((v - m) / cp * 6)}" title="${hEsc((tip ? tip + '\n\n' : '') + T().fsDvT(num(v - m, 2), num(cp, 1)))}">${fm(v)}</td>`;
      const body = fsOrd(D, X).map(f => { const k = D.rk.map.get(f.provider);
        return `<tr>${mc(f)}<td title="${hEsc(labelOf(f.provider))}">${hEsc(fsShort(labelOf(f.provider)))}</td>${D.INC && RMd === 'f' ? (X.v[f.provider] === null ? na : `<td class="inc" title="${hEsc(T().fsFrom(iso(f.d[0])) + '\n' + fTip(f))}">${xf(X.v[f.provider])}</td>`) : dvCell(X.v[f.provider], xmed, hcap, xf, '', fTip(f))}${k ? `<td class="rkn">${k}</td>` : na}${AL ? dvCell(X.ann[f.provider], amed, 3, xf, '', RMd === 'f' ? fsAnnTip(D, f) : fsBxTip(D, X, f, RMd)) : ''}${fxC(f)}</tr>`; }).join('');
      const medRow = `<tr class="avg"><td colspan="2">${T().fsCatMed}</td>${xmed === null ? na : `<td class="pm">${xf(xmed)}</td>`}${na}${!AL ? '' : amed === null ? na : `<td class="pm">${xf(amed)}</td>`}${fx.map((c, i) => `<td class="fx${i ? '' : ' fx1'}"></td>`).join('')}</tr>`
        + (fx.some(c => c.sum) ? `<tr class="avg"><td colspan="2" title="${hEsc(T().fxSumT)}">${T().fxSum} <span class="info" aria-hidden="true">i</span></td><td></td><td></td>${AL ? '<td></td>' : ''}${fx.map((c, i) => { const xs = D.fs.map(f => c.v(f)).filter(v => typeof v === 'number');
            return `<td class="fx${i ? '' : ' fx1'}">${c.sum && xs.length ? hEsc(c.d(xs.reduce((a, b) => a + b, 0))) : ''}</td>`; }).join('')}</tr>` : '');   // „Iš viso“ (savininkas 2026-11-19): grynieji aktyvai ir dalyviai
      // vienodas stulpelių plotis visose kategorijų lentelėse (savininkas 2026-11-19): fiksuoti pločiai, ne pagal turinį
      const cw = [104, 222, 96, 88, ...(AL ? [112] : []), ...fx.map((c, i) => [104, 116, 104, 92, 104][i] || 100)];
      const cg = `<colgroup>${cw.map(w => `<col style="width:${w}px">`).join('')}</colgroup>`;
      const rd = `<br><small class="fxd">${hEsc(T().fxTo('§')).replace('§', `<span class="nw">${iso(D.rng.end)}</span>`)}</small>`;   // grąžos – iki laikotarpio pabaigos (nauji duomenys), LB stulpeliai – ketvirčio pabaigos
      const th = `${cg}<thead><tr><th>${T().thMgr}</th><th>${T().thFund}</th><th>${RMd === 'f' ? (D.INC ? T().fsRetInc : T().fsRetC) : rmT(RMd)}${rd}</th><th>${D.INC ? T().fsRankInc : T().fsRankC}${rd}</th>${AL ? `<th>${AL}${RMd === 'f' ? '' : ` – ${hEsc(rmT(RMd))}`}${rd}</th>` : ''}${fx.map((c, i) => `<th class="fx${i ? '' : ' fx1'}"${c.t ? ` title="${hEsc(c.t())}"` : ''}>${hEsc(c.h())}${c.t ? ' <span class="info" aria-hidden="true">i</span>' : ''}<br><small class="fxd">${hEsc(T().fxAt('§')).replace('§', `<span class="nw">${DATA[c.dt] ? DATA[c.dt].d : '–'}</span>`)}</small></th>`).join('')}</tr></thead>`;
      return `<div class="fsset"><div class="group-h"><span class="fsh">${hEsc(groupLabel(g))}</span> <small>· ${D.fs.length} ${T().fsN}</small>${ik('ret')}${rmSeg}</div><div class="cap" id="c_${id('c')}">${cap}</div>`
        + `<div class="scroll"><table class="mx fs fc" id="${id('c')}" style="width:${cw.reduce((a, b) => a + b, 0)}px">${th}<tbody>${body}${medRow}</tbody></table></div>${rmNote}${RMd === 'f' ? fsFold(D, X, fsOrd(D, X), !!AL, fx, g.id) : fsBxFold(D, X, fsOrd(D, X), !!AL, RMd, g.id)}</div>`;
    }
    const blk = (k, h, ik_, th, body, x = '', nt = '') => `<div><div class="group-h">${h}${ik(ik_)}${x}</div><div class="cap" id="c_${id(k)}">${cap}</div><div class="scroll"><table class="mx fs" id="${id(k)}">${th}<tbody>${body}</tbody></table></div>${nt}</div>`;
    return `<div class="fsset"><h3 class="fsh">${hEsc(groupLabel(g))} <small>· ${D.fs.length} ${T().fsN}</small></h3><div class="two">`
      + blk('ret', RMd === 'f' ? T().hRet : rmT(RMd), 'ret', head(`<th class="pm">${T().fsMedO}</th>`), ret, rmSeg, rmNote) + blk('rel', T().fsRel, 'relm', head(), rel)
      + blk('rank', T().fsRank, 'rank', head(), rank) + blk('ann', T().hAnnM + (RMd === 'f' ? '' : ' – ' + hEsc(rmT(RMd))), 'annm', head(), ann) + '</div></div>';
  }).join('');
  DATA.groups.forEach(g => ['ret', 'rel', 'rank', 'ann', 'c'].forEach(k => XLB.set(`tFS_${g.id}_${k}`, async () => ({ sheets: XLSX_SHIM.toXL(fsBook([g])) }))));
  box.insertAdjacentHTML('afterbegin', `<div class="tools" style="margin:0 0 12px"><div class="seg" role="group" id="fsLay">${['c', 'm'].map(k => `<button type="button" data-fl="${k}" aria-pressed="${FS_LAY === k}">${k === 'c' ? T().fsLayC : T().fsLayM}</button>`).join('')}</div></div>`);
  $('fsLay').onclick = e => { const b = e.target.closest('button'); if (!b) return; FS_LAY = b.dataset.fl; try { localStorage.setItem('fsLay', FS_LAY); } catch (er) {} renderMarket(); };
  $('nMarket').textContent = FS_LAY === 'c' ? T().fsNoteC + ' ' + T().fsDvN : T().fsNote;
  if (FS_LAY === 'c' && fxNote()) box.insertAdjacentHTML('beforeend', `<p class="note">${hEsc(fxNote())}</p><p class="note">${hEsc(T().fxBarN)}</p>`);
  if (fsRbOn()) box.insertAdjacentHTML('beforeend', cmBlock());   // fondo ir indekso grąžos komunikacijai (savininkas 2026-12-11)
  $('btnGx').textContent = T().gxBtn; $('btnMxl').textContent = '⤓ ' + T().mxl;
  { const gd = (MK.gxD || {})[MK.gxm], inc = fsInc(); $('nGx').hidden = !P.gx || gd == null || inc; $('nGx').textContent = P.gx && gd != null && !inc ? T().gxNote(iso(gd)) : '';
    const gs = $('gxSel'); if (gs) { gs.disabled = inc; gs.title = inc ? T().gxInc : ''; } }
  renderOverall();
}
function fsBook(groups) {                                // Excel: Vertės (mėlyni pradiniai) → Skaičiavimai (INDEX/MATCH) → 4 lentelės kiekvienai grupei
  const L = lang === 'lt', q = s => `'${s}'`, wb = XLSX.utils.book_new(), add = (rows, name, w) => { const ws = XLSX.utils.aoa_to_sheet(rows); ws['!cols'] = w; XLSX.utils.book_append_sheet(wb, ws, name.slice(0, 31)); };
  const SC = L ? 'Skaičiavimai' : 'Calculations', SV = L ? 'Vertės' : 'Values', C = q(SC), V = q(SV);
  const hdr = L ? ['Grupė', 'Valdytojas', 'Fondas', 'Laikotarpio pradžia', 'Laikotarpio pabaiga', 'Pradžios vertės data', 'Pradžios vieneto vertė, €', 'Pabaigos vertės data', 'Pabaigos vieneto vertė, €', 'Grąža', 'Dienos', 'Metinė grąža', 'Grynieji aktyvai (svoris), €']
    : ['Group', 'Manager', 'Fund', 'Period start', 'Period end', 'Start value date', 'Start unit value, €', 'End value date', 'End unit value, €', 'Return', 'Days', 'Annualized return', 'Net assets (weight), €'];
  if (REAL) hdr.push(L ? 'VKI pradžioje' : 'CPI at start', L ? 'VKI pabaigoje' : 'CPI at end');
  const calc = [hdr], at = {}, Ds = groups.filter(g => g.id !== 'zz').map(fsData), fcol = {}, used = [], RMd = fsRm();
  Ds.forEach(D => D.fs.forEach(f => { if (!(f.provider in fcol)) { fcol[f.provider] = used.length + 1; used.push({ f, rng: D.rng }); } }));
  Ds.forEach(D => D.fs.forEach(f => {
    const v = D.v[f.provider]; if (v === null) return;
    const s = seriesOf(f, D.anc[f.provider], D.rng.end), R = calc.length + 1, d0 = Math.max(D.anc[f.provider], f.d[0]), days = D.rng.end - d0, vc = xlCol(fcol[f.provider]);
    const look = (dc, val) => ({ t: 'n', f: `INDEX(${V}!${vc}:${vc},MATCH(${dc}${R},${V}!$A:$A,0))`, v: val, z: '0.0000' });
    const row = [groupLabel(D.g), D.cols.find(c => c.k === fsMgr(f.provider)).label, labelOf(f.provider), xlDate(d0), xlDate(D.rng.end), xlDate(f.d[s.ia]), look('F', f.v[s.ia]), xlDate(f.d[s.ie]), look('H', f.v[s.ie])];
    row.push(REAL ? xlF(`(I${R}/G${R})/(O${R}/N${R})-1`, v / 100, '0.00%') : xlF(`I${R}/G${R}-1`, f.v[s.ie] / f.v[s.ia] - 1, '0.00%'));
    row.push(xlF(`E${R}-D${R}`, days, '0')); row.push(xlF(`(1+J${R})^(365.25/K${R})-1`, Math.pow(1 + v / 100, 365.25 / days) - 1, '0.00%'));
    row.push(f.assets > 0 ? f.assets : null);
    if (REAL) row.push(cpiAt(D.anc[f.provider]), cpiAt(f.d[s.ie]));
    calc.push(row); at[D.g.id + '|' + f.provider] = R;
  }));
  const meth = [[L ? 'Metodika ir šaltiniai' : 'Methodology and sources'], [],
    [L ? 'Kaip patikrinti' : 'How to check', L ? 'Lapas „Vertės“ – valdytojų paskelbtos vieneto vertės (mėlynos). Lapas „Skaičiavimai“ – kiekvienam fondui pradžios ir pabaigos vertė paimama iš „Vertės“ (INDEX/MATCH pagal datą), iš jų – grąža ir metinė grąža. Lentelių lapai – nuorodos į „Skaičiavimai“ ir MEDIAN, RANK, AVERAGE.' : 'Sheet “Values” – unit values published by the managers (blue). Sheet “Calculations” – each fund’s start and end value is taken from “Values” (INDEX/MATCH by date), then return and annualized return. Table sheets – links to “Calculations” plus MEDIAN, RANK, AVERAGE.'],
    [L ? 'Laikotarpis' : 'Period', periodText() + (P.gx && !fsInc() ? ' · ' + T().gxBtn : '')], [L ? 'Duomenys iki' : 'Data until', iso(LATEST)], [L ? 'Atsisiųsta' : 'Downloaded', DATA.generated], [],
    [L ? 'Lentelės' : 'Tables', L ? 'Eilutės – visi grupės fondai, stulpeliai – valdytojai; fondo reikšmė – jo valdytojo stulpelyje.' : 'Rows – all funds of the group, columns – managers; a fund’s value is in its manager’s column.'],
    [L ? 'Grąža' : 'Return', L ? 'Pabaigos vieneto vertė ÷ pradžios vieneto vertė − 1. Pradžios vertė – paskutinė vertė laikotarpio pradžios dieną arba prieš ją. Mokesčiai jau atskaityti iš vieneto verčių.' + (REAL ? ' Reali grąža: dar padalinta iš VKI pokyčio.' : '') : 'End unit value ÷ start unit value − 1. Start value – the last value on or before the period start. Fees are already deducted from unit values.' + (REAL ? ' Real return: also divided by the CPI change.' : '')],
    [L ? 'Kitų mediana' : 'Median of others', L ? 'Kitų tos pačios grupės fondų grąžų mediana (MEDIAN).' : 'Median return of the other funds in the same group (MEDIAN).'],
    [L ? 'Palyginimas' : 'Relative', L ? 'Fondo grąža minus kitų grupės fondų medianos, p. p.' : 'Fund return minus the median of the other funds in the group, pp.'],
    [L ? 'Vieta' : 'Rank', L ? 'RANK tarp visų grupės fondų: 1 – didžiausia grąža.' : 'RANK among all the group’s funds: 1 – highest return.'],
    [L ? 'Vidurkis' : 'Average', L ? 'Valdytojo fondų toje grupėje paprastas vidurkis (AVERAGE).' : 'Simple average of the manager’s funds in the group (AVERAGE).'],
    [L ? 'Svertinis' : 'Weighted', L ? 'Valdytojo fondų grąžos, pasvertos pagal paskutinius grynuosius aktyvus (stulpelis M).' : 'The manager’s fund returns weighted by latest net assets (column M).'],
    [L ? 'Metinė grąža' : 'Annualized', L ? '(1 + grąža) ^ (365,25 ÷ dienos) − 1.' : '(1 + return) ^ (365.25 ÷ days) − 1.']];
  add(meth, L ? 'Metodika' : 'Methodology', [{ wch: 16 }, { wch: 110 }]);
  /* Indeksai (tik įjungus „Indekso grąža“ / „Fondas − indeksas“): indekso ir fondo vertės tam pačiam laikotarpiui (iki paskutinės indekso dienos) */
  const SB = L ? 'Indeksai' : 'Benchmarks', B = q(SB), bat = {}, bused = []; let bsh = null;
  if (RMd !== 'f') {
    bsh = [[L ? 'Grupė' : 'Group', L ? 'Fondas' : 'Fund', L ? 'Laikotarpio pradžia' : 'Period start', L ? 'Pabaiga (paskutinė indekso diena)' : 'End (last benchmark day)', L ? 'Indekso pradžios data' : 'Benchmark start date', L ? 'Indekso pradžios vertė' : 'Benchmark start value',
      L ? 'Indekso pabaigos vertė' : 'Benchmark end value', L ? 'Indekso grąža' : 'Benchmark return', L ? 'Fondo pradžios vertės data' : 'Fund start value date', L ? 'Fondo pradžios vertė, €' : 'Fund start value, €', L ? 'Fondo pabaigos vertės data' : 'Fund end value date', L ? 'Fondo pabaigos vertė, €' : 'Fund end value, €', L ? 'Fondo grąža' : 'Fund return', L ? 'Fondas − indeksas' : 'Fund − benchmark', L ? 'Dienos (pabaiga − pradžia)' : 'Days (end − start)', L ? 'Indekso metinė grąža' : 'Benchmark annual return', L ? 'Fondo metinė grąža' : 'Fund annual return', L ? 'Fondas − indeksas, metinė' : 'Fund − benchmark, annual']];
    Ds.forEach(D => { const X = fsDisp(D, RMd); D.X = X; D.fs.forEach(f => { const x = X.bx[f.provider]; if (!x) return;
      const b = BENCH[f.name], at_ = day => { let r = -1; b.d.forEach((d, i) => { if (d <= day) r = i; }); return r; }, A = D.anc[f.provider], ia = at_(A), ie = at_(D.rng.end), s = seriesOf(f, A, b.d[ie]);
      if (!(f.provider in fcol)) { fcol[f.provider] = used.length + 1; used.push({ f, rng: D.rng }); }
      bused.push({ f, d0: Math.min(b.d[ia], s ? f.d[s.ia] : b.d[ia]) });
      const R = bsh.length + 1, bc = () => xlCol(1 + Object.keys(fcol).length + bused.length - 1), vc = xlCol(fcol[f.provider]);
      bat[D.g.id + '|' + f.provider] = { R, bcol: bused.length - 1, vc };
      bsh.push({ D, f, R, ia, ie, s, b, x, A });
    }); });
  }
  Ds.forEach(D => {
    const g = D.g, nm = groupLabel(g).replace(/[\\/?*\[\]:]/g, '').replace(/ (fondai|funds)$/i, '').slice(0, 19), nC = D.cols.length, n = D.fs.length;
    const R_ = f => at[g.id + '|' + f.provider], cv = (f, k) => { const x = R_(f) ? calc[R_(f) - 1][k] : null; return x == null ? null : typeof x === 'object' ? x.v : x; };
    const valid = D.fs.filter(f => R_(f)), lo = Math.min(...valid.map(R_)), hi = Math.max(...valid.map(R_));
    const head = x => [L ? 'Fondas' : 'Fund', ...D.cols.map(c => c.label), ...(x ? [x] : [])];
    const ci = f => D.cols.findIndex(c => c.k === fsMgr(f.provider));
    const grid = (cell) => D.fs.map(f => { const r = [labelOf(f.provider), ...D.cols.map(() => null)]; if (R_(f)) r[ci(f) + 1] = cell(f); return r; });
    const avgR = (t, z) => [T().avg, ...D.cols.map((c, i) => { const col = xlCol(i + 1), xs = t.slice(1, n + 1).map(r => r[i + 1]).filter(Boolean);
      return xs.length ? xlF(`AVERAGE(${col}2:${col}${n + 1})`, meanOf(xs.map(x => x.v)), z) : null; })];
    const oth = f => valid.filter(x => x !== f);
    let ret;
    if (RMd === 'f') {
      ret = [head(T().fsMedO), ...grid(f => xlF(`${C}!J${R_(f)}`, cv(f, 9), '0.00%'))];
      D.fs.forEach((f, k) => { const o = oth(f); ret[k + 1].push(R_(f) && o.length ? xlF(`MEDIAN(${o.map(x => `${C}!J${R_(x)}`).join(',')})`, medianOf(o.map(x => cv(x, 9))), '0.00%') : null); });
      ret.push(avgR(ret, '0.00%'));
      ret.push([T().avgW, ...D.cols.map(c => { const xs = valid.filter(f => fsMgr(f.provider) === c.k && cv(f, 12) > 0); if (!xs.length) return null;
        return xlF(`(${xs.map(f => `${C}!J${R_(f)}*${C}!M${R_(f)}`).join('+')})/(${xs.map(f => `${C}!M${R_(f)}`).join('+')})`, xs.reduce((a, f) => a + cv(f, 9) * cv(f, 12), 0) / xs.reduce((a, f) => a + cv(f, 12), 0), '0.00%'); })]);
    } else {                                             // „Indekso grąža“ (H) arba „Fondas − indeksas“ (N) iš lapo „Indeksai“
      const X = D.X, bc = RMd === 'b' ? 'H' : 'N', BR = f => bat[g.id + '|' + f.provider], has = f => BR(f) && X.v[f.provider] !== null, bv = valid.length ? null : null;
      ret = [head(T().fsMedO), ...D.fs.map(f => { const r = [labelOf(f.provider), ...D.cols.map(() => null)]; if (has(f)) r[ci(f) + 1] = xlF(`${B}!${bc}${BR(f).R}`, X.v[f.provider] / 100, '0.00%'); return r; })];
      D.fs.forEach((f, k) => { const o = D.fs.filter(x => x !== f && has(x)); ret[k + 1].push(has(f) && o.length ? xlF(`MEDIAN(${o.map(x => `${B}!${bc}${BR(x).R}`).join(',')})`, medianOf(o.map(x => X.v[x.provider])) / 100, '0.00%') : null); });
      ret.push(avgR(ret, '0.00%'));
      ret.push([T().avgW, ...D.cols.map(c => { const xs = D.fs.filter(f => fsMgr(f.provider) === c.k && has(f) && cv(f, 12) > 0); if (!xs.length) return null;
        return xlF(`(${xs.map(f => `${B}!${bc}${BR(f).R}*${C}!M${R_(f)}`).join('+')})/(${xs.map(f => `${C}!M${R_(f)}`).join('+')})`, X.avgW[c.id] / 100, '0.00%'); })]);
    }
    const KC = D.INC ? 'L' : 'J', KI = D.INC ? 11 : 9;   // nuo įsteigimo – lyginama metinė grąža (L), kitaip – laikotarpio grąža (J)
    const rel = [head(), ...grid(f => { const o = oth(f); return o.length ? xlF(`${C}!${KC}${R_(f)}-MEDIAN(${o.map(x => `${C}!${KC}${R_(x)}`).join(',')})`, cv(f, KI) - medianOf(o.map(x => cv(x, KI))), '0.00%') : null; })];
    rel.push(avgR(rel, '0.00%'));
    const rank = [head(), ...grid(f => xlF(`RANK(${C}!${KC}${R_(f)},${C}!$${KC}$${lo}:$${KC}$${hi},0)`, D.rk.map.get(f.provider), '0'))];
    rank.push(avgR(rank, '0.0'));
    const ann = RMd === 'f' ? [head(), ...grid(f => xlF(`${C}!L${R_(f)}`, cv(f, 11), '0.00%'))]
      : [head(), ...D.fs.map(f => { const r = [labelOf(f.provider), ...D.cols.map(() => null)], o = bat[g.id + '|' + f.provider], v = D.X.ann[f.provider];   // indekso režimuose – lapas „Indeksai“ P/R
          if (o && v !== null && v !== undefined) r[ci(f) + 1] = xlF(`${B}!${RMd === 'b' ? 'P' : 'R'}${o.R}`, v / 100, '0.00%'); return r; })];
    ann.push(avgR(ann, '0.00%'));
    const w = [{ wch: 44 }, ...D.cols.map(() => ({ wch: 12 })), { wch: 14 }];
    if (FS_LAY === 'c') {                                // kompaktiška: tos pačios formulės, eilutė – fondas
      const AL = fsAnnL(D.rng), X = D.X || fsDisp(D, RMd), ord = fsOrd(D, X), fx = FX(), cc = [[T().thMgr, T().thFund, RMd === 'f' ? (D.INC ? T().fsRetInc : T().fsRetC) : rmT(RMd), D.INC ? T().fsRankInc : T().fsRankC, ...(AL ? [AL + (RMd === 'f' ? '' : ' – ' + rmT(RMd))] : []), ...fx.map(c => `${(c.xh || c.h)()} (${fxD(c)})`)]];
      const pos = {}, mg = f => D.cols.find(c => c.k === fsMgr(f.provider));
      const fxX = f => fx.map(c => { const v = c.v(f); return v === null ? null : typeof v === 'number' && c.z ? { t: 'n', v: c.x ? c.x(v) : v, z: c.z } : v; });   // tikslios LB / portfelių reikšmės
      ord.forEach(f => { const k = D.fs.indexOf(f), i = ci(f) + 1; pos[f.provider] = cc.length + 1; cc.push([mg(f).label, labelOf(f.provider), ret[k + 1][i], rank[k + 1][i], ...(AL ? [ann[k + 1][i]] : []), ...fxX(f)]); });
      const n1 = cc.length, cv2 = (r, c) => { const x = cc[r - 1][c]; return x && typeof x === 'object' ? x.v : null; };
      const colMed = (c, L_) => { const xs = []; for (let r = 2; r <= n1; r++) if (cv2(r, c) !== null) xs.push(cv2(r, c)); return xs.length ? xlF(`MEDIAN(${L_}2:${L_}${n1})`, medianOf(xs), '0.00%') : null; };
      cc.push([T().fsCatMed, '', colMed(2, 'C'), null, ...(AL ? [colMed(4, 'E')] : [])]);
      if (fx.some(c => c.sum)) { const o = AL ? 5 : 4;   // „Iš viso“: SUM per fondų eilutes
        cc.push([T().fxSum, '', null, null, ...(AL ? [null] : []), ...fx.map((c, i) => { if (!c.sum) return null; const L_ = xlCol(o + i), xs = [];
          for (let r = 2; r < n1 + 1; r++) { const x = cc[r - 1][o + i]; if (x && typeof x === 'object') xs.push(x.v); }
          return xs.length ? xlF(`SUM(${L_}2:${L_}${n1})`, xs.reduce((a, b) => a + b, 0), c.z) : null; })]); }
      if (fx.length) cc.push([], [fxNote()]);
      add(cc, `${nm} – ${L ? 'lentelė' : 'table'}`, [{ wch: 14 }, { wch: 44 }, { wch: 14 }, { wch: 10 }, ...(AL ? [{ wch: 26 }] : []), ...fx.map(() => ({ wch: 18 }))]);
      return;
    }
    add(ret, `${nm} – ${L ? 'grąža' : 'return'}`, w); add(rel, `${nm} – ${L ? 'palyg.' : 'relative'}`, w); add(rank, `${nm} – ${L ? 'vieta' : 'rank'}`, w); add(ann, `${nm} – ${L ? 'metinė' : 'annualized'}`, w);
  });
  add(calc, SC, [{ wch: 22 }, { wch: 12 }, { wch: 40 }, ...Array(hdr.length - 3).fill({ wch: 13 })]);
  if (bsh) {
    const nF = used.length;
    bsh = bsh.map((o, i) => { if (!i) return o; const { D, f, R, ia, ie, s, b, x, A } = o, bcol = xlCol(nF + 1 + bused.findIndex(u => u.f === f)), vc = xlCol(fcol[f.provider]);
      const lk = (col, dc, val) => ({ t: 'n', f: `INDEX(${V}!${col}:${col},MATCH(${dc}${R},${V}!$A:$A,0))`, v: val, z: '0.0000' });
      return [groupLabel(D.g), labelOf(f.provider), xlDate(A), xlDate(b.d[ie]), xlDate(b.d[ia]), lk(bcol, 'E', b.b[ia]), lk(bcol, 'D', b.b[ie]), xlF(`G${R}/F${R}-1`, x[0] / 100, '0.00%'),
        s ? xlDate(f.d[s.ia]) : null, s ? lk(vc, 'I', f.v[s.ia]) : null, s ? xlDate(f.d[s.ie]) : null, s ? lk(vc, 'K', f.v[s.ie]) : null,
        s ? xlF(`L${R}/J${R}-1`, f.v[s.ie] / f.v[s.ia] - 1, '0.00%') : null, s ? xlF(`M${R}-H${R}`, (f.v[s.ie] / f.v[s.ia] - 1) - x[0] / 100, '0.00%') : null,
        ...(() => { const dd = b.d[ie] - A, ab = Math.pow(1 + x[0] / 100, 365.25 / dd) - 1, af = s ? Math.pow(f.v[s.ie] / f.v[s.ia], 365.25 / dd) - 1 : null;   // metinė – kaip svetainėje (fsDisp)
          return [xlF(`D${R}-C${R}`, dd, '0'), xlF(`(1+H${R})^(365.25/O${R})-1`, ab, '0.00%'), s ? xlF(`(1+M${R})^(365.25/O${R})-1`, af, '0.00%') : null, s ? xlF(`Q${R}-P${R}`, af - ab, '0.00%') : null]; })()]; });
  }
  if (bsh) add(bsh, SB, [{ wch: 22 }, { wch: 40 }, ...Array(16).fill({ wch: 13 })]);
  const d0 = Math.min(...calc.slice(1).map(r => r[5].v - 25569), ...bused.map(u => u.d0)), d1 = Math.max(...calc.slice(1).map(r => r[7].v - 25569));
  const days = [...new Set(used.flatMap(u => u.f.d.filter(d => d >= d0 && d <= d1)))].sort((a, b) => a - b), maps = used.map(u => new Map(u.f.d.map((d, i) => [d, u.f.v[i]])));
  const bmaps = bused.map(u => { const b = BENCH[u.f.name]; return new Map(b.d.map((d, i) => [d, b.b[i]])); });
  const days2 = [...new Set([...days, ...bused.flatMap(u => BENCH[u.f.name].d.filter(d => d >= d0 && d <= d1))])].sort((a, b) => a - b);
  const vals = [[L ? 'Data' : 'Date', ...used.map(u => labelOf(u.f.provider)), ...bused.map(u => `${labelOf(u.f.provider)} – ${L ? 'indeksas' : 'benchmark'}`)]];
  days2.forEach(d => vals.push([xlDate(d), ...maps.map(m => m.has(d) ? m.get(d) : null), ...bmaps.map(m => m.has(d) ? m.get(d) : null)]));
  add(vals, SV, [{ wch: 11 }, ...used.map(() => ({ wch: 14 }))]);
  return wb;
}
async function fsExport() {
  const btn = $('btnMxl'); btn.disabled = true;
  try { XLSX.writeFile(fsBook(DATA.groups), `${lang === 'lt' ? 'Kiekvienas_fondas' : 'Each_fund'}_${iso(LATEST)}.xlsx`); } catch (e) { console.warn(e); alert(T().xlsxFail); }
  btn.disabled = false;
}
/* visos keturios „Visos rinkos“ lentelės viename paveikslėlyje (2 × 2), kaip puslapyje (savininkas 2026-11-12).
   2026-11-19 (prezentacijoms 16:9): bendras pavadinimas ir laikotarpis viršuje, keturi vienodo pločio langai, lentelės per visą langą
   (vienodas pirmas stulpelis, vienodos eilutės ir antraštės), vienas šaltinio parašas apačioje. */
async function fourPng(o = { fs: 12, fw: '400', ff: 'Arial, Helvetica, sans-serif' }) {   // langeliai – Arial 12 px, plonas (savininkas 2026-11-19: kaip Excel / PowerPoint)
  const tbs = ['tRet', 'tRelM', 'tRank', 'tAnnM'].map(id => $(id)), cs0 = getComputedStyle(document.documentElement), cv = k => cs0.getPropertyValue(k).trim();
  const font = getComputedStyle(document.body).fontFamily, txt = n => n ? n.textContent.replace(/\s+/g, ' ').trim() : '';
  const BX = !!document.querySelector('.bxmk'), QW = BX ? 660 : 680, C0 = BX ? 190 : 124, RH = 19, HH = 28;
  const rb = $('hRet').querySelector('[data-rm][aria-pressed="true"]'), mo = $('mref').selectedOptions[0];
  const subs = [rb && rb.dataset.rm !== 'f' ? txt(rb) : '', mo ? txt(mo) : '', '', ''];
  const el = (tag, st, t) => { const e = document.createElement(tag); e.setAttribute('style', st); if (t != null) e.textContent = t; return e; };
  const wrap = el('div', `display:inline-block;padding:24px 28px 16px;background:${cv('--card') || '#fff'};font-family:${font};color:${cv('--text')}`);
  wrap.append(el('div', 'font-size:20px;font-weight:600;margin-bottom:2px;white-space:nowrap', txt($('hMarket'))),
    el('div', `font-size:13px;color:${cv('--text-2')};margin-bottom:14px;white-space:nowrap`, txt($('c_tRet'))));
  const grid = el('div', `display:grid;grid-template-columns:${QW}px ${QW}px;column-gap:44px;row-gap:14px;align-items:start`);
  tbs.forEach((t, k) => {
    const c = tblClone(t);
    c.style.width = QW + 'px'; c.style.tableLayout = 'fixed'; c.style.fontSize = (o.fs || 13) + 'px';
    c.querySelectorAll('th, td').forEach(x => { x.style.minWidth = x.style.maxWidth = ''; x.style.width = x.cellIndex === 0 && x.colSpan === 1 ? C0 + 'px' : ''; x.style.whiteSpace = 'nowrap'; x.style.overflow = 'hidden'; x.style.lineHeight = '1.1'; x.style.paddingTop = x.style.paddingBottom = '0'; });
    if (o.fw) c.querySelectorAll('tbody td').forEach(x => { if (x.cellIndex > 0) x.style.fontWeight = x.closest('tr.avg') ? '600' : o.fw; });
    if (o.ff) c.querySelectorAll('td').forEach(x => { x.style.fontFamily = o.ff; });
    c.querySelectorAll('td').forEach(x => { x.style.fontSize = (o.fs || 13) + 'px'; });
    c.querySelectorAll('th').forEach(x => { x.style.fontSize = '12px'; x.style.paddingBottom = '3px'; });
    c.querySelectorAll('.sw-top').forEach(x => { x.style.display = 'block'; x.style.height = '3px'; x.style.width = '24px'; x.style.borderRadius = '2px'; x.style.margin = '0 auto 3px'; });   // valdytojo spalva virš pavadinimo
    if (c.tHead) [...c.tHead.rows].forEach(r => r.style.height = HH + 'px');
    [...c.tBodies[0].rows].forEach(r => { if (!r.classList.contains('gap')) r.style.height = RH + 'px'; });
    const cell = el('div', '');
    const hd = el('div', 'font-size:14.5px;font-weight:600;white-space:nowrap;height:22px;margin-bottom:2px', chartTitle(t));
    if (subs[k]) hd.append(el('span', `font-size:12px;font-weight:400;color:${cv('--text-2')};margin-left:10px`, subs[k]));   // pvz. „kiekvienas – su kitų penkių mediana“ toje pačioje eilutėje
    cell.append(hd, c);
    grid.append(cell);
  });
  wrap.append(grid, el('div', `font-size:11.5px;color:${cv('--text-3')};margin-top:12px;white-space:nowrap`, pngStamp(tbs[0])));
  const host = el('div', 'position:absolute;left:-20000px;top:0'); host.append(wrap); document.body.append(host);
  const TW = Math.ceil(wrap.offsetWidth), TH = Math.ceil(wrap.offsetHeight); host.remove();
  wrap.style.width = TW + 'px'; wrap.style.height = TH + 'px'; wrap.style.boxSizing = 'border-box'; wrap.style.display = 'block';   // fonas per visą paveikslėlį
  return htmlPng(wrap, TW, TH);
}
/* bendras reitingas: visos grupės × laikotarpiai */
/* „Bendras reitingas“ + „Vieta pagal laikotarpį“ – viena kortelė (savininko patvirtinta struktūra 2026-10-16):
   „Visos grupės“ – kiek kartų kiekvienas valdytojas buvo 1-as ar 2-as; pasirinkus grupę – tos grupės vietos kiekvienu laikotarpiu */
addStrings({ ovG: 'Group:', ovGAll: 'All groups (summary)' }, { ovG: 'Grupė:', ovGAll: 'Visos grupės (suvestinė)' });
/* ---------- Matrica „Grupė → fondai pagal laikotarpius“ (savininkas 2026-12-03, Power BI variantas B): grupės eilutė – grupės fondų mediana
   (turtas – suma), paspaudus išsiskleidžia grupės fondai; stulpeliai – 1 mėn., Šie metai, 1 metai, 3 metai, kelias nuo metų pradžios, grynieji aktyvai.
   Fondai lyginami tik savo grupėje (peer grupės); tarpinių sumų pagal valdytoją nėra – jos sumaišytų skirtingos rizikos fondus. Grąža – nominali. ---------- */
addStrings({ pmxH: 'Every group and its funds over several periods', pmxSub: e => `Data until ${e} · return over the period (not annualised) · group row = median of the group’s funds, net assets = sum · click a group to show its funds · cell colour = distance from the group median in the same column`,
  pmxG: 'Group / fund', pmxPath: 'This year, path', pmxA: 'Net assets, € m', pmxMed: 'median', pmxN: n => `${n} funds`, pmxOpen: 'Show all', pmxClose: 'Hide all',
  pmxI: 'Return = end unit value ÷ start unit value − 1 (fees already deducted). Start value – last value on or before the period start. Group row – MEDIAN of the group’s funds; net assets – latest published, summed. Funds are compared only within their own group.' },
{ pmxH: 'Kiekviena grupė ir jos fondai per kelis laikotarpius', pmxSub: e => `Duomenys iki ${e} · grąža laikotarpyje (ne metinė) · grupės eilutė – grupės fondų mediana, grynieji aktyvai – suma · paspaudus grupę matyti jos fondai · langelio spalva – atstumas nuo grupės medianos tame stulpelyje`,
  pmxG: 'Grupė / fondas', pmxPath: 'Šiemet, kelias', pmxA: 'Grynieji aktyvai, mln. €', pmxMed: 'mediana', pmxN: n => `${n} fond.`, pmxOpen: 'Išskleisti visas', pmxClose: 'Suskleisti visas',
  pmxI: 'Grąža = pabaigos vieneto vertė ÷ pradžios vieneto vertė − 1 (mokesčiai jau atskaityti). Pradžios vertė – paskutinė vertė laikotarpio pradžios dieną arba prieš ją. Grupės eilutė – grupės fondų MEDIAN; grynieji aktyvai – naujausi paskelbti, sudėti. Fondai lyginami tik savo grupėje.' });
addStrings3({ pmxH: 'Katra grupa un tās plāni vairākos periodos', pmxSub: e => `Dati līdz ${e} · ienesīgums periodā (nevis gada) · grupas rinda = grupas plānu mediāna, neto aktīvi = summa · noklikšķiniet uz grupas, lai redzētu tās plānus · šūnas krāsa = attālums no grupas mediānas tajā pašā kolonnā`, pmxI: 'Ienesīgums = daļas vērtība perioda beigās ÷ daļas vērtība sākumā − 1 (komisijas jau atskaitītas). Grupas rinda – grupas plānu MEDIAN; neto aktīvi – jaunākie publicētie, summēti. Plāni tiek salīdzināti tikai savā grupā.', pmxG: 'Grupa / plāns', pmxPath: 'Šogad, ceļš', pmxA: 'Neto aktīvi, milj. €', pmxMed: 'mediāna', pmxN: n => `${n} plāni`, pmxOpen: 'Izvērst visas', pmxClose: 'Sakļaut visas' },
  { pmxH: 'Iga grupp ja selle fondid mitmel perioodil', pmxSub: e => `Andmed kuni ${e} · tootlus perioodil (mitte aastane) · grupi rida = grupi fondide mediaan, puhasvara = summa · klõpsake grupil, et näha selle fonde · lahtri värv = kaugus grupi mediaanist samas veerus`, pmxI: 'Tootlus = osakuväärtus perioodi lõpus ÷ osakuväärtus alguses − 1 (tasud juba maha arvatud). Grupi rida – grupi fondide MEDIAN; puhasvara – viimane avaldatud, summeeritud. Fonde võrreldakse ainult oma grupis.', pmxG: 'Grupp / fond', pmxPath: 'Sel aastal, teekond', pmxA: 'Puhasvara, mln €', pmxMed: 'mediaan', pmxN: n => `${n} fondi`, pmxOpen: 'Ava kõik', pmxClose: 'Sulge kõik' });
const PMX_PER = ['1m', 'ytd', '1y', '3y'];
let PMX_OPEN = null;                                     // išskleistos grupės (Set); null – pirmą kartą: pasirinkta grupė arba pirmoji
function pmxData() {
  return DATA.groups.filter(g => g.id !== 'zz').map(g => {
    const R = PMX_PER.map(p => rangeAt(g, p));
    const fs = g.funds.map(f => {
      if (isStale(f, R[0].overallLast)) return null;
      const r = R.map(rng => { const s = seriesOf(f, rng.anchor, rng.end); return s && f.d[s.ia] <= rng.anchor + 7 ? { v: (f.v[s.ie] / f.v[s.ia] - 1) * 100, ia: s.ia, ie: s.ie, a: rng.anchor, e: rng.end } : null; });
      const y = r[1], path = y ? f.v.slice(y.ia, y.ie + 1).map(x => x / f.v[y.ia]) : [];
      return { f, r, path, a: f.assets > 0 ? f.assets : (f._a > 0 ? f._a : null) };
    }).filter(Boolean);
    const med = PMX_PER.map((p, i) => medianOf(fs.map(x => x.r[i] ? x.r[i].v : null)));
    const n = Math.min(...fs.filter(x => x.path.length).map(x => x.path.length)), mpath = isFinite(n) ? Array.from({ length: n }, (_, i) => medianOf(fs.map(x => x.path[i] ?? null))) : [];
    const A = fs.some(x => x.a) ? fs.reduce((s, x) => s + (x.a || 0), 0) : null;
    return { g, R, fs: fs.sort((a, b) => (b.r[1] ? b.r[1].v : -1e9) - (a.r[1] ? a.r[1].v : -1e9)), med, mpath, A };
  });
}
function pmxSpark(a, col, w = 120, h = 22) {
  if (a.length < 2) return '';
  const st = Math.max(1, Math.floor(a.length / 80)), b = a.filter((_, i) => i % st === 0 || i === a.length - 1), mn = Math.min(...b), mx = Math.max(...b);
  const p = b.map((v, i) => (i / (b.length - 1) * w).toFixed(1) + ',' + (h - 2 - (v - mn) / ((mx - mn) || 1) * (h - 4)).toFixed(1)).join(' ');
  return `<svg class="pmxs" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><polyline points="${p}" fill="none" stroke="${col}" stroke-width="1.5"/></svg>`;
}
function renderPmx() {
  let box = $('pmxBox');
  if (!box) { const n = $('nMarket'); if (!n) return; box = document.createElement('div'); box.id = 'pmxBox'; box.className = 'pmx card'; n.before(box);
    box.addEventListener('click', e => { const t = e.target.closest('[data-pg]'); const all = e.target.closest('[data-pa]');
      if (all) { PMX_OPEN = all.dataset.pa === '1' ? new Set(DATA.groups.map(g => g.id)) : new Set(); renderPmx(); return; }
      if (!t) return; const id = t.dataset.pg; PMX_OPEN.has(id) ? PMX_OPEN.delete(id) : PMX_OPEN.add(id); renderPmx(); });
    box.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('[data-pg]')) { e.preventDefault(); e.target.closest('[data-pg]').click(); } }); }
  const Ds = pmxData(); if (!Ds.length) { box.innerHTML = ''; return; }
  if (!PMX_OPEN) PMX_OPEN = new Set([DATA.groups.some(g => g.id === P.group) ? P.group : Ds[0].g.id]);
  const hasA = Ds.some(D => D.A), maxA = Math.max(1, ...Ds.flatMap(D => D.fs.map(x => x.a || 0))), maxG = Math.max(1, ...Ds.map(D => D.A || 0));
  const end = Math.max(...Ds.map(D => D.R[0].end)), pc2 = v => v === null || v === undefined ? '–' : num(v, 2) + pctSfx();
  const caps = Ds[0].R.map(r => Math.max(0.5, 3 * Math.sqrt(Math.max(1 / 52, (r.end - r.anchor) / 365.25))));
  const aCell = (a, mx, col, bold) => !hasA ? '' : `<td class="pmxa">${a ? `<span class="pmxb" style="width:${(a / mx * 110).toFixed(1)}px;background:${col}"></span>${bold ? '<b>' : ''}${num(a / 1e6, 1)}${bold ? '</b>' : ''}` : '–'}</td>`;
  const head = `<thead><tr><th>${T().pmxG}</th>${PMX_PER.map(p => `<th>${hEsc(periodLabel(p))}</th>`).join('')}<th class="pmxp">${T().pmxPath}</th>${hasA ? `<th class="pmxa">${T().pmxA}</th>` : ''}</tr></thead>`;
  const body = Ds.map(D => { const op = PMX_OPEN.has(D.g.id);
    let h = `<tr class="pmxg${op ? ' op' : ''}" data-pg="${hEsc(D.g.id)}" tabindex="0" aria-expanded="${op}"><td><span class="pmxt">${op ? '▾' : '▸'}</span> ${hEsc(groupLabel(D.g))} <small>${T().pmxN(D.fs.length)} · ${T().pmxMed}</small></td>${D.med.map(v => `<td>${pc2(v)}</td>`).join('')}<td class="pmxp">${pmxSpark(D.mpath, 'var(--text-2)')}</td>${aCell(D.A, maxG * 1.02, 'color-mix(in srgb, var(--text-3) 55%, transparent)', true)}</tr>`;
    if (op) h += D.fs.map(x => `<tr class="pmxf"><td title="${hEsc(x.f.name)}"><span class="sw" style="background:${mgrColor(x.f.provider)}"></span>${hEsc(fsShort(x.f.name))}</td>${x.r.map((r, i) => !r ? '<td class="na">–</td>' : `<td style="background:${D.med[i] === null ? 'transparent' : heatColor((r.v - D.med[i]) / caps[i] * 6)}" title="${hEsc(T().fsDvT(num(r.v - D.med[i], 2), num(caps[i], 1)))}">${pc2(r.v)}</td>`).join('')}<td class="pmxp">${pmxSpark(x.path, mgrColor(x.f.provider))}</td>${aCell(x.a, maxA, `color-mix(in srgb, ${mgrColor(x.f.provider)} 55%, transparent)`)}</tr>`).join('');
    return h; }).join('');
  box.innerHTML = `<div class="group-h"><span id="hPmx">${T().pmxH}</span> <span class="info" title="${hEsc(T().pmxI)}" aria-hidden="true">i</span>`
    + ` <span class="seg sm" role="group"><button type="button" data-pa="1">${T().pmxOpen}</button><button type="button" data-pa="0">${T().pmxClose}</button></span></div>`
    + `<div class="cap" id="c_tPmx">${hEsc(T().pmxSub(iso(end)))}</div><div class="scroll"><table class="mx pmxt0" id="tPmx">${head}<tbody>${body}</tbody></table></div>`;
  XLB.set('tPmx', async () => ({ sheets: XLSX_SHIM.toXL(pmxBook(Ds)) }));
}
function pmxBook(Ds) {                                   // Excel įrodymų failas: Skaičiavimai (mėlynos vieneto vertės → grąžos formulės) → Lentelė (MEDIAN, SUM, nuorodos)
  const L = lang === 'lt', wb = XLSX.utils.book_new(), add = (rows, name, w) => { const ws = XLSX.utils.aoa_to_sheet(rows); ws['!cols'] = w; XLSX.utils.book_append_sheet(wb, ws, name.slice(0, 31)); };
  const SC = L ? 'Skaičiavimai' : 'Calculations', C = `'${SC}'`, pl = PMX_PER.map(p => periodLabel(p));
  const hdr = [L ? 'Grupė' : 'Group', L ? 'Fondas' : 'Fund'];
  pl.forEach(p => hdr.push(`${p}: ${L ? 'pradžios data' : 'start date'}`, `${p}: ${L ? 'pradžios vieneto vertė, €' : 'start unit value, €'}`, `${p}: ${L ? 'pabaigos data' : 'end date'}`, `${p}: ${L ? 'pabaigos vieneto vertė, €' : 'end unit value, €'}`, `${p}: ${L ? 'grąža' : 'return'}`));
  hdr.push(L ? 'Grynieji aktyvai, €' : 'Net assets, €');
  const calc = [hdr], at = new Map();
  Ds.forEach(D => D.fs.forEach(x => { const R = calc.length + 1, row = [groupLabel(D.g), x.f.name];
    x.r.forEach((r, i) => { if (!r) { row.push(null, null, null, null, null); return; } const c0 = 2 + i * 5;
      row.push(xlDate(x.f.d[r.ia]), { t: 'n', v: x.f.v[r.ia], z: '0.0000' }, xlDate(x.f.d[r.ie]), { t: 'n', v: x.f.v[r.ie], z: '0.0000' }, xlF(`${xlCol(c0 + 3)}${R}/${xlCol(c0 + 1)}${R}-1`, r.v / 100, '0.00%')); });
    row.push(x.a || null); calc.push(row); at.set(x, R); }));
  const tb = [[T().pmxH], [T().pmxSub(iso(Math.max(...Ds.map(D => D.R[0].end))))], [], [T().pmxG, ...pl, T().pmxA]];
  Ds.forEach(D => { const rs = D.fs.map(x => at.get(x)), r0 = Math.min(...rs), r1 = Math.max(...rs);
    tb.push([groupLabel(D.g) + ' – ' + T().pmxMed, ...PMX_PER.map((p, i) => { const c = xlCol(2 + i * 5 + 4); return xlF(`MEDIAN(${C}!${c}${r0}:${c}${r1})`, D.med[i] === null ? null : D.med[i] / 100, '0.00%'); }),
      xlF(`SUM(${C}!${xlCol(2 + PMX_PER.length * 5)}${r0}:${xlCol(2 + PMX_PER.length * 5)}${r1})/1000000`, (D.A || 0) / 1e6, '#,##0.0')]);
    D.fs.forEach(x => { const R = at.get(x); tb.push(['   ' + x.f.name, ...x.r.map((r, i) => r ? xlF(`${C}!${xlCol(2 + i * 5 + 4)}${R}`, r.v / 100, '0.00%') : '–'), x.a ? xlF(`${C}!${xlCol(2 + PMX_PER.length * 5)}${R}/1000000`, x.a / 1e6, '#,##0.0') : '–']); }); });
  add(tb, L ? 'Lentelė' : 'Table', [{ wch: 46 }, ...pl.map(() => ({ wch: 12 })), { wch: 16 }]);
  add(calc, SC, [{ wch: 24 }, { wch: 46 }, ...Array(PMX_PER.length * 5 + 1).fill({ wch: 13 })]);
  add([[L ? 'Metodika ir šaltiniai' : 'Methodology and sources'], [], [L ? 'Skaičiavimas' : 'Calculation', T().pmxI],
    [L ? 'Kaip patikrinti' : 'How to check', L ? 'Lape „Skaičiavimai“ mėlynos – valdytojų paskelbtos vieneto vertės ir datos (svetainės duomenys), juodos – formulės. Lape „Lentelė“ – nuorodos į „Skaičiavimai“, MEDIAN ir SUM.' : 'Sheet “Calculations”: blue – unit values and dates published by the managers (site data), black – formulas. Sheet “Table”: references to “Calculations”, MEDIAN and SUM.'],
    [L ? 'Duomenys iki' : 'Data until', iso(LATEST)], [L ? 'Atsisiųsta' : 'Downloaded', DATA.generated]], L ? 'Metodika' : 'Methodology', [{ wch: 16 }, { wch: 110 }]);
  return wb;
}
function renderOverall() { try { renderPmx(); } catch (e) { console.error(e); } renderOverall0(); }
function renderOverall0() {
  let gsel = $('ovG');
  if (!gsel) { const l = document.createElement('label'); l.className = 'field'; l.innerHTML = '<span id="ovGL"></span> <select id="ovG"></select>'; $('lblOvP').before(l); gsel = $('ovG');
    gsel.addEventListener('change', () => { P.ovG = gsel.value; renderOverall(); }); }
  $('ovGL').textContent = T().ovG;
  gsel.innerHTML = `<option value="all">${T().ovGAll}</option>` + DATA.groups.map(g => `<option value="${g.id}">${groupLabel(g)}</option>`).join('');
  gsel.value = P.ovG && byId(P.ovG) ? P.ovG : 'all';
  const one = gsel.value !== 'all';
  ['lblOvP', 'ovPers', 'ovPreset', 'ovCommon'].forEach(id => { const e = $(id); if (e) e.hidden = one; });
  $('hOv').innerHTML = T().hOv;
  if (one) { const g = byId(gsel.value); renderRanksByPeriod([g], false, 'tOv'); $('nOv').textContent = ''; return; }
  $('lblOvP').textContent = T().ovPick;
  $('ovPers').querySelectorAll('button').forEach(b => { b.textContent = T().periods[b.dataset.p]; b.setAttribute('aria-pressed', P.ovP.has(b.dataset.p)); });
  const isSet = ids => ids.length === P.ovP.size && ids.every(x => P.ovP.has(x));
  $('ovPreset').querySelectorAll('button').forEach(b => { b.textContent = T()[b.dataset.k]; b.setAttribute('aria-pressed', isSet(OV_PRESETS[b.dataset.k])); });
  let cseg = $('ovCommon');   // jungiklis „tik bendri palyginimai“ – kur dalyvauja visi valdytojai (auditas #5)
  if (!cseg) {
    cseg = document.createElement('div'); cseg.className = 'seg'; cseg.id = 'ovCommon'; cseg.setAttribute('role', 'group');
    cseg.innerHTML = '<button type="button" data-v="0"></button><button type="button" data-v="1"></button>';
    $('ovPreset').after(cseg);
    cseg.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; P.ovCommon = b.dataset.v === '1'; renderOverall(); });
  }
  cseg.querySelectorAll('button').forEach(b => { b.textContent = b.dataset.v === '1' ? T().ovCommonOn : T().ovCommonOff; b.setAttribute('aria-pressed', String(!!P.ovCommon === (b.dataset.v === '1'))); });
  const pers = PERIOD_IDS.filter(p => P.ovP.has(p)), st = {}, perTxt = pers.map(p => T().periods[p]).join(', ');
  setCap('tOv', T().capOv(perTxt, iso(LATEST)));
  $('nOv').textContent = T().nOv(perTxt, DATA.groups.length) + ' ' + T().ovCommonNote;
  DATA.providers.forEach(p => { st[p.id] = { cmp: 0, first: 0, top2: 0, rs: 0 }; });
  DATA.groups.forEach(g => pers.forEach(per => {
    const rng = rangeAt(g, per), vals = DATA.providers.map(p => ({ key: p.id, v: retOf(g, p.id, rng) })), { map, n } = rankOf(vals);
    const all = MK_ON || IS3 ? marketProvs().filter(p => g.funds.some(f => f.provider === p.id)).length : DATA.providers.length;   // LV/EE, III pakopa – visi tos grupės valdytojai / fondai   // LV/EE – visi tos grupės valdytojai
    if (n < 3 || (P.ovCommon && n < all)) return;
    map.forEach((rank, id) => { const s = st[id]; s.cmp++; s.rs += rank; if (rank === 1) s.first++; if (rank <= 2) s.top2++; });
  }));
  const list = DATA.providers.filter(p => st[p.id].cmp).map(p => ({ id: p.id, ...st[p.id], avg: st[p.id].rs / st[p.id].cmp })).sort((a, b) => a.avg - b.avg);
  const bst = (k, dir) => Math.max(...list.map(x => dir * x[k]));
  const mark = (v, k, dir, txt) => `<td class="${dir * v === bst(k, dir) ? 'best' : ''}">${txt}</td>`;
  const bFirst = Math.max(...list.map(x => x.first / x.cmp)), bTop2 = Math.max(...list.map(x => x.top2 / x.cmp)), bAvg = Math.min(...list.map(x => x.avg));
  $('tOv').innerHTML = `<thead><tr>${th(T().thRank, 'overall')}<th style="text-align:left">${T().thFund}</th><th>${T().thCmp}</th><th>${T().thFirst}</th><th>${T().thFirstPct}</th><th>${T().thTop2}</th><th>${T().thAvgRank}</th></tr></thead><tbody>`
    + list.map((x, i) => `<tr><td class="n">${i + 1}</td><td class="name"><span class="sw" style="background:${colorOf(x.id)}"></span>${labelOf(x.id)}</td><td>${x.cmp}</td><td>${x.first}</td><td class="${x.first / x.cmp === bFirst ? 'best' : ''}">${num(x.first / x.cmp * 100, 2)}${pctSfx()}</td><td class="${x.top2 / x.cmp === bTop2 ? 'best' : ''}">${num(x.top2 / x.cmp * 100, 2)}${pctSfx()}</td><td class="${x.avg === bAvg ? 'best' : ''}">${num(x.avg, 2)}</td></tr>`).join('') + '</tbody>';
}

/* ---------- Didžioji kortelė „Visa rinka“ viršuje (savininkas 2026-12-01: analitiniai puslapiai kaip OECD kortelė – teiginys su atsakymu, didelis skaičius,
   taškų juosta su patarimais, grupės jungiklis kortelėje). Vienos grupės kiekvienas fondas – taškas valdytojo spalva; lyginama tik grupės viduje.
   Grąža – ta pati kaip lentelėje „Grąža“ (rangeFor, seriesOf, pasirinktas laikotarpis); Excel – lentelės „Grąža“ įrodymų failas. ---------- */
const PRH = { g: null };
const PRHT = {
  lt: { c: { LT: 'Lietuva', LV: 'Latvija', EE: 'Estija' }, pl: p => `${p} pakopa`, ey: 'Grąža grupėje',
    t: (per, d, g, m, v, np, n, fd) => `${per} grupėje „${g}“ daugiausia uždirbo ${m}${fd ? ' fondas' : ''}: ${v}. ${np === n ? `Pliuse – visi ${n} ${n % 10 === 0 || (n % 100 > 9 && n % 100 < 21) ? 'fondų' : n % 10 === 1 ? 'fondas' : 'fondai'}` : `Pliuse – ${np} iš ${n} ${n % 10 === 1 && n % 100 !== 11 ? 'fondo' : 'fondų'}`}.`, to: d => `iki ${d}`,
    b: n => `geriausias iš ${n}`, med: 'mediana', st: ['Geriausias', 'Silpniausias', 'Skirtumas', 'Grupės mediana', 'Pliuse'],
    say: n => `Kiekvienas taškas – grupės fondas (${n}), spalva – valdytojas. Užveskite pelę ant taško. Grupę keiskite viršuje, laikotarpį – puslapio juostoje.`,
    info: 'Grąža – iš fondų vieneto verčių, jau po valdymo mokesčių, pasirinktu laikotarpiu (ilgesni nei metai – bendra, ne metinė; metinė – lentelėje „Vidutinė metinė grąža“). Lyginama tik tos pačios grupės fondai. Fondai, ilgiau nei 5 d. neatnaujinę vieneto vertės, neįtraukiami. Šaltiniai: LT – valdytojų skelbiamos vieneto vertės; LV – manapensija.lv; EE – pensionikeskus.ee (neapdoroti duomenys – „Įrankiai“ › „Duomenys“). Excel – lentelės „Grąža“ failas: kiekviena grąža – formulė iš pradžios ir pabaigos vieneto verčių.' },
  en: { c: { LT: 'Lithuania', LV: 'Latvia', EE: 'Estonia' }, pl: p => `pillar ${p}`, ey: 'Return in group',
    t: (per, d, g, m, v, np, n, fd) => `${per} ${fd ? `the ${m} fund` : m} earned the most in group “${g}”: ${v}. ${np === n ? `All ${n} funds are positive` : `${np} of ${n} funds are positive`}.`, to: d => `to ${d}`,
    b: n => `best of ${n}`, med: 'median', st: ['Best', 'Weakest', 'Gap', 'Group median', 'Positive'],
    say: n => `Each dot is a fund in the group (${n}), colour = manager. Hover over a dot. Change the group above and the period in the page bar.`,
    info: 'Returns from fund unit values, already net of management fees, over the selected period (longer than a year – cumulative, not annualised; annualised – “Average annual return” table). Only funds of the same group are compared. Funds whose unit value is more than 5 days old are excluded. Sources: LT – managers’ published unit values; LV – manapensija.lv; EE – pensionikeskus.ee (raw data – “Tools” › “Data”). Excel – the “Return” table file: every return is a formula from start and end unit values.' },
  lv: { c: { LT: 'Lietuva', LV: 'Latvija', EE: 'Igaunija' }, pl: p => `${p} līmenis`, ey: 'Ienesīgums grupā',
    t: (per, d, g, m, v, np, n, fd) => `${per} grupā “${g}” visvairāk nopelnīja ${m}${fd ? ' fonds' : ''}: ${v}. ${np === n ? `Plusā visi ${n} fondi` : `Plusā ${np} no ${n} fondiem`}.`, to: d => `līdz ${d}`,
    b: n => `labākais no ${n}`, med: 'mediāna', st: ['Labākais', 'Vājākais', 'Starpība', 'Grupas mediāna', 'Plusā'],
    say: n => `Katrs punkts – grupas fonds (${n}), krāsa – pārvaldītājs. Novietojiet peli uz punkta. Grupu mainiet augšā, periodu – lapas joslā.`,
    info: 'Ienesīgums – no fondu daļas vērtībām, jau pēc pārvaldīšanas komisijām, izvēlētajā periodā (ilgāk par gadu – kopējais, ne gada). Salīdzināti tikai vienas grupas fondi. Fondi, kuru daļas vērtība nav atjaunota ilgāk par 5 dienām, netiek iekļauti. Avoti: LT – pārvaldītāju daļas vērtības; LV – manapensija.lv; EE – pensionikeskus.ee. Excel – tabulas “Ienesīgums” fails ar formulām.' },
  et: { c: { LT: 'Leedu', LV: 'Läti', EE: 'Eesti' }, pl: p => `${p} sammas`, ey: 'Tootlus grupis',
    t: (per, d, g, m, v, np, n, fd) => `${per} teenis grupis „${g}“ enim ${m}${fd ? ' fond' : ''}: ${v}. ${np === n ? `Plussis on kõik ${n} fondi` : `Plussis on ${np} fondi ${n}-st`}.`, to: d => `kuni ${d}`,
    b: n => `parim ${n}-st`, med: 'mediaan', st: ['Parim', 'Nõrgim', 'Vahe', 'Grupi mediaan', 'Plussis'],
    say: n => `Iga punkt – grupi fond (${n}), värv – fondivalitseja. Liigutage hiir punktile. Gruppi muutke üleval, perioodi – lehe ribal.`,
    info: 'Tootlus – fondide osakuväärtustest, juba pärast valitsemistasusid, valitud perioodil (üle aasta – kogutootlus, mitte aastane). Võrreldakse ainult sama grupi fonde. Fondid, mille osakuväärtus on üle 5 päeva vana, jäetakse välja. Allikad: LT – fondivalitsejate osakuväärtused; LV – manapensija.lv; EE – pensionikeskus.ee. Excel – tabeli „Tootlus“ fail valemitega.' } };
function prHero() {
  const host = $('pcCards'); if (!host) return;
  const H = PRHT[ulang] || PRHT[lang] || PRHT.en, gs = [];
  DATA.groups.forEach(g => { if (g.id === 'zz') return; const rng = rangeFor(g), it = [];
    g.funds.forEach(f => { if (isStale(f, rng.overallLast)) return; const s = seriesOf(f, rng.anchor, rng.end); if (s && s.ret != null && isFinite(s.ret)) it.push({ f, p: f.provider, r: s.ret }); });
    if (it.length >= 2) { it.sort((a, b) => b.r - a.r); gs.push({ g, it, end: rng.end }); } });
  const old = document.getElementById('hb_pr'); if (!gs.length) { if (old) old.remove(); return; }
  let x = gs.find(y => y.g.id === PRH.g) || gs.find(y => y.g.id === P.group) || gs.slice().sort((a, b) => b.it.length - a.it.length)[0]; PRH.g = x.g.id;
  const it = x.it, a = it[0], z = it[it.length - 1], n = it.length, np = it.filter(y => y.r > 0).length, md = medianOf(it.map(y => y.r));
  const seb = it.find(y => /^seb/i.test(labelOf(y.p)) && y !== a), sh = y => { const l = labelOf(y.p); return l.length > 24 ? l.slice(0, 22).trim() + '…' : l; }, lab = y => `${sh(y)} ${fmtP(y.r)}`;
  const pts = it.map(y => ({ v: y.r, col: colorOf(y.p), cls: y === a ? 'b me' : (y === z || y === seb) ? 'b' : 'f', lab: lab(y), tip: `${labelOf(y.p)} · ${y.f.name || groupLabel(x.g)}: ${fmtP(y.r)}` }));
  const c = PX ? PX.c : 'LT', pl = PX ? PX.pl : IS3 ? 'III' : 'II', gl = groupLabel(x.g), per = periodText();
  heroMount(host, { id: 'pr', ey: `${H.c[c] || c} · ${H.pl(pl)} · ${H.ey} · ${H.to(dLong3(iso(x.end)))}`, title: H.t(perAdv(P.period, P.from, P.to), iso(x.end), gl, labelOf(a.p), fmtP(a.r), np, n, !IS3 && !PX), big: a.r, dec: 2, sgn: 1, unit: '%', badge: H.b(n),
    say: H.say(n), strip: { pts, med: md != null ? [md, `${H.med} ${fmtP(md)}`] : null, fmt: v => fmtP(v, 1) },
    stats: [[`${H.st[0]} · ${labelOf(a.p)}`, fmtP(a.r)], [`${H.st[1]} · ${labelOf(z.p)}`, fmtP(z.r)], [H.st[2], `${num(a.r - z.r, 2)} ${pcT('pp')}`], [H.st[3], md != null ? fmtP(md) : '–'], [H.st[4], `${np} / ${n}`]],
    segs: gs.length > 1 ? [['g', gs.map(y => [y.g.id, groupLabel(y.g)]), x.g.id]] : [],
    on: (k, v) => { PRH.g = v; prHero(); }, info: H.info, xl: async () => { const tb = $('tRet'); if (tb) await tableBook(tb); } }, 'before');
}
/* ---------- Edge kortelės „Visa rinka“ viršuje (savininkas 2026-11-11: analitiniuose puslapiuose – 3–4 klausimų kortelės virš lentelių).
   Visi skaičiai – to paties pasirinkto laikotarpio grąžos, kaip lentelėje „Grąža“ (rangeFor, seriesOf); lyginama tik grupės viduje.
   ⤓ Excel – lentelės „Grąža“ įrodymų failas (vieneto vertės → formulės). ---------- */
const PC = {
  q: { lt: ['Kas dažniausiai pirmauja grupėse?', 'Kiek fondų uždirbo per laikotarpį?', 'Kurioje grupėje skirtumas didžiausias?', 'Kurioje grupėje fondams sekėsi geriausiai?'],
    en: ['Who leads in the most groups?', 'How many funds made money over the period?', 'Which group has the widest gap?', 'In which group did funds do best?'],
    lv: ['Kurš visbiežāk ir līderis grupās?', 'Cik fondu nopelnīja periodā?', 'Kurā grupā atšķirība ir vislielākā?', 'Kurā grupā fondiem veicās vislabāk?'],
    et: ['Kes juhib kõige rohkemates rühmades?', 'Mitu fondi teenis perioodil tulu?', 'Millises rühmas on vahe suurim?', 'Millises rühmas läks fondidel kõige paremini?'] },
  ey: { lt: 'Grąža', en: 'Return', lv: 'Ienesīgums', et: 'Tootlus' },
  qs: { lt: [(p, m, k, n) => `${p} ${m} pirmauja ${k} iš ${n} ${n % 10 === 1 && n % 100 !== 11 ? 'grupės' : 'grupių'}`, (p, a, n) => `${p} uždirbo ${a} iš ${n} ${n % 10 === 1 && n % 100 !== 11 ? 'fondo' : 'fondų'}`, (p, g, d) => `${p} didžiausias skirtumas – grupėje „${g}“: ${d}`, (p, g, v) => `${p} geriausiai sekėsi grupei „${g}“: mediana ${v}`],
    en: [(p, m, k, n) => `${p} ${m} led in ${k} of ${n} groups`, (p, a, n) => `${p} ${a} of ${n} funds made money`, (p, g, d) => `${p} the widest gap was in group “${g}”: ${d}`, (p, g, v) => `${p} group “${g}” did best: median ${v}`],
    lv: [(p, m, k, n) => `${p} ${m} ir līderis ${k} no ${n} grupām`, (p, a, n) => `${p} nopelnīja ${a} no ${n} fondiem`, (p, g, d) => `${p} lielākā starpība – grupā “${g}”: ${d}`, (p, g, v) => `${p} vislabāk veicās grupai “${g}”: mediāna ${v}`],
    et: [(p, m, k, n) => `${p} juhib ${m} ${k} rühmas ${n}-st`, (p, a, n) => `${p} teenis tulu ${a} fondi ${n}-st`, (p, g, d) => `${p} oli suurim vahe rühmas „${g}“: ${d}`, (p, g, v) => `${p} läks kõige paremini rühmal „${g}“: mediaan ${v}`] },
  lead: { lt: (k, n) => `pirmauja ${k} iš ${n} grupių`, en: (k, n) => `leads in ${k} of ${n} groups`, lv: (k, n) => `līderis ${k} no ${n} grupām`, et: (k, n) => `juhib ${k} rühmas ${n}-st` },
  tie: { lt: (k, n) => `lygiosios: kiekvienas pirmauja ${k} iš ${n} grupių`, en: (k, n) => `a tie: each leads in ${k} of ${n} groups`, lv: (k, n) => `neizšķirts: katrs ir līderis ${k} no ${n} grupām`, et: (k, n) => `viik: igaüks juhib ${k} rühmas ${n}-st` },
  gr: { lt: 'gr.', en: 'gr.', lv: 'gr.', et: 'r.' },
  of: { lt: 'iš', en: 'of', lv: 'no', et: '/' },
  pos: { lt: 'fondų grąža teigiama', en: 'funds with a positive return', lv: 'fondu ar pozitīvu ienesīgumu', et: 'fondil on positiivne tootlus' },
  up: { lt: 'Pliuse', en: 'Positive', lv: 'Plusā', et: 'Plussis' }, dn: { lt: 'Minuse', en: 'Negative', lv: 'Mīnusā', et: 'Miinuses' },
  pp: { lt: 'p. p.', en: 'pp', lv: 'p. p.', et: 'p.p.' },
  vs: { lt: (a, b) => `${a} prieš ${b}`, en: (a, b) => `${a} vs ${b}`, lv: (a, b) => `${a} pret ${b}`, et: (a, b) => `${a} vs ${b}` },
  med: { lt: 'grupės fondų grąžos mediana', en: 'median fund return in the group', lv: 'grupas fondu ienesīguma mediāna', et: 'rühma fondide tootluse mediaan' },
  i: { lt: ['Kiekvienoje grupėje lyderis – fondas su didžiausia grąža per pasirinktą laikotarpį; skaičiuojama, kiek grupių kiekvienas valdytojas pirmauja. Fondai, ilgiau nei 5 d. neatnaujinę duomenų, neįtraukiami. Excel – lentelės „Grąža“ failas su formulėmis.',
      'Fondų, kurių grąža per pasirinktą laikotarpį didesnė už nulį, skaičius iš visų grupių fondų. Grąža – iš vieneto verčių, jau po valdymo mokesčių.',
      'Skirtumas = geriausio ir blogiausio grupės fondo grąža, procentiniais punktais, tuo pačiu laikotarpiu.',
      'Kiekvienos grupės fondų grąžų mediana (vidurinė reikšmė, nesvertinė). Grupės turi skirtingą riziką, todėl tai ne fondų palyginimas tarp grupių, o kaip sekėsi rinkos daliai.'],
    en: ['In each group the leader is the fund with the highest return over the selected period; the card counts how many groups each manager leads. Funds not updated for more than 5 days are excluded. Excel – the “Return” table file with formulas.',
      'Number of funds whose return over the selected period is above zero, out of all funds in the groups. Returns come from unit values, already net of management fees.',
      'Gap = return of the best minus the worst fund in the group, in percentage points, over the same period.',
      'Median return of the funds in each group (the middle value, unweighted). Groups carry different risk, so this is not a comparison of funds across groups but how each part of the market did.'] },
};
const pcT = k => PC[k][ulang] || PC[k].en;
function pcRender() {
  const el = $('pcCards'); if (!el) return;
  try { prHero(); } catch (e) { console.warn(e); }
  try {
    const gs = [];
    DATA.groups.forEach(g => { if (g.id === 'zz') return; const rng = rangeFor(g), it = [];   // zz – „Per trumpa istorija“ (EE), ne grupė
      g.funds.forEach(f => { if (isStale(f, rng.overallLast)) return; const s = seriesOf(f, rng.anchor, rng.end); if (s && s.ret != null && isFinite(s.ret)) it.push({ p: f.provider, r: s.ret, g }); });
      if (it.length) { it.sort((a, b) => b.r - a.r); gs.push({ g, it }); } });
    if (!gs.length) { el.innerHTML = ''; return; }
    const per = periodText(), out = [], ey = pcT('ey'), Q = pcT('q'), QS0 = pcT('qs'), PA = perAdv(P.period, P.from, P.to), QS = QS0.map(f => (...a) => f(PA, ...a)), I = pcT('i'), pp = pcT('pp'), multi = gs.filter(x => x.it.length >= 2);
    const P1 = v => fmtP(v, 1), col = v => v >= 0 ? 'var(--dpos)' : 'var(--dneg)';
    const PB = ['1m', 'ytd', '1y', '3y', '5y'].filter(id => $('periods').querySelector(`button[data-id="${id}"]`));
    const more = `<span class="lbl">${hEsc(T().period || '')}:</span>` + PB.map(id => `<button type="button" class="btn" data-ecclick='#periods button[data-id="${id}"]' aria-pressed="${P.period === id}">${hEsc(T().periods[id])}</button>`).join('');
    if ((!IS3 || (PX && PX.pl === 'II')) && multi.length >= 2) {   // LV/EE: grupėje keli valdytojo fondai – skaičiuojama pagal valdytoją
      const cnt = {}, pc = {}; multi.forEach(x => { const n = labelOf(x.it[0].p); cnt[n] = (cnt[n] || 0) + 1; pc[n] = pc[n] || x.it[0].p; });
      const rk = Object.entries(cnt).sort((a, b) => b[1] - a[1]);
      out.push(ecCard({ k: 'pc0', more, sz: 'l', img: 'sec2-results.jpg', ic: 'trophy', ey, q: hEsc(QS[0](rk.filter(x => x[1] === rk[0][1]).map(x => x[0]).join(', '), rk[0][1], multi.length)), big: hEsc(rk.filter(x => x[1] === rk[0][1]).map(x => x[0]).join(' · ')), cls: rk.length > 1 && rk[1][1] === rk[0][1] ? 'sm' : '', sub: `${(rk.length > 1 && rk[1][1] === rk[0][1] ? pcT('tie') : pcT('lead'))(rk[0][1], multi.length)} · ${hEsc(per)}`, info: I[0], xt: 'tRet',
        vis: ecBars(rk.map(([n, k]) => [n, colorOf(pc[n]), k, `${k} ${pcT('gr')}`])) }));
    }
    const all = gs.flatMap(x => x.it), np = all.filter(x => x.r > 0).length, ng = all.filter(x => x.r <= 0).sort((a, b) => a.r - b.r);
    const negTx = ng.length ? `<br>${pcT('dn')}: ${ng.slice(0, 4).map(x => `${hEsc(labelOf(x.p))} (${hEsc(groupLabel(x.g))}) ${P1(x.r)}`).join(', ')}${ng.length > 4 ? ` +${ng.length - 4}` : ''}` : '';
    out.push(ecCard({ k: 'pc1', more, sz: out.length ? 'w' : 'l', img: out.length ? '' : 'sec2-results.jpg', ic: 'data-pie', ey, q: hEsc(QS[1](np, all.length)), big: `${np} ${pcT('of')} ${all.length}`, sub: `${pcT('pos')} · ${hEsc(per)}${negTx}`, info: I[1], xt: 'tRet',
      vis: ecBars([[pcT('up'), 'var(--dpos)', np, String(np)], [pcT('dn'), 'var(--dneg)', all.length - np, String(all.length - np)]]) }));
    if (multi.length) {
      const sp = multi.map(x => ({ g: x.g, a: x.it[0], b: x.it[x.it.length - 1], d: x.it[0].r - x.it[x.it.length - 1].r })).sort((a, b) => b.d - a.d), m = sp[0];
      out.push(ecCard({ sz: 'w', ic: 'arrow-trending', ey, q: hEsc(QS[2](groupLabel(m.g), `${num(m.d, 1)} ${pp}`)), big: `${num(m.d, 1)} ${pp}`, sub: `${hEsc(groupLabel(m.g))}: ${pcT('vs')(`${hEsc(labelOf(m.a.p))} ${P1(m.a.r)}`, `${hEsc(labelOf(m.b.p))} ${P1(m.b.r)}`)}`, info: I[2], xt: 'tRet',
        vis: ecBars(sp.slice(0, 6).map(x => [groupLabel(x.g), 'var(--s1)', x.d, `${num(x.d, 1)} ${pp}`])), k: 'pc2', more,
        visAll: ecBars(sp.map(x => [`${groupLabel(x.g)}: ${labelOf(x.a.p)} − ${labelOf(x.b.p)}`, 'var(--s1)', x.d, `${num(x.d, 1)} ${pp}`])) }));
    }
    if (gs.length >= 2) {
      const md = a => { const v = a.map(x => x.r).sort((x, y) => x - y), n = v.length; return n % 2 ? v[(n - 1) / 2] : (v[n / 2 - 1] + v[n / 2]) / 2; };
      const gm = gs.map(x => ({ g: x.g, v: md(x.it) })).sort((a, b) => b.v - a.v);
      out.push(ecCard({ sz: 'w', ic: 'chart-multiple', ey, q: hEsc(QS[3](groupLabel(gm[0].g), P1(gm[0].v))), big: P1(gm[0].v), sub: `${hEsc(groupLabel(gm[0].g))} · ${pcT('med')}`, info: I[3], xt: 'tRet',
        vis: ecBars(gm.slice(0, 6).map(x => [groupLabel(x.g), col(x.v), x.v, P1(x.v)])), k: 'pc3', more, visAll: ecBars(gm.map(x => [groupLabel(x.g), col(x.v), x.v, P1(x.v)])) }));
    }
    let h = out.join('');   // 4 kortelės – 2 × 2 (visos plačios), 3 – nuotraukos kortelė dviejų aukščių + dvi plačios
    if (out.length === 4) h = h.replace('class="hgc fg l ph"', 'class="hgc fg w ph"').replace('data-sz="l"', 'data-sz="w"');
    el.innerHTML = h; ecFold(el);
  } catch (e) { console.warn(e); el.innerHTML = ''; }
}

/* ---------- 2. fondų palyginimas ---------- */
let chartState = null;
P.mr = 16;                                               // dešinė paraštė: grafikas „susispaudžia“ užvedus pelę, kad tilptų legenda
function paintChart() { const cs = chartState; if (cs) cs.ctl = drawLineChart($('chart'), cs.series, cs.x0, cs.x1, Object.assign({}, cs.opt, { mr: ($('chart').clientWidth || 0) > 560 ? undefined : 16 })); }
let mrAnim = 0;
function animateMr(target) {
  cancelAnimationFrame(mrAnim);
  const step = () => { P.mr += (target - P.mr) * 0.35; if (Math.abs(target - P.mr) < 1) P.mr = target; paintChart(); if (P.mr !== target) mrAnim = requestAnimationFrame(step); };
  mrAnim = requestAnimationFrame(step);
}
let chartRef = null;
/* grafiko pradžia: pagal laikotarpį (numatyta), nuo pasirinkto fondo pradžios arba nuo jauniausio fondo pradžios */
function chartStart(g, fs, rng) {
  const starts = fs.map(f => ({ id: f.provider, d: f.d[0] }));
  const young = starts.length ? Math.max(...starts.map(x => x.d)) : null;
  const sel = $('csSel'), cur = P.cs;
  sel.innerHTML = `<option value="">${T().csPeriod}</option><option value="young">${T().csYoung}${young !== null ? ` (${iso(young)})` : ''}</option>`
    + starts.slice().sort((a, b) => a.d - b.d).map(x => `<option value="${x.id}">${T().csFrom(labelOf(x.id))} (${iso(x.d)})</option>`).join('');
  sel.value = cur && (cur === 'young' || starts.some(x => x.id === cur)) ? cur : '';
  $('csLbl').textContent = T().csLbl;
  if (!sel.value) return null;
  const d = cur === 'young' ? young : starts.find(x => x.id === cur).d;
  return d < rng.end ? d : null;
}
function setIdxAvgFee() {                 // rodomų pensijų fondų vidutinis valdymo mokestis (indekso mokesčio režimui „Fondų vidutinis“)
  if (typeof FEES === 'undefined') { IDX_AVG_FEE = null; return; }
  const gs = P.group === 'all' ? DATA.groups : [byId(P.group)], xs = [];
  gs.forEach(g => g.funds.forEach(f => { if (P.provs.has(f.provider) && FEES[`${f.provider}|${g.id}`] != null) xs.push(FEES[`${f.provider}|${g.id}`]); }));
  IDX_AVG_FEE = xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null;
  idxFeeCtl($('idxFee'), () => { renderIdxChips(); renderFunds(); });
}
function drawChart() { REAL = !!P.real; try { drawChart0(); } finally { REAL = false; } }
function drawChart0() {
  if (P.group === 'all') return;
  const g = byId(P.group), rng = rangeFor(g, true);
  const fs = g.funds.filter(f => P.provs.has(f.provider) && !isStale(f, rng.overallLast));
  const cs = chartStart(g, fs, rng), a0 = cs ?? rng.anchor;
  const x0 = P.zoom ? P.zoom[0] : a0, x1 = P.zoom ? Math.min(P.zoom[1], rng.end) : rng.end;
  const series = buildSeries(fs, x0, x1);
  const sortedEv = EVENTS.map((e, i) => ({ day: dayOf(e.day), n: i + 1, title: e[lang].t, text: e[lang].d, src: e.src })).sort((a, b) => a.day - b.day);
  if (P.view === 'diff') {                                       // skirtumas nuo grupės vidurkio arba pasirinkto tiekėjo,
    const refS = P.diffRef !== 'avg' ? buildSeries(g.funds.filter(f => !isStale(f, rng.overallLast)), x0, x1).find(r => r.provider === P.diffRef) : null;
    if (refS) {
      const lvl = d => { let v = null; for (let i = refS.points.length - 1; i >= 0; i--) if (refS.points[i][0] <= d) { v = refS.points[i][1]; break; } return v; };
      series.forEach(r => { r.points = r.points.map(([d, v]) => { const rv = lvl(d); return rv === null ? null : [d, v - rv]; }).filter(Boolean); });
    } else if (series.length > 1) {
      const days = [...new Set(series.flatMap(r => r.points.map(p => p[0])))].sort((a, b) => a - b), idx = series.map(() => 0), out = series.map(() => []);
      days.forEach(d => {
        const v = series.map((r, k) => { while (idx[k] + 1 < r.points.length && r.points[idx[k] + 1][0] <= d) idx[k]++; return r.points[0][0] <= d ? r.points[idx[k]][1] : null; });
        const ok = v.filter(x => x !== null), avg = ok.reduce((a, b) => a + b, 0) / ok.length;
        v.forEach((x, k) => { if (x !== null) out[k].push([d, x - avg]); });
      });
      series.forEach((r, k) => { r.points = out[k]; });
    }
    chartRef = refS ? labelOf(P.diffRef) : null;
  }
  if (P.view !== 'diff' && P.cpi && typeof CPI !== 'undefined') {   // sukaupta infliacija nuo grafiko pradžios (mėnesio VKI)
    const c0 = cpiRaw(x0), pts = [[x0, 0]];
    if (c0) {
      for (let y = new Date(x0 * DAY).getUTCFullYear(), m = new Date(x0 * DAY).getUTCMonth(); ; m++) {
        if (m > 11) { m = 0; y++; }
        const d = Math.min(Math.round(Date.UTC(y, m + 1, 0) / DAY), x1); if (d <= x0) continue;
        const c = cpiRaw(d); if (c) pts.push([d, (c / c0 - 1) * 100]);
        if (d >= x1) break;
      }
      if (pts.length > 1) series.push({ provider: 'CPI', label: T().cpiLine, color: '#b45309', dash: '1 3', points: pts });
    }
  }
  if (P.view !== 'diff' && P.idx.has('GAVG') && grpAvg(g)) { const f = grpAvg(g), s = seriesOf(f, x0, x1); if (s && s.points.length > 1) series.push({ provider: f.provider, label: f.label, color: f.color, dash: f.dash, points: s.points }); }
  if (P.view !== 'diff') idxFunds().filter(f => P.idx.has(f.id)).forEach(f => {      // pasaulio akcijų indeksai – punktyrinės linijos
    const s = seriesOf(f, x0, x1); if (s && s.points.length > 1) series.push({ provider: f.provider, label: f.label, color: f.color, dash: f.dash, points: s.points });
  });
  const evs = P.events ? sortedEv.filter(e => e.day >= x0 && e.day <= x1) : [];
  $('mChart').textContent = (P.zoom ? T().mZoom(groupLabel(g), iso(x0), iso(x1)) : T().mChart(groupLabel(g), `${cs !== null ? $('csSel').selectedOptions[0].textContent.replace(/ \(.*\)$/, '') : periodText()} (${iso(a0)} → ${iso(rng.end)})`)) + (P.view === 'diff' ? ' ' + T().mDiff(chartRef) : '') + (P.real ? ' · ' + T().realOn : '');
  const late = series.hidden.map(h => `${labelOf(h.provider)} (${iso(h.start)})`);
  if (late.length) $('mChart').textContent += ' ' + T().notShown(late.join(', '));
  $('resetZoom').hidden = !P.zoom;
  const diff = P.view === 'diff', unit = ' %', W = $('chart').clientWidth || 600;
  const opt = { events: evs, hl: P.pin || P.hl, height: Math.max(300, Math.min(520, Math.round(W * 0.42))), unit, axisUnit: '%',
    onZoom: (a, b) => { P.zoom = [a, b]; drawChart(); }, onPick: id => { P.pin = P.pin === id ? null : id; drawChart(); } };
  chartState = { ctl: null, series, x0, x1, evs, opt };
  paintChart();
  const fin = $('finals'); const narrow = W <= 560;                    // siaurame ekrane galutinės reikšmės – po grafiku
  fin.innerHTML = narrow ? series.map(r => ({ r, v: r.points[r.points.length - 1][1] })).sort((a, b) => b.v - a.v).map(o => `<span><i style="background:${o.r.color || colorOf(o.r.provider)}"></i>${o.r.label || labelOf(o.r.provider)} <b>${pct(o.v, 1)}</b></span>`).join('') : '';
  $('evList').innerHTML = evs.map(e => `<li><span class="n">${e.n}</span><div><b>${iso(e.day)} · ${e.title}</b> – ${e.text} <span class="na">(${e.src.map(s => `<a href="${s.u}" target="_blank" rel="noopener">${s.n}</a>`).join(', ')})</span></div></li>`).join('');
}
/* Grupės vidurkis, svertinis pagal turtą (kaip Estijos pensijų indeksas EPI): data.js „mkt“, skaičiuojama build_site.market_index */
const GAVG_C = {};
function grpAvg(g) {
  if (!DATA.mkt || !DATA.mkt[g.id]) return null;
  if (!GAVG_C[g.id]) { const x = DATA.mkt[g.id], d = [x.d0]; x.dd.forEach(v => d.push(d[d.length - 1] + v)); GAVG_C[g.id] = { provider: 'GAVG', id: 'GAVG', color: 'var(--text-2)', dash: '6 3 1 3', d, v: x.v }; }
  const f = GAVG_C[g.id]; f.label = lang === 'lt' ? 'Grupės vidurkis (svertinis pagal turtą)' : 'Group average (asset-weighted)'; return f;
}
function renderIdxChips() {
  const ga = DATA.mkt ? `<button type="button" class="chip" data-idx="GAVG" aria-pressed="${P.idx.has('GAVG')}" title="${lang === 'lt' ? 'Visų grupės fondų grąža, pasverta pagal jų turtą (didesni fondai sveria daugiau) – kaip Estijos pensijų indeksas EPI' : 'Return of all funds in the group weighted by assets – like the Estonian pension index EPI'}"><span class="sw" style="background:var(--text-2)"></span>${lang === 'lt' ? 'Grupės vidurkis (svertinis)' : 'Group average (weighted)'}</button>` : '';
  $('idxChips').innerHTML = ga + idxFunds().map(f => `<button type="button" class="chip" data-idx="${f.id}" aria-pressed="${P.idx.has(f.id)}"><span class="sw" style="background:${f.color}"></span>${f.label}</button>`).join('');
}
/* Indekso eilutė lentelėms: tie patys rodikliai, kaip fondų, bet „nuo pradžios“ – nuo anksčiausio grupės fondo pradžios */
function idxStats(f, rng, start) {
  const s = seriesOf(f, rng.anchor, rng.end), ia = lastOnOrBefore(f, start), ie = lastOnOrBefore(f, rng.end);
  const out = { f, idx: true, ret: null, vol: null, mdd: null, cagr: null, volAll: null, mddAll: null, inception: start };
  if (s) { out.ret = s.ret; const rs = riskStats(f, s.ia, s.ie); out.vol = rs.vol; out.mdd = rs.mdd; }
  if (ia >= 0 && ie > ia) { const days = f.d[ie] - f.d[ia]; if (days >= 365) out.cagr = (Math.pow(f.v[ie] / f.v[ia], 365.25 / days) - 1) * 100; const ra = riskStats(f, ia, ie); out.volAll = ra.vol; out.mddAll = ra.mdd; }
  return out;
}
const grpStart = g => Math.min(...g.funds.map(f => f.d[0]));
const idxOf = pt => [...(P.idx.has('GAVG') && grpAvg(pt.g) ? [grpAvg(pt.g)] : []), ...(pt.g.id === 'turto' ? [] : idxFunds().filter(f => P.idx.has(f.id)))];     // turto išsaugojimo fondų su akcijomis nelyginame
const idxName = f => `<td class="name"><span class="sw" style="background:${f.color}"></span><i>${f.label}</i></td>`;
const idxSince = (f, start) => { const ia = Math.max(0, lastOnOrBefore(f, start)); return { d: f.d.slice(ia), v: f.v.slice(ia) }; };
function renderCoverage(gs, ALL) {
  const lines = [];
  gs.forEach(g => {
    const firsts = g.funds.map(f => ({ f, d: f.d[0] })), earliest = Math.min(...firsts.map(x => x.d));
    firsts.forEach(({ f, d }) => {
      const sebGap = f.provider === 'SEB' && g.id === '1989-1995' && d >= dayOf('2023-10-01');
      if (d - earliest > 31 || sebGap) {
        let t = T().covLater(labelOf(f.provider), iso(d));
        if (ALL) t = `${groupLabel(g)}: ${t}`;
        if (sebGap) t += ' ' + T().covSeb;
        lines.push(t);
      }
    });
  });
  const c = $('cov'); c.hidden = !lines.length;
  c.innerHTML = lines.length ? `<b>${T().covTitle}</b>${ik('coverage')}` + lines.map(l => `<div>${l}</div>`).join('') : '';
}
let lastParts = [];
const XS = {};          // paskutinės atvaizduotų lentelių būsenos – Excel skaičiavimų failams
// heatmap lentelėse – trumpas pavadinimas, kad neužliptų ant langelių (auditas #18)
const groupShort = g => g.id === 'turto' ? (lang === 'lt' ? 'Turto išsaug.' : 'Preservation') : PX && PX.c !== 'LT' ? groupLabel(g).replace(/\s*\(.*\)\s*$/, '') : groupLabel(g);   // LV/EE – be skliaustų (lentelėse per ilga)   // be neaiškios santrumpos „TIF“
const groupName = id => id === 'all' ? T().allFunds : groupLabel(byId(id));
function renderFunds() {
  const ALL = P.group === 'all', gs = ALL ? DATA.groups : [byId(P.group)];
  setIdxAvgFee();
  $('hFund').textContent = T().hFund; $('lblGroup').textContent = T().group;
  const gTag = ` <span class="gtag">· ${groupName(P.group)}</span>`;   // lentelės antraštėje – pasirinkta grupė (auditas #34)
  $('hMetrics').innerHTML = T().hMetrics + gTag + ik('ret'); $('btnMetXl').textContent = '⤓ ' + T().mxl; $('btnMetXl').title = T().mxlTip2; $('hCal').innerHTML = T().hCal + gTag + ik('cal'); $('hRoll').innerHTML = T().hRoll + gTag + ik('roll'); $('nFund').textContent = T().nFund;
  $('hQP').innerHTML = T().hQP + gTag + ik('rank'); $('hHm').innerHTML = T().hHm + ik('heat');
  const parts = gs.map(g => {
    const rng = rangeFor(g, true);
    const all = g.funds.filter(f => P.provs.has(f.provider)).map(f => { const s = fundStats(f, rng); if (s) s.g = g; return s; }).filter(Boolean);
    all.sort((a, b) => (b.ret ?? -1e9) - (a.ret ?? -1e9));
    return { g, rng, all };
  });
  lastParts = parts;
  const rngs = parts.map(x => x.rng);
  $('chartCard').hidden = ALL || P.fgv !== 'one'; $('allNote').hidden = true; fgRender(ALL);
  if (ALL) { $('cov').hidden = false; renderCoverage(gs, true); } else { drawChart(); renderCoverage(gs, false); }

  setCap('tMetrics', ALL ? spanText(periodText(), rngs) + '. ' + T().capMetrics2 : T().capMetrics(`${iso(rngs[0].anchor)}`, iso(rngs[0].end)));
  const cell = (v, fmt, best) => v === null ? '<td class="na">–</td>' : `<td class="${v === best ? 'best' : ''}">${fmt(v)}</td>`;
  const nm = s => `<td class="name"><span class="sw" style="background:${colorOf(s.f.provider)}"></span>${labelOf(s.f.provider)}</td>`;   // grupė – antraštės eilutėje (gh)
  const tr = (first, inner) => `<tr${ALL && first ? ' class="gstart"' : ''}>${inner}</tr>`, gh = g => ALL ? gHead(g) : '';
  const body = fn => parts.map(pt => gh(pt.g) + pt.all.map((s, i) => tr(i === 0, fn(s, pt, i))).join('')).join('');
  $('tMetrics').innerHTML = `<thead><tr><th>${T().thRank}</th><th style="text-align:left">${T().thFund}</th><th>${T().thPeriodRet}</th>${th(T().thVol, 'vol')}${th(T().thMdd, 'mdd')}<th>${T().thInception}</th>${th(T().thCagr, 'cagr')}<th>${T().thVolAll}</th><th>${T().thMddAll}</th></tr></thead><tbody>`
    + parts.map(pt => {
      const rk = rankOf(pt.all.map(s => ({ key: s.f.provider, v: s.ret })));
      const bestOf = (key, dir) => { const vs = pt.all.map(s => s[key]).filter(v => v !== null); return vs.length ? (dir > 0 ? Math.max(...vs) : Math.min(...vs)) : null; };
      return gh(pt.g) + pt.all.map((s, i) => tr(i === 0, `<td class="n">${rk.map.get(s.f.provider) || ''}</td>${nm(s)}${s.ret === null ? '<td class="na">–</td>' : `<td class="${s.ret === bestOf('ret', 1) ? 'best' : ''}"${rtAttr(retTip(s.f, pt.rng.anchor, pt.rng.end))}>${pct(s.ret)}</td>`}${cell(s.vol, v => num(v, 2) + pctSfx(), bestOf('vol', -1))}${cell(s.mdd, v => num(v, 2) + pctSfx(), bestOf('mdd', 1))}<td>${iso(s.inception)}</td>${cell(s.cagr, v => pct(v), bestOf('cagr', 1))}${cell(s.volAll, v => num(v, 2) + pctSfx(), bestOf('volAll', -1))}${cell(s.mddAll, v => num(v, 2) + pctSfx(), bestOf('mddAll', 1))}`)).join('')
        + idxOf(pt).map(f => { const s = idxStats(f, pt.rng, grpStart(pt.g)); return `<tr class="idxrow"><td class="n"></td>${idxName(f)}${cell(s.ret, v => pct(v), null)}${cell(s.vol, v => num(v, 2) + pctSfx(), null)}${cell(s.mdd, v => num(v, 2) + pctSfx(), null)}<td>${iso(s.inception)}</td>${cell(s.cagr, v => pct(v), null)}${cell(s.volAll, v => num(v, 2) + pctSfx(), null)}${cell(s.mddAll, v => num(v, 2) + pctSfx(), null)}</tr>`; }).join('');
    }).join('') + '</tbody>';
  pillQ($('tMetrics'), [2, 4, 6, 8]);   // grąža, kritimas, metinė grąža, kritimas nuo pradžios (svyravimas nespalvinamas – „mažiau“ ne visada „geriau“)

  renderBars(parts);
  // automatinės išvados kortelių antraštėse (auditas #44) – kai rodoma viena grupė
  const one = !ALL && parts[0].all.filter(s => s.ret !== null);
  if (one && one.length > 1) {
    const vols = one.filter(s => s.vol !== null).sort((x, y) => x.vol - y.vol), A = one[0], Z = one[one.length - 1];
    setConcl('hMetrics', vols.length ? T().cMetrics(labelOf(A.f.provider), pct(A.ret), labelOf(Z.f.provider), pct(Z.ret), labelOf(vols[0].f.provider), num(vols[0].vol, 2) + pctSfx()) : '');
  } else setConcl('hMetrics', '');
  const endAll = Math.max(...rngs.map(r => r.end));
  const calP = parts.map(pt => ({ pt, cal: pt.all.map(s => ({ s, c: calendarReturns(s.f, pt.rng.end) })) }));
  const calRows = calP.flatMap(x => x.cal), needN = Math.min(calRows.length, Math.max(2, Math.ceil(calRows.length * 0.25)));   // metų, kuriuose beveik nėra duomenų (pvz., 2018 – kelios dienos), stulpelio nerodome
  const years = [...new Set(calRows.flatMap(y => Object.keys(y.c)))].map(Number).filter(y => calRows.filter(r => r.c[y]).length >= needN).sort((a, b) => a - b);
  const lastYear = new Date(endAll * DAY).getUTCFullYear();
  setCap('tCal', T().capCal(years[0], lastYear, ALL ? [...new Set(rngs.map(r => iso(r.end)))].join(' / ') : iso(rngs[0].end)));
  $('tCal').innerHTML = `<thead><tr><th style="text-align:left">${T().thFund}</th>${years.map(y => `<th>${y === lastYear ? T().ytd : y}</th>`).join('')}</tr></thead><tbody>`
    + calP.map(({ pt, cal }) => gh(pt.g) + cal.map((x, i) => tr(i === 0, `${nm(x.s)}${years.map(y => { const c = x.c[y]; if (!c) return '<td class="na">–</td>'; const best = Math.max(...cal.map(z => z.c[y] ? z.c[y].ret : -1e9)); return `<td class="${c.ret === best ? 'best' : ''}">${pct(c.ret, 1)}${c.partial ? '*' : ''}</td>`; }).join('')}`)).join('')
      + idxOf(pt).map(f => { const c = calendarReturns(idxSince(f, grpStart(pt.g)), pt.rng.end); return `<tr class="idxrow">${idxName(f)}${years.map(y => c[y] ? `<td>${pct(c[y].ret, 1)}</td>` : '<td class="na">–</td>').join('')}</tr>`; }).join('')).join('') + '</tbody>';

  XS.cal = { years, lastYear, calP, ALL };
  { const y = lastYear - 1, cs = !ALL ? calP[0].cal.filter(x => x.c[y] && !x.c[y].partial).sort((p, q) => q.c[y].ret - p.c[y].ret) : [];
    setConcl('hCal', cs.length > 1 ? T().cCal(y, labelOf(cs[0].s.f.provider), pct(cs[0].c[y].ret), labelOf(cs[cs.length - 1].s.f.provider), pct(cs[cs.length - 1].c[y].ret)) : ''); }
  setCap('tRoll', T().capRoll(ALL ? [...new Set(gs.map(g => iso(groupEnd(g).end)))].join(' / ') : iso(groupEnd(gs[0]).end)));
  const keys = [[1, 'thRet1m'], [3, 'thRet3m'], [6, 'thRet6m'], [12, 'thRet1y'], [36, 'thRet3y'], [60, 'thRet5y']];
  $('tRoll').innerHTML = `<thead><tr><th style="text-align:left">${T().thFund}</th>${keys.map(k => `<th>${T()[k[1]]}</th>`).join('')}<th>${T().thR1avg}</th><th>${T().thR1min}</th><th>${T().thR1max}</th><th>${T().thR1pos}</th></tr></thead><tbody>`
    + parts.map(pt => {
      const rol = pt.all.map(s => ({ s, r: rolling(s.f, groupEnd(pt.g).end) }));
      const rb = k => { const vs = rol.map(x => x.r[k]).filter(v => v !== null && v !== undefined); return vs.length ? Math.max(...vs) : null; };
      return gh(pt.g) + rol.map((x, i) => tr(i === 0, `${nm(x.s)}${keys.map(k => cell(x.r[k[0]] ?? null, v => pct(v, 1), rb(k[0]))).join('')}${x.r.r1 ? `<td>${pct(x.r.r1.avg, 1)}</td><td>${pct(x.r.r1.min, 1)}</td><td>${pct(x.r.r1.max, 1)}</td><td>${num(x.r.r1.pos, 2)}${pctSfx()}</td>` : '<td class="na">–</td>'.repeat(4)}`)).join('');
    }).join('') + '</tbody>';

  XS.roll = { parts, ALL };
  renderMonthsTable(parts, ALL, nm, tr); renderYM();
  renderRiskMap(); renderDrawdown(); riskCards(parts); ymCards();          // „Grąža palyginti su grupės vidurkiu“ pašalinta (savininkas 2026-10-16: dubliuoja palyginimą su konkurentais)
  if (IS3) renderRanksByPeriod(gs, ALL); else [$('hQP'), $('c_tQP'), $('tQP') && $('tQP').closest('.card')].forEach(e => { if (e) e.hidden = true; });   // II pakopa – „Bendrame reitinge“
  renderHeatmap(ALL ? byId(P.hmGroup) : gs[0], ALL); renderAdvanced(parts, ALL);
  markGroup();
  fitSticky();
}
/* Lentelėse, kai rodomi visi fondai – grupės (III pakopoje kategorijos) antraštės eilutė (savininkas 2026-12-01: „fondus išskaidyti pagal kategorijas“) */
const gHead = g => `<tr class="gsep"><td colspan="40">${groupLabel(g)}</td></tr>`;
/* „Linijinės grąžų diagramos“ (savininkas 2026-12-01: „Fondų grafikas“ ir „Grupių / Kategorijų grafikai“ – vienas skirtukas): viena grupė – didelis grafikas
   su visais įrankiais; „Visos grupės greta“ (= grupė „Visi fondai“) – kiekvienos grupės mažas grafikas tuo pačiu laikotarpiu ir su tais pačiais valdytojais. */
let FG = [];
const FGT = { lt: [['Viena grupė (išsamiai)', 'Visos grupės greta'], ['Viena kategorija (išsamiai)', 'Visos kategorijos greta']], en: [['One group (in detail)', 'All groups side by side'], ['One category (in detail)', 'All categories side by side']],
  lv: [['Viena grupa (detalizēti)', 'Visas grupas blakus'], ['Viena kategorija (detalizēti)', 'Visas kategorijas blakus']], et: [['Üks grupp (üksikasjalikult)', 'Kõik grupid kõrvuti'], ['Üks kategooria (üksikasjalikult)', 'Kõik kategooriad kõrvuti']] };
function fgRender(ALL) {   // vaizdas (P.fgv) nepriklauso nuo grupės pasirinkimo – numatytasis „Visos grupės greta“ (savininkas 2026-12-01)
  const sg = $('fgSeg'), grid = $('fGrid'); if (!sg || !grid) return;
  if (!ALL) P.g1 = P.group;
  const GR = ALL || P.fgv !== 'one', W = (FGT[ulang] || FGT.en)[IS3 && (!PX || PX.c === 'LT') ? 1 : 0];
  sg.innerHTML = `<button type="button" data-v="one" aria-pressed="${!GR}">${W[0]}</button><button type="button" data-v="all" aria-pressed="${GR}">${W[1]}</button>`;
  sg.onclick = e => { const b = e.target.closest('button'); if (!b) return; P.fgv = b.dataset.v;
    if (P.fgv === 'one' && P.group === 'all') { P.group = byId(P.g1) ? P.g1 : DATA.groups[DATA.groups.length - 1].id; $('group').value = P.group; syncChips(); }
    resetZoom(); saveState(); renderFunds(); };
  grid.hidden = !GR; FG = [];
  if (!GR) { grid.innerHTML = ''; return; }
  const parts = DATA.groups.map(g => ({ g, rng: rangeFor(g, true) }));
  grid.innerHTML = parts.map((pt, i) => `<section class="card fgc" id="fgs${i}"><div class="group-h" data-noeb="1" style="margin-top:0">${groupLabel(pt.g)}</div><div class="meta" id="fgm${i}"></div><div class="fgb"><div class="scroll"><table class="metrics fgt" id="fgt${i}"></table></div><div class="chart" id="fgc${i}"></div></div></section>`).join('');
  REAL = !!P.real;
  try {
    FG = parts.map((pt, i) => { const fs = pt.g.funds.filter(f => P.provs.has(f.provider) && !isStale(f, pt.rng.overallLast));
      const series = buildSeries(fs, pt.rng.anchor, pt.rng.end), late = (series.hidden || []).map(h => `${labelOf(h.provider)} (${iso(h.start)})`);
      $('fgm' + i).textContent = `${periodText()}: ${iso(pt.rng.anchor)} → ${iso(pt.rng.end)}${P.real ? ' · ' + T().realOn : ''}${late.length ? ' ' + T().notShown(late.join(', ')) : ''}`;
      const rk = series.map(r => ({ r, v: r.points.length ? r.points[r.points.length - 1][1] : null })).filter(o => o.v != null).sort((x, y) => y.v - x.v);   // reitingas – kaip grafiko galutinės reikšmės
      $('fgt' + i).innerHTML = `<thead><tr><th>${T().thRank}</th><th style="text-align:left">${T().thFund}</th><th>${P.real ? T().realOn : T().ret}</th></tr></thead><tbody>`
        + rk.map((o, k) => `<tr><td class="n">${k + 1}</td><td class="name"><span class="sw" style="background:${colorOf(o.r.provider)}"></span>${labelOf(o.r.provider)}</td><td class="${k === 0 ? 'best ' : ''}${o.v >= 0 ? 'pos' : 'neg'}"${P.real ? '' : rtAttr(retTip(pt.g.funds.find(f => f.provider === o.r.provider), pt.rng.anchor, pt.rng.end))}>${pct(o.v, 2)}</td></tr>`).join('') + '</tbody>';
            return { el: $('fgc' + i), series, a: pt.rng.anchor, e: pt.rng.end }; });
  } finally { REAL = false; }
  fgPaint();
}
function fgPaint() { FG.forEach(c => { if (c.el.isConnected && c.series.length) drawLineChart(c.el, c.series, c.a, c.e, { height: c.series.length > 9 ? Math.max(340, Math.min(480, Math.round((c.el.clientWidth || 900) * 0.5))) : Math.max(260, Math.min(380, Math.round((c.el.clientWidth || 700) * 0.45))), unit: ' %', axisUnit: '%' }); }); }
/* grąžos ir rizikos žemėlapis: savi laikotarpio, amžiaus grupių ir tiekėjų pasirinkimai; spalva – tiekėjas */
const RM = { per: null, groups: null, provs: null };
/* Rizikos ir „Metai ir mėnesiai“ skirtukų kortelės – tik pasirinktai grupei (lyginama grupės viduje), virš įrankių; suskleidžiamos kaip ir kitos */
const RC = {
  q: { lt: ['Kuris grupės fondas svyruoja mažiausiai?', 'Kuris grupės fondas mažiausiai krito?', 'Kas dažniausiai buvo grupės lyderis kalendoriniais metais?', 'Kiek kalendorinių metų grupės fondai uždirbo?'],
    en: ['Which fund in the group is the least volatile?', 'Which fund in the group fell the least?', 'Who led the group most often in calendar years?', 'In how many calendar years did the group’s funds make money?'],
    lv: ['Kurš grupas fonds svārstās vismazāk?', 'Kurš grupas fonds kritās vismazāk?', 'Kurš kalendārajos gados visbiežāk bija grupas līderis?', 'Cik kalendārajos gados grupas fondi nopelnīja?'],
    et: ['Milline rühma fond kõigub kõige vähem?', 'Milline rühma fond langes kõige vähem?', 'Kes juhtis rühma kalendriaastatel kõige sagedamini?', 'Mitmel kalendriaastal rühma fondid teenisid?'] },
  ey: { lt: 'Rizika', en: 'Risk', lv: 'Risks', et: 'Risk' }, ey2: { lt: 'Metai', en: 'Years', lv: 'Gadi', et: 'Aastad' },
  vol: { lt: 'metinis svyravimas', en: 'annual volatility', lv: 'gada svārstīgums', et: 'aastane volatiilsus' }, dd: { lt: 'didžiausias kritimas', en: 'largest drawdown', lv: 'lielākais kritums', et: 'suurim langus' },
  yl: { lt: (k, n) => `pirmavo ${k} iš ${n} metų`, en: (k, n) => `led in ${k} of ${n} years`, lv: (k, n) => `līderis ${k} no ${n} gadiem`, et: (k, n) => `juhtis ${k} aastal ${n}-st` },
  yp: { lt: 'metų, kai grupės fondų grąžos mediana buvo teigiama', en: 'years with a positive median fund return in the group', lv: 'gadi ar pozitīvu grupas fondu ienesīguma mediānu', et: 'aastat, mil rühma fondide tootluse mediaan oli positiivne' },
  of: { lt: 'iš', en: 'of', lv: 'no', et: '/' }, gr: { lt: 'm.', en: 'y', lv: 'g.', et: 'a' },
  i: { lt: ['Metinis svyravimas – dienos grąžų standartinis nuokrypis × √252, pasirinktu laikotarpiu (kaip lentelėje „Rizika“).', 'Didžiausias kritimas – didžiausias vieneto vertės sumažėjimas nuo buvusios aukščiausios reikšmės pasirinktu laikotarpiu.',
      'Kiekvienais pilnais kalendoriniais metais – grupės fondas su didžiausia metų grąža (vieneto vertė gruodžio 31 d. ÷ ankstesnių metų gruodžio 31 d.).', 'Kiekvienų pilnų kalendorinių metų grupės fondų grąžų mediana.'],
    en: ['Annual volatility – standard deviation of daily returns × √252 over the selected period (as in the “Risk” table).', 'Largest drawdown – the largest fall of the unit value from its previous peak over the selected period.',
      'In each full calendar year – the group fund with the highest return (unit value on 31 Dec ÷ previous 31 Dec).', 'Median return of the group’s funds in each full calendar year.'] },
};
const rcT = k => RC[k][ulang] || RC[k].en;
function rcBox(id) { const el = $(id); if (!el) return null; el.className = 'hg jg'; el.style.margin = '6px 0 16px'; return el; }
function riskCards(parts) {
  const el = rcBox('rkCards'); if (!el) return;
  try {
    if (P.group === 'all' || !parts.length) { el.innerHTML = ''; ecFold(el); return; }
    const p = parts[0], g = p.g, Q = rcT('q'), I = rcT('i'), ey = rcT('ey'), gl = hEsc(groupLabel(g)), per = hEsc(periodText()), out = [];
    const v = p.all.filter(x => x.vol != null).sort((a, b) => a.vol - b.vol);
    if (v.length >= 2) out.push(ecCard({ k: 'rk0', sz: 'w', ic: 'scales', ey, q: Q[0], big: `${hEsc(labelOf(v[0].f.provider))} · ${num(v[0].vol, 1)} %`, cls: 'sm', sub: `${gl} · ${rcT('vol')} · ${per}`, info: I[0], xt: 'rmTable',
      vis: ecBars(v.map(x => [labelOf(x.f.provider), colorOf(x.f.provider), x.vol, `${num(x.vol, 1)} %`])) }));
    const d = p.all.filter(x => x.mdd != null).sort((a, b) => b.mdd - a.mdd);
    if (d.length >= 2) out.push(ecCard({ k: 'rk1', sz: 'w', ic: 'arrow-trending-down', ey, q: Q[1], big: `${hEsc(labelOf(d[0].f.provider))} · ${num(d[0].mdd, 1)} %`, cls: 'sm', sub: `${gl} · ${rcT('dd')} · ${per}`, info: I[1], xt: 'rmTable',
      vis: ecBars(d.map(x => [labelOf(x.f.provider), 'var(--dneg)', Math.abs(x.mdd), `${num(x.mdd, 1)} %`])) }));
    el.innerHTML = out.join(''); ecFold(el);
  } catch (e) { console.warn(e); el.innerHTML = ''; }
}
function ymCards() {
  const el = rcBox('ymCards'); if (!el) return;
  try {
    if (P.group === 'all') { el.innerHTML = ''; ecFold(el); return; }
    const g = byId(P.group), Q = rcT('q'), I = rcT('i'), ey = rcT('ey2'), gl = hEsc(groupLabel(g)), out = [], last = Math.max(...g.funds.map(f => f.d[f.d.length - 1]));
    const ye = y => Math.round(Date.UTC(y, 11, 31) / DAY), y1 = new Date(last * DAY).getUTCFullYear() - 1, yrs = [];
    for (let y = y1; y >= 1990; y--) { const it = g.funds.map(f => { const a = lastOnOrBefore(f, ye(y - 1)), b = lastOnOrBefore(f, ye(y)); return a >= 0 && b > a && ye(y - 1) - f.d[a] <= 7 && ye(y) - f.d[b] <= 7 ? { p: f.provider, r: (f.v[b] / f.v[a] - 1) * 100 } : null; }).filter(Boolean);
      if (it.length < 2) { if (yrs.length) break; continue; } it.sort((a, b) => b.r - a.r); const vs = it.map(x => x.r).sort((a, b) => a - b), n = vs.length; yrs.push({ y, top: it[0], med: n % 2 ? vs[(n - 1) / 2] : (vs[n / 2 - 1] + vs[n / 2]) / 2 }); }
    if (yrs.length >= 2) {
      const cnt = {}; yrs.forEach(x => { const n = labelOf(x.top.p); cnt[n] = cnt[n] || { k: 0, p: x.top.p }; cnt[n].k++; }); const rk = Object.entries(cnt).sort((a, b) => b[1].k - a[1].k);
      out.push(ecCard({ k: 'ym0', sz: 'w', ic: 'trophy', ey, q: Q[2], big: hEsc(rk.filter(x => x[1].k === rk[0][1].k).map(x => x[0]).join(' · ')), cls: 'sm', sub: `${gl} · ${rcT('yl')(rk[0][1].k, yrs.length)} (${yrs[yrs.length - 1].y}–${yrs[0].y})`, info: I[2], xt: 'tCal',
        vis: ecBars(rk.map(([n, o]) => [n, colorOf(o.p), o.k, `${o.k} ${rcT('gr')}`])) }));
      const np = yrs.filter(x => x.med > 0).length;
      out.push(ecCard({ k: 'ym1', sz: 'w', ic: 'calendar-ltr', ey, q: Q[3], big: `${np} ${rcT('of')} ${yrs.length}`, sub: `${gl} · ${rcT('yp')}`, info: I[3], xt: 'tCal',
        vis: ecBars(yrs.slice(0, 8).map(x => [String(x.y), x.med >= 0 ? 'var(--dpos)' : 'var(--dneg)', x.med, fmtP(x.med, 1)])), visAll: ecBars(yrs.map(x => [String(x.y), x.med >= 0 ? 'var(--dpos)' : 'var(--dneg)', x.med, fmtP(x.med, 1)])) }));
    }
    el.innerHTML = out.join(''); ecFold(el);
  } catch (e) { console.warn(e); el.innerHTML = ''; }
}
function renderRiskMap() {
  $('hRisk').innerHTML = T().hRisk + ik('riskmap');
  RM.per = P.period; RM.groups = new Set(DATA.groups.map(g => g.id)); RM.provs = new Set(DATA.providers.map(p => p.id));   // laikotarpis – bendras viršuje (vienas laikotarpio pasirinkimas puslapyje)
  $('rmTools').hidden = true;   // atskiri filtrai pašalinti – naudojamas bendras laikotarpis
  const el = $('riskMap'), oneGroup = RM.groups.size === 1;
  const pts = DATA.groups.filter(g => RM.groups.has(g.id)).flatMap(g => { const rng = rangeFor(g, false); return g.funds.filter(f => RM.provs.has(f.provider)).map(f => fundStats(f, rng)).filter(s => s && s.ret !== null && s.vol !== null).map(s => ({ g, f: s.f, x: s.vol, y: s.ret })); });
  setCap('riskMap', T().capRisk(periodText(), pts.length));
  renderRiskTable(pts);
  el.innerHTML = ''; el.hidden = true; $('c_riskMap').hidden = true;   // taškinė diagrama pašalinta (savininkas 2026-10-16) – lieka Sharpe lentelė
}

function renderRiskTable(pts) {
  const tb = $('rmTable');
  const groups = DATA.groups.filter(g => RM.groups.has(g.id) && pts.some(p => p.g === g));
  const provs = marketProvs().filter(p => RM.provs.has(p.id) && pts.some(x => x.f.provider === p.id));
  const g0 = groups[0] || DATA.groups[0], r0 = rangeFor(g0, false);
  $('rmNote').textContent = T().nRmT(num(rfNow(r0.anchor, r0.end), 2), P.rf === null && rfAvg(r0.anchor, r0.end) !== null);
  if (!groups.length) { tb.innerHTML = ''; return; }
  const sharpe = p => {
    const rr = rangeFor(p.g, false), s = seriesOf(p.f, rr.anchor, rr.end); if (!s || !p.x) return null;
    const days = p.f.d[s.ie] - p.f.d[s.ia]; if (days < 30) return null;
    return ((Math.pow(1 + p.y / 100, 365.25 / days) - 1) * 100 - rfNow(p.f.d[s.ia], p.f.d[s.ie])) / p.x;
  };
  const rows = groups.map(g => {
    const vals = {}, info = {};
    provs.forEach(pr => { const p = pts.find(x => x.g === g && x.f.provider === pr.id); vals[pr.id] = p ? sharpe(p) : null; info[pr.id] = p; });
    const { map, n } = rankOf(provs.map(pr => ({ key: pr.id, v: vals[pr.id] })));
    return { g, vals, info, ranks: map, n };
  });
  const avgRank = {};
  provs.forEach(pr => { const k = rows.map(r => r.ranks.get(pr.id)).filter(Boolean); avgRank[pr.id] = k.length ? k.reduce((a, b) => a + b, 0) / k.length : null; });
  const ak = rankOf(provs.map(pr => ({ key: pr.id, v: avgRank[pr.id] === null ? null : -avgRank[pr.id] })));
  const best = rows.map(r => { const id = [...r.ranks].find(([, k]) => k === 1); return id ? id[0] : null; });
  renderRiskTable.last = { groups, provs, pts };
  tb.innerHTML = `<thead><tr><th style="text-align:left">${T().group}</th>${provs.map(pr => `<th><span class="sw" style="background:${colorOf(pr.id)}"></span>${pr.label}</th>`).join('')}<th style="text-align:left">${T().rmBest}</th></tr></thead><tbody>`
    + rows.map((r, i) => `<tr><td>${groupShort(r.g)}</td>${provs.map(pr => { const v = r.vals[pr.id], p = r.info[pr.id]; return v === null ? '<td class="na">–</td>' : `<td class="${rkClass(r.ranks.get(pr.id), r.n)}" title="${T().rmTip(fmtP(p.y, 2), num(p.x, 1), r.ranks.get(pr.id), r.n)}">${num(v, 2)}</td>`; }).join('')}<td style="text-align:left">${best[i] ? labelOf(best[i]) : '–'}</td></tr>`).join('')
    + (rows.length > 1 ? `<tr class="avg"><td>${T().rmAvgRank}</td>${provs.map(pr => avgRank[pr.id] === null ? '<td class="na">–</td>' : `<td class="${rkClass(ak.map.get(pr.id), ak.n)}">${num(avgRank[pr.id], 1)}</td>`).join('')}<td style="text-align:left">${(() => { const id = [...ak.map].find(([, k]) => k === 1); return id ? labelOf(id[0]) : '–'; })()}</td></tr>` : '')
    + '</tbody>';
}
/* santykinė grąža: fondo grąža minus visų grupės fondų paprastas vidurkis (procentiniai punktai) */
function renderDrawdown() {
  $('hDd').innerHTML = T().hDd + ik('dd');
  RDD = runupDrawdown($('rddCard'), DATA.groups.map(g => ({ id: g.id, label: groupLabel(g), funds: g.funds })), 'p2', P.group !== 'all' ? P.group : DATA.groups[DATA.groups.length - 1].id);
}
function renderRanksByPeriod(gs, ALL, tid = 'tQP') {
  (renderRanksByPeriod.last = renderRanksByPeriod.last || {})[tid] = { gs, ALL };
  setCap(tid, T().capQP(ALL ? [...new Set(gs.map(g => iso(groupEnd(g).end)))].join(' / ') : iso(groupEnd(gs[0]).end), ALL ? iso(Math.min(...gs.map(g => rangeAt(g, 'max').anchor))) + '…' + iso(Math.max(...gs.map(g => rangeAt(g, 'max').anchor))) : iso(rangeAt(gs[0], 'max').anchor)));
  $(tid).innerHTML = `<thead><tr><th></th>${PERIOD_IDS.map(per => `<th>${T().periods[per]}</th>`).join('')}</tr></thead><tbody>`
    + gs.map(g => {
      const ranks = {}; PERIOD_IDS.forEach(per => { const rng = rangeAt(g, per); ranks[per] = rankOf(g.funds.map(f => ({ key: f.provider, v: retOf(g, f.provider, rng) }))); });
      return marketProvs().filter(p => g.funds.some(f => f.provider === p.id)).map((p, i) => `<tr${ALL && i === 0 ? ' class="gstart"' : ''}><td class="name"><span class="sw" style="background:${colorOf(p.id)}"></span>${p.label}${ALL ? ` <span class="na">${groupLabel(g)}</span>` : ''}</td>${PERIOD_IDS.map(per => { const r = ranks[per], k = r.map.get(p.id); return k && r.n >= 2 ? `<td class="${rkClass(k, r.n)}" title="${k}/${r.n}">${k}</td>` : '<td class="na">–</td>'; }).join('')}</tr>`).join('');
    }).join('') + '</tbody>';
}
/* ---------- „Metai ir mėnesiai“: kalendoriniai metai, mėnesiai, slenkanti grąža, vieno fondo mėnesiai (viena kortelė) ----------
   Mėnesio grąža = mėnesio paskutinės vieneto vertės ÷ ankstesnio mėnesio paskutinės − 1 – tas pats skaičiavimas kaip „Ataskaitose“. */
addStrings({ ymH: 'Years and months', ymTabs: { cal: 'Calendar years', mon: 'Months', roll: 'Rolling', hm: 'One fund – all months' }, monH: 'Monthly returns', monY: 'Year', thYear: 'Year',
  capMon: (y, e) => `${y}: return of each month = last unit value of the month ÷ last unit value of the previous month − 1 (same calculation as in Reports)${e ? `; the last month runs to ${e}` : ''}. Bold – best in the column.` },
  { ymH: 'Metai ir mėnesiai', ymTabs: { cal: 'Kalendoriniai metai', mon: 'Mėnesiai', roll: 'Slenkanti grąža', hm: 'Vienas fondas – visi mėnesiai' }, monH: 'Mėnesių grąža', monY: 'Metai', thYear: 'Metai',
  capMon: (y, e) => `${y} m.: kiekvieno mėnesio grąža = mėnesio paskutinė vieneto vertė ÷ ankstesnio mėnesio paskutinė vertė − 1 (tas pats skaičiavimas kaip „Ataskaitose“)${e ? `; paskutinis mėnuo – iki ${e}` : ''}. Paryškinta – geriausia stulpelyje.` });
const YM_KEYS = ['cal', 'mon', 'roll', 'hm'];
let YM = 'cal'; try { const v = localStorage.getItem('ymTab'); if (YM_KEYS.includes(v)) YM = v; } catch (e) {}
function renderYM() {
  $('hYM').textContent = T().ymH;
  const tabs = $('ymTabs');
  tabs.innerHTML = YM_KEYS.map(k => `<button type="button" data-k="${k}" aria-pressed="${k === YM}">${T().ymTabs[k]}</button>`).join('');
  tabs.onclick = e => { const b = e.target.closest('button'); if (!b) return; YM = b.dataset.k; try { localStorage.setItem('ymTab', YM); } catch (er) {} renderYM(); };
  document.querySelectorAll('[data-ym]').forEach(d => { d.hidden = d.dataset.ym !== YM; });
}
let MON_Y = null;
function renderMonthsTable(parts, ALL, nm, tr) {
  const endAll = Math.max(...parts.map(pt => groupEnd(pt.g).end)), lastY = new Date(endAll * DAY).getUTCFullYear();
  const firstY = Math.max(2005, Math.min(...parts.flatMap(pt => pt.all.map(s => new Date(s.f.d[0] * DAY).getUTCFullYear()))));
  if (!MON_Y || MON_Y > lastY || MON_Y < firstY) MON_Y = lastY;
  const sel = $('monYear'); sel.innerHTML = Array.from({ length: lastY - firstY + 1 }, (_, i) => lastY - i).map(y => `<option value="${y}"${y === MON_Y ? ' selected' : ''}>${y}</option>`).join('');
  sel.onchange = () => { MON_Y = +sel.value; renderMonthsTable(parts, ALL, nm, tr); };
  $('hMon').textContent = T().monH;
  const Y = MON_Y, lastM = Y === lastY ? new Date(endAll * DAY).getUTCMonth() : 11, ms = Array.from({ length: 12 }, (_, m) => m);
  XS.mon = { Y, lastM, lastY, parts, ALL };
  setCap('tMon', T().capMon(Y, Y === lastY ? iso(endAll) : ''));
  const heat = v => v == null ? '' : ` style="background:${heatColor(v * 1.2)}"`;
  $('tMon').innerHTML = `<thead><tr><th style="text-align:left">${T().thFund}</th>${ms.map(m => `<th>${T().monShort[m]}</th>`).join('')}<th>${Y === lastY ? T().ytd : T().thYear}</th></tr></thead><tbody>`
    + parts.map(pt => {
      const end = groupEnd(pt.g).end;
      const rows = pt.all.map(s => { const mr = monthlyReturns(s.f, end)[Y] || {}, c = calendarReturns(s.f, end)[Y]; return { s, mr, y: c && !c.partial ? c.ret : null }; });
      const best = m => { const vs = rows.map(r => r.mr[m]).filter(v => v != null); return vs.length ? Math.max(...vs) : null; };
      const by = (() => { const vs = rows.map(r => r.y).filter(v => v != null); return vs.length ? Math.max(...vs) : null; })();
      return (ALL ? gHead(pt.g) : '') + rows.map((r, i) => tr(i === 0, `${nm(r.s)}${ms.map(m => m > lastM ? '<td class="na"></td>' : r.mr[m] == null ? '<td class="na">–</td>' : `<td class="${r.mr[m] === best(m) ? 'best' : ''}"${heat(r.mr[m])}>${pct(r.mr[m], 1)}</td>`).join('')}${r.y == null ? '<td class="na">–</td>' : `<td class="${r.y === by ? 'best' : ''}"><b>${pct(r.y, 1)}</b></td>`}`)).join('');
    }).join('') + '</tbody>';
}
function heatColor(v) {
  const t = Math.min(1, Math.abs(v) / 6);
  if (isDarkUI()) return v >= 0 ? `hsl(145,30%,${14 + 17 * t}%)` : `hsl(12,42%,${15 + 18 * t}%)`;   // tamsioje temoje – tamsūs atspalviai, kad šviesus tekstas būtų įskaitomas
  return v >= 0 ? `hsl(142,26%,${93 - 44 * t}%)` : `hsl(15,50%,${92 - 35 * t}%)`;   // šalavijo žalia / molio raudona (auditas #39)
}
function renderHeatmap(g, ALL) {
  const hg = $('hmGroup'); hg.hidden = !ALL; if (ALL) { hg.innerHTML = DATA.groups.map(x => `<option value="${x.id}">${groupLabel(x)}</option>`).join(''); hg.value = g.id; }
  const sel = $('hmProv'), provs = marketProvs().filter(p => g.funds.some(f => f.provider === p.id));
  if (!provs.some(p => p.id === P.hmProv)) P.hmProv = (provs.find(p => P.provs.has(p.id)) || provs[0]).id;
  sel.innerHTML = provs.map(p => `<option value="${p.id}">${p.label}</option>`).join(''); sel.value = P.hmProv;
  const f = g.funds.find(x => x.provider === P.hmProv), end = groupEnd(g).end;
  XS.hm = { f, g, end: Math.min(end, f.d[f.d.length - 1]) };
  setCap('tHm', T().capHm(labelOf(P.hmProv), iso(f.d[0]), iso(Math.min(end, f.d[f.d.length - 1]))));
  const mr = monthlyReturns(f, Math.min(end, f.d[f.d.length - 1])), cal = calendarReturns(f, Math.min(end, f.d[f.d.length - 1]));
  const years = Object.keys(mr).map(Number).sort((a, b) => b - a), lastY = new Date(end * DAY).getUTCFullYear();
  const mn = Array.from({ length: 12 }, (_, m) => new Date(Date.UTC(2000, m, 1)).toLocaleDateString(T().locale, { month: 'short', timeZone: 'UTC' }));
  $('tHm').innerHTML = `<thead><tr><th>${T().thYear}</th>${mn.map(m => `<th>${m}</th>`).join('')}<th>${T().thYear}</th></tr></thead><tbody>`
    + years.map(y => `<tr><td>${y === lastY ? T().ytd : y}</td>${mn.map((_, m) => { const v = mr[y][m]; return v === undefined ? '<td class="na"></td>' : `<td style="background:${heatColor(v)}">${num(v, 1)}</td>`; }).join('')}${cal[y] ? `<td class="yr" style="background:${heatColor(cal[y].ret / 3)}">${num(cal[y].ret, 1)}${cal[y].partial ? '*' : ''}</td>` : '<td class="na"></td>'}</tr>`).join('') + '</tbody>';
}
/* Nerizikinga norma Sharpe koeficientui: vidutinė €STR tarp dienų a ir b (DATA.rfm – mėnesių vidurkiai, svertiniai pagal
   kalendorines dienas); jei istorija dengia < pusę laikotarpio – paskutinė €STR; jei ir jos nėra – 2 % */
function rfAvg(a, b) {
  const H = DATA.rfm; if (!H || !H.v || !(b > a)) return null;
  const [y0, m0] = H.start.split('-').map(Number), da = new Date(a * DAY);
  let y = da.getUTCFullYear(), m = da.getUTCMonth(), s = 0, n = 0;
  for (let k = 0; k < 1000; k++) {
    const ms = Date.UTC(y, m, 1) / DAY, me = Date.UTC(y, m + 1, 1) / DAY; if (ms >= b) break;
    const ov = Math.min(b, me) - Math.max(a, ms), v = H.v[(y - y0) * 12 + m - (m0 - 1)];
    if (ov > 0 && v !== null && v !== undefined) { s += v * ov; n += ov; }
    m++; if (m > 11) { m = 0; y++; }
  }
  return n >= (b - a) / 2 ? s / n : null;
}
const rfAuto = (a, b) => rfAvg(a, b) ?? (DATA.rf ? DATA.rf.value : 2);
const rfNow = (a, b) => P.rf ?? rfAuto(a, b);
function renderAdvanced(parts, ALL) {
  $('btnAdv').setAttribute('aria-pressed', P.adv); $('adv').hidden = !P.adv;
  const rngs = parts.map(x => x.rng), a0 = Math.min(...rngs.map(r => r.anchor)), a1 = Math.max(...rngs.map(r => r.anchor));
  const rfShow = rngs.length ? rfNow(a0, Math.max(...rngs.map(r => r.end))) : rfNow();
  if (document.activeElement !== $('rf')) $('rf').value = Math.round(rfShow * 100) / 100;
  $('rfAuto').hidden = P.rf === null; $('rfAuto').textContent = T().rfAutoBtn; $('rfInfo').innerHTML = ik('rf');
  $('rf').title = P.rf === null ? T().rfAvg : '';
  if (!P.adv) return;
  setCap('tAdv', T().capAdv(a0 === a1 ? iso(a0) : `${iso(a0)}…${iso(a1)}`, iso(Math.max(...rngs.map(r => r.end)))));
  $('lblRf').textContent = T().rf; $('nAdv').textContent = T().nAdv;
  const rows = parts.flatMap(pt => pt.all.map((s, i) => ({ s, first: i === 0, a: advStats(s.f, pt.rng, P.rf) }))).filter(x => x.a);
  /* papildomi rodikliai (savininkas 2026-10-16 – nauji palyginimo rodikliai kaip papildomas vaizdas): grąža prieš valdymo mokestį ir grąža / didž. kritimas */
  rows.forEach(({ s, a }) => { const fee = typeof FEES !== 'undefined' && s.g ? FEES[`${s.f.provider}|${s.g.id}`] : null; a.fee = fee ?? null; a.gross = a.ann != null && fee != null ? a.ann + fee : null; a.calmar = a.ann != null && s.mdd ? a.ann / Math.abs(s.mdd) : null; });
  /* supaprastinta (savininkas 2026-10-16): 6 rodikliai, datos – užvedus pelę; geriausia reikšmė grupėje paryškinta */
  const L = lang === 'lt', mo = x => x ? iso(x.d).slice(0, 7) : '';
  const cols = [
    { h: T().thAnn, v: a => a.ann, f: v => fmtP(v, 1), hi: true },
    { h: T().thVol, v: a => a.vol, f: v => num(v, 1) + pctSfx(), hi: false, ik: 'vol' },
    { h: T().thSharpe, v: a => a.sharpe, f: v => num(v, 2), hi: true, ik: 'sharpe' },
    { h: T().thWorstM, v: a => a.worstM && a.worstM.v, f: v => fmtP(v, 1), hi: true, t: a => mo(a.worstM) },
    { h: T().thBestM, v: a => a.bestM && a.bestM.v, f: v => fmtP(v, 1), hi: true, t: a => mo(a.bestM) },
    { h: T().thPosM, v: a => a.posM, f: v => num(v, 0) + pctSfx(), hi: true, ik: 'posm' },
    { h: L ? 'Metinė grąža prieš mokestį' : 'Annualised return before fee', v: a => a.gross, f: v => fmtP(v, 1), hi: true, ik: 'gross' },
    { h: L ? 'Grąža / didž. kritimas' : 'Return / max fall', v: a => a.calmar, f: v => num(v, 2), hi: true, ik: 'calmar' },
  ];
  const best = new Map();                       // grupė → stulpelis → geriausia reikšmė
  parts.forEach(pt => { const rs = rows.filter(r => pt.all.includes(r.s)); best.set(pt, cols.map(c => { const vs = rs.map(r => c.v(r.a)).filter(v => v != null && isFinite(v)); return vs.length ? (c.hi ? Math.max(...vs) : Math.min(...vs)) : null; })); });
  const partOf = s => parts.find(pt => pt.all.includes(s));
  $('tAdv').innerHTML = `<thead><tr><th style="text-align:left">${T().thFund}</th>${cols.map(c => c.ik ? th(c.h, c.ik) : `<th>${c.h}</th>`).join('')}</tr></thead><tbody>`
    + rows.map(({ s, a, first }) => { const bv = best.get(partOf(s));
      return `<tr${ALL && first ? ' class="gstart"' : ''}><td class="name"><span class="sw" style="background:${colorOf(s.f.provider)}"></span>${labelOf(s.f.provider)}${ALL ? ` <span class="na">${groupLabel(s.g)}</span>` : ''}</td>`
        + cols.map((c, i) => { const v = c.v(a); if (v == null || !isFinite(v)) return '<td class="na">–</td>'; const tt = c.t ? c.t(a) : '';
          return `<td${bv && bv[i] === v && rows.length > 1 ? ' class="best"' : ''}${tt ? ` title="${tt}"` : ''}>${c.f(v)}</td>`; }).join('') + '</tr>'; }).join('') + '</tbody>';
  const src = DATA.rf && DATA.rf.source;
  if (src && !$('rfSrc')) $('rfInfo').insertAdjacentHTML('afterend', ` <a id="rfSrc" href="${src}" target="_blank" rel="noopener" style="font-size:13px"></a>`);
  if ($('rfSrc')) $('rfSrc').textContent = L ? '€STR šaltinis – Europos centrinis bankas ↗' : '€STR source – European Central Bank ↗';
}

/* ---------- eksportas ---------- */
const parseCell = t => {
  const raw = t.replace(/[\u00a0\u202f]/g, ' ').trim();
  if (!/^[−+-]?[\d ,.]+ ?%?\*?$/.test(raw)) return raw;
  let s = raw.replace('−', '-').replace('*', '').replace('%', '').replace('+', '').trim();
  s = lang === 'en' ? s.replace(/,/g, '') : s.replace(/ /g, '').replace(',', '.');
  return /^-?\d+(\.\d+)?$/.test(s) ? Number(s) : raw;
};
function tableToAoa(id) {
  const c = $(id).cloneNode(true); c.querySelectorAll('.info').forEach(n => n.remove());
  return [...c.rows].map(r => [...r.cells].map(x => parseCell(x.textContent)));
}
function loadScript(src) { return new Promise((ok, no) => { if (window.XLSX) return ok(); const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
/* „Dienos lentelė“: tas pats stulpelių ir fondų pavadinimų išdėstymas kaip senajame faile (pension_data_combined_YYYY-MM-DD.xlsx) */
const EXPORT_NAMES = {"ALLIANZ":[["2003-2009","Allianz D1 gimusiems 2003-2009 m."],["turto","Allianz S turto išsaugojimo"],["1961-1967","Allianz X1 gimusiems 1961–1967 m."],["1968-1974","Allianz X2 gimusiems 1968–1974 m."],["1975-1981","Allianz X3 gimusiems 1975–1981 m."],["1982-1988","Allianz Y1 gimusiems 1982–1988 m."],["1989-1995","Allianz Y2 gimusiems 1989–1995 m."],["1996-2002","Allianz Y3 gimusiems 1996–2002 m."]],"ARTEA":[["2003-2009","Artea pensija 2003-2009"],["1996-2002","Artea pensija 1996-2002"],["1989-1995","Artea pensija 1989-1995"],["1982-1988","Artea pensija 1982-1988"],["1975-1981","Artea pensija 1975-1981"],["1968-1974","Artea pensija 1968-1974"],["1961-1967","Artea pensija 1961-1967"],["turto","Artea pensijų turto išsaugojimo fondas"]],"GOINDEX":[["2003-2009","Goindex pensija 2003-2009"],["1996-2002","Goindex pensija 1996-2002"],["1989-1995","Goindex pensija 1989-1995"],["1982-1988","Goindex pensija 1982-1988"],["1975-1981","Goindex pensija 1975-1981"],["1968-1974","Goindex pensija 1968-1974"],["1961-1967","Goindex pensija 1961-1967"],["turto","Goindex pensijų turto išsaugojimo fondas"]],"LUMINOR":[["2003-2009","Luminor 2003-2009 tikslinės grupės pensijų fondas"],["1996-2002","Luminor 1996-2002 tikslinės grupės pensijų fondas"],["1989-1995","Luminor 1989-1995 tikslinės grupės pensijų fondas"],["1982-1988","Luminor 1982-1988 tikslinės grupės pensijų fondas"],["1975-1981","Luminor 1975-1981 tikslinės grupės pensijų fondas"],["1968-1974","Luminor 1968-1974 tikslinės grupės pensijų fondas"],["1961-1967","Luminor 1961-1967 tikslinės grupės pensijų fondas"],["turto","Luminor pensijų turto išsaugojimo fondas"]],"SEB":[["2003-2009","SEB pensija 2003-2009"],["1996-2002","SEB pensija 1996-2002"],["1989-1995","SEB pensija 1989-1995"],["1982-1988","SEB pensija 1982-1988"],["1975-1981","SEB pensija 1975-1981"],["1968-1974","SEB pensija 1968-1974"],["1961-1967","SEB pensija 1961-1967"],["turto","SEB turto išsaugojimo fondas"]],"SWEDBANK":[["2003-2009","Pensija 2003-2009"],["1996-2002","Pensija 1996-2002"],["1989-1995","Pensija 1989-1995"],["1982-1988","Pensija 1982-1988"],["1975-1981","Pensija 1975-1981"],["1968-1974","Pensija 1968-1974"],["1961-1967","Pensija 1961-1967"],["turto","Turto išsaugojimo pensijų fondas"]]};
function loadAssets() { return new Promise((ok, no) => { if (typeof ASSETS !== 'undefined') return ok(); const s = document.createElement('script'); s.src = 'assets.js?v=' + encodeURIComponent(DATA.generated); s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
async function exportDay() {
  const btn = $('btnXlsxDay'); btn.textContent = T().xlsxBusy; btn.disabled = true;
  try {
    await Promise.all([loadScript('https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'), loadAssets()]);
    const D = Math.min(Math.max(dayOf($('xlDate').value || iso(LATEST)), EARLIEST), LATEST);
    const rows = [['Fondo pavadinimas', 'Data', 'Vieneto vertė', 'Grynieji aktyvai']]; let eff = 0;
    DATA.providers.forEach(p => {
      rows.push([p.id]);
      (EXPORT_NAMES[p.id] || []).forEach(([gid, name]) => {
        const g = byId(gid), f = g && g.funds.find(x => x.provider === p.id), i = f ? lastOnOrBefore(f, D) : -1;
        if (i < 0) { rows.push([name, '', '', '']); return; }
        const a = ASSETS[f.name]; let j = a ? a.d.length - 1 : -1; while (j >= 0 && a.d[j] > f.d[i]) j--;
        eff = Math.max(eff, f.d[i]);
        rows.push([name, iso(f.d[i]), f.v[i], j >= 0 ? a.a[j] : '']);
      });
    });
    const wb = XLSX.utils.book_new(), ws = XLSX.utils.aoa_to_sheet(rows);
    ws['!cols'] = [{ wch: 40 }, { wch: 21.5 }, { wch: 21.5 }, { wch: 21.5 }]; ws['!freeze'] = false;   // kaip senajame faile – be užšaldytų eilučių
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
    XLSX.writeFile(wb, `pension_data_combined_${iso(eff)}.xlsx`);
  } catch (e) { alert(T().xlsxFail); }
  btn.disabled = false; btn.textContent = T().xlsxDay;
}
async function exportXlsx() {
  const btn = $('btnXlsx'); btn.textContent = T().xlsxBusy; btn.disabled = true;
  try {
    await loadScript('https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js');
    const wb = XLSX.utils.book_new();
    const info = [[T().siteTitle], [T().updated, DATA.generated], [T().dataUntil, iso(Math.max(...DATA.groups.map(x => groupEnd(x).end)))], [T().period, periodText()], [T().group, groupName(P.group)], [], [T().foot]];
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(info), 'Info');
    const sheets = [['Summary', 'tSum'], ['Return', 'tRet'], ['Relative to peers', 'tRelM'], ['Rank', 'tRank'], ['Annualized', 'tAnnM'], ['Overall ranking', 'tOv'], ['Metrics', 'tMetrics'], ['Calendar years', 'tCal'], ['Rolling', 'tRoll'], ['Rank by period', 'tQP'], ['Monthly heat map', 'tHm']];
    if (P.adv) sheets.push(['Advanced', 'tAdv']);
    sheets.filter(([, id]) => !(id === 'tOv' && document.getElementById('fcHost'))).forEach(([name, id]) => XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(tableToAoa(id)), name));   // III pakopa: vietoj bendro reitingo – mokesčio skaičiuoklė (feecalc.js)
    XLSX.writeFile(wb, `pension-funds-${iso(Math.max(...DATA.groups.map(x => groupEnd(x).end)))}.xlsx`);
  } catch (e) { alert(T().xlsxFail); }
  btn.disabled = false; btn.textContent = T().xlsx;
}
/* „Visa rinka“ Excel su tikromis formulėmis (auditas #53): pradiniai duomenys → skaičiavimai → 4 lentelės → metodika.
   Kiekvieną skaičių galima patikrinti: vertės ir datos – iš valdytojų, visa kita – Excel formulės. */
function marketBook() {
  const L = lang === 'lt', provs = marketProvs(), ref = provs.some(p => p.id === P.mref) ? P.mref : '';
  const peers = provs.filter(p => p.id !== ref), groups = DATA.groups;
  const S = L ? { calc: 'Skaičiavimai', vals: 'Vertės', ret: 'Grąža', rel: 'Palyginimas', rank: 'Vieta', ann: 'Metinė grąža', meth: 'Metodika ir šaltiniai', avg: 'Vidurkis', med: 'Konkurentų mediana', pavg: 'Konkurentų vidurkis' }
    : { calc: 'Calculations', vals: 'Values', ret: 'Return', rel: 'Relative', rank: 'Rank', ann: 'Annualized', meth: 'Methodology and sources', avg: 'Average', med: 'Peer median', pavg: 'Peer average' };
  const q = s => `'${s}'`;
  /* 1. Skaičiavimai: viena eilutė fondui */
  const hdr = L ? ['Grupė', 'Valdytojas', 'Fondas', 'Laikotarpio pradžia', 'Laikotarpio pabaiga', 'Pradžios vertės data', 'Pradžios vieneto vertė, €', 'Pabaigos vertės data', 'Pabaigos vieneto vertė, €', 'Grąža', 'Dienos', 'Metinė grąža']
    : ['Group', 'Manager', 'Fund', 'Period start', 'Period end', 'Start value date', 'Start unit value, €', 'End value date', 'End unit value, €', 'Return', 'Days', 'Annualized return'];
  if (REAL) hdr.push(L ? 'VKI pradžioje' : 'CPI at start', L ? 'VKI pabaigoje' : 'CPI at end');
  const step = L ? ['', '', '', 'Pasirinkto laikotarpio pradžia', 'Bendra paskutinė grupės diena', 'Paskutinė fondo vertė pradžios dieną ar prieš ją', '= vertė iš lapo „Vertės“ tą dieną', 'Paskutinė fondo vertė iki pabaigos', '= vertė iš lapo „Vertės“ tą dieną', '= pabaigos vertė ÷ pradžios vertė − 1', '= pabaiga − pradžia', '= (1 + grąža) ^ (365,25 ÷ dienos) − 1']
    : ['', '', '', 'Selected period start', 'Latest common day in the group', 'Fund’s last value on or before the start', '= value from sheet “Values” on that day', 'Fund’s last value up to the end', '= value from sheet “Values” on that day', '= end value ÷ start value − 1', '= end − start', '= (1 + return) ^ (365.25 ÷ days) − 1'];
  const calc = [hdr, step.map(x => x ? { v: x, s: 'step' } : null)], at = {}, used = [];
  groups.forEach(g => {
    const rng = g.rngM || rangeFor(g);
    provs.forEach(p => {
      const f = g.funds.find(x => x.provider === p.id), v = retOf(g, p.id, rng);
      if (!f || v === null) return;
      const s = seriesOf(f, rng.anchor, rng.end), r = calc.length + 1, d0 = Math.max(rng.anchor, f.d[0]), days = rng.end - d0;
      const vc = xlCol(used.length + 1), V = q(S.vals), look = (dc, val) => ({ t: 'n', f: `INDEX(${V}!${vc}:${vc},MATCH(${dc}${r},${V}!$A:$A,0))`, v: val, z: '0.0000' });
      const row = [groupLabel(g), p.label, f.name, xlDate(d0), xlDate(rng.end), xlDate(f.d[s.ia]), look('F', f.v[s.ia]), xlDate(f.d[s.ie]), look('H', f.v[s.ie])];
      const nom = f.v[s.ie] / f.v[s.ia] - 1;
      row.push(REAL ? xlF(`(I${r}/G${r})/(N${r}/M${r})-1`, v / 100, '0.00%') : xlF(`I${r}/G${r}-1`, nom, '0.00%'));
      row.push(xlF(`E${r}-D${r}`, days, '0'));
      row.push(xlF(`(1+J${r})^(365.25/K${r})-1`, Math.pow(1 + v / 100, 365.25 / days) - 1, '0.00%'));
      if (REAL) row.push(cpiAt(rng.anchor), cpiAt(f.d[s.ie]));
      calc.push(row); at[g.id + '|' + p.id] = r; used.push({ g, p, f, rng });
    });
  });
  /* 2. Vertės: pradiniai dienos duomenys (tik naudojami fondai, nuo laikotarpio pradžios) */
  const d0 = Math.min(...used.map(u => { const i = lastOnOrBefore(u.f, u.rng.anchor); return i >= 0 ? u.f.d[i] : u.f.d[0]; })), d1 = Math.max(...used.map(u => u.rng.end));
  const days = [...new Set(used.flatMap(u => u.f.d.filter(d => d >= d0 && d <= d1)))].sort((a, b) => a - b);
  const vals = [[L ? 'Data' : 'Date', ...used.map(u => `${groupLabel(u.g)} · ${u.p.label}`)]];
  const maps = used.map(u => new Map(u.f.d.map((d, i) => [d, u.f.v[i]])));
  days.forEach(d => vals.push([xlDate(d), ...maps.map(m => m.has(d) ? m.get(d) : null)]));
  /* 3. Lentelės: eilutės – grupės, stulpeliai – valdytojai */
  const C = q(S.calc), n = groups.length, last = n + 1, colOf = i => xlCol(i + 1);
  const cell = (g, p, c) => at[g.id + '|' + p.id] ? `${C}!${c}${at[g.id + '|' + p.id]}` : null;
  const valOf = (g, p, c) => { const r = at[g.id + '|' + p.id]; return r ? calc[r - 1][c === 'J' ? 9 : 11].v : null; };
  const grid = (c, extra) => {
    const t = [[L ? 'Grupė' : 'Group', ...provs.map(p => p.label), ...(extra ? [extra] : [])]];
    groups.forEach(g => t.push([groupLabel(g), ...provs.map(p => { const ref_ = cell(g, p, c); return ref_ ? xlF(ref_, valOf(g, p, c), '0.00%') : null; })]));
    t.push([S.avg, ...provs.map((p, i) => xlF(`AVERAGE(${colOf(i)}2:${colOf(i)}${last})`, meanOf(groups.map(g => valOf(g, p, c))), '0.00%'))]);
    return t;
  };
  const ret = grid('J', S.med), ann = grid('L');
  const peerCols = peers.map(p => colOf(provs.indexOf(p)));
  groups.forEach((g, k) => { const r = k + 2; const m = medianOf(peers.map(p => valOf(g, p, 'J'))); ret[r - 1].push(m == null ? null : xlF(`MEDIAN(${peerCols.map(c => c + r).join(',')})`, m, '0.00%')); });
  ret[n + 1].push(xlF(`AVERAGE(${colOf(provs.length)}2:${colOf(provs.length)}${last})`, meanOf(groups.map(g => medianOf(peers.map(p => valOf(g, p, 'J'))))), '0.00%'));
  const R = q(S.ret), rel = [], rank = [[L ? 'Grupė' : 'Group', ...provs.map(p => p.label)]];
  if (ref) {
    const rc = colOf(provs.findIndex(p => p.id === ref));
    rel.push([L ? `Grupė (${labelOf(ref)} minus)` : `Group (${labelOf(ref)} minus)`, ...peers.map(p => p.label), S.pavg]);
    groups.forEach((g, k) => { const r = k + 2, rv = valOf(g, provs.find(p => p.id === ref), 'J');
      rel.push([groupLabel(g), ...peers.map(p => { const v = valOf(g, p, 'J'); return v == null || rv == null ? null : xlF(`${R}!${rc}${r}-${R}!${colOf(provs.indexOf(p))}${r}`, rv - v, '0.00%'); }),
        rv == null ? null : xlF(`${R}!${rc}${r}-AVERAGE(${peerCols.map(c => `${R}!${c}${r}`).join(',')})`, rv - meanOf(peers.map(p => valOf(g, p, 'J'))), '0.00%')]); });
  } else {
    rel.push([L ? 'Grupė (valdytojas minus kitų mediana)' : 'Group (manager minus median of the others)', ...provs.map(p => p.label)]);
    groups.forEach((g, k) => { const r = k + 2;
      rel.push([groupLabel(g), ...provs.map((p, i) => { const v = valOf(g, p, 'J'), oth = provs.filter(o => o !== p); if (v == null) return null;
        return xlF(`${R}!${colOf(i)}${r}-MEDIAN(${oth.map(o => `${R}!${colOf(provs.indexOf(o))}${r}`).join(',')})`, v - medianOf(oth.map(o => valOf(g, o, 'J'))), '0.00%'); })]); });
  }
  const rl = rel[0].length - 1;
  rel.push([S.avg, ...Array.from({ length: rl }, (_, i) => xlF(`AVERAGE(${colOf(i)}2:${colOf(i)}${last})`, meanOf(rel.slice(1).map(x => x[i + 1] ? x[i + 1].v : null)), '0.00%'))]);
  groups.forEach((g, k) => { const r = k + 2;
    rank.push([groupLabel(g), ...provs.map((p, i) => valOf(g, p, 'J') == null ? null : xlF(`RANK(${R}!${colOf(i)}${r},${R}!$B${r}:$${colOf(provs.length - 1)}${r},0)`, rankOf(provs.map(o => ({ key: o.id, v: valOf(g, o, 'J') }))).map.get(p.id), '0')) ]); });
  rank.push([S.avg, ...provs.map((p, i) => xlF(`AVERAGE(${colOf(i)}2:${colOf(i)}${last})`, meanOf(rank.slice(1).map(x => x[i + 1] ? x[i + 1].v : null)), '0.0'))]);
  /* 4. Metodika */
  const meth = L ? [['Metodika ir šaltiniai'], [], ['Laikotarpis', periodText() + (P.gx ? ' · ' + T().gxBtn : '')], ['Duomenys iki', iso(LATEST)], ['Atsisiųsta', DATA.generated],
    ['Šaltinis', 'Valdytojų skelbiamos vieneto vertės (lapas „Vertės“) – patikrinamos valdytojų svetainėse.'], [],
    ['Grąža', 'Pabaigos vieneto vertė ÷ pradžios vieneto vertė − 1 (lapas „Skaičiavimai“, stulpelis J). Pradžios vertė – paskutinė vertė laikotarpio pradžios dieną arba prieš ją.' + (REAL ? ' Reali grąža: dar padalinta iš VKI pokyčio (M, N stulpeliai).' : '')],
    ['Metinė grąža', '(1 + grąža) ^ (365,25 ÷ dienos) − 1; dienos = laikotarpio pabaiga − pradžia (stulpeliai K, L).'],
    ['Mokesčiai', 'Vieneto vertės jau po valdymo mokesčio – mokesčiai antrą kartą neatimami.'],
    ['Palyginimas', ref ? `${labelOf(ref)} grąža minus kiekvieno konkurento grąža; paskutinis stulpelis – minus konkurentų vidurkis.` : 'Kiekvieno valdytojo grąža minus kitų valdytojų medianos toje grupėje (MEDIAN).'],
    ['Vieta', 'RANK: 1 – didžiausia grąža grupėje.'], ['Vidurkis', 'Paprastas grupių vidurkis (AVERAGE), tušti langeliai neskaičiuojami.'],
    ['Pastaba', 'Fondas be naujų duomenų (> 5 d. atsilikęs) arba neturintis vertės laikotarpio pradžioje – paliekamas tuščias. 2003–2009 fondai, pradėti ≤ 7 d. po laikotarpio pradžios už 1,00 €, skaičiuojami nuo pirmos vertės.']]
    : [['Methodology and sources'], [], ['Period', periodText() + (P.gx ? ' · ' + T().gxBtn : '')], ['Data until', iso(LATEST)], ['Downloaded', DATA.generated],
    ['Source', 'Unit values published by the managers (sheet “Values”) – can be checked on the managers’ websites.'], [],
    ['Return', 'End unit value ÷ start unit value − 1 (sheet “Calculations”, column J). Start value – the last value on or before the period start.' + (REAL ? ' Real return: also divided by the CPI change (columns M, N).' : '')],
    ['Annualized', '(1 + return) ^ (365.25 ÷ days) − 1; days = period end − start (columns K, L).'],
    ['Fees', 'Unit values are net of the management fee – fees are not deducted again.'],
    ['Relative', ref ? `${labelOf(ref)} return minus each peer’s return; last column – minus the peer average.` : 'Each manager’s return minus the median of the other managers in the group (MEDIAN).'],
    ['Rank', 'RANK: 1 – highest return in the group.'], ['Average', 'Simple average of groups (AVERAGE); empty cells are ignored.'],
    ['Note', 'A fund without new data (> 5 days behind) or without a value at the period start is left empty. 2003–2009 funds that started ≤ 7 days after the period start at €1.00 run from the first value.']];
  const wb = XLSX.utils.book_new(), add = (rows, name, w) => { const ws = XLSX.utils.aoa_to_sheet(rows); ws['!cols'] = w; XLSX.utils.book_append_sheet(wb, ws, name); };
  const wg = [{ wch: 22 }, ...provs.map(() => ({ wch: 11 })), { wch: 18 }];
  meth.splice(1, 0, [L ? 'Kaip patikrinti' : 'How to check', L ? 'Lapas „Vertės“ – valdytojų paskelbtos vieneto vertės (mėlynos). Lapas „Skaičiavimai“ – kiekvienam fondui pradžios ir pabaigos vertė paimama iš „Vertės“ (INDEX/MATCH pagal datą), iš jų – grąža ir metinė grąža. Lentelių lapai – nuorodos į „Skaičiavimai“ ir MEDIAN, RANK, AVERAGE.' : 'Sheet “Values” – unit values published by the managers (blue). Sheet “Calculations” – each fund’s start and end value is taken from “Values” (INDEX/MATCH by date), then return and annualized return. Table sheets – links to “Calculations” plus MEDIAN, RANK, AVERAGE.']);
  add(meth, S.meth, [{ wch: 16 }, { wch: 110 }]);
  add(ret, S.ret, wg); add(rel, S.rel, [{ wch: 30 }, ...Array(rl).fill({ wch: 11 })]); add(rank, S.rank, wg); add(ann, S.ann, wg);
  add(calc, S.calc, [{ wch: 22 }, { wch: 10 }, { wch: 40 }, ...Array(hdr.length - 3).fill({ wch: 13 })]);
  add(vals, S.vals, [{ wch: 11 }, ...used.map(() => ({ wch: 14 }))]);
  return wb;
}
/* Laikotarpio grąža stulpeliais (auditas #60): kiekvienas fondas ir pasirinkti indeksai, surikiuota, su reikšmėmis; tik vienai grupei */
function renderBars(parts) {
  const card = $('barCard'); if (!card) return;
  card.hidden = parts.length !== 1; if (card.hidden) return;
  const pt = parts[0], rows = pt.all.filter(s => s.ret !== null).map(s => ({ l: labelOf(s.f.provider), c: colorOf(s.f.provider), v: s.ret }))
    .concat(idxOf(pt).map(f => ({ l: f.label, c: f.color, v: idxStats(f, pt.rng, grpStart(pt.g)).ret, idx: true })).filter(x => x.v !== null && x.v !== undefined))
    .sort((a, b) => b.v - a.v);
  $('hBar').textContent = `${T().hBar} · ${groupName(P.group)}`; $('mBar').textContent = `${periodText()}: ${iso(pt.rng.anchor)} → ${iso(pt.rng.end)}`;
  const box = $('barChart'), W = box.clientWidth || 800, rh = 26, lw = Math.min(260, Math.max(110, W * 0.28)), vw = 70, H = rows.length * rh + 8;
  const lo = Math.min(0, ...rows.map(r => r.v)), hi = Math.max(0, ...rows.map(r => r.v)), span = (hi - lo) || 1;
  const X = v => lw + (v - lo) / span * (W - lw - vw - 8), esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  box.querySelectorAll('svg').forEach(n => n.remove());
  box._legend = [];
  box.insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(T().hBar)}">`
    + rows.map((r, i) => { const y = 4 + i * rh, x0 = X(Math.min(0, r.v)), w = Math.max(1, Math.abs(X(r.v) - X(0)));
      return `<text x="${lw - 8}" y="${y + rh / 2 + 4}" text-anchor="end" font-size="13" fill="var(--text)">${esc(r.l)}</text>`
        + `<rect x="${x0}" y="${y + 4}" width="${w}" height="${rh - 8}" rx="3" fill="${r.c}"${r.idx ? ' fill-opacity="0.45"' : ''}/>`
        + `<text x="${r.v >= 0 ? X(r.v) + 6 : X(0) + 6}" y="${y + rh / 2 + 4}" font-size="12" fill="var(--text-2)" style="font-variant-numeric:tabular-nums">${pct(r.v)}</text>`; }).join('')
    + `<line x1="${X(0)}" x2="${X(0)}" y1="0" y2="${H}" stroke="var(--axis)" stroke-width="1"/></svg>`);
}
/* Rodiklių lentelės Excel su formulėmis: kiekvienam fondui dienų vertės (laikotarpio ir visos istorijos), dienos grąža, aukščiausia vertė, kritimas;
   lentelė „Rodikliai“ – formulės, rodančios į tas dienas. Dienos – tos pačios kaip svetainėje (be „vienišų“ dienų). */
function metricsBook() {
  const L = lang === 'lt', parts = lastParts, wb = XLSX.utils.book_new();
  const S = L ? { met: 'Rodikliai', per: 'Laikotarpio dienos', all: 'Visa istorija', meth: 'Metodika ir šaltiniai' } : { met: 'Metrics', per: 'Period days', all: 'Full history', meth: 'Methodology and sources' };
  const blockHdr = L ? ['Data', 'Vieneto vertė, €', 'Dienos grąža', 'Aukščiausia iki šiol', 'Kritimas nuo aukščiausios'] : ['Date', 'Unit value, €', 'Daily return', 'Peak so far', 'Drawdown from peak'];
  const sheets = { per: [[], []], all: [[], []] };
  const block = (key, k, label, f, idx) => {          // fondo blokas: 5 stulpeliai + tarpas; grąžina {c: stulpelių raidės, r0, r1}
    const sh = sheets[key], b = k * 6, cs = [0, 1, 2, 3, 4].map(i => xlCol(b + i));
    sh[0][b] = label; blockHdr.forEach((h, i) => { sh[1][b + i] = h; });
    let peak = -Infinity;
    idx.forEach((i, j) => {
      const r = j + 3, row = sh[r - 1] = sh[r - 1] || [];
      peak = Math.max(peak, f.v[i]);
      row[b] = xlDate(f.d[i]); row[b + 1] = f.v[i];
      if (j) { const x = f.v[i] / f.v[idx[j - 1]] - 1; row[b + 2] = { t: x === 0 ? 's' : 'n', f: `IF(${cs[1]}${r}=${cs[1]}${r - 1},"",${cs[1]}${r}/${cs[1]}${r - 1}-1)`, v: x === 0 ? '' : x, z: '0.0000%' }; }
      row[b + 3] = j ? xlF(`MAX(${cs[3]}${r - 1},${cs[1]}${r})`, peak, '0.0000') : xlF(`${cs[1]}${r}`, peak, '0.0000');
      row[b + 4] = xlF(`${cs[1]}${r}/${cs[3]}${r}-1`, f.v[i] / peak - 1, '0.00%');
    });
    return { c: cs, r0: 3, r1: idx.length + 2 };
  };
  const hdr = L ? ['Grupė', 'Valdytojas', 'Fondas', 'Laikotarpio pradžia', 'Laikotarpio pabaiga', 'Laikotarpio grąža', 'Svyravimas (metinis)', 'Didžiausias kritimas', 'Fondo pradžia', 'Metinė grąža nuo pradžios', 'Svyravimas nuo pradžios', 'Didžiausias kritimas nuo pradžios']
    : ['Group', 'Manager', 'Fund', 'Period start', 'Period end', 'Period return', 'Volatility (annual)', 'Max drawdown', 'Fund start', 'Annual return since start', 'Volatility since start', 'Max drawdown since start'];
  if (REAL) hdr.push(L ? 'VKI pradžioje' : 'CPI at start', L ? 'VKI pabaigoje' : 'CPI at end');
  const met = [hdr], P1 = `'${S.per}'`, PA = `'${S.all}'`, pc = v => v == null ? null : v / 100;
  let k = 0;
  parts.forEach(pt => pt.all.forEach(s => {
    const f = s.f, sr = seriesOf(f, pt.rng.anchor, pt.rng.end), ieAll = lastOnOrBefore(f, pt.rng.end), r = met.length + 1, label = `${groupLabel(pt.g)} · ${labelOf(f.provider)}`;
    const row = [groupLabel(pt.g), labelOf(f.provider), f.name, xlDate(pt.rng.anchor), xlDate(pt.rng.end)];
    if (sr) {
      const bp = block('per', k, label, f, statIdx(f, sr.ia, sr.ie)), [cd, cv, cr, , cdd] = bp.c;
      row.push(REAL ? xlF(`(${P1}!${cv}${bp.r1}/${P1}!${cv}${bp.r0})/(N${r}/M${r})-1`, pc(s.ret), '0.00%') : xlF(`${P1}!${cv}${bp.r1}/${P1}!${cv}${bp.r0}-1`, pc(s.ret), '0.00%'));
      row.push(s.vol == null ? null : xlF(`STDEV(${P1}!${cr}${bp.r0 + 1}:${cr}${bp.r1})*SQRT(252)`, pc(s.vol), '0.00%'));
      row.push(xlF(`MIN(${P1}!${cdd}${bp.r0}:${cdd}${bp.r1})`, pc(s.mdd), '0.00%'));
    } else row.push(null, null, null);
    row.push(xlDate(f.d[0]));
    if (ieAll > 0) {
      const ba = block('all', k, label, f, statIdx(f, 0, ieAll)), [cd, cv, cr, , cdd] = ba.c;
      row.push(s.cagr == null ? null : xlF(`(${PA}!${cv}${ba.r1}/${PA}!${cv}${ba.r0})^(365.25/(${PA}!${cd}${ba.r1}-${PA}!${cd}${ba.r0}))-1`, pc(s.cagr), '0.00%'));
      row.push(s.volAll == null ? null : xlF(`STDEV(${PA}!${cr}${ba.r0 + 1}:${cr}${ba.r1})*SQRT(252)`, pc(s.volAll), '0.00%'));
      row.push(xlF(`MIN(${PA}!${cdd}${ba.r0}:${cdd}${ba.r1})`, pc(s.mddAll), '0.00%'));
    } else row.push(null, null, null);
    if (REAL) row.push(cpiAt(pt.rng.anchor), sr ? cpiAt(f.d[sr.ie]) : null);
    met.push(row); k++;
  }));
  const meth = L ? [['Metodika ir šaltiniai'], [], ['Laikotarpis', periodText()], ['Grupė', groupName(P.group)], ['Atsisiųsta', DATA.generated],
    ['Šaltinis', 'Valdytojų skelbiamos vieneto vertės (lapai „Laikotarpio dienos“ ir „Visa istorija“).'], [],
    ['Laikotarpio grąža', 'Paskutinė vertė ÷ pirmoji vertė − 1. Vertės jau po valdymo mokesčio.' + (REAL ? ' Reali: dar padalinta iš VKI pokyčio (M, N).' : '')],
    ['Svyravimas', 'Dienos grąžų imties standartinis nuokrypis (STDEV) × √252; dienos be vertės pokyčio neskaičiuojamos (tuščias langelis); jei pokyčių < 20 – nerodoma.'],
    ['Didžiausias kritimas', 'Mažiausia reikšmė stulpelyje „Kritimas nuo aukščiausios“ = vertė ÷ aukščiausia vertė iki tos dienos − 1.'],
    ['Metinė grąža nuo pradžios', '(paskutinė ÷ pirmoji vertė) ^ (365,25 ÷ dienos) − 1; rodoma, kai istorija ≥ 365 d.'],
    ['Dienos', 'Neįtrauktos dienos, kai vertę paskelbė tik vienas valdytojas (kaip svetainėje). Indeksų eilutės į šį failą neįtrauktos.']]
    : [['Methodology and sources'], [], ['Period', periodText()], ['Group', groupName(P.group)], ['Downloaded', DATA.generated],
    ['Source', 'Unit values published by the managers (sheets “Period days” and “Full history”).'], [],
    ['Period return', 'Last value ÷ first value − 1. Values are already net of the management fee.' + (REAL ? ' Real: also divided by the CPI change (M, N).' : '')],
    ['Volatility', 'Sample standard deviation of daily returns (STDEV) × √252; days without a value change are left empty; not shown with < 20 changes.'],
    ['Max drawdown', 'Lowest value in “Drawdown from peak” = value ÷ highest value so far − 1.'],
    ['Annual return since start', '(last ÷ first value) ^ (365.25 ÷ days) − 1; shown when the history is ≥ 365 days.'],
    ['Days', 'Days when only one manager published a value are excluded (as on the site). Index rows are not included in this file.']];
  // Kalendorinių metų grąža (auditas #53): lapas su metų pradžios ir pabaigos vertėmis + matrica su nuorodomis į jį
  const YS = L ? 'Metų vertės' : 'Year values', YC = L ? 'Kalendoriniai metai' : 'Calendar years', YQ = `'${YS}'`;
  const yv = [L ? ['Grupė', 'Valdytojas', 'Metai', 'Pradžios data', 'Pradžios vertė', 'Pabaigos data', 'Pabaigos vertė', 'Grąža', 'Dalis metų'] : ['Group', 'Manager', 'Year', 'Start date', 'Start value', 'End date', 'End value', 'Return', 'Part of year']];
  const yRows = [];
  parts.forEach(pt => pt.all.forEach(s => {
    const f = s.f, last = new Date(pt.rng.end * DAY).getUTCFullYear(), refs = {};
    for (let y = new Date(f.d[0] * DAY).getUTCFullYear(); y <= last; y++) {
      const ie = lastOnOrBefore(f, y === last ? pt.rng.end : Math.round(Date.UTC(y, 11, 31) / DAY));
      let ia = lastOnOrBefore(f, Math.round(Date.UTC(y - 1, 11, 31) / DAY)), part = false;
      if (ia < 0) { ia = 0; part = f.d[0] > Math.round(Date.UTC(y, 0, 7) / DAY); }
      if (ie <= ia) continue;
      const r = yv.length + 1;
      yv.push([groupLabel(pt.g), labelOf(f.provider), y, xlDate(f.d[ia]), f.v[ia], xlDate(f.d[ie]), f.v[ie], xlF(`G${r}/E${r}-1`, f.v[ie] / f.v[ia] - 1, '0.00%'), part || y === last ? (L ? 'taip' : 'yes') : '']);
      refs[y] = r;
    }
    yRows.push({ g: groupLabel(pt.g), p: labelOf(f.provider), refs });
  }));
  const yrs = [...new Set(yRows.flatMap(x => Object.keys(x.refs).map(Number)))].sort((a, b) => a - b);
  const ycal = [[L ? 'Grupė' : 'Group', L ? 'Valdytojas' : 'Manager', ...yrs]].concat(yRows.map(x => [x.g, x.p, ...yrs.map(y => x.refs[y] ? xlF(`${YQ}!H${x.refs[y]}`, yv[x.refs[y] - 1][7].v, '0.00%') : null)]));
  meth.push([], [L ? 'Kalendoriniai metai' : 'Calendar years', L ? 'Grąža = metų paskutinė vertė ÷ praėjusių metų paskutinė vertė − 1 (lapas „Metų vertės“). Jei fondas įsteigtas per metus – nuo pirmos vertės (dalis metų); paskutiniai metai – iki naujausios dienos.' : 'Return = last value of the year ÷ last value of the previous year − 1 (sheet “Year values”). If the fund started during the year – from its first value (part of year); the last year – to the latest day.']);
  const add = (rows, name, w) => { const ws = XLSX.utils.aoa_to_sheet(rows); if (w) ws['!cols'] = w; XLSX.utils.book_append_sheet(wb, ws, name); };
  add(meth, S.meth, [{ wch: 26 }, { wch: 110 }]);
  add(ycal, YC, [{ wch: 22 }, { wch: 10 }, ...yrs.map(() => ({ wch: 10 }))]); add(yv, YS, [{ wch: 22 }, { wch: 10 }, { wch: 6 }, { wch: 12 }, { wch: 10 }, { wch: 12 }, { wch: 10 }, { wch: 10 }, { wch: 10 }]);
  add(met, S.met, [{ wch: 22 }, { wch: 10 }, { wch: 40 }, ...Array(hdr.length - 3).fill({ wch: 14 })]);
  add(sheets.per, S.per); add(sheets.all, S.all);
  return wb;
}
async function exportMetricsXlsx() {
  const btn = $('btnMetXl'); btn.disabled = true;
  try { await loadScript('https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'); XLSX.writeFile(metricsBook(), `${lang === 'lt' ? 'Rodikliai' : 'Metrics'}_${P.group}_${iso(LATEST)}.xlsx`); }
  catch (e) { alert(T().xlsxFail); }
  btn.disabled = false;
}
const rowName = (s, g, ALL) => `${labelOf(s.f.provider)}${ALL ? ' · ' + groupLabel(g) : ''}`;
const fundName = (f, g) => `${groupLabel(g)} · ${labelOf(f.provider)}`;
const idxRows = (pt, ALL, cellsOf) => idxOf(pt).map(f => { const fs = idxSince(f, grpStart(pt.g)); return { label: f.label + (ALL ? ' · ' + groupLabel(pt.g) : ''), cells: cellsOf(fs, `${f.label} (${groupLabel(pt.g)})`) }; });
/* „Lyderiai ir judesiai“ (tSum): visų fondų grąža grupėse, lyderis / paskutinis / skirtumas – formulės */
XLB.set('tSum', async () => {
  const L = lang === 'lt', provs = marketProvs(), rows = [];
  DATA.groups.forEach(g => {
    const { end: gEnd, overallLast } = groupEnd(g); let anchor, end = gEnd;
    if (P.sumWin === 'sel') { const r = rangeFor(g, false); anchor = r.anchor; end = r.end; } else anchor = P.sumWin === '1w' ? gEnd - 7 : shiftMonths(gEnd, 1);
    const cells = provs.map(p => { const f = g.funds.find(x => x.provider === p.id); if (!f || isStale(f, overallLast)) return null; const s = seriesOf(f, anchor, end); return s ? { f, name: fundName(f, g), ia: s.ia, ie: s.ie, col: p.label } : null; });
    const vs = cells.map(c => c ? c.f.v[c.ie] / c.f.v[c.ia] - 1 : null), ok = vs.filter(v => v != null); if (ok.length < 2) return;
    const mx = Math.max(...ok), mn = Math.min(...ok), nm = v => provs[vs.indexOf(v)].label, rg = (r, a, b) => `${a}${r}:${b}${r}`, hd = (a, b) => `$${a}$3:$${b}$3`;
    rows.push({ label: groupLabel(g), cells, extra: [(r, a, b) => ({ f: `INDEX(${hd(a, b)},MATCH(MAX(${rg(r, a, b)}),${rg(r, a, b)},0))`, v: nm(mx) }), (r, a, b) => xlF(`MAX(${rg(r, a, b)})`, mx, '0.00%'),
      (r, a, b) => ({ f: `INDEX(${hd(a, b)},MATCH(MIN(${rg(r, a, b)}),${rg(r, a, b)},0))`, v: nm(mn) }), (r, a, b) => xlF(`MIN(${rg(r, a, b)})`, mn, '0.00%'), (r, a, b) => xlF(`(MAX(${rg(r, a, b)})-MIN(${rg(r, a, b)}))*100`, (mx - mn) * 100, '0.00')] });
  });
  return pairBook({ title: T().hSum.replace(/<[^>]+>/g, ''), cap: $('c_tSum') ? $('c_tSum').textContent : '', rowHdr: T().thGroup, cols: provs.map(p => p.label), rows,
    extraCols: [T().thLeader, L ? 'Lyderio grąža' : 'Leader return', T().thLagger, L ? 'Paskutinio grąža' : 'Last return', T().thSpread],
    meth: [[L ? 'Lyderis ir paskutinis' : 'Leader and last', L ? 'MAX ir MIN eilutėje, pavadinimas – INDEX(MATCH) iš antraštės; skirtumas – (MAX − MIN) × 100, procentiniais punktais. Fondai, > 5 d. neatnaujinę duomenų, neįtraukiami.' : 'MAX and MIN of the row, name – INDEX(MATCH) from the header; spread – (MAX − MIN) × 100, percentage points. Funds more than 5 days behind are excluded.'],
      [L ? 'Didžiausi dienos judesiai' : 'Largest daily moves', L ? 'Svetainės stulpeliai „didžiausias kilimas / kritimas per dieną“ – lape „Vertės“ galima patikrinti kiekvienos dienos pokytį (vertė ÷ ankstesnė vertė − 1).' : 'The site’s “largest daily rise / fall” columns can be checked in “Values” (value ÷ previous value − 1).']] });
});
/* „Bendras reitingas“ (tOv): grąžos (grupė × laikotarpis) → vietos (RANK) → suvestinė (COUNTIF / AVERAGE) */
XLB.set('tOv', async () => {
  if ($('ovG') && $('ovG').value !== 'all') return rbpBook('tOv');
  const L = lang === 'lt', provs = DATA.providers, pers = PERIOD_IDS.filter(p => P.ovP.has(p)), rows = [], np = provs.length, last = xlCol(np);
  DATA.groups.forEach(g => pers.forEach(per => { const rng = rangeAt(g, per);
    rows.push({ label: `${groupLabel(g)} · ${T().periods[per]}`, cells: provs.map(p => { if (retOf(g, p.id, rng) == null) return null; const f = g.funds.find(x => x.provider === p.id), s = seriesOf(f, rng.anchor, rng.end); return { f, name: fundName(f, g), ia: s.ia, ie: s.ie, col: p.label }; }),
      extra: [r => xlF(`COUNT(B${r}:${last}${r})`, provs.filter(p => retOf(g, p.id, rng) != null).length, '0'),
        r => { const n = provs.filter(p => retOf(g, p.id, rng) != null).length; return xlF(`IF(AND(${xlCol(np + 1)}${r}>=3${P.ovCommon ? `,${xlCol(np + 1)}${r}=${np}` : ''}),1,0)`, n >= 3 && (!P.ovCommon || n === np) ? 1 : 0, '0'); }] }); }));
  const SR = L ? 'Grąža' : 'Returns', SV = L ? 'Vietos' : 'Ranks', q = s => `'${s}'`, inc = xlCol(np + 2), first = 4, lastR = rows.length + 3;
  const ranks = [[L ? 'Vieta grupėje kiekvienu laikotarpiu' : 'Rank in the group for each period'], [L ? `RANK tarp tos eilutės fondų lape „${SR}“; tuščia, jei eilutė neįtraukta (< 3 fondai${P.ovCommon ? ' arba dalyvauja ne visi valdytojai' : ''}).` : `RANK among the row’s funds in “${SR}”; empty if the row is excluded (< 3 funds${P.ovCommon ? ' or not all managers present' : ''}).`],
    [L ? 'Grupė · laikotarpis' : 'Group · period', ...provs.map(p => p.label)]];
  const st = provs.map(() => ({ cmp: 0, first: 0, top2: 0, rs: 0 }));
  rows.forEach((r, i) => { const R = first + i, vals = r.cells.map((c, k) => ({ key: k, v: c ? c.f.v[c.ie] / c.f.v[c.ia] - 1 : null })), { map, n } = rankOf(vals), use = n >= 3 && (!P.ovCommon || n === np);
    ranks.push([r.label, ...provs.map((p, k) => { const c = xlCol(k + 1), v = use && map.has(k) ? map.get(k) : null; if (v != null) { const s = st[k]; s.cmp++; s.rs += v; if (v === 1) s.first++; if (v <= 2) s.top2++; }
      return { t: 'n', f: `IF(OR(${q(SR)}!${c}${R}="",${q(SR)}!${inc}${R}<>1),"",RANK(${q(SR)}!${c}${R},${q(SR)}!$B${R}:$${last}${R},0))`, v: v == null ? '' : v, z: '0' }; })]); });
  const list = provs.map((p, k) => ({ p, k, ...st[k], avg: st[k].cmp ? st[k].rs / st[k].cmp : null })).filter(x => x.cmp).sort((a, b) => a.avg - b.avg);
  const col = k => `${q(SV)}!$${xlCol(k + 1)}$${first}:$${xlCol(k + 1)}$${lastR}`;
  const sum = [[T().hOv.replace(/<[^>]+>/g, '')], [$('c_tOv') ? $('c_tOv').textContent : ''], [T().thRank, T().thFund, T().thCmp, T().thFirst, T().thFirstPct, T().thTop2, T().thAvgRank]];
  list.forEach((x, i) => { const r = i + 4; sum.push([xlF(`RANK(G${r},$G$4:$G$${list.length + 3},1)`, i + 1, '0'), x.p.label, xlF(`COUNT(${col(x.k)})`, x.cmp, '0'), xlF(`COUNTIF(${col(x.k)},1)`, x.first, '0'),
    xlF(`D${r}/C${r}`, x.first / x.cmp, '0.00%'), xlF(`COUNTIF(${col(x.k)},"<=2")/C${r}`, x.top2 / x.cmp, '0.00%'), xlF(`AVERAGE(${col(x.k)})`, x.avg, '0.00')]); });
  return pairBook({ title: L ? 'Grąža pagal grupę ir laikotarpį' : 'Return by group and period', cap: '', rowHdr: L ? 'Grupė · laikotarpis' : 'Group · period', cols: provs.map(p => p.label), rows, resName: SR,
    extraCols: [L ? 'Fondų sk.' : 'Funds', L ? 'Įtraukta (1 – taip)' : 'Included (1 – yes)'],
    pre: [{ name: L ? 'Rezultatas' : 'Result', rows: sum, w: [{ wch: 8 }, { wch: 16 }, ...Array(5).fill({ wch: 14 })] }, { name: SV, rows: ranks, w: [{ wch: 30 }, ...provs.map(() => ({ wch: 11 }))] }],
    meth: [[L ? 'Eiga' : 'Steps', L ? `1) „${SR}“ – kiekvieno valdytojo fondo grąža kiekvienoje grupėje ir laikotarpyje (formulės į „Skaičiavimai“). 2) „${SV}“ – RANK toje eilutėje (1 – didžiausia grąža). 3) „Rezultatas“ – palyginimų skaičius (COUNT), pirmų vietų (COUNTIF = 1), dalis 1–2 vietose (COUNTIF ≤ 2), vidutinė vieta (AVERAGE); bendra vieta – pagal vidutinę vietą.` : `1) “${SR}” – each manager’s fund return in each group and period (formulas to “Calculations”). 2) “${SV}” – RANK within the row (1 – highest return). 3) “Result” – comparisons (COUNT), firsts (COUNTIF = 1), share in places 1–2 (COUNTIF ≤ 2), average rank (AVERAGE); overall rank – by average rank.`],
      [L ? 'Lygios reikšmės' : 'Ties', L ? 'Svetainė vienodai grąžai suteikia skirtingas vietas pagal rūšiavimą, Excel RANK – vienodą; lygios grąžos (iki 0,01 %) pasitaiko itin retai.' : 'The site gives tied returns consecutive ranks by sort order, Excel RANK gives equal ranks; exact ties are very rare.']] });
});
/* Sharpe matrica (rmTable): metinė grąža iš vieneto verčių, svyravimas iš dienos grąžų (STDEV × √252), Sharpe = (grąža − €STR) ÷ svyravimas */
XLB.set('rmTable', async () => {
  const X = renderRiskTable.last; if (!X || !X.groups.length) return null;
  const L = lang === 'lt', { groups, provs, pts } = X, SA = L ? 'Metinė grąža' : 'Annualized return', SK = L ? 'Rizika' : 'Risk', SD = L ? 'Dienos grąžos' : 'Daily returns', q = s_ => `'${s_}'`;
  const items = [], rows = groups.map(g => ({ label: groupLabel(g), cells: provs.map(pr => { const p = pts.find(x => x.g === g && x.f.provider === pr.id); if (!p || !p.x) return null; const rr = rangeFor(g, false), s_ = seriesOf(p.f, rr.anchor, rr.end); if (!s_) return null;
    const days = p.f.d[s_.ie] - p.f.d[s_.ia]; if (days < 30) return null; items.push({ g, pr, p, s: s_, days, rf: rfNow(p.f.d[s_.ia], p.f.d[s_.ie]) }); return { f: p.f, name: fundName(p.f, g), ia: s_.ia, ie: s_.ie, col: pr.label, years: days / 365.25 }; }) }));
  /* dienos grąžos: tik dienos, kai skelbė ne vienas valdytojas (kaip svetainėje), ir nenulinės */
  const ixs = items.map(it => statIdx(it.p.f, it.s.ia, it.s.ie)), tot = ixs.reduce((a, b) => a + b.length, 0), daily = tot * 2 <= 120000;
  const dsh = daily ? [items.flatMap(it => [`${fundName(it.p.f, it.g)}: ${L ? 'data' : 'date'}`, L ? 'vertė' : 'value', L ? 'grąža' : 'return'])] : null;
  if (daily) { const H = Math.max(...ixs.map(x => x.length)); for (let k = 0; k < H; k++) { const r = k + 2; dsh.push(items.flatMap((it, i) => { const ix = ixs[i]; if (k >= ix.length) return [null, null, null]; const f = it.p.f, c = j => xlCol(i * 3 + j), x = k ? f.v[ix[k]] / f.v[ix[k - 1]] - 1 : null;
    return [xlDate(f.d[ix[k]]), { t: 'n', v: f.v[ix[k]], z: '0.0000' }, k ? (x !== 0 ? xlF(`IF(${c(1)}${r}=${c(1)}${r - 1},"",${c(1)}${r}/${c(1)}${r - 1}-1)`, x, '0.0000%') : { f: `IF(${c(1)}${r}=${c(1)}${r - 1},"",${c(1)}${r}/${c(1)}${r - 1}-1)`, v: '' }) : null]; })); } }
  const risk = [[L ? 'Grupė' : 'Group', L ? 'Valdytojas' : 'Manager', L ? 'Metinė grąža' : 'Annualized return', L ? 'Nerizikinga norma (€STR), %' : 'Risk-free rate (€STR), %', L ? 'Svyravimas, metinis' : 'Volatility p.a.', 'Sharpe']];
  const at = {};
  items.forEach((it, i) => { const r = i + 2, gi = groups.indexOf(it.g), pi = provs.indexOf(it.pr), ann = Math.pow(1 + it.p.y / 100, 365.25 / it.days) - 1, rc = `${xlCol(i * 3 + 2)}`, n = ixs[i].length + 1;
    at[gi + '|' + pi] = r;
    risk.push([groupLabel(it.g), it.pr.label, xlF(`${q(SA)}!${xlCol(pi + 1)}${4 + gi}`, ann, '0.00%'), { t: 'n', v: it.rf, z: '0.00' },
      daily ? xlF(`STDEV(${q(SD)}!$${rc}$3:$${rc}$${n})*SQRT(252)`, it.p.x / 100, '0.00%') : { t: 'n', v: it.p.x / 100, z: '0.00%' }, xlF(`(C${r}-D${r}/100)/E${r}`, (ann * 100 - it.rf) / it.p.x, '0.00')]); });
  const res = [[document.getElementById('hRisk') ? document.getElementById('hRisk').textContent : 'Sharpe'], [$('rmNote') ? $('rmNote').textContent : ''], [T().group, ...provs.map(p => p.label), T().rmBest]];
  groups.forEach((g, gi) => { const r = res.length + 1, cells = provs.map((p, pi) => { const k = at[gi + '|' + pi]; return k ? xlF(`${q(SK)}!F${k}`, risk[k - 1][5].v, '0.00') : null; }), vs = cells.map(c => c ? c.v : null), ok = vs.filter(v => v != null);
    res.push([groupLabel(g), ...cells, ok.length ? { f: `INDEX($B$3:$${xlCol(provs.length)}$3,MATCH(MAX(B${r}:${xlCol(provs.length)}${r}),B${r}:${xlCol(provs.length)}${r},0))`, v: provs[vs.indexOf(Math.max(...ok))].label } : null]); });
  return pairBook({ title: L ? 'Metinė grąža (Sharpe skaičiavimui)' : 'Annualized return (for Sharpe)', cap: periodText(), rowHdr: T().group, cols: provs.map(p => p.label), rows, resName: SA,
    pre: [{ name: L ? 'Rezultatas' : 'Result', rows: res, w: [{ wch: 16 }, ...provs.map(() => ({ wch: 11 })), { wch: 14 }] }, { name: SK, rows: risk, w: [{ wch: 16 }, { wch: 12 }, { wch: 13 }, { wch: 16 }, { wch: 13 }, { wch: 9 }] }],
    post: daily ? [{ name: SD, rows: dsh, w: items.flatMap(() => [{ wch: 11 }, { wch: 10 }, { wch: 10 }]) }] : [],
    meth: [['Sharpe', L ? `(metinė grąža − nerizikinga norma) ÷ metinis svyravimas (lapas „${SK}“). Metinė grąža = (1 + grąža) ^ (365,25 ÷ dienos) − 1.` : `(annualized return − risk-free rate) ÷ annualized volatility (sheet “${SK}”). Annualized return = (1 + return) ^ (365.25 ÷ days) − 1.`],
      [L ? 'Svyravimas' : 'Volatility', L ? `STDEV(dienos grąžų) × √252; ${daily ? `dienos grąžos – lape „${SD}“: praleidžiamos dienos, kai vertę paskelbė tik vienas valdytojas, ir dienos be pokyčio.` : 'dėl failo dydžio – reikšmės (dienos grąžos neįtrauktos; pasirinkite trumpesnį laikotarpį).'}` : `STDEV(daily returns) × √252; ${daily ? `daily returns – in “${SD}”: days when only one manager published and days without change are skipped.` : 'values due to file size (daily returns not included; choose a shorter period).'}`],
      [L ? 'Nerizikinga norma' : 'Risk-free rate', L ? 'Vidutinė €STR fondo laikotarpiu (ECB mėnesių vidurkiai, svertiniai pagal dienas); jei įvesta ranka – ji.' : 'Average €STR over the fund’s period (ECB monthly averages, day-weighted); or the manually entered rate.']] });
});
/* Vieta pagal laikotarpį (tQP; tOv, kai pasirinkta viena grupė): grąžos lentelė → RANK grupėje */
function rbpBook(tid) {
  const X = (renderRanksByPeriod.last || {})[tid]; if (!X) return null;
  const L = lang === 'lt', SR = L ? 'Grąža' : 'Returns', rows = [], blocks = [];
  X.gs.forEach(g => { const ps = marketProvs().filter(p => g.funds.some(f => f.provider === p.id)), r0 = rows.length;
    ps.forEach(p => rows.push({ label: `${p.label}${X.ALL ? ' · ' + groupLabel(g) : ''}`, cells: PERIOD_IDS.map(per => { const rng = rangeAt(g, per); if (retOf(g, p.id, rng) == null) return null; const f = g.funds.find(x => x.provider === p.id), s_ = seriesOf(f, rng.anchor, rng.end); return { f, name: fundName(f, g), ia: s_.ia, ie: s_.ie, col: T().periods[per] }; }) }));
    blocks.push({ g, ps, a: r0 + 4, b: rows.length + 3 }); });
  const rank = [[$('hQP') ? $('hQP').textContent : (L ? 'Vieta pagal laikotarpį' : 'Rank by period')], [$('c_' + tid) ? $('c_' + tid).textContent : ''], [L ? 'Valdytojas' : 'Manager', ...PERIOD_IDS.map(per => T().periods[per])]];
  blocks.forEach(B => B.ps.forEach((p, i) => { const R = B.a + i; rank.push([rows[R - 4].label, ...PERIOD_IDS.map((per, j) => { const c = xlCol(j + 1), rng = rangeAt(B.g, per), rk = rankOf(B.g.funds.map(f => ({ key: f.provider, v: retOf(B.g, f.provider, rng) }))), k = rk.map.get(p.id);
    return k && rk.n >= 2 ? xlF(`RANK('${SR}'!${c}${R},'${SR}'!$${c}$${B.a}:$${c}$${B.b},0)`, k, '0') : null; })]); }));
  return pairBook({ title: L ? 'Grąža pagal laikotarpį' : 'Return by period', cap: '', rowHdr: L ? 'Valdytojas' : 'Manager', cols: PERIOD_IDS.map(per => T().periods[per]), rows, resName: SR,
    pre: [{ name: L ? 'Rezultatas' : 'Result', rows: rank, w: [{ wch: 30 }, ...PERIOD_IDS.map(() => ({ wch: 11 }))] }],
    meth: [[L ? 'Vieta' : 'Rank', L ? `RANK tarp tos pačios grupės fondų tame laikotarpyje (lapas „${SR}“); kiekvienas laikotarpis baigiasi grupės paskutine diena.` : `RANK among the same group’s funds in that period (sheet “${SR}”); each period ends on the group’s latest day.`]] });
}
XLB.set('tQP', async () => rbpBook('tQP'));
XLB.set('tCal', async () => {
  const X = XS.cal, L = lang === 'lt'; if (!X) return null;
  const pc = (f, name, end) => { const c = calendarReturns(f, end); return X.years.map(y => c[y] ? { f, name, ia: c[y].ia, ie: c[y].ie, col: String(y), note: c[y].partial ? (L ? 'Nepilni metai – nuo fondo pradžios' : 'Partial year – since fund start') : (y === X.lastYear ? (L ? 'Metai iki šiol' : 'Year to date') : '') } : null); };
  const rows = X.calP.flatMap(({ pt, cal }) => [...cal.map(x => ({ label: rowName(x.s, pt.g, X.ALL), cells: pc(x.s.f, fundName(x.s.f, pt.g), pt.rng.end) })), ...idxRows(pt, X.ALL, (fs, n) => pc(fs, n, pt.rng.end))]);
  return pairBook({ title: L ? 'Kalendorinių metų grąža' : 'Calendar-year returns', cap: $('c_tCal') ? $('c_tCal').textContent : '', cols: X.years.map(y => y === X.lastYear ? (L ? `${y} (iki šiol)` : `${y} (YTD)`) : String(y)), rows,
    meth: [[L ? 'Metų grąža' : 'Year return', L ? 'Pradžia – paskutinė praėjusių metų gruodžio 31 d. ar ankstesnė vertė; pabaiga – paskutinė metų (einamiesiems – grupės paskutinės dienos) vertė.' : 'Start – last value on or before 31 Dec of the previous year; end – last value of the year (current year – the group’s latest day).']] });
});
XLB.set('tMon', async () => {
  const X = XS.mon, L = lang === 'lt'; if (!X) return null;
  const mn = T().monShort, row = (f, name, end) => { const mi = (monthlyReturns(f, end, true)[X.Y]) || {}, c = calendarReturns(f, end)[X.Y];
    return [...Array.from({ length: 12 }, (_, m) => m > X.lastM || !mi[m] ? null : { f, name, ia: mi[m][0], ie: mi[m][1], col: mn[m] }), c && !c.partial ? { f, name, ia: c.ia, ie: c.ie, col: String(X.Y) } : null]; };
  const rows = X.parts.flatMap(pt => pt.all.map(s => ({ label: rowName(s, pt.g, X.ALL), cells: row(s.f, fundName(s.f, pt.g), groupEnd(pt.g).end) })));
  return pairBook({ title: (L ? 'Mėnesių grąža, ' : 'Monthly returns, ') + X.Y, cap: $('c_tMon') ? $('c_tMon').textContent : '', cols: [...mn, X.Y === X.lastY ? (L ? 'Iki šiol' : 'YTD') : (L ? 'Metai' : 'Year')], rows,
    meth: [[L ? 'Mėnesio grąža' : 'Month return', L ? 'Pradžia – paskutinė ankstesnio mėnesio vertė; pabaiga – paskutinė mėnesio vertė.' : 'Start – last value of the previous month; end – last value of the month.']] });
});
XLB.set('tHm', async () => {
  const X = XS.hm, L = lang === 'lt'; if (!X) return null;
  const mi = monthlyReturns(X.f, X.end, true), cal = calendarReturns(X.f, X.end), name = fundName(X.f, X.g), mn = T().monShort;
  const rows = Object.keys(mi).map(Number).sort((a, b) => b - a).map(y => ({ label: String(y), cells: [...Array.from({ length: 12 }, (_, m) => mi[y][m] ? { f: X.f, name, ia: mi[y][m][0], ie: mi[y][m][1], col: mn[m] } : null), cal[y] ? { f: X.f, name, ia: cal[y].ia, ie: cal[y].ie, col: L ? 'Metai' : 'Year', note: cal[y].partial ? (L ? 'Nepilni metai' : 'Partial year') : '' } : null] }));
  return pairBook({ title: (L ? 'Mėnesių grąža: ' : 'Monthly returns: ') + name, cap: $('c_tHm') ? $('c_tHm').textContent : '', rowHdr: L ? 'Metai' : 'Year', cols: [...mn, L ? 'Metai' : 'Year'], rows });
});
XLB.set('tRoll', async () => {
  const X = XS.roll, L = lang === 'lt'; if (!X) return null;
  const H = [1, 3, 6, 12, 36, 60], lab = [T().thRet1m, T().thRet3m, T().thRet6m, T().thRet1y, T().thRet3y, T().thRet5y];
  const rows = X.parts.flatMap(pt => pt.all.map(s => { const end = groupEnd(pt.g).end, f = s.f, ie = lastOnOrBefore(f, end), r = rolling(f, end), name = fundName(f, pt.g);
    return { label: rowName(s, pt.g, X.ALL), cells: H.map((h, k) => { const st = shiftMonths(end, h), ia = lastOnOrBefore(f, st); return ia < 0 || f.d[0] > st || ie <= ia ? null : { f, name, ia, ie, col: lab[k], years: h > 12 ? h / 12 : null }; }),
      extra: r.r1 ? [r.r1.avg, r.r1.min, r.r1.max, r.r1.pos] : [] }; }));
  return pairBook({ title: L ? 'Grąža per paskutinius laikotarpius' : 'Trailing returns', cap: $('c_tRoll') ? $('c_tRoll').textContent : '', cols: lab, extraCols: [T().thR1avg, T().thR1min, T().thR1max, T().thR1pos], rows,
    meth: [[L ? 'Laikotarpiai' : 'Periods', L ? 'Pradžia – paskutinė vertė prieš N mėnesių nuo grupės paskutinės dienos; 3 ir 5 metų – metinė grąža.' : 'Start – last value N months before the group’s latest day; 3 and 5 years – annualized.'],
      [L ? '12 mėn. langai' : '12-month windows', L ? 'Paskutiniai 4 stulpeliai: visų slenkančių 12 mėn. laikotarpių (kiekvieną dieną) grąžos vidurkis, mažiausia, didžiausia ir teigiamų dalis – reikšmės, ne formulės (tūkstančiai langų).' : 'Last 4 columns: average, min, max and share positive of all rolling 12-month windows (daily) – values, not formulas (thousands of windows).']] });
});
['tRet', 'tRelM', 'tRank', 'tAnnM'].forEach(id => XLB.set(id, async () => ({ sheets: XLSX_SHIM.toXL(marketBook()) })));
async function exportMarketXlsx() {
  const btn = $('btnMxl'); btn.disabled = true;
  try { await loadScript('https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'); XLSX.writeFile(marketBook(), `${lang === 'lt' ? 'Visa_rinka' : 'Market'}_${iso(LATEST)}.xlsx`); }
  catch (e) { alert(T().xlsxFail); }
  btn.disabled = false;
}
function downloadPng() {
  const g = byId(P.group), tmp = document.createElement('div'), W = 1100, H = 520;
  const ctl = drawLineChart(tmp, chartState.series, chartState.x0, chartState.x1, { width: W, height: H, events: chartState.evs, unit: chartState.opt.unit, axisUnit: chartState.opt.axisUnit, mr: 150 });
  if (!ctl) return;
  const cs = getComputedStyle(document.documentElement), res = s => s.replace(/var\((--[\w-]+)\)/g, (_, k) => cs.getPropertyValue(k).trim() || '#888');
  const ser = new XMLSerializer(), inner = res([...ctl.svg.childNodes].map(n => ser.serializeToString(n)).join(''));
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;'), top = 64, bottom = 28;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H + top + bottom}" viewBox="0 0 ${W} ${H + top + bottom}" font-family="system-ui,Segoe UI,Arial,sans-serif">`
    + `<rect width="100%" height="100%" fill="${cs.getPropertyValue('--card').trim() || '#fff'}"/>`
    + `<text x="16" y="28" font-size="18" font-weight="600" fill="${cs.getPropertyValue('--text').trim()}">${esc(T().siteTitle)} – ${esc(groupLabel(g))}</text>`
    + `<text x="16" y="48" font-size="12" fill="${cs.getPropertyValue('--text-2').trim()}">${esc(P.zoom ? `${iso(chartState.x0)} → ${iso(chartState.x1)}` : periodText())} · ${esc(T().chartLabel)}</text>`
    + `<g transform="translate(0,${top})">${inner}</g>`
    + `<text x="16" y="${H + top + 18}" font-size="11" fill="${cs.getPropertyValue('--text-3').trim()}">${esc(location.host || '')} · ${esc(T().updated)} ${esc(DATA.generated)}</text></svg>`;
  const img = new Image();
  img.onload = () => {
    const c = document.createElement('canvas'); c.width = (W) * 2; c.height = (H + top + bottom) * 2;
    const x = c.getContext('2d'); x.scale(2, 2); x.drawImage(img, 0, 0);
    c.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `chart-${P.group}.png`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); });
  };
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

/* ---------- valdikliai ---------- */
function resetZoom() { P.zoom = null; P.cs = null; }   // laikotarpio ar grupės keitimas grąžina ir pradžią į laikotarpio pradžią
function buildControls() {
  const pe = $('periods');
  [...PRESET_IDS, 'custom'].forEach(id => {
    if (id === 'Q' || id === 'Y') {                    // išskleidžiami sąrašai: ketvirčiai ir kalendoriniai metai
      const sel = document.createElement('select'); sel.className = 'segsel'; sel.dataset.kind = id.toLowerCase();
      sel.addEventListener('change', () => { if (!sel.value) return; P.period = sel.value; resetZoom(); saveState(); syncAll(); });
      pe.appendChild(sel); return;
    }
    const b = document.createElement('button'); b.type = 'button'; b.dataset.id = id;
    b.addEventListener('click', () => {
      P.period = id; if (id === 'max') P.incTo = '';
      if (id === 'custom' && !P.from) { const e = groupEnd(DATA.groups[0]).end; P.from = iso(shiftMonths(e, 12)); P.to = iso(e); $('from').value = P.from; $('to').value = P.to; }
      resetZoom(); saveState(); syncAll();
    });
    pe.appendChild(b);
  });
  $('from').addEventListener('change', e => { P.from = e.target.value; normalizeDates('from'); $('from').value = P.from; $('to').value = P.to; P.period = 'custom'; resetZoom(); saveState(); syncAll(); });
  $('to').addEventListener('change', e => { if (P.period === 'max') { P.incTo = e.target.value; resetZoom(); saveState(); syncAll(); return; }   // „Visa istorija“ lieka, keičiasi tik pabaiga
    P.to = e.target.value; normalizeDates('to'); $('from').value = P.from; $('to').value = P.to; P.period = 'custom'; resetZoom(); saveState(); syncAll(); });
  $('group').addEventListener('change', e => { P.group = e.target.value; resetZoom(); saveState(); syncChips(); renderFunds(); });
  /* „N metų iki pabaigos“ (savininkas 2026-12-01): pasirinkus trukmę, pradžia = pabaiga − N metų (pabaiga – pasirinkta „Iki“ data arba paskutinė diena); keičiant pabaigą trukmė išlaikoma */
  const sp = $('spanN');
  if (sp) { $('lblSpan').textContent = spanT()[0]; sp.innerHTML = spanOpts();
    const applySpan = () => { const n = +sp.value; if (!n) return; const last = groupEnd(DATA.groups[0]).end, end = P.period === 'custom' && P.to ? Math.min(last, dayOf(P.to)) : last;
      P.to = iso(end); P.from = iso(shiftMonths(end, 12 * n)); normalizeDates('to'); $('from').value = P.from; $('to').value = P.to; P.period = 'custom'; resetZoom(); saveState(); syncAll(); };
    sp.addEventListener('change', applySpan); $('to').addEventListener('change', () => { if (+sp.value) applySpan(); }); $('from').addEventListener('change', () => { sp.value = ''; });
    $('periods').addEventListener('click', e => { if (e.target.closest('button') && e.target.closest('button').dataset.id !== 'custom') sp.value = ''; }); }

  $('hmProv').addEventListener('change', e => { P.hmProv = e.target.value; saveState(); renderHeatmap(byId(P.group === 'all' ? P.hmGroup : P.group), P.group === 'all'); });
  $('hmGroup').addEventListener('change', e => { P.hmGroup = e.target.value; saveState(); renderHeatmap(byId(P.hmGroup), true); });
  PERIOD_IDS.forEach(per => { const b = document.createElement('button'); b.type = 'button'; b.dataset.p = per;
    b.addEventListener('click', () => { if (P.ovP.has(per)) { if (P.ovP.size > 1) P.ovP.delete(per); } else P.ovP.add(per); saveState(); renderOverall(); });
    $('ovPers').appendChild(b); });
  Object.keys(OV_PRESETS).forEach(k => { const b = document.createElement('button'); b.type = 'button'; b.dataset.k = k;
    b.addEventListener('click', () => { P.ovP = new Set(OV_PRESETS[k]); saveState(); renderOverall(); });
    $('ovPreset').appendChild(b); });
  $('btnGx').addEventListener('click', () => { P.gx = !P.gx; saveState(); renderMarket(); });
  { const pb = $('periods'); if (pb && !$('ymPerNote')) { const nt = document.createElement('p'); nt.id = 'ymPerNote'; nt.className = 'note';
      nt.textContent = { lt: 'Šiame skirtuke – kalendoriniai metai ir mėnesiai, todėl laikotarpio jungiklis čia netaikomas; keičiasi tik grupė.', en: 'This tab shows calendar years and months, so the period switch does not apply here; only the group changes.', lv: 'Šajā cilnē – kalendārie gadi un mēneši, tāpēc perioda pārslēgs šeit netiek piemērots; mainās tikai grupa.', et: 'Sellel vahelehel on kalendriaastad ja -kuud, seega perioodi lüliti siin ei kehti; muutub ainult rühm.' }[ulang] || 'This tab shows calendar years and months, so the period switch does not apply here; only the group changes.';
      pb.after(nt); } }
  $('btnMxl').addEventListener('click', () => exportMarketXlsx());
  { const bx = $('btnMxl'), mk = (id, tx) => { const x = document.createElement('button'); x.type = 'button'; x.className = 'btn'; x.id = id; x.textContent = tx; return x; };
    const L4 = { lt: ['⤓ PNG – visos 4 lentelės', '⧉ Kopijuoti visas 4 (paveikslėlis)', 'Nukopijuota'], en: ['⤓ PNG – all 4 tables', '⧉ Copy all 4 (image)', 'Copied'], lv: ['⤓ PNG – visas 4 tabulas', '⧉ Kopēt visas 4 (attēls)', 'Nokopēts'], et: ['⤓ PNG – kõik 4 tabelit', '⧉ Kopeeri kõik 4 (pilt)', 'Kopeeritud'] }[ulang] || ['⤓ PNG – all 4 tables', '⧉ Copy all 4 (image)', 'Copied'];
    const bp = mk('btnM4png', L4[0]), bc = mk('btnM4cp', L4[1]); bx.after(' ', bp, ' ', bc);
    bp.addEventListener('click', async () => { bp.disabled = true; try { const bl = await fourPng(); const a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = `${T().hMarket.replace(/[^\p{L}\p{N}]+/gu, '_')}_${iso(LATEST)}.png`; a.click(); } catch (e) { console.warn(e); } finally { bp.disabled = false; } });
    bc.addEventListener('click', async () => { bc.disabled = true; try { const bl = await fourPng(); await navigator.clipboard.write([new ClipboardItem({ 'image/png': bl })]); const t0 = bc.textContent; bc.textContent = '✓ ' + L4[2]; setTimeout(() => { bc.textContent = t0; }, 1800); } catch (e) { console.warn(e); } finally { bc.disabled = false; } }); } $('btnMetXl').addEventListener('click', exportMetricsXlsx);
  $('mref').addEventListener('change', e => { P.mref = e.target.value; saveState(); renderMarket(); });
  $('chips').innerHTML = '';
  DATA.providers.forEach(p => {
    const c = document.createElement('button'); c.type = 'button'; c.className = 'chip'; c.dataset.id = p.id;
    c.innerHTML = `<i style="background:${colorOf(p.id)}"></i>${p.label}`;
    c.addEventListener('click', () => { if (P.provs.has(p.id)) { if (P.provs.size > 1) P.provs.delete(p.id); } else P.provs.add(p.id); syncChips(); saveState(); renderFunds(); });
    const hl = id => { P.hl = id; if (chartState && chartState.ctl) chartState.ctl.highlight(id || P.pin || null); };
    c.addEventListener('dblclick', () => { P.pin = P.pin === p.id ? null : p.id; if (!P.provs.has(p.id)) { P.provs.add(p.id); syncChips(); renderFunds(); } else drawChart(); });
    c.addEventListener('mouseenter', () => hl(p.id)); c.addEventListener('mouseleave', () => hl(null));
    c.addEventListener('focus', () => hl(p.id)); c.addEventListener('blur', () => hl(null));
    $('chips').appendChild(c);
  });
  ['sel', '1w', '1m'].forEach(w => { const b = document.createElement('button'); b.type = 'button'; b.dataset.w = w; b.addEventListener('click', () => { P.sumWin = w; saveState(); syncSumWin(); renderSummary(); }); $('sumWin').appendChild(b); });
  ['ret', 'diff'].forEach(v => { const b = document.createElement('button'); b.type = 'button'; b.dataset.v = v; b.addEventListener('click', () => { P.view = v; saveState(); syncView(); drawChart(); }); $('viewSeg').appendChild(b); });
  if (!matchMedia('(hover: none)').matches) {
    /* maketas 9 (savininkas 2026-11-10): užrašai linijų galuose matomi visada – paraštė nebekinta užvedus pelę */
  }
  $('diffRef').addEventListener('change', e => { P.diffRef = e.target.value; saveState(); drawChart(); });
  $('resetZoom').addEventListener('click', () => { P.zoom = null; drawChart(); });
  $('csSel').addEventListener('change', e => { P.cs = e.target.value || null; P.zoom = null; drawChart(); });
  $('btnEvents').addEventListener('click', () => { P.events = !P.events; $('btnEvents').setAttribute('aria-pressed', P.events); drawChart(); });
  $('btnCpi').addEventListener('click', () => { P.cpi = !P.cpi; saveState(); $('btnCpi').setAttribute('aria-pressed', P.cpi); drawChart(); });
  $('btnPng').addEventListener('click', downloadPng);
  $('idxChips').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; const k = b.dataset.idx; P.idx.has(k) ? P.idx.delete(k) : P.idx.add(k); saveState(); renderIdxChips(); renderFunds(); });
  $('btnAdv').addEventListener('click', () => { P.adv = !P.adv; saveState(); renderFunds(); });
  $('rf').addEventListener('input', e => { const v = parseFloat(e.target.value); if (isFinite(v)) { P.rf = v; saveState(); renderAdvanced(lastParts, P.group === 'all'); } });
  $('rfAuto').addEventListener('click', () => { P.rf = null; saveState(); renderAdvanced(lastParts, P.group === 'all'); });
  $('btnXlsx').addEventListener('click', exportXlsx);
  $('btnXlsxDay').addEventListener('click', exportDay);
  /* Dienos lentelė – tik Lietuvos II pakopai (savininkas 2026-11-19: ji skirta tik įklijuoti į jo II pakopos Excel; III, LV, EE puslapiuose rašė f0…f21) */
  if (typeof PL3 !== 'undefined' && PL3 || typeof PLX !== 'undefined' && PLX && PLX.c !== 'LT') $('btnXlsxDay').closest('.xlday').style.display = 'none';
  $('btnPrint').addEventListener('click', () => window.print());
  $('btnShare').addEventListener('click', async () => {
    const url = shareUrl(); history.replaceState(null, '', url.slice(url.indexOf('#')));
    try { await navigator.clipboard.writeText(url); } catch (e) { prompt(T().share, url); return; }
    const b = $('btnShare'); b.textContent = T().copied; setTimeout(() => { b.textContent = T().share; }, 1800);
  });
  document.addEventListener('click', e => {                           // „i“ paaiškinimai
    const pop = $('pop'), b = e.target.closest('.info');
    if (!b) { pop.style.display = 'none'; return; }
    e.stopPropagation(); if (pop.dataset.k === b.dataset.k && pop.style.display === 'block' && pop._b === b) { pop.style.display = 'none'; return; }
    const iv = T().info[b.dataset.k]; pop.textContent = typeof iv === 'function' ? iv() : iv; pop.dataset.k = b.dataset.k; pop._b = b; pop.style.display = 'block';
    const r = b.getBoundingClientRect(), w = pop.offsetWidth;
    pop.style.left = Math.max(8, Math.min(r.left + scrollX - 8, scrollX + document.documentElement.clientWidth - w - 8)) + 'px'; pop.style.top = (r.bottom + scrollY + 6) + 'px';
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') $('pop').style.display = 'none'; });
}
const CAL_OPTS = calOptions(LATEST, EARLIEST);
function syncCalSelects() {
  $('periods').querySelectorAll('select.segsel').forEach(sel => {
    const k = sel.dataset.kind, active = P.period.startsWith(k + ':');
    sel.innerHTML = `<option value="">${k === 'q' ? T().qPlace : T().yPlace}</option>` + CAL_OPTS[k].map(id => `<option value="${id}">${periodLabel(id)}</option>`).join('');
    sel.value = active ? P.period : ''; sel.classList.toggle('active', active);
  });
}
function syncChips() { const g = IS3 && P.group !== 'all' ? byId(P.group) : null; document.querySelectorAll('#chips .chip').forEach(c => { c.setAttribute('aria-pressed', P.provs.has(c.dataset.id)); c.hidden = !!g && !g.funds.some(f => f.provider === c.dataset.id); }); }   // III pakopa – tik pasirinktos kategorijos fondai
function syncView() {
  const sel = $('diffRef'), cur = P.diffRef;
  sel.innerHTML = `<option value="avg">${T().diffAvg}</option>` + marketProvs().map(p => `<option value="${p.id}">${p.label}</option>`).join(''); sel.value = cur; sel.hidden = P.view !== 'diff';
  $('diffFromLbl').hidden = P.view !== 'diff'; $('diffFromLbl').textContent = T().diffFrom; $('viewSeg').querySelectorAll('button').forEach(b => { b.textContent = T()['view' + b.dataset.v]; b.setAttribute('aria-pressed', b.dataset.v === P.view); }); }
function winLabel(w) { const v = T()['win' + w]; return typeof v === 'function' ? v(periodText()) : v; }
function syncSumWin() { $('sumWin').querySelectorAll('button').forEach(b => { b.textContent = winLabel(b.dataset.w); b.setAttribute('aria-pressed', b.dataset.w === P.sumWin); }); }
function labelControls() {
  // KPI eilutė (fondų / valdytojų skaičius) pašalinta – kolegoms tik triukšmas (savininkas 2026-10-16: „per daug painus“)
  $('periods').setAttribute('aria-label', T().period);
  $('periods').querySelectorAll('button').forEach(b => b.textContent = T().periods[b.dataset.id]);
  syncCalSelects();
  $('lblFrom').textContent = T().from; $('lblTo').textContent = T().to;
  ['from', 'to'].forEach(id => { $(id).min = iso(EARLIEST); $(id).max = iso(LATEST); });
  const sel = $('group'), cur = P.group; sel.innerHTML = `<option value="all">${T().allFunds}</option>` + DATA.groups.map(g => `<option value="${g.id}">${groupLabel(g)}</option>`).join(''); sel.value = cur;
  $('foot').textContent = T().foot;
  $('btnShare').textContent = T().share; $('btnXlsx').textContent = T().xlsx; $('btnXlsxDay').textContent = T().xlsxDay; $('btnXlsxDay').title = T().xlsxDayTip; $('xlDate').title = T().xlsxDayTip; $('xlDate').min = iso(EARLIEST); $('xlDate').max = iso(LATEST); if (!$('xlDate').value) $('xlDate').value = iso(LATEST); $('btnPrint').textContent = T().print;
  $('idxLbl').innerHTML = T().idxLbl + ik('idx'); renderIdxChips();
  $('btnCpi').textContent = T().cpiBtn; $('btnCpi').hidden = typeof CPI === 'undefined'; $('btnCpi').setAttribute('aria-pressed', !!P.cpi);
  $('btnEvents').textContent = T().eventsBtn; $('evInfo').innerHTML = ik('events'); $('resetZoom').textContent = T().resetZoom; $('btnPng').textContent = T().png; $('zoomHint').textContent = T().zoomHint;
  $('btnAdv').innerHTML = T().advBtn;
  { const bm = $('btnMore'), card = $('chartCard'); bm.textContent = lang === 'lt' ? '⚙ Daugiau nustatymų' : '⚙ More settings';   // retai naudojami nustatymai suskleisti (savininkas 2026-10-16: „per daug painus“)
    bm.onclick = () => { const on = !card.classList.contains('more'); card.classList.toggle('more', on); bm.setAttribute('aria-pressed', on); }; }
  addSubnav(['hMarket', 'hSum', 'hFund', 'hRisk', 'hYM', 'insTitle'].map((id, i) => ({ id, label: T().pnav[i] })).filter(x => x.id === 'hMarket' ? MKT : x.id !== 'insTitle' && x.id !== 'hSum').concat(document.getElementById('bmSec') && !IS3 && (!PX || (PX.c === 'LT' && PX.pl === 'II')) ? [{ id: 'bmTitle', label: lang === 'lt' ? 'Fondas prieš indeksą' : 'Fund vs benchmark' }] : []));   // + Indekso sekimas (site/bm.js)   // vidinė navigacija (auditas #43)
  syncSumWin(); syncView();
}
function syncAll() {
  { const pb = $('periodbar'); if (pb) { pb.classList.toggle('cust', P.period === 'custom'); pb.classList.toggle('incx', P.period === 'max');   // „Visa istorija“ – rodoma tik „Iki“ (pabaigos data)
    if (P.period === 'max') $('to').value = P.incTo || iso(groupEnd(DATA.groups[0]).end); else $('to').value = P.to; } }   // naujas dizainas: Nuo/Iki – tik pasirinktam laikotarpiui
  let rs = $('realSeg');   // nominali / reali grąža (patvirtinta idėja „Realioji grąža“, 2026-10-10)
  if (!rs && typeof CPI !== 'undefined') {
    rs = document.createElement('div'); rs.className = 'seg'; rs.id = 'realSeg'; rs.setAttribute('role', 'group');
    rs.innerHTML = '<button type="button" data-v="0"></button><button type="button" data-v="1"></button>';
    $('fgSeg').after(rs);   // matomas abiem vaizdais (anksčiau – paslėptoje „Viena grupė“ kortelėje)
    rs.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; P.real = b.dataset.v === '1'; saveState(); syncAll(); });
  }
  if (rs) {
    rs.querySelectorAll('button').forEach(b => { b.textContent = b.dataset.v === '1' ? T().realOn : T().realOff; b.setAttribute('aria-pressed', String(!!P.real === (b.dataset.v === '1'))); });
    const ks = Object.keys(CPI); rs.title = T().realTip(ks[ks.length - 1]);
    let rn = $('realNote'); if (!rn) { rn = document.createElement('p'); rn.className = 'note'; rn.id = 'realNote'; rn.style.cssText = 'margin:0 0 10px;padding:8px 12px;border-left:4px solid #b45309;background:rgba(180,83,9,.10);font-weight:600'; $('fgSeg').closest('.tools').after(rn); }
    rn.hidden = !P.real; rn.textContent = P.real ? T().realTip(ks[ks.length - 1]) : '';
  }
  $('periods').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === P.period));
  syncCalSelects();
  $('btnEvents').setAttribute('aria-pressed', P.events);
  $('printMeta').textContent = `${T().siteTitle} · ${groupName(P.group)} · ${periodText()} · ${T().updated} ${DATA.generated}`;
  renderSummary(); renderMarket(); renderFunds(); fitSticky();
}
// „Lyderiai ir atsilikėliai“ ir „Rinkos įžvalgos“ iš Rezultatų išimti (savininkas 2026-12-01: nenaudojami) – visose pakopose ir šalyse
['hSum', 'insTitle'].forEach(id => { const sm = $(id) && $(id).closest('section'); if (sm) { sm.removeAttribute('data-tab'); sm.hidden = true; } });
buildControls(); syncChips();
if (IS3) {   // III pakopa: Sharpe matricos (grupės × valdytojai) nėra – Sharpe yra „Papildomuose rodikliuose“; „Visa rinka“ – valdytojų vaizdu (žr. žemiau)
  [$('hRisk'), $('c_riskMap'), $('riskMap') && $('riskMap').closest('.card')].forEach(e => { if (e) e.hidden = true; });
  addStrings({ thFund: 'Fund' }, { thFund: 'Fondas' });
}
if (PX) {   // Baltijos šalys: „Visa rinka“ ir „Rinkos įžvalgos“ – baltic.html (vienodai visoms šalims); Lietuvos įvykiai kitoms šalims netinka
  (PX.pl === 'II' ? [] : ['insTitle']).concat(MKT ? [] : ['hMarket']).forEach(id => { const sm = $(id) && $(id).closest('section'); if (sm) { sm.removeAttribute('data-tab'); sm.hidden = true; } });
  if (MKT) { const sm = $('hMarket').closest('section'); sm.hidden = false; sm.setAttribute('data-tab', 'market'); }
  if (PX.c !== 'LT') {                                  // LV/EE grupės – ne amžiaus, o rizikos / akcijų dalies: tekstuose „amžiaus grupė“ → „grupė“
    const fix = x => typeof x === 'string' ? x.replace(/amžiaus (grup)/g, '$1').replace(/Amžiaus grup/g, 'Grup').replace(/\bage (group)/g, '$1').replace(/\bAge group/g, 'Group') : x;
    ['lt', 'en'].forEach(l => Object.keys(I18N[l]).forEach(k => { const v = I18N[l][k]; I18N[l][k] = typeof v === 'function' ? (...a) => fix(v(...a)) : fix(v); }));
  }
}
if (IS3) {                                              // „Visa rinka“: valdytojai × grupės (LV/EE ir Lietuvos III pakopa – valdytojas grupėje turi kelis fondus)
  if (!PX || PX.c === 'LT') DATA.providers.forEach(p => { p.m = p.m || labelOfMgr(p.brand); });   // Lietuvos III pakopa: stulpelis – valdytojas
  if (!PX || PX.c === 'LT') {                          // III pakopos grupės – kategorijos, ne amžiaus grupės
    const fix = x => typeof x === 'string' ? x.replace(/amžiaus grupėje/g, 'kategorijoje').replace(/amžiaus (grup)/g, '$1').replace(/Amžiaus grup/g, 'Grup').replace(/\bage (group)/g, '$1').replace(/\bAge group/g, 'Group') : x;
    ['lt', 'en'].forEach(l => Object.keys(I18N[l]).forEach(k => { const v = I18N[l][k]; I18N[l][k] = typeof v === 'function' ? (...a) => fix(v(...a)) : fix(v); }));
  }
  {
    MK = mkBuild();
    document.body.classList.add('bxmk');
    addStrings({ gxOff: 'Each fund from the period start', gxCommon: 'Common start of all managers', gxOf: m => `Since ${m} start`, gxLbl: 'Start:',
      gxNoteC: d => `“Common start” is on: the whole table is measured from ${d} – the date by which every manager had a fund in each of its groups (or from the period start, if later).`,
      gxNoteM: (m, d) => `“Since ${m} start” is on: the whole table is measured from ${d} – the date by which ${m} had a fund in every group where it has one (or from the period start, if later). Funds that started later show “–”.` },
      { gxOff: 'Kiekvienas fondas nuo laikotarpio pradžios', gxCommon: 'Nuo bendros visų valdytojų pradžios', gxOf: m => `Nuo ${m} pradžios`, gxLbl: 'Pradžia:',
      gxNoteC: d => `Įjungta „Nuo bendros pradžios“: visa lentelė skaičiuojama nuo ${d} – dienos, kai fondą jau turėjo visi valdytojai kiekvienoje savo grupėje (arba nuo laikotarpio pradžios, jei ji vėlesnė).`,
      gxNoteM: (m, d) => `Įjungta „Nuo ${m} pradžios“: visa lentelė skaičiuojama nuo ${d} – dienos, kai ${m} jau turėjo fondą kiekvienoje grupėje, kurioje jį turi (arba nuo laikotarpio pradžios, jei ji vėlesnė). Vėliau pradėję fondai rodomi „–“.` });
    try { MK.gxm = localStorage.getItem(STKEY + 'gxm') || 'common'; } catch (e) { MK.gxm = 'common'; }
    const mName = id => { const r = MK.reps.find(p => p.id === id); return r ? r.m || r.label : ''; };
    const gxLabels = () => { [['lt'], ['en']].forEach(([l]) => { const S = I18N[l], m = mName(MK.gxm);
      S.gxBtn = MK.gxm === 'common' ? S.gxCommon : S.gxOf(m); S.gxNote = MK.gxm === 'common' ? S.gxNoteC : d => S.gxNoteM(m, d); }); };
    const gl = document.createElement('label'); gl.className = 'field'; gl.innerHTML = '<span id="gxLbl"></span> <select id="gxSel"></select>';
    $('btnGx').before(gl); $('btnGx').style.display = 'none';
    $('gxSel').addEventListener('change', e => { const v = e.target.value; P.gx = v !== 'off'; if (P.gx) MK.gxm = v; try { localStorage.setItem(STKEY + 'gxm', MK.gxm); } catch (er) {} saveState(); renderMarket(); });
    MK.gxUi = () => { gxLabels(); $('gxLbl').textContent = T().gxLbl;
      const R = { overallLast: LATEST }, mx = xs => { xs = xs.filter(x => x != null); return xs.length ? Math.max(...xs) : null; };
      // viena data visai lentelei (savininkas 2026-10-21: „kad visa lentelė būtų pagal vieną datą, kaip Lietuvoje“): vėliausia iš grupių pradžių
      MK.gxD = { common: mx(DATA.groups.map(g => mkStart(g, R))) };
      const ms = MK.reps.map(p => ({ p, d: (MK.gxD[p.id] = mx(DATA.groups.map(g => mkStartOf(g, p.id, R)))) })).filter(x => x.d != null).sort((x, y) => x.d - y.d);
      $('gxSel').innerHTML = `<option value="off">${T().gxOff}</option><option value="common">${T().gxCommon}${MK.gxD.common != null ? ` (${iso(MK.gxD.common)})` : ''}</option>`
        + ms.map(({ p, d }) => `<option value="${p.id}">${T().gxOf(p.m || p.label)} (${iso(d)})</option>`).join('');
      $('gxSel').value = P.gx ? MK.gxm : 'off'; };
    addStrings({ hMarket: 'Whole market: return and rank by group' }, { hMarket: 'Visa rinka: grąža ir vieta pagal grupes' });
    addStrings({ ovCommonOn: 'Only where all the group’s managers take part', ovCommonNote: 'Younger funds take part in fewer comparisons than the others, so their shares are based on a different set. “Only where all the group’s managers take part” keeps just the comparisons in which every manager with a fund in that group has a result for the period.' },
      { ovCommonOn: 'Tik kur dalyvauja visi grupės valdytojai', ovCommonNote: 'Jaunesni fondai dalyvauja mažiau palyginimų nei kiti, todėl jų dalys skaičiuojamos iš kitokio rinkinio. „Tik kur dalyvauja visi grupės valdytojai“ palieka tik tuos palyginimus, kuriuose rezultatą tam laikotarpiui turi kiekvienas valdytojas, turintis fondą toje grupėje.' });
    { const CAT = !PX || PX.c === 'LT';                  // Lietuvos III pakopa – kategorijos, LV/EE – grupės
      addStrings({ fsAnnN: n => `${n}-year average annual return`, fsAnnY: y => `Average annual return (${y} years)` }, { fsAnnN: n => `${n} metų vidutinė metinė grąža`, fsAnnY: y => `Vidutinė metinė grąža (${y} m.)` });
      addStrings({ fsLayC: 'Compact', fsLayM: 'Managers in columns', thMgr: 'Manager', fsRetC: 'Return', fsRankC: 'Rank', hAnnMC: 'Annualized return', fsCatMed: CAT ? 'Category median' : 'Group median', fsMgrAvg: 'Manager averages in the ' + (CAT ? 'category' : 'group'),
        fsNoteC: 'Row = fund, sorted from the best return; the period is the one chosen above. Each fund is compared with all the other funds of its ' + (CAT ? 'category' : 'group') + ': rank 1 = highest return. Average annual return is shown only for periods of 1 year or longer. “–” = the fund did not exist at the start of the period or has no fresh data.' },
        { fsLayC: 'Kompaktiškai', fsLayM: 'Valdytojai stulpeliuose', thMgr: 'Valdytojas', fsRetC: 'Grąža', fsRankC: 'Vieta', hAnnMC: 'Metinė grąža', fsCatMed: CAT ? 'Kategorijos mediana' : 'Grupės mediana', fsMgrAvg: CAT ? 'Valdytojų vidurkiai kategorijoje' : 'Valdytojų vidurkiai grupėje',
        fsNoteC: 'Eilutė – fondas, surikiuota nuo geriausios grąžos; laikotarpis – pasirinktas viršuje. Kiekvienas fondas lyginamas su visais kitais savo ' + (CAT ? 'kategorijos' : 'grupės') + ' fondais: vieta 1 – didžiausia grąža. Vidutinė metinė grąža rodoma tik 1 metų ir ilgesniam laikotarpiui. „–“ = fondo laikotarpio pradžioje dar nebuvo arba nėra naujų duomenų.' });
      addStrings({ mkFund: CAT ? 'Each fund by category' : 'Each fund by group', mkFundXl: 'Every fund’s tables with the unit values used and Excel formulas', fsMedO: 'Median of others',
        fsRel: 'Compared with the other funds, pp', fsRank: CAT ? 'Rank in category (1 = best return)' : 'Rank in group (1 = best return)', fsN: 'funds',
        fsNote: CAT ? 'Row = fund, column = manager; the period is the one chosen above. Each fund is compared with all the other funds of its category: rank 1 = highest return, “compared with the other funds” = the fund’s return minus the median return of the other funds in the category. Average row: simple average of the manager’s funds in the category; asset-weighted row – weighted by the funds’ latest net assets. “–” = the fund did not exist at the start of the period or has no fresh data.'
          : 'Row = fund, column = manager; the period is the one chosen above. Each fund is compared with all the other funds of its group: rank 1 = highest return, “compared with the other funds” = the fund’s return minus the median return of the other funds in the group. Average row: simple average of the manager’s funds in the group; asset-weighted row – weighted by the funds’ latest net assets. “–” = the fund did not exist at the start of the period or has no fresh data.' },
        { mkFund: CAT ? 'Kiekvienas fondas pagal kategoriją' : 'Kiekvienas fondas pagal grupę', mkFundXl: 'Kiekvieno fondo lentelės su naudotomis vieneto vertėmis ir Excel formulėmis', fsMedO: 'Kitų mediana',
        fsRel: 'Palyginimas su kitais fondais, p. p.', fsRank: CAT ? 'Vieta kategorijoje (1 = geriausia grąža)' : 'Vieta grupėje (1 = geriausia grąža)', fsN: 'fondai',
        fsNote: CAT ? 'Eilutė – fondas, stulpelis – valdytojas; laikotarpis – pasirinktas viršuje. Kiekvienas fondas lyginamas su visais kitais savo kategorijos fondais: vieta 1 – didžiausia grąža, „palyginimas su kitais fondais“ – fondo grąža minus kitų tos kategorijos fondų grąžų medianos. Vidurkio eilutė – paprastas valdytojo fondų kategorijoje vidurkis; svertinio – pasvertas pagal fondų paskutinius grynuosius aktyvus. „–“ = fondo laikotarpio pradžioje dar nebuvo arba nėra naujų duomenų.'
          : 'Eilutė – fondas, stulpelis – valdytojas; laikotarpis – pasirinktas viršuje. Kiekvienas fondas lyginamas su visais kitais savo grupės fondais: vieta 1 – didžiausia grąža, „palyginimas su kitais fondais“ – fondo grąža minus kitų tos grupės fondų grąžų medianos. Vidurkio eilutė – paprastas valdytojo fondų grupėje vidurkis; svertinio – pasvertas pagal fondų paskutinius grynuosius aktyvus. „–“ = fondo laikotarpio pradžioje dar nebuvo arba nėra naujų duomenų.' }); }
    // „Visi valdytojo fondai“ ir „Didžiausias fondas“ mygtukai išimti (savininkas 2026-11-19: „nelabai naudingi, nereikalingi“) – lieka tik „Kiekvienas fondas“;
    // galioja ir LV/EE (tas pats kodas). Valdytojų vaizdo kodas (mkBuild all/big) paliktas – juo dar naudojasi „Pradžia“ (gxUi) ir bendras reitingas.
    MK.mode = 'fund';
    const rm = renderMarket, ro = renderOverall, xm = exportMarketXlsx, ox = XLB.get('tOv');
    renderMarket = () => { const FM = MK.mode === 'fund', grid = $('mGrid');
      grid.classList.toggle('one', FM); ['btnM4png', 'btnM4cp'].forEach(id => { const e = $(id); if (e) e.hidden = FM; });   // keturių lentelių paveikslėlis – ne šiam vaizdui
      grid.querySelectorAll(':scope > [data-m]').forEach(d => { d.hidden = (d.dataset.m === 'fund') !== FM; });
      if (FM) { MK.mode = 'all'; withMk(MK.gxUi); MK.mode = 'fund'; renderFundM(); } else withMk(() => { MK.gxUi(); rm(); });
      const xb = $('btnMxl'); xb.disabled = false; xb.title = FM ? T().mkFundXl : T().mxlTip; };
    renderOverall = () => withMk(ro);
    exportMarketXlsx = () => MK.mode === 'fund' ? fsExport() : withMkA(xm);
    if (ox) XLB.set('tOv', async () => MK.mode === 'all' ? null : withMkA(ox));   // „Visi fondai“ – Excel tik su lentelės reikšmėmis
  }
  if (!PX || PX.c === 'LT') addStrings({ hMarket: 'Whole market: return and rank by category' }, { hMarket: 'Visa rinka: grąža ir vieta pagal kategorijas' });
}
if (!IS3 && !PX) {   // LT II (savininkas 2026-12-01): heatmap lentelės – pirmos, kortelės – po jomis; „Bendra reitingų lentelė“ nenaudojama nei II, nei III pakopoje
  const pc = $('pcCards'), mg = $('mGrid'), ow = document.querySelector('.ovwrap'); if (pc && mg) { mg.after(pc); pc.style.margin = '22px 0 18px'; } if (ow) ow.hidden = true;
}
if (PX && PX.c !== 'LT') { ['btnEvents', 'evInfo'].forEach(id => { if ($(id)) $(id).style.display = 'none'; }); P.events = false; }
renderHeader(PX ? PX.page : IS3 ? 'performance3' : 'performance', () => { labelControls(); syncAll(); });
labelControls();
$('from').value = P.from; $('to').value = P.to;
syncAll();
let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { chartState && drawChart(); fgPaint(); renderRiskMap(); renderBars(lastParts); RDD && RDD.paint(); fitSticky(); }, 120); });

/* paaiškinimai naujiems rodikliams */
/* LV/EE kopijose infliacija – tos šalies Eurostat SVKI (build_baltic_perf: cpi[šalis]), ne Lietuvos (savininkas 2026-11-11) */
if (PX && PX.c !== 'LT') { const N = { LV: ['Latvia', 'Latvian', 'Latvija', 'Latvijos'], EE: ['Estonia', 'Estonian', 'Estija', 'Estijos'] }[PX.c];
  if (N) { Object.assign(I18N.en, { cpiLine: `Inflation (HICP, ${N[0]})`, realTip: m => `Real return = nominal return adjusted for ${N[1]} inflation (harmonised index of consumer prices, Eurostat; latest month ${m}). Applies only to the return line charts and their tables; the return tables (heatmap), risk and year tables stay nominal. Switched off again on each visit.` });
    Object.assign(I18N.lt, { cpiLine: `Infliacija (SVKI, ${N[2]})`, realTip: m => `Reali grąža = nominali grąža, atėmus ${N[3]} infliaciją (suderintas vartotojų kainų indeksas, Eurostat; paskutinis mėnuo ${m}). Taikoma tik linijinėms grąžų diagramoms ir jų lentelėms; grąžų lentelės (heatmap), rizika ir metų lentelės lieka nominalios. Kiekvieną apsilankymą vėl išjungiama.` }); } }
Object.assign(I18N.lt.info, { gross: 'Metinė grąža + dabartinis valdymo mokestis (Lietuvos banko sąrašas). Parodo, kaip sekėsi investuoti prieš mokestį – kiek skirtumą tarp fondų lemia mokestis, o kiek investavimas. Apytikslė: mokestis laikomas pastoviu visą laikotarpį.', calmar: 'Metinė grąža ÷ didžiausio kritimo laikotarpyje dydis (Calmar koeficientas). Kuo didesnis, tuo daugiau grąžos gauta už patirtą didžiausią nuosmukį.' });
Object.assign(I18N.en.info, { gross: 'Annualised return + current management fee (Bank of Lithuania list). Shows investment results before the fee – how much of the gap between funds comes from the fee and how much from investing. Approximate: the fee is assumed constant over the period.', calmar: 'Annualised return ÷ size of the largest fall in the period (Calmar ratio). Higher = more return for the worst drawdown suffered.' });
