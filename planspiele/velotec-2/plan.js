'use strict';
/* Stufen und Kapitel von Velotec, Spiel 2 (docs/plattform/velotec-kapitelplan.md). Noch ist kein Kapitel gebaut, alle sind mit folgt: true nur angekündigt.
   Der key eines Kapitels ist zugleich sein Ordner und ändert sich nie, sobald es gebaut ist: Daran hängt der gespeicherte Stand. */
const PLZ = n => 'analysis__produktlebenszyklus__0' + n, MGG = n => 'analysis__marktgleichgewicht-grundlagen__0' + n, MGV = n => 'analysis__marktgleichgewicht-vertiefung__0' + n;
const SPIEL = Spiel({
  key: 'velotec-2', marke: 'Velo<i>tec</i>', titel: 'Velo<i>tec</i>: Global Player', gebiet: 'Analysis', guthaben: 500,
  text: 'Aus der kleinen Werkstatt ist ein Konzern geworden. Velotec liefert Fahrradanhänger und Helme in die ganze Welt, und du sitzt in der Zentrale. Was du hier entscheidest, geht in Serie.',
  stufen: [
    { name: 'Fabrik', thema: 'Neue Modelle kommen, alte laufen aus.', kapitel: [
      { key: 'markteinfuehrung', title: 'Markteinführung', kurz: 'Der Absatz zieht an. Wann braucht die Linie eine Sonderschicht?', checks: [PLZ(1), PLZ(2), PLZ(3)], folgt: true },
      { key: 'auflage', title: 'Die letzte Auflage', kurz: 'Ein Zulieferer steigt aus. Wie viele Kupplungen brauchst du noch?', checks: [PLZ(4), PLZ(5)], folgt: true },
    ] },
    { name: 'Konzern', thema: 'Angebot und Nachfrage bestimmen, was ein Helm kostet.', kapitel: [
      { key: 'marktpreis', title: 'Der Marktpreis', kurz: 'Der Katalog geht in Druck. Welcher Preis hält am Markt?', checks: [MGG(3), MGV(1), MGV(2)], folgt: true },
      { key: 'sonderedition', title: 'Sonderedition', kurz: 'Manche würden mehr bezahlen. Lohnt sich ein Helm nur für sie?', checks: [MGV(3), MGV(4), MGV(5)], folgt: true },
      { key: 'kunststoff', title: 'Kunststoff', kurz: 'Der Rohstoff wird teurer. Bis zu welchem Preis hältst du mit?', checks: [MGV(6)], folgt: true },
    ] },
  ],
  /* Texte der Links ins Training */
  checks: {
    [PLZ(1)]: 'Produktlebenszyklus 1: Graph interpretieren',
    [PLZ(2)]: 'Produktlebenszyklus 2: Graph der Ableitung interpretieren',
    [PLZ(3)]: 'Produktlebenszyklus 3: Kennzahlen ohne Integral berechnen',
    [PLZ(4)]: 'Produktlebenszyklus 4: Gesamtabsatz als Fläche abschätzen',
    [PLZ(5)]: 'Produktlebenszyklus 5: Kennzahlen mit Integralen berechnen',
    [MGG(3)]: 'Marktgleichgewicht, Grundlagen 3: Angebots- und Nachfrageüberschuss berechnen',
    [MGV(1)]: 'Marktgleichgewicht, Vertiefung 1: Kennzahlen graphisch bestimmen',
    [MGV(2)]: 'Marktgleichgewicht, Vertiefung 2: Kennzahlen berechnen',
    [MGV(3)]: 'Marktgleichgewicht, Vertiefung 3: Renten graphisch abschätzen',
    [MGV(4)]: 'Marktgleichgewicht, Vertiefung 4: Renten berechnen',
    [MGV(5)]: 'Marktgleichgewicht, Vertiefung 5: Konsumentenrente abschöpfen',
    [MGV(6)]: 'Marktgleichgewicht, Vertiefung 6: Parameter bestimmen und ihren Einfluss beurteilen',
  },
});
