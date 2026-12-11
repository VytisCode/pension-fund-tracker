/* ---------- Komunikacijai (savininkas 2026-12-11, maketas v7): fondų ir jų lyginamųjų indeksų grąža viešai komunikacijai ----------
   Viena lentelė: fondas → pasirinkti laikotarpiai → fondo ir indekso eilutės. Valdikliai – virš stulpelių, kuriuos keičia; įrodymų stulpeliai
   (numatyta / faktinė pradžia, reikšmės, faktinė pabaiga, dienos) keičiasi patys. Tik Lietuva (II ir III pakopa), tik fondai su valdytojo skelbiamu indeksu
   (docs/bench.js, data/*_history.csv benchmark_index). Vieneto vertės – tik tikros GAV dienos (navdays.read build_site'e).
   Skaičiavimas: pradžios reikšmė – paskutinė skelbta ne vėliau nei numatyta pradžia; pabaigos – paskutinė ne vėliau nei ataskaitos data;
   grąža per laikotarpį = pabaiga ÷ pradžia − 1; vid. metinė = (pabaiga ÷ pradžia)^(365,25 ÷ dienos) − 1, dienos = ataskaitos data − numatyta pradžia
   (jei indekso paskutinė reikšmė > 7 d. senesnė – faktinė pabaiga − numatyta pradžia, pažymima ⚠); vid. metinė – tik ≥ 360 d. */
const CMT = {
  lt: { tab: 'Komunikacijai', lead: 'Fondų ir jų lyginamųjų indeksų grąža viešai komunikacijai – su visais skaičiais patikrai. Valdikliai – virš stulpelių, kuriuos jie keičia.',
    show: 'Rodyti', funds: 'fondus ir jų lyginamuosius indeksus iki', pers: 'Laikotarpiai', young: 'Jei fondas jaunesnis', rows: 'Eilutės', m: 'Rodiklis', dif: 'Skirtumas pagal',
    yInc: 'nuo įsteigimo', yNa: 'rodyti –', yCom: 'bendra pradžia visiems', auto: 'įrodymai – keičiasi pagal pasirinkimus',
    P: { ytd: 'YTD', '1y': '1 m.', '2y': '2 m.', '3y': '3 m.', '5y': '5 m.', '10y': '10 m.', inc: 'nuo įsteig.' },
    PL: { ytd: 'Nuo metų pradžios', '1y': '1 metai', '2y': '2 metai', '3y': '3 metai', '5y': '5 metai', '10y': '10 metų', inc: 'Nuo įsteigimo', com: 'Bendra pradžia' },
    PS: { ytd: 'nuo metų pradžios', '1y': 'per 1 metus', '2y': 'per 2 metus', '3y': 'per 3 metus', '5y': 'per 5 metus', '10y': 'per 10 metų', inc: 'nuo įsteigimo', com: 'per tą patį laikotarpį' },
    M: { cum: 'Per laikotarpį', ann: 'Vid. metinė' }, MS: { cum: 'grąža', ann: 'vidutinė metinė grąža' },
    th: ['Fondas', 'Laikotarpis', 'Rodiklis', 'Numatyta pradžia', 'Faktinė pradžia', 'Pradžios reikšmė', 'Faktinė pabaiga', 'Pabaigos reikšmė', 'Dienos'], thD: 'Skirtumas', thC: 'Datos sutampa?',
    F: 'Fondas', B: 'Indeksas', since: d => `nuo ${d}`, instead: p => `vietoj ${p} – fondas jaunesnis`, com: d => `bendra pradžia ${d}`,
    sumInc: x => `Pakeista nuo įsteigimo: ${x}.`, sumNa: x => `Nerodoma (fondas jaunesnis): ${x}.`, sumCom: x => `Bendra pradžia: ${x}.`, sumNone: 'Visi fondai turi visus pasirinktus laikotarpius – niekas nepakeista.',
    noB: 'indekso reikšmės šiai datai nėra', noBd: d => `indekso istorija nuo ${d}`, noF: 'fondo dar nebuvo', short: 'vid. metinė – tik ≥ 360 d.',
    ok: 'Faktinė pradžia = numatyta ir faktinė pabaiga = ataskaitos data', wS: (a, b, we) => `Ne – ${we ? 'savaitgalis' : 'vertė neskelbta'}\npradžia ${b.slice(5)} vietoj ${a.slice(5)}`, wE: (a, b, we) => `Ne – ${we ? 'savaitgalis' : 'vertė dar neskelbta'}\npabaiga ${b.slice(5)} vietoj ${a.slice(5)}`, yes: 'Taip', noData: 'Nėra duomenų',
    note: '„Datos sutampa?“ – ar skaičiuota tiksliai nuo numatytos pradžios iki ataskaitos datos. „Ne“ nereiškia klaidos: skaičius suskaičiuotas, tik nuo artimiausios ankstesnės dienos, kurią vertė paskelbta (priežastis parašyta). Užvedus pelę ant grąžos – formulė su skaičiais.',
    sentH: 'Paruošti sakiniai (kopijuojami)', sentN: 'Sakinyje visada – laikotarpio datos, „vidutinė metinė“ arba „per laikotarpį“ ir indekso grąža už tą patį laikotarpį.',
    sent: (f, w, p, a, e, x, y) => `${f} ${w} ${p} (${a}–${e}) – ${x}, lyginamojo indekso – ${y}.`,
    fxH: 'Kaip skaičiuojama', fx: 'Grąža per laikotarpį = pabaigos reikšmė ÷ pradžios reikšmė − 1. Vid. metinė = (pabaigos ÷ pradžios)^(365,25 ÷ dienos) − 1, dienos = ataskaitos data − numatyta pradžia. Pradžios reikšmė – paskutinė skelbta ne vėliau nei numatyta pradžia (tik tikros skelbimo dienos, be švenčių kopijų). Skirtumas = fondo rodiklis − indekso rodiklis, p. p.',
    none: 'Šiam valdytojui lyginamojo indekso duomenų nėra.', load: 'Kraunami indeksai…', copy: '⧉ Kopijuoti', xl: 'Excel (formulės)', xlName: 'Grazos_komunikacijai',
    src: 'Šaltinis: valdytojų skelbiamos vieneto vertės ir lyginamojo indekso vertės.' },
  en: { tab: 'For communication', lead: 'Fund and benchmark returns for public communication – with every number needed to check them. Controls sit above the columns they change.',
    show: 'Show', funds: 'funds and their benchmarks up to', pers: 'Periods', young: 'If the fund is younger', rows: 'Rows', m: 'Measure', dif: 'Difference by',
    yInc: 'since inception', yNa: 'show –', yCom: 'common start for all', auto: 'evidence – follows the choices',
    P: { ytd: 'YTD', '1y': '1 y', '2y': '2 y', '3y': '3 y', '5y': '5 y', '10y': '10 y', inc: 'since inc.' },
    PL: { ytd: 'Year to date', '1y': '1 year', '2y': '2 years', '3y': '3 years', '5y': '5 years', '10y': '10 years', inc: 'Since inception', com: 'Common start' },
    PS: { ytd: 'year to date', '1y': 'over 1 year', '2y': 'over 2 years', '3y': 'over 3 years', '5y': 'over 5 years', '10y': 'over 10 years', inc: 'since inception', com: 'over the same period' },
    M: { cum: 'Over the period', ann: 'Average annual' }, MS: { cum: 'return', ann: 'average annual return' },
    th: ['Fund', 'Period', 'Series', 'Intended start', 'Actual start', 'Start value', 'Actual end', 'End value', 'Days'], thD: 'Difference', thC: 'Dates match?',
    F: 'Fund', B: 'Benchmark', since: d => `since ${d}`, instead: p => `instead of ${p} – fund is younger`, com: d => `common start ${d}`,
    sumInc: x => `Since inception instead: ${x}.`, sumNa: x => `Not shown (fund is younger): ${x}.`, sumCom: x => `Common start: ${x}.`, sumNone: 'All funds cover all chosen periods – nothing replaced.',
    noB: 'no benchmark value for this date', noBd: d => `benchmark history from ${d}`, noF: 'fund did not exist yet', short: 'average annual – only ≥ 360 days',
    ok: 'Actual start = intended and actual end = report date', wS: (a, b, we) => `No – ${we ? 'weekend' : 'no value published'}\nstart ${b.slice(5)} instead of ${a.slice(5)}`, wE: (a, b, we) => `No – ${we ? 'weekend' : 'not yet published'}\nend ${b.slice(5)} instead of ${a.slice(5)}`, yes: 'Yes', noData: 'No data',
    note: '“Dates match?” – whether the calculation runs exactly from the intended start to the report date. “No” is not an error: the figure is calculated from the nearest earlier published day (reason shown). Hover a return for the formula with numbers.',
    sentH: 'Ready sentences (copy)', sentN: 'A sentence always has the period dates, “average annual” or “over the period”, and the benchmark return for the same period.',
    sent: (f, w, p, a, e, x, y) => `${f} ${w} ${p} (${a}–${e}): ${x}, benchmark: ${y}.`,
    fxH: 'How it is calculated', fx: 'Return over the period = end value ÷ start value − 1. Average annual = (end ÷ start)^(365.25 ÷ days) − 1, days = report date − intended start. Start value – last published on or before the intended start (real publication days only). Difference = fund measure − benchmark measure, pp.',
    none: 'No benchmark data for this manager.', load: 'Loading benchmarks…', copy: '⧉ Copy', xl: 'Excel (formulas)', xlName: 'Returns_for_communication',
    src: 'Source: unit values and benchmark values published by the managers.' }
};
CMT.lv = { ...CMT.en, tab: 'Komunikācijai', lead: 'Fondu un to etalonindeksu ienesīgums publiskai komunikācijai – ar visiem skaitļiem pārbaudei. Vadīklas ir virs kolonnām, kuras tās maina.',
  show: 'Rādīt', funds: 'fondus un to etalonindeksus līdz', pers: 'Periodi', young: 'Ja fonds ir jaunāks', rows: 'Rindas', m: 'Rādītājs', dif: 'Starpība pēc', yInc: 'kopš dibināšanas', yNa: 'rādīt –', yCom: 'kopējs sākums visiem', auto: 'pierādījumi – mainās atbilstoši izvēlei',
  PL: { ytd: 'Kopš gada sākuma', '1y': '1 gads', '2y': '2 gadi', '3y': '3 gadi', '5y': '5 gadi', '10y': '10 gadi', inc: 'Kopš dibināšanas', com: 'Kopējs sākums' },
  M: { cum: 'Periodā', ann: 'Vid. gada' }, th: ['Fonds', 'Periods', 'Rinda', 'Paredzētais sākums', 'Faktiskais sākums', 'Sākuma vērtība', 'Faktiskās beigas', 'Beigu vērtība', 'Dienas'], thD: 'Starpība', thC: 'Datumi sakrīt?',
  F: 'Fonds', B: 'Indekss', sentH: 'Gatavi teikumi (kopēt)', fxH: 'Kā tiek aprēķināts', none: 'Šim pārvaldītājam nav etalonindeksa datu.', copy: '⧉ Kopēt', xl: 'Excel (formulas)',
  P: { ytd: 'Kopš gada sāk.', '1y': '1 g.', '2y': '2 g.', '3y': '3 g.', '5y': '5 g.', '10y': '10 g.', inc: 'kopš dib.' },
  sumInc: x => `Aizstāts ar „kopš dibināšanas”: ${x}.`, sumNa: x => `Nerāda (fonds ir jaunāks): ${x}.`, sumCom: x => `Kopējs sākums: ${x}.`, sumNone: 'Visiem fondiem ir visi izvēlētie periodi – nekas nav aizstāts.',
  yes: 'Jā', noData: 'Nav datu', wS: (a, b, we) => `Nē – ${we ? 'brīvdiena' : 'vērtība nav publicēta'}\nsākums ${b.slice(5)}, nevis ${a.slice(5)}`, wE: (a, b, we) => `Nē – ${we ? 'brīvdiena' : 'vēl nav publicēta'}\nbeigas ${b.slice(5)}, nevis ${a.slice(5)}` };
CMT.et = { ...CMT.en, tab: 'Kommunikatsiooniks', lead: 'Fondide ja nende võrdlusindeksite tootlus avalikuks kommunikatsiooniks – kõigi kontrollimiseks vajalike numbritega. Juhtnupud on veergude kohal, mida need muudavad.',
  show: 'Näita', funds: 'fonde ja nende võrdlusindekseid kuni', pers: 'Perioodid', young: 'Kui fond on noorem', rows: 'Read', m: 'Näitaja', dif: 'Vahe näitaja järgi', yInc: 'algusest', yNa: 'näita –', yCom: 'ühine algus kõigile', auto: 'tõendid – muutuvad valikute järgi',
  PL: { ytd: 'Aasta algusest', '1y': '1 aasta', '2y': '2 aastat', '3y': '3 aastat', '5y': '5 aastat', '10y': '10 aastat', inc: 'Algusest', com: 'Ühine algus' },
  M: { cum: 'Perioodil', ann: 'Keskm. aastane' }, th: ['Fond', 'Periood', 'Rida', 'Kavandatud algus', 'Tegelik algus', 'Algväärtus', 'Tegelik lõpp', 'Lõppväärtus', 'Päevad'], thD: 'Vahe', thC: 'Kuupäevad klapivad?',
  F: 'Fond', B: 'Indeks', sentH: 'Valmislaused (kopeeri)', fxH: 'Kuidas arvutatakse', none: 'Selle fondivalitseja võrdlusindeksi andmed puuduvad.', copy: '⧉ Kopeeri', xl: 'Excel (valemid)',
  P: { ytd: 'Aasta alg.', '1y': '1 a', '2y': '2 a', '3y': '3 a', '5y': '5 a', '10y': '10 a', inc: 'algusest' },
  sumInc: x => `Asendatud „algusest”: ${x}.`, sumNa: x => `Ei näidata (fond on noorem): ${x}.`, sumCom: x => `Ühine algus: ${x}.`, sumNone: 'Kõigil fondidel on kõik valitud perioodid – midagi ei asendatud.',
  yes: 'Jah', noData: 'Andmed puuduvad', wS: (a, b, we) => `Ei – ${we ? 'nädalavahetus' : 'väärtust ei avaldatud'}\nalgus ${b.slice(5)}, mitte ${a.slice(5)}`, wE: (a, b, we) => `Ei – ${we ? 'nädalavahetus' : 'veel avaldamata'}\nlõpp ${b.slice(5)}, mitte ${a.slice(5)}` };
const cmT = () => CMT[ulang] || CMT[lang] || CMT.en;
const CM_KEY = 'cmState' + (IS3 ? '3' : '');
const CM = (() => { const d = { mgr: '', end: '', per: ['3y', '10y'], young: 'inc', F: 1, B: 1, m1: 'cum', m2: 'ann', md: 'ann' };
  try { return { ...d, ...JSON.parse(localStorage.getItem(CM_KEY) || '{}'), done: false }; } catch (e) { return { ...d, done: false }; } })();
const cmSave = () => { try { const { done, ...x } = CM; localStorage.setItem(CM_KEY, JSON.stringify(x)); } catch (e) {} };
const CM_PER = ['ytd', '1y', '2y', '3y', '5y', '10y', 'inc'];
const CM_PC = { ytd: ['#e8eef7', '#3b6fb6'], '1y': ['#e6f0f5', '#2c6e8a'], '2y': ['#eef0e2', '#6b7a1c'], '3y': ['#e3f1ea', '#2f6b5a'], '5y': ['#f3eadb', '#9a6a1c'], '10y': ['#efe4f5', '#7a4aa8'], inc: ['#fbe9d6', '#b4600f'], com: ['#e9e4f7', '#5a4aa8'] };
const CM_FC = ['#2f8f6b', '#3b6fb6', '#8a5cb8', '#c27a12', '#b0473a', '#2c6e8a', '#6b7a1c', '#a8327a'];
const cmAnchor = (p, E) => { const d = new Date(E * DAY), y = d.getUTCFullYear(), m = d.getUTCMonth(), dd = d.getUTCDate();
  if (p === 'ytd') return Math.round(Date.UTC(y - 1, 11, 31) / DAY);
  const n = +p.replace('y', ''); const last = new Date(Date.UTC(y - n, m + 1, 0)).getUTCDate(); return Math.round(Date.UTC(y - n, m, Math.min(dd, last)) / DAY); };
function cmFunds() {                                      // visi puslapio fondai su indeksu: [{ f, g, mgr }]
  if (typeof BENCH === 'undefined') return [];
  const out = [], seen = new Set();
  DATA.groups.filter(g => g.id !== 'zz').forEach(g => g.funds.forEach(f => { if (!BENCH[f.name] || seen.has(f.name)) return; seen.add(f.name); out.push({ f, g, mgr: fsMgr(f.provider) || f.provider }); }));
  return out;
}
const cmMgrLabel = k => { let c = null; try { c = fsCols().find(x => x.k === k); } catch (e) {} return c ? c.label : (typeof labelOfMgr === 'function' ? labelOfMgr(k) : k); };
function cmVal(d, v, A, E) {                              // [indeksas pradžioje, pabaigoje] pagal paskutinę reikšmę ≤ diena
  const at = day => { let lo = 0, hi = d.length - 1, r = -1; while (lo <= hi) { const m = (lo + hi) >> 1; if (d[m] <= day) { r = m; lo = m + 1; } else hi = m - 1; } return r; };
  const ia = at(A), ie = at(E); return { ia, ie };
}
function cmCalc(d, v, A, E, isB) {                        // vienos eilutės skaičiai arba { na: priežastis }
  const t = cmT(), { ia, ie } = cmVal(d, v, A, E);
  if (ie < 0) return { na: isB ? t.noB : t.noF };
  if (ia < 0) return { na: isB ? t.noBd(iso(d[0])) : t.noF };
  if (A - d[ia] > 7) return { na: isB ? t.noB : t.noF };
  const v0 = v[ia], v1 = v[ie], e1 = E - d[ie] > 7 ? d[ie] : E, days = e1 - A;
  const we = x => [0, 6].includes(new Date(iso(x) + 'T12:00:00Z').getUTCDay());
  const w = []; if (d[ia] !== A) w.push(t.wS(iso(A), iso(d[ia]), we(A))); if (d[ie] !== E) w.push(t.wE(iso(E), iso(d[ie]), we(E)));
  return { A, d0: d[ia], v0, d1: d[ie], v1, days, e1, cum: (v1 / v0 - 1) * 100, ann: days >= 360 ? (Math.pow(v1 / v0, 365.25 / days) - 1) * 100 : null, w,
    dp: Math.max(4, ...[v0, v1].map(x => (String(x).split('.')[1] || '').length)) };
}
function cmRows(FS, E) {                                  // fondas → laikotarpiai → { F, B }
  const t = cmT(), per = CM_PER.filter(p => CM.per.includes(p)), info = { inc: [], na: [], com: [] };
  const comA = {}; if (CM.young === 'com') per.forEach(p => { if (p === 'inc') return; const A = cmAnchor(p, E); const late = Math.max(A, ...FS.map(x => x.f.d[0])); if (late > A) { comA[p] = late; info.com.push(`${t.P[p]} → ${iso(late)}`); } });
  const out = FS.map((x, i) => { const f = x.f, b = BENCH[f.name], ps = [];
    per.forEach(p => { let A = p === 'inc' ? f.d[0] : cmAnchor(p, E), eff = p, why = '';
      if (comA[p]) { A = comA[p]; eff = 'com'; why = t.com(iso(A)); }
      else if (p !== 'inc' && A < f.d[0]) {
        if (CM.young === 'na') { info.na.push(`${fsShort(f.name)} ${t.P[p]}`); ps.push({ p, eff: p, na: t.noF }); return; }
        if (per.includes('inc')) return;                    // „nuo įsteigimo“ jau įjungtas – nedubliuoti
        A = f.d[0]; eff = 'inc'; why = t.instead(t.P[p]); info.inc.push(`${fsShort(f.name)} ${t.P[p]} → ${iso(A)}`);
      }
      if (ps.some(q => q.A === A)) return;                   // tas pats laikotarpis jau yra
      ps.push({ p, eff, why, A, F: cmCalc(f.d, f.v, A, E, false), B: cmCalc(b.d, b.b, A, E, true) }); });
    return { x, col: CM_FC[i % CM_FC.length], ps }; });
  return { rows: out, info };
}
const cmF = (v, u = '%') => v == null ? '–' : (v >= 0 ? '+' : '−') + num(Math.abs(v), 2) + (u === '%' ? pctSfx() : ' p. p.');
const cmBar = (v, col, hollow, mx) => { const w = Math.max(0, Math.min(100, v / mx * 100)); return `<span class="cmbw"><span class="cmbb" style="width:${w.toFixed(0)}%;${hollow ? `border:1.5px solid ${col};background:transparent` : `background:${col}`}"></span></span>`; };
const cmPill = d => { if (d == null) return '–'; const a = Math.min(1, Math.abs(d) / 3), c = d < 0 ? `rgba(176,71,58,${(0.15 + 0.55 * a).toFixed(2)})` : `rgba(47,107,90,${(0.15 + 0.55 * a).toFixed(2)})`; return `<span class="cmpill" style="background:${c}">${cmF(d, 'pp')}</span>`; };
function cmTip(r, m) { const t = cmT(), a = num(r.v1, r.dp), b = num(r.v0, r.dp);
  return m === 'cum' ? `${a} ÷ ${b} − 1 = ${cmF(r.cum)}` : r.ann == null ? t.short : `(${a} ÷ ${b})^(${num(365.25, 2)} ÷ ${r.days}) − 1 = ${cmF(r.ann)}\n${T().fsFxDn || 'Dienos'}: ${iso(r.e1)} − ${iso(r.A)} = ${r.days}`; }
let CM_LAST = null;
function renderCm() {
  const sec = document.getElementById('cmSec'); if (!sec) return; const t = cmT();
  document.getElementById('cmTitle').textContent = t.tab; document.getElementById('cmLead').textContent = t.lead;
  const body = document.getElementById('cmBody');
  if (typeof BENCH === 'undefined') { body.innerHTML = `<p class="lead">${t.load}</p>`; return; }
  const all = cmFunds(), mgrs = [...new Set(all.map(x => x.mgr))];
  if (!mgrs.length) { body.innerHTML = `<p class="lead">${t.none}</p>`; return; }
  if (!mgrs.includes(CM.mgr)) CM.mgr = mgrs.find(m => /SEB/i.test(m)) || mgrs[0];
  const FS = all.filter(x => x.mgr === CM.mgr), last = Math.min(...FS.map(x => x.f.d[x.f.d.length - 1]));
  const E = CM.end && dayOf(CM.end) <= LATEST ? dayOf(CM.end) : last;
  const { rows, info } = cmRows(FS, E); CM_LAST = { rows, E, FS };
  const chip = (k, on, lab, attr) => `<button type="button" class="cmch${on ? ' on' : ''}" ${attr}="${k}" aria-pressed="${on}">${hEsc(lab)}</button>`;
  const sel = (id, opts, v) => `<select id="${id}" class="cmsel">${opts.map(([k, l]) => `<option value="${k}"${k === v ? ' selected' : ''}>${hEsc(l)}</option>`).join('')}</select>`;
  const mOpts = Object.entries(t.M);
  const dj = a => a.join('; ').replace(/\.$/, '');
  const sum = [info.inc.length ? t.sumInc(dj(info.inc)) : '', info.na.length ? t.sumNa(dj(info.na)) : '', info.com.length ? t.sumCom(dj(info.com)) : ''].filter(Boolean).join(' ') || t.sumNone;
  const ctr = `<tr class="cmctr"><th class="e"></th><th><div class="cmcw"><span class="cml">${t.pers}</span>${CM_PER.map(p => chip(p, CM.per.includes(p), t.P[p], 'data-cmp')).join('')}`
    + `<span class="cml" style="margin-top:6px">${t.young}</span>${sel('cmYoung', [['inc', t.yInc], ['na', t.yNa], ['com', t.yCom]], CM.young)}<div class="cmsum">${hEsc(sum)}</div></div></th>`
    + `<th><span class="cml">${t.rows}</span>${chip('F', CM.F, t.F, 'data-cmr')}<br>${chip('B', CM.B, t.B, 'data-cmr')}</th>`
    + `<th colspan="6" class="e"><span class="cmlock">${t.auto}</span></th>`
    + `<th><span class="cml">${t.m}</span>${sel('cmM1', mOpts, CM.m1)}</th><th><span class="cml">${t.m}</span>${sel('cmM2', mOpts, CM.m2)}</th>`
    + `<th><span class="cml">${t.dif}</span>${sel('cmMd', mOpts, CM.md)}</th><th class="e"></th></tr>`;
  const head = `<tr>${t.th.map((h, i) => `<th${i < 3 ? ' style="text-align:left"' : ''}>${i > 2 ? hEsc(h).replace(' ', '<br>') : hEsc(h)}</th>`).join('')}<th>${hEsc(t.M[CM.m1]).replace(' ', '<br>')}</th><th>${hEsc(t.M[CM.m2]).replace(' ', '<br>')}</th><th>${hEsc(t.thD)}</th><th>${hEsc(t.thC)}</th></tr>`;
  const mx = m => { const vs = rows.flatMap(r => r.ps.flatMap(q => [q.F, q.B].filter(z => z && !z.na).map(z => Math.abs(z[m] || 0)))); return Math.max(1, ...vs); };
  const MX = { cum: mx('cum'), ann: mx('ann') }, kinds = ['F', 'B'].filter(k => CM[k]);
  let tb = '';
  rows.forEach(R => { const n = R.ps.length * kinds.length; if (!n) return; let first = true;
    R.ps.forEach((q, qi) => { const [bg, fg] = CM_PC[q.eff] || CM_PC.inc;
      const tag = `<span class="cmtag" style="background:${bg};color:${fg};border-color:${fg}55">${hEsc(t.PL[q.eff === 'com' ? 'com' : q.eff])}</span>${q.why ? `<i class="cmwhy">${hEsc(q.why)}</i>` : ''}`;
      const dv = q.na || !q.F || q.F.na || !q.B || q.B.na || q.F[CM.md] == null || q.B[CM.md] == null ? null : q.F[CM.md] - q.B[CM.md];
      kinds.forEach((k, ki) => { const r = q.na ? { na: q.na } : q[k], cls = first ? 'cmsep' : ki === 0 ? 'cmsep2' : '';
        const fn = first ? `<td class="cmfn" rowspan="${n}" style="border-left:5px solid ${R.col}">${hEsc(R.x.f.name)}<small>${hEsc(t.since(iso(R.x.f.d[0])))}</small></td>` : ''; first = false;
        const pc = ki === 0 ? `<td class="cmper" rowspan="${kinds.length}" style="background:${bg}66">${tag}</td>` : '';
        const dc = ki === 0 ? `<td class="cmdif" rowspan="${kinds.length}" style="background:${bg}66" title="${dv == null ? '' : hEsc(`${cmF(q.F[CM.md])} − ${cmF(q.B[CM.md])} = ${cmF(dv, 'pp')}`)}">${cmPill(dv)}</td>` : '';
        const kb = `<span class="cmkb ${k === 'F' ? 'f' : 'i'}">${k === 'F' ? t.F : t.B}</span>`;
        if (r.na) { tb += `<tr class="${cls}">${fn}${pc}<td>${kb}</td><td>${q.A != null ? iso(q.A) : '–'}</td><td colspan="7" class="cmna">${hEsc(r.na)}</td>${dc}<td class="cmdm w">${hEsc(t.noData)}</td></tr>`; return; }
        const col = k === 'F' ? R.col : '#8f8173', mc = m => `<td class="n${m === CM.m2 || CM.m1 === CM.m2 ? ' b' : ''}${k === 'B' ? ' cmidx' : ''}" title="${hEsc(cmTip(r, m))}">${cmF(r[m])}${r[m] == null ? '' : cmBar(Math.abs(r[m]), col, k === 'B', MX[m])}</td>`;
        tb += `<tr class="${cls}">${fn}${pc}<td>${kb}</td><td>${iso(r.A)}</td><td class="${r.d0 !== r.A ? 'cmw' : ''}">${iso(r.d0)}</td><td class="n">${num(r.v0, r.dp)}</td><td class="${r.d1 !== E ? 'cmw' : ''}">${iso(r.d1)}</td><td class="n">${num(r.v1, r.dp)}</td><td class="n cmmut">${r.days}</td>`
          + `${mc(CM.m1)}${mc(CM.m2)}${dc}<td class="cmdm${r.w.length ? ' w' : ''}" title="${hEsc(r.w.length ? '' : t.ok)}">${r.w.length ? r.w.map(x => hEsc(x).replace('\n', '<br><small>') + '</small>').join('<br>') : `<span class="cmok">✓</span> ${t.yes}`}</td></tr>`; }); }); });
  // paruošti sakiniai – pagal „Skirtumas pagal“ rodiklį
  const sents = rows.flatMap(R => R.ps.filter(q => !q.na && q.F && !q.F.na && q.B && !q.B.na && q.F[CM.md] != null && q.B[CM.md] != null)
    .map(q => t.sent(R.x.f.name, t.MS[CM.md], t.PS[q.eff === 'com' ? 'com' : q.eff], iso(q.A), iso(q.F.d1), num(q.F[CM.md], 2) + pctSfx(), num(q.B[CM.md], 2) + pctSfx())));
  body.innerHTML = `<div class="cmtop">${t.show} ${sel('cmMgr', mgrs.map(m => [m, cmMgrLabel(m)]), CM.mgr)} ${t.funds} <input type="date" id="cmEnd" class="cmsel" value="${iso(E)}" min="${iso(EARLIEST)}" max="${iso(LATEST)}">`
    + `<span class="cmtools"><button type="button" class="btn" id="cmCopy">${t.copy}</button><button type="button" class="btn xls" id="cmXls">⤓ ${t.xl}</button></span></div>`
    + `<div class="scroll"><table class="cmt" id="tCm" data-nott="1"><thead>${ctr}${head}</thead><tbody>${tb}</tbody></table></div><p class="cap">${hEsc(t.note)} ${hEsc(t.src)}</p>`
    + `<div class="group-h"><span>${t.sentH}</span></div><div class="cmtxt" id="cmSent">${sents.map(hEsc).join('<br>') || '–'}</div><p class="cap">${hEsc(t.sentN)}</p>`
    + `<div class="aumsum"><details class="fxd"><summary><b>${t.fxH}</b></summary>${hEsc(t.fx)}</details></div>`;
  const up = () => { cmSave(); renderCm(); };
  body.querySelectorAll('[data-cmp]').forEach(b => b.onclick = () => { const p = b.dataset.cmp; CM.per = CM.per.includes(p) ? CM.per.filter(x => x !== p) : CM.per.concat(p); up(); });
  body.querySelectorAll('[data-cmr]').forEach(b => b.onclick = () => { const k = b.dataset.cmr; CM[k] = CM[k] ? 0 : 1; if (!CM.F && !CM.B) CM[k === 'F' ? 'B' : 'F'] = 1; up(); });
  document.getElementById('cmYoung').onchange = e => { CM.young = e.target.value; up(); };
  document.getElementById('cmM1').onchange = e => { CM.m1 = e.target.value; up(); };
  document.getElementById('cmM2').onchange = e => { CM.m2 = e.target.value; up(); };
  document.getElementById('cmMd').onchange = e => { CM.md = e.target.value; up(); };
  document.getElementById('cmMgr').onchange = e => { CM.mgr = e.target.value; up(); };
  document.getElementById('cmEnd').onchange = e => { CM.end = e.target.value; up(); };
  document.getElementById('cmXls').onclick = cmXl;
  document.getElementById('cmCopy').onclick = () => { const tx = [document.getElementById('cmSent').innerText, '', document.querySelector('#tCm thead tr:last-child').innerText.replace(/\n/g, ' '), document.querySelector('#tCm tbody').innerText].join('\n'); navigator.clipboard && navigator.clipboard.writeText(tx); };
  if (typeof fitSticky === 'function') fitSticky();
}
async function cmXl() {                                   // Excel įrodymų failas: mėlynos pradinės reikšmės, juodos formulės
  if (!CM_LAST) return; const t = cmT(), L = lang === 'lt', wb = XL.book(), { rows, E } = CM_LAST;
  const dt = d => ({ v: d + 25569, z: 'yyyy-mm-dd', s: 'in' });
  const out = [[{ v: t.tab + ' – ' + cmMgrLabel(CM.mgr) + ' – ' + iso(E), s: 'title' }], [{ v: t.src + (L ? ' Mėlyni – pradiniai duomenys; juodi – formulės.' : ' Blue – source data; black – formulas.'), s: 'note' }],
    [...t.th, L ? 'Ataskaitos data' : 'Report date', t.M.cum, t.M.ann, t.thD + ' (' + t.M[CM.md] + ')', t.thC].map(v => ({ v, s: 'hdr' }))];
  rows.forEach(R => R.ps.forEach(q => { let fr = null; ['F', 'B'].filter(k => CM[k]).forEach(k => { const r = q.na ? { na: q.na } : q[k], R0 = out.length + 1;
    const base = [R.x.f.name, t.PL[q.eff === 'com' ? 'com' : q.eff] + (q.why ? ' (' + q.why + ')' : ''), k === 'F' ? t.F : t.B];
    if (r.na) { out.push([...base, q.A != null ? dt(q.A) : null, { v: r.na, s: 'note' }]); return; }
    const dif = k === 'B' && fr ? { f: `${CM.md === 'ann' ? 'L' : 'K'}${fr}-${CM.md === 'ann' ? 'L' : 'K'}${R0}`, v: ((q.F[CM.md] - q.B[CM.md]) / 100), z: '0.00%' } : null;
    out.push([...base, dt(r.A), dt(r.d0), { v: r.v0, z: '0.0000', s: 'in' }, dt(r.d1), { v: r.v1, z: '0.0000', s: 'in' }, { f: `J${R0}-D${R0}`, v: r.days, z: '0' }, { v: r.e1 + 25569, z: 'yyyy-mm-dd', s: 'in' },
      { f: `H${R0}/F${R0}-1`, v: r.cum / 100, z: '0.00%', s: 'res' }, { f: `IF(I${R0}>=360,(H${R0}/F${R0})^(365.25/I${R0})-1,"–")`, v: r.ann == null ? '–' : r.ann / 100, z: '0.00%', s: 'res' }, dif, r.w.length ? r.w.join('; ').replace(/\n/g, ': ') : t.yes]);
    if (k === 'F') fr = R0; }); }));
  out.push([], [{ v: t.fx, s: 'note' }]);
  XL.sheet(wb, L ? 'Grąžos' : 'Returns', out, { cols: [34, 30, 10, 12, 12, 12, 12, 12, 8, 12, 14, 14, 16, 40], freeze: { r: 3, c: 1 } });
  await XL.save(wb, `${t.xlName}_${iso(E)}.xlsx`);
}
window.cmXl = cmXl;
(function cmInit() {
  const sec = document.getElementById('cmSec'); if (!sec) return;
  const go = () => { if (CM.done || sec.hidden) return; CM.done = true; renderCm(); (typeof loadBench === 'function' ? loadBench() : Promise.resolve()).then(renderCm); };
  new MutationObserver(go).observe(document.body, { attributes: true, attributeFilter: ['data-ptab'] });
  go();
})();
