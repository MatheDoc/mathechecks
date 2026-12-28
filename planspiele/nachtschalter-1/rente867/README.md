# Rente mit 867 (Nachtschalter, Stufe „Kurhaus Nebelbad“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, gebaut am 2026-12-27, vom Autor noch nicht gesichtet. Checks: Rentenrechnung 01, 02, 03. Aufbau, gemeinsame Dateien und Prüfung stehen in `../README.md`.

## Ablauf

1. Auswahl: Schlossgespenst, Werwolf, Hexe; Schlüssel `gespenst`, `werwolf`, `hexe`.
2. Jahrzehntelang wurde zu Silvester gespart. **Entscheidung 1**: Welche gleichbleibende Rente gibt der Topf her?
3. Das Kurhaus wird teurer und will das Geld zum anderen Zahltag. **Entscheidung 2**: Wie viel muss heute insgesamt im Topf sein?
4. Bilanz.

Wechselnder Fall: `zahltag`: Rente zuerst zu `silvester` (nachschüssig) oder zu `neujahr` (vorschüssig); nach dem Ereignis ist es der andere Zahltag.

## Fragen

| Nr. | Art | Inhalt |
|---|---|---|
| 1 | klein | Summe der Einzahlungen oder Endwert der ersten Einzahlung |
| 2 | klein | Rentenendwert |
| 3 | groß | nötige Einzahlung für ein Ziel oder Dauer einer Wunschrente |
| 4 | klein | Zinsen eines Jahres oder Zinsen insgesamt |
| 5 | klein | Rest im Topf (Rentenbarwert) |
| 6 | groß | Dauer zum neuen Preis oder Rente ohne Zuschuss |
| 7 | klein | Preiserhöhung in Euro oder Prozent |
| 8 | klein | neuer Preis im Monat |

Wo „oder“ steht, wechselt die Frage von Partie zu Partie.

## Wertung

Höchstens 0,2 % neben der Lösung ist sehr gut, höchstens 5 % brauchbar. Wer nur den Zahltag verwechselt, bekommt brauchbar. Höchstens 650 Punkte, schlechtester Durchgang −450.

- 0 Punkte bringen in Entscheidung 1 Topf geteilt durch Jahre, die alte Einzahlung und die Endwertformel; in Entscheidung 2 Preis mal Jahre, der vorhandene Betrag, der alte Preis ohne Zinsen und der Endwert. `ziehe` verwirft Zahlensätze, bei denen einer dieser Werte in die Wertung fiele.
- Schätzen: Ein fester Anteil an einer naheliegenden Größe bringt im Mittel höchstens 33 von 100 Punkten.
