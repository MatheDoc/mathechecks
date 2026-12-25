# Jede Tonne zählt (Außenposten, Stufe „Mondwerft“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, Plan in `docs/plattform/aussenposten-kapitelplan.md`, gebaut am 2026-12-25, Sichtung offen. Check: MPP 04 (Kosten, Gewinn und Preis). Läuft auf dem Baustein `../../kapitel-baustein/`, Güter, Diagramm, Matrizenrechner und Bilder kommen aus `../../aussenposten-gemeinsam/`.

## Ablauf

1. Station wählen, die den Auftrag gibt (Farside, Tycho, Kepler; wie in „Zwei Funksprüche“).
2. Auftrag: Wohnmodule zum festen Preis, Labormodule zu einem noch offenen Preis, nur zusammen. Fünf Fragen, dann **Entscheidung 1**: Mindestpreis je Labormodul nennen, danach öffnet sich der Umschlag. Liegt das Angebot nicht unter dem Mindestpreis, gilt das Angebot.
3. **Ereignis:** Die Fracht je Tonne wird teurer oder billiger, dieselbe Station bestellt neu. Der neue Auftrag kommt immer, unabhängig vom Ausgang des ersten. Zwei Fragen, dann das Angebot von Station Aurora, noch eine Frage, dann **Entscheidung 2**: Wie viele Träger, Zellen und Paneele werden zugekauft?
4. Bilanz.

16 Fälle je Station. Beim Neustart wird der letzte Fall nicht wiederholt.

| | Möglichkeiten |
|---|---|
| `wohn` | `plus`: Wohnmodule bringen Überschuss, `minus`: Verlust |
| `halle` | `auftrag`: Die Miete fällt nur durch den Auftrag an und zählt mit, `ohnehin`: Sie ist auch ohne ihn fällig und zählt nicht |
| `umschlag` | `ueber`: Das Angebot liegt über der Grenze, `unter`: darunter |
| `fracht` | `teurer`, `billiger` |

Beim Zukauf lohnen sich null bis drei Sorten.

## Wertung

| | sehr gut | brauchbar | daneben |
|---|---|---|---|
| Mindestpreis | höchstens 1 Credit neben der Grenze | weiter daneben, aber richtig zu- oder abgesagt | falsch zu- oder abgesagt |
| Zukauf | genau der Bedarf der lohnenden Sorten | richtige Sorten, Mengen höchstens 10 % (aufgerundet) daneben | sonst |

- Fünf kleine und drei große Fragen, höchstens 750 Punkte, schlechtester Durchgang −550.
- Raten, Punkte im Mittel über alle Fälle (von 100): Mindestpreis ohne richtige Rechnung 25 bis 30, alles zusagen 25. Zukauf: nichts 13, alles 14, mit alter Fracht 0, Fertigung vergessen 13, Menge des vorigen Auftrags 20.

## Besonderheiten

- **Die alte Fracht bleibt links stehen**, mit dem Hinweis „alter“. Umrechnen muss man selbst: dieselbe Änderung je Tonne für alle drei Rohstoffe. Notizen, die nur mit der alten Fracht gelten, tragen „(alt)“.
- **Höchste tragbare Frachtrate** (`luft`) ist eine große Frage. Nur sie verlangt zwei Nachkommastellen, sonst sind alle Antworten ganze Zahlen. Eine Kommazahl zählt dort nicht als Fehlversuch.
- **Minuszeichen** sind nur bei Fragen nach Überschuss oder Verlust möglich, der Hinweis steht bei der Eingabe.
- **Matrizenrechner:** neu sind eigene Zeilen (drei oder zwei Zahlen) und Plus und Minus. Er meldet nur unpassende Formate. Welche Kosten zu welcher Stufe gehören, sagt er nicht. Zeile mal Spalte ergibt eine Zahl, die sich in ein Feld oder den Taschenrechner einsetzen lässt.
- **Kein Ausfall des Rechners:** Neu ist hier gerade das Rechnen mit Zeilen. Ohne Rechner wären die großen Fragen vor allem lang.

## Dateien und Prüfen

- `logik.js`: Zahlenziehung, Fragen, Wertung, Berichte, ohne Oberfläche. `index.html`: Lage, Läufe, Entscheidungen.
- `pruefe_logik.js`: `deno run --allow-read --allow-write pruefe_logik.js zahlen.json` prüft 2 160 Partien und schreibt die Werte heraus.
- `pruefe_logik.py`: `python pruefe_logik.py zahlen.json` rechnet sie unabhängig nach, dazu die Gleichungen in den Rechenwegen.
- Oberfläche, aus dem Hauptordner: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/aussenposten-1/tonne`.

Einzelne Stelle: `?seed=7&wahl=tycho&wohn=minus&halle=auftrag&umschlag=ueber&fracht=teurer#schritt=5`. Schritt 0 bis 12: 5 ist der Mindestpreis, 6 der erste Lauf, 7 das Ereignis mit der Frage danach, 9 das Angebot von Aurora, 10 der Zukauf, 11 der zweite Lauf, 12 die Bilanz.
