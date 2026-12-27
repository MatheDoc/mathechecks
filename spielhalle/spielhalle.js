/* Spielhalle: Klick auf ein Spiel öffnet das Fenster mit Stoff und „Spielen“ (Aufbau: spielhalle/README.md).
   Solange es offen ist, stehen Spiel und Stoff in der URL (?spiel=…&stoff=…, teilbar: der Link öffnet das Fenster).
   Der Stoff bleibt im Browser; Format: spielhalle/stoff.js. */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const kacheln = [...document.querySelectorAll('.sh-spiel')];
  const lbs = [...document.querySelectorAll('.sh-lb')];

  /* Auswahl: Lernbereich-Slug → Set der Checknummern */
  const auswahl = new Map(lbs.map(el => [el.dataset.lb, new Set()]));
  for (const { lb, nrs } of Stoff.zerlege(Stoff.lies())) {
    if (auswahl.has(lb)) nrs.forEach(n => auswahl.get(lb).add(n));
  }
  const parameter = new URLSearchParams(location.search);
  let spiel = '', listeOffen = false;
  const kachel = name => kacheln.find(k => k.dataset.spiel === name);

  const nummern = el => [...el.querySelectorAll('.sh-check')].map(b => Number(b.dataset.nr));
  const anzahl = () => [...auswahl.values()].reduce((s, set) => s + set.size, 0);
  const text = () => Stoff.formatiere(lbs.map(el => ({ lb: el.dataset.lb, nrs: [...auswahl.get(el.dataset.lb)] })));
  const checksWort = n => `${n} ${n === 1 ? 'Check' : 'Checks'}`;

  function sichere() {
    const t = text();
    Stoff.merke(t);
    const p = new URLSearchParams();
    if (spiel) { p.set('spiel', spiel); if (t) p.set('stoff', t); }
    const q = p.toString().replace(/%3A/g, ':').replace(/%3B/g, ';').replace(/%2C/g, ',');
    history.replaceState(null, '', location.pathname + (q ? `?${q}` : ''));
  }

  /* Gewählter Stoff in Worten: bis zu drei Lernbereiche mit Namen, sonst nur gezählt */
  function stoffText() {
    const teile = lbs.filter(el => auswahl.get(el.dataset.lb).size)
      .map(el => `${el.querySelector('.sh-lb__name').textContent} (${checksWort(auswahl.get(el.dataset.lb).size)})`);
    return teile.length > 3 ? `${checksWort(anzahl())} aus ${teile.length} Lernbereichen` : teile.join(', ');
  }

  function male() {
    for (const el of lbs) {
      const set = auswahl.get(el.dataset.lb), alle = nummern(el);
      el.querySelectorAll('.sh-check').forEach(b => b.setAttribute('aria-pressed', String(set.has(Number(b.dataset.nr)))));
      const haken = el.querySelector('[data-lb-alle]');
      haken.setAttribute('aria-checked', set.size === 0 ? 'false' : set.size === alle.length ? 'true' : 'mixed');
      el.querySelector('[data-lb-zahl]').textContent = set.size ? `${set.size} von ${alle.length}` : checksWort(alle.length);
      el.classList.toggle('is-gewaehlt', set.size > 0);
    }
    const n = anzahl();
    $('shStoffZeile').hidden = n === 0;
    $('shStoffZeile').textContent = `Dein Stoff: ${stoffText()}`;
    $('shStoffText').textContent = stoffText() || 'Noch nichts gewählt.';
    $('shAuswahl').hidden = !listeOffen;
    $('shAendern').textContent = listeOffen ? 'Fertig' : 'Ändern';
    $('shAendern').setAttribute('aria-expanded', String(listeOffen));
    $('shAendern').hidden = n === 0;                     // ohne Stoff bleibt die Liste offen
    $('shLeeren').hidden = !listeOffen || n === 0;
    const k = kachel(spiel);
    if (!k) return;
    const min = Number(k.dataset.min || 1), gutAb = Number(k.dataset.gutAb || 0);
    $('shStatus').textContent = n < min ? `Wähl mindestens ${min === 1 ? 'einen Check' : checksWort(min)}.`
      : gutAb && n < gutAb ? `Ab ${checksWort(gutAb)} wird es spannender.` : '';
    $('shLos').disabled = n < min;
  }

  const fenster = SpielFenster($('shFenster'), () => { spiel = ''; sichere(); });

  /* Reicht der gewählte Stoff, bleibt die Liste zu: ein Klick auf das Spiel, einer auf „Spielen“ */
  function oeffne(k) {
    spiel = k.dataset.spiel;
    listeOffen = anzahl() < Number(k.dataset.min || 1);
    $('shFensterTitel').textContent = k.querySelector('.sh-spiel__name').textContent;
    $('shFensterText').textContent = k.querySelector('.sh-spiel__text').textContent;
    $('shFensterMerkmal').textContent = k.querySelector('.sh-spiel__merkmal').textContent;
    sichere();
    male();
    fenster.oeffne(k);
  }

  function aendere(fn) { fn(); sichere(); male(); }

  kacheln.forEach(k => k.addEventListener('click', () => oeffne(k)));
  $('shAendern').addEventListener('click', () => {
    listeOffen = !listeOffen;
    male();
    if (!listeOffen) $('shFenster').querySelector('.sh-fenster__inhalt').scrollTop = 0;
  });

  for (const el of lbs) {
    const set = auswahl.get(el.dataset.lb);
    el.querySelectorAll('.sh-check').forEach(b => b.addEventListener('click', () => aendere(() => {
      const nr = Number(b.dataset.nr);
      set.has(nr) ? set.delete(nr) : set.add(nr);
    })));
    const haken = el.querySelector('[data-lb-alle]');
    const umschalten = e => {
      e.preventDefault(); e.stopPropagation();          // nicht zugleich auf- oder zuklappen
      aendere(() => {
        const alle = nummern(el);
        if (set.size === alle.length) set.clear(); else alle.forEach(n => set.add(n));
      });
    };
    haken.addEventListener('click', umschalten);
    haken.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') umschalten(e); });
    if (set.size && set.size < nummern(el).length) el.open = true;       // nur zeigen, was sonst nicht erkennbar ist
  }

  $('shLeeren').addEventListener('click', () => aendere(() => auswahl.forEach(set => set.clear())));

  $('shLos').addEventListener('click', () => {
    if ($('shLos').disabled) return;
    sichere();
    location.href = `/spielhalle/${spiel}/?stoff=${text()}`;
  });

  /* Geteilter Link (Spiel und Stoff) oder ein Spiel ohne Stoff: Fenster gleich öffnen. Zurück aus einem Spiel
     (nur ?spiel=…): Fokus auf seine Kachel. */
  const ziel = kachel(parameter.get('spiel'));
  if (ziel && (parameter.get('stoff') || !anzahl())) oeffne(ziel);
  else { sichere(); male(); if (ziel) ziel.focus(); }
})();
