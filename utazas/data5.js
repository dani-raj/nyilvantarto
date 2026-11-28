// Hatókör-szűrés (2026-11-28, a család döntése alapján):
//  • A Maldív-szigetek csak Sri Lankával együtt jön szóba – az önálló Maldív és az Abu-Dzabis opciók kikerülnek.
//  • A Karib-térségben csak jó snorkellel, elfogadható infrastruktúrával és biztonsággal: Antigua (gyengébb snorkel) és Jamaica (biztonság) kikerül.
(() => {
  const OUT_DESTS = ['abudzabi', 'antigua', 'jamaica'];
  const out = s => /Abu-Dzabi|Antigua|Jamaica/.test(s) || /^Maldív(-szigetek|, helyi sziget|, közeli sziget| helyi sziget.*)?$/.test(String(s).trim());
  const prune = (arr, keep) => { for (let i = arr.length - 1; i >= 0; i--) if (!keep(arr[i])) arr.splice(i, 1); };

  prune(DESTS, d => !OUT_DESTS.includes(d.id));
  [DB, PRICE_SINGLE, PRICE_COMBO].forEach(arr => prune(arr, r => !out(r.name)));
  prune(ITINS, i => !['as-b', 'cb-b'].includes(i.id));
  prune(ADVISOR, r => !out(r[0]));
  prune(BUDGET_TIERS, r => !out(r.name));
  BUDGET_PICKS.forEach(p => { if (/Maldív/.test(p[2]) && !/Sri Lanka/.test(p[2])) p[2] = p[0] < 2 ? 'Mexikó' : 'Dominika (Bayahibe)'; });
  BUDGET_BANDS.forEach(b => prune(b.items, it => !/Abu-Dzabi|Antigua|Jamaica/.test(it) && !/^Maldív/.test(it)));
  prune(SPEND_GAIN, s => !out(s));
  RANKINGS.forEach(r => { r[1] = [...new Set(r[1].map(n => /^Maldív/.test(n) ? 'Sri Lanka + Maldív' : n).filter(n => !out(n)))]; });
  prune(SPLITS_2W, r => !out(r[0]));
  prune(COMFORT, r => !/Abu-Dzabi/.test(r.via));
  prune(CHECKLIST, c => !/Etihad|Jamaica/.test(c));
  ORIGIN_STRATEGY.forEach(r => { r[2] = r[2].replace('Abu-Dzabi stopover', 'Doha / Dubai átszállás'); r[0] = r[0].replace(', Antigua', ''); });
  [LON_VS_VIE, LON_PERIODS].forEach(arr => prune(arr, r => !['antigua', 'jamaica'].includes(r.dest)));
  prune(ISLAND_ORIGINS, r => !['antigua', 'jamaica'].includes(r[1]));
  prune(CARIB_SCORES, r => !['antigua', 'jamaica'].includes(r[1]));
  prune(CARIB_RANK, r => !out(r.name));
  prune(CARIB_COMBOS, r => !/Antigua|Jamaica/.test(r[0]));
  prune(CARIB_LIST, n => !out(n));
  prune(REGIONAL, r => !['ANU', 'MBJ'].includes(r.b));
  delete MAP_NODES.ANU; delete MAP_NODES.MBJ;
  REGION_INSIGHTS.forEach(x => { x.t = x.t.replace(' vagy Antigua', ''); x.d = x.d.replace(', Antigua 65 perc / 217 e Ft', ''); });
  prune(WEATHER, w => !/Antigua|Jamaica/.test(w[0]));
  prune(SCORES, r => !['antigua', 'jamaica'].includes(r[1]));
  for (let i = 0; i < BEST_BY_BUDGET.length; i++) BEST_BY_BUDGET[i][1] = BEST_BY_BUDGET[i][1].split(', ').filter(x => !/Abu-Dzabi|Antigua|^Maldív$/.test(x)).join(', ');
  for (let i = 0; i < KEY_INSIGHTS.length; i++) KEY_INSIGHTS[i] = KEY_INSIGHTS[i].replace('az Abu-Dzabi + Maldív és a Sri Lanka + Maldív lényegesen kedvezőbb', 'a Sri Lanka + Maldív lényegesen kedvezőbb');

  // A Maldív-tab: csak Sri Lankával együtt
  const m = DESTS.find(d => d.id === 'maldiv');
  if (m) {
    m.tagline = 'Türkiz lagúna és snorkel a partról – nálunk csak Sri Lanka után, a két hét második felében.';
    m.plan = 'Csak Sri Lankával együtt: 7 éj Sri Lanka (belső terület + déli part), utána 6 éj egy maldív helyi szigeten. Nyitott jeggyel (oda Colombo, haza Malé) + Colombo → Malé regionális járat.';
    m.price = null; m.budget = null;
  }
  if (typeof BEST !== 'undefined' && BEST.maldiv) Object.assign(BEST.maldiv, {
    price: '1,66 M Ft', priceNote: 'Sri Lanka + Maldív, közép szállás, Bécsből',
    combo: '<b>Csak Sri Lankával együtt:</b> nyitott jegy Bécsből (oda Colombo, haza Malé) ' + a('797 e Ft', FLM([['VIE', 'CMB', '2027-02-09'], ['MLE', 'VIE', '2027-02-23']])) + ' + Colombo → Malé ' + a('171 e Ft, közvetlen', FLO('CMB', 'MLE', '2027-02-16')) + ' → kb. <b>1,66 M Ft</b> közép szállással (Emirates multi-city: 1,14 M Ft a jegy).',
    flight: 'A hazaút Maléból indul: a nyitott jegyben benne van (Qatar, Dohán át). Önálló Malé-retúr nem kell.',
  });
  if (typeof BEST !== 'undefined') {
    BEST.barbados.transfer = 'Londonban átszállás (reptérváltás ellenőrizni). Saint Luciáról Barbadosra 40 perc (Sunrise Airways, 180 e Ft).';
    BEST.barbados.combo = '<b>Saint Lucia + Barbados</b> – Saint Luciával kezdve: Saint Lucia → Barbados ' + a('40 perc, 180 e Ft', FLO('UVF', 'BGI', '2027-02-13')) + '. Vagy önmagában, déli parti apartmannal (1,47 M Ft).';
    BEST.turks.tip = 'Hasonló strandélményt Barbados vagy Curaçao jóval olcsóbban ad.';
    BEST.london.combo = 'London + Mexikó (dec.) · London + Saint Lucia + Barbados (1,224 M Ft multi-city).';
    delete BEST.abudzabi; delete BEST.antigua; delete BEST.jamaica;
    // Külső szállásövezetek (febr. 9–16., 8+ értékelés)
    BEST.newyork.stay = '<b>Manhattan helyett Jersey City vagy Long Island City</b> – feleannyi, 5–25 perc a látnivalókig: ' + a('Hyatt House Jersey City (8,3) – 68 e/éj, PATH mellett, WTC 1 megálló', BKs('us/hyatt-house-jersey-city')) + ' · ' + a('Vista LIC Hotel (8,2) – 50 e/éj', BKs('us/four-points-by-sheraton-long-island-city')) + ' · legolcsóbb: ' + a('Best Western Plus Meadowlands, Secaucus (8,6) – 42 e/éj', BKs('us/meadowlands-river-inn')) + ' (busszal, forgalomfüggő). Manhattanben: ' + a('Hampton Inn Times Square (8,6) – 92 e/éj', BKs('us/hampton-inn-times-square-central')) + '.';
    BEST.miami.stay = '<b>Fort Lauderdale</b> – saját strand, Brightline-vonattal 30–40 perc Miami: ' + a('Napoli Belmar Resort (9,1, medence) – 62 e/éj', BKs('us/napoli-belmar-resort')) + ' · ' + a('GroveO5, Coconut Grove (8,5) – 65 e/éj', BKs('us/groveo5-10-minutes-from-miami-beach')) + ' · reptérnél: ' + a('Best Western Plus Miami Airport North (8,2) – 84 e/éj', BKs('us/best-western-plus-miami-airport-north-amp-suites')) + '. A belváros (B) ~176 e/éj, Miami Beach ~185 e/éj.';
    BEST.newyork.tip = 'Jersey City + Miami külső övezet egy New York + Miami úton akár ~485 e Ft-tal olcsóbb szállást jelent, mint Manhattan + Brickell. Miamit nem kell beiktatni – New Yorkból közvetlenül mehettek a Karibra.';
    BEST.miami.tip = 'A külső övezetekben (Fort Lauderdale, Doral) autóbérléssel és parkolással is számoljatok – ez csökkenti a megtakarítást.';
  }
  DESTS.forEach(d => {
    prune(d.flights || [], f => !/Antigua|Jamaica/.test(f.label));
    d.highlights = (d.highlights || []).map(h => h.replace(', Antigua', ''));
    d.plan = (d.plan || '').replace('; kombinálható Saint Luciával vagy Antiguával', '; kombinálható Saint Luciával');
  });
  const s = DESTS.find(d => d.id === 'srilanka');
  if (s) s.plan = 'Sri Lanka + Maldív: 2–3 éj belső terület (elefántok, Sigiriya, tea), 4 éj déli part, majd 6 éj maldív helyi sziget. Önállóan is jó és nagyon olcsó.';
})();
