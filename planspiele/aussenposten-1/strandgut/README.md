# Strandgut (Außenposten, Stufe „Asteroidengürtel“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, Plan in `docs/plattform/aussenposten-kapitelplan.md`, gebaut am 2026-12-25, Sichtung offen. Check: MPP 02 (dritte Matrix berechnen, mit beiden Inversen). Läuft auf dem Baustein `../../kapitel-baustein/`, Güter, Diagramm, Matrizenrechner und Bilder kommen aus `../../aussenposten-gemeinsam/`.

## Ablauf

1. Asteroiden wählen (Gaspra, Ida, Vesta). Er bestimmt, wie viele Module und Teile im Spiel sind.
2. Ein Wrack mit Wohn- und Labormodulen treibt vorbei. Der Scanner zeigt nur $RE$, die Bauteile sind bekannt ($RZ$), gesucht ist $ZE=RZ^{-1}\cdot RE$. Fünf Fragen, dann **Entscheidung 1**: Wie viele Module welcher Sorte öffnen? Der Rover erreicht nur eine Sorte, das Depot zählt mit.
3. **Ereignis:** Der Wassertank ist leck. Es gibt neue Module aus fremden Bauteilen. Bekannt sind $ZE$ und $RE$, gesucht ist $RZ=RE\cdot ZE^{-1}$. Drei Fragen, dann **Entscheidung 2**: Wie viele Kerne und Ringe einschmelzen? Es sollen möglichst wenige sein.
4. Bilanz.

9 Fälle je Asteroid, Nichtstun ist halb so häufig. Beim Neustart wird der letzte Fall nicht wiederholt.

| | Möglichkeiten |
|---|---|
| `beute` | `wohn`: Mit Wohnmodulen geht es schneller, `labor`: mit Labormodulen, `null`: Das Depot reicht |
| `wasser` | `eine`: Eine Sorte Bauteile reicht, `beide`: Beide sind nötig, `null`: Der Tank reicht |

## Wertung

| | sehr gut | brauchbar | daneben |
|---|---|---|---|
| Wrack | so wenige Module wie möglich | reicht, höchstens 10 % (aufgerundet) mehr | reicht nicht oder mehr |
| Eis | so wenige Teile wie möglich | reicht, höchstens 10 % (aufgerundet) mehr | reicht nicht oder mehr |

- Reicht der Bestand schon, ist nur 0 richtig, alles andere daneben.
- Fünf kleine und drei große Fragen, höchstens 750 Punkte, schlechtester Durchgang −550.
- Raten, Punkte im Mittel über alle Fälle (von 100): nichts tun je 20, Depot oder Tank vergessen 0, Bauteile zusammengezählt 20, falsche Reihenfolge der Matrizen 20. Wer richtig rechnet, aber die Sorte rät (die schwerere oder die mit mehr Bauteilen), kommt auf 66, wer immer zuerst Kerne einschmilzt, auf 58.

## Besonderheiten

- **Das falsche Produkt verrät sich nicht:** $ZE^{-1}\cdot RE$ ist ebenfalls definiert und hat nur positive ganze Einträge. Der Rechner warnt nicht. Erst die Rückmeldung zur Antwort und der Bericht nennen die Verwechslung.
- **Matrizenrechner:** neu ist die Inverse. Kommazahlen erscheinen als Bruch mit Nenner bis 12. Mit dem Ereignis beginnt der Rechner neu, weil $ZE$ und $RE$ dann andere Matrizen sind.
- **Fehlende Matrix:** Im Diagramm steht an ihren Pfeilen „?“, auch dort, wo der Eintrag 0 ist.
- **Kein Ausfall des Rechners:** Die großen Fragen brauchen die Inverse.
- **Fehlt ein Bauteil in einer Sorte**, reicht sie nie, wenn es gebraucht wird. In der Tabelle steht dann „nie“.

## Dateien und Prüfen

- `logik.js`: Zahlenziehung, Fragen, Wertung, Berichte, ohne Oberfläche. `index.html`: Lage, Läufe, Entscheidungen.
- `pruefe_logik.js`: `deno run --allow-read --allow-write pruefe_logik.js zahlen.json` prüft 2 160 Partien (beste Entscheidungen durch Durchprobieren) und schreibt die Werte heraus.
- `pruefe_logik.py`: `python pruefe_logik.py zahlen.json` rechnet sie unabhängig mit exakten Brüchen nach, dazu die Gleichungen in den Rechenwegen.
- Oberfläche, aus dem Hauptordner: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/aussenposten-1/strandgut`.

Einzelne Stelle: `?seed=5&wahl=ida&beute=labor&wasser=beide#schritt=5`. Schritt 0 bis 12: 5 ist das Öffnen, 6 der erste Lauf, 7 das Ereignis mit der Frage danach, 10 das Einschmelzen, 11 der zweite Lauf, 12 die Bilanz.
