# Velotec: Gründerjahre

Planspiel nach dem Kapitelmuster (`docs/plattform/spiele-kapitelmuster.md`), Spiel 1 des Kapitelplans (`docs/plattform/velotec-kapitelplan.md`). Der Name ist vorläufig, die Kennung `velotec-1` (Ordner und Format `planspiel:velotec-1`) bleibt, auch wenn er sich ändert. Der Rahmen kommt aus `../kapitel-baustein/` („Ein Planspiel aus Kapiteln“).

| Stufe | Kapitel | Stand |
|---|---|---|
| Werkstatt | Lehrjahr (`lehrjahr/`) | gebaut |
| | Preiskampf (`preiskampf/`) | gebaut |
| Betrieb | Das Patent (`patent/`) | gebaut |
| | Eigenbau (`eigenbau/`) | gebaut |

- `plan.js`: Stufen, Kapitel, Checks und Texte. Kommt ein Kapitel dazu: Ordner mit dem `key` anlegen, `folgt` streichen (falls angekündigt), in `index.html` das Kartenbild prüfen und in `../index.html` Merkmal und Kapitelliste nachziehen.
- `index.html`: Startseite des Spiels mit Farben, Kulisse und Kartenbildern.
- **Auswahl:** Werkstatt `MODELLE`, Betrieb `BETRIEB`, beide in `../velotec-gemeinsam/kosten.js`. Die Zahlenbereiche der Stufe Betrieb stehen in den Kapiteln, weil das Patent je Quartal und der Eigenbau je Woche rechnet.
- **Grafik** (`../velotec-gemeinsam/bilder.js`, `VeloBilder`), Stil „Abendlicht“, vom Autor am 2026-12-23 aus drei Richtungen gewählt (`docs/prototypen/grafik-stilprobe/`): dunkel, braun, warmes Lampenlicht von links oben, plastische Schatten. Das Werkstattmäßige gehört zu den Gründerjahren; Spiel 2 darf spektakulärer aussehen, damit man sieht, wie groß die Firma geworden ist.
  - `anhaenger(c, x, y, s, modell, w)`: sechs Modelle, dazu `rohbau` (Lehrjahr) und `alu` (Eigenbau); `karte` stellt sie unter die Lampe, `markiert` setzt sie auf einen grünen oder roten Boden (Gewinn und Verlust im Lauf).
  - `werkstatt` (Startseite und Auswahl aller Kapitel; in der Stufe Betrieb mit `neubau`: links ein Anbau, hinter dessen Glasfront die drei Neuheiten stehen), `strecke` (während der Partie: nur die Straße, damit nichts ablenkt) und `betrieb` (Startseite hinter Stufe 2) sind die Kulissen. Das Gespann fährt immer von ganz links ins Bild. Unbewegtes liegt in `speicher`; ein Bild darf ohne Grafikkarte höchstens 50 ms brauchen, gemessen sind bis 15 ms.
  - `LEUTE`: alle Personen des Spiels, Angaben im README des Bausteins.
- Prüfen, aus dem Hauptordner: `python planspiele/kapitel-baustein/pruefe_bild.py --spiel planspiele/velotec-1`, die Kapitel wie in deren `README.md`.
