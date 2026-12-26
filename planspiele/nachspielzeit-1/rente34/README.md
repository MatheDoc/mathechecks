# Rente mit 34 (Nachspielzeit, Stufe „Abpfiff“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, Plan in `docs/plattform/nachspielzeit-kapitelplan.md`, gebaut am 2026-12-26, vom Autor noch nicht gesichtet. Checks: Rentenrechnung 02, 03, 06. Läuft auf dem Baustein `../../kapitel-baustein/`, Formelblatt, Zahlungsleiste und Bilder kommen aus `../../nachspielzeit-gemeinsam/`.

## Ablauf

1. Person wählen (Turnerin Mila, Schlagersänger Rudi, Torwart Henk; Schlüssel `mila`, `rudi`, `henk`). Alle sind 34 und hören auf.
2. Aus dem Ersparten wird eine Rente. Vier Fragen zur Wunschrente: Sie ist zu hoch, das Konto ist viel zu früh leer. Onkel Ralle rät falsch, dann **Entscheidung 1**: Welche Rente reicht für die ganze Zeit?
3. **Ereignis:** Eine Firma will ihren Werbevertrag mit einem Betrag ablösen. Drei Fragen zum Angebot, dann **Entscheidung 2**: Ab welchem Betrag wird angenommen?
4. Bilanz.

| Merkmal | Möglichkeiten |
|---|---|
| `rente` | Rente zu `neujahr` (vorschüssig, erste Zahlung heute) oder `silvester` (nachschüssig) |
| `werbung` | Werbegeld zu `neujahr` oder `silvester`, unabhängig von der Rente |

Nach der Laufzeit und nach der Rentenhöhe wird in **jeder** Partie umgestellt (Vorgabe des Autors): Frage 3 und Entscheidung 1. Die vereinbarte Rente im zweiten Teil ist die passende, etwas abgerundet, unabhängig von Entscheidung 1.

## Fragen

Fünf kleine und zwei große. Alle bis auf Frage 3 haben zwei Fassungen.

| Nr. | Art | Inhalt |
|---|---|---|
| 1 | klein | was der Wunsch zusammen kostet oder wie lange das Geld ohne Zinsen reicht |
| 2 | klein | Zinsen im ersten Jahr oder Kontostand danach |
| 3 | groß | wie viele Jahre das Geld mit Zinsen reicht (immer) |
| 4 | klein | Alter, wenn das Konto leer ist (auf ein Jahr genau), oder wie viele Jahre fehlen |
| 5 | klein | Rente und Werbegeld zusammen oder was damit zum Wunsch fehlt |
| 6 | groß | was das Angebot an Rente im Jahr bringt oder wie viele Jahre Werbegeld es ersetzt |
| 7 | klein | eine einzelne Zahlung der Firma auf heute bezogen |

## Lauf

Säulen zeigen den Kontostand Jahr für Jahr, rechts wächst, was ausgezahlt wurde, unten das eingesetzte Geld, darüber die Zinsen. Im zweiten Lauf ist es die Probe: Die Grenze wird angelegt und zahlt das Werbegeld aus. Reicht sie genau, sind Vertrag und Ablösung gleich gut.

## Wertung

Entscheidungen: höchstens 1 % neben der Lösung sehr gut, höchstens 5 % brauchbar, sonst daneben. Höchstens 650 Punkte, schlechtester Durchgang −450.

- 0 Punkte bringen: Ralles Rat, der Wunsch, nur die Zinsen, die Endwertformel (Entscheidung 1); Ralles Rat, das Angebot, der Endwert, ein Jahr zu wenig (Entscheidung 2).
- Den Zahltag verwechselt: 50 Punkte, weil der Unterschied nur ein Jahr Zinsen ist (2 bis 4,5 %). Der Bericht nennt den Fehler.
- Schätzen: Der beste feste Anteil an einer naheliegenden Größe bringt im Mittel höchstens 44 Punkte.

## Zahlen

`ziehe` verwirft, bis die naheliegenden Fehler außerhalb der Wertung liegen. Je Person und Fall ergaben 500 Partien mindestens 499 verschiedene Zahlensätze. Vereinfacht: ohne Steuern, eine Bank, ein Zinssatz.

## Prüfen

- `pruefe_logik.js` (Deno, Ausgabedatei als Angabe), danach `pruefe_logik.py` mit dieser Datei. Python bezieht jede Zahlung einzeln auf heute, lässt die Konten Jahr für Jahr laufen, sucht Laufzeit und Zahlung durch Einschachteln und rechnet jede Gleichung der Rechenwege nach.
- `../../nachspielzeit-gemeinsam/pruefe_formelblatt.js`
- Oberfläche: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/nachspielzeit-1/rente34`
