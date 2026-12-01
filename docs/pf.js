/* Portfelių polapis: Lietuvos banko ketvirtinės fondų portfelių ataskaitos (nuo 2019 m.).
   1) Ketvirčio didžiausi pokyčiai – ką valdytojai (ar fondai) pirko ir pardavė;
   2) Fondo portfelis – visos pasirinkto fondo pozicijos, jų pokyčiai ir kiekvienos pozicijos istorija. */
addStrings({
  tcTitle: 'Biggest changes in the quarter',
  tcLead: 'What the managers bought and sold during the quarter. Trades are estimated from the change in the number of units (shares, ETF units, bond nominal) between two quarter-end reports, valued at the quarter-end price, so price moves alone do not count as trades.',
  fcTitle: 'Fund portfolio',
  fcLead: 'All positions of one fund at the end of the chosen quarter, compared with the previous quarter. Click a position to see its history since 2019, together with the same position in the other managers’ funds of the same age group.',
  quarter: 'Quarter', vs: 'vs', pillar: 'Pillar', all: 'All', manager: 'Manager', level: 'Show by',
  lvMgr: 'Manager', lvFund: 'Fund', assetType: 'Assets', action: 'Change', sortBy: 'Sort by',
  sortEur: 'Amount, €', sortW: 'Weight change',
  acts: { all: 'All', buy: 'Bought', sell: 'Sold', new: 'New', exit: 'Sold out', matured: 'Matured' },
  types: { all: 'All securities', e: 'Shares', b: 'Bonds', f: 'Funds & ETFs', c: 'Cash & deposits', d: 'Derivatives' },
  kis: { 1: 'bond fund', 2: 'mixed fund', 3: 'equity fund', 4: 'money market fund', 5: 'real estate fund', 6: 'hedge fund', 7: 'other fund (private equity etc.)' },
  thMgr: 'Manager', thFund: 'Fund', thPos: 'Position', thAct: 'Change', thTrade: 'Traded (est.)', thValue: 'Value at end', thW0: 'Weight before',
  thW1: 'Weight after', thDw: 'Change, pp', thType: 'Type', thCty: 'Country', thW: 'Weight', thDq: 'Units change',
  thQ: 'Quarter', thDwF: 'Weight change, pp', wWas: 'Weight at the end of the previous quarter → this quarter', phSame: 'unchanged', phCur: 'Quarter shown in the table on the left', phPrev: 'Previous quarter – changes are measured against it', thUnits: 'Units', nFunds: n => `${n} fund${n === 1 ? '' : 's'}`,
  more: n => `Show ${n} more`, noRows: 'No changes match the filters.',
  tcNote: q => `Weight = share of the manager’s (or fund’s) portfolio in the selected pillar. “New” = not held at the end of the previous quarter, “Sold out” = no longer held; “Matured” = the bond reached its maturity date by the quarter end (not sold – the issuer repaid it). Cash, deposits and derivatives have no units, so they are not listed here – see the fund portfolio below. Data: Bank of Lithuania, quarterly pension fund portfolio reports (${q}).`,
  altTitle: 'Alternative investments',
  altLead: 'Share of illiquid alternative funds – private equity and venture capital, infrastructure and energy, real estate, private debt, forests – in each portfolio. They cannot be sold quickly, so when participants leave a fund (for example after the 2026 pension reform) and liquid securities are sold, the share of alternatives grows by itself.',
  alts: { pe: 'Private equity & venture', infra: 'Infrastructure & energy', re: 'Real estate', debt: 'Private debt', forest: 'Forest & land', hedge: 'Hedge funds' },
  altNone: m => `No alternative funds at all: ${m}.`, altShort: 'alternatives', altAll: 'Alternative funds', kAlt: 'Alternatives',
  altChart: 'Share of alternatives in the manager’s portfolios (all funds of the pillar together), %', fromQ: 'From', toQ: 'To',
  thAltV: 'Alternatives, value', thAltMix: 'Of which', thChgAlt: 'Alternatives value', thChgTot: 'Whole fund (net assets)', thChg: (a, b) => `Change ${a} → ${b}`,
  altNote: 'Alternative = Bank of Lithuania fund types 5 (real estate), 6 (hedge) and 7 (other: private equity, venture, infrastructure, private debt), excluding exchange-traded ETF/UCITS funds. The split by kind is based on the fund name. The last two columns compare the value of alternatives and the value of the whole fund (sum of all positions ≈ net assets) between the two chosen quarters; for example, a fund that paid out to participants leaving after the reform shrank from 59.6 m € to 37.1 m € (−38 %). If alternatives’ value barely changes while the whole fund shrinks, the higher share comes from selling liquid assets. Click a fund to open its portfolio.',
  fund: 'Fund', kTotal: 'Portfolio value', kPos: 'Positions', kTop10: 'Top 10 positions', kNew: 'New / sold out',
  showExits: 'Sold-out positions are listed at the bottom.',
  fcNote: 'Weight = position value ÷ sum of all positions (≈ net assets). Change in units shows buying or selling; a change in weight can also come from price moves. Funds are shown with their full official name from the fund’s page, KID or justETF (otherwise from the OpenFIGI catalogue by ISIN); if the report gives only the management company, it is shown below the name.',
  phPick: 'Click a position in the table', phMeta: 'Weight in the portfolio at each quarter end, %',
  phPeers: 'Columns: this fund. Dots: the same position in the other managers’ funds of the same age group (0 % = not held).',
  pIIa: 'II pillar', pIIIa: 'III pillar', closed: 'closed',
  foot: 'Source: Bank of Lithuania, quarterly reports on pension fund investment portfolios (from Q3 2019). Positions are matched by ISIN code across quarters. For information only, not investment advice.',
}, {
  tcTitle: 'Didžiausi ketvirčio pokyčiai',
  tcLead: 'Ką valdytojai pirko ir pardavė per ketvirtį. Sandoriai įvertinami pagal vienetų skaičiaus (akcijų, ETF vienetų, obligacijų nominalo) pokytį tarp dviejų ketvirčio pabaigos ataskaitų, kaina – ketvirčio pabaigos, todėl vien kainos pokytis sandoriu nelaikomas.',
  fcTitle: 'Fondo portfelis',
  fcLead: 'Visos vieno fondo pozicijos pasirinkto ketvirčio pabaigoje, palyginti su ankstesniu ketvirčiu. Paspaudus poziciją matyti jos istorija nuo 2019 m. kartu su ta pačia pozicija kitų valdytojų tos pačios amžiaus grupės fonduose.',
  quarter: 'Ketvirtis', vs: 'palyginti su', pillar: 'Pakopa', all: 'Visi', manager: 'Valdytojas', level: 'Rodyti pagal',
  lvMgr: 'Valdytoją', lvFund: 'Fondą', assetType: 'Turtas', action: 'Pokytis', sortBy: 'Rikiuoti pagal',
  sortEur: 'Sumą, €', sortW: 'Svorio pokytį',
  acts: { all: 'Visi', buy: 'Pirko', sell: 'Pardavė', new: 'Nauja', exit: 'Pardavė visą', matured: 'Išpirkta' },
  types: { all: 'Visi vertybiniai popieriai', e: 'Akcijos', b: 'Obligacijos', f: 'Fondai ir ETF', c: 'Pinigai ir indėliai', d: 'Išvestinės' },
  kis: { 1: 'obligacijų fondas', 2: 'mišrus fondas', 3: 'akcijų fondas', 4: 'pinigų rinkos fondas', 5: 'nekilnojamo turto fondas', 6: 'rizikos draudimo fondas', 7: 'kitas fondas (privataus kapitalo ir pan.)' },
  thMgr: 'Valdytojas', thFund: 'Fondas', thPos: 'Pozicija', thAct: 'Pokytis', thTrade: 'Sandorių suma (įvert.)', thValue: 'Vertė pabaigoje', thW0: 'Svoris prieš',
  thW1: 'Svoris po', thDw: 'Pokytis, p. p.', thType: 'Tipas', thCty: 'Šalis', thW: 'Svoris', thDq: 'Vienetų pokytis',
  thQ: 'Ketvirtis', thDwF: 'Svorio pokytis, p. p.', wWas: 'Svoris ankstesnio ketvirčio pabaigoje → šio ketvirčio pabaigoje', phSame: 'nepakito', phCur: 'Šis ketvirtis rodomas kairėje lentelėje', phPrev: 'Ankstesnis ketvirtis – su juo lyginami pokyčiai', thUnits: 'Vienetai', nFunds: n => `${n} fond${n === 1 ? 'as' : n < 10 ? 'ai' : 'ų'}`,
  more: n => `Rodyti dar ${n}`, noRows: 'Pagal pasirinktus filtrus pokyčių nėra.',
  tcNote: q => `Svoris = dalis valdytojo (ar fondo) portfelio pasirinktoje pakopoje. „Nauja“ = ankstesnio ketvirčio pabaigoje nebuvo, „Pardavė visą“ = nebeliko; „Išpirkta“ = obligacijos išpirkimo data sukako iki ketvirčio pabaigos (fondas jos nepardavė – emitentas grąžino pinigus). Pinigai, indėliai ir išvestinės priemonės neturi vienetų, todėl čia nerodomi – žr. fondo portfelį žemiau. Duomenys: Lietuvos bankas, ketvirtinės pensijų fondų portfelių ataskaitos (${q}).`,
  altTitle: 'Alternatyvios investicijos',
  altLead: 'Nelikvidžių alternatyvių fondų – privataus ir rizikos kapitalo, infrastruktūros ir energetikos, nekilnojamo turto, privačios skolos, miškų – dalis kiekviename portfelyje. Jų greitai parduoti negalima, todėl kai dalyviai palieka fondą (pvz. po 2026 m. pensijų reformos) ir parduodami likvidūs vertybiniai popieriai, alternatyvų dalis išauga savaime.',
  alts: { pe: 'Privatus ir rizikos kapitalas', infra: 'Infrastruktūra ir energetika', re: 'Nekilnojamas turtas', debt: 'Privati skola', forest: 'Miškai ir žemė', hedge: 'Rizikos draudimo fondai' },
  altNone: m => `Alternatyvių fondų neturi: ${m}.`, altShort: 'alternatyvios', altAll: 'Alternatyvūs fondai', kAlt: 'Alternatyvios',
  altChart: 'Alternatyvų dalis valdytojo portfeliuose (visi pakopos fondai kartu), %', fromQ: 'Nuo', toQ: 'Iki',
  thAltV: 'Alternatyvų vertė', thAltMix: 'Iš jų', thChgAlt: 'Alternatyvų vertė', thChgTot: 'Viso fondo turtas', thChg: (a, b) => `Pokytis ${a} → ${b}`,
  altNote: 'Alternatyvios = Lietuvos banko KIS tipai 5 (nekilnojamas turtas), 6 (rizikos draudimo) ir 7 (kiti: privatus ir rizikos kapitalas, infrastruktūra, privati skola), išskyrus biržoje prekiaujamus ETF / UCITS fondus. Skirstymas pagal rūšį – pagal fondo pavadinimą. Paskutiniai du stulpeliai lygina alternatyvų vertę ir viso fondo turtą (visų pozicijų suma ≈ grynieji aktyvai) tarp dviejų pasirinktų ketvirčių; pvz. fondas, išmokėjęs pinigus po reformos pasitraukusiems dalyviams, sumažėjo nuo 59,6 iki 37,1 mln. € (−38 %). Jei alternatyvų vertė beveik nesikeičia, o viso fondo turtas mažėja, didesnė dalis atsiranda dėl likvidaus turto pardavimo. Paspaudus fondą atidaromas jo portfelis.',
  fund: 'Fondas', kTotal: 'Portfelio vertė', kPos: 'Pozicijų', kTop10: '10 didžiausių pozicijų', kNew: 'Naujos / parduotos',
  showExits: 'Visiškai parduotos pozicijos – lentelės apačioje.',
  fcNote: 'Svoris = pozicijos vertė ÷ visų pozicijų suma (≈ grynieji aktyvai). Vienetų pokytis rodo pirkimą ar pardavimą; svoris gali keistis ir dėl kainų. Fondai rodomi pilnu oficialiu pavadinimu iš fondo puslapio, KID dokumento ar justETF (kitaip – iš OpenFIGI katalogo pagal ISIN); jei ataskaitoje nurodyta tik valdymo bendrovė, ji rodoma po pavadinimu.',
  phPick: 'Paspauskite poziciją lentelėje', phMeta: 'Svoris portfelyje kiekvieno ketvirčio pabaigoje, %',
  phPeers: 'Stulpeliai – šis fondas. Taškai – ta pati pozicija kitų valdytojų tos pačios amžiaus grupės fonduose (0 % = neturėjo).',
  pIIa: 'II pakopa', pIIIa: 'III pakopa', closed: 'uždarytas',
  foot: 'Šaltinis: Lietuvos bankas, ketvirtinės pensijų fondų investicijų portfelių ataskaitos (nuo 2019 m. III ketv.). Pozicijos ketvirčiuose susiejamos pagal ISIN kodą. Informacinė medžiaga, ne investavimo rekomendacija.',
});

/* ---------- duomenys ---------- */
const MGRS = ['Allianz', 'Artea', 'Goindex', 'Luminor', 'SEB', 'Swedbank'];      // tvarka = spalvos --s1..--s6
var DATA = { providers: MGRS.map(m => ({ id: m, label: m })) };                // drawLineChart spalvoms ir pavadinimams
const Q = PF.quarters, NQ = Q.length, QDAY = Q.map(dayOf);
const qLabel = i => { const [y, m] = Q[i].split('-'); return lang === 'lt' ? `${y} m. ${['I', 'II', 'III', 'IV'][m / 3 - 1]} ketv.` : `Q${m / 3} ${y}`; };
const S = PF.secs.map((s, i) => ({ si: i, name: s[0], t: s[1], cty: s[2], cur: s[3], kis: s[4], isin: s[5], co: s[6], alt: s[7] || '', fn: s[8] || '',
  a: s[9] ? { ac: s[9][0], reg: s[9][1], em: s[9][2], ap: s[9][3], sfdr: s[9][4], ter: s[9][5], hdg: s[9][6], th: s[9][7], src: s[9][8] } : null,
  bt: s[10] ? { mat: s[10][0], cpn: s[10][1], frn: s[10][2] } : null }));
// obligacijų YTM ir trukmė: BM[pozicija].get(ketvirtis) = { y: YTM %, md: modifikuota trukmė, yrs: metai iki išpirkimo }
const BM = {};
Object.entries(PF.bm || {}).forEach(([si, a]) => { const m = BM[si] = new Map(); for (let i = 0; i < a.length; i += 4) m.set(a[i], { y: a[i + 1], md: a[i + 2], yrs: a[i + 3] }); });
const bondAt = (si, qi) => BM[si] && BM[si].get(qi);
const FUNDS = PF.funds.map(f => {
  const q = Array.from({ length: NQ }, () => null);        // q[ketvirtis] = Map(pozicija -> {u, v}) arba null (fondo nebuvo)
  for (let i = 0; i < f.r.length; i += 4) {
    const [qi, si, u, v] = [f.r[i], f.r[i + 1], f.r[i + 2], f.r[i + 3]];
    (q[qi] = q[qi] || new Map()).set(si, { u, v });
  }
  const tot = q.map(m => m ? [...m.values()].reduce((a, x) => a + x.v, 0) : 0);
  const last = q.map((m, i) => m ? i : -1).filter(i => i >= 0).pop();
  return { ...f, q, tot, last };
});
const fundBy = Object.fromEntries(FUNDS.map(f => [f.c, f]));
// fondams rodomas pilnas oficialus pavadinimas (data/fund_attributes.csv, kitaip OpenFIGI); jei ataskaitoje nurodyta tik bendrovė – ji antroje eilutėje
const posLabel = s => s.fn ? s.fn : s.co && s.isin ? `${s.name} · ${s.isin}` : s.name;
const posSub = s => `${s.co && s.fn ? s.name + ' · ' : ''}${typeLabel(s)} · ${s.cty || '–'}${s.isin && (!s.co || s.fn) ? ' · ' + s.isin : ''}`;
const typeLabel = s => { const l = s.alt ? T().alts[s.alt] : s.t === 'f' && s.kis ? (T().kis[s.kis] || T().types.f) : T().types[s.t]; return l[0].toUpperCase() + l.slice(1); };
const fundName = f => { let n = f.g === 'turto' ? f.n.replace('turto išsaugojimo', lang === 'lt' ? 'turto išsaugojimo' : 'capital preservation') : f.n;
  if (/apriboto/.test(f.full || '') && !/apriboto/.test(n)) n += lang === 'lt' ? ' (apriboto nutraukimo)' : ' (restricted withdrawal)';   // Swedbank turi du „18+“ ir t. t.
  return n; };
const fundNameP = f => { const n = fundName(f); return n.toLowerCase().includes(String(f.p).toLowerCase()) || n.startsWith('INVL') ? n : `${f.p} ${n}`; };   // su valdytoju, kai pavadinime jo nėra (III pakopa)
const sw = m => `<span class="sw" style="background:${colorOf(m)}"></span>`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function eur(v) {
  const a = Math.abs(v), s = v < 0 ? '−' : '';
  if (a >= 1e9) return `${s}${num(a / 1e9, 2)} ${lang === 'lt' ? 'mlrd. €' : 'bn €'}`;
  if (a >= 1e6) return `${s}${num(a / 1e6, a >= 1e8 ? 0 : 1)} ${lang === 'lt' ? 'mln. €' : 'm €'}`;
  if (a >= 1e3) return `${s}${num(a / 1e3, 0)} ${lang === 'lt' ? 'tūkst. €' : 'k €'}`;
  return `${s}${num(a, 0)} €`;
}
const wFmt = (w, p = 2) => w ? num(w, 2) + pctSfx() : '–';
const pp = d => (d >= 0.005 ? '+' : d <= -0.005 ? '−' : '') + num(Math.abs(d), 2);
const badge = a => `<span class="badge b-${a}">${T().acts[a]}</span>`;
const matured = (sec, qi) => !!(sec && sec.bt && sec.bt.mat && sec.bt.mat <= Q[qi]);   // obligacija išpirkta iki ketvirčio pabaigos – ne „Pardavė visą“, o „Išpirkta“ (auditas #2)
const MIN_CHANGE = 0.005;                                   // < 0,5 % vienetų pokytis laikomas nepasikeitusiu (apvalinimai)

/* ---------- fondų ir ETF požymiai (data/fund_attributes.csv) ---------- */
addStrings({
  ap: { index: 'Index', active: 'Active' },
  reg: { glob: 'Global incl. EM (e.g. MSCI ACWI)', gdm: 'Global developed only (e.g. MSCI World)', na: 'North America', eu: 'Europe', baltic: 'Baltics', jp: 'Japan', ap: 'Asia-Pacific developed', em: 'Emerging markets', oth: 'Other', unk: 'Not described' },
  emL: { no: 'no EM', yes: 'incl. EM', only: 'EM only' }, region: 'Region', regPick: 'Click to show only this region’s positions in the table', hedged: 'currency hedged', gold: 'Gold', source: 'source',
  lkTitle: 'What the portfolio covers', lkIdx: 'Index funds', lkTer: 'Funds’ fee (TER)', lkEm: 'Emerging markets', lkGold: 'Gold',
  lkSfdr: 'SFDR art. 8/9', lkCov: 'Funds described', lkEq: e => `Equities (${e} of the portfolio) by region, % of the portfolio`,
  lkTerSub: c => `weighted, known for ${c} of funds`, lkEmSub: w => `+ ${w} in global funds that hold some EM`, lkIdxSub: a => `active funds ${a}`,
  lkNote: 'Look-through by fund description: a fund’s whole value is assigned to its region (for example, an MSCI World fund counts as “Global developed only”, an MSCI ACWI fund as “Global incl. EM”), directly held shares by the issuer’s country. TER = ongoing charges of the funds in the portfolio, weighted by their value; the pension fund’s own management fee comes on top. SFDR = EU sustainability disclosure article (8 = promotes ESG characteristics, 9 = sustainable investment objective); not every fund page states it. Fund descriptions were collected from fund pages, KIDs and justETF (October 2026); new funds appearing in later reports will be added.',
  pgTitle: 'Peer comparison: what drives the differences',
  pgLead: 'Funds of the same age group at different managers side by side: how much equity and alternatives they hold, how much is in index funds, what the underlying funds cost, whether they hold emerging markets or gold and where the equities are. These differences explain much of why the same age group earns different returns.',
  group: 'Group', pgSig: 'Signals', thEq: 'Equities', thBd: 'Bonds', thAlt: 'Alternatives', thCash: 'Cash & money market',
  thIdx: 'Index funds', thTer: 'Funds’ TER', thEm: 'EM', thEmW: 'Global funds incl. EM', thGold: 'Gold', thSfdr: 'SFDR 8/9', thReg: 'Equities by region, % of the portfolio',
  sigNoEm: f => `No emerging markets at all: ${f}.`, sigMost: (what, f, v) => `Most ${what}: ${f} (${v})`, sigLeast: (what, f, v) => `least: ${f} (${v}).`,
  sigTer: (a, av, b, bv) => `Cheapest underlying funds: ${a} (${av}); most expensive: ${b} (${bv}).`, sigGold: f => `Holds gold: ${f}.`, sigNoGold: 'Nobody in the group holds gold.',
  wEq: 'equities', wAlt: 'alternatives', wIdx: 'in index funds', wEm: 'emerging markets', wNa: 'North American equities', wBaltic: 'Baltic equities',
  pgNote: 'Bold – the highest value in the row (funds’ TER – the lowest); the bar shows size relative to the largest; click a fund name to open its portfolio. Values are % of the fund’s portfolio at the end of the quarter. Equities = directly held shares + equity funds; bonds = direct bonds + bond funds; cash includes money market funds. Equities by region: each equity fund counted fully in its region – “Global incl. EM” = world funds that also hold emerging markets (e.g. MSCI ACWI, EM ~10 % inside), “Global developed only” = world funds without EM (e.g. MSCI World), “Emerging markets” = funds investing only in EM + directly held EM shares. “With global funds split”: global and other unassigned equity funds split by their own holdings (© Morningstar; before Q3 2024 – approximate MSCI index weights); that block adds up to the equity share. Colour intensity = relative to the highest value in the column. Bonds’ YTM and duration: directly held bonds only (see the note under the fund portfolio). Click a fund to open its portfolio below.',
  pgIII: 'III pillar (all funds)',
  ytm: 'YTM', dur: 'duration', cpn: 'coupon', frn: 'floating rate', matL: 'maturity',
  lkBond: b => `Directly held bonds (${b} of the portfolio)`, lkYtm: 'Yield to maturity (YTM)', lkDur: 'Modified duration', lkYrs: 'Average maturity', yrs: 'yrs',
  lkBondCov: c => `calculated for ${c} of bonds`, lkFrn: f => `floating rate ${f}`,
  thYtm: 'Bonds’ YTM', thDur: 'Bonds’ duration',
  sigYtm: (a, av, b, bv) => `Highest yield on directly held bonds: ${a} (${av}); lowest: ${b} (${bv}).`,
  sigDur: (a, av, b, bv) => `Longest bond duration (most sensitive to interest rates): ${a} (${av}); shortest: ${b} (${bv}).`,
  bondNote: 'YTM and modified duration of directly held bonds at the quarter end, weighted by value. Terms (coupon, maturity) come from the EU register ESMA FIRDS; the price is value ÷ nominal from the Bank of Lithuania report (including accrued interest). Annual coupons are assumed (semi-annual for USD), yield to final maturity (not to call). Floating-rate bonds count with duration ≈ 0 and are left out of YTM. Bond funds are not included.',
}, {
  ap: { index: 'Indeksinis', active: 'Aktyvus' },
  reg: { glob: 'Pasaulis su EM (pvz. MSCI ACWI)', gdm: 'Pasaulis be EM (pvz. MSCI World)', na: 'Šiaurės Amerika', eu: 'Europa', baltic: 'Baltijos šalys', jp: 'Japonija', ap: 'Azija ir Ramusis vand. (išsivyst.)', em: 'Besivystančios rinkos', oth: 'Kita', unk: 'Neaprašyta' },
  emL: { no: 'be EM', yes: 'su EM', only: 'tik EM' }, region: 'Regionas', regPick: 'Paspauskite – lentelėje liks tik šio regiono pozicijos', hedged: 'valiuta apdrausta', gold: 'Auksas', source: 'šaltinis',
  lkTitle: 'Ką dengia portfelis', lkIdx: 'Indeksiniai fondai', lkTer: 'Fondų mokestis (TER)', lkEm: 'Besivystančios rinkos', lkGold: 'Auksas',
  lkSfdr: 'SFDR 8 / 9 str.', lkCov: 'Aprašyta fondų', lkEq: e => `Akcijos (${e} portfelio) pagal regioną, % portfelio`,
  lkTerSub: c => `svertinis, žinomas ${c} fondų`, lkEmSub: w => `+ ${w} pasaulio fonduose, turinčiuose EM dalį`, lkIdxSub: a => `aktyvūs fondai ${a}`,
  lkNote: 'Skirstoma pagal fondo aprašą: visa fondo vertė priskiriama jo regionui (pvz. MSCI World fondas – „Pasaulis be EM“, MSCI ACWI – „Pasaulis su EM“), tiesiogiai turimos akcijos – pagal emitento šalį. TER = portfelyje esančių fondų einamieji mokesčiai, svertiniai pagal jų vertę; pensijų fondo valdymo mokestis – papildomai. SFDR = ES tvarumo atskleidimo straipsnis (8 – skatina ESG savybes, 9 – tvaraus investavimo tikslas); ne visi fondų puslapiai jį nurodo. Fondų aprašai surinkti iš fondų puslapių, KID dokumentų ir justETF (2026 m. spalis); vėlesnėse ataskaitose atsiradę nauji fondai bus papildyti.',
  pgTitle: 'Palyginimas grupėje: kas lemia skirtumus',
  pgLead: 'Tos pačios amžiaus grupės skirtingų valdytojų fondai greta: kiek turi akcijų ir alternatyvų, kiek investuota per indeksinius fondus, kiek kainuoja jų fondai, ar turi besivystančių rinkų ir aukso, kur yra akcijos. Šie skirtumai daug paaiškina, kodėl tos pačios grupės fondų grąža skiriasi.',
  group: 'Grupė', pgSig: 'Signalai', thEq: 'Akcijos', thBd: 'Obligacijos', thAlt: 'Alternatyvios', thCash: 'Pinigai ir pinigų rinka',
  thIdx: 'Indeksiniai fondai', thTer: 'Fondų TER', thEm: 'EM', thEmW: 'Pasaulio fondai su EM', thGold: 'Auksas', thSfdr: 'SFDR 8/9', thReg: 'Akcijos pagal regioną, % portfelio',
  sigNoEm: f => `Besivystančių rinkų visai neturi: ${f}.`, sigMost: (what, f, v) => `Daugiausia ${what}: ${f} (${v})`, sigLeast: (what, f, v) => `mažiausiai: ${f} (${v}).`,
  sigTer: (a, av, b, bv) => `Pigiausi fondai portfelyje: ${a} (${av}); brangiausi: ${b} (${bv}).`, sigGold: f => `Turi aukso: ${f}.`, sigNoGold: 'Aukso grupėje neturi niekas.',
  wEq: 'akcijų', wAlt: 'alternatyvų', wIdx: 'indeksinių fondų', wEm: 'besivystančių rinkų', wNa: 'Šiaurės Amerikos akcijų', wBaltic: 'Baltijos akcijų',
  pgNote: 'Paryškinta – didžiausia reikšmė eilutėje (fondų TER – mažiausia), juostelė – dydis palyginti su didžiausiu; paspaudus fondo pavadinimą atsiveria jo portfelis. Reikšmės – % fondo portfelio ketvirčio pabaigoje. Akcijos = tiesiogiai turimos akcijos + akcijų fondai; obligacijos = tiesioginės obligacijos + obligacijų fondai; pinigai apima pinigų rinkos fondus. Akcijos pagal regioną: kiekvienas akcijų fondas visa verte priskiriamas savo regionui – „Pasaulis su EM“ = pasaulio fondai, kuriuose yra ir besivystančių rinkų (pvz. MSCI ACWI, EM viduje ~10 %), „Pasaulis be EM“ = pasaulio fondai be EM (pvz. MSCI World), „Besivystančios rinkos“ = fondai, investuojantys tik į EM, + tiesiogiai turimos EM akcijos. „Išskaidžius pasaulio fondus“: pasaulio ir kiti nepriskirti akcijų fondai išskaidyti pagal jų pačių sudėtį (© Morningstar; iki 2024 m. III ketv. – apytiksliais MSCI indeksų svoriais); šio bloko suma = akcijų dalis. Spalvos intensyvumas – lyginant su didžiausia stulpelio reikšme. Obligacijų YTM ir trukmė – tik tiesiogiai turimų obligacijų (žr. paaiškinimą po fondo portfeliu). Paspaudus fondą atidaromas jo portfelis žemiau.',
  pgIII: 'III pakopa (visi fondai)',
  ytm: 'YTM', dur: 'trukmė', cpn: 'kuponas', frn: 'kintamos palūkanos', matL: 'išpirkimas',
  lkBond: b => `Tiesiogiai turimos obligacijos (${b} portfelio)`, lkYtm: 'Pajamingumas iki išpirkimo (YTM)', lkDur: 'Modifikuota trukmė', lkYrs: 'Vidutinis likęs terminas', yrs: 'm.',
  lkBondCov: c => `apskaičiuota ${c} obligacijų`, lkFrn: f => `kintamos palūkanos ${f}`,
  thYtm: 'Obligacijų YTM', thDur: 'Obligacijų trukmė',
  sigYtm: (a, av, b, bv) => `Didžiausias tiesioginių obligacijų pajamingumas: ${a} (${av}); mažiausias: ${b} (${bv}).`,
  sigDur: (a, av, b, bv) => `Ilgiausia obligacijų trukmė (jautriausios palūkanų pokyčiams): ${a} (${av}); trumpiausia: ${b} (${bv}).`,
  bondNote: 'Tiesiogiai turimų obligacijų YTM ir modifikuota trukmė ketvirčio pabaigoje, svertiniai pagal vertę. Sąlygos (kuponas, išpirkimo data) – iš ES registro ESMA FIRDS, kaina = vertė ÷ nominalas iš Lietuvos banko ataskaitos (su sukauptomis palūkanomis). Laikoma, kad kuponas mokamas kartą per metus (USD – du kartus), pajamingumas – iki galutinio išpirkimo (ne iki pirmalaikio). Kintamų palūkanų obligacijos įskaičiuojamos su trukme ≈ 0 ir neįskaičiuojamos į YTM. Obligacijų fondai neįtraukti.',
});
const REG = { global: 'glob', global_dm: 'gdm', us: 'na', north_america: 'na', europe: 'eu', eurozone: 'eu', uk: 'eu', china: 'em', japan: 'jp', asia_pacific_dm: 'ap', em: 'em', em_ex_china: 'em', other: 'oth' };
const REG_KEYS = ['na', 'eu', 'baltic', 'gdm', 'glob', 'jp', 'ap', 'em', 'oth', 'unk'];
const REG_COL = { na: 'var(--s1)', eu: 'var(--s2)', baltic: 'var(--s5)', gdm: 'var(--s3)', glob: 'var(--s4)', jp: 'var(--s6)', ap: '#8e7cc3', em: '#d0453f', oth: 'var(--axis)', unk: 'var(--grid)' };
const CTY_EU = new Set('AT BE BG CH CY CZ DE DK ES FI FR GB GR HR HU IE IS IT LI LU MT NL NO PL PT RO SE SI SK JE GG IM FO'.split(' '));
const CTY_EM = new Set('CN TW IN KR BR MX ZA SA AE QA KW TH MY ID PH CL CO PE TR EG'.split(' '));
function ctyRegion(c) {
  if (['US', 'CA', 'BM', 'PA', 'KY', 'PR', 'BS'].includes(c)) return 'na';
  if (['LT', 'LV', 'EE'].includes(c)) return 'baltic';
  if (c === 'JP') return 'jp';
  if (['AU', 'NZ', 'HK', 'SG'].includes(c)) return 'ap';
  if (CTY_EM.has(c)) return 'em';
  return CTY_EU.has(c) ? 'eu' : 'oth';
}
// turto grupė: eq akcijos, bd obligacijos, alt alternatyvios, cash pinigai ir pinigų rinka, der išvestinės, oth kita
function bucket(s) {
  if (s.t !== 'f') return { e: 'eq', b: 'bd', c: 'cash', d: 'der' }[s.t];
  if (s.alt) return 'alt';
  const ac = s.a ? s.a.ac : { 1: 'bond', 3: 'equity', 4: 'money_market', 5: 'real_estate', 7: 'private_equity' }[s.kis] || '';
  return ac === 'equity' ? 'eq' : ac === 'bond' ? 'bd' : ac === 'money_market' ? 'cash' : ['private_equity', 'real_estate', 'other'].includes(ac) ? 'alt' : 'oth';
}
const regionOf = s => s.t === 'e' || s.t === 'b' ? ctyRegion(s.cty) : s.t !== 'f' ? null : s.a ? REG[s.a.reg] || 'oth' : 'unk';
/* Tikroji akcijų regionų ekspozicija (savininko kolegos prašymas 2026-11-09: „pasaulio akcijų fondus išskaidyti“).
   Tiesioginės akcijos – pagal emitento šalį, regioniniai fondai – pagal aprašytą regioną, o pasaulio (MSCI World, ACWI),
   „kita“ ir neaprašyti akcijų fondai išskaidomi pagal jų pačių sudėtį (Morningstar, PF.etf reg_*). Jei profilio nėra
   (ketvirčiai iki 2024 m. III ketv.), pasaulio fondams – apytiksliai MSCI ACWI / World svoriai.
   Morningstar „išsivysčiusi Azija“ (Taivanas, P. Korėja, Honkongas, Singapūras) pasaulio su EM fonduose → EM (MSCI Taivaną ir Korėją laiko EM). */
const RX_KEYS = ['na', 'eu', 'jp', 'em', 'baltic', 'oth'];
const RXL = () => lang === 'lt' ? { na: 'JAV ir Kanada', eu: 'Europa', jp: 'Japonija', em: 'Besivystančios rinkos', baltic: 'Baltijos šalys', oth: 'Kitos šalys' } : { na: 'US and Canada', eu: 'Europe', jp: 'Japan', em: 'Emerging markets', baltic: 'Baltics', oth: 'Other countries' };
const RX_IDX = { glob: { na: 0.67, eu: 0.15, jp: 0.05, em: 0.105, oth: 0.025 }, gdm: { na: 0.75, eu: 0.165, jp: 0.055, oth: 0.03 } };
const MS_RX = { us: 'na', canada: 'na', uk: 'eu', eurozone: 'eu', europe_ex_euro: 'eu', japan: 'jp', europe_em: 'em', africa_me: 'em', latam: 'em', asia_em: 'em', australasia: 'oth', asia_dev: 'oth' };
function rxSplit(s, r, qi) {          // → { k: { regionas: dalis (sumoje 1) }, src: 'ms' | 'idx' | null }
  if (!['glob', 'gdm', 'oth', 'unk'].includes(r)) return { k: { [r === 'ap' ? 'oth' : r]: 1 }, src: null };
  const ep = s.t === 'f' ? etfOf(s, qi) : null;
  if (ep) {
    const k = {}; let tot = 0;
    Object.entries(MS_RX).forEach(([m, to]) => { const v = ep['reg_' + m] || 0; if (!v) return; if (m === 'asia_dev' && r === 'glob') to = 'em'; k[to] = (k[to] || 0) + v; tot += v; });
    if (tot > 50) { Object.keys(k).forEach(x => { k[x] /= tot; }); return { k, src: 'ms' }; }
  }
  return RX_IDX[r] ? { k: RX_IDX[r], src: 'idx' } : { k: { oth: 1 }, src: null };
}
/* Fondo portfelio požymių suvestinė: visi rodikliai – % portfelio */
function lookThrough(f, qi) {
  const m = f.q[qi], t = f.tot[qi], L = { b: {}, reg: {}, fw: 0, desc: 0, idx: 0, act: 0, terW: 0, terS: 0, em: 0, emW: 0, emUnk: 0, gold: 0, sfdr: 0, bw: 0, bdW: 0, mdS: 0, yrsS: 0, yW: 0, yS: 0, frn: 0, sb: 0, rx: {}, rxMs: 0, rxIdx: 0 };
  if (!m || !t) return L;
  m.forEach((x, si) => {
    const s = S[si], w = x.v / t * 100, b = bucket(s);
    L.b[b] = (L.b[b] || 0) + w;
    if (b === 'eq') { const r = regionOf(s); L.reg[r] = (L.reg[r] || 0) + w; if (r === 'em') L.em += w;
      const x = rxSplit(s, r, qi); Object.entries(x.k).forEach(([k, v]) => { L.rx[k] = (L.rx[k] || 0) + w * v; }); if (x.src === 'ms') L.rxMs += w; else if (x.src === 'idx') L.rxIdx += w; }
    if (s.t === 'b') {
      L.bw += w; const m = bondAt(si, qi);
      if (m) { if (m.yrs <= 1) L.sb += w; L.bdW += w; L.mdS += w * m.md; L.yrsS += w * m.yrs; if (m.y != null) { L.yW += w; L.yS += w * m.y; } else L.frn += w; }
    }
    if (s.t !== 'f') return;
    L.fw += w;
    if (b === 'eq' && !(s.a && s.a.em)) L.emUnk += w;          // nežinoma, ar akcijų fondas turi EM
    if (!s.a) return;
    L.desc += w;
    if (s.a.ap === 'index') L.idx += w; else if (s.a.ap === 'active') L.act += w;
    if (s.a.ter != null) { L.terW += w; L.terS += w * s.a.ter; }
    if (s.a.em === 'only' && b !== 'eq') L.em += w;            // akcijų EM fondai jau įskaityti per regioną
    if (s.a.em === 'yes') L.emW += w;
    if (s.a.th === 'gold') L.gold += w;
    if (s.a.sfdr === '8' || s.a.sfdr === '9') L.sfdr += w;
  });
  L.ter = L.terW ? L.terS / L.terW : null;
  L.ytm = L.yW ? L.yS / L.yW : null; L.md = L.bdW ? L.mdS / L.bdW : null; L.yrs = L.bdW ? L.yrsS / L.bdW : null;
  return L;
}
function attrChips(s, qi) {
  if (s.t === 'b') {
    const m = s.bt ? bondAt(s.si, qi) : null, c = [];
    if (m && m.y != null) c.push(`${T().ytm} ${num(m.y, 2)}${pctSfx()}`);
    if (m) c.push(`${T().dur} ${num(m.md, 1)}`);
    if (s.bt) { if (s.bt.frn) c.push(T().frn); else if (s.bt.cpn != null) c.push(`${T().cpn} ${num(s.bt.cpn, 2)}${pctSfx()}`); c.push(`${T().matL} ${s.bt.mat}`); }
    return c.length ? `<span class="tags">${c.map(x => `<span>${esc(x)}</span>`).join('')}</span>` : '';
  }
  if (!s.a) return '';
  const a = s.a, c = [];
  if (a.ap) c.push(T().ap[a.ap]);
  if (a.reg) c.push(T().reg[REG[a.reg] || 'oth']);
  if (a.em && s.a.ac !== 'private_equity' && s.a.ac !== 'real_estate') c.push(T().emL[a.em]);
  if (a.th === 'gold') c.push(T().gold);
  if (a.sfdr) c.push('SFDR ' + a.sfdr);
  if (a.ter != null) c.push('TER ' + num(a.ter, 2) + pctSfx());
  if (a.hdg === 'yes') c.push(T().hedged);
  // viešas nemokamas fondo profilis (sektoriai, šalys, didžiausios pozicijos) – Morningstar žalių duomenų patys neviešiname
  const ep = etfOf(s, qi);
  const urls = (a.src || '').split('|').map(x => x.trim()).filter(x => /^https?:/.test(x)), isEtf = s.isin && /\bET[FC]\b/i.test(s.name || '');
  const prof = isEtf ? `https://www.justetf.com/en/etf-profile.html?isin=${encodeURIComponent(s.isin)}` : urls.find(x => /justetf/.test(x)) || urls[0] || '';
  const pl = /justetf/.test(prof) ? (lang === 'lt' ? 'Fondo sudėtis' : 'Holdings') : (lang === 'lt' ? 'Fondo informacija' : 'Fund info');
  return `<span class="tags">${c.map(x => `<span>${esc(x)}</span>`).join('')}${prof ? `<a class="tagLink" href="${esc(prof)}" target="_blank" rel="noopener" onclick="event.stopPropagation()" title="${lang === 'lt' ? 'Viešas fondo puslapis (sektoriai, šalys, didžiausios pozicijos)' : 'Public fund page (sectors, countries, top holdings)'}">${pl} ↗</a>` : ''}${ep ? `<button type="button" class="tagLink etfBtn" data-isin="${esc(s.isin)}" data-qi="${qi}">${lang === 'lt' ? 'Fondo vidus' : 'Inside the fund'} ▾</button>` : ''}</span>`;
}

/* Būsena (išsaugoma naršyklėje) */
const ST = Object.assign({ q: NQ - 1, pl: 'II', mgr: 'all', lv: 'mgr', type: 'all', act: 'all', sort: 'eur', fund: 'SWD-89/95', fq: NQ - 1, ft: 'all', pos: null, fsort: 'w' },
  (() => { try { const o = JSON.parse(localStorage.getItem('pfstate')) || {}; delete o.q; delete o.fq; return o; } catch (e) { return {}; } })());   // ketvirtis neišsaugomas: puslapis visada atsidaro su naujausiu
if (!(ST.q >= 1 && ST.q < NQ)) ST.q = NQ - 1;
if (!fundBy[ST.fund]) ST.fund = FUNDS[0].c;
if (!(ST.fq >= 0 && ST.fq < NQ) || !fundBy[ST.fund].q[ST.fq]) ST.fq = fundBy[ST.fund].last;
const save = () => { try { localStorage.setItem('pfstate', JSON.stringify(ST)); } catch (e) {} };

/* ---------- valdikliai ---------- */
function seg(id, opts, cur, onPick) {      // opts: [[reikšmė, tekstas]]
  return `<div class="seg" role="group" data-seg="${id}">` + opts.map(([v, t]) => `<button type="button" data-v="${v}" aria-pressed="${String(v) === String(cur)}">${t}</button>`).join('') + '</div>';
}
function wireSegs(root, handlers) {
  root.querySelectorAll('[data-seg]').forEach(g => g.querySelectorAll('button').forEach(b => b.addEventListener('click', () => handlers[g.dataset.seg](b.dataset.v))));
}
const field = (label, html) => `<label class="field">${label} ${html}</label>`;
const quarterSelect = (id, cur, from = 0) => `<select id="${id}">` + Q.map((_, i) => i).filter(i => i >= from).reverse().map(i => `<option value="${i}"${i === cur ? ' selected' : ''}>${qLabel(i)}</option>`).join('') + '</select>';

/* ---------- stulpelinė diagrama (ketvirčiai) ---------- */
// cats: ketvirčių indeksai; bars: [{ id, label, vals }] – stulpeliai grupėje; dots: [{ id, label, vals }] – taškai virš grupės
const qShort = i => { const [y, m] = Q[i].split('-'); return lang === 'lt' ? `${y.slice(2)} ${['I', 'II', 'III', 'IV'][m / 3 - 1]}` : `Q${m / 3} ’${y.slice(2)}`; };
function drawColumns(el, cats, bars, dots, opts = {}) {
  el.querySelectorAll('svg, p.na').forEach(s => s.remove());
  // PNG kopijai – legenda (kuri spalva kurį valdytoją reiškia; savininkas 2026-11-09)
  el._legend = bars.concat(dots).filter(b => b.label).map(b => ({ c: colorOf(b.id), l: b.label + (b.vals && b.vals.length && b.vals[b.vals.length - 1] != null ? ' ' + num(b.vals[b.vals.length - 1], 2) + ' %' : '') }));
  if (!cats.length) { el.insertAdjacentHTML('beforeend', `<p class="na">${T().noData}</p>`); return; }
  const W = el.clientWidth || 600, H = opts.height || 280, m = { l: 44, r: 8, t: 12, b: 28 };
  const fmt = opts.fmt || (v => num(v, 2) + pctSfx());
  let hi = 0; bars.concat(dots).forEach(s => s.vals.forEach(v => { if (v != null) hi = Math.max(hi, v); }));
  const ticks = niceTicks(0, hi * 1.05 || 1); hi = Math.max(hi * 1.05, ticks[ticks.length - 1]) || 1;
  const n = cats.length, nb = Math.max(1, bars.length), gw = (W - m.l - m.r) / n, inner = gw * (nb > 1 ? 0.84 : 0.62);
  const bw = Math.min(56, Math.max(1.5, inner / nb - (nb > 1 ? 2 : 0)));
  const gx = i => m.l + i * gw, Y = v => m.t + (hi - v) / hi * (H - m.t - m.b), base = Y(0);
  const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', opts.label || '');
  const add = (tag, attrs, parent = svg) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.appendChild(e); return e; };
  ticks.forEach(t => {
    add('line', { x1: m.l, x2: W - m.r, y1: Y(t), y2: Y(t), stroke: t === 0 ? 'var(--axis)' : 'var(--grid)', 'stroke-width': 1 });
    add('text', { x: m.l - 8, y: Y(t) + 4, 'text-anchor': 'end', fill: 'var(--text-3)', 'font-size': 11 }).textContent = num(t, t % 1 ? 1 : 0) + pctSfx();
  });
  const every = Math.ceil(46 / gw);
  const hov = add('rect', { y: m.t, height: H - m.t - m.b, width: gw, fill: 'var(--hover)', visibility: 'hidden' });
  cats.forEach((qi, i) => {
    if ((n - 1 - i) % every === 0) add('text', { x: gx(i) + gw / 2, y: H - 8, 'text-anchor': 'middle', fill: 'var(--text-3)', 'font-size': 11 }).textContent = qShort(qi);
    bars.forEach((b, k) => {
      const v = b.vals[i]; if (!v) return;
      const x = gx(i) + (gw - nb * (bw + (nb > 1 ? 2 : 0))) / 2 + k * (bw + (nb > 1 ? 2 : 0)) + (nb > 1 ? 1 : 0), y = Y(v), h = base - y, r = Math.min(4, bw / 2, h);
      add('path', { d: `M${x} ${base}V${y + r}Q${x} ${y} ${x + r} ${y}H${x + bw - r}Q${x + bw} ${y} ${x + bw} ${y + r}V${base}Z`, fill: colorOf(b.id) });
      if (bw >= 26) add('text', { x: x + bw / 2, y: y - 4, 'text-anchor': 'middle', fill: 'var(--text-2)', 'font-size': 10, 'font-variant-numeric': 'tabular-nums' }).textContent = num(v, 2);   // reikšmė virš stulpelio (auditas #31)
    });
    dots.forEach(d => { const v = d.vals[i]; if (v == null) return; add('circle', { cx: gx(i) + gw / 2, cy: Y(v), r: 4.5, fill: colorOf(d.id), stroke: 'var(--card)', 'stroke-width': 2 }); });
  });
  el.appendChild(svg);
  let tip = el.querySelector('.tip'); if (!tip) { tip = document.createElement('div'); tip.className = 'tip'; el.appendChild(tip); }
  const hit = add('rect', { x: m.l, y: m.t, width: W - m.l - m.r, height: H - m.t - m.b, fill: 'transparent' });
  const move = ev => {
    const rect = svg.getBoundingClientRect(), px = (ev.clientX - rect.left) * (W / rect.width), i = Math.max(0, Math.min(n - 1, Math.floor((px - m.l) / gw)));
    hov.setAttribute('x', gx(i)); hov.setAttribute('visibility', 'visible');
    const rows = bars.concat(dots).map(s => ({ s, v: s.vals[i] })).filter(o => o.v != null).sort((a, b) => b.v - a.v);
    tip.innerHTML = `<b>${qLabel(cats[i])}</b>` + rows.map(o => `<div><span><span class="sw" style="background:${colorOf(o.s.id)}"></span>${esc(o.s.label)}</span><span>${fmt(o.v)}</span></div>`).join('');
    tip.style.display = 'block';
    const box = el.getBoundingClientRect();
    tip.style.left = Math.max(0, Math.min(ev.clientX - box.left + 14, el.clientWidth - tip.offsetWidth - 4)) + 'px';
    tip.style.top = Math.max(0, ev.clientY - box.top - tip.offsetHeight - 10) + 'px';
  };
  hit.addEventListener('mousemove', move); hit.addEventListener('touchstart', e => move(e.touches[0]), { passive: true });
  hit.addEventListener('mouseleave', () => { tip.style.display = 'none'; hov.setAttribute('visibility', 'hidden'); });
}

/* ---------- 1. ketvirčio pokyčiai ---------- */
let tcLimit = 30, fcLimit = 40;
function changes() {
  const q1 = ST.q, q0 = q1 - 1;
  const funds = FUNDS.filter(f => (ST.pl === 'all' || f.pl === ST.pl) && (ST.mgr === 'all' || f.p === ST.mgr) && (f.q[q0] || f.q[q1]));
  const units = new Map();                                  // vienetas (valdytojas arba fondas) -> {tot0, tot1, pos: Map}
  funds.forEach(f => {
    const key = ST.lv === 'mgr' ? f.p : f.c;
    const U = units.get(key) || { key, mgr: f.p, fund: ST.lv === 'fund' ? f : null, tot0: 0, tot1: 0, pos: new Map() };
    units.set(key, U);
    U.tot0 += f.tot[q0]; U.tot1 += f.tot[q1];
    [[f.q[q0], 0], [f.q[q1], 1]].forEach(([m, k]) => m && m.forEach((x, si) => {
      const s = S[si]; if (s.t === 'c' || s.t === 'd' || x.u == null) return;
      const P = U.pos.get(si) || { si, u: [0, 0], v: [0, 0], funds: new Set() };
      P.u[k] += x.u; P.v[k] += x.v; P.funds.add(f.c); U.pos.set(si, P);
    }));
  });
  const rows = [];
  units.forEach(U => U.pos.forEach(P => {
    const s = S[P.si];
    if (ST.type !== 'all' && s.t !== ST.type) return;
    const [u0, u1] = P.u, du = u1 - u0;
    if (Math.abs(du) <= MIN_CHANGE * Math.max(Math.abs(u0), Math.abs(u1))) return;
    const act = u0 === 0 ? 'new' : u1 === 0 ? (matured(s, q1) ? 'matured' : 'exit') : du > 0 ? 'buy' : 'sell';
    if (ST.act !== 'all' && !(ST.act === act || (ST.act === 'buy' && act === 'new') || (ST.act === 'sell' && (act === 'exit' || act === 'matured')))) return;
    const price = u1 ? P.v[1] / u1 : P.v[0] / u0;
    const w0 = U.tot0 ? P.v[0] / U.tot0 * 100 : 0, w1 = U.tot1 ? P.v[1] / U.tot1 * 100 : 0;
    rows.push({ U, P, s, act, trade: du * price, w0, w1, dw: w1 - w0 });
  }));
  rows.sort(ST.sort === 'w' ? (a, b) => Math.abs(b.dw) - Math.abs(a.dw) : (a, b) => Math.abs(b.trade) - Math.abs(a.trade));
  return rows;
}
function renderTopChanges() {
  tcCards();
  const bar = document.getElementById('tcBar');
  bar.innerHTML = field(T().quarter, quarterSelect('tcQ', ST.q, 1)) + `<span class="pfsub" id="tcVs"></span>`
    + field(T().pillar, seg('pl', [['II', 'II'], ['III', 'III'], ['all', T().all]], ST.pl))
    + field(T().manager, `<select id="tcMgr"><option value="all">${T().all}</option>${MGRS.map(m => `<option${m === ST.mgr ? ' selected' : ''}>${m}</option>`).join('')}</select>`)
    + field(T().level, seg('lv', [['mgr', T().lvMgr], ['fund', T().lvFund]], ST.lv))
    + field(T().assetType, `<select id="tcType">${['all', 'e', 'b', 'f'].map(t => `<option value="${t}"${t === ST.type ? ' selected' : ''}>${T().types[t]}</option>`).join('')}</select>`)
    + field(T().action, seg('act', Object.keys(T().acts).map(a => [a, T().acts[a]]), ST.act))
    + field(T().sortBy, seg('sort', [['eur', T().sortEur], ['w', T().sortW]], ST.sort));
  document.getElementById('tcVs').textContent = `${T().vs} ${qLabel(ST.q - 1)}`;
  const upd = (k, v) => { ST[k] = v; tcLimit = 30; save(); renderTopChanges(); };
  wireSegs(bar, { pl: v => upd('pl', v), lv: v => upd('lv', v), act: v => upd('act', v), sort: v => upd('sort', v) });
  bar.querySelector('#tcQ').addEventListener('change', e => upd('q', +e.target.value));
  bar.querySelector('#tcMgr').addEventListener('change', e => upd('mgr', e.target.value));
  bar.querySelector('#tcType').addEventListener('change', e => upd('type', e.target.value));

  const rows = changes(), shown = rows.slice(0, tcLimit), byFund = ST.lv === 'fund';
  const tb = document.getElementById('tcTable');
  tb.innerHTML = `<thead><tr><th class="l">${T().thMgr}</th><th class="l">${byFund ? T().thFund : ''}</th><th class="l">${T().thPos}</th><th class="l">${T().thAct}</th>
    <th>${T().thTrade}</th><th>${T().thValue}</th><th>${T().thW0}</th><th>${T().thW1}</th><th>${T().thDw}</th></tr></thead><tbody>`
    + (shown.length ? shown.map((r, i) => `<tr data-i="${i}"><td class="l">${sw(r.U.mgr)}${r.U.mgr}</td>
      <td class="l">${byFund ? esc(fundName(r.U.fund)) : `<span class="pfsub">${T().nFunds(r.P.funds.size)}</span>`}</td>
      <td class="nm">${esc(posLabel(r.s))}<br><small>${esc(posSub(r.s))}</small>${attrChips(r.s, ST.q)}</td>
      <td class="l">${badge(r.act)}</td>
      <td class="${r.trade > 0 ? 'up' : 'down'}">${r.trade > 0 ? '+' : ''}${eur(r.trade)}</td>
      <td>${r.P.v[1] ? eur(r.P.v[1]) : '–'}</td><td>${wFmt(r.w0)}</td><td>${wFmt(r.w1)}</td>
      <td class="${r.dw > 0 ? 'up' : 'down'}">${pp(r.dw)}</td></tr>`).join('')
      : `<tr><td colspan="9" class="na">${T().noRows}</td></tr>`) + '</tbody>';
  tb.querySelectorAll('tbody tr[data-i]').forEach(tr => tr.addEventListener('click', () => {   // atidaro poziciją fondo portfelyje
    const r = shown[+tr.dataset.i];
    const f = r.U.fund || [...r.P.funds].map(c => fundBy[c]).sort((a, b) => ((b.q[ST.q] || new Map()).get(r.P.si)?.v || 0) - ((a.q[ST.q] || new Map()).get(r.P.si)?.v || 0))[0];
    ST.fund = f.c; ST.fq = f.q[ST.q] ? ST.q : ST.q - 1; ST.pos = r.P.si; ST.ft = 'all'; save(); renderFund();
    openPane('fcTitle');
  }));
  const more = document.getElementById('tcMore');
  more.style.display = rows.length > tcLimit ? '' : 'none';
  more.textContent = T().more(Math.min(30, rows.length - tcLimit));
  more.onclick = () => { tcLimit += 30; renderTopChanges(); };
  document.getElementById('tcNote').textContent = T().tcNote(`${qLabel(0)} – ${qLabel(NQ - 1)}`);
}

/* ---------- 2. fondo portfelis ---------- */
const TYPE_COL = { e: 'var(--s1)', f3: 'var(--s4)', f: 'var(--s3)', alt: '#c9a227', b: 'var(--s2)', c: 'var(--s5)', d: 'var(--s6)' };
function fundSelect() {
  const opt = f => `<option value="${f.c}"${f.c === ST.fund ? ' selected' : ''}>${esc(fundName(f))}${f.last < NQ - 1 ? ` (${T().closed})` : ''}</option>`;
  return `<select id="fcFund">` + ['II', 'III'].map(pl => MGRS.map(m => {
    const fs = FUNDS.filter(f => f.pl === pl && f.p === m);
    return fs.length ? `<optgroup label="${pl === 'II' ? T().pIIa : T().pIIIa} · ${m}">${fs.map(opt).join('')}</optgroup>` : '';
  }).join('')).join('') + '</select>';
}
function fundRows(f, qi) {
  const m1 = f.q[qi] || new Map(), m0 = (qi > 0 && f.q[qi - 1]) || null, t1 = f.tot[qi], t0 = qi > 0 ? f.tot[qi - 1] : 0;
  const rows = [];
  m1.forEach((x, si) => {
    const p = m0 && m0.get(si), w1 = x.v / t1 * 100, w0 = p ? p.v / t0 * 100 : 0;
    let act = '';
    if (m0 && !p) act = 'new';
    else if (p && x.u != null && p.u != null) { const du = x.u - p.u; if (Math.abs(du) > MIN_CHANGE * Math.max(Math.abs(x.u), Math.abs(p.u))) act = du > 0 ? 'buy' : 'sell'; }
    rows.push({ si, s: S[si], v: x.v, u: x.u, w: w1, dw: m0 ? w1 - w0 : null, dq: p && p.u && x.u != null ? (x.u / p.u - 1) * 100 : null, act });
  });
  const exits = [];
  if (m0) m0.forEach((p, si) => { if (!m1.has(si)) exits.push({ si, s: S[si], v: 0, u: 0, w: 0, dw: -p.v / t0 * 100, dq: -100, act: matured(S[si], qi) ? 'matured' : 'exit', exit: true }); });
  return { rows, exits };
}
function renderFund() {
  const f = fundBy[ST.fund];
  if (!f.q[ST.fq]) ST.fq = f.last;
  const first = f.q.findIndex(Boolean);
  const bar = document.getElementById('fcBar');
  bar.innerHTML = field(T().fund, fundSelect()) + field(T().quarter, quarterSelect('fcQ', ST.fq, first).replace(/<option value="(\d+)"/g, (s, i) => f.q[+i] ? s : s + ' disabled'))
    + field(T().assetType, `<select id="fcType">${['all', 'e', 'b', 'f', 'alt', 'c', 'd'].map(t => `<option value="${t}"${t === ST.ft ? ' selected' : ''}>${t === 'all' ? T().all : t === 'alt' ? T().altAll : T().types[t]}</option>`).join('')}</select>`)
    + field(T().region, `<select id="fcReg"><option value="all">${T().all}</option>${REG_KEYS.filter(k => [...(f.q[ST.fq] || new Map()).keys()].some(si => regionOf(S[si]) === k)).map(k => `<option value="${k}"${k === ST.fr ? ' selected' : ''}>${T().reg[k]}</option>`).join('')}</select>`);
  bar.querySelector('#fcFund').addEventListener('change', e => { ST.fund = e.target.value; ST.fq = fundBy[ST.fund].q[ST.fq] ? ST.fq : fundBy[ST.fund].last; ST.pos = null; fcLimit = 40; save(); renderFund(); });
  bar.querySelector('#fcQ').addEventListener('change', e => { ST.fq = +e.target.value; fcLimit = 40; save(); renderFund(); });
  bar.querySelector('#fcType').addEventListener('change', e => { ST.ft = e.target.value; fcLimit = 40; save(); renderFund(); });
  bar.querySelector('#fcReg').addEventListener('change', e => { ST.fr = e.target.value; fcLimit = 40; save(); renderFund(); });
  if (ST.fr && ST.fr !== 'all' && !bar.querySelector(`#fcReg option[value="${ST.fr}"]`)) ST.fr = 'all';

  const { rows, exits } = fundRows(f, ST.fq);
  const tot = f.tot[ST.fq], byW = rows.slice().sort((a, b) => b.w - a.w);
  const nNew = rows.filter(r => r.act === 'new').length;
  document.getElementById('fcKpis').innerHTML = [
    [T().kTotal, eur(tot)], [T().kPos, rows.length], [T().kTop10, wFmt(byW.slice(0, 10).reduce((a, r) => a + r.w, 0), 1)],
    [T().kAlt, (() => { const a = altShare(f, ST.fq), a0 = ST.fq > first ? altShare(f, ST.fq - 1) : null; return wFmt(a, 1) + (a0 == null ? '' : ` <small class="${a > a0 ? 'up' : a < a0 ? 'down' : ''}" style="font-size:12px;white-space:nowrap">${pp(a - a0)} p. p.</small>`); })()],
    [T().kNew, ST.fq > first ? `${nNew} / ${exits.length}` : '–'],
  ].map(([l, v]) => `<div class="kpi"><span>${l}</span><b>${v}</b></div>`).join('');
  // sudėtis pagal turto tipą (akcijų fondai atskirai nuo kitų fondų)
  const comp = {}; rows.forEach(r => { const k = r.s.alt ? 'alt' : r.s.t === 'f' && r.s.kis === '3' ? 'f3' : r.s.t; comp[k] = (comp[k] || 0) + r.w; });
  const compLbl = k => k === 'alt' ? T().altAll : k === 'f3' ? T().kis[3] : k === 'f' ? (lang === 'lt' ? 'kiti fondai' : 'other funds') : T().types[k];
  const keys = ['e', 'f3', 'f', 'alt', 'b', 'c', 'd'].filter(k => comp[k]);
  document.getElementById('fcComp').innerHTML = `<div class="comp">${keys.filter(k => comp[k] > 0).map(k => `<span style="width:${comp[k]}%;background:${TYPE_COL[k]}" title="${compLbl(k)} ${wFmt(comp[k], 1)}"></span>`).join('')}</div>
    <div class="complg">${keys.map(k => `<span><i style="background:${TYPE_COL[k]}"></i>${compLbl(k)} <b>${wFmt(comp[k], 1)}</b></span>`).join('')}</div>`;
  renderLook(f, ST.fq);

  const all = byW.concat(exits.sort((a, b) => a.dw - b.dw)).filter(r => ST.ft === 'all' || (ST.ft === 'alt' ? !!r.s.alt : r.s.t === ST.ft)).filter(r => !ST.fr || ST.fr === 'all' || regionOf(r.s) === ST.fr);
  const selAt = all.findIndex(r => r.si === ST.pos);
  if (selAt >= fcLimit) fcLimit = selAt + 1;                 // pasirinkta pozicija visada matoma
  renderFund.last = { f, all, qi: ST.fq };
  const list = all.slice(0, fcLimit);
  const tb = document.getElementById('fcTable');
  // pokyčių stulpeliuose aiškiai parodoma, kurie ketvirčiai lyginami (kitaip atrodo, lyg tai būtų naujausias ketvirtis)
  const qVs = ST.fq > first ? `<br><small class="pfsub" style="font-weight:400;white-space:nowrap">${qShort(ST.fq - 1)} → ${qShort(ST.fq)}</small>` : '';
  tb.innerHTML = `<thead><tr><th class="l">#</th><th class="l">${T().thPos}</th>
    <th>${T().thValue}</th><th>${T().thW}</th><th>${T().thDwF}${qVs}</th><th>${T().thDq}${qVs}</th><th class="l">${T().thAct}</th></tr></thead><tbody>`
    + list.map((r, i) => `<tr data-si="${r.si}" class="${r.exit ? 'exit' : ''}${r.si === ST.pos ? ' sel' : ''}"><td class="l pfsub">${r.exit ? '' : i + 1}</td>
      <td class="nm">${esc(posLabel(r.s))}<br><small>${esc(posSub(r.s))}</small>${attrChips(r.s, r.exit ? ST.fq - 1 : ST.fq)}</td>
      <td>${r.exit ? '–' : eur(r.v)}</td><td>${wFmt(r.w)}</td>
      <td class="${r.dw > 0 ? 'up' : r.dw < 0 ? 'down' : ''}">${r.dw == null ? '–' : pp(r.dw)}${r.dw == null ? '' : `<br><small class="pfsub" style="font-weight:400;white-space:nowrap" title="${T().wWas}">${wFmt(r.w - r.dw)} → ${wFmt(r.w)}</small>`}</td>
      <td class="${r.dq > 0 ? 'up' : r.dq < 0 ? 'down' : ''}">${r.dq == null || r.act === '' ? '–' : (r.dq > 0 ? '+' : '−') + num(Math.abs(r.dq), 2) + pctSfx()}</td>
      <td class="l">${r.act ? badge(r.act) : ''}</td></tr>`).join('') + '</tbody>';
  tb.querySelectorAll('tbody tr').forEach(tr => tr.addEventListener('click', () => { ST.pos = +tr.dataset.si; save(); renderFund(); }));
  const more = document.getElementById('fcMore');
  more.style.display = all.length > fcLimit ? '' : 'none';
  more.textContent = T().more(all.length - fcLimit) + (lang === 'lt' ? ' (visas)' : ' (all)');
  more.onclick = () => { fcLimit = all.length; renderFund(); };
  document.getElementById('fcNote').textContent = (exits.length ? T().showExits + ' ' : '') + T().fcNote;
  if (ST.pos == null || !list.some(r => r.si === ST.pos)) ST.pos = list.length ? list[0].si : null;
  tb.querySelectorAll('tbody tr').forEach(tr => tr.classList.toggle('sel', +tr.dataset.si === ST.pos));
  renderPosition();
}
function renderLook(f, qi) {
  const L = lookThrough(f, qi), el = document.getElementById('fcLook');
  if (!L.fw && !L.b.eq) { el.innerHTML = ''; return; }
  const share = (a, b) => b ? wFmt(a / b * 100, 0) : '–';
  const k = (l, v, sub) => `<div class="kpi"><span>${l}</span><b>${v}</b>${sub ? `<small>${sub}</small>` : ''}</div>`;
  const eq = L.b.eq || 0, regs = REG_KEYS.filter(r => L.reg[r] > 0.05);
  el.innerHTML = `<h3 class="lk">${T().lkTitle}</h3><div class="kpis lkk">`
    + k(T().lkIdx, wFmt(L.idx, 1), T().lkIdxSub(wFmt(L.act, 1)))
    + k(T().lkTer, L.ter == null ? '–' : num(L.ter, 2) + pctSfx(), L.ter == null ? '' : T().lkTerSub(share(L.terW, L.fw)))
    + k(T().lkEm, wFmt(L.em, 1), L.emW ? T().lkEmSub(wFmt(L.emW, 1)) : '')
    + k(T().lkGold, num(L.gold || 0, 2) + pctSfx()) + k(T().lkSfdr, wFmt(L.sfdr, 1))
    + k(T().lkCov, share(L.desc, L.fw)) + '</div>'
    + (eq ? `<div class="meta">${T().lkEq(wFmt(eq, 1))}</div><div class="comp">${regs.map(r => `<span style="width:${L.reg[r] / eq * 100}%;background:${REG_COL[r]}" title="${T().reg[r]} ${wFmt(L.reg[r], 1)}"></span>`).join('')}</div>
      <div class="complg lkreg">${regs.map(r => `<span data-r="${r}" title="${T().regPick}"${ST.fr === r ? ' class="on"' : ''}><i style="background:${REG_COL[r]}"></i>${T().reg[r]} <b>${wFmt(L.reg[r], 1)}</b></span>`).join('')}</div>` : '')
    + (L.bw > 0.5 ? `<div class="meta" style="margin-top:12px">${T().lkBond(wFmt(L.bw, 1))}</div><div class="kpis lkk">`
      + k(T().lkYtm, L.ytm == null ? '–' : num(L.ytm, 2) + pctSfx(), T().lkBondCov(share(L.bdW, L.bw)))
      + k(T().lkDur, L.md == null ? '–' : num(L.md, 1), L.frn > 0.05 ? T().lkFrn(share(L.frn, L.bw)) : '')
      + k(T().lkYrs, L.yrs == null ? '–' : `${num(L.yrs, 1)} ${T().yrs}`) + '</div>' : '')
    + `<p class="note">${T().lkNote}${L.bw > 0.5 ? ' ' + T().bondNote : ''}</p>`;
  el.insertAdjacentHTML('beforeend', ltBlock(f, qi));
  el.querySelectorAll('.lkreg [data-r]').forEach(x => x.addEventListener('click', () => { ST.fr = ST.fr === x.dataset.r ? 'all' : x.dataset.r; fcLimit = 40; save(); renderFund(); }));
}
/* ---------- Tikroji sudėtis „pro fondus“ (Morningstar, tools/ms_lookthrough.py → data/lookthrough.csv) ----------
   Kas ketvirtį: ETF / fondų vidus (sektoriai, regionai, didžiausios bendrovės, obligacijų trukmė ir kredito kokybė)
   × pozicijos vertė + tiesiogiai turimos akcijos ir obligacijos. Rodomi tik mūsų apskaičiuoti suvestiniai rodikliai. */
const LT_SEC = ['technology', 'financial', 'healthcare', 'industrials', 'consumer_cyclical', 'communication', 'consumer_defensive', 'energy', 'basic_materials', 'utilities', 'real_estate'];
const LT_REG = ['us', 'canada', 'eurozone', 'uk', 'europe_ex_euro', 'japan', 'australasia', 'asia_dev', 'asia_em', 'latam', 'europe_em', 'africa_me'];
const LT_COL = ['var(--s1)', 'var(--s2)', 'var(--s3)', 'var(--s4)', 'var(--s5)', 'var(--s6)', '#8e7cc3', '#d0453f', '#c9a227', '#4fa3a5', 'var(--axis)', 'var(--grid)'];
const LT_EM = ['asia_em', 'latam', 'europe_em', 'africa_me'];
const LT_TXT = {
  lt: { title: 'Tikroji sudėtis pro fondus', mix: 'Turto struktūra pro fondus, % portfelio', eq: 'Akcijos', bd: 'Obligacijos', cash: 'Pinigai', alt: 'Alternatyvios', oth: 'Kita (auksas, išvestinės)',
    sec: 'Akcijų sektoriai, % akcijų', reg: 'Akcijų regionai, % akcijų', top: 'Didžiausios bendrovės per visus ETF ir tiesiogiai, % portfelio', top10: '10 didžiausių bendrovių', coTip: 'Paspauskite – ši bendrovė kituose grupės fonduose', coHint: 'paspauskite bendrovę – matysite ją kituose grupės fonduose', coPeers: 'dalis tos pačios grupės fondų portfeliuose (pro ETF ir tiesiogiai)', coFund: 'Fondas', coChg: 'Pokytis', coNote: n => `#N – vieta fondo bendrovių sąraše. „< x %“ – bendrovė nepatenka į fondo 50 didžiausių, todėl jos dalis mažesnė už 50-osios.` + (n < 2 ? ' Pokytis per ketvirtį bus matomas nuo kito ketvirčio: Morningstar neduoda ankstesnių ETF sudėčių, todėl istoriją kaupiame patys nuo 2026 m. III ketv.' : ''), citeBtn: 'Kaip cituoti šiuos duomenis', copy: 'Kopijuoti', copied: 'Nukopijuota', cite: d => `Šaltiniai: Lietuvos banko pensijų fondų portfeliai (${d}); ETF ir fondų sudėtis – © Morningstar, Inc. Skaičiavimas mūsų: kiekvieno ETF sudėtis padauginta iš jo vertės pensijų fonde. Bendrovių svoriai – iš iki 100 didžiausių kiekvieno ETF pozicijų pagal naujausią sudėtį, todėl apytiksliai. Tai ne investavimo rekomendacija.`, more: n => `Rodyti daugiau – iki ${n} bendrovių`, moreNote: 'Kuo toliau sąraše, tuo mažiau tikslu: iš kiekvieno ETF imame iki 100 didžiausių pozicijų, todėl smulkesnių bendrovių svoris gali būti šiek tiek mažesnis nei tikras.', em: 'Besivystančios rinkos',
    dur: 'Obligacijų trukmė', cq: 'Obligacijų fondų kredito kokybė', hy: 'Žemesnio nei BBB reitingo fondai', yrs: 'm.', ofBd: 'obligacijų fondų dalies',
    s: { technology: 'Technologijos', financial: 'Finansai', healthcare: 'Sveikatos apsauga', industrials: 'Pramonė', consumer_cyclical: 'Cikliškas vartojimas', communication: 'Ryšių paslaugos', consumer_defensive: 'Būtinasis vartojimas', energy: 'Energetika', basic_materials: 'Žaliavos', utilities: 'Komunalinės paslaugos', real_estate: 'Nekilnojamasis turtas' },
    r: { us: 'JAV', canada: 'Kanada', eurozone: 'Euro zona', uk: 'D. Britanija', europe_ex_euro: 'Kita Vakarų Europa', japan: 'Japonija', australasia: 'Australija, N. Zelandija', asia_dev: 'Išsivysčiusi Azija', asia_em: 'Besivystanti Azija', latam: 'Lotynų Amerika', europe_em: 'Besivystanti Europa', africa_me: 'Afrika, Art. Rytai' },
    note: (d, c) => `Skaičiuojama „pro fondus“: kiekvieno ETF ar fondo sudėtis (Morningstar, ${d}) padauginta iš jo vertės pensijų fonde ir sudėta su tiesiogiai turimomis akcijomis ir obligacijomis. Morningstar duomenis turi ${c} kotiruojamų fondų vertės; privataus kapitalo ir NT fondai – pagal aprašą („Alternatyvios“). Sektoriai ir regionai – ketvirčio pabaigos; didžiausios bendrovės – iš iki 100 didžiausių kiekvieno ETF pozicijų pagal naujausią sudėtį jos rinkimo dieną (smulkios bendrovės neįtraukiamos). Ši diena gali būti kelios savaitės vėlesnė nei ketvirčio pabaiga – tada bendrovių svoriai šiek tiek pasislinkę dėl kainų pokyčių. Sintetiniams (swap) ETF bendrovės imamos iš to paties ar artimiausio indekso fizinio ETF. Trukmė – tiesioginių obligacijų (mūsų skaičiavimas) ir obligacijų fondų (Morningstar) svertinė. Kredito kokybė – tik obligacijų fondų vidutinė (AAA = 1 … žemiau B = 7), tiesioginių obligacijų reitingų neturime. Rodomi tik mūsų suvestiniai rodikliai, ne Morningstar reitingai.` },
  en: { title: 'True exposure through funds', mix: 'Asset mix through funds, % of portfolio', eq: 'Equities', bd: 'Bonds', cash: 'Cash', alt: 'Alternatives', oth: 'Other (gold, derivatives)',
    sec: 'Equity sectors, % of equities', reg: 'Equity regions, % of equities', top: 'Largest companies through all ETFs and directly, % of portfolio', top10: 'Top-10 companies', coTip: 'Click – this company in other funds of the group', coHint: 'click a company to see it in other funds of the group', coPeers: 'share in the portfolios of the same group’s funds (through ETFs and directly)', coFund: 'Fund', coChg: 'Change', coNote: n => `#N – rank in the fund’s company list. “< x %” – not among the fund’s 50 largest, so below the 50th one.` + (n < 2 ? ' Quarter-on-quarter change will appear from the next quarter: Morningstar gives no past ETF holdings, so we build the history ourselves from Q3 2026.' : ''), citeBtn: 'How to cite this data', copy: 'Copy', copied: 'Copied', cite: d => `Sources: Bank of Lithuania pension fund portfolios (${d}); ETF and fund holdings – © Morningstar, Inc. Our calculation: each ETF’s holdings times its value in the pension fund. Company weights use up to the 100 largest holdings of each ETF from its latest portfolio, so they are approximate. Not investment advice.`, more: n => `Show more – up to ${n} companies`, moreNote: 'Further down the list precision drops: we take up to the 100 largest holdings of each ETF, so smaller companies may be slightly understated.', em: 'Emerging markets',
    dur: 'Bond duration', cq: 'Bond funds’ credit quality', hy: 'Funds rated below BBB', yrs: 'y', ofBd: 'of bond-fund holdings',
    s: { technology: 'Technology', financial: 'Financials', healthcare: 'Healthcare', industrials: 'Industrials', consumer_cyclical: 'Consumer cyclical', communication: 'Communication', consumer_defensive: 'Consumer defensive', energy: 'Energy', basic_materials: 'Basic materials', utilities: 'Utilities', real_estate: 'Real estate' },
    r: { us: 'US', canada: 'Canada', eurozone: 'Eurozone', uk: 'UK', europe_ex_euro: 'Other W. Europe', japan: 'Japan', australasia: 'Australasia', asia_dev: 'Developed Asia', asia_em: 'Emerging Asia', latam: 'Latin America', europe_em: 'Emerging Europe', africa_me: 'Africa, Middle East' },
    note: (d, c) => `Computed through the funds: each ETF’s or fund’s contents (Morningstar, ${d}) times its value in the pension fund, plus directly held shares and bonds. Morningstar data covers ${c} of the listed funds’ value; private equity and real-estate funds by description (“Alternatives”). Sectors and regions at the quarter end; largest companies from up to the 100 largest holdings of each ETF in its latest portfolio on the collection day (small names left out). That day may be a few weeks after the quarter end, so company weights may be slightly shifted by price moves. For synthetic (swap) ETFs companies come from a physical ETF on the same or closest index. Duration – weighted over direct bonds (our calculation) and bond funds (Morningstar). Credit quality – bond funds’ average only (AAA = 1 … below B = 7); we have no ratings for direct bonds. Only our aggregates are shown, not Morningstar ratings.` }
};
const LTT = () => LT_TXT[lang] || LT_TXT.lt;
const ltOf = (f, qi) => (PF.lt && PF.lt[Q[qi]] || {})[f.c] || null;
const cqLetter = x => x == null ? '–' : ['AAA', 'AA', 'A', 'BBB', 'BB', 'B', '<B'][Math.min(6, Math.max(0, Math.round(x) - 1))];
const ltEm = d => LT_EM.reduce((a, k) => a + (d['reg_' + k] || 0), 0);
function ltBar(d, keys, pre, names) {
  const ks = keys.filter(k => d[pre + k] > 0.05);
  return `<div class="comp">${ks.map((k, i) => `<span style="width:${d[pre + k]}%;background:${LT_COL[i % LT_COL.length]}" title="${esc(names[k])} ${num(d[pre + k], 1)} %"></span>`).join('')}</div>`
    + `<div class="complg">${ks.map((k, i) => `<span><i style="background:${LT_COL[i % LT_COL.length]}"></i>${esc(names[k])} <b>${num(d[pre + k], 1)}${pctSfx()}</b></span>`).join('')}</div>`;
}
function ltBlock(f, qi) {
  const d = ltOf(f, qi); if (!d) return '';
  const t = LTT(), k = (l, v, sub) => `<div class="kpi"><span>${l}</span><b>${v}</b>${sub ? `<small>${sub}</small>` : ''}</div>`;
  const p1 = v => v == null ? '–' : num(v, 1) + pctSfx();
  const mixK = ['eq', 'bd', 'cash', 'alt', 'oth'], mixN = Object.fromEntries(mixK.map(x => [x, t[x]]));
  let h = `<h3 class="lk" style="margin-top:18px">${t.title}</h3><div class="kpis lkk">`
    + k(t.eq, p1(d.mix_eq)) + k(t.bd, p1(d.mix_bd)) + k(t.top10, p1(d.top10)) + k(t.em, d.mix_eq ? p1(ltEm(d)) : '–', d.mix_eq ? (lang === 'lt' ? '% akcijų' : '% of equities') : '')
    + k(t.dur, d.bd_dur == null ? '–' : `${num(d.bd_dur, 1)} ${t.yrs}`) + k(t.cq, cqLetter(d.bd_cq), d.bd_hy != null ? `${t.hy}: ${num(d.bd_hy, 0)} % ${t.ofBd}` : '') + '</div>';
  h += `<div class="meta">${t.mix}</div>` + ltBar(d, mixK, 'mix_', mixN);
  if (d.mix_eq > 0.5 && d.cov_sec) h += `<div class="meta" style="margin-top:10px">${t.sec}</div>` + ltBar(d, LT_SEC, 'sec_', t.s);
  if (d.mix_eq > 0.5 && d.cov_reg) h += `<div class="meta" style="margin-top:10px">${t.reg}</div>` + ltBar(d, LT_REG, 'reg_', t.r);
  if (d.top && d.top.length) {
    const mx = d.top[0][1];
    const tr = (rs, o) => `<table class="pft ltTop"><tbody>${rs.map(([n, v], i) =>
      `<tr class="ltRow" data-co="${esc(n)}" title="${t.coTip}"><td class="l">${i + o + 1}. ${esc(n)}</td><td style="width:45%"><span class="ltbar" style="width:${Math.max(1, Math.round(v / mx * 70))}%"></span> ${num(v, 2)}${pctSfx()}</td></tr>`).join('')}</tbody></table>`;
    ltCur = { f, qi };
    h += `<div class="meta" style="margin-top:10px">${t.top} <span class="pfsub">· ${t.coHint}</span></div>` + tr(d.top.slice(0, 10), 0);
    if (d.top.length > 10) h += `<details class="ltMore"><summary>${t.more(d.top.length)}</summary>` + tr(d.top.slice(10), 10) + `<p class="note">${t.moreNote}</p></details>`;
  }
  h += '<div id="ltCo"></div>' + ltHist(f, qi);
  const dt = qLabel(qi);
  return h + `<p class="note">${t.note(dt, d.cov_fund != null ? num(d.cov_fund, 0) + ' %' : '–')}</p>`
    + `<details class="ltMore ltCite"><summary>${t.citeBtn}</summary><p class="meta" style="user-select:all">${esc(t.cite(dt))}</p>`
    + `<button class="btn" onclick="navigator.clipboard&&navigator.clipboard.writeText(this.previousElementSibling.textContent).catch(()=>{});this.textContent='${t.copied}'">${t.copy}</button></details>`;
}
/* Pozicijos (ETF / fondo) vidus – Morningstar profilis (savininkas patvirtino viešinimą 2026-11-06) */
function etfOf(s, qi) {
  if (!s || !s.isin || !PF.etf) return null;
  for (let i = qi; i >= 0; i--) { const d = PF.etf[Q[i]]; if (d && d[s.isin]) return d[s.isin]; }
  return null;
}
function etfHTML(d) {
  const t = LTT(), L = lang === 'lt', p1 = v => v == null ? '–' : num(v, 1) + pctSfx();
  const k = (l, v) => `<div class="kpi"><span>${l}</span><b>${v}</b></div>`;
  let h = `<div class="kpis lkk">${k(t.eq, p1(d.equity))}${k(t.bd, p1(d.bond))}${k(L ? 'Pinigai' : 'Cash', p1(d.cash))}`
    + (d.duration != null ? k(t.dur, `${num(d.duration, 1)} ${t.yrs}`) : '') + (d.credit_quality ? k(t.cq, esc(d.credit_quality)) : '') + '</div>';
  const has = pre => Object.keys(d).some(x => x.startsWith(pre) && d[x] > 0.05);
  if ((d.equity || 0) > 5 && has('sec_')) h += `<div class="meta">${t.sec}</div>` + ltBar(d, LT_SEC, 'sec_', t.s);
  if ((d.equity || 0) > 5 && has('reg_')) h += `<div class="meta" style="margin-top:8px">${t.reg}</div>` + ltBar(d, LT_REG, 'reg_', t.r);
  if (d.top && d.top.length) {
    const mx = d.top[0][1] || 1;
    h += `<div class="meta" style="margin-top:8px">${L ? '10 didžiausių pozicijų, % fondo' : 'Top-10 holdings, % of fund'}</div><table class="pft ltTop"><tbody>`
      + d.top.map(([n, v], i) => `<tr><td class="l">${i + 1}. ${esc(n)}</td><td style="width:40%"><span class="ltbar" style="width:${Math.max(1, Math.round(v / mx * 70))}%"></span> ${num(v, 2)}${pctSfx()}</td></tr>`).join('') + '</tbody></table>';
  }
  const px = d.proxy ? (L ? ` Sintetinis arba be savų duomenų – rodomas analogas: ${d.proxy}.` : ` Synthetic or no own data – shown via a proxy: ${d.proxy}.`) : '';
  return h + `<p class="pfsub" style="font-size:12px;margin:6px 0 0">${L ? 'Šaltinis' : 'Source'}: © Morningstar, Inc. ${L ? 'Struktūra' : 'Breakdown'} ${d.as_of || '–'}${d.hold_as_of ? (L ? ', pozicijos ' : ', holdings ') + d.hold_as_of : ''}.${px}</p>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('.etfBtn'); if (!b) return;
  e.stopPropagation(); e.preventDefault();
  const tr = b.closest('tr'), nx = tr.nextElementSibling;
  if (nx && nx.classList.contains('etfRow')) { nx.remove(); b.textContent = b.textContent.replace('▴', '▾'); return; }
  const d = etfOf({ isin: b.dataset.isin }, +b.dataset.qi); if (!d) return;
  tr.insertAdjacentHTML('afterend', `<tr class="etfRow"><td></td><td colspan="${tr.cells.length - 1}"><div class="etfBox">${etfHTML(d)}</div></td></tr>`);
  b.textContent = b.textContent.replace('▾', '▴');
}, true);
/* Kaip keitėsi tikroji sudėtis: paskutiniai 5 ketvirčiai + pokytis per metus (Morningstar profiliai turi istoriją, sudėtys – ne) */
function ltHist(f, qi) {
  const qs = []; for (let i = qi; i >= 0 && qs.length < 5; i--) if (ltOf(f, i)) qs.unshift(i);
  if (qs.length < 2) return '';
  const L = lang === 'lt', t = LTT(), yr = qs.length >= 5 ? qs[0] : null, ofEq = L ? '% akcijų' : '% of equities';
  // struktūra: turto klasės sudaro 100 % portfelio; po akcijomis – akcijų vidus (% akcijų), po obligacijomis – trukmė
  const rows = [[t.eq, 'mix_eq', 0], [`${t.s.technology}, ${ofEq}`, 'sec_technology', 1], [`${t.s.financial}, ${ofEq}`, 'sec_financial', 1],
    [`${t.r.us}, ${ofEq}`, 'reg_us', 1], [`${t.em}, ${ofEq}`, 'em', 1],
    [t.bd, 'mix_bd', 0], [t.dur + (L ? ', metai' : ', years'), 'bd_dur', 1],
    [L ? 'Pinigai ir indėliai' : 'Cash and deposits', 'mix_cash', 0], [L ? 'Alternatyvios (privatus kapitalas, NT)' : 'Alternatives (private equity, real estate)', 'mix_alt', 0],
    [L ? 'Kita (auksas ir pan.)' : 'Other (gold etc.)', 'mix_oth', 0], [L ? 'Iš viso' : 'Total', 'sum', 0]];
  const val = (i, k) => { const d = ltOf(f, i); if (!d) return null;
    if (k === 'sum') return ['mix_eq', 'mix_bd', 'mix_cash', 'mix_alt', 'mix_oth'].reduce((a, x) => a + (d[x] || 0), 0);
    if (k === 'em') return d.mix_eq ? ltEm(d) : null;
    if (k === 'bd_dur' && !(d.mix_bd > 0.5)) return null;
    return d[k] ?? null; };
  const fmt = (v, k) => v == null ? '–' : k === 'bd_dur' ? num(v, v < 0.95 ? 2 : 1) : num(v, 1) + pctSfx();
  const body = rows.filter(([, k, lv]) => k === 'sum' || qs.some(i => { const v = val(i, k); return v != null && (lv || v > 0.05); })).map(([n, k, lv]) => {
    const a = yr != null ? val(yr, k) : null, b = val(qi, k), dd = a != null && b != null && k !== 'sum' ? b - a : null;
    const st = k === 'sum' ? ' style="font-weight:600;border-top:2px solid var(--line)"' : lv ? ' class="pfsub" style="font-size:12px"' : ' style="font-weight:600"';
    return `<tr${st}><td class="l"${lv ? ' style="padding-left:22px"' : ''}>${lv ? '↳ ' : ''}${esc(n)}</td>${qs.map(i => `<td>${fmt(val(i, k), k)}</td>`).join('')}<td class="${dd > 0.05 ? 'up' : dd < -0.05 ? 'down' : ''}">${dd == null ? '' : pp(dd) + (k === 'bd_dur' ? '' : ' p. p.')}</td></tr>`;
  }).join('');
  const note = L ? 'Paryškintos eilutės – turto klasės, kartu sudaro 100 % portfelio. Eilutės su ↳ – tos klasės vidus: akcijų sektoriai ir regionai skaičiuojami kaip % akcijų dalies (ne viso portfelio), obligacijų trukmė – metais.'
    : 'Bold rows are asset classes and add up to 100 % of the portfolio. Rows with ↳ show what is inside: equity sectors and regions as % of the equity part (not of the whole portfolio), bond duration in years.';
  // staigus pinigų + trumpų obligacijų šuolis 2026–2027 m. (II pakopos išėjimo langas) – tikėtinas likvidumas išmokoms, ne strategijos pokytis
  const liq = i => { const d = ltOf(f, i); return d ? (d.mix_cash || 0) + (d.bd_dur != null && d.bd_dur < 1 ? d.mix_bd || 0 : 0) : 0; };
  const jump = f.pl === 'II' ? qs.filter((i, n) => n > 0 && Q[i] >= '2026-01' && Q[i] <= '2027-12-31' && liq(i) - liq(qs[n - 1]) > 15) : [];
  const liqNote = jump.length ? `<p class="pfsub" style="font-size:12px;margin:4px 0 0">⚑ ${jump.map(qShort).join(', ')}: ${L
    ? 'pinigų ir trumpų obligacijų dalis staiga išaugo. Tikėtina, kad tai likvidumas II pakopos išmokoms (išėjimo langas 2026–2027 m.), o ne investavimo strategijos pokytis. Vėlesniame ketvirtyje fondo turtas paprastai sumažėja.'
    : 'cash and short bonds jumped. Most likely liquidity for II-pillar withdrawals (opt-out window 2026–2027), not a change of investment strategy; fund assets usually fall in the following quarter.'}</p>` : '';
  return `<div class="meta" style="margin-top:12px">${L ? 'Kaip keitėsi tikroji sudėtis' : 'How the true exposure changed'}</div><div class="scroll"><table class="pft ltTop"><thead><tr><th class="l"></th>${qs.map(i => `<th>${qShort(i)}</th>`).join('')}<th>${L ? 'Per metus' : '1-year change'}</th></tr></thead><tbody>${body}</tbody></table></div><p class="pfsub" style="font-size:12px;margin:4px 0 0">${note}</p>` + liqNote;
}
/* „Pjūviai“ (savininkas 2026-11-06): pasirinktas matmuo – visi grupės fondai vienoje lentelėje, rikiuojama paspaudus stulpelį */
let sliceSort = null;
function renderSlice(funds, qi) {
  const box = document.getElementById('pgSlice'); if (!box) return;
  const L = lang === 'lt', t = LTT();
  const withLt = funds.filter(f => ltOf(f, qi));
  if (!withLt.length) { box.hidden = true; return; }
  box.hidden = false;
  const dims = {
    mix: [L ? 'Turto struktūra, % portfelio' : 'Asset mix, % of portfolio', [['mix_eq', t.eq], ['mix_bd', t.bd], ['mix_cash', L ? 'Pinigai' : 'Cash'], ['mix_alt', L ? 'Alternatyvios' : 'Alternatives'], ['mix_oth', L ? 'Kita (auksas ir kt.)' : 'Other (gold etc.)']]],
    sec: [t.sec, LT_SEC.map(k => ['sec_' + k, t.s[k]])],
    reg: [t.reg, LT_REG.map(k => ['reg_' + k, t.r[k]]).concat([['em', t.em]])],
    bd: [L ? 'Obligacijų rizika' : 'Bond risk', [['bd_dur', t.dur + (L ? ', m.' : ', yrs')], ['bd_cq', L ? 'Kredito kokybė (1 = AAA … 4 = BBB)' : 'Credit quality (1 = AAA … 4 = BBB)'], ['bd_hy', L ? 'Žemiau BBB, % oblig. fondų' : 'Below BBB, % of bond funds'], ['bd_direct', L ? 'Tiesioginės obligacijos, % obligacijų' : 'Direct bonds, % of bonds']]],
    co: [L ? 'Bendrovė pro fondus, % portfelio' : 'Company through funds, % of portfolio', []] };
  const dim = dims[ST.pgs] ? ST.pgs : 'sec';
  const val = (f, k) => { const d = ltOf(f, qi); if (!d) return null; if (k === 'em') return d.mix_eq ? ltEm(d) : null;
    if (k.startsWith('co|')) { const x = (d.top || []).find(c => c[0] === k.slice(3)); return x ? x[1] : (d.top && d.top.length ? 0 : null); } return d[k] ?? null; };
  let cols = dims[dim][1];
  const allCo = [...new Set(withLt.flatMap(f => (ltOf(f, qi).top || []).map(c => c[0])))].sort((a, b) => a.localeCompare(b));
  if (dim === 'co') {
    const want = (ST.pgc || '').toLowerCase();
    const hit = want ? allCo.filter(c => c.toLowerCase().includes(want)).slice(0, 8) : [];
    cols = (hit.length ? hit : ['NVIDIA', 'Microsoft', 'Apple', 'Amazon.com', 'Alphabet'].filter(c => allCo.includes(c))).map(c => ['co|' + c, c]);
  }
  cols = cols.filter(([k]) => withLt.some(f => (val(f, k) || 0) > 0.05));
  let rows = withLt.map(f => ({ f, v: cols.map(([k]) => val(f, k)) }));
  if (sliceSort && sliceSort.dim === dim && sliceSort.i < cols.length) rows.sort((a, b) => ((b.v[sliceSort.i] ?? -1e9) - (a.v[sliceSort.i] ?? -1e9)) * sliceSort.dir);
  const mx = cols.map((_, i) => Math.max(...rows.map(r => r.v[i] || 0)) || 1);
  const isPct = k => !['bd_dur', 'bd_cq'].includes(k);
  const cell = (v, i, k) => v == null ? '<td class="pfsub">–</td>' : `<td style="background:color-mix(in srgb, var(--accent) ${Math.round(Math.min(1, v / mx[i]) * 28)}%, transparent)">${num(v, k === 'bd_cq' ? 1 : v < 1 && isPct(k) ? 2 : 1)}${isPct(k) ? pctSfx() : ''}</td>`;
  const btn = (k, n) => `<button type="button" class="btn${k === dim ? ' on' : ''}" data-dim="${k}">${n}</button>`;
  box.innerHTML = `<h3 class="lk" style="margin:0 0 6px">${L ? 'Pjūviai: visa grupė vienoje lentelėje' : 'Slices: the whole group in one table'}</h3>`
    + `<div class="sliceBar">${btn('mix', L ? 'Turto struktūra' : 'Asset mix')}${btn('sec', L ? 'Sektoriai' : 'Sectors')}${btn('reg', L ? 'Regionai' : 'Regions')}${btn('bd', L ? 'Obligacijos' : 'Bonds')}${btn('co', L ? 'Bendrovė' : 'Company')}`
    + (dim === 'co' ? ` <input id="sliceCo" list="sliceCoL" placeholder="${L ? 'pvz. Nvidia, ASML, Novo' : 'e.g. Nvidia, ASML, Novo'}" value="${esc(ST.pgc || '')}" style="min-width:220px"><datalist id="sliceCoL">${allCo.map(c => `<option value="${esc(c)}">`).join('')}</datalist>` : '') + '</div>'
    + `<div class="meta">${dims[dim][0]} · ${qLabel(qi)} · ${L ? 'paspauskite stulpelį – surikiuosite' : 'click a column to sort'}</div>`
    + `<div class="scroll"><table class="pft sliceT"><thead><tr><th class="l">${L ? 'Fondas' : 'Fund'}</th>${cols.map(([k, n], i) => `<th data-i="${i}" style="cursor:pointer">${esc(n)}${sliceSort && sliceSort.dim === dim && sliceSort.i === i ? (sliceSort.dir > 0 ? ' ▾' : ' ▴') : ''}</th>`).join('')}</tr></thead><tbody>`
    + rows.map(r => `<tr><td class="l">${esc(fundNameP(r.f))}</td>${r.v.map((v, i) => cell(v, i, cols[i][0])).join('')}</tr>`).join('') + '</tbody></table></div>'
    + `<p class="note">${dim === 'co' ? (L ? 'Bendrovės dalis – iš kiekvieno fondo 50 didžiausių bendrovių pro ETF ir tiesiogiai; 0 – nepatenka į 50 didžiausių. Bendrovių duomenys – tik naujausiam ketvirčiui.' : 'Company share from each fund’s 50 largest companies through ETFs and directly; 0 – not among the 50 largest. Company data – latest quarter only.')
      : (L ? 'Skaičiuojama pro ETF ir fondus (Morningstar) kartu su tiesiogiai turimais vertybiniais popieriais. Sektoriai ir regionai – % akcijų dalies.' : 'Computed through ETFs and funds (Morningstar) together with directly held securities. Sectors and regions – % of the equity part.')}</p>`;
  box.querySelectorAll('[data-dim]').forEach(b => b.onclick = () => { ST.pgs = b.dataset.dim; sliceSort = null; save(); renderSlice(funds, qi); });
  box.querySelectorAll('th[data-i]').forEach(th => th.onclick = () => { const i = +th.dataset.i; sliceSort = { dim, i, dir: sliceSort && sliceSort.dim === dim && sliceSort.i === i ? -sliceSort.dir : 1 }; renderSlice(funds, qi); });
  const inp = box.querySelector('#sliceCo');
  if (inp) inp.onchange = () => { ST.pgc = inp.value.trim(); save(); renderSlice(funds, qi); };
}
/* Paspaudus bendrovę „Didžiausios bendrovės pro fondus“ – jos dalis visuose tos pačios grupės fonduose (ir ketvirčių pokytis, kai bus > 1 ketv.) */
let ltCur = null;
function ltCompany(co) {
  const box = document.getElementById('ltCo'); if (!box || !ltCur) return;
  const { f, qi } = ltCur, t = LTT();
  const qs = []; for (let i = qi; i >= 0 && qs.length < 4; i--) if (PF.lt && PF.lt[Q[i]]) qs.unshift(i);
  const peers = FUNDS.filter(g => g.pl === f.pl && g.g === f.g && ltOf(g, qi));
  const w = (g, i) => { const d = ltOf(g, i); if (!d || !d.top) return null; const k = d.top.findIndex(x => x[0] === co);
    return k >= 0 ? { v: d.top[k][1], r: k + 1 } : { lt: d.top[d.top.length - 1][1] }; };
  const cell = x => x == null ? '–' : x.v != null ? `${num(x.v, 2)}${pctSfx()} <small class="pfsub">#${x.r}</small>` : `<span class="pfsub">&lt; ${num(x.lt, 2)}${pctSfx()}</span>`;
  const rows = peers.map(g => ({ g, c: qs.map(i => w(g, i)) })).sort((a, b) => ((b.c.at(-1) || {}).v || 0) - ((a.c.at(-1) || {}).v || 0));
  const chg = r => { if (qs.length < 2) return ''; const a = r.c.at(-2), b = r.c.at(-1); if (!a || !b || a.v == null || b.v == null) return '<td>–</td>';
    const d = b.v - a.v; return `<td class="${d > 0 ? 'up' : d < 0 ? 'down' : ''}">${pp(d)} p. p.</td>`; };
  box.innerHTML = `<div class="ltCoBox"><div class="meta"><b>${esc(co)}</b> – ${t.coPeers} <button type="button" class="btn" style="float:right;padding:0 8px" onclick="document.getElementById('ltCo').innerHTML=''">×</button></div>`
    + `<div class="scroll"><table class="pft ltTop"><thead><tr><th class="l">${t.coFund}</th>${qs.map(i => `<th>${qLabel(i)}</th>`).join('')}${qs.length > 1 ? `<th>${t.coChg}</th>` : ''}</tr></thead><tbody>`
    + rows.map(r => `<tr${r.g === f ? ' style="font-weight:700"' : ''}><td class="l">${esc(fundNameP(r.g))}</td>${r.c.map(x => `<td>${cell(x)}</td>`).join('')}${chg(r)}</tr>`).join('')
    + `</tbody></table></div><p class="note">${t.coNote(qs.length)}</p></div>`;
  box.scrollIntoView({ block: 'nearest' });
}
document.addEventListener('click', e => { const tr = e.target.closest && e.target.closest('tr.ltRow'); if (tr) ltCompany(tr.dataset.co); });
/* Pozicijos istorija: svoris kiekvieno ketvirčio pabaigoje šiame fonde ir kitų valdytojų tos pačios grupės fonduose */
function weightSeries(f, si) {
  const pts = [], first = f.q.findIndex(Boolean);
  for (let i = first; i <= f.last; i++) if (f.q[i]) { const x = f.q[i].get(si); pts.push([QDAY[i], x ? x.v / f.tot[i] * 100 : 0]); }
  return pts;
}
/* Dešinė dalis lipni, bet jei aukštesnė už langą – prilimpa apačia, kad visa būtų matoma be vidinės slinkties */
function sideTop() {
  const el = document.getElementById('fcSide'); if (!el) return;
  el.style.setProperty('--pftop', Math.min(10, innerHeight - el.offsetHeight - 10) + 'px');
}
addEventListener('resize', () => sideTop());
let posCtl = null;
function renderPosition() {
  const f = fundBy[ST.fund], el = document.getElementById('phChart');
  const s = ST.pos == null ? null : S[ST.pos];
  document.getElementById('phTitle').textContent = s ? posLabel(s) : T().phPick;
  document.getElementById('phMeta').innerHTML = s ? esc(`${s.co && s.fn ? s.name + ' · ' : ''}${typeLabel(s)} · ${s.cty || '–'}${s.isin ? ' · ' + s.isin : ''}`)
    + (s.a && s.a.src ? ` · <a href="${esc(s.a.src)}" target="_blank" rel="noopener">${T().source}</a>` : '') + attrChips(s, ST.fq) + `<br>${T().phMeta}` : '';
  if (!s) { el.innerHTML = ''; document.getElementById('phTable').innerHTML = ''; document.getElementById('phNote').textContent = ''; return; }
  const peers = f.pl === 'II' ? FUNDS.filter(g => g.pl === 'II' && g.g === f.g && g.p !== f.p && g.q.some(m => m && m.has(ST.pos))) : [];
  DATA.providers.forEach(p => { p.label = p.id; });
  DATA.providers.find(p => p.id === f.p).label = fundName(f);
  peers.forEach(g => { DATA.providers.find(p => p.id === g.p).label = fundName(g); });
  const series = [{ provider: f.p, points: weightSeries(f, ST.pos) }].concat(peers.map(g => ({ provider: g.p, points: weightSeries(g, ST.pos) })));
  // ketvirčiai nuo pirmo, kai poziciją turėjo kuris nors iš rodomų fondų
  const held = [f].concat(peers), q0 = Math.min(...held.map(g => g.q.findIndex(m => m && m.has(ST.pos))).filter(i => i >= 0));
  const cats = []; for (let i = q0; i <= f.last; i++) cats.push(i);
  const wAt = (g, i) => g.q[i] ? (g.q[i].get(ST.pos)?.v || 0) / g.tot[i] * 100 : null;
  const paint = () => drawColumns(el, cats, [{ id: f.p, label: fundName(f), vals: cats.map(i => wAt(f, i)) }],
    peers.map(g => ({ id: g.p, label: fundName(g), vals: cats.map(i => wAt(g, i)) })), { height: 260, fmt: v => num(v, 2) + pctSfx() });
  paint(); renderPosition.paint = paint;
  document.getElementById('phNote').innerHTML = peers.length ? `<span class="legend">${series.map(r => `<span${r.provider === f.p ? ' style="font-weight:700;color:var(--text)"' : ''}><i style="background:${colorOf(r.provider)}"></i>${esc(labelOf(r.provider))}</span>`).join('')}</span>${T().phPeers}` : '';
  // ketvirčių lentelė (naujausi viršuje): vienetai, vertė, svoris
  const hist = [];
  // po vienetais ir svoriu – pokytis nuo ankstesnio ketvirčio (vienetai %, svoris p. p.)
  const chg = (d, txt) => `<br><small class="${d > 0 ? 'up' : d < 0 ? 'down' : 'pfsub'}" style="font-weight:400">${txt}</small>`;
  for (let i = f.last; i >= 0; i--) if (f.q[i] && f.q[i].has(ST.pos)) {
    const x = f.q[i].get(ST.pos), w = x.v / f.tot[i] * 100, held0 = i > 0 && f.q[i - 1], p = held0 ? f.q[i - 1].get(ST.pos) : null;
    const w0 = p ? p.v / f.tot[i - 1] * 100 : 0;
    const du = !held0 ? '' : !p ? chg(1, T().acts.new) : x.u != null && p.u ? (Math.abs(x.u - p.u) <= MIN_CHANGE * Math.max(x.u, p.u) ? chg(0, T().phSame) : chg(x.u - p.u, (x.u > p.u ? '+' : '−') + num(Math.abs(x.u / p.u - 1) * 100, 2) + pctSfx())) : '';
    const dw = held0 ? chg(w - w0, pp(w - w0) + ' p. p.') : '';
    hist.push(`<tr${i === ST.fq ? ' class="cur" title="' + T().phCur + '"' : i === ST.fq - 1 ? ' class="prev" title="' + T().phPrev + '"' : ''}><td>${qLabel(i)}${i === ST.fq ? ' ◂' : ''}</td><td>${x.u != null ? num(x.u, x.u % 1 ? 2 : 0) : '–'}${du}</td><td>${eur(x.v)}</td><td>${wFmt(w)}${dw}</td></tr>`);
  }
  document.getElementById('phTable').innerHTML = `<thead><tr><th>${T().thQ}</th><th>${T().thUnits}</th><th>${T().thValue}</th><th>${T().thW}</th></tr></thead><tbody>${hist.join('')}</tbody>`;
  sideTop();
}

/* ---------- 3. alternatyvios investicijos ---------- */
function altValue(f, qi) { let a = 0; if (f.q[qi]) f.q[qi].forEach((x, si) => { if (S[si].alt) a += x.v; }); return a; }
const altShare = (f, qi) => f.q[qi] && f.tot[qi] ? altValue(f, qi) / f.tot[qi] * 100 : 0;
function altMix(f, qi) { const m = {}; if (f.q[qi]) f.q[qi].forEach((x, si) => { const k = S[si].alt; if (k) m[k] = (m[k] || 0) + x.v; }); return m; }
function renderAlt() {
  const pl = ST.apl || 'II', bar = document.getElementById('altBar');
  bar.innerHTML = field(T().pillar, seg('apl', [['II', 'II'], ['III', 'III']], pl))
    + field(T().fromQ, quarterSelect('altQ0', ST.aq0 ?? NQ - 3, 0)) + field(T().toQ, quarterSelect('altQ1', ST.aq1 ?? NQ - 1, 1));
  wireSegs(bar, { apl: v => { ST.apl = v; save(); renderAlt(); } });
  const q1 = Math.min(NQ - 1, Math.max(1, ST.aq1 ?? NQ - 1)), q0 = Math.min(ST.aq0 ?? NQ - 3, q1 - 1);
  bar.querySelector('#altQ0').value = q0; bar.querySelector('#altQ1').value = q1;
  altCards(pl, q0, q1);
  // pradžia visada ankstesnė už pabaigą: pakeitus vieną, kitas pritaikomas
  bar.querySelector('#altQ0').addEventListener('change', e => { ST.aq0 = +e.target.value; if ((ST.aq1 ?? NQ - 1) <= ST.aq0) ST.aq1 = ST.aq0 + 1; save(); renderAlt(); });
  bar.querySelector('#altQ1').addEventListener('change', e => { ST.aq1 = +e.target.value; if ((ST.aq0 ?? NQ - 3) >= ST.aq1) ST.aq0 = ST.aq1 - 1; save(); renderAlt(); });
  // grafikas: valdytojų bendra alternatyvų dalis kiekvieno ketvirčio pabaigoje
  const series = MGRS.map(m => {
    const fs = FUNDS.filter(f => f.pl === pl && f.p === m), pts = [];
    for (let i = 0; i < NQ; i++) { const t = fs.reduce((a, f) => a + f.tot[i], 0); if (t) pts.push([QDAY[i], fs.reduce((a, f) => a + altValue(f, i), 0) / t * 100]); }
    return { provider: m, points: pts };
  }).filter(r => r.points.some(p => p[1] > 0));
  DATA.providers.forEach(p => { p.label = p.id; });
  const el = document.getElementById('altChart');
  // stulpeliai: tie patys ketvirčiai kaip lentelėje (paskutiniai 8 ir pasirinktas pradžios ketvirtis)
  const cq = []; for (let i = Math.min(q0, Math.max(0, q1 - 7)); i <= q1; i++) cq.push(i);
  const at = (r, i) => { const p = r.points.find(x => x[0] === QDAY[i]); return p ? p[1] : null; };
  const paint = () => drawColumns(el, cq, series.map(r => ({ id: r.provider, label: r.provider, vals: cq.map(i => at(r, i)) })), [], { height: 300 });
  renderAlt.paint = paint; paint();
  document.getElementById('altChartMeta').textContent = (lang === 'lt' ? `${pl} pakopa · ` : `Pillar ${pl} · `) + T().altChart.replace(/\(visi pakopos fondai kartu\)/, `(visi ${pl} pakopos fondai kartu)`) + ` · ${qLabel(cq[0])} – ${qLabel(cq[cq.length - 1])}`;
  document.getElementById('altLegend').innerHTML = series.map(r => `<span><i style="background:${colorOf(r.provider)}"></i>${r.provider} <b>${at(r, q1) == null ? '–' : num(at(r, q1), 2) + pctSfx()}</b></span>`).join('');
  // lentelė: kiekvienas fondas – dalis per paskutinius ketvirčius ir pokytis nuo pasirinkto ketvirčio
  const cols = []; for (let i = Math.max(0, q1 - 7); i <= q1; i++) cols.push(i);
  if (!cols.includes(q0)) cols.unshift(q0);
  const live = FUNDS.filter(f => f.pl === pl && f.q[q1]);
  const funds = live.filter(f => cols.concat([q0]).some(i => altShare(f, i) > 0));
  const none = [...new Set(live.filter(f => !funds.includes(f)).map(f => f.p))];
  const order = g => g === 'turto' ? '0' : g;
  funds.sort((a, b) => order(a.g).localeCompare(order(b.g)) || a.p.localeCompare(b.p) || a.n.localeCompare(b.n));
  const maxA = Math.max(1, ...funds.flatMap(f => cols.map(i => altShare(f, i))));
  const cell = v => `<td style="background:color-mix(in srgb, #c9a227 ${Math.round(v / maxA * 85)}%, transparent)">${v ? num(v, 1) : '–'}</td>`;
  const chg = (a, b) => a && b ? `<td class="${b > a ? 'up' : b < a ? 'down' : ''}">${b > a ? '+' : '−'}${num(Math.abs(b / a - 1) * 100, 2)}${pctSfx()}<br><small class="pfsub" style="font-weight:400">${eur(a)} →<br>${eur(b)}</small></td>` : '<td>–</td>';
  let lastG = null;
  const tb = document.getElementById('altTable');
  /* antraštės sugrupuotos (savininkas 2026-10-16: „nesuprantu, ką rodo Pokytis, p. p.“): aiškiai – kokio laikotarpio pokytis ir ko */
  const L = lang === 'lt', mark = i => i === q0 || i === q1 ? ' class="altq"' : '';
  tb.innerHTML = `<thead><tr><th class="l" rowspan="2">${T().thFund}</th><th colspan="${cols.length}" class="altgh">${L ? 'Alternatyvų dalis portfelyje ketvirčio pabaigoje, %' : 'Alternatives share of the portfolio at quarter end, %'}</th>
    <th colspan="2" class="altgh">${L ? `Dabar (${qLabel(q1)})` : `Now (${qLabel(q1)})`}</th><th colspan="3" class="altgh altgc">${L ? `Pokytis per laikotarpį ${qLabel(q0)} → ${qLabel(q1)}` : `Change ${qLabel(q0)} → ${qLabel(q1)}`}</th></tr>
    <tr>${cols.map(i => `<th${mark(i)}>${qLabel(i)}</th>`).join('')}<th>${T().thAltV}</th><th class="l">${T().thAltMix}</th>
    <th class="altgc">${L ? 'Alternatyvų dalis, p. p.' : 'Alternatives share, pp'}</th><th class="altgc">${L ? 'Alternatyvų vertė' : 'Alternatives value'}</th><th class="altgc">${L ? 'Viso fondo turtas' : 'Whole fund (net assets)'}</th></tr></thead><tbody>`
    + funds.map(f => {
      const sep = pl === 'II' && f.g !== lastG ? `<tr class="sep"><td colspan="${cols.length + 6}">${f.g === 'turto' ? T().turto : T().born + ' ' + f.g.replace('-', '–')}</td></tr>` : '';
      lastG = f.g;
      const a1 = altShare(f, q1), a0 = altShare(f, q0), mix = altMix(f, q1), mt = Object.values(mix).reduce((x, y) => x + y, 0);
      return sep + `<tr data-c="${f.c}"><td class="l">${sw(f.p)}${esc(fundNameP(f))}</td>${cols.map(i => cell(altShare(f, i))).join('')}
        <td>${mt ? eur(mt) : '–'}</td>
        <td class="l pfsub">${Object.entries(mix).sort((x, y) => y[1] - x[1]).map(([k, v]) => `${T().alts[k]} ${num(v / mt * 100, 2)}${pctSfx()}`).join(' · ')}</td>
        <td class="altgc ${a1 > a0 ? 'up' : a1 < a0 ? 'down' : ''}">${f.q[q0] ? `${pp(a1 - a0)}<br><small class="pfsub" style="font-weight:400">${num(a0, 1)} → ${num(a1, 1)} %</small>` : '–'}</td>
        ${chg(altValue(f, q0), altValue(f, q1)).replace('<td class="', '<td class="altgc ').replace('<td>', '<td class="altgc">')}${chg(f.tot[q0], f.tot[q1]).replace('<td class="', '<td class="altgc ').replace('<td>', '<td class="altgc">')}</tr>`;
    }).join('') + '</tbody>';
  tb.querySelectorAll('tbody tr[data-c]').forEach(tr => tr.addEventListener('click', () => {
    ST.fund = tr.dataset.c; ST.fq = q1; ST.ft = 'alt'; ST.pos = null; fcLimit = 40; save(); renderFund();
    openPane('fcTitle');
  }));
  const why = lang === 'lt'
    ? `Pokytis – nuo ${qLabel(q0)} iki ${qLabel(q1)} pabaigos (laikotarpį keiskite „Nuo“ ir „Iki“ viršuje; abu ketvirčiai lentelėje pažymėti). „Alternatyvų dalis, p. p.“ – kiek procentinių punktų pasikeitė jų dalis portfelyje; „Alternatyvų vertė“ ir „Viso fondo turtas“ – kiek procentų pasikeitė eurais. Jei fondo turtas sumažėjo (pvz. reformos išmokos), o alternatyvų vertė beveik nesikeitė, jų dalis auga savaime – nes jų negalima greitai parduoti. `
    : `Change – from the end of ${qLabel(q0)} to the end of ${qLabel(q1)} (change the period with “From” and “To” above; both quarters are marked). “Alternatives share, pp” – how many percentage points their share changed; “Alternatives value” and “Whole fund” – change in euros, %. If the fund’s assets fell (e.g. reform payouts) while the alternatives’ value barely moved, their share rises by itself – they cannot be sold quickly. `;
  document.getElementById('altNote').textContent = why + (none.length ? T().altNone(none.join(', ')) + ' ' : '') + T().altNote;
}

/* ---------- 4. palyginimas grupėje ---------- */
const PG_COLS = [['eq', 'thEq'], ['bd', 'thBd'], ['alt', 'thAlt'], ['cash', 'thCash'], ['idx', 'thIdx'], ['ter', 'thTer'], ['gold', 'thGold'], ['sfdr', 'thSfdr'], ['ytm', 'thYtm'], ['md', 'thDur']];
const PG_REG = ['na', 'eu', 'baltic', 'gdm', 'glob', 'jp', 'ap', 'em', 'unk'];
function peerRow(f, qi) {
  const L = lookThrough(f, qi);
  const r = { f, emUnk: L.emUnk, eq: L.b.eq || 0, bd: L.b.bd || 0, alt: L.b.alt || 0, cash: L.b.cash || 0, idx: L.idx, ter: L.ter, em: L.em, emW: L.emW, gold: L.gold, sfdr: L.sfdr, ytm: L.bw > 0.5 ? L.ytm : null, md: L.bw > 0.5 ? L.md : null };
  r.liq = r.cash + L.sb; r.eqX = r.liq < 95 ? r.eq / (100 - r.liq) * 100 : null;   // likvidumo rezervas ir strategija be jo (žr. REFORM)
  PG_REG.forEach(k => { r['r_' + k] = L.reg[k] || 0; });
  RX_KEYS.forEach(k => { r['x_' + k] = L.rx[k] || 0; }); r.rxMs = L.rxMs; r.rxIdx = L.rxIdx;
  const d = ltOf(f, qi);                                   // tikroji sudėtis pro fondus (Morningstar), jei tam ketvirčiui surinkta
  if (d) {
    Object.assign(r, { lt_eq: d.mix_eq, lt_top10: d.top10, lt_us: d.mix_eq ? d.reg_us : null, lt_em: d.mix_eq ? ltEm(d) : null, lt_tech: d.sec_technology, lt_fin: d.sec_financial,
      lt_hc: d.sec_healthcare, lt_ind: d.sec_industrials, lt_dur: d.bd_dur, lt_cq: d.bd_cq, lt_hy: d.bd_hy });
    (d.top || []).forEach(([n, v]) => { r['c_' + n] = v; });
  }
  return r;
}
function renderPeers() {
  const groups = [...new Set(FUNDS.filter(f => f.pl === 'II').map(f => f.g))].sort((a, b) => (a === 'turto' ? '0' : a).localeCompare(b === 'turto' ? '0' : b)).concat(['III']);
  const own = fundBy[ST.fund].pl === 'III' ? 'III' : fundBy[ST.fund].g;
  if (!groups.includes(ST.pg)) ST.pg = own;
  if (!(ST.pgq >= 0 && ST.pgq < NQ)) ST.pgq = NQ - 1;
  const gName = g => g === 'III' ? T().pgIII : g === 'turto' ? T().turto : T().born + ' ' + g.replace('-', '–');
  const bar = document.getElementById('pgBar');
  bar.innerHTML = field(T().group, `<select id="pgG">${groups.map(g => `<option value="${g}"${g === ST.pg ? ' selected' : ''}>${gName(g)}</option>`).join('')}</select>`)
    + field(T().quarter, quarterSelect('pgQ', ST.pgq, 0));
  bar.querySelector('#pgG').addEventListener('change', e => { ST.pg = e.target.value; save(); renderPeers(); });
  bar.querySelector('#pgQ').addEventListener('change', e => { ST.pgq = +e.target.value; save(); renderPeers(); });
  const qi = ST.pgq;
  const funds = FUNDS.filter(f => f.q[qi] && (ST.pg === 'III' ? f.pl === 'III' : f.pl === 'II' && f.g === ST.pg))
    .sort((a, b) => a.p.localeCompare(b.p) || a.n.localeCompare(b.n));
  const rows = funds.map(f => peerRow(f, qi));
  const cols = PG_COLS.concat(PG_REG.filter(k => rows.some(r => r['r_' + k] > 0.05)).map(k => ['r_' + k, null, k]));
  /* Perdaryta (savininkas 2026-10-16: „sudėtinga skaityti“): rodikliai – eilutėmis su piktograma ir aiškiu pavadinimu,
     fondai – stulpeliais; rodikliai sugrupuoti (struktūra, investavimo būdas ir kaina, obligacijos, akcijų regionai);
     kiekviename langelyje – juostelė pagal dydį eilutėje, didžiausia reikšmė paryškinta, nulis – blyškiai. */
  const L = lang === 'lt';
  const ICO = {
    eq: '<path d="M3 17l5-5 4 3 8-8"/><path d="M14 7h6v6"/>', bd: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>',
    alt: '<path d="M4 21V9l8-5 8 5v12"/><path d="M9 21v-6h6v6"/>', cash: '<circle cx="9" cy="9" r="5"/><circle cx="15" cy="15" r="5"/>',
    idx: '<path d="M4 6h16M4 12h16M4 18h10"/>', ter: '<path d="M20 12l-8 8-8-8V4h8z"/><circle cx="8" cy="8" r="1.5"/>',
    gold: '<path d="M3 18l3-7h12l3 7z"/><path d="M8 11l2-5h4l2 5"/>', sfdr: '<path d="M5 19c8 0 14-6 14-14C11 5 5 11 5 19z"/><path d="M5 19l7-7"/>',
    ytm: '<path d="M19 5L5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>', md: '<path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9"/>',
    reg: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>' };
  const ico = k => `<svg class="pgi" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k.startsWith('r_') ? 'reg' : k] || ICO.reg}</svg>`;
  const DESC = L ? { eq: 'Tiesiogiai turimos akcijos + akcijų fondai', bd: 'Tiesioginės obligacijos + obligacijų fondai', alt: 'Privatus kapitalas, nekilnojamas turtas, infrastruktūra, privati skola', cash: 'Pinigai, indėliai ir pinigų rinkos fondai',
      idx: 'Dalis portfelio indeksiniuose fonduose (pasyvus investavimas)', ter: 'Portfelyje esančių fondų einamieji mokesčiai (be pensijų fondo valdymo mokesčio)', gold: 'Aukso fondai ir ETF', sfdr: 'Fondai, atitinkantys ES tvarumo 8 ar 9 straipsnį',
      ytm: 'Obligacijų pajamingumas iki išpirkimo, svertinis', md: 'Obligacijų modifikuota trukmė (jautrumas palūkanoms), metai' }
    : { eq: 'Directly held shares + equity funds', bd: 'Direct bonds + bond funds', alt: 'Private equity, real estate, infrastructure, private debt', cash: 'Cash, deposits and money-market funds',
      idx: 'Share of the portfolio in index funds (passive)', ter: 'Ongoing charges of the funds held (excl. the pension fund fee)', gold: 'Gold funds and ETFs', sfdr: 'Funds under EU SFDR article 8 or 9',
      ytm: 'Bond yield to maturity, weighted', md: 'Bond modified duration (rate sensitivity), years' };
  const SECT = [[L ? 'Turto struktūra, % portfelio' : 'Asset mix, % of portfolio', ['eq', 'bd', 'alt', 'cash']],
    [L ? 'Investavimo būdas ir kaina' : 'How it invests and what it costs', ['idx', 'ter', 'gold', 'sfdr']],
    [L ? 'Obligacijos' : 'Bonds', ['ytm', 'md']],
    [T().thReg, cols.slice(PG_COLS.length).map(([k]) => k)],
    [L ? 'Akcijos pagal regioną, išskaidžius pasaulio fondus (Morningstar), % portfelio' : 'Equity by region with global funds split (Morningstar), % of the portfolio', RX_KEYS.map(k => 'x_' + k)]];   // papildymas 2026-11-09
  if (rows.some(r => r.lt_eq != null)) {                   // tikroji sudėtis pro fondus + didžiausios bendrovės (5 didžiausios kiekviename fonde)
    const comp = [...new Set(rows.flatMap(r => Object.keys(r).filter(k => k.startsWith('c_')).sort((a, b) => r[b] - r[a]).slice(0, 5)))]
      .sort((a, b) => rows.reduce((s, r) => s + (r[b] || 0), 0) - rows.reduce((s, r) => s + (r[a] || 0), 0));
    SECT.push([L ? 'Tikroji sudėtis pro fondus (Morningstar)' : 'True exposure through funds (Morningstar)', ['lt_eq', 'lt_top10', 'lt_us', 'lt_em', 'lt_tech', 'lt_fin', 'lt_hc', 'lt_ind', 'lt_dur', 'lt_cq', 'lt_hy']],
      [L ? 'Didžiausios bendrovės pro fondus, % portfelio' : 'Largest companies through funds, % of portfolio', comp]);
  }
  const LTL = L ? { lt_eq: 'Akcijos pro fondus', lt_top10: '10 didžiausių bendrovių', lt_us: 'JAV, % akcijų', lt_em: 'Besivyst. rinkos, % akcijų', lt_tech: 'Technologijos, % akcijų', lt_fin: 'Finansai, % akcijų',
      lt_hc: 'Sveikatos apsauga, % akcijų', lt_ind: 'Pramonė, % akcijų', lt_dur: 'Visų obligacijų trukmė', lt_cq: 'Oblig. fondų kredito kokybė (1 = AAA, 4 = BBB)', lt_hy: 'Žemiau BBB, % oblig. fondų' }
    : { lt_eq: 'Equities through funds', lt_top10: 'Top-10 companies', lt_us: 'US, % of equities', lt_em: 'Emerging, % of equities', lt_tech: 'Technology, % of equities', lt_fin: 'Financials, % of equities',
      lt_hc: 'Healthcare, % of equities', lt_ind: 'Industrials, % of equities', lt_dur: 'All bonds’ duration', lt_cq: 'Bond funds’ credit quality (1 = AAA, 4 = BBB)', lt_hy: 'Below BBB, % of bond funds' };
  Object.assign(DESC, L ? { lt_eq: 'Akcijos ETF ir fondų viduje + tiesiogiai turimos', lt_top10: '10 didžiausių bendrovių suma per visus ETF ir tiesiogiai', lt_dur: 'Tiesioginių obligacijų ir obligacijų fondų svertinė trukmė, metai', lt_cq: 'Obligacijų fondų vidutinė kredito kokybė: 1 = AAA, 2 = AA, 3 = A, 4 = BBB, 5 = BB', lt_hy: 'Obligacijų fondų, kurių vidutinis reitingas žemesnis nei BBB, dalis' }
    : { lt_eq: 'Equities inside ETFs and funds + held directly', lt_top10: 'Sum of the 10 largest companies through all ETFs and directly', lt_dur: 'Weighted duration of direct bonds and bond funds, years', lt_cq: 'Bond funds’ average credit quality: 1 = AAA, 2 = AA, 3 = A, 4 = BBB, 5 = BB', lt_hy: 'Share of bond funds with average rating below BBB' });
  RX_KEYS.forEach(k => { LTL['x_' + k] = RXL()[k]; });
  Object.assign(DESC, L ? { x_na: 'JAV ir Kanados akcijos, įskaitant pasaulio fondų viduje', x_em: 'Besivystančių rinkų akcijos (pagal MSCI, su Taivanu ir P. Korėja), įskaitant pasaulio fondų viduje', x_oth: 'Australija, N. Zelandija, Honkongas, Singapūras ir kt.' }
    : { x_na: 'US and Canadian equities, incl. inside global funds', x_em: 'Emerging-market equities (MSCI definition, incl. Taiwan and South Korea), incl. inside global funds', x_oth: 'Australia, New Zealand, Hong Kong, Singapore etc.' });
  const lab = k => k.startsWith('c_') ? k.slice(2) : LTL[k] ? LTL[k] : k.startsWith('r_') ? T().reg[k.slice(2)] : T()[(PG_COLS.find(c => c[0] === k) || [])[1]] || k;
  const unit = k => k === 'md' || k === 'lt_dur' ? (L ? ' m.' : ' y') : '';
  const fmtV = (k, v) => num(v, k === 'ter' || k === 'ytm' || k.startsWith('c_') ? 2 : 1) + (k === 'ter' || k === 'ytm' ? pctSfx() : '');
  const lowBest = k => k === 'ter' || k === 'lt_cq';            // mažesnis – geriau (pigiau)
  const rowHTML = k => {
    const vs = rows.map(r => r[k]), ok = vs.filter(v => v != null), hi = ok.length ? Math.max(...ok) : 0, lo = ok.length ? Math.min(...ok) : 0;
    if (!ok.length || hi === 0 && k !== 'ter') return '';
    const best = lowBest(k) ? lo : hi;
    return `<tr><th class="l pgk" title="${esc(DESC[k] || lab(k))}"><span class="pgkw">${ico(k)}<span>${esc(lab(k))}${unit(k) && !/%/.test(lab(k)) ? `<small>${unit(k).trim()}</small>` : ''}</span></span></th>` + vs.map(v => {
      if (v == null || (!v && (k === 'ytm' || k === 'md'))) return '<td class="pgz">–</td>';
      if (!v) return '<td class="pgz">0</td>';
      const w = Math.round(v / (hi || 1) * 100);
      return `<td class="${v === best && ok.length > 2 && hi !== lo ? 'pgb' : ''}"><span class="pgbar" style="width:${w}%"></span><span class="pgv">${fmtV(k, v)}</span></td>`;
    }).join('') + '</tr>';
  };
  const tb = document.getElementById('pgTable');
  tb.classList.add('pgT');
  tb.innerHTML = `<thead><tr><th class="l"></th>${rows.map(r => `<th class="pgf" data-c="${r.f.c}" title="${L ? 'Atidaryti fondo portfelį' : 'Open the fund portfolio'}">${sw(r.f.p)}${esc(ST.pg === 'III' ? fundNameP(r.f) : r.f.p)}</th>`).join('')}</tr></thead><tbody>`
    + SECT.map(([h, ks]) => { const body = ks.map(rowHTML).join(''); return body ? `<tr class="pgs"><td colspan="${rows.length + 1}">${esc(h)}</td></tr>${body}` : ''; }).join('') + '</tbody>';
  tb.querySelectorAll('thead th[data-c]').forEach(th => th.addEventListener('click', () => {
    ST.fund = th.dataset.c; ST.fq = qi; ST.ft = 'all'; ST.pos = null; fcLimit = 40; save(); renderFund();
    openPane('fcTitle');
  }));
  document.getElementById('pgNote').textContent = T().pgNote;
  const xb = document.getElementById('pgXls'); xb.textContent = '⤓ ' + (lang === 'lt' ? 'Excel su formulėmis' : 'Excel with formulas'); xb.onclick = () => pgXls().catch(err => alert('Excel: ' + err));
  renderSlice(funds, qi);
}

/* ---------- grupės palyginimo Excel su formulėmis (auditas #53) ----------
   „Pozicijos“ – kiekviena fondo pozicija ketvirčio pabaigoje su požymiais ir dalimi = vertė ÷ fondo suma (SUMIFS);
   „Palyginimas“ – 4 lentelės stulpeliai kaip SUMIFS iš pozicijų (tos pačios taisyklės kaip lookThrough). */
function pfLoadXlsx() { return new Promise((ok, no) => { if (window.XLSX) return ok(); const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'; s.onload = ok; s.onerror = no; document.head.append(s); }); }
function pgBook(only, qOnly) {
  const L = lang === 'lt', t = T(), qi = qOnly ?? ST.pgq, P = '0.00%', N2 = '0.00';
  const funds = only || FUNDS.filter(f => f.q[qi] && (ST.pg === 'III' ? f.pl === 'III' : f.pl === 'II' && f.g === ST.pg)).sort((a, b) => a.p.localeCompare(b.p) || a.n.localeCompare(b.n));
  const SH = L ? ['Palyginimas', 'Pozicijos', 'Metodika'] : ['Comparison', 'Holdings', 'Methodology'], Q = `'${SH[1]}'`;
  const pos = [L ? ['Fondo kodas', 'Pozicija', 'ISIN', 'Rūšis', 'Grupė', 'Akcijų regionas', 'Vertė, €', 'Dalis', 'Indeksinis', 'TER, %', 'TER svoris', 'TER × dalis', 'SFDR 8/9', 'Auksas', 'EM', 'Obligacija', 'YTM, %', 'YTM svoris', 'YTM × dalis', 'Trukmė', 'Trukmės svoris', 'Trukmė × dalis', ...RX_KEYS.map(k => 'Ekspozicija: ' + RXL()[k]), 'Regionų išskaidymo šaltinis']
    : ['Fund code', 'Holding', 'ISIN', 'Type', 'Group', 'Equity region', 'Value, €', 'Share', 'Index', 'TER, %', 'TER weight', 'TER × share', 'SFDR 8/9', 'Gold', 'EM', 'Bond', 'YTM, %', 'YTM weight', 'YTM × share', 'Duration', 'Duration weight', 'Duration × share', ...RX_KEYS.map(k => 'Exposure: ' + RXL()[k]), 'Region split source']];
  funds.forEach(f => { const tot = f.tot[qi];
    f.q[qi].forEach((x, si) => { const sx = S[si], b = bucket(sx), n = pos.length + 1, w = x.v / tot, a = sx.t === 'f' ? sx.a : null, m = sx.t === 'b' ? bondAt(si, qi) : null;
      const reg = b === 'eq' ? regionOf(sx) : '', em = (b === 'eq' && reg === 'em') || (a && a.em === 'only' && b !== 'eq') ? 1 : 0;
      pos.push([f.c, posLabel(sx), sx.isin || '', typeLabel(sx), b, reg, { t: 'n', v: x.v, z: '#,##0' }, { t: 'n', f: `G${n}/SUMIFS($G:$G,$A:$A,A${n})`, v: w, z: '0.0000%' },
        a && a.ap === 'index' ? 1 : 0, a && a.ter != null ? a.ter : '', { t: 'n', f: `IF(J${n}="",0,H${n})`, v: a && a.ter != null ? w : 0, z: '0.0000' }, { t: 'n', f: `IF(J${n}="",0,H${n}*J${n})`, v: a && a.ter != null ? w * a.ter : 0, z: '0.000000' },
        a && (a.sfdr === '8' || a.sfdr === '9') ? 1 : 0, a && a.th === 'gold' ? 1 : 0, em, sx.t === 'b' ? 1 : 0,
        m && m.y != null ? m.y : '', { t: 'n', f: `IF(Q${n}="",0,H${n})`, v: m && m.y != null ? w : 0, z: '0.0000' }, { t: 'n', f: `IF(Q${n}="",0,H${n}*Q${n})`, v: m && m.y != null ? w * m.y : 0, z: '0.000000' },
        m ? m.md : '', { t: 'n', f: `IF(T${n}="",0,H${n})`, v: m ? w : 0, z: '0.0000' }, { t: 'n', f: `IF(T${n}="",0,H${n}*T${n})`, v: m ? w * m.md : 0, z: '0.000000' },
        ...(b === 'eq' ? (x => [...RX_KEYS.map(k => { const c = +(x.k[k] || 0).toFixed(4); return c ? { t: 'n', f: c === 1 ? `H${n}` : `H${n}*${c}`, v: w * c, z: '0.0000%' } : 0; }), x.src === 'ms' ? 'Morningstar' : x.src === 'idx' ? (L ? 'MSCI indekso svoriai' : 'MSCI index weights') : ''])(rxSplit(sx, reg, qi)) : [...RX_KEYS.map(() => 0), ''])]); }); });
  const R = c => `${Q}!$${c}:$${c}`, regs = PG_REG.filter(k => funds.some(f => (peerRow(f, qi)['r_' + k] || 0) > 0.05));
  const cmp = [[L ? 'Fondo kodas' : 'Fund code', t.thFund, t.thEq, t.thBd, t.thAlt, t.thCash, t.thIdx, t.thTer + ', %', t.thGold, t.thSfdr, t.thEm, t.thYtm + ', %', t.thDur, ...regs.map(k => t.reg[k]), ...RX_KEYS.map(k => (L ? 'Ekspozicija: ' : 'Exposure: ') + RXL()[k])]];
  funds.forEach(f => { const r = peerRow(f, qi), n = cmp.length + 1, c = `${R('A')},$A${n}`, sh = (crit, v) => ({ t: 'n', f: `SUMIFS(${R('H')},${c}${crit})`, v: v / 100, z: P });
    cmp.push([f.c, fundName(f), sh(`,${R('E')},"eq"`, r.eq), sh(`,${R('E')},"bd"`, r.bd), sh(`,${R('E')},"alt"`, r.alt), sh(`,${R('E')},"cash"`, r.cash), sh(`,${R('I')},1`, r.idx),
      r.ter == null ? '' : { t: 'n', f: `SUMIFS(${R('L')},${c})/SUMIFS(${R('K')},${c})`, v: r.ter, z: N2 }, sh(`,${R('N')},1`, r.gold), sh(`,${R('M')},1`, r.sfdr), sh(`,${R('O')},1`, r.em),
      r.ytm == null ? '' : { t: 'n', f: `SUMIFS(${R('S')},${c})/SUMIFS(${R('R')},${c})`, v: r.ytm, z: N2 }, r.md == null ? '' : { t: 'n', f: `SUMIFS(${R('V')},${c})/SUMIFS(${R('U')},${c})`, v: r.md, z: N2 },
      ...regs.map(k => sh(`,${R('E')},"eq",${R('F')},"${k}"`, r['r_' + k])), ...RX_KEYS.map((k, i) => ({ t: 'n', f: `SUMIFS(${R(['W', 'X', 'Y', 'Z', 'AA', 'AB'][i])},${c})`, v: r['x_' + k] / 100, z: P }))]); });
  const meth = L ? [['Metodika ir šaltiniai'], [], ['Ketvirtis', ''], ['Grupė', only ? 'pasirinkti fondai' : ST.pg], ['Šaltinis', 'Lietuvos banko ketvirtinės pensijų fondų investicijų ataskaitos; fondų ir ETF požymiai – fondų dokumentai; obligacijų YTM ir trukmė – ESMA FIRDS sąlygos ir ataskaitos kaina.'], [],
    ['Dalis', 'Pozicijos vertė ÷ visų fondo pozicijų suma (SUMIFS).'], ['Grupės', 'eq – akcijos ir akcijų fondai; bd – obligacijos ir obligacijų fondai; cash – pinigai, indėliai, pinigų rinkos fondai; alt – privataus kapitalo, NT ir kt.; der – išvestinės; oth – kita.'],
    ['TER, YTM, trukmė', 'Svertinis vidurkis tik tarp pozicijų, kurioms reikšmė žinoma: Σ(dalis × reikšmė) ÷ Σ dalis. YTM ir trukmė rodomi, kai obligacijų > 0,5 %.'], ['Regionai', 'Tik akcijos ir akcijų fondai; tiesioginės akcijos – pagal emitento šalį, fondai – pagal aprašytą regioną.'],
    ['Ekspozicija', 'Tikroji akcijų regionų ekspozicija: kaip „Regionai“, bet pasaulio (MSCI World, ACWI), „kita“ ir neaprašyti akcijų fondai išskaidyti pagal jų sudėtį (Morningstar, lape „Pozicijos“ – dalis × regiono koeficientas); be Morningstar profilio – apytiksliai MSCI svoriai (ACWI: JAV ir Kanada 67 %, Europa 15 %, Japonija 5 %, EM 10,5 %, kita 2,5 %; World: 75 / 16,5 / 5,5 / 0 / 3 %). Morningstar „išsivysčiusi Azija“ pasaulio su EM fonduose → EM (Taivanas, P. Korėja).']]
    : [['Methodology and sources'], [], ['Quarter', ''], ['Group', only ? 'selected funds' : ST.pg], ['Source', 'Bank of Lithuania quarterly pension fund investment reports; fund and ETF attributes – fund documents; bond YTM and duration – ESMA FIRDS terms and the reported price.'], [],
    ['Share', 'Holding value ÷ sum of all the fund’s holdings (SUMIFS).'], ['Groups', 'eq – equities and equity funds; bd – bonds and bond funds; cash – cash, deposits, money market funds; alt – private equity, real estate etc.; der – derivatives; oth – other.'],
    ['TER, YTM, duration', 'Weighted average only over holdings where the value is known: Σ(share × value) ÷ Σ share. YTM and duration shown when bonds > 0.5 %.'], ['Regions', 'Equities and equity funds only; direct shares by issuer country, funds by their described region.'],
    ['Exposure', 'Actual equity exposure by region: like “Regions”, but global (MSCI World, ACWI), “other” and undescribed equity funds are split by their holdings (Morningstar; on “Holdings”: share × region coefficient); without a Morningstar profile – approximate MSCI weights (ACWI: US and Canada 67 %, Europe 15 %, Japan 5 %, EM 10.5 %, other 2.5 %; World: 75 / 16.5 / 5.5 / 0 / 3 %). Morningstar “Asia developed” in global funds that include EM → EM (Taiwan, South Korea).']];
  meth[2][1] = PF.quarters[qi];
  const wb = XLSX.utils.book_new(), add = (rows, name, cols) => { const ws = XLSX.utils.aoa_to_sheet(rows); if (cols) ws['!cols'] = cols; XLSX.utils.book_append_sheet(wb, ws, name); };
  add(cmp, SH[0], [{ wch: 12 }, { wch: 30 }, ...Array(cmp[0].length - 2).fill({ wch: 13 })]); add(pos, SH[1], [{ wch: 12 }, { wch: 46 }, { wch: 14 }, { wch: 18 }]); add(meth, SH[2], [{ wch: 18 }, { wch: 110 }]);
  return wb;
}
async function pgXls() { await pfLoadXlsx(); XLSX.writeFile(pgBook(), `${lang === 'lt' ? 'Portfeliu_palyginimas' : 'Portfolio_comparison'}_${ST.pg}_${PF.quarters[ST.pgq]}.xlsx`); }

/* ---------- Excel su skaičiavimais (auditui) visoms portfelių lentelėms ----------
   Bendras principas: lapas „Pozicijos“ – Lietuvos banko ataskaitų pozicijos (mėlyni duomenys: vienetai, vertė €) su požymiais;
   „Fondų sumos“ – visų fondo pozicijų suma ketvirtyje (kai pozicijų lape ne visos pozicijos); „Rezultatas“ – SUMIFS formulės. */
const PXL = () => { const L = lang === 'lt'; return { L, SP: L ? 'Pozicijos' : 'Holdings', ST: L ? 'Fondų sumos' : 'Fund totals', SR: L ? 'Rezultatas' : 'Result', SM: L ? 'Metodika' : 'Methodology' }; };
/* pozicijų lapas: A ketvirtis, B valdytojas, C pakopa, D fondo kodas, E fondas, F pozicijos ID, G pozicija, H ISIN, I rūšis, J grupė, K obligacija ≤ 1 m., L alternatyvi, M vienetai, N vertė € */
function posSheet(funds, qis, keep) {          // + O akcijų regionas
  const L = lang === 'lt', rows = [L ? ['Ketvirtis', 'Valdytojas', 'Pakopa', 'Fondo kodas', 'Fondas', 'Pozicijos ID', 'Pozicija', 'ISIN', 'Rūšis', 'Grupė (eq/bd/cash/alt/der/oth)', 'Obligacija iki 1 m. (1 – taip)', 'Alternatyvi (1 – taip)', 'Vienetai', 'Vertė, €', 'Akcijų regionas']
    : ['Quarter', 'Manager', 'Pillar', 'Fund code', 'Fund', 'Holding ID', 'Holding', 'ISIN', 'Type', 'Group (eq/bd/cash/alt/der/oth)', 'Bond up to 1 y (1 – yes)', 'Alternative (1 – yes)', 'Units', 'Value, €', 'Equity region']];
  funds.forEach(f => qis.forEach(qi => { if (!f.q[qi]) return; f.q[qi].forEach((x, si) => { const sx = S[si]; if (keep && !keep(sx, si, x, f, qi)) return; const m = sx.t === 'b' ? bondAt(si, qi) : null;
    rows.push([Q[qi], f.p, f.pl, f.c, fundName(f), si, posLabel(sx), sx.isin || '', typeLabel(sx), bucket(sx), m && m.yrs <= 1 ? 1 : 0, sx.alt ? 1 : 0, x.u == null ? null : { t: 'n', v: x.u, z: '#,##0.##' }, { t: 'n', v: x.v, z: '#,##0' }, bucket(sx) === 'eq' ? regionOf(sx) : '']); }); }));
  return rows;
}
function totSheet(funds, qis) {
  const L = lang === 'lt', rows = [L ? ['Ketvirtis', 'Valdytojas', 'Pakopa', 'Fondo kodas', 'Fondas', 'Visų pozicijų suma, €'] : ['Quarter', 'Manager', 'Pillar', 'Fund code', 'Fund', 'Sum of all holdings, €']];
  funds.forEach(f => qis.forEach(qi => { if (f.q[qi]) rows.push([Q[qi], f.p, f.pl, f.c, fundName(f), { t: 'n', v: f.tot[qi], z: '#,##0' }]); }));
  return rows;
}
function pxBook(o) {          // o: { res, resW, sheets: [[pavadinimas, eilutės, plotis]], meth: [[k, v]] }
  const X = PXL(), wb = XLSX_SHIM.utils.book_new(), add = (rows, name, w) => { const ws = XLSX_SHIM.utils.aoa_to_sheet(rows); if (w) ws['!cols'] = w; XLSX_SHIM.utils.book_append_sheet(wb, ws, name); };
  add(o.res, X.SR, o.resW); (o.sheets || []).forEach(([n, r, w]) => add(r, n, w));
  add([[X.L ? 'Metodika ir šaltiniai' : 'Methodology and sources'], [X.L ? 'Šaltinis' : 'Source', X.L ? 'Lietuvos banko ketvirtinės pensijų fondų investicijų ataskaitos (kiekviena pozicija: vienetai ir vertė ketvirčio pabaigoje); pozicijų požymiai – fondų dokumentai, obligacijų išpirkimo datos – ESMA FIRDS.' : 'Bank of Lithuania quarterly pension fund investment reports (each holding: units and value at quarter end); attributes – fund documents, bond maturities – ESMA FIRDS.'],
    [X.L ? 'Kaip patikrinti' : 'How to check', X.L ? `Kiekvienas „${X.SR}“ skaičius – formulė (SUMIFS) iš lapo „${X.SP}“ ar „${X.ST}“; pozicijas galima palyginti su LB ataskaita pagal fondo kodą ir ketvirtį.` : `Every “${X.SR}” figure is a formula (SUMIFS) over “${X.SP}” or “${X.ST}”; holdings can be compared with the BoL report by fund code and quarter.`], ...(o.meth || [])], X.SM, [{ wch: 18 }, { wch: 110 }]);
  return { sheets: XLSX_SHIM.toXL(wb), own: true };
}
const PW = [{ wch: 10 }, { wch: 10 }, { wch: 6 }, { wch: 12 }, { wch: 34 }, { wch: 8 }, { wch: 44 }, { wch: 14 }, { wch: 18 }, { wch: 8 }, { wch: 8 }, { wch: 8 }, { wch: 14 }, { wch: 14 }];
const xs = v => `"${String(v).replace(/"/g, '""')}"`;
/* „Kas pasikeitė“ (ovChg): valdytojo turto struktūra = klasės vertė ÷ visų pozicijų vertė (visi pakopos fondai, svertinė pagal turtą) */
XLB.set('ovChg', async () => {
  const X = PXL(), o = OT(), q1 = OV.q, q0 = q1 - 1, RF = inReform(q1) || inReform(q0), KS = RF ? ['eq', 'eqX', 'liq', 'bd', 'alt', 'cash'] : ['eq', 'bd', 'alt', 'cash'];
  const funds = FUNDS.filter(f => f.pl === OV.pl), P = `'${X.SP}'`, R = c => `${P}!$${c}:$${c}`;
  const tot = (m, q) => `SUMIFS(${R('N')},${R('B')},${xs(m)},${R('A')},${xs(Q[q])},${R('C')},${xs(OV.pl)})`;
  const cls = (m, q, crit) => `SUMIFS(${R('N')},${R('B')},${xs(m)},${R('A')},${xs(Q[q])},${R('C')},${xs(OV.pl)},${crit})`;
  const fx = (k, m, q) => k === 'liq' ? `(${cls(m, q, `${R('J')},"cash"`)}+${cls(m, q, `${R('K')},1`)})/${tot(m, q)}` : k === 'eqX' ? `${fx('eq', m, q)}/(1-${fx('liq', m, q)})` : `${cls(m, q, `${R('J')},"${k}"`)}/${tot(m, q)}`;
  const lab = { eq: o.thEq, eqX: o.thEqX, liq: o.thLiq, bd: o.thBd, alt: o.thAlt, cash: o.thCash };
  const hdr = [o.thM]; KS.forEach(k => hdr.push(`${lab[k]}, ${qLabel(q0)}`, `${lab[k]}, ${qLabel(q1)}`, `${lab[k]}: Δ, p. p.`)); hdr.push(o.thBuy, o.thSell, o.thNew);
  const res = [[o.chgH(qLabel(q0), qLabel(q1))], [X.L ? `${OV.pl} pakopa; dalys – % visų valdytojo pakopos fondų pozicijų vertės (svertinė pagal fondų turtą).` : `Pillar ${OV.pl}; shares – % of the value of all the manager’s pillar funds’ holdings (asset-weighted).`], hdr];
  MGRS.forEach(m => { const a = mgrMix(m, q0), b = mgrMix(m, q1); if (!b) return; const r = res.length + 1, row = [m], tr = mgrTrades(m, q1);
    KS.forEach((k, j) => { const c0 = xlCol(1 + j * 3), c1 = xlCol(2 + j * 3), va = a && a[k] != null ? a[k] / 100 : null, vb = b[k] != null ? b[k] / 100 : null;
      row.push(a ? xlF(fx(k, m, q0), va, '0.0%') : null, xlF(fx(k, m, q1), vb, '0.0%'), a ? xlF(`(${c1}${r}-${c0}${r})*100`, va != null && vb != null ? (vb - va) * 100 : null, '0.0') : null); });
    row.push(tr.buy.map(x => `${posLabel(x.s)} (${eur(x.trade)})`).join('; '), tr.sell.map(x => `${posLabel(x.s)} (${eur(x.trade)})`).join('; '), `${tr.nNew} / ${tr.nExit}`); res.push(row); });
  return pxBook({ res, resW: [{ wch: 12 }, ...Array(KS.length * 3).fill({ wch: 11 }), { wch: 50 }, { wch: 50 }, { wch: 10 }], sheets: [[X.SP, posSheet(funds, [q0, q1]), PW]],
    meth: [[X.L ? 'Dalys' : 'Shares', X.L ? 'SUMIFS(vertė; valdytojas, ketvirtis, pakopa, grupė) ÷ SUMIFS(vertė; valdytojas, ketvirtis, pakopa). Grupės: eq – akcijos ir akcijų fondai, bd – obligacijos ir jų fondai, cash – pinigai, indėliai, pinigų rinkos fondai, alt – alternatyvios.' : 'SUMIFS(value; manager, quarter, pillar, group) ÷ SUMIFS(value; manager, quarter, pillar). Groups: eq – equities and equity funds, bd – bonds and bond funds, cash – cash, deposits, money market funds, alt – alternatives.'],
      ...(RF ? [[X.L ? 'Išmokų rezervas' : 'Payout reserve', X.L ? 'Pinigai (cash) + obligacijos, išperkamos per ≤ 1 m. (K = 1); akcijos be rezervo = akcijų dalis ÷ (1 − rezervas).' : 'Cash + bonds maturing within ≤ 1 y (K = 1); equity ex reserve = equity share ÷ (1 − reserve).']] : []),
      [X.L ? 'Pirkimai / pardavimai' : 'Buys / sells', X.L ? 'Įvertis: vienetų pokytis × ketvirčio pabaigos kaina (reikšmės; kiekvieną sandorį galima patikrinti lapo „Pozicijos“ vienetais).' : 'Estimate: change in units × quarter-end price (values; each trade can be checked with the units in “Holdings”).']] });
});
/* „Pirkimai ir pardavimai“ (tcTable): vienetai ir vertės abiem ketvirčiais → sandoris = vienetų pokytis × kaina; dalis = vertė ÷ turtas */
XLB.set('tcTable', async () => {
  const X = PXL(), t = T(), q1 = ST.q, q0 = q1 - 1, rows = changes().slice(0, 1000), byFund = ST.lv === 'fund';
  const funds = FUNDS.filter(f => (ST.pl === 'all' || f.pl === ST.pl) && (ST.mgr === 'all' || f.p === ST.mgr) && (f.q[q0] || f.q[q1])), need = new Set(rows.map(r => r.P.si));
  const P = `'${X.SP}'`, TT = `'${X.ST}'`, kc = byFund ? 'D' : 'B', R = (sh, c) => `${sh}!$${c}:$${c}`;
  const flt = `${R(P, 'C')},${ST.pl === 'all' ? '"<>"' : xs(ST.pl)}`, fltT = `${R(TT, 'C')},${ST.pl === 'all' ? '"<>"' : xs(ST.pl)}`;
  const hdr = [t.thMgr, byFund ? t.thFund : '', X.L ? 'Raktas (valdytojas / fondo kodas)' : 'Key (manager / fund code)', X.L ? 'Pozicijos ID' : 'Holding ID', t.thPos, 'ISIN', t.thAct,
    `${X.L ? 'Vienetai' : 'Units'}, ${qLabel(q0)}`, `${X.L ? 'Vienetai' : 'Units'}, ${qLabel(q1)}`, `${X.L ? 'Vertė' : 'Value'}, ${qLabel(q0)}`, `${X.L ? 'Vertė' : 'Value'}, ${qLabel(q1)}`, X.L ? 'Kaina (vertė ÷ vienetai)' : 'Price (value ÷ units)', t.thTrade,
    `${X.L ? 'Turtas' : 'Assets'}, ${qLabel(q0)}`, `${X.L ? 'Turtas' : 'Assets'}, ${qLabel(q1)}`, t.thW0, t.thW1, t.thDw];
  const res = [[document.getElementById('tcTitle').textContent], [`${qLabel(q0)} → ${qLabel(q1)}`], hdr];
  rows.forEach(x => { const r = res.length + 1, key = byFund ? x.U.fund.c : x.U.mgr, su = (c, q) => `SUMIFS(${R(P, c)},${R(P, kc)},$C${r},${R(P, 'F')},$D${r},${R(P, 'A')},${xs(Q[q])},${flt})`;
    const tt = q => `SUMIFS(${R(TT, 'F')},${R(TT, kc)},$C${r},${R(TT, 'A')},${xs(Q[q])},${fltT})`, [u0, u1] = x.P.u, [v0, v1] = x.P.v, price = u1 ? v1 / u1 : v0 / u0;
    res.push([x.U.mgr, byFund ? fundName(x.U.fund) : '', key, x.P.si, posLabel(x.s), x.s.isin || '', t.acts[x.act] || x.act, xlF(su('M', q0), u0, '#,##0.##'), xlF(su('M', q1), u1, '#,##0.##'), xlF(su('N', q0), v0, '#,##0'), xlF(su('N', q1), v1, '#,##0'),
      xlF(`IF(I${r}<>0,K${r}/I${r},J${r}/H${r})`, price, '#,##0.0000'), xlF(`(I${r}-H${r})*L${r}`, x.trade, '#,##0'), xlF(tt(q0), x.U.tot0, '#,##0'), xlF(tt(q1), x.U.tot1, '#,##0'),
      xlF(`IF(N${r}=0,0,J${r}/N${r})`, x.w0 / 100, '0.00%'), xlF(`IF(O${r}=0,0,K${r}/O${r})`, x.w1 / 100, '0.00%'), xlF(`(Q${r}-P${r})*100`, x.dw, '0.00')]); });
  return pxBook({ res, resW: [{ wch: 10 }, { wch: 28 }, { wch: 12 }, { wch: 8 }, { wch: 44 }, { wch: 14 }, { wch: 12 }, ...Array(11).fill({ wch: 13 })],
    sheets: [[X.SP, posSheet(funds, [q0, q1], (sx, si, x) => need.has(si) && x.u != null), PW], [X.ST, totSheet(funds, [q0, q1]), [{ wch: 10 }, { wch: 10 }, { wch: 6 }, { wch: 12 }, { wch: 34 }, { wch: 16 }]]],
    meth: [[X.L ? 'Sandoris' : 'Trade', X.L ? 'Vienetų pokytis × kaina; kaina – pabaigos vertė ÷ vienetai (jei pozicija parduota – pradžios). Tai įvertis: tikros sandorių kainos ataskaitose neskelbiamos.' : 'Change in units × price; price – end value ÷ units (start if sold out). An estimate: actual trade prices are not reported.'],
      [X.L ? 'Dalis' : 'Weight', X.L ? `Pozicijos vertė ÷ valdytojo (ar fondo) visų pozicijų suma („${X.ST}“). Lentelėje – pirmos 1000 eilučių pagal pasirinktą rūšiavimą; < 0,5 % vienetų pokytis laikomas nepasikeitusiu.` : `Holding value ÷ the manager’s (or fund’s) sum of all holdings (“${X.ST}”). First 1000 rows by the chosen sort; a change of < 0.5 % in units is treated as unchanged.`]] });
});
/* „Alternatyvios“ (altTable): alternatyvų dalis = alternatyvių pozicijų vertė ÷ visų pozicijų suma */
XLB.set('altTable', async () => {
  const X = PXL(), t = T(), pl = ST.apl || 'II', q1 = Math.min(NQ - 1, Math.max(1, ST.aq1 ?? NQ - 1)), q0 = Math.min(ST.aq0 ?? NQ - 3, q1 - 1);
  const cols = []; for (let i = Math.max(0, q1 - 7); i <= q1; i++) cols.push(i); if (!cols.includes(q0)) cols.unshift(q0);
  const live = FUNDS.filter(f => f.pl === pl && f.q[q1]), funds = live.filter(f => cols.some(i => altShare(f, i) > 0));
  const order = g => g === 'turto' ? '0' : g; funds.sort((a, b) => order(a.g).localeCompare(order(b.g)) || a.p.localeCompare(b.p) || a.n.localeCompare(b.n));
  const P = `'${X.SP}'`, TT = `'${X.ST}'`, R = (sh, c) => `${sh}!$${c}:$${c}`, av = q => `SUMIFS(${R(P, 'N')},${R(P, 'D')},$B{r},${R(P, 'A')},${xs(Q[q])})`, tv = q => `SUMIFS(${R(TT, 'F')},${R(TT, 'D')},$B{r},${R(TT, 'A')},${xs(Q[q])})`;
  const nc = cols.length, cA = xlCol(2 + nc), cB = xlCol(3 + nc), cC = xlCol(4 + nc), cD = xlCol(5 + nc);
  const hdr = [t.thFund, X.L ? 'Fondo kodas' : 'Fund code', ...cols.map(i => `${X.L ? 'Alt. dalis' : 'Alt. share'}, ${qLabel(i)}`), `${X.L ? 'Alt. vertė' : 'Alt. value'}, ${qLabel(q0)}`, `${X.L ? 'Alt. vertė' : 'Alt. value'}, ${qLabel(q1)}`,
    `${X.L ? 'Turtas' : 'Assets'}, ${qLabel(q0)}`, `${X.L ? 'Turtas' : 'Assets'}, ${qLabel(q1)}`, X.L ? 'Alt. dalies pokytis, p. p.' : 'Alt. share change, pp', X.L ? 'Alt. vertės pokytis' : 'Alt. value change', X.L ? 'Turto pokytis' : 'Assets change', t.thAltMix];
  const res = [[document.getElementById('altTitle').textContent], [`${pl} · ${qLabel(q0)} → ${qLabel(q1)}`], hdr];
  funds.forEach(f => { const r = res.length + 1, F = s => s.replace(/\{r\}/g, r), a0 = altValue(f, q0), a1 = altValue(f, q1), mix = altMix(f, q1), mt = Object.values(mix).reduce((x, y) => x + y, 0);
    res.push([fundName(f), f.c, ...cols.map(i => f.q[i] ? xlF(F(`IF(${tv(i)}=0,0,${av(i)}/${tv(i)})`), altShare(f, i) / 100, '0.00%') : null),
      xlF(F(av(q0)), a0, '#,##0'), xlF(F(av(q1)), a1, '#,##0'), xlF(F(tv(q0)), f.tot[q0], '#,##0'), xlF(F(tv(q1)), f.tot[q1], '#,##0'),
      f.q[q0] ? xlF(`IF(${cD}${r}=0,0,${cB}${r}/${cD}${r})*100-IF(${cC}${r}=0,0,${cA}${r}/${cC}${r})*100`, altShare(f, q1) - altShare(f, q0), '0.00') : null,
      a0 && a1 ? xlF(`${cB}${r}/${cA}${r}-1`, a1 / a0 - 1, '0.00%') : null, f.tot[q0] && f.tot[q1] ? xlF(`${cD}${r}/${cC}${r}-1`, f.tot[q1] / f.tot[q0] - 1, '0.00%') : null,
      Object.entries(mix).sort((x, y) => y[1] - x[1]).map(([k, v]) => `${t.alts[k]} ${num(v / mt * 100, 2)} %`).join(' · ')]); });
  return pxBook({ res, resW: [{ wch: 34 }, { wch: 12 }, ...Array(nc + 7).fill({ wch: 12 }), { wch: 50 }],
    sheets: [[X.SP, posSheet(funds, cols, sx => !!sx.alt), PW], [X.ST, totSheet(funds, cols), [{ wch: 10 }, { wch: 10 }, { wch: 6 }, { wch: 12 }, { wch: 34 }, { wch: 16 }]]],
    meth: [[X.L ? 'Alternatyvų dalis' : 'Alternatives share', X.L ? `SUMIFS(alternatyvių pozicijų vertė; fondas, ketvirtis) ÷ fondo visų pozicijų suma („${X.ST}“). Lape „${X.SP}“ – tik alternatyvios pozicijos (privataus kapitalo, NT, infrastruktūros ir kt. fondai).` : `SUMIFS(value of alternative holdings; fund, quarter) ÷ the fund’s sum of all holdings (“${X.ST}”). “${X.SP}” lists alternative holdings only.`]] });
});
/* „Fondo portfelis“ (fcTable): visos fondo pozicijos šiame ir ankstesniame ketvirtyje → dalis, pokytis */
XLB.set('fcTable', async () => {
  const X = PXL(), t = T(), Lr = renderFund.last; if (!Lr) return null;
  const { f, all, qi } = Lr, q0 = qi - 1, P = `'${X.SP}'`, R = c => `${P}!$${c}:$${c}`;
  const su = (c, q, r) => `SUMIFS(${R(c)},${R('D')},${xs(f.c)},${R('F')},$A${r},${R('A')},${xs(Q[q])})`, tt = q => `SUMIFS(${R('N')},${R('D')},${xs(f.c)},${R('A')},${xs(Q[q])})`;
  const hdr = [X.L ? 'Pozicijos ID' : 'Holding ID', t.thPos, 'ISIN', X.L ? 'Rūšis' : 'Type', `${X.L ? 'Vertė' : 'Value'}, ${qLabel(qi)}`, `${t.thW}, ${qLabel(qi)}`, ...(q0 >= 0 && f.q[q0] ? [`${X.L ? 'Vertė' : 'Value'}, ${qLabel(q0)}`, `${t.thW}, ${qLabel(q0)}`, t.thDw, `${X.L ? 'Vienetai' : 'Units'}, ${qLabel(q0)}`] : []), `${X.L ? 'Vienetai' : 'Units'}, ${qLabel(qi)}`, t.thDq, t.thAct];
  const prev = q0 >= 0 && !!f.q[q0], res = [[`${fundName(f)} · ${qLabel(qi)}`], [`${X.L ? 'Visų pozicijų suma' : 'Sum of all holdings'}: ${eur(f.tot[qi])}`], hdr];
  all.forEach(x => { const r = res.length + 1, c1 = f.q[qi].get(x.si), c0 = prev ? f.q[q0].get(x.si) : null, row = [x.si, posLabel(x.s), x.s.isin || '', typeLabel(x.s), xlF(su('N', qi, r), c1 ? c1.v : 0, '#,##0'), xlF(`E${r}/${tt(qi)}`, x.w / 100, '0.00%')];
    if (prev) row.push(xlF(su('N', q0, r), c0 ? c0.v : 0, '#,##0'), xlF(`G${r}/${tt(q0)}`, c0 ? c0.v / f.tot[q0] : 0, '0.00%'), xlF(`(F${r}-H${r})*100`, x.dw, '0.00'), xlF(su('M', q0, r), c0 && c0.u != null ? c0.u : 0, '#,##0.##'));
    const uc = prev ? 'K' : 'G', u0c = 'J'; row.push(xlF(su('M', qi, r), c1 && c1.u != null ? c1.u : 0, '#,##0.##'), prev ? xlF(`IF(${u0c}${r}=0,"",${uc}${r}/${u0c}${r}-1)`, x.dq == null ? '' : x.dq / 100, '0.00%') : null, x.act ? t.acts[x.act] || x.act : ''); res.push(row); });
  return pxBook({ res, resW: [{ wch: 8 }, { wch: 46 }, { wch: 14 }, { wch: 18 }, ...Array(8).fill({ wch: 13 }), { wch: 12 }], sheets: [[X.SP, posSheet([f], prev ? [q0, qi] : [qi]), PW]],
    meth: [[X.L ? 'Dalis' : 'Weight', X.L ? 'Pozicijos vertė ÷ visų fondo pozicijų suma tą ketvirtį (SUMIFS). Pokytis, p. p. – dalies skirtumas; vienetų pokytis – vienetai ÷ ankstesni vienetai − 1.' : 'Holding value ÷ sum of all the fund’s holdings that quarter (SUMIFS). Change, pp – difference in weight; units change – units ÷ previous units − 1.'],
      [X.L ? 'Filtrai' : 'Filters', X.L ? 'Eksportuojamos visos pozicijos pagal svetainėje pasirinktą rūšį ir regioną (ne tik pirmos rodomos).' : 'All holdings matching the chosen type and region are exported (not only the ones shown).']] });
});
/* pozicijos istorija (phTable): vienetai, vertė ir dalis kiekvieno ketvirčio pabaigoje */
XLB.set('phTable', async () => {
  const X = PXL(), t = T(), f = fundBy[ST.fund], si = ST.pos; if (!f || si == null) return null;
  const qs = []; for (let i = f.last; i >= 0; i--) if (f.q[i] && f.q[i].has(si)) qs.push(i);
  const P = `'${X.SP}'`, R = c => `${P}!$${c}:$${c}`, su = (c, q) => `SUMIFS(${R(c)},${R('D')},${xs(f.c)},${R('F')},${si},${R('A')},${xs(Q[q])})`;
  const res = [[`${fundName(f)} · ${posLabel(S[si])}`], [S[si].isin || ''], [t.thQ, t.thUnits, t.thValue, X.L ? 'Visų pozicijų suma, €' : 'Sum of all holdings, €', t.thW]];
  qs.forEach(i => { const r = res.length + 1, x = f.q[i].get(si);
    res.push([qLabel(i), xlF(su('M', i), x.u ?? 0, '#,##0.##'), xlF(su('N', i), x.v, '#,##0'), xlF(`SUMIFS(${R('N')},${R('D')},${xs(f.c)},${R('A')},${xs(Q[i])})`, f.tot[i], '#,##0'), xlF(`C${r}/D${r}`, x.v / f.tot[i], '0.00%')]); });
  return pxBook({ res, resW: [{ wch: 16 }, { wch: 14 }, { wch: 14 }, { wch: 16 }, { wch: 10 }], sheets: [[X.SP, posSheet([f], qs), PW]],
    meth: [[X.L ? 'Dalis' : 'Weight', X.L ? 'Pozicijos vertė ÷ visų fondo pozicijų suma tą ketvirtį.' : 'Holding value ÷ sum of all the fund’s holdings that quarter.']] });
});
/* „Palyginti fondus“ (ovCmp): tas pats skaičiavimas kaip grupės palyginimo Excel, tik pasirinktiems fondams */
XLB.set('ovCmp', async () => {
  const sel = (OV.sel || []).map(c => fundBy[c]).filter(f => f && f.q[OV.q]); if (sel.length < 2) return null;
  const wb = pgBook(sel, OV.q); return { sheets: XLSX_SHIM.toXL(wb), own: true };
});
/* ---------- 5. valdytojų panašumas (auditas #63) ----------

   Tos pačios amžiaus grupės fondai poromis. Bendros pozicijos = Σ min(dalis A, dalis B) per tuos pačius vertybinius popierius (ISIN);
   panašus profilis = Σ min per turto rūšis ir akcijų regionus (kaip 4 lentelėje) – pagauna ir skirtingus ETF tam pačiam indeksui. */
addStrings({
  smTitle: 'How similar are the managers’ portfolios', smLead: 'Funds of the same age group compared in pairs. 100 % – identical, 0 % – nothing in common. “Same holdings” counts only identical securities; “similar profile” compares asset types and equity regions, so two different ETFs on the same index count as similar.',
  smA: 'Same holdings, %', smB: 'Similar profile, %', smAvg: 'Average with the others', smUniq: (m, v) => v === '0,0' || v === '0.0' ? `Most distinctive: <b>${m}</b> – it has no holdings in common with the other managers.` : `Most distinctive: <b>${m}</b> – on average only ${v} % of its holdings are the same as another manager’s.`,
  smPair: (a, b, v) => `Most similar pair: <b>${a}</b> and <b>${b}</b> (${v} % same holdings).`, smPairP: (a, b, v) => `By profile the closest are <b>${a}</b> and <b>${b}</b> (${v} %).`,
  smNote: 'Portfolio shares at the end of the quarter (Bank of Lithuania reports). Profile = equity by region + bonds, alternatives, cash and other. World equity funds are split into regions with approximate MSCI ACWI / MSCI World weights (North America 67/75 %, Europe 15/16.5 %, Japan 5/5.5 %, Asia-Pacific 2.5/3 %, emerging markets 10.5/0 %).',
}, {
  smTitle: 'Kiek panašūs valdytojų portfeliai', smLead: 'Tos pačios amžiaus grupės fondai lyginami poromis. 100 % – visiškai vienodi, 0 % – nieko bendro. „Bendros pozicijos“ – tik tie patys vertybiniai popieriai; „panašus profilis“ – turto rūšys ir akcijų regionai, todėl du skirtingi ETF tam pačiam indeksui laikomi panašiais.',
  smA: 'Bendros pozicijos, %', smB: 'Panašus profilis, %', smAvg: 'Vidutiniškai su kitais', smUniq: (m, v) => v === '0,0' ? `Unikaliausias: <b>${m}</b> – neturi nė vienos bendros pozicijos su kitais valdytojais.` : `Unikaliausias: <b>${m}</b> – vidutiniškai tik ${v} % jo pozicijų sutampa su kito valdytojo.`,
  smPair: (a, b, v) => `Panašiausia pora: <b>${a}</b> ir <b>${b}</b> (${v} % bendrų pozicijų).`, smPairP: (a, b, v) => `Pagal profilį artimiausi <b>${a}</b> ir <b>${b}</b> (${v} %).`,
  smNote: 'Portfelio dalys ketvirčio pabaigoje (Lietuvos banko ataskaitos). Profilis = akcijos pagal regioną + obligacijos, alternatyvos, pinigai ir kita. Pasaulio akcijų fondai išskaidomi į regionus apytiksliais MSCI ACWI / MSCI World svoriais (Š. Amerika 67/75 %, Europa 15/16,5 %, Japonija 5/5,5 %, Azija ir Ramusis vand. 2,5/3 %, besivystančios rinkos 10,5/0 %).',
});
// pasaulio akcijų fondai išskaidomi į regionus apytiksliais MSCI ACWI / MSCI World svoriais, kad būtų palyginami su tiesiogiai turimomis akcijomis
const SIM_SPLIT = { glob: { na: 0.67, eu: 0.15, jp: 0.05, ap: 0.025, em: 0.105 }, gdm: { na: 0.75, eu: 0.165, jp: 0.055, ap: 0.03 } };
function simVectors(f, qi) {
  const m = f.q[qi], t = f.tot[qi], pos = new Map(), prof = {}, names = new Map();
  m.forEach((x, si) => {
    const w = x.v / t * 100, s = S[si], b = bucket(s);
    pos.set(s.isin || 'i' + si, (pos.get(s.isin || 'i' + si) || 0) + w); names.set(s.isin || 'i' + si, s);
    if (b !== 'eq') { prof['b:' + b] = (prof['b:' + b] || 0) + w; return; }
    const r = regionOf(s), split = SIM_SPLIT[r];
    if (split) Object.entries(split).forEach(([k, x]) => { prof['r:' + k] = (prof['r:' + k] || 0) + w * x; }); else prof['r:' + r] = (prof['r:' + r] || 0) + w;
  });
  return { pos, prof, names };
}
const overlap = (a, b) => { let s = 0; a.forEach((v, k) => { if (b.has(k)) s += Math.min(v, b.get(k)); }); return s; };
const overlapO = (a, b) => Object.keys(a).reduce((s, k) => s + Math.min(a[k], b[k] || 0), 0);
/* „Panašumas“ (smA / smB / smD): dalys iš pozicijų (SUMIFS) → bendros pozicijos ir profilis = Σ min(A, B) (SUMPRODUCT) */
function smBook() {
  const X = PXL(), Ls = renderSim.last; if (!Ls || Ls.fs.length < 2) return null;
  const { fs, V, qi } = Ls, L = X.L, P = `'${X.SP}'`, R = c => `${P}!$${c}:$${c}`, q = xs(Q[qi]), n = fs.length, SW = L ? 'Pozicijų dalys' : 'Holding weights', SPf = L ? 'Profilio dalys' : 'Profile weights';
  const tot = f => `SUMIFS(${R('N')},${R('D')},${xs(f.c)},${R('A')},${q})`;
  const keys = [...new Set(V.flatMap(v => [...v.pos.keys()]))].sort((a, b) => Math.max(...V.map(v => v.pos.get(b) || 0)) - Math.max(...V.map(v => v.pos.get(a) || 0)));
  const wRows = [[L ? 'Raktas (ISIN arba pozicijos ID)' : 'Key (ISIN or holding ID)', L ? 'Pozicija' : 'Holding', ...fs.map(f => f.p)]];
  keys.forEach(k => { const isI = !/^i\d+$/.test(k), crit = isI ? `${R('H')},${xs(k)}` : `${R('F')},${k.slice(1)}`, sx = V.map(v => v.names.get(k)).find(Boolean);
    wRows.push([k, posLabel(sx), ...fs.map((f, i) => xlF(`SUMIFS(${R('N')},${R('D')},${xs(f.c)},${R('A')},${q},${crit})/${tot(f)}`, (V[i].pos.get(k) || 0) / 100, '0.000%'))]); });
  const comps = [...new Set(V.flatMap(v => Object.keys(v.prof)))].sort();
  const pRows = [[L ? 'Dalis' : 'Component', ...fs.map(f => f.p)]];
  comps.forEach(k => pRows.push([k, ...fs.map((f, i) => { const base = `${R('N')},${R('D')},${xs(f.c)},${R('A')},${q}`, kk = k.slice(2);
    const fx = k.startsWith('b:') ? `SUMIFS(${base},${R('J')},${xs(kk)})` : [`SUMIFS(${base},${R('J')},"eq",${R('O')},${xs(kk)})`, ...Object.entries(SIM_SPLIT).filter(([, sp]) => sp[kk]).map(([r, sp]) => `${sp[kk]}*SUMIFS(${base},${R('J')},"eq",${R('O')},${xs(r)})`)].join('+');
    return xlF(`(${fx})/${tot(f)}`, (V[i].prof[k] || 0) / 100, '0.000%'); })]));
  const mat = (sheet, nRows, title) => { const out = [[title], [L ? 'Σ min(A dalis, B dalis) per visas eilutes – SUMPRODUCT.' : 'Σ min(A weight, B weight) over all rows – SUMPRODUCT.'], ['', ...fs.map(f => f.p), L ? 'Vidutiniškai su kitais' : 'Average with the others']];
    fs.forEach((f, i) => { const r = out.length + 1, ci = xlCol(i + 2 + (sheet === SW ? 0 : -1)), row = [f.p];
      fs.forEach((g, j) => { const cj = xlCol(j + 2 + (sheet === SW ? 0 : -1)), A = `'${sheet}'!$${ci}$2:$${ci}$${nRows}`, B = `'${sheet}'!$${cj}$2:$${cj}$${nRows}`;
        const v = i === j ? 1 : (sheet === SW ? overlap(V[i].pos, V[j].pos) : overlapO(V[i].prof, V[j].prof)) / 100;
        row.push(i === j ? { t: 'n', v: 1, z: '0.0%' } : xlF(`SUMPRODUCT((${A}<${B})*${A}+(${A}>=${B})*${B})`, v, '0.0%')); });
      const oth = fs.map((_, j) => j).filter(j => j !== i).map(j => `${xlCol(j + 1)}${r}`);
      row.push(xlF(`AVERAGE(${oth.join(',')})`, row.slice(1).filter((_, j) => j !== i).reduce((s, x) => s + x.v, 0) / (n - 1), '0.0%')); out.push(row); });
    return out; };
  const res = mat(SW, keys.length + 1, `${L ? 'Bendros pozicijos' : 'Same holdings'} · ${qLabel(qi)}`), resB = mat(SPf, comps.length + 1, `${L ? 'Panašus profilis' : 'Similar profile'} · ${qLabel(qi)}`);
  const sheets = [[L ? 'Panašus profilis' : 'Similar profile', resB, [{ wch: 12 }, ...Array(n + 1).fill({ wch: 12 })]], [SW, wRows, [{ wch: 16 }, { wch: 44 }, ...fs.map(() => ({ wch: 11 }))]], [SPf, pRows, [{ wch: 12 }, ...fs.map(() => ({ wch: 11 }))]], [X.SP, posSheet(fs, [qi]), [...PW, { wch: 8 }]]];
  const SMs = renderSim.sel;
  if (SMs && SMs.i != null && SMs.i < n && SMs.j < n) { const a = SMs.i, b = SMs.j, src = SMs.mode === 'pos' ? wRows : pRows, off = SMs.mode === 'pos' ? 2 : 1, sh = SMs.mode === 'pos' ? SW : SPf;
    const pr = [[`${L ? 'Kur sutampa' : 'Where they overlap'}: ${fs[a].p} – ${fs[b].p}`], [L ? 'Nuorodos į dalių lapą; bendra dalis = MIN.' : 'References to the weights sheet; overlap = MIN.'], [L ? 'Eilutė' : 'Row', fs[a].p, fs[b].p, L ? 'Bendra dalis' : 'Overlap']];
    src.slice(1).forEach((row, k) => { const wa = row[off + a].v, wb = row[off + b].v; if (!(wa > 0 && wb > 0)) return; const r = pr.length + 1, rr = k + 2;
      pr.push([row[off - 1], xlF(`'${sh}'!${xlCol(off + a)}${rr}`, wa, '0.00%'), xlF(`'${sh}'!${xlCol(off + b)}${rr}`, wb, '0.00%'), xlF(`MIN(B${r}:C${r})`, Math.min(wa, wb), '0.00%')]); });
    const last = pr.length; pr.push([L ? 'Iš viso' : 'Total', null, null, xlF(`SUM(D4:D${last})`, pr.slice(3).reduce((s, x) => s + x[3].v, 0), '0.00%')]);
    sheets.unshift([L ? 'Pasirinkta pora' : 'Selected pair', pr, [{ wch: 44 }, { wch: 12 }, { wch: 12 }, { wch: 12 }]]); }
  return pxBook({ res, resW: [{ wch: 12 }, ...Array(n + 1).fill({ wch: 12 })], sheets,
    meth: [[L ? 'Bendros pozicijos' : 'Same holdings', L ? 'Kiekvieno vertybinio popieriaus (pagal ISIN) dalis fonde = SUMIFS(vertė) ÷ visų fondo pozicijų suma; poros panašumas = Σ min(dalis A, dalis B).' : 'Each security’s (by ISIN) weight = SUMIFS(value) ÷ the fund’s sum of all holdings; pair similarity = Σ min(weight A, weight B).'],
      [L ? 'Profilis' : 'Profile', (L ? 'Komponentai: b:… – turto grupės (obligacijos, pinigai, alternatyvos…), r:… – akcijos pagal regioną. Pasaulio akcijų fondai (glob, gdm) išskaidomi koeficientais: ' : 'Components: b:… – asset groups (bonds, cash, alternatives…), r:… – equities by region. World equity funds (glob, gdm) are split with coefficients: ') + Object.entries(SIM_SPLIT).map(([k, sp]) => `${k}: ${Object.entries(sp).map(([r, x]) => `${r} ${x}`).join(', ')}`).join('; ')]] });
}
['smA', 'smB', 'smD'].forEach(id => XLB.set(id, async () => smBook()));

function renderSim() {
  const groups = [...new Set(FUNDS.filter(f => f.pl === 'II').map(f => f.g))].sort((a, b) => (a === 'turto' ? '0' : a).localeCompare(b === 'turto' ? '0' : b));
  if (!groups.includes(ST.sg)) ST.sg = groups.includes(ST.pg) ? ST.pg : groups[groups.length - 1];
  if (!(ST.sq >= 0 && ST.sq < NQ)) ST.sq = NQ - 1;
  const gName = g => g === 'turto' ? T().turto : T().born + ' ' + g.replace('-', '–');
  const bar = document.getElementById('smBar');
  bar.innerHTML = field(T().group, `<select id="smG">${groups.map(g => `<option value="${g}"${g === ST.sg ? ' selected' : ''}>${gName(g)}</option>`).join('')}</select>`) + field(T().quarter, quarterSelect('smQ', ST.sq, 0));
  bar.querySelector('#smG').addEventListener('change', e => { ST.sg = e.target.value; save(); renderSim(); });
  bar.querySelector('#smQ').addEventListener('change', e => { ST.sq = +e.target.value; save(); renderSim(); });
  const qi = ST.sq, fs = FUNDS.filter(f => f.pl === 'II' && f.g === ST.sg && f.q[qi] && f.tot[qi]).sort((a, b) => MGRS.indexOf(a.p) - MGRS.indexOf(b.p));
  const V = fs.map(f => simVectors(f, qi)); renderSim.last = { fs, V, qi };
  const A = fs.map((_, i) => fs.map((_, j) => i === j ? 100 : overlap(V[i].pos, V[j].pos)));
  const B = fs.map((_, i) => fs.map((_, j) => i === j ? 100 : overlapO(V[i].prof, V[j].prof)));
  const avg = M => M.map((r, i) => r.filter((_, j) => j !== i).reduce((s, x) => s + x, 0) / Math.max(1, r.length - 1));
  const SM = renderSim.sel || (renderSim.sel = {});
  const mat = (M, col, mode) => { const av = avg(M);
    return `<table class="pft smt" id="${mode === 'pos' ? 'smA' : 'smB'}"><thead><tr><th class="l"></th>${fs.map(f => `<th>${sw(f.p)}${f.p}</th>`).join('')}<th>${T().smAvg}</th></tr></thead><tbody>`
      + M.map((r, i) => `<tr><td class="l">${sw(fs[i].p)}${fs[i].p}</td>${r.map((v, j) => i === j ? '<td class="dg">–</td>' : `<td class="smc${SM.mode === mode && ((SM.i === i && SM.j === j) || (SM.i === j && SM.j === i)) ? ' on' : ''}" data-m="${mode}" data-i="${i}" data-j="${j}" title="${lang === 'lt' ? 'Paspauskite – parodys, kur sutampa' : 'Click to see where they overlap'}" style="background:color-mix(in srgb, ${col} ${Math.round(v * 0.6)}%, transparent)">${num(v, 1)}</td>`).join('')}<td><b>${num(av[i], 1)}</b></td></tr>`).join('') + '</tbody></table>'; };
  let txt = '';
  if (fs.length > 2) {
    const aA = avg(A), u = aA.indexOf(Math.min(...aA)); txt += `<p>${T().smUniq(fs[u].p, num(aA[u], 1))}</p>`;
    const best = M => { let b = [0, 1]; M.forEach((r, i) => r.forEach((v, j) => { if (i < j && v > M[b[0]][b[1]]) b = [i, j]; })); return b; };
    const [i, j] = best(A), [k, l] = best(B);
    if (SM.g !== ST.sg + qi || SM.i == null || SM.i >= fs.length || SM.j >= fs.length) Object.assign(SM, { g: ST.sg + qi, mode: 'pos', i, j });
    txt += `<p>${T().smPair(fs[i].p, fs[j].p, num(A[i][j], 1))} ${T().smPairP(fs[k].p, fs[l].p, num(B[k][l], 1))}</p>`;
  }
  /* kur sutampa (savininkas 2026-10-16): pasirinktos poros bendros pozicijos arba profilio dalys */
  const L = lang === 'lt';
  let det = '';
  if (fs.length > 1 && SM.i != null) {
    const a = SM.i, b = SM.j, fa = fs[a], fb = fs[b];
    if (SM.mode === 'pos') {
      const rows = [...V[a].pos.keys()].filter(k => V[b].pos.has(k)).map(k => ({ s: V[a].names.get(k) || V[b].names.get(k), wa: V[a].pos.get(k), wb: V[b].pos.get(k) }))
        .map(x => ({ ...x, c: Math.min(x.wa, x.wb) })).sort((x, y) => y.c - x.c);
      const tot = rows.reduce((t, x) => t + x.c, 0);
      det = `<h3>${L ? `Kur sutampa ${fa.p} ir ${fb.p}: ${rows.length} bendros pozicijos, bendra dalis ${num(tot, 1)} %` : `Where ${fa.p} and ${fb.p} overlap: ${rows.length} common holdings, overlap ${num(tot, 1)} %`}</h3>`
        + (rows.length ? `<div class="scroll"><table class="pft smd" id="smD"><thead><tr><th class="l">${L ? 'Pozicija' : 'Holding'}</th><th>${sw(fa.p)}${fa.p}, %</th><th>${sw(fb.p)}${fb.p}, %</th><th>${L ? 'Bendra dalis (mažesnė), %' : 'Overlap (smaller), %'}</th></tr></thead><tbody>`
          + rows.slice(0, 30).map(x => `<tr><td class="l">${esc(posLabel(x.s))}</td><td>${num(x.wa, 2)}</td><td>${num(x.wb, 2)}</td><td><b>${num(x.c, 2)}</b></td></tr>`).join('')
          + (rows.length > 30 ? `<tr><td class="l pfsub" colspan="4">${L ? `ir dar ${rows.length - 30} pozicijos` : `and ${rows.length - 30} more`}</td></tr>` : '') + '</tbody></table></div>'
          : `<p class="note">${L ? 'Bendrų pozicijų nėra – fondai investuoja per skirtingus fondus ar ETF, net jei regionai panašūs (žr. „Panašus profilis“).' : 'No common holdings – the funds use different funds or ETFs even if regions are similar (see “Similar profile”).'}</p>`);
    } else {
      const lab = k => k.startsWith('b:') ? ({ bd: L ? 'Obligacijos' : 'Bonds', alt: L ? 'Alternatyvios' : 'Alternatives', cash: L ? 'Pinigai' : 'Cash', der: L ? 'Išvestinės' : 'Derivatives', oth: L ? 'Kita' : 'Other' })[k.slice(2)] || k.slice(2) : (L ? 'Akcijos: ' : 'Equities: ') + (T().reg[k.slice(2)] || k.slice(2));
      const keys = [...new Set([...Object.keys(V[a].prof), ...Object.keys(V[b].prof)])].map(k => ({ k, wa: V[a].prof[k] || 0, wb: V[b].prof[k] || 0 })).map(x => ({ ...x, c: Math.min(x.wa, x.wb) })).filter(x => x.wa > 0.05 || x.wb > 0.05).sort((x, y) => Math.max(y.wa, y.wb) - Math.max(x.wa, x.wb));
      const tot = keys.reduce((t, x) => t + x.c, 0);
      det = `<h3>${L ? `Profilis: ${fa.p} ir ${fb.p} – sutampa ${num(tot, 1)} %` : `Profile: ${fa.p} and ${fb.p} – ${num(tot, 1)} % alike`}</h3><div class="scroll"><table class="pft smd" id="smD"><thead><tr><th class="l">${L ? 'Dalis' : 'Component'}</th><th>${sw(fa.p)}${fa.p}, %</th><th>${sw(fb.p)}${fb.p}, %</th><th>${L ? 'Sutampa, %' : 'Overlap, %'}</th><th>${L ? 'Skirtumas, p. p.' : 'Gap, pp'}</th></tr></thead><tbody>`
        + keys.map(x => `<tr><td class="l">${esc(lab(x.k))}</td><td>${num(x.wa, 1)}</td><td>${num(x.wb, 1)}</td><td><b>${num(x.c, 1)}</b></td><td class="${Math.abs(x.wa - x.wb) >= 5 ? 'down' : ''}">${pp(x.wa - x.wb)}</td></tr>`).join('') + '</tbody></table></div>';
    }
  }
  const hint = `<p class="note">${L ? 'Paspauskite bet kurį lentelės langelį – žemiau atsiras tos poros bendros pozicijos (kairė lentelė) arba profilio palyginimas (dešinė).' : 'Click any cell – the pair’s common holdings (left table) or profile comparison (right) appear below.'}</p>`;
  document.getElementById('smOut').innerHTML = `<div class="smtxt">${txt}</div><div class="smgrid"><div><h3>${T().smA}</h3><div class="scroll">${mat(A, 'var(--s1)', 'pos')}</div></div><div><h3>${T().smB}</h3><div class="scroll">${mat(B, 'var(--s3)', 'prof')}</div></div></div>${hint}<div class="smdet" id="smDet">${det}</div>`;
  document.getElementById('smOut').querySelectorAll('td.smc').forEach(td => td.onclick = () => { Object.assign(SM, { mode: td.dataset.m, i: +td.dataset.i, j: +td.dataset.j }); renderSim(); document.getElementById('smDet').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); });
  document.getElementById('smNote').textContent = T().smNote;
}

/* ---------- 0. Ketvirčio apžvalga (savininko vizija 2026-10-16) ----------
   Atsidarius puslapį: kas pasikeitė per ketvirtį pas kiekvieną valdytoją, kuo kuris fondas ar valdytojas išsiskiria
   (randama automatiškai) ir pasirinktų fondų palyginimas. Išsami analizė (visi pokyčiai, kiekviena investicija nuo pradžios) – žemiau. */
const OVS = {
  lt: { title: 'Ketvirčio apžvalga', lead: 'Kas pasikeitė per ketvirtį, kuo išsiskiria valdytojai ir fondai, ir pasirinktų fondų palyginimas. Rodikliai – % portfelio, „pro fondus“ (ETF ir fondų turinys pagal jų savybes); Δ – pokytis nuo praėjusio ketvirčio, procentiniais punktais.',
    det: 'Išsami analizė', detLead: 'Visi ketvirčio sandoriai, alternatyvios investicijos, palyginimas grupėje, panašumas ir kiekvieno fondo portfelis – kiekviena investicija nuo 2019 m.',
    chgH: (a, b) => `Kas pasikeitė: ${a} → ${b}`, outH: 'Kuo išsiskiria', cmpH: 'Palyginti fondus', thM: 'Valdytojas', thEq: 'Akcijos', thBd: 'Obligacijos', thAlt: 'Alternatyvos', thCash: 'Pinigai', thBuy: 'Didžiausi pirkimai', thSell: 'Didžiausi pardavimai', thNew: 'Naujos / parduotos',
    pickG: 'Grupė:', pickAdd: '+ pridėti fondą', rm: 'pašalinti', none: 'Pasirinkite bent du fondus.', more: 'daugiausia', less: 'mažiausiai', med: 'mediana', inG: g => `grupėje ${g}`, amongM: 'tarp valdytojų',
    up: 'padidino', down: 'sumažino', by: d => `${d} p. p.`, outNone: 'Šį ketvirtį ryškių išskirtinumų nerasta.', outNote: 'Rodoma, kai skirtumas nuo grupės medianos ≥ 5 p. p. (TER – ≥ 0,1 p. p.) arba akcijų dalis per ketvirtį pasikeitė ≥ 3 p. p. Paspauskite teiginį – atsivers fondo portfelis; „palyginti grupę“ – visa grupė palyginime.',
    m: { fee: 'valdymo mokestis', cost: 'bendros metinės išlaidos (mokestis + fondų TER)', eqX: 'akcijų dalis be išmokų rezervo', liq: 'išmokų rezervas (pinigai ir obligacijos iki 1 m.)', eq: 'akcijų dalis', bd: 'obligacijų dalis', alt: 'alternatyvių investicijų dalis', cash: 'pinigų ir indėlių dalis', em: 'besivystančių rinkų akcijos', r_baltic: 'Baltijos akcijos', idx: 'indeksinių fondų dalis', ter: 'fondų TER', n: 'pozicijų skaičius', top: 'didžiausia pozicija', ytm: 'obligacijų pajamingumas', md: 'obligacijų trukmė', r_na: 'Šiaurės Amerikos akcijos', r_eu: 'Europos akcijos', glob: 'pasaulio akcijų fondai (MSCI World, ACWI ir pan.)', xh: 'Akcijos pagal regioną, išskaidžius pasaulio fondus (Morningstar)',
      x_na: 'JAV ir Kanada', x_eu: 'Europa', x_jp: 'Japonija', x_em: 'besivystančios rinkos', x_baltic: 'Baltijos šalys', x_oth: 'kitos šalys (Australija, Honkongas ir kt.)' },
    pl: 'Pakopa:', q: 'Ketvirtis:', dEq: 'akcijų dalį', inQ: 'per ketvirtį', to: 'iki',
    ctxBack: (q2, v2, q1, v1) => `Tai grįžimas, ne strategijos keitimas: ${q2} buvo ${v2} %, ${q1} laikinai ${v1} % (daugiau pinigų ir trumpų obligacijų).`, ctxAum: (a, b) => `Fondo turtas per ketvirtį: ${a} → ${b}.`,
    toFund: 'Paspauskite – atsivers fondo portfelis ir jo pokyčiai per ketvirčius.', cmpG: 'palyginti grupę →',
    thEqX: 'Akcijos be rezervo', thLiq: 'Išmokų rezervas',
    ref: 'Vyksta pensijų reformos išmokos (2026–2027 m.): ketvirčių pabaigose II pakopos valdytojai laiko daugiau pinigų ir trumpų obligacijų išmokoms besitraukiantiems dalyviams, todėl akcijų ir pinigų dalys svyruoja laikinai. Išmokų rezervas = pinigai, indėliai, pinigų rinkos fondai ir obligacijos, išperkamos per 1 metus. „Akcijos be rezervo“ = akcijų dalis likusiame portfelyje – ji rodo strategiją; teiginiai „Kuo išsiskiria“ šiais ketvirčiais skaičiuojami pagal ją.',
    ctxRef: (l0, l1, x0, x1) => `Tai išmokų rezervo pokytis, ne strategijos keitimas: pinigų ir obligacijų iki 1 m. dalis ${l0} → ${l1} %, o akcijų dalis be rezervo ${x0} → ${x1} %.`,
    refTag: 'reformos išmokos' },
  en: { title: 'Quarter overview', lead: 'What changed in the quarter, what makes managers and funds stand out, and a comparison of chosen funds. Metrics – % of portfolio, look-through (ETF and fund contents by their attributes); Δ – change from the previous quarter, in percentage points.',
    det: 'Detailed analysis', detLead: 'All quarterly trades, alternatives, peer comparison, similarity and each fund’s portfolio – every investment since 2019.',
    chgH: (a, b) => `What changed: ${a} → ${b}`, outH: 'What stands out', cmpH: 'Compare funds', thM: 'Manager', thEq: 'Equity', thBd: 'Bonds', thAlt: 'Alternatives', thCash: 'Cash', thBuy: 'Largest buys', thSell: 'Largest sells', thNew: 'New / exited',
    pickG: 'Group:', pickAdd: '+ add fund', rm: 'remove', none: 'Choose at least two funds.', more: 'highest', less: 'lowest', med: 'median', inG: g => `in group ${g}`, amongM: 'among managers',
    up: 'raised', down: 'cut', by: d => `${d} pp`, outNone: 'No marked outliers this quarter.', outNote: 'Shown when the gap from the group median is ≥ 5 pp (TER – ≥ 0.1 pp) or the equity share changed ≥ 3 pp in the quarter. Click a line to open the fund’s portfolio; “compare group” puts the whole group into the comparison.',
    m: { fee: 'management fee', cost: 'total annual costs (fee + underlying funds’ TER)', eqX: 'equity share ex payout reserve', liq: 'payout reserve (cash and bonds up to 1 y)', eq: 'equity share', bd: 'bond share', alt: 'alternatives share', cash: 'cash and deposits', em: 'emerging-market equity', r_baltic: 'Baltic equity', idx: 'index funds share', ter: 'fund TER', n: 'number of positions', top: 'largest position', ytm: 'bond yield', md: 'bond duration', r_na: 'North American equity', r_eu: 'European equity', glob: 'global equity funds (MSCI World, ACWI etc.)', xh: 'Equity by region with global funds split (Morningstar)',
      x_na: 'US and Canada', x_eu: 'Europe', x_jp: 'Japan', x_em: 'emerging markets', x_baltic: 'Baltics', x_oth: 'other countries (Australia, Hong Kong etc.)' },
    pl: 'Pillar:', q: 'Quarter:', dEq: 'equity share', inQ: 'in the quarter', to: 'to',
    ctxBack: (q2, v2, q1, v1) => `A return, not a strategy change: ${q2} it was ${v2} %, ${q1} temporarily ${v1} % (more cash and short bonds).`, ctxAum: (a, b) => `Fund assets over the quarter: ${a} → ${b}.`,
    toFund: 'Click to open the fund’s portfolio and its changes by quarter.', cmpG: 'compare group →',
    thEqX: 'Equity ex reserve', thLiq: 'Payout reserve',
    ref: 'Pension-reform payouts are under way (2026–2027): at quarter ends pillar II managers hold more cash and short bonds to pay leaving participants, so equity and cash shares move temporarily. Payout reserve = cash, deposits, money-market funds and bonds maturing within 1 year. “Equity ex reserve” = equity share of the rest of the portfolio – it shows the strategy; “What stands out” uses it in these quarters.',
    ctxRef: (l0, l1, x0, x1) => `A change in the payout reserve, not the strategy: cash and bonds up to 1 y ${l0} → ${l1} %, equity ex reserve ${x0} → ${x1} %.`,
    refTag: 'reform payouts' },
};
/* Pensijų reformos išmokos (savininkas 2026-10-16): nuo 2026 m. iki 2027 m. pabaigos besitraukiantiems dalyviams išmokamas turtas,
   todėl II pakopos valdytojai ketvirčio pabaigoje laiko daugiau pinigų ir trumpų obligacijų. Tokie akcijų / pinigų dalies pokyčiai
   yra likvidumas išmokoms, ne strategijos keitimas. Šiais ketvirčiais (ir vieną po – grįžimas) II pakopos teiginiai skaičiuojami
   pagal „akcijų dalį be išmokų rezervo“ = akcijos ÷ (100 − pinigai − obligacijos iki 1 m.). */
const REFORM = ['2026-03', '2028-03'];
const inReform = qi => OV.pl === 'II' && Q[qi] && Q[qi].slice(0, 7) >= REFORM[0] && Q[qi].slice(0, 7) <= REFORM[1];
const OT = () => OVS[lang] || OVS.lt;
const OV = { q: NQ - 1, pl: 'II', sel: null };
try { const s = JSON.parse(localStorage.getItem('pfOv') || '{}'); if (Array.isArray(s.sel)) OV.sel = s.sel.filter(c => fundBy[c]); if (s.pl) OV.pl = s.pl; } catch (e) {}
const ovSave = () => { try { localStorage.setItem('pfOv', JSON.stringify({ sel: OV.sel, pl: OV.pl })); } catch (e) {} };
const ogOf = f => { if (f.pl !== 'III') return f.g; if (f.cat) return f.cat; if (f._og) return f._og; const L = lookThrough(f, f.last); const e = L.b.eq || 0; return (f._og = e < 30 ? 'bond' : e < 70 ? 'mixed' : 'equity'); };
const ovGroups = () => [...new Set(FUNDS.filter(f => f.pl === OV.pl && f.q[OV.q]).map(ogOf))].sort((a, b) => (a === 'turto' ? '0' : a).localeCompare(b === 'turto' ? '0' : b));
const ovName = f => { const n = fundName(f); return n.includes(f.p) || n.startsWith('INVL') ? n : `${f.p} ${n}`; };   // „Pensijos fondas 60+“ → „Swedbank Pensijos fondas 60+“
const ovWho = (f, g) => f.pl === 'III' ? ovName(f) : `${f.p} ${gLab(g)}`;
const gLab = g => ({ turto: lang === 'lt' ? 'turto išsaugojimo' : 'capital preservation', bond: lang === 'lt' ? 'obligacijų fondai' : 'bond funds', mixed: lang === 'lt' ? 'mišraus investavimo fondai' : 'mixed funds', equity: lang === 'lt' ? 'akcijų fondai' : 'equity funds' })[g] || g.replace('-', '–');
function ovMetrics(f, qi) {
  if (!f.q[qi]) return null;
  const r = peerRow(f, qi), m = f.q[qi], t = f.tot[qi];
  let top = null; m.forEach((x, si) => { if (!top || x.v > top.v) top = { v: x.v, si }; });
  const L = lookThrough(f, qi), fee = typeof PFEE !== 'undefined' ? PFEE[f.c] ?? null : null;   // bendros išlaidos = valdymo mokestis + investicinių fondų TER × fondų dalis
  const cost = fee != null && L.ter != null ? fee + L.ter * L.fw / 100 : fee;
  return { ...r, fee, cost, glob: (r.r_glob || 0) + (r.r_gdm || 0), n: m.size, top: top && t ? top.v / t * 100 : null, topN: top ? posLabel(S[top.si]) : '' };
}
function mgrMix(mgr, qi) {                  // valdytojo (pakopos) turto struktūra, svertinė pagal fondų turtą
  const fs = FUNDS.filter(f => f.p === mgr && f.pl === OV.pl && f.q[qi]); let T0 = 0; const o = { eq: 0, bd: 0, alt: 0, cash: 0, liq: 0 };
  fs.forEach(f => { const L = lookThrough(f, qi), w = f.tot[qi]; T0 += w; Object.keys(o).forEach(k => { o[k] += (k === 'liq' ? (L.b.cash || 0) + L.sb : L.b[k] || 0) * w; }); });
  if (!T0) return null; Object.keys(o).forEach(k => { o[k] /= T0; }); o.eqX = o.liq < 95 ? o.eq / (100 - o.liq) * 100 : null; return o;
}
function mgrTrades(mgr, q1) {               // valdytojo sandoriai: pirkimai / pardavimai pagal sumą (kaip „Didžiausi ketvirčio pokyčiai“)
  const q0 = q1 - 1, pos = new Map();
  FUNDS.filter(f => f.p === mgr && f.pl === OV.pl).forEach(f => [[f.q[q0], 0], [f.q[q1], 1]].forEach(([m, k]) => m && m.forEach((x, si) => {
    const s = S[si]; if (s.t === 'c' || s.t === 'd' || x.u == null) return;
    const P = pos.get(si) || { si, u: [0, 0], v: [0, 0] }; P.u[k] += x.u; P.v[k] += x.v; pos.set(si, P); })));
  const out = []; let nNew = 0, nExit = 0;
  pos.forEach(P => { const [u0, u1] = P.u, du = u1 - u0; if (Math.abs(du) <= MIN_CHANGE * Math.max(Math.abs(u0), Math.abs(u1))) return;
    const s = S[P.si]; if (u0 === 0) nNew++; else if (u1 === 0 && !matured(s, q1)) nExit++;
    const price = u1 ? P.v[1] / u1 : P.v[0] / u0; out.push({ s, trade: du * price }); });
  out.sort((a, b) => b.trade - a.trade);
  return { buy: out.filter(x => x.trade > 0).slice(0, 2), sell: out.filter(x => x.trade < 0).slice(-2).reverse(), nNew, nExit };
}
function ovOutliers(qi) {
  const o = OT(), out = [], RF = inReform(qi) || inReform(qi - 1), spec = [[RF ? 'eqX' : 'eq', 5], ['alt', 5], [RF ? 'liq' : 'cash', RF ? 10 : 5], ['em', 5], ['r_baltic', 3], ['idx', 15], ['ter', 0.1]];
  ovGroups().forEach(g => {
    const rows = FUNDS.filter(f => f.pl === OV.pl && ogOf(f) === g && f.q[qi]).map(f => ({ f, m: ovMetrics(f, qi), p: f.q[qi - 1] ? ovMetrics(f, qi - 1) : null })).filter(x => x.m);
    if (rows.length < 3) return;
    spec.forEach(([k, thr]) => {
      const vals = rows.map(x => x.m[k]).filter(v => v != null); if (vals.length < 3) return;
      const s = [...vals].sort((a, b) => a - b), med = s.length % 2 ? s[s.length >> 1] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
      [[Math.max(...vals), 'more'], [Math.min(...vals), 'less']].forEach(([v, dir]) => {
        if (Math.abs(v - med) < thr) return;
        const x = rows.find(r => r.m[k] === v);
        out.push({ sc: Math.abs(v - med) / thr / (k === 'liq' ? 2 : 1), f: x.f, g, html: `${sw(x.f.p)}<b>${esc(ovWho(x.f, g))}</b>: ${o.m[k]} <b>${k === 'ter' ? num(v, 2) + ' %' : num(v, 1) + ' %'}</b> – ${o[dir]} ${o.inG(gLab(g))} (${o.med} ${k === 'ter' ? num(med, 2) : num(med, 1)} %)` });
      });
    });
    // didžiausias akcijų dalies pokytis per ketvirtį grupėje – su kontekstu: ar tai laikinas pokytis (grįžimas prie ankstesnio
    // lygio), kaip pasikeitė fondo turtas (pvz. išmokos dalyviams); savininkas 2026-10-16: teiginys neturi klaidinti
    // reformos išmokų laikotarpiu (REFORM) pirmiausia ieškoma tikro strategijos pokyčio – akcijų dalies be išmokų rezervo
    const dOf = x => RF && x.m.eqX != null && x.p.eqX != null ? x.m.eqX - x.p.eqX : x.m.eq - x.p.eq;
    const cands = rows.filter(x => x.p).map(x => ({ x, d: x.m.eq - x.p.eq, dX: dOf(x) }));
    if (RF) {
      const sx = [...cands].sort((a, b) => Math.abs(b.dX) - Math.abs(a.dX))[0];
      if (sx && Math.abs(sx.dX) >= 3) { const f = sx.x.f;
        out.push({ sc: Math.abs(sx.dX) / 3, f, g, chg: true, html: `${sw(f.p)}<b>${esc(ovWho(f, g))}</b>: ${o.m.eqX} <b>${num(sx.x.m.eqX, 1)} %</b> (${pp(sx.dX)} p. p. ${o.inQ}); ${o.m.eq} ${num(sx.x.p.eq, 1)} → ${num(sx.x.m.eq, 1)} %.` }); }
      const lq = cands.filter(c => c !== sx && Math.abs(c.d) >= 3 && Math.abs(c.dX) < Math.abs(c.d) / 2).sort((a, b) => Math.abs(b.d) - Math.abs(a.d))[0];
      if (lq) { const f = lq.x.f, t0 = f.tot[qi - 1], t1 = f.tot[qi];
        out.push({ sc: Math.abs(lq.d) / 12, f, g, chg: true, html: `${sw(f.p)}<b>${esc(ovWho(f, g))}</b> <span class="gbadge">${o.refTag}</span>: ${o.m.eq} ${num(lq.x.p.eq, 1)} → <b>${num(lq.x.m.eq, 1)} %</b> (${pp(lq.d)} p. p.). ${o.ctxRef(num(lq.x.p.liq, 1), num(lq.x.m.liq, 1), num(lq.x.p.eqX, 1), num(lq.x.m.eqX, 1))}${t0 && t1 / t0 < 0.8 ? ' ' + o.ctxAum(eur(t0), eur(t1)) : ''}` }); }
      return;
    }
    const ch = cands.sort((a, b) => Math.abs(b.d) - Math.abs(a.d))[0];
    if (ch && Math.abs(ch.d) >= 3) {
      const f = ch.x.f, pp2 = f.q[qi - 2] ? ovMetrics(f, qi - 2) : null, back = pp2 && Math.abs(ch.x.m.eq - pp2.eq) < Math.abs(ch.d) / 3;
      const t0 = f.tot[qi - 1], t1 = f.tot[qi], dropT = t0 && t1 / t0 < 0.8;
      const ctx = back ? o.ctxBack(qLabel(qi - 2), num(pp2.eq, 1), qLabel(qi - 1), num(ch.x.p.eq, 1)) : '';
      const ctxT = dropT ? o.ctxAum(eur(t0), eur(t1)) : '';
      out.push({ sc: Math.abs(ch.d) / 3 / (back ? 2 : 1), f, g, chg: true,
        html: `${sw(f.p)}<b>${esc(ovWho(f, g))}</b>: ${o.m.eq} <b>${num(ch.x.m.eq, 1)} %</b> (${pp(ch.d)} p. p. ${o.inQ}).${ctx ? ' ' + ctx : ''}${ctxT ? ' ' + ctxT : ''}` });
    }
  });
  const per = {}; return out.sort((a, b) => b.sc - a.sc).filter(x => { const k = x.f.p; per[k] = (per[k] || 0) + 1; return per[k] <= 2; }).slice(0, 10);   // ne daugiau 2 vienam valdytojui – įvairovei
}
/* Edge kortelės viršuje (vietoj datų ir skaičių juostos): pasirinktos pakopos ir ketvirčio valdytojų portfelio struktūra iš to paties mgrMix, kaip lentelė „Kas pasikeitė“. */
const PFC = {
  q: { lt: ['Kas daugiausiai investuoja į akcijas?', 'Kas per ketvirtį labiausiai pakeitė akcijų dalį?', 'Kas daugiausiai investuoja į alternatyvas?', 'Kas daugiausiai laiko pinigais?'],
    en: ['Who invests the most in equities?', 'Who changed the equity share the most this quarter?', 'Who invests the most in alternatives?', 'Who holds the most cash?'],
    lv: ['Kurš visvairāk iegulda akcijās?', 'Kurš ceturksnī visvairāk mainīja akciju daļu?', 'Kurš visvairāk iegulda alternatīvajos ieguldījumos?', 'Kuram ir visvairāk naudas?'],
    et: ['Kes investeerib kõige rohkem aktsiatesse?', 'Kes muutis kvartalis aktsiate osa kõige rohkem?', 'Kes investeerib kõige rohkem alternatiividesse?', 'Kellel on kõige rohkem raha?'] },
  ey: { lt: 'Portfelis', en: 'Portfolio', lv: 'Portfelis', et: 'Portfell' },
  pf: { lt: 'portfelio', en: 'of portfolio', lv: 'no portfeļa', et: 'portfellist' },
  ref: { lt: 'be išmokų rezervo', en: 'ex payout reserve', lv: 'bez izmaksu rezerves', et: 'väljamaksete reservita' },
  i: { lt: 'Valdytojo pasirinktos pakopos fondų pozicijų dalys, svertinės pagal fondų turtą, „pro fondus“ (ETF ir fondų turinys pagal jų savybes); LB ketvirčio portfelių ataskaitos. Excel – lentelė „Kas pasikeitė“ su skaičiavimais.',
    en: 'Shares of the manager’s funds’ positions in the selected pillar, weighted by fund assets, look-through (ETF and fund contents by their attributes); Bank of Lithuania quarterly portfolio reports. Excel – the “What changed” table with calculations.' },
};
const pfPP = d => `${pp(d)} ${ulang === 'en' ? 'pp' : ulang === 'et' ? 'p.p.' : 'p. p.'}`;
Object.assign(PFC, {
  qn: { lt: 'Kas daugiausiai keitė portfelio sudėtį?', en: 'Who changed portfolio holdings the most?', lv: 'Kurš visvairāk mainīja portfeļa sastāvu?', et: 'Kes muutis portfelli koosseisu kõige rohkem?' },
  ne: { lt: 'naujos / parduotos pozicijos', en: 'new / exited positions', lv: 'jaunas / pārdotas pozīcijas', et: 'uued / müüdud positsioonid' },
  in: { lt: 'Pozicijos, kurių ketvirčio pradžioje nebuvo (naujos) arba kurios ketvirčio pabaigoje parduotos visos (išpirktos obligacijos neskaičiuojamos); kaip lentelėje „Kas pasikeitė“.', en: 'Positions not held at the start of the quarter (new) or fully sold by its end (matured bonds excluded); as in the “What changed” table.' },
  tq: { lt: ['Ką valdytojai daugiausiai pirko?', 'Ką valdytojai daugiausiai pardavė?', 'Kas aktyviausiai prekiavo?'], en: ['What did managers buy the most?', 'What did managers sell the most?', 'Who traded the most?'],
    lv: ['Ko pārvaldītāji visvairāk pirka?', 'Ko pārvaldītāji visvairāk pārdeva?', 'Kurš tirgojās visaktīvāk?'], et: ['Mida fondivalitsejad kõige rohkem ostsid?', 'Mida fondivalitsejad kõige rohkem müüsid?', 'Kes kauples kõige aktiivsemalt?'] },
  ti: { lt: 'Sandorio suma = vienetų pokytis × kaina ketvirčio pabaigoje (iš LB portfelių ataskaitų); pinigai ir indėliai neįtraukiami. Ta pati logika kaip lentelėje žemiau.', en: 'Trade amount = change in units × price at quarter end (from LB portfolio reports); cash and deposits excluded. Same logic as the table below.' },
  tv: { lt: 'pirkimų ir pardavimų suma', en: 'buys plus sells', lv: 'pirkumu un pārdošanas summa', et: 'ostude ja müükide summa' },
  aq: { lt: ['Kas daugiausiai investuoja į alternatyvas?', 'Kas labiausiai pakeitė alternatyvų dalį?', 'Kurio fondo alternatyvų dalis didžiausia?'], en: ['Who invests the most in alternatives?', 'Who changed the alternatives share the most?', 'Which fund has the largest alternatives share?'],
    lv: ['Kurš visvairāk iegulda alternatīvajos ieguldījumos?', 'Kurš visvairāk mainīja alternatīvo daļu?', 'Kuram fondam ir lielākā alternatīvo daļa?'], et: ['Kes investeerib kõige rohkem alternatiividesse?', 'Kes muutis alternatiivide osa kõige rohkem?', 'Millise fondi alternatiivide osa on suurim?'] },
  ai: { lt: 'Alternatyvios investicijos – kaip lentelėje „Alternatyvios“ (privataus kapitalo, nekilnojamojo turto, infrastruktūros fondai ir kt.), % fondo grynųjų aktyvų; valdytojo dalis – svertinė pagal fondų turtą. II pakopos riba – 30 %.', en: 'Alternative investments as in the “Alternatives” table (private equity, real estate, infrastructure funds etc.), % of fund net assets; manager share – weighted by fund assets. Pillar II limit – 30%.' },
  lim: { lt: 'riba 30 %', en: 'limit 30%', lv: 'robeža 30 %', et: 'piir 30%' },
});
const pfTr = (pl, q1) => { const q0 = q1 - 1, pos = new Map();   // visų valdytojų sandoriai pagal vertybinį popierių ir valdytoją
  FUNDS.filter(f => f.pl === pl).forEach(f => [[f.q[q0], 0], [f.q[q1], 1]].forEach(([m, k]) => m && m.forEach((x, si) => { const sx = S[si]; if (sx.t === 'c' || sx.t === 'd' || x.u == null) return;
    const key = f.p + '|' + si, P = pos.get(key) || { m: f.p, si, u: [0, 0], v: [0, 0] }; P.u[k] += x.u; P.v[k] += x.v; pos.set(key, P); })));
  const out = []; pos.forEach(P => { const du = P.u[1] - P.u[0]; if (Math.abs(du) <= MIN_CHANGE * Math.max(Math.abs(P.u[0]), Math.abs(P.u[1]))) return; const pr = P.u[1] ? P.v[1] / P.u[1] : P.v[0] / P.u[0]; out.push({ m: P.m, s: S[P.si], si: P.si, trade: du * pr }); });
  return out; };
function tcCards() {
  const el = document.getElementById('pfcTc'); if (!el) return;
  try {
    const pl = ST.pl === 'all' ? 'II' : ST.pl, q1 = ST.q; if (!(q1 >= 1)) { el.innerHTML = ''; return; }
    const tr = pfTr(pl, q1), Q = pfcT('tq'), ey = pfcT('ey'), I = pfcT('ti'), ql = `${pl} · ${qLabel(q1 - 1)} → ${qLabel(q1)}`, out = [];
    const bySec = sign => { const m = new Map(); tr.filter(x => x.trade * sign > 0).forEach(x => { const o = m.get(x.si) || { s: x.s, v: 0, ms: new Set() }; o.v += x.trade; o.ms.add(x.m); m.set(x.si, o); }); return [...m.values()].sort((a, b) => Math.abs(b.v) - Math.abs(a.v)); };
    const nm = o => `${posLabel(o.s).slice(0, 44)} (${[...o.ms].join(', ')})`;
    const b = bySec(1), sl = bySec(-1);
    if (b.length) out.push(ecCard({ k: 'tc0', sz: 'w', img: 'sec2-pf.jpg', ic: 'arrow-trending', ey, q: Q[0], big: eur(b[0].v), cls: 'sm', sub: `${esc(posLabel(b[0].s).slice(0, 60))} · ${ql}`, info: I, xt: 'tcTable',
      vis: ecBars(b.slice(0, 25).map(o => [nm(o), 'var(--dpos)', o.v, eur(o.v)])) }));
    if (sl.length) out.push(ecCard({ k: 'tc1', sz: 'w', ic: 'arrow-trending-down', ey, q: Q[1], big: '−' + eur(-sl[0].v), cls: 'sm', sub: `${esc(posLabel(sl[0].s).slice(0, 60))} · ${ql}`, info: I, xt: 'tcTable',
      vis: ecBars(sl.slice(0, 25).map(o => [nm(o), 'var(--dneg)', -o.v, '−' + eur(-o.v)])) }));
    const pm = MGRS.map(m => ({ m, v: tr.filter(x => x.m === m).reduce((a, x) => a + Math.abs(x.trade), 0) })).filter(x => x.v > 0).sort((a, b) => b.v - a.v);
    if (pm.length) out.push(ecCard({ k: 'tc2', sz: 'w', ic: 'arrow-swap', ey, q: Q[2], big: `${esc(pm[0].m)} · ${eur(pm[0].v)}`, cls: 'sm', sub: `${pfcT('tv')} · ${ql}`, info: I, xt: 'tcTable',
      vis: ecBars(pm.map(x => [x.m, colorOf(x.m), x.v, eur(x.v)])) }));
    el.innerHTML = out.join(''); ecFold(el);
  } catch (e) { console.warn(e); el.innerHTML = ''; }
}
function altCards(pl, q0, q1) {
  const el = document.getElementById('pfcAlt'); if (!el) return;
  try {
    const Q = pfcT('aq'), ey = pfcT('ey'), I = pfcT('ai'), pc = v => `${num(v, 1)} %`, out = [];
    const w = (m, qi) => { let a = 0, t0 = 0; FUNDS.filter(f => f.pl === pl && f.p === m && f.q[qi] && f.tot[qi]).forEach(f => { a += altShare(f, qi) * f.tot[qi]; t0 += f.tot[qi]; }); return t0 ? a / t0 : null; };
    const r = MGRS.map(m => ({ m, a: w(m, q0), b: w(m, q1) })).filter(x => x.b != null).sort((x, y) => y.b - x.b);
    if (!r.length) { el.innerHTML = ''; return; }
    out.push(ecCard({ k: 'al0', sz: 'w', img: 'sec2-pf.jpg', ic: 'building-bank', ey, q: Q[0], big: `${esc(r[0].m)} · ${pc(r[0].b)}`, cls: 'sm', sub: `${pl} · ${qLabel(q1)}`, info: I, xt: 'altTable',
      vis: ecBars(r.map(x => [x.m, colorOf(x.m), x.b, pc(x.b)])) }));
    const d = r.filter(x => x.a != null).map(x => ({ m: x.m, d: x.b - x.a, a: x.a, b: x.b })).sort((x, y) => Math.abs(y.d) - Math.abs(x.d));
    if (d.length) out.push(ecCard({ k: 'al1', sz: 'w', ic: 'arrow-trending', ey, q: Q[1], big: pfPP(d[0].d), sub: `${esc(d[0].m)}: ${pc(d[0].a)} → ${pc(d[0].b)} · ${qLabel(q0)} → ${qLabel(q1)}`, info: I, xt: 'altTable',
      vis: ecBars(d.map(x => [x.m, x.d >= 0 ? 'var(--dpos)' : 'var(--dneg)', x.d, pfPP(x.d)])) }));
    const fs = FUNDS.filter(f => f.pl === pl && f.q[q1] && f.tot[q1]).map(f => ({ f, v: altShare(f, q1) })).filter(x => x.v > 0).sort((a, b) => b.v - a.v);
    if (fs.length) out.push(ecCard({ k: 'al2', sz: 'w', ic: 'scales', ey, q: Q[2], big: pc(fs[0].v), sub: `${esc(fundName(fs[0].f))}${pl === 'II' ? ` · ${pfcT('lim')}` : ''} · ${qLabel(q1)}`, info: I, xt: 'altTable',
      vis: ecBars(fs.map(x => [fundName(x.f), pl === 'II' && x.v >= 25 ? 'var(--dneg)' : colorOf(x.f.p), x.v, pc(x.v)])) }));
    el.innerHTML = out.join(''); ecFold(el);
  } catch (e) { console.warn(e); el.innerHTML = ''; }
}
const pfcT = k => PFC[k][ulang] || PFC[k].en;
/* ---------- Didžioji kortelė „Ketvirčio apžvalga“ viršuje (savininkas 2026-12-01: analitiniai puslapiai kaip OECD kortelė).
   Kiekvienas pakopos fondas – mažas taškas valdytojo spalva, valdytojų svertiniai vidurkiai – dideli taškai, rinkos svertinis vidurkis – didelis skaičius.
   Dalys – tos pačios kaip lentelėje „Kas pasikeitė“ (lookThrough, svoriai – fondų turtas ketvirčio pabaigoje). Ketvirtis – slankiklis; Excel – įrodymų failas. ---------- */
const PFH = { k: 'eq' }, PFHT = {
  lt: { ey: 'Portfeliai', pl: p => `${p} pakopa`, k: { eq: 'Akcijos', bd: 'Obligacijos', alt: 'Alternatyvios', cash: 'Pinigai' }, kt: { eq: 'akcijoms', bd: 'obligacijoms', alt: 'alternatyvioms investicijoms', cash: 'pinigams ir pinigų rinkos priemonėms' },
    t: (q, p, k, v, m, mv) => `${q} Lietuvos ${p} pakopos pensijų fondai ${k} skyrė vidutiniškai ${v} turto; daugiausia – ${m} (${mv})`, b: 'rinkos svertinis vidurkis', avg: 'vidurkis',
    st: ['Prieš ketvirtį', 'Pokytis', 'Daugiausia', 'Mažiausiai', 'Fondų'], sl: 'Ketvirtis',
    say: n => `Maži taškai – fondai (${n}), dideli – valdytojų vidurkiai (svertiniai pagal fondų turtą). Užveskite pelę ant taško.`,
    info: 'Šaltinis: Lietuvos banko skelbiamos pensijų fondų investicijų ataskaitos (ketvirčio pabaiga); neapdoroti duomenys – „Įrankiai“ › „Duomenys“. Dalis – pozicijų vertė ÷ fondo investicijų suma; investiciniai fondai priskiriami pagal jų tipą (kaip lentelėje „Kas pasikeitė“). Valdytojo ir rinkos vidurkiai – svertiniai pagal fondų turtą ketvirčio pabaigoje. Excel – kiekvieno fondo turtas ir dalis (mėlyni) → svertiniai vidurkiai formulėmis.' },
  en: { ey: 'Portfolios', pl: p => `pillar ${p}`, k: { eq: 'Equities', bd: 'Bonds', alt: 'Alternatives', cash: 'Cash' }, kt: { eq: 'equities', bd: 'bonds', alt: 'alternative investments', cash: 'cash and money market' },
    t: (q, p, k, v, m, mv) => `${q}, Lithuanian pillar ${p} pension funds held on average ${v} of assets in ${k}; the most – ${m} (${mv})`, b: 'asset-weighted market average', avg: 'average',
    st: ['Quarter before', 'Change', 'Highest', 'Lowest', 'Funds'], sl: 'Quarter',
    say: n => `Small dots are funds (${n}), large dots are managers’ averages (weighted by fund assets). Hover over a dot.`,
    info: 'Source: Bank of Lithuania pension fund investment reports (quarter end); raw data – “Tools” › “Data”. Share = value of holdings ÷ fund investments; investment funds are classified by their type (as in the “What changed” table). Manager and market averages are weighted by fund assets at quarter end. Excel – each fund’s assets and share (blue) → weighted averages as formulas.' } };
PFHT.lv = { ...PFHT.en, ey: 'Portfeļi', pl: p => `${p} līmenis`, k: { eq: 'Akcijas', bd: 'Obligācijas', alt: 'Alternatīvie', cash: 'Nauda' }, kt: { eq: 'akcijās', bd: 'obligācijās', alt: 'alternatīvajos ieguldījumos', cash: 'naudā un naudas tirgū' },
  t: (q, p, k, v, m, mv) => `${q} Lietuvas ${p} līmeņa pensiju fondi vidēji ${v} aktīvu turēja ${k}; visvairāk – ${m} (${mv})`, b: 'tirgus svērtais vidējais', avg: 'vidējais', st: ['Ceturksni iepriekš', 'Izmaiņa', 'Visvairāk', 'Vismazāk', 'Fondi'], sl: 'Ceturksnis',
  say: n => `Mazie punkti – fondi (${n}), lielie – pārvaldītāju vidējie (svērti pēc aktīviem). Novietojiet peli uz punkta.` };
PFHT.et = { ...PFHT.en, ey: 'Portfellid', pl: p => `${p} sammas`, k: { eq: 'Aktsiad', bd: 'Võlakirjad', alt: 'Alternatiivsed', cash: 'Raha' }, kt: { eq: 'aktsiates', bd: 'võlakirjades', alt: 'alternatiivsetes investeeringutes', cash: 'rahas ja rahaturul' },
  t: (q, p, k, v, m, mv) => `${q} hoidsid Leedu ${p} samba pensionifondid keskmiselt ${v} varadest ${k}; enim – ${m} (${mv})`, b: 'turu kaalutud keskmine', avg: 'keskmine', st: ['Kvartal varem', 'Muutus', 'Enim', 'Vähim', 'Fonde'], sl: 'Kvartal',
  say: n => `Väikesed punktid – fondid (${n}), suured – fondivalitsejate keskmised (kaalutud varade järgi). Liigutage hiir punktile.` };
let PFHX = null;
function pfMkt(k, qi) {   // rinkos svertinis vidurkis ir fondai
  const fs = FUNDS.filter(f => f.pl === OV.pl && f.q[qi] && f.tot[qi]).map(f => ({ f, w: f.tot[qi], v: lookThrough(f, qi).b[k] || 0 }));
  const W = fs.reduce((a, x) => a + x.w, 0); return { fs, avg: W ? fs.reduce((a, x) => a + x.v * x.w, 0) / W : null };
}
function pfHero(q1) {
  const host = document.getElementById('pfcOv'); if (!host) return;
  const H = PFHT[ulang] || PFHT[lang] || PFHT.en, k = PFH.k, pc = v => v == null ? '–' : `${num(v, 1)} %`;
  const { fs, avg } = pfMkt(k, q1); if (avg == null || fs.length < 2) { const o = document.getElementById('hb_pf'); if (o) o.remove(); return; }
  const prev = q1 > 0 ? pfMkt(k, q1 - 1).avg : null;
  const ms = MGRS.map(m => ({ m, x: mgrMix(m, q1) })).filter(y => y.x && y.x[k] != null).map(y => ({ m: y.m, v: y.x[k] })).sort((a, b) => b.v - a.v);
  const hi = ms[0], lo = ms[ms.length - 1];
  const pts = fs.map(x => ({ v: x.v, col: colorOf(x.f.p), cls: 'f', tip: `${fundNameP(x.f)}: ${pc(x.v)}` }))
    .concat(ms.map(y => ({ v: y.v, col: colorOf(y.m), cls: y === hi ? 'b me' : 'b', lab: `${y.m} ${pc(y.v)}`, tip: `${y.m} (${H.avg}): ${pc(y.v)}` })));
  PFHX = { q1, k, pl: OV.pl, fs, ms };
  const qs = Q.map((_, i) => i).filter(i => FUNDS.some(f => f.pl === OV.pl && f.q[i]));
  heroMount(host, { id: 'pf', tone: 'dusk', ey: `${H.ey} · ${H.pl(OV.pl)} · ${qLabel(q1)}`, title: H.t((([y, m]) => perAdv(`q:${y}-${m / 3}`))(Q[q1].split('-')), OV.pl, H.kt[k], pc(avg), hi.m, pc(hi.v)), big: avg, dec: 1, unit: '%', badge: H.b,
    say: H.say(fs.length), strip: { pts, med: [avg, `${H.avg} ${pc(avg)}`], fmt: v => pc(v), zero: true, max: 100 },
    stats: [[`${H.st[0]} (${qLabel(q1 - 1)})`, pc(prev)], [H.st[1], prev == null ? '–' : pfPP(avg - prev)], [H.st[2], `${hi.m} ${pc(hi.v)}`], [H.st[3], `${lo.m} ${pc(lo.v)}`], [H.st[4], String(fs.length)]],
    segs: [['k', Object.entries(H.k), k], ['pl', [['II', H.pl('II')], ['III', H.pl('III')]], OV.pl]],
    on: (n, v) => { if (n === 'k') { PFH.k = v; pfHero(OV.q); } else { OV.pl = v; OV.sel = null; try { ovSave(); } catch (e) {} renderOverview(); } },
    sl: qs.length > 1 ? { min: 0, max: qs.length - 1, v: Math.max(0, qs.indexOf(q1)), aria: H.sl, lab: i => qLabel(qs[i]), on: i => { OV.q = qs[i]; renderOverview(); } } : null,
    info: H.info, xl: pfHeroXl }, 'before');
}
async function pfHeroXl() {   // įrodymų failas: fondo turtas ir dalis (mėlyni) → valdytojų ir rinkos svertiniai vidurkiai (SUMPRODUCT / SUMIF formulės)
  const x = PFHX; if (!x) return; const L = lang === 'lt', H = PFHT[ulang] || PFHT[lang] || PFHT.en, wb = XL.book(), r0 = 5, r1 = r0 + x.fs.length - 1;
  const rows = [[{ v: `${H.k[x.k]} · ${H.pl(x.pl)} · ${qLabel(x.q1)}`, s: 'title' }], [{ v: H.info, s: 'note' }], [],
    [{ v: L ? 'Fondas' : 'Fund', s: 'hdr' }, { v: L ? 'Valdytojas' : 'Manager', s: 'hdr' }, { v: L ? 'Investicijos, €' : 'Investments, €', s: 'hdr' }, { v: `${H.k[x.k]}, %`, s: 'hdr' }]];
  x.fs.forEach(y => rows.push([{ v: fundNameP(y.f) }, { v: y.f.p }, { t: 'n', v: y.w, z: '#,##0', s: 'in' }, { t: 'n', v: y.v, z: '0.00', s: 'in' }]));
  const W = x.fs.reduce((a, y) => a + y.w, 0), A = x.fs.reduce((a, y) => a + y.v * y.w, 0) / W;
  rows.push([], [{ v: L ? 'Rinkos svertinis vidurkis, %' : 'Asset-weighted market average, %', s: 'b' }, { v: '' }, { t: 'n', f: `SUM(C${r0}:C${r1})`, v: W, z: '#,##0', s: 'calc' }, { t: 'n', f: `SUMPRODUCT(C${r0}:C${r1},D${r0}:D${r1})/SUM(C${r0}:C${r1})`, v: A, z: '0.00', s: 'calc' }], []);
  x.ms.forEach(m => rows.push([{ v: `${m.m} – ${H.avg}, %` }, { v: m.m }, { t: 'n', f: `SUMIF(B${r0}:B${r1},B${rows.length + 1},C${r0}:C${r1})`, z: '#,##0', s: 'calc' },
    { t: 'n', f: `SUMPRODUCT((B${r0}:B${r1}=B${rows.length + 1})*C${r0}:C${r1}*D${r0}:D${r1})/SUMIF(B${r0}:B${r1},B${rows.length + 1},C${r0}:C${r1})`, v: m.v, z: '0.00', s: 'calc' }]));
  rows.push([], [{ v: L ? 'Mėlyni skaičiai – iš Lietuvos banko investicijų ataskaitų (fondo investicijų suma ir dalis); juodi – Excel formulės.' : 'Blue numbers – from Bank of Lithuania investment reports (fund investments and share); black – Excel formulas.', s: 'note' }], [{ v: location.href, l: location.href, s: 'link' }]);
  XL.sheet(wb, L ? 'Portfelis' : 'Portfolio', rows, { cols: [44, 12, 16, 14] });
  await XL.save(wb, `Portfeliai_${x.pl}_${H.k[x.k]}_${Q[x.q1]}.xlsx`);
}
function pfCards(q1) {
  const el = document.getElementById('pfcOv'); if (!el) return;
  try {
    const q0 = q1 - 1, Q4 = pfcT('q'), ey = pfcT('ey'), I = pfcT('i'), pc = v => `${num(v, 1)} %`, ql = qLabel(q1);
    const rows = MGRS.map(m => ({ m, a: mgrMix(m, q0), b: mgrMix(m, q1) })).filter(x => x.b);
    if (rows.length < 2) { el.className = ''; el.innerHTML = ''; return; }
    const more = `<label class="lbl">${hEsc(OT().q)}</label><select data-ecsel="ovQ">${Q.map((_, i) => i).filter(i => i >= 1).reverse().map(i => `<option value="${i}"${i === q1 ? ' selected' : ''}>${qLabel(i)}</option>`).join('')}</select>`
      + ` <span class="lbl">${hEsc(OT().pl)}</span>` + ['II', 'III'].map(v => `<button type="button" class="btn" data-ecclick='[data-seg="ovPl"] button[data-v="${v}"]' aria-pressed="${OV.pl === v}">${v}</button>`).join('');
    const top = k => rows.filter(x => x.b[k] != null).sort((x, y) => y.b[k] - x.b[k]);
    const card = (i, k, o = {}) => { const r = top(k); if (!r.length) return '';
      return ecCard({ k: 'pf' + i, more, sz: 'w', img: o.img, ic: o.ic, ey, q: Q4[i], big: `${esc(r[0].m)} · ${pc(r[0].b[k])}`, cls: 'sm', sub: `${pfcT('pf')} · ${ql}`, info: I, xt: 'ovChg',
        vis: ecBars(r.map(x => [x.m, colorOf(x.m), x.b[k], pc(x.b[k])])) }); };
    const out = [card(0, 'eq', { img: 'sec2-pf.jpg', ic: 'data-pie' })];
    const ch = rows.filter(x => x.a && x.a.eq != null && x.b.eq != null).map(x => ({ m: x.m, a: x.a.eq, b: x.b.eq, d: x.b.eq - x.a.eq, x: x.a.eqX != null && x.b.eqX != null ? x.b.eqX - x.a.eqX : null })).sort((x, y) => Math.abs(y.d) - Math.abs(x.d));
    if (ch.length) { const c = ch[0], RF = inReform(q1) || inReform(q0);
      out.push(ecCard({ k: 'pf1', more, sz: 'w', ic: 'arrow-trending', ey, q: Q4[1], big: pfPP(c.d), sub: `${esc(c.m)}: ${pc(c.a)} → ${pc(c.b)} · ${qLabel(q0)} → ${ql}${RF && c.x != null ? ` · ${pfcT('ref')} ${pfPP(c.x)}` : ''}`, info: I, xt: 'ovChg',
        vis: ecBars(ch.map(x => [x.m, x.d >= 0 ? 'var(--dpos)' : 'var(--dneg)', x.d, pfPP(x.d)])) })); }
    out.push(card(3, 'cash', { ic: 'savings' }));
    const nw = rows.map(x => ({ m: x.m, t: mgrTrades(x.m, q1) })).map(x => ({ m: x.m, n: x.t.nNew, e: x.t.nExit })).sort((a, b) => (b.n + b.e) - (a.n + a.e));
    if (nw.length) out.push(ecCard({ k: 'pf4', more, sz: 'w', ic: 'arrow-swap', ey, q: pfcT('qn'), big: `${esc(nw[0].m)} · ${nw[0].n} / ${nw[0].e}`, cls: 'sm', sub: `${pfcT('ne')} · ${qLabel(q0)} → ${ql}`, info: pfcT('in'), xt: 'ovChg',
      vis: ecBars(nw.map(x => [x.m, colorOf(x.m), x.n + x.e, `${x.n} / ${x.e}`])) }));
    el.className = 'hg jg'; el.style.margin = '6px 0 18px'; el.innerHTML = out.join(''); ecFold(el);
  } catch (e) { console.warn(e); }
}
function renderOverview() {
  const o = OT(), q1 = OV.q, q0 = q1 - 1;
  document.getElementById('ovTitle').textContent = o.title; document.getElementById('ovLead').textContent = o.lead;
  document.getElementById('detTitle').textContent = o.det; document.getElementById('detLead').textContent = o.detLead;
  const bar = document.getElementById('ovBar');
  bar.innerHTML = field(o.q, quarterSelect('ovQ', q1, 1)) + field(o.pl, seg('ovPl', [['II', 'II'], ['III', 'III']], OV.pl));
  bar.querySelector('#ovQ').onchange = e => { OV.q = +e.target.value; renderOverview(); };
  wireSegs(bar, { ovPl: v => { OV.pl = v; OV.sel = null; ovSave(); renderOverview(); } });
  // 1. kas pasikeitė
  document.getElementById('ovChgH').textContent = o.chgH(qLabel(q0), qLabel(q1));
  const cellD = (a, b) => { if (a == null || b == null) return '<td class="n">–</td>'; const d = b - a; return `<td class="n">${num(b, 1)} %<small class="${Math.abs(d) >= 2 ? (d > 0 ? 'pos' : 'neg') : ''}"> ${pp(d)}</small></td>`; };
  const trade = x => `<div class="ovtr">${esc(posLabel(x.s).slice(0, 60))} <small>${eur(x.trade)}</small></div>`;
  const RF = inReform(q1) || inReform(q0), KS = RF ? ['eq', 'eqX', 'liq', 'bd', 'alt', 'cash'] : ['eq', 'bd', 'alt', 'cash'];
  const ref = document.getElementById('ovRef'); ref.hidden = !RF; ref.textContent = RF ? o.ref : '';
  document.getElementById('ovChg').innerHTML = `<thead><tr><th>${o.thM}</th><th class="n">${o.thEq}</th>${RF ? `<th class="n">${o.thEqX}</th><th class="n">${o.thLiq}</th>` : ''}<th class="n">${o.thBd}</th><th class="n">${o.thAlt}</th><th class="n">${o.thCash}</th><th class="tr">${o.thBuy}</th><th class="tr">${o.thSell}</th><th class="n">${o.thNew}</th></tr></thead><tbody>`
    + MGRS.map(m => { const a = mgrMix(m, q0), b = mgrMix(m, q1); if (!b) return ''; const tr = mgrTrades(m, q1);
      return `<tr><td class="nm">${sw(m)}${m}</td>${KS.map(k => cellD(a && a[k], b[k])).join('')}<td class="tr">${tr.buy.map(trade).join('') || '–'}</td><td class="tr">${tr.sell.map(trade).join('') || '–'}</td><td class="n">${tr.nNew} / ${tr.nExit}</td></tr>`; }).join('') + '</tbody>';
  // 2. kuo išsiskiria
  document.getElementById('ovOutH').textContent = o.outH;
  const outs = ovOutliers(q1);
  document.getElementById('ovOut').innerHTML = outs.length ? outs.map((x, i) => `<li><button type="button" class="ovo" data-i="${i}" title="${o.toFund}">${x.html}</button><button type="button" class="ovg" data-i="${i}">${o.cmpG}</button></li>`).join('') : `<li>${o.outNone}</li>`;
  document.getElementById('ovOutN').textContent = o.outNote;
  document.getElementById('ovOut').querySelectorAll('.ovg').forEach(b => b.onclick = () => { const x = outs[+b.dataset.i]; OV.sel = FUNDS.filter(f => f.pl === OV.pl && ogOf(f) === x.g && f.q[q1]).map(f => f.c); ovSave(); renderCompare(); openPane('ovCmpH'); });
  document.getElementById('ovOut').querySelectorAll('.ovo').forEach(b => b.onclick = () => { const x = outs[+b.dataset.i]; ST.fund = x.f.c; ST.fq = x.f.q[q1] ? q1 : x.f.last; ST.pos = null; ST.ft = 'all'; save(); renderFund(); openPane('fcTitle'); });
  renderCompare(); pfCards(q1); try { pfHero(q1); } catch (e) { console.warn(e); }
}
function renderCompare() {
  const o = OT(), q1 = OV.q, live = FUNDS.filter(f => f.pl === OV.pl && f.q[q1]);
  if (!OV.sel || !OV.sel.some(c => live.some(f => f.c === c))) { const g0 = fundBy[ST.fund] && fundBy[ST.fund].pl === OV.pl ? ogOf(fundBy[ST.fund]) : ovGroups()[ovGroups().length - 1]; OV.sel = live.filter(f => ogOf(f) === g0).map(f => f.c); }
  const sel = OV.sel.map(c => fundBy[c]).filter(f => f && f.q[q1]);
  document.getElementById('ovCmpH').textContent = o.cmpH;
  const pick = document.getElementById('ovPick');
  pick.innerHTML = `<span class="field">${o.pickG}</span>${ovGroups().map(g => `<button type="button" class="chip" data-g="${g}" aria-pressed="${sel.length && sel.every(f => ogOf(f) === g) && live.filter(f => ogOf(f) === g).length === sel.length}">${esc(gLab(g))}</button>`).join('')}`
    + `<select id="ovAdd"><option value="">${o.pickAdd}</option>${live.filter(f => !OV.sel.includes(f.c)).map(f => `<option value="${f.c}">${esc(ovName(f))}</option>`).join('')}</select>`
    + `<div class="ovsel">${sel.map(f => `<span class="chip on">${sw(f.p)}${esc(ovName(f))} <button type="button" data-rm="${f.c}" aria-label="${o.rm}">×</button></span>`).join('')}</div>`;
  pick.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { OV.sel = live.filter(f => ogOf(f) === b.dataset.g).map(f => f.c); ovSave(); renderCompare(); });
  pick.querySelector('#ovAdd').onchange = e => { if (e.target.value) { OV.sel.push(e.target.value); ovSave(); renderCompare(); } };
  pick.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { OV.sel = OV.sel.filter(c => c !== b.dataset.rm); ovSave(); renderCompare(); });
  const tb = document.getElementById('ovCmp');
  if (sel.length < 2) { tb.innerHTML = `<tbody><tr><td>${o.none}</td></tr></tbody>`; return; }
  const M = sel.map(f => ({ f, a: ovMetrics(f, q1), b: f.q[q1 - 1] ? ovMetrics(f, q1 - 1) : null }));
  const rows = [['eq', 1, true], ...(inReform(q1) || inReform(q1 - 1) ? [['eqX', 1, true], ['liq', 1, true]] : []), ['bd', 1, true], ['alt', 1, true], ['cash', 1, true], ['glob', 1, true], ['r_na', 1, true], ['r_eu', 1, true], ['em', 1, true], ['r_baltic', 1, true], ['idx', 0, true], ['ter', 2, false], ['fee', 2, false], ['cost', 2, false], ['ytm', 2, false], ['md', 1, false], ['n', 0, false], ['top', 1, false], ['xh'], ...RX_KEYS.map(k => ['x_' + k, 1, true])];
  tb.innerHTML = `<thead><tr><th></th>${M.map(x => `<th class="n">${sw(x.f.p)}${esc(ovName(x.f))}</th>`).join('')}</tr></thead><tbody>`
    + rows.map(([k, d, isPct]) => { if (k === 'xh') return `<tr class="ovsec"><td colspan="${M.length + 1}">${o.m.xh}, %</td></tr>`; const vs = M.map(x => x.a[k]).filter(v => v != null), hi = Math.max(...vs), lo = Math.min(...vs);
      return `<tr><td>${o.m[k]}${isPct ? ', %' : k === 'ter' || k === 'ytm' || k === 'fee' || k === 'cost' ? ', %' : k === 'md' ? (lang === 'lt' ? ', m.' : ', yrs') : ''}</td>` + M.map(x => { const v = x.a[k]; if (v == null) return '<td class="n na">–</td>';
        const dv = x.b && x.b[k] != null && isPct ? v - x.b[k] : null, ex = vs.length > 2 && (v === hi || v === lo) && hi - lo > (isPct ? 2 : 0.0001);
        return `<td class="n${ex ? (v === hi ? ' hi' : ' lo') : ''}"${k === 'top' ? ` title="${esc(x.a.topN)}"` : ''}>${num(v, d)}${dv != null && Math.abs(dv) >= 0.5 ? `<small> ${pp(dv)}</small>` : ''}</td>`; }).join('') + '</tr>'; }).join('') + '</tbody>';
  /* kaip išskaidyti pasaulio fondai: kiek jų vertės pagal Morningstar sudėtį, kiek – apytiksliais MSCI svoriais */
  const ms = M.reduce((t, x) => t + x.a.rxMs, 0), ix = M.reduce((t, x) => t + x.a.rxIdx, 0), L = lang === 'lt';
  const cov = ms + ix > 0.05 ? (L ? ` Šį ketvirtį pagal tikrąją sudėtį išskaidyta ${num(ms / (ms + ix) * 100, 0)} % tokių fondų vertės${ix > 0.05 ? ', likusi dalis – apytiksliais MSCI ACWI / World svoriais' : ''}.` : ` This quarter ${num(ms / (ms + ix) * 100, 0)} % of such funds’ value is split by actual holdings${ix > 0.05 ? ', the rest with approximate MSCI ACWI / World weights' : ''}.`) : '';
  document.getElementById('ovCmpNote').textContent = (L
    ? 'Paskutinis blokas „išskaidžius pasaulio fondus“ – tikroji akcijų ekspozicija: tiesioginės akcijos pagal emitento šalį, regioniniai fondai pagal savo regioną, o pasaulio (MSCI World, ACWI ir pan.) ir kiti nepriskirti akcijų fondai išskaidyti pagal jų pačių sudėtį (© Morningstar). Šio bloko suma = akcijų dalis. Morningstar „išsivysčiusi Azija“ (Taivanas, P. Korėja, Honkongas, Singapūras) pasaulio su EM fonduose priskirta besivystančioms rinkoms, nes MSCI Taivaną ir Korėją laiko besivystančiomis. Viršutinės lentelės eilutės nepakeistos.'
    : 'Last block “with global funds split” – actual equity exposure: direct shares by issuer country, regional funds by their region, and global (MSCI World, ACWI etc.) and other unassigned equity funds split by their own holdings (© Morningstar). This block adds up to the equity share. Morningstar “Asia developed” (Taiwan, South Korea, Hong Kong, Singapore) in global funds that include EM is counted as emerging markets, as MSCI classifies Taiwan and Korea as EM. The rows above are unchanged.') + cov;
}
/* ---------- 6. Indeksiniai ir aktyvūs fondai (savininkas 2026-11-16: „ar labiau tampame indeksiniais, ar mažiau“) ----------
   Klasifikacija – data/fund_attributes.csv stulpelis approach (index / active), sutikrinta su Morningstar „Index Fund“ požymiu
   (2026-11-16: 390 ISIN – nė vieno nesutapimo). Kiekviena LB ataskaitos pozicija patenka į vieną iš 4 dalių:
   index – indeksinis fondas / ETF, active – aktyvus fondas, und – fondas be klasifikacijos, dir – tiesioginė investicija
   (akcija, obligacija, pinigai, indėlis, išvestinė). Visos keturios dalys = 100 % pozicijų vertės. */
const ixCls = s => s.t !== 'f' ? 'dir' : s.a && (s.a.ap === 'index' || s.a.ap === 'active') ? s.a.ap : 'und';
const IXS = {
  lt: { title: 'Indeksiniai ir aktyvūs fondai', nav: 'Indeksiniai fondai',
    lead: 'Kokia valdytojų ir fondų portfelio dalis investuota per indeksinius fondus (ETF ir indeksinius investicinius fondus), kokia – per aktyviai valdomus fondus ir kokia laikoma tiesiogiai (akcijos, obligacijos, indėliai). Lyginami visi valdytojai ir jų fondai kiekvieno ketvirčio pabaigoje – matyti, ar valdytojas tampa labiau ar mažiau indeksinis.',
    metric: 'Rodiklis', period: 'Ketvirčiai', view: 'Rodyti', mgr: 'Valdytojas', all: 'Visi',
    pYe: 'Metų pabaigos', pL8: 'Paskutiniai 8', pAll: 'Visi', vMgr: 'Valdytojus', vFund: 'Valdytojus ir fondus', vGrp: 'Amžiaus grupes',
    avgMkt: 'Rinkos vidurkis (visi valdytojai)', avgGrp: 'Grupės vidurkis (visi valdytojai)', grpH: g => `Grupė: ${g}`,
    thr: 'Strategijos ribos (aktyvių dalis tarp fondų)', thrP: 'pasyvi iki', thrE: 'enhanced iki', thrA: 'aktyvi nuo', thS: 'Strategija', thA: 'Aktyvių dalis tarp fondų',
    st: { p: 'Pasyvi', e: 'Enhanced', m: 'Tarpinė', a: 'Aktyvi' },
    stNote: (a, b, c, q) => `Strategija – pagal aktyvių fondų dalį tarp visų fondų (aktyvūs ÷ (indeksiniai + aktyvūs)) ${q}: iki ${a} % – pasyvi, ${a}–${b} % – enhanced (artima indeksui), ${b}–${c} % – tarpinė, nuo ${c} % – aktyvi. Ribas galima keisti viršuje. Tiesioginės investicijos (akcijos, obligacijos) į šį santykį neįeina.`,
    det: 'Spustelėkite eilutę – pamatysite, kas sudaro indeksinę ir aktyvią dalį', detD: 'Tiesioginės investicijos', detNone: 'nėra',
    m: { idx: 'Indeksiniai fondai, % portfelio', act: 'Aktyvūs fondai, % portfelio', dir: 'Tiesioginės investicijos, % portfelio', und: 'Neklasifikuoti fondai, % portfelio', idxF: 'Indeksinių dalis tarp visų fondų, %', actF: 'Aktyvių dalis tarp visų fondų, %', idxEq: 'Akcijos per indeksinius fondus, % visų akcijų' },
    mS: { idx: 'Indeksiniai fondai', act: 'Aktyvūs fondai', dir: 'Tiesioginės investicijos', und: 'Neklasifikuoti fondai', idxF: 'Indeksinių dalis tarp fondų', actF: 'Aktyvių dalis tarp fondų', idxEq: 'Akcijos per indeksinius fondus' },
    chartH: m => `${m}: valdytojai kiekvieno ketvirčio pabaigoje`, tblH: m => `${m}: visi valdytojai ir fondai`,
    meta: (pl, a, b) => `${pl} pakopa · ${a} – ${b} · valdytojo reikšmė = visų jo pakopos fondų suma (svertinė pagal turtą)`,
    thName: 'Valdytojas / fondas', thD: 'Pokytis, p. p.', thDw: (a, b) => `Pokytis nuo ${a} iki ${b}, procentiniais punktais`,
    note: 'Dalis = pozicijų vertė ÷ visų fondo pozicijų vertė ketvirčio pabaigoje (LB ataskaitos). Valdytojo eilutė – visų jo tos pakopos fondų sumos (didesnis fondas sveria daugiau). „–“ – fondo tą ketvirtį nebuvo. Pokytis – paskutinio ir pirmo rodomo ketvirčio skirtumas; jis rodo ir sprendimus, ir rinkų judėjimą (pvz. pakilus akcijoms, akcijų ETF dalis auga ir be pirkimų).',
    mixH: q => `Iš ko susideda 100 % portfelio, ${q}`, mixQ: 'Ketvirtis', mixQ0: 'Pokytis nuo', dH: 'Indeksinių fondų dalies pokytis, p. p.', dYtd: q => `nuo metų pradžios (${q})`, dY: q => `per metus (${q})`, dC: q => `nuo ${q}`,
    g: { idx: 'Indeksiniai fondai', act: 'Aktyvūs fondai', und: 'Neklasifikuoti fondai', dir: 'Tiesioginės investicijos', tot: 'Iš viso' },
    c: { i_eq: 'akcijų', i_bd: 'obligacijų', i_ot: 'kiti', a_eq: 'akcijų', a_bd: 'obligacijų', a_alt: 'alternatyvūs', a_ot: 'pinigų rinkos ir kiti', und: 'fondai', d_e: 'akcijos', d_b: 'obligacijos', d_c: 'pinigai ir indėliai', d_d: 'išvestinės', tot: '' },
    mixNote: 'Visos dalys – % fondo (valdytojo) portfelio vertės; eilutės suma = 100 %. Alternatyvūs – privataus kapitalo, nekilnojamojo turto, infrastruktūros ir kiti nelikvidūs fondai (LB KIS tipai 5–7); jie visada aktyvūs, išskyrus kelis kotiruojamus NT indekso ETF. „Pinigų rinkos ir kiti“ – pinigų rinkos fondai ir fondai be turto klasės.',
    howH: 'Kas šiame puslapyje laikoma indeksiniu fondu',
    how: [
      ['Pagrindinė taisyklė', 'Indeksinis fondas – fondas, kurio tikslas yra atkartoti konkretų indeksą (beveik visi ETF ir indeksiniai investiciniai fondai, pvz. „iShares Core MSCI World“, „SEB Global All Countries Exposure“, „Amundi Index MSCI World SRI PAB“). Indeksu laikomas ir taisyklėmis paremtas indeksas: ESG / „Screened“ / „Paris-Aligned“, faktorių (Value, Momentum, Min. Volatility), sektorių, šalių ir obligacijų indeksai.'],
      ['Kas laikoma aktyviu', 'Fondas, kurio valdytojas pats renkasi investicijas ir nesiekia atkartoti indekso, net jei su juo lygina rezultatus. Aktyvūs ir vadinamieji „patobulinto indekso“ (enhanced index) fondai (pvz. „JPM Research Enhanced Index Equity Active ETF“, „Nordea BetaPlus Enhanced“), aktyvūs ETF (pvz. „Robeco 3D“), visi privataus kapitalo, nekilnojamojo turto ir infrastruktūros fondai.'],
      ['Kas nepatenka nei į vieną', 'Tiesioginės investicijos – valdytojo pačio pirktos akcijos, obligacijos, indėliai, pinigai ir išvestinės priemonės. Todėl „indeksiniai“ + „aktyvūs“ ≠ 100 %: likusi dalis daugiausia tiesioginės obligacijos ir pinigai. Pavyzdys – SEB pensija 58+ (III pakopa) 2026 m. III ketv.: indeksiniai fondai 32,86 % (obligacijų 27,47 %, akcijų 5,39 %), aktyvūs fondai 43,46 % (visi – obligacijų fondai), tiesioginės obligacijos 23,37 %, pinigai 0,31 %.'],
      ['Svarbu skaitant', 'Tiesiogiai turimos akcijos nėra nei indeksinės, nei aktyvios – iš LB duomenų negalima pasakyti, ar valdytojas jas renkasi, ar atkartoja indeksą. Todėl valdytojas, perkantis akcijas tiesiogiai (pvz. Swedbank), turi mažesnę „indeksinių fondų“ dalį, nors tai nebūtinai reiškia aktyvesnį valdymą. Dalis keičiasi ir be sprendimų – kai indeksiniai fondai pabrangsta daugiau nei kitas turtas.'],
      ['Duomenų šaltiniai', 'Pozicijos ir vertės – Lietuvos banko ketvirtinės pensijų fondų investicijų ataskaitos (2019 m. III ketv. → dabar). Kiekvieno fondo „indeksinis / aktyvus“ požymis – fondų dokumentai ir justETF (data/fund_attributes.csv), 2026-11-16 sutikrintas su Morningstar požymiu „Index Fund“: visi 390 fondų su ISIN, kuriuos Morningstar atpažįsta, klasifikuoti vienodai. Fondai be ISIN (privataus kapitalo ir pan.) – pagal pobūdį (visada aktyvūs).'],
      ['Neklasifikuoti fondai', 'Fondai, kurių nepavyko patikimai identifikuoti (pvz. LB ataskaitoje nurodytas ISIN priklauso kitam fondui nei nurodytas pavadinimas). Jie rodomi atskirai ir neįskaičiuojami nei į indeksinius, nei į aktyvius; jų dalis daugumoje ketvirčių mažesnė nei 1 %.'],
      ['Tik Lietuva', 'Skaičiuojama tik Lietuvos II ir III pakopos fondams – Latvijos ir Estijos fondų visų pozicijų duomenų neturime.']],
    listH: q => `Visi fondai portfeliuose ir jų klasifikacija, ${q}`, listMeta: (pl, m, n) => `${pl} pakopa · ${m} · ${n} fondų`,
    lc: { pos: 'Fondas', isin: 'ISIN', grp: 'Turto klasė', cls: 'Klasifikacija', val: 'Vertė, €', w: 'Dalis portfelio', nm: 'Laiko fondų' },
    cl: { index: 'Indeksinis', active: 'Aktyvus', und: 'Neklasifikuotas', dir: 'Tiesioginė' },
    gr: { eq: 'Akcijos', bd: 'Obligacijos', cash: 'Pinigų rinka', alt: 'Alternatyvūs', der: 'Išvestinės', oth: 'Kita' },
    listNote: 'Dalis portfelio – pozicijos vertė ÷ visų pasirinktų fondų pozicijų vertė. Pasirinkus valdytoją – tik jo fondai.',
    src: 'Šaltinis: Lietuvos banko ketvirtinės pensijų fondų investicijų ataskaitos (https://www.lb.lt/lt/pensiju-fondai-1); fondų požymiai – data/fund_attributes.csv (fondų dokumentai, justETF; indeksinis/aktyvus sutikrintas su Morningstar „Index Fund“).' },
  en: { title: 'Index and active funds', nav: 'Index funds',
    lead: 'How much of each manager’s and fund’s portfolio is invested through index funds (ETFs and index mutual funds), how much through actively managed funds, and how much is held directly (shares, bonds, deposits). All managers and their funds are compared at each quarter end, so you can see whether a manager is becoming more or less index-based.',
    metric: 'Indicator', period: 'Quarters', view: 'Show', mgr: 'Manager', all: 'All',
    pYe: 'Year ends', pL8: 'Last 8', pAll: 'All', vMgr: 'Managers', vFund: 'Managers and funds', vGrp: 'Age groups',
    avgMkt: 'Market average (all managers)', avgGrp: 'Group average (all managers)', grpH: g => `Group: ${g}`,
    thr: 'Strategy thresholds (active share of funds)', thrP: 'passive up to', thrE: 'enhanced up to', thrA: 'active from', thS: 'Strategy', thA: 'Active share of funds',
    st: { p: 'Passive', e: 'Enhanced', m: 'In between', a: 'Active' },
    stNote: (a, b, c, q) => `Strategy – by the share of active funds among all funds (active ÷ (index + active)) ${q}: up to ${a} % – passive, ${a}–${b} % – enhanced (close to index), ${b}–${c} % – in between, from ${c} % – active. The thresholds can be changed above. Direct holdings (shares, bonds) are not part of this ratio.`,
    det: 'Click a row to see what makes up the index and the active part', detD: 'Direct holdings', detNone: 'none',
    m: { idx: 'Index funds, % of portfolio', act: 'Active funds, % of portfolio', dir: 'Direct holdings, % of portfolio', und: 'Unclassified funds, % of portfolio', idxF: 'Index share of all funds, %', actF: 'Active share of all funds, %', idxEq: 'Equities via index funds, % of all equities' },
    mS: { idx: 'Index funds', act: 'Active funds', dir: 'Direct holdings', und: 'Unclassified funds', idxF: 'Index share of funds', actF: 'Active share of funds', idxEq: 'Equities via index funds' },
    chartH: m => `${m}: managers at each quarter end`, tblH: m => `${m}: all managers and funds`,
    meta: (pl, a, b) => `Pillar ${pl} · ${a} – ${b} · manager value = sum of all its funds in the pillar (asset-weighted)`,
    thName: 'Manager / fund', thD: 'Change, pp', thDw: (a, b) => `Change from ${a} to ${b}, percentage points`,
    note: 'Share = value of holdings ÷ value of all the fund’s holdings at quarter end (Bank of Lithuania reports). The manager row sums all its funds in the pillar (a larger fund weighs more). “–” – the fund did not exist that quarter. Change = last minus first quarter shown; it reflects both decisions and market moves (e.g. when equities rise, the equity ETF share grows without any purchases).',
    mixH: q => `What makes up 100 % of the portfolio, ${q}`, mixQ: 'Quarter', mixQ0: 'Change since', dH: 'Change in index fund share, pp', dYtd: q => `year to date (${q})`, dY: q => `over the year (${q})`, dC: q => `since ${q}`,
    g: { idx: 'Index funds', act: 'Active funds', und: 'Unclassified funds', dir: 'Direct holdings', tot: 'Total' },
    c: { i_eq: 'equity', i_bd: 'bond', i_ot: 'other', a_eq: 'equity', a_bd: 'bond', a_alt: 'alternatives', a_ot: 'money market and other', und: 'funds', d_e: 'shares', d_b: 'bonds', d_c: 'cash and deposits', d_d: 'derivatives', tot: '' },
    mixNote: 'All parts are % of the fund’s (manager’s) portfolio value; each row sums to 100 %. Alternatives – private equity, real estate, infrastructure and other illiquid funds (Bank of Lithuania CIU types 5–7); they are always active except a few listed real-estate index ETFs. “Money market and other” – money market funds and funds without an asset class.',
    howH: 'What this page counts as an index fund',
    how: [
      ['Main rule', 'An index fund is a fund whose objective is to replicate a specific index (almost all ETFs and index mutual funds, e.g. “iShares Core MSCI World”, “SEB Global All Countries Exposure”, “Amundi Index MSCI World SRI PAB”). Rules-based indices count too: ESG / “Screened” / “Paris-Aligned”, factor (Value, Momentum, Min. Volatility), sector, country and bond indices.'],
      ['What counts as active', 'A fund whose manager picks the investments and does not aim to replicate an index, even if it compares its results with one. “Enhanced index” funds (e.g. “JPM Research Enhanced Index Equity Active ETF”, “Nordea BetaPlus Enhanced”), active ETFs (e.g. “Robeco 3D”) and all private equity, real estate and infrastructure funds are active.'],
      ['What is in neither', 'Direct holdings – shares, bonds, deposits, cash and derivatives bought by the manager itself. Hence “index” + “active” ≠ 100 %: the rest is mostly direct bonds and cash. Example – SEB pensija 58+ (pillar III), Q3 2026: index funds 32.86 % (bond 27.47 %, equity 5.39 %), active funds 43.46 % (all bond funds), direct bonds 23.37 %, cash 0.31 %.'],
      ['Read with care', 'Directly held shares are neither index nor active – the Bank of Lithuania data cannot show whether the manager picks them or replicates an index. A manager that buys shares directly (e.g. Swedbank) therefore has a lower “index funds” share, which does not necessarily mean more active management. The share also moves without decisions – when index funds rise more than other assets.'],
      ['Data sources', 'Holdings and values – Bank of Lithuania quarterly pension fund investment reports (Q3 2019 → now). Each fund’s “index / active” attribute – fund documents and justETF (data/fund_attributes.csv), checked on 2026-11-16 against the Morningstar “Index Fund” attribute: all 390 funds with an ISIN known to Morningstar are classified the same way. Funds without an ISIN (private equity etc.) – by their nature (always active).'],
      ['Unclassified funds', 'Funds that could not be identified reliably (e.g. the ISIN in the Bank of Lithuania report belongs to a different fund than the name given). They are shown separately and counted neither as index nor as active; their share is below 1 % in most quarters.'],
      ['Lithuania only', 'Calculated only for Lithuanian pillar II and III funds – we have no full holdings data for Latvian and Estonian funds.']],
    listH: q => `All funds in the portfolios and their classification, ${q}`, listMeta: (pl, m, n) => `Pillar ${pl} · ${m} · ${n} funds`,
    lc: { pos: 'Fund', isin: 'ISIN', grp: 'Asset class', cls: 'Classification', val: 'Value, €', w: 'Share of portfolio', nm: 'Held by funds' },
    cl: { index: 'Index', active: 'Active', und: 'Unclassified', dir: 'Direct' },
    gr: { eq: 'Equity', bd: 'Bonds', cash: 'Money market', alt: 'Alternatives', der: 'Derivatives', oth: 'Other' },
    listNote: 'Share of portfolio – holding value ÷ value of all holdings of the selected funds. When a manager is selected – only its funds.',
    src: 'Source: Bank of Lithuania quarterly pension fund investment reports (https://www.lb.lt/lt/pensiju-fondai-1); fund attributes – data/fund_attributes.csv (fund documents, justETF; index/active checked against Morningstar “Index Fund”).' } };
const IXT = () => IXS[lang] || IXS.en;
const IX_KEYS = ['idx', 'act', 'dir', 'und', 'idxF', 'actF', 'idxEq'];
const IXOPEN = new Set();
const ixThr = () => { const d = [20, 30, 40], v = Array.isArray(ST.ixT) && ST.ixT.length === 3 && ST.ixT.every(x => isFinite(x)) ? ST.ixT : d; return v; };
const ixStrat = a => { if (a == null) return null; const [p, e, c] = ixThr(); return a < p ? 'p' : a < e ? 'e' : a < c ? 'm' : 'a'; };
const IX_MIX = [['idx', ['i_eq', 'i_bd', 'i_ot']], ['act', ['a_eq', 'a_bd', 'a_alt', 'a_ot']], ['und', ['und']], ['dir', ['d_e', 'd_b', 'd_c', 'd_d']], ['tot', ['tot']]];
function ixSums(funds, qi) {                // pozicijų vertės pagal dalį → { tot, idx, act, und, dir, eq, i_eq, ... }
  const o = { tot: 0, idx: 0, act: 0, und: 0, dir: 0, eq: 0, i_eq: 0, i_bd: 0, i_ot: 0, a_eq: 0, a_bd: 0, a_alt: 0, a_ot: 0, d_e: 0, d_b: 0, d_c: 0, d_d: 0, n: 0 };
  funds.forEach(f => { const m = f.q[qi]; if (!m) return; o.n++;
    m.forEach((x, si) => { const s = S[si], c = ixCls(s), b = bucket(s), v = x.v; o.tot += v; o[c] += v; if (b === 'eq') o.eq += v;
      if (c === 'index') o.idx += v, o[b === 'eq' ? 'i_eq' : b === 'bd' ? 'i_bd' : 'i_ot'] += v;
      else if (c === 'active') o.act += v, o[b === 'eq' ? 'a_eq' : b === 'bd' ? 'a_bd' : b === 'alt' ? 'a_alt' : 'a_ot'] += v;
      else if (c === 'dir') o[{ e: 'd_e', b: 'd_b', c: 'd_c' }[s.t] || 'd_d'] += v; }); });
  o.index = o.idx; o.active = o.act; return o;
}
function ixVal(o, k) {                      // rodiklis, % (null – nėra duomenų)
  if (!o || !o.n || !o.tot) return null;
  if (k === 'idxF') return o.idx + o.act > 0 ? o.idx / (o.idx + o.act) * 100 : null;
  if (k === 'actF') return o.idx + o.act > 0 ? o.act / (o.idx + o.act) * 100 : null;
  if (k === 'idxEq') return o.eq > 0 ? o.i_eq / o.eq * 100 : null;
  return o[k] / o.tot * 100;
}
function ixQs() { const all = Q.map((_, i) => i); return ST.ixp === 'all' ? all : ST.ixp === 'l8' ? all.slice(-8) : all.filter(i => Q[i].slice(5, 7) === '12' || i === NQ - 1); }
function ixRows(qis) {                      // [{ key, name, mgr, f, funds, kind: mgr|fund|avg|gh, kp, kt }] – kp/kt: rakto stulpelis Excel lapuose „Pozicijos“ / „Fondų sumos“
  const t = IXT(), pf = FUNDS.filter(f => f.pl === ST.ixpl && qis.some(q => f.q[q])), out = [], fName = f => ST.ixpl === 'III' ? fundNameP(f) : fundName(f);
  const mkt = { key: ST.ixpl, name: t.avgMkt, mgr: null, f: null, funds: pf, kind: 'avg', kp: 'C', kt: 'C' };
  if (ST.ixv === 'grp') {
    const groups = [...new Set(pf.map(ogOf))].sort((a, b) => (a === 'turto' ? '0' : a).localeCompare(b === 'turto' ? '0' : b));
    groups.forEach(g => { const gf = pf.filter(f => ogOf(f) === g).sort((a, b) => a.p.localeCompare(b.p) || fName(a).localeCompare(fName(b)));
      out.push({ key: g, name: t.grpH(gLab(g)), kind: 'gh', funds: [] });
      gf.forEach(f => out.push({ key: f.c, name: fName(f), mgr: f.p, f, funds: [f], kind: 'fund', kp: 'D', kt: 'D', hl: ST.ixmgr !== 'all' && f.p === ST.ixmgr }));
      out.push({ key: 'G ' + g, name: t.avgGrp, mgr: null, f: null, funds: gf, kind: 'avg', kp: 'M', kt: 'G' }); });
    out.push(mkt); return out;
  }
  MGRS.filter(m => ST.ixmgr === 'all' || m === ST.ixmgr).forEach(m => {
    const mf = pf.filter(f => f.p === m); if (!mf.length) return;
    out.push({ key: m, name: m, mgr: m, f: null, funds: mf, kind: 'mgr', kp: 'B', kt: 'B' });
    if (ST.ixv === 'fund') mf.slice().sort((a, b) => (a.g || '').localeCompare(b.g || '') || fName(a).localeCompare(fName(b))).forEach(f => out.push({ key: f.c, name: fName(f), mgr: m, f, funds: [f], kind: 'fund', kp: 'D', kt: 'D' }));
  });
  out.push(mkt); return out;
}
const ixNameCell = r => r.kind === 'fund' ? `<span class="ixf">${r.hl ? `<b>${esc(r.name)}</b>` : esc(r.name)}</span>` : r.kind === 'avg' ? `<i>${esc(r.name)}</i>` : `${sw(r.mgr)}<b>${esc(r.name)}</b>`;
const ixTrCls = r => r.kind === 'fund' ? (r.hl ? ' class="ixhl"' : '') : r.kind === 'avg' ? ' class="ixavg"' : ' class="ixm"';
const ixPct = v => v == null ? '–' : num(v, 2) + pctSfx();
const ixPp = v => v == null ? '–' : (v > 0 ? '+' : v < 0 ? '−' : '') + num(Math.abs(v), 2);
function renderIx() {
  const t = IXT();
  ST.ixpl = ['II', 'III'].includes(ST.ixpl) ? ST.ixpl : 'II'; ST.ixm = IX_KEYS.includes(ST.ixm) ? ST.ixm : 'idx'; ST.ixp = ['ye', 'l8', 'all'].includes(ST.ixp) ? ST.ixp : 'ye';
  ST.ixv = ['fund', 'grp'].includes(ST.ixv) ? ST.ixv : 'mgr'; if (ST.ixmgr !== 'all' && !MGRS.includes(ST.ixmgr)) ST.ixmgr = 'all'; if (!(ST.ixq >= 0 && ST.ixq < NQ)) ST.ixq = NQ - 1;
  document.getElementById('ixTitle').textContent = t.title; document.getElementById('ixLead').textContent = t.lead;
  const bar = document.getElementById('ixBar');
  bar.innerHTML = field(T().pillar, seg('ixpl', [['II', 'II'], ['III', 'III']], ST.ixpl))
    + field(t.metric, `<select id="ixM">${IX_KEYS.map(k => `<option value="${k}"${k === ST.ixm ? ' selected' : ''}>${t.m[k]}</option>`).join('')}</select>`)
    + field(t.period, seg('ixp', [['ye', t.pYe], ['l8', t.pL8], ['all', t.pAll]], ST.ixp))
    + field(t.view, seg('ixv', [['mgr', t.vMgr], ['fund', t.vFund], ['grp', t.vGrp]], ST.ixv))
    + field(t.mgr, `<select id="ixMg"><option value="all">${t.all}</option>${MGRS.map(m => `<option${m === ST.ixmgr ? ' selected' : ''}>${m}</option>`).join('')}</select>`);
  const th = ixThr();
  bar.insertAdjacentHTML('beforeend', `<span class="field ixthr">${t.thr}: ${t.thrP} <input type="number" min="0" max="100" step="1" data-i="0" value="${th[0]}"> %, ${t.thrE} <input type="number" min="0" max="100" step="1" data-i="1" value="${th[1]}"> %, ${t.thrA} <input type="number" min="0" max="100" step="1" data-i="2" value="${th[2]}"> %</span>`);
  bar.querySelectorAll('.ixthr input').forEach(inp => inp.addEventListener('change', () => { const v = ixThr().slice(); v[+inp.dataset.i] = Math.max(0, Math.min(100, +inp.value || 0)); ST.ixT = v; go(); }));
  const go = () => { save(); renderIx(); };
  wireSegs(bar, { ixpl: v => { ST.ixpl = v; go(); }, ixp: v => { ST.ixp = v; go(); }, ixv: v => { ST.ixv = v; go(); } });
  bar.querySelector('#ixM').addEventListener('change', e => { ST.ixm = e.target.value; go(); });
  bar.querySelector('#ixMg').addEventListener('change', e => { ST.ixmgr = e.target.value; go(); });
  const qis = ixQs(), k = ST.ixm, rows = ixRows(qis), q0 = qis[0], q1 = qis[qis.length - 1];
  // grafikas: valdytojai, visi ketvirčiai tarp pirmo ir paskutinio rodomo
  const span = Q.map((_, i) => i).filter(i => i >= q0 && i <= q1);
  const series = (ST.ixv === 'grp' ? (() => { const sv = ST.ixv; ST.ixv = 'mgr'; const rr = ixRows(qis); ST.ixv = sv; return rr; })() : rows).filter(r => r.kind === 'mgr' || r.kind === 'avg').map(r => ({ provider: r.mgr || 'avg', label: r.mgr || r.name, color: r.mgr ? undefined : 'var(--text-2)', dash: r.mgr ? '' : '5 4', points: span.map(q => [QDAY[q], ixVal(ixSums(r.funds, q), k)]).filter(p => p[1] != null) }));
  document.getElementById('ixChartH').textContent = t.chartH(t.mS[k]);
  document.getElementById('ixChartMeta').textContent = t.meta(ST.ixpl, qLabel(q0), qLabel(q1));
  const el = document.getElementById('ixChart');
  drawLineChart(el, series, QDAY[q0], QDAY[q1], { fmt: v => num(v, 2) + pctSfx(), axisUnit: '%' });
  const lastOf = r => { const p = r.points[r.points.length - 1]; return p ? p[1] : null; };
  document.getElementById('ixLegend').innerHTML = series.map(r => `<span><i style="background:${r.color || colorOf(r.provider)}"></i>${esc(r.label)} <b>${ixPct(lastOf(r))}</b></span>`).join('');
  // lentelė: valdytojai (+ fondai) × ketvirčiai
  document.getElementById('ixTblH').textContent = t.tblH(t.mS[k]);
  document.getElementById('ixTblMeta').textContent = t.meta(ST.ixpl, qLabel(q0), qLabel(q1));
  const vals = rows.map(r => r.kind === 'gh' ? [] : qis.map(q => ixVal(ixSums(r.funds, q), k)));
  const nC = qis.length + 4;
  document.getElementById('ixTable').innerHTML = `<thead><tr><th>${t.thName}</th>${qis.map(q => `<th class="num">${qLabel(q)}</th>`).join('')}<th class="num" title="${esc(t.thDw(qLabel(q0), qLabel(q1)))}">${t.thD}</th><th class="num">${t.thA}, ${qLabel(q1)}</th><th>${t.thS}</th></tr></thead><tbody>`
    + rows.map((r, i) => { if (r.kind === 'gh') return `<tr class="ixgh"><th colspan="${nC}">${esc(r.name)}</th></tr>`;
      const v = vals[i], a = v[0], b = v[v.length - 1], d = a != null && b != null ? b - a : null, af = ixVal(ixSums(r.funds, q1), 'actF'), sk = ixStrat(af);
      return `<tr${ixTrCls(r)} data-ixk="${esc(r.kind + ':' + r.key)}" title="${esc(t.det)}" style="cursor:pointer"><td>${ixNameCell(r)}</td>${v.map(x => `<td class="num">${ixPct(x)}</td>`).join('')}<td class="num ${d > 0 ? 'pos' : d < 0 ? 'neg' : ''}">${ixPp(d)}</td><td class="num">${ixPct(af)}</td><td>${sk ? `<span class="ixc ixs-${sk}">${t.st[sk]}</span>` : '–'}</td></tr>`; }).join('') + '</tbody>';
  document.getElementById('ixTable').querySelectorAll('tr[data-ixk]').forEach(tr => tr.addEventListener('click', () => { IXOPEN.add(tr.dataset.ixk); ST.ixq = q1; save(); renderIxMix(); renderIxList(); document.getElementById('ixMixH').scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
  document.getElementById('ixNote').textContent = t.note + ' ' + t.stNote(...ixThr(), qLabel(q1)) + ' ' + t.det + '.';
  renderIxMix(); renderIxHow(); renderIxList();
}
function ixBases(qi) {                    // pokyčių bazės: praėjusių metų gruodis, prieš metus, pasirinktas ketvirtis
  const d = Q[qi], y = +d.slice(0, 4), ytd = Q.findIndex(x => x === `${y - 1}-12-31`), y1 = Q.findIndex(x => x === `${y - 1}${d.slice(4)}`);
  let c = ST.ixq0 == null ? Math.max(0, qi - 8) : +ST.ixq0; if (c >= qi) c = Math.max(0, qi - 1);
  return [ytd, y1, c];
}
const ixDelta = (funds, qi, b) => { if (b < 0 || b === qi) return null; const o = ixSums(funds, qi), o0 = ixSums(funds, b); return o.tot && o0.tot ? (o.idx / o.tot - o0.idx / o0.tot) * 100 : null; };
const ixPP = v => v == null ? '–' : (v > 0 ? '+' : '') + num(v, 2) + ' p. p.';
function renderIxMix() {
  const t = IXT(), qi = ST.ixq, rows = ixRows([qi]);
  document.getElementById('ixMixH').textContent = t.mixH(qLabel(qi));
  const bar = document.getElementById('ixMixBar');
  const B = ixBases(qi);
  bar.innerHTML = field(t.mixQ, quarterSelect('ixQ', qi, 0)) + field(t.mixQ0, quarterSelect('ixQ0', B[2], 0).replace(/<option value="(\d+)"/g, (x, i) => +i >= qi ? x + ' disabled' : x));
  bar.querySelector('#ixQ').addEventListener('change', e => { ST.ixq = +e.target.value; save(); renderIxMix(); renderIxList(); });
  bar.querySelector('#ixQ0').addEventListener('change', e => { ST.ixq0 = +e.target.value; save(); renderIxMix(); });
  const dL = [B[0] >= 0 ? t.dYtd(qLabel(B[0])) : t.dYtd('–'), B[1] >= 0 ? t.dY(qLabel(B[1])) : t.dY('–'), t.dC(qLabel(B[2]))];
  const head1 = `<tr><th rowspan="2">${t.thName}</th><th class="num ixg" colspan="3">${t.dH}</th>${IX_MIX.map(([g, cs]) => `<th class="num ixg" colspan="${cs.length + (cs.length > 1 ? 1 : 0)}">${t.g[g]}</th>`).join('')}</tr>`;
  const head2 = `<tr>${dL.map(x => `<th class="num">${x}</th>`).join('')}${IX_MIX.map(([g, cs]) => (cs.length > 1 ? [`<th class="num"><b>${t.g[g].split(' ')[0]}</b></th>`] : []).concat(cs.map(c => `<th class="num">${t.c[c] || '%'}</th>`)).join('')).join('')}</tr>`;
  const nCol = 4 + IX_MIX.reduce((n, [, cs]) => n + cs.length + (cs.length > 1 ? 1 : 0), 0);
  document.getElementById('ixMix').innerHTML = `<thead>${head1}${head2}</thead><tbody>` + rows.map(r => { if (r.kind === 'gh') return `<tr class="ixgh"><th colspan="${nCol}">${esc(r.name)}</th></tr>`;
    const o = ixSums(r.funds, qi); if (!o.tot) return ''; const id = r.kind + ':' + r.key, open = IXOPEN.has(id);
    const p = x => ixPct(x / o.tot * 100);
    return `<tr${ixTrCls(r)} data-ixk="${esc(id)}" title="${esc(t.det)}" style="cursor:pointer"><td>${open ? '▾' : '▸'} ${ixNameCell(r)}</td>` + B.map(b => `<td class="num"><b>${ixPP(ixDelta(r.funds, qi, b))}</b></td>`).join('') + IX_MIX.map(([g, cs]) => (cs.length > 1 ? [`<td class="num"><b>${p(o[g])}</b></td>`] : []).concat(cs.map(c => `<td class="num">${c === 'tot' ? p(o.tot) : c === 'und' ? p(o.und) : p(o[c])}</td>`)).join('')).join('') + '</tr>'
      + (open ? `<tr class="ixdet"><td colspan="${nCol}"><div class="ixwrap">${ixDetail(r.funds, qi)}</div></td></tr>` : ''); }).join('') + '</tbody>';
  const sc = document.getElementById('ixMix').closest('.scroll'); if (sc) document.querySelectorAll('#ixMix .ixwrap').forEach(d => { d.style.width = (sc.clientWidth - 24) + 'px'; });
  document.getElementById('ixMix').querySelectorAll('tr[data-ixk]').forEach(tr => tr.addEventListener('click', () => { const k = tr.dataset.ixk; if (IXOPEN.has(k)) IXOPEN.delete(k); else IXOPEN.add(k); renderIxMix(); }));
  document.getElementById('ixMixNote').textContent = t.mixNote + ' ' + t.det + '.';
}
function ixDetail(funds, qi) {             // išskleista eilutė: kiekvienos dalies fondai (ir tiesioginės pagal tipą), % portfelio
  const t = IXT(), m = new Map(); let tot = 0;
  funds.forEach(f => f.q[qi] && f.q[qi].forEach((x, si) => { tot += x.v; const s = S[si], c = ixCls(s), key = c === 'dir' ? 'dir:' + s.t : si;
    const o = m.get(key) || { c, s, v: 0, b: bucket(s) }; o.v += x.v; m.set(key, o); }));
  if (!tot) return '';
  const all = [...m.values()].sort((a, b) => b.v - a.v), w = v => ixPct(v / tot * 100);
  const lst = (it, dir) => `<ol>${it.map(o => `<li><span>${dir ? esc(T().types[o.s.t] ? T().types[o.s.t][0].toUpperCase() + T().types[o.s.t].slice(1) : o.s.t) : esc(posLabel(o.s))}</span><b>${w(o.v)}</b></li>`).join('')}</ol>`;
  const sum = it => it.reduce((a, o) => a + o.v, 0);
  const blk = (c, h) => { const it = all.filter(o => o.c === c);       // dalis → stulpeliai pagal turto grupę (akcijos, obligacijos, alternatyvūs, kita)
    const head = `<div class="ixch"><span class="ixc ixc-${c}">${h}</span> <b>${w(sum(it))}</b></div>`;
    if (!it.length) return `<div class="ixsec">${head}<p class="note">${t.detNone}</p></div>`;
    if (c === 'dir') return `<div class="ixsec">${head}<div class="ixdetw"><div class="ixcol">${lst(it, true)}</div></div></div>`;
    const bk = ['eq', 'bd', 'alt', 'cash', 'oth', 'der'].map(k => [k, it.filter(o => o.b === k)]).filter(([, x]) => x.length);
    return `<div class="ixsec">${head}<div class="ixdetw">${bk.map(([k, x]) => `<div class="ixcol"><div class="ixcg">${esc(t.gr[k] || k)} <b>${w(sum(x))}</b></div>${lst(x)}</div>`).join('')}</div></div>`; };
  return `${blk('index', t.g.idx)}${blk('active', t.g.act)}${all.some(o => o.c === 'und') ? blk('und', t.g.und) : ''}${blk('dir', t.detD)}`;
}
function renderIxHow() {
  const t = IXT();
  document.getElementById('ixHowH').textContent = t.howH;
  document.getElementById('ixHow').innerHTML = t.how.map(([h, p]) => `<p><b>${esc(h)}.</b> ${esc(p)}</p>`).join('');
}
function ixList(qi) {                       // visi fondai pasirinktuose portfeliuose: [{ s, si, v, nf }]
  const funds = FUNDS.filter(f => f.pl === ST.ixpl && f.q[qi] && (ST.ixmgr === 'all' || f.p === ST.ixmgr)), m = new Map(); let tot = 0;
  funds.forEach(f => f.q[qi].forEach((x, si) => { tot += x.v; if (S[si].t !== 'f') return; const o = m.get(si) || { s: S[si], si, v: 0, nf: 0 }; o.v += x.v; o.nf++; m.set(si, o); }));
  return { funds, tot, rows: [...m.values()].sort((a, b) => b.v - a.v) };
}
function renderIxList() {
  const t = IXT(), qi = ST.ixq, L = ixList(qi), c = t.lc;
  document.getElementById('ixListH').textContent = t.listH(qLabel(qi));
  document.getElementById('ixListMeta').textContent = t.listMeta(ST.ixpl, ST.ixmgr === 'all' ? t.all : ST.ixmgr, L.rows.length);
  document.getElementById('ixList').innerHTML = `<thead><tr><th>${c.pos}</th><th>${c.isin}</th><th>${c.grp}</th><th>${c.cls}</th><th class="num">${c.val}</th><th class="num">${c.w}</th><th class="num">${c.nm}</th></tr></thead><tbody>`
    + L.rows.map(o => { const k = ixCls(o.s); return `<tr><td>${esc(posLabel(o.s))}</td><td>${esc(o.s.isin || '')}</td><td>${t.gr[bucket(o.s)] || ''}</td><td><span class="ixc ixc-${k}">${t.cl[k]}</span></td><td class="num">${num(Math.round(o.v), 0)}</td><td class="num">${ixPct(L.tot ? o.v / L.tot * 100 : null)}</td><td class="num">${o.nf}</td></tr>`; }).join('') + '</tbody>';
  document.getElementById('ixListNote').textContent = t.listNote;
}
/* Excel įrodymų failai: lapas „Pozicijos“ (LB pozicijos, mėlyni duomenys, klasė index/active/und/dir), „Fondų sumos“; rezultatai – SUMIFS formulės */
function ixPosSheet(funds, qis, keep) {    // A ketvirtis, B valdytojas, C pakopa, D fondo kodas, E fondas, F pozicijos ID, G pozicija, H ISIN, I tipas (e/b/c/d/f), J turto grupė, K klasė, L vertė €, M amžiaus grupė
  const L = lang === 'lt', rows = [[L ? 'Pozicijos (Lietuvos banko ketvirtinės investicijų ataskaitos)' : 'Holdings (Bank of Lithuania quarterly investment reports)'], [IXT().src],
    L ? ['Ketvirtis', 'Valdytojas', 'Pakopa', 'Fondo kodas', 'Fondas', 'Pozicijos ID', 'Pozicija', 'ISIN', 'Tipas (e akcija, b obligacija, c pinigai, d išvestinė, f fondas)', 'Turto grupė (eq/bd/cash/alt/der/oth)', 'Klasė (index/active/und/dir)', 'Vertė, €', 'Amžiaus / turto grupė']
      : ['Quarter', 'Manager', 'Pillar', 'Fund code', 'Fund', 'Holding ID', 'Holding', 'ISIN', 'Type (e share, b bond, c cash, d derivative, f fund)', 'Asset group (eq/bd/cash/alt/der/oth)', 'Class (index/active/und/dir)', 'Value, €', 'Age / asset group']];
  funds.forEach(f => qis.forEach(qi => { if (!f.q[qi]) return; f.q[qi].forEach((x, si) => { const s = S[si]; if (keep && !keep(s)) return;
    rows.push([Q[qi], f.p, f.pl, f.c, fundName(f), si, posLabel(s), s.isin || '', s.t, bucket(s), ixCls(s), { t: 'n', v: x.v, z: '#,##0' }, 'G ' + ogOf(f)]); }); }));
  return rows;
}
function ixTotSheet(funds, qis) {
  const L = lang === 'lt', r = totSheet(funds, qis), fb = Object.fromEntries(funds.map(f => [f.c, f]));
  r[0].push(L ? 'Amžiaus / turto grupė' : 'Age / asset group'); r.slice(1).forEach(x => x.push('G ' + ogOf(fb[x[3]])));
  return [[L ? 'Fondų visų pozicijų sumos ketvirčio pabaigoje' : 'Sum of all fund holdings at quarter end'], [IXT().src], ...r];
}
const IXW = [{ wch: 11 }, { wch: 10 }, { wch: 6 }, { wch: 12 }, { wch: 30 }, { wch: 8 }, { wch: 44 }, { wch: 14 }, { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 14 }];
const IXTW = [{ wch: 11 }, { wch: 10 }, { wch: 6 }, { wch: 12 }, { wch: 30 }, { wch: 16 }, { wch: 12 }];
function ixMeth() {
  const t = IXT(), L = lang === 'lt';
  return [[L ? 'Klasės' : 'Classes', L ? 'index – indeksinis fondas / ETF; active – aktyvus fondas; und – neklasifikuotas fondas; dir – tiesioginė investicija (akcija, obligacija, pinigai, indėlis, išvestinė). Klasė priskiriama kiekvienai pozicijai lape „Pozicijos“ (stulpelis K).' : 'index – index fund / ETF; active – active fund; und – unclassified fund; dir – direct holding (share, bond, cash, deposit, derivative). The class of each holding is in column K of “Holdings”.'],
    ...t.how.map(([h, p]) => [h, p])];
}
XLB.set('ixTable', async () => {
  const X = PXL(), t = IXT(), qis = ixQs(), k = ST.ixm, rows = ixRows(qis), funds = FUNDS.filter(f => f.pl === ST.ixpl), q1 = qis[qis.length - 1];
  const P = `'${X.SP}'`, TT = `'${X.ST}'`, R = (sh, c) => `${sh}!$${c}:$${c}`;
  const sp = (r, n, q, crit) => `SUMIFS(${R(P, 'L')},${R(P, r.kp)},$A${n},${R(P, 'A')},${xs(Q[q])},${R(P, 'C')},${xs(ST.ixpl)}${crit})`;
  const st = (r, n, q) => `SUMIFS(${R(TT, 'F')},${R(TT, r.kt)},$A${n},${R(TT, 'A')},${xs(Q[q])},${R(TT, 'C')},${xs(ST.ixpl)})`;
  const cls = (r, n, q, x) => sp(r, n, q, `,${R(P, 'K')},"${x}"`);
  const fx = (r, n, q, kk) => { const T0 = st(r, n, q), i = cls(r, n, q, 'index'), a = cls(r, n, q, 'active');
    if (kk === 'idxF') return `IF(${i}+${a}>0,${i}/(${i}+${a}),"")`;
    if (kk === 'actF') return `IF(${i}+${a}>0,${a}/(${i}+${a}),"")`;
    if (kk === 'idxEq') { const e = sp(r, n, q, `,${R(P, 'J')},"eq"`); return `IF(${e}>0,${sp(r, n, q, `,${R(P, 'K')},"index",${R(P, 'J')},"eq"`)}/${e},"")`; }
    if (kk === 'dir') return `IF(${T0}>0,(${T0}-${sp(r, n, q, `,${R(P, 'K')},"<>dir"`)})/${T0},"")`;
    return `IF(${T0}>0,${cls(r, n, q, { idx: 'index', act: 'active', und: 'und' }[kk])}/${T0},"")`; };
  const th = ixThr(), nq = qis.length, cA = xlCol(2), cB = xlCol(1 + nq), cAF = xlCol(3 + nq);
  const res = [[`${t.tblH(t.mS[k])}`], [t.src], [t.meta(ST.ixpl, qLabel(qis[0]), qLabel(q1))],
    [t.thr + ' (%): ' + [t.thrP, t.thrE, t.thrA].join(' / '), th[0], th[1], th[2]],
    [X.L ? 'Raktas (valdytojas / fondo kodas / grupė / pakopa)' : 'Key (manager / fund code / group / pillar)', t.thName, ...qis.map(q => qLabel(q)), t.thD, `${t.thA}, ${qLabel(q1)}`, t.thS]];
  rows.forEach(r => { if (r.kind === 'gh') { res.push([null, r.name]); return; }
    const n = res.length + 1, v = qis.map(q => ixVal(ixSums(r.funds, q), k)), af = ixVal(ixSums(r.funds, q1), 'actF'), sk = ixStrat(af), X1 = `${cAF}${n}`;
    res.push([r.key, r.name, ...qis.map((q, j) => v[j] == null ? null : xlF(fx(r, n, q, k), v[j] / 100, '0.00%')),
      v[0] != null && v[nq - 1] != null ? xlF(`(${cB}${n}-${cA}${n})*100`, v[nq - 1] - v[0], '+0.00" p. p.";-0.00" p. p."') : null,
      af == null ? null : xlF(fx(r, n, q1, 'actF'), af / 100, '0.00%'),
      af == null ? null : { f: `IF(${X1}="","",IF(${X1}*100<$B$4,${xs(t.st.p)},IF(${X1}*100<$C$4,${xs(t.st.e)},IF(${X1}*100<$D$4,${xs(t.st.m)},${xs(t.st.a)}))))`, v: t.st[sk] }]); });
  const keep = k === 'idxEq' ? s => s.t === 'f' || bucket(s) === 'eq' : s => s.t === 'f';
  return pxBook({ res, resW: [{ wch: 14 }, { wch: 34 }, ...qis.map(() => ({ wch: 12 })), { wch: 12 }, { wch: 14 }, { wch: 12 }],
    sheets: [[X.SP, ixPosSheet(funds, qis, keep), IXW], [X.ST, ixTotSheet(funds, qis), IXTW]], meth: [[t.thS, t.stNote(...th, qLabel(q1))], ...ixMeth()] });
});
XLB.set('ixMix', async () => {
  const X = PXL(), t = IXT(), qi = ST.ixq, rows = ixRows([qi]), funds = FUNDS.filter(f => f.pl === ST.ixpl);
  const P = `'${X.SP}'`, TT = `'${X.ST}'`, R = (sh, c) => `${sh}!$${c}:$${c}`;
  const CR = { i_eq: `"index",${R(P, 'J')},"eq"`, i_bd: `"index",${R(P, 'J')},"bd"`, a_eq: `"active",${R(P, 'J')},"eq"`, a_bd: `"active",${R(P, 'J')},"bd"`, a_alt: `"active",${R(P, 'J')},"alt"`,
    und: `"und"`, d_e: `"dir",${R(P, 'I')},"e"`, d_b: `"dir",${R(P, 'I')},"b"`, d_c: `"dir",${R(P, 'I')},"c"`, d_d: `"dir",${R(P, 'I')},"d"` };
  const cols = []; IX_MIX.forEach(([g, cs]) => { if (cs.length > 1) cols.push(g); cs.forEach(c => cols.push(c)); });
  const lab = c => { const g = IX_MIX.find(x => x[0] === c); if (g) return t.g[c]; const p = IX_MIX.find(x => x[1].includes(c)); return c === 'tot' ? t.g.tot : `${t.g[p[0]]}: ${t.c[c]}`; };
  const B = ixBases(qi), dL = [B[0] >= 0 ? t.dYtd(qLabel(B[0])) : t.dYtd('–'), B[1] >= 0 ? t.dY(qLabel(B[1])) : t.dY('–'), t.dC(qLabel(B[2]))], qs = [...new Set([qi, ...B.filter(b => b >= 0)])].sort((a, b) => a - b);
  const res = [[t.mixH(qLabel(qi))], [t.src], [`${ST.ixpl} · ${t.mixNote}`], [X.L ? 'Raktas (valdytojas / fondo kodas)' : 'Key (manager / fund code)', t.thName, ...dL.map(x => `${t.dH}: ${x}`), ...cols.map(lab)]];
  rows.forEach(r => { if (r.kind === 'gh') { res.push([null, r.name]); return; } const o = ixSums(r.funds, qi); if (!o.tot) return; const n = res.length + 1, kc = r.kp, kt = r.kt;
    const base = `${R(P, 'L')},${R(P, kc)},$A${n},${R(P, 'A')},${xs(Q[qi])},${R(P, 'C')},${xs(ST.ixpl)}`, T0 = `SUMIFS(${R(TT, 'F')},${R(TT, kt)},$A${n},${R(TT, 'A')},${xs(Q[qi])},${R(TT, 'C')},${xs(ST.ixpl)})`;
    const cell = {}; cols.forEach((c, j) => { cell[c] = xlCol(5 + j) + n; });
    const f = c => c === 'idx' ? `${cell.i_eq}+${cell.i_bd}+${cell.i_ot}` : c === 'act' ? `${cell.a_eq}+${cell.a_bd}+${cell.a_alt}+${cell.a_ot}` : c === 'dir' ? `${cell.d_e}+${cell.d_b}+${cell.d_c}+${cell.d_d}`
      : c === 'tot' ? `${cell.idx}+${cell.act}+${cell.und}+${cell.dir}` : c === 'i_ot' ? `SUMIFS(${base},${R(P, 'K')},"index")/${T0}-${cell.i_eq}-${cell.i_bd}`
      : c === 'a_ot' ? `SUMIFS(${base},${R(P, 'K')},"active")/${T0}-${cell.a_eq}-${cell.a_bd}-${cell.a_alt}` : `SUMIFS(${base},${R(P, 'K')},${CR[c]})/${T0}`;
    const ib = b => { const T1 = `SUMIFS(${R(TT, 'F')},${R(TT, kt)},$A${n},${R(TT, 'A')},${xs(Q[b])},${R(TT, 'C')},${xs(ST.ixpl)})`;
      return `SUMIFS(${R(P, 'L')},${R(P, kc)},$A${n},${R(P, 'A')},${xs(Q[b])},${R(P, 'C')},${xs(ST.ixpl)},${R(P, 'K')},"index")/${T1}`; };
    const dc = b => { const v = ixDelta(r.funds, qi, b); if (v == null) return null; const T1 = `SUMIFS(${R(TT, 'F')},${R(TT, kt)},$A${n},${R(TT, 'A')},${xs(Q[b])},${R(TT, 'C')},${xs(ST.ixpl)})`;
      return xlF(`IF(${T1}>0,(${cell.idx}-${ib(b)})*100,"")`, v, '+0.00" p. p.";-0.00" p. p."'); };
    res.push([r.key, r.name, ...B.map(dc), ...cols.map(c => xlF(f(c), (c === 'tot' ? o.tot : o[c]) / o.tot, '0.00%'))]); });
  return pxBook({ res, resW: [{ wch: 14 }, { wch: 34 }, { wch: 16 }, { wch: 16 }, { wch: 16 }, ...cols.map(() => ({ wch: 13 }))], sheets: [[X.SP, ixPosSheet(funds, qs), IXW], [X.ST, ixTotSheet(funds, qs), IXTW]], meth: ixMeth() });
});
XLB.set('ixList', async () => {
  const X = PXL(), t = IXT(), qi = ST.ixq, L = ixList(qi), c = t.lc, P = `'${X.SP}'`, TT = `'${X.ST}'`, R = (sh, col) => `${sh}!$${col}:$${col}`;
  const mc = ST.ixmgr === 'all' ? '"<>"' : xs(ST.ixmgr), tot = `SUMIFS(${R(TT, 'F')},${R(TT, 'A')},${xs(Q[qi])},${R(TT, 'C')},${xs(ST.ixpl)},${R(TT, 'B')},${mc})`;
  const res = [[t.listH(qLabel(qi))], [t.src], [t.listMeta(ST.ixpl, ST.ixmgr === 'all' ? t.all : ST.ixmgr, L.rows.length)], [X.L ? 'Pozicijos ID' : 'Holding ID', c.pos, c.isin, c.grp, c.cls, c.val, c.w, c.nm]];
  L.rows.forEach(o => { const n = res.length + 1, crit = `${R(P, 'F')},$A${n},${R(P, 'A')},${xs(Q[qi])},${R(P, 'C')},${xs(ST.ixpl)},${R(P, 'B')},${mc}`;
    res.push([o.si, posLabel(o.s), o.s.isin || '', bucket(o.s), ixCls(o.s), xlF(`SUMIFS(${R(P, 'L')},${crit})`, o.v, '#,##0'), xlF(`F${n}/${tot}`, L.tot ? o.v / L.tot : 0, '0.00%'), xlF(`COUNTIFS(${crit})`, o.nf, '0')]); });
  return pxBook({ res, resW: [{ wch: 9 }, { wch: 50 }, { wch: 14 }, { wch: 9 }, { wch: 9 }, { wch: 14 }, { wch: 10 }, { wch: 8 }],
    sheets: [[X.SP, ixPosSheet(L.funds, [qi], s => s.t === 'f'), IXW], [X.ST, ixTotSheet(L.funds, [qi]), IXTW]], meth: ixMeth() });
});

function renderAll() {
  const qi = NQ - 1, live = FUNDS.filter(f => f.q[qi]), secs = new Set(live.flatMap(f => [...f.q[qi].keys()])).size;
  if (0) kpiRow([[T().kpQ, Q[qi]], [T().kpFunds, live.length], [T().kpPos, num(live.reduce((s, f) => s + f.q[qi].size, 0), 0)], [T().kpSecs, num(secs, 0)], [T().kpFrom, Q[0]]]);
  document.getElementById('sub').textContent = `${T().navPortfolios} · ${lang === 'lt' ? 'LB ataskaitos' : 'Bank of Lithuania reports'} ${qLabel(0)} – ${qLabel(NQ - 1)}`;
  ['tcTitle', 'tcLead', 'altTitle', 'altLead', 'pgTitle', 'pgLead', 'smTitle', 'smLead', 'fcTitle', 'fcLead', 'foot'].forEach(id => { document.getElementById(id).textContent = T()[id]; });
  renderOverview(); renderTopChanges(); renderAlt(); renderPeers(); renderIx(); renderSim(); renderFund();
  const L = lang === 'lt';   // skirtukai (savininkas 2026-10-16: „per daug painus“) – viena dalis vienu metu
  addSubnav([['ovTitle', L ? 'Ketvirčio apžvalga' : 'Quarter overview'], ['tcTitle', L ? 'Pirkimai ir pardavimai' : 'Buys and sells'], ['altTitle', L ? 'Alternatyvios' : 'Alternatives'],
    ['pgTitle', L ? 'Palyginimas grupėje' : 'Peer comparison'], ['ixTitle', L ? 'Indeksiniai fondai' : 'Index funds'], ['smTitle', L ? 'Panašumas' : 'Similarity'], ['fcTitle', L ? 'Fondo portfelis' : 'Fund portfolio']].map(([id, label]) => ({ id, label })));
}
renderHeader('portfolios', renderAll);
renderAll();
/* paieška: „portfolios.html#pos=N“ – atidaromas fondas, kuriame ši investicija sudaro didžiausią dalį, ir jos istorija */
function openPos() {
  let si = null, fc = null; try { const q = new URLSearchParams(location.hash.slice(1)); si = q.get('pos'); fc = q.get('fund'); } catch (e) {}
  if (fc && fundBy[fc]) {               // „portfolios.html#fund=KODAS“ – iš fondo kortelės (Valdytojai ir fondai)
    ST.fund = fc; ST.fq = fundBy[fc].last; ST.pos = null; ST.ft = 'all'; save(); renderFund();
    setTimeout(() => { openPane('fcTitle'); }, 150); return;
  }
  if (si == null || !S[+si]) return; si = +si;
  let best = null; FUNDS.forEach(f => { const qi = f.last, x = f.q[qi] && f.q[qi].get(si); if (x && f.tot[qi] && (!best || x.v / f.tot[qi] > best.w)) best = { f, w: x.v / f.tot[qi] }; });
  if (!best) return;
  ST.fund = best.f.c; ST.fq = best.f.last; ST.pos = si; ST.ft = 'all'; save(); renderFund();
  setTimeout(() => { openPane('fcTitle'); }, 150);
}
openPos(); addEventListener('hashchange', openPos);
let resizeTimer; addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { renderPosition.paint && renderPosition.paint(); renderAlt.paint && renderAlt.paint(); }, 120); });
