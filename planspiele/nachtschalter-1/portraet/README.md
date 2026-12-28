# Das Porträt (Nachtschalter, Stufe „Schalterhalle“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, gebaut am 2026-12-27, vom Autor noch nicht gesichtet. Checks: Zinseszinsrechnung 04, 02, 01. Aufbau, gemeinsame Dateien und Prüfung stehen in `../README.md`.

## Ablauf

1. Auswahl: dieselben drei wie in „Bitte wecken“, hier mit ihrem Bild; die Karten nennen deshalb das Gebot des Museums.
2. Ein Museum zahlt sofort, vier Bieter zahlen später. Dann kommt ein Sammler mit zwei Zahlungen. **Entscheidung 1**: Welchen Betrag muss das Museum heute mindestens bieten?
3. Das Museum zieht nach, das Geld ist da. Phisto verspricht dafür einen späteren Betrag. **Entscheidung 2**: Welcher Zinssatz im Jahr steckt dahinter?
4. Bilanz.

Wechselnder Fall: `hoch`: Das Gebot mit der höchsten Summe ist heute das beste (`bestes`) oder weniger wert als das Museum (`schlechtes`).

## Fragen

| Nr. | Art | Inhalt |
|---|---|---|
| 1 | klein | Abstand der höchsten Summe zum Museum |
| 2 | klein | dieses Gebot abzinsen oder das Museumsgeld aufzinsen |
| 3 | groß | Gebote antippen, die heute mehr wert sind |
| 4 | klein | Barwert der ersten Zahlung des Sammlers |
| 5 | klein | Zuwachs in Prozent insgesamt |
| 6 | groß | Dauer bis zum selben Betrag im Bankhaus |
| 7 | klein | Guthaben im Bankhaus oder Rückstand auf Phisto |
| 8 | klein | Zinsen im Bankhaus im ersten Jahr |

Wo „oder“ steht, wechselt die Frage von Partie zu Partie.

## Wertung

Höchstens 0,2 % neben der Lösung ist sehr gut, höchstens 5 % brauchbar. Höchstens 650 Punkte, schlechtester Durchgang −450.

- 0 Punkte bringen in Entscheidung 1 die Summe der Zahlungen, nur eine der Zahlungen, eine falsche Zeit; in Entscheidung 2 Phistos Zuwachs geteilt durch die Jahre und der Zinssatz des Bankhauses. `ziehe` verwirft Zahlensätze, bei denen einer dieser Werte in die Wertung fiele.
- Schätzen: Ein fester Anteil an einer naheliegenden Größe bringt im Mittel höchstens 22 von 100 Punkten.
