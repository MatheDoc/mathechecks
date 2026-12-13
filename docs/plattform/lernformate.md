# Lernformate: Bibliothek, Formate, Player

## Dokumentstatus

Zielbild, Stand 2026-12-02 (nach dem Grundsatzgespräch zu Modul und Format, Stoffauswahl und Zugang). Was davon schon gebaut ist, steht am Ende unter **Umsetzungsstand**; alles andere ist Konzept. Der umgesetzte Feed steht in `feed.md`, die Quoten in `quoten.md`.

Jedes Format bekommt ein eigenes Dokument in `lernformate/<format-key>.md` (bisher: `check-lernen.md`, `check-festigen.md`, `arbeitsblatt.md`). Dieses Dokument behält das Gemeinsame (Schichten, Player, Regler, Stationen, Zugang) und je Format eine Kurzbeschreibung mit Verweis.

## Ausgangslage

- Die Inhalte sind reichhaltig und hochwertig: je Check Training (Aufgabensammlung), Test, Recall, Feynman, Beispiel und Tipps, oft auch Warm-Up und Video. Dazu kommt das Skript je Lernbereich.
- Die Oberfläche ist nach Modultyp geordnet: Lernbereich wählen, dann Modul, dann Check in der Reiterleiste. Wer weiß, wo etwas liegt, findet es sofort, etwa die Lehrkraft für einen Link. Wer neu ist, findet keinen Weg hindurch.
- Der Feed ist die einzige geführte Lernarchitektur. Er braucht vorab eine Session und schickt neuen Stoff direkt ins Training: Video und Warm-Up gehören nicht zur Kette, sodass am ersten Tag mehrere Trainings ohne Erklärung hintereinander kommen können.
- Wiederholung über die Session hinaus (Retention-Flashcards, „Auffrischen“) ist lerntheoretisch sinnvoll, kommt im Alltag aber kaum an. Flashcards werden insgesamt wenig genutzt.

Leitfrage: **Was lernt man in einer Einheit, und woran merkt man, dass sie geschafft ist?** 20 Minuten sind ein guter Richtwert, weil sie in die Mitte einer 45-Minuten-Stunde passen. Es gibt aber auch kürzere und längere Formate.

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
- **Übersicht** (Lernbereichsseite, umgesetzt 2026-12-13, ersetzt Start und Kompetenzliste): Navigationsseite, nicht mit Meine Checks zu verwechseln. Für Gäste und Angemeldete gleich, ohne Stand je Check; Angemeldete sehen dezent die Quote je Modul. Je Check „Neu lernen“ und „Festigen“ sowie alle Module in festen Spalten (Arbeitsblatt, wo vorhanden). Später möglich: Formate über den ganzen Lernbereich (Wo stehe ich?, Karteikarten, Probeklausur) und „zu Meine Checks hinzufügen“. Offen: ob Neu lernen und Festigen hier bleiben oder zu Meine Checks wandern; wo Formate über mehrere Lernbereiche starten.
- **Skript:** Lese- und Nachschlagetext des Lernbereichs mit Theorie und Beispielen. Der Check-Anker zeigt nur das Beispiel und ist Sprungziel der Check-Reiter. Tipps und Beispiel stehen in der Werkzeugleiste rechts, ohne die Seite zu verlassen; das gilt in Bibliothek und Player gleich.

### Formate

Jedes Format ist durch sechs Angaben beschrieben:

| Angabe | Bedeutung |
|---|---|
| **Lernziel** | Was der Nutzer danach können oder wissen soll; definiert das Format über seinen Zweck, nicht über seine Zusammensetzung |
| **Auswahl** | Welcher Umfang an Checks zulässig ist (siehe Stoffauswahl) und welche Aktivitäten |
| **Reihenfolge** | Fest, adaptiv oder gemischt |
| **Ende** | Wann die Einheit vorbei ist: Umfang oder Dauer |
| **Abschluss** | Welche Rückmeldung am Ende kommt |
| **Anschluss** | Welches Format sinnvoll folgt, mit Vorschlag im Abschluss |

**Anschluss: der kleinste Schritt, der die Lücke schließt.** Fehlt Verständnis (Check neu), ist der Anschluss ein Format (Neu lernen); fehlt Übung (Check wackelt oder unklar), ein einzelnes Modul (eine Trainingsaufgabe). Auch ein einzelnes Modul öffnet sich im Player, nicht in der Bibliothek, damit der Schritt zählt und der Rückweg bleibt. Bei Formaten über mehrere Checks (Wo stehe ich?, Karteikarten, Probeklausur) ist der Abschluss eine **Arbeitsliste**: je Check ein gezielter Schritt, Erledigtes wird abgehakt, nach jedem Schritt zurück zur Liste; darüber höchstens ein Hauptvorschlag.

Der Abschluss einer Einheit ist ein **Ereignis** („Check erarbeitet“), kein Kompetenznachweis. Kompetenz ist ein **Zustand**, der sich über Test und Quoten zeigt und wieder sinken kann. Die Oberfläche hält beides sprachlich auseinander.

### Player

- Der Player fragt das Format nach der jeweils nächsten Aktivität (Paar aus Check und Aktivitätstyp) und spielt sie ab: eine Karte zur Zeit, Fortschritt („3 von 5“), Abschlussbildschirm mit Anschlussvorschlag. Eine feste Liste ist der einfachste Fall; adaptive Formate brauchen so keinen Umbau.
- Der Player kennt keine Fachlogik. Die vorhandenen Modul-Renderer (eine Karte pro Check) werden wiederverwendet und melden ihre Ergebnisse wie bisher; der Player fasst sie nur für den Abschluss zusammen.
- Eine Einheit lässt sich unterbrechen und fortsetzen. Aktivitäten können übersprungen, die Einheit abgebrochen werden; „übersprungen“ bleibt von „erledigt“ unterschieden.
- Fehlt ein Inhalt (z. B. noch kein Video) oder eine Voraussetzung (z. B. kein Konto für Recall), überspringt der Player den Schritt oder nutzt den festgelegten Ersatz. Ein Format darf nie an einer leeren Stelle hängen bleiben. Der Ausbaustand je Check (vollständig / mit Ersatzweg / ungeeignet) wird aus den vorhandenen Daten abgeleitet, nicht gepflegt.
- Verdeckte Wiederholung ist eine Funktion des Players: Einheiten können mit ein bis zwei kurzen Abruffragen zu früher erarbeiteten Checks beginnen.
- **Abschlussbildschirm** für alle Formate gleich aufgebaut (umgesetzt 2026-12-05, `renderFinishScreen` in `lernen.js`): Kopf mit Format, Ereignis und Gegenstand; **Dein Durchlauf** (genau eine Zeile je Schritt mit einem Wert: der **Quote dieser Einheit**, bei mehreren Durchgängen eines Moduls deren Mittel; Aktivitäten ohne Quote wie Video mit Zustand; keine Check-Quote-Zeile, denn sie mischt frühere Durchgänge hinein und gehört als Zustand zu Meine Checks; entschieden 2026-12-07). Darunter, nur mit Konto und wenn die Einheit trainiert hat, eine **Tendenzzeile** „Check-Quote 72 % → 85 % +13“: Stand vor der ersten bis nach der letzten Trainingsaufgabe der Einheit, als Motivation (ohne Vorwert „jetzt X %“, gleich „unverändert“; Rückgang neutral, Zuwachs grün; ergänzt 2026-12-07); **Wie geht es weiter?** (hervorgehoben, eine Empfehlung, genau ein Hauptknopf, bei Formaten über mehrere Checks die Arbeitsliste); Fußzeile mit Nebenwegen. Das Format liefert nur die Inhalte. Kein hartes Tor: Der Abschluss ist immer erreichbar; das Ereignis benennt ehrlich, was passiert ist, und der Anschluss legt den fehlenden Schritt nahe.
- **Übergänge** zwischen Aktivitäten sind im Player einheitlich und je Format fest (keine Nutzereinstellung). Navigation *innerhalb* einer Aktivität bleibt in deren Karte (z. B. Blättern im Warm-Up); der Übergang sitzt rechts in der Player-Zeile, ohne eigene Leiste unter der Aktivität. „Weiter zum …“ erscheint erst, wenn die Aktivität fertig ist; nach passiven Schritten (Video, Warm-Up) füllt er sich (Countdown) und lässt sich mit ✕ oder jeder Interaktion anhalten. Nach Recall, Training und Test kein Countdown, weil Ergebnis und Lösung gelesen werden sollen. Einen Knopf „Überspringen“ gibt es nicht: Springen geht über die Streifen (entschieden 2026-12-07). Eigene Abschlusslogiken der Module (Haken, Popup, Links am Ende) entfallen im Player.
- **Seite:** eine einzige Player-Seite, Format und Stoffauswahl als Parameter (z. B. `/lernen.html?format=check-lernen&check=…`), weil Formate über mehrere Lernbereiche reichen. Während einer Einheit **entfällt die Kopfzeile der Seite**, damit Platz und Fokus beim Player liegen (entschieden 2026-12-07). Oben steht nur die **Player-Zeile**, gleich aufgebaut für alle Formate: links ✕ (Beenden), in der Mitte der Fortschritt, rechts „Weiter“ (nur nach dem Abschluss eines Schritts). Fortschritt bei Einheiten mit Schritten (Neu lernen, Festigen): **ein schmaler Streifen je Schritt** mit Namen darunter, der sich mit dem Fortschritt im Modul füllt (Video: Abspielstand; Warm-Up: fertige Karten; Recall: Phasen und erkannte Tipps; Training: erledigte Teilaufgaben; Test: beantwortete Fragen); Antippen springt zum Schritt, nach vorn übergangene Schritte gelten als übersprungen. Andere Formate zeigen den Fortschritt in ihrer Darstellung (Wo stehe ich?: „Frage 4 von 12“; Skript lernen: Abschnitte; Probeklausur: Aufgabennummern).
- **Kartenmaß systemweit einheitlich** (Bibliothek und alle Formate): eine Kartenhöhe (Bühne unter der Leiste, Scrollen nur in der Karte) und eine Kartenbreite. Keine format- oder modulspezifischen Maße; Unterschiede im Inhalt (z. B. größere Schrift im Test, Video mittig) regelt das Modul innerhalb der Karte. Ausnahme: das Skript als Lesetext in natürlicher Länge.
- **Werkzeugleiste** rechts überall gleich; der Player meldet je Schritt das laufende Modul, dessen Sperren gelten (gesperrte Werkzeuge ausgegraut mit Grund).
- Der Player trägt das Format als `context_key` in die Ereignisse ein (heute `free`). So lässt sich später zeigen, über welche Formate eine Quote entstanden ist.

### Modul und Format (bestätigt 2026-12-02)

Formate sind mehr als Ansichten auf die Inhalte: Sie haben eigene Logik. In die Module greifen sie aber nur über eine schmale, festgelegte Schnittstelle ein.

| | Modul (Aktivität) | Format (Regie) |
|---|---|---|
| Aufgabe | eine Aktivität gut durchführen | Aktivitäten zu einem Lernweg verbinden |
| Zuständig für | darstellen, prüfen, Rückmeldung, Lösungen, Wertung, Ereignis speichern | Auswahl, Reihenfolge, Übergänge, Ende, Abschluss, Anschluss, Rahmenbedingungen |
| Beispiele | Training, Test, Warm-Up, Video, Recall, Karteikarte, Leseabschnitt, Selbstkorrektur | Neu lernen, Festigen, Wo stehe ich?, Karteikarten, Probeklausur, Arbeitsblatt |

Die Schnittstelle ist ein kleiner **Katalog von Reglern**, die jedes Modul anbietet und jedes Format einstellt:

| Regler | Werte | z. B. gebraucht von |
|---|---|---|
| Rückmeldung | sofort / am Ende / keine | Wo stehe ich?: am Ende |
| Lösungen | jederzeit / nach Abgabe / nie | Wo stehe ich?: nach Abgabe |
| Hilfen | Sperren der Werkzeugleiste (umgesetzt) | Wo stehe ich?, Probeklausur: nur Rechner und Notizen |
| Aufgabe | zufällig / fest / aus vorgegebenem Pool | Wo stehe ich?: Pool; Arbeitsblatt: fest |
| Zeit | keine / Zeitlimit | Probeklausur (optional) |
| Abschluss | eigenes Popup / meldet an das Format (umgesetzt) | jedes Format: meldet |

- **Regler sind Aufrufparameter, kein Zustand.** Das Format übergibt je Schritt eine Konfiguration (etwa `renderTest(check, { feedback: 'end', task: 'pool' })`). Jedes Modul erklärt, welche Werte es kann; verlangt ein Format einen Wert, den ein Modul nicht kann, startet das Format nicht, statt still zurückzufallen.
- **Ergebnisse speichert nur das Modul.** Lösungen, Wertung, Quoten und Gutschriften gibt es nur an einer Stelle; ein Modul wird einmal gebaut und gilt in allen Formaten. Das Format setzt nur den `context_key`.
- **Format-Ereignisse** („Check erarbeitet“, „Check gefestigt“, Diagnoseergebnis, Selbstkorrektur der Probeklausur) speichert das Format selbst: ohne Konto im Browser, mit Konto dauerhaft in einer eigenen kleinen Tabelle (Arbeitstitel `format_runs`). Sie tragen Meine Checks und „Weiterlernen“.
- **„Fertig“ meldet das Modul, „Ende“ entscheidet das Format.** Das Modul meldet nur, dass die Aktivität fertig ist und mit welchem Ergebnis; ob die Einheit damit vorbei ist, entscheidet das Format.
- Neue Formate entstehen vor allem durch Kombination. Eine neue Aktivitätsart entsteht nur, wenn kein Modul mit Reglern reicht (die Diagnose-Frage ist das Testmodul mit Reglern, kein eigenes Modul); sie steht dann allen Formaten zur Verfügung.
- **Eigene Format-Logik** jenseits der Regler: Abschnitte schneiden (Skript lernen, Arbeitsblatt), Stand ableiten (Wo stehe ich?: sitzt / wackelt / neu / unklar), Zusammenstellung (Probeklausur), Seitenlayout für den Druck (Dokumente).
- Regel gegen einen wuchernden Katalog: Ein Regler entsteht erst, wenn ein konkretes Format ihn braucht; er wird hier in der Tabelle beschrieben und von allen betroffenen Modulen umgesetzt.
- Heutige Vorläufer der Regler: `freeComplete: false` (Training ohne Haken und Popup), `popup: false` (Warm-Up), `setToolModule` (Sperren der Werkzeugleiste), `context_key`.

## Grundmodell der Formate

### Stoffauswahl

**Jedes Format bekommt eine Stoffauswahl als Eingabe** und gibt an, welchen Umfang es verträgt: genau ein Check, ein Teil eines Lernbereichs, ein ganzer Lernbereich oder beliebige Checks über Lernbereiche hinweg. Ein Lernbereich ist eine fertige Stoffauswahl, ein einzelner Check eine Auswahl mit einem Element. Die Oberfläche zeigt zu einer Auswahl nur die Formate, die dazu passen.

Eine Stoffauswahl ist im Kern eine Liste von `check_id`s und passt in eine URL. Sie lässt sich deshalb ohne Konto teilen (Lehrkraft gibt den Umfang einer Klausur vor).

### Drei Arten

| Art | Dauer | Oberfläche | Formate |
|---|---|---|---|
| **Einheit** | 5–25 min, eine Sitzung | Player: Aktivität als Karte | Neu lernen, Festigen, Erklären, Wo stehe ich?, Karteikarten, Skript lernen |
| **Dokument** | Bearbeitung offline | Player: druckfertiges Dokument (PDF) in der Bühne, Lösung dazu | Probeklausur, Arbeitsblatt |
| **Vorhaben** | Tage bis Wochen | eigene Übersichtsseite | Meine Checks |

Einheit und Dokument liegen in der Oberfläche nah beieinander: Player-Zeile oben, darunter die Bühne, rechts die Werkzeugleiste. Beim Dokument zeigt die Bühne statt einer Aktivität das Dokument; Rechner und Notizen bleiben nutzbar, Tipps und KI-Hilfe sind ausgegraut.

### Namen in der Oberfläche

Das Wort „Format“ kommt in der Oberfläche nicht vor. Sie fragt „Was möchtest du tun?“ und antwortet mit Verben. Namen motivierend, aber nicht kindisch (Arbeitstitel):

| intern | Oberfläche |
|---|---|
| `check-lernen` | Neu lernen |
| `check-festigen` | Festigen |
| `check-erklaeren` | Erklären |
| `diagnose` | Wo stehe ich? |
| `karteikarten` | Karteikarten |
| `skript-lernen` | Skript lernen |
| `probeklausur` | Probeklausur |
| `arbeitsblatt` | Arbeitsblatt |
| Vorhaben | Meine Checks |

Soziale Formate (z. B. ein Duell zu zweit) sind didaktisch wertvoll, aber nicht Teil dieses Konzepts; sie brauchen eine eigene Diskussion.

## Einheiten

### Neu lernen (`check-lernen`, Priorität 1)

Neuen Stoff eines Checks erarbeiten, durchgehend nach dem Prinzip des Fadings: Video (zuschauen) → Warm-Up (Idee, Zuschauen, Mitmachen) → Training (selbst rechnen). Ende nach der ersten vollständig bearbeiteten Trainingsaufgabe, Abschluss „Check erarbeitet“, kein Test direkt danach. Festlegungen, Ersatzwege, Zugänglichkeit, Umsetzung und offene Fragen: `lernformate/check-lernen.md`.

### Festigen (`check-festigen`, Priorität 1)

Einen bereits erarbeiteten Check mit Abstand stabilisieren und den Kompetenznachweis erbringen: Recall → Training → Test, Abschluss „Check gefestigt“, Anschluss nach dem Testergebnis (Erklären, Training oder Neu lernen). Recall ohne Konto mit „Recall abschließen“. Festlegungen, Umsetzung und offene Fragen: `lernformate/check-festigen.md`.

### Erklären (`check-erklaeren`)

Einen Check der KI als Lernpartner erklären (Feynman). Das Modul ist selbst schon das Format; es läuft allein im Player-Rahmen mit Abschluss und Anschluss.

| Angabe | Festlegung |
|---|---|
| Lernziel | Den Check so verstanden haben, dass man ihn erklären kann |
| Auswahl | Genau ein Check |
| Reihenfolge | Feynman |
| Ende | Erklärung ausgewertet |
| Abschluss | „Check erklärt“ mit Feynman-Rückmeldung |
| Anschluss | Nächster fälliger Check |

- Braucht ein Konto (KI). Ohne Konto bleibt der Ersatz in der Karte (Kopieren für einen eigenen KI-Partner).
- Die wirksamste und zugleich unbeliebteste Aktivität. Sie bekommt Sichtbarkeit als höchste Station im Stand je Check (siehe Meine Checks) und als Angebot im Abschluss von Festigen.

### Wo stehe ich? (`diagnose`, Priorität 1)

Den aktuellen Stand zu einer Stoffauswahl feststellen und Lücken gezielt beheben. Eine Diagnose prüft den Stoff selbst, nicht dessen Voraussetzungen (anders als die Vorkenntnisse auf der Startseite).

| Angabe | Festlegung |
|---|---|
| Lernziel | Den eigenen Stand einschätzen und wissen, wo es weitergeht |
| Auswahl | Beliebige Checks, auch über Lernbereiche hinweg |
| Reihenfolge | Ein bis zwei Fragen je Check aus dem Kurzfragen-Pool (siehe Karteikarten), **gemischt** über die Checks; Module mit Reglern „Rückmeldung: am Ende“, „Aufgabe: aus Pool“ |
| Ende | Alle gewählten Checks abgefragt (etwa 10 Minuten bei 9 Checks) |
| Abschluss | Übersicht je Check: sitzt / wackelt / neu / unklar. Bewusst grobe Orientierung, keine Kompetenzmessung; eine einzelne falsche Antwort ergibt „unklar“, nicht „neu“ |
| Anschluss | Die **Behebung** ist kein eigenes Format, sondern die Arbeitsliste im Abschluss: „neu“ → Neu lernen, „wackelt“ → Festigen, „unklar“ → eine Trainingsaufgabe, alles „sitzt“ → Probeklausur |

- Es braucht keine neuen Inhalte. Single-Choice-Fragen diagnostizieren gröber als eigenes Rechnen, sind aber schnell; Trainingsaufgaben würden eine Diagnose über einen Lernbereich auf eine Stunde dehnen.
- Ohne Konto bleibt das Ergebnis im Browser und führt trotzdem in die Anschlussformate.

### Karteikarten (`karteikarten`)

Kurze Abfrage quer durch eine Stoffauswahl, nah an der Logik des heutigen Flashcard-Moduls (Vorderseite, Aufdecken, Selbsteinschätzung). Löst das Flashcards-Modul und die Retention-Flashcards ab. Braucht vermutlich eine eigene Gestaltung.

- **Kurzfragen-Pool**, gemeinsam mit Wo stehe ich?: Inhalte, deren Antwort direkt abrufbar ist, aus drei Quellen:
  - Tipps (Cue/Response), wo der Cue die Antwort eindeutig bestimmt (`P(X=k)` → „Wahrscheinlichkeit für genau k Treffer“, aber nicht „4.“ → Vorgehen);
  - Testfragen, als Karteikarte ohne Antwortauswahl;
  - Trainingsaufgaben, bei denen ohne lange Rechnung etwas direkt abgelesen werden kann.

  Taugliche Inhalte werden in den Daten markiert (Arbeitstitel `kurz: true`).
- **Wiederholung mit Abstand auf Ebene des Checks**, nicht je Karte (keine Lernkartei-Fächer): Die Karten kommen bevorzugt aus fälligen oder unsicheren Checks (siehe Meine Checks).
- **Anbindung an die Module** über den Abschluss: Arbeitsliste mit gezieltem Schritt für Checks mit vielen „wusste ich nicht“.

### Skript lernen (`skript-lernen`, später)

Lesen und Üben verschränkt: Skriptabschnitt eines Checks (bis zum nächsten Check-Anker), dann dessen Trainingsaufgabe, dann der nächste Abschnitt. Übernimmt die Rolle der früher in das Skript eingebetteten Aufgaben; digitale Schwester des Arbeitsblatts (gleiche Zusammenstellung, andere Darstellung). Setzt das nach Checks gegliederte Skript voraus (Strang B).

## Dokumente

### Probeklausur (`probeklausur`)

Eine Klausur aus der Stoffauswahl, als PDF erzeugt, mit Musterlösung und Selbstkorrektur.

| Angabe | Festlegung |
|---|---|
| Lernziel | Vollständige schriftliche Lösungen unter Klausurbedingungen; Überblick, wo man steht |
| Auswahl | Beliebige Checks, auch über Lernbereiche hinweg |
| Reihenfolge | Aufgaben je Lernbereich, darin Teilaufgaben in Check-Reihenfolge |
| Ende | Selbstkorrektur abgeschlossen |
| Abschluss | Punkte je Teilaufgabe und gesamt |
| Anschluss | Je schwacher Teilaufgabe der zugehörige Check: Neu lernen oder Festigen |

- **Inhalte:** je Check eine Klausur-Teilaufgabe, vorab erzeugt (mit dem bestehenden Klausur-Skill), im öffentlichen Repo abgelegt und zur Laufzeit nur zusammengesetzt. In angewandten Lernbereichen (z. B. Produktlebenszyklus, Finanzmathematik) **ein Szenario je Lernbereich**; in innermathematischen (z. B. lineare Gleichungssysteme) ist das nicht nötig.
- **Jede Teilaufgabe für sich lösbar:** Wo sie auf früheren Teilen aufbaut, nennt sie Kontrollergebnisse („Zur Kontrolle: …“), wie im Abitur. Sonst lassen sich Checks nicht frei herausgreifen.
- **Keine Doppelung zum Training:** Das Training prüft einzelne Ergebnisse. Die Probeklausur bewertet die vollständige schriftliche Lösung. Deshalb gibt es keine Eingabeprüfung, sondern eine **Selbstkorrektur an der Musterlösung** mit Punkten je Teilaufgabe.
- Ablauf im Player: Dokument (Aufgabe, als PDF druckbar) → Bearbeitung auf Papier → Musterlösung und Selbstkorrektur je Teilaufgabe → Abschluss mit Anschluss je Check.

### Arbeitsblatt (`arbeitsblatt`)

Druckfertiges Blatt zu einem Check für den analogen Unterricht, von der Lehrkraft verteilt, Lösungsblatt getrennt und zuschaltbar. Festes Gerüst aus deterministischen Bausteinen (Kopf, Lernziel, Musterbeispiel, Trainingsaufgabe, Fehler finden, Abschlusscheck aus dem Test) und KI-Stellen, die je Check einmal nach festen Regeln erzeugt und durchgesehen werden (Szenario, Verständnisfrage, Infotext, Überblick aus den Tipps, hinführende Aufgaben, Sternchenaufgabe). Erstellen bei Bedarf; das Skript bleibt Quelle. Gerüst, Regeln, Prototyp und offene Fragen: `lernformate/arbeitsblatt.md`.

## Vorhaben: Meine Checks

Die Seite für eine längerfristige Stoffauswahl (z. B. Stoff der nächsten Klausur), optional mit Termin („Meine Checks · Klausur 14. Januar“). Löst Session, Dashboard (Session-Ansicht) und Kompetenzliste ab. Braucht ein Konto.

- **Liste der Checks** mit dem Stand je Check (siehe unten) und je Check dem passenden nächsten Schritt (Neu lernen, Festigen, Erklären).
- **Formate über die ganze Auswahl:** Wo stehe ich?, Karteikarten, Probeklausur.
- **Wiederholung mit Abstand**, ohne eigenes Format: „fällig“ aus letzter Bearbeitung und Sicherheit; die Empfehlungslogik des Feeds (Prioritätsklassen, Abstand `G`) bleibt nutzbar. Ersetzt Auffrischen und die automatische Retention.
- **„Weiterlernen“:** ein Klick öffnet die sinnvollste nächste Einheit aus Meine Checks.
- Lebendig und interaktiv (Fortschritt sichtbar, Selbsteinschätzung direkt in der Liste), keine Filter.
- Erst einmal **genau eine** Auswahl je Nutzer. Ein geteilter Link fragt: „In Meine Checks übernehmen?“

### Stand je Check

Zwei Ebenen, die nicht vermischt werden (Ereignis und Zustand, siehe Formate):

| Ebene | Was | Quelle | Kann sinken? |
|---|---|---|---|
| **Stationen** | was man gemacht hat | abgeschlossene Check-Formate: **Gelernt** (Neu lernen), **Gefestigt** (Festigen), **Erklärt** (Erklären) | nein |
| **Sicherheit** | wie gut es sitzt | Quoten: Hauptanzeige die Check-Quote (Training, `quoten.md`); Recall-, Feynman- und Testergebnis als Details | ja |

- Die Stationen entsprechen mit Absicht eins zu eins den drei Einheiten zu einem einzelnen Check und bilden eine Stufenfolge, z. B. als Lämpchen.
- Stationen entstehen nur über Formate. Freie Arbeit in der Bibliothek hebt die Sicherheit, setzt aber keine Station.
- **„Fällig“ ist keine Station**, sondern ein Hinweis aus Zeit seit der letzten Bearbeitung und Sicherheit („Festigen empfohlen“).
- Ein Check ohne Station ist neu; einen eigenen Zustand dafür gibt es nicht.
- Optional eine Selbsteinschätzung als dritte, subjektive Angabe.

### Statistik

Eigene Seite mit kontoweiten Daten: Durchschnittsquoten, XP, Stufe, Aktivität über die Zeit (das, was heute in der rechten Spalte des Dashboards steht). Keine Filter nach Session oder Auswahl; die auswahlbezogene Sicht ist Meine Checks.

## Zugang

- **Startseite** mit drei Wegen:
  - **Meine Checks** (heute Dashboard): die eigene aktuelle Situation, mit „Weiterlernen“.
  - **Lernbereiche**: Stöbern in der Bibliothek, gezielt anwählen.
  - **Suchfeld** „Was willst du lernen?“: Die Eingabe wird klug verarbeitet und trifft Checks (über die Kompetenztexte) und Lernbereiche. Ein Check-Treffer startet **Neu lernen**; das muss vor dem Klick erkennbar sein. Neben dem Feld Knöpfe für die Formate, „Neu lernen“ vorgewählt (z. B. auch Festigen, Wo stehe ich?). Die Treffer sind Inhalte, nicht Kombinationen aus Inhalt und Format: keine lange Liste aller Formate, in denen „Baumdiagramm“ vorkommt.
- **Übersicht:** Checks mit „Neu lernen“ / „Festigen“ und allen Modulen, später Formate über den Lernbereich und „zu Meine Checks hinzufügen“ (siehe Bibliothek).
- **Einzelne Einheiten sind immer direkt aufrufbar**, ohne Konto und ohne Meine Checks: aus der Suche, der Übersicht, Links von Lehrkräften.
- Gestaltung und Namen sollen Fremde auf Anhieb überzeugen: motivierend, nicht kindisch oder oberflächlich (Strang D).
- Feed und Session verschwinden aus der Navigation, sobald Meine Checks steht.

## Konto

Grundsatz: **Einheiten und Dokumente funktionieren ohne Konto**, soweit sie keine KI brauchen; Stand und Format-Ereignisse liegen dann im Browser. Eine Stoffauswahl ist als Link teilbar und braucht nie ein Konto.

| Ohne Konto | Mit Konto |
|---|---|
| Bibliothek, Neu lernen, Festigen (Recall ohne Auswertung), Wo stehe ich?, Karteikarten, Probeklausur, Arbeitsblatt | zusätzlich KI-Auswertung (Recall, Feynman, KI-Hilfe), Erklären, Meine Checks, Statistik, Fortschritt und Quoten über Geräte hinweg, XP |

Die KI-Auswertung bleibt kontogebunden (Kontrolle, Tageslimit). Die Anmeldung wird nicht vor dem ersten Lernkontakt verlangt.

## Unterricht

- Lehrkräfte verlinken weiter direkt in die Bibliothek oder geben ein Format mit fester Auswahl vor, z. B. „Neu lernen, Binomialverteilung Check 4“ als Link für die 20-Minuten-Phase, oder eine Stoffauswahl als Link (Umfang der Klausur).
- Lehrer- und Schülerkonten mit Klassenübersicht sind ausdrücklich **nicht** Teil dieses Konzepts. Das ist eine eigene Diskussion, weil es Rollen in der Benutzerverwaltung braucht.

## Was sich am Bestand ändert

| Bestand | Künftig |
|---|---|
| Feed (`get_feed_recommendation`) | entfällt als Architektur; die Empfehlungslogik (Prioritätsklassen, Abstand `G`) speist „fällig“ und „Weiterlernen“ in Meine Checks |
| Session | geht in Meine Checks auf (`session_check_state` ist schon heute reine Mitgliedschaft); der Zähler „einmal durchgemacht“ (`session_activity_completions`) entfällt, Fortschritt wird aus Quoten und Format-Ereignissen abgeleitet. Datenmodell erst nach eigener Entscheidung anfassen |
| Dashboard | Meine Checks (auswahlbezogen) und Statistik (kontoweit) |
| Retention-Flashcards, Auffrischen | entfallen zugunsten von „fällig“ in Meine Checks und Karteikarten |
| Kompetenzliste, Start | Übersicht (umgesetzt 2026-12-13) |
| Flashcards-Modul | Format Karteikarten |
| Abschluss-Popup | bleibt für freie Aktivitäten, öffnet sich von selbst und hat nur „OK“; im Player übernehmen Übergang und Abschlussbildschirm |
| Gutschriften, Quoten, XP | bleiben unverändert: was bearbeitet wurde (Gutschrift), wie gut ein Check sitzt (Quoten je Aktivitätstyp), wie viel gelernt wurde (XP). Jede im Player erledigte Aktivität zählt voll wie heute (entschieden 2026-11-29) |

## Offene Fragen

1. **Format-Ereignisse:** Tabelle `format_runs` (Felder, Übernahme aus dem Browser beim Anmelden), daraus die Stationen; Regel für „fällig“; Darstellung der Sicherheit (eine Hauptanzeige, Details zu Recall, Feynman, Test).
2. **Session-Ablösung:** Übernahme bestehender Sessions in Meine Checks, Abbau von Session-Fortschritt und Retention (Strang E).
3. **Suche:** Wie wird die Eingabe verarbeitet (Synonyme, Tippfehler, Kompetenztexte), und welche Formatknöpfe stehen neben dem Feld?
4. **Probeklausur:** Ablageformat der Teilaufgaben im öffentlichen Repo (je Lernbereich, Zuordnung zu `check_id`), Punkte je Teilaufgabe, Erzeugung des PDF (Druck-CSS im Browser oder beim Build).
5. **Kurzfragen-Pool:** Form der Markierung in Tipps, Test- und Trainingsdaten; Darstellung einer Trainingsaufgabe als Karteikarte; Ableitung der Karteikarten-Antwort aus einer Testfrage ohne Auswahl.
6. **Doppelnutzung:** Werden in Wo stehe ich? oder Karteikarten gesehene Fragen in einem zeitnahen Test vermieden (Tendenz: ja, nicht dauerhaft)?
7. **Skript lernen:** Text und Aufgabe nacheinander oder nebeneinander (Aufgabe dann als Karte im Einheitsmaß)?
8. **Warm-Up:** zählt für den Fortschritt, nicht für eine Quote (Tendenz).
9. **Wertung unter Rahmenbedingungen:** Bisher zählt alles gleich (entschieden 2026-11-29); `context_key` hält das Format fest, eine andere Gewichtung ließe sich später nachziehen.

## Umsetzungsstand

Prototyp des Players mit Neu lernen und Festigen (verlinkt je Check auf der Übersicht), Stand und Dateien in `lernformate/check-lernen.md` und `lernformate/check-festigen.md`. Player-Zeile mit Streifen, ohne Kopfzeile der Seite (2026-12-07).

Außerdem umgesetzt:

- Bühne für alle Bibliotheksmodule mit Checks (Training, Test, Recall, Feynman, Video, Warm-Up; `ui/check-stage.js`, seit 2026-11-30): ein Check zur Zeit, Wechsel über die Reiter. Die Seite scrollt nicht; alle Karten sind gleich hoch und breit und beginnen an derselben Stelle; gescrollt wird in der Karte. Navigation innerhalb einer Aktivität ist Fußzeile der Karte; unter der Karte ist keine Aktionszeile reserviert (`--stage-actions-h: 0`). Das Video skaliert auf die Kartenhöhe. Maße als Tokens `--stage-gap`, `--stage-actions-h` in `shared.css`.
- Werkzeugleiste überall gleich (`ui/tool-panel.js`): Tipps, Beispiel, KI-Hilfe, Notizen, Rechner, Vollbild, Stift; Sperren je Modul über `setToolModule`.
- Abschluss-Popup automatisch, nur „OK“; kein Haken-Icon mehr in Kartenköpfen (2026-12-06, Start zählt beim Öffnen); Bibliothekseinheiten ohne Querverweise.
- Skript als Lesetext mit Beispielen, Check-Anker nur Beispiel (2026-11-30); Notizen je Check.

## Nächste Schritte

| Strang | Inhalt | Abhängigkeit |
|---|---|---|
| A Lernformate | Grundsatzgespräch geführt (2026-12-02). Neu lernen und Festigen als Prototyp im Player (2026-12-07). 1. Erklären im Player (gleiche Architektur wie Neu lernen; Recall ohne Konto mit „Recall abschließen“). 2. Übersicht je Lernbereich (umgesetzt 2026-12-13, Neu lernen / Festigen verlinkt; Erklären folgt) und Startseite mit Suchfeld; Test mit Lernenden. 3. Format-Ereignisse, Meine Checks mit Stand je Check, Statistik (lösen Session und Dashboard ab). 4. Wo stehe ich?. 5. Karteikarten. 6. Probeklausur. 7. Skript lernen, Arbeitsblatt. Später grundsätzlich und formatübergreifend: Abschluss und Anschluss nach Ergebnissen (Ereignis, Formulierung, Empfehlung aus allen Schritten), Zusammenhang der Formate (Abstand, Reihenfolge), einheitliches Layout des Abschlusses (bis dahin bleibt der jetzige Bildschirm) | 3 vor Ablösung von Feed und Session; 6 braucht F; 7 braucht B |
| B Skript | Zielstruktur festgelegt (`docs/inhalte.md`, „Gliederung nach Checks“: `##` Themenblock, `###` je Check mit Anker, `### Exkurs: …`; Prüfskript `lernbereiche/validate_skript.py`, 2026-12-01). Umgestellt: Produktlebenszyklus, Hypothesentests, Zinseszins-, Renten-, Tilgungsrechnung, Lineare Gleichungssysteme (Check 4×4 gestrichen, neuer Check „Parameterabhängige LGS“), Matrizenrechnung (Checks Inverse 4×4, Transponierte und Determinanten gestrichen, Determinante als Exkurs; Check „Matrizen beschreiben“ abgetrennt; 6 Checks). Offen: übrige Lernbereiche (Auswertung, dann Überarbeitung mit `/lernbereich-erstellen`) | Voraussetzung für Skript lernen und Arbeitsblatt |
| C KI-Agent | KI-Hilfe in der Werkzeugleiste live (Edge Function wie Recall/Feynman), Limits, Kosten, Datenschutz bei Minderjährigen; später rollenspezifische Agenten je Modul | unabhängig |
| D Design | einheitliches Farbschema statt vieler Modulfarben (Vorbild Video), Icons statt Emojis, motivierende Gestaltung der Einstiege, eigene Gestaltung der Karteikarten, Feinschliff | am Ende |
| E Aufräumen | Feed, Session, Retention und Dashboard nach Meine Checks abbauen (Kartensteuerung), Ladezeit großer Lernbereiche | mit A |
| F Klausuraufgaben | Je Check eine Klausur-Teilaufgabe (Szenario je angewandtem Lernbereich, Kontrollergebnisse, Musterlösung mit Punkten), mit dem Klausur-Skill erzeugt, im öffentlichen Repo | Voraussetzung für Probeklausur |
