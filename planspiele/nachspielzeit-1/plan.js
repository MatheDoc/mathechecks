'use strict';
/* Stufen und Kapitel von Nachspielzeit (docs/plattform/nachspielzeit-kapitelplan.md). Der key eines Kapitels ist zugleich sein Ordner und ändert sich nie:
   Daran hängt der gespeicherte Stand. folgt: true kündigt ein Kapitel nur an; ist es gebaut, fällt die Angabe weg. */
const ZZ = n => 'finanzmathematik__zinseszinsrechnung__0' + n, RR = n => 'finanzmathematik__rentenrechnung__0' + n, TR = n => 'finanzmathematik__tilgungsrechnung__0' + n;
const SPIEL = Spiel({
  key: 'nachspielzeit-1', marke: 'Nachspiel<i>zeit</i>', titel: 'Nachspiel<i>zeit</i>', gebiet: 'Finanzmathematik', guthaben: 500,
  text: 'Du fängst in einer Agentur an, die sich um das Geld von Leuten mit kurzer Karriere kümmert. Mit 20 kommt viel auf einmal, mit 34 ist Schluss, und danach sind noch 50 Jahre zu bezahlen. Du rechnest aus, was heute weggelegt werden muss, damit es dann reicht.',
  stufen: [
    { name: 'Anpfiff', thema: 'Ein Betrag und viele Jahre: Was machen die Zinsen daraus?', kapitel: [
      { key: 'handgeld', title: 'Das Handgeld', kurz: 'So viel Geld auf einmal gab es noch nie. Wie viel davon darf heute weg?', checks: [ZZ(1), ZZ(2), ZZ(3)] },
      { key: 'vertraege', title: 'Zwei Verträge', kurz: 'Der eine zahlt sofort, der andere später mehr. Welcher ist besser?', checks: [ZZ(4), ZZ(2)], folgt: true },
    ] },
    { name: 'Abpfiff', thema: 'Jedes Jahr eine Zahlung: Wie lange trägt das Ersparte?', kapitel: [
      { key: 'laeuft', title: 'Solange es läuft', kurz: 'Jedes gute Jahr geht etwas aufs Konto. Wie viel muss es sein?', checks: [RR(1), RR(3)], folgt: true },
      { key: 'rente34', title: 'Rente mit 34', kurz: 'Das Ersparte wird zur Rente. Welchen Betrag gibt es jedes Jahr?', checks: [RR(2), RR(3), RR(6)], folgt: true },
      { key: 'reichen', title: 'Das muss reichen', kurz: 'Es wird entnommen, und trotzdem gibt es Zinsen. Was bleibt übrig?', checks: [RR(4), RR(5)], folgt: true },
    ] },
    { name: 'Das zweite Leben', thema: 'Ein Laden auf Kredit: Wann gehört er dir ganz?', kapitel: [
      { key: 'eroeffnung', title: 'Die Eröffnung', kurz: 'Der Laden kostet mehr, als da ist. Wie viel Kredit ist drin?', checks: [TR(1), TR(2), TR(4)], folgt: true },
      { key: 'kaffee', title: 'Kaffeeflecken', kurz: 'Der Tilgungsplan ist halb unlesbar. Wie hoch sind die Schulden noch?', checks: [TR(5), TR(1), TR(3)], folgt: true },
      { key: 'verlaengerung', title: 'Verlängerung', kurz: 'Die Bank ändert den Zinssatz. Was kostet das jedes Jahr?', checks: [TR(6), TR(2)], folgt: true },
      { key: 'jahre', title: 'Gute Jahre, schlechte Jahre', kurz: 'Mal ist Geld übrig, mal fehlt es. Was heißt das für den Kredit?', checks: [TR(7), TR(3)], folgt: true },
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
