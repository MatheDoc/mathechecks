# Arbeitsblatt (`arbeitsblatt`)

## Dokumentstatus

Stand 2026-12-07. Format-Dokument zum Zielbild in `../lernformate.md` (Format-Art Dokument). Dort steht, was für alle Formate gilt; hier steht nur, was das Arbeitsblatt ausmacht. Abschnitt **Offene Fragen** ist Diskussionsgrundlage, nicht entschieden.

Prototyp für sechs Checks gebaut, nach dem Gerüst unten, zum Testen im ⋮-Menü der Kompetenzliste (siehe **Umsetzung**): Marktgleichgewicht – Grundlagen (Checks 1 und 3), dann als Probelauf der Regeln an möglichst verschiedenen Checks LGS Check 2, Zinseszins Check 1, Hypothesentests Check 2, ganzrationale ökonomische Funktionen Check 4 (2026-12-08).

## Zweck

Ein druckfertiges Arbeitsblatt zu genau einem Check für den analogen Unterricht. Die Lehrkraft teilt es aus und entscheidet selbst, ob sie das Lösungsblatt mitgibt.

| Angabe | Festlegung |
|---|---|
| Lernziel | Den Check im Unterricht erarbeiten und üben, ohne Gerät |
| Auswahl | Genau ein Check |
| Nutzer | Lehrkraft (verteilt), Lernende (bearbeiten auf Papier) |
| Umfang | Keine formale Grenze; reichhaltigere Checks ergeben längere Blätter |
| Lösungen | Getrenntes Lösungsblatt, beim Drucken zuschaltbar |
| Ausgabe | A4, druckfertig; Satzqualität ist Ziel („sehr sauber gesetzt“), Start pragmatisch über Druck-CSS |

## Didaktische Grundlage

Was ein gutes Arbeitsblatt ausmacht (Diskussion 2026-12-07), als Maßstab für alle Bausteine:

- **Ein Ziel:** Alles dient der Kompetenz des Checks; das Lernziel steht oben und wird am Ende selbst eingeschätzt.
- **Erkennbarer Ablauf:** anknüpfen → erarbeiten → üben → sichern → kontrollieren.
- **Kognitive Aktivierung statt Beschäftigung:** begründen, Fehler finden, Darstellungen wechseln (Graph ↔ Rechnung ↔ Sprache), Vermutungen prüfen. Keine Lückentexte, die man durch Abschreiben aus dem Text darüber füllt.
- **Lösungsbeispiel mit Fading:** vollständig gelöst (Musterbeispiel) → teilweise gelöst → selbst gelöst (Trainingsaufgabe).
- **Abwechslungsreiche Aufgaben**, keine Reihen gleicher Aufgaben; Operatoren wie im Abitur.
- **Differenzierung:** Grundanforderung für alle, Sternchenaufgabe für Schnelle.
- **Selbstkontrolle:** Lösungsblatt, Ankreuzfragen, Selbsteinschätzung.
- **Gestaltung:** wenig Text, klare Aufträge, Schreibraum (Karo) dort, wo gerechnet wird, wiederkehrende Elemente sehen immer gleich aus.

## Gerüst

Jedes Arbeitsblatt hat denselben Aufbau. Bausteine sind entweder **deterministisch** (aus vorhandenen Daten, ohne Autor) oder **KI-Stellen** (einmal je Check von KI nach den Regeln unten erzeugt, durchgesehen, im Repo abgelegt). Optionale Bausteine entfallen ohne Lücke.

| # | Baustein | Art | Quelle |
|---|---|---|---|
| 1 | Kopf: Lernbereich, Check-Nummer, Name, Datum | deterministisch | `checks.json` |
| 2 | Titel des Checks | deterministisch | Front Matter der Einheit (`title`) |
| 3 | Lernziel („Ich kann …“) | deterministisch | `checks.json` |
| 4 | Szenario (optional) | KI-Stelle | Skript-Einführung, Einheit |
| 5 | Verständnisfrage | KI-Stelle | Einheit |
| 6 | Infotext, ggf. mit Graph | KI-Stelle | verdichtet aus dem Check-Abschnitt des Skripts |
| 7 | Musterbeispiel | deterministisch | `beispiele/<NN>-<sammlung>.md` |
| 8 | Hinführende Aufgaben (1–3) | KI-Stelle | Einheit |
| 9 | Trainingsaufgabe | deterministisch | Aufgaben-Export |
| 10 | Fehler finden | deterministisch (Inhalt einmal KI-erstellt) | `fehlerloesungen/<NN>-<sammlung>.md` |
| 11 | Sternchenaufgabe | KI-Stelle | Einheit |
| 12 | Merkkasten | deterministisch | Tipps in `checks.json` |
| 13 | Selbstkontrolle (5 Fragen) | deterministisch | Test |
| 14 | Selbsteinschätzung zum Lernziel | deterministisch | – |
| – | Lösungsblatt | deterministisch | gesammelt aus allen Bausteinen |

Der Titel steht in der Einheit, weil `Schlagwort` für Dateinamen und Videotitel gekürzt sein darf (z. B. „Angebots- und Nachfrageübersch.“).

## Regeln je Baustein

### Szenario (4)

- Optional. Innermathematische Checks (z. B. Zinseszinsformel umstellen) beginnen ohne Szenario direkt mit Verständnisfrage oder Infotext, auch wenn der Lernbereich sonst ein Leitszenario hat.
- Mit Szenario: Kontext, Funktionen bzw. Größen und deren Bedeutung, knapp (Kasten, höchstens eine kleine Tabelle). Grundlage ist das Leitszenario der Skript-Einführung.
- **Keine Ergebnisse, die ein Check erst berechnet.** Was ein Check aus früheren Checks voraussetzt, nennt das Szenario des Checks als Kontrollwert („Zur Kontrolle: Im Marktgleichgewicht werden 2 000 Helme zu je 120 € verkauft.“), wie im Abitur. Deshalb steht das Szenario je Check in der Einheit; ein gemeinsamer Text je Lernbereich darf eingebunden und ergänzt werden.

### Verständnisfrage (5)

- Eine kurze Frage zum Szenario oder zum Thema, die vor dem Infotext zum Nachdenken bringt: Vermutung („Was vermutest du …?“), Einschätzung oder Prüfaussage („Stimmt das?“), gern zum Ankreuzen mit kurzer Begründung.
- Wird im Infotext oder im Musterbeispiel aufgelöst. Quelle sind oft die Denkanstöße und Prüfaussagen des Skripts.

### Infotext (6)

- 3–6 Sätze, verdichtet aus dem Check-Abschnitt des Skripts, möglichst mit dessen Formulierungen, Begriffen und Bezeichnungen. Kein neuer Stoff.
- Darf eine Liste oder kleine Tabelle und einen Graphen (`graph.html`) enthalten. Kein Rechenweg (der steht im Musterbeispiel).
- Ein Widget des Abschnitts erscheint hier höchstens als Graph seiner Starteinstellung; der Arbeitsauftrag dazu wird eine hinführende Aufgabe (siehe 8).

### Hinführende Aufgaben (8)

1–3 Aufgaben zwischen Musterbeispiel und Trainingsaufgabe, nach dem Fading-Prinzip. Typen:

- **Teilweise gelöst:** Variante des Musterbeispiels oder Aufgabe zum Szenario mit Lücken im Lösungsweg.
- **Selbsterklärung:** Frage zum Musterbeispiel („Warum wird hier …?“).
- **Druckvariante eines Widgets (Pflicht, wenn der Check-Abschnitt ein Widget hat):** Aus dem Arbeitsauftrag („Schiebe …, wann …?“) wird eine Aufgabe auf Papier: einzeichnen, ablesen, begründen. Diagramm zum Einzeichnen groß und mit Gitter.
- **Darstellungswechsel:** z. B. Ergebnis im Graphen zeigen, Rechnung in Worten deuten.

Mindestens eine Aufgabe verlangt eine Begründung. Die Aufgaben führen auf den Typ der Trainingsaufgabe hin, nicht auf deren konkrete Zahlen.

### Trainingsaufgabe (9)

- Eine Aufgabe aus dem Pool des Checks, ohne Anpassung. Lückentext-Felder werden Antwortkästchen (Auswahl) oder Karofläche (Zahl); Hinweis „mit vollständigem Rechenweg“.
- Auswahl per Regel, damit sie bei neu erzeugtem Pool stabil bleibt: die Aufgabe mit den glattesten Ergebnissen (wenigste Nachkommastellen), bei Gleichstand die erste.

### Fehler finden (10)

- Je Check eine eigene Datei `lernbereiche/<gebiet>/<lb>/fehlerloesungen/<NN>-<sammlung>.md`, angelegt wie die Beispiele (`layout: null`, `permalink`). Sie dient später auch anderen Formaten (z. B. Recall, Feynman: „Erkläre, was hier falsch gemacht wurde“).
- Aufbau mit drei festen Abschnitten: `## Aufgabe`, `## Fehlerhafte Lösung`, `## Auflösung` (Fehlerstelle, zugrunde liegende Fehlvorstellung, richtige Lösung). Front Matter zusätzlich `fehlvorstellung:` (ein Satz).
- **Genau ein Fehler**, und zwar ein inhaltlicher (Fehlvorstellung), kein Tipp- oder bloßer Rechenfehler. Folgefehler sind konsequent weitergerechnet, alles andere ist richtig. Alle Zahlen per Python nachrechnen.
- Die Fehlvorstellung ist eine der typischen des Checks, bevorzugt eine, die im Test als Distraktor vorkommt (Feld `fehler`) oder im Skript als typischer Fehler genannt ist.
- Eigenständig wie ein Beispiel (eigener Kontext, kein Bezug auf Skript-Szenario oder Musterbeispiel).
- Auf dem Blatt ausdrücklich gekennzeichnet („Diese Lösung enthält einen Fehler.“), mit Aufträgen: Fehler finden und erklären (Partnerarbeit), korrigieren, Plausibilitätsprüfung („Woran hätte man ohne Rechnung erkennen können …?“), wo es eine gibt.

### Sternchenaufgabe (11)

- Immer eine, deutlich als Zusatz markiert (★). Zusätzliche Schwierigkeit innerhalb des Checks: Sonderfall, Umkehraufgabe, Grenzfall des Modells, Begründung allgemein statt am Zahlenbeispiel. Kein Stoff späterer Checks.

### Merkkasten (12)

- Steht nach dem Üben („Halte fest, wie du vorgehst.“), damit er nicht zur Abschreibübung wird.
- Aus den Tipps: Cue sichtbar, Response als Leerfeld, Response im Lösungsblatt. Prozess-Tipps (`1.`, `2.` …) als Schrittfolge mit Leerfeldern.
- Tipps, deren Cue nicht sagt, was zu schreiben ist, erscheinen ausgefüllt: Cue `Beachte` oder `Merkregel` (10 von 557 Tipps, Stand 2026-12-07) und Prozess-Tipps mit reiner Schrittnummer als Cue (`1.`, `2.` …, z. B. Binomialverteilung Check 9).
- **Noch nicht entschieden** (siehe Offene Fragen): ob der Merkkasten abfragt (Leerfelder) oder nur die Tipps als Übersicht zeigt (alle ausgefüllt, Modus `uebersicht`).

### Selbstkontrolle (13) und Selbsteinschätzung (14)

- 5 der 10 Test-Fragen zum Ankreuzen, Auswahl per Regel: Fragen 1, 3, 5, 7, 9 (über die Progression verteilt). Antwortreihenfolge fest gemischt, damit Blatt und Lösungsblatt zusammenpassen.
- Danach das Lernziel mit „sicher / teilweise / noch nicht“ zum Ankreuzen.

### Schreibraum

- Wo geschrieben oder gerechnet wird, steht eine Karofläche (5-mm-Kästchen) direkt unter dem Auftrag, nicht ein Verweis auf das Heft. Lückenrechnungen, Ankreuzen und Einzeichnen in ein Diagramm brauchen keine.
- Die Höhe wird je Auftrag geschätzt, in **Schreibzeilen** (1 Zeile = 2 Kästchen = 1 cm; `<div class="ab-raum" style="--zeilen:n">`). Lieber etwas zu viel als zu wenig, aber kein Füllraum.

| Auftrag | Schreibzeilen |
|---|---|
| Wert ablesen, kurzes Ergebnis | 1 |
| Begründung oder Deutung in einem Satz | 2 |
| Erklären, beschreiben und begründen (mehrere Sätze) | 3–4 |
| Rechnung | je Umformungsschritt eine Zeile, dazu eine für den Antwortsatz |
| Fehler finden (erklären, korrigieren, prüfen) | Summe der Teilaufträge, meist 5–7 |

- **Deterministische Bausteine** schätzen selbst: Trainingsaufgabe je Teilaufgabe 0 (Auswahl), 1 (Ablesen, erkennbar an Diagramm und Toleranz ≥ 0,5; eine große Toleranz allein kann relativ sein, z. B. bei Geldbeträgen) oder 4 (Rechnen); Fehler finden 6. Für lange Rechnungen (Gauß-Algorithmus, Hypothesentest) reicht die Schätzung nicht, dort überschreibt die Einheit (LGS 12, Hypothesentest 7). Die Einheit kann das überschreiben, weil nur sie den Rechenweg kennt: `data-raum="0,6"` (je Teilaufgabe) bei der Trainingsaufgabe, `data-raum="7"` bei Fehler finden.

### Lösungsblatt

- Sammelt die Lösungen aller Bausteine in der Reihenfolge des Blatts: Verständnisfrage, hinführende Aufgaben, Trainingsaufgabe (Ergebnisse), Fehler finden (Auflösung), Sternchenaufgabe, Merkkasten (Responses), Selbstkontrolle (Buchstaben).
- Lösungen der KI-Stellen stehen in der Einheit direkt bei der Aufgabe (`<div class="ab-loesung" data-titel="…">`) und werden beim Aufbau ins Lösungsblatt verschoben.

## Ablage und Erstellung

- **Einheit:** `lernbereiche/<gebiet>/<lb>/einheiten/<NN>-<sammlung>.md` (Dateiname wie bei den Beispielen), `layout: arbeitsblatt`, Front Matter mit `title` und `check_id`. Enthält nur die KI-Stellen (4, 5, 6, 8, 11) und Platzhalter für die deterministischen Bausteine.
- **Fehlerlösung:** `lernbereiche/<gebiet>/<lb>/fehlerloesungen/<NN>-<sammlung>.md` (siehe 10).
- **Skript bleibt Quelle.** Die Einheit ist ein abgeleitetes Produkt mit eigener Didaktik, kein umsortiertes Skript. Ein Umbau des Skripts in Einheiten je Check wurde diskutiert und vorerst verworfen (2026-12-07).
- **Erstellen bei Bedarf**, nicht auf Vorrat: Einheit und Fehlerlösung eines Checks entstehen, wenn ein Arbeitsblatt gebraucht wird (später per Skill), werden durchgesehen und bleiben im Repo.
- Alle Zahlen in Einheit und Fehlerlösung per Python nachrechnen.

## Umsetzung

Prototyp (2026-12-07):

- Layout `_layouts/arbeitsblatt.html` (eigenes A4-Druckmedium ohne App-Stylesheets; Kopf, Lernziel, Selbsteinschätzung, Lösungsblatt), `assets/css/arbeitsblatt.css`, `assets/js/arbeitsblatt.js` (setzt die deterministischen Bausteine ein, sammelt die Lösungen, setzt MathJax und Plotly-Graphen; Diagramme von Trainingsaufgaben über `aufgaben/runtime/task-visuals.js`).
- Platzhalter in der Einheit: `data-ab-beispiel`, `data-ab-training="auto"`, `data-ab-fehler` (optional `data-zusatz` als weiterer Auftrag), `data-ab-merkkasten` (optional `data-modus="uebersicht"`), `data-ab-test="auto"`; Lösungen der KI-Stellen als `.ab-loesung`.
- Einheiten und Fehlerlösungen in `lernbereiche/<gebiet>/<lb>/einheiten/` und `fehlerloesungen/`: Marktgleichgewicht – Grundlagen `01-…`, `03-…` (gemeinsamer Szenariotext `00-szenario.md`), LGS `02-…`, Zinseszins `01-…`, Hypothesentests `02-…`, ganzrationale ökonomische Funktionen `04-…`.
- Lösung der Trainingsaufgabe: Zahlen mit so vielen Nachkommastellen wie die Toleranz braucht (mindestens 2, dann „≈“), Tausendertrennung ab fünf Stellen.
- Satzfallen: Eine Markdown-Tabelle als letztes Element eines `markdown="1"`-Blocks braucht eine Leerzeile vor `</div>`, sonst setzt kramdown sie nicht. `<` in Formeln der JSON-Daten (Tipps, Testfragen, z. B. `p<p_0`) maskiert das JS.
- Verlinkung zum Testen: `arbeitsblaetter.json` (check_id → URL) und Eintrag „Arbeitsblatt (Test)“ im ⋮-Menü der Kompetenzliste (`assets/js/modules/kompetenzliste.js`); entfällt mit dem Aufräumen der Kompetenzliste.

Beobachtungen aus den Prototypen:

- **Selbstkontrolle:** Die Regel „Fragen 1, 3, 5, 7, 9“ trifft in Check 1 vier gleichartige Fragen („Welche Stelle des Graphen …?“), weil der Test dort paarweise aufgebaut ist (Stelle, dann Zahlenwert). Bessere Regel offen, z. B. nach verschiedenen Fehlvorstellungen in `fehler`.
- **Merkkasten:** In Check 1 wiederholt er, was Aufgabe 2 schon abfragt (Stelle im Graphen je Kennzahl).
- **Trainingsaufgabe mit Diagramm** (Check 1): Lösung bei Ableseaufgaben als „≈ Wert (Toleranz ±…)“.

Beobachtungen aus dem Probelauf (2026-12-08), Lücken der Regeln:

- **Auswahl der Trainingsaufgabe:** Die Regel misst die Ergebnisse, nicht den Rechenweg. Beim LGS sind alle Lösungen ganzzahlig, gewählt wird die erste Aufgabe, und deren Pivot $5$ erzwingt Brüche. Beim Zinseszins liefert der Export „5,00“; nachlaufende Nullen zählen deshalb nicht.
- **Szenario bei Beispiel im Leitszenario:** Das Beispiel der ganzrationalen ökonomischen Funktionen rechnet die Velotec-Zahlen des Skripts vollständig durch. Ein Szenario hätte das Musterbeispiel vorweggenommen; es entfällt dort. Die Regel sollte das nennen.
- **Ort der Widget-Druckvariante:** Laut Gerüst steht sie nach dem Musterbeispiel. Beim Zinseszins ist sie eine Herleitung (Zeitstrahl → $K_n=K_0\cdot q^n$) und gehörte didaktisch vor das Beispiel.
- **Mehrere Widget-Instanzen** (LGS: Grundfall und Zeilentausch): Die erste wurde Druckvariante, die zweite Sternchenaufgabe. Die Regel sagt nicht, ob jede Instanz eine Druckvariante braucht.
- **Langes Musterbeispiel:** Das Beispiel zu ganzrationalen Funktionen Check 4 (Polypol und Monopol) füllt gut zwei Seiten, das Blatt hat 7 Seiten plus 3 Seiten Lösungen.
- **Infotext und Merkkasten:** Beim Zinseszins (Umstellen je gesuchter Größe) und bei Check 4 (Konzept → Ansatz) steht im Infotext, was der Merkkasten abfragt; wie in Marktgleichgewicht Check 1.

## Offene Fragen

- **Merkkasten:** abfragen (Leerfelder, didaktisch wertvoller, aber nicht für jeden Tipp möglich und teils doppelt zu Aufgaben) oder Übersicht der Tipps (alle ausgefüllt, ohne Lernaufgabe). Beide Modi sind im Prototyp umgesetzt; ein Überarbeiten aller Tipps ist nicht vorgesehen.
- **Satz:** Druck-CSS aus dem Browser (heute) oder später LaTeX bzw. Paged.js für einen saubereren Satz (Seitenumbrüche, Lücken in Formeln).
- **QR-Code** zu Training oder Video im Fuß.
- **Lösung der Trainingsaufgabe** ohne Einheit („95“ statt „95 ME“), weil der Aufgaben-Export keine Einheiten enthält.
- **Skill** zum Erzeugen von Einheit und Fehlerlösung (eigener Skill oder Teil von `/lernbereich-erstellen`) und Prüfskript (alle Bausteine vorhanden, Pflicht-Druckvariante bei Widgets, Zahlen).
- **Probelauf-Lücken** (siehe Beobachtungen): Auswahlregel der Trainingsaufgabe am Rechenweg statt am Ergebnis; Szenario entfällt, wenn das Beispiel das Leitszenario durchrechnet; Widget-Druckvariante vor dem Musterbeispiel zulassen; Druckvariante je Widget-Instanz oder je Widget; Teil eines langen Beispiels auswählen.
- **Veralten des Infotexts**, wenn sich der Check-Abschnitt im Skript ändert (z. B. Hash des Abschnitts in der Einheit, Prüfskript meldet).
