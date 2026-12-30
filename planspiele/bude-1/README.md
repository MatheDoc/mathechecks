# Die Bude

Planspiel nach dem Kapitelmuster (`docs/plattform/spiele-kapitelmuster.md`), Plan in `docs/plattform/bude-kapitelplan.md`. Die Kennung `bude-1` (Ordner und Format `planspiel:bude-1`) ändert sich nie. Der Rahmen kommt aus `../kapitel-baustein/` („Ein Planspiel aus Kapiteln“). Das alte Spiel ist seit 2026-12-26 gelöscht.

| Stufe | Kapitel | Stand |
|---|---|---|
| Schulfest | Krauses Erbe (`erbe/`) | gebaut am 2026-12-25, Sichtung offen |
| | Das Plakat (`plakat/`) | gebaut am 2026-12-26, Sichtung offen |
| Oktoberfest | Die Abendshow (`abendshow`) | am 2026-12-25 aus dem Prototyp umgezogen, Sichtung im Spiel offen |
| | Auf Sendung (`sendung/`) | gebaut am 2026-12-26, Sichtung offen |
| Las Vegas | Das gezinkte Rad (`gezinkt/`) | gebaut am 2026-12-26, Sichtung offen |
| | Das Kleingedruckte (`kleingedruckt/`) | gebaut am 2026-12-26, Sichtung offen |

- `plan.js`: Stufen, Kapitel, Checks und Texte. Kommt ein Kapitel dazu: Ordner mit dem `key` anlegen, `folgt` streichen und in `../index.html` Merkmal und Kapitelliste nachziehen.
- `index.html`: Startseite. Oben das Schulfest mit der Bude, darunter Oktoberfest und Las Vegas. Die Kartenbilder aller sechs Kapitel sind schon gezeichnet.

## Gemeinsamer Ordner `../bude-gemeinsam/`

| Datei | Inhalt |
|---|---|
| `glueck.js` | `Glueck`: die drei Räder der Stufe Schulfest (`RAEDER`), Kennzahlen einer Verteilung, Verteilung eines Spiels, Verlustrisiko, Auslosen, Schreibweisen. Ohne Browser nutzbar. |
| `binomial.js` | `Binomial`: Binomialverteilung (`verteilung(n, p)`), Prozentschreibweise, die drei Hauptpreise der Stufe Oktoberfest (`PREISE`). Ohne Browser nutzbar. |
| `testen.js` | `Testen`: die drei Räder der Stufe Las Vegas (`RAEDER`), Regel „ab / bis k Treffern stilllegen“ für beide Seiten (`still`, `weiter`, `grenzeEhrlich`, `grenzeGezinkt`), Schreibweisen. Ohne Browser nutzbar. |
| `werkzeug.js` | `BudeWerkzeug`: Verteilungstabelle (`tabelle()`), Gleichungslöser (`gleichungen()`), Binomial-Rechner (`binomial(ausfall)`), Säulendiagramm (`saeulen`, `bereich`); `rechner` an `Kapitel.starte` bedient alle drei |
| `bilder.js` | `BudeBilder`: Räder, Personen in den Kulissen (`mensch`), Kartenbilder, Schlange, Kassenlauf, Plakat (`plakat`), Auszahlungslauf (`auszahlungslauf`), Personen (`LEUTE`), Farben; für das Oktoberfest Preise (`preisbild`), Bühnenrad (`buehnenrad`, `winkel`, `stelle`), Personen (`FESTLEUTE`) |
| `kulissen.js` | `BudeKulissen`, nach `bilder.js` laden: alle Hintergründe, `schulfest`, `oktoberfest` und `vegas` für die Startseite, `schulhof`, `festwiese` und `kasino` für die Kapitel |
| `vegas.js` | `BudeVegas`: Las Vegas im Kapitel mit Rädern (`rad`, `radkarte`), Personen (`LEUTE`), dem Werkzeug „Zwei Histogramme übereinander“ (`zweiHistogramme`) und dem Lauf vieler Probeläufe (`radwand`, `punkte`, `grenzlinie`, `achse`) |
| `bude.css` | Farben der Stufe Schulfest, Aussehen von Verteilungstabelle und Gleichungslöser |
| `oktoberfest.css` | Farben der Stufe Oktoberfest und Aussehen des Binomial-Rechners, nach `bude.css` laden |
| `vegas.css` | dasselbe für die Stufe Las Vegas |

- **Auswahl:** Name, Einsatz und Schrittweite der Räder stehen in `Glueck.RAEDER`, ihre Zahlenbereiche im Kapitel (`ZAHLEN` in `logik.js`). „Das Plakat“ nutzt dieselben Räder. Ebenso die Hauptpreise in `Binomial.PREISE` für „Die Abendshow“ und „Auf Sendung“ und die Räder in `Testen.RAEDER` für beide Kapitel in Las Vegas.
- **Räder:** `rad(c, x, y, R, { key, N, k, h }, dreh, { a, t, licht })` zeichnet ein Rad mit `k` Trostpreisfeldern und `h` Hauptgewinnfeldern. Ohne `h` ist es ein Hauptgewinnfeld wie in „Krauses Erbe“, mit `h: 0, k: 0` ein Rad ohne Preise.
- **Verteilungstabelle:** vier Spalten, Felder nehmen auch Terme (`2-15`, `3/12`). Ist die Summe nicht 1, erscheint nur die Summe. E(X) und σ(X) sind Knöpfe; sie landen nie in der Tabelle selbst. Dasselbe gilt für den Binomial-Rechner; ist nach Prozent gefragt, trägt der Klick Prozent ein.
- **Gleichungslöser:** zwei Zeilen „Zahl · x + Zahl · y = Zahl“, Felder nehmen auch Terme. $x$ und $y$ sind Knöpfe wie bei der Verteilungstabelle.
- **Zwei Histogramme:** `zweiHistogramme(c, { B, H, ehrlich, gezinkt, k, re, maus })`, `gezinkt` ist `null`, solange die Trefferchance unbekannt ist, `k` ist `null`, solange es keine Grenze gibt, `re` heißt rechtsseitig. Es zeigt keine Wahrscheinlichkeiten; unter dem Zeiger wandert die Grenze mit.
- **Farben und Kulissen:** Das Oktoberfest hat `oktoberfest.css`, Las Vegas `vegas.css`. Die Kapitelkulissen zeichnen zwei Bilder: in der Auswahl den Betrieb der Stufe, während der Fragen (`Kapitel.S` gesetzt) ein ruhiges Fernbild.

## Prüfen

Aus dem Hauptordner: `python planspiele/kapitel-baustein/pruefe_bild.py --spiel planspiele/bude-1`, die Kapitel wie in deren `README.md`.
