# Gute Jahre, schlechte Jahre (Nachspielzeit, Stufe „Das zweite Leben“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, Plan in `docs/plattform/nachspielzeit-kapitelplan.md`, gebaut am 2026-12-27, vom Autor noch nicht gesichtet. Checks: Tilgungsrechnung 07, 03. Letztes Kapitel des Spiels. Läuft auf dem Baustein `../../kapitel-baustein/`, Formelblatt und Bilder kommen aus `../../nachspielzeit-gemeinsam/`.

## Ablauf

1. Laden wählen (Junas Café, Bos Fitnessstudio, Viktors Hotel; Schlüssel `cafe`, `fitness`, `hotel`).
2. **Das erste besondere Jahr:** vier Fragen, Onkel Ralle rät falsch, **Entscheidung 1**: Welche Annuität gilt ab jetzt?
3. **Ereignis:** Zwei bis vier Jahre später kommt das andere Jahr. Vier Fragen, dann **Entscheidung 2**: Welche Annuität gilt danach?
4. **Bilanz.** Sie nennt die letzte Zahlung auf den Cent; gefragt wird nicht danach, damit es bei 4 + 4 Fragen bleibt. Die Frage danach gibt es in „Die Eröffnung“.

| Merkmal | Möglichkeiten |
|---|---|
| `zuerst` | `gut`: erst die Sondertilgung, dann die Tilgungspause; `schlecht`: umgekehrt |

- **Gutes Jahr:** Eine Sondertilgung kommt heute zur Annuität dazu und senkt die Restschuld sofort.
- **Schlechtes Jahr:** Im nächsten Jahr ist Tilgungspause. Gezahlt werden nur die Zinsen, die Restschuld bleibt gleich, bis zum geplanten Ende bleibt eine Zahlung weniger.
- **Das geplante Ende bleibt in beiden Entscheidungen.** Gesucht ist also immer die neue Annuität. Was geschieht, wenn stattdessen die Annuität bleibt, ist die große Frage des ersten Teils: früher fertig (Laufzeit) oder am Ende noch etwas offen (Restschuld). Als eigene Lage wäre dort eine Laufzeit gesucht, das gehört zu „Verlängerung“.
- Ob die letzte Zahlung etwas höher oder niedriger ist, ergibt sich aus der Rundung, beides kommt etwa gleich oft vor.

Der zweite Teil hängt nicht von der eigenen Entscheidung 1 ab, er rechnet mit der passenden Annuität weiter.

## Bildschirm

Links steht der Kredit, wie er gerade ist, mit einer Zeitleiste von heute bis zum geplanten Ende; ein Pausenjahr ist darin hell. Sie fehlt, solange nach der Zahl der Zahlungen gefragt ist, die sich dort ablesen ließe. Rechts liegt das Formelblatt mit Annuitätenformel, $A = T_1 \cdot q^n$ und Restschuldformel.

Im Lauf stehen oben die Restschuld (die Sondertilgung gelb) und darunter jede Zahlung, geteilt in Zinsen und Tilgung; im Pausenjahr nur Zinsen. Die gestrichelte Linie ist die Annuität von vorher.

## Fragen

Sechs kleine und zwei große.

| Nr. | Art | gutes Jahr zuerst | schlechtes Jahr zuerst |
|---|---|---|---|
| 1 | klein | Restschuld nach der Sondertilgung | Zahl der Annuitäten nach der Pause |
| 2 | klein | gesparte oder verbleibende Zinsen im nächsten Jahr | Zahlung im Pausenjahr |
| 3 | groß | Laufzeit, wenn die alte Annuität bleibt | Rest am geplanten Ende, wenn die alte Annuität bleibt |
| 4 | klein | wie viele Jahre früher oder Summe der Zahlungen ohne Sondertilgung | ausgefallene Tilgung oder Summe der alten Annuitäten |
| 5 | klein | Zahl der Annuitäten nach der Pause | Zahl der Zahlungen, die noch bleiben |
| 6 | groß | Restschuld heute | Restschuld heute nach der Sondertilgung |
| 7 | klein | Zahlung im Pausenjahr | gesparte Zinsen im nächsten Jahr |
| 8 | klein | ausgefallene Tilgung oder Restschuld in einem Jahr ohne Pause | Summe der Zahlungen ohne Sondertilgung oder verbleibende Zinsen im nächsten Jahr |

## Wertung

Entscheidungen: höchstens 0,2 % neben der Lösung sehr gut, höchstens 2 % brauchbar, sonst daneben. „Brauchbar“ ist enger als in den meisten Kapiteln, weil naheliegende Fehler hier nur einige Prozent ausmachen. Höchstens 700 Punkte, schlechtester Durchgang −500.

- 0 Punkte bringen nach der Sondertilgung: Ralles Rat (Sondertilgung gleichmäßig auf die Zahlungen verteilt), die alte Annuität, ohne Zinsen, nur die Zinsen oder nur die Sondertilgung betrachtet, ein Jahr daneben.
- 0 Punkte bringen nach der Pause: Ralles Rat (Restschuld durch Zahl der Zahlungen), die alte Annuität, die ausgefallene Annuität gleichmäßig verteilt, die Zinsen der Pause noch einmal dazu, ein Jahr daneben.
- Nur die ausgefallene Tilgung zu verteilen, ohne die Zinsen darauf, bringt höchstens 50 Punkte, der Bericht nennt den Fehler.
- Schätzen: Ein fester Anteil an einer naheliegenden Größe bringt im Mittel höchstens 42 Punkte.

## Zahlen

`ziehe` verwirft, bis die naheliegenden Fehler außerhalb der Wertung liegen. Kommt die Pause zuerst, wird vorher gezogen, wie stark die Annuität steigt, sonst lohnte sich ein fester Zuschlag. Je Laden und Fall ergaben 1 000 Partien mindestens 972 verschiedene Zahlensätze. Jede Restschuld kommt aus der Restschuldformel und ist auf Cent gerundet, die am Anfang des letzten Jahres steht auf dem Kontoauszug. Vereinfacht und im Spiel genannt: eine Zahlung im Jahr zu Silvester, keine Steuern, keine Gebühren.

## Prüfen

- `pruefe_logik.js` (Deno, Ausgabedatei als Angabe), danach `pruefe_logik.py` mit dieser Datei. Python lässt den Kredit Jahr für Jahr laufen, sucht Annuitäten und die Laufzeit durch Einschachteln und rechnet jede Gleichung der Rechenwege nach.
- `../../nachspielzeit-gemeinsam/pruefe_formelblatt.js`
- Oberfläche: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/nachspielzeit-1/jahre`
