# Velotec: Gründerjahre

Planspiel nach dem Kapitelmuster (`docs/plattform/spiele-kapitelmuster.md`), Spiel 1 des Kapitelplans (`docs/plattform/velotec-kapitelplan.md`). Der Name ist vorläufig, die Kennung `velotec-1` (Ordner und Format `planspiel:velotec-1`) bleibt, auch wenn er sich ändert. Der Rahmen kommt aus `../kapitel-baustein/` („Ein Planspiel aus Kapiteln“).

| Stufe | Kapitel | Stand |
|---|---|---|
| Werkstatt | Lehrjahr | folgt |
| | Preiskampf (`preiskampf/`) | gebaut |
| Betrieb | Das Patent (`patent/`) | gebaut |
| | Aluminium | folgt |

- `plan.js`: Stufen, Kapitel, Checks und Texte. Kommt ein Kapitel dazu: Ordner mit dem `key` anlegen, `folgt` streichen, in `index.html` das Kartenbild anpassen und in `../index.html` Merkmal und Kapitelliste nachziehen.
- `index.html`: Startseite des Spiels mit Farben, Kulisse und Kartenbildern.
- Prüfen, aus dem Hauptordner: `python planspiele/kapitel-baustein/pruefe_bild.py --spiel planspiele/velotec-1`, die Kapitel wie in deren `README.md`.
