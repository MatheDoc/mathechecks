# Prototyp „Revier“

Zweiter Arcade-MVP auf den Testfragen: rundenbasiertes Eroberungsspiel gegen die Computergegnerin Rivalin oder zu zweit an einem Gerät, Zeitdruck nur beim Angriff, über die Spielhalle erreichbar, sonst ohne Anbindung an die Plattform. Idee, Spielregeln und didaktischer Sinn stehen in `docs/plattform/spiele.md` (Abschnitt „Prototyp: Revier“); diese Datei beschreibt nur den Aufbau.

Diese README ist eine Landkarte, keine Nacherzählung des Codes. Bei Umbauten am Prototyp mitpflegen: Phasen, Stellschrauben, Abschnitte.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Das ganze Spiel: CSS, HTML-Gerüst, JavaScript. Lädt MathJax vom CDN und `../stoff.js`; das Hauptskript ist ein Modul und wartet mit `await Stoff.lade()` auf die Fragen. |

Den Stoff wählt die Spielhalle (`spielhalle/README.md`). Das Spiel bekommt ihn als `?stoff=…` und lädt die Fragen zur Laufzeit aus `test/` (Fragen mit `"kurz": false` bleiben draußen, `vorlage`/`varianten` werden durchgereicht, Format: `test/README.md`). Ohne Stoff in URL und Browser geht es zur Spielhalle. Läuft nur über einen Webserver (Jekyll), nicht per Doppelklick.

## Aufbau von `index.html`

Das Skript ist durch Kommentarblöcke in vier Abschnitte geteilt.

**1. Reine Logik (ohne DOM, am Anfang).**

- `fassung(q)`, `zieheFrage(check, benutzt, gesehen, tabu)`: wie im Spurt (Variante ziehen, selten gesehene Fragen bevorzugen, Antworten mischen); `tabu` hält die Fragen eines Sturms verschieden, auch wenn der Vorrat gerade neu gefüllt wird.
- `nachbarn(c, r)`, `hexX`: Sechseckraster mit versetzten Zeilen.
- `versucheKarte(checks)`, `baueKarte(checks)`: Karte als Band aus Zeilen, von links nach rechts mit Regionen zu je drei Feldern gefüllt (eine Region je Check, in der Reihenfolge der Stoffauswahl). Eingeschlossene Reste werden Seen; `baueKarte` nimmt aus bis zu 40 Versuchen die zusammenhängende Karte mit den wenigsten Seen. Heimfelder liegen unter und über der Mitte.
- `grenze(S, wer)`: wählbare Felder (alle freien Felder, dazu Felder der Gegenseite neben einem eigenen Feld). Zwei Zugarten: `wendeAn(S, wer, id, e, treffer)` auf ein freies Feld (Einsatz), `greifeAn(S, wer, id, ausgang, n)` auf ein gegnerisches (Ausgang `erobert`, `halt` nach `n` Mauern, `niete`, `zeit`). Beide nutzen `verliere(S, wer, id, v)`: eigene Felder nahe am Ziel, der Rest geht nach `S.schuld[wer]`. `wertung(S, wer)` liefert den Punktestand in seinen Teilen (Feldstärken, besetzte Regionen, vollständige Regionen, Abzug), `punkte` die Summe.
- `staerke(verlauf)`: Trefferwahrscheinlichkeit `p`, Einsatzgewichte `mix` und Anteil überlegter Züge `ueberlegt` der Rivalin aus den letzten Antworten des Menschen, `merkeAntwort(verlauf, treffer)` führt das Fenster. `planeZug(st)`: Einsatz und Trefferwahrscheinlichkeit für einen Zug der Rivalin (überlegt: sie weiß, ob sie die Frage kann, und setzt danach). `wuerfleAngriff(f, p, folge, m)`: Ausgang eines simulierten Sturms, Aufhören nach `sturmWert`/`sturmWeiter` (Wert bei bestem Aufhören). `besteZiel(S, wer, g, m)`: Zielwahl nach dem Wert eines Treffers, für die Gegenseite und für den Selbsttest.
- `erwartung(e, p)`, `besterEinsatz(p)`, `werteZuege(zuege)`, `kalibrierung(e, n, k)`: Auswertung der Einsätze. `antwortenVon(z)`: Antworten eines Zugs als [richtig, gestellt], im Sturm eine je Mauer.
- `simulierePartie(checks, p, politik, klug)`, `mittel(...)`, `selbsttest(...)`: ganze Partien ohne Oberfläche; `p` ist eine Zahl oder `gemischt(s)` (Anteil `s` sicherer Fragen).

**2. Zustand und Ablauf.** `G` hält die Partie (Karte, `runde`, `phase`, `feld`, `frage`, `antwort`, `zuege`, `angriff`, `log`, `zwei`, `amZug`). `merk` ist der gespeicherte Stand.

Zu zweit (`G.zwei`, Menüwahl „Zu zweit“, `zuZweit`): Gelb (`DU`, unten) und Pink (`GEG`, oben) ziehen abwechselnd durch dieselben Phasen `wahl` bis `rueck`; `G.amZug` sagt, wer, und bestimmt Grenze, Wertung des Zugs und die Akzentfarbe der Knöpfe (`body[data-zug]`). `weiter()` gibt nach Gelb an Pink, nach Pink geht es in die nächste Runde; die Phase `gegner` entfällt. Jeder Zug in `G.zuege` trägt `wer`. `name(wer)` liefert „Du“/Stufe oder „Gelb“/„Pink“.

| `G.phase` | Was passiert | Weiter durch |
|---|---|---|
| `wahl` | Feld wählen; gehört der Seite schon alles, endet die Partie (`beginneZug()`) | `waehleFeld(id)` |
| `feld` | Karte zum Check, noch umkehrbar | `holeFrage()` oder `abwaehlen()` |
| `frage` | Freies Feld: Antwort wählen, dann Einsatz. Angriff (`G.angriff`: `mauern`, gefallene `n`, `pause`, `rest`): je Mauer eine Frage, die Antwort zählt sofort, dabei läuft `G.uhr` (`tickeUhr()`, Balken `#uhr`); nach einer gefallenen Mauer steht sie (`pause`), man stürmt weiter oder hört auf. Darstellung in `angriffHtml()` | `waehleAntwort(i)`, `setzeEin(e)`; Angriff: `beantworteMauer()`, `stuermeWeiter()` → `naechsteMauer()`, `hoereAuf()`; Ende über `beendeAngriff(ausgang)` |
| `rueck` | Treffer: läuft nach 1,1 s weiter, Eroberung nach 1,6 s. Sonst wartet das Spiel: Niete und gescheiterter Angriff mit richtiger Antwort und Fehlertext | `weiter()` |
| `gegner` | Ziel der Gegenseite blinkt, dann ihr Ergebnis (nur gegen den Computer) | Zeitgeber → `nachGegner()` |
| `finale` | Endstand auf der Karte, Auswertung als Ebene | `beende()` → `zeigeFinale()` |

**3. Darstellung.** Die Karte ist ein SVG (`baueKartenbild()` einmal je Partie, `maleKarte()` setzt nur Klassen; Farben, Stärke-Punkte und Effekte stehen im CSS). Bildsprache der Karte: Die Füllfarbe zeigt den Besitz (frei in der Farbe des Lernbereichs, sonst Spielerfarbe), Punkte und Festungsring die Stärke, die helle Linie `.rand` die Regionsgrenzen (einzige helle Linie; farbig, sobald eine Seite die Region ganz hält). Helligkeit bedeutet nur „jetzt wählbar“: Während der Feldwahl (`wahl`, `feld`) tragen angreifbare Felder die Klasse `grenze` und bleiben klar, eigene ebenfalls; mit `matt` abgedunkelt werden nur die Felder der Gegenseite, die man gerade nicht erreicht (und ihr Heimfeld); einen eigenen Rand bekommen Felder nur unter dem Mauszeiger und nach der Wahl. Regionen deshalb nicht über Helligkeitsstufen unterscheiden. Das Seitenfeld wird je Phase neu geschrieben (`malePanel()`); es setzt auch `body[data-phase]`.

Schmale Bildschirme (bis 860 px, Media-Query im CSS): Karte oben mit fester Höhe, ihre Breite folgt dem Seitenverhältnis und lässt sich waagrecht schieben (`zeigeFeld(id)` holt ein Feld in die Mitte). Während der Frage schrumpft die Karte zur Übersicht (`data-phase`), die Einsatzknöpfe haften am unteren Rand.

**4. Menü und Auswertung.** Das Menü nennt die Regeln nur in vier Punkten; Einzelheiten stehen im Seitenfeld, wenn sie gebraucht werden (`malePanel()`: Einsatz beim ersten Setzen einer Partie über `ersterEinsatz()`, Angriff bei der Feldwahl). `zeigeMenu()` (gewählter Stoff als Zeile, Rivalin oder zu zweit, aktuelle Quote der Rivalin), `zeigeFinale()` (Zusammensetzung des Endstands, Erwartungswerte mit Herleitung), `abschnitt(wer)` je Seite (Kalibrierungstabelle mit Kurve, „dieselben Antworten, anderer Einsatz“, Tabelle je Check, Link ins Training; gegen den Computer nur für dich, zu zweit für beide), `zeichneKurve(el, W)`. Ganz am Ende: Start und Sprungmarken.

## Stellschrauben

| Wo | Was |
|---|---|
| `EINSATZ` | Gewinn und Verlust je Einsatz (+1/0, +2/−1, +3/−3). Daraus folgen die Schwellen 1/2 und 2/3; wer hier dreht, passt `SCHWELLE_*`, die Texte der Auswertung und das Menü an. |
| `STURMZEIT`, `MAUERZEIT`, `lesezeit()` | Eine Uhr je Sturm: Lesezeit der ersten Frage (6 s plus Textlänge/30, wie im Spurt) plus 20 s, je weiterer Mauer deren Lesezeit plus 5 s; Restzeit bleibt, beim Entscheiden steht die Uhr. Abgelaufen: Alle Mauern stehen wieder, ohne Stärkeverlust und ohne Wirkung auf die Rivalin. Zählte das wie Aufhören, wäre Weiterstürmen ohne Risiko (Zeit absitzen). |
| `BEUTE`, `ANGRIFF_VERLUST` | Stärke eines eroberten Feldes (2), Verlust bei einer falschen Antwort im Sturm (2). Weiterstürmen lohnt damit bei gleicher Sicherheit je Mauer ab 1/2 (Lager, letzte Mauer), $\sqrt{3/7} \approx 65\,\%$ (Festung, vor der zweiten) und 4/7 (Festung, letzte), Punkte für Regionen nicht gezählt. Wer hier dreht, passt den Text in `angriffeHtml()` und das Menü an. |
| `FENSTER`, `VORLAUF`, `PRIOR`, `P_MIN`, `P_MAX`, `UEBERLEGT_AB`, `UEBERLEGT_VOLL` | Rivalin: Quote aus den letzten 10 Antworten (im Sturm zählt jede Mauer als eine Antwort), geglättet mit 4 gedachten Antworten zu 60 %, begrenzt auf 35 bis 90 %. Die Gewichte `mix` in `staerke()` folgen der Quote: bis 1/2 3:1:0 (meist Vorposten), bis 2/3 1:2:1 (meist Lager), darüber 0:1:1. Der Anteil überlegter Züge steigt von 0 bei 50 % auf 1 bei 80 %: Damit bleibt sie für Schwächere wie zuvor und hält bei Starken mit. Nach Änderungen `#test` laufen lassen: Der zweite Block muss die Schwellen bestätigen, der dritte zeigt Siegquote und Spannung. |
| `FELDER_JE_REGION`, `REGION_BONUS`, `PRAESENZ_BONUS` | Felder je Check (3), Punkte für eine vollständig gehaltene Region (3), Punkte für jede Region mit mindestens einem eigenen Feld (2). Die Zahlen stehen auch im Menütext („Die Wertung“). |
| `rundenFuer()` | Rundenzahl: zwei je Check, mindestens 8, höchstens 24 |
| `versucheKarte()` | Zeilenzahl des Bandes, Form der Regionen |
| `besteZiel()` | Gewichte der Zielwahl (neue Region betreten, eigene Region vervollständigen, fremde Region aufbrechen) |
| `grenze()` | Wo man außerhalb der eigenen Grenze landen darf (freie Felder in Regionen ohne eigenes Feld). Landen auf gegnerischen Feldern verschiebt die Schwellen zur Festung (ausprobiert, verworfen). |
| `wendeAn()` | Wen ein Verlust trifft (eigene Felder nach Abstand zum Ziel, Heimfeld nie; der Rest wird Abzug) |
| `kalibrierung()` | Mindestzahl Züge für ein Urteil (3) |

## Bedienung

Feld anklicken, „Frage holen“ (Enter), Antwort mit Klick oder 1–4, Einsatz mit Klick oder V/L/F, „Weiter“ mit Enter. Im Angriff: Antwort mit Klick oder 1–4 (zählt sofort), weiterstürmen mit Enter oder S, aufhören mit A. Esc wählt das Feld wieder ab, solange die Frage nicht geholt ist. Ton: M.

„Menü“ in der Kopfzeile bricht die Partie ab und führt ins Startbild (dort lässt sich die Gegenseite neu wählen); während einer Partie erst nach Rückfrage (`confirm`). ✕ führt zur Spielhalle, mit der Rückfrage des Browsers (`Stoff.schuetze`).

## Speicher

Ergebnis je Partie gegen die Rivalin über `assets/js/spielstand.js` (Format `arcade:revier`: Endstand, Stand der Rivalin, Treffer je Check und je Einsatz; im Browser und mit Konto in Supabase); der beste Endstand wird daraus berechnet. Partien zu zweit und die Sprungmarken `#auto` und `#finale` zählen nicht. Nur im Browser: `localStorage`, Schlüssel `revier-proto-v1`: `verlauf` (die letzten 10 eigenen Antworten gegen den Computer als 1/0, über Partien hinweg; Grundlage der Rivalin), `gesehen` (wie oft jede Frage gestellt wurde, Schlüssel `<check_id>#<Index>`), `ton`.

## Prüfen

- Sprungmarken hängen an die Adresse mit Stoff, z. B. `/spielhalle/revier/?stoff=zufallsgroessen:1-5;binomialverteilung:1,3,4#finale`.
- `index.html#test`: Selbsttest ohne Oberfläche auf der Karte des gewählten Stoffs, drei Blöcke. Erstens Siegquote und mittlere Punkte gegen die Rivalin für sieben Trefferwahrscheinlichkeiten bei bestem Einsatz, einmal mit zufälliger und einmal mit kluger Zielwahl (`besteZiel`), je 300 Partien. Zweitens die Schwellenprobe: Vorsprung je festem Einsatz für $p$ knapp unter und über 1/2 und 2/3, je 600 Partien; der Stern muss beim erwarteten Einsatz stehen. Drittens die Spannung für Spieler mit 20, 50, 80 und 95 % sicheren Fragen: Siege, wie oft die Halbzeitführung hält, ab wann die Führung endgültig ist, Anteil der Angriffe, freie Felder am Ende. Dauert im Browser rund eine halbe Minute.
- `index.html#auto`: spielt eine ganze Partie über die echten Zugfunktionen bis zur Auswertung; `#auto=6` hält in Runde 6 bei der Frage, `#auto=6w` in Runde 6 vor der Feldwahl, `#auto=6a` ab Runde 6 im ersten Angriff vor der Entscheidung nach einer Mauer.
- `index.html#finale`: ausgewürfelte Partie, direkt zur Auswertung. `#spiel`: überspringt das Menü.
- Enthält die Marke `zwei` (`#spiel-zwei`, `#auto-zwei`, `#auto-zwei=6`), wird zu zweit gespielt.
- Stand 2026-12-19 (nach dem Umbau von Verlust, Wertung, Stufen): Selbsttest (Schwellenprobe: 17 von 18 Zeilen, dazu ein Gleichstand zwischen Lager und Festung bei Zauderin, $p = 0{,}7$), automatischer Durchlauf im Browser (1400 × 850) ohne Fehler in der Konsole, Bildschirmfotos von Karte, Frage und Auswertung bei 1400 px und in einem 390 px breiten Rahmen. Nicht geprüft: am echten Handy (Schieben, haftende Einsatzknöpfe), Ton, Spiel mit Lernenden.
- Richtwerte aus dem Selbsttest gegen die Rivalin (Siegquote bei bestem Einsatz, zufällige | kluge Zielwahl, 2026-12-20): $p = 0{,}25$: 21 | 25 %, $0{,}5$: 29 | 40 %, $0{,}7$: 25 | 47 %, $0{,}9$: 48 | 83 %. Bis 2026-12-20 gab es drei feste Stufen (Zauderin 45 %, Taktikerin 60 %, Strategin 70 %); sie sind zugunsten der Rivalin entfallen.
- Erreichbarkeit (Simulation, 14 Checks, 24 Runden): alle Checks vom ersten Zug an wählbar, im Mittel werden 12 angegriffen, jeder Check in 82 bis 92 % der Partien.
- Stand 2026-12-20 (Umzug in die Spielhalle, Stoff aus der URL): Menü, `#finale` und `#test` mit zwei Lernbereichen im Browser geprüft, Links ins Training zeigen auf die Seite des jeweiligen Lernbereichs.

- Stand 2026-12-20 (Rivalin statt fester Stufen): `#test` mit Zufallsgrößen 1–5 und Binomialverteilung 1, 3, 4, Schwellenprobe 6 von 6 Zeilen; `#auto`, `#auto-zwei` und `#finale` bis zur Auswertung, Menü und Zug der Rivalin im Bildschirmfoto geprüft.
- Stand 2026-12-20 (Uhr bei Angriffen): `#test` wie oben, Schwellenprobe 6 von 6 Zeilen; Siegquote gegen die Rivalin, zufällige | kluge Zielwahl: $p = 0{,}25$: 16 | 27 %, $0{,}5$: 28 | 34 %, $0{,}7$: 41 | 61 %, $0{,}9$: 73 | 90 % (gute Spieler gewinnen öfter als ohne Verteidigung, weil ihre Festungen halten). `#auto`, `#auto-zwei`, `#finale` bis zur Auswertung; laufende und abgelaufene Uhr über eine Prüfkopie im Bildschirmfoto gesehen. Nicht geprüft: ob die Zeiten für Lernende passen, Uhr am Handy.
- Stand 2026-12-20 (Modus „Zu zweit“): `#auto-zwei` mit Zufallsgrößen 1–5 (10 Runden) bis zur Auswertung ohne Fehler in der Konsole, `#auto` und `#finale` gegen den Computer unverändert. Nicht geprüft: Bildschirmfotos zu zweit, Spiel mit zwei Menschen.
- Stand 2026-12-20 (Anzeige der wählbaren Felder): `#auto=4w` und `#auto=12w` mit Zufallsgrößen 1–5 und Binomialverteilung 1, 3, 4 im Bildschirmfoto bei 1400 px gesehen. Nicht geprüft: Zeigerwirkung, zu zweit, schmale Bildschirme, große Karten (12 Checks).
- Stand 2026-12-20 (freie Felder überall wählbar): `#test` mit demselben Stoff, Schwellenprobe 6 von 6 Zeilen; Siegquote gegen die Rivalin, zufällige | kluge Zielwahl: $p = 0{,}25$: 21 | 23 %, $0{,}5$: 25 | 36 %, $0{,}7$: 44 | 55 %, $0{,}9$: 76 | 90 %. `#auto=9w` im Bildschirmfoto gesehen. Nicht geprüft: zu zweit, schmale Bildschirme.
- Stand 2026-12-22 (Angriff als „Mauern einreißen“, überlegte Rivalin, 3 statt 5 Felder je Check; ältere Zahlen oben gelten für frühere Regeln): `#test`-Logik mit 4, 8 und 14 Checks außerhalb des Browsers; Schwellenprobe 16 von 18 Zeilen, die übrigen zwei nahezu Gleichstand. Spannung bei 8 Checks und 20 | 50 | 80 | 95 % sicheren Fragen: Siege 53 | 68 | 75 | 81 % (vorher rund 60 | 80 | 88 | 93 %), Halbzeitführung hält 69 | 72 | 79 | 82 % (vorher 70 | 76 | 82 | 90 %), am Ende noch 58 bis 68 % der Felder frei. Automatisches Durchklicken gegen die Rivalin (1400 px, 390 px) und zu zweit (1280 px) ohne Fehler, alle Ausgänge des Angriffs im Bildschirmfoto. Nicht geprüft: am echten Handy, ob die Zeiten passen, Spiel mit Lernenden.
- Stand 2026-12-22, zweiter Umbau (Sturm: je Mauer eine Frage, ersetzt das Streichen falscher Antworten; die Angriffszahlen darüber gelten nicht mehr): `#test`-Logik mit 4, 8 und 14 Checks außerhalb des Browsers, Schwellenprobe 17 von 18 Zeilen, die übrige nahezu Gleichstand. Bei 8 Checks und 20 | 50 | 80 | 95 % sicheren Fragen: Siege 51 | 52 | 72 | 90 %, Halbzeitführung hält 70 | 69 | 76 | 86 %, erobert werden ab 50 % sicheren Fragen 44 | 67 | 82 % der Angriffe, am Ende frei 54 bis 61 %. Der simulierte Spieler kennt keine Uhr, deshalb ist die Siegquote der Starken eher zu hoch. Automatisches Durchklicken gegen die Rivalin (1400 px, 390 px) und zu zweit (1280 px), Zahlentasten im Sturm, `#auto-zwei`, `#auto=3a`, `#finale` ohne Fehler; keine Frage doppelt innerhalb eines Sturms. Nicht geprüft: am echten Handy, ob die Zeiten passen, Spiel mit Lernenden.

## Bekannte Lücken

- Zu zweit sieht die andere Seite Frage und Lösung mit (ein Gerät). Innerhalb einer Partie wird keine Frage doppelt gestellt, solange der Check noch ungestellte hat.

- Keine Anbindung an die Plattform; der Link der Auswertung führt auf die Trainingsseite des Lernbereichs, nicht zum Check.
- Handy: Die Karte ist schiebbar und während der Frage nur Übersicht (Nummern dann nicht lesbar); am Gerät nicht erprobt.
- Ausweichen bleibt möglich: Jeder Check ist erreichbar und `PRAESENZ_BONUS` belohnt Breite, das Spiel erzwingt aber nichts.
- Die Gegenseite beantwortet keine Fragen, sie würfelt Treffer, Einsatz und jede Mauer eines Sturms.
- Wer im Sturm eine Frage nicht weiß, kann die Uhr ablaufen lassen: Das kostet die gefallenen Mauern und den Zug, aber keine Stärke.
- Die Uhr läuft weiter, wenn die Rückfrage von „Menü“ offen ist oder das Fenster im Hintergrund liegt.
- Balancing nur über den Selbsttest gesetzt (simulierte Spieler mit fester Trefferquote für alle Checks).
- Sehr kleine Karten (2 bis 3 Checks, 8 Runden) sind eng: Eine Seite verliert dort öfter alle Felder und rutscht ins Minus.
- Die Heimfelder sind seit der Landeregel fast nur noch Schmuck.
- Kartenform nachgezählt (300 Karten je Größe): keine Seen, keine Region mit mehr als drei Schritten Durchmesser.
