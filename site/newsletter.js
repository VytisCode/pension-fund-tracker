/* „Naujienlaiškis“ (savininkas 2026-12-04): mėnesio KRI laiško juodraštis iš dashboard duomenų – tik II pakopa, lietuviškai.
   Rinkų indeksai – data_nl.js (build_site.build_newsletter iš data/market_indexes.csv: Solactive, CNBC, ECB kursai),
   fondų vieneto vertės – data.js (tik tikros skelbimo dienos, navdays.py).
   Laikotarpiai: MTD = paskutinė reikšmė iki mėnesio pabaigos ÷ paskutinė reikšmė iki ankstesnio mėnesio pabaigos − 1;
   YTD – nuo ankstesnių metų gruodžio 31 d. (rinkos indeksams taip pat Bloomberg YTD grafikuose, Copilot 2026-12-04).
   Tekstas tik iš skaičių; priežastys, makro, pažeidimai, portfeliai ir atribucija – [LAUKIAMA] žymės (žmogus / mėnesio Claude užduotis).
   SEB vidiniai duomenys (atribucija, pažeidimai) čia niekada nededami – svetainė vieša (savininkas 2026-12-04). */
const NLS = {
  lt: { hTop: 'Mėnesio naujienlaiškis (II pakopa)', nTop: 'Laiško juodraštis iš dashboard duomenų: indeksų ir fondų grąžos, vietos grupėse. Geltonos žymės – ką įrašo žmogus. Skaičiai – iš viešų šaltinių; kiekvieną galima patikrinti Excel faile (formulės).',
    lMon: 'Mėnuo', cp: 'Kopijuoti laišką', cpOk: 'Nukopijuota ✓', hLet: 'Laiško juodraštis', nLet: 'Grafikai jau įdėti į laišką. „Kopijuoti laišką“ – įklijuokite į Outlook laišką (Ctrl+V). „Outlook laiškas (.eml)“ – atsisiųstą failą atidarykite: Outlook atidarys naują laišką su lentelėmis ir grafikais, liks įrašyti gavėjus. Šaltiniai ir citatos – dešinėje paraštėje, kopijuojant į laišką nepatenka. Geltonos vietos – papildyti ranka arba iš mėnesio Claude juodraščio.', eml: 'Outlook laiškas (.eml)',
    hBond: 'Obligacijų indeksai', hEq: 'Akcijų indeksai ir ETF', thI: ['Kas tai', 'Indeksas', 'Tikeris', 'Tipas, valiuta', 'Pradžia', 'Pabaiga', 'MTD', 'YTD'],
    nBond: 'Šaltinis: Solactive (solactive.com, pagal ISIN). SOLEBLS Solactive skelbia Kanados doleriais – čia perskaičiuota eurais pagal ECB EUR/CAD kursą tą pačią dieną.',
    nEq: 'Šaltiniai: Solactive (SESGGMN, SCTBGMN), CNBC (S&P 500, NASDAQ-100, Russell 2000, STOXX Europe 600 Gross Return – su dividendais, kaip laiške; SNAW, AYEM – Xetra kainos eurais). JAV indeksai perskaičiuoti eurais (USD ÷ ECB EUR/USD tą pačią dieną), kaip laiške.',
    chM: 'Per mėnesį, %', chY: 'Nuo metų pradžios, %', hFm: 'II pakopos fondai: mėnesio grąža ir vieta grupėje', hFy: 'II pakopos fondai: grąža nuo metų pradžios ir vieta grupėje',
    nF: (a, b) => `Laikotarpis ${a} – ${b}. Vieta – tarp tos pačios gimimo metų grupės fondų (1 = didžiausia grąža). Vieneto vertės – tik tikros skelbimo dienos.`,
    thR: 'Grąža, %', thP: 'Vieta grupėje', miss: 'nėra duomenų', partial: d => `(iki ${d})`,
    hNext: 'Kas dar ruošiama', nNext: 'Portfelių skirtumai pagal valdytoją (iš naujausių LB portfelių ir Morningstar sudėties) – kitas etapas. Makro komentaro juodraštį kas mėnesį paruoš Claude (suplanuota užduotis), abejotinos vietos pažymėtos. Palyginimas su lyginamuoju indeksu (atribucija) – SEB vidiniai duomenys, įterpiami viduje; svetainėje jų nebus.' },
  en: { hTop: 'Monthly newsletter (pillar II)', nTop: 'Draft of the monthly letter from dashboard data: index and fund returns, places within groups. Yellow marks – to be filled in by a person. All numbers come from public sources and can be checked in the Excel file (formulas).',
    lMon: 'Month', cp: 'Copy letter', cpOk: 'Copied ✓', hLet: 'Letter draft (Lithuanian)', nLet: 'Charts are already in the letter. “Copy letter” – paste into an Outlook message (Ctrl+V). “Outlook message (.eml)” – open the downloaded file: Outlook opens a new message with tables and charts; add recipients. Sources and quotes are in the right margin and are not copied. Yellow parts – to be filled in by hand or from the monthly Claude draft.', eml: 'Outlook message (.eml)',
    hBond: 'Bond indices', hEq: 'Equity indices and ETFs', thI: ['What it is', 'Index', 'Ticker', 'Type, currency', 'Start', 'End', 'MTD', 'YTD'],
    nBond: 'Source: Solactive (solactive.com, by ISIN). Solactive publishes SOLEBLS in Canadian dollars – converted here to euros at the same-day ECB EUR/CAD rate.',
    nEq: 'Sources: Solactive (SESGGMN, SCTBGMN), CNBC (S&P 500, NASDAQ-100, Russell 2000, STOXX Europe 600 Gross Return – with dividends, as in the letter; SNAW, AYEM – Xetra prices in EUR). US indices converted to euros (USD ÷ same-day ECB EUR/USD), as in the letter.',
    chM: 'Month, %', chY: 'Year to date, %', hFm: 'Pillar II funds: monthly return and place in group', hFy: 'Pillar II funds: year-to-date return and place in group',
    nF: (a, b) => `Period ${a} – ${b}. Place – among funds of the same birth-year group (1 = highest return). Unit values – real publication days only.`,
    thR: 'Return, %', thP: 'Place in group', miss: 'no data', partial: d => `(to ${d})`,
    hNext: 'Coming next', nNext: 'Portfolio differences by manager (latest LB portfolios and Morningstar look-through) – next stage. A monthly Claude task will draft the macro comment, with doubtful points marked. Comparison with the benchmark (attribution) uses SEB internal data and is added internally; it will not be on this site.' },
};
const $ = id => document.getElementById(id);
const nlT = () => NLS[lang] || NLS.en;
const MON_N = ['sausis', 'vasaris', 'kovas', 'balandis', 'gegužė', 'birželis', 'liepa', 'rugpjūtis', 'rugsėjis', 'spalis', 'lapkritis', 'gruodis'];
const MON_G = ['sausio', 'vasario', 'kovo', 'balandžio', 'gegužės', 'birželio', 'liepos', 'rugpjūčio', 'rugsėjo', 'spalio', 'lapkričio', 'gruodžio'];
const MON_A = ['Sausį', 'Vasarį', 'Kovą', 'Balandį', 'Gegužę', 'Birželį', 'Liepą', 'Rugpjūtį', 'Rugsėjį', 'Spalį', 'Lapkritį', 'Gruodį'];
const IX = (typeof NL !== 'undefined' && NL.ix) || {};
// [tikeris, pavadinimas laiške, tipas, šaltinis, ISIN]
const NL_BOND = [['SOLEUSOV', 'Solactive Eurozone Government Bond Index TR', 'TR, EUR', 'Solactive', 'DE000SLA44D6'],
  ['SOLEUSRC', 'Solactive ISS ESG Screened Euro IG Corporate Bond TR Index', 'TR, EUR', 'Solactive', 'DE000SLA7S63'],
  ['SOLEUHYC', 'Solactive Euro HY Corporate Index', 'TR, EUR', 'Solactive', 'DE000SLA2W47'],
  ['SOLEBLS', 'Solactive EM Local Currency Government Bond Select NTR Index', 'NTR, EUR (iš CAD)', 'Solactive + ECB', 'DE000SLA8QH7']];
const NL_EQ = [['SESGGMN', 'Solactive ISS ESG Screened Global Markets Index NTR', 'NTR', 'Solactive', 'DE000SLA7XH5'],
  ['SNAW', 'iShares MSCI World Screened UCITS ETF', 'kaina, EUR (Xetra)', 'CNBC', ''],
  ['AYEM', 'iShares MSCI EM IMI Screened UCITS ETF', 'kaina, EUR (Xetra)', 'CNBC', ''],
  ['SPX', 'S&P 500', 'kaina, EUR (iš USD)', 'CNBC + ECB', ''], ['NDX', 'NASDAQ-100', 'kaina, EUR (iš USD)', 'CNBC + ECB', ''], ['RTY', 'Russell 2000', 'kaina, EUR (iš USD)', 'CNBC + ECB', ''],
  (IX.SXXGR ? ['SXXGR', 'STOXX Europe 600 Gross Return EUR', 'su dividendais (GR), EUR', 'CNBC', ''] : ['SXXP', 'STOXX Europe 600 Price Index EUR', 'kaina, EUR (be dividendų)', 'CNBC', ''])];   // laiške – su dividendais (SXXGR); kol nesurinkta – kainų indeksas
const NL_EXTRA = [['SCTBGMN', 'Solactive ISS ESG Global Markets Climate Transition Benchmark Index NTR (Klimato ateities lyginamasis)', 'NTR', 'Solactive', 'DE000SL0E3B1']];
// suprantami pavadinimai kolegoms (savininkas 2026-12-04): laiško sakiniuose ir grafikų legendose – „pavadinimas (tikeris)“; lentelėje – papildomas stulpelis
const NL_LT = { SOLEUSOV: 'Euro zonos vyriausybių obligacijos', SOLEUSRC: 'Euro įmonių investicinio reitingo obligacijos',
  SOLEUHYC: 'Euro įmonių aukšto pajamingumo obligacijos', SOLEBLS: 'Besivystančių šalių vyriausybių obligacijos vietos valiuta',
  SESGGMN: 'Pasaulio akcijos, ESG atranka', SNAW: 'Išsivysčiusių šalių akcijų ETF', AYEM: 'Besivystančių šalių akcijų ETF',
  SPX: 'JAV didžiųjų įmonių akcijos, S&P 500', NDX: 'JAV technologijų akcijos, NASDAQ-100', RTY: 'JAV mažųjų įmonių akcijos, Russell 2000',
  SXXGR: 'Europos akcijos, STOXX 600', SXXP: 'Europos akcijos, STOXX 600', SCTBGMN: 'Pasaulio akcijos, klimato pertvarkos indeksas – Klimato ateities fondui' };
const NL_EN = { SOLEUSOV: 'Euro area government bonds', SOLEUSRC: 'Euro investment-grade corporate bonds (ESG)', SOLEUHYC: 'Euro high-yield corporate bonds',
  SOLEBLS: 'Emerging-market local-currency government bonds', SESGGMN: 'Global equities (ESG)', SNAW: 'Developed-market equities (ETF)', AYEM: 'Emerging-market equities (ETF)',
  SPX: 'US large caps (S&P 500)', NDX: 'US tech (NASDAQ-100)', RTY: 'US small caps (Russell 2000)', SXXGR: 'European equities (STOXX 600)', SXXP: 'European equities (STOXX 600)', SCTBGMN: 'Global equities, climate transition' };
const nlName = (t, en) => ((en ? NL_EN : NL_LT)[t] || t);
// eurais perskaičiuojami indeksai: [pradinė eilutė, ECB kursas, valiuta] (build_site.build_newsletter)
const NL_CONV = { SOLEBLS: ['SOLEBLS_CAD', 'EURCAD', 'CAD'], SPX: ['SPX_USD', 'EURUSD', 'USD'], NDX: ['NDX_USD', 'EURUSD', 'USD'], RTY: ['RTY_USD', 'EURUSD', 'USD'] };
const NL_COL = ['var(--s1)', 'var(--s2)', 'var(--s3)', 'var(--s4)', 'var(--s5)', 'var(--s6)', '#8c8c8c', '#c0392b'];

/* ---------- datos ir grąžos ---------- */
const ymEnd = (y, m) => dayOf(new Date(Date.UTC(y, m, 0)).toISOString().slice(0, 10));   // m – 1..12; paskutinė mėnesio diena
const lastDataDay = (() => { let x = 0; DATA.groups.forEach(g => g.funds.forEach(f => { if (f.d.length) x = Math.max(x, f.d[f.d.length - 1]); })); return x; })();
function periodOf(ym) {
  const [y, m] = ym.split('-').map(Number), e0 = ymEnd(y, m);
  return { y, m, e: Math.min(e0, lastDataDay), part: e0 > lastDataDay, m0: ymEnd(y, m - 1), y0: ymEnd(y - 1, 12) };
}
function at(s, day) {                         // [diena, reikšmė] paskutinė iki dienos (imtinai), arba null
  if (!s || !s.d.length) return null; const i = lastOnOrBefore(s, day); return i < 0 ? null : [s.d[i], s.v[i]];
}
function ixRet(t, P) {
  const s = IX[t], e = at(s, P.e), m0 = at(s, P.m0), y0 = at(s, P.y0);
  const ok = x => x && P.e - x[0] <= 6;        // pabaigos reikšmė ne senesnė nei 6 d. – kitaip „nėra duomenų“
  const r = (a, b) => (a && b && ok(b) && a[0] >= (a === m0 ? P.m0 - 6 : P.y0 - 6) ? (b[1] / a[1] - 1) * 100 : null);
  return { e, m0, y0, mtd: r(m0, e), ytd: r(y0, e) };
}
function fundRows(P) {
  const groups = DATA.groups.slice().sort((a, b) => (a.id === 'turto' ? '0' : a.id).localeCompare(b.id === 'turto' ? '0' : b.id));   // kaip Rezultatų lentelėse (perf.js): turto išsaugojimo, 1961–1967 … 2003–2009
  return groups.map(g => {
    const fs = g.funds.map(f => {
      const e = at(f, P.e), m0 = at(f, P.m0), y0 = at(f, P.y0), fresh = e && P.e - e[0] <= 6;
      return { f, e, m0, y0, mtd: fresh && m0 && m0[0] > P.m0 - 10 ? (e[1] / m0[1] - 1) * 100 : null, ytd: fresh && y0 && y0[0] > P.y0 - 10 ? (e[1] / y0[1] - 1) * 100 : null };
    });
    ['mtd', 'ytd'].forEach(k => { const v = fs.filter(x => x[k] != null); fs.forEach(x => { x[k + 'P'] = x[k] == null ? null : 1 + v.filter(o => o[k] > x[k]).length; x[k + 'N'] = v.length; }); });
    return { g, fs };
  });
}
const gLab = g => g.id === 'turto' ? 'Turto išsaugojimo' : g.id.replace('-', '–');
const fmtP = x => x == null ? '–' : (x >= 0 ? '+' : '-') + Math.abs(x).toFixed(2).replace('.', ',') + ' %';
const isoLt = d => iso(d);

/* ---------- lentelės ---------- */
function ixTable(list, P, inline) {
  const t = nlT(), st = inline ? ' style="border:1px solid #ccc;padding:3px 6px"' : '';
  const rows = list.map(([k, name, typ]) => { const r = ixRet(k, P);
    return `<tr><td${st}><b>${hEsc(nlName(k, lang !== 'lt'))}</b></td><td${st}>${hEsc(name)}</td><td${st}>${k}</td><td${st}>${hEsc(typ)}</td><td class="n"${st}>${r.m0 ? isoLt(r.m0[0]) : '–'}</td><td class="n"${st}>${r.e ? isoLt(r.e[0]) : '–'}</td>`
      + `<td class="n"${st}>${r.mtd == null ? `<small>${t.miss}</small>` : fmtP(r.mtd)}</td><td class="n"${st}>${r.ytd == null ? '–' : fmtP(r.ytd)}</td></tr>`; }).join('');
  return `<thead><tr>${t.thI.map((h, i) => `<th${i > 3 ? ' class="n"' : ''}${st}>${h}</th>`).join('')}</tr></thead><tbody>${rows}</tbody>`;
}
/* Kaip Rezultatai › II pakopa › „Visa rinka“ (savininkas 2026-12-04): eilutės – grupės (turto išsaugojimo viršuje, jauniausi apačioje),
   stulpeliai – valdytojai (MARKET_ORDER), spalva – vieta grupėje (rk1…rk6), grąžoje – mediana ir vidurkiai (paprastas, svertinis pagal GA). */
const NL_ORDER = ['SEB', 'SWEDBANK', 'ARTEA', 'ALLIANZ', 'LUMINOR', 'GOINDEX'];
const RK = ['#5e9c76', '#9dc3a5', '#cfddbf', '#f1e3c4', '#e8b4a0', '#c9765a'];
const rkBg = (rank, n) => (!rank || n < 2) ? '' : RK[Math.round((rank - 1) / (n - 1) * 5)];
const medOf = xs => { const a = xs.filter(x => x != null).sort((x, y) => x - y); if (!a.length) return null; const h = a.length >> 1; return a.length % 2 ? a[h] : (a[h - 1] + a[h]) / 2; };
const avgOf = xs => { const a = xs.filter(x => x != null); return a.length ? a.reduce((s, x) => s + x, 0) / a.length : null; };
const rankMap = vals => { const ok = vals.filter(x => x.v != null); const m = new Map(); ok.forEach(x => m.set(x.k, 1 + ok.filter(o => o.v > x.v).length)); return { m, n: ok.length }; };
function fundTable(G, k, place, inline) {
  const t = nlT(), st = inline ? 'border:1px solid #ccc;padding:3px 6px;' : '', L = lang === 'lt';
  const provs = NL_ORDER.map(id => DATA.providers.find(p => p.id === id)).filter(p => p && G.some(x => x.fs.some(o => o.f.provider === p.id)));
  const fmt = v => fmtP(v).replace(' %', '');
  const cell = (txt, bg, bold) => `<td class="c" style="${st}${bg ? `background:${bg};color:#1d1d1d;` : ''}${bold ? 'font-weight:700;' : ''}">${txt}</td>`;
  const head = `<thead><tr><th style="${st}">${place ? t.thP : t.thR}</th>${provs.map(p => `<th class="c" style="${st}">${hEsc(p.label)}</th>`).join('')}${place ? '' : `<th class="c" style="${st}">${L ? 'Mediana' : 'Median'}</th>`}</tr></thead>`;
  const get = (x, pid) => x.fs.find(q => q.f.provider === pid);
  const body = G.map(x => `<tr><td style="${st}">${hEsc(gLab(x.g))}</td>` + provs.map(p => { const o = get(x, p.id), v = o ? o[k] : null;
      return v == null ? cell('–') : cell(place ? `${o[k + 'P']}` : fmt(v), rkBg(o[k + 'P'], o[k + 'N']), p.id === 'SEB'); }).join('')
    + (place ? '' : cell(fmt(medOf(provs.map(p => { const o = get(x, p.id); return o ? o[k] : null; }))), '', false)) + '</tr>').join('');
  // vidurkių eilutės (kaip svetainėje): spalva – vieta tarp valdytojų pagal tą vidurkį
  const avgRow = (lab, fn, f2, inv) => { const vals = provs.map(p => ({ k: p.id, v: fn(p.id) })), r = rankMap(vals.map(x => ({ k: x.k, v: x.v == null ? null : inv ? -x.v : x.v })));
    return `<tr><td style="${st}font-style:italic">${lab}</td>${vals.map(x => x.v == null ? cell('–') : cell(f2(x.v), rkBg(r.m.get(x.k), r.n), x.k === 'SEB')).join('')}${place ? '' : cell('', '', false)}</tr>`; };
  const simple = pid => avgOf(G.map(x => { const o = get(x, pid); return o ? (place ? o[k + 'P'] : o[k]) : null; }));
  const wavg = pid => { let s = 0, w = 0; G.forEach(x => { const o = get(x, pid); if (o && o[k] != null && o.f.assets > 0) { s += o[k] * o.f.assets; w += o.f.assets; } }); return w > 0 ? s / w : null; };
  const foot = place ? avgRow(L ? 'Vidurkis' : 'Average', simple, v => v.toFixed(1).replace('.', ','), true)
    : avgRow(L ? 'Vidurkis' : 'Average', simple, fmt) + avgRow(L ? 'Svertinis (pagal GA)' : 'Weighted (by net assets)', wavg, fmt);
  return head + `<tbody>${body}${foot}</tbody>`;
}

/* ---------- laiško tekstas (tik iš skaičių) ---------- */
const ph = s => `<span class="ph">[${s}]</span>`;
const lcN = s => /^(JAV|Europos)/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1);   // vardas sakinio viduryje – mažąja (išskyrus JAV, Europos)
function ixSent(list, P, k) {
  const rs = list.map(([t]) => ({ t, name: lcN(nlName(t)), r: ixRet(t, P)[k] })), ok = rs.filter(x => x.r != null);
  if (!ok.length) return ph('LAUKIAMA: indeksų duomenys');
  const up = ok.filter(x => x.r > 0).length, n = ok.length;
  const best = ok.reduce((a, b) => (b.r > a.r ? b : a)), worst = ok.reduce((a, b) => (b.r < a.r ? b : a));
  const one = x => `${x.name} (${x.t}, ${fmtP(x.r)})`;
  const rest = rs.filter(x => x !== best && x !== worst).map(x => x.r == null ? `${x.name} (${x.t}) ${ph('nėra duomenų')}` : one(x));
  return { up, n, best, worst, one, rest };
}
function placeSent(G, k) {
  const seb = G.map(x => ({ g: x.g, o: x.fs.find(q => q.f.provider === 'SEB') })).filter(x => x.o && x.o[k + 'P'] != null);
  if (!seb.length) return ph('LAUKIAMA: SEB fondų duomenys');
  const ps = seb.map(x => x.o[k + 'P']), ns = [...new Set(seb.map(x => x.o[k + 'N']))], lo = Math.min(...ps), hi = Math.max(...ps);
  const iš = ns.length === 1 ? ` iš ${ns[0]}` : '';
  if (lo === hi) return `SEB fondai visose grupėse užėmė ${lo} vietą${iš}.`;
  const cnt = v => ps.filter(p => p === v).length;
  if (cnt(lo) === ps.length - 1) { const o = seb.find(x => x.o[k + 'P'] === hi); return `SEB fondai užėmė ${lo} vietą${iš}, išskyrus ${gLab(o.g)} grupę – ${hi} vieta.`; }
  if (cnt(hi) === ps.length - 1) { const o = seb.find(x => x.o[k + 'P'] === lo); return `SEB fondai užėmė ${hi} vietą${iš}, išskyrus ${gLab(o.g)} grupę – ${lo} vieta.`; }
  return `SEB fondai užėmė ${lo}–${hi} vietas${iš}.`;
}
/* ---------- SEB strategijos patikra: neutralus rizikingų turto klasių svoris (strategijos PDF, 11 lentelė) vs faktinė sudėtis pro fondus ----------
   Rizikingi = akcijos + alternatyvos (PDF 12 p.: akcijos, privatus kapitalas, NT fondai ir kt.); mažiau rizikingi = obligacijos + pinigai.
   Nukrypimas iki 1 p. p. – nesvarbus (savininkas 2026-12-04: kasdieniai srautai, pinigai). */
const SEB_CODE = { 'SBN-TIPF': 'turto', 'SBN-61/67': '1961-1967', 'SBN-68/74': '1968-1974', 'SBN-75/81': '1975-1981', 'SBN-82/88': '1982-1988', 'SBN-89/95': '1989-1995', 'SBN-96/02': '1996-2002', 'SBN-03/09': '2003-2009' };
function saaOf(code, y) { const r = (NL.saa || []).find(x => x.fund_code === code && +x.year_from <= y && y <= +x.year_to); return r || null; }
function stratRows(P) {
  const ch = NL.chk || [], lim = iso(P.e), ds = [...new Set(ch.map(x => x.d))].filter(d => d <= lim).sort(), d = ds[ds.length - 1];
  if (!d) return { d: null, rows: [] };
  const rows = Object.keys(SEB_CODE).map(c => { const m = ch.find(x => x.d === d && x.c === c), s = saaOf(c, +d.slice(0, 4)); if (!m || !s) return null;
    const risky = (m.eq || 0) + (m.alt || 0), neu = +s.SESGGMN, dev = risky - neu, cash = m.cash || 0, devX = risky / (100 - cash) * 100 - neu;
    const st = Math.abs(dev) <= 1 ? 'ok' : Math.abs(devX) <= 1 ? 'cash' : 'dev';
    return { c, g: SEB_CODE[c], m, s, risky, neu, dev, devX, st }; }).filter(Boolean);
  return { d, rows };
}
const ST_TXT = { ok: 'iki 1 p. p.', cash: 'daugiau nei 1 p. p. tik dėl pinigų', dev: 'daugiau nei 1 p. p.' };
const gName = g => g === 'turto' ? 'Turto išsaugojimo' : g.replace('-', '–');
function stratTable(S) {
  const f = v => v.toFixed(1).replace('.', ','), fd = v => (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(1).replace('.', ',');
  return `<thead><tr><th>Fondas</th><th class="n">Neutralus rizikingų svoris</th><th class="n">Akcijos</th><th class="n">Alternatyvos</th><th class="n">Rizikingi iš viso</th><th class="n">Nukrypimas, p. p.</th><th class="n">Pinigai</th><th class="n">Nukrypimas be pinigų, p. p.</th><th>Vertinimas</th></tr></thead><tbody>`
    + S.rows.map(r => `<tr><td>SEB ${hEsc(gName(r.g))}</td><td class="n"><a href="${hEsc(r.s.source_url)}" target="_blank" rel="noopener">${f(r.neu)} %</a></td><td class="n">${f(r.m.eq || 0)} %</td><td class="n">${f(r.m.alt || 0)} %</td><td class="n"><b>${f(r.risky)} %</b></td>`
      + `<td class="n" style="${r.st === 'ok' ? '' : 'color:var(--warn);font-weight:700'}">${fd(r.dev)}</td><td class="n">${f(r.m.cash || 0)} %</td><td class="n">${fd(r.devX)}</td><td>${ST_TXT[r.st]}</td></tr>`).join('') + '</tbody>';
}
/* skaičiai komentaro tekste ir citatose (tikrinimui) */
const NUM_RE = /[−-]?\d+(?:[  ]\d{3})*(?:[,.]\d+)?(?:\s?[–-]\s?\d+(?:,\d+)?)?(?:\s?(?:%|proc\.|procento|procentų|procentinio punkto|bazinių punktų|baziniais punktais|tūkst\.|mln\.|mlrd\.|USD))?/g;
const numB = q => hEsc(q).replace(/\d+(?:[  ,.]\d+)*(?:\s?(?:%|proc\.|procento|procentų|bazinių punktų|baziniais punktais|basis points|bp))?/g, m => `<b>${m}</b>`);
function numSpans(t, notes) {   // [pradžia, pabaiga, citatos nr arba -1]
  const sp = [];
  notes.forEach((n, j) => [].concat(n.num || []).forEach(v => { let i = -1; while ((i = t.indexOf(v, i + 1)) >= 0) if (!sp.some(x => i < x[1] && i + v.length > x[0])) { sp.push([i, i + v.length, j]); break; } }));
  for (const m of t.matchAll(NUM_RE)) { const a = m.index, b = a + m[0].length; if (/(S&P|STOXX|Russell|NASDAQ-|MSCI|Nasdaq-)\s?$/.test(t.slice(Math.max(0, a - 9), a))) continue; if (!sp.some(x => a < x[1] && b > x[0])) sp.push([a, b, -1]); }
  return sp.sort((x, y) => x[0] - y[0]);
}
function numMark(t, notes) {
  let o = '', k = 0;
  numSpans(t, notes).forEach(([a, b, j]) => { o += hEsc(t.slice(k, a)) + (j >= 0 ? `<mark class="nn" data-j="${j}">` : `<mark class="nn nx" title="Šio skaičiaus citatos nėra – patikrinkite">`) + hEsc(t.slice(a, b)) + '</mark>'; k = b; });
  return o + hEsc(t.slice(k));
}
function numMiss(t, notes) {
  const m = numSpans(t, notes).filter(x => x[2] < 0).map(x => t.slice(x[0], x[1]));
  return m.length ? `<div class="nw">⚠ Be citatos: ${m.map(hEsc).join('; ')}</div>` : '';
}
/* ---------- portfeliai (savininkas 2026-12-04: „remkis paskutiniais turimais portfelių duomenimis“) ----------
   NL.pf – dvi paskutinės ketvirčių pabaigos iš data/lookthrough.csv (LB pozicijos + Morningstar sudėtis pro fondus):
   eq/bd/cash/alt/oth – % turto, us/ez/eux – % akcijų, top10 – % turto. Tik struktūra: priežastį (kiek ji lėmė grąžą) rodytų atribucija. */
const pc0 = v => v == null ? '–' : Math.round(v).toString() + ' %', pc1 = v => v == null ? '–' : v.toFixed(1).replace('.', ',') + ' %';
const pp1 = v => (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(1).replace('.', ',') + ' p. p.';
const rg = a => { const lo = Math.round(Math.min(...a)), hi = Math.round(Math.max(...a)); return lo === hi ? `${lo} %` : `${lo}–${hi} %`; };
const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
function pfOf(P) {   // naujausia ketvirčio pabaiga ne vėliau nei laiško pabaiga (ir ankstesnė – pokyčiui)
  const L = (NL.pf || []).filter(x => x.d <= iso(P.e)); return L.length ? { cur: L[L.length - 1], prev: L.length > 1 ? L[L.length - 2] : null } : null;
}
function pfRows(P, G) {
  const pf = pfOf(P); if (!pf) return null;
  const rows = G.map(x => { const id = x.g.id, seb = pf.cur.f[`SEB|${id}`], oth = NL_ORDER.filter(m => m !== 'SEB').map(m => pf.cur.f[`${m}|${id}`]).filter(Boolean);
    const o = x.fs.find(q => q.f.provider === 'SEB');
    return seb ? { g: x.g, seb, n: oth.length, oEq: avg(oth.map(v => v.eq)), oAlt: avg(oth.map(v => v.alt)), oUs: avg(oth.filter(v => v.eq > 5).map(v => v.us)), pos: o && o.mtdP, N: o && o.mtdN } : null; }).filter(Boolean);
  return { d: pf.cur.d, rows };
}
function pfTable(R, inline) {
  const st = inline ? ' style="border:1px solid #ccc;padding:3px 6px"' : '', c = v => `<td class="n"${st}>${v}</td>`;
  const h = ['Grupė', 'SEB vieta (MTD)', 'SEB akcijos', 'Kitų vid. akcijos', 'SEB alternatyvos', 'Kitų vid. alternatyvos', 'SEB JAV dalis akcijose', 'Kitų vid. JAV dalis akcijose'];
  return `<table class="nt"${inline ? ' style="border-collapse:collapse;font-size:12px"' : ''}><thead><tr>${h.map((x, i) => `<th${i ? ' class="n"' : ''}${st}>${x}</th>`).join('')}</tr></thead><tbody>`
    + R.rows.map(r => `<tr><td${st}>${gLab(r.g)}</td>${c(r.pos ? `${r.pos} iš ${r.N}` : '–')}${c(pc1(r.seb.eq))}${c(pc1(r.oEq))}${c(pc1(r.seb.alt))}${c(pc1(r.oAlt))}${c(r.seb.eq > 5 ? pc0(r.seb.us) : '–')}${c(r.oUs == null ? '–' : pc0(r.oUs))}</tr>`).join('') + '</tbody></table>';
}
function pfSent(R) {
  const lc = R.rows.filter(r => r.g.id !== 'turto' && r.oEq != null), dEq = lc.map(r => r.seb.eq - r.oEq), us = lc.filter(r => r.seb.eq > 5 && r.oUs != null);
  if (!lc.length) return '';
  const lower = us.filter(r => r.seb.us < r.oUs).length, N = us.length;
  const usTxt = !N ? '' : ` JAV akcijų dalis SEB akcijų portfelyje buvo ${lower === N ? 'mažesnė nei kitų valdytojų vidurkis visose' : lower === 0 ? 'didesnė nei kitų valdytojų vidurkis visose' : `mažesnė nei kitų valdytojų vidurkis ${lower} iš ${N}`} gyvenimo ciklo grupėse (SEB – ${rg(us.map(r => r.seb.us))}, kitų vidurkis – ${rg(us.map(r => r.oUs))}).`;
  return `Naujausi turimi portfelių duomenys – ${R.d} (ketvirčio pabaiga; vėliau sudėtis galėjo pasikeisti). Tuomet SEB gyvenimo ciklo fondų akcijų dalis nuo kitų valdytojų vidurkio skyrėsi nuo ${pp1(Math.min(...dEq))} iki ${pp1(Math.max(...dEq)).replace(/\.$/, '')}.${usTxt}`;
}
/* Konkurentų išskirtinumai (savininkas 2026-12-04: ne šablonas apie kiekvieną, o tik kuo valdytojas skiriasi nuo kitų).
   Bruožas rašomas tik jei valdytojo reikšmė ryškiai išsiskiria iš visų kitų (įskaitant SEB): „vienintelis“ – kitų ≤ 0,5 %,
   „daugiausia“ – ≥ 2 kartus daugiau nei kitų didžiausia ir ≥ 5 p. p.; pasyvi strategija – ≥ 95 % turto indeksiniuose fonduose. */
/* Kuo išsiskiria SEB (savininkas 2026-12-04: „kad skaitytojai žinotų, kuo mes kitokie“). Tik duomenimis pagrįsti teiginiai:
   SFDR 8/9 fondų dalis – rašoma kaip išskirtinumas tik jei SEB didžiausia ir ≥ 10 p. p. daugiau nei kitų didžiausia;
   alternatyvos – visada su tikra vieta tarp valdytojų (SEB nėra pirmas – taip ir rašoma). % viso valdytojo II pakopos turto. */
function pfSeb() {
  const X = NL.pfx && NL.pfx.m, s = X && X.SEB; if (!s || s.s89 == null) return null;
  const ot = NL_ORDER.filter(m => m !== 'SEB' && X[m]).map(m => X[m].s89 || 0), mx = Math.max(...ot), mn = Math.min(...ot), t = [];
  if (s.s89 >= mx + 10) t.push(`SEB labiausiai išsiskiria tvariomis investicijomis: ${NL.pfx.d} ${pc0(s.s89)} II pakopos turto buvo investuota per fondus, kurie pagal ES tvarių finansų atskleidimo reglamentą (SFDR) priskirti 8 straipsniui (skatina aplinkos ar socialines savybes) arba 9 straipsniui (turi tvaraus investavimo tikslą); kitų valdytojų – nuo ${pc0(mn)} iki ${pc0(mx)}.`);
  const H = NL.pfx.h || {}, ah = m => { const e = (H[m] || []).filter(x => x[0] <= NL.pfx.d).pop(); return e && e[1] ? e[3] / e[1] * 100 : null; };
  const a = ah('SEB'), more = NL_ORDER.filter(m => m !== 'SEB' && ah(m) != null && ah(m) > a).sort((x, y) => ah(y) - ah(x));
  if (a != null && a >= 1) t.push(`Turime ir alternatyvių, mažiau likvidžių investicijų (privataus kapitalo, infrastruktūros, nekilnojamojo turto fondų): ${pc1(a)} turto` + (more.length ? ` – daugiau turi tik ${more.map(m => `${labelOf(m)} (${pc1(ah(m))})`).join(' ir ')}.` : ' – daugiausia rinkoje.'));
  return t.length ? t.join(' ') : null;
}
function pfComp(P) {
  const pf = pfOf(P), X = NL.pfx && NL.pfx.m; if (!pf || !X) return [];
  const lcOf = m => Object.keys(pf.cur.f).filter(k => k.startsWith(m + '|') && !k.endsWith('|turto')).map(k => ({ g: k.split('|')[1], v: pf.cur.f[k] }));
  const val = {}; NL_ORDER.forEach(m => { const lc = lcOf(m), x = X[m]; if (!x || !lc.length) return;
    const prev = pf.prev ? avg(lc.map(o => (pf.prev.f[`${m}|${o.g}`] || {}).eq).filter(v => v != null)) : null;
    val[m] = Object.assign({ alt: Math.max(...lc.map(o => o.v.alt || 0)), dEq: prev == null ? null : avg(lc.map(o => o.v.eq)) - prev }, x); });
  const others = (m, k) => Math.max(...Object.keys(val).filter(o => o !== m).map(o => val[o][k] || 0));
  const lead = (m, k) => { const v = val[m][k] || 0, o = others(m, k); return v >= 5 && v >= 2 * o ? o : null; };
  const out = [];
  // kiekvienas bruožas – atskiras trumpas sakinys; valdytojo pavadinimas – tik pirmame (savininkas 2026-12-04: „kad būtų sklandu skaityti“)
  NL_ORDER.filter(m => m !== 'SEB' && val[m]).forEach(m => { const v = val[m], M = labelOf(m), tr = []; let o;   // tr: [sakinys su pavadinimu, sakinys be jo]
    const H = ((NL.pfx.h || {})[m] || []).filter(x => x[0] <= NL.pfx.d), sh = x => x[1] ? x[2] / x[1] * 100 : 0, ah = x => x[1] ? x[3] / x[1] * 100 : 0;
    const mE = x => Math.round(x).toLocaleString('lt-LT'), yr = d => `${d.slice(0, 4)} m. ${['I', 'I', 'I', 'II', 'II', 'II', 'III', 'III', 'III', 'IV', 'IV', 'IV'][+d.slice(5, 7) - 1]} ketvirtį`;
    if (v.idx >= 95) tr.push([`${M} taiko pasyvią strategiją: ${pc1(v.idx)} turto investuota į indeksinius fondus ir ETF.`, `Taiko pasyvią strategiją: ${pc1(v.idx)} turto – indeksiniuose fonduose ir ETF.`]);
    if ((o = lead(m, 'deq')) != null) { let i = H.length - 1; while (i > 0 && sh(H[i - 1]) >= 5) i--;   // nuo kada tiesioginės akcijos ≥ 5 % turto
      const big = H.findIndex((x, j) => j > i && sh(x) >= v.deq * 0.8);
      tr.push([`${M} dalį akcijų perka tiesiogiai, ne per fondus: tokios akcijos sudaro ${pc0(v.deq)} turto, kitų valdytojų – iki ${pc0(o)}.`, `Dalį akcijų perka tiesiogiai: ${pc0(v.deq)} turto, kitų – iki ${pc0(o)}.`]);
      if (i > 0) tr.push([null, `Taip daryti pradėjo ${yr(H[i][0])}: ${H[i - 1][0]} tiesioginių akcijų buvo ${pc0(sh(H[i - 1]))}, ${H[i][0]} – ${pc0(sh(H[i]))}` + (big > i ? `, o nuo ${H[big][0]} – ${pc0(sh(H[big]))}.` : '.')]); }
    if ((o = lead(m, 'alt')) != null) { const e = H[H.length - 1], b = H.length > 4 ? H[H.length - 5] : null;   // prieš metus
      const why = e && b && b[3] > 0 && Math.abs(e[3] / b[3] - 1) <= 0.15 && e[1] / b[1] - 1 <= -0.2;   // alternatyvų suma beveik nepakito, turtas sumažėjo ≥ 20 %
      tr.push([`${M} turi daugiausia alternatyvių, mažiau likvidžių investicijų: iki ${pc0(v.alt)} fondo turto, kitų – iki ${pc0(o)}.`, `Turi daugiausia alternatyvių, mažiau likvidžių investicijų: iki ${pc0(v.alt)} fondo turto, kitų – iki ${pc0(o)}.`]);
      if (why) tr.push([null, `Per metus jų dalis išaugo nuo ${pc1(ah(b))} iki ${pc1(ah(e))} – daugiausia todėl, kad alternatyvų suma beveik nepakito (${mE(b[3])} → ${mE(e[3])} mln. €), o II pakopos turtas po pensijų reformos sumažėjo nuo ${mE(b[1])} iki ${mE(e[1])} mln. €.`]); }
    if ((o = lead(m, 'act')) != null) tr.push([`${M} daugiausia investuoja per aktyviai valdomus fondus: ${pc0(v.act)} turto, kitų – iki ${pc0(o)}.`, `Daugiausia investuoja per aktyviai valdomus fondus: ${pc0(v.act)} turto, kitų – iki ${pc0(o)}.`]);
    if (v.gold >= 2 && others(m, 'gold') <= 0.5) { const gn = v.gn ? v.gn.replace(/ (C|I|A) Acc.*$/i, '').replace('Schroder International Selection Fund', 'Schroder ISF') : 'aukso fondas';
      tr.push([`${M} vienintelis turi reikšmingą aukso sektoriaus poziciją – ${gn} (${pc0(v.gold)} turto).`, `Tai vienintelis valdytojas su reikšminga aukso sektoriaus pozicija – ${gn} (${pc0(v.gold)} turto).`]); }
    if (v.swap >= 2 && others(m, 'swap') <= 0.5) tr.push([`${M} vienintelis naudoja sintetinius (swap) ETF – jie sudaro ${pc0(v.swap)} turto.`, `Tai vienintelis valdytojas, naudojantis sintetinius (swap) ETF – ${pc0(v.swap)} turto.`]);
    { const ds = lcOf(m).map(x => { const ot = NL_ORDER.filter(n => n !== m).map(n => pf.cur.f[`${n}|${x.g}`]).filter(Boolean).map(y => y.eq);   // akcijų dalis grupėje vs kitų vidurkis (≥ 15 p. p.)
        return ot.length ? { g: x.g, v: x.v.eq, o: avg(ot), d: x.v.eq - avg(ot) } : null; }).filter(x => x && Math.abs(x.d) >= 15).sort((a, b) => Math.abs(b.d) - Math.abs(a.d));
      if (ds.length) { const x = ds[0], n = ds.filter(y => Math.sign(y.d) === Math.sign(x.d)).length, more = x.d > 0 ? 'daugiau' : 'mažiau', g = x.g.replace('-', '–');
        const tail = n > 1 ? `${more} nei kiti valdytojai turi ${n} gyvenimo ciklo fonduose, labiausiai – ${g} fonde (${pc0(x.v)}, kitų vidurkis ${pc0(x.o)}).` : `${more} nei kiti valdytojai turi ${g} fonde: ${pc0(x.v)}, kitų vidurkis ${pc0(x.o)}.`;
        tr.push([`${M} akcijų ${tail}`, `Akcijų ${tail}`]); } }
    if (v.dEq != null && Math.abs(v.dEq) >= 3) tr.push([null, `Per ketvirtį akcijų dalį fonduose vidutiniškai ${v.dEq > 0 ? 'padidino' : 'sumažino'} ${pp1(Math.abs(v.dEq)).replace(/^[+−]/, '')}`]);
    const first = tr.findIndex(x => x[0]); if (first < 0) return;
    out.push([tr[first][0], ...tr.filter((x, j) => j !== first).map(x => x[1])].join(' ')); });
  if (out.length) out.unshift(`Kuo kiti valdytojai išsiskiria (pagal ${NL.pfx.d} portfelius):`);
  return out;
}
function letterHTML(P, inline, imgs) {
  const G = fundRows(P), mG = MON_G[P.m - 1], mA = MON_A[P.m - 1], tail = P.part ? ` ${ph(`mėnuo dar nesibaigė – duomenys iki ${isoLt(P.e)}`)}` : '';
  const TX = (NL.txt || {})[`${P.y}-${String(P.m).padStart(2, '0')}`] || null;   // Claude mėnesio komentaras (data/nl_text/<YYYY-MM>.json)
  // Claude komentaras: laiške – tik tekstas; šaltiniai, citatos ir abejonės – dešinėje paraštėje šalia pastraipos (kopijuojant nepatenka)
  const SRC = (TX && TX.sources) || [];
  // savininkas 2026-12-04: kiekvienas skaičius tekste turi citatą – pilną šaltinio sakinį su tuo skaičiumi (paraštėje skaičius paryškintas);
  // tekste: žalias pabraukimas – skaičius turi citatą (užvedus – paryškinama citata), oranžinis – citatos nėra
  const note = (x, j) => { const sr = SRC[x.s - 1] || { t: '?' }, nums = [].concat(x.num || []);
    return `<div class="nq" data-j="${j}"><div class="ns">${nums.length ? nums.map(n => `<span class="nnum">${hEsc(n)}</span>`).join(' ') + ' ' : ''}${sr.url ? `<a href="${hEsc(sr.url)}" target="_blank" rel="noopener">${hEsc(sr.t)}</a>` : hEsc(sr.t)}</div>${x.q ? `<q>${numB(x.q)}</q>` : ''}${x.check ? `<div class="nw">⚠ ${hEsc(x.check)}</div>` : ''}</div>`; };
  const cm = (k, lab) => { const v = TX && TX[k]; if (!v || !v.length) return p(ph(lab));
    return v.map((x, i) => inline ? `<p>${hEsc(x.t)}</p>`
      : `<div class="lr"><p>${numMark(x.t, x.n || [])}</p><aside class="ln">${i === 0 && !TX.checked ? `<div class="nh">Claude juodraštis ${hEsc(TX.drafted || '')} – patikrinkite</div>` : ''}${(x.n || []).map(note).join('')}${numMiss(x.t, x.n || [])}</aside></div>`).join(''); };
  const pfNote = (h, t) => inline || !t ? h : `<div class="lr">${h}<aside class="ln"><div class="nq"><div class="ns">LB II pakopos portfeliai + Morningstar sudėtis pro fondus</div><q>${hEsc(t)}</q></div></aside></div>`;
  const p = s => `<p>${s}</p>`, gr = (k, lab) => { const g = imgs && imgs[k];   // grafikas – PNG paveikslėlis (įterpiamas ir kopijuojant)
    return g ? `<p><img src="${g.src}" width="${g.w}" height="${g.h}" alt="${hEsc(lab.replace('Grafikas: ', ''))}" style="max-width:100%;height:auto"></p>` : p(ph(lab + ' – ruošiamas…')); }, ttl = s => `<p class="lh"${inline ? ' style="font-weight:700"' : ''}>${s}</p>`;
  const tbl = (k, pl) => `<table class="nt"${inline ? ' style="border-collapse:collapse;font-size:12px"' : ''}>${fundTable(G, k, pl, inline)}</table>`;
  const ixP = (list, k, intro, kind, kindN) => { const s = ixSent(list, P, k); if (typeof s === 'string') return p(s);
    const s1 = s.up === s.n ? `${intro} visi ${kindN} kilo.` : s.up === 0 ? `${intro} visi ${kindN} krito.` : `${intro} kilo ${s.up} iš ${s.n} ${kind}.`;
    const s2 = s.n > 1 ? ` Geriausias rezultatas – ${s.one(s.best)}, ${s.worst.r < 0 ? 'labiausiai nukrito' : 'silpniausias –'} ${s.one(s.worst)}.` : '';
    const s3 = s.rest.length ? ` Kiti: ${s.rest.join('; ')}.` : '';
    return p(s1 + s2 + s3); };
  // pažeidimai: pasirinkimas dešinėje (išsaugomas naršyklėje pagal mėnesį); laiške – tik pasirinktas sakinys
  const ym = `${P.y}-${String(P.m).padStart(2, '0')}`, vs = nlViolGet(ym);
  const violP = () => { const txt = vs === 'ok' ? `Per ${P.y} m. ${mG} mėn. investavimo strategijos pažeidimų nenustatyta.`
      : vs === 'bad' ? `Per ${P.y} m. ${mG} mėn. nustatyta investavimo strategijos pažeidimų: ${ph('aprašyti')}`
      : ph(`LAUKIAMA – pasirinkite dešinėje: ar per ${P.y} m. ${mG} mėn. nustatyta investavimo strategijos pažeidimų`);
    if (inline) return p(txt);
    return `<div class="lr"><p>${txt}</p><aside class="ln"><label class="nv">Strategijos pažeidimai <select data-viol="${ym}"><option value=""${vs ? '' : ' selected'}>– pasirinkite –</option><option value="ok"${vs === 'ok' ? ' selected' : ''}>Nenustatyta</option><option value="bad"${vs === 'bad' ? ' selected' : ''}>Nustatyta</option></select></label>${stratHint()}</aside></div>`; };
  const stratHint = () => { const S = stratRows(P); if (!S.d) return ''; const bad = S.rows.filter(r => r.st === 'dev'), cash = S.rows.filter(r => r.st === 'cash');
    return `<div class="nq">Pagal ${S.d} sudėtį pro fondus: ${S.rows.length - bad.length - cash.length} iš ${S.rows.length} fondų rizikingų aktyvų dalis nuo strategijos neutralios dalies skiriasi iki 1 p. p.${cash.length ? `; daugiau tik dėl pinigų: ${cash.map(r => gName(r.g)).join(', ')}` : ''}${bad.length ? `</div><div class="nw">⚠ Daugiau nei 1 p. p.: ${bad.map(r => `${gName(r.g)} (${(r.dev >= 0 ? '+' : '−') + Math.abs(r.dev).toFixed(1).replace('.', ',')} p. p.)`).join(', ')}` : ''}. Plačiau – lentelė „SEB strategijos patikra“ žemiau.</div>`; };
  const out = [
    p(`Laba diena, siunčiu pensijų fondų rezultatus už ${P.y} m. ${mG} mėn.${tail}`),
    violP(),
    ixP(NL_BOND, 'mtd', mA, 'obligacijų indeksų', 'obligacijų indeksai'),
    cm('bond', 'LAUKIAMA: obligacijų rinkos priežastys (pajamingumai, infliacija, centriniai bankai, nafta) – su šaltiniais'),
    gr('cBondM', `Grafikas: obligacijų indeksai per ${mG} mėn.`),
    ixP(NL_BOND, 'ytd', `Nuo metų pradžios iki ${mG} pabaigos`, 'obligacijų indeksų', 'obligacijų indeksai'),
    gr('cBondY', 'Grafikas: obligacijų indeksai nuo metų pradžios'),
    cm('macro', 'LAUKIAMA: makroekonominė aplinka (JAV, Europa, centriniai bankai) – su šaltiniais'),
    ixP(NL_EQ, 'mtd', mA, 'akcijų indeksų ir ETF', 'akcijų indeksai ir ETF'),
    p('JAV indeksų grąžos perskaičiuotos eurais (kainų indeksai, be dividendų), ETF – kainos eurais.'),
    cm('eq', 'LAUKIAMA: akcijų rinkos priežastys – su šaltiniais'),
    gr('cEqM', `Grafikas: akcijų indeksai per ${mG} mėn.`),
    ixP(NL_EQ, 'ytd', `Nuo metų pradžios iki ${mG} pabaigos`, 'akcijų indeksų ir ETF', 'akcijų indeksai ir ETF'),
    gr('cEqY', 'Grafikas: akcijų indeksai nuo metų pradžios'),
    ttl(`PF rezultatai MTD (${isoLt(P.m0)} – ${isoLt(P.e)}).`), tbl('mtd', false), tbl('mtd', true),
    p(`${mA}: ${placeSent(G, 'mtd')}`),
    ...(() => { const R = pfRows(P, G); if (!R || !R.rows.length) return [p(ph('LAUKIAMA: portfelių duomenys'))];
      return [pfNote(p(pfSent(R)), 'Kiekvienas skaičius – Excel lape „Portfeliai“ (lentelė iš laiško išimta, savininkas 2026-12-07). Tai portfelių struktūra ketvirčio pabaigoje, ne priežasties įrodymas: kiek ji lėmė grąžų skirtumą, rodytų tik atribucija.')]; })(),
    ttl(`PF rezultatai YTD (${isoLt(P.y0)} – ${isoLt(P.e)}).`), tbl('ytd', false), tbl('ytd', true),
    p(`Nuo metų pradžios: ${placeSent(G, 'ytd')}`),
    ...(() => { const S = pfSeb(); return S ? [pfNote(p(S), 'SFDR klasė – Morningstar (data/fund_attributes.csv). Skaičiuojama nuo viso valdytojo II pakopos turto (LB portfeliai): tiesioginės akcijos ir obligacijos SFDR klasės neturi, todėl neįskaičiuotos (svarbu Swedbank – 45 % tiesioginių akcijų); fondai be žinomos klasės (daugiausia privataus kapitalo) – neįskaičiuoti. Alternatyvos – likvidumo analizės sąrašas (data/liq_alternatives.csv), % viso II pakopos turto. Skaičiai – Excel lapas „Portfeliai“.')] : []; })(),
    ...(() => { const C = pfComp(P); return C.length ? C.map((x, i) => pfNote(p(x), i ? '' : 'Rašomi tik išskirtinumai (istorija – LB portfeliai nuo 2019 m.; alternatyvos – likvidumo analizės sąrašas data/liq_alternatives.csv; II pakopos turto pokytis apima ir grąžą, ir pinigų srautus): „vienintelis“ – kitų valdytojų ≤ 0,5 %; „daugiausia“ – bent 2 kartus daugiau nei kitų didžiausia; pasyvi – ≥ 95 % turto indeksiniuose fonduose; grupės akcijų dalis – kai skiriasi nuo kitų valdytojų vidurkio ≥ 15 p. p. Tiesioginės akcijos, aktyvūs/indeksiniai, swap ETF, aukso fondai – % viso valdytojo II pakopos turto (LB portfeliai); alternatyvos – didžiausia gyvenimo ciklo fondo dalis (sudėtis pro fondus). Skaičiai – Excel lapas „Portfeliai“.')) : [p(ph('LAUKIAMA: konkurentų portfelių duomenys'))]; })(),
    ttl(`PF rezultatai MTD (${isoLt(P.m0)} – ${isoLt(P.e)}) palyginti su lyginamuoju indeksu.`), p(ph('Įterpiama viduje: SEB atribucijos lentelė ir komentaras')),
    ttl(`PF rezultatai YTD (${isoLt(P.y0)} – ${isoLt(P.e)}) palyginti su lyginamuoju indeksu.`), p(ph('Įterpiama viduje: SEB atribucijos lentelė ir komentaras')),
  ];
  let h = out.join('');
  if (inline) h = h.replace(/<span class="ph">/g, '<span style="background:#fff2cc;border:1px dashed #c58a00">');
  return h;
}

/* ---------- grafikai ---------- */
function chart(el, list, P, k) {
  const x0 = k === 'mtd' ? P.m0 : P.y0, ser = [];
  list.forEach(([t, name], i) => { const s = IX[t]; if (!s) return; const b = at(s, x0); if (!b) return;
    const pts = [[x0, 0]]; for (let j = lastOnOrBefore(s, x0) + 1; j < s.d.length && s.d[j] <= P.e; j++) pts.push([s.d[j], (s.v[j] / b[1] - 1) * 100]);
    if (pts.length > 1) ser.push({ provider: t, label: `${nlName(t, lang !== 'lt')} (${t})`, color: NL_COL[i % NL_COL.length], points: pts }); });
  drawLineChart(el, ser, x0, P.e, { zero: true, fmt: v => fmtP(v), endLab: r => r.provider });   // linijų galuose – tikeris ir reikšmė, pilni pavadinimai – legendoje (savininkas 2026-12-04: „Besivystančių … +8,10 %“)
  let lg = el.nextElementSibling; if (!lg || !lg.classList.contains('nllg')) { lg = document.createElement('div'); lg.className = 'nllg'; el.after(lg); }   // legenda po grafiku (siaurame grafike linijų galų užrašų nėra)
  lg.innerHTML = ser.map(r => { const v = r.points[r.points.length - 1][1];
    return `<span><i style="background:${r.color}"></i>${hEsc(r.label)} <b>${fmtP(v)}</b></span>`; }).join('');
}

/* ---------- Excel įrodymų failas ---------- */
async function nlXl() {
  const P = periodOf($('mon').value), G = fundRows(P), wb = XL.book(), L = lang === 'lt';
  const IN = (v, z) => ({ v, s: 'in', z }), D = d => ({ v: d + 25569, z: 'yyyy-mm-dd', s: 'in' });
  // Indeksai: įvestis – trijų datų reikšmės; MTD/YTD – formulės
  const ix = [[{ v: 'Rinkų indeksai: reikšmės laikotarpio datomis', s: 'title' }],
    [{ v: 'Šaltinis: Solactive https://www.solactive.com/index/<ISIN>/ (Astro getDayHistoryChartData), CNBC ts-api.cnbc.com, ECB https://data.ecb.europa.eu (EUR/CAD, EUR/USD). Mėlyni – pradiniai duomenys, juodi – formulės.', s: 'note' }],
    ['Tikeris', 'Pavadinimas', 'Tipas', 'Šaltinis', 'ISIN', 'YTD pradžios data', 'Reikšmė', 'MTD pradžios data', 'Reikšmė', 'Pabaigos data', 'Reikšmė', 'MTD', 'YTD', 'Kas tai'].map(v => ({ v, s: 'hdr' }))];
  const ixRow = {};
  [...NL_BOND, ...NL_EQ, ...NL_EXTRA].forEach(([t, name, typ, src, isin]) => {
    const r = ixRet(t, P), n = ix.length + 1; ixRow[t] = n;
    const cv = NL_CONV[t];
    if (cv && IX[cv[0]] && IX[cv[1]]) {     // eurais = reikšmė vietos valiuta ÷ ECB EUR/valiuta kursas (formulė)
      const cell = (x, row) => x ? { f: `${XL.col(row)}${n + 1}/${XL.col(row)}${n + 2}`, v: x[1], z: '0.0000', s: 'calc' } : null;
      ix.push([t, name, typ, src, isin, r.y0 ? D(r.y0[0]) : null, cell(r.y0, 6), r.m0 ? D(r.m0[0]) : null, cell(r.m0, 8), r.e ? D(r.e[0]) : null, cell(r.e, 10),
        r.mtd == null ? null : { f: `K${n}/I${n}-1`, v: r.mtd / 100, z: '0.00%', s: 'res' }, r.ytd == null ? null : { f: `K${n}/G${n}-1`, v: r.ytd / 100, z: '0.00%', s: 'res' }, nlName(t)]);
      const q = (s, d) => { const x = at(s, d); return x ? IN(x[1], '0.0000') : null; };
      const S0 = IX[cv[0]], F0 = IX[cv[1]];
      ix.push([{ v: `  ${t}, ${cv[2]} (${src.split(' ')[0]})`, s: 'note' }, null, null, src.split(' ')[0], isin, r.y0 ? D(r.y0[0]) : null, q(S0, r.y0 ? r.y0[0] : 0), r.m0 ? D(r.m0[0]) : null, q(S0, r.m0 ? r.m0[0] : 0), r.e ? D(r.e[0]) : null, q(S0, r.e ? r.e[0] : 0)]);
      ix.push([{ v: `  ECB EUR/${cv[2]} kursas`, s: 'note' }, null, null, 'ECB', '', r.y0 ? D(r.y0[0]) : null, q(F0, r.y0 ? r.y0[0] : 0), r.m0 ? D(r.m0[0]) : null, q(F0, r.m0 ? r.m0[0] : 0), r.e ? D(r.e[0]) : null, q(F0, r.e ? r.e[0] : 0)]);
      return;
    }
    ix.push([t, name, typ, src, isin, r.y0 ? D(r.y0[0]) : null, r.y0 ? IN(r.y0[1], '0.0000') : null, r.m0 ? D(r.m0[0]) : null, r.m0 ? IN(r.m0[1], '0.0000') : null, r.e ? D(r.e[0]) : null, r.e ? IN(r.e[1], '0.0000') : null,
      r.mtd == null ? null : { f: `K${n}/I${n}-1`, v: r.mtd / 100, z: '0.00%', s: 'res' }, r.ytd == null ? null : { f: `K${n}/G${n}-1`, v: r.ytd / 100, z: '0.00%', s: 'res' }, nlName(t)]);
  });
  // Fondai: vieneto vertės (įvestis), grąžos ir vietos (formulės: COUNTIFS toje pačioje grupėje)
  const fd = [[{ v: 'II pakopos fondai: vieneto vertės, grąžos ir vietos grupėje', s: 'title' }],
    [{ v: 'Šaltinis: valdytojų skelbiamos vieneto vertės (dashboard duomenys, tik tikros skelbimo dienos). Vieta = 1 + fondų toje pačioje grupėje su didesne grąža skaičius.', s: 'note' }],
    ['Grupė', 'Valdytojas', 'Fondas', 'YTD pradžios data', 'Vieneto vertė', 'MTD pradžios data', 'Vieneto vertė', 'Pabaigos data', 'Vieneto vertė', 'MTD', 'YTD', 'Vieta MTD', 'Vieta YTD'].map(v => ({ v, s: 'hdr' }))];
  const first = fd.length + 1, last = first + G.reduce((a, x) => a + x.fs.length, 0) - 1, sebRow = {};
  G.forEach(x => x.fs.forEach(o => { const n = fd.length + 1; if (o.f.provider === 'SEB') sebRow[x.g.id] = n;
    fd.push([gLab(x.g), labelOf(o.f.provider), o.f.name, o.y0 ? D(o.y0[0]) : null, o.y0 ? IN(o.y0[1], '0.00000') : null, o.m0 ? D(o.m0[0]) : null, o.m0 ? IN(o.m0[1], '0.00000') : null, o.e ? D(o.e[0]) : null, o.e ? IN(o.e[1], '0.00000') : null,
      o.mtd == null ? null : { f: `I${n}/G${n}-1`, v: o.mtd / 100, z: '0.00%', s: 'calc' }, o.ytd == null ? null : { f: `I${n}/E${n}-1`, v: o.ytd / 100, z: '0.00%', s: 'calc' },
      o.mtdP == null ? null : { f: `IF(J${n}="","",1+COUNTIFS($A$${first}:$A$${last},A${n},$J$${first}:$J$${last},">"&J${n}))`, v: o.mtdP, s: 'res' },
      o.ytdP == null ? null : { f: `IF(K${n}="","",1+COUNTIFS($A$${first}:$A$${last},A${n},$K$${first}:$K$${last},">"&K${n}))`, v: o.ytdP, s: 'res' }]); }));
  // Santrauka: kiekvienas laiško skaičius – nuoroda
  const sm = [[{ v: `Laiško skaičiai: ${P.y} m. ${MON_G[P.m - 1]} mėn.`, s: 'title' }], [{ v: 'Kiekvienas skaičius – formulė į lapus „Indeksai“ ir „Fondai“.', s: 'note' }],
    ['Kas', 'MTD', 'YTD', 'Kur skaičiuojama'].map(v => ({ v, s: 'hdr' }))];
  [...NL_BOND, ...NL_EQ].forEach(([t, name]) => { const n = ixRow[t], r = ixRet(t, P);
    sm.push([name, r.mtd == null ? null : { f: `Indeksai!L${n}`, v: r.mtd / 100, z: '0.00%', s: 'calc' }, r.ytd == null ? null : { f: `Indeksai!M${n}`, v: r.ytd / 100, z: '0.00%', s: 'calc' }, `Indeksai, ${n} eilutė`]); });
  G.forEach(x => { const n = sebRow[x.g.id], o = x.fs.find(q => q.f.provider === 'SEB'); if (!n || !o) return;
    sm.push([`SEB vieta grupėje ${gLab(x.g)} (iš ${o.mtdN})`, o.mtdP == null ? null : { f: `Fondai!L${n}`, v: o.mtdP, s: 'calc' }, o.ytdP == null ? null : { f: `Fondai!M${n}`, v: o.ytdP, s: 'calc' }, `Fondai, ${n} eilutė`]); });
  const ab = [[{ v: 'Naujienlaiškio duomenys – įrodymų failas', s: 'title' }], [{ v: 'Šaltinis: pensijų fondų dashboard (vieši duomenys). Sukurta ' + new Date().toISOString().slice(0, 16).replace('T', ' '), s: 'note' }], [],
    ['Ataskaitinis mėnuo', `${P.y}-${String(P.m).padStart(2, '0')}`], ['YTD pradžia', D(P.y0)], ['MTD pradžia', D(P.m0)], ['Pabaiga', D(P.e)], [],
    [{ v: 'Spalvos', s: 'b' }], [{ v: '1,2345', s: 'in' }, 'pradiniai duomenys (mėlyni)'], [{ v: '1,2345', s: 'calc' }, 'formulė'], [{ v: '1,2345', s: 'res' }, 'rezultatas, cituojamas laiške'], [],
    [{ v: 'Lapai', s: 'b' }], ['Santrauka – laiško skaičiai'], ['Indeksai – rinkų indeksai'], ['Fondai – II pakopos fondai'], [],
    [{ v: 'Metodika', s: 'b' }], ['Grąža = pabaigos reikšmė ÷ pradžios reikšmė − 1; reikšmė – paskutinė iki datos (imtinai).'], ['YTD pradžia – ankstesnių metų gruodžio 31 d. (kaip Bloomberg YTD grafikuose).'],
    ['SOLEBLS eurais = Solactive reikšmė CAD ÷ ECB EUR/CAD kursas tą dieną.'], ['JAV indeksai eurais = CNBC kainų indekso reikšmė USD ÷ ECB EUR/USD kursas tą dieną (be dividendų); ETF – Xetra kainos eurais (be dividendų).']];
  XL.sheet(wb, 'Apie failą', ab, { cols: [40, 60] });
  XL.sheet(wb, 'Santrauka', sm, { cols: [62, 12, 12, 22], freeze: { r: 3 } });
  XL.sheet(wb, 'Indeksai', ix, { cols: [12, 58, 18, 14, 15, 12, 12, 12, 12, 12, 12, 10, 10], freeze: { r: 3, c: 1 } });
  XL.sheet(wb, 'Fondai', fd, { cols: [16, 12, 46, 12, 12, 12, 12, 12, 12, 10, 10, 10, 10], freeze: { r: 3 }, filter: `A3:M${last}` });
  { const S = stratRows(P), IN2 = (v, z) => ({ v, s: 'in', z: z || '0.00' });
    const st = [[{ v: `SEB strategijos patikra: rizikingų aktyvų dalis vs neutralus strategijos svoris (${S.d || '–'})`, s: 'title' }],
      [{ v: 'Šaltiniai: SEB strategijų aprašymai (https://www.seb.lt/sites/default/files/invest_reviews/…, 11 lentelė), LB ketvirčio portfeliai + Morningstar fondų sudėtis (data/lookthrough.csv). Rizikingi = akcijos + alternatyvos. Mėlyni – pradiniai duomenys, juodi – formulės.', s: 'note' }],
      ['Fondas', 'Ketvirčio pab.', 'Neutralus rizikingų svoris, %', 'Strategijos PDF', 'Akcijos, %', 'Alternatyvos, %', 'Obligacijos, %', 'Pinigai, %', 'Kita, %', 'Rizikingi, %', 'Nukrypimas, p. p.', 'Nukrypimas be pinigų, p. p.', 'Vertinimas'].map(v => ({ v, s: 'hdr' }))];
    S.rows.forEach(r => { const n = st.length + 1;
      st.push([`SEB ${gName(r.g)}`, S.d, IN2(r.neu), r.s.source_url, IN2(r.m.eq || 0), IN2(r.m.alt || 0), IN2(r.m.bd || 0), IN2(r.m.cash || 0), IN2(r.m.oth || 0),
        { f: `E${n}+F${n}`, v: r.risky, z: '0.00', s: 'calc' }, { f: `J${n}-C${n}`, v: r.dev, z: '+0.00;-0.00', s: 'res' }, { f: `J${n}/(100-H${n})*100-C${n}`, v: r.devX, z: '+0.00;-0.00', s: 'calc' },
        { f: `IF(ABS(K${n})<=1,"iki 1 p. p.",IF(ABS(L${n})<=1,"daugiau nei 1 p. p. tik dėl pinigų","daugiau nei 1 p. p."))`, v: ST_TXT[r.st] }]); });
    XL.sheet(wb, 'Strategija', st, { cols: [24, 12, 14, 40, 10, 10, 10, 10, 10, 11, 12, 14, 30], freeze: { r: 3 } }); }
  { const pf = pfOf(P); if (pf) {   // Portfeliai: pradiniai duomenys (mėlyni) + grupių palyginimas formulėmis
    const IN2 = v => v == null ? null : { v, s: 'in', z: '0.00' }, ks = Object.keys(pf.cur.f).sort();
    const sh = [[{ v: `Portfelių struktūra ${pf.cur.d} (naujausia turima ketvirčio pabaiga)`, s: 'title' }],
      [{ v: 'Šaltinis: LB II pakopos pensijų fondų ketvirčio portfeliai (https://www.lb.lt/lt/pensiju-fondai-1) + Morningstar fondų/ETF sudėtis (sudėtis pro fondus, data/lookthrough.csv). Akcijos…Kita, 10 didžiausių – % fondo turto; JAV, Euro zona – % akcijų.', s: 'note' }],
      ['Valdytojas', 'Grupė', 'Akcijos, %', 'Obligacijos, %', 'Pinigai, %', 'Alternatyvos, %', 'Kita, %', 'JAV, % akcijų', 'Euro zona, % akcijų', '10 didžiausių, %', 'Sudėtis žinoma, % turto', `Akcijos ${pf.prev ? pf.prev.d : ''}, %`].map(v => ({ v, s: 'hdr' }))];
    ks.forEach(k => { const [m, g] = k.split('|'), v = pf.cur.f[k], pv = pf.prev && pf.prev.f[k];
      sh.push([m === 'SEB' ? 'SEB' : labelOf(m), g === 'turto' ? 'Turto išsaugojimo' : g.replace('-', '–'), IN2(v.eq), IN2(v.bd), IN2(v.cash), IN2(v.alt), IN2(v.oth), IN2(v.us), IN2(v.ez), IN2(v.top10), IN2(v.cov), IN2(pv && pv.eq)]); });
    const L = sh.length; sh.push([]);
    sh.push([{ v: 'SEB ir kitų valdytojų vidurkis pagal grupę (formulės)', s: 'b' }]);
    sh.push(['Grupė', 'SEB akcijos, %', 'Kitų vid. akcijos, %', 'Skirtumas, p. p.', 'SEB alternatyvos, %', 'Kitų vid. alternatyvos, %', 'SEB JAV, % akcijų', 'Kitų vid. JAV, % akcijų'].map(v => ({ v, s: 'hdr' })));
    const R = pfRows(P, fundRows(P));
    (R ? R.rows : []).forEach(r => { const n = sh.length + 1, A = `$A$4:$A$${L}`, B = `$B$4:$B$${L}`, col = c => `$${c}$4:$${c}$${L}`;
      const seb = c => `SUMIFS(${col(c)},${A},"SEB",${B},$A${n})`, oth = c => `AVERAGEIFS(${col(c)},${A},"<>SEB",${B},$A${n})`;
      sh.push([gLab(r.g), { f: seb('C'), v: r.seb.eq, z: '0.0', s: 'calc' }, { f: oth('C'), v: r.oEq, z: '0.0', s: 'calc' }, { f: `B${n}-C${n}`, v: r.seb.eq - r.oEq, z: '+0.0;-0.0', s: 'res' },
        { f: seb('F'), v: r.seb.alt, z: '0.0', s: 'calc' }, { f: oth('F'), v: r.oAlt, z: '0.0', s: 'calc' }, { f: seb('H'), v: r.seb.us, z: '0', s: 'calc' },
        { f: `AVERAGEIFS(${col('H')},${A},"<>SEB",${B},$A${n},${col('C')},">5")`, v: r.oUs, z: '0', s: 'calc' }]); });
    if (NL.pfx && NL.pfx.m) { sh.push([]); sh.push([{ v: `Valdytojų išskirtinumai (${NL.pfx.d}, % viso valdytojo II pakopos turto; LB portfeliai, fondų požymiai – data/fund_attributes.csv)`, s: 'b' }]);
      sh.push(['Valdytojas', 'Tiesioginės akcijos, %', 'Aktyvūs fondai, %', 'Indeksiniai fondai ir ETF, %', 'Sintetiniai (swap) ETF, %', 'Aukso sektoriaus fondai, %', 'SFDR 8/9 fondai, %', 'Fondai be SFDR klasės, %', 'Aukso fondas'].map(v => ({ v, s: 'hdr' })));
      NL_ORDER.forEach(m => { const x = NL.pfx.m[m]; if (x) sh.push([m === 'SEB' ? 'SEB' : labelOf(m), IN2(x.deq), IN2(x.act), IN2(x.idx), IN2(x.swap), IN2(x.gold), IN2(x.s89), IN2(x.sna), x.gn || '']); }); }
    XL.sheet(wb, 'Portfeliai', sh, { cols: [20, 18, 11, 12, 10, 13, 9, 12, 13, 13, 14, 14], freeze: { r: 3 }, filter: `A3:L${L}` }); } }
  await XL.save(wb, `Naujienlaiskis_${P.y}-${String(P.m).padStart(2, '0')}.xlsx`);
}

/* ---------- puslapis ---------- */
function monthOpts() {
  const out = [], [ly, lm] = iso(lastDataDay).split('-').map(Number);
  for (let y = ly, m = lm; y > 2022; ) { out.push(`${y}-${String(m).padStart(2, '0')}`); if (--m === 0) { m = 12; y--; } }
  return out;
}
function render() {
  const t = nlT(), sel = $('mon'), opts = monthOpts();
  if (!sel.options.length) {
    const cur = opts[0], P0 = periodOf(cur);
    sel.innerHTML = opts.map(v => { const [y, m] = v.split('-').map(Number), Pp = periodOf(v); return `<option value="${v}">${y} m. ${MON_N[m - 1]}${Pp.part ? ' ' + t.partial(iso(Pp.e)) : ''}</option>`; }).join('');
    sel.value = P0.part && opts[1] ? opts[1] : cur;
    sel.onchange = render;
  }
  const P = periodOf(sel.value), G = fundRows(P);
  ['hTop', 'nTop', 'lMon', 'hLet', 'nLet', 'hBond', 'nBond', 'hEq', 'nEq', 'hFm', 'hFy', 'hNext', 'nNext'].forEach(k => { const e = $(k); if (e) e.textContent = t[k]; });
  $('cpBtn').textContent = t.cp; $('emlBtn').textContent = t.eml;
  const mN = lang === 'lt' ? `${P.y} m. ${MON_G[P.m - 1]} mėn.` : `${P.y}-${String(P.m).padStart(2, '0')}`;
  $('hBondM').textContent = `${t.hBond}: ${mN}, %`; $('hEqM').textContent = `${t.hEq}: ${mN}, %`;
  $('hBondY').textContent = `${t.hBond}: ${t.chY}`; $('hEqY').textContent = `${t.hEq}: ${t.chY}`;
  $('nFm').textContent = t.nF(iso(P.m0), iso(P.e)); $('nFy').textContent = t.nF(iso(P.y0), iso(P.e));
  $('letter').innerHTML = letterHTML(P, false); placeNotes();
  $('tBond').innerHTML = ixTable(NL_BOND, P); $('tEq').innerHTML = ixTable([...NL_EQ, ...NL_EXTRA], P);
  $('tFmR').innerHTML = fundTable(G, 'mtd', false); $('tFmP').innerHTML = fundTable(G, 'mtd', true);
  $('tFyR').innerHTML = fundTable(G, 'ytd', false); $('tFyP').innerHTML = fundTable(G, 'ytd', true);
  { const S = stratRows(P); $('hSt').textContent = 'SEB strategijos patikra' + (S.d ? ` (${S.d})` : '');
    $('nSt').textContent = S.d ? `Faktinė sudėtis pro fondus (LB ketvirčio portfeliai + Morningstar fondų sudėtis) ${S.d} vs neutralus rizikingų turto klasių svoris pagal fondo strategiją tais metais (SEB strategijų aprašymai, 11 lentelė; skaičius – nuoroda į PDF). Rizikingi = akcijos + alternatyvos (privatus kapitalas, NT fondai ir kt., strategijos 12 p.). Strategijoje nuokrypių ribos skaičiais nenurodytos; iki 1 p. p. laikoma nesvarbiu (kasdieniai srautai, pinigai). „Be pinigų“ – rizikingų dalis neskaičiuojant pinigų. Likusi dalis – obligacijos ir kita (išvestinės FP).` : 'Ketvirčio sudėties duomenų dar nėra.';
    $('tSt').innerHTML = S.d ? stratTable(S) : ''; }
  chart($('cBondM'), NL_BOND, P, 'mtd'); chart($('cBondY'), NL_BOND, P, 'ytd');
  chart($('cEqM'), NL_EQ, P, 'mtd'); chart($('cEqY'), NL_EQ, P, 'ytd');
  nlImgs = null; const tok = ++nlTok;
  letterImgs().then(m => { if (tok !== nlTok) return; nlImgs = m; $('letter').innerHTML = letterHTML(P, false, m); placeNotes(); });
}
const nlViolMem = {};
const nlViolGet = ym => { try { return localStorage.getItem('nlViol_' + ym) || nlViolMem[ym] || ''; } catch (e) { return nlViolMem[ym] || ''; } };
document.addEventListener('change', e => { const x = e.target.closest('[data-viol]'); if (!x) return;
  nlViolMem[x.dataset.viol] = x.value; try { localStorage.setItem('nlViol_' + x.dataset.viol, x.value); } catch (er) { /* be naršyklės atminties – galioja iki perkrovimo */ }
  $('letter').innerHTML = letterHTML(periodOf($('mon').value), false, nlImgs); placeNotes(); });
/* paraštės pastabos: kiekviena – ties savo pastraipa; jei užliptų ant ankstesnės – nustumiama žemyn */
function placeNotes() {
  const L = $('letter'); if (!L) return; let y = 0; const wide = innerWidth > 1180;
  L.querySelectorAll('.lr').forEach(r => { const a = r.querySelector('.ln'), pp = r.querySelector('p'); if (!a || !pp) return;
    if (!wide) { a.style.top = ''; return; } const top = Math.max(pp.offsetTop, y); a.style.top = top + 'px'; y = top + a.offsetHeight + 10; });
  L.style.minHeight = wide && y ? y + 'px' : '';
}
addEventListener('resize', () => placeNotes());
document.addEventListener('mouseover', e => {   // skaičius tekste ↔ jo citata paraštėje
  const L = $('letter'); if (!L) return; L.querySelectorAll('.hl').forEach(x => x.classList.remove('hl'));
  const m = e.target.closest && e.target.closest('.letter mark.nn[data-j], .letter .nq[data-j]'); if (!m) return;
  const r = m.closest('.lr'), j = m.dataset.j; if (!r) return;
  r.querySelectorAll(`[data-j="${j}"]`).forEach(x => x.classList.add('hl'));
});
/* grafikai laiškui: PNG (2× raiška) iš kortelių grafikų → data: URL; tas pats ir kopijuojant, ir .eml faile */
let nlImgs = null, nlTok = 0;
const blobUrl = b => new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(b); });
async function letterImgs() {
  const m = {};
  for (const k of ['cBondM', 'cBondY', 'cEqM', 'cEqY']) {
    const box = $(k); if (!box || !box.querySelector('svg') || !box.clientWidth) continue;
    try { const b = await chartPng(box, { w: 760, h: 300 }), bm = await createImageBitmap(b); m[k] = { src: await blobUrl(b), w: Math.round(bm.width / 2), h: Math.round(bm.height / 2) }; } catch (e) { /* be grafiko – lieka geltona vieta */ }
  }
  return m;
}
async function ensureImgs() { if (!nlImgs) nlImgs = await letterImgs(); return nlImgs; }
function nlSubject(P) { return `Pensijų fondų rezultatai – ${P.y} m. ${MON_G[P.m - 1]} mėn.`; }
/* .eml su X-Unsent: 1 – Outlook atidaro kaip naują (nesiųstą) laišką su įterptais grafikais (CID) */
async function nlEml() {
  const P = periodOf($('mon').value), m = await ensureImgs(), parts = [];
  let html = `<html><head><meta charset="utf-8"></head><body><div style="font-family:Calibri,Arial,sans-serif;font-size:11pt">${letterHTML(P, true, m)}</div></body></html>`;
  Object.keys(m).forEach((k, i) => { const cid = `${k}.${i}@nl`; html = html.split(m[k].src).join(`cid:${cid}`);
    parts.push(`Content-Type: image/png; name="${k}.png"\r\nContent-Transfer-Encoding: base64\r\nContent-ID: <${cid}>\r\nContent-Disposition: inline; filename="${k}.png"\r\n\r\n${m[k].src.split(',')[1].replace(/.{76}/g, '$&\r\n')}`); });
  const b64 = s => { const u = new TextEncoder().encode(s); let x = ''; for (let i = 0; i < u.length; i += 0x8000) x += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(x).replace(/.{76}/g, '$&\r\n'); };
  const B = 'nl_' + Date.now().toString(36), subj = '=?UTF-8?B?' + btoa(String.fromCharCode(...new TextEncoder().encode(nlSubject(P)))) + '?=';
  const eml = [`X-Unsent: 1`, `Subject: ${subj}`, `MIME-Version: 1.0`, `Content-Type: multipart/related; boundary="${B}"; type="text/html"`, '',
    `--${B}`, 'Content-Type: text/html; charset="utf-8"', 'Content-Transfer-Encoding: base64', '', b64(html),
    ...parts.map(x => `--${B}\r\n${x}`), `--${B}--`, ''].join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([eml], { type: 'message/rfc822' }));
  a.download = `naujienlaiskis_${P.y}-${String(P.m).padStart(2, '0')}.eml`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}
$('cpBtn').onclick = async () => {
  const P = periodOf($('mon').value), m = await ensureImgs(), html = `<div style="font-family:Calibri,Arial,sans-serif;font-size:11pt">${letterHTML(P, true, m)}</div>`, b = $('cpBtn');
  const tmp = document.createElement('div'); tmp.innerHTML = html.replace(/<\/p>/g, '\n\n</p>'); const txt = tmp.textContent.replace(/\n{3,}/g, '\n\n').trim();
  try { await navigator.clipboard.write([new ClipboardItem({ 'text/html': new Blob([html], { type: 'text/html' }), 'text/plain': new Blob([txt], { type: 'text/plain' }) })]); }
  catch (e) { try { await navigator.clipboard.writeText(txt); } catch (e2) { return; } }
  b.textContent = nlT().cpOk; setTimeout(() => { b.textContent = nlT().cp; }, 1500);
};
$('xlBtn').onclick = () => nlXl();
$('emlBtn').onclick = () => nlEml();
renderHeader('newsletter', render);
render();
