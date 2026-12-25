'use strict';
/* Stufen und Kapitel der Bude (docs/plattform/bude-kapitelplan.md). Der key eines Kapitels ist zugleich sein Ordner und ändert sich nie:
   Daran hängt der gespeicherte Stand. folgt: true kündigt ein Kapitel nur an; ist es gebaut, fällt die Angabe weg. */
const ZG = n => 'stochastik__zufallsgroessen__0' + n, BV = n => 'stochastik__binomialverteilung__0' + n, HT = n => 'stochastik__hypothesentests__0' + n;
const SPIEL = Spiel({
  key: 'bude-1', marke: 'Die <i>Bude</i>', titel: 'Die <i>Bude</i>', gebiet: 'Stochastik', guthaben: 500,
  text: 'Du übernimmst eine Glücksrad-Bude: erst auf dem Schulfest, dann auf dem Oktoberfest, am Ende in Las Vegas. Deine Leute kommen mit Fragen, die sich mit einer Rechnung beantworten lassen. Danach entscheidest du, und das Rad zeigt die Folgen. Gewertet wird deine Entscheidung, nie das Glück.',
  stufen: [
    { name: 'Schulfest', thema: 'Was bleibt pro Spiel übrig, und wie stark schwankt es?', kapitel: [
      { key: 'erbe', title: 'Krauses Erbe', kurz: 'Ein geerbtes Rad und eine Klassenfahrt. Wie hoch darf der Hauptgewinn sein?', checks: [ZG(2), ZG(3), ZG(4)] },
      { key: 'plakat', title: 'Das Plakat', kurz: 'Der Sponsor hat viel versprochen. Mit welchen Feldern stimmt sein Plakat?', checks: [ZG(1), ZG(4), ZG(5)], folgt: true },
    ] },
    { name: 'Oktoberfest', thema: 'Viele Drehs an einem Abend: Womit kannst du rechnen?', kapitel: [
      { key: 'abendshow', title: 'Die Abendshow', kurz: 'Das Zelt ist voll. Wie viele Preise bestellst du nach?', checks: [BV(2), BV(3), BV(4), BV(5), BV(6), BV(7)] },
      { key: 'sendung', title: 'Auf Sendung', kurz: 'Zeitung und Fernsehen wollen Zusagen. Was kannst du halten?', checks: [BV(1), BV(6), BV(8), BV(9)], folgt: true },
    ] },
    { name: 'Las Vegas', thema: 'Zufall oder Betrug: Wann ziehst du ein Rad aus dem Verkehr?', kapitel: [
      { key: 'gezinkt', title: 'Das gezinkte Rad', kurz: 'Ein Rad trifft auffällig. Ab wann legst du es still?', checks: [HT(1), HT(2)], folgt: true },
      { key: 'kleingedruckt', title: 'Das Kleingedruckte', kurz: 'Die Versicherung verlangt Sicherheit. Wie viele Probedrehs reichen gerade?', checks: [HT(2), HT(3)], folgt: true },
    ] },
  ],
  /* Texte der Links ins Training */
  checks: {
    [ZG(1)]: 'Zufallsgrößen 1: Verteilung aus einem Baumdiagramm aufstellen',
    [ZG(2)]: 'Zufallsgrößen 2: Erwartungswert und Standardabweichung berechnen',
    [ZG(3)]: 'Zufallsgrößen 3: Erwartungswert und Standardabweichung interpretieren',
    [ZG(4)]: 'Zufallsgrößen 4: Fehlenden Wert und fehlende Wahrscheinlichkeit bestimmen',
    [ZG(5)]: 'Zufallsgrößen 5: Zwei fehlende Wahrscheinlichkeiten bestimmen',
    [BV(1)]: 'Binomialverteilung 1: Bedingungen prüfen',
    [BV(2)]: 'Binomialverteilung 2: Bernoulli-Formel deuten',
    [BV(3)]: 'Binomialverteilung 3: Intervalle berechnen',
    [BV(4)]: 'Binomialverteilung 4: Histogramm ablesen',
    [BV(5)]: 'Binomialverteilung 5: Kumuliertes Histogramm ablesen',
    [BV(6)]: 'Binomialverteilung 6: n, p oder k bestimmen',
    [BV(7)]: 'Binomialverteilung 7: Kenngrößen berechnen',
    [BV(8)]: 'Binomialverteilung 8: Kenngrößen aus σ berechnen',
    [BV(9)]: 'Binomialverteilung 9: Umgebungen des Erwartungswerts',
    [HT(1)]: 'Hypothesentests 1: Entscheidungsregel anwenden und Fehlerwahrscheinlichkeiten bestimmen',
    [HT(2)]: 'Hypothesentests 2: Entscheidungsregel herleiten',
    [HT(3)]: 'Hypothesentests 3: Unbekannten Parameter aus einer Fehlerwahrscheinlichkeit bestimmen',
  },
});
