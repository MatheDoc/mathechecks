# Preiskampf (Velotec: Gründerjahre, Stufe „Werkstatt“)

Erstes Kapitel nach dem Kapitelmuster, Stand 2026-12-23. Die allgemeinen Regeln stehen in `docs/plattform/spiele-kapitelmuster.md`, hier nur das Kapitel. Läuft auf dem gemeinsamen Baustein `../../kapitel-baustein/` (Aufbau, Angaben und Prüfen in dessen README). Startseite, Schlösser und Punktestand kommen aus dem Spiel (`../README.md`). `index.html` startet auch per Doppelklick.

## Ablauf

1. Modell wählen (Kolibri, Streuner, Packesel). Jede Partie zieht Zahlen und Lage neu.
2. Fünf Fragen aus dem Werk, dann **Entscheidung 1**: Wie viele Anhänger werden gebaut?
3. Ein Ereignis (Miete oder Material wird teurer), drei Fragen, dann **Entscheidung 2**: Welchen Mindestpreis nennst du der Handelskette, bevor der Umschlag aufgeht?
4. Bilanz.

Die Lage bestimmt, was richtig ist: Der Marktpreis liegt zwischen den beiden Preisuntergrenzen (A), unter beiden (B, Stillstand) oder über beiden (C). Dazu kommen Ereignis und Umschlag (über oder unter der neuen Grenze), zusammen 12 Fälle je Modell. Beim Neustart wird der letzte Fall nicht wiederholt.

## Darstellung

- In der Mitte spricht immer nur eine Person. Das Ereignis kommt auf einem eigenen Bild mit „Verstanden“, danach steht es links. Geänderte Zahlen tragen dort den alten Wert („vorher …“).
- Der Bericht hat drei Spalten: deine Entscheidung, das Quartal bzw. das Jahr, die Mathematik. Die Tabelle vergleicht die eigene Wahl mit den anderen Möglichkeiten.

## Punkte

Punkte sind vom Geld im Szenario getrennt. Startguthaben und bestes Ergebnis zählt das Spiel.

| | allein | mit Tipp („Im Büro nachfragen“) | Lösung gekauft („Beratung“) |
|---|---|---|---|
| kleine Frage | +50 | +25 | −50 |
| große Frage | +100 | +50 | −100 |

- Eine Frage ist erledigt, wenn die richtige Antwort dasteht, notfalls gekauft. Der erste falsche Versuch blendet den Tipp ein, damit gilt der halbe Bonus. Weitere falsche Versuche kosten nichts.
- Eine Entscheidung zählt beim ersten Versuch: sehr gut 100, brauchbar 50, daneben 0, nie Abzug. Danach geht es immer weiter.
- Höchstens 750 Punkte. Wer alles kauft und beide Male danebenliegt, landet bei −50.

## Rückmeldung bei falschen Antworten

Keine Texte je Frage. `Kern.rueckmeldung` im Baustein prüft drei Dinge selbst: falsches Vorzeichen, knapp daneben, oder der Wert ist im Kapitel etwas anderes (Liste `bekannt`, z. B. „250 ist hier eine Stückzahl“). Sonst folgt ein allgemeiner Satz. Je Frage zu schreiben sind nur Frage, Tipp, Rechenweg und Notizzeile.

## Dateien

- `../../velotec-gemeinsam/`: Kostenfunktion, Gleichungslöser, Diagramm und Rechnerkarte, gemeinsam mit „Das Patent“.
- `logik.js`: Zahlenziehung, Fragen, Wertung und Berichte, ohne Oberfläche.
- `index.html`: Oberfläche des Kapitels (Kurven, Läufe). `bilder.js`: Anhänger und Kulisse, auch für die Startseite des Spiels.
- `pruefe_logik.js`: `deno run --allow-read pruefe_logik.js` prüft 2 160 Partien. Mit einem Pfad als Argument (und `--allow-write`) schreibt es die Werte zum Nachrechnen als JSON.
- Oberfläche prüfen, aus dem Hauptordner: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/velotec-1/preiskampf`.

Zum Ansehen einzelner Stellen: `?seed=7&wahl=packesel&lage=A&ereignis=miete&umschlag=unter#schritt=5`. Lage A, B, C; Ereignis `miete`, `material`; Umschlag `ueber`, `unter`; Schritt 0 bis 12. `?fast` lässt die Animation weg, `&falsch` kauft davor alles und entscheidet schlecht.
