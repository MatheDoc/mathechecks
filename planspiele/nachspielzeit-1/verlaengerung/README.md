# Verlängerung (Nachspielzeit, Stufe „Das zweite Leben“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, Plan in `docs/plattform/nachspielzeit-kapitelplan.md`, gebaut am 2026-12-27, vom Autor noch nicht gesichtet. Checks: Tilgungsrechnung 06, 02. Läuft auf dem Baustein `../../kapitel-baustein/`, Formelblatt und Bilder kommen aus `../../nachspielzeit-gemeinsam/`.

## Ablauf

1. Laden wählen (Junas Café, Bos Fitnessstudio, Viktors Hotel; Schlüssel `cafe`, `fitness`, `hotel`).
2. **Die Zinsbindung endet:** Drei Fragen klären, wie der Kredit steht. Dann nennt die Bank den neuen Zinssatz, eine Frage dazu. Onkel Ralle rät falsch, **Entscheidung 1**: Welche neue Annuität hält das geplante Ende?
3. **Ereignis:** Die alte Annuität soll bleiben. Vier Fragen, dann **Entscheidung 2**: Nach wie vielen Jahren ist der Kredit abbezahlt?
4. Bilanz.

| Merkmal | Möglichkeiten |
|---|---|
| `zins` | `hoeher`: Die neue Annuität wirft der Laden nicht ab, deshalb bleibt die alte, und es dauert länger; `niedriger`: Die alte Annuität war immer zu schaffen, deshalb bleibt sie, und es geht schneller |

Der zweite Teil hängt nicht von der eigenen Entscheidung 1 ab. Die passende Annuität steht dann links, damit der Vergleich möglich ist.

## Bildschirm

Links steht der Kredit, wie er gerade ist: bis zum neuen Zinssatz mit den Angaben vom Anfang, danach mit der Restschuld. Die Zeitleiste zeigt die ganze Laufzeit, der Ring steht am Ende der Zinsbindung, also heute. Rechts liegt von Anfang an das Formelblatt mit Annuitätenformel, $A = T_1 \cdot q^n$ und Restschuldformel. Welche passt, sagt es nicht.

Im Lauf stehen oben die Restschuld und darunter jede Zahlung, geteilt in Zinsen und Tilgung: im ersten mit der alten Annuität als gestrichelter Linie, im zweiten mit dem alten Ende und der eigenen Antwort als senkrechten Strichen.

## Fragen

Sechs kleine und zwei große.

| Nr. | Art | Inhalt |
|---|---|---|
| 1 | klein | Restlaufzeit |
| 2 | klein | Summe der bisherigen Zahlungen oder Tilgung im ersten Jahr |
| 3 | groß | Restschuld am Ende der Zinsbindung (alter Zinssatz) |
| 4 | klein | Zinsen im nächsten Jahr oder Unterschied zum alten Zinssatz |
| 5 | klein | Unterschied der beiden Annuitäten oder Summe der Zahlungen mit der neuen |
| 6 | groß | Restschuld in 3 bis 5 Jahren mit der alten Annuität (neuer Zinssatz) |
| 7 | klein | Tilgung im nächsten Jahr, also $T_1$ für Entscheidung 2 |
| 8 | klein | Tilgung im Jahr darauf (wächst mit dem Zinsfaktor) |

## Wertung

Entscheidungen: höchstens 0,2 % neben der Lösung sehr gut, höchstens 5 % brauchbar, sonst daneben. In Entscheidung 2 genügt für sehr gut eine Nachkommastelle, und es ist auch die auf ganze Jahre aufgerundete Zeit mindestens brauchbar, denn in diesem Jahr kommt die letzte Zahlung. Höchstens 650 Punkte, schlechtester Durchgang −450.

- 0 Punkte bringen in Entscheidung 1: Ralles Rat (Dreisatz mit den Zinssätzen), die alte Annuität, der Zinsunterschied vom nächsten Jahr einfach dazu, ohne Zinsen, neuer Zinssatz von Anfang an, ganze Laufzeit, ganzer Kredit.
- 0 Punkte bringen in Entscheidung 2: Ralles Rat (Restschuld durch Annuität, auch aufgerundet), das alte Ende, die ganze Laufzeit, gleichbleibende Tilgung, der alte Zinssatz an einer der beiden Stellen, geteilt durch die neue Annuität.
- Ein Jahr zu viel gerechnet bringt in Entscheidung 1 im Mittel höchstens 14 Punkte.
- Schätzen: Ein fester Anteil an einer naheliegenden Größe bringt im Mittel höchstens 46 Punkte, „altes Ende plus oder minus einige Jahre“ höchstens 33.

## Zahlen

`ziehe` verwirft, bis die naheliegenden Fehler außerhalb der Wertung liegen. Vorher wird gezogen, wie stark sich die Annuität ändern soll, sonst lohnte sich ein fester Zuschlag. Deshalb ändert sich der Zinssatz deutlich, um 1,25 bis 3,5 Prozentpunkte. Je Laden und Fall ergaben 1 000 Partien mindestens 888 verschiedene Zahlensätze. Die Restschuld kommt aus der Restschuldformel und ist auf Cent gerundet. Vereinfacht und im Spiel genannt: eine Zahlung im Jahr zu Silvester, keine Steuern, keine Gebühren.

## Prüfen

- `pruefe_logik.js` (Deno, Ausgabedatei als Angabe), danach `pruefe_logik.py` mit dieser Datei. Python lässt den Kredit Jahr für Jahr laufen, sucht Annuitäten und Laufzeiten durch Einschachteln und rechnet jede Gleichung der Rechenwege nach.
- `../../nachspielzeit-gemeinsam/pruefe_formelblatt.js`
- Oberfläche: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/nachspielzeit-1/verlaengerung`
