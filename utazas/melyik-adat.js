/* Az összevető oldal képkártyái témánként és helyenként: [Unsplash-kép, cím, szöveg]. th = Bangkok, sl = Sri Lanka, mv = Maldív-szigetek, us = Miami, cr = Costa Rica.
   nagy = egy-egy meglepő adat, napok = két mintanap óráról órára [idő, cím, szöveg, kép]. Adatok: gov.uk, NPS, Shark Valley Tram Tours, Dhiffushi-útikalauzok (2026. dec. 27.). */
const MELYIK_K = {
  'Mennyire új?': {
    th: [
      ['1736128023093-9a2d76b20cf2', 'Wat Arun', 'Porceláncserepekkel kirakott torony a folyó partján. Komppal pár perc átjutni hozzá.'],
      ['1768393483296-249efa2f7ad5', 'A királyi palota', 'Arany tornyok, tükörmozaik, óriásszobrok a kapuknál. Nyitásra menjetek, tízre már forró és zsúfolt. Takart váll és térd kell.'],
      ['1768757718450-db173fe507ee', 'Csatornák a házak között', 'Hosszúfarkú csónakkal a cölöpökön álló régi negyedekben. Hangos, gyors, gyereknek nagy élmény.'],
      ['1508009603885-50cf7c579365', 'Kínai negyed este', 'Neonfények, füst, wokok hangja. Olival inkább fél órára, kora este.'],
      ['1655562877074-7d8acce4e8bb', 'Vonat a dugók fölött', 'A magasvasút hűvös és gyors, az ablakból pedig az egész város látszik.']
    ],
    us: [
      ['1620871105752-b535cedf4e72', 'Art deco negyed', 'Pasztellszínű szállodák, neonfények, pálmák. Egyetlen sétával bejárható.'],
      ['1759352642434-4903ab9d46d1', 'Régi autók, meleg este', 'Az Ocean Drive olyan, mint egy filmdíszlet. Nézni a legjobb, enni egy utcával beljebb olcsóbb.'],
      ['1548209454-8548045387bc', 'Wynwood', 'Egy egész városrész, ahol a házfalak óriási festmények.'],
      ['1603737228554-1b1a137a096a', 'Little Havana', 'Dominózó bácsik, szivarok, zene az utcán. Mintha egy délutánra Kubában lennétek.']
    ],
    sl: [
      ['1707316325186-8a426d0ef2d4', 'Fehér sztúpák', 'Hatalmas, hófehér kupolák a pálmák fölött. Mezítláb kell belépni, a kő délben forró: érdemes reggel menni.'],
      ['1583653319049-4db347571740', 'Tuktuk mindenhová', 'Itt ez a taxi. Unawatunából Galle nagyjából 15 perc, Olinak pedig maga az út is program.'],
      ['1739705120861-6669d3f15203', 'Gólyalábas halászok', 'Rudakon ülve horgásznak a sekély vízben, Koggala környékén. Ma már sokszor a fotókért ülnek fel, és pénzt kérnek érte.'],
      ['1499848144902-af767f6d0c7f', 'Tea, kézzel szedve', 'A híres hegyvidéki ültetvények messze vannak, de Ahangama mellett is van látogatható teabirtok, Handunugoda.'],
      ['1509982724584-2ce0d4366d8b', 'Galle régi utcái', 'Holland házak, kis boltok, kávézók egy tengerparti erőd falai között. Ázsiában kevés ilyen hely van.']
    ],
    cr: [
      ['1611223156134-07ade11dfe6a', 'Egy igazi vulkán', 'Az Arenal szabályos kúpja a kisváros fölé magasodik. 2010 óta csendes, de a föld alól jövő meleg vízben fürödni lehet.'],
      ['1698435354321-0bccb1549b4d', 'Erdő, ami éjjel él', 'Sötétedés után zseblámpával járjátok az ösvényt, és a leveleken ott ül a piros szemű levelibéka.'],
      ['1551189140-9feef259c682', 'Kolibrik reggelinél', 'Csak Amerikában élnek. A virágok előtt lebegnek, sokszor a szállás teraszán, egy karnyújtásra.'],
      ['1576758597367-2840b9dc1a2b', 'Kávé a bokron', 'Piros bogyóként nő, és a legtöbb helyen meg is mutatják, hogyan lesz belőle reggeli.'],
      ['1770848891765-c583a19acd30', 'A Csendes-óceán', 'Hosszú, széles strandok, mögöttük erdő. A nap a vízbe megy le, minden este öt óra ötven körül.']
    ],
    mv: [
      ['1633281450852-8c8cd5af7cc6', 'Sziget, amit körbesétáltok', 'Dhiffushi nagyjából 900 méter hosszú és 200 széles. Kb. 1200-an lakják.'],
      ['1637666931254-d5ca20143284', 'Homokos utcák', 'Bicikli, pár golfkocsi, gyerekek az iskola előtt. Ez nem luxussziget, hanem egy falu a tenger közepén.'],
      ['1545647274-96644da34363', 'Hajóval a reptérről', 'Menetrend szerinti gyorshajó, kb. 40–45 perc. A menetrend változik, a szállás segít lefoglalni.'],
      ['1543938601-28013263c758', 'Mólók a semmibe', 'A víz a móló alatt is átlátszó. Halat lesni innen is lehet.']
    ],
    nagy: { sl: ['8', 'Ennyi világörökségi helyszín fér el egy Magyarországnál kisebb szigeten. Az egyik épp a gallei erőd.'], cr: ['5%', 'A Föld élőlényfajainak nagyjából ennyi része él Costa Ricában, pedig a szárazföld fél ezrelékénél is kisebb.'], th: ['168 betű', 'Ennyi Bangkok teljes hivatalos neve. A Guinness-rekordok szerint ez a világ leghosszabb helyneve.'], us: ['800', 'Körülbelül ennyi art deco épület áll a tengerpart közelében, néhány utcányi területen.'], mv: ['900 × 200 m', 'Az egész sziget, ahol laknátok. Húsz-harminc perc alatt körbesétálható.'] },
  },
  'Állatok': {
    th: [
      ['1772094134194-17f5207b2ab9', 'Varánusz a parkban', 'A Lumpini park tavánál akár két méteresek is sétálnak a kocogók között. Ingyen van, és egyik fél sem izgul.'],
      ['1769234428281-c108a6053cd3', 'Cápák a fejetek fölött', 'A SEA LIFE egy bevásárlóközpont alatt van. Déli hőségben ideális. Három év alatt ingyenes, Olinak már jegy kell.'],
      ['1780822214996-712a6d2212bb', 'Hol keressétek?', 'Reggel a tó partján napoznak, délben a vízben úsznak. Ne etessétek, és maradjon pár méter.']
    ],
    us: [
      ['1605649461784-7d5e4df56c97', 'Aligátor', 'Az Evergladesben a téli, száraz évszak a legjobb. A Shark Valley kisvasútja két óra, sokszor az út szélén fekszenek.'],
      ['1687990029153-9f911255836e', 'Lamantin', 'Nagy, lassú, bajszos vízi óriás. Télen a melegebb csatornákba húzódik, Miamitól délre a Black Point kikötőnél van rá esély.'],
      ['1604446496278-3ed92203f2f0', 'Pelikán', 'A mólókon ül, és a halászokra vár. Ha felszáll, meglepően nagy.'],
      ['1771039380333-ea70eaca6b5a', 'Iguána a füvön', 'Parkokban, csatornák mellett sütkérezik. Costa Rica előtt jó bemelegítés.'],
      ['1698628285923-9fc24b7e649e', 'Kékgém', 'Mozdulatlanul áll a sekély vízben, aztán egy villámgyors mozdulat, és megvan az ebéd.']
    ],
    sl: [
      ['1674556275189-e78fd6223e6d', 'Elefánt', 'Udawalawe szinte biztos találkozás: egész évben csordák járnak itt, sokszor kölykökkel. A dzsip megáll, a motor elhallgat, ők pedig elmennek mellettetek.'],
      ['1728475393815-8f5f4fa0ccaa', 'Páva', 'Itt nem állatkerti látvány. A szafarin fákon ülnek, az út szélén sétálnak, és hangosabbak, mint gondolnátok.'],
      ['1566766189074-b6300cccf96b', 'Sapkás makákó', 'Csak ezen a szigeten él, és úgy néz ki, mintha középen elválasztott frizurája lenne. Aranyos, de az ételt kikapja a kézből.'],
      ['1693131261464-a6ae9676506e', 'Langur', 'Sötét arcú, hosszú farkú majom. A fák tetején ugrál, délen a kertekben is feltűnik.'],
      ['1566710291633-4da683a8c0bb', 'Krokodil', 'A víztározó partján fekszik tátott szájjal. Dzsipből nézni a legjobb.'],
      ['1568660357733-823cbddb0f6a', 'Tengeri teknős', 'Polhenán és Dalawellán a sekély vízben is felbukkan. Nézni szabad, etetni és megfogni nem.']
    ],
    cr: [
      ['1742909622626-33047bd667ec', 'Lajhár', 'A legnehezebb észrevenni: egy szőrös csomó a lombok között. Vezetővel jó eséllyel többet is láttok egy délelőtt alatt.'],
      ['1550853024-fae8cd4be47f', 'Tukán', 'La Fortuna környékén reggel a legaktívabb. Előbb a hangja jön, aztán a csőre.'],
      ['1632259836623-52c75874a42e', 'Kapucinusmajom', 'Manuel Antonio strandján a hátizsákok szakértője. Cipzárat is nyit, ezért nem lehet ételt bevinni a parkba.'],
      ['1642621189444-29bbf26df41b', 'Bőgőmajom', 'Hajnalban olyan hangja van, mint egy szörnynek a filmben. Közben békésen levelet eszik.'],
      ['1551189013-03cf5bc1c73c', 'Vörös ara', 'Párban repül, kiabálva. Az esély a Csendes-óceán partján jó, például a La Fortunából Manuel Antonióba vezető út végén.'],
      ['1689270792557-ccce6ac85029', 'Iguána', 'Kis sárkány a medence szélén. Napozik, és nem zavarja, hogy nézitek.'],
      ['1687460180886-868ede144dbc', 'Morpho lepke', 'Tenyérnyi, fémkék szárnyakkal. Ha becsukja, barna levélnek látszik.'],
      ['1680003626611-0af40a0dc22b', 'Ormányosmedve', 'Felcsapott farokkal szaglászik az ösvények mentén, néha egész család.']
    ],
    mv: [
      ['1660914181271-69c292a35063', 'Kis cápa a parton', 'A fiatal zátonycápák bokáig érő vízben is elúsznak. Félénkek, elég nézni őket.'],
      ['1777366635481-649531d147a4', 'Tüskés ráják', 'Dhiffushi északi strandjára este hét körül jönnek, a helyiek kézből etetik őket. Ti csak nézzétek.'],
      ['1666845992003-adaa79a59bf8', 'Teknős', 'A közeli teknőspontnál szinte mindig van. Hajóval pár perc.'],
      ['1616478489437-80284f45e9ae', 'Szürke gém', 'Minden szigetnek van egy. Úgy sétál a parton, mintha az övé lenne.'],
      ['1763688506289-5d9d5c35ffed', 'Remeterák', 'Apró csiga, ami egyszer csak elszalad. Oli egész délutánját kitölti.']
    ],
    nagy: { sl: ['150 kg', 'Ennyi növényt is megehet egy elefánt egyetlen nap alatt.'], cr: ['38 méter', 'Átlagosan ennyit tesz meg egy lajhár egy nap. Oli reggeli előtt többet.'], us: ['450 kg', 'Körülbelül ennyit nyom egy kifejlett lamantin, pedig szinte csak vízinövényt eszik.'] },
  },
  'Dzsungel és tájak': {
    th: [
      ['1768241154452-c13d3026bfdf', 'A folyó este', 'A Chao Phraya naplementekor a város legszebb része, hajóról a legjobb.'],
      ['1704391445538-cf5e763234be', 'A fekvő Buddha', 'A Wat Pho csarnokában alig fér el. Oli valószínűleg a talpát fogja a legérdekesebbnek találni.'],
      ['1599745823202-de5d074168e1', 'Tó a tornyok között', 'A Lumpini park a város zöld szíve. Játszótér, árnyék, hattyús vízibicikli.'],
      ['1506801310323-534be5e7a730', 'Úszó piac', 'Csónakokból árulnak gyümölcsöt és levest. Másfél óra autóval, hajnalban indulva ér a legtöbbet.']
    ],
    us: [
      ['1448099940878-e0c48ea3a165', 'Everglades', 'Végtelen, lassan folyó fűtenger. Nem dzsungel, de semmihez sem hasonlít.'],
      ['1671678075677-eae303b606aa', 'Légpárnás hajó', 'Hatalmas ventilátor hátul, siklás a fű között. Nagyon hangos, Olinak fülvédő kell.'],
      ['1670861643063-0892c6fab1ce', 'Felhőkarcolók a víz fölött', 'Az öböl túloldaláról a legszebb, naplementekor, amikor felgyulladnak a fények.'],
      ['1707912924155-afc3098477e9', 'Pálmák és színes falak', 'Itt a látvány maga a város, minden sarok más színű.']
    ],
    sl: [
      ['1580910527739-556eb89f9d65', 'Pálmás domb, Mirissa', 'Vörös föld, magas kókuszpálmák, alattuk a tenger. Kis séta, de napközben nincs árnyék.'],
      ['1783125385922-71933038f814', 'Galle erődje', 'A falak tetején körbe lehet sétálni az óceán fölött. Este hűvösebb, és mindenki ott nézi a naplementét.'],
      ['1586193804147-64d5c02ef9c1', 'Teadombok', 'A nagy, hullámzó ültetvények Ella és Nuwara Eliya környékén vannak. Ezen az útvonalon ezek kimaradnak.'],
      ['1649856092355-eee498b1d0f2', 'Erdős öblök', 'Unawatuna mellett a fák majdnem a vízig érnek. A Jungle Beach neve erről szól, igazi őserdő viszont nincs mögötte.']
    ],
    cr: [
      ['1705351978871-2b3316c25e6d', 'Arenal', 'Reggel a legjobb az esély tiszta csúcsra, délután gyakran felhőbe burkolózik.'],
      ['1611223157502-18a03c59a4d9', 'Séta a lombok között', 'A Mistico parkban 16 híd van, ebből hat függőhíd. A kör nagyjából 3 km és két óra, lassan, nézelődve.'],
      ['1628212094540-e65926c9d70b', 'La Fortuna vízesés', 'Kb. 70 méterről zuhan egy kék medencébe. Lefelé nagyjából 500 lépcső, vissza ugyanennyi, valószínűleg Olival a nyakatokban.'],
      ['1595963178022-98bafc4dd550', 'Meleg folyó az erdőben', 'A vulkán fűti a patakot, a medencék lépcsőzetesen követik egymást a fák alatt.'],
      ['1536709017021-ce8f99c17e38', 'Erdő, ami a strandig ér', 'Manuel Antonio félszigetét két homokos öböl fogja közre. A fő ösvény 2 km körüli és sík.']
    ],
    mv: [
      ['1762961881563-66852e1e4527', 'Homokpad az óceánban', 'Egy csík homok, körben semmi. Csónakkal kivisznek, árnyékot vigyetek magatokkal.'],
      ['1759676015346-a2ea5f4a3caa', 'A lagúna színei', 'Reggel halványzöld, délben türkiz, felhő alatt ezüst. Egész nap más.'],
      ['1561571994-3c61c554181a', 'Naplemente', 'A pálmás oldalon, hat óra után nem sokkal. Dhiffushi a legkeletibb lakott sziget, itt kel fel legelőször a nap az országban.'],
      ['1620720192212-b9c48503697f', 'Dhoni', 'Hagyományos, ívelt orrú fahajó. Ilyennel járnak horgászni és kirándulni.']
    ],
    nagy: { sl: ['1663', 'Ekkor vették át a hollandok Galle erődjét, és a ma is álló falak nagy részét ők építették.'], cr: ['1670 m', 'Az Arenal magassága. 1968 és 2010 között szinte folyamatosan működött.'], th: ['46 méter', 'Ilyen hosszú a Wat Pho fekvő Buddhája. A talpa magasabb, mint egy felnőtt.'], us: ['6100 km²', 'Az Everglades Nemzeti Park nagyjából akkora, mint Pest megye.'], mv: ['2,4 méter', 'Kb. ennyi az egész ország legmagasabb természetes pontja.'] },
  },
  'Fürdés Olival': {
    th: [
      ['1786801769576-901fc70445d9', 'Medence a háztetőn', 'Tenger nincs, de a szállodák nagy részén van medence. Ez itt a délutáni program: bent alvás, utána pancsolás a város fölött.'],
      ['1585317988215-c54417aaf7a2', 'Ha csak árnyék kell', 'A nagy parkokban pálmák alatt lehet a tó mellett ücsörögni. Fürdeni itt nem szabad.']
    ],
    us: [
      ['1645582831285-66f1b4509fc6', 'South Beach', 'Finom homok, vízimentők a színes bódékban, játszótér a parton. A víz februárban 23 fok körül van.'],
      ['1590477331248-24e9a241d69c', 'Crandon Park, Key Biscayne', 'Olival ez a jobb választás: homokpad fogja fel a hullámokat, a víz sekély és nyugodt. Játszótér és körhinta is van.'],
      ['1688085300774-f7207cd47ab5', 'Zászlók', 'A vízimentő-bódé zászlaja mutatja, milyen a víz. Lila zászlónál medúza vagy más csípős dolog van benne.']
    ],
    sl: [
      ['1665765415963-28b2fa36df8a', 'Unawatuna', 'Lakhattok közvetlenül a parton. Az öböl védett, a víz sokáig sekély, éttermek és árnyék pár lépésre.'],
      ['1779887184038-df7ebd258412', 'Polhena', 'Zátony zárja le, ezért olyan, mint egy nagy természetes medence. A zátony miatt vízicipő kell. Egynapos kirándulás, kb. 1 óra.'],
      ['1748431031621-d5a752fd376c', 'Dalawella', 'A pálmára kötött hinta miatt híres. Reggel nyugodtabb, délután erősebbek a hullámok és az áramlat.'],
      ['1734279135171-b283435831db', 'Jungle Beach', 'Kis öböl Unawatuna mögött, tuktukkal pár perc. Szép, de délelőtt hamar megtelik.']
    ],
    cr: [
      ['1778171452031-d376d736fae5', 'Playa Manuel Antonio', 'A nemzeti parkon belül van, nagyjából 2 km sík séta után. Árnyékos, és itt a legnyugodtabb a víz.'],
      ['1674170110772-2fc6b278658e', 'Biesanz', 'Kis öböl sziklák között, rövid, meredek ösvény visz le hozzá. Délelőtt csendes.'],
      ['1719719595774-67f961da5d82', 'Espadilla', 'A hosszú, nyilvános strand a park előtt. Homokozni remek, úszni óvatosan: itt lehet hullám és áramlat.'],
      ['1669694841884-95d35a6bc287', 'Termálmedencék', 'La Fortunában több fürdőnek van langyos gyerekmedencéje és csúszdája, például a Kalambunak. A forrónál mindig kérdezzétek meg a hőfokot.']
    ],
    mv: [
      ['1778731252174-e7ef9e558cd6', 'A fürdős strand', 'Napágyak, ernyők, hosszan sekély, nyugodt víz. Az északi strandon lehettek fürdőruhában.'],
      ['1602760415536-8a237dd1aa61', 'Naplementés strand', 'Pálmaárnyék, napágyak, parti bár. A sziget másik végén van, negyedóra séta.'],
      ['1658749538861-e44cdcd51fcf', 'Homok, vödör, kész', 'Itt nem kell programot kitalálni. A víz 28–29 fok, Oli nem fog fázni.'],
      ['1586088305357-9fd26dbb2224', 'Amire figyelni kell', 'A brit külügy erős áramlatokra figyelmeztet. Csak a kijelölt strandon ússzatok, a hajócsatorna közelében soha.']
    ],
  },
  'Snorkeling': {
    th: [
      ['1766976606996-762ceffa191f', 'Halak, szárazon', 'Bangkokban nincs snorkeling. Az akvárium viszont jó próba, hogy Olit mennyire érdeklik a halak.']
    ],
    us: [
      ['1590477330723-8acf32ad7589', 'Csak hosszabb úton', 'A korallzátonyok délebbre vannak, Key Largo kb. másfél óra autóval. Három nap Miamiba ez nem fér bele jól.']
    ],
    sl: [
      ['1743523477032-7c50373cf75a', 'Teknős derékig érő vízben', 'Polhenán gyakran a parttól pár méterre legelnek. Tartsatok legalább pár méter távolságot, és hagyjátok elúszni.'],
      ['1572713629470-3e9f5d4fdf4c', 'Mikor menjetek?', 'Reggel és magasabb vízállásnál. Ilyenkor tisztább a víz, és a korallhoz sem értek hozzá.']
    ],
    cr: [
      ['1580676875879-f20086f1e729', 'Biesanz sziklái', 'Halak főleg az öböl széleinél, a kövek körül vannak. Maszkot a parton is lehet bérelni.'],
      ['1657092663688-8bd27cc2c73d', 'Katamarán Queposból', 'Fél nap: hajózás, megállás egy öbölben, snorkeling, ebéd. Jó esetben delfinek is jönnek.']
    ],
    mv: [
      ['1524482131769-b23c0f633d7c', 'Teknőspont', 'Rövid hajóút, aztán a zátony fölött úsztok. Itt váltsátok egymást: egyikőtök Olival marad.'],
      ['1535507568891-fd46651fe8c8', 'Korallkert', 'Papagájhalak, bohóchalak, színes felhők. Naptejből korallbarátot vigyetek.'],
      ['1658298208155-ab71765747a1', 'A partról', 'A fő strandnál közepes, sok az elhalt korall. A keleti, köves oldalon jobb, oda vízicipő kell.'],
      ['1762717564126-0ea289afc60d', 'Dajkacápák', 'Külön hajóút visz hozzájuk. Lusta, nyugodt állatok, de ez a felnőttek programja.']
    ],
  },
  'Bálnák és delfinek': {
    th: [
      ['1720655258819-db7f54b7bb28', 'Itt a csónak a főszereplő', 'Bálna helyett csatornák és hajók. A vízi élményt itt a folyó adja.']
    ],
    us: [
      ['1586281612832-25330d50a42f', 'Delfin helyett lamantin', 'A Biscayne-öbölben élnek palackorrú delfinek, egy hajókiránduláson szerencsével látni őket. Télen a lamantin a biztosabb.']
    ],
    sl: [
      ['1693307379048-890167f73704', 'A mirissai kikötő', 'Hajnalban, fél hét körül futnak ki a hajók, és a túra könnyen lehet négy-öt óra. Tengeribetegség ellen készüljetek.'],
      ['1743933731623-076e1d3112c5', 'Ha csak egyikőtök megy', 'A másik közben Olival a mirissai öbölben marad. Hármasban ez a program most nem való nektek.']
    ],
    cr: [
      ['1568430328012-21ed450453ea', 'Hosszúszárnyú bálna', 'Ez az a faj, amelyik ki is ugrik a vízből. December és március között az északi állomány telel itt.'],
      ['1761056214941-129af5919830', 'A farok minta, mint az ujjlenyomat', 'Minden állaté más. A kutatók ez alapján ismerik fel őket évekkel később is.'],
      ['1712933342478-51b92117ca80', 'Amit többnyire láttok', 'Fújás, egy fekete hát, aztán semmi, és mindenki suttogva vár. Pont ettől izgalmas.']
    ],
    mv: [
      ['1667537506790-55601bcfe1b4', 'Pörgő delfinek', 'Ugrás közben többször megfordulnak a tengelyük körül. Késő délután mennek ki hozzájuk a hajók.'],
      ['1548064011-5e2e5e332dab', 'Rövid út', 'Sokszor 15–20 perc a szigettől. Olinak mellény kell, és kérjétek előre a gyerekméretet.'],
      ['1622006839586-3e2542f0fbac', 'Naplementével együtt', 'A delfines hajók többnyire naplementére időzítenek. Ha nem jönnek delfinek, akkor is szép este.']
    ],
    nagy: { sl: ['30 méter', 'Ekkora is lehet egy kék bálna: két és fél városi busz egymás mögött.'], cr: ['16 méter', 'Eddig nő egy hosszúszárnyú bálna. Kisebb, viszont sokkal nagyobb mutatványos.'] },
  },
  'Olinak': {
    th: [
      ['1563315001-ab59cc08977f', 'Csónakázás', 'Folyami hajó pár száz forintért, árnyékban, szélben. Lehet integetni a többi hajónak.'],
      ['1583491470869-ca0b9fa90216', 'Tuktuk', 'Itt villog és zenél is. Rövid útra való, a dugóban füstös.'],
      ['1635756962089-ee9e9cfd284c', 'Akvárium', 'Ráják, pingvinek, üvegalagút. Babakocsival is járható.'],
      ['1629307015909-5fa16cb14a70', 'Játszótér a Lumpiniben', 'Nagy, árnyékos, reggel üresebb. Mellette a varánuszok.']
    ],
    us: [
      ['1542762746-f01cb0686201', 'Játszótér a parton', 'South Beachen a homok mellett van, Key Biscayne-en körhintával együtt.'],
      ['1795437876339-ffb50f9fdc4f', 'Frost Science', 'Háromszintes akvárium és planetárium. Babakocsival is kényelmes, esős napra tökéletes.'],
      ['1777707218959-49c2eac966ce', 'Kisvasút az aligátorokhoz', 'Shark Valley, Miamitól kb. 50 km. Két óra nyitott kocsin, kevés árnyékkal: kalap és víz kell.']
    ],
    sl: [
      ['1730432997123-76a755eb8941', 'Kölyökelefántok ebédje', 'Udawalawéban árva kölykök kapnak tejet, egy teraszról lehet nézni. A legtöbb forrás szerint 10:30-kor és 14:30-kor, kb. 20 perc.'],
      ['1732273758145-2e2c781637fa', 'Tuktuk', 'Szél, duda, zötykölődés. Ha rossz a kedv, egy kör a parton megoldja.'],
      ['1671595611645-e842ffceea81', 'Homok és csónakok', 'Sekély víz, homokvár, színes halászhajók. Sok napra elég program.'],
      ['1591025207163-942350e47db2', 'Teknőstelep, de okosan', 'Habaraduwában és Koggalában is van. Csak olyat válasszatok, ahol a kicsiket nem tartják medencében, és nem adják kézbe.']
    ],
    cr: [
      ['1743252492792-ceb9ed4e497a', 'Lajhárkereső séta', 'La Fortunában a Bogarin ösvény sík, 2 km körüli kör. A vezető távcsövén át Oli is látja a karmait.'],
      ['1587493513878-d68611233b03', 'Függőhíd', 'Enyhén ring, alatta a lombok. Babakocsival is járható útvonal van a Misticóban, eső után viszont csúszik.'],
      ['1704110815817-633102a89621', 'Békavadászat zseblámpával', 'A Bogarin esti sétája 17 órakor indul, tehát lefekvés előtt belefér. Ez lehet az egész út kedvence.'],
      ['1590047301995-bba02b030fa5', 'Meleg medencék', 'Langyos víz akkor is, ha esik. Egy délutánt simán elvisz.']
    ],
    mv: [
      ['1560364897-472befdd3d1c', 'Rájales este', 'A partról nézitek, ahogy a sekély vízben köröznek. A legjobb esti program a szigeten.'],
      ['1775802843411-074a86abc341', 'Rákverseny', 'Két remeterák, egy vonal a homokban. A győztes elsétál.'],
      ['1652617016828-a261a3c15fe1', 'Bicikli autó nélkül', 'Az utcán alig van forgalom, Oli végre szaladhat elöl.'],
      ['1620752420341-4cd7642568dd', 'Kókusz szívószállal', 'Fürdés után, a homokban ülve. Minden nap jár.']
    ],
    nagy: { sl: ['20 perc', 'Ennyi alatt fogy el a tej az elefántkölyköknél. Pont egy hároméves figyelme.'], cr: ['16 híd', 'Ennyit lehet megszámolni a Mistico ösvényén.'], us: ['3 szint', 'Ennyi emeleten át nézhető a Frost Science nagy akváriuma. A legalján egy óriási kerek ablak van.'] },
  },
  'Egy átlagos nap': {
    napok: [
      ['Kalandos nap', {
        th: [['7:30', 'Hajóval a templomokhoz', 'Szél, integetés, még nincs meleg.', '1563315001-ab59cc08977f'], ['8:30', 'Királyi palota', 'Nyitásra, egy óra elég belőle.', '1586098311577-520120ba3df3'], ['11:00', 'Akvárium', 'Hűvös van, és cápák úsznak felettetek.', '1769234428281-c108a6053cd3'], ['13–16', 'Alvás, medence', '33 fokban ez kötelező.', null], ['17:30', 'Kínai negyed', 'Tészta, neonfény, taxi haza.', '1513568720563-6a5b8c6caab3']],
        us: [['8:00', 'Indulás az Evergladesbe', 'Kb. egy óra autóval.', '1770672850748-8f71736bbfc9'], ['9:30', 'Kisvasút az aligátorok között', 'Két óra, félúton kilátóval.', '1605649461784-7d5e4df56c97'], ['12:30', 'Kubai ebéd', 'Little Havana, szendvics, zene.', '1633641471128-5f32086b98c6'], ['14–16', 'Alvás', 'Oli még az időeltolódással küzd.', null], ['17:00', 'Séta az Ocean Drive-on', 'Neonok, régi autók, fagyi.', '1759352642434-4903ab9d46d1']],
        sl: [['5:30', 'Dzsip a szállás előtt', 'Takaró Olinak, reggeli dobozban.', '1711048068554-c21070f54fe8'], ['6–9', 'Szafari', 'Hűvös van, az elefántok ilyenkor mozognak.', '1674556275189-e78fd6223e6d'], ['10:30', 'Kölykök etetése', 'Húsz perc, tejeskannákkal.', '1730432997123-76a755eb8941'], ['12–16', 'Ebéd, alvás, medence', 'A legmelegebb órákban senki nem megy sehová.', null], ['19:00', 'Rizs és curry', 'Sok kis tál, mindenki abból eszik, amit szeret.', '1743674453123-93356ade2891']],
        cr: [['5:30', 'Oli ébren van', 'Az időeltolódás miatt. Cserébe hallani a bőgőmajmokat.', '1642621189444-29bbf26df41b'], ['8–10:30', 'Függőhidak', 'Vezetővel, még a meleg és a csoportok előtt.', '1597693253938-0ba06637f6e5'], ['12:00', 'Casado egy sodában', 'Kis családi étkezde, nagy tányér.', '1743630458593-286a8ae99625'], ['14–16:30', 'Termálvíz', 'Alvás után langyos medence, vulkánnal szemben.', '1595963178022-98bafc4dd550'], ['17:00', 'Békák zseblámpával', 'Utána mindenki egyszerre alszik el.', '1698435354321-0bccb1549b4d']],
        mv: [['6:15', 'Napkelte', 'Itt látni először az egész országban.', '1674467262291-bac062dbe33c'], ['9:00', 'Hajó a homokpadra', 'Snorkeling útközben, felváltva.', '1762961881563-66852e1e4527'], ['12:30', 'Ebéd a szálláson', 'Halcurry, rizs, papaja.', '1626508035297-0cd27c397d67'], ['13–16', 'Alvás, árnyék', 'Délben túl erős a nap.', null], ['16:30', 'Delfines hajó', 'Naplementére visszaértek.', '1667537506790-55601bcfe1b4']],
      }],
      ['Nyugis nap', {
        th: [['8:00', 'Lumpini park', 'Játszótér és varánuszok.', '1599745823202-de5d074168e1'], ['10:30', 'Gyümölcspiac', 'Kóstolás, mangós rizs.', '1780039584182-513731bb0332'], ['12–16', 'Szálloda', 'Alvás, aztán a tetőmedence.', '1786801769576-901fc70445d9'], ['16:30', 'Thai masszázs', 'Felváltva, egy óra fejenként.', null], ['18:15', 'Naplemente a folyón', 'Menetrend szerinti hajóról is ugyanolyan szép.', '1768241154452-c13d3026bfdf']],
        us: [['8:30', 'Strand', 'Crandon Park, sekély víz, játszótér.', '1590477331248-24e9a241d69c'], ['12:00', 'Ebéd', 'Halas taco, limonádé.', null], ['13–15', 'Alvás', 'Klímában.', null], ['15:30', 'Frost Science', 'Akvárium a város közepén.', '1795437876339-ffb50f9fdc4f'], ['18:15', 'Fények az öbölben', 'Séta a vízparton.', '1596215660442-bad9dbfb42b7']],
        sl: [['7:00', 'Az első fürdés', 'Ilyenkor sima a víz, és alig vannak a parton.', '1665765415963-28b2fa36df8a'], ['9:00', 'Hopper és mangó', 'Mezítláb, a homokon.', '1742281095661-29de44440bb6'], ['11–15', 'Árnyék', 'Alvás, könyv, felváltva egy masszázs.', null], ['16:00', 'Tuktukkal Gallébe', 'Fagylalt, aztán séta a falakon.', '1770730608218-f05b82d7a1a4'], ['18:20', 'Naplemente', 'Vacsorára friss hal a parton.', '1580910531902-1112518b26ea']],
        cr: [['7:00', 'Nyit a nemzeti park', 'Az első órában a legtöbb az állat és a legkevesebb az ember.', '1536709017021-ce8f99c17e38'], ['9:00', 'Fürdés a parkban', 'Közben a majmok a hátizsákokat nézik.', '1778171452031-d376d736fae5'], ['12–15', 'Ebéd, alvás', 'Kinn 31 fok, bent ventilátor és batido.', '1623065422902-30a2d299bbe4'], ['15:30', 'Biesanz vagy medence', 'Az iguánák is ott vannak.', '1689270792292-89c8763bbccb'], ['17:50', 'Naplemente', 'Az egész strand megáll nézni.', '1620478112758-245621215026']],
        mv: [['7:30', 'Reggeli fürdés', 'Csak ti vagytok és egy gém.', '1616478489437-80284f45e9ae'], ['10:00', 'Rákok, vödör, homok', 'Semmi más.', '1763688506289-5d9d5c35ffed'], ['12–15', 'Szundi', 'Oli bent, ti a függőágyban.', '1602760415536-8a237dd1aa61'], ['16:00', 'Séta a falun át', 'Kókusz, fagyi a boltból.', '1637666931254-d5ca20143284'], ['19:00', 'Ráják a parton', 'Aztán vacsora mezítláb.', '1777366635481-649531d147a4']],
      }],
    ],
  },
  'Ételek és italok': {
    th: [
      ['1673449239841-06fb264eef2b', 'Utcai konyha', 'Friss, forró, olcsó tálak műanyag széken. Oda üljetek, ahol sor van.'],
      ['1637806930600-37fa8892069d', 'Pad thai', 'Sült rizstészta tojással, mogyoróval, lime-mal. Alapból alig csípős, a chilit külön adják.'],
      ['1705234384751-84081009588e', 'Mangós ragacsos rizs', 'Édes, kókusztejes, egyáltalán nem csípős. Ez Oli adagja.'],
      ['1780039584182-513731bb0332', 'Gyümölcspiac', 'Mangosztán, rambután, pomelo, sárkánygyümölcs. Vegyetek mindenből egyet.'],
      ['1567137698622-f8279ee405d2', 'Frissen facsart lé', 'Gránátalma, mandarin, lime. Jég nélkül kérjétek.']
    ],
    us: [
      ['1633641471128-5f32086b98c6', 'Kubai szendvics', 'Sült hús, sonka, sajt, uborka, laposra sütve. A Little Havana negyedben eredeti.'],
      ['1757274753141-fdd807b71146', 'Cafecito', 'Apró, erős, cukorral felvert kubai kávé. Utcai ablaknál kérik, állva isszák.'],
      ['1641848421525-e1da6f1b67aa', 'Key lime pie', 'Savanykás citromos sütemény kekszalapon, Florida büszkesége.'],
      ['1759352642358-d4b1d10ed3dc', 'Mennyibe kerül?', 'Itt a legdrágább enni az egész listán. Az árakhoz adó és 18–20% borravaló is jön.']
    ],
    sl: [
      ['1742281095661-29de44440bb6', 'Hopper', 'Ropogós szélű, tál alakú palacsinta rizslisztből, közepén tojással. Csípős nélkül is teljes reggeli, Olinak is jó.'],
      ['1743674453123-93356ade2891', 'Rizs és curry', 'Egy adag rizs körül öt-hat kis étel: dhal, padlizsán, zöldbab, hal. Minden nap más.'],
      ['1754394483922-4d3a10cc6187', 'Roti és kottu', 'A lepényt forró lapon aprítják össze zöldséggel, tojással. Két fémlappal csinálják, ritmusra: messziről hallani, hol készül.'],
      ['1743947063884-6a69a9b86896', 'Királykókusz', 'Narancssárga, enyhén édes, az út szélén vágják fel. Itt biztonságosabb, mint a jeges italok.'],
      ['1793764352699-4a27a0430fde', 'Gyümölcs az út mellett', 'Mangó, papaja, dinnye, apró édes banán. Amit ti hámoztok meg, az a legbiztosabb.'],
      ['1743525700011-afac212694d7', 'Hogyan kérd enyhén?', '„No chilli, for the child.” Így is lehet benne egy kevés, ezért előbb ti kóstoljátok meg.']
    ],
    cr: [
      ['1743630458593-286a8ae99625', 'Gallo pinto', 'Rizs és fekete bab együtt sütve, mellé tojás, avokádó, sült banán. Ez a reggeli, minden áldott nap, és meg lehet szokni.'],
      ['1783408356251-f4953f943bb2', 'Hal a sodában', 'A soda itt kis helyi étkezde. Grillezett hal, rizs, bab, olcsóbban, mint a turistás éttermekben.'],
      ['1535399831218-d5bd36d1a6b3', 'Ceviche', 'Citromlében érlelt nyers hal, a parton a legjobb. Ez a felnőtteké, Oli hagyja ki.'],
      ['1563336522-c3bd728d3b45', 'Sült főzőbanán', 'Puha, karamelles szélű, minden mellé adják. Olinál valószínűleg nyerő.'],
      ['1623065422902-30a2d299bbe4', 'Batido', 'Friss gyümölcs turmixolva, vízzel vagy tejjel. Mangó, ananász, szeder, bármi.'],
      ['1712607613395-3f0612ad16eb', 'Kávé', 'Régi módon, vászonszűrőn át főzve kérjétek, úgy hívják, chorreado.']
    ],
    mv: [
      ['1626508035297-0cd27c397d67', 'Halcurry', 'Tonhal kókusztejben, rizzsel vagy roshi lepénnyel. Enyhébb, mint a Sri Lanka-i.'],
      ['1585494716074-4788d5a54b1d', 'Reggeli: mas huni', 'Tonhal, reszelt kókusz, hagyma és lime, meleg lepénnyel. Szokatlan reggelire, aztán hiányozni fog.'],
      ['1637576306143-0262e56c5231', 'Friss kókusz a parton', 'Alkohol a lakott szigeteken nincs, a parti bárokban is csak kókusz, gyümölcslé és kávé.'],
      ['1650731134745-bb68b0fb4914', 'A nap fogása', 'Amit este a horgászhajóval fogtok, azt a szállás sokszor meg is süti nektek.']
    ],
    nagy: { sl: ['1867', 'Ekkor ültették az első teaültetvényt a szigeten. Előtte kávé volt itt, amit egy gomba elpusztított.'], cr: ['1989', 'Costa Ricában ettől kezdve közel harminc évig törvény tiltotta a gyengébb, robusta kávé termesztését.'] },
  },
  'Emberek': {
    th: [
      ['1558225818-388ab5bcd45d', 'Szerzetesek', 'Reggelente narancssárga lepelben járják az utcákat. A nők nem érnek hozzájuk, és nem ülnek melléjük.'],
      ['1705599210857-666ec77b6a9d', 'Piaci árusok', 'Mosolyogva alkudnak, és közben megkínálják Olit. A gyerekeket nagyon szeretik.'],
      ['1735926005134-2ad67e8cf9e7', 'Tízmillió ember', 'Tömeg van, mégis ritka a hangoskodás. Aki kiabál, az veszít.']
    ],
    us: [
      ['1548209570-75a4a6d34466', 'Dominó délután', 'A Little Havana parkjában naponta ugyanazok ülnek az asztaloknál. Nézni szabad.'],
      ['1585608234056-42814f70ff7a', 'Mindenki máshonnan jött', 'Kubaiak, kolumbiaiak, venezuelaiak. Olival a boltban is spanyolul fognak beszélgetni.']
    ],
    sl: [
      ['1737804925933-bb7af724bab0', 'Halászok a parton', 'Reggelente kézzel húzzák ki a hálót. Ha ott álltok, könnyen a kötél végén találjátok magatokat.'],
      ['1593490755898-b6f1d8e637cb', 'Mosoly és fejbillentés', 'A jobbra-balra billegő fej legtöbbször igent jelent. Pár nap, és ti is csinálni fogjátok.'],
      ['1624963145509-5b52cba74cee', 'Alkudni kell', 'A tuktuknál beszállás előtt kérdezzetek árat, vagy hívjátok PickMe alkalmazással, ott előre látszik.']
    ],
    cr: [
      ['1657092663605-a60d9bd2cfaa', 'Este mindenki a parton', 'Családok, kutyák, foci a homokban. Oli percek alatt talál társat.'],
      ['1657302385155-6c2e5a06be5d', 'Tico-idő', 'Magukat ticóknak hívják, és nem sietnek. A „most mindjárt” lehet fél óra is.']
    ],
    mv: [
      ['1674467262292-8313fd1a1eae', 'Falusi tempó', 'Két nap után név szerint ismernek. A gyerekek iskola után a parton játszanak, Oli mehet közéjük.'],
      ['1576158831003-d41033ec31fd', 'Öltözködés', 'A faluban takart váll és térd, fürdőruha csak a kijelölt strandon.'],
      ['1580060092295-dbe639fffda3', 'Ramadán', '2027-ben várhatóan február 7. körül kezdődik. Napközben ne egyetek és igyatok az utcán, esténként viszont megélénkül a falu.']
    ],
    nagy: { sl: ['„Ayubowan”', 'Köszönés, összetett kézzel. Szó szerint: legyen hosszú életed.'], cr: ['„Pura vida”', 'Szia, köszönöm, semmi baj, minden rendben. Szó szerint: tiszta élet.'], th: ['„Sabai sabai”', 'Nyugi, minden kényelmes, ráérünk. A thaiföldi életérzés két szóban.'], us: ['„¿Qué bolá?”', 'Kubai spanyol, annyi, mint: na, mizu?'], mv: ['„Shukuriyyaa”', 'Köszönöm, divehi nyelven. Ha ezt tudjátok, mindenki mosolyog.'] },
  },
};
