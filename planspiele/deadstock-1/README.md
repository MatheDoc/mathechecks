# Deadstock

Planspiel nach dem Kapitelmuster (`docs/plattform/spiele-kapitelmuster.md`), Plan in `docs/plattform/deadstock-kapitelplan.md`. Der Rahmen kommt aus `../kapitel-baustein/` („Ein Planspiel aus Kapiteln“). Das alte Spiel ist seit 2026-12-26 gelöscht.

| Stufe | Kapitel | Stand |
|---|---|---|
| Flohmarkt | Acht von acht (`acht/`) | gebaut am 2026-12-26, vom Autor ohne Einzelsichtung freigegeben |
| | Nasse Kartons (`kartons/`) | wie „Acht von acht“ |
| Online-Shop | Verschollen im Zoll (`zoll/`) | wie „Acht von acht“ |
| | Zurück an Absender (`absender/`) | wie „Acht von acht“ |
| Prüfzentrum | Der Scanner piept (`scanner/`) | gebaut am 2026-12-25, gesichtet und überarbeitet am 2026-12-26 |
| | Die krumme Naht (`naht/`) | wie „Acht von acht“ |

- `plan.js`: Stufen, Kapitel, Checks und Texte. Kommt ein Kapitel dazu: Ordner mit dem `key` anlegen, `folgt` streichen und in `../index.html` Merkmal und Kapitelliste nachziehen.
- `index.html`: Startseite. Streetwear-Look: oben der Verkauf auf dem Parkdeck vor einer Betonwand mit Graffiti, darunter der Shop im Handy, zuletzt das Prüfzentrum, dazwischen Klebeband. Keine Marktstände oder Lichterketten, das ist die Bude.

## Gemeinsamer Ordner `../deadstock-gemeinsam/`

| Datei | Inhalt |
|---|---|
| `ware.js` | `Ware`: die drei Sneaker jeder Stufe, Schreibweisen für Paare, Prozent und Dezimalzahlen. Ohne Browser nutzbar. |
| `blatt.js` | `Blatt`: Baum- und Tafelblatt. `loese` und `lies` sind ohne Browser nutzbar. |
| `pruefe_blatt.js` | Prüfung des Blatts (Deno) |
| `bilder.js` | `DeadBilder`: Sneaker (`FORM` halb oder hoch, `MODELLE` mit Farben, Muster, Sohle, Zutaten; jede Größe wird einmal gezeichnet und dann kopiert), Schuhkartons, Pakete, Sprühschrift, Scanner, Kulissen, Kartenbilder aller sechs Kapitel, Personen (`LEUTE`) |
| `bilder-flohmarkt.js`, `bilder-shop.js` | ergänzen `DeadBilder` um Sneaker, Personen, Kulisse und Auswahlkarte ihrer Stufe; die Startseite lädt beide |
| `deadstock.css` | Farben des Prüfzentrums und der Startseite, Aussehen des Blatts |
| `bilder-pruefzentrum.js` | Labortisch, Kasse, Ersatzkartons und der Trainer `liga` für „Die krumme Naht“ |
| `lager.js`, `venn.js`, `lager.css` | Lagerliste mit Filter und Venn-Blatt für „Nasse Kartons“, geprüft mit `pruefe_lager.js` (Deno) |
| `flohmarkt.css`, `shop.css` | Farben der beiden anderen Stufen |

### Baum- und Tafelblatt

Man trägt Zahlen, Prozente oder kurze Terme ein (`0,08`, `8 %`, `1-0,85`). Das Blatt meldet nur Widersprüche zwischen Einträgen, nie, ob ein Ansatz zur Frage passt. Zwei Fassungen:

- **Ergänzend (Prüfzentrum):** Gestrichelt erscheint, was sich ergibt: Gegenwahrscheinlichkeiten, Produkte und Randsummen, in der Tafel nur Summen und Differenzen. Das Blatt teilt nie. Ein Klick auf einen ergänzten Wert setzt ihn ins zuletzt benutzte Feld.
- **Streng (Online-Shop):** Es steht nur da, was man einträgt, auch Pfadenden und Summen sind Eingabefelder. Bei einem Term steht außerhalb des Felds sein Wert. Der Pfeil am Feld setzt den Wert ins zuletzt benutzte andere Feld, sonst in den Taschenrechner. Ein Widerspruch wird erst gemeldet, wenn alle beteiligten Felder ausgefüllt sind; auf drei Stellen gerundete Werte gelten.

Einbinden: `Blatt.karte(formen, merkmale)` in `rechts`, dazu `rechner: Blatt.rechner`, `aktionen: Blatt.aktionen` und `neu: () => ({ blatt: '<form>' })`. `formen` ist ein Objekt aus Kennung und Form in der Reihenfolge der Reiter, Vorbild ist der Scanner:

| Angabe | Bedeutung |
|---|---|
| `name`, `hinweis` | Aufschrift des Reiters, Zeile unter dem Blatt |
| `aeste` | Baum mit ein bis drei Stufen: `[{ n: 'Z', aeste: [{ n: 'B' }, …] }, { n: '…' }]`. Ein Ast ohne `aeste` endet dort. Mit `n: ''` steht nur ein Punkt. |
| `summen` | auf Wunsch: Aufschriften, deren Pfadenden darunter addiert werden |
| `streng`, `lang` | strenge Fassung; erste Stufe mit Wörtern statt Buchstaben beschriftet (nur bei zwei Stufen) |
| `spalten`, `zeilen` | statt `aeste`: Vier-Felder-Tafel, immer ergänzend |

- Helfer: `Blatt.paar('F')` ergibt $F$ und $\overline{F}$, `Blatt.zwei(erste, zweite)` einen vollständigen Baum mit zwei Stufen.
- **Merkmal umschalten:** `merkmale` ist ein Objekt wie `{ K: 'Naht', U: 'Übergröße' }`, eine Form darf dann eine Funktion des Merkmals sein (`m => ({ … })`). Jedes Merkmal behält seine eigenen Einträge. Bei nur einem Merkmal fehlen die Knöpfe. Soll das Blatt im zweiten Teil leer beginnen, dort andere Kennungen verwenden.
- Mehrere leere Bäume derselben Art sind einfach mehrere Formen.
- Platz bei 1366 × 768: Ein Baum mit acht Enden, Summenzeile und Taschenrechner ist rund 690 px hoch.

### Neues Kapitel einer Stufe

Nach `deadstock.css` die Farben der Stufe laden, nach `bilder.js` die Zeichnungen der Stufe. Auswahl, Karte und Kulisse stehen fest:

| Stufe | `auswahl` | dazu laden | `bild` | `kulisse` |
|---|---|---|---|---|
| Flohmarkt | `Ware.FLOHMARKT` | `flohmarkt.css`, `bilder-flohmarkt.js` | `DeadBilder.decke` | `DeadBilder.deck` |
| Online-Shop | `Ware.ONLINESHOP` | `shop.css`, `bilder-shop.js` | `DeadBilder.angebot` | `DeadBilder.versand` |
| Prüfzentrum | `Ware.PRUEFZENTRUM` | bei Bedarf `bilder-pruefzentrum.js` | `DeadBilder.vitrine` | `DeadBilder.zentrum` |

Jede Kulisse zeichnet zwei Bilder: in der Auswahl den Betrieb der Stufe, während der Fragen (`Kapitel.S` gesetzt) ein ruhiges.

Neue Personen und Bilder für die Läufe kommen in die Datei der Stufe (`Object.assign(LEUTE, { … })`), `DeadBilder.stift` enthält das Zeichenwerkzeug. Antworten durch Antippen: `../kapitel-baustein/README.md`.
