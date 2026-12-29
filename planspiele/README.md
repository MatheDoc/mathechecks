# Planspiele

Einstieg der Planspiele unter `/planspiele/`, verlinkt im Drei-Punkte-Menü der Kopfzeile unter der Spielhalle. Ein Klick auf ein Planspiel öffnet ein Fenster mit kurzer Erläuterung (Gebiet, Stufen mit Thema und Kapiteln, Lernbereiche) und „Spielen“; wer schon Kapitel abgeschlossen hat, sieht das auf der Kachel und liest „Weiterspielen“. Anders als in der Spielhalle wählt man keinen Stoff: Ein Planspiel hat feste Kapitel mit eigenen Checks. Idee und Entscheidungen stehen in `docs/plattform/spiele.md`; diese Datei beschreibt den Aufbau.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite (Jekyll, Layout `shell`): Kacheln und ein Fenster (`<dialog>`), darin je Spiel ein Abschnitt `data-detail` mit der Erläuterung. Lädt `spielhalle/spielhalle.css` und `spielhalle/fenster.js` mit (Kacheln `.sh-spiel` und Fenster `.sh-fenster` wie in der Spielhalle). |
| `planspiele.js` | Klick auf eine Kachel: Erläuterung im Fenster zeigen, „Spielen“ verlinken, abgeschlossene Kapitel aus `assets/js/spielstand.js` nennen. Die Spiele verlinken mit `?spiel=bude-1` zurück; dann liegt der Fokus auf ihrer Kachel. |
| `planspiele.css` | Nur die Erläuterung; alles andere aus `spielhalle.css`. |
| `kasse.js` | Gemeinsamer Baustein aller Planspiele: Punktestand, Stand je Kapitel, Schlösser (siehe „Punkte und Schlösser“). |
| `kapitel-baustein/` | Baustein für Spiele nach dem Kapitelmuster: Oberfläche der Kapitel, Rahmen des Spiels, Prüfskripte. Aufbau in dessen `README.md`. |
| `velotec-1/` | „Velotec: Gründerjahre“, das erste Spiel auf dem Baustein: Startseite, `plan.js` und je Kapitel ein Ordner. |
| `velotec-2/` | „Velotec: Global Player“, mit den Kapiteln „Der Hype“, „Die letzte Auflage“, „Die Preisfrage“, „Sonderedition“ und „Rohstoffpoker“. |
| `velotec-gemeinsam/` | Kostenfunktion, Rechner und Aussehen für die Kapitel beider Velotec-Spiele. |
| `aussenposten-1/` | „Außenposten“ auf dem Baustein, mit den Kapiteln „Zwei Funksprüche“, „Jede Tonne zählt“, „Strandgut“ und „Alles muss raus“. |
| `aussenposten-gemeinsam/` | Güter, Stationen, Diagramm, Matrizenrechner, Bilder und Aussehen für die Kapitel des Außenpostens. |
| `bude-1/` | „Die Bude“ auf dem Baustein, mit allen sechs Kapiteln: „Krauses Erbe“, „Das Plakat“, „Die Abendshow“, „Auf Sendung“, „Das gezinkte Rad“ und „Das Kleingedruckte“. |
| `bude-gemeinsam/` | Räder, Verteilungstabelle, Gleichungslöser, Binomial-Rechner, Testregeln, Bilder und Aussehen für die Kapitel der Bude. |
| `deadstock-1/` | „Deadstock“ auf dem Baustein, mit allen sechs Kapiteln. |
| `deadstock-gemeinsam/` | Sneaker, Baum- und Tafelblatt, Lagerfilter, Venn-Blatt, Bilder und Aussehen für die Kapitel von Deadstock. |
| `nachspielzeit-1/` | „Nachspielzeit“ auf dem Baustein, vollständig mit neun Kapiteln: „Das Handgeld“, „Zwei Verträge“, „Solange es läuft“, „Rente mit 34“, „Das muss reichen“, „Die Eröffnung“, „Kaffeeflecken“, „Verlängerung“ und „Gute Jahre, schlechte Jahre“. |
| `nachspielzeit-gemeinsam/` | Klienten, Formelblatt, Zeitstrahl, Tilgungsplan, Bilder und Aussehen für die Kapitel der Nachspielzeit. |
| `nachtschalter-1/` | „Nachtschalter“ auf dem Baustein, vollständig mit sechs Kapiteln: „Bitte wecken“, „Das Porträt“, „Rente mit 867“, „Ewig ist lang“, „Der Pakt“ und „Auf den Cent“. |
| `nachtschalter-gemeinsam/` | Kundschaft, Köpfe, Kulissen, Läufe und Aussehen für die Kapitel von Nachtschalter. Formelblatt, Zeitstrahl und Rentenrechnung kommen aus `nachspielzeit-gemeinsam/`. |
| `unter-null-1/` | „Unter Null“ (lineare Funktionen) auf dem Baustein: 2 Stufen, 4 Kapitel. |
| `unter-null-gemeinsam/` | Personen, U-Boote, Kapseln, Kulissen und Aussehen für die Kapitel von Unter Null. |
| `mondspiele-1/` | „Mondspiele“ (quadratische Funktionen) auf dem Baustein, zwei Stufen mit vier Kapiteln. |
| `mondspiele-gemeinsam/` | Personen, Sprungstiefel, Buggys, Kulissen, Seitenhelfer und Aussehen für die Kapitel der Mondspiele. |
| `funktionen-gemeinsam/` | Unterbau der Spiele zu linearen und quadratischen Funktionen (Unter Null, Mondspiele): Schreibweisen und Fragen, Koordinatensystem, Gleichungsumformer, Seitenaufbau, Logikprüfung. |

## Ein Planspiel aufnehmen

Neue Spiele entstehen auf dem Baustein (`kapitel-baustein/README.md`, „Ein Planspiel aus Kapiteln“). Danach in `index.html` Kachel (`data-spiel` = Ordnername, Vorschaubild als SVG in der Optik des Spiels, ein Satz, Merkmal „Gebiet · Stufen, Kapitel“) und Abschnitt `data-detail` ergänzen. Stufen, Themen und Kapitel von Hand aus `plan.js` übernehmen und bei Umbauten mitpflegen.

## Punkte und Schlösser

Gemeinsam für alle Planspiele in `kasse.js`, aufgerufen nur von `kapitel-baustein/spiel.js`.

- **Zeile:** Format `planspiel:<spiel>`, Einheit = `key`, dazu die Checks des Kapitels und das Ergebnis `{ punkte, max, wahl }` (`wahl`: Produkt, Preis … vom Kapitelanfang). Gespeichert wird über `assets/js/spielstand.js`: im Browser (`localStorage` `mathechecks.spielstand.v1`) und mit Konto in Supabase (`format_runs`); Regeln für Gäste, Anmelden und Abmelden in `docs/plattform/spiele.md`, „Speicherung: Browser und Konto“. Ohne Browser-Speicher gilt der Stand bis zum Neuladen.
- **Abgeschlossen** ist ein Kapitel, sobald eine Zeile da ist, egal mit wie vielen Punkten, auch im Minus.
- **Punktestand:** einmal das Startguthaben, dazu je Kapitel das beste Ergebnis über die ganze Auswahl. Es zählt die Punktzahl, nicht der Anteil. Er kann negativ sein.
- **Schlösser:** Offen ist das erste Kapitel, jedes nach einem abgeschlossenen und jedes selbst schon abgeschlossene. Kommt später eines davor hinzu, schließt sich nichts wieder.
- **Alles öffnen (Prüfen, Unterricht):** `?frei` an der Adresse eines Spiels öffnet alle Kapitel aller Planspiele und bleibt in diesem Browser gemerkt; `?frei=0` nimmt es zurück.
- **Stand ansehen oder löschen:** in der Konsole `Kasse.punkte.stand('velotec-1')`; löschen als Gast mit `localStorage.removeItem('mathechecks.spielstand.v1')` (im Konto bleibt der Stand).

## Prüfen

Prüfskripte (`pruefe*`), `README.md` und `AUFTRAG.md` sind über `exclude` in `_config.yml` von der Website ausgenommen. Den Baustein prüfen: `kapitel-baustein/README.md`, „Prüfen“.

Die Spiele laufen weiter per Doppelklick; nur die Links ins Training und zurück brauchen den Server:

```
bundle exec jekyll build
python -m http.server 8765 --directory _site
```

Dann `http://localhost:8765/planspiele/`.
