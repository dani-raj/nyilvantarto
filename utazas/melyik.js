/* Bangkok + Sri Lanka (bónusz: Maldív) és Miami + Costa Rica témánként egymás mellett. Az árak és a repülési adatok az utak-adatból számolódnak.
   Egészségügyi rész: gov.uk, CDC, Smartraveller (2026. dec. 27-én olvasva). */
window.Melyik = (() => {
  const HELY = { th: 'Bangkok', us: 'Miami', sl: 'Sri Lanka', cr: 'Costa Rica', mv: 'Maldív-szigetek' };
  // egy téma: helyenként egy bekezdés, w = melyik mikor jobb, n = apró betűs tudnivaló
  const T = [
    { h: 'Mennyire új?', th: 'Aranyló templomok, folyó és piacok. Az egyik legkönnyebben élvezhető ázsiai nagyváros, de hangulatra ismerős terep annak, aki járt már a környéken.', us: 'Art deco házak, kubai negyed, széles strand. Amerika és Latin-Amerika egyszerre, Ázsia után teljes váltás.',
      sl: 'Fehér sztúpák, hindu templomok, tuktukok és teaültetvények. A trópusi Ázsia hangulata ismerős lehet, a kultúra viszont egészen más, mint Thaiföldön.', cr: 'Másik földrész, más erdő, más állatok. Lajhár, tukán és kolibri a vadonban csak Amerikában él, a spanyol nyelvű hétköznapok is újak.', mv: 'Pici lakott sziget a nyílt óceánon. Ilyen vizet a másik négy hely nem tud.',
      w: 'Aki Ázsiában már otthon van, annak a Miami + Costa Rica pár a nagyobb újdonság: két új világ egy úton.' },
    { h: 'Állatok', th: 'Városi állatles: varánuszok a parkban, cápák az akváriumban. Az igazi vadon ezután jön.', us: 'Meglepően jó hely: aligátorok, lamantinok, pelikánok, gémek, mind egy órán belül a várostól.',
      sl: 'Vadon élő elefántcsordák Udawalawéban, nyitott dzsipből, közelről. Mellettük pávák, krokodilok, makákók, a parton teknősök.', cr: 'Lajhárok, tukánok, kapucinus- és bőgőmajmok, iguánák, kolibrik. Nem kell hozzájuk szafari: gyakran a szállás fái között ülnek.', mv: 'Itt minden a vízben van, és sokszor a partról is látszik: ráják, kis cápák, gémek.',
      w: 'Sri Lanka egy nagy élmény, amit nem felejtetek el. Costa Rica minden nap ad valami kisebbet. A városok közül Miami viszi.' },
    { h: 'Dzsungel és tájak', th: 'Városi látkép: templomtornyok, folyó, felhőkarcolók. A természet itt még várat magára.', us: 'Strand, öböl és az Everglades fűtengere. Lapos, tágas, fényes.',
      sl: 'Szavanna és víztározó az elefántoknál, délen pálmás öblök és Galle régi erődje. Igazi dzsungeltúra ezen az útvonalon kevés van.', cr: 'Az Arenal vulkán kúpja, függőhidak a lombok között, vízesés, termálvíz, aztán esőerdő, ami a strandig ér.', mv: 'Homok, pálma, víz, ég. Táj helyett itt a színek változnak.',
      w: 'Ha a dzsungel a fontos, Costa Rica egyértelműen erősebb.' },
    { h: 'Fürdés Olival', th: 'Tenger nincs, medence szinte mindenhol. Szálláskeresésnél ez legyen az első szempont.', us: 'Hosszú homokos part, vízimentőkkel. A víz 23 fok körüli, Olinak rövid pancsolásra jó.',
      sl: 'Unawatuna védett, sekély öble februárban általában nyugodt. Polhenán, kb. 1 órára, zátony fogja fel a hullámokat, ez az egyik leggyerekbarátabb strand. Reggel a legsimább a víz.', cr: 'A Playa Manuel Antonio a nemzeti parkban a környék legnyugodtabb strandja, a Biesanz pedig kis védett öböl. Más strandokon erős lehet az áramlat. La Fortunában gyerekmedencés termálfürdők várnak.', mv: 'Homokos, lassan mélyülő, meleg lagúna, közvetlenül a szállás mellett. Vízimentő nincs, délben kevés az árnyék.',
      w: 'Fürdésre a Maldív-szigetek a legjobb, utána Sri Lanka déli partja. A két város közül Miaminak van strandja, Bangkoknak melege.',
      n: 'A Manuel Antonio park keddenként zárva, jegyet előre kell venni. Az aznapi vízről mindig kérdezzétek meg a helyieket.' },
    { h: 'Snorkeling', th: 'Ez a rész Bangkokban kimarad.', us: 'A városnál nincs igazán mit nézni. A zátonyokhoz délre kell autózni.',
      sl: 'Polhena a legjobb hely: a zátony a partról is elérhető, és gyakran látni teknőst. Dalawellán is vannak teknősök, de ott erősebb lehet az áramlat.', cr: 'A Biesanz-öböl a legkézenfekvőbb, partról vagy katamaránnal. A látótávolság változó, ezért inkább kellemes program, mint fő élmény.', mv: 'Itt a legjobb az egész listán, főleg rövid hajóúttal: teknősök, korallkertek, tiszta víz. A fő strandról közepes.',
      w: 'Ha a snorkeling tényleg számít, a Maldív bónusz dönt. Nélküle Polhena miatt Sri Lanka jobb, mint Costa Rica.',
      n: 'Olinak ez még ismerkedés: derékig érő víz, jól illeszkedő kis maszk, mellény vagy karúszó, és ti karnyújtásnyira. Teljes arcos maszkot ne kapjon.' },
    { h: 'Bálnák és delfinek', th: 'A Thai-öbölben élnek bálnák, de a szezonjuk inkább ősszel van. Februárban ezzel ne számoljatok.', us: 'Delfin szerencsével az öbölben, lamantin télen jó eséllyel. Bálnáért nem ide jön az ember.',
      sl: 'Mirissából december és március között kék bálnát lehet látni, a Föld legnagyobb állatát. A hajók akár 20 km-re is kimennek, hullámos lehet, és több cég csak 5 vagy 7 éves kortól visz gyereket.', cr: 'December és március között hosszúszárnyú bálnák járnak a parthoz, delfinek egész évben vannak. Quepos közel van Manuel Antonióhoz, bálnára viszont Uvitában jobb az esély, nagyjából 1 órára.', mv: 'Pörgő delfinek egész évben, sokszor 15–20 perc hajóútra. Olival ez a legkönnyebb hajóút.',
      w: 'Hajóról nézni szabad őket, úszni velük nem. Olival bálnára Costa Rica, delfinre a Maldív-szigetek a jobb.',
      n: 'A tiltás Sri Lankára és Costa Ricára vonatkozik. Sri Lankán ettől még sokan árulják, ezeket kerüljétek. A Maldív-szigeteken nem találtunk országos tiltást, de nyílt vízben Olival semmiképp. Forrás: a Nemzetközi Bálnavédelmi Bizottság oldala <a href="https://wwhandbook.iwc.int/en/country-profiles/sri-lanka" target="_blank" rel="noopener">Sri Lankáról</a>, <a href="https://wwhandbook.iwc.int/en/country-profiles/costa-rica" target="_blank" rel="noopener">Costa Ricáról</a> és a <a href="https://wwhandbook.iwc.int/en/country-profiles/maldives" target="_blank" rel="noopener">Maldív-szigetekről</a>. A Costa Rica-i katamaránoknál 0–5 éves korra is van ár, de azt, hogy Olit tényleg felviszik-e, foglalás előtt kérdezzétek meg.' },
    { h: 'Olinak', th: 'Hajó, tuktuk, akvárium, játszótér. Délelőtt és késő délután működik, délben a meleg és a tömeg hamar elfárasztja.', us: 'Strand, játszótér, akvárium, aligátorok. A legkönnyebb hely: ismerős ételek, széles járdák, klíma.',
      sl: 'Elefánt a dzsip mellett, kölykök cumisüvegből, tuktukozás, homokvár a sekély öbölben. Sok nap egy helyen, kevés pakolással.', cr: 'Lajhárkeresés, függőhíd, langyos medencék a vulkánnál, majmok a strand fölött. Több séta, és a hosszabb autóutakhoz mese kell.', mv: 'Bokáig érő meleg víz és homok egész nap, autók nélkül. Neki valószínűleg ez lenne a paradicsom.',
      w: 'Mindkét út nagyon jó neki. Miami könnyebb terep, mint Bangkok. Sri Lanka kényelmesebb, Costa Rica kalandosabb.' },
    { h: 'Egy átlagos nap', th: 'Három-négy mozgalmas városi nap az út elején.', us: 'Három könnyű nap strandon és városban, autózás nélkül is.',
      sl: 'Az elején szafari, utána lassú napok a parton. Bármikor lehet semmit sem csinálni.', cr: 'Az első hét erdő és vulkán, a másodikon már strand, délelőttönként nemzeti park.', mv: 'Az út végén több olyan nap, amikor az egyetlen kérdés, hogy melyik oldalon ússzatok.',
      w: 'Aktív pihenésnek a Miami + Costa Rica pár jobb. Ha a végén igazi megállás kell, a Maldív bónusz adja meg.' },
    { h: 'Ételek és italok', th: 'Az utcai konyha a város egyik fő élménye. Szólni kell, hogy ne legyen csípős: „mai phet”.', us: 'Kubai konyha, tengeri ételek, és minden, amit egy gyerek ismer. Drágább, mint a többi hely.',
      sl: 'Hopper, dhal, kottu, grillezett hal, mangó. A curryk alapból csípősek, ezért kérni kell az enyhét. Inni királykókuszt és ceyloni teát.', cr: 'Rizs, bab, sült főzőbanán, saláta, hal vagy csirke, vagyis casado. Alig csípős. Inni gyümölcsös batidót, kókuszvizet és kiváló kávét.', mv: 'Friss tonhal minden formában, egyszerű szigeti konyha, sok helyen büfévacsora a parton. Alkohol nincs.',
      w: 'Bangkok konyhája a legerősebb az egészben. Csípős nélkül Miami és Costa Rica az egyszerűbb.' },
    { h: 'Emberek', th: 'Udvarias, gyerekbarát város, ahol mindenre van megoldás. A királyi családról viccelni tilos.', us: 'Laza, nemzetközi, sokszor inkább spanyolul, mint angolul.',
      sl: 'Nagyon kedvesek a gyerekekkel, Olit sokan meg fogják szólítani. Angollal jól boldogultok. A turistás helyeken a tuktukosokkal előre meg kell egyezni az árban.', cr: 'Nyugodt, barátságos tempó, a „pura vida” tényleg mindennapos köszönés. A turistás helyeken beszélnek angolul, máshol pár spanyol szó sokat segít.', mv: 'Csendes, vallásos szigeti élet, ahol mindenki ismer mindenkit.',
      w: 'Ebben nincs rossz választás.' },
  ];
  const HEALTH = {
    th: ['A magánkórházak kiválóak, sok az angolul beszélő orvos. Ez az egész lista egyik legjobb helye, ha baj van.', 'A kórházak fizetési garanciát kérnek a kezelés előtt, ezért a biztosítás papírja legyen a telefonotokon.', 'Dengue előfordul, a szúnyogriasztó itt is kell. Csapvizet ne igyatok.', 'A légszennyezettség Olinak is számít: rossz napon bent legyetek.'],
    us: ['Nagyon jó, de rendkívül drága az ellátás. Külön ellenőrizni kell, hogy a biztosítás az USA-ra is érvényes, magas összeghatárral.', 'Gyermekkórház és ügyelet a városban is van. Sima gond esetén egy „urgent care” rendelő olcsóbb és gyorsabb, mint a sürgősségi.', 'A magyar recept nem érvényes, a saját gyógyszert vigyétek.', 'A csapvíz iható.'],
    sl: ['Vidéken kevés a jó ellátás, súlyosabb esetben Colombóba visznek. Unawatunától ez autópályán nagyjából 2 óra.', 'Gallében, a strandtól kb. 15 percre van magánkórház éjjel-nappali ügyelettel (Asiri). Udawalawénál a legközelebbi nagyobb kórház Embilipitiyában van.', 'Csak palackozott vagy forralt vizet igyatok, jégkockával is óvatosan.', 'Malária nincs. Dengue és chikungunya van, ezért a szúnyogriasztó fontos.', 'Veszettség a kutyák között előfordul, és az oltóanyag nehezen elérhető: kutyát, majmot ne simogassatok.', 'Bizonyos gyógyszerekből hiány van, a sajátotokat vigyétek magatokkal.'],
    cr: ['A brit külügy szerint az ellátás általában jó színvonalú, az ausztrál szerint csak alapszintű, súlyos esetben külföldre szállítással. A legjobb magánkórházak San Joséban vannak, mindkét helytől 2,5–3 órára.', 'La Fortunában több éjjel-nappali magánrendelő van, kórház Ciudad Quesadában, 45–60 percre. Quepos kórháza Manuel Antonio mellett van, állandó ügyelettel.', 'A csapvíz a nagyobb turistahelyeken többnyire iható, de a hivatalos tanácsok óvatosabbak. Olinak biztosabb a palackozott.', 'Malária: a La Fortunát is magába foglaló Alajuela tartományra az amerikai járványügy megelőző gyógyszert javasol. Ezt utazásorvossal kell megbeszélni, Oli miatt különösen.', 'Dengue van, északnyugaton chikungunya-járvány, San José környékén hepatitis A-járvány. Az utóbbi ellen van oltás.'],
    mv: ['Dhiffushin egy kis rendelő van, egy orvossal. Teljes kórház csak Maléban és Hulhumaléban működik, gyorshajóval kb. 40–45 perc.', 'Este vagy rossz időben ez jóval tovább tarthat. Ez a leggyengébb pontja ennek a bónusznak.', 'A csapvíz sótalanított, fogmosásra jó, inni palackosat kell.', 'Dengue és kanyaró előfordul: az oltásokat indulás előtt nézzétek át.', 'A brit külügy erős áramlatokra figyelmeztet, ezért csak a kijelölt strandon ússzatok.'],
  };
  const BAD = {
    th: ['Februárban 33 fok van, délben kint alig lehet létezni.', 'A levegő néha kifejezetten rossz, a brit külügy veszélyes szinteket is említ. Rossz napon maradjon a bent töltött program.', 'Óriási a forgalom: a magasvasút és a hajó sokszor gyorsabb, mint a taxi.', 'E-cigarettát bevinni és használni turistáknak is tilos.'],
    us: ['Miamiban februárban csak kb. 24 fok van, és jöhet egy hűvösebb, szeles nap.', 'Mindhármótoknak ESTA kell, az átszálláshoz is.', 'Drága: az étteremben adó és 18–20% borravaló is jön az árra.', 'Strandra és az Evergladesbe autó kell, a parkolás is fizetős.'],
    sl: ['Lassú utak: 100 km is eltarthat 3 óráig.', 'A brit külügy most áradás- és földcsuszamlás-veszélyre figyelmeztet, és üzemanyagkorlátozás is van. A turisták autóira külön szabályt ígértek.', 'A parton néhol erős az árusok nyomulása.'], cr: ['Ez a drágább út, és a helyi árak is magasabbak.', 'La Fortunában februárban is eshet, a vulkánt pedig felhő takarhatja.', 'Hét óra időeltolódás: Oli az első napokon hajnalban fog kelni.'],
    mv: ['A mostani tervben emiatt kimarad Udawalawe, vagyis az elefántszafari.', 'Eggyel több repülés és egy hajóút, hajnali indulással.', 'Várhatóan ramadán lesz, napközben néhány étterem zárva tarthat, és az utcán enni nem illik.', 'Kicsi sziget: aki pár nap után programot keres, unatkozhat.', 'Szélben a hajó dobál, és a kirándulások elmaradhatnak.'],
  };
  const END = [['Bangkok + Sri Lanka, ha…', ['kevesebbet költenétek', 'az ételek és a nagyváros is az élmény része', 'az elefántok miatt mennétek (Maldív nélkül)', 'sok nap kellene egy helyen, a parton']], ['Miami + Costa Rica, ha…', ['most tényleg valami újat akartok', 'a dzsungel és az állatok a lényeg', 'az út vége legyen könnyű: strand és nagyváros', 'nem akartok az Öböl-térségben átszállni, és rendben van az ESTA']]];
  const SRC = [['Brit külügy: Sri Lanka', 'https://www.gov.uk/foreign-travel-advice/sri-lanka'], ['Brit külügy: Costa Rica', 'https://www.gov.uk/foreign-travel-advice/costa-rica/health'], ['Brit külügy: Thaiföld', 'https://www.gov.uk/foreign-travel-advice/thailand/health'], ['Brit külügy: USA', 'https://www.gov.uk/foreign-travel-advice/usa/health'], ['Brit külügy: Maldív-szigetek', 'https://www.gov.uk/foreign-travel-advice/maldives/health'], ['CDC: Sri Lanka', 'https://wwwnc.cdc.gov/travel/destinations/traveler/none/sri-lanka'], ['CDC: Costa Rica', 'https://wwwnc.cdc.gov/travel/destinations/traveler/none/costa-rica'], ['Smartraveller: Sri Lanka', 'https://www.smartraveller.gov.au/destinations/asia/sri-lanka'], ['Smartraveller: Costa Rica', 'https://www.smartraveller.gov.au/destinations/americas/costa-rica']];
  const GULF = /Doha|Dubaj|Abu|Sardzsa/;

  let nap = 0; // melyik minta-nap látszik
  function render(main) {
    Utak.leave(); const H = Utak.help, S = Utak.S, o = S.o === 'VIE' ? 'VIE' : 'BUD', IDS = ['bangkok-sri-lanka', 'bangkok-sri-lanka-maldiv', 'costa-rica-miami'];
    const R = IDS.map(c => H.of(c, o)), both = f => R.map(f), solo = ['sri-lanka', 'costa-rica'].map(c => H.of(c, o));
    const vias = r => [...new Set(r.X.fl.legs.filter(l => l.st).map(l => l.via && !/^(Miami|Bécs)$/.test(l.via) ? l.via.split(',')[0] : 'egy átszállás'))].join(', ');
    const longest = r => r.stops.reduce((a, s) => s.n > a.n ? s : a);
    // képkártyák: oldalra húzhatók, a képre bökve nagyban nyílnak
    const shots = [];
    const card = (c, p) => { shots.push([c, HELY[p]]); return `<figure class="mq-k1"><button data-kep="${shots.length - 1}" aria-label="${c[1]}, nagyban"><img src="${IMG('u:' + c[0], 760)}" alt="" loading="lazy"></button><figcaption><b>${c[1]}</b>${c[2]}</figcaption></figure>`; };
    const strip = (p, l) => l && l.length ? `<div class="mq-g"><div class="mq-gs" tabindex="0" aria-label="${HELY[p]} képekben">${l.map(c => card(c, p)).join('')}</div>${l.length > 1 ? `<div class="mq-gn"><button data-g="-1" aria-label="Előző kép">‹</button><span>1 / ${l.length}</span><button data-g="1" aria-label="Következő kép">›</button></div>` : ''}</div>` : '';
    const day = l => `<ol class="mq-d">${l.map(x => `<li${x[3] ? '' : ' class="ures"'}><time>${x[0]}</time><div><b>${x[1]}</b><p>${x[2]}</p></div>${x[3] ? `<img src="${IMG('u:' + x[3], 300)}" alt="" loading="lazy">` : ''}</li>`).join('')}</ol>`;
    // öt hely egy témán belül: város a várossal, ország az országgal, alatta a bónusz
    const five = f => ['th', 'us', 'sl', 'cr', 'mv'].map(p => `<div class="mq-c ${p}"><h3 class="mq-p">${HELY[p]}${p === 'mv' ? '<small>bónusz Sri Lankához</small>' : ''}</h3>${f(p)}</div>`).join('');
    const topic = (t, ti) => { const k = MELYIK_K[t.h];
      return `<section class="mq-t" id="mq${ti}"><h2>${t.h}</h2>${k.napok ? `<div class="seg mq-ns" role="group" aria-label="Melyik nap?">${k.napok.map((n, x) => `<button data-nap="${x}" class="${x === nap ? 'on' : ''}" aria-pressed="${x === nap}">${n[0]}</button>`).join('')}</div>` : ''}<div class="mq-5">${five(p => `${k.napok ? day(k.napok[nap][1][p]) : strip(p, k[p])}<div class="mq-x"><p>${t[p]}</p>${k.nagy && k.nagy[p] ? `<div class="mq-f"><strong>${k.nagy[p][0]}</strong><span>${k.nagy[p][1]}</span></div>` : ''}</div>`)}</div><p class="mq-w">${t.w}</p>${t.n ? `<p class="note">${t.n}</p>` : ''}</section>`; };
    const rows = [
      ['Ár mindennel', both(r => `<b>${H.m(H.shown(r))}</b>`)], ['Ebből repjegy', both(r => H.m(H.sh(r.fl)))], ['Szállás', both(r => H.m(H.sh(r.stay)))], ['Étkezés, autó, programok (becslés)', both(r => H.m(H.sh(r.other)))], ['Hol alszotok?', both(r => r.stops.map(s => `${H.nev(s)}, ${s.n} éj`).join('<br>'))], ['Dátum', both(r => r.X.dates)],
      ['Leghosszabb repülés, átszállással', both(r => H.durT(r.max))], ['Átszállás', both(r => vias(r) || 'nincs')], ['Autózás helyben, összesen', ['kb. 8–9 óra', 'kb. 5 óra, plusz hajó', R[2].v === 'mcr-mv' ? 'kb. 13–14 óra' : 'kb. 10–11 óra']], ['Leghosszabb egy helyben', both(r => { const s = longest(r); return `${s.n} éj, ${H.nev(s)}`; })], ['Szállások száma', both(r => r.stops.length)], ['Időeltolódás', ['+6, majd +4,5 óra', '+6, +4,5, majd +4 óra', o === 'BUD' ? '−7, majd −6 óra' : '−6, majd −7 óra']],
      ['Februári idő', ['Bangkok 33 °C, a part 30 °C, a víz 28 °C', 'ugyanaz, a szigeten 30 °C, a víz 28–29 °C', 'Miami 24 °C (víz 23 °C), a part 31 °C (víz 28 °C)']]];
    const gulf = R.slice(0, 2).some(r => r.X.fl.legs.some(l => GULF.test(l.via || '')));
    const list = l => `<ul>${l.map(x => `<li>${x}</li>`).join('')}</ul>`;
    const HERO = [['bangkok-sri-lanka', R[0], 'Bangkok + Sri Lanka', ['1736128023093-9a2d76b20cf2', '1674556275189-e78fd6223e6d'], ` · Maldívval ${H.m(H.shown(R[1]))}`], ['costa-rica-miami', R[2], 'Miami + Costa Rica', ['1647188234388-62f4b82ca08c', '1742909622626-33047bd667ec'], '']];
    main.innerHTML = `<div class="ut mq" data-nopp data-uj>
      <div class="mq-h"><h1>Melyik út legyen?</h1>${HERO.map(h => `<a class="mq-s" href="#/ut/${h[0]}"><i>${h[3].map(x => `<img src="${IMG('u:' + x, 1100)}" alt="">`).join('')}</i><span><b>${h[2]}</b><em>${H.m(H.shown(h[1]))}${h[4]} · leghosszabb repülés ${H.durT(h[1].max)}</em></span></a>`).join('')}</div>
      <div class="ut-w"><div class="mq-k"><nav class="mq-j" aria-label="Ugrás témához">${[...T.map(t => t.h), 'Út és ár', 'Ha valaki rosszul lesz', 'Ami csalódás lehet'].map((h, i) => `<button data-j="mq${i}">${h.replace(/\?$/, '')}</button>`).join('')}</nav></div>
      ${T.map(topic).join('')}
      <section class="mq-t" id="mq${T.length}"><h2>Út és ár</h2><div class="seg mq-ns" role="group" aria-label="Honnan indultok?">${['BUD', 'VIE'].map(k => `<button data-mo="${k}" class="${k === o ? 'on' : ''}" aria-pressed="${k === o}">${H.honnan(k)}</button>`).join('')}</div>
        <div class="mq-tw"><table class="mq-tb"><thead><tr><th></th><th>Bangkok + Sri Lanka</th><th>…és a Maldív bónusz</th><th>Miami + Costa Rica</th></tr></thead><tbody>${rows.map(([n, v]) => `<tr><th>${n}</th>${v.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
        <p class="note">Az ár ${H.vx()}, repjeggyel, szállással, étkezéssel és programokkal. A három út más-más hosszúságú és más napokon indul. Városok nélkül: <a href="#/ut/sri-lanka">csak Sri Lanka ${H.m(H.shown(solo[0]))}</a>, <a href="#/ut/costa-rica">csak Costa Rica ${H.m(H.shown(solo[1]))}</a>.</p>
        <div class="warn"><b>A Maldív bónuszban nincs elefántszafari.</b> Hogy beleférjen a két hétbe, ott Udawalawe kimarad. Ha mindkettő kell, az öt unawatunai éjből kettőt érdemes Udawalawéra cserélni, vagy onnan hosszú egynapos kirándulást tenni, kb. 3 óra oda. Ezek ára nincs benne a táblázatban.</div>
        ${gulf ? '<div class="warn"><b>Átszállás az Öböl-térségben.</b> A bal oldali utak Dohán vagy az Emírségeken át mennek. A brit külügy most légtérzárakra és törölt járatokra figyelmeztet a közel-keleti helyzet miatt. A nagy repterek december végén működtek, de foglalás előtt ezt újra meg kell nézni, és módosítható jegyet érdemes venni.</div>' : ''}</section>
      <section class="mq-t" id="mq${T.length + 1}"><h2>Ha valaki rosszul lesz</h2><div class="mq-5 ta">${five(p => list(HEALTH[p]))}</div>
        <p class="mq-w">A két városban nagyon jó az ellátás. Vidéken mindkét országban messze van a legjobb kórház, a Maldív-szigeteken pedig hajó is kell hozzá.</p>
        <p class="note">Mindegyikhez: biztosítás betegszállítással, hepatitis A és kanyaró elleni védettség ellenőrzése, Olinak lázcsillapító és rehidratáló por. Februári induláshoz most érdemes időpontot kérni az utazásorvoshoz. Olvasva dec. 27-én: ${SRC.map(s => `<a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a>`).join(' · ')}. A helyi rendelők adatai utazási oldalakról valók, indulás előtt ellenőrizzétek.</p></section>
      <section class="mq-t" id="mq${T.length + 2}"><h2>Ami csalódás lehet</h2><div class="mq-5 ta">${five(p => list(BAD[p]))}</div></section>
      <section class="mq-t mq-e"><h2>Akkor ezt, ha…</h2><div class="mq-2">${END.map((e, i) => `<div class="mq-c ${i ? 'cr' : 'sl'}"><h3>${e[0]}</h3>${list(e[1])}<a class="btn" href="#/ut/${HERO[i][0]}">Megnézem ezt az utat</a></div>`).join('')}</div>
        <div class="mq-c mv mq-b"><h3>És a Maldív bónusz, ha…</h3>${list(['a snorkeling és a meleg, sekély víz tényleg fontos', 'a kaland után kell néhány nap, amikor semmi dolgotok', 'elfogadjátok, hogy a kis szigeten messze az orvos, és eggyel több a repülés', 'belefér, hogy az elefántszafari kimarad, vagy a strandból csíptek le rá két napot'])}<a class="btn" href="#/ut/bangkok-sri-lanka-maldiv">Megnézem a Maldívval együtt</a></div></section>
      <p class="note">Képek: Unsplash. Néhány kép hangulatkép, nem pontosan a leírt helyen készült. A leírások egy része általános tudásból való, az árak a többi oldaléval egyeznek.</p><p class="ut-foot"><a href="#/">← Összes út</a></p></div></div>`;
    const again = () => { const y = scrollY; render(main); scrollTo({ top: y, behavior: 'instant' }); };
    main.querySelectorAll('[data-j]').forEach(b => b.onclick = () => main.querySelector('#' + b.dataset.j).scrollIntoView({ behavior: 'smooth' }));
    main.querySelectorAll('[data-nap]').forEach(b => b.onclick = () => { nap = +b.dataset.nap; again(); });
    main.querySelectorAll('.mq-g').forEach(g => {
      const s = g.querySelector('.mq-gs'), n = s.children.length, lab = g.querySelector('.mq-gn span'); if (!lab) return;
      const [prev, next] = g.querySelectorAll('.mq-gn button');
      const step = () => s.children.length > 1 ? s.children[1].offsetLeft - s.children[0].offsetLeft : 1;
      const at = () => s.scrollLeft + s.clientWidth >= s.scrollWidth - 4 ? n - 1 : Math.min(n - 1, Math.round(s.scrollLeft / step()));
      const upd = () => { const i = at(); lab.textContent = `${i + 1} / ${n}`; prev.disabled = i === 0; next.disabled = i === n - 1; };
      g.querySelectorAll('[data-g]').forEach(b => b.onclick = () => s.scrollTo({ left: (at() + +b.dataset.g) * step(), behavior: 'smooth' }));
      s.addEventListener('scroll', upd, { passive: true }); prev.disabled = true; next.disabled = n < 2;
    });
    main.querySelectorAll('[data-kep]').forEach(b => b.onclick = () => big(shots, +b.dataset.kep));
    main.querySelectorAll('[data-mo]').forEach(b => b.onclick = () => { S.o = b.dataset.mo; H.save(); again(); });
  }
  // egy kép nagyban, lapozva; Esc vagy a háttér bezárja
  function big(shots, i) {
    const d = document.createElement('dialog'); d.className = 'mq-big'; d.setAttribute('aria-label', 'Kép nagyban');
    const show = () => { const [c, who] = shots[i]; d.innerHTML = `<img src="${IMG(/\.\w+$/.test(c[0]) ? c[0] : 'u:' + c[0], 1600)}" alt=""><p><b>${c[1]}${who ? ', ' + who : ''}</b> ${c[2]}</p><button class="x" aria-label="Bezárás">×</button><button class="p" aria-label="Előző">‹</button><button class="n" aria-label="Következő">›</button>`; };
    const go = k => { i = (i + k + shots.length) % shots.length; show(); };
    d.onclick = e => { const b = e.target.closest('button'); if (!b) { if (e.target === d) d.close(); return; } b.className === 'x' ? d.close() : go(b.className === 'n' ? 1 : -1); };
    d.onkeydown = e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    let x0 = null; d.ontouchstart = e => { x0 = e.touches[0].clientX; }; d.ontouchend = e => { const m = e.changedTouches[0].clientX - x0; if (Math.abs(m) > 50) go(m < 0 ? 1 : -1); };
    const off = () => d.close(); addEventListener('hashchange', off);
    d.onclose = () => { removeEventListener('hashchange', off); d.remove(); };
    show(); document.body.append(d); d.showModal();
  }
  return { render, big };
})();
