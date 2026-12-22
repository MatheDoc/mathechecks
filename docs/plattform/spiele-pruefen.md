# Spiele prüfen

Regeldokument zum Skill `/spiel-pruefen`, Stand 2026-12-21 (erprobt an Velotec, Kapitel Lehrjahr). Es legt fest, woran Planspiele und Arcade-Spiele gemessen werden, wer was prüft und was nicht gemeldet wird. Idee und Grundsätze der Spiele stehen in `spiele.md`; dieses Dokument wiederholt sie nicht, sondern macht sie prüfbar.

## Wer was prüfen kann

| Frage | KI | Menschen |
|---|---|---|
| Ist auf einen Blick klar, was zu tun ist? | Blicktest ohne Kontext | bestätigen |
| Fachlich richtig, eindeutig lösbar, Text und Zahlen stimmig? | Durchspielen, Nachrechnen | kaum nötig |
| Lohnt Rechnen gegenüber Raten? Toleranzen, Vielfalt der Varianten, Spannungsverlauf? | Simulation | kaum nötig |
| Schriftgrößen, Überläufe, leere Diagramme, Skriptfehler? | Messung, Bildschirmfotos | Zufallsfunde |
| Macht es Spaß, wo steigt man aus, was frustriert? | nur Vermutungen | nur hier verlässlich |

Die KI-Prüfung ersetzt das Spielen mit Lernenden nicht. Sie räumt vorher weg, was sich ohne Menschen finden lässt, damit deren Zeit auf die letzte Zeile entfällt. Vermutungen der KI zu Spaß und Motivation gehen als Beobachtungsfragen an die Erprobung, nicht als Befunde in den Bericht.

Die Prüfer laufen mit Opus. Vergleich am 2026-12-21 (Blicktest am Lehrjahr von Velotec, dieselben drei Bilder): Opus fand dieselben Hauptbefunde wie Fable (Auftrag im letzten Satz, fehlendes Ziel in Quartal 2 und 3, fehlende Preislinie, Ablesbarkeit am flachen Maximum, Sog des freiwilligen Felds, kleine Schrift) mit denselben Sicherheiten (85, 75, 65 %); der Bericht war knapper, und zwei Feinheiten fehlten (Widerspruch zwischen Platzhalter „0,00“ und „eine Nachkommastelle“, freiwillige Felder sehen aus wie die Pflichteingabe). Für die Rollen beim Durchspielen ist der Vergleich nicht gemacht.

## Kriterien

Jedes Kriterium nennt, woran man es erkennt. Schwellen sind Richtwerte aus der ersten Erprobung, keine Gesetze.

### A. Klarheit auf einen Blick

- **Auftrag sofort erkennbar.** Wer den Planbildschirm zum ersten Mal sieht, kann nach kurzem Hinsehen sagen: was ist zu entscheiden, wo trage ich es ein, woraus bekomme ich die Antwort. Messung: Blicktest; der Auftrag steht als eigene, hervorgehobene Zeile und nicht als letzter Satz eines Erzähltexts.
- **Wenig Text vor dem ersten Zug.** Richtwert für ein Einstiegskapitel: höchstens etwa 120 Wörter auf dem Planbildschirm, die Lage in zwei bis drei Sätzen. Spätere Kapitel dürfen mehr brauchen; dann gliedern (Lage, Auftrag, Unterlagen) statt verlängern.
- **Komplexität wächst schrittweise.** Der erste Bildschirm eines Spiels verlangt eine Sache. Freiwilliges (Werkzeuge, Zusatzfrage) ist als freiwillig erkennbar; die Kalkulation ist Pflicht vor dem Start, steht aber nachrangig. Beides konkurriert nicht mit dem Auftrag.
- **Lesbarkeit.** Fließtext und Beschriftungen mindestens 14 px bei 1366 × 768, Diagrammachsen mindestens 12 px. Messung: `anteil_unter_14px` und `beispiele_klein` aus `spielbild.py`; Überschriften in Versalien und Einheiten dürfen kleiner sein, Text, den man zum Lösen lesen muss, nicht.
- **Alles Nötige im Fenster.** Auftrag, Diagramm, Eingabe und Startknopf sind bei 1366 × 768 ohne Scrollen sichtbar.

### B. Fachlichkeit und Eindeutigkeit

- **Jede Entscheidung ist mit dem Gezeigten eindeutig lösbar** (übliches Vorwissen der Checks vorausgesetzt), und das Ziel ist genannt (größter Gewinn, kleinster Verlust, Bedingung einhalten).
- **Text, Unterlagen, Diagramm und Bericht nennen dieselben Zahlen, Begriffe und Einheiten.**
- **Ablesbarkeit passt zur Toleranz.** Was abgelesen wird, lässt sich am Gitter so genau ablesen, wie Wertung und Kalkulation es verlangen. Messung: Meisterungsfenster in Einheiten der Eingabe gegen den Gitterabstand; Kalkulationstoleranz gegen den Gitterabstand der anderen Achse.
- **Der Bericht erklärt.** Nach einer falschen Entscheidung weiß man, was richtig gewesen wäre und warum, in der Sprache des Lernbereichs.

### C. Mathematik als Spielzug

- **Rechnen schlägt Raten spürbar.** Messung: Ergebnis des Rechners gegen naheliegende Strategien ohne Rechnung (runde Zahl, Mitte, Rand, die Falle des Kapitels); wer rät, darf nicht meistern.
- **Das Spiel verrät die Lösung nicht** (keine Anzeige, die der Eingabe folgt; kein Bericht, der die nächste Antwort vorwegnimmt, außer als gewollter Lernschritt).
- **Checks sind Orientierung, kein Lehrplan** (Autor, 2026-12-21): Ziel ist ein rundes Spiel, das der Progression der Lernbereiche folgt. Nicht jeder Check muss vorkommen; Früheres darf später wiederkehren.

### D. Abwechslung

- **Innerhalb eines Kapitels** verlangen aufeinanderfolgende Entscheidungen Verschiedenes (andere Größe, andere Darstellung, andere Art der Entscheidung), nicht dreimal dasselbe.
- **Zwischen zwei Starts** unterscheiden sich nicht nur die Zahlen. Messung: Streuung der besten Antwort über die Varianten (liegen alle in einem engen Band, fühlt sich die Wiederholung gleich an); ob derselbe Zahlensatz direkt wieder gezogen werden kann; ob es Varianten der Frage gibt (siehe `spiele.md`, „Varianten der Frage“).

### E. Motivation und Spannung

- **Es steht etwas auf dem Spiel:** Der Unterschied zwischen guter und schlechter Entscheidung ist im Ergebnis deutlich und im Lauf sichtbar.
- **Der Lauf zeigt das Geschäft, nicht nur die Rechnung** (Wunsch des Autors, 2026-12-21): Die Animation nach der Entscheidung soll zeigen, was passiert (es wird produziert, verkauft, gelagert), und dabei Didaktisches tragen.
- **Offener Ausgang.** In Spielen gegen eine Gegenseite steht der Sieger nicht lange vor dem Ende fest. Messung per Selbsttest: Runde, ab der der spätere Sieger in 90 % der Partien führt und nicht mehr eingeholt wird.
- **Scheitern führt weiter:** nicht gemeistert heißt nicht Sackgasse (Hinweis, Link ins Training, anderer Zahlensatz beim nächsten Versuch).

### F. Bedienung und Technik

- Keine Skriptfehler, keine leeren oder unsichtbaren Diagramme, keine ungesetzten Formeln, nichts ragt aus dem Fenster (`spielbild.py`).
- Eingaben werden verstanden (Dezimalkomma, leeres Feld), Fehlermeldungen sagen, was zu tun ist.
- Bedienelemente groß genug (mindestens 28 px hoch).

## Schwere

- **kritisch:** falsch, nicht lösbar, Skriptfehler, Raten meistert.
- **wichtig:** behindert oder verwirrt spürbar (Auftrag nicht gefunden, Toleranz enger als die Ablesbarkeit, Text zu klein, Wiederholung fühlt sich gleich an).
- **klein:** Feinschliff.

## Entschieden, nicht melden

- Informationen dürfen doppelt vorliegen (Text und Unterlagen), und es darf Angaben geben, die man nicht braucht.
- Keine Marke oder Anzeige, die der Eingabe folgt; Kennzahlen nennt das Spiel nicht.
- Werkzeuge, mit denen man sich herantasten kann, kosten Spielgeld. Kalkulation: Pflicht vor dem Start, falsche Werte werden nach dem Lauf verbessert (Prämie abgestuft), und nur sie öffnet das nächste Kapitel; je Entscheidung eine feste Kernfrage, dazu Fragen zur Lage. Die Entscheidung ist als Handlung formuliert und wirkt nur auf die Kasse (`spiele.md`, „Entscheidung bringt Geld, Kalkulation bringt weiter“; umgestellt ist bisher nur das Lehrjahr von Velotec).
- Krumme Lösungen bei einfachen Koeffizienten sind gewollt.
- Kein Zeitdruck, wo gerechnet wird.
- Nicht jeder Check eines Lernbereichs kommt vor; Früheres kehrt wieder.
- Die Spiele haben eine eigene Optik (kein Graustufen-Design); dunkler Hintergrund ist kein Befund, zu geringer Kontrast schon.
- Kein Spielstand mitten im Kapitel.
- Die Spiele sind für breite Bildschirme gebaut (Planspiele); das Handy ist nur bei Rotstift Maßstab.

## Erprobung mit Menschen

- **Messen statt fragen** (Vorschlag, nicht gebaut): je Entscheidung Eingabe, Bestwert, Dauer, Nutzung der Werkzeuge und Abbruch im Ergebnis des Kapitels festhalten (`format_runs`, Feld `result`). Daraus liest sich, wo Lernende hängen bleiben.
- **Zwei Klicks am Kapitelende** (Vorschlag, nicht gebaut): „War klar, was zu tun ist?“, „Nochmal spielen?“.
- **Lautes Denken:** fünf Lernende an einem Kapitel finden die meisten groben Probleme. Nach jedem deutlichen Fund gleich beheben und mit den nächsten weiterspielen.
- Die Berichte der KI-Prüfung nennen unter „Fragen an die Erprobung“, worauf man dabei achten soll.

## Berichte

Offene Befunde je Spiel und Kapitel in `docs/plattform/spielberichte/<spiel>-<kapitel>.md` (Kopf mit Datum und Stand). Nur Offenes; was behoben oder verworfen ist, wird gestrichen. Was der Autor bei der Sichtung grundsätzlich verwirft, kommt oben unter „Entschieden, nicht melden“.

## Orientierung in der Literatur

Aus dem Gedächtnis zusammengestellt, nicht nachgeschlagen; als Einstieg gedacht.

- Habgood & Ainsworth (2011): Lernspiele wirken besser, wenn der Lerninhalt die Spielmechanik ist („intrinsische Integration“), als wenn er zwischen den Spielphasen abgefragt wird. Entspricht „Mathematik ist der Spielzug“.
- Mayer (Multimedia-Prinzipien) und Sweller (Cognitive Load): Wesentliches hervorheben, Überflüssiges weglassen, in Abschnitte teilen. Grundlage für Abschnitt A.
- Ryan, Rigby & Przybylski (2006), Selbstbestimmungstheorie im Spiel: Kompetenzerleben, Autonomie, Eingebundenheit. Malone (1981): Herausforderung, Neugier, Fantasie.
- Sweetser & Wyeth (2005), GameFlow: Kriterien für Spielfluss (klare Ziele, Rückmeldung, passende Herausforderung, Kontrolle).
- Hunicke, LeBlanc & Zubek (2004), MDA: Regeln, daraus entstehendes Spielgeschehen, Erleben getrennt betrachten; dort auch Aufholmechaniken.
- Sailer & Homner (2020), Wouters u. a. (2013): Meta-Analysen; Gamification und Lernspiele wirken im Mittel positiv, die Wirkung hängt stark an der Umsetzung.
- Medlock u. a. (2002), RITE: nach jedem klaren Befund sofort ändern und weitertesten.
