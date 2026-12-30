# Außenposten

Planspiel nach dem Kapitelmuster (`docs/plattform/spiele-kapitelmuster.md`), Plan in `docs/plattform/aussenposten-kapitelplan.md`. Der Name steht fest (Autor, 2026-12-25), die Kennung `aussenposten-1` (Ordner und Format `planspiel:aussenposten-1`) bleibt. Der Rahmen kommt aus `../kapitel-baustein/` („Ein Planspiel aus Kapiteln“). Das alte Spiel (`planspiele/aussenposten/`) ist seit 2026-12-25 ersetzt und gelöscht, es steht noch in Git.

| Stufe | Kapitel | Stand |
|---|---|---|
| Mondwerft | Zwei Funksprüche (`funksprueche/`) | gebaut am 2026-12-25, Sichtung offen |
| | Jede Tonne zählt (`tonne/`) | gebaut am 2026-12-25, Sichtung offen |
| Asteroidengürtel | Strandgut (`strandgut/`) | gebaut am 2026-12-25, Sichtung offen |
| | Alles muss raus (`abflug/`) | gebaut am 2026-12-25, Sichtung offen |

- `plan.js`: Stufen, Kapitel, Checks und Texte. Kommt ein Kapitel dazu: Ordner mit dem `key` anlegen, `folgt` streichen und in `../index.html` Merkmal und Kapitelliste nachziehen.
- `index.html`: Startseite. Oben der Mond mit der Werft, ab der zweiten Stufe der Asteroidengürtel. Die Kartenbilder stehen in `bilder.js`.

## Gemeinsamer Ordner `../aussenposten-gemeinsam/`

| Datei | Inhalt |
|---|---|
| `matrizen.js` | `Matrizen`: rechnen (`mal`, `mv`, `det3`, `inverse`, `loese`, `bruch` …), Operationen und eigene Matrizen des Rechners. Ohne Browser nutzbar. |
| `posten.js` | `Posten`: Rohstoffe, Bauteile, Module (`MODULE4`: die vier Sorten beim Abbau), die drei Stationen der Mondwerft und die drei Asteroiden, Ziehen der Baupläne (`welt`), Schreibweisen (`module`, `teil`, `t`, `cr`, `zeile`). Braucht `matrizen.js`. Ohne Browser nutzbar. |
| `werkzeug.js` | `PostenWerkzeug({ matrizen, ausfall, ops, eigene, brueche })`: Verflechtungsdiagramm (zwei oder drei Kästen je Spalte, `null` als „?“), Karte „Baupläne“ und allgemein `plankarte`, Matrizenrechner |
| `bilder.js` | `PostenBilder`: Module, Bauteile, Stationen, Frachter, Kulissen, Kartenbilder, Personen (`LEUTE`), Farben |
| `aussenposten.css` | Farben der Mondwerft, Aussehen von Diagramm, Matrizen und Rechner |
| `guertel.css` | Farben des Asteroidengürtels, nach `aussenposten.css` laden |

- **Auswahl:** Die Stationen stehen in `Posten.STATIONEN`, die Asteroiden Gaspra, Ida und Vesta in `Posten.ASTEROIDEN`, ihre Zahlenbereiche im Kapitel (`ZAHLEN` in `logik.js`).
- **Farben:** `aussenposten.css` setzt die der Mondwerft. Die Kapitel des Gürtels laden zusätzlich `guertel.css` (Violett und Rost).
- **Kulissen:** `mond` und `guertel` für die Startseite, `werft` und `bergung` für die Kapitel der beiden Stufen, jeweils ein Bild für die Auswahl und ein ruhiges für die Fragen (`Kapitel.S`). Unbewegtes liegt in `speicher`.

### Den Matrizenrechner erweitern

Gebaut sind Produkt, Plus, Minus, Inverse und Gleichungssystem sowie eigene Zeilen und Spalten. Hat ein Kapitel mehrere Rechenarten, erscheint zwischen den Plätzen ein Umschalter. Der Rechner kennt keine Operation beim Namen, er liest alles aus zwei Tabellen in `matrizen.js`. Je Kapitel wird mit `ops` und `eigene` ausgewählt, was es gibt.

| Neu | Wo |
|---|---|
| weitere eigene Matrix | Eintrag in `EIGENE` mit `zeilen` und `spalten`; Felder, Lesen und Rechnen richten sich nach dem Format |
| weitere Rechenart | Eintrag in `OPS`. Ist das Ergebnis keine Matrix, liefert `rechne` statt `M` ein anderes Merkmal, das `male()` eigens ausgibt (Vorbild: `L`, Lösung des Gleichungssystems) |

Mit `brueche: true` erscheinen Kommazahlen in Matrizen als Bruch. Ist die Zeile zu eng, schrumpfen die Plätze auf ihre Namen.

Ein Eintrag `null` in einer gegebenen Matrix ist eine Lücke: Sie erscheint als „?“, und der Rechner rechnet nicht mit dieser Matrix.

## Prüfen

Aus dem Hauptordner: `python planspiele/kapitel-baustein/pruefe_bild.py --spiel planspiele/aussenposten-1`, die Kapitel wie in deren `README.md`.
