# Die letzte Auflage (Velotec: Global Player, Stufe „Fabrik“)

Zweites Kapitel des Spiels nach `docs/plattform/spiele-kapitelmuster.md`, gebaut am 2026-12-26, Sichtung durch den Autor offen. Läuft auf dem Baustein `../../kapitel-baustein/`. `index.html` startet auch per Doppelklick.

Checks: Produktlebenszyklus 4 und 5 (Gesamtabsatz als Fläche schätzen, Kennzahlen mit Integralen).

## Ablauf

1. Anhänger wählen (Falter, Pinguin, Sonnenkönig). Jeder braucht eine Kupplung von einem einzigen Zulieferer.
2. Bekannt ist nur der Graph von $a$. Drei kleine Fragen: Absatz ablesen, Wert eines Kästchens, Rechteck als Unter- oder Obergrenze.
3. **Entscheidung 1:** Wie viele Kupplungen für einen Zeitraum bestellen? Geschätzt am Diagramm.
4. Das Controlling liefert den Term von $a$ und eine Stammfunktion $A$. Drei kleine Fragen (einsetzen, Zeitpunkt im Rückgang ablesen, Kosten der Kupplungen) und zwei große (Gesamtabsatz, durchschnittlicher Absatz).
5. Der Zulieferer geht in Rente. **Entscheidung 2, ohne Hilfe:** Wie viele Kupplungen als letzte Auflage?
6. Bilanz.

Fälle, 6 je Anhänger:

| Merkmal | Werte |
|---|---|
| `lieferung` | `start`: Die erste Bestellung gilt ab dem Verkaufsstart; `spaeter`: erst nach 2 oder 4 Monaten |
| `schluss` | `markt`: Verkauft wird, bis $a(t)=0$ ist; `neu`: vorher kommt ein neues Modell; `reicht`: Der Vorrat genügt, 0 ist richtig (Ende wie `markt` oder `neu`) |

**Aussage:** Der Gesamtabsatz ist die Fläche unter dem Graphen von $a$. Für den Rest des Lebenszyklus zählen die richtigen Grenzen und das, was schon da ist.

Teil 1 und Teil 2 haben dieselbe Funktion. Die Zeiträume überschneiden sich nicht, deshalb verrät der erste Lauf nichts. Nach dem Marktaustritt fragt niemand vorher.

## Wertung

| | sehr gut (100) | brauchbar (50) |
|---|---|---|
| Entscheidung 1 | höchstens 5 % daneben | höchstens 12 % daneben |
| Entscheidung 2 | höchstens 0,5 % des Bedarfs daneben, mindestens 2 Stück erlaubt | höchstens 3 %, mindestens 3 Stück |
| Entscheidung 2, `reicht` | 0 | entfällt |

Fragen wie im Baustein (sechs kleine, zwei große), höchstens 700 Punkte.

Sorgfältiges Ablesen in Schritten von zwei Monaten bringt bei Entscheidung 1 fast immer die volle Punktzahl. Höchster Absatz mal Dauer, ein einzelner Monatswert oder der falsche Anfang bringen nichts, ebenso bei Entscheidung 2 der vergessene Vorrat, die falsche obere Grenze oder nur $A(t_E)$. „Nie bestellen“ bringt bei Entscheidung 2 im Mittel 33. Ein einziges Trapez über den Restzeitraum bringt dort bei `neu` etwa 30 bis 50, weil der Graph im Rückgang oft fast gerade ist.

## Zahlen

$a(t)=(ut^2+vt+w)\cdot e^{-ct}$ mit $u<0$, $t$ in Monaten, $a(t)$ in Stück pro Monat, gültig bis zum Marktaustritt nach 14 bis 23 Monaten. $A$ hat dieselbe Form, $A(0)$ ist nicht 0. $c$ ist 0,1, 0,2 oder 0,25, damit alle Koeffizienten ganz oder kurz sind. Bereiche je Anhänger in `BEREICH` (`logik.js`).

## Dateien und Prüfen

- `logik.js`, `index.html`: Logik und Oberfläche
- `../zyklus.js`, `../zeitbild.js`: gemeinsam mit „Der Hype“. Hier sind die Kästchen fest zwei Monate breit (`sx`, `sy`).
- `pruefe_logik.js`: `deno run --allow-read --allow-write pruefe_logik.js zahlen.json [modell]`, 150 Partien je Fall und Anhänger; die drei Anhänger lassen sich parallel prüfen
- `pruefe_logik.py`: `python pruefe_logik.py zahlen.json` rechnet alle Sollwerte unabhängig nach (nur aus $a(t)$, Flächen numerisch)
- Oberfläche, aus dem Hauptordner: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/velotec-2/auflage`

Einzelne Stelle: `?seed=7&wahl=pinguin&lieferung=spaeter&schluss=neu#schritt=5`, Schritt 0 bis 12.
