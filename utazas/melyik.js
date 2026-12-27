/* Sri Lanka vagy Costa Rica? Két út témánként egymás mellett. Az árak és a repülési adatok az utak-adatból számolódnak.
   Egészségügyi rész: gov.uk, CDC, Smartraveller (2026. dec. 27-én olvasva). */
window.Melyik = (() => {
  const u = id => 'u:' + id;
  const P = { hopper: u('1742281095661-29de44440bb6'), kokusz: u('1743947064386-23d317e8da5e'), sztupa: u('1707316325186-8a426d0ef2d4'), kolyok: u('1730432997123-76a755eb8941'), elefant: u('1674556275189-e78fd6223e6d'), dalawella: u('1748431031621-d5a752fd376c'), unawatuna: u('1665765415963-28b2fa36df8a'), galle: u('1783125385922-71933038f814'),
    casado: u('1743630458593-286a8ae99625'), tukan: u('1550853024-fae8cd4be47f'), majom: u('1632259836623-52c75874a42e'), este: u('1657092663605-a60d9bd2cfaa'), lajhar: u('1742909622626-33047bd667ec'), lajhar2: u('1743252492792-ceb9ed4e497a'), arenal: u('1705351978871-2b3316c25e6d'), hid: u('1592593210599-492c25d93ef9'), manuel: u('1778171452031-d376d736fae5'), manuel2: u('1580676875879-f20086f1e729'), vizeses: u('1628212094540-e65926c9d70b'),
    watarun: u('1736128023093-9a2d76b20cf2'), utca: u('1673449239841-06fb264eef2b'), miami: u('1620871105752-b535cedf4e72'), miami2: u('1647188234388-62f4b82ca08c'), aligator: u('1649036853210-39256f4d8885'), lagun: u('1778731252174-e7ef9e558cd6'), teknos: u('1666845992003-adaa79a59bf8'), viz: u('1524482131769-b23c0f633d7c'), homokpad: u('1762961881563-66852e1e4527'), teknos2: u('1743523477032-7c50373cf75a'), hajok: u('1693307379048-890167f73704'), balna: u('1568430328012-21ed450453ea'), delfin: u('1667537506790-55601bcfe1b4') };
  const MODE = {
    orszag: { t: 'A két ország', a: 'sri-lanka', b: 'costa-rica', x: [null, null], img: [P.elefant, P.lajhar], n: ['Sri Lanka', 'Costa Rica'], ido: ['+4,5 óra', '−7 óra'], ut: ['kb. 8–9 óra', 'kb. 9–10,5 óra'] },
    varos: { t: '+ nagyváros', a: 'bangkok-sri-lanka', b: 'costa-rica-miami', x: ['th', 'us'], img: [P.watarun, P.miami2], n: ['Bangkok + Sri Lanka', 'Miami + Costa Rica'], ido: ['+6, majd +4,5 óra', '−6, majd −7 óra'], ut: ['kb. 8–9 óra', 'kb. 9–10,5 óra'] },
    tenger: { t: '+ Maldív', a: 'sri-lanka-maldiv', b: 'costa-rica', x: ['mv', null], img: [P.lagun, P.lajhar], n: ['Sri Lanka + Maldív', 'Costa Rica'], ido: ['+4,5, majd +4 óra', '−7 óra'], ut: ['kb. 8–9 óra, plusz hajó', 'kb. 9–10,5 óra'] },
  };
  const NAME = { th: 'Bangkok', us: 'Miami', mv: 'Maldív-szigetek' };
  // egy téma: a/b = a két ország, th/us/mv = amit a párosítás hozzátesz, w = melyik mikor jobb
  const T = [
    { h: 'Mennyire új?', a: [P.sztupa, 'Fehér sztúpák, hindu templomok, tuktukok és teaültetvények. A trópusi Ázsia hangulata ismerős lehet, a kultúra viszont egészen más, mint Thaiföldön.'], b: [P.hid, 'Másik földrész, más erdő, más állatok. Lajhár, tukán és kolibri a vadonban csak Amerikában él, a spanyol nyelvű hétköznapok is újak.'],
      th: [P.watarun, 'Aranyló templomok, folyó és piacok. Az egyik legkönnyebben élvezhető ázsiai nagyváros.'], us: [P.miami, 'Art deco házak, kubai negyed, széles strand. Amerika és Latin-Amerika egyszerre.'], mv: [P.lagun, 'Pici lakott sziget a nyílt óceánon. Ilyen vizet a másik két hely nem tud.'],
      w: { orszag: 'Aki Ázsiában már otthon van, annak Costa Rica a nagyobb újdonság.', varos: 'Itt a legnagyobb a különbség: a Miami + Costa Rica pár két új világ egy úton.', tenger: 'Costa Rica az erdőtől új, a Maldív-szigetek a víztől.' } },
    { h: 'Állatok', a: [P.kolyok, 'Vadon élő elefántcsordák Udawalawéban, nyitott dzsipből, közelről. Mellettük pávák, krokodilok, makákók, a parton teknősök.'], b: [P.tukan, 'Lajhárok, tukánok, kapucinus- és bőgőmajmok, iguánák, kolibrik. Nem kell hozzájuk szafari: gyakran a szállás fái között ülnek.'],
      th: [null, 'A Lumpini park tavánál másfél méteres varánuszok sétálnak.'], us: [P.aligator, 'Aligátorok az Everglades mocsaraiban, légpárnás hajóról.'], mv: [P.teknos, 'Teknősök, ráják és kis zátonycápák a part közelében.'],
      w: { _: 'Sri Lanka egy nagy élmény, amit nem felejtetek el. Costa Rica minden nap ad valami kisebbet.' } },
    { h: 'Dzsungel és tájak', a: [P.galle, 'Szavanna és víztározó az elefántoknál, délen pálmás öblök és Galle régi erődje. Igazi dzsungeltúra ezen az útvonalon kevés van.'], b: [P.arenal, 'Az Arenal vulkán kúpja, függőhidak a lombok között, vízesés, termálvíz, aztán esőerdő, ami a strandig ér.'],
      th: [null, 'Városi napok, a természet itt még várat magára.'], us: [null, 'Az Everglades fűtengere, különben város és tengerpart.'], mv: [P.homokpad, 'Homokpadok és lagúna. Táj helyett itt a víz alatti világ a lényeg.'],
      w: { _: 'Ha a dzsungel a fontos, Costa Rica egyértelműen erősebb.' } },
    { h: 'Fürdés Olival', a: [P.unawatuna, 'Unawatuna védett, sekély öble februárban általában nyugodt. Polhenán, kb. 1 órára, zátony fogja fel a hullámokat, ez az egyik leggyerekbarátabb strand. Reggel a legsimább a víz.'], b: [P.manuel, 'A Playa Manuel Antonio a nemzeti parkban a környék legnyugodtabb strandja, a Biesanz pedig kis védett öböl. Más strandokon erős lehet az áramlat. La Fortunában gyerekmedencés termálfürdők várnak.'],
      us: [null, 'Hosszú homokos part, 23 fokos vízzel.'], mv: [P.lagun, 'Homokos, lassan mélyülő, nyugodt lagúna. Vízimentő nincs, és kevés az árnyék.'],
      w: { orszag: 'Fürdésre Sri Lanka a könnyebb.', varos: 'Fürdésre Sri Lanka a könnyebb.', tenger: 'Olival a Maldív-szigeteken a legjobb fürdeni, utána Sri Lanka déli partján.' },
      n: 'A Manuel Antonio park keddenként zárva, jegyet előre kell venni. Az aznapi vízről mindig kérdezzétek meg a helyieket.' },
    { h: 'Snorkeling', a: [P.teknos2, 'Polhena a legjobb hely: a zátony a partról is elérhető, és gyakran látni teknőst. Dalawellán is vannak teknősök, de ott erősebb lehet az áramlat.'], b: [P.manuel2, 'A Biesanz-öböl a legkézenfekvőbb, partról vagy katamaránnal. A látótávolság változó, ezért inkább kellemes program, mint fő élmény.'],
      us: [null, 'Snorkelingre nem ide jön az ember.'], mv: [P.viz, 'Itt a legjobb az egész listán: tiszta, langyos víz, korallok, és a parttól vagy rövid hajóúttal elérhető zátonyok.'],
      w: { orszag: 'Polhena miatt Sri Lanka jobb.', varos: 'Polhena miatt Sri Lanka jobb.', tenger: 'Ha a snorkeling tényleg számít, ez a pár viszi, messze.' },
      n: 'Olinak ez még ismerkedés: derékig érő víz, jól illeszkedő kis maszk, mellény vagy karúszó, és ti karnyújtásnyira. Teljes arcos maszkot ne kapjon.' },
    { h: 'Bálnák és delfinek', a: [P.hajok, 'Mirissából december és március között kék bálnát lehet látni, a Föld legnagyobb állatát. A hajók akár 20 km-re is kimennek, hullámos lehet, és több cég csak 5 vagy 7 éves kortól visz gyereket.'], b: [P.balna, 'December és március között hosszúszárnyú bálnák járnak a parthoz, delfinek egész évben vannak. Quepos közel van Manuel Antonióhoz, bálnára viszont Uvitában jobb az esély, nagyjából 1 órára.'],
      mv: [P.delfin, 'Pörgő delfinek egész évben, Dhiffushitól sokszor 15–20 perc hajóútra. Olival ez a legkönnyebb hajóút.'],
      w: { orszag: 'Úszni velük tilos, hajóról viszont láthatjátok őket. Olival Costa Rica a jobb választás.', varos: 'Úszni velük tilos, hajóról viszont láthatjátok őket. Olival Costa Rica a jobb választás.', tenger: 'Hajóról nézni szabad őket, úszni velük nem. Bálnára Costa Rica, delfinre a Maldív-szigetek a jobb.' },
      n: 'A tiltás Sri Lankára és Costa Ricára vonatkozik. Sri Lankán ettől még sokan árulják, ezeket kerüljétek. A Maldív-szigeteken nem találtunk országos tiltást, de nyílt vízben Olival semmiképp. Forrás: a Nemzetközi Bálnavédelmi Bizottság oldala <a href="https://wwhandbook.iwc.int/en/country-profiles/sri-lanka" target="_blank" rel="noopener">Sri Lankáról</a>, <a href="https://wwhandbook.iwc.int/en/country-profiles/costa-rica" target="_blank" rel="noopener">Costa Ricáról</a> és a <a href="https://wwhandbook.iwc.int/en/country-profiles/maldives" target="_blank" rel="noopener">Maldív-szigetekről</a>. A Costa Rica-i katamaránoknál 0–5 éves korra is van ár, de azt, hogy Olit tényleg felviszik-e, foglalás előtt kérdezzétek meg.' },
    { h: 'Olinak', a: [P.elefant, 'Elefánt a dzsip mellett, kölykök cumisüvegből, tuktukozás, homokvár a sekély öbölben. Sok nap egy helyen, kevés pakolással.'], b: [P.lajhar2, 'Lajhárkeresés, függőhíd, langyos medencék a vulkánnál, majmok a strand fölött. Több séta, és a hosszabb autóutakhoz mese kell.'],
      th: [null, 'Folyami hajó és cápás alagút az akváriumban. A meleg és a tömeg viszont hamar elfárasztja.'], us: [null, 'Színes bódék a parton, játszóterek, a Frost Science akváriuma.'], mv: [null, 'Bokáig érő meleg víz és homok egész nap.'],
      w: { _: 'Mindkettő nagyon jó neki. Sri Lanka kényelmesebb, Costa Rica kalandosabb.' } },
    { h: 'Egy átlagos nap', a: [P.dalawella, 'Reggeli a parton, délelőtt fürdés, délután séta Galle falain vagy egy masszázs, este friss hal. Bármikor lehet semmit sem csinálni.'], b: [P.vizeses, 'Reggel vezetett állatles, délben vízesés vagy függőhíd, délután termálvíz. A második héten már strand, délelőttönként nemzeti park.'],
      th: [null, 'Előtte három mozgalmas városi nap.'], us: [null, 'Előtte három könnyű nap strandon és városban.'], mv: [null, 'A végén több olyan nap, amikor az egyetlen kérdés, hogy melyik oldalon ússzatok.'],
      w: { orszag: 'Aktív pihenésnek Costa Rica jobb, lassításnak Sri Lanka.', varos: 'Mindkettő mozgalmasabb, mint a nagyváros nélküli változat, és eggyel több repüléssel jár.', tenger: 'Ez a pár előbb kaland, aztán igazi pihenés. Costa Rica végig aktívabb.' } },
    { h: 'Ételek és italok', a: [P.hopper, 'Hopper (ropogós rizslisztes tálka tojással), dhal, kottu, grillezett hal, mangó. A curryk alapból csípősek, ezért kérni kell az enyhét. Inni királykókuszt és ceyloni teát.'], b: [P.casado, 'Casado: rizs, bab, sült főzőbanán, saláta, hal vagy csirke. Reggelire gallo pinto tojással. Alig csípős. Inni gyümölcsös batidót, kókuszvizet és kiváló kávét.'],
      th: [P.utca, 'Az utcai konyha a város egyik fő élménye. Itt is szólni kell, hogy ne legyen csípős.'], us: [null, 'Kubai szendvics, tengeri ételek, minden, amit egy gyerek ismer. Drágább, mint a többi hely.'], mv: [null, 'Friss tonhal, egyszerű szigeti konyha. A lakott szigeteken nincs alkohol.'],
      w: { orszag: 'Sri Lanka izgalmasabb és olcsóbb, Costa Rica könnyebb, ha nem szeretitek a csípőset.', varos: 'Bangkok konyhája a legerősebb az egészben. Csípős nélkül Costa Rica és Miami az egyszerűbb.', tenger: 'Costa Rica a könnyebb, ha nem szeretitek a csípőset. A Maldív-szigetekre nem az ételek miatt megy az ember.' } },
    { h: 'Emberek', a: [P.kokusz, 'Nagyon kedvesek a gyerekekkel, Olit sokan meg fogják szólítani. Angollal jól boldogultok. A turistás helyeken a tuktukosokkal előre meg kell egyezni az árban.'], b: [P.este, 'Nyugodt, barátságos tempó, a „pura vida” tényleg mindennapos köszönés. A turistás helyeken beszélnek angolul, máshol pár spanyol szó sokat segít.'],
      th: [null, 'Udvarias, gyerekbarát város, ahol mindenre van megoldás.'], us: [null, 'Laza, nemzetközi, sokszor inkább spanyolul, mint angolul.'], mv: [null, 'Csendes, vallásos szigeti élet. Fürdőruhában csak a kijelölt strandon lehettek.'],
      w: { _: 'Ebben nincs rossz választás.' } },
  ];
  const HEALTH = {
    sl: ['Komoly baj esetén', ['Vidéken kevés a jó ellátás, súlyosabb esetben Colombóba visznek. Unawatunától ez autópályán nagyjából 2 óra.', 'Gallében, a strandtól kb. 15 percre van magánkórház éjjel-nappali ügyelettel (Asiri). Udawalawénál a legközelebbi nagyobb kórház Embilipitiyában van.', 'Csak palackozott vagy forralt vizet igyatok, jégkockával is óvatosan.', 'Malária nincs. Dengue és chikungunya van, ezért a szúnyogriasztó fontos.', 'Veszettség a kutyák között előfordul, és az oltóanyag nehezen elérhető: kutyát, majmot ne simogassatok.', 'Bizonyos gyógyszerekből hiány van, a sajátotokat vigyétek magatokkal.']],
    cr: ['Komoly baj esetén', ['A brit külügy szerint az ellátás általában jó színvonalú, az ausztrál szerint csak alapszintű, súlyos esetben külföldre szállítással. A legjobb magánkórházak San Joséban vannak, mindkét helytől 2,5–3 órára.', 'La Fortunában több éjjel-nappali magánrendelő van, kórház Ciudad Quesadában, 45–60 percre. Quepos kórháza Manuel Antonio mellett van, állandó ügyelettel.', 'A csapvíz a nagyobb turistahelyeken többnyire iható, de a hivatalos tanácsok óvatosabbak. Olinak biztosabb a palackozott.', 'Malária: a La Fortunát is magába foglaló Alajuela tartományra az amerikai járványügy megelőző gyógyszert javasol. Ezt utazásorvossal kell megbeszélni, Oli miatt különösen.', 'Dengue van, északnyugaton chikungunya-járvány, San José környékén hepatitis A-járvány. Az utóbbi ellen van oltás.']],
    th: 'Bangkokban kiváló, nemzetközi magánkórházak vannak.', us: 'Miamiban nagyon jó, de rendkívül drága az ellátás. Külön ellenőrizni kell, hogy a biztosítás az USA-ra is érvényes, magas összeghatárral.', mv: 'Dhiffushin csak kis rendelő van, komolyabb bajjal gyorshajóval kell Maléba menni. Ez a leggyengébb pontja ennek az útnak.',
  };
  const BAD = {
    sl: ['Lassú utak: 100 km is eltarthat 3 óráig.', 'A brit külügy most áradás- és földcsuszamlás-veszélyre figyelmeztet, és üzemanyagkorlátozás is van. A turisták autóira külön szabályt ígértek.', 'A parton néhol erős az árusok nyomulása.'],
    cr: ['Ez a drágább út, és a helyi árak is magasabbak.', 'La Fortunában februárban is eshet, a vulkánt pedig felhő takarhatja.', 'Hét óra időeltolódás: Oli az első napokon hajnalban fog kelni.'],
    th: 'Bangkokban 33 fok és nagy forgalom vár.', us: 'Miamiban februárban csak kb. 24 fok van, és mindhármótoknak ESTA kell.', mv: 'A lakott szigeteken ramadán lesz, napközben néhány étterem zárva tarthat.',
  };
  const END = {
    orszag: [['Sri Lanka, ha…', ['kevesebbet költenétek', 'sok nap kellene egy helyen, a parton', 'az elefántok miatt mennétek']], ['Costa Rica, ha…', ['most tényleg valami újat akartok', 'a dzsungel és az állatok a lényeg', 'nem akartok az Öböl-térségben átszállni']]],
    varos: [['Bangkok + Sri Lanka, ha…', ['az ételek és a nagyváros is az élmény része', 'kevesebbet költenétek', 'belefér egy forró, mozgalmas kezdés']], ['Miami + Costa Rica, ha…', ['két új világot látnátok egy úton', 'könnyű, gyerekbarát kezdést szeretnétek', 'rendben van az ESTA és a drágább biztosítás']]],
    tenger: [['Sri Lanka + Maldív, ha…', ['a snorkeling tényleg fontos', 'előbb kaland kell, aztán igazi pihenés', 'elfogadjátok, hogy a kis szigeten messze az orvos']], ['Costa Rica, ha…', ['inkább az erdő, mint a víz', 'végig szárazföldön, orvoshoz közelebb lennétek', 'nem akartok az Öböl-térségben átszállni']]],
  };
  const SRC = [['Brit külügy: Sri Lanka', 'https://www.gov.uk/foreign-travel-advice/sri-lanka'], ['Brit külügy: Costa Rica', 'https://www.gov.uk/foreign-travel-advice/costa-rica/health'], ['CDC: Sri Lanka', 'https://wwwnc.cdc.gov/travel/destinations/traveler/none/sri-lanka'], ['CDC: Costa Rica', 'https://wwwnc.cdc.gov/travel/destinations/traveler/none/costa-rica'], ['Smartraveller: Sri Lanka', 'https://www.smartraveller.gov.au/destinations/asia/sri-lanka'], ['Smartraveller: Costa Rica', 'https://www.smartraveller.gov.au/destinations/americas/costa-rica']];
  const GULF = /Doha|Dubaj|Abu|Sardzsa/;

  let nap = 0; // melyik minta-nap látszik
  function render(main, id) {
    Utak.leave(); const key = MODE[id] ? id : 'orszag', M = MODE[key], H = Utak.help, S = Utak.S, o = S.o === 'VIE' ? 'VIE' : 'BUD';
    const R = [M.a, M.b].map(c => H.of(c, o)), both = f => R.map(f), ex = i => M.x[i];
    const vias = r => [...new Set(r.X.fl.legs.filter(l => l.st).map(l => l.via && !/^(Miami|Bécs)$/.test(l.via) ? l.via.split(',')[0] : 'egy átszállás'))].join(', ');
    const longest = r => r.stops.reduce((a, s) => s.n > a.n ? s : a);
    const cell = (i, body) => `<div class="mq-c ${i ? 'b' : 'a'}">${body}</div>`, pair = f => `<div class="mq-2">${cell(0, f(0))}${cell(1, f(1))}</div>`;
    const cn = i => i ? 'Costa Rica' : 'Sri Lanka';
    // képkártyák: oldalra húzhatók, a képre bökve nagyban nyílnak
    const shots = [];
    const card = (c, who) => { shots.push([c, who]); return `<figure class="mq-k1"><button data-kep="${shots.length - 1}" aria-label="${c[1]}, nagyban"><img src="${IMG('u:' + c[0], 760)}" alt="" loading="lazy">${who ? `<i>${who}</i>` : ''}</button><figcaption><b>${c[1]}</b>${c[2]}</figcaption></figure>`; };
    const strip = (i, k) => { const own = k[i ? 'b' : 'a'] || [], e = (ex(i) && k[ex(i)]) || [];
      return `<div class="mq-g"><div class="mq-gs" tabindex="0" aria-label="${cn(i)} képekben">${own.map(c => card(c, '')).join('')}${e.map(c => card(c, NAME[ex(i)])).join('')}</div><div class="mq-gn"><button data-g="-1" aria-label="Előző kép">‹</button><span>1 / ${own.length + e.length}</span><button data-g="1" aria-label="Következő kép">›</button></div></div>`; };
    const day = (i, k) => { const d = k.napok[nap][1 + i];
      return `<ol class="mq-d">${d.map(x => `<li${x[3] ? '' : ' class="ures"'}><time>${x[0]}</time><div><b>${x[1]}</b><p>${x[2]}</p></div>${x[3] ? `<img src="${IMG('u:' + x[3], 300)}" alt="" loading="lazy">` : ''}</li>`).join('')}</ol>`; };
    const topic = (t, ti) => { const k = MELYIK_K[t.h] || {};
      return `<section class="mq-t" id="mq${ti}"><h2>${t.h}</h2>${k.napok ? `<div class="seg mq-ns" role="group" aria-label="Melyik nap?">${k.napok.map((n, x) => `<button data-nap="${x}" class="${x === nap ? 'on' : ''}" aria-pressed="${x === nap}">${n[0]}</button>`).join('')}</div>` : ''}${pair(i => {
      const s = i ? t.b : t.a, e = ex(i) && t[ex(i)], n = `<b class="mq-n">${cn(i)}</b>`;
      return `${k.napok ? n + day(i, k) : strip(i, k) + n}<p>${s[1]}</p>${e ? `<b class="mq-n">${NAME[ex(i)]}</b><p>${e[1]}</p>` : ''}${k.nagy ? `<div class="mq-f"><strong>${k.nagy[i][0]}</strong><span>${k.nagy[i][1]}</span></div>` : ''}`; })}<p class="mq-w">${t.w[key] || t.w._}</p>${t.n ? `<p class="note">${t.n}</p>` : ''}</section>`; };
    const rows = [
      ['Ár mindennel', both(r => `<b>${H.m(H.shown(r))}</b>`)], ['Ebből repjegy', both(r => H.m(H.sh(r.fl)))], ['Szállás', both(r => H.m(H.sh(r.stay)))], ['Étkezés, autó, programok (becslés)', both(r => H.m(H.sh(r.other)))], ['Hol alszotok?', both(r => r.stops.map(s => `${H.nev(s)}, ${s.n} éj`).join('<br>'))], ['Dátum', both(r => r.X.dates)],
      ['Leghosszabb repülés, átszállással', both(r => H.durT(r.max))], ['Átszállás', both(r => vias(r) || 'nincs')], ['Autózás helyben, összesen', M.ut], ['Leghosszabb egy helyben', both(r => { const s = longest(r); return `${s.n} éj, ${H.nev(s)}`; })], ['Szállások száma', both(r => r.stops.length)], ['Időeltolódás', M.ido],
      ['Februári idő a parton', ['30 °C, a víz 28 °C', '31 °C, a víz 28 °C']]];
    const gulf = R.map(r => r.X.fl.legs.some(l => GULF.test(l.via || '')));
    const list = (i, base, extra) => `<b class="mq-n">${cn(i)}</b><ul>${base.map(x => `<li>${x}</li>`).join('')}</ul>${ex(i) ? `<b class="mq-n">${NAME[ex(i)]}</b><p>${extra[ex(i)]}</p>` : ''}`;
    main.innerHTML = `<div class="ut mq" data-nopp data-uj>
      <div class="mq-h"><h1>Sri Lanka vagy Costa Rica?</h1>${[0, 1].map(i => `<a class="mq-s" href="#/ut/${i ? M.b : M.a}"><img src="${IMG(M.img[i], 1400)}" alt=""><span><b>${M.n[i]}</b><em>${H.m(H.shown(R[i]))} · leghosszabb repülés ${H.durT(R[i].max)}</em></span></a>`).join('')}</div>
      <div class="ut-w"><div class="mq-k"><div class="seg" role="group" aria-label="Mit hasonlítsunk?">${Object.entries(MODE).map(([k, v]) => `<button data-mq="${k}" class="${k === key ? 'on' : ''}" aria-pressed="${k === key}">${v.t}</button>`).join('')}</div><div class="seg" role="group" aria-label="Honnan indultok?">${['BUD', 'VIE'].map(k => `<button data-mo="${k}" class="${k === o ? 'on' : ''}" aria-pressed="${k === o}">${H.honnan(k)}</button>`).join('')}</div></div>
      <nav class="mq-j" aria-label="Ugrás témához">${[...T.map(t => t.h), 'Út és ár', 'Ha valaki rosszul lesz', 'Ami csalódás lehet'].map((h, i) => `<button data-j="mq${i}">${h.replace(/\?$/, '')}</button>`).join('')}</nav>
      ${T.map(topic).join('')}
      <section class="mq-t" id="mq${T.length}"><h2>Út és ár</h2><table class="mq-tb"><thead><tr><th></th><th>${M.n[0]}</th><th>${M.n[1]}</th></tr></thead><tbody>${rows.map(([n, v]) => `<tr><th>${n}</th><td>${v[0]}</td><td>${v[1]}</td></tr>`).join('')}</tbody></table>
        <p class="note">Az ár ${H.vx()}, repjeggyel, szállással, étkezéssel és programokkal.</p>
        ${gulf[0] ? '<div class="warn"><b>Átszállás az Öböl-térségben.</b> A Sri Lanka-i út Dohán vagy az Emírségeken át megy. A brit külügy most légtérzárakra és törölt járatokra figyelmeztet a közel-keleti helyzet miatt. A nagy repterek december végén működtek, de foglalás előtt ezt újra meg kell nézni, és módosítható jegyet érdemes venni.</div>' : ''}</section>
      <section class="mq-t" id="mq${T.length + 1}"><h2>Ha valaki rosszul lesz</h2>${pair(i => list(i, i ? HEALTH.cr[1] : HEALTH.sl[1], HEALTH))}
        <p class="mq-w">Vidéken mindkét országban messze van a legjobb kórház. A brit külügy Costa Rica ellátását írja le jobbnak, Sri Lankán viszont nincs malária.</p>
        <p class="note">Mindkettőhöz: biztosítás betegszállítással, hepatitis A és kanyaró elleni védettség ellenőrzése, Olinak lázcsillapító és rehidratáló por. Februári induláshoz most érdemes időpontot kérni az utazásorvoshoz. Olvasva dec. 27-én: ${SRC.map(s => `<a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a>`).join(' · ')}. A helyi rendelők adatai utazási oldalakról valók, indulás előtt ellenőrizzétek.</p></section>
      <section class="mq-t" id="mq${T.length + 2}"><h2>Ami csalódás lehet</h2>${pair(i => list(i, i ? BAD.cr : BAD.sl, BAD))}</section>
      <section class="mq-t mq-e"><h2>Akkor ezt, ha…</h2>${pair(i => { const e = END[key][i]; return `<h3>${e[0]}</h3><ul>${e[1].filter(x => gulf[0] || !/Öböl-térség/.test(x)).map(x => `<li>${x}</li>`).join('')}</ul><a class="btn" href="#/ut/${i ? M.b : M.a}">Megnézem ezt az utat</a>`; })}</section>
      <p class="note">Képek: Unsplash. Néhány kép hangulatkép, nem pontosan a leírt helyen készült. A leírások egy része általános tudásból való, az árak a többi oldaléval egyeznek.</p><p class="ut-foot"><a href="#/">← Összes út</a></p></div></div>`;
    const again = k => { const y = scrollY; render(main, k); scrollTo({ top: y, behavior: 'instant' }); };
    main.querySelectorAll('[data-mq]').forEach(b => b.onclick = () => { history.replaceState(null, '', '#/melyik/' + b.dataset.mq); again(b.dataset.mq); });
    main.querySelectorAll('[data-j]').forEach(b => b.onclick = () => main.querySelector('#' + b.dataset.j).scrollIntoView({ behavior: 'smooth' }));
    main.querySelectorAll('[data-nap]').forEach(b => b.onclick = () => { nap = +b.dataset.nap; again(key); });
    main.querySelectorAll('.mq-g').forEach(g => {
      const s = g.querySelector('.mq-gs'), n = s.children.length, lab = g.querySelector('.mq-gn span'), [prev, next] = g.querySelectorAll('.mq-gn button');
      const step = () => s.children.length > 1 ? s.children[1].offsetLeft - s.children[0].offsetLeft : 1;
      const at = () => s.scrollLeft + s.clientWidth >= s.scrollWidth - 4 ? n - 1 : Math.min(n - 1, Math.round(s.scrollLeft / step()));
      const upd = () => { const i = at(); lab.textContent = `${i + 1} / ${n}`; prev.disabled = i === 0; next.disabled = i === n - 1; };
      g.querySelectorAll('[data-g]').forEach(b => b.onclick = () => s.scrollTo({ left: (at() + +b.dataset.g) * step(), behavior: 'smooth' }));
      s.addEventListener('scroll', upd, { passive: true }); prev.disabled = true; next.disabled = n < 2;
    });
    main.querySelectorAll('[data-kep]').forEach(b => b.onclick = () => big(shots, +b.dataset.kep));
    main.querySelectorAll('[data-mo]').forEach(b => b.onclick = () => { S.o = b.dataset.mo; H.save(); again(key); });
  }
  // egy kép nagyban, lapozva; Esc vagy a háttér bezárja
  function big(shots, i) {
    const d = document.createElement('dialog'); d.className = 'mq-big'; d.setAttribute('aria-label', 'Kép nagyban');
    const show = () => { const [c, who] = shots[i]; d.innerHTML = `<img src="${IMG('u:' + c[0], 1600)}" alt=""><p><b>${c[1]}${who ? ', ' + who : ''}</b> ${c[2]}</p><button class="x" aria-label="Bezárás">×</button><button class="p" aria-label="Előző">‹</button><button class="n" aria-label="Következő">›</button>`; };
    const go = k => { i = (i + k + shots.length) % shots.length; show(); };
    d.onclick = e => { const b = e.target.closest('button'); if (!b) { if (e.target === d) d.close(); return; } b.className === 'x' ? d.close() : go(b.className === 'n' ? 1 : -1); };
    d.onkeydown = e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    let x0 = null; d.ontouchstart = e => { x0 = e.touches[0].clientX; }; d.ontouchend = e => { const m = e.changedTouches[0].clientX - x0; if (Math.abs(m) > 50) go(m < 0 ? 1 : -1); };
    const off = () => d.close(); addEventListener('hashchange', off);
    d.onclose = () => { removeEventListener('hashchange', off); d.remove(); };
    show(); document.body.append(d); d.showModal();
  }
  return { render };
})();
