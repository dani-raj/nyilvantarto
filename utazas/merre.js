/* Miami után merre? Négy ország egymás mellett, a kiválasztott ugyanott részletesen. Adatok: merre-adat.js */
window.Merre = (() => {
  const { C, M, MIEJ, TART } = MERRE, esc = f => f.replace(/"/g, '&quot;');
  const jegy = x => x.je.reduce((n, j) => n + j[1], 0), ossz = x => jegy(x) + x.mi * MIEJ + x.k.reduce((a, b) => a + b, 0) * 1e3 + TART;
  let sel = 'samana';
  function render(main, id) {
    Utak.leave(); Utak.world();
    if (C.some(x => x.id === id)) sel = id;
    const H = Utak.help, ft = n => typeof n === 'string' ? n : H.ft(H.sh(n)), alap = ossz(C[0]);
    const kul = x => { const d = Math.round((ossz(x) - alap) / 1e4) * 1e4; return x === C[0] ? 'ehhez mérjük a többit' : `${H.ft(Math.round(H.sh(Math.abs(d)) / 1e3) * 1e3)}-tal ${d < 0 ? 'olcsóbb' : 'drágább'}`; };
    const draw = () => {
      const x = C.find(c => c.id === sel), shots = [];
      const pic = (p, w) => `<figure><button data-kep="${shots.push([[p[0].replace(/^u:/, ''), p[1], p[2]], '']) - 1}" aria-label="${p[1]}, kép nagyban"><img src="${esc(IMG(p[0], w))}" alt="" loading="lazy"></button><figcaption><b>${p[1]}</b>${p[2]}</figcaption></figure>`;
      const sor = [['Repülőjegyek', jegy(x)], [`Miami, ${x.mi} éj, mindennel`, x.mi * MIEJ], ...['Szállás', 'Étkezés', 'Közlekedés', 'Programok', 'Helyi tartalék'].map((n, i) => [`${n}${i ? '' : ', 9 éj'}`, x.k[i] * 1e3]), ['Poggyász, ülőhely, biztosítás', TART]];
      main.innerHTML = `<div class="ut ja mr" data-nopp data-uj><header class="ut-top"><h1>Miami után merre?</h1><p>Mind a négy három éjszaka Miamival kezdődik, utána kilenc éjszaka egy trópusi helyen. Válasszatok egyet, és lejjebb ott vannak a képek, a programok és az árak.</p></header>
      <div class="mr-k" role="group" aria-label="Melyik hely?">${C.map(c => `<button data-sel="${c.id}" class="${c.id === sel ? 'on' : ''}" aria-pressed="${c.id === sel}" style="--c:${c.c}"><span class="mr-i"><img src="${esc(IMG(c.img, 800))}" alt=""><span><b>${c.n}</b><small>${c.al}</small></span></span><span class="mr-b"><strong>${H.m(H.sh(ossz(c)))}</strong><em>${kul(c)}</em><span class="jo">${c.jo}</span><span class="de">${c.de}</span></span></button>`).join('')}</div>
      <p class="note">Teljes költség repülőjegyekkel, Miamival, szállással és helyi kiadásokkal, ${H.vx()}.</p>
      <h2 class="mr-h">Miben más a négy?</h2>
      <table class="mr-t"><thead><tr><td></td>${C.map(c => `<th scope="col">${c.n}</th>`).join('')}</tr></thead><tbody>${[['Repülés', 'Repülés Miamiból'], ['Fürdés', 'Fürdés Olival'], ['Állatok', 'Állatok'], ['Szállás', 'Szállások száma'], ['Út', 'Utazás a helyszínen'], ['Biztonság', 'Biztonság, amerikai besorolás']].map(([k, n]) => `<tr><th scope="row">${n}</th>${C.map(c => `<td data-k="${c.n}" class="${c.id === sel ? 'on' : ''}" style="--c:${c.c}">${c.t[k]}</td>`).join('')}</tr>`).join('')}</tbody></table>
      <article class="mr-r" id="${x.id}" style="--c:${x.c}"><header><h2>${x.n}</h2><p>${x.be}</p></header>
        <div class="mr-g">${x.im.map((p, i) => pic(p, i ? 800 : 1300)).join('')}</div>
        <div class="mr-2"><section><h3>Hogyan osszátok be?</h3><ul class="mr-n">${x.na.map(n => `<li><b>${n[0]}</b><em>${n[1]}</em><span>${n[2]}</span></li>`).join('')}</ul><h3>Tudni kell</h3><ul class="mr-l">${x.tk.map(t => `<li>${t}</li>`).join('')}</ul></section>
        <section><h3>Miből áll össze az ár?</h3><table class="mr-a"><tbody>${sor.map(s => `<tr><th scope="row">${s[0]}</th><td>${ft(s[1])}</td></tr>`).join('')}<tr class="o"><th scope="row">Összesen</th><td>${ft(ossz(x))}</td></tr></tbody></table></section></div>
        ${x.ar.length ? `<h3>Mennyibe kerül ott?</h3><table class="mr-a ket"><tbody>${x.ar.map(s => `<tr><th scope="row">${s[0]}</th><td>${ft(s[1])}</td></tr>`).join('')}</tbody></table>` : ''}
        <h3>Melyik géppel?</h3><table class="mr-j"><thead><tr><th scope="col">Út</th><th scope="col">Indul, helyi idő</th><th scope="col">Érkezik, helyi idő</th><th scope="col">Időtartam</th></tr></thead><tbody>${x.ja.map(j => `<tr><th scope="row">${j[0]}</th><td data-k="Indul, helyi idő">${j[1]}</td><td data-k="Érkezik, helyi idő">${j[2]}</td><td data-k="Időtartam">${j[3]}</td></tr>`).join('')}</tbody></table>
        <div class="jr-t">${x.je.map(j => `<a href="${j[2]()}" target="_blank" rel="noopener"><span>${j[0]}<small>megnyitás a Bookingon</small></span><b>${ft(j[1])}</b></a>`).join('')}</div>
        ${x.tovabb ? `<p class="mr-tv"><a class="ct-ks" href="${x.tovabb[0]}">${x.tovabb[1]}</a></p>` : ''}</article>
      <div class="ja-v"><button class="ct-ks" data-fel>Másik hely választása</button><button class="ct-ks" data-kuld>Link küldése erről a helyről</button></div>
      <h2 class="mr-h">Ezeket is megnéztük</h2><p class="mr-hp">Koppintsatok rá, ha érdekel a részlet.</p>
      <div class="mr-m">${M.map(m => `<details><summary><img src="${esc(IMG(m[1], 400))}" alt="" loading="lazy"><span><b>${m[0]}</b>${m[4]}</span></summary><div><p><b>Teljes út:</b> ${m[2] ? `kb. ${H.m(H.sh(m[2]))}` : ''}${m[2] ? `, ${H.vx()}. A kutatás sávja hármótokra ${m[3]} M Ft.` : `hármótokra ${m[3]} M Ft, bizonytalanabb becslés.`}</p><p><b>Mit lehet csinálni?</b> ${m[5]}</p><p><b>Beosztás:</b> ${m[6]}</p><p><b>Repülés Miamiból:</b> ${m[8]} ${ft(m[9])}</p><p><b>Biztonság:</b> ${m[10]}</p>${m[7].length ? `<table class="mr-a"><tbody>${m[7].map(s => `<tr><th scope="row">${s[0]}</th><td>${ft(s[1])}</td></tr>`).join('')}</tbody></table>` : ''}</div></details>`).join('')}</div>
      <p class="note">Repülőjegyek: Booking, 2027. jan. 2., két felnőttre és egy hároméves gyerekre, a legolcsóbb jegytípussal. Minden ár ugyanarra az időszakra szól, hogy össze lehessen vetni, ezért Costa Rica itt más árral szerepel, mint a járatos oldalon, ahol két nappal hosszabb. A szállás, étkezés, közlekedés és program középkategóriás becslés, márciusi árakból. A hét további helynél minden szám a 2026. dec. 31-i kutatásból való. A biztonsági besorolás az amerikai külügyminisztériumé, foglalás előtt nézzétek meg a frisset.</p>
      <details class="cr-f"><summary>Képek forrása</summary><p class="note">Unsplash: Victor Rosario, Tim Cook, Peregrine Photography, Loris Boulinguez, Yulia Z, Camilo Pinaud, Paweł Wielądek, Daniel Ingersoll, Aleksandar Popovski, Christina Victoria Craft és mások. A panamai majom és a bálnák fotója máshol készült. Wikimedia Commons (szerző és licenc a linken): ${[...C.flatMap(c => [c.img, ...c.im.map(i => i[0])]), ...M.map(m => m[1])].filter((f, i, a) => !f.startsWith('u:') && a.indexOf(f) === i).map(f => `<a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, '_'))}" target="_blank" rel="noopener">${f.replace(/\.\w+$/, '')}</a>`).join(', ')}.</p></details></div>`;
      const gor = e => scrollTo({ top: e.getBoundingClientRect().top + scrollY - 76, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      main.querySelectorAll('[data-sel]').forEach(b => b.onclick = () => { const y = scrollY; sel = b.dataset.sel; history.replaceState(null, '', '#/merre/' + sel); draw(); scrollTo({ top: y, behavior: 'instant' }); main.querySelector(`[data-sel="${sel}"]`).focus({ preventScroll: true }); gor(main.querySelector('.mr-r')); });
      main.querySelectorAll('[data-kep]').forEach(b => b.onclick = () => Melyik.big(shots, +b.dataset.kep));
      main.querySelector('[data-fel]').onclick = () => gor(main.querySelector('.mr-k'));
      main.querySelector('[data-kuld]').onclick = () => H.send(`${location.origin}${location.pathname}#/merre/${sel}`, 'Miami után merre?');
    };
    draw();
  }
  return { render, ossz, C };
})();
