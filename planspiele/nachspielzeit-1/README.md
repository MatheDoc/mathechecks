# Nachspielzeit

Planspiel zur Finanzmathematik (Fachhochschulreife) nach dem Kapitelmuster (`docs/plattform/spiele-kapitelmuster.md`), Plan in `docs/plattform/nachspielzeit-kapitelplan.md`. Der Rahmen kommt aus `../kapitel-baustein/` („Ein Planspiel aus Kapiteln“).

| Stufe | Kapitel | Stand |
|---|---|---|
| Anpfiff | Das Handgeld (`handgeld/`) | gebaut am 2026-12-26, vom Autor gesichtet und überarbeitet am selben Tag |
| | Zwei Verträge (`vertraege/`) | gebaut am 2026-12-26, vom Autor gesichtet |
| Abpfiff | Solange es läuft (`laeuft/`) | gebaut am 2026-12-26, vom Autor gesichtet, zweiter Teil am 2026-12-27 neu |
| | Rente mit 34 (`rente34/`) | gebaut am 2026-12-26, zweiter Teil am 2026-12-27 neu, vom Autor noch nicht gesichtet |
| | Das muss reichen (`reichen/`) | gebaut am 2026-12-26, vom Autor noch nicht gesichtet |
| Das zweite Leben | Die Eröffnung (`eroeffnung/`) | gebaut und vom Autor gesichtet am 2026-12-26, danach überarbeitet |
| | Kaffeeflecken (`kaffee/`) | gebaut am 2026-12-26, vom Autor noch nicht gesichtet |
| | Verlängerung (`verlaengerung/`) | gebaut am 2026-12-27, vom Autor noch nicht gesichtet |
| | Gute Jahre, schlechte Jahre (`jahre/`) | gebaut am 2026-12-27, vom Autor noch nicht gesichtet |

- `plan.js`: Stufen, Kapitel, Checks und Texte. Kommt ein Kapitel dazu: Ordner mit dem `key` anlegen, `folgt` streichen und in `../index.html` Merkmal, Kapitelliste und Lernbereiche nachziehen.
- `index.html`: Startseite. Oben die Arena bei Nacht, darunter die leere Tribüne am Morgen, zuletzt die Ladenstraße am Abend, dazwischen LED-Banden mit Laufschrift. Keine Lichterketten oder Marktstände, das ist die Bude.

## Gemeinsamer Ordner `../nachspielzeit-gemeinsam/`

| Datei | Inhalt |
|---|---|
| `klienten.js` | `Klienten`: Mika, Dario und Leni (`ANPFIFF`), Mila, Rudi und Henk (`ABPFIFF`), Café, Fitnessstudio und Hotel (`LEBEN`), Schreibweisen für Jahre, Prozent, Zinsfaktoren, Namensschild der Beraterin (`nenne`). Ohne Browser nutzbar. |
| `formelblatt.js` | `Formelblatt`: Formeln am Bildschirm umstellen und auswerten. `tu`, `frei` und `wert` sind ohne Browser nutzbar. |
| `zeitstrahl.js` | `Zeitstrahl`: Linie mit heute und Zahlungen, in allen Kapiteln gleich, siehe unten |
| `lauf.js` | `NachLauf`: Säulen Jahr für Jahr, Legende, Text und Strecken für die Läufe |
| `renten.js` | `Renten`: End- und Barwert, Laufzeiten, Konto, Terme und Wertung für „Solange es läuft“ und „Rente mit 34“. Ohne Browser nutzbar. |
| `rentenlauf.js` | `RentenLauf`: die Läufe Ansparen und Auszahlen für dieselben Kapitel, nach `lauf.js` laden |
| `tilgungsplan.js` | `Tilgungsplan`: Plan mit Lücken, siehe unten |
| `leben.css` | Farben der Stufe „Das zweite Leben“ und Aussehen des Tilgungsplans, nach `nachspielzeit.css` laden |
| `abpfiff.css` | Farben der Stufe Abpfiff, nach `nachspielzeit.css` laden |
| `pruefe_formelblatt.js` | Prüfung des Formelblatts (Deno) |
| `bilder.js` | `NachBilder`: Kulissen der drei Stufen (je ein Bild für Auswahl und Fragen), Kartenbilder aller neun Kapitel, LED-Schrift, Zielbilder, Personen (`LEUTE`) |
| `nachspielzeit.css` | Farben der Stufe Anpfiff, Aussehen von Formelblatt, Zeitstrahl. |

### Formelblatt

Antwort auf die Frage, wie man ohne Zettel spielen kann und das Umformen trotzdem dazugehört. Der Autor findet die Lösung gut (2026-12-26).

- Die Formel steht da. Man wählt, was auf beiden Seiten geschieht ($: K_0$, $: q^n$, $\cdot K_0$, $- K_0$, $\sqrt[n]{\;}$, $\log_q$). Das Blatt führt den Schritt aus und kürzt.
- Es sagt nicht, ob ein Schritt hilft. Auch unnütze Schritte gehen, nach vieren ist Schluss, dann geht es nur zurück.
- Steht eine Größe allein, merkt sich das Blatt diese Fassung für die Partie (Knopf oben rechts). Umgestellt wird also je Größe nur einmal.
- Zum Rechnen trägt man alle übrigen Werte ein, auch kurze Terme (`1+3/100`). Das Ergebnis übernimmt man mit „→ Antwort“ oder „→ Rechner“, dort an der Schreibstelle zum Weiterrechnen.
- Beim Schüler bleiben: gegebene und gesuchte Größen, der richtige Zinsfaktor, die Wahl der Schritte. Das Umformen von Hand üben Training und Test.
- Einbinden: `Formelblatt.karte()` in `rechts`, dazu `rechner: Formelblatt.rechner`, `aktionen: Formelblatt.aktionen` und `neu: () => Formelblatt.neu('zinseszins')`.
- Mehrere Formeln: `Formelblatt.neu('annuitaet', 'laufzeit')` zeigt oben einen Umschalter („mit $K_0$“, „mit $T_1$“). Welche passt, sagt das Blatt nicht. `loesbar` nennt die Größen, nach denen sich eine Formel hier umstellen lässt; die Annuitätenformel führt zu $A$ und $K_0$, nach $n$ geht es über $A = T_1 \cdot q^n$.
- Rentenendwert: `Formelblatt.neu('endwertNach', 'endwertVor')` mit den Umschaltern „nachschüssig“ und „vorschüssig“. Welche Zahlungsweise vorliegt, entscheidet man selbst. Nach $n$ braucht es vier bis fünf Schritte, deshalb hat die Formel eine eigene Grenze (`tiefe`).
- Rentenbarwert: `Formelblatt.neu('barwertNach', 'barwertVor')`. Für die Laufzeit gibt es vier eigene Schritte: „Klammer auflösen“, „$q^n$ auf eine Seite“, „$q^n$ ausklammern“ und „: ( … )“. Jeder tut nur, was auf dem Knopf steht (Autor, 2026-12-27), und ist nur wählbar, wenn er gerade geht. Der Weg entspricht Skript und Beispiel zu Check 02.
- End- und Barwert gemischt: `Formelblatt.neu('endwertNach', 'endwertVor', 'barwertNach', 'barwertVor')`, dann stehen oben zwei Schalter, Endwert/Barwert und nachschüssig/vorschüssig.
- Kapitalaufbau und Kapitalabbau: `Formelblatt.neu('aufNach', 'aufVor', 'abNach', 'abVor')`. Oben stehen zwei Schalter, Aufbau/Abbau und nachschüssig/vorschüssig (`paar`). „+ Bruch“ und „− Bruch“ meinen den Rentenendwert in der Formel. Die vier Schritte für die Laufzeit sind dieselben wie beim Rentenbarwert.
- Restschuld: `Formelblatt.neu('restschuld')`, umstellbar nach $RK_k$, $K_0$ und $A$. Die Jahre heißen hier $k$ wie im Skript (`namen`, `sagt`). Neben anderen Formeln heißt der Umschalter „mit $RK_k$“ („Verlängerung“, „Gute Jahre, schlechte Jahre“).
- Weitere Formeln kommen als Eintrag in `FORMELN` dazu, mit Werten in `pruefe_formelblatt.js`.

### Tilgungsplan

- `Tilgungsplan.karte({ titel, unter, zeilen, da, ziel, summe })`: Spalten wie im Skript (Restschuld am Jahresanfang, Zinsen, Tilgung, Zahlung, Restschuld am Jahresende), jede Zelle auf Cent gerundet.
- Er trägt nur ein, was schon herausgefunden wurde (`da`), der Rest bleibt „?“. Die gefragten Zellen (`ziel`) sind umrahmt; was man in die Antwortfelder tippt, steht gleichzeitig dort.
- Bekannte Werte antippen setzt sie in den Taschenrechner. Geht mit Maus und Finger.
- `ab` ist die Nummer der ersten Zeile. Mit `flecken: fund(j, i)` wird der Plan zu Papier: Unbekanntes liegt unter Kaffeeflecken, selbst Gerechnetes (`fund`) steht in blauer Tinte.
- Einbinden: `male: Tilgungsplan.spiegel` und `aktionen: { …, ...Tilgungsplan.aktionen }`.

### Zeitstrahl

- In allen Kapiteln gleich (Autor, 2026-12-27): Linie mit Jahreszahlen, der **Ring ist heute**, ein **Punkt ist eine Zahlung**, bei Krediten steht je Jahr ein Strich. „heute“ steht nur in „Das Handgeld“ als Wort am Ring. Sonst bekommen nur Besonderheiten ein Wort (Verkauf, Pause).
- `Zeitstrahl.linie({ n, heute, punkte, striche, hell, oben, unten })` für alles, was man nur ansieht. Ab 15 Jahren steht nicht jede Zahl da.
- `Zeitstrahl.raten({ n, vor })`: gleiche Zahlungen zu Neujahr (`vor`, Jahr 0 bis n − 1) oder zu Silvester (Jahr 1 bis n). Antippen entfiel: Wie lange eine Zahlung liegt, lässt sich abzählen, und der Lauf zeigt es.
- `Zeitstrahl.karte({ n, zahlungen: [{ j, w }] })`: Zahlung `w` in Jahr `j`, `w: null` steht als „?“ da.
- In der `karte` macht ein Tipp auf ein Jahr es zum Stichtag. Bögen zeigen dann, wie viele Jahre jede Zahlung vor oder zurück wandert. Der Zeitstrahl rechnet nichts und sagt nicht, welcher Stichtag passt.
- Beträge antippen setzt sie in den Taschenrechner.
- Einbinden: `stichtag: null` im Stand (`neu`) und `aktionen: { …, ...Zeitstrahl.aktionen }`. Nur für `karte`, davon je Bildschirm nur eine.

## Prüfen ohne Windows (Cloud)

Vorbereitung im Scratchpad: `npm pack mathjax@3` entpacken und `MATHJAX` auf den Ordner `package/es5` setzen (das CDN ist dort gesperrt), Deno mit `npm install deno`. Chromium und Playwright sind vorhanden.

- Logik: je Kapitel `pruefe_logik.js` (Deno, mit `--allow-read --allow-write`), danach `pruefe_logik.py`.
- Bildschirme: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/nachspielzeit-1/<kapitel>`, Startseite mit `--spiel planspiele/nachspielzeit-1`. Höchstens vier Kapitel zugleich.
- `../nachspielzeit-gemeinsam/pruefen/aufnahme.js`: Aufnahmen einzelner Schritte.
- `../nachspielzeit-gemeinsam/pruefen/blaettern.js`: spielt Kapitel durch und prüft das Blättern.
- `../nachspielzeit-gemeinsam/pruefen/testfassung.py`: alle Kapitel in einer Datei zum Verschicken, danach `testfassung_spielen.js`. Neue Kapitel sind automatisch dabei.
