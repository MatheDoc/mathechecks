'use strict';
/* Stufen und Kapitel des Außenpostens (docs/plattform/aussenposten-kapitelplan.md). Der key eines Kapitels ist zugleich sein Ordner und ändert sich nie:
   Daran hängt der gespeicherte Stand. folgt: true kündigt ein Kapitel nur an; ist es gebaut, fällt die Angabe weg. */
const MPP = n => 'lineare-algebra__mehrstufige-produktionsprozesse__0' + n;
const SPIEL = Spiel({
  key: 'aussenposten-1', marke: 'Außen<i>posten</i>', titel: 'Außen<i>posten</i>', gebiet: 'Lineare Algebra', guthaben: 500,
  text: 'Du leitest die Mondwerft. Aus Erz, Eis und Silikat werden Bauteile, aus den Bauteilen Module für die Stationen auf dem Mond. Deine Crew kommt mit Fragen, die sich mit einem Diagramm oder einer Rechnung beantworten lassen. Danach entscheidest du, und der Lauf zeigt die Folgen.',
  stufen: [
    { name: 'Mondwerft', thema: 'Vom Auftrag zum Rohstoff: Was braucht der Bau, und was kostet er?', kapitel: [
      { key: 'funksprueche', title: 'Zwei Funksprüche', kurz: 'Zwei Stationen wollen Module. Was fehlt im Lager, und wie viel kannst du zusagen?', checks: [MPP(1), MPP(2), MPP(3)] },
      { key: 'tonne', title: 'Jede Tonne zählt', kurz: 'Fracht ist teuer. Welchen Preis brauchst du, und was kaufst du besser zu?', checks: [MPP(4)] },
    ] },
    { name: 'Asteroidengürtel', thema: 'Vom Rohstoff zum Produkt: Was steckt darin, und was lässt sich daraus bauen?', kapitel: [
      { key: 'strandgut', title: 'Strandgut', kurz: 'Ein Wrack treibt vorbei. Welche Module lohnt es sich zu öffnen?', checks: [MPP(2)] },
      { key: 'abflug', title: 'Alles muss raus', kurz: 'Die Station wird abgebaut. Mit welchem Bauprogramm werden die Tanks leer?', checks: [MPP(5), MPP(6)] },
    ] },
  ],
  /* Texte der Links ins Training */
  checks: {
    [MPP(1)]: 'Mehrstufige Produktionsprozesse 1: Diagramme und Matrizen ineinander übertragen',
    [MPP(2)]: 'Mehrstufige Produktionsprozesse 2: Dritte Matrix berechnen',
    [MPP(3)]: 'Mehrstufige Produktionsprozesse 3: Input, Output und Lager abgleichen',
    [MPP(4)]: 'Mehrstufige Produktionsprozesse 4: Kosten, Gewinn und Preis berechnen',
    [MPP(5)]: 'Mehrstufige Produktionsprozesse 5: Lagerräumung optimieren',
    [MPP(6)]: 'Mehrstufige Produktionsprozesse 6: Lagerräumung mit Vorgabe',
  },
});
