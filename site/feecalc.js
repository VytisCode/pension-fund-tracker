/* ---------- Mokesčio pokyčio skaičiuoklė (savininkas 2026-12-01: marketingui – SEB III pakopos 18+ ir 50+ mokesčių pakeitimas) ----------
   Rezultatai › Visa rinka apačioje vietoj „Bendra reitingų lentelė“. Tik LT III pakopa (vėliau – ir II pakopa: pakanka FC_CFG įrašų ir FC_ON sąlygos).
   Du identiški kaupimo scenarijai, skiriasi tik metinis valdymo mokestis (senas / naujas).
   Metodika (tokia pati svetainėje ir Excel'yje):
   – įmoka mokama kiekvieno mėnesio pradžioje; ji didėja kartą per metus „atlyginimo augimo“ procentu;
   – bendroji (prieš mokestį) mėnesio grąža rg = (1 + R)^(1/12) − 1; scenarijaus mėnesio grąža = rg − mokestis / 12 (mokestis atskaitomas nuo turto, kaip vieneto vertėje);
   – vertė: V_k = (V_{k−1} + įmoka_k) × (1 + rg − f / 12);
   – istorinė fondo grąža jau yra PO dabartinio (seno) mokesčio, todėl bendroji grąža = ((1 + R_gryn)^(1/12) − 1 + senas / 12 + 1)^12 − 1;
     tada „seno mokesčio“ scenarijus tiksliai atkartoja istorinę grynąją grąžą (mokestis neatimamas du kartus).
   Excel – įrodymų failas: mėlyni pradiniai duomenys, visa kita – formulės (lapai „Skaičiuoklė“, „Mėnesiai“, „Metai“, „Istorija“). */
const FC_II = typeof IS3 !== 'undefined' && !IS3 && !PX;   // II pakopa (savininkas 2026-12-01: ta pati skaičiuoklė ir II pakopoje)
const FC_CFG = FC_II   // II: kiekvienos gimimo metų grupės SEB fondas; laikotarpis – iki 65 m. (grupės vidurys), turto išsaugojimo – 5 m.
  ? (typeof DATA !== 'undefined' ? DATA.groups : []).flatMap(g => g.funds.filter(f => /^seb/i.test(labelOf(f.provider))).map(f => { const m = /(\d{4})\D(\d{4})/.exec(g.id);
      return { k: g.id, n: f.name, lab: m ? `${m[1]}–${m[2]}` : (typeof groupLabel === 'function' ? groupLabel(g) : g.id), rhp: m ? Math.max(1, Math.round((+m[1] + +m[2]) / 2) + 65 - new Date().getFullYear()) : 5, ret: !!m, neu: null }; })).sort((a, b) => (b.ret - a.ret) || a.k.localeCompare(b.k))
  : [  // naujas mokestis (neu) – tik savininkui patvirtinus; null = laukelis tuščias
  { k: '18+', n: 'SEB pensija 18+', rhp: 15, neu: null },
  { k: '50+', n: 'SEB pensija 50+', rhp: 11, neu: null }];
const FC_ON = typeof IS3 !== 'undefined' && !PX && (IS3 || FC_CFG.length > 0);
const FCT = {
  lt: { ey: 'SEB · III pakopa · mokesčio pokytis', title: (n, a, b) => `Kiek sukauptų ${n} klientas su ${b} mokesčiu, palyginti su ${a}?`,
    kNew: f => `Sukaupta (${f} mokestis)`, kOld: f => `Sukaupta (${f} mokestis)`, kDiff: 'Papildoma nauda', kDiffNeg: 'Skirtumas', paid: 'Įmokėta iš viso',
    chart: 'Sukaupta suma', xAx: 'Kaupimo metai', lNew: f => `${f} valdymo mokestis`, lOld: f => `${f} valdymo mokestis`,
    ctl: 'Keiskite kaupimo parametrus', c: 'Pradinė mėnesio įmoka, €', g: 'Metinis atlyginimo (įmokos) augimas, %', r: 'Metinė bendroji grąža (prieš mokestį), %', n: 'Kaupimo laikotarpis, metai',
    fo: 'Dabartinis mokestis, %', fn: 'Naujas mokestis, %', rsrc: 'Grąža:', own: 'Įrašyta', y: n => `${n} m.`, inc: 'Nuo įsteigimo', per: 'Viršuje pasirinktas laikotarpis',
    nsrc: 'Laikotarpis:', kid: n => `KID rekomenduojamas (${n} m.)`, ret: n => `Iki 65 m. amžiaus (${n} m.)`, hz: n => `Pavyzdys (${n} m.)`, noNew: 'Įrašykite naują mokestį – kol jis nepatvirtintas, rezultato nerodome.',
    hist: (lab, a, b, net, gr, fo) => `Fondo grąža ${lab} (${a}–${b}): ${net} per metus po mokesčio; + dabartinis ${fo} mokestis → ${gr} bendroji grąža.`,
    say: (n, d, s) => `Per ${n} m. skirtumas – ${d}. ${s}`, sumPar: (c, g, r, n) => `Prielaidos: ${c} € per mėnesį, įmoka auga ${g} per metus, bendroji grąža ${r} per metus, ${n} m.`,
    disc: 'Iliustracija, ne pažadas: būsima grąža nežinoma ir gali būti mažesnė ar neigiama. Skaičiai – nominalūs (be infliacijos), be mokesčių lengvatų ir įmokų mokesčių.',
    info: 'Du identiški kaupimo scenarijai, skiriasi tik metinis valdymo mokestis. Įmoka mokama kiekvieno mėnesio pradžioje ir kartą per metus padidėja nurodytu atlyginimo augimo procentu. Turtas kas mėnesį auga bendrąja grąža rg = (1 + R)^(1/12) − 1, iš jos atimama 1/12 metinio mokesčio (valdymo mokestis atskaitomas nuo turto, kaip ir fondo vieneto vertėje). Istorinė fondo grąža skaičiuojama iš tikrų vieneto verčių (be švenčių ir savaitgalių kopijų): (pabaigos vertė ÷ pradžios vertė)^(365,25 ÷ dienos) − 1. Ji jau yra po dabartinio mokesčio, todėl bendroji grąža gaunama pridėjus dabartinį mokestį: ((1 + R gryn.)^(1/12) − 1 + mokestis/12 + 1)^12 − 1 – taip „dabartinio mokesčio“ scenarijus tiksliai atkartoja istorinę grąžą, o mokestis neatimamas du kartus. Prielaida: per istorinį laikotarpį galiojo dabartinis mokestis; jei anksčiau jis buvo didesnis, bendroji grąža šiek tiek nuvertinta. Neįtraukta: GPM lengvata, valstybės ar darbdavio įmokos, įmokų mokesčiai, infliacija. Šaltiniai: SEB fondo vieneto vertės; dabartinis mokestis – Lietuvos banko III pakopos mokesčių lentelė; rekomenduojamas laikymo laikotarpis – SEB PID (2026-04-30).',
    rInfo: 'Čia įrašoma grąža PRIEŠ valdymo mokestį. Skaičiuoklė pati atima kiekvieno scenarijaus mokestį (kas mėnesį po 1/12). Fondų lentelėse rodoma grąža jau yra PO mokesčio (mokestis atskaitytas iš vieneto vertės), todėl jos čia tiesiogiai neperkelkite: pridėkite dabartinį mokestį (pvz. 6,47 % + 0,85 % ≈ 7,38 %) arba spauskite istorinio laikotarpio mygtuką – jis tai padaro pats. Kitaip mokestis bus atimtas du kartus ir rezultatas bus per mažas.',
    xlName: 'SEB_mokescio_skaiciuokle' },
  en: { ey: 'SEB · Pillar III · fee change', title: (n, a, b) => `How much would a ${n} client accumulate with a ${b} fee instead of ${a}?`,
    kNew: f => `Accumulated (${f} fee)`, kOld: f => `Accumulated (${f} fee)`, kDiff: 'Extra benefit', kDiffNeg: 'Difference', paid: 'Total paid in',
    chart: 'Accumulated amount', xAx: 'Years of saving', lNew: f => `${f} management fee`, lOld: f => `${f} management fee`,
    ctl: 'Change the saving parameters', c: 'Starting monthly contribution, €', g: 'Annual salary (contribution) growth, %', r: 'Annual gross return (before fee), %', n: 'Saving period, years',
    fo: 'Current fee, %', fn: 'New fee, %', rsrc: 'Return:', own: 'Entered', y: n => `${n} yr`, inc: 'Since inception', per: 'Period selected above',
    nsrc: 'Period:', kid: n => `KID recommended (${n} yr)`, ret: n => `Until age 65 (${n} yr)`, hz: n => `Example (${n} yr)`, noNew: 'Enter the new fee – no result is shown until it is set.',
    hist: (lab, a, b, net, gr, fo) => `Fund return ${lab} (${a}–${b}): ${net} a year after fee; + current ${fo} fee → ${gr} gross return.`,
    say: (n, d, s) => `Over ${n} years the difference is ${d}. ${s}`, sumPar: (c, g, r, n) => `Assumptions: €${c} a month, contribution grows ${g} a year, gross return ${r} a year, ${n} yr.`,
    disc: 'Illustration, not a promise: future returns are unknown and may be lower or negative. Nominal figures (no inflation), no tax relief or contribution fees.',
    info: 'Two identical saving scenarios that differ only in the annual management fee. The contribution is paid at the start of each month and rises once a year by the salary growth rate. Assets grow each month at the gross return rg = (1 + R)^(1/12) − 1 minus 1/12 of the annual fee (the management fee is charged on assets, as in the fund unit value). The historical fund return comes from real unit values (no holiday or weekend copies): (end value ÷ start value)^(365.25 ÷ days) − 1. It is already after the current fee, so the gross return adds the current fee back: ((1 + R net)^(1/12) − 1 + fee/12 + 1)^12 − 1 – the current-fee scenario then reproduces the historical return exactly and the fee is not deducted twice. Assumption: the current fee applied throughout the historical period; if it used to be higher, the gross return is slightly understated. Not included: income tax relief, state or employer contributions, contribution fees, inflation. Sources: SEB fund unit values; current fee – Bank of Lithuania pillar III fee table; recommended holding period – SEB KID (2026-04-30).',
    rInfo: 'Enter the return BEFORE the management fee here. The calculator deducts each scenario\'s fee itself (1/12 each month). Returns in the fund tables are already AFTER the fee (it is deducted from the unit value), so do not copy them here directly: add the current fee (e.g. 6.47% + 0.85% ≈ 7.38%) or press a historical period button – it does this for you. Otherwise the fee is deducted twice and the result is too low.',
    xlName: 'SEB_fee_calculator' } };
FCT.lv = { ...FCT.en, ey: 'SEB · III līmenis · komisijas izmaiņa', kDiff: 'Papildu ieguvums', chart: 'Uzkrātā summa', xAx: 'Uzkrāšanas gadi', ctl: 'Mainiet uzkrāšanas parametrus',
  c: 'Sākotnējā mēneša iemaksa, €', g: 'Gada algas (iemaksas) pieaugums, %', r: 'Gada bruto ienesīgums (pirms komisijas), %', n: 'Uzkrāšanas periods, gadi', fo: 'Pašreizējā komisija, %', fn: 'Jaunā komisija, %',
  kNew: f => `Uzkrāts (${f} komisija)`, kOld: f => `Uzkrāts (${f} komisija)`, paid: 'Kopā iemaksāts', lNew: f => `${f} pārvaldīšanas komisija`, lOld: f => `${f} pārvaldīšanas komisija`, inc: 'Kopš darbības sākuma', y: n => `${n} g.` };
FCT.et = { ...FCT.en, ey: 'SEB · III sammas · tasu muutus', kDiff: 'Lisakasu', chart: 'Kogutud summa', xAx: 'Kogumisaastad', ctl: 'Muutke kogumise parameetreid',
  c: 'Esialgne kuumakse, €', g: 'Aastane palga (makse) kasv, %', r: 'Aastane brutotootlus (enne tasu), %', n: 'Kogumisperiood, aastat', fo: 'Praegune tasu, %', fn: 'Uus tasu, %',
  kNew: f => `Kogutud (${f} tasu)`, kOld: f => `Kogutud (${f} tasu)`, paid: 'Kokku sisse makstud', lNew: f => `${f} valitsemistasu`, lOld: f => `${f} valitsemistasu`, inc: 'Algusest', y: n => `${n} a` };
const fcT = () => FCT[ulang] || FCT[lang] || FCT.en;
const FC = { k: FC_CFG.length ? (FC_CFG.find(c => c.k === '1996-2002') || FC_CFG[0]).k : '18+', C: 100, g: 5, rs: '5', R: 7, N: null, fo: {}, fn: {}, tip: null };
const fcFund = k => { for (const g of DATA.groups) for (const f of g.funds) if (f.name === FC_CFG.find(c => c.k === k).n) return { f, g }; return null; };
const fcFeeNow = k => { const x = fcFund(k); return x && typeof FEES !== 'undefined' ? FEES[`${x.f.provider}|${x.g.id}`] ?? null : null; };
const fcP = (x, d = 2) => x == null || !isFinite(x) ? '–' : num(x, d) + pctSfx();
const fcEur = x => x == null || !isFinite(x) ? '–' : (lang === 'lt' || ulang === 'lv' || ulang === 'et' ? num(Math.round(x), 0) + ' €' : '€' + num(Math.round(x), 0));
const fcIn = v => v == null || v === '' ? '' : (lang === 'en' ? String(v) : String(v).replace('.', ','));   // laukeliuose – kablelis
const fcD = d => iso(d).replace(/-/g, '.');

/* istorinė grynoji grąža per metus: { net, i0, i1, d0, d1 } arba null */
function fcHist(k, rs) {
  const x = fcFund(k); if (!x) return null; const f = x.f, n = f.d.length; let i0, i1 = n - 1;
  if (rs === 'inc') i0 = 0;
  else if (rs === 'per') { const r = typeof rangeFor === 'function' ? rangeFor(x.g, false) : null; if (!r) return null; i1 = lastOnOrBefore(f, r.end); i0 = lastOnOrBefore(f, r.anchor); }
  else { const e = new Date(f.d[i1] * DAY), y = +rs, t = Date.UTC(e.getUTCFullYear() - y, e.getUTCMonth(), e.getUTCDate()) / DAY; if (t < f.d[0]) return null; i0 = lastOnOrBefore(f, t); }
  if (i0 < 0 || i1 <= i0 || f.d[i1] - f.d[i0] < 365) return null;
  return { net: Math.pow(f.v[i1] / f.v[i0], 365.25 / (f.d[i1] - f.d[i0])) - 1, i0, i1, d0: f.d[i0], d1: f.d[i1], v0: f.v[i0], v1: f.v[i1], name: f.name };
}
const fcGross = (net, fo) => Math.pow(Math.pow(1 + net, 1 / 12) - 1 + fo / 12 + 1, 12) - 1;

/* kaupimas: { yA[], yB[], paid[], M } – metų pabaigos vertės (0..N) */
function fcRun(C, g, R, N, fa, fb) {
  const rg = Math.pow(1 + R, 1 / 12) - 1, ra = rg - fa / 12, rb = fb == null ? null : rg - fb / 12;
  let A = 0, B = 0, S = 0; const yA = [0], yB = [0], paid = [0];
  for (let k = 1; k <= N * 12; k++) { const c = C * Math.pow(1 + g, Math.floor((k - 1) / 12)); S += c; A = (A + c) * (1 + ra); if (rb != null) B = (B + c) * (1 + rb);
    if (k % 12 === 0) { yA.push(A); yB.push(rb == null ? null : B); paid.push(S); } }
  return { yA, yB, paid, rg, ra, rb };
}

function fcState() {
  const cfg = FC_CFG.find(c => c.k === FC.k), fo = FC.fo[FC.k] ?? fcFeeNow(FC.k), fn = FC.fn[FC.k] !== undefined ? FC.fn[FC.k] : cfg.neu;
  const N = FC.N ?? cfg.rhp, h = FC.rs === 'own' ? null : fcHist(FC.k, FC.rs);
  if (FC.rs !== 'own' && !h) FC.rs = 'own';
  const R = h && fo != null ? fcGross(h.net, fo / 100) : FC.R / 100;
  return { cfg, fo, fn, N, h, R, run: fo == null ? null : fcRun(FC.C, FC.g / 100, R, N, fo / 100, fn == null ? null : fn / 100) };
}

function fcChart(el, s) {
  const W = Math.max(300, el.clientWidth || 700), H = W < 560 ? 240 : 300, L = 64, Rm = W < 560 ? 86 : 118, T = 14, Bm = 34, t = fcT();
  const yA = s.run.yA, yB = s.run.yB, N = s.N, has = yB[N] != null, mx = Math.max(...yA, ...(has ? yB : [0])) || 1;
  const step = (() => { const r = mx / 5, p = Math.pow(10, Math.floor(Math.log10(r))); return [1, 2, 2.5, 5, 10].map(m => m * p).find(m => m >= r); })(), top = Math.ceil(mx / step) * step;
  const X = i => L + i / N * (W - L - Rm), Y = v => T + (1 - v / top) * (H - T - Bm);
  const path = a => a.map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join('');
  const k = v => v >= 1e6 ? num(v / 1e6, v % 1e6 ? 1 : 0) + ' mln. €' : v >= 1e3 ? num(v / 1e3, 0) + (lang === 'lt' ? ' tūkst. €' : 'K €') : num(v, 0) + ' €';
  let g = ''; for (let v = 0; v <= top + 1e-9; v += step) g += `<line x1="${L}" x2="${W - Rm}" y1="${Y(v)}" y2="${Y(v)}" class="fcgr"/><text x="${L - 8}" y="${Y(v) + 4}" text-anchor="end" class="fcax">${k(v)}</text>`;
  const xs = N <= 12 ? 1 : N <= 25 ? 5 : 10; for (let i = 0; i <= N; i += xs) g += `<text x="${X(i)}" y="${H - Bm + 18}" text-anchor="middle" class="fcax">${i}</text>`;
  const eA = Y(yA[N]), eB = has ? Y(yB[N]) : null, gap = has && Math.abs(eA - eB) < 30 ? (30 - Math.abs(eA - eB)) / 2 : 0, up = has && eB <= eA;
  const lab = (y, cls, txt, v, dy) => `<text x="${W - Rm + 8}" y="${y + dy}" class="fcend ${cls}"><tspan x="${W - Rm + 8}" dy="0">${hEsc(txt)}</tspan><tspan x="${W - Rm + 8}" dy="14" class="fcv">${fcEur(v)}</tspan></text>`;
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${hEsc(t.chart)}">${g}
    <text x="${(L + W - Rm) / 2}" y="${H - 2}" text-anchor="middle" class="fcax">${hEsc(t.xAx)}</text>
    ${has ? `<path d="${path(yB)}L${X(N)},${Y(0)}L${X(0)},${Y(0)}Z" class="fcarea"/>` : ''}
    <path d="${path(yA)}" class="fcl fca"/>${has ? `<path d="${path(yB)}" class="fcl fcb"/>` : ''}
    ${lab(eA, 'fca', fcP(s.fo), yA[N], (up ? gap : -gap) - 4)}${has ? lab(eB, 'fcb', fcP(s.fn), yB[N], (up ? -gap : gap) - 4) : ''}
    <line class="fcgd" x1="0" x2="0" y1="${T}" y2="${H - Bm}" hidden/>
    <rect x="${L}" y="${T}" width="${W - L - Rm}" height="${H - T - Bm}" fill="transparent" class="fchit"/></svg>`;
}

function fcRender() {
  const host = document.getElementById('fcHost'); if (!host) return; const t = fcT(), s = fcState(), cfg = s.cfg;
  const rsOpts = [['own', t.own], ...['1', '3', '5', '10'].filter(y => fcHist(FC.k, y)).map(y => [y, t.y(y)]), ['inc', t.inc], ...(fcHist(FC.k, 'per') ? [['per', t.per]] : [])];
  const seg = (n, opts, cur) => `<div class="seg wdseg fcseg" role="group" data-fc="${n}">${opts.map(([k, l]) => `<button type="button" data-k="${k}" aria-pressed="${k === cur}">${hEsc(l)}</button>`).join('')}</div>`;
  const ctl = (id, lab, v, mn, mx, st, extra = '', inf = '') => `<div class="fcctl"><label for="fc_${id}">${hEsc(lab)}${inf ? ` <button type="button" class="fcib" data-fci="${id}" aria-expanded="false" title="${hbT('src')}">i</button>` : ''}</label>${inf ? `<p class="fcnote fcinf" id="fci_${id}" hidden>${hEsc(inf)}</p>` : ''}<div class="fcrow"><input type="range" id="fcr_${id}" data-fcv="${id}" min="${mn}" max="${mx}" step="${st}" value="${v ?? ''}" aria-label="${hEsc(lab)}"><input type="text" id="fc_${id}" data-fcv="${id}" value="${fcIn(v)}" inputmode="decimal" autocomplete="off"></div>${extra}</div>`;
  host.innerHTML = `<section class="wdhero hbig fc" id="hb_fc">
    <div class="wdtop"><span class="ey">${hEsc(FC_II ? t.ey.replace(/III/, 'II') : t.ey).toUpperCase()}</span>${seg('k', FC_CFG.map(c => [c.k, c.lab || c.n]), FC.k)}<span class="hbtools"><button type="button" class="btn ico" data-hbt="cp" title="${hbT('cp')}" aria-label="${hbT('cp')}">⧉</button><button type="button" class="btn ico" data-hbt="png" title="PNG" aria-label="PNG">⤓</button><button type="button" class="btn ico" data-hbt="xl" title="Excel" aria-label="Excel">X</button><button type="button" class="btn ico" data-hbt="i" title="${hbT('src')}" aria-label="${hbT('src')}">i</button></span></div>
    <h2 class="wdq hbq" id="fcTitle"></h2>
    <div class="fckpi" id="fcKpi"></div>
    <p class="wdsay" id="fcSay" hidden></p>
    <p class="fcpar" id="fcPar"></p>
    <div class="fcch"><div class="fcchh">${hEsc(t.chart)}</div><div id="fcSvg"></div><div class="fctip" hidden></div><div class="fcleg" id="fcLeg"></div></div>
    <div class="hbnopng"><h3 class="fcctlh">${hEsc(t.ctl)}</h3>
    <div class="fcgrid">
      <div>${ctl('C', t.c, FC.C, 10, 1000, 10)}${ctl('g', t.g, FC.g, 0, 10, 0.5)}${ctl('fo', t.fo, s.fo, 0, 2, 0.01)}</div>
      <div>${ctl('R', t.r, +(s.R * 100).toFixed(2), -2, 12, 0.01, `<div class="fcsrc"><span>${hEsc(t.rsrc)}</span>${seg('rs', rsOpts, FC.rs)}</div><p class="fcnote" id="fcHist"></p>`, t.rInfo)}
        ${ctl('N', t.n, s.N, 1, 50, 1, `<div class="fcsrc"><span>${hEsc(t.nsrc)}</span>${seg('n', [['kid', (FC_II ? (cfg.ret ? t.ret : t.hz) : t.kid)(cfg.rhp)]], FC.N == null ? 'kid' : '')}</div>`)}${ctl('fn', t.fn, s.fn, 0, 2, 0.01)}</div>
    </div></div>
    <p class="fcdisc">${hEsc(t.disc)}</p>
    <p class="hbinfo" hidden>${hEsc(t.info)}</p></section>`;
  fcDyn();
}

/* kintanti dalis (tempiant slankiklį valdikliai neperpiešiami) */
function fcDyn() {
  const host = document.getElementById('fcHost'); if (!host || !document.getElementById('fcKpi')) return; const t = fcT(), s = fcState(), cfg = s.cfg, $f = id => document.getElementById(id);
  const has = s.run && s.fn != null, N = s.N, A = s.run ? s.run.yA[N] : null, B = has ? s.run.yB[N] : null, D = has ? B - A : null, fnT = s.fn == null ? '…' : fcP(s.fn);
  const hist = s.h ? t.hist(FC.rs === 'inc' ? t.inc : FC.rs === 'per' ? '' : t.y(FC.rs), fcD(s.h.d0), fcD(s.h.d1), fcP(s.h.net * 100), fcP(s.R * 100), fcP(s.fo)) : '';
  const pars = t.sumPar(num(FC.C, 0), fcP(FC.g, 1), fcP(s.R * 100), N), title = t.title(cfg.n, fcP(s.fo), fnT);
  HB.fc = { id: 'fc', title, say: has ? t.say(N, fcEur(D), pars) + ' ' + t.disc : t.noNew, info: t.info, xl: fcXl };
  $f('fcTitle').textContent = title;
  $f('fcKpi').innerHTML = `<div><b class="fcg">${fcEur(B)}</b><span>${hEsc(t.kNew(fnT))}</span></div><div><b>${fcEur(A)}</b><span>${hEsc(t.kOld(fcP(s.fo)))}</span></div><div><b class="fcg">${D == null ? '–' : (D < 0 ? '−' : '+') + fcEur(Math.abs(D))}</b><span>${hEsc(D != null && D < 0 ? t.kDiffNeg : t.kDiff)}</span></div>`;
  $f('fcSay').hidden = has; $f('fcSay').textContent = t.noNew;
  $f('fcPar').textContent = pars + (s.run ? ` ${t.paid}: ${fcEur(s.run.paid[N])}.` : '');
  $f('fcHist').textContent = hist; $f('fcHist').hidden = !hist;
  $f('fcLeg').innerHTML = `<span><i class="fcb"></i>${hEsc(t.lNew(fnT))}</span><span><i class="fca"></i>${hEsc(t.lOld(fcP(s.fo)))}</span>`;
  host.querySelectorAll('[data-fc="rs"] button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === FC.rs));
  host.querySelectorAll('[data-fc="n"] button').forEach(b => b.setAttribute('aria-pressed', FC.N == null));
  const act = document.activeElement, sync = (id, v) => host.querySelectorAll(`[data-fcv="${id}"]`).forEach(el => { if (el !== act) el.value = el.type === 'range' ? v : fcIn(v); });
  sync('R', +(s.R * 100).toFixed(2)); sync('N', N);
  const sv = $f('fcSvg'); sv.innerHTML = s.run ? fcChart(sv, s) : ''; if (s.run) fcHover(sv, s);
}

function fcHover(sv, s) {
  const svg = sv.querySelector('svg'), hit = svg.querySelector('.fchit'), gd = svg.querySelector('.fcgd'), tip = sv.parentNode.querySelector('.fctip'), t = fcT();
  const x0 = +hit.getAttribute('x'), w = +hit.getAttribute('width'), N = s.N;
  const mv = e => { const r = svg.getBoundingClientRect(), px = (e.clientX - r.left) * (svg.viewBox.baseVal.width / r.width), i = Math.max(0, Math.min(N, Math.round((px - x0) / w * N))), x = x0 + i / N * w;
    gd.setAttribute('x1', x); gd.setAttribute('x2', x); gd.hidden = false; const a = s.run.yA[i], b = s.run.yB[i];
    tip.innerHTML = `<b>${t.y(i)}</b><br>${hEsc(t.kOld(fcP(s.fo)))}: ${fcEur(a)}${b != null ? `<br>${hEsc(t.kNew(fcP(s.fn)))}: ${fcEur(b)}<br>${hEsc(t.kDiff)}: ${fcEur(b - a)}` : ''}<br>${hEsc(t.paid)}: ${fcEur(s.run.paid[i])}`;
    tip.hidden = false; tip.style.left = Math.min(r.width - 220, Math.max(0, x / svg.viewBox.baseVal.width * r.width + 12)) + 'px'; };
  hit.addEventListener('mousemove', mv); hit.addEventListener('mouseleave', () => { gd.hidden = true; tip.hidden = true; });
}

/* Excel įrodymų failas: „Skaičiuoklė“ (mėlyni parametrai → formulės), „Mėnesiai“ (720 mėn. – keičiant laikotarpį Excel'yje rezultatai persiskaičiuoja), „Metai“, „Istorija“ */
async function fcXl() {
  const s = fcState(), t = fcT(), L = lang === 'lt'; if (!s.run) return;
  const wb = XL.book(), SK = L ? 'Skaičiuoklė' : 'Calculator', MN = L ? 'Mėnesiai' : 'Months', MT = L ? 'Metai' : 'Years', IS = L ? 'Istorija' : 'History', MAXM = 720;
  const fo = s.fo / 100, fn = s.fn == null ? fo : s.fn / 100, run = fcRun(FC.C, FC.g / 100, s.R, Math.max(s.N, 50), fo, fn);
  const pc = (v, s0 = 'in') => ({ v, z: '0.00%', s: s0 });
  const sk = [[{ v: t.title(s.cfg.n, fcP(s.fo), fcP(s.fn == null ? s.fo : s.fn)), s: 'title' }],
    [{ v: (L ? 'Mėlyni skaičiai – pradiniai duomenys (galite keisti); juodi – formulės. ' : 'Blue numbers – inputs (you may change them); black – formulas. ') + t.disc, s: 'note' }], [],
    [{ v: L ? 'Parametras' : 'Parameter', s: 'hdr' }, { v: L ? 'Reikšmė' : 'Value', s: 'hdr' }, { v: L ? 'Paaiškinimas' : 'Explanation', s: 'hdr' }],
    [L ? 'Fondas' : 'Fund', s.cfg.n, ''],
    [t.c, { v: FC.C, z: '#,##0.00', s: 'in' }, L ? 'Mokama kiekvieno mėnesio pradžioje' : 'Paid at the start of each month'],
    [t.g, pc(FC.g / 100), L ? 'Įmoka padidėja kartą per metus' : 'Contribution rises once a year'],
    [t.n, { v: s.N, z: '0', s: 'in' }, L ? `1–${MAXM / 12} m.` : `1–${MAXM / 12} yr`],
    [t.fo, pc(fo), L ? `Lietuvos banko ${FC_II ? 'II' : 'III'} pakopos mokesčių lentelė` : `Bank of Lithuania pillar ${FC_II ? 'II' : 'III'} fee table`],
    [t.fn, pc(fn), s.fn == null ? (L ? 'NEPATVIRTINTA – įrašykite naują mokestį' : 'NOT CONFIRMED – enter the new fee') : (L ? 'SEB pranešimas' : 'SEB announcement')],
    [L ? 'Istorinė grynoji grąža per metus (po mokesčio)' : 'Historical net return a year (after fee)', s.h ? { f: `'${IS}'!B9`, v: s.h.net, z: '0.00%', s: 'calc' } : '–', s.h ? (L ? 'Iš lapo „Istorija“' : 'From the History sheet') : (L ? 'Grąža įrašyta ranka' : 'Return entered manually')],
    [t.r, s.h ? { f: '((1+B11)^(1/12)-1+B9/12+1)^12-1', v: s.R, z: '0.00%', s: 'calc' } : pc(s.R), s.h ? (L ? 'Istorinė grąža + dabartinis mokestis (mėnesio lygiu)' : 'Historical return + current fee (monthly level)') : ''],
    [L ? 'Bendroji mėnesio grąža' : 'Gross monthly return', { f: '(1+B12)^(1/12)-1', v: run.rg, z: '0.0000%', s: 'calc' }, '(1+R)^(1/12)−1'],
    [L ? 'Mėnesio grąža, dabartinis mokestis' : 'Monthly return, current fee', { f: 'B13-B9/12', v: run.ra, z: '0.0000%', s: 'calc' }, L ? 'rg − mokestis/12' : 'rg − fee/12'],
    [L ? 'Mėnesio grąža, naujas mokestis' : 'Monthly return, new fee', { f: 'B13-B10/12', v: run.rb, z: '0.0000%', s: 'calc' }, L ? 'rg − mokestis/12' : 'rg − fee/12'], [],
    [{ v: L ? 'Rezultatai' : 'Results', s: 'hdr' }, { v: '', s: 'hdr' }, { v: '', s: 'hdr' }]];
  const M0 = 5, last = `${M0 + MAXM - 1}`, N = s.N;
  sk.push([t.kOld(fcP(s.fo)), { f: `INDEX('${MN}'!E${M0}:E${last},B8*12)`, v: run.yA[N], z: '#,##0.00', s: 'res' }, '']);
  sk.push([t.kNew(fcP(s.fn == null ? s.fo : s.fn)), { f: `INDEX('${MN}'!F${M0}:F${last},B8*12)`, v: run.yB[N], z: '#,##0.00', s: 'res' }, '']);
  sk.push([t.kDiff, { f: 'B19-B18', v: run.yB[N] - run.yA[N], z: '#,##0.00', s: 'res' }, L ? 'Naujas − dabartinis' : 'New − current']);
  sk.push([t.paid, { f: `INDEX('${MN}'!D${M0}:D${last},B8*12)`, v: run.paid[N], z: '#,##0.00', s: 'calc' }, '']);
  sk.push([]); sk.push([{ v: t.info, s: 'note' }]);
  const R = r => `'${SK}'!$B$${r}`, mn = [[{ v: L ? 'Kaupimas kas mėnesį' : 'Monthly accumulation', s: 'title' }], [{ v: L ? 'Vertė = (praėjusio mėnesio vertė + įmoka) × (1 + mėnesio grąža)' : 'Value = (previous value + contribution) × (1 + monthly return)', s: 'note' }], [],
    [{ v: L ? 'Mėnuo' : 'Month', s: 'hdr' }, { v: L ? 'Metai' : 'Year', s: 'hdr' }, { v: L ? 'Įmoka, €' : 'Contribution, €', s: 'hdr' }, { v: t.paid + ', €', s: 'hdr' }, { v: t.kOld(fcP(s.fo)), s: 'hdr' }, { v: t.kNew(fcP(s.fn == null ? s.fo : s.fn)), s: 'hdr' }, { v: t.kDiff, s: 'hdr' }]];
  let A = 0, B = 0, S = 0; const rg = run.rg;
  for (let k = 1; k <= MAXM; k++) { const r = M0 + k - 1, c = FC.C * Math.pow(1 + FC.g / 100, Math.floor((k - 1) / 12)); S += c; A = (A + c) * (1 + rg - fo / 12); B = (B + c) * (1 + rg - fn / 12);
    mn.push([k, { f: `INT((A${r}-1)/12)+1`, v: Math.floor((k - 1) / 12) + 1 }, { f: `${R(6)}*(1+${R(7)})^(B${r}-1)`, v: c, z: '#,##0.00' },
      { f: k === 1 ? `C${r}` : `D${r - 1}+C${r}`, v: S, z: '#,##0.00' }, { f: `(${k === 1 ? '0' : `E${r - 1}`}+C${r})*(1+${R(14)})`, v: A, z: '#,##0.00' },
      { f: `(${k === 1 ? '0' : `F${r - 1}`}+C${r})*(1+${R(15)})`, v: B, z: '#,##0.00' }, { f: `F${r}-E${r}`, v: B - A, z: '#,##0.00' }]); }
  const yr = [[{ v: t.chart + ' (' + (L ? 'metų pabaigoje' : 'at year end') + ')', s: 'title' }], [], [{ v: L ? 'Metai' : 'Year', s: 'hdr' }, { v: t.paid, s: 'hdr' }, { v: t.kOld(fcP(s.fo)), s: 'hdr' }, { v: t.kNew(fcP(s.fn == null ? s.fo : s.fn)), s: 'hdr' }, { v: t.kDiff, s: 'hdr' }]];
  for (let y = 1; y <= N; y++) { const r = M0 + 12 * y - 1; yr.push([y, { f: `'${MN}'!D${r}`, v: run.paid[y], z: '#,##0' }, { f: `'${MN}'!E${r}`, v: run.yA[y], z: '#,##0' }, { f: `'${MN}'!F${r}`, v: run.yB[y], z: '#,##0' }, { f: `D${yr.length + 1}-C${yr.length + 1}`, v: run.yB[y] - run.yA[y], z: '#,##0' }]); }
  XL.sheet(wb, SK, sk, { cols: [52, 16, 60] });
  XL.sheet(wb, MT, yr, { cols: [8, 16, 22, 22, 16], freeze: { r: 3, c: 1 } });
  XL.sheet(wb, MN, mn, { cols: [8, 8, 14, 16, 22, 22, 14], freeze: { r: 4, c: 1 } });
  if (s.h) XL.sheet(wb, IS, [[{ v: (L ? 'Istorinė grąža: ' : 'Historical return: ') + s.h.name, s: 'title' }],
    [{ v: L ? 'Vieneto vertės – SEB (tikros skelbimo dienos, be švenčių kopijų).' : 'Unit values – SEB (real publication days, no holiday copies).', s: 'note' }], [],
    [{ v: L ? 'Rodiklis' : 'Item', s: 'hdr' }, { v: L ? 'Reikšmė' : 'Value', s: 'hdr' }],
    [L ? 'Pradžios data' : 'Start date', { v: s.h.d0 + 25569, z: 'yyyy-mm-dd', s: 'in' }], [L ? 'Pradžios vieneto vertė' : 'Start unit value', { v: s.h.v0, z: '0.0000', s: 'in' }],
    [L ? 'Pabaigos data' : 'End date', { v: s.h.d1 + 25569, z: 'yyyy-mm-dd', s: 'in' }], [L ? 'Pabaigos vieneto vertė' : 'End unit value', { v: s.h.v1, z: '0.0000', s: 'in' }],
    [L ? 'Grynoji grąža per metus' : 'Net return a year', { f: '(B8/B6)^(365.25/(B7-B5))-1', v: s.h.net, z: '0.00%', s: 'res' }]], { cols: [34, 16] });
  await XL.save(wb, `${t.xlName}_${FC.k.replace('+', 'plus')}_${iso(s.h ? s.h.d1 : Date.now() / DAY | 0)}.xlsx`);
}
window.fcXl = fcXl;

(function fcInit() {
  if (!FC_ON) return; const ov = document.querySelector('.ovwrap'); if (!ov) return;
  const host = document.createElement('div'); host.id = 'fcHost'; ov.after(host); ov.hidden = true;
  host.addEventListener('click', e => { const ib = e.target.closest('[data-fci]'); if (ib) { e.preventDefault(); const p = document.getElementById('fci_' + ib.dataset.fci); p.hidden = !p.hidden; ib.setAttribute('aria-expanded', !p.hidden); return; }
    const b = e.target.closest('[data-fc] button'); if (!b) return; const n = b.parentNode.dataset.fc, k = b.dataset.k;
    if (n === 'k') { FC.k = k; FC.N = null; fcRender(); return; } if (n === 'rs') FC.rs = k; else if (n === 'n') FC.N = null; fcDyn(); });
  host.addEventListener('input', e => { const el = e.target.closest('[data-fcv]'); if (!el) return; const id = el.dataset.fcv, raw = el.value.replace(/\s/g, '').replace(',', '.').replace('−', '-'), v = raw === '' ? null : +raw;
    if (v != null && !isFinite(v)) return;   // kablelis arba taškas (savininkas 2026-12-01)
    const tw = host.querySelector(`[data-fcv="${id}"]:not(#${el.id})`); if (tw) tw.value = tw.type === 'range' ? (v ?? '') : fcIn(v);
    if (id === 'C' && v != null) FC.C = v; else if (id === 'g' && v != null) FC.g = v; else if (id === 'R' && v != null) { FC.R = v; FC.rs = 'own'; } else if (id === 'N' && v != null) FC.N = Math.max(1, Math.min(60, Math.round(v)));
    else if (id === 'fo') FC.fo[FC.k] = v; else if (id === 'fn') FC.fn[FC.k] = v;
    fcDyn(); });
  const pb = document.getElementById('periodbar'); if (pb) ['click', 'change'].forEach(ev => pb.addEventListener(ev, () => setTimeout(fcRender, 80)));   // „Viršuje pasirinktas laikotarpis“
  let rw = 0; addEventListener('resize', () => { clearTimeout(rw); rw = setTimeout(fcDyn, 150); });
  fcRender();
})();
