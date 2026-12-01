# Lernbereiche – Modultypen

Jeder Lernbereich besteht aus einem definierten Set an Seiten.

Verbindliche Modultypen pro Lernbereich, in der Reihenfolge der Navigation (`_data/moduletypen.yml`): `start`, `kompetenzliste`, `video`, `warmup`, `training`, `test`, `recall`, `feynman`, `skript`, `flashcards`.

Die sechs Module von `video` bis `feynman` gibt es pro Check, in dieser didaktischen Reihenfolge. Training, Test, Recall und Feynman bilden zugleich die Kette, nach der der Feed empfiehlt (`docs/plattform/feed.md`); Video und Warm-Up sind optionale Einstiege ohne Feed.

`video` und `warmup` sind in jedem Lernbereich als Reiter vorhanden, enthalten aber nur die Checks mit vorhandenem Video bzw. Warm-Up-Daten (→ `videos/README.md`, `_data/warmup/README.md`).

Zusätzlich, nicht verlinkt:

- `vertiefung.md` – Platzhalter mit Ideen für weiterführende Fragen, ohne Navigation.
- `warmup-data.json` – Stub, der die Warm-Up-Daten des Lernbereichs als JSON ausliefert (einziger Ladeweg für Warm-Up-Modul und Player). Gehört zu jedem Lernbereich, auch ohne Warm-Ups.

→ Ablage der Inhalte: `docs/datenmodell.md` · Inhaltliche Ziele: `docs/inhalte.md`

| Modul | Zweck | Didaktischer Kern | Zusammenhang mit anderen Modulen |
|---|---|---|---|
| **Start** | Überblick, Vorwissen, optionaler Audio-Überblick | Orientierung, Motivation | Natürlicher Feed-Einstieg pro Lernbereich vor den ersten checkbezogenen Aktivitäten |
| **Kompetenzliste** | Übersicht aller Kompetenzen des Lernbereichs | Lernziel-Orientierung | Jede Kompetenz ist mit Training und Skript verknüpft |
| **Video** | Kurzes Erklärvideo pro Check (Hochformat) | Kernidee zeigen, auf das Training vorbereiten | Pro Check vor dem Warm-Up; noch nicht für alle Checks vorhanden, nicht im Feed |
| **Warm-Up** | Geführter Einstieg in einen Check | Lernen am vorgerechneten Beispiel, Fading | Pro Check nach dem Video, vor dem Training; noch nicht für alle Checks vorhanden, nicht im Feed |
| **Training** | Interaktive Aufgaben | Üben mit formativem Feedback | Zu jeder Kompetenz in der Kompetenzliste gibt es genau eine Aufgabensammlung im Training |
| **Test** | 10 Single-Choice-Fragen pro Check, ohne Hilfsmittel | Schneller Kompetenz-Abruf mit Erfolgsquote | Pro Check nach dem Training |
| **Recall** | Geführter Abruf der Kernideen eines Checks | Active Recall mit Selbstüberprüfung | Pro Check nach dem Test |
| **Feynman** | Erklären einer Technik/eines Sachverhalts | Elaboration und tieferes Verständnis | Pro Check nach dem Recall |
| **Skript** | Mathematische Inhalte | Einführen, Verstehen, Nachschlagen, Beispiele mit Fading | Zu jedem Check gibt es einen Check-Anker |
| **Flashcards** | Begriffe, Formeln, Zusammenhänge wiederholen | Retrieval Practice, Spaced Repetition | Karteninhalt aus Aufgaben; im Feed serverseitige Durchgänge und Fälligkeiten, frei ohne Persistenz |

`_data/checks.json` enthält die verbindliche Zuordnung der Checks zu Kompetenzliste, Video, Warm-Up, Training, Recall, Feynman, Test, Skript und Flashcards.

Konvention für Start-Podcasts:

- Ein Podcast zum Lernbereich liegt standardmäßig unter `lernbereiche/<gebiet>/<lernbereich>/medien/podcast.mp3`.
- Die Startseite nutzt diesen Pfad automatisch, auch ohne zusätzlichen YAML-Eintrag.
- Falls nötig, kann der Standardpfad im Start-Datensatz weiterhin über `podcast.audio_url` überschrieben werden.
- Ein `podcast`-Block in `_data/start/<lernbereich>.yml` ist nur noch optional für `title`, `description`, `transcript_url` oder `credit`.
