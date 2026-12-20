# Prototyp „Revier“

Zweiter Arcade-MVP auf den Testfragen: rundenbasiertes Eroberungsspiel gegen eine Computergegnerin oder zu zweit an einem Gerät, ohne Zeitdruck, über die Spielhalle erreichbar, sonst ohne Anbindung an die Plattform. Idee, Spielregeln und didaktischer Sinn stehen in `docs/plattform/spiele.md` (Abschnitt „Prototyp: Revier“); diese Datei beschreibt nur den Aufbau.

Diese README ist eine Landkarte, keine Nacherzählung des Codes. Bei Umbauten am Prototyp mitpflegen: Phasen, Stellschrauben, Abschnitte.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Das ganze Spiel: CSS, HTML-Gerüst, JavaScript. Lädt MathJax vom CDN und `../stoff.js`; das Hauptskript ist ein Modul und wartet mit `await Stoff.lade()` auf die Fragen. |

Den Stoff wählt die Spielhalle (`spielhalle/README.md`). Das Spiel bekommt ihn als `?stoff=…` und lädt die Fragen zur Laufzeit aus `test/` (Fragen mit `"kurz": false` bleiben draußen, `vorlage`/`varianten` werden durchgereicht, Format: `test/README.md`). Ohne Stoff in URL und Browser geht es zur Spielhalle. Läuft nur über einen Webserver (Jekyll), nicht per Doppelklick.

## Aufbau von `index.html`

Das Skript ist durch Kommentarblöcke in vier Abschnitte geteilt.

**1. Reine Logik (ohne DOM, am Anfang).**

- `fassung(q)`, `zieheFrage(check, benutzt, gesehen)`: wie im Spurt (Variante ziehen, selten gesehene Fragen bevorzugen, Antworten mischen).
- `nachbarn(c, r)`, `hexX`: Sechseckraster mit versetzten Zeilen.
- `versucheKarte(checks)`, `baueKarte(checks)`: Karte als Band aus Zeilen, von links nach rechts mit Regionen zu je fünf Feldern gefüllt (eine Region je Check, in der Reihenfolge der Stoffauswahl). Eingeschlossene Reste werden Seen; `baueKarte` nimmt aus bis zu 40 Versuchen die zusammenhängende Karte mit den wenigsten Seen. Heimfelder liegen unter und über der Mitte.
- `grenze(S, wer)`: angreifbare Felder (Nachbarn eigener Felder, dazu freie Felder in Regionen ohne eigenes Feld). `wendeAn(S, wer, id, e, treffer)`: die zentrale Regel (Erobern, Schwächen, Verlust bei einer Niete; was die eigenen Felder nicht decken, geht nach `S.schuld[wer]`). `wertung(S, wer)` liefert den Punktestand in seinen Teilen (Feldstärken, besetzte Regionen, vollständige Regionen, Abzug), `punkte` die Summe.
- `zieheEinsatz(stufe)`: Einsatz der Gegenseite nach den Gewichten der Stufe. `besteZiel(S, wer, g)`: Zielwahl nach dem Wert eines Treffers, für die Gegenseite und für den Selbsttest.
- `erwartung(e, p)`, `besterEinsatz(p)`, `werteZuege(zuege)`, `kalibrierung(e, n, k)`: Auswertung der Einsätze.
- `simulierePartie(checks, stufe, p, politik, klug)`, `mittel(...)`, `selbsttest(...)`: ganze Partien ohne Oberfläche.

**2. Zustand und Ablauf.** `G` hält die Partie (Karte, `runde`, `phase`, `feld`, `frage`, `antwort`, `zuege`, `log`, `zwei`, `amZug`). `merk` ist der gespeicherte Stand.

Zu zweit (`G.zwei`, Menüwahl „Zu zweit“, `stufeIdx === ZWEI`): Gelb (`DU`, unten) und Pink (`GEG`, oben) ziehen abwechselnd durch dieselben Phasen `wahl` bis `rueck`; `G.amZug` sagt, wer, und bestimmt Grenze, Wertung des Zugs und die Akzentfarbe der Knöpfe (`body[data-zug]`). `weiter()` gibt nach Gelb an Pink, nach Pink geht es in die nächste Runde; die Phase `gegner` entfällt. Jeder Zug in `G.zuege` trägt `wer`. `name(wer)` liefert „Du“/Stufe oder „Gelb“/„Pink“.

| `G.phase` | Was passiert | Weiter durch |
|---|---|---|
| `wahl` | Feld an der eigenen Grenze wählen | `waehleFeld(id)` |
| `feld` | Karte zum Check, noch umkehrbar | `holeFrage()` oder `abwaehlen()` |
| `frage` | Antwort wählen, dann Einsatz | `waehleAntwort(i)`, `setzeEin(e)` |
| `rueck` | Treffer: läuft nach 1,1 s weiter. Niete: richtige Antwort und Fehlertext, das Spiel wartet | `weiter()` |
| `gegner` | Ziel der Gegenseite blinkt, dann ihr Ergebnis (nur gegen den Computer) | Zeitgeber → `nachGegner()` |
| `finale` | Endstand auf der Karte, Auswertung als Ebene | `beende()` → `zeigeFinale()` |

**3. Darstellung.** Die Karte ist ein SVG (`baueKartenbild()` einmal je Partie, `maleKarte()` setzt nur Klassen; Farben, Stärke-Punkte und Effekte stehen im CSS). Das Seitenfeld wird je Phase neu geschrieben (`malePanel()`); es setzt auch `body[data-phase]`.

Schmale Bildschirme (bis 860 px, Media-Query im CSS): Karte oben mit fester Höhe, ihre Breite folgt dem Seitenverhältnis und lässt sich waagrecht schieben (`zeigeFeld(id)` holt ein Feld in die Mitte). Während der Frage schrumpft die Karte zur Übersicht (`data-phase`), die Einsatzknöpfe haften am unteren Rand.

**4. Menü und Auswertung.** `zeigeMenu()` (gewählter Stoff mit Link zur Spielhalle, Stufe der Gegenseite), `zeigeFinale()` (Zusammensetzung des Endstands, Erwartungswerte mit Herleitung), `abschnitt(wer)` je Seite (Kalibrierungstabelle mit Kurve, „dieselben Antworten, anderer Einsatz“, Tabelle je Check, Link ins Training; gegen den Computer nur für dich, zu zweit für beide), `zeichneKurve(el, W)`. Ganz am Ende: Start und Sprungmarken.

## Stellschrauben

| Wo | Was |
|---|---|
| `EINSATZ` | Gewinn und Verlust je Einsatz (+1/0, +2/−1, +3/−3). Daraus folgen die Schwellen 1/2 und 2/3; wer hier dreht, passt `SCHWELLE_*`, die Texte der Auswertung und das Menü an. |
| `STUFEN` | Gegenseite: Name, Trefferwahrscheinlichkeit, Gewichte `mix` für Vorposten/Lager/Festung und der Menütext `setzt` dazu (45 % mit 3:1:0, 60 % mit 1:2:1, 70 % mit 0:1:1). Nach Änderungen `#test` laufen lassen: Der zweite Block muss die Schwellen bestätigen. |
| `FELDER_JE_REGION`, `REGION_BONUS`, `PRAESENZ_BONUS` | Felder je Check (5), Punkte für eine vollständig gehaltene Region (3), Punkte für jede Region mit mindestens einem eigenen Feld (2). Die Zahlen stehen auch im Menütext („Die Wertung“). |
| `rundenFuer()` | Rundenzahl aus der Feldzahl (40 %, mindestens 8, höchstens 24) |
| `versucheKarte()` | Zeilenzahl des Bandes, Form der Regionen |
| `besteZiel()` | Gewichte der Zielwahl (neue Region betreten, eigene Region vervollständigen, fremde Region aufbrechen) |
| `grenze()` | Wo man außerhalb der eigenen Grenze landen darf (freie Felder in Regionen ohne eigenes Feld). Landen auf gegnerischen Feldern verschiebt die Schwellen zur Festung (ausprobiert, verworfen). |
| `wendeAn()` | Wen ein Verlust trifft (eigene Felder nach Abstand zum Ziel, Heimfeld nie; der Rest wird Abzug) |
| `kalibrierung()` | Mindestzahl Züge für ein Urteil (3) |

## Bedienung

Feld anklicken, „Frage holen“ (Enter), Antwort mit Klick oder 1–4, Einsatz mit Klick oder V/L/F, „Weiter“ mit Enter. Esc wählt das Feld wieder ab, solange die Frage nicht geholt ist. Ton: M.

„Menü“ in der Kopfzeile bricht die Partie ab und führt ins Startbild (dort lässt sich die Gegenseite neu wählen); während einer Partie erst nach Rückfrage (`confirm`). ✕ führt zur Spielhalle, mit der Rückfrage des Browsers (`Stoff.schuetze`).

## Speicher

`localStorage`, Schlüssel `revier-proto-v1`: `best` (bester Endstand je Stufe, zu zweit nicht), `gesehen` (wie oft jede Frage gestellt wurde, Schlüssel `<check_id>#<Index>`), `ton`.

## Prüfen

- Sprungmarken hängen an die Adresse mit Stoff, z. B. `/spielhalle/revier/?stoff=zufallsgroessen:1-5;binomialverteilung:1,3,4#finale`.
- `index.html#test`: Selbsttest ohne Oberfläche auf der Karte des gewählten Stoffs, zwei Blöcke. Erstens Siegquote und mittlere Punkte je Stufe für sieben Trefferwahrscheinlichkeiten bei bestem Einsatz, einmal mit zufälliger und einmal mit kluger Zielwahl (`besteZiel`), je 300 Partien. Zweitens die Schwellenprobe: Vorsprung je festem Einsatz für $p$ knapp unter und über 1/2 und 2/3, je 600 Partien; der Stern muss beim erwarteten Einsatz stehen. Dauert im Browser rund eine halbe Minute.
- `index.html#auto`: spielt eine ganze Partie über die echten Zugfunktionen bis zur Auswertung; `#auto=6` hält in Runde 6 bei der Frage.
- `index.html#finale`: ausgewürfelte Partie, direkt zur Auswertung. `#spiel`: überspringt das Menü.
- Enthält die Marke `zwei` (`#spiel-zwei`, `#auto-zwei`, `#auto-zwei=6`), wird zu zweit gespielt.
- Stand 2026-12-19 (nach dem Umbau von Verlust, Wertung, Stufen): Selbsttest (Schwellenprobe: 17 von 18 Zeilen, dazu ein Gleichstand zwischen Lager und Festung bei Zauderin, $p = 0{,}7$), automatischer Durchlauf im Browser (1400 × 850) ohne Fehler in der Konsole, Bildschirmfotos von Karte, Frage und Auswertung bei 1400 px und in einem 390 px breiten Rahmen. Nicht geprüft: am echten Handy (Schieben, haftende Einsatzknöpfe), Ton, Spiel mit Lernenden.
- Richtwerte aus dem Selbsttest (Siegquote bei bestem Einsatz, zufällige bis kluge Zielwahl): Zauderin 9 bis 15 % für Ratende, 41 bis 63 % bei $p = 0{,}5$; Taktikerin 33 bis 55 % bei $0{,}6$, 53 bis 75 % bei $0{,}7$; Strategin 24 bis 36 % bei $0{,}7$, 38 bis 69 % bei $0{,}8$, 69 bis 94 % bei $0{,}9$.
- Erreichbarkeit (Simulation, 14 Checks, 24 Runden): alle Checks vom ersten Zug an wählbar, im Mittel werden 12 angegriffen, jeder Check in 82 bis 92 % der Partien.
- Stand 2026-12-20 (Umzug in die Spielhalle, Stoff aus der URL): Menü, `#finale` und `#test` mit zwei Lernbereichen im Browser geprüft, Links ins Training zeigen auf die Seite des jeweiligen Lernbereichs.

- Stand 2026-12-20 (Modus „Zu zweit“): `#auto-zwei` mit Zufallsgrößen 1–5 (10 Runden) bis zur Auswertung ohne Fehler in der Konsole, `#auto` und `#finale` gegen den Computer unverändert. Nicht geprüft: Bildschirmfotos zu zweit, Spiel mit zwei Menschen.

## Bekannte Lücken

- Zu zweit sieht die andere Seite Frage und Lösung mit (ein Gerät). Innerhalb einer Partie wird keine Frage doppelt gestellt, solange der Check noch ungestellte hat.

- Keine Anbindung an die Plattform; der Link der Auswertung führt auf die Trainingsseite des Lernbereichs, nicht zum Check.
- Handy: Die Karte ist schiebbar und während der Frage nur Übersicht (Nummern dann nicht lesbar); am Gerät nicht erprobt.
- Ausweichen bleibt möglich: Jeder Check ist erreichbar und `PRAESENZ_BONUS` belohnt Breite, das Spiel erzwingt aber nichts.
- Die Gegenseite beantwortet keine Fragen, sie würfelt Treffer und Einsatz.
- Balancing nur über den Selbsttest gesetzt (simulierte Spieler mit fester Trefferquote für alle Checks).
- Sehr kleine Karten (2 bis 3 Checks, 8 Runden) sind eng: Eine Seite verliert dort öfter alle Felder und rutscht ins Minus.
- Die Heimfelder sind seit der Landeregel fast nur noch Schmuck.
- Kartenform nachgezählt (300 Karten je Größe): keine Seen, keine Region mit mehr als drei Schritten Durchmesser.
