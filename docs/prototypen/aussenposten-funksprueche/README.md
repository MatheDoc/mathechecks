# Prototyp: Zwei Funksprüche (Außenposten, Stufe Mondwerft)

Drittes Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, Stand 2026-12-22, Sichtung durch den Autor offen. Dort stehen die allgemeinen Regeln (Ablauf, Punkte, Hilfen), hier nur der Prototyp. Eigenständig: `index.html` per Doppelklick öffnen, Formeln kommen von MathJax (CDN). Nicht mit `planspiele/aussenposten/` verbunden, dort ist nichts geändert. Hintergrund: `AUFTRAG.md`.

## Ablauf

1. Station wählen, die zuerst funkt: Farside (2 bis 6 Module je Sorte), Tycho (7 bis 16), Kepler (28 bis 70). Jede Partie zieht Baupläne, Zahlen und Lage neu.
2. Erster Funkspruch: fünf Fragen, dann **Entscheidung 1**: Wie viel Erz, Eis und Silikat wird nachbestellt?
3. Zweiter Funkspruch: Eine andere Station will so viele vollständige Sätze wie möglich. Zwei Fragen, dann das **Ereignis**, noch eine Frage, dann **Entscheidung 2**: Wie viele Sätze sagst du zu?
4. Bilanz.

18 Fälle je Station. Beim Neustart wird der letzte Fall nicht wiederholt.

| | Möglichkeiten |
|---|---|
| Lage | A: zwei Rohstoffe fehlen, B: das Lager reicht (richtig ist 0, 0, 0), C: einer fehlt |
| Ereignis | `leck`: das Leck senkt die höchste Zusage, `harmlos`: es ändert sie nicht, `verh`: anderes Mengenverhältnis |
| Engpass | `klein`: der kleinste Bestand ist der Engpass, `anders`: er ist es nicht (doppelt so häufig) |

Das Ereignis kommt anders als in den ersten beiden Prototypen erst nach der siebten Frage: So muss man selbst prüfen, ob die Ergebnisse im Notizblock noch gelten. Nach dem beschädigten Tank fragt danach niemand.

## Wertung

| | sehr gut | brauchbar | daneben |
|---|---|---|---|
| Bestellung | genau die Fehlmengen | alles gedeckt, zusammen höchstens 10 % des Bedarfs zu viel | etwas fehlt oder mehr zu viel |
| Zusage | genau die größte Zahl | bis zu 10 % (aufgerundet) darunter | darüber oder weiter darunter |

- Höchstens 750 Punkte. Wer alles kauft und beide Male danebenliegt, landet bei −50.
- Ein Umschlag kommt nicht vor, hier gibt es kein verdecktes Angebot.
- Raten, Punkte im Mittel über alle Fälle (von 100): nichts bestellen 33 (richtig nur in Lage B), ganzen Bedarf bestellen 0, Summe durch Summe 0, kleinster Bestand 50 bei gleich häufigen Fällen, im Spiel seltener richtig (`anders` ist doppelt so häufig).
- In 82 % der Partien mit Fehlmenge täuscht die Summe: Insgesamt liegt genug im Lager.

## Besonderheiten

- **Drei Zahlen als Antwort** gibt es bei Frage 4 (Träger, Zellen, Paneele) und bei der Bestellung, jeweils mit beschrifteten Feldern. Stimmt bei der Frage nur ein Teil, heißt es „Zwei der drei Zahlen stimmen“, aber nicht, welche. Die Eingaben bleiben stehen. Bei der Bestellung gilt der erste Versuch, dort zeigt der Bericht jede Zeile einzeln.
- **Alle Antworten sind ganze Zahlen.** Ein leeres Feld oder eine Kommazahl zählt nicht als Fehlversuch.
- **$RE$ ist nirgends vorgegeben.** Der Rechenweg zeigt den Weg über die Bauteile.
- **Matrizenrechner zum Anklicken:** zwei Plätze für $RZ$, $ZE$, eine eigene Spalte oder eines der letzten drei Ergebnisse. Er meldet nur unpassende Formate. Ergebnisse heißen „Erg. 1“ und haben keine Zeilennamen. Ein Klick auf eine Matrix unter dem Diagramm legt sie ebenfalls hinein.
- **Ausfall:** Bei einer der drei großen Fragen startet der Matrizenrechner neu (`ausfall` in `logik.js`). Es bleiben Diagramm, Taschenrechner und Notizblock. Wer im Diagramm auf einen Kasten tippt oder zeigt, sieht dessen Pfeile hervorgehoben.
- **Rohstoffe in Tonnen.** Beim Bauen geht nichts verloren, deshalb lässt sich auch nach dem Gewicht fragen.
- **Tanks im Lauf** haben jeder eine eigene Skala: Voll ist, was da ist (im ersten Lauf der Bedarf, falls er größer ist). So sieht man, welcher Tank sich am schnellsten leert. Gebaut wird Stück für Stück, bis ein Tank für das nächste Stück nicht reicht.
- Hilfen heißen hier „Im Leitstand nachfragen“ und „Ingenieurin beauftragen“. Mit dem Tipp verschwindet der Funkspruch über der Frage, sonst passt es nicht auf 768 Pixel; die Angaben stehen auch links.

## Dateien und Prüfen

- `logik.js`: Hilfen (aus der Abendshow übernommen), Rückmeldung, Matrizen und Tanks, Zahlenziehung, Fragen, Wertung, Berichte. Ohne Oberfläche.
- `index.html`: Oberfläche.
- `pruefe_logik.js`: `deno run --allow-read --allow-write pruefe_logik.js zahlen.json` prüft 2 160 Partien und schreibt die Werte heraus.
- `pruefe_logik.py`: `python pruefe_logik.py zahlen.json` rechnet sie unabhängig nach, die Antworten aus Rohdaten und Fragetext, dazu die Gleichungen in den Rechenwegen.

Stand 2026-12-22: beide ohne Fehler. Zusätzlich 24 Partien im Browser durchgeklickt (Edge ohne Fenster, 1366 × 768), je zur Hälfte alles richtig und alles falsch mit gekaufter Lösung: kein Skriptfehler, kein Bildschirm höher als das Fenster.

Zum Ansehen einzelner Stellen: `?seed=7&station=tycho&lage=A&ereignis=leck&engpass=anders#schritt=5`. Schritt 0 bis 12: 5 ist die Bestellung, 6 der erste Lauf, 9 die Frage nach dem Ereignis, 10 die Zusage, 11 der zweite Lauf, 12 die Bilanz. `?ausfall=teile` (oder `bedarf`, `saetze`) legt den Ausfall fest. `?fast` lässt die Animation weg, `&falsch` kauft davor alles und entscheidet schlecht.
