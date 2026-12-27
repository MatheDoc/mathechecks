# Rente mit 34 (Nachspielzeit, Stufe „Abpfiff“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, Plan in `docs/plattform/nachspielzeit-kapitelplan.md`, gebaut am 2026-12-26, zweiter Teil am 2026-12-27 neu, vom Autor noch nicht gesichtet. Checks: Rentenrechnung 02, 03, 01. Läuft auf dem Baustein `../../kapitel-baustein/`, Formelblatt, Zahlungsleiste und Bilder kommen aus `../../nachspielzeit-gemeinsam/`.

## Ablauf

1. Person wählen (Turnerin Mila, Schlagersänger Rudi, Torwart Henk; Schlüssel `mila`, `rudi`, `henk`). Alle sind 34 und hören auf.
2. **Rente (Barwert):** Aus dem Ersparten wird eine Rente. Vier Fragen zur Wunschrente: Sie ist zu hoch, das Konto ist viel zu früh leer. Onkel Ralle rät falsch, dann **Entscheidung 1**: Welche Rente reicht für die ganze Zeit?
3. **Ereignis:** Ein Werbevertrag läuft weiter, das Geld wird für einen Traum gespart (Weltreise, Wohnmobil, Boot). Drei Fragen, dann **Entscheidung 2 (Endwert)**: Wie viel ist am Ende des Vertrags da?
4. Bilanz.

| Merkmal | Möglichkeiten |
|---|---|
| `rente` | Rente zu `neujahr` (vorschüssig, erste Zahlung heute) oder `silvester` (nachschüssig) |
| `werbung` | Werbegeld zu `neujahr` oder `silvester`, unabhängig von der Rente |

Nach der Laufzeit und nach der Rentenhöhe wird in **jeder** Partie umgestellt (Vorgabe des Autors): Frage 3 und Entscheidung 1. Die vereinbarte Rente im zweiten Teil ist die passende, etwas abgerundet, unabhängig von Entscheidung 1.

End- und Barwert sind gemischt (Autor, 2026-12-27): Das Formelblatt zeigt immer beide Formeln, welche passt, entscheidet man selbst.

## Fragen

Fünf kleine und zwei große. Alle bis auf Frage 3 haben zwei Fassungen.

| Nr. | Art | Inhalt |
|---|---|---|
| 1 | klein | was der Wunsch zusammen kostet oder wie lange das Geld ohne Zinsen reicht |
| 2 | klein | Zinsen im ersten Jahr oder Kontostand danach |
| 3 | groß | wie viele Jahre das Geld mit Zinsen reicht (immer) |
| 4 | klein | Alter, wenn das Konto leer ist (auf ein Jahr genau), oder wie viele Jahre fehlen |
| 5 | klein | alles Werbegeld zusammen oder wann der Traum ohne Zinsen bezahlt wäre |
| 6 | groß | wann das Gesparte für den Traum reicht oder welche Zahlung für einen früheren Zeitpunkt nötig wäre (Endwert, nach $n$ oder $r$) |
| 7 | klein | Kontostand ein Jahr später oder die Zinsen in diesem Jahr |

## Lauf

Im ersten Lauf zeigen Säulen den Kontostand Jahr für Jahr, rechts wächst, was ausgezahlt wurde, unten das eingesetzte Geld, darüber die Zinsen. Im zweiten ist jede Zahlung der Firma eine eigene Säule und wächst für sich weiter, rechts liegen alle zusammen neben der Zusage. Beide Läufe kommen aus `../../nachspielzeit-gemeinsam/rentenlauf.js`.

## Wertung

Entscheidungen: höchstens 0,2 % neben der Lösung sehr gut, höchstens 5 % brauchbar, sonst daneben. Höchstens 650 Punkte, schlechtester Durchgang −450.

- 0 Punkte bringen: Ralles Rat, der Wunsch, nur die Zinsen, die Endwertformel (Entscheidung 1); Ralles Rat, der Barwert, der Preis des Traums, ein Jahr zu wenig (Entscheidung 2).
- Den Zahltag verwechselt: 50 Punkte, weil der Unterschied nur ein Jahr Zinsen ist (2 bis 4,5 %). Der Bericht nennt den Fehler.
- Schätzen: Der beste feste Anteil an einer naheliegenden Größe bringt im Mittel höchstens 41 Punkte.

## Zahlen

`ziehe` verwirft, bis die naheliegenden Fehler außerhalb der Wertung liegen. Je Person und Fall ergaben 500 Partien mindestens 499 verschiedene Zahlensätze. Vereinfacht: ohne Steuern, eine Bank, ein Zinssatz.

## Prüfen

- `pruefe_logik.js` (Deno, Ausgabedatei als Angabe), danach `pruefe_logik.py` mit dieser Datei. Python bezieht jede Zahlung einzeln auf heute, lässt die Konten Jahr für Jahr laufen, sucht Laufzeit und Zahlung durch Einschachteln und rechnet jede Gleichung der Rechenwege nach.
- `../../nachspielzeit-gemeinsam/pruefe_formelblatt.js`
- Oberfläche: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/nachspielzeit-1/rente34`
