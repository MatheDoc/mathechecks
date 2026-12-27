/* Fenster zu einem Spiel, gemeinsam für Spielhalle und Planspiele (Gestaltung: .sh-fenster in spielhalle.css).
     const f = SpielFenster(dialog, beimSchliessen);  f.oeffne(kachel)
   Das Vorschaubild kommt aus der Kachel. Schließen: ✕, Esc oder Tippen neben das Fenster; danach liegt der Fokus wieder
   auf der Kachel. */
window.SpielFenster = function (dialog, beimSchliessen) {
  'use strict';
  const inhalt = dialog.querySelector('.sh-fenster__inhalt');
  let kachel = null, unten = false;
  dialog.querySelector('[data-zu]').addEventListener('click', () => dialog.close());
  /* Nur schließen, wenn auch der Druck neben dem Fenster begann (nicht beim Herausziehen aus der Liste) */
  dialog.addEventListener('pointerdown', e => { unten = e.target === dialog; });
  dialog.addEventListener('click', e => { if (unten && e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { if (beimSchliessen) beimSchliessen(); if (kachel) kachel.focus(); });
  return {
    oeffne(k) {
      kachel = k;
      dialog.querySelector('[data-bild]').replaceChildren(k.querySelector('.sh-spiel__bild').cloneNode(true));
      if (!dialog.open) dialog.showModal();
      inhalt.scrollTop = 0;
      inhalt.focus({ preventScroll: true });
    },
  };
};
