# Kapitelplan Mondspiele (quadratische Funktionen)

Stand 2026-12-29: Name, Welt und das erste Kapitel hat der Autor bestätigt, die übrigen drei Kapitel hat er ohne einzelne Vorstellung in Auftrag gegeben. **Alle vier Kapitel sind gebaut** (`planspiele/mondspiele-1/`), vom Autor noch nicht gesichtet. Der Plan ersetzt den Entwurf „Zenit“ (Feuerwerk). Regeln der Kapitel: `spiele-kapitelmuster.md`. Schwesterspiel zu linearen Funktionen: `unter-null-kapitelplan.md`.

## Idee

Olympia 2084 findet auf dem Mond statt, das Finale auf dem Mars. Auf dem Mond wiegt man ein Sechstel und es gibt keine Luft: Sprünge werden riesig, und **jede Flugbahn ist genau eine Parabel**. Du gehörst zum Team, das Matten, Bälle und Buggys an die richtige Stelle bringt.

Waagerecht steht die Entfernung vom Absprung, senkrecht die Höhe über dem Boden, beides in m. Ausnahmen im Canyonsprung: Der Felsbogen zählt vom Fuß oder von der Mitte aus, die Sprungweite hängt vom Tempo ab. Kein Bezug zur Wirtschaft.

## Figuren

| Figur | Rolle |
|---|---|
| Nova | springt, wirft und fährt, furchtlos |
| Juno | fährt im Doppel den zweiten Buggy |
| Trainer Kasimir | will die Bahn genau kennen |
| Dr. Lindqvist | Sicherheit, erlaubt nichts ohne Rechnung |
| Rudi | Kommentator. Rät vor jeder Entscheidung zu dem Wert, der aus dem naheliegenden Fehler folgt, und sagt dabei, was er weglässt |

## Kapitel

| Stufe | Kapitel | Stand | Inhalt |
|---|---|---|---|
| Das Stadion | Der Riesensatz | gebaut | Entscheidung 1: Mitte der Matte bei Absprung von der Rampe und Landung in Krater oder auf Plateau. Entscheidung 2: Fackel am schrägen Seil, vor oder nach dem Salto |
| | Der hohe Korb | gebaut | Entscheidung 1: Höhe des höchsten Punkts, damit der Ball in den Korb fällt. Entscheidung 2: Steigung beim Abwurf, damit er über den Blockroboter in den Korb fliegt |
| Der Mars | Der Canyonsprung | gebaut | Entscheidung 1: größte Dachhöhe unter einem Felsbogen. Entscheidung 2: Tempo für den Sprung über den Canyon |
| | Das Doppel | gebaut | Entscheidung 1: Stelle, an der sich zwei Flugbahnen kreuzen. Entscheidung 2: Stelle mit dem größten Abstand zwischen Flugbahn und Lichtstrahl |

Auswahl je Stufe: im Stadion die Stiefel Frosch, Känguru und Floh, auf dem Mars die Buggys Käfer, Wüstenfuchs und Mammut.

Nicht eigens verlangt wird Check 03 (Gleichung aus dem Graphen) von `analysis__quadratische-funktionen`; alle anderen Checks 01 bis 12 kommen vor.

### Beispielzahlen (in Python nachgerechnet)

| Entscheidung | Rechnung | Naheliegender Fehler |
|---|---|---|
| Matte | −0,02x² + x + 4 = −6, also x² − 50x − 500 = 0: 58,5 m | Weite des Probesprungs: 50 m |
| Fackel im Fallen | −0,02x² + 1,2x + 4 = 0,2x + 9, also x² − 50x + 250 = 0: 5,6 oder 44,4 m | die andere Lösung: 5,6 m |
| Wurfhöhe | a·(x − 38)² + H durch (0; 2) und (58; 20): H = 26,9 m | Höhe des Korbs: 20 m |
| Steigung | ax² + bx + 2 durch (44; 33) und (58; 20): b = 1,94 | gerade Linie zu den Fingerspitzen: 0,70 |
| Dach | Bogen 14 m breit und 11 m hoch, Buggy 6 m breit, 0,5 m Abstand: 8,4 m | Breite weggelassen: 10,5 m |
| Tempo | 0,1v² = 22: 14,8 m/s | Dreisatz: 11 m/s |
| Übergabe | −0,03x² + 1,3x + 6 = −0,04x² + 2,32x − 15,64: 30,1 m | Mitte zwischen den Rampen: 24,5 m |
| Banner | −0,025x² + 1,5x + 6 − (0,5x + 8) ist am größten bei 20 m | höchster Punkt der Bahn: 30 m |

## Fragen

**Das Szenario führt, nicht die Checkliste** (Autor, 2026-12-28): pq-Formel, Scheitelpunkt oder Schnittpunkt dürfen mehrfach und gemischt vorkommen, wo die Szene sie braucht. Standard sind vier Fragen vor jeder Entscheidung.

## Gleichungsumformer

Derselbe wie in „Unter Null“, dazu quadratische Schritte:

- alles auf eine Seite bringen, durch den Faktor vor x² teilen,
- dann wählen: **pq-Formel, Wurzel ziehen oder Ausklammern**. Der Umformer nimmt nur, was zur Form passt, und sagt sonst, was stört („Vor x² steht noch −0,02“).
- Bei zwei Lösungen zeigt er beide. Welche passt, entscheidet man selbst.
