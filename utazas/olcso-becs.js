/* Bécsi indulású februári ajánlatok – 12. kutatás (2026. dec. 12., Skyscanner + Booking.com; legfeljebb 2 átszállás összesen).
   A mezők jelentése ugyanaz, mint az olcso.js CHEAP listájában; itt csak az szerepel, ami a budapesti ajánlattól eltér. */
const VIE_OFFERS = {
  hhq: { dep: '02-08', ret: '02-22', ci: '02-09', n: 13, nEst: 1, fl: 662, st: 227, stay: 'Hua Hin', full: 1.35, range: '1,2–1,5', flNote: 'Bangkokig', con: 'Bécsbe kell utazni a járathoz, és a bangkoki transzfer még hozzáadódik.' },
  cpt: { dep: '02-01', ret: '02-16', ci: '02-02', n: 14, fl: 677, st: 350, full: 1.75, range: '1,5–2,0', flNote: 'Turkish Airlines', hotel: ['Aloha Lodge', 'za/aloha-lodge', '9,4'] },
  cmb: { dep: '02-08', ret: '02-22', ci: '02-09', n: 13, fl: 718, st: 424, full: 1.65, range: '1,5–1,8', fullNote: 'szafarival', flNote: 'Air Arabia, irányonként 1 átszállás', hotel: ['Hotel Paradiso, Unawatuna', 'lk/paradiso-unawatuna', '9,2'], con: 'Bécsbe kell utazni a járathoz. Budapestről rövidebb úttal olcsóbb, de ott a legolcsóbb jegy több átszállásos.' },
  mco: { dep: '02-01', ret: '02-15', ci: '02-01', n: 14, nEst: 1, fl: 856, st: 372, full: 2.30, range: '2,0–2,6', fullNote: 'Florida általában' },
  sjd: { dep: '02-08', ret: '02-22', ci: '02-08', n: 14, fl: 739, st: 509, full: 1.90, range: '1,7–2,1', flNote: 'Condor, irányonként 1 átszállás', hotel: ['Santa Maria del Cabo', 'mx/santa-maria-y-suites', '8,0'],
    pro: 'Két teljes hét: február a hosszúszárnyú bálnák főszezonja, delfinek, oroszlánfókák, a Cabo Pulmo tengeri park, sivatag és kaktuszok.', con: 'Hűvösebb tenger, és a hullámzás miatt nem minden strand alkalmas fürdésre – Olival fontos a jó partszakasz.' },
  mia: { dep: '02-14', ret: '02-26', ci: '02-14', n: 12, nEst: 1, fl: 689, st: 577, full: 2.30, range: '2,0–2,6', fullNote: 'Florida általában', con: 'Ugyanezekre a napokra Budapestről olcsóbb a repjegy, ezért Bécs itt nem éri meg. A tenger februárban még nem igazán meleg.' },
  mba: { name: 'Kenya – Nairobi + Diani', ap: 'NBO', dep: '02-04', ret: '02-17', ci: '02-05', n: 12, fl: 677, st: 595, plus: '+ út a partra, szafari', full: 2.15, range: '1,9–2,4', fullNote: 'szafarival és parti transzferrel', flNote: 'Turkish Airlines, Nairobiig', hotel: ['Jacaranda Indian Ocean Beach Resort', 'ke/jacaranda-indian-ocean-beach-resort', '8,4'],
    pro: 'Nairobiba jóval olcsóbb a jegy, mint Mombasába, és az út rögtön szafarival kezdődhet, utána jöhet a tengerpart.', con: 'Malária: utazásorvos kell. A partra jutás és a szafari még nincs az árban.' },
  puj: { dep: '02-04', ret: '02-17', ci: '02-04', n: 13, nEst: 1, fl: 855, st: 546 },
  cun: { dep: '02-02', ret: '02-16', ci: '02-02', n: 14, nEst: 1, fl: 905, st: 497, full: 2.00, range: '1,8–2,2' },
  lax: { dep: '02-08', ret: '02-21', ci: '02-08', n: 13, nEst: 1, fl: 708, st: 733, full: 2.10, range: '1,8–2,4', fullNote: 'autóval', stay: 'Los Angeles', con: 'Nem strandidő: nappal 17–20 °C, esősebb időszak, 9 óra időeltolódás. Repjegyben Budapestről olcsóbb, Bécs itt nem éri meg.' },
  pty: { dep: '02-05', ret: '02-19', ci: '02-05', n: 14, nEst: 1, fl: 887, st: 565, stay: 'Playa Blanca, Panama' },
  znz: { dep: '02-02', ret: '02-16', ci: '02-03', n: 13, nEst: 1, fl: 913, st: 547, full: 2.30, range: '2,0–2,6', fullNote: 'Mikumi-szafarival' },
  mle: { dep: '02-08', ret: '02-22', ci: '02-09', n: 13, nEst: 1, fl: 742, st: 719 },
  hkt: { dep: '02-09', ret: '02-24', ci: '02-10', n: 14, nEst: 1, fl: 705, st: 763, con: 'Hua Hinnél jóval drágább a szállás, és Bécsbe kell utazni a járathoz.' },
  sjo: { name: 'Costa Rica – Tamarindo', ll: [10.3, -85.84], img: 'Tamarindo beach-Guanacaste-Costa Rica.jpg', dep: '02-03', ret: '02-18', ci: '02-03', n: 15, nEst: 1, fl: 948, st: 707, full: 2.20, range: '2,0–2,4', stay: 'Tamarindo, Costa Rica', flNote: 'a linkben San Joséig',
    pro: 'Két teljes hét a csendes-óceáni parton: lajhárok, majmok, esőerdő és trópusi strand.', con: 'A szállás itt jóval drágább, mint Manuel Antonióban. 7 óra időeltolódás.' },
  sez: { dep: '02-04', ret: '02-17', ci: '02-05', n: 12, nEst: 1, fl: 717, st: 973 },
  nas: { dep: '02-11', ret: '02-26', ci: '02-11', n: 15, nEst: 1, fl: 824, st: 1710, tot: 2530 },
};
// Csak Bécsből árazott helyek
const VIE_ONLY = [
  { id: 'cpt', only: 1, ll: [-33.95, 18.4], reg: 'af', name: 'Dél-Afrika – Fokváros', c: 'Dél-Afrika', img: 'Table_Mountain_DanieVDM.jpg', ap: 'CPT', sea: 'kb. 17 °C', warm: 0, dest: 'delafrika',
    pro: 'Nyár van: pingvinek a Boulders Beachen, Jóreménység foka, Table Mountain, Garden Route. Szinte nincs időeltolódás.', con: 'A tenger kifejezetten hideg, ezért ez felfedezős út, nem strandnyaralás.' },
  { id: 'sez', only: 1, ll: [-4.65, 55.47], reg: 'af', name: 'Seychelle-szigetek', c: 'Indiai-óceán', img: "Anse Source d'Argent 3-La Digue.jpg", ap: 'SEZ', warm: 1, stay: 'Mahé, Seychelles',
    pro: 'Gránitsziklás álomstrandok, meleg tenger, óriásteknősök.', con: 'A szállás drága, és február a csapadékosabb időszakhoz tartozik.' },
  { id: 'nas', only: 1, ll: [25.04, -77.4], reg: 'am', name: 'Bahama-szigetek', c: 'Atlanti-óceán', img: 'Tropic_of_Cancer,_Little_Exuma,_Bahamas.jpg', ap: 'NAS', sea: 'kb. 23–24 °C', warm: 0, dest: 'bahamak', stay: 'Nassau, Bahamas',
    pro: 'Sekély, türkizkék víz, két teljes hét.', con: 'Messze a legdrágább a listán, főleg a szállás miatt.' },
];
// Repjegy ugyanazokra a napokra, azonos átszállási korláttal (e Ft): [név, Budapest, Bécs, CHEAP azonosító a más napokon talált budapesti jegyhez]
const SAME_DAY = [
  ['Mexikó – Los Cabos', 1827, 739, 'sjd'], ['Sri Lanka', 1120, 718, 'cmb'], ['Fokváros', 1015, 677, null], ['Maldív-szigetek', 994, 742, 'mle'], ['Mexikó – Cancún', 1155, 905, 'cun'],
  ['Bangkok', 846, 662, 'hhq'], ['Phuket', 862, 705, 'hkt'], ['Zanzibár', 1062, 913, 'znz'], ['Nairobi', 756, 677, null], ['Los Angeles', 667, 706, 'lax'], ['Miami', 673, 689, 'mia'],
];
const VIE_COMBOS = [
  { name: 'Sri Lanka + Maldív', img: 'Sandbank._Eriyadu,_Maldives.jpg', when: 'febr. 8–22.', txt: '7 éj Sri Lanka, majd 6 éj Maldív-szigetek, Emirates-járatokkal.', full: '2,1–2,5', key: '|CMB.MLE',
    items: [['Összes repülőjegy – Emirates', 1124559, () => FLM([['VIE', 'CMB', '2027-02-08'], ['CMB', 'MLE', '2027-02-16'], ['MLE', 'VIE', '2027-02-22']])],
      ['The Horizon Hill Top Villa (8,9) – 7 éj', 232146, () => BK('lk/the-horizon-hill-top-villa', '2027-02-09', '2027-02-16')], ['Arena Beach Hotel, Maldív (8,5) – 6 éj', 401670, () => BK('mv/arena-beach', '2027-02-16', '2027-02-22')]] },
  { name: 'New York + Mexikó', img: 'Akumal Beach - Mexico (4303204764).jpg', when: 'febr. 8–22.', txt: '3 éj New York, majd 11 éj Akumal a teknősöknél.', full: '2,4–2,8', key: 'NYC|CUN',
    items: [['Összes repülőjegy', 1451700, () => FLM([['VIE', 'JFK', '2027-02-08'], ['JFK', 'CUN', '2027-02-11'], ['CUN', 'VIE', '2027-02-22']])],
      ['Vista LIC Hotel, New York (8,2) – 3 éj', 139910, () => BK('us/four-points-by-sheraton-long-island-city', '2027-02-08', '2027-02-11')], ['Camp Akumal (9,3) – 11 éj', 375014, () => BK('mx/campakumal', '2027-02-11', '2027-02-22')]] },
];
const VIE_COMBO_FL = [['New York + Miami', '1,27'], ['Miami + Mexikó*', '1,33'], ['Miami + Bahama-szigetek*', '1,35'], ['New York + Costa Rica*', '1,45'], ['Tanzánia + Zanzibár', '1,76']];
const FINAL_TOP = [['Sri Lanka + szafari', '1,5–1,8'], ['Sri Lanka + Maldív', '2,1–2,5'], ['Kenya + szafari + Diani', '1,9–2,4'], ['Mexikó – Los Cabos', '1,7–2,1'], ['Mexikó – Riviera Maya', '1,8–2,2'], ['Costa Rica', '2,0–2,4'], ['Zanzibár + Mikumi-szafari', '2,0–2,6'], ['Los Angeles', '1,8–2,4'], ['Thaiföld', '1,2–1,5'], ['New York + Mexikó', '2,4–2,8']];
