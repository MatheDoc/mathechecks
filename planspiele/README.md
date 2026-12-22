# Planspiele

Einstieg der Planspiele unter `/planspiele/`, verlinkt im Drei-Punkte-Menü der Kopfzeile unter der Spielhalle. Man wählt ein Planspiel, sieht eine kurze Erläuterung (Gebiet, Stufen mit Thema und Kapiteln, Lernbereiche) und startet es. Anders als in der Spielhalle wählt man keinen Stoff: Ein Planspiel hat feste Kapitel mit eigenen Checks. Idee und Entscheidungen stehen in `docs/plattform/spiele.md`; diese Datei beschreibt den Aufbau.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite (Jekyll, Layout `shell`): Kacheln, je Spiel ein Abschnitt `data-detail` mit der Erläuterung, Leiste mit „Spielen“. Lädt `spielhalle/spielhalle.css` mit (Kacheln `.sh-spiel`, Leiste `.sh-los` sehen aus wie in der Spielhalle). |
| `planspiele.js` | Wahl des Spiels: Kachel markieren, Erläuterung zeigen, „Spielen“ verlinken. Die Wahl steht in der URL (`?spiel=bude`) und im Browser (`localStorage` `planspiele-spiel`). |
| `planspiele.css` | Nur der Prototyp-Hinweis und die Erläuterung; alles andere aus `spielhalle.css`. |
| `kasse.js` | Gemeinsamer Baustein aller Planspiele: Kassenanzeige, Stand je Kapitel, Schlösser (siehe „Kasse und Aufstieg“). |
| `<spiel>/index.html` | Je Spiel eine eigenständige Seite ohne Jekyll-Kopf (`bude`, `velotec`, `deadstock`, `aussenposten`), Aufbau in `<spiel>/README.md`. |

## Ein Planspiel aufnehmen

1. Ordner `planspiele/<name>/` mit `index.html` (ohne Jekyll-Kopf) und `README.md`.
2. Im Startbild des Spiels einen Link `<a class="zurueck" href="../?spiel=<name>">← Planspiele</a>`.
3. Links ins Training über `PLATTFORM = ''` (Pfade ab der Wurzel, dieselbe Seite).
4. `<script src="../../assets/js/spielstand.js"></script>` und danach `<script src="../kasse.js"></script>` einbinden und die Aufrufe aus „Kasse und Aufstieg“ setzen. Jedes Kapitel braucht einen festen `key`, der sich nie mehr ändert (daran hängt der gespeicherte Stand).
5. In `index.html` Kachel (`data-spiel` = Ordnername, Vorschaubild als SVG in der Optik des Spiels, ein Satz, Merkmal „Gebiet · Stufen, Kapitel“) und Abschnitt `data-detail` ergänzen. Stufen, Themen und Kapitel von Hand aus `STUFEN` und den Kapiteln des Spiels übernehmen und bei Umbauten mitpflegen.

## Kasse und Aufstieg

Die Planspiele bleiben getrennt; gemeinsam ist nur `kasse.js` (Entscheidungen in `docs/plattform/spiele.md`, „Kasse und Aufstieg“). Ein Spiel braucht fünf Aufrufe:

| Aufruf | Wo im Spiel |
|---|---|
| `Kasse.anzeige(label, wert, attr)` | Kopfzeile rechts: die Kassenanzeige, in allen Planspielen gleich (Klasse `.ps-kasse`, Farben fest in `kasse.js`, nicht aus dem Schauplatz). |
| `Kasse.melde({ spiel, key, betrag, best, einheit, gemeistert })` | Einmal am Ende eines einzeln gespielten Kapitels. `key` = feste Kennung des Kapitels, `betrag` = im Kapitel verdient (ohne Startkasse), `best` = bestmöglich, beides in Spielwährung; `gemeistert` nach dem Kriterium des Spiels. |
| `Kasse.uebersicht(spiel, folge)` | Startseite: `folge` sind alle Kapitel in Spielreihenfolge (`{ key, stufe, kapitel, title }`). Liefert je Kapitel `offen`, `gemeistert`, `marke` (in die Zeile „Kapitel N“), `hinweis` (unter den Kurztext) und `attr` (`disabled` für die Karte). |
| `Kasse.fortschritt(spiel, folge)` | Startseite: „3 von 12 Kapiteln gemeistert“. |
| `Kasse.beiAenderung(fn)` | Einmal beim Start: `fn` zeichnet die Startseite neu, wenn der Stand aus dem Konto nachkommt. |

- **Stand:** eine Zeile je abgeschlossenem Kapitel mit Zeitpunkt, gespeichert über `assets/js/spielstand.js` (Format `planspiel:<spiel>`, Einheit = `key`): im Browser (`localStorage` `mathechecks.spielstand.v1`) und mit Konto in Supabase (`format_runs`); Regeln für Gäste, Anmelden und Abmelden in `docs/plattform/spiele.md`, „Speicherung: Browser und Konto“. Zeilen aus dem früheren Schlüssel `planspiele-kasse` (Kapitel als Stufe plus Nummer) werden beim ersten Laden übersetzt. Ausgewertet wird beim Lesen (`Kasse.stand(spiel)`: Zahl der Läufe, bestes Ergebnis nach Anteil, letztes, gemeistert). Vergleichbar über Spiele hinweg ist der Anteil am Bestmöglichen (`Kasse.anteil`), nicht der Betrag. Ohne Browser-Speicher gilt der Stand bis zum Neuladen.
- **Schlösser:** Zielregel für alle Spiele (`docs/plattform/spiele.md`, „Entscheidung bringt Geld, Kalkulation bringt weiter“): geschafft ist ein Kapitel, wenn die Kalkulation am Ende stimmt; bisher nur im Lehrjahr von Velotec gebaut. Offen ist das erste Kapitel eines Spiels und jedes, dessen Vorgänger gemeistert ist, über Stufen hinweg. Gemeistert bleibt gemeistert; gemeisterte Kapitel sind beliebig wiederholbar.
- **Alles öffnen (Prüfen, Unterricht):** `?frei` an der Adresse eines Spiels öffnet alle Kapitel aller Planspiele und bleibt in diesem Browser gemerkt; `?frei=0` nimmt es zurück. Die Sprungmarken der Spiele umgehen die Schlösser ohnehin.
- **Nicht gemeldet** werden abgebrochene Kapitel, Läufe am Stück (Team, Duell) und vorausgefüllte oder automatische Läufe der Sprungmarken.
- **Stand ansehen oder löschen:** in der Konsole `Kasse.stand('bude')`, `Kasse.laeufe('bude')`; löschen als Gast mit `localStorage.removeItem('mathechecks.spielstand.v1')` (im Konto bleibt der Stand).

## Prüfen

Die Spiele laufen weiter per Doppelklick; nur die Links ins Training und zurück brauchen den Server:

```
bundle exec jekyll build
python -m http.server 8765 --directory _site
```

Dann `http://localhost:8765/planspiele/`.
