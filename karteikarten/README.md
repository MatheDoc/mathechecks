# Karteikarten (Prototyp)

Lernformat unter `/karteikarten/`, Stand 2026-12-30: Prototyp, zum Ausprobieren in der Leiste links verlinkt (`_includes/leiste.html`, seit 2026-12-31), `noindex`. Konzept und Entscheidungen: `docs/plattform/lernformate.md`, „Karteikarten“.

| Datei | Inhalt |
|---|---|
| `index.html` | Seite (Layout `shell`) mit dem Fenster „Stoff ändern“; die Liste darin ist `_includes/stoffliste.html` (gemeinsam mit der Spielhalle) |
| `logik.js` | Regeln ohne Oberfläche: Karten eines Checks, Stufen und Abstände, Zusammenstellung und Auswertung einer Runde |
| `karteikarten.js` | Start, Runde, Abschluss; lädt Checks, Testfragen und Behauptungen zur Laufzeit |
| `sprache.js` | gesprochene Antworten: Zugang, Aufnahme mit Lautstärke, Aufruf der Auswertung |
| `karteikarten.css` | nur Ergänzungen zu `cards.css`, `knopf.css`, `modul-abschluss.css` |

**Stoff:** alle Lernbereiche (seit 2027-01-01), wählbar über „Stoff ändern“ oder als Link `?stoff=…` wie in der Spielhalle (`/karteikarten/?stoff=zufallsgroessen:1-5`). Der Link geht vor, sonst gilt der zuletzt gewählte Stoff, beim ersten Besuch die Binomialverteilung. Die Haken auf der Seite nehmen Checks nur vorübergehend aus der Runde. Der Stand gehört zum Check und bleibt bei jedem Wechsel erhalten.

## Regeln

Wiederholt wird der Check, nicht die Karte.

| Geschaffte Runden | Karten | danach wieder in |
|---|---|---|
| 0 | Wissen: Recall-Fragen, Testfragen ohne Zahlenfassungen | 1 Tag |
| 1 | Anwenden: Testfragen mit Zahlenfassungen (hat ein Check davon weniger als drei: alle Testfragen) | 3 Tagen |
| 2 | Fehler finden: Behauptungen aus `_data/behauptungen/` (zwei je Check), dazu Testfragen mit der ersten falschen Antwort zum Richtigstellen (ohne Fehlertext) | 7 Tagen |
| ab 3 | gemischt („Sitzt“) | 14, dann 30 Tagen |

- **Runde:** 20 Karten aus höchstens 10 Checks, höchstens 4 je Check; zuerst Fälliges, dann Neues. Nie zwei Karten desselben Checks direkt hintereinander, außer bei nur einem Check und bei Karten, die wiederkommen. Selten gesehene Karten zuerst.
- **Geschafft** ist ein Check ab 80 % gewusster Karten (bis vier Karten heißt das: alle). Sonst geht es eine Stufe zurück und morgen weiter.
- **Nicht gewusst:** Die Karte kommt nach drei anderen wieder, Rechenfragen mit neu gezogenen Zahlen, höchstens zweimal. Gewertet wird der erste Versuch.
- **Trotzdem üben**, wenn nichts dran ist: ändert den Stand nicht. Eine abgebrochene Runde zählt nicht.
- **Abschluss:** eine Empfehlung für den Check, bei dem in den letzten drei Runden am meisten fehlte: Wissen → Warm-Up (sonst Recall), Anwenden → Training, Fehler finden → Feynman.
- **Rückseite:** oben noch einmal die Frage, mittig die Antwort, unten klein Lernbereich und Check mit Link zum Abschnitt im Skript (neuer Tab). Kein Beispiel auf der Karte.
- **Auswahlfragen** („Welche Aussage …“) erkennt der Prototyp am Wortlaut (`NUR_MIT_AUSWAHL`, 55 von 1 360). Später ein Feld `karte: false` in den Testdaten.

## Sprechen

- **Nur mit Konto.** Auf jeder Karte stehen „Umdrehen“ und „Sprechen“ nebeneinander; Hauptknopf ist der zuletzt benutzte Weg. Deshalb gibt es keine Einstellung.
- **Ablauf:** sprechen, „Fertig“, die Karte dreht sich sofort um, das Urteil kommt nach. Es ist ein Vorschlag: Der passende Knopf wird zum Hauptknopf, entschieden wird selbst. Bei Stille, Ausfall oder erreichtem Limit gilt die Selbsteinschätzung.
- **Anzeige beim Sprechen:** Balken nach Lautstärke, kein Live-Text. Das Mikrofon ist nur während der Antwort offen, höchstens 60 Sekunden.
- **Auswertung:** `supabase/functions/karte-hoeren`, zwei Aufrufe: Gemini schreibt mit, ohne die Karte zu kennen, dann bewertet es den Text. Nicht zusammenlegen, sonst schreibt das Modell die Lösung auf, obwohl etwas Falsches gesagt wurde. Andere fachlich richtige Wege zählen, außer die Frage schreibt den Weg vor.
- **Limit:** 200 Antworten am Tag je Nutzer (Bereich `karte_hoeren`, in der Funktion gesetzt, keine Migration nötig).
- **Zugang und Einwilligung** wie bei Recall und Feynman: Konto ab 16, keine zusätzliche Abfrage (Entscheidung 2027-01-02). Aufnahmen stehen in der Datenschutzerklärung unter „KI-gestützte Auswertung“.
- **Hochladen:** `supabase functions deploy karte-hoeren` oder `supabase/deploy-remote.ps1`. Auch die lokale Vorschau nutzt die hochgeladene Funktion.

## Nur im Prototyp

- Stand im Browser (`localStorage`, `karteikarten-prototyp`), „heute“ ist ein gezählter Tag. Der Kasten unten auf der Startseite spult Tage vor und spielt Runden automatisch.
- Offen: Speicherung in `format_runs`, echtes Datum, Einstiege (Meine Checks, Übersicht). Testfragen haben keine festen Kennungen; „selten gesehen“ hängt an ihrer Position in der Datei.
