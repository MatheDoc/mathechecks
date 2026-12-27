# Velotec führen · Kapitel Lehrjahr: offene Befunde

**Betrifft die alte Fassung**, am 2026-12-26 durch `planspiele/velotec-1/lehrjahr/` ersetzt. Als Beispiel für einen Bericht aufgehoben.

Stand 2026-12-21, erste Prüfung mit dem Skill `/spiel-pruefen` (zugleich dessen Erprobung). Geprüft: Blicktest an Zahlensatz 0, Durchspielen in der Rolle „schwach“ an Satz 3 und „rechner“ an Satz 5, Messung der drei Planbildschirme (1366 × 768), Balancing über alle acht Sätze. Kriterien: `docs/plattform/spiele-pruefen.md`.

Gesamturteil: Das Kapitel ist rechnerisch in Ordnung (alle Berichte stimmen mit der Nachrechnung überein), ohne Skriptfehler spielbar, und die drei Quartale verlangen wirklich Verschiedenes. Die Schwächen lagen in der Klarheit; Auftrag, Ziel und Preislinie sind inzwischen umgesetzt (siehe „Behoben“), offen bleiben vor allem die Wertung in Quartal 3, der Bericht nach den Grenzkurven und die Wiederholung (Befunde 7 bis 9).

## Befunde

Quelle: B = Blicktest, S = Rolle schwach, R = Rolle rechner, M = Messung, Bal = Balancing, A = Beobachtung des Autors.

| # | Stelle | Art | Schwere | Befund | Quelle | Vorschlag |
|---|---|---|---|---|---|---|
| 7 | Bericht Quartal 2 und 3 | Klarheit | wichtig | Entschieden wird an $E'$/$K'$ bzw. $K'$/$k$/$k_v$, der Lauf zeigt Erlös und Kosten, der Bericht eine Gewinnkurve. Wo auf dem eigenen Blatt die richtige Stelle gewesen wäre, steht nur im Text. | S, R | Im Bericht das Diagramm des Planbildschirms mit eigener und bester Menge zeigen. |
| 8 | Wiederholung | Abwechslung | wichtig | Über alle acht Sätze liegt die beste Menge in Quartal 1 zwischen 6,5 und 9,2 ME, in Quartal 2 zwischen 5,9 und 8,3, in Quartal 3 zwischen 4,7 und 7,6; innerhalb eines Satzes liegen die Antworten aufeinanderfolgender Quartale 0,5 bis 1,3 ME auseinander. Derselbe Satz kann direkt wieder gezogen werden. Alle drei Quartale fragen nach einer Menge. | A, Bal | Zuletzt gespielten Satz ausschließen; Varianten der Frage (`spiele.md`, Grundsätze): z. B. statt der Menge den Gewinn, die Gewinnschwelle oder den Erlös an der Wendestelle zur Entscheidung machen. |
| 9 | Quartal 3, Wertung | Spielzug | klein | Die naheliegende falsche Ablesung (Minimum von $k$, Betriebsoptimum) gilt in allen acht Sätzen als gemeistert, die halbe Kapazität in drei von acht. Entscheidend ist nur produzieren oder stillstehen (Stillstand kostet 24 bis 36 GE mehr). | Bal | Hinnehmen (die eigentliche Entscheidung trägt) oder die Menge hier nicht werten. |
| 10 | Quartal 2, Sätze 1, 2, 5 | Klarheit | klein | $K'$ beginnt unter dem Preis, es gibt nur einen Schnittpunkt; in Satz 3 liegt der erste genau bei $x=0$. Der Berichtstext ist angepasst (siehe „Behoben“); im Diagramm sieht man dort die Falle „erster Schnittpunkt“ nicht. | S, R | Bei neuen Sätzen $K'(0)$ deutlich über dem Preis des zweiten Quartals wählen. |
| 11 | Lauf, alle Quartale | Motivation | klein | Dreimal dieselben zwei Diagramme, rund vier Sekunden. Die Ableseidee des Quartals ($K'$ erreicht den Preis) kommt im Lauf nicht vor. Bei Stillstand zeigt das rechte Diagramm einen einzelnen Punkt. | A, S, R | Siehe „Der Lauf zeigt das Geschäft“ in `spiele.md`; kurzfristig das Plandiagramm mitlaufen lassen. |
| 13 | Berichte | Stimmigkeit | klein | „etwa 7,63 ME“ mit zwei Nachkommastellen bei einer Ableseaufgabe; Achsenbeschriftung „-0“ im Gewinndiagramm des ersten Berichts (Satz 3); „Kleine Abweichungen lässt sie gelten“ nennt keine Größe. | S, R | Einheit anhängen, auf eine Nachkommastelle runden, „-0“ suchen. |
| 14 | Startseite | Klarheit | klein | 476 Wörter, die Kapitelkarten beginnen bei 589 px und sind im Fenster nur angeschnitten. | S, M | Einleitung kürzen, sodass die erste Kapitelreihe im Fenster liegt. |

Nicht gefunden: das vom Autor beobachtete Neuladen des Hintergrunds mit verkleinerten Elementen und ausgeblendetem Diagramm. In 60 Aufnahmen gab es kein leeres Diagramm und keinen Skriptfehler; vermutlich hängt es an einer Größenänderung des Fensters, die die Aufnahmen nicht auslösen.

## Behoben am 2026-12-21

- Befunde 1 bis 3 der ersten Fassung (Auftrag nicht exponiert, Ziel fehlt, Preislinie fehlt in Quartal 3): Jedes der 26 Quartale von Velotec hat ein Feld `auftrag`, das hervorgehoben über der Eingabe steht und das Ziel nennt; der Auftragssatz ist aus dem Lagetext gestrichen. Im dritten Quartal des Lehrjahrs ist der Preis als Gerade in der Erlösfarbe eingezeichnet, $k_v$ hat eine eigene Farbe (violett). Nebenwirkung außerhalb des Lehrjahrs: Das Diagramm der Kapitel mit Rechner ist 215 statt 250 px hoch; bei 1366 × 768 liegt der Startknopf in „Die Kampagne“ (schon vorher) und „Die Sonderedition“ (neu, rund 20 px) unter dem Fensterrand. Ein neuer Blicktest steht aus.

- Lauf: Der Hinweis „Der Gewinn fällt wieder …“ erschien in Quartal 3, obwohl der Gewinn stieg, und „Start bei den Fixkosten …“ blieb bis zum Ende stehen. Der Hinweis folgt jetzt dem Verlauf.
- Bericht Quartal 2: „der zweite Schnittpunkt“ nur noch, wenn es im Diagramm einen ersten gibt.
- Bilanz: Hinweis, dass Ergebnis und bestmöglich die Prämien enthalten; Meisterregel eindeutig formuliert; Kopfzeile zeigt „Kapitelbilanz“.

- Zweite Runde (2026-12-21, nach Rückmeldung des Autors; kein neuer Prüferlauf):
  - Befund 5 (Ablesbarkeit am flachen Maximum): Ablesehilfe im Diagramm, Platzhalter „0,0“.
  - Befund 6 (Schrift): kleine Texte 14 px, Kartenüberschriften 13 px, Achsen 12,5 px, Erklärung im Bericht 16 px. Anteil unter 14 px auf dem Planbildschirm von 47 % auf rund 10 %.
  - Befund 8, zum Teil: derselbe Zahlensatz nicht zweimal hintereinander; die Kalkulation zieht je Quartal zwei von vier bis sechs Fragen. Offen bleibt die Variante der Entscheidung selbst.
  - Befund 12: Knopf „Kapitel noch einmal spielen“ in der Bilanz.
  - Dazu: Kapazitätsgrenze über der Gewinngrenze (Gewinngrenze ist abfragbar), Quartal 1 nennt Marktpreis und Fixkosten nicht mehr (beide sind Kalkulationsfragen).
  - Die Kennzahlen unten stammen vom Stand davor (Kapazität 9 bis 12 ME); beste Mengen und Fenster sind unverändert, die Zeilen zur Kapazität nicht neu gerechnet.

- Dritte Runde (2026-12-21, Rolle der Kalkulation nach dem Grundsatz in `spiele.md`; kein neuer Prüferlauf):
  - Befund 4: Der Kasten heißt „Kalkulation · vor dem Start“ und nennt Prämie und Meisterregel; das Quartal startet erst, wenn alle Felder ausgefüllt sind, leere Felder werden markiert. Jede Frage hat einen Anlass im Szenario (Feld `frage`); der Bericht nennt den kurzen Namen. Aus dem Vorrat gestrichen: maximaler Gewinn (Ergebnis der Entscheidung) und in Quartal 3 Betriebsminimum und Betriebsoptimum als Menge (in allen acht Sätzen weniger als 0,5 ME neben der besten Menge); neu: variable Stückkosten bei fester Menge. Die Menge mit den niedrigsten Grenzkosten bleibt als Vorarbeit, jetzt mit Anlass („bis zu welcher Menge wird jede weitere ME billiger“); ob sie weiter als Entscheidung eingetragen wird, zeigt die Erprobung.
  - Befund 13, zum Teil: Kalkulationswerte im Bericht mit Einheit.
  - `pruefe_logik.js` prüft die Kalkulation (Sollwerte, Fragen mit Anlass, Mengen im Diagramm und nicht neben der besten Menge). Geprüft über Edge ohne Fenster: Startsperre mit Meldung und Markierung, Planbildschirme 1 bis 3 (Startknopf im Fenster, der Kasten reicht unter den Fensterrand), Berichte ohne Skriptfehler.

- Vierte Runde (2026-12-22, Rückmeldung des Autors): Kalkulationsfragen ohne Fachbegriff als Frage; Entscheidung und Kalkulation in einem Kasten, Startknopf darunter (bei 1366 × 768 im Fenster, gemessen an den Sätzen 0, 3, 5); Hinweis auf den Zeiger nur im ersten Quartal; Zeile zu den Einheiten gestrichen, Zeilenabstand des Zusatzes in den Unterlagen behoben.

- Lauf (2026-12-22): Der Entwurf mit den Fuhren ist im Lehrjahr eingebaut (Befund 11; Befund 7 zum Teil, weil der Lauf jetzt das eigene Blatt mit der eigenen Menge zeigt). Geprüft über Edge ohne Fenster an den Sätzen 0, 2, 4, 7: keine Skriptfehler, Knopf im Fenster. Sichtung durch den Autor offen.

## Kennzahlen des Balancings

Über alle acht Zahlensätze (`.claude/skills/spiel-pruefen/scripts/beispiel_balance_velotec.js`):

| | Quartal 1 | Quartal 2 | Quartal 3 |
|---|---|---|---|
| Beste Menge | 6,51 bis 9,19 ME | 5,90 bis 8,29 ME | 4,69 bis 7,57 ME |
| Breite des Meisterungsfensters | 0,92 bis 1,32 ME | 0,88 bis 1,26 ME | 1,01 bis 1,49 ME |
| Auf ganze Zahl gerundetes Optimum gemeistert | 8 von 8 | 8 von 8 | 8 von 8 |
| Halbe Kapazität gemeistert | 0 | 0 | 3 |
| Volle Kapazität, Stillstand gemeistert | 0 | 0 | 0 |
| Falle gemeistert | Gewinnschwelle: 0 | erster Schnittpunkt: 0 | Betriebsoptimum: 8 |

Raten meistert nicht; wer am Diagramm auf die falsche ganze Zahl rundet, fällt in Quartal 1 aber knapp heraus (Befund 5).

## Fragen an die Erprobung

- Wird die Kalkulation als Pflicht angenommen oder geraten, um starten zu können? Stört es, dass der Kasten unter dem Startknopf steht?
- Wählen in Quartal 2 viele den Tiefpunkt von $K'$?
- Wie viele wählen in Quartal 3 Stillstand, und überzeugt sie der Bericht, dass ein kleinerer Verlust die beste Entscheidung ist?
- Lesen sie den Erklärkasten im Bericht oder nur die große Zahl?
- Wird der Lauf angesehen oder weitergeklickt?
- Spielen sie nach „noch nicht gemeistert“ noch einmal?
