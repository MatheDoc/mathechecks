# Solange es läuft (Nachspielzeit, Stufe „Abpfiff“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, Plan in `docs/plattform/nachspielzeit-kapitelplan.md`, gebaut am 2026-12-26, vom Autor noch nicht gesichtet. Checks: Rentenrechnung 01, 03. Läuft auf dem Baustein `../../kapitel-baustein/`, Formelblatt, Ratenleiste und Bilder kommen aus `../../nachspielzeit-gemeinsam/`.

## Ablauf

1. Person wählen (Turnerin Mila, Schlagersänger Rudi, Torwart Henk; Schlüssel `mila`, `rudi`, `henk`).
2. Bis zum Karriereende soll ein Betrag zusammenkommen, jedes Jahr mit derselben Zahlung. Vier Fragen zu einer ersten Idee, die nicht reicht. Onkel Ralle rät falsch, dann **Entscheidung 1**: Wie viel soll jedes Jahr aufs Konto?
3. **Ereignis:** Die Karriere endet früher oder später als geplant. Drei Fragen, dann **Entscheidung 2**: Welche Summe sagst du zu?
4. Bilanz.

| Merkmal | Möglichkeiten |
|---|---|
| `zahltag` | `neujahr`: vorschüssig, erste Zahlung heute; `silvester`: nachschüssig, erste Zahlung in einem Jahr |
| `ende` | `frueher`, `spaeter` |

Heute ist immer Neujahr. Die vereinbarte Zahlung im zweiten Teil ist die passende, etwas aufgerundet, unabhängig von Entscheidung 1.

## Bildschirm

Links der Sparplan mit der Ratenleiste, rechts Formelblatt (Umschalter nachschüssig/vorschüssig) und Taschenrechner. Die Wörter vorschüssig und nachschüssig stehen nur am Formelblatt und im Tipp, im Gespräch heißt es „zu Neujahr“ und „zu Silvester“.

Im Lauf ist jede Zahlung eine eigene Säule und wächst für sich. Rechts daneben liegt alles zusammen auf dem Konto, mit dem Ziel oder der Zusage als Linie.

## Fragen

Fünf kleine und zwei große. Alle bis auf Frage 3 haben zwei Fassungen.

| Nr. | Art | Inhalt |
|---|---|---|
| 1 | klein | Summe der Einzahlungen oder was ohne Zinsen fehlt |
| 2 | klein | die erste oder zweite Zahlung allein bis zum Ende verzinst |
| 3 | groß | Endwert aller Zahlungen |
| 4 | klein | was zum Ziel fehlt oder die Zinsen insgesamt |
| 5 | klein | wie viel mehr oder weniger eingezahlt wird oder die Einzahlungen der ersten Jahre |
| 6 | groß | nach wie vielen Jahren ein Betrag da ist oder welche Zahlung von Anfang an nötig gewesen wäre |
| 7 | klein | Kontostand ein Jahr später oder die Zinsen in diesem Jahr |

## Wertung

Entscheidungen: höchstens 1 % neben der Lösung sehr gut, höchstens 5 % brauchbar, sonst daneben. Höchstens 650 Punkte, schlechtester Durchgang −450.

- 0 Punkte bringen: Ralles Rat, die erste Idee, ein Jahr zu viel oder zu wenig (Entscheidung 1); Ralles Rat, das alte Ziel, anteilig gekürzt oder verlängert, ein Jahr zu wenig (Entscheidung 2).
- Den Zahltag verwechselt: im Mittel rund 30 Punkte, weil der Unterschied nur ein Jahr Zinsen ist (3 bis 6 %).
- Schätzen: Der beste feste Anteil an einer naheliegenden Größe bringt im Mittel höchstens 48 Punkte.

## Zahlen

`ziehe` verwirft, bis die naheliegenden Fehler außerhalb der Wertung liegen. Je Person und Fall ergaben 500 Partien mindestens 450 verschiedene Zahlensätze. Vereinfacht: ohne Steuern.

## Prüfen

- `pruefe_logik.js` (Deno, Ausgabedatei als Angabe), danach `pruefe_logik.py` mit dieser Datei. Python lässt jedes Konto Jahr für Jahr laufen, verzinst die Zahlungen einzeln, sucht Laufzeit und Zahlung durch Einschachteln und rechnet jede Gleichung der Rechenwege nach.
- `../../nachspielzeit-gemeinsam/pruefe_formelblatt.js`
- Oberfläche: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/nachspielzeit-1/laeuft`
