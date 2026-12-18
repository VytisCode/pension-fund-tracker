/* Portfeliai › „Nukrypimai nuo indekso“ – nauja santrauka (savininkas 2026-12-07): viena lentelė visiems fondams,
   UW / N / OW lentelės (turto klasės, regionai, sektoriai), rizikos spidometras, paprastas optimizatorius.
   Duomenys – docs/data_ow.js (build_site.py ow_payload): fondas – data/lookthrough.csv (Morningstar, ketvirčio pabaiga),
   obligacijų klasės ir akcijų lygmens rodiklis – data/ow_extra.csv (tools/ow_extra.py), grąžos ir optimizatorius – owopt.py.
   Indeksas – SEB strategijos neutralūs svoriai (II) / 100 % SCTBGMN (Klimato ateitis) + indeksų suminės dalys (data/bench_mix.csv). */
(function () {
  if (typeof OW === 'undefined' || !OW.funds || !OW.funds.length) return;
  const FA = OW.funds.concat(OW.f3 || []), pl = f => f.pl || 'II';   // II ir III pakopa – jungiklis (savininkas 2026-12-07)
  let F = FA;
  const BONDS = { gov: 'SOLEUSOV', ig: 'SOLEUSRC', hy: 'SOLEUHYC', em: 'SOLEBLS' };
  const REG = ['us', 'canada', 'latam', 'uk', 'eurozone', 'europe_ex_euro', 'europe_em', 'africa_me', 'japan', 'australasia', 'asia_dev', 'asia_em'];
  const RG = [['EM', ['latam', 'europe_em', 'africa_me', 'asia_em']], ['US', ['us']], ['WE', ['uk', 'eurozone', 'europe_ex_euro']], ['Japan', ['japan']], ['Rest', ['canada', 'australasia', 'asia_dev']]];
  const SG = [['Communication Services', 'communication'], ['Consumer Discretionary', 'consumer_cyclical'], ['Consumer Staples', 'consumer_defensive'], ['Finance', 'financial'],
    ['Health Care', 'healthcare'], ['Industrials', 'industrials'], ['Information Technology', 'technology'], ['Materials', 'basic_materials'], ['Utilities', 'utilities'], ['Energy', 'energy'], ['Real Estate', 'real_estate']];
  const AC = [['eq', 'Equities'], ['gov', 'Government bonds'], ['ig', 'Investment grade'], ['hy', 'High yield'], ['em', 'EM Debt'], ['cash', 'Cash'], ['alt', 'Alternatives']];
  const st = { f: 'SBN-82/88', band: 1, ss: 0, pl: 'II', v3: true };
  try { Object.assign(st, JSON.parse(localStorage.getItem('ow2') || '{}')); } catch (e) { /* */ }
  const setF = () => { F = FA.filter(f => pl(f) === st.pl); if (!F.length) { st.pl = 'II'; F = FA.filter(f => pl(f) === 'II'); } if (!F.some(f => f.c === st.f)) st.f = F[0].c; };
  st.v3 = true;   // senasis vaizdas pašalintas (savininkas 2026-12-07)
  setF();
  const save = () => { try { localStorage.setItem('ow2', JSON.stringify(st)); } catch (e) { /* */ } };
  const h = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fx = (v, d = 1) => v == null || isNaN(v) ? '–' : num(v, d);
  const sg = (v, d = 1) => { if (v == null || isNaN(v)) return '–'; const r = +v.toFixed(d); return (r > 0 ? '+' : r < 0 ? '−' : '') + num(Math.abs(r), d); };
  const dmy = d => d ? d.split('-').reverse().join('.') : '–';
  const L = () => lang === 'lt';
  const fName = f => f.c === 'S051' ? 'SEB index. Klimato ateitis' : f.pl === 'III' ? 'SEB pensija ' + f.g : f.c === 'SBN-TIPF' ? (L() ? 'SEB turto išsaugojimo' : 'SEB asset preservation') : 'SEB ' + f.g.replace('-', '–');
  const BX = f => OW.bench[f.e] || {};
  /* ---------- Šaltiniai ir tikros datos (savininkas 2026-12-18: „nepasitikim duomenim, nes nesuprantam, kur ir kaip jie atkeliavo“) ----------
     Rodoma viršuje (atvira) ir įrašoma į kiekvieną Excel (data-xlsrc). Datos – iš duomenų, ne šiandienos. */
  const IXN = { SESGGMN: 'Solactive ISS ESG Screened Global Markets Index NTR', SCTBGMN: 'Solactive ISS ESG Global Markets Climate Transition Benchmark Index NTR',
    SOLEUSOV: 'Solactive Eurozone Government Bond Index TR', SOLEUSRC: 'Solactive ISS ESG Screened Euro IG Corporate Bond TR Index',
    SOLEUHYC: 'Solactive Euro HY Corporate Index', SOLEBLS: 'Solactive EM Local Currency Government Bond Select NTR Index' };
  const addD = (d, n) => { const x = new Date(d + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
  const dGap = (a, b) => Math.round((new Date(a + 'T00:00:00Z') - new Date(b + 'T00:00:00Z')) / 864e5);
  function srcInfo(f, rd) {
    const Lt = L(), o = f.o || {}, q = OW.q, eq = BX(f).as_of;
    const msd = arr => { const a = (arr || []).filter(x => x[0] && x[0] !== '?'); if (!a.length) return '–';
      const ds = a.map(x => x[0]).sort(), top = a.slice().sort((x, y) => y[1] - x[1])[0], tot = a.reduce((p, x) => p + x[1], 0);
      return ds[0] === ds[ds.length - 1] ? dmy(ds[0]) : `${dmy(ds[0])}–${dmy(ds[ds.length - 1])} (${Lt ? 'daugiausia' : 'mostly'} ${dmy(top[0])}, ${fx(100 * top[1] / tot, 0)} % ${Lt ? 'ETF dalies' : 'of the ETF part'})`; };
    const ix = Object.entries(f.saa).filter(e => e[1]).sort((x, y) => y[1] - x[1]);
    const bt = ix.map(e => e[0]).filter(t => Object.values(BONDS).includes(t)), bd = [...new Set(bt.map(t => (OW.bench[t] || {}).as_of).filter(Boolean))].sort();
    const ixTxt = ix.map(([t, w]) => `${IXN[t] || t} (${t}) ${fx(w, 0)} %`).join(Lt ? '; ' : '; ');
    const L1 = Lt ? [
      ['Fondo pozicijos', `Lietuvos banko ketvirčio portfelių ataskaita – kokius ETF, obligacijas ir akcijas fondas turi ir kiek. Padėtis ${dmy(q)}.`],
      ['Kas yra ETF viduje', `Morningstar. Turto klasės, regionai, sektoriai ir trukmė – Morningstar portfelio statistika, data ${msd(o.ad)}. Didžiausios akcijos ir obligacijų emitentai – tik 100 didžiausių kiekvieno ETF pozicijų (ne visas ETF portfelis), pozicijų data ${msd(o.hd)}.`],
      ['Lyginamasis indeksas', `Solactive indeksų derinys pagal SEB strategiją: ${ixTxt}. Indeksų sudėtis – visa (100 % pozicijų), surinkta iš Solactive svetainės.`
        + (eq ? ` Akcijų indekso ${f.e} sudėtis surinkta ${dmy(addD(eq, 20))}; Solactive rodo 20 dienų senesnę sudėtį, todėl tai ${dmy(eq)} padėtis.` : '')
        + (bd.length ? ` Obligacijų indeksų sudėtis surinkta ${bd.map(dmy).join(', ')} – tos dienos padėtis.` : '')],
      ['Grąžos', `Fondo vieneto vertės ir SEB kasdien skelbiama lyginamojo indekso vertė, iki ${dmy(rd.d)}.`]]
      : [
      ['Fund holdings', `Bank of Lithuania quarterly portfolio report – which ETFs, bonds and stocks the fund holds and how much. As of ${dmy(q)}.`],
      ['Inside the ETFs', `Morningstar. Asset classes, regions, sectors and duration – Morningstar portfolio statistics, dated ${msd(o.ad)}. Largest stocks and bond issuers – only the top 100 holdings of each ETF (not the full ETF portfolio), holdings dated ${msd(o.hd)}.`],
      ['Benchmark', `Combination of Solactive indices per SEB strategy: ${ixTxt}. Full constituents (100 % of positions), collected from the Solactive website.`
        + (eq ? ` Equity index ${f.e} collected ${dmy(addD(eq, 20))}; Solactive shows constituents 20 days old, so this is the ${dmy(eq)} state.` : '')
        + (bd.length ? ` Bond index constituents collected ${bd.map(dmy).join(', ')} – state of that day.` : '')],
      ['Returns', `Fund unit values and the benchmark value SEB publishes daily, up to ${dmy(rd.d)}.`]];
    const gaps = [eq, ...bd].filter(Boolean).map(d => dGap(d, q)), mx = gaps.length ? Math.max(...gaps) : 0;
    const warn = !mx ? '' : Lt
      ? `Fondas ir indeksas lyginami ne tą pačią dieną: fondo pozicijos ${dmy(q)}, indekso sudėtis ${[eq, ...bd].filter(Boolean).map(dmy).join(' / ')} (iki ${mx} d. vėliau). Dalis skirtumų gali atsirasti dėl kainų pokyčių ir indekso perbalansavimo per tą laiką, ne dėl fondo sprendimų. Tai ne šiandienos vaizdas. Indekso sudėtį renkame kas savaitę nuo 2026 m. gruodžio; nuo IV ketvirčio (31.12.2026) bus imama ketvirčio pabaigai artimiausia sudėtis.`
      : `Fund and benchmark are not compared on the same day: fund holdings ${dmy(q)}, index constituents ${[eq, ...bd].filter(Boolean).map(dmy).join(' / ')} (up to ${mx} days later). Part of the gaps may come from price moves and index rebalancing in between, not from fund decisions. This is not today's picture. Constituents are collected weekly since December 2026; from Q4 (31.12.2026) the snapshot nearest the quarter end will be used.`;
    const html = `<div class="ow3src"><h4>${Lt ? 'Iš kur šie duomenys ir kokiai dienai?' : 'Where does this data come from, and for which day?'}</h4><dl>${L1.map(([k, v]) => `<dt>${k}</dt><dd>${h(v)}</dd>`).join('')}</dl>`
      + (warn ? `<p class="ow3warn"><b>${Lt ? 'Svarbu.' : 'Important.'}</b> ${h(warn)}</p>` : '') + '</div>';
    const lines = [`${fName(f)}`, ...L1.map(([k, v]) => `${k}: ${v}`), ...(warn ? [(Lt ? 'Svarbu: ' : 'Important: ') + warn] : [])];
    return { html, lines, rows: L1, warn };
  }

  /* ---------- skaičiavimai (tie patys – Excel formulėse) ---------- */
  function vals(f) {
    const m = f.m, x = f.x || {}, s = f.saa;
    const fa = { eq: m.mix_eq || 0, gov: x.bd_gov || 0, ig: x.bd_ig || 0, hy: x.bd_hy || 0, em: x.bd_em || 0, cash: m.mix_cash || 0, alt: (m.mix_alt || 0) + (m.mix_oth || 0) };
    const ba = { eq: s[f.e] || 0, cash: 0, alt: 0 }; for (const k in BONDS) ba[k] = s[BONDS[k]] || 0;
    const bx = BX(f), br = bx.region || {}, bs = bx.sector || {};
    // bendras (struktūrinis) active share: akcijos × 5 regionų grupės (kaip lentelėje) + obligacijų klasės + pinigai + alternatyvios
    let as = 0; RG.forEach(([n, ks]) => { const a = ks.reduce((p, k) => p + (f.reg[k] || 0), 0), b = ks.reduce((p, k) => p + (br[k] || 0), 0); as += Math.abs(fa.eq * a / 100 - ba.eq * b / 100); });
    ['gov', 'ig', 'hy', 'em', 'cash', 'alt'].forEach(k => { as += Math.abs(fa[k] - ba[k]); }); as /= 2;
    const risk = Math.round(((m.mix_eq || 0) + (m.mix_alt || 0) - ba.eq) * 10) / 10;   // kaip naujienlaiškio „SEB strategijos patikra“ (savininkas 2026-12-07)
    const bw = Object.values(BONDS).reduce((a, k) => a + (s[k] || 0), 0);
    let bdur = null; if (bw) { bdur = 0; for (const k of Object.values(BONDS)) { const d = OW.bench[k] && OW.bench[k].bond && OW.bench[k].bond.mod_dur; if (d == null) { bdur = null; break; } bdur += (s[k] || 0) * d / bw; } }
    const dd = m.bd_dur != null && bdur != null && (m.mix_bd || 0) >= 5 ? m.bd_dur - bdur : null;
    const reg = RG.map(([n, ks]) => { const a = ks.reduce((p, k) => p + (f.reg[k] || 0), 0), b = ks.reduce((p, k) => p + (br[k] || 0), 0); return { n, f: a, b, d: a - b }; });
    const sec = SG.map(([n, k]) => ({ n, f: f.sec[k] || 0, b: bs[k] || 0, d: (f.sec[k] || 0) - (bs[k] || 0) }));
    const ac = AC.map(([k, n]) => ({ k, n, f: fa[k], b: ba[k], d: fa[k] - ba[k] }));
    const r = f.r || {};
    return { fa, ba, as, risk, dd, bdur, reg, sec, ac, ytd: r.ytd_f != null ? r.ytd_f - r.ytd_b : null, y1: r.y1_f != null ? r.y1_f - r.y1_b : null, te: r.te };
  }
  const stat = d => Math.abs(d) < st.band ? 'N' : d > 0 ? 'OW' : 'UW';
  const chip = (s, txt) => `<span class="ixc owc-${s}">${txt || (s === 'N' ? 'N' : s)}</span>`;

  /* ---------- tekstai ---------- */
  const TX = () => L() ? {
    lead: 'Kuo SEB fondai skiriasi nuo savo lyginamojo indekso: viena lentelė visiems fondams, tada turto klasės, regionai ir sektoriai (UW – mažiau nei indekse, N – tiek pat, OW – daugiau), rizikos spidometras ir ką pirkti / parduoti iš turimų, kad fondas priartėtų prie indekso.',
    band: 'Neutrali riba (N)', pp: 'p. p.', xl: '⤓ Excel (formulės)',
    allH: 'Visi fondai vienoje lentelėje', allM: (q, a, d) => `Struktūra – ketvirčio pabaiga ${q} (indekso sudėtis ${a}); grąžos – iki ${d}. Spauskite eilutę – žemiau bus to fondo lentelės.`,
    thF: 'Fondas', thAS: 'Active share, %', thY: 'Grąža − indeksas, YTD, p. p.', th1: 'Grąža − indeksas, 12 mėn., p. p.', thTE: 'Sekimo paklaida, %', thEq: 'Akcijos: fondas / indeksas, %',
    thR: 'Rizika vs indeksas, p. p.', thD: 'Trukmė − indekso, m.', thSt: 'Akcijų lygmeniu*, %',
    allTip: 'Active share – kiek procentų fondo turto reikėtų perstumti, kad jo struktūra sutaptų su indeksu: ½ · Σ |fondas − indeksas| per akcijas 5 regionuose (EM, US, WE, Japan, Rest), valstybių, IG, HY ir besivystančių šalių obligacijas, pinigus ir alternatyvias investicijas. Grąža − indeksas – fondo grąža (po mokesčių) minus indekso grąža (be mokesčių), todėl net idealiai indeksą sekančio fondo skirtumas būna neigiamas maždaug tiek, kiek mokesčiai; YTD bazė – paskutinė praėjusių metų diena. Sekimo paklaida – 36 pilnų mėnesių skirtumų standartinis nuokrypis × √12. Rizika vs indeksas = (akcijos + HY + besivystančių šalių obligacijos + alternatyvios) fonde − indekse. *Akcijų lygmeniu – fondo ir indekso bendrovių skirtumas tik didžiausiose pozicijose (kurios kartu sudaro pusę indekso ir pusę fondo akcijų): ½ · Σ |fondo − indekso svoris|, % akcijų dalies; tai apatinė riba – smulkesnės akcijos skirtumą tik didina. Fondas – 100 didžiausių kiekvieno ETF pozicijų (Morningstar). Bendrovių sąrašas su indekso svoriais (pvz. NVIDIA) – tik vidiniame faile, nes indekso sudėties skelbti negalima.',
    acH: 'Asset Allocation – turto klasės', acM: f => `${f} · % fondo turto · indeksas – SEB strategijos neutralūs svoriai`,
    thFund: 'Fondas, %', thIdx: 'Indeksas, %', thDf: 'Skirtumas, p. p.', lgB: 'indeksas', lgF: 'fondas', dtM: 'pasirinktas fondas (keiskite paspaudę eilutę lentelėje apačioje ar viršuje) · % akcijų dalies', cm0: 'Langelyje: skirtumas', cm1: 'Langelyje: fondas / indeksas',
    cpT: 'Spauskite – pamatysite, kas sudaro šią eilutę', cpSum: 'Pozicijų suma (gali šiek tiek skirtis nuo eilutės – žr. „Ką žinoti“)',
    acTip: 'Spauskite eilutę (▸) – pamatysite, kurios pozicijos ją sudaro: ETF ir fondai – jų vertė fonde × atitinkamos turto klasės dalis jame (Morningstar), * – tiesiogiai turimos obligacijos ar akcijos (LB portfelis). Eilutės skaičius – iš Morningstar „pro fondus“ sudėties, todėl pozicijų suma gali skirtis keliomis dešimtosiomis. Obligacijos suskirstytos kaip indekse: tiesioginės – pagal emitentą (vyriausybės ir valstybės agentūros – Government bonds; įmonės – Investment grade, nes Baltijos įmonių obligacijos dažniausiai be reitingo – tai prielaida), obligacijų fondai – pagal pavadinimą (Emerging – EM Debt, Government – Government bonds, High Yield ir Hybrid – High yield, kiti – Investment grade). Alternatyvių investicijų ir pinigų indekse nėra, todėl jos visada OW.',
    gH: 'Kokioje stadijoje fondas', gM: 'Rizikos pozicija pagal dabartines pozicijas, palyginti su indeksu',
    gZ: ['Gynybinė', 'Neutrali', 'Agresyvi'], gTxt: (v, z, f) => `Rizikingo turto (akcijos ir alternatyvios) fonde ${sg(v)} p. p. ${v >= 0 ? 'daugiau' : 'mažiau'} nei neutrali akcijų dalis indekse – fondas laikosi <b>${z.toLowerCase()}</b> pozicijos.`,
    gDur: (d, fd, bd) => d == null ? '' : ` Obligacijų trukmė ${fx(fd, 1)} m. (indekso ${fx(bd, 1)} m.) – ${d < -0.25 ? 'trumpesnė: mažiau jautru palūkanų pokyčiams' : d > 0.25 ? 'ilgesnė: jautriau palūkanų pokyčiams' : 'panaši'}.`,
    gTip: 'Skaičiuojama taip pat kaip naujienlaiškio „SEB strategijos patikra“ (savininkas 2026-12-07): fondo akcijos + alternatyvios investicijos (pro fondus, ketvirčio pabaiga) − neutralus akcijų svoris SEB strategijoje. HY ir besivystančių rinkų obligacijos čia nelaikomos rizikingu turtu. Pinigai skaičiuojami mažiau rizikingoje pusėje. Riba ±2 p. p.: daugiau nei +2 – agresyvi, mažiau nei −2 – gynybinė. Tai paprastas rodiklis, ne rizikos modelis.',
    dH: 'Obligacijų trukmė: fondas ir indeksas', dM: 'Visi fondai · trukmė (modifikuota), metais · palūkanų jautrumas – kiek % pakistų viso fondo vertė, palūkanoms pakilus 1 p. p.',
    dTh: ['Obligacijos fonde / indekse, % turto', 'Trukmė: fondas, m.', 'Trukmė: indeksas, m.', 'Skirtumas, m.', 'Jautrumas: fondas, %', 'Jautrumas: indeksas, %', 'Jautrumo skirtumas, p. p.'],
    dSel: 'indekso obligacijų dalies sudėtis', dCo: ['Indeksas', 'Dalis indekse, % turto', 'Trukmė, m.', 'Įnašas į trukmę, m.'],
    dTip: 'Trukmė – kiek metų vidutiniškai „užrakintos“ palūkanos; modifikuota trukmė ≈ kiek % pakinta obligacijų kaina palūkanoms pakitus 1 p. p. Fondo trukmė – Morningstar pro fondus (ketvirčio pabaiga). Indekso trukmė – mūsų skaičiavimas iš Solactive obligacijų indeksų sudėties (kuponai ir išpirkimo datos, vienoda pajamingumo prielaida, iki galutinio išpirkimo) – tai ĮVERTIS: High Yield indekse daug anksčiau išperkamų (callable) obligacijų, todėl jo trukmė greičiausiai pervertinta (realiai ~3 m., ne ~5 m.). Indekso trukmė = svertinis vidurkis pagal SEB strategijos obligacijų indeksų svorius. Viso fondo jautrumas = obligacijų dalis × trukmė / 100 – parodo palūkanų riziką visam fondui, ne tik obligacijų daliai. Fondai, kuriuose obligacijų mažiau nei 5 %, nelyginami.',
    kQ: ['Kiek fondas skiriasi nuo indekso?', 'Ar lenkia indeksą šiais metais?', 'Ar rizikingesnis už indeksą?', 'Ar jautresnis palūkanoms?'],
    kS: ['active share, % turto', 'grąža − indeksas YTD, p. p.', 'akcijos + alternatyvios − neutrali akcijų dalis, p. p.', 'obligacijų trukmė − indekso, metais'],
    kI: ['½ · Σ |fondas − indeksas| per turto klases ir akcijų regionus. Juostos – visi fondai, paryškintas pasirinktas.', 'Fondo grąža nuo metų pradžios − lyginamojo indekso grąža (vieneto vertės ir SEB skelbiamas indeksas).', 'Akcijos + alternatyvios fonde − neutrali akcijų dalis SEB strategijoje (kaip naujienlaiškio „SEB strategijos patikra“). ±2 p. p. laikoma neutralia.', 'Fondo obligacijų trukmė − indekso obligacijų trukmė (žr. bloką „Obligacijų trukmė“). Neigiama – fondas mažiau jautrus palūkanų kilimui.'],
    kEy: 'Pasirinktas fondas',
    rgH: 'Regional Allocation – akcijos pagal regionus', rgM: 'Visi fondai · % akcijų dalies · langelyje – fondas − indeksas, p. p.',
    rgTip: 'EM – Lotynų Amerika, besivystanti Europa, Afrika ir Artimieji Rytai, besivystanti Azija (Kinija, Indija…); WE – euro zona, JK, kita Vakarų Europa; Rest – Kanada, Australija ir N. Zelandija, išsivysčiusi Azija (Korėja, Taivanas, Honkongas, Singapūras – kaip Morningstar). Užveskite pelę – fondo ir indekso dalys.',
    scH: 'Sector Allocation – akcijos pagal sektorius', scM: 'Visi fondai · % akcijų dalies · langelyje – fondas − indeksas, p. p.',
    scTip: d => `Abi pusės – Morningstar sektoriai (Finance = Financial Services, Information Technology = Technology, Consumer Discretionary = Consumer Cyclical, Consumer Staples = Consumer Defensive, Materials = Basic Materials). Indekso sektorius žinomas ${d} jo svorio (didžiausios akcijos), likusioms priskirtas jų regiono mišinys – todėl sektorių skirtumai tikslūs maždaug ±1 p. p. SESGGMN neturi energetikos, komunalinių paslaugų ir dalies gynybos bendrovių (ESG atranka), todėl Energy visada OW, o Industrials perteklius iš dalies tikras (fondų ETF turi aviacijos ir gynybos bendrovių).`,
    opH: 'Optimizatorius: ką parduoti ir pirkti iš turimų', opM: (f, a, q) => `${f} · grynieji aktyvai ${a} mln. € (${q}) · orientacinis skaičiavimas, ne pavedimas`,
    thAct: 'Veiksmas', thIns: 'Priemonė', thNow: 'Dabar, % turto', thNew: 'Po, % turto', thEur: 'Suma, mln. €', sell: 'Parduoti', buy: 'Pirkti',
    opAS: 'Active share prieš → po', opC: ['Turto klasės', 'Regionai (akcijose)', 'Sektoriai (akcijose)'], opTurn: v => `Iš viso perstumiama ${v} % turto.`,
    opNone: 'Iš turimų priemonių prie indekso reikšmingai priartėti nepavyksta – fondas jau arti to, ką leidžia taisyklės.',
    opTip: 'Taisyklės: alternatyvių investicijų neparduodame, tiesiogiai turimų (Baltijos) obligacijų nekeičiame, pinigų dalis lieka, perkami tik jau turimi ETF ir fondai. Kiekviename žingsnyje iš visų porų „parduoti A → pirkti B“ (po 0,5 % turto) pasirenkama ta, kuri labiausiai sumažina nukrypimą (turto klasių active share + pusė regionų ir sektorių active share); sustojama, kai žingsnis nebeduoda bent 0,05 p. p. Turto klasių active share skaičiuojamas iki pasiekiamo tikslo (alternatyvios ir pinigai lieka), o lentelėje „prieš → po“ – iki gryno indekso. Priemonių sudėtis – Morningstar, ketvirčio pabaiga; tikriems sandoriams reikia dienos pozicijų.',
    stH: 'Akcijų lygmuo: fondas ir indeksas didžiausiose pozicijose', stM: (f, e, a, q) => `${f} · indeksas ${e} (sudėtis ${a}) · fondas – ${q} · % akcijų dalies`,
    thCo: 'Bendrovė', thFS: 'Fonde, %', thIS: 'Indekse, %', thDS: 'Skirtumas, p. p.', stSort: ['Didžiausi skirtumai', 'Didžiausios indekse', 'Didžiausios fonde'],
    stSum: (a, n) => `Šiose ${n} bendrovėse fondas nuo indekso skiriasi ≥ ${a} % (active share didžiausiose pozicijose).`,
    stTip: 'Bendrovės – tos, kurios kartu sudaro pusę indekso akcijų, ir tos, kurios kartu sudaro pusę fondo akcijų. Fondo svoris – 100 didžiausių kiekvieno ETF pozicijų (Morningstar) × ETF dalis fonde, padalyta iš visų fondo akcijų; 0 gali reikšti, kad akcija yra už ETF 100 didžiausių pozicijų ribos. Indekso svoriai – Solactive sudėtis (kita data nei fondo, todėl dalis skirtumo – kainų pokytis). Akcijų klasės (pvz. Alphabet A ir C) sujungtos. Rodomos tik didžiausios pozicijos, ne visa indekso sudėtis.',
    na: 'nėra', yrs: 'm.', ix: 'indeksas'
  } : {
    lead: 'How SEB funds differ from their benchmark: one table for all funds, then asset classes, regions and sectors (UW – less than the benchmark, N – the same, OW – more), a risk gauge and what to buy / sell from current holdings to get closer to the benchmark.',
    band: 'Neutral band (N)', pp: 'pp', xl: '⤓ Excel (formulas)',
    allH: 'All funds in one table', allM: (q, a, d) => `Structure – quarter end ${q} (index constituents ${a}); returns – to ${d}. Click a row – the fund’s tables are below.`,
    thF: 'Fund', thAS: 'Active share, %', thY: 'Return − benchmark, YTD, pp', th1: 'Return − benchmark, 12 m, pp', thTE: 'Tracking error, %', thEq: 'Equities: fund / benchmark, %',
    thR: 'Risk vs benchmark, pp', thD: 'Duration − benchmark, y', thSt: 'Stock level*, %',
    allTip: 'Active share – the share of fund assets that would have to move for its structure to match the benchmark: ½ · Σ |fund − benchmark| over equities in 5 regions (EM, US, WE, Japan, Rest), government, IG, HY and emerging-market bonds, cash and alternatives. Return − benchmark – fund return (after fees) minus benchmark return (before fees), so even a perfect tracker shows a negative gap of about the fees; YTD base – last day of the previous year. Tracking error – standard deviation of 36 full-month differences × √12. Risk vs benchmark = (equities + HY + EM debt + alternatives) in the fund − in the benchmark. *Stock level – fund vs index company difference only in the largest positions (together half of the index and half of the fund’s equities): ½ · Σ |fund − index weight|, % of equities; a lower bound – smaller stocks only add to it. Fund – top 100 holdings of each ETF (Morningstar). The company list with index weights (e.g. NVIDIA) is in an internal file only, as index constituents may not be published.',
    acH: 'Asset Allocation', acM: f => `${f} · % of fund assets · benchmark – SEB strategy neutral weights`,
    thFund: 'Fund, %', thIdx: 'Benchmark, %', thDf: 'Difference, pp', lgB: 'benchmark', lgF: 'fund', dtM: 'selected fund (change by clicking a row in the table below or above) · % of equities', cm0: 'Cell: difference', cm1: 'Cell: fund / benchmark',
    cpT: 'Click to see what this row is made of', cpSum: 'Sum of positions (may differ slightly from the row – see “Good to know”)',
    acTip: 'Click a row (▸) to see which positions make it up: ETFs and funds – their value in the fund × the asset-class share inside (Morningstar), * – directly held bonds or stocks (LB portfolio). The row figure comes from the Morningstar look-through, so the sum of positions may differ by a few tenths. Bonds are split like the benchmark: direct bonds by issuer (governments and state agencies – Government bonds; companies – Investment grade, as Baltic corporate bonds are mostly unrated – an assumption), bond funds by name (Emerging – EM Debt, Government – Government bonds, High Yield and Hybrid – High yield, others – Investment grade). Alternatives and cash are not in the benchmark, so they always show OW.',
    gH: 'What stage the fund is in', gM: 'Risk position from current holdings, vs the benchmark',
    gZ: ['Defensive', 'Neutral', 'Aggressive'], gTxt: (v, z, f) => `The fund holds ${sg(v)} pp ${v >= 0 ? 'more' : 'less'} risky assets (equities and alternatives) than the neutral equity weight of the benchmark – a <b>${z.toLowerCase()}</b> position.`,
    gDur: (d, fd, bd) => d == null ? '' : ` Bond duration ${fx(fd, 1)} y (benchmark ${fx(bd, 1)} y) – ${d < -0.25 ? 'shorter: less sensitive to rates' : d > 0.25 ? 'longer: more sensitive to rates' : 'similar'}.`,
    gTip: 'Calculated as in the newsletter “SEB strategy check”: fund equities + alternatives (look-through, quarter end) − neutral equity weight in the SEB strategy. HY and EM bonds are not counted as risky here; cash sits on the less risky side. Band ±2 pp: above +2 – aggressive, below −2 – defensive. A simple indicator, not a risk model.',
    dH: 'Bond duration: fund and benchmark', dM: 'All funds · modified duration, years · rate sensitivity – how much the whole fund value would change, %, if rates rose 1 pp',
    dTh: ['Bonds in fund / benchmark, % of assets', 'Duration: fund, y', 'Duration: benchmark, y', 'Difference, y', 'Sensitivity: fund, %', 'Sensitivity: benchmark, %', 'Sensitivity difference, pp'],
    dSel: 'benchmark bond part by index', dCo: ['Index', 'Weight in benchmark, % of assets', 'Duration, y', 'Contribution to duration, y'],
    dTip: 'Duration – how many years rates are “locked in” on average; modified duration ≈ % change of bond price for a 1 pp change in rates. Fund duration – Morningstar look-through (quarter end). Benchmark duration – our calculation from Solactive bond index constituents (coupons and maturities, flat yield, to final maturity) – an ESTIMATE: the High Yield index has many callable bonds, so its duration is likely overstated (~3 y in reality, not ~5 y). Benchmark duration = weighted by SEB strategy bond index weights. Whole-fund sensitivity = bond share × duration / 100 – rate risk for the whole fund, not just its bond part. Funds with less than 5 % in bonds are not compared.',
    kQ: ['How different is the fund from its benchmark?', 'Is it beating the benchmark this year?', 'Is it riskier than the benchmark?', 'Is it more rate-sensitive?'],
    kS: ['active share, % of assets', 'return − benchmark YTD, pp', 'equities + alternatives − neutral equity weight, pp', 'bond duration − benchmark, years'],
    kI: ['½ · Σ |fund − benchmark| over asset classes and equity regions. Bars – all funds, selected one in bold.', 'Fund return since start of year − benchmark return (unit values and SEB-published benchmark).', 'Equities + alternatives in fund − neutral equity weight in the SEB strategy (as the newsletter “SEB strategy check”). ±2 pp counts as neutral.', 'Fund bond duration − benchmark bond duration (see “Bond duration”). Negative – fund less sensitive to rising rates.'],
    kEy: 'Selected fund',
    rgH: 'Regional Allocation', rgM: 'All funds · % of equities · cell – fund − benchmark, pp',
    rgTip: 'EM – Latin America, emerging Europe, Africa and Middle East, emerging Asia (China, India…); WE – eurozone, UK, other Western Europe; Rest – Canada, Australia and NZ, developed Asia (Korea, Taiwan, Hong Kong, Singapore – as Morningstar). Hover – fund and benchmark shares.',
    scH: 'Sector Allocation', scM: 'All funds · % of equities · cell – fund − benchmark, pp',
    scTip: d => `Both sides use Morningstar sectors (Finance = Financial Services, Information Technology = Technology, Consumer Discretionary = Consumer Cyclical, Consumer Staples = Consumer Defensive, Materials = Basic Materials). The index sector is known for ${d} of its weight (largest stocks); the rest get their region’s mix, so sector gaps are accurate to about ±1 pp. SESGGMN has no energy, utilities and some defence companies (ESG screen), so Energy is always OW and part of the Industrials overweight is real (the funds’ ETFs hold aerospace and defence).`,
    opH: 'Optimizer: what to sell and buy from current holdings', opM: (f, a, q) => `${f} · net assets ${a} m € (${q}) · indicative, not an order`,
    thAct: 'Action', thIns: 'Instrument', thNow: 'Now, % of assets', thNew: 'After, % of assets', thEur: 'Amount, m €', sell: 'Sell', buy: 'Buy',
    opAS: 'Active share before → after', opC: ['Asset classes', 'Regions (equities)', 'Sectors (equities)'], opTurn: v => `In total ${v} % of assets is moved.`,
    opNone: 'Current holdings cannot bring the fund meaningfully closer to the benchmark – it is already close to what the rules allow.',
    opTip: 'Rules: alternatives are not sold, directly held (Baltic) bonds are kept, the cash share stays, only ETFs and funds already held are bought. At each step, of all pairs “sell A → buy B” (0.5 % of assets each) the one that most reduces the deviation (asset-class active share + half of region and sector active share) is chosen; it stops when a step gains less than 0.05 pp. Asset-class active share is optimised towards the reachable target (alternatives and cash stay), while the “before → after” table shows it against the pure benchmark. Instrument holdings – Morningstar, quarter end; real trades need daily positions.',
    stH: 'Stock level: fund and index in the largest positions', stM: (f, e, a, q) => `${f} · index ${e} (constituents ${a}) · fund – ${q} · % of equities`,
    thCo: 'Company', thFS: 'In fund, %', thIS: 'In index, %', thDS: 'Difference, pp', stSort: ['Largest gaps', 'Largest in index', 'Largest in fund'],
    stSum: (a, n) => `In these ${n} companies the fund differs from the index by ≥ ${a} % (active share in the largest positions).`,
    stTip: 'Companies – those making up half of the index equities and those making up half of the fund equities. Fund weight – top 100 holdings of each ETF (Morningstar) × the ETF’s share in the fund, divided by all fund equities; 0 may mean the stock is beyond an ETF’s top 100. Index weights – Solactive constituents (a different date from the fund, so part of a gap is price moves). Share classes (e.g. Alphabet A and C) are merged. Only the largest positions are shown, not the full index.',
    na: 'n/a', yrs: 'y', ix: 'benchmark'
  };

  /* ---------- spidometras ---------- */
  function gauge(v) {
    const R = 80, cx = 100, cy = 105, lim = 10, ang = x => Math.PI * (1 - (Math.max(-lim, Math.min(lim, x)) + lim) / (2 * lim));
    const pt = (a, r) => [cx + r * Math.cos(a), cy - r * Math.sin(a)];
    const arc = (a0, a1, c) => { const [x0, y0] = pt(ang(a0), R), [x1, y1] = pt(ang(a1), R); return `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${R},${R} 0 0 1 ${x1.toFixed(1)},${y1.toFixed(1)}" stroke="${c}" stroke-width="16" fill="none"/>`; };
    const [nx, ny] = pt(ang(v), R - 18), z = TX().gZ;
    return `<svg viewBox="0 0 200 152" style="width:100%;max-width:300px;display:block;margin:0 auto" role="img" aria-label="${h(z[v < -2 ? 0 : v > 2 ? 2 : 1])}">`
      + arc(-lim, -2, '#7fa7c9') + arc(-2, 2, '#c9c2b4') + arc(2, lim, '#d08a5c')
      + `<line x1="${cx}" y1="${cy}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="5" fill="currentColor"/>`
      + `<text x="14" y="124" font-size="9" fill="currentColor">${h(z[0])}</text><text x="100" y="12" font-size="9" text-anchor="middle" fill="currentColor">${h(z[1])}</text><text x="186" y="124" font-size="9" text-anchor="end" fill="currentColor">${h(z[2])}</text>`
      + `<text x="100" y="148" font-size="15" font-weight="600" text-anchor="middle" fill="currentColor">${sg(v)} ${TX().pp}</text></svg>`;
  }
  const tip = txt => `<details class="owi"><summary>${L() ? 'ⓘ Ką žinoti' : 'ⓘ Good to know'}</summary><p>${txt}</p></details>`;
  /* sąlyginis formatavimas (savininkas 2026-12-07): spalvos intensyvumas pagal dydį.
     hDiv – žalia (+) / raudona (−), cap – pilnos spalvos riba; hSeq – oranžinė, kuo daugiau, tuo ryškiau (nukrypimo dydis). */
  const dk = () => typeof isDarkUI === 'function' && isDarkUI();
  const hDiv = (v, cap) => { if (v == null || isNaN(v) || !cap) return ''; const t = Math.min(1, Math.abs(v) / cap); if (t < 0.03) return '';
    return ` style="background:${dk() ? (v >= 0 ? `hsl(145,30%,${14 + 17 * t}%)` : `hsl(12,42%,${15 + 18 * t}%)`) : (v >= 0 ? `hsl(142,38%,${96 - 32 * t}%)` : `hsl(12,62%,${96 - 28 * t}%)`)}"`; };
  const hSeq = (v, max) => { if (v == null || isNaN(v) || !max) return ''; const t = Math.min(1, Math.max(0, v) / max);
    return ` style="background:${dk() ? `hsl(30,38%,${12 + 18 * t}%)` : `hsl(32,75%,${97 - 30 * t}%)`}"`; };
  const mxOf = a => Math.max(0, ...a.filter(x => x != null && !isNaN(x)).map(Math.abs));
  const cell = (d, title, cap) => `<td class="num owcell"${Math.abs(d) < st.band ? '' : hDiv(d, cap)} title="${h(title)}">${sg(d)}</td>`;

  function render() {
    const box = document.getElementById('ow2Box'); if (!box) return;
    const T = TX(), A = F.map(f => ({ f, v: vals(f) })), cur = A.find(a => a.f.c === st.f) || A[0], f = cur.f, v = cur.v;
    const lead = document.getElementById('owLead'); if (lead) lead.textContent = T.lead;
    const os = document.getElementById('owOldSum'); if (os) os.textContent = L() ? 'Ankstesnė detali versija: pjūvių lentelės, pozicijų įnašai, „Ką būtų, jei…“' : 'Previous detailed version: cut tables, position contributions, “What if…”';
    const rd = (F.find(x => x.r) || {}).r || {};
    const bar = `<div class="bar pfbar">${seg('ow2p', [['II', L() ? 'II pakopa' : 'Pillar II'], ['III', L() ? 'III pakopa' : 'Pillar III']], st.pl)} ${field(T.band, seg('ow2b', [['0.5', fx(0.5)], ['1', '1'], ['2', '2']], String(st.band)) + ' ' + T.pp)}<button type="button" class="btn" id="ow2Xl" style="margin-left:auto">${T.xl}</button></div>`;
    // 1) visi fondai
    const V = A.map(a => a.v), M = { as: mxOf(V.map(w => w.as)), ytd: mxOf(V.map(w => w.ytd)), y1: mxOf(V.map(w => w.y1)), te: mxOf(V.map(w => w.te)), eq: mxOf(V.map(w => w.fa.eq - w.ba.eq)),
      risk: Math.max(5, mxOf(V.map(w => w.risk))), dd: mxOf(V.map(w => w.dd)), st: mxOf(A.map(a => (a.f.x || {}).st_as_top)) };
    const all = `<section class="card"><h3>${T.allH}</h3><p class="meta">${T.allM(dmy(OW.q), dmy((OW.bench.SESGGMN || {}).as_of), dmy(rd.d))}</p><div class="scroll"><table class="pft owt"><thead><tr>`
      + [T.thF, T.thAS, T.thY, T.th1, T.thTE, T.thEq, T.thR, T.thD, T.thSt].map((x, i) => `<th${i ? ' class="num"' : ''}>${x}</th>`).join('') + '</tr></thead><tbody>'
      + A.map(({ f: g, v: w }) => { const r = g.r || {}, x = g.x || {};
        return `<tr${g.c === f.c ? ' class="sel"' : ''} data-ow2="${h(g.c)}" style="cursor:pointer"><td>${h(fName(g))}<div class="meta" style="font-size:11px">${T.ix}: ${h(Object.entries(g.saa).filter(e => e[1]).sort((x, y) => y[1] - x[1]).map(([k, w]) => `${k} ${fx(w, 0)}`).join(' + '))}</div></td><td class="num"${hSeq(w.as, M.as)}><b>${fx(w.as)}</b></td>`
          + `<td class="num"${hDiv(w.ytd, M.ytd)} title="${h(`${fx(r.ytd_f, 2)} − ${fx(r.ytd_b, 2)} (${dmy(r.ytd0)} → ${dmy(r.d)})`)}">${sg(w.ytd, 2)}</td><td class="num"${hDiv(w.y1, M.y1)} title="${h(`${fx(r.y1_f, 2)} − ${fx(r.y1_b, 2)} (${dmy(r.y10)} → ${dmy(r.d)})`)}">${sg(w.y1, 2)}</td>`
          + `<td class="num"${hSeq(w.te, M.te)} title="${h(r.te_n ? r.te_n + (L() ? ' mėn.' : ' m') : '')}">${fx(w.te, 2)}</td><td class="num"${hDiv(w.fa.eq - w.ba.eq, M.eq)}>${fx(w.fa.eq)} / ${fx(w.ba.eq)}</td>`
          + `<td class="num"${Math.abs(w.risk) <= 2 ? '' : hDiv(w.risk, M.risk)}>${sg(w.risk)}</td><td class="num"${w.dd == null ? '' : hSeq(Math.abs(w.dd), M.dd)}>${w.dd == null ? '–' : sg(w.dd, 2)}</td><td class="num"${hSeq(x.st_as_top, M.st)}>${x.st_as_top == null ? '–' : '≥ ' + fx(x.st_as_top)}</td></tr>`; }).join('')
      + `</tbody></table></div>${tip(T.allTip)}</section>`;
    // 2) turto klasės (UW / N / OW) + spidometras
    const mxA = Math.max(1, ...v.ac.map(r => Math.abs(r.d)));
    const acT = `<div class="scroll"><table class="pft owt owac"><thead><tr><th></th><th class="num">${T.thFund}</th><th class="num">${T.thIdx}</th><th class="owcol">UW</th><th class="owcol">N</th><th class="owcol">OW</th></tr></thead><tbody>`
      + v.ac.map(r => { const s = stat(r.d), mk = c => s === c ? `<td class="owcol"${c === 'N' ? '' : hDiv(r.d, mxA)}><b>${sg(r.d)}</b></td>` : '<td class="owcol"></td>';
        // išskleidžiama eilutė (savininkas 2026-12-07): kas sudaro turto klasę – pozicijos, % fondo turto
        const cp = ((f.o || {}).cp || {})[r.k] || [], open = !!(st.op || {})[r.k] && cp.length;
        const sub = open ? cp.map(([n, x]) => `<tr class="owsub"><td>${h(n)}</td><td class="num">${fx(x, 2)}</td><td></td><td colspan="3"></td></tr>`).join('')
          + `<tr class="owsub"><td class="meta">${T.cpSum}</td><td class="num"><b>${fx(cp.reduce((a, c) => a + c[1], 0), 2)}</b></td><td></td><td colspan="3"></td></tr>` : '';
        return `<tr${r.tot ? ' class="ow3tot"' : ''}${cp.length ? ` data-owop="${r.k}" style="cursor:pointer" title="${h(T.cpT)}"` : ''}><td>${cp.length ? `<span class="owtw">${open ? '▾' : '▸'}</span> ` : ''}${r.n}</td><td class="num">${fx(r.f)}</td><td class="num">${fx(r.b)}</td>${mk('UW')}${mk('N')}${mk('OW')}</tr>${sub}`; }).join('')
      + `</tbody><tfoot><tr><th>Active share</th><th></th><th></th><th colspan="3" class="num">${fx(v.ac.reduce((a, r) => a + Math.abs(r.d), 0) / 2)} %</th></tr></tfoot></table></div>`;
    const z = T.gZ[v.risk < -2 ? 0 : v.risk > 2 ? 2 : 1];
    const g = `<section class="card"><h3>${T.gH}</h3><p class="meta">${h(fName(f))} · ${T.gM}</p>${gauge(v.risk)}<p style="margin-top:6px">${T.gTxt(v.risk, z, f)}${T.gDur(v.dd, f.m.bd_dur, v.bdur)}</p>${tip(T.gTip)}</section>`;
    const sel = `<select id="ow2F">${A.map(a => `<option value="${h(a.f.c)}"${a.f.c === f.c ? ' selected' : ''}>${h(fName(a.f))}</option>`).join('')}</select>`;
    const ac = `<div class="bar pfbar" style="margin-top:14px">${field(L() ? 'Fondas' : 'Fund', sel)}</div><div class="owgrid"><section class="card"><h3>${T.acH}</h3><p class="meta">${T.acM(h(fName(f)))}</p>${acT}${tip(T.acTip)}</section>${g}</div>`;
    // Edge kortelės (savininkas 2026-12-07): pasirinkto fondo pagrindiniai skaičiai, juostos – visi fondai
    const sh = n => n.replace(/^SEB /, '').replace('index. ', '');
    const kb = (fn, cf, txf) => ecBars(A.filter(a => fn(a.v) != null).map(a => [sh(fName(a.f)), cf(fn(a.v), a.f.c === f.c), fn(a.v), txf(fn(a.v)), a.f.c === f.c, +(+fn(a.v)).toFixed(4)]));
    const pc = (x, s) => s ? (x >= 0 ? 'var(--dpos)' : 'var(--dneg)') : (x >= 0 ? 'color-mix(in srgb, var(--dpos) 45%, transparent)' : 'color-mix(in srgb, var(--dneg) 45%, transparent)');
    const sq = (x, s) => s ? 'var(--s1)' : 'color-mix(in srgb, var(--s1) 40%, transparent)';
    const ey = h(fName(f));
    const kp = `<div class="hg jg" id="ow2K" style="margin:10px 0 6px">` + [
      ecCard({ k: 'owk0', sz: 'w', ic: 'scales', ey, q: T.kQ[0], big: fx(v.as) + ' %', sub: T.kS[0], info: T.kI[0], xu: '%', vis: kb(w => w.as, sq, x => fx(x) + ' %') }),
      ecCard({ k: 'owk1', sz: 'w', ic: 'arrow-trending', ey, q: T.kQ[1], big: sg(v.ytd, 2), cls: v.ytd >= 0 ? 'up' : 'down', sub: T.kS[1], info: T.kI[1], xu: 'p. p.', vis: kb(w => w.ytd, pc, x => sg(x, 2)) }),
      ecCard({ k: 'owk2', sz: 'w', ic: 'gauge', ey, q: T.kQ[2], big: sg(v.risk), sub: T.kS[2], info: T.kI[2], xu: 'p. p.', vis: kb(w => w.risk, sq, x => sg(x)) }),
      ecCard({ k: 'owk3', sz: 'w', ic: 'calendar-ltr', ey, q: T.kQ[3], big: v.dd == null ? '–' : sg(v.dd, 2), sub: T.kS[3] + (v.dd == null ? (L() ? ' · šiame fonde obligacijų < 5 %' : ' · bonds < 5 % in this fund') : ''), info: T.kI[3], xu: L() ? 'm.' : 'y', vis: kb(w => w.dd, sq, x => sg(x, 2)) })].join('') + '</div>';
    // Obligacijų trukmė – atskiras blokas (savininkas 2026-12-07)
    const DR = A.map(({ f: g, v: w }) => { const bb = Object.values(BONDS).reduce((a, k) => a + (g.saa[k] || 0), 0), fb = g.m.mix_bd || 0, ok = w.dd != null;
      return { g, w, bb, fb, fd: ok ? g.m.bd_dur : null, bd: ok ? w.bdur : null, d: w.dd, sf: ok ? fb * g.m.bd_dur / 100 : null, sb: ok ? bb * w.bdur / 100 : null }; });
    const dMx = Math.max(1, ...DR.flatMap(r => [r.fd || 0, r.bd || 0])), dC = mxOf(DR.map(r => r.d)), sC = mxOf(DR.map(r => r.sf == null ? null : r.sf - r.sb));
    const cs = DR.find(r => r.g.c === f.c), bbS = cs.bb;
    const dComp = cs.d == null ? '' : `<p class="meta" style="margin:12px 0 4px"><b>${h(fName(f))}</b> · ${T.dSel}</p><div class="scroll"><table class="pft owt"><thead><tr>${T.dCo.map((x, i) => `<th${i ? ' class="num"' : ''}>${x}</th>`).join('')}</tr></thead><tbody>`
      + Object.entries(BONDS).filter(([k, t]) => f.saa[t]).map(([k, t]) => { const du = OW.bench[t].bond.mod_dur; return `<tr><td>${t}${k === 'hy' ? ' ⚠' : ''}</td><td class="num">${fx(f.saa[t])}</td><td class="num">${fx(du, 2)}</td><td class="num">${fx(f.saa[t] * du / bbS, 2)}</td></tr>`; }).join('')
      + `</tbody><tfoot><tr><th>${L() ? 'Iš viso' : 'Total'}</th><th class="num">${fx(bbS)}</th><th></th><th class="num">${fx(cs.bd, 2)}</th></tr></tfoot></table></div>`;
    const du = `<section class="card" style="margin-top:12px"><h3>${T.dH}</h3><p class="meta">${T.dM} · ${dmy(OW.q)}</p><div class="scroll"><table class="pft owt"><thead><tr><th>${T.thF}</th>${T.dTh.map(x => `<th class="num">${x}</th>`).join('')}<th style="min-width:180px"><span class="owlg"><i class="b"></i>${T.lgB} <i class="f"></i>${T.lgF}</span></th></tr></thead><tbody>`
      + DR.map(r => `<tr${r.g.c === f.c ? ' class="sel"' : ''} data-ow2="${h(r.g.c)}" style="cursor:pointer"><td>${h(fName(r.g))}</td><td class="num">${fx(r.fb)} / ${fx(r.bb)}</td><td class="num">${fx(r.fd, 2)}</td><td class="num">${fx(r.bd, 2)}</td><td class="num owcell"${r.d == null ? '' : hSeq(Math.abs(r.d), dC)}><b>${r.d == null ? '–' : sg(r.d, 2)}</b></td><td class="num">${fx(r.sf, 2)}</td><td class="num">${fx(r.sb, 2)}</td><td class="num owcell"${r.sf == null ? '' : hSeq(Math.abs(r.sf - r.sb), sC)}>${r.sf == null ? '–' : sg(r.sf - r.sb, 2)}</td>`
        + `<td>${r.fd == null ? '' : `<span class="owpb"><i class="b" style="width:${(100 * r.bd / dMx).toFixed(1)}%"></i><i class="f" style="width:${(100 * r.fd / dMx).toFixed(1)}%"></i></span>`}</td></tr>`).join('')
      + `</tbody></table></div>${dComp}${tip(T.dTip)}</section>`;
    // 3) regionai ir sektoriai – visi fondai
    // Pasirinkto fondo lentelė: indeksas, fondas, skirtumas + juostos (savininkas 2026-12-07: matyti ir absoliučius dydžius)
    const det = key => { const R = v[key], mx = Math.max(1, ...R.flatMap(r => [r.f, r.b])), cap = mxOf(A.flatMap(a => a.v[key].map(r => r.d)));
      return `<p class="meta" style="margin:8px 0 4px"><b>${h(fName(f))}</b> · ${T.dtM}</p><div class="scroll"><table class="pft owt owdt"><thead><tr><th></th><th class="num">${T.thIdx}</th><th class="num">${T.thFund}</th><th class="num">${T.thDf}</th><th style="min-width:200px"><span class="owlg"><i class="b"></i>${T.lgB} <i class="f"></i>${T.lgF}</span></th></tr></thead><tbody>`
        + R.map(r => `<tr><td>${h(r.n)}</td><td class="num">${fx(r.b)}</td><td class="num">${fx(r.f)}</td><td class="num owcell"${Math.abs(r.d) < st.band ? '' : hDiv(r.d, cap)}><b>${sg(r.d)}</b></td><td><span class="owpb"><i class="b" style="width:${(100 * r.b / mx).toFixed(1)}%"></i><i class="f" style="width:${(100 * r.f / mx).toFixed(1)}%"></i></span></td></tr>`).join('')
        + `</tbody></table></div>`; };
    const mcell = (r, cap) => st.cm ? `<td class="num owcell"${Math.abs(r.d) < st.band ? '' : hDiv(r.d, cap)} title="${h(`${r.n}: ${fx(r.f)} % / ${fx(r.b)} %`)}">${fx(r.f)}<span class="meta"> / ${fx(r.b)}</span></td>` : cell(r.d, `${r.n}: ${fx(r.f)} % / ${fx(r.b)} %`, cap);
    const mtx = (head, rows, key, title, meta, tp) => `<section class="card" style="margin-top:12px"><h3>${title}</h3>${det(key)}<p class="meta" style="margin-top:14px">${meta}</p><div class="bar pfbar">${seg('ow2m', [['0', T.cm0], ['1', T.cm1]], String(st.cm ? 1 : 0))}</div><div class="scroll"><table class="pft owt owmx"><thead><tr><th></th>${head.map(x => `<th class="num">${x}</th>`).join('')}<th class="num">AS, %</th></tr></thead><tbody>`
      + (cap => { const asM = mxOf(A.map(a => a.v[key].reduce((p, r) => p + Math.abs(r.d), 0) / 2)); return A.map(({ f: g, v: w }) => { const as = w[key].reduce((a, r) => a + Math.abs(r.d), 0) / 2;
        return `<tr${g.c === f.c ? ' class="sel"' : ''} data-ow2="${h(g.c)}" style="cursor:pointer"><td>${h(fName(g))}</td>${w[key].map(r => mcell(r, cap)).join('')}<td class="num"${hSeq(as, asM)}>${fx(as)}</td></tr>`; }).join(''); })(mxOf(A.flatMap(a => a.v[key].map(r => r.d))))
      + `</tbody></table></div><p class="meta" style="margin-top:4px">${L() ? 'Raudona – UW, žalia – OW; kuo ryškesnė, tuo didesnis nukrypimas. Be spalvos – N (mažiau nei ' : 'Red – UW, green – OW; the stronger, the larger the gap. No colour – N (less than '}${fx(st.band)} ${T.pp}).</p>${tip(tp)}</section>`;
    const rg = mtx(RG.map(r => r[0]), null, 'reg', T.rgH, T.rgM, T.rgTip);
    const covs = [...new Set(F.map(g => g.e))].map(e => `${e} ${fx((OW.bench[e] || {}).cov, 0)} %`).join(', ');
    const sc = mtx(SG.map(r => r[0]), null, 'sec', T.scH, T.scM, T.scTip(covs));
    // 4) optimizatorius
    const o = f.o;
    let op = `<section class="card" style="margin-top:12px"><h3>${T.opH}</h3>`;
    if (!o) op += `<p class="meta">${T.na}</p>`;
    else {
      op += `<p class="meta">${T.opM(h(fName(f)), fx(o.tot / 1e6, 1), dmy(OW.q))}</p>`;
      const tr = o.tr.filter(r => Math.abs(r.d) >= 0.05);
      op += !tr.length ? `<p>${T.opNone}</p>` : `<div class="scroll"><table class="pft owt"><thead><tr><th>${T.thAct}</th><th style="text-align:left">${T.thIns}</th><th class="num">${T.thNow}</th><th class="num">${T.thNew}</th><th class="num">${T.thEur}</th></tr></thead><tbody>`
        + tr.map(r => `<tr><td>${chip(r.d < 0 ? 'UW' : 'OW', r.d < 0 ? T.sell : T.buy)}</td><td style="text-align:left">${h(r.n)}</td><td class="num">${fx(r.now, 2)}</td><td class="num">${fx(r.new, 2)}</td><td class="num"${hDiv(r.eur, mxOf(tr.map(x => x.eur)))}>${sg(r.eur / 1e6, 2)}</td></tr>`).join('')
        + '</tbody></table></div>';
      op += `<p class="meta" style="margin-top:8px"><b>${T.opAS}:</b> ${['m', 'r', 's'].map((k, i) => `${T.opC[i]} ${fx(o.b[k])} → <b>${fx(o.a[k])}</b> %`).join(' · ')}. ${tr.length ? T.opTurn(fx(o.turn)) : ''}</p>`;
    }
    op += tip(T.opTip) + '</section>';
    // 5) akcijų lygmuo (savininkas 2026-12-07: ir svetainėje; tik didžiausios pozicijos, ±0,25 p. p. – N)
    let sk = '';
    const SL = (f.st || []).map(([n, a, b]) => ({ n, a, b, d: a - b }));
    if (SL.length) {
      const ord = [(p, q) => Math.abs(q.d) - Math.abs(p.d), (p, q) => q.b - p.b, (p, q) => q.a - p.a][st.ss] || ((p, q) => 0);
      const mxS = Math.max(0.5, ...SL.map(r => Math.abs(r.d)));
      const bx = BX(f);
      sk = `<section class="card" style="margin-top:12px"><h3>${T.stH}</h3><p class="meta">${T.stM(h(fName(f)), h(f.e), dmy(bx.as_of), dmy(OW.q))}</p>`
        + `<p>${T.stSum(fx((f.x || {}).st_as_top), SL.length)}</p><div class="bar pfbar">${seg('ow2s', T.stSort.map((x, i) => [String(i), x]), String(st.ss))}</div>`
        + `<div class="scroll" style="max-height:460px"><table class="pft owt"><thead><tr><th style="text-align:left">${T.thCo}</th><th class="num">${T.thFS}</th><th class="num">${T.thIS}</th><th class="num">${T.thDS}</th><th></th></tr></thead><tbody>`
        + SL.slice().sort(ord).map(r => { const w = Math.min(50, Math.abs(r.d) / mxS * 50);
          return `<tr><td style="text-align:left">${h(r.n)}</td><td class="num">${fx(r.a, 2)}</td><td class="num">${fx(r.b, 2)}</td><td class="num owcell"${Math.abs(r.d) < 0.25 ? '' : hDiv(r.d, mxS)}>${sg(r.d, 2)}</td><td style="min-width:110px"><span class="owbar"><i style="${r.d >= 0 ? 'left:50%' : 'right:50%'};width:${w}%" class="${r.d >= 0 ? 'p' : 'n'}"></i></span></td></tr>`; }).join('')
        + `</tbody></table></div>${tip(T.stTip)}</section>`;
    }
    // ===== Nauja paprastesnė išvaizda (savininkas 2026-12-07: „sunku įsigilinti“) – vienas fondas, 3 klausimai, viena lentelių forma =====
    if (st.v3) {
      const Lt = L(), cp0 = (f.o || {}).cp || {};
      // vienoda lentelė: eilutė | indeksas | fondas | juostos | skirtumas (žodžiu)
      // savininkas 2026-12-18: tik skaičius su % (be „p. p. daugiau / mažiau“); mažas skirtumas – pilkas
      const say = (d, u, dec, nt, bd = st.band) => { const a = Math.abs(d) < bd, un = /^(p\. p\.|pp)$/.test(u) ? '%' : u;
        return `<span class="ow3d ${a ? 'z' : nt ? 'q' : d > 0 ? 'p' : 'n'}">${sg(d, dec)} ${un}</span>`; };
      const tbl = (rows, o = {}) => { const mx = Math.max(1, ...rows.filter(r => !r.tot).flatMap(r => [r.f || 0, r.b || 0])), dec = o.dec || 1, u = o.u ?? (Lt ? 'p. p.' : 'pp');
        return `<table class="pft ow3t"><thead><tr><th>${o.h || ''}</th><th class="num">${o.hb || (Lt ? 'Indeksas' : 'Benchmark')}</th><th class="num">${o.hf || (Lt ? 'Fondas' : 'Fund')}</th><th class="ow3bc"><span class="owlg"><i class="b"></i>${T.lgB} <i class="f"></i>${T.lgF}</span></th><th>${Lt ? 'Fondas, palyginti su indeksu' : 'Fund vs benchmark'}</th><th class="owcol">UW / N / OW</th>${o.xh ? `<th class="num">${o.xh}</th>` : ''}</tr></thead><tbody>`
          + rows.map(r => { const cp = r.k && cp0[r.k] || [], open = cp.length && (st.op || {})[r.k];
            return `<tr${cp.length ? ` data-owop="${r.k}" class="ow3x" title="${h(T.cpT)}"` : ''}><td>${cp.length ? `<span class="owtw">${open ? '▾' : '▸'}</span> ` : ''}${h(r.n)}</td><td class="num">${fx(r.b, dec)}</td><td class="num"><b>${fx(r.f, dec)}</b></td>`
              + `<td class="ow3bc">${r.tot ? '' : `<span class="owpb"><i class="b" style="width:${(100 * (r.b || 0) / mx).toFixed(1)}%"></i><i class="f" style="width:${(100 * (r.f || 0) / mx).toFixed(1)}%"></i></span>`}</td><td>${r.d == null ? '–' : say(r.d, r.u ?? u, dec, r.nt, o.band)}</td><td class="owcol">${r.d == null || r.nt ? '' : chip(Math.abs(r.d) < (o.band ?? st.band) ? 'N' : r.d > 0 ? 'OW' : 'UW')}</td>${o.xc ? `<td class="num">${o.xc(r)}</td>` : ''}</tr>`
              + (open ? cp.map(([n, x]) => `<tr class="owsub"><td>${h(n)}</td><td></td><td class="num">${fx(x, 2)}</td><td colspan="3"></td></tr>`).join('') : ''); }).join('') + '</tbody></table>'; };
      // fondų pasirinkimas – mygtukai (vienintelis valdiklis)
      const pick = `<div class="ow3pick">${['II', 'III'].map(p => `<div><span class="meta">${p === 'II' ? (Lt ? 'II pakopa' : 'Pillar II') : (Lt ? 'III pakopa' : 'Pillar III')}</span>${FA.filter(g => pl(g) === p).map(g => `<button type="button" class="ow3f${g.c === f.c ? ' on' : ''}" data-ow3f="${h(g.c)}">${h(fName(g).replace(/^SEB (pensija )?/, '').replace('index. ', ''))}</button>`).join('')}</div>`).join('')}</div>`;
      // 1) trumpai: sakiniai + 4 skaičiai
      const top = [...v.ac.map(r => ({ ...r, c: Lt ? 'turto klasė' : 'asset class' })), ...v.reg.map(r => ({ ...r, d: r.d * v.fa.eq / 100, c: Lt ? 'akcijų regionas' : 'equity region' }))].sort((a, b) => Math.abs(b.d) - Math.abs(a.d))[0];
      const yv = v.ytd, sent = [
        Lt ? `Fondo struktūra nuo indekso skiriasi <b>${fx(v.as)} %</b> turto (active share). Didžiausias skirtumas – ${h(top.n)} (${top.c}): ${sg(top.d)} p. p. ${top.d > 0 ? 'daugiau' : 'mažiau'} nei indekse.`
           : `The fund's structure differs from the benchmark by <b>${fx(v.as)} %</b> of assets (active share). Largest gap – ${h(top.n)} (${top.c}): ${sg(top.d)} pp ${top.d > 0 ? 'more' : 'less'} than the benchmark.`,
        yv == null ? '' : Lt ? `Šiais metais fondas ${yv >= 0 ? 'lenkia indeksą' : 'atsilieka nuo indekso'} <b>${fx(Math.abs(yv), 2)} p. p.</b>${v.y1 != null ? ` Per 12 mėn. skirtumas ${sg(v.y1, 2)} p. p.` : ''}`
           : `This year the fund is ${yv >= 0 ? 'ahead of' : 'behind'} the benchmark by <b>${fx(Math.abs(yv), 2)} pp</b>${v.y1 != null ? `. Over 12 m the gap is ${sg(v.y1, 2)} pp` : ''}.`,
        Lt ? `Rizikingo turto (akcijos ir alternatyvios) ${Math.abs(v.risk) <= 2 ? `beveik tiek pat kaip indekse (${sg(v.risk)} p. p.)` : `${fx(Math.abs(v.risk))} p. p. ${v.risk > 0 ? 'daugiau' : 'mažiau'} nei indekse`}.`
           : `Risky assets (equities and alternatives) ${Math.abs(v.risk) <= 2 ? `about the same as the benchmark (${sg(v.risk)} pp)` : `${fx(Math.abs(v.risk))} pp ${v.risk > 0 ? 'more' : 'less'} than the benchmark`}.`,
        v.dd == null ? '' : Lt ? `Obligacijų trukmė ${fx(Math.abs(v.dd), 1)} m. ${v.dd < 0 ? 'trumpesnė – fondas mažiau jautrus palūkanų kilimui' : 'ilgesnė – fondas jautresnis palūkanų kilimui'}.`
           : `Bond duration is ${fx(Math.abs(v.dd), 1)} y ${v.dd < 0 ? 'shorter – less sensitive to rising rates' : 'longer – more sensitive to rising rates'}.`].filter(Boolean);
      const kpi = (q, big, sub, cls) => `<div class="ow3k"><div class="meta">${q}</div><div class="ow3kb${cls ? ' ' + cls : ''}">${big}</div><div class="meta">${sub}</div></div>`;
      const s1 = `<section class="card ow3s"><h3><span class="ow3n">1</span>${Lt ? 'Trumpai: ar fondas seka indeksą?' : 'In short: does the fund track its benchmark?'}</h3><p class="meta">${h(fName(f))} · ${T.ix}: ${h(Object.entries(f.saa).filter(e => e[1]).sort((x, y) => y[1] - x[1]).map(([k, w]) => `${k} ${fx(w, 0)}`).join(' + '))}</p>`
        + `<div class="ow3kr">${kpi(Lt ? 'Skiriasi nuo indekso' : 'Differs from benchmark', fx(v.as) + ' %', 'active share')}${kpi(Lt ? 'Grąža − indeksas, šiais metais' : 'Return − benchmark, YTD', sg(v.ytd, 2), Lt ? 'p. p.' : 'pp', v.ytd == null ? '' : v.ytd >= 0 ? 'up' : 'down')}`
        + `${kpi(Lt ? 'Rizikingo turto daugiau / mažiau' : 'Risky assets more / less', sg(v.risk), Lt ? 'p. p., ±2 – neutralu' : 'pp, ±2 – neutral')}${kpi(Lt ? 'Obligacijų trukmės skirtumas' : 'Bond duration gap', v.dd == null ? '–' : sg(v.dd, 2), v.dd == null ? (Lt ? 'obligacijų < 5 %' : 'bonds < 5 %') : (Lt ? 'metais' : 'years'))}</div>`
        + `<div class="ow3g"><ul class="ow3ul">${sent.map(x => `<li>${x}</li>`).join('')}</ul><div class="ow3gg"><div class="meta"><b>${T.gH}</b></div>${gauge(v.risk)}<p class="meta">${T.gTxt(v.risk, T.gZ[v.risk < -2 ? 0 : v.risk > 2 ? 2 : 1], f)}</p>${tip(T.gTip)}</div></div></section>`;
      // 2) kur skiriasi – skirtukai, visur ta pati lentelė
      const tabs = [['ac', Lt ? 'Turto klasės' : 'Asset classes'], ['reg', Lt ? 'Akcijos pagal regioną' : 'Equities by region'], ['sec', Lt ? 'Akcijos pagal sektorių' : 'Equities by sector'], ['st', Lt ? 'Didžiausios akcijos' : 'Largest stocks'], ['bd', Lt ? 'Obligacijos pagal emitentą' : 'Bonds by issuer'], ['dur', Lt ? 'Obligacijų trukmė' : 'Bond duration']];
      // Obligacijų trukmė: iš kur skaičiai (savininkas 2026-12-07: aiškiai, ne suskleista)
      const durHow = r => { const cov = f.m.cov_dur, ia = dmy((OW.bench.SOLEUSOV || {}).as_of);
        return Lt ? `<div class="ow3how"><h4>Iš kur šie skaičiai?</h4>`
          + `<p><b>Fondo trukmė (${fx(r.fd, 2)} m.)</b> – skaičiuojame patys iš fondo pozicijų:</p><ol>`
          + `<li>Visos fondo pozicijos – Lietuvos banko ketvirčio portfelių ataskaita (${dmy(OW.q)}).</li>`
          + `<li>Obligacijų fondams ir ETF – Morningstar skelbiama to fondo vidutinė obligacijų trukmė (Morningstar portfelio statistika).</li>`
          + `<li>Tiesiogiai turimoms obligacijoms – apskaičiuojame patys: išpirkimo data ir kuponas iš ES registro ESMA FIRDS, kaina = vertė LB ataskaitoje ÷ nominalas; iš jų pajamingumas ir modifikuota trukmė (eurų obligacijų kuponas kartą per metus, dolerių – du kartus; kintamų palūkanų obligacijų trukmė ≈ 0).</li>`
          + `<li>Fondo trukmė = vidurkis, sveriant pozicijų verte. Trukmė žinoma ${fx(cov)} % fondo obligacijų; likusiai daliai laikoma, kad trukmė tokia pati.</li></ol>`
          + `<p><b>Indekso trukmė (${fx(r.bd, 2)} m.)</b> – skaičiuojame patys, nes Solactive trukmės neskelbia (jų faktų lapuose trukmės grafikas tuščias):</p><ol>`
          + `<li>Kiekvieno Solactive obligacijų indekso visa sudėtis – kiekviena obligacija su kuponu, išpirkimo data ir svoriu (privačiai, pagal SEB–Solactive sutartį; sudėtis ${ia}).</li>`
          + `<li>Kiekvienai obligacijai – modifikuota trukmė iš kupono ir išpirkimo datos (prielaida: vienodas pajamingumas, mokėjimai iki galutinio išpirkimo); indekso trukmė – vidurkis, sveriant indekso svoriais.</li>`
          + `<li>Fondo lyginamojo indekso trukmė = Σ (indekso svoris SEB strategijoje × to indekso trukmė) ÷ obligacijų indeksų svorių suma – lentelė viršuje.</li></ol>`
          + `<p><b>Viso fondo jautrumas</b> = obligacijų dalis × trukmė ÷ 100 – kiek % pakistų viso fondo vertė, palūkanoms pakilus 1 p. p.</p>`
          + `<p class="meta"><b>Ribotumai:</b> High Yield indekse daug anksčiau išperkamų (callable) obligacijų – skaičiuojant iki galutinio išpirkimo jo trukmė pervertinama (⚠). Morningstar fondų trukmė gali būti „efektyvioji“ (įvertina anksčiau išperkamas obligacijas), o indekso – iki galutinio išpirkimo, todėl skirtumas gali būti kiek perdėtas. Visi skaičiavimai ir pradiniai duomenys – Excel lape „Trukmė“ ir „Duomenys“.</p></div>`
          : `<div class="ow3how"><h4>Where do these numbers come from?</h4><p><b>Fund duration (${fx(r.fd, 2)} y)</b> – our calculation from holdings: positions from the Bank of Lithuania quarterly portfolio report (${dmy(OW.q)}); bond funds and ETFs – Morningstar average bond duration of that fund; direct bonds – our own yield and modified duration from ESMA FIRDS terms and the report price; weighted by value. Duration known for ${fx(cov)} % of the fund's bonds.</p>`
          + `<p><b>Benchmark duration (${fx(r.bd, 2)} y)</b> – our calculation, Solactive does not publish it: full constituents of each Solactive bond index (private, under the SEB–Solactive agreement; as of ${ia}), modified duration per bond from coupon and maturity (flat yield, to final maturity), index-weighted; benchmark = Σ (strategy weight × index duration) ÷ sum of bond index weights.</p>`
          + `<p class="meta"><b>Limits:</b> the High Yield index has many callable bonds, so its to-maturity duration is overstated (⚠). Morningstar fund duration may be effective duration, while ours is to maturity, so the gap may be somewhat overstated. All inputs and formulas – Excel sheets “Duration” and “Duomenys”.</p></div>`; };
      const t3 = tabs.some(t => t[0] === st.t3) ? st.t3 : 'ac';
      let body = '';
      if (t3 === 'ac') body = `<p class="meta">${Lt ? '% viso fondo turto. Paspauskite eilutę su ▸ – pamatysite, kas ją sudaro.' : '% of total fund assets. Click a row with ▸ to see what it is made of.'}</p>` + tbl(v.ac.map(r => ({ n: r.n, b: r.b, f: r.f, d: r.d, k: r.k })));
      if (t3 === 'reg') body = `<p class="meta">${Lt ? '% fondo akcijų dalies (ne viso turto).' : '% of the equity part (not total assets).'}</p>` + tbl(v.reg.slice().sort((a, b) => b.b - a.b)) + tip(T.rgTip);
      if (t3 === 'sec') body = `<p class="meta">${Lt ? '% fondo akcijų dalies.' : '% of the equity part.'}</p>` + tbl(v.sec.slice().sort((a, b) => b.b - a.b));
      if (t3 === 'st') { const fe = v.fa.eq, be = v.ba.eq, R = SL.map(r => ({ n: r.n, f: r.a * fe / 100, b: r.b * be / 100, fq: r.a, bq: r.b })).map(r => ({ ...r, d: r.f - r.b })).sort((a, b) => b.b - a.b);
        // savininkas 2026-12-18 („susisumuoja tik į 54 %“): sąrašas – tik didžiausios; likusios ir suma – atskiros eilutės
        const sF = R.reduce((p, r) => p + r.f, 0), sB = R.reduce((p, r) => p + r.b, 0);
        R.push({ n: Lt ? 'Kitos bendrovės (sąraše nerodomos)' : 'Other companies (not listed)', f: fe - sF, b: be - sB, d: (fe - sF) - (be - sB), nt: 1, tot: 1 },
          { n: Lt ? 'Iš viso akcijų' : 'All equities', f: fe, b: be, d: fe - be, nt: 1, tot: 1 });
        body = SL.length ? `<p class="meta">${Lt ? `<b>% viso fondo turto</b> (pilkai – skirtumas mažesnis nei 0,1 %). Fonde: akcijos svoris fondo akcijose × akcijų dalis fonde (${fx(fe)} %). Indekse: svoris akcijų indekse ${h(f.e)} × akcijų indekso dalis lyginamajame indekse (${fx(be)} %). Sąraše – tik didžiausios bendrovės: tos, kurios kartu sudaro pusę indekso akcijų, ir tos, kurios sudaro pusę fondo akcijų; kitos – eilutėje „Kitos bendrovės“. Fondo pusėje matomos tik 100 didžiausių kiekvieno ETF pozicijų (Morningstar), todėl 0,00 reiškia „nematoma“: ETF akcijos neturi arba ji už 100 didžiausių ribos.` : `<b>% of total fund assets.</b> Fund: weight in the fund's equities × equity share of the fund (${fx(fe)} %). Benchmark: weight in equity index ${h(f.e)} × its share in the benchmark (${fx(be)} %).`}</p>`
          + `<div class="scroll" style="max-height:520px">` + tbl(R, { dec: 2, h: Lt ? 'Bendrovė' : 'Company', hb: Lt ? 'Indekse, % turto' : 'Benchmark, % of assets', hf: Lt ? 'Fonde, % turto' : 'Fund, % of assets',
            band: 0.1 }) + `</div>${tip(T.stTip)}` : `<p>${T.na}</p>`; }
      if (t3 === 'bd') { const B = f.bd || [], M = k => (B.find(r => r[0] === 'meta' && r[1] === k) || []);
        const CN = { FR: ['Prancūzija', 'France'], DE: ['Vokietija', 'Germany'], IT: ['Italija', 'Italy'], ES: ['Ispanija', 'Spain'], NL: ['Nyderlandai', 'Netherlands'], BE: ['Belgija', 'Belgium'], AT: ['Austrija', 'Austria'], FI: ['Suomija', 'Finland'], IE: ['Airija', 'Ireland'], PT: ['Portugalija', 'Portugal'], GR: ['Graikija', 'Greece'], SK: ['Slovakija', 'Slovakia'], SI: ['Slovėnija', 'Slovenia'], LT: ['Lietuva', 'Lithuania'], LV: ['Latvija', 'Latvia'], EE: ['Estija', 'Estonia'], LU: ['Liuksemburgas', 'Luxembourg'], HR: ['Kroatija', 'Croatia'], CY: ['Kipras', 'Cyprus'], MT: ['Malta', 'Malta'], PL: ['Lenkija', 'Poland'], RO: ['Rumunija', 'Romania'], HU: ['Vengrija', 'Hungary'], CZ: ['Čekija', 'Czechia'], CN: ['Kinija', 'China'], KR: ['P. Korėja', 'South Korea'], ID: ['Indonezija', 'Indonesia'], MY: ['Malaizija', 'Malaysia'], TH: ['Tailandas', 'Thailand'], PH: ['Filipinai', 'Philippines'], IN: ['Indija', 'India'], MX: ['Meksika', 'Mexico'], BR: ['Brazilija', 'Brazil'], ZA: ['PAR', 'South Africa'], CO: ['Kolumbija', 'Colombia'], CL: ['Čilė', 'Chile'], PE: ['Peru', 'Peru'], TR: ['Turkija', 'Türkiye'], US: ['JAV', 'United States'], GB: ['JK', 'United Kingdom'], JP: ['Japonija', 'Japan'], UY: ['Urugvajus', 'Uruguay'], DO: ['Dominikos Resp.', 'Dominican Rep.'], RS: ['Serbija', 'Serbia'], EG: ['Egiptas', 'Egypt'], KZ: ['Kazachstanas', 'Kazakhstan'], VN: ['Vietnamas', 'Vietnam'], AR: ['Argentina', 'Argentina'], XS: ['Tarptautinės (XS)', 'International (XS)'], EU: ['ES institucijos', 'EU institutions'] };
        const bp = M('bond_pct'), gp = M('gov_pct'), cp = M('corp_seen_pct');
        if (!B.length || (bp[3] || 0) < 5) body = `<p>${Lt ? 'Šiame fonde obligacijų mažiau nei 5 % – palyginimas pagal emitentą neprasmingas.' : 'Bonds are below 5 % in this fund – issuer comparison is not meaningful.'}</p>`;
        else { const G = B.filter(r => r[0] === 'gov').map(r => ({ n: (CN[r[1]] || [r[1], r[1]])[Lt ? 0 : 1], f: r[3], b: r[4], d: r[3] - r[4] })).sort((a, b) => Math.max(b.f, b.b) - Math.max(a.f, a.b));
          const C = B.filter(r => r[0] === 'corp').map(r => ({ n: r[2], f: r[3], b: r[4], d: r[3] - r[4] })).sort((a, b) => Math.max(b.f, b.b) - Math.max(a.f, a.b));
          const xo = { dec: 2, hb: Lt ? 'Indekse, % turto' : 'Benchmark, % of assets', hf: Lt ? 'Fonde, % turto' : 'Fund, % of assets', band: 0.25 };
          body = `<p class="meta">${Lt ? '<b>% viso fondo turto</b> (pilkai – skirtumas mažesnis nei 0,25 %).' : '<b>% of total fund assets</b> (grey – gap below 0.25 %).'} ${Lt ? `Obligacijos fonde ${fx(bp[3])} %, indekse ${fx(bp[4])} %; iš jų valstybių – fonde ${fx(gp[3])} %, indekse ${fx(gp[4])} %. Indekso sudėtis ${dmy(M('index_as_of')[2])}, fondo – ${dmy(OW.q)}.` : `Bonds: fund ${fx(bp[3])} %, benchmark ${fx(bp[4])} %; government: fund ${fx(gp[3])} %, benchmark ${fx(gp[4])} %. Index constituents ${dmy(M('index_as_of')[2])}, fund ${dmy(OW.q)}.`}</p>`
            + `<h4 style="margin:12px 0 4px">${Lt ? 'Valstybių obligacijos pagal šalį' : 'Government bonds by country'}</h4>` + `<div class="scroll" style="max-height:430px">` + tbl(G, { ...xo, h: Lt ? 'Šalis' : 'Country' }) + '</div>'
            + `<h4 style="margin:14px 0 4px">${Lt ? 'Didžiausi įmonių obligacijų emitentai' : 'Largest corporate issuers'}</h4><p class="meta">${Lt ? `Fondo pusė – tik matomos pozicijos (tiesioginės obligacijos ir 100 didžiausių kiekvieno obligacijų fondo pozicijų): matoma ${fx(cp[3])} % turto iš ${fx(cp[4])} % indekso įmonių obligacijų dalies, todėl fondo skaičiai – apatinė riba, „mažiau“ dažnai reiškia „nematoma“, ne „neturi“.` : `Fund side – only visible holdings (direct bonds and the top 100 of each bond fund): ${fx(cp[3])} % of assets visible vs ${fx(cp[4])} % corporate bonds in the benchmark, so fund figures are a lower bound.`}</p>`
            + `<div class="scroll" style="max-height:480px">` + tbl(C, { ...xo, h: Lt ? 'Emitentas' : 'Issuer' }) + `</div>`
            + tip(Lt ? 'Fondas: tiesioginės obligacijos – LB ketvirčio portfelis (valstybės šalis – iš LB stulpelio „šalis“); obligacijų fondai ir ETF – Morningstar 100 didžiausių pozicijų. Valstybių obligacijos ETF viduje sugrupuotos pagal šalį ir perskaičiuotos visai ETF obligacijų daliai (prielaida: šalių pasiskirstymas likusiose pozicijose toks pat); įmonių – neperskaičiuotos. Išvestinės priemonės, valiutų sandoriai ir pinigai praleisti. Indeksas: Solactive obligacijų indeksų sudėtis (artimiausia ketvirčio pabaigai) × indekso svoris SEB strategijoje; SOLEUSOV ir SOLEBLS – valstybės (šalis pagal ISIN), SOLEUSRC ir SOLEUHYC – įmonės. Emitentų pavadinimai suderinti automatiškai (be teisinės formos ir kupono) – kai kurie gali nesutapti.'
              : 'Fund: direct bonds – Bank of Lithuania portfolio; bond funds and ETFs – Morningstar top 100 holdings. Government bonds inside ETFs grouped by country and scaled to the full bond part; corporates not scaled. Derivatives, FX and cash skipped. Benchmark: Solactive bond index constituents (nearest to quarter end) × index weight in the SEB strategy; SOLEUSOV and SOLEBLS – governments (country from ISIN), SOLEUSRC and SOLEUHYC – corporates. Issuer names matched automatically – some may not match.'); } }
      if (t3 === 'dur') { const r = DR.find(x => x.g.c === f.c);
        body = r.d == null ? `<p>${Lt ? 'Šiame fonde obligacijų mažiau nei 5 % – trukmė nelyginama.' : 'Bonds are below 5 % in this fund – duration not compared.'}</p>`
          : tbl([{ n: Lt ? 'Obligacijų dalis, % turto' : 'Bonds, % of assets', b: r.bb, f: r.fb, d: r.fb - r.bb }], { u: Lt ? 'p. p.' : 'pp' }) + tbl([{ n: Lt ? 'Trukmė, metais' : 'Duration, years', b: r.bd, f: r.fd, d: r.d, u: Lt ? 'm.' : 'y', nt: 1 }, { n: Lt ? 'Viso fondo jautrumas: −% vertės, palūkanoms pakilus 1 p. p.' : 'Whole-fund sensitivity: −% value if rates rise 1 pp', b: r.sb, f: r.sf, d: r.sf - r.sb, nt: 1 }], { dec: 2 }) + dComp + durHow(r); }
      const s2 = `<section class="card ow3s"><h3><span class="ow3n">2</span>${Lt ? 'Kur fondas skiriasi nuo indekso?' : 'Where does the fund differ?'}</h3><div class="ow3tabs">${tabs.map(([k, n]) => `<button type="button" class="${k === t3 ? 'on' : ''}" data-ow3t="${k}">${n}</button>`).join('')}</div>${body}</section>`;
      // 3) ką keisti
      const o = f.o, trs = o ? o.tr.filter(r => Math.abs(r.d) >= 0.05) : [];
      const sells = trs.filter(r => r.d < 0), buys = trs.filter(r => r.d > 0);
      const s3 = `<section class="card ow3s"><h3><span class="ow3n">3</span>${Lt ? 'Ką keisti, kad fondas būtų arčiau indekso?' : 'What to change to get closer to the benchmark?'}</h3>`
        + (!o || !trs.length ? `<p>${T.opNone || ''}</p>` : `<p class="meta">${Lt ? 'Tik iš jau turimų ETF; alternatyvios, tiesioginės obligacijos ir pinigai nekeičiami. Orientacinis skaičiavimas, ne pavedimas.' : 'Only held ETFs; alternatives, direct bonds and cash fixed. Indicative, not an order.'}</p>`
          + `<div class="ow3tr"><div><h4>${Lt ? 'Parduoti' : 'Sell'}</h4>${sells.map(r => `<div class="ow3i n"><span>${h(r.n)}</span><b>${sg(r.d, 1)} %</b><span class="meta">≈ ${fx(Math.abs(r.eur) / 1e6, 2)} mln. €</span></div>`).join('')}</div>`
          + `<div><h4>${Lt ? 'Pirkti' : 'Buy'}</h4>${buys.map(r => `<div class="ow3i p"><span>${h(r.n)}</span><b>${sg(r.d, 1)} %</b><span class="meta">≈ ${fx(Math.abs(r.eur) / 1e6, 2)} mln. €</span></div>`).join('')}</div></div>`
          + `<p style="margin-top:10px">${Lt ? 'Po pakeitimų skirtumas nuo indekso' : 'After the change, gap to benchmark'}: ${['m', 'r', 's'].map((k, i) => `${T.opC[i]} ${fx(o.b[k])} → <b>${fx(o.a[k])}</b> %`).join(' · ')}</p>`) + tip(T.opTip) + '</section>';
      // 4) visi fondai – suskleista
      const s4 = `<details class="ow3all"><summary><span class="ow3n">4</span>${Lt ? 'Palyginti visus fondus vienoje lentelėje' : 'Compare all funds in one table'}</summary>${all}${rg}${sc}${du}</details>`;
      const si = srcInfo(f, rd);
      const xb = `<div class="bar pfbar"><span class="meta">${Lt ? 'Fondo pozicijos' : 'Fund holdings'} ${dmy(OW.q)} · ${Lt ? 'indekso sudėtis' : 'index constituents'} ${dmy(BX(f).as_of)} · ${Lt ? 'grąžos iki' : 'returns to'} ${dmy(rd.d)}</span><button type="button" class="btn" id="ow2Xl" style="margin-left:auto">${T.xl}</button></div>`;
      box.dataset.xlsrc = si.lines.join('\n');
      box.innerHTML = xb + pick + si.html + s1 + s2 + s3 + s4;
      box.querySelectorAll('[data-ow3f]').forEach(b => b.addEventListener('click', () => { st.f = b.dataset.ow3f; const g = FA.find(x => x.c === st.f); st.pl = pl(g); setF(); save(); render(); }));
      box.querySelectorAll('[data-ow3t]').forEach(b => b.addEventListener('click', () => { st.t3 = b.dataset.ow3t; save(); render(); }));
      box.querySelectorAll('tr[data-owop]').forEach(tr => tr.addEventListener('click', () => { st.op = st.op || {}; st.op[tr.dataset.owop] = !st.op[tr.dataset.owop]; save(); render(); }));
      box.querySelectorAll('tr[data-ow2]').forEach(tr => tr.addEventListener('click', () => { st.f = tr.dataset.ow2; save(); render(); }));
      wireSegs(box, { ow2m: x => { st.cm = x === '1'; save(); render(); } });
      box.querySelector('#ow2Xl').addEventListener('click', () => xl(A));
      return;
    }
    box.dataset.xlsrc = srcInfo(f, rd).lines.join('\n');
    const nb = `<button type="button" class="btn" id="ow3New">${L() ? 'Nauja paprastesnė išvaizda' : 'New simpler view'}</button>`;
    box.innerHTML = bar.replace('</div>', nb + '</div>') + kp + all + ac + du + rg + sc + sk + op;
    if (typeof ecFold === 'function') ecFold(box.querySelector('#ow2K'));
    wireSegs(box, { ow2b: x => { st.band = +x; save(); render(); }, ow2s: x => { st.ss = +x; save(); render(); }, ow2m: x => { st.cm = x === '1'; save(); render(); }, ow2p: x => { st.pl = x; setF(); save(); render(); } });
    box.querySelectorAll('tr[data-owop]').forEach(tr => tr.addEventListener('click', () => { st.op = st.op || {}; st.op[tr.dataset.owop] = !st.op[tr.dataset.owop]; save(); render(); }));
    box.querySelector('#ow2F').addEventListener('change', e => { st.f = e.target.value; save(); render(); });
    box.querySelectorAll('tr[data-ow2]').forEach(tr => tr.addEventListener('click', () => { st.f = tr.dataset.ow2; save(); render(); }));
    box.querySelector('#ow2Xl').addEventListener('click', () => xl(A));
    box.querySelector('#ow3New').addEventListener('click', () => { st.v3 = true; save(); render(); });
  }

  /* ---------- Excel įrodymų failas: mėlyni pradiniai duomenys, visi rodikliai – formulės ---------- */
  function xl(A) {
    const T = TX(), Lt = L(), wb = XL.book(), inp = v => (v == null ? null : { v: +(+v).toFixed(4), s: 'in' });
    const col = i => { let s = ''; i++; while (i) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = (i - m - 1) / 26; } return s; };
    // Duomenys: eilutė – fondas; stulpeliai – pradiniai duomenys
    const cols = [['eq', Lt ? 'Fondas: akcijos, % turto' : 'Fund: equities, %', f => f.m.mix_eq], ['gov', 'Fund: Government bonds, %', f => (f.x || {}).bd_gov], ['ig', 'Fund: Investment grade, %', f => (f.x || {}).bd_ig],
      ['hy', 'Fund: High yield, %', f => (f.x || {}).bd_hy], ['em', 'Fund: EM Debt, %', f => (f.x || {}).bd_em], ['cash', Lt ? 'Fondas: pinigai, %' : 'Fund: cash, %', f => f.m.mix_cash],
      ['alt', Lt ? 'Fondas: alternatyvios + kita, %' : 'Fund: alternatives + other, %', f => (f.m.mix_alt || 0) + (f.m.mix_oth || 0)],
      ['alt0', Lt ? 'Fondas: alternatyvios (be „kita“), %' : 'Fund: alternatives (excl. other), %', f => f.m.mix_alt || 0],
      ['beq', Lt ? 'Indeksas: akcijos, %' : 'Benchmark: equities, %', f => f.saa[f.e] || 0], ...Object.entries(BONDS).map(([k, t]) => ['b' + k, `Benchmark: ${t}, %`, f => f.saa[t] || 0]),
      ...REG.map(k => ['r_' + k, (Lt ? 'Fondas: ' : 'Fund: ') + k + (Lt ? ', % akcijų' : ', % of equities'), f => f.reg[k] || 0]),
      ...REG.map(k => ['br_' + k, (Lt ? 'Indeksas: ' : 'Benchmark: ') + k + (Lt ? ', % akcijų' : ', % of equities'), f => (BX(f).region || {})[k] || 0]),
      ...SG.map(([n, k]) => ['s_' + k, (Lt ? 'Fondas: ' : 'Fund: ') + n, f => f.sec[k] || 0]),
      ...SG.map(([n, k]) => ['bs_' + k, (Lt ? 'Indeksas: ' : 'Benchmark: ') + n, f => (BX(f).sector || {})[k] || 0]),
      ['u0', Lt ? 'Fondo grąža YTD, %' : 'Fund return YTD, %', f => (f.r || {}).ytd_f], ['b0', Lt ? 'Indekso grąža YTD, %' : 'Benchmark return YTD, %', f => (f.r || {}).ytd_b],
      ['u1', Lt ? 'Fondo grąža 12 mėn., %' : 'Fund return 12 m, %', f => (f.r || {}).y1_f], ['b1', Lt ? 'Indekso grąža 12 mėn., %' : 'Benchmark return 12 m, %', f => (f.r || {}).y1_b],
      ['te', Lt ? 'Sekimo paklaida (36 mėn., žr. Rezultatai › Indekso sekimas), %' : 'Tracking error (36 m), %', f => (f.r || {}).te],
      ['dur', Lt ? 'Fondo obligacijų trukmė, m.' : 'Fund bond duration, y', f => (f.m.mix_bd || 0) >= 5 ? f.m.bd_dur : null], ['bdur', Lt ? 'Indekso obligacijų trukmė, m.' : 'Benchmark bond duration, y', f => { const w = vals(f); return w.dd == null ? null : w.bdur; }],
      ['bd', Lt ? 'Fondas: obligacijos, % turto' : 'Fund: bonds, %', f => f.m.mix_bd || 0], ...Object.entries(BONDS).map(([k, t]) => ['d' + k, `${t}: ${Lt ? 'trukmė, m. (įvertis)' : 'duration, y (estimate)'}`, f => OW.bench[t].bond.mod_dur]),
      ['st', Lt ? 'Akcijų lygmeniu (didžiausios pozicijos), %' : 'Stock level (largest positions), %', f => (f.x || {}).st_as_top]];
    const C = {}; cols.forEach((c, i) => { C[c[0]] = col(i + 1); });
    const d = [[{ v: Lt ? 'Pradiniai duomenys (mėlyni)' : 'Inputs (blue)', s: 'title' }],
      [{ v: (Lt ? 'Fondas – Morningstar pro fondus ir LB portfelis, ketvirčio pabaiga ' : 'Fund – Morningstar look-through and Bank of Lithuania portfolio, quarter end ') + OW.q + (Lt ? '; indeksas – SEB strategijos svoriai ir Solactive indeksų suminės dalys (data/bench_mix.csv); grąžos – vieneto vertės ir SEB skelbiamas indeksas.' : '; benchmark – SEB strategy weights and Solactive index aggregates; returns – unit values and SEB-published benchmark.'), s: 'note' }],
      [{ v: T.thF, s: 'hdr' }, ...cols.map(c => ({ v: c[1], s: 'hdr' }))]];
    A.forEach(({ f }) => d.push([fName(f), ...cols.map(c => inp(c[2](f)))]));
    const R0 = 4, rr = i => R0 + i, ref = (k, i) => `Duomenys!$${C[k]}$${rr(i)}`;
    // Visi fondai
    const s1 = [[{ v: T.allH, s: 'title' }], [{ v: T.allTip, s: 'note' }],
      [{ v: T.thF, s: 'hdr' }, { v: T.thAS, s: 'hdr' }, { v: T.thY, s: 'hdr' }, { v: T.th1, s: 'hdr' }, { v: T.thTE, s: 'hdr' }, { v: T.thEq.replace(' / ', ' − '), s: 'hdr' }, { v: T.thR, s: 'hdr' }, { v: T.thD, s: 'hdr' }, { v: T.thSt, s: 'hdr' }]];
    A.forEach(({ f }, i) => {
      const r = i;
      const asF = '(' + RG.map(([n, ks]) => `ABS(${ref('eq', r)}*(${ks.map(k => ref('r_' + k, r)).join('+')})/100-${ref('beq', r)}*(${ks.map(k => ref('br_' + k, r)).join('+')})/100)`).join('+')
        + ['gov', 'ig', 'hy', 'em'].map(k => `+ABS(${ref(k, r)}-${ref('b' + k, r)})`).join('') + `+ABS(${ref('cash', r)})+ABS(${ref('alt', r)}))/2`;
      const opt = (k1, k2) => `IF(OR(${ref(k1, r)}="",${ref(k2, r)}=""),"–",${ref(k1, r)}-${ref(k2, r)})`;
      s1.push([fName(f), { f: asF, z: '0.0', s: 'res' }, { f: opt('u0', 'b0'), z: '0.00', s: 'res' }, { f: opt('u1', 'b1'), z: '0.00', s: 'res' }, { f: `IF(${ref('te', r)}="","–",${ref('te', r)})`, z: '0.00', s: 'calc' },
        { f: `${ref('eq', r)}-${ref('beq', r)}`, z: '0.0', s: 'calc' }, { f: `${ref('eq', r)}+${ref('alt0', r)}-${ref('beq', r)}`, z: '0.0', s: 'res' },
        { f: opt('dur', 'bdur'), z: '0.00', s: 'calc' }, { f: `IF(${ref('st', r)}="","–",${ref('st', r)})`, z: '0.0', s: 'calc' }]);
    });
    // UW / N / OW lentelės – kiekvienam fondui: turto klasės, regionai, sektoriai
    const s2 = [[{ v: Lt ? 'Nukrypimai: fondas − indeksas (UW / N / OW)' : 'Deviations: fund − benchmark (UW / N / OW)', s: 'title' }],
      [{ v: Lt ? 'Neutrali riba, p. p.' : 'Neutral band, pp', s: 'b' }, inp(st.band), { v: Lt ? 'pakeiskite – būsenos persiskaičiuos' : 'change it – statuses recalculate', s: 'note' }],
      [{ v: T.thF, s: 'hdr' }, { v: Lt ? 'Pjūvis' : 'Cut', s: 'hdr' }, { v: Lt ? 'Eilutė' : 'Row', s: 'hdr' }, { v: T.thFund, s: 'hdr' }, { v: T.thIdx, s: 'hdr' }, { v: Lt ? 'Skirtumas, p. p.' : 'Difference, pp', s: 'hdr' }, { v: 'UW / N / OW', s: 'hdr' }]];
    const add = (fn, cut, n, a, b) => { const r = s2.length + 1; s2.push([fn, cut, n, { f: a, z: '0.00', s: 'calc' }, { f: b, z: '0.00', s: 'calc' }, { f: `D${r}-E${r}`, z: '0.00', s: 'calc' }, { f: `IF(ABS(F${r})<$B$2,"N",IF(F${r}>0,"OW","UW"))`, s: 'res' }]); };
    A.forEach(({ f }, i) => {
      AC.forEach(([k, n]) => add(fName(f), 'Asset Allocation', n, ref(k, i), k === 'eq' ? ref('beq', i) : k in BONDS ? ref('b' + k, i) : '0'));
      RG.forEach(([n, ks]) => add(fName(f), 'Regional Allocation', n, ks.map(k => ref('r_' + k, i)).join('+'), ks.map(k => ref('br_' + k, i)).join('+')));
      SG.forEach(([n, k]) => add(fName(f), 'Sector Allocation', n, ref('s_' + k, i), ref('bs_' + k, i)));
    });
    // Optimizatorius
    const s3 = [[{ v: T.opH, s: 'title' }], [{ v: T.opTip, s: 'note' }],
      [{ v: T.thF, s: 'hdr' }, { v: T.thAct, s: 'hdr' }, { v: T.thIns, s: 'hdr' }, { v: 'ISIN', s: 'hdr' }, { v: T.thNow, s: 'hdr' }, { v: T.thNew, s: 'hdr' }, { v: Lt ? 'Pokytis, p. p.' : 'Change, pp', s: 'hdr' }, { v: Lt ? 'Grynieji aktyvai, €' : 'Net assets, €', s: 'hdr' }, { v: Lt ? 'Suma, €' : 'Amount, €', s: 'hdr' }]];
    A.forEach(({ f }) => { const o = f.o; if (!o) return;
      o.tr.filter(r => Math.abs(r.d) >= 0.05).forEach(r => { const n = s3.length + 1;
        s3.push([fName(f), { f: `IF(G${n}<0,"${T.sell}","${T.buy}")`, s: 'calc' }, r.n, r.isin, inp(r.now), inp(r.new), { f: `F${n}-E${n}`, z: '0.00', s: 'calc' }, inp(o.tot), { f: `H${n}*G${n}/100`, z: '#,##0;[Red]-#,##0', s: 'res' }]); });
      s3.push([fName(f), { v: T.opAS, s: 'b' }, ['m', 'r', 's'].map((k, i) => `${T.opC[i]} ${fx(o.b[k])} → ${fx(o.a[k])} %`).join(' · ')]); s3.push([]); });
    const s4 = [[{ v: T.stH, s: 'title' }], [{ v: T.stTip, s: 'note' }],
      [{ v: T.thF, s: 'hdr' }, { v: Lt ? 'Indeksas' : 'Index', s: 'hdr' }, { v: T.thCo, s: 'hdr' }, { v: Lt ? 'Fonde, % akcijų' : 'Fund, % of equities', s: 'hdr' }, { v: Lt ? 'Indekse, % akcijų indekso' : 'Index, % of equity index', s: 'hdr' }, { v: Lt ? 'Skirtumas, p. p. (akcijose)' : 'Difference, pp (equities)', s: 'hdr' }, { v: '|' + T.thDS + '|', s: 'hdr' }, { v: Lt ? 'Akcijų dalis fonde, %' : 'Equities in fund, %', s: 'hdr' }, { v: Lt ? 'Akcijų indekso dalis lyg. indekse, %' : 'Equity index in benchmark, %', s: 'hdr' }, { v: Lt ? 'Fonde, % viso turto' : 'Fund, % of assets', s: 'hdr' }, { v: Lt ? 'Indekse, % viso turto' : 'Benchmark, % of assets', s: 'hdr' }, { v: Lt ? 'Skirtumas, p. p. (viso turto)' : 'Difference, pp (assets)', s: 'hdr' }]];
    A.forEach(({ f }, i) => (f.st || []).forEach(([n, a, b]) => { const r = s4.length + 1; s4.push([fName(f), f.e, n, inp(a), inp(b), { f: `D${r}-E${r}`, z: '0.00', s: 'calc' }, { f: `ABS(F${r})`, z: '0.00', s: 'calc' }, { f: ref('eq', i), z: '0.0', s: 'calc' }, { f: ref('beq', i), z: '0.0', s: 'calc' }, { f: `D${r}*H${r}/100`, z: '0.000', s: 'res' }, { f: `E${r}*I${r}/100`, z: '0.000', s: 'res' }, { f: `J${r}-K${r}`, z: '0.000', s: 'calc' }]); }));
    const s4n = s4.length;
    s4.push([]); s4.push([{ v: Lt ? 'Active share didžiausiose pozicijose (½ · Σ |skirtumas|), %' : 'Active share in the largest positions (½ · Σ |difference|), %', s: 'b' }]);
    A.forEach(({ f }) => { if ((f.st || []).length) s4.push([fName(f), '', '', '', '', '', { f: 'SUMIFS($G$4:$G$' + s4n + ',$A$4:$A$' + s4n + ',"' + fName(f) + '")/2', z: '0.00', s: 'res' }]); });
    // sąlyginis formatavimas Excel'yje – tos pačios spalvos kaip svetainėje, persiskaičiuoja pakeitus duomenis
    const SEQ = ['FFFFFF', 'F2B880'], DIV = ['E8907A', 'FFFFFF', '7FC59A'];
    const okR = ['OW', 'Buy', 'Pirkti'], badR = ['UW', 'Sell', 'Parduoti'];
    const eqCf = ref => [...okR.map(x => ({ ref, eq: '"' + x + '"', fill: 'DCEFE4', font: '1F6B43' })), ...badR.map(x => ({ ref, eq: '"' + x + '"', fill: 'F6E0D8', font: '9A3B22' }))];
    const e1 = 3 + A.length, r1 = c => `${c}4:${c}${e1}`;
    // Šaltiniai ir tikros datos – pirmas lapas (savininkas 2026-12-18: Excel'yje nebuvo šaltinių ir datų)
    const s0 = [[{ v: Lt ? 'Iš kur duomenys ir kokiai dienai' : 'Data sources and dates', s: 'title' }],
      [{ v: Lt ? `Failas atsisiųstas ${new Date().toISOString().slice(0, 10)}, bet duomenys – ne šios dienos: kiekvieno šaltinio data nurodyta žemiau.` : `File downloaded ${new Date().toISOString().slice(0, 10)}, but the data is not from that day: each source's date is shown below.`, s: 'note' }], []];
    A.forEach(({ f }) => { const si = srcInfo(f, f.r || {}); s0.push([{ v: fName(f), s: 'hdr' }, { v: '', s: 'hdr' }]); si.rows.forEach(([k, v]) => s0.push([{ v: k, s: 'b' }, { v, s: 'note' }]));
      if (si.warn) s0.push([{ v: Lt ? 'Svarbu' : 'Important', s: 'b' }, { v: si.warn, s: 'note' }]); s0.push([]); });
    XL.sheet(wb, Lt ? 'Šaltiniai' : 'Sources', s0, { cols: [24, 140] });
    XL.sheet(wb, Lt ? 'Visi fondai' : 'All funds', s1, { cols: [30, 14, 14, 14, 12, 14, 14, 12, 14], freeze: { r: 3 },
      cf: [{ ref: r1('B'), scale: SEQ }, { ref: r1('E'), scale: SEQ }, { ref: r1('I'), scale: SEQ }, ...['C', 'D', 'F', 'G', 'H'].map(c => ({ ref: r1(c), scale: DIV, mid: 0 }))] });
    // Trukmė: indekso trukmė = Σ svoris × trukmė / Σ svoriai; jautrumas = dalis × trukmė / 100
    const s6 = [[{ v: T.dH, s: 'title' }], [{ v: T.dTip, s: 'note' }], [{ v: T.thF, s: 'hdr' }, { v: Lt ? 'Obligacijos fonde, %' : 'Bonds in fund, %', s: 'hdr' }, { v: Lt ? 'Obligacijos indekse, %' : 'Bonds in benchmark, %', s: 'hdr' }, ...T.dTh.slice(1).map(x => ({ v: x, s: 'hdr' }))]];
    A.forEach(({ f }, i) => { const n = s6.length + 1, K = Object.keys(BONDS), bsum = K.map(k => ref('b' + k, i)).join('+');
      s6.push([fName(f), { f: ref('bd', i), z: '0.0', s: 'calc' }, { f: bsum, z: '0.0', s: 'calc' }, { f: `IF(B${n}<5,"–",${ref('dur', i)})`, z: '0.00', s: 'calc' },
        { f: `IF(B${n}<5,"–",(${K.map(k => ref('b' + k, i) + '*' + ref('d' + k, i)).join('+')})/C${n})`, z: '0.00', s: 'calc' }, { f: `IF(B${n}<5,"–",D${n}-E${n})`, z: '0.00', s: 'res' },
        { f: `IF(B${n}<5,"–",B${n}*D${n}/100)`, z: '0.00', s: 'calc' }, { f: `IF(B${n}<5,"–",C${n}*E${n}/100)`, z: '0.00', s: 'calc' }, { f: `IF(B${n}<5,"–",G${n}-H${n})`, z: '0.00', s: 'res' }]); });
    XL.sheet(wb, Lt ? 'Trukmė' : 'Duration', s6, { cols: [30, 14, 14, 14, 14, 14, 14, 14, 16], freeze: { r: 3 }, cf: [{ ref: `F4:F${s6.length}`, scale: DIV, mid: 0 }, { ref: `I4:I${s6.length}`, scale: DIV, mid: 0 }] });
    XL.sheet(wb, 'UW N OW', s2, { cols: [30, 20, 26, 12, 12, 14, 12], freeze: { r: 3 }, cf: [{ ref: `F4:F${s2.length}`, scale: DIV, mid: 0 }, ...eqCf(`G4:G${s2.length}`)] });
    XL.sheet(wb, Lt ? 'Optimizatorius' : 'Optimizer', s3, { cols: [28, 12, 56, 16, 12, 12, 12, 16, 16], freeze: { r: 3 }, cf: [{ ref: `I4:I${s3.length}`, scale: DIV, mid: 0 }, ...eqCf(`B4:B${s3.length}`)] });
    // Obligacijos pagal emitentą (tools/ow_bonds.py)
    const s7 = [[{ v: Lt ? 'Obligacijos pagal emitentą: fondas ir indeksas, % viso fondo turto' : 'Bonds by issuer: fund and benchmark, % of total assets', s: 'title' }],
      [{ v: Lt ? 'Šaltinis: fondas – LB ketvirčio portfelis ir Morningstar 100 didžiausių obligacijų fondų pozicijų (valstybės pagal šalį perskaičiuotos visai ETF obligacijų daliai, įmonės – tik matomos); indeksas – Solactive obligacijų indeksų sudėtis × svoris SEB strategijoje.' : 'Source: fund – Bank of Lithuania portfolio and Morningstar top 100 of bond funds; benchmark – Solactive bond index constituents × SEB strategy weight.', s: 'note' }],
      [{ v: T.thF, s: 'hdr' }, { v: Lt ? 'Rūšis' : 'Kind', s: 'hdr' }, { v: Lt ? 'Šalis / emitentas' : 'Country / issuer', s: 'hdr' }, { v: Lt ? 'Fonde, % turto' : 'Fund, % of assets', s: 'hdr' }, { v: Lt ? 'Indekse, % turto' : 'Benchmark, % of assets', s: 'hdr' }, { v: Lt ? 'Skirtumas, p. p.' : 'Difference, pp', s: 'hdr' }]];
    A.forEach(({ f }) => (f.bd || []).filter(r => r[0] !== 'meta').forEach(r => { const n = s7.length + 1;
      s7.push([fName(f), r[0] === 'gov' ? (Lt ? 'Valstybė' : 'Government') : (Lt ? 'Įmonė' : 'Corporate'), r[0] === 'gov' ? r[1] : r[2], inp(r[3]), inp(r[4]), { f: `D${n}-E${n}`, z: '0.000', s: 'res' }]); }));
    XL.sheet(wb, Lt ? 'Obligacijos' : 'Bonds', s7, { cols: [28, 12, 40, 13, 13, 13, 15, 15], freeze: { r: 3 }, cf: [{ ref: `F4:F${s7.length}`, scale: DIV, mid: 0 }] });
    XL.sheet(wb, Lt ? 'Akcijos' : 'Stocks', s4, { cols: [28, 10, 36, 12, 12, 14, 14, 12, 14, 13, 13, 14, 13, 13], freeze: { r: 3 }, cf: [{ ref: `F4:F${s4n}`, scale: DIV, mid: 0 }, { ref: `L4:L${s4n}`, scale: DIV, mid: 0 }] });
    const s5 = [[{ v: Lt ? 'Kas sudaro turto klases (pozicijos, % fondo turto)' : 'What makes up the asset classes (positions, % of fund assets)', s: 'title' }],
      [{ v: (Lt ? 'Šaltinis: LB ketvirčio portfelis ' : 'Source: Bank of Lithuania quarterly portfolio ') + OW.q + (Lt ? ' × Morningstar turto klasių dalys ETF/fonduose; * – tiesioginės pozicijos.' : ' × Morningstar asset-class shares in ETFs/funds; * – direct holdings.'), s: 'note' }],
      [{ v: T.thF, s: 'hdr' }, { v: 'Asset Allocation', s: 'hdr' }, { v: T.thIns, s: 'hdr' }, { v: Lt ? '% fondo turto' : '% of fund assets', s: 'hdr' }]];
    A.forEach(({ f }) => AC.forEach(([k, n]) => (((f.o || {}).cp || {})[k] || []).forEach(([nm, x]) => s5.push([fName(f), n, nm, inp(x)]))));
    const s5n = s5.length;
    s5.push([]); s5.push([{ v: Lt ? 'Sumos (SUMIFS)' : 'Totals (SUMIFS)', s: 'b' }]);
    A.forEach(({ f }) => AC.forEach(([k, n]) => { if ((((f.o || {}).cp || {})[k] || []).length) s5.push([fName(f), n, '', { f: 'SUMIFS($D$4:$D$' + s5n + ',$A$4:$A$' + s5n + ',"' + fName(f) + '",$B$4:$B$' + s5n + ',"' + n + '")', z: '0.00', s: 'res' }]); }));
    XL.sheet(wb, Lt ? 'Sudėtis' : 'Composition', s5, { cols: [28, 20, 60, 14], freeze: { r: 3 } });
    XL.sheet(wb, 'Duomenys', d, { cols: [30, ...cols.map(() => 14)], freeze: { r: 3, c: 1 } });
    XL.save(wb, `SEB_${st.pl}_nukrypimai_santrauka_${OW.q}.xlsx`);
  }
  const old = window.renderOw;
  window.renderOw = () => { if (old) old(); render(); };
  render();
})();
