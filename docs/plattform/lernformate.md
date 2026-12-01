# Lernformate: Bibliothek, Formate, Player

## Dokumentstatus

Konzept und Zielbild, Stand 2026-12-01. **Noch nicht umgesetzt**, außer einem Prototyp des Players mit dem Format „Check lernen“ (nicht verlinkt):

- Seite `/lernen.html?format=check-lernen&check_id=…` (`lernen.md`, `_includes/module/lernen-content.html`); ohne `check_id` Auswahl per `?lernbereich=…` bzw. der Lernbereiche.
- Player und Format: `assets/js/modules/lernen.js`, Stil `assets/css/lernen.css`; Module liefern Einzelkarten über `renderVideoCardForCheck`, `renderWarmupForCheck`, `renderTrainingCardForCheck`.
- Warm-Up-Daten je Lernbereich als JSON: `lernbereiche/<gebiet>/<lb>/warmup-data.json` (Stub, Layout `_layouts/warmup-data.html`, Quelle bleibt `_data/warmup/`). Neuer Lernbereich → Stub anlegen.
- Übergang: rechts in der Player-Zeile „Überspringen“, nach dem Abschluss einer Aktivität „Weiter zum …“; `startCountdown` (sich füllender Weiter-Knopf, 8 s, mit ✕ anhaltbar, stoppt auch bei Interaktion, wartet bei Video-Vollbild) nach Videoende und fertigem Warm-Up. Training fertig, wenn jede Teilaufgabe gelöst oder aufgedeckt ist (ohne Haken). Ereignisse mit `context_key = check-lernen`; Fortschritt im `localStorage` (`mathechecks.lernen.v1`).
- Bühne (gilt seit 2026-11-30 auch für alle Bibliotheksmodule mit Checks: Training, Test, Recall, Feynman, Video, Warm-Up; `ui/check-stage.js`, ein Check zur Zeit, Wechsel über die Reiter; Maße als Tokens `--stage-gap`, `--stage-actions-h` in `shared.css`): Die Seite scrollt nicht. Alle Karten sind gleich hoch und breit und beginnen an derselben Stelle; gescrollt wird in der Karte. Navigation innerhalb einer Aktivität (Warm-Up: Zurück/Weiter) ist Fußzeile der Karte; unter der Karte ist keine Aktionszeile reserviert (`--stage-actions-h: 0`). Das Video skaliert auf die Kartenhöhe.
- Werkzeugleiste: überall gleich; der Player meldet je Schritt das Modul der laufenden Aktivität, dessen Sperren gelten (z. B. KI-Hilfe nur im Training). Formate wie Diagnose oder Klausur sperren später weiter (z. B. alles außer dem Rechner).
- Freies Springen behält den Stand: Jede Aktivität bleibt nach dem ersten Aufruf ausgeblendet im Dokument (Warm-Up-Karte, Trainingseingaben, Videoposition); nach Neuladen beginnt der Schritt neu.
- Schrittleiste als Ablauf (✓ nur für wirklich Bearbeitetes, Verbindungslinien); Abschluss mit „Dein Durchlauf“ (Video angesehen, Warm-Up-Schritte auf Anhieb, Training: Quote dieses Durchgangs und Check-Quote, „nicht gewertet“ bei eingeblendeten Lösungen) und einer Empfehlung daraus. Grundlage für die Neuordnung von Feed, Navigation und Einstieg. Der umgesetzte Feed steht in `feed.md`, die Quoten in `quoten.md`.

## Ausgangslage

- Die Inhalte sind reichhaltig und hochwertig: je Check Training (Aufgabensammlung), Test, Recall, Feynman, Beispiel und Tipps, oft auch Warm-Up und Video. Dazu kommt das Skript je Lernbereich.
- Die Oberfläche ist nach Modultyp geordnet: Lernbereich wählen, dann Modul, dann Check in der Reiterleiste. Wer weiß, wo etwas liegt, findet es sofort, etwa die Lehrkraft für einen Link. Wer neu ist, findet keinen Weg hindurch.
- Der Feed ist die einzige geführte Lernarchitektur. Er braucht vorab eine Session und schickt neuen Stoff direkt ins Training: Video und Warm-Up gehören nicht zur Kette, sodass am ersten Tag mehrere Trainings ohne Erklärung hintereinander kommen können.
- Wiederholung über die Session hinaus (Retention-Flashcards, „Auffrischen“) ist lerntheoretisch sinnvoll, kommt im Alltag aber kaum an. Flashcards werden insgesamt wenig genutzt.

Leitfrage: **Was lernt man in einer Einheit, und woran merkt man, dass sie geschafft ist?** 20 Minuten sind ein guter Richtwert, weil sie in die Mitte einer 45-Minuten-Stunde passen. Es gibt aber auch kürzere und längere Formate.

Die Formate sind Wege durch vier Phasen des Kompetenzerwerbs: **Erarbeiten** (Check lernen), **Festigen**, **Erhalten** (Auffrischen), **Prüfen und Anwenden** (Diagnose, Prüfungsnah).

## Drei Schichten

| Schicht | Was | Für wen |
|---|---|---|
| **Bibliothek** | Alle Inhalte direkt adressierbar, ohne Voraussetzung, wie heute | Lehrkraft (Links), Lernende mit klarem Ziel („noch eine Aufgabe zu Check 3“) |
| **Formate** | Geführte Wege durch die Bibliothek, jeweils mit Anfang, Ende und Abschluss | Alle, die nicht wissen, wo sie anfangen sollen; Unterricht |
| **Player** | Eine gemeinsame Oberfläche, die eine Folge von Aktivitäten abspielt | technische Grundlage aller Formate |

### Bibliothek

- Es gibt keine harten Sperren. Anders als bei Plattformen, die ihren Lehrplan selbst bestimmen, legt bei MatheChecks die Schule die Reihenfolge fest. Führung geschieht sanft: „empfohlen als Nächstes“, „setzt Check 2 voraus“. Dabei sind inhaltlich notwendige Voraussetzung, empfohlene Reihenfolge und freie Auswahl zu unterscheiden; hinterlegt ist bisher nur die Reihenfolge (Check-Nummer).
- Je Check enthält die Bibliothek Video, Warm-Up, Training, Test, Recall, Feynman und Beispiel.
- Jede Einheit steht in der Bibliothek für sich: keine Links oder Knöpfe zu anderen Aktivitäten (Video-Ende, Warm-Up-Ende). Verbindungen zwischen Aktivitäten regeln ausschließlich die Formate.
- **Kompetenzliste** ist eine Sicht auf den Lernbereich, keine Aktivität je Check. Sie geht in der Startseite des Lernbereichs auf: Übersicht der Checks mit Status und Quote sowie einem klaren Einstieg („Hier starten“ bzw. Formate wählen).
- **Flashcards** mischen über einen Lernbereich und sind damit ein Format, kein Bibliotheksmodul.
- **Skript:** Lese- und Nachschlagetext des Lernbereichs mit Theorie und Beispielen. Der Check-Anker zeigt nur das Beispiel und ist Sprungziel der Check-Reiter; Tipps und Trainingsaufgaben stehen nicht mehr im Skript (umgesetzt 2026-11-30). Tipps und Beispiel stehen in der Werkzeugleiste rechts (Spalte neben dem Rechner), ohne die Seite zu verlassen; das gilt in Bibliothek und Player gleich.

### Formate

Jedes Format ist durch sechs Angaben beschrieben:

| Angabe | Bedeutung |
|---|---|
| **Lernziel** | Was der Nutzer danach können oder wissen soll; definiert das Format über seinen Zweck, nicht über seine Zusammensetzung |
| **Auswahl** | Welche Checks und Aktivitäten; oft wählt der Nutzer am Anfang einen Lernbereich oder eine Teilmenge von Checks |
| **Reihenfolge** | Fest, adaptiv oder gemischt |
| **Ende** | Wann die Einheit vorbei ist: Umfang oder Dauer |
| **Abschluss** | Welche Rückmeldung am Ende kommt |
| **Anschluss** | Welches Format sinnvoll folgt, mit Vorschlag im Abschluss |

Der Abschluss einer Einheit ist ein **Ereignis** („Check erarbeitet“), kein Kompetenznachweis. Kompetenz ist ein **Zustand**, der sich über Test und Quoten zeigt und wieder sinken kann. Die Oberfläche hält beides sprachlich auseinander.

### Player

- Der Player fragt das Format nach der jeweils nächsten Aktivität (Paar aus Check und Aktivitätstyp) und spielt sie ab: eine Karte zur Zeit, Fortschritt („3 von 5“), Abschlussbildschirm mit Anschlussvorschlag. Eine feste Liste ist der einfachste Fall; adaptive Formate brauchen so keinen Umbau.
- Der Player kennt keine Fachlogik. Die vorhandenen Modul-Renderer (eine Karte pro Check) werden wiederverwendet und melden ihre Ergebnisse wie bisher; der Player fasst sie nur für den Abschluss zusammen.
- Eine Einheit lässt sich unterbrechen und fortsetzen. Aktivitäten können übersprungen, die Einheit abgebrochen werden; „übersprungen“ bleibt von „erledigt“ unterschieden.
- Fehlt ein Inhalt (z. B. noch kein Video), überspringt der Player den Schritt oder nutzt den festgelegten Ersatz. Ein Format darf nie an einer leeren Stelle hängen bleiben. Der Ausbaustand je Check (vollständig / mit Ersatzweg / ungeeignet) wird aus den vorhandenen Daten abgeleitet, nicht gepflegt.
- Verdeckte Wiederholung ist eine Funktion des Players: Einheiten können mit ein bis zwei kurzen Abruffragen zu früher erarbeiteten Checks beginnen.
- **Übergänge** zwischen Aktivitäten sind im Player einheitlich und je Format fest (keine Nutzereinstellung). Navigation *innerhalb* einer Aktivität bleibt in deren Karte (z. B. Blättern im Warm-Up); der Übergang sitzt rechts in der Player-Zeile, ohne eigene Leiste unter der Aktivität. Vor dem Abschluss steht dort „Überspringen“, danach „Weiter zum …“, der sich füllt (Countdown) und sich mit ✕ oder jeder Interaktion anhalten lässt. Ausnahme: nach Training oder Test kein Countdown, weil Ergebnis und Lösung gelesen werden sollen. Eigene Abschlusslogiken der Module (Haken, Popup, Links am Ende) entfallen im Player.
- **Seite:** eine einzige Player-Seite, Format und Auswahl als Parameter (z. B. `/lernen.html?format=check-lernen&check=…`), weil Formate wie Festigen oder Diagnose über mehrere Lernbereiche reichen. Warm-Up-Daten kommen als JSON je Lernbereich (gleicher Weg wie im Warm-Up-Modul). Kopfzeile im Player nur Logo, Stufe und Menü. Darunter die **Player-Zeile**, gleich aufgebaut für alle Formate: links „Beenden“, in der Mitte der Fortschritt in der Darstellung des Formats (Check lernen: Schritte mit Linien; Diagnose: „Frage 4 von 12“; Skript lernen: Abschnitte; Klausur: Aufgabennummern), rechts „Überspringen“ bzw. „Weiter“ (Klausur: Restzeit).
- **Kartenmaß systemweit einheitlich** (Bibliothek und alle Formate): eine Kartenhöhe (Bühne unter der Leiste, Scrollen nur in der Karte) und eine Kartenbreite. Keine format- oder modulspezifischen Maße; Unterschiede im Inhalt (z. B. größere Schrift im Test, Video mittig) regelt das Modul innerhalb der Karte. Ausnahme: das Skript als Lesetext in natürlicher Länge.
- Der Player trägt das Format als `context_key` in die Ereignisse ein (heute `free`). So kann das Dashboard später zeigen, über welche Formate eine Quote entstanden ist.
- Der heutige Feed wird zu einem Erzeuger unter mehreren (Format „Festigen“). Er ist nicht mehr die Architektur selbst.

### Modul und Format (Vorschlag, im Grundsatzgespräch zu bestätigen)

Formate sind mehr als Ansichten auf die Inhalte: Sie haben eigene Logik. In die Module greifen sie aber nur über eine schmale, festgelegte Schnittstelle ein.

| | Modul (Aktivität) | Format (Regie) |
|---|---|---|
| Aufgabe | eine Aktivität gut durchführen | Aktivitäten zu einem Lernweg verbinden |
| Zuständig für | darstellen, prüfen, Rückmeldung, Lösungen, Wertung, Ereignis speichern | Auswahl, Reihenfolge, Übergänge, Abschluss, Anschluss, Rahmenbedingungen |
| Beispiele | Training, Test, Warm-Up, Video, Flashcard, Diagnose-Frage, Leseabschnitt | Check lernen, Diagnose, Festigen, Skript lernen, Klausur, Arbeitsblatt |

Die Schnittstelle ist ein kleiner **Katalog von Reglern**, die jedes Modul anbietet und jedes Format einstellt:

| Regler | Werte | z. B. gebraucht von |
|---|---|---|
| Rückmeldung | sofort / am Ende / keine | Klausur, Diagnose: am Ende |
| Lösungen | jederzeit / nach Abgabe / nie | Klausur: nach Abgabe |
| Hilfen | Sperren der Werkzeugleiste (umgesetzt) | Klausur, Diagnose: nur Rechner |
| Aufgabe | zufällig / fest / aus vorgegebenem Pool | Klausur, Diagnose, Arbeitsblatt: fest |
| Zeit | keine / Zeitlimit | Klausur |
| Abschluss | eigenes Popup / meldet an das Format (umgesetzt) | jedes Format: meldet |

- Ein Modul wird **einmal** gebaut und gilt in allen Formaten; Lösungen, Wertung und Prüfung gibt es nur an einer Stelle.
- Neue Formate entstehen vor allem durch Kombination. Braucht ein Format eine neue Aktivitätsart (Flashcard, Diagnose-Frage, Leseabschnitt), entsteht sie als Modul und steht dann allen Formaten zur Verfügung.
- **Eigene Format-Logik** jenseits der Regler: Abschnitte schneiden (Skript lernen, Arbeitsblatt), Wiederholungsabstände (Festigen, Auffrischen), Stand ableiten (Diagnose: sitzt / wackelt / neu), Zusammenstellung und Auswertung (Klausur), Seitenlayout für den Druck (Arbeitsblatt).
- Regel gegen einen wuchernden Katalog: Ein Regler entsteht erst, wenn ein konkretes Format ihn braucht; er wird hier in der Tabelle beschrieben und von allen betroffenen Modulen umgesetzt.
- Heutige Vorläufer der Regler: `freeComplete: false` (Training ohne Haken und Popup), `popup: false` (Warm-Up), `setToolModule` (Sperren der Werkzeugleiste), `context_key`.

## Formate

### Check lernen (Priorität 1)

Neuen Stoff eines Checks erarbeiten, durchgehend nach dem Prinzip des Fadings.

| Angabe | Festlegung |
|---|---|
| Lernziel | Eine Standardaufgabe des Checks erstmals selbst lösen |
| Auswahl | Ein Check |
| Reihenfolge | Video (zuschauen) → Warm-Up (Idee, Zuschauen, Mitmachen) → Training (selbst rechnen) |
| Ende | Nach der ersten vollständig bearbeiteten Trainingsaufgabe; eine zweite wird angeboten, nicht verlangt |
| Abschluss | „Check erarbeitet“ mit Trainingsergebnis; Hinweis, dass der Kompetenznachweis (Test) später in „Festigen“ kommt |
| Anschluss | Nächster Check lernen oder Festigen |

- **Inhaltliche Voraussetzung:** Video und Warm-Up zusammen bereiten ausreichend auf eine typische Trainingsaufgabe vor (Regel in `docs/inhalte.md`). Spezialfälle einzelner Varianten müssen nicht abgedeckt sein.
- **Ersatz bei fehlenden Inhalten:** ohne Video beginnt die Einheit mit dem Warm-Up; ohne Warm-Up übernehmen Beispiel und Tipps die Rolle von Idee und Zuschauen; ohne beides bleiben Beispiel, Tipps und Training.
- **Kein Test direkt danach.** Unmittelbar nach dem Training misst er vor allem das Kurzzeitgedächtnis. Der Test gehört in eine spätere Einheit (Abstand wie heute `G`).
- Dauer je nach Check etwa 15–25 Minuten.

### Diagnose (Priorität 1)

Den aktuellen Stand zu einem Lernbereich oder zu einer Auswahl von Checks feststellen. Eine Diagnose ist etwas anderes als die Vorkenntnisse auf der Startseite: Sie prüft den Stoff selbst, nicht dessen Voraussetzungen.

| Angabe | Festlegung |
|---|---|
| Lernziel | Den eigenen Stand einschätzen und wissen, wo es weitergeht |
| Auswahl | Lernbereich, wahlweise auf einzelne Checks beschränkt |
| Reihenfolge | Ein bis zwei Fragen je Check aus dem vorhandenen Testpool, in Check-Reihenfolge; eine adaptive Abkürzung ist zurückgestellt (wer einen aufbauenden Check kann, beherrscht nicht zwingend alle früheren) |
| Ende | Alle gewählten Checks abgefragt (etwa 10 Minuten bei 9 Checks) |
| Abschluss | Übersicht je Check: sitzt / wackelt / neu / unklar. Bewusst grobe Orientierung, keine Kompetenzmessung; eine einzelne falsche Antwort ergibt „unklar“, nicht „neu“ |
| Anschluss | Der Übergang ist der eigentliche Nutzen der Diagnose: „neu“ führt zu Check lernen beim ersten solchen Check, „wackelt“ zu Training bzw. Festigen dieser Checks, alles „sitzt“ zu Prüfungsnah oder Festigen |

- Es braucht keine neuen Inhalte, die Diagnose nutzt die Testfragen. Single-Choice-Fragen diagnostizieren gröber als eigenes Rechnen, sind aber schnell; Trainingsaufgaben (3–8 Minuten) würden eine Diagnose über einen Lernbereich auf eine Stunde dehnen.
- Ohne Konto bleibt das Ergebnis lokal im Browser und führt trotzdem in die Anschlussformate; mit Konto fließt es dauerhaft in die Vorschläge ein.
- Später denkbar: Diagnose als wiederkehrende Standortbestimmung, nicht nur als Einstieg.

### Festigen

Lernziel: frisch erarbeitete Checks stabilisieren und den Kompetenznachweis erbringen. Gemischtes Wiederholen, die Stärke des heutigen Feeds: reife Folgeschritte (Test, Recall, Feynman, weitere Trainingsvarianten) nach Abstand. Priorität bekommen schwache Checks **und** Checks, deren letzte Bearbeitung lange zurückliegt. Ende nach Umfang (z. B. 4–5 Aktivitäten) oder Dauer (im Unterricht wichtiger), Abschluss mit Quotenentwicklung. Braucht ein Konto, weil es die Lernhistorie nutzt.

### Auffrischen

Lernziel: ältere Inhalte wieder abrufen können. Ersetzt die automatische Retention.

| | Festigen | Auffrischen |
|---|---|---|
| Inhalt | frisch Erarbeitetes, alle Aktivitätstypen | ältere Lernbereiche, kurze Abruffragen (Test, Recall, Flashcards) |
| Anlass | regelmäßig nach dem Lernen | bewusst gewählt, vor Klausuren oder nach Pausen |
| Dauer | 15–20 Minuten | 5–10 Minuten |

Daneben wirkt die verdeckte Wiederholung des Players (Abruffragen zu Beginn einer Einheit), ohne dass der Nutzer ein eigenes Format wählen muss.

### Weitere Formate (später)

| Format | Kern |
|---|---|
| Skript lernen | Lesen und Üben verschränkt: Skriptabschnitt eines Checks (bis zum nächsten Check-Anker), dann dessen Trainingsaufgabe im Player, dann der nächste Abschnitt. Übernimmt die Rolle der früher in das Skript eingebetteten Aufgaben; das Skript selbst ist reiner Lesetext |
| Einstieg (5 min) | Stundenbeginn: einige Recall- und Testfragen gemischt, im Unterricht projizierbar |
| Lernbereich gemischt | Heutige Flashcards: kurze Aufgaben quer durch einen Lernbereich |
| Prüfungsnah / Klausur | Abituraufgabe oder generierte Klausur, zerlegt in die nötigen Checks; braucht eine Oberfläche zur Selbsteinschätzung am Erwartungshorizont. Vorarbeit: Klausurgenerator (`klausuren/`, privates Repo; Inhalte müssten dafür öffentlich werden) |
| Plan bis Termin | Heutige Session: Lernbereiche plus Zieldatum, daraus ein Tagesvorschlag, der aus den anderen Formaten schöpft |
| Kompetenzübersicht | Die Checks eines Lernbereichs oder einer Auswahl als Liste „das wird erwartet“, mit Stand je Check und Selbsteinschätzung; Einstieg in die anderen Formate. Löst das Modul Kompetenzliste ab und trägt die Startseite des Lernbereichs; im Unterricht als Vorschau auf eine Klausur nutzbar |
| Feed | Der heutige Feed als Format: zustandslose Empfehlung der nächsten Aktivität über eine Auswahl; geht in Festigen auf |
| Arbeitsblatt | Zusammenstellung als PDF für den analogen Unterricht: Skriptabschnitte, Beispiele, feste Aufgaben, optional Lösungen. Aus den Tipps lässt sich eine statische Übung bauen (z. B. Lückentext zu Cue und Response). Braucht wie Skript lernen ein nach Checks gegliedertes Skript und den Regler „Aufgabe: fest“ |

## Konto

| Ohne Konto | Mit Konto |
|---|---|
| Bibliothek, Check lernen, Diagnose, Einstieg | zusätzlich KI-Auswertung (Recall, Feynman), Fortschritt, Quoten, XP, Festigen, Auffrischen, Plan bis Termin |

Die KI-Auswertung bleibt kontogebunden (Kontrolle, Tageslimit). Das Konto bekommt einen ehrlichen Mehrwert: Die Plattform erinnert sich und schlägt passend vor, sichtbar als Einstieg **„Weiterlernen“**, der mit einem Klick die sinnvollste nächste Einheit öffnet. Die Anmeldung wird nicht vor dem ersten Lernkontakt verlangt.

## Unterricht

- Lehrkräfte verlinken weiter direkt in die Bibliothek oder geben ein Format mit fester Auswahl vor, z. B. „Check lernen, Binomialverteilung Check 4“ als Link für die 20-Minuten-Phase.
- Lehrer- und Schülerkonten mit Klassenübersicht sind ausdrücklich **nicht** Teil dieses Konzepts. Das ist eine eigene Diskussion, weil es Rollen in der Benutzerverwaltung braucht.

## Was sich am Bestand ändert

| Bestand | Künftig |
|---|---|
| Feed (`get_feed_recommendation`) | Erzeuger des Formats Festigen; die Empfehlungslogik (Prioritätsklassen, Abstand `G`) bleibt nutzbar |
| Session | offen (siehe Offene Fragen); kein Pflichtschritt mehr vor jeder geführten Einheit |
| Retention-Flashcards | entfallen zugunsten von Auffrischen (Datenmodell erst nach Entscheidung anfassen) |
| Kompetenzliste | geht in der Lernbereichs-Startseite auf |
| Flashcards-Modul | Format Lernbereich gemischt |
| Abschluss-Popup | bleibt für freie Aktivitäten, öffnet sich von selbst und hat nur „OK“ (keine Navigation; Haken nur noch bei Start und Flashcards); im Player entfällt es, dort übernehmen Übergang und Abschlussbildschirm des Formats |
| Gutschriften, Quoten, XP | bleiben unverändert und bilden schon heute drei getrennte Ebenen ab: was bearbeitet wurde (Gutschrift), wie gut ein Check sitzt (Quoten je Aktivitätstyp), wie viel gelernt wurde (XP). Jede im Player erledigte Aktivität zählt voll wie heute, auch das Training direkt nach Video und Warm-Up (entschieden 2026-11-29) |

## Offene Fragen

1. **Skript lernen:** Das Skript ist reiner Lesetext mit Beispielen (Aufgaben entfernt 2026-11-30). Offen ist, wie Skript lernen Text und Aufgabe anordnet (nacheinander oder nebeneinander, Aufgabe dann als Karte im Einheitsmaß).
2. **Diagnosefragen:** alle Testfragen nutzen oder einzelne als diagnosetauglich markieren (Tendenz: markieren)? Werden in der Diagnose gesehene Fragen in einem zeitnahen Test vermieden (Tendenz: ja, nicht dauerhaft)?
3. **Einstieg für neue Nutzer:** Auf der Startseite die Lernabsicht zuerst, etwa „Neues lernen / Stand prüfen / Festigen / Für die Klausur üben“, dann Lernbereich; für angemeldete Nutzer zusätzlich „Weiterlernen“. Auf der Lernbereichsseite und in Links von Lehrkräften ist der Lernbereich schon gewählt, dort umgekehrt. Bibliothek erreichbar, aber nicht dominant.
4. **Warm-Up als Session-Aktivität:** Mit dem Format Check lernen wird es als Schritt der Kette erfasst. Tendenz: zählt für den Fortschritt, nicht für eine Quote.
5. **Dashboard:** Welche Kennzahlen bleiben sichtbar, wenn Formate eigene Abschlüsse haben (heute drei bis vier Quoten, XP, Stufe, Session-Fortschritt, Tagesziel)?
6. **Session / Auswahl:** Was bleibt von ihr, wenn jedes Format seinen Umfang selbst festlegt? Vorschlag: „Lernplan“ = Auswahl von Checks über Lernbereiche hinweg, optional mit Termin; kein Fahrplan, sondern die voreingestellte Auswahl, auf die sich alle Formate beziehen können („dieser Lernbereich“ oder „mein Lernplan“, z. B. Klausur und Kompetenzübersicht über mehrere Lernbereiche). Teilbar als Link (Lehrkraft gibt den Umfang einer Klausur vor; geteilte Sessions gibt es technisch schon). Offen: ein Lernplan oder mehrere (parallele Kurse), Name, Zugang.
7. **Wertung unter Rahmenbedingungen:** Zählt eine Aktivität unter Prüfungsbedingungen (keine Rückmeldung, keine Hilfen) für die Quote anders? Bisher zählt alles gleich (entschieden 2026-11-29); `context_key` hält das Format fest, eine andere Gewichtung ließe sich später nachziehen.
8. **Zugang und Verlinkung:** Wo werden Formate gestartet (Startseite, Lernbereichsseite/Kompetenzübersicht, Bibliothek), und wie wählt man zwischen Lernbereich und Lernplan?

## Stand und nächste Schritte

Umgesetzt (Prototyp, noch nicht verlinkt): Player mit Check lernen (siehe Dokumentstatus), einheitliche Bühne und Werkzeugleiste in Bibliothek und Player, Abschluss-Popup ohne Navigation, Skript als Lesetext mit Beispielen, Notizen je Check.

Weiter in getrennten Strängen:

| Strang | Inhalt | Abhängigkeit |
|---|---|---|
| A Lernformate | Grundsatzgespräch (Modul und Format, Lernplan, Zugang), dann Kompetenzübersicht mit Einstieg, Test mit Lernenden, Diagnose, Festigen/Feed mit Flashcards, Skript lernen, Klausur, Arbeitsblatt | Lernplan vor Formaten über Lernbereiche hinweg |
| B Skript | Zielstruktur festgelegt (`docs/inhalte.md`, „Gliederung nach Checks“: `##` Themenblock, `###` je Check mit Anker, `### Exkurs: …`; Prüfskript `lernbereiche/validate_skript.py`, 2026-12-01). Umgestellt: Produktlebenszyklus, Hypothesentests, Zinseszins-, Renten-, Tilgungsrechnung, Lineare Gleichungssysteme (Check 4×4 gestrichen, neuer Check „Parameterabhängige LGS“), Matrizenrechnung (Checks Inverse 4×4, Transponierte und Determinanten gestrichen, Determinante als Exkurs; Check „Matrizen beschreiben“ abgetrennt; 6 Checks). Offen: übrige Lernbereiche (Auswertung, dann Überarbeitung mit `/lernbereich-erstellen`) | Voraussetzung für Skript lernen und Arbeitsblatt |
| C KI-Agent | KI-Hilfe in der Werkzeugleiste live (Edge Function wie Recall/Feynman), Limits, Kosten, Datenschutz bei Minderjährigen; später rollenspezifische Agenten je Modul | unabhängig |
| D Design | einheitliches Farbschema statt vieler Modulfarben (Vorbild Video), Icons statt Emojis, Feinschliff | am Ende |
| E Aufräumen | Feed-Reste nach Festigen abbauen (Kartensteuerung, Haken bei Start und Flashcards), Ladezeit großer Lernbereiche, Dokument in Zielbild und Umsetzungsstand trennen | mit A |
