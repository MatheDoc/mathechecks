/* Planspiele: Klick auf ein Spiel öffnet das Fenster mit Erläuterung und „Spielen“ (Aufbau: planspiele/README.md).
   Die Spiele verlinken mit ?spiel=… zurück; dann liegt der Fokus auf ihrer Kachel. */
(function () {
  'use strict';
  const kacheln = [...document.querySelectorAll('.sh-spiel')];
  const details = [...document.querySelectorAll('[data-detail]')];
  const dialog = document.getElementById('psFenster');
  const status = document.getElementById('psStatus');
  const los = document.getElementById('psLos');
  const fenster = SpielFenster(dialog);
  let offen = '';

  /* Zahl der abgeschlossenen Kapitel (ein Kapitel gilt mit dem ersten Ergebnis, planspiele/kasse.js) */
  const fertig = spiel => new Set(Spielstand.laeufe(`planspiel:${spiel}`).map(l => l.unit)).size;
  const alsText = n => n ? `${n} Kapitel abgeschlossen` : '';

  function male() {
    for (const k of kacheln) {
      let zeile = k.querySelector('.sh-spiel__stand');
      const text = alsText(fertig(k.dataset.spiel));
      if (text && !zeile) { zeile = document.createElement('span'); zeile.className = 'sh-spiel__stand'; k.append(zeile); }
      if (zeile) { zeile.textContent = text; zeile.hidden = !text; }
    }
    if (!offen) return;
    const n = fertig(offen);
    status.textContent = alsText(n);
    los.textContent = n ? 'Weiterspielen' : 'Spielen';
  }

  kacheln.forEach(k => k.addEventListener('click', () => {
    offen = k.dataset.spiel;
    for (const d of details) d.hidden = d.dataset.detail !== offen;
    dialog.setAttribute('aria-label', k.querySelector('.sh-spiel__name').textContent);
    los.href = `${offen}/`;
    male();
    fenster.oeffne(k);
  }));

  male();
  Spielstand.beiAenderung(male);
  const zurueck = kacheln.find(k => k.dataset.spiel === new URLSearchParams(location.search).get('spiel'));
  if (zurueck) zurueck.focus();
})();
