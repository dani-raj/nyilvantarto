/* Costa Rica bemutatása: helyek, állatok, strandok, útvonalak. Képek: Unsplash ('u:azonosító') és Wikimedia Commons (fájlnév). */
window.CostaRica = (() => {
  // kép: [fájl, cím, leírás]
  const P = [
    { id: 'la-fortuna', n: 'La Fortuna és az Arenal', k: 'nat', ll: [10.470, -84.645], ej: '3–4 éj', ut: '3 óra San Josétól',
      t: 'Kisváros egy szabályos kúp alakú vulkán lábánál, körülötte esőerdő és meleg vizű források. Itt a legkönnyebb egy helyről sokfélét csinálni: délelőtt erdő és állatok, délután medence.',
      o: 'A Místico függőhidas parkban van lépcsőmentes út is, a Bogarín Trail pedig nagyjából két kilométeres sík séta, ahol gyakran látni lajhárt. A meleg vizű fürdőkben gyerekmedence is akad.',
      h: 'Februárban is jöhet zápor, és a vulkán teteje sokszor felhőben van. A La Fortuna-vízesés aljához kb. 530 lépcső vezet, felülről is szép.',
      im: [['u:1705351978871-2b3316c25e6d', 'Arenal vulkán', 'Tiszta reggeleken látszik a csúcsa.'], ['u:1595963178022-98bafc4dd550', 'Tabacón', 'Lépcsőzetes, meleg vizű folyó egy trópusi kertben.'], ['u:1592593210599-492c25d93ef9', 'Függőhíd az esőerdőben', 'A lombkorona magasságában sétáltok.'], ['u:1743252492792-ceb9ed4e497a', 'Lajhár', 'Helyi vezetővel sokkal könnyebb észrevenni.'], ['u:1743252878695-367d69dc87a8', 'Kakaótermés', 'A csokoládétúrán a fától a kóstolásig végignézhetitek.']] },
    { id: 'monteverde', n: 'Monteverde', k: 'mv', ll: [10.316, -84.826], ej: '2–3 éj', ut: '3 óra La Fortunától',
      t: 'Köderdő a hegyekben, mohával benőtt fákkal, átúszó felhőkkel és kolibrikkel. Egészen más hangulat, mint a part, és hűvösebb is.',
      o: 'A Selvatura parkban nyolc függőhíd követi egymást, összesen nagyjából három kilométeren. A pillangókert vezetett sétája körülbelül egy óra.',
      h: 'Szeles, párás, estére pulóver kell. Az oda vezető út kanyargós. A zipline-hoz általában legalább négyévesnek kell lenni.',
      im: [['u:1719264637497-9bf5348ad99d', 'Függőhíd Monteverdében', 'A hidak a fák teteje között futnak.'], ['u:1580495058198-88a60d40fb35', 'Kolibri', 'Monteverdében egészen közelről látni őket.'], ['u:1587493513878-d68611233b03', 'Selvatura', 'Nyolc híd egyetlen körúton.'], ['u:1638809782100-e30874e220ea', 'Felhők a hegyoldalon', 'Percek alatt be- és kitisztul.']] },
    { id: 'manuel-antonio', n: 'Manuel Antonio', k: 'beach', ll: [9.392, -84.137], ej: '3–4 éj', ut: '3–3,5 óra San Josétól',
      t: 'Nemzeti park, ahol az esőerdő egyenesen a fehér homokos öblökig ér. Délelőtt majmok és lajhárok az ösvény mentén, utána fürdés ugyanott.',
      o: 'A park fő útja széles és könnyű. A közeli Playa Biesanz kis, védett öböl, nyugodtabb vízzel. A Damas-sziget mangrovéi között csónakkal kb. két óra a kör.',
      h: 'A park keddenként zárva van, jegyet csak előre, neten lehet venni. A majmok és a mosómedvék elviszik az elöl hagyott ételt.',
      im: [['u:1611602316663-92dc58e199ed', 'Punta Catedral', 'Keskeny földnyelv két strand között, a nemzeti parkban.'], ['u:1657266376745-f9c6c0469679', 'Strand a parkban', 'Árnyék a fák alatt, rögtön a víz mellett.'], ['u:1638514738739-61c13d5f7026', 'Csuklyásmajom', 'Manuel Antonióban szinte biztosan találkoztok velük.'], ['Mangrove in Isla de Damas - panoramio.jpg', 'Damas-sziget', 'Csendes vízi utak a mangrovefák között.']] },
    { id: 'uvita', n: 'Uvita', k: 'beach', ll: [9.155, -83.745], ej: '2 éj', ut: '1–1,5 óra Manuel Antoniótól',
      t: 'Apálykor egy hatalmas, bálnafarok alakú homokpad bukkan elő a tengerből, és ki lehet sétálni rajta. Csendesebb és kevésbé kiépített, mint Manuel Antonio.',
      o: 'A homokpad sík, széles és játszani is jó rajta. Februárban az északi hosszúszárnyú bálnák szezonja tart, delfinek egész évben vannak.',
      h: 'A bálnalátás nem garantált, és a csónaktúra 3–4 óra a nyílt vízen, ennyi idősen ez hosszú lehet. A homokpadhoz nézzétek meg az árapálytáblázatot.',
      im: [['u:1684182127593-c669850b325c', 'A bálnafarok', 'Marino Ballena Nemzeti Park, apálykor.'], ['u:1602190629358-31a50de315e4', 'Naplemente a parkban', 'Széles, üres strand estefelé.'], ['2006-08-12 Nauyaca Waterfalls-Cataratas Nauyaca (Costa Rica).jpg', 'Nauyaca-vízesés', 'Uvita közelében, terepjárós kirándulással.'], ['u:1712931725022-bca842d16558', 'Vörös ara', 'Uvitában fotózva, egy strand menti fán.']] },
    { id: 'samara', n: 'Sámara és Carrillo', k: 'beach', ll: [9.882, -85.528], ej: '4 éj', ut: '4–4,5 óra San Josétól',
      t: 'Nyugodt tengerparti falu egy nagy, félkör alakú öbölben. Öt-tíz percre van Carrillo, hosszú pálmasorral és kevés épülettel.',
      o: 'Az öböl előtt korallzátony fekszik, ez megfogja a hullámok nagy részét. Boltok, éttermek és a strand gyalog elérhető. Februárban szinte biztos a napsütés.',
      h: 'Messze van a többi helytől, így inkább egy hosszabb, pihenős megálló. Száraz évszak van, a dombok ilyenkor barnásak.',
      im: [['Playa Carrillo2.jpg', 'Playa Carrillo', 'Pálmák az egész part mentén.'], ['u:1589217599738-0abc0400b6fa', 'Sámara felülről', 'Az öböl vége és a kis Isla Chora.'], ['Sámara.jpg', 'Sámara strandja', 'Lapos, széles homok.'], ['u:1690131276927-0fc675d17836', 'Part Sámarától délre', 'Kis patak folyik a tengerbe.']] },
    { id: 'guanacaste', n: 'Papagayo és Conchal', k: 'beach', ll: [10.577, -85.678], ej: '3–5 éj', ut: '3,5–4 óra La Fortunától',
      t: 'Az ország legszárazabb, legnaposabb sarka. A Papagayo-öblöt szárazföld védi, délebbre pedig Conchal partját apróra tört kagylóhéj borítja.',
      o: 'Playa Hermosa és Playa Panamá vize általában nyugodt. Itt van a legtöbb nagy, medencés családi szálloda.',
      h: 'Kevesebb az esőerdő és a vadállat, több az üdülőhely. A közeli Liberia repteréről indulva kényelmes, San Josétól messze van.',
      im: [['u:1643400814192-381f57499b42', 'Playa Conchal', 'Világos, kagylóhéjas part, türkiz víz.'], ['u:1589740675961-a3df68e1a311', 'Guanacaste öblei', 'Száraz évszak, kék ég, horgonyzó csónakok.'], ['u:1682010409753-04f43909ecce', 'Playa Rajada', 'Kis öböl fenn északon, fákkal a homok szélén.'], ['Playa Hermosa Guanacaste Sunset.jpg', 'Este Hermosán', 'A nap a tengerbe megy le.']] },
    { id: 'karib', n: 'Puerto Viejo és Cahuita', k: 'isl', ll: [9.655, -82.755], ej: '4–5 éj', ut: '4–4,5 óra San Josétól',
      t: 'A Karib-tenger partja: dzsungel a homok szélén, színes falvak, kókuszos rizs és lassabb tempó. A legzöldebb strandok itt vannak.',
      o: 'Punta Uva zátonnyal védett vize sokszor sekély és nyugodt. Cahuitában könnyű part menti ösvényen lehet majmokat és lajhárokat keresni. A Jaguar Rescue Centerben sérült állatokat ápolnak, vezetett sétával.',
      h: 'Itt februárban is bármikor eshet. A zátony miatt tengeri sün is lehet, vízicipő kell. A tenger napról napra változik.',
      im: [['Playa de Punta Uva, Costa Rica.jpg', 'Punta Uva', 'Pálmák és aranyszínű homok.'], ['u:1643400811931-77dcd43a609a', 'Cocles', 'Kis sziklasziget a dzsungel előtt.'], ['A walking bridge in the Cahuita natural reserve.jpg', 'Cahuita', 'Fapallós ösvény a parti erdőben.'], ['Two-toed sloth at JRC, Costa Rica 01.jpg', 'Jaguar Rescue Center', 'Lajhár a mentőközpontban.'], ['u:1796699014319-9250d49d8b7f', 'Majommama a kicsinyével', 'Csuklyásmajmok a cahuitai erdőben.']] },
    { id: 'tortuguero', n: 'Tortuguero', k: 'nat', ll: [10.543, -83.503], ej: '2 éj', ut: '2,5–3 óra autó, aztán csónak',
      t: 'Autóval nem elérhető falu a dzsungel és a tenger között. Az utcák helyett vízi utak vannak, és a csónakból nézitek a leguánokat, madarakat, kajmánokat.',
      o: 'A csónakos megérkezés önmagában is élmény. A csatornatúra 2–3 óra, rövidebb vagy privát csónakot érdemes kérni.',
      h: 'A tenger itt erős, nem fürdésre való, és februárban nincs zöldteknős-szezon. Két éjszakáért sok az utazás.',
      im: [['Tortuguero boat trip.JPG', 'Csatornák a dzsungelben', 'Reggel a legélénkebb az állatvilág.'], ['u:1601575930087-f8800cf72a3f', 'Leguán', 'Sokszor a víz fölé hajló ágon napozik.'], ['u:1615553679118-402dcd54ad71', 'Zöld baziliszkusz', 'Rövid távon át tud futni a víz felszínén.'], ['Tortuguero Palm Forests.JPG', 'A síkság felülről', 'Erdő, ameddig a szem ellát.']] },
  ];
  // egynapos vagy útba eső helyek
  const E = [
    ['La Paz vízeséskert', 'La paz waterfalls - panoramio.jpg', 'Kb. egy óra a reptértől. Mentett állatok és pillangók rámpás utakon, a vízesésekhez viszont több száz lépcső vezet. Jó első vagy utolsó napra, 2–3 óra.'],
    ['Poás vulkán', 'u:1582514225600-1061c99588b6', 'Zöldes krátertó, közel a parkolóhoz. 2026-ban kitört, most rövidebb időre és kisebb csoportokban engednek fel. Indulás előtt nézzétek meg, nyitva van-e.'],
    ['Tárcoles krokodiljai', 'American Crocodile, Tarcoles river, Costa Rica, January 2018 (26756554578).jpg', 'Útba esik San José és Manuel Antonio között. A csónaktúra 1,5–2 óra. Olyan céget válasszatok, amelyik nem eteti az állatokat.'],
    ['Sarapiquí', 'Costa Rica - Sarapiqui 09b.jpg', 'Folyó és esőerdő San José és La Fortuna között. Nyugodt csónakázás, krokodilok, madarak, kevés turista.'],
    ['Río Celeste', 'u:1633716898262-0e1469d55bb3', 'Valóban ilyen kék. A vízesés oda-vissza kb. 3 km és 250 lépcső, a lépcső alja a legutóbbi hírek szerint zárva. Fürdeni nem lehet, babakocsival nem járható.'],
    ['Rincón de la Vieja', 'Rincón de la Vieja Hot Spring.jpg', 'Fortyogó iszapmedencék és gőzölgő patakok, Liberiától 45–60 perc. Korláton belül maradni itt fontos. A vulkán 2026-ban működött, előtte ellenőrizzétek.'],
    ['Corcovado', 'DirkvdM corcovado-palmtrees.jpg', 'Az ország legvadabb része, csak vezetővel látogatható. Hosszú csónakút és meleg túrák, kisgyerekkel most inkább kihagynánk.'],
  ];
  const A = [
    ['Lajhár', 'u:1742909622626-33047bd667ec', 'La Fortuna, Manuel Antonio, Cahuita'], ['Csuklyásmajom', 'u:1796699014160-6138b5018bb2', 'Manuel Antonio, Cahuita'], ['Mókusmajom', 'Central American squirrel monkey mother and baby.jpg', 'Manuel Antonio, Corcovado'],
    ['Tukán', 'Keel-billed toucan in Costa Rica 01.jpg', 'La Fortuna, Sarapiquí'], ['Vörös ara', 'u:1625877030477-84ff2e9833e4', 'Tárcoles, Uvita, Corcovado'], ['Vörösszemű levelibéka', 'u:1698435354321-0bccb1549b4d', 'La Fortuna, Sarapiquí'],
    ['Kék morfólepke', 'u:1767755587303-7321592352a0', 'Monteverde, La Paz'], ['Krokodil', 'u:1551189016-c189168e2577', 'Tárcoles, Tortuguero'], ['Hosszúszárnyú bálna', 'u:1450045439515-ff27c2f2e6b1', 'Uvita, december–március'],
  ];
  const B = [
    ['Playa Carrillo', 'Playa Carrillo, Guanacaste, Costa Rica..jpg', 'Védett öböl, pálmaárnyék, kevés ember.', 'samara'], ['Sámara', 'u:1589217600033-a6b4e748257a', 'Lapos part, zátony az öböl előtt, minden gyalog.', 'samara'], ['Punta Uva', 'Playa de Punta Uva, Costa Rica.jpg', 'Sokszor sekély és csendes, a dzsungel szélén.', 'karib'],
    ['Manuel Antonio', 'u:1592409482913-c3094afdb249', 'Fürdés és majmok ugyanazon a délelőttön.', 'manuel-antonio'], ['Playa Hermosa', 'Playa Hermosa Guanacaste Sunset.jpg', 'A Papagayo-öböl szélén, általában nyugodt vízzel.', 'guanacaste'], ['Playa Conchal', 'Conchal Beach.jpg', 'Kagylóhéjas homok, türkiz víz. A part hamar mélyülhet.', 'guanacaste'],
  ];
  const R = [
    ['Vulkán, köderdő, tengerpart', [['La Fortuna', 3, 'nat'], ['Monteverde', 2, 'mv'], ['Manuel Antonio', 3, 'beach']], '13–14 óra', 'A legváltozatosabb, cserébe eggyel több pakolás.', 'mcr-mv'],
    ['Kevesebb pakolás', [['La Fortuna', 4, 'nat'], ['Manuel Antonio', 4, 'beach']], '10–11 óra', 'Két hosszabb megálló, több pihenés.', 'mcr-ve'],
    ['A bálnafarokkal', [['La Fortuna', 3, 'nat'], ['Manuel Antonio', 3, 'beach'], ['Uvita', 2, 'beach']], '12–13,5 óra', 'Két különböző part egymás közelében.'],
    ['Nyugodt víz', [['La Fortuna', 4, 'nat'], ['Sámara', 4, 'beach']], '11–11,5 óra', 'Fürdéshez a legkényelmesebb, a legtöbb nappal.'],
    ['Karib-tenger', [['La Fortuna', 3, 'nat'], ['Puerto Viejo', 5, 'mv']], '11,5–12,5 óra', 'A legzöldebb út, több eséllyel esőre.'],
  ];
  const W = [['Csendes-óceáni part', 'Száraz évszak, 30 fok fölött, nagyon erős nap.'], ['La Fortuna', 'Meleg és párás, rövid záporokkal.'], ['Monteverde', 'Hűvösebb és szeles, este pulóverrel.'], ['Karib-part', 'Meleg, napos idő és eső váltakozva.']];
  const LK = [['Costa Rica hivatalos turisztikai oldala', 'https://www.visitcostarica.com'], ['Nemzeti parkok és jegyek (SINAC)', 'https://www.sinac.go.cr'], ['Místico függőhidas park', 'https://misticopark.com']];
  const BY = 'Allec Gomes, Abigail Lynn, Aleksandar Popovski, Alli Elder, Bernd Dittrich, Christina Victoria Craft, Colin Lloyd, Daniel Ingersoll, Dennis Michel, EcoNaturalist.com, Ezgi Kimball, Filiz Elaerts, Geoffrey Baumbach, Jillian Amatt, Luis Diego Aguilar, Luiz Cent, Manfred Madrigal, Omar Mena, Robin Canfield, ronald salazar, Selina Bubendorfer, Zdeněk Macháček, César Badilla Miranda';
  let map;

  function render(main) {
    Utak.leave(); Utak.world('cr');
    const H = Utak.help, shots = [];
    const pic = (x, w, cls = '') => { const i = shots.push([[x[0].replace(/^u:/, ''), x[1], x[2]], '']) - 1; return `<button class="cr-k ${cls}" data-kep="${i}" aria-label="${x[1]}, kép nagyban"><img src="${IMG(x[0], w)}" alt="${x[1]}" loading="lazy"></button>`; };
    const place = p => `<section class="cr-p" id="${p.id}"><div class="cr-1">${pic(p.im[0], 1400)}<div><span class="sub">${p.ej} · ${p.ut}</span><h2>${p.n}</h2><p>${p.t}</p><p><b>Olival:</b> ${p.o}</p><p><b>Tudni kell:</b> ${p.h}</p></div></div>
      <div class="cr-s">${p.im.slice(1).map(x => `<figure>${pic(x, 700)}<figcaption><b>${x[1]}</b><span>${x[2]}</span></figcaption></figure>`).join('')}</div></section>`;
    const commons = [...P.flatMap(p => p.im.map(x => x[0])), ...E.map(x => x[1]), ...A.map(x => x[1]), ...B.map(x => x[1])].filter((x, i, a) => !x.startsWith('u:') && a.indexOf(x) === i);
    main.innerHTML = `<div class="ut ut-trip cr" data-nopp data-uj>
      <div class="ut-hero"><img src="${IMG('u:1684182127593-c669850b325c', 1800)}" alt=""><div class="ut-ht"><h1>Costa Rica</h1><p>Két óceán, köztük vulkánok és esőerdő. Akkora, hogy két hét alatt több arcát is láthatjátok.</p></div></div>
      <div class="ut-w">
      <section class="ut-sec cr-m"><div class="cr-map" id="crmap" role="img" aria-label="A bemutatott helyek Costa Rica térképén"></div>
        <ol class="cr-l">${P.map((p, i) => `<li><button data-go="${p.id}"><i class="${p.k}">${i + 1}</i><b>${p.n}</b><span>${p.ut}</span></button></li>`).join('')}</ol></section>
      ${P.map(place).join('')}
      <section class="ut-sec" id="allatok"><h2>Hol láttok állatokat?</h2><p class="sub">Garancia nincs, de ezeken a helyeken a legjobb az esély. Olyan programot válasszatok, ahol nem kézbe adják az állatot.</p>
        <div class="cr-g">${A.map(x => `<figure>${pic([x[1], x[0], x[2]], 700)}<figcaption><b>${x[0]}</b><span>${x[2]}</span></figcaption></figure>`).join('')}</div></section>
      <section class="ut-sec" id="strandok"><h2>Strandok, ahol Oli is fürödhet</h2><p class="sub">Vízimentő sok helyen nincs, és a nyugodt parton is lehet áramlat. Aznap reggel kérdezzétek meg a szálláson, milyen a víz, és Oli mellett mindig legyen valaki karnyújtásnyira.</p>
        <div class="cr-g">${B.map(x => `<figure>${pic([x[1], x[0], x[2]], 700)}<figcaption><b>${x[0]}</b><span>${x[2]}</span></figcaption></figure>`).join('')}</div></section>
      <section class="ut-sec" id="utba-eso"><h2>Útközben vagy egy napra</h2><div class="cr-g">${E.map(x => `<figure>${pic([x[1], x[0], x[2]], 700)}<figcaption><b>${x[0]}</b><span>${x[2]}</span></figcaption></figure>`).join('')}</div></section>
      <section class="ut-sec" id="utvonalak"><h2>Hogyan fér bele tíz éjszakába?</h2><p class="sub">Így nézne ki a Costa Rica-i rész, ha utána Miami jön. Az első és az utolsó éjszaka a reptér mellett, Alajuelában van. Az autózás sofőrrel, az egész útra értendő.</p>
        <div class="cr-r">${R.map(r => `<div><div class="cr-rh"><b>${r[0]}</b><span>${r[3]} Összesen ${r[2]} autózás.</span></div><div class="ut-sv"><div><span>${[['Reptér', 1, 'tr'], ...r[1], ['Reptér', 1, 'tr']].map(x => `<i class="${x[2]}" style="flex:${x[1]}"><em>${x[1]}</em><small>${x[0]}</small></i>`).join('')}</span></div></div>${r[4] ? `<a href="#/ut/costa-rica-miami?valtozat=${r[4]}">${H.m(H.shown(H.of('costa-rica-miami', 'BUD', r[4])))}, Miamival együtt →</a>` : '<span class="sub">Még nincs beárazva</span>'}</div>`).join('')}</div>
        <p class="note">Az ár ${H.vx()}, repjeggyel, szállással és költőpénzzel. Miami nélkül több idő jut mindenre: <a href="#/ut/costa-rica">Costa Rica önmagában</a>.</p></section>
      <section class="ut-sec" id="idojaras"><h2>Milyen az idő februárban?</h2><ul class="ut-ki cr-w">${W.map(x => `<li><b>${x[0]}</b><span>${x[1]}</span></li>`).join('')}</ul></section>
      <p class="note">Hasznos oldalak: ${LK.map(x => `<a href="${x[1]}" target="_blank" rel="noopener">${x[0]}</a>`).join(' · ')}. Nyitvatartást és korhatárt foglalás előtt ott nézzétek meg.</p>
      <details class="cr-f"><summary>Képek forrása</summary><p class="note">Unsplash: ${BY}. A bálna és a morfólepke fotója nem feltétlenül Costa Ricában készült. Wikimedia Commons (szerző és licenc a képre kattintva): ${commons.map(f => `<a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, '_'))}" target="_blank" rel="noopener">${f.replace(/\.\w+$/, '')}</a>`).join(', ')}.</p></details>
      </div></div>`;
    main.querySelectorAll('[data-kep]').forEach(b => b.onclick = () => Melyik.big(shots, +b.dataset.kep));
    const go = id => document.getElementById(id).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    main.querySelectorAll('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go));
    if (map) { map.remove(); map = null; }
    if (!window.L) return;
    map = L.map('crmap', { zoomSnap: .25, scrollWheelZoom: false, zoomControl: false, dragging: !L.Browser.mobile, tap: false });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 12, attribution: '© OpenStreetMap' }).addTo(map);
    map.fitBounds(P.map(p => p.ll), { padding: [28, 28] });
    P.forEach((p, i) => L.marker(p.ll, { title: p.n, icon: L.divIcon({ className: 'h3-pin ' + p.k, html: `<span>${i + 1}</span>`, iconSize: [30, 30], iconAnchor: [15, 15] }) }).addTo(map).on('click', () => go(p.id)));
  }
  return { render };
})();
