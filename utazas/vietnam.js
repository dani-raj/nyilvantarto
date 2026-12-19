/* Bangkok + Vietnám (#/vietnam). Szállás: 2026. dec. kutatás (Booking.com, 3 főre). Hosszú járat: dec. 19-i valódi Booking-ár 3 főre, max. 1 átszállás, max. 18 óra/irány (lh). Belső járat: 1 főre (legs). */
const VN = (() => {
  const H = (n, s, r, p, x = '') => ({ n, s, r, p, x });
  return {
    ranges: [['Bangkok + Phu Quoc, takarékosan', 1.60, 1.85], ['Bangkok + Phu Quoc, szép szállásokkal', 1.80, 2.20], ['Bangkok + Hoi An + Phu Quoc', 1.80, 2.50], ['Bangkok + Saigon + Phu Quoc', 1.90, 2.35], ['Bangkok + Phu Quoc, ötcsillagos resorttal', 2.15, 2.70], ['Sri Lanka + Maldív (összevetésként)', 1.65, 2.50, 1], ['Bangkok + Sri Lanka + Maldív (összevetésként)', 2.20, 2.70, 1]],
    tiers: {
      bkk: [['Silver Palm, medencés', 23789], ['Maitria Sukhumvit 18', 31482], ['Sukosol, 5★', 37237], ['Chatrium Riverside, 5★', 59001]],
      pqc: [['Kedvező árú hotel', 20000], ['Medencés szállás', 35000], ['Szép boutique resort', 48000], ['Ötcsillagos resort', 57000], ['Prémium tengerparti resort', 70000], ['All inclusive ötcsillagos', 125000]],
      hoi: [['Wyndham Garden', 18564], ['Hoi An Beach Resort', 27777], ['Zen Retreat', 32960], ['Palm Garden, 5★', 53196]],
      sgn: [['La Passion Saigon', 26441]],
      apt: [['Reptéri hotel', 30000]],
    },
    stopName: { bkk: 'Bangkok', pqc: 'Phu Quoc', hoi: 'Hoi An', sgn: 'Ho Si Minh-város', apt: 'Bangkok, a hazaút előtt' },
    air: { BUD: 'Budapest', VIE: 'Bécs', BKK: 'Bangkok', PQC: 'Phu Quoc', DAD: 'Da Nang', SGN: 'Ho Si Minh-város' },
    plans: [
      { id: 'c', tag: 'A kutatás első helye', name: 'Bangkok + Phu Quoc + Hoi An', range: '2,05–2,50', from: 'Budapest', dates: 'febr. 14–28.', img: 'Hội An, Ancient Town, 2020-01 CN-05.jpg',
        txt: 'Három nap Bangkok, egy hét strand Phu Quocon, a végén két nap Hoi An lampionos óvárosa. Haza Da Nangból Bangkokon át.',
        lh: { tot: 1235352, legs: [['2027-02-14', 'BUD', 'BKK', 'Emirates · 1 átszállás · 15 ó 45 p'], ['2027-02-28', 'BKK', 'BUD', 'Emirates · 1 átszállás · 18 ó · febr. 27-én éjjel, 01:05-kor indul']] },
        legs: [['2027-02-18', 'BKK', 'PQC', 19527], ['2027-02-25', 'PQC', 'DAD', 19376], ['2027-02-27', 'DAD', 'BKK', 20034]],
        stays: [['bkk', '2027-02-15', '2027-02-18', H('Maitria Hotel Sukhumvit 18', 'th/maitria-sukhumvit-18', '8,8', 95022, 'tetőmedence')], ['pqc', '2027-02-18', '2027-02-25', H('Mai Phuong Resort', 'vn/mai-phuong-resort-phu-quoc', '', 247810)], ['hoi', '2027-02-25', '2027-02-27', H('Hoi An Beach Resort', 'vn/hoi-an-beach-resort', '9,0', 55553, 'medence, játszótér, partszakasz')]],
        alt: 'Bécsből olcsóbb és pihentetőbb, fordított sorrendben: febr. 20. – márc. 6., Bangkok → Da Nang febr. 24., Da Nang → Phu Quoc febr. 27., Phu Quoc → Bangkok márc. 5., haza márc. 6. A hosszú járatok (Air Arabia, 1 átszállás, 13 és 16 óra) 3 főre 967 705 Ft, a belső járatokkal együtt kb. 1,16 M Ft – ez kb. 0,25 M Ft-tal kevesebb, mint a budapesti változat.' },
      { id: 'a', tag: 'A legkényelmesebb', name: 'Bangkok + Phu Quoc', range: '1,75–2,15', from: 'Budapest', dates: 'febr. 24. – márc. 10.', img: 'Phu Quoc beach 01.jpg',
        txt: 'Négy nap Bangkok, aztán nyolc nap egy szigeten. A hazaút előtti estét egy bangkoki reptéri hotelben töltitek.',
        lh: { tot: 1013834, legs: [['2027-02-24', 'BUD', 'BKK', 'Air France, KLM · 1 átszállás · 14 ó 50 p'], ['2027-03-10', 'BKK', 'BUD', 'Air France, KLM · 1 átszállás · 17 ó 25 p · 12:05-kor indul']] },
        legs: [['2027-03-01', 'BKK', 'PQC', 23123], ['2027-03-09', 'PQC', 'BKK', 22435]],
        stays: [['bkk', '2027-02-25', '2027-03-01', H('Maitria Hotel Sukhumvit 18', 'th/maitria-sukhumvit-18', '8,8', 125927, 'tetőmedence')], ['pqc', '2027-03-01', '2027-03-09', H('Ann Hotel & Spa, Khem Beach', 'vn/ann-amp-spa', '8,2', 159389)], ['apt', '2027-03-09', '2027-03-10', H('Reptéri hotel Bangkokban', null, '', 30000, 'becsült ár')]] },
      { id: 'b', tag: 'Egészen februárban', name: 'Bangkok + Phu Quoc', range: '1,70–2,20', from: 'Bécs', dates: 'febr. 15–27.', img: '2 Phu Quoc beach.jpg',
        txt: 'Márciusi hazaút nélkül. Bangkokra csak két éj jut, a szigeten viszont szép resortban vagytok. Febr. 26-án délután repültök vissza Bangkokba, a gép éjjel 1-kor indul haza.',
        lh: { tot: 1018478, legs: [['2027-02-15', 'VIE', 'BKK', 'Emirates · 1 átszállás · 15 ó'], ['2027-02-27', 'BKK', 'VIE', 'Emirates · 1 átszállás · 17 ó 20 p · febr. 26-án éjjel, 01:05-kor indul']] },
        legs: [['2027-02-18', 'BKK', 'PQC', 19527], ['2027-02-26', 'PQC', 'BKK', 22435]],
        stays: [['bkk', '2027-02-16', '2027-02-18', H('The Mandison Bangkok', 'th/golden-tulip-mandison-suites', '', 48024)], ['pqc', '2027-02-18', '2027-02-26', H('Sofia Valley Resort & Spa', 'vn/sofia-resort-amp-spa', '9,7', 346119, 'gyerekmedence')]] },
      { id: 'd', tag: 'Két nagyváros', name: 'Bangkok + Saigon + Phu Quoc', range: '1,90–2,35', from: 'Budapest', dates: 'febr. 17. – márc. 3.', img: 'Chao Phraya River Bangkok (6).jpg',
        txt: 'Bangkok után Ho Si Minh-város, aztán egy hét Phu Quoc. Két nagyváros egymás után Olinak fárasztó lehet.',
        lh: { tot: 1121262, legs: [['2027-02-17', 'BUD', 'BKK', 'Thai Airways, Turkish · 1 átszállás · 14 ó 10 p'], ['2027-03-03', 'BKK', 'BUD', 'Thai Airways · 1 átszállás · 14 ó 30 p · 23:45-kor indul']] },
        legs: [['2027-02-21', 'BKK', 'SGN', 24229], ['2027-02-24', 'SGN', 'PQC', 8088], ['2027-03-03', 'PQC', 'BKK', 22435]],
        stays: [['bkk', '2027-02-18', '2027-02-21', H('The Silver Palm Wellness Resort', 'th/the-silver-palm-rama-9-huamark', '8,3', 71366, 'medence')], ['sgn', '2027-02-21', '2027-02-24', H('La Passion Saigon Hotel', 'vn/la-passion-sai-gon', '', 79322)], ['pqc', '2027-02-24', '2027-03-03', H('Valley Village Resort', 'vn/the-valley-village', '', 220260)]] },
    ],
    monthly: [['Bangkok', 90031, 86637], ['Phu Quoc', 129169, 122146], ['Da Nang', 112103, 121584], ['Ho Si Minh-város', 112452, 114491]],
    region: [['Bangkok → Phu Quoc', 18869], ['Phu Quoc → Bangkok', 20445], ['Bangkok → Da Nang', 23340], ['Da Nang → Bangkok', 20034], ['Da Nang → Phu Quoc', 19479], ['Phu Quoc → Da Nang', 19130], ['Bangkok → Ho Si Minh-város', 24229], ['Ho Si Minh-város → Phu Quoc', 8088]],
    routes: [['Budapest → Bangkok → Phu Quoc → Budapest', 'febr. 24. – márc. 10.', 637], ['Bécs → Bangkok → Phu Quoc → Bécs', 'febr. 23. – márc. 10.', 658], ['Bécs → Bangkok → Phu Quoc → Bécs', 'febr. 15–27.', 683], ['Budapest → Bangkok → Phu Quoc → Da Nang → Budapest', 'febr. 14–28.', 701], ['Bécs → Bangkok → Da Nang → Phu Quoc → Bécs', 'febr. 20. – márc. 6.', 705], ['Budapest → Bangkok → Saigon → Phu Quoc → Budapest', 'febr. 17. – márc. 3.', 696], ['Budapest → Bangkok → Phu Quoc → Bangkok → Budapest', 'febr. 14–27.', 738], ['Csak Phu Quoc, Budapestről', 'febr. 19. – márc. 6.', 679]],
    hotels: [
      ['Bangkok', 'febr. 25. – márc. 1., 4 éj', [['The Silver Palm Wellness Resort', 'th/the-silver-palm-rama-9-huamark', '8,3 · 4★', 95155, 'takarékos, medencés'], ['Maitria Hotel Sukhumvit 18', 'th/maitria-sukhumvit-18', '8,8 · 4★', 125927, ''], ['The Sukosol Hotel', 'th/sukosol', '8,9 · 5★', 148947, ''], ['Chatrium Bangkok Riverside', 'th/chatrium-hotel-riverside-bangkok', '9,3 · 5★', 236005, 'folyóparti, játszótérrel']], '2027-02-25', '2027-03-01'],
      ['Phu Quoc', 'márc. 1–10., 9 éj', [['Bungalow Gió Hát', 'vn/bungalow-gio-hat', '8,2 · 3★', 85517, 'alap szintű'], ['Ann Hotel & Spa, Khem Beach', 'vn/ann-amp-spa', '8,2 · 3★', 179313, ''], ['Lahana Resort & Spa', 'vn/lahana-resort', '9,4 · 4★', 432455, 'medence, gyerekklub; nem a parton'], ['Bamboo Cottages', 'vn/bamboo-cottages', '9,3', 459084, 'rusztikus, vízparti'], ['Wyndham Grand Phu Quoc', 'vn/wyndham-grand-phuquoc', '8,3', 509951, 'saját part, játszótér, gyerekklub'], ['Novotel Phu Quoc Resort', 'vn/novotel-phu-quoc-resort', '8,4', 588386, 'saját part, gyerekklub'], ['Ocean Bay Resort & Spa, Ong Lang', 'vn/ocean-bay-phu-quoc-resort-and-spa', '9,0', 624986, 'természetközeli, saját part'], ['Crowne Plaza Starbay', 'vn/crowne-plaza-phu-quoc-starbay', '9,2 · 5★', 756982, 'gyerekklub, játszótér'], ['New World Phu Quoc, Khem Beach', 'vn/new-world-phu-quoc-resort-kien-giang', '8,6', 1253487, 'villák'], ['Sonaga Beach Resort', 'vn/sonaga-beach-resort-phu-quoc-kien-giang', '', 712152, 'all inclusive'], ['Sheraton Long Beach', 'vn/sheraton-phu-quoc-long-beach-resort', '', 1125479, 'all inclusive']], '2027-03-01', '2027-03-10'],
      ['Hoi An', 'febr. 25–28., 3 éj', [['Wyndham Garden Hoi An', 'vn/wyndham-garden-hoi-an-cua-dai-beach', '9,0', 55693, ''], ['Hoi An Beach Resort', 'vn/hoi-an-beach-resort', '9,0', 83330, 'medence, játszótér, partszakasz'], ['Zen Retreat Hoi An', 'vn/zen-retreat-hoi-an-hoi-an', '9,4', 98879, 'nyugodt boutique'], ['Palm Garden Beach Resort & Spa', 'vn/palm-garden-beach-resort-spa-510', '9,3 · 5★', 159589, 'családi resort']], '2027-02-25', '2027-02-28'],
    ],
    // [hely, szöveg, ajánlott?]
    regions: [['Phu Quoc', '27–31 °C, száraz évszak, trópusi strandok, állatpark, vízi park. Ide tervezzétek az út nagyobbik részét.', 1], ['Hoi An + Da Nang', 'Februárban jó városnézésre: lampionok, óváros, rizsföldek. A strandidő kevésbé biztos.', 1], ['Ho Si Minh-város, Mekong', 'Meleg, pezsgő nagyváros, de Bangkok után még egy metropolisz.'], ['Nha Trang', 'Tengerparti üdülőváros sok gyerekprogrammal, kevésbé egzotikus.'], ['Hanoi, Ha Long-öböl', 'Februárban hűvös, akár ködös. Most nem ezt választanánk.']],
    beaches: [['Ong Lang', 'Nyugodt, zöld, kisebb resortok. Az első számú javaslat családnak.'], ['Khem Beach', 'Fehér homok, igényes resortok, a legmaldívibb hangulat. Messze az állatparktól.'], ['Long Beach', 'A legpraktikusabb: éttermek, közlekedés, sok szállás.'], ['Bai Dai, északnyugat', 'Nagy családi resortok, közel a VinWonders és az állatpark.'], ['Sao Beach', 'Látványos strand, inkább kirándulásnak.']],
    // [program, szöveg, belépő]
    pqcDo: [['Vinpearl Safari', 'Zsiráfok, elefántok, zebrák, orrszarvúk; szafaribusz is. Állatpark, nem vadon.', 'felnőtt 950 000, gyerek (100–140 cm) 710 000 VND'], ['Hon Thom felvonó', 'Kb. 7,9 km a tenger és kis szigetek fölött, 15 perc egy irányba. Túloldalon strand és vízi park.', ''], ['VinWonders és a Sea Shell akvárium', 'Élménypark kastélyokkal, vizes programokkal; pingvinek, cápák, medúzák.', 'felnőtt 1 050 000, gyerek 800 000 VND'], ['Snorkel az An Thoi-szigeteknél', 'Egy rövidebb túra elég. Felváltva sznorkeleztek, Oli védett, sekély vízben marad. Nem maldív szintű.', ''], ['Grand World, Teddy Bear Museum', 'Kicsit mesterséges, de jó esti program.', 'felnőtt 200 000, gyerek 150 000 VND'], ['Helyi élet', 'Duong Dong éjszakai piac, borsültetvény, halászfalvak, rövid erdei séták.', '']],
    hoiDo: [['Lampionkészítés', 'Oli hazaviheti a saját lampionját.'], ['Kókuszerdő, kosárcsónak', 'Rövid, nyugodt út, pörgetés nélkül.'], ['Thanh Ha fazekasfalu', 'Agyagozás, hagyományos mesterségek.'], ['An Bang Beach', 'Ebéd a parton, homokozás.'], ['Ba Na Hills, Aranyhíd', 'Látványos, de egész napos; három éjhez sok.']],
    bkkDo: [['SEA LIFE Ocean World', 'Akvárium, légkondicionált – a déli hőségben ideális. Gyerekjegy online 799 bahttól.'], ['Lumpini Park', 'Tavak, játszóterek, óriási varánuszok. Inkább reggel.'], ['Chao Phraya és Wat Arun', 'Rövid hajózás, templomok.'], ['Benjakitti Forest Park', 'Modern park, sétányok, víz.'], ['Chinatown, esti piacok', 'Kora este, a nagy tömeg előtt.']],
    days: [['1–2.', 'bkk', 'Utazás, érkezés Bangkokba: hotel, medence, könnyű vacsora'], ['3.', 'bkk', 'Lumpini Park, akvárium, esti piac'], ['4.', 'bkk', 'Hajózás a folyón, Wat Arun'], ['5.', 'hoi', 'Repülés Da Nangba, Hoi An, esti lampionos séta'], ['6.', 'hoi', 'Óváros, lampionkészítés, vietnámi ételek'], ['7.', 'hoi', 'Fazekasfalu vagy kókuszerdő, medence'], ['8.', 'pqc', 'Repülés Phu Quocra, strand, naplemente'], ['9.', 'pqc', 'Pihenés: fürdés, homokozás, medence'], ['10.', 'pqc', 'Vinpearl Safari, délután pihenés'], ['11.', 'pqc', 'Strand, esti piac'], ['12.', 'pqc', 'Hon Thom felvonó, strand vagy vízi park'], ['13.', 'pqc', 'Snorkel vagy VinWonders, Oli kedve szerint'], ['14.', '', 'Vissza Bangkokba, onnan éjjel vagy másnap haza']],
    cmp: [['Téli időjárás', 'Kiváló Phu Quocon', 'Kiváló', 0], ['Tengerpart', 'Nagyon jó', 'Kiemelkedő', 2], ['Snorkel', 'Jó', 'Kiemelkedő', 2], ['Vadon élő állatok', 'Közepes', 'Kiemelkedő', 2], ['Szervezett gyerekprogramok', 'Kiemelkedő', 'Jó', 1], ['Ételek', 'Kiemelkedő', 'Nagyon jó', 1], ['Kultúra', 'Kiemelkedő', 'Nagyon jó', 1], ['Szállás ugyanannyi pénzért', 'Kiemelkedő', 'Jó', 1], ['Logisztika', 'Nagyon jó, két megállóval', 'Jó', 1], ['Ár-érték', 'Kiváló', 'Nagyon jó', 1], ['Természet', 'Jó', 'Kiemelkedő', 2]],
  };
})();

window.Vietnam = (() => {
  const S = Object.assign({ p: 'c', safe: 0, t: {}, food: 15000, prog: 100000, tr: 70000, res: 150000 }, (() => { try { return JSON.parse(localStorage.getItem('vietnam') || '{}'); } catch { return {}; } })());
  if (!VN.plans.some(p => p.id === S.p)) S.p = 'c';
  const save = () => localStorage.setItem('vietnam', JSON.stringify(S));
  const ft = n => Math.round(n).toLocaleString('hu-HU') + ' Ft';
  const m = n => (n / 1e6).toLocaleString('hu-HU', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' M Ft';
  const hu = d => `${d.slice(5, 7) === '02' ? 'febr.' : 'márc.'} ${+d.slice(8)}.`;
  const nights = (a, b) => Math.round((new Date(b) - new Date(a)) / 864e5);
  const plan = () => VN.plans.find(p => p.id === S.p);
  const tierOf = (p, i) => { const v = (S.t[p.id] || {})[i]; return v == null ? -1 : v; };
  function calc(p) {
    const fl = (p.lh ? p.lh.tot : 0) + p.legs.reduce((n, l) => n + l[3], 0) * 3, flS = fl * (S.safe ? 1.3 : 1);
    const stays = p.stays.map(([k, ci, co, h], i) => { const n = nights(ci, co), t = tierOf(p, i), o = VN.tiers[k][t]; return { k, ci, co, h, n, t, sum: t < 0 || !o ? h.p : o[1] * n }; });
    const stay = stays.reduce((n, x) => n + x.sum, 0), N = stays.reduce((n, x) => n + x.n, 0), food = S.food * N;
    return { fl, flS, stays, stay, N, food, base: fl + p.stays.reduce((n, s) => n + s[3].p, 0), all: flS + stay + food + S.prog + S.tr + S.res };
  }
  const link = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
  const hotelList = ([title, when, list, ci, co]) => `<h3 class="az-h3">${title} <span class="sub">${when}</span></h3><div class="tbl-wrap"><table><tbody>${list.map(h => `<tr><td>${link(BK(h[1], ci, co), h[0] + ' →')}<br><span class="sub">${[h[2], h[4]].filter(Boolean).join(' · ')}</span></td><td class="r">${ft(h[3])}</td></tr>`).join('')}</tbody></table></div>`;
  const dl = l => `<div class="vn-dl">${l.map(x => `<div><b>${x[0]}</b><span>${x[1]}</span>${x[2] ? `<span class="sub">${x[2]}</span>` : ''}</div>`).join('')}</div>`;

  function render(main) {
    const p = plan(), r = calc(p), mx = 3;
    const seg = (k, items) => `<div class="seg">${items.map(([v, n]) => `<button class="${S[k] === v ? 'on' : ''}" data-vn1="${k}" data-v="${v}" aria-pressed="${S[k] === v}">${n}</button>`).join('')}</div>`;
    const slider = (id, lab, min, max, step, v) => `<label class="az-sl"><span>${lab}</span><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${v}"><b id="${id}v">${ft(v)}</b></label>`;
    main.innerHTML = `
      <div class="hero" style="background-image:url('${IMG('Phu Quoc beach 01.jpg', 1400)}')"><div class="hero-in"><div class="kicker">2027. február második fele · Budapestről vagy Bécsből</div><h1>Bangkok + Vietnám</h1><p>Bangkokból 80 perc repülés Phu Quoc trópusi szigete. Ugyanannyi pénzért szebb szállás, mint a Maldív-szigeteken.</p></div></div>

      <div class="sec"><h2>Mennyibe kerül?</h2><p class="sub">Teljes családi költség étkezéssel, transzferrel, programokkal és tartalékkal – a kutatás sávjai, a mai, legfeljebb 18 órás repülőjegyekkel</p>
        <div class="card az-rg">${VN.ranges.map(([n, a, b, o]) => `<div class="${o ? 'vn-o' : ''}"><span>${n}</span><span class="az-rb"><i style="left:${a / mx * 100}%;width:${(b - a) / mx * 100}%"></i><s style="left:${2 / mx * 100}%"></s></span><b>${String(a).replace('.', ',')}–${String(b).replace('.', ',')} M</b></div>`).join('')}<p class="note">A függőleges vonal a 2 milliós keret. A szürke sorok a korábbi Sri Lanka-s tervek, összevetésként.</p></div></div>

      <div class="warn"><b>Időzítés:</b> 2027-ben február 6-án van a vietnámi holdújév (Tết), az ünnepi szünet február 4–10. Ekkor drága és zsúfolt minden, ezért február 14. utáni indulás javasolt.</div>

      <div class="sec"><h2>A négy terv</h2>
        <div class="az-ps vn-ps">${VN.plans.map(x => { const c = calc(x); return `<button class="az-p ${x.id === S.p ? 'on' : ''}" data-vnp="${x.id}" aria-pressed="${x.id === S.p}"><span class="az-pi" style="background-image:url('${IMG(x.img, 500)}')"></span><span class="az-pb"><span class="kicker">${x.tag}</span><b>${x.name}</b><span class="az-pp">${x.range} M Ft</span><span class="sub">${x.dates} · ${x.from}</span><span class="sub">repjegy + szállás: ${m(c.base)}</span></span></button>`; }).join('')}</div></div>

      <div class="sec card az-det" id="vnd"><div class="az-dh"><div><span class="kicker">${p.tag}</span><h2>${p.name}</h2><p class="sub">${p.dates} · ${p.from} · ${r.N} éj</p></div><div class="az-tot"><span class="sub">Mindennel együtt, becsülve</span><b>${m(r.all)}</b><span class="sub">${r.all <= 2e6 ? `${ft(2e6 - r.all)} marad a 2 M-ból` : `${ft(r.all - 2e6)} a 2 M felett`}</span></div></div>
        <p>${p.txt}</p>
        <h3 class="az-h3">Repülőjegyek</h3><div class="tbl-wrap"><table><tbody>${p.lh.legs.map(l => `<tr><td>${hu(l[0])}</td><td><b>${VN.air[l[1]]} → ${VN.air[l[2]]}</b><br><span class="sub">${l[3]}</span></td><td class="r"></td></tr>`).join('')}<tr><td></td><td>${link(FL(p.lh.legs[0][1], p.lh.legs[0][2], p.lh.legs[0][0], p.lh.legs[1][0], 'CHEAPEST'), 'Oda-vissza egy jegyben →')}</td><td class="r">${ft(p.lh.tot)}</td></tr>${p.legs.map(l => `<tr><td>${hu(l[0])}</td><td>${link(FLO(l[1], l[2], l[0], true, 'CHEAPEST'), `${VN.air[l[1]]} → ${VN.air[l[2]]} →`)}<br><span class="sub">közvetlen, külön jegy</span></td><td class="r">${ft(l[3])} / fő</td></tr>`).join('')}<tr><td></td><td><b>3 főre</b></td><td class="r"><b>${ft(r.fl)}</b></td></tr></tbody></table></div>
        <div class="controls az-c"><span class="ctl">Repjegy ${seg('safe', [[0, 'Mai ár'], [1, 'Óvatos, +30%']])}</span></div>
        <h3 class="az-h3">Szállások</h3>${r.stays.map((x, i) => `<div class="az-st"><div><b>${VN.stopName[x.k]}</b> <span class="sub">${hu(x.ci)} – ${hu(x.co)} · ${x.n} éj</span><br>${x.h.s ? link(BK(x.h.s, x.ci, x.co), x.h.n + ' →') : x.h.n} <span class="sub">${[x.h.r, x.h.x].filter(Boolean).join(' · ')}</span></div>
          <label class="az-sel"><select data-vnt="${i}" aria-label="${VN.stopName[x.k]} szállásszint"><option value="-1" ${x.t < 0 ? 'selected' : ''}>A terv szállása – ${ft(x.h.p)}</option>${VN.tiers[x.k].map((o, j) => `<option value="${j}" ${x.t === j ? 'selected' : ''}>${o[0]} – ${ft(o[1])}/éj</option>`).join('')}</select></label><b class="num">${ft(x.sum)}</b></div>`).join('')}
        <h3 class="az-h3">Helyszíni költségek</h3>${slider('vnf', 'Étkezés naponta, családnak', 10000, 50000, 1000, S.food)}${slider('vnp', 'Belépők és programok', 0, 300000, 10000, S.prog)}${slider('vnt', 'Helyi közlekedés, transzferek', 0, 300000, 10000, S.tr)}${slider('vnr', 'Poggyász, biztosítás, tartalék', 0, 400000, 10000, S.res)}
        <table class="az-sum"><tbody><tr><td>Repülőjegy${S.safe ? ' (+30%)' : ''}</td><td class="r">${ft(r.flS)}</td></tr><tr><td>Szállás</td><td class="r">${ft(r.stay)}</td></tr><tr><td>Étkezés, ${r.N} nap</td><td class="r">${ft(r.food)}</td></tr><tr><td>Programok, közlekedés, tartalék</td><td class="r">${ft(S.prog + S.tr + S.res)}</td></tr><tr><td><b>Összesen</b></td><td class="r"><b>${ft(r.all)}</b></td></tr></tbody></table>
        ${S.food < 25000 ? '<p class="note">A napi 15 ezer Ft étkezésre a kutatás becslése, szerintünk szűk. Az oldal többi része napi 40 ezer Ft-tal számol étkezésre, helyi közlekedésre és programokra együtt.</p>' : ''}
        ${p.alt ? `<p class="note">${p.alt}</p>` : ''}
        <p class="note">Phu Quocról és Da Nangból nincs Európába 18 órán belüli, egy átszállásos járat (a leggyorsabb is 2 átszállás, 18–20 óra, családnak 1,5 M Ft felett). Ezért a hazaút: rövid közvetlen járat Bangkokba, onnan egy átszállással haza. Hagyjatok köztük legalább 5–6 óra tartalékot, mert külön jegyek.</p>
      </div>

      <div class="sec"><h2>Az ideális két hét</h2><p class="sub">A kutatás javaslata a Bangkok + Hoi An + Phu Quoc útra. Nem kell minden nap program.</p><ol class="tr-days card vn-days">${VN.days.map(d => `<li class="${d[1]}"><b>${d[0]} nap</b><span>${d[2]}</span></li>`).join('')}</ol></div>

      <div class="sec"><h2>Vietnám vagy Sri Lanka + Maldív?</h2><div class="card tbl-wrap"><table><thead><tr><th></th><th>Bangkok + Vietnám</th><th>Sri Lanka + Maldív</th></tr></thead><tbody>${VN.cmp.map(([a, b, c, w]) => `<tr><td>${a}</td><td>${w === 1 ? `<b>${b}</b>` : b}</td><td>${w === 2 ? `<b>${c}</b>` : c}</td></tr>`).join('')}</tbody></table>
        <p class="note">A kutatás sorrendje: 1. Bangkok + Hoi An + Phu Quoc, 2. Sri Lanka + Maldív (ha a természet, a vadon élő állatok és a snorkel a fontosabb), 3. Bangkok + Phu Quoc (a legkényelmesebb). <a href="#/azsia">A Sri Lanka + Maldív tervek itt vannak.</a></p></div></div>

      <details class="sec more"><summary>Vietnám melyik része februárban?</summary>${dl(VN.regions.map(x => [x[0] + (x[2] ? ' ★' : ''), x[1]]))}</details>
      <details class="sec more"><summary>Phu Quoc: hol aludjatok, mit csináljatok?</summary><h3 class="az-h3">Strandok</h3>${dl(VN.beaches)}<h3 class="az-h3">Programok Olival</h3>${dl(VN.pqcDo)}<p class="note">100 cm alatt a gyerekjegy általában ingyenes vagy kedvezményes – a pontos szabályt a pénztárnál vagy a hivatalos oldalon nézzétek meg. Phu Quocon van Vinmec sürgősségi ellátás.</p></details>
      <details class="sec more"><summary>Hoi An és Bangkok programjai</summary><h3 class="az-h3">Hoi An</h3>${dl(VN.hoiDo)}<h3 class="az-h3">Bangkok</h3>${dl(VN.bkkDo)}</details>
      <details class="sec more"><summary>Konkrét szállások: Bangkok, Phu Quoc, Hoi An</summary>${VN.hotels.map(hotelList).join('')}<p class="note">Teljes ár 3 főre. Vietnámban nem érdemes ragaszkodni az all inclusive-hoz: a helyi ételek a nyaralás egyik fő élménye.</p></details>
      <details class="sec more"><summary>A kutatás eredeti repülőárai (hosszú átszállásokkal is)</summary><p class="note">A kutatás irányárai: ezek közül sok 20 óránál hosszabb, két átszállásos út, ezért a tervekben már nem ezekkel számolunk.</p>
        <h3 class="az-h3">Dátumra összeillesztett útvonalak, 3 főre</h3><div class="tbl-wrap"><table><tbody>${VN.routes.map(x => `<tr><td>${x[0]}</td><td>${x[1]}</td><td class="r">${x[2]} e Ft</td></tr>`).join('')}</tbody></table></div>
        <h3 class="az-h3">Legolcsóbb egyirányú árak februárban, 1 főre</h3><div class="tbl-wrap" data-nopp><table><thead><tr><th></th><th class="r">Budapestről</th><th class="r">Bécsből</th></tr></thead><tbody>${VN.monthly.map(x => `<tr><td>${x[0]}</td><td class="r">${ft(x[1])}</td><td class="r">${ft(x[2])}</td></tr>`).join('')}</tbody></table></div>
        <h3 class="az-h3">Helyi járatok, közvetlen, 1 főre</h3><div class="tbl-wrap" data-nopp><table><tbody>${VN.region.map(x => `<tr><td>${x[0]}</td><td class="r">${ft(x[1])}</td></tr>`).join('')}</tbody></table></div>
        <p class="note">Bécsből közvetlen járat is van Bangkokba (Austrian, EVA Air), kb. 10 óra oda és 11,5 óra vissza. A havi legolcsóbb árak különböző napokra szólnak.</p></details>

      <div class="sec tr-two"><div class="callout"><b>Ami mellette szól</b><ul><li>Bangkok és Vietnám között nincs időeltolódás.</li><li>Rövid, olcsó helyi járatok (20 ezer Ft körül fejenként).</li><li>Sok szervezett gyerekprogram, könnyű gyerekbarát ételek.</li><li>Ugyanannyi pénzért jobb szállás, mint a Maldív-szigeteken.</li></ul></div>
        <div class="warn"><b>Amire figyeljetek</b><ul><li>Csak legfeljebb egy átszállásos, irányonként 18 óránál rövidebb járatokkal számolunk, a linkek is így szűrnek.</li><li>A belső járatok külön jegyek: ha egy járat késik, a következő nem vár meg.</li><li>Autós transzfer gyereküléssel, ne robogó.</li><li>Thaiföldre a TDAC érkezési adatlapot az érkezés előtti 3 napban kell kitölteni, Olinak is.</li><li>Vietnám vízummentessége magyar útlevéllel: a hivatalos oldalon ellenőrizzétek indulás előtt.</li><li>A hullámokat és a strand tisztaságát helyben nézzétek meg.</li></ul></div></div>
      <p class="note">Kutatás: 2026. december. Hosszú repülőjegyek: valódi Booking-ár 3 főre, 2026. dec. 19. Belső járatok: a kutatás ára 1 főre, háromszor számolva. Szállás: Booking.com, konkrét dátumokra és 3 főre. A választások csak ezen az eszközön maradnak meg.</p>`;

    const redo = () => { save(); const y = window.scrollY; render(main); window.scrollTo(0, y); };
    main.querySelectorAll('[data-vn1]').forEach(x => { x.onclick = () => { S[x.dataset.vn1] = +x.dataset.v; redo(); }; });
    main.querySelectorAll('[data-vnp]').forEach(x => { x.onclick = () => { S.p = x.dataset.vnp; redo(); main.querySelector('#vnd').scrollIntoView({ behavior: 'smooth', block: 'start' }); }; });
    main.querySelectorAll('[data-vnt]').forEach(x => { x.onchange = () => { (S.t[p.id] = S.t[p.id] || {})[x.dataset.vnt] = +x.value; redo(); }; });
    [['vnf', 'food'], ['vnp', 'prog'], ['vnt', 'tr'], ['vnr', 'res']].forEach(([id, k]) => { const e = main.querySelector('#' + id); e.oninput = () => { main.querySelector('#' + id + 'v').textContent = ft(+e.value); }; e.onchange = () => { S[k] = +e.value; redo(); }; });
  }
  return { render, calc };
})();
