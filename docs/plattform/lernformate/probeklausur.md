# Probeklausur (`probeklausur`)

## Dokumentstatus

Konzept, Stand 2027-01-01 (nach dem Gespräch mit dem Fachautor). In `probeklausur/` liegen Aufgaben zu allen 21 Lernbereichen, das Werkzeug und die Seite. Sie ist seit 2026-12-31 als Testversion online und in der Leiste verlinkt. **Zum Weiterarbeiten:** `probeklausur/README.md` (Stand, offene Lernbereiche, Ablauf, Prüfung). Das Gemeinsame aller Formate (Player, Abschluss, Stoffauswahl) steht in `../lernformate.md`. Was unter **Vorschlag** oder **Offene Fragen** steht, ist nicht entschieden.

**Name:** In der Oberfläche heißt das Format „Klausuren“, das Blatt „Klausur Mathematik“ (2027-01-02). Ordner, Adresse und `probeklausur` als Schlüssel bleiben, denn `klausuren/` ist das private Repo.

Nicht zu verwechseln mit den eigenen Klausuren der Lehrkraft: Die liegen im privaten Repo `klausuren/` und entstehen dort einzeln mit dem Skill `/prompt-klausur-erstellen`. Aufgaben und Lösungen der Probeklausur sind öffentlich und taugen deshalb nur zum Üben, nicht als echte Klausur.

## Zweck

| Angabe | Festlegung |
|---|---|
| Lernziel | Vollständige schriftliche Lösungen unter Klausurbedingungen; Überblick, wo man steht |
| Nutzer | Lernende vor der Klausur; Lehrkräfte, die ihrer Klasse einen Link geben |
| Auswahl | Beliebige Checks, auch über Lernbereiche und Gebiete hinweg |
| Ausgabe | Druckfertiges Dokument (A4), Musterlösung getrennt |
| Ende | Selbstkorrektur abgeschlossen |
| Abschluss | Punkte je Teilaufgabe und gesamt |
| Anschluss | Je schwacher Teilaufgabe der zugehörige Check mit passendem Modul (Arbeitsliste) |

Keine Doppelung zum Training: Das Training prüft einzelne Ergebnisse, die Probeklausur die vollständige schriftliche Lösung. Deshalb keine Eingabeprüfung, sondern Selbstkorrektur an der Musterlösung.

## Grundidee: weglassen statt zusammenkleben

Entschieden 2026-12-30, ersetzt „je Check eine Teilaufgabe“.

- **Baustein ist die ganze Aufgabe**, nicht die Teilaufgabe. Sie wird als rundes Ganzes geschrieben. Ist ein Check nicht gewählt, entfällt seine Teilaufgabe.
- **Jeder Lernbereich wird komplett abgedeckt**, meist mit mehreren Aufgaben. Eine neue Aufgabe beginnt, wo die Situation wechselt (Polypol, Monopol). Richtwert: zwei bis vier Checks je Aufgabe.
- **Häufigster Fall:** ein ganzer Lernbereich ohne ein, zwei schwere Checks, z. B. ganzrationale ökonomische Funktionen ohne Parameter. Schwere Checks stehen deshalb am Ende einer Aufgabe oder in einer eigenen.
- **Feste Aufgaben** (entschieden 2027-01-01, in Erprobung): Große Aufgaben in Teil B (etwa 12 bis 18 Punkte) folgen einem Gedankengang, ihre Teilaufgaben dürfen aufeinander aufbauen. Der Kern kommt ganz oder gar nicht, nur einzelne Teilaufgaben am Ende sind weglassbar. Bei wenigen oder bunt gemischten Checks besteht die Klausur aus den kleineren Aufgaben. Teil A bleibt bei kurzen, eigenständigen Aufgaben um 5 Punkte, mit oder ohne Firma.
- **Rund geht vor vollständig** (entschieden 2027-01-01): Gewählte Checks dürfen fehlen und die Zeit darf leicht abweichen. Eine kurze Notiz nennt beides. Pflichtchecks kommen weiterhin immer vor.
- **Nachträglich ändern** (Wunsch 2027-01-01, umgesetzt): ganze Aufgaben austauschen, entfernen oder je Teil aus einer Vorschlagsliste hinzufügen, keine einzelnen Teilaufgaben. Die Reihenfolge setzt das Programm.
- **Vorab geschrieben, nie live:** Alle Aufgaben entstehen mit Claude Code, werden geprüft und abgelegt. Zur Laufzeit wird nur ausgewählt und zusammengesetzt.
- **Bunte Auswahlen** (Tilgung und Hypothesentests) sind erlaubt und ergeben getrennte Aufgaben.

## Umfang, Pflicht und Kann

Die Stoffauswahl sagt, was drankommen **kann**. Beim Erstellen der Klausur kommen drei Angaben dazu:

| Angabe | Werte | Voreinstellung |
|---|---|---|
| Umfang | 45, 90, 135, 180 Minuten oder „alles“ | offen, siehe Offene Fragen |
| Hilfsmittel | ohne, mit, beides | beides |
| Pflichtchecks | einzelne Checks anheften: „kommt sicher dran“ | keine |

- **Pflicht/Kann gehört nur zur Probeklausur.** Meine Checks bleibt eine einfache Liste; Karteikarten, Spiele und Diagnose kennen die Unterscheidung nicht.
- Das Anheften ist schon in der ersten Version dabei. Wer es nicht nutzt, merkt nichts davon.
- **„Alles“:** Jeder gewählte Check kommt mindestens einmal vor.
- **Punkte und Zeit** (entschieden 2026-12-30): 40 Punkte entsprechen 90 Minuten, also 20 Punkte für 45, 60 für 135 und 80 für 180 Minuten (zuerst 50 je 90 Minuten). Maßstab sind die Originalprüfungen, bei wirtschaftlichen Lernbereichen die Klausuren Wirtschaft und Verwaltung NRW, bei allgemeinen auch andere. Wirtschaft und Verwaltung ohne die 5 Punkte Darstellungsleistung: Grundkurs 105 Punkte in 225 Minuten (2021 bis 2023) und 100 in 255 (2024, 2025), Leistungskurs 120 in 270 und 120 in 300. Das sind 2,1 bis 2,55 Minuten je Punkt, hier 2,25. Das sind Orientierungswerte, keine harte Vorgabe.
- **Orientierung an den Originalen** (2026-12-31): Bei allgemeinen Lernbereichen gehört der bundesweite IQB-Aufgabenpool dazu, für Ton, Schwierigkeit und Punkte. Zahlen: `probeklausur/README.md`.
- **Niveau** (entschieden 2026-12-30): Zuerst geben die Checks Inhalt und Schwierigkeit vor, die Klausur geht nur etwas darüber hinaus. Die meisten Lernbereiche führen zum Abitur, dort dienen die Originalprüfungen als Vergleich. Lineare und quadratische Funktionen sind Wiederholung für Klasse 11 und sollen leichter sein als Abituraufgaben. Gemessen werden sie an den Trainingsaufgaben ihrer Checks. Die neueren Zeiten enthalten Auswahlzeit, die es hier nicht gibt.
- **Pflicht geht vor Zeit, Zeit vor Kann** (entschieden 2026-12-30): Pflichtchecks kommen immer vor. Kann-Checks dürfen fehlen, wenn die Zeit nicht reicht.
- **Prüfung vorab:** Beim Anheften wird die kürzeste Klausur mit allen Pflichtchecks berechnet. Eine feste Zeit je Check gibt es nicht; die Zeit ergibt sich aus den Punkten der Aufgaben, ein Hypothesentest zählt also von selbst mehr als eine Nullstelle. Teilen sich Checks eine Aufgabe, wird das berücksichtigt. Umsetzung: `mindestpunkte` in `probeklausur/bauen.py`, schnell genug für jeden Klick.
- **Oberfläche** (im Prototyp umgesetzt): Anzeige „Deine Pflichtchecks brauchen mindestens 70 von 90 Minuten“. Reicht die Zeit nicht, gibt es zwei Auswege: mehr Zeit nehmen oder Checks von Pflicht auf Kann setzen. Checks, zu denen es mit den gewählten Hilfsmitteln keine Aufgabe gibt, lassen sich nicht anheften, mit Begründung.
- **Nicht vorkommende Checks** werden sichtbar genannt („Nicht dabei: …“). Ergibt die Auswahl weniger als den gewünschten Umfang, wird die Klausur kürzer; es kommt nichts Abgewähltes dazu.

## Zwischenergebnisse und abgewählte Grundlagen

Gelockert 2027-01-01: In festen Aufgaben sind Zwischenergebnisse erlaubt („[Zur Kontrolle: …]“), wenn die nächste Teilaufgabe darauf aufbaut. Für alle anderen Aufgaben gilt weiter (2026-12-30): Keine Teilaufgabe braucht das Ergebnis einer anderen, und keine verrät eines („Kontrollergebnis“, „Zeigen Sie, dass für die Gewinnfunktion … gilt“).

- **Was mehrere Teilaufgaben brauchen, steht in der Einleitung**, z. B. die Gewinnfunktion.
- **Das Aufstellen wird an einer eigenen Situation geprüft**, z. B. mit neuem Marktpreis oder für einen anderen Markt. Ist der Check abgewählt, entfällt nur diese Teilaufgabe.
- **„Zeigen Sie, dass …“** nur, wenn die Aussage selbst interessant ist, z. B. dass sich ein Kapital bei einem bestimmten Zinssatz etwa alle 10 Jahre verdoppelt.
- **Ersatzsatz:** Notlösung, wenn es anders nicht geht. Er tritt an die Stelle einer abgewählten Teilaufgabe und nennt ihr Ergebnis. Derzeit braucht ihn keine Aufgabe.
- Vorwissen aus anderen Lernbereichen (Ableiten, pq-Formel) wird vorausgesetzt und braucht keinen Ersatzsatz.

## Mit und ohne Hilfsmittel

Dieselbe Aufgabe taugt selten für beides, weil sich Zahlen und Fragestellung ändern. Deshalb gibt es je Lernbereich eigene Aufgaben für beide Teile:

| Wahl | Klausur |
|---|---|
| ohne | nur Teil-A-Aufgaben |
| mit | nur Teil-B-Aufgaben |
| beides | Teil A, dann Teil B; Richtwert 25 % der Punkte in Teil A |

- **Hilfsmittel** (entschieden 2026-12-30): pragmatisch, ohne Festlegung auf ein Modell oder einen Funktionsumfang. Teil B ist alles, was von Hand unzumutbar ist: Nullstellen von Funktionen 3. Grades ohne Ausklammern, krumme Zahlen mit mehreren Nachkommastellen, fast die ganze Finanzmathematik, viele, aber nicht alle Aufgaben zur Binomialverteilung. Lösungen in Teil B nennen, wo möglich, auch einen Weg mit einfachem Taschenrechner.
- **Der Anteil von 25 % ist fest**, keine eigene Einstellung. Er sinkt nur, wenn Checks gewählt sind, die allein in Teil B gehören (`probeklausur/teile.yml`, 2027-01-01); reine Finanzmathematik hat keinen Teil A. Weil ganze Aufgaben ausgewählt werden, trifft die Klausur ihn nur ungefähr; ein Prozentregler verspräche mehr, als er hält.
- **Teil je Check** (Wunsch 2027-01-01, umgesetzt): Hat die Klausur beide Teile, lässt sich je gewähltem Check festlegen: Teil egal (Voreinstellung), nur Teil A, nur Teil B oder Teil A und B. „Teil A und B“ zählt als zwei Ziele; mit Pflicht kommt der Check dann in beiden Teilen vor. Gibt es einen Check nur in einem Teil, steht dort „nur Teil B“ statt der Auswahl. Der Richtwert für Teil A ist der Mittelwert über die Checks: 25 %, bei „nur Teil A“ 100 %, bei „nur Teil B“ 0 %.
- **Teil A darf beides enthalten:** Aufgaben, die keinen Rechner brauchen (ablesen, deuten, begründen), und Rechnungen, die man von Hand können soll (pq-Formel, Ableiten, einfache Gleichungssysteme). Lehrkräfte sehen das verschieden; die Plattform legt sich nicht fest und mischt. Zahlen in Teil A sind so gewählt, dass die Rechnung von Hand gut aufgeht.
- **Hypothesentests ohne Hilfsmittel** (Erfahrung 2026-12-30): gehen mit Histogramm oder Tabelle der Wahrscheinlichkeiten, mit einfachen Potenzen wie $(1-p)^3$ und mit Fragen zum Deuten und Begründen. Binomialkoeffizienten im Kopf sind zu viel (Fachautor).
- **Teil B darf Teilaufgaben enthalten, die auch ohne Hilfsmittel lösbar sind**, etwa eine Grafik oder einen Wert deuten.

Nicht jeder Check geht ohne Hilfsmittel. Fehlt für einen gewählten Check eine Aufgabe in der gewünschten Art, steht dort „nur mit Hilfsmitteln“ bzw. „nur ohne Hilfsmittel“. Das wird aus den vorhandenen Aufgaben abgeleitet, nicht gepflegt.

Orientierung geben die Musterprüfungen (`_themen.json`, Teilaufgaben ohne Hilfsmittel von allen, Stand 2026-12-30):

| Lernbereich | ohne | gesamt |
|---|---|---|
| Ganzrationale ökonomische Funktionen | 6 | 21 |
| Ertragsgesetzliche Kostenfunktionen | 13 | 26 |
| Produktlebenszyklus | 10 | 30 |
| Mehrstufige Produktionsprozesse | 8 | 41 |
| Binomialverteilung | 33 | 98 |
| Hypothesentests | 3 | 21 |
| Zinseszins-, Renten-, Tilgungsrechnung | 0 | 0 |

Für die Finanzmathematik liegt seit 2027-01-02 eine Originalprüfung im privaten Repo (ganz mit Hilfsmitteln), in der Tabelle noch nicht gezählt. Sie gibt Orientierung für Ton, Punkte und Anforderungsbereiche, daneben gilt das Training der Plattform.

## Fassungen und Firmen

- **Je Fassung eine Firma** für alle wirtschaftlichen Lernbereiche. So passt jede Kombination zusammen. Die Aufgaben behandeln verschiedene Produkte oder Entscheidungen dieser Firma.
- **Kein durchgängiges Szenario für die ganze Klausur** (entschieden 2026-12-30, bestätigt 2027-01-01: Der Firmenname reicht als Klammer). Der Kontext richtet sich nach dem Lernbereich:
  - rein wirtschaftlich (ökonomische Funktionen, Kostenfunktionen, Produktlebenszyklus, Produktionsprozesse, Marktgleichgewicht): immer die Firma der Fassung
  - Stochastik: gemischt, teils die Firma, meist Alltag, dazu etwas Innermathematisches (Münzwurf)
  - innermathematisch (quadratische Funktionen): ohne Firma, Kontext nur bei Anwendungsaufgaben
- Jede Aufgabe ist für sich verständlich und beginnt auf einer neuen Seite, deshalb stört ein Wechsel des Kontexts nicht. Nur zwei verschiedene Firmen in einer Klausur gibt es nie. ME und GE werden nur erklärt, wenn eine ökonomische Aufgabe dabei ist.
- Später denkbar: ein Schalter „wirtschaftlich / gemischt“ für die Stochastik; dafür bräuchte sie mehr Aufgaben mit Firma.
- **Viele Varianten statt mehrerer Fassungen** (2027-01-01): Abwechslung entsteht durch mehr Aufgaben je Check, alle bei der Waldkante GmbH mit anderem Produkt. „Andere Klausur“ wählt andere Aufgaben aus demselben Bestand. Eine zweite Firma ist vorerst nicht geplant.
- **Die Firma muss tragen:** Rohstoffe, Zwischenprodukte und mehrere Endprodukte (Produktionsprozesse), Massenware und etwas Patentiertes (Polypol, Monopol), Neuheiten (Lebenszyklus), Qualitätskontrolle, Kredite.
- **Neue Namen und Branchen.** Vergeben sind u. a. Velotec, VeloNord, Radwerk, Elbrad (Fahrräder), Klangwerk (Audio), Bohnenwerk (Kaffee), Solaris, Frischwerk, Sprudelhof, Pixelforge, FitTrack, SmartHome, CleanBot, Laufwerk, Möbelwerk. Vor der Wahl die Plattform durchsuchen und prüfen, dass keine bekannte echte Firma so heißt.
- **Fassung 1** (entschieden 2026-12-30): Waldkante GmbH, Zelte, Schlafsäcke und weitere Ausrüstung, bewusst ohne Rucksäcke, weil die in Musterprüfungen vorkommen (Stoffe und Gestänge → Bauteile → Modelle).

## Bundesländer, Schulformen und Niveau (Einordnung 2026-12-31)

Überblick, Zahlen und Reihenfolge der Erweiterung: `../lernformate.md`, „Bundesländer und Schulformen“. Für die Probeklausur heißt das:

- **Die Klausur folgt den gewählten Checks**, nicht dem Bundesland. Sie ist eine Probeklausur zu diesen Checks im Stil des Abiturs, kein Probeabitur eines bestimmten Landes.
- **Profile** (später) stellen nur Stoffauswahl, Umfang und Hilfsmittel voreingestellt bereit. Eigene Aufgaben je Land gibt es nicht.
- **Grundkurs oder Leistungskurs** ist für die Schwierigkeit wichtiger als das Bundesland. Ein Schalter dafür ist eine mögliche spätere Erweiterung (Vorschlag).
- **Kontext:** Wer die ökonomischen Checks nicht wählt, begegnet der Firma höchstens in der Stochastik.
- **Fehlende Musterprüfungen** sind kein Hindernis: Für Ton und Niveau reicht der Bestand samt den gemeinsamen Aufgaben der Länder (IQB).

## Regeln für Aufgaben

**Eigenständigkeit** (entschieden 2026-12-30): Die Aufgaben sind öffentlich und dürfen nicht wirken, als stammten sie aus einer Prüfung. Firma, Produkt, Szenario, Zahlen und Terme der Musterprüfungen werden nie übernommen, auch nicht abgewandelt. Standardfragen und allgemeine Anlässe (Werbekampagne) sind frei. Maßstab seit 2027-01-01: Konkrete ökonomische Funktionen und Firmennamen stehen nicht 1:1 im Abitur, einzelne andere Ähnlichkeiten sind bei der Menge unvermeidbar. Details und Prüfskript: `probeklausur/README.md`.

Es gilt der Skill `systemprompt-klausur` (Anrede „Sie“, unabhängig lösbare Teilaufgaben, Umgang mit Musterprüfungen, Punkte, Format). Zusätzlich:

- **Jede Teilaufgabe nennt ihre Checks.** Sie erscheint nur, wenn alle gewählt sind. Vernetzte Teilaufgaben machen die Klausur also runder, je vollständiger die Auswahl ist.
- **Mischungen über Lernbereiche und Gebiete sind erlaubt und erwünscht**, ohne feste Quote. Sie bereiten auf schwierige Klausuren vor.
- **Die Einleitung enthält nur, was jede Teilaufgabe braucht.** Alles Weitere steht bei der Teilaufgabe, damit nach dem Weglassen keine unbenutzten Angaben bleiben. Auch Diagramme zeigen nichts, was nur eine weglassbare Teilaufgabe erklärt.
- **Kontrollergebnisse nur in festen Aufgaben** (gelockert 2027-01-01, siehe oben), Rechenweg möglichst offen. Details: `probeklausur/README.md`.
- **Keine Verweise auf andere Teilaufgaben** („aus b)“), weil sich die Buchstaben verschieben.
- **Musterlösung** mit Rechenweg und Teilpunkten je Schritt, sonst ist keine Selbstkorrektur möglich.

## Zusammenstellung

Im Pilot erprobt: `waehle` in `probeklausur/bauen.py` bewertet alle Kombinationen ganzer Aufgaben nach Pflichtchecks, Abdeckung, Umfang, Anteil Teil A, Mischung der Anforderungsbereiche (etwa 30 % leicht, 50 % mittel, 20 % schwer) und Doppelungen und nimmt eine der besten. Umfang und Anteil werden nur ungefähr getroffen. Dafür braucht jeder Lernbereich neben den großen auch kleine Aufgaben für Teil A (4 bis 6 Punkte); gewählte Checks haben Vorrang vor der Punktzahl. Einzelne Teilaufgaben entfallen bisher nur wegen abgewählter Checks, nicht wegen der Länge. `bauen.py` sucht vollständig, bricht aussichtslose Kombinationen aber früh ab.

Ursprünglicher Vorschlag für den Ablauf:

1. Teilaufgaben der Fassung nach Hilfsmitteln und gewählten Checks filtern.
2. Aufgaben für die Pflichtchecks nehmen.
3. Mit weiteren Aufgaben auffüllen, bis der Umfang erreicht ist: bevorzugt noch nicht vorkommende Checks, gestreut über die Lernbereiche. Passt eine vernetzte Aufgabe, ersetzt sie die einfachen zu denselben Checks.
4. Ist die Klausur zu lang, entfallen zuerst ganze Aufgaben, dann einzelne Teilaufgaben; Pflichtchecks bleiben.
5. Teil A vor Teil B, darin nach steigendem Aufwand. Aufgaben und Teilaufgaben neu nummerieren.

**Derselbe Link ergibt dieselbe Klausur**, damit eine Klasse dasselbe Blatt bearbeitet. Der Link enthält Stoff (Format von `spielhalle/stoff.js`), Pflichtchecks, Umfang, Hilfsmittel, Fassung und eine Nummer für die Mischung.

## Ablauf für Lernende

1. Einstieg aus Meine Checks oder der Übersicht, Auswahl steht schon. Umfang und Hilfsmittel wählen, bei Bedarf Checks anheften.
2. Klausur ansehen, drucken, auf Papier bearbeiten. Rechner und Notizen bleiben nutzbar.
3. Musterlösung öffnen, je Teilaufgabe Punkte eintragen.
4. Abschluss mit Punkten und Arbeitsliste je Check.

Alles ohne Konto. Die Selbstkorrektur ist ein Format-Ereignis und fließt in keine Quote ein.

## Ablage

Die Aufgaben liegen in `probeklausur/aufgaben/<fassung>/` als YAML; Druck bisher als PDF über die Vorlage der Klausuren.

- Öffentliches Repo, je Aufgabe eine Datei, je Fassung ein Ordner (nicht je Lernbereich, weil Aufgaben Lernbereiche mischen dürfen).
- Je Aufgabe: Kennung, Fassung, Teil (A/B), Einleitung, Abbildungen. Je Teilaufgabe: `checks`, Punkte, Text, optional Ersatzsatz, Lösung mit Teilpunkten.
- Checks über `check_id`, nicht über die Nummer.
- Vorschlag für die Oberfläche: Druck über Druck-CSS wie beim Arbeitsblatt (`docs/arbeitsblatt.md`).

## Prüfung

Jede Aufgabe muss in jeder zulässigen Kürzung funktionieren. Deshalb:

- **Automatisch über alle Kürzungen einer Aufgabe:** kein Verweis auf Fehlendes, Ersatzsatz vorhanden, wo ein Ergebnis gebraucht wird, Punktsummen richtig, `check_id`s gültig.
- **Rechnungen** per Python.

### Unabhängige Prüfung

Bei jeder neuen Aufgabe, ohne Rückfrage, nach dem Vorbild des Arbeitsblatts (Skill `arbeitsblatt-erstellen`, Abschnitt 5):

1. **Erstellungs-KI** schreibt die Aufgaben so gut sie kann, rechnet nach und setzt die Klausur als Dokument.
2. **Prüfungs-KI**, eine frische Instanz ohne Erstellungskontext, sieht nur das gedruckte Dokument. Sie löst die Klausur zuerst selbst ohne Lösungsblatt und vergleicht dann. Sie beurteilt:
   - **Klausur als Ganzes:** rund, abwechslungsreich, steigender Anspruch, glaubwürdige Firma? Wird jede Angabe gebraucht, fehlt keine?
   - **Teilaufgaben:** eindeutig, für sich lösbar, verrät keine die Lösung einer anderen?
   - **Fachlich:** Rechnungen, Einheiten, Rundung, Teilpunkte der Musterlösung.
   - **Umfang:** Passen Punkte zum Aufwand und die Aufgaben in die Zeit? Geht Teil A wirklich ohne Rechner?
3. **Erstellungs-KI** bewertet jeden Befund selbst, übernimmt nichts blind, überarbeitet und nennt verworfene Befunde mit Grund. Befunde zum Ganzen wiegen schwerer als Einzelstellen.
4. Nach größeren Änderungen prüft eine **neue** Instanz noch einmal.

Geprüft werden die vollständige Klausur und typische Kürzungen: ohne schwere Checks, ohne Einstiegscheck, nur ein Check, zwei Lernbereiche. Die Prüfungs-KI erfährt nicht, dass gekürzt wurde; sonst sucht sie nach Lücken, statt sie zu bemerken.

## Schritte

1. **Pilot:** ganzrationale ökonomische Funktionen (6 Checks), eine Fassung, Teil A und B. Nur die Aufgaben und die gekürzten Klausuren als Dokument, ohne Oberfläche. Erstellt und unabhängig geprüft 2026-12-30, Abnahme durch den Fachautor steht aus.
2. **Weitere Lernbereiche:** quadratische Funktionen (12 Checks, innermathematisch ohne Firma, eigene Kontexte bei Anwendungen) erstellt und unabhängig geprüft 2026-12-30, Abnahme steht aus. Die Mischung mit Schritt 1 ist erprobt: Der Firmentext steht dann erst bei der ersten Aufgabe, die ihn braucht. Hypothesentests (3 Checks, 11 Aufgaben, 97 Punkte) und Binomialverteilung (9 Checks, 13 Aufgaben, 113 Punkte) erstellt 2026-12-30, Abnahme steht aus. Ertragsgesetzliche Kostenfunktionen (6 Checks, 13 Aufgaben, 153 Punkte) erstellt und unabhängig geprüft 2026-12-30, Abnahme steht aus. Produktlebenszyklus (5 Checks, 11 Aufgaben, 115 Punkte) erstellt und unabhängig geprüft 2026-12-30, mit kurzen Anlässen und mehr Standardaufgaben, Abnahme steht aus. Mehrstufige Produktionsprozesse (6 Checks, 12 Aufgaben, 134 Punkte) erstellt und unabhängig geprüft 2026-12-30, Niveau mit den Originalprüfungen 2021 bis 2025 abgeglichen, Abnahme steht aus. Bedingte Wahrscheinlichkeiten (7 Checks, 14 Aufgaben, 115 Punkte) erstellt und unabhängig geprüft 2026-12-31, Niveau abgeglichen, Abnahme steht aus. Mehrstufige Zufallsexperimente (5 Checks, 13 Aufgaben, 115 Punkte) erstellt und unabhängig geprüft 2026-12-31, Niveau abgeglichen, Abnahme steht aus. Grundlagen des Marktgleichgewichts (3 Checks, 10 Aufgaben, 89 Punkte): erstellt und unabhängig geprüft am 2026-12-31, Abnahme steht aus. Vertiefung des Marktgleichgewichts (6 Checks, 12 Aufgaben, 110 Punkte): erstellt und unabhängig geprüft am 2026-12-31, Abnahme steht aus. Differentialrechnung ganzrationaler Funktionen (15 Checks, 19 Aufgaben, 161 Punkte): erstellt und unabhängig geprüft am 2026-12-31, Niveau mit dem IQB-Pool abgeglichen, Abnahme steht aus. Zufallsgrößen (5 Checks, 13 Aufgaben, 125 Punkte), Matrizenrechnung (6 Checks, 15 Aufgaben, 139 Punkte), lineare Gleichungssysteme (5 Checks, 13 Aufgaben, 130 Punkte), Regression (4 Checks, 15 Aufgaben, 131 Punkte), lineare Funktionen (10 Checks, 16 Aufgaben, 127 Punkte), Zufallsexperimente und Wahrscheinlichkeiten (6 Checks, 13 Aufgaben, 117 Punkte) sowie die Finanzmathematik mit einem Szenario für alle drei Lernbereiche (17 Checks, 21 Aufgaben, 211 Punkte): erstellt und unabhängig geprüft am 2026-12-31, Niveau abgeglichen, Abnahme steht aus.
3. **Oberfläche:** Auswahl, Zusammenstellung, Druck, Selbstkorrektur, Abschluss. Prototyp für Auswahl, Prüfung der Pflichtzeit, Aufbau der Klausur und Blatt mit Lösungen liegt in `probeklausur/index.html` (2026-12-30), Rückmeldung des Fachautors steht aus. Noch nicht darin: Link zum Teilen, Punkte eintragen, Abschluss.
4. **Übrige Lernbereiche:** erledigt. Seit 2027-01-01 entstehen mehr Varianten, je Sitzung ein Lernbereich (Ablauf und Stand: `probeklausur/README.md`).

## Offene Fragen

1. Voreinstellung des Umfangs: fest (90 Minuten) oder nach Zahl der gewählten Checks.
2. Zahl der Fassungen: vorerst bleibt es bei einer (2027-01-01).
3. Was ein alter Link zeigt, wenn Aufgaben dazugekommen sind oder geändert wurden.
4. Ob es zusätzlich fertige Klausuren zu häufigen Auswahlen gibt oder die Zusammenstellung dafür gut genug ist.
5. Kopf und Punktefelder des Dokuments: vorerst wie bei den Klausuren der Lehrkraft, später eventuell anders.
6. Wo die Probeklausur endgültig verlinkt wird (Meine Checks, Lernbereichsübersicht). Vorläufig steht sie in der Leiste unter den Planspielen.

Rückfragen zu einzelnen Aufgaben, noch ohne Antwort des Fachautors. Bis dahin bleiben sie unverändert:

- Marktgleichgewicht, Grundlagen: „Schafwolle“ c) führt auf eine quadratische Gleichung. Zu schwer?
- Mehrstufige Zufallsexperimente: Ziehen ohne Zurücklegen („Teebeutel“, „Batterien“) drinlassen?
- „Teebeutel“ c), „Pfandautomat“ c), „Quizfrage“ a), „Halbmarathon“ c), „Faltschüssel“ e) und „Regenponcho“ d) in Ordnung?

Für später vorgemerkt: PDF möglichst ohne Seitenumbruch innerhalb einer Teilaufgabe, die Punktzahl bleibt bei ihr.
