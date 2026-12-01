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
/* Kortelių antraštės įvardija rodiklį ir šalį (savininkas 2026-12-01: „pagal ką?“); šalies pavadinimas – prieš dvitaškį, kad nereikėtų linksniuoti */
const WDX = {
  lt: { gA: { bal: 'Baltijos šalių', eu: 'Europos šalių', world: 'pasaulio šalių' }, gM: { bal: 'Baltijos šalių', eu: 'Europos šalių', world: 'pasaulio šalių' },
    a: (c, g) => `${c}: kelinta tarp ${g} pagal pensijų turtą, palyginti su BVP?`, gr: c => `${c}: kiek per 10 metų pasikeitė pensijų turtas, palyginti su BVP?`,
    grR: (c, g) => `${c}: kelinta tarp ${g} pagal pensijų turto (% BVP) augimą per 10 metų?`, gap: (c, g) => `${c}: kiek pensijų turtas (% BVP) skiriasi nuo ${g} medianos?`,
    peak: c => `${c}: ar pensijų turtas (% BVP) dabar didžiausias per visą istoriją?`, near: c => `${c}: kurių šalių pensijų turtas (% BVP) panašiausias?`,
    eq: c => `${c}: kiek pensijų fondų turto investuota į akcijas?`, mix: c => `${c}: kaip paskirstytas pensijų fondų turtas – akcijos, obligacijos, pinigai?`,
    eqch: c => `${c}: kiek per 10 metų pasikeitė akcijų dalis pensijų fondų turte?`, ic: c => `${c}: kiek kainuoja investavimas – OECD investavimo išlaidos, % turto per metus?`,
    icch: c => `${c}: kiek per 10 metų pasikeitė investavimo išlaidos (% turto)?`, nrr: c => `${c}: kokią atlyginimo dalį pakeis pensija (OECD grynoji pakeitimo norma)?`,
    nrrV: c => `${c}: kiek procentinių punktų pakeitimo normą padidina savanoriškos schemos?`, br: c => `${c}: kiek išmokama iš kaupiamųjų pensijų, palyginti su per metus gautomis įmokomis?`,
    yes: 'Taip', no: 'Ne', rec: 'rekordas', recS: (g, y, n, N) => `${g}: ${y} m. rekordinį lygį pasiekė ${n} iš ${N} šalių`, nearS: (c, v, k, w) => `${c} ${v}; arčiausiai – ${k} (${w})`,
    gapS: (c, v, g, m) => `${c} ${v}, ${g} mediana ${m}`, chS: (y0, y1) => `pokytis ${y0}–${y1}, p. p.`, lg: { eq: 'akcijos', bd: 'obligacijos', cs: 'pinigai ir indėliai', ot: 'kita' },
    star: n => `* ${n}: OECD duomenų bazėje šios reikšmės nėra.`, sl: 'Metai',
    nm: { a: 'pensijų turtas % BVP', eq: 'turto paskirstymas (akcijos, obligacijos, pinigai)', ic: 'investavimo išlaidos', br: 'įmokos ir išmokos', nrr: 'pakeitimo norma' },
    foot: 'Kodėl kai kur nėra Estijos (ar kitos šalies): rodoma tik tai, ką skelbia OECD. Kur šalies nėra, kortelėje ji pažymėta žvaigždute (*).', fMiss: (n, ms) => `${n} – OECD neskelbia: ${ms}.`, fTill: (n, m, y) => `${n} – ${m}: OECD duomenys tik iki ${y} m.`,
    fOwn: 'Estijos ir Latvijos fondų duomenys iš nacionalinių šaltinių – tų šalių puslapiuose.', noSl: ' OECD duomenų bazėje yra tik naujausio leidimo reikšmės (pagal 2024 m. taisykles), todėl metų slankiklio nėra.',
    info: { grR: 'Pensijų turto ir BVP santykio pokytis per 10 metų, procentiniais punktais, visoms pasirinktos grupės šalims (OECD). Daugiau – santykis augo sparčiau; tai nerodo, ar dėl įmokų, grąžos ar BVP pokyčio.',
      gap: 'Šalies pensijų turtas % BVP minus pasirinktos grupės šalių mediana tais pačiais metais, procentiniais punktais. Teigiamas – virš medianos.',
      peak: 'Ar naujausių metų pensijų turto ir BVP santykis yra didžiausias nuo 2001 m. (OECD duomenys). Santykis mažėja ir kai krinta rinkos, ir kai BVP auga sparčiau nei turtas.',
      near: 'Penkios šalys virš ir penkios žemiau pagal pensijų turtą % BVP pasirinktais metais (OECD). Panašus santykis nereiškia panašios pensijų sistemos.',
      mix: 'Pensijų fondų turto paskirstymas: akcijos, obligacijos ir pinigai bei indėliai, įskaitant per investicinius fondus; „kita“ – likusi dalis (nekilnojamasis turtas, paskolos, kitos investicijos). OECD turto paskirstymo duomenys.',
      eqch: 'Akcijų dalies pensijų fondų turte pokytis per 10 metų, procentiniais punktais (OECD). Rodo, kaip keitėsi investavimo pobūdis, ne kodėl.',
      icch: 'OECD investavimo išlaidų (% turto per metus) pokytis per 10 metų, procentiniais punktais. Minusas – išlaidos sumažėjo. Šalys skaičiuoja nevienodai – lyginti atsargiai.',
      nrrV: 'OECD grynoji pakeitimo norma su savanoriškomis schemomis minus tik privalomos sistemos norma, procentiniais punktais (vidutinį atlyginimą gaunantis vyras). Kurios schemos laikomos savanoriškomis – OECD klasifikacija („Pensions at a Glance“ šalių aprašai). 0 – OECD savanoriškų schemų į skaičiavimą neįtraukia.' } },
  en: { gA: { bal: 'Baltic countries', eu: 'European countries', world: 'countries worldwide' }, gM: { bal: 'Baltic countries', eu: 'European countries', world: 'countries worldwide' },
    a: (c, g) => `${c}: rank among ${g} by pension assets relative to GDP?`, gr: c => `${c}: how did pension assets relative to GDP change in 10 years?`,
    grR: (c, g) => `${c}: rank among ${g} by 10-year growth of pension assets (% of GDP)?`, gap: (c, g) => `${c}: how far are pension assets (% of GDP) from the median of ${g}?`,
    peak: c => `${c}: are pension assets (% of GDP) at an all-time high?`, near: c => `${c}: which countries have the most similar pension assets (% of GDP)?`,
    eq: c => `${c}: what share of pension fund assets is invested in equities?`, mix: c => `${c}: how are pension fund assets split – equities, bonds, cash?`,
    eqch: c => `${c}: how did the equity share of pension fund assets change in 10 years?`, ic: c => `${c}: how much does investing cost – OECD investment expenses, % of assets a year?`,
    icch: c => `${c}: how did investment expenses (% of assets) change in 10 years?`, nrr: c => `${c}: what share of earnings will the pension replace (OECD net replacement rate)?`,
    nrrV: c => `${c}: how many percentage points do voluntary schemes add to the replacement rate?`, br: c => `${c}: how much is paid out of funded pensions relative to contributions received in a year?`,
    yes: 'Yes', no: 'No', rec: 'record', recS: (g, y, n, N) => `${g}: ${n} of ${N} countries at a record level in ${y}`, nearS: (c, v, k, w) => `${c} ${v}; closest – ${k} (${w})`,
    gapS: (c, v, g, m) => `${c} ${v}, ${g} median ${m}`, chS: (y0, y1) => `change ${y0}–${y1}, pp`, lg: { eq: 'equities', bd: 'bonds', cs: 'cash and deposits', ot: 'other' },
    star: n => `* ${n}: no value in the OECD database.`, sl: 'Year',
    nm: { a: 'pension assets % of GDP', eq: 'asset allocation (equities, bonds, cash)', ic: 'investment expenses', br: 'contributions and benefits', nrr: 'replacement rate' },
    foot: 'Why Estonia (or another country) is sometimes missing: only what the OECD publishes is shown. Where a country is missing, it is marked with an asterisk (*) in the card.', fMiss: (n, ms) => `${n} – not published by the OECD: ${ms}.`, fTill: (n, m, y) => `${n} – ${m}: OECD data only up to ${y}.`,
    fOwn: 'Estonian and Latvian fund data from national sources are on those countries’ pages.', noSl: ' The OECD database holds only the latest edition (2024 rules), so there is no year slider.',
    info: { grR: 'Change in pension assets relative to GDP over 10 years, percentage points, for all countries of the selected group (OECD). It does not show whether contributions, returns or GDP drove it.',
      gap: 'Pension assets % of GDP minus the median of the selected group in the same year, percentage points. Positive – above the median.',
      peak: 'Whether the latest pension assets-to-GDP ratio is the highest since 2001 (OECD). The ratio falls both when markets drop and when GDP grows faster than assets.',
      near: 'Five countries above and five below by pension assets % of GDP in the chosen year (OECD). A similar ratio does not mean a similar pension system.',
      mix: 'Pension fund asset allocation: equities, bonds and cash and deposits, including via investment funds; “other” – the rest (real estate, loans, other investments). OECD asset allocation data.',
      eqch: 'Change in the equity share of pension fund assets over 10 years, percentage points (OECD). Shows how the investment profile changed, not why.',
      icch: 'Change in OECD investment expenses (% of assets a year) over 10 years, percentage points. Minus – expenses fell. Countries measure them differently – compare with care.',
      nrrV: 'OECD net replacement rate with voluntary schemes minus mandatory only, percentage points (man on average earnings). Which schemes count as voluntary is the OECD classification (Pensions at a Glance country profiles). 0 – the OECD includes no voluntary schemes.' } },
  lv: { gA: { bal: 'Baltijas valstīm', eu: 'Eiropas valstīm', world: 'pasaules valstīm' }, gM: { bal: 'Baltijas valstu', eu: 'Eiropas valstu', world: 'pasaules valstu' },
    a: (c, g) => `${c}: kurā vietā starp ${g} pēc pensiju aktīviem attiecībā pret IKP?`, gr: c => `${c}: kā 10 gados mainījās pensiju aktīvi attiecībā pret IKP?`,
    grR: (c, g) => `${c}: kurā vietā starp ${g} pēc pensiju aktīvu (% no IKP) pieauguma 10 gados?`, gap: (c, g) => `${c}: cik pensiju aktīvi (% no IKP) atšķiras no ${g} mediānas?`,
    peak: c => `${c}: vai pensiju aktīvi (% no IKP) tagad ir visu laiku augstākie?`, near: c => `${c}: kurām valstīm pensiju aktīvi (% no IKP) ir vislīdzīgākie?`,
    eq: c => `${c}: kāda pensiju fondu aktīvu daļa ieguldīta akcijās?`, mix: c => `${c}: kā sadalīti pensiju fondu aktīvi – akcijas, obligācijas, nauda?`,
    eqch: c => `${c}: kā 10 gados mainījās akciju daļa pensiju fondu aktīvos?`, ic: c => `${c}: cik maksā ieguldīšana – OECD ieguldīšanas izdevumi, % no aktīviem gadā?`,
    icch: c => `${c}: kā 10 gados mainījās ieguldīšanas izdevumi (% no aktīviem)?`, nrr: c => `${c}: kādu algas daļu aizstās pensija (OECD neto aizvietojuma likme)?`,
    nrrV: c => `${c}: par cik procentpunktiem brīvprātīgās shēmas palielina aizvietojuma likmi?`, br: c => `${c}: cik izmaksā no fondētajām pensijām attiecībā pret gadā saņemtajām iemaksām?`,
    yes: 'Jā', no: 'Nē', rec: 'rekords', recS: (g, y, n, N) => `${g}: ${y}. g. rekordu sasniedza ${n} no ${N} valstīm`, nearS: (c, v, k, w) => `${c} ${v}; tuvākā – ${k} (${w})`,
    gapS: (c, v, g, m) => `${c} ${v}, ${g} mediāna ${m}`, chS: (y0, y1) => `izmaiņa ${y0}–${y1}, pp`, lg: { eq: 'akcijas', bd: 'obligācijas', cs: 'nauda un noguldījumi', ot: 'cits' },
    star: n => `* ${n}: OECD datubāzē šīs vērtības nav.`, sl: 'Gads',
    nm: { a: 'pensiju aktīvi % no IKP', eq: 'aktīvu sadalījums (akcijas, obligācijas, nauda)', ic: 'ieguldīšanas izdevumi', br: 'iemaksas un izmaksas', nrr: 'aizvietojuma likme' },
    foot: 'Kāpēc dažviet nav Igaunijas (vai citas valsts): rādīts tikai tas, ko publicē OECD. Ja valsts nav, kartītē tā atzīmēta ar zvaigznīti (*).', fMiss: (n, ms) => `${n} – OECD nepublicē: ${ms}.`, fTill: (n, m, y) => `${n} – ${m}: OECD dati tikai līdz ${y}. g.`,
    fOwn: 'Igaunijas un Latvijas fondu dati no nacionālajiem avotiem – šo valstu lapās.', noSl: ' OECD datubāzē ir tikai jaunākā izdevuma vērtības (2024. g. noteikumi), tāpēc gadu slīdņa nav.',
    info: { grR: 'Pensiju aktīvu un IKP attiecības izmaiņa 10 gados, procentpunktos, visām izvēlētās grupas valstīm (OECD). Neparāda, vai to noteica iemaksas, ienesīgums vai IKP.',
      gap: 'Pensiju aktīvi % no IKP mīnus izvēlētās grupas mediāna tajā pašā gadā, procentpunktos. Pozitīvs – virs mediānas.',
      peak: 'Vai jaunākā pensiju aktīvu un IKP attiecība ir augstākā kopš 2001. g. (OECD). Attiecība samazinās gan tirgum krītot, gan IKP augot ātrāk par aktīviem.',
      near: 'Piecas valstis virs un piecas zem pēc pensiju aktīviem % no IKP izvēlētajā gadā (OECD). Līdzīga attiecība nenozīmē līdzīgu pensiju sistēmu.',
      mix: 'Pensiju fondu aktīvu sadalījums: akcijas, obligācijas, nauda un noguldījumi, ieskaitot caur ieguldījumu fondiem; „cits“ – atlikums. OECD aktīvu sadalījuma dati.',
      eqch: 'Akciju daļas izmaiņa pensiju fondu aktīvos 10 gados, procentpunktos (OECD). Parāda, kā mainījās ieguldījumu profils, ne kāpēc.',
      icch: 'OECD ieguldīšanas izdevumu (% no aktīviem gadā) izmaiņa 10 gados, procentpunktos. Mīnuss – izdevumi samazinājās. Valstis tos mēra atšķirīgi.',
      nrrV: 'OECD neto aizvietojuma likme ar brīvprātīgajām shēmām mīnus tikai obligātā, procentpunktos. Kuras shēmas ir brīvprātīgas – OECD klasifikācija. 0 – OECD brīvprātīgās shēmas neietver.' } },
  et: { gA: { bal: 'Balti riikide', eu: 'Euroopa riikide', world: 'maailma riikide' }, gM: { bal: 'Balti riikide', eu: 'Euroopa riikide', world: 'maailma riikide' },
    a: (c, g) => `${c}: mitmes ${g} seas pensionivara poolest võrreldes SKP-ga?`, gr: c => `${c}: kuidas muutus pensionivara võrreldes SKP-ga 10 aastaga?`,
    grR: (c, g) => `${c}: mitmes ${g} seas pensionivara (% SKP-st) 10 aasta kasvu poolest?`, gap: (c, g) => `${c}: kui palju erineb pensionivara (% SKP-st) ${g} mediaanist?`,
    peak: c => `${c}: kas pensionivara (% SKP-st) on praegu kõigi aegade kõrgeim?`, near: c => `${c}: millistel riikidel on kõige sarnasem pensionivara (% SKP-st)?`,
    eq: c => `${c}: kui suur osa pensionifondide varast on aktsiates?`, mix: c => `${c}: kuidas on pensionifondide vara jaotatud – aktsiad, võlakirjad, raha?`,
    eqch: c => `${c}: kuidas muutus aktsiate osa pensionifondide varas 10 aastaga?`, ic: c => `${c}: kui palju investeerimine maksab – OECD investeerimiskulud, % varast aastas?`,
    icch: c => `${c}: kuidas muutusid investeerimiskulud (% varast) 10 aastaga?`, nrr: c => `${c}: kui suure osa palgast pension asendab (OECD netoasendusmäär)?`,
    nrrV: c => `${c}: mitu protsendipunkti lisavad asendusmäärale vabatahtlikud skeemid?`, br: c => `${c}: kui palju makstakse kogumispensionidest välja võrreldes aasta sissemaksetega?`,
    yes: 'Jah', no: 'Ei', rec: 'rekord', recS: (g, y, n, N) => `${g}: ${y}. a rekordtasemel ${n} riiki ${N}-st`, nearS: (c, v, k, w) => `${c} ${v}; lähim – ${k} (${w})`,
    gapS: (c, v, g, m) => `${c} ${v}, ${g} mediaan ${m}`, chS: (y0, y1) => `muutus ${y0}–${y1}, pp`, lg: { eq: 'aktsiad', bd: 'võlakirjad', cs: 'raha ja hoiused', ot: 'muu' },
    star: n => `* ${n}: OECD andmebaasis see väärtus puudub.`, sl: 'Aasta',
    nm: { a: 'pensionivara % SKP-st', eq: 'varajaotus (aktsiad, võlakirjad, raha)', ic: 'investeerimiskulud', br: 'sissemaksed ja väljamaksed', nrr: 'asendusmäär' },
    foot: 'Miks kohati Eesti (või mõni muu riik) puudub: näidatakse ainult seda, mida OECD avaldab. Kui riik puudub, on see kaardil tähistatud tärniga (*).', fMiss: (n, ms) => `${n} – OECD ei avalda: ${ms}.`, fTill: (n, m, y) => `${n} – ${m}: OECD andmed ainult kuni ${y}.`,
    fOwn: 'Eesti ja Läti fondide andmed riiklikest allikatest on nende riikide lehtedel.', noSl: ' OECD andmebaasis on ainult viimase väljaande väärtused (2024. a reeglid), seega aastaliugurit pole.',
    info: { grR: 'Pensionivara ja SKP suhte muutus 10 aastaga, protsendipunktides, valitud grupi kõigil riikidel (OECD). Ei näita, kas põhjus olid sissemaksed, tootlus või SKP.',
      gap: 'Pensionivara % SKP-st miinus valitud grupi mediaan samal aastal, protsendipunktides. Positiivne – üle mediaani.',
      peak: 'Kas viimase aasta pensionivara ja SKP suhe on kõrgeim alates 2001 (OECD). Suhe langeb nii turgude languse kui SKP kiirema kasvu korral.',
      near: 'Viis riiki üleval ja viis all pensionivara % SKP-st poolest valitud aastal (OECD). Sarnane suhe ei tähenda sarnast pensionisüsteemi.',
      mix: 'Pensionifondide varajaotus: aktsiad, võlakirjad, raha ja hoiused, sh investeerimisfondide kaudu; „muu“ – ülejäänu. OECD varajaotuse andmed.',
      eqch: 'Aktsiate osa muutus pensionifondide varas 10 aastaga, protsendipunktides (OECD). Näitab, kuidas investeerimisprofiil muutus, mitte miks.',
      icch: 'OECD investeerimiskulude (% varast aastas) muutus 10 aastaga, protsendipunktides. Miinus – kulud vähenesid. Riigid mõõdavad erinevalt.',
      nrrV: 'OECD netoasendusmäär koos vabatahtlike skeemidega miinus ainult kohustuslik, protsendipunktides. Mis on vabatahtlik – OECD klassifikatsioon. 0 – OECD vabatahtlikke skeeme ei arvesta.' } } };
/* Kortelių antraštės – teiginiai su atsakymu, tinkami iškart į straipsnį (savininkas 2026-12-01); kontekstas – grafike ir (i).
   p: C [vardininkas, kilmininkas, vietininkas], yy, y0, r, n, gN, gM, v (reikšmė su %), d (pokytis), ad (|pokytis|), k, w, my, rec, m, e, b, cs */
const WDH = {
  lt: { cf: { LT: ['Lietuva', 'Lietuvos', 'Lietuvoje'], LV: ['Latvija', 'Latvijos', 'Latvijoje'], EE: ['Estija', 'Estijos', 'Estijoje'] },
    a: p => `${p.yy} m. ${p.C[0]} užėmė ${p.r} vietą iš ${p.n} ${p.gN} pagal pensijų turtą, palyginti su BVP`,
    gr: p => `${p.y0}–${p.yy} m. ${p.C[1]} pensijų turtas ${p.d >= 0 ? 'išaugo' : 'sumažėjo'} ${p.ad} p. p. – iki ${p.v} BVP`,
    grR: p => `Pagal pensijų turto (% BVP) augimą ${p.y0}–${p.yy} m. ${p.C[0]} užėmė ${p.r} vietą iš ${p.n} ${p.gN}`,
    gap: p => `${p.yy} m. ${p.C[1]} pensijų turtas (% BVP) buvo ${p.ad} p. p. ${p.d >= 0 ? 'didesnis' : 'mažesnis'} nei ${p.gM} mediana`,
    peak: p => p.rec ? `${p.yy} m. ${p.C[1]} pensijų turtas pasiekė rekordą – ${p.v} BVP` : `${p.yy} m. ${p.C[1]} pensijų turtas (${p.v} BVP) buvo ${p.ad} p. p. mažesnis nei ${p.my} m. rekordas`,
    near: p => `${p.yy} m. pagal pensijų turtą (% BVP) arčiausiai ${p.C[1]} buvo ${p.k} (${p.w})`,
    eq: p => `${p.yy} m. ${p.C[1]} pensijų fondai į akcijas buvo investavę ${p.v} turto`,
    mix: p => `${p.yy} m. ${p.C[1]} pensijų fondų turtas: ${p.e} akcijose, ${p.b} obligacijose, ${p.cs} pinigais`,
    eqch: p => `${p.y0}–${p.yy} m. akcijų dalis ${p.C[1]} pensijų fondų turte ${p.d >= 0 ? 'padidėjo' : 'sumažėjo'} ${p.ad} p. p. – iki ${p.v}`,
    ic: p => `${p.yy} m. ${p.C[1]} pensijų investavimo išlaidos siekė ${p.v} turto`,
    icch: p => `${p.y0}–${p.yy} m. ${p.C[1]} pensijų investavimo išlaidos ${p.d <= 0 ? 'sumažėjo' : 'padidėjo'} ${p.ad} p. p. – iki ${p.v} turto`,
    nrr: p => p.m ? `Pagal OECD modelį ${p.C[2]} vien privaloma sistema pakeis ${p.v} atlyginimo` : `Pagal OECD modelį ${p.C[2]} pensija pakeis ${p.v} atlyginimo prieš pensiją`,
    nrrV: p => p.d > 0.05 ? `Savanoriškos schemos ${p.C[2]} pakeitimo normą padidina ${p.ad} p. p.` : `${p.C[2]} OECD į pakeitimo normą savanoriškų schemų neįtraukia`,
    br: p => `${p.yy} m. ${p.C[2]} kaupiamųjų pensijų išmokos sudarė ${p.v} per metus gautų įmokų`,
    nd: p => `OECD ${p.C[1]} šio rodiklio ${p.yy ? p.yy + ' m. ' : ''}neskelbia` },
  en: { cf: { LT: ['Lithuania', 'Lithuania’s', 'in Lithuania'], LV: ['Latvia', 'Latvia’s', 'in Latvia'], EE: ['Estonia', 'Estonia’s', 'in Estonia'] },
    a: p => `In ${p.yy}, ${p.C[0]} ranked ${wdOrd(p.r)} of ${p.n} ${p.gN} by pension assets relative to GDP`,
    gr: p => `In ${p.y0}–${p.yy}, ${p.C[1]} pension assets ${p.d >= 0 ? 'rose' : 'fell'} by ${p.ad} pp to ${p.v} of GDP`,
    grR: p => `${p.C[0]} ranked ${wdOrd(p.r)} of ${p.n} ${p.gN} by growth of pension assets (% of GDP) in ${p.y0}–${p.yy}`,
    gap: p => `In ${p.yy}, ${p.C[1]} pension assets (% of GDP) were ${p.ad} pp ${p.d >= 0 ? 'above' : 'below'} the median of ${p.gM}`,
    peak: p => p.rec ? `In ${p.yy}, ${p.C[1]} pension assets hit a record ${p.v} of GDP` : `In ${p.yy}, ${p.C[1]} pension assets (${p.v} of GDP) were ${p.ad} pp below the ${p.my} record`,
    near: p => `In ${p.yy}, the country closest to ${p.C[0]} by pension assets (% of GDP) was ${p.k} (${p.w})`,
    eq: p => `In ${p.yy}, ${p.C[1]} pension funds held ${p.v} of their assets in equities`,
    mix: p => `In ${p.yy}, ${p.C[1]} pension fund assets: ${p.e} equities, ${p.b} bonds, ${p.cs} cash`,
    eqch: p => `In ${p.y0}–${p.yy}, the equity share of ${p.C[1]} pension funds ${p.d >= 0 ? 'rose' : 'fell'} by ${p.ad} pp to ${p.v}`,
    ic: p => `In ${p.yy}, ${p.C[1]} pension investment expenses were ${p.v} of assets`,
    icch: p => `In ${p.y0}–${p.yy}, ${p.C[1]} pension investment expenses ${p.d <= 0 ? 'fell' : 'rose'} by ${p.ad} pp to ${p.v} of assets`,
    nrr: p => p.m ? `By the OECD model, the mandatory system alone ${p.C[2]} replaces ${p.v} of earnings` : `By the OECD model, the pension ${p.C[2]} replaces ${p.v} of pre-retirement earnings`,
    nrrV: p => p.d > 0.05 ? `Voluntary schemes add ${p.ad} pp to the replacement rate ${p.C[2]}` : `The OECD includes no voluntary schemes in the replacement rate ${p.C[2]}`,
    br: p => `In ${p.yy}, funded pension benefits ${p.C[2]} equalled ${p.v} of contributions received that year`,
    nd: p => `The OECD publishes no ${p.yy ? p.yy + ' ' : ''}data on this for ${p.C[0]}` },
  lv: { cf: { LT: ['Lietuva', 'Lietuvas', 'Lietuvā'], LV: ['Latvija', 'Latvijas', 'Latvijā'], EE: ['Igaunija', 'Igaunijas', 'Igaunijā'] },
    a: p => `${p.yy}. g. ${p.C[0]} ieņēma ${p.r}. vietu no ${p.n} ${p.gN} pēc pensiju aktīviem attiecībā pret IKP`,
    gr: p => `${p.y0}.–${p.yy}. g. ${p.C[1]} pensiju aktīvi ${p.d >= 0 ? 'pieauga' : 'samazinājās'} par ${p.ad} pp līdz ${p.v} no IKP`,
    grR: p => `Pēc pensiju aktīvu (% no IKP) pieauguma ${p.y0}.–${p.yy}. g. ${p.C[0]} ieņēma ${p.r}. vietu no ${p.n} ${p.gN}`,
    gap: p => `${p.yy}. g. ${p.C[1]} pensiju aktīvi (% no IKP) bija par ${p.ad} pp ${p.d >= 0 ? 'lielāki' : 'mazāki'} nekā ${p.gM} mediāna`,
    peak: p => p.rec ? `${p.yy}. g. ${p.C[1]} pensiju aktīvi sasniedza rekordu – ${p.v} no IKP` : `${p.yy}. g. ${p.C[1]} pensiju aktīvi (${p.v} no IKP) bija par ${p.ad} pp zem ${p.my}. g. rekorda`,
    near: p => `${p.yy}. g. pēc pensiju aktīviem (% no IKP) ${p.C[1]} tuvākā valsts bija ${p.k} (${p.w})`,
    eq: p => `${p.yy}. g. ${p.C[1]} pensiju fondi akcijās bija ieguldījuši ${p.v} aktīvu`,
    mix: p => `${p.yy}. g. ${p.C[1]} pensiju fondu aktīvi: ${p.e} akcijās, ${p.b} obligācijās, ${p.cs} naudā`,
    eqch: p => `${p.y0}.–${p.yy}. g. akciju daļa ${p.C[1]} pensiju fondos ${p.d >= 0 ? 'pieauga' : 'samazinājās'} par ${p.ad} pp līdz ${p.v}`,
    ic: p => `${p.yy}. g. ${p.C[1]} pensiju ieguldīšanas izdevumi bija ${p.v} no aktīviem`,
    icch: p => `${p.y0}.–${p.yy}. g. ${p.C[1]} pensiju ieguldīšanas izdevumi ${p.d <= 0 ? 'samazinājās' : 'pieauga'} par ${p.ad} pp līdz ${p.v} no aktīviem`,
    nrr: p => p.m ? `Pēc OECD modeļa ${p.C[2]} obligātā sistēma vien aizstās ${p.v} algas` : `Pēc OECD modeļa ${p.C[2]} pensija aizstās ${p.v} algas pirms pensijas`,
    nrrV: p => p.d > 0.05 ? `Brīvprātīgās shēmas ${p.C[2]} palielina aizvietojuma likmi par ${p.ad} pp` : `OECD ${p.C[2]} brīvprātīgās shēmas aizvietojuma likmē neietver`,
    br: p => `${p.yy}. g. ${p.C[2]} fondēto pensiju izmaksas bija ${p.v} no gadā saņemtajām iemaksām`,
    nd: p => `OECD nav ${p.C[1]} ${p.yy ? p.yy + '. g. ' : ''}datu` },
  et: { cf: { LT: ['Leedu', 'Leedu', 'Leedus'], LV: ['Läti', 'Läti', 'Lätis'], EE: ['Eesti', 'Eesti', 'Eestis'] },
    a: p => `${p.yy}. aastal oli ${p.C[0]} pensionivara poolest võrreldes SKP-ga ${p.r}. kohal ${p.n} ${p.gN}`,
    gr: p => `${p.y0}–${p.yy} ${p.d >= 0 ? 'kasvas' : 'vähenes'} ${p.C[1]} pensionivara ${p.ad} pp võrra – tasemele ${p.v} SKP-st`,
    grR: p => `Pensionivara (% SKP-st) kasvu poolest ${p.y0}–${p.yy} oli ${p.C[0]} ${p.r}. kohal ${p.n} ${p.gN}`,
    gap: p => `${p.yy}. aastal oli ${p.C[1]} pensionivara (% SKP-st) ${p.ad} pp ${p.d >= 0 ? 'üle' : 'alla'} ${p.gM} mediaani`,
    peak: p => p.rec ? `${p.yy}. aastal jõudis ${p.C[1]} pensionivara rekordtasemele – ${p.v} SKP-st` : `${p.yy}. aastal oli ${p.C[1]} pensionivara (${p.v} SKP-st) ${p.ad} pp alla ${p.my}. aasta rekordi`,
    near: p => `${p.yy}. aastal oli pensionivara (% SKP-st) poolest ${p.C[1]} lähim riik ${p.k} (${p.w})`,
    eq: p => `${p.yy}. aastal oli ${p.C[1]} pensionifondide varast aktsiates ${p.v}`,
    mix: p => `${p.yy}. aastal oli ${p.C[1]} pensionifondide varast ${p.e} aktsiates, ${p.b} võlakirjades, ${p.cs} rahas`,
    eqch: p => `${p.y0}–${p.yy} ${p.d >= 0 ? 'kasvas' : 'vähenes'} aktsiate osa ${p.C[1]} pensionifondides ${p.ad} pp võrra – tasemele ${p.v}`,
    ic: p => `${p.yy}. aastal olid ${p.C[1]} pensionide investeerimiskulud ${p.v} varast`,
    icch: p => `${p.y0}–${p.yy} ${p.d <= 0 ? 'vähenesid' : 'kasvasid'} ${p.C[1]} pensionide investeerimiskulud ${p.ad} pp võrra – tasemele ${p.v} varast`,
    nrr: p => p.m ? `OECD mudeli järgi asendab ${p.C[2]} ainuüksi kohustuslik süsteem ${p.v} palgast` : `OECD mudeli järgi asendab pension ${p.C[2]} ${p.v} pensionieelsest palgast`,
    nrrV: p => p.d > 0.05 ? `Vabatahtlikud skeemid suurendavad ${p.C[2]} asendusmäära ${p.ad} pp võrra` : `OECD ei arvesta ${p.C[2]} asendusmääras vabatahtlikke skeeme`,
    br: p => `${p.yy}. aastal moodustasid kogumispensionide väljamaksed ${p.C[2]} ${p.v} aasta sissemaksetest`,
    nd: p => `OECD-l pole ${p.C[1]} ${p.yy ? p.yy + '. aasta ' : ''}andmeid` } };
const wdOrd = n => n + ((n % 100 >= 11 && n % 100 <= 13) ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
const WH = () => WDH[ulang] || WDH[lang] || WDH.en;
const WX = () => WDX[ulang] || WDX[lang] || WDX.en;
const W = () => WDS[ulang] || WDS[lang] || WDS.en;
const WD_REP = [['OECD Pensions Outlook 2026', 'https://www.oecd.org/en/publications/oecd-pensions-outlook-2026_a51aa775-en.html'], ['Pension Markets in Focus 2025', 'https://www.oecd.org/en/publications/pension-markets-in-focus-2025_b095d0a0-en.html'],
  ['Pensions at a Glance 2025', 'https://www.oecd.org/en/publications/2025/11/pensions-at-a-glance-2025_76510fe4.html'], ['OECD Data Explorer', 'https://data-explorer.oecd.org/']];
const BAL = ['LT', 'LV', 'EE'], BCOL = { LT: '#4bb31b', LV: '#c8323c', EE: '#2b8de0' };   // savininkas 2026-12-01: LT – SEB žalia, LV – raudona, EE – mėlyna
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
    return `<span class="wddot${X(v) > 80 ? ' tr' : X(v) < 15 ? ' tl' : ''}${b ? ' b' : ''}${k === WD.c ? ' me' : ''}${b && k !== WD.c && lo2 ? ' lo2' : ''}" style="left:${X(v).toFixed(2)}%;${b ? `--c:${BCOL[k]}` : ''}" data-tip="${hEsc(`${wdFlag(k)} ${wdName(k)}: ${wdNum(v)} %${yr !== y ? ' ' + t.old(yr) : ''} · ${t.rank(rows.filter(r => r[1] > v).length + 1, rows.length, '').trim()}`)}" tabindex="0">${b ? `<em>${wdFlag(k)} ${wdNum(v)} %</em>` : ''}</span>`; }).join('');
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
function wdNrr() {                                      // dviguba juosta: privaloma + savanoriška (šviesesnė dalis); jungiklis – tik privaloma
  const t = W(), mo = WD.nm === 'm', ks = [...new Set([...wdGroup(WD.g), ...BAL])].filter(k => OECDD.c[k] && OECDD.c[k].nrr).sort((a, b) => OECDD.c[b].nrr[mo ? 0 : 1] - OECDD.c[a].nrr[mo ? 0 : 1]);
  const mx = Math.max(...ks.map(k => OECDD.c[k].nrr[mo ? 0 : 1]), 1);
  return `<div class="hgbars lg wdnrr">${ks.map(k => { const [m, v] = OECDD.c[k].nrr, col = BAL.includes(k) ? BCOL[k] : wdOther;
    return `<div class="r${k === WD.c ? ' top' : ''}" data-x="${mo ? m : v}"><span class="n">${wdFlag(k)} ${hEsc(wdName(k))}</span><span class="t"><i style="width:${m / mx * 100}%;background:${col}"></i>${mo ? '' : `<i style="width:${(v - m) / mx * 100}%;background:${col};opacity:.4"></i>`}</span><b>${wdNum(m)}${!mo && v > m ? ` → ${wdNum(v)}` : ''} %</b></div>`; }).join('')}</div>`;
}
const wdSg = (v, p = 1) => v == null ? '–' : `${v >= 0 ? '+' : '−'}${num(Math.abs(v), p)}`;
function wdMiss(have) {                                 // Baltijos šalys be duomenų: eilutė su žvaigždute + paaiškinimas po grafiku
  const ks = BAL.filter(k => OECDD.c[k] && !have.includes(k));
  return { rows: ks.map(k => [`${wdFlag(k)} ${wdName(k)}*`, wdOther, 0, '—*', false, null]), note: ks.length ? WX().star(ks.map(wdName).join(', ')) : '' };
}
function wdYears(s) {                                   // metai slankikliui: kai grupėje yra bent 5 šalys (Baltijoje – bent viena)
  const gk = wdGroup(WD.g), n = WD.g === 'bal' ? 1 : 5;
  const own = OECDD.c[WD.c] && OECDD.c[WD.c][s];          // pasirinkta šalis turi šį rodiklį – tik jos metai (LT OECD duomenys nuo 2010)
  return OECDD.y.filter(y => y >= 2005 && y <= wdLastYear(s) && gk.filter(k => wdAt(k, s, y)).length >= n && (!own || wdAt(WD.c, s, y)));
}
function wdChRows(s, y1) {                              // [[šalis, pokytis per 10 m., metai]]
  const y0 = y1 - 10;
  return [...new Set([...wdGroup(WD.g), ...BAL])].map(k => { const a = wdAt(k, s, y1, 1), b = wdAt(k, s, y0, 1); return a && b ? [k, a[0] - b[0], a[1]] : null; }).filter(Boolean);
}
/* (i) skiltyje – iš kur tiksliai paimta: OECD rinkinys, rodiklių kodai, skaičiavimas ir nuoroda į pradinius duomenis (savininkas 2026-12-01) */
const WD_API = 'https://sdmx.oecd.org/public/rest/data/';
const WD_Q = { a: ['OECD.DAF.CM,DSD_FP@DF_PA,1.0', '.A.1000.PT_B1GQ._T._T._T', 'DF_PA', 'MEASURE 1000, UNIT_MEASURE PT_B1GQ'],
  eq: ['OECD.DAF.CM,DSD_FP@DF_WI,1.0', '.A.1000+1245+1270+1272+1274+1276+1277+1278+1215+1210.USD._T._T._T', 'DF_WI', 'MEASURE 1000, 1245, 1276, 1215, 1274, 1210, 1272; 1270, 1277, 1278 (USD)'],
  ic: ['OECD.DAF.CM,DSD_FP@DF_OC,1.0', '.A.4410.PT_AS._T._T._T', 'DF_OC', 'MEASURE 4410, UNIT_MEASURE PT_AS'],
  br: ['OECD.DAF.CM,DSD_FP@DF_BC,1.0', '.A.3100+4000.XDC._T._T._T', 'DF_BC', 'MEASURE 3100 (įmokos), 4000 (išmokos), XDC'],
  nrr: ['OECD.ELS.SPD,DSD_PAG@DF_PRR,1.0', '.A.NPRR100..M._Z.M+MV', 'DF_PRR', 'MEASURE NPRR100, SEX M, OPTIONALITY M / MV'] };
const WD_KM = { a: 'a', gr: 'a', grR: 'a', gap: 'a', peak: 'a', near: 'a', eq: 'eq', mix: 'eq', eqch: 'eq', ic: 'ic', icch: 'ic', nrr: 'nrr', nrrV: 'nrr', br: 'br' };
const WD_SRCS = {
  lt: { h: 'Iš kur tiksliai paimta', ds: 'OECD rinkinys', code: 'Rodikliai', calc: 'Skaičiavimas', dl: 'Atsisiųsti pradinius OECD duomenis (CSV)',
    how: 'Kaip patikrinti: CSV atsidaro Excel; šalis – REF_AREA (LTU, LVA, EST), metai – TIME_PERIOD, reikšmė – OBS_VALUE. Kortelės mygtukas X – tie patys skaičiai Excel faile.',
    c: { a: 'OECD reikšmė be pakeitimų.', eq: 'akcijos = (1245 + 1276) ÷ 1000; obligacijos = (1215 + 1274) ÷ 1000; pinigai = (1210 + 1272) ÷ 1000; šalis praleidžiama, jei investicinių fondų (1270) išskaidyta < 90 %.', ic: 'OECD reikšmė be pakeitimų.', br: 'išmokos (4000) ÷ įmokos (3100) × 100, tos pačios šalies valiuta, tie patys metai.', nrr: 'OECD reikšmė be pakeitimų (vidutinį atlyginimą gaunantis vyras).' },
    ch: 'Pokytis = reikšmė pabaigos metais − reikšmė prieš 10 metų; mediana – vidurinė grupės šalių reikšmė.' },
  en: { h: 'Exactly where it comes from', ds: 'OECD dataset', code: 'Codes', calc: 'Calculation', dl: 'Download the source OECD data (CSV)',
    how: 'How to check: the CSV opens in Excel; country – REF_AREA (LTU, LVA, EST), year – TIME_PERIOD, value – OBS_VALUE. The card’s X button gives the same numbers in Excel.',
    c: { a: 'OECD value unchanged.', eq: 'equities = (1245 + 1276) ÷ 1000; bonds = (1215 + 1274) ÷ 1000; cash = (1210 + 1272) ÷ 1000; a country is skipped if less than 90 % of investment funds (1270) are broken down.', ic: 'OECD value unchanged.', br: 'benefits (4000) ÷ contributions (3100) × 100, same currency, same year.', nrr: 'OECD value unchanged (man on average earnings).' },
    ch: 'Change = value in the end year − value 10 years earlier; median – middle value of the group.' },
  lv: { h: 'No kurienes tieši ņemts', ds: 'OECD datu kopa', code: 'Kodi', calc: 'Aprēķins', dl: 'Lejupielādēt OECD sākotnējos datus (CSV)',
    how: 'Kā pārbaudīt: CSV atveras Excel; valsts – REF_AREA (LTU, LVA, EST), gads – TIME_PERIOD, vērtība – OBS_VALUE. Kartītes poga X – tie paši skaitļi Excel.',
    c: { a: 'OECD vērtība bez izmaiņām.', eq: 'akcijas = (1245 + 1276) ÷ 1000; obligācijas = (1215 + 1274) ÷ 1000; nauda = (1210 + 1272) ÷ 1000; valsts izlaista, ja ieguldījumu fondi (1270) sadalīti < 90 %.', ic: 'OECD vērtība bez izmaiņām.', br: 'izmaksas (4000) ÷ iemaksas (3100) × 100.', nrr: 'OECD vērtība bez izmaiņām.' },
    ch: 'Izmaiņa = vērtība beigu gadā − vērtība pirms 10 gadiem; mediāna – grupas vidējā vērtība.' },
  et: { h: 'Kust täpselt võetud', ds: 'OECD andmestik', code: 'Koodid', calc: 'Arvutus', dl: 'Laadi alla OECD algandmed (CSV)',
    how: 'Kuidas kontrollida: CSV avaneb Excelis; riik – REF_AREA (LTU, LVA, EST), aasta – TIME_PERIOD, väärtus – OBS_VALUE. Kaardi nupp X annab samad arvud Excelis.',
    c: { a: 'OECD väärtus muutmata.', eq: 'aktsiad = (1245 + 1276) ÷ 1000; võlakirjad = (1215 + 1274) ÷ 1000; raha = (1210 + 1272) ÷ 1000; riik jäetakse välja, kui investeerimisfondidest (1270) on jaotatud < 90 %.', ic: 'OECD väärtus muutmata.', br: 'väljamaksed (4000) ÷ sissemaksed (3100) × 100.', nrr: 'OECD väärtus muutmata.' },
    ch: 'Muutus = väärtus lõpuaastal − väärtus 10 aastat varem; mediaan – grupi keskmine väärtus.' } };
function wdSrc(ck) {
  const k = WD_KM[String(ck).replace(/^wd/, '')], q = WD_Q[k]; if (!q) return '';
  const s = WD_SRCS[ulang] || WD_SRCS[lang] || WD_SRCS.en, u = `${WD_API}${q[0]}/${q[1]}?startPeriod=2001&dimensionAtObservation=AllDimensions&format=csvfile`;
  const isCh = /ch$|^wdgr|^wdgap/.test(ck);
  return `<span class="wdsrc"><b>${hEsc(s.h)}</b><br>${hEsc(s.ds)}: <code>${hEsc(q[0])}</code> (OECD Data Explorer, CC BY 4.0)<br>${hEsc(s.code)}: <code>${hEsc(q[3])}</code><br>${hEsc(s.calc)}: ${hEsc(s.c[k])}${isCh ? ' ' + hEsc(s.ch) : ''}<br><a href="${u}" target="_blank" rel="noopener">⤓ ${hEsc(s.dl)}</a><br><small>${hEsc(s.how)}</small></span>`;
}
const wdCard = o => ecCard({ ...o, info: (o.info || '') + wdSrc(o.k) });
function wdCards() {
  const t = W(), x = WX(), y = WD.y, c = WD.c, cn = wdName(c), out = [], ey = `OECD · ${t.g[WD.g]}`, gk = wdGroup(WD.g), inG = k => k === c || gk.includes(k);
  const ga = x.gA[WD.g], gm = x.gM[WD.g], yc = WD.yc || (WD.yc = {}), h = WH(), C = h.cf[c] || [cn, cn, cn];
  const hq = (k, o) => hEsc(h[k]({ C, gN: t.gN[WD.g], gM: gm, ...o }));   // antraštė-teiginys
  const pv = (v, s) => `${wdNum(v, v < 10 && s === 'ic' ? 2 : 1)} %`;
  const subJ = (a, note) => hEsc(a.filter(Boolean).join(' · ')) + (note ? `<br><small>${hEsc(note)}</small>` : '');
  const mk = (k, ic, info, build, ys, extra = {}) => {        // kortelė su metų slankikliu (kai metų daugiau nei vieni)
    if (!ys.length) return; let yy = ys.includes(yc[k]) ? yc[k] : ys[ys.length - 1]; const o = build(yy); if (!o) return;
    const sl = ys.length > 1 ? { n: ys.length, v: ys.indexOf(yy), lab: i => String(ys[i]), aria: x.sl,
      on: i => { yc[k] = ys[i]; const n = build(ys[i]); if (!n) return; ecUpd('wd' + k, n); document.querySelectorAll(`.hgc[data-k="wd${k}"]`).forEach(e => { e.querySelector('.hgh .ey').textContent = `${ey} · ${ys[i]}`; e.querySelector('.hgq').innerHTML = n.q; }); } } : null;
    out.push(wdCard({ k: 'wd' + k, sz: 'w', ic, ey: `${ey} · ${yy}`, info: hEsc(info), xu: '%', sl, ...o, ...extra }));
  };
  // vieta / reikšmė tarp šalių pasirinktais metais
  const rankB = (s, asc, rankBig, hk) => yy => { const rows = wdRows(s, yy, WD.g); if (!rows.length) return null;
    const me = rows.find(r => r[0] === c), g = rows.filter(r => inG(r[0])), m = wdMiss(rows.map(r => r[0]));
    return { q: me ? hq(hk, { yy: me[2], r: wdRank(g, c, asc), n: g.length, v: pv(me[1], s) }) : hq('nd', OECDD.c[c] && OECDD.c[c][s] ? { yy } : {}), big: me ? (rankBig ? `${wdRank(g, c, asc)} / ${g.length}` : pv(me[1], s)) : '–',
      sub: subJ([me ? `${cn} ${me[2]}: ${pv(me[1], s)}${rankBig ? '' : ' · ' + t.rank(wdRank(g, c, asc), g.length, t.gN[WD.g])}` : t.nd(cn), `${t.med} ${pv(wdMed(g.filter(r => r[2] === yy).map(r => r[1])), s)}`, asc ? t.lower : ''], m.note),
      vis: `<div class="wdscroll">${ecBars(rows.slice().sort((a, b) => asc ? a[1] - b[1] : b[1] - a[1]).map(([k, v, yr]) => [wdLab(k, yr, yy), BAL.includes(k) ? BCOL[k] : wdOther, v, pv(v, s), k === c, v]).concat(m.rows))}</div>` }; };
  // pokytis per 10 metų tarp šalių
  const chB = (s, asc, rankBig, p, hk) => yy => { const rows = wdChRows(s, yy); if (!rows.length) return null;
    const me = rows.find(r => r[0] === c), g = rows.filter(r => inG(r[0])), m = wdMiss(rows.map(r => r[0]));
    const cur = wdAt(c, s, yy, 1);
    return { q: me && cur ? hq(hk, { yy, y0: yy - 10, r: wdRank(g, c, asc), n: g.length, d: me[1], ad: num(Math.abs(me[1]), p), v: pv(cur[0], s) }) : hq('nd', OECDD.c[c] && OECDD.c[c][s] ? { yy } : {}), big: me ? (rankBig ? `${wdRank(g, c, asc)} / ${g.length}` : `${wdSg(me[1], p)} ${t.u.pp}`) : '–', cls: !rankBig && me ? (me[1] > 0 ? 'up' : me[1] < 0 ? 'down' : '') : '',
      sub: subJ([x.chS(yy - 10, yy), me ? `${cn} ${wdSg(me[1], p)} ${t.u.pp}` : t.nd(cn), `${t.med} ${wdSg(wdMed(g.map(r => r[1])), p)} ${t.u.pp}`], m.note),
      vis: `<div class="wdscroll">${ecBars(rows.slice().sort((a, b) => asc ? a[1] - b[1] : b[1] - a[1]).map(([k, v, yr]) => [wdLab(k, yr, yy), BAL.includes(k) ? BCOL[k] : wdOther, v, `${wdSg(v, p)} ${t.u.pp}`, k === c, v]).concat(m.rows))}</div>` }; };

  mk('a', 'building-bank', t.info.a, rankB('a', false, true, 'a'), wdYears('a'));
  const y1 = wdLastYear('a'), y0 = y1 - 10, ch = k => { const a = wdAt(k, 'a', y1, 1), b = wdAt(k, 'a', y0, 1); return a && b ? a[0] - b[0] : null; }, d = ch(c);
  out.push(wdCard({ k: 'wdgr', sz: 'w', ic: 'arrow-trending', ey: `${ey} · ${y0}–${y1}`, q: d == null ? hq('nd', { yy: y1 }) : hq('gr', { y0, yy: y1, d, ad: num(Math.abs(d), 1), v: `${wdNum(wdAt(c, 'a', y1, 1)[0])} %` }), big: d == null ? '–' : `${wdSg(d)} ${t.u.pp}`, cls: d > 0 ? 'up' : '',
    sub: hEsc([t.s.gr(y0, y1), ...BAL.filter(k => k !== c).map(k => ch(k) == null ? '' : `${wdName(k)} ${wdSg(ch(k))} ${t.u.pp}`)].filter(Boolean).join(' · ')), info: hEsc(t.info.gr),
    vis: wdLine(Math.max(OECDD.y[0], y0), y1) + ecBars(BAL.filter(k => ch(k) != null).map(k => [`${wdFlag(k)} ${wdName(k)}`, BCOL[k], Math.abs(ch(k)), `${wdSg(ch(k))} ${t.u.pp}`, k === c, ch(k)])) }));
  mk('grR', 'trophy', x.info.grR, chB('a', false, true, 1, 'grR'), wdYears('a').filter(v => v - 10 >= OECDD.y[0]));
  // atotrūkis nuo grupės medianos kiekvienais metais
  const gys = OECDD.y.filter(v => v >= 2005 && v <= y1), gap = gys.map(v => { const me = wdAt(c, 'a', v), md = wdMed(gk.map(k => (wdAt(k, 'a', v) || [])[0])); return me && md != null ? [v, me[0] - md, me[0], md] : null; }).filter(Boolean);
  if (gap.length) { const L = gap[gap.length - 1];
    out.push(wdCard({ k: 'wdgap', sz: 'w', ic: 'scales', ey: `${ey} · ${gap[0][0]}–${L[0]}`, q: hq('gap', { yy: L[0], d: L[1], ad: num(Math.abs(L[1]), 1) }), big: `${wdSg(L[1])} ${t.u.pp}`, cls: L[1] > 0 ? 'up' : 'down', xu: t.u.pp,
      sub: hEsc(x.gapS(`${cn} ${L[0]}`, `${wdNum(L[2])} %`, t.g[WD.g], `${wdNum(L[3])} %`)), info: hEsc(x.info.gap),
      vis: `<div class="wdscroll">${ecBars(gap.slice().reverse().map(([v, g2]) => [String(v), g2 >= 0 ? BCOL[c] : 'var(--neg, #b5452f)', g2, `${wdSg(g2)} ${t.u.pp}`, v === L[0], g2]))}</div>` })); }
  // ar dabar rekordas
  const pk = k => { const s = OECDD.c[k] && OECDD.c[k].a; if (!s) return null; let mx = -1, my = 0; s.forEach((v, i) => { if (v != null && v > mx) { mx = v; my = OECDD.y[i]; } }); const cur = wdAt(k, 'a', y1, 1); return cur ? { cur: cur[0], cy: cur[1], mx, my } : null; };
  const me2 = pk(c), gN = gk.filter(k => wdAt(k, 'a', y1)), rec = gN.filter(k => { const p = pk(k); return p && p.cy === y1 && p.cur >= p.mx - 1e-9; });
  if (me2) out.push(wdCard({ k: 'wdpeak', sz: 'w', ic: 'target-arrow', ey: `${ey} · 2001–${y1}`, q: hq('peak', { yy: me2.cy, rec: me2.cur >= me2.mx - 1e-9, v: `${wdNum(me2.cur)} %`, ad: num(me2.mx - me2.cur, 1), my: me2.my }), xu: '%', info: hEsc(x.info.peak),
    big: me2.cur >= me2.mx - 1e-9 ? `${x.yes} – ${wdNum(me2.cur)} %` : `${x.no}: ${wdSg(me2.cur - me2.mx)} ${t.u.pp}`, cls: me2.cur >= me2.mx - 1e-9 ? 'up' : 'down',
    sub: hEsc(x.recS(t.g[WD.g], y1, rec.length, gN.length)),
    vis: ecBars(BAL.map(k => [k, pk(k)]).filter(r => r[1]).map(([k, p]) => [`${wdFlag(k)} ${wdName(k)} ${p.cy}`, BCOL[k], p.cur, p.cur >= p.mx - 1e-9 ? `${wdNum(p.cur)} % · ${x.rec}` : `${wdNum(p.cur)} % · ${x.rec} ${wdNum(p.mx)} % (${p.my})`, k === c, p.cur])) }));
  // artimiausios šalys
  mk('near', 'globe', x.info.near, yy => { const rows = wdRows('a', yy, WD.g).filter(r => inG(r[0]) || BAL.includes(r[0])).sort((a, b) => b[1] - a[1]), i = rows.findIndex(r => r[0] === c); if (i < 0) return null;
    const nb = rows.slice(Math.max(0, i - 5), i + 6), cl = rows.filter(r => r[0] !== c).sort((a, b) => Math.abs(a[1] - rows[i][1]) - Math.abs(b[1] - rows[i][1]))[0];
    return { q: cl ? hq('near', { yy, k: wdName(cl[0]), w: `${wdNum(cl[1])} %` }) : hq('nd', { yy }), big: cl ? `${wdFlag(cl[0])} ${hEsc(wdName(cl[0]))}` : '–', sub: hEsc(cl ? x.nearS(`${cn} ${yy}:`, `${wdNum(rows[i][1])} %`, wdName(cl[0]), `${wdNum(cl[1])} %`) : ''),
      vis: ecBars(nb.map(([k, v, yr]) => [wdLab(k, yr, yy), BAL.includes(k) ? BCOL[k] : wdOther, v, `${wdNum(v)} %`, k === c, v])) }; }, wdYears('a'));
  // turto paskirstymas
  mk('eq', 'data-pie', t.info.eq, rankB('eq', false, false, 'eq'), wdYears('eq'));
  mk('mix', 'chart-multiple', x.info.mix, yy => { const rows = wdRows('eq', yy, WD.g); if (!rows.length) return null;
    const mix = k => { const at = s => (wdAt(k, s, yy, BAL.includes(k) ? 3 : 0) || [0])[0]; const e = at('eq'), b = at('bd'), cs = at('cs'); return [e, b, cs, Math.max(0, 100 - e - b - cs)]; };
    const me = rows.find(r => r[0] === c), mm = me && mix(c), m = wdMiss(rows.map(r => r[0])), op = [1, .55, .3, .12];
    const bars = rows.slice().sort((a, b) => b[1] - a[1]).map(([k, v, yr]) => { const q = mix(k), col = BAL.includes(k) ? BCOL[k] : 'var(--text-3)';
      return `<div class="r${k === c ? ' top' : ''}" data-x="${v}"><span class="n">${hEsc(wdLab(k, yr, yy))}</span><span class="t">${q.map((p, j) => `<i style="width:${p}%;background:${col};opacity:${op[j]}"></i>`).join('')}</span><b>${q.slice(0, 3).map(p => num(p, 0)).join(' / ')}</b></div>`; }).join('')
      + m.rows.map(r => `<div class="r"><span class="n">${hEsc(r[0])}</span><span class="t"></span><b>—*</b></div>`).join('');
    return { q: mm ? hq('mix', { yy: me[2], e: `${num(mm[0], 0)} %`, b: `${num(mm[1], 0)} %`, cs: `${num(mm[2], 0)} %` }) : hq('nd', OECDD.c[c] && OECDD.c[c].eq ? { yy } : {}), big: mm ? `${mm.slice(0, 3).map(p => num(p, 0)).join(' / ')} %` : '–', sub: subJ([`${yy}: ${x.lg.eq} / ${x.lg.bd} / ${x.lg.cs}; ${x.lg.ot} – ${mm ? num(mm[3], 0) + ' %' : ''}`], m.note),
      vis: `<div class="wdscroll"><div class="hgbars lg wdnrr">${bars}</div></div><div class="sel">${['eq', 'bd', 'cs', 'ot'].map((s, j) => `<span class="chip" style="opacity:${Math.max(.45, op[j])}">▮ ${hEsc(x.lg[s])}</span>`).join('')}</div>` }; }, wdYears('eq'));
  mk('eqch', 'arrow-trending', x.info.eqch, chB('eq', false, false, 1, 'eqch'), wdYears('eq').filter(v => wdChRows('eq', v).length));
  mk('ic', 'money-hand', t.info.ic, rankB('ic', true, false, 'ic'), wdYears('ic'));
  mk('icch', 'arrow-trending-down', x.info.icch, chB('ic', true, false, 2, 'icch'), wdYears('ic').filter(v => wdChRows('ic', v).length));
  // pakeitimo norma (OECD skelbia tik naujausią leidimą)
  const nk = [...new Set([...gk, ...BAL])].filter(k => OECDD.c[k] && OECDD.c[k].nrr), me = OECDD.c[c] && OECDD.c[c].nrr;
  if (nk.length) out.push(wdCard({ k: 'wdnrr', sz: 'w', ic: 'people', ey: `${ey} · ${me ? me[2] : ''}`, q: me ? hq('nrr', { m: WD.nm === 'm', v: `${wdNum(me[WD.nm === 'm' ? 0 : 1])} %` }) : hq('nd', {}), big: me ? `${wdNum(me[WD.nm === 'm' ? 0 : 1])} %` : '–',
    sub: hEsc([me ? `${cn}: ${t.s.nrrM} ${wdNum(me[0])} %, ${t.s.nrrV} ${wdNum(me[1])} %` : t.nd(cn), OECDD.eu_nrr && WD.g !== 'world' ? `ES-27: ${wdNum(OECDD.eu_nrr[0])} % / ${wdNum(OECDD.eu_nrr[1])} %` : ''].filter(Boolean).join(' · ')), xu: '%',
    info: hEsc(t.info.nrr + x.noSl), vis: `<div class="wdscroll">${wdNrr()}</div>`, ctl: wdSeg('nm', [['mv', `▮▯ ${t.s.nrrV}`], ['m', `▮ ${t.s.nrrM}`]], WD.nm || 'mv') }));
  if (nk.length) { const rows = nk.map(k => [k, OECDD.c[k].nrr[1] - OECDD.c[k].nrr[0]]).sort((a, b) => b[1] - a[1]), mv = rows.find(r => r[0] === c);
    out.push(wdCard({ k: 'wdnrrV', sz: 'w', ic: 'savings', ey: `${ey} · ${me ? me[2] : ''}`, q: mv ? hq('nrrV', { d: mv[1], ad: num(mv[1], 1) }) : hq('nd', {}), big: mv ? `${wdSg(mv[1])} ${t.u.pp}` : '–', xu: t.u.pp, info: hEsc(x.info.nrrV + x.noSl),
      sub: hEsc([me ? `${cn}: ${wdNum(me[0])} % → ${wdNum(me[1])} %` : t.nd(cn), `${t.med} ${wdSg(wdMed(rows.filter(r => inG(r[0])).map(r => r[1])))} ${t.u.pp}`].join(' · ')),
      vis: `<div class="wdscroll">${ecBars(rows.map(([k, v]) => [`${wdFlag(k)} ${wdName(k)}`, BAL.includes(k) ? BCOL[k] : wdOther, v, `${wdSg(v)} ${t.u.pp}`, k === c, v]))}</div>` })); }
  mk('br', 'arrow-swap', t.info.br, rankB('br', false, false, 'br'), wdYears('br'));
  return out.join('');
}
function wdFootMiss() {                                 // puslapio apačioje: kurių Baltijos šalių rodiklių OECD neskelbia (savininkas 2026-12-01)
  const x = WX(), L = [];
  BAL.forEach(k => { const d = OECDD.c[k]; if (!d) return; const miss = [];
    ['a', 'eq', 'ic', 'br', 'nrr'].forEach(s => { if (!d[s]) { miss.push(x.nm[s]); return; } if (s === 'nrr') return;
      let ly = 0; d[s].forEach((v, i) => { if (v != null) ly = OECDD.y[i]; }); if (ly && ly < wdLastYear(s) - 3) L.push(x.fTill(wdName(k), x.nm[s], ly)); });
    if (miss.length) L.unshift(x.fMiss(wdName(k), miss.join(', '))); });
  return L.length ? `<p class="note">${hEsc(x.foot)} ${hEsc(L.join(' '))} ${hEsc(x.fOwn)}</p>` : '';
}
function wdRender() {
  if (typeof OECDD === 'undefined' || !$('wdBody')) return;
  const t = W(); if (!WD.y || !OECDD.y.includes(WD.y)) WD.y = wdLastYear('a');
  $('wdT').textContent = t.t; $('wdL').textContent = t.l;
  $('wdBody').innerHTML = wdHero() + `<div class="hg jg wdg">${wdCards()}</div>`
    + `<div class="wdfoot"><button type="button" class="btn" id="wdXl">⤓ ${hEsc(t.xl)}</button><span>${t.rep}: ${WD_REP.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${hEsc(n)}</a>`).join(' · ')}</span></div>${wdFootMiss()}<p class="note">${hEsc(t.src)}</p>`;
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
