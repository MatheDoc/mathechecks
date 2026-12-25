# Der Hype (Velotec: Global Player, Stufe „Fabrik“)

Erstes Kapitel des Spiels nach `docs/plattform/spiele-kapitelmuster.md`, gebaut am 2026-12-25, Sichtung durch den Autor offen. Läuft auf dem Baustein `../../kapitel-baustein/`. Startseite, Schlösser und Punktestand kommen aus dem Spiel (`../README.md`). `index.html` startet auch per Doppelklick. Der Titel steht in `../plan.js` und auf `/planspiele/`; Kennung und Ordner heißen aus der Entstehung `ansturm`.

Checks: Produktlebenszyklus 1 bis 3 (Graph von $a$, Graph von $a'$, Kennzahlen ohne Integral).

## Ablauf

1. Anhänger wählen (Falter, Pinguin, Sonnenkönig).
2. **Trendblatt:** Bekannt ist nur der Graph von $a'$. Drei kleine Fragen: $a'$ ablesen, Zeitpunkt zu gegebenem Zuwachs, stärkster Anstieg oder stärkster Rückgang.
3. **Entscheidung 1:** Wann läuft die einzige Sonderschicht? Der Lauf zeigt zum ersten Mal den Absatz selbst.
4. Ein Video geht um die Welt, das Controlling liefert eine **neue** Prognose mit Termen. Es ist eine andere Funktion, damit Teil 1 nichts verrät. Drei kleine Fragen (einsetzen, Zeitpunkt zu gegebenem Absatz am Graphen, langfristiger Absatz) und zwei große (stärkster Rückgang; Absatz beim stärksten Anstieg).
5. **Entscheidung 2, ohne Hilfe:** Eine Großkundin zahlt einmalig, wenn die Linie ab dem Programmstart nach `tP` Monaten jeden Monat den ganzen Absatz schafft. Auf welche Kapazität wird ausgebaut?
6. Bilanz.

Fälle, 6 je Anhänger:

| Merkmal | Werte |
|---|---|
| `start` | `sauber`: Der Absatz steigt sofort, $a'$ hat eine Nullstelle; `delle`: Er sinkt erst, $a'$ hat zwei Nullstellen, die erste gehört zum tiefsten Absatz |
| `programm` | `spitze`: Das Programm beginnt vor dem höchsten Absatz, nötig ist das Maximum; `rand`: Es beginnt danach, nötig ist nur $a(t_P)$; `reicht`: wie `rand`, aber die heutige Linie genügt schon |

**Aussage:** Der Graph von $a'$ zeigt, wie schnell sich der Absatz ändert, nicht wie hoch er ist. Beim größten Wert in einem Zeitraum zählt auch der Rand.

Nach dem Zeitpunkt des höchsten Absatzes fragt niemand, damit die Entscheidungen nichts vorwegnehmen. Fachbegriffe stehen erst im Tipp. In Lage `delle` sagt der Werkleiter, dass der Absatz später weit über dem Start liegt; ohne diesen Satz müsste man Flächen unter $a'$ vergleichen.

## Wertung

| | sehr gut (100) | brauchbar (50) |
|---|---|---|
| Entscheidung 1 | höchstens 0,3 Monate daneben | höchstens 1 Monat daneben |
| Entscheidung 2, Ausbau nötig | reicht und höchstens 0,5 % zu groß | bis 2 % zu klein (etwa abgerundet), oder reicht und bringt mindestens die Hälfte des besten Ergebnisses |
| Entscheidung 2, `reicht` | kein Ausbau | entfällt |

Fragen wie im Baustein (sechs kleine, zwei große), höchstens 700 Punkte.

Punkte ohne Verständnis im Mittel (von 100): Entscheidung 1 am Hochpunkt von $a'$ 0, erste Nullstelle bei `delle` 0, immer Monat 7 etwa 20 (`delle`) bis 50 (`sauber`). Entscheidung 2 nie ausbauen 33, immer für die Spitze 33, immer für den Programmstart 67 (bei `spitze` 0), heutige Kapazität mal 1,5 etwa 10.

## Zahlen

$a(t)=(ut^2+vt+w)\cdot e^{-ct}+d$, $t$ in Monaten seit dem Verkaufsstart, $a(t)$ in Stück pro Monat. Funktion und Ableitungen stehen in `../zyklus.js` (`Fabrik.Zyklus`), die Bereiche je Anhänger in `BEREICH` (`logik.js`). Die Ziehung verwirft, bis alles gilt, vor allem:

- Höchster Absatz nach 5 bis 10 Monaten, danach fällt $a$ gegen $d$. Bei `sauber` ist $a'(0)$ deutlich positiv, sonst gäbe es am Rand eine zweite Nullstelle.
- Hochpunkt von $a'$, erste Nullstelle, Tiefpunkt und die Zeitpunkte aus den Fragen liegen für Entscheidung 1 immer daneben, der Bericht erkennt sie.
- Bei `rand` und `reicht` ist ein Ausbau für die Spitze immer daneben.
- Der höchste Absatz liegt weder bei einem fast ganzzahligen Zeitpunkt noch fast auf einer ganzen Stückzahl.

## Rechner

Teil 1 hat keinen, dort ist das Diagramm höher. In Teil 2 übernehmen Knöpfe $a$, $a'$ und $a^{\prime\prime}$ in den Rechner, daneben steht ein Feld für $t$. Der Gleichungslöser nimmt vier Zahlen, $\square t^2+\square t+\square=\square$. Dass eine Ableitung null sein muss und die Klammer genügt, sagt er nicht. Das Ablesen im Diagramm rundet die Höhe grob, für Entscheidung 2 ist Rechnen genauer.

## Dateien und Prüfen

- `logik.js`, `index.html`: Logik und Oberfläche
- `../zyklus.js`, `../zeitbild.js`: gemeinsam mit „Die letzte Auflage“
- `pruefe_logik.js`: `deno run --allow-read --allow-write pruefe_logik.js zahlen.json [modell]`, 150 Partien je Fall und Anhänger
- `pruefe_logik.py`: `python pruefe_logik.py zahlen.json` rechnet alle Sollwerte unabhängig nach (nur aus $a(t)$, Ableitungen numerisch)
- Oberfläche, aus dem Hauptordner: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/velotec-2/ansturm`

Einzelne Stelle: `?seed=7&wahl=pinguin&start=delle&programm=rand#schritt=5`, Schritt 0 bis 12.
