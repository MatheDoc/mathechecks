# Plan „Acht von acht“ (Deadstock, Stufe Flohmarkt, Kapitel 1)

Stand 2026-12-26. Beispielpartie vom Autor bestätigt („Passt so“). Bauplan für `planspiele/deadstock-1/acht/`, `key` `acht`, Checks ZE 03 und 04. Regeln: `../spiele-kapitelmuster.md`, Vorbild: `planspiele/deadstock-1/scanner/`. Was über die bestätigte Partie hinaus ergänzt wurde, steht unter „Vom Autor noch nicht gesehen“.

## Kern

- **Entscheidung 1:** Mehrere Prüflisten desselben Verkäufers zusammenlegen und daraus den Höchstpreis je Paar bestimmen. Eine Liste mit acht Paaren sagt wenig.
- **Entscheidung 2:** Wie viele Verkäufe ohne Reklamation drücken die Quote unter die Grenze des Siegels?
- **Bild des Kapitels:** der Anteil im Verlauf, erst sprunghaft, dann ruhig. Es kehrt im Werkzeug und in beiden Läufen wieder.

Leichter Einstieg ins Spiel: acht Fragen, davon nur zwei große. Höchstens 700 Punkte (6 · 50 + 2 · 100 + 2 · 100), schlechtester Durchgang −500.

`ablauf: [0, 1, 2, 3, preis, 4, 5, 6, 7, siegel]`

## Fälle

`FAELLE = { zettel: ['gut', 'schlecht'], siegel: ['glatt', 'krumm', 'sicher'] }`, alle sechs gleich häufig.

| Merkmal | Bedeutung |
|---|---|
| `zettel: gut` | Am Samstag waren alle acht Paare echt. Rico wirbt damit. |
| `zettel: schlecht` | Am Samstag waren alle acht gefälscht. Die Händlerin von nebenan rät ab. |
| `siegel: glatt` | Grenze überschritten, R : g geht auf |
| `siegel: krumm` | Grenze überschritten, man muss aufrunden |
| `siegel: sicher` | Grenze eingehalten, Lösung 0. So stimmt „0“ nur in einem Drittel der Partien. |

## Bezeichnungen und Beispielpartie

City Runner, `gut`, `glatt`. Alle Werte in Python nachgerechnet.

| Zeichen | Bedeutung | Beispiel |
|---|---|---|
| V | Erlös je echtem Paar | 60 € |
| nM, eM | Mai: geprüft, echt | 25, 19 |
| nJ, eJ | Juni: geprüft, echt | 47, 27 |
| e8 | Samstag: echt von 8 | 8 (`schlecht`: 0) |
| T, E, p | alle Listen: geprüft, echt, Anteil | 80, 54, 67,5 % |
| N = 2T | Paare, die Rico verkauft | 160 |
| g | Grenze des Siegels | 4 % |
| v₁, v₂, v₃ | verkauft im Juli, August, September | 55, 55, 10 |
| r₁, r₂, r₃ | davon reklamiert | 3, 1, 2 |
| S, R | Summen davon | 120, 6 |

## Unterlagen links

**Teil 1**

- Gewählter Sneaker, Erlös V je echtem Paar. Eine Fälschung darf man nicht verkaufen, sie bringt nichts.
- „Ricos Ware, geprüft von der Schuhmacherin“: Tabelle mit den Spalten `echt` und `gefälscht` für Mai, Juni und letzten Samstag. Beim Mai steht unter „gefälscht“ ein Kaffeefleck, nach Frage 3 die Zahl. **Keine Spalte mit der Gesamtzahl**: Sie zu bilden gehört zu ZE 03.
- Darunter: „Alle Paare stammen aus Ricos Lager. Er mischt seine Kartons vor jedem Markt neu.“ Das begründet, warum man die Listen zusammenlegen darf, und muss stehen bleiben.

**Teil 2** (ab Frage 5)

- Tabelle der Saison: Monat, verkauft, reklamiert. Keine Summenzeile, keine Prozente.
- Regel des Siegels „Geprüfter Händler“: über die ganze Saison höchstens g der verkauften Paare reklamiert.

Dazu der Notizblock wie im Scanner, ab Teil 2 nur mit den Notizen aus Teil 2.

## Meldungen

| Vor | Wer | Text |
|---|---|---|
| Frage 1, `gut` | Rico | „Letzten Samstag wurden acht Paare von mir geprüft. Acht von acht echt! Für 55 € je Paar gehören sie dir, dann verdienst du an jedem 5 €.“ |
| Frage 1, `schlecht` | Händlerin | „Letzten Samstag wurden acht Paare von Rico geprüft. Acht von acht gefälscht! Zahl ihm keinen Cent.“ |
| Frage 5 | Marktleiterin | „Bei mir liegen Reklamationen zu deinen Schuhen. Mal löst sich die Sohle, mal geht eine Naht auf. Das Siegel ‚Geprüfter Händler‘ behält nur, bei wem über die ganze Saison höchstens 4 % der verkauften Paare reklamiert werden.“ |

Die Marktleiterin sagt in allen Fällen dasselbe und verrät nicht, ob das Siegel in Gefahr ist. Vor Entscheidung 2 gibt niemand einen Rat: Ein Rat mit Rechnung zeigte den Ansatz.

## Fragen

Beispielwerte aus der Partie oben. Prozentantworten auf ganze Prozent, `tol` 0,6, Hinweis „Auf ganze Prozent gerundet genügt.“ Dezimalzahl statt Prozent ist kein Fehlversuch (wie im Scanner).

### Teil 1

**1. klein, Einstieg**

- Fassung a, Schuhmacherin: „Im Juni saß ich den ganzen Tag an Ricos Schuhen. Wie viele Paare habe ich da geprüft?“ Lösung nJ = 27 + 20 = **47**.
- Fassung b, Händlerin: „Stell dir vor, du hättest alle echten Paare vom Juni verkauft. Wie viel Geld wäre das gewesen?“ Lösung eJ · V = 27 · 60 € = **1 620 €**.
- Tipp a: Die Liste nennt echte und gefälschte Paare getrennt. Tipp b: Nur die echten Paare bringen Geld.

**2. klein, relative Häufigkeit**

- Fassung a, Stammkundin: „Ich habe im Juni ein Paar von Rico gekauft. Wie viel Prozent der geprüften Paare waren an dem Tag echt?“ Lösung eJ : nJ = 27 : 47 ≈ **57 %**.
- Fassung b, Stammkundin: „… Wie viel Prozent der geprüften Paare waren an dem Tag gefälscht?“ Lösung 20 : 47 ≈ **43 %**.
- Tipp: Gesucht ist die relative Häufigkeit. Geteilt wird durch alle Paare, die an dem Tag geprüft wurden.
- Bekannt: Anteil der anderen Sorte; Verhältnis echt zu gefälscht (135 %) und umgekehrt (74 %).

**3. groß, rückwärts rechnen**

- Schuhmacherin: „Über meine Mai-Liste ist Kaffee gelaufen. Ich weiß nur noch: 19 Paare waren echt, das waren 76 %. Wie viele Fälschungen waren dabei?“
- Lösung: 19 : 0,76 = 25 Paare, 25 − 19 = **6**.
- Tipp: 76 % ist die relative Häufigkeit der echten Paare. Bestimme daraus zuerst, wie viele Paare insgesamt geprüft wurden.
- Bekannt: nM (alle Paare im Mai), eM.
- Danach ersetzt die Zahl den Kaffeefleck, und die Mai-Kurve erscheint im Verlaufsbild.

**4. klein, kurze Liste schwankt**

- `gut`, Händlerin: „Acht von acht, na und? Angenommen, die nächsten zwei Paare sind gefälscht. Wie viel Prozent echte stehen dann auf dem Zettel vom Samstag?“ Lösung 8 : 10 = **80 %**.
- `schlecht`, Rico: „Acht Fälschungen, das war Pech! Angenommen, die nächsten zwei Paare sind echt. …“ Lösung 2 : 10 = **20 %**.
- k zusätzliche Paare aus {1, 2, 4}: 89, 80, 67 % bzw. 11, 20, 33 %. Bei k = 1 Einzahl beachten.
- Tipp: Auch die neuen Paare zählen zu den geprüften.
- Der Lösungsweg ergänzt den Vergleich: In der Juni-Liste mit 47 Paaren hätten dieselben Paare viel weniger bewegt (27 : 49 ≈ 55 % statt 57 %).

### Entscheidung 1 (`preis`)

- Schuhmacherin: „Rico verkauft dir 160 Paare, ungeprüft und gemischt. Ich sortiere danach die Fälschungen aus, die darfst du nicht verkaufen.“
- Auftrag: **„Wie viel zahlst du höchstens je Paar?“**
- Ziel: „der höchste Preis, bei dem du im Schnitt nichts verlierst.“
- Lösung: V · E : T = 60 € · 54 : 80 = **40,50 €**.
- Eingabe von 0 bis V. Sehr gut bis 2 %, brauchbar bis 10 % neben der Lösung, wie im Scanner.

| Naheliegender Fehler | Beispiel | Abstand | Satz im Bericht |
|---|---|---|---|
| nur Juni | 34,47 € | −14,9 % | nur eine Liste benutzt, die anderen sagen auch etwas |
| nur Mai | 45,60 € | +12,6 % | ebenso |
| Prozentsätze gemittelt | 46,69 € | +15,3 % | Acht Paare zählen dabei so viel wie 47. |
| Ricos Preis (`gut`) | 55 € | +35,8 % | Das lohnt sich nur, wenn fast alle Paare echt sind. |
| V (`gut`) oder 0 (`schlecht`) | 60 € | +48,1 % | nur dem Zettel vom Samstag geglaubt |
| V : 2 | 30 € | −25,9 % | allgemeiner Satz |

**Lauf 1:** Die N Paare werden nacheinander geprüft. Eine Kurve zeigt den bisherigen Anteil echter Paare, am Ende steht sie genau auf p. Die Reihenfolge ist zufällig (aus der Startzahl), die Zahl der echten Paare fest: N · p = 108. Eine zweite Linie zeigt den Anteil, der zum eigenen Preis nötig wäre (Preis : V). Danach stehen Einkauf (N · Preis) und Erlös (108 · 60 € = 6 480 €) als Balken gegenüber. Zähler: geprüft, davon echt, Einkauf zu deiner Grenze, Erlös.

**Bericht 1:** Tabelle mit eigener Grenze, richtiger Grenze und Rat (Ricos Preis oder 0 €): je Paar, Einkauf, Erlös, bliebe. Bei Ricos Preis: 8 800 € Einkauf, 2 320 € Verlust. Wer zu wenig bietet, erfährt, bis zu welchem Preis sich der Kauf noch gelohnt hätte. Ein Satz zum Zettel vom Samstag: Bei nur acht Paaren kommt so etwas vor.

### Teil 2

**5. klein, nach dem Ereignis**

- Fassung a, Stammkundin: „Du gibst doch jedem sein Geld zurück, oder? Wie viel kosten dich alle Reklamationen zusammen, bei 60 € je Paar?“ Lösung R · V = 6 · 60 € = **360 €**.
- Fassung b, Stammkundin: „Es gab doch auch zufriedene Kunden! Wie viele deiner Paare aus Juli und August wurden nicht reklamiert?“ Lösung 110 − 4 = **106**.
- Tipp a: Zähle zuerst alle Reklamationen der Saison. Tipp b: Lass den September weg.

**6. groß, Gewicht eines einzelnen Paars**

- Schuhmacherin, `gut`: „Wäre bei Ricos acht Paaren nur eines falsch gewesen, wäre die Quote gleich um 12,5 Prozentpunkte gefallen. Künftig soll ein einzelnes Paar höchstens 0,5 Prozentpunkte ausmachen. Wie viele Paare muss ich dafür mindestens prüfen?“
- `schlecht`: „… nur eines echt gewesen, wäre die Quote gleich um 12,5 Prozentpunkte gestiegen. …“
- Lösung: 1 : n ≤ 0,005, also n = **200**.
- Werte: 2; 1; 0,5; 0,4; 0,25 Prozentpunkte ergeben 50, 100, 200, 250, 400 Paare.
- Tipp: Bei n Paaren macht ein einzelnes Paar den Anteil 1 : n aus. Je länger die Liste, desto weniger bewegt ein Paar die relative Häufigkeit.

**7. klein, Hochrechnung aus wenigen Verkäufen**

- Bloggerin: „Im September kam jedes fünfte Paar zurück! Wie viele Reklamationen wären das, wenn es die ganze Saison so gewesen wäre?“
- Lösung: S · 0,2 = 120 · 0,2 = **24**. Der Lösungsweg ergänzt: Tatsächlich waren es 6.
- „jedes vierte“, „jedes fünfte“ oder „jedes zehnte“, je nach r₃ : v₃.
- Bekannt: R, r₃.

**8. klein, führt an Entscheidung 2 heran**

- Rico: „So ein Siegel will ich auch! Ich verkaufe 350 Paare in der Saison. Wie viele dürfen höchstens reklamiert werden?“
- Lösung: 350 · 0,04 = **14**. Anzahl aus 200, 250, …, 600, Ergebnis ganz, Anzahl ungleich S + Lösung von Entscheidung 2.
- Tipp: Die Grenze ist ein Anteil an allen verkauften Paaren.

### Entscheidung 2 (`siegel`)

- Marktleiterin: „Die Saison läuft noch. Lass ab jetzt jedes Paar vor dem Verkauf prüfen, dann kommt keine Reklamation mehr dazu.“
- Auftrag: **„Wie viele geprüfte Paare musst du noch verkaufen, damit du das Siegel behältst?“**
- Ziel: „so wenige wie möglich. Reicht es schon, trägst du 0 ein.“
- Lösung: k = max(0, ⌈R : g⌉ − S). Beispiel: 6 : 0,04 = 150, 150 − 120 = **30**.
- Eingabe: ganze Zahl ab 0.

| Fall | Beispiel | Lösung |
|---|---|---|
| `glatt` | 6 von 120, g = 4 % | 150 − 120 = 30 |
| `krumm` | 5 von 145, g = 3 % | 166,67, also 167 − 145 = 22 |
| `sicher` | 6 von 160 (65, 80, 15 verkauft; 1, 2, 3 reklamiert), g = 4 % | 3,75 %, also 0 |

**Wertung:** Bei k > 0 ist genau k sehr gut. Brauchbar sind k − 1 und alles über k bis höchstens 1,1 · k. Bei k = 0 ist nur 0 sehr gut, alles andere daneben.

| Naheliegender Fehler | Beispiel |
|---|---|
| schon verkaufte Paare nicht abgezogen | 150 |
| 4 % von 120 sind 4,8, also „nur gut eine zu viel“ | 1 oder 2 |
| nur mit dem September gerechnet: 2 : 0,04 − 10 | 40 |
| bei `sicher`: vom September oder vom Mittel der Monatsquoten (8,0 %) erschreckt | größer als 0 |

**Lauf 2:** Dieselbe Darstellung, jetzt für die Reklamationsquote seit Saisonbeginn, mit der Linie bei g. Erst läuft die bisherige Saison durch, dann senkt jedes geprüfte Paar die Quote: bei 29 sind es 4,03 %, bei 30 genau 4 %. Bei `sicher` liegt die Kurve am Ende schon unter der Linie. Zähler: verkauft, reklamiert, Quote, Siegel.

**Bericht 2:** Tabelle mit eigener Zahl und richtiger Zahl: verkauft, reklamiert, Quote, Siegel ja oder nein. Dazu bei `glatt` und `krumm` die Zeile „ein Paar weniger“, bei `sicher` ein Satz, dass der September nur wenige Verkäufe hatte.

## Ziehung

Verwerfen, bis alles stimmt.

| Sneaker | V in € | Ricos Preis in € |
|---|---|---|
| Block Low | 25, 30, 35 | 22, 27, 32 |
| City Runner | 50, 60, 70 | 45, 55, 65 |
| Retro High | 100, 120, 140 | 90, 110, 130 |

**Teil 1**

- nM aus {20, 25, 40, 50, 60, 75, 80, 100}, nJ von 20 bis 130, |nM − nJ| ≥ 5, T von 70 bis 160.
- Zuerst auslosen, ob Mai oder Juni die längste Liste ist (je zur Hälfte). Sonst ist es in rund drei Vierteln der Partien der Juni.
- eM : nM in ganzen Prozent; im Mai mindestens 3 echte und 3 gefälschte Paare.
- p: bei `gut` über 56 bis 75 %, bei `schlecht` ab 35 bis unter 45 %.
- **Listen passen zusammen:** eM : nM und eJ : nJ liegen höchstens 1,6 · √(p(1 − p) : n) von p entfernt. Sonst wäre „dieselbe Quelle“ unglaubwürdig.
- **Fehler liegen außerhalb der Wertung:** Mai allein, Juni allein, Mittel der drei Prozentsätze, V : 2 und Ricos Preis weichen je um mehr als 12 % von der Lösung ab. Damit liegt auch die längste Einzelliste klar daneben.

**Teil 2**

- g aus {3, 4, 5, 6, 8} %; v₁ und v₂ von 40 bis 80 in Fünferschritten; v₃ aus {10, 15, 20}.
- r₁ und r₂ von 1 bis 4, je höchstens 6 % des Monats. r₃ : v₃ ist 1/4, 1/5 oder 1/10, r₃ ganz und mindestens 2.
- S geteilt durch 4, 5 oder 10 (passend zu Frage 7) geht auf, das Ergebnis ist nicht R.
- Mittel der drei Monatsquoten über 1,2 · g, damit der September in jedem Fall bedrohlich wirkt.
- `glatt` und `krumm`: k von 15 bis 60; die Fehlerwerte oben liegen außerhalb der Wertung (kleiner als k − 1 oder größer als 1,1 · k).
- `sicher`: R : S zwischen 0,8 · g und 0,97 · g.

Probe in Python, 1 000 Ziehungen je Kombination:

- Verschiedene Zahlensätze: Teil 1 mehrere Hundert je Sneaker und Fall, Teil 2 rund 390 bei `krumm`, rund 800 bei `glatt` und `sicher`. Alle Ziehungen gelangen, die meisten Versuche brauchte Teil 1 bei `gut` (höchstens rund 30 000). Grenze der Schleife deshalb wie im Scanner bei 400 000.
- **Raten:** Der beste feste Prozentsatz bringt bei Entscheidung 1 im Mittel rund 50 bis 55 Punkte, falls man den Fall schon richtig einschätzt. Das ist etwas mehr als im Scanner (47), weil p nur in einem schmalen Bereich liegt. Bei Entscheidung 2 bringt der beste feste Tipp 13 bis 14 (`glatt`) und 15 bis 20 Punkte (`krumm`), „immer 0“ im Mittel 33.

## Werkzeug rechts

1. **Verlaufsbild** (neu, nur zum Anschauen):
   - Teil 1: je Prüftag eine Kurve, waagerecht die Zahl der geprüften Paare, senkrecht der bisherige Anteil echter Paare. Der Samstag ist ein kurzer Strich bei 100 % (oder 0 %). Die Reihenfolge innerhalb einer Liste wird aus der Startzahl gelost, Endpunkt ist die Quote der Liste.
   - **Die Mai-Kurve erscheint erst nach Frage 3**, ihre Länge verriete sonst nM.
   - Teil 2: Säulen mit der Quote je Monat und die Linie bei g. Die Quote der ganzen Saison zeigt das Bild nicht, sie wäre die halbe Entscheidung.
   - Achsen nur grob beschriftet (0, 50, 100 %), damit Rechnen nötig bleibt. Keine Linie für den gemeinsamen Anteil.
2. **Taschenrechner** aus dem Baustein.

Baum- und Tafelblatt werden nicht geladen.

## Personen

Tipp heißt „Bei der Schuhmacherin nachfragen“. Da sie selbst Fragen stellt, kommt die gekaufte Lösung von jemand anderem (Vorschlag: „Statistikerin“ wie im Scanner).

| Schlüssel | Rolle | Stand |
|---|---|---|
| `rico` | Rico | vorhanden, unverändert |
| `schuster` | Schuhmacherin | neu |
| `nebenan` | Händlerin von nebenan | neu |
| `stamm` | Stammkundin | neu |
| `blog` | Bloggerin | neu |
| `markt` | Marktleiterin | neu |

## Gemeinsame Dateien

| Datei | Was nötig wird |
|---|---|
| `deadstock-gemeinsam/ware.js` | Liste `FLOHMARKT` mit Block Low, City Runner, Retro High. Schlüssel-Vorschlag: `block`, `runner`, `retro`. Mit „Nasse Kartons“ abstimmen, sie ändern sich danach nie. |
| `deadstock-gemeinsam/bilder.js` | drei Sneaker (die Statisten `gassen`, `blau`, `gruen` taugen als Ausgangspunkt), fünf Personen, Kulisse der Stufe, Bild für die Auswahlkarte |
| `deadstock-gemeinsam/`, neue Datei oder in `bilder.js` | Verlaufskurve, von Werkzeug und beiden Läufen benutzt |
| `deadstock-1/plan.js` | `folgt: true` streichen; `kurz`: „Acht Paare geprüft, achtmal dasselbe Ergebnis. Wie viel ist Ricos Ware wert?“ |
| `deadstock-1/README.md`, `kapitel-baustein/README.md`, `deadstock-kapitelplan.md` | Stand nachziehen |

**Kulisse der Stufe (Autor bestätigt):** Flohmarkt auf dem Oberdeck eines Parkhauses mit Beton, Graffiti, Ricos Transporter und Kartons auf Decken. Kein Marktstand, keine Lichterkette. Gilt auch für „Nasse Kartons“, der Regen passt dazu. Auf der Startseite zeigt die Stufe bisher einen Verkauf unter einer Brücke; beim Abgleich klären, ob sie angepasst wird.

## Prüfen

- `pruefe_logik.js` und `pruefe_logik.py` wie im Scanner: alle sechs Fälle mal drei Sneaker, Sollwerte und Rechenwege in Python, Entscheidung 2 zusätzlich durch Hochzählen Paar für Paar.
- Bildschirme mit `pruefe_bild.py`. Besonders: Kaffeefleck und Mai-Kurve vor Frage 3 ohne Hinweis auf 25 oder 6, auch nicht im Quelltext der Seitenspalte.
- Das Wort Erwartungswert kommt nicht vor. „Relative Häufigkeit“ steht nur in Tipp und Lösungsweg, „Prozentpunkte“ bleibt in Frage 6.

## Vom Autor noch nicht gesehen

Beim Ausarbeiten ergänzt, bei der Sichtung des Kapitels zeigen:

- die zweiten Fassungen von Frage 1, 2 und 5
- der Wortlaut für `schlecht` (Meldung der Händlerin, Rico in Frage 4)
- Preise für Block Low und Retro High, Ricos Preise außer 55 €
- Sätze in den Berichten, Tipps, Name der Hilfe
