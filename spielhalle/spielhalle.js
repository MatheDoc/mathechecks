/* Spielhalle: Spiel und Stoff wählen, dann ins Spiel (Aufbau: spielhalle/README.md).
   Spiel und Stoff stehen in der URL (?spiel=…&stoff=…, teilbar) und im Browser; Format: spielhalle/stoff.js. */
(function () {
  'use strict';
  const SPIEL_SCHLUESSEL = 'spielhalle-spiel';
  const $ = id => document.getElementById(id);
  const kacheln = [...document.querySelectorAll('.sh-spiel')];
  const lbs = [...document.querySelectorAll('.sh-lb')];

  /* Auswahl: Lernbereich-Slug → Set der Checknummern */
  const auswahl = new Map(lbs.map(el => [el.dataset.lb, new Set()]));
  for (const { lb, nrs } of Stoff.zerlege(Stoff.lies())) {
    if (auswahl.has(lb)) nrs.forEach(n => auswahl.get(lb).add(n));
  }
  const parameter = new URLSearchParams(location.search);
  let spiel = parameter.get('spiel') || (() => { try { return localStorage.getItem(SPIEL_SCHLUESSEL) || ''; } catch (e) { return ''; } })();
  if (!kacheln.some(k => k.dataset.spiel === spiel)) spiel = '';

  const nummern = el => [...el.querySelectorAll('.sh-check')].map(b => Number(b.dataset.nr));
  const anzahl = () => [...auswahl.values()].reduce((s, set) => s + set.size, 0);
  const text = () => Stoff.formatiere(lbs.map(el => ({ lb: el.dataset.lb, nrs: [...auswahl.get(el.dataset.lb)] })));
  const checksWort = n => `${n} ${n === 1 ? 'Check' : 'Checks'}`;

  function sichere() {
    const t = text();
    Stoff.merke(t);
    try { if (spiel) localStorage.setItem(SPIEL_SCHLUESSEL, spiel); } catch (e) { /* ohne Speicher geht es auch */ }
    const p = new URLSearchParams();
    if (spiel) p.set('spiel', spiel);
    if (t) p.set('stoff', t);
    const q = p.toString().replace(/%3A/g, ':').replace(/%3B/g, ';').replace(/%2C/g, ',');
    history.replaceState(null, '', location.pathname + (q ? `?${q}` : ''));
  }

  function male() {
    for (const k of kacheln) k.setAttribute('aria-checked', String(k.dataset.spiel === spiel));
    for (const el of lbs) {
      const set = auswahl.get(el.dataset.lb), alle = nummern(el);
      el.querySelectorAll('.sh-check').forEach(b => b.setAttribute('aria-pressed', String(set.has(Number(b.dataset.nr)))));
      const haken = el.querySelector('[data-lb-alle]');
      haken.setAttribute('aria-checked', set.size === 0 ? 'false' : set.size === alle.length ? 'true' : 'mixed');
      el.querySelector('[data-lb-zahl]').textContent = set.size ? `${set.size} von ${alle.length}` : checksWort(alle.length);
      el.classList.toggle('is-gewaehlt', set.size > 0);
    }
    const n = anzahl(), nLb = [...auswahl.values()].filter(s => s.size).length;
    $('shLeeren').hidden = n === 0;
    const k = kacheln.find(x => x.dataset.spiel === spiel);
    const name = k ? k.querySelector('.sh-spiel__name').textContent : '';
    const min = k ? Number(k.dataset.min || 1) : 1, gutAb = k ? Number(k.dataset.gutAb || 0) : 0;
    let status;
    if (!k && !n) status = 'Wähl ein Spiel und mindestens einen Check.';
    else if (!k) status = `${checksWort(n)} gewählt. Jetzt noch ein Spiel.`;
    else if (!n) status = `${name}: Wähl mindestens ${min === 1 ? 'einen Check' : checksWort(min)}.`;
    else if (n < min) status = `${name} braucht mindestens ${checksWort(min)}.`;
    else {
      status = `${name} mit ${checksWort(n)}${nLb > 1 ? ` aus ${nLb} Lernbereichen` : ''}`;
      if (gutAb && n < gutAb) status += `. Ab ${checksWort(gutAb)} wird es spannender.`;
    }
    $('shStatus').textContent = status;
    $('shLos').disabled = !k || n < min;
  }

  function aendere(fn) { fn(); sichere(); male(); }

  kacheln.forEach(k => k.addEventListener('click', () => aendere(() => { spiel = k.dataset.spiel; })));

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
    if (set.size) el.open = true;
  }

  $('shLeeren').addEventListener('click', () => aendere(() => auswahl.forEach(set => set.clear())));

  $('shLos').addEventListener('click', () => {
    if ($('shLos').disabled) return;
    sichere();
    location.href = `/spielhalle/${spiel}/?stoff=${text()}`;
  });

  sichere();
  male();
})();
