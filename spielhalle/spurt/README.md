# Prototyp „Spurt“

Arcade-MVP auf den Testfragen, allein spielbar, über die Spielhalle erreichbar, sonst ohne Anbindung an die Plattform. Idee, Spielregeln und didaktischer Sinn stehen in `docs/plattform/spiele.md` (Abschnitt „Prototyp: Spurt“); diese Datei beschreibt nur den Aufbau.

Diese README ist eine Landkarte, keine Nacherzählung des Codes. Bei Umbauten am Prototyp mitpflegen: Phasen, Stellschrauben, Abschnitte.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Das ganze Spiel: CSS, HTML-Gerüst, JavaScript. Lädt MathJax vom CDN und `../stoff.js`; das Hauptskript ist ein Modul und wartet mit `await Stoff.lade()` auf die Fragen. |

Den Stoff wählt die Spielhalle (`spielhalle/README.md`). Das Spiel bekommt ihn als `?stoff=…` und lädt die Fragen zur Laufzeit aus `test/` (Fragen mit `"kurz": false` bleiben draußen, `vorlage`/`varianten` werden durchgereicht, Format: `test/README.md`). Ohne Stoff in URL und Browser geht es zur Spielhalle. Läuft nur über einen Webserver (Jekyll), nicht per Doppelklick.

## Aufbau von `index.html`

Das Skript ist durch Kommentarblöcke in vier Abschnitte geteilt.

**1. Reine Logik (ohne DOM, am Anfang).** Konstanten und Funktionen, die sich einzeln prüfen lassen:

- `fassung(q)`: zieht bei Fragen mit Varianten eine Wertezeile und füllt die Vorlage.
- `zieheFrage(check, benutzt, gesehen)`: wählt eine Frage des Checks (im Lauf noch nicht gestellt, bevorzugt selten gesehen), mischt die Antworten, berechnet die Lesezeit.
- `zahl`: deutsche Zahlschreibweise.

**2. Spielzustand und Ablauf.** Ein Objekt `G` hält den ganzen Lauf (`phase`, `schwung`, `energie`, `k` Treffer, `n` Fragen, `sektor`, `spur`, `magnet` Restzeit, `schild`, `best` Bestweite vor dem Lauf, `nieten`, `proCheck`). `merk` ist der gespeicherte Stand. Die Phasen und ihre Übergänge:

| `G.phase` | Was passiert | Weiter durch |
|---|---|---|
| `menu` | Regeln und gewählter Stoff (nur Anzeige) | `neuerLauf()` |
| `sprint` | Funken und Extras sammeln, Sperren ausweichen; Reihen entstehen in `starteSprint()` | alle Reihen passiert → `starteFrage()` |
| `bremsen` | Abbremsen in Zeitlupe, Tor fährt heran | nach 0,9 s → `frage` |
| `frage` | Spur wählen; Schwung hält die Lesezeit, klingt danach ab | `durchstarten()` → `sprung` |
| `sprung` | Anlauf durchs Tor | `werteAus()` |
| `nach` | Treffer: kurz weiterlaufen | `nachFrage()` |
| `rueckmeldung` | Niete: richtige Antwort und Fehlertext, das Spiel wartet | „Weiter“ → `nachFrage()` |
| `finale` | Auswertung | `beende()` → `zeigeFinale()` |

`werteAus()` ist die zentrale Stelle für Punkte, Schwung, Energie und den Schild bei einer Niete. `nachFrage()` zählt Sektoren weiter (ein Sektor = `FRAGEN_JE_SEKTOR` Fragen; die Checks kommen gemischt aus `G.folge = Stoff.reihum(...)`, das Tempo steigt je Sektor). Eingabe (Tastatur, Karten, Zeiger), Ton (`klang`, Web Audio) und Kopfzeile (`hud`) stehen im selben Abschnitt.

**3. Darstellung (Canvas).** `schritt(dt)` rechnet einen Zeitschritt für alle Phasen, `zeichne()` malt das Bild, `bild(ms)` ist die Schleife. Pseudo-3D über `proj(x, z)`; Einzelteile: `zeichneSonne()` (reine Kulisse, Farbe je Sektor), `zeichneBestmarke()` (goldene Linie bei der Bestweite), `zeichneReihe()` (Sperren, Funken, Extras), `zeichneTor()`, `zeichneLaeuferin()` (mit Schildring und Magnetbogen). Frage, Antwortkarten, Rückmeldung, Pause, Menü und Auswertung sind HTML-Ebenen über dem Canvas (`#frage`, `#unten`, `#feedback`, `#pause`, `#menu`, `#finale`).

**4. Menü und Auswertung.** `zeigeMenu()`, `zeigeFinale()` (Kennwerte, Tabelle je Check, Link ins Training, Liste der Nieten mit richtiger Antwort). Ganz am Ende: Start und die Sprungmarke zum Prüfen.

## Stellschrauben

| Wo | Was |
|---|---|
| `LESEZEIT_BASIS`, `LESEZEIT_ZEICHEN` | Lesezeit, in der der Schwung während der Frage hält: 12 s plus 1 s je 15 Zeichen von Frage und Antworten (im Mittel rund 24 s) |
| `ABKLINGEN` | Schwungverlust je Sekunde nach der Lesezeit (0,06) |
| `EXTRA_CHANCE`, `MAGNET_DAUER` | Wahrscheinlichkeit für ein Extra je Sprint (0,45), Dauer des Magneten in Sprintsekunden (9) |
| `FRAGEN_JE_SEKTOR` | Fragen je Sektor (4) |
| `ENERGIE_START`, `ENERGIE_MAX`, `SERIE_BONUS` | Energie zu Beginn (3), Obergrenze (5), Treffer in Folge für einen Punkt zurück (5) |
| `SCHWUNG_MAX` | Obergrenze des Schwungs (×4) |
| `tempo()` | Sprinttempo aus Sektor und Schwung |
| `starteSprint()` | Zahl und Abstand der Reihen (0,6 s), Sperren oder Dreierketten aus Funken; der Weg rückt je Reihe höchstens eine Spur weiter. Höchstens 1 gesperrte Spur je Reihe in Sektor 1–2, 2 in Sektor 3–6, danach 3. Jeder neue Sektor beginnt mit einem Funkenregen ohne Sperren |
| `werteAus()` | Schwunggewinn und Strecke je Treffer, Kosten einer Niete |
| `schritt()`, Zweig `sprint` | Kosten einer Sperre, Gewinn eines Funkens, Wirkung der Extras |
| `FARBEN`, `GUT`, `SCHLECHT` | Spurfarben und Signalfarben |

## Bedienung

Spur: Pfeiltasten oder A/D, Ziffern 1–4, Klick auf eine Antwortkarte, im Sprint Tippen links/rechts. Durchstarten: Leertaste, Enter, Pfeil hoch, W, Knopf oder zweiter Klick auf die gewählte Karte. Pause: Esc oder P (auch automatisch beim Tabwechsel). Ton: M.

## Speicher

Ergebnis je Lauf über `assets/js/spielstand.js` (Format `arcade:spurt`: Strecke, Fragen, Treffer je Check; im Browser und mit Konto in Supabase); die beste Strecke wird daraus berechnet. Der Lauf der Sprungmarke `#finale` zählt nicht. Nur im Browser: `localStorage`, Schlüssel `lauf-mit-spuren-proto-v1` mit `gesehen` (wie oft jede Frage gestellt wurde, Schlüssel `<check_id>#<Index>`). Der Index hängt an der Reihenfolge in der Testdatei; stabile Frage-IDs gibt es noch nicht.

## Prüfen

- Sprungmarken hängen an die Adresse mit Stoff, z. B. `/spielhalle/spurt/?stoff=zufallsgroessen:1-5;binomialverteilung:1,3,4#finale`.
- Sprungmarke `index.html#finale` zeigt die Auswertung mit ausgewürfeltem Lauf, `#finale=36` mit 36 Fragen.
- Die Logik aus Abschnitt 1 lässt sich in der Browserkonsole direkt aufrufen.
- Bisher geprüft: automatischer Durchlauf im Browser (Desktop und Handybreite) ohne Konsolenfehler. Nicht geprüft: Ton, Spiel mit Lernenden.
- Stand 2026-12-20 (Umzug in die Spielhalle, Stoff aus der URL): Menü, `#finale` mit zwei Lernbereichen im Browser geprüft, Links ins Training zeigen auf die Seite des jeweiligen Lernbereichs.
- Stand 2026-12-29 (Schatten entfernt, Extras und Bestweite neu, Lesezeit verdoppelt): alle Bildschirme bei 1280 und 390 px, Schild bei Niete, 36 simulierte Läufe; wer ausweicht, trifft nie zwingend auf eine Sperre.

## Bekannte Lücken

- Keine Anbindung an die Plattform (kein Login, kein Fortschritt, keine XP); der Link der Auswertung führt auf die Trainingsseite des Lernbereichs, nicht zum Check.
- Balancing (Lesezeit, Abklingen, Sprinttempo) nur grob gesetzt.
- Lange Antworten sind am Handy eng.
- Der Sprint trägt selbst keine Mathematik.
