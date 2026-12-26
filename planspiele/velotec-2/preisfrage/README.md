# Die Preisfrage (Velotec: Global Player, Stufe „Konzern“)

Drittes Kapitel des Spiels nach `docs/plattform/spiele-kapitelmuster.md`, gebaut am 2026-12-26, Sichtung durch den Autor offen. Läuft auf dem Baustein `../../kapitel-baustein/`. `index.html` startet auch per Doppelklick.

Checks: Marktgleichgewicht, Grundlagen 3 (Überschuss berechnen); Vertiefung 1 und 2 (Kennzahlen graphisch und rechnerisch).

## Ablauf

1. Helm wählen (Stadthelm, Kinderhelm, Rennradhelm).
2. **Markt heute, nur Graphen.** Drei kleine Fragen: Höchstpreis oder Mindestangebotspreis, Sättigungsmenge, Überschuss zu einem festen Preis.
3. Die Marktforscherin zeichnet die Nachfrage der neuen Saison ein, das Angebot bleibt. **Entscheidung 1:** Welcher Preis kommt in den Katalog?
4. Ein Jahr später: neuer Markt mit Termen. Drei kleine Fragen (Höchst- oder Mindestangebotspreis, Preis zu einer Menge, Umsatz im Gleichgewicht) und zwei große (Gleichgewichtspreis, Angebotsüberschuss).
5. Die Ministerin deckelt den Preis. **Entscheidung 2, ohne Hilfe:** Wie viele Helme importieren?
6. Bilanz.

Fälle, 8 je Helm:

| Merkmal | Werte |
|---|---|
| `nachfrage` | Zur neuen Saison `steigt` oder `sinkt` sie |
| `deckel` | `luecke`: unter dem Gleichgewichtspreis, es fehlen Helme; `hoch`: darüber, er ändert nichts, 0 ist richtig. `hoch` kommt halb so oft vor. |
| `form` | Terme in Teil 2: `quadrat` (auch Geraden) oder `e` |

**Aussage:** Wo Angebot und Nachfrage sich treffen, geht die Rechnung für alle auf. Ein Preisdeckel wirkt nur, wenn er unter diesem Preis liegt.

Das Gesetz heißt im Spiel „Preisdeckel“, weil „Höchstpreis“ im Lernbereich $p_N(0)$ bedeutet.

## Wertung

| | sehr gut (100) | brauchbar (50) |
|---|---|---|
| Entscheidung 1 | höchstens 3 % neben dem neuen Marktpreis, mindestens 1 € erlaubt | höchstens 8 %, mindestens 2 € |
| Entscheidung 2, `luecke` | höchstens 1 % neben dem Nachfrageüberschuss | höchstens 5 % |
| Entscheidung 2, `hoch` | 0 | entfällt |

Fragen wie im Baustein (sechs kleine, zwei große), höchstens 700 Punkte.

Punkte ohne Verständnis im Mittel (von 100): Entscheidung 1 mit dem Marktpreis von heute 0, mit dem halben Höchstpreis etwa 25, heutiger Preis plus oder minus 20 % etwa 50 (die Richtung ist dann schon erkannt). Entscheidung 2 nie importieren 33, immer den Abstand der Mengen 67.

## Zahlen

$x$ in Tausend Stück pro Jahr, $p$ in € je Stück, Umsatz in Tausend €. Funktionen und Ziehung stehen in `../markt.js` (`Konzern`), auch für die beiden weiteren Kapitel der Stufe. Terme mit $e$ haben in Nachfrage und Angebot denselben Exponenten, damit sich das Gleichgewicht mit $\ln$ berechnen lässt. In Teil 1 haben beide Nachfragen dasselbe Angebot und schneiden sich nicht. Der heutige Marktpreis, die einzelnen Mengen und ihre Abstände zum Gleichgewicht liegen immer daneben, der Bericht erkennt sie.

## Dateien und Prüfen

- `logik.js`, `index.html`: Logik und Oberfläche
- `../markt.js`, `../marktbild.js`: Rechnung und Diagramm der Stufe Konzern
- `pruefe_logik.js`: `deno run --allow-read --allow-write pruefe_logik.js zahlen.json [modell]`, 120 Partien je Fall und Helm; die drei Helme lassen sich parallel prüfen
- `pruefe_logik.py`: `python pruefe_logik.py zahlen.json` rechnet alle Sollwerte unabhängig nach (Mengen durch Halbieren)
- Oberfläche, aus dem Hauptordner: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/velotec-2/preisfrage`

Einzelne Stelle: `?seed=7&wahl=renn&nachfrage=sinkt&deckel=hoch&form=e#schritt=5`, Schritt 0 bis 12.
