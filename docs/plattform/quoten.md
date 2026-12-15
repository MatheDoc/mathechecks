# Quoten (Trefferquoten als Kompetenzinstrument)

## Dokumentstatus

Diese Datei ist die kanonische Spezifikation für die check-, lernbereichs- und gebietsübergreifende Trefferquote in MatheChecks. Sie beschreibt den umgesetzten Stand; Änderungen am Verhalten werden hier mitgepflegt.

- Feed-Mechanik (Session-Fortschritt, Empfehlung, Tagesziel) bleibt in `docs/plattform/feed.md`.
- Tabellen- und RPC-Grenzen zum produktiven System bleiben in `docs/plattform/datenbank.md`.
- Begriffe in `docs/glossary.md`.

## Zielbild

Die Quote ist ein didaktisches Instrument für Kompetenzerleben, keine Zeugnisnote. Sie ist fortschritts-, nicht defizitorientiert: Auch nach anfänglichen Fehlern kann ein Nutzer realistisch wieder auf 100 % kommen. Die Trainingsquote wird ausschließlich aus `training`-Versuchen gebildet; `recall` und `feynman` tragen nicht zu **dieser** Quote bei. Stattdessen speisen `recall` und `feynman` jeweils ein eigenes, separates Read-Model, siehe [Recall-Quote](#recall-quote-separates-paralleles-read-model) und [Feynman-Quote](#feynman-quote-separates-paralleles-read-model).

## Grundprinzipien

- Es gibt genau **eine** persistente, user-scoped Quotenquelle pro Check (`check_id`).
- Lernbereichs-, Session- und Gesamtquote sind **Kompositionen** dieser Check-Quote über verschiedene Check-Mengen, kein eigener Rechenweg.
- Die Quote ist ein **Read-Model** über `user_activity_events`; es gibt keine eigene Quoten-Tabelle und keinen materialisierten Quoten-Zustand.
- Alle Stellschrauben liegen zentral in `public.system_settings` und werden serverseitig gelesen.

## Score-Modell

### Feldscore

Jedes logische Antwortfeld einer Trainingsaufgabe endet in genau einem von zwei Zuständen. Zusammengesetzte Controls wie Zahl plus „existiert nicht“ (`NUMERICAL_OPT`) zählen als ein Feld. Es ist gleich, ob das Feld unter einer Teilaufgabe oder in einer Darstellung (Vier-Felder-Tafel, Tabelle …) steht:

- **beantwortet:** Der Nutzer hat das Feld über `n >= 1` Versuche schließlich korrekt gelöst. „Prüfen“ prüft alle ausgefüllten, noch offenen Felder; ein Versuch zählt nur, wenn der Wert des Felds seit der letzten Prüfung **neu** ist. Ein stehengelassener falscher Wert kostet also beim Prüfen anderer Felder nichts zusätzlich.
- **aufgelöst:** Der Nutzer hat die Lösung dieses Felds abgerufen (Auge im rot markierten Feld) oder „Alle Lösungen zeigen“ gewählt, bevor das Feld korrekt geprüft war. Die Lösung erscheint als Schild am Feldrand, die eigene Eingabe bleibt stehen.

Der Feldscore ist:

- aufgelöstes Feld: `s = 0`
- beantwortetes Feld: `s = max(0, 1 - (n - 1) * p)`

`p` ist der Versuchsabzug (`proficiency.retry_penalty`, Default `0.5`). Es gibt **kein** typabhängiges Verhalten; Weiterprobieren ist überall erlaubt. Multiple-Choice-Raten bestraft sich selbst, weil jeder Fehlversuch `n` erhöht.

`p = 0.5` ergibt: 1. Versuch `1.0`, 2. Versuch `0.5`, 3. Versuch `0.0`. Kleinere `p` machen das Weiterprobieren milder.

Bereits korrekt geprüfte Felder behalten ihren Score (und sind gesperrt), auch wenn anschließend „Alle Lösungen zeigen“ gewählt wird; nur noch offene Felder werden aufgelöst. Bloß eingetragene, ungeprüfte Werte zählen nicht als korrekt beantwortet.

### Taskscore

Der Taskscore ist das Mittel der Feldscores über **alle** Eingaben der Aufgabe:

`task_score = (Σ s_Feld) / Anzahl Felder`

Bei fünf Eingaben zählt also jede mit 1/5, unabhängig davon, wie sie sich auf Teilaufgaben und Darstellungen verteilen. Aufgelöste Felder zählen mit `0` (sie fallen **nicht** heraus). Beispiel: eines sofort richtig, eines im zweiten Versuch richtig, drei aufgelöst ergibt `(1 + 0.5 + 0 + 0 + 0) / 5 = 0.3`.

Technisch meldet `task-render.js` alle Felder als **eine** Gruppe in `question_fields` (`[[Feld, Feld, …]]`); die Serverfunktion `_compute_training_task_score` mittelt innerhalb einer Gruppe und braucht dafür keine Änderung. Ältere Events mit mehreren Gruppen (je Teilfrage) bleiben gültig und werden wie damals gemittelt (erst je Teilfrage, dann über die Teilfragen).

### Gate-Regeln

- Das Falsch-/Richtig-Styling nach dem Prüfen beeinflusst die Wertung nicht.
- Die Lösung eines Felds (Auge) setzt nur dieses Feld auf `0`. „Alle Lösungen zeigen“ setzt alle **noch nicht korrekt geprüften Felder** auf `0`; bereits erzielte Feldscores bleiben erhalten.
- „Alle Lösungen zeigen“ **vor dem ersten Prüfen** macht den Durchgang ungewertet (`solutionsRevealedGlobally`, Quote bleibt unverändert, siehe Modulabschluss).

### Wertungszeitpunkt

- Ein Taskscore entsteht beim **ersten vollständigen Abschluss** einer Task-Instanz, also sobald alle prüfbaren Fragen aufgelöst oder korrekt beantwortet sind.
- Es entsteht genau **ein** Event pro Task-Instanz.
- Verbesserung erfolgt über eine **neue Variante** (Reload): neue Task-Instanz, neuer Taskscore, der ins Recency-Fenster wandert.

## Aggregation zur Check-Quote

Die Check-Quote ist das **recency-gewichtete Mittel** der letzten `N` Taskscores dieses Checks (`proficiency.window_size`, Default `3`):

```
quote = Σ_i ( d^alter_i * task_score_i ) / Σ_i ( d^alter_i )
```

- `alter_i = 0` für den jüngsten Taskscore, `1` für den nächstälteren, usw.
- `d` ist der Recency-Decay (`proficiency.recency_decay`, Default `0.5`); jüngere Taskscores zählen stärker.
- Nur die jüngsten `N` Taskscores gehen ein; ältere fallen aus dem Fenster.

Beispiel mit `N = 3`, `d = 0.5`, Taskscores alt→neu `0, 1, 1`:
`(0.25*0 + 0.5*1 + 1*1) / (0.25 + 0.5 + 1) = 1.5 / 1.75 ≈ 0.857`.

## Komposition

- **Check-Quote:** wie oben, pro `check_id`.
- **Lernbereichs-Quote:** Mittel der Check-Quoten **nur der trainierten** Checks dieses Lernbereichs. Untrainierte Checks zählen nicht (Abdeckung/Quantität hat eine eigene Anzeige).
- **Session-Quote:** Mittel der Check-Quoten der Checks in der aktiven Session (View-Filter auf dieselbe Check-Quote).
- **Gesamt-/Lebenszeitquote:** Mittel der Check-Quoten aller trainierten Checks. Sie nutzt dasselbe Modell und ersetzt die frühere kumulative Micro-Average.

Da nur `check_id` zählt, hebt **jedes** Training eines Checks die Quote — frei oder im Feed, innerhalb oder außerhalb der Session.

## Erfassung im Event

`record_user_activity('training', ...)` schreibt pro abgeschlossener Task-Instanz ein Event mit user-scoped `check_id` und `lernbereich_slug`. Die Rohdaten für den serverseitigen Score liegen in `details`:

- `checkable_count`: `1` (die Aufgabe ist eine prüfbare Einheit); bei Alt-Events Anzahl prüfbarer Teilfragen
- `question_fields`: maßgebliche Scorequelle. Neue Events: eine Gruppe mit allen logischen Antwortfeldern der Aufgabe, jeweils `{attempts, correct, revealed}`; Alt-Events: eine Gruppe je Teilfrage.
- `question_attempts`: kompatibles Altschema mit Versuchszahlen je vollständig korrekt beantworteter Frage
- `revealed_count`: Anzahl per Einzellösung abgeschlossener, nicht vollständig korrekt beantworteter Fragen; kein pauschaler Nullscore für diese Fragen im neuen Schema

Der Taskscore wird **serverseitig** aus diesen Rohdaten und `proficiency.retry_penalty` berechnet, damit der Versuchsabzug zentral in `system_settings` bleibt. Alt-Events ohne `question_fields` behalten ihre bisherige Berechnung aus `question_attempts`/`revealed_count` beziehungsweise `correctCount`/`totalCount`/`solutionsShown`. Feldversuche werden nicht nachträglich aus Altdaten erfunden. Bei bereits lokal gespeicherten Durchgängen ohne Feldzustände werden vorhandene Fragenzustände konservativ auf die Felder übernommen; neue Durchgänge erfassen die Feldhistorie vollständig.

## UI und UX

### Modulabschluss

Seit 2026-12-14 ersetzt der **Modulabschluss** das Abschluss-Popup (`assets/js/modules/ui/modul-abschluss.js`, `assets/css/modul-abschluss.css`; Konzept `lernformate.md`, „Modulabschluss“).

- **Fertig** ist ein Modul wie zuvor: Warm-Up nach der letzten Karte, Training wenn jedes Feld richtig oder aufgelöst ist, Test nach der letzten Frage (Auswertungsseite), Recall wenn alle Punkte erkannt oder aufgedeckt sind, Feynman wenn die KI-Auswertung vollständig vorliegt. Der Durchgang wird in diesem Moment gespeichert (Ereignis, Quote, Session-Gutschrift), unabhängig davon, ob der Abschluss geöffnet wird.
- Dann wird der **Hauptknopf unten rechts** im Kartenfuß zu „Zum Abschluss →“. Erst der Klick zeigt die **Abschlussansicht in derselben Karte** (Kopf und Kartenmaß bleiben, kein Overlay): Ergebnis dieses Durchgangs in Prozent (ohne Konto lokal nach derselben Formel wie auf dem Server; Recall und Feynman ohne Konto ohne Zahl), mit Konto die Modulquote mit Tendenz („Trainings-Quote für diesen Check: 72 % → 85 % +13“, Zuwachs grün, Rückgang sachlich), eine Empfehlung mit Hauptknopf und höchstens einer Alternative, im Fuß „← Zurück“ (zur Karte, etwa um Lösungen zu lesen), „Wiederholen“ und „Zur Übersicht“.
- **Ohne KI-Auswertung** (kein Konto, Tageslimit) heißt der Hauptknopf in Recall und Feynman „Zum Abschluss“ statt „Mit KI auswerten“ und führt ohne Wertung zum Abschluss. Der Anmelde- bzw. Limit-Hinweis steht von Anfang an im Kartenfuß.
- **Video:** keine Abschlussansicht; das Endbild zeigt „Nochmal“ und die Empfehlung.
- **Ungewerteter Durchgang:** Wurde „Alle Lösungen zeigen“ gewählt, bevor irgendein Feld geprüft war, zählt der **ganze Versuch nicht**. Es wird kein Trainings-Event geschrieben, die Quote bleibt unverändert, und der Abschluss zeigt statt des Ergebnisses einen kurzen Hinweis. Ein solcher Durchgang zählt auch nicht für den Session-Fortschritt.
- Der Feed-Schritt `start` gilt beim Öffnen der Übersicht als durchgemacht (still).
- Eine neue Trainingsaufgabe wählt man auch am Abzeichen „#n“ im Kartenkopf („Zufällige Aufgabe“ oder Nummer).

### Ablauf im Training

Eine Trainingsaufgabe hat eine **Prüfzeile als Kartenfuß** (fest unter dem scrollenden Kartenkörper, wie die Navigation im Warm-Up): „Alle Lösungen zeigen“, ein Hinweisplatz (nur „Lösungen eingeblendet, nicht gewertet“; richtig und falsch zeigen die Felder selbst) und „Prüfen“. Eingabefelder stehen unter den Teilaufgaben oder direkt in einer Darstellung (z. B. Zellen der Vier-Felder-Tafel, `visual.spec.felder`). Enter in einem Feld prüft ebenfalls. Nichts verschiebt sich dabei (feste Feldbreiten, Lösungsschild über dem Feldrand, fester Platz für den Hinweis).

1. Eintragen, so viel man will, und prüfen. Leere Felder bleiben neutral; so lassen sich Zwischenergebnisse einzeln prüfen (Folgefehler vermeiden), ohne Haken an jedem Feld.
2. Richtig: grün und gesperrt. Falsch: rot; im Feld erscheint statt des Mikrofons ein Auge.
3. Neue Eingabe im roten Feld: Markierung weg, Mikrofon wieder da; erneutes Prüfen zählt einen Versuch.
4. Auge: Lösung dieses Felds als grünes Schild am Feldrand, die eigene Eingabe bleibt rot stehen; Feld gesperrt, Score `0`.
5. „Alle Lösungen zeigen“: Schilder an allen offenen Feldern; vor dem ersten Prüfen ungewertet.
6. Fertig ist die Aufgabe, wenn jedes Feld richtig oder aufgelöst ist.

**Versuchszählung bei mehreren Feldern:** Jede Prüfung erhöht `n` für jedes ausgefüllte, noch offene Feld, dessen Wert seit der letzten Prüfung neu ist. Leere, unveränderte, bereits korrekt beantwortete oder aufgelöste Felder erhalten keinen weiteren Versuch. Schrittweises Ausfüllen bleibt möglich; Fehlversuche eines Felds zählen dabei auch dann, wenn andere Felder noch leer sind. Nach korrekter Prüfung oder Auflösung ist dessen Score für diesen Durchgang festgeschrieben.

**Numerische Eingaben:** Ein nicht-numerischer Anhang ohne weitere Ziffern oder Rechenzeichen (Einheiten wie `5 ME`, `12 %`, Sprach-Rauschen) wird toleriert, die Zahl davor gewertet. Folgen nach der Zahl weitere Ziffern oder Rechenzeichen (`2/3`, `3-4`, `5.3.2`), gilt die Eingabe als nicht interpretierbar und wird als falsch gewertet (zählt als Versuch).

### Dashboard-Worklist

- Eine Box listet die Session-Checks (oder wahlweise alle Checks) als sortierte Fortschrittsbalken, die schwächsten oben.
- Klick auf einen Check öffnet das Training dieses Checks. Ein abgeschlossenes Training zählt für den Session-Fortschritt und hebt die Session-Quote, weil diese nur ein View-Filter auf die Check-Quote ist.

### Session-Hervorhebung

Auf Modulseiten gibt es keinen Session-Marker. Der Session-Fokus wird allein über die Dashboard-Worklist transportiert.

## Systemwerte

Neue `public.system_settings`-Schlüssel:

- `proficiency.window_size` (`value_integer`, Default `3`): Fenstergröße `N`.
- `proficiency.recency_decay` (`value_numeric`, Default `0.5`): Recency-Decay `d`.
- `proficiency.retry_penalty` (`value_numeric`, Default `0.5`): Versuchsabzug `p`.

## Serverseitige Operationen (Zielbild)

- `get_user_activity_overview()`: liefert u. a. die Gesamtquote als Komposition der Check-Quoten.
- Eine Worklist-/Proficiency-Projektion liefert pro Check (und je Lernbereich) die aktuelle Quote für Dashboard und Modulabschluss, inklusive vorigem Wert für das Delta.

Namen sind teils Platzhalter; maßgeblich ist die Trennung zwischen Rohversuch (`user_activity_events`) und abgeleiteter Quote (Read-Model).

## Goldszenarien

1. Erste korrekte Beantwortung aller Fragen einer Aufgabe ergibt Taskscore `1.0`.
2. Ein im zweiten Versuch gelöstes Feld trägt bei `p = 0.5` den Feldscore `0.5`.
3. Die Lösung eines Felds setzt nur dieses Feld auf `0`; „Alle Lösungen zeigen“ nur die noch offenen. Bereits korrekt geprüfte Felder behalten ihre Scores.
4. Drei aufeinanderfolgende perfekte Varianten heben die Check-Quote auf `100 %`, auch nach schwachem Start.
5. Ein alter schwacher Taskscore verliert mit jeder neuen Variante an Gewicht und fällt nach `N` Varianten aus dem Fenster.
6. Freies Training eines Session-Checks hebt die Session-Quote und zählt als Session-Aktivität.
7. Die Lernbereichs-Quote berücksichtigt nur trainierte Checks.
8. Der Modulabschluss zeigt nach jedem Training mit Konto die Tendenz der Quote; aufwärts motivierend, abwärts sachlich.
9. `recall`/`feynman` erzeugen keine Quote und kein Delta **in diesem Training-Quote-Modell**. Beide haben eigene, separate Read-Models und ändern nichts am Training-Quote-Verhalten.
10. „Alle Lösungen zeigen“ vor dem ersten Prüfen macht den Durchgang ungewertet; danach wird gewertet.
11. Zwei Felder, eines sofort richtig und eines aufgelöst, ergeben Taskscore `0.5`.
12. Zwei Felder, eines sofort richtig und eines im zweiten Versuch richtig, ergeben Taskscore `0.75`.
13. Jede Eingabe zählt gleich viel, egal ob sie unter einer Teilaufgabe oder in einer Darstellung steht.

## Recall-Quote (separates, paralleles Read-Model)

Die Recall-Quote ist **kein Teil** der obigen Trainings-Quote und beeinflusst sie nicht. Sie ist eine eigenständige, analog aufgebaute Projektion für den Recall-Check (Cue/Response-Kernpunkte), weil Recall inhaltlich etwas anderes prüft als Training (aktiver Abruf statt gerechneter Aufgaben) und bewusst eigene Stellschrauben behalten soll.

### Rohdaten

`checks.json` liefert je Check ein `Tipps`-Array aus `{cue, response}`-Objekten sowie `tippOrder` (`shuffle` als Standard, `fixed` z. B. bei Schritten eines Hypothesentests). `cue` kann leer sein (noch nicht redigierter Kernpunkt); die Abfrage bleibt dann „blind“, das Item zählt aber weiterhin.

### Bewertung

Beim Abruf (Retrieve-Stage) tippt der Nutzer je Kernpunkt eine Antwort. Ein minimaler serverseitiger Proxy (`supabase/functions/recall-evaluate`) hält den Gemini-API-Key und bewertet alle geänderten, noch offenen Items eines Durchgangs gebündelt (Score `0.0–1.0` je Item, kurzer Hinweis). Die KI erhält dabei alle aktuellen Antworten als Kontext, gibt aber nur für die markierten offenen Items neue Bewertungen aus. Bereits korrekte, unveränderte Items werden nicht erneut bewertet. Ein erneuter Klick ohne Textänderung erzeugt weder eine KI-Anfrage noch einen weiteren Versuch. Nach jeder Prüfung werden die Response-Felder direkt eingefärbt. Teilweise/falsche Antworten können im selben Feld beliebig oft nachgebessert und erneut geprüft werden; angezeigte Lösungen zählen wie im Training als aufgelöst. Schlägt die KI-Bewertung fehl (Netzwerk, Rate-Limit, Parsing), werden die Lösungen der noch offenen Items eingeblendet; damit ist der Durchgang abschließbar, diese Items zählen aber als aufgelöst.

### Taskscore und Aggregation

`task_score = Summe der Item-Scores / checkableCount`. Für ein nicht aufgelöstes Item werden der Score der ersten Bewertung `s_1` und der beste Score aller späteren Bewertungen `s_best` gespeichert. Der Item-Score ist `s = s_1 + (s_best - s_1) · w` mit `w = 0,5`. Eine Verbesserung erhöht damit den Score, ersetzt den Erstversuch aber nicht vollständig und kann den Score niemals verschlechtern. Aufgelöste Items zählen als `0`. Ein Durchgang wird erst abschließbar, wenn alle Items entweder aktuell korrekt bewertet wurden oder die Lösung angezeigt wurde.

Die Check-Recall-Quote ist wie bei Training das recency-gewichtete Mittel der letzten `N` Taskscores:

```
recall_quote = Σ_i ( d^alter_i * task_score_i ) / Σ_i ( d^alter_i )
```

mit eigenen Parametern `recall_proficiency.window_size` (Default `3`), `recall_proficiency.recency_decay` (Default `0.5`) und dem aus Kompatibilitätsgründen weiter so benannten `recall_proficiency.retry_penalty` als Verbesserungsgewicht `w` (Default `0.5`) in `system_settings` — unabhängig von `proficiency.*`.

### Erfassung und Projektion

`record_user_activity('recall', ...)` schreibt pro abgeschlossenem Durchgang `details.rawItemScores`, `details.firstItemScores`, `details.bestItemScores`, `details.itemAttempts`, `details.itemRevealed`, `details.checkableCount`, `details.revealedCount` plus den kompatiblen `details.itemScores`-Snapshot, `selfOutcome` und `model`. `public._compute_recall_task_score(details, w)` berechnet daraus den Taskscore; Legacy-Events ohne Erst-/Bestscore behalten ihre bisherige Retry-Berechnung. `public.get_user_recall_proficiency()` liefert `overall`/`checks[]`/`byLernbereich` analog zu `get_user_check_proficiency()`; `get_user_activity_overview()` liefert sie zusätzlich unter `recallProficiency`.

### UI

Die Bewertung erscheint inline am jeweiligen Response-Feld: gemeinsame Trainingsklassen `answer-input`, `is-correct`/`is-incorrect`, zusätzlich `is-partial` für orange, KI-Hinweis direkt unter dem Feld. Bei korrekten Antworten wird die hinterlegte Response direkt angezeigt; bei teilweise/falsch erscheint ein Button „Lösung anzeigen“. Sind alle Items korrekt oder aufgelöst, wird der Hauptknopf zu „Zum Abschluss“ (siehe Modulabschluss).

## Feynman-Quote (separates, paralleles Read-Model)

Die Feynman-Quote ist **kein Teil** der Trainingsquote und beeinflusst sie nicht. Sie misst, ob Schülererklärungen zu konkreten Aufgaben den fachlichen Lösungsweg verständlich und tragfähig beschreiben. Grundlage sind zufällig gezogene Aufgaben aus derselben Sammlung wie im Training; statt numerischer Antwortfelder gibt es freie Erklärungstextfelder.

### Bewertung

Ein serverseitiger Proxy (`supabase/functions/feynman-evaluate`) hält den Gemini-API-Key und bewertet beim ersten Prüfen alle Teilfragen eines Durchgangs gebündelt. Bei späteren Prüfungen erhält die KI weiterhin Check-Kontext, Kompetenz, Tipps, Aufgabenstellung, Visual-Kontext, interne Zielantworten, ggf. Referenzbeispiel und alle aktuellen Schülerantworten, bewertet aber ausschließlich die seit ihrer letzten Bewertung geänderten Teilantworten. Ein erneuter Klick ohne Textänderung erzeugt weder eine KI-Anfrage noch einen weiteren Versuch. Ein vollständiges Ausrechnen bis zum Endwert ist nicht zwingend erforderlich, wenn der Lösungsweg fachlich korrekt erklärt ist.

Score-Skala:

- `1.0`: sehr gut erklärt; zentrale Schritte, Begriffe und Begründung sind korrekt
- `0.8`: im Kern gut; kleine Ungenauigkeit oder Lücke
- `0.5`: teilweise brauchbar; ein zentraler Schritt, Begriff oder Zusammenhang fehlt
- `0.0`: fachlich falsch, kaum verwertbar oder leer

### Taskscore und Aggregation

`task_score = Summe der Item-Scores / checkableCount`. Für jedes Item gilt wie bei Recall `s = s_1 + (s_best - s_1) · w` mit `w = 0,5`. Eine spätere optionale Anzeige einer KI-Erklärung kann über `itemRevealed` als aufgelöst und damit `0` gewertet werden; im MVP gibt es zunächst nur Feedback, keine Musterlösung.

Die Check-Feynman-Quote ist das recency-gewichtete Mittel der letzten `N` Taskscores:

```
feynman_quote = Σ_i ( d^alter_i * task_score_i ) / Σ_i ( d^alter_i )
```

mit eigenen Parametern `feynman_proficiency.window_size` (Default `3`), `feynman_proficiency.recency_decay` (Default `0.5`) und dem aus Kompatibilitätsgründen weiter so benannten `feynman_proficiency.retry_penalty` als Verbesserungsgewicht `w` (Default `0.5`) in `system_settings` — unabhängig von `proficiency.*` und `recall_proficiency.*`.

### Erfassung und Projektion

`record_user_activity('feynman', ...)` schreibt pro abgeschlossenem Durchgang `details.rawItemScores`, `details.firstItemScores`, `details.bestItemScores`, `details.itemAttempts`, `details.itemRevealed`, `details.checkableCount`, `details.revealedCount`, `details.itemScores`, `selfOutcome`, `taskIndex` und `model`. `public._compute_feynman_task_score(details, w)` berechnet daraus den Taskscore; Legacy-Events ohne Erst-/Bestscore behalten ihre bisherige Retry-Berechnung. `public.get_user_feynman_proficiency()` liefert `overall`/`checks[]`/`byLernbereich` analog zu Recall.

### UI

Feynman-Karten nutzen das breite Aufgabenlayout aus dem Training: links Einleitung/Visualisierung, rechts Teilfragen mit freien Erklärungstextfeldern und Mikrofon. Die Bewertung erscheint inline am jeweiligen Feld: grün `gut erklärt`, orange `nachbessern`, rot `noch unklar`. Der freie Abschluss und der Feed-Abschluss werden erst nach einer vollständigen KI-Auswertung aktiv. Dashboard und Kartenheader zeigen die Feynman-Quote als dritte eigenständige Quote neben Training und Recall.

## Warm-Up-Quote (separates, paralleles Read-Model)

Seit 2026-12-14 (`supabase/migrations/20261214120000_warmup_quote.sql`). Grundlage sind die Warm-Up-Ereignisse (`activity_type = 'warmup'`, ein Ereignis je abgeschlossenem Warm-Up) mit `details.steps = [{ typ, attempts, revealed }]` je bewertetem Schritt; ältere Ereignisse zählen rückwirkend.

- **Schrittscore** wie der Feldscore im Training: aufgedeckt `0`, sonst `max(0, 1 - (n - 1) * p)`.
- **Taskscore** = Mittel der Schrittscores (`public._compute_warmup_task_score(details, p)`); Warm-Ups ohne bewertete Schritte erzeugen keinen Taskscore.
- **Warm-Up-Quote** je Check: recency-gewichtetes Mittel der letzten `N` Taskscores, eigene Stellschrauben `warmup_proficiency.window_size` (Default `3`), `warmup_proficiency.recency_decay` (Default `0.5`), `warmup_proficiency.retry_penalty` (Default `0.5`).
- `public.get_user_warmup_proficiency()` liefert `overall`/`checks[]` (mit `lastTaskScore`)/`byLernbereich` wie die übrigen Quoten. Anzeige: Modulabschluss, Spalte Warm-Up der Übersicht.

## Gleichwertigkeit der Modulquoten (entschieden 2026-12-14, noch nicht umgesetzt)

Warm-Up, Training, Test, Recall und Feynman haben je eine Quote nach demselben Muster (Taskscore je Durchgang, recency-gewichtetes Fenster). Sie sollen **gleichwertig und gleichartig** behandelt werden, auch in einer Check-Quote bzw. einem Check-Fortschritt. Wie diese zusammengesetzt und gezeigt wird, entscheidet die Diskussion zu Meine Checks (`lernformate.md`). Bis dahin ist die „Check-Quote“ in Feed, Dashboard und Kompositionen weiter die Trainings-Quote.
