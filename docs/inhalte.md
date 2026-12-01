# Inhaltsstandards: Checks, Skript, Beispiele, Tipps

Verbindliche Ziele für die Inhalte eines Lernbereichs. Wo was liegt: `datenmodell.md`. Ablauf: Skill `lernbereich-erstellen`.

**Leitziel:** Ein Lernbereich bereitet auf die Abituraufgaben seines Themas vor. Checks, Skript, Beispiele, Training und Test dienen diesem Ziel.


## Abitur-Bezug

- Quelle: `muster-pruefungen/abitur/pruefungen-md/_themen.json`, Schlüssel = Lernbereich-Slug. Jede Teilaufgabe verweist per `datei` auf die Prüfungsdatei mit Aufgabe und Erwartungshorizont. Der Ordner ist gitignored, also Dateien direkt per Pfad lesen.
- Jeder im Abitur verlangte Aufgabentyp des Themas ist durch einen Check abgedeckt.
- Checks sind didaktische Einheiten, kein Abbild einzelner Abituraufgaben. Einführende und weiterführende Checks sind erlaubt.
- Sachkontexte, Einheiten, Bezeichnungen, Funktionstypen und Operatoren orientieren sich am Abitur.
- Aufgabentypen, die zu einem anderen Thema gehören (z. B. Parameterscharen, Regression), werden nicht aufgenommen, sondern im Chat gemeldet.
- Inhalte, die im Abitur nicht vorkommen, nur aufnehmen, wenn sie das Verständnis tragen, und knapp halten.


## Checks (`_data/checks.json`)

- Ein Check = eine überprüfbare Kompetenz. `Ich kann …` endet mit einem Verb.
- Reihenfolge (`Nummer`) = didaktische Progression, z. B. graphisch → rechnerisch.
- Pro Check gibt es genau eine Aufgabensammlung, ein Beispiel, einen Test und einen Abschnitt mit Check-Anker im Skript.
- `check_id` ist der Primärschlüssel für Nutzerfortschritt. Checks umnummerieren, löschen oder umdeuten nur nach Rückfrage.
- Werden Checks umnummeriert, gestrichen oder zusammengelegt, braucht es eine Supabase-Migration, die die Nutzerdaten umschlüsselt (Vorlage: `supabase/migrations/20261127120000_rentenrechnung_check_03_streichen.sql`; Zusammenlegen: `20261126140000_binomialverteilung_checks_zusammenlegen.sql`).


## Skript (`skript.md`)

**Rolle des Skripttexts:** Der Text zwischen den Check-Ankern führt durch das Thema. Er erklärt, motiviert, bettet Widgets ein und benennt typische Fehler. Konkrete Rechenwege stehen in den Beispielen; das Beispiel eines Checks erscheint im Skript am Check-Anker. Abrufhilfen (Tipps) und Übung (Aufgaben) gehören nicht ins Skript, sondern zu den Aufgaben und in die Lernformate.

- **Einstieg:** Ein konkretes Szenario mit Zahlen wird sofort für den ersten Begriff genutzt. Am besten beginnt es mit einer Frage oder Entscheidung aus dem Sachkontext, auf die der eingeführte Begriff die Antwort ist. Keine Eingangsfrage, die erst am Ende aufgelöst wird.
  - Einführungsbeispiel (Standard): trägt den Einstieg und darf danach auslaufen, ohne Rückblick-Abschnitt.
  - Leitbeispiel: ein Zahlensatz, der in jedem Abschnitt weitergerechnet wird (z. B. Finanzmathematik).
- **Zahlen im Szenario:** plausibel. Keine zufälligen Übereinstimmungen von Größen, die im Allgemeinen verschieden sind (z. B. Startwert = Grenzwert).
- **Pro Check ein Abschnitt** (`##`/`###`): Idee, Bedeutung im Sachzusammenhang, Sonderfälle und typische Fehler werden erklärt, bevor der Check-Anker folgt. Ein Abschnitt besteht nie nur aus Anker oder Tabelle.
- **Rechnen:** Vollständige Rechenwege gehören ins Beispiel. Der Skripttext rechnet nicht vor, was das Beispiel des Checks gleich danach vorführt. Er nutzt das Szenario für Bedeutung, Graph, Sonderfälle und typische Fehler und nennt höchstens einzelne Ergebnisse, wenn sie einen Zusammenhang zeigen (z. B. Schätzwert und exakter Wert).
- **Denkanstöße:** Vor einer Erklärung darf eine kurze Vorhersage- oder Prüffrage stehen („Was schätzt du …?“). Sie wird im direkt folgenden Absatz aufgelöst.
- **Typische Fehler:** gern als Aussage zum Prüfen formulieren („‚…‘ Stimmt das?“) und sofort auflösen, sonst als knappe Liste.
- **Abiturbezug:** Das Skript bereitet auf die Aufgabentypen vor, ohne darauf zu verweisen. Keine Floskeln wie „Im Abitur …“ oder „Das kommt oft dran“.
- **Formeln** mit Worten begleiten: Was bedeutet jeder Term, was sagt das Ergebnis?
- **Aufwand verhältnismäßig:** Selten verlangte Teilfragen bekommen keinen langen Spezialabschnitt. Alltagsbezüge höchstens ein Satz.
- **LLM-tauglich:** explizite Bezüge, keine vagen Verweise wie „siehe oben“.
- **Graphen:** `{% include graph.html … %}`. Gestrichelte Linien (z. B. Asymptoten) über `"dash":"dash"`. Optional `xdtick`/`ydtick` (z. B. `xdtick=2 ydtick=2`): festes Gitter ab 0 zum Ablesen. Flächeninhalte werden mit Rechtecken (oder Dreiecken, Trapezen) abgeschätzt, nicht durch Kästchenzählen.
- **Widgets** einsetzen, wenn Interaktion einen Zusammenhang erfahrbar macht (Parameter, Fläche, Wertetabelle). Sie werden im Text vorbereitet und mit einem konkreten Arbeitsauftrag eingebettet („Schiebe … Wann …? Warum …?“). Die Beobachtung wird danach im Text eingeordnet. Technik: `docs/widgets.md`.
- **Check-Anker:** `{% include check-anker.html nummer="N" %}` blendet das Beispiel des Checks ein und ist Sprungziel der Check-Reiter. Der Skripttext muss zum Beispiel passen.
- Nur `##` und `###` verwenden.


## Beispiele (`beispiele/<NN>-<sammlung>.md`)

- Front Matter wie in bestehenden Beispielen: `layout: null` und `permalink` passend zum Dateinamen.
- Aufgabenstellung zuerst, dann der vollständige Rechenweg mit kurzen Zwischentexten. Rechnungen in `$$ \begin{align*} … \end{align*} $$`.
- Bei Graphenbezug ein Diagramm einbinden.
- Nur Methoden verwenden, die im Skript bis zu diesem Check eingeführt sind.
- Alle Zahlen per Skript nachrechnen.


## Tipps (`Tipps` in `_data/checks.json`)

Abrufhilfen für Recall (Antworten werden verdeckt abgefragt), die Trainingskarte, den Ersatzweg im Player und den KI-Kontext in Training und Feynman. Nicht im Skript.

- Format: `{"cue": …, "response": …}`, dazu `tippOrder`: `shuffle` oder `fixed`.
- Typen:
  - Formel: Name → Formel
  - Bedeutung: Symbol oder Begriff → Bedeutung
  - Bedingung: Folgerung → Bedingung
  - `Merkregel`
  - `Beachte`
  - Prozess-Tipps: `1. …`, `2. …` mit `tippOrder: fixed`
- Meist 2–6 Tipps. Stichwortartig, keine vollständigen Sätze, kein Rechenschritt, keine Frageform.
- Die `response` muss ohne weiteren Kontext abrufbar und prüfbar sein.
- Inline-LaTeX ist erlaubt.


## Training, Test, Warm-Up, Erklärvideo

- **Training:** Aufgaben werden per Generator erzeugt (`aufgaben/README.md`). Sie sind bewusst nicht an das Skript-Szenario gebunden.
- **Test:** 10 Single-Choice-Fragen pro Check ohne Hilfsmittel, Regeln in `test/README.md`.
- **Warm-Up:** Regeln in `_data/warmup/README.md`.
- **Erklärvideo:** Regeln in `videos/README.md`, Ablauf im Skill `video-erstellen`.
- **Vorbereitung aufs Training:** Video und Warm-Up eines Checks zusammen reichen als Vorbereitung auf eine typische Trainingsaufgabe. Wer beide durchgemacht hat, soll die Standardaufgabe des Checks selbst lösen können; Spezialfälle, die nur einzelne Varianten betreffen, müssen nicht abgedeckt sein. Hintergrund: Format „Check lernen“ in `docs/plattform/lernformate.md`.


## Fertig, wenn

- alle Zahlen in Skript, Beispielen und Tests nachgerechnet sind,
- der Generator-Batch läuft und Stichproben der Aufgaben korrekt sind,
- `python test/test_coverage.py` für den Lernbereich keine Fehler meldet und die Moodle-XMLs neu erzeugt sind (nur die Dateien des Lernbereichs übernehmen),
- `bundle exec jekyll build` fehlerfrei läuft und Skript und Widgets im Browser geprüft sind.
