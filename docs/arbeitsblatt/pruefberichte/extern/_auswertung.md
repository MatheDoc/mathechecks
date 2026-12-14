# Auswertung der Prüfberichte (2026-12-14)

Grundlage: 9 externe Berichte (`extern/`, eine andere KI, 2026-12-14) und die eigenen Prüfberichte (`../`). Die Befunde sind nach Themen gebündelt, die über mehrere Blätter vorkommen; dahinter steht, welche Blätter betroffen sind. Bewertung durch den Fachautor: **ok** (berechtigt, umsetzen), **nein** (verworfen), **Kommentar**.

Kürzel der Blätter: ZZ (Zinseszins 01), HT (Hypothesentests 02), LGS (LGS 02), BW (bedingte Wkt. 03), MA (Matrizen 03), GR (ganzrat. ökon. Funktionen 04), BK (Baumdiagramm komplex 05), PLZ (Produktlebenszyklus 05), ST (Sondertilgung 07).

## Themen über mehrere Blätter

| ID | Thema | Blätter | Bewertung |
|---|---|---|---|
| T1 | Lösungen der Trainingsaufgaben nur Endwerte, ohne Rechenweg und Einheit, obwohl der Auftrag „vollständiger Rechenweg“ verlangt | HT, GR, BW, BK, PLZ, ST, LGS (+ eigene) | |
| T2 | Abschlusscheck deckt das Lernziel bzw. den Kern des Blatts nicht ab (feste Auswahl 1, 3, 5, 7, 9) | alle 9 | |
| T3 | Abschlusscheck: Rückverweis je Frage („falsch → Aufgabe X“) bzw. Diagnosehinweis je Distraktor in der Lösung | ZZ, HT, LGS, BW, MA, GR, BK, ST | |
| T4 | Abschlusscheck: schwache Distraktoren, richtige Antwort am längsten, Lösungsbuchstaben unausgewogen, Zahlen aus dem Musterbeispiel | HT, BW, ST, MA, LGS (Quelle Test) | |
| T5 | Die zwei Trainingsaufgaben sind strukturgleich (gleiche Teilaufgaben, gleicher Einleitungstext) | ZZ, HT, BW, MA, GR, PLZ, ST | |
| T6 | Verständnisfrage bzw. Vermutung wird direkt darunter im Infotext aufgelöst; Szenario verrät die Antwort | ZZ, ST, PLZ | |
| T7 | Vorgaben verraten die Antwort der eigenen Frage (Lückenzeile „ist definiert“, Ergebnisschablone, Restlaufzeit im Text, spätere Matrix füllt frühere Lücken, Infotext nimmt Trainingskontext vorweg) | MA, ST, LGS, GR, BK | |
| T8 | Blattweite Konsistenz: Rundung/NKS, Tausendertrennung, = vs. ≈, Begriffe (Pfadende/Endwahrscheinlichkeit, Maximal-/Extrem-/Hochpunktstelle), Bezeichner doppelt belegt (A in zwei Rollen, n dreifach, Antwortlabels A–D = Knotennamen), Notation der Zeilenumformungen | alle | |
| T9 | Lösungsbegründung widerspricht der eigenen Aufgabe („ohne Rechnung“ + Integralwert; „immer über 4“ trotz a(0)=0) | PLZ | |
| T10 | Differenzierung nur nach oben; keine Hilfen für Schwächere; ★ nicht erklärt | alle | |
| T11 | „Erkläre deiner Partnerin oder deinem Partner“ passt nicht zum Selbstlernen | HT, LGS, ST | |
| T12 | Anrede „wir“/„man“ im Musterbeispiel; Gendern uneinheitlich | LGS, PLZ, HT, BW | |
| T13 | Leerraum, halbleere Seiten, Blätter zu lang (bis 18 Seiten) | alle | |
| T14 | Musterbeispiel-Kasten bricht über zwei Seiten | BW, MA, PLZ, ST, BK | |
| T15 | Satz: Lücken in Indizes/Matrizen, Zeilenvektor mit Minus als Operator, Text im Mathemodus (`\text` in align), römische Zeilennummern und „Bcd“ kursiv | ZZ, LGS, MA, GR, HT | |
| T16 | Infotext ohne Überschrift, kaum von Aufgabe 1 zu unterscheiden | HT, BK, PLZ | |
| T17 | Unplausible Kontexte im Training (Kleinwagen 20 Jahre, Glaserei/Krüge), Schablonensätze | ST, HT (Quelle Export) | |
| T18 | Schreibraum nicht am Umfang bemessen (Ergebnisfelder über dem Raster, knapp vs. üppig) | ZZ, LGS, MA, BK, PLZ | |

## Entscheidungen

Themen über mehrere Blätter (Durchsicht mit dem Fachautor, 2026-12-14):

- **T1 ok:** Lösung der Trainingsaufgabe mit Rechenweg (Ansatz, Zwischenwerte) und Einheit.
- **T2 ok:** Abschlusscheck: Die Quelldatei wählt die 5 Fragen so, dass Lernziel-Teile und Fehlvorstellungen des Blatts abgedeckt sind; die feste Regel 1, 3, 5, 7, 9 entfällt.
- **T3 ok:** Lösung des Abschlusschecks nennt zu jeder falschen Antwort die Fehlvorstellung (Test-Feld `fehler`, automatisch). Kein Rückverweis auf Aufgaben.
- **T4 später:** Qualität der Testfragen (Distraktoren, Längen-Cue, Buchstabenverteilung) ist ein eigenes Thema für das Modul Test, nicht für das Harness.
- **T5 Regel präzisiert:** 1–3 Trainingsaufgaben je nach Länge (sehr kurze: auch mehr). Bei mehreren Aufgaben möglichst verschiedene Varianten abdecken (Hypothesentest links-/rechtsseitig; n, p, k bei der Binomialverteilung; Rangkriterium eindeutig/keine/unendlich viele Lösungen; Polypol/Monopol), unabhängig davon möglichst verschiedene Reihenfolgen der Teilfragen (wo beliebig) und verschiedene Dimensionen (Matrizen).
- **T6 teils:** Verständnisfrage wird im Infotext aufgelöst, aber nicht als wörtliche Antwort direkt darunter; das Szenario verrät keine Antwort der Verständnisfrage.
- **T7 ok:** Prüfpunkt in Plan und Prüfauftrag: Verrät eine Vorgabe, eine spätere Zeile, der Infotext oder das Szenario die Antwort einer Frage?
- **T8 Kommentar:** Ziel ist systemweite Konsistenz (Notation, Begriffe, Rundung, Bezeichner), ohne sich darin zu verlieren. Kleinere Inkonsistenzen, die die KI entdeckt (auch in Quellen), behebt sie selbst und meldet sie in der Übergabe.
- **T9 nein:** kein eigener Prüfpunkt.
- **T10 nein:** Differenzierung bleibt (Grundanforderung, ★ für Schnelle).
- **T11 ok:** „Fehler finden“ neutral formulieren, ohne Partnerarbeit (z. B. „Beschreibe den Fehler und erkläre, wie er entsteht.“).
- **T12 nein:** „wir“ im Musterbeispiel und uneinheitliches Gendern sind ok.
- **T13 teils:** Leerraum durch geschlossene Aufgaben bleibt ok, aber sehr lange Blätter prüfen und kürzen (Teilaufgaben, Training, Schreibraum).
- **T14 nein:** Umbruch im Musterbeispiel stört nicht.
- **T15 ok:** Satzregeln: keine Erläuterungstexte (`\text`) in zentrierten Formelblöcken, römische Zeilennummern `\mathrm{II}`, Funktionsnamen aufrecht (`\operatorname{Bcd}`), Zeilenvektoren als Array; Lücken in Indizes und Matrizen technisch verbessern.
- **T16 nein:** keine Überschrift über dem Infotext (Entscheidung vom 2026-12-10 gilt).
- **T17:** Unplausible Trainingsaufgaben bei der Auswahl meiden und in der Übergabe melden; Generatoren später.
- **T18 ok:** Prüfpunkt schärfen: Schreibraum je Teilauftrag am tatsächlichen Rechenweg messen; Ergebnisfelder unter dem Raster.
- **Prüfauftrag:** neuer eigener Schritt „Das Blatt als Ganzes“ (Abdeckung Lernziel, Konsistenz, Variation der Aufgaben, Verraten, Länge).
- **T19 (Fehler finden, Aufbau):** Aufgabe und fehlerhafte Lösung bilden das Material im gestrichelten Kasten, danach die Aufträge als a), b), c) mit je eigenem Schreibraum (umgesetzt in `arbeitsblatt.js`). Teilaufgaben-Buchstaben überall nicht fett.

## Einzelpunkte je Blatt

Fachautor: Vorschläge wie unten übernehmen, „?“ entscheidet die KI; pragmatisch, nicht im Kleinklein verlieren, Blatt nicht zu lang. ✔ = umsetzen, ✘ = verworfen.

- **ZZ:** ✔ Musterbeispiel rundet n auf volle Jahre (11) · ✘ p als Prozentangabe · ✔ K mit Index in der Herleitung · ? Taschenrechnerhinweis zu log · ✔ Zeitstrahl A2 vereinfachen
- **HT:** ✔ Zusatzauftrag Entscheidungsregel im Sachzusammenhang zu den Trainingsaufgaben · ✔ Suchstrategie für k im Überblick · ✔ Satz zum Rechnen mit p₀ · ✔ A6 Teil 3 ersetzen · ✔ Hinweis „vorab eine Testrichtung“ · ✔ X ∼ B(n; p) einführen · ✔ Kopf erste Spalte A2 · ✔ Einrückung A4/A5
- **LGS:** ✔ Hinweis A4 passend zu den Koeffizienten, Faktor ≠ 0 · ✔ Probe im Musterbeispiel · ✔ doppelte Matrix und „wieder“ im Beispiel · ✔ Intro-Satz · ✔ Satz der Gleichungssysteme · ✔ Trennzeichen in Lösungen
- **BW:** ✔ Buchstabe A im Szenario umbenennen · ✔ Unabhängigkeitskriterium nur einmal · ✔ Tipp zu ★7 · ? Überschneidung Szenario-Erklärung/Musterbeispiel · ✔ Inline-Brüche größer · ✔ Optionen 1b
- **MA:** ✔ Aussage 5 (Addition) ersetzen · ✔ Überblick nennt Fehler nicht wörtlich · ✔ Satz zu A²·v = A·(A·v) · ✔ Reihenfolge in ★7b · ✔ Brücke zwischen den beiden Formulierungen des Kriteriums
- **GR:** ✔ Preise in GE/ME (Beispiel, Test) · ✔ Legende/Hilfslinie p_H prüfen · ✔ Randfall im Überblick · ✔ Verwerfen im Monopol kommentieren · ✘ A5 e) (stattdessen nach T5 wählen) · ✔ A4 b) · ✔ Kopfzeile S. 1 · ? Marktpreis = linearer Kostenkoeffizient
- **BK:** ? Training „Zeichne zuerst“ + Baumwahl (Generator) · ✔ Nummerierung der Leerstellen · ✔ Anteil/Anzahl, Bezugswort Testfrage 2 · ✔ „Absage“ doppelt in 2b · ✘ Form „Drei Fünftel“ im Überblick
- **PLZ:** ? zwei widersprüchliche Lösungssätze · ✔ Umrechnung in A7 · ✔ Begründung Marktaustritt · ✔ doppelte Lücke A3 c) · ✘ Mittelwert-Notation · ✔ Hinweis A5 · ✘ wiederholte Einleitung
- **ST:** ? Restlaufzeit im Aufgabentext (Generator) · ✘ Szenario-Asymmetrie · ✔ nicht ganzzahlige Laufzeit deuten · ✔ Tabellenkopf 1b
