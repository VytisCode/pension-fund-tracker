/* ---------- „Baltija ir pasaulis“ (Šalių palyginimas): Lietuva, Latvija ir Estija tarp Europos ir pasaulio šalių pagal OECD pensijų
   statistiką (savininkas 2026-12-01: „pasilyginti su Baltija, bet atskirai ir su Europa ar pasauliu … vienas didelis skaičius,
   interaktyvios kortelės, kad naršant atkreiptų dėmesį“). Duomenys – OECDD (oecd.py → docs/data_oecd.js, šaltinis
   tools/fetch_oecd.py, OECD Data Explorer, CC BY 4.0). Įkeliama tik atidarius skirtuką (baltic.js renderWd).
   Teiginiai – tik tai, ką rodo OECD skaičiai: jokių priežasčių („todėl, kad…“), lyginama ta pati OECD sąvoka visose šalyse. */
const WD = { g: 'eu', c: 'LT', y: null };
const WDS = {
  lt: { qa: 'Kurią vietą užima tarp šalių?', t: 'Baltija ir pasaulis', l: 'Kaip Lietuvos, Latvijos ir Estijos kaupiamosios pensijos atrodo tarp Europos ir pasaulio šalių – pagal OECD duomenis, kuriais remiasi OECD „Pensions Outlook“ ir „Pension Markets in Focus“ leidiniai. OECD duomenis skelbia kartą per metus (lapkritį–gruodį), svetainė juos paima pati.',
    g: { bal: 'Baltija', eu: 'Europa', world: 'Pasaulis' }, gN: { bal: 'Baltijos šalių', eu: 'Europos šalių', world: 'pasaulio šalių' }, ey: 'pasaulyje',
    heroQ: 'Kiek pensijai sukaupta, palyginti su šalies ekonomika?', heroS: (c, med, top, tv) => `${c}: tiek BVP sudaro kaupiamųjų pensijų turtas. Mediana – ${med}, daugiausiai – ${top} (${tv}).`,
    rank: (r, n, g) => `${r} vieta iš ${n} ${g}`, med: 'mediana', yr: 'Metai', focus: 'Šalis',
    q: { a: 'Kiek pensijai sukaupta, palyginti su ekonomika?', gr: 'Kaip keitėsi per 10 metų?', eq: 'Kokia turto dalis investuota į akcijas?', ic: 'Kiek kainuoja investavimas?', nrr: 'Kokią atlyginimo dalį pakeis pensija?', br: 'Kiek išmokama, palyginti su įmokomis?' },
    u: { a: '% BVP', pp: 'p. p.', eq: '% turto', ic: '% turto per metus', nrr: '% atlyginimo', br: '% įmokų' },
    s: { a: 'pensijų turtas, % BVP', gr: (y0, y1) => `pokytis ${y0}–${y1}, procentiniais punktais`, eq: 'akcijos, įskaitant per investicinius fondus', ic: 'investavimo išlaidos, % turto', nrrM: 'tik privaloma sistema', nrrV: 'su savanoriška', br: 'išmokos ÷ įmokos per metus' },
    nd: c => `${c}: OECD šių duomenų neturi`, old: y => `(${y} m. duomenys)`, lower: 'mažiau – geriau taupančiam', none: 'Pasirinktoje grupėje šių duomenų nėra.',
    info: {
      a: 'OECD „lėšos, skirtos pensijai“ (assets earmarked for retirement): visas kaupiamųjų pensijų turtas – pensijų fondai, pensijų draudimo sutartys ir kt. – metų pabaigoje, % tų metų BVP. Lietuvoje tai II ir III pakopa. Rodo, kiek sukaupta, bet ne kokia bus pensija. Mediana – vidurinė grupės šalies reikšmė.',
      gr: 'Pensijų turto ir BVP santykio pokytis per 10 metų, procentiniais punktais (OECD duomenys). Linijos – Baltijos šalys ir pasirinktos grupės mediana kiekvienais metais.',
      eq: 'Pensijų fondų turto dalis akcijose, įskaitant akcijas per investicinius fondus (OECD turto paskirstymo duomenys: tiesioginės akcijos + investicinių fondų akcijų dalis) ÷ visos investicijos. Šalys, kurios investicinių fondų turinio neišskaido, nerodomos – kitaip jų dalis būtų per maža.',
      ic: 'OECD: investavimo išlaidos per metus, % turto (visos kaupiamosios pensijos). Tai ne valdymo mokestis, kurį mato dalyvis, ir šalys jas skaičiuoja nevienodai – lyginti atsargiai.',
      nrr: 'OECD „Pensions at a Glance“: grynoji pakeitimo norma – kokią atlyginimo prieš pensiją dalį (po mokesčių) gaus vidutinį atlyginimą gaunantis vyras, pradėjęs dirbti 22 m. ir dirbęs visą karjerą pagal dabartines taisykles. „Tik privaloma“ – valstybinė ir privaloma kaupiamoji pensija; „su savanoriška“ – kartu su savanoriškomis schemomis (Lietuvoje – II pakopa, nes nuo 2019 m. į ją įtraukiama automatiškai, bet galima atsisakyti). Tai teorinis modelis, ne tikrų pensijų vidurkis.',
      br: 'OECD: visų kaupiamųjų pensijų išmokos per metus ÷ įmokos per metus (abi sumos tos pačios šalies valiuta). Mažiau nei 100 % – per metus įmokėta daugiau nei išmokėta; tai rodo sistemos amžių, ne gerumą.' },
    src: 'Šaltinis: OECD Data Explorer (Global Pension Statistics, Pensions at a Glance), licencija CC BY 4.0. Šalių pavadinimai ir grupės – mūsų.', rep: 'OECD leidiniai', xl: 'Visi duomenys – Excel', xlS: 'Duomenys', xlM: 'Mediana', xlR: 'Vieta', cntry: 'Šalis', load: 'Įkeliama…' },
  en: { qa: 'Where does it rank among countries?', t: 'Baltics and the world', l: 'How the funded pensions of Lithuania, Latvia and Estonia compare with European and world countries – using the OECD data behind the OECD “Pensions Outlook” and “Pension Markets in Focus” reports. The OECD publishes them once a year (November–December); the site picks them up automatically.',
    g: { bal: 'Baltics', eu: 'Europe', world: 'World' }, gN: { bal: 'Baltic countries', eu: 'European countries', world: 'countries worldwide' }, ey: 'in the world',
    heroQ: 'How much is saved for retirement relative to the economy?', heroS: (c, med, top, tv) => `${c}: funded pension assets as a share of GDP. Median – ${med}, highest – ${top} (${tv}).`,
    rank: (r, n, g) => `${r} of ${n} ${g}`, med: 'median', yr: 'Year', focus: 'Country',
    q: { a: 'How much is saved relative to the economy?', gr: 'How did it change in 10 years?', eq: 'What share of assets is in equities?', ic: 'How much does investing cost?', nrr: 'What share of earnings will the pension replace?', br: 'How much is paid out relative to contributions?' },
    u: { a: '% of GDP', pp: 'pp', eq: '% of assets', ic: '% of assets a year', nrr: '% of earnings', br: '% of contributions' },
    s: { a: 'pension assets, % of GDP', gr: (y0, y1) => `change ${y0}–${y1}, percentage points`, eq: 'equities, including via investment funds', ic: 'investment expenses, % of assets', nrrM: 'mandatory only', nrrV: 'with voluntary', br: 'benefits ÷ contributions in a year' },
    nd: c => `${c}: no OECD data`, old: y => `(${y} data)`, lower: 'lower is better for savers', none: 'No such data in the selected group.',
    info: {
      a: 'OECD “assets earmarked for retirement”: all funded pension assets – pension funds, pension insurance contracts and others – at year end, % of that year’s GDP. In Lithuania these are pillars II and III. It shows how much has been saved, not how large pensions will be. Median – the middle country of the group.',
      gr: 'Change in pension assets to GDP over 10 years, percentage points (OECD data). Lines – the Baltic countries and the median of the selected group in each year.',
      eq: 'Share of pension fund assets in equities, including equities held via investment funds (OECD asset allocation: direct equities + equity part of investment funds) ÷ total investment. Countries that do not break down investment funds are not shown, otherwise their share would be understated.',
      ic: 'OECD: investment expenses in a year, % of assets (all funded pensions). This is not the management fee a member sees, and countries measure it differently – compare with care.',
      nrr: 'OECD “Pensions at a Glance”: net replacement rate – the share of pre-retirement earnings (after tax) an average-wage man will receive, entering work at 22 with a full career under today’s rules. “Mandatory only” – state and mandatory funded pensions; “with voluntary” – including voluntary schemes (in Lithuania pillar II, since 2019 auto-enrolment with opt-out). It is a theoretical model, not the average of actual pensions.',
      br: 'OECD: benefits paid by all funded pensions in a year ÷ contributions in a year (both in national currency). Below 100% – more paid in than paid out that year; this reflects the system’s age, not its quality.' },
    src: 'Source: OECD Data Explorer (Global Pension Statistics, Pensions at a Glance), licence CC BY 4.0. Country names and groups – ours.', rep: 'OECD reports', xl: 'All data – Excel', xlS: 'Data', xlM: 'Median', xlR: 'Rank', cntry: 'Country', load: 'Loading…' },
  lv: { qa: 'Kādā vietā tā ierindojas starp valstīm?', t: 'Baltija un pasaule', l: 'Kā Lietuvas, Latvijas un Igaunijas fondētās pensijas izskatās Eiropas un pasaules valstu vidū – pēc OECD datiem, uz kuriem balstās OECD “Pensions Outlook” un “Pension Markets in Focus”. OECD tos publicē reizi gadā (novembrī–decembrī); vietne tos ielādē automātiski.',
    g: { bal: 'Baltija', eu: 'Eiropa', world: 'Pasaule' }, gN: { bal: 'Baltijas valstīm', eu: 'Eiropas valstīm', world: 'pasaules valstīm' }, ey: 'pasaulē',
    heroQ: 'Cik pensijai uzkrāts attiecībā pret ekonomiku?', heroS: (c, med, top, tv) => `${c}: tik lielu IKP daļu veido fondēto pensiju aktīvi. Mediāna – ${med}, visvairāk – ${top} (${tv}).`,
    rank: (r, n, g) => `${r}. vieta no ${n} ${g}`, med: 'mediāna', yr: 'Gads', focus: 'Valsts',
    q: { a: 'Cik uzkrāts attiecībā pret ekonomiku?', gr: 'Kā tas mainījies 10 gados?', eq: 'Kāda aktīvu daļa ieguldīta akcijās?', ic: 'Cik maksā ieguldīšana?', nrr: 'Kādu algas daļu aizstās pensija?', br: 'Cik izmaksā attiecībā pret iemaksām?' },
    u: { a: '% no IKP', pp: 'pp', eq: '% no aktīviem', ic: '% no aktīviem gadā', nrr: '% no algas', br: '% no iemaksām' },
    s: { a: 'pensiju aktīvi, % no IKP', gr: (y0, y1) => `izmaiņa ${y0}–${y1}, procentpunkti`, eq: 'akcijas, ieskaitot caur ieguldījumu fondiem', ic: 'ieguldīšanas izdevumi, % no aktīviem', nrrM: 'tikai obligātā sistēma', nrrV: 'ar brīvprātīgo', br: 'izmaksas ÷ iemaksas gadā' },
    nd: c => `${c}: OECD datu nav`, old: y => `(${y}. g. dati)`, lower: 'mazāk – labāk krājējam', none: 'Izvēlētajā grupā šo datu nav.',
    info: {
      a: 'OECD “pensijai paredzētie aktīvi”: visi fondēto pensiju aktīvi – pensiju fondi, pensiju apdrošināšanas līgumi u. c. – gada beigās, % no tā gada IKP. Latvijā tie ir 2. un 3. līmenis. Rāda, cik uzkrāts, nevis cik liela būs pensija. Mediāna – grupas vidējā valsts.',
      gr: 'Pensiju aktīvu un IKP attiecības izmaiņa 10 gados, procentpunktos (OECD dati). Līnijas – Baltijas valstis un izvēlētās grupas mediāna katrā gadā.',
      eq: 'Pensiju fondu aktīvu daļa akcijās, ieskaitot akcijas caur ieguldījumu fondiem (OECD aktīvu sadalījums) ÷ visi ieguldījumi. Valstis, kas ieguldījumu fondus nesadala, netiek rādītas.',
      ic: 'OECD: ieguldīšanas izdevumi gadā, % no aktīviem. Tā nav dalībnieka redzamā pārvaldīšanas komisija, un valstis tos uzskaita atšķirīgi – salīdzināt uzmanīgi.',
      nrr: 'OECD “Pensions at a Glance”: neto aizstājības koeficients – kādu algas daļu pirms pensijas (pēc nodokļiem) saņems vīrietis ar vidējo algu, sācis strādāt 22 gados un strādājis visu karjeru pēc pašreizējiem noteikumiem. Teorētisks modelis, nevis faktisko pensiju vidējais.',
      br: 'OECD: visu fondēto pensiju izmaksas gadā ÷ iemaksas gadā (abas nacionālajā valūtā). Mazāk par 100 % – gadā iemaksāts vairāk nekā izmaksāts; tas atspoguļo sistēmas vecumu, nevis kvalitāti.' },
    src: 'Avots: OECD Data Explorer (Global Pension Statistics, Pensions at a Glance), licence CC BY 4.0. Valstu nosaukumi un grupas – mūsu.', rep: 'OECD izdevumi', xl: 'Visi dati – Excel', xlS: 'Dati', xlM: 'Mediāna', xlR: 'Vieta', cntry: 'Valsts', load: 'Ielādē…' },
  et: { qa: 'Mitmendal kohal see riikide seas on?', t: 'Baltikum ja maailm', l: 'Kuidas Leedu, Läti ja Eesti kogumispensionid paistavad Euroopa ja maailma riikide seas – OECD andmete järgi, millele tuginevad OECD “Pensions Outlook” ja “Pension Markets in Focus”. OECD avaldab need kord aastas (novembris–detsembris); leht võtab need ise.',
    g: { bal: 'Baltikum', eu: 'Euroopa', world: 'Maailm' }, gN: { bal: 'Balti riigist', eu: 'Euroopa riigist', world: 'riigist maailmas' }, ey: 'maailmas',
    heroQ: 'Kui palju on pensioniks kogutud võrreldes majandusega?', heroS: (c, med, top, tv) => `${c}: nii suure osa SKP-st moodustab kogumispensionide vara. Mediaan – ${med}, kõige rohkem – ${top} (${tv}).`,
    rank: (r, n, g) => `${r}. koht ${n} ${g} hulgas`, med: 'mediaan', yr: 'Aasta', focus: 'Riik',
    q: { a: 'Kui palju on kogutud võrreldes majandusega?', gr: 'Kuidas muutus 10 aastaga?', eq: 'Kui suur osa varast on aktsiates?', ic: 'Kui palju investeerimine maksab?', nrr: 'Kui suure osa palgast pension asendab?', br: 'Kui palju makstakse välja võrreldes sissemaksetega?' },
    u: { a: '% SKP-st', pp: 'pp', eq: '% varast', ic: '% varast aastas', nrr: '% palgast', br: '% sissemaksetest' },
    s: { a: 'pensionivara, % SKP-st', gr: (y0, y1) => `muutus ${y0}–${y1}, protsendipunktid`, eq: 'aktsiad, sh investeerimisfondide kaudu', ic: 'investeerimiskulud, % varast', nrrM: 'ainult kohustuslik süsteem', nrrV: 'koos vabatahtlikuga', br: 'väljamaksed ÷ sissemaksed aastas' },
    nd: c => `${c}: OECD andmed puuduvad`, old: y => `(${y}. a andmed)`, lower: 'vähem – parem kogujale', none: 'Valitud rühmas need andmed puuduvad.',
    info: {
      a: 'OECD “pensioniks kogutud vara”: kogu kogumispensionide vara – pensionifondid, pensionikindlustuslepingud jm – aasta lõpus, % selle aasta SKP-st. Eestis on need II ja III sammas. Näitab, kui palju on kogutud, mitte kui suur tuleb pension. Mediaan – rühma keskmine riik.',
      gr: 'Pensionivara ja SKP suhte muutus 10 aastaga, protsendipunktides (OECD andmed). Jooned – Balti riigid ja valitud rühma mediaan igal aastal.',
      eq: 'Pensionifondide vara osa aktsiates, sh investeerimisfondide kaudu (OECD varajaotus) ÷ kõik investeeringud. Riike, kes investeerimisfonde ei jaota, ei näidata.',
      ic: 'OECD: investeerimiskulud aastas, % varast. See ei ole osaleja nähtav valitsemistasu ja riigid arvestavad seda erinevalt – võrrelda ettevaatlikult.',
      nrr: 'OECD “Pensions at a Glance”: netoasendusmäär – kui suure osa pensionieelsest palgast (pärast makse) saab keskmise palgaga mees, kes alustas tööd 22-aastaselt ja töötas kogu karjääri praeguste reeglite järgi. Teoreetiline mudel, mitte tegelike pensionide keskmine.',
      br: 'OECD: kõigi kogumispensionide väljamaksed aastas ÷ sissemaksed aastas (mõlemad riigi valuutas). Alla 100% – aastas maksti sisse rohkem kui välja; see peegeldab süsteemi vanust, mitte kvaliteeti.' },
    src: 'Allikas: OECD Data Explorer (Global Pension Statistics, Pensions at a Glance), litsents CC BY 4.0. Riikide nimed ja rühmad – meie.', rep: 'OECD väljaanded', xl: 'Kõik andmed – Excel', xlS: 'Andmed', xlM: 'Mediaan', xlR: 'Koht', cntry: 'Riik', load: 'Laadimine…' } };
const W = () => WDS[ulang] || WDS[lang] || WDS.en;
const WD_REP = [['OECD Pensions Outlook 2026', 'https://www.oecd.org/en/publications/oecd-pensions-outlook-2026_534da97b.html'], ['Pension Markets in Focus', 'https://www.oecd.org/en/publications/serials/pension-markets-in-focus_g1g72a9a.html'],
  ['Pensions at a Glance', 'https://www.oecd.org/en/publications/serials/pensions-at-a-glance_19991363.html'], ['OECD Data Explorer', 'https://data-explorer.oecd.org/']];
const BAL = ['LT', 'LV', 'EE'], BCOL = { LT: 'var(--s6)', LV: 'var(--s4)', EE: 'var(--s1)' };
const wdOther = 'color-mix(in srgb, var(--text-3) 42%, transparent)';
let wdDN = null;
const wdName = k => { try { wdDN = wdDN && wdDN.l === ulang ? wdDN : { l: ulang, f: new Intl.DisplayNames([ulang], { type: 'region' }) }; return wdDN.f.of(k) || k; } catch (e) { return k; } };
const wdFlag = k => /^[A-Z]{2}$/.test(k) && k !== 'XK' ? String.fromCodePoint(...[...k].map(c => 0x1F1E6 + c.charCodeAt(0) - 65)) : '';
const wdNum = (v, p = 1) => v == null ? '–' : (v < 0 ? '−' : '') + num(Math.abs(v), p);
const wdMed = a => { const s = a.filter(v => v != null).sort((x, y) => x - y), n = s.length; return n ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : null; };
function wdGroup(g) { const C = OECDD.c; return g === 'bal' ? BAL.filter(k => C[k]) : g === 'eu' ? OECDD.europe : Object.keys(C); }
const wdYi = y => y - OECDD.y[0];
function wdAt(k, s, y, back = 0) {                       // reikšmė metais y; Baltijos šalims – naujausia ne senesnė nei y−back
  const d = OECDD.c[k] && OECDD.c[k][s]; if (!d) return null;
  for (let i = wdYi(y); i >= 0 && i >= wdYi(y) - back; i--) if (d[i] != null) return [d[i], OECDD.y[i]];
  return null;
}
function wdRows(s, y, g) {                              // [[šalis, reikšmė, metai]] grupėje; Baltijos šalys visada, jei yra (iki 3 m. senumo)
  const ks = new Set([...wdGroup(g), ...BAL]);
  return [...ks].map(k => { const v = wdAt(k, s, y, BAL.includes(k) ? 3 : 0); return v ? [k, v[0], v[1]] : null; }).filter(Boolean);
}
function wdLastYear(s) { const ys = OECDD.y; for (let i = ys.length - 1; i >= 0; i--) if (BAL.some(k => OECDD.c[k] && OECDD.c[k][s] && OECDD.c[k][s][i] != null)) return ys[i]; return ys[ys.length - 1]; }
const wdLab = (k, yr, y) => `${wdFlag(k)} ${wdName(k)}${yr !== y ? ' ' + W().old(yr) : ''}`;
function wdBars(rows, y, u, asc) {                      // visos eilutės (kortelėje – slinkimas), Baltijos šalys paryškintos
  const r = rows.slice().sort((a, b) => asc ? a[1] - b[1] : b[1] - a[1]);
  return ecBars(r.map(([k, v, yr]) => [wdLab(k, yr, y), BAL.includes(k) ? BCOL[k] : wdOther, v, `${wdNum(v, v < 10 && u !== 'a' ? 2 : 1)} %`, k === WD.c, v]));
}
function wdRank(rows, k, asc) { const r = rows.slice().sort((a, b) => asc ? a[1] - b[1] : b[1] - a[1]); return r.findIndex(x => x[0] === k) + 1; }
function wdSeg(name, opts, cur) { return `<div class="seg wdseg" role="group" data-wd="${name}">${opts.map(([k, lab]) => `<button type="button" data-k="${k}" aria-pressed="${k === cur}">${lab}</button>`).join('')}</div>`; }

/* Didysis skaičius viršuje: pasirinktos šalies turtas % BVP, vieta grupėje ir „juosta“ – visos grupės šalys pagal reikšmę */
function wdHero() {
  const t = W(), y = WD.y, rows = wdRows('a', y, WD.g), me = rows.find(r => r[0] === WD.c), grp = rows.filter(r => wdGroup(WD.g).includes(r[0]) && r[2] === y);
  const med = wdMed(grp.map(r => r[1])), top = grp.slice().sort((a, b) => b[1] - a[1])[0], rk = me ? wdRank(grp.concat(grp.some(r => r[0] === WD.c) ? [] : [me]), WD.c) : 0;
  const n = grp.length + (me && !grp.some(r => r[0] === WD.c) ? 1 : 0);
  const mx = Math.max(...rows.map(r => r[1]), 1), X = v => Math.sqrt(v / mx) * 100;     // kvadratinė šaknis – kad 0–20 % šalys neliptų viena prie kitos
  let lastLo = -99, lo2 = false;                           // kitų Baltijos šalių etiketės – po juosta; arti viena kitos – žemiau
  const dots = rows.slice().sort((a, b) => a[1] - b[1]).map(([k, v, yr]) => { const b = BAL.includes(k);
    if (b && k !== WD.c) { lo2 = X(v) - lastLo < 14 && !lo2; lastLo = X(v); }
    return `<span class="wddot${b ? ' b' : ''}${k === WD.c ? ' me' : ''}${b && k !== WD.c && lo2 ? ' lo2' : ''}" style="left:${X(v).toFixed(2)}%;${b ? `--c:${BCOL[k]}` : ''}" title="${hEsc(wdName(k))}: ${wdNum(v)} %${yr !== y ? ' ' + t.old(yr) : ''}">${b ? `<em>${wdFlag(k)} ${wdNum(v)} %</em>` : ''}</span>`; }).join('');
  const ys = OECDD.y.filter(v => v >= 2010 && v <= wdLastYear('a'));
  return `<section class="wdhero">
    <div class="wdtop"><span class="ey">${hEsc(wdName(WD.c)).toUpperCase()} · ${hEsc(t.ey).toUpperCase()} · OECD · ${y}</span>
      ${wdSeg('c', BAL.filter(k => OECDD.c[k]).map(k => [k, `${wdFlag(k)} ${wdName(k)}`]), WD.c)}${wdSeg('g', ['bal', 'eu', 'world'].map(k => [k, t.g[k]]), WD.g)}</div>
    <h2 class="wdq">${hEsc(t.heroQ)}</h2>
    <div class="wdbig"><b data-to="${me ? me[1] : ''}">${me ? wdNum(me[1]) : '–'}</b><span>%</span>${me && WD.g !== 'bal' ? `<i class="wdrank">${hEsc(t.rank(rk, n, t.gN[WD.g]))}</i>` : ''}</div>
    <p class="wdsay">${me && top ? hEsc(t.heroS(wdName(WD.c), `${wdNum(med)} %`, wdName(top[0]), `${wdNum(top[1])} %`)) : ''}</p>
    <div class="wdstrip" role="img" aria-label="${hEsc(t.s.a)}">${dots}${med != null ? `<span class="wdmed" style="left:${X(med).toFixed(2)}%"><em>${hEsc(t.med)} ${wdNum(med)} %</em></span>` : ''}</div>
    <div class="wdax"><span>0 %</span><span>${wdNum(mx, 0)} %</span></div>
    ${ys.length > 1 ? `<label class="wdyr">${hEsc(t.yr)} <input type="range" min="${ys[0]}" max="${ys[ys.length - 1]}" step="1" value="${y}" data-wd="y"><b>${y}</b></label>` : ''}
  </section>`;
}
function wdLine(y0, y1) {                               // Baltijos šalių ir grupės medianos linijos, galuose – reikšmės
  const ys = OECDD.y.filter(v => v >= y0 && v <= y1), Wd = 520, H = 190, m = { l: 34, r: 92, t: 10, b: 22 };
  const ser = BAL.filter(k => OECDD.c[k] && OECDD.c[k].a).map(k => ({ k, lab: `${wdFlag(k)} ${wdName(k)}`, col: BCOL[k], pts: ys.map(y => [y, (wdAt(k, 'a', y) || [])[0]]).filter(p => p[1] != null) }));
  if (WD.g !== 'bal') ser.push({ k: 'med', lab: `${W().g[WD.g]} – ${W().med}`, col: 'var(--text-3)', dash: true, pts: ys.map(y => [y, wdMed(wdGroup(WD.g).map(k => (wdAt(k, 'a', y) || [])[0]))]).filter(p => p[1] != null) });
  const all = ser.flatMap(s => s.pts.map(p => p[1])); if (!all.length) return '';
  const hi = Math.max(...all) * 1.08, X = y => m.l + (y - y0) / Math.max(1, y1 - y0) * (Wd - m.l - m.r), Y = v => m.t + (hi - v) / hi * (H - m.t - m.b);
  let s = `<svg viewBox="0 0 ${Wd} ${H}" class="wdline" role="img">`;
  niceTicks(0, hi, 4).forEach(v => { s += `<line x1="${m.l}" x2="${Wd - m.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--grid)" stroke-dasharray="2 3"/><text x="${m.l - 5}" y="${Y(v) + 4}" text-anchor="end" fill="var(--text-3)" font-size="10">${num(v, 0)}</text>`; });
  [y0, Math.round((y0 + y1) / 2), y1].forEach(y => { s += `<text x="${X(y)}" y="${H - 6}" text-anchor="middle" fill="var(--text-3)" font-size="10">${y}</text>`; });
  const ends = ser.map(r => ({ r, y: Y(r.pts[r.pts.length - 1][1]) })).sort((a, b) => a.y - b.y); for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 13) ends[i].y = ends[i - 1].y + 13;
  ser.forEach(r => { s += `<polyline fill="none" stroke="${r.col}" stroke-width="${r.k === WD.c ? 3 : 2}"${r.dash ? ' stroke-dasharray="5 4"' : ''} points="${r.pts.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ')}"/>`; });
  ends.forEach(({ r, y }) => { const p = r.pts[r.pts.length - 1]; s += `<text x="${X(p[0]) + 5}" y="${y + 4}" fill="${r.col}" font-size="11" font-weight="${r.k === WD.c ? 700 : 500}">${wdNum(p[1])} % ${r.k === 'med' ? '' : hEsc(wdName(r.k))}</text>`; });
  return s + '</svg>' + `<div class="sel">${ser.map(r => `<span class="chip"><span style="display:inline-block;width:10px;height:3px;background:${r.col};margin-right:6px;vertical-align:middle"></span>${hEsc(r.lab)}</span>`).join('')}</div>`;
}
function wdNrr() {                                      // dviguba juosta: privaloma + savanoriška (šviesesnė dalis)
  const t = W(), ks = [...new Set([...wdGroup(WD.g), ...BAL])].filter(k => OECDD.c[k] && OECDD.c[k].nrr).sort((a, b) => OECDD.c[b].nrr[1] - OECDD.c[a].nrr[1]);
  const mx = Math.max(...ks.map(k => OECDD.c[k].nrr[1]), 1);
  return `<div class="hgbars lg wdnrr">${ks.map(k => { const [m, v] = OECDD.c[k].nrr, col = BAL.includes(k) ? BCOL[k] : wdOther;
    return `<div class="r${k === WD.c ? ' top' : ''}" data-x="${v}"><span class="n">${wdFlag(k)} ${hEsc(wdName(k))}</span><span class="t"><i style="width:${m / mx * 100}%;background:${col}"></i><i style="width:${(v - m) / mx * 100}%;background:${col};opacity:.4"></i></span><b>${wdNum(m)}${v > m ? ` → ${wdNum(v)}` : ''} %</b></div>`; }).join('')}</div>
    <div class="sel"><span class="chip">▮ ${hEsc(t.s.nrrM)}</span><span class="chip" style="opacity:.6">▮ ${hEsc(t.s.nrrV)}</span></div>`;
}
function wdCards() {
  const t = W(), y = WD.y, c = WD.c, cn = wdName(c), out = [], ey = `OECD · ${t.g[WD.g]}`;
  const big = (rows, asc) => { const me = rows.find(r => r[0] === c); return me ? `${wdNum(me[1], me[1] < 10 ? 2 : 1)} %` : '–'; };
  const sub = (rows, s, asc, yy) => { const me = rows.find(r => r[0] === c), g = rows.filter(r => wdGroup(WD.g).includes(r[0]));
    const nd = BAL.filter(k => !rows.some(r => r[0] === k)).map(k => t.nd(wdName(k))).join(' · ');
    return [me ? `${cn} ${me[2]}${WD.g !== 'bal' ? ' · ' + t.rank(wdRank(rows.filter(r => r[0] === c || g.includes(r)), c, asc), rows.filter(r => r[0] === c || g.includes(r)).length, t.gN[WD.g]) : ''}` : t.nd(cn),
      `${t.med} ${wdNum(wdMed(g.filter(r => r[2] === yy).map(r => r[1])))} %`, nd].filter(Boolean).join(' · '); };
  const card = (k, s, yy, asc, ic) => { const rows = wdRows(s, yy, WD.g); if (!rows.length) return;
    const me = rows.find(r => r[0] === c), g = rows.filter(r => r[0] === c || wdGroup(WD.g).includes(r[0]));
    out.push(ecCard({ k: 'wd' + k, sz: 'w', ic, ey: `${ey} · ${yy}`, q: k === 'a' ? t.qa : t.q[k], big: k === 'a' && me && WD.g !== 'bal' ? `${wdRank(g, c, asc)} / ${g.length}` : big(rows, asc), sub: hEsc(sub(rows, s, asc, yy)) + (asc ? ` · ${hEsc(t.lower)}` : ''), xu: '%', info: hEsc(t.info[k]), vis: `<div class="wdscroll">${wdBars(rows, yy, k, asc)}</div>` })); };
  card('a', 'a', y, false, 'building-bank');
  const y1 = wdLastYear('a'), y0 = y1 - 10, ch = k => { const a = wdAt(k, 'a', y1, 1), b = wdAt(k, 'a', y0, 1); return a && b ? a[0] - b[0] : null; }, d = ch(c);
  out.push(ecCard({ k: 'wdgr', sz: 'w', ic: 'arrow-trending', ey: `${ey} · ${y0}–${y1}`, q: t.q.gr, big: d == null ? '–' : `${d >= 0 ? '+' : '−'}${num(Math.abs(d), 1)} ${t.u.pp}`, cls: d > 0 ? 'up' : '',
    sub: hEsc([t.s.gr(y0, y1), ...BAL.filter(k => k !== c).map(k => ch(k) == null ? '' : `${wdName(k)} ${ch(k) >= 0 ? '+' : '−'}${num(Math.abs(ch(k)), 1)} ${t.u.pp}`)].filter(Boolean).join(' · ')), info: hEsc(t.info.gr),
    vis: wdLine(Math.max(OECDD.y[0], y0), y1) + ecBars(BAL.filter(k => ch(k) != null).map(k => [`${wdFlag(k)} ${wdName(k)}`, BCOL[k], Math.abs(ch(k)), `${ch(k) >= 0 ? '+' : '−'}${num(Math.abs(ch(k)), 1)} ${t.u.pp}`, k === c, ch(k)])) }));
  card('eq', 'eq', wdLastYear('eq'), false, 'data-pie');
  const nk = [...new Set([...wdGroup(WD.g), ...BAL])].filter(k => OECDD.c[k] && OECDD.c[k].nrr), me = OECDD.c[c] && OECDD.c[c].nrr;
  if (nk.length) out.push(ecCard({ k: 'wdnrr', sz: 'w', ic: 'people', ey: `${ey} · ${me ? me[2] : ''}`, q: t.q.nrr, big: me ? `${wdNum(me[1])} %` : '–',
    sub: hEsc([me ? `${cn}: ${t.s.nrrM} ${wdNum(me[0])} %, ${t.s.nrrV} ${wdNum(me[1])} %` : t.nd(cn), OECDD.eu_nrr && WD.g !== 'world' ? `ES-27: ${wdNum(OECDD.eu_nrr[0])} % / ${wdNum(OECDD.eu_nrr[1])} %` : ''].filter(Boolean).join(' · ')), xu: '%',
    info: hEsc(t.info.nrr), vis: `<div class="wdscroll">${wdNrr()}</div>` }));
  card('ic', 'ic', wdLastYear('ic'), true, 'money-hand');
  card('br', 'br', wdLastYear('br'), false, 'arrow-swap');
  return out.join('');
}
function wdRender() {
  if (typeof OECDD === 'undefined' || !$('wdBody')) return;
  const t = W(); if (!WD.y || !OECDD.y.includes(WD.y)) WD.y = wdLastYear('a');
  $('wdT').textContent = t.t; $('wdL').textContent = t.l;
  $('wdBody').innerHTML = wdHero() + `<div class="hg jg wdg">${wdCards()}</div>`
    + `<div class="wdfoot"><button type="button" class="btn" id="wdXl">⤓ ${hEsc(t.xl)}</button><span>${t.rep}: ${WD_REP.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${hEsc(n)}</a>`).join(' · ')}</span></div><p class="note">${hEsc(t.src)}</p>`;
  const b = document.querySelector('.wdbig b[data-to]'), to = b && +b.dataset.to;   // skaičius „atskaičiuoja“ – atkreipia dėmesį (be judesio, jei naršyklė prašo)
  if (b && to && !(matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) && !wdRender.done) {
    wdRender.done = true; const t0 = performance.now(), D = 900; const f = now => { const p = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - p, 3); b.textContent = wdNum(to * e); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f);
  }
}
document.addEventListener('click', e => {
  const b = e.target.closest('.wdseg button'); if (b) { WD[b.parentNode.dataset.wd] = b.dataset.k; wdRender(); return; }
  if (e.target.closest('#wdXl')) wdXl();
});
document.addEventListener('input', e => { const r = e.target.closest('input[data-wd="y"]'); if (!r) return; WD.y = +r.value; r.nextElementSibling.textContent = r.value;
  clearTimeout(wdRender.t); wdRender.t = setTimeout(() => { const pos = r.value; wdRender(); const n = document.querySelector('input[data-wd="y"]'); if (n) { n.value = pos; n.focus(); } }, 80); });
/* Excel įrodymų failas: visų grupės šalių pradiniai OECD skaičiai (mėlyni), mediana ir vieta – formulės */
async function wdXl() {
  const t = W(), L = lang === 'lt', wb = XL.book(), ks = [...new Set([...wdGroup(WD.g), ...BAL])].filter(k => OECDD.c[k]).sort((a, b) => wdName(a).localeCompare(wdName(b)));
  const cols = [['a', WD.y, t.s.a], ['eq', wdLastYear('eq'), t.s.eq], ['ic', wdLastYear('ic'), t.s.ic], ['br', wdLastYear('br'), t.s.br]];
  const rows = [[{ v: `${t.t} · ${t.g[WD.g]}`, s: 'title' }], [{ v: t.src, s: 'note' }], [],
    [{ v: t.cntry, s: 'hdr' }, ...cols.map(([, y, l]) => ({ v: `${l}, ${y}`, s: 'hdr' })), { v: `${t.s.nrrM}, %`, s: 'hdr' }, { v: `${t.s.nrrV}, %`, s: 'hdr' }]];
  const r0 = rows.length + 1;
  ks.forEach(k => { const d = OECDD.c[k]; rows.push([{ v: wdName(k), s: BAL.includes(k) ? 'b' : '' }, ...cols.map(([s, y]) => { const v = wdAt(k, s, y); return v ? { v: v[0], s: 'in', z: '0.00' } : null; }),
    d.nrr ? { v: d.nrr[0], s: 'in', z: '0.0' } : null, d.nrr ? { v: d.nrr[1], s: 'in', z: '0.0' } : null]); });
  const r1 = rows.length, C = i => XL.col(i);
  rows.push([{ v: t.xlM, s: 'sum' }, ...cols.concat([0, 0]).map((x, i) => ({ f: `MEDIAN(${C(i + 1)}${r0}:${C(i + 1)}${r1})`, v: wdMed(rows.slice(r0 - 1, r1).map(r => r[i + 1] && r[i + 1].v)), z: '0.00', s: 'sum' }))]);
  BAL.filter(k => ks.includes(k)).forEach(k => { const i = r0 + ks.indexOf(k);
    rows.push([{ v: `${t.xlR}: ${wdName(k)}`, s: 'b' }, ...cols.concat([0, 0]).map((x, j) => rows[i - 1][j + 1] ? { f: `RANK(${C(j + 1)}${i},${C(j + 1)}$${r0}:${C(j + 1)}$${r1},${x[0] === 'ic' ? 1 : 0})`, v: (() => { const me = rows[i - 1][j + 1].v, vs = rows.slice(r0 - 1, r1).map(r => r[j + 1] && r[j + 1].v).filter(v => v != null); return 1 + vs.filter(v => x[0] === 'ic' ? v < me : v > me).length; })(), s: 'calc' } : null)]); });
  rows.push([], [{ v: L ? 'Mėlyni skaičiai – OECD duomenys (data-explorer.oecd.org), juodi – Excel formulės. Mediana ir vieta skaičiuojamos tarp lape esančių šalių.' : 'Blue – OECD data (data-explorer.oecd.org), black – Excel formulas. Median and rank are among the countries on this sheet.', s: 'note' }],
    [{ v: location.href, l: location.href, s: 'link' }]);
  XL.sheet(wb, t.xlS, rows, { cols: [26, 18, 18, 18, 18, 16, 16], freeze: { r: 4 } });
  await XL.save(wb, `OECD_${t.g[WD.g]}_${WD.y}.xlsx`.replace(/\s+/g, '_'));
}
