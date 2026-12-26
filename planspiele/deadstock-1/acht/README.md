# Acht von acht (Deadstock, Stufe „Flohmarkt“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, Plan in `docs/plattform/deadstock-plaene/acht.md`, gebaut am 2026-12-26, Sichtung durch den Autor offen. Checks: ZE 03, 04. Läuft auf dem Baustein `../../kapitel-baustein/`, Sneaker und Bilder kommen aus `../../deadstock-gemeinsam/`.

## Ablauf

1. Sneaker wählen (Block Low, City Runner, Retro High; Schlüssel `block`, `runner`, `retro`).
2. Drei Prüflisten von Ricos Ware. Rico oder die Händlerin von nebenan rät nach dem Zettel vom Samstag, danach vier Fragen, dann **Entscheidung 1**: Wie viel zahlst du höchstens je Paar? Im Lauf wird Paar für Paar geprüft, danach steht der Einkauf gegen den Erlös.
3. **Ereignis:** Die Marktleiterin meldet Reklamationen. Vier Fragen, dann **Entscheidung 2**: Wie viele geprüfte Paare musst du noch verkaufen, damit das Siegel bleibt? Im Lauf sinkt die Quote mit jedem geprüften Paar.
4. Bilanz.

| Merkmal | Möglichkeiten |
|---|---|
| `zettel` | `gut`: am Samstag alle acht echt, insgesamt 56 bis 75 % echt; `schlecht`: alle acht gefälscht, insgesamt 35 bis 45 % echt |
| `siegel` | `glatt`: Grenze überschritten, die Rechnung geht auf; `krumm`: überschritten, aufrunden; `sicher`: eingehalten, Lösung 0 |

## Fragen

| Nr. | Art | Inhalt |
|---|---|---|
| 1 | klein | geprüfte Paare im Juni oder Erlös der echten |
| 2 | klein | relative Häufigkeit, echt oder gefälscht |
| 3 | groß | von Anteil und Anzahl zurück auf alle Paare |
| 4 | klein | der kurze Zettel mit ein, zwei oder vier Paaren mehr |
| 5 | klein | Kosten der Reklamationen oder Paare ohne Reklamation |
| 6 | groß | Länge der Liste, bei der ein Paar wenig wiegt |
| 7 | klein | Hochrechnung vom September auf die Saison |
| 8 | klein | erlaubte Reklamationen bei Ricos Verkäufen |

## Wertung

- **Preis:** höchstens 2 % neben der Lösung sehr gut, höchstens 10 % brauchbar.
- **Siegel:** Bei Lösung k > 0 ist genau k sehr gut, k − 1 und bis zu 10 % mehr brauchbar. Bei Lösung 0 ist nur 0 richtig.
- Höchstens 700 Punkte, schlechtester Durchgang −500.

Raten, Punkte im Mittel (von 100): Mai allein, Juni allein, gemittelte Prozentsätze, halber Preis, Zettel vom Samstag und Ricos Preis je 0. Der beste feste Prozentsatz bringt 51 (`gut`) und 52 (`schlecht`), falls man den Fall schon kennt. Beim Siegel bringt der beste feste Tipp 14 (`glatt`) und 17 (`krumm`), „immer 0“ über alle Fälle 33.

## Zahlen

`zieheListen` und `zieheSaison` verwerfen, bis alles stimmt: Die Listen passen zu einer gemeinsamen Quelle, alle naheliegenden Fehler liegen außerhalb der Wertung, der September wirkt in jedem Fall bedrohlich. Je Sneaker und Fall ergaben 400 Partien mindestens 331 verschiedene Listen und 263 verschiedene Saisons.

Im Lauf ist nur die Reihenfolge der Paare zufällig, die Anzahlen treten genau ein.

## Besonderheiten

- **Eine Kurve für alles:** `DeadBilder.achsen` und `DeadBilder.kurve` (`bilder-flohmarkt.js`) zeichnen den bisherigen Anteil im Werkzeug und in beiden Läufen.
- **Nichts verraten:** Vor der Lösung von Frage 3 fehlen die Mai-Kurve und die Zahl unter dem Kaffeefleck. Die Achse reicht in jeder Partie bis 130 Paare. Gesamtzahlen und die Quote der ganzen Saison stehen nirgends.
- **Dezimalzahl statt Prozent** zählt nicht als Fehlversuch.
- Mehr als 1 000 geprüfte Paare nimmt Entscheidung 2 nicht an.

## Prüfen

`pruefe_logik.js` (alle drei Sneaker zugleich: als zweite Angabe `block`, `runner` oder `retro`), danach `pruefe_logik.py` mit den geschriebenen Dateien. Python rechnet mit Brüchen, zählt Entscheidung 2 Paar für Paar hoch und prüft jede Gleichung der Rechenwege.
