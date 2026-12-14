# Prüfberichte: 07-sondertilgung-tilgungspause-tilgungsrechnung

Unabhängige Prüfung vom 2026-12-14 (frische Instanz, nur Seitenbilder und Text, Auftrag `pruefauftrag-fachlich.md`). Es gab eine Runde. Eingearbeitet sind: der gekürzte Infotext ohne Doppelung zum Überblick, die gestrichene Restschuld-Lücke in Aufgabe 2 a), mehr Schreibraum in Aufgabe 3 und 4, die Erklärung von $T_1'$ im Überblick, die Lösungen zu Aufgabe 1 a) und Aufgabe 6, die abgesetzte Formel in der Lösung zu Aufgabe 2 b) und das Gleichheitszeichen in der Restschuldzeile des Musterbeispiels. Hier stehen nur die Befunde, die noch offen sind.

## Runde 1: fachlich und didaktisch, offene Befunde

**Gesamturteil:** Das Blatt ist fachlich korrekt, alle Zahlen wurden mit Python nachgerechnet.

| # | Stelle | Art | Befund | Stand |
|---|---|---|---|---|
| 1 | Aufgabe 3 und 4, Aufgabentext | Quelle | Tausender mit Punkt („60.000 €“), sonst auf dem Blatt „60 000 €“. | Offen. Konvention des Generators für alle Finanzmathematik-Exporte. |
| 2 | Lösung Aufgabe 3 und 4 | Quelle / Layout | Ergebnisse ohne Einheit, Tausendergruppen uneinheitlich („38 676,62“, aber „3090,77“). | Offen. Einheit fehlt allgemein (siehe „Offene Fragen“ in `docs/arbeitsblatt.md`). Tausendertrennung erst ab fünf Stellen ist entschieden (siehe „Umsetzung“). |
| 3 | Musterbeispiel, Variante Tilgungspause | Quelle / Satz | Die Annuitätenformel steht als kleiner Bruch im Fließtext und ist im Druck schwer lesbar. Zahlen im Aufgabentext stehen im Formelsatz, in den anderen Aufgaben als Text. | Offen, Beispiel nicht geändert (wirkt auch im Skript). |
| 4 | Aufgabe 6 (★) | didaktisch | Die Annuitätenformel muss nach $K_0$ umgestellt werden, das zeigt das Blatt nicht. | Verworfen: Das ist Stoff aus Check 2, und für die Sternchenaufgabe ist es als zusätzliche Schwierigkeit gewollt. |
