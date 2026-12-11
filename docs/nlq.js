/* Ketvirtinis „Rinkų komentaras“ klientams (savininkas 2026-12-10).
   LT + EN, tik Lietuvos (SEB II pakopos) fondai, JOKIO lyginimo su konkurentais, ne daugiau kaip ~400 žodžių; po IV ketvirčio – visi metai.
   Skaičiai: rinkos – Morningstar mėnesio grąžos eurais (ETF, sekantys indeksą; data/nlq_monthly.csv), fondai – vieneto vertės (data.js),
   portfelio sudėtis – NL.chk (lookthrough). Tekstas – data/nlq_text/<YYYY-Qn>.json: p[] = {lt, en, n[]}, n – paraštės pastabos:
   {s, q, num, check} – šaltinio citata; {m: raktas} – rinkos grąža; {seb: 'q'|'ytd'} – SEB fondų grąžos; {mix: 'bd', funds: [...]} – sudėtis.
   Duomenų pastabų skaičiai patikrinami automatiškai (✓ / ✗). {fixed: true} – nekintama pabaigos pastraipa. */
const QS = {
  lt: { sw: ['Mėnesio (vidinis)', 'Ketvirtinis (klientams)'], hTop: 'Ketvirtinis rinkų komentaras klientams',
    nTop: 'Lietuvių ir anglų kalbomis, tik apie UAB „SEB investicijų valdymas“ valdomus fondus, be lyginimo su kitais valdytojais. Rašoma per pirmą savaitę po ketvirčio; po IV ketvirčio – apie visus metus.',
    per: 'Laikotarpis', cp: 'Kopijuoti tekstą', cpOk: 'Nukopijuota ✓', hLet: 'Komentaro tekstas',
    nLet: 'Dešinėje – kiekvieno skaičiaus šaltinis: citata arba mūsų duomenys su automatine patikra (✓ sutampa, ✗ nesutampa). Kopijuojant paraštė nepatenka.',
    hMk: 'Rinkos eurais (Morningstar)', hSeb: 'SEB II pakopos fondų grąža', hRul: 'Rašymo taisyklės',
    nMk: 'Kiekvieną indeksą atstovauja jį sekantis kaupiamasis ETF (dividendai lieka fonde, grąža – po ETF mokesčių). Grąža eurais = vieneto vertės pokytis; JAV dolerių fondams – perskaičiuota ECB kursu. Nuo Bloomberg indeksų gali skirtis apie 0,1–0,6 p. p.',
    nSeb: 'Iš vieneto verčių (tik tikros skelbimo dienos). Tik SEB fondai – klientų komunikacijoje su kitais valdytojais nesilyginame.',
    words: (n, lt) => `${n} žodž.${lt ? ' (riba ~400)' : ' (EN vertimas; riba taikoma LT tekstui)'}`, none: 'Šiam laikotarpiui komentaro dar nėra – lentelės žemiau jau paruoštos.',
    draft: d => `Claude juodraštis ${d} – patikrinkite`, trial: 'BANDOMASIS', fxs: 'Kaip skaičiuojama',
    q: 'Ketvirtis', y: 'Metai', ytd: 'Nuo metų pradžios', etf: 'ETF (Morningstar)', eq: 'Akcijos', bd: 'Obligacijos',
    how: 'Kaip atsinaujina?', howL: ['<b>Rinkų grąžos</b> – Claude per pirmas dienas po ketvirčio parsisiunčia iš Morningstar ETF vieneto vertes ketvirčio pabaigoje; euro kursas – ECB, kasdien.',
      '<b>SEB fondų grąžos</b> – automatiškai kiekvieną darbo dieną.', '<b>Teksto juodraštis (LT + EN)</b> – Claude parašo per pirmas 2 darbo dienas po ketvirčio; prie kiekvieno skaičiaus – šaltinis.',
      '<b>Patvirtinimas</b> – jūs. Kol nepatvirtinta, viršuje rodoma „Claude juodraštis – patikrinkite“.'],
    rules: ['Ne daugiau kaip ~400 žodžių; struktūra: nuotaika ir SEB fondai → JAV → Europa → Azija ir besivystančios → centriniai bankai → obligacijos → energetika → rizikos → nekintama pabaiga.',
      'Tik SEB fondai; jokio lyginimo su kitais valdytojais ar jų vietų.', 'Kiekviena rinkos grąža – eurais, su indekso pavadinimu.',
      'Kiekvienas skaičius – su šaltiniu: mūsų duomenys (tikrinami automatiškai) arba pilnas šaltinio sakinys.',
      'Priežastys – tik tos, kurias nurodo šaltinis; vertinimai (rizikos) pažymimi ir patvirtinami SEB komandos.', 'EN versija – to paties teksto vertimas.'] },
  en: { sw: ['Monthly (internal)', 'Quarterly (clients)'], hTop: 'Quarterly market commentary for clients',
    nTop: 'In Lithuanian and English, only about funds managed by UAB SEB investicijų valdymas, no comparison with other managers. Written in the first week after quarter end; after Q4 it covers the whole year.',
    per: 'Period', cp: 'Copy text', cpOk: 'Copied ✓', hLet: 'Commentary text',
    nLet: 'On the right – the source of every number: a quote, or our data with an automatic check (✓ matches, ✗ does not). The margin is not copied.',
    hMk: 'Markets in euro (Morningstar)', hSeb: 'SEB pillar II fund returns', hRul: 'Writing rules',
    nMk: 'Each index is represented by an accumulating ETF tracking it (dividends stay in the fund, returns after ETF fees). Euro return = change in unit value; USD funds converted at the ECB rate. May differ from Bloomberg index figures by about 0.1–0.6 pp.',
    nSeb: 'From unit values (real publication days only). SEB funds only – client communication does not compare with other managers.',
    words: (n, lt) => `${n} words${lt ? ' (limit ~400)' : ' (EN translation; the limit applies to the LT text)'}`, none: 'No commentary for this period yet – the tables below are ready.',
    draft: d => `Claude draft ${d} – please check`, trial: 'TRIAL', fxs: 'How it is calculated',
    q: 'Quarter', y: 'Year', ytd: 'Year to date', etf: 'ETF (Morningstar)', eq: 'Equities', bd: 'Bonds',
    how: 'How is it updated?', howL: ['<b>Market returns</b> – Claude downloads them from Morningstar in the first 2 working days after quarter end (monthly returns in euro).',
      '<b>SEB fund returns</b> – automatically every working day.', '<b>Draft text (LT + EN)</b> – Claude writes it in the first 2 working days after quarter end, with a source for every number.',
      '<b>Approval</b> – you. Until approved, the top says “Claude draft – please check”.'],
    rules: ['About 400 words at most; structure: mood and SEB funds → US → Europe → Asia and emerging → central banks → bonds → energy → risks → fixed closing paragraph.',
      'SEB funds only; no comparison with other managers or rankings.', 'Every market return in euro, with the index name.',
      'Every number has a source: our data (checked automatically) or the full source sentence.',
      'Causes only as stated by a source; judgements (risks) are marked and approved by the SEB team.', 'The EN version is a translation of the same text.'] },
};
const qT = () => QS[lang] || QS.en;
const $ = id => document.getElementById(id);
const FIXED = {
  lt: 'UAB „SEB investicijų valdymas“ valdomi pensijų fondai remiasi plačiai diversifikuota investavimo strategija, kuri neapsiriboja viena rinka ar sektoriumi. Tai leidžia lanksčiau reaguoti į rinkos pokyčius. Tvarumas ir toliau išlieka vienas svarbiausių investicijų valdymo aspektų.',
  en: 'The pension funds managed by UAB SEB investicijų valdymas follow a broadly diversified investment strategy that is not limited to a single market or sector. This allows them to respond more flexibly to market changes. Sustainability remains one of the most important aspects of our investment management.' };
const SEB_CODE = { turto: 'SBN-TIPF', '1961-1967': 'SBN-61/67', '1968-1974': 'SBN-68/74', '1975-1981': 'SBN-75/81', '1982-1988': 'SBN-82/88', '1989-1995': 'SBN-89/95', '1996-2002': 'SBN-96/02', '2003-2009': 'SBN-03/09' };
const ROM = ['I', 'II', 'III', 'IV'];
let CL = localStorage.getItem('nlqLang') || 'lt';   // komentaro kalba (nepriklauso nuo svetainės kalbos)

/* ---------- laikotarpiai ---------- */
const ymS = (y, m) => `${y}-${String(m).padStart(2, '0')}`;
function perOf(k) {   // '2026-Q3'
  const y = +k.slice(0, 4), q = +k.slice(-1), e = q * 3;
  const mq = [e - 2, e - 1, e].map(m => ymS(y, m)), my = Array.from({ length: e }, (_, i) => ymS(y, i + 1));
  const end = new Date(Date.UTC(y, e, 0)).toISOString().slice(0, 10), q0 = new Date(Date.UTC(y, e - 3, 0)).toISOString().slice(0, 10), y0 = `${y - 1}-12-31`;
  return { k, y, q, mq, my, end, q0, y0, full: q === 4 };
}
function periods() {
  const ks = new Set(Object.keys(NLQ.txt || {})), months = Object.values(NLQ.m).map(o => Object.keys(o).sort().pop()).sort()[0];   // visų rinkų paskutinis bendras mėnuo
  if (months) { const [y, m] = months.split('-').map(Number); for (let yy = 2025; yy <= y; yy++) for (let q = 1; q <= 4; q++) if (yy < y || q * 3 <= m) ks.add(`${yy}-Q${q}`); }
  return [...ks].sort().reverse();
}
const perLab = P => CL === 'en' || lang !== 'lt' ? (P.full ? `${P.y} (Q4 and full year)` : `Q${P.q} ${P.y}`) : (P.full ? `${P.y} m. (IV ketv. ir metai)` : `${P.y} m. ${ROM[P.q - 1]} ketvirtis`);

/* ---------- skaičiai ---------- */
function mkRet(key, months) {   // Morningstar mėnesio grąžų sandauga – tik palyginimui
  const o = NLQ.m[key] || {}, ms = months.map(m => o[m]);
  if (ms.some(x => x == null)) return null;
  return { r: (ms.reduce((a, x) => a * (1 + x / 100), 1) - 1) * 100, ms };
}
/* pagrindinis skaičiavimas (savininkas 2026-12-11: „kaip mokinukui“, kad galėtų patikrinti pirminiame šaltinyje):
   kaupiamojo ETF vieneto vertė (NAV) laikotarpio pradžioje ir pabaigoje; USD fondai – perskaičiuojami ECB EUR/USD kursu */
const navAt = (key, d) => { const o = (NLQ.nav || {})[key] || {}, ds = Object.keys(o).filter(x => x <= d).sort(), x = ds.pop(); return x && dayOf(d) - dayOf(x) <= 5 ? [x, o[x]] : null; };
function mkQ(key, P, year) {
  const I = NLQ.ins.find(i => i.key === key) || {}, a = navAt(key, year ? P.y0 : P.q0), b = navAt(key, P.end);
  if (!a || !b) return null;
  const usd = I.ccy === 'USD', fa = usd ? (NLQ.fx || {})[a[0]] : null, fb = usd ? (NLQ.fx || {})[b[0]] : null;
  if (usd && (!fa || !fb)) return null;
  const ea = usd ? a[1] / fa[1] : a[1], eb = usd ? b[1] / fb[1] : b[1];
  return { r: (eb / ea - 1) * 100, a, b, fa, fb, ea, eb, usd, I, chain: mkRet(key, year ? P.my : P.mq) };
}
const nv = (x, d = 4) => x.toFixed(d).replace('.', ',');
function steps(R) {   // žingsnis po žingsnio – ką ir kur patikrinti
  const I = R.I, c = I.ccy;
  return `<ol class="st">
<li>Fondas: <b>${hEsc(I.etf)}</b>, ISIN <b>${hEsc(I.isin)}</b> – kaupiamasis (dividendai lieka fonde), todėl vieneto vertės pokytis = visa grąža. Seka indeksą ${hEsc(I.index)}.</li>
<li>Vieneto vertė (NAV, ${c}): ${R.a[0]} – <b>${nv(R.a[1])}</b>; ${R.b[0]} – <b>${nv(R.b[1])}</b>. Kur patikrinti: fondo valdytojo svetainėje (pagal ISIN, „NAV history“) arba Morningstar fondo puslapyje.</li>
${R.usd ? `<li>ECB euro kursas: ${R.fa[0]} – 1 EUR = <b>${nv(R.fa[1])}</b> USD; ${R.fb[0]} – 1 EUR = <b>${nv(R.fb[1])}</b> USD (ecb.europa.eu, „Euro foreign exchange reference rates“).</li>
<li>Vertė eurais: ${nv(R.a[1])} ÷ ${nv(R.fa[1])} = ${nv(R.ea)} EUR; ${nv(R.b[1])} ÷ ${nv(R.fb[1])} = ${nv(R.eb)} EUR.</li>` : ''}
<li>Grąža: ${nv(R.eb)} ÷ ${nv(R.ea)} − 1 = <b>${qPct(R.r)}</b>.</li>
${R.chain ? `<li class="cmp">Palyginimui – Morningstar mėnesio grąžų eurais sandauga: ${R.chain.ms.map(v => `(1 ${v < 0 ? '−' : '+'} ${f2(Math.abs(v))} %)`).join(' × ')} − 1 = ${qPct(R.chain.r)}${R.usd ? ' (Morningstar naudoja kitą valiutos kurso laiką, todėl USD fondams skiriasi apie 0,2–0,3 p. p.)' : ''}.</li>` : ''}
</ol>`;
}
function at(s, day) { if (!s || !s.d.length) return null; const i = lastOnOrBefore(s, day); return i < 0 ? null : [s.d[i], s.v[i]]; }
function sebRows(P) {
  const out = [];
  DATA.groups.slice().sort((a, b) => (a.id === 'turto' ? '0' : a.id).localeCompare(b.id === 'turto' ? '0' : b.id)).forEach(g => g.funds.filter(f => f.provider === 'SEB').forEach(f => {
    const e = at(f, dayOf(P.end)), q0 = at(f, dayOf(P.q0)), y0 = at(f, dayOf(P.y0)), ok = e && dayOf(P.end) - e[0] <= 6;
    const r = (a) => ok && a && a[0] > dayOf(P.y0) - 400 && f.d[0] <= a[0] ? { r: (e[1] / a[1] - 1) * 100, a, e } : null;
    out.push({ g: g.id, name: f.name, code: SEB_CODE[g.id], q: r(q0), ytd: r(y0) });
  }));
  return out;
}
const f2 = (x, d = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(d).replace('.', lang === 'lt' ? ',' : '.');
const qPct = (x, d = 2) => x == null ? '–' : (x > 0 ? '+' : '') + f2(x, d) + ' %';
const numsIn = s => (String(s).match(/\d+(?:[,.]\d+)?/g) || []).map(x => ({ v: parseFloat(x.replace(',', '.')), d: (x.split(/[,.]/)[1] || '').length }));
const same = (a, n) => Math.abs(Math.round(Math.abs(a) * 10 ** n.d) / 10 ** n.d - n.v) < 1e-9;
const mixOf = (P, code, k) => { const r = (NL.chk || []).find(x => x.d === P.end && x.c === code); return r ? r[k] : null; };

/* ---------- paraštės pastabos ---------- */
function noteHtml(x, j, P, SRC) {
  const nums = [].concat(x.num || []), chip = nums.concat(x.w || []).map(n => `<span class="nnum">${hEsc(n)}</span>`).join(' ');
  // teiginiai be skaičių (savininkas 2026-12-11: tekste – kuo mažiau skaičių, skaičiai – paraštėje kaip įrodymas):
  // lo/hi – grąžos ribos (pvz. „pakilo“ = lo 0), best/worst – geriausia/blogiausia tarp išvardytų, gt – didesnė už kito rakto
  const claim = (r, all) => { const why = [];
    if (x.lo != null && !(r > x.lo)) why.push(`turi būti > ${x.lo} %`); if (x.hi != null && !(r < x.hi)) why.push(`turi būti < ${x.hi} %`);
    if (x.best && x.best.some(k => all(k) != null && all(k) > r)) why.push('ne geriausia'); if (x.worst && x.worst.some(k => all(k) != null && all(k) < r)) why.push('ne blogiausia');
    if (x.gt && !(r > all(x.gt))) why.push(`turi būti didesnė nei ${x.gt}`); return why; };
  const fold = body => `<details class="fxd"><summary>${qT().fxs}</summary><div class="nf">${body}</div></details>`;   // formulė – suskleista (savininkas 2026-12-09)
  const okS = b => b ? '<span class="nok">✓</span>' : '<span class="nbad">✗ nesutampa – pataisykite</span>';
  if (x.m) {
    const I = NLQ.ins.find(i => i.key === x.m) || {}, Y = mkQ(x.m, P, true), R = mkQ(x.m, P, false), base = x.p === 'y' ? Y : R;
    const why = base ? claim(base.r, k => { const z = mkQ(k, P, x.p === 'y'); return z && z.r; }) : ['nėra duomenų'];
    const good = base && !why.length && nums.every(s => numsIn(s).every(n => same(base.r, n)));
    const cmp = base && (x.best || x.worst) ? `<div class="nf">Palyginimas: ${(x.best || x.worst).map(k => { const z = mkQ(k, P, x.p === 'y'), I2 = NLQ.ins.find(i => i.key === k) || {}; return `${hEsc(I2.index || k)} ${z ? qPct(z.r) : '–'}`; }).join('; ')}</div>` : '';
    return `<div class="nq" data-j="${j}"><div class="ns">${chip} ${hEsc(I.index || x.m)}, eurais: ${base ? `<b>${qPct(base.r)}</b> ${okS(good)}${why.length ? ` <span class="nbad">${why.join('; ')}</span>` : ''}` : '<span class="nbad">nėra duomenų</span>'}</div>${base ? fold(steps(base) + cmp) : ''}</div>`;
  }
  if (x.seb) {
    const R = sebRows(P).filter(r => r[x.seb]), vals = R.map(r => r[x.seb].r), pos = vals.filter(v => v > 0).length;
    const why = [];   // pos – kiek fondų su teigiama grąža (skaičius arba 'all'), neg – kurios grupės neigiamos
    if (x.pos != null && pos !== (x.pos === 'all' ? vals.length : x.pos)) why.push(`teigiamų ${pos} iš ${vals.length}`);
    if (x.neg && !(x.neg.length === vals.length - pos && x.neg.every(g => { const r = R.find(y => y.g === g); return r && r[x.seb].r < 0; }))) why.push('neigiamos kitos grupės');
    const good = vals.length && !why.length && nums.every(s => numsIn(s).every(n => vals.some(v => same(v, n))));
    return `<div class="nq" data-j="${j}"><div class="ns">${chip} SEB II pakopos fondai, ${x.seb === 'q' ? (P.full ? 'IV ketv.' : 'ketvirtis') : (P.full ? 'metai' : 'nuo metų pradžios')}: ${pos} iš ${vals.length} teigiami ${okS(good)}${why.length ? ` <span class="nbad">${why.join('; ')}</span>` : ''}</div>${fold(R.map(r => `${r.g.replace('-', '–')}: ${qPct(r[x.seb].r)}`).join('<br>'))}</div>`;
  }
  if (x.mix) {
    const vals = (x.funds || []).map(c => [c, mixOf(P, c, x.mix)]), good = vals.every(v => v[1] != null && (x.lo == null || v[1] > x.lo)) && nums.every(s => numsIn(s).every(n => vals.some(v => same(v[1], n))));
    return `<div class="nq" data-j="${j}"><div class="ns">${chip} Sudėtis pro fondus ${P.end} (LB + Morningstar): ${vals.map(([c, v]) => `${c} ${v == null ? '–' : f2(v, 1) + ' %'}`).join(', ')} ${okS(good)}</div></div>`;
  }
  const sr = SRC[x.s - 1] || null;
  return `<div class="nq" data-j="${j}">${sr || chip ? `<div class="ns">${chip}${sr ? ' ' + (sr.url ? `<a href="${hEsc(sr.url)}" target="_blank" rel="noopener">${hEsc(sr.t)}</a>` : hEsc(sr.t)) : ''}</div>` : ''}${x.q ? `<q>${numB(x.q)}</q>` : ''}${x.check ? `<div class="nw">${hEsc(x.check)}</div>` : ''}</div>`;
}
const NUM_RE = /[−-]?\d+(?:[  ]\d{3})*(?:[,.]\d+)?(?:\s?[–-]\s?\d+(?:,\d+)?)?(?:\s?(?:%|proc\.|procento|procentų|procentinio punkto|bazinių punktų|baziniais punktais|tūkst\.|mln\.|mlrd\.|USD))?/g;
const numB = q => hEsc(q).replace(/\d+(?:[  ,.]\d+)*(?:\s?(?:%|proc\.|procento|procentų|bazinių punktų|baziniais punktais|basis points|bp))?/g, m => `<b>${m}</b>`);
function numSpans(t, notes) {
  const sp = [];
  const ixName = a => /(S&P|STOXX|Russell|NASDAQ|MSCI|Europe)\s?$/.test(t.slice(Math.max(0, a - 9), a));   // „S&P 500“, „Russell 2000“ – indekso vardas, ne skaičius
  notes.forEach((n, j) => [].concat(n.num || [], n.w || []).forEach(v => { let i = -1; while ((i = t.indexOf(v, i + 1)) >= 0) if (!ixName(i) && !sp.some(x => i < x[1] && i + v.length > x[0])) { sp.push([i, i + v.length, j]); break; } }));
  for (const m of t.matchAll(NUM_RE)) { const a = m.index, b = a + m[0].length; if (ixName(a) || /^\d{4}$/.test(m[0]) || /^\s?m\./.test(t.slice(b, b + 3)) || /^\s?d\./.test(t.slice(b, b + 3))) continue; if (!sp.some(x => a < x[1] && b > x[0])) sp.push([a, b, -1]); }
  return sp.sort((x, y) => x[0] - y[0]);
}
function numMark(t, notes) {
  let o = '', k = 0;
  numSpans(t, notes).forEach(([a, b, j]) => { o += hEsc(t.slice(k, a)) + (j >= 0 ? `<mark class="nn" data-j="${j}">` : '<mark class="nn nx" title="Šio skaičiaus šaltinio nėra – patikrinkite">') + hEsc(t.slice(a, b)) + '</mark>'; k = b; });
  return o + hEsc(t.slice(k));
}
const numMiss = (t, notes) => { const m = numSpans(t, notes).filter(x => x[2] < 0).map(x => t.slice(x[0], x[1])); return m.length ? `<div class="nw">⚠ Be šaltinio: ${m.map(hEsc).join('; ')}</div>` : ''; };

/* ---------- komentaras ---------- */
function paras(TX) { return (TX.p || []).map(x => x.fixed ? { t: FIXED[CL], fixed: true, n: [] } : { t: x[CL] || '', n: x.n || [] }); }
function title(P, TX) { return (TX && TX.title && TX.title[CL]) || (CL === 'en' ? (P.full ? `Market review: ${P.y}` : `Market review: Q${P.q} ${P.y}`) : (P.full ? `${P.y} metų rinkų apžvalga` : `${P.y} m. ${ROM[P.q - 1]} ketvirčio rinkų apžvalga`)); }
const wordsOf = s => (s.match(/[\p{L}\p{N}][\p{L}\p{N}.,'’%–-]*/gu) || []).length;
function renderLetter(P) {
  const TX = NLQ.txt[P.k], L = $('letter');
  if (!TX) { L.innerHTML = `<p class="note">${qT().none}</p>`; $('wc').textContent = ''; return; }
  const SRC = TX.sources || [], ps = paras(TX), lt = CL === 'lt';
  const n = wordsOf(title(P, TX)) + ps.reduce((a, x) => a + wordsOf(x.t), 0);
  $('wc').textContent = qT().words(n, lt); $('wc').classList.toggle('over', lt && n > 400);
  const head = TX.checked ? '' : `<div class="nh">${TX.trial ? qT().trial + ' · ' : ''}${qT().draft(TX.drafted || '')}</div>${TX.note ? `<div class="nq">${hEsc(TX.note)}</div>` : ''}`;
  L.innerHTML = `<div class="lr"><p class="lh">${hEsc(title(P, TX))}</p><aside class="ln">${head}</aside></div>` + ps.map(x => x.fixed
    ? `<div class="lr fx"><p>${hEsc(x.t)}</p><aside class="ln"><div class="nq">Nekintama pabaigos pastraipa</div></aside></div>`
    : `<div class="lr"><p>${lt ? numMark(x.t, x.n) : hEsc(x.t)}</p><aside class="ln">${x.n.map((y, j) => noteHtml(y, j, P, SRC)).join('')}${lt ? numMiss(x.t, x.n) : ''}</aside></div>`).join('');
  requestAnimationFrame(placeNotes);
}
function placeNotes() {
  const L = $('letter'); if (!L) return; let y = 0; const wide = innerWidth > 1180;
  L.querySelectorAll('.lr').forEach(r => { const a = r.querySelector('.ln'), pp = r.querySelector('p'); if (!a || !pp) return;
    if (!wide) { a.style.top = ''; return; } const top = Math.max(pp.offsetTop, y); a.style.top = top + 'px'; y = top + a.offsetHeight + 10; });
  L.style.minHeight = wide && y ? y + 'px' : '';
}
addEventListener('resize', () => placeNotes());
addEventListener('load', () => placeNotes());
document.addEventListener('toggle', () => placeNotes(), true);   // išskleidus formulę paraštė pailgėja
if (document.fonts) document.fonts.ready.then(() => placeNotes());   // šriftai įkeliami vėliau – paraštės aukštis pasikeičia
document.addEventListener('mouseover', e => {
  const L = $('letter'); if (!L) return; L.querySelectorAll('.hl').forEach(x => x.classList.remove('hl'));
  const m = e.target.closest && e.target.closest('.letter mark.nn[data-j], .letter .nq[data-j]'); if (!m) return;
  const r = m.closest('.lr'), j = m.dataset.j; if (r) r.querySelectorAll(`[data-j="${j}"]`).forEach(x => x.classList.add('hl'));
});

/* ---------- lentelės ---------- */
const msUrl = isin => `https://global.morningstar.com/en-eu/search?query=${encodeURIComponent(isin)}`;
function renderMarkets(P) {
  const t = qT(), en = lang !== 'lt', c2 = P.full ? t.y : t.ytd;
  const rows = ['eq', 'bd'].map(g => `<tr><th colspan="4">${t[g]}</th></tr>` + NLQ.ins.filter(i => i.grp === g).sort((a, b) => a.ord - b.ord).map(i => {
    const R = mkQ(i.key, P, false), Y = mkQ(i.key, P, true);
    return `<tr><td>${hEsc(en ? i.name_en : i.name_lt)}</td><td class="n${R && R.r < 0 ? ' neg' : ''}">${qPct(R && R.r)}</td><td class="n${Y && Y.r < 0 ? ' neg' : ''}">${qPct(Y && Y.r)}</td><td><a href="${msUrl(i.isin)}" target="_blank" rel="noopener">${hEsc(i.etf)}</a> <small>${hEsc(i.isin)}</small></td></tr>`; }).join('')).join('');
  $('tMk').innerHTML = `<thead><tr><th></th><th class="n">${P.full ? 'IV ketv.' : t.q} ${P.y}</th><th class="n">${c2}</th><th>${t.etf}</th></tr></thead><tbody>${rows}</tbody>`;
  $('fxMk').innerHTML = `<details class="fxd"><summary>${t.fxs}</summary><p>Kiekvieną indeksą atstovauja jį sekantis kaupiamasis ETF. Grąža = vieneto vertė (NAV) laikotarpio pabaigoje ÷ vieneto vertė pradžioje − 1; JAV dolerių fondų vertės prieš tai padalijamos iš ECB euro kurso tą dieną. Žemiau – kiekvieno skaičiavimo žingsniai ketvirčiui.</p>` +
    NLQ.ins.map(i => { const R = mkQ(i.key, P, false); return R ? `<details class="fxd"><summary>${hEsc(i.index)}: ${qPct(R.r)}</summary>${steps(R)}</details>` : ''; }).join('') + '</details>';
}
function renderSeb(P) {
  const t = qT(), R = sebRows(P), c2 = P.full ? t.y : t.ytd, mix = c => { const v = mixOf(P, c, 'eq'); return v == null ? '–' : f2(v, 0) + ' %'; };
  $('tSeb').innerHTML = `<thead><tr><th></th><th class="n">${P.full ? 'IV ketv.' : t.q} ${P.y}</th><th class="n">${c2}</th><th class="n">Akcijos ${P.end}</th></tr></thead><tbody>` +
    R.map(r => `<tr><td>${hEsc(r.name)}</td><td class="n${r.q && r.q.r < 0 ? ' neg' : ''}">${qPct(r.q && r.q.r)}</td><td class="n${r.ytd && r.ytd.r < 0 ? ' neg' : ''}">${qPct(r.ytd && r.ytd.r)}</td><td class="n">${mix(r.code)}</td></tr>`).join('') + '</tbody>';
  const fx = (x) => x ? `${f2(x.e[1], 4)} (${iso(x.e[0])}) ÷ ${f2(x.a[1], 4)} (${iso(x.a[0])}) − 1 = ${qPct(x.r)}` : '–';
  $('fxSeb').innerHTML = `<details class="fxd"><summary>${t.fxs}</summary><p>Grąža = vieneto vertė laikotarpio pabaigoje ÷ vieneto vertė prieš laikotarpį − 1 (paskutinė tikra skelbimo diena).</p>` +
    R.map(r => `<div class="nf">${hEsc(r.name)}: ${fx(r.q)}; ${c2.toLowerCase()}: ${fx(r.ytd)}</div>`).join('') + '</details>';
}
function render() {
  const t = qT(), sel = $('per'), ks = periods(), cur = sel.value || location.hash.replace('#p=', '') || ks.find(k => NLQ.txt[k]) || ks[0];
  ['swM', 'swQ'].forEach((id, i) => { $(id).textContent = t.sw[i]; });
  $('howS').textContent = t.how; $('howL').innerHTML = t.howL.map(x => `<li>${x}</li>`).join('');
  $('hTop').textContent = t.hTop; $('nTop').textContent = t.nTop; $('lPer').textContent = t.per; $('cpBtn').textContent = t.cp;
  $('hLet').textContent = t.hLet; $('nLet').textContent = t.nLet; $('hMk').textContent = t.hMk; $('nMk').textContent = t.nMk;
  $('hSeb').textContent = t.hSeb; $('nSeb').textContent = t.nSeb; $('hRul').textContent = t.hRul; $('lRul').innerHTML = t.rules.map(x => `<li>${x}</li>`).join('');
  sel.innerHTML = ks.map(k => `<option value="${k}"${k === cur ? ' selected' : ''}>${perLab(perOf(k))}${NLQ.txt[k] ? ' ✎' : ''}</option>`).join('');
  $('lng').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.l === CL));
  const P = perOf(sel.value || cur);
  renderLetter(P); renderMarkets(P); renderSeb(P);
}
$('per').onchange = () => { history.replaceState(null, '', '#p=' + $('per').value); render(); };
$('lng').onclick = e => { const b = e.target.closest('button[data-l]'); if (!b) return; CL = b.dataset.l; localStorage.setItem('nlqLang', CL); render(); };
$('cpBtn').onclick = async () => {
  const P = perOf($('per').value), TX = NLQ.txt[P.k]; if (!TX) return;
  const ps = [title(P, TX), ...paras(TX).map(x => x.t)], b = $('cpBtn');
  const html = `<div style="font-family:Calibri,Arial,sans-serif;font-size:11pt"><p><b>${hEsc(ps[0])}</b></p>${ps.slice(1).map(x => `<p>${hEsc(x)}</p>`).join('')}</div>`, txt = ps.join('\n\n');
  try { await navigator.clipboard.write([new ClipboardItem({ 'text/html': new Blob([html], { type: 'text/html' }), 'text/plain': new Blob([txt], { type: 'text/plain' }) })]); }
  catch (e) { try { await navigator.clipboard.writeText(txt); } catch (e2) { return; } }
  b.textContent = qT().cpOk; setTimeout(() => { b.textContent = qT().cp; }, 1500);
};
renderHeader('newsletter', render);
render();
