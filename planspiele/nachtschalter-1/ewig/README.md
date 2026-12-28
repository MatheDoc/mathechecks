# Ewig ist lang (Nachtschalter, Stufe „Kurhaus Nebelbad“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, gebaut am 2026-12-27, vom Autor noch nicht gesichtet. Checks: Rentenrechnung 04, 05, 06. Aufbau, gemeinsame Dateien und Prüfung stehen in `../README.md`.

## Ablauf

1. Auswahl: dieselben drei wie in „Rente mit 867“, die Karten nennen den Topf.
2. Am Ende der Rente soll noch etwas übrig sein. **Entscheidung 1**: Wie viel darf jedes Jahr entnommen werden?
3. Phisto will einen alten Rentenvertrag kaufen. **Entscheidung 2**: Ab welchem Betrag lohnt sich der Verkauf?
4. Bilanz.

Wechselnder Fall: `rente`: Der Vertrag läuft für immer (`ewig`) oder einige Jahre (`befristet`).

## Fragen

| Nr. | Art | Inhalt |
|---|---|---|
| 1 | klein | Topf nach einer Entnahme oder verfügbarer Betrag ohne Zinsen |
| 2 | klein | Topf ohne Entnahme |
| 3 | groß | Kapitalaufbau: Endstand oder nötige Einzahlung |
| 4 | klein | nur die Zinsen entnehmen |
| 5 | klein | Vergleichsfall ohne Ende oder Summe der Auszahlungen |
| 6 | groß | Wie lange reicht Phistos Angebot? |
| 7 | klein | Zinsen auf das Angebot oder Abstand zur Rente |
| 8 | klein | Wert der nächsten Zahlung heute |

Wo „oder“ steht, wechselt die Frage von Partie zu Partie.

## Wertung

Höchstens 0,2 % neben der Lösung ist sehr gut, höchstens 5 % brauchbar. Höchstens 700 Punkte, schlechtester Durchgang −500.

- 0 Punkte bringen in Entscheidung 1 Unterschied geteilt durch Jahre, nur die Zinsen, der vergessene und der ohne Zinsen abgezogene Rest; in Entscheidung 2 Phistos Angebot. `ziehe` verwirft Zahlensätze, bei denen einer dieser Werte in die Wertung fiele.
- Schätzen: Ein fester Anteil an einer naheliegenden Größe bringt im Mittel höchstens 13 von 100 Punkten.
