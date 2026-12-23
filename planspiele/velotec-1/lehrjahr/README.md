# Lehrjahr (Velotec: Gründerjahre, Stufe „Werkstatt“)

Erstes Kapitel des Spiels nach `docs/plattform/spiele-kapitelmuster.md`, gebaut am 2026-12-23, Sichtung durch den Autor offen. Läuft auf dem Baustein `../../kapitel-baustein/`. Startseite, Schlösser und Punktestand kommen aus dem Spiel (`../README.md`). `index.html` startet auch per Doppelklick.

## Ablauf

1. Modell wählen (Kolibri, Streuner, Packesel, wie im Preiskampf).
2. **Blatt 1**, Einnahmen und Kosten: vier Fragen (leichter Einstieg, Preis, Ergebnis oder Budget, Gewinnschwelle, Rand des Diagramms). **Entscheidung 1:** Wie viele Anhänger werden gebaut?
3. Wasserschaden, es bleibt **Blatt 2** mit $K'$, $k$ und $k_v$: vier Fragen (Wert einer Kurve, Stelle oder Grenzgewinn, beide Preisuntergrenzen). **Entscheidung 2:** Ein Fahrradverleih zahlt einen Sonderpreis. Wie viele zusätzlich zum festen Auftrag, oder keinen?
4. Bilanz.

Terme kommen nicht vor, alles wird abgelesen. Der Zeiger zeigt Beträge in ganzen Tausend € (Blatt 1) bzw. ganzen € (Blatt 2). Rechts steht nur ein Taschenrechner, dafür ist das Diagramm größer als in den anderen Kapiteln.

Fälle, 8 je Modell:

| Merkmal | Werte |
|---|---|
| `lage` | `innen`: bestes Ergebnis mitten im Diagramm; `voll`: an der Kapazitätsgrenze |
| `sonder` | `ja`: Sonderauftrag lohnt sich (doppelt so oft gezogen); `nein`: ablehnen |
| `schnitt` | Sonderpreis `unter` oder `ueber` den Stückkosten beim festen Auftrag |

**Aussage der zweiten Entscheidung:** Es zählen die Grenzkosten, nicht die Stückkosten. Weil alle vier Verbindungen aus `sonder` und `schnitt` vorkommen, verrät der Vergleich mit den Stückkosten nichts.

## Wertung

| | sehr gut (100) | brauchbar (50) |
|---|---|---|
| Entscheidung 1 | mindestens 97 % des größten Gewinns | mindestens 90 % |
| Entscheidung 2, lohnt sich | mindestens 97 % des größten zusätzlichen Gewinns | mindestens die Hälfte |
| Entscheidung 2, lohnt sich nicht | 0 zusätzlich | entfällt |

Fragen wie im Baustein (fünf kleine, drei große), höchstens 750 Punkte. Wer in Tausend € antwortet (95 statt 95 000), bekommt einen Hinweis, das zählt nicht als Fehlversuch.

Punkte ohne Ablesen, gemittelt über alle Fälle zu gleichen Teilen: volle Werkstatt 50, halbe Kapazität 3, Stückzahl mit den kleinsten Stückkosten 20 bis 26; immer ablehnen 50 (mit der Ziehung im Spiel 33), alles zusagen 6, nach den Stückkosten entscheiden 31.

## Zahlen

Die Ziehung verwirft, bis alles gilt (`ziehe` in `logik.js`), vor allem:

- Alles ist mit dem Zeiger innerhalb der Toleranz ablesbar, und wer so abliest, trifft beide Entscheidungen sehr gut.
- Kapazität (Lage `innen`) und kleinste Stückkosten sind als Stückzahl klar schlechter als die beste.
- Der feste Auftrag liegt hinter dem Tiefpunkt von $K'$. Ein weiterer Anhänger kostet dort höchstens den üblichen Preis.
- Wer die gesamte statt der zusätzlichen Stückzahl einträgt, bekommt keine Punkte. Der Bericht erkennt den Fehler.

## Lauf

Das bekannte Blatt läuft mit, darunter rollen die Anhänger auf den Hof: grün, wenn sie mehr einbringen, als sie zusätzlich kosten, sonst rot, der feste Auftrag grau. Auf Blatt 1 ist der Abstand der Kurven das Ergebnis, auf Blatt 2 die Fläche zwischen Sonderpreis und $K'$.

## Dateien und Prüfen

- `logik.js`, `index.html`: Logik und Oberfläche. Die drei Modelle stehen in `../../velotec-gemeinsam/kosten.js`.
- `pruefe_logik.js`: `deno run --allow-read --allow-write pruefe_logik.js zahlen.json [modell]`, 60 Partien je Fall und Modell, prüft auch die Ablesbarkeit
- `pruefe_logik.py`: `python pruefe_logik.py zahlen.json` rechnet alle Sollwerte unabhängig nach
- Oberfläche, aus dem Hauptordner: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/velotec-1/lehrjahr`

Einzelne Stelle: `?seed=7&wahl=packesel&lage=innen&sonder=ja&schnitt=unter#schritt=5`, Schritt 0 bis 12.
