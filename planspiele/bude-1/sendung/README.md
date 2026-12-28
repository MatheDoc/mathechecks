# Auf Sendung (Die Bude, Stufe „Oktoberfest“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, Plan in `docs/plattform/bude-kapitelplan.md`, gebaut am 2026-12-26, Sichtung offen. Checks: BV 09 (Umgebungen des Erwartungswerts), BV 08 (Kenngrößen aus σ), BV 06 (n oder p bestimmen), BV 01 (Eigenschaften). Läuft auf dem Baustein `../../kapitel-baustein/`, Preise, Rechner und Bilder kommen aus `../../bude-gemeinsam/`.

## Ablauf

1. Hauptpreis wählen, dieselben drei wie in der Abendshow: Riesenbär (1 von 12 Feldern), Plüschbär (2), Lebkuchenherz (5).
2. **Sonntag im großen Zelt:** Die Zeitung schreibt über das Rad. Vier Fragen, dann **Entscheidung 1**: „Heute gehen 25 Bären weg, höchstens … mehr oder weniger.“ Welche Spanne sagst du zu?
3. **Nächsten Samstag, live:** Das Fernsehen will eine Mindestzahl an Gewinnen und hat eine Zahl an Drehs geplant. Vier Fragen, dann **Entscheidung 2**: Wie viele Drehs Sendezeit buchst du dazu? 0 heißt, die geplante Zeit genügt.
4. Bilanz.

Zwölf Fälle je Preis. Beim Neustart wird der letzte Fall nicht wiederholt.

| | Möglichkeiten |
|---|---|
| `sicherheit` | Die Zeitung verlangt 90, 95 oder 99 %. 95 % kommt halb so oft vor wie die anderen. Das Fernsehen verlangt immer eine andere Sicherheit als die Zeitung. |
| `spanne` | Zusage in Stück (`stueck`) oder in ganzen Prozent des Durchschnitts (`prozent`) |
| `zeit` | Die geplante Sendezeit reicht nicht (`knapp`) oder doch (`reicht`, halb so oft) |

## Fragen

| Nr. | Wert | Inhalt |
|---|---|---|
| 0 | klein | Durchschnitt: Bären, Tüten oder Bonbons für Drehs ohne Gewinn |
| 1 | klein | Schwankung (σ) |
| 2 | klein | gestrige Abweichung in Prozent oder kleinste Zahl, die bei höchstens r % weniger noch passt |
| 3 | groß | Entwurf der Reporterin, zu eng: Wie wahrscheinlich stimmt er, oder wie wahrscheinlich muss sie berichtigen? (BV 09) |
| 4 | klein | Sendung: Gewinne im Schnitt, Minuten Sendezeit oder Drehs im Schnitt für die verlangten Gewinne |
| 5 | groß | Rückblick in der Sendung: Zettel vom Vorjahr mit Durchschnitt und σ: Zahl der Gewinnfelder oder der Drehs (BV 08) |
| 6 | klein | Verlosung ohne Zurücklegen: Der Binomial-Rechner führt in die Irre (BV 01) |
| 7 | groß | Wahrscheinlichkeit mit den geplanten Drehs oder nötige Gewinnfelder bei weniger Drehs (BV 06) |

## Wertung

| | sehr gut | brauchbar | daneben |
|---|---|---|---|
| Spanne | die kleinste, die die verlangte Sicherheit erreicht | sicher genug, höchstens ein Stück weiter (in Prozent: umgerechnet) | zu eng oder noch weiter |
| Sendezeit | die kleinste ausreichende Zahl | ein oder zwei Drehs zu viel | zu wenig oder noch mehr |

Gewertet wird nie, wie der Tag oder die Sendung ausgeht. Höchstens 750 Punkte, schlechtester Durchgang −550.

Raten und typische Fehler, Punkte im Mittel (von 100), Fälle so häufig wie im Spiel:

- **Spanne:** zwei σ abgerundet 26 (bei 95 % 61, bei 90 % 35, bei 99 % 0), zwei σ aufgerundet 18, drei σ 6, ein σ 0, Entwurf lassen 0, Entwurf verdoppelt 10, nur nach oben gerechnet 10, immer 10 Stück oder Prozent 9. Bei der Spanne in Prozent abzurunden bringt höchstens 5. Wer die passenden Faktoren 1,64, 1,96 und 2,58 kennt, kommt auf 49; das ist Können, kein Raten.
- **Sendezeit:** nichts dazubuchen 33, Dreisatz 33 (die geplanten Drehs reichen im Schnitt immer, der Dreisatz sagt also immer 0), doppelter Dreisatz 14, Sicherheit der Zeitung übernommen 16, „mehr als“ statt „mindestens“ 8, Gesamtzahl statt der zusätzlichen Drehs 0, immer 10 mehr 8.

## Zahlen

- Der Durchschnitt am Sonntag ist immer ganz. Die gesuchte Spanne liegt je nach Partie zwischen 5 und 20 Stück oder zwischen 12 und 70 %.
- Beim Riesenbären und 99 % ergeben sich sehr weite Spannen, etwa „21 Bären, höchstens 53 % mehr oder weniger“. Das ist richtig gerechnet und zeigt, wie stark seltene Gewinne schwanken.
- Keine Wahrscheinlichkeit liegt so knapp an der Schwelle, dass die vier Nachkommastellen des Rechners in die Irre führen. Die Berichte zeigen deshalb zwei Nachkommastellen bei Prozent.
- Zettel: Räder mit 10 bis 20 Feldern. σ steht gerundet da; auch mit $p$ auf drei Stellen gerundet kommt die richtige Antwort heraus.
- Trommel: Die Rechnung mit Zurücklegen liegt mindestens 2,5 Prozentpunkte daneben und wird in der Rückmeldung erkannt.

## Besonderheiten

- **Ausprobieren ist der Weg:** Für beide Entscheidungen setzt man im Binomial-Rechner Grenzen oder Drehs ein, bis die Sicherheit erreicht ist.
- Rechts steht bis zur Lösung der ersten Frage jedes Teils das Rad, danach das Säulendiagramm. Sonst ließe sich der Durchschnitt am höchsten Balken ablesen.
- Der Zettel ist nur bei seiner Frage zu sehen.
- **Läufe:** Jeder Dreh wird einzeln ausgelost. Am Sonntag sind es so viele, dass das Rad ruhig durchläuft, statt jeden Dreh zu zeigen. Rechts läuft das Ergebnis im bekannten Diagramm mit, am Ende färben sich die Säulen grün und rot.

## Dateien und Prüfen

- `logik.js`: Zahlenziehung, Fragen, Wertung, Berichte, ohne Oberfläche. `index.html`: Lage, Läufe, Entscheidungen.
- `pruefe_logik.js`: `deno run --allow-read --allow-write pruefe_logik.js zahlen.json` prüft 2 160 Partien und schreibt die Werte heraus.
- `pruefe_logik.py`: `python pruefe_logik.py zahlen.json` rechnet sie unabhängig mit Brüchen nach, beide Entscheidungen durch Durchprobieren, die Verlosung durch Aufzählen aller Ziehungen, dazu die Gleichungen und Wahrscheinlichkeiten in den Rechenwegen und Berichten.
- Oberfläche, aus dem Hauptordner: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/bude-1/sendung`.

Einzelne Stelle: `?seed=7&wahl=herz&sicherheit=99&spanne=prozent&zeit=reicht&fast&gelesen#schritt=5`. Schritt 0 bis 12: 4 ist Entscheidung 1, 5 der Sonntag, 6 der Beginn der Sendung, 10 Entscheidung 2, 11 die Sendung, 12 die Bilanz.
