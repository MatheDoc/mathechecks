# Auftrag: Gemeinsamer Baustein für Kapitel nach dem Kapitelmuster

Vorbereitet und umgesetzt am 2026-12-23, Sichtung durch den Autor offen. Ergebnis: `README.md`.

## Ziel

Was die drei Prototypen gemeinsam haben, steht einmal in diesem Ordner. Ein neues Kapitel besteht danach nur noch aus seinem Inhalt: Szenario, Zahlenziehung, Fragen, Entscheidungen, Werkzeuge, Läufe. Die drei Prototypen laufen auf dem Baustein und spielen sich wie vorher, abgesehen von den Angleichungen unten. `planspiele/` bleibt unverändert.

## Zuerst lesen

1. `docs/plattform/spiele-kapitelmuster.md` (Regeln, Erfahrungen)
2. README, `logik.js` und `index.html` in `docs/prototypen/velotec-preiskampf/`, `bude-abendshow/`, `aussenposten-funksprueche/`
3. `planspiele/README.md`, Abschnitt „Kasse und Aufstieg“, nur damit die spätere Anbindung nicht verbaut wird

## Befund (Vergleich der Funktionen am 2026-12-23)

Die Prototypen sind nacheinander durch Kopieren entstanden.

- **In allen drei wortgleich, `logik.js`:** `zufall`, `zahl`, `tz`, `rechne` (Taschenrechner), `START`, `punkteFrage`.
- **In allen drei wortgleich, `index.html`:** `rede`, `passe`, `satz` (MathJax), `summe`, `buche`, `pkt`, `fit`. Vom CSS stimmen 52 von 64 bis 76 Zeilen überein.
- **Gleiche Aufgabe, leicht verschieden:** `parse`, `rueckmeldung`, `render`, `topbar`, `home`, `start`, `frage`, `antworte`, `loese`, `weiter`, `entscheide`, `los`, `zeigeBericht`, `bilanz`, `kopf` (Avatar). Die Fassung der Funksprüche ist die jüngste und deckt als einzige mehrere Zahlen als Antwort ab. Unterschiede einzeln ansehen, nicht blind überschreiben.
- **Bleibt im Kapitel:** `ziehe`, `fragen`, Wertung und Berichte, linke Spalte, Werkzeuge (Kurven, Histogramm, Matrizenrechner), Kulisse, Läufe.

## Angleichen

- **Eine Sprechblase in der Mitte:** Preiskampf und Abendshow darauf durchsehen. Neue Lage erst allein zeigen („Verstanden“), danach steht sie links (`meldung` in den Funksprüchen).
- **Bericht des Preiskampfs** wie in der Abendshow: Szenario, eigene Entscheidung und Mathematik nebeneinander.
- **Alte Werte** als „vorher …“ statt durchgestrichen.

## Bedingungen

- Kein Build, Start weiter per Doppelklick auf `index.html`: klassische Skripte und CSS mit relativen Pfaden, keine ES-Module (die lädt der Browser bei `file://` nicht).
- Logik weiter getrennt von der Oberfläche, damit sie ohne Browser prüfbar bleibt. Die Prüfskripte müssen den gemeinsamen Teil mitladen.
- Schlank halten: nur herauslösen, was mindestens zwei Kapitel brauchen, keine Einstellungen auf Vorrat.
- Mehrere Kapitel eines Spiels müssen den Baustein später gemeinsam nutzen können. Punktestand und Schlüssel im `localStorage` deshalb je Kapitel übergeben, nicht fest eintragen.

## Vorgehen

1. Schnitt kurz im Chat vorstellen: Dateien, was ein Kapitel liefern muss, wie es aufgerufen wird. Freigabe abwarten.
2. Baustein bauen, zuerst die Funksprüche umstellen (jüngste Fassung), dann Abendshow, dann Preiskampf.
3. Angleichungen erst danach, damit sich Umbau und inhaltliche Änderung getrennt prüfen lassen.

## Prüfen

- Je Prototyp die vorhandenen Prüfskripte (Aufruf in der jeweiligen README; Deno liegt unter `~/.deno/bin/deno`, Node fehlt). Vor dem Umbau die Werte als JSON sichern: Dieselben Startzahlen müssen danach dieselben Partien ergeben.
- `aussenposten-funksprueche/pruefe_bild.py` klickt ganze Partien durch und misst die Bildschirmhöhe (Grenze 768 Pixel). Für die beiden anderen entsprechend ergänzen, gemeinsamer Teil in diesen Ordner.
- Von jedem Bildschirmtyp eine Aufnahme ansehen.

## Fertig, wenn

die drei Prototypen auf dem Baustein laufen, alle Prüfungen ohne Fehler sind und eine `README.md` in diesem Ordner beschreibt, wie man ein neues Kapitel anlegt.

## Nicht Teil des Auftrags

Avatare und Kulissen aufwerten (eigener Schritt), Umstellung der Planspiele, Anbindung an `kasse.js`, Erprobung mit Lernenden.
