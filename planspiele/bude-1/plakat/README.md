# Das Plakat (Die Bude, Stufe „Schulfest“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, Plan in `docs/plattform/bude-kapitelplan.md`, gebaut am 2026-12-26, Sichtung offen. Checks: ZG 05 (zwei fehlende Wahrscheinlichkeiten), ZG 01 (Verteilung aus einem Baumdiagramm), ZG 04 (fehlender Wert). Läuft auf dem Baustein `../../kapitel-baustein/`, Räder, Rechner und Bilder kommen aus `../../bude-gemeinsam/`.

## Ablauf

1. Rad wählen: Konfettirad (1 €), Discorad (2 €), Löwenrad (5 €).
2. **Sonntagvormittag:** Das Plakat von Frau Brandt (Getränke Brandt) nennt den Anteil der Gewinnfelder oder der Nieten und verspricht, dass mindestens ein bestimmter Anteil der Einsätze zurückgeht. Vier Fragen, dann **Entscheidung 1**: Auf wie viele Felder kommt der kleine, auf wie viele der große Preis?
3. **Sonntagnachmittag:** Herr Krause hat wieder eine Bude und lockt mit Doppeldrehs. Eine Frage zu seinem Spiel, dann zieht die Klasse nach: zwei Drehs für einen Einsatz, ein Treffer bringt weiter den kleinen Preis. Drei Fragen, dann **Entscheidung 2**: der kleinste Preis für zwei Treffer, mit dem das Plakat noch stimmt.
4. Bilanz.

Vier Fälle je Rad. Beim Neustart wird der letzte Fall nicht wiederholt.

| | Möglichkeiten |
|---|---|
| `plakat` | Es nennt den Anteil der Gewinnfelder (`gewinne`) oder der Nieten (`nieten`) |
| `zweit` | Zweiter Dreh am `eigen`en Rad oder an einem mit anderer Felderzahl (`anderes`) |

## Wertung

| | sehr gut | brauchbar | daneben |
|---|---|---|---|
| Entscheidung 1 | beide Angaben stimmen genau | richtige Zahl an Gewinnfeldern, ein großer Preis statt eines kleinen zu viel | alles andere |
| Entscheidung 2 | der kleinste ausreichende Preis | 0,50 € mehr | alles andere |

„Brauchbar“ heißt also immer: Das Plakat stimmt, aber es kostet etwas mehr als nötig. Gewertet wird nie, wie der Tag ausgeht.

- Fünf kleine und drei große Fragen, höchstens 750 Punkte, schlechtester Durchgang −550.
- Raten und typische Fehler, Punkte im Mittel über alle Fälle (von 100):
  - Entscheidung 1, Zahl der Gewinnfelder schon richtig: halb und halb 26, zwei Drittel kleine Preise 21, drei Viertel 6, Probe des Fünftklässlers lassen 0. Nieten mit Gewinnfeldern verwechselt 0. Wer den Einsatz vergisst, liegt nur am Konfettirad richtig, weil er dort 1 € beträgt.
  - Entscheidung 2: nur ein Pfad für einen Treffer 0, Preis von Krause 0, kleinen Preis vergessen 0, alten großen Preis lassen 8, dreifacher Einsatz 15, abgerundet statt aufgerundet 21 (dann geht die Rechnung genau auf).

## Zahlen

- 20 oder 25 Felder, 24 bis 45 % Gewinnfelder, Rückzahlung 60 bis 85 %. Die Aufteilung geht immer genau auf.
- „Halb und halb“ und mehr große als kleine Preise sind zugelassen, kommen aber seltener vor.
- Der gesuchte Preis für zwei Treffer kippt nicht, wenn Wahrscheinlichkeiten auf drei Nachkommastellen gerundet werden. Die Werte für nur einen Pfad und für volle Rückzahlung liegen mindestens zwei Stufen daneben.
- Er liegt mal über und mal unter dem alten großen Preis.

## Besonderheiten

- **Gleichungslöser am Vormittag, Verteilungstabelle am Nachmittag** (`BudeWerkzeug`). Der Löser nennt nur $x$ und $y$; was sie bedeuten und welche Gleichungen gelten, legt man selbst fest.
- **Probe des Fünftklässlers:** Seine Aufteilung hat die richtige Zahl an Gewinnfeldern, aber eine klar falsche Rückzahlung. Wer von ihr aus Feld für Feld tauscht, kommt auch ohne Gleichungen ans Ziel; das ist gewollt.
- **Frage nach dem kleinen Preis am Nachmittag:** Sie heißt nicht „genau ein Treffer“, das steht erst im Tipp. Wer nur einen Pfad zählt, erfährt es in der Rückmeldung, bei Entscheidung 2 im Bericht.
- **Lauf:** Jeder Dreh wird einzeln ausgelost. Das Diagramm zeigt das Ausgezahlte neben der Geraden, die das Plakat verspricht, und der Geraden der eigenen Preise. Der Stempel urteilt über den Durchschnitt, nicht über den Tag.

## Dateien und Prüfen

- `logik.js`: Zahlenziehung, Fragen, Wertung, Berichte, ohne Oberfläche. `index.html`: Lage, Läufe, Entscheidungen.
- `pruefe_logik.js`: `deno run --allow-read --allow-write pruefe_logik.js zahlen.json` prüft 1 800 Partien und schreibt die Werte heraus.
- `pruefe_logik.py`: `python pruefe_logik.py zahlen.json` rechnet sie unabhängig mit Brüchen nach, beide Entscheidungen durch Durchprobieren, dazu die Gleichungen in den Rechenwegen und Berichten.
- Oberfläche, aus dem Hauptordner: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/bude-1/plakat`.

Einzelne Stelle: `?seed=7&wahl=disco&plakat=nieten&zweit=anderes&fast&gelesen#schritt=4`. Schritt 0 bis 12: 4 ist Entscheidung 1, 5 der Vormittag, 6 Krauses Auftritt, 7 der eigene Doppeldreh, 10 Entscheidung 2, 11 der Nachmittag, 12 die Bilanz.
