# Spielhalle

Einstieg der Arcade-Spiele unter `/spielhalle/`, verlinkt im Drei-Punkte-Menü der Kopfzeile. Ein Klick auf ein Spiel öffnet ein Fenster mit kurzer Info, dem Stoff (Checks aus allen Gebieten) und „Spielen“. Der zuletzt gewählte Stoff ist schon eingetragen, die Liste klappt mit „Ändern“ auf und mit „Fertig“ wieder zu. Idee und Entscheidungen stehen in `docs/plattform/spiele.md` (Abschnitt „Spielhalle“); diese Datei beschreibt den Aufbau. Die Planspiele (Bude, Velotec) gehören nicht hierher, sie haben eine eigene Startseite unter `/planspiele/` (`planspiele/README.md`).

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite (Jekyll, Layout `shell`): Spielkacheln und ein Fenster (`<dialog>`) mit der Stoffauswahl aus `_data/checks.json` (Gebiet, Lernbereich, Checks; `_includes/stoffliste.html`, gemeinsam mit den Karteikarten) und „Spielen“. |
| `spielhalle.js` | Logik der Startseite: Auswahl, Hinweise je Spiel, Abgleich mit URL und Browser, Start. |
| `spielhalle.css` | Gestaltung der Startseite: Kacheln, Stoffauswahl (auch in Meine Checks), Fenster (auch in den Planspielen). |
| `fenster.js` | Fenster zu einem Spiel öffnen und schließen, gemeinsam mit den Planspielen. |
| `stoff.js` | Gemeinsam für Startseite und Spiele: Format der Stoffauswahl, Speichern, Laden der Fragen. |
| `<spiel>/index.html` | Je Spiel eine eigenständige Seite ohne Jekyll-Kopf (`spurt`, `revier`, `rotstift`), Aufbau in `<spiel>/README.md`. |

## Stoffauswahl

Eine Auswahl ist Text: je Lernbereich (Slug) die Nummern der Checks, Bereiche mit Bindestrich, Lernbereiche mit Semikolon getrennt, z. B. `zufallsgroessen:1-5;binomialverteilung:1,3,4`. Die Startseite schreibt die Lernbereiche wie in der Navigation (Gebiet, dann didaktische Reihenfolge); diese Reihenfolge bestimmt nur die Anordnung (Revier: Kontinente), nicht die Reihenfolge der Fragen.

- **Reihenfolge der Fragen:** in allen Spielen gleich über `Stoff.reihum(checks)`: jeder Check einmal je Runde in zufälliger Reihenfolge, dann neu gemischt, nie derselbe Check zweimal direkt hintereinander. Ein neues Spiel nimmt seine Checks darüber.

- **URL:** Startseite `/spielhalle/?spiel=revier&stoff=…`, Spiel `/spielhalle/revier/?stoff=…`. Beides ist teilbar; der erste Link öffnet das Fenster des Spiels. Kommt man aus einem Spiel zurück (nur `?spiel=…`), bleibt das Fenster zu und der Fokus liegt auf der Kachel.
- **Browser:** `localStorage` `spielhalle-stoff` (letzte Auswahl). Ein Spiel ohne `?stoff=` nimmt die letzte Auswahl; gibt es keine, geht es zur Startseite.
- **Laden:** `Stoff.lade()` holt `/checks.json` und je Check `/test/<gebiet>/<lernbereich>/<check_id>.json` und liefert `{ text, lernbereiche: [{ gebiet, lernbereich, titel, url, checks: [{ id, nr, kurz, kann, fragen }] }] }`. Fragen mit `"kurz": false` und Checks ohne Fragen fallen weg. Scheitert ein Abruf am Netz oder Server, folgen bis zu zwei weitere Versuche; danach erscheint eine Meldung mit Link zum Neuladen, statt dass ein Check still fehlt. Es gibt keinen Erzeugungsschritt: Änderungen an den Testfragen sind nach dem Jekyll-Build im Spiel.

## Ein Spiel aufnehmen

1. Ordner `spielhalle/<name>/` mit `index.html` (ohne Jekyll-Kopf) und `README.md`.
2. Im Spiel `<script src="../../assets/js/spielstand.js"></script>` und `<script src="../stoff.js"></script>` laden und im Hauptskript (`<script type="module">`) `const DATEN = await Stoff.lade();`. Die Checks für die Fragen kommen aus `Stoff.reihum(...)`. Das Spiel wählt keinen Stoff selbst und bietet auch keinen Link dafür an; der Weg zurück ist „← Spielhalle“.
   Das Startbild erklärt das Spiel und ist in allen Spielen gleich aufgebaut: „← Spielhalle“, Titel, ein Satz, „So geht es“, Einstellungen nur, wenn sie das Spiel selbst betreffen (Revier: Rivalin oder zu zweit), eine Zeile „Dein Stoff: …“ (`Stoff.beschreibe(DATEN)`), Startknopf. Der Bestwert steht beim Startknopf.
3. Ausgänge zur Spielhalle (`../?spiel=<name>`): im Startbild oben links „← Spielhalle“, während des Spiels ein ✕ in der Kopfzeile, in der Auswertung ein Knopf „Zur Spielhalle“ (Spurt zusätzlich in der Pause).
   Während einer Partie fragt der Browser beim Verlassen nach (`Stoff.schuetze(() => <Partie läuft>)`, Ereignis `beforeunload`); Startbild und Auswertung lassen sich ohne Rückfrage verlassen.
4. Am Ende einer Partie das Ergebnis festhalten: `Spielstand.melde('arcade:<name>', { checks, result })` mit den gefragten Checks (`check_id`s) und in `result` den Punkten sowie `treffer` als Paaren [richtig, gesamt] parallel zu `checks`. Bestwerte nicht selbst speichern, sondern aus `Spielstand.laeufe('arcade:<name>')` berechnen; das Menü über `Spielstand.beiAenderung` neu zeichnen. Im Browser bleiben nur Einstellungen und `gesehen`. Regeln: `docs/plattform/spiele.md`, „Speicherung: Browser und Konto“.
5. Kachel in `index.html` ergänzen: `data-spiel` (Ordnername), `data-min` (Mindestzahl an Checks, darunter ist „Spielen“ gesperrt), optional `data-gut-ab` (darunter erscheint ein Hinweis), Vorschaubild als SVG in der Optik des Spiels, ein Satz zum Spiel, ein Merkmal.

## Prüfen

Die Spiele laden über `fetch` und laufen deshalb nicht per Doppelklick. Ablauf:

```
bundle exec jekyll build
python -m http.server 8765 --directory _site
```

Dann `http://localhost:8765/spielhalle/` im Browser, ohne Fenster z. B. `msedge --headless --virtual-time-budget=10000 --dump-dom <url>`. Sprungmarken der Spiele hängen an die Adresse mit Stoff (siehe deren README).

Stand 2026-12-20: Startseite bei 1280 px und in einem 390 px breiten Rahmen geprüft (Bildschirmfotos), Auswahl aus URL und Browser, Weiterleitung ohne Stoff, alle drei Spiele mit zwei Lernbereichen (Menü, Auswertung, Links ins Training), Selbsttest des Reviers. Nicht geprüft: am echten Handy, Bedienung mit der Tastatur.
