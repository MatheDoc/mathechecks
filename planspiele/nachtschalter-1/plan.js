'use strict';
/* Stufen und Kapitel von Nachtschalter (docs/plattform/nachtschalter-kapitelplan.md). Der key eines Kapitels ist zugleich sein Ordner und ändert sich nie: Daran hängt der gespeicherte Stand. */
const ZZ = n => 'finanzmathematik__zinseszinsrechnung__0' + n, RR = n => 'finanzmathematik__rentenrechnung__0' + n, TR = n => 'finanzmathematik__tilgungsrechnung__0' + n;
const SPIEL = Spiel({
  key: 'nachtschalter-1', marke: 'Nacht<i>schalter</i>', titel: 'Nacht<i>schalter</i>', gebiet: 'Finanzmathematik', guthaben: 500,
  text: 'Das Bankhaus Ewig & Erben öffnet, wenn andere schließen. Hier haben Vampire, Mumien und Drachen ihr Konto, und sie haben vor allem eins: Zeit. Du bist die neue Nachtschicht. Rechne nach, bevor es Herr Phisto tut.',
  stufen: [
    { name: 'Schalterhalle', thema: 'Ein Betrag und sehr viele Jahre: Was machen die Zinsen daraus?', kapitel: [
      { key: 'wecken', title: 'Bitte wecken', kurz: 'Die Kundschaft legt sich schlafen, bis das Geld reicht. Auf wann stellst du den Wecker?', checks: [ZZ(1), ZZ(2), ZZ(3)] },
      { key: 'portraet', title: 'Das Porträt', kurz: 'Alle bieten für dasselbe Bild, aber jeder zahlt zu einer anderen Zeit. Wer bietet am meisten?', checks: [ZZ(4), ZZ(2), ZZ(1)] },
    ] },
    { name: 'Kurhaus Nebelbad', thema: 'Jedes Jahr eine Zahlung: Wie lange reicht der Topf?', kapitel: [
      { key: 'rente867', title: 'Rente mit 867', kurz: 'Nach ein paar Jahrhunderten Dienst ist Schluss. Welche Rente gibt das Ersparte her?', checks: [RR(1), RR(2), RR(3)] },
      { key: 'ewig', title: 'Ewig ist lang', kurz: 'Am Ende soll noch etwas übrig sein. Und was ist eine Rente wert, die nie aufhört?', checks: [RR(4), RR(5), RR(6)] },
    ] },
    { name: 'Untergeschoss', thema: 'Ein Pakt mit Herrn Phisto: Wann sind die Schulden weg?', kapitel: [
      { key: 'pakt', title: 'Der Pakt', kurz: 'Vor der Unterschrift wird gerechnet. Und nachher auch, denn der Tilgungsplan hat Brandlöcher.', checks: [TR(1), TR(2), TR(4), TR(5)] },
      { key: 'cent', title: 'Auf den Cent', kurz: 'Ein Schatz, ein neuer Zinssatz und eine letzte Zahlung. Fehlt ein Cent, gewinnt Phisto.', checks: [TR(3), TR(6), TR(7)] },
    ] },
  ],
  /* Texte der Links ins Training */
  checks: {
    [ZZ(1)]: 'Zinseszinsrechnung 1: Zinseszinsformel umformen',
    [ZZ(2)]: 'Zinseszinsrechnung 2: Zinseszins im Sachkontext',
    [ZZ(3)]: 'Zinseszinsrechnung 3: Zinssatzwechsel',
    [ZZ(4)]: 'Zinseszinsrechnung 4: Kapitalvergleich',
    [RR(1)]: 'Rentenrechnung 1: Rentenendwertformel umformen',
    [RR(2)]: 'Rentenrechnung 2: Rentenbarwertformel umformen',
    [RR(3)]: 'Rentenrechnung 3: Rente im Sachkontext',
    [RR(4)]: 'Rentenrechnung 4: Kapitalauf- und -abbau',
    [RR(5)]: 'Rentenrechnung 5: Kapitalauf- und -abbau im Sachkontext',
    [RR(6)]: 'Rentenrechnung 6: Kapitalvergleich mit Renten',
    [TR(1)]: 'Tilgungsrechnung 1: Tilgungsplan aufstellen',
    [TR(2)]: 'Tilgungsrechnung 2: Annuitätenformeln umformen',
    [TR(3)]: 'Tilgungsrechnung 3: Restschuldformel und letzte Annuität',
    [TR(4)]: 'Tilgungsrechnung 4: Darlehen im Sachkontext',
    [TR(5)]: 'Tilgungsrechnung 5: Tilgungsplan vervollständigen',
    [TR(6)]: 'Tilgungsrechnung 6: Zinssatzwechsel im Darlehen',
    [TR(7)]: 'Tilgungsrechnung 7: Sondertilgung und Tilgungspause',
  },
});
