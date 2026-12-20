/* Planspiele: ein Spiel wählen, Erläuterung zeigen, spielen (Aufbau: planspiele/README.md).
   Die Wahl steht in der URL (?spiel=…, teilbar; die Spiele verlinken so zurück) und im Browser. */
(function () {
  'use strict';
  const SCHLUESSEL = 'planspiele-spiel';
  const kacheln = [...document.querySelectorAll('.sh-spiel')];
  const details = [...document.querySelectorAll('[data-detail]')];
  const status = document.getElementById('psStatus');
  const los = document.getElementById('psLos');

  let spiel = new URLSearchParams(location.search).get('spiel')
    || (() => { try { return localStorage.getItem(SCHLUESSEL) || ''; } catch (e) { return ''; } })();
  if (!kacheln.some(k => k.dataset.spiel === spiel)) spiel = '';

  function male() {
    for (const k of kacheln) k.setAttribute('aria-checked', String(k.dataset.spiel === spiel));
    for (const d of details) d.hidden = d.dataset.detail !== spiel;
    const k = kacheln.find(x => x.dataset.spiel === spiel);
    status.textContent = k ? k.querySelector('.sh-spiel__name').textContent : 'Wähl ein Planspiel.';
    los.hidden = !k;
    if (k) los.href = `${spiel}/`;
  }

  kacheln.forEach(k => k.addEventListener('click', () => {
    spiel = k.dataset.spiel;
    try { localStorage.setItem(SCHLUESSEL, spiel); } catch (e) { /* ohne Speicher geht es auch */ }
    history.replaceState(null, '', `${location.pathname}?spiel=${spiel}`);
    male();
  }));

  male();
})();
