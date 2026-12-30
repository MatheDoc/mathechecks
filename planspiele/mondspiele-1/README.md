# Mondspiele

Planspiel zu quadratischen Funktionen nach dem Kapitelmuster (`docs/plattform/spiele-kapitelmuster.md`). Welt, Figuren und Kapitel im Überblick: `docs/plattform/mondspiele-kapitelplan.md`. Der Rahmen kommt aus `../kapitel-baustein/`.

Stand 2026-12-29: Alle vier Kapitel sind gebaut, vom Autor noch nicht gesichtet: `riesensatz/` und `korb/` (Stufe „Das Stadion“), `canyon/` und `doppel/` (Stufe „Der Mars“).

Rudi, der Kommentator, rät vor beiden Entscheidungen zu einem falschen Wert. Er nennt einen richtigen ersten Schritt und sagt selbst, was er weglässt.

## Gemeinsame Dateien

| Datei | Inhalt |
|---|---|
| `../mondspiele-gemeinsam/team.js` | Personen und Auswahl (Sprungstiefel, Buggys). Ohne Browser nutzbar. |
| `../mondspiele-gemeinsam/bilder.js` | `Mond`: Avatare, Nova, Stiefel, Buggys, Korb, Roboter, Kulissen und Landschaften von Mond und Mars (je Stufe ein Bild für Auswahl und Fragen), Startseite, Kartenbilder |
| `../mondspiele-gemeinsam/ui.js` | `MondUI`: Formeln in den Karten, Diagramm mit eigener Parabel, Zeichenfläche der Läufe (alle Kapitel außer dem Riesensatz) |
| `../mondspiele-gemeinsam/mondspiele.css` | Farben |
| `../funktionen-gemeinsam/` | Unterbau, geteilt mit „Unter Null“. Quadratisch: `Buehne.starte({ quadratisch: true })` schaltet im Umformer pq-Formel, Wurzel und Ausklammern frei, `diagramm` mit `eigen: 'quad'` die eigene Parabel. |

## Prüfen

- Logik: `node planspiele/funktionen-gemeinsam/pruefe_logik.js zahlen.json mondspiele-1/<kapitel>`, danach `python planspiele/mondspiele-1/gegenrechnen.py zahlen.json`
- Oberfläche: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/mondspiele-1/<kapitel>`
- Startseite: `python planspiele/kapitel-baustein/pruefe_bild.py --spiel planspiele/mondspiele-1`
