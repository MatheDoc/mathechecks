/* Oberfläche der Probeklausur: Auswahl links, Klausur rechts. Rechnen: zusammenstellen.js, Inhalte: daten.js (aus bauen.py). */
(function () {
  'use strict';
  const D = window.PROBEKLAUSUR, $ = id => document.getElementById(id);
  const alle = D.lernbereiche.flatMap(lb => lb.checks), check = new Map(alle.map(c => [c.id, c]));
  const ZEITEN = [45, 90, 135, 180], MITTEL = [['ohne', 'ohne'], ['beides', 'Teil A ohne, Teil B mit'], ['mit', 'mit']];

  // Anfang: ein ganzer Lernbereich, nichts angeheftet
  const z = { gewaehlt: new Set(D.lernbereiche.find(l => l.slug === 'quadratische-funktionen').checks.map(c => c.id)), pflicht: new Set(), minuten: 90, hilfsmittel: 'beides', mischung: 1 };
  D.lernbereiche.sort((a, b) => b.checks.some(c => z.gewaehlt.has(c.id)) - a.checks.some(c => z.gewaehlt.has(c.id)));   // Gewähltes zuerst
  let klausur = null, loesungen = false;

  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const namen = ids => [...ids].map(id => esc(check.get(id).kurz)).join(', ');
  const gibtEs = id => D.aufgaben.some(a => (z.hilfsmittel === 'beides' || a.teil === (z.hilfsmittel === 'ohne' ? 'A' : 'B')) && a.teilaufgaben.some(t => t.checks.includes(id)));

  function zeichneAngaben() {
    const zeiten = ZEITEN.includes(z.minuten) ? ZEITEN : [...ZEITEN, z.minuten].sort((a, b) => a - b);
    $('zeit').innerHTML = zeiten.map(m => `<button type="button" data-zeit="${m}" aria-pressed="${m === z.minuten}">${m} min</button>`).join('');
    $('hilfsmittel').innerHTML = MITTEL.map(([w, t]) => `<button type="button" data-mittel="${w}" aria-pressed="${w === z.hilfsmittel}">${t}</button>`).join('');
    $('stoff').innerHTML = D.lernbereiche.map(lb => {
      const an = lb.checks.filter(c => z.gewaehlt.has(c.id)).length, pf = lb.checks.filter(c => z.pflicht.has(c.id)).length;
      return `<div class="lb"><div class="lb__kopf"><h3>${esc(lb.titel)}</h3>
        <button class="text-knopf" type="button" data-alle="${lb.slug}">${an === lb.checks.length ? 'Alle abwählen' : 'Alle wählen'}</button>
        ${an ? `<button class="text-knopf" type="button" data-allepflicht="${lb.slug}">${pf === an ? 'Pflicht aufheben' : 'Alle Pflicht'}</button>` : ''}</div>
        ${lb.checks.map(c => {
          const da = z.gewaehlt.has(c.id), geht = gibtEs(c.id);
          return `<div class="check${da ? '' : ' check--aus'}"><label title="Ich kann ${esc(c.kann).replace(/"/g, '&quot;')}"><input type="checkbox" data-check="${c.id}"${da ? ' checked' : ''}><span>${esc(c.kurz)}</span></label>
          ${!geht ? `<span class="check__grund">nur ${z.hilfsmittel === 'ohne' ? 'mit' : 'ohne'} Hilfsmittel</span>`
            : da ? `<button class="pin" type="button" data-pin="${c.id}" aria-pressed="${z.pflicht.has(c.id)}" aria-label="Pflicht: ${esc(c.kurz)}">Pflicht</button>` : ''}</div>`;
        }).join('')}</div>`;
    }).join('');
  }

  function zeichneKlausur() {
    const pflicht = new Set([...z.pflicht].filter(gibtEs));
    const min = Klausur.mindestens({ aufgaben: D.aufgaben, pflicht, hilfsmittel: z.hilfsmittel });
    const zuViel = min.minuten > z.minuten;
    klausur = Klausur.erstelle({ aufgaben: D.aufgaben, gewaehlt: z.gewaehlt, pflicht, minuten: z.minuten, hilfsmittel: z.hilfsmittel, mischung: z.mischung });

    $('pflichtzeit').innerHTML = !pflicht.size ? '' : `<div class="pz"><p>${pflicht.size === 1 ? 'Dein Pflichtcheck braucht' : `Deine ${pflicht.size} Pflichtchecks brauchen`} mindestens <b>${min.minuten} von ${z.minuten} Minuten</b>.</p>
      <div class="balken${zuViel ? ' balken--voll' : ''}"><span style="width:${Math.min(100, 100 * min.minuten / z.minuten)}%"></span></div>
      ${zuViel ? `<p class="pz__warn">Das passt nicht in ${z.minuten} Minuten.</p><p>Nimm dir mehr Zeit oder mach bei einzelnen Checks „Pflicht“ wieder aus.</p>
      <div class="pz__auswege"><button class="knopf" type="button" data-zeit="${klausur.minuten}">Auf ${klausur.minuten} Minuten verlängern</button></div>` : ''}</div>`;

    const leer = !klausur.aufgaben.length;
    $('pkFussText').innerHTML = leer ? 'Noch kein Check gewählt' : `<b>${klausur.minuten} min</b>, ${klausur.punkte} Punkte${zuViel ? '<br>Pflicht passt nicht in die Zeit' : ''}`;
    document.querySelectorAll('[data-tut="ansehen"]').forEach(b => { b.disabled = leer; });
    if (leer) { $('aufbau').innerHTML = `<p>${z.gewaehlt.size ? 'Zu dieser Auswahl gibt es mit diesen Hilfsmitteln keine Aufgabe.' : 'Wähl mindestens einen Check.'}</p>`; return; }

    let nr = 0;
    const teil = (t, name) => {
      const liste = klausur.aufgaben.filter(a => a.teil === t);
      if (!liste.length) return '';
      const p = liste.reduce((s, a) => s + a.punkte, 0);
      return `<h3 class="teil">Teil ${t}, ${name} <span>${p} Punkte</span></h3>` + liste.map(a => `<div class="aufgabe"><div class="aufgabe__kopf"><b>${++nr}. ${esc(a.kurz)}</b><span>${a.punkte} P, ${Math.round(a.punkte / D.punkteJeMinute)} min</span></div>
        <ul>${a.checks.map(c => `<li${pflicht.has(c) ? ' class="pf"' : ''}>${esc(check.get(c).kurz)}</li>`).join('')}</ul></div>`).join('');
    };
    const fehlt = [...z.gewaehlt].filter(c => !klausur.dabei.has(c));
    const kurz = klausur.minuten < 0.85 * z.minuten;
    $('aufbau').innerHTML = `<p class="summe">${klausur.minuten} Minuten, ${klausur.punkte} Punkte</p>
      <p>${kurz ? 'Mehr Aufgaben gibt es zu dieser Auswahl nicht.' : `${klausur.aufgaben.length} ${klausur.aufgaben.length === 1 ? 'Aufgabe' : 'Aufgaben'}`}</p>
      ${teil('A', 'ohne Hilfsmittel')}${teil('B', 'mit Hilfsmitteln')}
      ${fehlt.length ? `<p class="nicht"><b>Nicht dabei:</b> ${namen(fehlt)}</p>` : '<p class="nicht">Alle gewählten Checks kommen vor.</p>'}
      <div class="aktionen"><button class="knopf knopf--haupt" type="button" data-tut="ansehen">Klausur ansehen</button><button class="knopf" type="button" data-tut="mischen">Andere Aufgaben</button></div>`;
  }

  /* Lange Formeln im Fließtext am Handy vor = und ≈ umbrechen lassen (nur außerhalb von Klammern) */
  function teile(tex) {
    let tiefe = 0, stueck = '';
    const st = [];
    for (let i = 0; i < tex.length; i++) {
      if ('{('.includes(tex[i])) tiefe++; else if ('})'.includes(tex[i])) tiefe--;
      if (!tiefe && stueck.trim() && (tex[i] === '=' || tex.startsWith('\\approx', i))) { st.push(stueck); stueck = ''; }
      stueck += tex[i];
    }
    return [...st, stueck].map(s => `$${s}$`).join(' ');
  }
  /* Abgesetzte Formeln: mehrere nebeneinander (\\qquad) dürfen umbrechen */
  const reihe = tex => /\\qquad/.test(tex) ? `<span class="reihe">${tex.split(/(?:\\qquad\s*)+/).map(s => `<span>$\\displaystyle ${s.trim()}$</span>`).join('')}</span>` : `$$${tex}$$`;
  const formeln = h => h.split(/(\$\$[\s\S]+?\$\$|\$[^$]+\$)/).map(s => s.startsWith('$$') ? reihe(s.slice(2, -2)) : s.startsWith('$') && s.length > 24 && innerWidth < 600 ? teile(s.slice(1, -1)) : s).join('');
  /* Was dann noch übersteht, wird kleiner gesetzt, damit nichts seitlich scrollt */
  function passeEin() {
    document.querySelectorAll('#blatt mjx-container').forEach(m => {
      const kasten = m.closest('.reihe > span, p'), platz = kasten.closest('p').clientWidth, breit = m.getAttribute('display') === 'true' ? m.scrollWidth : m.getBoundingClientRect().width;
      if (breit > platz) m.style.fontSize = `${Math.floor(100 * platz / breit) - 1}%`;
    });
  }

  /* Kleines Markdown der Aufgabendateien: Absätze, **fett**, Bilder, Formeln (setzt MathJax) */
  function text(md, punkte) {
    return md.trim().replace(/align\*/g, 'aligned').split(/\n\s*\n/).map(abs => {
      const bild = abs.match(/^\s*!\[(.*?)\]\((.+?)\)/);
      if (bild) return `<img src="${(D.bildDaten || {})[bild[2]] || D.bilder + bild[2]}" alt="${esc(bild[1]).replace(/\$/g, '')}">`;
      let h = formeln(esc(abs).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'));
      if (punkte) { const m = h.match(/^([\s\S]*?)\s*\((\d+)[ \u00a0]P\)\s*$/); if (m) return `<p><span>${m[1]}</span><b>(${m[2]}\u00a0P)</b></p>`; }
      return `<p>${punkte ? `<span>${h}</span>` : h}</p>`;
    }).join('');
  }

  function zeichneBlatt() {
    const titel = D.lernbereiche.filter(lb => lb.checks.some(c => klausur.dabei.has(c.id))).map(lb => esc(lb.titel)).join(' und ');
    // firma: fehlt = ökonomische Aufgabe (Firma und Einheiten), 'kurz' = nur Firma, false = ohne; wie firmentexte in bauen.py
    const oek = a => a.firma === undefined, ersteFirma = klausur.aufgaben.find(a => a.firma !== false), ersteOek = klausur.aufgaben.find(oek);
    const einheiten = klausur.aufgaben.every(oek) ? D.einheiten : D.einheiten.replace('In allen Aufgaben', 'In den Aufgaben zu Erlös, Kosten und Gewinn');
    let nr = 0, vorher = '';
    $('blatt').innerHTML = `<header class="blatt__kopf"><h1>Probeklausur Mathematik</h1><p>${titel}. Bearbeitungszeit: ${klausur.minuten} Minuten, ${klausur.punkte} Punkte</p><div class="blatt__name"><span>Name:</span><span>Datum:</span><span>Punkte: &nbsp; &nbsp; &nbsp; / ${klausur.punkte}</span></div></header>` +
      klausur.aufgaben.map(a => {
        const kopf = a.teil !== vorher ? `<h2>Teil ${a.teil} (${a.teil === 'A' ? 'ohne Hilfsmittel' : 'mit Hilfsmitteln'})</h2>` : '';
        vorher = a.teil; let b = 0;
        return `<section>${kopf}<h3>Aufgabe ${++nr} (${a.punkte} Punkte)</h3>${a === ersteFirma || a === ersteOek ? text([a === ersteFirma && D.firma, a === ersteOek && einheiten].filter(Boolean).join(' ')) : ''}${text(a.einleitung)}` +
          a.teilaufgaben.map(t => t.drin
            ? `<div class="ta"><span>${'abcdefgh'[b++]})</span><div>${text(t.text)}</div><span class="ta__p">/ ${t.punkte}</span>${loesungen ? `<div class="loesung">${text(t.loesung, true)}</div>` : ''}</div>`
            : t.ersatz ? text(t.ersatz) : '').join('') + '</section>';
      }).join('');
    if (window.MathJax && MathJax.startup && MathJax.startup.promise)
      MathJax.startup.promise.then(() => { MathJax.typesetClear(); return MathJax.typesetPromise([$('blatt')]); }).then(passeEin);
  }

  function zeige(blatt) {
    $('bau').hidden = blatt; $('ansicht').hidden = !blatt;
    if (blatt) zeichneBlatt();
    document.querySelector('.mitte').scrollTo(0, 0);   // hier scrollt die Website, nicht das Fenster
  }
  /* Neu zeichnen, ohne dass Tastaturfokus und Schreibmarke verloren gehen */
  function alles() {
    const f = document.activeElement, d = f && Object.entries(f.dataset || {})[0];
    zeichneAngaben(); zeichneKlausur();
    if (d) { const neu = document.querySelector(`[data-${d[0]}="${d[1]}"]`); if (neu) neu.focus({ preventScroll: true }); }
  }

  document.addEventListener('change', e => {
    const id = e.target.dataset.check;
    if (!id) return;
    if (e.target.checked) z.gewaehlt.add(id); else { z.gewaehlt.delete(id); z.pflicht.delete(id); }
    alles();
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('.pk button'); if (!b) return;
    const { zeit, mittel, pin, alle: lbAlle, allepflicht, tut } = b.dataset;
    if (tut === 'ansehen') return zeige(true);
    if (tut === 'zurueck') return zeige(false);
    if (tut === 'drucken') return print();
    if (tut === 'loesungen') { loesungen = !loesungen; b.setAttribute('aria-pressed', loesungen); b.textContent = loesungen ? 'Lösungen ausblenden' : 'Lösungen zeigen'; return zeichneBlatt(); }
    if (tut === 'mischen') z.mischung++;
    if (zeit) z.minuten = +zeit;
    if (mittel) z.hilfsmittel = mittel;
    if (pin) z.pflicht.has(pin) ? z.pflicht.delete(pin) : z.pflicht.add(pin);
    if (lbAlle || allepflicht) {
      const ids = D.lernbereiche.find(l => l.slug === (lbAlle || allepflicht)).checks.map(c => c.id);
      if (lbAlle) { const weg = ids.every(i => z.gewaehlt.has(i)); ids.forEach(i => { if (weg) { z.gewaehlt.delete(i); z.pflicht.delete(i); } else z.gewaehlt.add(i); }); }
      else { const da = ids.filter(i => z.gewaehlt.has(i)), weg = da.every(i => z.pflicht.has(i)); da.forEach(i => weg ? z.pflicht.delete(i) : z.pflicht.add(i)); }
    }
    alles();
  });
  alles();
})();
