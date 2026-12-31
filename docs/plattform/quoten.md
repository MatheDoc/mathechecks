# Quoten (Trefferquoten als Kompetenzinstrument)

## Dokumentstatus

Diese Datei ist die kanonische Spezifikation für die check-, lernbereichs- und gebietsübergreifende Trefferquote in MatheChecks. Sie beschreibt den umgesetzten Stand; Änderungen am Verhalten werden hier mitgepflegt.

- Tabellen- und RPC-Grenzen zum produktiven System bleiben in `docs/plattform/datenbank.md`.
- Begriffe in `docs/glossary.md`.

## Zielbild

Die Quote ist ein didaktisches Instrument für Kompetenzerleben, keine Zeugnisnote. Sie ist fortschritts-, nicht defizitorientiert: Auch nach anfänglichen Fehlern kann ein Nutzer realistisch wieder auf 100 % kommen. Die Trainingsquote wird ausschließlich aus `training`-Versuchen gebildet; `recall` und `feynman` tragen nicht zu **dieser** Quote bei. Stattdessen speisen `recall` und `feynman` jeweils ein eigenes, separates Read-Model, siehe [Recall-Quote](#recall-quote-separates-paralleles-read-model) und [Feynman-Quote](#feynman-quote-separates-paralleles-read-model).

## Grundprinzipien

- Es gibt genau **eine** persistente, user-scoped Quotenquelle pro Check (`check_id`).
- Lernbereichs-, Auswahl- und Gesamtquote sind **Kompositionen** dieser Check-Quote über verschiedene Check-Mengen, kein eigener Rechenweg.
- Die Quote ist ein **Read-Model** über `user_activity_events`; es gibt keine eigene Quoten-Tabelle und keinen materialisierten Quoten-Zustand.
- Alle Stellschrauben liegen zentral in `public.system_settings` und werden serverseitig gelesen.

## Score-Modell

### Feldscore

Jedes logische Antwortfeld einer Trainingsaufgabe endet in genau einem von zwei Zuständen. Zusammengesetzte Controls wie Zahl plus „existiert nicht“ (`NUMERICAL_OPT`) zählen als ein Feld. Es ist gleich, ob das Feld unter einer Teilaufgabe oder in einer Darstellung (Vier-Felder-Tafel, Tabelle …) steht:

- **beantwortet:** Der Nutzer hat das Feld über `n >= 1` Versuche schließlich korrekt gelöst. „Prüfen“ prüft alle ausgefüllten, noch offenen Felder; ein Versuch zählt nur, wenn der Wert des Felds seit der letzten Prüfung **neu** ist. Ein stehengelassener falscher Wert kostet also beim Prüfen anderer Felder nichts zusätzlich.
- **aufgelöst:** Der Nutzer hat die Lösung dieses Felds abgerufen (Auge im rot markierten Feld) oder „Lösungen zeigen“ gewählt, bevor das Feld korrekt geprüft war. Die Lösung erscheint als Schild am Feldrand, die eigene Eingabe bleibt stehen. Rot wird sie nur, wenn sie falsch ist; eine richtige, nie geprüfte Eingabe bleibt neutral und zählt trotzdem nicht.

Der Feldscore ist:

- aufgelöstes Feld: `s = 0`
- beantwortetes Feld: `s = max(0, 1 - (n - 1) * p)`

`p` ist der Versuchsabzug (`proficiency.retry_penalty`, Default `0.5`). Es gibt **kein** typabhängiges Verhalten; Weiterprobieren ist überall erlaubt. Multiple-Choice-Raten bestraft sich selbst, weil jeder Fehlversuch `n` erhöht.

`p = 0.5` ergibt: 1. Versuch `1.0`, 2. Versuch `0.5`, 3. Versuch `0.0`. Kleinere `p` machen das Weiterprobieren milder.

Bereits korrekt geprüfte Felder behalten ihren Score (und sind gesperrt), auch wenn anschließend „Lösungen zeigen“ gewählt wird; nur noch offene Felder werden aufgelöst. Bloß eingetragene, ungeprüfte Werte zählen nicht als korrekt beantwortet.

### Taskscore

Der Taskscore ist das Mittel der Feldscores über **alle** Eingaben der Aufgabe:

`task_score = (Σ s_Feld) / Anzahl Felder`

Bei fünf Eingaben zählt also jede mit 1/5, unabhängig davon, wie sie sich auf Teilaufgaben und Darstellungen verteilen. Aufgelöste Felder zählen mit `0` (sie fallen **nicht** heraus). Beispiel: eines sofort richtig, eines im zweiten Versuch richtig, drei aufgelöst ergibt `(1 + 0.5 + 0 + 0 + 0) / 5 = 0.3`.

Technisch meldet `task-render.js` alle Felder als **eine** Gruppe in `question_fields` (`[[Feld, Feld, …]]`); die Serverfunktion `_compute_training_task_score` mittelt innerhalb einer Gruppe und braucht dafür keine Änderung. Ältere Events mit mehreren Gruppen (je Teilfrage) bleiben gültig und werden wie damals gemittelt (erst je Teilfrage, dann über die Teilfragen).

### Gate-Regeln

- Das Falsch-/Richtig-Styling nach dem Prüfen beeinflusst die Wertung nicht.
- Die Lösung eines Felds (Auge) setzt nur dieses Feld auf `0`. „Lösungen zeigen“ setzt alle **noch nicht korrekt geprüften Felder** auf `0`; bereits erzielte Feldscores bleiben erhalten.
- „Lösungen zeigen“ **vor dem ersten Prüfen** macht den Durchgang ungewertet (`solutionsRevealedGlobally`, Quote bleibt unverändert, siehe Modulabschluss).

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
- **Auswahl-Quote:** Mittel der Check-Quoten der Checks in der Auswahl von Meine Checks (View-Filter auf dieselbe Check-Quote).
- **Gesamt-/Lebenszeitquote:** Mittel der Check-Quoten aller trainierten Checks. Sie nutzt dasselbe Modell und ersetzt die frühere kumulative Micro-Average.

Da nur `check_id` zählt, hebt **jedes** Training eines Checks die Quote, innerhalb oder außerhalb der Auswahl.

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

- **Fertig** ist ein Modul wie zuvor: Warm-Up nach der letzten Karte, Training wenn jedes Feld richtig oder aufgelöst ist, Test nach der letzten Frage (Auswertungsseite), Recall wenn alle Fragen sitzen (oder mit dem Klick auf „Zum Abschluss“, wenn Lücken offen bleiben), Feynman wenn die KI-Auswertung vollständig vorliegt (gespeichert wird dort erst, wenn alles gut erklärt oder aufgelöst ist, sonst mit dem Klick auf „Zum Abschluss“). Der Durchgang wird in diesem Moment gespeichert (Ereignis, Quote), unabhängig davon, ob der Abschluss geöffnet wird.
- Dann wird der **Hauptknopf unten rechts** im Kartenfuß zu „Zum Abschluss →“. Erst der Klick zeigt die **Abschlussansicht in derselben Karte** (Kopf und Kartenmaß bleiben, kein Overlay): Ergebnis dieses Durchgangs in Prozent (ohne Konto lokal nach derselben Formel wie auf dem Server; Recall und Feynman ohne Konto ohne Zahl), mit Konto die Modulquote mit Tendenz („Trainings-Quote für diesen Check: 72 % → 85 % +13“, Zuwachs grün, Rückgang sachlich), eine Empfehlung mit Hauptknopf und höchstens einer Alternative, im Fuß „← Zurück“ (zur Karte, etwa um Lösungen zu lesen), „Wiederholen“ und „Zur Übersicht“.
- **Ohne KI-Auswertung** (kein Konto, Tageslimit) zeigen Recall („Lösungen ansehen“) und Feynman („Auflösung ansehen“) die Lösungen zum Selbstvergleich und führen dann ohne Wertung zum Abschluss; nur „Lösungsweg erklären“ in Feynman führt direkt dorthin. Der Anmelde- bzw. Limit-Hinweis steht in Recall unter dem Startknopf, in Feynman von Anfang an im Kartenfuß.
- **Video:** keine Abschlussansicht; das Endbild zeigt „Nochmal“ und die Empfehlung.
- **Ungewerteter Durchgang:** Wurde „Lösungen zeigen“ gewählt, bevor irgendein Feld geprüft war, zählt der **ganze Versuch nicht**. Es wird kein Trainings-Event geschrieben, die Quote bleibt unverändert, und der Abschluss zeigt statt des Ergebnisses einen kurzen Hinweis.
- Eine neue Trainingsaufgabe wählt man auch links im Kartenkopf („Aufgabe 4 von 20“: zufällige Aufgabe oder Nummer).

### Ablauf im Training

Eine Trainingsaufgabe hat eine **Prüfzeile als Kartenfuß** (fest unter dem scrollenden Kartenkörper, wie die Navigation im Warm-Up): „Lösungen zeigen“, ein Hinweisplatz (nach dem Prüfen z. B. „2 Felder stimmen noch nicht“, am Ende „3 von 4 richtig“ oder „Lösungen eingeblendet, nicht gewertet“) und „Prüfen“. Eingabefelder stehen unter den Teilaufgaben oder direkt in einer Darstellung (z. B. Zellen der Vier-Felder-Tafel, `visual.spec.felder`). Enter in einem Feld prüft ebenfalls. Nichts verschiebt sich dabei (feste Feldbreiten, Lösungsschild über dem Feldrand, fester Platz für den Hinweis).

1. Eintragen, so viel man will, und prüfen. Leere Felder bleiben neutral; so lassen sich Zwischenergebnisse einzeln prüfen (Folgefehler vermeiden), ohne Haken an jedem Feld.
2. Richtig: grün und gesperrt. Falsch: rot; im Feld erscheint statt des Mikrofons ein Auge.
3. Neue Eingabe im roten Feld: Markierung weg, Mikrofon wieder da; erneutes Prüfen zählt einen Versuch.
4. Auge: Lösung dieses Felds als grünes Schild am Feldrand, die eigene Eingabe bleibt rot stehen; Feld gesperrt, Score `0`.
5. „Lösungen zeigen“: Schilder an allen offenen Feldern; vor dem ersten Prüfen ungewertet.
6. Fertig ist die Aufgabe, wenn jedes Feld richtig oder aufgelöst ist.

**Versuchszählung bei mehreren Feldern:** Jede Prüfung erhöht `n` für jedes ausgefüllte, noch offene Feld, dessen Wert seit der letzten Prüfung neu ist. Leere, unveränderte, bereits korrekt beantwortete oder aufgelöste Felder erhalten keinen weiteren Versuch. Schrittweises Ausfüllen bleibt möglich; Fehlversuche eines Felds zählen dabei auch dann, wenn andere Felder noch leer sind. Nach korrekter Prüfung oder Auflösung ist dessen Score für diesen Durchgang festgeschrieben.

**Numerische Eingaben:** Ein nicht-numerischer Anhang ohne weitere Ziffern oder Rechenzeichen (Einheiten wie `5 ME`, Sprach-Rauschen) wird toleriert, die Zahl davor gewertet. Liegt die Lösung zwischen 0 und 1, zählt eine Eingabe in Prozent wie die Dezimalzahl (`12,34 %` = 0,1234, seit 2026-12-30); in Feldern mit Prozentangabe bleibt `46 %` die Zahl 46. Ein einzelner Bruch (`3/10`, `0,27/0,41`) zählt mit seinem Wert, im Training wie im Warm-Up (seit 2026-12-31); ohne Prozentzeichen, keine gemischten Zahlen (`1 1/2`). Folgen sonst nach der Zahl weitere Ziffern oder Rechenzeichen (`3-4`, `5.3.2`), gilt die Eingabe als nicht interpretierbar und wird als falsch gewertet (zählt als Versuch).

### Anzeige

Die Quoten je Modul und Check zeigen die Übersicht eines Lernbereichs und Meine Checks (Bewertungsfarben: `lernformate.md`, „Vorhaben: Meine Checks“).

## Systemwerte

Neue `public.system_settings`-Schlüssel:

- `proficiency.window_size` (`value_integer`, Default `3`): Fenstergröße `N`.
- `proficiency.recency_decay` (`value_numeric`, Default `0.5`): Recency-Decay `d`.
- `proficiency.retry_penalty` (`value_numeric`, Default `0.5`): Versuchsabzug `p`.

## Serverseitige Operationen (Zielbild)

- `get_user_activity_overview()`: liefert u. a. die Gesamtquote als Komposition der Check-Quoten.
- Eine Worklist-/Proficiency-Projektion liefert pro Check (und je Lernbereich) die aktuelle Quote für Übersicht, Meine Checks und Modulabschluss, inklusive vorigem Wert für das Delta.

Namen sind teils Platzhalter; maßgeblich ist die Trennung zwischen Rohversuch (`user_activity_events`) und abgeleiteter Quote (Read-Model).

## Goldszenarien

1. Erste korrekte Beantwortung aller Fragen einer Aufgabe ergibt Taskscore `1.0`.
2. Ein im zweiten Versuch gelöstes Feld trägt bei `p = 0.5` den Feldscore `0.5`.
3. Die Lösung eines Felds setzt nur dieses Feld auf `0`; „Lösungen zeigen“ nur die noch offenen. Bereits korrekt geprüfte Felder behalten ihre Scores.
4. Drei aufeinanderfolgende perfekte Varianten heben die Check-Quote auf `100 %`, auch nach schwachem Start.
5. Ein alter schwacher Taskscore verliert mit jeder neuen Variante an Gewicht und fällt nach `N` Varianten aus dem Fenster.
6. Training eines Checks der Auswahl hebt die Auswahl-Quote.
7. Die Lernbereichs-Quote berücksichtigt nur trainierte Checks.
8. Der Modulabschluss zeigt nach jedem Training mit Konto die Tendenz der Quote; aufwärts motivierend, abwärts sachlich.
9. `recall`/`feynman` erzeugen keine Quote und kein Delta **in diesem Training-Quote-Modell**. Beide haben eigene, separate Read-Models und ändern nichts am Training-Quote-Verhalten.
10. „Lösungen zeigen“ vor dem ersten Prüfen macht den Durchgang ungewertet; danach wird gewertet.
11. Zwei Felder, eines sofort richtig und eines aufgelöst, ergeben Taskscore `0.5`.
12. Zwei Felder, eines sofort richtig und eines im zweiten Versuch richtig, ergeben Taskscore `0.75`.
13. Jede Eingabe zählt gleich viel, egal ob sie unter einer Teilaufgabe oder in einer Darstellung steht.

## Recall-Quote (separates, paralleles Read-Model)

Die Recall-Quote ist **kein Teil** der obigen Trainings-Quote und beeinflusst sie nicht. Sie ist eine eigenständige, analog aufgebaute Projektion für den Recall-Check (Cue/Response-Kernpunkte), weil Recall inhaltlich etwas anderes prüft als Training (aktiver Abruf statt gerechneter Aufgaben) und bewusst eigene Stellschrauben behalten soll.

### Rohdaten

`checks.json` liefert je Check ein `Tipps`-Array aus `{cue, frage, response}`-Objekten (Recall zeigt `frage`, ersatzweise `cue`) sowie `tippOrder` (`shuffle` als Standard, `fixed` z. B. bei Schritten eines Hypothesentests). `cue` kann leer sein (noch nicht redigierter Kernpunkt); die Abfrage bleibt dann „blind“, das Item zählt aber weiterhin.

### Bewertung

**Ablauf** (seit 2026-12-25): Recall fragt zuerst ab und zeigt Lösungen erst danach.

1. **Fragen:** alle Fragen des Checks, einzeln nacheinander. Leere Felder sind erlaubt und zählen ohne KI-Anfrage als nicht gewusst.
2. **Auswertung:** am Ende einmal gebündelt mit KI. Der serverseitige Proxy `supabase/functions/recall-evaluate` hält den Gemini-API-Key und liefert je Item einen Score `0.0–1.0` und einen kurzen Hinweis. Alle Antworten gehen als Kontext mit, bewertet werden nur die ausgefüllten Fragen der Runde.
3. **Lücken einprägen:** Die Auswertung ist eine Liste (Frage, eigene Antwort, Hinweis, Lösung), Lücken zuerst. Falsches und Leeres zeigt die Lösung, teilweise Richtiges in der ersten Runde nur den Hinweis (Lösung über „Lösung zeigen“). Der Hauptknopf „Lücken abfragen“ wird nach einer kurzen Lesezeit frei (3 s je Lücke, höchstens 12 s).
4. **Lücken abfragen:** nur die Lücken, beliebig viele Runden. „Zum Abschluss“ geht jederzeit nach einer Auswertung.

Die Lösung erscheint immer erst nach dem ersten Versuch. Eine Lücke, die danach sitzt, zählt deshalb wie ein richtiger zweiter Versuch im Training, nicht als aufgelöst.

**Ohne KI-Auswertung** (Gast, Tageslimit): dieselben Fragen, danach „Lösungen ansehen“ und selbst vergleichen, ohne Wertung. Schlägt die Auswertung fehl, bleiben die Antworten stehen; möglich sind „Erneut versuchen“ und „Selbst vergleichen“. Bereits bewertete Runden zählen weiter.

### Taskscore und Aggregation

`task_score = Summe der Item-Scores / checkableCount`. Für ein nicht aufgelöstes Item werden der Score der ersten Bewertung `s_1` und der beste Score aller späteren Bewertungen `s_best` gespeichert. Der Item-Score ist `s = s_1 + (s_best - s_1) · w` mit `w = 0,5`. Eine Verbesserung erhöht damit den Score, ersetzt den Erstversuch aber nicht vollständig und kann den Score niemals verschlechtern. Items, die die KI nicht bewerten konnte, bleiben außen vor. Aufgelöste Items (`itemRevealed`) gibt es nur noch in älteren Ereignissen; sie zählen als `0`.

Die Check-Recall-Quote ist wie bei Training das recency-gewichtete Mittel der letzten `N` Taskscores:

```
recall_quote = Σ_i ( d^alter_i * task_score_i ) / Σ_i ( d^alter_i )
```

mit eigenen Parametern `recall_proficiency.window_size` (Default `3`), `recall_proficiency.recency_decay` (Default `0.5`) und dem aus Kompatibilitätsgründen weiter so benannten `recall_proficiency.retry_penalty` als Verbesserungsgewicht `w` (Default `0.5`) in `system_settings` — unabhängig von `proficiency.*`.

### Erfassung und Projektion

`record_user_activity('recall', ...)` schreibt pro abgeschlossenem Durchgang `details.rawItemScores`, `details.firstItemScores`, `details.bestItemScores`, `details.itemAttempts`, `details.itemRevealed`, `details.checkableCount`, `details.revealedCount` plus den kompatiblen `details.itemScores`-Snapshot, `selfOutcome` und `model`. `public._compute_recall_task_score(details, w)` berechnet daraus den Taskscore; Legacy-Events ohne Erst-/Bestscore behalten ihre bisherige Retry-Berechnung. `public.get_user_recall_proficiency()` liefert `overall`/`checks[]`/`byLernbereich` analog zu `get_user_check_proficiency()`; `get_user_activity_overview()` liefert sie zusätzlich unter `recallProficiency`.

### UI

Die Bewertung erscheint inline am jeweiligen Feld: grün, gelb (teilweise) oder rot, KI-Hinweis direkt darunter, Lösung als Schild; leer Gelassenes bleibt neutral. Der Abschluss nennt „2 von 5 sofort gewusst, am Ende 5 von 5“.

## Feynman-Quote (separates, paralleles Read-Model)

Die Feynman-Quote ist **kein Teil** der Trainingsquote und beeinflusst sie nicht. Sie misst, ob jemand fachlich tragfähig erklären kann. Zwei Aktivitäten in derselben Karte (seit 2026-12-25), beide zählen gleich für dieselbe Quote:

- **Behauptungen** (Einstieg): zwei falsche Behauptungen je Check aus `_data/behauptungen/`. Aufgabe: „Erkläre, was daran falsch ist und wie es richtig geht.“
- **Lösungsweg erklären** (anspruchsvoller): zufällig gezogene Aufgabe aus derselben Sammlung wie im Training, je Teilfrage ein Erklärfeld. Umschalter „Behauptungen | Lösungsweg“ links im Kartenkopf, daneben beim Lösungsweg die Aufgabenwahl; dazu der Weg über den Abschluss. Beim Wechsel behält jede Aktivität ihren Stand.

### Bewertung

Ein serverseitiger Proxy (`supabase/functions/feynman-evaluate`) hält den Gemini-API-Key und bewertet beim ersten Prüfen alle Teilfragen eines Durchgangs gebündelt. Bei späteren Prüfungen erhält die KI weiterhin Check-Kontext, Kompetenz, Tipps, Aufgabenstellung, Visual-Kontext, interne Zielantworten, ggf. Referenzbeispiel und alle aktuellen Schülerantworten, bewertet aber ausschließlich die seit ihrer letzten Bewertung geänderten Teilantworten. Ein erneuter Klick ohne Textänderung erzeugt weder eine KI-Anfrage noch einen weiteren Versuch. Die Anfrage nennt mit `modus` (`behauptung` oder `loesungsweg`), welche Anweisung gilt. Bei Behauptungen ist die Auflösung die interne Zielantwort; jede richtige Begründung zählt. Unter 0,8 verrät die Rückmeldung die fehlende Begründung nicht, sondern fragt nach. Beim Lösungsweg ist ein vollständiges Ausrechnen bis zum Endwert nicht zwingend erforderlich, wenn der Lösungsweg fachlich korrekt erklärt ist.

Score-Skala:

- `1.0`: sehr gut erklärt; zentrale Schritte, Begriffe und Begründung sind korrekt
- `0.8`: im Kern gut; kleine Ungenauigkeit oder Lücke
- `0.5`: teilweise brauchbar; ein zentraler Schritt, Begriff oder Zusammenhang fehlt
- `0.0`: fachlich falsch, kaum verwertbar oder leer

### Taskscore und Aggregation

`task_score = Summe der Item-Scores / checkableCount`. Für jedes Item gilt wie bei Recall `s = s_1 + (s_best - s_1) · w` mit `w = 0,5`.  Wer die Lösung aufdeckt („Lösung zeigen“), bekommt für dieses Feld `0` (`itemRevealed`).

**Ein Ereignis je Durchgang:** gespeichert wird, sobald alle Felder gut erklärt oder aufgelöst sind, sonst mit „Zum Abschluss“. Nachbessern verbessert so denselben Durchgang und erzeugt keinen zweiten. Mit dem Abschluss erscheinen alle Auflösungen; das ändert den Score nicht. Fällt die KI aus, bleiben die Erklärungen stehen („Erneut versuchen“ oder „Selbst vergleichen“); ohne jede Bewertung wird nichts gespeichert.

Die Check-Feynman-Quote ist das recency-gewichtete Mittel der letzten `N` Taskscores:

```
feynman_quote = Σ_i ( d^alter_i * task_score_i ) / Σ_i ( d^alter_i )
```

mit eigenen Parametern `feynman_proficiency.window_size` (Default `3`), `feynman_proficiency.recency_decay` (Default `0.5`) und dem aus Kompatibilitätsgründen weiter so benannten `feynman_proficiency.retry_penalty` als Verbesserungsgewicht `w` (Default `0.5`) in `system_settings` — unabhängig von `proficiency.*` und `recall_proficiency.*`.

### Erfassung und Projektion

`record_user_activity('feynman', ...)` schreibt pro abgeschlossenem Durchgang `details.rawItemScores`, `details.firstItemScores`, `details.bestItemScores`, `details.itemAttempts`, `details.itemRevealed`, `details.checkableCount`, `details.revealedCount`, `details.itemScores`, `selfOutcome`, `variante` (`behauptungen` oder `loesungsweg`; ältere Ereignisse ohne Angabe sind Lösungswege), `taskIndex` (nur Lösungsweg) und `model`. `public._compute_feynman_task_score(details, w)` berechnet daraus den Taskscore; Legacy-Events ohne Erst-/Bestscore behalten ihre bisherige Retry-Berechnung. `public.get_user_feynman_proficiency()` liefert `overall`/`checks[]`/`byLernbereich` analog zu Recall.

### UI

Behauptungen: eine zentrierte Spalte, je Behauptung darunter das Erklärfeld. Der Lösungsweg nutzt das breite Aufgabenlayout aus dem Training: links Einleitung/Visualisierung, rechts Teilfragen mit freien Erklärungstextfeldern und Mikrofon. Die Bewertung erscheint unter dem jeweiligen Feld: grün „Gut erklärt.“, gelb „Da fehlt noch etwas.“, rot „Das stimmt noch nicht.“, dazu der Hinweis der KI; er bleibt beim Nachbessern lesbar. Bei Gelb und Rot wartet die Lösung hinter „Lösung zeigen“ bzw. „Auflösung zeigen“. Der freie Abschluss und der Feed-Abschluss werden erst nach einer vollständigen KI-Auswertung aktiv. Dashboard und Kartenheader zeigen die Feynman-Quote als dritte eigenständige Quote neben Training und Recall.

## Warm-Up-Quote (separates, paralleles Read-Model)

Seit 2026-12-14 (`supabase/migrations/20261214120000_warmup_quote.sql`). Grundlage sind die Warm-Up-Ereignisse (`activity_type = 'warmup'`, ein Ereignis je abgeschlossenem Warm-Up) mit `details.steps = [{ typ, attempts, revealed }]` je bewertetem Schritt; ältere Ereignisse zählen rückwirkend.

- **Schrittscore** wie der Feldscore im Training: aufgedeckt `0`, sonst `max(0, 1 - (n - 1) * p)`.
- **Taskscore** = Mittel der Schrittscores (`public._compute_warmup_task_score(details, p)`); Warm-Ups ohne bewertete Schritte erzeugen keinen Taskscore.
- **Warm-Up-Quote** je Check: recency-gewichtetes Mittel der letzten `N` Taskscores, eigene Stellschrauben `warmup_proficiency.window_size` (Default `3`), `warmup_proficiency.recency_decay` (Default `0.5`), `warmup_proficiency.retry_penalty` (Default `0.5`).
- `public.get_user_warmup_proficiency()` liefert `overall`/`checks[]` (mit `lastTaskScore`)/`byLernbereich` wie die übrigen Quoten. Anzeige: Modulabschluss, Spalte Warm-Up der Übersicht.

## Gleichwertigkeit der Modulquoten (entschieden 2026-12-14, noch nicht umgesetzt)

Warm-Up, Training, Test, Recall und Feynman haben je eine Quote nach demselben Muster (Taskscore je Durchgang, recency-gewichtetes Fenster). Sie sollen **gleichwertig und gleichartig** behandelt werden, auch in einer Check-Quote bzw. einem Check-Fortschritt. Wie diese zusammengesetzt und gezeigt wird, entscheidet die Diskussion zu Meine Checks (`lernformate.md`). Bis dahin ist die „Check-Quote“ in Feed, Dashboard und Kompositionen weiter die Trainings-Quote.
