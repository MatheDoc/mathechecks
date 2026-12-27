# Planspiele

Einstieg der Planspiele unter `/planspiele/`, verlinkt im Drei-Punkte-Menü der Kopfzeile unter der Spielhalle. Man wählt ein Planspiel, sieht eine kurze Erläuterung (Gebiet, Stufen mit Thema und Kapiteln, Lernbereiche) und startet es. Anders als in der Spielhalle wählt man keinen Stoff: Ein Planspiel hat feste Kapitel mit eigenen Checks. Idee und Entscheidungen stehen in `docs/plattform/spiele.md`; diese Datei beschreibt den Aufbau.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite (Jekyll, Layout `shell`): Kacheln, je Spiel ein Abschnitt `data-detail` mit der Erläuterung, Leiste mit „Spielen“. Lädt `spielhalle/spielhalle.css` mit (Kacheln `.sh-spiel`, Leiste `.sh-los` sehen aus wie in der Spielhalle). |
| `planspiele.js` | Wahl des Spiels: Kachel markieren, Erläuterung zeigen, „Spielen“ verlinken. Die Wahl steht in der URL (`?spiel=bude`) und im Browser (`localStorage` `planspiele-spiel`). |
| `planspiele.css` | Nur der Prototyp-Hinweis und die Erläuterung; alles andere aus `spielhalle.css`. |
| `kasse.js` | Gemeinsamer Baustein aller Planspiele: Kassenanzeige, Stand je Kapitel, Schlösser (siehe „Kasse und Aufstieg“). |
| `kapitel-baustein/` | Baustein für Spiele nach dem Kapitelmuster: Oberfläche der Kapitel, Rahmen des Spiels, Prüfskripte. Aufbau in dessen `README.md`. |
| `velotec-1/` | „Velotec: Gründerjahre“, das erste Spiel auf dem Baustein: Startseite, `plan.js` und je Kapitel ein Ordner. |
| `velotec-2/` | „Velotec: Global Player“, bisher mit dem Kapitel „Der Hype“, die übrigen vier sind angekündigt. |
| `velotec-gemeinsam/` | Kostenfunktion, Rechner und Aussehen für die Kapitel beider neuen Velotec-Spiele. |
| `aussenposten-1/` | „Außenposten“ auf dem Baustein, mit den Kapiteln „Zwei Funksprüche“, „Jede Tonne zählt“, „Strandgut“ und „Alles muss raus“. |
| `aussenposten-gemeinsam/` | Güter, Stationen, Diagramm, Matrizenrechner, Bilder und Aussehen für die Kapitel des Außenpostens. |
| `bude-1/` | „Die Bude“ auf dem Baustein, bisher mit den Kapiteln „Krauses Erbe“ und „Die Abendshow“, die übrigen vier sind angekündigt. |
| `bude-gemeinsam/` | Räder, Verteilungstabelle, Bilder und Aussehen für die Kapitel der neuen Bude. |
| `deadstock-1/` | „Deadstock“ auf dem Baustein, bisher mit dem Kapitel „Der Scanner piept“, die übrigen fünf sind angekündigt. |
| `deadstock-gemeinsam/` | Sneaker, Baum- und Tafelblatt, Bilder und Aussehen für die Kapitel des neuen Deadstock. |
| `nachspielzeit-1/` | „Nachspielzeit“ auf dem Baustein, vollständig mit neun Kapiteln: „Das Handgeld“, „Zwei Verträge“, „Solange es läuft“, „Rente mit 34“, „Das muss reichen“, „Die Eröffnung“, „Kaffeeflecken“, „Verlängerung“ und „Gute Jahre, schlechte Jahre“. |
| `nachspielzeit-gemeinsam/` | Klienten, Formelblatt, Zeitstrahl, Tilgungsplan, Bilder und Aussehen für die Kapitel der Nachspielzeit. |
| `<spiel>/index.html` | Die älteren Spiele, je eine eigenständige Seite ohne Jekyll-Kopf (`bude`, `velotec`, `deadstock`), Aufbau in `<spiel>/README.md`. `bude`, `velotec` und `deadstock` sind alte Fassungen und bleiben, bis die neuen Spiele ihre Kapitel ersetzt haben. |

## Ein Planspiel aufnehmen

Neue Spiele entstehen auf dem Baustein (`kapitel-baustein/README.md`, „Ein Planspiel aus Kapiteln“). Dort sind die Schritte 1 bis 4 schon erledigt, es bleibt Schritt 5.

1. Ordner `planspiele/<name>/` mit `index.html` (ohne Jekyll-Kopf) und `README.md`.
2. Im Startbild des Spiels einen Link `<a class="zurueck" href="../?spiel=<name>">← Planspiele</a>`.
3. Links ins Training über `PLATTFORM = ''` (Pfade ab der Wurzel, dieselbe Seite).
4. `<script src="../../assets/js/spielstand.js"></script>` und danach `<script src="../kasse.js"></script>` einbinden und die Aufrufe aus „Kasse und Aufstieg“ setzen. Jedes Kapitel braucht einen festen `key`, der sich nie mehr ändert (daran hängt der gespeicherte Stand).
5. In `index.html` Kachel (`data-spiel` = Ordnername, Vorschaubild als SVG in der Optik des Spiels, ein Satz, Merkmal „Gebiet · Stufen, Kapitel“) und Abschnitt `data-detail` ergänzen. Stufen, Themen und Kapitel von Hand aus `STUFEN` und den Kapiteln des Spiels übernehmen und bei Umbauten mitpflegen.

## Kasse und Aufstieg

Die Planspiele bleiben getrennt; gemeinsam ist nur `kasse.js` (Entscheidungen in `docs/plattform/spiele.md`, „Kasse und Aufstieg“). Es kennt zwei Arten von Spielen: mit Spielwährung und „gemeistert“ (die drei älteren, dieser Abschnitt) und mit Punkten (siehe „Spiele mit Punkten“). Ein älteres Spiel braucht fünf Aufrufe:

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

## Spiele mit Punkten

Für Spiele auf dem Baustein, aufgerufen nur von `kapitel-baustein/spiel.js`: `Kasse.punkte` mit `melde`, `stand`, `uebersicht`, `fortschritt`.

- **Zeile:** Format `planspiel:<spiel>`, Einheit = `key`, dazu die Checks des Kapitels und das Ergebnis `{ punkte, max, wahl }` (`wahl`: Produkt, Preis … vom Kapitelanfang). Gespeichert wird wie oben über `spielstand.js`.
- **Abgeschlossen** ist ein Kapitel, sobald eine Zeile da ist, egal mit wie vielen Punkten, auch im Minus.
- **Punktestand:** einmal das Startguthaben, dazu je Kapitel das beste Ergebnis über die ganze Auswahl. Es zählt die Punktzahl, nicht der Anteil. Er kann negativ sein.
- **Schlösser:** Offen ist das erste Kapitel, jedes nach einem abgeschlossenen und jedes selbst schon abgeschlossene. Kommt später eines davor hinzu, schließt sich nichts wieder. `?frei` gilt auch hier.
- **Stand ansehen:** in der Konsole `Kasse.punkte.stand('velotec-1')`.

## Prüfen

Prüfskripte (`pruefe*`), `README.md` und `AUFTRAG.md` sind über `exclude` in `_config.yml` von der Website ausgenommen. Den Baustein prüfen: `kapitel-baustein/README.md`, „Prüfen“.

Die Spiele laufen weiter per Doppelklick; nur die Links ins Training und zurück brauchen den Server:

```
bundle exec jekyll build
python -m http.server 8765 --directory _site
```

Dann `http://localhost:8765/planspiele/`.
