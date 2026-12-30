# Unter Null

Planspiel zu linearen Funktionen nach dem Kapitelmuster (`docs/plattform/spiele-kapitelmuster.md`). Entwurf mit allen Kapiteln: `docs/plattform/unter-null-kapitelplan.md`. Der Rahmen kommt aus `../kapitel-baustein/`.

Stand 2026-12-28: Alle vier Kapitel sind gebaut. `funkstille/`, `luft/` und `rendezvous/` hat der Autor gesichtet, `auftauchen/` noch nicht.

Je Kapitel vier Fragen vor jeder Entscheidung. Mats vom Kran rät vor beiden Entscheidungen zu einem falschen Wert. Sein Ansatz ist aber eine Hilfe: Er nennt einen richtigen ersten Schritt und sagt selbst, was er weglässt. Der Rat soll nicht zusätzlich verunsichern (Autor, 2026-12-28).

## Gemeinsame Dateien

| Datei | Inhalt |
|---|---|
| `../unter-null-gemeinsam/crew.js` | Personen, Auswahl beider Stufen (U-Boote, Kapseln). Ohne Browser nutzbar. |
| `../unter-null-gemeinsam/bilder.js` | `Meer`: Avatare, U-Boote, Kapseln, Schiff, Hubschrauber, Tiere, Kulissen (Leitstand, Tiefsee, Aufstieg; während der Fragen stattdessen Riff, Schwarze Raucher, Freiwasser), Startseite, Kartenbilder |
| `../unter-null-gemeinsam/unter-null.css` | Farben |
| `../funktionen-gemeinsam/fn.js` | `Fn`: Terme und Zahlen schreiben, Fragen, Wertung, Tabellen. Ohne Browser nutzbar. |
| `../funktionen-gemeinsam/graph.js` | `Graph.male`: Koordinatensystem für Diagramm und Lauf |
| `../funktionen-gemeinsam/umformer.js` | `Umformer`: lineare Gleichung selbst aufstellen, Schritte wie `+14` oder `:(-18)` auf beiden Seiten ausführen |
| `../funktionen-gemeinsam/buehne.js` | `Buehne`: Karten links, rechte Spalte, Entscheidungen, Start eines Kapitels |

## Prüfen

- Logik: `node planspiele/funktionen-gemeinsam/pruefe_logik.js zahlen.json`, danach `python planspiele/unter-null-1/funkstille/gegenrechnen.py zahlen.json` und für die anderen drei `python planspiele/unter-null-1/gegenrechnen.py zahlen.json`
- Oberfläche: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/unter-null-1/<kapitel>`
- Startseite: `python planspiele/kapitel-baustein/pruefe_bild.py --spiel planspiele/unter-null-1`
