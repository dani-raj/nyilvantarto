/* Costa Rica bemutatása: helyek, állatok, strandok, útvonalak. Képek: Unsplash ('u:azonosító') és Wikimedia Commons (fájlnév). */
window.CostaRica = (() => {
  // kép: [fájl, cím, leírás]
  const P = [
    { id: 'la-fortuna', r: 'La Fortuna', c: '#2c6b3b', s: ['#0f2b1c', '#f1f7ec', '#c3d8c4', '#a9e08a'], g: 'film', part: 0, bk: 'La Fortuna', n: 'La Fortuna és az Arenal', k: 'nat', ll: [10.470, -84.645], ej: '3–4 éj', ut: '3 óra San Josétól',
      t: 'Kisváros egy szabályos kúp alakú vulkán lábánál, körülötte esőerdő és meleg vizű források. Itt a legkönnyebb egy helyről sokfélét csinálni: délelőtt erdő és állatok, délután medence.',
      o: 'A Místico függőhidas parkban van lépcsőmentes út is, a Bogarín Trail pedig nagyjából két kilométeres sík séta, ahol gyakran látni lajhárt. A meleg vizű fürdőkben gyerekmedence is akad.',
      h: 'Februárban is jöhet zápor, és a vulkán teteje sokszor felhőben van. A La Fortuna-vízesés aljához kb. 530 lépcső vezet, felülről is szép.',
      im: [['u:1705351978871-2b3316c25e6d', 'Arenal vulkán', 'Tiszta reggeleken látszik a csúcsa.'], ['u:1595963178022-98bafc4dd550', 'Tabacón', 'Lépcsőzetes, meleg vizű folyó egy trópusi kertben.'], ['u:1592593210599-492c25d93ef9', 'Függőhíd az esőerdőben', 'A lombkorona magasságában sétáltok.'], ['u:1743252492792-ceb9ed4e497a', 'Lajhár', 'Helyi vezetővel sokkal könnyebb észrevenni.'], ['u:1743252878695-367d69dc87a8', 'Kakaótermés', 'A csokoládétúrán a fától a kóstolásig végignézhetitek.']] },
    { id: 'monteverde', r: 'Monteverde', c: '#4d7478', s: ['#c5d3cf', '#12241f', '#33504a', '#1d5a50'], g: 'magas', part: 0, bk: 'Monteverde', n: 'Monteverde', k: 'mv', ll: [10.316, -84.826], ej: '2–3 éj', ut: '3 óra La Fortunától',
      t: 'Köderdő a hegyekben, mohával benőtt fákkal, átúszó felhőkkel és kolibrikkel. Egészen más hangulat, mint a part, és hűvösebb is.',
      o: 'A Selvatura parkban nyolc függőhíd követi egymást, összesen nagyjából három kilométeren. A pillangókert vezetett sétája körülbelül egy óra.',
      h: 'Szeles, párás, estére pulóver kell. Az oda vezető út kanyargós. A zipline-hoz általában legalább négyévesnek kell lenni.',
      im: [['u:1719264637497-9bf5348ad99d', 'Függőhíd Monteverdében', 'A hidak a fák teteje között futnak.'], ['u:1580495058198-88a60d40fb35', 'Kolibri', 'Monteverdében egészen közelről látni őket.'], ['u:1587493513878-d68611233b03', 'Selvatura', 'Nyolc híd egyetlen körúton.'], ['u:1638809782100-e30874e220ea', 'Felhők a hegyoldalon', 'Percek alatt be- és kitisztul.']] },
    { id: 'manuel-antonio', r: 'Manuel Antonio', c: '#0d6b63', s: ['#0b4540', '#effaf5', '#b9dcd2', '#7fe3c4'], g: 'egy', part: 1, bk: 'Manuel Antonio', n: 'Manuel Antonio', k: 'beach', ll: [9.392, -84.137], ej: '3–4 éj', ut: '3–3,5 óra San Josétól',
      t: 'Nemzeti park, ahol az esőerdő egyenesen a fehér homokos öblökig ér. Délelőtt majmok és lajhárok az ösvény mentén, utána fürdés ugyanott.',
      o: 'A park fő útja széles és könnyű. A közeli Playa Biesanz kis, védett öböl, nyugodtabb vízzel. A Damas-sziget mangrovéi között csónakkal kb. két óra a kör.',
      h: 'A park keddenként zárva van, jegyet csak előre, neten lehet venni. A majmok és a mosómedvék elviszik az elöl hagyott ételt.',
      im: [['u:1611602316663-92dc58e199ed', 'Punta Catedral', 'Keskeny földnyelv két strand között, a nemzeti parkban.'], ['u:1657266376745-f9c6c0469679', 'Strand a parkban', 'Árnyék a fák alatt, rögtön a víz mellett.'], ['u:1638514738739-61c13d5f7026', 'Csuklyásmajom', 'Manuel Antonióban szinte biztosan találkoztok velük.'], ['Mangrove in Isla de Damas - panoramio.jpg', 'Damas-sziget', 'Csendes vízi utak a mangrovefák között.']] },
    { id: 'uvita', r: 'Uvita', c: '#155e96', s: ['#062f50', '#eef7ff', '#b4d3ea', '#7fd0ff'], g: 'ketto', part: 1, bk: 'Uvita', n: 'Uvita', k: 'beach', ll: [9.155, -83.745], ej: '2 éj', ut: '1–1,5 óra Manuel Antoniótól',
      t: 'Apálykor egy hatalmas, bálnafarok alakú homokpad bukkan elő a tengerből, és ki lehet sétálni rajta. Csendesebb és kevésbé kiépített, mint Manuel Antonio.',
      o: 'A homokpad sík, széles és játszani is jó rajta. Februárban az északi hosszúszárnyú bálnák szezonja tart, delfinek egész évben vannak.',
      h: 'A bálnalátás nem garantált, és a csónaktúra 3–4 óra a nyílt vízen, ennyi idősen ez hosszú lehet. A homokpadhoz nézzétek meg az árapálytáblázatot.',
      im: [['u:1684182127593-c669850b325c', 'A bálnafarok', 'Marino Ballena Nemzeti Park, apálykor.'], ['u:1602190629358-31a50de315e4', 'Naplemente a parkban', 'Széles, üres strand estefelé.'], ['2006-08-12 Nauyaca Waterfalls-Cataratas Nauyaca (Costa Rica).jpg', 'Nauyaca-vízesés', 'Uvita közelében, terepjárós kirándulással.'], ['u:1712931725022-bca842d16558', 'Vörös ara', 'Uvitában fotózva, egy strand menti fán.']] },
    { id: 'samara', r: 'Sámara', c: '#a8621b', s: ['#f0d8b0', '#38220c', '#654526', '#8a4a0c'], g: 'egy', part: 1, bk: 'Sámara', n: 'Sámara és Carrillo', k: 'beach', ll: [9.882, -85.528], ej: '4 éj', ut: '4–4,5 óra San Josétól',
      t: 'Nyugodt tengerparti falu egy nagy, félkör alakú öbölben. Öt-tíz percre van Carrillo, hosszú pálmasorral és kevés épülettel.',
      o: 'Az öböl előtt korallzátony fekszik, ez megfogja a hullámok nagy részét. Boltok, éttermek és a strand gyalog elérhető. Februárban szinte biztos a napsütés.',
      h: 'Messze van a többi helytől, így inkább egy hosszabb, pihenős megálló. Száraz évszak van, a dombok ilyenkor barnásak.',
      im: [['Playa Carrillo2.jpg', 'Playa Carrillo', 'Pálmák az egész part mentén.'], ['u:1589217599738-0abc0400b6fa', 'Sámara felülről', 'Az öböl vége és a kis Isla Chora.'], ['Sámara.jpg', 'Sámara strandja', 'Lapos, széles homok.'], ['u:1690131276927-0fc675d17836', 'Part Sámarától délre', 'Kis patak folyik a tengerbe.']] },
    { id: 'guanacaste', r: 'Papagayo', c: '#a43f24', s: ['#74291a', '#fff3ea', '#f0c9b6', '#ffc08a'], g: 'ketto', part: 1, bk: 'Playa Hermosa, Guanacaste', n: 'Papagayo és Conchal', k: 'beach', ll: [10.577, -85.678], ej: '3–5 éj', ut: '3,5–4 óra La Fortunától',
      t: 'Az ország legszárazabb, legnaposabb sarka. A Papagayo-öblöt szárazföld védi, délebbre pedig Conchal partját apróra tört kagylóhéj borítja.',
      o: 'Playa Hermosa és Playa Panamá vize általában nyugodt. Itt van a legtöbb nagy, medencés családi szálloda.',
      h: 'Kevesebb az esőerdő és a vadállat, több az üdülőhely. A közeli Liberia repteréről indulva kényelmes, San Josétól messze van.',
      im: [['u:1643400814192-381f57499b42', 'Playa Conchal', 'Világos, kagylóhéjas part, türkiz víz.'], ['u:1589740675961-a3df68e1a311', 'Guanacaste öblei', 'Száraz évszak, kék ég, horgonyzó csónakok.'], ['u:1682010409753-04f43909ecce', 'Playa Rajada', 'Kis öböl fenn északon, fákkal a homok szélén.'], ['Playa Hermosa Guanacaste Sunset.jpg', 'Este Hermosán', 'A nap a tengerbe megy le.']] },
    { id: 'karib', r: 'Puerto Viejo', c: '#0a7378', s: ['#075a60', '#eefcfb', '#b3e0df', '#7ff0e0'], g: 'mozaik', part: 1, bk: 'Puerto Viejo de Talamanca', n: 'Puerto Viejo és Cahuita', k: 'isl', ll: [9.655, -82.755], ej: '4–5 éj', ut: '4–4,5 óra San Josétól',
      t: 'A Karib-tenger partja: dzsungel a homok szélén, színes falvak, kókuszos rizs és lassabb tempó. A legzöldebb strandok itt vannak.',
      o: 'Punta Uva zátonnyal védett vize sokszor sekély és nyugodt. Cahuitában könnyű part menti ösvényen lehet majmokat és lajhárokat keresni. A Jaguar Rescue Centerben sérült állatokat ápolnak, vezetett sétával.',
      h: 'Itt februárban is bármikor eshet. A zátony miatt tengeri sün is lehet, vízicipő kell. A tenger napról napra változik.',
      im: [['Playa de Punta Uva, Costa Rica.jpg', 'Punta Uva', 'Pálmák és aranyszínű homok.'], ['u:1643400811931-77dcd43a609a', 'Cocles', 'Kis sziklasziget a dzsungel előtt.'], ['A walking bridge in the Cahuita natural reserve.jpg', 'Cahuita', 'Fapallós ösvény a parti erdőben.'], ['Two-toed sloth at JRC, Costa Rica 01.jpg', 'Jaguar Rescue Center', 'Lajhár a mentőközpontban.'], ['u:1796699014319-9250d49d8b7f', 'Majommama a kicsinyével', 'Csuklyásmajmok a cahuitai erdőben.']] },
    { id: 'tortuguero', r: 'Tortuguero', c: '#556b24', s: ['#1d2810', '#f5f8e9', '#cbd4b0', '#cfe27a'], g: 'magas', part: 0, bk: 'Tortuguero', n: 'Tortuguero', k: 'nat', ll: [10.543, -83.503], ej: '2 éj', ut: '2,5–3 óra autó, aztán csónak',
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
  const W = [['Csendes-óceáni part', 'Száraz évszak, 30 fok fölött, nagyon erős nap.'], ['La Fortuna', 'Meleg és párás, rövid záporokkal.'], ['Monteverde', 'Hűvösebb és szeles, este pulóverrel.'], ['Karib-part', 'Meleg, napos idő és eső váltakozva.']];
  const LK = [['Costa Rica hivatalos turisztikai oldala', 'https://www.visitcostarica.com'], ['Nemzeti parkok és jegyek (SINAC)', 'https://www.sinac.go.cr'], ['Místico függőhidas park', 'https://misticopark.com']];
  const BY = 'Allec Gomes, Abigail Lynn, Aleksandar Popovski, Alli Elder, Bernd Dittrich, Christina Victoria Craft, Colin Lloyd, Daniel Ingersoll, Dennis Michel, EcoNaturalist.com, Ezgi Kimball, Filiz Elaerts, Geoffrey Baumbach, Jillian Amatt, Luis Diego Aguilar, Luiz Cent, Manfred Madrigal, Omar Mena, Robin Canfield, ronald salazar, Selina Bubendorfer, Zdeněk Macháček, César Badilla Miranda';
  // rajzolt térkép; útvonal esetén vonallal és éjszakaszámokkal
  const VULK = [[10.83, -85.33], [10.25, -84.22]], REP = [9.995, -84.2];
  function terkep(l) {
    const w = CRA.w, h = CRA.h, xy = p => CRA.p(p), at = p => { const [x, y] = xy(p); return `left:${(x / w * 100).toFixed(2)}%;top:${(y / h * 100).toFixed(2)}%`; }, u = l ? 'u' : 'a';
    let vonal = '';
    if (l) { const q = [REP, ...l.map(x => P.find(p => p.id === x[0]).ll), REP].map(xy); vonal = q.slice(1).map((b, i) => { const a = q[i], dx = b[0] - a[0], dy = b[1] - a[1]; return `M${a.map(Math.round).join(' ')}Q${Math.round((a[0] + b[0]) / 2 - dy * .16)} ${Math.round((a[1] + b[1]) / 2 + dx * .16)} ${b.map(Math.round).join(' ')}`; }).join(''); }
    return `<div class="tk ${l ? 'ut-v' : ''}"><svg viewBox="0 0 ${w} ${h}" aria-hidden="true"><defs><linearGradient id="tkv${u}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#0b4f7c"/><stop offset=".55" stop-color="#1c7fa3"/><stop offset="1" stop-color="#1ba39c"/></linearGradient><linearGradient id="tkf${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9b65f"/><stop offset=".3" stop-color="#7fae55"/><stop offset=".6" stop-color="#3f8a4b"/><stop offset="1" stop-color="#2a6e41"/></linearGradient><filter id="tks${u}" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="9" stdDeviation="9" flood-color="#032238" flood-opacity=".55"/></filter></defs>
      <rect width="${w}" height="${h}" fill="url(#tkv${u})"/>${CRA.sz.map(x => `<path d="${x}" fill="#fff" fill-opacity=".2"/>`).join('')}
      <path d="${CRA.cr}" fill="none" stroke="#9fe8e0" stroke-opacity=".22" stroke-width="44" stroke-linejoin="round"/><path d="${CRA.cr}" fill="none" stroke="#c9f5ec" stroke-opacity=".32" stroke-width="20" stroke-linejoin="round"/>
      <path d="${CRA.cr}" fill="url(#tkf${u})" stroke="#fff7df" stroke-width="2.5" filter="url(#tks${u})"/>
      ${VULK.map(v => { const [x, y] = xy(v); return `<path d="M${x - 20} ${y + 13}L${x - 5} ${y - 13}Q${x} ${y - 8} ${x + 5} ${y - 13}L${x + 20} ${y + 13}Z" fill="#21532f" fill-opacity=".8"/><path d="M${x - 9} ${y - 5}L${x - 5} ${y - 13}Q${x} ${y - 8} ${x + 5} ${y - 13}L${x + 9} ${y - 5}Q${x} ${y} ${x - 9} ${y - 5}Z" fill="#f4e6c4"/>`; }).join('')}
      <text x="70" y="560" class="viz">Csendes-óceán</text><text x="560" y="180" class="viz">Karib-tenger</text>
      ${vonal ? `<path d="${vonal}" class="v0"/><path d="${vonal}" class="v1"/>` : ''}</svg>
      <span class="tk-r" style="${at(REP)}"><i></i>San José</span>
      ${P.map((p, i) => { const e = l && l.find(x => x[0] === p.id); return l && !e ? '' : `<button class="tk-p ${p.ll[1] > -84 ? 'b' : p.id === 'manuel-antonio' ? 'l' : ''}" data-go="${p.id}" style="${at(p.ll)};--c:${p.c}" aria-label="${p.n}${e ? `, ${e[1]} éj` : ''}"><i>${e ? e[1] : i + 1}</i><span>${p.r}</span></button>`; }).join('')}</div>`;
  }

  function render(main) {
    Utak.leave(); Utak.world('cr');
    const shots = [];
    const pic = (x, w, cls = '') => { const i = shots.push([[x[0].replace(/^u:/, ''), x[1], x[2]], '']) - 1; return `<figure class="cr-k ${cls}"><button data-kep="${i}" aria-label="${x[1]}, kép nagyban"><img src="${IMG(x[0], w)}" alt="" loading="lazy"></button><figcaption><b>${x[1]}</b><span>${x[2]}</span></figcaption></figure>`; };
    const col = (p, prev) => `--b0:${prev};--b:${p[0]};--i:${p[1]};--i2:${p[2]};--a:${p[3]}`;
    const place = (p, i) => { const k = shots.push([[p.im[0][0].replace(/^u:/, ''), p.im[0][1], p.im[0][2]], '']) - 1; return `<section class="cp" id="${p.id}" style="${col(p.s, i ? P[i - 1].s[0] : '#0f2b1c')}">
      <div class="cp-h"><button data-kep="${k}" aria-label="${p.im[0][1]}, kép nagyban"><img src="${IMG(p.im[0][0], innerWidth > 900 ? 2000 : 1200)}" alt="" loading="lazy"></button><div class="cp-ht ut-w"><p class="cp-ch"><span>${p.ej}</span><span>${p.ut}</span></p><h2>${p.n}</h2></div></div>
      <div class="ut-w cp-b"><div class="cp-t"><p class="cp-l">${p.t}</p><p><b>Olival</b>${p.o}</p><p><b>Tudni kell</b>${p.h}</p></div><div class="cp-e" data-ert="${p.id}"></div></div>
      <div class="ut-w cp-g ${p.g}">${p.im.slice(1).map((x, j) => pic(x, j || p.g === 'film' || p.g === 'magas' ? 800 : 1200)).join('')}</div></section>`; };
    const commons = [...P.flatMap(p => p.im.map(x => x[0])), ...E.map(x => x[1]), ...A.map(x => x[1]), ...B.map(x => x[1])].filter((x, i, a) => !x.startsWith('u:') && a.indexOf(x) === i);
    main.innerHTML = `<div class="ut ut-trip cr" data-nopp data-uj>
      <div class="cr-hero"><img src="${IMG('u:1684182127593-c669850b325c', 2200)}" alt=""><div class="ut-w"><h1>Costa Rica</h1><p>Két óceán, köztük vulkánok és esőerdő. Akkora, hogy két hét alatt több arcát is láthatjátok.</p></div></div>
      <section class="cr-be" id="terkep"><div class="ut-w cr-bg"><div>${terkep()}</div><div class="cr-bt"><h2>Hová menjetek?</h2><p>Nézzétek végig a nyolc helyet, és pontozzátok külön, mennyire szeretnétek ott lenni. A lap alján ebből összeáll egy útvonal, éjszakákkal és árral.</p><div id="crki"></div></div></div></section>
      ${P.map(place).join('')}
      <section class="cx cx-a" id="allatok"><div class="ut-w"><h2>Hol láttok állatokat?</h2><p class="cx-l">Garancia nincs, de ezeken a helyeken a legjobb az esély. Olyan programot válasszatok, ahol nem adják kézbe az állatot.</p><div class="cx-ag">${A.map(x => pic([x[1], x[0], x[2]], 800)).join('')}</div></div></section>
      <section class="cx cx-s" id="strandok"><div class="ut-w"><h2>Strandok, ahol Oli is fürödhet</h2><p class="cx-l">Vízimentő sok helyen nincs, és a nyugodt parton is lehet áramlat. Aznap reggel kérdezzétek meg a szálláson, milyen a víz, és Oli mellett mindig legyen valaki karnyújtásnyira.</p><div class="cx-g">${B.map(x => pic([x[1], x[0], x[2]], 800)).join('')}</div></div></section>
      <section class="cx cx-e" id="utba-eso"><div class="ut-w"><h2>Útközben vagy egy napra</h2><div class="cx-g kart">${E.map(x => pic([x[1], x[0], x[2]], 700)).join('')}</div></div></section>
      <section class="cx cx-u" id="utvonal"><div class="ut-w"><h2>A ti útvonalatok</h2><div id="crterv"></div></div></section>
      <section class="cx cx-v"><div class="ut-w"><h2>Milyen az idő februárban?</h2><ul class="cx-w">${W.map(x => `<li><b>${x[0]}</b><span>${x[1]}</span></li>`).join('')}</ul>
        <p class="note">Hasznos oldalak: ${LK.map(x => `<a href="${x[1]}" target="_blank" rel="noopener">${x[0]}</a>`).join(' · ')}. Nyitvatartást és korhatárt foglalás előtt ott nézzétek meg.</p>
        <details class="cr-f"><summary>Képek forrása</summary><p class="note">Unsplash: ${BY}. A bálna és a morfólepke fotója nem feltétlenül Costa Ricában készült. Wikimedia Commons (szerző és licenc a linken): ${commons.map(f => `<a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, '_'))}" target="_blank" rel="noopener">${f.replace(/\.\w+$/, '')}</a>`).join(', ')}.</p></details></div></section>
      <button class="cr-bar" data-go="utvonal"><span></span><b>Útvonal →</b></button></div>`;
    const root = main.querySelector('.cr'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.addEventListener('click', e => {
      const k = e.target.closest('[data-kep]'), g = e.target.closest('[data-go]');
      if (k) Melyik.big(shots, +k.dataset.kep); else if (g) document.getElementById(g.dataset.go).scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
    });
    CRTerv.mount(main);
    const bar = root.querySelector('.cr-bar');
    new IntersectionObserver(l => bar.classList.toggle('rejt', l[0].isIntersecting)).observe(root.querySelector('#utvonal'));
  }
  return { render, P, terkep };
})();
