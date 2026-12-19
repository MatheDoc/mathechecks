# Prototyp „Revier“

Zweiter Arcade-MVP auf den Testfragen: rundenbasiertes Eroberungsspiel gegen eine Computergegnerin, ohne Zeitdruck, ohne Anbindung an die Plattform. Idee, Spielregeln und didaktischer Sinn stehen in `docs/plattform/spiele.md` (Abschnitt „Prototyp: Revier“); diese Datei beschreibt nur den Aufbau.

Diese README ist eine Landkarte, keine Nacherzählung des Codes. Bei Umbauten am Prototyp mitpflegen: Phasen, Stellschrauben, Abschnitte.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Das ganze Spiel: CSS, HTML-Gerüst, JavaScript. Per Doppelklick lauffähig, lädt MathJax vom CDN und `fragen.js`. |
| `build_fragen.py` | Erzeugt `fragen.js` aus `test/<gebiet>/<lernbereich>/` und `_data/checks.json`, für einen oder mehrere Lernbereiche. |
| `fragen.js` | Erzeugt, nicht von Hand bearbeiten. Setzt `window.REVIER_DATEN` (`lernbereiche`, je Lernbereich `checks` mit `kurz`, `kann`, `fragen`). |

Fragen neu erzeugen (aus dem Repo-Wurzelverzeichnis), nötig nach jeder Änderung an den Testfragen:

```
python docs/prototypen/revier/build_fragen.py [gebiet/lernbereich ...]
```

Ohne Argumente: `stochastik/zufallsgroessen stochastik/binomialverteilung`. Die Reihenfolge der Argumente ist die Reihenfolge der Kontinente auf der Karte. Fragen mit `"kurz": false` bleiben draußen; `vorlage`/`varianten` werden durchgereicht (Format: `test/README.md`).

Das Skript unterscheidet sich von `lauf/build_fragen.py` nur durch mehrere Lernbereiche und den Filter `kurz`. Zusammenlegen, sobald eine dritte Hülle entsteht oder die Hüllen an die Plattform gehen.

## Aufbau von `index.html`

Das Skript ist durch Kommentarblöcke in vier Abschnitte geteilt.

**1. Reine Logik (ohne DOM, am Anfang).**

- `fassung(q)`, `zieheFrage(check, benutzt, gesehen)`: wie im Lauf (Variante ziehen, selten gesehene Fragen bevorzugen, Antworten mischen).
- `nachbarn(c, r)`, `hexX`: Sechseckraster mit versetzten Zeilen.
- `versucheKarte(checks)`, `baueKarte(checks)`: Karte als Band aus Zeilen, von links nach rechts mit Regionen zu je fünf Feldern gefüllt (eine Region je Check, in der Reihenfolge der Stoffauswahl). Eingeschlossene Reste werden Seen; `baueKarte` nimmt aus bis zu 40 Versuchen die zusammenhängende Karte mit den wenigsten Seen. Heimfelder liegen unter und über der Mitte.
- `grenze(S, wer)`: angreifbare Felder. `wendeAn(S, wer, id, e, treffer)`: die zentrale Regel (Erobern, Schwächen, Verlust bei einer Niete). `punkte`, `volleRegionen`.
- `gegnerZiel(S, stufe)`: Zielwahl der Gegenseite.
- `erwartung(e, p)`, `besterEinsatz(p)`, `werteZuege(zuege)`, `kalibrierung(e, n, k)`: Auswertung der Einsätze.
- `simulierePartie(...)`, `selbsttest(...)`: ganze Partien ohne Oberfläche.

**2. Zustand und Ablauf.** `G` hält die Partie (Karte, `runde`, `phase`, `feld`, `frage`, `antwort`, `zuege`, `log`). `merk` ist der gespeicherte Stand.

| `G.phase` | Was passiert | Weiter durch |
|---|---|---|
| `wahl` | Feld an der eigenen Grenze wählen | `waehleFeld(id)` |
| `feld` | Karte zum Check, noch umkehrbar | `holeFrage()` oder `abwaehlen()` |
| `frage` | Antwort wählen, dann Einsatz | `waehleAntwort(i)`, `setzeEin(e)` |
| `rueck` | Treffer: läuft nach 1,1 s weiter. Niete: richtige Antwort und Fehlertext, das Spiel wartet | `weiter()` |
| `gegner` | Ziel der Gegenseite blinkt, dann ihr Ergebnis | Zeitgeber → `nachGegner()` |
| `finale` | Endstand auf der Karte, Auswertung als Ebene | `beende()` → `zeigeFinale()` |

**3. Darstellung.** Die Karte ist ein SVG (`baueKartenbild()` einmal je Partie, `maleKarte()` setzt nur Klassen; Farben, Stärke-Punkte und Effekte stehen im CSS). Das Seitenfeld wird je Phase neu geschrieben (`malePanel()`).

**4. Menü und Auswertung.** `zeigeMenu()` (Stoffauswahl je Check oder Lernbereich, Stufe der Gegenseite), `zeigeFinale()` (Kalibrierungstabelle, Erwartungswerte mit Herleitung, „dieselben Antworten, anderer Einsatz“, Tabelle je Check, Link ins Training), `zeichneKurve()`. Ganz am Ende: Start und Sprungmarken.

## Stellschrauben

| Wo | Was |
|---|---|
| `EINSATZ` | Gewinn und Verlust je Einsatz (+1/0, +2/−1, +3/−3). Daraus folgen die Schwellen 1/2 und 2/3; wer hier dreht, passt `SCHWELLE_*`, die Texte der Auswertung und das Menü an. |
| `STUFEN` | Gegenseite: Name, Trefferwahrscheinlichkeit, fester Einsatz (40 %/Lager, 60 %/Lager, 75 %/Festung) |
| `FELDER_JE_REGION`, `REGION_BONUS` | Felder je Check (5), Punkte für eine vollständig gehaltene Region (3) |
| `rundenFuer()` | Rundenzahl aus der Feldzahl (40 %, mindestens 8, höchstens 24) |
| `versucheKarte()` | Zeilenzahl des Bandes, Form der Regionen |
| `gegnerZiel()` | Gewichte der Zielwahl (eigene Region vervollständigen, deine Region aufbrechen) |
| `wendeAn()` | Wen ein Verlust trifft (eigene Felder nach Abstand zum Ziel, Heimfeld nie) |
| `kalibrierung()` | Mindestzahl Züge für ein Urteil (3) |

## Bedienung

Feld anklicken, „Frage holen“ (Enter), Antwort mit Klick oder 1–4, Einsatz mit Klick oder V/L/F, „Weiter“ mit Enter. Esc wählt das Feld wieder ab, solange die Frage nicht geholt ist. Ton: M.

## Speicher

`localStorage`, Schlüssel `revier-proto-v1`: `best` (bester Endstand je Stufe), `gesehen` (wie oft jede Frage gestellt wurde, Schlüssel `<check_id>#<Index>`), `ton`.

## Prüfen

- `index.html#test`: Selbsttest ohne Oberfläche, je 300 Partien für jede Stufe, vier Trefferwahrscheinlichkeiten und vier Einsatzregeln (zufällige Zielwahl); zeigt Siegquote und mittlere Punkte.
- `index.html#auto`: spielt eine ganze Partie über die echten Zugfunktionen bis zur Auswertung; `#auto=6` hält in Runde 6 bei der Frage.
- `index.html#finale`: ausgewürfelte Partie, direkt zur Auswertung. `#spiel`: überspringt das Menü.
- Bisher geprüft: Selbsttest, automatischer Durchlauf im Browser (1400 × 850) ohne Fehler in der Konsole, Bildschirmfotos von Menü, Karte und Auswertung. Nicht geprüft: von Hand gespielt, Handybreite, Ton, Spiel mit Lernenden.

## Bekannte Lücken

- Keine Anbindung an die Plattform; der Link der Auswertung führt auf die Trainingsseite des Lernbereichs, nicht zum Check.
- Braucht Breite: Auf dem Handy werden die Felder klein.
- Am Anfang hat man nichts zu verlieren: Ohne eigene Felder kostet eine Niete mit hohem Einsatz nichts (im Spiel als „nichts zu verlieren“ gemeldet).
- Die Gegenseite beantwortet keine Fragen, sie würfelt. Ihr Einsatz ist je Stufe fest.
- Balancing nur über den Selbsttest mit zufälliger Zielwahl gesetzt.
- Karten mit vielen Regionen haben gelegentlich langgezogene Regionen.
