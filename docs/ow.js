/* Portfeliai › „Nukrypimai nuo indekso“ (savininkas 2026-12-04, SEB II pakopa).
   Kuriose turto klasėse, regionuose ir sektoriuose fondas turi daugiau (OW), mažiau (UW) ar tiek pat (neutral), kiek jo
   lyginamasis indeksas, ir „active share“ kiekviename pjūvyje = ½ · Σ |fondo dalis − indekso dalis|.
   Duomenys – docs/data_ow.js (build_site.py ow_payload): fondas – data/lookthrough.csv (Morningstar, ketvirčio pabaiga),
   indeksas – SEB strategijos neutralūs svoriai (data/seb_strategy_saa.csv) + SESGGMN regionai/sektoriai ir obligacijų indeksų
   trukmė (data/bench_mix.csv – tik suminės dalys, pačios Solactive sudėties svetainėje nėra). */
(function () {
  if (typeof OW === 'undefined' || !OW.funds || !OW.funds.length) return;
  const BONDS = ['SOLEUSOV', 'SOLEUSRC', 'SOLEUHYC', 'SOLEBLS'], EQ = 'SESGGMN';
  const REG = ['us', 'canada', 'eurozone', 'uk', 'europe_ex_euro', 'japan', 'australasia', 'asia_dev', 'asia_em', 'latam', 'europe_em', 'africa_me'];
  const SEC = ['technology', 'financial', 'healthcare', 'industrials', 'consumer_cyclical', 'communication', 'consumer_defensive', 'energy', 'basic_materials', 'utilities', 'real_estate'];
  const MIX = ['eq', 'bd', 'cash', 'alt'];
  const st = { f: 'SBN-82/88', band: 1 };
  try { Object.assign(st, JSON.parse(localStorage.getItem('owST') || '{}')); } catch (e) { /* be atminties */ }
  if (!OW.funds.some(f => f.c === st.f)) st.f = OW.funds[0].c;
  const save = () => { try { localStorage.setItem('owST', JSON.stringify(st)); } catch (e) { /* */ } };
  const h = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const TXT = {
    lt: {
      title: 'Nukrypimai nuo indekso', tab: 'Nukrypimai nuo indekso',
      lead: 'Kur SEB II pakopos fondai turi daugiau (OW – overweight), mažiau (UW – underweight) ar tiek pat (neutral), kiek jų lyginamasis indeksas: turto klasės, akcijų regionai ir sektoriai, obligacijų trukmė. Active share – kiek procentų reikėtų perstumti, kad pjūvis sutaptų su indeksu.',
      fund: 'Fondas', band: 'Neutrali riba', pp: 'p. p.', xl: '⤓ Excel – visi fondai, formulės',
      ovH: 'Visi fondai: active share pjūviuose', ovMeta: (q, a, y) => `Fondas – ketvirčio pabaiga ${q}; indekso akcijų dalis – ${a}; strategijos svoriai – ${y} m.`,
      thFund: 'Fondas', thAsM: 'Turto klasės', thAsR: 'Akcijų regionai', thAsS: 'Akcijų sektoriai', thDur: 'Obligacijų trukmė, fondas − indeksas', thOw: 'Didžiausias OW', thUw: 'Didžiausias UW',
      mixH: 'Turto klasės, % fondo turto', regH: 'Akcijos pagal regionus, % akcijų', secH: 'Akcijos pagal sektorius, % akcijų', durH: 'Obligacijos',
      thK: 'Pjūvis', thF: 'Fondas', thI: 'Indeksas', thD: 'Skirtumas, p. p.', thS: 'Būsena', as: 'Active share',
      OW: 'OW', UW: 'UW', N: 'neutral',
      m: { eq: 'Akcijos', bd: 'Obligacijos', cash: 'Pinigai', alt: 'Alternatyvios ir kita' },
      durF: 'Obligacijų modifikuota trukmė (duration), m.', durD: 'Tiesiogiai turimos obligacijos, % obligacijų', durI: 'Indekso trukmė – strategijos obligacijų indeksų svertinė',
      yrs: 'm.', durN: 'neutral, kai skirtumas < 0,25 m',
      noBd: v => `Obligacijos sudaro tik ${v} fondo turto, todėl jų trukmės palyginimas su indeksu neprasmingas.`,
      eqOf: (fe, ie) => `Akcijos sudaro ${fe} fondo turto (indekse – ${ie}).`,
      note: (q, a, cov) => `Kaip skaičiuojama. Fondo pusė – „pro fondus“: kiekvieno ETF sudėtis (Morningstar) padauginta iš jo vertės fonde, ketvirčio pabaiga ${q}. Indeksas – SEB strategijoje nurodyti neutralūs svoriai (akcijos – Solactive indeksas SESGGMN; obligacijos – keturi Solactive obligacijų indeksai). Indekso akcijų regionai ir sektoriai apskaičiuoti iš visų jo akcijų svorių (${a}): šalis – pagal biržą, sektorius – pagal tą pačią Morningstar klasifikaciją kaip fonde; jį turi ${cov} indekso svorio, likusioms akcijoms priskirtas jų regiono klasifikuotų akcijų sektorių mišinys. Indekse nėra energetikos ir komunalinių paslaugų bendrovių (ESG atranka), todėl bet kokia jų dalis fonde rodoma kaip OW. Fondo ir indekso datos skiriasi, todėl dalis skirtumo – kainų pokytis tarp jų. Indekso obligacijų trukmė – mūsų skaičiavimas iš kiekvienos indekso obligacijos kupono ir išpirkimo datos esant vienodam pajamingumui (vyriausybių 3 %, IG 3,5 %, HY 5,5 %, besivystančių 6 %); HY indekso trukmė pervertinta, nes daug obligacijų gali būti išpirktos anksčiau. Alternatyvios investicijos ir Baltijos obligacijos indekse nenumatytos, todėl jos visada rodo nukrypimą. Tai ne investavimo rekomendacija.`
    },
    en: {
      title: 'Deviations from benchmark', tab: 'Deviations from benchmark',
      lead: 'Where SEB II pillar funds hold more (OW – overweight), less (UW – underweight) or the same (neutral) as their benchmark: asset classes, equity regions and sectors, bond duration. Active share is the percentage that would have to be moved for the cut to match the benchmark.',
      fund: 'Fund', band: 'Neutral band', pp: 'pp', xl: '⤓ Excel – all funds, formulas',
      ovH: 'All funds: active share by cut', ovMeta: (q, a, y) => `Fund – quarter end ${q}; index equity part – ${a}; strategy weights – ${y}.`,
      thFund: 'Fund', thAsM: 'Asset classes', thAsR: 'Equity regions', thAsS: 'Equity sectors', thDur: 'Bond duration, fund − benchmark', thOw: 'Largest OW', thUw: 'Largest UW',
      mixH: 'Asset classes, % of fund assets', regH: 'Equities by region, % of equities', secH: 'Equities by sector, % of equities', durH: 'Bonds',
      thK: 'Cut', thF: 'Fund', thI: 'Benchmark', thD: 'Difference, pp', thS: 'Status', as: 'Active share',
      OW: 'OW', UW: 'UW', N: 'neutral',
      m: { eq: 'Equities', bd: 'Bonds', cash: 'Cash', alt: 'Alternatives and other' },
      durF: 'Bond modified duration, years', durD: 'Directly held bonds, % of bonds', durI: 'Benchmark duration – weighted over the strategy bond indices',
      yrs: 'y', durN: 'neutral when the difference is < 0.25 y',
      noBd: v => `Bonds are only ${v} of fund assets, so comparing their duration with the benchmark is not meaningful.`,
      eqOf: (fe, ie) => `Equities are ${fe} of fund assets (benchmark – ${ie}).`,
      note: (q, a, cov) => `How it is computed. Fund side – through the funds: each ETF’s holdings (Morningstar) times its value in the fund, quarter end ${q}. Benchmark – neutral weights in SEB’s strategy (equities – Solactive SESGGMN; bonds – four Solactive bond indices). Index equity regions and sectors are computed from all its stock weights (${a}): country by exchange, sector by the same Morningstar classification as the fund; it covers ${cov} of index weight, the remaining stocks get the sector mix of the classified stocks in their region. The index has no energy or utility companies (ESG screen), so any holding of them in the fund shows as OW. Fund and index dates differ, so part of a difference is price moves between them. Index bond duration is our calculation from each index bond’s coupon and maturity at a flat yield (government 3 %, IG 3.5 %, HY 5.5 %, emerging 6 %); the HY index duration is overstated because many bonds are callable. Alternatives and Baltic bonds are not in the benchmark, so they always show as a deviation. Not investment advice.`
    }
  };
  const t = () => TXT[lang] || TXT.lt;
  const sTx = () => (typeof LT_TXT !== 'undefined' ? (LT_TXT[lang] || LT_TXT.lt) : { r: {}, s: {} });
  const fx = (v, d = 1) => v == null || isNaN(v) ? '–' : num(v, d);
  const fName = f => f.c === 'SBN-TIPF' ? (lang === 'lt' ? 'SEB turto išsaugojimo' : 'SEB asset preservation') : 'SEB ' + f.g.replace('-', '–');
  const dmy = d => d ? d.split('-').reverse().join('.') : '–';
  const B = OW.bench, EB = B[EQ] || {};
  const bdW = f => BONDS.reduce((a, k) => a + (f.saa[k] || 0), 0);
  const benchDur = f => { const w = bdW(f); if (!w) return null; let s = 0; for (const k of BONDS) { const d = B[k] && B[k].bond && B[k].bond.mod_dur; if (d == null) return null; s += (f.saa[k] || 0) * d; } return s / w; };
  function cuts(f) {
    const m = f.m, fm = { eq: m.mix_eq, bd: m.mix_bd, cash: m.mix_cash, alt: (m.mix_alt || 0) + (m.mix_oth || 0) }, im = { eq: f.saa[EQ] || 0, bd: bdW(f), cash: 0, alt: 0 };
    const mk = (keys, a, b) => keys.map(k => ({ k, f: a[k] || 0, i: b[k] || 0, d: (a[k] || 0) - (b[k] || 0) }));
    const mix = mk(MIX, fm, im), reg = mk(REG, f.reg, EB.region || {}), sec = mk(SEC, f.sec, EB.sector || {});
    const as = rows => rows.reduce((a, r) => a + Math.abs(r.d), 0) / 2;
    const bd = benchDur(f), fd = m.bd_dur;
    return { mix, reg, sec, asM: as(mix), asR: as(reg), asS: as(sec), fd, bd, dd: fd != null && bd != null && m.mix_bd >= 5 ? fd - bd : null };
  }
  const stat = d => Math.abs(d) < st.band ? 'N' : d > 0 ? 'OW' : 'UW';
  const chip = s => `<span class="ixc owc-${s}">${t()[s]}</span>`;
  const dBar = (d, mx) => { const w = Math.min(50, Math.abs(d) / mx * 50); return `<span class="owbar"><i style="${d >= 0 ? 'left:50%' : 'right:50%'};width:${w}%" class="${d >= 0 ? 'p' : 'n'}"></i></span>`; };
  function table(rows, lab) {
    const mx = Math.max(1, ...rows.map(r => Math.abs(r.d))), T_ = t();
    return `<div class="scroll"><table class="pft owt"><thead><tr><th>${T_.thK}</th><th class="num">${T_.thF}</th><th class="num">${T_.thI}</th><th class="num">${T_.thD}</th><th></th><th>${T_.thS}</th></tr></thead><tbody>`
      + rows.map(r => `<tr><td>${h(lab[r.k] || r.k)}</td><td class="num">${fx(r.f)} %</td><td class="num">${fx(r.i)} %</td><td class="num">${(r.d > 0 ? '+' : '') + fx(r.d)}</td><td style="min-width:120px">${dBar(r.d, mx)}</td><td>${chip(stat(r.d))}</td></tr>`).join('')
      + `</tbody><tfoot><tr><th>${T_.as}</th><th></th><th></th><th class="num">${fx(rows.reduce((a, r) => a + Math.abs(r.d), 0) / 2)} %</th><th></th><th></th></tr></tfoot></table></div>`;
  }
  const lbOf = (rows, lab, sgn) => { const r = rows.filter(x => sgn * x.d >= st.band).sort((a, b) => sgn * (b.d - a.d))[0]; return r ? `${h(lab[r.k] || r.k)} ${(r.d > 0 ? '+' : '') + fx(r.d)}` : '–'; };

  function render() {
    const box = document.getElementById('owBox'); if (!box) return;
    const T_ = t(), S = sTx(), mixL = T_.m, all = OW.funds.map(f => ({ f, c: cuts(f) }));
    document.getElementById('owTitle').textContent = T_.title;
    document.getElementById('owLead').textContent = T_.lead;
    const cur = all.find(x => x.f.c === st.f) || all[0], f = cur.f, c = cur.c;
    const bar = `<div class="bar pfbar">` + field(T_.fund, `<select id="owF">${all.map(x => `<option value="${h(x.f.c)}"${x.f.c === f.c ? ' selected' : ''}>${h(fName(x.f))}</option>`).join('')}</select>`)
      + field(T_.band, seg('owb', [['0.5', fx(0.5)], ['1', '1'], ['2', '2']], String(st.band)) + ' ' + T_.pp)
      + `<button type="button" class="btn" id="owXl" style="margin-left:auto">${T_.xl}</button></div>`;
    const lab = { ...S.r, ...S.s };
    const ov = `<section class="card"><h3>${T_.ovH}</h3><p class="meta">${T_.ovMeta(dmy(OW.q), dmy(EB.as_of), OW.y)}</p><div class="scroll"><table class="pft owt"><thead><tr><th>${T_.thFund}</th><th class="num">${T_.thAsM}</th><th class="num">${T_.thAsR}</th><th class="num">${T_.thAsS}</th><th class="num">${T_.thDur}</th><th>${T_.thOw}</th><th>${T_.thUw}</th></tr></thead><tbody>`
      + all.map(x => `<tr${x.f.c === f.c ? ' class="sel"' : ''} data-owf="${h(x.f.c)}" style="cursor:pointer"><td>${h(fName(x.f))}</td><td class="num">${fx(x.c.asM)} %</td><td class="num">${fx(x.c.asR)} %</td><td class="num">${fx(x.c.asS)} %</td><td class="num">${x.c.dd == null ? '–' : (x.c.dd > 0 ? '+' : '') + fx(x.c.dd, 2) + ' ' + T_.yrs}</td>`
        + `<td>${lbOf([...x.c.reg, ...x.c.sec], lab, 1)}</td><td>${lbOf([...x.c.reg, ...x.c.sec], lab, -1)}</td></tr>`).join('') + '</tbody></table></div></section>';
    const durTxt = c.dd == null ? `<p class="meta">${T_.noBd(fx(f.m.mix_bd) + ' %')}</p>` : `<div class="scroll"><table class="pft owt"><thead><tr><th>${T_.thK}</th><th class="num">${T_.thF}</th><th class="num">${T_.thI}</th><th class="num">${lang === 'lt' ? 'Skirtumas, m.' : 'Difference, y'}</th><th>${T_.thS}</th></tr></thead><tbody>`
      + `<tr><td>${T_.durF}</td><td class="num">${fx(c.fd, 2)}</td><td class="num">${fx(c.bd, 2)}</td><td class="num">${(c.dd > 0 ? '+' : '') + fx(c.dd, 2)}</td><td>${chip(Math.abs(c.dd) < 0.25 ? 'N' : c.dd > 0 ? 'OW' : 'UW')}</td></tr>`
      + `<tr><td>${T_.durD}</td><td class="num">${fx(f.m.bd_direct)} %</td><td class="num">–</td><td></td><td></td></tr></tbody></table></div>`
      + `<p class="note">${T_.durI}: ${BONDS.filter(k => f.saa[k]).map(k => `${k} ${fx(f.saa[k])} % × ${fx(B[k].bond.mod_dur, 2)}`).join(' · ')}. ${T_.durN}.</p>`;
    box.innerHTML = bar + ov
      + `<div class="owgrid"><section class="card"><h3>${T_.mixH}</h3><p class="meta">${h(fName(f))} · ${dmy(OW.q)}</p>${table(c.mix, mixL)}</section>`
      + `<section class="card"><h3>${T_.durH}</h3><p class="meta">${h(fName(f))} · ${dmy(OW.q)}</p>${durTxt}</section></div>`
      + `<div class="owgrid"><section class="card"><h3>${T_.regH}</h3><p class="meta">${T_.eqOf(fx(f.m.mix_eq) + ' %', fx(f.saa[EQ]) + ' %')}</p>${table(c.reg, S.r)}</section>`
      + `<section class="card"><h3>${T_.secH}</h3><p class="meta">${T_.eqOf(fx(f.m.mix_eq) + ' %', fx(f.saa[EQ]) + ' %')}</p>${table(c.sec, S.s)}</section></div>`
      + `<p class="note">${T_.note(dmy(OW.q), dmy(EB.as_of), fx(EB.cov, 0) + ' %')}</p>`;
    box.querySelector('#owF').addEventListener('change', e => { st.f = e.target.value; save(); render(); });
    wireSegs(box, { owb: v => { st.band = +v; save(); render(); } });
    box.querySelectorAll('tr[data-owf]').forEach(tr => tr.addEventListener('click', () => { st.f = tr.dataset.owf; save(); render(); }));
    box.querySelector('#owXl').addEventListener('click', () => xl(all));
  }

  /* Excel įrodymų failas: mėlyni pradiniai duomenys (lapai „Indeksas“, „Fondai“), visi skirtumai, būsenos ir active share – formulės */
  function xl(all) {
    const T_ = t(), S = sTx(), L = lang === 'lt', wb = XL.book(), F = OW.funds;
    const inp = v => ({ v, s: 'in' }), col = i => { let s = ''; i++; while (i) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = (i - m - 1) / 26; } return s; };
    // Indeksas: A raktas, B pavadinimas, C reikšmė
    const ix = [[{ v: L ? 'Lyginamasis indeksas – pradiniai duomenys' : 'Benchmark – inputs', s: 'title' }],
      [{ v: (L ? 'SESGGMN regionai ir sektoriai – % indekso akcijų, sudėties data ' : 'SESGGMN regions and sectors – % of index equities, constituents as of ') + EB.as_of + (L ? '; šaltinis: Solactive sudėtis (privati), suminės dalys – data/bench_mix.csv' : '; source: Solactive constituents (private), aggregates – data/bench_mix.csv'), s: 'note' }],
      [{ v: L ? 'Raktas' : 'Key', s: 'hdr' }, { v: L ? 'Pavadinimas' : 'Name', s: 'hdr' }, { v: '%', s: 'hdr' }]];
    const ixAt = {};
    const addIx = (key, name, v) => { ix.push([key, name, inp(+(v || 0).toFixed(4))]); ixAt[key] = `Indeksas!$C$${ix.length}`; };
    REG.forEach(k => addIx('reg_' + k, S.r[k] || k, (EB.region || {})[k]));
    SEC.forEach(k => addIx('sec_' + k, S.s[k] || k, (EB.sector || {})[k]));
    ix.push([]); ix.push([{ v: L ? 'Obligacijų indeksų modifikuota trukmė (mūsų skaičiavimas iš sudėties, MDURATION, vienodas pajamingumas), m.' : 'Bond index modified duration (our calculation from constituents, MDURATION, flat yield), years', s: 'note' }]);
    BONDS.forEach(k => addIx('dur_' + k, `${k} (${L ? 'pajamingumas' : 'yield'} ${fx(B[k] && B[k].y)} %)`, B[k] && B[k].bond && B[k].bond.mod_dur));
    ix.push([]); ix.push([{ v: (L ? 'SEB strategijos neutralūs svoriai, % (' : 'SEB strategy neutral weights, % (') + OW.y + ')', s: 'note' }]);
    ix.push([{ v: L ? 'Fondas' : 'Fund', s: 'hdr' }, { v: EQ, s: 'hdr' }, ...BONDS.map(k => ({ v: k, s: 'hdr' })), { v: L ? 'Šaltinis' : 'Source', s: 'hdr' }]);
    const saaRow = {};
    F.forEach(f => { ix.push([fName(f), inp(f.saa[EQ] || 0), ...BONDS.map(k => inp(f.saa[k] || 0)), { v: L ? 'SEB strategijos aprašas' : 'SEB strategy document', l: f.src, s: 'link' }]); saaRow[f.c] = ix.length; });
    // Fondai: eilutės – rodikliai, stulpeliai – fondai
    const fk = [['mix_eq', T_.m.eq], ['mix_bd', T_.m.bd], ['mix_cash', T_.m.cash], ['mix_alt', L ? 'Alternatyvios' : 'Alternatives'], ['mix_oth', L ? 'Kita (auksas, išvestinės)' : 'Other (gold, derivatives)'], ['bd_dur', T_.durF], ['bd_direct', T_.durD]]
      .concat(REG.map(k => ['reg_' + k, (S.r[k] || k) + (L ? ', % akcijų' : ', % of equities')]), SEC.map(k => ['sec_' + k, (S.s[k] || k) + (L ? ', % akcijų' : ', % of equities')]));
    const fs = [[{ v: L ? 'Fondai – pradiniai duomenys' : 'Funds – inputs', s: 'title' }],
      [{ v: (L ? 'Tikroji sudėtis pro fondus (Morningstar ETF sudėtis × vertė fonde), ketvirčio pabaiga ' : 'True exposure through funds (Morningstar ETF holdings × value in fund), quarter end ') + OW.q + ' – data/lookthrough.csv', s: 'note' }],
      [{ v: L ? 'Raktas' : 'Key', s: 'hdr' }, { v: L ? 'Rodiklis' : 'Metric', s: 'hdr' }, ...F.map(f => ({ v: fName(f), s: 'hdr' }))]];
    const fAt = {};
    fk.forEach(([k, n]) => { fs.push([k, n, ...F.map(f => { const v = k.startsWith('reg_') ? f.reg[k.slice(4)] : k.startsWith('sec_') ? f.sec[k.slice(4)] : f.m[k]; return v == null ? null : inp(v); })]); fAt[k] = fs.length; });
    const fc = (k, fi) => `Fondai!$${col(2 + fi)}$${fAt[k]}`;
    // Pjūviai: viena eilutė – fondas × pjūvis × raktas
    const band = [[{ v: L ? 'Pjūviai: fondas − indeksas' : 'Cuts: fund − benchmark', s: 'title' }],
      [{ v: L ? 'Neutrali riba, p. p.' : 'Neutral band, pp', s: 'b' }, inp(st.band), { v: L ? 'pakeiskite – būsenos persiskaičiuos' : 'change it – statuses recalculate', s: 'note' }],
      [{ v: T_.thFund, s: 'hdr' }, { v: L ? 'Pjūvis' : 'Cut', s: 'hdr' }, { v: L ? 'Raktas' : 'Key', s: 'hdr' }, { v: T_.thF + ', %', s: 'hdr' }, { v: T_.thI + ', %', s: 'hdr' }, { v: T_.thD, s: 'hdr' }, { v: '|' + T_.thD + '|', s: 'hdr' }, { v: T_.thS, s: 'hdr' }]];
    const B$ = '$B$2', cutN = { mix: L ? 'Turto klasės' : 'Asset classes', reg: L ? 'Regionai' : 'Regions', sec: L ? 'Sektoriai' : 'Sectors' };
    const add = (f, cut, name, ff, fi) => { const r = band.length + 1; band.push([fName(f), cutN[cut], name, { f: ff, z: '0.00', s: 'calc' }, { f: fi, z: '0.00', s: 'calc' }, { f: `D${r}-E${r}`, z: '0.00', s: 'calc' }, { f: `ABS(F${r})`, z: '0.00', s: 'calc' },
      { f: `IF(ABS(F${r})<${B$},"neutral",IF(F${r}>0,"OW","UW"))`, s: 'res' }]); };
    F.forEach((f, i) => {
      const sr = saaRow[f.c], bdSum = `SUM(Indeksas!$C$${sr}:$F$${sr})`;
      add(f, 'mix', T_.m.eq, fc('mix_eq', i), `Indeksas!$B$${sr}`);
      add(f, 'mix', T_.m.bd, fc('mix_bd', i), bdSum);
      add(f, 'mix', T_.m.cash, fc('mix_cash', i), '0');
      add(f, 'mix', T_.m.alt, `${fc('mix_alt', i)}+${fc('mix_oth', i)}`, '0');
      REG.forEach(k => add(f, 'reg', S.r[k] || k, `N(${fc('reg_' + k, i)})`, ixAt['reg_' + k]));
      SEC.forEach(k => add(f, 'sec', S.s[k] || k, `N(${fc('sec_' + k, i)})`, ixAt['sec_' + k]));
    });
    const last = band.length;
    // Santrauka
    const sm = [[{ v: (L ? 'SEB II pakopos fondai: nukrypimai nuo indekso' : 'SEB II pillar funds: deviations from benchmark'), s: 'title' }],
      [{ v: (L ? 'Fondas – ' : 'Fund – ') + OW.q + (L ? '; indekso akcijų dalis – ' : '; index equity part – ') + EB.as_of + (L ? '. Active share = ½ · Σ |fondas − indeksas| (lapas „Pjūviai“).' : '. Active share = ½ · Σ |fund − benchmark| (sheet “Pjūviai”).'), s: 'note' }],
      [{ v: T_.thFund, s: 'hdr' }, { v: T_.as + ' – ' + cutN.mix, s: 'hdr' }, { v: T_.as + ' – ' + cutN.reg, s: 'hdr' }, { v: T_.as + ' – ' + cutN.sec, s: 'hdr' }, { v: L ? 'Fondo trukmė, m.' : 'Fund duration, y', s: 'hdr' }, { v: L ? 'Indekso trukmė, m.' : 'Benchmark duration, y', s: 'hdr' }, { v: L ? 'Skirtumas, m.' : 'Difference, y', s: 'hdr' }]];
    F.forEach((f, i) => {
      const r = sm.length + 1, sr = saaRow[f.c], cnt = cut => `SUMIFS('Pjūviai'!$G$4:$G$${last},'Pjūviai'!$A$4:$A$${last},$A${r},'Pjūviai'!$B$4:$B$${last},"${cutN[cut]}")/2`;
      const bdur = `(${BONDS.map((k, j) => `Indeksas!$${col(2 + j)}$${sr}*${ixAt['dur_' + k]}`).join('+')})/SUM(Indeksas!$C$${sr}:$F$${sr})`;
      const has = f.m.bd_dur != null && f.m.mix_bd >= 5;
      sm.push([fName(f), { f: cnt('mix'), z: '0.00', s: 'res' }, { f: cnt('reg'), z: '0.00', s: 'res' }, { f: cnt('sec'), z: '0.00', s: 'res' },
        has ? { f: fc('bd_dur', i), z: '0.00', s: 'calc' } : '–', { f: bdur, z: '0.00', s: 'calc' }, has ? { f: `E${r}-F${r}`, z: '0.00', s: 'res' } : '–']);
    });
    sm.push([]); sm.push([{ v: T_.note(OW.q, EB.as_of, fx(EB.cov, 0) + ' %'), s: 'note' }]);
    XL.sheet(wb, L ? 'Santrauka' : 'Summary', sm, { cols: [26, 16, 16, 16, 14, 14, 12], freeze: 3 });
    XL.sheet(wb, 'Pjūviai', band, { cols: [24, 16, 28, 12, 12, 14, 12, 10], freeze: 3 });
    XL.sheet(wb, 'Fondai', fs, { cols: [22, 40, ...F.map(() => 14)], freeze: 3 });
    XL.sheet(wb, 'Indeksas', ix, { cols: [24, 40, 12, 12, 12, 12, 24], freeze: 3 });
    XL.save(wb, `SEB_nukrypimai_nuo_indekso_${OW.q}.xlsx`);
  }
  window.renderOw = render;
  render();
})();
