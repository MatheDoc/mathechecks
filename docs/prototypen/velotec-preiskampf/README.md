# Prototyp: Preiskampf (Velotec, Stufe „führen“)

Muster für ein Planspiel-Kapitel mit neuer Progression, Stand 2026-12-22. Die allgemeinen Regeln stehen in `docs/plattform/spiele-kapitelmuster.md`, hier nur der Prototyp. Eigenständig: `index.html` per Doppelklick öffnen, Formeln kommen von MathJax (CDN). Nicht mit `planspiele/velotec/` verbunden, dort ist nichts geändert.

## Ablauf

1. Modell wählen (Kolibri, Streuner, Packesel). Jede Partie zieht Zahlen und Lage neu.
2. Fünf Fragen aus dem Werk, dann **Entscheidung 1**: Wie viele Anhänger werden gebaut?
3. Ein Ereignis (Miete oder Material wird teurer), drei Fragen, dann **Entscheidung 2**: Welchen Mindestpreis nennst du der Handelskette, bevor der Umschlag aufgeht?
4. Bilanz.

Die Lage bestimmt, was richtig ist: Der Marktpreis liegt zwischen den beiden Preisuntergrenzen (A), unter beiden (B, Stillstand) oder über beiden (C). Dazu kommen Ereignis und Umschlag (über oder unter der neuen Grenze), zusammen 12 Fälle je Modell. Beim Neustart wird der letzte Fall nicht wiederholt.

## Punkte

Punkte sind vom Geld im Szenario getrennt. Start mit 500, es zählt der beste Durchgang.

| | allein | mit Tipp („Im Büro nachfragen“) | Lösung gekauft („Beratung“) |
|---|---|---|---|
| kleine Frage | +50 | +25 | −50 |
| große Frage | +100 | +50 | −100 |

- Eine Frage ist erledigt, wenn die richtige Antwort dasteht, notfalls gekauft. Der erste falsche Versuch blendet den Tipp ein, damit gilt der halbe Bonus. Weitere falsche Versuche kosten nichts.
- Eine Entscheidung zählt beim ersten Versuch: sehr gut 100, brauchbar 50, daneben 0, nie Abzug. Danach geht es immer weiter.
- Höchstens 750 Punkte. Wer alles kauft und beide Male danebenliegt, landet bei −50.

## Rückmeldung bei falschen Antworten

Keine Texte je Frage. `rueckmeldung` in `logik.js` prüft drei Dinge selbst: falsches Vorzeichen, knapp daneben, oder der Wert ist im Kapitel etwas anderes (Liste `bekannt`, z. B. „250 ist hier eine Stückzahl“). Sonst folgt ein allgemeiner Satz. Je Frage zu schreiben sind nur Frage, Tipp, Rechenweg und Notizzeile.

## Dateien

- `logik.js`: Punkteregel, Zahlenziehung, Fragen, Wertung und Berichte, ohne Oberfläche. Der Teil „Punkte“ ist kapitelunabhängig.
- `index.html`: Oberfläche.
- `pruefe_logik.js`: `deno run --allow-read pruefe_logik.js` prüft 2 160 Partien. Mit einem Pfad als Argument (und `--allow-write`) schreibt es die Werte zum Nachrechnen als JSON.

Zum Ansehen einzelner Stellen: `?seed=7&modell=packesel&lage=A&ereignis=miete&umschlag=unter#schritt=5`. Lage A, B, C; Ereignis `miete`, `material`; Umschlag `ueber`, `unter`; Schritt 0 bis 12. `?fast` lässt die Animation weg, `&falsch` kauft davor alles und entscheidet schlecht.
