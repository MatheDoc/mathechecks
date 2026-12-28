# Auf den Cent (Nachtschalter, Stufe „Untergeschoss“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, gebaut am 2026-12-27, vom Autor noch nicht gesichtet. Checks: Tilgungsrechnung 03, 06, 07. Aufbau, gemeinsame Dateien und Prüfung stehen in `../README.md`.

## Ablauf

1. Auswahl: dieselben drei wie in „Der Pakt“.
2. Ein Schatz taucht auf, der Pakt soll früher enden. **Entscheidung 1**: Wie viel wird sofort getilgt?
3. Die Zinsbindung endet. **Entscheidung 2**: Welche neue Annuität hält das Ende?
4. Bilanz. Sie nennt die letzte Zahlung auf den Cent; gefragt wird nicht danach, damit es bei 4 + 4 Fragen bleibt.

Wechselnder Fall: `zins`: Der neue Zinssatz `steigt` oder `faellt`.

## Fragen

| Nr. | Art | Inhalt |
|---|---|---|
| 1 | klein | Tilgung der nächsten Zahlung oder ein Jahr Tilgungspause |
| 2 | klein | Restschuld ohne Schatz |
| 3 | groß | Schuld, die in der kürzeren Zeit genau getilgt wird |
| 4 | klein | Wirkung einer kleineren Sondertilgung |
| 5 | klein | Restschuld am Ende der Zinsbindung |
| 6 | klein | Zinsen in allen Zahlungen seit dem Schatz |
| 7 | klein | Zinsen im nächsten Jahr mit dem neuen Zinssatz |
| 8 | groß | Restlaufzeit mit der alten Annuität |

Wo „oder“ steht, wechselt die Frage von Partie zu Partie.

## Wertung

Höchstens 0,2 % neben der Lösung ist sehr gut, höchstens 5 % brauchbar. Höchstens 700 Punkte, schlechtester Durchgang −500.

- 0 Punkte bringen in Entscheidung 1 Phistos Rat, die neue Schuld statt des Unterschieds, der Anteil nach Jahren und die abgezinsten gesparten Zahlungen; in Entscheidung 2 Phistos Rat, die alte Annuität, der Dreisatz mit den Zinssätzen und die alte Schuld. `ziehe` verwirft Zahlensätze, bei denen einer dieser Werte in die Wertung fiele.
- Schätzen: Ein fester Anteil an einer naheliegenden Größe bringt im Mittel höchstens 54 von 100 Punkten.
