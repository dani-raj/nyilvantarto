/* Bangkok – Sri Lanka – Maldív: öt terv (#/azsia). Szállás: 2026. dec. 17-i kutatás (Booking.com, 3 főre). Repjegy: dec. 19-i valódi Booking-ár 3 főre, max. 1 átszállás, max. 18 óra/irány (lh); régión belül a kutatás ára 1 főre (legs). */
const AZ = (() => {
  const H = (n, s, r, p, x = '') => ({ n, s, r, p, x });
  return {
    // [név, alsó, felső] – teljes családi költség, M Ft: a kutatás sávjai a dec. 19-i, max. 18 órás repjegyárakkal eltolva
    ranges: [['Csak Sri Lanka', 1.45, 1.80], ['Bangkok + Sri Lanka', 1.65, 2.25], ['Sri Lanka + Maldív', 1.65, 2.50], ['Bangkok + Maldív', 2.10, 2.65], ['Mindhárom ország', 2.20, 2.70], ['Sri Lanka + maldív privát resort', 2.70, 4.10]],
    // megállók éjszakánkénti szintjei a kalkulátorhoz
    tiers: {
      bkk: [['Silver Palm, medencés', 23789], ['Maitria Sukhumvit 18', 32213], ['Sukosol, 5★', 37237], ['Chatrium Riverside, 5★', 63417]],
      cmb: [['Olcsóbb', 23000], ['Középkategória', 30000], ['Jobb tengerparti hotel', 55000], ['Ötcsillagos', 100000]],
      mle: [['Vendégház', 25000], ['Medencés hotel', 38000], ['Jobb helyi hotel', 60000], ['Privát resort', 133000], ['All inclusive resort', 257000]],
    },
    stopName: { bkk: 'Bangkok', cmb: 'Sri Lanka', mle: 'Maldív-szigetek' },
    plans: [
      { id: 'a', tag: 'Legjobb összességében', name: 'Sri Lanka + Maldív', range: '2,10–2,50', from: 'Budapest', dates: 'febr. 10–24.', img: 'Jungle Beach, Unawatuna, Sri Lanka.jpg',
        txt: 'Két ország, két szállás: elefántok és strand Sri Lankán, aztán hat nap pihenés egy maldív szigeten.',
        legs: [['2027-02-18', 'CMB', 'MLE', 51568]], lh: { tot: 1322331, legs: [['2027-02-10', 'BUD', 'CMB', 'Emirates, flydubai · 1 átszállás · 13 ó 05 p'], ['2027-02-24', 'MLE', 'BUD', 'Emirates · 1 átszállás · 17 ó 35 p']] },
        stays: [['cmb', '2027-02-11', '2027-02-18', H('Green Hill Paradise Villa, Unawatuna', 'lk/green-hill-paradise-villa', '9,9', 208936, 'medence')], ['mle', '2027-02-18', '2027-02-24', H('Maldivine Stay, Dhiffushi', 'mv/maldivine-stay-dhiffushi', '9,5', 147462, 'reggelis ár is van')]] },
      { id: 'b', tag: 'A legolcsóbb rövid repülés', name: 'Maldív + Sri Lanka', range: '1,65–2,00', from: 'Bécs', dates: 'febr. 4–18.', img: 'Dhoani_view_of_Ukulhas.jpg',
        txt: 'Ugyanaz a két ország fordítva: a hosszú repülés után rögtön nyolc nap a szigeten.',
        legs: [['2027-02-13', 'MLE', 'CMB', 56568]], lh: { tot: 768174, legs: [['2027-02-04', 'VIE', 'MLE', 'Air Arabia · 1 átszállás · 16 ó'], ['2027-02-18', 'CMB', 'VIE', 'Air Arabia · 1 átszállás · 13 ó 10 p']] },
        stays: [['mle', '2027-02-05', '2027-02-13', H('VelaaVani – Turtle Hive, Dhiffushi', 'mv/the-turtle-hive-maldives-velaa-vani-dhiffushi', '9,1', 234404)], ['cmb', '2027-02-13', '2027-02-18', H('Green Escape Unawatuna', 'lk/green-escape-unawatuna', '9,0', 220455, 'gyerekmedence')]] },
      { id: 'c', tag: 'Legjobb ár-érték Bangkokkal', name: 'Bangkok + Sri Lanka', range: '1,85–2,25', from: 'Budapest', dates: 'febr. 14–26.', img: 'Wat Arun 03-2012-01.JPG',
        txt: 'Három nap nagyváros, aztán nyolc éj Sri Lanka déli partján. Maldív nélkül.',
        legs: [['2027-02-18', 'BKK', 'CMB', 48060]], lh: { tot: 1183262, legs: [['2027-02-14', 'BUD', 'BKK', 'Emirates · 1 átszállás · 15 ó 45 p'], ['2027-02-26', 'CMB', 'BUD', 'Emirates · 1 átszállás · 14 ó 55 p']] },
        stays: [['bkk', '2027-02-15', '2027-02-18', H('Baiyoke Sky Hotel', 'th/baiyoke-sky', '', 87265)], ['cmb', '2027-02-18', '2027-02-26', H('Villa Gaetano, Unawatuna', 'lk/villa-gaetano', '9,6', 176778)]] },
      { id: 'd', tag: 'Kevés költözés', name: 'Bangkok + Maldív', range: '2,10–2,65', from: 'Budapest', dates: 'febr. 12–24.', img: 'Chao Phraya River Bangkok (6).jpg',
        txt: 'Csak két szállás: három nap város, aztán nyolc nap tengerpart. Kimarad a Sri Lanka-i állatvilág.',
        legs: [['2027-02-16', 'BKK', 'MLE', 84166, 'IndiGo · 1 átszállás · 9 ó 45 p']], lh: { tot: 1265057, legs: [['2027-02-12', 'BUD', 'BKK', 'Emirates · 1 átszállás · 15 ó 45 p'], ['2027-02-24', 'MLE', 'BUD', 'Emirates · 1 átszállás · 14 ó 20 p']] },
        stays: [['bkk', '2027-02-13', '2027-02-16', H('The Silver Palm Wellness Resort', 'th/the-silver-palm-rama-9-huamark', '8,3', 71366, 'medence')], ['mle', '2027-02-16', '2027-02-24', H('Maldivine Stay, Dhiffushi (becsült ár)', 'mv/maldivine-stay-dhiffushi', '9,5', 196616, 'a 6 éjes ár alapján')]], est: 1 },
      { id: 'e', tag: 'Legváltozatosabb', name: 'Mindhárom ország', range: '2,20–2,70', from: 'Budapest → Bécs', dates: 'febr. 12–25.', img: 'Udawalawe_National_Park_(Udawalawa_Reservoir).jpg',
        txt: 'Bangkok, négy nap maldív sziget, végül Sri Lanka. Haza Bécsbe érkeztek.',
        legs: [['2027-02-16', 'BKK', 'MLE', 84166, 'IndiGo · 1 átszállás · 9 ó 45 p'], ['2027-02-20', 'MLE', 'CMB', 56410]], lh: { tot: 1128915, legs: [['2027-02-12', 'BUD', 'BKK', 'Wizz Air + Thai Airways · 1 átszállás · 15 ó 15 p'], ['2027-02-25', 'CMB', 'VIE', 'Air Arabia · 1 átszállás · 13 ó 10 p']] },
        stays: [['bkk', '2027-02-13', '2027-02-16', H('The Silver Palm Wellness Resort', 'th/the-silver-palm-rama-9-huamark', '8,3', 71366, 'medence')], ['mle', '2027-02-16', '2027-02-20', H('Maldivine Stay, Dhiffushi', 'mv/maldivine-stay-dhiffushi', '9,5', 98308)], ['cmb', '2027-02-20', '2027-02-25', H('Villa Gaetano, Unawatuna', 'lk/villa-gaetano', '9,6', 110485)]] },
    ],
    monthly: [['Bangkokba', 90, 87], ['Colombóba', 102, 90], ['Maléba', 101, 102], ['Bangkokból haza', 101, 109], ['Colombóból haza', 98, 95], ['Maléból haza', 138, 155]],
    region: [['Bangkok → Colombo', 46837], ['Colombo → Bangkok', 49739], ['Colombo → Malé', 37842], ['Malé → Colombo', 54169], ['Bangkok → Malé', 60167], ['Malé → Bangkok', 86655]],
    routes: [['Budapest – Sri Lanka – Budapest', 'febr. 2–16.', 611], ['Bécs – Sri Lanka – Bécs', 'febr. 9–22.', 631], ['Budapest – Maldív – Budapest', 'febr. 13–27.', 776], ['Budapest – Bangkok – Sri Lanka – Budapest', 'febr. 14–26.', 794], ['Bécs – Sri Lanka – Bangkok – Bécs', 'febr. 7–21.', 766], ['Bécs – Maldív – Sri Lanka – Bécs', 'febr. 4–18.', 806], ['Bécs – Sri Lanka – Maldív – Bécs', 'febr. 7–19.', 854], ['Budapest – Sri Lanka – Maldív – Budapest', 'febr. 10–24.', 920], ['Budapest – Maldív – Bangkok – Budapest', 'febr. 11–23.', 897], ['Budapest – Bangkok – Maldív – Budapest', 'febr. 12–24.', 918], ['Bécs – Sri Lanka – Maldív – Bangkok – Bécs', 'febr. 7–21.', 983], ['Budapest – Bangkok – Maldív – Sri Lanka – Bécs', 'febr. 12–25.', 1008], ['Budapest – Bangkok – Maldív – Sri Lanka – Budapest', 'febr. 12–27.', 1013]],
    orders: [['Sri Lanka → Maldív → Bangkok', 'febr. 7–21., Bécs', 328], ['Maldív → Sri Lanka → Bangkok', 'febr. 15–28., Budapest/Bécs', 319], ['Bangkok → Maldív → Sri Lanka', 'febr. 12–27., Budapest', 338], ['Maldív → Bangkok → Sri Lanka', 'febr. 15–27., Budapest', 368], ['Bangkok → Sri Lanka → Maldív', 'febr. 15. – márc. 3., Bécs, csak kb. 2 éj Bangkok', 334], ['Sri Lanka → Bangkok → Maldív', 'nem volt illeszkedő ár', null]],
    // szálláslisták: [név, slug, értékelés, ár, megjegyzés, be, ki]
    hotels: [
      ['Bangkok', 'febr. 13–16., 3 éj', [['The Silver Palm Wellness Resort', 'th/the-silver-palm-rama-9-huamark', '8,3 · 4★', 71366, 'olcsóbb, medencés'], ['Maitria Hotel Sukhumvit 18', 'th/maitria-sukhumvit-18', '8,8 · 4★', 96638, 'tetőmedence'], ['The Sukosol Hotel', 'th/sukosol', '8,9 · 5★', 111711, 'kedvező árú ötcsillagos'], ['Chatrium Bangkok Riverside', 'th/chatrium-hotel-riverside-bangkok', '9,3 · 5★', 190252, 'folyóparti, panorámás medence']], '2027-02-13', '2027-02-16'],
      ['Sri Lanka, déli part', 'febr. 12–18., 6 éj', [['Royal Beach Hotel, Hikkaduwa', 'lk/royal-beach', '8,9', 139898, 'olcsóbb, part menti'], ['Happy Man Village', 'lk/happy-man-guest-house', '9,5', 191506, 'medencés villa'], ['Green Escape Unawatuna', 'lk/green-escape-unawatuna', '9,0', 264546, 'boutique, gyerekmedence'], ['Sayura Beach Hotel', 'lk/sayura-beach', '8,0', 332959, 'tengerparti'], ['Cinnamon Bey, Beruwala', 'lk/cinnamon-bey', '8,3', 597111, 'ötcsillagos'], ['Cinnamon Bentota Beach', 'lk/cinnamon-bentota-beach-bentota', '9,2', 1046289, 'luxusresort']], '2027-02-12', '2027-02-18'],
      ['Szafari kitérő', '2 éj', [['Kottawatta Village, Udawalawe', 'lk/kottawatta-village', '', 17540, 'elefántszafari; a szafari és a sofőr külön', '2027-02-14', '2027-02-16'], ['The Nature Park Villa, Sigiriya', 'lk/nature-park-villa', '', 42217, 'más jellegű, természetközeli', '2027-02-12', '2027-02-14']]],
      ['Maldív, lakott sziget (Dhiffushi)', 'febr. 18–24., 6 éj', [['Maldivine Stay Dhiffushi', 'mv/maldivine-stay-dhiffushi', '9,5', 147462, 'olcsó'], ['Sky Beach Maldives', 'mv/sky-beach-dhiffushi', '9,1', 226507, 'medence; családi szoba reggelivel 1013 USD'], ['Portia Hotel & Spa', 'mv/portia-amp-spa', '8,7', 283958, 'közvetlenül a vízparton'], ['Stone Beach Club', 'mv/stone-beach-club-dhiffushi', '9,2', 586861, 'prémium helyi szálloda']], '2027-02-18', '2027-02-24'],
      ['Maldív, privát resort', 'febr. 18–24., 6 éj', [['Kandima Maldives', 'mv/kandima-maldives', '8,7 · 5★', 793285, 'all inclusive-val 1 631 747 Ft'], ['Royal Island Resort', 'mv/royal-island-resort-spa', '9,4 · 5★', 1123471, ''], ['OBLU XPERIENCE Ailafushi', 'mv/oblu-xperience-ailafushi', '9,1', 1539029, 'all inclusive, ingyenes transzferrel; 3 éj (febr. 21–24.) 892 908 Ft'], ['Meeru Maldives Resort Island', 'mv/meeru-island-resort-amp-spa', '9,3 · 5★', 1737428, ''], ['Siyam World Maldives', 'mv/siyam-world-maldives', '9,4', 2923307, 'prémium all inclusive']], '2027-02-18', '2027-02-24'],
    ],
  };
})();

window.Azsia = (() => {
  const S = Object.assign({ p: 'a', safe: 0, t: {}, food: 15000, tr: 120000, res: 150000 }, (() => { try { return JSON.parse(localStorage.getItem('azsia') || '{}'); } catch { return {}; } })());
  if (!AZ.plans.some(p => p.id === S.p)) S.p = 'a';
  const save = () => localStorage.setItem('azsia', JSON.stringify(S));
  const ft = n => Math.round(n).toLocaleString('hu-HU') + ' Ft';
  const m = n => (n / 1e6).toLocaleString('hu-HU', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' M Ft';
  const hu = d => `febr. ${+d.slice(8)}.`;
  const nights = (a, b) => Math.round((new Date(b) - new Date(a)) / 864e5);
  const AIR = { BUD: 'Budapest', VIE: 'Bécs', BKK: 'Bangkok', CMB: 'Colombo', MLE: 'Malé' };
  const plan = () => AZ.plans.find(p => p.id === S.p);
  // kiválasztott szállásszint megállónként: -1 = a terv konkrét szállása
  const tierOf = (p, i) => { const v = (S.t[p.id] || {})[i]; return v == null ? -1 : v; };
  function calc(p) {
    const fl = (p.lh ? p.lh.tot : 0) + p.legs.reduce((n, l) => n + l[3], 0) * 3, flS = fl * (S.safe ? 1.3 : 1);
    const stays = p.stays.map(([k, ci, co, h], i) => { const n = nights(ci, co), t = tierOf(p, i), opt = AZ.tiers[k][t]; return { k, ci, co, h, n, t, sum: t < 0 ? h.p : opt[1] * n, label: t < 0 ? h.n : opt[0] }; });
    const stay = stays.reduce((n, x) => n + x.sum, 0), N = stays.reduce((n, x) => n + x.n, 0), food = S.food * N;
    return { fl, flS, stays, stay, N, food, base: fl + p.stays.reduce((n, s) => n + s[3].p, 0), all: flS + stay + food + S.tr + S.res };
  }
  const link = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
  const hotelList = ([title, when, list, ci, co]) => `<h3 class="az-h3">${title} <span class="sub">${when}</span></h3><div class="tbl-wrap"><table><tbody>${list.map(h => `<tr><td>${link(BK(h[1], h[5] || ci, h[6] || co), h[0] + ' →')}<br><span class="sub">${[h[2], h[4]].filter(Boolean).join(' · ')}</span></td><td class="r">${ft(h[3])}</td></tr>`).join('')}</tbody></table></div>`;

  function render(main) {
    const p = plan(), r = calc(p), mx = 4.2;
    const seg = (k, items) => `<div class="seg">${items.map(([v, n]) => `<button class="${S[k] === v ? 'on' : ''}" data-az1="${k}" data-v="${v}" aria-pressed="${S[k] === v}">${n}</button>`).join('')}</div>`;
    const slider = (id, lab, min, max, step, v) => `<label class="az-sl"><span>${lab}</span><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${v}"><b id="${id}v">${ft(v)}</b></label>`;
    main.innerHTML = `
      <div class="hero" style="background-image:url('${IMG('Dhoani_view_of_Ukulhas.jpg', 1400)}')"><div class="hero-in"><div class="kicker">2027. február · Budapestről vagy Bécsből</div><h1>Bangkok, Sri Lanka, Maldív</h1><p>Öt kéthetes terv, csak rövid, legfeljebb egy átszállásos repülésekkel. Bécsből a Maldív-szigetek is belefér 2 millióba, ha lakott szigeten alszotok.</p></div></div>

      <div class="sec"><h2>Mennyibe kerülnek a kombinációk?</h2><p class="sub">Teljes családi költség étkezéssel, helyi közlekedéssel, programokkal és tartalékkal – a kutatás sávjai, a mai, legfeljebb 18 órás repülőjegyekkel</p>
        <div class="card az-rg">${AZ.ranges.map(([n, a, b]) => `<div><span>${n}</span><span class="az-rb"><i style="left:${a / mx * 100}%;width:${(b - a) / mx * 100}%"></i><s style="left:${2 / mx * 100}%"></s></span><b>${String(a).replace('.', ',')}–${String(b).replace('.', ',')} M</b></div>`).join('')}<p class="note">A függőleges vonal a 2 milliós keret.</p></div></div>

      <div class="sec"><h2>Az öt terv</h2>
        <div class="az-ps">${AZ.plans.map(x => { const c = calc(x); return `<button class="az-p ${x.id === S.p ? 'on' : ''}" data-azp="${x.id}" aria-pressed="${x.id === S.p}"><span class="az-pi" style="background-image:url('${IMG(x.img, 500)}')"></span><span class="az-pb"><span class="kicker">${x.tag}</span><b>${x.name}</b><span class="az-pp">${x.range} M Ft</span><span class="sub">${x.dates} · ${x.from}</span><span class="sub">repjegy + szállás: ${m(c.base)}</span></span></button>`; }).join('')}</div></div>

      <div class="sec card az-det" id="azd"><div class="az-dh"><div><span class="kicker">${p.tag}</span><h2>${p.name}</h2><p class="sub">${p.dates} · ${p.from} · ${r.N} éj</p></div><div class="az-tot"><span class="sub">Mindennel együtt, becsülve</span><b>${m(r.all)}</b><span class="sub">${r.all <= 2e6 ? `${ft(2e6 - r.all)} marad a 2 M-ból` : `${ft(r.all - 2e6)} a 2 M felett`}${r.all <= 2.5e6 ? '' : ', és a 2,5 M felett is'}</span></div></div>
        <p>${p.txt}</p>
        <h3 class="az-h3">Repülőjegyek</h3><div class="tbl-wrap"><table><tbody>${p.lh ? `${p.lh.legs.map(l => `<tr><td>${hu(l[0])}</td><td><b>${AIR[l[1]]} → ${AIR[l[2]]}</b><br><span class="sub">${l[3]}</span></td><td class="r"></td></tr>`).join('')}<tr><td></td><td>${link(FLM(p.lh.legs.map(l => [l[1], l[2], l[0]])), 'A két hosszú járat egy jegyben →')}</td><td class="r">${ft(p.lh.tot)}</td></tr>` : ''}${p.legs.map(l => `<tr><td>${hu(l[0])}</td><td>${link(FLO(l[1], l[2], l[0], !l[4], 'CHEAPEST'), `${AIR[l[1]]} → ${AIR[l[2]]} →`)}<br><span class="sub">${l[4] || 'közvetlen, külön jegy'}</span></td><td class="r">${ft(l[3])} / fő</td></tr>`).join('')}<tr><td></td><td><b>3 főre</b></td><td class="r"><b>${ft(r.fl)}</b></td></tr></tbody></table></div>
        <div class="controls az-c"><span class="ctl">Repjegy ${seg('safe', [[0, 'Mai ár'], [1, 'Óvatos, +30%']])}</span></div>
        <h3 class="az-h3">Szállások</h3>${r.stays.map((x, i) => `<div class="az-st"><div><b>${AZ.stopName[x.k]}</b> <span class="sub">${hu(x.ci)} – ${hu(x.co)} · ${x.n} éj</span><br>${link(BK(p.stays[i][3].s, x.ci, x.co), p.stays[i][3].n + ' →')} <span class="sub">${[p.stays[i][3].r, p.stays[i][3].x].filter(Boolean).join(' · ')}</span></div>
          <label class="az-sel"><select data-azt="${i}" aria-label="${AZ.stopName[x.k]} szállásszint"><option value="-1" ${x.t < 0 ? 'selected' : ''}>A terv szállása – ${ft(p.stays[i][3].p)}</option>${AZ.tiers[x.k].map((o, j) => `<option value="${j}" ${x.t === j ? 'selected' : ''}>${o[0]} – ${ft(o[1])}/éj</option>`).join('')}</select></label><b class="num">${ft(x.sum)}</b></div>`).join('')}
        <h3 class="az-h3">Helyszíni költségek</h3>${slider('azf', 'Étkezés naponta, családnak', 10000, 50000, 1000, S.food)}${slider('azt', 'Transzferek és programok', 50000, 400000, 10000, S.tr)}${slider('azr', 'Poggyász, felárak, tartalék', 0, 400000, 10000, S.res)}
        <table class="az-sum"><tbody><tr><td>Repülőjegy${S.safe ? ' (+30%)' : ''}</td><td class="r">${ft(r.flS)}</td></tr><tr><td>Szállás</td><td class="r">${ft(r.stay)}</td></tr><tr><td>Étkezés, ${r.N} nap</td><td class="r">${ft(r.food)}</td></tr><tr><td>Transzfer, program, tartalék</td><td class="r">${ft(S.tr + S.res)}</td></tr><tr><td><b>Összesen</b></td><td class="r"><b>${ft(r.all)}</b></td></tr></tbody></table>
        ${p.est ? '<p class="note">Ehhez a tervhez a kutatás nem adott maldív szállást: a 6 éjes Maldivine-ár alapján becsültük 8 éjre.</p>' : ''}
        ${S.food < 25000 ? '<p class="note">A napi 15 ezer Ft étkezésre a kutatás becslése, szerintünk szűk: az oldal többi része napi 40 ezer Ft-tal számol étkezésre, helyi közlekedésre és programokra együtt.</p>' : ''}
        ${p.id === 'e' ? '<div class="warn">Bécsbe érkeztek haza, onnan még el kell jutni Budapestre. Négy külön jegy: ha egy járat késik, a következő nem vár meg.</div>' : ''}
        ${/mle/.test(p.stays.map(s => s[0]).join()) ? '<p class="note">Február 8. körül kezdődik a ramadán. A lakott maldív szigeteken nappal kevesebb étterem lehet nyitva, ezt kérdezzétek meg a szállástól.</p>' : ''}
      </div>

      <details class="sec more"><summary>Konkrét szállások: Bangkok, Sri Lanka, Maldív</summary>${AZ.hotels.map(hotelList).join('')}<p class="note">A teljes ár 3 főre. Köztes megoldás a Maldív-szigeteken: 3 éj lakott szigeten, 3 éj resortban – így a Sri Lanka + Maldív út kb. 2,4–3,2 M Ft (Bécsből az alsó érték).</p></details>

      <details class="sec more"><summary>Melyik maldív szigetre?</summary><div class="az-isl"><div><b>Dhiffushi</b> – első választás. Nyugodt, szép víz, kb. 45 perc közös motorcsónakkal Maléból (kb. 20 USD/fő).</div><div><b>Thulusdhoo</b> – szörfös hangulat, szép partok; a fürdésre alkalmas szakaszt meg kell nézni.</div><div><b>Maafushi</b> – több hotel és program, de turistásabb.</div></div>
        <p class="note">Lakott szigeten 25–80 ezer Ft egy éj, kijelölt fürdőruhás strandokkal; privát resortban 130–490 ezer Ft. Oli már nem mentes a környezetvédelmi adó (Green Tax) alól, nézzétek meg, benne van-e az árban.</p></details>

      <details class="sec more"><summary>A kutatás eredeti repülőárai (hosszú átszállásokkal is)</summary><p class="note">Ezek a kutatás irányárai. Sok közülük 20–40 órás, két átszállásos utat takar, ezért a fenti tervekben már a rövid járatok valódi árával számolunk.</p>
        <h3 class="az-h3">Dátumra összeillesztett útvonalak, 3 főre</h3><div class="tbl-wrap"><table><tbody>${AZ.routes.map(x => `<tr><td>${x[0]}</td><td>${x[1]}</td><td class="r">${x[2].toLocaleString('hu-HU')} e Ft</td></tr>`).join('')}</tbody></table></div>
        <h3 class="az-h3">Mindhárom ország más sorrendben, 1 főre</h3><div class="tbl-wrap" data-nopp><table><tbody>${AZ.orders.map(x => `<tr><td>${x[0]}</td><td>${x[1]}</td><td class="r">${x[2] ? x[2] + ' e Ft' : '–'}</td></tr>`).join('')}</tbody></table></div>
        <h3 class="az-h3">Legolcsóbb egyirányú árak februárban, 1 főre</h3><div class="tbl-wrap" data-nopp><table><thead><tr><th></th><th class="r">Budapest</th><th class="r">Bécs</th></tr></thead><tbody>${AZ.monthly.map(x => `<tr><td>${x[0]}</td><td class="r">${x[1]} e Ft</td><td class="r">${x[2]} e Ft</td></tr>`).join('')}</tbody></table></div>
        <h3 class="az-h3">Ázsián belül, közvetlen járattal, 1 főre</h3><div class="tbl-wrap" data-nopp><table><tbody>${AZ.region.map(x => `<tr><td>${x[0]}</td><td class="r">${ft(x[1])}</td></tr>`).join('')}</tbody></table></div>
        <p class="note">A havi legolcsóbb árak különböző napokra szólnak, ezért nem adhatók össze egy útra. Colombóból vagy Bangkokból olcsóbb hazarepülni, mint Maléból.</p></details>

      <div class="sec tr-two"><div class="callout"><b>A kutatás javaslata</b><ul><li><b>Sri Lanka + Maldív</b> (7 + 6 éj): a legtöbb tényleges nyaralás, kevés rohanással. Inkább szebb szállásokra költsétek a különbséget.</li><li><b>Mindhárom ország</b> (3 + 4 + 5 éj): a legváltozatosabb.</li><li><b>Bangkok + Sri Lanka</b> (3 + 8 éj): a legjobb ár-érték.</li></ul></div>
        <div class="warn"><b>Amire figyeljetek</b><ul><li>Csak legfeljebb egy átszállásos, irányonként 18 óránál rövidebb járatokkal számolunk. A linkek is így szűrnek; a legolcsóbb 20–40 órás ajánlatok Olival nem jöhetnek szóba.</li><li>Bangkok és Malé között nincs közvetlen járat: egy átszállással kb. 10 óra.</li><li>A régión belüli jegy külön foglalás: ha egy járat késik, a következő nem vár meg.</li><li>Nem minden lakott szigeti strand jó kisgyereknek, a konkrét partot nézzétek meg.</li></ul></div></div>
      <p class="note">Kutatás: 2026. december 17. Hosszú repülőjegyek: valódi Booking-ár 3 főre, 2026. dec. 19. Régión belül: a kutatás ára 1 főre, háromszor számolva. Szállás: Booking.com, konkrét dátumokra és 3 főre. A választások csak ezen az eszközön maradnak meg. Másik változat ugyanerre a három országra: <a href="#/harmas">Bangkok + Sri Lanka + Maldív Bécsből</a>.</p>`;

    const redo = () => { save(); const y = window.scrollY; render(main); window.scrollTo(0, y); };
    main.querySelectorAll('[data-az1]').forEach(x => { x.onclick = () => { S[x.dataset.az1] = +x.dataset.v; redo(); }; });
    main.querySelectorAll('[data-azp]').forEach(x => { x.onclick = () => { S.p = x.dataset.azp; redo(); main.querySelector('#azd').scrollIntoView({ behavior: 'smooth', block: 'start' }); }; });
    main.querySelectorAll('[data-azt]').forEach(x => { x.onchange = () => { (S.t[p.id] = S.t[p.id] || {})[x.dataset.azt] = +x.value; redo(); }; });
    [['azf', 'food'], ['azt', 'tr'], ['azr', 'res']].forEach(([id, k]) => { const e = main.querySelector('#' + id); e.oninput = () => { main.querySelector('#' + id + 'v').textContent = ft(+e.value); }; e.onchange = () => { S[k] = +e.value; redo(); }; });
  }
  return { render, calc };
})();
