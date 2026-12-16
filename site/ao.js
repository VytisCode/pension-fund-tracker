/* Portfeliai › „Allocation Overview“ (savininkas 2026-12-16, pagal kolegų pavyzdį „Summary slide“): stulpelis = SEB fondas,
   skaičius = fondas − lyginamasis indeksas, p. p. VISO fondo turto. 1 – turto klasės, 2 – akcijų regionai, 3 – perspėjimai.
   Duomenys – tie patys kaip „Nukrypimai nuo indekso“ (docs/data_ow.js, build_site.ow_payload): fondas – LB portfelis + Morningstar
   pro fondus (ketvirčio pabaiga), indeksas – SEB strategijos Solactive indeksų derinio svoriai, regionai – data/bench_mix.csv.
   Šiaurės šalių / Švedijos eilutės iš pavyzdžio nenaudojamos (savininkas 2026-12-16). „Real vs model“ – SEB vidinis modelis, nededamas. */
(function () {
  if (typeof OW === 'undefined' || !OW.funds || !OW.funds.length || !document.getElementById('aoBox')) return;
  const ORD2 = ['SBN-03/09', 'SBN-96/02', 'SBN-89/95', 'SBN-82/88', 'SBN-75/81', 'SBN-68/74', 'SBN-61/67', 'SBN-TIPF'], ORD3 = ['S018', 'S049', 'S017', 'S051'];
  const by = {}; OW.funds.concat(OW.f3 || []).forEach(f => { by[f.c] = f; });
  const G2 = ORD2.filter(c => by[c]), G3 = ORD3.filter(c => by[c]);
  const BONDS = { gov: 'SOLEUSOV', ig: 'SOLEUSRC', hy: 'SOLEUHYC', em: 'SOLEBLS' };
  const REG = ['us', 'canada', 'latam', 'uk', 'eurozone', 'europe_ex_euro', 'europe_em', 'africa_me', 'japan', 'australasia', 'asia_dev', 'asia_em'];
  const RG = [['US', ['us']], ['WE', ['uk', 'eurozone', 'europe_ex_euro']], ['Japan', ['japan']], ['EM', ['latam', 'europe_em', 'africa_me', 'asia_em']], ['Rest', ['canada', 'australasia', 'asia_dev']]];
  const AK = ['ra', 'eq', 'gov', 'ig', 'hy', 'em', 'cash', 'alt', 'oth'];
  const LIM = { alt: 30, near: 80, eq: 5 };   // 30 % – II pakopos alternatyvių riba; 80 % ribos ir 5 p. p. – mūsų perspėjimo slenksčiai
  const L = () => lang === 'lt';
  const TX = () => L() ? {
    title: 'Allocation Overview', lead: 'Visi SEB fondai vienoje lentelėje: kiekvienas stulpelis – fondas, skaičius – kiek procentinių punktų viso fondo turto turto klasėje ar regione yra daugiau (žalia) ar mažiau (raudona) nei lyginamajame indekse.',
    meta: (q, a) => `Fondų sudėtis – ketvirčio pabaiga ${q} (LB portfelis ir Morningstar duomenys pro investicinius fondus). Indeksas – SEB strategijos Solactive indeksų derinys (${OW.y} m. svoriai); akcijų indekso regionai – ${a}.`,
    h1: '1. Aktyvūs turto klasių svoriai', h2: '2. Aktyvūs akcijų regionų svoriai', h3: '4. Perspėjimai', h4: (a, b) => `3. Pokytis per ketvirtį: ${a} → ${b}`,
    n4: 'Kiek per ketvirtį pasikeitė aktyvus svoris (fondas − indeksas), p. p. viso turto: nukrypimas dabar − nukrypimas ankstesnio ketvirčio pabaigoje. Indekso svoriai – tuo metu galioję. Obligacijos rodomos tik iš viso (jų skaidymo pagal rūšį ankstesniam ketvirčiui neturime); regionuose indekso regionų dalys laikomos nepakitusiomis (ankstesnės indekso sudėties neturime), todėl regionų pokytis rodo fondo sprendimus ir indekso akcijų svorio pokytį.',
    bd: 'Obligacijos iš viso', tip4: (a, x, b, y, d) => `nukrypimas ${a}: ${x} p. p. → ${b}: ${y} p. p.; pokytis ${d} p. p.`,
    n2: 'Regiono dalis viso fondo turte: fondas (akcijų dalis × regiono dalis akcijose) − indeksas (akcijų svoris × regiono dalis akcijų indekse). Jei fonde iš viso mažiau akcijų nei indekse, dauguma regionų bus neigiami – tai ne regiono pasirinkimas, o mažesnė akcijų dalis.',
    p2: 'II pakopa', p3: 'III pakopa',
    rows: { ra: 'Akcijos + alternatyvios', eq: 'Akcijos', gov: 'Valstybių obligacijos', ig: 'Įmonių obligacijos (IG)', hy: 'Didelės rizikos obligacijos (HY)', em: 'Besivystančių rinkų obligacijos', cash: 'Pinigai', alt: 'Alternatyvios investicijos', oth: 'Kita / neklasifikuota' },
    regs: { US: 'JAV', WE: 'Vakarų Europa', Japan: 'Japonija', EM: 'Besivystančios rinkos', Rest: 'Kitos išsivysčiusios' },
    tip: (f, b, d) => `fondas ${f} % − indeksas ${b} % = ${d} p. p.`,
    howS: 'Kaip skaičiuojama', how: (n, f, b, d, rn, ef, rf, eb, rb, rd) => `<b>Turto klasė:</b> fondo dalis − indekso svoris. Pvz. ${n}, akcijos: ${f} − ${b} = ${d} p. p.<br><b>Regionas:</b> (fondo akcijos × regiono dalis fondo akcijose) − (indekso akcijos × regiono dalis akcijų indekse). Pvz. ${n}, ${rn}: ${ef} × ${rf} ÷ 100 − ${eb} × ${rb} ÷ 100 = ${rd} p. p.<br>Indekse alternatyvių investicijų ir pinigų nėra, todėl visa jų dalis fonde rodoma kaip teigiamas nukrypimas. „Kita / neklasifikuota“ – Morningstar nepriskirta jokiai klasei dalis.<br><b>Akcijos + alternatyvios</b> – rizikingas turtas, lyginamas su indekso akcijų svoriu (aktyviai valdomuose fonduose alternatyvios priskiriamos rizikingai daliai; tas pats apibrėžimas kaip naujienlaiškio „SEB strategijos patikroje“). Perspėjimas skaičiuojamas pagal šią eilutę.`,
    wF: 'Fondas', wW: 'Perspėjimas', wV: 'Reikšmė',
    wAlt: 'Alternatyvios investicijos artėja prie 30 % ribos (II pakopa)', wAltV: (a) => `${a} % iš 30 %`,
    wEq: 'Akcijos + alternatyvios nukrypo nuo indekso akcijų svorio 5 p. p. ar daugiau', wEqV: (f, b) => `fondas ${f} %, indeksas ${b} %`,
    wNone: 'Perspėjimų nėra.',
    wNote: (mx) => `30 % alternatyvių investicijų riba taikoma tik II pakopai; perspėjama nuo 80 % ribos (24 %). Didžiausia dalis dabar – ${mx} %. 5 p. p. slenkstis – dashboard pasirinkimas, ne SEB taisyklė. Valiutų rizikos (neapdraustos valiutų dalies) duomenų neturime.`,
    nmNote: '„Real vs model“ (fondas vs valdytojo modelinis portfelis) neparodomas: SEB modelinis portfelis yra vidinis ir viešai neskelbiamas.',
    xl: '⤓ Excel (formulės)', pdfTip: 'Atsidarys spausdinimo langas – pasirinkite „Išsaugoti kaip PDF“ (A4, gulsčias lapas)'
  } : {
    title: 'Allocation Overview', lead: 'All SEB funds in one table: each column is a fund, each number shows by how many percentage points of total fund assets the fund holds more (green) or less (red) of an asset class or region than its benchmark.',
    meta: (q, a) => `Fund composition – quarter end ${q} (Bank of Lithuania portfolio and Morningstar look-through). Benchmark – SEB strategy mix of Solactive indices (${OW.y} weights); equity index regions – ${a}.`,
    h1: '1. Active asset class weights', h2: '2. Active regional equity weights', h3: '4. Warnings', h4: (a, b) => `3. Change over the quarter: ${a} → ${b}`,
    n4: 'How much the active weight (fund − benchmark) changed over the quarter, pp of total assets: deviation now − deviation at the previous quarter end. Benchmark weights as valid at the time. Bonds are shown only in total (no split by type for the previous quarter); for regions the index regional shares are held constant (no earlier index composition), so the regional change reflects fund decisions and the change in the benchmark equity weight.',
    bd: 'Bonds in total', tip4: (a, x, b, y, d) => `deviation ${a}: ${x} pp → ${b}: ${y} pp; change ${d} pp`,
    n2: 'Region share of total fund assets: fund (equity share × region share of equities) − benchmark (equity weight × region share of the equity index). If the fund holds less equity than the benchmark overall, most regions are negative – this reflects the lower equity share, not a regional choice.',
    p2: 'Pillar II', p3: 'Pillar III',
    rows: { ra: 'Equities + alternatives', eq: 'Equities', gov: 'Government bonds', ig: 'Corporate bonds (IG)', hy: 'High yield bonds', em: 'Emerging market bonds', cash: 'Cash', alt: 'Alternatives', oth: 'Other / unclassified' },
    regs: { US: 'US', WE: 'Western Europe', Japan: 'Japan', EM: 'Emerging markets', Rest: 'Other developed' },
    tip: (f, b, d) => `fund ${f} % − benchmark ${b} % = ${d} pp`,
    howS: 'How it is calculated', how: (n, f, b, d, rn, ef, rf, eb, rb, rd) => `<b>Asset class:</b> fund share − benchmark weight. E.g. ${n}, equities: ${f} − ${b} = ${d} pp<br><b>Region:</b> (fund equities × region share of fund equities) − (benchmark equities × region share of the equity index). E.g. ${n}, ${rn}: ${ef} × ${rf} ÷ 100 − ${eb} × ${rb} ÷ 100 = ${rd} pp<br>The benchmark holds no alternatives and no cash, so their whole share in the fund shows as a positive deviation. “Other / unclassified” is the share Morningstar assigns to no class.<br><b>Equities + alternatives</b> – risky assets, compared with the benchmark equity weight (in actively managed funds alternatives count as risky assets; same definition as the newsletter “SEB strategy check”). The warning is based on this row.`,
    wF: 'Fund', wW: 'Warning', wV: 'Value',
    wAlt: 'Alternatives approaching the 30 % limit (pillar II)', wAltV: (a) => `${a} % of 30 %`,
    wEq: 'Equities + alternatives deviate from the benchmark equity weight by 5 pp or more', wEqV: (f, b) => `fund ${f} %, benchmark ${b} %`,
    wNone: 'No warnings.',
    wNote: (mx) => `The 30 % alternatives limit applies to pillar II only; a warning starts at 80 % of the limit (24 %). The largest share now is ${mx} %. The 5 pp threshold is a dashboard choice, not an SEB rule. We have no currency exposure (unhedged share) data.`,
    nmNote: '“Real vs model” (fund vs the manager’s model portfolio) is not shown: the SEB model portfolio is internal and not published.',
    xl: '⤓ Excel (formulas)', pdfTip: 'Opens the print dialog – choose “Save as PDF” (A4 landscape)'
  };
  const fx = (v, d = 1) => v == null || isNaN(v) ? '–' : num(v, d);
  const sg = v => { const r = +(+v).toFixed(1); return r === 0 ? num(0, 1) : (r > 0 ? '+' : '−') + num(Math.abs(r), 1); };
  const colName = c => { const f = by[c]; return c === 'S051' ? (L() ? 'Klimato ateitis' : 'Climate future') : c === 'SBN-TIPF' ? (L() ? 'Turto išsaug. (Payout)' : 'Asset preserv. (Payout)') : f.g.replace('-', '–'); };
  const fullName = c => { const f = by[c]; return c === 'S051' ? 'SEB index. Klimato ateitis' : f.pl === 'III' ? 'SEB pensija ' + f.g : c === 'SBN-TIPF' ? 'SEB turto išsaugojimo' : 'SEB ' + f.g.replace('-', '–'); };
  function vals(f) {
    const m = f.m, x = f.x || {}, s = f.saa, br = (OW.bench[f.e] || {}).region || {};
    const fa = { ra: (m.mix_eq || 0) + (m.mix_alt || 0), eq: m.mix_eq || 0, gov: x.bd_gov || 0, ig: x.bd_ig || 0, hy: x.bd_hy || 0, em: x.bd_em || 0, cash: m.mix_cash || 0, alt: m.mix_alt || 0, oth: m.mix_oth || 0 };
    const ba = { ra: s[f.e] || 0, eq: s[f.e] || 0, cash: 0, alt: 0, oth: 0 }; for (const k in BONDS) ba[k] = s[BONDS[k]] || 0;
    const reg = {}; RG.forEach(([n, ks]) => { const a = ks.reduce((p, k) => p + (f.reg[k] || 0), 0), b = ks.reduce((p, k) => p + (br[k] || 0), 0); reg[n] = { fs: a, bs: b, f: fa.eq * a / 100, b: ba.eq * b / 100 }; });
    return { fa, ba, reg };
  }
  const V = {}; G2.concat(G3).forEach(c => { V[c] = vals(by[c]); });
  /* pokytis per ketvirtį: aktyvus svoris dabar − aktyvus svoris ankstesnio ketvirčio pabaigoje (f.p iš build_site.ow_payload) */
  const BSUM = s => Object.values(BONDS).reduce((a, k) => a + (s[k] || 0), 0);
  function act(m, reg, saa, e, br) {
    const beq = saa[e] || 0, o = { ra: [(m.mix_eq || 0) + (m.mix_alt || 0), beq], eq: [m.mix_eq || 0, beq], bd: [m.mix_bd || 0, BSUM(saa)], cash: [m.mix_cash || 0, 0], alt: [m.mix_alt || 0, 0], oth: [m.mix_oth || 0, 0] };
    RG.forEach(([n, ks]) => { o[n] = [(m.mix_eq || 0) * ks.reduce((p, k) => p + (reg[k] || 0), 0) / 100, beq * ks.reduce((p, k) => p + (br[k] || 0), 0) / 100]; });
    for (const k in o) o[k] = o[k][0] - o[k][1];
    return o;
  }
  const P = {}; let PQ = null;
  G2.concat(G3).forEach(c => { const f = by[c]; if (!f.p) return; const br = (OW.bench[f.e] || {}).region || {}; PQ = f.p.q; P[c] = { a: act(f.p.m, f.p.reg, f.p.saa, f.e, br), b: act(f.m, f.reg, f.saa, f.e, br) }; });
  function table4(cap, codes, rows) {
    const T = TX();
    let h = `<table class="pft aot"><thead><tr><th class="l">${cap}</th>${codes.map(c => `<th title="${fullName(c)}">${colName(c)}</th>`).join('')}</tr></thead><tbody>`;
    rows.forEach(([k, lab]) => {
      h += `<tr${k === 'ra' ? ' class="b"' : ''}><td class="l">${lab}</td>` + codes.map(c => { const p = P[c]; if (!p) return '<td>–</td>'; const d = p.b[k] - p.a[k]; return `<td style="${bg(d)}" title="${T.tip4(PQ, sg(p.a[k]), OW.q, sg(p.b[k]), sg(d))}">${sg(d)}</td>`; }).join('') + '</tr>';
    });
    return h + '</tbody></table>';
  }
  const bg = d => { const a = Math.min(Math.abs(d) / 8, 1); return Math.abs(d) < 0.05 ? '' : `background:${d > 0 ? `rgba(46,140,80,${(0.1 + 0.5 * a).toFixed(2)})` : `rgba(200,70,50,${(0.1 + 0.5 * a).toFixed(2)})`}`; };
  function table(cap, codes, rows, get) {
    const T = TX();
    let h = `<table class="pft aot"><thead><tr><th class="l">${cap}</th>${codes.map(c => `<th title="${fullName(c)}">${colName(c)}</th>`).join('')}</tr></thead><tbody>`;
    rows.forEach(([k, lab]) => {
      h += `<tr${k === 'ra' ? ' class="b"' : ''}><td class="l">${lab}</td>` + codes.map(c => { const [f, b] = get(V[c], k), d = f - b; return `<td style="${bg(d)}" title="${T.tip(fx(f, 2), fx(b, 2), sg(d))}">${sg(d)}</td>`; }).join('') + '</tr>';
    });
    return h + '</tbody></table>';
  }
  const gA = (v, k) => [v.fa[k], v.ba[k]], gR = (v, k) => [v.reg[k].f, v.reg[k].b];
  function warns() {
    const T = TX(), out = [];
    G2.forEach(c => { const a = V[c].fa.alt; if (a >= LIM.alt * LIM.near / 100) out.push([fullName(c), T.wAlt, T.wAltV(fx(a))]); });
    G2.concat(G3).forEach(c => { const v = V[c]; if (Math.abs(v.fa.ra - v.ba.ra) >= LIM.eq) out.push([fullName(c), T.wEq, T.wEqV(fx(v.fa.ra), fx(v.ba.ra))]); });
    return out;
  }
  window.renderAo = function () {
    const T = TX(), box = document.getElementById('aoBox');
    document.getElementById('aoTitle').textContent = T.title; document.getElementById('aoLead').textContent = T.lead;
    const ra = (OW.bench.SESGGMN || {}).as_of || '–';
    const AR = AK.map(k => [k, T.rows[k]]), RR = RG.map(([n]) => [n, T.regs[n]]), R4 = [['ra', T.rows.ra], ['eq', T.rows.eq], ['bd', T.bd], ['cash', T.rows.cash], ['alt', T.rows.alt], ['oth', T.rows.oth], ...RR];
    const ex = G2.includes('SBN-82/88') ? 'SBN-82/88' : G2[0], v = V[ex], r = v.reg.US;
    const how = `<details class="owi aohow"><summary>▸ ${T.howS}</summary><p>${T.how(fullName(ex), fx(v.fa.eq), fx(v.ba.eq), sg(v.fa.eq - v.ba.eq), T.regs.US, fx(v.fa.eq), fx(r.fs), fx(v.ba.eq), fx(r.bs), sg(r.f - r.b))}</p></details>`;
    const w = warns(), mx = Math.max(...G2.map(c => V[c].fa.alt));
    box.innerHTML = `<p class="note">${T.meta(OW.q, ra)}</p>${how}
      <section class="card" data-src="pf"><h3>${T.h1}</h3><div class="aorow"><div class="scroll">${table(T.p2, G2, AR, gA)}</div><div class="scroll">${table(T.p3, G3, AR, gA)}</div></div></section>
      <section class="card" data-src="pf" style="margin-top:12px"><h3>${T.h2}</h3><p class="note">${T.n2}</p><div class="aorow"><div class="scroll">${table(T.p2, G2, RR, gR)}</div><div class="scroll">${table(T.p3, G3, RR, gR)}</div></div></section>
      ${PQ ? `<section class="card" data-src="pf" style="margin-top:12px"><h3>${T.h4(PQ, OW.q)}</h3><p class="note">${T.n4}</p><div class="aorow"><div class="scroll">${table4(T.p2, G2, R4)}</div><div class="scroll">${table4(T.p3, G3, R4)}</div></div></section>` : ''}
      <section class="card" data-src="pf" style="margin-top:12px"><h3>${T.h3}</h3>${w.length ? `<div class="scroll"><table class="pft aow"><thead><tr><th class="l">${T.wF}</th><th class="l">${T.wW}</th><th class="l">${T.wV}</th></tr></thead><tbody>${w.map(r => `<tr>${r.map(x => `<td class="l">${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : `<p>${T.wNone}</p>`}
        <p class="note">${T.wNote(fx(mx))}</p><p class="note">${T.nmNote}</p></section>
      <div class="tools"><button class="btn xls" type="button" id="aoXls">${T.xl}</button> <button class="btn" type="button" id="aoPdf" title="${T.pdfTip}">⤓ PDF</button></div>`;
    document.getElementById('aoXls').onclick = xl;
    document.getElementById('aoPdf').onclick = pdf;
  };
  /* PDF: naršyklės spausdinimas – baltas dizainas (kaip „Spausdinti › baltas“), A4 gulsčias, tik šis skirtukas; „Kaip skaičiuojama“ išskleidžiama */
  function pdfHtml() {
    const T = TX(), ra = (OW.bench.SESGGMN || {}).as_of || '–';
    const AR = AK.map(k => [k, T.rows[k]]), RR = RG.map(([n]) => [n, T.regs[n]]), R4 = [['ra', T.rows.ra], ['eq', T.rows.eq], ['bd', T.bd], ['cash', T.rows.cash], ['alt', T.rows.alt], ['oth', T.rows.oth], ...RR];
    const pair = (a, b) => `<div class="row"><div>${a}</div><div>${b}</div></div>`;
    const w = warns(), mx = Math.max(...G2.map(c => V[c].fa.alt));
    const wt = w.length ? `<table class="w"><thead><tr><th>${T.wF}</th><th>${T.wW}</th><th>${T.wV}</th></tr></thead><tbody>${w.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>` : `<p>${T.wNone}</p>`;
    const css = `@page { size: A4 landscape; margin: 9mm 10mm; } * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      body { font-family: "Segoe UI", Arial, sans-serif; color: #222; margin: 0; font-size: 8.5pt; }
      h1 { font-size: 15pt; margin: 0 0 2px; } h2 { font-size: 10.5pt; margin: 10px 0 4px; } .m { color: #555; font-size: 7.8pt; margin: 0 0 4px; line-height: 1.35; }
      .row { display: flex; gap: 12px; align-items: flex-start; } .row > div:first-child { flex: 0 0 auto; }
      table { border-collapse: collapse; } th { background: #3d5a4a; color: #fff; font-weight: 600; padding: 3px 4px; font-size: 7.6pt; text-align: center; }
      td { padding: 2px 4px; text-align: center; border-bottom: 1px solid #e3ded5; font-variant-numeric: tabular-nums; white-space: nowrap; }
      table.aot th { width: 56px; } table.aot th.l { width: auto; } td.l, th.l { text-align: left; } table.aot td.l { min-width: 0; }
      tr.b td { font-weight: 600; } .src { color: #777; font-size: 7pt; margin-top: 8px; } table.w td, table.w th { text-align: left; } .pb { break-before: page; } .blk { break-inside: avoid; }`;
    const body = `<h1>Allocation Overview – SEB</h1><p class="m">${T.meta(OW.q, ra)}<br>${T.lead}</p>
      <div class="blk"><h2>${T.h1}</h2>${pair(table(T.p2, G2, AR, gA), table(T.p3, G3, AR, gA))}</div>
      <div class="blk"><h2>${T.h2}</h2><p class="m">${T.n2}</p>${pair(table(T.p2, G2, RR, gR), table(T.p3, G3, RR, gR))}</div>
      ${PQ ? `<div class="blk pb"><h2>${T.h4(PQ, OW.q)}</h2><p class="m">${T.n4}</p>${pair(table4(T.p2, G2, R4), table4(T.p3, G3, R4))}</div>` : ''}
      <div class="blk"><h2>${T.h3}</h2>${wt}<p class="m">${T.wNote(fx(mx))}<br>${T.nmNote}</p></div><p class="src">${L() ? 'Šaltiniai: Lietuvos bankas (pensijų fondų portfeliai), Morningstar (sudėtis pro fondus), SEB strategijų aprašai (seb.lt), Solactive. Informacinė medžiaga, ne investavimo rekomendacija.' : 'Sources: Bank of Lithuania (pension fund portfolios), Morningstar (look-through), SEB strategy descriptions (seb.lt), Solactive. For information only, not investment advice.'} · ${new Date().toISOString().slice(0, 10)}</p>`;
    let html = `<!doctype html><html lang="${L() ? 'lt' : 'en'}"><head><meta charset="utf-8"><title>Allocation Overview SEB ${OW.q}</title><style>${css}</style></head><body>${body}</body></html>`;
    if (typeof tr3Tree === 'function' && typeof ulang !== 'undefined' && (ulang === 'lv' || ulang === 'et')) { const d = new DOMParser().parseFromString(html, 'text/html'); try { tr3Tree(d.body); html = '<!doctype html>' + d.documentElement.outerHTML; } catch (e) { /* */ } }
    return html;
  }
  window.aoPdfHtml = pdfHtml;
  /* PDF: atskiras A4 gulsčias dokumentas (tik lentelės, savas stilius) paslėptame rėmelyje → naršyklės „Išsaugoti kaip PDF“ */
  function pdf() {
    const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0';
    document.body.append(f); const d = f.contentDocument; d.open(); d.write(pdfHtml()); d.close();
    setTimeout(() => { f.contentWindow.focus(); f.contentWindow.print(); setTimeout(() => f.remove(), 60000); }, 300);
  }
  /* ---------- Excel įrodymų failas: mėlyni pradiniai duomenys, visos lentelės – formulės ---------- */
  function xl() {
    const T = TX(), Lt = L(), wb = XL.book(), inp = v => ({ v: +(+(v || 0)).toFixed(4), s: 'in' });
    const col = i => { let s = ''; i++; while (i) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = (i - m - 1) / 26; } return s; };
    const codes = G2.concat(G3);
    const AKI = AK.filter(k => k !== 'ra');   // „akcijos + alternatyvios“ – formulė, ne pradinis duomuo
    const cols = [...AKI.map(k => ['f_' + k, (Lt ? 'Fondas: ' : 'Fund: ') + T.rows[k] + ', %', f => vals(f).fa[k]]),
      ...AKI.map(k => ['b_' + k, (Lt ? 'Indeksas: ' : 'Benchmark: ') + T.rows[k] + (BONDS[k] ? ` (${BONDS[k]})` : k === 'eq' ? '' : '') + ', %', f => vals(f).ba[k]]),
      ...REG.map(k => ['r_' + k, (Lt ? 'Fondas: ' : 'Fund: ') + k + (Lt ? ', % akcijų' : ', % of equities'), f => f.reg[k]]),
      ...REG.map(k => ['br_' + k, (Lt ? 'Indeksas: ' : 'Benchmark: ') + k + (Lt ? ', % akcijų indekso' : ', % of equity index'), f => ((OW.bench[f.e] || {}).region || {})[k]]),
      ['f_bd', (Lt ? 'Fondas: ' : 'Fund: ') + T.bd + ', %', f => f.m.mix_bd], ['b_bd', (Lt ? 'Indeksas: ' : 'Benchmark: ') + T.bd + ', %', f => BSUM(f.saa)]];
    if (PQ) cols.push(...[['eq', 'mix_eq'], ['bd', 'mix_bd'], ['cash', 'mix_cash'], ['alt', 'mix_alt'], ['oth', 'mix_oth']].map(([k, mk]) => ['p_' + k, `${PQ} – ${(Lt ? 'fondas: ' : 'fund: ') + (k === 'bd' ? T.bd : T.rows[k])}, %`, f => f.p ? f.p.m[mk] : null]),
      ['pb_eq', `${PQ} – ${(Lt ? 'indeksas: ' : 'benchmark: ') + T.rows.eq}, %`, f => f.p ? f.p.saa[f.e] : null], ['pb_bd', `${PQ} – ${(Lt ? 'indeksas: ' : 'benchmark: ') + T.bd}, %`, f => f.p ? BSUM(f.p.saa) : null],
      ...REG.map(k => ['pr_' + k, `${PQ} – ${(Lt ? 'fondas: ' : 'fund: ') + k}${Lt ? ', % akcijų' : ', % of equities'}`, f => f.p ? f.p.reg[k] : null]));
    const C = {}; cols.forEach((c, i) => { C[c[0]] = col(i + 2); });
    const d = [[{ v: Lt ? 'Pradiniai duomenys (mėlyni)' : 'Inputs (blue)', s: 'title' }],
      [{ v: T.meta(OW.q, (OW.bench.SESGGMN || {}).as_of || '–') + (Lt ? ' Šaltiniai: LB pensijų fondų portfeliai, Morningstar, SEB strategijų aprašai (seb.lt), Solactive.' : ' Sources: Bank of Lithuania pension fund portfolios, Morningstar, SEB strategy descriptions (seb.lt), Solactive.'), s: 'note' }],
      [{ v: T.wF, s: 'hdr' }, { v: Lt ? 'Akcijų indeksas' : 'Equity index', s: 'hdr' }, ...cols.map(c => ({ v: c[1], s: 'hdr' }))]];
    codes.forEach(c => d.push([fullName(c), by[c].e, ...cols.map(k => inp(k[2](by[c])))]));
    const SH = Lt ? 'Duomenys' : 'Inputs', ref = (k, i) => `${SH}!$${C[k]}$${4 + i}`;
    const grid = (title, note, rows, fF, fB) => {
      const s = [[{ v: title, s: 'title' }], [{ v: note, s: 'note' }]];
      [[T.p2, G2], [T.p3, G3]].forEach(([cap, cs]) => {
        s.push([{ v: cap, s: 'hdr' }, ...cs.map(c => ({ v: fullName(c), s: 'hdr' }))]);
        rows.forEach(([k, lab]) => s.push([lab, ...cs.map(c => { const i = codes.indexOf(c); return { f: `${fF(k, i)}-(${fB(k, i)})`, z: '+0.0;-0.0;0.0', s: 'res' }; })]));
        s.push([]);
      });
      return s;
    };
    const DIV = ['E8907A', 'FFFFFF', '7FC59A'];
    const s1 = grid(T.h1, Lt ? 'Fondas − indeksas, p. p. viso fondo turto. Formulės – iš lapo „Duomenys“.' : 'Fund − benchmark, pp of total fund assets. Formulas from sheet “Inputs”.', AK.map(k => [k, T.rows[k]]), (k, i) => k === 'ra' ? `(${ref('f_eq', i)}+${ref('f_alt', i)})` : ref('f_' + k, i), (k, i) => ref('b_' + (k === 'ra' ? 'eq' : k), i));
    const s2 = grid(T.h2, T.n2, RG.map(([n]) => [n, T.regs[n]]),
      (n, i) => `${ref('f_eq', i)}*(${RG.find(r => r[0] === n)[1].map(k => ref('r_' + k, i)).join('+')})/100`,
      (n, i) => `${ref('b_eq', i)}*(${RG.find(r => r[0] === n)[1].map(k => ref('br_' + k, i)).join('+')})/100`);
    // Pokytis per ketvirtį: (fondas − indeksas dabar) − (fondas − indeksas ankstesnio ketvirčio pabaigoje)
    const s4 = [[{ v: PQ ? T.h4(PQ, OW.q) : '', s: 'title' }], [{ v: T.n4, s: 'note' }]];
    if (PQ) [[T.p2, G2], [T.p3, G3]].forEach(([cap, cs]) => {
      s4.push([{ v: cap, s: 'hdr' }, ...cs.map(c => ({ v: fullName(c), s: 'hdr' }))]);
      s4.push([T.rows.ra, ...cs.map(c => { const i = codes.indexOf(c); if (!by[c].p) return { v: '–' };
        return { f: `(${ref('f_eq', i)}+${ref('f_alt', i)}-${ref('b_eq', i)})-(${ref('p_eq', i)}+${ref('p_alt', i)}-${ref('pb_eq', i)})`, z: '+0.0;-0.0;0.0', s: 'res' }; })]);
      [['eq', T.rows.eq], ['bd', T.bd], ['cash', T.rows.cash], ['alt', T.rows.alt], ['oth', T.rows.oth]].forEach(([k, lab]) => s4.push([lab, ...cs.map(c => { const i = codes.indexOf(c);
        if (!by[c].p) return { v: '–' }; const nb = k === 'eq' || k === 'bd' ? ref('b_' + k, i) : '0', pb = k === 'eq' || k === 'bd' ? ref('pb_' + k, i) : '0';
        return { f: `(${ref('f_' + k, i)}-${nb})-(${ref('p_' + k, i)}-${pb})`, z: '+0.0;-0.0;0.0', s: 'res' }; })]));
      RG.forEach(([n, ks]) => s4.push([T.regs[n], ...cs.map(c => { const i = codes.indexOf(c); if (!by[c].p) return { v: '–' };
        const sm = p => ks.map(k => ref(p + k, i)).join('+');
        return { f: `(${ref('f_eq', i)}*(${sm('r_')})/100-${ref('b_eq', i)}*(${sm('br_')})/100)-(${ref('p_eq', i)}*(${sm('pr_')})/100-${ref('pb_eq', i)}*(${sm('br_')})/100)`, z: '+0.0;-0.0;0.0', s: 'res' }; })]));
      s4.push([]);
    });
    // Perspėjimai: slenksčiai – mėlyni, keičiami
    const s3 = [[{ v: T.h3, s: 'title' }], [{ v: Lt ? 'Alternatyvių riba, %' : 'Alternatives limit, %', s: 'b' }, inp(LIM.alt)], [{ v: Lt ? 'Perspėti nuo, % ribos' : 'Warn from, % of limit', s: 'b' }, inp(LIM.near)], [{ v: Lt ? 'Rizikingo turto (akcijos + alternatyvios) nukrypimo slenkstis, p. p.' : 'Risky assets (equities + alternatives) deviation threshold, pp', s: 'b' }, inp(LIM.eq)], [],
      [{ v: T.wF, s: 'hdr' }, { v: Lt ? 'Alternatyvios, %' : 'Alternatives, %', s: 'hdr' }, { v: Lt ? 'Ribos išnaudota, %' : 'Limit used, %', s: 'hdr' }, { v: Lt ? 'Perspėjimas (alternatyvios)' : 'Warning (alternatives)', s: 'hdr' }, { v: Lt ? 'Akcijos + alternatyvios − indekso akcijos, p. p.' : 'Equities + alternatives − benchmark equities, pp', s: 'hdr' }, { v: Lt ? 'Perspėjimas (rizikingas turtas)' : 'Warning (risky assets)', s: 'hdr' }]];
    codes.forEach((c, i) => { const n = s3.length + 1, ii = by[c].pl !== 'III';
      s3.push([fullName(c), { f: ref('f_alt', i), z: '0.0', s: 'calc' }, ii ? { f: `B${n}/$B$2*100`, z: '0.0', s: 'calc' } : { v: '–' }, ii ? { f: `IF(C${n}>=$B$3,"${T.wAlt}","")`, s: 'res' } : { v: Lt ? 'riba netaikoma (III pakopa)' : 'limit not applicable (pillar III)' },
        { f: `${ref('f_eq', i)}+${ref('f_alt', i)}-${ref('b_eq', i)}`, z: '+0.0;-0.0;0.0', s: 'calc' }, { f: `IF(ABS(E${n})>=$B$4,"${T.wEq}","")`, s: 'res' }]); });
    XL.sheet(wb, Lt ? 'Turto klasės' : 'Asset classes', s1, { cols: [34, ...G2.map(() => 16)], cf: [{ ref: `B4:I${s1.length}`, scale: DIV, mid: 0 }] });
    XL.sheet(wb, Lt ? 'Regionai' : 'Regions', s2, { cols: [34, ...G2.map(() => 16)], cf: [{ ref: `B4:I${s2.length}`, scale: DIV, mid: 0 }] });
    if (PQ) XL.sheet(wb, Lt ? 'Pokytis per ketvirtį' : 'Quarter change', s4, { cols: [34, ...G2.map(() => 16)], cf: [{ ref: `B4:I${s4.length}`, scale: DIV, mid: 0 }] });
    XL.sheet(wb, Lt ? 'Perspėjimai' : 'Warnings', s3, { cols: [30, 16, 16, 52, 18, 52] });
    XL.sheet(wb, SH, d, { cols: [30, 12, ...cols.map(() => 14)], freeze: { r: 3, c: 1 } });
    XL.save(wb, `SEB_allocation_overview_${OW.q}.xlsx`);
  }
  renderAo();
})();
