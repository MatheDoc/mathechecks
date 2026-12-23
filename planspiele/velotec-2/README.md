# Velotec: Global Player

Planspiel nach dem Kapitelmuster (`docs/plattform/spiele-kapitelmuster.md`), Spiel 2 des Kapitelplans (`docs/plattform/velotec-kapitelplan.md`). Name vom Autor gewählt (2026-12-23), die Kennung `velotec-2` bleibt. Stand 2026-12-23: Startseite und Grafik gebaut, noch kein Kapitel. Deshalb steht das Spiel nicht auf `/planspiele/`; mit dem ersten Kapitel dort aufnehmen (`../README.md`).

- `plan.js`: Stufen, Kapitel, Checks und Texte. Alle Kapitel sind mit `folgt: true` angekündigt.
- `velotec-2.css`: Farben des Spiels und leuchtende Bilder auf angekündigten Karten. Auch in den Kapiteln laden, nach `../velotec-gemeinsam/velotec.css`.
- `bilder.js` (`VeloBilder2`, braucht `../velotec-gemeinsam/bilder.js`), Stil „Blaue Stunde“: Zeichenweise und Goldton aus Spiel 1, dazu Glas, Stahl und Großstadtlicht.
  - `zentrale`: Startseite mit Turm, Fertigungshalle, Autotransporter und Drohnen. Die Werkstatt aus Spiel 1 steht als Denkmal unter einer Glashaube.
  - `fabrik(c, W, H, t, { modell })`: Kulisse der Stufe Fabrik: geschlossene Halle mit Hochregalen und Rolltoren, ohne Ausblick, damit sie sich vom Konzern abhebt. Ohne `modell` (Auswahl) läuft unten die Fertigungslinie mit Robotern, mit `modell` (Fragen) steht der gewählte Anhänger still auf der Hebebühne.
  - `konzern(c, W, H, t, { modell })`: Kulisse der Stufe Konzern; `modell` ist der Helm auf dem Sockel, auf der Auswahl bleibt er weg.
  - `helm(c, x, y, s, art)`: `stadt`, `kinder`, `renn`, `gold` (Sonderedition).
  - `karte(c, W, H, art)`: Bühne mit Leuchtring für einen Helm, einen Anhänger oder `premiere`, `kupplung`, `kunststoff`.
  - **Während der Fragen tritt die Kulisse zurück** (Autor, 2026-12-23): Vorn steht das Gewählte still, bewegt wird nur Kleines im Hintergrund.
- Ein Bild braucht ohne Grafikkarte im Median höchstens 7 ms (gemessen bei 1366 × 768 und 1920 × 1080).
- Personen: Die Leute aus Spiel 1 stehen in `VeloBilder.LEUTE`. Wer in Spiel 2 spricht, entscheidet sich mit den Kapiteln.

Kulissen ansehen: `docs/prototypen/velotec-2-kulissen/index.html`, bis die ersten Kapitel stehen; danach löschen.
