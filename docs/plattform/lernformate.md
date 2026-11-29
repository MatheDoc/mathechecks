# Lernformate: Bibliothek, Formate, Player

## Dokumentstatus

Konzept und Zielbild, Stand 2026-11-29. **Noch nicht umgesetzt.** Grundlage für die Neuordnung von Feed, Navigation und Einstieg. Der umgesetzte Feed steht in `feed.md`, die Quoten in `quoten.md`.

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
- **Kompetenzliste** ist eine Sicht auf den Lernbereich, keine Aktivität je Check. Sie geht in der Startseite des Lernbereichs auf: Übersicht der Checks mit Status und Quote sowie einem klaren Einstieg („Hier starten“ bzw. Formate wählen).
- **Flashcards** mischen über einen Lernbereich und sind damit ein Format, kein Bibliotheksmodul.
- **Skript:** Rolle offen (siehe Offene Fragen). Die Tendenz geht zum reinen Lese- und Nachschlagetext des Lernbereichs mit Theorie und Musterbeispielen, ohne eingebettete Trainingsaufgaben.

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
- Der heutige Feed wird zu einem Erzeuger unter mehreren (Format „Festigen“). Er ist nicht mehr die Architektur selbst.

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
| Einstieg (5 min) | Stundenbeginn: einige Recall- und Testfragen gemischt, im Unterricht projizierbar |
| Lernbereich gemischt | Heutige Flashcards: kurze Aufgaben quer durch einen Lernbereich |
| Prüfungsnah / Klausur | Abituraufgabe oder generierte Klausur, zerlegt in die nötigen Checks; braucht eine Oberfläche zur Selbsteinschätzung am Erwartungshorizont. Vorarbeit: Klausurgenerator (`klausuren/`, privates Repo; Inhalte müssten dafür öffentlich werden) |
| Plan bis Termin | Heutige Session: Lernbereiche plus Zieldatum, daraus ein Tagesvorschlag, der aus den anderen Formaten schöpft |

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
| Abschluss-Popup | bleibt für freie Aktivitäten; im Player ersetzt durch den Abschlussbildschirm des Formats |
| Gutschriften, Quoten, XP | bleiben unverändert und bilden schon heute drei getrennte Ebenen ab: was bearbeitet wurde (Gutschrift), wie gut ein Check sitzt (Quoten je Aktivitätstyp), wie viel gelernt wurde (XP). Jede im Player erledigte Aktivität zählt wie heute (Ausnahme offen, siehe Frage 7) |

## Offene Fragen

1. **Skript:** reiner Lesetext oder weiterhin mit eingebetteten Aufgaben und Tipps? Die eingebetteten Aufgaben doppeln das Training und brauchen eine eigene Synchronisation.
2. **Diagnosefragen:** alle Testfragen nutzen oder einzelne als diagnosetauglich markieren (Tendenz: markieren)? Werden in der Diagnose gesehene Fragen in einem zeitnahen Test vermieden (Tendenz: ja, nicht dauerhaft)?
3. **Einstieg für neue Nutzer:** Auf der Startseite die Lernabsicht zuerst, etwa „Neues lernen / Stand prüfen / Festigen / Für die Klausur üben“, dann Lernbereich; für angemeldete Nutzer zusätzlich „Weiterlernen“. Auf der Lernbereichsseite und in Links von Lehrkräften ist der Lernbereich schon gewählt, dort umgekehrt. Bibliothek erreichbar, aber nicht dominant.
4. **Warm-Up als Session-Aktivität:** Mit dem Format Check lernen wird es als Schritt der Kette erfasst. Tendenz: zählt für den Fortschritt, nicht für eine Quote.
5. **Dashboard:** Welche Kennzahlen bleiben sichtbar, wenn Formate eigene Abschlüsse haben (heute drei bis vier Quoten, XP, Stufe, Session-Fortschritt, Tagesziel)?
6. **Session:** Was bleibt von ihr, wenn jedes Format seinen Umfang selbst festlegt? Naheliegend: Session = aktueller Lernumfang (Lernbereiche/Checks, optional Termin), den die Formate als voreingestellte Auswahl nutzen, statt eines Fahrplans. Auch der Name ist zu prüfen: Umgangssprachlich meint „Session“ eine einzelne Sitzung, also das, was eine Einheit im Player ist. Alternativen: „Lernplan“ (wenn ein zeitlicher Plan dahintersteht), „Lernziel“, „Mein Fokus“.
7. **Quote nach Hilfe:** Soll das Training am Ende von Check lernen voll in die Trainingsquote zählen? Direkt nach Video und Warm-Up überschätzt es die Kompetenz. Das Fenster aus drei Aufgaben verdünnt den Wert später; denkbar ist auch ein geringeres Gewicht oder gar keine Wertung.

## Erster Schritt

Prototyp **Check lernen** im Lernbereich Hypothesentests: drei Checks, alle mit Video, Warm-Up und Training. So wird der vollständige Weg erprobt, und der Lernbereich ist schnell durchlaufen. Daran entsteht der Player in seiner einfachsten Form: feste Folge, eine Karte zur Zeit, Überspringen und Fortsetzen, Abschlussbildschirm; die Schnittstelle „nächste Aktivität“ ist aber schon so angelegt, dass spätere Formate dynamisch auswählen können. Den Ersatzweg bei fehlenden Inhalten prüft danach die Binomialverteilung (neun Checks, Video bisher nur bei einem). Anschließend folgt Diagnose als zweiter Erzeuger auf demselben Player.
