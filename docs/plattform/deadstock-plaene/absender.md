# Zurück an Absender (Deadstock, Stufe Online-Shop)

Plan für das Kapitel `absender`. Die Beispielpartie hat der Autor am 2026-12-26 bestätigt, samt den Empfehlungen zu den vier offenen Fragen. Was erst danach dazukam, steht unter „Vom Autor noch nicht gesehen“. Gebaut ist nichts.

Rahmen: `../deadstock-kapitelplan.md`, `../spiele-kapitelmuster.md`. Vorbild für Code und Wertung: `planspiele/deadstock-1/scanner/`.

**Seit 2026-12-29 acht Fragen (4 + 4):** Porto und behaltene Paare (unten Frage 6) sind entfallen, die Frage der Shop-Managerin (unten 8) steht an ihrer Stelle vor den Schwestern. Höchstens 750 Punkte. Es gilt die README des Kapitels.

## Worum es geht

- **Checks:** MZE 03 (Pfade addieren) und MZE 05 (Baum zu einem Text aufstellen und auswerten, manche Pfade enden früher).
- **Kern:** Eine Aktion ändert, wie viele Kunden auf Rechnung kaufen. Jede Gruppe schickt so oft zurück wie bisher, die Quote insgesamt ändert sich trotzdem. Ohne diesen Dreh wäre Entscheidung 1 eine Trainingsaufgabe. Er darf beim Bauen nicht wegfallen und im Spiel nicht vorab verraten werden.
- **Abgrenzung zu „Verschollen im Zoll“:** Dort geht Ware Schritt für Schritt verloren, und man rechnet vom Ziel zurück zur Bestellmenge. Hier mischen sich Kundengruppen, und man ändert die Mischung.

## Bezeichnungen

Anteile in Prozent.

| Zeichen | Bedeutung |
|---|---|
| N, M, O | Bestellungen letzter Monat, Aktion, nächster Monat |
| p, q | Anteil auf Rechnung letzten Monat, in der Aktion |
| v, v₂ | Anteil Vorkasse letzten Monat, in der Aktion (nur bei drei Gruppen, sonst 0) |
| r, k, w | Rücksendequote bei Rechnung, Karte, Vorkasse |
| a, b | Anteil getragener Paare unter den Rücksendungen bei Rechnung, bei Karte |
| D | Deckel des Paketdienstes |
| x | höchster Anteil auf Rechnung (Entscheidung 2) |

- Quote letzter Monat: `alt = p·r + (1−p−v)·k + v·w`
- Quote Aktion: `neu = q·r + (1−q−v₂)·k + v₂·w`
- Entscheidung 1: `S = M·neu`
- Entscheidung 2: `x = (D − (1−v₂)·k − v₂·w) / (r−k)`

## Wechselnde Fälle

| Merkmal | Möglichkeiten |
|---|---|
| `aktion` | `rechnung`: „Erst tragen, dann zahlen“, q ist größer als p, die alte Quote ist zu niedrig. `karte`: „10 % Rabatt bei Kartenzahlung“, q ist kleiner als p, die alte Quote ist zu hoch |
| `gruppen` | `zwei`: Rechnung und Karte. `drei`: zusätzlich Vorkasse, deren Rücksendequote im Text steht |
| `deckel` | `verletzt`: x liegt unter q. `eingehalten`: x liegt über q, es dürfen also mehr auf Rechnung kaufen als jetzt |

Kein Text darf verraten, ob der Deckel verletzt ist. Die Antwort „nichts ändern“ gibt es nicht, auch `eingehalten` verlangt die Rechnung.

## Beispielpartie

Wave Pro, 120 €, `aktion=rechnung`, `gruppen=zwei`, `deckel=verletzt`.
N = 1 500, M = 2 000, O = 2 500, p = 40, q = 65, r = 30, k = 10, a = 20, b = 10, D = 16.

### Links, Teil 1

- **Letzter Monat:** 1 500 Bestellungen, 40 % auf Rechnung, der Rest mit Karte. Von den Käufen auf Rechnung kamen 30 % zurück. Insgesamt kamen 270 Paare zurück.
- **Aktion „Erst tragen, dann zahlen“:** 2 000 Bestellungen, davon 65 % auf Rechnung. Wer auf Rechnung kauft, schickt so oft zurück wie bisher. Bei Kartenzahlung ist es genauso.
- **Notizblock**

Die Quote der Karte und die alte Gesamtquote stehen nicht in den Unterlagen. Bei drei Gruppen kommen dazu: Anteil der Vorkasse in beiden Zeiträumen und „Von den Käufen mit Vorkasse kamen … % zurück“.

### Fragen, Teil 1

| Nr. | Art | Person | Wortlaut | Lösung |
|---|---|---|---|---|
| 0 | klein | Buchhalter | „Die Aktion ist vorbei, ich schreibe die Rechnungen. Wie viele werden das?“ | 2 000 · 0,65 = **1 300** |
| 1 | klein | Lagerchefin | „Hier liegen die 270 Rücksendungen vom letzten Monat. Wie viele davon waren auf Rechnung gekauft?“ | 1 500 · 0,4 · 0,3 = **180** |
| 2 | groß | Vertreterin der Kartenfirma | „Wer mit Karte zahlt, weiß, was er will! Wie viel Prozent der Kartenkäufe kamen letzten Monat zurück?“ | 270 − 180 = 90 von 900: **10 %** |
| 3 | klein | Buchhalter | „Für jedes Paar, das letzten Monat zurückkam, haben wir den Kaufpreis erstattet. Wie viel war das?“ | 270 · 120 € = **32 400 €** |

Bei drei Gruppen zieht man in Frage 2 auch die Rücksendungen der Vorkasse ab.

### Entscheidung 1: `faecher`

- **Vorher, Rat des Buchhalters** (`meldung`): „Letzten Monat kamen 18 % zurück. Rechne wieder damit, das sind 360 Paare.“
- **Lagerchefin:** „Für jede Rücksendung miete ich ein Regalfach. Fehlen Fächer, stapeln sich die Pakete im Flur. Leere Fächer kosten trotzdem Miete.“
- **Auftrag:** Mit wie vielen Rücksendungen aus der Aktion planst du?
- **Lösung:** 2 000 · (0,65 · 0,3 + 0,35 · 0,1) = 390 + 70 = **460** (23 %)

| Naheliegender Fehler | Wert | Satz im Bericht |
|---|---|---|
| alte Quote, M · alt | 360 | Rat des Buchhalters: In der Aktion kauften mehr (oder weniger) auf Rechnung als letzten Monat |
| nur Rechnung, M · q · r | 390 | Auch Kartenkunden schicken zurück |
| Quoten gemittelt, M · (r + k) / 2 | 400 | Die Gruppen sind nicht gleich groß |
| Quote der Rechnung für alle, M · r | 600 | So oft schicken nur Kunden auf Rechnung zurück |

**Lauf 1 (6 s):** Pakete fahren je Zahlungsart auf einer eigenen Spur hinaus, ein Teil kehrt um und füllt die gemieteten Fächer. Zu wenige: Der Rest stapelt sich im Flur. Zu viele: Fächer bleiben leer. Zähler: Rücksendungen auf Rechnung, mit Karte (und Vorkasse), gemietete Fächer, Unterschied.
**Bericht:** Tabelle mit einer Zeile je Zahlungsart (Bestellungen, Quote, Rücksendungen), Summe, eigene Zahl, Rat des Buchhalters.

### Ereignis und Links, Teil 2

- **Paketdienst** (`meldung`, zuerst allein): „Ab nächstem Monat dürfen höchstens 16 % eurer Pakete zurückkommen. Sonst kündigen wir den Vertrag.“
- **Nächster Monat:** 2 500 Bestellungen erwartet, ohne Eingriff wieder 65 % auf Rechnung. Deckel 16 %.
- **Aktion, ausgewertet:** Tabelle je Zahlungsart mit Anteil und Rücksendequote, dazu „insgesamt 460 Rücksendungen“.
- **Getragen:** Von den Rücksendungen auf Rechnung kommen 20 % getragen an, bei Karte 10 %. Bei Vorkasse keine.

Die Gesamtquote der Aktion in Prozent (23 %) steht nicht dort, sie gehört zu Entscheidung 2.

### Fragen, Teil 2

| Nr. | Art | Person | Wortlaut | Lösung |
|---|---|---|---|---|
| 4 | klein | Fahrerin des Paketdienstes | „Nächsten Monat fahre ich 2 500 Pakete aus. Wie viele dürfen höchstens zurückkommen?“ | 2 500 · 0,16 = **400** |
| 5 | groß | Schuhputzer | „Zurückgeschickte Paare, die schon getragen sind, landen bei mir. Wie viele sind das aus der Aktion?“ | 390 · 0,2 + 70 · 0,1 = 78 + 7 = **85** |
| 6 | klein | Buchhalter | „Jede Rücksendung kostet uns 6 € Porto. Was macht das bei den 460 aus der Aktion?“ | 460 · 6 € = **2 760 €** |
| 7 | groß | Kundin | „Ich kaufe auf Rechnung, meine Schwester mit Karte, und jede entscheidet für sich. Wie wahrscheinlich schickt genau eine von uns zurück?“ | 0,3 · 0,9 + 0,7 · 0,1 = **34 %** |
| 8 | klein | Shop-Managerin | „Angenommen, 100 Leute zahlen mit Karte statt auf Rechnung. Wie viele Rücksendungen spart uns das im Schnitt?“ | 30 − 10 = **20** |

Frage 5 ist der dreistufige Baum, in dem behaltene Paare früher enden. Frage 8 bereitet den Weg über das Wechseln vor und bleibt immer direkt vor Entscheidung 2.

### Entscheidung 2: `rechnung`

- **Shop-Managerin:** „Ich kann den Anteil der Käufe auf Rechnung mit Werbung erhöhen oder an der Kasse begrenzen. Alle anderen zahlen dann mit Karte und schicken so selten zurück wie die übrigen Kartenkunden.“ Bei drei Gruppen dazu: „Der Anteil der Vorkasse bleibt, wie er ist.“
- **Auftrag:** Wie viel Prozent der Bestellungen dürfen höchstens auf Rechnung gehen, damit der Deckel im Schnitt hält?
- **Ziel:** so viele Käufe auf Rechnung wie möglich, ohne dass im Schnitt mehr als 16 % zurückkommen.
- **Eingabe:** Prozent, eine Nachkommastelle möglich. Werte über 100 − v₂ abweisen, ebenso Dezimalzahlen unter 1 („in Prozent“); beides zählt nicht als Versuch.
- **Lösung: 30 %**
  - Über das Wechseln: Ohne Eingriff kämen 2 500 · 0,23 = 575 zurück, 175 zu viel. Je 100 Wechsel sparen 20, also wechseln 875. Von 1 625 bleiben 750, das sind 30 % von 2 500.
  - Mit Gleichung: 0,3x + 0,1 · (1 − x) = 0,16, also 0,2x = 0,06.

Bericht und Beratung nennen den Weg über das Wechseln zuerst, die Gleichung danach.

| Naheliegender Fehler | Wert | Satz im Bericht |
|---|---|---|
| D : r | 53,3 % | Auch Kartenkunden schicken zurück |
| Dreisatz q · D : neu | 45,2 % | Wer nicht auf Rechnung kauft, zahlt mit Karte und schickt trotzdem manchmal zurück |
| Prozentpunkte q − (neu − D) | 58 % | Ein Prozentpunkt weniger Rechnung senkt die Quote nur um 0,2 Prozentpunkte |
| (D − k) : r | 20 % | Beim Wechsel zählt der Unterschied der beiden Quoten |
| q unverändert | 65 % | Deckel gerissen oder, bei `eingehalten`, Käufe verschenkt |

**Lauf 2 (6 s):** Der Monat läuft, der Zähler der Rücksendungen steigt gegen die Deckellinie (400). Bei 30 % endet er genau darauf (225 + 175). Darüber kündigt der Paketdienst: 53,3 % ergeben rund 517. Darunter bleibt Abstand zur Linie, der Bericht nennt die verschenkten Käufe auf Rechnung.
**Bericht:** Zeilen für die eigene Wahl, die Lösung und den Stand ohne Eingriff, Spalten Rechnung, Karte, (Vorkasse,) Rücksendungen, Quote, Deckel.

### Bilanz

Wie beim Scanner. Satz: „Mit … oder … sieht es anders aus: Mal lockt die Aktion zur Rechnung, mal zur Karte, und nicht jeder Deckel ist zu eng.“

## Zweite Partie als Gegenprobe

`aktion=karte`, `gruppen=drei`, `deckel=eingehalten`, Wave Pro: N = 1 200, M = 2 000, O = 2 000, p = 55, v = 15, q = 35, v₂ = 20, r = 30, k = 10, w = 5, a = 30, b = 20, D = 18.

| Stelle | Ergebnis |
|---|---|
| Frage 1 | 198 von 243 Rücksendungen |
| Frage 2 | 243 − 198 − 9 = 36 von 360, also 10 % |
| Rat des Buchhalters | 20,25 %, gerundet 20,3 %, das sind 405 |
| Entscheidung 1 | 210 + 90 + 20 = 320 (16 %) |
| Frage 5 | 63 + 18 = 81 |
| Entscheidung 2 | erlaubt 360, ohne Eingriff 320, also 40 mehr; je 100 Wechsel 20 mehr, also 200 weitere Käufe auf Rechnung: 700 + 200 = 900 von 2 000, **45 %** |

## Tipps

Hier dürfen Fachbegriffe stehen.

| Nr. | Tipp |
|---|---|
| 0 | Gesucht ist ein Anteil von allen Bestellungen der Aktion. |
| 1 | Zwei Schritte: erst auf Rechnung gekauft, dann zurückgeschickt. Multipliziere entlang des Pfades. |
| 2 | Alle Rücksendungen zusammen sind die Summe der Pfade. Ziehe ab, was du kennst, und beziehe den Rest nur auf die Kartenkäufe. |
| 3 | Jede Rücksendung kostet einmal den Kaufpreis. |
| 4 | Der Deckel ist ein Anteil an allen Paketen. |
| 5 | Der Baum bekommt eine dritte Stufe, aber nur hinter „zurück“. Addiere die Pfade, die mit „getragen“ enden. |
| 6 | Anzahl mal Porto. |
| 7 | „Genau eine“ passt zu zwei Pfaden: nur die Kundin oder nur die Schwester. |
| 8 | Vergleiche, wie viele von 100 bei der einen und bei der anderen Zahlungsart zurückschicken. |

## Zweite Fassungen der kleinen Fragen

| Nr. | Zweite Fassung | Lösung im Beispiel |
|---|---|---|
| 0 | Buchhalter: „Die Aktion ist vorbei. Wie viele Bestellungen wurden nicht auf Rechnung bezahlt?“ | 700 |
| 3 | Lagerchefin: „Und wie viele Paare vom letzten Monat haben die Kunden behalten?“ | 1 230 |
| 6 | Lagerchefin: „Wie viele der 2 000 Paare aus der Aktion sind bei den Kunden geblieben?“ | 1 540 |
| 7 (groß) | Kundin, gleicher Anlass: „Wie wahrscheinlich schickt mindestens eine von uns zurück?“ | 1 − 0,7 · 0,9 = 37 % |
| 8 | Shop-Managerin: „Angenommen, 100 Leute zahlen auf Rechnung statt mit Karte. Wie viele Rücksendungen kommen im Schnitt dazu?“ | 20 |

Die Fassung von Frage 8 wird unabhängig vom Merkmal `deckel` gezogen, sonst verrät sie den Fall. Frage 1, 2, 4 und 5 haben eine Fassung.

## Ziehung

### Bereiche

| Größe | Werte |
|---|---|
| p | 10 bis 80 in Fünferschritten |
| q | 20 bis 80 in Fünferschritten, mindestens 15 Prozentpunkte über p (`rechnung`) oder unter p (`karte`) |
| r | 20, 25, 30, 35, 40 |
| k | 4, 5, 6, 8, 10, 12, dabei r − k mindestens 12 |
| v, v₂ | 10, 15, 20 (nur `drei`), p + v und q + v₂ höchstens 90 |
| w | 2, 3, 4, 5, kleiner als k |
| a, b | a aus 10, 20, 25, 30; b aus 5, 10, 20; a größer als b |
| D | 7 bis 32 ganzzahlig; `verletzt`: mindestens 1,5 Punkte unter der Quote der Aktion; `eingehalten`: mindestens 1 Punkt darüber |

| Sneaker | Preis | N | M und O |
|---|---|---|---|
| Nova Lite | 50, 60, 70 € | 4 000, 5 000, 6 000 | 6 000, 8 000, 10 000 |
| Wave Pro | 110, 120, 130 € | 1 000, 1 200, 1 500, 2 000 | 2 000, 2 500, 3 000 |
| Onyx High | 260, 280, 300 € | 200, 300, 400, 500 | 400, 500, 600, 800 |

Die Preise sind ein Vorschlag und müssen zu „Verschollen im Zoll“ passen. Sie wirken nur auf Frage 3.

### Bedingungen

1. x liegt zwischen 15 % und 95 % − v₂ und hat höchstens eine Nachkommastelle.
2. Ganze Zahlen: Bestellungen und Rücksendungen jeder Gruppe in beiden Zeiträumen, getragene Paare je Gruppe, O · D.
3. Alle Fehler aus der Tabelle zu Entscheidung 1 und die Hochrechnung der alten Anzahl (N · alt) liegen mehr als 10,5 % neben S.
4. Alle Fehler aus der Tabelle zu Entscheidung 2, der Deckel D selbst und die Antwort 50 % liegen mehr als 10,5 % neben x.

Bedingung 2 schließt die Rücksendungen im nächsten Monat nicht ein. Wo sie im Lauf nicht aufgehen, wird erst die Anzeige gerundet, nie die Wertung.

### Reihenfolge

Erst die Anteile und D je Fall auflisten (Bedingungen 1, 3 und 4 ohne N · alt), daraus ziehen, dann N, M, O, a und b, bis der Rest hält. Alles in einem Zug zu verwerfen braucht in ungünstigen Fällen Hunderttausende Versuche.

Probelauf in Python mit 300 Partien je Sneaker und Fall (7 200 insgesamt): immer erfolgreich, höchstens 3 653 Versuche, je 300 Partien mindestens 288 verschiedene Zahlensätze. Die Liste hat bei zwei Gruppen 246 bis 1 454 Einträge, bei drei bis zu 31 496. Für das Spiel genügt es, bei drei Gruppen v, v₂ und w vorab zu ziehen. Die Quote der Aktion liegt zwischen 7 % und 31,6 %, 17 % der Lösungen x haben eine Nachkommastelle.

## Wertung

- Entscheidungen wie beim Scanner: höchstens 2 % neben der Lösung sehr gut, höchstens 10 % brauchbar, sonst daneben.
- Sechs kleine und drei große Fragen, zwei Entscheidungen: höchstens 800 Punkte, schlechtester Durchgang −600.
- Anzahlen und Beträge exakt. Frage 2 exakt in Prozent. Frage 7 auf ganze Prozent genügt.

Ertrag einfacher Ratestrategien im Probelauf, Punkte im Mittel (von 100):

| Strategie | Punkte |
|---|---|
| jeder Fehler aus den Tabellen | 0 |
| Entscheidung 1, immer dieselbe Quote, passend zur Aktion | höchstens 25 |
| Entscheidung 1, alte Quote mal bestem festen Faktor (1,35 oder 0,75) | höchstens 39 |
| Entscheidung 2, immer derselbe Anteil über alle Fälle | höchstens 18 |
| Entscheidung 2, bester fester Anteil bei bekanntem Fall `deckel` | höchstens 36 |

## Werkzeug und gemeinsame Dateien

### Baumblatt (`planspiele/deadstock-gemeinsam/blatt.js`)

Nötig ist eine strenge Fassung, die auch „Verschollen im Zoll“ braucht:

- **Ergänzt nichts:** keine Gegenwahrscheinlichkeiten, Produkte oder Summen. Pfadenden und Pfadsummen sind Eingabefelder statt Knöpfe (heute `wert`, dann `feld`), `loese` läuft nur für die Prüfung.
- **Meldet nur**, wenn alle Äste an einem Punkt eingetragen sind und zusammen nicht 1 ergeben. Ob ein Produkt stimmt, sagt es nicht.
- **Übernahme:** Ein Klick auf einen eingetragenen Wert setzt ihn in den Taschenrechner, ohne das Feld unbedienbar zu machen (etwa über einen kleinen Pfeil am Feld).
- **Beschriftung als Angabe:** Äste und Ereignisse kommen aus dem Kapitel, `F`, `A`, `Nord`, `Hafen`, `Rico` und die Hinweiszeilen dürfen nicht mehr fest im Blatt stehen. Der Scanner übergibt seine heutigen Texte und sieht danach unverändert aus.

Formen in diesem Kapitel:

| Reiter | Aufbau |
|---|---|
| Zahlungsarten | zwei oder drei Äste (Rechnung, Karte, Vorkasse), dann „zurück“ und „behalten“ |
| Mit getragen | wie oben, hinter „zurück“ eine dritte Stufe „getragen“ und „wie neu“; „behalten“ endet früher. Ab Frage 5 |
| Leerer Baum | zwei Stufen mit je zwei Ästen ohne Beschriftung, für die Schwestern in Frage 7. Ab Frage 5 |

Neu ist damit auch die dritte Stufe. Sie muss bei drei Ästen in die rechte Spalte passen (1366 × 768); reicht der Platz nicht, entfällt sie bei Vorkasse, denn dort kommt nichts getragen zurück. `pruefe_blatt.js` bekommt Fälle für die strenge Fassung (nie ein ergänzter Wert) und die dritte Stufe.

### Weitere gemeinsame Dateien

- `ware.js`: Liste `ONLINESHOP` mit Nova Lite, Wave Pro, Onyx High (`key`, Name, Unterzeile, Text), einmal für beide Kapitel der Stufe.
- `bilder.js`: die drei Sneaker, die Kulisse der Stufe (derselbe Ort wie beim Zoll) und Personen: Buchhalter und Lagerchefin (gibt es schon), Vertreterin der Kartenfirma, Fahrerin des Paketdienstes, Schuhputzer, Kundin, Shop-Managerin. Für die Läufe Pakete, Regalfächer, Flur.
- `deadstock.css`: eigene Farben der Stufe, nach dieser Datei geladen.
- `plan.js`: `folgt` streichen, wenn das Kapitel steht. Der Kurztext „Wer darf noch auf Rechnung kaufen?“ passt.
- Taschenrechner aus dem Baustein, kein Gleichungslöser.

## Prüfen beim Bauen

- `pruefe_logik.js` und `pruefe_logik.py` wie beim Scanner: viele Partien über alle acht Fälle und drei Sneaker, Sollwerte unabhängig nachgerechnet, x gegen Durchprobieren, Ratestrategien.
- Beide Beispielpartien als feste Prüffälle.
- Bildschirme mit drei Gruppen messen, dort sind Unterlagen, Blatt und Bericht am höchsten.
- Verrät ein Text den Fall `deckel` oder die geänderte Mischung?

## Vom Autor noch nicht gesehen

- die zweiten Fassungen der Fragen 0, 3, 6, 7 und 8
- der Name der zweiten Aktion („10 % Rabatt bei Kartenzahlung“)
- Preise der drei Sneaker (nur 120 € für Wave Pro stand in der Beispielpartie)
- die Tipps und die Sätze im Bericht
- der Reiter „Leerer Baum“

## Offen für den Abgleich

- Preise und Bestellmengen der Stufe mit „Verschollen im Zoll“ abstimmen, ebenso Personen und Kulisse.
- Eine strenge Fassung des Blatts für beide Kapitel, nicht zwei.
- Kostet das Blatt ohne jede Ergänzung zu viel Zeit? Erst beim Spielen zu klären.
