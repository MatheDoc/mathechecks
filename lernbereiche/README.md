# Lernbereiche – Modultypen

Jeder Lernbereich besteht aus einem definierten Set an Seiten.

Einstieg ist die **Übersicht** (`index.md`, erreichbar unter der Ordner-URL `/lernbereiche/<gebiet>/<lernbereich>/`, `module_key: uebersicht`, Inhalt `_includes/module/uebersicht-content.html`). Sie ist kein Modul, sondern die Navigationsseite des Lernbereichs: Kopf mit „Worum geht es?“ und Vorkenntnissen (`_data/start/<lernbereich>.yml`), die Checks als Zeilen, die Module in festen Spalten (Reihenfolge = empfohlene Reihenfolge, zuletzt Skript und Arbeitsblatt) (eine Spalte erscheint, wenn mindestens ein Check das Modul hat), für Angemeldete dezent die Quoten je Modul, am Ende der Podcast. Für alle gleich, ohne Stand je Check (der gehört zu Meine Checks).

Verbindliche Modultypen pro Lernbereich, in der Reihenfolge der Navigation (`_data/moduletypen.yml`): `video`, `warmup`, `training`, `test`, `recall`, `feynman`, `skript`, wo vorhanden `arbeitsblatt` (eine Seite je Check, `arbeitsblatt/NN-<sammlung>.md`, Regeln: `docs/arbeitsblatt.md`).

Die sechs Module von `video` bis `feynman` gibt es pro Check, in dieser didaktischen Reihenfolge. Video und Warm-Up sind optionale Einstiege.

`video` und `warmup` sind in jedem Lernbereich als Reiter vorhanden, enthalten aber nur die Checks mit vorhandenem Video bzw. Warm-Up-Daten (→ `videos/README.md`, `_data/warmup/README.md`).

Zusätzlich, nicht verlinkt:

- `vertiefung.md` – Platzhalter mit Ideen für weiterführende Fragen, ohne Navigation.
- `behauptungen-data.json` – Stub, der die falschen Behauptungen des Lernbereichs (`_data/behauptungen/`) als JSON für Feynman ausliefert. Gehört zu jedem Lernbereich.
- `warmup-data.json` – Stub, der die Warm-Up-Daten des Lernbereichs als JSON ausliefert (einziger Ladeweg für Warm-Up-Modul und Player). Gehört zu jedem Lernbereich, auch ohne Warm-Ups.

→ Ablage der Inhalte: `docs/datenmodell.md` · Inhaltliche Ziele: `docs/inhalte.md`

| Modul | Zweck | Didaktischer Kern | Zusammenhang mit anderen Modulen |
|---|---|---|---|
| **Video** | Kurzes Erklärvideo pro Check (Hochformat) | Kernidee zeigen, auf das Training vorbereiten | Pro Check vor dem Warm-Up; noch nicht für alle Checks vorhanden, nicht im Feed |
| **Warm-Up** | Geführter Einstieg in einen Check | Lernen am vorgerechneten Beispiel, Fading | Pro Check nach dem Video, vor dem Training; noch nicht für alle Checks vorhanden, nicht im Feed |
| **Training** | Interaktive Aufgaben | Üben mit formativem Feedback | Zu jedem Check gibt es genau eine Aufgabensammlung im Training |
| **Test** | 10 Single-Choice-Fragen pro Check, ohne Hilfsmittel | Schneller Kompetenz-Abruf mit Erfolgsquote | Pro Check nach dem Training |
| **Recall** | Geführter Abruf der Kernideen eines Checks | Active Recall mit Selbstüberprüfung | Pro Check nach dem Test |
| **Feynman** | Erklären einer Technik/eines Sachverhalts | Elaboration und tieferes Verständnis | Pro Check nach dem Recall |
| **Skript** | Mathematische Inhalte | Einführen, Verstehen, Nachschlagen, Beispiele mit Fading | Zu jedem Check gibt es einen Check-Anker |

`_data/checks.json` enthält die verbindliche Zuordnung der Checks zu Übersicht, Video, Warm-Up, Training, Recall, Feynman, Test und Skript.

Konvention für Podcasts (schmale Leiste im Kopf der Übersicht, neben „Skript lesen“):

- Ein Podcast zum Lernbereich liegt standardmäßig unter `lernbereiche/<gebiet>/<lernbereich>/medien/podcast.mp3`.
- Die Übersicht nutzt diesen Pfad automatisch, auch ohne zusätzlichen YAML-Eintrag.
- Falls nötig, kann der Standardpfad im Start-Datensatz weiterhin über `podcast.audio_url` überschrieben werden.
- Weitere Podcast-Felder (Titel, Beschreibung, Transkript) werden nicht angezeigt.
