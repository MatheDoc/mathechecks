# Solange es läuft (Nachspielzeit, Stufe „Abpfiff“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, Plan in `docs/plattform/nachspielzeit-kapitelplan.md`, gebaut am 2026-12-26, vom Autor gesichtet, zweiter Teil am 2026-12-27 neu. Checks: Rentenrechnung 01, 03, 06. Läuft auf dem Baustein `../../kapitel-baustein/`, Formelblatt, Zeitstrahl und Bilder kommen aus `../../nachspielzeit-gemeinsam/`.

## Ablauf

1. Person wählen (Turnerin Mila, Schlagersänger Rudi, Torwart Henk; Schlüssel `mila`, `rudi`, `henk`).
2. **Sparplan (Endwert):** Am Karriereende soll ein Ziel erreicht sein. Vier Fragen zur ersten Idee, Onkel Ralle rät falsch, dann **Entscheidung 1**: Welche Zahlung im Jahr ist nötig?
3. **Ereignis:** Verband, Plattenfirma oder Verein will den Vertrag sofort beenden und bietet eine einmalige Summe. Vier Fragen, dann **Entscheidung 2 (Barwert)**: Ab welchem Betrag wird angenommen?
4. Bilanz.

End- und Barwert sind gemischt (Autor, 2026-12-27): Das Formelblatt zeigt immer beide Formeln, welche passt, entscheidet man selbst. Der Barwert kommt hier zum ersten Mal und ohne Umstellen, die langen Umformungen folgen in „Rente mit 34“.

| Merkmal | Möglichkeiten |
|---|---|
| `zahltag` | gespart wird zu `neujahr` (vorschüssig) oder `silvester` (nachschüssig) |
| `vertrag` | der Vertrag zahlt zu `neujahr` oder `silvester`, unabhängig davon |

## Fragen

Sechs kleine und zwei große. Alle bis auf die Fragen 3 und 8 haben zwei Fassungen.

| Nr. | Art | Inhalt |
|---|---|---|
| 1 | klein | Summe der Einzahlungen oder Lücke zum Ziel, beides ohne Zinsen |
| 2 | klein | eine einzelne Zahlung bis zum Ende verzinst, als Aufwärmen vor allen zusammen |
| 3 | groß | Endwert aller Zahlungen (immer) |
| 4 | klein | was noch fehlt oder wie viel davon Zinsen sind |
| 5 | klein | Summe aller Zahlungen aus dem Vertrag oder Abstand zum Angebot |
| 6 | groß | alles aus dem Vertrag gespart: nach wie vielen Jahren ist das Ziel erreicht oder wie viel ist am Vertragsende da (Endwert) |
| 7 | klein | eine einzelne Zahlung auf heute bezogen |
| 8 | klein | Zinsen auf das Angebot im ersten Jahr |

## Lauf

Im ersten Lauf ist jede Zahlung eine eigene Säule und wächst für sich weiter, rechts liegen alle zusammen auf dem Konto. Im zweiten ist es die Probe: Die Grenze wird angelegt und zahlt aus, was im Vertrag steht. Beide Läufe kommen aus `../../nachspielzeit-gemeinsam/rentenlauf.js`.

## Wertung

Entscheidungen: höchstens 0,2 % neben der Lösung sehr gut, höchstens 5 % brauchbar, sonst daneben. Höchstens 700 Punkte, schlechtester Durchgang −500.

- 0 Punkte bringen: Ralles Rat, die erste Idee, die Barwertformel, ein Jahr zu viel oder zu wenig (Entscheidung 1); Ralles Rat, das Angebot, der Endwert, das Sparziel, ein Jahr zu wenig (Entscheidung 2).
- Den Zahltag verwechselt: im Mittel rund 30 Punkte, weil der Unterschied nur ein Jahr Zinsen ist (3 bis 6 %). Der Bericht nennt den Fehler.
- Schätzen: Der beste feste Anteil an einer naheliegenden Größe bringt im Mittel höchstens 35 Punkte.

## Zahlen

`ziehe` verwirft, bis die naheliegenden Fehler außerhalb der Wertung liegen. Je Person und Fall ergaben 500 Partien mindestens 499 verschiedene Zahlensätze. Vereinfacht: ohne Steuern.

## Prüfen

- `pruefe_logik.js` (Deno, Ausgabedatei als Angabe), danach `pruefe_logik.py` mit dieser Datei. Python lässt jedes Konto Jahr für Jahr laufen, verzinst die Zahlungen einzeln, sucht Laufzeit und Zahlung durch Einschachteln und rechnet jede Gleichung der Rechenwege nach.
- `../../nachspielzeit-gemeinsam/pruefe_formelblatt.js`
- Oberfläche: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/nachspielzeit-1/laeuft`
