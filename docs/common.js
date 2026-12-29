var TR3V = {"lv": "9644caef", "et": "691fe675"};
/* Bendras kodas visiems puslapiams: kalba, tema, antraštė, pagalbinės funkcijos, linijinė diagrama. */
const DAY = 86400000;
const hEsc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const iso = d => new Date(d * DAY).toISOString().slice(0, 10);
const dayOf = s => Math.round(Date.parse(s + 'T00:00:00Z') / DAY);

const I18N = {
  en: {
    refresh: 'Refresh data', refreshTip: 'Opens the data update on GitHub. Tap “Run workflow”, then the green “Run workflow” button. The site updates about 5 minutes later (only the owner can start it).',
    siteTitle: 'Pension funds', monShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], naTip: 'No value: the fund did not exist yet in that period, or the data is not published', theme: 'Theme', period: 'Period', locale: 'en-GB',
    navIndex: 'Market today', printCozy: 'Print / PDF (as on screen)', printPlain: 'Print / PDF (white, for presentations)', printed: 'printed', printSrc: 'sources and methodology – page “About”', navApie: 'About', navManager: 'Manager & fund', navReview: 'Monthly review', srcPfx: 'Source:', srcMeth: 'Methodology →', srcT: { lbh: 'Bank of Lithuania quarterly pension fund results', nav: 'managers’ unit values', aum: 'managers’ net assets', p3: 'managers’ III pillar values', pf: 'Bank of Lithuania portfolio reports', rep: 'unit values, benchmarks, Bank of Lithuania results report', idx: 'MSCI, S&P, ECB', journey: 'Sodra, State Data Agency, laws', kid: 'SEB KIDs and KID calculation files, SEB unit values, Bloomberg (SOLEBLS EUR), Regulation 2017/653' }, navOverview: 'Group charts', navPerformance: 'Performance & peers', navPillar3: 'Pillar III', navPortfolios: 'Portfolios', navAum: 'Assets (AUM)', navReports: 'Reports', navJourney: 'Retirement journey',
    thProvider: 'Manager', thReturn: 'Return', thUnit: 'Unit value', thAssets: 'Net assets, € m',
    dataUntil: 'Data until', updated: 'updated', freshLbl: 'Latest value:',
    freshLate: n => `${n} business day${n === 1 ? '' : 's'} behind the newest data – returns for this provider may be missing or older`,
    foldMore: 'How to read ▾', foldLess: 'Show less ▴', tools: 'Tools', navLbl: 'Pages', themeLight: 'Light theme', themeDark: 'Dark theme', sideOpen: 'Open menu', sideClose: 'Close menu', sideCollapse: 'Collapse menu', sideExpand: 'Expand menu', stLoading: 'Loading data…', stErrT: 'Could not load the data', stErrW: 'The data file did not load (network glitch or the site is being updated). The rest of the page works.', stRetry: 'Try again', stNoSel: 'No funds selected', stNoSelW: 'Select at least one fund above to draw the chart.', stNoPer: 'No data for this period', stNoPerW: 'The selected funds did not exist yet in this period or values are not published. Choose a longer period or other dates.', lateLbl: 'late:', allFresh: n => `all ${n} providers up to date`, freshMore: 'Show each provider’s latest value date',
    srcLbl: 'Other data:', srcLateLbl: 'overdue:', srcBy: d => `next by ${d}`, srcNext: d => `New data expected by ${d} (approximate)`, srcIrreg: 'Updated when the Bank of Lithuania publishes a new file',
    srcK: { p3: 'Pillar III', pf: 'LB portfolio reports', lbr: 'LB results report', fee2: 'LB fees (II)', fee3: 'LB fees (III)', idx: 'Indices', estr: '€STR', cpi: 'Inflation (CPI)' },
    freshOk: 'Up to date', noNew: 'no new data', noData: 'Not enough data for this period.',
    chartLabel: 'Return over the selected period', born: 'Born', turto: 'Payout',
    periods: { '1d': '1 day', '1w': '1 wk', '1m': '1 mo', '3m': '3 mo', '6m': '6 mo', ytd: 'YTD', '1y': '1 yr', '3y': '3 yr', '5y': '5 yr', '10y': '10 yr', max: 'All history', custom: 'Custom' },
  },
  lt: {
    refresh: 'Atnaujinti duomenis', refreshTip: 'Atidaro duomenų atnaujinimą GitHub’e. Paspausk „Run workflow“, tada žalią „Run workflow“ mygtuką. Svetainė atsinaujins maždaug po 5 minučių (paleisti gali tik savininkas).',
    siteTitle: 'Pensijų fondai', monShort: ['saus.', 'vas.', 'kov.', 'bal.', 'geg.', 'birž.', 'liep.', 'rugp.', 'rugs.', 'spal.', 'lapkr.', 'gruod.'], naTip: 'Reikšmės nėra: fondas tuo laikotarpiu dar neveikė arba duomenys neskelbti', theme: 'Tema', period: 'Laikotarpis', locale: 'lt-LT',
    navIndex: 'Rinka šiandien', printCozy: 'Spausdinti / PDF (kaip ekrane)', printPlain: 'Spausdinti / PDF (baltas, prezentacijoms)', printed: 'atspausdinta', printSrc: 'šaltiniai ir metodika – puslapis „Apie“', navApie: 'Apie', navManager: 'Valdytojas ir fondas', navReview: 'Mėnesio apžvalga', srcPfx: 'Šaltinis:', srcMeth: 'Metodika →', srcT: { lbh: 'Lietuvos banko ketvirčio pensijų fondų veiklos rezultatai', nav: 'valdytojų vieneto vertės', aum: 'valdytojų grynieji aktyvai', p3: 'valdytojų III pakopos vertės', pf: 'Lietuvos banko portfelių ataskaitos', rep: 'vieneto vertės, lyginamieji indeksai, LB rezultatų ataskaita', idx: 'MSCI, S&P, ECB', journey: 'Sodra, Valstybės duomenų agentūra, įstatymai', kid: 'SEB PID ir PID skaičiavimo failai, SEB vieneto vertės, Bloomberg (SOLEBLS EUR), Reglamentas 2017/653' }, navOverview: 'Grupių grafikai', navPerformance: 'Rezultatai ir palyginimas', navPillar3: 'III pakopa', navPortfolios: 'Portfeliai', navAum: 'Turtas (AUM)', navReports: 'Ataskaitos', navJourney: 'Kelias į pensiją',
    thProvider: 'Valdytojas', thReturn: 'Grąža', thUnit: 'Vieneto vertė', thAssets: 'Aktyvai, mln. €',
    dataUntil: 'Duomenys iki', updated: 'atnaujinta', freshLbl: 'Paskutinė vertė:',
    freshLate: n => `Atsilieka ${n} d. d. nuo naujausių duomenų – šio tiekėjo grąžos gali nebūti arba ji senesnė`,
    foldMore: 'Kaip skaityti? ▾', foldLess: 'Suskleisti ▴', tools: 'Įrankiai', navLbl: 'Puslapiai', themeLight: 'Šviesi tema', themeDark: 'Tamsi tema', sideOpen: 'Atidaryti meniu', sideClose: 'Uždaryti meniu', sideCollapse: 'Suskleisti meniu', sideExpand: 'Išskleisti meniu', stLoading: 'Kraunami duomenys…', stErrT: 'Duomenų įkelti nepavyko', stErrW: 'Duomenų failas neatsisiuntė (ryšio sutrikimas arba svetainė tuo metu atnaujinama). Kita puslapio dalis veikia.', stRetry: 'Bandyti dar kartą', stNoSel: 'Nepasirinktas nė vienas fondas', stNoSelW: 'Pažymėkite bent vieną fondą virš grafiko.', stNoPer: 'Šiam laikotarpiui duomenų nėra', stNoPerW: 'Pasirinkti fondai tuo metu dar neveikė arba vertės neskelbtos. Pasirinkite ilgesnį laikotarpį arba kitas datas.', lateLbl: 'vėluoja:', allFresh: n => `visi ${n} valdytojai atnaujinti`, freshMore: 'Rodyti kiekvieno valdytojo paskutinės vertės datą',
    srcLbl: 'Kiti duomenys:', srcLateLbl: 'vėluoja:', srcBy: d => `naujų laukiama iki ${d}`, srcNext: d => `Naujų duomenų laukiama iki ${d} (apytiksliai)`, srcIrreg: 'Atnaujinama, kai Lietuvos bankas paskelbia naują failą',
    srcK: { p3: 'III pakopa', pf: 'LB portfelių ataskaitos', lbr: 'LB rezultatų ataskaita', fee2: 'LB mokesčiai (II)', fee3: 'LB mokesčiai (III)', idx: 'Indeksai', estr: '€STR', cpi: 'Infliacija (VKI)' },
    freshOk: 'Duomenys naujausi', noNew: 'nėra naujų duomenų', noData: 'Šiam laikotarpiui duomenų nepakanka.',
    chartLabel: 'Grąžos kitimas pasirinktu laikotarpiu', born: 'Gimę', turto: 'Turto išsaugojimo',
    periods: { '1d': '1 d.', '1w': '1 sav.', '1m': '1 mėn.', '3m': '3 mėn.', '6m': '6 mėn.', ytd: 'Šie metai', '1y': '1 metai', '3y': '3 metai', '5y': '5 metai', '10y': '10 metų', max: 'Visa istorija', custom: 'Pasirinktas' },
  },
};
function addStrings(en, lt) { Object.assign(I18N.en, en); Object.assign(I18N.lt, lt); }

/* Kalbos (savininkas 2026-11-10: „reikia visų 4 kalbų“ – LT, EN, LV, ET; PERTVARKA-SALYS.md). `ulang` – sąsajos kalba; `lang` – turinio kalba
   kode ('lt' arba 'en': latviui ir estui tai, kas dar neišversta, rodoma angliškai). I18N.lv ir I18N.et paveldi I18N.en – vertimai addStrings3(). */
const ULANGS = ['lt', 'en', 'lv', 'et'];
let ulang = 'lt';                       // numatytoji kalba – lietuvių (auditas #28)
try { const l = localStorage.getItem('lang'); if (ULANGS.includes(l)) ulang = l; } catch (e) {}
let lang = ulang === 'lt' ? 'lt' : 'en';
I18N.lv = Object.create(I18N.en); I18N.et = Object.create(I18N.en);
function addStrings3(lv, et) {          // vertimai į latvių ir estų kalbas; objektai papildo angliškus (ko nėra – angliškai)
  [[I18N.lv, lv], [I18N.et, et]].forEach(([o, x]) => Object.entries(x || {}).forEach(([k, v]) => {
    const base = I18N.en[k], own = Object.prototype.hasOwnProperty.call(o, k) ? o[k] : null;
    o[k] = v && typeof v === 'object' && !Array.isArray(v) && base && typeof base === 'object' && !Array.isArray(base) ? Object.assign(Object.create(base), own || {}, v) : v; }));
}
const T = () => I18N[ulang];
/* Visų tekstų vertimas į latvių ir estų kalbas (savininkas 2026-11-10: „išversk į visas kalbas visą dashboard“).
   Kodas tekstus renka LT/EN poromis (`L ? … : …`); LV/ET vartotojui `lang` = 'en', todėl ekrane atsiranda angliškas tekstas.
   Čia jis pakeičiamas pagal žodyną site/i18n.tsv (stulpeliai en, lv, et; build_site.py → docs/i18n_lv.js, i18n_et.js):
   – tikslus atitikmuo (tarpai suglaudinti), arba šablonas: skaičiai → {N}, datos → {D}, mėnesių pavadinimai → {M};
   – verčiami teksto mazgai ir atributai title / placeholder / aria-label / alt, puslapio pavadinimas ir Excel langeliai (xl.js);
   – ko žodyne nėra – lieka angliškai (tools/i18n_scan.js parodo, ko trūksta). Žodynas kraunamas tik LV/ET kalbai. */
const TR3 = { d: null, p: null, last: new WeakMap() };
const TR3_NUM = /(?:(?<![\p{L}\d.,])[+−\-])?(?:\d{1,3}(?:[   ,]\d{3}(?!\d))+|\d+)(?:[.,]\d+)?/gu,
  TR3_DATE = /\b\d{4}-\d\d-\d\d\b/g,
  TR3_MON = /\b(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g,
  TR3_MONS = { lv: { s: ['janv.', 'febr.', 'marts', 'apr.', 'maijs', 'jūn.', 'jūl.', 'aug.', 'sept.', 'okt.', 'nov.', 'dec.'], l: ['janvāris', 'februāris', 'marts', 'aprīlis', 'maijs', 'jūnijs', 'jūlijs', 'augusts', 'septembris', 'oktobris', 'novembris', 'decembris'],
      gen: ['janvāra', 'februāra', 'marta', 'aprīļa', 'maija', 'jūnija', 'jūlija', 'augusta', 'septembra', 'oktobra', 'novembra', 'decembra'], loc: ['janvārī', 'februārī', 'martā', 'aprīlī', 'maijā', 'jūnijā', 'jūlijā', 'augustā', 'septembrī', 'oktobrī', 'novembrī', 'decembrī'] },
    et: { s: ['jaan', 'veebr', 'märts', 'apr', 'mai', 'juuni', 'juuli', 'aug', 'sept', 'okt', 'nov', 'dets'], l: ['jaanuar', 'veebruar', 'märts', 'aprill', 'mai', 'juuni', 'juuli', 'august', 'september', 'oktoober', 'november', 'detsember'],
      gen: ['jaanuari', 'veebruari', 'märtsi', 'aprilli', 'mai', 'juuni', 'juuli', 'augusti', 'septembri', 'oktoobri', 'novembri', 'detsembri'], loc: ['jaanuaril', 'veebruaril', 'märtsil', 'aprillil', 'mail', 'juunil', 'juulil', 'augustil', 'septembril', 'oktoobril', 'novembril', 'detsembril'] } },
  TR3_ML = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function TR3_ADD(d) {                    // docs/i18n_{lv,et}.js: { angliškas tekstas arba šablonas: vertimas }; {*} – bet koks tekstas (pvz. fondo pavadinimas)
  TR3.d = TR3.d || new Map(); TR3.w = TR3.w || [];
  Object.entries(d).forEach(([k, v]) => k.includes('{*}') ? TR3.w.push([new RegExp('^' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\\\{\\\*\\\}/g, '(.+?)') + '$'), v]) : TR3.d.set(k, v));
}
const TR3_MGR = /\b(Allianz|Artea|Goindex|Luminor|SEB|Swedbank|INVL|Citadele|CBL|INDEXO|Indexo|Signet|LHV|Tuleva)\b/g;
function tr3Key(s) {                     // šablono raktas ir pakeisti fragmentai (eilės tvarka): {D} data, {M} mėnuo, {P} valdytojas, {N} skaičius
  const toks = [];
  const k = s.replace(new RegExp(`${TR3_DATE.source}|${TR3_MON.source}|${TR3_MGR.source}|${TR3_NUM.source}`, 'gu'), m => {
    const t = /^\d{4}-\d\d-\d\d$/.test(m) ? 'D' : TR3_ML.some(x => x === m || x.slice(0, 3) === m) ? 'M' : /^\p{L}/u.test(m) ? 'P' : 'N';
    toks.push(m); return `{${t}}`; });
  return [k, toks];
}
TR3_MONS.lv.in = TR3_MONS.lv.loc; TR3_MONS.lv.from = TR3_MONS.lv.gen;   // {M:in} – „mėnesį“ (LV vietininkas, ET inesyvas), {M:from} – „nuo“ (LV kilmininkas, ET elatyvas)
TR3_MONS.et.in = ['jaanuaris', 'veebruaris', 'märtsis', 'aprillis', 'mais', 'juunis', 'juulis', 'augustis', 'septembris', 'oktoobris', 'novembris', 'detsembris'];
TR3_MONS.et.from = ['jaanuarist', 'veebruarist', 'märtsist', 'aprillist', 'maist', 'juunist', 'juulist', 'augustist', 'septembrist', 'oktoobrist', 'novembrist', 'detsembrist'];
function tr3Mon(m, f) {                 // mėnuo: {M} – kaip angliškai (trumpas / ilgas), {M:gen} – kilmininkas, {M:loc} – vietininkas (LV „septembrī“, ET „septembril“)
  const i = TR3_ML.findIndex(x => x === m || x.slice(0, 3) === m), o = TR3_MONS[ulang]; if (i < 0 || !o || m.length < 3) return m;
  return f && o[f] ? o[f][i] : m.length > 3 || m === 'May' ? o.l[i] : o.s[i]; }
function tr3(s, deep) {                  // vienas tekstas: vertimas arba tas pats tekstas
  if (!TR3.d || (ulang !== 'lv' && ulang !== 'et') || typeof s !== 'string' || !/[A-Za-z]{2}/.test(s)) return s;
  const m = s.match(/^(\s*(?:• +)?)([\s\S]*?)(\s*)$/), core = m[2].replace(/\s+/g, ' ');
  let v = TR3.d.get(core);
  if (v == null) {
    const [k, toks] = tr3Key(core);
    let t = toks.length ? TR3.d.get(k) : null;
    if (t == null) for (const [re, w] of TR3.w) { const g = k.match(re); if (g) { let j = 1; const sub = x => { const v = TR3.d.get(x); return v != null && !/\{\d/.test(v) ? v : x; };  // {*} viduje – žinomos frazės (pvz. sąrašas „a; b“) irgi verčiamos
      t = w.replace(/\{\*\}/g, () => { const c = g[j++]; return c.split('; ').map(sub).join('; '); }); break; } }
    if (t == null) {                    // dalimis: „Šaltinis · Tema“, „Antraštė: SEB“ (valdytojo ar fondo vardas lieka)
      if (deep) return s;
      for (const sep of [' · ', ': ', ' – ']) {
        if (!core.includes(sep)) continue;
        const ps = core.split(sep), tp = ps.map(x => tr3(x, 1));
        if (tp.some((x, i) => x !== ps[i])) return m[1] + tp.join(sep) + m[3];
      }
      return s;
    }
    let i = 0; v = /\{\d+(:\w+)?\}/.test(t) ? t.replace(/\{(\d+)(?::(\w+))?\}/g, (_, n, f) => tr3Mon(toks[n - 1] || '', f))
      : t.replace(/\{[NDMP](?::(\w+))?\}/g, (_, f) => tr3Mon(toks[i++] || '', f));
  }
  return m[1] + v + m[3];
}
const TR3_ATTR = ['title', 'placeholder', 'aria-label', 'alt'];
function tr3El(e) {
  if (e.closest && e.closest('[translate=no],.notranslate')) return;
  TR3_ATTR.forEach(a => { const v = e.getAttribute && e.getAttribute(a); if (v) { const t = tr3(v); if (t !== v) e.setAttribute(a, t); } });
}
function tr3Text(n) {
  const p = n.parentElement; if (!p || /^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/.test(p.tagName) || p.closest('[translate=no],.notranslate')) return;
  const v = n.nodeValue; if (TR3.last.get(n) === v) return;
  const t = tr3(v); if (t !== v) n.nodeValue = t; TR3.last.set(n, t);
}
function tr3Tree(r) {
  if (!r) return;
  if (r.nodeType === 3) return tr3Text(r);
  if (r.nodeType !== 1 && r.nodeType !== 9) return;
  if (r.nodeType === 1) tr3El(r);
  const w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT); let n;
  while ((n = w.nextNode())) n.nodeType === 3 ? tr3Text(n) : tr3El(n);
}
function tr3Doc() { if (TR3.d && (ulang === 'lv' || ulang === 'et')) { tr3Tree(document.documentElement); const t = tr3(document.title); if (t !== document.title) document.title = t; } }
function tr3Load(cb) {                  // žodynas kraunamas tik latvių / estų kalbai; puslapio pradžioje – sinchroniškai (prieš piešiant)
  if (ulang !== 'lv' && ulang !== 'et') return;
  if (TR3.lg === ulang) return cb && cb();
  TR3.d = null; TR3.lg = ulang;
  const src = `i18n_${ulang}.js?v=${(typeof TR3V !== 'undefined' && TR3V[ulang]) || ''}`;
  if (document.readyState === 'loading' && !cb) { document.write(`<script src="${src}"><\/script>`); return; }
  const s = document.createElement('script'); s.src = src; s.onload = () => { tr3Doc(); cb && cb(); }; document.head.append(s);
}
if (typeof MutationObserver !== 'undefined') new MutationObserver(ms => {
  if (!TR3.d || (ulang !== 'lv' && ulang !== 'et')) return;
  ms.forEach(m => m.type === 'childList' ? m.addedNodes.forEach(tr3Tree) : m.type === 'characterData' ? tr3Text(m.target) : tr3El(m.target));
}).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: TR3_ATTR });
tr3Load();
addEventListener('DOMContentLoaded', tr3Doc);
// Vienas skaičių formatas visur (auditas #31): procentai – visada 2 skaitmenys po kablelio, LT – tarpas prieš %
const pctSfx = () => lang === 'lt' ? ' %' : '%';
const num = (x, p = 2) => x.toLocaleString(T().locale, { minimumFractionDigits: p, maximumFractionDigits: p });
const pct = (x, p = 2) => (x >= 0 ? '+' : '−') + num(Math.abs(x), 2) + pctSfx();
const pctPlain = (x, p = 1) => (x < 0 ? '−' : '') + num(Math.abs(x), 2) + pctSfx();
const colorOf = id => `var(--s${DATA.providers.findIndex(p => p.id === id) + 1})`;
const labelOf = id => DATA.providers.find(p => p.id === id).label;
const CAT3 = { lt: { bond: 'Obligacijų fondai', mixed: 'Mišraus investavimo fondai', equity: 'Akcijų fondai' }, en: { bond: 'Bond funds', mixed: 'Mixed funds', equity: 'Equity funds' } };
const groupLabel = g => g.lbl ? g.lbl[lang] || g.lbl.lt : g.id === 'turto' ? T().turto : (CAT3[lang] || CAT3.lt)[g.id] || g.id.replace('-', '–');

try { const t = localStorage.getItem('theme'); if (t) document.documentElement.dataset.theme = t; } catch (e) {}
const isDarkUI = () => { const t = document.documentElement.dataset.theme; return t === 'dark' || (!t && matchMedia('(prefers-color-scheme: dark)').matches); };
/* Naujas dizainas (2026-11-10, bandomasis): tas pats turinys, kitas apvalkalas – style.css blokas [data-design="v2"]; įjungiama Įrankių meniu, prisimenama naršyklėje (?design=v2 / ?design=v1) */
document.documentElement.dataset.design = 'v2';   // vienintelis dizainas (savininkas 2026-11-10: bandomojo jungiklio ir senojo dizaino nereikia)
try { localStorage.removeItem('design'); } catch (e) {}
document.documentElement.dataset.pl = document.documentElement.dataset.pd = 'w';   // šilta v2 paletė (style.css)
/* Pristatymas (savininkas 2026-11-11, present.html + present.js): ?embed=1 – puslapis be meniu, antraštės, nuotraukos ir poraštės,
   tiesiai nurodytame skirtuke; taip pristatymo skaidrė rodo tikrą, šios dienos puslapį (nieko nedubliuojant). Stiliai – style.css [data-embed]. */
const EMBED = /[?&]embed=1(&|$)/.test(location.search);
if (EMBED) document.documentElement.dataset.embed = '1';

/* „Atnaujinti duomenis“ mygtukas rodomas tik savininko naršyklėje: įjungiama vieną kartą atidarius bet kurį puslapį su ?owner=1
   (išjungiama ?owner=0). Tai tik paslėpimas, ne apsauga: paleisti atnaujinimą GitHub'e vis tiek gali tik savininkas. */
function isOwner() {
  try {
    const q = new URLSearchParams(location.search).get('owner');
    if (q === '1') localStorage.setItem('owner', '1');
    if (q === '0') localStorage.removeItem('owner');
    return localStorage.getItem('owner') === '1';
  } catch (e) { return false; }
}
// Navigacijos ikonos (auditas #41): paprastos linijinės, spalva – kaip teksto
const NAV_ICONS = {
  apie: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  how: '<circle cx="5" cy="6" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M7.5 6h9M6.3 8.2l4.4 7.6M17.7 8.2l-4.4 7.6"/>',
  index: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/>',
  manager: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
  review: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M9 3v4M15 3v4M8 14h3M8 17h6"/>',
  performance: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  overview: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  pillar3: '<path d="M12 3 2 8l10 5 10-5-10-5zM2 13l10 5 10-5M2 18l10 5 10-5"/>',
  aum: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
  portfolios: '<path d="M21 12A9 9 0 1 1 12 3v9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>',
  reports: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  journey: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  facts: '<path d="M4 4h16v16H4z"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
  baltic: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9s1.3-6.3 3.8-9z"/>',
};
/* „Grupių grafikai“, „Kategorijų grafikai“ ir „Visi fondai – rodikliai“ sujungti į „Linijinės grąžų diagramos“ (savininkas 2026-12-01) – senos nuorodos veda ten, rodomos visos grupės */
{ const f = location.pathname.split('/').pop(), m = f === 'overview.html' ? 'performance' : f === 'pillar3.html' ? 'performance3' : (/^(baltic_[a-z]+3?)_ov\.html$/.exec(f) || [])[1];
  if (m && !/[?&]embed=1/.test(location.search)) location.replace(`${m}.html#tab=fund&g=all`); }
const NAV_PAGES = ['index', 'review', 'ops', 'performance', 'performance3', 'manager', 'overview', 'pillar3', 'aum', 'portfolios', 'reports', 'newsletter', 'journey', 'baltic', 'how', 'apie'];
const navKey = p => 'nav' + p[0].toUpperCase() + p.slice(1);
const svgI = (body, s = 16) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const SUN = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';
const MOON = '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>';
const MENU = '<path d="M4 6h16M4 12h16M4 18h16"/>', CHEV_L = '<path d="M15 6l-6 6 6 6"/>';
/* Šoninio meniu elgsena: suskleidimas (kompiuteryje, įsimenamas), ištraukimas (≤ 1000 px), Esc ir fokusavimas klaviatūrai */
const SIDE_MQ = matchMedia('(max-width: 1000px)');
try { if (localStorage.getItem('side') === 'mini') document.documentElement.classList.add('side-mini'); } catch (e) {}
function sideLabels() {
  const t = T(), el = document.documentElement, tg = document.getElementById('sideTg'), mb = document.getElementById('menuBtn'); if (!tg) return;
  const mini = el.classList.contains('side-mini') && !SIDE_MQ.matches, open = el.classList.contains('side-open');
  tg.title = SIDE_MQ.matches ? t.sideClose : mini ? t.sideExpand : t.sideCollapse; tg.setAttribute('aria-label', tg.title);
  tg.querySelector('.nl').textContent = SIDE_MQ.matches ? t.sideClose : t.sideCollapse;
  tg.setAttribute('aria-expanded', SIDE_MQ.matches ? open : !mini);
  if (mb) { mb.title = t.sideOpen; mb.setAttribute('aria-label', t.sideOpen); mb.setAttribute('aria-expanded', open); }
  document.getElementById('side').querySelectorAll('.nav a[data-s]').forEach(a => a.title = mini ? (t.secNav[a.dataset.s] || '') : '');
}
function sideUI(side, scrim) {
  const el = document.documentElement, mb = () => document.getElementById('menuBtn');
  const setOpen = (on, focus) => {
    el.classList.toggle('side-open', on); scrim.hidden = !on; sideLabels();
    if (on && focus) (side.querySelector('.nav [aria-current]') || side.querySelector('a')).focus();
    if (!on && focus && mb()) mb().focus();
  };
  document.getElementById('sideTg').addEventListener('click', () => {
    if (SIDE_MQ.matches) return setOpen(false, true);
    const mini = el.classList.toggle('side-mini');
    try { localStorage.setItem('side', mini ? 'mini' : 'full'); } catch (e) {}
    sideLabels(); setTimeout(() => { window.dispatchEvent(new Event('resize')); if (typeof fitSticky === 'function') fitSticky(); }, 220);   // grafikai ir lentelės – pagal naują plotį
  });
  mb().addEventListener('click', () => setOpen(!el.classList.contains('side-open'), true));
  scrim.addEventListener('click', () => setOpen(false, true));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && el.classList.contains('side-open')) setOpen(false, true); });
  SIDE_MQ.addEventListener('change', () => setOpen(false, false));
}

/* Antraštė (auditas #41): ženkliukas ir pavadinimas, šviežumo eilutė, lipni navigacija vienoje eilutėje su ikonomis,
   įrankiai – „⋯ Įrankiai“ meniu, kalba ir tema – ikonos kampe. onLang – iš naujo nupiešia puslapį. */
function renderHeader(active, onLang) {
  const h = document.getElementById('top');
  document.body.dataset.page = active;
  PCTRY = pageCtry(active);
  { const hb = String(active).replace(/_(lv|ee)$/, '');   // šalies kopijos (index_lv, facts_ee …): kiti skirtukai – tos šalies puslapiuose, nesantys – pilki
    if (HOME_PAGES.includes(hb)) document.querySelectorAll('[data-tab]').forEach(p => { const o = TAB_HOME[p.dataset.tab];
      if (o && o !== hb) { p.dataset.off = hb === active ? o : ctryHref(o, PCTRY) || `${o}.html`; p.hidden = true; }
      else if (hb !== active && HOME_NA[p.dataset.tab]) p.dataset.na = HOME_NA[p.dataset.tab]; });
    if (hb !== active && typeof ctryTexts === 'function') ctryTexts(PCTRY); }
  { let k = null; try { k = new URLSearchParams(location.hash.slice(1)).get('tab'); } catch (e) {}
    const o = k && document.querySelector(`[data-tab="${k}"][data-off]`); if (o) location.replace(/\.html/.test(o.dataset.off) ? o.dataset.off : `${o.dataset.off}.html${location.hash}`); }
  if (tabGroupOf(active) && !document.querySelector('[data-tab]')) setTimeout(() => { if (!document.querySelector('#snav .pnav')) addSubnav([]); });
  h.innerHTML = `<div class="hrow"><button class="btn ico menu-btn" type="button" id="menuBtn" aria-controls="side" aria-expanded="false">${svgI(MENU)}</button><a class="brand" href="${ctryHome(PCTRY)}"><img src="favicon.svg" width="28" height="28" alt=""><h1 id="title"></h1><span class="crumb" id="crumb"></span></a><div class="ctry" id="ctry" role="group"></div><div class="ctry plsw" id="plSw" role="group" hidden></div>
    <div class="srch"><svg class="qico" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input type="search" id="q" autocomplete="off" aria-expanded="false" aria-controls="qPanel"><kbd>/</kbd><div class="qpanel" id="qPanel" hidden></div></div>
    <div class="top-tools"><div class="tmwrap"><button class="btn" type="button" id="tmBtn" aria-expanded="false" aria-haspopup="true"></button>
      <div class="tmpanel" id="tmPanel" hidden><div class="tm-acts" id="tmActs"></div>
        <a class="btn" id="opsLink" href="ops.html"></a><a class="btn" id="presLink" href="present.html"></a>
        <a class="btn" id="refresh" hidden href="https://github.com/VytisCode/pension-fund-tracker/actions/workflows/update.yml" target="_blank" rel="noopener">↻ <span></span></a>
        <div class="dlwrap"><button class="btn" type="button" id="dlBtn" aria-expanded="false"></button><div class="dlpanel" id="dlPanel" hidden></div></div></div></div>
      <select class="btn ico langsel" id="lang">${ULANGS.map(l => `<option value="${l}">${l.toUpperCase()}</option>`).join('')}</select><button class="btn ico" type="button" id="theme"></button></div></div>
    <div class="status"><button type="button" class="stbtn" id="stBtn" aria-expanded="false"></button><span class="sub" id="sub"></span></div>
    <div class="fresh" id="fresh" hidden></div>`;
  /* Šoninis meniu (UI atnaujinimas 2026-10-17): kompiuteryje – kairėje, suskleidžiamas iki ikonų juostos (įsimenama);
     planšetėje ir telefone – ištraukiamas mygtuku ☰. Viršuje lieka lipni juosta su skyriaus puslapiais ir skirtukais. */
  const nav = document.createElement('nav');
  nav.className = 'snav'; nav.id = 'snav';
  const cur = secPage(active);
  const sec = SECTIONS.find(s => s.pages.includes(cur));
  const subs = s => s.pages.filter(p => p !== 'ops' || active === 'ops');   // Duomenų kalendorius – įrankių meniu (kolegoms nereikalingas)
  const lnk = p => { const h = ctryHref(p, PCTRY); return h ? `href="${h}"` : `href="#" class="na" aria-disabled="true" data-na="${p}"`; };   // šalyje nesantis puslapis – pilkas
  const secLnk = s => lnk(s.pages.find(x => ctryHref(x, PCTRY)) || s.pages[0]);
  nav.innerHTML = sec && sec.pages.length > 1 ? `<div class="subnav">${subs(sec).map(p => `<a ${lnk(p)} data-p="${p}"></a>`).join('')}</div>` : '';
  h.after(nav);
  if (sec && SEC_IMG[sec.id]) {          // skyriaus nuotraukų juosta (auditas 2026-10-21: nuotraukos – orientacijai, ne dekoracijai)
    const st = document.createElement('div'); st.className = 'sechero'; st.style.backgroundImage = `url(img/${secImg(sec.id, active)}.jpg)`;
    st.innerHTML = '<div class="shtx"><span id="secName"></span><p id="secDesc"></p></div>'; nav.before(st); document.body.classList.add('has-hero'); document.body.classList.toggle('pg-home', sec.id === 'home');
    if (document.documentElement.dataset.design === 'v2' && sec.id === 'home') {   // naujas dizainas: skirtukai virš nuotraukos, pagrindiniai skaičiai – ant nuotraukos (tik Pradžios „Šiandien“)
      st.before(nav);
      const big = document.getElementById('big'), rr = big && big.parentNode.querySelector(':scope > .refrow');
      if (big) { const ov = document.createElement('div'); ov.className = 'hkpi'; if (rr) ov.append(rr); ov.append(big); st.append(ov); st.classList.add('has-kpi'); document.body.classList.add('home-kpi'); }
    }
    const bg = document.createElement('div'); bg.className = 'pagebg'; bg.style.backgroundImage = st.style.backgroundImage; document.body.prepend(bg);   // savininkas 2026-10-21: nuotraukos – ir fono dalis
  }
  if ('IntersectionObserver' in window) {   // naujas dizainas: skirtukų juostos fonas tik prilipus (kitaip matosi kitokio atspalvio juosta)
    const sent = document.createElement('div'); sent.style.cssText = 'height:1px;margin-bottom:-1px'; nav.before(sent);
    new IntersectionObserver(([e]) => nav.classList.toggle('stuck', !e.isIntersecting)).observe(sent);
  }
  const side = document.createElement('aside');
  side.className = 'side'; side.id = 'side';
  side.innerHTML = `<button class="side-tg" type="button" id="sideTg" aria-controls="side">${svgI(CHEV_L)}<span class="nl"></span></button>`
    + `<div class="nav">${SECTIONS.map(s => (s.id === 'jr' ? `<div class="nav-grp">${{ lt: 'Kita', en: 'More', lv: 'Cits', et: 'Muu' }[ulang] || 'More'}</div>` : '') + `<a ${secLnk(s)} data-s="${s.id}">${svgI(NAV_ICONS[s.icon])}<span class="nl"></span></a>`
      + (s === sec && s.pages.length > 1 ? `<div class="side-sub">${subs(s).map(p => `<a ${lnk(p)} data-p="${p}"></a>`).join('')}</div>` : '')).join('')}`
    + `<a href="how.html" data-s="how" class="nav-about">${svgI(NAV_ICONS.how)}<span class="nl"></span></a><a href="apie.html" data-s="about" class="nav-about nav-about2">${svgI(NAV_ICONS.apie)}<span class="nl"></span></a></div>`;
  const scrim = document.createElement('div'); scrim.className = 'side-scrim'; scrim.hidden = true;
  document.body.prepend(side, scrim);
  sideUI(side, scrim);
  document.addEventListener('click', e => { const a = e.target.closest('a.na[data-na]'); if (!a) return; e.preventDefault(); ctryNa(a.dataset.na, PCTRY, a); });
  document.getElementById('ctry').addEventListener('click', e => { const b = e.target.closest('a[data-c]'); if (!b) return; try { localStorage.setItem('ctry', b.dataset.c); } catch (er) {} });
  const acts = document.getElementById('actions');
  if (acts) document.getElementById('tmActs').append(acts);   // puslapio veiksmų mygtukai (Kopijuoti, Excel, Spausdinti) – į meniu
  /* Spausdinimas (auditas #51): du dizainai – jaukus (kaip ekrane) ir baltas (prezentacijoms); antraštė su data ir šaltiniais */
  const pr = document.createElement('div'); pr.className = 'tm-print';
  pr.innerHTML = '<button class="btn" type="button" data-p="cozy"></button><button class="btn" type="button" data-p="plain"></button>';
  document.getElementById('tmActs').append(pr);
  pr.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; document.documentElement.dataset.print = b.dataset.p; tmShow(false); setTimeout(() => window.print(), 50); });
  addEventListener('afterprint', () => { delete document.documentElement.dataset.print; });
  const ph = document.createElement('div'); ph.className = 'printhead'; h.prepend(ph);
  const fillPh = () => { const t = T(); ph.innerHTML = `<b>${t.siteTitle} · ${t[navKey(active)] || t.subNav[active] || ''}</b> · ${typeof FRESH !== 'undefined' ? `${t.dataUntil} ${iso(FRESH.top)} · ` : ''}${t.printed} ${new Date().toISOString().slice(0, 10)} · ${t.printSrc}`; };
  addEventListener('beforeprint', fillPh);
  const tmb = document.getElementById('tmBtn'), tmp = document.getElementById('tmPanel');
  const tmShow = on => { tmp.hidden = !on; tmb.setAttribute('aria-expanded', on); };
  const el = document.documentElement, isDark = () => el.dataset.theme === 'dark' || (!el.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches);
  const apply = () => {
    el.lang = ulang;
    const t = T();
    document.getElementById('title').textContent = t.siteTitle;
    ctryRender(active); ctryAvail();
    { const cp = secPage(active), cs = SECTIONS.find(s => s.pages.includes(cp)), sn = cs ? t.secNav[cs.id] : active === 'apie' ? t.secNav.about : active === 'how' ? t.secNav.how : '', pn = t.subNav[cp];   // „Jūs esate čia“ (auditas 2026-10-21)
      const sh = document.getElementById('secName'); if (sh) sh.innerHTML = `${sn}${pn && pn !== sn && cs.pages.length > 1 ? ` <small>${pn}</small>` : ''}`;
      const sd = document.getElementById('secDesc'); if (sd && cs) sd.textContent = t.secDesc[cs.id] || '';
      document.getElementById('crumb').innerHTML = sn ? `<span>${sn}</span>${pn && pn !== sn && cs.pages.length > 1 ? `<span>${pn}</span>` : ''}` : ''; }
    document.getElementById('opsLink').textContent = '🗓 ' + t.navOps; { const pl = document.getElementById('presLink'); if (pl) { pl.textContent = '▶ ' + ({ lt: 'Pristatymas', en: 'Presentation', lv: 'Prezentācija', et: 'Esitlus' }[ulang] || 'Presentation'); pl.href = 'present.html' + (PCTRY && PCTRY !== 'LT' ? '#c=' + PCTRY : ''); } }
    const rb = document.getElementById('refresh'); rb.title = t.refreshTip; rb.querySelector('span').textContent = t.refresh; rb.hidden = !isOwner();
    const lb = document.getElementById('lang');
    lb.value = ulang; lb.title = t.langLbl; lb.setAttribute('aria-label', t.langLbl);
    [...lb.options].forEach(o => { o.textContent = `${o.value.toUpperCase()} – ${LANG_NAMES[o.value]}`; });
    const tb = document.getElementById('theme'), dark = isDark();
    tb.innerHTML = svgI(dark ? SUN : MOON); tb.title = dark ? t.themeLight : t.themeDark; tb.setAttribute('aria-label', tb.title);
    nav.setAttribute('aria-label', t.navLbl);
    sideLabels();
    side.querySelectorAll('.nav a[data-s]').forEach(a => {
      a.querySelector('.nl').textContent = t.secNav[a.dataset.s]; a.title = a.classList.contains('na') ? `${t.secNav[a.dataset.s]} – ${ctryWhy(a.dataset.na, PCTRY)}` : t.secNav[a.dataset.s];
      if ((sec && a.dataset.s === sec.id) || (active === 'apie' && a.dataset.s === 'about') || (active === 'how' && a.dataset.s === 'how')) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.querySelectorAll('.subnav a, .side-sub a').forEach(a => {
      a.textContent = t.subNav[a.dataset.p];
      if (a.dataset.p === secPage(active)) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
      if (a.classList.contains('na')) a.title = ctryWhy(a.dataset.p, PCTRY);
    });
    const qb = document.getElementById('q'); qb.placeholder = t.qPh; qb.setAttribute('aria-label', t.qPh);
    { const bx = active.match(/^baltic_(lt|lv|ee)(3?)(?:_ov)?$/), cn = { lt: ['Lietuva', 'Lithuania'], lv: ['Latvija', 'Latvia'], ee: ['Estija', 'Estonia'] };   // Baltijos „Rezultatų“ kopijos – šalis ir pakopa (buvo tuščia)
      const nm = bx ? `${cn[bx[1]][lang === 'lt' ? 0 : 1]} · ${bx[2] ? 'III' : 'II'} ${lang === 'lt' ? 'pakopa' : 'pillar'} · ${t.secNav.results}` : t[navKey(active)] || t.subNav[active] || t.subNav[PAGE_ALIAS[active]] || t.subNav[secPage(active)] || '';
      document.title = `${nm} · ${t.siteTitle}`; }   // savas pavadinimas kiekvienam puslapiui (auditas #26)
    document.getElementById('tmBtn').innerHTML = `⋯<span class="tml"> ${t.tools}</span>`; document.getElementById('tmBtn').title = t.tools;
    pr.querySelector('[data-p=cozy]').textContent = '🖶 ' + t.printCozy; pr.querySelector('[data-p=plain]').textContent = '🖶 ' + t.printPlain;
    document.getElementById('dlBtn').textContent = '⬇ ' + t.dlBtn; if (!document.getElementById('dlPanel').hidden) dlRender();
    freshRender();
  };
  document.getElementById('lang').addEventListener('change', e => {
    const was = ulang; ulang = ULANGS.includes(e.target.value) ? e.target.value : 'lt'; lang = ulang === 'lt' ? 'lt' : 'en';
    try { localStorage.setItem('lang', ulang); } catch (er) {}
    if (was === 'lv' || was === 'et') { location.reload(); return; }   // išversti tekstai neatsiverčia atgal – puslapis perkraunamas
    apply(); onLang(); tr3Load(() => {});
  });
  document.getElementById('theme').addEventListener('click', () => {
    el.dataset.theme = isDark() ? 'light' : 'dark';
    try { localStorage.setItem('theme', el.dataset.theme); } catch (e) {}
    apply(); if (p3Colors.on) p3Colors(); if (typeof onLang === 'function') onLang();   // lentelių spalvos (heatmap) priklauso nuo temos
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', apply);
  tmb.addEventListener('click', () => tmShow(tmp.hidden));
  const dlb = document.getElementById('dlBtn'), dlp = document.getElementById('dlPanel');
  dlb.addEventListener('click', () => { dlp.hidden = !dlp.hidden; dlb.setAttribute('aria-expanded', !dlp.hidden); if (!dlp.hidden) dlRender(); });
  document.addEventListener('click', e => { if (e.isTrusted && !tmp.hidden && !e.target.closest('.tmwrap')) tmShow(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !tmp.hidden) { tmShow(false); tmb.focus(); } });
  const sb = document.getElementById('stBtn'), fr = document.getElementById('fresh');
  sb.addEventListener('click', () => { fr.hidden = !fr.hidden; sb.setAttribute('aria-expanded', !fr.hidden); });
  if (typeof FRESH === 'undefined') {     // šviežumo duomenys – mažas bendras failas, kraunamas visuose puslapiuose
    const s = document.createElement('script');
    s.src = 'data_fresh.js?h=' + new Date().toISOString().slice(0, 13).replace(/\D/g, '');
    s.onload = freshRender; document.head.append(s);
  }
  apply();
  const row = nav.querySelector('.subnav');
  if (row) { const act = row.querySelector('[aria-current]'); if (act && row.scrollWidth > row.clientWidth) row.scrollLeft = act.offsetLeft - 16;   // telefone aktyvus puslapis matomas
    row.addEventListener('scroll', () => scrollEdges(row), { passive: true }); scrollEdges(row); }
  searchUI(); goTo();
  return apply;
}

/* Duomenų šviežumas: kiekvieno tiekėjo seniausia iš paskutinių fondų verčių dienų (uždaryti fondai,
   neatnaujinti > 30 d., neskaičiuojami). Atsiliekantys nuo naujausios dienos paryškinami. */
// Lentelių antraštės lieka matomos slenkant (auditas #20). Telpanti lentelė – antraštė prilimpa ekrano viršuje (po lipnia juosta);
// platesnė už ekraną – lentelė gauna aukščio ribą, o antraštė prilimpa jos viduje
function fitSticky() {
  const nav = document.getElementById('snav'), navh = nav && getComputedStyle(nav).position === 'sticky' ? nav.offsetHeight : 0;   // lipni navigacija (auditas #41)
  const bar = [...document.querySelectorAll('.bar.sticky, .jnav')].find(b => getComputedStyle(b).position === 'sticky');
  document.documentElement.style.setProperty('--navh', navh + 'px');
  if (nav) nav.querySelectorAll('.nav, .pnav').forEach(scrollEdges);
  document.documentElement.style.setProperty('--stick', navh + (bar ? bar.offsetHeight : 0) + 'px');
  document.querySelectorAll('.scroll').forEach(sc => {
    if (!sc.querySelector('thead')) return;
    sc.classList.remove('stick', 'stickbox', 'freeze');
    const fits = sc.scrollWidth <= sc.clientWidth + 1 && getComputedStyle(sc).maxHeight === 'none';   // savo aukščio ribą turinčios lentelės lieka dėžutėje
    sc.classList.add(fits ? 'stick' : 'stickbox');
    const th0 = sc.querySelector('thead th');   // pirmas stulpelis užšaldomas, kai jame pavadinimas (ne siauras numeris)
    sc.classList.toggle('freeze', !fits && !!th0 && th0.offsetWidth >= 80 && th0.offsetWidth < sc.clientWidth / 2);
    if (!sc.dataset.edges) { sc.dataset.edges = 1; sc.addEventListener('scroll', () => scrollEdges(sc), { passive: true }); }
    scrollEdges(sc);
    sc.querySelectorAll('thead tr').forEach((tr, i, rows) => tr.style.setProperty('--rowoff', (i ? rows[i - 1].offsetTop + rows[i - 1].offsetHeight - rows[0].offsetTop : 0) + 'px'));   // kelių eilučių antraštė
  });
  // „–“ langeliai: užuomina, kodėl reikšmės nėra (auditas #49)
  document.querySelectorAll('td').forEach(td => { if (!td.title && td.textContent.trim() === '–') td.title = T().naTip; });
}
// plačios lentelės: šešėlis prie užšaldyto pirmo stulpelio ir išblukęs dešinys kraštas rodo, kad galima slinkti į šonus (auditas #21, #22)
function scrollEdges(sc) {
  sc.classList.toggle('sl', sc.scrollLeft > 1);
  sc.classList.toggle('sr', sc.scrollLeft + sc.clientWidth < sc.scrollWidth - 1);
}
// Ilgi paaiškinimai po lentelėmis (auditas #45): matomas pirmas sakinys, likusi dalis – po „Kaip skaityti? ▾“.
// Puslapiui perrašius pastabą (kalba, laikotarpis), ji suskleidžiama iš naujo; atskleista lieka atskleista.
const foldOpen = new Set();
const NO_STOP = /(^|[\s(„“\"])([^\s(„“\"]{1,3}|angl|proc|pvz|plg|apyt)$/i;     // „2025 m.“, „mėn.“, „mln.“, „pvz.“ – ne sakinio pabaiga
function foldNotes() {
  document.querySelectorAll('p.note, div.note').forEach((n, i) => {
    if (n.hidden || n.querySelector('.nt-btn') || n.closest('.tmpanel')) return;
    const len = n.textContent.length; if (len < 170) return;
    const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT); let seen = 0, node, at = -1;
    while (at < 0 && (node = w.nextNode())) {
      const re = /[.!?](?=\s)/g; let m;
      while ((m = re.exec(node.data))) if (seen + m.index >= 40 && !NO_STOP.test(node.data.slice(0, m.index))) { at = m.index + 1; break; }
      if (at < 0) seen += node.data.length;
    }
    if (at < 0 || len - seen - at < 60) return;            // vienas ilgas sakinys arba trumpa uodega – nesuskleidžiame
    const r = document.createRange(); r.setStart(node, at); r.setEnd(n, n.childNodes.length);
    const rest = document.createElement('span'); rest.className = 'nt-rest'; rest.append(r.extractContents());
    const key = n.id || 'n' + i, btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'nt-btn';
    const show = on => { rest.hidden = !on; btn.textContent = on ? T().foldLess : T().foldMore; btn.setAttribute('aria-expanded', on); };
    btn.addEventListener('click', () => { const on = rest.hidden; if (on) foldOpen.add(key); else foldOpen.delete(key); show(on); });
    n.append(rest, ' ', btn); show(foldOpen.has(key));
  });
}
{ let q = 0; const later = () => { if (!q) q = requestAnimationFrame(() => { q = 0; foldNotes(); fitSticky(); }); };
  addEventListener('DOMContentLoaded', () => { new MutationObserver(later).observe(document.body, { childList: true, subtree: true }); later(); });
  addEventListener('resize', later); }
function businessDaysBetween(a, b) {      // darbo dienos intervale (a, b]
  let n = 0; for (let d = a + 1; d <= b; d++) { const w = new Date(d * DAY).getUTCDay(); if (w !== 0 && w !== 6) n++; }
  return n;
}
// Kortelės antraštė – automatinė išvada (auditas #44): išvada stambiau, po ja mažiau – lentelės pavadinimas. Tuščias tekstas – išvados nėra
function setConcl(hid, html) {
  const h = document.getElementById(hid); if (!h) return;
  let c = h.previousElementSibling && h.previousElementSibling.classList.contains('concl') ? h.previousElementSibling : null;
  if (!html) { if (c) c.remove(); return; }
  if (!c) { c = document.createElement('p'); c.className = 'concl'; h.before(c); }
  c.innerHTML = html;
}
/* Vidinė puslapio navigacija (auditas #43): antra lipnios navigacijos eilutė su nuorodomis į skyrius; paryškinamas matomas skyrius.
   items – [{ id: antraštės id, label }]; kviečiama iš naujo pakeitus kalbą. Nieko neslepia – tik greitas perėjimas. */
/* LV/ET skirtukų pavadinimai (4 etapas): skirtukų sąrašuose tekstai saugomi LT/EN poromis – latviui ir estui verčiama pagal angliškąjį. */
const TX = { lv: { 'IRR (return on contributions)': 'IRR (iemaksu ienesīgums)', 'For communication': 'Komunikācijai', 'Return tables (heatmap)': 'Ienesīguma tabulas (heatmap)', 'Leaders & laggards': 'Līderi un atpalicēji', 'Fund chart': 'Fondu grafiks', 'Return line charts': 'Ienesīguma līniju grafiki', 'Risk & drawdowns': 'Risks un kritumi (drawdown)', 'Returns by year & month': 'Ienesīgums pa gadiem un mēnešiem', 'Fund vs benchmark': 'Fonds pret indeksu', 'Quarter changes in portfolios': 'Ceturkšņa izmaiņas portfeļos', 'Alternatives & liquidity': 'Alternatīvie un likviditāte', 'Group portfolios side by side': 'Grupas portfeļi blakus', 'Index or active': 'Indeksa vai aktīvi', 'How similar portfolios are': 'Cik līdzīgi ir portfeļi', 'Everything about one fund': 'Viss par vienu fondu', 'Return and other asset change': 'Ienesīgums un citas aktīvu izmaiņas', 'Change this year by manager': 'Gada izmaiņa pa pārvaldītājiem', 'Rizika ir kritimai (drawdown)': 'Risks un kritumi (drawdown)',
     'Whole market': 'Viss tirgus', 'Leaders & moves': 'Līderi un izmaiņas', 'Fund comparison': 'Fondu salīdzinājums', Risk: 'Risks', 'Years & months': 'Gadi un mēneši',
    'Group charts': 'Grupu grafiki', 'Market insights': 'Tirgus atziņas', 'Benchmark tracking': 'Indeksa sekošana', 'Category charts': 'Kategoriju grafiki', 'All funds – key figures': 'Visi fondi – rādītāji', 'Pension news': 'Pensiju ziņas',
    'Month facts': 'Mēneša fakti', 'Gains in euros': 'Peļņa eiro', 'Facts for the public': 'Fakti sabiedrībai', 'Pillars II and III': 'II un III līmenis', 'Quarter overview': 'Ceturkšņa pārskats',
    'Buys and sells': 'Pirkumi un pārdevumi', Alternatives: 'Alternatīvie', 'Peer comparison': 'Salīdzinājums grupā', Similarity: 'Līdzība', 'Fund portfolio': 'Fonda portfelis', Assets: 'Aktīvi',
    'What changed assets': 'Kas mainīja aktīvus', 'Change in assets': 'Aktīvu izmaiņa', 'Quarter ends': 'Ceturkšņu beigas', 'Reform payouts': 'Reformas izmaksas', 'Returns since 2019': 'Ienesīgums kopš 2019',
    'Monthly returns': 'Mēnešu ienesīgums', 'Performance KPI': 'Rezultātu KPI', 'Half-year tables': 'Pusgada tabulas', 'KID scenarios': 'PID scenāriji', 'My pension': 'Mana pensija', Future: 'Nākotne',
    Comparisons: 'Salīdzinājumi', Calculation: 'Aprēķins', 'Fee impact': 'Komisiju ietekme', 'Which fund?': 'Kuru fondu izvēlēties?', Sources: 'Avoti', 'II pillar': 'II līmenis', 'III pillar': 'III līmenis',
    Overview: 'Pārskats', 'All funds': 'Visi fondi', 'Risk map & drawdown': 'Riska karte un kritums', Managers: 'Pārvaldītāji', 'Asset change': 'Aktīvu izmaiņa', 'Largest investments': 'Lielākie ieguldījumi',
    'Road to retirement': 'Ceļš uz pensiju', 'Run-up and drawdown': 'Kāpums un kritums', 'Similar risk': 'Līdzīgs risks', 'Calendar-year returns': 'Kalendāro gadu ienesīgums', Reforms: 'Reformas', 'Baltics and the world': 'Baltija un pasaule', 'Baltic market': 'Baltijas tirgus' },
  et: { 'IRR (return on contributions)': 'IRR (sissemaksete tootlus)', 'For communication': 'Kommunikatsiooniks', 'Return tables (heatmap)': 'Tootluse tabelid (heatmap)', 'Leaders & laggards': 'Liidrid ja mahajääjad', 'Fund chart': 'Fondide graafik', 'Return line charts': 'Tootluse joongraafikud', 'Risk & drawdowns': 'Risk ja langused (drawdown)', 'Returns by year & month': 'Tootlus aastate ja kuude kaupa', 'Fund vs benchmark': 'Fond vs indeks', 'Quarter changes in portfolios': 'Kvartali muutused portfellides', 'Alternatives & liquidity': 'Alternatiivid ja likviidsus', 'Group portfolios side by side': 'Grupi portfellid kõrvuti', 'Index or active': 'Indeks või aktiivne', 'How similar portfolios are': 'Kui sarnased on portfellid', 'Everything about one fund': 'Kõik ühe fondi kohta', 'Return and other asset change': 'Tootlus ja muu varade muutus', 'Change this year by manager': 'Aasta muutus fondivalitsejate kaupa',
    'Whole market': 'Kogu turg', 'Leaders & moves': 'Liidrid ja muutused', 'Fund comparison': 'Fondide võrdlus', Risk: 'Risk', 'Years & months': 'Aastad ja kuud',
    'Group charts': 'Gruppide graafikud', 'Market insights': 'Turu tähelepanekud', 'Benchmark tracking': 'Indeksi järgimine', 'Category charts': 'Kategooriate graafikud', 'All funds – key figures': 'Kõik fondid – näitajad', 'Pension news': 'Pensioniuudised',
    'Month facts': 'Kuu faktid', 'Gains in euros': 'Tulu eurodes', 'Facts for the public': 'Faktid avalikkusele', 'Pillars II and III': 'II ja III sammas', 'Quarter overview': 'Kvartali ülevaade',
    'Buys and sells': 'Ostud ja müügid', Alternatives: 'Alternatiivid', 'Peer comparison': 'Võrdlus grupis', Similarity: 'Sarnasus', 'Fund portfolio': 'Fondi portfell', Assets: 'Varad',
    'What changed assets': 'Mis muutis varasid', 'Change in assets': 'Varade muutus', 'Quarter ends': 'Kvartalite lõpud', 'Reform payouts': 'Reformi väljamaksed', 'Returns since 2019': 'Tootlus alates 2019',
    'Monthly returns': 'Kuutootlused', 'Performance KPI': 'Tulemuste KPI', 'Half-year tables': 'Poolaasta tabelid', 'KID scenarios': 'PID stsenaariumid', 'My pension': 'Minu pension', Future: 'Tulevik',
    Comparisons: 'Võrdlused', Calculation: 'Arvutus', 'Fee impact': 'Tasude mõju', 'Which fund?': 'Millist fondi valida?', Sources: 'Allikad', 'II pillar': 'II sammas', 'III pillar': 'III sammas',
    Overview: 'Ülevaade', 'All funds': 'Kõik fondid', 'Risk map & drawdown': 'Riskikaart ja langus', Managers: 'Fondivalitsejad', 'Asset change': 'Varade muutus', 'Largest investments': 'Suurimad investeeringud',
    'Road to retirement': 'Tee pensionini', 'Run-up and drawdown': 'Tõus ja langus', 'Similar risk': 'Sarnane risk', 'Calendar-year returns': 'Kalendriaastate tootlus', Reforms: 'Reformid', 'Baltics and the world': 'Baltikum ja maailm', 'Baltic market': 'Balti turg' } };
const tx = s => (TX[ulang] && TX[ulang][s]) || s;
function txNav() { if (TX[ulang]) document.querySelectorAll('#snav a, #snav .seg a').forEach(a => { const v = TX[ulang][a.textContent.trim()]; if (v) a.textContent = v; }); }
function addSubnav(items) {
  const nav = document.getElementById('snav'); if (!nav) return;
  let pn = nav.querySelector('.pnav');
  if (!pn) {
    pn = document.createElement('div'); pn.className = 'pnav'; nav.append(pn);
    pn.addEventListener('click', e => {
      const a = e.target.closest('a'); if (!a || a.classList.contains('na')) return;
      const el = pnTarget(a.dataset.id); if (!el) return;
      e.preventDefault();
      if (hasTabs()) { showTab(paneOf(el), true); return; }
      const stick = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--stick')) || 0;
      scrollTo({ top: el.getBoundingClientRect().top + scrollY - stick - 12, behavior: 'smooth' });
    });
    pn.addEventListener('scroll', () => scrollEdges(pn), { passive: true });
    let q = 0; addEventListener('scroll', () => { if (!q) q = requestAnimationFrame(() => { q = 0; pnSpy(); }); }, { passive: true });
  }
  pn.innerHTML = items.filter(x => !hasTabs() || paneOn(document.getElementById(x.id))).map(x => { const pe = document.getElementById(x.id), np = pe && pe.closest('[data-na]');
    return np ? `<a href="#" class="na" aria-disabled="true" data-na="tab" data-why="${np.dataset.na}" title="${hEsc(ctryWhy('tab', PCTRY, np.dataset.na))}">${x.label}</a>` : `<a href="#${x.id}" data-id="${x.id}">${x.label}</a>`; }).join('');
  groupTabs(pn);
  pn.classList.toggle('tabs', hasTabs());
  if (hasTabs()) { if (!TAB_CUR) showTab(tabStart(), false); else markTab(); } else pnSpy();
  scrollEdges(pn);
  txNav();
}
/* ---------- Puslapio skirtukai (savininkas 2026-10-16: „per daug painus“): ilgas puslapis padalijamas į dalis [data-tab],
   rodoma viena; vidinė navigacija (pnav) tampa skirtukais. Pasirinkimas įsimenamas; paieška (#go=) atidaro reikiamą skirtuką. ---------- */
let TAB_CUR = null;
const hasTabs = () => !!document.querySelector('main [data-tab], .wrap > [data-tab]');
const paneOf = el => { const p = el && el.closest('[data-tab]'); return p ? p.dataset.tab : null; };
const paneOn = el => { const p = el && el.closest('[data-tab]'); return p && !p.dataset.off ? p.dataset.tab : null; };
/* Meniu pertvarkymas (savininkas 2026-10-21 „Taip, pertvarkyti“). Pradžios (index.html) skirtukai išskirstyti į tris puslapius:
   facts.html ir managers.html – index.html kopijos (build_site.py), kiekviename rodomi tik savi skirtukai; kiti lieka DOM'e paslėpti
   (data-off = puslapis, kuriame jie rodomi), o nuoroda į juos (#go=, #tab=) nukreipia į tą puslapį – seni adresai veikia. */
/* Naujo dizaino šalies nuotraukos (Unsplash licencija; savininkas išrinko 2026-11-10; parsiunčia .github/workflows/fetch_images.yml) – home = viršutinė juosta */
const CTRY_IMG = { LT: 'ctry-lt-2', LV: 'ctry-lv-1', EE: 'ctry-ee-1' };   // Pradžia ir Baltijos palyginimas – šalies panorama
const SEC_IMG2 = { facts: 'sec2-facts', results: 'sec2-results', mgr: 'sec2-mgr', pf: 'sec2-pf', rep: 'sec2-rep', jr: 'sec-jr', news: 'sec2-news' };
const PAGE_IMG2 = { aum: 'sec2-aum' };
function secImg(id, active) {           // naujame dizaine – nauji vaizdai; senajame – kaip buvo
  if (document.documentElement.dataset.design !== 'v2') return `sec-${SEC_IMG[id]}`;
  if (id === 'home' || id === 'baltic') return CTRY_IMG[PCTRY] || CTRY_IMG.LT;
  return PAGE_IMG2[secPage(active)] || SEC_IMG2[id] || `sec-${SEC_IMG[id]}`;
}
const SEC_IMG = { home: 'home', facts: 'facts', results: 'results', mgr: 'mgr', pf: 'pf', rep: 'rep', jr: 'jr', baltic: 'home' };   // Baltijos šalims – kol bus Vilniaus, Rygos ir Talino nuotraukos   // site/img/sec-*.jpg – savininko sugeneruotos nuotraukos
const HOME_PAGES = ['index', 'facts', 'managers'];
const TAB_HOME = { td: 'index', nw: 'index', qf: 'facts', fl: 'facts', sw: 'facts', mf: 'facts', pv: 'facts', eu: 'facts', p23: 'facts', mk: 'facts', fd: 'facts', mg: 'managers' };
/* Du puslapiai – viena skirtukų juosta: III pakopa (pillar3 + performance3) ir II pakopa (performance + overview „Grupių grafikai“).
   Kito puslapio skirtukai – paprastos nuorodos „puslapis.html#tab=…“; šoniniame meniu abu puslapiai – vienas punktas. */
const PAGE_ALIAS = { pillar3: 'performance3', overview: 'performance', baltic_lv_ov: 'baltic', baltic_lv3_ov: 'baltic', baltic_ee_ov: 'baltic', baltic_ee3_ov: 'baltic', baltic_lt: 'baltic', baltic_lt3: 'baltic', baltic_lv: 'baltic', baltic_lv3: 'baltic', baltic_ee: 'baltic', baltic_ee3: 'baltic' };
const TG3 = [['performance3', 'market', 'Grąžų lentelės (heatmap)', 'Return tables (heatmap)'], ['performance3', 'fund', 'Linijinės grąžų diagramos', 'Return line charts'],
  ['performance3', 'risk', 'Rizika ir kritimai (drawdown)', 'Risk & drawdowns'], ['performance3', 'ym', 'Grąža pagal metus ir mėnesius', 'Returns by year & month'], ['performance3', 'cm', 'Komunikacijai', 'For communication']];
/* II ir III pakopa – ta pati skirtukų tvarka (auditas 2026-11-06): Visa rinka, Lyderiai, Fondų palyginimas, Rizika, Metai ir mėnesiai, grupių grafikai, tada pakopos savitas */
const TG2 = [['performance', 'market', 'Grąžų lentelės (heatmap)', 'Return tables (heatmap)'], ['performance', 'fund', 'Linijinės grąžų diagramos', 'Return line charts'], ['performance', 'risk', 'Rizika ir kritimai (drawdown)', 'Risk & drawdowns'],
  ['performance', 'ym', 'Grąža pagal metus ir mėnesius', 'Returns by year & month'], ['performance', 'bm', 'Fondas prieš indeksą', 'Fund vs benchmark'], ['performance', 'irr', 'IRR (įmokų grąža)', 'IRR (return on contributions)'], ['performance', 'cm', 'Komunikacijai', 'For communication']];
const TAB_GROUP = { pillar3: TG3, performance3: TG3, performance: TG2, overview: TG2 };
/* Baltijos šalys (savininkas 2026-10-21: „kad latviai ir estai jaustų tą pačią kokybę, kokią matys Lietuvoje“): kiekviena šalis turi
   tuos pačius skirtukus ta pačia tvarka. Dalis jų – baltic.html (šalis ir pakopa – #c=…&pl=…), dalis – „Rezultatų“ puslapio (perf.js)
   kopijos su tos šalies duomenimis: baltic_lt(3).html, baltic_lv(3).html, baltic_ee(3).html (build_site.py). Viršuje – šalies juosta. */
const BXM = { c: 'LT', pl: 'II' };
const bxPage = (c, pl) => `baltic_${c.toLowerCase()}${pl === 'III' ? '3' : ''}`;
function bxTabs(c, pl) {
  const b = (k, lt, en) => ['baltic', k, lt, en, `c=${c}&pl=${pl}`];
  if (c === 'X') return [b('bs', 'Baltijos rinka', 'Baltic market'), b('rk', 'Panaši rizika', 'Similar risk'), b('hm', 'Metų grąžos', 'Yearly returns'), b('cmp', 'Fondų palyginimas', 'Fund comparison'), b('rf', 'Reformos', 'Reforms'), b('wd', 'Baltija ir pasaulis', 'Baltics and the world')];
  const pp = bxPage(c, pl), lt2 = c === 'LT' && pl === 'II';
  if (c === 'LT') return [b('ov', 'Apžvalga', 'Overview'), [pp, 'market', 'Grąžų lentelės (heatmap)', 'Return tables (heatmap)'], b('cr', 'Visi fondai', 'All funds'), [pp, 'fund', 'Linijinės grąžų diagramos', 'Return line charts'],
    b('rs', 'Rizika', 'Risk'), [pp, 'ym', 'Grąža pagal metus ir mėnesius', 'Returns by year & month'], ...(lt2 ? [[pp, 'bm', 'Fondas prieš indeksą', 'Fund vs benchmark'], [pp, 'irr', 'IRR (įmokų grąža)', 'IRR (return on contributions)']] : []), [pp, 'risk', lt2 ? 'Rizikos žemėlapis ir kritimas' : 'Kilimas ir kritimas', lt2 ? 'Risk map & drawdown' : 'Run-up and drawdown'], [pp, 'cm', 'Komunikacijai', 'For communication'],
    b('mg', 'Valdytojai', 'Managers'), ['aum', 'dc', 'Grąža ir kitas turto pokytis', 'Return and other asset change'], b('top', 'Didžiausios investicijos', 'Largest investments'), ...(pl === 'II' ? [b('jr', 'Kelias į pensiją', 'Road to retirement')] : [])];
  /* Latvija ir Estija (PERTVARKA-SALYS.md, 1 etapas): skirtukų juosta – tik to meniu skyriaus, kaip Lietuvos puslapiuose. „Rezultatai“ – ta pati
     tvarka kaip LT (Visa rinka, Lyderiai, Fondų palyginimas, Rizika, Metai ir mėnesiai), tada šalies papildomi; ko šalyje dar nėra – pilka. */
  const na = (lt, en, why) => ['', 'na', lt, en, null, why];
  const sp = secPage(document.body.dataset.page);
  if (sp === 'managers') return [b('mg', 'Valdytojai', 'Managers')];
  if (sp === 'portfolios') return [b('top', 'Didžiausios investicijos', 'Largest investments')];
  if (sp === 'aum') return [b('fl', 'Turto pokytis', 'Asset change')];
  if (sp === 'journey') return [b('jr', 'Kelias į pensiją', 'Road to retirement')];
  return [[pp, 'market', 'Grąžų lentelės (heatmap)', 'Return tables (heatmap)'], [pp, 'fund', 'Linijinės grąžų diagramos', 'Return line charts'],
    b('rs', 'Rizika', 'Risk'), [pp, 'ym', 'Grąža pagal metus ir mėnesius', 'Returns by year & month'], [pp, 'risk', 'Kilimas ir kritimas', 'Run-up and drawdown'],
    b('cr', pl === 'III' ? 'Visi fondai – rodikliai' : 'Visi fondai', pl === 'III' ? 'All funds – key figures' : 'All funds'), b('ov', 'Apžvalga', 'Overview')];
}
const tabGroupOf = page => page && page.startsWith('baltic') ? bxTabs(BXM.c, BXM.pl) : TAB_GROUP[page];
function bxBar() {                        // šalies ir pakopos juosta (nuorodos): perjungus šalį lieka tas pats skirtukas
  const nav = document.getElementById('snav'); if (!nav || !(document.body.dataset.page || '').startsWith('baltic')) return;
  let el = document.getElementById('bxm');
  if (!el) { el = document.createElement('div'); el.id = 'bxm'; el.className = 'bxm'; nav.insertBefore(el, nav.querySelector('.pnav')); }
  const L = lang === 'lt', CN = { LT: L ? 'Lietuva' : 'Lithuania', LV: L ? 'Latvija' : 'Latvia', EE: L ? 'Estija' : 'Estonia' };
  const href = (c, pl) => { const G = bxTabs(c, pl), cur = TAB_CUR, e = G.find(x => x[1] === cur) || G.find(x => x[1] === ({ rk: 'cr', hm: 'ym', cmp: 'fund', rf: 'ov', wd: 'ov', fund: 'cmp', ym: 'hm', sum: 'rk' })[cur]) || G[0];
    return `${e[0]}.html#tab=${e[1]}${e[0] === 'baltic' ? `&c=${c}&pl=${pl}` : ''}`; };
  void CN; if (typeof ctryRender === 'function') ctryRender(document.body.dataset.page);   // šalis – antraštės jungiklyje (2026-11-10)
  el.innerHTML = (BXM.c === 'X' ? '' : `<div class="seg" role="group">${['II', 'III'].map(p => `<a href="${href(BXM.c, p)}" aria-pressed="${BXM.pl === p}">${p} ${L ? 'pakopa' : 'pillar'}</a>`).join('')}</div>`);
  txNav();
}
function groupTabs(pn) {
  const page = document.body.dataset.page, G = tabGroupOf(page); if (!G) return;
  const own = [...pn.querySelectorAll('a')], L = lang === 'lt';
  const ownFor = k => own.find(a => paneOf(pnTarget(a.dataset.id)) === k);
  const out = G.map(([p, k, lt, en, ex, why]) => {
    if (why) { const a = document.createElement('a'); a.href = '#'; a.className = 'xt na'; a.dataset.na = 'tab'; a.dataset.why = why; a.setAttribute('aria-disabled', 'true'); a.textContent = L ? lt : en; a.title = ctryWhy('tab', PCTRY, why); return a; }
    // p === page su c=X – nuoroda į „Šalių palyginimą“ tame pačiame puslapyje
    if (p !== page || (ex && ex.startsWith('c=X') && BXM.c !== 'X')) { const a = document.createElement('a'); a.href = `${p}.html${k ? '#tab=' + k : ''}${ex ? '&' + ex : ''}`; a.className = 'xt'; a.textContent = L ? lt : en; return a; }
    if (!k) { const a = document.createElement('a'); a.href = '#'; a.setAttribute('aria-current', 'true'); a.textContent = L ? lt : en; a.onclick = e => e.preventDefault(); return a; }
    const a = ownFor(k); if (a && page.startsWith('baltic')) a.textContent = L ? lt : en; return a;
  }).filter(Boolean);
  if (!page.startsWith('baltic')) own.forEach(a => { if (!out.includes(a)) out.push(a); });   // savas skirtukas, kurio nėra sąraše, nedingsta
  pn.replaceChildren(...out); pn.classList.add('tabs');
  bxBar();
}
const tabKey = () => 'tab:' + (document.body.dataset.page || location.pathname.split('/').pop());
function tabStart() {
  const panes = [...document.querySelectorAll('[data-tab]')].filter(p => !p.dataset.off && !p.dataset.na).map(p => p.dataset.tab);
  let k = null; try { k = new URLSearchParams(location.hash.slice(1)).get('tab'); } catch (e) {}
  if (panes.includes(k)) return k;
  try { k = localStorage.getItem(tabKey()); } catch (e) {}
  return panes.includes(k) ? k : panes[0];
}
function markTab() {
  const pn = document.querySelector('#snav .pnav'); if (!pn) return;
  pn.querySelectorAll('a[data-id]').forEach(a => { const on = paneOf(pnTarget(a.dataset.id)) === TAB_CUR; if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
}
function openPane(id) {                   // atidaro skirtuką su elementu ir nuslenka prie jo
  const el = document.getElementById(id); if (!el) return;
  if (hasTabs() && paneOf(el)) showTab(paneOf(el), true);
  setTimeout(() => el.scrollIntoView({ block: 'start', behavior: 'smooth' }), 30);
}
function showTab(k, user) {
  if (!k) return;
  const off = document.querySelector(`[data-tab="${k}"][data-off]`);
  if (off) { location.href = /\.html/.test(off.dataset.off) ? off.dataset.off : `${off.dataset.off}.html` + (/[#&]go=/.test(location.hash) ? location.hash : `#tab=${k}`); return; }
  const prev = TAB_CUR; TAB_CUR = k;
  document.querySelectorAll('[data-tab]').forEach(p => { p.hidden = p.dataset.tab !== k; });
  document.body.dataset.ptab = k;
  { const f = document.querySelector('[data-tab]:not([data-off])'); document.body.classList.toggle('tab-deep', !!f && f.dataset.tab !== k); }   // naujame dizaine – gilesniuose skirtukuose nuotrauka mažesnė
  markTab(); bxBar();
  if (user) { try { localStorage.setItem(tabKey(), k); } catch (e) {} }
  if (prev !== k) {
    window.dispatchEvent(new Event('resize'));           // grafikai perpiešiami pagal matomą plotį
    if (typeof chartTools === 'function') setTimeout(() => { try { chartTools(); tableTools(); } catch (e) {} }, 60);
    if (user) { const top = (document.getElementById('snav') || document.body).getBoundingClientRect().bottom + scrollY; if (scrollY > top) scrollTo({ top: Math.max(0, top - 80) }); }
  }
}
const pnTarget = id => { const h = document.getElementById(id); if (!h) return null; const c = h.previousElementSibling; return c && c.classList.contains('concl') ? c : h; };
function pnSpy() {
  const pn = document.querySelector('#snav .pnav'); if (!pn || pn.classList.contains('tabs')) return;
  const stick = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--stick')) || 0;
  let cur = null;
  pn.querySelectorAll('a').forEach(a => { const el = pnTarget(a.dataset.id); if (el && el.offsetParent && el.getBoundingClientRect().top <= stick + 60) cur = a; });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = pn.lastElementChild;   // puslapio apačia – paskutinis skyrius
  pn.querySelectorAll('a').forEach(a => { if (a === cur) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  if (cur && pn.scrollWidth > pn.clientWidth && (cur.offsetLeft < pn.scrollLeft || cur.offsetLeft + cur.offsetWidth > pn.scrollLeft + pn.clientWidth)) pn.scrollLeft = cur.offsetLeft - 16;
}
/* Šviežumo eilutė: „Duomenys iki … · visi 6 valdytojai atnaujinti ✓“ arba vėluojantis valdytojas geltonai.
   Valdytojo diena – seniausia iš jo fondų paskutinių dienų; atsiliekantys nuo naujausios dienos paryškinami. */
function freshRender() {
  const sb = document.getElementById('stBtn');
  if (!sb || typeof FRESH === 'undefined') return;
  const t = T(), late = FRESH.providers.map(p => ({ ...p, lag: businessDaysBetween(p.d, FRESH.top) })).filter(p => p.lag);
  if (PCTRY && PCTRY !== 'LT') {          // Latvijos ir Estijos puslapiai – tos šalies data ir tik jos pranešimai (be Lietuvos banko naujienų)
    const nl = noticesList().filter(x => x.id.startsWith('bx-')), d = (FRESH.bxTop || {})[PCTRY];
    sb.innerHTML = `${t.dataUntil} <b>${d ? iso(d) : '–'}</b> · <span class="ok">${t.ctry.src[PCTRY]} <span class="chev">▾</span></span>`
      + (nl.length ? ` <span class="late">· ${NTH().sum(nl.filter(x => x.lvl === 'act').length, nl.filter(x => x.lvl === 'wait').length)}</span>` : '');
    sb.title = t.freshMore;
    document.getElementById('fresh').innerHTML = noticesHTML(nl) + `<div class="fr-src"><a href="ops.html">${lang === 'lt' ? 'Duomenų kalendorius: kas ir kada atkeliavo, kas nepavyko, kas laukia →' : 'Data calendar: what arrived when, what failed, what is coming →'}</a></div>`;
    noticeBar(nl); srcLines(); return;
  }
  sb.innerHTML = `${t.dataUntil} <b>${iso(FRESH.top)}</b> · ` + (late.length
    ? `<span class="late">${t.lateLbl} ${late.map(p => `${hEsc(p.label)} (${iso(p.d).slice(5)})`).join(', ')} <span class="chev">▾</span></span>`
    : `<span class="ok">${t.allFresh(FRESH.providers.length)} ✓ <span class="chev">▾</span></span>`);
  sb.title = t.freshMore;
  const nl = noticesList(), nA = nl.filter(x => x.lvl === 'act').length, nW = nl.filter(x => x.lvl === 'wait' && !x.id.startsWith('nav-')).length;
  if (nA || nW) sb.innerHTML += ` <span class="late">· ${NTH().sum(nA, nW)}</span>`;
  document.getElementById('fresh').innerHTML = noticesHTML(nl) + freshnessHTML() + srcHTML()
    + `<div class="fr-src"><a href="ops.html">${lang === 'lt' ? 'Duomenų kalendorius: kas ir kada atkeliavo, kas nepavyko, kas laukia →' : 'Data calendar: what arrived when, what failed, what is coming →'}</a></div>`;
  noticeBar(nl);
  srcLines();
}
/* Po lentele – „Šaltinis: …, data · Metodika →“ (auditas #55): elementams su data-src (raktas = „Apie“ skyriaus id) */
function srcLines() {
  const t = T(), dOf = k => {
    if (typeof FRESH === 'undefined') return '';
    if (k === 'nav' || k === 'aum' || k === 'journey') return iso(FRESH.top);
    const x = (FRESH.src || []).find(v => v.k === ({ rep: 'lbr', lbh: 'lbr' }[k] || k)); return x ? iso(x.d) : '';
  };
  document.querySelectorAll('[data-src]').forEach(el => {
    const k = el.dataset.src; let p = el.querySelector(':scope > p.srcl');
    if (!p) { p = document.createElement('p'); p.className = 'srcl'; el.append(p); }
    const d = dOf(k);
    p.innerHTML = `${t.srcPfx} ${t.srcT[k] || ''}${d ? ', ' + d : ''} · <a href="apie.html#${k}">${t.srcMeth}</a>`;
  });
}
/* Kitų duomenų šviežumas (auditas #54): data ir kada laukiama naujų; pavėlavę – antraštės juostoje */
const srcToday = () => Math.floor(Date.now() / DAY);
const srcLate = () => (FRESH.src || []).filter(x => x.next && srcToday() > x.next);
function srcHTML() {
  const t = T(); if (!FRESH.src || !FRESH.src.length) return '';
  return `<div class="fr-src"><span class="fr-l">${t.srcLbl}</span>` + FRESH.src.map(x => {
    if (x.k === 'idx' && FRESH.idx) {          // indeksai – kiekvieno data atskirai (paaiškinimas – pranešimuose)
      const nm = NTH().idxName, grp = {};
      Object.entries(FRESH.idx).forEach(([k, d]) => { (grp[iso(d).slice(5)] = grp[iso(d).slice(5)] || []).push(nm[k] || k); });
      return `<span class="fr" style="white-space:normal">${t.srcK.idx}: ${Object.entries(grp).sort((a, b) => b[0].localeCompare(a[0])).map(([d, ks]) => `${ks.join(', ')} ${d}`).join(' · ')}</span>`;
    }
    const late = x.next && srcToday() > x.next, d = x.k === 'cpi' ? iso(x.d).slice(0, 7) : iso(x.d);
    return `<span class="fr${late ? ' late' : ''}" title="${x.next ? t.srcNext(iso(x.next)) : t.srcIrreg}">${t.srcK[x.k]} ${d}${x.next ? ` <small>· ${t.srcBy(iso(x.next))}</small>` : ''}${late ? ' ⚠' : ''}</span>`;
  }).join('') + '</div>';
}
/* ---------- pranešimai apie duomenis (savininko užduotis 2026-10-16) ----------
   Kiekvienam vėluojančiam ar sutrikusiam duomeniui: kas tai, kodėl vėluoja (data/source_status.json), ką tai įtakoja,
   ar reikia ką nors daryti ir ką. Lygiai: info – galima ignoruoti, wait – laukiama (veiksmų nereikia), act – reikia veiksmo.
   „Reikia veiksmo“ pranešimai rodomi juosta virš puslapio, kol vartotojas paspaudžia „Šiandien nerodyti“. */
const NT = {
  lt: {
    lvl: { info: 'Galima ignoruoti', wait: 'Laukiama – nieko daryti nereikia', act: 'Reikia veiksmo', new: 'Nauji duomenys' },
    lbNewT: (w, d) => `Lietuvos bankas paskelbė: ${w}${d ? ' (' + d + ')' : ''}`, lbNewRev: 'pataisyta versija',
    lbNewK: { 'lb.pf': 'fondų portfeliai', 'lb.lbr': 'II pakopos rezultatai', 'lb.fee': 'mokesčiai', 'lb.arch': 'failas' },
    lbNewWhat: f => `Automatiškai parsisiųstas naujas Lietuvos banko failas ${f}.`, lbNewImpact: 'Svetainės duomenys jau atnaujinti šiuo failu.',
    attrT: (k, q) => `${k} portfelių fond${k === 1 ? 'as' : 'ai'} be požymių (${q})`,
    attrWhat: e => `Naujausiame LB portfelių ketvirtyje yra fondų / ETF (iš viso ${e} mln. €), kuriems dar nesurinkti regionas, TER, SFDR ir kiti požymiai. Juos renka Claude iš fondų puslapių.`,
    attrImpact: 'Portfelių skirtukuose „Požymiai“, regionų ir mokesčių suvestinėse šie fondai rodomi kaip „nežinoma“.',
    attrTodo: 'Parašykite Claude (nukopijuokite tekstą):', attrPrompt: 'Surink portfelių požymius naujiems fondams (žr. svetainės pranešimą).',
    clT: { lt: q => `Morningstar „tikroji sudėtis pro fondus“ neatnaujinta (${q})`, hold: q => `Laikas surinkti ETF sudėtis ketvirčio pabaigai (${q})` },
    clWhat: { lt: 'Naujausio LB ketvirčio portfeliams dar neapskaičiuoti sektoriai, regionai, didžiausios bendrovės pro ETF. Morningstar veikia tik pokalbyje su Claude, todėl automatiškai to padaryti negalima.', hold: 'Morningstar duoda tik naujausias ETF sudėtis. Surinkus jas per 10 dienų po ketvirčio pabaigos, didžiausios bendrovės atitiks LB portfelių datą.' },
    clImpact: { lt: 'Portfeliai → Fondo portfelis ir Palyginimas grupėje rodo ankstesnio ketvirčio tikrąją sudėtį.', hold: 'Jei nesurinksite, bendrovių svoriai bus kelių savaičių vėlesni nei portfelių data (apytiksliai).' },
    copy: 'Kopijuoti', copied: 'Nukopijuota ✓',
    lbNewTodo: 'Nieko – tik informacija. Paspaudus „Supratau“ šis pranešimas daugiau nerodomas.', barSeen: 'Supratau',
    what: 'Kas tai', why: 'Kodėl', impact: 'Ką įtakoja', todo: 'Ką daryti', open: 'Atidaryti šaltinį', hdr: 'Pranešimai',
    sum: (a, w) => [a ? `⚠ ${a} reikia veiksmo` : '', w ? `${w} laukiama` : ''].filter(Boolean).join(', '),
    barMore: 'Plačiau', barHide: 'Šiandien nerodyti', owner: 'Tai darbas svetainės prižiūrėtojui; kitiems lankytojams nieko daryti nereikia.',
    cause: { blocked: s => `Šaltinis atmeta automatines užklausas (nuo ${s}).`, auth: s => `Neveikia prieiga prie šaltinio (nuo ${s}).`,
             network: s => `Šaltinis nepasiekiamas (nuo ${s}); dažniausiai tai laikina.`, format: s => `Šaltinio puslapis tikriausiai pasikeitė – rinkimą reikia pataisyti (nepavyksta nuo ${s}).`,
             other: s => `Automatinis rinkimas nepavyksta (nuo ${s}).` },
    navT: (p, d) => `${p}: vertės iki ${d}`,
    navWhat: p => `${p} II pakopos fondų vieneto vertės. Valdytojas jas skelbia savo svetainėje kiekvieną darbo dieną (už praėjusią), dažniausiai po pietų; čia jos surenkamos automatiškai kas 30 min.`,
    navWait: 'Valdytojas dar nepaskelbė naujos vertės arba ji dar nesurinkta – tai įprasta iki vakaro.',
    navImpact: (p, d) => `${p} grąža skaičiuojama iki ${d}, kitų valdytojų – iki naujesnės dienos, todėl šiandienos palyginimai su ${p} truputį netikslūs. Kiti duomenys nepaveikti.`,
    navTodoWait: 'Nieko – sistema bandys dar kartą automatiškai.',
    navTodoAct: p => `Patikrinkite, ar ${p} svetainėje vertė jau paskelbta (nuoroda žemiau). Jei paskelbta, bet čia jos nėra – praneškite Claude: rinkimą reikia pataisyti.`,
    allT: d => `Visi valdytojai: vertės iki ${d}`,
    allWhat: 'Nė vieno valdytojo naujų verčių kelias darbo dienas – greičiausiai sustojo automatinis rinkimas.',
    allImpact: 'Visos grąžos ir palyginimai rodomi iki šios dienos.',
    allTodo: 'Praneškite Claude – tikėtina, kad sustojo kasdienis paleidimas.',
    proxyT: 'Luminor duomenų prieiga (proxy) neveikia',
    proxyWhat: 'Luminor svetainė blokuoja automatinį skaitymą, todėl jos duomenys renkami per mokamą tarpinį serverį (proxy).',
    proxyWhy: s => `Nuo ${s} prisijungti prie proxy nepavyksta – greičiausiai baigėsi prenumerata arba pasikeitė prisijungimo duomenys.`,
    proxyImpact: 'Luminor II ir III pakopos vertės nebeatsinaujina; Luminor grąža ir vietos rodomos iki paskutinės gautos dienos.',
    proxyTodo: '1) Prisijunkite prie proxy paslaugos paskyros ir patikrinkite, ar prenumerata galioja. 2) Jei atnaujinote prenumeratą ar gavote naujus prisijungimo duomenis – perduokite juos Claude (ar įrašykite projekto nustatymuose). 3) Jei nenorite mokėti – praneškite Claude: Luminor vertes tada galima įkelti rankiniu būdu.',
    idxT: (n, d) => `Indeksas ${n}: iki ${d}`,
    idxName: { MSCI_WORLD: 'MSCI World', MSCI_ACWI: 'MSCI ACWI', SP500: 'S&P 500 (eurais)', EUR_GOV7Y: 'Euro obligacijų (7 m.)' },
    idxWhat: { MSCI_WORLD: 'Išsivysčiusių šalių akcijų indeksas (MSCI) – palyginimo linija grafikuose.', MSCI_ACWI: 'Viso pasaulio akcijų indeksas (MSCI) – palyginimo linija grafikuose ir KID scenarijų pagrindas.',
               SP500: 'JAV akcijų indeksas S&P 500 su dividendais, perskaičiuotas eurais pagal ECB kursą (įprastai vėluoja 1–3 d.).', EUR_GOV7Y: 'Euro zonos AAA obligacijų indeksas iš ECB pajamingumo kreivės – naudojamas KID scenarijams.' },
    estT: (n, d) => `${n}: nuo ${d} – apytikslės vertės`,
    estWhy: d => `Tikslių S&P 500 su dividendais verčių po ${d} negauta, todėl jos pratęstos pagal oficialų S&P 500 kainų indeksą (FRED / Stooq), pridedant ~1,3 % metinių dividendų ir perskaičiuojant ECB kursu.`,
    estImpact: 'Tik S&P 500 palyginimo linija paskutinėmis dienomis – paklaida paprastai iki kelių šimtųjų procento. Fondų rezultatams įtakos nėra.',
    estTodo: 'Nieko – gavus tikslias vertes, jos automatiškai pakeis apytiksles.',
    idxImpact: 'Tik indekso palyginimo linija „Rezultatų“ grafikuose ir lentelėse baigiasi anksčiau. Fondų grąžoms, vietoms ir reitingams įtakos nėra.',
    idxTodo: 'Nieko – galima ignoruoti. Sistema bando kasdien; jei sutrikimas ilgas, Claude pataisys rinkimą (matysite dienos ataskaitoje).',
    estrWhat: 'Euro nerizikinga palūkanų norma (ECB) – naudojama tik Sharpe koeficientui.', estrImpact: 'Sharpe koeficientas skaičiuojamas su paskutine turima norma; skirtumas paprastai nežymus.',
    cpiWhat: 'Lietuvos vartotojų kainų indeksas (Valstybės duomenų agentūra) – realiai (be infliacijos) grąžai.', cpiImpact: 'Reali grąža naujausiems mėnesiams skaičiuojama su paskutiniu paskelbtu indeksu.',
    p3What: 'III pakopos fondų vieneto vertės (valdytojų svetainės).', p3Impact: 'III pakopos puslapis rodo vertes iki šios dienos.',
    lbWhat: 'Lietuvos banko ketvirtinė ataskaita (skelbiama apie 3 mėn. po ketvirčio pabaigos); čia parsisiunčiama automatiškai kasdien.',
    lbImpact: { pf: 'Puslapiuose „Portfeliai“ ir „Ataskaitos“ rodomas ankstesnis ketvirtis.', lbr: 'Ataskaitų lentelėse rizikingo turto dalis ir išlaidų rodikliai – ankstesnio ketvirčio.' },
    lbTodo: 'Dažniausiai nieko – Lietuvos bankas dar nepaskelbė. Jei banko svetainėje failas jau yra (nuoroda žemiau), o čia per 2 d. neatsirado – praneškite Claude.',
    srcTodo: 'Nieko – duomenys atsinaujins automatiškai, kai šaltinis paskelbs naujus.',
    lateT: (n, d) => `${n}: duomenys iki ${d}`,
    manT: n => `Priminimas: ${n}`, manWhat: f => `Šie duomenys atnaujinami rankiniu būdu (${f}).`,
    manDue: d => `Atnaujinti iki ${d}.`, manOver: d => `Turėjo būti atnaujinta iki ${d}.`, manImpact: 'Kol neatnaujinta, svetainė naudoja ankstesnes reikšmes.',
  },
  en: {
    lvl: { info: 'Can be ignored', wait: 'Waiting – nothing to do', act: 'Action needed', new: 'New data' },
    lbNewT: (w, d) => `Bank of Lithuania published: ${w}${d ? ' (' + d + ')' : ''}`, lbNewRev: 'corrected version',
    lbNewK: { 'lb.pf': 'fund portfolios', 'lb.lbr': 'II pillar results', 'lb.fee': 'fees', 'lb.arch': 'file' },
    lbNewWhat: f => `A new Bank of Lithuania file ${f} was downloaded automatically.`, lbNewImpact: 'Site data are already updated with this file.',
    attrT: (k, q) => `${k} portfolio fund${k === 1 ? '' : 's'} without attributes (${q})`,
    attrWhat: e => `The latest Bank of Lithuania portfolio quarter has funds / ETFs (EUR ${e} m in total) whose region, TER, SFDR etc. are not yet collected. Claude collects them from fund pages.`,
    attrImpact: 'Portfolio “Attributes” tabs and region / fee summaries show these funds as “unknown”.',
    attrTodo: 'Write to Claude (copy the text):', attrPrompt: 'Surink portfelių požymius naujiems fondams (žr. svetainės pranešimą).',
    clT: { lt: q => `Morningstar look-through not updated (${q})`, hold: q => `Time to collect ETF holdings for the quarter end (${q})` },
    clWhat: { lt: 'Sectors, regions and largest companies through ETFs are not yet computed for the latest LB quarter. Morningstar works only in a chat with Claude.', hold: 'Morningstar gives only the latest ETF holdings; collected within 10 days of the quarter end they match the LB portfolio date.' },
    clImpact: { lt: 'Portfolios → Fund portfolio and Peer comparison show the previous quarter’s look-through.', hold: 'Otherwise company weights are a few weeks later than the portfolio date (approximate).' },
    copy: 'Copy', copied: 'Copied ✓',
    lbNewTodo: 'Nothing – information only. Click “Got it” to stop showing this notice.', barSeen: 'Got it',
    what: 'What it is', why: 'Why', impact: 'What it affects', todo: 'What to do', open: 'Open the source', hdr: 'Notices',
    sum: (a, w) => [a ? `⚠ ${a} action needed` : '', w ? `${w} waiting` : ''].filter(Boolean).join(', '),
    barMore: 'Details', barHide: 'Hide for today', owner: 'This is a task for the site maintainer; other visitors need not do anything.',
    cause: { blocked: s => `The source rejects automated requests (since ${s}).`, auth: s => `Access to the source is not working (since ${s}).`,
             network: s => `The source is unreachable (since ${s}); usually temporary.`, format: s => `The source page has probably changed – collection needs fixing (failing since ${s}).`,
             other: s => `Automatic collection is failing (since ${s}).` },
    navT: (p, d) => `${p}: values up to ${d}`,
    navWhat: p => `${p} pillar II unit values. The manager publishes them on its website every business day (for the previous day), usually in the afternoon; they are collected here automatically every 30 min.`,
    navWait: 'The manager has not published the new value yet or it has not been collected – normal until evening.',
    navImpact: (p, d) => `${p} returns run to ${d}, other managers’ to a newer day, so today’s comparisons with ${p} are slightly off. Other data are not affected.`,
    navTodoWait: 'Nothing – the system will retry automatically.',
    navTodoAct: p => `Check whether the value is published on the ${p} website (link below). If it is, but not here – tell Claude: the collection needs fixing.`,
    allT: d => `All managers: values up to ${d}`,
    allWhat: 'No new values from any manager for several business days – the automatic collection has probably stopped.',
    allImpact: 'All returns and comparisons are shown up to this day.',
    allTodo: 'Tell Claude – the daily run has probably stopped.',
    proxyT: 'Luminor data access (proxy) is not working',
    proxyWhat: 'The Luminor website blocks automated reading, so its data are collected through a paid intermediary server (proxy).',
    proxyWhy: s => `Since ${s} the proxy login fails – most likely the subscription expired or the login details changed.`,
    proxyImpact: 'Luminor pillar II and III values no longer update; Luminor returns and ranks are shown up to the last day received.',
    proxyTodo: '1) Log in to the proxy service account and check the subscription. 2) If you renewed it or got new login details – pass them to Claude (or enter them in the project settings). 3) If you do not want to pay – tell Claude: Luminor values can then be uploaded manually.',
    idxT: (n, d) => `Index ${n}: up to ${d}`,
    idxName: { MSCI_WORLD: 'MSCI World', MSCI_ACWI: 'MSCI ACWI', SP500: 'S&P 500 (in EUR)', EUR_GOV7Y: 'Euro bonds (7y)' },
    idxWhat: { MSCI_WORLD: 'Developed-market equity index (MSCI) – a comparison line on charts.', MSCI_ACWI: 'All-world equity index (MSCI) – a comparison line on charts and the base of the KID scenarios.',
               SP500: 'US equity index S&P 500 with dividends, converted to euros at the ECB rate (normally 1–3 days behind).', EUR_GOV7Y: 'Euro-area AAA bond index from the ECB yield curve – used for KID scenarios.' },
    estT: (n, d) => `${n}: estimated values since ${d}`,
    estWhy: d => `Exact S&P 500 total-return values after ${d} were not received, so they are extended from the official S&P 500 price index (FRED / Stooq) plus ~1.3 % annual dividends, converted at the ECB rate.`,
    estImpact: 'Only the S&P 500 comparison line for the latest days – the error is usually a few hundredths of a percent. Fund results are not affected.',
    estTodo: 'Nothing – exact values will replace the estimates automatically once received.',
    idxImpact: 'Only the index comparison line on the Results charts and tables ends earlier. Fund returns, ranks and ratings are not affected.',
    idxTodo: 'Nothing – can be ignored. The system retries daily; if the outage is long, Claude will fix the collection (you will see it in the daily report).',
    estrWhat: 'Euro risk-free rate (ECB) – used only for the Sharpe ratio.', estrImpact: 'The Sharpe ratio uses the latest available rate; the difference is usually negligible.',
    cpiWhat: 'Lithuanian consumer price index (State Data Agency) – for real (after-inflation) returns.', cpiImpact: 'Real returns for the newest months use the latest published index.',
    p3What: 'Pillar III fund unit values (managers’ websites).', p3Impact: 'The pillar III page shows values up to this day.',
    lbWhat: 'Bank of Lithuania quarterly report (published about 3 months after quarter end); downloaded here automatically every day.',
    lbImpact: { pf: 'The Portfolios and Reports pages show the previous quarter.', lbr: 'Report tables show the previous quarter’s risky share and cost ratios.' },
    lbTodo: 'Usually nothing – the Bank has not published it yet. If the file is already on the Bank’s website (link below) but does not appear here within 2 days – tell Claude.',
    srcTodo: 'Nothing – the data will update automatically when the source publishes new ones.',
    lateT: (n, d) => `${n}: data up to ${d}`,
    manT: n => `Reminder: ${n}`, manWhat: f => `These data are updated manually (${f}).`,
    manDue: d => `Update by ${d}.`, manOver: d => `Should have been updated by ${d}.`, manImpact: 'Until updated, the site uses the previous values.',
  },
};
const NTH = () => NT[lang] || NT.lt;
function noticesList() {
  if (typeof FRESH === 'undefined') return [];
  const n = NTH(), t = T(), today = srcToday(), st = FRESH.st || {}, out = [];
  const why = k => { const s = st[k]; return s && s.err ? (n.cause[s.kind] || n.cause.other)(s.since || s.err) : ''; };
  // 1. valdytojų vertės
  const allLag = businessDaysBetween(FRESH.top, today);
  if (allLag >= 3) out.push({ id: 'nav-all', lvl: 'act', title: n.allT(iso(FRESH.top)), what: n.allWhat, impact: n.allImpact, todo: n.allTodo, owner: true });
  FRESH.providers.forEach(p => {
    const lag = businessDaysBetween(p.d, FRESH.top); if (!lag) return;
    const w = why(`nav.${p.id}`), proxyDown = p.id === 'LUMINOR' && st.proxy && st.proxy.err && st.proxy.kind === 'auth';
    const lvl = proxyDown ? 'act' : (lag >= 2 || (w && st[`nav.${p.id}`].kind === 'format')) ? 'act' : 'wait';
    out.push({ id: `nav-${p.id}`, lvl, title: n.navT(p.label, iso(p.d)), what: n.navWhat(p.label), why: proxyDown ? n.proxyWhy(st.proxy.since || st.proxy.err) : (w || n.navWait),
      impact: n.navImpact(p.label, iso(p.d)), todo: lvl === 'act' ? n.navTodoAct(p.label) : n.navTodoWait, url: p.url, owner: lvl === 'act' });
  });
  // 2. Luminor proxy – net jei Luminor dar nevėluoja (pvz. šiandien vertė gauta be proxy)
  if (st.proxy && st.proxy.err && st.proxy.kind === 'auth' && !out.some(x => x.id === 'nav-LUMINOR'))
    out.push({ id: 'proxy', lvl: 'act', title: n.proxyT, what: n.proxyWhat, why: n.proxyWhy(st.proxy.since || st.proxy.err), impact: n.proxyImpact, todo: n.proxyTodo, owner: true });
  else if (st.proxy && st.proxy.err && st.proxy.kind === 'auth') { const x = out.find(x => x.id === 'nav-LUMINOR'); x.title = n.proxyT + ' · ' + x.title; x.todo = n.proxyTodo; x.what = n.proxyWhat; }
  // 3. indeksai (kiekvienas atskirai; įprastas vėlavimas neberodomas)
  const lim = { MSCI_WORLD: 3, MSCI_ACWI: 3, SP500: 5, EUR_GOV7Y: 4 };
  const est = FRESH.idxEst || {};
  Object.entries(FRESH.idx || {}).forEach(([k, d0]) => {
    const d = est[k] ? Math.max(d0, est[k][1]) : d0;
    if (est[k]) out.push({ id: `est-${k}`, lvl: 'info', title: n.estT(n.idxName[k] || k, iso(est[k][0])), what: n.idxWhat[k] || '', why: n.estWhy(iso(d0)) + (why(`idx.${k}`) ? ' ' + why(`idx.${k}`) : ''),
      impact: n.estImpact, todo: n.estTodo });
    if (businessDaysBetween(d, today) <= (lim[k] || 4)) return;
    out.push({ id: `idx-${k}`, lvl: 'info', title: n.idxT(n.idxName[k] || k, iso(d)), what: n.idxWhat[k] || '', why: why(`idx.${k}`) || (k === 'SP500' ? why('idx.EURUSD') : ''),
      impact: n.idxImpact, todo: n.idxTodo, url: (FRESH.urls || {}).idx });
  });
  // 4. kiti automatiniai šaltiniai, kurių naujų duomenų laukta anksčiau
  const meta = { estr: [n.estrWhat, n.estrImpact, 'info', 'estr'], cpi: [n.cpiWhat, n.cpiImpact, 'info', 'cpi'], p3: [n.p3What, n.p3Impact, 'wait', ''],
                 pf: [n.lbWhat, n.lbImpact.pf, 'wait', 'lb'], lbr: [n.lbWhat, n.lbImpact.lbr, 'wait', 'lb'] };
  (FRESH.src || []).forEach(x => {
    if (x.k === 'idx' || !x.next || today <= x.next || !meta[x.k]) return;
    const [what, impact, lvl, sk] = meta[x.k], d = x.k === 'cpi' ? iso(x.d).slice(0, 7) : iso(x.d);
    out.push({ id: `src-${x.k}`, lvl, title: n.lateT(t.srcK[x.k] || x.k, d), what, why: sk ? why(sk) : '', impact,
      todo: sk === 'lb' ? n.lbTodo : n.srcTodo, url: (FRESH.urls || {})[x.k] });
  });
  // 5. rankiniai darbai: priminimai likus ≤ 21 d. ir pavėluoti
  (FRESH.man || []).forEach(m => {
    const over = today > m.next, L = lang === 'lt';
    out.push({ id: `man-${m.id}`, lvl: over ? 'act' : 'info', title: n.manT(L ? m.lt : m.en), what: n.manWhat(L ? m.f_lt : m.f_en),
      why: over ? n.manOver(iso(m.next)) : n.manDue(iso(m.next)), impact: n.manImpact, todo: L ? m.how_lt : m.how_en, url: m.url, owner: true });
  });
  // 5b. Baltijos šaltiniai: vėluoja arba rinkimas nepavyko (Baltijos puslapiuose – visiems, kitur – tik savininkui)
  const onBx = /baltic/.test(location.pathname);
  (FRESH.bxLate || []).forEach(m => {
    const L = lang === 'lt', w = m.st ? why(m.st) : '', late = m.next != null && today > m.next, d = m.last == null ? '–' : m.fmt === 'm' ? iso(m.last).slice(0, 7) : m.fmt === 'y' ? iso(m.last).slice(0, 4) : iso(m.last);
    out.push({ id: `bx-${m.id}-${m.last}`, lvl: w || today - m.next > 14 ? 'act' : 'wait', title: n.lateT(L ? m.lt : m.en, d),
      what: L ? `${m.src_lt} – ${m.f_lt}` : `${m.src_en} – ${m.f_en}`, why: w || (late ? n.manOver(iso(m.next)) : ''), impact: n.manImpact, todo: L ? m.how_lt : m.how_en, url: m.url,
      owner: true, ownerOnly: !onBx });
  });
  // 6. nauji Lietuvos banko failai (paskutinės 21 d.) – žalia juosta, kol paspaudžiama „Supratau“
  (FRESH.lbNew || []).forEach(e => {
    const rev = e.msg.startsWith('pataisyta: '), f = e.msg.replace('pataisyta: ', ''), arch = e.src === 'lb.arch';
    const w = (arch ? lbArchName(f) : (n.lbNewK[e.src] || e.src) + (e.dd ? ' ' + e.dd : '')) + (rev ? ' – ' + n.lbNewRev : '');
    out.push({ id: `lbn-${e.ts}-${f}`, lvl: 'new', title: n.lbNewT(w, e.ts.slice(0, 10)), what: n.lbNewWhat(f), impact: n.lbNewImpact, todo: n.lbNewTodo,
      url: e.src === 'lb.pf' ? 'portfolios.html' : '' });
  });
  // 7. nauji portfelių fondai be požymių (renka Claude – savininkui užtenka vienos žinutės)
  const am = FRESH.attrMiss;
  if (am && am.n) out.push({ id: `attr-${am.q}-${am.n}`, lvl: 'act', title: n.attrT(am.n, am.q), what: n.attrWhat((am.eur / 1e6).toFixed(1)),
    impact: n.attrImpact, todo: n.attrTodo, prompt: n.attrPrompt, owner: true, ownerOnly: true });
  // 8. darbai, kuriuos atlieka tik Claude (Morningstar) – savininkui paruoštas tekstas su „Kopijuoti“
  (FRESH.claude || []).forEach(c => out.push({ id: c.id, lvl: 'act', title: n.clT[c.kind](c.q), what: n.clWhat[c.kind], impact: n.clImpact[c.kind],
    todo: n.attrTodo, prompt: c.prompt, owner: true, ownerOnly: true }));
  const ord = { act: 0, new: 1, wait: 2, info: 3 }, own = isOwner();
  return out.filter(x => !x.ownerOnly || own).sort((a, b) => ord[a.lvl] - ord[b.lvl]);
}
function noticesHTML(list) {
  if (!list.length) return '';
  const n = NTH(), ic = { act: '⚠', wait: '⏳', info: 'ℹ', new: '🆕' };
  return `<div class="ntc-list"><span class="fr-l">${n.hdr}</span>` + list.map(x => `<details class="ntc l-${x.lvl}" id="ntc-${hEsc(x.id)}"><summary><span class="ic">${ic[x.lvl]}</span><b>${hEsc(x.title)}</b> <span class="lv">${n.lvl[x.lvl]}</span></summary><dl>`
    + `<dt>${n.what}</dt><dd>${hEsc(x.what)}</dd>` + (x.why ? `<dt>${n.why}</dt><dd>${hEsc(x.why)}</dd>` : '')
    + `<dt>${n.impact}</dt><dd>${hEsc(x.impact)}</dd><dt>${n.todo}</dt><dd>${hEsc(x.todo)}${x.prompt ? promptChip(x.prompt) : ''}${x.owner && !x.ownerOnly ? ` <span class="na">${n.owner}</span>` : ''}${x.url ? ` <a href="${hEsc(x.url)}" target="_blank" rel="noopener">${n.open} ↗</a>` : ''}</dd></dl></details>`).join('') + '</div>';
}
/* „Parašykite Claude“: paruoštas tekstas + Kopijuoti (savininkui nereikia nieko sugalvoti) */
function promptChip(p) {
  const n = NTH();
  return ` <span class="cprompt"><code>${hEsc(p)}</code><button type="button" class="btn cp" data-p="${hEsc(p)}" data-ok="${hEsc(n.copied)}" onclick="event.stopPropagation();try{navigator.clipboard.writeText(this.dataset.p).catch(()=>{})}catch(e){};this.textContent=this.dataset.ok">${n.copy}</button></span>`;
}
/* juosta virš puslapio: tik „reikia veiksmo“, kol nepaspausta „Šiandien nerodyti“ (atskirai kiekvienam pranešimui) */
function lbArchName(f) {
  const L = lang === 'lt', d = (f.match(/(\d{4})-?(\d\d)-?(\d\d)/) || []).slice(1).join('-');
  const m = [[/^3_pakopa/i, 'III pakopos rezultatai', 'III pillar results'], [/^2_pakopa/i, 'II pakopos rezultatai', 'II pillar results'],
    [/lyginamieji/i, 'lyginamieji indeksai', 'benchmarks'], [/irr/i, 'vidinė grąžos norma (VGN)', 'internal rate of return'],
    [/islaidu/i, 'išlaidų rodikliai', 'cost ratios']].find(x => x[0].test(f));
  return m ? (L ? m[1] : m[2]) + (d ? ' ' + d : (f.match(/\d{4}/) ? ' ' + f.match(/\d{4}/)[0] : '')) : f.replace(/\.xlsx?$/i, '');
}
function newBar(list) {
  const n = NTH(); let seen = []; try { seen = JSON.parse(localStorage.getItem('ntcSeen') || '[]'); } catch (e) {}
  const show = list.filter(x => x.lvl === 'new' && !seen.includes(x.id));
  let bar = document.getElementById('ntcNew');
  if (!show.length) { if (bar) bar.remove(); return; }
  if (!bar) { bar = document.createElement('div'); bar.id = 'ntcNew'; bar.className = 'ntcbar nb-new'; bar.setAttribute('role', 'status'); const h = document.querySelector('header'); (h || document.body).after(bar); }
  bar.innerHTML = `<span><i class="nbi">🆕</i> ${show.map(x => x.url ? `<a href="${hEsc(x.url)}">${hEsc(x.title)}</a>` : hEsc(x.title)).join(' · ')}</span><button type="button" class="nb-hide">${n.barSeen}</button>`;
  bar.querySelector('.nb-hide').onclick = () => {
    try { const ids = list.filter(x => x.lvl === 'new').map(x => x.id); localStorage.setItem('ntcSeen', JSON.stringify([...seen.filter(i => ids.includes(i)), ...show.map(x => x.id)])); } catch (e) {}
    bar.remove();
  };
}
function noticeBar(list) {
  newBar(list);
  const n = NTH(), key = 'ntcHide-' + new Date().toISOString().slice(0, 10);
  let hidden = []; try { hidden = JSON.parse(localStorage.getItem(key) || '[]'); } catch (e) {}
  const show = list.filter(x => x.lvl === 'act' && !hidden.includes(x.id));
  let bar = document.getElementById('ntcBar');
  if (!show.length) { if (bar) bar.remove(); return; }
  if (!bar) { bar = document.createElement('div'); bar.id = 'ntcBar'; bar.className = 'ntcbar'; bar.setAttribute('role', 'status'); const h = document.querySelector('header'); (h || document.body).after(bar); }
  bar.innerHTML = `<span>⚠ ${show.map(x => hEsc(x.title) + (x.prompt ? promptChip(x.prompt) : '')).join(' · ')}</span><button type="button" class="nb-more">${n.barMore}</button><button type="button" class="nb-hide">${n.barHide}</button>`;
  bar.querySelector('.nb-more').onclick = () => {
    const sb = document.getElementById('stBtn'), fr = document.getElementById('fresh');
    if (fr) { fr.hidden = false; if (sb) sb.setAttribute('aria-expanded', 'true'); const d = document.getElementById('ntc-' + show[0].id); if (d) { d.open = true; d.scrollIntoView({ block: 'nearest' }); } }
  };
  bar.querySelector('.nb-hide').onclick = () => {
    try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith('ntcHide-') && k !== key) localStorage.removeItem(k); }
      localStorage.setItem(key, JSON.stringify([...hidden, ...show.map(x => x.id)])); } catch (e) {}
    bar.remove();
  };
}
function freshnessHTML() {
  return `<span class="fr-l">${T().freshLbl}</span>` + FRESH.providers.map((p, i) => {
    const lag = businessDaysBetween(p.d, FRESH.top), tip = lag ? T().freshLate(lag) : T().freshOk;
    return `<span class="fr${lag ? ' late' : ''}" title="${tip}"><i style="background:var(--s${i + 1})"></i>${hEsc(p.label)} ${iso(p.d).slice(5)}${lag ? ' ⚠' : ''}</span>`;
  }).join('') + `<span class="fr-g">${T().updated} ${FRESH.generated}</span>`;
}

/* ---------- laiko eilučių pagalbinės ---------- */
function lastOnOrBefore(f, day) {          // paskutinės reikšmės indeksas iki dienos (imtinai) arba -1
  let lo = 0, hi = f.d.length - 1, ans = -1;
  while (lo <= hi) { const mid = (lo + hi) >> 1; if (f.d[mid] <= day) { ans = mid; lo = mid + 1; } else hi = mid - 1; }
  return ans;
}
/* „Trukmė iki pabaigos“ (savininkas 2026-12-01, visi puslapiai su Nuo/Iki datomis): N metų atgal nuo pasirinktos pabaigos */
const SPAN_T = { lt: ['Trukmė iki pabaigos', '–', n => `${n} m.`], en: ['Length to end date', '–', n => `${n} yr`], lv: ['Ilgums līdz beigām', '–', n => `${n} g.`], et: ['Kestus lõpuni', '–', n => `${n} a`] };
const spanT = () => SPAN_T[ulang] || SPAN_T[lang] || SPAN_T.en;
const spanOpts = () => [['', spanT()[1]], ...[1, 2, 3, 5, 10, 15, 20].map(n => [n, spanT()[2](n)])].map(([v, l]) => `<option value="${v}">${l}</option>`).join('');
/* Prie Nuo/Iki poros prideda trukmės sąrašą: pradžia = (Iki arba paskutinė diena) − N metų; po to paleidžia „change“ ant Iki (puslapis perskaito abi datas) */
function spanAttach(fromEl, toEl, last) {
  if (!fromEl || !toEl || toEl.dataset.span) return; toEl.dataset.span = '1';
  const l = document.createElement('label'); l.className = 'field spanf'; l.innerHTML = `<span>${spanT()[0]}</span> <select>${spanOpts()}</select>`;
  (toEl.closest('label') || toEl).after(l); const sel = l.querySelector('select');
  sel.addEventListener('change', () => { const n = +sel.value; if (!n) return; const end = toEl.value ? Math.min(last, dayOf(toEl.value)) : last;
    toEl.value = iso(end); fromEl.value = iso(shiftMonths(end, 12 * n)); fromEl.dispatchEvent(new Event('change', { bubbles: true })); toEl.dispatchEvent(new Event('change', { bubbles: true })); });
}
function shiftMonths(day, months) {
  const dt = new Date(day * DAY); dt.setUTCMonth(dt.getUTCMonth() - months);
  return Math.round(dt.getTime() / DAY);
}
function groupEnd(group) {                  // bendra paskutinė diena grupėje (jau atnaujinusių tiekėjų)
  const funds = group.funds;
  const overallLast = Math.max(...funds.map(f => f.d[f.d.length - 1]));
  const live = funds.filter(f => f.d[f.d.length - 1] >= overallLast - 5);
  return { end: Math.min(...live.map(f => f.d[f.d.length - 1])), overallLast };
}
function anchorFor(per, end, funds) {
  const e = new Date(end * DAY);
  switch (per) {
    case '1d': {                                   // savininkas 2026-10-19: „1D, 1W mygtukai kaip profesionaliame investicijų puslapyje“ – ankstesnė duomenų diena
      let a = -Infinity; (funds || []).forEach(f => { for (let i = f.d.length - 1; i >= 0; i--) if (f.d[i] < end) { if (f.d[i] > a) a = f.d[i]; break; } });
      return isFinite(a) ? a : end - 1; }
    case '1w': return end - 7;
    case '1m': return shiftMonths(end, 1);
    case '3m': return shiftMonths(end, 3);
    case '6m': return shiftMonths(end, 6);
    case '1y': return shiftMonths(end, 12);
    case '3y': return shiftMonths(end, 36);
    case '5y': return shiftMonths(end, 60);
    case '10y': return shiftMonths(end, 120);                // savininkas 2026-12-01
    case 'ytd': return Math.round(Date.UTC(e.getUTCFullYear() - 1, 11, 31) / DAY);
    default: return Math.max(...funds.map(f => f.d[0]));       // bendra pradžia
  }
}

/* ---------- Būsenos (UI atnaujinimas 2026-10-17): įkėlimas – rėmeliai, atkartojantys būsimą turinį (skeleton);
   tuščia (pasirinkimas / laikotarpis be duomenų) ir klaida su „Bandyti dar kartą“. Visur vienodas vaizdas, kad nebūtų įspūdžio, jog sistema neveikia. ---------- */
function skelHTML(kind = 'table', n = 6) {
  const bar = w => `<span class="skb" style="width:${w}%"></span>`;
  if (kind === 'cards') return `<div class="skel kpis" aria-hidden="true">${Array.from({ length: n }, () => `<div class="kpi">${bar(60)}${bar(40)}</div>`).join('')}</div>`;
  if (kind === 'chart') return '<div class="skel skchart" aria-hidden="true"></div>';
  return `<div class="skel" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<div class="skrow">${bar(i ? 28 : 34)}${bar(14)}${bar(14)}${bar(14)}</div>`).join('')}</div>`;
}
function showLoading(box, kind, n) { box.setAttribute('aria-busy', 'true'); box.innerHTML = `<span class="vh">${T().stLoading}</span>` + skelHTML(kind, n); }
function stateHTML(kind, title, why, retry) {   // kind: empty | error
  const ico = kind === 'error' ? '<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/>' : '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>';
  return `<div class="state st-${kind}" role="${kind === 'error' ? 'alert' : 'status'}">${svgI(ico, 22)}<div><b>${title}</b>${why ? `<span>${why}</span>` : ''}`
    + `${retry ? `<button class="btn" type="button" data-retry>${T().stRetry}</button>` : ''}</div></div>`;
}
function showError(box, retry) {
  box.removeAttribute('aria-busy'); const t = T();
  box.innerHTML = stateHTML('error', t.stErrT, t.stErrW, !!retry);
  const b = box.querySelector('[data-retry]'); if (b) b.addEventListener('click', () => { showLoading(box); retry(); });
}
// Puslapio pradžia: tuščios lentelės ir grafikai rodomi kaip rėmeliai (CSS), kol puslapio skriptas jų neužpildo
addEventListener('load', () => requestAnimationFrame(() => document.documentElement.classList.add('booted')));

/* ---------- linijinė diagrama ----------
   series: [{ provider, points: [[diena, grąža %], ...] }] */
function niceTicks(min, max, n = 5) {
  const span = max - min || 1, raw = span / n, mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const step = [1, 2, 2.5, 5, 10].map(m => m * mag).find(s => s >= raw);
  const out = []; for (let t = Math.ceil(min / step) * step; t <= max + 1e-9; t += step) out.push(+t.toFixed(10));
  return out;
}
function drawLineChart(el, series, x0, x1, opts = {}) {
  el.querySelectorAll('svg, p.na').forEach(s => s.remove());
  const nIn = series.length; series = series.filter(r => r.points.length > 1);
  const W = opts.width || el.clientWidth || 600, H = opts.height || Math.max(240, Math.min(340, W * 0.5));
  const wide = W > 560, labW = () => { const ls = series.filter(r => r.points.length > 1).map(r => String(opts.endLab ? opts.endLab(r) : (r.label || labelOf(r.provider) || '')).length); return ls.length ? Math.min(Math.round(W * 0.24), Math.round((Math.max(...ls) + 9) * 7.2 + 14)) : 16; };
  const m = { l: opts.ml ?? 46, r: opts.mr ?? (wide ? labW() : 16), t: opts.events && opts.events.length ? 26 : 10, b: 26 };   // be nurodytos paraštės – vieta užrašams linijų galuose (maketas 9)
  if (!series.length || x1 <= x0) { const t = T(), none = !nIn; el.insertAdjacentHTML('beforeend', `<p class="na state st-empty" role="status">${svgI('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', 22)}<span><b>${none ? t.stNoSel : t.stNoPer}</b><span>${none ? t.stNoSelW : t.stNoPerW}</span></span></p>`); return null; }
  const els = {};                               // provider -> [elementai] paryškinimui
  const V2 = document.documentElement.dataset.design === 'v2', LW = V2 ? 2.4 : 2;   // naujame dizaine – storesnės linijos, ištisinis švelnus tinklelis
  const sCol = r => r.color || colorOf(r.provider), sLab = r => { const x = r.label || labelOf(r.provider); return typeof tr3 === 'function' ? tr3(x) : x; };  // LV/ET – verčiama prieš trumpinant   // eilutė gali turėti savo spalvą / pavadinimą
  el._dl = { series, x0, x1, opts };                 // skaidrės paveikslėliui (chartPng perpiešia 16:9)
  el._legend = series.map(r => { let l = ''; try { l = sLab(r); } catch (e) {} const lv = r.points[r.points.length - 1][1]; return { c: sCol(r), l, d: r.dash || '', v: opts.fmt ? opts.fmt(lv) : pct(lv, 1) }; }).filter(x => x.l);   // PNG legendai (chartPng)
  let lo = opts.zero === false ? Infinity : 0, hi = opts.zero === false ? -Infinity : 0;    // zero: false – ašis neprivalo apimti nulio
  series.forEach(s => s.points.forEach(p => { lo = Math.min(lo, p[1]); hi = Math.max(hi, p[1]); }));
  const pad = (hi - lo) * 0.06 || 1; lo -= pad; hi += pad;
  const X = d => m.l + (d - x0) / (x1 - x0) * (W - m.l - m.r);
  const Y = v => m.t + (hi - v) / (hi - lo) * (H - m.t - m.b);
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', T().chartLabel);
  const add = (tag, attrs, parent = svg) => { const n = document.createElementNS(ns, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); parent.appendChild(n); return n; };

  niceTicks(lo, hi, Math.max(5, Math.round((H - m.t - m.b) / 42))).forEach(t => {   // tankesnis tinklelis (savininkas 2026-12-04, Power BI principu)
    add('line', Object.assign({ x1: m.l, x2: W - m.r, y1: Y(t), y2: Y(t), stroke: t === 0 ? 'var(--axis)' : 'var(--grid)', 'stroke-width': 1 }, t === 0 ? {} : V2 ? { 'stroke-opacity': 0.8 } : { 'stroke-opacity': 0.7, 'stroke-dasharray': '2 3' }));   // švelnesnis tinklelis (auditas #46)
    const tx = add('text', { x: m.l - 8, y: Y(t) + 4, 'text-anchor': 'end', fill: 'var(--text-3)', 'font-size': 11 }); tx.textContent = num(t, t % 1 ? 1 : 0) + (opts.axisUnit ?? '%');
  });
  // X ašis (auditas #25): pirma žyma – laikotarpio pradžia; toliau mėnesių pradžios žmonišku formatu („vas.“, „2026 bal.“), ilgiems laikotarpiams – metai
  const years = (x1 - x0) / 365, ticks = [], cur = new Date(x0 * DAY), plotW = W - m.l - m.r;
  if (years > 5) { const yStep = Math.max(years > 6 ? 2 : 1, Math.ceil(years * 40 / plotW));   // siauruose grafikuose – rečiau
    for (let y = cur.getUTCFullYear() + 1; Date.UTC(y, 0, 1) / DAY < x1; y += yStep) ticks.push([Math.round(Date.UTC(y, 0, 1) / DAY), String(y)]); }
  else {
    const months = years * 12, maxT = Math.max(2, Math.floor(plotW / 38)), stepM = [1, 2, 3, 6, 12].find(k => months / k <= maxT) || 12;
    for (let t = Date.UTC(cur.getUTCFullYear(), cur.getUTCMonth() + 1, 1); t / DAY < x1; ) {
      const dt = new Date(t), mo = dt.getUTCMonth();
      if (mo % stepM === 0) ticks.push([Math.round(t / DAY), (mo === 0 || !ticks.length ? dt.getUTCFullYear() + ' ' : '') + T().monShort[mo]]);
      t = Date.UTC(dt.getUTCFullYear(), mo + 1, 1);
    }
  }
  const tickTxt = (x, label, anchor) => { const tx = add('text', { x, y: H - 6, 'text-anchor': anchor, fill: 'var(--text-3)', 'font-size': 11 }); tx.textContent = label; };
  tickTxt(m.l, iso(x0), 'start');
  ticks.forEach(([d, label]) => {
    if (d <= x0 || d > x1 || X(d) - m.l < 80) return;      // neužlipti ant pradžios žymos
    tickTxt(X(d), label, 'middle');
  });

  const step = Math.max(1, Math.floor((x1 - x0) / (W * 1.2)));
  series.slice().reverse().forEach(r => {
    let path = '', last = -1e9;
    let pts = r.points;
    if (r.dashUntil) {   // retos (ketvirčio) reikšmės – punktyras su taškais, toliau ištisinė linija (auditas #14)
      const q = pts.filter(p => p[0] <= r.dashUntil);
      pts = pts.slice(Math.max(0, q.length - 1));
      els[r.provider] = els[r.provider] || [];
      if (q.length > 1) els[r.provider].push(add('path', { d: q.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join(''), fill: 'none', stroke: sCol(r), 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }));
      q.forEach(p => els[r.provider].push(add('circle', { cx: X(p[0]).toFixed(1), cy: Y(p[1]).toFixed(1), r: 2.6, fill: sCol(r) })));
    }
    pts.forEach((p, i) => { if (i === 0 || i === pts.length - 1 || p[0] - last >= step) { path += (path ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1); last = p[0]; } });
    (els[r.provider] = els[r.provider] || []).push(add('path', Object.assign({ d: path, fill: 'none', stroke: sCol(r), 'stroke-width': LW, 'stroke-linejoin': 'miter', 'stroke-miterlimit': 2, 'stroke-linecap': 'butt' }, r.dash ? { 'stroke-dasharray': r.dash } : {})));
  });
  if (wide) {                                  // tiesioginės žymos dešinėje be persidengimo
    const labels = series.map(r => ({ r, y: Y(r.points[r.points.length - 1][1]) })).sort((a, b) => a.y - b.y);
    for (let i = 1; i < labels.length; i++) labels[i].y = Math.max(labels[i].y, labels[i - 1].y + 13);
    labels.forEach(l => {
      const c = add('circle', { cx: X(x1), cy: Y(l.r.points[l.r.points.length - 1][1]), r: 3.5, fill: sCol(l.r), stroke: 'var(--card)', 'stroke-width': 2 });
      const t = add('text', { class: 'endlab', x: W - m.r + 8, y: l.y + 4, fill: 'var(--text-2)', 'font-size': 12, style: opts.onPick ? 'cursor:pointer' : 'cursor:default' });
      t.addEventListener('click', () => opts.onPick ? opts.onPick(l.r.provider) : pin(l.r.provider));   // paspaudus – linija paryškinama, kitos pilkos (savininkas 2026-12-04, Power BI principu)
      { const mx = Math.max(4, Math.floor((m.r - 8) / 7.2) - 9), lb = opts.endLab ? opts.endLab(l.r) : sLab(l.r); t.textContent = (lb.length > mx ? lb.slice(0, mx - 1).trimEnd() + '…' : lb) + ' '; if (lb.length > mx) add('title', {}, t).textContent = lb; }
      const tv = add('tspan', { 'font-weight': 700, fill: document.documentElement.dataset.design === 'v2' ? sCol(l.r) : 'var(--text)' }, t); const lv = l.r.points[l.r.points.length - 1][1]; tv.textContent = opts.fmt ? opts.fmt(lv) : pct(lv, 1);
      els[l.r.provider].push(c, t);
      t.addEventListener('mouseenter', () => ctl.highlight(l.r.provider)); t.addEventListener('mouseleave', () => ctl.highlight(el._pin || opts.hl || null));
    });
  }
  const cross = add('line', { y1: m.t, y2: H - m.b, stroke: 'var(--axis)', 'stroke-width': 1, visibility: 'hidden' });
  const hit = add('rect', { x: m.l, y: m.t, width: W - m.l - m.r, height: H - m.t - m.b, fill: 'transparent', style: opts.onZoom ? 'cursor:crosshair' : '' });
  const sel = add('rect', { y: m.t, height: H - m.t - m.b, fill: 'var(--accent)', 'fill-opacity': 0.15, stroke: 'var(--accent)', 'stroke-width': 1, visibility: 'hidden', 'pointer-events': 'none' });
  el.appendChild(svg);
  let tip = el.querySelector('.tip'); if (!tip) { tip = document.createElement('div'); tip.className = 'tip'; el.appendChild(tip); }
  const place = ev => { const box = el.getBoundingClientRect(); tip.style.left = Math.max(0, Math.min((ev.clientX - box.left) + 14, el.clientWidth - tip.offsetWidth - 4)) + 'px'; tip.style.top = Math.max(0, (ev.clientY - box.top) - tip.offsetHeight - 10) + 'px'; };
  const dayAt = ev => { const rect = svg.getBoundingClientRect(), px = (ev.clientX - rect.left) * (W / rect.width); return Math.max(x0, Math.min(x1, Math.round(x0 + (px - m.l) / (W - m.l - m.r) * (x1 - x0)))); };
  let dragging = null;
  const move = ev => {
    if (dragging) return;
    const day = dayAt(ev);
    const vals = series.map(r => { let v = null; for (let i = r.points.length - 1; i >= 0; i--) if (r.points[i][0] <= day) { v = r.points[i][1]; break; } return { r, v }; })
      .filter(o => o.v !== null).sort((a, b) => b.v - a.v);
    if (!vals.length) return;
    cross.setAttribute('x1', X(day)); cross.setAttribute('x2', X(day)); cross.setAttribute('visibility', 'visible');
    tip.innerHTML = `<b>${iso(day)}</b>` + vals.map(o => `<div${el._pin ? (o.r.provider === el._pin ? ' style="font-weight:700"' : ' style="opacity:.55"') : ''}><span><span class="sw" style="background:${sCol(o.r)}"></span>${sLab(o.r)}</span><span>${opts.fmt ? opts.fmt(o.v) : pct(o.v).replace(' %', opts.unit || ' %')}</span></div>`).join('');
    tip.style.display = 'block'; place(ev);
  };
  // paspaudus ant linijos – ji paryškinama (kitos pilkos), paspaudus tuščioje vietoje arba ant tos pačios – vėl visos (Power BI „highlight“)
  hit.addEventListener('click', ev => { if (dragging) return; const day = dayAt(ev), rect = svg.getBoundingClientRect(), py = (ev.clientY - rect.top) * (H / rect.height);
    let best = null, bd = 12; series.forEach(r => { let v = null; for (let i = r.points.length - 1; i >= 0; i--) if (r.points[i][0] <= day) { v = r.points[i][1]; break; } if (v === null) return; const dd = Math.abs(Y(v) - py); if (dd < bd) { bd = dd; best = r.provider; } });
    pin(best && best !== el._pin ? best : null); move(ev); });
  hit.addEventListener('mousemove', move); hit.addEventListener('touchmove', e => move(e.touches[0]), { passive: true });
  hit.addEventListener('mouseleave', () => { if (!dragging) { tip.style.display = 'none'; cross.setAttribute('visibility', 'hidden'); } });
  if (opts.onZoom) {                              // pelės tempimas = priartinimas
    hit.addEventListener('pointerdown', ev => {
      if (ev.pointerType !== 'mouse' || ev.button !== 0) return;
      dragging = { a: dayAt(ev) }; tip.style.display = 'none'; cross.setAttribute('visibility', 'hidden');
      const upd = e2 => { const b = dayAt(e2); sel.setAttribute('x', X(Math.min(dragging.a, b))); sel.setAttribute('width', Math.abs(X(b) - X(dragging.a))); sel.setAttribute('visibility', 'visible'); dragging.b = b; };
      const up = () => { removeEventListener('pointermove', upd); removeEventListener('pointerup', up); sel.setAttribute('visibility', 'hidden'); const d = dragging; dragging = null; if (d && d.b !== undefined && Math.abs(X(d.b) - X(d.a)) > 8) opts.onZoom(Math.min(d.a, d.b), Math.max(d.a, d.b)); };
      addEventListener('pointermove', upd); addEventListener('pointerup', up); ev.preventDefault();
    });
  }
  if (opts.events && opts.events.length) {         // įvykių žymos viršuje (numeruotos), tekstas – po grafiku
    opts.events.forEach(e => {
      if (e.day < x0 || e.day > x1) return;
      const x = X(e.day);
      add('line', { x1: x, x2: x, y1: 20, y2: H - m.b, stroke: 'var(--text-3)', 'stroke-width': 1, 'stroke-dasharray': '3 3', 'pointer-events': 'none' });
      const g = add('g', { style: 'cursor:default' });
      add('circle', { cx: x, cy: 11, r: 9, fill: 'var(--card)', stroke: 'var(--text-2)', 'stroke-width': 1.2 }, g);
      const t = add('text', { x, y: 15, 'text-anchor': 'middle', fill: 'var(--text)', 'font-size': 11, 'font-weight': 600 }, g); t.textContent = e.n;
      g.addEventListener('mouseenter', ev => { tip.innerHTML = `<b>${iso(e.day)} · ${e.title}</b><div style="display:block;max-width:260px;white-space:normal">${e.text}</div>`; tip.style.display = 'block'; place(ev); });
      g.addEventListener('mousemove', place); g.addEventListener('mouseleave', () => { tip.style.display = 'none'; });
    });
  }
  const ctl = {
    svg,
    highlight(id) {
      Object.keys(els).forEach(k => els[k].forEach(n => {
        const on = !id || k === id;
        n.setAttribute('opacity', on ? 1 : 0.15);
        if (n.tagName === 'path') { n.setAttribute('stroke-width', id && on ? LW + 1 : LW); if (id && on) n.parentNode.insertBefore(n, cross); }
      }));
    },
  };
  function pin(id) { el._pin = id || null; ctl.highlight(el._pin || opts.hl || null); }
  if (el._pin && !series.some(r => r.provider === el._pin)) el._pin = null;   // perpiešus be tos linijos – paryškinimas nuimamas
  ctl.highlight(el._pin || opts.hl || null);
  return ctl;
}

/* Pasaulio akcijų indeksai palyginimui (data_idx.js, žr. indexes.py): fondo pavidalo objektai { provider, id, label, color, dash, d, v }.
   Indeksų vertės be mokesčių, fondų vieneto vertės – jau po valdymo mokesčių. */
const IDX_META = {
  MSCI_ACWI: { en: 'World equity (MSCI ACWI)', lt: 'Pasaulio akcijos (MSCI ACWI)', color: '#6b7280', dash: '6 4' },
  MSCI_WORLD: { en: 'MSCI World', lt: 'MSCI World', color: '#a3a3a3', dash: '2 3' },
  SP500: { en: 'S&P 500', lt: 'S&P 500', color: '#b7791f', dash: '6 3 2 3' },
};
/* Indekso mokestis (savininko užduotis 2026-10-14): indeksų vertės be mokesčių, todėl palyginimui su fondais galima pritaikyti
   metinį mokestį, atskaitomą kasdien: v'(t) = v(t) × (1 − mokestis)^(dienos nuo pradžios ÷ 365,25).
   Režimai: 'etf' – tipinio to indekso ETF mokestis (numatytasis), 'none' – be mokesčio, 'avg' – rodomų pensijų fondų vidutinis
   valdymo mokestis (puslapis nustato IDX_AVG_FEE), 'custom' – įrašytas ranka. Pasirinkimas bendras visiems puslapiams. */
const IDX_TER = { MSCI_ACWI: 0.20, MSCI_WORLD: 0.20, SP500: 0.07 };   // iShares MSCI ACWI (SSAC), iShares Core MSCI World (IWDA), iShares Core S&P 500 (CSPX)
const IDXFEE = { mode: 'etf', custom: 0.20 };
try { const s = JSON.parse(localStorage.getItem('idxFee')); if (s && ['etf', 'none', 'avg', 'custom'].includes(s.mode)) IDXFEE.mode = s.mode; if (s && isFinite(s.custom)) IDXFEE.custom = +s.custom; } catch (e) {}
let IDX_AVG_FEE = null;
function idxFeeOf(id) {
  if (IDXFEE.mode === 'none') return 0;
  if (IDXFEE.mode === 'custom') return IDXFEE.custom;
  if (IDXFEE.mode === 'avg' && IDX_AVG_FEE != null) return IDX_AVG_FEE;
  return IDX_TER[id] || 0;
}
function idxFeeText(id) {                 // trumpas paaiškinimas legendoje / lentelėje
  const f = idxFeeOf(id);
  return f ? (lang === 'lt' ? `po ${num(f, 2)} % mokesčio` : `after ${num(f, 2)} % fee`) : (lang === 'lt' ? 'be mokesčio' : 'no fee');
}
function idxFeeCtl(el, onChange) {        // išskleidžiamasis sąrašas + laukelis mokesčiui įrašyti
  if (!el) return;
  const L = lang === 'lt'
    ? { lbl: 'Indekso mokestis', etf: 'Tipinis ETF', none: 'Be mokesčio', avg: 'Fondų vidutinis', custom: 'Įrašyti' }
    : { lbl: 'Index fee', etf: 'Typical ETF', none: 'No fee', avg: 'Funds’ average', custom: 'Enter' };
  const avg = IDX_AVG_FEE != null ? ` (${num(IDX_AVG_FEE, 2)} %)` : '';
  el.innerHTML = `<label class="field idxfee">${L.lbl} <select>${['etf', 'none', 'avg', 'custom'].filter(m => m !== 'avg' || IDX_AVG_FEE != null).map(m => `<option value="${m}"${m === IDXFEE.mode ? ' selected' : ''}>${L[m]}${m === 'avg' ? avg : ''}</option>`).join('')}</select>`
    + `<input type="number" class="small-in" step="0.01" min="0" max="5" value="${IDXFEE.custom}"${IDXFEE.mode === 'custom' ? '' : ' hidden'}> ${IDXFEE.mode === 'custom' ? '%' : ''}</label>`;
  const sel = el.querySelector('select'), inp = el.querySelector('input');
  const save = () => { try { localStorage.setItem('idxFee', JSON.stringify(IDXFEE)); } catch (e) {} };
  sel.onchange = () => { IDXFEE.mode = sel.value; save(); idxFeeCtl(el, onChange); onChange(); };
  inp.oninput = () => { const v = parseFloat(inp.value); if (isFinite(v) && v >= 0 && v <= 5) { IDXFEE.custom = v; save(); onChange(); } };
}
let IDX_CACHE = null;
function idxFunds() {
  if (typeof IDX === 'undefined') return [];
  if (!IDX_CACHE) IDX_CACHE = Object.keys(IDX_META).filter(k => IDX[k]).map(k => {
    const x = IDX[k], d = [x.d0]; x.dd.forEach(v => d.push(d[d.length - 1] + v));
    return { provider: 'IDX_' + k, id: k, color: IDX_META[k].color, dash: IDX_META[k].dash, d, raw: x.v, v: x.v, feeKey: null };
  });
  IDX_CACHE.forEach(f => {
    const fee = idxFeeOf(f.id);
    if (f.feeKey !== fee) { const k = 1 - fee / 100; f.v = fee ? f.raw.map((v, i) => v * Math.pow(k, (f.d[i] - f.d[0]) / 365.25)) : f.raw; f.feeKey = fee; }
    f.fee = fee; f.label = IDX_META[f.id][lang] + (fee ? (lang === 'lt' ? ` (po ${num(fee, 2)} % mokesčio)` : ` (after ${num(fee, 2)}% fee)`) : '');
  });
  return IDX_CACHE;
}

/* Grupės kortelės: grąža ir linijos laikotarpyje (naudoja ir apžvalga, ir rezultatų puslapis) */
// Dienos, kai vertę paskelbė tik vienas valdytojas (pvz. SEB per šventes), dienos statistikoje neįtraukiamos (auditas #17).
// Istoriniai duomenys nekeičiami – tik skaičiuojant tokia diena praleidžiama (pokytis skaičiuojamas iki kitos bendros dienos).
let LONE = null;
function loneDays() {
  if (LONE) return LONE;
  if (typeof PLX !== 'undefined' && PLX.c !== 'LT') return (LONE = new Set());   // Baltijos fondai – vienos šalies duomenys, „vienišų“ dienų nėra
  const by = new Map(), first = {};
  (typeof DATA !== 'undefined' && DATA.groups ? DATA.groups : []).forEach(g => g.funds.forEach(f => {
    first[f.provider] = Math.min(first[f.provider] ?? Infinity, f.d[0]);
    f.d.forEach(d => { if (!by.has(d)) by.set(d, new Set()); by.get(d).add(f.provider); });
  }));
  const starts = Object.values(first);
  LONE = new Set([...by].filter(([d, ps]) => ps.size === 1 && starts.filter(x => x <= d).length >= 2).map(([d]) => d));
  return LONE;
}
function statIdx(f, ia, ie) {            // indeksai be „vienišų“ dienų (paskutinis visada lieka)
  const L = loneDays(), out = [ia];
  for (let i = ia + 1; i <= ie; i++) if (i === ie || !L.has(f.d[i])) out.push(i);
  return out;
}
// Reali grąža (po infliacijos): grąža perskaičiuojama pagal Lietuvos VKI (CPI iš data_cpi.js; tik „Rezultatų“ puslapyje)
let REAL = false;
function cpiAt(day) {
  if (!REAL || typeof CPI === 'undefined') return null;
  const k = iso(day).slice(0, 7); if (CPI[k] != null) return CPI[k];
  const ks = Object.keys(CPI), last = ks[ks.length - 1];
  return k > last ? CPI[last] : null;            // naujausių mėnesių VKI dar neskelbtas – imamas paskutinis žinomas
}
function cpiRaw(day) {                    // VKI lygis dienos mėnesiui (be REAL sąlygos) – infliacijos linijai
  if (typeof CPI === 'undefined') return null;
  const k = iso(day).slice(0, 7); if (CPI[k] != null) return CPI[k];
  const ks = Object.keys(CPI), last = ks[ks.length - 1];
  return k > last ? CPI[last] : null;
}
const realRet = (r, d0, d1) => { const c0 = cpiAt(d0), c1 = cpiAt(d1); return c0 && c1 ? ((1 + r / 100) / (c1 / c0) - 1) * 100 : r; };
function seriesOf(f, anchor, end) {
  const ie = lastOnOrBefore(f, end); let ia = lastOnOrBefore(f, anchor);
  // fondas, įsteigtas ≤7 d. po laikotarpio pradžios už 1,00 € (pvz. 2003–2009 fondai 2025-01-02), skaičiuojamas nuo pirmos vertės (auditas #7)
  if (ia < 0 && f.d[0] - anchor <= 7 && Math.abs(f.v[0] - 1) < 0.005) ia = 0;
  if (ie < 0 || ia < 0 || ie < ia) return null;
  const base = f.v[ia], points = [[anchor, 0]];
  for (let i = ia + 1; i <= ie; i++) if (f.d[i] > anchor) points.push([f.d[i], realRet((f.v[i] / base - 1) * 100, anchor, f.d[i])]);
  return { ret: realRet((f.v[ie] / base - 1) * 100, anchor, f.d[ie]), points, ia, ie };
}


/* Formulė su tos situacijos skaičiais (savininkas 2026-12-09: „greitai patikrai viskas aišku vos pamačius formulę su skaičiais“) –
   užvedus pelę ant grąžos langelio: pabaigos vieneto vertė (data) ÷ pradžios vieneto vertė (data) − 1 = grąža. Tie patys indeksai kaip seriesOf. */
const RT_T = { lt: ['Vieneto vertė', 'Grąža'], en: ['Unit value', 'Return'], lv: ['Daļas vērtība', 'Ienesīgums'], et: ['Osakuväärtus', 'Tootlus'] };
function retTip(f, anchor, end) {
  if (!f || !f.d) return '';
  const R = REAL; REAL = false;
  try {
    const s = seriesOf(f, anchor, end); if (!s) return '';
    const L = (typeof ulang !== 'undefined' && RT_T[ulang]) || RT_T[lang] || RT_T.en, v0 = f.v[s.ia], v1 = f.v[s.ie], dp = Math.max(4, ...[v0, v1].map(v => (String(v).split('.')[1] || '').length));
    return `${L[0]}: ${num(v0, dp)} (${iso(f.d[s.ia])}) → ${num(v1, dp)} (${iso(f.d[s.ie])})\n${L[1]} = ${num(v1, dp)} ÷ ${num(v0, dp)} − 1 = ${pct(s.ret, 2)}`;
  } finally { REAL = R; }
}
const rtAttr = t => t ? ` title="${hEsc(t)}"` : '';

/* ---------- bendra laikotarpių logika (rezultatų ir apžvalgos puslapiai) ---------- */
const PRESET_IDS = ['1d', '1w', '1m', '3m', '6m', 'ytd', 'Q', '1y', 'Y', '3y', '5y', '10y', 'max'];   // Q ir Y – išskleidžiami sąrašai (ketvirtis „q:2026-3“, metai „y:2025“)
const isCalPeriod = id => /^q:\d{4}-[1-4]$/.test(id) || /^y:\d{4}$/.test(id);
const periodLabel = id => { let m; if ((m = /^q:(\d{4})-([1-4])$/.exec(id))) return `Q${m[2]} ${m[1]}`; if ((m = /^y:(\d{4})$/.exec(id))) return m[1]; return T().periods[id]; };
const maxAnchorOf = funds => {                  // „Visa istorija“: nuo ankstyviausio fondo; pradėję ≤31 d. vėliau laikomi pradėjusiais kartu
  const st = funds.map(f => f.d[0]).sort((x, y) => x - y);
  return Math.max(...st.filter(d => d - st[0] <= 31));
};
function presetRangeF(per, end, funds, maxA) {
  if (per === 'max') return { anchor: maxA, end };
  let m;
  if ((m = /^q:(\d{4})-([1-4])$/.exec(per))) { const y = +m[1], q = +m[2]; return { anchor: Math.round(Date.UTC(y, (q - 1) * 3, 0) / DAY), end: Math.min(end, Math.round(Date.UTC(y, q * 3, 0) / DAY)) }; }
  if ((m = /^y:(\d{4})$/.exec(per))) { const y = +m[1]; return { anchor: Math.round(Date.UTC(y - 1, 11, 31) / DAY), end: Math.min(end, Math.round(Date.UTC(y, 11, 31) / DAY)) }; }
  return { anchor: anchorFor(per, end, funds), end };
}
function calOptions(latest, earliest) {          // tik pilni ketvirčiai / metai, kurių pabaiga yra duomenų ribose
  const y1 = new Date(latest * DAY).getUTCFullYear(), y0 = new Date(earliest * DAY).getUTCFullYear(), qs = [], ys = [];
  for (let y = y1; y >= y0; y--) {
    for (let q = 4; q >= 1; q--) { const e = Math.round(Date.UTC(y, q * 3, 0) / DAY), st = Math.round(Date.UTC(y, (q - 1) * 3, 0) / DAY); if (e <= latest && st >= earliest) qs.push(`q:${y}-${q}`); }
    const e = Math.round(Date.UTC(y, 11, 31) / DAY), st = Math.round(Date.UTC(y - 1, 11, 31) / DAY); if (e <= latest && st >= earliest) ys.push(`y:${y}`);
  }
  return { q: qs, y: ys };
}
/* Eilutės grafikui: kiekvienam fondui nuo x0. Fondai, kurie pradėjo vėliau nei x0, grafike nerodomi
   (netikros pradžios vertės nekuriame) – jų sąrašas grąžinamas series.hidden, kad būtų galima paminėti po grafiku. */
function buildSeries(fs, x0, x1) {
  const series = fs.map(f => { const s = seriesOf(f, x0, x1); return s && s.points.length > 1 ? { provider: f.provider, points: s.points } : null; }).filter(Boolean);
  series.hidden = fs.filter(f => f.d[0] > x0 && f.d[0] < x1).map(f => ({ provider: f.provider, start: f.d[0] }));
  return series;
}
/* Grafikas „susispaudžia“ užvedus pelę, kad dešinėje tilptų fondų pavadinimai su galutinėmis reikšmėmis.
   paint(mr) – perpiešia grafiką su nurodyta dešine paraštė. */
function hoverCompress(el, paint) {
  return { mr: undefined };      // savininkas 2026-11-24: galutinės reikšmės matomos visada – paraštė užrašams nuolatinė (nebesusispaudžia)
  const st = { mr: 16, anim: 0 };
  const go = target => {
    cancelAnimationFrame(st.anim);
    const step = () => { st.mr += (target - st.mr) * 0.35; if (Math.abs(target - st.mr) < 1) st.mr = target; paint(st.mr); if (st.mr !== target) st.anim = requestAnimationFrame(step); };
    st.anim = requestAnimationFrame(step);
  };
  if (!matchMedia('(hover: none)').matches) {
    el.addEventListener('mouseenter', () => { if ((el.clientWidth || 0) > 560) go(150); });
    el.addEventListener('mouseleave', () => go(16));
  }
  return st;
}
addStrings({
  qPlace: 'Quarter', yPlace: 'Year',
  notShown: l => `Not shown on the chart (started later than the period start): ${l}. Pick a shorter period to see them.`,
}, {
  qPlace: 'Ketvirtis', yPlace: 'Metai',
  notShown: l => `Grafike nerodoma (pradėjo vėliau nei laikotarpio pradžia): ${l}. Pasirinkite trumpesnį laikotarpį, kad juos matytumėte.`,
});

/* ---------- Kilimas ir kritimas (run-up / drawdown): rezultatų ir III pakopos puslapiai ----------
   Stulpeliai: kiekvieno laikotarpio (mėnesio, ketvirčio ar metų) didžiausias kilimas nuo žemiausio taško (+)
   ir didžiausias kritimas nuo aukščiausio taško (−) to laikotarpio viduje; lyginami tos pačios grupės fondai.
   Linija: sukaupta grąža nuo pradžios ir kritimas nuo iki tol aukščiausios vertės. */
addStrings({
  rdMode: 'View', rdBars: 'Columns', rdLine: 'Line', rdGran: { m: 'Months', q: 'Quarters', y: 'Years' },
  rdStart: 'From', rdIncep: 'Fund inception', rdDate: 'Chosen date', rdFund: 'Fund', rdAllDd: 'All funds – drawdown only',
  rdUp: 'Max run-up', rdDn: 'Max drawdown', rdCum: 'Cumulative return', rdDdLine: 'Drawdown from peak',
  rdQ: (y, q) => `Q${q} ${y}`,
  rdCapBars: g => `${g}. For every period: the full-colour column = the largest rise of the unit value from its lowest point within that period (run-up); the pale column below zero = the deepest point the unit value reached within that period below its highest value so far since the start (drawdown – the same dips as on the line view). The first period of a fund can be partial. Click a fund to hide or show it; hover for the figures.`,
  rdCapLine: (g, f) => `${g} · ${f}. Cumulative return = change of the unit value since the start; drawdown = how far the unit value is below its highest value so far (0 % = at a new high).`,
  rdCapAll: g => `${g}. Each line = how far the fund’s unit value is below its highest value so far (0 % = at a new high). Click a fund to hide or show it.`,
}, {
  rdMode: 'Rodinys', rdBars: 'Stulpeliai', rdLine: 'Linija', rdGran: { m: 'Mėnesiai', q: 'Ketvirčiai', y: 'Metai' },
  rdStart: 'Nuo', rdIncep: 'Fondo įsteigimo', rdDate: 'Pasirinktos datos', rdFund: 'Fondas', rdAllDd: 'Visi fondai – tik kritimas',
  rdUp: 'Didžiausias kilimas', rdDn: 'Didžiausias kritimas', rdCum: 'Sukaupta grąža', rdDdLine: 'Kritimas nuo viršūnės',
  rdQ: (y, q) => `${y} K${q}`,
  rdCapBars: g => `${g}. Kiekvienam laikotarpiui: ryškus stulpelis – didžiausias vieneto vertės kilimas nuo žemiausio taško to laikotarpio viduje; blyškus stulpelis žemiau nulio – giliausias taškas per tą laikotarpį žemiau iki tol (nuo pradžios) aukščiausios vertės (kritimas – tos pačios duobės kaip linijos rodinyje). Pirmasis fondo laikotarpis gali būti nepilnas. Paspaudus fondą jis paslepiamas arba parodomas; užvedus pelę matyti skaičiai.`,
  rdCapLine: (g, f) => `${g} · ${f}. Sukaupta grąža – vieneto vertės pokytis nuo pradžios; kritimas – kiek vieneto vertė yra žemiau iki tol aukščiausios vertės (0 % = nauja viršūnė).`,
  rdCapAll: g => `${g}. Kiekviena linija – kiek fondo vieneto vertė yra žemiau iki tol aukščiausios vertės (0 % = nauja viršūnė). Paspaudus fondą jis paslepiamas arba parodomas.`,
});
const rdBucket = (day, gran) => { const t = new Date(day * DAY), y = t.getUTCFullYear(), m = t.getUTCMonth(); return gran === 'y' ? y : gran === 'q' ? y * 4 + Math.floor(m / 3) : y * 12 + m; };
const rdBucketLabel = (k, gran) => gran === 'y' ? String(k) : gran === 'q' ? T().rdQ(Math.floor(k / 4), k % 4 + 1) : `${Math.floor(k / 12)}-${String(k % 12 + 1).padStart(2, '0')}`;
function rdBase(f, start) { return !start || start <= f.d[0] ? 0 : lastOnOrBefore(f, start); }   // pradžios vertės indeksas
function rdBars(f, start, gran) {           // Map laikotarpis -> { up, dn } procentais (kaip savininko Excel)
  // up – didžiausias kilimas nuo žemiausios vertės to laikotarpio viduje; dn – giliausias taškas žemiau iki tol aukščiausios vertės (nuo pradžios)
  const out = new Map(), ib = rdBase(f, start); let k = null, lo, up, dn, peak = f.v[ib];
  const flush = () => { if (k !== null) out.set(k, { up: up * 100, dn: dn * 100 }); };
  for (let i = ib + 1; i < f.d.length; i++) {
    const key = rdBucket(f.d[i], gran), v = f.v[i];
    if (key !== k) { flush(); k = key; lo = v; up = dn = 0; }
    lo = Math.min(lo, v); up = Math.max(up, v / lo - 1);
    peak = Math.max(peak, v); dn = Math.min(dn, v / peak - 1);
  }
  flush(); return out;
}
function rdLines(f, start) {                // sukaupta grąža ir kritimas nuo viršūnės
  const ib = rdBase(f, start), base = f.v[ib], cum = [[f.d[ib], 0]], dd = [[f.d[ib], 0]]; let peak = base;
  for (let i = ib + 1; i < f.d.length; i++) { const v = f.v[i]; peak = Math.max(peak, v); cum.push([f.d[i], (v / base - 1) * 100]); dd.push([f.d[i], (v / peak - 1) * 100]); }
  return { cum, dd };
}
/* root – tuščias elementas; groups – [{ id, label, funds }]; key – būsenos raktas naršyklėje */
function runupDrawdown(root, groups, key, defGroup) {
  const SK = 'rdd_' + key; let st = { group: defGroup, mode: 'bar', gran: 'y', start: '', fund: null, off: [] };
  try { Object.assign(st, JSON.parse(localStorage.getItem(SK)) || {}); } catch (e) {}
  const save = () => { try { localStorage.setItem(SK, JSON.stringify(st)); } catch (e) {} };
  const ctl = { render };
  function render() {
    const g = groups.find(x => x.id === st.group) || groups.find(x => x.id === defGroup) || groups[0]; st.group = g.id;
    const funds = g.funds, ids = funds.map(f => f.provider);
    if (st.fund !== 'all' && !ids.includes(st.fund)) st.fund = ids.find(id => /SEB/.test(labelOf(id))) || ids[0];
    const off = new Set(st.off.filter(id => ids.includes(id))), on = funds.filter(f => !off.has(f.provider));
    const first = Math.min(...funds.map(f => f.d[0])), last = Math.max(...funds.map(f => f.d[f.d.length - 1]));
    const startDay = st.start ? Math.max(first, Math.min(dayOf(st.start), last - 1)) : 0;
    const seg = (name, items, cur) => `<div class="seg" role="group" data-k="${name}">${items.map(([v, l]) => `<button type="button" data-v="${v}" aria-pressed="${v === cur}">${l}</button>`).join('')}</div>`;
    const bars = st.mode === 'bar', single = !bars && st.fund !== 'all';
    root.innerHTML = `<div class="tools rdtools">
        <select data-k="group">${groups.map(x => `<option value="${x.id}"${x.id === g.id ? ' selected' : ''}>${x.label}</option>`).join('')}</select>
        ${seg('mode', [['bar', T().rdBars], ['line', T().rdLine]], st.mode)}
        ${bars ? seg('gran', [['m', T().rdGran.m], ['q', T().rdGran.q], ['y', T().rdGran.y]], st.gran) : `<label class="field"><span>${T().rdFund}</span><select data-k="fund"><option value="all">${T().rdAllDd}</option>${funds.map(f => `<option value="${f.provider}"${f.provider === st.fund ? ' selected' : ''}>${labelOf(f.provider)}</option>`).join('')}</select></label>`}
        <label class="field"><span>${T().rdStart}</span><select data-k="start"><option value="">${T().rdIncep}</option><option value="d"${st.start ? ' selected' : ''}>${T().rdDate}</option></select></label>
        ${st.start ? `<input type="date" data-k="date" value="${iso(startDay)}" min="${iso(first)}" max="${iso(last)}">` : ''}
      </div>
      ${single ? '' : `<div class="chips rdchips">${funds.map(f => `<button type="button" class="chip" data-id="${f.provider}" aria-pressed="${!off.has(f.provider)}"><i style="background:${colorOf(f.provider)}"></i>${labelOf(f.provider)}</button>`).join('')}</div>`}
      <div class="cap rdcap"></div><div class="chart rdchart"></div>`;
    const q = s => root.querySelector(s), set = (k, v) => { st[k] = v; save(); render(); };
    q('[data-k=group]').onchange = e => set('group', e.target.value);
    root.querySelectorAll('.seg button').forEach(b => b.onclick = () => set(b.parentNode.dataset.k, b.dataset.v));
    if (q('[data-k=fund]')) q('[data-k=fund]').onchange = e => set('fund', e.target.value);
    q('[data-k=start]').onchange = e => set('start', e.target.value ? iso(Math.max(first, shiftMonths(last, 60))) : '');
    if (q('[data-k=date]')) q('[data-k=date]').onchange = e => { if (e.target.value) set('start', e.target.value); };
    root.querySelectorAll('.rdchips .chip').forEach(b => b.onclick = () => {
      const id = b.dataset.id, s = new Set(st.off); if (s.has(id)) s.delete(id); else if (on.length > 1) s.add(id); set('off', [...s]);
    });
    const el = q('.rdchart'), cap = q('.rdcap');
    ctl.paint = () => {
      if (bars) { cap.textContent = T().rdCapBars(g.label); rdDrawBars(el, on, startDay, st.gran); return; }
      if (single) {
        const f = funds.find(x => x.provider === st.fund), L = rdLines(f, startDay);
        cap.textContent = T().rdCapLine(g.label, labelOf(f.provider));
        drawLineChart(el, [{ provider: 'cum', color: colorOf(f.provider), label: T().rdCum, points: L.cum }, { provider: 'dd', color: 'var(--dneg)', label: T().rdDdLine, points: L.dd }],
          L.cum[0][0], L.cum[L.cum.length - 1][0], { mr: el.clientWidth > 560 ? 190 : 16, fmt: v => pct(v, 2) });
      } else {
        const ser = on.map(f => ({ provider: f.provider, points: rdLines(f, startDay).dd }));
        cap.textContent = T().rdCapAll(g.label);
        drawLineChart(el, ser, Math.min(...ser.map(s => s.points[0][0])), Math.max(...ser.map(s => s.points[s.points.length - 1][0])), { mr: el.clientWidth > 560 ? 150 : 16, fmt: v => pct(v, 2) });
      }
    };
    ctl.paint();
  }
  render();
  return ctl;
}
function rdDrawBars(el, funds, start, gran) {
  el.innerHTML = '';
  const data = funds.map(f => ({ f, m: rdBars(f, start, gran) })), keys = [...new Set(data.flatMap(x => [...x.m.keys()]))].sort((a, b) => a - b);
  if (!keys.length) { el.innerHTML = `<p class="na">${T().noData}</p>`; return; }
  let lo = 0, hi = 0; data.forEach(x => x.m.forEach(v => { lo = Math.min(lo, v.dn); hi = Math.max(hi, v.up); }));
  const ticks = niceTicks(lo, hi); lo = Math.min(lo, ticks[0]); hi = Math.max(hi, ticks[ticks.length - 1]);
  const W = el.clientWidth || 800, H = Math.max(280, Math.min(420, Math.round(W * 0.42))), m = { l: 46, r: 10, t: 10, b: 28 };
  const gw = (W - m.l - m.r) / keys.length, n = data.length, bw = Math.max(1, Math.min(26, gw * 0.84 / n)), X = i => m.l + i * gw + (gw - bw * n) / 2;
  if (bw >= 22) { m.b = 42; m.t = 16; }   // vieta reikšmėms virš ir po stulpeliais
  const Y = v => m.t + (hi - v) / (hi - lo) * (H - m.t - m.b);
  const lblEvery = Math.max(1, Math.ceil(keys.length / Math.max(1, Math.floor((W - m.l - m.r) / (gran === 'y' ? 40 : gran === 'q' ? 64 : 58)))));
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${T().rdUp} / ${T().rdDn}">`
    + ticks.map(t => `<line x1="${m.l}" x2="${W - m.r}" y1="${Y(t)}" y2="${Y(t)}" stroke="${t === 0 ? 'var(--axis)' : 'var(--grid)'}"/><text x="${m.l - 8}" y="${Y(t) + 4}" text-anchor="end" font-size="11" fill="var(--text-3)">${num(t, t % 1 ? 1 : 0)}${pctSfx()}</text>`).join('')
    + keys.map((k, i) => i % lblEvery ? '' : `<text x="${m.l + (i + 0.5) * gw}" y="${H - 8}" text-anchor="middle" font-size="11" fill="var(--text-3)">${rdBucketLabel(k, gran)}</text>`).join('')
    + `<rect class="rdhl" x="0" y="${m.t}" width="${gw}" height="${H - m.t - m.b}" fill="var(--hover)" visibility="hidden"/>`;
  keys.forEach((k, i) => data.forEach((x, j) => {
    const v = x.m.get(k); if (!v) return; const bx = (X(i) + j * bw).toFixed(1), w = Math.max(0.6, bw - (bw > 4 ? 1 : 0)).toFixed(1), c = colorOf(x.f.provider);
    svg += `<rect x="${bx}" y="${Y(v.up).toFixed(1)}" width="${w}" height="${Math.max(0, Y(0) - Y(v.up)).toFixed(1)}" fill="${c}"/>`
      + `<rect x="${bx}" y="${Y(0).toFixed(1)}" width="${w}" height="${Math.max(0, Y(v.dn) - Y(0)).toFixed(1)}" fill="${c}" fill-opacity="0.38"/>`
      + (bw >= 22 ? `<text x="${(+bx + bw / 2).toFixed(1)}" y="${(Y(v.up) - 3).toFixed(1)}" text-anchor="middle" font-size="8.5" fill="var(--text-2)">${num(v.up, 2)}</text>`   // reikšmės prie stulpelių (auditas #31)
        + (v.dn < 0 ? `<text x="${(+bx + bw / 2).toFixed(1)}" y="${(Y(v.dn) + 11).toFixed(1)}" text-anchor="middle" font-size="8.5" fill="var(--text-3)">${num(v.dn, 2)}</text>` : '') : '');
  }));
  el.innerHTML = svg + '</svg>';
  const tip = document.createElement('div'); tip.className = 'tip'; tip.style.display = 'none'; el.appendChild(tip);
  const hl = el.querySelector('.rdhl'), s = el.querySelector('svg');
  s.onmousemove = e => {
    const r = s.getBoundingClientRect(), px = (e.clientX - r.left) * (W / r.width), i = Math.floor((px - m.l) / gw);
    if (i < 0 || i >= keys.length) { tip.style.display = 'none'; hl.setAttribute('visibility', 'hidden'); return; }
    const rows = data.map(x => ({ f: x.f, v: x.m.get(keys[i]) })).filter(x => x.v);
    tip.innerHTML = `<b>${rdBucketLabel(keys[i], gran)}</b><div><span></span><span>▲ ${T().rdUp} · ▼ ${T().rdDn}</span></div>` + rows.map(x => `<div><span><span class="sw" style="background:${colorOf(x.f.provider)}"></span>${labelOf(x.f.provider)}</span><span>▲ ${pctPlain(x.v.up, 1)} · ▼ ${pctPlain(x.v.dn, 1)}</span></div>`).join('');
    hl.setAttribute('x', m.l + i * gw); hl.setAttribute('visibility', 'visible'); tip.style.display = 'block';
    const cx = m.l + (i + 0.5) * gw, w = tip.offsetWidth; tip.style.left = (cx + gw / 2 + 8 + w > W ? Math.max(0, cx - gw / 2 - 8 - w) : cx + gw / 2 + 8) + 'px'; tip.style.top = m.t + 'px';
  };
  s.onmouseleave = () => { tip.style.display = 'none'; hl.setAttribute('visibility', 'hidden'); };
}

/* ---------- Neapdorotų duomenų atsisiuntimas (antraštės „Įrankiai“ › „Duomenys“, visuose puslapiuose) ----------
   Savininkas 2026-10-19: „žali duomenys“ kitiems darbams – pasirenkamas duomenų tipas ir laikotarpis arba viskas vienu failu.
   Kiekviename faile – lapas „Šaltiniai“ (iš kur kiekvienas duomuo, nuoroda, kaip dažnai atnaujinama).
   Duomenų failai įkeliami atskirai ir vykdomi atskiroje funkcijoje, kad nesusimaišytų su puslapio kintamaisiais. */
addStrings({
  dlBtn: 'Data', dlWhat: 'What to download', dlPillar: 'Pillar', dlMgr: 'Manager', dlFund: 'Fund', dlAll: 'All', dlFrom: 'From', dlTo: 'To', dlPerAll: 'empty = whole history',
  dlGo: 'Download (.xlsx)', dlBusy: 'Preparing…', dlFail: 'Could not prepare the file (no internet?).',
  dlSets: { all: 'Everything in one file', nav2: 'Unit values – Pillar II funds (daily)', nav3: 'Unit values – Pillar III funds (daily)', aum: 'Net assets and unit values (daily, II and III)',
    lb: 'Bank of Lithuania quarterly results: participants, assets, returns', pay: 'Pension reform payouts', macro: 'Inflation, wages, pensions, minimum wage, state incentive, contribution rates',
    estr: '€STR interest rate (monthly)', fee: 'Management fees', pf: 'Portfolios with instrument details' },
  dlNote: { all: 'All data sets on separate sheets (portfolios – the latest quarter in the period; full portfolios can be downloaded separately).',
    nav2: 'Two sheets: “Table” – one column per fund; “List” – one row per fund and day. As published by the managers.', nav3: 'Two sheets: “Table” – one column per fund; “List” – one row per fund and day. As published by the managers.',
    aum: 'One row per fund and day: unit value and net assets (€). Before daily data – Bank of Lithuania quarter-end figures.',
    lb: 'Each fund at each quarter end since 2015: participants, net assets, returns, benchmark, risk; Bank of Lithuania group averages; pillar and manager totals.',
    pay: 'Payouts under the 2026 pension reform by manager and fund, as estimated from daily net assets (see Assets page methodology).',
    macro: 'Separate sheets: CPI (monthly), average wage, average old-age pension, minimum wage, state incentive, contribution rates.',
    estr: 'Monthly average of the euro short-term rate (ECB).', fee: 'Current annual management fee of each fund, %.',
    pf: 'One row per position per quarter end (Bank of Lithuania reports), with asset class, region, SFDR, TER, and for bonds – maturity, coupon, yield and duration. Blank = not known.' },
  dlSrcH: ['Data set', 'Sheet', 'What it contains', 'Source', 'Link', 'Updated', 'Notes'], dlSrcT: 'Sources of the data in this file', dlMade: 'File created', dlPer: 'Period', dlSite: 'Site',
  dlDisc: 'For information only, not investment advice. Data are collected automatically from public sources; please cite the original source.',
  dlCols: { q: 'Quarter end', mgr: 'Manager', pl: 'Pillar', code: 'Fund code', fund: 'Fund', grp: 'Group', pos: 'Position', isin: 'ISIN', issuer: 'Issuer / company', type: 'Type', alt: 'Alternative kind', cty: 'Country', cur: 'Currency', units: 'Units / nominal', val: 'Value, €', w: 'Weight, %', ac: 'Asset class', reg: 'Region', em: 'Emerging markets', ap: 'Approach', sfdr: 'SFDR', ter: 'TER, %', hdg: 'Currency hedged', th: 'Theme', src: 'Source', mat: 'Maturity', cpn: 'Coupon, %', frn: 'Floating rate', ytm: 'Yield to maturity, %', md: 'Modified duration', yrs: 'Years to maturity', date: 'Date', unit: 'Unit value', nav: 'Net assets, €', navm: 'Net assets, € m', part: 'Participants', nf: 'Funds', lbg: 'Bank of Lithuania group', ytd: 'Return since year start, %', r1: 'Return 1 year, %', r3: 'Return 3 years (annual), %', r5: 'Return 5 years (annual), %', gcf: 'Return since start (annual), %', bmytd: 'Benchmark since year start, %', bm1: 'Benchmark 1 year, %', std3: 'Std. deviation 3 years, %', risky: 'Risky assets, %', rq: 'Quarter return, % (computed)', file: 'Bank of Lithuania file', month: 'Month', year: 'Year', cpi: 'CPI (2025 = 100)', gross: 'Gross, €', net: 'Net, €', pens: 'Average old-age pension, €', imax: 'Incentive, €/month (participant pays 3 %)', imin: 'Incentive, €/month (gradual rate)', from: 'From', sodra: 'Sodra, % of wage', state: 'State, % of average wage', pp: 'Participant, % of wage', ppg: 'Participant (gradual), %', estr: '€STR, %', fee: 'Management fee, %/year', qa: 'Application quarter', pdate: 'Payout dates', paid: 'Paid out, € m', base: 'Assets before payout, € m', share: 'Share of assets, %', est: 'Estimated from quarter data' },
  dlSheets: { tab: 'Table', list: 'List', lbf: 'LB funds', lba: 'LB averages', lbt: 'LB totals', cpi: 'CPI', wage: 'Average wage', pens: 'Average pension', mw: 'Minimum wage', inc: 'State incentive', rate: 'Contribution rates' },
  dlTypes: { e: 'Shares', b: 'Bonds', f: 'Funds & ETFs', c: 'Cash & deposits', d: 'Derivatives' }, dlYes: 'yes', dlNo: 'no', dlCat: { bond: 'Bond', mixed: 'Mixed', equity: 'Equity' },
}, {
  dlBtn: 'Duomenys', dlWhat: 'Ką atsisiųsti', dlPillar: 'Pakopa', dlMgr: 'Valdytojas', dlFund: 'Fondas', dlAll: 'Visi', dlFrom: 'Nuo', dlTo: 'Iki', dlPerAll: 'tuščia = visa istorija',
  dlGo: 'Atsisiųsti (.xlsx)', dlBusy: 'Ruošiama…', dlFail: 'Nepavyko paruošti failo (nėra interneto?).',
  dlSets: { all: 'Visi duomenys viename faile', nav2: 'Vieneto vertės – II pakopos fondai (kasdien)', nav3: 'Vieneto vertės – III pakopos fondai (kasdien)', aum: 'Grynieji aktyvai ir vieneto vertės (kasdien, II ir III)',
    lb: 'LB ketvirčių rezultatai: dalyviai, turtas, grąžos', pay: 'Pensijų reformos išmokos', macro: 'Infliacija, darbo užmokestis, pensijos, MMA, valstybės paskata, įmokų tarifai',
    estr: '€STR palūkanų norma (mėnesio)', fee: 'Valdymo mokesčiai', pf: 'Portfeliai su priemonių informacija' },
  dlNote: { all: 'Visi duomenų rinkiniai atskiruose lapuose (portfeliai – paskutinis laikotarpio ketvirtis; visus portfelius galima atsisiųsti atskirai).',
    nav2: 'Du lapai: „Lentelė“ – kiekvienas fondas atskirame stulpelyje; „Sąrašas“ – po eilutę kiekvienam fondui ir dienai. Kaip skelbia valdytojai.', nav3: 'Du lapai: „Lentelė“ – kiekvienas fondas atskirame stulpelyje; „Sąrašas“ – po eilutę kiekvienam fondui ir dienai. Kaip skelbia valdytojai.',
    aum: 'Po eilutę kiekvienam fondui ir dienai: vieneto vertė ir grynieji aktyvai (€). Kol nebuvo kasdienių duomenų – LB ketvirčio pabaigos sumos.',
    lb: 'Kiekvienas fondas kiekvieno ketvirčio pabaigoje nuo 2015 m.: dalyviai, grynieji aktyvai, grąžos, lyginamasis indeksas, rizika; LB grupių vidurkiai; pakopų ir valdytojų sumos.',
    pay: '2026 m. pensijų reformos išmokos pagal valdytoją ir fondą, įvertintos iš kasdienių grynųjų aktyvų (žr. puslapio „Turtas“ metodiką).',
    macro: 'Atskiri lapai: VKI (mėnesio), vidutinis darbo užmokestis, vidutinė senatvės pensija, MMA, valstybės paskata, įmokų tarifai.',
    estr: 'Euro trumpalaikės palūkanų normos (€STR) mėnesio vidurkis (ECB).', fee: 'Kiekvieno fondo dabartinis metinis valdymo mokestis, %.',
    pf: 'Po eilutę kiekvienai pozicijai kiekvieno ketvirčio pabaigoje (LB ataskaitos) su turto klase, regionu, SFDR, TER, o obligacijoms – išpirkimo data, kuponu, pajamingumu ir trukme. Tuščia = nežinoma.' },
  dlSrcH: ['Duomenų rinkinys', 'Lapas', 'Ką rodo', 'Šaltinis', 'Nuoroda', 'Atnaujinama', 'Pastabos'], dlSrcT: 'Šio failo duomenų šaltiniai', dlMade: 'Failas sukurtas', dlPer: 'Laikotarpis', dlSite: 'Svetainė',
  dlDisc: 'Informacinė medžiaga, ne investavimo rekomendacija. Duomenys renkami automatiškai iš viešų šaltinių; cituojant nurodykite pirminį šaltinį.',
  dlCols: { q: 'Ketvirčio pabaiga', mgr: 'Valdytojas', pl: 'Pakopa', code: 'Fondo kodas', fund: 'Fondas', grp: 'Grupė', pos: 'Pozicija', isin: 'ISIN', issuer: 'Emitentas / bendrovė', type: 'Tipas', alt: 'Alternatyvios rūšis', cty: 'Šalis', cur: 'Valiuta', units: 'Vienetai / nominalas', val: 'Vertė, €', w: 'Svoris, %', ac: 'Turto klasė', reg: 'Regionas', em: 'Besivystančios rinkos', ap: 'Valdymo būdas', sfdr: 'SFDR', ter: 'TER, %', hdg: 'Valiutos apsauga', th: 'Tema', src: 'Šaltinis', mat: 'Išpirkimo data', cpn: 'Kuponas, %', frn: 'Kintama palūkanų norma', ytm: 'Pajamingumas iki išpirkimo, %', md: 'Modifikuota trukmė', yrs: 'Metai iki išpirkimo', date: 'Data', unit: 'Vieneto vertė', nav: 'Grynieji aktyvai, €', navm: 'Grynieji aktyvai, mln. €', part: 'Dalyviai', nf: 'Fondų', lbg: 'LB grupė', ytd: 'Grąža nuo metų pradžios, %', r1: 'Grąža per 1 m., %', r3: 'Grąža per 3 m. (metinė), %', r5: 'Grąža per 5 m. (metinė), %', gcf: 'Grąža nuo veiklos pradžios (metinė), %', bmytd: 'Lyginamasis indeksas nuo metų pradžios, %', bm1: 'Lyginamasis indeksas per 1 m., %', std3: 'Standartinis nuokrypis 3 m., %', risky: 'Rizikingas turtas, %', rq: 'Ketvirčio grąža, % (apskaičiuota)', file: 'LB failas', month: 'Mėnuo', year: 'Metai', cpi: 'VKI (2025 = 100)', gross: 'Bruto, €', net: 'Neto, €', pens: 'Vidutinė senatvės pensija, €', imax: 'Paskata, €/mėn. (dalyvis moka 3 %)', imin: 'Paskata, €/mėn. (laipsniškas tarifas)', from: 'Nuo', sodra: 'Sodra, % nuo atlyginimo', state: 'Valstybė, % nuo VDU', pp: 'Dalyvis, % nuo atlyginimo', ppg: 'Dalyvis (laipsniškas), %', estr: '€STR, %', fee: 'Valdymo mokestis, %/metus', qa: 'Prašymų ketvirtis', pdate: 'Išmokėjimo dienos', paid: 'Išmokėta, mln. €', base: 'Turtas prieš išmoką, mln. €', share: 'Dalis turto, %', est: 'Įvertinta iš ketvirčio duomenų' },
  dlSheets: { tab: 'Lentelė', list: 'Sąrašas', lbf: 'LB fondai', lba: 'LB vidurkiai', lbt: 'LB sumos', cpi: 'VKI', wage: 'Darbo užmokestis', pens: 'Vidutinė pensija', mw: 'MMA', inc: 'Valstybės paskata', rate: 'Įmokų tarifai' },
  dlTypes: { e: 'Akcijos', b: 'Obligacijos', f: 'Fondai ir ETF', c: 'Pinigai ir indėliai', d: 'Išvestinės' }, dlYes: 'taip', dlNo: 'ne', dlCat: { bond: 'Obligacijų', mixed: 'Mišrus', equity: 'Akcijų' },
});
const DL_SETS = ['all', 'nav2', 'nav3', 'aum', 'lb', 'pay', 'macro', 'estr', 'fee', 'pf'];
const DL = { what: 'all', pl: '', mgr: '', fund: '', from: '', to: '', cache: {} };
try { const s = JSON.parse(localStorage.getItem('dlState') || '{}'); if (DL_SETS.includes(s.what)) DL.what = s.what; if (s.from) DL.from = s.from; if (s.to) DL.to = s.to; } catch (e) {}
function dlLoad(file, name) {             // grąžina failo kintamąjį (DATA, PF, AUM …), neliečiant puslapio kintamųjų
  if (!DL.cache[file]) DL.cache[file] = fetch(file, { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error(file); return r.text(); }).then(t => new Function(t + `;return ${name};`)());
  return DL.cache[file];
}
/* Fondų turto duomenys (data_aum.js, ~1 MB) – vienas bendras įkėlimas visiems Pradžios / Rinkos faktų blokams (anksčiau kiekvienas
   kraudavo atskirai, todėl tas pats failas atsisiųsdavo 2 kartus). Jei puslapis failą jau turi (aum.html, manager.html) – naudojamas jis. */
function aumLoad() {
  if (typeof AUM !== 'undefined') return Promise.resolve(AUM);
  return dlLoad('data_aum.js', 'AUM').then(a => { if (typeof AUM === 'undefined') window.AUM = a; return a; });
}
const LB_URL = 'https://www.lb.lt/lt/pf-veiklos-rodikliai';
const dlIn = s => (!DL.from || s >= DL.from) && (!DL.to || s <= DL.to);          // ISO data / mėnuo / metai laikotarpyje
const dlInY = y => (!DL.from || String(y) >= DL.from.slice(0, 4)) && (!DL.to || String(y) <= DL.to.slice(0, 4));
const dlD = s => s ? { v: dayOf(s.length === 7 ? s + '-01' : s) + 25569, z: s.length === 7 ? 'yyyy-mm' : 'yyyy-mm-dd' } : null;
const dlH = (hdr, rows) => [hdr.map(h => ({ v: h, s: 'hdr' })), ...rows];
const dlSheet = (name, hdr, rows, w) => ({ name, rows: dlH(hdr, rows), o: { cols: w || hdr.map(h => Math.min(44, Math.max(10, String(h).length + 2))), freeze: { r: 1 }, filter: rows.length ? `A1:${XL.col(hdr.length - 1)}${rows.length + 1}` : null } });
const dlDays = f => f.d || (() => { const d = [f.d0]; f.dd.forEach(x => d.push(d[d.length - 1] + x)); return d; })();
const dlFresh = () => typeof FRESH !== 'undefined' ? FRESH : { urls: {}, providers: [] };
const dlLink = u => u ? { v: u, l: u, s: 'link' } : '';

/* kiekvienas rinkinys grąžina { sheets: [...], src: [[rinkinys, lapas, ką rodo, šaltinis, nuoroda, atnaujinama, pastabos], …] } */
const DLB = {
  async nav2() { return dlNavSet(false); },
  async nav3() { return dlNavSet(true); },
  async aum() {
    const A = await dlLoad('data_aum.js', 'AUM'), c = T().dlCols, L = lang === 'lt', rows = [];
    A.funds.forEach(f => (f.d || []).forEach((d, i) => { const s = iso(d); if (dlIn(s)) rows.push([dlD(s), f.pl, labelOfMgr(f.p), f.g === 'turto' ? (L ? 'turto išsaugojimo' : 'asset preservation') : T().dlCat[f.g] || f.g, f.n, f.code || '', f.u ? f.u[i] : null, f.a && f.a[i] != null ? Math.round(f.a[i] * 1e6) : null]); }));
    rows.sort((a, b) => a[0].v - b[0].v);
    const sh = L ? 'Turtas kasdien' : 'Daily assets';
    return { sheets: [dlSheet(sh, [c.date, c.pl, c.mgr, c.grp, c.fund, c.code, c.unit, c.nav], rows, [11, 7, 11, 18, 46, 12, 12, 16])],
      src: [[T().dlSets.aum, sh, T().dlNote.aum, L ? 'Valdytojų svetainės (kasdien); LB ketvirčio portfelių ataskaitos' : 'Managers’ websites (daily); Bank of Lithuania quarterly portfolio reports', dlLink(dlFresh().urls.pf || LB_URL), L ? 'Darbo dienomis' : 'Business days', '']] };
  },
  async lb() {
    const M = typeof MKT !== 'undefined' ? MKT : await dlLoad('data_mkt.js', 'MKT'), t = T(), c = t.dlCols, L = lang === 'lt', K = Object.fromEntries(M.cols.row.map((k, i) => [k, i])), KA = Object.fromEntries(M.cols.avg.map((k, i) => [k, i]));
    const fr = [], av = [], tot = [];
    ['II', 'III'].forEach(pl => {
      const P = M[pl];
      P.rows.forEach(r => { const d = P.dates[r[0]], f = P.funds[r[1]]; if (!dlIn(d)) return;
        fr.push([dlD(d), pl, f[0], f[1], P.groups[f[2]][1], r[K.part], r[K.nav], ...['ret_ytd', 'ret_1y', 'ret_3y', 'ret_5y', 'ret_gcf', 'bm_ytd', 'bm_1y', 'std_3y', 'risky', 'ret_q'].map(k => r[K[k]])]); });
      P.avgs.forEach(a => { const d = P.dates[a[0]]; if (!dlIn(d)) return;
        av.push([dlD(d), pl, a[1] < 0 ? (L ? 'Visi fondai' : 'All funds') : P.groups[a[1]][1], ...['ret_ytd', 'ret_1y', 'ret_3y', 'ret_5y', 'ret_gcf', 'bm_ytd', 'bm_1y'].map(k => a[KA[k]])]); });
      P.dates.forEach((d, di) => { if (!dlIn(d)) return; const by = {};
        P.rows.forEach(r => { if (r[0] !== di) return; const m = P.funds[r[1]][0]; [m, ''].forEach(k => { const x = by[k] || (by[k] = [0, 0, 0]); x[0] += r[K.part] || 0; x[1] += r[K.nav] || 0; x[2]++; }); });
        Object.keys(by).sort().forEach(m => tot.push([dlD(d), pl, m || (L ? 'Visa pakopa' : 'Whole pillar'), by[m][0], +by[m][1].toFixed(3), by[m][2]])); });
    });
    const S = t.dlSheets;
    return { sheets: [dlSheet(S.lbt, [c.q, c.pl, c.mgr, c.part, c.navm, c.nf], tot, [12, 7, 14, 12, 14, 7]),
      dlSheet(S.lbf, [c.q, c.pl, c.mgr, c.fund, c.lbg, c.part, c.navm, c.ytd, c.r1, c.r3, c.r5, c.gcf, c.bmytd, c.bm1, c.std3, c.risky, c.rq], fr, [12, 7, 11, 46, 40, 11, 12, 11, 11, 11, 11, 11, 11, 11, 11, 11, 12]),
      dlSheet(S.lba, [c.q, c.pl, c.lbg, c.ytd, c.r1, c.r3, c.r5, c.gcf, c.bmytd, c.bm1], av, [12, 7, 50, 11, 11, 11, 11, 11, 11, 11])],
      src: [[t.dlSets.lb, `${S.lbt}, ${S.lbf}, ${S.lba}`, t.dlNote.lb, L ? 'Lietuvos bankas, II ir III pakopos pensijų fondų veiklos rezultatai (ketvirčio failai)' : 'Bank of Lithuania, pillar II and III pension fund results (quarterly files)', dlLink(LB_URL), L ? 'Kas ketvirtį' : 'Quarterly',
        L ? 'Pirmtakai priskirti dabartiniam valdytojui (Aviva → Allianz, DNB → Luminor, Finasta / MP Pension Funds Baltic / INVL / SB Asset Management → Artea, Danske Capital → Swedbank). II pakopos 2015-06-30 failo LB nepaskelbė. III pakopos dalyvių suma – per fondus. Ketvirčio grąža apskaičiuota iš LB grąžų nuo metų pradžios.'
          : 'Predecessors are counted with today’s manager. The pillar II file for 2015-06-30 was not published. Pillar III participants are summed over funds. Quarter return computed from Bank of Lithuania year-to-date returns.']] };
  },
  async pay() {
    const A = await dlLoad('data_aum.js', 'AUM'), c = T().dlCols, L = lang === 'lt', rows = [];
    A.payouts.forEach(p => { if (!dlIn(p.dates[0] || '')) return; Object.entries(p.funds || {}).forEach(([n, v]) => rows.push([typeof appQ === 'function' ? appQ(p.q) : p.q, labelOfMgr(p.p), n, (p.dates || []).join(', '), v[0], v[1], v[1] ? +(v[0] / v[1] * 100).toFixed(3) : null, p.est ? T().dlYes : T().dlNo])); });
    const sh = L ? 'Reformos išmokos' : 'Reform payouts';
    return { sheets: [dlSheet(sh, [c.qa, c.mgr, c.fund, c.pdate, c.paid, c.base, c.share, c.est], rows, [12, 11, 46, 24, 13, 16, 12, 12])],
      src: [[T().dlSets.pay, sh, T().dlNote.pay, L ? 'Apskaičiuota iš valdytojų skelbiamų kasdienių grynųjų aktyvų ir vieneto verčių' : 'Computed from managers’ daily net assets and unit values', '', L ? 'Kas ketvirtį' : 'Quarterly', L ? 'Išmoka = turto pokytis, kurio nepaaiškina vieneto vertės pokytis.' : 'Payout = change in assets not explained by the unit value change.']] };
  },
  async macro() {
    const J = await dlLoad('data_journey.js', 'JDATA'), t = T(), c = t.dlCols, S = t.dlSheets, L = lang === 'lt';
    const src = k => (J.fresh || []).find(x => x.key === k) || {}, yrs = o => Object.keys(o || {}).filter(dlInY).sort();
    const sh = [dlSheet(S.cpi, [c.month, c.cpi], Object.keys(J.cpi || {}).filter(dlIn).sort().map(m => [dlD(m), J.cpi[m]]), [10, 16]),
      dlSheet(S.wage, [c.year, c.gross, c.net], yrs(J.wages).map(y => [+y, ...J.wages[y]]), [8, 12, 12]),
      dlSheet(S.pens, [c.year, c.pens], yrs(J.pensions).map(y => [+y, J.pensions[y]]), [8, 26]),
      dlSheet(S.mw, [c.year, c.gross, c.net], yrs(J.minWage).map(y => [+y, ...J.minWage[y]]), [8, 12, 12]),
      dlSheet(S.inc, [c.year, c.imax, c.imin], yrs(J.incentive).map(y => [+y, ...J.incentive[y]]), [8, 30, 30]),
      dlSheet(S.rate, [c.from, c.sodra, c.state, c.pp, c.ppg], (J.rates || []).filter(r => !DL.to || r[0] <= DL.to).map(r => [dlD(r[0]), ...r.slice(1)]), [11, 18, 20, 20, 18])];
    const row = (k, sheet, what, note = '') => { const s = src(k); return [s[lang] || s.lt || k, sheet, what, s[lang] || s.lt || '', dlLink(s.url), s.auto ? (L ? 'Automatiškai' : 'Automatic') : (L ? 'Ranka, kartą per metus' : 'By hand, yearly'), note]; };
    const pq = J.pensionsQ && Object.entries(J.pensionsQ).map(([y, q]) => L ? `${y} m. – ${q} ketv. duomenys` : `${y} – Q${q} data`).join('; ');
    return { sheets: sh, src: [row('cpi', S.cpi, L ? 'Vartotojų kainų indeksas, mėnesio' : 'Consumer price index, monthly', L ? 'Valstybės duomenų agentūra' : 'State Data Agency'),
      row('wages', S.wage, L ? 'Vidutinis mėnesinis darbo užmokestis, metinis' : 'Average monthly wage, annual'), row('pensions', S.pens, L ? 'Vidutinė senatvės pensija' : 'Average old-age pension', pq || ''),
      row('min_wage', S.mw, L ? 'Minimali mėnesinė alga (neto – metų vidurkis)' : 'Minimum monthly wage (net – annual average)'), row('incentive', S.inc, L ? 'Valstybės paskata II pakopos dalyviui, € per mėnesį' : 'State incentive for a pillar II participant, € per month'),
      row('rates', S.rate, L ? 'II pakopos įmokų tarifai nuo datos' : 'Pillar II contribution rates from date')] };
  },
  async estr() {
    const D = await dlLoad('data.js', 'DATA'), c = T().dlCols, L = lang === 'lt', m = D.rfm, rows = [];
    if (m) { let [y, mo] = m.start.split('-').map(Number); m.v.forEach(v => { const k = `${y}-${String(mo).padStart(2, '0')}`; if (dlIn(k)) rows.push([dlD(k), v]); mo++; if (mo > 12) { mo = 1; y++; } }); }
    return { sheets: [dlSheet('€STR', [c.month, c.estr], rows, [10, 10])],
      src: [[T().dlSets.estr, '€STR', T().dlNote.estr, L ? 'Europos centrinis bankas' : 'European Central Bank', dlLink((m && m.source) || dlFresh().urls.estr), L ? 'Kasdien' : 'Daily', L ? 'Naudojama kaip nerizikinga palūkanų norma Sharpe rodikliui.' : 'Used as the risk-free rate for the Sharpe ratio.']] };
  },
  async fee() {
    const F = await dlLoad('data_fee.js', 'FEES'), c = T().dlCols, L = lang === 'lt', sh = L ? 'Mokesčiai' : 'Fees';
    const rows = Object.entries(F).filter(([k, v]) => typeof v === 'number').map(([k, v]) => { const [m, g] = k.split('|'); return [labelOfMgr(m), g === 'turto' ? (L ? 'turto išsaugojimo' : 'asset preservation') : g, v]; });
    return { sheets: [dlSheet(sh, [c.mgr, c.grp, c.fee], rows, [12, 20, 20])],
      src: [[T().dlSets.fee, sh, T().dlNote.fee, L ? 'Lietuvos bankas, pensijų fondų mokesčių failai; valdytojų taisyklės' : 'Bank of Lithuania pension fund fee files; fund rules', dlLink(dlFresh().urls.fee2 || LB_URL), L ? 'Pasikeitus mokesčiams' : 'When fees change', '']] };
  },
  async pf(only) { return dlPfSet(only); },
};
const labelOfMgr = id => ({ ALLIANZ: 'Allianz', ARTEA: 'Artea', GOINDEX: 'Goindex', LUMINOR: 'Luminor', SEB: 'SEB', SWEDBANK: 'Swedbank' })[id] || id;
async function dlNavSet(p3) {
  const D = await dlLoad(p3 ? 'data3.js' : 'data.js', 'DATA'), t = T(), c = t.dlCols, L = lang === 'lt', S = t.dlSheets, F = dlFresh();
  const label = id => (D.providers.find(p => p.id === id) || {}).label || labelOfMgr(id);
  const brand = b => b === 'SWEDBANK' ? 'Swedbank' : b === 'GOINDEX' ? 'Goindex' : b[0] + b.slice(1).toLowerCase().replace(/^eb$/, 'EB');
  const funds = D.groups.flatMap(g => g.funds.map(f => ({ g: p3 ? t.dlCat[g.id] || g.id : g.id, name: f.name, mgr: p3 ? brand(f.brand || f.provider) : label(f.provider), d: dlDays(f), v: f.v })));
  // Lentelėje – tik darbo dienos (Vytis 2026-11-25): kai kurie valdytojai (Artea, Luminor) skelbia ir savaitgalio vertes, todėl kitų fondų stulpeliuose atsirasdavo tuščių eilučių.
  // Savaitgalio vertės lieka sąraše (long). d – dienos nuo 1970-01-01 (ketvirtadienis), todėl (d + 3) % 7 ≥ 5 – šeštadienis ar sekmadienis.
  const wkd = d => (d + 3) % 7 < 5;
  const days = [...new Set(funds.flatMap(f => f.d))].filter(d => wkd(d) && dlIn(iso(d))).sort((a, b) => a - b), pos = new Map(days.map((d, i) => [d, i]));
  const grid = days.map(d => [dlD(iso(d)), ...funds.map(() => null)]), long = [];
  funds.forEach((f, j) => f.d.forEach((d, i) => { if (!dlIn(iso(d))) return; if (pos.has(d)) grid[pos.get(d)][j + 1] = f.v[i]; long.push([dlD(iso(d)), f.mgr, f.g, f.name, f.v[i]]); }));
  const pl = p3 ? 'III' : 'II', tab = `${S.tab} ${pl}`, list = `${S.list} ${pl}`;
  const src = [[t.dlSets[p3 ? 'nav3' : 'nav2'], `${tab}, ${list}`, t.dlNote.nav2, L ? 'Valdytojų svetainės ir duomenų sąsajos; ankstesnė istorija – valdytojų failai' : 'Managers’ websites and data interfaces; earlier history – managers’ files', dlLink(p3 ? F.urls.p3 : F.urls.nav), L ? 'Darbo dienomis' : 'Business days', L ? 'Vieneto vertės jau po valdymo mokesčio. Lentelėje – tik darbo dienos; savaitgalio vertės (kai kurie valdytojai jas skelbia) – sąraše.' : 'Unit values are already net of fees. The table shows business days only; weekend values (some managers publish them) are in the list.']];
  if (!p3) (F.providers || []).forEach(p => src.push(['', '', p.label, L ? `${p.label} – vieneto vertės` : `${p.label} – unit values`, dlLink(p.url), '', '']));
  return { sheets: [{ name: tab, rows: [[{ v: c.date, s: 'hdr' }, ...funds.map(f => ({ v: f.name, s: 'hdr' }))], ...grid], o: { cols: [11, ...funds.map(() => 14)], freeze: { r: 1, c: 1 } } },
    dlSheet(list, [c.date, c.mgr, c.grp, c.fund, c.unit], long, [11, 12, 12, 48, 12])], src };
}
async function dlPfSet(only) {
  const PF = await dlLoad('data_pf.js', 'PF'), t = T(), c = t.dlCols, L = lang === 'lt';
  const bm = {}; Object.entries(PF.bm || {}).forEach(([si, a]) => { const m = bm[si] = new Map(); for (let i = 0; i < a.length; i += 4) m.set(a[i], a.slice(i + 1, i + 4)); });
  const yn = x => x === true || x === 1 || x === '1' || x === 'yes' ? t.dlYes : x === false || x === 0 || x === '0' || x === 'no' ? t.dlNo : (x ?? '');
  let qs = PF.quarters.map((q, i) => i).filter(i => dlIn(PF.quarters[i]));
  if (only && qs.length) qs = [qs[qs.length - 1]];
  const qset = new Set(qs);
  const cols = ['q', 'mgr', 'pl', 'code', 'fund', 'grp', 'pos', 'isin', 'issuer', 'type', 'alt', 'cty', 'cur', 'units', 'val', 'w', 'ac', 'reg', 'em', 'ap', 'sfdr', 'ter', 'hdg', 'th', 'src', 'mat', 'cpn', 'frn', 'ytm', 'md', 'yrs'];
  const rows = [];
  PF.funds.filter(f => only || ((!DL.pl || f.pl === DL.pl) && (!DL.mgr || f.p === DL.mgr) && (!DL.fund || f.c === DL.fund))).forEach(f => {
    const tot = {}; for (let i = 0; i < f.r.length; i += 4) if (qset.has(f.r[i])) tot[f.r[i]] = (tot[f.r[i]] || 0) + f.r[i + 3];
    for (let i = 0; i < f.r.length; i += 4) {
      const qi = f.r[i]; if (!qset.has(qi)) continue;
      const si = f.r[i + 1], s = PF.secs[si], a = s[9] || [], b = s[10] || [], y = bm[si] && bm[si].get(qi);
      rows.push([dlD(PF.quarters[qi]), f.p, f.pl, f.c, f.full || f.n, f.g || '', s[8] || s[0], s[5] || '', s[8] ? s[0] : '', t.dlTypes[s[1]] || s[1], s[7] || '', s[2] || '', s[3] || '',
        f.r[i + 2], f.r[i + 3], tot[qi] ? +(f.r[i + 3] / tot[qi] * 100).toFixed(4) : null,
        a[0] || '', a[1] || '', yn(a[2]), a[3] || '', a[4] || '', a[5] ?? '', yn(a[6]), a[7] || '', a[8] || '',
        b[0] || '', b[1] ?? '', b.length ? yn(b[2]) : '', y ? y[0] : '', y && y[1] !== null ? y[1] : '', y ? y[2] : '']);
    }
  });
  const sh = L ? 'Portfeliai' : 'Portfolios', F = dlFresh();
  return { sheets: [dlSheet(sh, cols.map(k => c[k]), rows, cols.map(k => ({ fund: 40, pos: 40, issuer: 28, src: 30 }[k] || 12)))],
    src: [[t.dlSets.pf, sh, t.dlNote.pf, L ? 'Lietuvos bankas, ketvirtinės pensijų fondų investicijų ataskaitos' : 'Bank of Lithuania quarterly pension fund investment reports', dlLink(F.urls.pf || LB_URL), L ? 'Kas ketvirtį' : 'Quarterly', ''],
      ['', '', L ? 'Vertybinių popierių pavadinimai' : 'Security names', 'OpenFIGI', dlLink('https://www.openfigi.com/'), '', ''],
      ['', '', L ? 'Obligacijų sąlygos (kuponas, išpirkimas)' : 'Bond terms (coupon, maturity)', 'ESMA FIRDS', dlLink(F.urls.isin), '', ''],
      ['', '', L ? 'Fondų ir ETF savybės (TER, SFDR, regionas)' : 'Fund and ETF attributes (TER, SFDR, region)', L ? 'Fondų dokumentai, viešos ETF duomenų bazės' : 'Fund documents, public ETF databases', dlLink(F.urls.attrs), '', '']] };
}
async function dlBuild() {
  const t = T(), L = lang === 'lt', sets = DL.what === 'all' ? DL_SETS.filter(k => k !== 'all') : [DL.what], parts = [];
  for (const k of sets) { try { parts.push(await DLB[k](DL.what === 'all')); } catch (e) { console.warn('dl', k, e); } }
  if (!parts.length) throw new Error('empty');
  const site = location.href.split('#')[0].replace(/[^/]*$/, '');
  const per = DL.from || DL.to ? `${DL.from || '…'} – ${DL.to || '…'}` : (L ? 'visa istorija' : 'whole history');
  const src = [[{ v: t.dlSrcT, s: 'title' }], [{ v: t.dlMade, s: 'b' }, new Date().toLocaleString(T().locale)], [{ v: t.dlPer, s: 'b' }, per], [{ v: t.dlSite, s: 'b' }, { v: site, l: site, s: 'link' }],
    [{ v: L ? 'Metodika' : 'Methodology', s: 'b' }, { v: site + 'apie.html', l: site + 'apie.html', s: 'link' }], [], t.dlSrcH.map(h => ({ v: h, s: 'hdr' })),
    ...parts.flatMap(p => p.src), [], [{ v: t.dlDisc, s: 'note' }]];
  const wb = XL.book();
  XL.sheet(wb, L ? 'Šaltiniai' : 'Sources', src, { cols: [34, 26, 48, 48, 50, 18, 60], grid: false });
  parts.forEach(p => p.sheets.forEach(s => XL.sheet(wb, s.name.slice(0, 31), s.rows, s.o)));
  const name = { all: L ? 'Visi_duomenys' : 'All_data' }[DL.what] || (t.dlSets[DL.what] || DL.what).split(/[–(:]/)[0].trim().replace(/[^\p{L}\p{N}]+/gu, '_');
  await XL.save(wb, `${name}${DL.from || DL.to ? `_${DL.from || 'pradzia'}_${DL.to || 'dabar'}` : ''}_${iso(Math.floor(Date.now() / DAY))}.xlsx`);
}
async function dlRender() {
  const p = document.getElementById('dlPanel'), t = T();
  const opt = (v, l, cur) => `<option value="${v}"${v === cur ? ' selected' : ''}>${hEsc(l)}</option>`;
  let extra = '';
  if (DL.what === 'pf') {
    let pf = null; try { pf = await dlLoad('data_pf.js', 'PF'); } catch (e) { pf = null; }
    if (pf) {
      const fs = pf.funds.filter(f => (!DL.pl || f.pl === DL.pl) && (!DL.mgr || f.p === DL.mgr)); if (!fs.some(f => f.c === DL.fund)) DL.fund = '';
      const mgrs = [...new Set(pf.funds.map(f => f.p))].sort();
      extra = `<label class="field"><span>${t.dlPillar}</span><select data-k="pl">${opt('', t.dlAll, DL.pl)}${opt('II', 'II', DL.pl)}${opt('III', 'III', DL.pl)}</select></label>
        <label class="field"><span>${t.dlMgr}</span><select data-k="mgr">${opt('', t.dlAll, DL.mgr)}${mgrs.map(m => opt(m, m, DL.mgr)).join('')}</select></label>
        <label class="field"><span>${t.dlFund}</span><select data-k="fund">${opt('', t.dlAll, DL.fund)}${fs.map(f => opt(f.c, f.full || f.n, DL.fund)).join('')}</select></label>`;
    }
  }
  p.innerHTML = `<label class="field"><span>${t.dlWhat}</span><select data-k="what">${DL_SETS.map(k => opt(k, t.dlSets[k], DL.what)).join('')}</select></label>${extra}
    <label class="field"><span>${t.dlFrom}</span><input type="date" data-k="from" value="${DL.from}"></label><label class="field"><span>${t.dlTo}</span><input type="date" data-k="to" value="${DL.to}"></label>
    <p class="note">${t.dlPerAll}. ${t.dlNote[DL.what]}</p><button class="btn dlgo" type="button">${t.dlGo}</button>`;
  p.querySelectorAll('select, input').forEach(el => el.addEventListener('change', () => {
    DL[el.dataset.k] = el.value; try { localStorage.setItem('dlState', JSON.stringify({ what: DL.what, from: DL.from, to: DL.to })); } catch (e) {}
    dlRender();
  }));
  const go = p.querySelector('.dlgo');
  go.addEventListener('click', async () => {
    go.disabled = true; go.textContent = t.dlBusy;
    try { await dlBuild(); } catch (e) { console.error(e); alert(t.dlFail); }
    go.disabled = false; go.textContent = t.dlGo;
  });
}

/* ---------- KPI kortelės puslapio viršuje (auditas #50) ----------
   kpiRow([[pavadinimas, reikšmė, paaiškinimas?], …]) – kortelių eilutė iškart po navigacija (arba į esamą #kpis). */
addStrings({
  kpFunds: 'Funds', kpMgrs: 'Managers', kpAssets: 'Net assets', kpFrom: 'History from', kpLc: 'Life-cycle funds since', kpUntil: 'Data until', kpBn: 'bn €', kpMn: 'm €',
  kpII: 'II pillar', kpIII: 'III pillar', kpYtd: 'II pillar change this year', kpPay: y => `Reform payouts ${y}`, kpQ: 'Latest portfolio report', kpPos: 'Holdings in it', kpSecs: 'Different securities',
  kpLb: 'Bank of Lithuania results', kpMonth: 'Latest month end', kpYtdS: (v, p) => `${v} (${p})`,
}, {
  kpFunds: 'Fondų', kpMgrs: 'Valdytojų', kpAssets: 'Grynieji aktyvai', kpFrom: 'Istorija nuo', kpLc: 'Gyvenimo ciklo fondai nuo', kpUntil: 'Duomenys iki', kpBn: 'mlrd. €', kpMn: 'mln. €',
  kpII: 'II pakopa', kpIII: 'III pakopa', kpYtd: 'II pakopos pokytis šiais metais', kpPay: y => `Reformos išmokos ${y} m.`, kpQ: 'Naujausia portfelių ataskaita', kpPos: 'Pozicijų joje', kpSecs: 'Skirtingų vertybinių popierių',
  kpLb: 'LB rezultatų ataskaita', kpMonth: 'Paskutinė mėnesio pabaiga', kpYtdS: (v, p) => `${v} (${p})`,
});
const kpMoney = eur => eur >= 1e9 ? `${num(eur / 1e9, 2)} ${T().kpBn}` : `${num(eur / 1e6, 1)} ${T().kpMn}`;
function kpiRow(items) {
  let el = document.getElementById('kpis');
  if (!el) { el = document.createElement('div'); el.className = 'kpis'; el.id = 'kpis'; (document.getElementById('snav') || document.getElementById('top')).after(el); }
  el.className = 'kpis'; el.style.margin = ''; delete el.dataset.fold; if (el.previousElementSibling && el.previousElementSibling.classList.contains('ecfold')) el.previousElementSibling.hidden = true;
  el.innerHTML = items.filter(Boolean).map(([k, v, s]) => `<div class="kpi"><span>${k}</span><b>${v}</b>${s ? `<small>${s}</small>` : ''}</div>`).join('');
}
function kpiIII() {                      // III pakopa iš data3.js (Rezultatai › III pakopa)
  const fs = DATA.groups.flatMap(g => g.funds), last = Math.max(...fs.map(f => f.d[f.d.length - 1]));
  return [[T().kpFunds, fs.length], [lang === 'lt' ? 'Bendrovių' : 'Providers', new Set(DATA.providers.map(p => p.brand)).size], [T().kpFrom, iso(Math.min(...fs.map(f => f.d[0])))], [T().kpUntil, iso(last)]];
}
/* III pakopos spalvos: bendrovės prekės ženklo atspalviai, kiekvienam fondui savas (kaip p3.js) */
const P3BR = { ARTEA: [230, 55, 40], GOINDEX: [178, 80, 38], LUMINOR: [276, 52, 52], SEB: [104, 70, 34], SWEDBANK: [22, 100, 54], ALLIANZ: [205, 75, 50],
    LHV: [210, 10, 30], TULEVA: [190, 70, 40], CITADELE: [350, 65, 45], CBL: [350, 65, 45], INVL: [215, 70, 32], SIGNET: [40, 85, 42], INDEXO: [165, 55, 36], ABLV: [300, 40, 45], BLUEORANGE: [28, 85, 50] };
function brandCol(name) {                 // valdytojo prekės ženklo spalva pagal pavadinimą (LV/EE lentelės, plytelės, grafikai); nežinomas – null
  const k = String(name || '').toUpperCase().replace(/[^A-Z]/g, ''), b = Object.keys(P3BR).find(x => k.startsWith(x)); if (!b) return null;
  const [h, s, l] = P3BR[b], dk = isDarkUI(); return `hsl(${h} ${s}% ${Math.max(dk ? 48 : 22, Math.min(dk ? 82 : 74, l + (dk ? 18 : 0)))}%)`;
}
function p3Colors() {
  const BR = P3BR, SH = [0, 14, -10, 24, -18, 7], seen = {};
  const hue = b => { let x = 0; for (const ch of b || '') x = (x * 31 + ch.charCodeAt(0)) % 360; return [x, 55, 45]; };   // nežinomas valdytojas – pastovi spalva
  p3Colors.on = true; const dk = isDarkUI();   // tamsioje temoje – šviesesni atspalviai (tamsūs ženklai, pvz. LHV, INVL, ant tamsaus fono nesimato)
  DATA.providers.forEach((p, i) => { const [h, s, l] = BR[p.brand] || hue(p.brand); const k = seen[p.brand] = (seen[p.brand] ?? -1) + 1;
    const L = l + SH[k % SH.length] + (dk ? 18 : 0);
    document.documentElement.style.setProperty(`--s${i + 1}`, `hsl(${h} ${s}% ${Math.max(dk ? 48 : 22, Math.min(dk ? 82 : 74, L))}%)`); });
}
function kpiII() {                       // II pakopa iš data.js („Rezultatai“, „Apžvalga“)
  const fs = DATA.groups.flatMap(g => g.funds), last = Math.max(...fs.map(f => f.d[f.d.length - 1]));
  const live = fs.filter(f => f.assets && f.assetsDate >= last - 10);
  return [[T().kpFunds, fs.length], [T().kpMgrs, DATA.providers.length], [T().kpAssets, kpMoney(live.reduce((s, f) => s + f.assets, 0)), iso(Math.max(...live.map(f => f.assetsDate)))],
    [T().kpLc, lang === 'lt' ? '2019 m. sausio 1 d.' : '1 January 2019'], [T().kpUntil, iso(last)]];   // ankstesnės pavienės vertės – pertvarkymo dienos, ne fondų pradžia (savininkas 2026-10-14)
}

/* ---------- Telefone lentelė – kortelėmis (auditas #52) ----------
   cardify(lentelė): kiekvienam langeliui data-l = jo stulpelio antraštė (ir su kelių eilučių antraštėmis);
   iki 600 px pločio eilutės rodomos kaip kortelės „antraštė: reikšmė“ (CSS table.cardable). */
function cardify(tbl) {
  if (!tbl || !tbl.tHead) return;
  const grid = [];
  [...tbl.tHead.rows].forEach((tr, r) => {
    grid[r] = grid[r] || []; let c = 0;
    [...tr.cells].forEach(th => {
      while (grid[r][c] !== undefined) c++;
      for (let i = 0; i < th.rowSpan; i++) for (let j = 0; j < th.colSpan; j++) { grid[r + i] = grid[r + i] || []; grid[r + i][c + j] = th.textContent.trim(); }
      c += th.colSpan;
    });
  });
  const n = Math.max(0, ...grid.map(r => r.length)), lab = [];
  for (let c = 0; c < n; c++) { const parts = []; grid.forEach(r => { const x = r[c]; if (x && !parts.includes(x)) parts.push(x); }); lab[c] = parts.join(' · '); }
  [...tbl.tBodies].forEach(tb => [...tb.rows].forEach(tr => { let c = 0; [...tr.cells].forEach(td => { if (td.colSpan === 1 && lab[c]) td.dataset.l = lab[c]; c += td.colSpan; }); }));
  tbl.classList.add('cardable');
}

/* ---------- Grafiko kopijavimas ir PNG (auditas #67) ----------
   Prie kiekvieno grafiko (.chart, .riskmap su SVG) – du mygtukai: „Kopijuoti vaizdą“ ir „PNG“. Vaizde – pavadinimas, grafikas ir data. */
addStrings({ cpImg: 'Copy image', cpDone: 'Copied', cpFail: 'Copying is not allowed by this browser – the PNG was downloaded instead', pngImg: 'Download PNG' },
  { cpImg: 'Kopijuoti vaizdą', cpDone: 'Nukopijuota', cpFail: 'Ši naršyklė neleidžia kopijuoti – PNG atsisiųstas', pngImg: 'Atsisiųsti PNG' });
const SVG_PROPS = ['fill', 'fill-opacity', 'stroke', 'stroke-width', 'stroke-opacity', 'stroke-dasharray', 'stroke-linecap', 'stroke-linejoin', 'opacity', 'font-size', 'font-family', 'font-weight', 'text-anchor', 'dominant-baseline', 'visibility', 'display'];
function chartTitle(box) {                  // artimiausia antraštė prieš lentelę / grafiką (einant aukštyn per tėvinius elementus)
  const isH = p => p && (/^H[23]$/.test(p.tagName) || p.classList.contains('group-h')) && p.textContent.trim();
  let h = null;
  for (let n = box; n && n !== document.body && !h; n = n.parentElement) {
    for (let p = n.previousElementSibling; p && !h; p = p.previousElementSibling) {
      if (isH(p)) h = p; else if (p.querySelectorAll) { const hs = [...p.querySelectorAll('h2, h3, .group-h')].filter(isH); if (hs.length && (p.classList.contains('chd') || !p.querySelector('table, svg'))) h = hs[hs.length - 1]; }
    }
  }
  if (h) { h = h.cloneNode(true); h.querySelectorAll('button, select, .info, .ik, .gbadge').forEach(n => n.remove()); }
  return (h ? h.textContent : document.title).replace(/[ⓘ▾▴]/g, '').replace(/\s+/g, ' ').trim();
}
/* Grafiko paveikslėlis (savininkas 2026-11-24: „neaišku ir netinka į skaidrę“): skaidrei 16:9 (1280×720, 2×), pavadinime – kas rodoma
   (puslapio pasirinkimai: pakopa, valdytojas, grupė, vienetai) ir laikotarpis, legenda su paskutinėmis reikšmėmis, linijų galuose – reikšmės,
   apačioje – šaltinis ir duomenų data. Paaiškinimai, kaip naudotis puslapiu („spustelėkite…“), į paveikslėlį nekeliami.
   Linijinis grafikas (drawLineChart) perpiešiamas skaidrės dydžiu; kiti – kopijuojami kaip ekrane. */
function pngCtx(box) {
  if (box._pngCtx) return typeof box._pngCtx === 'function' ? box._pngCtx() : box._pngCtx;
  const card = box.closest('section, .card'), scope = [...document.querySelectorAll('.pick.sticky, .bar.sticky')].filter(x => !x.contains(box)).concat(card);   // puslapio pasirinkimas (valdytojas, fondas) – pirmas
  for (let p = card && card.previousElementSibling, i = 0; p && i < 3; p = p.previousElementSibling, i++) { if (p.matches('.bar, .pfbar, .pick, .ctrl')) scope.push(p); else if (p.matches('h2, h3')) break; }
  const out = [];
  scope.filter(Boolean).forEach(s => {
    s.querySelectorAll('select').forEach(x => { if (x.closest('.ctools, .ttools, .tip') || x.offsetParent === null) return; const o = x.options[x.selectedIndex]; const t = o && o.value !== '' ? o.textContent.replace(/[▾…]/g, '').trim() : ''; if (t) out.push(t); });
    s.querySelectorAll('.seg button[aria-pressed="true"]').forEach(b => { if (b.offsetParent !== null && !b.closest('.ctools, .ttools')) out.push(b.textContent.trim()); });
  });
  return [...new Set(out)].filter(Boolean).join(' · ');
}
const PNG_UI = /spustel|paspaud|užved|užvesk|dukart|pažymėk|click|hover|tap |double|klikšķ|noklikšķ|klõpsa|vii kursor/i;
function chartPng(box, o = {}) {
  return new Promise((ok, no) => {
    let svg = box.querySelector(':scope > svg') || box.querySelector('svg'); if (!svg) return no();
    const dl = box._dl, slide = o.slide && dl && !dl.opts.width && svg.isConnected, fixW = !slide && o.w && dl && !dl.opts.width && svg.isConnected;   // o.w – perpiešti nurodytu pločiu (laiško paveikslėliai)
    const cs0 = getComputedStyle(document.documentElement), v = k => cs0.getPropertyValue(k).trim(), esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
    let W = Math.ceil(svg.getBoundingClientRect().width), H = Math.ceil(svg.getBoundingClientRect().height);
    if (slide) W = 1248; if (fixW) { W = o.w; H = o.h || Math.round(W * 0.4); }
    const fs = slide ? { t: 22, c: 15, s: 13, l: 14, f: 12 } : { t: 16, c: 13, s: 12, l: 12, f: 11 };
    const cut = (s, px) => { const n = Math.floor(W / (px * 0.53)); return s.length > n ? s.slice(0, n - 1) + '…' : s; };
    const title = chartTitle(box);
    const per = dl && dl.x1 > dl.x0 ? `${iso(dl.x0)} – ${iso(dl.x1)}` : '';
    const pc = pngCtx(box), ctx = cut([pc, per].filter(Boolean).join(' · '), fs.c);
    let sub = pngSub(box).replace(/…$/, '').split(/(?<=[.!?])\s+(?=[A-ZĄČĘĖĮŠŲŪŽĀĒĪŌŪÕÄÖÜ])/).filter(x => !PNG_UI.test(x))[0] || ''; if (pc && pc.split(' · ').every(x => sub.includes(x))) sub = ''; sub = cut(sub, fs.s);   // tik pirmas sakinys (vienetai, laikotarpis) – ilgi metodikos paaiškinimai lieka svetainėje
    let y = 16 + fs.t, head = `<text x="16" y="${y}" font-size="${fs.t}" font-weight="700" fill="${v('--text')}">${esc(title)}</text>`;
    if (ctx) { y += fs.c + 8; head += `<text x="16" y="${y}" font-size="${fs.c}" font-weight="600" fill="${v('--text-2')}">${esc(ctx)}</text>`; }
    if (sub) { y += fs.s + 6; head += `<text x="16" y="${y}" font-size="${fs.s}" fill="${v('--text-2')}">${esc(sub)}</text>`; }
    const lg = box._legend || []; let lx = 16, ly = y + fs.l + 12;
    const colW = fixW && lg.length ? Math.max(...lg.map(x => 34 + (x.l + (x.v ? '  ' + x.v : '')).length * fs.l * 0.56)) : 0;   // laiško paveikslėliuose legenda lygiais stulpeliais
    lg.forEach(x => { const t = x.l + (x.v ? '  ' + x.v : ''), w = colW ? (colW * 2 <= W ? colW : W) : 34 + t.length * fs.l * 0.56; if (lx + w > W + 16 && lx > 16) { lx = 16; ly += fs.l + 8; }
      const col = x.c.startsWith('var(') ? cs0.getPropertyValue(x.c.slice(4, -1)).trim() : x.c;
      head += `<line x1="${lx}" x2="${lx + 18}" y1="${ly - fs.l * 0.33}" y2="${ly - fs.l * 0.33}" stroke="${col}" stroke-width="3"${x.d ? ` stroke-dasharray="${x.d}"` : ''}/><text x="${lx + 23}" y="${ly}" font-size="${fs.l}" fill="${v('--text-2')}">${esc(x.l)}${x.v ? `<tspan font-weight="700" fill="${v('--text')}">  ${esc(x.v)}</tspan>` : ''}</text>`;
      lx += w; });
    const top = (lg.length ? ly : y) + 14, bottom = slide ? 30 : 24;
    let tmp = null;
    if (slide || fixW) {                                 // perpiešti skaidrės (16:9) arba nurodytu dydžiu
      if (slide) H = Math.max(260, 720 - top - bottom);
      tmp = document.createElement('div'); tmp.className = box.className; tmp.style.cssText = `position:absolute;left:-20000px;top:0;width:${W}px` ; tmp.setAttribute('aria-hidden', 'true');
      (box.parentElement || document.body).append(tmp);
      drawLineChart(tmp, dl.series, dl.x0, dl.x1, Object.assign({}, dl.opts, { width: W, height: H, mr: undefined, onZoom: null, onPick: null }));
      svg = tmp.querySelector('svg') || svg;
    }
    const clone = svg.cloneNode(true), src = [svg, ...svg.querySelectorAll('*')], dst = [clone, ...clone.querySelectorAll('*')];
    src.forEach((el, i) => { const cs = getComputedStyle(el); dst[i].setAttribute('style', SVG_PROPS.map(p => `${p}:${cs.getPropertyValue(p)}`).join(';')); });
    if (tmp) tmp.remove();
    clone.setAttribute('x', 16); clone.setAttribute('y', top); clone.setAttribute('width', W); clone.setAttribute('height', H);
    const font = getComputedStyle(document.body).fontFamily.replace(/"/g, "'"), TH = slide ? 720 : H + top + bottom, TW = W + 32;
    const out = `<svg xmlns="http://www.w3.org/2000/svg" width="${TW}" height="${TH}" font-family="${font}"><rect width="100%" height="100%" fill="${v('--card') || '#fff'}"/>`
      + head + new XMLSerializer().serializeToString(clone)
      + `<text x="16" y="${TH - 10}" font-size="${fs.f}" fill="${v('--text-3')}">${esc(pngStamp(box))}</text></svg>`;
    const img = new Image();
    img.onload = () => { const c = document.createElement('canvas'); c.width = TW * 2; c.height = TH * 2; const x = c.getContext('2d'); x.scale(2, 2); x.drawImage(img, 0, 0); c.toBlob(b => b ? ok(b) : no(), 'image/png'); };
    img.onerror = no;
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(out);
  });
}
function savePng(blob, box) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = (chartTitle(box).replace(/[^\p{L}\p{N}]+/gu, '_').slice(0, 60) || 'grafikas') + '.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
function chartTools() {
  document.querySelectorAll('.chart, .riskmap, .mchart').forEach(box => {
    if (!box.querySelector('svg') || box.querySelector(':scope > .ctools') || (box._ctl && box._ctl.isConnected)) return;
    if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
    const t = document.createElement('div'); t.className = 'ctools'; box._ctl = t; t._tgt = box;
    const card = box.closest('section, .card'), ctbl = box._xl ? null : card && [...card.querySelectorAll('table')].find(x => x.rows.length > 1 || x.hidden);
    t.innerHTML = `<button type="button" class="btn ico" data-a="cp" title="${T().cpImg}" aria-label="${T().cpImg}">⧉</button><button type="button" class="btn ico" data-a="png" title="${T().pngImg}" aria-label="${T().pngImg}">⤓</button>`
      + (box._xl || ctbl ? `<button type="button" class="btn ico xl" data-a="xl" title="${T().tXl}" aria-label="${T().tXl}">Excel</button>` : '');
    t.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b) return; e.stopPropagation();
      try {
        if (b.dataset.a === 'xl') { b.disabled = true; try { if (box._xl) await box._xl(); else await tableBook(ctbl); } finally { b.disabled = false; } return; }
        const blob = await chartPng(box, { slide: true });
        if (b.dataset.a === 'png') return savePng(blob, box);
        try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]); b.textContent = '✓'; b.title = T().cpDone; setTimeout(() => { b.textContent = '⧉'; b.title = T().cpImg; }, 1500); }
        catch (err) { savePng(blob, box); alert(T().cpFail); }
      } catch (err) { /* grafiko nėra */ }
    });
    box.append(t);
  });
}
/* KPI plytelės (maketas, savininkas 2026-11-10: „ir faktų kortelėms, ir kitur“): ikona pagal pavadinimą, pokytis žalias/raudonas */
const KPI_ICO = [
  [/dalyv|particip|dalībniek|osalej|investuotoj|investor|liikm/i, '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 4.5a3 3 0 0 1 0 6M18 14c2 .7 3 2.8 3 6"/>'],
  [/prieaug|inflow|pieaug|juurdekasv/i, '<path d="M12 19V5M5 12l7-7 7 7"/>'],
  [/grąž|return|ienesīg|tootl/i, '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 6-6"/>'],
  [/turt|asset|aktīv|vara|aum/i, '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>'],
  [/mokest|fee|kaštai|komisij|tasu/i, '<path d="M19 5L5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>'],
  [/pozicij|position|vertybin|securit|popier|instrument/i, '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'],
  [/fond|fund|plān|plaan/i, '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>'],
  [/ataskait|report|pārskat|aruann|data|date|iki|nuo|since|until|istorij|history|mėnes|month|ketv|quarter/i, '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'],
];
function kpiDecor() {
  if (document.documentElement.dataset.design !== 'v2') return;
  document.querySelectorAll('.kpi').forEach(k => {
    if (k._kd || k.closest('.hkpi')) return; const lab = k.querySelector(':scope > span'); if (!lab || !lab.textContent.trim()) return; k._kd = true;
    const hit = KPI_ICO.find(([re]) => re.test(lab.textContent));
    if (hit) lab.insertAdjacentHTML('afterbegin', `<i class="kico" aria-hidden="true">${svgI(hit[1], 14)}</i>`);
    const lt = lab.textContent.trim(), fm = [...document.querySelectorAll('.fmini')].find(x => { const sp = x.querySelector('span'); return sp && sp.textContent.split(':')[0].trim() === lt; });   // tas pats rodiklis faktų kortelėje – jo kreivė
    if (fm && fm.querySelector('svg')) { const sv = fm.querySelector('svg').cloneNode(true); sv.classList.add('kspark'); k.append(sv); }
    const sm = k.querySelector(':scope > small');
    if (sm && !sm.querySelector('.kd')) sm.innerHTML = sm.innerHTML.replace(/^\s*([+−-]\s?[\d\s.,]+(?:&nbsp;)?(?:%|p\.\s?p\.|pp|mln\.|mlrd\.)?(?:\s?€)?)/, (m0, x) => `<span class="kd ${/^\s*[−-]/.test(x) ? 'neg' : 'pos'}">${x}</span>`);
  });
}
/* Vienoda kortelės antraštė (maketas, savininkas 2026-11-10 „3. Patinka“): ikona + mažas temos užrašas + pavadinimas + laikotarpio eilutė,
   o tos lentelės / grafiko įrankiai (⧉ ⊞ Excel) – toje pačioje eilutėje dešinėje. Pavadinimo tekstas nekeičiamas (PNG, Excel, paieška). */
const CH_CAT = [
  [/vieta|rank|reiting|lyder|leader|vieta|vietas|koht|edetabel/i, '<path d="M4 18h16M5 18l-1-9 5 4 3-7 3 7 5-4-1 9"/>', ['Reitingas', 'Ranking', 'Reitings', 'Edetabel']],
  [/rizik|risk|svyrav|volatil|kritim|drawdown|nuokryp/i, '<path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z"/>', ['Rizika', 'Risk', 'Risks', 'Risk']],
  [/rinkos dal|market share|tirgus daļ|turuosa/i, '<path d="M12 3a9 9 0 1 0 9 9h-9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>', ['Rinkos dalis', 'Market share', 'Tirgus daļa', 'Turuosa']],
  [/dalyv|particip|dalībniek|osalej|perėjim|switch/i, KPI_ICO[0][1], ['Dalyviai', 'Members', 'Dalībnieki', 'Osalejad']],
  [/mokest|fee|kaštai|komisij|tasu|išlaid|ter\b/i, KPI_ICO[4][1], ['Mokesčiai', 'Fees', 'Komisijas', 'Tasud']],
  [/portfel|pozicij|holding|sudėt|investicij|vertybin|obligacij|akcij|bond|equit|alternat/i, KPI_ICO[5][1], ['Portfelis', 'Portfolio', 'Portfelis', 'Portfell']],
  [/grąž|return|ienesīg|tootl|kilim|run-?up|sharpe/i, KPI_ICO[2][1], ['Grąža', 'Return', 'Ienesīgums', 'Tootlus']],
  [/turt|aktyv|asset|aktīv|vara|aum|įmok|contribut|sraut|flow/i, KPI_ICO[3][1], ['Turtas', 'Assets', 'Aktīvi', 'Varad']],
  [/palygin|compar|salīdz|võrdl|skirtum/i, '<path d="M12 3v18M5 21h14M6 8l-3 6a3 3 0 0 0 6 0zM18 8l-3 6a3 3 0 0 0 6 0zM4 7h16"/>', ['Palyginimas', 'Comparison', 'Salīdzinājums', 'Võrdlus']],
];
const CH_BETWEEN = '.cap, .meta, .note, .seg, .tools, .ovpick, .ctrl, .ldsel, p, label, select';
function cardHead() {
  if (document.documentElement.dataset.design !== 'v2') return;
  document.querySelectorAll('.chd > .ttools, .chd > .ctools').forEach(t => { if (t._tgt && !t._tgt.isConnected) t.remove(); });   // lentelė perpiešta – senus įrankius išmesti
  document.querySelectorAll('.ttools, .ctools').forEach(t => {
    if (t._ch || !t.isConnected || t.parentElement.closest('.chd')) return;
    const blk = t.classList.contains('ctools') ? t.parentElement : t;
    let ttl = null, n = blk.previousElementSibling;
    if (!n && t.classList.contains('ttools')) { const hp = blk.parentElement; if (hp && hp.children.length <= 2 && !hp.matches('section, .card')) n = hp.previousElementSibling; }   // įrankiai su lentele apgaubti (tinklelis)
    for (let i = 0; n && i < 4; i++, n = n.previousElementSibling) {
      if (n.matches('h2, h3, .group-h') && n.textContent.trim()) { ttl = n; break; }
      if (n.matches('.chd')) break;
      if (n.matches('.ldhd')) { t._ch = 1; n.append(t); return; }   // lyderių kortelė turi savo antraštę
      if (!n.matches(CH_BETWEEN) || n.querySelector('table, svg:not(.info svg)')) break;
    }
    if (!ttl) { t._ch = 1; if (t.classList.contains('ctools') && blk.matches('.chart, .mchart')) { blk.classList.add('ctop'); blk.prepend(t); } return; }   // be antraštės – įrankiai virš grafiko, ne ant jo (savininkas 2026-11-24)
    let hd = ttl.parentElement.matches('.chtx') ? ttl.parentElement.parentElement : null;
    if (hd) { const old = hd.querySelector(':scope > .ttools, :scope > .ctools'); if (old && old._tgt && old._tgt.isConnected) { t._ch = 1; return; } if (old) old.remove(); }   // vienas pavadinimas – vieni įrankiai
    else {
      hd = document.createElement('div'); hd.className = 'chd'; ttl.before(hd);
      const tx = document.createElement('div'); tx.className = 'chtx'; hd.append(tx);
      const tt = ttl.textContent, cat = ttl.dataset.noeb ? null : CH_CAT.find(([re]) => re.test(tt));   // data-noeb – pavadinimas yra grupė, ne tema
      const L = { lt: 0, en: 1, lv: 2, et: 3 }[typeof ulang === 'string' ? ulang : lang] ?? 1;
      hd.insertAdjacentHTML('afterbegin', `<i class="chico" aria-hidden="true">${svgI(cat ? cat[1] : '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>', 15)}</i>`);
      if (cat) tx.insertAdjacentHTML('afterbegin', `<span class="cheb">${cat[2][L]}</span>`);
      tx.append(ttl); const nx = hd.nextElementSibling;
      if (nx && nx.matches('.cap, .meta') && !nx.querySelector('table, svg, select, button')) tx.append(nx);
    }
    t._ch = 1; hd.append(t);
  });
}
/* Rikiuojamos rodiklių lentelės (maketas 7, savininkas 2026-11-10 „Ok“): paspaudus stulpelio antraštę `table.metrics` eilutės rikiuojamos
   (antrą kartą – atvirkščiai, trečią – pradinė tvarka). Indeksų ir suvestinės eilutės lieka apačioje; lentelės su keliomis grupėmis (gstart) nerikiuojamos.
   Pasirinkimas prisimenamas, kol puslapis atidarytas – perpiešus lentelę pritaikomas iš naujo. */
const TSORT = {};
const sortNum = td => { const x = (td ? td.textContent : '').replace(/[\s\u00a0\u202f%€]|p\.\s?p\.|pp/g, '').replace('−', '-').replace(',', '.'); const v = parseFloat(x); return isFinite(v) && /^[-+]?[\d.]/.test(x) ? v : null; };
function sortOk(t) { return t && t.tHead && t.tHead.rows.length === 1 && t.tBodies[0] && t.tBodies[0].rows.length > 2 && !t.querySelector('tr.gstart, [rowspan], thead [colspan]'); }
function sortApply(t) {
  const st = TSORT[t.id]; if (!st || !sortOk(t)) return; t._srt = st;
  const tb = t.tBodies[0], rows = [...tb.rows], fix = r => /\b(idxrow|tot|avg|sum|foot)\b/.test(r.className);
  rows.forEach((r, i) => { if (r._o == null) r._o = i; });
  const mv = rows.filter(r => !fix(r)), st0 = rows.filter(fix);
  mv.sort((a, b) => { if (!st.d) return a._o - b._o; const x = sortNum(a.cells[st.c]), y = sortNum(b.cells[st.c]);
    if (x == null && y == null) { const p = (a.cells[st.c] || {}).textContent || '', q = (b.cells[st.c] || {}).textContent || ''; return st.d * p.localeCompare(q, T().locale); }
    if (x == null) return 1; if (y == null) return -1; return st.d * (y - x); });
  [...mv, ...st0].forEach(r => tb.append(r));
  [...t.tHead.rows[0].cells].forEach((th, i) => { th.classList.toggle('srt', true); th.dataset.sd = i === st.c && st.d ? (st.d > 0 ? 'd' : 'a') : ''; });
}
document.addEventListener('click', e => {
  const th = e.target.closest && e.target.closest('table.metrics thead th'); if (!th || e.target.closest('button, select, a, input, .info, .ik')) return;
  const t = th.closest('table'); if (!t.id || !sortOk(t)) return;
  const c = th.cellIndex, o = TSORT[t.id]; TSORT[t.id] = { c, d: !o || o.c !== c ? 1 : o.d === 1 ? -1 : 0 };
  sortApply(t);
});
function sortScan() { document.querySelectorAll('table.metrics').forEach(t => { if (sortOk(t)) { const ths = t.tHead.rows[0].cells; if (!ths[0].classList.contains('srt')) [...ths].forEach(h => { h.classList.add('srt'); h.title = h.title || (lang === 'lt' ? 'Spustelėkite – rikiuoti' : 'Click to sort'); }); if (TSORT[t.id] && t._srt !== TSORT[t.id]) sortApply(t); } }); }
/* spalvoti ženkleliai (maketas 7): geriausias ketvirtis grupėje – žalias, silpniausias – raudonas; tik stulpeliai, kur „daugiau“ tikrai „geriau“ */
function pillQ(t, cols) {
  if (!t || !t.tBodies[0]) return; const blocks = []; let cur = [];
  [...t.tBodies[0].rows].forEach(r => { if (r.classList.contains('idxrow') || r.classList.contains('gsep')) return; if (r.classList.contains('gstart') && cur.length) { blocks.push(cur); cur = []; } cur.push(r); }); if (cur.length) blocks.push(cur);
  blocks.forEach(rs => cols.forEach(c => {
    const vs = rs.map(r => [r.cells[c], sortNum(r.cells[c])]).filter(x => x[1] != null); if (vs.length < 3) return;
    const k = Math.max(1, Math.round(vs.length / 4)), srt = vs.slice().sort((a, b) => b[1] - a[1]);
    const mark = (td, c) => { if (!td.querySelector(':scope > .pqv')) td.innerHTML = `<span class="pqv">${td.innerHTML}</span>`; td.classList.add('pq', c); };
    srt.slice(0, k).forEach(([td]) => mark(td, 'pq-g')); srt.slice(-k).forEach(([td]) => mark(td, 'pq-r'));
  }));
}
/* II | III jungiklis viršutinėje juostoje (maketas 8): rodomas tik puslapiuose, kurie turi kitos pakopos atitikmenį */
function plState() {
  const p = location.pathname.split('/').pop() || 'index.html', h = location.hash;
  let m;
  if ((m = /^(performance|baltic_(?:lv|ee|lt))(3?)\.html$/.exec(p))) return { cur: m[2] ? 'III' : 'II', go: x => { location.href = m[1] + (x === 'III' ? '3' : '') + '.html' + h; } };
  if (p === 'overview.html' || p === 'pillar3.html') return { cur: p === 'pillar3.html' ? 'III' : 'II', go: x => { location.href = (x === 'III' ? 'pillar3' : 'overview') + '.html' + h; } };
  if (p === 'baltic.html' && /[#&]c=(LV|EE)/.test(h)) return { cur: /pl=III/.test(h) ? 'III' : 'II', go: x => { location.hash = /pl=I+/.test(h) ? h.replace(/pl=I+/, 'pl=' + x) : h + '&pl=' + x; } };
  if (typeof MS !== 'undefined' && typeof mkRender === 'function' && MS.pl && document.querySelector('[data-tab="mg"]:not([hidden]), [data-tab="mk"]:not([hidden]), [data-tab="qf"]:not([hidden]), [data-tab="fd"]:not([hidden])'))
    return { cur: MS.pl, go: x => { MS.pl = x; if (typeof mkSave === 'function') mkSave(); mkRender(); } };
  return null;
}
function plSw() {
  const el = document.getElementById('plSw'); if (!el) return; const st = plState();
  if (!st) { el.hidden = true; return; } el.hidden = false;
  const L = { lt: 'pakopa', en: 'pillar', lv: 'līmenis', et: 'sammas' }[typeof ulang === 'string' ? ulang : 'lt'] || 'pillar';
  const html = ['II', 'III'].map(x => `<a href="#" data-pl="${x}" aria-pressed="${x === st.cur ? 'true' : 'false'}" title="${x} ${L}">${x}</a>`).join('');
  if (el.innerHTML !== html) el.innerHTML = html;
}
document.addEventListener('click', e => { const a = e.target.closest('#plSw a[data-pl]'); if (!a) return; e.preventDefault(); const st = plState(); if (st && a.dataset.pl !== st.cur) st.go(a.dataset.pl); setTimeout(plSw, 50); });
addEventListener('hashchange', () => setTimeout(plSw, 50));
if (typeof MutationObserver !== 'undefined') { let ctT; new MutationObserver(() => { clearTimeout(ctT); ctT = setTimeout(() => { chartTools(); kpiDecor(); cardHead(); sortScan(); plSw(); }, 200); }).observe(document.documentElement, { childList: true, subtree: true }); }

/* ---------- Žodynėlis (auditas #66) ----------
   Užvedus pelę (telefone – palietus) ant lentelės stulpelio ar KPI pavadinimo su terminu rodomas paaiškinimas.
   Elemento turinys nekeičiamas (tik title ir klasė), todėl nesugenda kortelės, Excel ir PNG. Visas sąrašas – puslapyje „Apie“ (#glossary). */
const GLOSS = [
  { id: 'ret', m: [/^grąža|grąža,|^return/i], lt: ['Grąža', 'Vieneto vertės pokytis per laikotarpį, %. Mokesčiai jau atskaityti. Jei nenurodyta „metinė“ – sukaupta per visą laikotarpį.'], en: ['Return', 'Change in unit value over the period, %. Fees are already deducted. Unless marked “annualised”, it is cumulative over the whole period.'] },
  { id: 'uv', m: [/vieneto vert|unit value/i], lt: ['Vieneto vertė', 'Vieno fondo vieneto kaina eurais. Valdytojas ją skaičiuoja kasdien: grynieji aktyvai ÷ vienetų skaičius.'], en: ['Unit value', 'Price of one fund unit in euros, calculated daily: net assets ÷ number of units.'] },
  { id: 'aum', m: [/grynieji aktyvai|^turtas|turtas,|net assets|^assets/i], lt: ['Grynieji aktyvai (AUM)', 'Visų fondo investicijų vertė atėmus įsipareigojimus – kiek dalyvių pinigų valdo fondas.'], en: ['Net assets (AUM)', 'Value of all the fund’s investments minus liabilities – how much of the members’ money the fund manages.'] },
  { id: 'pp', m: [/p\. ?p\.|, pp\b|\bpp$/i], lt: ['Procentinis punktas (p. p.)', 'Skirtumas tarp dviejų procentų: 12 % ir 10 % skiriasi 2 p. p. (o ne 20 %).'], en: ['Percentage point (pp)', 'Difference between two percentages: 12 % and 10 % differ by 2 pp (not 20 %).'] },
  { id: 'med', m: [/median/i], lt: ['Mediana', 'Vidurinė reikšmė surikiavus: pusė fondų geriau, pusė blogiau. Mažiau jautri vienam išskirtiniam fondui nei vidurkis.'], en: ['Median', 'The middle value when sorted: half of the funds did better, half worse. Less sensitive to one outlier than the average.'] },
  { id: 'vol', m: [/svyravim|standartinis nuokryp|volatil|std/i], lt: ['Svyravimas (standartinis nuokrypis)', 'Kiek vidutiniškai grąža nukrypsta nuo savo vidurkio, perskaičiuota metams. Didesnis – vertė šokinėja labiau, rizika didesnė.'], en: ['Volatility (standard deviation)', 'How far returns typically deviate from their average, annualised. Higher means bigger swings and more risk.'] },
  { id: 'dd', x: /\b1 d\.|1-day|one-day/i, m: [/kritim|drawdown|max fall/i], lt: ['Didžiausias kritimas', 'Didžiausias vieneto vertės sumažėjimas nuo ankstesnio piko iki dugno per laikotarpį, %.'], en: ['Maximum fall (drawdown)', 'The largest drop in unit value from a previous peak to the bottom within the period, %.'] },
  { id: 'runup', x: /\b1 d\.|1-day|one-day/i, m: [/kilim|run-?up/i], lt: ['Kilimas', 'Didžiausias vieneto vertės padidėjimas nuo žemiausio taško iki vėlesnio piko per laikotarpį, %.'], en: ['Run-up', 'The largest rise in unit value from a low to a later peak within the period, %.'] },
  { id: 'sharpe', m: [/sharp|šarp/i], lt: ['Sharpe koeficientas', '(Metinė grąža − vidutinė tų pačių dienų nerizikinga palūkanų norma €STR) ÷ svyravimas. Rodo, kiek grąžos gauta už prisiimtą riziką; didesnis – geriau.'], en: ['Sharpe ratio', '(Annualised return − average risk-free rate €STR over the same days) ÷ volatility. Return earned per unit of risk; higher is better.'] },
  { id: 'cagr', m: [/metinė grąža|annuali[sz]ed|cagr/i], lt: ['Metinė grąža', 'Vidutinė grąža per metus, jei ji būtų buvusi vienoda kasmet: (1 + grąža)^(1 ÷ metai) − 1.'], en: ['Annualised return', 'Average yearly return if it had been the same each year: (1 + return)^(1 ÷ years) − 1.'] },
  { id: 'ytd', m: [/nuo metų pradžios|^šie metai|ytd|this year/i], lt: ['Nuo metų pradžios (YTD)', 'Grąža nuo praėjusių metų gruodžio 31 d. iki naujausios dienos.'], en: ['Year to date (YTD)', 'Return from 31 December of last year to the latest day.'] },
  { id: 'lc', m: [/gyvenimo ciklo|life-cycle/i], lt: ['Gyvenimo ciklo fondas', 'II pakopos fondas pagal gimimo metų grupę: jauniems daugiau akcijų, artėjant pensijai rizika automatiškai mažinama. Lyginami tik tos pačios grupės fondai.'], en: ['Life-cycle fund', 'Pillar II fund for a birth-year group: more equities when young, risk reduced automatically towards retirement. Only funds of the same group are compared.'] },
  { id: 'tif', m: [/turto išsaugojimo|preservation/i], lt: ['Turto išsaugojimo fondas', 'II pakopos fondas pensijos amžių pasiekusiems: daugiausia obligacijos ir pinigai, maža rizika.'], en: ['Asset-preservation fund', 'Pillar II fund for those at pension age: mostly bonds and cash, low risk.'] },
  { id: 'ter', m: [/\bter\b/i], lt: ['TER (bendrasis išlaidų koeficientas)', 'Fondo, į kurį investuojama (pvz. ETF), metinės išlaidos, % – papildomai prie pensijų fondo valdymo mokesčio.'], en: ['TER (total expense ratio)', 'Annual costs of an underlying fund (e.g. an ETF), % – in addition to the pension fund’s own fee.'] },
  { id: 'fee', m: [/mokest|^fee|fee,/i], lt: ['Valdymo mokestis', 'Metinis mokestis valdytojui, % turto. Atskaitomas kasdien iš vieneto vertės, todėl grąžoje jau įvertintas.'], en: ['Management fee', 'Annual fee to the manager, % of assets. Deducted daily from the unit value, so already reflected in returns.'] },
  { id: 'etf', m: [/\betf\b/i], lt: ['ETF', 'Biržoje prekiaujamas fondas, dažniausiai indeksinis (atkartoja indeksą, pvz. MSCI World), su mažomis išlaidomis.'], en: ['ETF', 'Exchange-traded fund, usually an index fund (tracks an index such as MSCI World) with low costs.'] },
  { id: 'idx', m: [/indeksin|index fund|\bindex\b/i], lt: ['Indeksinis fondas', 'Fondas, kuris ne renkasi akcijas pats, o atkartoja rinkos indeksą. Aktyvus fondas bando indeksą aplenkti.'], en: ['Index fund', 'A fund that tracks a market index instead of picking securities. An active fund tries to beat the index.'] },
  { id: 'sfdr', m: [/sfdr/i], lt: ['SFDR straipsnis', 'ES tvarumo atskleidimo reglamentas: 6 str. – be tvarumo tikslų, 8 str. – skatina aplinkos ar socialines savybes, 9 str. – turi tvaraus investavimo tikslą.'], en: ['SFDR article', 'EU sustainability disclosure regulation: Article 6 – no sustainability goals, Article 8 – promotes environmental or social characteristics, Article 9 – has a sustainable investment objective.'] },
  { id: 'ytm', m: [/ytm|pajamingum|yield/i], lt: ['Pajamingumas iki išpirkimo (YTM)', 'Metinė grąža, kurią duotų obligacija, jei būtų laikoma iki išpirkimo ir emitentas sumokėtų viską laiku.'], en: ['Yield to maturity (YTM)', 'Annual return a bond would give if held to maturity and the issuer paid everything on time.'] },
  { id: 'dur', m: [/trukm|duration/i], lt: ['Modifikuota trukmė', 'Kiek % pasikeistų obligacijos kaina, palūkanoms pasikeitus 1 p. p. Didesnė trukmė – jautresnė palūkanoms.'], en: ['Modified duration', 'How much a bond’s price would change in % if interest rates moved by 1 pp. Longer duration means more rate sensitivity.'] },
  { id: 'alt', m: [/alternaty|alternative/i], lt: ['Alternatyvios investicijos', 'Privataus kapitalo, nekilnojamojo turto, infrastruktūros ir panašūs fondai – nekotiruojami biržoje, vertinami rečiau.'], en: ['Alternative investments', 'Private equity, real estate, infrastructure and similar funds – not exchange-listed, valued less often.'] },
  { id: 'risky', m: [/rizikingas turtas|risky assets/i], lt: ['Rizikingas turtas', 'Lietuvos banko skaičiuojama akcijų ir panašaus rizikingo turto dalis fondo portfelyje, %.'], en: ['Risky assets', 'Share of equities and similar risky assets in the fund’s portfolio as reported by the Bank of Lithuania, %.'] },
  { id: 'em', m: [/besivystanč|emerging/i], lt: ['Besivystančios rinkos (EM)', 'Kinija, Indija, Taivanas, Brazilija ir kt. – didesnio augimo, bet ir didesnės rizikos rinkos.'], en: ['Emerging markets (EM)', 'China, India, Taiwan, Brazil etc. – faster-growing but riskier markets.'] },
  { id: 'estr', m: [/€str|estr/i], lt: ['€STR', 'Europos centrinio banko skelbiama vienos nakties euro palūkanų norma – naudojama kaip nerizikinga grąža.'], en: ['€STR', 'The euro overnight interest rate published by the ECB – used as the risk-free return.'] },
  { id: 'real', m: [/reali grąža|infliacij|real return|inflation|vki|cpi/i], lt: ['Reali grąža, infliacija (VKI)', 'Reali grąža = grąža atėmus kainų augimą pagal Lietuvos vartotojų kainų indeksą (VKI).'], en: ['Real return, inflation (CPI)', 'Real return = return after price growth measured by the Lithuanian consumer price index (CPI).'] },
  { id: 'ann', m: [/anuitet|annuit/i], lt: ['Anuitetas', 'Sodros mokama periodinė išmoka iš II pakopos sukaupto turto iki gyvos galvos (standartinis, paveldimas arba atidėtasis).'], en: ['Annuity', 'Lifelong periodic payment by Sodra from the assets saved in pillar II (standard, inheritable or deferred).'] },
  { id: 'rr', m: [/pakeitimo norm|replacement/i], lt: ['Pakeitimo norma', 'Pensija ÷ paskutinis atlyginimas, % – kiek pajamų išlieka išėjus į pensiją.'], en: ['Replacement rate', 'Pension ÷ last wage, % – how much income remains after retiring.'] },
  { id: 'flow', m: [/srautas|įmokos ir perėjim|išmokos|contributions|payouts|flow/i], lt: ['Įmokos, perėjimai ir išmokos', 'Turto pokytis, kurio nepaaiškina grąža: naujos įmokos, perėjimai tarp fondų ir valdytojų, išmokos (2026 m. reformos išmokos – atskirai).'], en: ['Contributions, switches and payouts', 'Change in assets not explained by returns: new contributions, switches between funds and managers, payouts (2026 reform payouts shown separately).'] },
];
const glossText = g => (lang === 'lt' ? g.lt : g.en);
function glossScan() {
  document.querySelectorAll('th, .kpi > span, .bk > .l, .alloc > span:first-child').forEach(el => {
    const txt = el.textContent.trim();
    if (!txt || txt.length > 60 || (el.title && !el.classList.contains('glt'))) return;
    const g = GLOSS.find(x => !(x.x && x.x.test(txt)) && x.m.some(r => r.test(txt)));
    if (!g) { if (el.classList.contains('glt')) { el.classList.remove('glt'); el.removeAttribute('title'); } return; }
    const [h, d] = glossText(g); el.classList.add('glt'); el.title = `${h}: ${d}`;
  });
}
(() => {
  let tm; const run = () => { clearTimeout(tm); tm = setTimeout(glossScan, 150); };
  document.addEventListener('DOMContentLoaded', () => { glossScan(); new MutationObserver(run).observe(document.body, { childList: true, subtree: true }); });
  // telefone title nesimato – palietus terminą parodomas mažas langelis
  document.addEventListener('click', e => {
    const old = document.querySelector('.glpop'); if (old) old.remove();
    const el = e.target.closest && e.target.closest('.glt'); if (!el || !matchMedia('(hover: none)').matches) return;
    const p = document.createElement('div'); p.className = 'glpop'; p.textContent = el.title; document.body.append(p);
    const r = el.getBoundingClientRect(); p.style.top = `${scrollY + r.bottom + 6}px`; p.style.left = `${Math.max(8, Math.min(r.left, innerWidth - p.offsetWidth - 8))}px`;
  });
})();

/* ---------- Lentelių įrankiai (savininko užduotis 2026-10-16) ----------
   Prie kiekvienos lentelės: „Kopijuoti kaip paveikslėlį“ (Teams, el. laiškas), „Kopijuoti kaip lentelę“ (Excel, Teams – skaičiai)
   ir „Excel“ – failas su lapais Rezultatas (kaip ekrane), [Skaičiavimas, Duomenys – jei puslapis užregistravo XLB builderį]
   ir Metodika (iš kur duomenys, kaip skaičiuojama, žinomi apribojimai – tie patys tekstai kaip puslapyje „Apie“). */
addStrings({ tCpImg: 'Copy as image (Teams, e-mail)', tCpTbl: 'Copy as table (paste into Excel or Teams)', tXl: 'Excel with calculations and sources', tDone: 'Copied ✓', tFail: 'This browser does not allow copying – the file was downloaded instead' },
  { tCpImg: 'Kopijuoti kaip paveikslėlį (Teams, el. laiškas)', tCpTbl: 'Kopijuoti kaip lentelę (įklijuoti į Excel ar Teams)', tXl: 'Excel su skaičiavimais ir šaltiniais', tDone: 'Nukopijuota ✓', tFail: 'Ši naršyklė neleidžia kopijuoti – failas atsisiųstas' });
const XLB = new Map();                    // lentelės id → async () => ({ sheets: [{ name, rows, o }], meth: [[…]] }) – išsamūs skaičiavimai
function xlCellOf(text) {                 // ekrano tekstas → Excel reikšmė: „12,58 %“ → 0,1258 (formatas %), „2026-10-14“ → data
  const raw = String(text).replace(/[  ]/g, ' ').replace(/[ⓘ▾▴⚠✓]/g, '').trim();
  if (!raw || raw === '–' || raw === '-') return null;
  if (/^\d{4}-\d\d-\d\d$/.test(raw)) return { v: Math.round(Date.parse(raw) / 864e5) + 25569, z: 'yyyy-mm-dd' };
  const m = /^([−+-]?)([\d ,.]+?)\s?(%|p\. ?p\.|pp|€|EUR|mln\. €|mlrd\. €|tūkst\. €|mln\. EUR|€ ?\/ ?mėn\.|€ ?\/ ?month|m\.|d\.)?\*?$/.exec(raw);
  if (!m) return raw;
  let s = m[2].trim(); s = lang === 'en' ? s.replace(/,/g, '') : s.replace(/ /g, '').replace(',', '.');
  if (!/^\d+(\.\d+)?$/.test(s)) return raw;
  const neg = m[1] === '−' || m[1] === '-', n = Number(s) * (neg ? -1 : 1), dec = (s.split('.')[1] || '').length;
  if (m[3] === '%') return { v: n / 100, z: dec ? '0.' + '0'.repeat(dec) + '%' : '0%' };
  return { v: n, z: dec ? '0.' + '0'.repeat(dec) : '0' };
}
function tblCtx(tbl) {
  const card = tbl.closest('section, .card') || tbl.parentElement;
  const txt = sel => [...card.querySelectorAll(sel)].filter(n => !n.closest('table')).map(n => n.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean);
  const srcEl = tbl.closest('[data-src]') || card.querySelector('[data-src]');
  return { card, title: chartTitle(tbl), notes: [...txt('.concl'), ...txt('.meta, .sub, caption'), ...txt('p.note')].filter((x, i, a) => a.indexOf(x) === i),
    src: srcEl ? srcEl.dataset.src : '', srcLine: (txt('p.srcl')[0] || '').replace(/ · .*$/, '') };
}
function loadMeth() { return typeof DOC !== 'undefined' ? Promise.resolve() : new Promise(ok => { const s = document.createElement('script'); s.src = 'methodology.js?h=' + new Date().toISOString().slice(0, 13).replace(/\D/g, ''); s.onload = ok; s.onerror = ok; document.head.append(s); }); }
function tblRows(tbl) {                     // lentelė → eilutės (antraštės su colspan išskleidžiamos), be mygtukų ir ženkliukų
  const c = tbl.cloneNode(true); c.querySelectorAll('button, .info, .ik, .ttools, svg').forEach(n => n.remove());
  const out = [];
  [...c.rows].forEach(tr => {
    const head = tr.parentElement.tagName === 'THEAD' || [...tr.cells].every(x => x.tagName === 'TH') && tr.parentElement.tagName !== 'TBODY';
    const row = []; [...tr.cells].forEach(td => { const t = td.textContent.replace(/\s+/g, ' ').trim(); row.push({ t, th: td.tagName === 'TH' }); for (let i = 1; i < (td.colSpan || 1); i++) row.push({ t: '', th: true }); });
    out.push({ head, avg: tr.classList.contains('avg'), gap: tr.classList.contains('gap'), row });
  });
  return out.filter(r => !r.gap && r.row.some(x => x.t));
}
/* Lentelės / kortelės tikri šaltiniai ir datos (savininkas 2026-12-18: „Excel rašo 2026-12-16, bet duomenys ne tos dienos“):
   elementas ar jo protėvis su data-xlsrc (eilutės atskirtos \n) – Excel'yje vietoj bendros „Duomenys iki <paskutinė vieneto vertės diena>“. */
function xlSrcLines(el) { const n = el && el.closest && el.closest('[data-xlsrc]'); return n ? n.dataset.xlsrc.split('\n').filter(Boolean) : null; }
async function tableBook(tbl) {
  await loadMeth();
  const L = lang === 'lt', ctx = tblCtx(tbl), wb = XL.book(), rows = tblRows(tbl), nC = Math.max(...rows.map(r => r.row.length));
  const until = typeof FRESH !== 'undefined' ? iso(FRESH.top) : '', own = xlSrcLines(tbl);
  const res = [[{ v: ctx.title, s: 'title' }], ...ctx.notes.map(n => [{ v: n, s: 'sub' }]),
    ...(own ? [[{ v: L ? 'Šaltiniai ir duomenų datos' : 'Sources and data dates', s: 'b' }], ...own.map(x => [{ v: x, s: 'sub' }])]
      : [[{ v: (L ? 'Duomenys iki ' : 'Data until ') + until + (ctx.srcLine ? ' · ' + ctx.srcLine : ''), s: 'sub' }]]), []];
  const top = res.length;
  rows.forEach(r => res.push(r.row.map((x, i) => {
    if (r.head) return { v: x.t, s: 'hdr' };
    const c = i === 0 && !/^[−+-]?\d/.test(x.t) ? x.t : xlCellOf(x.t);
    if (c === null) return r.avg ? { v: '', s: 'sum' } : null;
    const o = typeof c === 'object' ? c : { v: c };
    return { ...o, s: r.avg ? 'sum' : i === 0 ? 'b' : 'res' };
  })));
  const widths = Array.from({ length: nC }, (_, i) => Math.min(48, Math.max(10, ...rows.map(r => (r.row[i] ? r.row[i].t.length : 0) + 2))));
  const nHead = rows.filter(r => r.head).length;
  let rich = null;
  if (tbl.id && XLB.has(tbl.id)) { try { rich = await XLB.get(tbl.id)(); } catch (e) { console.warn(e); rich = null; } }
  if (!(rich && rich.own)) XL.sheet(wb, L ? 'Rezultatas' : 'Result', res, { cols: widths, freeze: { r: top + nHead, c: 1 } });   // own – builderis pateikia savo „Rezultatas“ lapą su formulėmis
  if (rich) {                               // builderio metodikos lapas sujungiamas su bendru „Metodika“ lapu
    const mi = rich.sheets.findIndex(s => /^(Metodika|Methodology)/i.test(s.name));
    if (mi >= 0) { rich.meth = (rich.meth || []).concat(rich.sheets[mi].rows.slice(1).map(r => (r || []).map((c, i) => c === null || c === undefined ? null : { v: typeof c === 'object' ? c.v : c, s: i ? 'note' : 'b' }))); rich.sheets.splice(mi, 1); }
    rich.sheets.forEach(s => XL.sheet(wb, s.name, s.rows, s.o || {}));
  }
  const D = typeof DOC !== 'undefined' ? (DOC[lang] || DOC.lt) : null, sec = D && ctx.src ? D.secs.find(s => s.id === ({ rep: 'rep' }[ctx.src] || ctx.src)) : null;
  const page = location.href, apie = page.split('#')[0].replace(/[^/]*$/, '') + 'apie.html' + (sec ? '#' + sec.id : '');
  const m = [[{ v: L ? 'Metodika ir šaltiniai' : 'Methodology and sources', s: 'title' }], [],
    [{ v: L ? 'Lentelė' : 'Table', s: 'b' }, ctx.title], [{ v: L ? 'Puslapis' : 'Page', s: 'b' }, { v: page, l: page, s: 'link' }],
    [{ v: L ? 'Duomenys iki' : 'Data until', s: 'b' }, until], [{ v: L ? 'Failas sukurtas' : 'File created', s: 'b' }, new Date().toLocaleString(T().locale)], [],
    [{ v: L ? 'Kaip skaityti šį failą' : 'How to read this file', s: 'b' }],
    [{ v: L ? 'Mėlyni skaičiai' : 'Blue numbers', s: 'in' }, { v: L ? 'Pradiniai duomenys iš šaltinio (pvz. valdytojo paskelbta vieneto vertė) – juos galima patikrinti šaltinyje.' : 'Source data (e.g. the unit value published by the manager) – can be checked at the source.', s: 'note' }],
    [{ v: L ? 'Juodi skaičiai' : 'Black numbers', s: 'calc' }, { v: L ? 'Excel formulės – spustelėkite langelį ir viršuje pamatysite, iš kurių langelių jis skaičiuojamas.' : 'Excel formulas – click a cell to see which cells it is computed from.', s: 'note' }],
    [{ v: L ? 'Geltonas fonas' : 'Yellow background', s: 'res' }, { v: L ? 'Rezultatas – tas pats skaičius, kuris rodomas svetainėje.' : 'Result – the same figure shown on the site.', s: 'note' }],
    [{ v: L ? 'Žalias fonas' : 'Green background', s: 'sum' }, { v: L ? 'Vidurkio ar suvestinės eilutė.' : 'Average or summary row.', s: 'note' }], []];
  if (ctx.notes.length) m.push([{ v: L ? 'Apie lentelę' : 'About the table', s: 'b' }, { v: ctx.notes.join(' '), s: 'note' }]);
  if (sec) {
    m.push([{ v: L ? 'Šaltinis' : 'Source', s: 'b' }, { v: sec.src, s: 'note' }], [{ v: L ? 'Atnaujinama' : 'Updated', s: 'b' }, { v: sec.upd, s: 'note' }],
      [{ v: L ? 'Skaičiavimas' : 'Calculation', s: 'b' }, { v: sec.calc, s: 'note' }]);
    (sec.lim || []).forEach((x, i) => m.push([i ? '' : { v: L ? 'Žinomi apribojimai' : 'Known limitations', s: 'b' }, { v: '• ' + x, s: 'note' }]));
  }
  if (rich && rich.meth) m.push([], ...rich.meth);
  m.push([], [{ v: L ? 'Visa metodika' : 'Full methodology', s: 'b' }, { v: apie, l: apie, s: 'link' }],
    [{ v: L ? 'Pastaba' : 'Note', s: 'b' }, { v: L ? 'Informacinė medžiaga, ne investavimo rekomendacija. Duomenys renkami automatiškai iš viešų šaltinių.' : 'For information only, not investment advice. Data are collected automatically from public sources.', s: 'note' }]);
  XL.sheet(wb, L ? 'Metodika' : 'Methodology', m, { cols: [24, 110], grid: false });
  XL.save(wb, `${ctx.title.replace(/[^\p{L}\p{N}]+/gu, '_').slice(0, 50)}_${until}.xlsx`);
}
async function tableCopy(tbl) {
  const rows = tblRows(tbl), tsv = rows.map(r => r.row.map(x => x.t).join('\t')).join('\n');
  const c = tbl.cloneNode(true); c.querySelectorAll('button, .info, .ik, svg').forEach(n => n.remove());
  const html = `<table border="1" style="border-collapse:collapse;font-family:Calibri,Arial,sans-serif;font-size:11pt">` + c.innerHTML + '</table>';
  try { await navigator.clipboard.write([new ClipboardItem({ 'text/html': new Blob([html], { type: 'text/html' }), 'text/plain': new Blob([tsv], { type: 'text/plain' }) })]); return true; }
  catch (e) { try { await navigator.clipboard.writeText(tsv); return true; } catch (e2) { return false; } }
}
const TBL_PROPS = ['color', 'background-color', 'font-family', 'font-size', 'font-weight', 'font-style', 'font-variant-numeric', 'text-align', 'vertical-align', 'white-space', 'line-height',
  'padding-top', 'padding-right', 'padding-bottom', 'padding-left', 'border-top', 'border-right', 'border-bottom', 'border-left', 'border-collapse', 'border-spacing', 'width', 'min-width', 'max-width', 'box-sizing', 'overflow-wrap'];
/* paveikslėliui prezentacijoms (savininkas 2026-10-16): po pavadinimu – laikotarpis / paaiškinimas, apačioje – šaltinis ir duomenų data */
function pngSub(el) {
  const c = el.id && document.getElementById('c_' + el.id), card = el.closest('.card, section') || el.parentElement;
  const m = c && c.textContent.trim() ? c : card && [...card.querySelectorAll('.meta, .cap, p.note')].find(n => !n.closest('table') && n.textContent.trim());
  const t = m ? m.textContent.replace(/\s+/g, ' ').trim() : '';
  return t.length > 260 ? t.slice(0, 257) + '…' : t;
}
function pngStamp(el) {
  if (el._stamp) return [T().siteTitle, el._stamp].join(' · ');   // kortelė su savo šaltiniu (ne vieneto verčių diena)
  const card = el.closest('.card, section') || el.parentElement, sl = card && [...card.querySelectorAll('p.srcl')].map(n => n.textContent.replace(/\s+/g, ' ').trim()).find(Boolean);
  const src = sl ? sl.replace(/ · Metodika.*$|· Methodology.*$/, '').trim() : '';
  return [T().siteTitle, src || (typeof FRESH !== 'undefined' ? T().dataUntil + ' ' + iso(FRESH.top) : '')].filter(Boolean).join(' · ');
}
function tblClone(tbl) {                    // lentelės kopija su įterptais apskaičiuotais stiliais (paveikslėliams)
  const clone = tbl.cloneNode(true);
  const src = [tbl, ...tbl.querySelectorAll('*')], dst = [clone, ...clone.querySelectorAll('*')];
  src.forEach((el, i) => { const cs = getComputedStyle(el); dst[i].setAttribute('style', TBL_PROPS.map(p => `${p}:${cs.getPropertyValue(p)}`).join(';') + ';position:static'); });
  clone.querySelectorAll('button, .info, .ik').forEach(n => n.remove());
  return clone;
}
function htmlPng(wrap, TW, TH) {             // HTML elementas → PNG (SVG foreignObject → drobė, 2×)
  return new Promise((ok, no) => {
    wrap.setAttribute('xmlns', 'http://www.w3.org/1999/xhtml');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${TW}" height="${TH}"><foreignObject width="100%" height="100%">${new XMLSerializer().serializeToString(wrap)}</foreignObject></svg>`;
    const img = new Image();
    img.onload = () => { const c = document.createElement('canvas'); c.width = TW * 2; c.height = TH * 2; const x = c.getContext('2d'); x.scale(2, 2); x.drawImage(img, 0, 0);
      try { c.toBlob(b => b ? ok(b) : no(), 'image/png'); } catch (e) { no(e); } };
    img.onerror = no;
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  });
}
function tablePng(tbl) {                    // lentelė → PNG: kopija su įterptais stiliais SVG foreignObject viduje → drobė
  return new Promise((ok, no) => {
    const cs0 = getComputedStyle(document.documentElement), v = k => cs0.getPropertyValue(k).trim();
    const clone = tblClone(tbl);
    const sub = pngSub(tbl), W = Math.ceil(Math.max(tbl.scrollWidth, tbl.getBoundingClientRect().width)), H = Math.ceil(tbl.scrollHeight), pad = 16;
    const head = 34 + (sub ? 18 * Math.ceil(sub.length * 6.6 / Math.max(300, W)) : 0), foot = 28;
    const stamp = pngStamp(tbl), font = getComputedStyle(document.body).fontFamily;
    const wrap = document.createElement('div');
    wrap.setAttribute('xmlns', 'http://www.w3.org/1999/xhtml');
    wrap.setAttribute('style', `width:${W}px;padding:${pad}px;background:${v('--card') || '#fff'};font-family:${font};color:${v('--text')}`);
    const h = document.createElement('div'); h.textContent = chartTitle(tbl); h.setAttribute('style', 'font-size:16px;font-weight:600;margin-bottom:10px');
    const f = document.createElement('div'); f.textContent = stamp; f.setAttribute('style', `font-size:11px;color:${v('--text-3')};margin-top:8px`);
    const sb = document.createElement('div'); sb.textContent = sub; sb.setAttribute('style', `font-size:12px;color:${v('--text-2')};margin:-6px 0 10px;line-height:1.45`);
    wrap.append(h, ...(sub ? [sb] : []), clone, f);
    const TW = W + pad * 2, TH = H + head + foot + pad * 2;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${TW}" height="${TH}"><foreignObject width="100%" height="100%">${new XMLSerializer().serializeToString(wrap)}</foreignObject></svg>`;
    const img = new Image();
    img.onload = () => { const c = document.createElement('canvas'); c.width = TW * 2; c.height = TH * 2; const x = c.getContext('2d'); x.scale(2, 2); x.drawImage(img, 0, 0);
      try { c.toBlob(b => b ? ok(b) : no(), 'image/png'); } catch (e) { no(e); } };
    img.onerror = no;
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  });
}
let TBL_N = 0;
function richXls(tbl) {                   // artimiausias puslapio „⤓ Excel“ mygtukas (button.xls), priklausantis tai pačiai daliai
  for (let n = tbl; n && n !== document.body; n = n.parentElement) {
    if (n !== tbl && n.querySelectorAll && n.querySelectorAll('table').length > 1 && !n.matches('[data-tab]')) { const own = [...n.querySelectorAll('button.xls')].filter(x => !x.closest('table')); if (own.length === 1 && n.querySelectorAll('table').length <= 2) return own[0]; }
    for (let p = n.previousElementSibling; p; p = p.previousElementSibling) {
      if (p.matches('table') || (p.querySelector && p.querySelector('table'))) break;
      const b = p.matches('button.xls') ? p : p.querySelector && p.querySelector('button.xls'); if (b) return b;
      if (/^H[12]$/.test(p.tagName)) break;
    }
    for (let p = n.nextElementSibling; p; p = p.nextElementSibling) {   // mygtukas iškart po lentele (pvz. „⤓ Excel su formulėmis“)
      if (p.matches('table') || (p.querySelector && p.querySelector('table')) || /^H[123]$/.test(p.tagName)) break;
      const b = p.matches('button.xls') ? p : p.querySelector && p.querySelector('button.xls'); if (b) return b;
    }
    if (n.matches && n.matches('[data-tab], section.sec')) break;
  }
  return null;
}
function tableTools() {
  document.querySelectorAll('main table, .wrap table').forEach(tbl => {
    if (tbl._tt || tbl.hidden || tbl.dataset.nott || tbl.closest('.ntc, .ttools, header, .fresh, .fmore') || tbl.rows.length < 2) return;
    tbl._tt = true; if (!tbl.id) tbl.id = 'tbl' + (++TBL_N);
    const host = tbl.closest('.scroll') || tbl;
    const t = document.createElement('div'); t.className = 'ttools'; t._tgt = tbl;
    t.innerHTML = `<button type="button" class="btn ico" data-a="img" title="${T().tCpImg}" aria-label="${T().tCpImg}">⧉</button>`
      + `<button type="button" class="btn ico" data-a="tbl" title="${T().tCpTbl}" aria-label="${T().tCpTbl}">⊞</button>`
      + `<button type="button" class="btn ico xl" data-a="xl" title="${T().tXl}" aria-label="${T().tXl}">Excel</button>`;
    t.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b) return; e.stopPropagation();
      const flash = ok => { const o = b.textContent; b.textContent = ok ? '✓' : '!'; b.title = ok ? T().tDone : T().tFail; setTimeout(() => { b.textContent = o; b.title = T()[{ img: 'tCpImg', tbl: 'tCpTbl', xl: 'tXl' }[b.dataset.a]]; }, 1500); };
      try {
        if (b.dataset.a === 'xl') {
          /* jei lentelė turi savo išsamų Excel (su formulėmis, žingsniais ir šaltiniais) – naudojamas jis (savininkas 2026-10-16:
             „Excel failai nerodo jokių skaičiavimų“ – bendras mygtukas eksportuodavo tik rodomas reikšmes) */
          const rich = !(tbl.id && XLB.has(tbl.id)) && richXls(tbl);
          if (rich) { rich.click(); return; }
          b.disabled = true; await tableBook(tbl); b.disabled = false; return; }
        if (b.dataset.a === 'tbl') return flash(await tableCopy(tbl));
        const blob = await tablePng(tbl);
        try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]); flash(true); }
        catch (err) { savePng(blob, tbl); alert(T().tFail); }
      } catch (err) { b.disabled = false; flash(false); console.error(err); }
    });
    /* jei lentelė yra tinklelio / eilutės (grid, flex) narys, įrankių juosta su lentele apgaubiama vienu elementu –
       kitaip juosta tampa atskiru tinklelio langeliu ir išstumia gretimą grafiką (savininkas 2026-10-16: „grafikai keistos formos“) */
    const pd = host.parentElement ? getComputedStyle(host.parentElement).display : 'block';
    if (/grid|flex/.test(pd)) { const w = document.createElement('div'); w.className = 'ttwrap'; w.style.minWidth = '0'; host.before(w); w.append(t, host); }
    else host.before(t);
  });
}
if (typeof MutationObserver !== 'undefined') { let ttT; new MutationObserver(() => { clearTimeout(ttT); ttT = setTimeout(tableTools, 250); }).observe(document.documentElement, { childList: true, subtree: true }); }

/* ---------- Skyriai, paieška ir katalogas (savininko patvirtinta struktūra 2026-10-16) ----------
   Meniu – 6 skyriai; po skyriumi – jo puslapių juosta. Paieška viršuje: tuščia – katalogas (kas yra kiekviename skyriuje
   ir ką gausi paspaudęs), su tekstu – rezultatai. Nuoroda „puslapis#go=…“ nuveda tiesiai prie lentelės ar grafiko. */
/* ---------- Trys šalys viename dashboard (savininkas 2026-11-10, PERTVARKA-SALYS.md). Kiekvienas LT puslapis – jo atitikmuo Latvijai
   ir Estijai: nuoroda arba null (puslapis rodomas pilkas; paspaudus – kortelė, kodėl nėra ir ką rodome vietoj). Puslapio šalis – iš puslapio:
   baltic_lv* → LV, baltic.html → CR.c (palyginimas – null), kiti – LT. ---------- */
const CTRYS = ['LT', 'LV', 'EE'];
let PCTRY = 'LT';
const LANG_NAMES = { lt: 'Lietuvių', en: 'English', lv: 'Latviešu', et: 'Eesti' };
const HOME_NA = {};   // Pradžios / Rinkos faktų skirtukai, kurių šalies duomenų dar nėra
const bxH = (c, tab, pl = 'II') => `baltic.html#c=${c}&pl=${pl}&tab=${tab}`;
// [LV, EE, priežastis: 'sN' – ruošiama N etape, 'data' – šalies duomenų nėra, 'all' – bendras visoms šalims]
const CTRY_PAGES = {
  index: ['index_lv.html', 'index_ee.html'], review: ['review_lv.html', 'review_ee.html'], ops: [null, null, 'data'], facts: ['facts_lv.html', 'facts_ee.html'],
  performance: ['baltic_lv.html', 'baltic_ee.html'], performance3: ['baltic_lv3.html', 'baltic_ee3.html'],
  managers: [bxH('LV', 'mg'), bxH('EE', 'mg')], manager: ['manager_lv.html', 'manager_ee.html'],
  portfolios: [bxH('LV', 'top'), bxH('EE', 'top')], aum: [bxH('LV', 'fl'), bxH('EE', 'fl')],
  reports: [null, null, 'data'], newsletter: [null, null, 'data'], journey: [bxH('LV', 'jr'), bxH('EE', 'jr')], baltic: ['all'], how: ['all'], apie: ['all'],
};
function pageCtry(active) {
  const m = String(active || '').match(/^baltic_(lt|lv|ee)/) || String(active || '').match(/^(?:index|facts|managers|review|manager)_(lv|ee)$/); if (m) return m[1].toUpperCase();
  if (active === 'baltic') { let c = null; try { c = new URLSearchParams(location.hash.slice(1)).get('c'); } catch (e) {}
    if (typeof CR !== 'undefined' && CR.c) c = CR.c; return c && c !== 'X' ? c : c === 'X' ? null : 'LT'; }
  return 'LT';
}
function ctryHref(p, c) {               // puslapio p atitikmuo šalyje c (null – nėra)
  if (p === 'baltic') return 'baltic.html#c=X&tab=bs';
  if (!c || c === 'LT') return `${p}.html`;
  const e = CTRY_PAGES[p]; if (!e) return null;
  if (e[0] === 'all') return `${p}.html`;
  return e[c === 'LV' ? 0 : 1] || null;
}
const ctryHome = c => ctryHref('index', c) || ctryHref('performance', c);
function secPage(active) {              // kuriam LT puslapiui (meniu punktui) priklauso dabartinis puslapis
  const h = String(active || '').match(/^(index|facts|managers|review|manager)_(lv|ee)$/); if (h) return h[1];
  const m = String(active || '').match(/^baltic_(lt|lv|ee)(3?)(_ov)?$/); if (m) return m[2] ? 'performance3' : 'performance';
  if (active === 'baltic') {
    let q; try { q = new URLSearchParams(location.hash.slice(1)); } catch (e) { q = new URLSearchParams(); }
    const c = typeof CR !== 'undefined' && CR.c ? CR.c : q.get('c'), k = q.get('tab') || (typeof TAB_CUR !== 'undefined' && TAB_CUR), pl = typeof CR !== 'undefined' && CR.pl ? CR.pl : q.get('pl');
    if (!c || c === 'X') return 'baltic';
    return { mg: 'managers', top: 'portfolios', fl: 'aum', jr: 'journey' }[k] || (pl === 'III' ? 'performance3' : 'performance');
  }
  return PAGE_ALIAS[active] && !String(active).startsWith('baltic') ? PAGE_ALIAS[active] : active;
}
function ctryWhy(p, c, w) {
  if (w && typeof NA_WHY !== 'undefined' && NA_WHY[w]) return NA_WHY[w]((T().ctry.names || {})[c] || c);   // skirtukas su savu paaiškinimu (flows.js)
  const t = T().ctry, e = CTRY_PAGES[p] || [], why = w || e[2] || 'data', cn = t.names[c] || c;
  return why === 'data' ? (t.why[p] || t.noData)(cn) : t.soon(cn, why.slice(1));
}
function ctryRender(active) {           // antraštės jungiklis LT | LV | EE: tas pats puslapis kitos šalies duomenimis
  const el = document.getElementById('ctry'); if (!el) return;
  const t = T().ctry, cur = secPage(active) === 'baltic' ? 'performance' : secPage(active), pc = pageCtry(active), hash = location.hash;
  const keepHash = /^(performance3?|baltic_(lt|lv|ee)3?)$/.test(String(active));   // „Rezultatų“ skirtukai sutampa
  el.setAttribute('aria-label', t.lbl);
  el.innerHTML = CTRYS.map(c => { let h = ctryHref(cur, c), na = false;
    if (!h) { na = true; h = ctryHref((SECTIONS.find(s => s.pages.includes(cur)) || { pages: [] }).pages.find(x => ctryHref(x, c)) || 'performance', c); }
    if (keepHash && /^(performance3?|baltic_(lv|ee)3?)\.html$/.test(h) && /tab=/.test(hash)) h += (hash.match(/tab=[^&]+/) ? '#' + hash.match(/tab=[^&]+/)[0] : '');
    return `<a href="${h}" data-c="${c}" aria-pressed="${pc === c}" title="${t.names[c]}${na ? ' – ' + ctryWhy(cur, c) : ''}"><span class="flag">${c}</span><span class="ln"> ${t.names[c]}</span></a>`; }).join('');
  if (typeof markSide === 'function') markSide(active);
}
function markSide(active) {             // Baltijos puslapyje skirtukas keičia meniu punktą (pvz. Valdytojai → Turto pokytis)
  const cur = secPage(active), sec = SECTIONS.find(s => s.pages.includes(cur));
  if (markSide.sec && (cur !== markSide.sec || pageCtry(active) !== PCTRY) && String(active).startsWith('baltic')) { markSide.sec = cur; location.reload(); return; }   // kitas meniu skyrius tame pačiame puslapyje – nauja antraštė
  markSide.sec = cur;
  document.querySelectorAll('#side .nav a[data-s]').forEach(a => { if (sec && a.dataset.s === sec.id) a.setAttribute('aria-current', 'page'); else if (a.dataset.s !== 'how' && a.dataset.s !== 'about') a.removeAttribute('aria-current'); });
}
function ctryTexts(c) {                 // šalies kopijoje tekstai, minintys Lietuvos banką, rodo tos šalies šaltinį (funkcijos apgaubiamos)
  if (!c || c === 'LT' || ctryTexts.done) return; ctryTexts.done = 1;
  const src = { LV: 'manapensija.lv', EE: 'pensionikeskus.ee' }[c];
  const fix = v => typeof v !== 'string' ? v : v.replace(/Lietuvos bank(as|o|ui|ą|e)/g, src).replace(/(the )?Bank of Lithuania(’s|'s)?/g, src).replace(/\bLB\b/g, src);
  const walk = (o, seen) => { if (!o || typeof o !== 'object' || seen.has(o)) return; seen.add(o);
    Object.keys(o).forEach(k => { const v = o[k];
      if (typeof v === 'string') o[k] = fix(v);
      else if (typeof v === 'function') o[k] = (...a) => fix(v(...a));
      else if (Array.isArray(v)) v.forEach((x, i) => { if (typeof x === 'string') v[i] = fix(x); else walk(x, seen); });
      else walk(v, seen); }); };
  const seen = new Set(); ['lt', 'en'].forEach(l => walk(I18N[l], seen));
}
function ctryAvail() {                  // „Apie“: kas yra kiekvienoje šalyje (savininkas 2026-11-10 pritarė)
  const el = document.getElementById('ctryAvail'); if (!el) return;
  const t = T().ctry, pages = SECTIONS.flatMap(s => s.pages.filter(p => p !== 'ops' && p !== 'baltic'));
  const cell = (p, c) => { const h = ctryHref(p, c); if (h) return `<td><a href="${h}">✓</a></td>`; const w = (CTRY_PAGES[p] || [])[2] || 'data';
    return `<td class="note" title="${hEsc(ctryWhy(p, c))}">${w === 'data' ? t.avNo : t.avSoon(w.slice(1))}</td>`; };
  el.innerHTML = `<h2>${t.avT}</h2><p class="note">${t.avL}</p><div class="scroll"><table class="bt"><thead><tr><th></th>${CTRYS.map(c => `<th>${t.names[c]}</th>`).join('')}</tr></thead><tbody>`
    + pages.map(p => `<tr><td>${hEsc(T().subNav[p] || p)}</td>${CTRYS.map(c => cell(p, c)).join('')}</tr>`).join('') + '</tbody></table></div>';
}
function ctryNa(p, c, el) {             // kortelė: kodėl šio puslapio (ar skirtuko) šalyje nėra
  const t = T().ctry; let d = document.getElementById('naCard');
  if (!d) { d = document.createElement('div'); d.id = 'naCard'; d.className = 'na-card'; d.setAttribute('role', 'dialog'); document.body.append(d);
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-x]')) d.hidden = true; });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') d.hidden = true; }); }
  const tab = p === 'tab', nm = tab ? el.textContent : T().subNav[p] || T().secNav[p] || p, lt = tab ? ctryHref(secPage(document.body.dataset.page), 'LT') : ctryHref(p, 'LT');
  d.innerHTML = `<div class="na-box"><h3>${hEsc(nm)} · ${hEsc(t.names[c] || c)}</h3><p>${hEsc(ctryWhy(p, c, tab ? el.dataset.why : null))}</p>`
    + `<p class="na-acts"><a class="btn" href="${lt}">${hEsc(t.openLt)}</a> <button class="btn" type="button" data-x>${hEsc(t.close)}</button></p></div>`;
  d.hidden = false; d.querySelector('[data-x]').focus();
}
addStrings({ langLbl: 'Language', ctry: { lbl: 'Country', names: { LT: 'Lithuania', LV: 'Latvia', EE: 'Estonia' }, src: { LV: 'manapensija.lv', EE: 'pensionikeskus.ee' }, avT: 'What is available for each country', avL: 'The same menu for every country. Where a country does not publish the data, the section is grey; sections being prepared are marked with the stage of the plan.', avNo: 'no data', avSoon: n => `being prepared (stage ${n})`, close: 'Close', openLt: 'Open the Lithuanian version',
  soon: (c, n) => `${c}: this section is being prepared (stage ${n} of the plan). Until then it is shown only for Lithuania.`, noData: c => `${c} does not publish the data needed for this section.`,
  why: { reports: c => `${c} has no equivalent of the Bank of Lithuania quarterly results files and manager report data this section is built on.`, newsletter: c => `The monthly newsletter covers Lithuanian pillar II funds only.`, ops: c => `The data calendar tracks the Lithuanian sources only. For ${c}, the latest date of every source and when new data is expected are in the table on the “About” page.` } } }, {
  langLbl: 'Kalba', ctry: { lbl: 'Šalis', names: { LT: 'Lietuva', LV: 'Latvija', EE: 'Estija' }, src: { LV: 'manapensija.lv', EE: 'pensionikeskus.ee' }, avT: 'Kas yra kiekvienai šaliai', avL: 'Visoms šalims – tas pats meniu. Kur šalis neskelbia duomenų, skiltis pilka; ruošiamos skiltys pažymėtos plano etapu.', avNo: 'nėra duomenų', avSoon: n => `ruošiama (${n} etapas)`, close: 'Uždaryti', openLt: 'Atidaryti Lietuvos versiją',
  soon: (c, n) => `${c}: ši skiltis ruošiama (${n} plano etapas). Kol kas ji rodoma tik Lietuvai.`, noData: c => `${c} neskelbia duomenų, reikalingų šiai skilčiai.`,
  why: { reports: c => `${c}: nėra Lietuvos banko ketvirčio rezultatų failų ir valdytojų ataskaitų duomenų atitikmens, kuriais remiasi ši skiltis.`, newsletter: c => `Mėnesio naujienlaiškis apima tik Lietuvos II pakopos fondus.`, ops: c => `Duomenų kalendorius seka tik Lietuvos šaltinius. ${c}: kiekvieno šaltinio paskutinė data ir kada laukiama naujų – lentelėje puslapyje „Apie“.` } } });
const SECTIONS = [
  { id: 'home', icon: 'index', pages: ['index', 'review', 'ops'] },
  { id: 'facts', icon: 'facts', pages: ['facts'] },
  { id: 'results', icon: 'performance', pages: ['performance', 'performance3'] },
  { id: 'mgr', icon: 'manager', pages: ['managers', 'manager'] },
  { id: 'pf', icon: 'portfolios', pages: ['portfolios', 'aum'] },
  { id: 'rep', icon: 'reports', pages: ['reports', 'newsletter'] },
  { id: 'jr', icon: 'journey', pages: ['journey'] },
  { id: 'baltic', icon: 'baltic', pages: ['baltic'] },
];
addStrings({
  secDesc: { home: 'What is happening in the pension fund market today', facts: 'Key market figures with sources and Excel formulas', results: 'Returns, risk and comparison of pillar II and III funds within their groups', mgr: 'Managers’ market shares, funds and achievements', pf: 'Where the funds invest and how much they manage', rep: 'Managers’ reports, fees and KID scenarios', jr: 'How much you can save and what your pension may be', baltic: 'Pension funds of Lithuania, Latvia and Estonia in one place' },
  secNav: { home: 'Home', facts: 'Market facts', results: 'Results', mgr: 'Managers & funds', pf: 'Portfolios & assets', rep: 'Reports', jr: 'Retirement path', baltic: 'Baltic comparison', how: 'How it works', about: 'About', help: 'Help' },
  subNav: { index: 'Market today', review: 'Monthly review', ops: 'Data calendar', performance: 'Pillar II', performance3: 'Pillar III', pillar3: 'Pillar III', facts: 'Market facts', managers: 'Managers', overview: 'Group charts', manager: 'Manager & fund', portfolios: 'Portfolios', aum: 'Assets (AUM)', reports: 'Reports', newsletter: 'Newsletter', journey: 'Retirement path', baltic: 'Baltic comparison' },
  navOps: 'Data calendar', qPh: 'Search for a fund, metric or table…', qCat: 'Catalog – what you can find', qFound: q => `Found: “${q}”`, qNone: 'Nothing found. Try another word – or browse the catalog.',
  qOpen: 'Open →', qKind: { t: 'Table', g: 'Chart', x: 'Text', c: 'Calculator', p: 'Profile', d: 'Term', m: 'Methodology', f: 'Fund', s: 'Holding', n: 'Article' }, qNews: q => `All articles with “${q}” →`, qHint: 'Tip: press / to search',
}, {
  secDesc: { home: 'Kas šiandien vyksta pensijų fondų rinkoje', facts: 'Svarbiausi rinkos skaičiai su šaltiniais ir Excel formulėmis', results: 'II ir III pakopos fondų grąža, rizika ir palyginimas grupėse', mgr: 'Valdytojų rinkos dalys, fondai ir pasiekimai', pf: 'Kur investuoja fondai ir kiek turto valdo', rep: 'Valdytojų ataskaitos, mokesčiai ir KID scenarijai', jr: 'Kiek galite sukaupti ir kokia gali būti pensija', baltic: 'Lietuvos, Latvijos ir Estijos pensijų fondai vienoje vietoje' },
  secNav: { home: 'Pradžia', facts: 'Rinkos faktai', results: 'Rezultatai', mgr: 'Valdytojai ir fondai', pf: 'Portfeliai ir turtas', rep: 'Ataskaitos', jr: 'Kelias į pensiją', baltic: 'Baltijos šalių palyginimas', how: 'Kaip tai veikia', about: 'Apie', help: 'Pagalba' },
  subNav: { index: 'Rinka šiandien', review: 'Mėnesio apžvalga', ops: 'Duomenų kalendorius', performance: 'II pakopa', performance3: 'III pakopa', pillar3: 'III pakopa', facts: 'Rinkos faktai', managers: 'Valdytojai', overview: 'Grupių grafikai', manager: 'Valdytojas ir fondas', portfolios: 'Portfeliai', aum: 'Turtas (AUM)', reports: 'Ataskaitos', newsletter: 'Naujienlaiškis', journey: 'Kelias į pensiją', baltic: 'Baltijos šalių palyginimas' },
  navOps: 'Duomenų kalendorius', qPh: 'Ieškoti fondo, rodiklio ar lentelės…', qCat: 'Katalogas – ką galima rasti', qFound: q => `Rasta: „${q}“`, qNone: 'Nieko nerasta. Pabandykite kitą žodį – arba naršykite katalogą.',
  qOpen: 'Atidaryti →', qKind: { t: 'Lentelė', g: 'Grafikas', x: 'Tekstas', c: 'Skaičiuoklė', p: 'Kortelė', d: 'Terminas', m: 'Metodika', f: 'Fondas', s: 'Investicija', n: 'Straipsnis' }, qNews: q => `Visi straipsniai su „${q}“ →`, qHint: 'Patarimas: paspauskite /, kad ieškotumėte',
});
addStrings3({
  siteTitle: 'Pensiju fondi', locale: 'lv-LV', langLbl: 'Valoda', tools: 'Rīki', themeDark: 'Tumšais režīms', themeLight: 'Gaišais režīms',
  qPh: 'Meklēt fondu, rādītāju vai tabulu…', navOps: 'Datu kalendārs', dlBtn: 'Lejupielādēt datus', printCozy: 'Drukāt / PDF (kā ekrānā)', printPlain: 'Drukāt / PDF (balts, prezentācijām)',
  sideOpen: 'Atvērt izvēlni', sideClose: 'Aizvērt izvēlni', sideCollapse: 'Sakļaut izvēlni', sideExpand: 'Izvērst izvēlni', navLbl: 'Sadaļas lapas',
  monShort: ['janv.', 'febr.', 'marts', 'apr.', 'maijs', 'jūn.', 'jūl.', 'aug.', 'sept.', 'okt.', 'nov.', 'dec.'],
  secNav: { home: 'Sākums', facts: 'Tirgus fakti', results: 'Rezultāti', mgr: 'Pārvaldītāji un fondi', pf: 'Portfeļi un aktīvi', rep: 'Pārskati', jr: 'Ceļš uz pensiju', baltic: 'Baltijas valstu salīdzinājums', how: 'Kā tas darbojas', about: 'Par', help: 'Palīdzība' },
  subNav: { index: 'Tirgus šodien', review: 'Mēneša pārskats', ops: 'Datu kalendārs', performance: 'II līmenis', performance3: 'III līmenis', pillar3: 'III līmenis', facts: 'Tirgus fakti', managers: 'Pārvaldītāji', overview: 'Grupu grafiki', manager: 'Pārvaldītājs un fonds', portfolios: 'Portfeļi', aum: 'Aktīvi (AUM)', reports: 'Pārskati', newsletter: 'Jaunumu vēstule', journey: 'Ceļš uz pensiju', baltic: 'Baltijas valstu salīdzinājums' },
  ctry: { lbl: 'Valsts', names: { LT: 'Lietuva', LV: 'Latvija', EE: 'Igaunija' }, src: { LV: 'manapensija.lv', EE: 'pensionikeskus.ee' }, avT: 'Kas pieejams katrai valstij', avL: 'Visām valstīm – viena un tā pati izvēlne. Ja valsts datus nepublicē, sadaļa ir pelēka; gatavotās sadaļas atzīmētas ar plāna posmu.', avNo: 'nav datu', avSoon: n => `tiek gatavots (${n}. posms)`, close: 'Aizvērt', openLt: 'Atvērt Lietuvas versiju',
    soon: (c, n) => `${c}: šī sadaļa tiek gatavota (plāna ${n}. posms). Līdz tam tā ir pieejama tikai Lietuvai.`, noData: c => `${c} nepublicē šai sadaļai vajadzīgos datus.`,
    why: { reports: c => `${c}: nav Lietuvas Bankas ceturkšņa rezultātu failu un pārvaldītāju pārskatu datu analoga, uz kuriem balstās šī sadaļa.`, newsletter: c => `Mēneša vēstule aptver tikai Lietuvas II līmeņa fondus.`, ops: c => `Datu kalendārs seko tikai Lietuvas avotiem. ${c}: katra avota pēdējais datums un kad gaidāmi jauni dati – tabulā lapā “Par”.` } } }, {
  siteTitle: 'Pensionifondid', locale: 'et-EE', langLbl: 'Keel', tools: 'Tööriistad', themeDark: 'Tume režiim', themeLight: 'Hele režiim',
  qPh: 'Otsi fondi, näitajat või tabelit…', navOps: 'Andmekalender', dlBtn: 'Laadi andmed alla', printCozy: 'Prindi / PDF (nagu ekraanil)', printPlain: 'Prindi / PDF (valge, esitlusteks)',
  sideOpen: 'Ava menüü', sideClose: 'Sulge menüü', sideCollapse: 'Ahenda menüü', sideExpand: 'Laienda menüü', navLbl: 'Jaotise lehed',
  monShort: ['jaan', 'veebr', 'märts', 'apr', 'mai', 'juuni', 'juuli', 'aug', 'sept', 'okt', 'nov', 'dets'],
  secNav: { home: 'Avaleht', facts: 'Turu faktid', results: 'Tulemused', mgr: 'Fondivalitsejad ja fondid', pf: 'Portfellid ja varad', rep: 'Aruanded', jr: 'Tee pensionini', baltic: 'Balti riikide võrdlus', how: 'Kuidas see töötab', about: 'Teave', help: 'Abi' },
  subNav: { index: 'Turg täna', review: 'Kuu ülevaade', ops: 'Andmekalender', performance: 'II sammas', performance3: 'III sammas', pillar3: 'III sammas', facts: 'Turu faktid', managers: 'Fondivalitsejad', overview: 'Gruppide graafikud', manager: 'Fondivalitseja ja fond', portfolios: 'Portfellid', aum: 'Varad (AUM)', reports: 'Aruanded', newsletter: 'Uudiskiri', journey: 'Tee pensionini', baltic: 'Balti riikide võrdlus' },
  ctry: { lbl: 'Riik', names: { LT: 'Leedu', LV: 'Läti', EE: 'Eesti' }, src: { LV: 'manapensija.lv', EE: 'pensionikeskus.ee' }, avT: 'Mis on iga riigi kohta saadaval', avL: 'Kõigil riikidel on sama menüü. Kui riik andmeid ei avalda, on jaotis hall; ettevalmistamisel jaotised on märgitud plaani etapiga.', avNo: 'andmed puuduvad', avSoon: n => `ettevalmistamisel (${n}. etapp)`, close: 'Sulge', openLt: 'Ava Leedu versioon',
    soon: (c, n) => `${c}: see jaotis on ettevalmistamisel (plaani ${n}. etapp). Seni on see saadaval ainult Leedu kohta.`, noData: c => `${c} ei avalda selle jaotise jaoks vajalikke andmeid.`,
    why: { reports: c => `${c}: puudub Leedu Panga kvartalitulemuste failide ja fondivalitsejate aruannete andmete vaste, millel see jaotis põhineb.`, newsletter: c => `Kuukiri hõlmab ainult Leedu II samba fonde.`, ops: c => `Andmekalender jälgib ainult Leedu allikaid. ${c}: iga allika viimane kuupäev ja millal oodatakse uusi andmeid – tabelis lehel “Teave”.` } } });

// 4 etapas: bendri sąsajos tekstai latviškai ir estiškai (ko nėra – angliškai). Vertimai mašininiai-redaguoti – kolegos gali pataisyti.
addStrings3({
  refresh: 'Atjaunot datus', naTip: 'Nav vērtības: fonds šajā periodā vēl nepastāvēja vai dati netiek publicēti', theme: 'Tēma', period: 'Periods',
  navIndex: 'Tirgus šodien', printed: 'izdrukāts', printSrc: 'avoti un metodoloģija – lapa “Par”', navApie: 'Par', navManager: 'Pārvaldītājs un fonds', navReview: 'Mēneša pārskats',
  srcPfx: 'Avots:', srcMeth: 'Metodoloģija →', navOverview: 'Grupu grafiki', navPerformance: 'Rezultāti un salīdzinājums', navPillar3: 'III līmenis', navPortfolios: 'Portfeļi',
  navAum: 'Aktīvi', navReports: 'Pārskati', navJourney: 'Ceļš uz pensiju', navHow: 'Kā tas darbojas',
  thProvider: 'Pārvaldītājs', thReturn: 'Ienesīgums', thUnit: 'Daļas vērtība', thAssets: 'Neto aktīvi, milj. €', dataUntil: 'Dati līdz', updated: 'atjaunināts', freshLbl: 'Jaunākā vērtība:',
  foldMore: 'Kā lasīt ▾', foldLess: 'Rādīt mazāk ▴', stLoading: 'Ielādē datus…', stErrT: 'Neizdevās ielādēt datus',
  stErrW: 'Datu fails neielādējās (tīkla traucējums vai vietne tiek atjaunināta). Pārējā lapa darbojas.', stRetry: 'Mēģināt vēlreiz',
  stNoSel: 'Nav izvēlēts neviens fonds', stNoSelW: 'Augšā izvēlieties vismaz vienu fondu, lai uzzīmētu grafiku.', stNoPer: 'Šim periodam nav datu',
  stNoPerW: 'Izvēlētie fondi šajā periodā vēl nepastāvēja vai vērtības netiek publicētas. Izvēlieties garāku periodu vai citus datumus.',
  lateLbl: 'kavējas:', freshMore: 'Rādīt katra pārvaldītāja jaunākās vērtības datumu', srcLbl: 'Citi dati:', srcLateLbl: 'nokavēts:', freshOk: 'Aktuāli',
  noNew: 'nav jaunu datu', noData: 'Šim periodam nepietiek datu.', chartLabel: 'Ienesīgums izvēlētajā periodā', born: 'Dzimuši', turto: 'Izmaksa',
  freshLate: n => `${n} darba dien${n === 1 ? 'a' : 'as'} aiz jaunākajiem datiem – šī pārvaldītāja ienesīgums var trūkt vai būt vecāks`,
  allFresh: n => `visi ${n} pārvaldītāji aktuāli`, srcBy: d => `nākamie līdz ${d}`, srcNext: d => `Jauni dati gaidāmi līdz ${d} (aptuveni)`,
  notShown: l => `Grafikā nav parādīti (sākuši darbu vēlāk par perioda sākumu): ${l}. Izvēlieties īsāku periodu, lai tos redzētu.`,
  periods: { '1d': '1 d.', '1w': '1 ned.', '1m': '1 mēn.', '3m': '3 mēn.', '6m': '6 mēn.', ytd: 'Šogad', '1y': '1 gads', '3y': '3 gadi', '5y': '5 gadi', '10y': '10 gadi', max: 'Visa vēsture', custom: 'Izvēlēts' },
  qPlace: 'Ceturksnis', yPlace: 'Gads', rdMode: 'Skats', rdBars: 'Stabiņi', rdLine: 'Līnija', rdGran: { m: 'Mēneši', q: 'Ceturkšņi', y: 'Gadi' },
  rdStart: 'No', rdIncep: 'Fonda sākums', rdDate: 'Izvēlēts datums', rdFund: 'Fonds', rdAllDd: 'Visi fondi – tikai kritums', rdUp: 'Lielākais kāpums', rdDn: 'Lielākais kritums',
  rdCum: 'Kopējais ienesīgums', rdDdLine: 'Kritums no maksimuma', rdQ: (y, q) => `${y} ${q}. cet.`,
  rdCapLine: (g, f) => `${g} · ${f}. Kopējais ienesīgums = daļas vērtības izmaiņa kopš sākuma; kritums = cik daļas vērtība ir zem līdzšinējā maksimuma (0 % = jauns maksimums).`,
  rdCapAll: g => `${g}. Katra līnija = cik fonda daļas vērtība ir zem līdzšinējā maksimuma (0 % = jauns maksimums). Noklikšķiniet uz fonda, lai to paslēptu vai parādītu.`,
  kpFunds: 'Fondi', kpMgrs: 'Pārvaldītāji', kpAssets: 'Neto aktīvi', kpFrom: 'Vēsture no', kpLc: 'Dzīves cikla fondi kopš', kpUntil: 'Dati līdz', kpBn: 'mljrd. €', kpMn: 'milj. €',
  kpII: 'II līmenis', kpIII: 'III līmenis', kpYtd: 'II līmeņa izmaiņa šogad', kpMonth: 'Pēdējā mēneša beigas',
  cpImg: 'Kopēt attēlu', cpDone: 'Nokopēts', cpFail: 'Šī pārlūkprogramma neļauj kopēt – PNG tika lejupielādēts', pngImg: 'Lejupielādēt PNG',
  tCpImg: 'Kopēt kā attēlu (Teams, e-pasts)', tCpTbl: 'Kopēt kā tabulu (ielīmēt Excel vai Teams)', tXl: 'Excel ar aprēķiniem un avotiem', tDone: 'Nokopēts ✓',
  tFail: 'Šī pārlūkprogramma neļauj kopēt – fails tika lejupielādēts',
  secDesc: { home: 'Kas šodien notiek pensiju fondu tirgū', facts: 'Galvenie tirgus skaitļi ar avotiem un Excel formulām', results: 'II un III līmeņa fondu ienesīgums, risks un salīdzinājums grupās',
    mgr: 'Pārvaldītāju tirgus daļas, fondi un sasniegumi', pf: 'Kur fondi investē un cik daudz pārvalda', rep: 'Pārvaldītāju pārskati un komisijas', jr: 'Cik var uzkrāt un kāda var būt pensija',
    baltic: 'Lietuvas, Latvijas un Igaunijas pensiju fondi vienuviet' },
  qCat: 'Katalogs – ko var atrast', qFound: q => `Atrasts: “${q}”`, qNone: 'Nekas netika atrasts. Mēģiniet citu vārdu – vai pārlūkojiet katalogu.', qOpen: 'Atvērt →',
  qKind: { t: 'Tabula', g: 'Grafiks', x: 'Teksts', c: 'Kalkulators', p: 'Profils', d: 'Termins', m: 'Metodoloģija', f: 'Fonds', s: 'Ieguldījums', n: 'Raksts' },
  qNews: q => `Visi raksti ar “${q}” →`, qHint: 'Padoms: nospiediet /, lai meklētu',
  dlWhat: 'Ko lejupielādēt', dlPillar: 'Līmenis', dlMgr: 'Pārvaldītājs', dlFund: 'Fonds', dlAll: 'Visi', dlFrom: 'No', dlTo: 'Līdz', dlPerAll: 'tukšs = visa vēsture',
  dlGo: 'Lejupielādēt (.xlsx)', dlBusy: 'Sagatavo…', dlFail: 'Neizdevās sagatavot failu (nav interneta?).', dlYes: 'jā', dlNo: 'nē',
}, {
  refresh: 'Värskenda andmeid', naTip: 'Väärtus puudub: fondi selles perioodis veel ei olnud või andmeid ei avaldata', theme: 'Teema', period: 'Periood',
  navIndex: 'Turg täna', printed: 'prinditud', printSrc: 'allikad ja metoodika – leht “Teave”', navApie: 'Teave', navManager: 'Fondivalitseja ja fond', navReview: 'Kuu ülevaade',
  srcPfx: 'Allikas:', srcMeth: 'Metoodika →', navOverview: 'Gruppide graafikud', navPerformance: 'Tulemused ja võrdlus', navPillar3: 'III sammas', navPortfolios: 'Portfellid',
  navAum: 'Varad', navReports: 'Aruanded', navJourney: 'Tee pensionini', navHow: 'Kuidas see töötab',
  thProvider: 'Fondivalitseja', thReturn: 'Tootlus', thUnit: 'Osaku väärtus', thAssets: 'Puhasvara, mln €', dataUntil: 'Andmed kuni', updated: 'uuendatud', freshLbl: 'Viimane väärtus:',
  foldMore: 'Kuidas lugeda ▾', foldLess: 'Näita vähem ▴', stLoading: 'Andmete laadimine…', stErrT: 'Andmeid ei õnnestunud laadida',
  stErrW: 'Andmefail ei laadinud (võrguhäire või saiti uuendatakse). Ülejäänud leht töötab.', stRetry: 'Proovi uuesti',
  stNoSel: 'Ühtegi fondi pole valitud', stNoSelW: 'Graafiku joonistamiseks vali ülal vähemalt üks fond.', stNoPer: 'Selle perioodi kohta andmed puuduvad',
  stNoPerW: 'Valitud fonde selles perioodis veel ei olnud või väärtusi ei avaldata. Vali pikem periood või muud kuupäevad.',
  lateLbl: 'hilineb:', freshMore: 'Näita iga fondivalitseja viimase väärtuse kuupäeva', srcLbl: 'Muud andmed:', srcLateLbl: 'hilinenud:', freshOk: 'Ajakohane',
  noNew: 'uusi andmeid pole', noData: 'Selle perioodi kohta pole piisavalt andmeid.', chartLabel: 'Tootlus valitud perioodil', born: 'Sündinud', turto: 'Väljamakse',
  freshLate: n => `${n} tööpäev${n === 1 ? '' : 'a'} uusimatest andmetest maas – selle fondivalitseja tootlus võib puududa või olla vanem`,
  allFresh: n => `kõik ${n} fondivalitsejat ajakohased`, srcBy: d => `järgmised hiljemalt ${d}`, srcNext: d => `Uusi andmeid oodatakse hiljemalt ${d} (ligikaudu)`,
  notShown: l => `Graafikul ei näidata (alustasid hiljem kui perioodi algus): ${l}. Nende nägemiseks vali lühem periood.`,
  periods: { '1d': '1 p', '1w': '1 näd', '1m': '1 kuu', '3m': '3 kuud', '6m': '6 kuud', ytd: 'Tänavu', '1y': '1 aasta', '3y': '3 aastat', '5y': '5 aastat', '10y': '10 aastat', max: 'Kogu ajalugu', custom: 'Valitud' },
  qPlace: 'Kvartal', yPlace: 'Aasta', rdMode: 'Vaade', rdBars: 'Tulbad', rdLine: 'Joon', rdGran: { m: 'Kuud', q: 'Kvartalid', y: 'Aastad' },
  rdStart: 'Alates', rdIncep: 'Fondi algus', rdDate: 'Valitud kuupäev', rdFund: 'Fond', rdAllDd: 'Kõik fondid – ainult langus', rdUp: 'Suurim tõus', rdDn: 'Suurim langus',
  rdCum: 'Kogutootlus', rdDdLine: 'Langus tipust', rdQ: (y, q) => `${y} ${q}. kv`,
  rdCapLine: (g, f) => `${g} · ${f}. Kogutootlus = osaku väärtuse muutus algusest; langus = kui palju on osaku väärtus allpool senist tippu (0 % = uus tipp).`,
  rdCapAll: g => `${g}. Iga joon = kui palju on fondi osaku väärtus allpool senist tippu (0 % = uus tipp). Fondi peitmiseks või näitamiseks klõpsa sellel.`,
  kpFunds: 'Fondid', kpMgrs: 'Fondivalitsejad', kpAssets: 'Puhasvara', kpFrom: 'Ajalugu alates', kpLc: 'Elutsüklifondid alates', kpUntil: 'Andmed kuni', kpBn: 'mld €', kpMn: 'mln €',
  kpII: 'II sammas', kpIII: 'III sammas', kpYtd: 'II samba muutus tänavu', kpMonth: 'Viimane kuu lõpp',
  cpImg: 'Kopeeri pilt', cpDone: 'Kopeeritud', cpFail: 'See brauser ei luba kopeerida – PNG laaditi alla', pngImg: 'Laadi alla PNG',
  tCpImg: 'Kopeeri pildina (Teams, e-post)', tCpTbl: 'Kopeeri tabelina (kleebi Excelisse või Teamsi)', tXl: 'Excel arvutuste ja allikatega', tDone: 'Kopeeritud ✓',
  tFail: 'See brauser ei luba kopeerida – fail laaditi alla',
  secDesc: { home: 'Mis toimub täna pensionifondide turul', facts: 'Peamised turunäitajad koos allikate ja Exceli valemitega', results: 'II ja III samba fondide tootlus, risk ja võrdlus gruppides',
    mgr: 'Fondivalitsejate turuosad, fondid ja saavutused', pf: 'Kuhu fondid investeerivad ja kui palju nad haldavad', rep: 'Fondivalitsejate aruanded ja tasud', jr: 'Kui palju saab koguda ja milline võib olla pension',
    baltic: 'Leedu, Läti ja Eesti pensionifondid ühes kohas' },
  qCat: 'Kataloog – mida leida saab', qFound: q => `Leitud: “${q}”`, qNone: 'Midagi ei leitud. Proovi muud sõna – või sirvi kataloogi.', qOpen: 'Ava →',
  qKind: { t: 'Tabel', g: 'Graafik', x: 'Tekst', c: 'Kalkulaator', p: 'Profiil', d: 'Mõiste', m: 'Metoodika', f: 'Fond', s: 'Investeering', n: 'Artikkel' },
  qNews: q => `Kõik artiklid sõnaga “${q}” →`, qHint: 'Vihje: otsimiseks vajuta /',
  dlWhat: 'Mida alla laadida', dlPillar: 'Sammas', dlMgr: 'Fondivalitseja', dlFund: 'Fond', dlAll: 'Kõik', dlFrom: 'Alates', dlTo: 'Kuni', dlPerAll: 'tühi = kogu ajalugu',
  dlGo: 'Laadi alla (.xlsx)', dlBusy: 'Valmistan ette…', dlFail: 'Faili ei õnnestunud ette valmistada (internet puudub?).', dlYes: 'jah', dlNo: 'ei',
});

// [skyrius, puslapis, go (id arba antraštės pradžia), rūšis, Excel, LT pavadinimas, LT – ką pamatysi, EN pavadinimas, EN aprašymas, papildomi žodžiai]
const CATALOG = [
  ['home', 'index', '', 'x', 0, 'Šiandien trumpai', 'Metų lyderis ir paskutinis, savaitės pokytis, II pakopos turtas, didžiausias skirtumas grupėje.', 'Today in brief', 'Year-to-date leader and laggard, weekly change, pillar II assets, widest gap in a group.', 'santrauka kpi lyderis'],
  ['home', 'index', 'Gyvenimo ciklo grupės', 't', 1, 'Lyderis ir paskutinis kiekvienoje grupėje', 'Kiekvienos gimimo metų grupės geriausias ir silpniausias fondas šiais metais ir skirtumas tarp jų.', 'Leader and laggard in each group', 'Best and weakest fund in each birth-year group this year and the gap.', 'grupės lyderis'],
  ['home', 'index', 'qfTitle', 'x', 1, 'Ketvirčio faktai naujienoms', 'Paruošti sakiniai apie visą II ir III pakopos rinką, valdytojus ir fondus iš LB ketvirčio ataskaitų – su šaltiniu ir mygtuku „Kopijuoti“.', 'Quarter facts for news', 'Ready sentences on the whole pillar II and III market, managers and funds from Bank of Lithuania quarterly reports – with source and a Copy button.', 'lipfa naujiena faktai dalyviai turtas prieaugis ketvirtis lb'],
  ['home', 'index', 'mfTitle', 'x', 1, 'Mėnesio faktai', 'Faktai tarp LB ketvirčių iš kasdienių vieneto verčių: mėnesio grąža, lyderiai grupėse, mėnuo istorijoje, III pakopos kategorijos – su Excel skaičiavimais.', 'Month facts', 'Facts between BoL quarters from daily unit values: month return, group leaders, the month in history, pillar III categories – with Excel calculations.', 'mėnuo mėnesio grąža lyderiai kasdien month'],
  ['home', 'index', 'pvTitle', 'x', 1, 'Faktai visuomenei ir naujienlaiškiams', 'Paprasti faktai: ką grąža reiškia eurais (1 000 € prieš 5 metus), kiek fondai uždirba per dieną ir vienam dalyviui – su Excel skaičiavimais.', 'Facts for the public and newsletters', 'Plain facts: what returns mean in euros (€ 1,000 five years ago), daily and per-participant earnings – with Excel calculations.', 'marketingas naujienlaiškis visuomenė grąža eurais padvigubėjo per dieną dalyviui'],
  ['home', 'index', 'p23Title', 'x', 1, 'II ir III pakopa: palyginimas', 'III pakopos augimas vykstant II pakopos reformai: turtas, dalyviai, pinigų srautai, valdytojai, kurių augimas paspartėjo.', 'Pillars II and III compared', 'Pillar III growth during the pillar II reform: assets, participants, money flows, managers whose growth accelerated.', 'reforma iii pakopa augimas paspartėjo srautai valdytojai kartu'],
  ['home', 'index', 'mkTitle', 't', 1, 'Rinka laike: dalyviai ir turtas nuo 2015 m.', 'Kiekvieno ketvirčio dalyviai, grynieji aktyvai, turtas vienam dalyviui, svertinė grąža, investicinis prieaugis; dalyviai pagal grupes.', 'Market over time: participants and assets since 2015', 'Participants, net assets, assets per participant, weighted return and investment gain each quarter; participants by group.', 'dalyvių skaičius istorija 2015 reforma'],
  ['home', 'index', 'mgTitle', 't', 1, 'Valdytojų rinkos dalys', 'Kiekvieno valdytojo dalyviai, turtas, rinkos dalis ir jų pokyčiai per ketvirtį ir metus; rinkos dalis laike.', 'Manager market shares', 'Each manager’s participants, assets, market share and their change over the quarter and year; share over time.', 'rinkos dalis valdytojai dalyviai'],
  ['home', 'index', 'fdTitle', 't', 1, 'Fondai pagal LB grupes', 'Kiekvieno ketvirčio fondų dalyviai, turtas, grąžos ir LB svertinis grupės vidurkis – nuo 2015 m.', 'Funds by Bank of Lithuania group', 'Each quarter’s fund participants, assets, returns and the Bank of Lithuania weighted group average – since 2015.', 'lb grupės vidurkis fondai grąža dalyviai'],
  ['home', 'review', '', 'x', 1, 'Mėnesio apžvalga', 'Praėjusio mėnesio rezultatai: valdytojai, grupių lyderiai, kas keitė turtą, III pakopos lyderiai.', 'Monthly review', 'Last month: managers, group leaders, what changed assets, pillar III leaders.', 'mėnuo ketvirtis apžvalga'],
  ['home', 'ops', '', 'g', 0, 'Duomenų kalendorius', 'Kada kokie duomenys atkeliavo, kas nepavyko, kas laukia ateityje ir ką reikia įkelti ranka.', 'Data calendar', 'When data arrived, what failed, what is coming and what has to be uploaded by hand.', 'būsena atnaujinimas klaidos kalendorius'],
  ['home', 'ops', 'hArr', 't', 1, 'Kada valdytojai paskelbia vertes', 'Kiekvieno valdytojo vertės paskelbimo laikas per paskutines dienas ir įprastas laikas.', 'When managers publish values', 'Publication time of each manager’s values over recent days and the usual time.', 'laikas skelbimas'],
  ['results', 'performance', 'hMarket', 't', 1, 'Visa rinka: grąža ir vieta', 'Visi fondai viename vaizde: eilutės – amžiaus grupės, stulpeliai – valdytojai; grąža, vieta, skirtumas nuo konkurentų, metinė grąža. Savos datos.', 'Whole market: return and rank', 'All funds in one view: rows – age groups, columns – managers; return, rank, relative, annualised. Custom dates.', 'grąža vieta reitingas heatmap mediana svertinis'],
  ['results', 'performance', 'hOv', 't', 1, 'Bendras reitingas', 'Kiek kartų kiekvienas valdytojas buvo 1-as ar 2-as per visas grupes ir laikotarpius.', 'Overall ranking', 'How often each manager ranked 1st or 2nd across all groups and periods.', 'reitingas vieta'],
  ['results', 'performance', 'hFund', 'g', 1, 'Fondų palyginimas grafike', 'Pasirinktos grupės fondų vertės kreivės, galima pridėti MSCI ir S&P 500 indeksus.', 'Fund comparison chart', 'Value lines of the chosen group’s funds, with MSCI and S&P 500 indices.', 'grafikas linija indeksas msci sp500'],
  ['results', 'performance', 'hBar', 'g', 0, 'Laikotarpio grąža (juostos)', 'Vienos grupės fondų ir indeksų grąža, surikiuota nuo didžiausios.', 'Period return (bars)', 'One group’s funds and indices, sorted by return.', 'juostos'],
  ['results', 'performance', 'hDd', 'g', 1, 'Kilimas ir kritimas', 'Didžiausias kritimas nuo piko ir kilimas nuo dugno kiekvienam fondui.', 'Rise and fall', 'Largest drawdown and run-up for each fund.', 'drawdown kritimas rizika'],
  ['results', 'performance', 'hMetrics', 't', 1, 'Rezultatų rodikliai', 'Grąža, metinė grąža, svyravimas, didžiausias kritimas pasirinktai grupei.', 'Performance metrics', 'Return, annualised return, volatility, max drawdown for the chosen group.', 'svyravimas volatility rodikliai'],
  ['results', 'performance', 'hRisk', 't', 1, 'Sharpe pagal grupes', 'Grąžos ir rizikos santykis kiekvienam valdytojui kiekvienoje grupėje, su vidutine laikotarpio €STR.', 'Sharpe by group', 'Return-to-risk ratio for each manager in each group, using the period-average €STR.', 'sharpe rizika estr'],
  ['results', 'performance', 'Papildomi rodikliai', 't', 1, 'Papildomi rodikliai', 'Sharpe, geriausia ir blogiausia diena, mėnuo, metai, teigiamų mėnesių dalis.', 'Advanced metrics', 'Sharpe, best and worst month, share of positive months.', 'sharpe geriausias blogiausias geriausia blogiausia mėnuo best worst month'],
  ['results', 'performance', 'hYM', 't', 1, 'Kalendorinių metų grąža', 'Kiekvienų metų grąža kiekvienam fondui.', 'Calendar-year returns', 'Each year’s return for each fund.', 'metai kalendoriniai geriausi blogiausi metai best worst year annual'],
  ['results', 'performance', 'hYM', 't', 1, 'Slenkanti grąža', 'Grąža per paskutinius 1, 3, 6, 12, 36, 60 mėn. ir slenkančių 1 metų statistika.', 'Rolling returns', 'Return over the last 1–60 months and rolling 1-year statistics.', 'slenkanti rolling'],
  ['results', 'performance', 'hOv', 't', 1, 'Vieta pagal laikotarpį', 'Vienos grupės valdytojų vietos skirtingais laikotarpiais.', 'Rank by period', 'One group’s manager ranks over different periods.', 'vieta laikotarpis'],
  ['results', 'performance', 'hYM', 't', 1, 'Mėnesių grąžos šilumos žemėlapis', 'Kiekvieno mėnesio grąža spalvomis – matyti geri ir blogi mėnesiai.', 'Monthly heat map', 'Every month’s return in colour – good and bad months at a glance.', 'mėnesiai heatmap'],
  ['results', 'performance3', '', 'g', 1, 'III pakopa: grafikai, rizika, kalendoriniai metai', 'Tie patys įrankiai kaip II pakopai: fondų palyginimo grafikas, rodikliai, Sharpe, kritimai, kalendoriniai metai, mėnesių grąža – fondai lyginami savo kategorijoje.', 'Pillar III: charts, risk, calendar years', 'The same tools as for pillar II: comparison chart, metrics, Sharpe, drawdowns, calendar years, monthly returns – funds compared within their category.', 'iii trečia pakopa savanoriška voluntary sharpe kalendoriniai'],
  ['results', 'performance3', 'hMarket', 't', 1, 'III pakopa: visi fondai', 'Obligacijų, mišraus investavimo ir akcijų fondai: grąža, vieta kategorijoje, svyravimas.', 'Pillar III: all funds', 'Bond, mixed and equity funds: return, rank in category, volatility.', 'iii trečia pakopa obligacijų akcijų mišrūs'],
  ['results', 'performance', 'hFund', 'g', 0, 'Visų grupių grafikai greta', 'Linijinės grąžų diagramos, pasirinkus „Visi fondai“: kiekvienos grupės fondų grąžos linijos greta.', 'All groups’ charts side by side', 'Return line charts with “All funds” chosen: each group’s fund return lines side by side.', 'grafikai grupės apžvalga kategorijų'],
  ['mgr', 'manager', '10 didžiausių', 't', 1, '10 didžiausių pozicijų', 'Kiekvieno valdytojo ar fondo didžiausios investicijos ir jų dalis portfelyje.', 'Top 10 holdings', 'Each manager’s or fund’s largest investments and their share of the portfolio.', 'top 10 top10 didžiausios pozicijos holdings largest'],
  ['mgr', 'manager', '', 'p', 1, 'Valdytojo ir fondo kortelė', 'Vieno valdytojo II ir III pakopos fondai, vieta grupėje, turtas, portfelis, didžiausios pozicijos.', 'Manager and fund profile', 'One manager’s pillar II and III funds, rank, assets, portfolio, top holdings.', 'valdytojas fondas kortelė'],
  ['pf', 'portfolios', 'ovTitle', 't', 1, 'Ketvirčio pokyčiai portfeliuose', 'Kas pasikeitė per ketvirtį pas kiekvieną valdytoją, kuo išsiskiria fondai (randama automatiškai), pasirinktų fondų palyginimas.', 'Quarter changes in portfolios', 'What changed in the quarter for each manager, what makes funds stand out (found automatically), comparison of chosen funds.', 'ketvirtis pokyčiai išskirtinumai palyginimas'],
  ['pf', 'portfolios', '', 't', 1, 'Viskas apie vieną fondą', 'Ką fondas turi: pozicijos, turto rūšys, regionai, ką dengia portfelis.', 'Everything about one fund', 'What a fund holds: positions, asset classes, regions, coverage.', 'portfelis pozicijos akcijos obligacijos isin'],
  ['pf', 'portfolios', 'Palyginimas grupėje', 't', 1, 'Portfelių palyginimas grupėje', 'Kas lemia skirtumus tarp tos pačios grupės fondų: akcijų dalis, regionai, alternatyvos.', 'Portfolio comparison in a group', 'What drives differences between funds of a group: equity share, regions, alternatives.', 'palyginimas skirtumai'],
  ['pf', 'portfolios', 'Palyginimas grupėje', 't', 1, 'Auksas ir kitos temos portfeliuose', 'Kiek kiekvienas fondas turi aukso fondų, tvarių (SFDR 8/9) ir indeksinių investicijų.', 'Gold and other themes', 'How much gold funds, sustainable (SFDR 8/9) and index investments each fund holds.', 'gold auksas sfdr tvarios esg indeksiniai index'],
  ['pf', 'portfolios', 'Kiek panašūs', 't', 0, 'Kiek panašūs valdytojų portfeliai', 'Bendros pozicijos ir panašus profilis tarp valdytojų, %.', 'How similar portfolios are', 'Common holdings and similar profile between managers, %.', 'panašumas bendros pozicijos'],
  ['pf', 'portfolios', 'Didžiausi ketvirčio', 't', 1, 'Didžiausi ketvirčio pokyčiai', 'Ką valdytojai pirko ir pardavė per ketvirtį.', 'Biggest quarterly changes', 'What managers bought and sold in the quarter.', 'pirkimai pardavimai pokyčiai'],
  ['pf', 'portfolios', 'Alternatyvios', 't', 1, 'Alternatyvios investicijos', 'Privatus kapitalas, nekilnojamasis turtas ir kitos alternatyvos pagal fondą.', 'Alternative investments', 'Private equity, real estate and other alternatives by fund.', 'privatus kapitalas nt alternatyvos'],
  ['pf', 'aum', '', 'g', 1, 'Fondų turtas (AUM)', 'Kiek turto valdo kiekvienas valdytojas ir fondas, rinkos dalys ir pokyčiai.', 'Fund assets (AUM)', 'Assets per manager and fund, market shares and changes.', 'turtas aum rinkos dalis'],
  ['pf', 'aum', 'Kas keitė turtą', 'g', 1, 'Grąža ir kitas turto pokytis', 'Turto pokytis išskaidytas: grąža, reformos išmokos ir kitas pokytis.', 'Return and other asset change', 'Asset change split into return, reform payouts and other change.', 'srautai įmokos'],
  ['pf', 'aum', 'Išmokėjimai', 't', 1, 'Pensijų reformos išmokėjimai', 'Kiek ir kada išmokėta pagal reformą kiekvienam fondui.', 'Pension reform payouts', 'How much was paid out under the reform and when, per fund.', 'reforma išmokos'],
  ['rep', 'reports', 'Grąža nuo 2019', 't', 1, 'Grąža nuo 2019 m.', 'Kiekvienų metų ir laikotarpio grąža ataskaitų formatu.', 'Returns since 2019', 'Each year’s and period return in report format.', 'metai ataskaita'],
  ['rep', 'reports', 'Mėnesių grąža', 't', 1, 'Mėnesių grąža', 'Šių metų kiekvieno mėnesio grąža visiems fondams.', 'Monthly returns', 'This year’s monthly returns for all funds.', 'mėnesiai'],
  ['rep', 'reports', 'Rezultatų rodikliai', 't', 1, 'Rezultatų rodikliai (KPI)', 'Grąža, lyginamasis indeksas, standartinis nuokrypis – kaip Lietuvos banko lentelėse.', 'Performance KPI', 'Return, benchmark, standard deviation – as in Bank of Lithuania tables.', 'kpi lb lentelės'],
  ['rep', 'reports', 'Pusmečio ataskaitos', 't', 1, 'Pusmečio ataskaitų lentelės', 'Mokesčiai, rizikingas turtas, tvarios investicijos, portfelio sudėtis, regionai.', 'Semi-annual report tables', 'Fees, risky assets, sustainable investments, portfolio, regions.', 'pusmetis sfdr mokesčiai'],
  ['rep', 'reports', 'KID', 't', 1, 'KID veiklos rezultatų scenarijai', 'SEB fondų scenarijai: kaip PID ir pagal reglamentą.', 'KID performance scenarios', 'SEB fund scenarios: as in the KID and per the regulation.', 'kid pid scenarijai'],
  ['jr', 'journey', '', 'c', 1, 'Pensijos sudėtis ir istorija', 'Kiek sukaupta nuo pirmos įmokos, kaip augo turtas, Sodros anuitetas.', 'Pension composition and history', 'Savings since the first contribution, asset growth, Sodra annuity.', 'kaupimas įmokos anuitetas'],
  ['jr', 'journey', 'Ateities scenarijai', 'c', 1, 'Ateities scenarijai', 'Kokios pensijos galima tikėtis: Sodra, LB, tik kaupimas.', 'Future scenarios', 'What pension to expect: Sodra, BoL, savings only.', 'ateitis pakeitimo norma'],
  ['jr', 'journey', 'Mokesčių poveikis', 'c', 0, 'Mokesčių poveikis santaupoms', 'Kiek valdymo mokestis sumažina santaupas per laiką.', 'Effect of fees on savings', 'How much the management fee reduces savings over time.', 'mokesčiai'],
  ['jr', 'journey', 'pickTitle', 'c', 1, 'Kurį fondą rinktis?', 'Pagal gimimo metus ir pakopą: visi palyginami fondai įvertinami balais (grąža, pastovumas, rizika, kritimai, mokestis) ir surikiuojami.', 'Which fund to choose?', 'By year of birth and pillar: comparable funds scored on return, consistency, risk, falls and fee, and ranked.', 'geriausias fondas rinktis rekomendacija best fund choose pick kurį'],
  ['help', 'apie', '', 'm', 0, 'Metodika ir šaltiniai', 'Iš kur kiekvienas duomuo, kaip skaičiuojama, žinomi apribojimai.', 'Methodology and sources', 'Where each figure comes from, how it is computed, known limitations.', 'metodika formulės'],
  ['help', 'apie', 'sources', 't', 0, 'Duomenų šaltiniai ir atnaujinimas', 'Visi šaltiniai, kada atnaujinami, rankinio atnaujinimo tvarkaraštis.', 'Data sources and updates', 'All sources, update schedule, manual update calendar.', 'šaltiniai'],
  ['help', 'apie', 'reliability', 't', 0, 'Kas nutinka, jei šaltinis neveikia', 'Atsarginis planas kiekvienam duomeniui.', 'If a source fails', 'Backup plan for each data source.', 'atsarginis patikimumas'],
  ['help', 'apie', 'glossary', 'd', 0, 'Žodynėlis', 'Visi terminai paprastais žodžiais.', 'Glossary', 'All terms in plain words.', 'terminai'],
];
const qNorm = s => String(s).toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}&]+/gu, ' ').trim();
function catalogItems() {
  const L = lang === 'lt', out = CATALOG.map(([s, p, go, k, xl, lt, ld, et, ed, kw]) => ({ s, url: `${p}.html${go ? '#go=' + encodeURIComponent(go) : ''}`, k, xl: !!xl, t: L ? lt : et, d: L ? ld : ed, kw: `${kw || ''} ${L ? et + ' ' + ed : lt + ' ' + ld}` }));   // ieškoma abiem kalbomis
  ['ALLIANZ', 'ARTEA', 'GOINDEX', 'LUMINOR', 'SEB', 'SWEDBANK'].forEach(id => {
    const nm = id === 'SEB' ? 'SEB' : id.charAt(0) + id.slice(1).toLowerCase();
    out.push({ s: 'mgr', url: `manager.html#${id}`, k: 'p', xl: true, t: nm, d: L ? `${nm}: II ir III pakopos fondai, grąža ir vieta grupėje, turtas, portfelis.` : `${nm}: pillar II and III funds, return and rank, assets, portfolio.`, kw: 'valdytojas manager' });
  });
  (typeof GLOSS !== 'undefined' ? GLOSS : []).forEach(g => { const [t, d] = L ? g.lt : g.en, o = L ? g.en : g.lt; out.push({ s: 'help', url: 'apie.html#go=glossary', k: 'd', xl: false, t, d, kw: o.join(' '), term: true }); });
  if (typeof QIDX !== 'undefined') {           // fondai ir naujausio ketvirčio investicijos (data_search.js)
    const cat = { bond: L ? 'obligacijų' : 'bond', mixed: L ? 'mišraus investavimo' : 'mixed', equity: L ? 'akcijų' : 'equity' }, ty = { e: L ? 'Akcija' : 'Stock', b: L ? 'Obligacija' : 'Bond', f: L ? 'Fondas / ETF' : 'Fund / ETF' };
    QIDX.forEach(r => {
      if (r[0] === 'n') out.push({ s: 'home', url: r[4], k: 'n', xl: false, t: r[1], d: `${r[2]} · ${r[3]} · ${r[5]}`, kw: r[6], sub: true, news: true, ext: true, date: r[2] });
      else if (r[0] === 'b') out.push({ s: 'baltic', url: r[4], k: 'f', xl: false, t: r[1], d: L ? `${({ LV: 'Latvijos', EE: 'Estijos' })[r[3]]} ${r[2]} pakopos fondas · ${r[6]}` : `${({ LV: 'Latvian', EE: 'Estonian' })[r[3]]} pillar ${r[2]} fund · ${r[6]}`, kw: r[5], sub: true });   // Baltijos šalių fondai (auditas 2026-10-21)
      else if (r[0] === 'f') out.push({ s: 'mgr', url: r[4], k: 'f', xl: true, t: r[1], d: r[2] === 'II' ? (L ? `II pakopos fondas · grupė ${r[3]}` : `Pillar II fund · group ${r[3]}`) : (L ? `III pakopos ${cat[r[3]] || ''} fondas` : `Pillar III ${cat[r[3]] || ''} fund`), kw: r[5], sub: true });
      else out.push({ s: 'pf', url: r[5], k: 's', xl: false, t: r[1], d: `${ty[r[2]] || ''} · ${L ? 'laiko' : 'held by'}: ${r[3].join(', ')} · ${L ? 'iki' : 'up to'} ${num(r[4], 1)} % ${L ? 'fondo' : 'of a fund'}`, kw: r[6], sub: true, sec: true });
    });
  }
  return out;
}
function qSearch(q) {
  const toks = qNorm(q).split(' ').filter(Boolean); if (!toks.length) return [];
  const T_ = T();
  return catalogItems().map(it => {
    const tt = qNorm(it.t), hay = qNorm(`${it.t} ${it.d} ${it.kw} ${T_.secNav[it.s] || ''}`);
    if (!toks.every(x => hay.includes(x))) return null;
    const ws = tt.split(' ');
    let sc = toks.reduce((a, x) => a + (ws.includes(x) ? 3 : 0) + (tt.startsWith(x) ? 6 : ws.some(w => w.startsWith(x)) ? 4 : tt.includes(x) ? 3 : 1), 0) - (it.term ? 1.5 : 0) - (it.news ? 2.5 : it.sec ? 2 : it.sub ? 1 : 0) + (it.news ? (it.date > '2026' ? 0.4 : 0) : 0);
    return { it, sc };
  }).filter(Boolean).sort((a, b) => b.sc - a.sc).filter((x, i, a) => (!x.it.sec || a.slice(0, i).filter(y => y.it.sec).length < 8) && (!x.it.news || a.slice(0, i).filter(y => y.it.news).length < 5)).slice(0, 16).map(x => x.it);
}
function searchUI() {
  const box = document.getElementById('q'), pn = document.getElementById('qPanel'); if (!box) return;
  let cat = (SECTIONS.find(s => s.pages.includes(document.body.dataset.page)) || SECTIONS[1]).id, sel = 0, list = [];
  const kind = it => `<span class="qk">${T().qKind[it.k] || ''}</span>${it.xl ? '<span class="qx">Excel</span>' : ''}`;
  const row = (it, i) => `<a class="qi${i === sel ? ' on' : ''}" href="${hEsc(it.url)}" data-i="${i}"${it.ext ? ' target="_blank" rel="noopener noreferrer"' : ''}><span class="qt">${hEsc(it.t)} ${kind(it)}</span><span class="qd">${hEsc(it.d)}</span><span class="qs">${hEsc(T().secNav[it.s] || '')}</span></a>`;
  const draw = () => {
    const t = T(), q = box.value.trim();
    if (q) {
      list = qSearch(q);
      const nws = list.some(x => x.news) ? `<a class="qi qmore" href="index.html#go=nwTitle&nwq=${encodeURIComponent(q)}"><span class="qt">${hEsc(t.qNews(q))}</span></a>` : '';
      pn.innerHTML = `<div class="qres"><div class="qh">${hEsc(t.qFound(q))}</div>${list.length ? list.map(row).join('') + nws : `<p class="qnone">${t.qNone}</p>`}</div>`;
    } else {
      const all = catalogItems().filter(x => !x.term && !x.sub), secs = [...SECTIONS.map(s => s.id), 'help'];
      list = all.filter(x => x.s === cat);
      pn.innerHTML = `<div class="qcats"><div class="qh">${t.qCat}</div>${secs.map(s => `<button type="button" class="qc${s === cat ? ' on' : ''}" data-c="${s}"><span>${t.secNav[s]}</span><small>${all.filter(x => x.s === s).length}</small></button>`).join('')}<p class="qhint">${t.qHint}</p></div>`
        + `<div class="qres">${list.map(row).join('')}</div>`;
      pn.querySelectorAll('.qc').forEach(b => b.onmouseenter = b.onclick = () => { cat = b.dataset.c; sel = 0; draw(); });
    }
    pn.querySelectorAll('.qi').forEach(a => a.onmouseenter = () => { sel = +a.dataset.i; pn.querySelectorAll('.qi').forEach(x => x.classList.toggle('on', x === a)); });
  };
  const show = on => { pn.hidden = !on; box.setAttribute('aria-expanded', on); if (on) draw(); };
  box.placeholder = T().qPh; box.setAttribute('aria-label', T().qPh);
  const loadIdx = () => { if (typeof QIDX !== 'undefined' || loadIdx.on) return; loadIdx.on = 1; const s = document.createElement('script'); s.src = 'data_search.js?h=' + new Date().toISOString().slice(0, 13).replace(/\D/g, ''); s.onload = () => { if (!pn.hidden) draw(); }; document.head.append(s); };
  box.addEventListener('focus', () => { loadIdx(); show(true); });
  box.addEventListener('input', () => { sel = 0; show(true); });
  box.addEventListener('keydown', e => {
    if (e.key === 'Escape') { box.blur(); show(false); }
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, Math.min(list.length - 1, sel + (e.key === 'ArrowDown' ? 1 : -1))); draw(); }
    else if (e.key === 'Enter' && list[sel]) { if (list[sel].ext) open(list[sel].url, '_blank', 'noopener'); else location.href = list[sel].url; show(false); }
  });
  document.addEventListener('click', e => { if (!e.target.closest('.srch')) show(false); });
  document.addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); box.focus(); } });
  pn.addEventListener('click', e => { const a = e.target.closest('a.qi'); if (a && a.getAttribute('href').split('#')[0] === location.pathname.split('/').pop()) setTimeout(goTo, 50); });
}
/* „#go=…“ – nuveda prie elemento pagal id arba antraštės pradžią ir trumpai jį paryškina */
function goTo() {
  let g = null; try { g = new URLSearchParams(location.hash.slice(1)).get('go'); } catch (e) {}
  if (!g) return;
  const find = () => { const byId = document.getElementById(g); if (byId) return byId;
    const n = qNorm(g); return [...document.querySelectorAll('h2, h3, .group-h')].find(h => h.offsetParent !== null && qNorm(h.textContent).startsWith(n)); };
  let tries = 0;
  const find0 = find;
  const go = () => { const el = document.getElementById(g) || [...document.querySelectorAll('h2, h3, .group-h')].find(h => qNorm(h.textContent).startsWith(qNorm(g))) || find0();
    if (el && hasTabs() && paneOf(el)) showTab(paneOf(el), true);
    if (!el || !el.offsetParent) { if (++tries < 20) setTimeout(go, 250); return; }
    el.scrollIntoView({ block: 'start', behavior: 'smooth' }); const box = el.closest('section, .card') || el; box.classList.add('goflash'); setTimeout(() => box.classList.remove('goflash'), 2200); };
  setTimeout(go, 400);
}
addEventListener('hashchange', goTo);
addEventListener('hashchange', () => { let k = null; try { k = new URLSearchParams(location.hash.slice(1)).get('tab'); } catch (e) {} if (k && document.querySelector(`[data-tab="${k}"]`)) showTab(k, true); });

/* Excel pagalbininkai: stulpelio raidė (0 → A), data (dienos nuo 1970 → Excel), formulė su apskaičiuota reikšme */
const xlCol = n => { let s = ''; n++; while (n) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = (n - m - 1) / 26; } return s; };
const xlDate = d => ({ t: 'n', v: d + 25569, z: 'yyyy-mm-dd' });
const xlF = (f, v, z) => ({ t: 'n', f, v: v == null || !isFinite(v) ? 0 : v, z });
/* ---------- Excel skaičiavimai auditui: kiekvienas lentelės langelis = pabaigos vieneto vertė ÷ pradžios vieneto vertė − 1 ----------
   o.rows: [{ label, cells: [{ f, name, ia, ie, col, years?, note? } | null], extra?: [reikšmė % | {langelis} | (eilutė, pirmas, paskutinis stulpelis) => langelis], calcOnly? }];
   calcOnly – eilutė tik lape „Skaičiavimai“ (pvz. konkurentai vietai skaičiuoti); o.cols – stulpelių pavadinimai.
   Lapai: „Rezultatas“ (formulės į „Skaičiavimai“), „Skaičiavimai“ (vienas langelis – viena eilutė), „Vertės“ (valdytojų vieneto vertės), „Metodika“. */
function pairBook(o) {
  const L = lang === 'lt', SC = L ? 'Skaičiavimai' : 'Calculations', SV = L ? 'Vertės' : 'Values', q = s => `'${s}'`;
  const fl = [], names = [], fi = (f, n) => { let i = fl.indexOf(f); if (i < 0) { fl.push(f); names.push(n); i = fl.length - 1; } return i; };
  const hdr = L ? ['Eilutė', 'Stulpelis', 'Fondas / indeksas', 'Pradžios vertės data', 'Pradžios vieneto vertė', 'Pabaigos vertės data', 'Pabaigos vieneto vertė', 'Grąža', 'Metai', 'Metinė grąža', 'Pastaba']
    : ['Row', 'Column', 'Fund / index', 'Start value date', 'Start unit value', 'End value date', 'End unit value', 'Return', 'Years', 'Annualized return', 'Note'];
  const step = L ? ['', '', '', 'Paskutinė vertė laikotarpio pradžios dieną ar prieš ją', '= vertė iš lapo „Vertės“ tą dieną', 'Paskutinė vertė iki laikotarpio pabaigos', '= vertė iš lapo „Vertės“ tą dieną', '= G ÷ E − 1', 'Tik metinei grąžai', '= (1 + H) ^ (1 ÷ I) − 1', '']
    : ['', '', '', 'Last value on or before the period start', '= value from sheet “Values” on that day', 'Last value up to the period end', '= value from sheet “Values” on that day', '= G ÷ E − 1', 'Annualized only', '= (1 + H) ^ (1 ÷ I) − 1', ''];
  const calc = [hdr, step.map(x => x ? { v: x, s: 'step' } : null)];
  const cellRef = o.rows.map(r => r.cells.map(c => {
    if (!c || c.ia < 0 || c.ie <= c.ia) return null;
    const k = fi(c.f, c.name), r_ = calc.length + 1, vc = xlCol(k + 1), V = q(SV);
    const look = (dc, val) => ({ t: 'n', f: `INDEX(${V}!${vc}:${vc},MATCH(${dc}${r_},${V}!$A:$A,0))`, v: val, z: '0.0000' });
    const ret = c.f.v[c.ie] / c.f.v[c.ia] - 1;
    calc.push([r.label, c.col, c.name, xlDate(c.f.d[c.ia]), look('D', c.f.v[c.ia]), xlDate(c.f.d[c.ie]), look('F', c.f.v[c.ie]), xlF(`G${r_}/E${r_}-1`, ret, '0.00%'),
      c.years ? { t: 'n', v: c.years, z: Number.isInteger(c.years) ? '0' : '0.00' } : null, c.years ? xlF(`(1+H${r_})^(1/I${r_})-1`, Math.pow(1 + ret, 1 / c.years) - 1, '0.00%') : null, c.note || null]);
    return { ref: `${q(SC)}!${c.years ? 'J' : 'H'}${r_}`, v: c.years ? Math.pow(1 + ret, 1 / c.years) - 1 : ret };
  }));
  /* Vertės: visos dienos tarp naudojamų datų; jei per daug (> 150 tūkst. langelių) – tik skaičiavimuose naudotos datos */
  const lo = fl.map(() => Infinity), hi = fl.map(() => -Infinity);
  calc.slice(2).forEach(r => { const k = names.indexOf(r[2]); lo[k] = Math.min(lo[k], r[3].v - 25569); hi[k] = Math.max(hi[k], r[5].v - 25569); });
  let days = [...new Set(fl.flatMap((f, k) => f.d.filter(d => d >= lo[k] && d <= hi[k])))].sort((a, b) => a - b), full = true;
  if (days.length * fl.length > 150000) { full = false; days = [...new Set(calc.slice(2).flatMap(r => [r[3].v - 25569, r[5].v - 25569]))].sort((a, b) => a - b); }
  const maps = fl.map(f => new Map(f.d.map((d, i) => [d, f.v[i]])));
  const vals = [[L ? 'Data' : 'Date', ...names], ...days.map(d => [xlDate(d), ...maps.map(m => m.has(d) ? m.get(d) : null)])];
  /* Rezultatas – ta pati lentelė kaip svetainėje, langeliai – formulės */
  const res = [[o.title], [o.cap || ''], [o.rowHdr || (L ? 'Fondas' : 'Fund'), ...o.cols, ...(o.extraCols || [])]];
  o.rows.forEach((r, i) => r.calcOnly || res.push([r.label, ...cellRef[i].map(x => x ? xlF(x.ref, x.v, '0.00%') : null), ...(r.extra || []).map(v => v == null ? null : typeof v === 'function' ? v(res.length + 1, xlCol(1), xlCol(o.cols.length)) : typeof v === 'object' ? v : { t: 'n', v: v / 100, z: '0.00%' })]));
  const meth = [[L ? 'Metodika ir šaltiniai' : 'Methodology and sources'],
    [L ? 'Kaip patikrinti' : 'How to check', L ? `Kiekvienas lentelės langelis „Rezultatas“ lape – formulė, nurodanti eilutę lape „${SC}“. Ten pradžios ir pabaigos vieneto vertės paimamos iš lapo „${SV}“ (INDEX/MATCH pagal datą), grąža = pabaigos vertė ÷ pradžios vertė − 1. Vieneto vertes galima palyginti su valdytojų svetainėse skelbiamomis.`
      : `Every cell of the “Result” sheet is a formula pointing to a row in “${SC}”. There, start and end unit values are taken from “${SV}” (INDEX/MATCH by date); return = end value ÷ start value − 1. Unit values can be compared with those published by the managers.`],
    [L ? 'Vertės' : 'Values', full ? (L ? 'Visos dienos vieneto vertės skaičiuojamu laikotarpiu.' : 'All daily unit values in the calculated period.') : (L ? 'Dėl failo dydžio – tik skaičiavimuose naudotų datų vertės (visos dienos – svetainėje, „Fondų palyginimas“).' : 'Due to file size – only the values on the dates used (daily values – on the site).')],
    [L ? 'Mokesčiai' : 'Fees', L ? 'Vieneto vertės jau po valdymo mokesčio – mokesčiai antrą kartą neatimami.' : 'Unit values are net of the management fee – fees are not deducted again.'],
    ...(o.meth || [])];
  const wb = XLSX_SHIM.utils.book_new(), add = (rows, name, w) => { const ws = XLSX_SHIM.utils.aoa_to_sheet(rows); ws['!cols'] = w; XLSX_SHIM.utils.book_append_sheet(wb, ws, name); };
  (o.pre || []).forEach(x => add(x.rows, x.name, x.w));          // pre – papildomi lapai prieš lentelę (pvz. suvestinė iš jos)
  add(res, o.resName || (L ? 'Rezultatas' : 'Result'), [{ wch: 30 }, ...Array(o.cols.length + (o.extraCols || []).length).fill({ wch: 11 })]);
  (o.post || []).forEach(x => add(x.rows, x.name, x.w));
  add(calc, SC, [{ wch: 26 }, { wch: 12 }, { wch: 32 }, { wch: 14 }, { wch: 14 }, { wch: 14 }, { wch: 14 }, { wch: 11 }, { wch: 7 }, { wch: 12 }, { wch: 30 }]);
  add(vals, SV, [{ wch: 11 }, ...names.map(() => ({ wch: 16 }))]);
  add(meth, L ? 'Metodika' : 'Methodology', [{ wch: 16 }, { wch: 110 }]);
  return { sheets: XLSX_SHIM.toXL(wb), own: true };
}

/* Bendros Edge kortelės (journey, Rezultatai ir kt.): ecCard({ sz, img, ic, ey, q, big, sub, info, vis, xt }) – xt = lentelės id, kurios Excel įrodymų failą atsisiunčia ⤓ Excel */
const EC = { cp: { lt: 'Kopijuoti', en: 'Copy', lv: 'Kopēt', et: 'Kopeeri' }, inf: { lt: 'Kaip skaičiuojama', en: 'How it is calculated', lv: 'Kā aprēķina', et: 'Kuidas arvutatakse' },
  xl: { lt: 'Excel su formulėmis', en: 'Excel with formulas', lv: 'Excel ar formulām', et: 'Excel valemitega' }, ex: { lt: 'Išskleisti / suskleisti', en: 'Expand / collapse', lv: 'Izvērst / sakļaut', et: 'Laienda / ahenda' } };
const ecT = k => EC[k][ulang] || EC[k].en;
const ecIc = n => `<span class="hgic" style="--ic:url(img/ic/${n}.svg)" aria-hidden="true"></span>`;
const ecBars = rows => { const m = Math.max(...rows.map(r => Math.abs(r[2])), 0.01), hi = rows.some(r => r[4]);   // r[4] – paryškinta eilutė (kitaip – pirma)
  return `<div class="hgbars${rows.some(r => String(r[3]).replace(/<[^>]+>/g, '').length > 13 || String(r[0]).length + String(r[3]).replace(/<[^>]+>/g, '').length > 19) ? ' lg' : ''}">${rows.map(([n, col, v, tx, h, x], i) => `<div class="r${(hi ? h : !i) ? ' top' : ''}"${x != null ? ` data-x="${x}"` : ''}><span class="n">${hEsc(n)}</span><span class="t"><i style="width:${Math.abs(v) / m * 100}%;background:${col}"></i></span><b>${tx}</b></div>`).join('')}</div>`; };
const EC_SL = {};   // slankikliai kortelėse: rakto → { lab(i), on(i) }
const ecSl = o => { EC_SL[o.k] = o.sl; return `<div class="ecsl"><input type="range" min="0" max="${o.sl.n - 1}" step="1" value="${o.sl.v}" data-ecsl="${o.k}" aria-label="${hEsc(o.sl.aria || '')}"><div class="ecslv"><span>${hEsc(o.sl.lab(0))}</span><b>${hEsc(o.sl.lab(o.sl.v))}</b><span>${hEsc(o.sl.lab(o.sl.n - 1))}</span></div></div>`; };
document.addEventListener('input', e => { const r = e.target.closest('input[data-ecsl]'); if (!r) return; const sl = EC_SL[r.dataset.ecsl]; if (!sl) return; const b = r.parentNode.querySelector('.ecslv b'); if (b) b.textContent = sl.lab(+r.value);
  clearTimeout(sl._t); sl._t = setTimeout(() => sl.on(+r.value), 60); });
const ecUpd = (k, o) => { document.querySelectorAll(`.hgc[data-k="${k}"]`).forEach(c => {   // slankiklio pakeitimas – atnaujinti kortelę vietoje
  const set = (sel, v) => { const e = c.querySelector(sel); if (e && v != null) e.innerHTML = v; };
  set('.hgb', o.big); set('.hgs', o.sub); set('.hgv:not(.ecall)', o.vis); }); };
const EC_OPEN = new Set();   // išskleistos kortelės (o.k) – išlieka perpiešiant
const ecCard = o => `<article class="hgc fg ${o.k && EC_OPEN.has(o.k) ? 'f open' : o.sz}${o.img ? ' ph' : ''}"${o.k ? ` data-k="${o.k}" data-sz="${o.sz}"` : ''}${o.xu ? ` data-xu="${o.xu}"` : ''}${o.img ? ` style="--ph:url(img/${o.img})"` : ''}>
  <header class="hgh">${ecIc(o.ic)}<span class="ey">${o.ey}</span><span class="hgt"><button type="button" class="btn ico" data-jg="cp" title="${ecT('cp')}" aria-label="${ecT('cp')}">⧉</button><button type="button" class="btn ico" data-jg="png" title="PNG" aria-label="PNG">⤓</button><button type="button" class="btn ico" data-jg="xl"${o.xt ? ` data-xt="${o.xt}"` : ''}${o.xf ? ` data-xf="${o.xf}"` : ''} title="${ecT('xl')}" aria-label="Excel">X</button><button type="button" class="btn ico" data-jg="i" title="${ecT('inf')}" aria-label="${ecT('inf')}" aria-expanded="false">i</button>${o.k ? `<button type="button" class="btn ico" data-jg="ex" title="${ecT('ex')}" aria-label="${ecT('ex')}">⤢</button>` : ''}</span></header>
  <h3 class="hgq">${o.q}</h3><div class="hgb${o.cls ? ' ' + o.cls : ''}">${o.big}</div><p class="hginfo" hidden>${o.info}</p><div class="hgv${o.visAll ? ' ecshort' : ''}">${o.vis}</div>${o.visAll ? `<div class="hgv ecall">${o.visAll}</div>` : ''}${o.sub ? `<p class="hgs">${o.sub}</p>` : ''}${o.ctl ? `<div class="ecctl">${o.ctl}</div>` : ''}${o.sl ? ecSl(o) : ''}${o.more ? `<div class="ecmore">${o.more}</div>` : ''}</article>`;
/* Analitiniuose puslapiuose kortelės neturi trukdyti įrankiams (savininkas 2026-11-11): mygtukas „Suskleisti korteles“ – viena eilutė su dideliais skaičiais; būsena įsimenama visiems puslapiams */
const ECF = { f: { lt: 'Suskleisti korteles', en: 'Collapse cards', lv: 'Sakļaut kartītes', et: 'Ahenda kaardid' }, u: { lt: 'Išskleisti korteles', en: 'Expand cards', lv: 'Izvērst kartītes', et: 'Laienda kaardid' } };
function ecFold(el) {
  if (!el) return; let on = false; try { on = localStorage.getItem('ecFold') === '1'; } catch (e) {}
  el.classList.toggle('fold', on);
  let bar = el.previousElementSibling; if (!bar || !bar.classList.contains('ecfold')) { bar = document.createElement('div'); bar.className = 'ecfold'; bar.innerHTML = '<button type="button" class="btn"></button>'; el.before(bar);
    bar.firstChild.onclick = () => { const v = !el.classList.contains('fold'); try { localStorage.setItem('ecFold', v ? '1' : '0'); } catch (e) {} document.querySelectorAll('.hg.jg[data-fold]').forEach(ecFold); }; }
  el.dataset.fold = '1'; el.classList.add('an'); bar.hidden = !el.children.length;
  bar.firstChild.textContent = (on ? '▾ ' : '▴ ') + (ECF[on ? 'u' : 'f'][ulang] || ECF[on ? 'u' : 'f'].en);
}
/* Kortelės be atskiros lentelės Excel: klausimas, atsakymas, paaiškinimas ir grafiko eilutės (mėlyni – svetainės pradiniai skaičiai), suma ir dalys – formulės */
async function ecXl(card) {
  const L = lang === 'lt', tx = q => { const n = card.querySelector(q); return n ? n.textContent.trim() : ''; }, wb = XL.book();
  const own = xlSrcLines(card);
  const rows = [[{ v: tx('.hgq'), s: 'title' }], [{ v: tx('.hgb'), s: 'b' }], [{ v: tx('.hgs'), s: 'sub' }], [{ v: tx('.hginfo'), s: 'note' }],
    ...(own ? [[{ v: L ? 'Šaltiniai ir duomenų datos' : 'Sources and data dates', s: 'b' }], ...own.map(x => [{ v: x, s: 'sub' }])] : []), [],
    [{ v: L ? 'Eilutė' : 'Row', s: 'hdr' }, { v: (L ? 'Reikšmė' : 'Value') + (card.dataset.xu ? ', ' + card.dataset.xu : ''), s: 'hdr' }, { v: L ? 'Dalis nuo sumos' : 'Share of total', s: 'hdr' }]];
  const br = [...card.querySelectorAll('.hgv:not(.ecshort) .hgbars .r, .hgv.ecshort:only-of-type .hgbars .r')].map(r => [r.querySelector('.n') ? r.querySelector('.n').textContent.trim() : '', r.dataset.x != null ? { t: 'n', v: +r.dataset.x, z: '#,##0.00' } : r.querySelector('b') ? r.querySelector('b').textContent.trim() : '']);
  if (!br.length) card.querySelectorAll('.hgbars .r').forEach(r => br.push([r.querySelector('.n') ? r.querySelector('.n').textContent.trim() : '', r.dataset.x != null ? { t: 'n', v: +r.dataset.x, z: '#,##0.00' } : r.querySelector('b') ? r.querySelector('b').textContent.trim() : '']));
  if (!br.length) card.querySelectorAll('.hgv li, .fgle span').forEach(x => br.push([x.textContent.trim(), '']));
  const r0 = rows.length + 1, r1 = r0 + br.length - 1;
  const cv = br.map(([, v]) => { if (v && typeof v === 'object') return v; const c = xlCellOf(v); return c && typeof c === 'object' ? c : { v: c }; }), tot = cv.reduce((a, o) => a + (typeof o.v === 'number' ? o.v : 0), 0);
  br.forEach(([n], i) => { const o = cv[i]; rows.push([{ v: n, s: 'b' }, { ...o, s: 'in' }, br.length > 1 && typeof o.v === 'number' && tot ? { t: 'n', f: `B${r0 + i}/SUM($B$${r0}:$B$${r1})`, v: o.v / tot, z: '0.0%', s: 'calc' } : null]); });
  if (br.length > 1) rows.push([{ v: L ? 'Suma' : 'Total', s: 'sum' }, { t: 'n', f: `SUM(B${r0}:B${r1})`, v: tot, z: (cv[0] && cv[0].z) || undefined, s: 'sum' }]);
  rows.push([], [{ v: L ? 'Mėlyni skaičiai – svetainės pradiniai duomenys (šaltinis nurodytas paaiškinime ir puslapyje); juodi – Excel formulės.' : 'Blue numbers – the site’s source figures (source in the explanation and on the page); black – Excel formulas.', s: 'note' }],
    [{ v: location.href, l: location.href, s: 'link' }]);
  XL.sheet(wb, L ? 'Kortelė' : 'Card', rows, { cols: [44, 18, 16] });
  await XL.save(wb, `${tx('.hgq').replace(/[^\p{L}\p{N}]+/gu, '_').slice(0, 50)}_${iso(Math.floor(Date.now() / DAY))}.xlsx`);
}
document.addEventListener('click', e => { const b = e.target.closest('.hgc [data-ecclick]'); if (!b) return; const t = document.querySelector(b.dataset.ecclick); if (t) t.click(); });
document.addEventListener('change', e => { const s = e.target.closest('.hgc select[data-ecsel]'); if (!s) return; const t = document.getElementById(s.dataset.ecsel); if (t) { t.value = s.value; t.dispatchEvent(new Event('change', { bubbles: true })); } });
/* Edge kortelių įrankiai puslapiuose be home.js (journey, apie): data-jg = cp / png / i */
document.addEventListener('click', async e => {
  const b = e.target.closest('.hgc [data-jg]'); if (!b) return; const card = b.closest('.hgc'), a = b.dataset.jg;
  if (a === 'i') { const p = card.querySelector('.hginfo'); p.hidden = !p.hidden; b.setAttribute('aria-expanded', !p.hidden); return; }
  if (a === 'ex') { const k = card.dataset.k, on = !card.classList.contains('open'); if (on) EC_OPEN.add(k); else EC_OPEN.delete(k);
    card.classList.toggle('open', on); card.classList.toggle('f', on); card.classList.toggle(card.dataset.sz, !on); if (on) card.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return; }
  if (a === 'xl') { b.disabled = true; try { const tb = b.dataset.xt && document.getElementById(b.dataset.xt), fn = b.dataset.xf && window[b.dataset.xf];
      if (tb) await tableBook(tb); else if (typeof fn === 'function') await fn(); else await ecXl(card); } catch (x) { console.warn(x); } finally { b.disabled = false; } return; }
  if (a === 'cp') { const txt = [card.querySelector('.ey'), card.querySelector('.hgq'), card.querySelector('.hgb'), card.querySelector('.hgs')].filter(Boolean).map(n => n.textContent.trim()).join(' – ');
    try { await navigator.clipboard.writeText(txt); b.textContent = '✓'; setTimeout(() => { b.textContent = '⧉'; }, 1500); } catch (x) { prompt('', txt); } return; }
  if (a === 'png') { const box = card.querySelector('.hgv'); try { savePng(await chartPng(box), box); } catch (x) {} }
});

/* ---------- Didžioji „herojaus“ kortelė (savininkas 2026-12-01: kaip OECD „Kiek pensijai sukaupta…“ – vienas didelis skaičius, teiginys su atsakymu,
   taškų juosta su patarimais, valdikliai kortelėje; ⧉ / PNG / Excel / (i) kaip kitose kortelėse). Naudoja .wdhero stilius (style.css).
   o: { id, ey, segs: [[vardas, [[k, tekstas]], dabartinis]], title, big (skaičius), dec, sgn, unit, badge, say, strip: { pts: [{ v, col, cls: 'b'|'me'|'f', lab, tip }], med: [v, tekstas], fmt, zero },
        stack: [[tekstas, spalva, reikšmė, užrašas]], stats: [[tekstas, reikšmė]], sl: { min, max, v, lab, aria }, info, xl: funkcijos vardas, on: (vardas, k) => {} } */
const HB = {};
const HBT = { cp: { lt: 'Kopijuoti teiginį', en: 'Copy statement', lv: 'Kopēt apgalvojumu', et: 'Kopeeri väide' }, src: { lt: 'Šaltinis ir skaičiavimas', en: 'Source and method', lv: 'Avots un aprēķins', et: 'Allikas ja arvutus' } };
const hbT = k => HBT[k][ulang] || HBT[k].en;
function heroBig(o) {
  HB[o.id] = o; o.title = String(o.title).replace(/ (%|p\. ?p\.|pp|mlrd|mln|bn|mljrd|milj|mld|€)/g, '\u00a0$1'); const s = o.strip, st = o.stack;
  let strip = '';
  if (s && s.pts.length) {
    const vs = s.pts.map(p => p.v).concat(s.med ? [s.med[0]] : [], (s.marks || []).map(m => m[0])), lo0 = Math.min(...vs), hi0 = Math.max(...vs), pad = (hi0 - lo0) * .04 || 1;
    const lo = s.zero && lo0 >= 0 ? 0 : lo0 - pad, hi = s.max != null ? Math.max(hi0, Math.min(hi0 + pad, s.max)) : hi0 + pad, X = v => (v - lo) / (hi - lo) * 100;
    const lv = [], lvl = {}; s.pts.filter(p => p.cls === 'b' && p.lab).sort((a, b) => a.v - b.v).forEach(p => { const x = X(p.v), w = (p.lab.length * 6.6 + 22) / Math.max(300, Math.min(innerWidth, 1700) - (innerWidth > 900 ? 330 : 60)) * 100; let i = 0; while (lv[i] != null && x - lv[i] < w) i++; lv[i] = x; lvl[p.v + '|' + p.lab] = i; });
    const nl = lv.length;
    const dots = s.pts.slice().sort((a, b) => a.v - b.v).map(p => { const x = X(p.v), lab = /\b(b|me)\b/.test(p.cls || '') && p.lab, L = lvl[p.v + '|' + p.lab];
      return `<span class="wddot ${p.cls || ''}${x > 80 ? ' tr' : x < 15 ? ' tl' : ''}" style="left:${x.toFixed(2)}%;${p.col ? `--c:${p.col}` : ''}" data-tip="${hEsc(p.tip || '')}" tabindex="0">${lab ? `<em${L != null ? ` style="top:${22 + L * 22}px"` : ''}>${hEsc(p.lab)}</em>` : ''}</span>`; }).join('');
    const marks = (s.marks || []).map(([v, l, c]) => `<span class="wdmed hbmk" style="left:${X(v).toFixed(2)}%;${c ? `border-color:${c}` : ''}"><em${c ? ` style="color:${c}"` : ''}>${hEsc(l)}</em></span>`).join('');
    strip = `<div class="wdstrip" role="img" aria-label="${hEsc(o.title)}">${dots}${marks}${s.med ? `<span class="wdmed" style="left:${X(s.med[0]).toFixed(2)}%"><em>${hEsc(s.med[1])}</em></span>` : ''}${lo < 0 && hi > 0 ? `<span class="hbzero" style="left:${X(0).toFixed(2)}%"></span>` : ''}</div>
      <div class="wdax" style="margin-top:${40 + Math.max(0, nl - 1) * 22}px"><span>${hEsc(s.fmt(lo))}</span><span>${hEsc(s.fmt(hi))}</span></div>`;
  }
  if (st && st.length) { const tot = st.reduce((a, r) => a + r[2], 0) || 1;
    strip += `<div class="hbstack" role="img" aria-label="${hEsc(o.title)}">${st.map(([l, c, v, tx], i) => `<i style="--w:${(v / tot * 100).toFixed(3)}%;--c:${c};animation-delay:${i * 60}ms" data-tip="${hEsc(`${l}: ${tx}`)}" tabindex="0">${v / tot > .07 ? `<em>${hEsc(l)}<b>${hEsc(tx)}</b></em>` : ''}</i>`).join('')}</div>`; }
  const segs = (o.segs || []).map(([n, opts, cur]) => `<div class="seg wdseg" role="group" data-hb="${o.id}" data-n="${n}">${opts.map(([k, l]) => `<button type="button" data-k="${k}" aria-pressed="${k === cur}">${hEsc(l)}</button>`).join('')}</div>`).join('');
  const bigS = o.big == null ? '–' : hbFmt(o.big, o.dec, o.sgn);
  return `<section class="wdhero hbig" id="hb_${o.id}"${o.tone ? ` data-tone="${o.tone}"` : ''}>
    <div class="wdtop"><span class="ey">${hEsc(o.ey).toUpperCase()}</span>${segs}<span class="hbtools"><button type="button" class="btn ico" data-hbt="cp" title="${hbT('cp')}" aria-label="${hbT('cp')}">⧉</button><button type="button" class="btn ico" data-hbt="png" title="PNG" aria-label="PNG">⤓</button>${o.xl ? `<button type="button" class="btn ico" data-hbt="xl" title="Excel" aria-label="Excel">X</button>` : ''}<button type="button" class="btn ico" data-hbt="i" title="${hbT('src')}" aria-label="${hbT('src')}" aria-expanded="false">i</button></span></div>
    <h2 class="wdq hbq">${hEsc(o.title)}</h2>
    <div class="wdbig"><b data-to="${o.big == null ? '' : o.big}" data-dec="${o.dec ?? 2}" data-sgn="${o.sgn ? 1 : ''}">${bigS}</b><span>${hEsc(o.unit || '')}</span>${o.badge ? `<i class="wdrank">${hEsc(o.badge)}</i>` : ''}</div>
    ${o.say ? `<p class="wdsay">${hEsc(o.say)}</p>` : ''}
    ${strip}
    ${o.stats && o.stats.length ? `<div class="hbstats">${o.stats.map(([l, v]) => `<div><span>${hEsc(l)}</span><b>${hEsc(v)}</b></div>`).join('')}</div>` : ''}
    ${o.sl && o.sl.max > o.sl.min ? `<label class="wdyr">${hEsc(o.sl.aria || '')} <input type="range" min="${o.sl.min}" max="${o.sl.max}" step="1" value="${o.sl.v}" data-hbsl="${o.id}"><b>${hEsc(o.sl.lab(o.sl.v))}</b></label>` : ''}
    <p class="hbinfo" hidden>${hEsc(o.info || '')}</p>
  </section>`;
}
const hbFmt = (v, dec = 2, sgn) => (v < 0 ? '−' : sgn && v > 0 ? '+' : '') + num(Math.abs(v), dec);
function heroCount(el) {                     // didysis skaičius „atskaičiuoja“ (be judesio, jei naršyklė to prašo)
  const b = el && el.querySelector('.wdbig b[data-to]'), to = b && b.dataset.to !== '' ? +b.dataset.to : null; if (to == null || !isFinite(to)) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const dec = +b.dataset.dec, sg = !!b.dataset.sgn, t0 = performance.now(), D = 900;
  const f = now => { const p = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - p, 3); b.textContent = hbFmt(to * e, dec, sg); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f);
}
function heroMount(host, o, where = 'prepend', anim = true) {   // įdėti / pakeisti herojų; skaičius atskaičiuoja tik pirmą kartą
  if (!host) return; let el = document.getElementById('hb_' + o.id); const first = !el, w = document.createElement('div'); w.innerHTML = heroBig(o); const n = w.firstElementChild;
  if (el) el.replaceWith(n); else if (where === 'before') host.before(n); else if (where === 'after') host.after(n); else host.prepend(n);
  if (first && anim) heroCount(n);
}
document.addEventListener('click', async e => {
  const b = e.target.closest('.hbig .wdseg button'); if (b) { const g = b.parentNode, o = HB[g.dataset.hb]; if (o && o.on) o.on(g.dataset.n, b.dataset.k); return; }
  const t = e.target.closest('.hbig [data-hbt]'); if (!t) return; const sec = t.closest('.hbig'), o = HB[sec.id.slice(3)], a = t.dataset.hbt;
  if (a === 'i') { const p = sec.querySelector('.hbinfo'); p.hidden = !p.hidden; t.setAttribute('aria-expanded', !p.hidden); return; }
  if (a === 'cp') { const txt = [o.title, o.say, o.info].filter(Boolean).join(' ') + ' ' + location.href;
    try { await navigator.clipboard.writeText(txt); t.textContent = '✓'; setTimeout(() => { t.textContent = '⧉'; }, 1500); } catch (x) { prompt('', txt); } return; }
  if (a === 'xl') { t.disabled = true; try { const fn = typeof o.xl === 'function' ? o.xl : window[o.xl]; if (fn) await fn(); } catch (x) { console.warn(x); } finally { t.disabled = false; } return; }
  if (a === 'png') { try { const bl = await heroPng(sec), l = document.createElement('a'); l.href = URL.createObjectURL(bl); l.download = (o.title.replace(/[^\p{L}\p{N}]+/gu, '_').slice(0, 60) || 'kortele') + '.png'; l.click(); setTimeout(() => URL.revokeObjectURL(l.href), 2000); } catch (x) { console.warn(x); } }
});
document.addEventListener('input', e => { const r = e.target.closest('input[data-hbsl]'); if (!r) return; const o = HB[r.dataset.hbsl]; if (!o || !o.sl) return;
  r.nextElementSibling.textContent = o.sl.lab(+r.value); clearTimeout(o._t); o._t = setTimeout(() => { o.sl.on(+r.value); const n = document.querySelector(`input[data-hbsl="${o.id}"]`); if (n) n.focus(); }, 80); });
function heroPng(sec) {                      // herojus → PNG: kopija su įterptais apskaičiuotais stiliais (be įrankių)
  const W = Math.ceil(sec.getBoundingClientRect().width), H = Math.ceil(sec.getBoundingClientRect().height), cl = sec.cloneNode(true);
  const src = [sec, ...sec.querySelectorAll('*')], dst = [cl, ...cl.querySelectorAll('*')];
  src.forEach((s, i) => { const cs = getComputedStyle(s), d = dst[i]; let txt = ''; for (const p of cs) txt += `${p}:${cs.getPropertyValue(p)};`; d.setAttribute('style', txt + 'animation:none;transition:none;'); });
  cl.querySelectorAll('.hbtools, .wdseg, .wdyr, .hbnopng').forEach(x => x.remove()); cl.style.margin = '0';
  const wrap = document.createElement('div'); wrap.appendChild(cl); return htmlPng(wrap, W, H);
}
/* Didieji kortelių skaičiai „atskaičiuoja“, kai kortelė pasirodo ekrane (tik skaičiaus dalis; tekstas – nekinta) */
(() => {
  if (!('IntersectionObserver' in window) || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  const re = /^([^\d−+-]*)([−+-]?)(\d{1,3}(?:[   ]\d{3})*|\d+)([.,]\d+)?(.*)$/s;
  const run = el => { if (el.children.length || /\d{4}-\d\d|\d\s*[–-]\s*\d/.test(el.textContent)) return; const m = re.exec(el.textContent); if (!m) return;
    const [, pre, sg, ip, fp = '', post] = m, sep = (ip.match(/[   ]/) || [''])[0], dch = fp ? fp[0] : '', dec = fp ? fp.length - 1 : 0;
    const to = +(ip.replace(/[   ]/g, '') + (fp ? '.' + fp.slice(1) : '')); if (!isFinite(to) || to === 0) return;
    const fmt = v => { const s = v.toFixed(dec), [a, b] = s.split('.'); return pre + sg + a.replace(/\B(?=(\d{3})+(?!\d))/g, sep || '') + (b ? dch + b : '') + post; };
    const final = el.textContent, t0 = performance.now(), D = 800; let last = null;
    const f = now => { if (last != null && el.textContent !== last) return; const p = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - p, 3); last = p < 1 ? fmt(to * e) : final; el.textContent = last; if (p < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f); };
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { io.unobserve(x.target); run(x.target); } }), { threshold: .4 });
  const scan = () => document.querySelectorAll('.hgc .hgb:not([data-cu]), .kpi b:not([data-cu])').forEach(el => { el.dataset.cu = '1'; io.observe(el); });
  const mo = new MutationObserver(() => { clearTimeout(scan.t); scan.t = setTimeout(scan, 120); });
  const go = () => { scan(); mo.observe(document.body, { childList: true, subtree: true }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
/* ---------- Skaičių laukai priima kablelį (savininkas 2026-12-01, kaip mokesčio skaičiuoklėje): dešimtainis input[type=number] → tekstinis laukas
   su skaitmenų klaviatūra; ekrane rodoma „0,25“, o puslapio kodas .value gauna „0.25“ (tarpai, kablelis, ilgas minusas – sutvarkomi). ---------- */
(() => {
  const D = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value'), loc = () => typeof ulang === 'undefined' || ulang !== 'en';
  const fix = el => { if (el.dataset.dec) return; el.dataset.dec = '1'; const v = D.get.call(el); el.type = 'text'; el.inputMode = 'decimal'; el.autocomplete = 'off';
    if (!el.style.width) el.style.width = '6em';
    Object.defineProperty(el, 'value', { configurable: true, get() { return D.get.call(this).replace(/[\s ]/g, '').replace(',', '.').replace('−', '-'); },
      set(x) { D.set.call(this, loc() ? String(x ?? '').replace('.', ',') : String(x ?? '')); } });
    el.value = v; };
  const scan = () => document.querySelectorAll('input[type="number"]').forEach(el => { const st = el.getAttribute('step'); if (st && /[.,]/.test(st) || st === 'any') fix(el); });
  const mo = new MutationObserver(() => { clearTimeout(scan.t); scan.t = setTimeout(scan, 50); });
  const go = () => { scan(); mo.observe(document.body, { childList: true, subtree: true }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
/* ---------- Laikotarpis ir data sakinyje (savininkas 2026-12-01: kortelių antraštės – sakiniai komunikacijai: „Šiemet daugiausia uždirbo…“, ne „Laikotarpiu „Šie metai“…“).
   perAdv(id, nuo, iki) – prieveiksmis pagal laikotarpio mygtuką (1d…max, q:YYYY-K, y:YYYY, ytd/y1/y3/y5/y10 – Baltijos puslapio raktai); dLong3('2026-11-27') – „2026 m. lapkričio 27 d.“ ---------- */
const PADV = {
  lt: { '1d': 'Per paskutinę dieną', '1w': 'Per paskutinę savaitę', '1m': 'Per paskutinį mėnesį', '3m': 'Per paskutinius 3 mėnesius', '6m': 'Per paskutinius 6 mėnesius', ytd: 'Šiemet', '1y': 'Per paskutinius 12 mėnesių',
    '3y': 'Per paskutinius 3 metus', '5y': 'Per paskutinius 5 metus', '10y': 'Per paskutinius 10 metų', max: 'Per visą istoriją', q: (y, k) => `${y} m. ${['I', 'II', 'III', 'IV'][k - 1]} ketvirtį`, y: y => `${y} metais`, c: (a, b) => `Nuo ${a} iki ${b}`,
    mon: ['sausio', 'vasario', 'kovo', 'balandžio', 'gegužės', 'birželio', 'liepos', 'rugpjūčio', 'rugsėjo', 'spalio', 'lapkričio', 'gruodžio'], d: (y, m, d, M) => `${y} m. ${M[m - 1]} ${d} d.` },
  en: { '1d': 'Over the last day', '1w': 'Over the last week', '1m': 'Over the last month', '3m': 'Over the last 3 months', '6m': 'Over the last 6 months', ytd: 'This year', '1y': 'Over the last 12 months',
    '3y': 'Over the last 3 years', '5y': 'Over the last 5 years', '10y': 'Over the last 10 years', max: 'Since inception', q: (y, k) => `In Q${k} ${y}`, y: y => `In ${y}`, c: (a, b) => `From ${a} to ${b}`,
    mon: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], d: (y, m, d, M) => `${d} ${M[m - 1]} ${y}` },
  lv: { '1d': 'Pēdējā dienā', '1w': 'Pēdējā nedēļā', '1m': 'Pēdējā mēnesī', '3m': 'Pēdējos 3 mēnešos', '6m': 'Pēdējos 6 mēnešos', ytd: 'Šogad', '1y': 'Pēdējos 12 mēnešos',
    '3y': 'Pēdējos 3 gados', '5y': 'Pēdējos 5 gados', '10y': 'Pēdējos 10 gados', max: 'Visā vēsturē', q: (y, k) => `${y}. gada ${k}. ceturksnī`, y: y => `${y}. gadā`, c: (a, b) => `No ${a} līdz ${b}`,
    mon: ['janvāris', 'februāris', 'marts', 'aprīlis', 'maijs', 'jūnijs', 'jūlijs', 'augusts', 'septembris', 'oktobris', 'novembris', 'decembris'], d: (y, m, d, M) => `${y}. gada ${d}. ${M[m - 1]}` },
  et: { '1d': 'Viimasel päeval', '1w': 'Viimasel nädalal', '1m': 'Viimasel kuul', '3m': 'Viimase 3 kuu jooksul', '6m': 'Viimase 6 kuu jooksul', ytd: 'Tänavu', '1y': 'Viimase 12 kuu jooksul',
    '3y': 'Viimase 3 aasta jooksul', '5y': 'Viimase 5 aasta jooksul', '10y': 'Viimase 10 aasta jooksul', max: 'Kogu ajaloo jooksul', q: (y, k) => `${y}. aasta ${k}. kvartalis`, y: y => `${y}. aastal`, c: (a, b) => `${a}–${b}`,
    mon: ['jaanuar', 'veebruar', 'märts', 'aprill', 'mai', 'juuni', 'juuli', 'august', 'september', 'oktoober', 'november', 'detsember'], d: (y, m, d, M) => `${d}. ${M[m - 1]} ${y}` } };
const padv = () => PADV[typeof ulang !== 'undefined' && PADV[ulang] ? ulang : (typeof lang !== 'undefined' && PADV[lang] ? lang : 'en')];
function perAdv(id, a, b) {
  const L = padv(), k = { y1: '1y', y3: '3y', y5: '5y', y10: '10y', inc: 'max', all: 'max' }[id] || id; let m;
  if ((m = /^q:(\d{4})-([1-4])$/.exec(k))) return L.q(m[1], +m[2]); if ((m = /^y:(\d{4})$/.exec(k))) return L.y(m[1]);
  if (k === 'custom') return L.c(a || '…', b || '…'); return L[k] || (typeof periodLabel === 'function' ? periodLabel(k) : k);
}
const dLong3 = s => { const L = padv(), [y, m, d] = String(s).slice(0, 10).split('-'); return L.d(y, +m, +d, L.mon); };
/* ---------- Skirtuko paaiškinimas užvedus pelę (savininkas 2026-12-01: „kolegoms nepakanka intuicijos ieškoti“): vienas sakinys, kas skirtuke yra.
   Raktas – rodomas skirtuko pavadinimas bet kuria kalba; reikšmė – [lt, en, lv, et]. ---------- */
const TAB_TIP = (() => {
  const D = [
    [['Grąžų lentelės (heatmap)', 'Return tables (heatmap)', 'Ienesīguma tabulas (heatmap)', 'Tootluse tabelid (heatmap)'], ['Visų fondų grąža, palyginimas su konkurentais ir vieta grupėje – spalvotos lentelės pasirinktu laikotarpiu.', 'Every fund’s return, comparison with peers and rank in the group – coloured tables for the chosen period.', 'Visu fondu ienesīgums, salīdzinājums ar konkurentiem un vieta grupā – krāsainas tabulas izvēlētajā periodā.', 'Kõigi fondide tootlus, võrdlus konkurentidega ja koht grupis – värvilised tabelid valitud perioodil.']],
    [['Lyderiai ir atsilikėliai', 'Leaders & laggards', 'Līderi un atpalicēji', 'Liidrid ja mahajääjad'], ['Kiekvienos grupės geriausias ir silpniausias fondas, didžiausi dienos kilimai ir kritimai.', 'Best and weakest fund in each group, largest daily rises and falls.', 'Katras grupas labākais un vājākais fonds, lielākie dienas kāpumi un kritumi.', 'Iga grupi parim ja nõrgim fond, suurimad päevased tõusud ja langused.']],
    [['Linijinės grąžų diagramos', 'Return line charts', 'Ienesīguma līniju grafiki', 'Tootluse joongraafikud'], ['Vienos grupės fondų grąžos linijos su rodikliais arba visos grupės greta (pasirinkus „Visi fondai“).', 'Return lines of one group’s funds with key figures, or all groups side by side (choose “All funds”).', 'Vienas grupas fondu ienesīguma līnijas ar rādītājiem vai visas grupas blakus (izvēloties “Visi fondi”).', 'Ühe grupi fondide tootluse jooned koos näitajatega või kõik grupid kõrvuti (valides “Kõik fondid”).']],
    [['Rizika ir kritimai (drawdown)', 'Risk & drawdowns', 'Risks un kritumi (drawdown)', 'Risk ja langused (drawdown)'], ['Grąža prieš svyravimą (rizikos žemėlapis), didžiausi kritimai nuo piko ir atsigavimas.', 'Return vs volatility (risk map), largest falls from peak and recovery.', 'Ienesīgums pret svārstīgumu (riska karte), lielākie kritumi no virsotnes un atgūšanās.', 'Tootlus vs volatiilsus (riskikaart), suurimad langused tipust ja taastumine.']],
    [['Grąža pagal metus ir mėnesius', 'Returns by year & month', 'Ienesīgums pa gadiem un mēnešiem', 'Tootlus aastate ja kuude kaupa'], ['Kalendorinių metų ir kiekvieno mėnesio grąža, slenkanti grąža, vieno fondo visi mėnesiai.', 'Calendar-year and monthly returns, rolling returns, all months of one fund.', 'Kalendāro gadu un mēnešu ienesīgums, slīdošais ienesīgums, viena fonda visi mēneši.', 'Kalendriaastate ja kuude tootlus, libisev tootlus, ühe fondi kõik kuud.']],
    [['Komunikacijai', 'For communication', 'Komunikācijai', 'Kommunikatsiooniks'], ['Fondų ir jų lyginamųjų indeksų grąža viešai komunikacijai: pasirenkami laikotarpiai ir rodikliai, visi skaičiai patikrai, paruošti sakiniai.', 'Fund and benchmark returns for public communication: chosen periods and measures, every number for checking, ready sentences.', 'Fondu un etalonindeksu ienesīgums publiskai komunikācijai.', 'Fondide ja võrdlusindeksite tootlus avalikuks kommunikatsiooniks.']],
    [['IRR (įmokų grąža)', 'IRR (return on contributions)', 'IRR (iemaksu ienesīgums)', 'IRR (sissemaksete tootlus)'], ['II pakopos fondų vidinės grąžos normos istorija pagal Lietuvos banko metodiką: kiek per metus vidutiniškai uždirbo kas mėnesį mokamos įmokos.', 'History of pillar II internal rates of return by the Bank of Lithuania method: average yearly return on monthly contributions.', 'II līmeņa fondu iekšējās peļņas normas vēsture pēc Lietuvas Bankas metodikas.', 'II samba fondide sisemise tulumäära ajalugu Leedu Panga metoodika järgi.']],
    [['Fondas prieš indeksą', 'Fund vs benchmark', 'Fonds pret indeksu', 'Fond vs indeks'], ['Kiek SEB II pakopos fondų grąža skiriasi nuo jų lyginamojo indekso: kasdien, mėnesiais, sekimo paklaida.', 'How SEB pillar II fund returns differ from their benchmark: daily, monthly, tracking error.', 'Cik SEB II līmeņa fondu ienesīgums atšķiras no to salīdzināmā indeksa.', 'Kui palju SEB II samba fondide tootlus erineb nende võrdlusindeksist.']],
    [['Ketvirčio pokyčiai portfeliuose', 'Quarter changes in portfolios', 'Ceturkšņa izmaiņas portfeļos', 'Kvartali muutused portfellides'], ['Kaip per ketvirtį pasikeitė kiekvieno valdytojo turto struktūra, didžiausi pirkimai ir pardavimai.', 'How each manager’s asset mix changed over the quarter, largest buys and sells.', 'Kā ceturksnī mainījās katra pārvaldītāja aktīvu struktūra, lielākie pirkumi un pārdevumi.', 'Kuidas muutus kvartaliga iga fondivalitseja varade struktuur, suurimad ostud ja müügid.']],
    [['Alternatyvios ir likvidumas', 'Alternatives & liquidity', 'Alternatīvie un likviditāte', 'Alternatiivid ja likviidsus'], ['Privatus kapitalas, nekilnojamasis turtas ir kitos alternatyvos pagal fondą, 30 % riba, likvidumo analizė.', 'Private equity, real estate and other alternatives by fund, the 30% limit, liquidity analysis.', 'Privātais kapitāls, nekustamais īpašums un citi alternatīvie pa fondiem, 30 % robeža, likviditātes analīze.', 'Erakapital, kinnisvara ja muud alternatiivid fondide kaupa, 30% piir, likviidsusanalüüs.']],
    [['Grupės fondų portfeliai greta', 'Group portfolios side by side', 'Grupas portfeļi blakus', 'Grupi portfellid kõrvuti'], ['Tos pačios grupės fondų portfeliai šalia: akcijos, regionai, valiutos, auksas, ESG ir kt.', 'Portfolios of the same group’s funds side by side: equities, regions, currencies, gold, ESG etc.', 'Vienas grupas fondu portfeļi blakus: akcijas, reģioni, valūtas, zelts, ESG u. c.', 'Sama grupi fondide portfellid kõrvuti: aktsiad, regioonid, valuutad, kuld, ESG jm.']],
    [['Indeksiniai ar aktyvūs', 'Index or active', 'Indeksa vai aktīvi', 'Indeks või aktiivne'], ['Kiek fondų turto investuota per indeksinius, o kiek per aktyviai valdomus fondus.', 'How much of fund assets is invested through index versus actively managed funds.', 'Cik fondu aktīvu ieguldīts caur indeksa un cik caur aktīvi pārvaldītiem fondiem.', 'Kui palju fondide varadest on investeeritud indeks- ja kui palju aktiivselt juhitud fondidesse.']],
    [['Kiek valdytojų portfeliai panašūs', 'How similar portfolios are', 'Cik līdzīgi ir portfeļi', 'Kui sarnased on portfellid'], ['Kiek sutampa skirtingų valdytojų fondų investicijos.', 'How much the investments of different managers’ funds overlap.', 'Cik pārklājas dažādu pārvaldītāju fondu ieguldījumi.', 'Kui palju kattuvad eri fondivalitsejate fondide investeeringud.']],
    [['Viskas apie vieną fondą', 'Everything about one fund', 'Viss par vienu fondu', 'Kõik ühe fondi kohta'], ['Vieno fondo pozicijos, turto rūšys, regionai, tikroji sudėtis pro fondus ir pokyčiai.', 'One fund’s holdings, asset classes, regions, look-through composition and changes.', 'Viena fonda pozīcijas, aktīvu veidi, reģioni, faktiskais sastāvs un izmaiņas.', 'Ühe fondi positsioonid, varaklassid, regioonid, tegelik koosseis ja muutused.']],
    [['Grąža ir kitas turto pokytis', 'Return and other asset change', 'Ienesīgums un citas aktīvu izmaiņas', 'Tootlus ja muu varade muutus'], ['Turto pokytis išskaidytas: investicijų grąža, reformos išmokos ir kitas pokytis (įmokos, išmokos, perėjimai kartu).', 'Asset change split into investment return, reform payouts and other change (contributions, payouts, switches together).', 'Aktīvu izmaiņa: ienesīgums, reformas izmaksas un citas izmaiņas (iemaksas, izmaksas, pārejas kopā).', 'Varade muutus: tootlus, reformi väljamaksed ja muu muutus (sissemaksed, väljamaksed, vahetused koos).']],
    [['Metų pokytis pagal valdytoją', 'Change this year by manager', 'Gada izmaiņa pa pārvaldītājiem', 'Aasta muutus fondivalitsejate kaupa'], ['Kiek kiekvieno valdytojo ir fondo turtas pasikeitė nuo metų pradžios.', 'How much each manager’s and fund’s assets changed since the start of the year.', 'Cik katra pārvaldītāja un fonda aktīvi mainījušies kopš gada sākuma.', 'Kui palju iga fondivalitseja ja fondi varad on muutunud aasta algusest.']],
  ];
  const m = {}; D.forEach(([ks, v]) => ks.forEach(k => { m[k] = v; })); return m;
})();
document.addEventListener('mouseover', e => {
  const a = e.target.closest('#snav a, .pnav a'); if (!a || a.title) return; const v = TAB_TIP[a.textContent.trim()]; if (!v) return;
  const i = { lt: 0, en: 1, lv: 2, et: 3 }[typeof ulang !== 'undefined' ? ulang : 'lt'] ?? 1; a.title = v[i] || v[1];
});

/* ---------- Excel failų kūrimas be išorinių bibliotekų (savininko užduotis 2026-10-16) ----------
   Mažas .xlsx rašytuvas: keli lapai, formulės (Excel jas perskaičiuoja atidarius), skaičių formatai, spalvos, stulpelių
   plotis, užšaldytos eilutės, nuorodos. Veikia ir be interneto. Tas pats failas įterpiamas į common.js (build_site.py).
   Langelis: null | tekstas | skaičius | { v, f, z, s, l }
     v – reikšmė, f – formulė be „=“, z – skaičiaus formatas ('0.00%', 'yyyy-mm-dd', '0.0000'), l – nuoroda (URL),
     s – stilius: 'title' | 'sub' | 'hdr' | 'in' (pradiniai duomenys – mėlyni) | 'calc' (formulė – juoda) | 'res' (rezultatas – paryškintas,
     geltonas fonas) | 'sum' (vidurkio eilutė) | 'note' (paaiškinimas – pilkas) | 'step' (žingsnio aprašas virš stulpelio) | 'link' | 'b' (paryškintas)
   Suderinama su ankstesniu formatu { t: 'n', v, f, z }. */
// LV/ET: tekstiniai langeliai verčiami tuo pačiu žodynu (common.js tr3); formulėse – tik kabutėse esantys tekstai, kad sutaptų su langeliais
const xlT = x => { if (typeof tr3 !== 'function') return x; const y = tr3(x); if (y === x && self.TR3_MISS) TR3_MISS.add(x); return y; };   // TR3_MISS – tik tools/i18n_scan.js (neišversti Excel tekstai)
const xlTr = f => f.replace(/"([^"]*)"/g, (m, x) => '"' + xlT(x).replace(/"/g, '""') + '"');
const XL = (() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '');
  const col = n => { let s = ''; n++; while (n) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = (n - m - 1) / 26; } return s; };
  // šriftai: 0 įprastas, 1 paryškintas, 2 mėlynas (įvestis), 3 pilkas kursyvas, 4 antraštė, 5 nuoroda, 6 baltas paryškintas, 7 pilkas
  const FONTS = ['<font><sz val="11"/><name val="Calibri"/></font>', '<font><b/><sz val="11"/><name val="Calibri"/></font>',
    '<font><sz val="11"/><color rgb="FF0000FF"/><name val="Calibri"/></font>', '<font><i/><sz val="10"/><color rgb="FF666666"/><name val="Calibri"/></font>',
    '<font><b/><sz val="14"/><name val="Calibri"/></font>', '<font><u/><sz val="11"/><color rgb="FF0563C1"/><name val="Calibri"/></font>',
    '<font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>', '<font><sz val="10"/><color rgb="FF555555"/><name val="Calibri"/></font>'];
  // užpildai: 0, 1 – privalomi; 2 antraštė (žalia), 3 rezultatas (geltonas), 4 įvestis (šviesiai mėlyna), 5 žingsnis (pilkas), 6 vidurkis (šviesiai žalia)
  const FILLS = ['<fill><patternFill patternType="none"/></fill>', '<fill><patternFill patternType="gray125"/></fill>']
    .concat(['FF2F6B5A', 'FFFFF2CC', 'FFEAF1FB', 'FFF2F2F2', 'FFE2EFDA'].map(c => `<fill><patternFill patternType="solid"><fgColor rgb="${c}"/><bgColor indexed="64"/></patternFill></fill>`));
  const BORDERS = ['<border><left/><right/><top/><bottom/><diagonal/></border>', '<border><left/><right/><top style="thin"><color rgb="FF999999"/></top><bottom/><diagonal/></border>',
    '<border><left/><right/><top/><bottom style="thin"><color rgb="FFBBBBBB"/></bottom><diagonal/></border>'];
  const STY = { '': [0, 0, 0], b: [1, 0, 0], title: [4, 0, 0], sub: [7, 0, 0], hdr: [6, 2, 0, 1], in: [2, 4, 0], calc: [0, 0, 0], res: [1, 3, 0],
    sum: [1, 6, 1], note: [3, 0, 0, 1], step: [3, 5, 2, 1], link: [5, 0, 0] };
  const BUILTIN = { '0': 1, '0.00': 2, '0%': 9, '0.00%': 10, 'yyyy-mm-dd': -1, 'data-trumpa': 14, '#,##0.00': 4 };
  /* wb.sty = { vardas: { font, fill, border, align } } – papildomi stiliai tik tam failui (XML fragmentai, fill – 'RRGGBB'); raw: true langelyje – neversti */
  function book() { return { sheets: [] }; }
  function sheet(wb, name, rows, o = {}) {
    let n = String(name).replace(/[\\/?*[\]:]/g, ' ').slice(0, 31) || 'Lapas' + (wb.sheets.length + 1);
    while (wb.sheets.some(s => s.name === n)) n = n.slice(0, 28) + '_' + wb.sheets.length;
    wb.sheets.push({ name: n, rows, o }); return n;
  }
  function norm(c) {
    if (c === null || c === undefined || c === '') return null;
    if (typeof c !== 'object') return { v: c };
    return c;
  }
  function bytes(wb) {
    const dxfs = [];   // sąlyginio formatavimo stiliai (o.cf eq taisyklės)
    const fmts = [], xfs = [], xfKey = {}, fmtId = z => { if (!z) return 0; if (BUILTIN[z] > 0) return BUILTIN[z]; let i = fmts.indexOf(z); if (i < 0) { fmts.push(z); i = fmts.length - 1; } return 164 + i; };
    const xf = (s, z) => { const k = (s || '') + '|' + (z || ''); if (xfKey[k] !== undefined) return xfKey[k];
      const [fo, fi, bo, wrap] = extra[s] || STY[s] || STY['']; const nf = fmtId(z);
      xfs.push(`<xf numFmtId="${nf}" fontId="${fo}" fillId="${fi}" borderId="${bo}" xfId="0"${nf ? ' applyNumberFormat="1"' : ''}${fo ? ' applyFont="1"' : ''}${fi ? ' applyFill="1"' : ''}${bo ? ' applyBorder="1"' : ''}${wrap ? ` applyAlignment="1">${typeof wrap === 'string' ? wrap : '<alignment wrapText="1" vertical="top"/>'}</xf>` : '/>'}`);
      return (xfKey[k] = xfs.length - 1); };
    const fonts = FONTS.slice(), fills = FILLS.slice(), borders = BORDERS.slice(), extra = {};
    const add = (list, x) => { if (!x) return 0; const i = list.indexOf(x); return i >= 0 ? i : list.push(x) - 1; };
    Object.entries(wb.sty || {}).forEach(([k, s]) => { extra[k] = [add(fonts, s.font), add(fills, s.fill && `<fill><patternFill patternType="solid"><fgColor rgb="FF${s.fill}"/><bgColor indexed="64"/></patternFill></fill>`), add(borders, s.border), s.align || '']; });
    xf('', '');
    const files = {}, rels = [];
    wb.sheets.forEach((sh, si) => {
      const links = [];
      let maxC = 0;
      const rowsX = sh.rows.map((row, ri) => {
        if (!row || !row.length) return `<row r="${ri + 1}"/>`;
        const cells = row.map((c0, ci) => {
          const c = norm(c0); if (!c) return '';
          maxC = Math.max(maxC, ci + 1);
          const ref = col(ci) + (ri + 1), s = xf(c.s, c.z);
          if (c.l) links.push({ ref, url: c.l });
          if (c.f) { const v = c.v; const num = typeof v === 'number' && isFinite(v);
            return `<c r="${ref}" s="${s}"${num ? '' : ' t="str"'}><f>${esc(xlTr(String(c.f).replace(/^=/, '')))}</f>${v === undefined || v === null ? '' : `<v>${num ? v : esc(xlT(String(v)))}</v>`}</c>`; }
          if (typeof c.v === 'number') return isFinite(c.v) ? `<c r="${ref}" s="${s}"><v>${c.v}</v></c>` : '';
          if (typeof c.v === 'boolean') return `<c r="${ref}" s="${s}" t="b"><v>${c.v ? 1 : 0}</v></c>`;
          return `<c r="${ref}" s="${s}" t="inlineStr"><is><t xml:space="preserve">${esc(c.raw ? String(c.v) : xlT(String(c.v)))}</t></is></c>`;
        }).join('');
        const ht = sh.o.heights && sh.o.heights[ri];
        return `<row r="${ri + 1}"${ht ? ` ht="${ht}" customHeight="1"` : ''}>${cells}</row>`;
      }).join('');
      const fr = sh.o.freeze && (sh.o.freeze.r || sh.o.freeze.c) ? sh.o.freeze : null, pane = fr ? `<pane${fr.c ? ` xSplit="${fr.c}"` : ''}${fr.r ? ` ySplit="${fr.r}"` : ''} topLeftCell="${col(fr.c || 0)}${(fr.r || 0) + 1}" activePane="${fr.r && fr.c ? 'bottomRight' : fr.r ? 'bottomLeft' : 'topRight'}" state="frozen"/>`
        // kiekvienam langui – savo žymėjimas, kaip rašo pats Excel; be jo Excel kopijuojant rašo „This action won't work on multiple selections“
        + (fr.r && fr.c ? `<selection pane="topRight" activeCell="${col(fr.c)}1" sqref="${col(fr.c)}1"/><selection pane="bottomLeft" activeCell="A${fr.r + 1}" sqref="A${fr.r + 1}"/>` : '')
        + `<selection pane="${fr.r && fr.c ? 'bottomRight' : fr.r ? 'bottomLeft' : 'topRight'}" activeCell="${col(fr.c || 0)}${(fr.r || 0) + 1}" sqref="${col(fr.c || 0)}${(fr.r || 0) + 1}"/>` : `<selection activeCell="${sh.o.sel ? sh.o.sel.split(':')[0] : 'A1'}" sqref="${sh.o.sel || 'A1'}"/>`;   // o.sel – iš karto pažymėtas blokas
      const cols = (sh.o.cols || []).map((w, i) => w ? `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>` : '').join('');
      const merges = (sh.o.merges || []);
      // sąlyginis formatavimas (2026-12-07): o.cf = [{ ref, scale: [min, max] } | { ref, scale: [min, vid, max], mid } | { ref, eq: '"OW"', fill, font }]
      let prio = 0;
      const cfX = (sh.o.cf || []).map(r => {
        prio++;
        if (r.scale) {
          const c3 = r.scale.length === 3, mid = c3 ? (r.mid == null ? '<cfvo type="percentile" val="50"/>' : `<cfvo type="num" val="${r.mid}"/>`) : '';
          return `<conditionalFormatting sqref="${r.ref}"><cfRule type="colorScale" priority="${prio}"><colorScale><cfvo type="min"/>${mid}<cfvo type="max"/>${r.scale.map(c => `<color rgb="FF${c}"/>`).join('')}</colorScale></cfRule></conditionalFormatting>`;
        }
        dxfs.push(`<dxf>${r.font ? `<font><color rgb="FF${r.font}"/></font>` : ''}<fill><patternFill patternType="solid"><bgColor rgb="FF${r.fill}"/></patternFill></fill></dxf>`);
        return `<conditionalFormatting sqref="${r.ref}"><cfRule type="cellIs" dxfId="${dxfs.length - 1}" priority="${prio}" operator="equal"><formula>${esc(r.eq)}</formula></cfRule></conditionalFormatting>`;
      }).join('');
      files[`xl/worksheets/sheet${si + 1}.xml`] = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        + '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">'
        + `<sheetViews><sheetView workbookViewId="0"${si === 0 ? ' tabSelected="1"' : ''}${sh.o.grid === false ? ' showGridLines="0"' : ''}>${pane}</sheetView></sheetViews>`
        + (cols ? `<cols>${cols}</cols>` : '') + `<sheetData>${rowsX}</sheetData>`
        + (sh.o.filter && maxC ? `<autoFilter ref="${sh.o.filter}"/>` : '')
        + (merges.length ? `<mergeCells count="${merges.length}">${merges.map(m => `<mergeCell ref="${m}"/>`).join('')}</mergeCells>` : '')
        + cfX
        + (links.length ? `<hyperlinks>${links.map((l, i) => `<hyperlink ref="${l.ref}" r:id="rId${i + 1}"/>`).join('')}</hyperlinks>` : '')
        + '</worksheet>';
      if (links.length) files[`xl/worksheets/_rels/sheet${si + 1}.xml.rels`] = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
        + links.map((l, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" Target="${esc(l.url)}" TargetMode="External"/>`).join('') + '</Relationships>';
      rels.push(`<Relationship Id="rId${si + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${si + 1}.xml"/>`);
    });
    const nSh = wb.sheets.length;
    files['xl/styles.xml'] = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
      + (fmts.length ? `<numFmts count="${fmts.length}">${fmts.map((z, i) => `<numFmt numFmtId="${164 + i}" formatCode="${esc(z)}"/>`).join('')}</numFmts>` : '')
      + `<fonts count="${fonts.length}">${fonts.join('')}</fonts><fills count="${fills.length}">${fills.join('')}</fills><borders count="${borders.length}">${borders.join('')}</borders>`
      + '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'
      + `<cellXfs count="${xfs.length}">${xfs.join('')}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>${dxfs.length ? `<dxfs count="${dxfs.length}">${dxfs.join('')}</dxfs>` : ''}</styleSheet>`;
    files['xl/workbook.xml'] = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">'
      + '<bookViews><workbookView activeTab="0"/></bookViews>' + `<sheets>${wb.sheets.map((s, i) => `<sheet name="${esc(s.name)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets><calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>`;
    files['xl/_rels/workbook.xml.rels'] = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
      + rels.join('') + `<Relationship Id="rId${nSh + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`;
    files['_rels/.rels'] = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>';
    files['[Content_Types].xml'] = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
      + '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'
      + '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>'
      + '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'
      + wb.sheets.map((s, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('') + '</Types>';
    return files;
  }
  // ZIP be suspaudimo (STORE) – Excel tokius failus atidaro; CRC32 skaičiuojamas čia
  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = b => { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  // naršyklėje suspaudžiama (deflate, CompressionStream); jei negalima – saugoma be suspaudimo
  async function deflate(data) {
    if (typeof CompressionStream === 'undefined' || typeof Response === 'undefined') return null;
    try { return new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer()); } catch (e) { return null; }
  }
  // files: { "kelias/failas": tekstas | Uint8Array } – tekstas užkoduojamas UTF-8, Uint8Array (pvz. PNG paveikslėlis .docx faile) įrašomas kaip yra
  async function zip(files, compress) {
    const enc = new TextEncoder(), parts = [], central = []; let off = 0;
    const u16 = v => [v & 255, (v >>> 8) & 255], u32 = v => [v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255];
    for (const [name, text] of Object.entries(files)) {
      const nb = enc.encode(name), raw = typeof text === 'string' ? enc.encode(text) : text, crc = crc32(raw), z = compress ? await deflate(raw) : null;
      const data = z || raw, meth = z ? 8 : 0;
      const head = [...u32(0x04034b50), ...u16(20), ...u16(0x0800), ...u16(meth), ...u16(0), ...u16(0x21), ...u32(crc), ...u32(data.length), ...u32(raw.length), ...u16(nb.length), ...u16(0)];
      parts.push(new Uint8Array(head), nb, data);
      central.push(new Uint8Array([...u32(0x02014b50), ...u16(20), ...u16(20), ...u16(0x0800), ...u16(meth), ...u16(0), ...u16(0x21), ...u32(crc), ...u32(data.length), ...u32(raw.length),
        ...u16(nb.length), ...u16(0), ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(off)]), nb);
      off += head.length + nb.length + data.length;
    }
    const csize = central.reduce((s, p) => s + p.length, 0), n = Object.keys(files).length;
    const end = new Uint8Array([...u32(0x06054b50), ...u16(0), ...u16(0), ...u16(n), ...u16(n), ...u32(csize), ...u32(off), ...u16(0)]);
    const all = [...parts, ...central, end], out = new Uint8Array(all.reduce((s, p) => s + p.length, 0)); let p = 0;
    all.forEach(a => { out.set(a, p); p += a.length; });
    return out;
  }
  async function save(wb, filename) {
    const blob = new Blob([await zip(bytes(wb), true)], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename.replace(/[\\/:*?"<>|]+/g, '_'); document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }
  return { book, sheet, bytes: (wb, compress) => zip(bytes(wb), compress), save, col, zip };
})();
/* Suderinamumas su ankstesniu kodu (SheetJS API: XLSX.utils.book_new / aoa_to_sheet / book_append_sheet, XLSX.writeFile):
   esami Excel mygtukai veikia per šį rašytuvą, be išorinės bibliotekos ir be interneto. Stilius parenkamas automatiškai:
   pirma eilutė – antraštė, formulės – juodos, skaičiai be formulių – mėlyni (pradiniai duomenys), vienas tekstas eilutėje viršuje – pavadinimas. */
const XLSX_SHIM = {
  utils: {
    book_new: () => ({ __xl: true, sheets: [] }),
    aoa_to_sheet: rows => ({ __rows: rows }),
    book_append_sheet: (wb, ws, name) => { wb.sheets.push({ name, ws }); },
    encode_col: c => XL.col(c),
    encode_range: r => `${XL.col(r.s.c)}${r.s.r + 1}:${XL.col(r.e.c)}${r.e.r + 1}`,
  },
  writeFile: (wb, filename) => { const out = XL.book(); XLSX_SHIM.toXL(wb).forEach(s => XL.sheet(out, s.name, s.rows, s.o)); XL.save(out, filename); },
  toXL: wb => wb.sheets.map(({ name, ws }) => {
      const src = ws.__rows || [], hdrRow = src.findIndex(r => r && r.filter(x => x !== null && x !== undefined && x !== '').length > 1);
      const rows = src.map((r, ri) => (r || []).map(c => {
        if (c === null || c === undefined || c === '') return null;
        if (c instanceof Date) return { v: Math.round(c.getTime() / 864e5) + 25569, z: 'yyyy-mm-dd', s: 'in' };
        const o = typeof c === 'object' ? { v: c.v, f: c.f, z: c.z } : { v: c };
        if (ri === hdrRow && typeof o.v === 'string' && !o.f) o.s = 'hdr';
        else if (ri < hdrRow && typeof o.v === 'string') o.s = ri === 0 ? 'title' : 'sub';
        else if (o.f) o.s = 'calc';
        else if (typeof o.v === 'number') o.s = 'in';
        return o;
      }));
      const cols = (ws['!cols'] || []).map(c => c && (c.wch || c.width) || 0);
      const fr = ws['!freeze'];
      return { name, rows, o: { cols, freeze: fr ? { r: fr.ySplit || 0, c: fr.xSplit || 0 } : fr === false ? null : hdrRow >= 0 && src.length > 15 ? { r: hdrRow + 1 } : null, filter: ws['!autofilter'] && ws['!autofilter'].ref } };
  }),
};
if (typeof window !== 'undefined' && !window.XLSX) window.XLSX = XLSX_SHIM;
if (typeof module !== 'undefined') module.exports = XL;
