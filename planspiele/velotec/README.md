# Prototyp „Velotec führen“

Zweites Planspiel, Gebiet Analysis (ökonomische Funktionen, ertragsgesetzliche Kostenfunktionen, Produktlebenszyklus, Marktgleichgewicht Vertiefung), ohne Anbindung an die Plattform. Idee, Kapitel und didaktischer Sinn stehen in `docs/plattform/spiele.md` (Abschnitt „Prototyp: Velotec führen“); diese Datei beschreibt nur den Aufbau.

Diese README ist eine Landkarte, keine Nacherzählung des Codes. Bei Umbauten mitpflegen: Phasen, Stellschrauben, Sprungmarken.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Das ganze Spiel: CSS, HTML-Gerüst, JavaScript. Erreichbar über die Startseite `/planspiele/` (`planspiele/README.md`), mit „← Planspiele“ im Startbild. Per Doppelklick lauffähig (Links ins Training und zurück dann ohne Ziel, `PLATTFORM` ist leer), lädt MathJax vom CDN und `../kasse.js` (Kassenanzeige, Stand je Kapitel, Schlösser; `planspiele/README.md`, „Kasse und Aufstieg“). Gespeichert wird nur das Ergebnis je abgeschlossenem Kapitel. |
| `pruefe_logik.js` | Prüft die Spiellogik ohne Browser (Deno): beste Entscheidung gegen Durchprobieren, siehe „Prüfen“. |

## Aufbau von `index.html`

**1. Spiellogik (ohne DOM, am Anfang des Skripts).**

- Zahlen in drei Teilen, die nichts voneinander wissen und je Start getrennt gezogen werden (siehe „Zahlen je Start“): `KOSTEN`, `ZYKLEN`, `MAERKTE` mit je acht Einträgen; `TEILE` fasst sie unter den Schlüsseln `k`, `lz`, `hm` zusammen, `satzAus(k, l, h)` baut aus drei Nummern einen Satz. `KOSTEN`: `{ a, b, c, d, p1, p2, cap, m, n, n2 }` mit einfachen Koeffizienten; die Lösungen sind bewusst krumm. `modell(satz, rnd)` leitet daraus ab: Betriebsminimum, Betriebsoptimum (über `loese`), `p3` zwischen den Preisuntergrenzen, `p4` unter dem Betriebsminimum, den Festpreis `z` (nächste ganze Zahl über oder unter dem Betriebsoptimum), Mieterhöhung und Kampagnenkosten, die Preise des Lehrjahrs (`pA`, `pB`, `pC`) und die Größen für Aluminium: `Ga(x, a)`, Schichtmengen `s1`, `s2` mit `zuschlag` und Schwelle `aSchicht`, Liefermenge `x0` mit `aLimit`, die Wochenkurse `pfad1`, `pfad2` (`pfad()`), für die Modernisierung `P`, `amax`, `aStern`, `rate`, `bonus`. `rnd` entscheidet, ob Vertrag und Kampagne sich lohnen, und mischt die Wochenkurse.
  - Der fertige Satz trägt außerdem `lz` aus `ZYKLEN` (Lebenszyklus $a(t)=(At^2-Bt^3)e^{-ct}$ mit `c0` für die grobe erste Prognose und `m1`, den Monaten der ersten Bestellung) und `hm` aus `MAERKTE` (Helmmarkt: `E` Stadthelme, `Q` Kinderhelme mit `deckel`, `S` Rennradhelme, `R` drei Regionen; Bedeutung der Koeffizienten in den Kommentaren der Listen). `modell` baut daraus `M.lz`, `M.lz0` (`zyklus(A, B, c)`: Funktionen $a$, $a'$, $a''$, kumulierter Absatz `kum`, Hoch- und Wendestellen, Marktaustritt `T`), die Absatzmengen `M.lzS1`, `M.lzS2`, die Märkte `M.hE`, `M.hQ`, `M.hS`, `M.hR` (`markt(N, A)`: Gleichgewicht, Höchstpreis, Sättigungsmenge, Renten), `M.hw(w)` (Stadthelmmarkt für einen Kunststoffpreis $w$), `M.wStern`, `M.pfad3` und `M.editionGut`. Die Zufallszahlen dafür werden nach den alten gezogen, damit die früheren Kapitel unverändert bleiben.
  - Hilfen: `fLin`, `fQuad`, `fExp`, `baue` (Funktion mit Term aus Koeffizienten), `integral` (Simpson), `stellen` (alle Nullstellen in einem Intervall, Vorzeichenwechsel und Bisektion), `rechne` (Nebenrechnung: Grundrechenarten mit Klammern, ohne `eval`).
- `STUFEN`: Werkstatt, Patentinhaberin, Konzern, Helmmarkt (`key`, `name`, `thema`, `kapitel` aus `KAPITEL` über deren Feld `stufe`); `stufeOf(kapitel)`. Gliederung wie an der Bude, siehe `spiele.md`, „Zuschnitt der Planspiele“.
- `KAPITEL`: die Kapitelschnittstelle aus `spiele.md`, in derselben Form wie in der Bude: `nr` (je Stufe ab 1), `title`, `kurz` (Text der Karte), `stufe`, `checks` mit Spielzug-Checks (`zug`) und Voraussetzungen (`vor`) als `check_id`s, dazu `zahlen` (`k`, `lz` oder `hm`): der Teil der Zahlen, mit dem das Kapitel rechnet. `CHECKS` hält die Kurztexte, `checkName(id)` den Namen („Ökonomische Funktionen 4“), `trainingUrl(id)` den Link ins Training (`PLATTFORM`).
- `quartale(key, M)`: die Quartale eines Kapitels mit Lage, Typ (`menge`, `vertrag`, `preis`, `kampagne`, `limit`, `stufe`, `wert`, `wahl`) und Kalkulationsfeldern samt Sollwert (`tol` je Feld, wo abgelesen wird). Im Lehrjahr tragen die Quartale `graph` (`ek`, `grenz`, `stueck`) und `ohneRechner`.
  - Die Kapitel `zyklus`, `marktpreis`, `renten`, `kunststoff` nutzen die allgemeinen Typen. `wert`: eine Zahl `v` im Raster `eingabe` (`lo`, `hi`, `schritt`), Ergebnis `g(v)`, beste Stelle `stern` (wird in `bestWert` auf das Raster gelegt, beide Nachbarn werden verglichen); mit `opt` (Kosten) gibt es davor die Wahl an/ab. `wahl`: `optionen` mit festem Ergebnis. `limit` trägt hier `par: 'w'` und `parWort`.
  - Weitere Felder dieser Quartale: `welt` (`lz` oder `hm`, steuert Diagramm, Lauf und Erklärung), `art` (`spitze`, `kapaz`, `auflage`, `katalog`, `luecke`, `region`, `pauschale`, `edition`, `kunststoff`, `ziel`), `check` (Spielzug-Check des Quartals für den Trainingslink, weil ein Kapitel hier mehrere Checks hat), `sag(v)` (Entscheidung als Text), `mies` (mäßige Eingabe für die Sprungmarken), und für den Rechner `fns` (Funktionswerte), `gl` (zusätzliche Funktionen nur für „Gleichung mit Funktionen“), `int` (Integral), `neben`, `xMax`, `varName`.
- `werte(M, q, eingabe)`: Gewinn der Eingabe, beste Entscheidung und ihr Gewinn. `bestPoly`, `bestMonopol` lösen $G'(x)=0$ geschlossen. Typ `limit`: zwölf Wochen, je Woche die Option unter (`fLo`) oder über dem Limit (`fHi`), Bestwert ist die Summe der besseren Option. Typ `stufe`: Bonus bei erreichter Preisuntergrenze minus Kosten der Erhöhung von $a$. Typen `wert` und `wahl`: über `bestWert` bzw. die Optionen.
- `funktionen(M, q)`: was der Controlling-Rechner in einem Quartal auswertet (`param: true`: zusätzlich mit $a$ bzw. $w$; im Lehrjahr leer; in den Quartalen mit `welt` die Liste `q.fns`). `loese(a, b, c, d)`: reelle Lösungen einer Gleichung bis Grad 3.
- `kalkOk`, `gemeistert`: Toleranz der Kalkulation (`TOL`), Kriterium der Kapitelbilanz.

**Stufen im Aussehen.** `render()` ruft `zeigeStufe(key)` mit der Stufe des laufenden Quartals (auf der Startseite die erste): setzt die Klasse `st-<key>` am `body` (im CSS nur die Flächenfarben `--bg`, `--panel`, `--panel-hi`, `--border`) und wählt den Eintrag in `ORTE` (Himmelsverlauf, Schattenfarbe, Linienfarbe, Lichtfarben der Fenster). Den Hintergrund zeichnet `maleKulisse(t)` auf das bildschirmfüllende Canvas `#kulisse`, im selben Aufbau wie in der Bude, aber mit eigenem gemeinsamem Element (keine Lichterkette, die gehört zur Bude; der obere Rand bleibt frei): Himmel, Sterne, ein Gespann aus Fahrrad und Anhänger, das unten durchs Bild fährt (`gespann`), und je Stufe eine Silhouette aus `KULISSEN` (Werkstatt: Werkhalle mit Sheddach und Schornstein, Laden mit offenem Tor; Patentinhaberin: Blaupause mit Getriebe und Anhänger; Konzern: Bürotürme mit Firmenrad; Helmmarkt: Messehalle mit Marktständen und einer Waage). `kulisseLauf` animiert, bei `prefers-reduced-motion` steht das Bild. Die Datenfarben (`--erloes`, `--kosten`, `--gain`, `--loss`, `--akzent` und `F` in den Zeichnungen) sind für alle Stufen gleich.

**2. Oberfläche.** `S` hält den Stand (`M`, `liste` der Quartale, `nr`, `konto`, `phase`, `ein` für die Eingaben, `w` für die Auswertung des laufenden Quartals, `log`).

| `S.phase` | Bildschirm | Weiter durch |
|---|---|---|
| (kein `S`) | Auswahl: Zahl der gemeisterten Kapitel, je Stufe die Kopfzeile „Stufe N · Name“ mit Thema und die Kapitelkarten (gesperrt, solange das Kapitel davor nicht gemeistert ist) | Klick auf ein Kapitel |
| `plan` | Lage, Unterlagen, Diagramm (fest, ohne Marke an der Eingabe; je nach Quartal Erlös und Kosten, Ablesediagramm des Lehrjahrs oder Kurvenschar, `maleKurven`), Entscheidung, Controlling-Rechner, Kalkulation. Im Lehrjahr ohne Rechner und mit großem Diagramm. `anfrage()` bucht einen Funktionswert (Gebühr sofort vom Konto, Liste in `S.ein.fw`), `werkzeug()` aktualisiert den kostenlosen Gleichungslöser bei jeder Eingabe, ohne die Seite neu aufzubauen. In den Quartalen mit `welt` liefern `ansicht(Q_, M)` Unterlagen und Legende und `zeichnePlan(Q_, M)` das Diagramm (drei Canvas bei den Regionen); der Rechner hat dort je nach Quartal zusätzlich „Gleichung mit Funktionen“ (numerisch, kostenlos, Lösungen von 0 bis `xMax`), „Integral“ (`integralAnfrage()`, Gebühr wie ein Funktionswert) und „Nebenrechnung“ (kostenlos) und zeigt vier Nachkommastellen (`genau`). | „Quartal starten“ (`pruefe`, `los`) |
| `lauf` | Das Quartal läuft Einheit für Einheit: Erlös und Kosten mit gefüllter Fläche (`maleEK`), Gewinnspur. `laufLimit`: Wochenkurse gegen das Limit, Gewinn je Woche. `laufStufe`: die Kurve von $k_{v,a}$ wandert zum gewählten $a$. `laufZyklus`: der Absatz läuft Monat für Monat, die Fläche darunter wächst. `laufMarkt`: der Markt handelt bis zur Gleichgewichtsmenge, Konsumenten- und Produzentenrente füllen sich | „Zum Quartalsbericht“ (`buche`) |
| `bericht` | Ergebnis, beste Entscheidung, Graph von $G$ (`maleG`; bei `limit` `maleLimit`, bei `stufe` `maleStufe`, bei `wert` `maleWert`, bei `wahl` `maleWahl`), Rechenweg (`erklaere`, für Quartale mit `welt` `erklaereNeu`), Link ins Training des Spielzug-Checks (`lernLink`, neuer Tab) | nächstes Quartal oder Kapitelbilanz |
| `bilanz` | Tabelle des Kapitels, „gemeistert“; sonst Link ins Training. Beim Wechsel hierher hält `meldeKapitel()` das Kapitel fest (`Kasse.melde`, nicht bei Sprungmarken) | nächstes Kapitel oder Endstand |
| `finale` | Endstand, Anteil am Bestmöglichen | zur Auswahl |

## Stellschrauben

- `START_KONTO`, `PRAEMIE`, `GEBUEHR` (Preis eines Funktionswerts, `anfrage()`), `SAUBER` (Prämie für ein Limit-Quartal ohne Fehlwoche), `TOL` (Konstanten am Anfang).
- Zahlen: `KOSTEN`, `ZYKLEN`, `MAERKTE` (siehe „Zahlen je Start“). Ein neuer Eintrag in `KOSTEN` braucht einen ertragsgesetzlichen Verlauf ($b^2<3ac$), Marktpreise über dem Betriebsoptimum, gewinnmaximale Mengen unter `cap` und keine runden Lösungen; danach die Prüfung unten laufen lassen.
- Abstand des Festpreises vom Betriebsoptimum, Höhe von Miete und Kampagne: in `modell`.
- Aluminium: Wochenkurse (`off` in `pfad`), `zuschlag`, `rate`, `bonus`, Abstand `P` vom Betriebsminimum in `modell`. Ein Satz braucht dafür $a^*=\sqrt{4a_3(c-P)}$ unter `amax`.
- Lebenszyklus (`lz`): Marktaustritt $T=A/B$ ganzzahlig; der höchste Absatz darf nicht knapp an einem Zehntel liegen (Kapazität in Schritten von 0,1). Sonderschicht, Kapazitätskosten, Rahmenvertrag, Kulanz und Fehlmengenkosten stehen im Zweig `zyklus` von `quartale`.
- Helmmarkt (`hm`): Gleichgewichtspreise nicht knapp an einer Rasterkante (Stadthelme Zehner, Kinderhelme Zehntel), `deckel` zwischen Mindestangebotspreis und Gleichgewichtspreis der Kinderhelme, bei `R` die dritte Region mit der größten Konsumentenrente und die Fallen erhalten (eine andere Region mit höherem Höchstpreis, eine mit größerem Umsatz). Stückkosten, Katalogkosten, Aufbaukosten, Kosten der Sonderedition, Zielmenge und Preis des Sammeleinkaufs stehen in den Zweigen `marktpreis`, `renten`, `kunststoff` und in `modell`. `pruefe_logik.js` warnt vor Rundungskanten.
- Dauer des Laufs: `dauer` in `lauf()`, `laufLimit()`, `laufStufe()`, `laufZyklus()`, `laufMarkt()`.

## Zahlen je Start

Jeder Start bringt andere Zahlen (Grundsatz in `spiele.md`). `start()` zieht je Teil einen von acht Einträgen, unabhängig voneinander: 8 · 8 · 8 = 512 Fassungen des ganzen Spiels, je Kapitel acht.

| Teil | Liste | Kapitel (`zahlen`) | Was sich ändert |
|---|---|---|---|
| Kosten (`k`) | `KOSTEN` | Lehrjahr, Polypol, Preiskampf, Das Patent, Aluminium | Kostenfunktion, Marktpreise, Kapazität, Preis-Absatz-Funktion und alles, was `modell` daraus ableitet |
| Lebenszyklus (`lz`) | `ZYKLEN` | Der Lebenszyklus | Lebenszyklusfunktion (Marktaustritt nach 16 bis 30 Monaten), grobe Prognose, Bestellzeitraum |
| Helmmarkt (`hm`) | `MAERKTE` | Der Marktpreis, Renten und Sonderedition, Kunststoff | die drei Helmmärkte, der Preisdeckel, die drei Regionen |

Die Teile sind unabhängig: `modell` und `quartale` greifen in einem Kapitel nur auf seinen Teil zu, und die Zahl der Zufallszüge (Vertrag, Kampagne, Wochenkurse, Reihenfolge der Regionen, Sonderedition) hängt nicht von den Zahlen ab. `pruefe_logik.js` weist das für alle 512 Kombinationen nach. Wer einen Teil mit einem anderen verknüpft (etwa einen Betrag im Helmmarkt aus der Kostenfunktion ableitet), muss die Teile wieder gemeinsam ziehen.

Eintrag 0 ist jeweils die Ausgangslage aus den Skripten und aus `spiele.md`; die Einträge 4 bis 7 kamen am 2026-12-20 dazu. Gesucht wurden sie per Skript nach den Bedingungen unter „Stellschrauben“, dazu: beide Ausgänge der ausgewürfelten Entscheidungen (Vertrag, Kampagne, Sonderedition) eindeutig, Kennzahlen und Schwellen nicht doppelt mit einem vorhandenen Eintrag (kurzfristige Preisuntergrenze, $a^*$ der Modernisierung, Schwellen in Aluminium). Nicht vermeidbar: Der Katalogpreis der Stadthelme liegt im Zehnerraster, 120 und 130 GE/ME kommen je zweimal vor, 110 ebenfalls.

## Prüfen

Sprungmarken (spielen die Quartale davor automatisch): `#plan=n`, `#lauf=n`, `#bericht=n`, `#bilanz=n` mit n von 1 bis 26, `#finale`. Schalter davor: `?fast` (Lauf ohne Animation), `?satz=` (feste Zahlen: `?satz=5` nimmt in allen drei Teilen Eintrag 5, `?satz=5.0.7` Kosten 5, Lebenszyklus 0, Helmmarkt 7; Nummern 0 bis 7, ohne den Schalter wird auch bei Sprungmarken gezogen), `?gut` (die übersprungenen Quartale bestmöglich statt mäßig), `?demo` (füllt bei `#plan` Eingabe und Rechner), kombinierbar mit `&`; `?frei` öffnet alle Kapitel und bleibt gemerkt (`?frei=0` nimmt es zurück). Beispiel: `index.html?fast&satz=0&gut#bericht=26`.

Die Logik exportiert sich über `module.exports`. `pruefe_logik.js` lädt sie aus `index.html` und prüft für jeden Eintrag jedes Teils und alle Quartale seiner Kapitel, dass `werte(...).bestG` mit dem Durchprobieren aller zulässigen Eingaben übereinstimmt (Schrittweite 0,001 ME bzw. 0,01 GE/ME, Limit 0,05, Parameter 0,01, Typ `wert` im Raster der Eingabe), jeweils für beide Ausgänge der ausgewürfelten Entscheidungen. Danach vergleicht es in allen 512 Kombinationen jedes Kapitel (Lage, Sollwerte, Kurse, bester Gewinn) mit dem Stand, den sein Teil allein ergibt; damit gilt die erste Prüfung für jede Kombination. Laufzeit rund 40 Sekunden.

```
deno run --allow-read planspiele/velotec/pruefe_logik.js        # mit -v: Kennzahlen je Quartal
```

Node ist nicht installiert, Deno liegt unter `~/.deno/bin`. Die Oberfläche lässt sich über Edge ohne Fenster prüfen: Kopie der Datei (samt `kasse.js` eine Ebene darüber) ohne MathJax und mit `window.onerror`, das Fehler in ein `<pre>` schreibt, dann je Sprungmarke `msedge --headless --virtual-time-budget=4000 --dump-dom "…?fast&satz=0&demo#plan=19"` und den Text des Bildschirms lesen. Für viele Sprungmarken auf einmal: die Kopie über `python -m http.server` ausliefern und von einer Prüfseite aus nacheinander in einen `iframe` laden (über `file://` darf die Prüfseite nicht hineinsehen); jede Adresse braucht dabei einen eigenen Parameter, weil ein Wechsel nur der Sprungmarke die Seite nicht neu lädt. Auf demselben Weg lässt sich das Spiel mit echten Klicks durchspielen: dahinter ein Skript, das Felder füllt (`input`-Ereignis) und `[data-act=…]` klickt.

## Bekannte Lücken

Stehen in `spiele.md` unter „Offen an Velotec“.
