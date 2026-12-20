# Planspiele

Einstieg der Planspiele unter `/planspiele/`, verlinkt im Drei-Punkte-Menü der Kopfzeile unter der Spielhalle. Man wählt ein Planspiel, sieht eine kurze Erläuterung (Gebiet, Stufen mit Thema und Kapiteln, Lernbereiche) und startet es. Anders als in der Spielhalle wählt man keinen Stoff: Ein Planspiel hat feste Kapitel mit eigenen Checks. Idee und Entscheidungen stehen in `docs/plattform/spiele.md`; diese Datei beschreibt den Aufbau.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite (Jekyll, Layout `shell`): Kacheln, je Spiel ein Abschnitt `data-detail` mit der Erläuterung, Leiste mit „Spielen“. Lädt `spielhalle/spielhalle.css` mit (Kacheln `.sh-spiel`, Leiste `.sh-los` sehen aus wie in der Spielhalle). |
| `planspiele.js` | Wahl des Spiels: Kachel markieren, Erläuterung zeigen, „Spielen“ verlinken. Die Wahl steht in der URL (`?spiel=bude`) und im Browser (`localStorage` `planspiele-spiel`). |
| `planspiele.css` | Nur der Prototyp-Hinweis und die Erläuterung; alles andere aus `spielhalle.css`. |
| `<spiel>/index.html` | Je Spiel eine eigenständige Seite ohne Jekyll-Kopf (`bude`, `velotec`), Aufbau in `<spiel>/README.md`. |

## Ein Planspiel aufnehmen

1. Ordner `planspiele/<name>/` mit `index.html` (ohne Jekyll-Kopf) und `README.md`.
2. Im Startbild des Spiels einen Link `<a class="zurueck" href="../?spiel=<name>">← Planspiele</a>`.
3. Links ins Training über `PLATTFORM = ''` (Pfade ab der Wurzel, dieselbe Seite).
4. In `index.html` Kachel (`data-spiel` = Ordnername, Vorschaubild als SVG in der Optik des Spiels, ein Satz, Merkmal „Gebiet · Stufen, Kapitel“) und Abschnitt `data-detail` ergänzen. Stufen, Themen und Kapitel von Hand aus `STUFEN` und den Kapiteln des Spiels übernehmen und bei Umbauten mitpflegen.

## Prüfen

Die Spiele laufen weiter per Doppelklick; nur die Links ins Training und zurück brauchen den Server:

```
bundle exec jekyll build
python -m http.server 8765 --directory _site
```

Dann `http://localhost:8765/planspiele/`.
