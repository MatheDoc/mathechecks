# Arbeitsblatt (`arbeitsblatt`)

## Dokumentstatus

Stand 2026-12-10. Format-Dokument zum Zielbild in `../lernformate.md` (Format-Art Dokument). Dort steht, was für alle Formate gilt; hier steht nur, was das Arbeitsblatt ausmacht. Abschnitt **Offene Fragen** ist Diskussionsgrundlage, nicht entschieden.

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
- **Steigende Schwierigkeit** (bestätigt nach der Erprobung, 2026-12-10): leichte Verständnis- bzw. Orientierungsfrage zu Beginn (ähnlich der Idee im Warm-Up), dann das Musterbeispiel, dann Aufgaben mit Hilfen (ähnlich dem Mitmachen im Warm-Up), dann eine klassische Aufgabe ohne Hilfe, zum Abschluss Fehler finden und Sternchenaufgabe.
- **Kognitive Aktivierung statt Beschäftigung:** begründen, Fehler finden, Darstellungen wechseln (Graph ↔ Rechnung ↔ Sprache), Vermutungen prüfen. Keine Lückentexte, die man durch Abschreiben aus dem Text darüber füllt.
- **Lösungsbeispiel mit Fading:** vollständig gelöst (Musterbeispiel) → teilweise gelöst → selbst gelöst (Trainingsaufgabe).
- **Abwechslungsreiche Aufgaben**, keine Reihen gleicher Aufgaben; Operatoren wie im Abitur.
- **Differenzierung:** Grundanforderung für alle, Sternchenaufgabe für Schnelle.
- **Selbstkontrolle:** Lösungsblatt und Ankreuzfragen (Abschlusscheck).
- **Gestaltung:** wenig Text, klare Aufträge, Schreibraum (Karo) dort, wo gerechnet wird, wiederkehrende Elemente sehen immer gleich aus.

## Gerüst

Jedes Arbeitsblatt hat denselben Aufbau. Bausteine sind entweder **deterministisch** (aus vorhandenen Daten, ohne Autor) oder **KI-Stellen** (einmal je Check von KI nach den Regeln unten erzeugt, durchgesehen, im Repo abgelegt). Optionale Bausteine entfallen ohne Lücke.

| # | Baustein | Art | Quelle |
|---|---|---|---|
| 1 | Kopf: Lernbereich, Check-Nummer, Name, Datum | deterministisch | `checks.json` |
| 2 | Titel des Checks | deterministisch | Front Matter der Einheit (`title`) |
| 3 | Lernziel („Ich kann …“) | deterministisch | `checks.json` |
| 4 | Szenario oder Einstieg | KI-Stelle | Skript-Einführung, Einheit |
| 5 | Verständnisfrage | KI-Stelle | Einheit |
| 6 | Infotext, ggf. mit Graph | KI-Stelle | verdichtet aus dem Check-Abschnitt des Skripts |
| 6a | Erarbeitungsaufgabe (optional, z. B. Druckvariante eines Widgets) | KI-Stelle | Einheit |
| 7 | Musterbeispiel | deterministisch | `beispiele/<NN>-<sammlung>.md` |
| 8 | Hinführende Aufgaben (1–3) | KI-Stelle | Einheit |
| 9 | Trainingsaufgabe | deterministisch | Aufgaben-Export |
| 10 | Fehler finden | deterministisch (Inhalt einmal KI-erstellt) | `fehlerloesungen/<NN>-<sammlung>.md` |
| 11 | Sternchenaufgabe | KI-Stelle | Einheit |
| 12 | Merkkasten | deterministisch | Tipps in `checks.json` |
| 13 | Abschlusscheck (5 Fragen) | deterministisch | Test |
| – | Lösungsblatt | deterministisch | gesammelt aus allen Bausteinen |

Grundsatz der Reihenfolge: Input (Infotext, Erarbeitung) steht vor dem Musterbeispiel. Nach dem Musterbeispiel folgt kein größerer Input mehr, nur Üben, Anwenden und Sichern.

Der Titel steht in der Einheit, weil `Schlagwort` für Dateinamen und Videotitel gekürzt sein darf (z. B. „Angebots- und Nachfrageübersch.“).

## Regeln je Baustein

### Szenario oder Einstieg (4)

- Das Blatt ist ein für sich verständliches Material und beginnt nie unvermittelt mit einer Aufgabe. Baustein 4 holt den Lernenden ab: ein Szenario oder, bei innermathematischen Checks (z. B. Gauß-Algorithmus, Zinseszinsformel umstellen), ein **Einstieg** im selben Kasten.
- Einstieg: 3–5 Sätze. Worum geht es, woran knüpft das Blatt an (Begriff und Verfahren aus früheren Checks, gern an einem kleinen Beispiel aus dem Skript), was lernt man auf dem Blatt. Kein Stoff des Checks selbst.
- Abkürzungen und Symbole werden bei der ersten Verwendung auf dem Blatt eingeführt („lineares Gleichungssystem (kurz LGS)“), auch wenn das Skript sie früher einführt.
- Mit Szenario: Kontext, Funktionen bzw. Größen und deren Bedeutung, knapp (Kasten, höchstens eine kleine Tabelle). Grundlage ist das Leitszenario der Skript-Einführung.
- Zweck: den Lernenden abholen, damit klar ist, worum es geht (Kontext, Größen). Das gilt auch, wenn das Musterbeispiel mit den Zahlen des Leitszenarios rechnet. Keine Leitfrage am Ende, die das Blatt nicht gleich danach beantwortet; eine Frage gehört in die Verständnisfrage (5).
- **Keine Ergebnisse, die der Check oder sein Musterbeispiel erst berechnet.** Was ein Check aus früheren Checks voraussetzt, nennt das Szenario des Checks als Kontrollwert („Zur Kontrolle: Im Marktgleichgewicht werden 2 000 Helme zu je 120 € verkauft.“), wie im Abitur. Deshalb steht das Szenario je Check in der Einheit; ein gemeinsamer Text je Lernbereich darf eingebunden und ergänzt werden.

### Verständnisfrage (5)

- Eine kurze Frage zum Szenario oder zum Thema, die vor dem Infotext zum Nachdenken bringt: Vermutung („Was vermutest du …?“), Einschätzung oder Prüfaussage („Stimmt das?“), gern zum Ankreuzen mit kurzer Begründung.
- Wird im Infotext oder im Musterbeispiel aufgelöst. Quelle sind oft die Denkanstöße und Prüfaussagen des Skripts.
- Leicht und ohne Stoff des Checks beantwortbar: mit Alltagswissen, dem Szenario oder Inhalten früherer Checks. Sie setzt keine Begriffe voraus, die erst der Infotext einführt (Gegenbeispiel: „Wo liegt die Gewinnschwelle?“ vor der Vorstellung der Kennzahlen).

### Infotext (6)

- 3–6 Sätze, verdichtet aus dem Check-Abschnitt des Skripts, möglichst mit dessen Formulierungen, Begriffen und Bezeichnungen. Kein neuer Stoff.
- Darf eine Liste oder kleine Tabelle und einen Graphen (`graph.html`) enthalten. Kein Rechenweg (der steht im Musterbeispiel).
- Begriffe und Symbole, die der Check-Abschnitt aus der Skript-Einführung oder einem früheren Themenblock übernimmt, ohne sie zu erklären, stellt der Infotext kurz vor (z. B. die ökonomischen Kennzahlen mit Symbol und Bedeutung, bevor sie mathematischen Konzepten zugeordnet werden). Das Blatt steht für sich, die Einführung des Skripts liegt nicht vor.
- Ein Widget des Abschnitts erscheint hier höchstens als Graph seiner Starteinstellung; der Arbeitsauftrag dazu wird eine Druckvariante (siehe 6a und 8).

### Erarbeitungsaufgabe (6a)

- Optional, direkt nach dem Infotext und vor dem Musterbeispiel: eine Aufgabe, mit der ein Zusammenhang erarbeitet wird (Herleitung, Muster entdecken), z. B. die Druckvariante eines Widgets, dessen Arbeitsauftrag eine Herleitung ist (Zinseszins: Kapital Jahr für Jahr → $K_n=K_0\cdot q^n$).

### Hinführende Aufgaben (8)

1–3 Aufgaben zwischen Musterbeispiel und Trainingsaufgabe, nach dem Fading-Prinzip. Typen:

- **Teilweise gelöst:** Variante des Musterbeispiels oder Aufgabe zum Szenario mit Lücken im Lösungsweg.
- **Selbsterklärung:** Frage zum Musterbeispiel („Warum wird hier …?“).
- **Druckvariante eines Widgets (Pflicht, wenn der Check-Abschnitt ein Widget hat):** Aus dem Arbeitsauftrag („Schiebe …, wann …?“) wird eine Aufgabe auf Papier: einzeichnen, ablesen, begründen. Diagramm zum Einzeichnen groß und mit Gitter. Erarbeitet sie einen Zusammenhang, steht sie als 6a vor dem Musterbeispiel, sonst hier. Pflicht ist eine Druckvariante je Widget, nicht je Instanz. Mehrere verschiedene Widgets sind erlaubt, wenn sie Verschiedenes zeigen; eine weitere Instanz desselben Widgets mit anderer Voreinstellung braucht keine eigene Druckvariante (darf aber z. B. die Sternchenaufgabe liefern).
- **Darstellungswechsel:** z. B. Ergebnis im Graphen zeigen, Rechnung in Worten deuten.

Mindestens eine Aufgabe verlangt eine Begründung. Die Aufgaben führen auf den Typ der Trainingsaufgabe hin, nicht auf deren konkrete Zahlen.

### Trainingsaufgabe (9)

- In der Regel **zwei Aufgaben** aus dem Pool des Checks, ohne Anpassung, jede als eigene nummerierte Aufgabe; bei sehr langen Aufgaben eine, bei sehr kurzen bis zu drei. Die Aufgaben steigen in der Schwierigkeit, wie die Aufgabenblöcke des Integral-Blatts (siehe **Erprobung**): erst eine mit handlichen Zahlen (z. B. LGS mit Koeffizient 1 vor $x_1$), dann eine schwierigere (entschieden 2026-12-10).
- Lückentext-Felder werden Antwortkästchen (Auswahl) oder Karofläche (Zahl); Hinweis „mit vollständigem Rechenweg“. Verlangt die schwierigere Aufgabe einen Schritt, den das Blatt noch nicht gezeigt hat, steht ein kurzer Hinweis davor (z. B. Vielfache beider Zeilen abziehen).
- Auswahl: Die Einheit nennt die Aufgaben mit ihrem Index im Pool (`data-ab-training="6"`), weil nur sie die Schwierigkeit einschätzt. `auto` (glatteste Ergebnisse, bei Gleichstand die erste) bleibt für eine einzelne Aufgabe ohne Stufung. Unrunde Zwischenrechnungen sind hinzunehmen (2026-12-08). Wird der Pool neu erzeugt, die Auswahl prüfen.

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

- Übersicht der Tipps des Checks (Cue | Response), keine Aufgabe und nichts im Lösungsblatt (entschieden 2026-12-08). Steht nach dem Üben und sichert die Kernpunkte stichpunktartig.
- Überschneidungen mit dem Infotext sind gewollt: Der Merkkasten fasst zusammen, was der Infotext erklärt.

### Abschlusscheck (13)

- 5 der 10 Test-Fragen zum Ankreuzen, Auswahl per Regel: Fragen 1, 3, 5, 7, 9 (über die Progression verteilt). Antwortreihenfolge fest gemischt, damit Blatt und Lösungsblatt zusammenpassen.
- Keine Selbsteinschätzung auf dem Blatt (entschieden 2026-12-10): Am Ende eines Arbeitsblatts wirkt sie verloren. Ihr Platz ist später „Meine Checks“, wenn Dashboard und Kompetenzliste umgestellt sind. Das Lernziel oben bleibt.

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

- **Lücken zum Ausfüllen** müssen Handschrift fassen, die größer ist als Druckschrift. In Formeln immer `\luecke[Breite]` (MathJax-Makro im Layout, Standard 4 cm), nie `\underline{\hspace{…}}`: Eine unsichtbare Stütze gibt der Lücke Schreibhöhe und lässt Wurzeln, Klammern und Zeilenabstand mitwachsen. Breite etwa 5 mm je erwartetem Zeichen, mindestens 15 mm (Matrixeintrag wie „−12“), Term mit mehreren Gliedern 5 cm. Im Text `<span class="ab-luecke"></span>` (7 mm hoch, mindestens 30 mm breit).

- **Tabellen zum Ausfüllen** (`{: .ab-ausfuelltabelle}`): erste Spalte vorgegeben, die übrigen zum Eintragen; die Spalten haben feste, gleiche Breiten. Einträge so planen, dass sie handschriftlich in eine Spalte passen.
- **Rechnungen mit mehreren Matrizen oder Schritten** (Gauß-Algorithmus, Fehler finden mit Korrektur): je Matrix etwa zwei Zeilen zusätzlich; eine Zusatzaufgabe desselben Rechentyps bekommt so viel Raum wie die Trainingsaufgabe.

- **Deterministische Bausteine** schätzen selbst: Trainingsaufgabe je Teilaufgabe 0 (Auswahl), 1 (Ablesen, erkennbar an Diagramm und Toleranz ≥ 0,5; eine große Toleranz allein kann relativ sein, z. B. bei Geldbeträgen) oder 4 (Rechnen); Fehler finden 6. Für lange Rechnungen (Gauß-Algorithmus, Hypothesentest) reicht die Schätzung nicht, dort überschreibt die Einheit (LGS 12, Hypothesentest 7). Die Einheit kann das überschreiben, weil nur sie den Rechenweg kennt: `data-raum="0,6"` (je Teilaufgabe) bei der Trainingsaufgabe, `data-raum="7"` bei Fehler finden.

### Lösungsblatt

- Sammelt die Lösungen aller Bausteine in der Reihenfolge des Blatts: Verständnisfrage, hinführende Aufgaben, Trainingsaufgabe (Ergebnisse), Fehler finden (Auflösung), Sternchenaufgabe, Abschlusscheck (Buchstaben).
- Lösungen der KI-Stellen stehen in der Einheit direkt bei der Aufgabe (`<div class="ab-loesung" data-titel="…">`) und werden beim Aufbau ins Lösungsblatt verschoben.
- Rechnungen zeigen gerundete Zwischenergebnisse, damit Lernende einzelne Schritte nachvollziehen können; jede Zeile muss mit den angegebenen Zahlen nachrechenbar sein (Regel in `docs/inhalte.md`, entschieden 2026-12-08).

## Ablage und Erstellung

- **Einheit:** `lernbereiche/<gebiet>/<lb>/einheiten/<NN>-<sammlung>.md` (Dateiname wie bei den Beispielen), `layout: arbeitsblatt`, Front Matter mit `title` und `check_id`. Enthält nur die KI-Stellen (4, 5, 6, 6a, 8, 11) und Platzhalter für die deterministischen Bausteine.
- **Fehlerlösung:** `lernbereiche/<gebiet>/<lb>/fehlerloesungen/<NN>-<sammlung>.md` (siehe 10).
- **Skript bleibt Quelle.** Die Einheit ist ein abgeleitetes Produkt mit eigener Didaktik, kein umsortiertes Skript. Ein Umbau des Skripts in Einheiten je Check wurde diskutiert und vorerst verworfen (2026-12-07).
- **Erstellen bei Bedarf**, nicht auf Vorrat: Einheit und Fehlerlösung eines Checks entstehen, wenn ein Arbeitsblatt gebraucht wird, werden durchgesehen und bleiben im Repo.
- **Skill** `/arbeitsblatt-erstellen` (`.claude/skills/arbeitsblatt-erstellen/`): Ablauf für neue Blätter und gezielte Änderungen, Render-Skript `scripts/render.py` (PDF, Übersichtsbild, Material für die Prüfung) und die Aufträge der unabhängigen Prüfung (`pruefauftrag-fachlich.md`, `pruefauftrag-satz.md`).
- **Unabhängige Prüfung:** Eine frische Instanz ohne Erstellungskontext prüft Seitenbilder und Text samt Lösungsblatt und berichtet nur. Erprobt an den sechs Prototypen (2026-12-08): Die erste Runde fand Fehler, die beim Erstellen übersehen wurden, darunter Rundungen, zu schmale Lücken, Auftrag ohne Vorbereitung und Umbrüche. Offene Befunde je Blatt stehen in `arbeitsblatt-pruefberichte/`.
- Alle Zahlen in Einheit und Fehlerlösung per Python nachrechnen.

## Umsetzung

Prototyp (2026-12-07):

- Layout `_layouts/arbeitsblatt.html` (eigenes A4-Druckmedium ohne App-Stylesheets; Kopf mit kleinem Logo in der Kopfzeile, Lernziel, Lösungsblatt; keine Fußzeile und keine Sozialform-Angaben, entschieden 2026-12-10), `assets/css/arbeitsblatt.css`, `assets/js/arbeitsblatt.js` (setzt die deterministischen Bausteine ein, sammelt die Lösungen, setzt MathJax und Plotly-Graphen; Diagramme von Trainingsaufgaben über `aufgaben/runtime/task-visuals.js`).
- Platzhalter in der Einheit: `data-ab-beispiel`, `data-ab-training="auto"`, `data-ab-fehler` (optional `data-zusatz` als weiterer Auftrag), `data-ab-merkkasten`, `data-ab-test="auto"`; Lösungen der KI-Stellen als `.ab-loesung`.
- Einheiten und Fehlerlösungen in `lernbereiche/<gebiet>/<lb>/einheiten/` und `fehlerloesungen/`: Marktgleichgewicht – Grundlagen `01-…`, `03-…` (gemeinsamer Szenariotext `00-szenario.md`), LGS `02-…`, Zinseszins `01-…`, Hypothesentests `02-…`, ganzrationale ökonomische Funktionen `04-…`.
- **Seitenumbrüche** (`mitFolgendemZusammenhalten` in `arbeitsblatt.js`): Chromium beachtet `break-after: avoid` nicht zuverlässig. Überleitungen (Überschriften, fette Zwischenzeilen, Sätze mit „:“, kurzer Auftrag unter einer Überschrift, Stichpunkt-Kopf, alles vor den Teilaufgaben einer Trainingsaufgabe) reservieren deshalb unsichtbar die Höhe ihres Folgeblocks (`.ab-ueberleitung::after` mit negativem Rand), in Ketten samt dessen Reserve; Inhalt höchstens 60 mm, kurze Listen ganz, lange bis zum ersten Eintrag, Diagramme mit Zuschlag. Trainingsaufgabe und Abschlusscheck bleiben ungeteilt, wenn sie auf eine Seite passen, sonst brechen sie zwischen Teilaufgaben um.
- **Seitenzahlen** über ein Randfeld in `@page` (`@bottom-center`, „1 / 8“). Die Kopfzeile des Browsers (Datum, Titel) erscheint nur, wo oben Platz für sie ist: Chrome prüft die erste Seite, Edge jede Seite. Deshalb haben alle Seiten oben keinen Rand (`@page`, `margin-top: 0`); den Abstand gibt der Innenabstand von `.ab-blatt`, der sich mit `box-decoration-break: clone` auf jeder Seite wiederholt. Optimiert wird nur für den Druck aus Chromium (Chrome, Edge); die Lehrkraft erzeugt das PDF im Browser, andere Browser werden nicht eigens gepflegt (2026-12-10).
- **Lösungen beim Austeilen:** Das Lösungsblatt beginnt auf einer neuen Seite, aber nicht sicher auf einer Vorderseite (`break-before: right` beachtet Chromium nicht). Zum Austeilen Blatt ohne Lösungen drucken (Schalter „Lösungen“) und die Lösungen getrennt.
- Lösung der Trainingsaufgabe: Zahlen mit so vielen Nachkommastellen wie die Toleranz braucht (mindestens 2, dann „≈“), Tausendertrennung ab fünf Stellen.
- Satzfallen: Eine Markdown-Tabelle als letztes Element eines `markdown="1"`-Blocks braucht eine Leerzeile vor `</div>`, sonst setzt kramdown sie nicht. `<` in Formeln der JSON-Daten (Tipps, Testfragen, z. B. `p<p_0`) maskiert das JS.
- Verlinkung zum Testen: `arbeitsblaetter.json` (check_id → URL) und Eintrag „Arbeitsblatt (Test)“ im ⋮-Menü der Kompetenzliste (`assets/js/modules/kompetenzliste.js`); entfällt mit dem Aufräumen der Kompetenzliste.

Beobachtungen aus den Prototypen:

- **Abschlusscheck:** Die Regel „Fragen 1, 3, 5, 7, 9“ trifft in Check 1 vier gleichartige Fragen („Welche Stelle des Graphen …?“), weil der Test dort paarweise aufgebaut ist (Stelle, dann Zahlenwert). Bessere Regel offen, z. B. nach verschiedenen Fehlvorstellungen in `fehler`.
- **Trainingsaufgabe mit Diagramm** (Check 1): Lösung bei Ableseaufgaben als „≈ Wert“, ohne Toleranzangabe (entschieden 2026-12-08).

Beobachtungen aus dem Probelauf (2026-12-08), mit Entscheidungen vom selben Tag eingearbeitet (Szenario, Erarbeitungsaufgabe 6a, Widgets, Auswahl der Trainingsaufgabe, Merkkasten):

- **Langes Musterbeispiel:** Das Beispiel zu ganzrationalen Funktionen Check 4 (Polypol und Monopol) füllt gut zwei Seiten, das Blatt hat 7 Seiten plus 3 Seiten Lösungen. Noch offen.
- **Auftrag passt nicht zum Material:** Im Entwurf zum Zinseszins hieß es „Ergänze den Zeitstrahl“, gedruckt war eine Tabelle. Solche Fehler fallen beim Schreiben nicht auf, siehe Prüfung in den offenen Fragen.

## Erprobung im Unterricht

- **Integralrechnung, Flächeninhalte (2026-12-10):** Arbeitsblatt `docs/integral/flaecheninhalte.md`, außerhalb von MatheChecks und nicht nach dem Gerüst oben erstellt. Stunde klassisch: Input durch die Lehrkraft, danach Bearbeitung des Blatts. Rückmeldung der Klasse: „sehr, sehr gute Stunde“ und „sehr gutes Arbeitsmaterial“. Aufbau des Blatts: Satz mit Skizze, Vier-Schritte-Schema, Hinweis zur Klammer um $F(a)$; vier Musterbeispiele mit Graph, die je einen Fall zeigen (oberhalb, unterhalb, Aufhebung durch Symmetrie, gemischt); fünf Aufgabenblöcke mit wechselnden Anforderungen (rechnen, Vorzeichen deuten, ohne Rechnung begründen, Fehler finden, Grenze bzw. Parameter bestimmen); Lösungen am Ende. Lernziel, Abschlusscheck, Selbsteinschätzung, hinführende Aufgaben und Sternchenaufgabe hat es nicht. Die Rückmeldung bezieht sich auf Stunde und Blatt zusammen, deshalb lässt sie sich nicht allein dem Blatt zuschreiben.

## Offene Fragen

- **Einsatz nach Lehrerinput:** Das Gerüst ist auf ein Blatt angelegt, das den Input selbst liefert (Infotext, Erarbeitung). Das gut bewertete Integral-Blatt (siehe **Erprobung**) setzt den Input voraus, zeigt mehrere Musterbeispiele, die nach Fällen gestuft sind, und hat mehr Übungsraum. Offen: Variante für den Einsatz nach Lehrerinput, oder das Gerüst um mehrere gestufte Musterbeispiele erweitern.

- **Satz:** Druck-CSS aus dem Browser (heute) oder später LaTeX bzw. Paged.js für einen saubereren Satz (Seitenumbrüche, Lücken in Formeln).
- **QR-Code** zu Training oder Video im Fuß.
- **Lösung der Trainingsaufgabe** ohne Einheit („95“ statt „95 ME“), weil der Aufgaben-Export keine Einheiten enthält.
- **Prüfskript** (alle Bausteine vorhanden, Pflicht-Druckvariante bei Widgets) zusätzlich zur Prüfung durch eine zweite Instanz.
- **Langes Musterbeispiel:** alle Teilaufgaben durchgerechnet zeigen (heute) oder einen Teil auswählen.
- **Veralten des Infotexts**, wenn sich der Check-Abschnitt im Skript ändert (z. B. Hash des Abschnitts in der Einheit, Prüfskript meldet).
