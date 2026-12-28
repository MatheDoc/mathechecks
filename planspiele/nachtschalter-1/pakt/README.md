# Der Pakt (Nachtschalter, Stufe „Untergeschoss“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, gebaut am 2026-12-27, vom Autor noch nicht gesichtet. Checks: Tilgungsrechnung 01, 02, 04, 05. Aufbau, gemeinsame Dateien und Prüfung stehen in `../README.md`.

## Ablauf

1. Auswahl: Geisterbahn, Geisterschiff, Spukschloss; Schlüssel `bahn`, `schiff`, `schloss`.
2. Phisto bietet einen Kredit an. **Entscheidung 1**: Welche Annuität tilgt ihn genau in der Laufzeit?
3. Der Tilgungsplan hat Brandlöcher, und die Kundschaft will aus dem Pakt heraus. **Entscheidung 2**: Wie viel ist heute noch offen?
4. Bilanz.

Wechselnder Fall: `lesbar`: Von der letzten Zeile sind nur die `zinsen` oder nur die `tilgung` übrig.

## Fragen

| Nr. | Art | Inhalt |
|---|---|---|
| 1 | klein | Zinsen im ersten Jahr |
| 2 | klein | Tilgung im ersten Jahr oder Restschuld danach |
| 3 | groß | falsche Zeilen in einem Tilgungsplan antippen |
| 4 | klein | nur Zinsen zahlen oder gar nichts zahlen |
| 5 | klein | Tilgung oder Zinsen des letzten Jahres aus der Annuität |
| 6 | groß | Restschuld am Anfang des Jahres aus den Zinsen |
| 7 | klein | Summe der Zahlungen oder Tilgung im nächsten Jahr |
| 8 | klein | Zahl der Zahlungen, die wegfallen |

Wo „oder“ steht, wechselt die Frage von Partie zu Partie.

## Wertung

Höchstens 0,2 % neben der Lösung ist sehr gut. Brauchbar ist in Entscheidung 1 höchstens 5 %, in Entscheidung 2 höchstens 2 % daneben, weil die typischen Fehler dort dicht liegen. Höchstens 700 Punkte, schlechtester Durchgang −500.

- 0 Punkte bringen in Entscheidung 1 Phistos Rat, der Kredit ohne Zinsen verteilt, nur Zinsen und einmal Zinsen; in Entscheidung 2 alle offenen Zahlungen, Anfang statt Ende, ganze Annuität getilgt und gleichmäßige Tilgung. `ziehe` verwirft Zahlensätze, bei denen einer dieser Werte in die Wertung fiele.
- Schätzen: Ein fester Anteil an einer naheliegenden Größe bringt im Mittel höchstens 53 von 100 Punkten.
