# Velotec: Global Player

Planspiel nach dem Kapitelmuster (`docs/plattform/spiele-kapitelmuster.md`), Spiel 2 des Kapitelplans (`docs/plattform/velotec-kapitelplan.md`). Name vom Autor gewählt (2026-12-23), die Kennung `velotec-2` bleibt. Seit dem ersten Kapitel (2026-12-25) steht das Spiel auf `/planspiele/`.

| Stufe | Kapitel | Stand |
|---|---|---|
| Fabrik | Der Hype (`ansturm/`) | gebaut, Sichtung offen |
| | Die letzte Auflage (`auflage/`) | gebaut, Sichtung offen |
| Konzern | Die Preisfrage (`preisfrage/`) | gebaut, Sichtung offen |
| | Sonderedition (`sonderedition/`) | gebaut, Sichtung offen |
| | Rohstoffpoker | angekündigt |

- `plan.js`: Stufen, Kapitel, Checks und Texte. Angekündigte Kapitel tragen `folgt: true`. Kommt eines dazu: `folgt` streichen, Kartenbild in `index.html` prüfen, in `../index.html` Merkmal und Kapitelliste nachziehen.
- `zyklus.js` (`Fabrik`, ohne Oberfläche): die drei Anhänger der Stufe Fabrik (`MODELLE`: Falter, Pinguin, Sonnenkönig, vom Autor am 2026-12-25 freigegeben; auch für „Die letzte Auflage“) und `Zyklus`, die Absatzfunktion mit Ableitungen, Formeln und Termen für den Rechner.
- `zeitbild.js` (`Zeitbild`): Diagramm über der Zeit, auch mit negativen Werten, Ablesen, Rechnerkarte mit t und Gleichungslöser in einer Zeile. Das Kapitel gibt dazu `variable: 't'` an.
- `markt.js` (`Konzern`, ohne Oberfläche): die drei Helme der Stufe Konzern (`MODELLE`), Preisfunktionen mit Stammfunktion (`Preis`), Marktgleichgewicht (`Markt`) und ihre Ziehung (`zieh`). Mengen in Tausend Stück, Preise in € je Stück.
- `marktbild.js` (`Marktbild`): Marktdiagramm mit Ablesen und Legende; die Rechnerkarte kommt aus `../velotec-gemeinsam/werkzeug.js`.
- `velotec-2.css`: Farben des Spiels und leuchtende Bilder auf angekündigten Karten. Auch in den Kapiteln laden, nach `../velotec-gemeinsam/velotec.css`.
- `bilder.js` (`VeloBilder2`, braucht `../velotec-gemeinsam/bilder.js`), Stil „Blaue Stunde“: Zeichenweise und Goldton aus Spiel 1, dazu Glas, Stahl und Großstadtlicht.
  - `zentrale`: Startseite mit Turm, Fertigungshalle, Autotransporter und Drohnen. Die Werkstatt aus Spiel 1 steht als Denkmal unter einer Glashaube.
  - `fabrik(c, W, H, t, { modell })`: Kulisse der Stufe Fabrik: geschlossene Halle mit Hochregalen und Rolltoren, ohne Ausblick, damit sie sich vom Konzern abhebt. Ohne `modell` (Auswahl) läuft unten die Fertigungslinie mit Robotern, mit `modell` (Fragen) steht der gewählte Anhänger still auf der Hebebühne.
  - `konzern(c, W, H, t, { modell })`: Kulisse der Stufe Konzern; `modell` ist der Helm auf dem Sockel, auf der Auswahl bleibt er weg.
  - `helm(c, x, y, s, art)`: `stadt`, `kinder`, `renn`, `gold` (Sonderedition).
  - `karte(c, W, H, art)`: Bühne mit Leuchtring für einen Helm, einen Anhänger oder `premiere`, `kupplung`, `kunststoff`.
  - **Während der Fragen tritt die Kulisse zurück** (Autor, 2026-12-23): Vorn steht das Gewählte still, bewegt wird nur Kleines im Hintergrund.
- Ein Bild braucht ohne Grafikkarte im Median höchstens 7 ms (gemessen bei 1366 × 768 und 1920 × 1080).
- Personen, alle in `VeloBilder.LEUTE`: aus Spiel 1 der Meister (jetzt Werkleiter) und die Vertriebsleiterin, neu Trendforscherin, Controller, Logistikchefin, Großkundin, Zulieferer und Ministerin. Die neuen Anhänger zeichnet `anhaenger` in `../velotec-gemeinsam/bilder.js`.

Kulissen ansehen: `docs/prototypen/velotec-2-kulissen/index.html`, bis auch die Stufe Konzern ein Kapitel hat; danach löschen.
