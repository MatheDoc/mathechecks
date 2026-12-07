# Festigen (`check-festigen`)

## Dokumentstatus

Stand 2026-12-07. Format-Dokument zum Zielbild in `../lernformate.md` (Schichten, Player, Regler, Stationen). Dort steht, was für alle Formate gilt; hier steht nur, was Festigen ausmacht. **Offene Fragen** sind Diskussionsgrundlage, nicht entschieden.

Prototyp gebaut, noch nicht verlinkt (zum Testen im ⋮-Menü der Kompetenzliste: „Festigen (Test)“).

## Zweck

Einen bereits erarbeiteten Check mit Abstand stabilisieren und den Kompetenznachweis erbringen. Gleiche Architektur wie Neu lernen (`check-lernen.md`).

| Angabe | Festlegung |
|---|---|
| Lernziel | Den Check mit Abstand sicher abrufen und anwenden; Kompetenznachweis |
| Auswahl | Genau ein Check |
| Reihenfolge | Recall (Vorgehen aus dem Gedächtnis) → Training (neue Aufgabe) → Test |
| Ende | Nach dem Test |
| Abschluss | „Check gefestigt“ mit der Quote dieser Einheit je Schritt (Recall, Training, Test); ohne Test „Einheit beendet“ |
| Anschluss | nach Testergebnis, siehe unten |

Dauer etwa 15–20 Minuten (Recall 3–5, Training 5–10, Test 3–5).

## Didaktische Grundlage

- **Abruf vor Wiederholung:** Der Recall holt das Vorgehen zuerst aus dem Gedächtnis (Testeffekt), bevor gerechnet wird. Erst danach zeigt er die Tipps zum Einprägen und fragt sie ab.
- **Anwenden an neuer Aufgabe:** Das Training bringt eine neue Variante; der Lösungsweg muss ohne Video und Warm-Up gefunden werden.
- **Test am Ende:** Er misst nach Abruf und Anwendung, nicht direkt nach dem Erklären (darum steht er nicht in Neu lernen). Das Testergebnis ist der Kompetenznachweis; „Check gefestigt“ selbst ist ein Ereignis, kein Nachweis.
- **Abstand:** Sinnvoll erst einige Tage nach Neu lernen (wie heute `G` im Feed); Meine Checks wird zeigen, wann ein Check fällig ist.

## Ablauf

| Schritt | Modul | Fertig, wenn | Übergang | Fortschritt im Streifen |
|---|---|---|---|---|
| Recall | `recall` | alle Tipps erkannt oder aufgedeckt (mit Konto); „Recall abschließen“ (ohne Konto) | „Weiter zum Training“, kein Countdown | Start, Merken, Abfragen, dann Anteil erkannter Tipps |
| Training | `training` | jede Teilaufgabe gelöst oder aufgedeckt | „Weiter zum Test“, kein Countdown | Anteil erledigter Teilaufgaben |
| Test | `test` | alle Fragen beantwortet oder übersprungen | „Weiter zum Abschluss“, kein Countdown | Anteil beantworteter Fragen |

- Kein Countdown: Nach allen drei Schritten sollen Rückmeldung und Lösungen gelesen werden.
- Ohne Tipps beim Check entfällt der Recall.
- **Recall ohne Konto:** läuft bis zum Abfragen durch (Kompetenz, Erinnern, Tipps einprägen); die Eingabefelder bleiben gesperrt mit Hinweis auf die Anmeldung, statt „Antworten auswerten“ steht „Recall abschließen“. Die KI-Auswertung und damit die Recall-Quote gibt es nur mit Konto.
- Alle Ereignisse tragen `context_key = check-festigen`; Wertung, Quoten und XP wie in der Bibliothek.

## Abschluss und Anschluss

Gemeinsamer Abschlussbildschirm (`../lernformate.md`, „Player“). **Dein Durchlauf:** drei Zeilen, je eine Quote dieser Einheit: Recall (Taskscore des Durchgangs, nur mit Konto; ohne Konto „abgeschlossen“), Training (wie in Neu lernen: Mittel aller gewerteten Aufgaben der Einheit), Test (Taskscore des Durchgangs; ohne Konto Anteil richtiger Fragen). Test- und Check-Quote (recency-gewichtet über die letzten Durchgänge) stehen nicht als Zeilen im Abschluss, sondern als Zustand in Meine Checks. Mit Konto zeigt die Tendenzzeile darunter, wie sich die Check-Quote durch das Training dieser Einheit entwickelt hat („Check-Quote 72 % → 85 % +13“).

| Lage | Empfehlung | Hauptknopf | daneben |
|---|---|---|---|
| Test nicht gemacht | Der Test gehört zum Festigen | Zum Test | – |
| Test ab 80 % | Der Check sitzt; Erklären als beste Probe | Check erklären (Feynman) | Nächster Check |
| Test 50–79 % | noch eine Aufgabe, in ein paar Tagen erneut festigen | Noch eine Trainingsaufgabe | Nächster Check |
| Test unter 50 % | Check noch einmal mit Video und Warm-Up durcharbeiten | Neu lernen | Noch eine Trainingsaufgabe |

- „Check erklären“ führt bis zum Format Erklären in die Feynman-Seite der Bibliothek.
- Ereignis „Check gefestigt“ (Station „Gefestigt“), sobald der Test abgeschlossen ist, unabhängig vom Ergebnis: Die Station sagt, dass man gefestigt hat; wie gut es sitzt, zeigt die Sicherheit (Quoten).

## Umsetzung

- Format in `assets/js/modules/lernen.js` (`createCheckFestigenFormat`, `buildCheckFestigenFinish`); Aufruf `/lernen.html?format=check-festigen&check_id=…`.
- Einzelkarten: `renderRecallCardForCheck` (`recall.js`), `renderTrainingCardForCheck` (`training.js`), `renderTestCardForCheck` (`test.js`). Regler wie beim Training: `contextKey`, `onProgress(anteil)`, `onReady(rates, ergebnis)` statt Haken und Popup.
- Fortschritt im `localStorage` (`mathechecks.lernen.v1`, Schlüssel `check-festigen:<check_id>`), `erreicht` für „gefestigt“.

## Entschieden (2026-12-07)

- **Recall ohne Konto** wie heute: Der Recall läuft bis zum Abfragen durch, die Eingabe ist gesperrt mit Hinweis auf die Anmeldung; wer sich nicht anmeldet, klickt „Recall abschließen“ und geht weiter.
- **Testfragen:** Beim erneuten Festigen dieselben zehn deterministischen Fragen; Variation nur durch die Reihenfolge der Fragen und der Antworten.
- **Versuchsabzug 0,5** wie in den übrigen Aktivitäten (`quoten.md`).

## Offene Fragen

Beide gehören zu formatübergreifenden Grundsatzdiskussionen (`../lernformate.md`, Nächste Schritte, Strang A):

1. **Abschluss nach Ergebnissen:** Ob „Check gefestigt“ auch bei schwachem Ergebnis gilt und was empfohlen wird, hängt nicht nur am Test, sondern auch an Recall und Training. Heute: Ereignis, sobald der Test abgeschlossen ist; Anschluss nach Testergebnis.
2. **Abstand:** Festigen direkt nach Neu lernen zulassen oder (sanft) auf später verweisen? Teil der Frage, wie die Formate organisiert sind und zusammenhängen.
