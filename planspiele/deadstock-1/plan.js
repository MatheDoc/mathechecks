'use strict';
/* Stufen und Kapitel von Deadstock (docs/plattform/deadstock-kapitelplan.md). Der key eines Kapitels ist zugleich sein Ordner und ändert sich nie:
   Daran hängt der gespeicherte Stand. folgt: true kündigt ein Kapitel nur an; ist es gebaut, fällt die Angabe weg. */
const ZE = n => 'stochastik__zufallsexperimente-und-wahrscheinlichkeiten__0' + n, MZE = n => 'stochastik__mehrstufige-zufallsexperimente__0' + n, BW = n => 'stochastik__bedingte-wahrscheinlichkeiten__0' + n;
const SPIEL = Spiel({
  key: 'deadstock-1', marke: 'Dead<i>stock</i>', titel: 'Dead<i>stock</i>', gebiet: 'Stochastik', guthaben: 500,
  text: 'Du handelst mit gebrauchten Sneakern, erst auf dem Flohmarkt, dann im eigenen Shop, zuletzt mit Sammlerpaaren. Ob ein Paar echt ist, heil ankommt oder zurückgeschickt wird, weiß vorher niemand. Aber du kannst ausrechnen, wie oft es passiert, und danach entscheiden.',
  stufen: [
    { name: 'Flohmarkt', thema: 'Zählen, Anteile und Mengen: Was sagen die Listen wirklich?', kapitel: [
      { key: 'acht', title: 'Acht von acht', kurz: 'Rico wirbt mit einer makellosen Liste. Wie viel ist seine Ware wert?', checks: [ZE(3), ZE(4)], folgt: true },
      { key: 'kartons', title: 'Nasse Kartons', kurz: 'Regen hat die Lagerliste verwischt. Wie viele Paare haben welchen Mangel?', checks: [ZE(1), ZE(2), ZE(5), ZE(6)], folgt: true },
    ] },
    { name: 'Online-Shop', thema: 'Mehrere Schritte nacheinander: Wie viel kommt am Ende an?', kapitel: [
      { key: 'zoll', title: 'Verschollen im Zoll', kurz: 'Unterwegs geht Ware verloren. Wie viele Paare musst du bestellen?', checks: [MZE(1), MZE(2), MZE(4)], folgt: true },
      { key: 'absender', title: 'Zurück an Absender', kurz: 'Viele Pakete kommen zurück. Wer darf noch auf Rechnung kaufen?', checks: [MZE(3), MZE(5)], folgt: true },
    ] },
    { name: 'Prüfzentrum', thema: 'Vom Ergebnis zurück zur Ursache: Was verrät ein Alarm?', kapitel: [
      { key: 'scanner', title: 'Der Scanner piept', kurz: 'Nicht jedes Paar mit Alarm ist gefälscht. Was darf die Nachprüfung kosten?', checks: [BW(1), BW(3), BW(7)] },
      { key: 'naht', title: 'Die krumme Naht', kurz: 'Jemand will Fälschungen an der Naht erkennen. Was ist der Hinweis wert?', checks: [BW(2), BW(4), BW(5), BW(6)], folgt: true },
    ] },
  ],
  /* Texte der Links ins Training */
  checks: {
    [ZE(1)]: 'Zufallsexperimente und Wahrscheinlichkeiten 1: Ereignisse beschreiben',
    [ZE(2)]: 'Zufallsexperimente und Wahrscheinlichkeiten 2: Wahrscheinlichkeiten in Worten und Symbolen',
    [ZE(3)]: 'Zufallsexperimente und Wahrscheinlichkeiten 3: Mit Häufigkeiten rechnen',
    [ZE(4)]: 'Zufallsexperimente und Wahrscheinlichkeiten 4: Häufigkeiten als Schätzwerte beurteilen',
    [ZE(5)]: 'Zufallsexperimente und Wahrscheinlichkeiten 5: Gegenwahrscheinlichkeit und Satz von Sylvester',
    [ZE(6)]: 'Zufallsexperimente und Wahrscheinlichkeiten 6: Venn-Diagramme interpretieren',
    [MZE(1)]: 'Mehrstufige Zufallsexperimente 1: Pfade multiplizieren',
    [MZE(2)]: 'Mehrstufige Zufallsexperimente 2: Fehlende Äste bestimmen',
    [MZE(3)]: 'Mehrstufige Zufallsexperimente 3: Pfade addieren',
    [MZE(4)]: 'Mehrstufige Zufallsexperimente 4: Baumdiagramme interpretieren',
    [MZE(5)]: 'Mehrstufige Zufallsexperimente 5: Baumdiagramme aufstellen und auswerten',
    [BW(1)]: 'Bedingte Wahrscheinlichkeiten 1: Bedingungen in Worten und Symbolen',
    [BW(2)]: 'Bedingte Wahrscheinlichkeiten 2: Baumdiagramme bei Unabhängigkeit',
    [BW(3)]: 'Bedingte Wahrscheinlichkeiten 3: Baumdiagramme interpretieren',
    [BW(4)]: 'Bedingte Wahrscheinlichkeiten 4: Vier-Felder-Tafeln vervollständigen',
    [BW(5)]: 'Bedingte Wahrscheinlichkeiten 5: Vier-Felder-Tafeln interpretieren',
    [BW(6)]: 'Bedingte Wahrscheinlichkeiten 6: Baum oder Tafel zum Text aufstellen',
    [BW(7)]: 'Bedingte Wahrscheinlichkeiten 7: Komplexe Sachverhalte',
  },
});
