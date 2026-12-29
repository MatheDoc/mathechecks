# Der Riesensatz (Mondspiele, Stufe „Das Stadion“)

Gebaut am 2026-12-29, vom Autor noch nicht gesichtet. Checks: Quadratische Funktionen 01, 05, 06, 07, 08, 09. Aufbau und Prüfung stehen in `../README.md`.

## Ablauf

1. Auswahl: Stiefel Frosch, Känguru, Floh (Probesprung rund 25, 50, 100 m).
2. Fragen zum Probesprung p(x) = −k·x² + b·x.
3. **Entscheidung 1**: In welcher Entfernung liegt die Mitte der Matte? Absprung von einer Rampe, Landung in anderer Höhe.
4. Nova gewinnt und darf die Spiele eröffnen: neue Flugbahn, dieselbe Rampe.
5. **Entscheidung 2**: Wo hängt die Fackel am Seil? Parabel und Gerade schneiden sich zweimal, gesucht ist eine der beiden Stellen.

Wechselnde Fälle: Landung im `krater` (Höhe unter 0) oder auf dem `plateau` (höher als die Rampe). Fackel im `fallen` (nach dem Salto) oder im `steigen` (davor).

x ist immer die Entfernung vom Absprung, Höhe 0 der Mondboden am Stadion.

## Fragen

| Nr. | Art | Inhalt |
|---|---|---|
| 1 | klein | Höhe an einer Stelle |
| 2 | groß | Drei Messreihen zuordnen: quadratisch, linear, keins von beidem |
| 3 | klein | Weite des Probesprungs (Nullstelle durch Ausklammern) |
| 4 | groß | Zwei Stellen in gleicher Höhe (pq-Formel) |
| 5 | groß | Größte Höhe (Scheitelpunkt) |
| 6 | groß | Gleichung des Seils aus zwei Punkten |
| 7 | klein | Höhe am Seil |
| 8 | klein | Abstand von Bahn und Seil im höchsten Punkt |

## Wertung

Matte: sehr gut bis 1 % Abweichung, brauchbar bis 6 %. Fackel: sehr gut bis 1 %, brauchbar bis 5 %. Ein am eigenen Graphen abgelesener Wert reicht damit für „brauchbar“. Rudis Rat bringt 0 Punkte: Erst lässt er Rampe und Landehöhe weg, dann nimmt er die andere Lösung.
