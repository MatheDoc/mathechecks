# Kapitelmuster der Planspiele

Stand 2026-12-22. Gemeinsam mit dem Autor entwickelt und am Prototyp Preiskampf (`docs/prototypen/velotec-preiskampf/`) gebaut; der Autor hat ihn einmal durchgespielt und für sehr gut befunden. Mit Lernenden nicht erprobt, in die Spiele unter `planspiele/` noch nicht übertragen. Dort gelten bis zum Umbau die alten Regeln (`spiele.md`).

Bei Widerspruch zu `spiele.md` gilt für neue und umgebaute Kapitel dieses Dokument. Es ersetzt dort „Entscheidung bringt Geld, Kalkulation bringt weiter“ und die Wertung in Spielwährung.

## Ablauf eines Kapitels

1. **Auswahl im Szenario** (wie die Fahrerwahl bei Mario Kart), etwa ein Produkt. Keine Wahl ist falsch, jede bringt eine andere Größenordnung der Zahlen.
2. **Fragen**, die Beteiligte stellen, dann eine **Entscheidung mit Folgen** und ein **Lauf**, der die Folgen zeigt.
3. **Ereignis**, das eine Größe ändert, dann wieder Fragen, Entscheidung und Lauf.
4. **Bilanz:** jede Frage und Entscheidung mit Punkten und Lösungsweg-Stufe (allein, Tipp, Beratung).

Richtwert aus dem Preiskampf: acht Fragen (fünf kleine, drei große) und zwei Entscheidungen.

## Zufall

- Zahlen werden zur Laufzeit gezogen und verworfen, bis alle Bedingungen halten (einfache Koeffizienten, krumme Lösung, naheliegende falsche Werte klar neben der richtigen).
- Auch die **Lage** wechselt, nicht nur die Zahlen: Mal ist Handeln richtig, mal Nichtstun. Wer die letzte Partie auswendig kennt, darf damit nicht durchkommen.
- Kleine Fragen kommen aus einem Vorrat, je Partie eine Auswahl.

## Fragen

- Jede Frage stellt eine Person aus dem Szenario, mit Bild und Sprechblase und mit einem Anlass.
- Der Fachbegriff steht nicht in der Frage, erst im Tipp. Die Bedingung steckt in der Alltagssprache („wenigstens für ein Quartal“ für kurzfristig).
- Fragen dürfen an frühere anknüpfen („Und meine Grenze vom letzten Mal?“).
- Einfache, szenariospezifische Fragen gehören dazu (Kosten bei Menge x), nicht nur die großen Kennzahlen.
- Vergleiche eindeutig machen: „mehr als bisher“ statt nur „mehr“.
- Konkrete Einheiten (€, Stück, in Las Vegas Dollar), nicht GE und ME.
- Szenario vor Quiz: Single Choice höchstens am Rand.
- Inhaltlich darf ein Kapitel stellenweise über die Checks hinausgehen.

## Hilfen und Weiterkommen

- **Stufe 1, Tipp** („Im Büro nachfragen“): nennt die gesuchte Kennzahl, halbiert den Bonus.
- **Stufe 2, Beratung**: Lösung und Rechenweg gegen Punkte.
- Die Namen gehören ins Szenario (Büro, Gutachten, Funkspruch).
- Falsche Versuche kosten nichts. Weiter geht es, wenn die Antwort stimmt, notfalls gekauft. Eine andere Sperre gibt es nicht.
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
- Diagramme nennen in der Legende, was sie zeigen (auch zu welchem Preis), und lassen sich mit Maus oder Finger ablesen, aber nur so genau, dass die Rechenfragen nötig bleiben.
- Alles passt bei 1366 × 768 ohne Scrollen.

## Prüfen

Logik ohne Oberfläche in eigener Datei, damit sie sich ohne Browser prüfen lässt. Je Kapitel: viele Partien über alle Lagen, beste Entscheidung gegen Durchprobieren, Sollwerte in Python gegengerechnet, Ertrag einfacher Ratestrategien, Bildschirme aufgenommen, ein Durchlauf geklickt. Vorbild: `pruefe_logik.js` im Prototyp.

## Offen

- Trägt das Muster bei Zufallsszenarien? Prüfstein: Abendshow der Bude (`docs/prototypen/bude-abendshow/AUFTRAG.md`).
- Erprobung mit Lernenden: Länge, Härte der Wertung, Verständlichkeit des Umschlags (Mindestpreis nennen, bevor das Angebot aufgedeckt wird). Den Umschlag will der Autor weiterverfolgen.
- Avatare realistischer und professioneller gestalten (Autor, später).
- Gemeinsamer Baustein für Punkte, Hilfen, Rückmeldung und Bildschirmgerüst: erst herauslösen, wenn das zweite Kapitel steht.
- Anbindung an `planspiele/kasse.js` und die Schlösser (heute Beträge in Spielwährung und „gemeistert“). Summe über alle Spiele.
