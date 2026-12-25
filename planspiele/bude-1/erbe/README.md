# Krauses Erbe (Die Bude, Stufe „Schulfest“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, Plan in `docs/plattform/bude-kapitelplan.md`, gebaut am 2026-12-25, Sichtung offen. Checks: ZG 02 (Erwartungswert und Standardabweichung), ZG 03 (interpretieren), ZG 04 (fehlender Wert). Läuft auf dem Baustein `../../kapitel-baustein/`, Räder, Verteilungstabelle und Bilder kommen aus `../../bude-gemeinsam/`.

## Ablauf

1. Rad wählen: Konfettirad (1 €), Discorad (2 €), Löwenrad (5 €).
2. **Freitag:** Herr Krause übergibt das Rad mit seinem Hauptgewinn. Vier Fragen, dann **Entscheidung 1**: der höchste Hauptgewinn, mit dem im Schnitt genug für die Klassenfahrt bleibt. Der Lauf zeigt den Freitag.
3. **Samstag:** Am Rad steht der richtige Betrag aus Entscheidung 1, unabhängig von der eigenen Wahl. Der Vormittag ist ein Pechtag. Die Kassenwartin des Fördervereins bringt die Verteilungstabelle mit. Vier Fragen, dann ihr Merkblatt: Der Förderverein übernimmt Verluste nur, wenn die Standardabweichung höchstens ein bestimmtes Vielfaches des Einsatzes beträgt. **Entscheidung 2**: der höchste Hauptgewinn, der beide Bedingungen erfüllt.
4. Bilanz.

Sechs Fälle je Rad. Beim Neustart wird der letzte Fall nicht wiederholt.

| | Möglichkeiten |
|---|---|
| `erbe` | Krauses Hauptgewinn ist zu `hoch`, zu `niedrig` oder `passt` |
| `merkblatt` | `senken`: Die Grenze zwingt dazu, den Hauptgewinn zu senken, `bleibt`: Er darf bleiben |

## Wertung

Sehr gut ist genau der höchste zulässige Hauptgewinn, brauchbar eine Stufe darunter (0,50 € am Konfettirad, sonst 1 €), alles andere daneben. Gewertet wird nie, wie der Tag ausgeht.

- Fünf kleine und drei große Fragen, höchstens 750 Punkte, schlechtester Durchgang −550.
- Raten, Punkte im Mittel über alle Fälle (von 100): Entscheidung 1 Krauses Wert lassen 33, um 20 % senken 11, sechsmal der Einsatz 17, Trostpreise vergessen oder aufrunden 0. Entscheidung 2 nichts ändern 50, eine Stufe senken 25, um ein Viertel senken 11, halbieren 2.

## Besonderheiten

- **Verteilungstabelle erst ab Samstag** (Autor, 2026-12-25): E(X) wird am Freitag einmal selbst gerechnet. Mit der Tabelle wäre Entscheidung 1 nach etwa vier Versuchen durch Probieren gefunden. Bei Entscheidung 2 ist Probieren der vorgesehene Weg.
- **Merkblatt als Vielfaches des Einsatzes** (Autor, 2026-12-25): Es gilt für alle Stände, deshalb nennt es keinen Eurobetrag. Die Grenze liegt nie knapp an einer möglichen Standardabweichung.
- **Der Lauf wird Spiel für Spiel ausgelost**, nichts wird geschönt. Auch eine richtige Entscheidung kann Verlust bringen; der Bericht nennt das Pech oder Glück.
- **Schlange:** Ihre Länge hängt nur vom Hauptgewinn ab und geht nicht in die Zahl der Spiele ein.
- **Winterfest** (letzte Frage) verrät die Lösung von Entscheidung 2 nicht: Der Hauptgewinn dort ist nie der gesuchte.

## Dateien und Prüfen

- `logik.js`: Zahlenziehung, Fragen, Wertung, Berichte, ohne Oberfläche. `index.html`: Lage, Läufe, Entscheidungen.
- `pruefe_logik.js`: `deno run --allow-read --allow-write pruefe_logik.js zahlen.json` prüft 2 160 Partien und schreibt die Werte heraus.
- `pruefe_logik.py`: `python pruefe_logik.py zahlen.json` rechnet sie unabhängig mit Brüchen nach, dazu die Gleichungen in den Rechenwegen und das Verlustrisiko.
- Oberfläche, aus dem Hauptordner: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/bude-1/erbe`.

Einzelne Stelle: `?seed=7&wahl=disco&erbe=hoch&merkblatt=senken&fast&gelesen#schritt=5`. Schritt 0 bis 12: 4 ist Entscheidung 1, 5 der Freitag, 6 der Pechvormittag, 7 die erste Frage mit Tabelle, 10 das Merkblatt mit Entscheidung 2, 11 der Nachmittag, 12 die Bilanz.
