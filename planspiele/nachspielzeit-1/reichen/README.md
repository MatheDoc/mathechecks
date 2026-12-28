# Das muss reichen (Nachspielzeit, Stufe „Abpfiff“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, Plan in `docs/plattform/nachspielzeit-kapitelplan.md`, gebaut am 2026-12-26, vom Autor noch nicht gesichtet. Checks: Rentenrechnung 04, 05. Läuft auf dem Baustein `../../kapitel-baustein/`, Formelblatt, Zeitstrahl und Bilder kommen aus `../../nachspielzeit-gemeinsam/`.

## Ablauf

1. Person wählen (Turnerin Mila, Schlagersänger Rudi, Torwart Henk; Schlüssel `mila`, `rudi`, `henk`). Jede hat einen Traum mit Preis: Turnhalle, Ausflugsschiff, Torwartschule.
2. **Kapitalabbau:** Vom Ersparten wird jedes Jahr derselbe Betrag abgehoben. Vier Fragen, Onkel Ralle rät falsch, dann **Entscheidung 1**: Welche Summe ist am Ende noch da?
3. **Ereignis:** Nach einigen Jahren kommt ein neuer Beruf, jetzt wird eingezahlt. Vier Fragen, dann **Entscheidung 2** zum **Kapitalaufbau**: Welche Summe ist danach da?
4. Bilanz.

| Merkmal | Möglichkeiten |
|---|---|
| `entnahme` | `mehr`: Entnahme größer als die Zinsen, das Konto schrumpft; `weniger`: es wächst trotzdem |
| `zahltag` | abgehoben wird zu `neujahr` (vorschüssig) oder `silvester` (nachschüssig) |

Der Zahltag der Einzahlungen wird unabhängig davon gezogen (`vor2`). Der Kontostand beim Wechsel ist auf ganze Euro gerundet und hängt nicht von Entscheidung 1 ab.

## Fragen

Sechs kleine und zwei große. Alle bis auf die Fragen 3 und 8 haben zwei Fassungen.

| Nr. | Art | Inhalt |
|---|---|---|
| 1 | klein | Anteil der Entnahme am Guthaben in Prozent oder Zinsen im ersten Jahr ohne Entnahme |
| 2 | klein | Kontostand nach einem Jahr oder Unterschied zu heute |
| 3 | groß | nach wie vielen Jahren genau der Preis des Traums auf dem Konto ist (immer) |
| 4 | klein | Alter dann (auf ein Jahr genau) oder Abstand zum Ende des Plans |
| 5 | klein | was der Wechsel vom Abheben zum Einzahlen im Jahr ausmacht oder Summe der Einzahlungen |
| 6 | groß | nötige Zahlung im Jahr oder nötiges Startkapital für den größeren Traum |
| 7 | klein | Kontostand nach dem ersten Jahr oder was aus dem Geld von heute allein wird |
| 8 | klein | was zum größeren Traum heute fehlt |

Mit den Entscheidungen kommen damit alle Größen außer $q$ vor.

## Lauf

Säulen zeigen den Kontostand Jahr für Jahr, unten der Teil ohne Zinsen, darüber die Zinsen. Ralles Fehler ist genau der obere Teil. Rechts steht das Ende neben der Zusage.

## Wertung

Entscheidungen: höchstens 0,2 % neben der Lösung sehr gut, höchstens 5 % brauchbar, sonst daneben. Höchstens 700 Punkte, schlechtester Durchgang −500.

- 0 Punkte bringen: Ralles Rat, Aufbau und Abbau verwechselt, Zahlungen ohne ihre Zinsen, nur das Startkapital, der Preis des Traums.
- Den Zahltag verwechselt: 50 Punkte, weil der Unterschied nur ein Jahr Zinsen auf die Zahlungen ist. Der Bericht nennt den Fehler.
- Schätzen: Ein fester Anteil bringt im Mittel höchstens 53 Punkte. Ausnahme: Wächst das Konto (`weniger`), liegt der Rest nah über dem Preis des Traums, der beste Aufschlag darauf (7 %) brächte im Mittel rund 60. Den kennt aber niemand vorher.

## Zahlen

`ziehe` verwirft, bis die naheliegenden Fehler außerhalb der Wertung liegen. Je Person und Fall ergaben 500 Partien mindestens 497 verschiedene Zahlensätze. Vereinfacht: ohne Steuern, eine Bank, ein Zinssatz.

## Prüfen

- `pruefe_logik.js` (Deno, Ausgabedatei als Angabe), danach `pruefe_logik.py` mit dieser Datei. Python lässt die Konten Jahr für Jahr laufen, sucht Laufzeit, Zahlung und Startkapital durch Einschachteln und rechnet jede Gleichung der Rechenwege nach.
- `../../nachspielzeit-gemeinsam/pruefe_formelblatt.js`
- Oberfläche: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/nachspielzeit-1/reichen`
