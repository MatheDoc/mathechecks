# Zwei Funksprüche (Außenposten, Stufe „Mondwerft“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, aus dem Prototyp `docs/prototypen/aussenposten-funksprueche/` am 2026-12-25 ins Spiel übertragen, Sichtung offen. Läuft auf dem Baustein `../../kapitel-baustein/`, Güter, Diagramm, Matrizenrechner und Bilder kommen aus `../../aussenposten-gemeinsam/`. Startseite, Schlösser und Punktestand kommen aus dem Spiel (`../README.md`).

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

Das Ereignis kommt erst nach der siebten Frage: So muss man selbst prüfen, ob die Ergebnisse im Notizblock noch gelten. Nach dem getroffenen Lager fragt danach niemand.

## Wertung

| | sehr gut | brauchbar | daneben |
|---|---|---|---|
| Bestellung | genau die Fehlmengen | alles gedeckt, zusammen höchstens 10 % des Bedarfs zu viel | etwas fehlt oder mehr zu viel |
| Zusage | genau die größte Zahl | bis zu 10 % (aufgerundet) darunter | darüber oder weiter darunter |

- Fünf kleine und drei große Fragen, höchstens 750 Punkte. Wer alles kauft und beide Male danebenliegt, verliert 550 Punkte und steht mit dem Startguthaben bei −50.
- Raten, Punkte im Mittel über alle Fälle (von 100): nichts bestellen 33 (richtig nur in Lage B), ganzen Bedarf bestellen 0, Summe durch Summe 0, kleinster Bestand 50 bei gleich häufigen Fällen, im Spiel seltener richtig.
- In 82 % der Partien mit Fehlmenge täuscht die Summe: Insgesamt liegt genug im Lager.

## Erste Frage

Vier Varianten, gleich häufig: Ersatzteile (`ersatz`), Probestücke (`probe`), Gewicht (`gewicht`) und die **fehlende Spalte** (`spalte`, neu gegenüber dem Prototyp).

- Im Rechner fehlen in $ZE$ die Zahlen für ein Modul, die drei Zahlen werden aus dem Diagramm übertragen. Welches Modul es ist, wird gezogen (`luecke` im Szenario). In etwa 38 % dieser Fälle enthält die Spalte eine 0, weil ein Pfeil fehlt; der Tipp sagt, dass dann eine 0 hineingehört.
- Bis zur Lösung steht dort „?“, schon beim ersten Funkspruch: in $ZE$ unter dem Diagramm und im Matrizenrechner, der mit $ZE$ nicht rechnet. `matrizen(s, geloest)` in `logik.js` liefert die Fassung mit Lücken, die Oberfläche bekommt keine andere. Nur das Diagramm ist vollständig.
- Danach ist die Spalte ergänzt und bis zur nächsten Frage grün.

## Besonderheiten

- **Drei Zahlen als Antwort** gibt es bei der fehlenden Spalte, bei Frage 4 (Träger, Zellen, Paneele) und bei der Bestellung. Stimmt bei einer Frage nur ein Teil, heißt es „Zwei der drei Zahlen stimmen“, aber nicht, welche. Bei der Bestellung gilt der erste Versuch, dort zeigt der Bericht jede Zeile einzeln.
- **Alle Antworten sind ganze Zahlen.** Ein leeres Feld oder eine Kommazahl zählt nicht als Fehlversuch.
- **$RE$ ist nirgends vorgegeben.** Der Rechenweg zeigt den Weg über die Bauteile.
- **Matrizenrechner:** meldet nur unpassende Formate. Ergebnisse heißen wie ihre Rechnung, etwa „RZ·ZE“, die Bedeutung nennt er nicht.
- **Ausfall:** Bei einer der drei großen Fragen startet der Matrizenrechner neu (`ausfall` in `logik.js`). Es bleiben Diagramm, Taschenrechner und Notizblock.
- **Vorräte im Lauf** haben jeder eine eigene Skala: Voll ist, was da ist (im ersten Lauf der Bedarf, falls er größer ist). So sieht man, welcher am schnellsten zur Neige geht.

## Dateien und Prüfen

- `logik.js`: Zahlenziehung, Fragen, Wertung, Berichte, ohne Oberfläche. `index.html`: Lage, Läufe, Entscheidungen.
- `pruefe_logik.js`: `deno run --allow-read --allow-write pruefe_logik.js zahlen.json` prüft 2 160 Partien und schreibt die Werte heraus.
- `pruefe_logik.py`: `python pruefe_logik.py zahlen.json` rechnet sie unabhängig nach, die Antworten aus Rohdaten und Fragetext, dazu die Gleichungen in den Rechenwegen.
- Oberfläche, aus dem Hauptordner: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/aussenposten-1/funksprueche`. Prüft auch, dass die fehlende Spalte bis zur Lösung nicht zu sehen ist.

Einzelne Stelle: `?seed=7&wahl=tycho&lage=A&ereignis=leck&engpass=anders#schritt=5`. Schritt 0 bis 12: 5 ist die Bestellung, 6 der erste Lauf, 9 Ereignis und Frage danach, 10 die Zusage, 11 der zweite Lauf, 12 die Bilanz. `?luecke=0` (Wohnmodul) oder `1` (Labormodul) stellt als erste Frage die nach der fehlenden Spalte, `?ausfall=teile` (oder `bedarf`, `saetze`) legt den Ausfall fest.
