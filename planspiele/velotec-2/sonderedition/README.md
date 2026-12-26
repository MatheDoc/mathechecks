# Sonderedition (Velotec: Global Player, Stufe „Konzern“)

Viertes Kapitel des Spiels nach `docs/plattform/spiele-kapitelmuster.md`, gebaut am 2026-12-26, Sichtung durch den Autor offen. Läuft auf dem Baustein `../../kapitel-baustein/`. `index.html` startet auch per Doppelklick.

Checks: Marktgleichgewicht, Vertiefung 3 (Renten graphisch abschätzen), 4 (Renten berechnen), 5 (Konsumentenrente abschöpfen).

## Ablauf

1. Helm wählen (Stadthelm, Kinderhelm, Rennradhelm).
2. **Markt heute, mit Termen und Stammfunktionen.** Drei kleine Fragen: höchster Preis zu einer Menge, Produzentenrente als Dreieck schätzen, Zahlungsbereitschaft bis zu einer Menge.
3. Der Händlerverband will alle Helme zum Marktpreis kaufen und dazu eine Pauschale zahlen. **Entscheidung 1:** Wie hoch? Er springt ab, sobald sie über seiner Ersparnis liegt (Konsumentenrente).
4. Ein Jahr später, neue Terme. Zwei große Fragen (Gleichgewichtspreis, Produzentenrente) und drei kleine (Menge zu einem höheren Preis, was dieser Aufschlag bringt, Höchstpreis).
5. Die Trendforscherin schlägt eine vergoldete Edition vor, mit einmaligen Kosten. **Entscheidung 2, ohne Hilfe:** Zu welchem Preis, oder gar nicht (0)?
6. Bilanz.

Fälle, 4 je Helm:

| Merkmal | Werte |
|---|---|
| `markt` | Terme in Teil 1: `quadrat` oder `e`. In Teil 2 ist die Nachfrage immer quadratisch, sonst ließe sich der beste Preis nicht mit dem Gleichungslöser finden. |
| `edition` | `lohnt`: Die beste Abschöpfung übersteigt die Kosten; `teuer`: Sie tut es nicht, 0 ist richtig. `teuer` kommt halb so oft vor. |

**Aussage:** Beim Marktpreis zahlen viele weniger, als ihnen der Helm wert ist. Davon lässt sich etwas abschöpfen, aber nur mit dem richtigen Preis und nur, wenn die Kosten kleiner sind.

## Wertung

| | sehr gut (100) | brauchbar (50) |
|---|---|---|
| Entscheidung 1 | 97 bis 100 % der Konsumentenrente (Rundung erlaubt) | ab 85 %, oder bis 2 % darüber |
| Entscheidung 2, `lohnt` | höchstens 1,5 % neben dem besten Preis | höchstens 6 % |
| Entscheidung 2, `teuer` | 0 | entfällt |

Fragen wie im Baustein (sechs kleine, zwei große), höchstens 700 Punkte. Die Schätzfrage erlaubt 20 % Abweichung, das Dreieck genügt immer.

Punkte ohne Verständnis im Mittel (von 100): Entscheidung 1 als Dreieck geschätzt etwa 15, halber Umsatz etwa 9. Entscheidung 2 nie auflegen 33, immer die Mitte zwischen Marktpreis und Höchstpreis etwa 27, immer 80 % des Höchstpreises etwa 32.

## Zahlen

$x$ in Tausend Stück pro Jahr, $p$ in € je Stück, Geld in Tausend €. Funktionen und Ziehung stehen in `../markt.js`, dort auch die Stammfunktionen $S_N$ und $S_A$ (`S`, `stamm`, `stammText`). Bei Termen mit $e$ ist $S(0)$ nicht 0, der Tipp weist darauf hin. Die Herstellung eines goldenen Helms kostet so viel wie die eines normalen, sonst wäre nicht die Abschöpfung, sondern der Gewinn zu maximieren. Umsatz, Produzentenrente, ganze Zahlungsbereitschaft, das doppelte Dreieck und die halbe Konsumentenrente bringen als Pauschale nie Punkte.

## Dateien und Prüfen

- `logik.js`, `index.html`: Logik und Oberfläche
- `pruefe_logik.js`: `deno run --allow-read --allow-write pruefe_logik.js zahlen.json [modell]`, 200 Partien je Fall und Helm
- `pruefe_logik.py`: `python pruefe_logik.py zahlen.json` rechnet alle Sollwerte unabhängig nach (Flächen mit der Simpson-Regel)
- Oberfläche, aus dem Hauptordner: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/velotec-2/sonderedition`

Einzelne Stelle: `?seed=7&wahl=renn&markt=e&edition=teuer#schritt=5`, Schritt 0 bis 12.
