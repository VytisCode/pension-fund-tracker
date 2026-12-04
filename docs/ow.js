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
  const st = { f: 'SBN-82/88', band: 1, cut: 'reg', key: null, sell: null, buy: null, amt: 5 };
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
  /* Pastabos – prie savo lentelės, suskleistos (savininkas 2026-12-04: „kad negadintų bendro vaizdo“) */
  const tip = txt => `<details class="owi"><summary>${lang === 'lt' ? 'ⓘ Ką žinoti' : 'ⓘ Good to know'}</summary><p>${txt}</p></details>`;
  const W = () => lang === 'lt' ? {
    ov: d => `Fondo duomenys – ketvirčio pabaigos (${d.q}), indekso akcijų dalis – ${d.a}, todėl dalis skirtumų – kainų pokytis tarp šių datų. Pramonė (OW) ir Finansai (UW) kartojasi visuose fonduose – tai gali būti ir sektorių priskyrimo efektas (žr. „Akcijos pagal sektorius“), dar nepatikrinta.`,
    mix: 'Alternatyvios investicijos ir kitas turtas (auksas, išvestinės) indekse nenumatyti, todėl visada rodomi kaip OW, o akcijos dėl to – UW. Indekso pusė – SEB strategijos neutralūs svoriai tiems metams.',
    dur: 'Indekso trukmė – mūsų skaičiavimas iš kiekvienos indekso obligacijos kupono ir išpirkimo datos, esant vienodam pajamingumui (vyriausybių 3 %, IG 3,5 %, HY 5,5 %, besivystančių 6 %). HY indekso trukmė pervertinta, nes daug obligacijų gali būti išpirktos anksčiau. Fondo trukmė – tiesioginių obligacijų (mūsų skaičiavimas) ir obligacijų fondų (Morningstar) svertinė. Kai obligacijos sudaro mažiau nei 5 % fondo, trukmė nelyginama.',
    reg: d => `Fondas – „pro fondus“: kiekvieno ETF regionai (Morningstar) × jo vertė fonde. Indeksas – visų jo akcijų svoriai, šalis nustatyta pagal biržą (Honkongo biržoje kotiruojamos Kinijos bendrovės – Kinija). Korėja ir Taivanas – „Išsivysčiusi Azija“, kaip Morningstar.`,
    sec: d => `Abi pusės – ta pačia Morningstar sektorių klasifikacija. Ji žinoma ${d.cov} indekso svorio akcijų (300 didžiausių); likusioms priskirtas jų regiono klasifikuotų akcijų sektorių mišinys – todėl pramonės ir finansų skirtumas gali būti iš dalies šio priskyrimo efektas. Indekse nėra energetikos ir komunalinių paslaugų bendrovių (ESG atranka), todėl bet kokia jų dalis fonde – OW.`,
    gen: 'Tai ne investavimo rekomendacija. Pačios indekso sudėties svetainėje nėra – rodomos tik suminės dalys.'
  } : {
    ov: d => `Fund data are at the quarter end (${d.q}), index equity part – ${d.a}, so part of a difference is price moves between the dates. Industrials (OW) and Financials (UW) repeat in all funds – this may partly be a sector-assignment effect (see “Equities by sector”), not yet verified.`,
    mix: 'Alternatives and other assets (gold, derivatives) are not in the benchmark, so they always show as OW and equities as UW. Benchmark side – SEB strategy neutral weights for the year.',
    dur: 'Benchmark duration is our calculation from each index bond’s coupon and maturity at a flat yield (government 3 %, IG 3.5 %, HY 5.5 %, emerging 6 %). The HY index duration is overstated because many bonds are callable. Fund duration – weighted over direct bonds (our calculation) and bond funds (Morningstar). Not compared when bonds are below 5 % of the fund.',
    reg: d => `Fund – through the funds: each ETF’s regions (Morningstar) × its value in the fund. Index – weights of all its stocks, country by exchange (Chinese companies listed in Hong Kong – China). Korea and Taiwan – “Developed Asia”, as in Morningstar.`,
    sec: d => `Both sides use the same Morningstar sector classification. It is known for ${d.cov} of index weight (300 largest stocks); the rest get the sector mix of classified stocks in their region – so the industrials and financials gap may partly be this assignment effect. The index has no energy or utility companies (ESG screen), so any holding of them shows as OW.`,
    gen: 'Not investment advice. The index constituents themselves are not on the site – only aggregates.'
  };
  /* „Ką pirkti ir parduoti, kad priartėtume prie indekso“ (savininkas 2026-12-04: rodyti ir svetainėje).
     Taisyklės: alternatyvos ir „kita“ neliečiamos (neparduodame), tiesiogiai turimos (Baltijos) obligacijos lieka, pinigų dalis – kaip dabar;
     likusi dalis skirstoma akcijoms ir obligacijoms strategijos proporcija; akcijų tikslas pagal regionus/sektorius – indekso dalimis. */
  function trades(f) {
    const m = f.m, aum = m.tot_eur || 0, A = (m.mix_alt || 0) + (m.mix_oth || 0), cashT = m.mix_cash || 0, dist = 100 - A - cashT;
    const se = f.saa[EQ] || 0, sb = bdW(f), direct = (m.mix_bd || 0) * (m.bd_direct || 0) / 100;
    const bdT = Math.max(dist * sb / (se + sb), direct), eqT = dist - bdT;
    const eu = p => aum * p / 100;
    const mix = [['eq', m.mix_eq || 0, eqT], ['bdd', direct, direct], ['bde', (m.mix_bd || 0) - direct, bdT - direct], ['cash', m.mix_cash || 0, cashT], ['alt', A, A]]
      .map(([k, a, b]) => ({ k, a, b, t: eu(b) - eu(a) }));
    const cut = (fv, iv, keys) => keys.map(k => ({ k, a: fv[k] || 0, b: iv[k] || 0, t: eu(eqT) * (iv[k] || 0) / 100 - eu(m.mix_eq || 0) * (fv[k] || 0) / 100 }));
    return { aum, eqT, bdT, mix, reg: cut(f.reg, EB.region || {}, REG), sec: cut(f.sec, EB.sector || {}, SEC) };
  }
  const meur = v => (v > 0 ? '+' : v < 0 ? '−' : '') + num(Math.abs(v) / 1e6, 2) + (lang === 'lt' ? ' mln. €' : ' m €');
  const act = (v, aum) => Math.abs(v) < aum * 0.001 ? '<span class="ixc owc-N">–</span>' : v > 0 ? `<span class="ixc owc-OW">${lang === 'lt' ? 'Pirkti' : 'Buy'}</span>` : `<span class="ixc owc-UW">${lang === 'lt' ? 'Parduoti' : 'Sell'}</span>`;
  function tTable(rows, lab, aum, unit) {
    const T_ = t(), L = lang === 'lt';
    return `<div class="scroll"><table class="pft owt"><thead><tr><th></th><th class="num">${L ? 'Dabar' : 'Now'}, ${unit}</th><th class="num">${L ? 'Tikslas' : 'Target'}, ${unit}</th><th class="num">${L ? 'Sandoris' : 'Trade'}</th><th>${L ? 'Veiksmas' : 'Action'}</th></tr></thead><tbody>`
      + rows.map(r => `<tr><td>${h(lab[r.k] || r.k)}</td><td class="num">${fx(r.a)}</td><td class="num">${fx(r.b)}</td><td class="num">${meur(r.t)}</td><td>${act(r.t, aum)}</td></tr>`).join('')
      + `</tbody><tfoot><tr><th>${L ? 'Iš viso' : 'Total'}</th><th></th><th></th><th class="num">${meur(rows.reduce((a, r) => a + r.t, 0))}</th><th></th></tr></tfoot></table></div>`;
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
      + `<p class="meta" style="margin-top:6px">${T_.durI}: ${BONDS.filter(k => f.saa[k]).map(k => `${k} ${fx(f.saa[k])} % × ${fx(B[k].bond.mod_dur, 2)}`).join(' · ')}. ${T_.durN}.</p>`;
    const w = W(), wd = { q: dmy(OW.q), a: dmy(EB.as_of), cov: fx(EB.cov, 0) + ' %' };
    box.innerHTML = bar + ov.replace(/<\/section>$/, tip(w.ov(wd)) + '</section>')
      + `<div class="owgrid"><section class="card"><h3>${T_.mixH}</h3><p class="meta">${h(fName(f))} · ${dmy(OW.q)}</p>${table(c.mix, mixL)}${tip(w.mix)}</section>`
      + `<section class="card"><h3>${T_.durH}</h3><p class="meta">${h(fName(f))} · ${dmy(OW.q)}</p>${durTxt}${tip(w.dur)}</section></div>`
      + `<div class="owgrid"><section class="card"><h3>${T_.regH}</h3><p class="meta">${T_.eqOf(fx(f.m.mix_eq) + ' %', fx(f.saa[EQ]) + ' %')}</p>${table(c.reg, S.r)}${tip(w.reg(wd))}</section>`
      + `<section class="card"><h3>${T_.secH}</h3><p class="meta">${T_.eqOf(fx(f.m.mix_eq) + ' %', fx(f.saa[EQ]) + ' %')}</p>${table(c.sec, S.s)}${tip(w.sec(wd))}</section></div>`
      + `<div id="owCt"></div>`
      + trHtml(f)
      + `<p class="meta" style="margin-top:10px">${w.gen}</p>`;
    box.querySelector('#owF').addEventListener('change', e => { st.f = e.target.value; save(); render(); });
    wireSegs(box, { owb: v => { st.band = +v; save(); render(); } });
    box.querySelectorAll('tr[data-owf]').forEach(tr => tr.addEventListener('click', () => { st.f = tr.dataset.owf; save(); render(); }));
    box.querySelector('#owXl').addEventListener('click', () => xl(all));
    renderCt(f, c);
  }


  /* Kas lemia OW/UW (savininkas 2026-12-04): kiekvienos pozicijos įnašas = jos dalis fondo akcijose × (regiono/sektoriaus dalis pozicijoje − dalis indekse).
     Įnašų suma = fondo ir indekso skirtumas. Pozicijos – LB ketvirčio portfelis (pf.js FUNDS/S), ETF profiliai – Morningstar (PF.etf). */
  const canPos = () => typeof FUNDS !== 'undefined' && typeof S !== 'undefined' && typeof etfOf === 'function' && typeof Q !== 'undefined';
  function posOf(fc) {
    const fd = canPos() && fundBy[fc]; if (!fd) return null;
    let qi = Q.indexOf(OW.q); if (qi < 0 || !fd.q[qi]) qi = fd.last; if (qi == null || !fd.q[qi]) return null;
    const out = [];
    fd.q[qi].forEach((x, si) => {
      const s = S[si]; if (!x.v) return;
      if (s.t === 'e') { const r = (OW.cty || {})[s.cty]; out.push({ si, n: posLabel(s), v: x.v, e: 100, reg: r ? { [r]: 1 } : {}, sec: null }); return; }
      if (s.t !== 'f') return;
      const ep = etfOf(s, qi); if (!ep || ep.equity == null) return;
      const e = s.a && s.a.ac === 'money_market' ? 0 : ep.equity; if (!(e > 0)) return;
      const nz = pre => { const o = {}; let t = 0; for (const k of (pre === 'reg_' ? REG : SEC)) { const v = ep[pre + k] || 0; o[k] = v; t += v; } if (t < 50) return null; for (const k in o) o[k] /= t; return o; };
      out.push({ si, n: posLabel(s), v: x.v, e, reg: nz('reg_') || {}, sec: nz('sec_') });
    });
    return { qi, pos: out };
  }
  const CTT = () => lang === 'lt' ? {
    as: 'Active share', h: 'Kas lemia nukrypimą ir ką keisti', reg: 'Regionai', sec: 'Sektoriai', key: 'Pjūvis',
    thP: 'Pozicija', thV: 'Fonde, mln. €', thW: 'Dalis fondo akcijose, %', thX: k => `${k} pozicijoje, %`, thB: 'Indekse, %', thC: 'Įnašas į skirtumą, p. p.',
    sum: 'Iš viso (pozicijų suma)', meta: (k, d) => `Kodėl fonde ${k} ${d}: kiekvienos pozicijos įnašas = jos dalis fondo akcijose × (${k.toLowerCase()} dalis pozicijoje − dalis indekse). Teigiamas įnašas didina OW, neigiamas – UW.`,
    wi: 'Ką būtų, jei…', sell: 'Parduoti', buy: 'Pirkti', amt: 'Suma, mln. €', none: '— nieko —', after: 'Po pakeitimo', now: 'Dabar', idx: 'Indeksas', dNow: 'Skirtumas dabar, p. p.', dAft: 'Skirtumas po, p. p.',
    cand: (k, up) => `Kad „${k}“ dalis ${up ? 'padidėtų' : 'sumažėtų'}, pirkti tinka pozicijos su ${up ? 'didžiausia' : 'mažiausia'} jos dalimi, parduoti – su ${up ? 'mažiausia' : 'didžiausia'} (spauskite, kad pasirinktumėte):`, cB: 'pirkti', cS: 'parduoti',
    held: 'kituose SEB II fonduose', note: 'Pozicijos – LB ketvirčio portfelis; ETF regionai ir sektoriai – Morningstar profiliai. Akcijų dalis pozicijoje (pvz. mišraus fondo) įskaičiuota. Tiesioginių akcijų sektorius nežinomas, todėl sektorių pjūvyje jos neįtraukiamos. Pozicijų suma gali šiek tiek skirtis nuo viršutinės lentelės (ten – Morningstar sudėtis su tiesioginėmis akcijomis).',
    na: 'Pozicijų duomenų šiam fondui nėra.'
  } : {
    as: 'Active share', h: 'What drives the deviation and what to change', reg: 'Regions', sec: 'Sectors', key: 'Cut',
    thP: 'Position', thV: 'In fund, m €', thW: 'Share of fund equities, %', thX: k => `${k} in position, %`, thB: 'In index, %', thC: 'Contribution to difference, pp',
    sum: 'Total (sum of positions)', meta: (k, d) => `Why the fund is ${d} in ${k}: each position’s contribution = its share of fund equities × (${k} share in the position − share in the index). Positive adds to OW, negative to UW.`,
    wi: 'What if…', sell: 'Sell', buy: 'Buy', amt: 'Amount, m €', none: '— nothing —', after: 'After', now: 'Now', idx: 'Index', dNow: 'Difference now, pp', dAft: 'Difference after, pp',
    cand: (k, up) => `To ${up ? 'raise' : 'lower'} the “${k}” share, buy positions with the ${up ? 'largest' : 'smallest'} share of it and sell those with the ${up ? 'smallest' : 'largest'} (click to select):`, cB: 'buy', cS: 'sell',
    held: 'in other SEB II funds', note: 'Positions – Bank of Lithuania quarterly portfolio; ETF regions and sectors – Morningstar profiles. The equity part of each position (e.g. a mixed fund) is taken into account. Direct stocks have no sector data, so they are left out of the sector cut. The sum of positions may differ slightly from the table above.',
    na: 'No position data for this fund.'
  };
  function renderCt(f, c) {
    const el = document.getElementById('owCt'); if (!el) return;
    const P = posOf(f.c), T_ = CTT(), S2 = sTx(), lab = st.cut === 'reg' ? S2.r : S2.s, keys = st.cut === 'reg' ? REG : SEC, iv = st.cut === 'reg' ? (EB.region || {}) : (EB.sector || {});
    if (!P || !P.pos.length) { el.innerHTML = `<section class="card" style="margin-top:12px"><h3>${T_.h}</h3><p class="meta">${T_.na}</p></section>`; return; }
    const rows = st.cut === 'reg' ? c.reg : c.sec;
    if (!keys.includes(st.key)) st.key = rows.slice().sort((a, b) => Math.abs(b.d) - Math.abs(a.d))[0].k;
    const K = st.key, kl = lab[K] || K, b = (iv[K] || 0) / 100;
    const pos = P.pos.filter(p => st.cut === 'reg' || p.sec);
    const tot = pos.reduce((a, p) => a + p.v * p.e / 100, 0);
    const xs = p => ((st.cut === 'reg' ? p.reg : p.sec) || {})[K] || 0;
    const lst = pos.map(p => { const w = p.v * p.e / 100 / tot; return { p, w, x: xs(p), c: w * (xs(p) - b) * 100 }; }).sort((a, z) => Math.abs(z.c) - Math.abs(a.c));
    const dSum = lst.reduce((a, r) => a + r.c, 0);
    const mx = Math.max(0.1, ...lst.map(r => Math.abs(r.c)));
    // „Ką būtų, jei…“: kandidatai pirkti – šio ir kitų SEB II fondų pozicijos su akcijų profiliu
    const pool = new Map(); pos.forEach(p => pool.set(p.si, { ...p, own: true }));
    OW.funds.forEach(o => { if (o.c === f.c) return; const q = posOf(o.c); q && q.pos.forEach(p => { if (!pool.has(p.si) && (st.cut === 'reg' || p.sec)) pool.set(p.si, { ...p, own: false }); }); });
    const cand = [...pool.values()].filter(p => p.si != null && S[p.si].t === 'f');
    const up = rows.find(r => r.k === K).d < 0, dir = (a, z) => up ? xs(z) - xs(a) : xs(a) - xs(z);   // UW – didinti: pirkti daugiausia turinčias; OW – mažinti: atvirkščiai
    const buyTop = cand.slice().sort(dir).slice(0, 4), sellTop = pos.filter(p => S[p.si].t === 'f').sort((a, z) => -dir(a, z)).slice(0, 4);
    const opt = (arr, cur) => `<option value="">${T_.none}</option>` + arr.map(p => `<option value="${p.si}"${String(p.si) === String(cur) ? ' selected' : ''}>${h(p.n.slice(0, 70))} (${fx(xs(p) * 100)} %${p.own === false ? ', ' + T_.held : ''})</option>`).join('');
    const sellP = pos.find(p => String(p.si) === String(st.sell)), buyP = pool.get(+st.buy);
    const amt = Math.max(0, +st.amt || 0) * 1e6;
    const sAmt = sellP ? Math.min(amt, sellP.v) : 0, bAmt = buyP ? (sellP ? sAmt : amt) : 0;
    const allK = keys.map(k => {
      const dist = p => ((st.cut === 'reg' ? p.reg : p.sec) || {})[k] || 0;
      let eqv = 0, kv = 0; pos.forEach(p => { const ev = p.v * p.e / 100; eqv += ev; kv += ev * dist(p); });
      const now = kv / eqv * 100; let e2 = eqv, k2 = kv;
      if (sellP) { const ev = sAmt * sellP.e / 100; e2 -= ev; k2 -= ev * dist(sellP); }
      if (buyP) { const ev = bAmt * buyP.e / 100; e2 += ev; k2 += ev * dist(buyP); }
      return { k, now, aft: k2 / e2 * 100, i: iv[k] || 0 };
    });
    const sgn = v => (v > 0 ? '+' : '') + fx(v);
    el.innerHTML = `<section class="card" style="margin-top:12px"><h3>${T_.h}</h3>`
      + `<div class="bar pfbar">${seg('owcut', [['reg', T_.reg], ['sec', T_.sec]], st.cut)} ${field(T_.key, `<select id="owKey">${keys.map(k => `<option value="${k}"${k === K ? ' selected' : ''}>${h(lab[k] || k)} (${sgn(rows.find(r => r.k === k).d)})</option>`).join('')}</select>`)}</div>`
      + `<p class="meta">${T_.meta(kl, chip(stat(rows.find(r => r.k === K).d)))}</p>`
      + `<div class="scroll" style="max-height:420px"><table class="pft owt"><thead><tr><th>${T_.thP}</th><th class="num">${T_.thV}</th><th class="num">${T_.thW}</th><th class="num">${T_.thX(kl)}</th><th class="num">${T_.thB}</th><th class="num">${T_.thC}</th><th></th></tr></thead><tbody>`
      + lst.map(r => `<tr><td>${h(r.p.n)}</td><td class="num">${fx(r.p.v / 1e6, 2)}</td><td class="num">${fx(r.w * 100)}</td><td class="num">${fx(r.x * 100)}</td><td class="num">${fx(b * 100)}</td><td class="num">${sgn(r.c)}</td><td style="min-width:110px">${dBar(r.c, mx)}</td></tr>`).join('')
      + `</tbody><tfoot><tr><th>${T_.sum}</th><th></th><th class="num">100,0</th><th></th><th></th><th class="num">${sgn(dSum)}</th><th></th></tr></tfoot></table></div>`
      + `<h4 style="margin:16px 0 6px">${T_.wi}</h4>`
      + `<p class="meta">${T_.cand(kl, up)} ${buyTop.map(p => `<a href="#" data-owbuy="${p.si}">${h(p.n.slice(0, 40))} (${fx(xs(p) * 100)} %)</a>`).join(' · ')} — ${T_.cS}: ${sellTop.map(p => `<a href="#" data-owsell="${p.si}">${h(p.n.slice(0, 40))} (${fx(xs(p) * 100)} %)</a>`).join(' · ')}</p>`
      + `<div class="bar pfbar">${field(T_.sell, `<select id="owSell" style="max-width:340px">${opt(pos.filter(p => S[p.si].t === 'f'), st.sell)}</select>`)}${field(T_.buy, `<select id="owBuy" style="max-width:340px">${opt(cand, st.buy)}</select>`)}${field(T_.amt, `<input id="owAmt" type="number" min="0" step="0.5" value="${st.amt}" style="width:80px">`)}</div>`
      + `<div class="scroll"><table class="pft owt"><thead><tr><th></th><th class="num">${T_.now}, %</th><th class="num">${T_.after}, %</th><th class="num">${T_.idx}, %</th><th class="num">${T_.dNow}</th><th class="num">${T_.dAft}</th><th>${T_.after}</th></tr></thead><tbody>`
      + allK.map(r => `<tr${r.k === K ? ' class="sel"' : ''}><td>${h(lab[r.k] || r.k)}</td><td class="num">${fx(r.now)}</td><td class="num">${fx(r.aft)}</td><td class="num">${fx(r.i)}</td><td class="num">${sgn(r.now - r.i)}</td><td class="num">${sgn(r.aft - r.i)}</td><td>${chip(stat(r.aft - r.i))}</td></tr>`).join('')
      + `<tr><th>${T_.as}</th><td></td><td></td><td></td><th class="num">${fx(allK.reduce((a, r) => a + Math.abs(r.now - r.i), 0) / 2)} %</th><th class="num">${fx(allK.reduce((a, r) => a + Math.abs(r.aft - r.i), 0) / 2)} %</th><td></td></tr></tbody></table></div>`
      + tip(T_.note) + '</section>';
    const go = () => { save(); renderCt(f, c); };
    wireSegs(el, { owcut: v => { st.cut = v; st.key = null; go(); } });
    el.querySelector('#owKey').addEventListener('change', e => { st.key = e.target.value; go(); });
    el.querySelector('#owSell').addEventListener('change', e => { st.sell = e.target.value || null; go(); });
    el.querySelector('#owBuy').addEventListener('change', e => { st.buy = e.target.value || null; go(); });
    el.querySelector('#owAmt').addEventListener('change', e => { st.amt = +e.target.value || 0; go(); });
    el.querySelectorAll('[data-owbuy]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); st.buy = a.dataset.owbuy; go(); }));
    el.querySelectorAll('[data-owsell]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); st.sell = a.dataset.owsell; go(); }));
  }
  function trHtml(f) {
    const L = lang === 'lt', T_ = t(), S = sTx(), x = trades(f);
    const ml = L ? { eq: 'Akcijos (ETF)', bdd: 'Obligacijos – tiesioginės (nekeičiamos)', bde: 'Obligacijos – fondai / ETF', cash: 'Pinigai (paliekama kaip dabar)', alt: 'Alternatyvios ir kita (neparduodamos)' }
      : { eq: 'Equities (ETFs)', bdd: 'Bonds – direct (kept)', bde: 'Bonds – funds / ETFs', cash: 'Cash (kept as now)', alt: 'Alternatives and other (not sold)' };
    const head = L ? `Kaip priartėti prie indekso: ką pirkti ir parduoti` : `How to get closer to the benchmark: what to buy and sell`;
    const meta = L ? `${h(fName(f))} · grynieji aktyvai ${num(x.aum / 1e6, 1)} mln. € (${dmy(OW.q)}) · orientacinis skaičiavimas, ne pavedimas`
      : `${h(fName(f))} · net assets ${num(x.aum / 1e6, 1)} m € (${dmy(OW.q)}) · indicative calculation, not an order`;
    const rule = L ? `Taisyklės: alternatyvių investicijų ir kito turto (auksas, išvestinės) neparduodame; tiesiogiai turimų (daugiausia Baltijos) obligacijų nekeičiame kitomis; pinigų dalis lieka kaip dabar. Likusi dalis padalijama akcijoms ir obligacijoms strategijos proporcija (akcijų tikslas ${fx(x.eqT)} %, obligacijų ${fx(x.bdT)} %), o akcijos – regionais ir sektoriais pagal indeksą. Regionų sandoriai realūs (SEB perka regioninius ETF), sektorių – tik orientaciniai (sektoriaus be sektorinio ETF nenupirksi). Sumos skaičiuotos nuo ketvirčio pabaigos turto; tikriems sandoriams reikia dienos pozicijų. „–“ – sandoris mažesnis nei 0,1 % fondo turto.`
      : `Rules: alternatives and other assets (gold, derivatives) are not sold; directly held (mostly Baltic) bonds are not swapped; the cash share stays as now. The rest is split between equities and bonds in the strategy proportion (equity target ${fx(x.eqT)} %, bonds ${fx(x.bdT)} %), and equities by region and sector as in the index. Region trades are realistic (SEB buys regional ETFs), sector trades are only indicative. Amounts use quarter-end assets; real trades need daily positions. “–” – trade below 0.1 % of fund assets.`;
    return `<section class="card" style="margin-top:12px"><h3>${head}</h3><p class="meta">${meta}</p>`
      + `<div class="meta" style="margin-top:8px">${T_.mixH}</div>${tTable(x.mix, ml, x.aum, '%')}`
      + `<div class="owgrid" style="margin-top:4px"><div><div class="meta">${L ? 'Akcijos pagal regionus, % akcijų' : 'Equities by region, % of equities'}</div>${tTable(x.reg, S.r, x.aum, '%')}</div>`
      + `<div><div class="meta">${L ? 'Akcijos pagal sektorius, % akcijų (orientacinis)' : 'Equities by sector, % of equities (indicative)'}</div>${tTable(x.sec, S.s, x.aum, '%')}</div></div>`
      + tip(rule) + '</section>';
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
    const fk = [['tot_eur', L ? 'Grynieji aktyvai, €' : 'Net assets, €'], ['mix_eq', T_.m.eq], ['mix_bd', T_.m.bd], ['mix_cash', T_.m.cash], ['mix_alt', L ? 'Alternatyvios' : 'Alternatives'], ['mix_oth', L ? 'Kita (auksas, išvestinės)' : 'Other (gold, derivatives)'], ['bd_dur', T_.durF], ['bd_direct', T_.durD]]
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
    // Sandoriai: ką pirkti ir parduoti (tos pačios taisyklės kaip svetainėje, viskas – formulės)
    const tr = [[{ v: L ? 'Kaip priartėti prie indekso: sandoriai eurais (+ pirkti, − parduoti)' : 'Getting closer to the benchmark: trades in euros (+ buy, − sell)', s: 'title' }],
      [{ v: L ? 'Alternatyvios ir kita neparduodamos; tiesioginės (Baltijos) obligacijos lieka; pinigų dalis – kaip dabar; likutis – strategijos proporcija, akcijos – pagal indekso regionus/sektorius. Sektoriai – orientaciniai. „–“ – mažiau nei 0,1 % turto.'
        : 'Alternatives and other not sold; direct (Baltic) bonds kept; cash share as now; the rest in strategy proportion, equities by index regions/sectors. Sectors indicative. “–” – below 0.1 % of assets.', s: 'note' }]];
    const EURZ = '#,##0;[Red]-#,##0', A2 = v => ({ f: v, z: '0.00', s: 'calc' });
    F.forEach((f, i) => {
      const sr = saaRow[f.c], P = {};
      tr.push([]); tr.push([{ v: fName(f), s: 'b' }]);
      const par = (k, n, fm, z) => { tr.push(['', n, { f: fm, z: z || '0.00', s: 'calc' }]); P[k] = `$C$${tr.length}`; };
      par('aum', L ? 'Grynieji aktyvai, €' : 'Net assets, €', fc('tot_eur', i), EURZ);
      par('A', L ? 'Neliečiama: alternatyvios + kita, %' : 'Kept: alternatives + other, %', `N(${fc('mix_alt', i)})+N(${fc('mix_oth', i)})`);
      par('cash', L ? 'Pinigų tikslas (kaip dabar), %' : 'Cash target (as now), %', `N(${fc('mix_cash', i)})`);
      par('dist', L ? 'Paskirstoma dalis, %' : 'Distributable, %', `100-${P.A}-${P.cash}`);
      par('se', L ? 'Strategija: akcijos, %' : 'Strategy: equities, %', `Indeksas!$B$${sr}`);
      par('sb', L ? 'Strategija: obligacijos, %' : 'Strategy: bonds, %', `SUM(Indeksas!$C$${sr}:$F$${sr})`);
      par('dir', L ? 'Tiesioginės obligacijos (lieka), % turto' : 'Direct bonds (kept), % of assets', `N(${fc('mix_bd', i)})*N(${fc('bd_direct', i)})/100`);
      par('bdT', L ? 'Obligacijų tikslas, %' : 'Bond target, %', `MAX(${P.dist}*${P.sb}/(${P.se}+${P.sb}),${P.dir})`);
      par('eqT', L ? 'Akcijų tikslas, %' : 'Equity target, %', `${P.dist}-${P.bdT}`);
      tr.push(['', { v: L ? 'Eilutė' : 'Line', s: 'hdr' }, { v: L ? 'Dabar, %' : 'Now, %', s: 'hdr' }, { v: L ? 'Tikslas, %' : 'Target, %', s: 'hdr' }, { v: L ? 'Dabar, €' : 'Now, €', s: 'hdr' }, { v: L ? 'Tikslas, €' : 'Target, €', s: 'hdr' }, { v: L ? 'Sandoris, €' : 'Trade, €', s: 'hdr' }, { v: L ? 'Veiksmas' : 'Action', s: 'hdr' }]);
      const row = (n, a, b, eqBase) => { const r = tr.length + 1;
        tr.push(['', n, A2(a), A2(b), { f: eqBase ? `${P.aum}*N(${fc('mix_eq', i)})/100*C${r}/100` : `${P.aum}*C${r}/100`, z: EURZ, s: 'calc' }, { f: eqBase ? `${P.aum}*${P.eqT}/100*D${r}/100` : `${P.aum}*D${r}/100`, z: EURZ, s: 'calc' },
          { f: `F${r}-E${r}`, z: EURZ, s: 'res' }, { f: `IF(ABS(G${r})<${P.aum}*0.001,"–",IF(G${r}>0,"${L ? 'Pirkti' : 'Buy'}","${L ? 'Parduoti' : 'Sell'}"))`, s: 'calc' }]); };
      row(L ? 'Akcijos (ETF)' : 'Equities (ETFs)', `N(${fc('mix_eq', i)})`, P.eqT);
      row(L ? 'Obligacijos – tiesioginės (nekeičiamos)' : 'Bonds – direct (kept)', P.dir, P.dir);
      row(L ? 'Obligacijos – fondai / ETF' : 'Bonds – funds / ETFs', `N(${fc('mix_bd', i)})-${P.dir}`, `${P.bdT}-${P.dir}`);
      row(L ? 'Pinigai' : 'Cash', `N(${fc('mix_cash', i)})`, P.cash);
      row(L ? 'Alternatyvios ir kita (neparduodamos)' : 'Alternatives and other (not sold)', P.A, P.A);
      tr.push(['', { v: L ? 'Akcijos pagal regionus (% akcijų)' : 'Equities by region (% of equities)', s: 'note' }]);
      REG.forEach(k => row(S.r[k] || k, `N(${fc('reg_' + k, i)})`, ixAt['reg_' + k], true));
      tr.push(['', { v: L ? 'Akcijos pagal sektorius (% akcijų, orientacinis)' : 'Equities by sector (% of equities, indicative)', s: 'note' }]);
      SEC.forEach(k => row(S.s[k] || k, `N(${fc('sec_' + k, i)})`, ixAt['sec_' + k], true));
    });
    sm.push([]); sm.push([{ v: T_.note(OW.q, EB.as_of, fx(EB.cov, 0) + ' %'), s: 'note' }]);
    XL.sheet(wb, L ? 'Santrauka' : 'Summary', sm, { cols: [26, 16, 16, 16, 14, 14, 12], freeze: 3 });
    XL.sheet(wb, 'Sandoriai', tr, { cols: [4, 40, 12, 12, 16, 16, 16, 12], freeze: 2 });
    XL.sheet(wb, 'Pjūviai', band, { cols: [24, 16, 28, 12, 12, 14, 12, 10], freeze: 3 });
    XL.sheet(wb, 'Fondai', fs, { cols: [22, 40, ...F.map(() => 14)], freeze: 3 });
    XL.sheet(wb, 'Indeksas', ix, { cols: [24, 40, 12, 12, 12, 12, 24], freeze: 3 });
    XL.save(wb, `SEB_nukrypimai_nuo_indekso_${OW.q}.xlsx`);
  }
  window.renderOw = render;
  render();
})();
