# Rohstoffpoker (Velotec: Global Player, Stufe „Konzern“)

Fünftes und letztes Kapitel des Spiels nach `docs/plattform/spiele-kapitelmuster.md`, gebaut am 2026-12-26, Sichtung durch den Autor offen. Läuft auf dem Baustein `../../kapitel-baustein/`. `index.html` startet auch per Doppelklick.

Check: Marktgleichgewicht, Vertiefung 6 (Parameter bestimmen und ihren Einfluss beurteilen).

## Ablauf

1. Helm wählen (Stadthelm, Kinderhelm, Rennradhelm).
2. **Markt heute.** $w$ ist der Preis des Kunststoffs für einen Helm und steckt im Angebot. Drei Fragen: Angebotspreis zu einer Menge (klein), Gleichgewichtsmenge (groß), Gleichgewichtspreis (klein).
3. Die Ministerin verspricht eine Prämie, wenn genug Helme verkauft werden. Der Zulieferer macht den Kunststoff gegen Geld billiger. **Entscheidung 1:** Wie viel soll er kosten, oder reicht der heutige Preis?
4. Ein Jahr später, wieder mit dem Preis vom Anfang. Fünf Fragen: ab welchem $w$ es keinen Markt mehr gibt (klein), $w$ zu einem vorgegebenen Marktpreis (groß), Rückgang der Menge, Umsatz und welcher Anteil des Aufschlags beim Helmpreis ankommt (klein).
5. Der Einkäufer nennt den neuen Kunststoffpreis, die Großkundin hat einen Jahresvertrag im Umschlag. **Entscheidung 2, ohne Hilfe:** Welchen Mindestpreis nennst du? Richtig ist der neue Marktpreis, denn zu dem gehen die Helme auch ohne Vertrag weg.
6. Bilanz.

Fälle, 16 je Helm:

| Merkmal | Werte |
|---|---|
| `form` | Terme `quadrat` oder `e` |
| `einkauf` | `senken`: Für die Prämie muss der Kunststoff billiger werden; `reicht`: Der heutige Preis genügt, nichts tun ist richtig. `reicht` kommt halb so oft vor. |
| `kunststoff` | Der neue Preis `steigt` oder `faellt`. |
| `umschlag` | Das Angebot liegt über (`ueber`) oder unter (`unter`) dem neuen Marktpreis. |

**Aussage:** Wird der Rohstoff teurer, wird auch der Helm teurer, aber nicht um denselben Betrag. Wie viel ankommt, hängt davon ab, wie steil Angebot und Nachfrage verlaufen.

## Wertung

| | sehr gut (100) | brauchbar (50) |
|---|---|---|
| Entscheidung 1, `senken` | Prämie erreicht, höchstens 5 % der nötigen Senkung (oder 0,10 €) zu viel | höchstens 20 % zu viel, oder um höchstens 5 % verfehlt |
| Entscheidung 1, `reicht` | der heutige Preis | entfällt |
| Entscheidung 2 | höchstens 1 % neben dem neuen Marktpreis | höchstens 3 % |

Bei Entscheidung 2 zählt die Grenze, nicht das Glück mit dem Umschlag. Der Preis darin liegt mindestens 3,5 % neben dem neuen Marktpreis, wer „brauchbar“ liegt, geht also nie falsch aus. Wer den alten Marktpreis nennt oder den ganzen Aufschlag weitergibt, fällt je nach Umschlag herein.

Fragen wie im Baustein (sechs kleine, zwei große), höchstens 700 Punkte.

Punkte ohne Verständnis im Mittel (von 100): Entscheidung 1 nie ändern 33, immer 40 % billiger etwa 8. Entscheidung 2 alter Marktpreis, voller oder halber Aufschlag 0; immer 40 % des Aufschlags etwa 41, immer 70 % etwa 22. Wer den Anteil aus der letzten Frage auf den neuen Aufschlag überträgt, erreicht etwa 95; das ist gewollt, denn bei Termen mit $e$ und bei Geraden stimmt dieser Weg genau.

## Zahlen

$p_{A,w}(x)=w+g(x)$, $w$ ist also zugleich der Mindestangebotspreis. $x$ in Tausend Stück pro Jahr, $p$ und $w$ in € je Stück, Geld in Tausend €. Nachfrage und Terme kommen aus `../markt.js`; das Angebot wird hier zusätzlich flacher oder steiler gemacht, damit der weitergegebene Anteil von etwa 25 bis 85 % reicht (in der Hälfte der Partien unter 50 %). Alle Fragen und Entscheidungen gehören zu demselben Markt, nur $w$ ändert sich. Das Diagramm zeigt neben dem heutigen Angebot zwei weitere Werte von $w$, den neuen aus Entscheidung 2 aber nicht, sonst wäre die Lösung abzulesen.

## Dateien und Prüfen

- `logik.js`, `index.html`: Logik und Oberfläche
- `pruefe_logik.js`: `deno run --allow-read --allow-write pruefe_logik.js zahlen.json [modell]`, 60 Partien je Fall und Helm
- `pruefe_logik.py`: `python pruefe_logik.py zahlen.json` rechnet alle Sollwerte unabhängig nach
- Oberfläche, aus dem Hauptordner: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/velotec-2/rohstoffpoker`

Einzelne Stelle: `?seed=7&wahl=renn&form=e&einkauf=reicht&kunststoff=faellt&umschlag=unter#schritt=5`, Schritt 0 bis 12.
