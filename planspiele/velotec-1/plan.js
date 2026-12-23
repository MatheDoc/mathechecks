'use strict';
/* Stufen und Kapitel von Velotec, Spiel 1 (docs/plattform/velotec-kapitelplan.md). Der key eines Kapitels ist zugleich sein Ordner und ändert sich nie:
   Daran hängt der gespeicherte Stand. folgt: true kündigt ein Kapitel nur an; ist es gebaut, fällt die Angabe weg. */
const OF = n => 'analysis__ganzrationale-oekonomische-funktionen__0' + n, EK = n => 'analysis__ertragsgesetzliche-kostenfunktionen__0' + n;
const SPIEL = Spiel({
  key: 'velotec-1', marke: 'Velo<i>tec</i>', titel: 'Velo<i>tec</i>: Gründerjahre', gebiet: 'Analysis', guthaben: 500,
  text: 'Velotec baut Fahrradanhänger, und du leitest den Betrieb. Deine Leute kommen mit Fragen, die sich mit einem Diagramm oder einer Rechnung beantworten lassen. Danach entscheidest du, und der Lauf zeigt die Folgen.',
  stufen: [
    { name: 'Werkstatt', thema: 'Der Markt macht den Preis, du bestimmst die Stückzahl.', kapitel: [
      { key: 'lehrjahr', title: 'Lehrjahr', kurz: 'Noch rechnet hier niemand. Du liest aus Kurven ab, was die Werkstatt baut.', checks: [OF(2), OF(3), EK(3)] },
      { key: 'preiskampf', title: 'Preiskampf', kurz: 'Ein Importeur drückt die Preise. Weiterbauen, drosseln oder stillstehen?', checks: [OF(4), EK(4)] },
    ] },
    { name: 'Betrieb', thema: 'Du setzt den Preis und planst mit schwankenden Kosten.', kapitel: [
      { key: 'patent', title: 'Das Patent', kurz: 'Eine Erfindung gehört dir allein. Jetzt legst du den Preis fest.', checks: [OF(1), OF(4), OF(5)] },
      { key: 'eigenbau', title: 'Eigenbau', kurz: 'Der Aluminiumpreis schwankt. Bis wohin lohnt es sich, selbst zu fertigen?', checks: [OF(6), EK(6)], folgt: true },
    ] },
  ],
  /* Texte der Links ins Training */
  checks: {
    [OF(1)]: 'Ökonomische Funktionen 1: Gleichungen aufstellen',
    [OF(2)]: 'Ökonomische Funktionen 2: Kennzahlen graphisch bestimmen',
    [OF(3)]: 'Ökonomische Funktionen 3: Kennzahlen aus Grenzfunktionen bestimmen',
    [OF(4)]: 'Ökonomische Funktionen 4: Kennzahlen berechnen',
    [OF(5)]: 'Ökonomische Funktionen 5: Gewinnsituationen im Monopol analysieren',
    [OF(6)]: 'Ökonomische Funktionen 6: Parameter bestimmen und ihren Einfluss beurteilen',
    [EK(3)]: 'Ertragsgesetzliche Kostenfunktionen 3: Kennzahlen graphisch bestimmen',
    [EK(4)]: 'Ertragsgesetzliche Kostenfunktionen 4: Kennzahlen berechnen',
    [EK(6)]: 'Ertragsgesetzliche Kostenfunktionen 6: Kennzahlen mit Parameter',
  },
});
