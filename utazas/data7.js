// 9. kutatás (2026-11-30): Kelet-Afrika – Kenya, Tanzánia, Zanzibár, szafarival
// Konkrét februári (febr. 9–23., Bécsből) ajánlatok + januári becsült sávok. Teljes család (3 fő). USD ≈ 340 Ft.
const EA_NAMES = { DIA1: 'Mombasa / Diani (érkezés)', SAFK: 'Tsavo-szafari', SAFT: 'Tarangire–Ngorongoro szafari', SAFA: 'Amboseli-szafari', ARU: 'Arusha', NBOc: 'Nairobi' };
const EA_OFFERS = (() => {
  const F = ['2027-02-09', '2027-02-23'];
  const st = (name, rating, price, url, place) => ({ name, rating, price, url, place });
  return {
    '|MBA': { feb9: { dates: F, start: '2027-02-10',
      stops: [['DIA1', 1, st('Hibiscus Home Apartments (első éjszaka)', 8.7, 39868, BK('ke/hibiscus-home-apartments', '2027-02-10', '2027-02-11'), 'Diani Beach')], ['SAFK', 2, null], ['MBA', 10, st('Casa Marabella (medencés)', 9.0, 276405, BK('ke/casa-marabella-diani-beach1', '2027-02-13', '2027-02-23'), 'Diani Beach')]],
      flights: [['Bécs → Mombasa retúr', 'Ethiopian Airlines', 1043904, FL('VIE', 'MBA', ...F)]],
      safari: [['Háromnapos privát Tsavo East + West szafari (Keshi Tours)', '3 nap / 2 éj, lodge, parkbelépők és étkezések benne · 622 USD/felnőtt, 4 év alatt ingyenes · Dianiból indul', 423000, 423000, 'https://ebifo.com/tour/3-day-tsavo-east-tsavo-west-safari-from-diani-mombasa']],
      alts: ['Diani olcsóbban: <a href="' + BK('ke/pendo-villas-diani-beach', '2027-02-13', '2027-02-23') + '" target="_blank" rel="noopener">Pendo Villas (8,0) – 132 521 Ft / 10 éj</a>; drágábban: <a href="' + BK('ke/prideinn-diani-diani-beach5', '2027-02-13', '2027-02-23') + '" target="_blank" rel="noopener">PrideInn Hotel Diani (8,1) – 523 323 Ft</a>. Diani 20 szállás mediánja: 38 513 Ft/éj.',
        'Watamu (még jobb snorkel, tengeri nemzeti park): <a href="' + BK('ke/dolce-vita-watamu-apartments', '2027-02-13', '2027-02-23') + '" target="_blank" rel="noopener">Dolce Vita Watamu (9,1) – 444 845 Ft / 10 éj</a>.',
        'Budapestről indulva ugyanez kb. 1,90 M Ft. Alternatív szafari: Amboseli + Tsavo, Nairobi → Diani (Ravina Tours) – 600–900 e Ft.'] },
      jan: '2,1–2,5' },
    '|ZNZ': { feb9: { dates: F, start: '2027-02-10',
      stops: [['ZNZ', 13, st('Ocean Breeze Boutique Hotel (medencés)', null, 398371, BK('tz/ocean-breeze-airbnb', '2027-02-10', '2027-02-23'), 'Zanzibár')]],
      flights: [['Bécs → Zanzibár retúr', '', 1015052, FL('VIE', 'ZNZ', ...F)]], safari: [],
      alts: ['Közvetlen vízparti: <a href="' + BK('tz/mnarani-beach-cottages', '2027-02-10', '2027-02-23') + '" target="_blank" rel="noopener">Mnarani Beach Cottages – 881 272 Ft / 13 éj</a>. Nungwi mediánja 52 529 Ft/éj, Kendwa 83 164 Ft/éj.', 'Februárban a 22-i indulás (febr. 22. – márc. 8.) is jó: Bécsből 995 e Ft.'] },
      jan: '1,8–2,0' },
    '|ZNZS': { feb9: { dates: F, start: '2027-02-10',
      stops: [['ZNZ', 13, st('Ocean Breeze Boutique Hotel (medencés)', null, 398371, BK('tz/ocean-breeze-airbnb', '2027-02-10', '2027-02-23'), 'Zanzibár')]],
      flights: [['Bécs → Zanzibár retúr', '', 1015052, FL('VIE', 'ZNZ', ...F)]],
      safari: [['Egynapos privát repülős Mikumi-szafari Zanzibárról', 'közzétett privát árból számolva, 2 felnőtt + 1 hároméves; két nap egy ottalvással inkább 700 e – 1 M Ft', 544000, 544000, 'https://www.mikumizanzibardaytrip.com/']],
      alts: ['A szafarit menet közben, a szigeti pihenés közepén is beiktathatjátok – nem kell előre többállomásos utat szervezni.'] },
      jan: '2,3–3,0' },
    '|JRO': { feb9: { dates: F, start: '2027-02-10',
      stops: [['ARU', 1, st('Arusha Farm House (érkezés)', null, 43965, BK('tz/arusha-farm-house-arusha', '2027-02-10', '2027-02-11'), 'Arusha')], ['SAFT', 2, null], ['ARU', 10, st('The Researchers Rest, Arusha (9,6)', 9.6, 297716, BK('tz/the-researchers-rest', '2027-02-13', '2027-02-23'), 'Arusha')]],
      flights: [['Bécs → Kilimandzsáró retúr', '', 1023960, FL('VIE', 'JRO', ...F)]],
      safari: [['3 napos privát Tarangire–Ngorongoro szafari', 'tervezési ársáv; az Arctyra Safaris 3 éves kortól féláras gyerekjegyet hirdet', 750000, 1100000, 'https://arctyrasafaris.com/safaris/3-day-tarangire-ngorongoro/']],
      alts: ['Alternatíva: Bécs → Dar es Salaam retúr <a href="' + FL('VIE', 'DAR', ...F) + '" target="_blank" rel="noopener">887 214 Ft</a> + <a href="' + BK('tz/mediterraneo', '2027-02-13', '2027-02-23') + '" target="_blank" rel="noopener">Mediterraneo Boutique Hotel, vízparti – 558 617 Ft / 10 éj</a>, onnan Mikumi.', 'Ha a strand és a snorkel is fontos, Zanzibárt nem hagynám ki.'] },
      jan: '2,3–2,8' },
    '|JRO.ZNZ': { feb9: { dates: F, start: '2027-02-10',
      stops: [['ARU', 1, st('Arusha Farm House (érkezés)', null, 43965, BK('tz/arusha-farm-house-arusha', '2027-02-10', '2027-02-11'), 'Arusha')], ['SAFT', 2, null], ['ARU', 1, st('Plusz éjszaka Arushában (becslés)', null, 35000, BKS('Arusha', '', '2027-02-13', '2027-02-14').replace('%2C%20&', '&'), 'Arusha')], ['ZNZ', 9, st('Opera Hotel, Nungwi (8,9)', 8.9, 486119, BK('tz/opera', '2027-02-14', '2027-02-23'), 'Nungwi')]],
      flights: [['Bécs → Kilimandzsáró → Zanzibár → Bécs (febr. 9 / 14 / 23.)', 'multi-city', 1436061, FLM([['VIE', 'JRO', '2027-02-09'], ['JRO', 'ZNZ', '2027-02-14'], ['ZNZ', 'VIE', '2027-02-23']])]],
      safari: [['3 napos privát Tarangire–Ngorongoro szafari', 'tervezési ársáv; 3 éves kortól féláras gyerekjegy (Arctyra Safaris)', 750000, 1100000, 'https://arctyrasafaris.com/safaris/3-day-tarangire-ngorongoro/']],
      alts: ['Az állatvilág szempontjából a legerősebb kéthetes konstrukció. Februárban a déli Serengetiben / Ndutuban gnúellési szezon – ehhez 4–5 napos szafari kell.', 'Regionális alternatíva: Arusha → Zanzibár közvetlen 162 947 Ft (1 ó 15 p), Kilimandzsáró → Zanzibár 177 752 Ft.'] },
      jan: '3,4–3,8' },
    '|NBO.ZNZ': { feb9: { dates: F, start: '2027-02-10',
      stops: [['NBOc', 1, st('MAA Hotel Nairobi (érkezés)', null, 25899, BK('ke/maa-amp-suites', '2027-02-10', '2027-02-11'), 'Nairobi')], ['SAFA', 2, null], ['NBOc', 1, st('Plusz éjszaka Nairobiban (becslés)', null, 30000, BKS('Nairobi', '', '2027-02-13', '2027-02-14').replace('%2C%20&', '&'), 'Nairobi')], ['ZNZ', 9, st('Opera Hotel, Nungwi (8,9)', 8.9, 486119, BK('tz/opera', '2027-02-14', '2027-02-23'), 'Nungwi')]],
      flights: [['Bécs → Nairobi → Zanzibár → Bécs (febr. 9 / 14 / 23.)', 'multi-city', 1266163, FLM([['VIE', 'NBO', '2027-02-09'], ['NBO', 'ZNZ', '2027-02-14'], ['ZNZ', 'VIE', '2027-02-23']])]],
      safari: [['3 napos privát Amboseli-szafari', 'tervezési keret (Imara Africa Safaris)', 650000, 950000, 'https://imaraafricasafaris.com/safaris/3-days-safari-amboseli-national-park']],
      alts: ['Két ország: Kenya és Tanzánia (Zanzibár) között külön határátlépés és belépési feltételek – Kenyából érkezve sárgaláz-oltási igazolás kellhet.'] },
      jan: '3,2–3,6' },
    '|NBO.JRO.ZNZ': { feb9: { dates: F, start: '2027-02-10',
      stops: [['NBOc', 3, null], ['ARU', 3, null], ['ZNZ', 7, st('Smiles Beach Hotel, Zanzibár (medencés, vízparti)', null, 437046, BK('tz/smiles-beach', '2027-02-16', '2027-02-23'), 'Zanzibár')]],
      flights: [['Bécs → Nairobi → Kilimandzsáró → Zanzibár → Bécs (febr. 9 / 13 / 16 / 23.)', 'multi-city', 1409984, FLM([['VIE', 'NBO', '2027-02-09'], ['NBO', 'JRO', '2027-02-13'], ['JRO', 'ZNZ', '2027-02-16'], ['ZNZ', 'VIE', '2027-02-23']])]],
      safari: [['Két rövid szafari + szállások Kenyában és Tanzániában', 'becslés a 3–3,6 M Ft-os végösszegből', 1152970, 1752970, null]],
      alts: ['Budapestről, Budapestre ugyanez a jegy 1 580 234 Ft.', 'Rendkívül változatos, de kisgyerekkel inkább 17–18 napra nyújtanám – két országban szafarizni két hét alatt túl sok logisztika.'] },
      jan: '3,5–4,2' },
  };
})();

// Kelet-afrikai strandok összevetése (snorkel, gyerekbarát strand, ár-érték, szafari kombinálhatósága)
const EA_BEACH_SCORES = [['Diani Beach', 4, 5, 5, 5], ['Watamu', 5, 4, 4, 4], ['Nungwi', 4, 5, 4, 3], ['Kendwa', 4, 5, 3, 3], ['Tanzánia szárazföld', 2, 3, 4, 5]];

// Célpont-oldalak „Így érdemes menni” frissítése
if (typeof BEST !== 'undefined') {
  Object.assign(BEST.kenya, {
    price: '1,78 M Ft', priceNote: 'Tsavo-szafari + Diani, febr. 9–23., Bécsből, szafarival együtt',
    when: '<b>Február</b> – szafarira és strandra is kiváló; január is nagyon jó (2,1–2,5 M Ft).',
    flight: '<a href="' + FL('VIE', 'MBA', '2027-02-09', '2027-02-23') + '" target="_blank" rel="noopener">Bécs → Mombasa, Ethiopian, 1 043 904 Ft</a> – Dianihez ez a legközelebbi. Nairobiba Bécsből 656 e Ft.',
    transfer: 'Mombasáról Dianibe autóval; a Tsavo-szafari Dianiból indul, a végén visszahoznak a partra – nincs plusz belföldi repülés.',
    stay: 'Diani: <a href="' + BK('ke/casa-marabella-diani-beach1', '2027-02-13', '2027-02-23') + '" target="_blank" rel="noopener">Casa Marabella (9,0, medence) – 276 405 Ft / 10 éj</a> · Watamu: <a href="' + BK('ke/dolce-vita-watamu-apartments', '2027-02-13', '2027-02-23') + '" target="_blank" rel="noopener">Dolce Vita (9,1) – 444 845 Ft</a>.',
    combo: '<b>Tsavo-szafari + Diani</b>: repjegy 1,04 M + 3 napos privát szafari 423 e (4 év alatt ingyenes) + szállás → <b>1,78 M Ft</b>. A legjobb ár-értékű szafaris nyaralás.',
    tip: 'Malária: indulás előtt 4–6 héttel utazásorvos, a gyerek maláriamegelőzéséről külön. Privát szafari – rövidebb állatlesek, saját tempó.',
  });
  Object.assign(BEST.zanzibar, {
    price: '1,41 M Ft', priceNote: 'febr. 9–23., Bécsből, szafari nélkül (egynapos Mikumi-szafarival 1,96 M)',
    combo: '<b>Zanzibár + Mikumi</b> (1,96 M Ft) vagy <b>Tanzánia + Zanzibár</b> (2,75–3,10 M Ft) – a klasszikus álomút.',
  });
  Object.assign(BEST.tanzania, {
    price: '2,75–3,10 M Ft', priceNote: 'Tarangire–Ngorongoro + Zanzibár, febr. 9–23., Bécsből, szafarival',
    when: '<b>Február</b> – a déli Serengetiben és Ndutuban gnúellési szezon (ehhez 4–5 napos szafari).',
    flight: '<a href="' + FLM([['VIE', 'JRO', '2027-02-09'], ['JRO', 'ZNZ', '2027-02-14'], ['ZNZ', 'VIE', '2027-02-23']]) + '" target="_blank" rel="noopener">Bécs → Kilimandzsáró → Zanzibár → Bécs, 1 436 061 Ft</a> – nem kell visszarepülni Kilimandzsáróra.',
  });
}
