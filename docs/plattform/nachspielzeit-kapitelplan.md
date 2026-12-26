# Kapitelplan Nachspielzeit (Finanzmathematik)

Stand 2026-12-26. Szenario und Grad an Realismus hat der Autor bestätigt; Kapitel, Figuren und Zahlen sind ein Entwurf von Claude, noch nicht abgestimmt. Nichts gebaut. Regeln der Kapitel: `spiele-kapitelmuster.md`. Das zweite Spiel zur Finanzmathematik auf erhöhtem Niveau ist zurückgestellt: `nachtschalter-kapitelplan.md`.

ZZ = `finanzmathematik__zinseszinsrechnung__NN`, RR = `finanzmathematik__rentenrechnung__NN`, TR = `finanzmathematik__tilgungsrechnung__NN`.

## Idee

Du fängst in der Agentur Nachspielzeit an. Sie kümmert sich um das Geld von Leuten mit kurzer Karriere: Mit 20 kommt viel, mit 34 ist Schluss, danach sind noch Jahrzehnte zu bezahlen. Keine echten Personen, Vereine oder Marken.

Der Humor kommt aus den Leuten und der Lage, nie aus dem Fachinhalt. Verträge, Kontoauszüge und Tilgungspläne sehen aus wie echte.

## Figuren

| Figur | Rolle |
|---|---|
| Die Chefin | leitet die Agentur, hat ihr erstes eigenes Vermögen selbst verloren und redet offen darüber |
| Der Kollege aus der Buchhaltung | gibt den Tipp und die Beratung |
| Onkel Ralle | selbst ernannter Berater der Familie, rechnet „aus dem Bauch“. Vor jeder Entscheidung schlägt er den Wert vor, der aus dem naheliegenden Fehler folgt. Er meint es gut |

## Anforderungsniveau

Zielgruppe ist die Fachhochschulreife (Autor, 2026-12-26), etwas unter Deadstock und Außenposten.

- **Eine Entscheidung, eine Formel.** Jeder Zwischenwert ist vorher eine eigene Frage und steht dann im Notizblock.
- **Sechs bis sieben Fragen je Kapitel,** höchstens zwei große, dazwischen immer eine leichte.
- **Formelzettel** links bei den Unterlagen, je Stufe mit deren Formeln. Er sagt nicht, welche passt.
- **Nach der Laufzeit** wird nur in Fragen aufgelöst, nicht in Entscheidungen.
- **Zahlungsweise** steht ausdrücklich da („jedes Jahr zu Silvester“).

## Drei Stufen, sechs Kapitel, je zwei Entscheidungen

| Stufe | Kapitel | Entscheidung 1 | Ereignis → Entscheidung 2 | Checks |
|---|---|---|---|---|
| Anpfiff | Das Handgeld | Wie viel davon muss heute weggelegt werden, damit am Karriereende genug da ist? | Die Bank ändert den Zinssatz → Welche Summe sagst du jetzt für das Karriereende zu? | ZZ 01, 02, 03 |
| | Zwei Verträge | Klub B zahlt später mehr: Wie viel muss Klub A sofort mindestens bieten? | Klub A kann nur einen Teil sofort zahlen → Welche Restzahlung verlangst du? | ZZ 04, 02 |
| Abpfiff | Rente mit 34 | Wie viel muss jedes Jahr gespart werden? | Die Karriere ist vorbei → Welche Jahresrente sagst du zu? | RR 01, 02, 03 |
| | Das muss reichen | Jedes Jahr wird ein fester Betrag entnommen: Welches Restguthaben sagst du für das Ende zu? | Der Werbepartner will seine Jahreszahlungen auf einmal ablösen → Ab welchem Betrag nimmst du an? | RR 04, 05, 06 |
| Das zweite Leben | Die Eröffnung | Welche Jahreszahlung unterschreibst du, damit der Kredit pünktlich getilgt ist? | Kaffee über dem Tilgungsplan, und jemand will den Kredit vorzeitig ablösen → Wie hoch ist die Ablösesumme? | TR 01, 02, 04, 05 |
| | Verlängerung | Die Zinsbindung endet: Welche neue Jahreszahlung hält das Vertragsende? | Ein sehr gutes oder ein schlechtes Jahr → Wie viel ist ab jetzt jedes Jahr zu zahlen? | TR 03, 06, 07 |

Alle 17 Checks kommen vor. Alle Entscheidungen verlangen eine Zahl. Letzte Frage des Spiels: Wie hoch ist die letzte Zahlung auf den Cent (Rundungsdifferenz, TR 03)?

## Wechselnde Fälle

| Kapitel | Was wechselt |
|---|---|
| Das Handgeld | Zinssatz steigt oder fällt |
| Zwei Verträge | das nominell höhere Angebot ist besser oder schlechter |
| Rente mit 34 | Zahlung zu Neujahr (vorschüssig) oder zu Silvester (nachschüssig), beim Sparen und bei der Rente unabhängig |
| Das muss reichen | Entnahme größer oder kleiner als die Zinsen |
| Die Eröffnung | welche Felder der Kaffee verdeckt; höchstens ein Schritt rückwärts |
| Verlängerung | neuer Zinssatz höher oder niedriger; Sondertilgung oder Tilgungspause; letzte Zahlung etwas höher oder niedriger |

## Beispielzahlen (in Python nachgerechnet)

| Entscheidung | Rechnung | Onkel Ralle |
|---|---|---|
| Weglegen | 200 000 € in 12 Jahren bei 3 %: 140 275,98 € | 12 · 3 % = 36 % abgezogen: 128 000 € |
| Neue Zusage | nach 5 Jahren (162 618,30 €) nur noch 1,5 %, weitere 7 Jahre: 180 481,10 € | „bleibt bei 200 000 €“; alles mit 1,5 %: 167 716,51 € |
| Angebot | 150 000 € sofort und 300 000 € in 5 Jahren bei 4 %: 396 578,13 € | addiert: 450 000 € |
| Restzahlung | Klub A zahlt 350 000 € sofort, Rest in 3 Jahren bei 4 %: 52 394,06 € | 46 578,13 € |
| Sparrate | 600 000 € in 10 Jahren bei 3 %: 52 338,30 € zu Silvester, 50 813,89 € zu Neujahr | durch 10 geteilt: 60 000 € |
| Jahresrente | aus 600 000 € über 40 Jahre bei 3 %: 25 957,43 € zu Silvester, 25 201,39 € zu Neujahr | durch 40 geteilt: 15 000 € |
| Restguthaben | 500 000 € bei 3 %, 20 Jahre lang 25 000 € zu Silvester entnommen: 231 296,26 € | „nichts mehr übrig“: 0 € |
| Werbevertrag | 8 Jahre lang 12 000 € bei 3 %: 84 236,31 € (Silvester) | addiert: 96 000 € |
| Jahreszahlung | 300 000 € bei 5 % über 15 Jahre: 28 902,69 € | Kredit durch 15 plus erste Zinsen: 35 000 € |
| Ablösesumme | Restschuld nach 5 Jahren: 223 178,86 € | 10 offene Raten: 289 026,90 € |
| Zinsbindung | 223 178,86 € über 10 Jahre bei 3,5 %: 26 835,33 € | „bleibt bei 28 902,69 €“ |
| Sehr gutes Jahr | nach weiteren 3 Jahren 164 085,82 €, davon 40 000 € getilgt, 7 Jahre: 20 293,55 € | 40 000 : 7 weniger: 21 121,04 € |
| Schlechtes Jahr | ein Jahr nur Zinsen, dann 6 statt 7 Jahre: 30 793,69 € | weiter 26 835,33 € |

Bedingungen für die Ziehung:

- „Sehr gut“ höchstens 1 %, „brauchbar“ höchstens 5 % neben der Lösung. Ralles Wert muss mehr als 5 % danebenliegen, sonst neu ziehen; im Beispiel „Sehr gutes Jahr“ (4,1 %) ist das noch nicht der Fall.
- Neujahr und Silvester liegen nur 2 bis 5 % auseinander: Wer nur den Zahltag verwechselt, bekommt „brauchbar“.
- Die letzte Restschuld steht auf dem Kontoauszug, weil Formel und gerundeter Plan sonst um ein bis zwei Cent abweichen.

## Auswahlobjekte

| Stufe | Objekte | Größenordnung |
|---|---|---|
| Anpfiff | E-Sportler, Rapper, Fußballerin | kleines, mittleres, großes Handgeld bzw. Vorschuss. „Klub“ heißt je nach Wahl Team, Label oder Verein |
| Abpfiff | Turnerin, Schlagersänger, Torwart | kleine, mittlere, große Rücklage |
| Das zweite Leben | Café, Fitnessstudio, Hotel | 60 000 €, 300 000 €, 3 000 000 € Kredit |

## Orte und Läufe

| Stufe | Ort | Lauf |
|---|---|---|
| Anpfiff | Vertragszimmer mit Blick auf die beleuchtete Bühne | Saison für Saison läuft durch, das Guthaben wächst als Kurve, daneben blass die Gerade ohne Zinseszins |
| Abpfiff | leere Tribüne am Morgen danach | Jede Rate ist eine eigene Säule und wächst für sich weiter, zusammen ergeben sie den Rentenendwert |
| Das zweite Leben | eigener Laden an einer Straßenecke | Jede Jahreszahlung teilt sich in Zinsen und Tilgung; mit jeder Tilgung gehört ein weiteres Stück des Ladens dir |

## Werkzeuge

- **Taschenrechner** aus dem Baustein, erweitert um `log` mit Basis (Vorschlag), weil die Plattform $\log_a(b)$ schreibt.
- **Zeitstrahl** (neu, Stufen 1 und 2): Zahlungen eintragen, Stichtag wählen. Die Zahl der Jahre trägt man selbst ein.
- **Tilgungsplan** (neu, Stufe 3): nimmt nur Werte an, die man selbst gerechnet hat.

Alle drei werden so gebaut, dass Nachtschalter sie später nutzen kann.

## Reihenfolge

1. **Das Handgeld** mit dem Spielrahmen.
2. **Die Eröffnung** als Prüfstein für den Tilgungsplan.
3. Zwei Verträge, Rente mit 34, Das muss reichen, Verlängerung.

## Offen

- Vereinfachungen, einmal offen im Spiel benannt: feste Zinssätze, keine Steuern, keine Inflation, keine Vorfälligkeitsentschädigung bei der Ablösung.
- Abgleich mit den Musterprüfungen steht aus (in der Cloud-Umgebung nicht vorhanden).
- Namen der Figuren.
