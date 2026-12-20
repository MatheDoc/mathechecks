# Prototyp „Velotec führen“

Zweites Planspiel, Gebiet Analysis (ökonomische Funktionen, ertragsgesetzliche Kostenfunktionen), ohne Anbindung an die Plattform. Idee, Kapitel und didaktischer Sinn stehen in `docs/plattform/spiele.md` (Abschnitt „Prototyp: Velotec führen“); diese Datei beschreibt nur den Aufbau.

Diese README ist eine Landkarte, keine Nacherzählung des Codes. Bei Umbauten mitpflegen: Phasen, Stellschrauben, Sprungmarken.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Das ganze Spiel: CSS, HTML-Gerüst, JavaScript. Erreichbar über die Startseite `/planspiele/` (`planspiele/README.md`), mit „← Planspiele“ im Startbild. Per Doppelklick lauffähig (Links ins Training und zurück dann ohne Ziel, `PLATTFORM` ist leer), lädt MathJax vom CDN. Gespeichert wird nichts. |

## Aufbau von `index.html`

**1. Spiellogik (ohne DOM, am Anfang des Skripts).**

- `SAETZE`: vier Sätze `{ a, b, c, d, p1, p2, cap, m, n, n2 }` mit einfachen Koeffizienten; die Lösungen sind bewusst krumm. `modell(satz, rnd)` leitet daraus ab: Betriebsminimum, Betriebsoptimum (über `loese`), `p3` zwischen den Preisuntergrenzen, `p4` unter dem Betriebsminimum, den Festpreis `z` (nächste ganze Zahl über oder unter dem Betriebsoptimum), Mieterhöhung und Kampagnenkosten, die Preise des Lehrjahrs (`pA`, `pB`, `pC`) und die Größen für Aluminium: `Ga(x, a)`, Schichtmengen `s1`, `s2` mit `zuschlag` und Schwelle `aSchicht`, Liefermenge `x0` mit `aLimit`, die Wochenkurse `pfad1`, `pfad2` (`pfad()`), für die Modernisierung `P`, `amax`, `aStern`, `rate`, `bonus`. `rnd` entscheidet, ob Vertrag und Kampagne sich lohnen, und mischt die Wochenkurse.
- `STUFEN`: Werkstatt, Patentinhaberin, Konzern (`key`, `name`, `thema`, `kapitel` aus `KAPITEL` über deren Feld `stufe`); `stufeOf(kapitel)`. Gliederung wie an der Bude, siehe `spiele.md`, „Zuschnitt der Planspiele“.
- `KAPITEL`: die Kapitelschnittstelle aus `spiele.md`, in derselben Form wie in der Bude: `nr` (je Stufe ab 1), `title`, `kurz` (Text der Karte), `stufe`, `checks` mit Spielzug-Checks (`zug`) und Voraussetzungen (`vor`) als `check_id`s. `CHECKS` hält die Kurztexte, `checkName(id)` den Namen („Ökonomische Funktionen 4“), `trainingUrl(id)` den Link ins Training (`PLATTFORM`).
- `quartale(key, M)`: die Quartale eines Kapitels mit Lage, Typ (`menge`, `vertrag`, `preis`, `kampagne`, `limit`, `stufe`) und Kalkulationsfeldern samt Sollwert (`tol` je Feld, wo abgelesen wird). Im Lehrjahr tragen die Quartale `graph` (`ek`, `grenz`, `stueck`) und `ohneRechner`.
- `werte(M, q, eingabe)`: Gewinn der Eingabe, beste Entscheidung und ihr Gewinn. `bestPoly`, `bestMonopol` lösen $G'(x)=0$ geschlossen. Typ `limit`: zwölf Wochen, je Woche die Option unter (`fLo`) oder über dem Limit (`fHi`), Bestwert ist die Summe der besseren Option. Typ `stufe`: Bonus bei erreichter Preisuntergrenze minus Kosten der Erhöhung von $a$.
- `funktionen(M, q)`: was der Controlling-Rechner in einem Quartal auswertet (`param: true`: zusätzlich mit $a$; im Lehrjahr leer). `loese(a, b, c, d)`: reelle Lösungen einer Gleichung bis Grad 3.
- `kalkOk`, `gemeistert`: Toleranz der Kalkulation (`TOL`), Kriterium der Kapitelbilanz.

**Stufen im Aussehen.** `render()` ruft `zeigeStufe(key)` mit der Stufe des laufenden Quartals (auf der Startseite die erste): setzt die Klasse `st-<key>` am `body` (im CSS nur die Flächenfarben `--bg`, `--panel`, `--panel-hi`, `--border`) und wählt den Eintrag in `ORTE` (Himmelsverlauf, Schattenfarbe, Linienfarbe, Lichtfarben der Fenster). Den Hintergrund zeichnet `maleKulisse(t)` auf das bildschirmfüllende Canvas `#kulisse`, im selben Aufbau wie in der Bude, aber mit eigenem gemeinsamem Element (keine Lichterkette, die gehört zur Bude; der obere Rand bleibt frei): Himmel, Sterne, ein Gespann aus Fahrrad und Anhänger, das unten durchs Bild fährt (`gespann`), und je Stufe eine Silhouette aus `KULISSEN` (Werkstatt: Werkhalle mit Sheddach und Schornstein, Laden mit offenem Tor; Patentinhaberin: Blaupause mit Getriebe und Anhänger; Konzern: Bürotürme mit Firmenrad). `kulisseLauf` animiert, bei `prefers-reduced-motion` steht das Bild. Die Datenfarben (`--erloes`, `--kosten`, `--gain`, `--loss`, `--akzent` und `F` in den Zeichnungen) sind für alle Stufen gleich.

**2. Oberfläche.** `S` hält den Stand (`M`, `liste` der Quartale, `nr`, `konto`, `phase`, `ein` für die Eingaben, `w` für die Auswertung des laufenden Quartals, `log`).

| `S.phase` | Bildschirm | Weiter durch |
|---|---|---|
| (kein `S`) | Auswahl: je Stufe die Kopfzeile „Stufe N · Name“ mit Thema und die Kapitelkarten | Klick auf ein Kapitel |
| `plan` | Lage, Unterlagen, Diagramm (fest, ohne Marke an der Eingabe; je nach Quartal Erlös und Kosten, Ablesediagramm des Lehrjahrs oder Kurvenschar, `maleKurven`), Entscheidung, Controlling-Rechner, Kalkulation. Im Lehrjahr ohne Rechner und mit großem Diagramm. `anfrage()` bucht einen Funktionswert (Gebühr sofort vom Konto, Liste in `S.ein.fw`), `werkzeug()` aktualisiert den kostenlosen Gleichungslöser bei jeder Eingabe, ohne die Seite neu aufzubauen. | „Quartal starten“ (`pruefe`, `los`) |
| `lauf` | Das Quartal läuft Einheit für Einheit: Erlös und Kosten mit gefüllter Fläche (`maleEK`), Gewinnspur. `laufLimit`: Wochenkurse gegen das Limit, Gewinn je Woche. `laufStufe`: die Kurve von $k_{v,a}$ wandert zum gewählten $a$ | „Zum Quartalsbericht“ (`buche`) |
| `bericht` | Ergebnis, beste Entscheidung, Graph von $G$ (`maleG`; bei `limit` `maleLimit`, bei `stufe` `maleStufe`), Rechenweg (`erklaere`), Link ins Training des Spielzug-Checks (`lernLink`, neuer Tab) | nächstes Quartal oder Kapitelbilanz |
| `bilanz` | Tabelle des Kapitels, „gemeistert“; sonst Link ins Training | nächstes Kapitel oder Endstand |
| `finale` | Endstand, Anteil am Bestmöglichen | zur Auswahl |

## Stellschrauben

- `START_KONTO`, `PRAEMIE`, `GEBUEHR` (Preis eines Funktionswerts, `anfrage()`), `SAUBER` (Prämie für ein Limit-Quartal ohne Fehlwoche), `TOL` (Konstanten am Anfang).
- Zahlen: `SAETZE`. Ein neuer Satz braucht einen ertragsgesetzlichen Verlauf ($b^2<3ac$), Marktpreise über dem Betriebsoptimum, gewinnmaximale Mengen unter `cap` und keine runden Lösungen; danach die Prüfung unten laufen lassen.
- Abstand des Festpreises vom Betriebsoptimum, Höhe von Miete und Kampagne: in `modell`.
- Aluminium: Wochenkurse (`off` in `pfad`), `zuschlag`, `rate`, `bonus`, Abstand `P` vom Betriebsminimum in `modell`. Ein Satz braucht dafür $a^*=\sqrt{4a_3(c-P)}$ unter `amax`.
- Dauer des Laufs: `dauer` in `lauf()`, `laufLimit()`, `laufStufe()`.

## Prüfen

Sprungmarken (spielen die Quartale davor automatisch): `#plan=n`, `#lauf=n`, `#bericht=n`, `#bilanz=n` mit n von 1 bis 14, `#finale`. Schalter davor: `?fast` (Lauf ohne Animation), `?satz=0` bis `3` (fester Zahlensatz), `?gut` (die übersprungenen Quartale bestmöglich statt mäßig), `?demo` (füllt bei `#plan` Eingabe und Rechner), kombinierbar mit `&`. Beispiel: `index.html?fast&satz=0&gut#bericht=14`.

Die Logik exportiert sich über `module.exports`. Geprüft wurde, dass `werte(...).bestG` in allen Sätzen und Quartalen mit dem Durchprobieren aller Mengen bzw. Preise übereinstimmt (Schrittweite 0,001 ME bzw. 0,01 GE/ME, Limit 0,05, Parameter 0,01). Ohne Node geht das über eine Hilfsseite in Edge: `msedge --headless --dump-dom`. Auf demselben Weg lässt sich das Spiel mit echten Klicks durchspielen: Kopie der Datei ohne MathJax, davor `var module={exports:{}}`, dahinter ein Skript, das Felder füllt (`input`-Ereignis), `[data-act=…]` klickt und den Text jedes Bildschirms in ein `<pre>` schreibt.

## Bekannte Lücken

Stehen in `spiele.md` unter „Offen an Velotec“.
