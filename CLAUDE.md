# MatheChecks

Lernplattform für Mathematik (Sekundarstufe II), gebaut mit Jekyll, Plattformfunktionen über Supabase.
Gebiete: Analysis, Lineare Algebra, Stochastik, Finanzmathematik.

Sprache: Deutsch. Priorität: fachliche Korrektheit, dann didaktische Wirksamkeit.

Anrede: systemweit „du“ (Aufgabentexte, Beispiele, Tests, Warm-Ups, Videos, Oberfläche). Einzige Ausnahme: Klausuren siezen (Skill `systemprompt-klausur`).

## Arbeitsweise

- Kleine, gezielte Änderungen. Bestehende Struktur respektieren, keine großen Umbauten ohne Rückfrage.
- Klare Rechenfehler ohne Rückfrage korrigieren und die Korrektur in der Antwort kurz nennen.
- Alle Zahlen in Inhalten (Skript, Beispiele, Tests, Warm-Ups, Videos) per Python nachrechnen, nie im Kopf.
- `check_id` ist der Primärschlüssel für Nutzerfortschritt: Checks umnummerieren, löschen oder umdeuten nur nach Rückfrage.
- Übergabe am Ende: was geändert wurde, betroffene Dateien, wie es geprüft wurde, offene Punkte.

## Inhaltliche Struktur

- **Lernbereiche** (`lernbereiche/<gebiet>/<lernbereich>/`) sind in **Checks** gegliedert. Ein Check = eine überprüfbare Kompetenz.
- Zuordnung der Checks zu Lernbereichen und Modulen: `_data/checks.json`.
- Einstieg je Lernbereich ist die **Übersicht** (`index.md`, Ordner-URL, `module_key: uebersicht`): Checks als Zeilen, Module in festen Spalten. Module pro Lernbereich (Reihenfolge der Navigation): pro Check `video`, `warmup`, `training`, `test`, `recall`, `feynman`, danach, wo vorhanden, `arbeitsblatt` und zuletzt `skript`.
- Pro Check: ein Eintrag in `checks.json` (Kompetenz „Ich kann …“), eine Aufgabensammlung (`aufgaben/exports/json/`, Python-generiert), Tipps, ein Beispiel (`beispiele/`), ein Test (`test/`), ein Check-Anker im Skript; optional Warm-Up und Video.
- Ziel jedes Lernbereichs: Vorbereitung auf die Abituraufgaben seines Themas (Musterprüfungen in `muster-pruefungen/abitur/pruefungen-md/`, Index `_themen.json`).

## Wo was steht

Regeln zu einem Ordner stehen in dessen `README.md`. Liegt daneben eine `CLAUDE.md`, wird sie automatisch geladen, sobald Dateien dort gelesen werden. Ordnerübergreifende Regeln liegen in `.claude/rules/` und werden über Pfadmuster geladen.

Referenzdokumente in `docs/`, bei Bedarf lesen:

| Dokument | Wann lesen |
|---|---|
| `docs/datenmodell.md` | Wo welche Inhalte liegen, Feldsemantik von `checks.json` |
| `docs/inhalte.md` | Inhaltsstandards für Checks, Skript, Beispiele, Tipps, Abiturbezug |
| `docs/glossary.md` | Begriffe (Session, Quote, XP …) |
| `docs/widgets.md` | Skript-Widgets |
| `docs/rechner-architektur.md` | Taschenrechner |
| `docs/plattform/` | Quoten, Datenbank und Benutzerverwaltung (Supabase); Zielbild Lernformate über mehrere Checks und Modulabschluss (`lernformate.md`, Konzept und Umsetzungsstand; Prototypen in `karteikarten/`, `probeklausur/`, `nachhilfe/`, jeweils mit README zum Weiterarbeiten); Spiele und Gamification (`spiele.md`, Konzept, Planspiel-Prototypen mit Startseite in `planspiele/`, Arcade-Spiele mit Startseite in `spielhalle/`, jeweils mit README zum Aufbau) |
| `docs/plattform/spiele-pruefen.md` | Spiele prüfen: Kriterien, Schwere, was nicht gemeldet wird, Berichte (Skill `/spiel-pruefen`) |
| `docs/plattform/plattform-pruefen.md` | Website prüfen: Rollen, Kriterien, „Entschieden, nicht melden“, Berichte (Skill `/plattform-pruefen`) |
| `docs/arbeitsblatt.md` | Modul Arbeitsblatt: Gerüst, Regeln je Baustein, Umsetzung (Skill `/arbeitsblatt-erstellen`) |

## LaTeX-Konvention

- Inline `$...$`, Display `$$...$$`. Dezimalkomma in LaTeX mit Klammern: `$0{,}5$`; im reinen Text ohne: `0,5`.
- In JSON-Strings Backslashes escapen: `"$ p=\\frac{k}{n} $"`.
- Replacement-Strings ohne `$` und ohne `{,}`: `"{1:NUMERICAL:=0,1461:0,0001}"`.
- Höhere Ableitungen in Markdown-LaTeX nicht mit `''`/`'''` schreiben (wird falsch gerendert), sondern `f^{\prime\prime}(x)`, `f^{\prime\prime\prime}(x)`; einfacher Strich `f'(x)` ist unproblematisch.
- Geschützte Leerzeichen (U+00A0, in Python/JS `\u00a0`) im Fließtext zwischen Zahl bzw. Formel und Einheit (`5 %`, `$p = 3$ %`, `120 €`, `4 ME`, `2 h`), in Tausendergruppen und in Abkürzungen (`z. B.`, `d. h.`). In Formeln stattdessen `\,`: `$63\,\%$`.
- Tausendergruppen ab vier Stellen vor dem Komma, nie mit Punkt: `7 770,27 €`, `10 000`, in Formeln `$7\,770{,}27$`; Jahreszahlen ungruppiert. Zentral: `zahl_de` in `aufgaben/core/typografie.py`, `assets/js/utils/zahlformat.js` im Frontend. Aufgaben-Exporte setzt `aufgaben/core/typografie.py` automatisch; dieselbe Funktion `schuetze_leerzeichen` taugt zum Nachziehen anderer Inhalte.
- Logarithmus: $a^x=b$ ergibt `$x=\log_a(b)$` (z. B. `$\log_{1{,}04}(1{,}5)$`), nicht `\frac{\ln b}{\ln a}`; Letzteres höchstens ergänzend im Skript (Details: `docs/inhalte.md`, „Einheitliche Darstellungen“).
- Terme: Koeffizient 1 weglassen (`t` statt `1t`), Klammern nur um mehrgliedrige Faktoren (`1{,}5te^{-0{,}1t}`, aber `(t+2)e^{-t}`).

## Skills

Skills liegen in `.claude/skills/<name>/SKILL.md`. Claude zieht sie selbst heran, wenn die Aufgabe passt; aufrufbar auch mit `/<name>`.

- `/lernbereich-erstellen`: Lernbereich anlegen, überarbeiten oder gezielt ändern, mit Abgleich gegen die Musterprüfungen
- `/video-erstellen`: Erklärvideo für einen Check
- `/arbeitsblatt-erstellen`: druckfertiges Arbeitsblatt zu einem Check (Einheit, Fehlerlösung, Rendern, unabhängige Prüfung)
- `/spiel-pruefen`: ein Kapitel eines Planspiels oder ein Arcade-Spiel prüfen (Bildschirme messen, unabhängige Prüfer, Balancing, Bericht)
- `/plattform-pruefen`: Website mit unabhängigen Prüfern testen, je Lauf ein Weg, ein Modul oder ein Lernbereich samt Aufgabentexten
- `/prompt-klausur-erstellen`: Klausur aus `klausuren/<slug>/config.yml` (Regeln: `systemprompt-klausur`)
- `/pruefung-pdf-zu-md-konvertieren`: Abitur-Musterprüfung (PDF) nach Markdown

## Prüfen

- Jekyll-Build: `bundle exec jekyll build` (Ausgabe `_site/` nie bearbeiten)
- Aufgaben: `python aufgaben/run.py <filter>`
- Tests: `python test/test_coverage.py`
- Warm-Ups: `python _data/warmup/validate_warmup.py`
- Skript-Gliederung: `python lernbereiche/validate_skript.py <filter>`

## Sonstiges

- `muster-pruefungen/` und `klausuren/` sind eigene private Repos, im Hauptrepo gitignored, lokal vorhanden und lesbar. Dort keine Dateien für Claude ablegen; Regeln dazu stehen in `.claude/rules/`.
