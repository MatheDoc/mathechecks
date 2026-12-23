# Prototyp: Zwei Funksprüche (Außenposten, Stufe Mondwerft)

Drittes Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, Stand 2026-12-23. Erste Sichtung durch den Autor (Tycho): „sehr schönes, tragfähiges Szenario“, seine Punkte sind eingearbeitet, die neue Fassung hat er noch nicht gesehen. Dort stehen die allgemeinen Regeln (Ablauf, Punkte, Hilfen), hier nur der Prototyp. Läuft auf dem gemeinsamen Baustein `../../../planspiele/kapitel-baustein/` (Aufbau, Angaben und Prüfen in dessen README). `index.html` per Doppelklick öffnen. Nicht mit `planspiele/aussenposten/` verbunden, dort ist nichts geändert. Hintergrund: `AUFTRAG.md`.

## Ablauf

1. Station wählen, die zuerst funkt: Farside (2 bis 6 Module je Sorte), Tycho (7 bis 16), Kepler (28 bis 70). Jede Partie zieht Baupläne, Zahlen und Lage neu.
2. Erster Funkspruch: fünf Fragen, dann **Entscheidung 1**: Wie viel Erz, Eis und Silikat wird nachbestellt?
3. Zweiter Funkspruch: Eine andere Station will so viele vollständige Pakete (Module im festen Verhältnis) wie möglich. Zwei Fragen, dann das **Ereignis**, noch eine Frage, dann **Entscheidung 2**: Wie viele Pakete sagst du zu?
4. Bilanz.

18 Fälle je Station. Beim Neustart wird der letzte Fall nicht wiederholt.

| | Möglichkeiten |
|---|---|
| Lage | A: zwei Rohstoffe fehlen, B: das Lager reicht (richtig ist 0, 0, 0), C: einer fehlt |
| Ereignis | `leck`: ein Meteorit trifft ein Lager und senkt die höchste Zusage, `harmlos`: es ändert sie nicht, `verh`: anderes Mengenverhältnis |
| Engpass | `klein`: der kleinste Bestand ist der Engpass, `anders`: er ist es nicht (doppelt so häufig) |

Das Ereignis kommt anders als in den ersten beiden Prototypen erst nach der siebten Frage: So muss man selbst prüfen, ob die Ergebnisse im Notizblock noch gelten. Nach dem getroffenen Lager fragt danach niemand.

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

- **Nur eine Sprechblase:** Funkspruch und Alarm kommen auf einem eigenen Bild mit „Verstanden“ (`meldung` in `index.html`), danach stehen sie links. Zwei Sprechblasen auf einmal irritierten bei der Sichtung.
- **Drei Zahlen als Antwort** gibt es bei Frage 4 (Träger, Zellen, Paneele) und bei der Bestellung, jeweils mit beschrifteten Feldern. Stimmt bei der Frage nur ein Teil, heißt es „Zwei der drei Zahlen stimmen“, aber nicht, welche. Die Eingaben bleiben stehen. Bei der Bestellung gilt der erste Versuch, dort zeigt der Bericht jede Zeile einzeln.
- **Alle Antworten sind ganze Zahlen.** Ein leeres Feld oder eine Kommazahl zählt nicht als Fehlversuch.
- **$RE$ ist nirgends vorgegeben.** Der Rechenweg zeigt den Weg über die Bauteile.
- **Matrizenrechner zum Anklicken:** zwei Plätze für $RZ$, $ZE$, eine eigene Spalte mit zwei oder drei Zeilen oder eines der letzten drei Ergebnisse. Er meldet nur unpassende Formate. Ergebnisse heißen wie ihre Rechnung, etwa „RZ·ZE“ oder „ZE·(8 | 14)“, die Bedeutung nennt er nicht. Darunter steht, was herauskam: bei Spalten die Zahlen (ältere nur „3er-Spalte“, wenn die Zeile voll ist), sonst das Format. Die ganze Matrix zeigt sich beim Daraufzeigen und beim Einsetzen. Ein Klick auf eine Matrix unter dem Diagramm legt sie ebenfalls hinein.
- **Ausfall:** Bei einer der drei großen Fragen startet der Matrizenrechner neu (`ausfall` in `logik.js`). Es bleiben Diagramm, Taschenrechner und Notizblock. Wer im Diagramm auf einen Kasten tippt oder zeigt, sieht dessen Pfeile hervorgehoben.
- **Rohstoffe in Tonnen.** Beim Bauen geht nichts verloren, deshalb lässt sich auch nach dem Gewicht fragen.
- **Vorräte im Lauf** haben jeder eine eigene Skala: Voll ist, was da ist (im ersten Lauf der Bedarf, falls er größer ist). So sieht man, welcher am schnellsten zur Neige geht. Gebaut wird Stück für Stück, bis ein Vorrat für das nächste Stück nicht reicht.
- Hilfen heißen hier „Im Leitstand nachfragen“ und „Ingenieurin beauftragen“.

## Dateien und Prüfen

- `logik.js`: Rückmeldung, Matrizen und Vorräte, Zahlenziehung, Fragen, Wertung, Berichte. Ohne Oberfläche.
- `index.html`: Oberfläche des Kapitels (Matrizenrechner, Diagramm, Läufe, Kulisse).
- `pruefe_logik.js`: `deno run --allow-read --allow-write pruefe_logik.js zahlen.json` prüft 2 160 Partien und schreibt die Werte heraus.
- `pruefe_logik.py`: `python pruefe_logik.py zahlen.json` rechnet sie unabhängig nach, die Antworten aus Rohdaten und Fragetext, dazu die Gleichungen in den Rechenwegen.
- Oberfläche prüfen, aus dem Hauptordner: `python planspiele/kapitel-baustein/pruefe_bild.py docs/prototypen/aussenposten-funksprueche`.

Stand 2026-12-23: Logik ohne Fehler, 36 Partien im Browser ohne Befund.

Zum Ansehen einzelner Stellen: `?seed=7&wahl=tycho&lage=A&ereignis=leck&engpass=anders#schritt=5`. Schritt 0 bis 12: 5 ist die Bestellung, 6 der erste Lauf, 9 Ereignis und Frage danach, 10 die Zusage, 11 der zweite Lauf, 12 die Bilanz. `?ausfall=teile` (oder `bedarf`, `saetze`) legt den Ausfall fest. `?fast` lässt die Animation weg, `&falsch` kauft davor alles und entscheidet schlecht.
