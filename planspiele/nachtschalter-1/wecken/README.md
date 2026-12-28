# Bitte wecken (Nachtschalter, Stufe „Schalterhalle“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, gebaut am 2026-12-27, vom Autor noch nicht gesichtet. Checks: Zinseszinsrechnung 01, 02, 03. Aufbau, gemeinsame Dateien und Prüfung stehen in `../README.md`.

## Ablauf

1. Auswahl: Baron, Königin, Drache; Schlüssel `baron`, `koenigin`, `drache`.
2. Die Kundschaft schläft, bis das Guthaben für die Sanierung reicht. **Entscheidung 1**: Nach wie vielen ganzen Jahren klingelt der Wecker?
3. Mitten im Schlaf ändert sich der Zinssatz. **Entscheidung 2**: Auf welches Jahr, vom Einschlafen an gezählt, wird der Wecker gestellt?
4. Bilanz.

Wechselnder Fall: `zins`: `steigt` (früher wecken) oder `faellt` (später wecken).

## Fragen

| Nr. | Art | Inhalt |
|---|---|---|
| 1 | klein | Zinsen im ersten Jahr oder fehlender Betrag |
| 2 | klein | Guthaben nach einigen Jahren |
| 3 | groß | Sparbücher mit falschem Guthaben antippen |
| 4 | klein | nach der Laufzeit auflösen (Vielfaches des Guthabens) |
| 5 | klein | Guthaben beim Zinssatzwechsel |
| 6 | groß | Guthaben beim alten Wecker oder nötiger Zinssatz |
| 7 | klein | Zinsen im nächsten Jahr oder fehlender Betrag |
| 8 | klein | Zinsen, die im Schlaf dazugekommen sind |

Wo „oder“ steht, wechselt die Frage von Partie zu Partie.

## Wertung

Genau das erste Jahr, in dem das Geld reicht, ist sehr gut; höchstens 5 % daneben ist brauchbar. Höchstens 650 Punkte, schlechtester Durchgang −450.

- 0 Punkte bringen in Entscheidung 1 Phistos Rat (ohne Zinseszins) und das Verwechseln der Größen; in Entscheidung 2 Phistos Mittelwert der Zinssätze, der neue Zinssatz von Anfang an, vergessene Schlafjahre und der alte Wecker. `ziehe` verwirft Zahlensätze, bei denen einer dieser Werte in die Wertung fiele.
- Schätzen: Ein fester Anteil an einer naheliegenden Größe bringt im Mittel höchstens 42 von 100 Punkten.
