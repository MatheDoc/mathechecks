'use strict';
/* Was alle Kapitel von Nachtschalter an Oberfläche teilen: linke Spalte, Taschenrechner, Entscheidungen, Aufruf des Bausteins. Braucht kapitel.js, bank.js, formelblatt.js, zeitstrahl.js, bilder.js, wesen.js, laeufe.js. */
const Schalter = (() => {
  const K = Kapitel, { eur, NB, GROSS } = Kern, { kurz } = Klienten, HAUS = '<p class="small dim zahltag">Vereinfacht: ohne Steuern und Gebühren.</p>';
  const dl = L => `<div class="dl">${L.map(([a, b]) => `<span>${a}</span><b>${b}</b>`).join('')}</div>`, vorher = t => `<span class="small dim">vorher ${t}</span> `, offen = '<span class="dim">?</span>';
  const karte = (titel, inhalt, zahltag = '') => `<div class="panel eng"><h3>${titel}</h3>${inhalt}${zahltag ? `<p class="small dim zahltag">${zahltag}</p>` : ''}</div>`;
  /* Notizblock: nach dem Ereignis nur noch, was dann gilt */
  const notiz = () => { const zwei = K.ab(4); return `<div class="panel eng">${K.notizblock(K.S.notiz.filter(q => !zwei || q.zwei).map(q => ({ t: q.merke, wichtig: q.wert === GROSS })))}</div>`; };
  const rechts = () => `${Formelblatt.karte()}<div class="panel eng"><h3>Taschenrechner</h3>${K.taschenrechner('z. B. 1,05^12', { zeile: true, antwort: true })}</div>`;
  /* Entscheidung aus der Logik (E) und den Teilen der Oberfläche; grenze: größter sinnvoller Wert */
  const entscheidung = (E, { stelle, grenze, zuviel = 'Das ist viel zu viel. Prüfe die Stellen.', ganz, text, lauf, beste }) => ({
    id: E.id, werte: (s, [x]) => E.werte(s, x), stelle, text, lauf: (s, e) => ({ hoehe: 240, dauer: 6, bericht: E.bericht(s, e), ...lauf(s, e) }), beste: beste || (s => Math.round(E.soll(s) * 100) / 100), schlecht: E.schlecht,
    pruefe: (s, [x]) => x <= 0 ? 'Trage eine Zahl über 0 ein.' : ganz && x !== Math.round(x) ? 'Trage eine ganze Zahl ein.' : x > grenze(s) ? zuviel : '',
  });
  /* o: key, logik, ablauf, start { titel, text }, formeln, links, meldung, bilanz(s) → Sätze, z: Zustand des Kundenbilds am Ende, kulisse */
  function starte(o) {
    K.starte({
      spiel: SPIEL.kapitel(o.key), logik: o.logik, auswahl: o.logik.KUNDEN, ablauf: o.ablauf, texte: { teil: s => s.wer.name, start: { ...o.start, hilfe: 'Formelblatt und Taschenrechner sind eingebaut.' }, tipp: { von: 'Tipp der Nachtaufsicht', knopf: 'Nachtaufsicht fragen' }, kauf: { wer: 'Nachtaufsicht' } },
      blaettern: true, leute: NachtLeute.LEUTE, neu: () => Formelblatt.neu(...o.formeln), bild: (x, W, H, m) => NachtBilder.kunde(x, W, H, m.key), kulisse: o.kulisse, links: o.links, rechts, male() {}, rechner: Formelblatt.rechner, aktionen: { ...Formelblatt.aktionen, ...o.aktionen }, meldung: o.meldung,
      wertText: q => q.einheit === '€' ? eur(q.soll) : kurz(q.soll, 2) + NB + q.einheit,
      bilanz: s => ({ titel: `${o.titel}, ${s.wer.name}`, name: s.wer.name, knopf: o.knopf || 'Andere Kundschaft wählen', saetze: o.saetze(s), bild: (x, W, H) => NachtBilder.kunde(x, W, H, s.wer.key, o.z || {}) }),
    });
  }
  return { dl, vorher, offen, karte, notiz, entscheidung, starte, HAUS };
})();
