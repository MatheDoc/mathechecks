# Das Patent (Velotec: Gründerjahre, Stufe „Betrieb“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, Stand 2026-12-23, vom Autor gespielt, seine Anmerkungen sind eingearbeitet und gesichtet. Läuft auf dem Baustein `../../kapitel-baustein/` und nutzt Kostenfunktion und Werkzeuge aus `../../velotec-gemeinsam/` wie der Preiskampf. Startseite, Schlösser und Punktestand kommen aus dem Spiel (`../README.md`). `index.html` startet auch per Doppelklick. Fachlicher Auftrag: `AUFTRAG.md`.

## Ablauf

1. Neuheit wählen: Haubentaucher (schwimmt), Siebenschläfer (zum Schlafen), Barista (wird zum Café).
2. Vier Fragen: leichter Einstieg (ablesen oder Fixkosten), Preis-Absatz-Funktion, Preis und Absatz, Gewinnschwelle. Dann **Entscheidung 1**: Welchen Preis setzt du?
3. Ein Ereignis, vier Fragen: die geänderte Zahl, Preis mit den höchsten Einnahmen (hängt nicht von den Kosten ab), Folgen beim alten Preis, neue Gewinnschwelle oder Gewinngrenze. Dann **Entscheidung 2**: Welcher Preis gilt ab jetzt?
4. Bilanz.

Fälle: `ereignis` (miete, material, nachfrage) × `richtung` (rauf, runter), 6 je Modell.

**Aussage:** Ändert sich die Miete, bleibt der beste Preis. Eine Materialänderung verschiebt ihn um weniger als die Hälfte, eine veränderte Nachfrage um mehr als die Hälfte, aber nicht um das Ganze. Nach der Entscheidung steht das im Bericht.

## Wertung

| | sehr gut (100) | brauchbar (50) |
|---|---|---|
| Entscheidung 1 | höchstens 1 % neben dem besten Preis | mindestens 90 % des größten Gewinns |
| Entscheidung 2, Material oder Nachfrage | höchstens 1 % neben dem neuen besten Preis | mindestens die Hälfte des Vorteils gegenüber dem alten Preis |
| Entscheidung 2, Miete | höchstens 1 % neben dem alten besten Preis | höchstens 2,5 % daneben |

1 € Abweichung ist immer erlaubt. Fragen wie im Baustein (fünf kleine, drei große), höchstens 750 Punkte.

## Zahlen

Preise sind ganze €, verkauft werden ganze Stück. Der beste Preis ist deshalb der beste ganze Preis; weicht er vom gerechneten ab, sagt es der Bericht. Die Ziehung verwirft, bis alles gilt:

- mindestens 2 € Preisunterschied je weiterem Käufer (kleinere Beträge wirkten unplausibel)
- einfache Koeffizienten, beste Stückzahl nicht durch 10, bester Preis nicht durch 5 teilbar
- beste Stückzahl mindestens 15 % hinter der Wendestelle von $K$ (nach dem Ereignis 5 %)
- der Preis mit den höchsten Einnahmen bringt weniger als 90 % des größten Gewinns und bei Entscheidung 2 keine Punkte, die Stückzahl dazu ist ganz
- Material, Nachfrage: bester Preis ändert sich um mindestens 4 %, Anpassen bringt mindestens 3 % mehr; zum alten Preis verkauft sich noch mindestens ein Fünftel der neuen besten Stückzahl
- der Vorschlag der Vertriebsleiterin liegt mindestens 3 % daneben und bringt keine Punkte
- die beste Stückzahl, als Preis eingetragen, bringt keine Punkte. Der Bericht erkennt diesen Fehler.
- vorher und nachher genau eine Gewinnschwelle und eine Gewinngrenze, nach dem Ereignis an anderer Stelle

Punkte ohne Rechnung im Mittel: Preis mit den höchsten Einnahmen 0, Vorschlag befolgen 0, Stückkosten plus 20 % 0 bis etwa 25, drei Viertel des Höchstpreises etwa 15 bis 50. „Preis lassen“ ist bei Miete richtig, sonst 0. Wer bei veränderter Nachfrage die halbe Änderung weitergibt, landet meist bei 50.

Im Diagramm dürfen die Kosten oben hinauslaufen. Sonst wäre der Bereich mit Gewinn zu flach, um etwas zu erkennen.

## Lauf

Links läuft Kundschaft am Preisschild vorbei, rechts wandert die verkaufte Stückzahl im bekannten Diagramm mit. Die gepunktete Linie ist der bisherige Umsatz (Preis mal verkaufte Stück), sie endet auf der Kurve der Einnahmen. Am Schluss stehen die Leute geordnet nach dem Preis, den sie höchstens zahlen würden.

## Dateien und Prüfen

- `logik.js`, `index.html`: Logik und Oberfläche; Anhänger, Leute und Kulisse stehen in `../../velotec-gemeinsam/bilder.js`
- `pruefe_logik.js`: `deno run --allow-read --allow-write pruefe_logik.js zahlen.json taucher` (oder `sieben`, `barista`; ohne Modell alle), 150 Partien je Fall
- `pruefe_logik.py`: `python pruefe_logik.py zahlen.json` rechnet alle Sollwerte unabhängig nach
- Oberfläche, aus dem Hauptordner: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/velotec-1/patent`

Einzelne Stelle: `?seed=7&wahl=taucher&ereignis=material&richtung=rauf#schritt=5`, Schritt 0 bis 12.
