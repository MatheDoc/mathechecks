# Kaffeeflecken (Nachspielzeit, Stufe „Das zweite Leben“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, Plan in `docs/plattform/nachspielzeit-kapitelplan.md`, gebaut am 2026-12-26, vom Autor noch nicht gesichtet. Checks: Tilgungsrechnung 05, 01, 03. Läuft auf dem Baustein `../../kapitel-baustein/`, Formelblatt, Tilgungsplan und Bilder kommen aus `../../nachspielzeit-gemeinsam/`.

## Ablauf

1. Laden wählen (Junas Café, Bos Fitnessstudio, Viktors Hotel; Schlüssel `cafe`, `fitness`, `hotel`).
2. **Der fleckige Plan:** Über die letzten drei Zeilen des Tilgungsplans lief Kaffee, das Steuerbüro braucht die Restschuld. Vier Fragen, Onkel Ralle rät falsch, dann **Entscheidung 1**: Welche Restschuld meldest du?
3. **Ereignis:** Jemand will den Laden in einigen Jahren kaufen. Drei Fragen, dann **Entscheidung 2**: Welche Ablösesumme nennst du?
4. Bilanz.

| Merkmal | Möglichkeiten |
|---|---|
| `fleck` | `unten`: Lesbar ist die oberste Zeile, die nächste wird ganz ergänzt; `oben`: Lesbar ist die mittlere, gesucht ist die Restschuld ein Jahr davor, also ein Schritt rückwärts |

Der zweite Teil hängt nicht von Entscheidung 1 ab, die Restschuld von heute steht dann auf dem Kontoauszug.

## Bildschirm

Rechts liegt bis zur ersten Entscheidung der Plan auf Papier. Was man herausfindet, ersetzt den Fleck und steht in blauer Tinte da. Zahlung und Zinssatz heißen links „unlesbar“, bis sie gerechnet sind. Danach liegt dort das Formelblatt mit der Restschuldformel.

Im Lauf stehen oben die Restschuld mit der genannten Summe und darunter jede Zahlung, geteilt in Zinsen und Tilgung.

## Fragen

Fünf kleine und zwei große.

| Nr. | Art | Inhalt |
|---|---|---|
| 1 | klein | Zahlung aus Zinsen und Tilgung oder Restschuld am Jahresende, beides aus der lesbaren Zeile |
| 2 | klein | Zinssatz aus Zinsen und Restschuld |
| 3 | groß | `unten`: ganze nächste Zeile; `oben`: Restschuld ein Jahr davor |
| 4 | klein | `unten`: Zinsen im letzten Jahr oder wie viel die Tilgung gewachsen ist; `oben`: Zinsen oder Tilgung in der obersten Zeile |
| 5 | klein | Summe der Zahlungen bis zum Verkauf oder Zahl der Zahlungen, die danach entfallen |
| 6 | groß | nötige Zahlung für eine vorgegebene Restschuld oder Restschuld bei höherer Zahlung |
| 7 | klein | Zinsen oder Tilgung im nächsten Jahr |

## Wertung

Entscheidungen: höchstens 0,2 % neben der Lösung sehr gut, höchstens 2 % brauchbar, sonst daneben. Das ist enger als in den anderen Kapiteln: Eine Restschuld lässt sich genau angeben, und mit 1 % und 5 % gälte die Tilgung vom Vorjahr schon als sehr gut. Höchstens 650 Punkte, schlechtester Durchgang −450.

- 0 Punkte bringen: Ralles Rat (gleichmäßig getilgt; offene Zahlungen addiert), Zahlung ohne Zinsen abgezogen, eine Zeile oder ein Jahr daneben, der Stand von heute.
- Die Tilgung vom Vorjahr bringt 50 Punkte, der Bericht nennt den Fehler.
- Schätzen: Ein fester Anteil an einer naheliegenden Größe bringt im Mittel höchstens 40 Punkte.

## Zahlen

`ziehe` verwirft, bis die naheliegenden Fehler außerhalb der Wertung liegen. Der Plan ist wie im Skript Zelle für Zelle auf Cent gerundet. Je Laden und Fall ergaben 1 000 Partien mindestens 957 verschiedene Zahlensätze. Vereinfacht und im Spiel genannt: eine Zahlung im Jahr zu Silvester, keine Steuern, keine Gebühren, also auch keine Vorfälligkeitsentschädigung.

## Prüfen

- `pruefe_logik.js` (Deno, Ausgabedatei als Angabe), danach `pruefe_logik.py` mit dieser Datei. Python stellt den Tilgungsplan neu auf, lässt den Kredit Jahr für Jahr laufen, sucht Zahlungen durch Einschachteln und rechnet jede Gleichung der Rechenwege nach.
- `../../nachspielzeit-gemeinsam/pruefe_formelblatt.js`
- Oberfläche: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/nachspielzeit-1/kaffee`
