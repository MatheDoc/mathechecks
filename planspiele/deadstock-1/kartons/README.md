# Nasse Kartons (Deadstock, Stufe „Flohmarkt“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, Plan in `docs/plattform/deadstock-plaene/kartons.md`, gebaut am 2026-12-26, Sichtung durch den Autor offen. Checks: ZE 01, 02, 05, 06. Läuft auf dem Baustein `../../kapitel-baustein/`, Sneaker, Bilder und Werkzeuge kommen aus `../../deadstock-gemeinsam/`.

## Ablauf

1. Sneaker wählen (Block Low, City Runner, Retro High; Schlüssel `block`, `runner`, `retro`).
2. **Vor dem Regen** sieht man jedes der 25 Paare und zählt aus, mit Lagerliste und Lagerfilter. Vier Fragen, dann **Entscheidung 1**: Wie viele Paare sagst du dem Fußballtrainer zu? Rico rät falsch. Im Lauf wandern die passenden Paare in die Sporttasche, fehlende kommen als teurer Ersatz dazu.
3. **Ereignis:** Das Garagendach war undicht, es gibt nur noch drei Prozentangaben. Vier Fragen mit dem Venn-Diagramm, dann **Entscheidung 2**: Wie viele Paare meldest du bei der Schuhmacherin an? Mia rät falsch. Im Lauf läuft jedes Paar in sein Feld des Diagramms, die passenden danach auf die angemeldeten Plätze.
4. Bilanz.

| Merkmal | Möglichkeiten |
|---|---|
| `auftrag` | Der Trainer nimmt ab Größe 42: `und` Karton und Ersatzsenkel, `oder` mindestens eins von beidem, `weder` keins von beidem |
| `annahme` | Die Schuhmacherin nimmt Paare mit `genau` einem Schaden oder nur Paare, die `beide` haben |

## Fragen

| Nr. | Art | Inhalt |
|---|---|---|
| 1 | klein | Paare mit Karton oder mit Ersatzsenkeln zählen |
| 2 | klein | Menge aufzählen, Antwort durch Antippen: das eine, aber nicht das andere |
| 3 | groß | Wahrscheinlichkeit in Worten: genau eins von beidem, oder mindestens eins fehlt |
| 4 | klein | Erlös der Paare, bei denen etwas fehlt |
| 5 | klein | Gegenwahrscheinlichkeit: mindestens ein Schaden |
| 6 | klein | graue Fläche im Venn-Diagramm als Anzahl |
| 7 | groß | Satz von Sylvester und Gegenteil, mit Ricos eigenen Zahlen |
| 8 | klein | Kosten für Kleber oder Fleckenspray |

Nach den Paaren der Garage mit beiden Schäden, mit genau einem oder mit nur einer Art fragt niemand: Das wäre die halbe Entscheidung 2.

## Wertung

- **Trainer:** genau richtig sehr gut, ein Paar daneben brauchbar.
- **Werkstatt:** höchstens 2 % daneben sehr gut, höchstens 10 % oder ein Paar daneben brauchbar.
- Höchstens 700 Punkte, schlechtester Durchgang −500.

Raten, Punkte im Mittel (von 100): Ricos und Mias Rat und alle naheliegenden Fehler je 0. Die beste feste Zusage bringt 52 (`und`, `weder`) und 35 (`oder`), falls man den Fall kennt. Der beste feste Prozentsatz bringt in der Werkstatt höchstens 16.

## Zahlen

- `zieheListe` lost zuerst die Lösung von Entscheidung 1 aus und sucht dann eine passende Liste. Sonst wäre die Lösung bei `und` meistens 4.
- `garagen` listet alle zulässigen Zahlentripel, eines wird gezogen. Anzahlen in der Garage sind immer ganz.
- Jeder naheliegende Fehler liegt außerhalb der Wertung, auch auf- oder abgerundet. Die Listen `fehlerTrainer` und `fehlerWerkstatt` nennen sie.
- Im Code heißt der Anteil loser Sohlen `S`, weil `L` die Liste ist. Im Spiel heißt das Ereignis $L$.

## Besonderheiten

- **Lagerliste und Filter:** `lager.js`. Der Filter färbt die Fläche der Kacheln, die eigene Auswahl setzt Rahmen und Haken. „und“ und „oder“ gemischt verlangt Klammern. Der Filter bleibt bei Entscheidung 1 benutzbar, die Leistung ist die Übersetzung.
- **Venn-Diagramm:** `venn.js`. Das Blatt addiert nur, was man einträgt, in Prozent oder Paaren. Derselbe Baustein zeichnet den Zettel der Händlerin.
- **Dezimalzahl statt Prozent** und eine Anzahl, die nicht ganz ist, zählen nicht als Fehlversuch.
- Im Bericht der Werkstatt stehen sieben Tabellenzeilen, die Höhe ist deshalb knapp.

## Prüfen

`pruefe_logik.js` (alle drei Sneaker zugleich: als zweite Angabe `block`, `runner` oder `retro`), danach `pruefe_logik.py` mit den geschriebenen Dateien. Python zählt die Liste mit Mengen aus, füllt die Garage Paar für Paar, probiert beide Entscheidungen durch und prüft jede Gleichung der Rechenwege. Filter und Venn-Diagramm: `../../deadstock-gemeinsam/pruefe_lager.js`.
