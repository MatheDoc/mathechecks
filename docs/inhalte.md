# Inhaltsstandards: Checks, Skript, Beispiele, Tipps

Verbindliche Ziele für die Inhalte eines Lernbereichs. Wo was liegt: `datenmodell.md`. Ablauf: Skill `lernbereich-erstellen`.

**Leitziel:** Ein Lernbereich bereitet auf die Abituraufgaben seines Themas vor. Checks, Skript, Beispiele, Training und Test dienen diesem Ziel.


## Abitur-Bezug

- Quelle: `muster-pruefungen/abitur/pruefungen-md/_themen.json`, Schlüssel = Lernbereich-Slug. Jede Teilaufgabe verweist per `datei` auf die Prüfungsdatei mit Aufgabe und Erwartungshorizont. Der Ordner ist gitignored, also Dateien direkt per Pfad lesen.
- Jeder im Abitur verlangte Aufgabentyp des Themas ist durch einen Check abgedeckt.
- Checks sind didaktische Einheiten, kein Abbild einzelner Abituraufgaben. Einführende und weiterführende Checks sind erlaubt.
- Sachkontexte, Einheiten, Bezeichnungen, Funktionstypen und Operatoren orientieren sich am Abitur.
- Aufgabentypen, die zu einem anderen Thema gehören (z. B. Regression, Funktionenscharen ohne ökonomischen Bezug), werden nicht aufgenommen, sondern im Chat gemeldet. Parameter in ökonomischen Funktionen gehören zum jeweiligen Lernbereich.
- Inhalte, die im Abitur nicht vorkommen, nur aufnehmen, wenn sie das Verständnis tragen, und knapp halten.


## Checks (`_data/checks.json`)

- Ein Check = eine überprüfbare Kompetenz. `Ich kann …` endet mit einem Verb.
- Reihenfolge (`Nummer`) = didaktische Progression, z. B. graphisch → rechnerisch.
- Pro Check gibt es genau eine Aufgabensammlung, ein Beispiel, einen Test und einen Abschnitt mit Check-Anker im Skript.
- `check_id` ist der Primärschlüssel für Nutzerfortschritt. Checks umnummerieren, löschen oder umdeuten nur nach Rückfrage.
- Werden Checks umnummeriert, gestrichen oder zusammengelegt, braucht es eine Supabase-Migration, die die Nutzerdaten umschlüsselt (Vorlage: `supabase/migrations/20261127120000_rentenrechnung_check_03_streichen.sql`; Zusammenlegen: `20261126140000_binomialverteilung_checks_zusammenlegen.sql`). Die Abschnitte zu Retention-Ausschlüssen und Lernkarten (`user_retention_*`, `*_flashcard_*`) aus den Vorlagen weglassen: Diese Tabellen gibt es seit `20261213120000_flashcards_und_retention_entfernen.sql` nicht mehr.


## Skript (`skript.md`)

**Rolle des Skripttexts:** Der Text zwischen den Check-Ankern führt durch das Thema. Er erklärt, motiviert, bettet Widgets ein und benennt typische Fehler. Konkrete Rechenwege stehen in den Beispielen; das Beispiel eines Checks erscheint im Skript am Check-Anker. Abrufhilfen (Tipps) und Übung (Aufgaben) gehören nicht ins Skript, sondern zu den Aufgaben und in die Lernformate.

- **Einstieg und Szenario:** Die Einführung beschreibt ein konkretes Szenario mit Zahlen und nutzt es sofort für den ersten Begriff. Am besten beginnt es mit einer Frage oder Entscheidung aus dem Sachkontext, auf die der eingeführte Begriff die Antwort ist. Keine Eingangsfrage, die erst am Ende aufgelöst wird.
  - Leitszenario (Standard): Die Check-Abschnitte greifen das Szenario der Einführung auf, mit neuen Teilfragen und Werten. So steht in der Einführung allgemein, worum es geht, und im Check-Abschnitt das Spezifische (z. B. Produktlebenszyklus, Hypothesentests, Finanzmathematik).
  - Wo ein Szenario nicht durch alle Checks trägt (eher innermathematische Lernbereiche wie lineare oder quadratische Funktionen), darf ein Check-Abschnitt ein eigenes kurzes Beispiel einführen; die Einführung beschreibt dann das gemeinsame Thema.
- **Zahlen im Szenario:** plausibel. Keine zufälligen Übereinstimmungen von Größen, die im Allgemeinen verschieden sind (z. B. Startwert = Grenzwert).
- **Pro Check ein Abschnitt:** Idee, Bedeutung im Sachzusammenhang, Sonderfälle und typische Fehler werden erklärt, bevor der Check-Anker folgt. Ein Abschnitt besteht nie nur aus Anker oder Tabelle. Gliederung: Unterabschnitt „Gliederung nach Checks“.
- **Rechnen:** Vollständige Rechenwege gehören ins Beispiel. Der Skripttext rechnet nicht vor, was das Beispiel des Checks gleich danach vorführt. Er nutzt das Szenario für Bedeutung, Graph, Sonderfälle und typische Fehler und nennt höchstens einzelne Ergebnisse, wenn sie einen Zusammenhang zeigen (z. B. Schätzwert und exakter Wert).
- **Denkanstöße:** Vor einer Erklärung darf eine kurze Vorhersage- oder Prüffrage stehen („Was schätzt du …?“). Sie wird im direkt folgenden Absatz aufgelöst.
- **Typische Fehler:** gern als Aussage zum Prüfen formulieren („‚…‘ Stimmt das?“) und sofort auflösen, sonst als knappe Liste.
- **Abiturbezug:** Das Skript bereitet auf die Aufgabentypen vor, ohne darauf zu verweisen. Keine Floskeln wie „Im Abitur …“ oder „Das kommt oft dran“.
- **Formeln** mit Worten begleiten: Was bedeutet jeder Term, was sagt das Ergebnis?
- **Aufwand verhältnismäßig:** Selten verlangte Teilfragen bekommen keinen langen Spezialabschnitt. Alltagsbezüge höchstens ein Satz.
- **LLM-tauglich:** explizite Bezüge, keine vagen Verweise wie „siehe oben“.
- **Graphen:** `{% include graph.html … %}`. Gestrichelte Linien (z. B. Asymptoten) über `"dash":"dash"`. Das Gitter wird nicht von Hand gesetzt (siehe nächster Punkt). Steigungsdreiecke über `steigungsdreiecke='[{"x":0,"y":1,"dx":2,"dy":4}]'` (von $(x\mid y)$ waagerecht um `dx`, dann senkrecht um `dy`, Katheten mit „Δx = …“ und „Δy = …“ beschriftet; eigene Texte mit `dxLabel`/`dyLabel`). Flächeninhalte werden mit Rechtecken (oder Dreiecken, Trapezen) abgeschätzt, nicht durch Kästchenzählen.
- **Gitter** (entschieden 2026-12-23): Eine Regel für Skript, Beispiele, Training, Warm-Up und Arbeitsblatt. `plotlyRender` (`gitterSchritt` in `assets/js/visuals/plotly-defaults.js`) wählt die Schrittweite 1, 2 oder 5 (mal Zehnerpotenz) allein aus dem Wertebereich, etwa 5 bis 11 Schritte je Achse, in schmalen Diagrammen (Handy) auf der x-Achse weniger. Abzulesende Werte müssen nicht auf Gitterlinien liegen, Schätzen zwischen den Linien gehört zur Kompetenz; Lösungen schreiben trotzdem „=“, nicht „≈“. Eine eigene Schrittweite (`xdtick`/`ydtick` im Include, `xSchritt`/`ySchritt` im Warm-Up, `dtick` in Generatoren) nur mit fachlichem Grund:
  - 1er-Gitter in innermathematischen Koordinatensystemen, wenn Gitterpunkte gebraucht werden (Steigungsdreieck, Gleichung aus dem Graphen, ganzzahlige Stellen),
  - Aufgaben, in denen nach dem Wert eines Kästchens gefragt oder mit festen Streifenbreiten gearbeitet wird,
  - Achsen ohne Skalierung (Schrittweite größer als der Bereich, z. B. `xdtick=1000`),
  - Histogramme der Binomialverteilung auf dem Arbeitsblatt (`docs/arbeitsblatt.md`).
- **Widgets** einsetzen, wenn Interaktion einen Zusammenhang erfahrbar macht (Parameter, Fläche, Wertetabelle). Sie werden im Text vorbereitet und mit einem konkreten Arbeitsauftrag eingebettet („Schiebe … Wann …? Warum …?“). Die Beobachtung wird danach im Text eingeordnet. Technik: `docs/widgets.md`.
- **Check-Anker:** `{% include check-anker.html nummer="N" %}` blendet das Beispiel des Checks ein. Links auf den Check (`#check-N`) springen zum Anfang seines Abschnitts. Der Skripttext muss zum Beispiel passen.
- **Beispiele im Text:** keine eigenen `Beispiel`-Abschnitte mit Rechenweg; das Beispiel des Checks kommt über den Anker.

### Gliederung nach Checks

Ein Check ist systemweit eine didaktische Einheit; im Skript entspricht ihm genau ein `###`-Abschnitt. Formate wie Skript lernen und Arbeitsblatt schneiden das Skript daran entlang. Die Gliederung ergibt sich allein aus Überschriften und Check-Ankern, ohne weitere Marker.

| Element | Form | Anker |
|---|---|---|
| Seitentitel | ein `#` ganz oben | – |
| Einführung | verbindlich, erster `##`-Abschnitt, ohne `###` | – |
| Themenblock | `##`, enthält einen oder mehrere `###`-Abschnitte (Checks, Exkurse) | – |
| Check-Abschnitt | `###`, genau ein Check | endet mit seinem Anker |
| Exkurs | `### Exkurs: …` in einem Themenblock | – |

- **Check-Abschnitt:** reicht von der `###`-Überschrift bis einschließlich Anker. Der Anker ist sein letztes Element; danach folgt eine Überschrift oder das Seitenende.
  - Die Überschrift öffnet den Check und benennt seinen Inhalt; der Anker schließt ihn ab, ordnet ihn der `Nummer` zu und blendet das Beispiel ein. Sprungziel von `#check-N` ist die Überschrift.
  - Jeder Check hat genau einen Abschnitt, die Abschnitte folgen der `Nummer`.
  - Anker stehen nur am Ende von Check-Abschnitten, nie in Einführung, Blockeinleitung oder Exkurs.
- **Themenblock:** Der Text zwischen `##` und dem ersten `###` ist eine kurze Hinführung (1–3 Sätze). Was ein Check braucht, steht in seinem `###`, denn Formate zeigen die Blockeinleitung nicht immer. Ein Block mit nur einem Check ist erlaubt, auch wenn es formal wirkt.
- **Einführung:** führt Thema und Szenario ein (siehe Einstieg und Szenario). Formate zeigen sie vor dem ersten Check; was einzelne Checks herauslöst, stellt sie voran (das Arbeitsblatt in einer je Check angepassten Kurzfassung, siehe `arbeitsblatt.md`). Check-Abschnitte dürfen sie voraussetzen.
- **Exkurs:** Inhalt ohne eigenen Check (Hintergrund, Herleitung, Überblick, Weiterführendes), knapp. Steht zwischen zwei Check-Abschnitten oder am Ende eines Blocks, nie mitten in einem Check. Reicht bis zur nächsten Überschrift. Kein Check-Abschnitt setzt einen Exkurs voraus; Formate dürfen ihn überspringen und können ihn am Präfix „Exkurs:“ erkennen und optisch absetzen. Ein Block darf nur aus Exkursen bestehen (z. B. am Ende des Skripts).
- **Keine weiteren Ebenen:** kein `####`, keine `###` ohne Anker außer Exkursen. Innerhalb eines Check-Abschnitts gliedern fettgedruckte Einstiege (`**Sonderfall:** …`).
- **Eigenständigkeit:** Ein Check-Abschnitt setzt die Begriffe und Methoden der Einführung und früherer Checks voraus, nicht aber deren Text. Er knüpft mit einem Satz an das Szenario an und nennt die Werte und Bezeichnungen, die er benutzt, selbst. Bezüge auf frühere Checks über den Begriff, nicht über die Lage („oben“, „im vorigen Abschnitt“). Eigene, vollständig eigenständige Fassungen je Check werden nicht geschrieben.
- **Vorbereitung auf die Aktivitäten:** Formate kombinieren den Check-Abschnitt mit Beispiel, Tipps, Training, Test und Recall des Checks, in statischen Formaten (Arbeitsblatt) auch mit einer Übung aus den Tipps (z. B. Lückentext zu Cue und Response). Der Abschnitt bereitet darauf vor, ohne auf die Aktivitäten zu verweisen: Was Tipps, Aufgaben und Testfragen des Checks voraussetzen, ist hier (oder in der Einführung und früheren Checks) erklärt, mit denselben Begriffen und Bezeichnungen.
- **Widgets:** stehen im Check-Abschnitt, für den sie am meisten leisten. Ein späterer Check-Abschnitt darf dasselbe Widget erneut einbinden, mit eigener `id`, eigener Voreinstellung und eigenem Arbeitsauftrag, sofern das Widget mehrere Instanzen unterstützt (`docs/widgets.md`). Kein Verweis auf ein Widget in einem anderen Abschnitt. Widgets stehen nicht in Blockeinleitungen.
- **Umfang:** Richtwert 3–6 Minuten Lesezeit je Check-Abschnitt ohne Beispiel, abhängig vom Umfang des Checks. Deutlich kürzere oder längere Abschnitte deuten auf einen ungünstigen Zuschnitt und werden gemeldet, nicht stillschweigend gekürzt.
- **Prüfung:** `python lernbereiche/validate_skript.py [<filter>]` prüft die Struktur (Fehler) und meldet Umfang, lange Blockeinleitungen und Beispiele im Skripttext (Hinweise). Eigenständigkeit, Passung zum Beispiel und Vorbereitung auf die Aktivitäten bleiben Durchsicht.


## Beispiele (`beispiele/<NN>-<sammlung>.md`)

- Front Matter wie in bestehenden Beispielen: `layout: null` und `permalink` passend zum Dateinamen.
- Aufgabenstellung zuerst, dann der vollständige Rechenweg mit kurzen Zwischentexten. Rechnungen in `$$ \begin{align*} … \end{align*} $$`.
- Bei Graphenbezug ein Diagramm einbinden.
- Eigenständig und unabhängig vom Skript-Szenario (siehe „Training, Test, Warm-Up, Erklärvideo“). Ein Beispiel darf einen eigenen konkreten Kontext haben (Unternehmen, Produkt), führt ihn aber selbst ein.
- Nur Methoden verwenden, die im Skript bis zu diesem Check eingeführt sind.
- Alle Zahlen per Skript nachrechnen.
- Zwischenergebnisse gerundet angeben, aber so, dass jede Zeile mit den angegebenen Zahlen nachrechenbar ist. Ein Faktor, der mit einem großen Betrag multipliziert wird, bekommt dafür genug Stellen (z. B. $8\,000\cdot 1{,}194052\approx 9\,552{,}42$, nicht $1{,}1941$, das ergäbe $9\,552{,}80$).


## Tipps (`Tipps` in `_data/checks.json`)

Abrufhilfen für Recall (Antworten werden verdeckt abgefragt), die Trainingskarte, den Ersatzweg im Player und den KI-Kontext in Training und Feynman. Nicht im Skript.

- Format: `{"cue": …, "frage": …, "response": …}`, dazu `tippOrder`: `shuffle` oder `fixed`. `cue` (Stichwort) steht in der Werkzeugleiste zum Nachschlagen, `frage` im Recall und später in Karteikarten; `response` passt zu beiden. Alle drei Felder sind Pflicht (seit 2026-12-25).
- **Inhalt:** zentrale Aussagen des Checks, die nach Wochen noch sitzen sollen (Begriffe, Formeln, Zusammenhänge, Standardverfahren), nicht Lösungswege einzelner Aufgabentypen. Zuerst die Aussagen sammeln, dann die Tipps formulieren. Besteht ein Check vor allem aus einem speziellen Verfahren, nach der Idee dahinter fragen, nicht nach dem Rechenweg; dann reichen auch zwei oder drei Tipps. Zahlenbeispiele nur, wenn sie mehr erklären als die allgemeine Regel: Den Rechenweg zeigt das Musterbeispiel, kleine Rechnungen und typische Fehlvorstellungen prüft der Test.
- **Frage:** natürlich formuliert, in Du-Form oder neutral, wie eine Nachfrage im Unterricht. Sie steht für sich: Bekannt ist höchstens der Lernbereich, nicht der Check oder eine gerade gerechnete Aufgabe. Maßstab: Eine Lehrkraft kann sie ohne Vorbereitung sofort beantworten. Meist reichen 12 Wörter; braucht es eine Situation, steht sie in einem kurzen Satz davor („Der Gewinn soll mindestens einen bestimmten Wert erreichen. Wie findest du die passenden Mengen?“). Lässt sich ein Tipp nur umständlich erfragen oder deckt ein anderer ihn ab, entfällt er. Die Frage zielt genau auf die `response` (zwei Teile der Antwort: beide erfragen) und verrät weder sie noch die Antwort eines anderen Tipps im Check.
- **Symbole und Fachbegriffe:** Die Frage nennt das Symbol oder den Begriff, die Antwort die Bedeutung („Wofür steht $K_n$ in der Zinseszinsrechnung?“ → „Endkapital, Guthaben nach $n$ Jahren“), nicht umgekehrt („Welche Größe ist das Endkapital?“). Bei Checks zu Textaufgaben gehören typische Wörter aus den Aufgaben in die Antwort. Bei Formeln und Verfahren: „Wie lautet …?“, „Wie berechnest du …?“. Braucht eine Frage zwei Teile, sind zwei Tipps meist besser.
- **Stichwort:** Gegenstück zur Frage in der Werkzeugleiste, keine Frage und kürzer als sie, weil die Aufgabe dort den Zusammenhang liefert („Mindestgewinn“). Innerhalb des Checks eindeutig, nie nur „Beachte“, „Merkregel“ oder „1. Schritt“.
- Typen:
  - Formel: Name → Formel
  - Bedeutung: Symbol oder Begriff → Bedeutung
  - Bedingung: Folgerung → Bedingung
  - Regel oder typischer Fehler: worum es geht → Regel (`Reihenfolge der Faktoren`)
  - Prozess-Tipps: `1. Berührpunkt`, `2. Tangentensteigung` mit `tippOrder: fixed`
- **Doppelungen:** Innerhalb eines Checks fragt jeder Tipp etwas anderes ab. Zwischen Checks möglichst vermeiden; ein Tipp darf aber wiederkehren, wenn die Aufgaben des Checks ihn brauchen (z. B. die Formel für $\sigma$ dort, wo sie nach $n$ oder $p$ umgestellt wird).
- Meist 2–6 Tipps. `cue` und `response` stichwortartig, keine vollständigen Sätze, kein Rechenschritt.
- **Antwort:** beantwortet jeden Teil der Frage, ohne „bzw.“-Kürzel („Preis unter $p_G$: Nachfrageüberschuss, Preis über $p_G$: Angebotsüberschuss“), möglichst in Worten statt nur in Formeln. Mehrere richtige Antworten: die wichtigsten mit „oder“ nennen.
- `cue` und `response` müssen auch ohne die Frage verständlich sein, denn die Werkzeugleiste zeigt nur sie. Die Antwort greift deshalb nichts auf, was nur in der Frage steht (nicht „ihr Wert ist null“, sondern „Gewinnfunktion hat bei dieser Menge den Wert null“). Probe: Stichwort und Antwort ohne die Frage lesen. Zu Allgemeines („Werte einsetzen und ausrechnen“) ist kein Tipp.
- Tipps fassen die Kernpunkte des Check-Abschnitts im Skript zusammen; was sie abfragen, ist dort erklärt.
- Inline-LaTeX ist erlaubt.


## Behauptungen (`_data/behauptungen/<gebiet>/<lernbereich>.json`)

Einstieg in Feynman: falsche Aussagen, zu denen Lernende erklären, was daran falsch ist und wie es richtig geht. Die Auflösung ist zugleich der Maßstab der KI-Auswertung.

- Zwei je Check, möglichst mit verschiedenen Fehlvorstellungen. Vor allem Verständnisfehler, bei leichteren Checks auch Vorzeichen- oder Rechenfehler.
- Für sich verständlich: Situation, Symbole und Zahlen nennen, lieber ein Satz mehr. Das Thema des Lernbereichs darf bekannt sein.
- Ein bis zwei Sätze, meist mit falscher Begründung („…, denn …“), damit der Denkfehler erklärt werden muss. Die Behauptung muss eindeutig falsch sein, auch in Sonderfällen.
- Ansätze und Formeln ausschreiben statt umschreiben. Nur Text, keine Grafiken.
- Auflösung in zwei bis vier Sätzen: Denkfehler benennen, richtigstellen, gern mit kleinem Zahlenbeispiel. Lange Formeln teilen, damit sie auf 390 px passen.
- Überschneidung mit Tipps ist erlaubt.

## Training, Test, Warm-Up, Erklärvideo

- **Training:** Aufgaben werden per Generator erzeugt (`aufgaben/README.md`). Sie sind bewusst nicht an das Skript-Szenario gebunden.
- **Test:** 10 Single-Choice-Fragen pro Check ohne Hilfsmittel, Regeln in `test/README.md`.
- **Warm-Up:** Regeln in `_data/warmup/README.md`.
- **Erklärvideo:** Regeln in `videos/README.md`, Ablauf im Skill `video-erstellen`.
- **Unabhängig vom Skript-Szenario:** Beispiel, Warm-Up und Video stehen jeweils für sich. Sie übernehmen keine Namen, Unternehmen, Personen oder Einheitenvereinbarungen aus dem Szenario der Skript-Einführung (z. B. „1 ME = 100 Stück“) und setzen weder das Skript noch andere Beispiele, Warm-Ups oder Videos voraus (kein „wieder …“, „wie zuvor“). Was sie brauchen, nennen sie selbst. Funktionen und Zahlen dürfen dieselben sein wie im Skript.
  - Warm-Up und Video bleiben allgemein: „ein Unternehmen“, „ein Monopolist“, „ein neues Produkt“ statt eines Firmen- oder Personennamens.
  - Konkrete Unternehmen und Personen gehören ins Skript-Szenario, in Trainingsaufgaben und gegebenenfalls in ein Beispiel (dann dort eingeführt, nicht das des Skripts).
- **Vorbereitung aufs Training:** Video und Warm-Up eines Checks zusammen reichen als Vorbereitung auf eine typische Trainingsaufgabe. Wer beide durchgemacht hat, soll die Standardaufgabe des Checks selbst lösen können; Spezialfälle, die nur einzelne Varianten betreffen, müssen nicht abgedeckt sein. Video, Warm-Up (Phase Zuschauen) und Beispiel orientieren sich standardmäßig am selben Musterbeispiel; Variation bringen Mitmachen und Training. Hintergrund: Fading Video → Warm-Up → Training, `docs/plattform/lernformate.md`, „Module statt Formate zu einem Check“.


## Zahlenwahl

Gilt in allen Modulen (Skript, Beispiele, Training, Test, Warm-Up, Video, Arbeitsblatt):

- **Einfache Zahlen, wo das Thema es zulässt:** Rechnungen sollen sich halbwegs vernünftig im Kopf erledigen lassen, z. B. Zahlen bis etwa 100, ein bis zwei Nachkommastellen, einstellig mal zweistellig oder $40\cdot 50$. Das entlastet beim Lernen, lässt den Lösungsweg erkennbar bleiben und wiederholt nebenbei Grundrechenfertigkeiten. Das ist eine Richtschnur, kein hartes Kriterium; sie gilt auch für Zwischenergebnisse.
- **Realistische Werte, wo es fachlich nicht anders geht:** etwa Finanzmathematik, Intervallwahrscheinlichkeiten der Binomialverteilung, Werte der e-Funktion. Dann mit dem Rechner und mit sinnvoller Rundung; die gegebenen Parameter bleiben trotzdem übersichtlich (z. B. $p=0{,}2$, $n=20$, 4 %).
- **Pro Aufgabe entscheiden, nicht pro Lernbereich:** Auch in rechnerlastigen Themen lassen sich Ansatz oder Deutung oft mit einfachen Zahlen üben.
- **Eine Zahlenart pro Aufgabe:** keine wählbaren Schwierigkeitsstufen für Zahlen. Abiturnahe, krumme Zahlen kommen über rechnerpflichtige Themen, Klausuren (dort gezielt festlegen) und die Abituraufgaben selbst.
- Bei Interpretations-, Ablese- und Begründungsaufgaben spielt die Zahlenwahl kaum eine Rolle; dort dürfen die Werte realistisch sein.

### Nur im Lernbereich `differentialrechnung-ganzrationaler-funktionen`

Hier geht es um die Grundzüge der Differentialrechnung. Alles ist ohne Taschenrechner, Raten und Numerik lösbar; numerisches Lösen gehört in andere Lernbereiche, vor allem in Anwendungen (z. B. ganzrationale ökonomische Funktionen). Nicht die Zahl soll einfach sein, sondern der Lösungsweg klar (entschieden 2026-12-24):

- **Gleichungen** sind linear, quadratisch oder durch Ausklammern lösbar, die Lösungen immer vollständig. Geht das bei $f'(x)=0$ oder $f^{\prime\prime}(x)=0$ nicht (z. B. dreifache Nullstelle außerhalb von 0), wird die Ableitung teilweise faktorisiert angegeben, ohne dass die Vielfachheit einer Nullstelle ablesbar ist: $f'(x)=4(x+2)(x^2+4x+4)$, nicht $4(x+2)^3$. Dieselbe Form auch für doppelte Nullstellen ($4(x+2)(x^2+x-2)$) und Restterme ohne Nullstelle ($4(x+2)(x^2+2x+3)$) verwenden, damit sie den Fall nicht verrät. Dazu Aufgaben mischen, in denen $x$ oder $x^2$ selbst auszuklammern ist.
- **Gesuchte Stellen** sind ganzzahlig oder kurze Dezimalzahlen. Funktionswerte und Steigungen dürfen krummer sein (z. B. $-17{,}5$).
- **Gleichungssysteme bei Steckbriefaufgaben** (Check 15) dürfen mit dem Taschenrechner gelöst werden (entschieden 2026-12-25). Die Schwierigkeit liegt im Aufstellen der Bedingungen, das Lösungsverfahren (z. B. Gauß) steht nicht im Mittelpunkt. Die Koeffizienten bleiben trotzdem handlich.
- **Leitkoeffizienten** möglichst breit variieren, nicht nur $\pm0{,}5$, $\pm1$, $\pm2$, sondern z. B. auch $\pm0{,}1$, $\pm0{,}2$, $\pm0{,}25$, $\pm0{,}4$, $\pm1{,}5$, $\pm3$. Beispiel: $f(x)=0{,}2x^3-0{,}9x^2-2{,}4x+1$ hat die Extremstellen $-1$ und $4$.


## Einheitliche Darstellungen

Gilt in allen Modulen (Skript, Beispiele, Widgets, Training, Test, Warm-Up, Video, Arbeitsblatt):

- **Vier-Felder-Tafel:** Köpfe sind die Ereignisse selbst, ohne $P$ ($A$, $\overline{A}$, $B$, $\overline{B}$, für die Summen $\Sigma$; wie in den Abiturprüfungen, 2026-12-23), denn innen stehen $P(A\cap B)$ usw., nicht $P(A)$; alle Zellen zentriert. Erstes Ereignis ($A$, im Baum die erste Stufe) in den Spalten, zweites ($B$) in den Zeilen, Summen in letzter Spalte und letzter Zeile. Felder einheitlich nummeriert (Slots der Aufgabengeneratoren, Warm-Up, Video; im Training stehen die Eingaben direkt in den Zellen): ① $A\cap B$, ② $A\cap\overline{B}$, ③ $\overline{A}\cap B$, ④ $\overline{A}\cap\overline{B}$, ⑤ $P(A)$, ⑥ $P(\overline{A})$, ⑦ $P(B)$, ⑧ $P(\overline{B})$.

  |                | $A$ | $\overline{A}$ | $\Sigma$ |
  | -------------- | --- | -------------- | -------- |
  | $B$            | ①   | ③              | ⑦        |
  | $\overline{B}$ | ②   | ④              | ⑧        |
  | $\Sigma$       | ⑤   | ⑥              | $1$      |

- **Baumdiagramme:** ein Renderer für alle Module und Baumformen (`assets/js/visuals/baumdiagramm.js`, im Markdown über `baumdiagramm.html` bzw. `baumdiagramm-allgemein.html`). Knoten in Formelschrift ($A$, $\overline{A}$), Äste und Pfadenden gleich formatiert: auf 4 NKS gerundet, ohne Endnullen ($0{,}79$, $0{,}632$, $0{,}04$), Platzhalter ①, ② … Werte von Hand (allgemeine Bäume, Texte) ebenso schreiben.

- **Laufzeit $n$ in der Finanzmathematik** (2026-12-17): wie jede andere Größe als Kommazahl auf zwei Nachkommastellen angeben („Die Laufzeit beträgt etwa 13,63 Jahre.“), ohne Umdeutung in volle Jahre („nach 14 vollen Jahren“, „im 14. Jahr“). Werte knapp neben einer ganzen Zahl (25,0008) werden ebenso gerundet (25,00).

- **Geteilt beim Umformen** (2027-01-01): Doppelpunkt, `\quad | :2` bzw. `\vert :(-4)`, nicht `\div`.

- **Logarithmus zu beliebiger Basis:** Lösungen von $a^x=b$ als $x=\log_a(b)$ schreiben, z. B. $n=\log_{1{,}04}(1{,}5)\approx 10{,}34$, nicht $\frac{\ln b}{\ln a}$. Nur im Skript darf $\frac{\ln b}{\ln a}$ ergänzend erwähnt werden (etwa als Umrechnung für Rechner ohne $\log_a$). $\ln$ bleibt, wo die Basis $e$ ist (z. B. $e^{-0{,}04x}=0{,}625$).

- **Erweiterte Koeffizientenmatrix** (2026-12-17): mit durchgezogenem senkrechtem Strich vor der rechten Seite, als `\left(\begin{array}{ccc|c} … \end{array}\right)`, nicht als `pmatrix` mit einer Spalte `|` oder `\vert`; Bezeichnung $(A\mid y)$ mit `\mid`, nicht `(A|y)`. Satzfalle: In einer Inline-Formel `$…$` in einer Markdown-Zeile deutet kramdown das `|` der Spaltenangabe als Tabelle; dort `{ccc\|c}` schreiben (kramdown entfernt den Backslash). In `$$`-Blöcken, HTML-Zellen, JSON und YAML bleibt `|`.

- **Rang:** aufrecht als `\operatorname{rg}(A)`, `\operatorname{rg}(A\mid y)`, nicht kursiv `rg(A)`.


## Fertig, wenn

- alle Zahlen in Skript, Beispielen und Tests nachgerechnet sind,
- der Generator-Batch läuft und Stichproben der Aufgaben korrekt sind,
- `python test/test_coverage.py` für den Lernbereich keine Fehler meldet und die Moodle-XMLs neu erzeugt sind (nur die Dateien des Lernbereichs übernehmen),
- `python lernbereiche/validate_skript.py <lb>` keine Fehler meldet,
- `bundle exec jekyll build` fehlerfrei läuft und Skript und Widgets im Browser geprüft sind.
