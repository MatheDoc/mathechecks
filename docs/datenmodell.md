# Datenmodell & Inhalts-Architektur

Dieses Dokument beschreibt, wo Inhalte gespeichert sind und welche Module sie nutzen. Inhaltliche Regeln: `inhalte.md`.

## Prinzip: Single Source of Truth

Jede Art von Inhalt wird **genau einmal** hinterlegt. Module sind Konsumenten, keine Eigentümer von Daten.

Persistente Plattformdaten sind davon getrennt: Check-Auswahl (Meine Checks), Ereignisse und XP liegen in Supabase. Das Repo bleibt Source of Truth für Lernbereiche, Checks und Aufgabenpools; Supabase speichert nur persönliche Zustände, Durchgänge und Bewertungen.


## Datenquellen

| Datenentität | Datei/Ordner | Granularität | Inhalt |
|---|---|---|---|
| **Lernbereich-Metadaten** | `_data/lernbereiche.yml` | pro Lernbereich | Slug, Name, Gebiet, Bild, didaktische Reihenfolge |
| **Themen** | `_data/themen.yml` | pro Thema | Slug, Name, Gebiet; Obermenge der Lernbereiche (jeder Lernbereich = Thema mit gleichem Slug), auch nicht umgesetzte Themen aus Musterprüfungen |
| **Check-Metadaten** | `_data/checks.json` (unter `/checks.json` als JSON ausgeliefert) | pro Check | Nummer, Name, Kompetenztext, Tipps, optionale Recall-Felder, Skript-Anker |
| **Aufgaben** | `aufgaben/exports/json/<gebiet>/<lb>/<sammlung>.json` | pro Check | Randomisierte Aufgaben mit Lösungen (Python-generiert) |
| **Test-Fragen** | `test/<gebiet>/<lb>/<check_id>.json` | pro Check | 10 Single-Choice-Fragen (handgepflegt) |
| **Musterprüfungen** | `muster-pruefungen/abitur/pruefungen-md/` (gitignored) | pro Teilaufgabe | Abituraufgaben mit Erwartungshorizont; `_themen.json` = Index Thema → Teilaufgaben |
| **Beispiele** | `lernbereiche/<gebiet>/<lb>/beispiele/<NN>-<sammlung>.md` | pro Check | Standardbeispiel: Aufgabe + Lösungsweg (Markdown mit LaTeX) |
| **Arbeitsblatt** | `lernbereiche/<gebiet>/<lb>/arbeitsblatt/<NN>-<sammlung>.md`, dazu `fehlerloesungen/<NN>-<sammlung>.md` | optional pro Check | Druckfertiges Blatt (Modul), Regeln in `docs/arbeitsblatt.md` |
| **Behauptungen** | `_data/behauptungen/<gebiet>/<lernbereich>.json` | zwei pro Check | Einstieg in Feynman: Liste aus `{check_id, behauptungen: [{behauptung, erklaerung}, …]}`; Regeln → `docs/inhalte.md`. Ausgeliefert als `lernbereiche/<gebiet>/<lb>/behauptungen-data.json` (Stub ohne eigene Daten) |
| **Warm-Up** | `_data/warmup/<gebiet>/<lernbereich>/<NN>-<sammlung>.yml` | pro Check | Geführter Einstieg: Karten mit Schritten (Vormachen, Fading); Titel, Kompetenz, Nummer aus `checks.json`; Format → `_data/warmup/README.md`. Ausgeliefert je Lernbereich als JSON (`lernbereiche/<gebiet>/<lb>/warmup-data.json`, Stub ohne eigene Daten), einziger Ladeweg für Bibliothek und Player |
| **Erklärvideos** | `videos/checks/<gebiet>/<lernbereich>/<NN>-<sammlung>.py`, `videos/aufnahmen/<gebiet>/<lernbereich>/<NN>-<sammlung>/*.mp3`; YouTube-ID im Feld `video` in `checks.json`; Vorschaubild `assets/img/videos/<check_id>.webp` | pro Check | Manim-Szene eines Kurzvideos im Hochformat und eigene Sprachaufnahmen je Sprechabschnitt (zusammen die Quelle des Videos); gerenderte Videos sind gitignored und liegen auf YouTube; Ablauf → `videos/README.md` |
| **Texte der Übersicht** | `_data/start/<lernbereich>.yml` | pro Lernbereich | „Worum geht es“, Vorkenntnisse, optional abweichende Podcast-Adresse (`podcast.audio_url`) |
| **Modultypen** | `_data/moduletypen.yml` | pro Modultyp | Name, Icon (Font Awesome), Beschreibung; keine Modulfarben |
| **Gebiete** | `_data/gebiete.yml` | pro Gebiet | Analysis, Lineare Algebra, Stochastik, Finanzmathematik |

**Private Ordner:** `muster-pruefungen/` und `klausuren/` sind eigene private Git-Repos (`MatheDoc/muster-pruefungen`, `MatheDoc/klausuren`), die in diese Ordner geklont werden. Sie sind im Hauptrepo gitignored und in `_config.yml` von Jekyll ausgeschlossen. Auf einem neuen Rechner nach dem Klonen des Hauptrepos: `git clone https://github.com/MatheDoc/muster-pruefungen.git` und `git clone https://github.com/MatheDoc/klausuren.git` im Repo-Wurzelverzeichnis ausführen.


## Beispiele

Pro Check eine Datei `lernbereiche/<gebiet>/<lernbereich>/beispiele/<NN>-<sammlung>.md`:

- `<NN>` = zweistellige `Nummer` aus `_data/checks.json`, `<sammlung>` = `Sammlung` (1:1)
- Front Matter nur `layout: null` und `permalink` (gleicher Pfad mit `.html`); die Zuordnung zum Check ergibt sich aus dem Dateinamen
- Inhaltliche Regeln: `inhalte.md`

Das Bild eines Lernbereichs auf der Lernbereichsseite steht im Feld `bild` in `_data/lernbereiche.yml` (SVG in `_includes/bilder/`, nur Formen mit den Klassen aus `seite.css`, `.lb-bild`; Farbe kommt aus den Tokens, Kurven sind berechnet).


## Modulübersicht (Inhaltsquelle pro Modul)

`checks.json` steht hier kurz für `_data/checks.json`.

| Modul | MD-Datei | Primäre Inhaltsquelle | Anmerkung |
|---|---|---|---|
| Übersicht | `index.md` (Ordner-URL) | `_data/start/<lernbereich>.yml`, `checks.json`, Warm-Up-Daten, Test- und Aufgabendateien, Arbeitsblätter, `medien/podcast.mp3` | Navigationsseite: Checks als Zeilen, Module in festen Spalten, statisch per Liquid; Quoten für Angemeldete per JS |
| Video | `video.md` | `checks.json` (`video`) + `assets/img/videos/<check_id>.webp` | in jedem Lernbereich (Reiter vor Warm-Up); zeigt nur Checks mit Video; YouTube-Player wird erst beim Klick geladen; kein Feed, kein Fortschritt; Auswahl per `#check-<Nummer>`, via JS |
| Warm-Up | `warmup.md` | `_data/warmup/<gebiet>/<lernbereich>/*.yml` + `checks.json` | in jedem Lernbereich (Reiter zwischen Video und Training); zeigt nur Checks mit Warm-Up-Daten; Auswahl per `#check-<Nummer>`, via JS |
| Training | `training.md` | `aufgaben/exports/json/` | Randomisierte Aufgaben, via JS |
| Test | `test.md` | `test/<gebiet>/<lernbereich>/<check_id>.json` | 10 Single-Choice-Fragen pro Check, via JS |
| Recall | `recall.md` | `checks.json` (`Tipps`, `Ich kann`) | Geführter Active Recall, via JS |
| Feynman | `feynman.md` | `_data/behauptungen/` (Einstieg), Aufgabensammlung (Lösungsweg), `checks.json` (Tipps) + `beispiele/*.md` als KI-Kontext | via JS |
| Skript | `skript.md` | direkt in MD; je Check-Anker: Beispiel | Fachinhalt mit Szenario und Check-Ankern |

## Persistente Plattformdaten

Nutzerbezogene Daten liegen in Supabase: die Check-Auswahl von Meine Checks (Lern-Session), ein Ereignis-Log je Durchgang (Grundlage für Quoten und Aktivitätsübersicht) und XP-Vergaben. Aufgabeninhalte bleiben in `aufgaben/exports/json/`; gespeichert werden nur IDs und Ergebnisse.

Tabellen, RPCs und Regeln: `docs/plattform/datenbank.md`. XP-Anzeige im Client: `assets/js/platform/xp-indicator.js`, Vergabe: `assets/js/platform/xp-awards.js`.


## `_data/checks.json` — Feldsemantik

`Sammlung` gehört zum Aufgabengenerator (`aufgaben/`), alle übrigen Felder sind Inhalt.

| Feld | Verantwortung | Beschreibung |
|---|---|---|
| `Gebiet` | Content | `analysis`, `lineare-algebra`, `stochastik` oder `finanzmathematik` |
| `Lernbereich` | Content | Slug des Lernbereichs (z. B. `quadratische-funktionen`) |
| `LernbereichAnzeigename` | Content | Anzeigename (z. B. „Quadratische Funktionen"); Teil des Videonamens, Zeichenregel wie bei `Schlagwort` |
| `Nummer` | Content | Fortlaufend innerhalb des Lernbereichs, bestimmt Reihenfolge |
| `check_id` | Content | Schema: `<gebiet>__<lernbereich>__<NN>` (zweistellig) |
| `Ich kann` | Content | Kompetenzformulierung, endet mit Verb |
| `Schlagwort` | Content | Treffendes Kürzel für den Check (2–4 Wörter). Muss als Dateiname und YouTube-Titel taugen: Das Erklärvideo heißt `<NN> <Schlagwort> <LernbereichAnzeigename>.mp4`. Deshalb keines der Zeichen `<` `>` `:` `"` `/` `\` `\|` `?` `*`, zusammen höchstens 100 Zeichen (`videos/render.py` bricht sonst ab). Statt „A/B“ also „A und B“. |
| `Tipps` | Content | Array aus `{cue, frage, response}`, Regeln in `inhalte.md` |
| `tippOrder` | Content | `shuffle` oder `fixed` (Prozess-Tipps) |
| `skript_anchor` | Content | Schema: `check-<gebiet>-<lernbereich>-<NN>` |
| `Flashtyp` | Content | `einzeln` oder `gruppiert` |
| `questionOrder` | Content | `shuffle` (Standard) oder `fixed` |
| `Sammlung` | Generator | Slug der Aufgabensammlung |
| `video` | Content | Optional: YouTube-ID des Erklärvideos (11 Zeichen, z. B. aus `youtube.com/shorts/<ID>`); nur bei Checks mit hochgeladenem Video, steuert das Modul Video |
