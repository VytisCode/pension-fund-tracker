/* Rinkos faktai › „Įmokos ir išmokos“ ir „Fondų keitimas“ + „Pagrindiniai faktai“ kiekvieno skirtuko viršuje
   (savininkas 2026-12-16: estų finansų ministerijos Power BI „kelionė“ – dalyviai → turtas → įmokos → išmokos → grąža → keitimai;
   faktų sakiniai – suskleisti visuose Rinkos faktų skirtukuose).
   Duomenys: docs/data_flow.js (FLOW, baltic.py ee_mof ← tools/fetch_ee_mof.py). TIKRI pinigų srautai yra tik Estijai;
   LT ir LV skirtukai pilki su paaiškinimu (CLAUDE.md 8 taisyklė: turto pokytis ≠ įmokos). Įkeliama PRIEŠ mkt.js (pilkinimas iki addSubnav). */
const FL_C = typeof CTRY_COPY !== 'undefined' ? CTRY_COPY : 'LT';
const FL = (typeof FLOW !== 'undefined' && FLOW[FL_C]) || null;
const FLX = {
  fl: { lt: 'Įmokos ir išmokos', en: 'Contributions and payouts', lv: 'Iemaksas un izmaksas', et: 'Sissemaksed ja väljamaksed' },
  sw: { lt: 'Fondų keitimas', en: 'Fund switching', lv: 'Fondu maiņa', et: 'Fondivahetus' },
  kf: { lt: 'Pagrindiniai faktai', en: 'Key facts', lv: 'Galvenie fakti', et: 'Põhifaktid' },
  flLead: { lt: 'Kiek pinigų įmokėta į pensijų fondus ir kiek išmokėta – pagal oficialią šalies statistiką. Tai tikri pinigų srautai, ne turto pokyčio likutis.', en: 'How much money was paid into pension funds and how much was paid out – from official national statistics. These are real money flows, not a residual of the asset change.', lv: 'Cik naudas iemaksāts pensiju fondos un cik izmaksāts – pēc oficiālās valsts statistikas. Tās ir reālas naudas plūsmas, nevis aktīvu izmaiņu atlikums.', et: 'Kui palju raha on pensionifondidesse sisse makstud ja välja makstud – ametliku statistika järgi. Need on tegelikud rahavood, mitte varade muutuse jääk.' },
  swLead: { lt: 'Kiek dalyvių keitė fondą ir kurie fondai daugiau gavo, nei prarado. Skaičiai – žmonės, ne pinigai.', en: 'How many members switched funds and which funds gained more than they lost. Figures are people, not money.', lv: 'Cik dalībnieku mainīja fondu un kuri fondi ieguva vairāk nekā zaudēja. Skaitļi – cilvēki, nevis nauda.', et: 'Kui palju kogujaid fondi vahetas ja millised fondid said rohkem, kui kaotasid. Arvud on inimesed, mitte raha.' },
  src: { lt: 'Šaltinis: Estijos finansų ministerija (Rahandusministeerium), metinė pensijų statistika', en: 'Source: Estonian Ministry of Finance (Rahandusministeerium), annual pension statistics', lv: 'Avots: Igaunijas Finanšu ministrija (Rahandusministeerium), gada pensiju statistika', et: 'Allikas: Rahandusministeerium, pensionistatistika' },
  mln: { lt: 'mln. €', en: 'm €', lv: 'milj. €', et: 'mln €' },
  y: { lt: 'Metai', en: 'Year', lv: 'Gads', et: 'Aasta' },
  how: { lt: 'Kaip skaičiuojama', en: 'How it is calculated', lv: 'Kā aprēķina', et: 'Kuidas arvutatakse' },
  quote: { lt: 'Šaltinio sakinys', en: 'Source sentence', lv: 'Avota teikums', et: 'Allika lause' },
  allY: { lt: 'Visi metai (Excel – mygtukas lentelės kampe)', en: 'All years (Excel – button in the table corner)', lv: 'Visi gadi (Excel – poga tabulas stūrī)', et: 'Kõik aastad (Excel – nupp tabeli nurgas)' },
};
const flT = k => (FLX[k] && (FLX[k][ulang] || FLX[k].en)) || k;
const flL = (lt, en, lv, et) => ({ lt, en, lv, et })[ulang] || en;
/* šalis, kuri duomenų neskelbia: skirtukas pilkas, paspaudus – paaiškinimas (common.js ctryWhy → NA_WHY) */
const NA_WHY = {
  flLT: c => flL(`${c}: mūsų šaltiniai (Lietuvos bankas, valdytojai) neskelbia įmokų ir išmokų pagal fondus. Turto pokytį be investicijų grąžos (įmokos, išmokos ir perėjimai kartu) rodo „Rinka laike“ ir „Turtas“.`, `${c}: our sources (Bank of Lithuania, managers) do not publish contributions and payouts by fund. The asset change excluding investment return (contributions, payouts and switches together) is shown in “Market over time” and “Assets”.`, `${c}: mūsu avoti nepublicē iemaksas un izmaksas pa fondiem.`, `${c}: meie allikad ei avalda sissemakseid ja väljamakseid fondide kaupa.`),
  flLV: c => flL(`${c}: metinės įmokų ir išmokų suvestinės kol kas nerenkame. Grynąjį pinigų srautą kiekvienam plānui rodo „Portfeliai ir turtas“ › „Turto pokytis“.`, `${c}: we do not collect a yearly contributions and payouts summary yet. The net money flow of every plan is in “Portfolios & assets” › “Asset change”.`, `${c}: gada iemaksu un izmaksu kopsavilkumu vēl nevācam. Neto naudas plūsma katram plānam – „Portfeļi un aktīvi“ › „Aktīvu izmaiņas“.`, `${c}: aastast sissemaksete ja väljamaksete kokkuvõtet me veel ei kogu.`),
  swLT: c => flL(`${c}: mūsų šaltiniai neskelbia, kiek dalyvių pakeitė fondą ar valdytoją. Dalyvių skaičiaus pokytis yra tik grynasis (atėję − išėję).`, `${c}: our sources do not publish how many members switched fund or manager. The change in member numbers is net only (joined − left).`, `${c}: mūsu avoti nepublicē, cik dalībnieku mainīja fondu.`, `${c}: meie allikad ei avalda, mitu kogujat fondi vahetas.`),
  swLV: c => flL(`${c}: perėjimai tarp plānų kas mėnesį – „Valdytojai“ › „Perėjimai tarp valdytojų“ (VSAA duomenys).`, `${c}: monthly switches between plans are in “Managers” › “Switches between managers” (VSAA data).`, `${c}: pārejas starp plāniem katru mēnesi – „Pārvaldītāji“ › „Pārejas starp pārvaldītājiem“ (VSAA dati).`, `${c}: plaanide vahetused igakuiselt – „Fondivalitsejad“ › „Vahetused fondivalitsejate vahel“ (VSAA andmed).`),
};
if (!FL) [['fl', 'flLT'], ['sw', 'swLT']].forEach(([k, w]) => { const p = document.querySelector(`[data-tab="${k}"]`); if (p) p.dataset.na = FL_C === 'LV' ? w.replace('LT', 'LV') : w; });

/* ---------- formatai ---------- */
const flLoc = () => ({ lt: 'lt-LT', en: 'en-GB', lv: 'lv-LV', et: 'et-EE' })[ulang] || 'en-GB';
const flN = (v, d = 1) => v == null || isNaN(v) ? '–' : (+v).toLocaleString(flLoc(), { minimumFractionDigits: d, maximumFractionDigits: d }).replace(/ | /g, ' ');
const flI = v => v == null ? '–' : Math.round(v).toLocaleString(flLoc()).replace(/,/g, ' ').replace(/ /g, ' ');
const flM = v => `${flN(v, 1)} ${flT('mln')}`;
const flB = v => Math.abs(v) >= 1000 ? `${flN(v / 1000, 2)} ${flL('mlrd. €', 'bn €', 'mljrd. €', 'mld €')}` : flM(v);
const flPct = (v, d = 1) => `${flN(v * 100, d)} %`;
const FL_MC = { LHV: '#5b2a86', Luminor: '#c2410c', SEB: '#2f7d32', Swedbank: '#f59e0b', Tuleva: '#0e7490' };
const flCol = m => FL_MC[m] || '#64748b';
/* Estijos ministerijos sakiniai, iš kurių paimti skaičiai (MEMORY: kiekvienas šaltinio skaičius – su šaltinio sakiniu); tik tiems metams, kurių ataskaitą skaitėme */
const FL_Q = { 2025: {
  c2: '2025. aastal kanti riigi poolt II sambasse 354 miljonit eurot, sh riigi vanemapensioni maksed olid 16,8 miljonit eurot.',
  n2: 'II samba fondide maht oli 2025. aasta lõpus 6,8 miljardit eurot. Aastane tõus oli 0,84 miljardit eurot. Tõusu põhjuseks oli eelkõige positiivne tootlus, sest II samba fondide sissemaksete ja väljamaksete vahe oli umbes 0,3 miljardit eurot.',
  p2: 'II sambast võeti 2025. aastal pensionieas välja 62,5 miljonit eurot (2024. aastal 66 miljonit eurot), millest 55,2 miljonit eurot olid ühekordsed väljamaksed pensionifondidest, 3,9 miljonit eurot fondipensioni väljamaksed ja 3,4 miljonit eurot pensionilepingu väljamaksed.',
  c3: 'III samba sissemaksete maht suurenes aastaga 19 miljoni euro võrra, ulatudes 2025. aastal 196 miljoni euroni.',
  p3: '2025. aastal võeti III sambast välja umbes 11,8 miljonit eurot ja sellest 9,6 miljonit eurot võtsid inimesed, kes olid vanemad kui 55. aastat.',
  emp: '2025. aastal tegi III sambasse sissemakseid 508 tööandjat, kokku 6 884 töötaja eest, kogusummas 10,8 miljonit eurot.',
  sw: '2025. aastal mõlemate arv vähenes oluliselt - pensionifondi osakuid vahetas 45 103 ning sissemakseid suunas 40 635 inimest.' } };
const flQ = (y, k) => { const q = FL_Q[y] && FL_Q[y][k]; return q ? `<details class="flq"><summary>${flT('quote')} (ET)</summary><q lang="et">${hEsc(q)}</q></details>` : ''; };
const flHow = s => `<details class="flq"><summary>${flT('how')}</summary><span>${s}</span></details>`;

/* ---------- maži SVG grafikai ---------- */
function flCols(rows, keys, cols, o = {}) {        // stulpeliai pagal metus, sudėti iš dalių: rows [[metai, v1, v2 …]]
  const W = 640, H = 210, ml = 40, mb = 20, mt = 8, n = rows.length, tot = rows.map(r => keys.reduce((a, k) => a + (r[k] || 0), 0)), mx = Math.max(...tot, 1e-9);
  const ticks = niceTicks(0, mx, 4), top = Math.max(mx, ticks[ticks.length - 1]), bw = (W - ml - 6) / n, Y = v => H - mb - v / top * (H - mb - mt);
  let s = ticks.map(t => `<line x1="${ml}" x2="${W}" y1="${Y(t).toFixed(1)}" y2="${Y(t).toFixed(1)}" class="flg"/><text x="${ml - 4}" y="${(Y(t) + 3).toFixed(1)}" text-anchor="end" class="flt">${flI(t)}</text>`).join('');
  rows.forEach((r, i) => { let acc = 0; const x = ml + i * bw + bw * 0.12, w = bw * 0.76;
    keys.forEach((k, j) => { const v = r[k] || 0; if (v <= 0) return; s += `<rect x="${x.toFixed(1)}" y="${Y(acc + v).toFixed(1)}" width="${w.toFixed(1)}" height="${(Y(acc) - Y(acc + v)).toFixed(1)}" fill="${cols[j]}"${o.hi === r[0] ? '' : ' opacity=".78"'}><title>${r[0]}: ${hEsc(o.names[j])} ${flM(v)}</title></rect>`; acc += v; });
    const st = Math.ceil(n / 12); if (n <= 30 && (i % st === 0 || (i === n - 1 && i % st >= st / 2))) s += `<text x="${(x + w / 2).toFixed(1)}" y="${H - 5}" text-anchor="middle" class="flt">${r[0]}</text>`; });
  return `<svg class="flsvg" viewBox="0 0 ${W} ${H}" role="img">${s}</svg><div class="legend chips">${o.names.map((nm, j) => `<span><i style="background:${cols[j]}"></i>${hEsc(nm)}</span>`).join('')}</div>`;
}
function flArea(rows, names, cols) {               // dvi linijos su užpildu: rows [[metai, a, b]]
  const W = 640, H = 220, ml = 46, mb = 20, mt = 8, mx = Math.max(...rows.flatMap(r => [r[1], r[2]])), ticks = niceTicks(0, mx, 4), top = Math.max(mx, ticks[ticks.length - 1]);
  const X = i => ml + i / (rows.length - 1) * (W - ml - 8), Y = v => H - mb - v / top * (H - mb - mt);
  const path = k => rows.map((r, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(r[k]).toFixed(1)}`).join('');
  let s = ticks.map(t => `<line x1="${ml}" x2="${W}" y1="${Y(t).toFixed(1)}" y2="${Y(t).toFixed(1)}" class="flg"/><text x="${ml - 4}" y="${(Y(t) + 3).toFixed(1)}" text-anchor="end" class="flt">${flN(t / 1000, 0)}</text>`).join('');
  [1, 2].forEach(k => { s += `<path d="${path(k)}L${X(rows.length - 1).toFixed(1)} ${Y(0)}L${X(0)} ${Y(0)}Z" fill="${cols[k - 1]}" opacity=".22"/><path d="${path(k)}" fill="none" stroke="${cols[k - 1]}" stroke-width="2.4"/>`; });
  rows.forEach((r, i) => { if (i % 4 === 0 || i === rows.length - 1) s += `<text x="${X(i).toFixed(1)}" y="${H - 5}" text-anchor="middle" class="flt">${r[0]}</text>`;
    s += `<rect x="${(X(i) - 6).toFixed(1)}" y="${mt}" width="12" height="${H - mb - mt}" fill="transparent"><title>${r[0]}: ${hEsc(names[0])} ${flB(r[1])}; ${hEsc(names[1])} ${flB(r[2])}</title></rect>`; });
  const l = rows[rows.length - 1]; s += `<text x="${X(rows.length - 1) - 4}" y="${Y(l[1]) - 6}" text-anchor="end" class="flt b">${flB(l[1])}</text><text x="${X(rows.length - 1) - 4}" y="${Y(l[2]) + 14}" text-anchor="end" class="flt b">${flB(l[2])}</text>`;
  return `<svg class="flsvg" viewBox="0 0 ${W} ${H}" role="img">${s}<text x="4" y="12" class="flt">${flL('mlrd. €', 'bn €', 'mljrd. €', 'mld €')}</text></svg><div class="legend chips">${names.map((nm, j) => `<span><i style="background:${cols[j]}"></i>${hEsc(nm)}</span>`).join('')}</div>`;
}
function flBubble(rows) {                          // atėjo (x) vs išėjo (y), burbulas = turtas, spalva = valdytojas; virš įstrižainės – prarado daugiau
  const W = 900, H = 440, ml = 56, mb = 40, mt = 12, mr = 16, mx = Math.max(...rows.flatMap(r => [r[2], r[3]])) * 1.06, ticks = niceTicks(0, mx, 5), top = Math.max(mx, ticks[ticks.length - 1]);
  const X = v => ml + v / top * (W - ml - mr), Y = v => H - mb - v / top * (H - mb - mt), am = Math.max(...rows.map(r => r[5] || 0), 1), R = a => 5 + Math.sqrt((a || 0) / am) * 26;
  let s = ticks.map(t => `<line x1="${ml}" x2="${W - mr}" y1="${Y(t).toFixed(1)}" y2="${Y(t).toFixed(1)}" class="flg"/><line y1="${mt}" y2="${H - mb}" x1="${X(t).toFixed(1)}" x2="${X(t).toFixed(1)}" class="flg"/><text x="${ml - 6}" y="${(Y(t) + 4).toFixed(1)}" text-anchor="end" class="flt">${flI(t)}</text><text x="${X(t).toFixed(1)}" y="${H - mb + 16}" text-anchor="middle" class="flt">${flI(t)}</text>`).join('');
  s += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(top)}" y2="${Y(top)}" stroke="currentColor" stroke-dasharray="5 4" opacity=".45"/>`;
  s += `<text x="${X(top * 0.97)}" y="${Y(top * 0.97) + 18}" text-anchor="end" class="flt">${hEsc(flL('daugiau atėjo ↘', 'more joined ↘', 'vairāk pienāca ↘', 'rohkem tuli ↘'))}</text><text x="${X(top * 0.62)}" y="${Y(top * 0.62) - 10}" text-anchor="end" class="flt">${hEsc(flL('↖ daugiau išėjo', '↖ more left', '↖ vairāk aizgāja', '↖ rohkem lahkus'))}</text>`;
  rows.slice().sort((a, b) => (b[5] || 0) - (a[5] || 0)).forEach(r => { const x = X(r[2]), y = Y(r[3]), rr = R(r[5]), nm = `${r[0]} ${r[1]}`;
    s += `<g class="flbub"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rr.toFixed(1)}" fill="${flCol(r[0])}" fill-opacity=".55" stroke="${flCol(r[0])}"><title>${hEsc(nm)}: ${flL('atėjo', 'joined', 'pienāca', 'tuli')} ${flI(r[2])}, ${flL('išėjo', 'left', 'aizgāja', 'lahkus')} ${flI(r[3])}${r[5] ? `, ${flL('turtas', 'assets', 'aktīvi', 'maht')} ${flM(r[5])}` : ''}${r[4] != null ? `, ${flL('grąža', 'return', 'ienesīgums', 'tootlus')} ${flN(r[4], 1)} %` : ''}</title></circle>`
      + (rr > 11 || Math.abs(r[2] - r[3]) > top * 0.08 ? `<text x="${x.toFixed(1)}" y="${(y + rr + 12).toFixed(1)}" text-anchor="middle" class="flt">${hEsc(nm)}</text>` : '') + '</g>'; });
  s += `<text x="${(W + ml) / 2}" y="${H - 4}" text-anchor="middle" class="flt b">${hEsc(flL('Atėjo (žmonės)', 'Joined (people)', 'Pienāca (cilvēki)', 'Tuli (inimesed)'))}</text><text transform="translate(14 ${(H - mb) / 2}) rotate(-90)" text-anchor="middle" class="flt b">${hEsc(flL('Išėjo (žmonės)', 'Left (people)', 'Aizgāja (cilvēki)', 'Lahkus (inimesed)'))}</text>`;
  const mg = [...new Set(rows.map(r => r[0]))];
  return `<svg class="flsvg wide" viewBox="0 0 ${W} ${H}" role="img">${s}</svg><div class="legend chips">${mg.map(m => `<span><i style="background:${flCol(m)}"></i>${hEsc(m)}</span>`).join('')}<span>○ = ${hEsc(flL('fondo turtas', 'fund assets', 'fonda aktīvi', 'fondi maht'))}</span></div>`;
}

/* ---------- Įmokos ir išmokos ---------- */
const FLY = { y: null };
function flRow(y) {                                // vienų metų II pakopos srautai, mln. €
  const c = (FL.c2.find(r => r[0] === y) || []).slice(1), p = (FL.p2.find(r => r[0] === y) || []).slice(1), n = FL.n2.find(r => r[0] === y), n0 = FL.n2.find(r => r[0] === y - 1);
  const cin = c.reduce((a, v) => a + (v || 0), 0), pout = p.reduce((a, v) => a + (v || 0), 0), net = n && n0 ? n[1] - n0[1] : null, dA = n && n0 ? n[2] - n0[2] : null;
  return { c, p, cin, pout, net, dA, n, n0, other: net != null && p.length ? cin - pout - net : null };
}
function renderFl() {
  const box = document.getElementById('flBody'); if (!box || !FL) return;
  const ys = FL.c2.map(r => r[0]), y = FLY.y || ys[ys.length - 1], r = flRow(y), r0 = flRow(y - 1), N2 = [flL('Žmogaus įmokos', 'Member contributions', 'Dalībnieka iemaksas', 'Inimese sissemaksed'), flL('Žmogaus papildomos (1 %)', 'Member extra (1%)', 'Dalībnieka papildu (1 %)', 'Inimese täiendav 1%'), flL('Valstybės 4 %', 'State 4%', 'Valsts 4 %', 'Riigi 4%'), flL('Valstybės papildomos (2 %)', 'State extra (2%)', 'Valsts papildu (2 %)', 'Riigi täiendav 2%'), flL('Tėvų pensija', 'Parental pension', 'Vecāku pensija', 'Vanemapension')];
  const C2 = ['#0e7490', '#67e8f9', '#2f7d32', '#a3e635', '#f59e0b'], yi = ys.indexOf(y);
  const sl = { n: ys.length, v: yi, lab: i => String(ys[i]), aria: flT('y'), on: i => { FLY.y = ys[i]; renderFl(); } };
  const p3 = FL.p3.find(x => x[0] === y), c3 = FL.c3.find(x => x[0] === y), c30 = FL.c3.find(x => x[0] === y - 1), e = FL.emp.find(x => x[0] === y);
  const ch = (a, b) => b ? ` (${a >= b ? '+' : '−'}${flN(Math.abs(a / b - 1) * 100, 0)} % ${flL('per metus', 'y/y', 'gadā', 'aastaga')})` : '';
  const P2 = [flL('Vienkartinės išmokos', 'Lump sums', 'Vienreizējas izmaksas', 'Ühekordsed väljamaksed'), flL('Fondų pensija', 'Fund pension', 'Fonda pensija', 'Fondipension'), flL('Pensijų sutartys (draudikai)', 'Pension contracts (insurers)', 'Pensiju līgumi', 'Pensionilepingud')];
  const cards = [];
  cards.push(ecCard({ sz: 'l', k: 'flc2', ic: 'savings', ey: `${flL('II pakopa', 'Pillar II', 'II līmenis', 'II sammas')} · ${y}`, q: flL(`Kiek ${y} m. įmokėta į II pakopą?`, `How much was paid into pillar II in ${y}?`, `Cik ${y}. gadā iemaksāts II līmenī?`, `Kui palju makstiti ${y}. aastal II sambasse?`), big: flM(r.cin), sl,
    vis: ecBars(r.c.map((v, j) => [N2[j], C2[j], v, flM(v), j === 2, v]).filter(x => x[2] > 0)), xu: flT('mln'),
    sub: `${flL('Pernai', 'Previous year', 'Pērn', 'Eelmisel aastal')}: ${flM(r0.cin)}${ch(r.cin, r0.cin)}. ${flL('Valstybės dalis', 'State share', 'Valsts daļa', 'Riigi osa')} ${flPct((r.c[2] + r.c[3] + r.c[4]) / r.cin, 0)}.` + flHow(`${r.c.filter(v => v > 0).map(v => flN(v, 1)).join(' + ')} = ${flM(r.cin)}`) + flQ(y, 'c2'),
    info: `${flT('src')}, ${y}. ${flL('Įmokos pagal rūšį, kaip jas pateikia ministerija.', 'Contributions by type as published by the ministry.', 'Iemaksas pa veidiem, kā publicē ministrija.', 'Sissemaksed liikide kaupa.')}` }));
  if (r.net != null) {
    cards.push(ecCard({ sz: 'l', k: 'fln2', ic: 'arrow-trending', ey: `${flL('II pakopa', 'Pillar II', 'II līmenis', 'II sammas')} · ${y}`, q: flL(`Kiek grynųjų pinigų ${y} m. atėjo į II pakopą?`, `How much net money came into pillar II in ${y}?`, `Cik neto naudas ${y}. gadā ienāca II līmenī?`, `Kui palju netoraha tuli ${y}. aastal II sambasse?`), big: flM(r.net),
      vis: ecBars([[flL('Įmokos', 'Contributions', 'Iemaksas', 'Sissemaksed'), '#2f7d32', r.cin, flM(r.cin), false, r.cin], [flL('Išmokos pensinio amžiaus žmonėms', 'Payouts at pension age', 'Izmaksas pensijas vecumā', 'Väljamaksed pensionieas'), '#c2410c', -r.pout, '−' + flM(r.pout), false, -r.pout],
        [flL('Kiti išėję pinigai', 'Other outflows', 'Citas izejošās summas', 'Muud väljaminekud (enne pensioniiga, pärimine jm)'), '#ef4444', -r.other, '−' + flM(r.other), false, -r.other], [flL('Grynosios įmokos', 'Net contributions', 'Neto iemaksas', 'Netosissemaksed'), '#0e7490', r.net, flM(r.net), true, r.net]]), xu: flT('mln'),
      sub: `${flL('Kiti išėję pinigai – ankstesnis atsiėmimas iki pensinio amžiaus, paveldėjimas ir kt.', 'Other outflows – early withdrawal before pension age, inheritance etc.', 'Citas izejošās summas – agrāka izņemšana, mantošana u. c.', 'Muud väljaminekud – enne pensioniiga väljavõtmine, pärimine jm.')} ${flL('Turtas per metus pakito', 'Assets changed by', 'Aktīvi gadā mainījās par', 'Maht muutus aastaga')} ${flM(r.dA)}: ${flM(r.net)} ${flL('grynųjų įmokų ir', 'of net contributions and', 'neto iemaksas un', 'netosissemakseid ja')} ${flM(r.dA - r.net)} ${flL('kitas pokytis (daugiausia investicijų grąža)', 'other change (mostly investment return)', 'citas izmaiņas (galvenokārt ienesīgums)', 'muu muutus (peamiselt tootlus)')}.`
        + flHow(`${flL('Grynosios įmokos', 'Net contributions', 'Neto iemaksas', 'Netosissemaksed')} = ${flN(r.n[1], 1)} − ${flN(r.n0[1], 1)} = ${flM(r.net)} (${flL('ministerijos kaupiamosios grynosios įmokos metų pabaigoje', 'ministry’s cumulative net contributions at year end', 'kumulatīvās neto iemaksas', 'kumulatiivsed netosissemaksed')}). ${flL('Kiti išėję', 'Other outflows', 'Citas izejošās', 'Muud väljaminekud')} = ${flN(r.cin, 1)} − ${flN(r.pout, 1)} − ${flN(r.net, 1)} = ${flM(r.other)} (${flL('likutis – ministerija jų atskirai šioje lentelėje neskelbia', 'residual – not published separately in this table', 'atlikums', 'jääk')}). ${flL('Kitas pokytis', 'Other change', 'Citas izmaiņas', 'Muu muutus')} = ${flN(r.n[2], 1)} − ${flN(r.n0[2], 1)} − ${flN(r.net, 1)} = ${flM(r.dA - r.net)}.`) + flQ(y, 'n2'),
      info: `${flT('src')}. ${flL('Grynosios įmokos = metų pokytis ministerijos „II samba netosissemaksed“ (įmokos atėmus visas išmokas). „Kiti išėję pinigai“ – apskaičiuotas likutis.', 'Net contributions = yearly change of the ministry’s “II samba netosissemaksed” (contributions less all withdrawals). “Other outflows” is a calculated residual.', 'Neto iemaksas = ministrijas kumulatīvo neto iemaksu gada izmaiņa.', 'Netosissemaksed = ministeeriumi kumulatiivsete netosissemaksete aastane muutus.')}` }));
  }
  cards.push(ecCard({ sz: 'm', k: 'flp2', ic: 'money-hand', ey: `${flL('II pakopa', 'Pillar II', 'II līmenis', 'II sammas')} · ${y}`, q: flL(`Kiek ${y} m. išmokėta pensinio amžiaus žmonėms iš II pakopos?`, `How much was paid out of pillar II at pension age in ${y}?`, `Cik ${y}. gadā izmaksāts no II līmeņa pensijas vecumā?`, `Kui palju võeti ${y}. aastal II sambast pensionieas välja?`), big: flM(r.pout),
    vis: ecBars([[P2[0], '#c2410c', r.p[2], flM(r.p[2]), true, r.p[2]], [P2[1], '#f59e0b', r.p[0], flM(r.p[0]), false, r.p[0]], [P2[2], '#a16207', r.p[1], flM(r.p[1]), false, r.p[1]]]), xu: flT('mln'),
    sub: flL('Be ankstesnio atsiėmimo iki pensinio amžiaus (jis – „Kiti išėję pinigai“).', 'Excludes early withdrawals before pension age (see “Other outflows”).', 'Bez agrākas izņemšanas.', 'Ilma enne pensioniiga väljavõtmiseta.') + flQ(y, 'p2'), info: flT('src') }));
  if (c3) cards.push(ecCard({ sz: 'm', k: 'flc3', ic: 'people', ey: `${flL('III pakopa', 'Pillar III', 'III līmenis', 'III sammas')} · ${y}`, q: flL(`Kiek ${y} m. įmokėta į III pakopą?`, `How much was paid into pillar III in ${y}?`, `Cik ${y}. gadā iemaksāts III līmenī?`, `Kui palju makstiti ${y}. aastal III sambasse?`), big: flM(c3[1]),
    vis: ecBars(FL.c3.slice(-6).reverse().map(x => [String(x[0]), x[0] === y ? '#0e7490' : '#94a3b8', x[1], flM(x[1]), x[0] === y, x[1]])), xu: flT('mln'),
    sub: `${c3[2] ? `${flI(c3[2])} ${flL('žmonės įmokėjo', 'people contributed', 'cilvēki iemaksāja', 'inimest tegi sissemakseid')}${c30 ? ch(c3[1], c30[1]) : ''}. ` : ''}${e ? `${flL('Darbdaviai', 'Employers', 'Darba devēji', 'Tööandjad')}: ${flI(e[1])}, ${flL('už', 'for', 'par', 'eest')} ${flI(e[2])} ${flL('darbuotojų', 'employees', 'darbiniekiem', 'töötajat')}, ${flM(e[3])}.` : ''}` + flQ(y, 'c3') + flQ(y, 'emp'), info: flT('src') }));
  if (p3) cards.push(ecCard({ sz: 'm', k: 'flp3', ic: 'money-hand', ey: `${flL('III pakopa', 'Pillar III', 'III līmenis', 'III sammas')} · ${y}`, q: flL(`Kiek ${y} m. išmokėta iš III pakopos?`, `How much was paid out of pillar III in ${y}?`, `Cik ${y}. gadā izmaksāts no III līmeņa?`, `Kui palju võeti ${y}. aastal III sambast välja?`), big: flM(p3[1]),
    vis: ecBars([[flL('Įmokos', 'Contributions', 'Iemaksas', 'Sissemaksed'), '#2f7d32', c3 ? c3[1] : 0, c3 ? flM(c3[1]) : '–', false, c3 ? c3[1] : null], [flL('Išmokos', 'Payouts', 'Izmaksas', 'Väljamaksed'), '#c2410c', p3[1], flM(p3[1]), true, p3[1]]]), xu: flT('mln'),
    sub: `${flI(p3[2])} ${flL('žmonės pasiėmė pinigų', 'people withdrew money', 'cilvēki izņēma naudu', 'inimest võttis raha välja')}.` + flQ(y, 'p3'), info: flT('src') }));
  const tb = `<table class="at" id="flTable"><thead><tr><th>${flT('y')}</th><th>${flL('II įmokos', 'II contributions', 'II iemaksas', 'II sissemaksed')}, ${flT('mln')}</th><th>${flL('iš jų valstybės', 'of which state', 't. sk. valsts', 'sh riik')}</th><th>${flL('II išmokos pensiniame amžiuje', 'II payouts at pension age', 'II izmaksas pensijas vecumā', 'II väljamaksed pensionieas')}</th><th>${flL('II grynosios įmokos', 'II net contributions', 'II neto iemaksas', 'II netosissemaksed')}</th><th>${flL('II turtas metų pab.', 'II assets year end', 'II aktīvi gada beigās', 'II maht aasta lõpus')}</th><th>${flL('III įmokos', 'III contributions', 'III iemaksas', 'III sissemaksed')}</th><th>${flL('III išmokos', 'III payouts', 'III izmaksas', 'III väljamaksed')}</th></tr></thead><tbody>`
    + ys.slice().reverse().map(yy => { const q = flRow(yy), a = FL.c3.find(x => x[0] === yy), b = FL.p3.find(x => x[0] === yy);
      return `<tr${yy === y ? ' class="hi"' : ''}><td>${yy}</td><td>${flN(q.cin)}</td><td>${flN(q.c[2] + q.c[3] + q.c[4])}</td><td>${q.p.length ? flN(q.pout) : '–'}</td><td>${q.net != null ? flN(q.net) : '–'}</td><td>${q.n ? flN(q.n[2]) : '–'}</td><td>${a ? flN(a[1]) : '–'}</td><td>${b ? flN(b[1]) : '–'}</td></tr>`; }).join('') + '</tbody></table>';
  box.innerHTML = `<div class="hg jg">${cards.join('')}</div>`
    + `<section class="card"><h2>${hEsc(flL('II pakopos įmokos pagal metus ir rūšį', 'Pillar II contributions by year and type', 'II līmeņa iemaksas pa gadiem un veidiem', 'II samba sissemaksed aastate ja liikide kaupa'))}, ${flT('mln')}</h2>${flCols(FL.c2, [1, 2, 3, 4, 5], C2, { names: N2, hi: y })}<p class="note">${flL('2021–2022 m. matomas įmokų sustabdymas ir valstybės įmokų pokyčiai – tai šalies sprendimai, ne rinkos poveikis.', '2021–2022 shows the contribution suspension and changes in state contributions – national decisions, not market effects.', '2021.–2022. g. redzama iemaksu apturēšana.', '2021–2022 on näha sissemaksete peatamist.')}</p></section>`
    + `<section class="card"><h2>${hEsc(flL('II pakopos turtas ir grynosios įmokos (kaupiamai)', 'Pillar II assets and net contributions (cumulative)', 'II līmeņa aktīvi un neto iemaksas (kumulatīvi)', 'II samba maht ja netosissemaksed (kumulatiivselt)'))}</h2>${flArea(FL.n2.filter(x => x[2] > 0), [flL('Turtas', 'Assets', 'Aktīvi', 'Maht'), flL('Grynosios įmokos', 'Net contributions', 'Neto iemaksas', 'Netosissemaksed')], ['#0e7490', '#475569'])}<p class="note">${hEsc(flL('Tarpas tarp linijų – kiek turtas viršija visas grynąsias įmokas, t. y. sukaupta grąža atėmus mokesčius. 2021 m. kritimas – ankstesnis pinigų atsiėmimas po reformos.', 'The gap between the lines shows how far assets exceed all net contributions, i.e. accumulated return after fees. The 2021 drop is early withdrawal after the reform.', 'Starpība starp līnijām – uzkrātais ienesīgums pēc komisijām.', 'Joonte vahe – kogunenud tootlus pärast tasusid.'))}</p></section>`
    + `<section class="card"><h2>${flT('allY')}</h2><div class="scroll">${tb}</div><p class="note">${flT('src')}, ${FL.yr}. ${hEsc(flL('Duomenys atnaujinami kartą per metus.', 'Updated once a year.', 'Atjauno reizi gadā.', 'Uuendatakse kord aastas.'))}</p></section>`;
  flKeyFacts('fl', [
    flL(`${y} m. į Estijos II pakopą įmokėta ${flM(r.cin)}, iš jų valstybės įmokos – ${flM(r.c[2] + r.c[3] + r.c[4])}.`, `In ${y}, ${flM(r.cin)} was paid into Estonia’s pillar II, of which state contributions were ${flM(r.c[2] + r.c[3] + r.c[4])}.`, `${y}. gadā Igaunijas II līmenī iemaksāti ${flM(r.cin)}.`, `${y}. aastal maksti II sambasse ${flM(r.cin)}.`),
    r.net != null && flL(`Atėmus visas išmokas, grynai atėjo ${flM(r.net)}; turtas išaugo ${flM(r.dA)}, tad didžioji augimo dalis (${flM(r.dA - r.net)}) – ne įmokos.`, `After all withdrawals, net inflow was ${flM(r.net)}; assets grew by ${flM(r.dA)}, so most of the growth (${flM(r.dA - r.net)}) did not come from contributions.`, `Neto ienāca ${flM(r.net)}; aktīvi pieauga par ${flM(r.dA)}.`, `Netosissemaksed olid ${flM(r.net)}; maht kasvas ${flM(r.dA)}.`),
    flL(`Pensinio amžiaus žmonėms išmokėta ${flM(r.pout)}, daugiausia vienkartinėmis išmokomis (${flM(r.p[2])}).`, `${flM(r.pout)} was paid out at pension age, mostly as lump sums (${flM(r.p[2])}).`, `Pensijas vecumā izmaksāti ${flM(r.pout)}.`, `Pensionieas võeti välja ${flM(r.pout)}.`),
    c3 && flL(`Į III pakopą įmokėta ${flM(c3[1])}${c3[2] ? `, įmokėjo ${flI(c3[2])} žmonės` : ''}; išmokėta ${p3 ? flM(p3[1]) : '–'}.`, `${flM(c3[1])} was paid into pillar III${c3[2] ? ` by ${flI(c3[2])} people` : ''}; ${p3 ? flM(p3[1]) : '–'} was paid out.`, `III līmenī iemaksāti ${flM(c3[1])}.`, `III sambasse maksti ${flM(c3[1])}.`)].filter(Boolean), flT('src'));
}

/* ---------- Fondų keitimas ---------- */
function renderSw() {
  const box = document.getElementById('swBody'); if (!box || !FL) return;
  const s = FL.sw.filter(x => x[1] != null), l = s[s.length - 1], l0 = s[s.length - 2], y = FL.swy, f = FL.swf.filter(x => x[1] !== 'PIK').map(x => x.concat([x[2] - x[3]])).sort((a, b) => b[6] - a[6]);
  const best = f[0], worst = f[f.length - 1], pik = FL.swf.filter(x => x[1] === 'PIK'), sin = FL.swf.reduce((a, x) => a + x[2], 0);
  const cards = [ecCard({ sz: 'l', k: 'sw1', ic: 'arrow-swap', ey: `${flL('II pakopa', 'Pillar II', 'II līmenis', 'II sammas')} · ${l[0]}`, q: flL(`Kiek žmonių ${l[0]} m. keitė II pakopos fondą?`, `How many people switched their pillar II fund in ${l[0]}?`, `Cik cilvēku ${l[0]}. gadā mainīja II līmeņa fondu?`, `Mitu inimest vahetas ${l[0]}. aastal II samba fondi?`), big: flI(l[1]),
      vis: ecBars(s.slice(-8).reverse().map(x => [String(x[0]), x[0] === l[0] ? '#0e7490' : '#94a3b8', x[1], `${flI(x[1])} · ${flPct(x[3])}`, x[0] === l[0], x[1]])),
      sub: `${flPct(l[3])} ${flL('dalyvių', 'of members', 'dalībnieku', 'liitunutest')}. ${flL('Įmokų kryptį pakeitė', 'Redirected contributions', 'Iemaksas novirzīja', 'Sissemakseid suunas')} ${flI(l[2])} (${flPct(l[4])}). ${l0 ? `${flL('Pernai keitė', 'Previous year', 'Pērn mainīja', 'Eelmisel aastal')} ${flI(l0[1])}.` : ''}` + flQ(l[0], 'sw'), info: `${flT('src')}. ${flL('„Osakute vahetajad“ – keitę jau sukauptus vienetus; „sissemaksete suunajad“ – nukreipę būsimas įmokas.', '“Osakute vahetajad” – switched accumulated units; “sissemaksete suunajad” – redirected future contributions.', '', '')}` })];
  if (best) cards.push(ecCard({ sz: 'l', k: 'sw2', ic: 'trophy', ey: `${flL('II pakopa', 'Pillar II', 'II līmenis', 'II sammas')} · ${y}`, q: flL(`Kurie fondai ${y} m. gavo daugiau keitėjų, nei prarado?`, `Which funds gained more switchers than they lost in ${y}?`, `Kuri fondi ${y}. gadā ieguva vairāk, nekā zaudēja?`, `Millised fondid said ${y}. aastal rohkem vahetajaid, kui kaotasid?`), big: `${best[0]} ${best[1]} +${flI(best[6])}`,
    vis: ecBars(f.map(x => [`${x[0]} ${x[1]}`, x[6] >= 0 ? '#2f7d32' : '#c2410c', x[6], (x[6] > 0 ? '+' : x[6] < 0 ? '−' : '') + flI(Math.abs(x[6])), x === best, x[6]])),
    sub: `${flL('Daugiausia grynai prarado', 'Largest net loss', 'Visvairāk zaudēja', 'Enim kaotas')}: ${worst[0]} ${worst[1]} (−${flI(-worst[6])}). ${flL('Grynasis = atėjo − išėjo (žmonės).', 'Net = joined − left (people).', 'Neto = pienāca − aizgāja.', 'Neto = tuli − lahkus.')}` + flHow(`${best[0]} ${best[1]}: ${flI(best[2])} − ${flI(best[3])} = +${flI(best[6])}`), info: `${flT('src')}. ${flL(`Atėjusių suma (${flI(sin)}) didesnė už keitusių žmonių skaičių – vienas žmogus per metus gali keisti fondą kelis kartus. Pensijų investicinės sąskaitos (PIK) neįtrauktos.`, `The sum of joiners (${flI(sin)}) exceeds the number of switchers – one person may switch several times a year. Pension investment accounts (PIK) excluded.`, '', '')}` }));
  const tb = `<table class="at" id="swTable"><thead><tr><th>${flL('Valdytojas', 'Manager', 'Pārvaldītājs', 'Fondivalitseja')}</th><th>${flL('Fondas', 'Fund', 'Fonds', 'Fond')}</th><th>${flL('Atėjo', 'Joined', 'Pienāca', 'Tuli')}</th><th>${flL('Išėjo', 'Left', 'Aizgāja', 'Lahkus')}</th><th>${flL('Grynasis', 'Net', 'Neto', 'Neto')}</th><th>${flL('Grąža', 'Return', 'Ienesīgums', 'Tootlus')} ${y}, %</th><th>${flL('Turtas', 'Assets', 'Aktīvi', 'Maht')}, ${flT('mln')}</th></tr></thead><tbody>`
    + FL.swf.map(x => `<tr><td>${hEsc(x[0])}</td><td>${hEsc(x[1])}</td><td>${flI(x[2])}</td><td>${flI(x[3])}</td><td>${x[2] - x[3] > 0 ? '+' : ''}${flI(x[2] - x[3])}</td><td>${x[4] != null ? flN(x[4], 2) : '–'}</td><td>${x[5] != null ? flN(x[5], 1) : '–'}</td></tr>`).join('') + '</tbody></table>';
  box.innerHTML = `<div class="hg jg">${cards.join('')}</div>`
    + `<section class="card"><h2>${hEsc(flL(`Atėjo ir išėjo ${y} m.: kiekvienas II pakopos fondas`, `Joined and left in ${y}: every pillar II fund`, `Pienāca un aizgāja ${y}. gadā: katrs II līmeņa fonds`, `Tuli ja lahkus ${y}: iga II samba fond`))}</h2>${flBubble(FL.swf.filter(x => x[1] !== 'PIK'))}<p class="note">${hEsc(flL('Žemiau įstrižainės – fondas gavo daugiau keitėjų, nei prarado. Užveskite pelę ant burbulo – grąža ir turtas.', 'Below the diagonal the fund gained more switchers than it lost. Hover a bubble for return and assets.', 'Zem diagonāles – fonds ieguva vairāk, nekā zaudēja.', 'Diagonaalist allpool – fond sai rohkem, kui kaotas.'))}</p></section>`
    + `<section class="card"><h2>${hEsc(flL('Visi fondai', 'All funds', 'Visi fondi', 'Kõik fondid'))} · ${y}</h2><div class="scroll">${tb}</div><p class="note">${flT('src')}. ${pik.length ? hEsc(flL(`PIK (pensijų investicinė sąskaita) eilutės – pinigai, perkelti į žmogaus valdomą sąskaitą ir atgal.`, 'PIK rows – money moved to and from a self-managed pension investment account.', 'PIK – pensiju investīciju konts.', 'PIK – pensioni investeerimiskonto.')) : ''}</p></section>`
    + `<section class="card"><h2>${hEsc(flL('Keitusių ir įmokas nukreipusių skaičius pagal metus', 'Switchers and redirectors by year', 'Mainītāji pa gadiem', 'Vahetajad ja suunajad aastate kaupa'))}</h2>${flCols(s.map(x => [x[0], x[1], x[2]]), [1, 2], ['#0e7490', '#94a3b8'], { names: [flL('Keitė fondą (vienetus)', 'Switched units', 'Mainīja daļas', 'Osakute vahetajad'), flL('Nukreipė įmokas', 'Redirected contributions', 'Novirzīja iemaksas', 'Sissemaksete suunajad')], hi: l[0] })}</section>`;
  flKeyFacts('sw', [
    flL(`${l[0]} m. II pakopos fondą keitė ${flI(l[1])} žmonės (${flPct(l[3])} dalyvių)${l0 ? `, pernai – ${flI(l0[1])}` : ''}.`, `In ${l[0]}, ${flI(l[1])} people switched their pillar II fund (${flPct(l[3])} of members)${l0 ? `, compared with ${flI(l0[1])} a year earlier` : ''}.`, `${l[0]}. gadā fondu mainīja ${flI(l[1])} cilvēki.`, `${l[0]}. aastal vahetas fondi ${flI(l[1])} inimest.`),
    flL(`Būsimų įmokų kryptį pakeitė ${flI(l[2])} žmonės.`, `${flI(l[2])} people redirected future contributions.`, `Iemaksas novirzīja ${flI(l[2])}.`, `Sissemakseid suunas ${flI(l[2])} inimest.`),
    best && flL(`Daugiausia keitėjų grynai gavo ${best[0]} ${best[1]} (+${flI(best[6])}), daugiausia prarado ${worst[0]} ${worst[1]} (−${flI(-worst[6])}).`, `${best[0]} ${best[1]} gained the most switchers net (+${flI(best[6])}); ${worst[0]} ${worst[1]} lost the most (−${flI(-worst[6])}).`, `Visvairāk ieguva ${best[0]} ${best[1]} (+${flI(best[6])}).`, `Enim võitis ${best[0]} ${best[1]} (+${flI(best[6])}).`)].filter(Boolean), flT('src'));
}

/* ---------- „Pagrindiniai faktai“ – suskleistas sakinių blokas kiekvieno Rinkos faktų skirtuko viršuje ----------
   Sakiniai – iš to skirtuko jau apskaičiuotų faktų (box._facts, herojaus teiginys, kortelių klausimas + atsakymas), su šaltiniu. */
const KF_OPEN = new Set();
function flKeyFacts(tab, sents, src) {
  const p = document.querySelector(`[data-tab="${tab}"]`); if (!p || !sents.length) return;
  let d = p.querySelector(':scope > details.kf');
  if (!d) { d = document.createElement('details'); d.className = 'kf'; const lead = p.querySelector(':scope > .lead') || p.querySelector(':scope > h2'); (lead || p.firstChild).after ? (lead ? lead.after(d) : p.prepend(d)) : p.prepend(d);
    d.addEventListener('toggle', () => { if (d.open) KF_OPEN.add(tab); else KF_OPEN.delete(tab); }); }
  d.open = KF_OPEN.has(tab);
  d.innerHTML = `<summary>${flT('kf')} <span class="meta">(${sents.length})</span></summary><ul>${sents.map(s => `<li>${hEsc(s)}</li>`).join('')}</ul>${src ? `<p class="meta">${hEsc(src)}</p>` : ''}`;
}
function kfAuto(tab) {                             // kitiems skirtukams – iš jau nupieštų faktų
  if (tab === 'fl' || tab === 'sw') return;
  const p = document.querySelector(`[data-tab="${tab}"]`); if (!p || p.hidden) return;
  const out = [], seen = new Set(), add = s => { s = String(s || '').replace(/\s+/g, ' ').trim(); if (s && !seen.has(s) && out.length < 5) { seen.add(s); out.push(s); } };
  p.querySelectorAll('.hbq').forEach(h => add(h.textContent));
  let src = '';
  p.querySelectorAll('.facts').forEach(b => (b._facts || []).forEach(f => { add(f.text); if (!src && f.src) src = f.src; }));
  if (out.length < 3) p.querySelectorAll('.hgc').forEach(c => { const q = c.querySelector('.hgq'), b = c.querySelector('.hgb'); if (q && b && b.textContent.trim()) add(`${q.textContent.trim()} – ${b.textContent.trim()}`); });
  if (out.length) flKeyFacts(tab, out, src.replace(/^\(|\)$/g, ''));
}
let FL_DONE = {};
function flTab() {
  const k = typeof TAB_CUR !== 'undefined' ? TAB_CUR : null; if (!k) return;
  if (FL && k === 'fl' && !FL_DONE.fl) { FL_DONE.fl = 1; renderFl(); }
  if (FL && k === 'sw' && !FL_DONE.sw) { FL_DONE.sw = 1; renderSw(); }
  clearTimeout(flTab._t); flTab._t = setTimeout(() => kfAuto(k), 900);
}
addEventListener('resize', () => { clearTimeout(flTab._r); flTab._r = setTimeout(flTab, 120); });
addEventListener('load', () => setTimeout(flTab, 300));
/* kalbos keitimas – perpiešti */
document.addEventListener('change', e => { if (e.target && e.target.id === 'lang') { FL_DONE = {}; setTimeout(flTab, 200); } });
function flTitles() {                              // skirtukų antraštės (mkt.js T() jų neturi)
  [['fl', 'flTitle', 'flLead'], ['sw', 'swTitle', 'swLead']].forEach(([k, h, l]) => { const a = document.getElementById(h), b = document.getElementById(l); if (a) a.textContent = flT(k); if (b) b.textContent = FL ? flT(k + 'Lead') : ''; });
}
flTitles();
