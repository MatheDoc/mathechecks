# Plattform prüfen

Regeldokument zum Skill `/plattform-pruefen`, Stand 2026-12-30 (erprobt mit zwei Wegen). Spiele haben ein eigenes Regeldokument (`spiele-pruefen.md`), Arbeitsblätter prüft `/arbeitsblatt-erstellen`.

## Was geprüft wird

| Einheit | Frage | Wie oft |
|---|---|---|
| Weg | Kommt jemand ohne Vorwissen ans Ziel? | nach Änderungen an Startseite, Navigation, Abschluss |
| Modul | Stimmen Bedienung, Rückmeldung und Wertung? Ein Check genügt, der Code ist für alle derselbe. | nach Änderungen am Modul |
| Lernbereich | Sind Texte, Zahlen und Lösungen gut? | einmal je Lernbereich, danach bei neuen Sammlungen |

Ob Lernende Lust haben, wo sie aussteigen und ob sie etwas lernen, zeigt nur die Erprobung mit Menschen.

## Rollen für Wege

| Rolle | Gerät | Ziel |
|---|---|---|
| `schueler` | Handy | Klausur morgen, eigene Lücken in einem Thema finden und üben |
| `schwach` | Handy | hat im Unterricht nichts verstanden und will von vorn anfangen |
| `abitur` | Laptop | plant in vier Wochen die Wiederholung mehrerer Themen |
| `lehrkraft` | Laptop | entscheidet über den Einsatz im Kurs, sucht Druckbares und einen Link für die Klasse |

## Kriterien

- **Ziel erreichbar:** ohne Sackgasse; Richtwert höchstens fünf Klicks bis zur ersten Aufgabe.
- **Beschriftung hält, was sie verspricht:** Knopf und Folgeseite passen zusammen.
- **Rückmeldung hilft weiter:** Nach einem Fehler ist klar, was falsch war und wo Hilfe steht.
- **Richtiges zählt als richtig:** übliche Schreibweisen derselben Zahl werden angenommen.
- **Sprache:** natürlich, knapp, ohne unerklärte Abkürzungen. Aufgabentexte beschreiben eine glaubwürdige Situation mit eigenen Sätzen je Szenario statt Baukastensätze („Es werden 81 Bestellungen betrachtet“).
- **Zahlen:** plausibel in der Wirklichkeit, auch die Ergebnisse.
- **Technik:** keine Skriptfehler, nichts abgeschnitten, bei 390 px und 1366 px Breite.

Schwere: **kritisch** (falsch, Sackgasse), **wichtig** (Umweg, Missverständnis, spürbar gebremst), **klein** (Feinschliff).

## Entschieden, nicht melden

- **Test:** 10 Fragen je Check; „Ich will mich prüfen“ führt über die Liste der Checks (2026-12-30). Rückmeldungen zeigen die richtige Antwort, ohne Erklärung und ohne Fehlertext (2027-01-01).
- **Check-Name** steht am Handy nicht auf der Karte, auch nicht vor dem Teststart: Man kommt aus dem Check, und die Karten sind voll genug (2026-12-31).
- **Training:** „Lösungen zeigen“ liefert Zahlen ohne Lösungsweg, das Beispiel lässt sich jederzeit einblenden (2026-12-31).
- **Startseite:** Von den Antworten führt kein Link zur Übersicht des Lernbereichs; sie beantworten eine konkrete Frage, die Übersicht steht in der Navigation (2026-12-31).
- **Handy:** Tipps, Beispiel und Rechner im Menü „⋮“, keine feste Fußleiste, weil sie Höhe kostet; nach einem Fehler führt „Tipps ansehen“ direkt hin (2026-12-30). Das Arbeitsblatt fehlt am Handy in der Modulliste, es ist zum Drucken da.
- **Rundung:** Aufgaben nennen keine Stellenzahl. In der Stochastik gelten 4 Nachkommastellen, wer stärker rundet, merkt es beim Prüfen. Kein Prozentzeichen neben dem Feld; Prozenteingaben zählen (2026-12-30).
- **Wörter im Zahlenfeld:** Ins Feld gehört nur die Zahl, auch als Bruch oder mit %. `376-mal`, `ca. 376` und `5 ME` zählen nicht (2026-12-31).
- **Zinssatz im Training:** `5`, `5 %` und `0,05` zählen. Vor dem Feld steht nicht, welche Größe gesucht ist, das soll man selbst erkennen; das €-Zeichen darf am Handy allein umbrechen (2027-01-01).
- **Tausenderpunkt:** `57.240` zählt nicht, `57 240` schon. Die Trainingsseite weist nicht darauf hin (2026-12-31).
- **Lange Formeln am Handy:** Sie lassen sich in Antwortkarten waagerecht wischen (2026-12-31).
- **Wertung:** Ein Feld, das erst im zweiten Versuch stimmt, zählt halb (`quoten.md`).
- **`Bcd(a;b;n;p)`** in Beispielen: erklärt im Skript und einmal im Beispiel zu Check 3, nicht jedes Mal (2026-12-30).
- **Kosten:** „zurzeit kostenlos“ steht auf der Konzeptseite unter „Für Lehrkräfte“ (2026-12-30).
- **Abschlusskarten:** Empfohlen wird immer das nächste Modul der festen Kette, unabhängig vom Ergebnis, daneben steht „Wiederholen“; im Training lädt es eine andere Aufgabe. Die Karten bleiben vorerst so (2027-01-01, `lernformate.md`, „Modulabschluss“).
- **Kästchen „existieren nicht“:** Die Beschriftung färbt sich beim Prüfen mit, auch ohne Kreuz: Angekreuzt oder nicht ist die Antwort (2027-01-01).
- **Terme mit mehreren Feldern am Handy** brechen um, keine schmaleren Felder dafür (2027-01-01).
- **Rechner:** versteht `sqrt(50)`, nicht `√50` (2027-01-01).
- **Gestaltung in Graustufen**, keine Farben je Modul.
- **Schranken und Anlass:** Aufgaben müssen nicht begründen, warum gerade diese Wahrscheinlichkeit oder Größe gesucht ist; krumme Schranken wie „höchstens 13 %“ sind in Ordnung (2026-12-30).
- **Sammlungen:** 20 Aufgaben gleicher Bauart; Umformaufgaben ohne Sachkontext; Testfragen ohne Sachkontext.
- **Videos:** Am Ende erscheint „Weiter“; im Prüfbrowser laufen sie nicht.

## Berichte

`docs/plattform/pruefberichte/<art>-<gegenstand>.md`: Kopf mit Datum, Stand, Rollen und Geräten; offene Befunde nach Schwere mit Vorschlag und Aufwand; Verworfenes mit Grund; „Fragen an die Erprobung“; „Nicht geprüft“. Bei einer Wiederholung Erledigtes streichen.
