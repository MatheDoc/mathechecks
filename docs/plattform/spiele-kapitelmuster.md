# Kapitelmuster der Planspiele

Stand 2026-12-23. Gemeinsam mit dem Autor entwickelt und an vier Prototypen gebaut (Preiskampf, Abendshow, Zwei Funksprüche, Das Patent); die ersten drei gefallen dem Autor „richtig gut“, das Patent „soweit ganz gut“ (2026-12-23). Mit Lernenden nicht erprobt. Lehrjahr, Preiskampf, Das Patent und Eigenbau laufen im Planspiel `planspiele/velotec-1/`, Der Hype, Die letzte Auflage, Die Preisfrage, Sonderedition und Rohstoffpoker in `planspiele/velotec-2/`, Zwei Funksprüche, Jede Tonne zählt, Strandgut und Alles muss raus in `planspiele/aussenposten-1/`, Krauses Erbe, Das Plakat, Die Abendshow, Auf Sendung, Das gezinkte Rad und Das Kleingedruckte in `planspiele/bude-1/`; in den älteren Spielen gelten bis zum Umbau die alten Regeln (`spiele.md`).

Bei Widerspruch zu `spiele.md` gilt für neue und umgebaute Kapitel dieses Dokument. Es ersetzt dort „Entscheidung bringt Geld, Kalkulation bringt weiter“ und die Wertung in Spielwährung.

## Ablauf eines Kapitels

1. **Auswahl im Szenario** (wie die Fahrerwahl bei Mario Kart), etwa ein Produkt. Keine Wahl ist falsch, jede bringt eine andere Größenordnung der Zahlen.
   **Verbindlich für alle Planspiele** (Autor, 2026-12-24): Innerhalb einer Stufe stehen in jedem Kapitel dieselben drei Objekte zur Wahl, mit gleichem `key`, Namen und Bild. Eine neue Stufe bringt drei neue. Die Objekte einer Stufe stehen deshalb einmal im gemeinsamen Ordner des Spiels, nicht im Kapitel. Die Auswahlseite verrät nicht, dass bei allen dreien gleich gerechnet wird: Es soll sich nach drei Varianten anfühlen (Autor, 2026-12-28). Die Wahl bestimmt nur die Größenordnung der Zahlen; Lage und Fragevarianten wechseln unabhängig davon. `pruefe_bild.py --spiel` prüft das.
2. **Fragen**, die Beteiligte stellen, dann eine **Entscheidung mit Folgen** und ein **Lauf**, der die Folgen zeigt.
3. **Ereignis**, das eine Größe ändert, dann wieder Fragen, Entscheidung und Lauf.
4. **Bilanz:** jede Frage und Entscheidung mit Punkten und Lösungsweg-Stufe (allein, Tipp, Beratung).

**Standard: acht Fragen und zwei Entscheidungen, aufgeteilt in vier Fragen, Entscheidung, vier Fragen, Entscheidung** (Autor, 2026-12-28). Er gilt für neue und umgebaute Kapitel.

**Ziel der Entscheidung** (Feld `ziel`): ein vollständiger Satz, der sagt, was erreicht werden soll und welche Bedingung dabei gilt, danach die Rundung. Nicht länger als nötig (Autor, 2026-12-28).

## Zufall

- Zahlen werden zur Laufzeit gezogen und verworfen, bis alle Bedingungen halten (einfache Koeffizienten, krumme Lösung, naheliegende falsche Werte klar neben der richtigen).
- Auch die **Lage** wechselt, nicht nur die Zahlen: Mal ist Handeln richtig, mal Nichtstun. Wer die letzte Partie auswendig kennt, darf damit nicht durchkommen.
- Kleine Fragen kommen aus einem Vorrat, je Partie eine Auswahl.

## Fragen

- Jede Frage stellt eine Person aus dem Szenario, mit Bild und Sprechblase und mit einem Anlass.
- Der Fachbegriff steht nicht in der Frage, erst im Tipp. Die Bedingung steckt in der Alltagssprache („wenigstens für ein Quartal“ für kurzfristig).
- Fragen dürfen an frühere anknüpfen („Und meine Grenze vom letzten Mal?“).
- **Leichter Einstieg** (Autor, 2026-12-23): Die erste Frage eines Kapitels ist mit Ablesen oder einer sehr kurzen Rechnung zu beantworten, etwa x einsetzen und Erlös, Kosten oder Gewinn berechnen.
- Einfache, szenariospezifische Fragen gehören dazu (Kosten bei Menge x), nicht nur die großen Kennzahlen. Sie dürfen auch neben den Checks des Kapitels liegen, solange der Schwerpunkt auf den Checks bleibt (Autor, 2026-12-26).
- Vergleiche eindeutig machen: „mehr als bisher“ statt nur „mehr“.
- Konkrete Einheiten (€, Stück, in Las Vegas Dollar), nicht GE und ME.
- Szenario vor Quiz: Single Choice höchstens am Rand.
- Inhaltlich darf ein Kapitel stellenweise über die Checks hinausgehen.

## Hilfen und Weiterkommen

- **Stufe 1, Tipp** („Im Büro nachfragen“): nennt die gesuchte Kennzahl, halbiert den Bonus.
- **Stufe 2, Beratung**: Lösung und Rechenweg gegen Punkte.
- Die Namen gehören ins Szenario (Büro, Gutachten, Funkspruch).
- Der erste falsche Versuch blendet den Tipp ein, damit gilt der halbe Bonus. Weitere falsche Versuche kosten nichts. Weiter geht es, wenn die Antwort stimmt, notfalls gekauft. Eine andere Sperre gibt es nicht.
- **Schlösser** (Autor, 2026-12-23): durchgehende Kette je Spiel. Das nächste Kapitel öffnet, wenn das vorige abgeschlossen ist, auch über Stufen hinweg. Abgeschlossen heißt: Bilanz erreicht, egal mit wie vielen Punkten.
- **Fehlerrückmeldung automatisch**, keine eigenen Texte je Frage: falsches Vorzeichen, knapp daneben, Wert ist im Kapitel etwas anderes, sonst ein allgemeiner Satz.

## Punkte

Punkte sind vom Geld im Szenario getrennt: Ein Kapitel kann mit Verlust enden und trotzdem voll gewertet werden, und alle Spiele lassen sich vergleichen.

| | allein | mit Tipp | gekauft |
|---|---|---|---|
| kleine Frage | +50 | +25 | −50 |
| große Frage | +100 | +50 | −100 |

- Entscheidung: sehr gut 100, brauchbar 50, daneben 0. Es gilt der erste Versuch, nie Abzug, danach geht es weiter. Eine schlechte Entscheidung bricht ein Kapitel nie ab (Autor, 2026-12-22); ihre Folgen zeigt der Lauf.
- Startguthaben 500 je Spiel. Es zählt der beste Durchgang je Kapitel. Minus ist erlaubt, soll aber nur entstehen, wer viel Beratung kauft.

## Bildschirm

- **Links Informationen:** Lage, Unterlagen, Notizblock, der sich mit den Ergebnissen füllt. Es wird nicht gesagt, welche Angabe zu welcher Frage gehört.
- **Mitte:** Person, Frage, Eingabe, Hilfen, Entscheidung.
- **Rechts Werkzeuge:** Diagramm und Rechner.
- Rechner: zuerst ein normaler Taschenrechner; ein Feld für x erscheint nur, wenn die Eingabe ein x enthält.
- **Zwischenergebnisse, überall gleich** (Autor, 2026-12-23): „=“ oder Enter merkt das Ergebnis, auch eine bloße Zahl ohne Rechnung (Autor, 2026-12-26). Die letzten drei stehen als Knöpfe darunter, benannt nach ihrer Rechnung („K(520)“). Ein Klick setzt den Wert in das zuletzt benutzte Feld, auch in die Antwort. Ein Rechenzeichen direkt nach dem Ergebnis rechnet damit weiter. Auch Lösungen anderer Rechner (Gleichung, Binomialverteilung) sind solche Knöpfe. Matrizen zeigen unter der Rechnung ihr Format („3×2“), Spalten ihre Zahlen, solange der Platz reicht; die ganze Matrix erscheint beim Zeigen und beim Einsetzen.
- **Werkzeuge nehmen Schreibarbeit ab, nicht den Ansatz:** Der Gleichungslöser hat zwei Seiten, sodass sich Koeffizienten abschreiben lassen; die Felder stehen vor x³, x² und x wie in der Formel. Dass Einnahmen und Kosten (oder ihre Ableitungen) gleichzusetzen sind, sagt er nicht.
- Diagramme nennen in der Legende, was sie zeigen (auch zu welchem Preis), und lassen sich mit Maus oder Finger ablesen, aber nur so genau, dass die Rechenfragen nötig bleiben.
- **Läufe** dauern fest ein paar Sekunden (Richtwert 6), ohne Tempowahl und ohne „Überspringen“ (Autor, 2026-12-22).
- **Bericht nach dem Lauf:** zeigt Szenario, eigene Entscheidung und Mathematik zusammen, etwa als Tabelle der Möglichkeiten mit der eigenen Wahl darin (Vorbild: Abendshow).
- Alles passt bei 1366 × 768 ohne Scrollen, nur die Startseite eines Spiels darf länger sein.

## Prüfen

Logik ohne Oberfläche in eigener Datei, damit sie sich ohne Browser prüfen lässt. Je Kapitel: viele Partien über alle Lagen, beste Entscheidung gegen Durchprobieren, Sollwerte in Python gegengerechnet, Ertrag einfacher Ratestrategien, Bildschirme aufgenommen, ganze Partien geklickt. Vorbild: `pruefe_logik.js` in den gebauten Kapiteln, Bildschirme und Rahmen prüft `planspiele/kapitel-baustein/pruefe_bild.py`.

## Erfahrungen aus den Prototypen

- **Rolle und Anlass müssen zusammenpassen.** „Wie viele Bären trage ich?“ aus dem Mund einer Kellnerin irritierte; als Bühnenhelferin, die Gewinne überreicht, ist die Frage klar.
- **Die aktuelle Lage bleibt sichtbar**, bis entschieden ist (Rad mit zwei Gewinnfeldern auch bei der Wette).
- **Kein unmotivierter Wechsel der Perspektive** im Lauf („derselbe Abend 10 000-mal“). Besser läuft das Ereignis in dem Diagramm mit, das man schon kennt.
- **Abwechslung über das Werkzeug:** Fällt der Rechner bei einer Frage aus, muss das Diagramm gelesen werden.
- **Wahrscheinlichkeiten ausschreiben:** „mit einer Wahrscheinlichkeit von mindestens 90 %“, nicht „mit mindestens 90 %“.
- **In der Mitte spricht immer nur eine Person.** Neue Lage (Funkspruch, Alarm) erst allein zeigen, dann links ablegen, dann die Frage stellen. Aus der Frage geht hervor, worauf sie sich bezieht („der ganze Auftrag für Tycho“).
- **Zwischenergebnisse der Werkzeuge** nach ihrer Herkunft benennen, nicht durchnummerieren.
- **Rat vor einer Entscheidung** als Vorschlag formulieren und die Entscheidung klar an die Spielenden geben. „Ich würde nichts ändern. Einverstanden?“ und danach „Welcher Preis gilt?“ wirkte widersprüchlich.
- **Zahlen auch gefühlt plausibel:** „50 Cent weniger, damit einer mehr kauft“ stimmte rechnerisch, wirkte aber zu klein.
- **Alte Werte** ausschreiben („vorher 2“), nicht durchstreichen: Eine durchgestrichene 2 sieht aus wie ein Z.
- **Weniger Einstellungen:** Was sich fest wählen lässt, wird nicht zur Option.
- **Diagramme** dürfen Kurven oben hinauslaufen lassen, damit der interessante Bereich groß genug ist. Immer übersichtlich müssen sie nicht sein: Rechnen darf der genauere Weg sein (Autor, 2026-12-23).
- **Technik:** Spalten mit `minmax(0, …)`, sonst dehnen lange Formeln das Layout. Höhe mit guten und schlechten Eingaben messen, auch nach Fehlversuch, nach gekaufter Lösung und mit gefüllten Rechnern.

## Aussehen: was gleich ist und was verschieden (Autor, 2026-12-23)

| Ebene | Aussehen |
|---|---|
| Planspiel | eigenes Farbschema und eigene Welt |
| Stufe | ein eigener Ort, deutlich anders als die Stufe davor; der Unterschied zeigt den Fortschritt (Global Player: geschlossene Halle am Boden, dann oberste Etage mit Blick über die Stadt). Ausnahme Gründerjahre: Beide Stufen spielen an derselben Straße, in der Stufe Betrieb hat die Werkstatt einen Anbau (Wunsch des Autors, 2026-12-25) |
| Kapitel | innerhalb einer Stufe dieselbe Kulisse, kein merklicher Unterschied |
| Startseite | die Welt von außen, mit einem Vorgeschmack auf alle Stufen |

Zu jeder Stufe gehören drei Bilder (Autor, 2026-12-30):

| Bildschirm | Bild |
|---|---|
| Startseite | Blickfang neben den Karten jeder Stufe, aufwendig gezeichnet und in Bewegung |
| Auswahl der drei Varianten | eigenes Bild vom Ort der Stufe, mit Betrieb: mehrere kleine Bewegungen |
| Fragen | ein anderes, ruhigeres Bild derselben Welt, darin eine kleine, langsame Bewegung (Radfahrer, Segelboot, Raumgleiter); der obere Teil bleibt leer, Laufschriften entfallen |

Unter den Karten der Auswahl steht eine Hinweiszeile. Dahinter nichts Helles und nichts, was sich quer durchbewegt.

## Umstellung der Planspiele

Fertig sind das Muster, zwölf Kapitel (Lehrjahr, Preiskampf, Das Patent, Eigenbau, Der Hype, Zwei Funksprüche, Jede Tonne zählt, Strandgut, Alles muss raus, Krauses Erbe, Die Abendshow und Der Scanner piept) und der gemeinsame Baustein mit Spielrahmen (`planspiele/kapitel-baustein/README.md`, dort steht auch, wie man ein Kapitel anlegt).

**Autor, 2026-12-23:** Die Planspiele dürfen jetzt systematisch überarbeitet werden. Sie sind ohnehin vorläufig; läuft auf der Website zwischendurch etwas nicht rund, ist das nicht schlimm.

Vorgehen (Reihenfolge am 2026-12-23 mit dem Autor besprochen): ein Spiel nach dem anderen, je Schritt ein eigener Chat, Kapitel nicht mehr als Prototyp, sondern gleich in `planspiele/`.

1. **Spielrahmen** mit Preiskampf und Patent: gebaut am 2026-12-23 in `planspiele/velotec-1/`, vom Autor gesichtet: „Macht soweit einen guten Eindruck“. Aufbau in `planspiele/kapitel-baustein/README.md` („Ein Planspiel aus Kapiteln“), Speichern und Schlösser in `planspiele/README.md` („Spiele mit Punkten“). Ein weiteres Spiel bringt nur noch `plan.js`, Startseite und Kapitel mit.
2. **Grafik**: gebaut am 2026-12-23. Der Autor wählte aus drei Richtungen „Abendlicht“ (`docs/prototypen/grafik-stilprobe/`), das Bräunliche und Werkstattmäßige passt zu den Gründerjahren. Avatare mit Ausdruck stehen im Baustein (`leute.js`), Anhänger, Kulissen und Personen von Velotec in `planspiele/velotec-gemeinsam/bilder.js`. Sichtung durch den Autor offen. Velotec, Spiel 2 darf spektakulärer aussehen: Man soll sehen, dass die Firma groß geworden ist; gebaut und gesichtet am 2026-12-23 (`planspiele/velotec-2/`).
3. **Velotec, Spiel 1** vervollständigen: Lehrjahr gebaut am 2026-12-23, überarbeitet am 2026-12-24, Eigenbau gebaut am 2026-12-24, gesichtet und überarbeitet am 2026-12-25. Danach mit einigen Lernenden spielen.
4. **Velotec, Spiel 2** (Global Player; am 2026-12-23 mit dem Autor vorgezogen, weil Kapitelplan und Grafik fertig sind) Der Hype gebaut am 2026-12-25 (`planspiele/velotec-2/ansturm/`) sowie Die letzte Auflage (`planspiele/velotec-2/auflage/`), Die Preisfrage (`planspiele/velotec-2/preisfrage/`), Sonderedition (`planspiele/velotec-2/sonderedition/`) und Rohstoffpoker (`planspiele/velotec-2/rohstoffpoker/`) am 2026-12-26, Sichtung aller fünf offen. Damit ist das Spiel vollständig. Der Taschenrechner kennt seitdem $e$ und $\ln$. Die alte Fassung von Velotec ist am 2026-12-26 entfernt.
5. **Bude, Außenposten, Deadstock**: je Spiel zuerst einen Kapitelplan mit dem Autor besprechen (welche Kapitel bleiben, zusammengelegt werden oder entfallen), nicht eins zu eins übertragen. Dann alle Kapitel bauen und das alte Spiel ersetzen. Der Plan für den Außenposten steht seit 2026-12-25: `aussenposten-kapitelplan.md` (vier Kapitel). Gebaut sind seit 2026-12-25 „Zwei Funksprüche“ mit Spielrahmen, „Jede Tonne zählt“, „Strandgut“ und „Alles muss raus“ (`planspiele/aussenposten-1/`, Sichtung offen); das alte Spiel ist seitdem ersetzt und gelöscht. Der Plan für die Bude ebenso: `bude-kapitelplan.md` (sechs Kapitel; „Krauses Erbe“ mit Spielrahmen gebaut am 2026-12-25 in `planspiele/bude-1/`, „Die Abendshow“ am selben Tag aus dem Prototyp umgezogen, „Das Plakat“, „Auf Sendung“, „Das gezinkte Rad“ und „Das Kleingedruckte“ gebaut am 2026-12-26; damit sind alle Kapitel gebaut, Sichtung aller sechs offen, das alte Spiel ist seitdem gelöscht), und für Deadstock: `deadstock-kapitelplan.md` (sechs Kapitel; „Der Scanner piept“ mit Spielrahmen gebaut am 2026-12-25 in `planspiele/deadstock-1/` als Prüfstein, gesichtet am 2026-12-26: Das Muster trägt).

Seit 2026-12-26 sind alle alten Fassungen gelöscht, auch ihre Adressen (keine Umleitungen, Autor).

## Offen

- Trägt das Muster bei Zufallsszenarien? Prüfstein: Abendshow der Bude, als Prototyp gebaut am 2026-12-22, seit 2026-12-25 im Spiel (`planspiele/bude-1/abendshow/`). Erster Eindruck des Autors: „richtig gut“. Der Zeitraffer mit 10 000 Abenden wirkte unvermittelt, stattdessen läuft der Abend jetzt in der Verteilung mit. Der Autor hält beide Prototypen in Logik, Mathematik und Zahlenziehung für sehr gut (2026-12-22).
- Erprobung mit Lernenden: Länge, Härte der Wertung, Verständlichkeit des Umschlags (Mindestpreis nennen, bevor das Angebot aufgedeckt wird). Den Umschlag will der Autor weiterverfolgen.
- Spielrahmen: Der Abgleich mit einem echten Konto ist nicht erprobt (anmelden, zweiter Browser, abmelden).
- Summe der Punkte über alle Spiele.
- Tempowahl in Bude, Deadstock und Außenposten: Mit der Umstellung entfällt sie nach der Regel zu den Läufen.
