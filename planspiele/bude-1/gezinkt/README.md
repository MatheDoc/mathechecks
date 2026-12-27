# Das gezinkte Rad (Die Bude, Stufe „Las Vegas“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, Plan in `docs/plattform/bude-kapitelplan.md`, gebaut am 2026-12-26, Sichtung offen. Checks: HT 01 (Regel anwenden, Fehlerwahrscheinlichkeiten), HT 02 (Regel herleiten). Läuft auf dem Baustein `../../kapitel-baustein/`, Räder, Rechner und Bilder kommen aus `../../bude-gemeinsam/`.

## Ablauf

1. Rad wählen: Silver Comet (ehrliche Trefferchance 1/20), Mustang (1/10), Cactus Queen (1/4).
2. **Vor dem Fund:** Im Casino Silver Dune sollen Räder gezinkt sein. Jedes Rad dreht vor dem Öffnen im Probelauf. Der Sicherheitschef legt bisher nach Gefühl still. Vier Fragen, dann **Entscheidung 1**: die Grenze, bei der ein ehrliches Rad höchstens mit der Wahrscheinlichkeit stillsteht, die die Spielaufsicht erlaubt (1, 5 oder 10 %).
3. **Nach dem Fund:** Die Technikerin findet den Magneten und misst die gezinkte Trefferchance. Es gilt die richtige Grenze aus Entscheidung 1, unabhängig von der eigenen Wahl. Vier Fragen, dann **Entscheidung 2**: die Grenze, bei der ein gezinktes Rad höchstens mit 1, 2, 5 oder 10 % weiterläuft und möglichst wenige ehrliche stillstehen.
4. Bilanz.

Vier Fälle je Rad. Beim Neustart wird der letzte Fall nicht wiederholt.

| | Möglichkeiten |
|---|---|
| `seite` | Gezinkte Räder treffen zu `oft` (Casino geschädigt, rechtsseitig) oder zu `selten` (Gäste betrogen, linksseitig) |
| `grenze` | Die neue Grenze liegt über (`hoch`) oder unter (`runter`) der alten |

Wie viele Räder im Saal gezinkt sind, erfährt niemand; diese Frage gehört Deadstock. Fragen mit „angenommen, alle Räder sind ehrlich“ sind ausdrücklich ausgedacht, die Generalprobe hat eine festgelegte Zahl.

## Fragen

| Nr. | Wert | Inhalt |
|---|---|---|
| 0 | klein | Durchschnitt eines ehrlichen Rads: Treffer, Chips in Dollar oder Drehs ohne Treffer |
| 1 | klein | acht Probeläufe antippen: Welche Räder stehen nach der bisherigen Regel still? Eines liegt genau auf der Grenze, eines ist auf der falschen Seite auffällig |
| 2 | groß | bisherige Regel: Wie wahrscheinlich steht ein ehrliches Rad still oder läuft weiter? (Fehler 1. Art) |
| 3 | klein | ehrliche Räder, die im Schnitt stillstehen, oder mindestens ein Stillstand in mehreren Nächten |
| 4 | klein | Unterschied der Auszahlung in Dollar oder Durchschnitt eines gezinkten Rads |
| 5 | groß | Vorschlag der Direktorin: Wie wahrscheinlich rutscht ein gezinktes Rad durch oder fliegt auf? (Fehler 2. Art) |
| 6 | klein | Wie viel-mal so wahrscheinlich sind genau k Treffer bei einem gezinkten Rad, oder wie viele gezinkte laufen im Schnitt weiter? |
| 7 | groß | Trefferzahl, ab der die Säule des gezinkten Rads höher ist als die des ehrlichen |

Die Fragen 6 (erste Fassung) und 7 gehen etwas über die Checks hinaus.

## Wertung

| | sehr gut | brauchbar | daneben |
|---|---|---|---|
| Entscheidung 1 | die Grenze mit dem größten erlaubten Ablehnungsbereich | erlaubt, einen Treffer nachsichtiger | verboten oder noch nachsichtiger |
| Entscheidung 2 | die Grenze mit dem kleinsten Ablehnungsbereich, der sicher genug ist | sicher genug, einen Treffer strenger | zu unsicher oder noch strenger |

Gewertet wird nie, wie ein Lauf ausgeht. Höchstens 750 Punkte, schlechtester Durchgang −550.

Raten und typische Fehler, Punkte im Mittel über alle Fälle (von 100):

- **Entscheidung 1:** letzter erlaubter Wert statt Grenze 0, falsche Seite 0, Erwartungswert als Grenze 0, bisherige Regel lassen 0, nur „genau k“ gerechnet 1, zweiseitig gerechnet 25, immer 5 % angenommen 38. Faustregeln: ein σ 0, anderthalb σ 27, zwei σ 13, drei σ 1; am weitesten kommt „zwei σ, nach innen gerundet“ mit 31 (bei 5 % 81, sonst höchstens 10).
- **Entscheidung 2:** alte Grenze lassen 0, Vorschlag der Direktorin 0, Durchschnitt des gezinkten Rads 0, falsche Seite 0, mit ehrlicher Trefferchance gerechnet 2, altes Niveau 7, Schnittpunkt der Histogramme 8, Mitte zwischen den Durchschnitten 16, zwei σ um das gezinkte Rad 31, eins zu unsicher 0, eins zu streng 50.
- **Näherung:** Der Lernbereich lehrt Probieren mit dem Rechner, damit ist die volle Punktzahl immer erreichbar. Wer die Normalverteilung nimmt, kommt mit Stetigkeitskorrektur auf 82, ohne auf 47. Deshalb sagt die Aufsicht vor der Entscheidung, dass sie mit dem Binomial-Rechner nachrechnet und eine Näherung nicht genügt; die Direktorin verlangt ebenfalls genaues Rechnen.

## Zahlen

- Der Durchschnitt des ehrlichen Rads ist immer ganz. Probeläufe: Silver Comet 200 bis 500 Drehs, Mustang 100 bis 400, Cactus Queen 60 bis 240.
- Alte und neue Grenze liegen mindestens zwei Treffer auseinander. Mit der neuen Grenze steht ein ehrliches Rad höchstens mit 30 % still.
- Keine Wahrscheinlichkeit liegt so knapp an der Vorgabe, dass die vier Nachkommastellen des Rechners in die Irre führen.
- Der Schnittpunkt aus Frage 7 ist nie die Lösung von Entscheidung 2, der Vorschlag der Direktorin bringt dort nie Punkte.
- Kein Wert aus der Liste typischer Fehler wird als richtige Antwort angenommen; solche Zahlensätze verwirft die Ziehung.

## Besonderheiten

- **Die Seite entscheidet der Schüler:** Gefragt ist nur „Bei welcher Trefferzahl liegt deine Grenze?“. Dass ein auffälliges Rad über oder unter dem Durchschnitt liegt, steckt in der Lage („treffen zu selten“).
- **Die Grenze zählt zum Stilllegen**, wie im Skript. Das steht bei beiden Entscheidungen und wird in Frage 1 geübt.
- **Zwei Histogramme übereinander:** oben ehrlich, unten gezinkt, dieselbe Achse und Grenze. Unter dem Zeiger wandert die Grenze probeweise mit, die Farben folgen (rot und orange wie im Widget des Skripts). Wahrscheinlichkeiten zeigt es nicht. Vor dem Fund bleibt die untere Hälfte leer. Bei Fragen zum Vorschlag steht dessen Grenze im Bild.
- Bis zur Lösung der ersten Frage jedes Teils steht rechts das Rad, sonst ließe sich der Durchschnitt an der höchsten Säule ablesen.
- **Läufe:** Jeder Dreh jedes Rads wird einzeln ausgelost, jeder Punkt ist ein Rad und wandert mit seiner Trefferzahl. Zuerst probiert die Aufsicht die Regel an 40 versiegelten, ehrlichen Rädern aus, danach folgt die Generalprobe mit 30 ehrlichen und 30 gezinkten.
- **Beträge** stehen als „Dollar“ im Text, nicht als Zeichen: Zwischen zwei `$` setzt MathJax Formeln.

## Dateien und Prüfen

- `logik.js`: Zahlenziehung, Fragen, Wertung, Berichte, ohne Oberfläche. `index.html`: Lage, Läufe, Entscheidungen.
- `pruefe_logik.js`: `deno run --allow-read --allow-write pruefe_logik.js zahlen.json` prüft 1 800 Partien und schreibt die Werte heraus.
- `pruefe_logik.py`: `python pruefe_logik.py zahlen.json` rechnet sie unabhängig mit ganzen Zahlen und Brüchen nach, beide Entscheidungen durch Durchprobieren aller Grenzen, dazu die Gleichungen und Wahrscheinlichkeiten in den Rechenwegen und Berichten.
- Oberfläche, aus dem Hauptordner: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/bude-1/gezinkt`.

Einzelne Stelle: `?seed=7&wahl=queen&seite=oft&grenze=runter&fast&gelesen#schritt=5`. Schritt 0 bis 12: 4 ist Entscheidung 1, 5 die Prüfung der Aufsicht, 6 der Fund, 10 Entscheidung 2, 11 die Generalprobe, 12 die Bilanz.
