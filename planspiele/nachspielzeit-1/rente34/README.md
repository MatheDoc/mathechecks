# Rente mit 34 (Nachspielzeit, Stufe „Abpfiff“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, Plan in `docs/plattform/nachspielzeit-kapitelplan.md`, gebaut am 2026-12-26, zweiter Teil am 2026-12-27 neu (Angebotsvergleich, Wunsch des Autors), vom Autor noch nicht gesichtet. Checks: Rentenrechnung 02, 06, 01. Läuft auf dem Baustein `../../kapitel-baustein/`, Formelblatt, Zeitstrahl und Bilder kommen aus `../../nachspielzeit-gemeinsam/`.

## Ablauf

1. Person wählen (Turnerin Mila, Schlagersänger Rudi, Torwart Henk; Schlüssel `mila`, `rudi`, `henk`). Alle sind 34 und hören auf.
2. **Rente (Barwert):** Aus dem Ersparten wird eine Rente. Vier Fragen: Welche Rente reicht für die ganze Zeit? Sie ist der Person zu niedrig, sie bleibt beim Wunsch und arbeitet lieber später wieder. Onkel Ralle rät falsch, dann **Entscheidung 1**: Nach wie vielen Jahren ist das Konto leer?
3. **Ereignis:** Drei Firmen wollen mit der Person werben, das Geld wird bis zum Jahr M gespart. Zwei Angebote liegen auf dem Tisch: eine jährliche Zahlung, die erst nach zwei bis fünf Jahren beginnt, und zwei einzelne Zahlungen (Zinseszins). Vier Fragen vergleichen sie am Ende von Jahr M. Die Person möchte aber zur dritten Firma, die noch keinen Betrag nennt. Dann **Entscheidung 2 (Endwert)**: Wie viel muss diese im Jahr zahlen, damit sie mit dem besseren Angebot mithält?
4. Bilanz.

| Merkmal | Möglichkeiten |
|---|---|
| `rente` | Rente zu `neujahr` (vorschüssig, erste Zahlung heute) oder `silvester` (nachschüssig) |
| `werbung` | jährliche Zahlungen der Firmen zu `neujahr` oder `silvester`, unabhängig von der Rente |
| `bestes` | das bessere der beiden Angebote: `jaehrlich` oder `einzeln` |

Nach der Rentenhöhe und nach der Laufzeit wird in **jeder** Partie umgestellt (Vorgabe des Autors): Frage 3 und Entscheidung 1. Die längste Umformung ist seit 2026-12-27 die Entscheidung, damit sie nicht wie in „Solange es läuft“ wieder nach der Zahlung fragt. Auch Entscheidung 2 verlangt ein Umstellen.

Verglichen wird am Ende und nicht heute: Die später beginnende Rente braucht so nur die richtige Zahl der Zahlungen, kein zusätzliches Abzinsen, und „Zwei Verträge“ vergleicht schon Werte von heute.

End- und Barwert sind gemischt (Autor, 2026-12-27): Das Formelblatt zeigt immer beide Formeln, welche passt, entscheidet man selbst.

## Fragen

Sechs kleine und zwei große. Die Fragen 1, 2 und 4 haben zwei Fassungen.

| Nr. | Art | Inhalt |
|---|---|---|
| 1 | klein | der Wunsch im Monat oder die Zinsen im ersten Jahr, wenn nichts ausgezahlt wird |
| 2 | klein | Zinsen im ersten Jahr mit Auszahlung oder Kontostand danach |
| 3 | groß | welche Rente für die ganze Zeit reicht (Barwert, nach $r$) |
| 4 | klein | was zum Wunsch fehlt oder wie viel Prozent vom Wunsch es sind |
| 5 | klein | was die zwei einzelnen Zahlungen am Ende wert sind (Zinseszins) |
| 6 | groß | was die später beginnende jährliche Zahlung am Ende wert ist (Endwert, Zahlungen zählen) |
| 7 | klein | um wie viel das bessere Angebot besser ist |
| 8 | klein | wie viel vom besseren Angebot am Ende Zinsen sind |

Links stehen alle drei Angebote mit ihren Zahlungen als Punkte über einem gemeinsamen Zeitstrahl. Der Beginn heißt „erstmals in 3 Jahren“ statt „ab Jahr 3“, denn das liegt bei Zahlung zu Neujahr auf der 2.

## Lauf

Im ersten Lauf zeigen Säulen den Kontostand Jahr für Jahr, bis das Konto leer ist, eine Marke zeigt die eigene Antwort. Rechts wächst, was ausgezahlt wurde, unten das eingesetzte Geld, darüber die Zinsen. Im zweiten ist jede Zahlung der Lieblingsfirma eine eigene Säule und wächst für sich weiter, rechts liegen alle zusammen neben dem besten Angebot. Der Bericht stellt alle drei gegenüber, nur addiert und mit Zinsen. Beide Läufe kommen aus `../../nachspielzeit-gemeinsam/rentenlauf.js`.

## Wertung

Entscheidungen: höchstens 0,2 % neben der Lösung sehr gut, höchstens 5 % brauchbar, sonst daneben. In Entscheidung 1 genügt für sehr gut eine Nachkommastelle. Höchstens 700 Punkte, schlechtester Durchgang −500.

- 0 Punkte bringen: Ralles Rat, die geplante Zeit, das Alter statt der Zeit, die Endwertformel (Entscheidung 1); Ralles Rat, das schlechtere Angebot, die jährliche Zahlung der anderen Firma, die Barwertformel, ein Jahr zu wenig (Entscheidung 2).
- Ralle addiert nur. In 12 bis 42 % der Partien (je Fall) wählt er damit auch das schlechtere Angebot, sonst stimmt nur sein Betrag nicht.
- Den Zahltag verwechselt: im Mittel 22 bis 28 Punkte in Entscheidung 1, 50 in Entscheidung 2, weil der Unterschied nur ein Jahr Zinsen ist. Der Bericht nennt den Fehler.
- Schätzen: Der beste feste Anteil an einer naheliegenden Größe bringt im Mittel höchstens 55 Punkte.

## Zahlen

`ziehe` verwirft, bis die naheliegenden Fehler außerhalb der Wertung liegen. Je Person und Fall ergaben 250 Partien 250 verschiedene Zahlensätze. Vereinfacht: ohne Steuern, eine Bank, ein Zinssatz.

## Prüfen

- `pruefe_logik.js` (Deno, Ausgabedatei als Angabe), danach `pruefe_logik.py` mit dieser Datei. Python bezieht jede Zahlung einzeln auf heute, lässt die Konten Jahr für Jahr laufen, sucht Laufzeit und Zahlung durch Einschachteln und rechnet jede Gleichung der Rechenwege nach.
- `../../nachspielzeit-gemeinsam/pruefe_formelblatt.js`
- Oberfläche: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/nachspielzeit-1/rente34`
