/* Fotók: Unsplash (ingyenes licenc, onnan betöltve). Ahol a felirat helyet nevez meg, ott a fotó helyszíne egyezik vagy a felirat általános. */
(() => {
  const F = {
    lajhar: ['1742909622626-33047bd667ec', 'Filiz Elaerts'], lajhar2: ['1743252492792-ceb9ed4e497a', 'Aleksandar Popovski'], arenal: ['1705351978871-2b3316c25e6d', 'Daniel Ingersoll'],
    hid: ['1592593210599-492c25d93ef9', 'Christina Victoria Craft'], manuel: ['1778171452031-d376d736fae5', 'Katie Mont'], manuel2: ['1580676875879-f20086f1e729', 'Etienne Delorieux'], vizeses: ['1628212094540-e65926c9d70b', ''],
    miami: ['1620871105752-b535cedf4e72', 'Luigi Comba'], miami2: ['1647188234388-62f4b82ca08c', 'Clark Van Der Beken'],
    elefant: ['1674556275189-e78fd6223e6d', 'Sachindra Chalaka'], csorda: ['1619183318129-cd95bc882275', 'Udara Karunarathna'], kolyok: ['1730432997123-76a755eb8941', ''],
    dalawella: ['1748431031621-d5a752fd376c', ''], unawatuna: ['1665765415963-28b2fa36df8a', ''], galle: ['1783125385922-71933038f814', 'Thilina Alagiyawanna'], galle2: ['1767710048839-4bead77ab4a5', 'Suhas Dissanayake'],
    lagun: ['1778731252174-e7ef9e558cd6', 'Hamdhulla Shakeeb'], homokpad: ['1762961881563-66852e1e4527', 'Hoodh Ahmed'], teknos: ['1666845992003-adaa79a59bf8', 'Rayyu Maldives'],
    watarun: ['1736128023093-9a2d76b20cf2', 'Vasant Jain'], watarun2: ['1762950297550-1d8d7cce12ae', 'Haley Hong'], bangkok: ['1531169628939-e84f860fa5d6', 'Braden Jarvis'],
    phuquoc: ['1693282814784-649be45a459b', 'Vivu Vietnam'], phuquoc2: ['1732243395944-cb3ff9311091', 'Vivu Vietnam'], hoian: ['1652731011413-93d4c5aa5c7c', 'Mario La Pergola'], hoian2: ['1563354860-799d15199ac3', 'Thanh Soledas'],
  };
  const k = n => 'u:' + F[n][0], T = H3T, P = H3P;
  UT.photographers = [...new Set(Object.values(F).map(f => f[1]).filter(Boolean))];
  // a „pillanatok” képei (a tömbök közösek az utak között, ezért helyben cserélünk)
  [[T.slm, ['csorda', 'dalawella', 'teknos', 'homokpad']], [T.bsl, ['watarun', 'kolyok', 'galle', 'unawatuna']], [T.mcr, ['lajhar2', 'arenal', 'hid', 'manuel', 'miami']], [T.vn, ['watarun', 'phuquoc2', 'hoian']]]
    .forEach(([t, l]) => l.forEach((n, i) => { t.moments[i][0] = k(n); }));
  Object.entries({ cr: 'lajhar', mcr: 'miami2', sl: 'elefant', slm: 'lagun', bsl: 'watarun', tri: 'teknos', vn: 'phuquoc' }).forEach(([t, n]) => { T[t].hero = k(n); });
  Object.entries({ cr: 'lajhar', sl: 'elefant', mv: 'lagun', bk: 'watarun2', vn: 'phuquoc' }).forEach(([d, n]) => { UT.dests.find(x => x.id === d).img = k(n); });
  // helyek galériái: elöl az új képek, mögöttük a korábbiakból a hasznosak
  const g = (n, add, keep) => { P[n].imgs = [...add.map(k), ...P[n].imgs.slice(...keep)]; };
  g('Udawalawe', ['elefant'], [0, 3]); g('Unawatuna', ['unawatuna', 'dalawella', 'galle', 'galle2'], [9]);
  g('Bangkok', ['watarun', 'bangkok'], [1]); g('Miami Beach', ['miami', 'miami2'], [1]);
  g('La Fortuna', ['arenal', 'lajhar2', 'vizeses', 'hid'], [9]); g('Manuel Antonio', ['manuel', 'manuel2'], [1]);
  g('Phu Quoc', ['phuquoc', 'phuquoc2'], [9]); g('Hoi An', ['hoian', 'hoian2'], [9]);
})();
