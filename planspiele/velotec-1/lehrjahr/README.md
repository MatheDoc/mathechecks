# Lehrjahr (Velotec: Gründerjahre, Stufe „Werkstatt“)

Erstes Kapitel des Spiels nach `docs/plattform/spiele-kapitelmuster.md`, gebaut am 2026-12-23, nach der ersten Sichtung überarbeitet am 2026-12-24. Läuft auf dem Baustein `../../kapitel-baustein/`. Startseite, Schlösser und Punktestand kommen aus dem Spiel (`../README.md`). `index.html` startet auch per Doppelklick.

## Ablauf

1. Modell wählen (Kolibri, Streuner, Packesel, wie im Preiskampf).
2. **Blatt 1**, Einnahmen und Kosten: vier Fragen (leichter Einstieg, Preis, Ergebnis oder Budget, Gewinnschwelle, Rand des Diagramms). **Entscheidung 1:** Wie viele Anhänger werden gebaut?
3. Neues Quartal, neuer Marktpreis `p2`: **Blatt 2** mit Grenzerlös $E'$ und Grenzkosten $K'$, zwei Fragen (Grenzkosten, Grenzgewinn, Tiefpunkt von $K'$ oder Marktpreis; danach immer die gewinnmaximale Stückzahl als Schnittstelle).
4. **Blatt 3** mit $K'$, $k$ und $k_v$: zwei Fragen aus Betriebsminimum, Betriebsoptimum, kurz- und langfristiger Preisuntergrenze. Gezogen werden zwei verschiedene Kurven, immer mindestens eine Preisuntergrenze, die Reihenfolge wechselt. **Entscheidung 2:** Der Handel nimmt nur eine feste Stückzahl ab, ein Fahrradverleih zahlt einen Sonderpreis. Wie viele zusätzlich, oder keinen?
5. Bilanz.

Die drei Blätter sind die drei Diagrammtypen der Checks: Erlös und Kosten, Grenzfunktionen, Stückkosten.

Terme kommen nicht vor, alles wird abgelesen. Der Zeiger zeigt Beträge in ganzen Tausend € (Blatt 1) bzw. ganzen € (Blatt 2 und 3). Rechts steht nur ein Taschenrechner, dafür ist das Diagramm größer als in den anderen Kapiteln.

Fälle, 8 je Modell:

| Merkmal | Werte |
|---|---|
| `lage` | `innen`: bestes Ergebnis mitten im Diagramm, Gewinnschwelle und Gewinngrenze sind beide zu sehen; `voll`: an der Kapazitätsgrenze |
| `sonder` | `ja`: Sonderauftrag lohnt sich (doppelt so oft gezogen); `nein`: ablehnen |
| `schnitt` | Sonderpreis `unter` oder `ueber` den Stückkosten beim festen Auftrag |

**Aussage der zweiten Entscheidung:** Es zählen die Grenzkosten, nicht die Stückkosten. Weil alle vier Verbindungen aus `sonder` und `schnitt` vorkommen, verrät der Vergleich mit den Stückkosten nichts.

## Wertung

| | sehr gut (100) | brauchbar (50) |
|---|---|---|
| Entscheidung 1 | mindestens 97 % des größten Gewinns | mindestens 90 % |
| Entscheidung 2, lohnt sich | mindestens 97 % des größten zusätzlichen Gewinns | mindestens die Hälfte |
| Entscheidung 2, lohnt sich nicht | 0 zusätzlich | entfällt |

Fragen wie im Baustein (vier kleine, vier große), höchstens 800 Punkte. Wer in Tausend € antwortet (95 statt 95 000), bekommt einen Hinweis, das zählt nicht als Fehlversuch.

Punkte ohne Ablesen, gemittelt über alle Fälle zu gleichen Teilen: volle Werkstatt 50, halbe Kapazität 2 bis 6, Stückzahl mit den kleinsten Stückkosten 18 bis 25; immer ablehnen 50 (mit der Ziehung im Spiel 33), alles zusagen 4 bis 5, nach den Stückkosten entscheiden 29.

## Zahlen

Die Ziehung verwirft, bis alles gilt (`ziehe` in `logik.js`), vor allem:

- Alles ist mit dem Zeiger innerhalb der Toleranz ablesbar, und wer so abliest, trifft beide Entscheidungen sehr gut.
- Kapazität (Lage `innen`) und kleinste Stückkosten sind als Stückzahl klar schlechter als die beste.
- Der neue Marktpreis weicht um 7 bis 35 % vom alten ab, die beste Stückzahl liegt sichtbar im Diagramm und klar neben der alten.
- Der feste Auftrag liegt hinter dem Tiefpunkt von $K'$. Ein weiterer Anhänger kostet dort höchstens den Marktpreis.
- Wer die gesamte statt der zusätzlichen Stückzahl einträgt, bekommt keine Punkte. Der Bericht erkennt den Fehler.

## Lauf

Das bekannte Blatt läuft mit, darunter rollen die Anhänger auf den Hof: grün, wenn sie mehr einbringen, als sie zusätzlich kosten, sonst rot, der feste Auftrag grau. Auf Blatt 1 ist der Abstand der Kurven das Ergebnis, auf Blatt 3 die Fläche zwischen Sonderpreis und $K'$.

## Dateien und Prüfen

- `logik.js`, `index.html`: Logik und Oberfläche. Die drei Modelle stehen in `../../velotec-gemeinsam/kosten.js`.
- `pruefe_logik.js`: `deno run --allow-read --allow-write pruefe_logik.js zahlen.json [modell]`, 60 Partien je Fall und Modell, prüft auch die Ablesbarkeit
- `pruefe_logik.py`: `python pruefe_logik.py zahlen.json` rechnet alle Sollwerte unabhängig nach
- Oberfläche, aus dem Hauptordner: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/velotec-1/lehrjahr`

Einzelne Stelle: `?seed=7&wahl=packesel&lage=innen&sonder=ja&schnitt=unter#schritt=5`, Schritt 0 bis 12.
