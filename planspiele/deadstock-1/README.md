# Deadstock

Planspiel nach dem Kapitelmuster (`docs/plattform/spiele-kapitelmuster.md`), Plan in `docs/plattform/deadstock-kapitelplan.md`. Der Rahmen kommt aus `../kapitel-baustein/` („Ein Planspiel aus Kapiteln“). Das alte Spiel `../deadstock/` bleibt online, bis dieses es ersetzt.

| Stufe | Kapitel | Stand |
|---|---|---|
| Flohmarkt | Acht von acht (`acht`), Nasse Kartons (`kartons`) | angekündigt |
| Online-Shop | Verschollen im Zoll (`zoll`), Zurück an Absender (`absender`) | angekündigt |
| Prüfzentrum | Der Scanner piept (`scanner/`) | gebaut am 2026-12-25, gesichtet und überarbeitet am 2026-12-26 |
| | Die krumme Naht (`naht`) | angekündigt |

- `plan.js`: Stufen, Kapitel, Checks und Texte. Kommt ein Kapitel dazu: Ordner mit dem `key` anlegen, `folgt` streichen und in `../index.html` Merkmal und Kapitelliste nachziehen.
- `index.html`: Startseite. Streetwear-Look: oben der Verkauf vor einer Betonwand mit Graffiti, darunter der Shop im Handy, zuletzt das Prüfzentrum, dazwischen Klebeband. Keine Marktstände oder Lichterketten, das ist die Bude.

## Gemeinsamer Ordner `../deadstock-gemeinsam/`

| Datei | Inhalt |
|---|---|
| `ware.js` | `Ware`: die drei Sneaker des Prüfzentrums, Schreibweisen für Paare, Prozent und Dezimalzahlen. Ohne Browser nutzbar. |
| `blatt.js` | `Blatt`: Baum- und Tafelblatt. `loese` und `lies` sind ohne Browser nutzbar. |
| `pruefe_blatt.js` | Prüfung des Blatts (Deno) |
| `bilder.js` | `DeadBilder`: Sneaker (`FORM` halb oder hoch, `MODELLE` mit Farben, Muster, Sohle, Zutaten; jede Größe wird einmal gezeichnet und dann kopiert), Schuhkartons, Pakete, Sprühschrift, Scanner, Kulissen, Kartenbilder aller sechs Kapitel, Personen (`LEUTE`) |
| `deadstock.css` | Farben des Prüfzentrums, Aussehen des Blatts. Flohmarkt und Online-Shop brauchen eigene Farben, nach dieser Datei geladen. |

### Baum- und Tafelblatt

Drei Formen zum Umschalten: Baum mit $F$ und $A$, Vier-Felder-Tafel ($F$ in Spalten, $A$ in Zeilen), Baum mit drei Quellen und einem Ereignis $E$, das man selbst festlegt.

- Man trägt Zahlen, Prozente oder kurze Terme ein (`0,08`, `8 %`, `1-0,85`). Gestrichelt erscheint, was sich daraus ergibt: Gegenwahrscheinlichkeiten, Produkte und Randsummen, in der Tafel nur Summen und Differenzen.
- Das Blatt teilt nie. Eine bedingte Wahrscheinlichkeit gegen die Baumrichtung bildet man selbst im Taschenrechner; ein Klick auf einen Wert setzt ihn dort ein.
- Es meldet nur Widersprüche, nie, ob ein Ansatz zur Frage passt.
- Einbinden: `Blatt.karte([...arten])` in `rechts`, dazu `rechner: Blatt.rechner`, `aktionen: Blatt.aktionen` und `neu: () => ({ blatt: 'baum' })`. Die Beschriftungen $F$, $A$ und die Namen der Quellen stehen noch fest in `blatt.js`. Für das nächste Kapitel müssen sie zur Angabe werden, für den Online-Shop außerdem eine Fassung, die nichts ergänzt.
