# Lernformate: Bibliothek, Formate, Player

## Dokumentstatus

Zielbild, Stand 2026-12-02 (nach dem Grundsatzgespräch zu Modul und Format, Stoffauswahl und Zugang), geändert 2026-12-13: die Formate Neu lernen, Festigen und Erklären sind gestrichen, das Arbeitsblatt ist ein Modul (siehe „Module statt Formate zu einem Check“); gelockert 2026-12-25: **Lernformate dürfen auch einen einzelnen Check umfassen**, die Zahl der Checks ist kein Ausschlusskriterium. Was davon schon gebaut ist, steht am Ende unter **Umsetzungsstand**; alles andere ist Konzept. Die Quoten stehen in `quoten.md`. Feed, Session-Fortschritt und Dashboard sind seit 2026-12-21 abgebaut.

Jedes Format bekommt ein eigenes Dokument in `lernformate/<format-key>.md` (bisher: `probeklausur.md`). Von drei Formaten gibt es Prototypen (Karteikarten, Probeklausur, Nachhilfe); wo man bei ihnen weiterarbeitet, steht unter **Umsetzungsstand**. Das Modul Arbeitsblatt steht in `docs/arbeitsblatt.md`. Dieses Dokument behält das Gemeinsame (Schichten, Player, Regler, Zugang) und je Format eine Kurzbeschreibung mit Verweis.

## Ausgangslage

- Die Inhalte sind reichhaltig und hochwertig: je Check Training (Aufgabensammlung), Test, Recall, Feynman, Beispiel und Tipps, oft auch Warm-Up und Video. Dazu kommt das Skript je Lernbereich.
- Die Oberfläche ist nach Modultyp geordnet: Lernbereich wählen, dann Modul, dann Check in der Leiste. Wer weiß, wo etwas liegt, findet es sofort, etwa die Lehrkraft für einen Link. Wer neu ist, findet keinen Weg hindurch.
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
- Verbindungen zwischen den Modulen eines Checks stellt der **Modulabschluss** her: Ergebnis des Moduls und eine didaktisch begründete Empfehlung für das nächste Modul (siehe „Modulabschluss“). Sonst führt nichts in einer Karte aus dem Modul hinaus.
- **Übersicht** (Lernbereichsseite, umgesetzt 2026-12-13, ersetzt Start und Kompetenzliste): Navigationsseite, nicht mit Meine Checks zu verwechseln. Für Gäste und Angemeldete gleich, ohne Stand je Check; Angemeldete sehen dezent die Quote je Modul. Je Check alle Module in festen Spalten (Arbeitsblatt, wo vorhanden); die Spaltenreihenfolge ist zugleich die empfohlene Reihenfolge. Später möglich: Formate über den ganzen Lernbereich (Wo stehe ich?, Karteikarten, Probeklausur) und „zu Meine Checks hinzufügen“. Offen: wo Formate über mehrere Lernbereiche starten.
- **Skript:** Lese- und Nachschlagetext des Lernbereichs mit Theorie und Beispielen. Der Check-Anker zeigt nur das Beispiel; Links auf einen Check springen zum Anfang seines Abschnitts. Tipps und Beispiel stehen in der Werkzeugleiste rechts, ohne die Seite zu verlassen.

### Formate

Ein Format verbindet einen oder mehrere Checks, auch über Lernbereiche hinweg, zu einer Einheit mit eigener Logik (Auswahl, Mischung, Abschluss). Die Beschränkung auf mehrere Checks (2026-12-13) ist aufgehoben (2026-12-25). Auch Einstiege zu einem Check sind möglich, etwa „Was weiß ich dazu noch?“ (Diagnose) oder „Ich weiß noch nichts dazu“ (Input-Module); ihre Ausgestaltung ist offen. Zu beachten bleibt der Grund der damaligen Streichung: keine zwei Fortschrittsanzeigen ineinander.

Jedes Format ist durch sechs Angaben beschrieben:

| Angabe | Bedeutung |
|---|---|
| **Lernziel** | Was der Nutzer danach können oder wissen soll; definiert das Format über seinen Zweck, nicht über seine Zusammensetzung |
| **Auswahl** | Welcher Umfang an Checks zulässig ist (siehe Stoffauswahl) und welche Aktivitäten |
| **Reihenfolge** | Fest, adaptiv oder gemischt |
| **Ende** | Wann die Einheit vorbei ist: Umfang oder Dauer |
| **Abschluss** | Welche Rückmeldung am Ende kommt |
| **Anschluss** | Welches Format sinnvoll folgt, mit Vorschlag im Abschluss |

**Anschluss: der kleinste Schritt, der die Lücke schließt**, immer ein Modul eines Checks: fehlt Verständnis (Check neu), Video oder Warm-Up; fehlt Übung (Check wackelt oder unklar), eine Trainingsaufgabe. Der Abschluss eines Formats ist eine **Arbeitsliste**: je Check ein gezielter Schritt, Erledigtes wird abgehakt, nach jedem Schritt zurück zur Liste; darüber höchstens ein Hauptvorschlag. Formate betten keine Module mit eigenem Fortschritt ein (sonst zwei Fortschrittsanzeigen ineinander); sie arbeiten mit kleinen eigenen Einheiten (eine Karte, eine Frage, eine Teilaufgabe) und verweisen auf Module erst im Abschluss.

Der Abschluss einer Einheit ist ein **Ereignis**, kein Kompetenznachweis. Kompetenz ist ein **Zustand**, der sich über Test und Quoten zeigt und wieder sinken kann. Die Oberfläche hält beides sprachlich auseinander.

### Player

Stand 2026-12-13: Der Prototyp (Neu lernen, Festigen, `lernen.html`) ist mit den Formaten zu einem Check entfernt. Die Festlegungen unten gelten für alle Formate; Vorbild für Player-Zeile und Abschluss bleibt `docs/prototypen/lernformate/` (und der entfernte Stand in der Git-Historie, `assets/js/modules/lernen.js`).

- Der Player fragt das Format nach der jeweils nächsten Aktivität (Paar aus Check und Aktivitätstyp) und spielt sie ab: eine Karte zur Zeit, Fortschritt („3 von 5“), Abschlussbildschirm mit Anschlussvorschlag. Eine feste Liste ist der einfachste Fall; adaptive Formate brauchen so keinen Umbau.
- Der Player kennt keine Fachlogik. Die vorhandenen Modul-Renderer (eine Karte pro Check) werden wiederverwendet und melden ihre Ergebnisse wie bisher; der Player fasst sie nur für den Abschluss zusammen.
- Eine Einheit lässt sich unterbrechen und fortsetzen. Aktivitäten können übersprungen, die Einheit abgebrochen werden; „übersprungen“ bleibt von „erledigt“ unterschieden.
- Fehlt ein Inhalt (z. B. noch kein Video) oder eine Voraussetzung (z. B. kein Konto für Recall), überspringt der Player den Schritt oder nutzt den festgelegten Ersatz. Ein Format darf nie an einer leeren Stelle hängen bleiben. Der Ausbaustand je Check (vollständig / mit Ersatzweg / ungeeignet) wird aus den vorhandenen Daten abgeleitet, nicht gepflegt.
- Verdeckte Wiederholung ist eine Funktion des Players: Einheiten können mit ein bis zwei kurzen Abruffragen zu früher erarbeiteten Checks beginnen.
- **Abschlussbildschirm** für alle Formate gleich aufgebaut (im Prototyp als `renderFinishScreen` gebaut, 2026-12-05; Vorbild auch für den Modulabschluss): Kopf mit Format, Ereignis und Gegenstand; **Dein Durchlauf** (je Teil ein Wert, die **Quote dieser Einheit**; keine Check-Quote-Zeile, denn sie mischt frühere Durchgänge hinein und gehört als Zustand zu Meine Checks; entschieden 2026-12-07). Darunter, nur mit Konto, eine **Tendenzzeile** „Check-Quote 72 % → 85 % +13“ als Motivation (Rückgang neutral, Zuwachs grün); **Wie geht es weiter?** (hervorgehoben, eine Empfehlung, genau ein Hauptknopf bzw. die Arbeitsliste); Fußzeile mit Nebenwegen. Das Format liefert nur die Inhalte. Kein hartes Tor: Der Abschluss ist immer erreichbar; das Ereignis benennt ehrlich, was passiert ist, und der Anschluss legt den fehlenden Schritt nahe.
- **Übergänge** im Player sind einheitlich und je Format fest (keine Nutzereinstellung). Navigation *innerhalb* einer Aktivität bleibt in deren Karte; der Übergang sitzt rechts in der Player-Zeile. „Weiter“ erscheint erst, wenn die Aktivität fertig ist; nach passiven Aktivitäten füllt er sich (Countdown, 8 s) und lässt sich anhalten. Einen Knopf „Überspringen“ gibt es nicht (entschieden 2026-12-07).
- **Seite:** eine einzige Player-Seite, Format und Stoffauswahl als Parameter, weil Formate über mehrere Lernbereiche reichen. Während einer Einheit **entfällt die Kopfzeile der Seite** (entschieden 2026-12-07). Oben steht nur die **Player-Zeile**: links ✕ (Beenden), in der Mitte der Fortschritt in der Sprache des Formats (Wo stehe ich?: „Frage 4 von 12“; Probeklausur: Aufgabennummern), rechts „Weiter“.
- **Kartenmaß systemweit einheitlich** (Bibliothek und alle Formate): eine Kartenhöhe (Bühne unter der Leiste, Scrollen nur in der Karte) und eine Kartenbreite. Keine format- oder modulspezifischen Maße; Unterschiede im Inhalt (z. B. größere Schrift im Test, Video mittig) regelt das Modul innerhalb der Karte. Ausnahme: das Skript als Lesetext in natürlicher Länge.
- **Werkzeugleiste** rechts überall gleich; die Module sperren nichts (entschieden 2026-12-28). Was ein Format nicht anbietet, blendet es aus, statt es auszugrauen.
- Der Player trägt das Format als `context_key` in die Ereignisse ein (heute `free`). So lässt sich später zeigen, über welche Formate eine Quote entstanden ist.

### Modul und Format (bestätigt 2026-12-02)

Formate sind mehr als Ansichten auf die Inhalte: Sie haben eigene Logik. In die Module greifen sie aber nur über eine schmale, festgelegte Schnittstelle ein.

| | Modul (Aktivität) | Format (Regie) |
|---|---|---|
| Aufgabe | eine Aktivität gut durchführen | Aktivitäten zu einem Lernweg verbinden |
| Zuständig für | darstellen, prüfen, Rückmeldung, Lösungen, Wertung, Ereignis speichern | Auswahl, Reihenfolge, Übergänge, Ende, Abschluss, Anschluss, Rahmenbedingungen |
| Beispiele | Video, Warm-Up, Training, Test, Recall, Feynman, Arbeitsblatt; als Teil eines Formats: Karteikarte, Leseabschnitt, Selbstkorrektur | Wo stehe ich?, Karteikarten, Probeklausur, Skript lernen |

Die Schnittstelle ist ein kleiner **Katalog von Reglern**, die jedes Modul anbietet und jedes Format einstellt:

| Regler | Werte | z. B. gebraucht von |
|---|---|---|
| Rückmeldung | sofort / am Ende / keine | Wo stehe ich?: am Ende |
| Lösungen | jederzeit / nach Abgabe / nie | Wo stehe ich?: nach Abgabe |
| Hilfen | Auswahl der Werkzeuge in der Leiste (noch zu bauen) | Wo stehe ich?, Probeklausur: nur Rechner und Notizen |
| Aufgabe | zufällig / fest / aus vorgegebenem Pool | Wo stehe ich?: Pool; Arbeitsblatt: fest |
| Zeit | keine / Zeitlimit | Probeklausur (optional) |
| Abschluss | eigener Modulabschluss / meldet an das Format | jedes Format: meldet |

- **Regler sind Aufrufparameter, kein Zustand.** Das Format übergibt je Schritt eine Konfiguration (etwa `renderTest(check, { feedback: 'end', task: 'pool' })`). Jedes Modul erklärt, welche Werte es kann; verlangt ein Format einen Wert, den ein Modul nicht kann, startet das Format nicht, statt still zurückzufallen.
- **Ergebnisse speichert nur das Modul.** Lösungen, Wertung und Quoten gibt es nur an einer Stelle; ein Modul wird einmal gebaut und gilt in allen Formaten. Das Format setzt nur den `context_key`.
- **Format-Ereignisse** (Diagnoseergebnis, Selbstkorrektur der Probeklausur) speichert das Format selbst: ohne Konto im Browser, mit Konto dauerhaft in einer eigenen kleinen Tabelle (Arbeitstitel `format_runs`). Sie tragen Meine Checks und „Weiterlernen“.
- **„Fertig“ meldet das Modul, „Ende“ entscheidet das Format.** Das Modul meldet nur, dass die Aktivität fertig ist und mit welchem Ergebnis; ob die Einheit damit vorbei ist, entscheidet das Format.
- Neue Formate entstehen vor allem durch Kombination. Eine neue Aktivitätsart entsteht nur, wenn kein Modul mit Reglern reicht (die Diagnose-Frage ist das Testmodul mit Reglern, kein eigenes Modul); sie steht dann allen Formaten zur Verfügung.
- **Eigene Format-Logik** jenseits der Regler: Abschnitte schneiden (Skript lernen, Arbeitsblatt), Stand ableiten (Wo stehe ich?: sitzt / wackelt / neu / unklar), Zusammenstellung (Probeklausur), Seitenlayout für den Druck (Dokumente).
- Regel gegen einen wuchernden Katalog: Ein Regler entsteht erst, wenn ein konkretes Format ihn braucht; er wird hier in der Tabelle beschrieben und von allen betroffenen Modulen umgesetzt.
- Die Vorläufer der Regler aus dem Prototyp (`freeComplete`, `popup`, `onProgress`, `onReady`) sind mit dem Modulabschluss entfernt (2026-12-14); geblieben ist `context_key`.

## Grundmodell der Formate

### Stoffauswahl

**Jedes Format bekommt eine Stoffauswahl als Eingabe** und gibt an, welchen Umfang es verträgt: genau ein Check, ein Teil eines Lernbereichs, ein ganzer Lernbereich oder beliebige Checks über Lernbereiche hinweg. Ein Lernbereich ist eine fertige Stoffauswahl, ein einzelner Check eine Auswahl mit einem Element. Die Oberfläche zeigt zu einer Auswahl nur die Formate, die dazu passen.

Eine Stoffauswahl ist im Kern eine Liste von `check_id`s und passt in eine URL. Sie lässt sich deshalb ohne Konto teilen (Lehrkraft gibt den Umfang einer Klausur vor).

### Drei Arten

| Art | Dauer | Oberfläche | Formate |
|---|---|---|---|
| **Einheit** | 5–25 min, eine Sitzung | Player: Aktivität als Karte | Wo stehe ich?, Karteikarten, Skript lernen |
| **Dokument** | Bearbeitung offline | Player: druckfertiges Dokument (PDF) in der Bühne, Lösung dazu | Probeklausur |
| **Vorhaben** | Tage bis Wochen | eigene Übersichtsseite | Meine Checks |

Einheit und Dokument liegen in der Oberfläche nah beieinander: Player-Zeile oben, darunter die Bühne, rechts die Werkzeugleiste. Beim Dokument zeigt die Bühne statt einer Aktivität das Dokument; Rechner und Notizen bleiben nutzbar, Tipps und KI-Hilfe sind ausgegraut.

### Namen in der Oberfläche

Das Wort „Format“ kommt in der Oberfläche nicht vor. Sie fragt „Was möchtest du tun?“ und antwortet mit Verben. Namen motivierend, aber nicht kindisch (Arbeitstitel):

| intern | Oberfläche |
|---|---|
| `diagnose` | Wo stehe ich? |
| `karteikarten` | Karteikarten |
| `skript-lernen` | Skript lernen |
| `probeklausur` | Probeklausur |
| `nachhilfe` | Nachhilfe |
| Vorhaben | Meine Checks |

Soziale Formate (z. B. ein Duell zu zweit) sind didaktisch wertvoll, aber nicht Teil dieses Konzepts; sie brauchen eine eigene Diskussion.

## Bundesländer und Schulformen (Einordnung 2026-12-31)

Die Abiturvorgaben unterscheiden sich nach Bundesland, Schulform und Niveau. Aufgelöst wird das nicht in den Inhalten, sondern über die Stoffauswahl:

- **Maßgeblich sind immer die Checks**, nie direkt das Bundesland. Das gilt für alle Formate, auch für die Probeklausur.
- **Profile später:** Ein Profil („Niedersachsen, Gymnasium, Grundkurs“) ist eine fertige Stoffauswahl mit Voreinstellungen für die Probeklausur; technisch reicht der vorhandene Stoff-Link. Fehlen einem Profil Inhalte, steht das sichtbar dabei.
- **Zeitpunkt:** Heute passt der Bestand nur zum beruflichen Gymnasium Wirtschaft und Verwaltung NRW. Weitere Profile lohnen sich erst nach der Erweiterung unten. Grundlage dafür sind die Lehrpläne, nicht allein die Musterprüfungen. Zur Fachhochschulreife liegen keine Prüfungen vor, sie bleibt vorerst ausgeklammert.

Anteil der Prüfungspunkte, deren Teilaufgaben nur Themen mit vorhandenem Lernbereich betreffen (aus `_themen.json`, Stand 2026-12-31; die Spalten bauen aufeinander auf):

| Prüfung | heute | + e-Funktionen, Integralrechnung | + Funktionenscharen | + analytische Geometrie |
|---|---|---|---|---|
| NRW berufliches Gymnasium WuV, Grundkurs | 93 % | 99 % | 99 % | 99 % |
| NRW berufliches Gymnasium WuV, Leistungskurs | 71 % | 78 % | 82 % | 82 % |
| NRW Gymnasium, Grundkurs / Leistungskurs | 32 / 26 % | 70 / 55 % | 73 / 73 % | 92 / 92 % |
| Niedersachsen Gymnasium, Grundkurs / Leistungskurs | 49 / 27 % | 73 / 47 % | 73 / 59 % | 100 / 87 % |
| Schnitt aller Prüfungsarten außer WuV | 34 % | 56 % | 65 % | 88 % |

Das sind Obergrenzen: Ein Lernbereich deckt nicht jede Teilaufgabe seines Themas ab, und aus manchen Ländern liegen nur ein bis drei Jahrgänge vor. Trigonometrische Funktionen bringen nur am beruflichen Gymnasium in Schleswig-Holstein viel (rund 10 Prozentpunkte).

**Reihenfolge:**

1. Beim Bestand bleiben und die Aufgaben der Probeklausur vervollständigen, zuerst Differentialrechnung ganzrationaler Funktionen, Zufallsgrößen, Matrizenrechnung, lineare Gleichungssysteme, Regression, lineare Funktionen, Zufallsexperimente und Wahrscheinlichkeiten sowie die Finanzmathematik (alle erstellt 2026-12-31).
2. Bei einer Erweiterung zuerst e-Funktionen und Integralrechnung; das hilft auch dem Leistungskurs WuV.
3. Danach Funktionenscharen und analytische Geometrie, erst dann Länderprofile.

**Offen:** Ob MatheChecks langfristig alle Schulformen bedient oder das Angebot für Wirtschaft und Verwaltung bleibt, das andere mitnutzen. Vorschlag: vorerst das Zweite; die Schritte 1 und 2 passen zu beidem.

## Module statt Formate zu einem Check (entschieden 2026-12-13)

Gelockert 2026-12-25: Formate zu einem Check sind wieder möglich (siehe „Formate“). Der Abschnitt hält fest, warum die damaligen Prototypen entfernt wurden.

Die Formate Neu lernen (Video → Warm-Up → Training) und Festigen (Recall → Training → Test) waren als Prototyp im Player gebaut (2026-12-07), Erklären (Feynman) geplant. Gestrichen, weil sie nur Module eines Checks nacheinander abspielten und zwei Fortschritte ineinander zeigten (Streifen des Formats, Fortschritt im Modul, etwa im Warm-Up). Stattdessen:

- Die **Übersicht** zeigt die Module je Check in der empfohlenen Reihenfolge: Video, Warm-Up, Training, Test, Recall, Feynman, dazu Skript und Arbeitsblatt.
- Der **Modulabschluss** zeigt das Ergebnis des Moduls und empfiehlt das nächste Modul der festen Kette. Ein Fortschritt, eine Empfehlung, ein Hauptknopf (siehe „Modulabschluss“).
- Das **Arbeitsblatt** ist ein Modul (Dokument zu einem Check, Spalte der Übersicht), kein Format. Regeln: `docs/arbeitsblatt.md`.

Aus den Prototypen bleiben als Grundlage für die Abschlussregeln:

- **Fading** beim Neulernen: zuschauen (Video, Warm-Up-Phase Zuschauen), ergänzen (Warm-Up-Phase Mitmachen), selbst lösen (Training). Video zuerst als niedrigschwelligster Einstieg; Video und Warm-Up zusammen reichen als Vorbereitung auf eine typische Trainingsaufgabe (`docs/inhalte.md`, „Vorbereitung aufs Training“).
- **Kein Test direkt nach dem ersten Training:** Er misst dann vor allem das Kurzzeitgedächtnis. Der Test gehört nach Abruf und Anwendung mit Abstand (Recall → Training → Test). Im Modulabschluss folgt er seit 2027-01-01 trotzdem auf das Training, damit die Kette einfach bleibt; Abstand gehört zu Meine Checks.
- **Abruf vor Wiederholung:** Recall holt das Vorgehen aus dem Gedächtnis, bevor gerechnet wird.
- **Feynman** als wirksamste und unbeliebteste Aktivität braucht Sichtbarkeit, etwa als Empfehlung nach einem guten Test.
- **Ehrliche Rückmeldung** ohne Tadel; kein hartes Tor.
- **Recall ohne Konto:** dieselben Fragen, danach „Lösungen ansehen“ und selbst vergleichen, ohne Wertung (2026-12-25).
- **Gezielt Teilaufgaben wiederholen** (geprüft 2026-12-05, nicht umgesetzt): Nur in 48 von 145 Sammlungen hat Teilaufgabe *i* in jeder Aufgabe denselben Wortlaut bis auf Zahlen; 64 variieren den Wortlaut, 30 haben nur eine Teilaufgabe, 3 eine ungleiche Zahl. Verlässlich ginge es erst mit einer Kennung je Teilaufgabe aus dem Generator. Bis dahin „Noch eine Aufgabe“ (neue, vollständige Aufgabe).

## Modulabschluss (umgesetzt 2026-12-14)

Ersetzt das Abschluss-Popup (wirkte störend: milchiger Hintergrund, nur „OK“). Technik und Fertig-Zustände: `quoten.md`, „Modulabschluss“; Baustein `assets/js/modules/ui/modul-abschluss.js`.

- **Ablauf:** Ist das Modul fertig, wird der Hauptknopf unten rechts zu „Zum Abschluss →“. Der Klick zeigt die Abschlussansicht in derselben Karte.
- **Inhalt:** Ergebnis dieses Durchgangs; mit Konto die Modulquote mit Tendenz; „Wie geht es weiter?“ mit dem nächsten Modul als Hauptknopf (nur das Ziel, z. B. „Recall“ oder „Check 5“, ohne „Weiter zum“) und „Wiederholen“ daneben (im Training eine andere Aufgabe; in Feynman nach den Behauptungen zusätzlich „Lösungsweg erklären“); im Fuß „← Zurück“ zur Karte und „Zur Übersicht“. Andere Module wählt man weiter über den Modulwähler der Kopfzeile.
- **Ohne Konto:** nur das Ergebnis dieses Durchgangs, keine Tendenz. Recall und Feynman zeigen ohne KI-Auswertung die Lösungen zum Selbstvergleich und lassen sich dann abschließen.
- **Video:** keine Abschlussansicht; das Endbild zeigt „Weiter zum Warm-Up“ und „Nochmal“.
- **Feste Kette** (entschieden 2027-01-01, ersetzt die Empfehlungen nach Ergebnis mit Grenzen bei 80 % und 50 %): Video → Warm-Up → Training → Test → Recall → Feynman → Video des nächsten Checks, nach dem letzten Check die Übersicht. Sie gilt unabhängig vom Ergebnis und folgt den Spalten der Übersicht; Module, die ein Check nicht hat, werden übersprungen. Gründe: Die eigene Quote steht auf der Karte, wer noch üben will, wählt „Wiederholen“, und jedes andere Modul ist über die Kopfzeile erreichbar. Umsetzung: `KETTE` und `empfehlungFuer`.

## Formate über mehrere Checks

### Wo stehe ich? (`diagnose`, Priorität 1)

Den aktuellen Stand zu einer Stoffauswahl feststellen und Lücken gezielt beheben. Eine Diagnose prüft den Stoff selbst, nicht dessen Voraussetzungen (anders als die Vorkenntnisse auf der Startseite).

| Angabe | Festlegung |
|---|---|
| Lernziel | Den eigenen Stand einschätzen und wissen, wo es weitergeht |
| Auswahl | Beliebige Checks, auch über Lernbereiche hinweg |
| Reihenfolge | Ein bis zwei Fragen je Check aus dem Kurzfragen-Pool (siehe Karteikarten), **gemischt** über die Checks; Module mit Reglern „Rückmeldung: am Ende“, „Aufgabe: aus Pool“ |
| Ende | Alle gewählten Checks abgefragt (etwa 10 Minuten bei 9 Checks) |
| Abschluss | Übersicht je Check: sitzt / wackelt / neu / unklar. Bewusst grobe Orientierung, keine Kompetenzmessung; eine einzelne falsche Antwort ergibt „unklar“, nicht „neu“ |
| Anschluss | Die **Behebung** ist kein eigenes Format, sondern die Arbeitsliste im Abschluss: „neu“ → Video bzw. Warm-Up, „wackelt“ → Recall oder Training, „unklar“ → eine Trainingsaufgabe, alles „sitzt“ → Probeklausur |

- Es braucht keine neuen Inhalte. Single-Choice-Fragen diagnostizieren gröber als eigenes Rechnen, sind aber schnell; Trainingsaufgaben würden eine Diagnose über einen Lernbereich auf eine Stunde dehnen.
- Ohne Konto bleibt das Ergebnis im Browser und führt trotzdem in die Module der Arbeitsliste.

### Karteikarten (`karteikarten`)

Kurze Abfrage quer durch eine Stoffauswahl, nah an der Logik des heutigen Flashcard-Moduls (Vorderseite, Aufdecken, Selbsteinschätzung). Löst das Flashcards-Modul und die Retention-Flashcards ab. Braucht vermutlich eine eigene Gestaltung.

- **Kurzfragen-Pool**, gemeinsam mit Wo stehe ich?: Inhalte, deren Antwort direkt abrufbar ist, aus drei Quellen:
  - Tipps (Cue/Response), wo der Cue die Antwort eindeutig bestimmt (`P(X=k)` → „Wahrscheinlichkeit für genau k Treffer“, aber nicht „4.“ → Vorgehen);
  - Testfragen, als Karteikarte ohne Antwortauswahl;
  - Trainingsaufgaben, bei denen ohne lange Rechnung etwas direkt abgelesen werden kann.

  Taugliche Inhalte werden in den Daten markiert (Arbeitstitel `kurz: true`).

  Stand der Diskussion 2026-12-18 (der Pool speist auch die Arcade- und Quizspiele, `spiele.md`): Der Pool wird nicht eigens geschrieben, sondern per Skript aus den Quellen gebaut; markiert wird an der Quelle.
  - **Testfragen** (1 360, zehn je Check) sind der erste Pool: grundsätzlich alle, Ausnahmen mit `kurz: false`. Voraussetzung ist die Regel „eigenständig verständlich“ aus `test/README.md`; Fragen, die den Kontext des Lernbereichs brauchen, werden umformuliert (Durchsicht entschieden, steht aus).
  - **Tipps** über das Feld `frage`, das die eigenständige Formulierung enthält (seit 2026-12-25 bei allen Tipps vorhanden, Regeln in `docs/inhalte.md`); Cues allein sind ohne Check-Kontext oft mehrdeutig. Ohne falsche Antworten taugen Tipps für Karteikarten, kaum für Spiele mit Auswahl.
  - **Trainingsaufgaben** (Vorschlag): zurückstellen, bis es eine Kennung je Teilaufgabe gibt; später ein Kurzmodus der Generatoren mit kopfrechenbaren Zahlen für unbegrenzt viele Varianten.
- **Wiederholung mit Abstand auf Ebene des Checks**, nicht je Karte (keine Lernkartei-Fächer): Die Karten kommen bevorzugt aus fälligen oder unsicheren Checks (siehe Meine Checks).
- **Die Karte wächst mit** (2026-12-30, im Prototyp): Wiederholt wird der Check, und mit jeder geschafften Runde wechselt die Art der Karten: Wissen (Recall, Begriffsfragen aus dem Test), Anwenden (Testfragen mit wechselnden Zahlen), Fehler finden (Behauptungen aus Feynman, falsche Testantworten zum Richtigstellen), danach gemischt. Regeln und Zahlen: `karteikarten/README.md`.
- **Entschieden 2026-12-30:** nur Selbsteinschätzung, keine Antwortauswahl; Testfragen, die ihre Auswahl brauchen, werden markiert und weggelassen, nicht umformuliert; Überschneidungen von Test und Recall werden hingenommen; Plattformdesign ohne Werkzeugleiste und ohne Check- und Modulwahl; keine Quote.
- **Sprechen** (2027-01-02, im Prototyp): Die Antwort lässt sich laut geben, eine KI schlägt „gewusst“ oder „nicht gewusst“ vor, entschieden wird weiter selbst. Regeln: `karteikarten/README.md`, „Sprechen“.
- **Vorschlag, offen:** Der Stand gehört zum Check, nicht zur Auswahl. `/karteikarten/` zeigt alles Fällige und nimmt freie Auswahlen und Links an, Meine Checks nur das Fällige der eigenen Auswahl.
- **Anbindung an die Module** über den Abschluss: Arbeitsliste mit gezieltem Schritt für Checks mit vielen „wusste ich nicht“.

### Skript lernen (`skript-lernen`, später)

Lesen und Üben verschränkt: Skriptabschnitt eines Checks (bis zum nächsten Check-Anker), dann dessen Trainingsaufgabe, dann der nächste Abschnitt. Übernimmt die Rolle der früher in das Skript eingebetteten Aufgaben; digitale Schwester des Arbeitsblatts (gleiche Zusammenstellung, andere Darstellung). Setzt das nach Checks gegliederte Skript voraus (Strang B).

### Probeklausur (`probeklausur`, Art Dokument)

Eine druckfertige Klausur aus der Stoffauswahl, mit Musterlösung und Selbstkorrektur. Konzept (2026-12-30): `lernformate/probeklausur.md`. Kurz:

- **Baustein ist die ganze Aufgabe**, vorab geschrieben und geprüft; Teilaufgaben zu nicht gewählten Checks entfallen (ersetzt „je Check eine Teilaufgabe“). Wird ihr Ergebnis gebraucht, steht es stattdessen im Text.
- **Einstellungen:** Umfang (45, 90, 135, 180 Minuten oder „alles“; 50 Punkte je 90 Minuten), Hilfsmittel (ohne, mit, beides), einzelne Checks als „kommt sicher dran“ angeheftet. Pflicht/Kann gibt es nur hier, nicht in Meine Checks.
- **Je Fassung eine Firma** für alle wirtschaftlichen Lernbereiche, mehrere Fassungen.
- **Abschluss:** Punkte je Teilaufgabe aus der Selbstkorrektur, Arbeitsliste je Check.

### Nachhilfe (`nachhilfe`)

Lernende geben Nachhilfe: Mika rechnet immer mit demselben Denkfehler. Man findet ihn, erklärt, wie es richtig geht, und sieht an Mikas neuer Rechnung, ob die Erklärung wirkt. Geübt werden das Aufspüren von Fehlern und das Erklären. Prototyp seit 2026-12-31 mit vier Checks (Änderungsrate, Ableitungsgraph, Matrizen, Binomialverteilung), jeweils ein Check mit drei Denkfehlern.

- **Zwei Formen zum Vergleich:** Gespräch (alle vier Checks) und Mikas Übungsblatt (bisher nur Binomialverteilung). Welche bleibt, ist offen.
- **Mikas Ergebnisse rechnet der Code**, die KI ordnet nur freien Text einer Regel zu. Ohne Konto gibt es Antworten zur Auswahl.
- **Offen:** Abgrenzung zum Modul Feynman, geeignete Checks, Erprobung mit Lernenden.

Ablauf, Regeln, Fehler je Check und Anleitung für neue Checks: `nachhilfe/README.md`.

## Vorhaben: Meine Checks

Umgesetzt am 2026-12-20: `meine-checks/` (Seite `/meine-checks/`), im Menü und auf der Startseite anstelle des Dashboards verlinkt; nach dem Anmelden führt die Konto-Seite dorthin. Dashboard und Feed sind am 2026-12-21 vollständig abgebaut (Frontend und Datenbank, `supabase/migrations/20261221120000_feed_und_dashboard_entfernen.sql`).

- **Daten:** allein aus der Datenbank, nichts im Browser. Die Auswahl ist die aktive Session des Kontos (`learning_sessions` mit Name und Zieldatum, `session_lernbereiche`, `session_check_exclusions`), gespeichert über `save_active_learning_session(p_name, p_target_date, p_lernbereiche, p_excluded_check_ids)`. Quoten je Modul aus denselben Abfragen wie die Übersicht. Ohne Anmeldung nur die Einladung zum Anmelden; `?demo=1` zeigt Beispieldaten zum Prüfen des Layouts.
- **Aufbau:** Name, Umfang und Termin der Auswahl als Seitenkopf (die Begrüßung mit Streak steht seit 2026-12-28 auf der Startseite); darunter eine Karte mit den Knöpfen „Spielhalle“ (Auswahl als Stoff), „Link teilen“ und „Bearbeiten“ (Fenster). Wo stehe ich?, Karteikarten und Probeklausur kommen dort dazu, sobald es sie gibt (bis 2026-12-27 standen sie als Kacheln „geplant“); Fortschrittsbalken über alle Module der Auswahl nach Bewertungsfarbe; dann die Checks je Lernbereich mit derselben Zeile und denselben Spalten wie die Übersicht.
- **Teilen (2026-12-21):** „Link teilen“ neben „Bearbeiten“ kopiert `/meine-checks/?stoff=…&name=…&termin=…` (Stoff-Format der Spielhalle). Die Auswahl steckt ganz im Link, nichts in der Datenbank. Wer den Link öffnet, sieht die geteilte Auswahl auch ohne Konto mit allen Modulen und der Spielhalle; mit Konto „Als meine Auswahl übernehmen“ (ersetzt die bisherige), ohne Konto „Anmelden und übernehmen“ (Rücksprung auf den Link). Gedacht für Lehrkräfte, die ihrer Klasse den Stoff schicken.
- **Quoten:** in Bewertungsfarbe (ab 80 % grün, ab 50 % orange, darunter rot), Module ohne Quote (Video, Skript, Arbeitsblatt) mit Strich; beides auch in der Übersicht.
- **Entschieden (2026-12-20):** Die Seite gilt nur der Auswahl; eine kontoweite Statistik gehört nicht hierher (kein Filter Plattform/Auswahl). Keine Schwelle „sicher“ und keine Check-Quote (nie entschieden). „Wie geht es weiter?“ (Link oder Knopf im Kopf) ist vorerst draußen, als Idee für später vorgemerkt.

Die Seite für eine längerfristige Stoffauswahl (z. B. Stoff der nächsten Klausur), optional mit Termin („Meine Checks · Klausur 14. Januar“). Löst Session, Dashboard (Session-Ansicht) und Kompetenzliste ab. Braucht ein Konto.

- **Liste der Checks** mit dem Stand je Check (siehe unten) und je Check dem passenden nächsten Modul.
- **Formate über die ganze Auswahl:** Wo stehe ich?, Karteikarten, Probeklausur.
- **Wiederholung mit Abstand**, ohne eigenes Format: „fällig“ aus letzter Bearbeitung und Sicherheit; Vorbild ist die Empfehlungslogik des abgebauten Feeds (Prioritätsklassen, Abstand `G`; nachzulesen in `session_feed_recommendations`, Migration `20261213120000_flashcards_und_retention_entfernen.sql`). Ersetzt Auffrischen und die automatische Retention.
- **„Weiterlernen“:** ein Klick öffnet die sinnvollste nächste Einheit aus Meine Checks.
- Lebendig und interaktiv (Fortschritt sichtbar, Selbsteinschätzung direkt in der Liste), keine Filter.
- Erst einmal **genau eine** Auswahl je Nutzer. Ein geteilter Link fragt: „In Meine Checks übernehmen?“

### Stand je Check

Offen, wird mit der Gestaltung von Meine Checks diskutiert. Fest ist nur: Ereignis (was man gemacht hat) und Zustand (wie gut es sitzt) werden nicht vermischt. Die **Sicherheit** kommt aus den Quoten (Hauptanzeige die Check-Quote, `quoten.md`; Recall-, Feynman- und Testergebnis als Details) und kann sinken. „Fällig“ ist ein Hinweis aus Zeit seit der letzten Bearbeitung und Sicherheit.

Die früher vorgeschlagenen **Stationen** Gelernt / Gefestigt / Erklärt hingen an den gestrichenen Formaten zu einem Check und entfallen (2026-12-13). Ob es neben den Quoten eine Angabe zum Gemachten braucht (etwa aus Modul-Ereignissen) und ob eine Selbsteinschätzung dazukommt, ist Teil der Diskussion zu Meine Checks.

### Statistik

Eigene Seite mit kontoweiten Daten: Durchschnittsquoten, XP, Stufe, Aktivität über die Zeit (das, was früher in der rechten Spalte des Dashboards stand). Keine Filter nach Session oder Auswahl; die auswahlbezogene Sicht ist Meine Checks.

## Zugang

- **Startseite** (umgesetzt 2026-12-28, Aufbau: `docs/design-entwurf/entscheidungen.md`, „Startseite“):
  - **Meine Checks** (umgesetzt 2026-12-20, ersetzt das Dashboard): die eigene aktuelle Situation, mit „Weiterlernen“.
  - **Suchfeld** „Wobei brauchst du Hilfe?“: trifft Lernbereiche und Checks; danach vier Antworten zur eigenen Lage (verstehen, noch unsicher, üben, prüfen), die ins passende Modul führen (Video bzw. Skript, Warm-Up, Training, Test).
- **Übersicht:** Checks mit allen Modulen, später Formate über den Lernbereich und „zu Meine Checks hinzufügen“ (siehe Bibliothek).
- **Einzelne Module und Formate sind immer direkt aufrufbar**, ohne Konto und ohne Meine Checks: aus der Suche, der Übersicht, Links von Lehrkräften.
- Gestaltung und Namen sollen Fremde auf Anhieb überzeugen: motivierend, nicht kindisch oder oberflächlich (Strang D).
- Feed und Session sind aus der Navigation verschwunden (Dashboard und Feed abgebaut 2026-12-21).

## Konto

Grundsatz: **Einheiten und Dokumente funktionieren ohne Konto**, soweit sie keine KI brauchen; Stand und Format-Ereignisse liegen dann im Browser. Eine Stoffauswahl ist als Link teilbar und braucht nie ein Konto.

| Ohne Konto | Mit Konto |
|---|---|
| Bibliothek mit allen Modulen (Recall ohne Auswertung), Wo stehe ich?, Karteikarten, Probeklausur | zusätzlich KI-Auswertung (Recall, Feynman, KI-Hilfe), Meine Checks, Statistik, Fortschritt und Quoten über Geräte hinweg, XP |

Die KI-Auswertung bleibt kontogebunden (Kontrolle, Tageslimit). Die Anmeldung wird nicht vor dem ersten Lernkontakt verlangt.

## Unterricht

- Lehrkräfte verlinken weiter direkt in die Bibliothek (z. B. das Warm-Up zu Binomialverteilung Check 4 für die 20-Minuten-Phase) oder geben eine Stoffauswahl als Link vor (Umfang der Klausur).
- Lehrer- und Schülerkonten mit Klassenübersicht sind ausdrücklich **nicht** Teil dieses Konzepts. Das ist eine eigene Diskussion, weil es Rollen in der Benutzerverwaltung braucht.

## Was sich am Bestand ändert

| Bestand | Künftig |
|---|---|
| Feed (`get_feed_recommendation`) | abgebaut 2026-12-21; die frühere Empfehlungslogik (Prioritätsklassen, Abstand `G`) dient als Vorbild für „fällig“ und „Weiterlernen“ in Meine Checks |
| Session | ist die Auswahl von Meine Checks (Name, Zieldatum, Lernbereiche, Ausschlüsse); Mitgliedschaft (`session_check_state`), Zähler „einmal durchgemacht“ (`session_activity_completions`), Planungsspalten und geteilte Sessions sind abgebaut (2026-12-21). Fortschritt wird aus Quoten und Format-Ereignissen abgeleitet |
| Dashboard | abgebaut 2026-12-21; ersetzt durch Meine Checks (auswahlbezogen) und Statistik (kontoweit, offen) |
| Retention-Flashcards, Auffrischen | entfallen zugunsten von „fällig“ in Meine Checks und Karteikarten |
| Kompetenzliste, Start | Übersicht (umgesetzt 2026-12-13) |
| Flashcards-Modul | Format Karteikarten |
| Abschluss-Popup | ersetzt durch den Modulabschluss in der Karte (umgesetzt 2026-12-14) |
| Quoten, XP | bleiben unverändert: wie gut ein Check sitzt (Quoten je Aktivitätstyp), wie viel gelernt wurde (XP). Jede im Player erledigte Aktivität zählt voll wie heute (entschieden 2026-11-29) |

## Offene Fragen

1. **Modulabschluss:** umgesetzt 2026-12-14, seit 2027-01-01 mit fester Kette.
2. **Format-Ereignisse:** Tabelle `format_runs` (Felder; die Regel für Browser und Konto samt Übernahme beim Anmelden ist für die Spiele entschieden und gilt hier mit: `spiele.md`, „Speicherung: Browser und Konto“; die Spiele nutzen dieselbe Tabelle); Regel für „fällig“; Stand je Check in Meine Checks.
3. **Session-Ablösung:** erledigt 2026-12-21 (Strang E): Bestehende Sessions sind die Auswahl in Meine Checks; Feed, Session-Fortschritt, geteilte Sessions und Dashboard sind abgebaut.
4. **Suche:** umgesetzt 2026-12-28 (`assets/js/start-suche.js`: Namen, Kompetenztexte, Schülerwörter, Tippfehler, Lage aus Stichwörtern). Offen: Schülerwörter nach echten Eingaben ergänzen.
5. **Probeklausur:** siehe `lernformate/probeklausur.md`, „Offene Fragen“.
6. **Kurzfragen-Pool:** Form der Markierung in Tipps, Test- und Trainingsdaten; Darstellung einer Trainingsaufgabe als Karteikarte; Ableitung der Karteikarten-Antwort aus einer Testfrage ohne Auswahl.
7. **Doppelnutzung:** Werden in Wo stehe ich? oder Karteikarten gesehene Fragen in einem zeitnahen Test vermieden (Tendenz: ja, nicht dauerhaft)?
8. **Skript lernen:** Text und Aufgabe nacheinander oder nebeneinander (Aufgabe dann als Karte im Einheitsmaß)?
9. **Check-Quote aus allen Modulquoten:** Warm-Up, Training, Test, Recall und Feynman gleichwertig (entschieden 2026-12-14, `quoten.md`); Zusammensetzung und Darstellung mit Meine Checks.
10. **Wertung unter Rahmenbedingungen:** Bisher zählt alles gleich (entschieden 2026-11-29); `context_key` hält das Format fest, eine andere Gewichtung ließe sich später nachziehen.
11. **Einheitliche Check-Auswahl** (vorgemerkt 2027-01-01, prüfen, wenn Probeklausur, Karteikarten und Nachhilfe ihre Form gefunden haben): Gewollt ist, dass die Auswahl überall gleich abläuft. Heute:
    - Spielhalle und Karteikarten teilen die Liste (`_includes/stoffliste.html`) und das Textformat (`spielhalle/stoff.js`), die Bedienung steht in zwei Skripten.
    - Meine Checks nutzt Aussehen und Textformat, baut die Liste aber selbst und speichert im Konto.
    - Die Probeklausur hat eine eigene, offene Liste mit „Pflicht“ je Check und ohne Stoff-Link.
    - Die Nachhilfe hat keine Stoffauswahl.

    Vorschlag: ein Baustein für Liste und Bedienung, der Stoff entgegennimmt und zurückgibt. Speichern und Zusätze (Name und Termin, „Pflicht“) bleiben Sache der Seite. Offen: ob alle Seiten denselben Stoff vorschlagen (Auswahl aus Meine Checks) oder jede ihren letzten; ob die Probeklausur ihre offene Liste behält, weil sich die Klausur beim Anhaken sofort umbaut.

## Umsetzungsstand

Fertig ist noch kein Format. Drei gibt es als Prototyp, seit 2026-12-31 online; Karteikarten und Probeklausur sind in der Leiste verlinkt (`_includes/leiste.html`), die Nachhilfe ist seit 2027-01-02 zurückgestellt und nur über ihre Adresse erreichbar. Zum Weiterarbeiten zuerst die README des Ordners lesen:

| Prototyp | Stand | Offen (Auswahl) | Einstieg |
|---|---|---|---|
| Karteikarten, `/karteikarten/` | Runden mit wachsenden Kartenarten; Stoff aus allen Lernbereichen („Stoff ändern“ oder `?stoff=…`); Stand nur im Browser, Tage werden gezählt | Speicherung in `format_runs`, echtes Datum, Einstieg aus Meine Checks und Übersicht | `karteikarten/README.md` |
| Probeklausur, `/probeklausur/` | 264 Aufgaben zu allen 21 Lernbereichen, Auswahl und Blatt mit Lösungen | Abnahme der Aufgaben, Link zum Teilen, Punkte eintragen und Abschluss, übrige Lernbereiche | `probeklausur/README.md`, Konzept: `lernformate/probeklausur.md` |
| Nachhilfe, `/nachhilfe/` | vier Checks, zwei Formen, KI-Auswertung mit Konto (Edge Function `nachhilfe-erklaeren`); nichts wird gespeichert | Wahl der Form, Abgrenzung zu Feynman, weitere Checks, Erprobung | `nachhilfe/README.md` |

Der Player-Prototyp mit Neu lernen und Festigen (2026-12-07) ist am 2026-12-13 entfernt (Seite `lernen.html`, `lernen.js`, `lernen.css`, Einzelkarten der Module, Knöpfe auf der Übersicht); Daten in Supabase hingen nicht daran.

Außerdem umgesetzt:

- Bühne für alle Bibliotheksmodule mit Checks (Training, Test, Recall, Feynman, Video, Warm-Up; `ui/check-stage.js`, seit 2026-11-30): ein Check zur Zeit, Wechsel über die Reiter. Die Seite scrollt nicht; alle Karten sind gleich hoch und breit und beginnen an derselben Stelle; gescrollt wird in der Karte. Navigation innerhalb einer Aktivität ist Fußzeile der Karte; unter der Karte ist keine Aktionszeile reserviert (`--stage-actions-h: 0`). Das Video skaliert auf die Kartenhöhe. Maße als Tokens `--stage-gap`, `--stage-actions-h` in `shared.css`.
- Werkzeugleiste überall gleich (`ui/tool-panel.js`): Tipps, Beispiel, Notizen, Rechner, Blatt, Stift, in Training und Feynman dazu der KI-Partner; keine Sperren.
- Modulabschluss in der Karte statt Popup, mit Empfehlung (2026-12-14); Warm-Up-Quote (2026-12-14); kein Haken-Icon in Kartenköpfen.
- Feed, Session-Fortschritt, geteilte Sessions und Dashboard abgebaut (2026-12-21, `20261221120000_feed_und_dashboard_entfernen.sql`); die Session ist nur noch die Auswahl von Meine Checks.
- Skript als Lesetext mit Beispielen, Check-Anker nur Beispiel (2026-11-30); Notizen je Check.

## Nächste Schritte

| Strang | Inhalt | Abhängigkeit |
|---|---|---|
| A Lernformate | Grundsatzgespräch geführt (2026-12-02). Formate zu einem Check gestrichen, Arbeitsblatt ist Modul (2026-12-13). 1. Modulabschluss (umgesetzt, feste Kette seit 2027-01-01). 2. Startseite mit Suchfeld; Test mit Lernenden. 3. Format-Ereignisse, Meine Checks mit Stand je Check, Statistik. 4. Wo stehe ich?. 5. Karteikarten. 6. Probeklausur. 7. Skript lernen. Später: Zusammenhang der Formate, einheitliches Layout des Abschlusses | 6 braucht F; 7 braucht B |
| B Skript | Zielstruktur festgelegt (`docs/inhalte.md`, „Gliederung nach Checks“: `##` Themenblock, `###` je Check mit Anker, `### Exkurs: …`; Prüfskript `lernbereiche/validate_skript.py`, 2026-12-01). Umgestellt: Produktlebenszyklus, Hypothesentests, Zinseszins-, Renten-, Tilgungsrechnung, Lineare Gleichungssysteme (Check 4×4 gestrichen, neuer Check „Parameterabhängige LGS“), Matrizenrechnung (Checks Inverse 4×4, Transponierte und Determinanten gestrichen, Determinante als Exkurs; Check „Matrizen beschreiben“ abgetrennt; 6 Checks). Offen: übrige Lernbereiche (Auswertung, dann Überarbeitung mit `/lernbereich-erstellen`) | Voraussetzung für Skript lernen und Arbeitsblatt (Modul) |
| C KI-Agent | KI-Hilfe in der Werkzeugleiste live (Edge Function wie Recall/Feynman), Limits, Kosten, Datenschutz bei Minderjährigen; später rollenspezifische Agenten je Modul | unabhängig |
| D Design | einheitliches Farbschema statt vieler Modulfarben (Vorbild Video), Icons statt Emojis, motivierende Gestaltung der Einstiege, eigene Gestaltung der Karteikarten, Feinschliff | am Ende |
| E Aufräumen | Feed, Session-Fortschritt und Dashboard abgebaut (2026-12-21, Frontend und Datenbank); Retention schon am 2026-12-13. Offen: Ladezeit großer Lernbereiche | mit A |
| F Klausuraufgaben | Je Lernbereich ganze Aufgaben mit weglassbaren Teilaufgaben (eine Firma je Fassung, Musterlösung mit Teilpunkten), im öffentlichen Repo; Pilot ganzrationale ökonomische Funktionen (`lernformate/probeklausur.md`) | Voraussetzung für Probeklausur |
